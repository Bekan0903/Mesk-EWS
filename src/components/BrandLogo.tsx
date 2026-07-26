import React from 'react';

type BrandLogoVariant = 'mark' | 'nav' | 'hero' | 'footer';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  className?: string;
  priority?: boolean;
}

const MARK = '/mesk-mark.png?v=6';

/** One mark + one wordmark — never two logo images side by side. */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'nav',
  className = '',
  priority = false,
}) => {
  const mark = (sizeClass: string, style?: React.CSSProperties) => (
    <img
      src={MARK}
      alt=""
      aria-hidden
      className={`select-none object-contain ${sizeClass}`}
      style={style}
      draggable={false}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  );

  if (variant === 'mark') {
    return (
      <span className={`inline-flex ${className}`.trim()} aria-label="MESK AI">
        {mark('h-12 w-12')}
      </span>
    );
  }

  if (variant === 'hero') {
    return (
      <div className={`flex flex-col items-start ${className}`.trim()}>
        {/* Soft light behind mark hides cutout fringe on dark photos */}
        <div className="relative mb-2">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-44 sm:w-44"
            style={{
              background:
                'radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.35) 45%, transparent 70%)',
            }}
          />
          <div className="relative">{mark('relative h-24 w-auto sm:h-28 md:h-32')}</div>
        </div>

        <p className="font-display text-sm font-semibold tracking-[0.28em] text-white/80 uppercase sm:text-base">
          መስክ
        </p>
        <h1 className="mt-1 font-display text-6xl font-extrabold tracking-tight text-white sm:text-7xl md:text-8xl lg:text-9xl">
          MESK
          <span
            className="ml-2 sm:ml-3"
            style={{
              background: 'linear-gradient(115deg, #38bdf8 10%, #4ade80 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            AI
          </span>
        </h1>
        <p className="mt-3 max-w-md text-sm font-medium tracking-wide text-white/70 sm:text-base">
          Cultivating Intelligence · Driving Innovation
        </p>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`flex items-center gap-3 ${className}`.trim()} aria-label="MESK AI">
        {mark('h-9 w-9')}
        <p className="font-display text-lg font-bold tracking-tight text-ink">
          MESK <span className="text-field">AI</span>
        </p>
      </div>
    );
  }

  // nav — single lockup
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`.trim()} aria-label="MESK AI">
      {mark('h-9 w-9 shrink-0 sm:h-10 sm:w-10')}
      <span className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
        MESK <span className="text-field">AI</span>
      </span>
    </span>
  );
};
