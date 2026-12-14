import React from 'react';
import {Globe, ShieldCheck, Smartphone} from 'lucide-react';
import {SECURITY_TRANSLATIONS} from '../../i18n/securityTranslations';
import type {LanguageCode} from '../../types/domain';

interface PlatformSecurityNoticeProps {
  language: LanguageCode;
}

export const PlatformSecurityNotice: React.FC<PlatformSecurityNoticeProps> = ({
  language,
}) => {
  const sec = SECURITY_TRANSLATIONS[language];

  return (
    <section className="rounded-2xl border border-[#D4E2DC] bg-white p-6 shadow-sm dark:border-[#1B4234] dark:bg-[#0C261D]">
      <div className="flex items-center gap-2.5 text-sm font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
        <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
        <h2 className="font-editorial text-lg font-bold text-[#0B3B2B] dark:text-white">
          {sec.platformArchitectureTitle}
        </h2>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#DCE7E2] bg-[#F7F9FA] p-4 dark:border-[#1B4234] dark:bg-[#082017]">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0B3B2B] dark:text-[#D4AE5C]">
            <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h3>{sec.webSafeguardsTitle}</h3>
          </div>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
            {sec.webSafeguardsItems.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B3B2B] dark:bg-[#D4AE5C]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#B8903E]/40 bg-[#FBFBF9] p-4 dark:border-[#D4AE5C]/35 dark:bg-[#082017]">
          <div className="flex items-center gap-2 text-xs font-bold text-[#8F6A23] dark:text-[#D4AE5C]">
            <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h3>{sec.androidNativeTitle}</h3>
          </div>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
            {sec.androidNativeItems.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8903E] dark:bg-[#D4AE5C]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
