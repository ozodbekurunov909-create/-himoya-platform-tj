import React from 'react';

export const WinterHorizon: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="h-14 w-full sm:h-20"
      >
        <path
          d="M0 92L180 62L360 84L560 44L760 78L980 38L1180 72L1340 50L1440 66V120H0V92Z"
          className="fill-[#E7F0F5] dark:fill-[#0B2A1F]"
        />
        <path
          d="M0 104L240 82L470 98L720 68L960 94L1210 74L1440 90V120H0V104Z"
          className="fill-[#F7F8F4] dark:fill-[#061A13]"
        />
        <path
          d="M560 44L760 78L980 38"
          stroke="#B8903E"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
};
