import React, {useEffect, useRef, useState} from 'react';
import {
  Check,
  ChevronDown,
  Globe,
  GraduationCap,
  Home,
  Lock,
  Menu,
  PhoneCall,
  Plus,
  Scale,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react';
import {getActiveModules} from '../../config/modules';
import {SECURITY_TRANSLATIONS} from '../../i18n/securityTranslations';
import {UI_TRANSLATIONS} from '../../i18n/translations';
import type {ActiveModuleId, LanguageCode, RouteId} from '../../types/domain';
import {EmblemMark} from './EmblemMark';

interface HeaderProps {
  activeRoute: RouteId;
  language: LanguageCode;
  hasPinLock?: boolean;
  onLockNow?: () => void;
  onOpenPublishFlow?: () => void;
  onNavigate: (route: RouteId) => void;
  onSetLanguage: (lang: LanguageCode) => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

const HEADER_PUBLISH_LABELS: Record<
  LanguageCode,
  {short: string; aria: string}
> = {
  tg: {short: 'Нашр', aria: 'Нашри мавод ё файл (+)'},
  ru: {short: 'Добавить', aria: 'Опубликовать материал или файл (+)'},
  uz: {short: 'Joylash', aria: 'Material yoki fayl joylash (+)'},
  en: {short: 'Publish', aria: 'Publish briefing or file (+)'},
};

const MODULE_NAV_ICONS: Record<ActiveModuleId, React.ReactNode> = {
  awareness: <ShieldCheck className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />,
  legal: <Scale className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />,
  sos: <PhoneCall className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />,
  quiz: <GraduationCap className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />,
  settings: <Settings className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />,
};

const LANGUAGE_OPTIONS: readonly {
  code: LanguageCode;
  label: string;
  badge: string;
}[] = [
  {code: 'tg', label: 'Тоҷикӣ', badge: 'TJ'},
  {code: 'ru', label: 'Русский', badge: 'RU'},
  {code: 'uz', label: 'O‘zbekcha', badge: 'UZ'},
  {code: 'en', label: 'English', badge: 'EN'},
];

export const Header: React.FC<HeaderProps> = ({
  activeRoute,
  language,
  hasPinLock = false,
  onLockNow,
  onOpenPublishFlow,
  onNavigate,
  onSetLanguage,
  mobileMenuOpen,
  onToggleMobileMenu,
}) => {
  const modules = getActiveModules();
  const ui = UI_TRANSLATIONS[language];
  const sec = SECURITY_TRANSLATIONS[language];

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!langMenuOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [langMenuOpen]);

  const activeLanguageOption =
    LANGUAGE_OPTIONS.find((item) => item.code === language) ??
    LANGUAGE_OPTIONS[0];

  return (
    <header className="sticky top-0 z-40 border-b border-[#C59B43]/55 bg-gradient-to-b from-[#0E4D36] via-[#093927] to-[#072B1E] text-white shadow-[0_6px_22px_rgba(4,22,15,0.28)]">
      {/* Subtle Republic of Tajikistan tricolor hairline */}
      <div className="grid h-[3px] w-full grid-cols-3" aria-hidden="true">
        <span className="bg-[#C81D25]" />
        <span className="bg-[#F8FAFB]" />
        <span className="bg-[#0B6843]" />
      </div>

      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6">
        {/* Left: Official Original Emblem + Localized Wordmark */}
        <a
          href="#/"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex min-w-0 shrink items-center gap-2 rounded-lg py-0.5 pr-1 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9C97B] sm:shrink-0 sm:gap-3 sm:pr-2"
        >
          <EmblemMark
            className="h-9 w-9 shrink-0 rounded-full bg-white/95 p-0.5 shadow-sm ring-1 ring-[#D9B664]/70 sm:h-12 sm:w-12"
            decorative
          />
          <div className="min-w-0 leading-tight">
            <span className="font-editorial block truncate text-lg font-bold tracking-wide text-white sm:text-2xl">
              {ui.brandTitle}
            </span>
            <span className="block truncate text-[8px] font-semibold tracking-[0.08em] text-[#E6C77A] uppercase sm:text-[10px] sm:tracking-[0.14em]">
              {ui.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Subtle institutional vertical rule */}
        <div
          aria-hidden="true"
          className="hidden h-9 w-px bg-gradient-to-b from-transparent via-[#2F7559] to-transparent lg:block"
        />

        {/* Center: Home + 5 Modules Icon Navigation */}
        <nav
          aria-label={ui.navAriaLabel}
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          <a
            href="#/"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('home');
            }}
            aria-current={activeRoute === 'home' ? 'page' : undefined}
            className={`flex min-w-[78px] flex-col items-center justify-center gap-1 rounded-xl px-3 py-1.5 text-center text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C97B] ${
              activeRoute === 'home'
                ? 'bg-gradient-to-b from-[#F5E09D] to-[#D1A84E] text-[#07281D] shadow-sm ring-1 ring-[#FFF3CA]/60'
                : 'text-[#E3F1EB] hover:bg-[#13553D] hover:text-white'
            }`}
          >
            <Home className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">{ui.homeNavShort}</span>
          </a>

          {modules.map((mod) => {
            const isActive = activeRoute === mod.id;
            const isSos = mod.id === 'sos';
            return (
              <a
                key={mod.id}
                href={mod.hashPath}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(mod.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-w-[92px] flex-col items-center justify-center gap-1 rounded-xl px-2.5 py-1.5 text-center text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C97B] ${
                  isActive
                    ? isSos
                      ? 'bg-[#8C161D] font-semibold text-white shadow-sm ring-1 ring-[#F4A8AE]/50'
                      : 'bg-gradient-to-b from-[#F5E09D] to-[#D1A84E] font-semibold text-[#07281D] shadow-sm ring-1 ring-[#FFF3CA]/60'
                    : 'text-[#DCECE5] hover:bg-[#13553D] hover:text-white'
                }`}
              >
                {MODULE_NAV_ICONS[mod.id]}
                <span className="max-w-[116px] leading-tight">
                  {ui.navLabels[mod.id]}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right: Publish '+', Quick Lock (when PIN active), 4-Language Dropdown & Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {onOpenPublishFlow && (
            <button
              type="button"
              onClick={onOpenPublishFlow}
              title={HEADER_PUBLISH_LABELS[language].aria}
              aria-label={HEADER_PUBLISH_LABELS[language].aria}
              data-testid="header-publish-btn"
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center gap-1 rounded-full border border-[#FFF1C2]/65 bg-gradient-to-b from-[#F5E09D] to-[#D1A84E] px-2 text-xs font-bold text-[#07281D] shadow-sm transition-transform hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C97B] sm:min-h-[40px] sm:px-3"
            >
              <Plus className="h-4 w-4 shrink-0 stroke-[2.5]" aria-hidden="true" />
              <span className="hidden sm:inline">
                {HEADER_PUBLISH_LABELS[language].short}
              </span>
            </button>
          )}
          {hasPinLock && onLockNow && (
            <button
              type="button"
              onClick={onLockNow}
              title={sec.lockNowButton}
              aria-label={sec.lockNowButton}
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-full border border-[#D4AE5C]/70 bg-[#062218]/90 text-[#F4DC96] transition-colors hover:bg-[#D4AE5C] hover:text-[#061A13] sm:min-h-[40px] sm:min-w-[40px]"
            >
              <Lock className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </button>
          )}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={langMenuOpen}
              aria-label={ui.languageSelectorLabel}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#2C7257] bg-[#062218]/90 px-2.5 py-1 text-xs font-semibold text-white shadow-inner transition-colors hover:border-[#D4AE5C] hover:bg-[#0A3425] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C97B] sm:min-h-[40px] sm:gap-2 sm:px-3.5 sm:py-1.5"
            >
              <Globe
                className="h-3.5 w-3.5 shrink-0 text-[#E6C77A] sm:h-4 sm:w-4"
                aria-hidden="true"
              />
              <span className="hidden rounded bg-[#14523A] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#F4DC96] sm:inline">
                {activeLanguageOption.badge}
              </span>
              <span className="whitespace-nowrap">
                {activeLanguageOption.label}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-[#D4AE5C] transition-transform ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langMenuOpen && (
              <div
                role="menu"
                aria-label={ui.languageSelectorLabel}
                className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-xl border border-[#C59B43]/55 bg-white py-1 text-[#0B3B2B] shadow-xl dark:border-[#245644] dark:bg-[#0C261D] dark:text-[#EDF4F1]"
              >
                {LANGUAGE_OPTIONS.map((option) => {
                  const selected = option.code === language;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => {
                        onSetLanguage(option.code);
                        setLangMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                        selected
                          ? 'bg-[#FFF5D6] text-[#072B1E] dark:bg-[#174837] dark:text-[#F4DC96]'
                          : 'hover:bg-[#EFF5F2] dark:hover:bg-[#11372A]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="inline-flex h-5 w-7 items-center justify-center rounded border border-[#C7D8D1] bg-[#F7F9FA] text-[10px] font-bold text-[#0B3B2B] dark:border-[#245644] dark:bg-[#082017] dark:text-[#D4AE5C]">
                          {option.badge}
                        </span>
                        <span>{option.label}</span>
                      </span>
                      {selected && (
                        <Check
                          className="h-4 w-4 shrink-0 text-[#0B3B2B] dark:text-[#D4AE5C]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? ui.menuCloseLabel : ui.menuOpenLabel}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#2C7257] bg-[#062218]/90 text-white transition-colors hover:border-[#D4AE5C] hover:bg-[#0A3425] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C97B] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
