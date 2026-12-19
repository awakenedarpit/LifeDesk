import React from 'react';

interface BrandLogoProps {
  variant?: 'full' | 'mark';
  className?: string;
  alt?: string;
}

const LifeDeskMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`flex-shrink-0 ${className}`}
    aria-hidden="true"
  >
    <rect width="36" height="36" rx="10" className="fill-primary" />
    <path
      d="M11 11.5C11 10.6716 11.6716 10 12.5 10H23.5C24.3284 10 25 10.6716 25 11.5V22.5C25 23.3284 24.3284 24 23.5 24H12.5C11.6716 24 11 23.3284 11 22.5V11.5Z"
      className="stroke-on-primary"
      strokeWidth="2.1"
    />
    <path
      d="M14.5 17L17.1 19.6L21.7 14.5"
      className="stroke-on-primary"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.5 27H23.5"
      className="stroke-on-primary"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeOpacity="0.85"
    />
  </svg>
);

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'full',
  className = 'h-8 w-auto',
  alt = 'LifeDesk',
}) => {
  if (variant === 'mark') {
    return (
      <span className="inline-flex items-center justify-center flex-shrink-0" role="img" aria-label={alt}>
        <LifeDeskMark className={className} />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none flex-shrink-0 ${className}`}
      role="img"
      aria-label={alt}
    >
      <LifeDeskMark className="h-full w-auto aspect-square max-h-9 min-h-[26px]" />
      <span className="font-[family-name:var(--font-display)] text-[1.1875rem] leading-none font-bold tracking-[-0.025em] text-on-surface whitespace-nowrap">
        Life<span className="text-primary-ink">Desk</span>
      </span>
    </span>
  );
};
