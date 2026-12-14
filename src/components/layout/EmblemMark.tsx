import React, {useState} from 'react';

interface EmblemMarkProps {
  className?: string;
  decorative?: boolean;
  priority?: boolean;
}

const EMBLEM_SRC = `${import.meta.env.BASE_URL}assets/aistudio/1797097239253_e80ab1d5.jpg`;

export const EmblemMark: React.FC<EmblemMarkProps> = ({
  className = 'h-10 w-10',
  decorative = false,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : 'Нишони расмии платформаи ҲИМОЯ'}
        aria-hidden={decorative ? 'true' : undefined}
        className={`inline-flex items-center justify-center rounded-xl border border-[#B8903E]/50 bg-[#0B3B2B] font-editorial text-xs font-bold text-[#D4AE5C] ${className}`}
      >
        ҲИМОЯ
      </span>
    );
  }

  return (
    <img
      src={EMBLEM_SRC}
      alt={decorative ? '' : 'Нишони расмии платформаи ҲИМОЯ — Бар зидди савдои одамон'}
      aria-hidden={decorative ? 'true' : undefined}
      referrerPolicy="no-referrer"
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={`aspect-square object-contain select-none ${className}`}
    />
  );
};
