import React, {useMemo, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Scale,
  Search,
} from 'lucide-react';
import {Breadcrumbs} from '../components/ui/Breadcrumbs';
import {TopicDetailPanel} from '../components/topics/TopicDetailPanel';
import {getLocalizedOfficialSource} from '../data/officialSources';
import {
  filterTopics,
  getTopicById,
  getTopicsBySection,
} from '../data/topics';
import {UI_TRANSLATIONS} from '../i18n/translations';
import type {
  LanguageCode,
  PublicFeedbackItem,
  RouteId,
  UserRole,
} from '../types/domain';

interface LegalModuleProps {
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

const LEGAL_COPY: Record<
  LanguageCode,
  {
    subtitle: string;
    filtersLabel: string;
    openLaw: string;
    statuteHighlights: {code: string; title: string; scope: string; query: string}[];
    sourceChips: {label: string; query: string}[];
  }
> = {
  tg: {
    subtitle:
      'Маҷмӯи санадҳои расмии қонунгузории Ҷумҳурии Тоҷикистон, кафолатҳои ҳуқуқии ҷабрдидагон, масъулияти ҷиноятӣ ва тартиби муроҷиат.',
    filtersLabel: 'Зербахшҳои санади қонунгузорӣ',
    openLaw: 'Шарҳи пурраи меъёр',
    statuteHighlights: [
      {
        code: 'Қонуни ҶТ № 1096',
        title:
          'Дар бораи муқовимат ба савдои одамон ва расонидани кӯмак ба қурбониёни савдои одамон',
        scope:
          'Пешгирӣ, Комиссияи байниидоравӣ (м. 7), кӯмаки ройгони тиббиву ҳуқуқӣ (м. 16), паноҳгоҳҳо (м. 17), махфият (м. 19) ва бозгашти амн (м. 20).',
        query: '1096',
      },
      {
        code: 'Кодекси ҷиноятии ҶТ · Моддаи 130¹',
        title: 'Савдои одамон ва шаклҳои вазнинкунандаи он',
        scope:
          'Масъулияти қатъии ҷиноятӣ барои ҷалб, интиқол, супурдан, пинҳон кардан ё хариду фурӯши одамон бо мақсади истисмор.',
        query: '130¹',
      },
    ],
    sourceChips: [
      {label: 'Ҳамаи санадҳо', query: ''},
      {label: 'Қонуни ҶТ № 1096', query: '1096'},
      {label: 'КҶ ҶТ (моддаи 130¹)', query: '130¹'},
      {label: 'Кодекси гражданӣ ва меҳнат', query: 'Кодекси'},
      {label: 'ВКД / Прокуратура / ВКХ', query: 'Вазорат'},
    ],
  },
  ru: {
    subtitle:
      'Свод официального законодательства Республики Таджикистан, правовые гарантии пострадавших, уголовная ответственность и порядок обращения.',
    filtersLabel: 'Подразделы по законодательным актам',
    openLaw: 'Открыть правовой разбор',
    statuteHighlights: [
      {
        code: 'Закон РТ № 1096',
        title:
          'О противодействии торговле людьми и оказании помощи жертвам торговли людьми',
        scope:
          'Профилактика, Межведомственная комиссия (ст. 7), бесплатная помощь (ст. 16), приюты (ст. 17), конфиденциальность (ст. 19), возвращение (ст. 20).',
        query: '1096',
      },
      {
        code: 'Уголовный кодекс РТ · Статья 130¹',
        title: 'Торговля людьми и квалифицирующие составы',
        scope:
          'Строгая уголовная ответственность за вербовку, перевозку, передачу, укрывательство или куплю-продажу людей в целях эксплуатации.',
        query: '130¹',
      },
    ],
    sourceChips: [
      {label: 'Все акты', query: ''},
      {label: 'Закон РТ № 1096', query: '1096'},
      {label: 'УК РТ (ст. 130¹)', query: '130¹'},
      {label: 'Кодексы РТ', query: 'кодекс'},
      {label: 'Госорганы', query: 'министерств'},
    ],
  },
  uz: {
    subtitle:
      'Tojikiston Respublikasining rasmiy qonunchilik hujjatlari, jabrlanuvchilarning huquqiy kafolatlari, jinoiy javobgarlik va murojaat tartibi.',
    filtersLabel: 'Qonun hujjati bo‘yicha bo‘limlar',
    openLaw: 'Huquqiy sharhni o‘qish',
    statuteHighlights: [
      {
        code: 'TR Qonuni № 1096',
        title:
          'Odam savdosiga qarshi kurashish va odam savdosi qurbonlariga yordam ko‘rsatish to‘g‘risida',
        scope:
          'Oldini olish, Idoralararo komissiya (7-modda), bepul yordam (16-modda), boshpanalar (17-modda), maxfiylik (19-modda), xavfsiz qaytish (20-modda).',
        query: '1096',
      },
      {
        code: 'TR Jinoyat kodeksi · 130¹-modda',
        title: 'Odam savdosi uchun jinoiy javobgarlik',
        scope:
          'Ekspluatatsiya maqsadida odamlarni yollash, tashish, topshirish, yashirish yoki sotish uchun qat’iy jinoiy jazo.',
        query: '130¹',
      },
    ],
    sourceChips: [
      {label: 'Barcha hujjatlar', query: ''},
      {label: 'TR Qonuni № 1096', query: '1096'},
      {label: 'JK 130¹-modda', query: '130¹'},
      {label: 'Kodekslar', query: 'kodeks'},
      {label: 'Davlat idoralari', query: 'vazirli'},
    ],
  },
  en: {
    subtitle:
      'Official legal repository of the Republic of Tajikistan covering statutory victim rights, criminal liability, and formal reporting procedures.',
    filtersLabel: 'Subcategories by legislative instrument',
    openLaw: 'Read Legal Analysis',
    statuteHighlights: [
      {
        code: 'Tajikistan Law No. 1096',
        title:
          'On Combating Human Trafficking and Providing Assistance to Victims of Human Trafficking',
        scope:
          'Prevention, Interdepartmental Commission (Art. 7), free aid (Art. 16), shelters (Art. 17), confidentiality (Art. 19), safe return (Art. 20).',
        query: '1096',
      },
      {
        code: 'Criminal Code of Tajikistan · Article 130¹',
        title: 'Criminal Liability for Human Trafficking',
        scope:
          'Severe criminal penalties for recruitment, transport, transfer, harboring, or sale of persons for exploitation.',
        query: '130¹',
      },
    ],
    sourceChips: [
      {label: 'All Instruments', query: ''},
      {label: 'Law No. 1096', query: '1096'},
      {label: 'Criminal Code Art. 130¹', query: '130¹'},
      {label: 'Codes & Procedures', query: 'code'},
      {label: 'State Ministries', query: 'ministry'},
    ],
  },
};

export const LegalModule: React.FC<LegalModuleProps> = ({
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
  const copy = LEGAL_COPY[language];

  const [query, setQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');

  const legalTopics = useMemo(() => getTopicsBySection('legal'), []);

  const filteredTopics = useMemo(() => {
    const combinedQuery = `${query} ${sourceFilter}`.trim();
    return filterTopics(legalTopics, language, combinedQuery, '');
  }, [legalTopics, language, query, sourceFilter]);

  const activeTopic = selectedTopicId ? getTopicById(selectedTopicId) : undefined;
  const activeIndex = activeTopic
    ? filteredTopics.findIndex((item) => item.id === activeTopic.id)
    : -1;
  const prevTopic = activeIndex > 0 ? filteredTopics[activeIndex - 1] : undefined;
  const nextTopic =
    activeIndex >= 0 && activeIndex + 1 < filteredTopics.length
      ? filteredTopics[activeIndex + 1]
      : undefined;

  const breadcrumbItems = activeTopic
    ? [
        {
          label: ui.navLabels.legal,
          onClick: () => onSelectTopicId(null),
        },
        {
          label: `${ui.breadcrumbs.topicPrefix}${activeTopic.id} · ${activeTopic.translations[language].title}`,
          current: true,
        },
      ]
    : [{label: ui.navLabels.legal, current: true}];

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
              {ui.resultsCountLabel}: {filteredTopics.length} / {legalTopics.length}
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

        {/* Legal Repository Header */}
        <section className="mb-6 rounded-2xl border border-[#B8903E]/50 bg-white p-6 shadow-sm sm:p-7 dark:border-[#D4AE5C]/40 dark:bg-[#0C261D]">
          <div className="flex flex-wrap items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#B8903E]/45 bg-[#B8903E]/10 text-[#8F6A23] dark:border-[#D4AE5C]/40 dark:bg-[#D4AE5C]/15 dark:text-[#D4AE5C]">
              <Scale className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="max-w-3xl">
              <p className="tabular-nums text-xs font-semibold tracking-wider text-[#9A742B] uppercase dark:text-[#D4AE5C]">
                02 · {ui.brandTitle}
              </p>
              <h1 className="font-editorial mt-1 text-2xl font-bold text-[#0B3B2B] sm:text-3xl dark:text-white">
                {ui.moduleTitles.legal}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#3C5249] sm:text-base dark:text-[#B5CBC2]">
                {copy.subtitle}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E3ECE8] pt-5 md:grid-cols-2 dark:border-[#1B4234]">
            {copy.statuteHighlights.map((item) => {
              const selected = sourceFilter === item.query;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    onSelectTopicId(null);
                    setSourceFilter((prev) =>
                      prev === item.query ? '' : item.query
                    );
                  }}
                  aria-pressed={selected}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    selected
                      ? 'border-[#0B3B2B] bg-[#EFF6F3] ring-1 ring-[#0B3B2B] dark:border-[#D4AE5C] dark:bg-[#11372A]'
                      : 'border-[#B8903E]/35 bg-[#FBFBF9] hover:border-[#B8903E] dark:border-[#D4AE5C]/30 dark:bg-[#082017]'
                  }`}
                >
                  <p className="text-xs font-bold text-[#8F6A23] dark:text-[#D4AE5C]">
                    {item.code}
                  </p>
                  <p className="font-editorial mt-1 text-base font-bold text-[#0B3B2B] dark:text-white">
                    {item.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                    {item.scope}
                  </p>
                </button>
              );
            })}
          </div>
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
            {/* Search & Legislative Source Filters */}
            <div className="rounded-2xl border border-[#D4E2DC] bg-white p-4 shadow-sm sm:p-5 dark:border-[#1B4234] dark:bg-[#0C261D]">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C736A]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={ui.searchPlaceholder}
                  aria-label={ui.searchPlaceholder}
                  className="min-h-[44px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] pr-4 pl-10 text-sm text-[#11241D] placeholder:text-[#5C736A] focus:border-[#0B3B2B] focus:outline-none dark:border-[#245644] dark:bg-[#082017] dark:text-white"
                />
              </div>

              <div className="mt-4 border-t border-[#E3ECE8] pt-3 dark:border-[#1B4234]">
                <p className="mb-2 text-xs font-medium text-[#5C736A] dark:text-[#9DBCB0]">
                  {copy.filtersLabel}:
                </p>
                <div className="flex flex-wrap gap-2">
                  {copy.sourceChips.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => setSourceFilter(chip.query)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        sourceFilter === chip.query
                          ? 'border-[#0B3B2B] bg-[#0B3B2B] text-white dark:border-[#D4AE5C] dark:bg-[#D4AE5C] dark:text-[#061A13]'
                          : 'border-[#DCE7E2] bg-[#FBFBF9] text-[#3C5249] hover:border-[#B8903E] dark:border-[#1B4234] dark:bg-[#082017] dark:text-[#B5CBC2]'
                      }`}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filteredTopics.length === 0 ? (
              <div className="rounded-2xl border border-[#D4E2DC] bg-white p-10 text-center text-sm text-[#3C5249] dark:border-[#1B4234] dark:bg-[#0C261D] dark:text-[#B5CBC2]">
                {ui.noResultsLabel}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {filteredTopics.map((topic) => {
                  const localized = topic.translations[language];
                  return (
                    <article
                      key={topic.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#B8903E]/40 bg-white p-6 shadow-sm transition-all hover:border-[#B8903E] dark:border-[#D4AE5C]/35 dark:bg-[#0C261D]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#8F6A23] dark:text-[#D4AE5C]">
                            {topic.categoryLabel[language]}
                          </span>
                          <span className="tabular-nums font-semibold text-[#5C736A] dark:text-[#9DBCB0]">
                            #{String(topic.id).padStart(2, '0')}
                          </span>
                        </div>

                        <h2 className="font-editorial mt-2 text-lg font-bold text-[#0B3B2B] dark:text-white">
                          {localized.title}
                        </h2>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
                          {localized.summary}
                        </p>
                      </div>

                      <div className="mt-5 space-y-3 border-t border-[#E3ECE8] pt-4 dark:border-[#1B4234]">
                        <div className="space-y-1 text-xs text-[#5C736A] dark:text-[#9DBCB0]">
                          <p className="inline-flex items-center gap-1 tabular-nums">
                            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{topic.publishedDate}</span>
                          </p>
                          <p className="flex items-start gap-1.5 font-medium text-[#11241D] dark:text-[#EDF4F1]">
                            <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A742B] dark:text-[#D4AE5C]" aria-hidden="true" />
                            <span>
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
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#0B3B2B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
                        >
                          <span>{copy.openLaw}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
