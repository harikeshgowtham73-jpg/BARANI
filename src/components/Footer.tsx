import { NAV_LINKS, SERVICES, STUDIO_INFO } from '../data/catalog';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenLogin: () => void;
}

export function Footer({ onNavigateSection, onOpenLogin }: FooterProps) {
  const handleAnchor = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    onNavigateSection(sectionId);
  };

  return (
    <footer className="bg-matte-black text-ink-light border-t border-royal-gold/40">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-section-sm lg:py-section-md grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-4 flex flex-col gap-gutter-md">
          <a
            href="#home"
            onClick={(e) => handleAnchor(e, 'home')}
            className="inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold rounded w-fit"
          >
            <BrandMark className="w-11 h-11 rounded border border-royal-gold/60 overflow-hidden bg-matte-black shrink-0" />
            <span className="font-headline text-title-lg tracking-wide text-royal-gold-bright">
              {STUDIO_INFO.brandName}
            </span>
          </a>

          <p className="font-body text-body-md text-ink-light-muted max-w-xs text-pretty">
            {STUDIO_INFO.tagline} Custom architectural doors, pooja room doors, and precision joinery.
          </p>

          <div className="flex items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#contact"
              onClick={(e) => handleAnchor(e, 'contact')}
              aria-label="Instagram"
              className="w-10 h-10 rounded border border-royal-gold/40 flex items-center justify-center text-ink-light-muted hover:border-royal-gold hover:text-royal-gold-bright transition-colors duration-150"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleAnchor(e, 'contact')}
              aria-label="Facebook"
              className="w-10 h-10 rounded border border-royal-gold/40 flex items-center justify-center text-ink-light-muted hover:border-royal-gold hover:text-royal-gold-bright transition-colors duration-150"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleAnchor(e, 'contact')}
              aria-label="YouTube"
              className="w-10 h-10 rounded border border-royal-gold/40 flex items-center justify-center text-ink-light-muted hover:border-royal-gold hover:text-royal-gold-bright transition-colors duration-150"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
              </svg>
            </a>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-royal-gold-bright">Quick Links</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-ink-light-muted">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleAnchor(e, link.href.replace('#', ''))}
                  className="hover:text-ivory-white transition-colors duration-150"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={onOpenLogin}
                className="hover:text-royal-gold-bright transition-colors duration-150 cursor-pointer"
              >
                Client Portal
              </button>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-royal-gold-bright">Our Services</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-ink-light-muted">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a
                  href="#services"
                  onClick={(e) => handleAnchor(e, 'services')}
                  className="hover:text-ivory-white transition-colors duration-150"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-royal-gold-bright">Contact</h3>
          <div className="flex flex-col gap-gutter-xs font-body text-body-md text-ink-light-muted">
            <p className="text-ivory-white">{STUDIO_INFO.owner} (Owner)</p>
            <p>{STUDIO_INFO.shortAddress}</p>
            <p className="tabular-nums">{STUDIO_INFO.phoneDisplay}</p>
            <p className="break-all sm:break-normal">{STUDIO_INFO.email}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-royal-gold/20">
        <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-label text-label-sm text-ink-light-muted">
          <span>© 2026 {STUDIO_INFO.brandName}. All rights reserved.</span>
          <span>{STUDIO_INFO.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
