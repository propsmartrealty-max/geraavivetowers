import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  X,
  Download,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Check,
  ArrowUpRight,
  Building2,
  ShieldCheck,
  Phone,
  CheckCircle2,
  ChevronDown,
  Waves,
  Clock,
  MessageCircle,
  Mail,
  Loader2,
} from 'lucide-react';
import {
  SITE_CONTENT,
  NAV_LINKS,
  OVERVIEW_HIGHLIGHTS,
  CONFIGURATION_ROWS,
  AMENITIES,
  LOCATION_DISTANCES,
  RERA_NUMBER,
  RERA_URL,
  PROJECT_ADDRESS,
  ABOUT_COPY,
  LEGAL_DISCLAIMER,
} from './data/aviveData';
import {
  AviveCrestLogo,
  ReraQrCode,
  AmenityIcon,
} from './components/AviveBrandMarks';
import { WaterRippleCanvas } from './components/WaterRippleCanvas';
import { MasterLayoutSection } from './components/MasterLayoutSection';
import { InteractiveFloorPlans } from './components/InteractiveFloorPlans';
import { GallerySection } from './components/GallerySection';
import { GeraPuneEcosystem } from './components/GeraPuneEcosystem';
import { AviveKharadiGuide } from './components/AviveKharadiGuide';
import { FaqSection } from './components/FaqSection';
import { EnquiryModal } from './components/EnquiryModal';
import { AnimatedCounter } from './components/AnimatedCounter';
import {
  submitLeadToEmail,
  buildWhatsAppUrl,
  LeadSubmitResult,
} from './utils/leadSubmit';
import {
  useScrollProgress,
  useScrollReveal,
  useActiveSection,
} from './hooks/useScrollReveal';

const AMENITY_FILTERS = [
  'All',
  'Mindfulness & Recovery',
  'Aquatics & Fitness',
  'Sports',
  'Leisure & Nature',
] as const;

type AmenityFilter = (typeof AMENITY_FILTERS)[number];

const mapCategoryToFilter = (cat: string): AmenityFilter => {
  if (cat === 'Mindfulness' || cat === 'Recovery') return 'Mindfulness & Recovery';
  if (cat === 'Aquatics' || cat === 'Fitness' || cat === 'Nourishment')
    return 'Aquatics & Fitness';
  if (cat === 'Sports') return 'Sports';
  return 'Leisure & Nature';
};

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('Enquire Form');
  const [locationOpen, setLocationOpen] = useState(true);
  const [selectedLandmark, setSelectedLandmark] = useState(LOCATION_DISTANCES[0]);
  const [amenityFilter, setAmenityFilter] = useState<AmenityFilter>('All');

  const [overviewForm, setOverviewForm] = useState({ name: '', email: '', phone: '', honeypot: '' });
  const [overviewSubmitting, setOverviewSubmitting] = useState(false);
  const [overviewResult, setOverviewResult] = useState<LeadSubmitResult | null>(null);

  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', honeypot: '' });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactResult, setContactResult] = useState<LeadSubmitResult | null>(null);

  const amenityScrollRef = useRef<HTMLDivElement | null>(null);
  const scrollProgress = useScrollProgress();
  const activeSection = useActiveSection(NAV_LINKS.map((l) => l.id));

  const overviewReveal = useScrollReveal<HTMLElement>();
  const configReveal = useScrollReveal<HTMLElement>();
  const amenitiesReveal = useScrollReveal<HTMLElement>();
  const locationReveal = useScrollReveal<HTMLElement>();
  const aboutReveal = useScrollReveal<HTMLElement>();
  const contactReveal = useScrollReveal<HTMLElement>();

  const openModal = (title: string) => {
    setModalTitle(title);
    setModalOpen(true);
  };

  const filteredAmenities =
    amenityFilter === 'All'
      ? AMENITIES
      : AMENITIES.filter((a) => mapCategoryToFilter(a.category) === amenityFilter);

  const amenityPairs = Array.from(
    { length: Math.ceil(filteredAmenities.length / 2) },
    (_, idx) => filteredAmenities.slice(idx * 2, idx * 2 + 2)
  );

  const scrollAmenities = (direction: 'prev' | 'next') => {
    const el = amenityScrollRef.current;
    if (!el) return;
    const step = Math.max(280, el.clientWidth * 0.65);
    el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' });
  };

  const handleOverviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (overviewSubmitting) return;
    setOverviewSubmitting(true);
    try {
      const res = await submitLeadToEmail({
        name: overviewForm.name,
        email: overviewForm.email,
        phone: overviewForm.phone,
        context: 'Overview Priority Access',
        honeypot: overviewForm.honeypot,
      });
      setOverviewResult(res);
    } finally {
      setOverviewSubmitting(false);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (contactSubmitting) return;
    setContactSubmitting(true);
    try {
      const res = await submitLeadToEmail({
        name: contactForm.name,
        email: contactForm.email,
        phone: contactForm.phone,
        context: 'Contact Us Section Enquiry',
        honeypot: contactForm.honeypot,
      });
      setContactResult(res);
    } finally {
      setContactSubmitting(false);
    }
  };

  const navigateToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    path: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const match = NAV_LINKS.find(
      (link) => link.href === window.location.pathname
    );
    if (match) {
      window.setTimeout(() => {
        document.getElementById(match.id)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f9f4] text-[#082f42]">
      {/* Scroll-Linked Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#458ea9] via-[#7ac4dc] to-[#a5d8ea] transition-[width] duration-75"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* =========================================================
          1. TOP STICKY NAVIGATION BAR (#navbar)
      ========================================================= */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/92 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="/"
            onClick={(e) => navigateToSection(e, 'top', '/')}
            className="shrink-0"
            aria-label="Gera's Avive Towers Home"
          >
            <AviveCrestLogo light />
          </a>

          {/* Center Official Tagline */}
          <div className="hidden flex-col items-center text-center xl:flex">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#7ac4dc] uppercase">
              {SITE_CONTENT.brand.tagline}
            </span>
            <span className="text-[10px] tracking-[0.22em] text-white/60 uppercase">
              {SITE_CONTENT.brand.officialBadge}
            </span>
          </div>

          {/* Dynamic Active-Section Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => navigateToSection(e, link.id, link.href)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition duration-200 ${
                    isActive
                      ? 'bg-[#458ea9]/25 text-[#7ac4dc]'
                      : 'text-white/80 hover:text-[#7ac4dc]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-white/15 p-2 text-white transition hover:bg-white/10 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-black px-6 py-4 lg:hidden">
            <div className="mb-3 border-b border-white/10 pb-3 text-center">
              <div className="text-[11px] font-semibold tracking-[0.16em] text-[#7ac4dc] uppercase">
                {SITE_CONTENT.brand.tagline}
              </div>
              <div className="text-[10px] tracking-[0.2em] text-white/60 uppercase">
                {SITE_CONTENT.brand.officialBadge}
              </div>
            </div>
            <div className="flex flex-col space-y-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => navigateToSection(e, link.id, link.href)}
                  className="text-sm font-medium tracking-wide text-white/85 uppercase transition hover:text-[#7ac4dc]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* =========================================================
          2. CINEMATIC HERO BANNER (.main-banner)
      ========================================================= */}
      <main>
      <section id="top" className="relative overflow-hidden bg-[#041822] text-white">
        <div className="grid min-h-[640px] lg:min-h-[700px] lg:grid-cols-12">
          {/* Left Visual Render with Ken Burns motion */}
          <div className="relative min-h-[360px] overflow-hidden lg:col-span-7 lg:min-h-full">
            <img
              src={SITE_CONTENT.hero.image}
              alt="Twilight luxury high-rise living room opening onto a private infinity plunge pool overlooking the city skyline"
              fetchPriority="high"
              decoding="async"
              className="animate-ken-burns h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041822] via-[#041822]/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#041822]/25 lg:to-[#041822]" />

            {/* Top-left floating badge */}
            <div className="animate-float-slow absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#041822]/75 px-4 py-2 text-xs font-medium text-[#a5d8ea] backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#7ac4dc]" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#7ac4dc]" />
              </span>
              {SITE_CONTENT.brand.theme} · {SITE_CONTENT.brand.locationShort}
            </div>

            {/* Dynamic Animated Hero Metrics HUD */}
            <div className="hidden sm:flex absolute bottom-20 left-6 items-center gap-6 rounded-2xl border border-white/15 bg-[#041822]/75 px-6 py-4 backdrop-blur-md">
              {SITE_CONTENT.hero.metrics.map((metric, idx) => (
                <React.Fragment key={metric.label}>
                  {idx > 0 && <div className="h-8 w-px bg-white/15" />}
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-[#7ac4dc] uppercase">
                      {metric.label}
                    </div>
                    <div className="font-serif-display text-xl font-semibold text-white">
                      <AnimatedCounter
                        target={metric.value}
                        decimals={metric.decimals}
                        suffix={metric.suffix}
                      />
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right Editorial Copy & RERA Panel */}
          <div className="relative flex flex-col justify-between bg-[#041822] px-6 py-10 sm:px-10 lg:col-span-5 lg:py-12">
            {/* Top-Right RERA Callout */}
            <div className="animate-fade-in-up flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div className="space-y-1 text-[11px] leading-relaxed text-white/80">
                <div className="font-semibold tracking-wider text-[#7ac4dc] uppercase">
                  MAHA RERA Registration No.:
                </div>
                <div className="font-mono text-xs font-semibold text-white">{RERA_NUMBER}</div>
                <div>
                  Available at:{' '}
                  <a
                    href={RERA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#458ea9] underline-offset-2 hover:text-[#7ac4dc]"
                  >
                    {RERA_URL}
                  </a>
                </div>
              </div>
              <ReraQrCode size={60} />
            </div>

            {/* Center Hero Headline & Pricing */}
            <div className="animate-fade-in-up my-auto py-8">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#7ac4dc] uppercase">
                <Waves className="h-3.5 w-3.5" />
                {SITE_CONTENT.hero.kicker}
              </p>
              <h1 className="font-serif-display text-4xl leading-[1.06] font-semibold tracking-tight text-white sm:text-5xl xl:text-[54px]">
                {SITE_CONTENT.hero.headlinePrefix}{' '}
                <span className="italic text-[#7ac4dc]">
                  {SITE_CONTENT.hero.headlineAccent}
                </span>
              </h1>

              <div className="mt-6 space-y-1.5 border-l-2 border-[#458ea9] pl-4 text-sm text-white/90 sm:text-base">
                {SITE_CONTENT.hero.sublines.map((line) => (
                  <p key={line} className="font-medium">
                    {line}
                  </p>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#458ea9]/40 bg-[#082f42]/80 px-5 py-4 backdrop-blur-sm transition hover:border-[#7ac4dc]">
                <div className="text-[11px] font-semibold tracking-[0.18em] text-[#a5d8ea] uppercase">
                  All-Inclusive Launch Band
                </div>
                <div className="font-serif-display mt-1 text-2xl font-semibold text-white sm:text-3xl">
                  {SITE_CONTENT.hero.priceBand}{' '}
                  <span className="font-sans-ui text-xs font-normal text-white/70">
                    {SITE_CONTENT.hero.priceNote}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openModal('Enquire for Private Pool Residences')}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#458ea9] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-lg shadow-[#458ea9]/30 transition hover:bg-[#5aa5c0]"
                >
                  Enquire Now
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openModal('Download Official Brochure')}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:border-[#7ac4dc] hover:bg-white/10"
                >
                  <Download className="h-4 w-4" />
                  Download Brochure
                </button>
              </div>
            </div>

            {/* Bottom-Right Address Fine Print */}
            <p className="border-t border-white/10 pt-4 text-[10px] leading-relaxed text-white/55">
              {PROJECT_ADDRESS}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. OVERVIEW & INLINE ENQUIRY FORM (#secoverview)
      ========================================================= */}
      <section
        id="secoverview"
        ref={overviewReveal.ref}
        className={`reveal-section relative overflow-hidden bg-[#082f42] py-20 text-white lg:py-24 ${
          overviewReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <WaterRippleCanvas />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Project Overview */}
            <div className="lg:col-span-7">
              <h3 className="text-xs font-semibold tracking-[0.26em] text-[#7ac4dc] uppercase">
                {SITE_CONTENT.overview.kicker}
              </h3>
              <h2 className="font-serif-display mt-3 text-3xl leading-tight font-semibold text-white sm:text-5xl">
                {SITE_CONTENT.overview.heading}
              </h2>
              <p className="mt-3 text-base font-medium tracking-wide text-[#a5d8ea]">
                {SITE_CONTENT.overview.lead}
              </p>

              <ul className="mt-8 space-y-3.5">
                {OVERVIEW_HIGHLIGHTS.map((item, idx) => (
                  <li
                    key={item}
                    style={{ transitionDelay: `${idx * 70}ms` }}
                    className={`group flex items-start gap-3.5 text-sm transition-all duration-500 hover:translate-x-1.5 sm:text-base ${
                      overviewReveal.isVisible
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-4 opacity-0'
                    }`}
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#7ac4dc]/40 bg-[#458ea9]/25 text-[#7ac4dc] transition group-hover:bg-[#7ac4dc] group-hover:text-[#041822]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="capitalize leading-relaxed text-white/90">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => openModal('Download Project Brochure')}
                  className="btn-shimmer inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-xs font-bold tracking-wider text-[#082f42] uppercase shadow-xl transition hover:bg-[#7ac4dc]"
                >
                  <Download className="h-4 w-4" />
                  Download Brochure
                </button>
              </div>
            </div>

            {/* Right Column: Inline Lead Form Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-white p-7 text-[#082f42] shadow-2xl sm:p-9">
                <div className="mb-1 text-[11px] font-semibold tracking-[0.2em] text-[#458ea9] uppercase">
                  Priority Access
                </div>
                <h2 className="font-serif-display text-2xl font-semibold text-[#082f42] sm:text-3xl">
                  {SITE_CONTENT.overview.formTitle}
                </h2>
                <p className="mt-1.5 text-xs text-[#082f42]/65">
                  Register for private plunge pool availability, floor plans &amp; exclusive launch
                  offers.
                </p>

                {overviewResult ? (
                  <div className="mt-6 rounded-2xl border border-[#458ea9]/30 bg-[#eef6f9] p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#458ea9]" />
                    <h4 className="font-serif-display mt-3 text-xl font-semibold text-[#082f42]">
                      Thank You, {overviewForm.name}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#082f42]/75">
                      {overviewResult.deliveredVia === 'api'
                        ? `Your request has been sent to ${SITE_CONTENT.contact.email}. Our specialist will reach out shortly.`
                        : 'Your request is ready. Connect instantly via WhatsApp or Call below.'}
                    </p>
                    <div className="mt-4 flex justify-center gap-2">
                      <a
                        href={overviewResult.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#1f8a5b] px-4 py-2 text-xs font-semibold text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                      <a
                        href={SITE_CONTENT.contact.telHref}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#082f42] px-4 py-2 text-xs font-semibold text-white"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Call Now
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOverviewResult(null);
                        setOverviewForm({ name: '', email: '', phone: '', honeypot: '' });
                      }}
                      className="mt-4 text-xs font-semibold text-[#458ea9] underline"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleOverviewSubmit} className="mt-6 space-y-4">
                    <input
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      value={overviewForm.honeypot}
                      onChange={(e) =>
                        setOverviewForm({ ...overviewForm, honeypot: e.target.value })
                      }
                      className="hidden"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      required
                      value={overviewForm.name}
                      onChange={(e) =>
                        setOverviewForm({ ...overviewForm, name: e.target.value })
                      }
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#458ea9]/35 bg-[#f7f9f4] px-4 py-3 text-sm text-[#082f42] outline-none transition focus:border-[#458ea9] focus:bg-white"
                    />
                    <input
                      type="email"
                      required
                      value={overviewForm.email}
                      onChange={(e) =>
                        setOverviewForm({ ...overviewForm, email: e.target.value })
                      }
                      placeholder="Your email"
                      className="w-full rounded-xl border border-[#458ea9]/35 bg-[#f7f9f4] px-4 py-3 text-sm text-[#082f42] outline-none transition focus:border-[#458ea9] focus:bg-white"
                    />
                    <div className="flex items-center overflow-hidden rounded-xl border border-[#458ea9]/35 bg-[#f7f9f4] focus-within:border-[#458ea9] focus-within:bg-white">
                      <span className="border-r border-[#458ea9]/25 px-3.5 py-3 text-sm font-semibold text-[#082f42]">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        maxLength={10}
                        value={overviewForm.phone}
                        onChange={(e) =>
                          setOverviewForm({
                            ...overviewForm,
                            phone: e.target.value.replace(/\D/g, ''),
                          })
                        }
                        placeholder="Enter your Number"
                        className="w-full bg-transparent px-3.5 py-3 text-sm text-[#082f42] outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={overviewSubmitting}
                      className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-full bg-[#458ea9] py-3.5 text-sm font-semibold tracking-wider text-white uppercase shadow-lg shadow-[#458ea9]/25 transition hover:bg-[#082f42] disabled:opacity-60"
                    >
                      {overviewSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        'Submit'
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. INTERACTIVE MASTER LAYOUT
      ========================================================= */}
      <MasterLayoutSection onEnquire={openModal} />

      {/* =========================================================
          5. INTERACTIVE ARCHITECTURAL FLOOR PLANS (#Configuration)
      ========================================================= */}
      <InteractiveFloorPlans onEnquire={openModal} />

      {/* =========================================================
          6. CONFIGURATION & PRICING TABLE (#sectionConfiguration)
      ========================================================= */}
      <section
        id="sectionConfiguration"
        ref={configReveal.ref}
        className={`reveal-section bg-[#f7f9f4] pb-20 lg:pb-28 ${
          configReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Vertical Golden-Hour Aerial Image */}
            <div className="lg:col-span-5">
              <div className="group relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="/images/aerial-towers.jpg"
                  alt="Golden hour aerial view of Gera's Avive Towers overlooking lush green forest canopy and city skyline"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082f42]/85 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="text-[11px] font-semibold tracking-[0.2em] text-[#7ac4dc] uppercase">
                    1.7 Million Sq. Ft. Integrated Township
                  </div>
                  <div className="font-serif-display mt-1 text-2xl font-semibold">
                    Where Luxury Meets Nature
                  </div>
                </div>
              </div>
            </div>

            {/* Right Configuration Table */}
            <div className="lg:col-span-7">
              <h3 className="text-xs font-semibold tracking-[0.26em] text-[#458ea9] uppercase">
                Residences &amp; Dimensions
              </h3>
              <h2 className="font-serif-display mt-2 text-4xl font-semibold text-[#082f42] sm:text-5xl">
                Configuration
              </h2>
              <p className="mt-3 text-sm text-[#082f42]/75">
                All-inclusive residences starting from{' '}
                <span className="font-semibold text-[#082f42]">₹1.36 Cr. to ₹3.01 Cr.*</span>{' '}
                Unlock unit-wise price sheets instantly.
              </p>

              <div className="mt-8 overflow-hidden rounded-2xl border border-[#458ea9]/25 bg-white shadow-sm">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-[#dceef6] text-xs font-bold tracking-wider text-[#082f42] uppercase">
                      <th className="px-5 py-4">Type</th>
                      <th className="px-5 py-4">Starting Area</th>
                      <th className="px-5 py-4 text-right">Starting Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#458ea9]/15 text-sm">
                    {CONFIGURATION_ROWS.map((row, idx) => (
                      <tr
                        key={row.unitId}
                        style={{ transitionDelay: `${idx * 65}ms` }}
                        className="transition hover:bg-[#eef6f9]"
                      >
                        <td className="px-5 py-4 font-semibold text-[#082f42]">{row.type}</td>
                        <td className="px-5 py-4 text-[#082f42]/80">{row.area}</td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => openModal(`Check Price — ${row.type} (${row.area})`)}
                            className="btn-shimmer inline-flex items-center gap-1.5 rounded-full bg-[#458ea9] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#082f42]"
                          >
                            Check Price
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. DYNAMIC AMENITIES (#secamenities)
      ========================================================= */}
      <section
        id="secamenities"
        ref={amenitiesReveal.ref}
        className={`reveal-section bg-[#082f42] py-20 text-white lg:py-24 ${
          amenitiesReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.26em] text-[#7ac4dc] uppercase">
                Amenities
              </h3>
              <h4 className="font-serif-display mt-2 text-3xl font-semibold text-white sm:text-5xl">
                Designed Around Your Everyday Happiness.
              </h4>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollAmenities('prev')}
                aria-label="Previous amenities"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#458ea9] text-[#7ac4dc] transition hover:bg-[#458ea9] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollAmenities('next')}
                aria-label="Next amenities"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#458ea9] text-[#7ac4dc] transition hover:bg-[#458ea9] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {AMENITY_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  setAmenityFilter(filter);
                  amenityScrollRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition ${
                  amenityFilter === filter
                    ? 'bg-[#7ac4dc] text-[#041822] shadow-lg'
                    : 'border border-white/15 bg-[#0a3245] text-white/75 hover:border-[#7ac4dc]/50 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Horizontal Track */}
          <div
            ref={amenityScrollRef}
            className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
          >
            {amenityPairs.map((pair, colIdx) => (
              <div
                key={colIdx}
                className="flex w-[240px] shrink-0 snap-start flex-col gap-5 sm:w-[260px]"
              >
                {pair.map((amenity) => (
                  <div
                    key={amenity.id}
                    className="group flex h-44 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0a3245] p-5 text-center transition duration-300 hover:-translate-y-1.5 hover:border-[#7ac4dc]/60 hover:bg-[#0d3d54] hover:shadow-xl"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#458ea9] bg-white shadow-md transition duration-300 group-hover:scale-110 group-hover:border-[#7ac4dc]">
                      <AmenityIcon iconId={amenity.id} name={amenity.name} />
                    </div>
                    <p className="mt-4 text-sm leading-snug font-medium text-white/95">
                      {amenity.name}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          8. INTERACTIVE GALLERY (Stills + Lightbox + Videos)
      ========================================================= */}
      <GallerySection />

      {/* =========================================================
          9. LOCATION ADVANTAGE (#seclocation)
      ========================================================= */}
      <section
        id="seclocation"
        ref={locationReveal.ref}
        className={`reveal-section bg-[#082f42] py-20 text-white lg:py-24 ${
          locationReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h3 className="text-xs font-semibold tracking-[0.26em] text-[#7ac4dc] uppercase">
              Location Advantage
            </h3>
            <h4 className="font-serif-display mt-2 text-4xl font-semibold text-white sm:text-5xl">
              Live life where it matters
            </h4>
          </div>

          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Left: Embedded Google Map centered on Gera's Avive Towers */}
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0a3245] shadow-2xl lg:col-span-7">
              <iframe
                title="Gera's Avive Towers Location Map"
                src={SITE_CONTENT.location.mapEmbedUrl}
                className="h-[380px] w-full border-0 lg:h-full lg:min-h-[440px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Right: Interactive Connectivity Distances Accordion */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#0a3245] p-6 sm:p-8 lg:col-span-5">
              <div>
                <button
                  type="button"
                  onClick={() => setLocationOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between border-b border-white/15 pb-4 text-left"
                  aria-expanded={locationOpen}
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-[#7ac4dc]" />
                    <span className="font-serif-display text-2xl font-semibold text-white">
                      Key Landmarks &amp; Connectivity
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-[#7ac4dc] transition-transform ${
                      locationOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {locationOpen && (
                  <ul className="mt-5 space-y-2">
                    {LOCATION_DISTANCES.map((loc) => {
                      const isActive = loc.place === selectedLandmark.place;
                      return (
                        <li key={loc.place}>
                          <button
                            type="button"
                            onClick={() => setSelectedLandmark(loc)}
                            className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                              isActive
                                ? 'bg-[#082f42] ring-1 ring-[#7ac4dc]/60'
                                : 'hover:bg-[#082f42]/50'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`h-2 w-2 rounded-full ${
                                  isActive ? 'bg-[#7ac4dc]' : 'bg-white/40'
                                }`}
                              />
                              <span className="font-medium text-white/95">{loc.place}</span>
                            </div>
                            <span className="rounded-full bg-[#041822] px-3 py-1 text-xs font-bold tracking-wide text-[#7ac4dc]">
                              {loc.distance}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#082f42]/70 p-4 text-xs text-white/80">
                <div>
                  <div className="font-semibold text-[#7ac4dc]">{selectedLandmark.place}</div>
                  <div className="mt-0.5 text-white/65">{selectedLandmark.category}</div>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-[#041822] px-3 py-1.5 font-semibold text-[#7ac4dc]">
                  <Clock className="h-3.5 w-3.5" />
                  {selectedLandmark.driveTime}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          10. EAST KHARADI GUIDE, GERA PUNE ECOSYSTEM & ABOUT US
      ========================================================= */}
      <AviveKharadiGuide onEnquire={openModal} />

      <GeraPuneEcosystem onEnquire={openModal} />

      <section
        id="about"
        ref={aboutReveal.ref}
        className={`reveal-section bg-[#f7f9f4] py-20 lg:py-24 ${
          aboutReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Image */}
            <div className="lg:col-span-5">
              <div className="group overflow-hidden rounded-3xl shadow-xl">
                <img
                  src={SITE_CONTENT.about.image}
                  alt="Contemporary blue-tinted glass towers by Gera Developments"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Right Legacy Narrative */}
            <div className="lg:col-span-7">
              <h3 className="text-xs font-semibold tracking-[0.26em] text-[#458ea9] uppercase">
                {SITE_CONTENT.about.kicker}
              </h3>
              <h4 className="font-serif-display mt-2 text-4xl font-semibold text-[#082f42] sm:text-5xl">
                {SITE_CONTENT.about.heading}
              </h4>
              <p className="mt-5 text-sm leading-relaxed text-[#082f42]/80 sm:text-base">
                {ABOUT_COPY}
              </p>

              {/* Dynamic Animated Legacy Metrics */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#458ea9]/20 pt-7">
                {SITE_CONTENT.about.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-serif-display text-3xl font-bold text-[#082f42] sm:text-4xl">
                      <AnimatedCounter
                        target={stat.value}
                        decimals={stat.decimals}
                        suffix={stat.suffix}
                      />
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#458ea9] uppercase">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          11. FAQ & CONTACT US (#seccontactus)
      ========================================================= */}
      <FaqSection />

      <section
        id="seccontactus"
        ref={contactReveal.ref}
        className={`reveal-section bg-white py-20 lg:py-24 ${
          contactReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h3 className="text-xs font-semibold tracking-[0.26em] text-[#458ea9] uppercase">
            Contact
          </h3>
          <h4 className="font-serif-display mt-2 text-4xl font-semibold text-[#082f42] sm:text-5xl">
            Get In Touch With Us
          </h4>
          <p className="mt-3 text-sm text-[#082f42]/70">
            Schedule a private site tour or request complete pricing &amp; availability.
          </p>

          {/* Direct Call, WhatsApp & Email Action Strip */}
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <a
              href={SITE_CONTENT.contact.telHref}
              aria-label="Call Us"
              className="flex items-center justify-center gap-2 rounded-2xl border border-[#458ea9]/25 bg-[#f7f9f4] px-4 py-3.5 text-xs font-semibold text-[#082f42] transition hover:border-[#458ea9] hover:bg-[#eef6f9]"
            >
              <Phone className="h-4 w-4 text-[#458ea9]" />
              Call Us
            </a>
            <a
              href={buildWhatsAppUrl(
                "Hi, I would like to enquire about Gera's Avive Towers, East Kharadi."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl border border-[#1f8a5b]/30 bg-[#eef9f3] px-4 py-3.5 text-xs font-semibold text-[#176e48] transition hover:bg-[#1f8a5b] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Enquiry
            </a>
            <a
              href={`mailto:${SITE_CONTENT.contact.email}`}
              className="flex items-center justify-center gap-2 rounded-2xl border border-[#458ea9]/25 bg-[#f7f9f4] px-4 py-3.5 text-xs font-semibold text-[#082f42] transition hover:border-[#458ea9] hover:bg-[#eef6f9]"
            >
              <Mail className="h-4 w-4 text-[#458ea9]" />
              {SITE_CONTENT.contact.email}
            </a>
          </div>

          <div className="mt-8 rounded-3xl border border-[#458ea9]/25 bg-[#f7f9f4] p-7 text-left shadow-sm sm:p-10">
            {contactResult ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#458ea9]" />
                <h5 className="font-serif-display mt-3 text-2xl font-semibold text-[#082f42]">
                  Thank You for Reaching Out, {contactForm.name}
                </h5>
                <p className="mt-2 text-sm text-[#082f42]/75">
                  {contactResult.deliveredVia === 'api'
                    ? `Your enquiry has been sent to ${SITE_CONTENT.contact.email}. Our Gera's Avive Towers advisor will contact you shortly.`
                    : 'Your enquiry is ready. Connect immediately via WhatsApp or Call below.'}
                </p>
                <div className="mt-4 flex justify-center gap-3">
                  <a
                    href={contactResult.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1f8a5b] px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Now
                  </a>
                  <a
                    href={SITE_CONTENT.contact.telHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#082f42] px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setContactResult(null);
                    setContactForm({ name: '', email: '', phone: '', honeypot: '' });
                  }}
                  className="mt-5 text-xs font-semibold text-[#458ea9] underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={contactForm.honeypot}
                  onChange={(e) => setContactForm({ ...contactForm, honeypot: e.target.value })}
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#458ea9]/35 bg-white px-4 py-3.5 text-sm text-[#082f42] outline-none transition focus:border-[#458ea9]"
                  />
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="Your email"
                    className="w-full rounded-xl border border-[#458ea9]/35 bg-white px-4 py-3.5 text-sm text-[#082f42] outline-none transition focus:border-[#458ea9]"
                  />
                </div>
                <div className="flex items-center overflow-hidden rounded-xl border border-[#458ea9]/35 bg-white focus-within:border-[#458ea9]">
                  <span className="border-r border-[#458ea9]/25 px-4 py-3.5 text-sm font-semibold text-[#082f42]">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    maxLength={10}
                    value={contactForm.phone}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        phone: e.target.value.replace(/\D/g, ''),
                      })
                    }
                    placeholder="Enter your Number"
                    className="w-full bg-transparent px-4 py-3.5 text-sm text-[#082f42] outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-full bg-[#082f42] py-4 text-sm font-semibold tracking-wider text-white uppercase shadow-lg transition hover:bg-[#458ea9] disabled:opacity-60"
                >
                  {contactSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Submit'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      </main>

      {/* =========================================================
          12. FOOTER, RERA & LEGAL DISCLAIMER
      ========================================================= */}
      <footer className="border-t border-[#458ea9]/20 bg-[#f7f9f4] pt-14 pb-24 text-[#082f42]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 border-b border-[#458ea9]/20 pb-10 md:flex-row md:items-center">
            <div className="space-y-3">
              <AviveCrestLogo light={false} />
              <div className="flex items-center gap-2 text-xs font-semibold text-[#082f42]/80">
                <ShieldCheck className="h-4 w-4 text-[#458ea9]" />
                This project is RERA registered. Project RERA:{' '}
                <span className="font-mono text-[#082f42]">{RERA_NUMBER}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#082f42]/70">
                <Building2 className="h-4 w-4 text-[#458ea9]" />
                East Kharadi, Pune · MahaRERA Portal:{' '}
                <a
                  href={RERA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#458ea9]"
                >
                  {RERA_URL}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#458ea9]/20 bg-white p-4 shadow-sm">
              <ReraQrCode size={68} />
              <div className="text-xs">
                <div className="font-bold text-[#082f42]">MahaRERA QR</div>
                <div className="font-mono text-[11px] text-[#458ea9]">{RERA_NUMBER}</div>
                <div className="mt-0.5 text-[11px] text-[#082f42]/65">Scan to verify</div>
              </div>
            </div>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-[#082f42]/65">{LEGAL_DISCLAIMER}</p>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[#082f42]/70 sm:flex-row">
            <span>{SITE_CONTENT.brand.copyright}</span>
            <span>
              {SITE_CONTENT.brand.name} · {SITE_CONTENT.brand.tagline}
            </span>
          </div>
        </div>
      </footer>

      {/* =========================================================
          FLOATING BOTTOM STICKY CTAs (Reveal smoothly after hero)
      ========================================================= */}
      <div
        className={`pointer-events-none fixed inset-x-0 bottom-4 z-30 flex items-center justify-between gap-2 px-3 transition-all duration-300 sm:px-6 ${
          scrollProgress > 0.04
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-6 opacity-0'
        }`}
      >
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => openModal('Download Project Brochure')}
            className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#458ea9] px-4 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-xl shadow-[#082f42]/30 transition hover:bg-[#082f42] sm:px-5"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Download Brochure</span>
            <span className="sm:hidden">Brochure</span>
          </button>

          <a
            href={SITE_CONTENT.contact.telHref}
            aria-label="Call Us"
            className="inline-flex items-center gap-2 rounded-full bg-[#082f42] px-4 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-xl shadow-[#082f42]/30 transition hover:bg-[#458ea9]"
          >
            <Phone className="h-4 w-4 text-[#7ac4dc]" />
            <span className="hidden sm:inline">Call Us</span>
          </a>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <a
            href={buildWhatsAppUrl(
              "Hi, I am interested in Gera's Avive Towers, East Kharadi."
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Enquiry"
            className="inline-flex items-center gap-2 rounded-full bg-[#1f8a5b] px-4 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-xl shadow-[#082f42]/30 transition hover:bg-[#176e48]"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => openModal('Enquire Form')}
            className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#082f42] px-4 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-xl shadow-[#082f42]/30 transition hover:bg-[#458ea9] sm:px-5"
          >
            <Phone className="h-4 w-4" />
            Enquire Now
          </button>
        </div>
      </div>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        contextTitle={modalTitle}
      />
    </div>
  );
}

export default App;
