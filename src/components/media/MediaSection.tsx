import React, {useState} from 'react';
import {
  ArrowRight,
  Building2,
  Calendar,
  FileCheck2,
  Lock,
  MapPin,
  Share2,
  ShieldAlert,
} from 'lucide-react';
import {getLocalizedOfficialSource} from '../../data/officialSources';
import {UI_TRANSLATIONS} from '../../i18n/translations';
import type {LanguageCode} from '../../types/domain';
import type {MediaRecord} from './PublishSection';

interface MediaSectionProps {
  items: readonly MediaRecord[];
  language?: LanguageCode;
  onHashtagClick?: (tag: string) => void;
  onOpenTopic?: (topicId: number) => void;
}

const MEDIA_LABELS: Record<
  LanguageCode,
  {
    emptyMessage: string;
    dateLabel: string;
    publisherLabel: string;
    locationLabel: string;
    attachedFileLabel: string;
    protectedFileNote: string;
    sourceLabel: string;
    relatedTopicButton: string;
    dismissAlert: string;
  }
> = {
  tg: {
    emptyMessage:
      'Маводи медиавӣ мувофиқи ҷустуҷӯи шумо ёфт нашуд. Маводи тасдиқшудаи расмӣ дар ҳамин бахш нишон дода мешаванд.',
    dateLabel: 'Сана',
    publisherLabel: 'Нашркунанда',
    locationLabel: 'Минтақа',
    attachedFileLabel: 'Ҳуҷҷат / медиаи замимашуда',
    protectedFileNote: 'Нусхабардорӣ ва захира маҳдуд аст',
    sourceLabel: 'Манбаи расмӣ',
    relatedTopicButton: 'Кушодани дастури пурра',
    dismissAlert: 'Фаҳмидам',
  },
  ru: {
    emptyMessage:
      'Подтверждённые медиаматериалы по вашему запросу не найдены. Официальные бюллетени отображаются в этом разделе.',
    dateLabel: 'Дата',
    publisherLabel: 'Опубликовано',
    locationLabel: 'Регион',
    attachedFileLabel: 'Прикреплённый документ / медиа',
    protectedFileNote: 'Скачивание и копирование ограничены',
    sourceLabel: 'Официальный источник',
    relatedTopicButton: 'Открыть подробный разбор',
    dismissAlert: 'Понятно',
  },
  uz: {
    emptyMessage:
      'So‘rovingiz bo‘yicha tasdiqlangan media materiallar topilmadi. Tasdiqlangan ma’lumotlar shu yerda ko‘rinadi.',
    dateLabel: 'Sana',
    publisherLabel: 'Joylagan',
    locationLabel: 'Hudud',
    attachedFileLabel: 'Biriktirilgan fayl / media',
    protectedFileNote: 'Yuklab olish va nusxalash cheklangan',
    sourceLabel: 'Rasmiy manba',
    relatedTopicButton: 'To‘liq qo‘llanmani ochish',
    dismissAlert: 'Tushunarli',
  },
  en: {
    emptyMessage:
      'No verified media bulletins match your current search. Approved institutional materials appear in this section.',
    dateLabel: 'Date',
    publisherLabel: 'Published by',
    locationLabel: 'Region',
    attachedFileLabel: 'Attached document / media',
    protectedFileNote: 'Saving & redistribution restricted',
    sourceLabel: 'Official source',
    relatedTopicButton: 'Open full briefing',
    dismissAlert: 'Dismiss',
  },
};

export const MediaSection: React.FC<MediaSectionProps> = ({
  items,
  language = 'tg',
  onHashtagClick,
  onOpenTopic,
}) => {
  const labels = MEDIA_LABELS[language];
  const ui = UI_TRANSLATIONS[language];
  const [policyAlertId, setPolicyAlertId] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#B7CCC4] bg-[#FBFBF9] p-8 text-center text-sm text-[#4A6158] dark:border-[#245644] dark:bg-[#082017] dark:text-[#9DBCB0]">
        {labels.emptyMessage}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const localizedSource = getLocalizedOfficialSource(
          item.source,
          language
        );
        const fileName = item.fileName?.[language];
        const showAlert = policyAlertId === item.id;

        const handleKeyGuard = (event: React.KeyboardEvent<HTMLElement>) => {
          const key = event.key.toLowerCase();
          if (
            event.key === 'PrintScreen' ||
            ((event.ctrlKey || event.metaKey) &&
              (key === 's' || key === 'c' || key === 'p' || key === 'u'))
          ) {
            event.preventDefault();
            setPolicyAlertId(item.id);
          }
        };

        return (
          <article
            key={item.id}
            tabIndex={0}
            onKeyDown={handleKeyGuard}
            onContextMenu={(event) => {
              event.preventDefault();
              setPolicyAlertId(item.id);
            }}
            onCopy={(event) => {
              event.preventDefault();
              setPolicyAlertId(item.id);
            }}
            onDragStart={(event) => {
              event.preventDefault();
              setPolicyAlertId(item.id);
            }}
            className="select-none space-y-3 rounded-2xl border border-[#D4E2DC] bg-white p-5 shadow-sm transition-colors hover:border-[#0B3B2B]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B2B] dark:border-[#1B4234] dark:bg-[#0C261D] dark:hover:border-[#D4AE5C]/45"
          >
            {/* Verified Date, Authorized Institution & Region */}
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs text-[#5C736A] dark:text-[#9DBCB0]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {labels.dateLabel}:{' '}
                  <strong className="text-[#11241D] dark:text-[#EDF4F1]">
                    {item.publishedAt}
                  </strong>
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {labels.publisherLabel}:{' '}
                  <strong className="text-[#11241D] dark:text-[#EDF4F1]">
                    {item.publishedBy[language]}
                  </strong>
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {labels.locationLabel}:{' '}
                  <strong className="text-[#11241D] dark:text-[#EDF4F1]">
                    {item.location[language]}
                  </strong>
                </span>
              </span>
            </div>

            <h4 className="font-editorial text-base font-bold leading-snug text-[#0B3B2B] sm:text-lg dark:text-white">
              {item.title[language]}
            </h4>

            <p className="text-sm leading-relaxed text-[#3C5249] dark:text-[#CBE0D7]">
              {item.description[language]}
            </p>

            {/* Protected Media File Reference */}
            {fileName && (
              <div className="space-y-2 rounded-xl border border-[#DCE7E2] bg-[#F7F9FA] px-3.5 py-2.5 text-xs text-[#243B32] dark:border-[#1B4234] dark:bg-[#082017] dark:text-[#EDF4F1]">
                {item.attachmentPreviewUrl &&
                  (item.attachmentMime?.startsWith('video/') ? (
                    <div className="overflow-hidden rounded-lg border border-[#DCE7E2] bg-black dark:border-[#1B4234]">
                      <video
                        src={item.attachmentPreviewUrl}
                        controls
                        controlsList="nodownload noplaybackrate"
                        disablePictureInPicture
                        onContextMenu={(event) => {
                          event.preventDefault();
                          setPolicyAlertId(item.id);
                        }}
                        className="max-h-64 w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-lg border border-[#DCE7E2] bg-white dark:border-[#1B4234] dark:bg-[#061A13]">
                      <img
                        src={item.attachmentPreviewUrl}
                        alt={item.title[language]}
                        draggable={false}
                        className="pointer-events-none max-h-56 w-full object-contain select-none"
                      />
                    </div>
                  ))}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2">
                    <Lock
                      className="h-3.5 w-3.5 shrink-0 text-[#9A742B] dark:text-[#D4AE5C]"
                      aria-hidden="true"
                    />
                    <span>
                      {labels.attachedFileLabel}: <strong>{fileName}</strong>
                      {typeof item.attachmentSize === 'number' &&
                        item.attachmentSize > 0 && (
                          <span className="ml-1.5 text-[#5C736A] dark:text-[#9DBCB0]">
                            ({Math.max(1, Math.round(item.attachmentSize / 1024))} KB)
                          </span>
                        )}
                    </span>
                  </span>
                  <span className="text-[11px] font-medium text-[#5C736A] dark:text-[#9DBCB0]">
                    {labels.protectedFileNote}
                  </span>
                </div>
              </div>
            )}

            {/* Clickable Hashtags */}
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {item.hashtags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onHashtagClick?.(tag)}
                  className="rounded-full border border-[#0B3B2B]/15 bg-[#EFF6F3] px-2.5 py-0.5 text-xs font-semibold text-[#0B3B2B] transition-colors hover:border-[#0B3B2B] hover:bg-[#0B3B2B] hover:text-white dark:border-[#245644] dark:bg-[#103227] dark:text-[#D4AE5C] dark:hover:bg-[#D4AE5C] dark:hover:text-[#061A13]"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Official Source & Protected Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E3ECE8] pt-3 text-xs dark:border-[#1B4234]">
              <div className="flex items-start gap-1.5 text-[#3C5249] dark:text-[#B5CBC2]">
                <FileCheck2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B3B2B] dark:text-[#D4AE5C]"
                  aria-hidden="true"
                />
                <span>
                  {labels.sourceLabel}:{' '}
                  <strong className="text-[#0B3B2B] dark:text-[#EDF4F1]">
                    {localizedSource}
                  </strong>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {item.relatedTopicId && onOpenTopic && (
                  <button
                    type="button"
                    onClick={() => onOpenTopic(item.relatedTopicId!)}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[#0B3B2B] px-3.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#082B1F] dark:bg-[#D4AE5C] dark:text-[#061A13]"
                  >
                    <span>{labels.relatedTopicButton}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setPolicyAlertId((prev) =>
                      prev === item.id ? null : item.id
                    )
                  }
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#C7D8D1] bg-[#F7F9FA] px-3 py-1 text-xs font-medium text-[#5C736A] transition-colors hover:border-[#8C161D]/45 hover:text-[#8C161D] dark:border-[#245644] dark:bg-[#082017] dark:text-[#9DBCB0]"
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ui.shareBlockedLabel}</span>
                </button>
              </div>
            </div>

            {showAlert && (
              <div
                role="alert"
                className="flex items-start justify-between gap-3 rounded-xl border border-[#8C161D]/30 bg-[#8C161D]/10 px-3.5 py-2.5 text-xs leading-relaxed text-[#8C161D] dark:border-[#C94B56]/40 dark:bg-[#7F1D24]/25 dark:text-[#F5B4BA]"
              >
                <div className="flex items-start gap-2">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-medium">
                    {ui.protectionRuleTriggered}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPolicyAlertId(null)}
                  className="shrink-0 font-semibold underline"
                >
                  {labels.dismissAlert}
                </button>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
};
