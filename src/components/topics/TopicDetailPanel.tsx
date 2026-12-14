import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  FileCheck2,
} from 'lucide-react';
import {getLocalizedOfficialSource} from '../../data/officialSources';
import {UI_TRANSLATIONS} from '../../i18n/translations';
import type {
  EducationalTopic,
  LanguageCode,
  PublicFeedbackItem,
  UserRole,
} from '../../types/domain';
import {ProtectedBriefingPlayer} from './ProtectedBriefingPlayer';
import {TopicFeedbackPanel} from './TopicFeedbackPanel';
import {TopicInfographic} from './TopicInfographic';

interface TopicDetailPanelProps {
  topic: EducationalTopic;
  language: LanguageCode;
  activeRole?: UserRole;
  feedbackItems?: PublicFeedbackItem[];
  onSubmitFeedback?: (
    topicId: number,
    message: string,
    language: LanguageCode
  ) => boolean;
  onGoToAccessPortal?: () => void;
  onChangeLanguage: (lang: LanguageCode) => void;
  onBackToList: () => void;
  onSelectTopicId?: (id: number) => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  prevTopicId?: number;
  nextTopicId?: number;
}

const LANG_OPTIONS: readonly {code: LanguageCode; short: string}[] = [
  {code: 'tg', short: 'Тоҷикӣ'},
  {code: 'ru', short: 'Русский'},
  {code: 'uz', short: 'O‘zbekcha'},
  {code: 'en', short: 'English'},
];

export const TopicDetailPanel: React.FC<TopicDetailPanelProps> = ({
  topic,
  language,
  activeRole = 'guest',
  feedbackItems = [],
  onSubmitFeedback = () => false,
  onGoToAccessPortal = () => {},
  onChangeLanguage,
  onBackToList,
  onSelectTopicId,
  hasPrev = false,
  hasNext = false,
  prevTopicId,
  nextTopicId,
}) => {
  const ui = UI_TRANSLATIONS[language];
  const copy = topic.translations[language];
  const formattedNumber = String(topic.id).padStart(2, '0');
  const localizedSource = getLocalizedOfficialSource(
    topic.officialSource,
    language
  );

  return (
    <article className="space-y-6 border border-[#D4E2DC] bg-white p-5 sm:p-8 dark:border-[#1B4234] dark:bg-[#0C261D]">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3ECE8] pb-4 dark:border-[#1B4234]">
        <button
          type="button"
          onClick={onBackToList}
          className="inline-flex min-h-[40px] items-center gap-2 border border-[#C7D8D1] bg-[#F7F9FA] px-3.5 py-2 text-xs font-semibold text-[#0B3B2B] transition-colors hover:bg-[#EBF2F6] dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1] dark:hover:bg-[#11372A]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{ui.allTopicsFilter}</span>
        </button>

        {/* Inline 4-Language Reading Switcher */}
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label={ui.languageSelectorLabel}
        >
          {LANG_OPTIONS.map((opt) => (
            <button
              key={opt.code}
              type="button"
              onClick={() => onChangeLanguage(opt.code)}
              aria-pressed={language === opt.code}
              className={`min-h-[34px] border px-2.5 py-1 text-xs font-semibold transition-colors ${
                language === opt.code
                  ? 'border-[#0B3B2B] bg-[#0B3B2B] text-white dark:border-[#D4AE5C] dark:bg-[#D4AE5C] dark:text-[#061A13]'
                  : 'border-[#C7D8D1] bg-white text-[#3C5249] hover:bg-[#EBF2F6] dark:border-[#245644] dark:bg-[#082017] dark:text-[#B5CBC2]'
              }`}
            >
              {opt.short}
            </button>
          ))}
        </div>
      </div>

      {/* Topic Metadata & Verified Official Citation */}
      <header>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#9A742B] dark:text-[#D4AE5C]">
          <span className="tabular-nums">#{formattedNumber}</span>
          <span>·</span>
          <span>{topic.categoryLabel[language]}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1 tabular-nums text-[#3C5249] dark:text-[#B5CBC2]">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {ui.publishedDateLabel}: {topic.publishedDate}
          </span>
        </div>

        <h2 className="font-editorial mt-3 text-2xl font-bold text-[#0B3B2B] sm:text-3xl dark:text-white">
          {copy.title}
        </h2>

        <p className="mt-3 text-base leading-relaxed text-[#2F473E] dark:text-[#CBE0D7]">
          {copy.summary}
        </p>

        <div className="mt-4 flex items-start gap-2.5 border border-[#B8903E]/40 bg-[#FBFBF9] p-3.5 text-xs leading-relaxed text-[#11241D] dark:border-[#D4AE5C]/35 dark:bg-[#082017] dark:text-[#EDF4F1]">
          <FileCheck2
            className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B2B] dark:text-[#D4AE5C]"
            aria-hidden="true"
          />
          <div>
            <span className="font-semibold text-[#0B3B2B] dark:text-[#D4AE5C]">
              {ui.officialSourceLabel}:{' '}
            </span>
            <span>{localizedSource}</span>
          </div>
        </div>
      </header>

      {/* Main Educational Paragraphs */}
      <div className="space-y-4 text-sm leading-relaxed text-[#243B32] sm:text-base dark:text-[#D0E2DA]">
        {copy.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {/* Warning Signs & Practical Guidance */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="border border-[#7F1D24]/30 bg-[#7F1D24]/5 p-5 dark:border-[#C94B56]/35 dark:bg-[#7F1D24]/20">
          <div className="flex items-center gap-2 text-sm font-bold text-[#7F1D24] dark:text-[#F5B4BA]">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h3>{ui.warningSignsTitle}</h3>
          </div>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#11241D] dark:text-[#EDF4F1]">
            {copy.warningSigns.map((sign) => (
              <li key={sign} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#7F1D24] dark:bg-[#F5B4BA]" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-[#0B3B2B]/25 bg-[#EFF5F8] p-5 dark:border-[#1E4A3B] dark:bg-[#082017]">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h3>{ui.practicalTipsTitle}</h3>
          </div>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#11241D] dark:text-[#EDF4F1]">
            {copy.practicalTips.map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#0B3B2B] dark:bg-[#D4AE5C]" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Custom Shield/Prevention Infographic */}
      <TopicInfographic topic={topic} language={language} />

      {/* Watermarked Educational Briefing Player */}
      <ProtectedBriefingPlayer topic={topic} language={language} />

      {/* Registered User Feedback Section */}
      <TopicFeedbackPanel
        topicId={topic.id}
        language={language}
        activeRole={activeRole}
        feedbackItems={feedbackItems}
        onSubmitFeedback={onSubmitFeedback}
        onGoToAccessPortal={onGoToAccessPortal}
      />

      {/* Sequential Topic Navigation */}
      {onSelectTopicId && (hasPrev || hasNext) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E3ECE8] pt-5 dark:border-[#1B4234]">
          <button
            type="button"
            disabled={!hasPrev || !prevTopicId}
            onClick={() => prevTopicId && onSelectTopicId(prevTopicId)}
            className="inline-flex min-h-[42px] items-center gap-2 border border-[#C7D8D1] bg-white px-4 py-2 text-xs font-semibold text-[#0B3B2B] transition-colors hover:bg-[#EBF2F6] disabled:opacity-40 dark:border-[#245644] dark:bg-[#082017] dark:text-[#EDF4F1]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{ui.prevSlideLabel}</span>
          </button>

          <button
            type="button"
            disabled={!hasNext || !nextTopicId}
            onClick={() => nextTopicId && onSelectTopicId(nextTopicId)}
            className="inline-flex min-h-[42px] items-center gap-2 bg-[#0B3B2B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#082B1F] disabled:opacity-40 dark:bg-[#D4AE5C] dark:text-[#061A13]"
          >
            <span>{ui.nextSlideLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </article>
  );
};
