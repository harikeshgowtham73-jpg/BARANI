import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, STUDIO_INFO } from '../data/catalog';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  onOpenLogin: () => void;
  isSignedIn: boolean;
}

export function Header({
  activeSection,
  onNavigateSection,
  onOpenLogin,
  isSignedIn,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const id = href.replace('#', '');
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-matte-black text-ink-light border-b border-royal-gold/40">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="inline-flex items-center gap-3 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold rounded"
        >
          <BrandMark className="w-11 h-11 rounded border border-royal-gold/70 overflow-hidden bg-matte-black shrink-0" />
          <div className="flex flex-col">
            <span className="font-headline text-title-lg tracking-wide text-royal-gold-bright leading-tight whitespace-nowrap">
              {STUDIO_INFO.brandName}
            </span>
            <span className="font-label text-[11px] leading-4 text-ink-light-muted tracking-widest uppercase whitespace-nowrap hidden sm:block">
              {STUDIO_INFO.headerSubtitle}
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`font-label text-label-lg py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-royal-gold-bright border-b-2 border-royal-gold'
                    : 'text-ink-light-muted hover:text-royal-gold-bright'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenLogin}
            className="hidden sm:inline-flex items-center justify-center px-3 py-2 font-label text-label-lg text-ink-light-muted hover:text-royal-gold-bright transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold rounded"
          >
            {isSignedIn ? 'Portal' : 'Sign In'}
          </button>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm bg-royal-gold text-matte-black px-5 py-2.5 rounded font-label text-label-lg font-semibold transition-colors duration-150 hover:bg-royal-gold-bright whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold"
          >
            Get a Quote
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-royal-gold/50 bg-matte-surface text-royal-gold-bright transition-colors duration-150 hover:border-royal-gold cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-royal-gold/30 bg-matte-surface px-5 py-gutter-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-sm">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`font-label text-label-lg py-2.5 border-b border-royal-gold/20 transition-colors duration-150 ${
                    isActive
                      ? 'text-royal-gold-bright'
                      : 'text-ink-light-muted hover:text-royal-gold-bright'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="text-left font-label text-label-lg text-peacock-tint hover:text-royal-gold-bright py-2.5 border-b border-royal-gold/20 transition-colors duration-150 cursor-pointer"
            >
              {isSignedIn ? 'Open Client Portal' : 'Client & Dealer Sign In'}
            </button>

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="mt-gutter-sm inline-flex items-center justify-center bg-royal-gold text-matte-black px-gutter-lg py-3 rounded font-label text-label-lg font-semibold hover:bg-royal-gold-bright transition-colors duration-150"
            >
              Get a Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
