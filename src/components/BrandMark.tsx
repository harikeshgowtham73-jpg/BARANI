import { useState } from 'react';
import { BRAND_IMAGES, STUDIO_INFO } from '../data/catalog';

interface BrandMarkProps {
  className?: string;
  imgClassName?: string;
  alt?: string;
}

export function BrandMark({
  className = 'w-12 h-12 rounded border border-royal-gold/70 overflow-hidden bg-matte-black shrink-0',
  imgClassName = 'w-full h-full object-cover',
  alt = `${STUDIO_INFO.brandName} Gold Om Emblem`,
}: BrandMarkProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={className}>
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full flex items-center justify-center bg-gradient-to-br from-matte-black to-deep-brown-dark text-royal-gold-bright font-display font-semibold text-xl tracking-wide"
        >
          ஓம்
        </div>
      ) : (
        <img
          src={BRAND_IMAGES.logo}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      )}
    </div>
  );
}
