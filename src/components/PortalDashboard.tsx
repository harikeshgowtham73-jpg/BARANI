import { ArrowLeft, LogOut, MessageCircle, Plus, Trash2 } from 'lucide-react';
import {
  STUDIO_INFO,
  type EnquiryRecord,
  type PortalSession,
} from '../data/catalog';
import { BrandMark } from './BrandMark';

interface PortalDashboardProps {
  session: PortalSession;
  enquiries: EnquiryRecord[];
  onBackToWebsite: () => void;
  onNewEnquiry: () => void;
  onDeleteEnquiry: (id: string) => void;
  onSignOut: () => void;
}

export function PortalDashboard({
  session,
  enquiries,
  onBackToWebsite,
  onNewEnquiry,
  onDeleteEnquiry,
  onSignOut,
}: PortalDashboardProps) {
  const roleLabel = session.role === 'dealer' ? 'Dealer & Architect' : 'Client';

  return (
    <div className="min-h-screen flex flex-col bg-ivory-white text-ink-dark">
      <header className="bg-matte-black text-ink-light border-b border-royal-gold/40">
        <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={onBackToWebsite}
            className="inline-flex items-center gap-3 shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold rounded"
          >
            <BrandMark className="w-10 h-10 rounded border border-royal-gold/70 overflow-hidden bg-matte-black shrink-0" />
            <span className="font-headline text-title-lg tracking-wide text-royal-gold-bright whitespace-nowrap">
              {STUDIO_INFO.brandName}
            </span>
          </button>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onBackToWebsite}
              className="hidden sm:inline-flex items-center gap-2 font-label text-label-lg text-ink-light-muted hover:text-royal-gold-bright transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Website</span>
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-2 px-4 py-2 rounded border border-royal-gold/50 text-royal-gold-bright hover:bg-royal-gold hover:text-matte-black font-label text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-5 md:px-8 lg:px-12 py-section-md flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b border-border-ivory pb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-widest text-peacock-green-dark font-semibold">
              {roleLabel} Portal
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-display-md text-ink-dark">
              Your Door Enquiries &amp; Quotes
            </h1>
            <p className="font-body text-body-md text-ink-muted">
              Signed in as <span className="text-ink-dark font-medium">{session.identifier}</span>
              {' · '}
              {session.authMethod === 'whatsapp-otp' ? 'WhatsApp OTP' : 'Portal Account'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <a
              href={STUDIO_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-peacock-green-dark text-ivory-white px-5 py-2.5 rounded font-label text-label-lg hover:bg-peacock-green transition-colors duration-150 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Studio</span>
            </a>
            <button
              type="button"
              onClick={onNewEnquiry}
              className="inline-flex items-center gap-2 bg-royal-gold text-matte-black px-5 py-2.5 rounded font-label text-label-lg font-semibold hover:bg-royal-gold-bright transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>New Door Quote</span>
            </button>
          </div>
        </div>

        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-headline text-headline-md text-ink-dark">
              Saved Quote Requests ({enquiries.length})
            </h2>
            <span className="font-label text-label-sm text-ink-muted">
              Stored on this device
            </span>
          </div>

          {enquiries.length === 0 ? (
            <div className="bg-ivory-card border border-border-ivory rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <p className="font-headline text-headline-md text-ink-dark">
                No door quote requests yet
              </p>
              <p className="font-body text-body-md text-ink-muted max-w-md">
                Submit a custom door enquiry from the showroom website and it will appear here for quick reference alongside your contact details.
              </p>
              <button
                type="button"
                onClick={onNewEnquiry}
                className="inline-flex items-center gap-2 bg-deep-brown text-ivory-white px-6 py-2.5 rounded font-label text-label-lg hover:bg-matte-black transition-colors duration-150 cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Request a Custom Door Quote</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {enquiries.map((enquiry) => (
                <article
                  key={enquiry.id}
                  className="bg-ivory-card border border-border-ivory rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-title text-title-md text-ink-dark">
                          {enquiry.name}
                        </h3>
                        <p className="font-label text-label-sm text-ink-muted tabular-nums">
                          {new Date(enquiry.submittedAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                          {' · '}
                          {enquiry.phone}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteEnquiry(enquiry.id)}
                        aria-label={`Remove enquiry from ${enquiry.name}`}
                        className="p-2 rounded text-ink-muted hover:text-deep-brown hover:bg-ivory-muted transition-colors duration-150 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="font-body text-body-md text-ink-muted pt-2 border-t border-border-ivory whitespace-pre-wrap">
                      {enquiry.message}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-label-sm font-label">
                    <span className="text-ink-muted truncate">{enquiry.email}</span>
                    <span className="text-peacock-green-dark font-semibold whitespace-nowrap">
                      Submitted
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
