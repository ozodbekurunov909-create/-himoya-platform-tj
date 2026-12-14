import React from 'react';
import {LogOut, Moon, Sun, Type} from 'lucide-react';
import {getActiveModules} from '../../config/modules';
import {SITE_CONFIG} from '../../config/site';
import {UI_TRANSLATIONS} from '../../i18n/translations';
import type {
  FontScale,
  LanguageCode,
  RouteId,
  ThemeMode,
} from '../../types/domain';
import {EmblemMark} from './EmblemMark';

interface FooterProps {
  theme: ThemeMode;
  fontScale: FontScale;
  language: LanguageCode;
  onNavigate: (route: RouteId) => void;
  onToggleTheme: () => void;
  onToggleFontScale: () => void;
  onSetLanguage: (lang: LanguageCode) => void;
}

const FOOTER_LANGS: readonly {code: LanguageCode; label: string}[] = [
  {code: 'tg', label: 'Тоҷикӣ'},
  {code: 'ru', label: 'Русский'},
  {code: 'uz', label: 'O‘zbekcha'},
  {code: 'en', label: 'English'},
];

export const Footer: React.FC<FooterProps> = ({
  theme,
  fontScale,
  language,
  onNavigate,
  onToggleTheme,
  onToggleFontScale,
  onSetLanguage,
}) => {
  const modules = getActiveModules();
  const ui = UI_TRANSLATIONS[language];

  return (
    <footer className="relative overflow-hidden border-t-2 border-[#C59B43]/60 bg-gradient-to-b from-[#093927] via-[#072B1E] to-[#051F16] text-[#EDF4F1]">
      {/* Subtle Frosty Pine & Mountain Horizon with Tajikistan Tricolor Base Ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 opacity-85"
      >
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="h-20 w-full sm:h-24"
        >
          {/* Mountain & Snow Ridges */}
          <path
            d="M0 120L120 72L240 94L390 54L520 88L720 64L920 88L1080 50L1240 86L1360 64L1440 84V120H0Z"
            fill="#0D4B34"
            fillOpacity="0.65"
          />
          <path
            d="M0 120L90 88L210 105L340 76L460 108L610 92L720 82L850 96L990 74L1140 106L1290 82L1440 104V120H0Z"
            fill="#E2EEF5"
            fillOpacity="0.22"
          />
          {/* Stylized Flowing Tajikistan Tricolor Ribbon */}
          <path
            d="M320 118C520 96 630 88 720 88C810 88 920 96 1120 118H320Z"
            fill="#0D6E48"
            fillOpacity="0.9"
          />
          <path
            d="M350 112C530 92 635 84 720 84C805 84 910 92 1090 112C910 101 805 94 720 94C635 94 530 101 350 112Z"
            fill="#FFFFFF"
            fillOpacity="0.92"
          />
          <path
            d="M380 106C545 87 640 79 720 79C800 79 895 87 1060 106C895 95 800 88 720 88C640 88 545 95 380 106Z"
            fill="#C81D25"
            fillOpacity="0.92"
          />
          {/* Centered Gold Emblem Star */}
          <path
            d="M720 71L723.5 81L734 81L725.5 87.2L728.8 97L720 91L711.2 97L714.5 87.2L706 81L716.5 81L720 71Z"
            fill="#E6C77A"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-10 pb-20 sm:px-6 lg:pt-12 lg:pb-24">
        {/* Top Reference Strip: Brand + Slogan + Copyright */}
        <div className="grid grid-cols-1 items-center gap-6 border-b border-[#1E5C45]/75 pb-8 lg:grid-cols-12">
          <div className="flex items-center gap-3.5 lg:col-span-4">
            <EmblemMark
              className="h-14 w-14 shrink-0 rounded-full bg-white/95 p-0.5 shadow ring-1 ring-[#D4AE5C]/70"
              decorative
            />
            <div>
              <p className="font-editorial text-2xl font-bold tracking-wide text-white">
                {ui.brandTitle}
              </p>
              <p className="text-[10px] font-semibold tracking-[0.14em] text-[#E6C77A] uppercase">
                {ui.brandSubtitle}
              </p>
            </div>
          </div>

          <div className="text-left lg:col-span-5 lg:border-x lg:border-[#1E5C45]/75 lg:px-6 lg:text-center">
            <p className="font-editorial text-sm font-medium text-[#EBF6F1] sm:text-base">
              {ui.footerSlogan}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A8C9BC]">
              {ui.footerMission}
            </p>
          </div>

          <div className="lg:col-span-3 lg:text-right">
            <p className="tabular-nums text-xs font-medium text-[#D8EAE2]">
              {ui.footerCopyright}
            </p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#9ABDB0]">
              {ui.footerGovernance}
            </p>
          </div>
        </div>

        {/* Lower Institutional Navigation & Accessibility Strip */}
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="text-xs font-semibold tracking-wider text-[#E6C77A] uppercase">
              {ui.footerSectionsTitle}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium">
              <li>
                <a
                  href="#/"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('home');
                  }}
                  className="text-[#DCECE5] transition-colors hover:text-[#F5E09D]"
                >
                  {ui.homeLink}
                </a>
              </li>
              {modules.map((mod) => (
                <li key={mod.id}>
                  <a
                    href={mod.hashPath}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(mod.id);
                    }}
                    className="text-[#DCECE5] transition-colors hover:text-[#F5E09D]"
                  >
                    {ui.navLabels[mod.id]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-6 md:flex md:flex-col md:items-end">
            <h2 className="text-xs font-semibold tracking-wider text-[#E6C77A] uppercase">
              {ui.footerAccessibilityTitle}
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-2 md:justify-end">
              {FOOTER_LANGS.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onSetLanguage(item.code)}
                  aria-pressed={language === item.code}
                  className={`min-h-[34px] rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    language === item.code
                      ? 'border-[#E6C77A] bg-[#E6C77A] text-[#061A13]'
                      : 'border-[#1E5C45] bg-[#0B3928] text-[#EDF4F1] hover:bg-[#13513B]'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#1E5C45] bg-[#0B3928] px-3 py-1 text-xs font-medium text-[#EDF4F1] transition-colors hover:bg-[#13513B]"
              >
                {theme === 'dark' ? (
                  <Sun className="h-3.5 w-3.5 text-[#E6C77A]" aria-hidden="true" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-[#E6C77A]" aria-hidden="true" />
                )}
                <span>{theme === 'dark' ? ui.darkLabel : ui.lightLabel}</span>
              </button>

              <button
                type="button"
                onClick={onToggleFontScale}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#1E5C45] bg-[#0B3928] px-3 py-1 text-xs font-medium text-[#EDF4F1] transition-colors hover:bg-[#13513B]"
              >
                <Type className="h-3.5 w-3.5 text-[#E6C77A]" aria-hidden="true" />
                <span>
                  {fontScale === 'large' ? ui.largeLabel : ui.standardLabel}
                </span>
              </button>

              <a
                href={SITE_CONFIG.quickExitUrl}
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#C83D47]/70 bg-[#8C161D]/70 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#8C161D]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ui.quickExitLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
