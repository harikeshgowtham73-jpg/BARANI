import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ProductItem } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onRequestQuote: (productTitle: string) => void;
}

export function ProductModal({ product, onClose, onRequestQuote }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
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
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-matte-black/80 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-ivory-card border border-royal-gold rounded-md max-w-2xl w-full overflow-hidden max-h-[90vh] flex flex-col">
        <div className="relative h-52 sm:h-64 w-full bg-matte-black shrink-0">
          <ResilientImage
            src={product.image}
            alt={product.alt}
            fallbackLabel={product.title}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-matte-black/60 via-transparent to-transparent"
            aria-hidden="true"
          />
          <button
            type="button"
            aria-label="Close product details"
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded bg-ivory-card/95 border border-border-ivory flex items-center justify-center text-ink-dark hover:border-royal-gold transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md overflow-y-auto">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-wider text-peacock-green-dark font-semibold">
              {product.tag}
            </span>
            <h3 id="product-modal-title" className="font-headline text-headline-lg-mobile sm:text-headline-lg text-ink-dark">
              {product.title}
            </h3>
          </div>

          <p className="font-body text-body-md text-ink-muted text-pretty">
            {product.description}
          </p>

          <div className="bg-ivory-white border border-border-ivory rounded p-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-wider text-deep-brown block mb-1.5 font-semibold">
              Specifications
            </span>
            <p className="font-mono text-label-sm text-ink-dark leading-relaxed">
              {product.specs}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded border border-border-ivory font-label text-label-lg text-ink-muted hover:text-ink-dark hover:border-deep-brown transition-colors duration-150 cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onRequestQuote(product.title)}
              className="inline-flex items-center gap-gutter-sm bg-royal-gold text-matte-black px-gutter-lg py-2.5 rounded font-label text-label-lg font-semibold hover:bg-royal-gold-bright transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-brown"
            >
              <span>Request Quote for This Door</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
