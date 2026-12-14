import React, {useEffect, useState} from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Download,
  Lock,
  Pause,
  Play,
  Share2,
  ShieldAlert,
} from 'lucide-react';
import {getLocalizedBriefingWatermark} from '../../data/officialSources';
import {UI_TRANSLATIONS} from '../../i18n/translations';
import type {EducationalTopic, LanguageCode} from '../../types/domain';

interface ProtectedBriefingPlayerProps {
  topic: EducationalTopic;
  language: LanguageCode;
}

export const ProtectedBriefingPlayer: React.FC<
  ProtectedBriefingPlayerProps
> = ({topic, language}) => {
  const ui = UI_TRANSLATIONS[language];
  const copy = topic.translations[language];
  const watermark = getLocalizedBriefingWatermark(language);

  const [isPlaying, setIsPlaying] = useState(false);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [policyWarning, setPolicyWarning] = useState<string | null>(null);

  const totalChapters = copy.videoChapters.length;

  useEffect(() => {
    setIsPlaying(false);
    setChapterIndex(0);
    setProgress(0);
    setPolicyWarning(null);
  }, [topic.id, language]);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + 4 >= 100) {
          setChapterIndex((current) => {
            if (current + 1 < totalChapters) {
              return current + 1;
            }
            setIsPlaying(false);
            return current;
          });
          return 0;
        }
        return prev + 4;
      });
    }, 220);

    return () => window.clearInterval(timer);
  }, [isPlaying, totalChapters]);

  const triggerRuleAlert = () => {
    setPolicyWarning(ui.protectionRuleTriggered);
  };

  const handleKeyGuard = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const key = event.key.toLowerCase();
    if (
      event.key === 'PrintScreen' ||
      ((event.ctrlKey || event.metaKey) &&
        (key === 's' || key === 'c' || key === 'p' || key === 'u'))
    ) {
      event.preventDefault();
      triggerRuleAlert();
    }
  };

  const activeChapterTitle =
    copy.videoChapters[chapterIndex] ?? copy.videoChapters[0] ?? copy.title;
  const activeNarrative =
    copy.paragraphs[chapterIndex % copy.paragraphs.length] ?? copy.summary;
  const activeGuidance =
    copy.practicalTips[chapterIndex % copy.practicalTips.length] ??
    copy.warningSigns[0] ??
    '';

  return (
    <section
      aria-label={ui.videoPlayerTitle}
      tabIndex={0}
      onKeyDown={handleKeyGuard}
      onContextMenu={(event) => {
        event.preventDefault();
        triggerRuleAlert();
      }}
      onCopy={(event) => {
        event.preventDefault();
        triggerRuleAlert();
      }}
      onDragStart={(event) => {
        event.preventDefault();
        triggerRuleAlert();
      }}
      className="select-none border border-[#0B3B2B]/30 bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B2B] dark:border-[#1E4A3B] dark:bg-[#0C261D]"
    >
      {/* Top Protection Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE7E2] bg-[#0B3B2B] px-4 py-3 text-white dark:border-[#1B4234]">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-[#D4AE5C]" aria-hidden="true" />
          <span className="text-xs font-semibold tracking-wide">
            {ui.videoPlayerTitle}
          </span>
        </div>
        <span className="tabular-nums text-xs text-[#D4AE5C]">
          {copy.videoDuration} · {chapterIndex + 1} / {totalChapters}
        </span>
      </div>

      {/* Watermarked Visual Briefing Canvas */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#07281D] via-[#0B3B2B] to-[#114A37] p-5 text-white sm:p-8">
        {/* Permanent Localized Institutional Watermark Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.09]"
        >
          <div className="-rotate-12 text-center select-none">
            <p className="font-editorial text-2xl font-bold tracking-[0.22em] uppercase sm:text-4xl">
              {watermark.title}
            </p>
            <p className="mt-2 text-xs font-semibold tracking-[0.3em] uppercase sm:text-sm">
              {watermark.lawRef} · {topic.publishedDate} · #{String(topic.id).padStart(2, '0')}
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-2xl">
          <p className="tabular-nums text-xs font-semibold tracking-wider text-[#D4AE5C] uppercase">
            {activeChapterTitle}
          </p>
          <h4 className="font-editorial mt-2 text-lg font-bold text-white sm:text-xl">
            {copy.title}
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-[#E4F0EB]">
            {activeNarrative}
          </p>
          {activeGuidance && (
            <div className="mt-4 border border-[#D4AE5C]/40 bg-[#061A13]/65 p-3 text-xs leading-relaxed text-[#F3E5C2]">
              {activeGuidance}
            </div>
          )}
        </div>

        {/* Chapter & Playback Progress Bar */}
        <div className="relative z-10 mt-6">
          <div
            className="h-2 w-full overflow-hidden bg-[#17513D]"
            role="progressbar"
            aria-valuenow={Math.round(
              ((chapterIndex * 100 + progress) / (totalChapters * 100)) * 100
            )}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full bg-[#D4AE5C] transition-all duration-200"
              style={{
                width: `${
                  ((chapterIndex + progress / 100) / Math.max(totalChapters, 1)) *
                  100
                }%`,
              }}
            />
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {copy.videoChapters.map((chapTitle, idx) => (
              <button
                key={chapTitle}
                type="button"
                onClick={() => {
                  setChapterIndex(idx);
                  setProgress(0);
                }}
                className={`border px-2.5 py-1 text-left text-xs transition-colors ${
                  idx === chapterIndex
                    ? 'border-[#D4AE5C] bg-[#D4AE5C] font-semibold text-[#061A13]'
                    : 'border-[#25604B] bg-[#093224] text-[#D0E2DA] hover:border-[#D4AE5C]/60'
                }`}
              >
                <span className="tabular-nums mr-1.5">0{idx + 1}.</span>
                <span>{chapTitle}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Controls & Explicit Restricted Download / Share Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE7E2] bg-[#F7F9FA] px-4 py-3 dark:border-[#1B4234] dark:bg-[#082017]">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#0B3B2B] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ui.pauseLabel}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ui.playLabel}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setChapterIndex((prev) => Math.max(0, prev - 1));
              setProgress(0);
            }}
            disabled={chapterIndex === 0}
            aria-label={ui.prevSlideLabel}
            className="inline-flex min-h-[38px] items-center gap-1 border border-[#C7D8D1] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0B3B2B] disabled:opacity-45 dark:border-[#245644] dark:bg-[#0C261D] dark:text-[#EDF4F1]"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{ui.prevSlideLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setChapterIndex((prev) => Math.min(totalChapters - 1, prev + 1));
              setProgress(0);
            }}
            disabled={chapterIndex >= totalChapters - 1}
            aria-label={ui.nextSlideLabel}
            className="inline-flex min-h-[38px] items-center gap-1 border border-[#C7D8D1] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0B3B2B] disabled:opacity-45 dark:border-[#245644] dark:bg-[#0C261D] dark:text-[#EDF4F1]"
          >
            <span className="hidden sm:inline">{ui.nextSlideLabel}</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={triggerRuleAlert}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#C7D8D1] bg-[#EBF2F6] px-3 py-1.5 text-xs font-medium text-[#5C736A] transition-colors hover:border-[#7F1D24]/40 hover:text-[#7F1D24] dark:border-[#245644] dark:bg-[#0C261D] dark:text-[#9DBCB0]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.downloadBlockedLabel}</span>
          </button>

          <button
            type="button"
            onClick={triggerRuleAlert}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#C7D8D1] bg-[#EBF2F6] px-3 py-1.5 text-xs font-medium text-[#5C736A] transition-colors hover:border-[#7F1D24]/40 hover:text-[#7F1D24] dark:border-[#245644] dark:bg-[#0C261D] dark:text-[#9DBCB0]"
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.shareBlockedLabel}</span>
          </button>
        </div>
      </div>

      {/* Explicit Policy Violation Warning or Standing Protection Rule */}
      {policyWarning ? (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 border-t border-[#7F1D24]/30 bg-[#7F1D24]/10 px-4 py-3 text-xs leading-relaxed text-[#7F1D24] dark:border-[#C94B56]/40 dark:bg-[#7F1D24]/30 dark:text-[#F5B4BA]"
        >
          <div className="flex items-start gap-2">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p className="font-semibold">{policyWarning}</p>
          </div>
          <button
            type="button"
            onClick={() => setPolicyWarning(null)}
            className="shrink-0 underline"
          >
            OK
          </button>
        </div>
      ) : (
        <div className="flex items-start gap-2 border-t border-[#DCE7E2] bg-[#FBFBF9] px-4 py-2.5 text-[11px] leading-relaxed text-[#3C5249] dark:border-[#1B4234] dark:bg-[#061A13] dark:text-[#B5CBC2]">
          <AlertTriangle
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A742B] dark:text-[#D4AE5C]"
            aria-hidden="true"
          />
          <p>{ui.protectionRuleDefault}</p>
        </div>
      )}
    </section>
  );
};
