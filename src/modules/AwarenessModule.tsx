import React, {useMemo, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  FileText,
  Layers,
  Search,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {Breadcrumbs} from '../components/ui/Breadcrumbs';
import {TopicDetailPanel} from '../components/topics/TopicDetailPanel';
import {getPreventionPillars} from '../data/homepage';
import {getLocalizedOfficialSource} from '../data/officialSources';
import {
  ALL_TOPICS,
  filterTopics,
  getTopicById,
  getTopicCategories,
} from '../data/topics';
import {UI_TRANSLATIONS} from '../i18n/translations';
import type {
  LanguageCode,
  PublicFeedbackItem,
  RouteId,
  UserRole,
} from '../types/domain';

interface AwarenessModuleProps {
  language: LanguageCode;
  selectedTopicId: number | null;
  activeRole: UserRole;
  feedbackItems: PublicFeedbackItem[];
  onSubmitFeedback: (
    topicId: number,
    message: string,
    language: LanguageCode
  ) => boolean;
  onSelectTopicId: (id: number | null) => void;
  onChangeLanguage: (lang: LanguageCode) => void;
  onNavigate: (route: RouteId) => void;
}

type AwarenessSubcategoryId = 'all' | 'risks' | 'migration' | 'protection';

interface SubcategoryCopy {
  id: AwarenessSubcategoryId;
  title: string;
  desc: string;
}

const AWARENESS_COPY: Record<
  LanguageCode,
  {
    openTopic: string;
    subtitle: string;
    pillarsHeading: string;
    subcategories: SubcategoryCopy[];
  }
> = {
  tg: {
    openTopic: 'Мутолиаи пурра',
    subtitle:
      'Маводи таълимӣ, аломатҳои хатар, амнияти рақамӣ ва роҳнамои пешгирии савдои одамон бо нишони сана ва манбаи расмӣ.',
    pillarsHeading: 'Меъёрҳои асосии пешгирӣ',
    subcategories: [
      {
        id: 'all',
        title: 'Тамоми китобхона (1–40)',
        desc: 'Ҳамаи дастурҳо ва мавзӯъҳои тасдиқшуда',
      },
      {
        id: 'risks',
        title: 'Хатарҳо ва фиреби рақамӣ',
        desc: 'Шинохти нишонаҳо, таблиғоти бардурӯғ ва доми интернетӣ',
      },
      {
        id: 'migration',
        title: 'Шартнома ва сафари амн',
        desc: 'Тафтиши корфармо, ҳуҷҷатҳо ва муҳоҷирати қонунӣ',
      },
      {
        id: 'protection',
        title: 'Оила, паноҳгоҳ ва ҳимоя',
        desc: 'Ҳуқуқҳои ҷабрдида, кӯмаки тиббӣ ва барқарорсозӣ',
      },
    ],
  },
  ru: {
    openTopic: 'Открыть материал',
    subtitle:
      'Просветительские материалы, признаки риска, цифровая гигиена и рекомендации с указанием даты и официального источника.',
    pillarsHeading: 'Ключевые опоры профилактики',
    subcategories: [
      {
        id: 'all',
        title: 'Вся библиотека (1–40)',
        desc: 'Полный архив утверждённых материалов',
      },
      {
        id: 'risks',
        title: 'Признаки риска и онлайн-обман',
        desc: 'Распознавание угроз и фальшивых вакансий в сети',
      },
      {
        id: 'migration',
        title: 'Договоры и безопасный выезд',
        desc: 'Проверка посредников, паспорта и законного найма',
      },
      {
        id: 'protection',
        title: 'Семья, убежище и защита',
        desc: 'Поддержка пострадавших, права и реинтеграция',
      },
    ],
  },
  uz: {
    openTopic: 'Batafsil o‘qish',
    subtitle:
      'O‘quv materiallari, xavf belgilari, raqamli xavfsizlik va rasmiy manba hamda sanasi ko‘rsatilgan amaliy qo‘llanmalar.',
    pillarsHeading: 'Oldini olishning asosiy yo‘nalishlari',
    subcategories: [
      {
        id: 'all',
        title: 'Butun kutubxona (1–40)',
        desc: 'Barcha tasdiqlangan o‘quv va huquqiy materiallar',
      },
      {
        id: 'risks',
        title: 'Xavf va raqamli firibgarlik',
        desc: 'Ogohlantiruvchi belgilar va onlayn tuzoqlarni aniqlash',
      },
      {
        id: 'migration',
        title: 'Shartnoma va xavfsiz safar',
        desc: 'Ish beruvchini tekshirish, pasport va qonuniy migratsiya',
      },
      {
        id: 'protection',
        title: 'Oila, boshpana va himoya',
        desc: 'Jabrlanuvchilarni qo‘llab-quvvatlash va huquqiy himoya',
      },
    ],
  },
  en: {
    openTopic: 'Read Briefing',
    subtitle:
      'Educational briefings, risk indicators, digital safety, and prevention guidance backed by exact dates and official sources.',
    pillarsHeading: 'Core Prevention Pillars',
    subcategories: [
      {
        id: 'all',
        title: 'Full Library (1–40)',
        desc: 'Complete archive of verified guidance briefings',
      },
      {
        id: 'risks',
        title: 'Red Flags & Digital Safety',
        desc: 'Recognizing recruitment deception and online traps',
      },
      {
        id: 'migration',
        title: 'Contracts & Safe Travel',
        desc: 'Employer verification, passports, and lawful labor',
      },
      {
        id: 'protection',
        title: 'Family, Shelter & Support',
        desc: 'Survivor assistance, confidentiality, and recovery',
      },
    ],
  },
};

export const AwarenessModule: React.FC<AwarenessModuleProps> = ({
  language,
  selectedTopicId,
  activeRole,
  feedbackItems,
  onSubmitFeedback,
  onSelectTopicId,
  onChangeLanguage,
  onNavigate,
}) => {
  const ui = UI_TRANSLATIONS[language];
  const labels = AWARENESS_COPY[language];
  const pillars = getPreventionPillars(language);

  const [subcategory, setSubcategory] =
    useState<AwarenessSubcategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const baseTopics = useMemo(() => {
    if (subcategory === 'risks') {
      return ALL_TOPICS.filter(
        (t) => t.infographicTheme === 'shield' || t.infographicTheme === 'digital'
      );
    }
    if (subcategory === 'migration') {
      return ALL_TOPICS.filter(
        (t) =>
          t.infographicTheme === 'contract' || t.infographicTheme === 'migration'
      );
    }
    if (subcategory === 'protection') {
      return ALL_TOPICS.filter(
        (t) =>
          t.infographicTheme === 'family' ||
          t.infographicTheme === 'shelter' ||
          t.infographicTheme === 'justice'
      );
    }
    return ALL_TOPICS;
  }, [subcategory]);

  const categories = useMemo(
    () => getTopicCategories(baseTopics, language),
    [baseTopics, language]
  );

  const filteredTopics = useMemo(
    () => filterTopics(baseTopics, language, searchQuery, selectedCategory),
    [baseTopics, language, searchQuery, selectedCategory]
  );

  const activeTopic = selectedTopicId ? getTopicById(selectedTopicId) : undefined;
  const activeIndex = activeTopic
    ? filteredTopics.findIndex((item) => item.id === activeTopic.id)
    : -1;
  const prevTopic = activeIndex > 0 ? filteredTopics[activeIndex - 1] : undefined;
  const nextTopic =
    activeIndex >= 0 && activeIndex + 1 < filteredTopics.length
      ? filteredTopics[activeIndex + 1]
      : undefined;

  const subcategoryIcons: Record<AwarenessSubcategoryId, React.ReactNode> = {
    all: <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />,
    risks: <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />,
    migration: <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />,
    protection: <Users className="h-4 w-4 shrink-0" aria-hidden="true" />,
  };

  const breadcrumbItems = activeTopic
    ? [
        {
          label: ui.navLabels.awareness,
          onClick: () => onSelectTopicId(null),
        },
        {
          label: `${ui.breadcrumbs.topicPrefix}${activeTopic.id} · ${activeTopic.translations[language].title}`,
          current: true,
        },
      ]
    : [{label: ui.navLabels.awareness, current: true}];

  return (
    <div className="winter-frost-surface py-8 sm:py-10">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            language={language}
            items={breadcrumbItems}
            onNavigateHome={onNavigate}
          />

          <div className="flex items-center gap-3">
            <span className="tabular-nums text-xs font-semibold text-[#5C736A] dark:text-[#9DBCB0]">
              {ui.resultsCountLabel}: {filteredTopics.length} / {ALL_TOPICS.length}
            </span>
            <button
              type="button"
              onClick={() => {
                if (activeTopic) {
                  onSelectTopicId(null);
                } else {
                  onNavigate('home');
                }
              }}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#C7D8D1] bg-white px-4 py-1.5 text-xs font-semibold text-[#0B3B2B] transition-colors hover:bg-[#EBF2F6] dark:border-[#1E4A3B] dark:bg-[#0C261D] dark:text-[#EDF4F1]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activeTopic ? ui.allTopicsFilter : ui.backToHome}</span>
            </button>
          </div>
        </div>

        {/* Module Header */}
        <section className="mb-6 rounded-2xl border border-[#D4E2DC] bg-white p-6 shadow-sm sm:p-7 dark:border-[#1B4234] dark:bg-[#0C261D]">
          <div className="flex flex-wrap items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#0B3B2B]/20 bg-[#EBF2F6] text-[#0B3B2B] dark:border-[#245644] dark:bg-[#103227] dark:text-[#E2EFE9]">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="max-w-3xl">
              <p className="tabular-nums text-xs font-semibold tracking-wider text-[#9A742B] uppercase dark:text-[#D4AE5C]">
                01 · {ui.brandTitle}
              </p>
              <h1 className="font-editorial mt-1 text-2xl font-bold text-[#0B3B2B] sm:text-3xl dark:text-white">
                {ui.moduleTitles.awareness}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#3C5249] sm:text-base dark:text-[#B5CBC2]">
                {labels.subtitle}
              </p>
            </div>
          </div>

          {!activeTopic && (
            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E3ECE8] pt-5 sm:grid-cols-2 lg:grid-cols-4 dark:border-[#1B4234]">
              {labels.subcategories.map((sub) => {
                const isActive = subcategory === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setSubcategory(sub.id);
                      setSelectedCategory('');
                    }}
                    aria-pressed={isActive}
                    className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${
                      isActive
                        ? 'border-[#0B3B2B] bg-[#0B3B2B] text-white shadow-sm dark:border-[#D4AE5C] dark:bg-[#D4AE5C] dark:text-[#061A13]'
                        : 'border-[#DCE7E2] bg-[#F8FAFB] text-[#11241D] hover:border-[#0B3B2B]/50 dark:border-[#1B4234] dark:bg-[#082017] dark:text-[#EDF4F1]'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold">
                      {subcategoryIcons[sub.id]}
                      <span>{sub.title}</span>
                    </div>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        isActive
                          ? 'text-[#DCECE5] dark:text-[#061A13]/85'
                          : 'text-[#5C736A] dark:text-[#9DBCB0]'
                      }`}
                    >
                      {sub.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {activeTopic ? (
          <TopicDetailPanel
            topic={activeTopic}
            language={language}
            activeRole={activeRole}
            feedbackItems={feedbackItems}
            onSubmitFeedback={onSubmitFeedback}
            onGoToAccessPortal={() => onNavigate('settings')}
            onChangeLanguage={onChangeLanguage}
            onBackToList={() => onSelectTopicId(null)}
            onSelectTopicId={(id) => onSelectTopicId(id)}
            hasPrev={Boolean(prevTopic)}
            hasNext={Boolean(nextTopic)}
            prevTopicId={prevTopic?.id}
            nextTopicId={nextTopic?.id}
          />
        ) : (
          <div className="space-y-6">
            {/* Search & Fine-Grained Category Filter */}
            <div className="rounded-2xl border border-[#D4E2DC] bg-white p-4 shadow-sm sm:p-5 dark:border-[#1B4234] dark:bg-[#0C261D]">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C736A]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder={ui.searchPlaceholder}
                  aria-label={ui.searchPlaceholder}
                  className="min-h-[44px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] pr-4 pl-10 text-sm text-[#11241D] placeholder:text-[#5C736A] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white dark:focus:border-[#D4AE5C]"
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E3ECE8] pt-3 dark:border-[#1B4234]">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('')}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    selectedCategory === ''
                      ? 'border-[#B8903E] bg-[#B8903E]/15 text-[#0B3B2B] dark:border-[#D4AE5C] dark:text-[#D4AE5C]'
                      : 'border-[#DCE7E2] bg-[#FBFBF9] text-[#3C5249] hover:border-[#0B3B2B]/40 dark:border-[#1B4234] dark:bg-[#082017] dark:text-[#B5CBC2]'
                  }`}
                >
                  {ui.allTopicsFilter}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() =>
                      setSelectedCategory((prev) => (prev === cat ? '' : cat))
                    }
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      selectedCategory === cat
                        ? 'border-[#B8903E] bg-[#B8903E]/15 font-semibold text-[#0B3B2B] dark:border-[#D4AE5C] dark:text-[#D4AE5C]'
                        : 'border-[#DCE7E2] bg-[#FBFBF9] text-[#3C5249] hover:border-[#0B3B2B]/40 dark:border-[#1B4234] dark:bg-[#082017] dark:text-[#B5CBC2]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Topics Grid */}
            {filteredTopics.length === 0 ? (
              <div className="rounded-2xl border border-[#D4E2DC] bg-white p-10 text-center text-sm text-[#3C5249] dark:border-[#1B4234] dark:bg-[#0C261D] dark:text-[#B5CBC2]">
                {ui.noResultsLabel}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredTopics.map((topic) => {
                  const copy = topic.translations[language];
                  return (
                    <article
                      key={topic.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#D4E2DC] bg-white p-5 shadow-sm transition-all hover:border-[#0B3B2B]/55 dark:border-[#1B4234] dark:bg-[#0C261D] dark:hover:border-[#D4AE5C]/55"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#9A742B] dark:text-[#D4AE5C]">
                            {topic.categoryLabel[language]}
                          </span>
                          <span className="tabular-nums font-semibold text-[#5C736A] dark:text-[#9DBCB0]">
                            #{String(topic.id).padStart(2, '0')}
                          </span>
                        </div>

                        <h2 className="font-editorial mt-2.5 text-lg font-bold leading-snug text-[#0B3B2B] dark:text-white">
                          {copy.title}
                        </h2>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                          {copy.summary}
                        </p>
                      </div>

                      <div className="mt-5 space-y-3 border-t border-[#E3ECE8] pt-3.5 dark:border-[#1B4234]">
                        <div className="space-y-1 text-[11px] leading-relaxed text-[#5C736A] dark:text-[#9DBCB0]">
                          <p className="inline-flex items-center gap-1 tabular-nums">
                            <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span>{topic.publishedDate}</span>
                          </p>
                          <p className="flex items-start gap-1">
                            <FileText className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                            <span className="line-clamp-2">
                              {getLocalizedOfficialSource(
                                topic.officialSource,
                                language
                              )}
                            </span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectTopicId(topic.id)}
                          className="inline-flex min-h-[40px] w-full items-center justify-between rounded-full border border-[#0B3B2B] bg-[#F7F9FA] px-4 py-2 text-xs font-semibold text-[#0B3B2B] transition-colors hover:bg-[#0B3B2B] hover:text-white dark:border-[#D4AE5C] dark:bg-[#082017] dark:text-[#D4AE5C] dark:hover:bg-[#D4AE5C] dark:hover:text-[#061A13]"
                        >
                          <span>{labels.openTopic}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Localized Key Prevention Pillars Summary */}
            <section className="rounded-2xl border border-[#D4E2DC] bg-white p-6 dark:border-[#1B4234] dark:bg-[#0C261D]">
              <h2 className="font-editorial text-xl font-bold text-[#0B3B2B] dark:text-white">
                {labels.pillarsHeading}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {pillars.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="rounded-xl border border-[#E3ECE8] bg-[#F8FAFB] p-4 dark:border-[#1B4234] dark:bg-[#082017]"
                  >
                    <p className="tabular-nums text-xs font-bold text-[#9A742B] dark:text-[#D4AE5C]">
                      {pillar.indexLabel}
                    </p>
                    <h3 className="font-editorial mt-1 text-base font-bold text-[#0B3B2B] dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                      {pillar.guidancePoint}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
