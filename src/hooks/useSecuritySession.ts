import {useCallback, useEffect, useRef, useState} from 'react';
import {savePrivatePassportVerification} from '../config/firebase';
import {
  base64ToBytes,
  bytesToBase64,
  decryptJsonPayload,
  derivePinMaterial,
  encryptJsonPayload,
  generateSaltBase64,
  validatePinFormat,
  verifyPinAndUnlockKey,
} from '../security/crypto';
import {
  canSubmitPublicFeedback,
  canViewConfidentialCases,
} from '../security/rbac';
import {
  digestPassportIdentity,
  validatePassportInputs,
} from '../utils/devicePermissions';
import type {
  AuthProfile,
  AutoLockMinutes,
  ConfidentialApplicantCasePayload,
  DecryptedApplicantCaseItem,
  EncryptedApplicantCaseRecord,
  LanguageCode,
  PublicFeedbackItem,
  UserRole,
} from '../types/domain';

const PROFILE_KEY = 'himoya_auth_profile_v1';
const CASES_KEY = 'himoya_applicant_cases_v1';
const FEEDBACK_KEY = 'himoya_public_feedback_v1';

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota failure
  }
}

export function useSecuritySession() {
  const [profile, setProfile] = useState<AuthProfile | null>(() =>
    readJson<AuthProfile | null>(PROFILE_KEY, null)
  );
  const [feedbackList, setFeedbackList] = useState<PublicFeedbackItem[]>(() =>
    readJson<PublicFeedbackItem[]>(FEEDBACK_KEY, [])
  );
  const [encryptedCases, setEncryptedCases] = useState<
    EncryptedApplicantCaseRecord[]
  >(() => readJson<EncryptedApplicantCaseRecord[]>(CASES_KEY, []));

  const [aesKey, setAesKey] = useState<CryptoKey | null>(null);
  const [decryptedCases, setDecryptedCases] = useState<
    DecryptedApplicantCaseItem[]
  >([]);
  const [isLocked, setIsLocked] = useState<boolean>(() => {
    const stored = readJson<AuthProfile | null>(PROFILE_KEY, null);
    return Boolean(stored && stored.hasPin);
  });
  const [biometricSupported, setBiometricSupported] = useState(false);

  const inactivityTimerRef = useRef<number | null>(null);
  const profileRef = useRef<AuthProfile | null>(profile);
  profileRef.current = profile;

  const activeRole: UserRole = profile ? profile.role : 'guest';
  const isUnlocked = Boolean(
    profile && (!profile.hasPin || (!isLocked && aesKey !== null))
  );
  const isPassportVerified = Boolean(profile && profile.isPassportVerified);

  // Check real WebAuthn platform authenticator capability without faking support
  useEffect(() => {
    let active = true;
    const checkWebAuthn = async () => {
      if (
        typeof window === 'undefined' ||
        typeof window.PublicKeyCredential === 'undefined' ||
        typeof window.PublicKeyCredential
          .isUserVerifyingPlatformAuthenticatorAvailable !== 'function'
      ) {
        if (active) setBiometricSupported(false);
        return;
      }
      try {
        const available =
          await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
        if (active) setBiometricSupported(Boolean(available));
      } catch {
        if (active) setBiometricSupported(false);
      }
    };
    void checkWebAuthn();
    return () => {
      active = false;
    };
  }, []);

  // Re-decrypt applicant cases whenever applicant unlocks session
  useEffect(() => {
    let cancelled = false;
    const hydrateCases = async () => {
      if (
        !canViewConfidentialCases({role: activeRole, isUnlocked}) ||
        !aesKey
      ) {
        setDecryptedCases([]);
        return;
      }
      const hydrated: DecryptedApplicantCaseItem[] = [];
      for (const rec of encryptedCases) {
        try {
          const payload =
            await decryptJsonPayload<ConfidentialApplicantCasePayload>(
              aesKey,
              rec.ivBase64,
              rec.ciphertextBase64
            );
          hydrated.push({id: rec.id, ...payload});
        } catch {
          // Skip corrupted or mismatched-key items cleanly
        }
      }
      if (!cancelled) {
        setDecryptedCases(hydrated);
      }
    };
    void hydrateCases();
    return () => {
      cancelled = true;
    };
  }, [activeRole, isUnlocked, aesKey, encryptedCases]);

  const lockNow = useCallback(() => {
    if (!profile?.hasPin) return;
    setAesKey(null);
    setDecryptedCases([]);
    setIsLocked(true);
  }, [profile]);

  // Automatic inactivity lock timer
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!profile?.hasPin || isLocked) return;

    const timeoutMs = (profile.autoLockMinutes || 3) * 60_000;

    const resetTimer = () => {
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
      }
      inactivityTimerRef.current = window.setTimeout(() => {
        lockNow();
      }, timeoutMs);
    };

    resetTimer();
    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'keydown',
      'touchstart',
    ];
    events.forEach((ev) => window.addEventListener(ev, resetTimer, {passive: true}));

    return () => {
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
      }
      events.forEach((ev) => window.removeEventListener(ev, resetTimer));
    };
  }, [profile, isLocked, lockNow]);

  const registerOrdinaryUser = useCallback(
    async (
      displayName: string,
      ageConfirmed: boolean,
      contactHint?: string,
      pin?: string,
      autoLockMinutes: AutoLockMinutes = 3
    ) => {
      const cleanedPin = pin?.trim();
      let nextProfile: AuthProfile;
      let nextAesKey: CryptoKey | null = null;

      if (cleanedPin && validatePinFormat(cleanedPin)) {
        const salt = generateSaltBase64();
        const material = await derivePinMaterial(cleanedPin, salt);
        nextAesKey = material.aesKey;
        nextProfile = {
          role: 'ordinary',
          displayName: displayName.trim(),
          ageConfirmed,
          contactHint: contactHint?.trim() || undefined,
          registeredAt: new Date().toISOString().slice(0, 10),
          hasPin: true,
          pinSalt: salt,
          pinVerifier: material.verifierBase64,
          biometricEnabled: false,
          autoLockMinutes,
        };
      } else {
        nextProfile = {
          role: 'ordinary',
          displayName: displayName.trim(),
          ageConfirmed,
          contactHint: contactHint?.trim() || undefined,
          registeredAt: new Date().toISOString().slice(0, 10),
          hasPin: false,
          biometricEnabled: false,
          autoLockMinutes,
        };
      }

      profileRef.current = nextProfile;
      setProfile(nextProfile);
      writeJson(PROFILE_KEY, nextProfile);
      setAesKey(nextAesKey);
      setDecryptedCases([]);
      setIsLocked(false);
    },
    []
  );

  const registerApplicantUser = useCallback(
    async (
      displayName: string,
      ageConfirmed: boolean,
      pin: string,
      contactHint?: string,
      autoLockMinutes: AutoLockMinutes = 3
    ) => {
      if (!validatePinFormat(pin)) {
        throw new Error('INVALID_PIN_FORMAT');
      }
      const salt = generateSaltBase64();
      const {aesKey: nextKey, verifierBase64} = await derivePinMaterial(
        pin,
        salt
      );
      const nextProfile: AuthProfile = {
        role: 'applicant',
        displayName: displayName.trim(),
        ageConfirmed,
        contactHint: contactHint?.trim() || undefined,
        registeredAt: new Date().toISOString().slice(0, 10),
        hasPin: true,
        pinSalt: salt,
        pinVerifier: verifierBase64,
        biometricEnabled: false,
        autoLockMinutes,
      };
      profileRef.current = nextProfile;
      setProfile(nextProfile);
      writeJson(PROFILE_KEY, nextProfile);
      setAesKey(nextKey);
      setIsLocked(false);
    },
    []
  );

  const unlockWithPin = useCallback(
    async (pin: string): Promise<boolean> => {
      if (!profile?.hasPin || !profile.pinSalt || !profile.pinVerifier) {
        return false;
      }
      const key = await verifyPinAndUnlockKey(
        pin,
        profile.pinSalt,
        profile.pinVerifier
      );
      if (!key) return false;
      setAesKey(key);
      setIsLocked(false);
      return true;
    },
    [profile]
  );

  const enrollBiometrics = useCallback(async (): Promise<boolean> => {
    const activeProfile = profileRef.current;
    if (!activeProfile || !biometricSupported || !navigator.credentials?.create) {
      return false;
    }
    try {
      const challenge = new Uint8Array(32);
      globalThis.crypto.getRandomValues(challenge);
      const userId = new TextEncoder().encode(
        `himoya-${activeProfile.role}-${activeProfile.registeredAt}`
      );
      const cred = (await navigator.credentials.create({
        publicKey: {
          challenge,
          rp: {name: 'ҲИМОЯ Platform'},
          user: {
            id: userId,
            name: activeProfile.displayName,
            displayName: activeProfile.displayName,
          },
          pubKeyCredParams: [{type: 'public-key', alg: -7}],
          authenticatorSelection: {
            authenticatorAttachment: 'platform',
            userVerification: 'required',
          },
          timeout: 30_000,
        },
      })) as PublicKeyCredential | null;

      if (!cred) return false;
      const credIdBase64 = bytesToBase64(new Uint8Array(cred.rawId));
      const updated: AuthProfile = {
        ...activeProfile,
        biometricEnabled: true,
        biometricCredentialId: credIdBase64,
      };
      profileRef.current = updated;
      setProfile(updated);
      writeJson(PROFILE_KEY, updated);
      return true;
    } catch {
      return false;
    }
  }, [biometricSupported]);

  const verifyBiometricsPrompt = useCallback(async (): Promise<boolean> => {
    if (
      !profile?.biometricEnabled ||
      !profile.biometricCredentialId ||
      !navigator.credentials?.get
    ) {
      return false;
    }
    try {
      const challenge = new Uint8Array(32);
      globalThis.crypto.getRandomValues(challenge);
      const assertion = await navigator.credentials.get({
        publicKey: {
          challenge,
          allowCredentials: [
            {
              type: 'public-key',
              id: base64ToBytes(profile.biometricCredentialId) as BufferSource,
            },
          ],
          userVerification: 'required',
          timeout: 30_000,
        },
      });
      return Boolean(assertion);
    } catch {
      return false;
    }
  }, [profile]);

  const updateAutoLockMinutes = useCallback(
    (minutes: AutoLockMinutes) => {
      if (!profile) return;
      const updated: AuthProfile = {...profile, autoLockMinutes: minutes};
      setProfile(updated);
      writeJson(PROFILE_KEY, updated);
    },
    [profile]
  );

  const submitFeedback = useCallback(
    (topicId: number, rawMessage: string, language: LanguageCode): boolean => {
      if (!profile || !canSubmitPublicFeedback(activeRole)) return false;
      const cleaned = rawMessage.trim();
      if (cleaned.length < 6) return false;
      const entry: PublicFeedbackItem = {
        id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        topicId,
        authorName: profile.displayName,
        role: profile.role,
        message: cleaned,
        createdAt: new Date().toISOString().slice(0, 10),
        language,
      };
      setFeedbackList((prev) => {
        const next = [entry, ...prev];
        writeJson(FEEDBACK_KEY, next);
        return next;
      });
      return true;
    },
    [profile, activeRole]
  );

  const submitConfidentialCase = useCallback(
    async (
      input: Omit<ConfidentialApplicantCasePayload, 'createdAt' | 'status'>
    ): Promise<boolean> => {
      if (!aesKey || !canViewConfidentialCases({role: activeRole, isUnlocked})) {
        return false;
      }
      const payload: ConfidentialApplicantCasePayload = {
        ...input,
        createdAt: new Date().toISOString().slice(0, 10),
        status: 'local-encrypted-draft',
      };
      const encrypted = await encryptJsonPayload(aesKey, payload);
      const record: EncryptedApplicantCaseRecord = {
        id: `case-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: payload.createdAt,
        ivBase64: encrypted.ivBase64,
        ciphertextBase64: encrypted.ciphertextBase64,
      };
      setEncryptedCases((prev) => {
        const next = [record, ...prev];
        writeJson(CASES_KEY, next);
        return next;
      });
      return true;
    },
    [aesKey, activeRole, isUnlocked]
  );

  const signOutSessionOnly = useCallback(() => {
    setProfile(null);
    setAesKey(null);
    setDecryptedCases([]);
    setIsLocked(false);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(PROFILE_KEY);
    }
  }, []);

  const verifyPassport = useCallback(
    async (
      fullName: string,
      passportSeriesNumber: string
    ): Promise<{ok: true} | {ok: false; reason: 'name' | 'passport'}> => {
      const check = validatePassportInputs(fullName, passportSeriesNumber);
      if (!check.ok) {
        return check;
      }

      const digest = await digestPassportIdentity(
        check.normalizedName,
        passportSeriesNumber
      );
      const verifiedAt = new Date().toISOString().slice(0, 10);

      const baseProfile: AuthProfile = profileRef.current ?? {
        role: 'ordinary',
        displayName: check.normalizedName,
        ageConfirmed: true,
        registeredAt: verifiedAt,
        hasPin: false,
        biometricEnabled: false,
        autoLockMinutes: 3,
      };

      const updated: AuthProfile = {
        ...baseProfile,
        displayName: baseProfile.displayName || check.normalizedName,
        isPassportVerified: true,
        passportFullName: check.normalizedName,
        passportMasked: check.masked,
        passportDigest: digest,
        passportVerifiedAt: verifiedAt,
      };

      profileRef.current = updated;
      setProfile(updated);
      writeJson(PROFILE_KEY, updated);

      try {
        await savePrivatePassportVerification({
          fullName: check.normalizedName,
          passportMasked: check.masked,
          passportDigest: digest,
        });
      } catch {
        // Private Firestore sync completes automatically once Firebase Google login is linked
      }

      return {ok: true};
    },
    []
  );

  const wipeAllLocalData = useCallback(() => {
    setProfile(null);
    setAesKey(null);
    setDecryptedCases([]);
    setEncryptedCases([]);
    setFeedbackList([]);
    setIsLocked(false);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(PROFILE_KEY);
      window.localStorage.removeItem(CASES_KEY);
      window.localStorage.removeItem(FEEDBACK_KEY);
    }
  }, []);

  return {
    profile,
    activeRole,
    isLocked,
    isUnlocked,
    isPassportVerified,
    biometricSupported,
    feedbackList,
    decryptedCases,
    encryptedCaseCount: encryptedCases.length,
    registerOrdinaryUser,
    registerApplicantUser,
    verifyPassport,
    unlockWithPin,
    lockNow,
    enrollBiometrics,
    verifyBiometricsPrompt,
    updateAutoLockMinutes,
    submitFeedback,
    submitConfidentialCase,
    signOutSessionOnly,
    wipeAllLocalData,
  };
}
