import React from 'react';
import {RefreshCw, WifiOff, X} from 'lucide-react';
import {PWA_TRANSLATIONS} from '../../i18n/pwaTranslations';
import type {LanguageCode} from '../../types/domain';

interface PwaStatusBarProps {
  language: LanguageCode;
  isOnline: boolean;
  needRefresh: boolean;
  onApplySafeUpdate: () => Promise<void>;
  onDismissUpdate: () => void;
}

export const PwaStatusBar: React.FC<PwaStatusBarProps> = ({
  language,
  isOnline,
  needRefresh,
  onApplySafeUpdate,
  onDismissUpdate,
}) => {
  const copy = PWA_TRANSLATIONS[language];

  if (isOnline && !needRefresh) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 left-4 z-40 flex flex-col gap-2 sm:right-auto sm:max-w-md">
      {!isOnline && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-xl border border-[#F5B4BA]/40 bg-[#6B131A]/95 px-4 py-3 text-xs text-white shadow-xl backdrop-blur-sm"
        >
          <WifiOff
            className="mt-0.5 h-4 w-4 shrink-0 text-[#F8C4C8]"
            aria-hidden="true"
          />
          <span className="leading-relaxed">{copy.offlineBannerText}</span>
        </div>
      )}

      {needRefresh && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-[#D4AE5C]/60 bg-[#0A3526]/95 p-3.5 text-xs text-white shadow-xl backdrop-blur-sm"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2">
              <RefreshCw
                className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C77A]"
                aria-hidden="true"
              />
              <div>
                <p className="font-bold text-[#F5E09D]">
                  {copy.updateAvailableTitle}
                </p>
                <p className="mt-0.5 leading-relaxed text-[#DCECE5]">
                  {copy.updateAvailableBody}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onDismissUpdate}
              aria-label="Close"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#DCECE5] hover:bg-white/10"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3">
            <button
              type="button"
              onClick={() => void onApplySafeUpdate()}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[#D4AE5C] px-4 py-1 text-xs font-bold text-[#061A13] transition-colors hover:bg-[#E7C67A]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.updateNowButton}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
