import React, {useEffect, useState} from 'react';
import {PhoneCall, RefreshCw, WifiOff} from 'lucide-react';
import {PWA_TRANSLATIONS} from '../../i18n/pwaTranslations';
import {resolveOnlineGuardState} from '../../pwa/pwaLogic';
import type {LanguageCode} from '../../types/domain';
import {EmblemMark} from '../layout/EmblemMark';

interface OnlineGuardProps {
  children: React.ReactNode;
  language?: LanguageCode;
}

export const OnlineGuard: React.FC<OnlineGuardProps> = ({
  children,
  language = 'tg',
}) => {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    resolveOnlineGuardState(
      typeof navigator !== 'undefined' ? navigator.onLine : undefined
    )
  );
  const [retryFeedback, setRetryFeedback] = useState<boolean>(false);

  useEffect(() => {
    const goOnline = () => {
      setIsOnline(true);
      setRetryFeedback(false);
    };
    const goOffline = () => {
      setIsOnline(false);
      setRetryFeedback(false);
    };

    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const handleRetryCheck = () => {
    const nextOnline = resolveOnlineGuardState(
      typeof navigator !== 'undefined' ? navigator.onLine : undefined
    );
    setIsOnline(nextOnline);
    setRetryFeedback(!nextOnline);
  };

  if (!isOnline) {
    const copy = PWA_TRANSLATIONS[language].onlineGuard;

    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="online-guard-title"
        className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#061A13]/95 p-4 backdrop-blur-md"
      >
        <div className="w-full max-w-md rounded-2xl border border-[#C59B43]/60 bg-white p-6 text-center shadow-2xl sm:p-8 dark:border-[#D4AE5C]/50 dark:bg-[#0C261D]">
          <div className="flex flex-col items-center">
            <div className="relative mb-4">
              <EmblemMark
                className="h-16 w-16 rounded-full bg-white p-0.5 shadow ring-2 ring-[#C59B43]/60"
                decorative
              />
              <span className="absolute -right-1 -bottom-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#8C161D] text-white shadow">
                <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8C161D]/30 bg-[#8C161D]/10 px-3 py-1 text-[11px] font-bold tracking-wide text-[#8C161D] uppercase dark:border-[#C94B56]/40 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]">
              {copy.statusOffline}
            </span>

            <h2
              id="online-guard-title"
              className="font-editorial mt-3 text-xl font-bold text-[#0B3B2B] sm:text-2xl dark:text-white"
            >
              {copy.title}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-[#3C5249] dark:text-[#CBE0D7]">
              {copy.description}
            </p>
          </div>

          {retryFeedback && (
            <p
              role="status"
              aria-live="polite"
              className="mt-4 rounded-xl border border-[#8C161D]/30 bg-[#8C161D]/10 px-3 py-2 text-xs font-medium text-[#8C161D] dark:border-[#C94B56]/40 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]"
            >
              {copy.stillOfflineNotice}
            </p>
          )}

          <button
            type="button"
            onClick={handleRetryCheck}
            className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0B3B2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#072B1E] dark:bg-[#D4AE5C] dark:text-[#061A13]"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>{copy.retryButton}</span>
          </button>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#B8903E]/35 bg-[#FFFDF5] p-3.5 text-left text-xs leading-relaxed text-[#3C5249] dark:border-[#D4AE5C]/30 dark:bg-[#13291E] dark:text-[#CBE0D7]">
            <PhoneCall
              className="mt-0.5 h-4 w-4 shrink-0 text-[#8C161D] dark:text-[#F5B4BA]"
              aria-hidden="true"
            />
            <span>{copy.emergencyNote}</span>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
