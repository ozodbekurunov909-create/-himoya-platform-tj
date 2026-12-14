import React from 'react';
import {ChevronRight, Home} from 'lucide-react';
import {UI_TRANSLATIONS} from '../../i18n/translations';
import type {LanguageCode, RouteId} from '../../types/domain';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
  current?: boolean;
}

interface BreadcrumbsProps {
  language: LanguageCode;
  items: readonly BreadcrumbItem[];
  onNavigateHome: (route: RouteId) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  language,
  items,
  onNavigateHome,
}) => {
  const ui = UI_TRANSLATIONS[language];

  return (
    <nav
      aria-label={ui.breadcrumbs.ariaLabel}
      className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#3C5249] dark:text-[#B5CBC2]"
    >
      <button
        type="button"
        onClick={() => onNavigateHome('home')}
        className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2 py-1 text-[#0B3B2B] transition-colors hover:bg-[#E3EFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B2B] dark:text-[#D4AE5C] dark:hover:bg-[#11372A]"
      >
        <Home className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{ui.breadcrumbs.home}</span>
      </button>

      {items.map((item) => (
        <React.Fragment key={item.label}>
          <ChevronRight
            className="h-3.5 w-3.5 shrink-0 text-[#9A742B] dark:text-[#D4AE5C]"
            aria-hidden="true"
          />
          {item.onClick && !item.current ? (
            <button
              type="button"
              onClick={item.onClick}
              className="min-h-[32px] rounded-md px-2 py-1 text-[#0B3B2B] transition-colors hover:bg-[#E3EFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B2B] dark:text-[#EDF4F1] dark:hover:bg-[#11372A]"
            >
              {item.label}
            </button>
          ) : (
            <span
              aria-current={item.current ? 'page' : undefined}
              className="max-w-[260px] truncate rounded-md px-2 py-1 font-semibold text-[#11241D] sm:max-w-[420px] dark:text-white"
            >
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
