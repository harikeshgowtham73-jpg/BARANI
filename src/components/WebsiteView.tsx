import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Eye,
  Factory,
  Flag,
  Hammer,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import {
  BRAND_IMAGES,
  CRAFTSMANSHIP_HIGHLIGHTS,
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  PRODUCTS,
  SERVICES,
  STUDIO_INFO,
  type EnquiryRecord,
  type GalleryCategory,
  type GalleryItem,
  type ProductItem,
  type ServiceItem,
} from '../data/catalog';
import { BrandMark } from './BrandMark';
import { Footer } from './Footer';
import { GalleryLightbox } from './GalleryLightbox';
import { Header } from './Header';
import { ProductModal } from './ProductModal';
import { ResilientImage } from './ResilientImage';

interface WebsiteViewProps {
  onOpenLogin: () => void;
  isSignedIn: boolean;
  onSubmitEnquiry: (entry: Omit<EnquiryRecord, 'id' | 'submittedAt'>) => void;
  initialScrollTarget?: string | null;
  onClearScrollTarget?: () => void;
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'w-5 h-5 stroke-[1.75]';
  switch (icon) {
    case 'architecture':
      return <Compass className={cls} aria-hidden="true" />;
    case 'manufacturing':
      return <Factory className={cls} aria-hidden="true" />;
    case 'carpenter':
      return <Hammer className={cls} aria-hidden="true" />;
    case 'customize':
      return <SlidersHorizontal className={cls} aria-hidden="true" />;
    case 'repair':
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

export function WebsiteView({
  onOpenLogin,
  isSignedIn,
  onSubmitEnquiry,
  initialScrollTarget,
  onClearScrollTarget,
}: WebsiteViewProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (!initialScrollTarget) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(initialScrollTarget);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(initialScrollTarget);
      }
      onClearScrollTarget?.();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [initialScrollTarget, onClearScrollTarget]);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'products', 'services', 'gallery', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredGallery =
    galleryFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.categories.includes(galleryFilter));

  const standardProducts = PRODUCTS.slice(0, 6);
  const featuredProduct = PRODUCTS[6];

  const handlePrefillQuote = (title: string) => {
    setMessage(`Interested in: ${title}`);
    setFormSubmitted(false);
    setFormError(null);
    setSelectedProduct(null);
    setSelectedGalleryItem(null);
    window.setTimeout(() => {
      scrollToSection('contact');
    }, 50);
  };

  const handleEnquirySubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, phone number, email address, and door requirement.');
      setFormSubmitted(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please enter a valid email address so our specialist can reply with a quote.');
      setFormSubmitted(false);
      return;
    }

    onSubmitEnquiry({
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      message: trimmedMessage,
    });

    setFormError(null);
    setFormSubmitted(true);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory-white text-ink-dark">
      <Header
        activeSection={activeSection}
        onNavigateSection={scrollToSection}
        onOpenLogin={onOpenLogin}
        isSignedIn={isSignedIn}
      />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section id="home" className="relative bg-matte-black text-ink-light overflow-hidden">
          <div className="relative min-h-[600px] lg:min-h-[680px] flex items-center">
            <ResilientImage
              src={BRAND_IMAGES.heroEntrance}
              alt="Luxury solid wooden entrance door with royal gold hardware"
              fallbackLabel="Grand Solid Timber Entrance"
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-matte-black via-matte-black/85 to-deep-brown/35"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-8 lg:px-12 py-section-md lg:py-section-lg">
              <div className="max-w-2xl flex flex-col gap-gutter-lg">
                <div className="inline-flex items-center gap-gutter-sm">
                  <span className="w-8 h-px bg-royal-gold" aria-hidden="true" />
                  <span className="font-label text-label-sm uppercase tracking-widest text-royal-gold-bright">
                    {STUDIO_INFO.tagline}
                  </span>
                </div>

                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-ivory-white text-balance">
                  WELCOME TO {STUDIO_INFO.brandName}
                </h1>

                <p className="font-body text-body-lg text-ink-light-muted max-w-xl text-pretty">
                  Crafting heritage-inspired teakwood entrances, sacred pooja room doors, and contemporary architectural door systems tailored for discerning homes and commercial spaces.
                </p>

                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                  <a
                    href="#products"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('products');
                    }}
                    className="inline-flex items-center justify-center gap-gutter-sm bg-royal-gold text-matte-black px-gutter-xl py-3.5 rounded font-label text-label-lg font-semibold transition-colors duration-150 hover:bg-royal-gold-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold"
                  >
                    <span>Explore Our Designs</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('contact');
                    }}
                    className="inline-flex items-center justify-center gap-gutter-sm bg-peacock-green-dark text-ivory-white border border-peacock-tint/40 px-gutter-xl py-3.5 rounded font-label text-label-lg transition-colors duration-150 hover:bg-peacock-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold"
                  >
                    <span>Get a Quote</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-royal-gold/30 bg-deep-brown-dark">
            <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-gutter-lg grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
              {CRAFTSMANSHIP_HIGHLIGHTS.map((item) => (
                <div key={item.value} className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-md text-royal-gold-bright tabular-nums">
                    {item.value}
                  </span>
                  <span className="font-body text-body-md text-ink-light-muted">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. ABOUT US SECTION */}
        <section id="about" className="bg-ivory-white py-section-md lg:py-section-lg border-b border-border-ivory">
          <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 relative">
              <div className="rounded-md overflow-hidden border border-border-ivory bg-ivory-muted">
                <ResilientImage
                  src={BRAND_IMAGES.aboutCraftsmanship}
                  alt="Master woodworker finishing a custom timber door in the OHM DOORS & DESIGNERS atelier"
                  fallbackLabel="Atelier Craftsmanship"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>

              <div className="mt-gutter-md bg-matte-black text-ink-light rounded-md p-gutter-md border border-royal-gold/40 flex items-center gap-gutter-md">
                <BrandMark className="w-12 h-12 rounded border border-royal-gold/60 overflow-hidden bg-matte-black shrink-0" />
                <div className="flex flex-col">
                  <span className="font-title text-title-md text-royal-gold-bright">
                    Traditional &amp; Modern Design Approach
                  </span>
                  <span className="font-body text-body-md text-ink-light-muted">
                    Uniting sacred South Indian timber artistry with contemporary architectural engineering.
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase tracking-widest text-peacock-green-dark font-semibold">
                  About Us
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-ink-dark text-balance">
                  Where Sacred Tradition Meets Modern Architecture
                </h2>
                <p className="font-body text-body-md text-ink-muted text-pretty">
                  <strong className="text-deep-brown">{STUDIO_INFO.brandName}</strong> is a premier door design, manufacturing, sales, and customization studio. From intricate temple-inspired carvings to sleek minimalist pivot entrances, every door is crafted to bring auspicious warmth, security, and enduring elegance to your space.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="bg-ivory-card border border-border-ivory rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                  <Eye className="w-5 h-5 text-peacock-green-dark stroke-[1.75]" aria-hidden="true" />
                  <h3 className="font-title text-title-md text-deep-brown">Our Vision</h3>
                  <p className="font-body text-body-md text-ink-muted text-pretty">
                    To be the most trusted architectural door brand, celebrated for uniting timeless cultural artistry with modern structural precision.
                  </p>
                </div>

                <div className="bg-ivory-card border border-border-ivory rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                  <Flag className="w-5 h-5 text-royal-gold-deep stroke-[1.75]" aria-hidden="true" />
                  <h3 className="font-title text-title-md text-deep-brown">Our Mission</h3>
                  <p className="font-body text-body-md text-ink-muted text-pretty">
                    To deliver custom-built doors crafted from ethically sourced hardwoods, backed by transparent pricing and white-glove installation.
                  </p>
                </div>
              </div>

              <div className="bg-ivory-card border border-peacock-green/40 rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-ink-dark">
                  Quality, Craftsmanship &amp; Customer Satisfaction
                </h3>
                <p className="font-body text-body-md text-ink-muted text-pretty">
                  Each door passes moisture-equilibrium seasoning, termite-resistant treatment, and multi-point hardware calibration—ensuring effortless operation and lasting beauty for generations of homeowners.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. OUR PRODUCTS SECTION */}
        <section id="products" className="bg-ivory-muted/50 py-section-md lg:py-section-lg border-b border-border-ivory">
          <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-gutter-xl">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
              <div className="max-w-2xl flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase tracking-widest text-peacock-green-dark font-semibold">
                  Our Products
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-ink-dark text-balance">
                  Curated Door Collections for Every Space
                </h2>
                <p className="font-body text-body-md text-ink-muted text-pretty">
                  Explore seven signature door categories—from hand-carved traditional teak and sacred pooja room doors to modern glass and sliding systems.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {standardProducts.map((product) => {
                const isPooja = product.accent === 'peacock';
                return (
                  <article
                    key={product.id}
                    className={`bg-ivory-card border rounded-md overflow-hidden flex flex-col h-full transition-colors duration-150 ${
                      isPooja
                        ? 'border-royal-gold/70 hover:border-peacock-green'
                        : 'border-border-ivory hover:border-royal-gold'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-ivory-muted">
                      <ResilientImage
                        src={product.image}
                        alt={product.alt}
                        fallbackLabel={product.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                    <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                      <div className="flex flex-col gap-gutter-xs">
                        <span
                          className={`font-label text-label-sm uppercase tracking-wider font-semibold ${
                            isPooja ? 'text-royal-gold-deep' : 'text-peacock-green-dark'
                          }`}
                        >
                          {product.tag}
                        </span>
                        <h3 className="font-headline text-headline-md text-ink-dark">
                          {product.title}
                        </h3>
                        <p className="font-body text-body-md text-ink-muted text-pretty">
                          {product.summary}
                        </p>
                      </div>

                      <div className="pt-gutter-sm border-t border-border-ivory flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className={`inline-flex items-center gap-gutter-xs text-ivory-white px-4 py-2 rounded font-label text-label-lg transition-colors duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold ${
                            isPooja
                              ? 'bg-peacock-green-dark hover:bg-peacock-green'
                              : 'bg-deep-brown hover:bg-matte-black'
                          }`}
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* 7. Customized Doors Featured Wide Card */}
              <article className="md:col-span-2 lg:col-span-3 bg-matte-black text-ink-light border border-royal-gold/50 rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto overflow-hidden bg-matte-surface">
                  <ResilientImage
                    src={featuredProduct.image}
                    alt={featuredProduct.alt}
                    fallbackLabel={featuredProduct.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="lg:col-span-7 p-gutter-lg lg:p-gutter-xl flex flex-col justify-center gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase tracking-widest text-royal-gold-bright">
                      {featuredProduct.tag}
                    </span>
                    <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ivory-white">
                      {featuredProduct.title}
                    </h3>
                    <p className="font-body text-body-md text-ink-light-muted max-w-xl text-pretty">
                      {featuredProduct.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(featuredProduct)}
                      className="inline-flex items-center gap-gutter-sm bg-royal-gold text-matte-black px-gutter-lg py-2.5 rounded font-label text-label-lg font-semibold transition-colors duration-150 hover:bg-royal-gold-bright cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handlePrefillQuote(featuredProduct.title)}
                      className="font-label text-label-lg text-peacock-tint hover:text-royal-gold-bright transition-colors duration-150 cursor-pointer"
                    >
                      Share Custom Dimensions →
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 4. OUR SERVICES SECTION */}
        <section id="services" className="bg-matte-black text-ink-light py-section-md lg:py-section-lg border-b border-royal-gold/30">
          <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md lg:sticky lg:top-28">
              <span className="font-label text-label-sm uppercase tracking-widest text-peacock-tint">
                Our Services
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-ivory-white text-balance">
                Complete Door Solutions Under One Roof
              </h2>
              <p className="font-body text-body-md text-ink-light-muted max-w-prose text-pretty">
                From initial site measurement and 3D carving previews to precision fitting and lifetime maintenance, our in-house specialists handle every detail.
              </p>
              <div className="pt-gutter-sm">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handlePrefillQuote('Free Site Measurement & Consultation');
                  }}
                  className="inline-flex items-center justify-center gap-gutter-sm bg-royal-gold text-matte-black px-gutter-lg py-3 rounded font-label text-label-lg font-semibold transition-colors duration-150 hover:bg-royal-gold-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold"
                >
                  <span>Book Free Site Visit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col divide-y divide-royal-gold/25 border-y border-royal-gold/25">
              {SERVICES.map((service) => (
                <div key={service.id} className="py-gutter-lg flex items-start gap-gutter-lg">
                  <div className="w-12 h-12 rounded bg-deep-brown border border-royal-gold/50 flex items-center justify-center shrink-0 text-royal-gold-bright">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-headline-md text-ivory-white">
                      {service.title}
                    </h3>
                    <p className="font-body text-body-md text-ink-light-muted text-pretty">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. DESIGN GALLERY SECTION */}
        <section id="gallery" className="bg-ivory-white py-section-md lg:py-section-lg border-b border-border-ivory">
          <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-gutter-xl">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
              <div className="max-w-xl flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase tracking-widest text-peacock-green-dark font-semibold">
                  Design Gallery
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-ink-dark text-balance">
                  Signature Commissions &amp; Installations
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label="Filter gallery by category">
                {GALLERY_FILTERS.map((filter) => {
                  const isActive = galleryFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setGalleryFilter(filter.id)}
                      className={`px-4 py-2 rounded font-label text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold ${
                        isActive
                          ? 'bg-matte-black text-royal-gold-bright'
                          : 'bg-ivory-muted text-ink-dark hover:bg-deep-brown hover:text-ivory-white'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
              {filteredGallery.map((item) => (
                <figure
                  key={item.id}
                  className={`${
                    galleryFilter === 'all' ? item.spanClass : 'md:col-span-6 lg:col-span-4'
                  } group overflow-hidden rounded-md border border-border-ivory bg-ivory-card`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedGalleryItem(item)}
                    className="w-full text-left block cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-royal-gold"
                    aria-label={`View ${item.title}`}
                  >
                    <div className={`w-full ${galleryFilter === 'all' ? item.heightClass : 'h-72'} overflow-hidden bg-ivory-muted`}>
                      <ResilientImage
                        src={item.image}
                        alt={item.alt}
                        fallbackLabel={item.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="p-gutter-md border-t border-border-ivory flex items-center justify-between gap-gutter-sm">
                      <span className="font-title text-title-md text-ink-dark truncate">
                        {item.title}
                      </span>
                      <span
                        className={`font-label text-label-sm font-semibold whitespace-nowrap shrink-0 ${
                          item.categoryColor === 'gold'
                            ? 'text-royal-gold-deep'
                            : 'text-peacock-green-dark'
                        }`}
                      >
                        {item.categoryLabel}
                      </span>
                    </figcaption>
                  </button>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CONTACT & ENQUIRY SECTION */}
        <section id="contact" className="bg-ivory-muted/60 py-section-md lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase tracking-widest text-peacock-green-dark font-semibold">
                  Contact Us
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-ink-dark text-balance">
                  Request a Custom Door Quote
                </h2>
                <p className="font-body text-body-md text-ink-muted text-pretty">
                  Share your doorway measurements, preferred wood species, or design inspiration. Our team responds within one business day.
                </p>
              </div>

              <div className="bg-ivory-card border border-border-ivory rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-start gap-gutter-md">
                  <MapPin className="w-5 h-5 text-peacock-green-dark shrink-0 mt-0.5 stroke-[1.75]" aria-hidden="true" />
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-ink-dark">
                      Showroom &amp; Manufacturing Atelier
                    </span>
                    <span className="font-body text-body-md text-ink-muted">
                      {STUDIO_INFO.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-md">
                  <Phone className="w-5 h-5 text-peacock-green-dark shrink-0 mt-0.5 stroke-[1.75]" aria-hidden="true" />
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-ink-dark">
                      Direct Consultation — {STUDIO_INFO.owner} (Owner)
                    </span>
                    <span className="font-body text-body-md text-ink-muted tabular-nums">
                      {STUDIO_INFO.phoneDisplay} • {STUDIO_INFO.hours}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-md">
                  <Mail className="w-5 h-5 text-peacock-green-dark shrink-0 mt-0.5 stroke-[1.75]" aria-hidden="true" />
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-title text-title-md text-ink-dark">
                      Email &amp; Project Drawings
                    </span>
                    <span className="font-body text-body-md text-ink-muted break-all sm:break-normal">
                      {STUDIO_INFO.email}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={STUDIO_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm bg-peacock-green-dark text-ivory-white px-gutter-lg py-3.5 rounded font-label text-label-lg transition-colors duration-150 hover:bg-peacock-green w-full sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold"
              >
                <MessageCircle className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            <div className="lg:col-span-7 bg-ivory-card border border-border-ivory rounded-md p-gutter-lg md:p-gutter-xl">
              <form onSubmit={handleEnquirySubmit} className="flex flex-col gap-gutter-lg" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-lg text-ink-dark">Full name</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Karthik Sundaram"
                      className="w-full rounded border border-border-ivory bg-ivory-card px-gutter-md py-3 font-body text-body-md text-ink-dark placeholder:text-ink-muted/70 focus:border-royal-gold focus:ring-1 focus:ring-royal-gold focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-lg text-ink-dark">Phone number</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98400 00000"
                      className="w-full rounded border border-border-ivory bg-ivory-card px-gutter-md py-3 font-body text-body-md text-ink-dark placeholder:text-ink-muted/70 focus:border-royal-gold focus:ring-1 focus:ring-royal-gold focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-ink-dark">Email address</span>
                  <div className="relative flex items-center">
                    <Mail className="w-4 h-4 text-ink-muted absolute left-3.5 pointer-events-none" aria-hidden="true" />
                    <input
                      type="email"
                      name="email"
                      required
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded border border-border-ivory bg-ivory-card pl-10 pr-gutter-md py-3 font-body text-body-md text-ink-dark placeholder:text-ink-muted/70 focus:border-royal-gold focus:ring-1 focus:ring-royal-gold focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-ink-dark">Door requirement &amp; message</span>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Specify door category (e.g. Pooja Room Door, Main Entrance), dimensions, or preferred wood finish..."
                    className="w-full rounded border border-border-ivory bg-ivory-card px-gutter-md py-3 font-body text-body-md text-ink-dark placeholder:text-ink-muted/70 focus:border-royal-gold focus:ring-1 focus:ring-royal-gold focus:outline-none resize-y"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-sm bg-royal-gold text-matte-black px-gutter-xl py-3.5 rounded font-label text-label-lg font-semibold transition-colors duration-150 hover:bg-royal-gold-bright cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-brown"
                  >
                    <span>Get a Quote</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <span className="font-label text-label-sm text-ink-muted">
                    Includes complimentary site measurement
                  </span>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="rounded border border-deep-brown bg-ivory-muted p-gutter-md text-deep-brown font-body text-body-md"
                  >
                    {formError}
                  </div>
                )}

                {formSubmitted && (
                  <div
                    role="status"
                    className="rounded border border-peacock-green bg-ivory-white p-gutter-md text-ink-dark font-body text-body-md flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <span>
                      Thank you for contacting {STUDIO_INFO.brandName}. Our specialist will reach out within one business day.
                    </span>
                    <button
                      type="button"
                      onClick={onOpenLogin}
                      className="font-label text-label-sm font-semibold text-peacock-green-dark hover:text-deep-brown underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View in Portal →
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer onNavigateSection={scrollToSection} onOpenLogin={onOpenLogin} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={handlePrefillQuote}
      />

      <GalleryLightbox
        item={selectedGalleryItem}
        onClose={() => setSelectedGalleryItem(null)}
        onEnquire={handlePrefillQuote}
      />
    </div>
  );
}
