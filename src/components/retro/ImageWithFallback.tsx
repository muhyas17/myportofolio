import {useEffect, useState} from 'react';
import {PixelComputerIcon} from './PixelIcons';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  titleFallback?: string;
  className?: string;
}

export function ImageWithFallback({
  src,
  alt,
  titleFallback,
  className = '',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[var(--surface-panel)] text-[var(--text-primary)] border-2 border-[var(--border-ink)] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <PixelComputerIcon className="w-8 h-8" />
        <span className="font-pixel-display text-sm font-semibold">
          {titleFallback || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
