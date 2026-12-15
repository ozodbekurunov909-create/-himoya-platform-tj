import React, {useEffect, useState} from 'react';
import {
  Bell,
  CheckCircle2,
  Clock,
  Fingerprint,
  KeyRound,
  Lock,
  LogOut,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import {PWA_TRANSLATIONS} from '../../i18n/pwaTranslations';
import {SECURITY_TRANSLATIONS} from '../../i18n/securityTranslations';
import {validatePinFormat} from '../../security/crypto';
import {
  canViewConfidentialCases,
  isUserPassportVerified,
} from '../../security/rbac';
import {
  getDeviceNotificationPermissionState,
  getNotificationPermissionState,
  initHimoyaNotifications,
  sendInstantNotification,
  type NotificationStatusState,
} from '../../utils/notifications';
import type {
  AuthProfile,
  AutoLockMinutes,
  ConfidentialApplicantCasePayload,
  DecryptedApplicantCaseItem,
  LanguageCode,
  UserRole,
} from '../../types/domain';

interface AccessPortalPanelProps {
  language: LanguageCode;
  profile: AuthProfile | null;
  activeRole: UserRole;
  isUnlocked: boolean;
  biometricSupported: boolean;
  decryptedCases: DecryptedApplicantCaseItem[];
  onRegisterOrdinary: (
    displayName: string,
    ageConfirmed: boolean,
    contactHint?: string,
    pin?: string,
    autoLockMinutes?: AutoLockMinutes
  ) => Promise<void> | void;
  onRegisterApplicant: (
    displayName: string,
    ageConfirmed: boolean,
    pin: string,
    contactHint?: string,
    autoLockMinutes?: AutoLockMinutes
  ) => Promise<void>;
  onLockNow: () => void;
  onEnrollBiometrics: () => Promise<boolean>;
  onUpdateAutoLock: (minutes: AutoLockMinutes) => void;
  onSubmitConfidentialCase: (
    input: Omit<ConfidentialApplicantCasePayload, 'createdAt' | 'status'>
  ) => Promise<boolean>;
  onSignOut: () => void;
  onWipeAll: () => void;
  onOpenPassportVerify?: () => void;
}

const PROFILE_STATUS_COPY: Record<
  LanguageCode,
  {
    pinLabel: string;
    pinEnabled: string;
    pinDisabled: string;
    bioLabel: string;
    bioEnabled: string;
    bioDisabled: string;
    passportLabel: string;
    passportPending: string;
    passportActive: string;
  }
> = {
  tg: {
    pinLabel: 'PIN-код',
    pinEnabled: 'Фаъол (PBKDF2)',
    pinDisabled: 'Насб нашудааст',
    bioLabel: 'Биометрия',
    bioEnabled: 'Фаъол',
    bioDisabled: 'Хомӯш',
    passportLabel: 'Шиноснома / Гувоҳнома',
    passportPending: 'То пайвасти сервери расмӣ маҳдуд аст',
    passportActive: 'Тасдиқшуда',
  },
  ru: {
    pinLabel: 'PIN-код',
    pinEnabled: 'Включён (PBKDF2)',
    pinDisabled: 'Не задан',
    bioLabel: 'Биометрия',
    bioEnabled: 'Активна',
    bioDisabled: 'Отключена',
    passportLabel: 'Паспорт / Удостоверение',
    passportPending: 'Отключена до официального сервера',
    passportActive: 'Подтверждён',
  },
  uz: {
    pinLabel: 'PIN-kod',
    pinEnabled: 'Yoqilgan (PBKDF2)',
    pinDisabled: 'O‘rnatilmagan',
    bioLabel: 'Biometriya',
    bioEnabled: 'Faol',
    bioDisabled: 'O‘chiq',
    passportLabel: 'Pasport / Guvohnoma',
    passportPending: 'Rasmiy server ulangungacha cheklangan',
    passportActive: 'Tasdiqlangan',
  },
  en: {
    pinLabel: 'PIN Lock',
    pinEnabled: 'Active (PBKDF2)',
    pinDisabled: 'Not set',
    bioLabel: 'Biometrics',
    bioEnabled: 'Active',
    bioDisabled: 'Off',
    passportLabel: 'Passport / ID',
    passportPending: 'Pending lawful backend connection',
    passportActive: 'Verified',
  },
};

export const AccessPortalPanel: React.FC<AccessPortalPanelProps> = ({
  language,
  profile,
  activeRole,
  isUnlocked,
  biometricSupported,
  decryptedCases,
  onRegisterOrdinary,
  onRegisterApplicant,
  onLockNow,
  onEnrollBiometrics,
  onUpdateAutoLock,
  onSubmitConfidentialCase,
  onSignOut,
  onWipeAll,
  onOpenPassportVerify,
}) => {
  const sec = SECURITY_TRANSLATIONS[language];
  const notifCopy = PWA_TRANSLATIONS[language].notifications;
  const passportReady = isUserPassportVerified(profile);

  const [notifStatus, setNotifStatus] = useState<NotificationStatusState>(
    getNotificationPermissionState
  );
  const [notifFeedback, setNotifFeedback] = useState<'sent' | 'blocked' | null>(
    null
  );

  useEffect(() => {
    let active = true;
    void getDeviceNotificationPermissionState().then((state) => {
      if (active) setNotifStatus(state);
    });
    return () => {
      active = false;
    };
  }, [profile]);

  const [selectedFlow, setSelectedFlow] = useState<'ordinary' | 'applicant'>(
    activeRole === 'applicant' ? 'applicant' : 'ordinary'
  );
  const [nameInput, setNameInput] = useState('');
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [contactHint, setContactHint] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [pinConfirm, setPinConfirm] = useState('');
  const [regError, setRegError] = useState<string | null>(null);
  const [regBusy, setRegBusy] = useState(false);

  // Applicant case state
  const [caseSubject, setCaseSubject] = useState('');
  const [caseRegion, setCaseRegion] = useState('');
  const [caseTypeIndex, setCaseTypeIndex] = useState(0);
  const [caseUrgency, setCaseUrgency] = useState<'standard' | 'urgent'>(
    'standard'
  );
  const [caseSummary, setCaseSummary] = useState('');
  const [caseError, setCaseError] = useState<string | null>(null);
  const [caseSaved, setCaseSaved] = useState(false);

  const [bioError, setBioError] = useState<string | null>(null);

  const handleEnableProfileNotifications = async () => {
    setNotifFeedback(null);
    const ok = await initHimoyaNotifications({
      requestPermission: true,
      language,
    });
    const latest = await getDeviceNotificationPermissionState();
    setNotifStatus(latest);
    if (ok) {
      const dispatched = await sendInstantNotification(
        notifCopy.testTitle,
        notifCopy.testBody,
        {tag: 'himoya-profile-test-notification'}
      );
      setNotifFeedback(dispatched ? 'sent' : 'blocked');
    } else {
      setNotifFeedback('blocked');
    }
  };

  const handleRegisterSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setRegError(null);

    if (nameInput.trim().length < 2) {
      setRegError(sec.validationNameError);
      return;
    }
    if (!ageConfirmed) {
      setRegError(sec.validationAgeError);
      return;
    }

    if (selectedFlow === 'ordinary') {
      setRegBusy(true);
      try {
        await onRegisterOrdinary(nameInput, ageConfirmed, contactHint);
        setNameInput('');
        setContactHint('');
        setAgeConfirmed(false);
      } finally {
        setRegBusy(false);
      }
      return;
    }

    if (!validatePinFormat(pinInput)) {
      setRegError(sec.validationPinFormatError);
      return;
    }
    if (pinInput.trim() !== pinConfirm.trim()) {
      setRegError(sec.validationPinMismatchError);
      return;
    }

    setRegBusy(true);
    try {
      await onRegisterApplicant(
        nameInput,
        ageConfirmed,
        pinInput,
        contactHint,
        3
      );
      setNameInput('');
      setContactHint('');
      setPinInput('');
      setPinConfirm('');
      setAgeConfirmed(false);
    } finally {
      setRegBusy(false);
    }
  };

  const handleCaseSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setCaseError(null);
    setCaseSaved(false);

    if (
      caseSubject.trim().length < 4 ||
      caseRegion.trim().length < 2 ||
      caseSummary.trim().length < 8
    ) {
      setCaseError(sec.caseValidationError);
      return;
    }

    const ok = await onSubmitConfidentialCase({
      subject: caseSubject.trim(),
      region: caseRegion.trim(),
      incidentType: sec.caseTypes[caseTypeIndex] ?? sec.caseTypes[0],
      urgency: caseUrgency,
      summary: caseSummary.trim(),
    });

    if (ok) {
      setCaseSubject('');
      setCaseRegion('');
      setCaseSummary('');
      setCaseSaved(true);
    }
  };

  const handleBiometricEnroll = async () => {
    setBioError(null);
    const ok = await onEnrollBiometrics();
    if (!ok) {
      setBioError(sec.biometricErrorNotice);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Role Portal Banner */}
      <section className="rounded-2xl border border-[#B8903E]/45 bg-white p-6 shadow-sm dark:border-[#D4AE5C]/40 dark:bg-[#0C261D]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0B3B2B]/20 bg-[#EFF5F2] text-[#0B3B2B] dark:border-[#245644] dark:bg-[#103227] dark:text-[#D4AE5C]">
              <UserCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="max-w-2xl">
              <h2 className="font-editorial text-xl font-bold text-[#0B3B2B] dark:text-white">
                {sec.portalTitle}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3C5249] sm:text-sm dark:text-[#B5CBC2]">
                {sec.portalSubtitle}
              </p>
            </div>
          </div>

          {profile && (
            <div className="flex flex-wrap items-center gap-2">
              {profile.hasPin && (
                <button
                  type="button"
                  onClick={onLockNow}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0B3B2B] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{sec.lockNowButton}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#C7D8D1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B3B2B] hover:bg-[#EBF2F6] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{sec.signOutButton}</span>
              </button>

              <button
                type="button"
                onClick={onWipeAll}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#8C161D]/40 bg-[#8C161D]/5 px-3.5 py-1.5 text-xs font-semibold text-[#8C161D] hover:bg-[#8C161D]/15 dark:border-[#C94B56]/45 dark:text-[#F5B4BA]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{sec.wipeDataButton}</span>
              </button>
            </div>
          )}
        </div>

        {/* Active Profile Card OR Two-Role Registration Picker */}
        {profile ? (
          <div className="mt-5 space-y-5 border-t border-[#E3ECE8] pt-5 dark:border-[#1B4234]">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DCE7E2] bg-[#F7F9FA] p-4 dark:border-[#1B4234] dark:bg-[#082017]">
              <div className="space-y-2">
                <p className="text-xs font-bold tracking-wider text-[#9A742B] uppercase dark:text-[#D4AE5C]">
                  {profile.role === 'applicant'
                    ? sec.roleApplicantTitle
                    : sec.roleOrdinaryTitle}
                </p>
                <p className="font-editorial mt-0.5 text-lg font-bold text-[#0B3B2B] dark:text-white">
                  {profile.displayName}
                </p>
                <p className="text-xs text-[#5C736A] dark:text-[#9DBCB0]">
                  {profile.role === 'applicant'
                    ? sec.roleApplicantBadge
                    : sec.roleOrdinaryBadge}{' '}
                  · {profile.registeredAt}
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                  <span className="rounded-md border border-[#C7D8D1] bg-white px-2.5 py-0.5 text-[#3C5249] dark:border-[#245644] dark:bg-[#0C261D] dark:text-[#B5CBC2]">
                    {PROFILE_STATUS_COPY[language].pinLabel}:{' '}
                    <strong className="text-[#0B3B2B] dark:text-[#EDF4F1]">
                      {profile.hasPin
                        ? PROFILE_STATUS_COPY[language].pinEnabled
                        : PROFILE_STATUS_COPY[language].pinDisabled}
                    </strong>
                  </span>
                  <span className="rounded-md border border-[#C7D8D1] bg-white px-2.5 py-0.5 text-[#3C5249] dark:border-[#245644] dark:bg-[#0C261D] dark:text-[#B5CBC2]">
                    {PROFILE_STATUS_COPY[language].bioLabel}:{' '}
                    <strong className="text-[#0B3B2B] dark:text-[#EDF4F1]">
                      {profile.biometricEnabled
                        ? PROFILE_STATUS_COPY[language].bioEnabled
                        : PROFILE_STATUS_COPY[language].bioDisabled}
                    </strong>
                  </span>
                  <span className="rounded-md border border-[#B8903E]/40 bg-[#FFFDF5] px-2.5 py-0.5 text-[#5C736A] dark:border-[#D4AE5C]/40 dark:bg-[#10291F] dark:text-[#CBE0D7]">
                    {PROFILE_STATUS_COPY[language].passportLabel}:{' '}
                    <strong className="text-[#8F6A23] dark:text-[#D4AE5C]">
                      {passportReady
                        ? `${PROFILE_STATUS_COPY[language].passportActive}${
                            profile.passportMasked
                              ? ` (${profile.passportMasked})`
                              : ''
                          }`
                        : PROFILE_STATUS_COPY[language].passportPending}
                    </strong>
                    {!passportReady && onOpenPassportVerify && (
                      <button
                        type="button"
                        onClick={onOpenPassportVerify}
                        className="ml-2 font-bold text-[#0B3B2B] underline hover:opacity-80 dark:text-[#F4DC96]"
                      >
                        +
                      </button>
                    )}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#0B3B2B]/30 bg-white px-4 py-1.5 text-xs font-semibold text-[#0B3B2B] hover:bg-[#EBF2F6] dark:border-[#D4AE5C]/40 dark:bg-[#0C261D] dark:text-[#D4AE5C]"
              >
                <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{sec.switchRoleButton}</span>
              </button>
            </div>

            {/* RBAC Isolation Notice when Ordinary User is active */}
            {profile.role === 'ordinary' && (
              <div className="flex items-start gap-3 rounded-xl border border-[#8C161D]/30 bg-[#8C161D]/5 p-4 text-xs leading-relaxed text-[#11241D] dark:border-[#C94B56]/40 dark:bg-[#7F1D24]/20 dark:text-[#EDF4F1]">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#8C161D] dark:text-[#F5B4BA]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-bold text-[#8C161D] dark:text-[#F5B4BA]">
                    {sec.rbacOrdinaryBlockedTitle}
                  </p>
                  <p className="mt-1">{sec.rbacOrdinaryBlockedBody}</p>
                </div>
              </div>
            )}

            {/* Session Controls: Auto-Lock & Biometric WebAuthn when PIN protection is active */}
            {profile.hasPin && (
              <div className="rounded-xl border border-[#DCE7E2] bg-[#FBFBF9] p-4 dark:border-[#1B4234] dark:bg-[#082017]">
                <h3 className="flex items-center gap-2 text-xs font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>{sec.securitySettingsTitle}</span>
                </h3>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#3C5249] dark:text-[#B5CBC2]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{sec.autoLockLabel}</span>
                    </p>
                    <div className="mt-2 flex gap-2">
                      {([1, 3, 5] as AutoLockMinutes[]).map((mins) => (
                        <button
                          key={mins}
                          type="button"
                          onClick={() => onUpdateAutoLock(mins)}
                          aria-pressed={profile.autoLockMinutes === mins}
                          className={`min-h-[36px] flex-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                            profile.autoLockMinutes === mins
                              ? 'border-[#0B3B2B] bg-[#0B3B2B] text-white dark:border-[#D4AE5C] dark:bg-[#D4AE5C] dark:text-[#061A13]'
                              : 'border-[#C7D8D1] bg-white text-[#11241D] dark:border-[#245644] dark:bg-[#0C261D] dark:text-[#EDF4F1]'
                          }`}
                        >
                          {mins} {sec.autoLockMinutesSuffix}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#3C5249] dark:text-[#B5CBC2]">
                      <Fingerprint className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{sec.biometricLabel}</span>
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#5C736A] dark:text-[#9DBCB0]">
                      {biometricSupported
                        ? sec.biometricSupported
                        : sec.biometricUnsupported}
                    </p>
                    {biometricSupported && (
                      <div className="mt-2">
                        {profile.biometricEnabled ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>{sec.biometricEnabledState}</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={handleBiometricEnroll}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#0B3B2B] bg-white px-3 py-1 text-xs font-semibold text-[#0B3B2B] hover:bg-[#EBF2F6] dark:border-[#D4AE5C] dark:bg-[#0C261D] dark:text-[#D4AE5C]"
                          >
                            <Fingerprint className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{sec.biometricEnableButton}</span>
                          </button>
                        )}
                      </div>
                    )}
                    {bioError && (
                      <p className="mt-1.5 text-[11px] font-medium text-[#8C161D] dark:text-[#F5B4BA]">
                        {bioError}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Profile Device Notification Activation & Test */}
            <div className="rounded-xl border border-[#DCE7E2] bg-[#FBFBF9] p-4 dark:border-[#1B4234] dark:bg-[#082017]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-2 text-xs font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
                  <Bell className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{notifCopy.sectionTitle}</span>
                </p>
                <span className="rounded-full border border-[#C7D8D1] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#5C736A] dark:border-[#245644] dark:bg-[#0C261D] dark:text-[#9DBCB0]">
                  {notifStatus === 'granted'
                    ? notifCopy.statusGranted
                    : notifStatus === 'denied'
                      ? notifCopy.statusDenied
                      : notifStatus === 'default'
                        ? notifCopy.statusDefault
                        : notifCopy.statusUnsupported}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                {notifCopy.sectionDesc}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => void handleEnableProfileNotifications()}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-full bg-[#0B3B2B] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
                >
                  <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{notifCopy.buttonLabel}</span>
                </button>
                {notifFeedback === 'sent' && (
                  <span
                    role="status"
                    className="text-xs font-semibold text-[#0B3B2B] dark:text-[#AEE6CF]"
                  >
                    {notifCopy.sentFeedback}
                  </span>
                )}
                {notifFeedback === 'blocked' && (
                  <span
                    role="status"
                    className="text-xs font-medium text-[#8C161D] dark:text-[#F5B4BA]"
                  >
                    {notifCopy.blockedFeedback}
                  </span>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-5 border-t border-[#E3ECE8] pt-5 dark:border-[#1B4234]">
            {/* Two Independent Role Flow Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedFlow('ordinary');
                  setRegError(null);
                }}
                aria-pressed={selectedFlow === 'ordinary'}
                className={`rounded-xl border p-4 text-left transition-all ${
                  selectedFlow === 'ordinary'
                    ? 'border-[#0B3B2B] bg-[#EFF6F3] ring-1 ring-[#0B3B2B] dark:border-[#D4AE5C] dark:bg-[#11372A]'
                    : 'border-[#DCE7E2] bg-[#F8FAFB] hover:border-[#0B3B2B]/50 dark:border-[#1B4234] dark:bg-[#082017]'
                }`}
              >
                <p className="text-xs font-bold tracking-wider text-[#0B3B2B] uppercase dark:text-[#D4AE5C]">
                  {sec.roleOrdinaryTitle}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#5C736A] dark:text-[#9DBCB0]">
                  {sec.roleOrdinaryBadge}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                  {sec.roleOrdinaryDesc}
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedFlow('applicant');
                  setRegError(null);
                }}
                aria-pressed={selectedFlow === 'applicant'}
                className={`rounded-xl border p-4 text-left transition-all ${
                  selectedFlow === 'applicant'
                    ? 'border-[#0B3B2B] bg-[#EFF6F3] ring-1 ring-[#0B3B2B] dark:border-[#D4AE5C] dark:bg-[#11372A]'
                    : 'border-[#DCE7E2] bg-[#F8FAFB] hover:border-[#B8903E]/60 dark:border-[#1B4234] dark:bg-[#082017]'
                }`}
              >
                <p className="text-xs font-bold tracking-wider text-[#8F6A23] uppercase dark:text-[#D4AE5C]">
                  {sec.roleApplicantTitle}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#5C736A] dark:text-[#9DBCB0]">
                  {sec.roleApplicantBadge}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                  {sec.roleApplicantDesc}
                </p>
              </button>
            </div>

            {/* Honest Passport Backend Gate Warning when Applicant Flow is Selected */}
            {selectedFlow === 'applicant' && (
              <div className="rounded-xl border border-[#B8903E]/55 bg-[#FFFDF5] p-4 text-xs leading-relaxed text-[#11241D] dark:border-[#D4AE5C]/45 dark:bg-[#13291E] dark:text-[#EDF4F1]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold text-[#8F6A23] dark:text-[#D4AE5C]">
                    {sec.passportNoticeTitle}
                  </p>
                  <span className="rounded-md border border-[#B8903E]/40 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#8F6A23] dark:border-[#D4AE5C]/40 dark:bg-[#082017] dark:text-[#D4AE5C]">
                    {passportReady ? 'Active' : sec.passportStatusBadge}
                  </span>
                </div>
                <p className="mt-1.5 text-[#3C5249] dark:text-[#B5CBC2]">
                  {sec.passportNoticeBody}
                </p>
              </div>
            )}

            {/* Registration Form */}
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-display-name"
                    className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                  >
                    {sec.nameLabel}
                  </label>
                  <input
                    id="reg-display-name"
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder={sec.namePlaceholder}
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-sm text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-contact-hint"
                    className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                  >
                    {sec.contactHintLabel}
                  </label>
                  <input
                    id="reg-contact-hint"
                    type="text"
                    value={contactHint}
                    onChange={(e) => setContactHint(e.target.value)}
                    placeholder={sec.contactHintPlaceholder}
                    className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-sm text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
                  />
                </div>
              </div>

              {selectedFlow === 'applicant' && (
                <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#DCE7E2] bg-[#F8FAFB] p-4 sm:grid-cols-2 dark:border-[#1B4234] dark:bg-[#082017]">
                  <div>
                    <label
                      htmlFor="reg-pin-input"
                      className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                    >
                      {sec.pinLabel}
                    </label>
                    <input
                      id="reg-pin-input"
                      type="password"
                      inputMode="numeric"
                      autoComplete="new-password"
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      placeholder={sec.pinPlaceholder}
                      className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#C7D8D1] bg-white px-3 text-sm tracking-widest text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#0C261D] dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reg-pin-confirm"
                      className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                    >
                      {sec.pinConfirmLabel}
                    </label>
                    <input
                      id="reg-pin-confirm"
                      type="password"
                      inputMode="numeric"
                      autoComplete="new-password"
                      value={pinConfirm}
                      onChange={(e) => setPinConfirm(e.target.value)}
                      placeholder={sec.pinPlaceholder}
                      className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#C7D8D1] bg-white px-3 text-sm tracking-widest text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#0C261D] dark:text-white"
                    />
                  </div>

                  <p className="text-[11px] leading-relaxed text-[#5C736A] sm:col-span-2 dark:text-[#9DBCB0]">
                    {sec.pinHelper}
                  </p>
                </div>
              )}

              <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#DCE7E2] bg-[#FBFBF9] p-3 text-xs leading-relaxed text-[#11241D] dark:border-[#1B4234] dark:bg-[#082017] dark:text-[#EDF4F1]">
                <input
                  type="checkbox"
                  checked={ageConfirmed}
                  onChange={(e) => setAgeConfirmed(e.target.checked)}
                  className="mt-0.5 accent-[#0B3B2B]"
                />
                <span>{sec.ageConfirmLabel}</span>
              </label>

              {regError && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#8C161D]/35 bg-[#8C161D]/10 px-3 py-2 text-xs font-medium text-[#8C161D] dark:border-[#C94B56]/45 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]"
                >
                  {regError}
                </p>
              )}

              <button
                type="submit"
                disabled={regBusy}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0B3B2B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#082B1F] disabled:opacity-50 dark:bg-[#D4AE5C] dark:text-[#061A13]"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>
                  {selectedFlow === 'applicant'
                    ? sec.registerApplicantSubmit
                    : sec.registerOrdinarySubmit}
                </span>
              </button>
            </form>
          </div>
        )}
      </section>

      {/* Confidential Encrypted Applicant Workspace & Tracker (Strictly RBAC Gated) */}
      {canViewConfidentialCases({role: activeRole, isUnlocked}) && (
        <section className="rounded-2xl border border-[#0B3B2B]/40 bg-white p-6 shadow-sm dark:border-[#D4AE5C]/45 dark:bg-[#0C261D]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-editorial text-xl font-bold text-[#0B3B2B] dark:text-white">
                {sec.applicantWorkspaceTitle}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                {sec.applicantWorkspaceSubtitle}
              </p>
            </div>
            <span className="rounded-md border border-[#B8903E]/40 bg-[#FFFDF5] px-2.5 py-1 text-[11px] font-semibold text-[#8F6A23] dark:border-[#D4AE5C]/40 dark:bg-[#082017] dark:text-[#D4AE5C]">
              AES-256-GCM
            </span>
          </div>

          <div className="mt-4 rounded-xl border border-[#B8903E]/45 bg-[#FFFDF5] p-3.5 text-xs text-[#3C5249] dark:border-[#D4AE5C]/35 dark:bg-[#13291E] dark:text-[#CBE0D7]">
            <strong className="text-[#8F6A23] dark:text-[#D4AE5C]">
              {sec.passportNoticeTitle}:{' '}
            </strong>
            <span>{sec.passportNoticeBody}</span>
          </div>

          <form onSubmit={handleCaseSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="case-subject-input"
                  className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                >
                  {sec.caseSubjectLabel}
                </label>
                <input
                  id="case-subject-input"
                  type="text"
                  value={caseSubject}
                  onChange={(e) => setCaseSubject(e.target.value)}
                  placeholder={sec.caseSubjectPlaceholder}
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-sm text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="case-region-input"
                  className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                >
                  {sec.caseRegionLabel}
                </label>
                <input
                  id="case-region-input"
                  type="text"
                  value={caseRegion}
                  onChange={(e) => setCaseRegion(e.target.value)}
                  placeholder={sec.caseRegionPlaceholder}
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-sm text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="case-type-select"
                  className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                >
                  {sec.caseTypeLabel}
                </label>
                <select
                  id="case-type-select"
                  value={caseTypeIndex}
                  onChange={(e) => setCaseTypeIndex(Number(e.target.value))}
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-sm text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
                >
                  {sec.caseTypes.map((label, idx) => (
                    <option key={label} value={idx}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]">
                  {sec.caseUrgencyLabel}
                </p>
                <div className="mt-1.5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCaseUrgency('standard')}
                    className={`min-h-[42px] flex-1 rounded-xl border px-3 text-xs font-semibold ${
                      caseUrgency === 'standard'
                        ? 'border-[#0B3B2B] bg-[#0B3B2B] text-white dark:border-[#D4AE5C] dark:bg-[#D4AE5C] dark:text-[#061A13]'
                        : 'border-[#C7D8D1] bg-[#F7F9FA] text-[#11241D] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]'
                    }`}
                  >
                    {sec.urgencyStandard}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCaseUrgency('urgent')}
                    className={`min-h-[42px] flex-1 rounded-xl border px-3 text-xs font-semibold ${
                      caseUrgency === 'urgent'
                        ? 'border-[#8C161D] bg-[#8C161D] text-white'
                        : 'border-[#C7D8D1] bg-[#F7F9FA] text-[#11241D] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]'
                    }`}
                  >
                    {sec.urgencyUrgent}
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="case-summary-textarea"
                className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
              >
                {sec.caseSummaryLabel}
              </label>
              <textarea
                id="case-summary-textarea"
                rows={3}
                value={caseSummary}
                onChange={(e) => setCaseSummary(e.target.value)}
                placeholder={sec.caseSummaryPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] p-3 text-sm text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
              />
            </div>

            {caseError && (
              <p
                role="alert"
                className="rounded-lg border border-[#8C161D]/35 bg-[#8C161D]/10 px-3 py-2 text-xs font-medium text-[#8C161D] dark:border-[#C94B56]/45 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]"
              >
                {caseError}
              </p>
            )}

            {caseSaved && (
              <p
                role="status"
                className="flex items-center gap-1.5 rounded-lg border border-[#0B3B2B]/25 bg-[#EFF6F3] px-3 py-2 text-xs font-semibold text-[#0B3B2B] dark:border-[#D4AE5C]/35 dark:bg-[#11372A] dark:text-[#D4AE5C]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{sec.caseSavedNotice}</span>
              </p>
            )}

            <div>
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0B3B2B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>{sec.caseSubmitButton}</span>
              </button>
            </div>
          </form>

          {/* Private Decrypted Request Tracker */}
          <div className="mt-7 border-t border-[#E3ECE8] pt-5 dark:border-[#1B4234]">
            <h4 className="font-editorial text-lg font-bold text-[#0B3B2B] dark:text-white">
              {sec.caseTrackerTitle}
            </h4>

            {decryptedCases.length === 0 ? (
              <p className="mt-2 text-xs text-[#5C736A] dark:text-[#9DBCB0]">
                {sec.caseTrackerEmpty}
              </p>
            ) : (
              <div className="mt-3 space-y-3">
                {decryptedCases.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-[#DCE7E2] bg-[#F7F9FA] p-4 dark:border-[#1B4234] dark:bg-[#082017]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
                        {item.subject}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                          item.urgency === 'urgent'
                            ? 'bg-[#8C161D] text-white'
                            : 'bg-[#0B3B2B]/10 text-[#0B3B2B] dark:bg-[#D4AE5C]/20 dark:text-[#D4AE5C]'
                        }`}
                      >
                        {item.urgency === 'urgent'
                          ? sec.urgencyUrgent
                          : sec.urgencyStandard}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#5C736A] dark:text-[#9DBCB0]">
                      {item.region} · {item.incidentType} · {item.createdAt}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#11241D] dark:text-[#EDF4F1]">
                      {item.summary}
                    </p>
                    <p className="mt-2 text-[11px] font-semibold text-[#8F6A23] dark:text-[#D4AE5C]">
                      ●{' '}
                      {item.status === 'awaiting-lawful-channel'
                        ? sec.statusAwaitingChannel
                        : sec.statusDraftEncrypted}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
