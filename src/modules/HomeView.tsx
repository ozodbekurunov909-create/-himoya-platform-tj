import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Headphones,
  Info,
  PhoneCall,
} from 'lucide-react';
import heroCivicImg from '../assets/images/hero_winter_civic_1797214331579.jpg';
import cardAwarenessImg from '../assets/images/doc_awareness_prevention_1797214331964.jpg';
import cardLegalImg from '../assets/images/doc_legal_repository_1797214332582.jpg';
import cardSosImg from '../assets/images/doc_sos_support_1797214334789.jpg';
import cardQuizImg from '../assets/images/doc_quiz_seminar_1797214333007.jpg';
import cardSettingsImg from '../assets/images/doc_settings_privacy_1797214332929.jpg';
import {getActiveModules} from '../config/modules';
import {SECURITY_TRANSLATIONS} from '../i18n/securityTranslations';
import {UI_TRANSLATIONS} from '../i18n/translations';
import type {
  ActiveModuleId,
  LanguageCode,
  RouteId,
  UserRole,
} from '../types/domain';
import {EmblemMark} from '../components/layout/EmblemMark';

interface HomeViewProps {
  language: LanguageCode;
  activeRole?: UserRole;
  displayName?: string;
  onNavigate: (route: RouteId) => void;
  onOpenTopic: (topicId: number, route?: 'awareness' | 'legal') => void;
  onOpenSosModal: () => void;
  onOpenAuthGate?: () => void;
}

const MODULE_CARD_IMAGES: Record<ActiveModuleId, string> = {
  awareness: cardAwarenessImg,
  legal: cardLegalImg,
  sos: cardSosImg,
  quiz: cardQuizImg,
  settings: cardSettingsImg,
};

export const HomeView: React.FC<HomeViewProps> = ({
  language,
  activeRole = 'guest',
  displayName,
  onNavigate,
  onOpenTopic,
  onOpenSosModal,
  onOpenAuthGate,
}) => {
  const modules = getActiveModules();
  const ui = UI_TRANSLATIONS[language];
  const sec = SECURITY_TRANSLATIONS[language];

  return (
    <div className="bg-white text-[#11241D] dark:bg-[#061A13] dark:text-[#EDF4F1]">
      {/* 1. Winter Mountain Hero Band Matching Reference */}
      <section className="relative overflow-hidden bg-[#E8F1F6] dark:bg-[#07231A]">
        {/* Documentary Civic Winter Backdrop */}
        <img
          src={heroCivicImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85 dark:opacity-25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#EAF3F8]/48 via-[#F4FAFD]/64 to-white/95 dark:from-[#061A13]/82 dark:via-[#07261C]/86 dark:to-[#061A13]"
        />

        {/* Stylized Republic of Tajikistan Flag Ribbon Sweeping Left */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute top-0 left-0 h-56 w-auto opacity-95 sm:h-72 lg:h-80"
        >
          <path
            d="M-30 -10C95 20 140 85 260 110C340 126 395 152 440 198L422 214C372 168 315 144 230 128C105 104 60 44 -30 22V-10Z"
            fill="#C81D25"
          />
          <path
            d="M-30 22C60 44 105 104 230 128C315 144 372 168 422 214L404 231C355 186 298 164 212 148C86 124 44 68 -30 50V22Z"
            fill="#FFFFFF"
          />
          <path
            d="M-30 50C44 68 86 124 212 148C298 164 355 186 404 231L385 248C338 205 280 184 196 168C70 144 28 92 -30 78V50Z"
            fill="#0B6843"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1260px] px-4 pt-8 pb-16 sm:px-6 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left: Large Prominent Official ҲИМОЯ Emblem */}
            <div className="flex justify-center lg:col-span-4 lg:justify-start">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#E2EEF6]/70 via-white/80 to-[#C59B43]/30 blur-lg"
                />
                <div className="relative overflow-hidden rounded-[2.2rem] border border-[#C59B43]/70 bg-white/85 p-1 shadow-[0_14px_34px_rgba(7,43,30,0.16)]">
                  <EmblemMark
                    className="h-44 w-44 rounded-[1.95rem] sm:h-56 sm:w-56 lg:h-64 lg:w-64"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Center/Right: Grand Title, Institutional Slogan, Star Divider, Dual CTAs */}
            <div className="text-center lg:col-span-6">
              <h1 className="font-editorial text-5xl leading-none font-bold tracking-wide text-[#073423] drop-shadow-[0_2px_8px_rgba(255,255,255,0.85)] sm:text-6xl lg:text-[4.5rem] dark:text-white dark:drop-shadow-none">
                {ui.brandTitle}
              </h1>

              <p className="font-editorial mt-2 text-lg font-bold tracking-[0.06em] text-[#0B3B2B] uppercase sm:text-2xl dark:text-[#E6C77A]">
                {ui.brandSubtitle}
              </p>

              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed font-medium text-[#1F3A30] italic sm:text-lg dark:text-[#D5E7DF]">
                <span className="block">{ui.hero.sloganLine1}</span>
                <span className="block">{ui.hero.sloganLine2}</span>
              </p>

              {/* Matte Gold Horizontal Rule + Centered Gold Star */}
              <div
                aria-hidden="true"
                className="mx-auto mt-5 flex max-w-md items-center justify-center gap-3"
              >
                <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-[#C59B43]" />
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-[#C59B43]"
                  fill="currentColor"
                >
                  <path d="M12 2.5L14.8 8.6L21.5 9.3L16.5 13.8L17.9 20.4L12 17L6.1 20.4L7.5 13.8L2.5 9.3L9.2 8.6L12 2.5Z" />
                </svg>
                <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-[#C59B43]" />
              </div>

              {/* Dual Primary Action Buttons */}
              <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onNavigate('awareness')}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#0E5138] to-[#073222] px-7 py-3 text-sm font-semibold whitespace-nowrap text-white shadow-[0_8px_18px_rgba(7,50,34,0.28)] transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B2B] sm:w-auto dark:from-[#E6C77A] dark:to-[#C59B43] dark:text-[#061A13]"
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{ui.hero.ctaMore}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenSosModal}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#A31C24] to-[#7B1218] px-7 py-3 text-sm font-semibold whitespace-nowrap text-white shadow-[0_8px_18px_rgba(140,22,29,0.28)] transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C161D] sm:w-auto"
                >
                  <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{ui.hero.ctaSos}</span>
                </button>
              </div>
            </div>

            {/* Right: Institutional Supportive Ribbon Badge */}
            <div className="hidden justify-end lg:col-span-2 lg:flex">
              <div className="relative -rotate-2 rounded-xl border border-[#C59B43]/75 bg-gradient-to-b from-[#0E4D36] to-[#072B1E] px-4 py-3 text-center text-xs font-bold leading-snug text-white shadow-lg">
                <span className="block">{ui.hero.badgeSlogan}</span>
                <span
                  aria-hidden="true"
                  className="mx-auto mt-2 block h-[2px] w-14 bg-gradient-to-r from-transparent via-[#E6C77A] to-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Gentle Snow Slope Curve Into Content */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="h-8 w-full sm:h-12"
          >
            <path
              d="M0 36C280 72 520 8 720 34C920 60 1180 12 1440 42V72H0V36Z"
              className="fill-white dark:fill-[#061A13]"
            />
          </svg>
        </div>
      </section>

      {/* 2. Core Modules Section (5 Visually Distinct Cards) */}
      <section className="bg-white py-10 sm:py-14 dark:bg-[#061A13]">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
          <div className="text-center">
            <div className="mx-auto flex max-w-3xl items-center justify-center gap-4">
              <span
                aria-hidden="true"
                className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#C59B43]/60 to-[#C59B43]"
              />
              <h2 className="font-editorial text-2xl font-bold text-[#073423] sm:text-3xl dark:text-white">
                {ui.homeSections.mainSectionsTitle}
              </h2>
              <span
                aria-hidden="true"
                className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#C59B43]/60 to-[#C59B43]"
              />
            </div>
            <p className="mt-2 text-sm text-[#3C5249] sm:text-base dark:text-[#B5CBC2]">
              {ui.homeSections.mainSectionsSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {modules.map((mod) => {
              const isSos = mod.id === 'sos';
              const cardImg = MODULE_CARD_IMAGES[mod.id];

              return (
                <article
                  key={mod.id}
                  className={`group flex flex-col justify-between overflow-hidden rounded-2xl border bg-white shadow-[0_8px_24px_rgba(7,43,30,0.08)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(7,43,30,0.12)] dark:bg-[#0C261D] ${
                    isSos
                      ? 'border-[#B63E47]/55 bg-gradient-to-b from-white to-[#FFF7F7] dark:border-[#C94B56]/55 dark:from-[#0C261D] dark:to-[#1C1114]'
                      : 'border-[#DCE6E1] dark:border-[#1B4234]'
                  }`}
                >
                  <div>
                    {/* Documentary Photograph Header */}
                    <div className="relative h-36 overflow-hidden bg-[#E8F1F6] sm:h-40 dark:bg-[#092319]">
                      <img
                        src={cardImg}
                        alt={ui.navLabels[mod.id]}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 320 34"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-5 w-full"
                      >
                        <path
                          d="M0 16C75 30 140 2 225 18C268 26 298 16 320 10V34H0V16Z"
                          className="fill-white dark:fill-[#0C261D]"
                        />
                      </svg>
                    </div>

                    <div className="px-4 pt-2 pb-4 text-center">
                      <h3
                        className={`font-editorial text-lg font-bold leading-snug ${
                          isSos
                            ? 'text-[#8C161D] dark:text-[#F5B4BA]'
                            : 'text-[#073423] dark:text-white'
                        }`}
                      >
                        {ui.navLabels[mod.id]}
                      </h3>
                      <p
                        className={`mt-2 min-h-[38px] text-xs leading-relaxed ${
                          isSos
                            ? 'text-[#7F2A31] dark:text-[#E5B8BD]'
                            : 'text-[#425B51] dark:text-[#B5CBC2]'
                        }`}
                      >
                        {ui.moduleCardTaglines[mod.id]}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-5">
                    <button
                      type="button"
                      onClick={() => onNavigate(mod.id)}
                      className={`inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isSos
                          ? 'bg-gradient-to-b from-[#A31C24] to-[#7B1218] hover:brightness-110 focus-visible:outline-[#8C161D]'
                          : 'bg-gradient-to-b from-[#0E5138] to-[#073222] hover:brightness-110 focus-visible:outline-[#0B3B2B] dark:from-[#E6C77A] dark:to-[#C59B43] dark:text-[#061A13]'
                      }`}
                    >
                      <span>{ui.openCardButton}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Two Independent Role Pathways Bar */}
          <div className="mt-8 rounded-2xl border border-[#DCE6E1] bg-[#F8FAFB] p-5 dark:border-[#1B4234] dark:bg-[#0C261D]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#9A742B] uppercase dark:text-[#D4AE5C]">
                  {sec.portalTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#3C5249] sm:text-sm dark:text-[#B5CBC2]">
                  {activeRole === 'guest'
                    ? sec.portalSubtitle
                    : `${displayName ?? ''} · ${
                        activeRole === 'applicant'
                          ? sec.roleApplicantTitle
                          : sec.roleOrdinaryTitle
                      }`}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  activeRole === 'guest' && onOpenAuthGate
                    ? onOpenAuthGate()
                    : onNavigate('settings')
                }
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#0B3B2B] bg-white px-5 py-2 text-xs font-semibold text-[#0B3B2B] transition-colors hover:bg-[#0B3B2B] hover:text-white dark:border-[#D4AE5C] dark:bg-[#082017] dark:text-[#D4AE5C]"
              >
                <span>
                  {activeRole === 'guest'
                    ? sec.feedbackLoginButton
                    : sec.switchRoleButton}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Distinct Lower Institutional Information Panels */}
      <section className="bg-[#F8FAFB] py-10 sm:py-14 dark:bg-[#082017]">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Panel 1: Dark Emerald Important Information */}
            <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C59B43]/45 bg-gradient-to-br from-[#0E5037] via-[#093A28] to-[#052318] p-6 text-white shadow-lg lg:col-span-4">
              {/* Subtle Golden Shield Accent SVG (zero blue hands) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 160 160"
                className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-36 text-[#E6C77A]/18"
                fill="currentColor"
              >
                <path d="M80 12L136 34V74C136 111 112 138 80 150C48 138 24 111 24 74V34L80 12Z" />
              </svg>

              <div className="relative z-10">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#093A28]">
                    <Info className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-editorial text-xl font-bold text-white">
                    {ui.homeSections.importantTitle}
                  </h3>
                </div>

                <ul className="mt-5 space-y-3 text-sm leading-snug text-[#EBF6F1]">
                  {ui.homeSections.importantPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C77A]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-6 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('awareness')}
                  className="inline-flex min-h-[38px] items-center gap-2 border-b border-[#E6C77A]/70 pb-1 text-sm font-semibold text-[#F5E09D] transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6C77A]"
                >
                  <span>{ui.homeSections.importantLink}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Panel 2: Snow-White Warning Sign Panel */}
            <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE6E1] bg-white shadow-lg lg:col-span-4 dark:border-[#1B4234] dark:bg-[#0C261D]">
              <div className="flex items-center gap-2.5 bg-gradient-to-r from-[#8C161D] to-[#B0212A] px-5 py-3.5 text-white">
                <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-editorial text-xl font-bold">
                  {ui.homeSections.warningTitle}
                </h3>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-sm font-bold text-[#11241D] dark:text-white">
                      {ui.homeSections.warningSubtitle}
                    </p>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#2E463D] dark:text-[#CBE0D7]">
                      {ui.homeSections.warningPoints.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#B0212A]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Crisp Red Exclamation Triangle Vector */}
                  <div className="hidden shrink-0 sm:block" aria-hidden="true">
                    <svg
                      viewBox="0 0 110 100"
                      className="h-24 w-24 drop-shadow-sm"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M55 8L102 88C104 91.5 101.5 96 97.5 96H12.5C8.5 96 6 91.5 8 88L55 8Z"
                        fill="#B0212A"
                      />
                      <path
                        d="M55 20L91 84H19L55 20Z"
                        fill="#FFFFFF"
                      />
                      <rect
                        x="51"
                        y="39"
                        width="8"
                        height="25"
                        rx="4"
                        fill="#111827"
                      />
                      <circle cx="55" cy="73" r="4.5" fill="#111827" />
                    </svg>
                  </div>
                </div>

                <div className="mt-5 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenTopic(1, 'awareness')}
                    className="inline-flex min-h-[38px] items-center gap-2 border-b border-[#8C161D]/60 pb-1 text-sm font-semibold text-[#8C161D] transition-colors hover:border-[#8C161D] dark:text-[#F5B4BA]"
                  >
                    <span>{ui.homeSections.warningLink}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            {/* Panel 3: Cool Winter Slate-Teal Contact Panel */}
            <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#2C6C6B]/60 bg-gradient-to-br from-[#0F3F45] via-[#135256] to-[#082B2E] p-6 text-white shadow-lg lg:col-span-4">
              {/* Calm Ambient Winter Circle Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -bottom-8 h-40 w-40 rounded-full bg-white/10 blur-sm"
              />
              <Headphones
                aria-hidden="true"
                className="pointer-events-none absolute right-5 bottom-5 h-24 w-24 text-white/15"
              />

              <div className="relative z-10">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-[#F5E09D]">
                    <Headphones className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-editorial text-xl font-bold text-white">
                    {ui.homeSections.contactTitle}
                  </h3>
                </div>

                <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#E3F3F2]">
                  {ui.homeSections.contactDescription}
                </p>
              </div>

              <div className="relative z-10 mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('sos')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-b from-[#F5E09D] to-[#D1A84E] px-6 py-2.5 text-sm font-bold text-[#07281D] shadow-md transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5E09D]"
                >
                  <span>{ui.homeSections.contactButton}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
