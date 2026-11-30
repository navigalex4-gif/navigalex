import React, { useEffect, useMemo, useState, lazy, Suspense } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Layers,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  Scale,
  Shield,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import ModalCloseButton from './components/ModalCloseButton';
import {
  ADVISORY_PILLARS,
  BRIEFING_TIME_WINDOWS,
  getNextBusinessDays,
  REGULATORY_STANDARDS,
  SYNERGY_PATHWAYS,
} from './lib/advisoryFramework';

const GenieWorkspace = lazy(() => import('./components/GenieWorkspace'));
const AdminPanel = lazy(() => import('./components/AdminPanel'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const LiveAssessmentsPage = lazy(() => import('./pages/LiveAssessmentsPage'));

type AppTab =
  | 'home'
  | 'services'
  | 'benchmarks'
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
    pathname === '/benchmarks' ||
    pathname.startsWith('/benchmarks') ||
    pathname === '/live-tools' ||
    pathname.startsWith('/live-tools') ||
    pathname === '/instant-reports' ||
    pathname.startsWith('/instant-reports') ||
    pathname === '/43b-h-check' ||
    pathname.startsWith('/43b-h-check')
  ) {
    return 'benchmarks';
  }
  if (pathname === '/services' || pathname.startsWith('/services') || search.has('persona')) {
    return 'services';
  }
  if (pathname === '/how-it-works' || pathname.startsWith('/how-it-works')) return 'how-it-works';
  if (pathname === '/about' || pathname.startsWith('/about')) return 'about';
  if (pathname === '/contact' || pathname.startsWith('/contact')) return 'contact';
  return 'home';
}

const NAV_ITEMS: Array<[AppTab, string]> = [
  ['home', 'Home'],
  ['services', 'Advisory Pillars'],
  ['benchmarks', 'Benchmarks'],
  ['how-it-works', 'How We Work'],
  ['about', 'About'],
  ['contact', 'Book Briefing'],
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(resolveActiveTabFromLocation);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSynergyId, setActiveSynergyId] = useState<string>(SYNERGY_PATHWAYS[0].id);

  const [visitorId] = useState(() => {
    if (typeof window === 'undefined') return 'v_client';
    try {
      const storedId = window.localStorage.getItem('navigalex_visitor_id');
      if (storedId) return storedId;
    } catch {
      /* storage may be blocked */
    }
    const generatedId = 'v_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
    try {
      window.localStorage.setItem('navigalex_visitor_id', generatedId);
    } catch {
      /* optional telemetry */
    }
    return generatedId;
  });

  useEffect(() => {
    const handleLocationChange = () => setActiveTab(resolveActiveTabFromLocation());
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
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
      fetch('/api/track/activity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visitorId,
          eventType: 'PAGE_VIEW',
          path: '/' + (activeTab === 'home' ? '' : activeTab),
          details: `Viewed ${activeTab} section`,
        }),
      });
    } catch {
      /* ignore telemetry failures */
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

  /* ─── Brief Executive Briefing Scheduling State ─── */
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
      tab === 'live-tools' || tab === 'instant-reports' || tab === '43b-h-check'
        ? 'benchmarks'
        : (tab as AppTab);
    const paths: Record<AppTab, string> = {
      home: '/',
      services: '/services',
      benchmarks: '/benchmarks',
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
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const openAssessmentForm = (concern?: string) => {
    if (concern) {
      setLeadForm((prev) => ({ ...prev, primaryConcern: concern }));
    }
    setLeadSubmitted(false);
    setShowPrivacyModal(false);
    setShowGuardrailsModal(false);
    window.history.pushState(null, '', '/contact');
    setActiveTab('contact');
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadSubmitError('');
    if (!leadForm.consent) {
      setLeadSubmitError('Please accept the privacy and contact consent notice before booking.');
      return;
    }
    setLeadSubmitting(true);
    try {
      const preferredSlot = `${selectedDate} · ${selectedWindow}`;
      const formattedConcern = [
        `Preferred 30-Min Discovery Slot: ${preferredSlot} (${leadForm.contactMethod})`,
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
          data.error || 'Your briefing request could not be sent right now. Please try again.'
        );
      }
      setLeadSubmitted(true);
    } catch (err) {
      setLeadSubmitError(
        err instanceof Error
          ? err.message
          : 'Your briefing request could not be sent right now. Please try again.'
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
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-['Inter'] selection:bg-blue-600 selection:text-white relative">
      {/* Top Scroll Indicator */}
      <div className="fixed top-0 left-0 right-0 h-1 z-[100] bg-slate-100/80 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-blue-700 via-indigo-600 to-emerald-500 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ══════════════ CLEAN EXECUTIVE HEADER ══════════════ */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl shadow-xs">
        <div className="mx-auto flex h-[66px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[76px]">
          <button
            type="button"
            aria-label="Go to Navigalex home"
            onClick={() => navigateToTab('home')}
            className="flex items-center gap-3 text-left shrink-0 cursor-pointer"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-indigo-800 shadow-sm">
              <Shield className="h-5 w-5 text-white" />
            </span>
            <span className="leading-none">
              <span className="block text-xl font-extrabold tracking-tight text-slate-950 sm:text-[22px]">
                NAVIGALEX
              </span>
              <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-blue-800">
                Corporate Advisory
              </span>
            </span>
          </button>

          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map(([tab, label]) => (
              <button
                key={tab + '-' + label}
                type="button"
                onClick={() => navigateToTab(tab)}
                className={`rounded-xl px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                  activeTab === tab
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openAssessmentForm('Complimentary 30-minute Executive Briefing')}
              className="inline-flex min-h-10 items-center justify-center rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-800 sm:px-4 sm:text-sm cursor-pointer whitespace-nowrap"
            >
              <span className="sm:hidden">Book Briefing</span>
              <span className="hidden sm:inline">Book Executive Briefing</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-xl">
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {NAV_ITEMS.map(([tab, label]) => (
                <button
                  key={tab + '-' + label}
                  type="button"
                  onClick={() => navigateToTab(tab)}
                  className={`min-h-11 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                    activeTab === tab
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* ══════════════ MAIN CONTENT ══════════════ */}
      <main className="flex-1">
        {activeTab !== 'home' && (
          <div className="mx-auto flex w-full max-w-6xl justify-start px-4 pt-5 sm:px-6">
            <button
              type="button"
              onClick={() => navigateToTab('home')}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-xs transition hover:border-blue-300 hover:text-blue-800"
            >
              <MessageCircle className="h-3.5 w-3.5" /> Back to Executive Overview
            </button>
          </div>
        )}

        {/* ══════════════ HOME PAGE ══════════════ */}
        {activeTab === 'home' && (
          <>
            {/* 1. SHARP ENTERPRISE HERO */}
            <section className="relative overflow-hidden bg-slate-950 text-white px-4 py-14 sm:px-6 sm:py-20">
              <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:items-center">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-blue-200">
                    Corporate Advisory &amp; Governance Partner
                  </span>
                  <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[54px] leading-[1.08]">
                    Boardroom rigour.{' '}
                    <span className="text-blue-400">Executive velocity.</span>
                  </h1>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                    Navigalex operates as an integrated extension of your leadership team — uniting financial transformation, enterprise risk management, and PMO governance into one decisive advisory framework.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        openAssessmentForm(
                          'Executive Briefing — Complimentary 30-minute discovery call requested'
                        )
                      }
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500 cursor-pointer"
                    >
                      Book an Executive Briefing <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        document
                          .getElementById('executive-diagnostic')
                          ?.scrollIntoView({ behavior: 'smooth' })
                      }
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-900/70 px-6 py-3 text-sm font-bold text-white transition hover:bg-slate-800 cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4 text-blue-300" />
                      Run Interactive Diagnostic
                    </button>
                  </div>

                  {/* Regulatory Alignment Trust Strip */}
                  <div className="mt-9 border-t border-slate-800 pt-6">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Committee &amp; Regulatory Alignment
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {REGULATORY_STANDARDS.map((std) => (
                        <span
                          key={std.code}
                          title={std.detail}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200"
                        >
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                          {std.code}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Integrated Executive Architecture Snapshot */}
                <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-blue-300">
                        Integrated Leadership Model
                      </p>
                      <h2 className="mt-1 text-lg font-bold text-white">
                        One Cohesive Advisory Office
                      </h2>
                    </div>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300 border border-emerald-500/30">
                      Outcome-Led
                    </span>
                  </div>

                  <div className="space-y-3">
                    {[
                      {
                        label: 'vCFO & Capital Efficiency',
                        detail: '13-week cash governance, working capital & IFRS/US GAAP rigour',
                      },
                      {
                        label: 'ERM & Control Environment',
                        detail: 'Risk-prioritised controls, internal audit & SOX/IFC readiness',
                      },
                      {
                        label: 'PMO & Digital Governance',
                        detail: 'Baseline recovery, ITGC safeguards & transformation velocity',
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3.5"
                      >
                        <p className="text-sm font-bold text-white">{row.label}</p>
                        <p className="mt-0.5 text-xs text-slate-400">{row.detail}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-blue-500/30 bg-blue-950/40 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
                      Representative Mandate Highlight
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">
                      “Successfully restructured project baselines, RAID governance, and vendor accountability for a multi-million-dollar digital transformation program.”
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. EXECUTIVE SCOPING ENGINE (FINANCIAL GENIE) */}
            <div id="executive-diagnostic" className="bg-slate-50 border-b border-slate-200">
              <Suspense
                fallback={
                  <div className="min-h-[420px] flex items-center justify-center text-sm text-slate-500">
                    Loading Financial Genie Executive Scoping Engine…
                  </div>
                }
              >
                <GenieWorkspace
                  onOpenAssessment={openAssessmentForm}
                  onNavigateTab={navigateToTab}
                />
              </Suspense>
            </div>

            {/* 3. FOUR OUTCOME-LED PILLARS + CASE PROOF */}
            <section className="bg-white py-16 sm:py-20 px-4 sm:px-6">
              <div className="mx-auto max-w-6xl space-y-10">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl space-y-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
                      Outcome-Driven Service Architecture
                    </span>
                    <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                      Four pillars built for measurable impact
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600">
                      We lead with business outcomes—resilience, capital velocity, strategic clarity, and transformation control—while deploying internal audits, ERM, vCFO, and ITGC as integrated mechanisms.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateToTab('services')}
                    className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-blue-400 hover:text-blue-800 md:self-auto"
                  >
                    Explore Detailed Pillar Scopes <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {ADVISORY_PILLARS.map((pillar) => {
                    const Icon = pillar.Icon;
                    const borderMap: Record<string, string> = {
                      blue: 'border-t-blue-700',
                      emerald: 'border-t-emerald-700',
                      indigo: 'border-t-indigo-700',
                      violet: 'border-t-violet-700',
                    };
                    const iconBgMap: Record<string, string> = {
                      blue: 'bg-blue-50 text-blue-700',
                      emerald: 'bg-emerald-50 text-emerald-700',
                      indigo: 'bg-indigo-50 text-indigo-700',
                      violet: 'bg-violet-50 text-violet-700',
                    };
                    return (
                      <article
                        key={pillar.id}
                        className={`navigalex-card flex flex-col justify-between rounded-2xl border-t-4 ${borderMap[pillar.accent]} p-6`}
                      >
                        <div className="space-y-4">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <span
                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBgMap[pillar.accent]}`}
                              >
                                <Icon className="h-5 w-5" />
                              </span>
                              <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                  {pillar.badge}
                                </span>
                                <h3 className="text-lg font-extrabold leading-snug text-slate-950">
                                  {pillar.title}
                                </h3>
                              </div>
                            </div>
                          </div>

                          <p className="text-sm font-semibold text-slate-800">
                            {pillar.outcomeHeadline}
                          </p>
                          <p className="text-xs leading-relaxed text-slate-600">
                            {pillar.outcomeSummary}
                          </p>

                          {/* Underlying Mechanisms (Subordinated Cleanly) */}
                          <div className="flex flex-wrap gap-1.5">
                            {pillar.mechanisms.map((mech) => (
                              <span
                                key={mech}
                                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                              >
                                {mech}
                              </span>
                            ))}
                          </div>

                          {/* Anonymised Proof Point */}
                          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5">
                            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                              <Award className="h-3.5 w-3.5" /> Anonymised Case Impact
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-700">
                              {pillar.anonymizedCaseSummary}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                          <div className="flex flex-wrap gap-1">
                            {pillar.regulatoryTags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              window.history.pushState(null, '', `/services?category=${pillar.id}`);
                              setActiveTab('services');
                            }}
                            className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-900"
                          >
                            View Pillar Scope <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 4. CROSS-DISCIPLINARY SYNERGY INTERACTIVE EXPLORER */}
            <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-20 px-4 sm:px-6">
              <div className="mx-auto max-w-6xl space-y-8">
                <div className="max-w-3xl space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-indigo-700">
                    Integrated Leadership Extension
                  </span>
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                    How vCFO Advisory, ERM, and PMO Governance reinforce each other
                  </h2>
                  <p className="text-sm text-slate-600">
                    Enterprise bottlenecks rarely sit in one silo. Select an integration pathway to see how our teams connect financial performance with risk and execution control.
                  </p>
                </div>

                <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-stretch">
                  <div className="space-y-3">
                    {SYNERGY_PATHWAYS.map((pathway) => {
                      const active = pathway.id === activeSynergy.id;
                      return (
                        <button
                          key={pathway.id}
                          type="button"
                          onClick={() => setActiveSynergyId(pathway.id)}
                          className={`w-full rounded-2xl border p-4 text-left transition ${
                            active
                              ? 'border-indigo-700 bg-indigo-700 text-white shadow-md'
                              : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider">
                            <span className="flex items-center gap-1.5">
                              <span>{pathway.from}</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                              <span>{pathway.to}</span>
                            </span>
                            <ChevronRight className="h-4 w-4 shrink-0" />
                          </div>
                          <p
                            className={`mt-1.5 text-sm font-semibold ${
                              active ? 'text-indigo-50' : 'text-slate-900'
                            }`}
                          >
                            {pathway.headline}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-col justify-between rounded-3xl border border-indigo-200 bg-white p-6 shadow-sm sm:p-8">
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-800">
                        <Layers className="h-3.5 w-3.5" />
                        {activeSynergy.from} + {activeSynergy.to}
                      </div>
                      <h3 className="text-2xl font-extrabold text-slate-950">
                        {activeSynergy.headline}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {activeSynergy.description}
                      </p>
                      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                          Boardroom &amp; Operational Outcome
                        </p>
                        <p className="mt-1 text-sm font-medium text-slate-800">
                          {activeSynergy.outcome}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                      <button
                        type="button"
                        onClick={() =>
                          openAssessmentForm(
                            `Cross-Pillar Briefing — ${activeSynergy.from} & ${activeSynergy.to}: ${activeSynergy.headline}`
                          )
                        }
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-800"
                      >
                        Scope This Integration <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          window.history.pushState(
                            null,
                            '',
                            `/services?service=${activeSynergy.recommendedModuleId}`
                          );
                          setActiveTab('services');
                        }}
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Inspect Anchor Engagement
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. BLIND BENCHMARK LEAD MAGNET + 4-STEP ENGAGEMENT CADENCE */}
            <section className="bg-white py-14 sm:py-20 px-4 sm:px-6">
              <div className="mx-auto max-w-6xl space-y-12">
                {/* Advisory-First Lead Magnet Banner */}
                <div className="grid gap-6 rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-950 to-blue-950 p-6 text-white sm:p-10 lg:grid-cols-[minmax(0,1.3fr)_auto] lg:items-center">
                  <div className="space-y-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-blue-200">
                      <BarChart3 className="h-3.5 w-3.5" /> Blind Executive Readiness Benchmark
                    </span>
                    <h2 className="text-2xl font-extrabold sm:text-3xl">
                      Benchmark your governance, cash, and PMO posture in 3 minutes
                    </h2>
                    <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                      Evaluate 6 operational dimensions without sharing sensitive records. Receive an instant readiness index and unlock a tailored 30-minute Practice Lead briefing.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                    <button
                      type="button"
                      onClick={() => navigateToTab('benchmarks')}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-blue-50 cursor-pointer"
                    >
                      Launch Blind Benchmark <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* 4-Step Cadence */}
                <div>
                  <div className="text-center mb-8">
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
                      Rigorous Governance Cadence
                    </span>
                    <h2 className="mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                      Discover → Scope → Deliver → Review
                    </h2>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      {
                        n: '01',
                        t: 'Discover',
                        d: 'Map bottlenecks, regulatory touchpoints, and executive stakeholders in a 30-minute briefing.',
                      },
                      {
                        n: '02',
                        t: 'Scope',
                        d: 'Agree written deliverables, evidence inputs, governance boundaries, and fixed commercials.',
                      },
                      {
                        n: '03',
                        t: 'Deliver',
                        d: 'Execute focused reviews, financial diagnostics, and control/PMO baseline remediation.',
                      },
                      {
                        n: '04',
                        t: 'Review & Embed',
                        d: 'Present board-ready findings and embed measurable 90-day ownership cadence.',
                      },
                    ].map((step) => (
                      <div
                        key={step.n}
                        className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                      >
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-xs font-extrabold text-white">
                          {step.n}
                        </span>
                        <h3 className="mt-3 text-base font-bold text-slate-950">{step.t}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{step.d}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ══════════════ ADVISORY PILLARS (SERVICES) ══════════════ */}
        {activeTab === 'services' && (
          <Suspense
            fallback={
              <div className="py-20 px-6 max-w-6xl mx-auto text-center text-sm text-slate-500">
                Loading Advisory Pillars…
              </div>
            }
          >
            <ServicesPage onInquiry={openAssessmentForm} onNavigateTab={navigateToTab} />
          </Suspense>
        )}

        {/* ══════════════ READINESS BENCHMARKS & DIAGNOSTICS ══════════════ */}
        {activeTab === 'benchmarks' && (
          <Suspense
            fallback={
              <div className="py-20 px-6 max-w-6xl mx-auto text-center text-sm text-slate-500">
                Loading Readiness Benchmarks…
              </div>
            }
          >
            <LiveAssessmentsPage visitorId={visitorId} onOpenAssessment={openAssessmentForm} />
          </Suspense>
        )}

        {/* ══════════════ HOW WE WORK ══════════════ */}
        {activeTab === 'how-it-works' && (
          <section className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-3xl space-y-3 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
                Transparent Advisory Execution
              </span>
              <h1 className="text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Clarity before commitment. Rigour in delivery.
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">
                Every engagement begins with structured executive scoping—confirming objectives, regulatory touchpoints (SOX, IFRS, US GAAP, ESG), deliverables, timeline, and fees in writing.
              </p>
            </div>

            <ol className="space-y-3">
              {[
                {
                  title: 'Run the Executive Scoping Engine or Blind Benchmark',
                  desc: 'Identify your priority operational bottleneck and generate a Tailored Diagnostic Summary without sharing confidential credentials.',
                },
                {
                  title: 'Complimentary 30-Minute Practice Lead Discovery Call',
                  desc: 'Pressure-test priorities, verify cross-pillar synergies (vCFO, ERM, PMO), and align on decision deadlines.',
                },
                {
                  title: 'Written Engagement Charter & Fixed Scope',
                  desc: 'Receive clear deliverables, evidence checklist, timing milestones, and fee structure prior to commencement.',
                },
                {
                  title: 'Execution & Committee-Grade Findings',
                  desc: 'We analyse supplied records, construct actionable models or control/RAID frameworks, and brief leadership on measurable next steps.',
                },
              ].map((step, index) => (
                <li
                  key={step.title}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-sm font-bold text-white">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h2 className="font-bold text-slate-950">{step.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => openAssessmentForm('Complimentary 30-Minute Discovery Call')}
                className="rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white hover:bg-blue-800"
              >
                Book an Executive Briefing
              </button>
              <button
                type="button"
                onClick={() => navigateToTab('benchmarks')}
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50"
              >
                Take Blind Readiness Benchmark
              </button>
            </div>
          </section>
        )}

        {/* ══════════════ ABOUT ══════════════ */}
        {activeTab === 'about' && (
          <section className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-3xl space-y-3 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
                About Navigalex
              </span>
              <h1 className="text-3xl font-extrabold text-slate-950 sm:text-4xl">
                An integrated corporate advisory &amp; governance partner
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">
                Navigalex bridges enterprise financial transformation, risk resilience, strategic decision governance, and transformation PMO—acting as a disciplined extension of the CFO and board office.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  title: 'Outcome-Led Precision',
                  desc: 'We lead with measurable capital efficiency, turnaround velocity, and control resilience rather than generic checklist reviews.',
                },
                {
                  title: 'Cross-Disciplinary Synergy',
                  desc: 'vCFO insight, ERM risk priorities, and PMO baseline governance operate inside one integrated engagement framework.',
                },
                {
                  title: 'Regulatory & Ethical Rigour',
                  desc: 'Engagements align cleanly with SOX, IFC, IFRS, US GAAP, ESG, and statutory compliance expectations, with explicit scope boundaries.',
                },
              ].map((card) => (
                <article
                  key={card.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <h2 className="text-base font-bold text-slate-950">{card.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.desc}</p>
                </article>
              ))}
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-extrabold text-slate-950">
                Standards &amp; Governance Frameworks Supported
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {REGULATORY_STANDARDS.map((std) => (
                  <div key={std.code} className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-sm font-bold text-blue-800">{std.code}</p>
                    <p className="mt-1 text-xs text-slate-600">{std.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ══════════════ BOOK BRIEFING (BRIEF SCHEDULING FLOW) ══════════════ */}
        {activeTab === 'contact' && (
          <section className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
            <div className="text-center space-y-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-blue-800">
                Complimentary 30-Minute Executive Briefing
              </span>
              <h1 className="text-3xl font-extrabold text-slate-950 sm:text-4xl">
                Schedule Your Practice Lead Discovery Call
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">
                Select a preferred time window and confirm your context. We review fit, regulatory priorities, and indicative scope before any formal engagement begins.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-9">
              {leadSubmitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-950">
                    Briefing Request Confirmed
                  </h2>
                  <p className="mx-auto max-w-md text-sm text-slate-600">
                    Thank you, {leadForm.name || 'Executive'}. A Practice Lead will confirm your{' '}
                    <strong>{selectedDate}</strong> ({selectedWindow}) {leadForm.contactMethod.toLowerCase()} slot via{' '}
                    <strong>{leadForm.email}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setLeadSubmitted(false)}
                    className="rounded-xl bg-slate-900 px-6 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    Schedule Another Briefing
                  </button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-6">
                  {leadSubmitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      {leadSubmitError}
                    </div>
                  )}

                  {/* Quick Scheduling Slot Selector */}
                  <div className="space-y-4 rounded-2xl border border-blue-200 bg-blue-50/40 p-4 sm:p-5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-900">
                      <Calendar className="h-4 w-4" /> Step 1 · Select Preferred 30-Minute Window
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-slate-700 mb-2">
                        Target business day
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {businessDays.map((day) => (
                          <button
                            key={day.iso}
                            type="button"
                            aria-pressed={selectedDate === day.label}
                            onClick={() => setSelectedDate(day.label)}
                            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                              selectedDate === day.label
                                ? 'border-blue-700 bg-blue-700 text-white'
                                : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                            }`}
                          >
                            {day.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-slate-700 mb-2">
                        <Clock className="mr-1 inline h-3.5 w-3.5" /> Time window (IST)
                      </span>
                      <div className="grid gap-2 sm:grid-cols-3">
                        {BRIEFING_TIME_WINDOWS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={selectedWindow === slot}
                            onClick={() => setSelectedWindow(slot)}
                            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                              selectedWindow === slot
                                ? 'border-blue-700 bg-blue-700 text-white'
                                : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Executive Contact Details */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lead-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Your Name *
                      </label>
                      <input
                        id="lead-name"
                        autoComplete="name"
                        type="text"
                        required
                        value={leadForm.name}
                        onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                        placeholder="Rajesh Sharma"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="lead-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Work Email *
                      </label>
                      <input
                        id="lead-email"
                        autoComplete="email"
                        type="email"
                        required
                        value={leadForm.email}
                        onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                        placeholder="rajesh@enterprise.com"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="lead-company" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Organisation (optional)
                      </label>
                      <input
                        id="lead-company"
                        autoComplete="organization"
                        type="text"
                        value={leadForm.company}
                        onChange={(e) => setLeadForm({ ...leadForm, company: e.target.value })}
                        placeholder="Apex Precision Engineering Ltd"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="lead-designation" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Role / Committee (optional)
                      </label>
                      <input
                        id="lead-designation"
                        autoComplete="organization-title"
                        type="text"
                        value={leadForm.designation}
                        onChange={(e) => setLeadForm({ ...leadForm, designation: e.target.value })}
                        placeholder="CFO / Managing Director / Audit Committee"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="lead-contact-method" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Briefing Format
                      </label>
                      <select
                        id="lead-contact-method"
                        value={leadForm.contactMethod}
                        onChange={(e) => setLeadForm({ ...leadForm, contactMethod: e.target.value })}
                      >
                        <option value="Video call">Video call (30 min)</option>
                        <option value="Phone">Phone consultation</option>
                        <option value="Email">Email summary first</option>
                        <option value="WhatsApp">WhatsApp</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="lead-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Phone / WhatsApp{' '}
                        {leadForm.contactMethod === 'Phone' || leadForm.contactMethod === 'WhatsApp'
                          ? '*'
                          : '(optional)'}
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        autoComplete="tel"
                        required={
                          leadForm.contactMethod === 'Phone' || leadForm.contactMethod === 'WhatsApp'
                        }
                        value={leadForm.phone}
                        onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lead-turnover" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Enterprise Revenue Scale (optional)
                    </label>
                    <select
                      id="lead-turnover"
                      value={leadForm.turnover}
                      onChange={(e) => setLeadForm({ ...leadForm, turnover: e.target.value })}
                    >
                      <option value="">Prefer not to disclose</option>
                      <option>&lt; ₹25 Cr</option>
                      <option>₹25 Cr – ₹100 Cr</option>
                      <option>₹100 Cr – ₹250 Cr</option>
                      <option>₹250 Cr+</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="lead-concern" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Tailored Diagnostic Summary / Briefing Agenda *
                    </label>
                    <textarea
                      id="lead-concern"
                      rows={4}
                      required
                      value={leadForm.primaryConcern}
                      onChange={(e) => setLeadForm({ ...leadForm, primaryConcern: e.target.value })}
                      placeholder="Outline your primary objective (e.g. working-capital optimisation, SOX/IFC readiness, or PMO baseline recovery)…"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={leadForm.consent}
                        onChange={(e) => setLeadForm({ ...leadForm, consent: e.target.checked })}
                        className="mt-1 h-4 w-4 rounded border-slate-400"
                      />
                      <span className="text-xs leading-relaxed text-slate-600">
                        I consent to Navigalex contacting me regarding this executive briefing. Do not share confidential financial credentials prior to NDA / written scope agreement.
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPrivacyModal(true)}
                      className="mt-2 text-xs font-semibold text-blue-700 underline underline-offset-2"
                    >
                      View data privacy notice
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={leadSubmitting}
                    className="w-full rounded-xl bg-blue-700 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-blue-800 disabled:opacity-60 cursor-pointer"
                  >
                    {leadSubmitting ? 'Confirming Request…' : 'Confirm 30-Minute Executive Briefing'}
                  </button>
                </form>
              )}
            </div>
          </section>
        )}
      </main>

      {/* ══════════════ REGULATORY BOUNDARIES & FOOTER ══════════════ */}
      <section className="border-t border-slate-800 bg-slate-900 px-4 py-10 text-slate-300 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-3">
          <div className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 shrink-0 text-blue-400" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Professional Governance &amp; Regulatory Boundaries
            </h3>
          </div>
          <p className="max-w-4xl text-xs leading-relaxed text-slate-400">
            Navigalex provides executive advisory across financial transformation (vCFO), enterprise risk management (ERM), internal controls, strategy, and PMO/IT governance within agreed written scopes. Alignments with SOX, IFC, IFRS, US GAAP, and ESG frameworks support management readiness; statutory audit opinions, legal representation, tax attestations, debt collection, and investment banking are outside scope unless separately contracted through licensed practitioners.
          </p>
        </div>
      </section>

      <footer className="border-t border-slate-800 bg-[#070d1d] px-4 py-10 text-xs text-slate-400 sm:px-6">
        <div className="mx-auto mb-8 grid max-w-6xl gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => navigateToTab('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700">
                <Shield className="h-4 w-4 text-white" />
              </span>
              <span className="text-sm font-bold text-white">NAVIGALEX</span>
            </button>
            <p className="leading-relaxed text-slate-400">
              Enterprise advisory, governance, risk, and financial transformation — acting as an integrated extension of your executive leadership.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-bold uppercase tracking-wider text-white">Navigation</h4>
            <ul className="space-y-2">
              {NAV_ITEMS.map(([tab, label]) => (
                <li key={tab}>
                  <button
                    type="button"
                    onClick={() => navigateToTab(tab)}
                    className="hover:text-white transition"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-bold uppercase tracking-wider text-white">Governance &amp; Legal</h4>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => setShowPrivacyModal(true)}
                  className="hover:text-white transition"
                >
                  Data Privacy Notice
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setShowGuardrailsModal(true)}
                  className="hover:text-white transition"
                >
                  Scope &amp; Regulatory Guardrails
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openAssessmentForm('Direct Consultation with Practice Lead')}
                  className="hover:text-white transition"
                >
                  Book Practice Lead Briefing
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Navigalex Corporate Advisory &amp; Governance. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5 text-[11px]">
            <MapPin className="h-3.5 w-3.5 text-blue-500" />
            <span>SOX · IFRS · US GAAP · ESG Aligned Advisory</span>
          </p>
        </div>
      </footer>

      {/* ══════════════ MODALS ══════════════ */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:p-5">
          <div className="my-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl space-y-4 sm:p-6">
            <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Data Privacy Notice</h3>
                <p className="text-xs text-slate-500">How Navigalex handles scoping &amp; briefing inquiries</p>
              </div>
            </div>
            <div className="space-y-3 text-xs leading-relaxed text-slate-700">
              <p>
                Information submitted via the Executive Briefing scheduler or Readiness Benchmarks is used exclusively to prepare for your discovery consultation and manage advisory inquiries.
              </p>
              <p>
                Please refrain from entering bank credentials, personal identity numbers, or unredacted proprietary agreements prior to formal NDA and written engagement confirmation.
              </p>
            </div>
            <div className="flex justify-end border-t border-slate-200 pt-4">
              <ModalCloseButton onClick={() => setShowPrivacyModal(false)} label="Close privacy policy" />
            </div>
          </div>
        </div>
      )}

      {showGuardrailsModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:p-5">
          <div className="my-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl space-y-4 sm:p-6">
            <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Scale className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Scope &amp; Regulatory Guardrails</h3>
                <p className="text-xs text-slate-500">Advisory boundaries and professional independence</p>
              </div>
            </div>
            <div className="space-y-3 text-xs leading-relaxed text-slate-700">
              <p>
                Navigalex advisory engagements deliver operational, financial, risk, and PMO governance insights within an agreed written scope.
              </p>
              <p>
                Statutory audit opinions, formal legal representation, tax attestations, regulated investment advice, and credit approvals remain outside scope unless executed by separately authorised professionals.
              </p>
            </div>
            <div className="flex justify-end border-t border-slate-200 pt-4">
              <ModalCloseButton onClick={() => setShowGuardrailsModal(false)} label="Close regulatory guardrails" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
