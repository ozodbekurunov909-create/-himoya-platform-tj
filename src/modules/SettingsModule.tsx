import React from 'react';
import {
  ArrowLeft,
  Globe,
  Moon,
  RotateCcw,
  Shield,
  SlidersHorizontal,
  Sun,
  Type,
} from 'lucide-react';
import {Breadcrumbs} from '../components/ui/Breadcrumbs';
import {PwaSettingsPanel} from '../components/pwa/PwaSettingsPanel';
import {AccessPortalPanel} from '../components/security/AccessPortalPanel';
import {PlatformSecurityNotice} from '../components/security/PlatformSecurityNotice';
import type {PwaState} from '../hooks/usePwa';
import {UI_TRANSLATIONS} from '../i18n/translations';
import type {
  AppPreferences,
  AuthProfile,
  AutoLockMinutes,
  ConfidentialApplicantCasePayload,
  DecryptedApplicantCaseItem,
  FontScale,
  LanguageCode,
  RouteId,
  ThemeMode,
  UserRole,
} from '../types/domain';

interface SettingsModuleProps {
  preferences: AppPreferences;
  pwa: PwaState;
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
  onNavigate: (route: RouteId) => void;
  onSetTheme: (theme: ThemeMode) => void;
  onSetFontScale: (scale: FontScale) => void;
  onSetLanguage: (lang: LanguageCode) => void;
  onResetPreferences: () => void;
}

const SETTINGS_GOVERNANCE: Record<
  LanguageCode,
  {
    subtitle: string;
    languageSectionTitle: string;
    languageHints: Record<LanguageCode, string>;
    governanceTitle: string;
    rules: string[];
  }
> = {
  tg: {
    subtitle:
      'Идоракунии забони интерфейс, намуди равшан/торик, андозаи матн ва шиносоӣ бо қоидаҳои амниятӣ ва махфияти платформа.',
    languageSectionTitle: 'Забони интерфейс (Асосӣ: Тоҷикӣ)',
    languageHints: {
      tg: 'Забони асосии платформа',
      ru: 'Тарҷумаи расмӣ (Русӣ)',
      uz: 'Тарҷумаи иловагӣ (Ӯзбекӣ)',
      en: 'Тарҷумаи байналмилалӣ (Англисӣ)',
    },
    governanceTitle: 'Қоидаҳои ягонаи амниятӣ ва идоракунии «ҲИМОЯ»',
    rules: [
      'Нашри маводи нав, акс ё навор танҳо ба кормандони ваколатдор ва ниҳодҳои расмӣ иҷозат дода мешавад.',
      'Тамоми маълумоти омӯзишӣ ва ҳуқуқӣ бо санаи дақиқ ва манбаи расмии қонунгузории ҶТ пешниҳод мегардад.',
      'Ифшои ном, чеҳра ва маълумоти шахсии ҷабрдидагон, инчунин айбдоркунии онҳо қатъиян манъ аст.',
      'Барои амнияти иловагӣ дар дастгоҳҳо истифодаи қулфи PIN-код, изи ангушт ё шинохти чеҳра тавсия мегардад.',
    ],
  },
  ru: {
    subtitle:
      'Выбор языка интерфейса, светлой или тёмной темы, размера текста и ознакомление с правилами безопасности платформы.',
    languageSectionTitle: 'Язык интерфейса (Основной: Таджикский)',
    languageHints: {
      tg: 'Основной язык платформы',
      ru: 'Официальный перевод',
      uz: 'Дополнительный язык',
      en: 'Международный интерфейс',
    },
    governanceTitle: 'Единые правила безопасности и защиты данных «ҲИМОЯ»',
    rules: [
      'Право публикации новых материалов и медиаданных предоставляется исключительно уполномоченным государственным структурам.',
      'Каждый правовой и просветительский материал содержит точную дату и ссылку на официальный источник.',
      'Разглашение имени, лица и персональных данных пострадавших, а также их обвинение строго запрещены.',
      'На мобильных устройствах рекомендуется использовать PIN-код, отпечаток пальца или распознавание лица.',
    ],
  },
  uz: {
    subtitle:
      'Interfeys tili, yorug‘/qorong‘i ko‘rinish, matn o‘lchami hamda platformaning xavfsizlik va maxfiylik qoidalarini boshqarish.',
    languageSectionTitle: 'Interfeys tili (Asosiy: Tojik tili)',
    languageHints: {
      tg: 'Platformaning asosiy tili',
      ru: 'Rasmiy tarjima (Rus tili)',
      uz: 'Qo‘shimcha til (O‘zbek tili)',
      en: 'Xalqaro interfeys (Ingliz tili)',
    },
    governanceTitle: '«ҲИМОЯ» platformasining yagona xavfsizlik qoidalari',
    rules: [
      'Yangi ma’lumot, surat yoki video joylashtirish huquqi faqat vakolatli idora va xodimlarga beriladi.',
      'Har bir ma’lumot aniq sana va Tojikiston Respublikasining rasmiy manbasi bilan taqdim etiladi.',
      'Jabrlanuvchining ismi, yuzi yoki shaxsiy ma’lumotlarini oshkor qilish hamda uni ayblash qat’iyan taqiqlanadi.',
      'Qurilma imkoniyatiga qarab PIN-kod, barmoq izi va yuzni tanish himoyasidan foydalanish tavsiya etiladi.',
    ],
  },
  en: {
    subtitle:
      'Configure interface language, display theme, text size, and review unified safety and governance safeguards.',
    languageSectionTitle: 'Interface Language (Primary: Tajik)',
    languageHints: {
      tg: 'Primary platform language',
      ru: 'Russian translation',
      uz: 'Uzbek translation',
      en: 'English interface',
    },
    governanceTitle: 'Unified ҲИМОЯ Governance & Privacy Safeguards',
    rules: [
      'Publishing new entries, images, or briefings is restricted strictly to authorized institutions and vetted officials.',
      'Every educational and legal record must include an exact publication date and verified statutory source.',
      'Disclosing a victim’s identity, face, or personal data—as well as victim-blaming—is strictly prohibited.',
      'Device-level PIN, fingerprint, or facial unlock is recommended to safeguard personal reading sessions.',
    ],
  },
};

const LANGUAGE_CODES: readonly {code: LanguageCode; nativeLabel: string}[] = [
  {code: 'tg', nativeLabel: 'Тоҷикӣ'},
  {code: 'ru', nativeLabel: 'Русский'},
  {code: 'uz', nativeLabel: 'O‘zbekcha'},
  {code: 'en', nativeLabel: 'English'},
];

export const SettingsModule: React.FC<SettingsModuleProps> = ({
  preferences,
  pwa,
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
  onNavigate,
  onSetTheme,
  onSetFontScale,
  onSetLanguage,
  onResetPreferences,
}) => {
  const ui = UI_TRANSLATIONS[preferences.language];
  const copy = SETTINGS_GOVERNANCE[preferences.language];

  return (
    <div className="winter-frost-surface py-8 sm:py-10">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            language={preferences.language}
            items={[{label: ui.navLabels.settings, current: true}]}
            onNavigateHome={onNavigate}
          />

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#C7D8D1] bg-white px-4 py-1.5 text-xs font-semibold text-[#0B3B2B] transition-colors hover:bg-[#EBF2F6] dark:border-[#1E4A3B] dark:bg-[#0C261D] dark:text-[#EDF4F1]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.backToHome}</span>
          </button>
        </div>

        {/* Header */}
        <section className="mb-6 rounded-2xl border border-[#D4E2DC] bg-white p-6 shadow-sm sm:p-7 dark:border-[#1B4234] dark:bg-[#0C261D]">
          <div className="flex flex-wrap items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#0B3B2B]/20 bg-[#EBF2F6] text-[#0B3B2B] dark:border-[#245644] dark:bg-[#103227] dark:text-[#E2EFE9]">
              <SlidersHorizontal className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="max-w-2xl">
              <p className="tabular-nums text-xs font-semibold tracking-wider text-[#9A742B] uppercase dark:text-[#D4AE5C]">
                05 · {ui.brandTitle}
              </p>
              <h1 className="font-editorial mt-1 text-2xl font-bold text-[#0B3B2B] sm:text-3xl dark:text-white">
                {ui.moduleTitles.settings}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#3C5249] sm:text-base dark:text-[#B5CBC2]">
                {copy.subtitle}
              </p>
            </div>
          </div>
        </section>

        <div className="space-y-6">
          {/* 4-Language Selection */}
          <section className="rounded-2xl border border-[#B8903E]/45 bg-white p-6 shadow-sm dark:border-[#D4AE5C]/35 dark:bg-[#0C261D]">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
              <Globe className="h-4 w-4" aria-hidden="true" />
              <h2>{copy.languageSectionTitle}</h2>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {LANGUAGE_CODES.map((choice) => {
                const active = preferences.language === choice.code;
                return (
                  <button
                    key={choice.code}
                    type="button"
                    onClick={() => onSetLanguage(choice.code)}
                    aria-pressed={active}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      active
                        ? 'border-[#0B3B2B] bg-[#0B3B2B] text-white dark:border-[#D4AE5C] dark:bg-[#D4AE5C] dark:text-[#061A13]'
                        : 'border-[#C7D8D1] bg-[#F7F9FA] text-[#11241D] hover:border-[#0B3B2B] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]'
                    }`}
                  >
                    <p className="text-base font-bold">{choice.nativeLabel}</p>
                    <p
                      className={`mt-1 text-xs ${
                        active
                          ? 'text-[#D4AE5C] dark:text-[#061A13]/80'
                          : 'text-[#5C736A] dark:text-[#9DBCB0]'
                      }`}
                    >
                      {copy.languageHints[choice.code]}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Theme & Font Scale Controls */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <section className="rounded-2xl border border-[#D4E2DC] bg-white p-6 shadow-sm dark:border-[#1B4234] dark:bg-[#0C261D]">
              <h2 className="text-sm font-bold text-[#0B3B2B] dark:text-white">
                {ui.themeLabel}
              </h2>
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => onSetTheme('light')}
                  className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
                    preferences.theme === 'light'
                      ? 'border-[#0B3B2B] bg-[#0B3B2B] text-white'
                      : 'border-[#C7D8D1] bg-[#F7F9FA] text-[#11241D] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]'
                  }`}
                >
                  <Sun className="h-4 w-4" aria-hidden="true" />
                  <span>{ui.lightLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSetTheme('dark')}
                  className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
                    preferences.theme === 'dark'
                      ? 'border-[#D4AE5C] bg-[#D4AE5C] text-[#061A13]'
                      : 'border-[#C7D8D1] bg-[#F7F9FA] text-[#11241D] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]'
                  }`}
                >
                  <Moon className="h-4 w-4" aria-hidden="true" />
                  <span>{ui.darkLabel}</span>
                </button>
              </div>
            </section>

            <section className="rounded-2xl border border-[#D4E2DC] bg-white p-6 shadow-sm dark:border-[#1B4234] dark:bg-[#0C261D]">
              <h2 className="text-sm font-bold text-[#0B3B2B] dark:text-white">
                {ui.fontSizeLabel}
              </h2>
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => onSetFontScale('standard')}
                  className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
                    preferences.fontScale === 'standard'
                      ? 'border-[#0B3B2B] bg-[#0B3B2B] text-white dark:border-[#D4AE5C] dark:bg-[#D4AE5C] dark:text-[#061A13]'
                      : 'border-[#C7D8D1] bg-[#F7F9FA] text-[#11241D] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]'
                  }`}
                >
                  <Type className="h-4 w-4" aria-hidden="true" />
                  <span>{ui.standardLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSetFontScale('large')}
                  className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
                    preferences.fontScale === 'large'
                      ? 'border-[#0B3B2B] bg-[#0B3B2B] text-white dark:border-[#D4AE5C] dark:bg-[#D4AE5C] dark:text-[#061A13]'
                      : 'border-[#C7D8D1] bg-[#F7F9FA] text-[#11241D] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]'
                  }`}
                >
                  <Type className="h-4 w-4" aria-hidden="true" />
                  <span>{ui.largeLabel}</span>
                </button>
              </div>
            </section>
          </div>

          {/* Access Control, RBAC Registration, PIN & Encrypted Applicant Workspace */}
          <AccessPortalPanel
            language={preferences.language}
            profile={profile}
            activeRole={activeRole}
            isUnlocked={isUnlocked}
            biometricSupported={biometricSupported}
            decryptedCases={decryptedCases}
            onRegisterOrdinary={onRegisterOrdinary}
            onRegisterApplicant={onRegisterApplicant}
            onLockNow={onLockNow}
            onEnrollBiometrics={onEnrollBiometrics}
            onUpdateAutoLock={onUpdateAutoLock}
            onSubmitConfidentialCase={onSubmitConfidentialCase}
            onSignOut={onSignOut}
            onWipeAll={onWipeAll}
            onOpenPassportVerify={onOpenPassportVerify}
          />

          {/* Honest Browser vs Android-Native Security Architecture */}
          <PlatformSecurityNotice language={preferences.language} />

          {/* PWA Installation & Honest Offline Capabilities */}
          <PwaSettingsPanel language={preferences.language} pwa={pwa} />

          {/* Governance & Safety Rules */}
          <section className="rounded-2xl border border-[#D4E2DC] bg-white p-6 shadow-sm dark:border-[#1B4234] dark:bg-[#0C261D]">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
              <Shield className="h-4 w-4" aria-hidden="true" />
              <h2>{copy.governanceTitle}</h2>
            </div>

            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
              {copy.rules.map((rule) => (
                <li
                  key={rule}
                  className="rounded-xl border border-[#E3ECE8] bg-[#FBFBF9] p-3.5 dark:border-[#1B4234] dark:bg-[#082017]"
                >
                  {rule}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex justify-end border-t border-[#E3ECE8] pt-4 dark:border-[#1B4234]">
              <button
                type="button"
                onClick={onResetPreferences}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#C7D8D1] bg-[#F7F9FA] px-5 py-2 text-xs font-semibold text-[#0B3B2B] hover:bg-[#EBF2F6] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{ui.resetPrefsLabel}</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
