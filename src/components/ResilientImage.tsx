import { useState } from 'react';
import { DoorOpen } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Architectural door preview'}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-matte-black via-deep-brown-dark to-matte-surface text-royal-gold-bright/80 p-6 text-center ${className}`}
      >
        <DoorOpen className="w-10 h-10 stroke-[1.5] text-royal-gold/80" aria-hidden="true" />
        {(fallbackLabel || alt) && (
          <span className="font-headline text-sm tracking-wide text-ink-light-muted max-w-[200px]">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
