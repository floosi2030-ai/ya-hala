import { useState } from 'react';
import { MoroccanArchOutline } from './MoroccanMotif';
import { DishEmblem, type DishEmblemId } from './DishEmblem';

interface PhotoFrameProps {
  src: string | null;
  alt: string;
  label: string;
  pendingLabel: string;
  expectedPath?: string;
  emblem?: DishEmblemId;
  tone?: 'terracotta' | 'olive' | 'espresso' | 'sand';
  aspectClass?: string;
  lazy?: boolean;
  attribution?: string;
  compact?: boolean;
  thumbnail?: boolean;
  className?: string;
}

const TONE_STYLES: Record<
  NonNullable<PhotoFrameProps['tone']>,
  {
    bg: string;
    arch: string;
    text: string;
    muted: string;
    pattern: string;
  }
> = {
  terracotta: {
    bg: 'bg-[#A85130]',
    arch: 'text-[#F6F0E6]/26',
    text: 'text-[#F6F0E6]',
    muted: 'text-[#F6F0E6]/78',
    pattern: 'zellige-subtle',
  },
  olive: {
    bg: 'bg-[#535E3A]',
    arch: 'text-[#F6F0E6]/24',
    text: 'text-[#F6F0E6]',
    muted: 'text-[#F6F0E6]/78',
    pattern: 'zellige-subtle',
  },
  espresso: {
    bg: 'bg-[#2A1E19]',
    arch: 'text-[#E2D4C0]/26',
    text: 'text-[#F6F0E6]',
    muted: 'text-[#E2D4C0]/78',
    pattern: 'zellige-subtle',
  },
  sand: {
    bg: 'bg-[#E2D4C0]',
    arch: 'text-[#2A1E19]/18',
    text: 'text-[#2A1E19]',
    muted: 'text-[#5A473C]',
    pattern: 'zellige-hairline',
  },
};

export function PhotoFrame({
  src,
  alt,
  label,
  pendingLabel,
  emblem,
  tone = 'sand',
  aspectClass = 'aspect-[4/3]',
  lazy = true,
  compact = false,
  thumbnail = false,
  className = '',
}: PhotoFrameProps) {
  const [hasError, setHasError] = useState(false);
  const style = TONE_STYLES[tone];

  if (src && !hasError) {
    return (
      <div
        className={`relative overflow-hidden rounded-md bg-[#E2D4C0] ${aspectClass} ${className}`}
      >
        <img
          src={src}
          alt={alt}
          loading={lazy ? 'lazy' : 'eager'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (thumbnail) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-md ${style.bg} ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className={`absolute inset-0 ${style.pattern} opacity-75`} />
        <div className={`relative z-10 ${style.text}`}>
          {emblem && <DishEmblem id={emblem} className="h-9 w-9" />}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-md ${style.bg} ${aspectClass} ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className={`absolute inset-0 ${style.pattern} opacity-75`} />
      <MoroccanArchOutline
        className={`pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[84%] w-auto ${style.arch}`}
      />
      <div
        className={`relative z-10 flex h-full w-full flex-col items-center justify-center text-center ${
          compact ? 'px-5 py-6' : 'px-8 py-10'
        }`}
      >
        {emblem && (
          <div className={`mb-3 ${style.text} opacity-90`}>
            <DishEmblem
              id={emblem}
              className={compact ? 'h-10 w-10' : 'h-14 w-14'}
            />
          </div>
        )}
        <p
          className={`font-serif-display ${
            compact ? 'text-xl leading-snug' : 'text-2xl sm:text-3xl leading-tight'
          } font-medium ${style.text} max-w-[18ch]`}
        >
          {label}
        </p>
        {pendingLabel && (
          <p className={`mt-2 text-[11px] tracking-[0.04em] ${style.muted}`}>
            {pendingLabel}
          </p>
        )}
      </div>
    </div>
  );
}
