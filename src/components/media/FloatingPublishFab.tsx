import React from 'react';
import {Plus} from 'lucide-react';
import type {LanguageCode} from '../../types/domain';

interface FloatingPublishFabProps {
  language: LanguageCode;
  isVerified: boolean;
  onClick: () => void;
}

const FAB_LABELS: Record<
  LanguageCode,
  {
    publishLabel: string;
    verifyFirstLabel: string;
  }
> = {
  tg: {
    publishLabel: 'Нашри мавод ё файл (+)',
    verifyFirstLabel: 'Нашри мавод — тасдиқи шиноснома (+)',
  },
  ru: {
    publishLabel: 'Опубликовать материал или файл (+)',
    verifyFirstLabel: 'Публикация — требуется проверка паспорта (+)',
  },
  uz: {
    publishLabel: 'Material yoki fayl joylash (+)',
    verifyFirstLabel: 'Joylash — pasport tasdig‘i kerak (+)',
  },
  en: {
    publishLabel: 'Publish briefing or file (+)',
    verifyFirstLabel: 'Publish — passport verification required (+)',
  },
};

export const FloatingPublishFab: React.FC<FloatingPublishFabProps> = ({
  language,
  isVerified,
  onClick,
}) => {
  const copy = FAB_LABELS[language];
  const label = isVerified ? copy.publishLabel : copy.verifyFirstLabel;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      data-testid="floating-publish-fab"
      className="fixed right-5 bottom-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#D4AE5C] bg-[#0B3B2B] text-[#F7E6AA] shadow-[0_10px_28px_rgba(6,26,19,0.34)] transition-transform hover:scale-105 hover:bg-[#082B1F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AE5C] active:scale-95 dark:bg-[#D4AE5C] dark:border-[#0B3B2B] dark:text-[#061A13] dark:hover:bg-[#E4C275]"
    >
      <Plus className="h-7 w-7 stroke-[2.5]" aria-hidden="true" />
    </button>
  );
};
