import React, {useEffect} from 'react';
import {LogOut, Moon, Sun} from 'lucide-react';
import {getActiveModules} from '../../config/modules';
import {SITE_CONFIG} from '../../config/site';
import {UI_TRANSLATIONS} from '../../i18n/translations';
import type {LanguageCode, RouteId, ThemeMode} from '../../types/domain';

interface MobileNavProps {
  isOpen: boolean;
  activeRoute: RouteId;
  theme: ThemeMode;
  language: LanguageCode;
  onClose: () => void;
  onNavigate: (route: RouteId) => void;
  onToggleTheme: () => void;
  onSetLanguage: (lang: LanguageCode) => void;
}

const LANG_BUTTONS: readonly {code: LanguageCode; label: string}[] = [
  {code: 'tg', label: 'Тоҷикӣ'},
  {code: 'ru', label: 'Русский'},
  {code: 'uz', label: 'O‘zbekcha'},
  {code: 'en', label: 'English'},
];

export const MobileNav: React.FC<MobileNavProps> = ({
  isOpen,
  activeRoute,
  theme,
  language,
  onClose,
  onNavigate,
  onToggleTheme,
  onSetLanguage,
}) => {
  const modules = getActiveModules();
  const ui = UI_TRANSLATIONS[language];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      className="fixed inset-x-0 top-[67px] bottom-0 z-30 overflow-y-auto border-t border-[#C59B43]/40 bg-white p-5 lg:hidden dark:border-[#183E30] dark:bg-[#061A13]"
      role="dialog"
      aria-modal="true"
      aria-label={ui.navAriaLabel}
    >
      <nav aria-label={ui.footerSectionsTitle} className="flex flex-col gap-1">
        <a
          href="#/"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('home');
            onClose();
          }}
          aria-current={activeRoute === 'home' ? 'page' : undefined}
          className={`flex min-h-[46px] items-center justify-between rounded-lg border-b border-[#E3ECE8] px-3 text-base font-semibold dark:border-[#183E30] ${
            activeRoute === 'home'
              ? 'bg-[#FFF5D6] text-[#0B3B2B] dark:bg-[#174837] dark:text-[#D4AE5C]'
              : 'text-[#3C5249] dark:text-[#B5CBC2]'
          }`}
        >
          <span>{ui.homeLink}</span>
        </a>

        {modules.map((mod) => {
          const isActive = activeRoute === mod.id;
          return (
            <a
              key={mod.id}
              href={mod.hashPath}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(mod.id);
                onClose();
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-[46px] items-center justify-between rounded-lg border-b border-[#E3ECE8] px-3 text-base font-medium dark:border-[#183E30] ${
                isActive
                  ? 'bg-[#EFF5F2] font-semibold text-[#0B3B2B] dark:bg-[#11372A] dark:text-[#D4AE5C]'
                  : 'text-[#3C5249] dark:text-[#B5CBC2]'
              }`}
            >
              <span>{ui.navLabels[mod.id]}</span>
            </a>
          );
        })}
      </nav>

      <div className="mt-5 grid grid-cols-2 gap-2">
        {LANG_BUTTONS.map((btn) => (
          <button
            key={btn.code}
            type="button"
            onClick={() => onSetLanguage(btn.code)}
            className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-semibold ${
              language === btn.code
                ? 'border-[#0B3B2B] bg-[#0B3B2B] text-white dark:border-[#D4AE5C] dark:bg-[#D4AE5C] dark:text-[#061A13]'
                : 'border-[#C7D8D1] bg-[#F7F9FA] text-[#11241D] dark:border-[#1E4A3B] dark:bg-[#0C261D] dark:text-[#EDF4F1]'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-3 border-t border-[#E3ECE8] pt-4 dark:border-[#183E30]">
        <button
          type="button"
          onClick={onToggleTheme}
          className="flex min-h-[44px] w-full items-center justify-between rounded-lg border border-[#C7D8D1] bg-[#F7F9FA] px-4 py-2.5 text-sm font-medium text-[#11241D] dark:border-[#1E4A3B] dark:bg-[#0C261D] dark:text-[#EDF4F1]"
        >
          <span>{ui.themeLabel}</span>
          <span className="inline-flex items-center gap-2 text-xs text-[#3C5249] dark:text-[#B5CBC2]">
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-[#D4AE5C]" aria-hidden="true" />
                {ui.lightLabel}
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#0B3B2B]" aria-hidden="true" />
                {ui.darkLabel}
              </>
            )}
          </span>
        </button>

        <a
          href={SITE_CONFIG.quickExitUrl}
          rel="noopener noreferrer"
          className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#7F1D24]/40 bg-[#7F1D24]/5 px-4 py-2.5 text-sm font-semibold text-[#7F1D24] dark:border-[#C94B56]/50 dark:bg-[#7F1D24]/20 dark:text-[#F5B4BA]"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>{ui.quickExitLabel}</span>
        </a>
      </div>
    </div>
  );
};
