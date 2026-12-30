import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface GalleryLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
  onEnquire: (designTitle: string) => void;
}

export function GalleryLightbox({ item, onClose, onEnquire }: GalleryLightboxProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-matte-black/85 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-ivory-card border border-royal-gold rounded-md max-w-3xl w-full overflow-hidden max-h-[92vh] flex flex-col">
        <div className="relative bg-matte-black shrink-0">
          <ResilientImage
            src={item.image}
            alt={item.alt}
            fallbackLabel={item.title}
            className="w-full max-h-[60vh] object-cover"
          />
          <button
            type="button"
            aria-label="Close gallery preview"
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded bg-matte-black/85 border border-royal-gold/60 flex items-center justify-center text-royal-gold-bright hover:bg-matte-black transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md bg-ivory-card">
          <div className="flex flex-col gap-1">
            <span
              className={`font-label text-label-sm uppercase tracking-wider font-semibold ${
                item.categoryColor === 'gold' ? 'text-royal-gold-deep' : 'text-peacock-green-dark'
              }`}
            >
              {item.categoryLabel}
            </span>
            <h3 id="gallery-lightbox-title" className="font-headline text-headline-md text-ink-dark">
              {item.title}
            </h3>
            <p className="font-body text-body-md text-ink-muted max-w-xl">
              {item.details}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onEnquire(item.title)}
            className="inline-flex items-center justify-center gap-gutter-sm bg-royal-gold text-matte-black px-5 py-2.5 rounded font-label text-label-lg font-semibold hover:bg-royal-gold-bright transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Request Quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
