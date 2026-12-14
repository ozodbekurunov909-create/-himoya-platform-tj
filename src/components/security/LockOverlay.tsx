import React, {useState} from 'react';
import {Fingerprint, KeyRound, Lock, LogOut} from 'lucide-react';
import {SECURITY_TRANSLATIONS} from '../../i18n/securityTranslations';
import type {LanguageCode} from '../../types/domain';
import {EmblemMark} from '../layout/EmblemMark';

interface LockOverlayProps {
  isOpen: boolean;
  language: LanguageCode;
  displayName: string;
  biometricEnabled: boolean;
  onUnlockWithPin: (pin: string) => Promise<boolean>;
  onVerifyBiometrics: () => Promise<boolean>;
  onWipeAndSignOut: () => void;
}

export const LockOverlay: React.FC<LockOverlayProps> = ({
  isOpen,
  language,
  displayName,
  biometricEnabled,
  onUnlockWithPin,
  onVerifyBiometrics,
  onWipeAndSignOut,
}) => {
  const sec = SECURITY_TRANSLATIONS[language];
  const [pinInput, setPinInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [biometricVerified, setBiometricVerified] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);
    setBusy(true);
    try {
      const ok = await onUnlockWithPin(pinInput);
      if (!ok) {
        setErrorMsg(sec.lockScreenWrongPin);
      } else {
        setPinInput('');
        setBiometricVerified(false);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleBiometric = async () => {
    setErrorMsg(null);
    setBusy(true);
    try {
      const ok = await onVerifyBiometrics();
      if (ok) {
        setBiometricVerified(true);
      } else {
        setErrorMsg(sec.biometricErrorNotice);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lock-overlay-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061A13]/92 p-4 backdrop-blur-md"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#C59B43]/60 bg-white p-6 shadow-2xl sm:p-8 dark:border-[#D4AE5C]/50 dark:bg-[#0C261D]">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-3">
            <EmblemMark
              className="h-16 w-16 rounded-full bg-white p-0.5 shadow ring-2 ring-[#C59B43]/60"
              decorative
            />
            <span className="absolute -right-1 -bottom-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#0B3B2B] text-[#E6C77A] shadow">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>

          <h2
            id="lock-overlay-title"
            className="font-editorial text-xl font-bold text-[#0B3B2B] sm:text-2xl dark:text-white"
          >
            {sec.lockScreenTitle}
          </h2>
          <p className="mt-1 text-xs font-semibold text-[#9A742B] dark:text-[#D4AE5C]">
            {displayName}
          </p>
          <p className="mt-2.5 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
            {sec.lockScreenSubtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="unlock-pin-input"
              className="block text-xs font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]"
            >
              {sec.pinLabel}
            </label>
            <div className="relative mt-1.5">
              <KeyRound
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C736A]"
                aria-hidden="true"
              />
              <input
                id="unlock-pin-input"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder={sec.lockScreenPinPlaceholder}
                className="min-h-[44px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] pr-4 pl-10 text-sm tracking-widest text-[#11241D] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
              />
            </div>
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="rounded-lg border border-[#8C161D]/40 bg-[#8C161D]/10 px-3 py-2 text-xs font-medium text-[#8C161D] dark:border-[#C94B56]/45 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]"
            >
              {errorMsg}
            </p>
          )}

          {biometricVerified && (
            <p className="rounded-lg border border-[#0B3B2B]/30 bg-[#EFF6F3] px-3 py-2 text-xs font-medium text-[#0B3B2B] dark:border-[#D4AE5C]/40 dark:bg-[#103227] dark:text-[#D4AE5C]">
              ✓ WebAuthn · {sec.biometricEnabledState}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#0B3B2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#072B1E] disabled:opacity-50 dark:bg-[#D4AE5C] dark:text-[#061A13]"
          >
            {sec.lockScreenUnlockButton}
          </button>

          {biometricEnabled && (
            <button
              type="button"
              disabled={busy}
              onClick={handleBiometric}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-[#0B3B2B] bg-white px-4 py-2 text-xs font-semibold text-[#0B3B2B] hover:bg-[#EBF2F6] dark:border-[#D4AE5C] dark:bg-[#082017] dark:text-[#D4AE5C]"
            >
              <Fingerprint className="h-4 w-4" aria-hidden="true" />
              <span>{sec.lockScreenBiometricButton}</span>
            </button>
          )}
        </form>

        <div className="mt-5 border-t border-[#E3ECE8] pt-4 text-center dark:border-[#1B4234]">
          <button
            type="button"
            onClick={onWipeAndSignOut}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C161D] hover:underline dark:text-[#F5B4BA]"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{sec.lockScreenWipeFallback}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
