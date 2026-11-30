import React, { useEffect, useMemo, useRef, useState, lazy, Suspense } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Lock,
  Menu,
  Scale,
  Shield,
  X,
} from 'lucide-react';
import ModalCloseButton from './components/ModalCloseButton';
import {
  ExecutiveBriefingCTA,
  DiagnosticCTA,
} from './components/advisory/ExecutiveBriefingCTA';
import CTABand from './components/advisory/CTABand';
import StandardsStrip from './components/advisory/StandardsStrip';
import PillarCard from './components/advisory/PillarCard';
import { CaseSummary, ImpactMetrics } from './components/advisory/ProofSection';
import {
  ADVISORY_PILLARS,
  BRIEFING_TIME_WINDOWS,
  getNextBusinessDays,
  HOMEPAGE_CASE_SUMMARIES,
  HOMEPAGE_IMPACT_METRICS,
  PILLAR_ROUTE_HANDOFFS,
  REGULATORY_STANDARDS,
  SYNERGY_PATHWAYS,
  type AdvisoryPillar,
  type PillarId,
} from './lib/advisoryFramework';
import { getOrCreateVisitorId, trackEvent } from './lib/analytics';

const GenieWorkspace = lazy(() => import('./components/GenieWorkspace'));
const AdminPanel = lazy(() => import('./components/AdminPanel'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const LiveAssessmentsPage = lazy(() => import('./pages/LiveAssessmentsPage'));

type AppTab =
  | 'home'
  | 'services'
  | 'diagnostic'
  | 'insights'
  | 'how-it-works'
  | 'about'
  | 'contact'
  | 'admin';

function resolveActiveTabFromLocation(): AppTab {
  if (typeof window === 'undefined') return 'home';
  const pathname = window.location.pathname.toLowerCase();
  const search = new URLSearchParams(window.location.search);
  if (
    pathname === '/admin' ||
    pathname.startsWith('/admin') ||
    search.has('admin') ||
    window.location.hash.includes('admin')
  ) {
    return 'admin';
  }
  if (
    pathname === '/diagnostic' ||
    pathname.startsWith('/diagnostic') ||
    pathname === '/benchmarks' ||
    pathname.startsWith('/benchmarks') ||
    pathname === '/live-tools' ||
    pathname.startsWith('/live-tools') ||
    pathname === '/instant-reports' ||
    pathname.startsWith('/instant-reports') ||
    pathname === '/43b-h-check' ||
    pathname.startsWith('/43b-h-check')
  ) {
    return 'diagnostic';
  }
  if (pathname === '/services' || pathname.startsWith('/services') || search.has('persona')) {
    return 'services';
  }
  if (pathname === '/insights' || pathname.startsWith('/insights')) return 'insights';
  if (pathname === '/how-it-works' || pathname.startsWith('/how-it-works')) return 'how-it-works';
  if (pathname === '/about' || pathname.startsWith('/about')) return 'about';
  if (pathname === '/contact' || pathname.startsWith('/contact') || pathname === '/briefing') {
    return 'contact';
  }
  return 'home';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(resolveActiveTabFromLocation);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSynergyId, setActiveSynergyId] = useState<string>(SYNERGY_PATHWAYS[0].id);
  const servicesDropdownRef = useRef<HTMLDivElement | null>(null);

  const [visitorId] = useState<string>(getOrCreateVisitorId);

  useEffect(() => {
    const handleLocationChange = () => {
      setActiveTab(resolveActiveTabFromLocation());
      setServicesMenuOpen(false);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(event.target as Node)
      ) {
        setServicesMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    scrollToTop();
    const firstFrame = window.requestAnimationFrame(scrollToTop);
    const timer = window.setTimeout(scrollToTop, 100);
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.clearTimeout(timer);
    };
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === 'admin') return;
    try {
      void fetch('/api/track/activity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visitorId,
          eventType: 'PAGE_VIEW',
          path: window.location.pathname || '/',
          details: `Viewed ${activeTab} view`,
        }),
      });
    } catch {
      /* ignore telemetry errors */
    }
  }, [activeTab, visitorId]);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) setScrollProgress((window.scrollY / totalScroll) * 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ─── Executive Briefing Form State ─── */
  const businessDays = useMemo(() => getNextBusinessDays(5), []);
  const [selectedDate, setSelectedDate] = useState(() => getNextBusinessDays(5)[0]?.label ?? '');
  const [selectedWindow, setSelectedWindow] = useState<string>(BRIEFING_TIME_WINDOWS[0]);
  const [leadForm, setLeadForm] = useState({
    name: '',
    company: '',
    designation: '',
    email: '',
    phone: '',
    turnover: '',
    topic: ADVISORY_PILLARS[0].title,
    primaryConcern: '',
    contactMethod: 'Video call',
    consent: false,
  });
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSubmitError, setLeadSubmitError] = useState('');
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showGuardrailsModal, setShowGuardrailsModal] = useState(false);

  useEffect(() => {
    const modalOpen = Boolean(showPrivacyModal || showGuardrailsModal);
    if (!modalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (showPrivacyModal) setShowPrivacyModal(false);
      else if (showGuardrailsModal) setShowGuardrailsModal(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [showPrivacyModal, showGuardrailsModal]);

  const navigateToTab = (tab: string) => {
    const resolved: AppTab =
      tab === 'benchmarks' ||
      tab === 'live-tools' ||
      tab === 'instant-reports' ||
      tab === '43b-h-check'
        ? 'diagnostic'
        : (tab as AppTab);
    const paths: Record<AppTab, string> = {
      home: '/',
      services: '/services',
      diagnostic: '/diagnostic',
      insights: '/insights',
      'how-it-works': '/how-it-works',
      about: '/about',
      contact: '/contact',
      admin: '/admin',
    };
    const nextPath = paths[resolved];
    const currentUrl = window.location.pathname + window.location.search;
    const keepServiceDeepLink =
      resolved === 'services' && window.location.pathname.toLowerCase().startsWith('/services');
    if (nextPath && !keepServiceDeepLink && currentUrl !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    setActiveTab(resolved);
    setMobileMenuOpen(false);
    setServicesMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const navigateToPillar = (pillar: AdvisoryPillar | PillarId) => {
    const id = typeof pillar === 'string' ? pillar : pillar.id;
    const resolved = PILLAR_ROUTE_HANDOFFS[id] || id;
    const nextPath = `/services/${resolved}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    trackEvent('pillar_page_view', { pillar: resolved });
    setActiveTab('services');
    setMobileMenuOpen(false);
    setServicesMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const openAssessmentForm = (concern?: string, pillar?: PillarId) => {
    const matchedPillar = pillar ? ADVISORY_PILLARS.find((p) => p.id === pillar) : undefined;
    setLeadForm((prev) => ({
      ...prev,
      ...(matchedPillar ? { topic: matchedPillar.title } : {}),
      ...(concern ? { primaryConcern: concern } : {}),
    }));
    setLeadSubmitted(false);
    setShowPrivacyModal(false);
    setShowGuardrailsModal(false);
    setServicesMenuOpen(false);
    setMobileMenuOpen(false);
    window.history.pushState(null, '', '/contact');
    setActiveTab('contact');
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadSubmitError('');
    if (!leadForm.consent) {
      setLeadSubmitError('Please confirm consent before submitting your executive briefing request.');
      return;
    }
    setLeadSubmitting(true);
    try {
      const preferredSlot = `${selectedDate} · ${selectedWindow}`;
      const formattedConcern = [
        `Advisory Focus: ${leadForm.topic}`,
        `Preferred 30-Min Briefing: ${preferredSlot} (${leadForm.contactMethod})`,
        leadForm.primaryConcern.trim(),
      ]
        .filter(Boolean)
        .join('\n\n')
        .slice(0, 2000);

      const response = await fetch('/api/inquiries/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...leadForm,
          primaryConcern: formattedConcern,
          preferredSlot,
          visitorId,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        throw new Error(
          data.error || 'We could not send your briefing request just now. Please try again.'
        );
      }
      trackEvent('briefing_form_submit', { cta_location: 'contact_form' });
      trackEvent('booking_confirmed', { cta_location: 'contact_form' });
      setLeadSubmitted(true);
    } catch (err) {
      setLeadSubmitError(
        err instanceof Error
          ? err.message
          : 'We could not send your briefing request just now. Please try again.'
      );
    } finally {
      setLeadSubmitting(false);
    }
  };

  const activeSynergy = useMemo(
    () => SYNERGY_PATHWAYS.find((s) => s.id === activeSynergyId) ?? SYNERGY_PATHWAYS[0],
    [activeSynergyId]
  );

  if (activeTab === 'admin') {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-white text-slate-600 text-sm">
            Loading Navigalex Admin…
          </div>
        }
      >
        <AdminPanel
          onBackToSite={() => {
            window.history.pushState(null, '', '/');
            setActiveTab('home');
            window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
          }}
        />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#0b1536] flex flex-col font-['Inter'] selection:bg-[#1438f5] selection:text-white relative">
      {/* Top Scroll Progress */}
      <div className="fixed top-0 left-0 right-0 h-0.5 z-[100] bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#1438f5] transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ══════════════ HEADER NAVIGATION ══════════════ */}
      <header className="sticky top-0 z-50 border-b border-[#e4eaf8] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <button
            type="button"
            aria-label="Go to Navigalex home"
            onClick={() => navigateToTab('home')}
            className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1438f5]">
              <Shield className="h-4 w-4 text-white" />
            </span>
            <span className="leading-none">
              <span className="block text-lg font-extrabold tracking-tight text-[#0b1536]">
                NAVIGALEX
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1438f5]">
                Enterprise Advisory
              </span>
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {/* Grouped Services Dropdown (5 Pillars) */}
            <div ref={servicesDropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={servicesMenuOpen}
                aria-haspopup="true"
                onClick={() => setServicesMenuOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                  activeTab === 'services'
                    ? 'bg-[#eef2ff] text-[#1438f5] font-semibold'
                    : 'text-slate-600 hover:text-[#0b1536] hover:bg-[#f6f8ff]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${servicesMenuOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {servicesMenuOpen && (
                <div
                  role="menu"
                  aria-label="Five Advisory Pillars"
                  className="absolute left-0 mt-2 w-80 rounded-2xl border border-[#dce4f8] bg-white p-2 shadow-xl"
                >
                  {ADVISORY_PILLARS.map((pillar) => (
                    <button
                      key={pillar.id}
                      type="button"
                      role="menuitem"
                      onClick={() => navigateToPillar(pillar)}
                      className="flex w-full flex-col rounded-xl px-3.5 py-2.5 text-left hover:bg-[#f6f8ff] transition cursor-pointer"
                    >
                      <span className="text-xs font-bold text-[#1438f5]">{pillar.navLabel}</span>
                      <span className="text-xs text-slate-600">{pillar.title}</span>
                    </button>
                  ))}
                  <div className="mt-1 border-t border-[#eef2fb] pt-1">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => navigateToTab('services')}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2 text-xs font-bold text-[#0b1536] hover:bg-[#f6f8ff] cursor-pointer"
                    >
                      <span>View all five pillars</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#1438f5]" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {(
              [
                ['diagnostic', 'Diagnostic'],
                ['insights', 'Insights'],
                ['contact', 'Contact'],
              ] as const
            ).map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                onClick={() => navigateToTab(tab)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#eef2ff] text-[#1438f5] font-semibold'
                    : 'text-slate-600 hover:text-[#0b1536] hover:bg-[#f6f8ff]'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:block">
              <ExecutiveBriefingCTA
                variant="header"
                ctaLocation="header"
                onClick={() =>
                  openAssessmentForm('Complimentary 30-minute Executive Briefing')
                }
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d5dff5] bg-white text-[#0b1536]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Matching Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#e4eaf8] bg-white px-4 py-4 shadow-lg space-y-4">
            <div className="space-y-1">
              <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Services (Five Pillars)
              </p>
              {ADVISORY_PILLARS.map((pillar) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => navigateToPillar(pillar)}
                  className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-[#f6f8ff]"
                >
                  {pillar.navLabel}
                </button>
              ))}
              <button
                type="button"
                onClick={() => navigateToTab('services')}
                className="block w-full rounded-xl px-3 py-2 text-left text-xs font-bold text-[#1438f5] hover:bg-[#f6f8ff]"
              >
                All Five Pillars Overview →
              </button>
            </div>

            <div className="border-t border-[#eef2fb] pt-3 space-y-1">
              {(
                [
                  ['diagnostic', 'Diagnostic'],
                  ['insights', 'Insights'],
                  ['contact', 'Contact'],
                ] as const
              ).map(([tab, label]) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => navigateToTab(tab)}
                  className={`block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium ${
                    activeTab === tab
                      ? 'bg-[#eef2ff] text-[#1438f5] font-semibold'
                      : 'text-slate-700 hover:bg-[#f6f8ff]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="pt-1">
              <ExecutiveBriefingCTA
                variant="header"
                ctaLocation="mobile_nav"
                className="w-full"
                onClick={() =>
                  openAssessmentForm('Complimentary 30-minute Executive Briefing')
                }
              />
            </div>
          </div>
        )}
      </header>

      {/* ══════════════ MAIN CONTENT ══════════════ */}
      <main className="flex-1">
        {/* ══════════════ HOMEPAGE (STRICT 7-SECTION ORDER) ══════════════ */}
        {activeTab === 'home' && (
          <>
            {/* 1. HERO */}
            <section className="spaceship-hero-glow border-b border-[#e8eefb] px-4 py-16 sm:px-6 sm:py-24">
              <div className="mx-auto max-w-4xl space-y-6">
                <p className="text-xs font-bold tracking-wide text-[#1438f5]">
                  Board, Audit Committee &amp; CFO Advisory
                </p>
                <h1 className="text-4xl font-extrabold tracking-tight text-[#0b1536] sm:text-6xl leading-[1.06]">
                  Governance, risk and financial clarity for{' '}
                  <span className="text-[#1438f5]">corporate leadership</span>
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  Navigalex partners with CFOs, boards and audit committees to strengthen control environments, improve capital efficiency and keep strategic programmes on course.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <ExecutiveBriefingCTA
                    ctaLocation="hero"
                    onClick={() =>
                      openAssessmentForm(
                        'Executive Briefing — Complimentary 30-minute discovery call'
                      )
                    }
                  />
                  <DiagnosticCTA
                    ctaLocation="hero"
                    onClick={() => navigateToTab('diagnostic')}
                  />
                </div>
              </div>
            </section>

            {/* 2. STANDARDS STRIP (TEXT BADGES ONLY) */}
            <StandardsStrip />

            {/* 3. FIVE OUTCOME PILLAR CARDS (NO SUB-TASK BULLETS) */}
            <section className="bg-white py-16 sm:py-20 px-4 sm:px-6">
              <div className="mx-auto max-w-6xl space-y-10">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl space-y-2">
                    <p className="text-xs font-bold tracking-wide text-[#1438f5]">
                      Advisory Practice Areas
                    </p>
                    <h2 className="text-3xl font-extrabold tracking-tight text-[#0b1536]">
                      Five integrated pillars built around business outcomes
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateToTab('services')}
                    className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#1438f5] hover:underline md:self-auto"
                  >
                    Compare all five pillars <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {ADVISORY_PILLARS.map((pillar, idx) => (
                    <PillarCard
                      key={pillar.id}
                      pillar={pillar}
                      index={idx}
                      onExplore={navigateToPillar}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* 4. INTEGRATED ADVISORY SECTION */}
            <section className="border-y border-[#e8eefb] bg-[#f7f9ff] py-16 px-4 sm:px-6">
              <div className="mx-auto max-w-6xl space-y-8">
                <div className="max-w-2xl space-y-2">
                  <p className="text-xs font-bold tracking-wide text-[#1438f5]">
                    Integrated Advisory Model
                  </p>
                  <h2 className="text-2xl font-extrabold text-[#0b1536] sm:text-3xl">
                    Working as an integrated extension of your leadership team
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    vCFO Advisory, Enterprise Risk Management and PMO Governance interlock under a single leadership structure so finance, controls and delivery reinforce one another.
                  </p>
                </div>

                {/* Interlocking Triad Diagram + Pathway Selector */}
                <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                  <div className="space-y-3">
                    {SYNERGY_PATHWAYS.map((pathway) => {
                      const active = pathway.id === activeSynergy.id;
                      return (
                        <button
                          key={pathway.id}
                          type="button"
                          onClick={() => setActiveSynergyId(pathway.id)}
                          className={`w-full rounded-2xl border p-4 text-left transition cursor-pointer ${
                            active
                              ? 'border-[#1438f5] bg-[#1438f5] text-white'
                              : 'border-[#dce4f8] bg-white text-[#0b1536] hover:border-[#9eb3fb]'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span>
                              {pathway.from} ↔ {pathway.to}
                            </span>
                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <p
                            className={`mt-1 text-sm font-bold ${
                              active ? 'text-white' : 'text-[#0b1536]'
                            }`}
                          >
                            {pathway.headline}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl border border-[#dce4f8] bg-white p-6 sm:p-8">
                    <div className="space-y-3">
                      <p className="text-xs font-bold text-[#1438f5]">
                        {activeSynergy.from} + {activeSynergy.to}
                      </p>
                      <h3 className="text-2xl font-extrabold text-[#0b1536]">
                        {activeSynergy.headline}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {activeSynergy.description}
                      </p>
                      <p className="rounded-xl border border-[#e6ecfa] bg-[#f7f9ff] px-4 py-3 text-xs text-slate-700">
                        <strong className="text-[#0b1536]">Governance impact:</strong>{' '}
                        {activeSynergy.outcome}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3 border-t border-[#eef2fb] pt-5">
                      <ExecutiveBriefingCTA
                        variant="inline"
                        ctaLocation="integrated_advisory"
                        pillar={activeSynergy.recommendedPillarId}
                        onClick={() =>
                          openAssessmentForm(
                            `Integrated Mandate — ${activeSynergy.from} & ${activeSynergy.to}`,
                            activeSynergy.recommendedPillarId
                          )
                        }
                      />
                      <button
                        type="button"
                        onClick={() => navigateToPillar(activeSynergy.recommendedPillarId)}
                        className="rounded-full border border-[#d5dff5] bg-white px-4 py-2 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5]"
                      >
                        Explore anchor pillar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. PROOF SECTION (EXPLICIT PLACEHOLDERS ONLY UNTIL REAL METRICS ARE SUPPLIED) */}
            <section className="bg-white py-16 sm:py-20 px-4 sm:px-6">
              <div className="mx-auto max-w-6xl space-y-10">
                <div className="max-w-2xl space-y-2">
                  <p className="text-xs font-bold tracking-wide text-[#1438f5]">
                    Mandate Proof &amp; Outcomes
                  </p>
                  <h2 className="text-2xl font-extrabold text-[#0b1536] sm:text-3xl">
                    Selected advisory mandate summaries
                  </h2>
                  <p className="text-xs text-slate-500">
                    All client sectors and quantitative outcome figures below are marked with explicit placeholders pending verified partner sign-off in{' '}
                    <code className="font-mono text-[#0b1536]">PLACEHOLDERS.md</code>.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                  {HOMEPAGE_CASE_SUMMARIES.map((item) => (
                    <CaseSummary key={item.id} item={item} />
                  ))}
                </div>

                <ImpactMetrics metrics={HOMEPAGE_IMPACT_METRICS} />
              </div>
            </section>

            {/* 6. FINANCIAL GENIE TEASER (EXECUTIVE DIAGNOSTIC) */}
            <section className="border-t border-[#e8eefb] bg-[#f7f9ff] py-16 px-4 sm:px-6">
              <div className="mx-auto flex max-w-6xl flex-col gap-8 rounded-3xl border border-[#dce4f8] bg-white p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl space-y-3">
                  <p className="text-xs font-bold tracking-wide text-[#1438f5]">
                    Executive Diagnostic · Financial Genie Scoping Engine
                  </p>
                  <h2 className="text-2xl font-extrabold text-[#0b1536] sm:text-3xl">
                    Generate a Tailored Diagnostic Summary before your discovery call
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Our guided executive diagnostic maps your pressing capital, control, transformation, PMO or IT bottlenecks against regulatory exposure to recommend the right practice pillar—ending directly in a complimentary 30-minute consultation with no pricing friction.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <DiagnosticCTA
                    ctaLocation="genie_teaser"
                    onClick={() => navigateToTab('diagnostic')}
                  />
                  <ExecutiveBriefingCTA
                    variant="secondary"
                    ctaLocation="genie_teaser"
                    onClick={() =>
                      openAssessmentForm('Executive Briefing following diagnostic review')
                    }
                  />
                </div>
              </div>
            </section>

            {/* 7. FINAL CTA BAND */}
            <CTABand
              eyebrow="Executive Briefing"
              heading="Align finance, risk and delivery under one mandate"
              description="Schedule a complimentary 30-minute executive discovery call with a practice lead to review priorities and written scope boundaries."
              onBookBriefing={() =>
                openAssessmentForm('Executive Briefing — Final Homepage CTA Band')
              }
              onRunDiagnostic={() => navigateToTab('diagnostic')}
              ctaLocation="homepage_footer_band"
            />
          </>
        )}

        {/* ══════════════ SERVICES & PILLARS VIEW ══════════════ */}
        {activeTab === 'services' && (
          <Suspense
            fallback={
              <div className="py-20 px-6 max-w-6xl mx-auto text-center text-sm text-slate-500">
                Loading Advisory Services…
              </div>
            }
          >
            <ServicesPage
              onInquiry={(concern, pillar) => openAssessmentForm(concern, pillar)}
              onNavigateTab={navigateToTab}
            />
          </Suspense>
        )}

        {/* ══════════════ EXECUTIVE DIAGNOSTIC HUB ══════════════ */}
        {activeTab === 'diagnostic' && (
          <div className="bg-[#f7f9ff]">
            <Suspense
              fallback={
                <div className="py-20 px-6 max-w-6xl mx-auto text-center text-sm text-slate-500">
                  Opening Executive Diagnostic…
                </div>
              }
            >
              <GenieWorkspace
                onOpenAssessment={openAssessmentForm}
                onNavigateTab={navigateToTab}
              />
              <div className="border-t border-[#e8eefb] bg-white">
                <LiveAssessmentsPage
                  visitorId={visitorId}
                  onOpenAssessment={openAssessmentForm}
                />
              </div>
            </Suspense>
          </div>
        )}

        {/* ══════════════ INSIGHTS ══════════════ */}
        {activeTab === 'insights' && (
          <section className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
            <header className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold tracking-wide text-[#1438f5]">
                Advisory Perspectives
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#0b1536] sm:text-4xl">
                Boardroom, governance and regulatory perspectives
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">
                Practical notes prepared for CFOs, audit committees and transformation sponsors operating across Indian and international reporting standards.
              </p>
            </header>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  tag: 'SOX & Internal Controls',
                  title: 'Integrating ITGC evidence with financial payment controls',
                  summary:
                    '[PLACEHOLDER: Partner briefing summary on aligning application access controls with statutory internal control testing].',
                },
                {
                  tag: 'vCFO & Capital Efficiency',
                  title: 'Structuring 13-week rolling cash governance ahead of credit review',
                  summary:
                    '[PLACEHOLDER: Partner briefing summary on connecting back-office MIS discipline to IFRS and US GAAP lender packs].',
                },
                {
                  tag: 'PMO & IT Execution',
                  title: 'Re-baselining multi-vendor digital transformation programmes',
                  summary:
                    '[PLACEHOLDER: Partner briefing summary on tying vendor SLA acceptance gates directly to capital release tranches].',
                },
              ].map((brief) => (
                <article
                  key={brief.title}
                  className="rounded-2xl border border-[#dce4f8] bg-white p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-[#1438f5]">{brief.tag}</span>
                    <h2 className="text-lg font-extrabold text-[#0b1536] leading-snug">
                      {brief.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-slate-600">{brief.summary}</p>
                  </div>
                  <ExecutiveBriefingCTA
                    variant="inline"
                    ctaLocation="insights_card"
                    onClick={() => openAssessmentForm(`Insights Briefing — ${brief.title}`)}
                  />
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ══════════════ HOW WE WORK & ABOUT ══════════════ */}
        {activeTab === 'how-it-works' && (
          <section className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
            <div className="space-y-3 text-center">
              <p className="text-xs font-bold text-[#1438f5]">Engagement Cadence</p>
              <h1 className="text-3xl font-extrabold text-[#0b1536] sm:text-4xl">
                Disciplined from discovery through handover
              </h1>
              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600">
                Every mandate agrees scope, deliverables, regulatory touchpoints (SOX, IFRS, US GAAP, ESG, statutory compliance) and commercials in writing before work commences.
              </p>
            </div>

            <ol className="space-y-3">
              {[
                {
                  title: 'Executive Diagnostic scoping',
                  desc: 'Clarify the primary capital, risk, strategy, PMO or IT bottleneck without uploading confidential records.',
                },
                {
                  title: 'Complimentary 30-minute discovery call',
                  desc: 'Confirm priorities with a practice lead across our five integrated advisory pillars.',
                },
                {
                  title: 'Written engagement scope',
                  desc: 'Lock deliverables, milestone timeline, required client inputs and NDA protections.',
                },
                {
                  title: 'Governed execution & handover',
                  desc: 'Deliver agreed outcomes and embed sustainable leadership reporting rhythms.',
                },
              ].map((step, index) => (
                <li
                  key={step.title}
                  className="flex gap-4 rounded-2xl border border-[#e3eaf9] bg-white p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eef2ff] text-xs font-bold text-[#1438f5]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h2 className="font-bold text-[#0b1536]">{step.title}</h2>
                    <p className="mt-1 text-sm text-slate-600">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {activeTab === 'about' && (
          <section className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
            <div className="space-y-3 text-center">
              <p className="text-xs font-bold text-[#1438f5]">About Navigalex</p>
              <h1 className="text-3xl font-extrabold text-[#0b1536] sm:text-4xl">
                Corporate advisory structured around execution
              </h1>
              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600">
                Navigalex aligns risk management, strategy, finance, programme management and IT governance so boards and CFOs govern growth without silos.
              </p>
            </div>
            <StandardsStrip />
          </section>
        )}

        {/* ══════════════ EXECUTIVE BRIEFING BOOKING PAGE ══════════════ */}
        {activeTab === 'contact' && (
          <section className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
            <div className="text-center space-y-2">
              <p className="text-xs font-bold text-[#1438f5]">
                Executive Readiness Briefing · Complimentary 30-Minute Consultation
              </p>
              <h1 className="text-3xl font-extrabold text-[#0b1536] sm:text-4xl">
                Book an Executive Briefing
              </h1>
              <p className="text-sm text-slate-600">
                Select a preferred consultation window and share your priority pillar below.
              </p>
            </div>

            <div className="rounded-3xl border border-[#dce4f8] bg-white p-6 shadow-sm sm:p-8">
              {leadSubmitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eef2ff] text-[#1438f5]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-extrabold text-[#0b1536]">
                    Your executive briefing request is confirmed
                  </h2>
                  <p className="mx-auto max-w-md text-sm text-slate-600">
                    A practice lead will review your focus on{' '}
                    <strong className="text-[#0b1536]">{leadForm.topic}</strong> and respond within one business day regarding{' '}
                    <strong className="text-[#0b1536]">{selectedDate}</strong> ({selectedWindow}).
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateToTab('services')}
                    className="rounded-full border border-[#d5dff5] px-5 py-2 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5]"
                  >
                    Return to Advisory Pillars
                  </button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-5">
                  {leadSubmitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      {leadSubmitError}
                    </div>
                  )}

                  <div className="space-y-3 rounded-2xl border border-[#e3eaf9] bg-[#f7f9ff] p-4">
                    <p className="text-xs font-bold text-[#0b1536]">
                      1. Preferred 30-minute consultation slot
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {businessDays.map((day) => (
                        <button
                          key={day.iso}
                          type="button"
                          aria-pressed={selectedDate === day.label}
                          onClick={() => setSelectedDate(day.label)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                            selectedDate === day.label
                              ? 'border-[#1438f5] bg-[#1438f5] text-white'
                              : 'border-[#d5dff5] bg-white text-slate-700 hover:border-[#1438f5]'
                          }`}
                        >
                          {day.label}
                        </button>
                      ))}
                    </div>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {BRIEFING_TIME_WINDOWS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          aria-pressed={selectedWindow === slot}
                          onClick={() => setSelectedWindow(slot)}
                          className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                            selectedWindow === slot
                              ? 'border-[#1438f5] bg-[#1438f5] text-white'
                              : 'border-[#d5dff5] bg-white text-slate-700 hover:border-[#1438f5]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-topic"
                      className="mb-1 block text-xs font-semibold text-[#0b1536]"
                    >
                      Advisory Pillar *
                    </label>
                    <select
                      id="lead-topic"
                      value={leadForm.topic}
                      onChange={(e) => setLeadForm({ ...leadForm, topic: e.target.value })}
                    >
                      {ADVISORY_PILLARS.map((pillar) => (
                        <option key={pillar.id} value={pillar.title}>
                          {pillar.navLabel} — {pillar.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="mb-1 block text-xs font-semibold text-[#0b1536]"
                      >
                        Name *
                      </label>
                      <input
                        id="lead-name"
                        autoComplete="name"
                        type="text"
                        required
                        value={leadForm.name}
                        onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                        placeholder="Full name"
                        className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lead-email"
                        className="mb-1 block text-xs font-semibold text-[#0b1536]"
                      >
                        Work email *
                      </label>
                      <input
                        id="lead-email"
                        autoComplete="email"
                        type="email"
                        required
                        value={leadForm.email}
                        onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lead-company"
                        className="mb-1 block text-xs font-semibold text-[#0b1536]"
                      >
                        Organisation *
                      </label>
                      <input
                        id="lead-company"
                        autoComplete="organization"
                        type="text"
                        required
                        value={leadForm.company}
                        onChange={(e) => setLeadForm({ ...leadForm, company: e.target.value })}
                        placeholder="Company name"
                        className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lead-designation"
                        className="mb-1 block text-xs font-semibold text-[#0b1536]"
                      >
                        Role *
                      </label>
                      <input
                        id="lead-designation"
                        autoComplete="organization-title"
                        type="text"
                        required
                        value={leadForm.designation}
                        onChange={(e) => setLeadForm({ ...leadForm, designation: e.target.value })}
                        placeholder="CFO / Board Member / Director"
                        className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lead-contact-method"
                        className="mb-1 block text-xs font-semibold text-[#0b1536]"
                      >
                        Consultation format
                      </label>
                      <select
                        id="lead-contact-method"
                        value={leadForm.contactMethod}
                        onChange={(e) => setLeadForm({ ...leadForm, contactMethod: e.target.value })}
                      >
                        <option value="Video call">Video consultation (30 min)</option>
                        <option value="Phone">Telephone briefing</option>
                        <option value="Email">Written introduction first</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="mb-1 block text-xs font-semibold text-[#0b1536]"
                      >
                        Direct phone {leadForm.contactMethod === 'Phone' ? '*' : '(optional)'}
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        autoComplete="tel"
                        required={leadForm.contactMethod === 'Phone'}
                        value={leadForm.phone}
                        onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                        placeholder="+91 ..."
                        className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-concern"
                      className="mb-1 block text-xs font-semibold text-[#0b1536]"
                    >
                      Context &amp; briefing priorities *
                    </label>
                    <textarea
                      id="lead-concern"
                      rows={4}
                      required
                      value={leadForm.primaryConcern}
                      onChange={(e) => setLeadForm({ ...leadForm, primaryConcern: e.target.value })}
                      placeholder="Outline your priority governance, capital, risk, PMO or IT focus…"
                      className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] p-3.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={leadForm.consent}
                        onChange={(e) => setLeadForm({ ...leadForm, consent: e.target.checked })}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300"
                      />
                      <span className="text-xs text-slate-600">
                        I consent to Navigalex contacting me to schedule this executive briefing. Please refrain from uploading confidential records prior to NDA execution.
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPrivacyModal(true)}
                      className="mt-1.5 text-xs font-semibold text-[#1438f5] hover:underline"
                    >
                      Privacy notice
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={leadSubmitting}
                    className="w-full rounded-full bg-[#1438f5] py-3.5 text-sm font-bold text-white transition hover:bg-[#0e2cd4] disabled:opacity-60 cursor-pointer"
                  >
                    {leadSubmitting ? 'Submitting request…' : 'Book an Executive Briefing'}
                  </button>
                </form>
              )}
            </div>
          </section>
        )}
      </main>

      {/* ══════════════ FOOTER ══════════════ */}
      <footer className="border-t border-[#e4eaf8] bg-[#f7f9ff] px-4 py-10 text-xs text-slate-600 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => navigateToTab('home')}
                className="flex items-center gap-2 text-left"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1438f5]">
                  <Shield className="h-3.5 w-3.5 text-white" />
                </span>
                <span className="text-sm font-extrabold text-[#0b1536]">NAVIGALEX</span>
              </button>
              <p className="max-w-sm leading-relaxed text-slate-600">
                Enterprise advisory across risk management, strategy, finance, PMO governance and enterprise IT delivery.
              </p>
              <p className="text-[11px] text-slate-500">
                Standards in scope: {REGULATORY_STANDARDS.map((s) => s.code).join(' · ')}
              </p>
            </div>

            <div>
              <h4 className="mb-2.5 font-bold text-[#0b1536]">Advisory Pillars</h4>
              <ul className="space-y-1.5">
                {ADVISORY_PILLARS.map((pillar) => (
                  <li key={pillar.id}>
                    <button
                      type="button"
                      onClick={() => navigateToPillar(pillar)}
                      className="hover:text-[#1438f5] transition"
                    >
                      {pillar.navLabel}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-2.5 font-bold text-[#0b1536]">Navigation &amp; Governance</h4>
              <ul className="space-y-1.5">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateToTab('diagnostic')}
                    className="hover:text-[#1438f5] transition"
                  >
                    Interactive Diagnostic
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateToTab('insights')}
                    className="hover:text-[#1438f5] transition"
                  >
                    Insights
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openAssessmentForm('Executive Briefing request from footer')}
                    className="hover:text-[#1438f5] transition"
                  >
                    Book an Executive Briefing
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setShowPrivacyModal(true)}
                    className="hover:text-[#1438f5] transition"
                  >
                    Data Privacy Notice
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setShowGuardrailsModal(true)}
                    className="hover:text-[#1438f5] transition"
                  >
                    Scope Boundaries
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#e4eaf8] pt-5 flex flex-col justify-between gap-2 text-[11px] text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} Navigalex Corporate Advisory. All rights reserved.</p>
            <p>
              Advisory covers risk management, strategy, finance, PMO governance &amp; IT within written client scopes — statutory audits and legal representation remain with licensed practitioners.
            </p>
          </div>
        </div>
      </footer>

      {/* ══════════════ MODALS ══════════════ */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-xs">
          <div className="my-auto w-full max-w-xl rounded-2xl border border-[#dce4f8] bg-white p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-3 border-b border-[#eef2fb] pb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef2ff] text-[#1438f5]">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0b1536]">Data Privacy Notice</h3>
                <p className="text-xs text-slate-500">Confidential handling of briefing submissions</p>
              </div>
            </div>
            <div className="space-y-2.5 text-xs leading-relaxed text-slate-600">
              <p>
                Information submitted via our diagnostic or briefing forms is used solely to prepare and schedule your executive consultation.
              </p>
              <p>
                Do not transmit banking credentials, confidential personal records or unredacted legal agreements prior to written engagement and NDA execution.
              </p>
            </div>
            <div className="flex justify-end border-t border-[#eef2fb] pt-3">
              <ModalCloseButton onClick={() => setShowPrivacyModal(false)} label="Close privacy policy" />
            </div>
          </div>
        </div>
      )}

      {showGuardrailsModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-xs">
          <div className="my-auto w-full max-w-xl rounded-2xl border border-[#dce4f8] bg-white p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-3 border-b border-[#eef2fb] pb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef2ff] text-[#1438f5]">
                <Scale className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0b1536]">Scope Boundaries</h3>
                <p className="text-xs text-slate-500">Advisory governance and statutory exclusions</p>
              </div>
            </div>
            <div className="space-y-2.5 text-xs leading-relaxed text-slate-600">
              <p>
                Navigalex delivers management advisory across risk management, strategy, finance, PMO governance and enterprise IT within written client scopes.
              </p>
              <p>
                Statutory audit opinions, formal tax attestations, legal representation and credit approvals are outside scope unless conducted by separately authorised professionals.
              </p>
            </div>
            <div className="flex justify-end border-t border-[#eef2fb] pt-3">
              <ModalCloseButton onClick={() => setShowGuardrailsModal(false)} label="Close scope boundaries" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
