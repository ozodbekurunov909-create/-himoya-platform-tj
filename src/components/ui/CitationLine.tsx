import React from 'react';
import type {OfficialCitation} from '../../types/domain';

interface CitationLineProps {
  citation: OfficialCitation;
}

export const CitationLine: React.FC<CitationLineProps> = ({citation}) => {
  return (
    <p className="text-xs leading-relaxed text-[#3C5249] dark:text-[#B5CBC2]">
      <span className="font-semibold text-[#0B3B2B] dark:text-[#E2EFE9]">
        {citation.sourceName}
      </span>
      <span aria-hidden="true" className="mx-1.5 text-[#B8903E]">
        {' · '}
      </span>
      <span>{citation.documentTitle}</span>
      <span aria-hidden="true" className="mx-1.5 text-[#B8903E]">
        {' · '}
      </span>
      <span className="tabular-nums">{citation.effectiveDate}</span>
    </p>
  );
};
