import React from 'react';
import {Search, X} from 'lucide-react';

export interface SearchBarProps {
  query: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  clearLabel?: string;
  sticky?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  query,
  onChange,
  placeholder = 'Ҷустуҷӯи мавзӯъ, қонун, минтақа ё #тег...',
  ariaLabel = 'Ҷустуҷӯ',
  clearLabel = 'Тоза кардан',
  sticky = false,
}) => {
  const inputBlock = (
    <div className="relative flex w-full items-center">
      <Search
        className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#5C736A] dark:text-[#9DBCB0]"
        aria-hidden="true"
      />
      <input
        type="search"
        value={query}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="min-h-[44px] w-full rounded-xl border border-[#C7D8D1] bg-[#F7F9FA] py-2.5 pr-10 pl-10 text-sm text-[#11241D] placeholder:text-[#5C736A] focus:border-[#0B3B2B] focus:bg-white focus:outline-none [&::-webkit-search-cancel-button]:hidden dark:border-[#245644] dark:bg-[#082017] dark:text-white dark:placeholder:text-[#84A396] dark:focus:border-[#D4AE5C]"
      />
      {query && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={clearLabel}
          className="absolute right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#5C736A] transition-colors hover:bg-[#E3ECE8] hover:text-[#0B3B2B] dark:text-[#9DBCB0] dark:hover:bg-[#174837] dark:hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );

  if (!sticky) {
    return inputBlock;
  }

  return (
    <div className="sticky top-[66px] z-30 border-b border-[#0B3B2B]/15 bg-white/95 px-4 py-3 shadow-sm backdrop-blur dark:border-[#245644] dark:bg-[#0C261D]/95">
      <div className="mx-auto max-w-4xl">{inputBlock}</div>
    </div>
  );
};
