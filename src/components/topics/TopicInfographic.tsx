import React from 'react';
import {getLocalizedOfficialSource} from '../../data/officialSources';
import {UI_TRANSLATIONS} from '../../i18n/translations';
import type {EducationalTopic, LanguageCode, TopicInfographicTheme} from '../../types/domain';

interface TopicInfographicProps {
  topic: EducationalTopic;
  language: LanguageCode;
}

const THEME_SVG_ARTWORK: Record<TopicInfographicTheme, React.ReactNode> = {
  shield: (
    <g>
      <path
        d="M110 22 L176 46 V98 C176 144 146 176 110 192 C74 176 44 144 44 98 V46 Z"
        fill="#0B3B2B"
        stroke="#B8903E"
        strokeWidth="3.5"
      />
      <path
        d="M110 38 L160 56 V96 C160 133 136 158 110 172 C84 158 60 133 60 96 V56 Z"
        fill="none"
        stroke="#D4AE5C"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <path
        d="M88 104 L104 120 L136 82"
        fill="none"
        stroke="#D4AE5C"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="110" cy="54" r="6" fill="#D4AE5C" />
    </g>
  ),
  digital: (
    <g>
      <rect
        x="48"
        y="30"
        width="124"
        height="152"
        rx="10"
        fill="#0B3B2B"
        stroke="#B8903E"
        strokeWidth="3.5"
      />
      <rect
        x="62"
        y="46"
        width="96"
        height="104"
        rx="4"
        fill="#114A37"
        stroke="#D4AE5C"
        strokeWidth="1.5"
      />
      <rect
        x="90"
        y="84"
        width="40"
        height="34"
        rx="4"
        fill="#D4AE5C"
      />
      <path
        d="M98 84 V72 C98 64 122 64 122 72 V84"
        fill="none"
        stroke="#F7F8F4"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="110" cy="101" r="4" fill="#0B3B2B" />
      <circle cx="110" cy="166" r="5" fill="#D4AE5C" />
    </g>
  ),
  contract: (
    <g>
      <rect
        x="52"
        y="26"
        width="116"
        height="158"
        rx="6"
        fill="#FFFFFF"
        stroke="#0B3B2B"
        strokeWidth="3.5"
      />
      <rect
        x="68"
        y="46"
        width="84"
        height="10"
        rx="2"
        fill="#0B3B2B"
      />
      <rect x="68" y="68" width="84" height="6" rx="2" fill="#9DBCB0" />
      <rect x="68" y="84" width="68" height="6" rx="2" fill="#9DBCB0" />
      <rect x="68" y="100" width="76" height="6" rx="2" fill="#9DBCB0" />
      <circle
        cx="134"
        cy="146"
        r="20"
        fill="#0B3B2B"
        stroke="#B8903E"
        strokeWidth="3"
      />
      <path
        d="M125 146 L132 153 L144 139"
        fill="none"
        stroke="#D4AE5C"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="68"
        y1="154"
        x2="104"
        y2="154"
        stroke="#B8903E"
        strokeWidth="3"
      />
    </g>
  ),
  migration: (
    <g>
      <circle
        cx="110"
        cy="104"
        r="72"
        fill="#0B3B2B"
        stroke="#B8903E"
        strokeWidth="3.5"
      />
      <ellipse
        cx="110"
        cy="104"
        rx="34"
        ry="72"
        fill="none"
        stroke="#D4AE5C"
        strokeWidth="1.75"
      />
      <line
        x1="38"
        y1="104"
        x2="182"
        y2="104"
        stroke="#D4AE5C"
        strokeWidth="1.75"
      />
      <line
        x1="50"
        y1="68"
        x2="170"
        y2="68"
        stroke="#D4AE5C"
        strokeWidth="1.25"
        strokeDasharray="4 4"
      />
      <line
        x1="50"
        y1="140"
        x2="170"
        y2="140"
        stroke="#D4AE5C"
        strokeWidth="1.25"
        strokeDasharray="4 4"
      />
      <polygon points="110,44 122,104 110,94 98,104" fill="#D4AE5C" />
      <polygon points="110,164 122,104 110,114 98,104" fill="#F7F8F4" />
    </g>
  ),
  justice: (
    <g>
      <line
        x1="110"
        y1="34"
        x2="110"
        y2="168"
        stroke="#0B3B2B"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect x="74" y="168" width="72" height="12" rx="3" fill="#B8903E" />
      <line
        x1="52"
        y1="64"
        x2="168"
        y2="64"
        stroke="#B8903E"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="110" cy="40" r="9" fill="#D4AE5C" stroke="#0B3B2B" strokeWidth="2.5" />
      <path d="M54 64 L36 116 H72 Z" fill="none" stroke="#0B3B2B" strokeWidth="2.5" />
      <path d="M32 116 C32 132 76 132 76 116 Z" fill="#0B3B2B" />
      <path d="M166 64 L148 116 H184 Z" fill="none" stroke="#0B3B2B" strokeWidth="2.5" />
      <path d="M144 116 C144 132 188 132 188 116 Z" fill="#0B3B2B" />
    </g>
  ),
  shelter: (
    <g>
      <path
        d="M36 96 L110 34 L184 96"
        fill="none"
        stroke="#B8903E"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M52 94 V172 H168 V94 L110 46 Z"
        fill="#0B3B2B"
        stroke="#0B3B2B"
        strokeWidth="3"
      />
      <path
        d="M110 80 L140 92 V120 C140 142 126 156 110 162 C94 156 80 142 80 120 V92 Z"
        fill="#FFFFFF"
        stroke="#D4AE5C"
        strokeWidth="2.5"
      />
      <path
        d="M98 118 L107 127 L124 108"
        fill="none"
        stroke="#0B3B2B"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  ),
  family: (
    <g>
      <path
        d="M38 116 C38 66 70 36 110 36 C150 36 182 66 182 116"
        fill="none"
        stroke="#B8903E"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="80" cy="96" r="14" fill="#0B3B2B" />
      <path d="M58 156 C58 124 102 124 102 156 Z" fill="#0B3B2B" />
      <circle cx="140" cy="96" r="14" fill="#0B3B2B" />
      <path d="M118 156 C118 124 162 124 162 156 Z" fill="#0B3B2B" />
      <circle cx="110" cy="112" r="11" fill="#B8903E" />
      <path d="M92 162 C92 136 128 136 128 162 Z" fill="#B8903E" />
      <line x1="46" y1="170" x2="174" y2="170" stroke="#0B3B2B" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),
};

export const TopicInfographic: React.FC<TopicInfographicProps> = ({
  topic,
  language,
}) => {
  const ui = UI_TRANSLATIONS[language];
  const copy = topic.translations[language];
  const formattedIndex = String(topic.id).padStart(2, '0');

  return (
    <div
      className="select-none border border-[#B8903E]/45 bg-[#FBFBF9] p-5 dark:border-[#D4AE5C]/35 dark:bg-[#082017]"
      onContextMenu={(event) => event.preventDefault()}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE7E2] pb-3 dark:border-[#1B4234]">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#9A742B] uppercase dark:text-[#D4AE5C]">
            {ui.infographicTitle}
          </p>
          <p className="mt-0.5 text-xs text-[#3C5249] dark:text-[#B5CBC2]">
            {topic.categoryLabel[language]}
          </p>
        </div>
        <span className="tabular-nums border border-[#D4E2DC] bg-white px-2.5 py-1 text-xs font-semibold text-[#0B3B2B] dark:border-[#245644] dark:bg-[#0C261D] dark:text-[#D4AE5C]">
          #{formattedIndex} · {topic.publishedDate}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
        <div className="flex items-center justify-center border border-[#DCE7E2] bg-[#EFF5F8] p-4 sm:col-span-5 dark:border-[#1B4234] dark:bg-[#0C261D]">
          <svg
            viewBox="0 0 220 210"
            className="h-44 w-44"
            role="img"
            aria-label={`${ui.infographicTitle}: ${copy.title}`}
          >
            <rect
              x="8"
              y="8"
              width="204"
              height="194"
              rx="12"
              fill="#F7F8F4"
              stroke="#D4E2DC"
              strokeWidth="2"
            />
            {THEME_SVG_ARTWORK[topic.infographicTheme]}
          </svg>
        </div>

        <div className="space-y-3 sm:col-span-7">
          <p className="font-editorial text-base font-bold text-[#0B3B2B] dark:text-white">
            {copy.title}
          </p>
          <ol className="space-y-2">
            {copy.practicalTips.slice(0, 3).map((tip, idx) => (
              <li
                key={tip}
                className="flex items-start gap-2.5 border border-[#E3ECE8] bg-white p-2.5 text-xs leading-relaxed text-[#11241D] dark:border-[#1B4234] dark:bg-[#0C261D] dark:text-[#EDF4F1]"
              >
                <span className="tabular-nums flex h-5 w-5 shrink-0 items-center justify-center bg-[#0B3B2B] text-[11px] font-bold text-white dark:bg-[#D4AE5C] dark:text-[#061A13]">
                  {idx + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ol>
          <p className="text-[11px] leading-relaxed text-[#5C736A] dark:text-[#9DBCB0]">
            {ui.officialSourceLabel}: {getLocalizedOfficialSource(topic.officialSource, language)}
          </p>
        </div>
      </div>
    </div>
  );
};
