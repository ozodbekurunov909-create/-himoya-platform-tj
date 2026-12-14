import React, {useEffect} from 'react';
import {AlertTriangle, Phone, X} from 'lucide-react';
import {UI_TRANSLATIONS} from '../../i18n/translations';
import type {LanguageCode, RouteId} from '../../types/domain';

interface ConfirmModalProps {
  isOpen: boolean;
  language: LanguageCode;
  onClose: () => void;
  onNavigate: (route: RouteId) => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  language,
  onClose,
  onNavigate,
}) => {
  const modalCopy = UI_TRANSLATIONS[language].confirmModal;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061A13]/75 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sos-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#B8903E]/50 bg-white p-6 shadow-2xl dark:border-[#1E4A3B] dark:bg-[#0C261D] sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#DCE7E2] pb-4 dark:border-[#1B4234]">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#7F1D24]/25 bg-[#7F1D24]/10 text-[#7F1D24] dark:border-[#C94B56]/35 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="sos-modal-title"
                className="font-editorial text-xl font-semibold text-[#11241D] dark:text-[#EDF4F1]"
              >
                {modalCopy.title}
              </h2>
              <p className="mt-0.5 text-xs text-[#3C5249] dark:text-[#B5CBC2]">
                {modalCopy.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={modalCopy.closeAriaLabel}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE7E2] text-[#3C5249] transition-colors hover:bg-[#EBF2F6] hover:text-[#11241D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B2B] dark:border-[#1E4A3B] dark:text-[#B5CBC2] dark:hover:bg-[#11372A] dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
          <p>{modalCopy.paragraph1}</p>
          <p>{modalCopy.paragraph2}</p>
          <div className="rounded-xl border border-[#D4E4EC] bg-[#F1F7FA] p-4 text-xs text-[#11241D] dark:border-[#1E4A3B] dark:bg-[#072017] dark:text-[#EDF4F1]">
            {modalCopy.callout}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#DCE7E2] pt-5 dark:border-[#1B4234]">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl border border-[#C7D8D1] px-4 py-2 text-sm font-medium text-[#11241D] transition-colors hover:bg-[#EBF2F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B2B] dark:border-[#245644] dark:text-[#EDF4F1] dark:hover:bg-[#11372A]"
          >
            {modalCopy.closeButton}
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('sos');
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#8C161D] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#6E1117] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C161D]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{modalCopy.goToSosButton}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
