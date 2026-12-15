import React, {useEffect, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Fingerprint,
  KeyRound,
  ShieldCheck,
  X,
} from 'lucide-react';
import {SECURITY_TRANSLATIONS} from '../../i18n/securityTranslations';
import {
  canSkipPinForRole,
  normalizePinDigits,
  resolvePostPinTarget,
  validateAuthStepOneInput,
  validateAuthStepPinInput,
  type AuthGateStep,
} from '../../security/authGateLogic';
import type {
  AutoLockMinutes,
  LanguageCode,
  RegisteredRole,
} from '../../types/domain';
import {EmblemMark} from '../layout/EmblemMark';

export interface AuthGateResult {
  role: RegisteredRole;
  pinSet: boolean;
  biometricEnabled: boolean;
}

interface AuthGateProps {
  isOpen: boolean;
  language: LanguageCode;
  initialRole?: RegisteredRole;
  biometricSupported: boolean;
  onClose: () => void;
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
  onEnrollBiometrics: () => Promise<boolean>;
  onAuthenticated?: (result: AuthGateResult) => void;
}

export const AuthGate: React.FC<AuthGateProps> = ({
  isOpen,
  language,
  initialRole = 'ordinary',
  biometricSupported,
  onClose,
  onRegisterOrdinary,
  onRegisterApplicant,
  onEnrollBiometrics,
  onAuthenticated,
}) => {
  const sec = SECURITY_TRANSLATIONS[language];

  const [step, setStep] = useState<AuthGateStep>('login');
  const [role, setRole] = useState<RegisteredRole>(initialRole);
  const [displayName, setDisplayName] = useState('');
  const [contactHint, setContactHint] = useState('');
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [pin, setPin] = useState('');
  const [pinConfirm, setPinConfirm] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [liveBiometricAvailable, setLiveBiometricAvailable] =
    useState<boolean>(biometricSupported);

  useEffect(() => {
    if (!isOpen) return;
    setStep('login');
    setRole(initialRole);
    setDisplayName('');
    setContactHint('');
    setAgeConfirmed(false);
    setPin('');
    setPinConfirm('');
    setErrorMsg(null);
    setBusy(false);
    setLiveBiometricAvailable(biometricSupported);

    let active = true;
    const detectBiometrics = async () => {
      if (
        typeof window !== 'undefined' &&
        window.PublicKeyCredential &&
        typeof window.PublicKeyCredential
          .isUserVerifyingPlatformAuthenticatorAvailable === 'function'
      ) {
        try {
          const available =
            await window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
          if (active) setLiveBiometricAvailable(Boolean(available));
        } catch {
          if (active) setLiveBiometricAvailable(false);
        }
      }
    };
    void detectBiometrics();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      active = false;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, initialRole, biometricSupported, onClose, busy]);

  if (!isOpen) return null;

  const stepNumber = step === 'login' ? 1 : step === 'pin' ? 2 : 3;

  const completeAndClose = (result: AuthGateResult) => {
    onAuthenticated?.(result);
    onClose();
  };

  const handleStepOneContinue = (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);
    const check = validateAuthStepOneInput(displayName, ageConfirmed);
    if (!check.valid) {
      setErrorMsg(
        check.errorKey === 'name'
          ? sec.validationNameError
          : sec.validationAgeError
      );
      return;
    }
    setStep('pin');
  };

  const handlePinSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);

    const pinCheck = validateAuthStepPinInput(pin, pinConfirm);
    if (!pinCheck.valid) {
      setErrorMsg(
        pinCheck.errorKey === 'format'
          ? sec.validationPinFormatError
          : sec.validationPinMismatchError
      );
      return;
    }

    setBusy(true);
    try {
      if (role === 'applicant') {
        await onRegisterApplicant(displayName, ageConfirmed, pin, contactHint, 3);
      } else {
        await onRegisterOrdinary(displayName, ageConfirmed, contactHint, pin, 3);
      }

      if (resolvePostPinTarget(liveBiometricAvailable, true) === 'biometric') {
        setStep('biometric');
      } else {
        completeAndClose({role, pinSet: true, biometricEnabled: false});
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSkipPinOrdinary = async () => {
    if (!canSkipPinForRole(role)) return;
    setErrorMsg(null);
    setBusy(true);
    try {
      await onRegisterOrdinary(displayName, ageConfirmed, contactHint);
      completeAndClose({role: 'ordinary', pinSet: false, biometricEnabled: false});
    } finally {
      setBusy(false);
    }
  };

  const handleEnableBiometrics = async () => {
    setErrorMsg(null);
    setBusy(true);
    try {
      const enrolled = await onEnrollBiometrics();
      if (enrolled) {
        completeAndClose({role, pinSet: true, biometricEnabled: true});
      } else {
        setErrorMsg(sec.biometricErrorNotice);
      }
    } finally {
      setBusy(false);
    }
  };

  const handlePinOnlyFinish = () => {
    completeAndClose({role, pinSet: true, biometricEnabled: false});
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-gate-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#061A13]/80 p-4 backdrop-blur-sm"
    >
      <div className="relative my-auto w-full max-w-lg rounded-2xl border border-[#C59B43]/60 bg-white p-6 shadow-2xl sm:p-7 dark:border-[#D4AE5C]/50 dark:bg-[#0C261D]">
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <EmblemMark
              className="h-11 w-11 shrink-0 rounded-full bg-white p-0.5 shadow-sm ring-1 ring-[#C59B43]/60"
              decorative
            />
            <div>
              <p className="tabular-nums text-[11px] font-bold tracking-wider text-[#9A742B] uppercase dark:text-[#D4AE5C]">
                {sec.authGate.stepLabel} {stepNumber} / 3
              </p>
              <h2
                id="auth-gate-title"
                className="font-editorial text-lg font-bold text-[#0B3B2B] sm:text-xl dark:text-white"
              >
                {sec.authGate.modalTitle}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            aria-label={sec.authGate.closeLabel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCE7E2] bg-[#F7F9FA] text-[#3C5249] transition-colors hover:bg-[#EBF2F6] hover:text-[#0B3B2B] dark:border-[#245644] dark:bg-[#082017] dark:text-[#CBE0D7]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Step 1: Role Selection, Safe Alias & Age Confirmation */}
        {step === 'login' && (
          <form onSubmit={handleStepOneContinue} className="mt-5 space-y-4">
            <p className="text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
              {sec.authGate.modalSubtitle}
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setRole('ordinary');
                  setErrorMsg(null);
                }}
                aria-pressed={role === 'ordinary'}
                className={`rounded-xl border p-3.5 text-left transition-all ${
                  role === 'ordinary'
                    ? 'border-[#0B3B2B] bg-[#EFF6F3] ring-1 ring-[#0B3B2B] dark:border-[#D4AE5C] dark:bg-[#11372A]'
                    : 'border-[#DCE7E2] bg-[#F8FAFB] hover:border-[#0B3B2B]/50 dark:border-[#1B4234] dark:bg-[#082017]'
                }`}
              >
                <p className="text-xs font-bold tracking-wider text-[#0B3B2B] uppercase dark:text-[#D4AE5C]">
                  {sec.roleOrdinaryTitle}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-[#5C736A] dark:text-[#9DBCB0]">
                  {sec.roleOrdinaryBadge}
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setRole('applicant');
                  setErrorMsg(null);
                }}
                aria-pressed={role === 'applicant'}
                className={`rounded-xl border p-3.5 text-left transition-all ${
                  role === 'applicant'
                    ? 'border-[#0B3B2B] bg-[#EFF6F3] ring-1 ring-[#0B3B2B] dark:border-[#D4AE5C] dark:bg-[#11372A]'
                    : 'border-[#DCE7E2] bg-[#F8FAFB] hover:border-[#B8903E]/60 dark:border-[#1B4234] dark:bg-[#082017]'
                }`}
              >
                <p className="text-xs font-bold tracking-wider text-[#8F6A23] uppercase dark:text-[#D4AE5C]">
                  {sec.roleApplicantTitle}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-[#5C736A] dark:text-[#9DBCB0]">
                  {sec.roleApplicantBadge}
                </p>
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label
                  htmlFor="auth-gate-name"
                  className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                >
                  {sec.nameLabel}
                </label>
                <input
                  id="auth-gate-name"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder={sec.namePlaceholder}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-sm text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-gate-contact"
                  className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                >
                  {sec.contactHintLabel}
                </label>
                <input
                  id="auth-gate-contact"
                  type="text"
                  value={contactHint}
                  onChange={(e) => setContactHint(e.target.value)}
                  placeholder={sec.contactHintPlaceholder}
                  className="mt-1 min-h-[42px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-sm text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
                />
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#DCE7E2] bg-[#FBFBF9] p-3 text-xs leading-relaxed text-[#11241D] dark:border-[#1B4234] dark:bg-[#082017] dark:text-[#EDF4F1]">
              <input
                type="checkbox"
                checked={ageConfirmed}
                onChange={(e) => setAgeConfirmed(e.target.checked)}
                className="mt-0.5 accent-[#0B3B2B]"
              />
              <span>{sec.ageConfirmLabel}</span>
            </label>

            <p className="rounded-xl border border-[#B8903E]/35 bg-[#FFFDF5] px-3 py-2 text-[11px] leading-relaxed text-[#5C736A] dark:border-[#D4AE5C]/30 dark:bg-[#13291E] dark:text-[#CBE0D7]">
              {sec.authGate.honestSessionNote}
            </p>

            {errorMsg && (
              <p
                role="alert"
                className="rounded-lg border border-[#8C161D]/35 bg-[#8C161D]/10 px-3 py-2 text-xs font-medium text-[#8C161D] dark:border-[#C94B56]/45 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]"
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0B3B2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
            >
              <span>{sec.authGate.continueButton}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        )}

        {/* Step 2: PBKDF2-SHA256 PIN Setup */}
        {step === 'pin' && (
          <form onSubmit={handlePinSubmit} className="mt-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              <h3>{sec.authGate.pinStepTitle}</h3>
            </div>
            <p className="text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
              {sec.authGate.pinStepSubtitle}
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="auth-gate-pin"
                  className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                >
                  {sec.pinLabel}
                </label>
                <input
                  id="auth-gate-pin"
                  type="password"
                  inputMode="numeric"
                  maxLength={8}
                  autoComplete="new-password"
                  value={pin}
                  onChange={(e) => setPin(normalizePinDigits(e.target.value))}
                  placeholder="••••"
                  required
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-center text-base tracking-widest text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-gate-pin-confirm"
                  className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
                >
                  {sec.pinConfirmLabel}
                </label>
                <input
                  id="auth-gate-pin-confirm"
                  type="password"
                  inputMode="numeric"
                  maxLength={8}
                  autoComplete="new-password"
                  value={pinConfirm}
                  onChange={(e) =>
                    setPinConfirm(normalizePinDigits(e.target.value))
                  }
                  placeholder="••••"
                  required
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] px-3 text-center text-base tracking-widest text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
                />
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-[#5C736A] dark:text-[#9DBCB0]">
              {sec.pinHelper}
            </p>

            {errorMsg && (
              <p
                role="alert"
                className="rounded-lg border border-[#8C161D]/35 bg-[#8C161D]/10 px-3 py-2 text-xs font-medium text-[#8C161D] dark:border-[#C94B56]/45 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]"
              >
                {errorMsg}
              </p>
            )}

            <div className="space-y-2.5 pt-1">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0B3B2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#082B1F] disabled:opacity-50 dark:bg-[#D4AE5C] dark:text-[#061A13]"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{sec.authGate.pinSaveButton}</span>
              </button>

              {canSkipPinForRole(role) && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleSkipPinOrdinary}
                  className="inline-flex min-h-[40px] w-full items-center justify-center rounded-full border border-[#C7D8D1] bg-[#F7F9FA] px-4 py-2 text-xs font-semibold text-[#0B3B2B] hover:bg-[#EBF2F6] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]"
                >
                  {sec.authGate.pinSkipButton}
                </button>
              )}

              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setErrorMsg(null);
                  setStep('login');
                }}
                className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 text-xs font-semibold text-[#5C736A] hover:text-[#0B3B2B] dark:text-[#9DBCB0] dark:hover:text-[#D4AE5C]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{sec.authGate.backButton}</span>
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Optional Platform WebAuthn Biometrics */}
        {step === 'biometric' && (
          <div className="mt-5 space-y-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B8903E]/45 bg-[#EFF6F3] text-[#0B3B2B] dark:border-[#D4AE5C]/45 dark:bg-[#103227] dark:text-[#D4AE5C]">
              <Fingerprint className="h-7 w-7" aria-hidden="true" />
            </div>

            <div>
              <h3 className="font-editorial text-lg font-bold text-[#0B3B2B] dark:text-white">
                {sec.authGate.biometricStepTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                {sec.authGate.biometricStepSubtitle}
              </p>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="rounded-lg border border-[#8C161D]/35 bg-[#8C161D]/10 px-3 py-2 text-xs font-medium text-[#8C161D] dark:border-[#C94B56]/45 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]"
              >
                {errorMsg}
              </p>
            )}

            <div className="flex flex-col gap-2.5 pt-1">
              <button
                type="button"
                disabled={busy}
                onClick={handleEnableBiometrics}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0B3B2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#082B1F] disabled:opacity-50 dark:bg-[#D4AE5C] dark:text-[#061A13]"
              >
                <Fingerprint className="h-4 w-4" aria-hidden="true" />
                <span>{sec.authGate.biometricConfirmButton}</span>
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={handlePinOnlyFinish}
                className="inline-flex min-h-[42px] w-full items-center justify-center rounded-full border border-[#C7D8D1] bg-[#F7F9FA] px-4 py-2 text-xs font-semibold text-[#0B3B2B] hover:bg-[#EBF2F6] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]"
              >
                {sec.authGate.biometricSkipButton}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
