import React, { useEffect, useMemo, useRef, useState, lazy, Suspense } from 'react';
import {
  ArrowRight,
  Check,
  Lock,
  Menu,
  MessageCircle,
  Scale,
  Shield,
  X,
} from 'lucide-react';
import ModalCloseButton from './components/ModalCloseButton';
import { BRIEFING_TIME_WINDOWS, getNextBusinessDays } from './lib/advisoryFramework';

const GenieWorkspace = lazy(() => import('./components/GenieWorkspace'));
const AdminPanel = lazy(() => import('./components/AdminPanel'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const LiveAssessmentsPage = lazy(() => import('./pages/LiveAssessmentsPage'));
const MSME43BChecker = lazy(() => import('./components/MSME43BChecker'));
const InstantReports = lazy(() => import('./components/InstantReports'));

type AppTab =
  | 'home'
  | 'services'
  | 'benchmarks'
  | 'msme-check'
  | 'instant-reports'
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
    pathname.startsWith('/live-tools')
  ) {
    return 'benchmarks';
  }
  if (pathname === '/43b-h-check' || pathname.startsWith('/43b-h-check')) return 'msme-check';
  if (pathname === '/instant-reports' || pathname.startsWith('/instant-reports')) return 'instant-reports';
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
  ['services', 'Services'],
  ['msme-check', '43B(h) Check'],
  ['instant-reports', 'Instant Reports'],
  ['benchmarks', 'Readiness Check'],
  ['how-it-works', 'How We Work'],
  ['about', 'About'],
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(resolveActiveTabFromLocation);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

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
    const pageLabel = NAV_ITEMS.find(([tab]) => tab === activeTab)?.[1] ?? (activeTab === 'admin' ? 'Admin' : 'Request a scoping call');
    document.title = activeTab === 'home' ? 'Navigalex | Cash & compliance help for Indian businesses' : pageLabel + ' | Navigalex';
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

  /* ─── Brief Scheduling State ─── */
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
  const [leadInquiryId, setLeadInquiryId] = useState<string | null>(null);
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSubmitError, setLeadSubmitError] = useState('');
  const leadErrorRef = useRef<HTMLDivElement>(null);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showGuardrailsModal, setShowGuardrailsModal] = useState(false);

  useEffect(() => {
    const modalOpen = Boolean(showPrivacyModal || showGuardrailsModal);
    if (!modalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const closeButton = document.querySelector<HTMLButtonElement>('[data-policy-dialog] button');
    closeButton?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab' && closeButton) {
        event.preventDefault();
        closeButton.focus();
      }
      if (event.key !== 'Escape') return;
      if (showPrivacyModal) setShowPrivacyModal(false);
      else if (showGuardrailsModal) setShowGuardrailsModal(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [showPrivacyModal, showGuardrailsModal]);

  const navigateToTab = (tab: string) => {
    const resolved: AppTab =
      tab === 'live-tools'
        ? 'benchmarks'
        : tab === '43b-h-check'
          ? 'msme-check'
          : (tab as AppTab);
    const paths: Record<AppTab, string> = {
      home: '/',
      services: '/services',
      benchmarks: '/benchmarks',
      'msme-check': '/43b-h-check',
      'instant-reports': '/instant-reports',
      'how-it-works': '/how-it-works',
      about: '/about',
      contact: '/contact',
      admin: '/admin',
    };
    const nextPath = paths[resolved];
    if (resolved === 'services' && activeTab === 'services' && window.location.search) {
      window.location.assign('/services');
      return;
    }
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
    setLeadInquiryId(null);
    setLeadSubmitError('');
    setMobileMenuOpen(false);
    setShowPrivacyModal(false);
    setShowGuardrailsModal(false);
    window.history.pushState(null, '', '/contact');
    setActiveTab('contact');
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const scrollLeadErrorIntoView = () => {
    window.requestAnimationFrame(() => {
      leadErrorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadSubmitError('');
    if (!leadForm.consent) {
      setLeadSubmitError('Please tick the contact consent box before booking.');
      scrollLeadErrorIntoView();
      return;
    }
    setLeadSubmitting(true);
    try {
      const preferredSlot = `${selectedDate} · ${selectedWindow}`;
      const formattedConcern = [
        `Preferred 30-Min Call: ${preferredSlot} (${leadForm.contactMethod})`,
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
          data.error || 'We could not send your request just now. Please try again.'
        );
      }
      setLeadInquiryId(typeof data.inquiryId === 'string' ? data.inquiryId : null);
      setLeadSubmitted(true);
    } catch (err) {
      setLeadSubmitError(
        err instanceof Error
          ? err.message
          : 'We could not send your request just now. Please try again.'
      );
      scrollLeadErrorIntoView();
    } finally {
      setLeadSubmitting(false);
    }
  };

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
      {/* Slim Top Scroll Line */}
      <div className="fixed top-0 left-0 right-0 h-0.5 z-[100] bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#1438f5] transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ══════════════ LIGHT CLEAN HEADER ══════════════ */}
      <header className="sticky top-0 z-50 border-b border-[#e4eaf8] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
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
                Cash &amp; Compliance
              </span>
            </span>
          </button>

          <nav className="hidden xl:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_ITEMS.map(([tab, label]) => (
              <button
                key={tab + '-' + label}
                type="button"
                onClick={() => navigateToTab(tab)}
                aria-current={activeTab === tab ? 'page' : undefined}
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
            <button
              type="button"
              onClick={() => openAssessmentForm('Free 30-minute cash & compliance review call')}
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#ffb020] px-4 py-2 text-xs font-bold text-[#0b1536] transition hover:bg-[#f59e0b] sm:px-5 sm:text-sm cursor-pointer whitespace-nowrap"
            >
              <span className="sm:hidden">Free call</span>
              <span className="hidden sm:inline">Book a free call</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
              className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d5dff5] bg-white text-[#0b1536]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-[#e4eaf8] bg-white px-4 py-4 shadow-lg">
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {NAV_ITEMS.map(([tab, label]) => (
                <button
                  key={tab + '-' + label}
                  type="button"
                  onClick={() => navigateToTab(tab)}
                aria-current={activeTab === tab ? 'page' : undefined}
                  className={`min-h-11 rounded-xl px-4 py-2.5 text-left text-sm font-medium ${
                    activeTab === tab
                      ? 'bg-[#eef2ff] text-[#1438f5] font-semibold'
                      : 'text-slate-700 hover:bg-[#f6f8ff]'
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
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#dce4f8] bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#1438f5] hover:text-[#1438f5]"
            >
              <MessageCircle className="h-3.5 w-3.5" /> Back to home
            </button>
          </div>
        )}

        {/* ══════════════ HOME PAGE (LIGHT & UNCLUTTERED) ══════════════ */}
        {activeTab === 'home' && (
          <>
            {/* 1. HERO */}
            <section className="spaceship-hero-glow border-b border-[#e8eefb] px-4 py-10 sm:px-6 sm:py-16">
              <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#1438f5]">
                    Cash &amp; compliance help for Indian businesses up to&nbsp;₹100&nbsp;Cr
                  </p>
                  <h1 className="mt-4 text-[22px] font-medium tracking-tight text-[#0b1536] sm:text-[32px] leading-[1.3]">
                    Get paid on time. Pass the bank&apos;s review.{' '}
                    <span className="text-[#be185d]">Stay clear of 43B(h).</span>
                  </h1>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                    Fixed-price checks and reports for Indian business owners. See the key numbers free, pay only if you want the PDF, and ask a founder to review it with you.
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <button
                      type="button"
                      onClick={() => navigateToTab('msme-check')}
                      className="inline-flex w-full sm:w-auto min-h-12 items-center justify-center gap-2 rounded-full bg-[#ffb020] px-7 py-3 text-sm font-bold text-[#0b1536] transition hover:bg-[#f59e0b] cursor-pointer"
                    >
                      Check your 43B(h) exposure <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateToTab('instant-reports')}
                      className="inline-flex w-full sm:w-auto min-h-12 items-center justify-center rounded-full border border-[#cfdafa] bg-white px-7 py-3 text-sm font-semibold text-[#0b1536] transition hover:border-[#1438f5] hover:text-[#1438f5] cursor-pointer"
                    >
                      See instant reports
                    </button>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#dce4f8] bg-white p-6 sm:p-7 space-y-4 shadow-[0_18px_45px_-28px_rgba(20,56,245,0.22)]">
                  <div>
                    <p className="text-xs font-bold text-[#1438f5]">60-second blind-spot check</p>
                    <h2 className="mt-1 text-lg font-extrabold text-[#0b1536]">
                      What could be silently costing you cash?
                    </h2>
                  </div>
                  <div className="space-y-2.5 border-y border-[#eef2fb] py-4 text-sm">
                    {[
                      {
                        title: 'Hidden 43B(h) tax disallowance',
                        prompt: 'Which supplier bills past 45 days could cost your tax deduction?',
                        tab: 'msme-check',
                      },
                      {
                        title: 'Unclaimed overdue interest',
                        prompt: 'How much statutory interest do late-paying buyers owe you right now?',
                        tab: 'instant-reports',
                      },
                      {
                        title: 'Bank & renewal red flags',
                        prompt: 'Would your GST, tax & repayment numbers pass a lender review today?',
                        tab: 'benchmarks',
                      },
                    ].map((item) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => navigateToTab(item.tab)}
                        className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-[#eef2fb] bg-[#f9fbff] px-4 py-3 text-left transition hover:border-[#1438f5] hover:bg-[#eef2ff]/60 cursor-pointer"
                      >
                        <div>
                          <p className="font-bold text-[#0b1536] group-hover:text-[#1438f5]">{item.title}</p>
                          <p className="mt-0.5 text-xs text-slate-600">{item.prompt}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#1438f5] transition-transform group-hover:translate-x-0.5" />
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-slate-500">
                    See your key numbers free on screen — no signup or sensitive uploads needed.
                  </p>
                </div>
              </div>
            </section>

            {/* 2. THREE PROBLEMS WE SOLVE */}
            <section className="bg-white py-16 sm:py-20 px-4 sm:px-6">
              <div className="mx-auto max-w-6xl space-y-10">
                <div className="max-w-xl">
                  <p className="text-xs font-bold text-[#1438f5]">Where we help</p>
                  <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[#0b1536]">
                    Which problem is costing you money?
                  </h2>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                  {[
                    {
                      badge: 'Suppliers',
                      title: 'Pay small suppliers on time',
                      desc: 'Screen supplier invoices against the 45-day rule. See interest owed and which dues may lose their tax deduction at year-end.',
                      cta: 'Run the 43B(h) check',
                      tab: 'msme-check',
                    },
                    {
                      badge: 'Customers',
                      title: 'Chase what customers owe you',
                      desc: 'Interest calculation, a ready follow-up letter and an evidence checklist for up to 20 overdue invoices.',
                      cta: 'Get the follow-up pack',
                      tab: 'instant-reports',
                    },
                    {
                      badge: 'Lenders',
                      title: 'Get your loan file ready',
                      desc: 'Debt-service strength, red flags to fix first and the document checklist lenders usually ask for.',
                      cta: 'Get the loan snapshot',
                      tab: 'instant-reports',
                    },
                  ].map((card) => (
                    <article
                      key={card.title}
                      className="navigalex-card flex flex-col justify-between rounded-2xl p-6"
                    >
                      <div className="space-y-3">
                        <span className="text-xs font-bold text-[#1438f5]">{card.badge}</span>
                        <h3 className="text-xl font-extrabold text-[#0b1536]">{card.title}</h3>
                        <p className="text-sm leading-relaxed text-slate-600">{card.desc}</p>
                      </div>
                      <div className="mt-5 border-t border-[#eef2fb] pt-4">
                        <button
                          type="button"
                          onClick={() => navigateToTab(card.tab)}
                          className="text-xs font-bold text-[#1438f5] hover:underline"
                        >
                          {card.cta} →
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="flex flex-col gap-4 rounded-2xl border border-[#dce4f8] bg-[#f7f9ff] p-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-2xl text-sm text-slate-700">
                    Not sure where to start? Walk through your supplier dues, overdue invoices, or bank file on a free 30-minute call and leave with a clear action plan.
                  </p>
                  <button
                    type="button"
                    onClick={() => openAssessmentForm('Done-with-you support: cash, collections, loan file or year-end payment review')}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#ffb020] px-6 py-3 text-sm font-bold text-[#0b1536] hover:bg-[#f59e0b] cursor-pointer"
                  >
                    Book a free review call <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </section>

            {/* 2. GUIDED SCOPING ENGINE (FINANCIAL GENIE) */}
            <div id="executive-diagnostic" className="bg-[#f7f9ff] border-b border-[#e8eefb]">
              <Suspense
                fallback={
                  <div className="min-h-[360px] flex items-center justify-center text-sm text-slate-500">
                    Opening Financial Genie…
                  </div>
                }
              >
                <GenieWorkspace
                  onOpenAssessment={openAssessmentForm}
                  onNavigateTab={navigateToTab}
                />
              </Suspense>
            </div>

            {/* 5. LIGHT READINESS CHECK BANNER & SIMPLE PROCESS */}
            <section className="bg-white py-16 px-4 sm:px-6">
              <div className="mx-auto max-w-6xl space-y-12">
                <div className="spaceship-banner-light flex flex-col gap-6 rounded-3xl border border-[#dce4f8] p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-xl space-y-2">
                    <p className="text-xs font-bold text-[#1438f5]">Free self-check</p>
                    <h2 className="text-2xl font-extrabold text-[#0b1536] sm:text-3xl">
                      Want a quick benchmark before we talk?
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600">
                      Take our 3-minute blind readiness check across payments, lenders and cash. No sensitive figures needed.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateToTab('benchmarks')}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#ffb020] px-6 py-3 text-sm font-bold text-[#0b1536] hover:bg-[#f59e0b] lg:self-auto"
                  >
                    Launch Readiness Check <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

              </div>
            </section>
          </>
        )}

        {/* ══════════════ SERVICES ══════════════ */}
        {activeTab === 'services' && (
          <Suspense
            fallback={
              <div className="py-20 px-6 max-w-6xl mx-auto text-center text-sm text-slate-500">
                Loading services…
              </div>
            }
          >
            <ServicesPage onInquiry={openAssessmentForm} />
          </Suspense>
        )}

        {/* ══════════════ READINESS CHECKS ══════════════ */}
        {activeTab === 'benchmarks' && (
          <Suspense
            fallback={
              <div className="py-20 px-6 max-w-6xl mx-auto text-center text-sm text-slate-500">
                Loading readiness tools…
              </div>
            }
          >
            <LiveAssessmentsPage visitorId={visitorId} onOpenAssessment={openAssessmentForm} />
          </Suspense>
        )}

        {/* ══════════════ 43B(h) CHECK ══════════════ */}
        {activeTab === 'msme-check' && (
          <Suspense
            fallback={
              <div className="py-20 px-6 max-w-6xl mx-auto text-center text-sm text-slate-500">
                Loading the 43B(h) check…
              </div>
            }
          >
            <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
              <MSME43BChecker />
            </section>
          </Suspense>
        )}

        {/* ══════════════ INSTANT REPORTS ══════════════ */}
        {activeTab === 'instant-reports' && (
          <Suspense
            fallback={
              <div className="py-20 px-6 max-w-6xl mx-auto text-center text-sm text-slate-500">
                Loading instant reports…
              </div>
            }
          >
            <InstantReports onNavigateTab={navigateToTab} />
          </Suspense>
        )}

        {/* ══════════════ HOW WE WORK ══════════════ */}
        {activeTab === 'how-it-works' && (
          <section className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
            <div className="space-y-3 text-center">
              <p className="text-xs font-bold text-[#1438f5]">How We Work</p>
              <h1 className="text-3xl font-extrabold text-[#0b1536] sm:text-4xl">
                Straightforward from day one
              </h1>
              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600">
                Scope, timeline and fees are confirmed in writing before any paid work starts. Every report and review is checked by a founder.
              </p>
            </div>

            <ol className="space-y-3">
              {[
                {
                  title: 'Start with a free check',
                  desc: 'Run the 43B(h) check, the loan snapshot or the 3-minute readiness check. Key numbers show free on screen.',
                },
                {
                  title: 'Get the PDF or book a review call',
                  desc: 'Download the instant report, or book a free 30-minute call to walk through the numbers with a founder.',
                },
                {
                  title: 'Agree on scope, timing and fees',
                  desc: 'Review deliverables, timeline, and exactly what information is needed from your team.',
                },
                {
                  title: 'Deliver & hand over',
                  desc: 'We produce the agreed outputs, walk your leaders through findings, and leave clear owners behind.',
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
            <button
              type="button"
              onClick={() => openAssessmentForm('Free 30-minute scoping call (from How We Work)')}
              className="inline-flex min-h-11 items-center rounded-full bg-[#ffb020] px-5 text-sm font-bold text-[#0b1536] hover:bg-[#f59e0b] cursor-pointer"
            >
              Book a free review call
            </button>
          </section>
        )}

        {/* ══════════════ ABOUT ══════════════ */}
        {activeTab === 'about' && (
          <section className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
            <div className="space-y-3 text-center">
              <p className="text-xs font-bold text-[#1438f5]">About Navigalex</p>
              <h1 className="text-3xl font-extrabold text-[#0b1536] sm:text-4xl">
                Practical cash and compliance help for Indian businesses
              </h1>
              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600">
                Navigalex helps owners of Indian micro, small and mid-sized businesses collect what they are owed, pay suppliers without tax surprises and prepare for lenders, with fixed prices and founder-reviewed output.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  title: 'Plain-spoken & fixed-price',
                  desc: 'You see the price and the turnaround before you start. No jargon-heavy reports.',
                },
                {
                  title: 'Built for Indian rules',
                  desc: 'Section 43B(h), MSMED Act interest, Udyam registration and lender document norms are built into the tools.',
                },
                {
                  title: 'Clear scope limits',
                  desc: 'Our output is screening and preparation. Audits, tax filings, legal notices and loan applications stay with your CA, advocate and lender.',
                },
              ].map((card) => (
                <article
                  key={card.title}
                  className="rounded-2xl border border-[#e3eaf9] bg-white p-5"
                >
                  <h2 className="text-base font-bold text-[#0b1536]">{card.title}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{card.desc}</p>
                </article>
              ))}
            </div>
            <button
              type="button"
              onClick={() => navigateToTab('services')}
              className="inline-flex min-h-11 items-center font-bold text-[#1438f5] underline cursor-pointer"
            >
              Explore services
            </button>
          </section>
        )}

        {/* ══════════════ BOOK BRIEFING ══════════════ */}
        {activeTab === 'contact' && (
          <section className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
            <div className="text-center space-y-2">
              <p className="text-xs font-bold text-[#1438f5]">
                Free 30-minute review
              </p>
              <h1 className="text-3xl font-extrabold text-[#0b1536] sm:text-4xl">
                Book your free review call
              </h1>
              <p className="text-sm text-slate-600">
                Pick a time window and tell us briefly what is on your plate.
              </p>
            </div>

            <div className="rounded-3xl border border-[#dce4f8] bg-white p-6 shadow-sm sm:p-8">
              {leadSubmitted ? (
                <div className="py-8 text-center space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eef2ff] text-[#1438f5]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-extrabold text-[#0b1536]">
                    Thanks — your briefing request is in
                  </h2>
                  {leadInquiryId && (
                    <p className="text-xs font-semibold text-[#1438f5]">
                      Reference: {leadInquiryId}
                    </p>
                  )}
                  <p className="mx-auto max-w-md text-sm text-slate-600">
                    We will confirm your{' '}
                    {leadForm.contactMethod === 'Video call'
                      ? '30-minute video call'
                      : leadForm.contactMethod === 'Phone'
                        ? 'phone call'
                        : leadForm.contactMethod === 'WhatsApp'
                          ? 'WhatsApp update'
                          : 'email reply'}{' '}
                    for <strong>{selectedDate}</strong> ({selectedWindow}) via{' '}
                    <strong>{leadForm.email}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setLeadSubmitted(false);
                      setLeadInquiryId(null);
                    }}
                    className="rounded-full border border-[#d5dff5] px-5 py-2 text-xs font-semibold text-[#0b1536] cursor-pointer"
                  >
                    Book another slot
                  </button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-5">
                  {leadSubmitError && (
                    <div
                      ref={leadErrorRef}
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      {leadSubmitError}
                    </div>
                  )}

                  {/* Quick Time Selector */}
                  <div className="space-y-3 rounded-2xl border border-[#e3eaf9] bg-[#f7f9ff] p-4">
                    <p className="text-xs font-bold text-[#0b1536]">
                      1. Preferred 30-minute slot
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

                  {/* Contact Inputs */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lead-name" className="mb-1 block text-xs font-semibold text-[#0b1536]">
                        Name *
                      </label>
                      <input
                        id="lead-name"
                        autoComplete="name"
                        type="text"
                        required
                        value={leadForm.name}
                        onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                        placeholder="Rajesh Sharma"
                        className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="lead-email" className="mb-1 block text-xs font-semibold text-[#0b1536]">
                        Work email *
                      </label>
                      <input
                        id="lead-email"
                        autoComplete="email"
                        type="email"
                        required
                        value={leadForm.email}
                        onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                        placeholder="rajesh@company.com"
                        className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="lead-contact-method" className="mb-1 block text-xs font-semibold text-[#0b1536]">
                        Call format
                      </label>
                      <select
                        id="lead-contact-method"
                        value={leadForm.contactMethod}
                        onChange={(e) => setLeadForm({ ...leadForm, contactMethod: e.target.value })}
                      >
                        <option value="Video call">Video call (30 min)</option>
                        <option value="Phone">Phone call</option>
                        <option value="Email">Email reply first</option>
                        <option value="WhatsApp">WhatsApp</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="lead-phone" className="mb-1 block text-xs font-semibold text-[#0b1536]">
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
                        className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <details className="rounded-xl border border-[#e3eaf9] p-4">
                    <summary className="cursor-pointer text-sm font-semibold">Add company details (optional)</summary>
                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lead-company" className="mb-1 block text-xs font-semibold text-[#0b1536]">
                        Company (optional)
                      </label>
                      <input
                        id="lead-company"
                        autoComplete="organization"
                        type="text"
                        value={leadForm.company}
                        onChange={(e) => setLeadForm({ ...leadForm, company: e.target.value })}
                        placeholder="Apex Engineering Ltd"
                        className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="lead-designation" className="mb-1 block text-xs font-semibold text-[#0b1536]">
                        Role (optional)
                      </label>
                      <input
                        id="lead-designation"
                        autoComplete="organization-title"
                        type="text"
                        value={leadForm.designation}
                        onChange={(e) => setLeadForm({ ...leadForm, designation: e.target.value })}
                        placeholder="CFO / Managing Director"
                        className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
                      />
                    </div>
                  <div>
                    <label htmlFor="lead-turnover" className="mb-1 block text-xs font-semibold text-[#0b1536]">
                      Annual revenue (optional)
                    </label>
                    <select
                      id="lead-turnover"
                      value={leadForm.turnover}
                      onChange={(e) => setLeadForm({ ...leadForm, turnover: e.target.value })}
                    >
                      <option value="">Prefer not to say</option>
                      <option>&lt; ₹25 Cr</option>
                      <option>₹25 Cr – ₹100 Cr</option>
                      <option>₹100 Cr – ₹250 Cr</option>
                      <option>₹250 Cr+</option>
                    </select>
                  </div>

                    </div>
                  </details>

                  <div>
                    <label htmlFor="lead-concern" className="mb-1 block text-xs font-semibold text-[#0b1536]">
                      What would you like to discuss? *
                    </label>
                    <textarea
                      id="lead-concern"
                      rows={4}
                      required
                      value={leadForm.primaryConcern}
                      onChange={(e) => setLeadForm({ ...leadForm, primaryConcern: e.target.value })}
                      placeholder="What decision or problem should we focus on?"
                      className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] p-3.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={leadForm.consent}
                        onChange={(e) => {
                          setLeadForm({ ...leadForm, consent: e.target.checked });
                          if (e.target.checked && leadSubmitError) setLeadSubmitError('');
                        }}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300"
                      />
                      <span className="text-xs text-slate-600">
                        I agree to Navigalex contacting me about this briefing. Please do not share confidential records until scope and NDA terms are agreed.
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

                  {leadSubmitError && (
                    <p role="status" className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800">
                      {leadSubmitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={leadSubmitting}
                    className="w-full rounded-full bg-[#ffb020] py-3.5 text-sm font-bold text-[#0b1536] transition hover:bg-[#f59e0b] disabled:opacity-60 cursor-pointer"
                  >
                    {leadSubmitting ? 'Sending request…' : 'Confirm 30-Minute Briefing'}
                  </button>
                </form>
              )}
            </div>
          </section>
        )}
      </main>

      {/* ══════════════ LIGHT EDITORIAL FOOTER ══════════════ */}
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
                Cash and compliance help for Indian businesses up to ₹100 Cr: late payments, 43B(h), loan files and weekly cash.
              </p>
            </div>

            <div>
              <h4 className="mb-2.5 font-bold text-[#0b1536]">Pages</h4>
              <ul className="space-y-1.5">
                {NAV_ITEMS.map(([tab, label]) => (
                  <li key={tab}>
                    <button
                      type="button"
                      onClick={() => navigateToTab(tab)}
                aria-current={activeTab === tab ? 'page' : undefined}
                      className="hover:text-[#1438f5] transition"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-2.5 font-bold text-[#0b1536]">Terms &amp; Contact</h4>
              <ul className="space-y-1.5">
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
                <li>
                  <button
                    type="button"
                    onClick={() => openAssessmentForm('Direct conversation with a practice lead')}
                    className="hover:text-[#1438f5] transition cursor-pointer"
                  >
                    Book a free review call
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#e4eaf8] pt-5 flex flex-col justify-between gap-2 text-[11px] text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} Navigalex. All rights reserved.</p>
            <p>
              Screening and preparation within a written scope. Not statutory audit, legal advice, tax filing or loan arranging.
            </p>
          </div>
        </div>
      </footer>

      {/* ══════════════ MODALS ══════════════ */}
      {showPrivacyModal && (
        <div role="dialog" aria-modal="true" aria-label="Data Privacy Notice" data-policy-dialog className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-xs">
          <div className="my-auto w-full max-w-xl rounded-2xl border border-[#dce4f8] bg-white p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-3 border-b border-[#eef2fb] pb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef2ff] text-[#1438f5]">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0b1536]">Data Privacy Notice</h3>
                <p className="text-xs text-slate-500">How we handle briefing requests</p>
              </div>
            </div>
            <div className="space-y-2.5 text-xs leading-relaxed text-slate-600">
              <p>
                Details submitted through our briefing form or readiness checks are used solely to arrange your call and prepare relevant discussion points.
              </p>
              <p>
                Avoid sharing bank logins, sensitive personal IDs, or confidential agreements before written scope and NDA terms are in place.
              </p>
            </div>
            <div className="flex justify-end border-t border-[#eef2fb] pt-3">
              <ModalCloseButton onClick={() => setShowPrivacyModal(false)} label="Close privacy policy" />
            </div>
          </div>
        </div>
      )}

      {showGuardrailsModal && (
        <div role="dialog" aria-modal="true" aria-label="Scope Boundaries" data-policy-dialog className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-xs">
          <div className="my-auto w-full max-w-xl rounded-2xl border border-[#dce4f8] bg-white p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-3 border-b border-[#eef2fb] pb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eef2ff] text-[#1438f5]">
                <Scale className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0b1536]">Scope Boundaries</h3>
                <p className="text-xs text-slate-500">Advisory scope and exclusions</p>
              </div>
            </div>
            <div className="space-y-2.5 text-xs leading-relaxed text-slate-600">
              <p>
                Navigalex delivers practical finance, back-office operations, risk, strategy, PMO, and IT/web development within a written engagement scope.
              </p>
              <p>
                Statutory audits, legal representation, tax attestations, credit approvals, and regulated investment advice are outside scope unless carried out by separately authorised professionals.
              </p>
            </div>
            <div className="flex justify-end border-t border-[#eef2fb] pt-3">
              <ModalCloseButton onClick={() => setShowGuardrailsModal(false)} label="Close regulatory guardrails" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
