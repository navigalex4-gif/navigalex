import React, { useEffect, useMemo, useState, lazy, Suspense } from 'react';
import {
  ArrowRight,
  Ban,
  Calculator,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Lock,
  Mail,
  Menu,
  MessageCircle,
  Scale,
  Shield,
  Users,
  X,
} from 'lucide-react';
import ModalCloseButton from './components/ModalCloseButton';
import GenieWorkspace from './components/GenieWorkspace';
import ServicesPage from './pages/ServicesPage';
import LiveAssessmentsPage from './pages/LiveAssessmentsPage';
import {
  ADVISORY_MODULES,
  ADVISORY_PILLARS,
  ANTI_SCOPE_LIST,
  BRIEFING_TIME_WINDOWS,
  BUYER_FAQS,
  FOUNDER_POD_ROLES,
  getNextBusinessDays,
  INSTANT_PACKS,
  SME_PROOF_PILLS,
  SYNERGY_PATHWAYS,
} from './lib/advisoryFramework';
import {
  buildWhatsAppHref,
  DEFAULT_HEALTH_STATE,
  type PublicHealthState,
} from './lib/siteConfig';

const AdminPanel = lazy(() => import('./components/AdminPanel'));

type AppTab =
  | 'home'
  | 'services'
  | 'pricing'
  | 'benchmarks'
  | 'how-it-works'
  | 'about'
  | 'contact'
  | 'admin'
  | 'not-found';

function resolveActiveTabFromLocation(): AppTab {
  if (typeof window === 'undefined') return 'home';
  const pathname = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const search = new URLSearchParams(window.location.search);
  if (
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    search.has('admin') ||
    window.location.hash.includes('admin')
  ) {
    return 'admin';
  }
  if (
    pathname === '/benchmarks' ||
    pathname === '/live-tools' ||
    pathname === '/instant-reports' ||
    pathname === '/43b-h-check'
  ) {
    return 'benchmarks';
  }
  if (pathname === '/services' || search.has('persona')) return 'services';
  if (pathname === '/pricing') return 'pricing';
  if (pathname === '/how-it-works') return 'how-it-works';
  if (pathname === '/about') return 'about';
  if (pathname === '/contact') return 'contact';
  if (pathname === '/') return 'home';
  return 'not-found';
}

const NAV_ITEMS: Array<[Exclude<AppTab, 'admin' | 'contact' | 'not-found'>, string, string]> = [
  ['home', 'Home', '/'],
  ['services', 'Services', '/services'],
  ['pricing', 'Pricing', '/pricing'],
  ['benchmarks', 'Free Tools', '/benchmarks'],
  ['how-it-works', 'How We Work', '/how-it-works'],
  ['about', 'About', '/about'],
];

const TAB_PATHS: Record<Exclude<AppTab, 'not-found'>, string> = {
  home: '/',
  services: '/services',
  pricing: '/pricing',
  benchmarks: '/benchmarks',
  'how-it-works': '/how-it-works',
  about: '/about',
  contact: '/contact',
  admin: '/admin',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(resolveActiveTabFromLocation);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSynergyId, setActiveSynergyId] = useState<string>(SYNERGY_PATHWAYS[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [healthState, setHealthState] = useState<PublicHealthState>(DEFAULT_HEALTH_STATE);
  const [copiedBriefFallback, setCopiedBriefFallback] = useState(false);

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
    let active = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.integrations) return;
        setHealthState({
          integrations: {
            inquiryEmailConfigured: Boolean(data.integrations.inquiryEmailConfigured),
            aiProviderConfigured: Boolean(data.integrations.aiProviderConfigured),
            cashfreeConfigured: Boolean(data.integrations.cashfreeConfigured),
            adminConfigured: Boolean(data.integrations.adminConfigured),
          },
          publicContact: data.publicContact || {},
        });
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleLocationChange = () => setActiveTab(resolveActiveTabFromLocation());
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  useEffect(() => {
    const navMatch = NAV_ITEMS.find(([tab]) => tab === activeTab)?.[1];
    const pageLabel =
      navMatch ??
      (activeTab === 'admin'
        ? 'Admin'
        : activeTab === 'not-found'
        ? 'Page not found'
        : 'Book a 20-Min Founder Call');
    document.title =
      activeTab === 'home'
        ? 'Navigalex | Indian SME Bank Credit, Cash Recovery & Fractional Finance'
        : `${pageLabel} | Navigalex`;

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
    if (activeTab === 'admin' || activeTab === 'not-found') return;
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

  /* ─── Booking State ─── */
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
    const resolved: Exclude<AppTab, 'not-found'> =
      tab === 'live-tools' || tab === 'instant-reports' || tab === '43b-h-check'
        ? 'benchmarks'
        : ((tab in TAB_PATHS ? tab : 'home') as Exclude<AppTab, 'not-found'>);
    const nextPath = TAB_PATHS[resolved];
    if (resolved === 'services' && activeTab === 'services' && window.location.search) {
      window.history.pushState(null, '', '/services');
      setActiveTab('services');
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      return;
    }
    const currentUrl = window.location.pathname + window.location.search;
    const keepDeepLink =
      (resolved === 'services' && window.location.pathname.toLowerCase().startsWith('/services')) ||
      (resolved === 'benchmarks' && window.location.search.includes('tool='));
    if (nextPath && !keepDeepLink && currentUrl !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    setActiveTab(resolved);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const openBenchmarkTool = (tool: string) => {
    window.history.pushState(null, '', `/benchmarks?tool=${tool}`);
    setActiveTab('benchmarks');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const openServiceDetail = (serviceId: string) => {
    window.history.pushState(null, '', `/services?service=${serviceId}`);
    setActiveTab('services');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const openAssessmentForm = (concern?: string) => {
    if (concern) {
      setLeadForm((prev) => ({ ...prev, primaryConcern: concern }));
    }
    setLeadSubmitted(false);
    setLeadSubmitError('');
    setMobileMenuOpen(false);
    setShowPrivacyModal(false);
    setShowGuardrailsModal(false);
    window.history.pushState(null, '', '/contact');
    setActiveTab('contact');
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  const formatBriefCopy = () => {
    const preferredSlot = `${selectedDate} · ${selectedWindow}`;
    return [
      'Navigalex 20-Minute SME Diagnostic Call Request',
      `Preferred slot: ${preferredSlot} (${leadForm.contactMethod})`,
      leadForm.name ? `Name: ${leadForm.name}` : '',
      leadForm.email ? `Email: ${leadForm.email}` : '',
      leadForm.phone ? `Phone / WhatsApp: ${leadForm.phone}` : '',
      leadForm.company ? `Company: ${leadForm.company}` : '',
      leadForm.turnover ? `Turnover: ${leadForm.turnover}` : '',
      leadForm.primaryConcern ? `Topic:\n${leadForm.primaryConcern}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const copyBriefingToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(formatBriefCopy());
      setCopiedBriefFallback(true);
      window.setTimeout(() => setCopiedBriefFallback(false), 2500);
    } catch {
      /* clipboard may be blocked */
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadSubmitError('');
    if (leadForm.name.trim().length < 2) {
      setLeadSubmitError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadForm.email.trim())) {
      setLeadSubmitError('Please enter a valid work email address.');
      return;
    }
    if (
      (leadForm.contactMethod === 'Phone' || leadForm.contactMethod === 'WhatsApp') &&
      leadForm.phone.trim().length < 7
    ) {
      setLeadSubmitError('Enter your phone or WhatsApp number for a Phone/WhatsApp callback.');
      return;
    }
    if (!leadForm.primaryConcern.trim()) {
      setLeadSubmitError('Briefly tell us which cash, credit, or collections issue you want to discuss.');
      return;
    }
    if (!leadForm.consent) {
      setLeadSubmitError('Please tick the contact consent box before confirming.');
      return;
    }
    setLeadSubmitting(true);
    try {
      const preferredSlot = `${selectedDate} · ${selectedWindow}`;
      const formattedConcern = [
        `Preferred 20-Min Call: ${preferredSlot} (${leadForm.contactMethod})`,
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
          data.error || 'We could not send your request just now. Please copy the brief or message us directly.'
        );
      }
      setLeadSubmitted(true);
    } catch (err) {
      setLeadSubmitError(
        err instanceof Error
          ? err.message
          : 'We could not send your request just now. Please try again.'
      );
    } finally {
      setLeadSubmitting(false);
    }
  };

  const activeSynergy = useMemo(
    () => SYNERGY_PATHWAYS.find((s) => s.id === activeSynergyId) ?? SYNERGY_PATHWAYS[0],
    [activeSynergyId]
  );

  const whatsappHref = useMemo(
    () =>
      buildWhatsAppHref(
        healthState.publicContact?.whatsappNumber,
        leadForm.primaryConcern
          ? `Hi Navigalex, I'd like to discuss: ${leadForm.primaryConcern.slice(0, 180)}`
          : 'Hi Navigalex, I would like to book a 20-minute SME diagnostic call.'
      ),
    [healthState.publicContact?.whatsappNumber, leadForm.primaryConcern]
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
      <div className="fixed top-0 left-0 right-0 h-0.5 z-[100] bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#1438f5] transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ══════════════ HEADER (SEMANTIC LINKS) ══════════════ */}
      <header className="sticky top-0 z-50 border-b border-[#e4eaf8] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="/"
            aria-label="Go to Navigalex home"
            onClick={(e) => {
              e.preventDefault();
              navigateToTab('home');
            }}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1438f5]">
              <Shield className="h-4 w-4 text-white" />
            </span>
            <span className="leading-none">
              <span className="block text-lg font-extrabold tracking-tight text-[#0b1536]">
                NAVIGALEX
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1438f5]">
                SME Credit &amp; Cash Desk
              </span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_ITEMS.map(([tab, label, href]) => (
              <a
                key={tab}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToTab(tab);
                }}
                aria-current={activeTab === tab ? 'page' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition ${
                  activeTab === tab
                    ? 'bg-[#eef2ff] text-[#1438f5] font-semibold'
                    : 'text-slate-600 hover:text-[#0b1536] hover:bg-[#f6f8ff]'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                openAssessmentForm('Complimentary 20-minute SME Diagnostic Call');
              }}
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#1438f5] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0e2cd4] sm:px-5 sm:text-sm whitespace-nowrap"
            >
              <span className="sm:hidden">Book call</span>
              <span className="hidden sm:inline">Book 20-min call</span>
            </a>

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

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#e4eaf8] bg-white px-4 py-4 shadow-lg">
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {NAV_ITEMS.map(([tab, label, href]) => (
                <a
                  key={tab}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToTab(tab);
                  }}
                  aria-current={activeTab === tab ? 'page' : undefined}
                  className={`min-h-11 rounded-xl px-4 py-2.5 text-left text-sm font-medium flex items-center ${
                    activeTab === tab
                      ? 'bg-[#eef2ff] text-[#1438f5] font-semibold'
                      : 'text-slate-700 hover:bg-[#f6f8ff]'
                  }`}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* ══════════════ MAIN CONTENT ══════════════ */}
      <main className="flex-1">
        {activeTab !== 'home' && activeTab !== 'not-found' && (
          <div className="mx-auto flex w-full max-w-6xl justify-start px-4 pt-5 sm:px-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateToTab('home');
              }}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#dce4f8] bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#1438f5] hover:text-[#1438f5]"
            >
              ← Back to home
            </a>
          </div>
        )}

        {/* ══════════════ HOME PAGE ══════════════ */}
        {activeTab === 'home' && (
          <>
            {/* 1. CONVERSION HERO */}
            <section className="spaceship-hero-glow border-b border-[#e8eefb] px-4 py-14 sm:px-6 sm:py-20">
              <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.85fr)] lg:items-center">
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full border border-[#cfdafa] bg-white px-3.5 py-1 text-xs font-bold text-[#1438f5]">
                    Built for ₹2 Cr – ₹75 Cr Indian SMEs · Works with Tally &amp; your CA
                  </p>
                  <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0b1536] sm:text-5xl lg:text-[3.35rem] leading-[1.08]">
                    Unblock bank credit, recover overdue cash, and{' '}
                    <span className="text-[#1438f5]">control margins.</span>
                  </h1>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                    Two founders, zero junior handoffs. We fix GST–ITR–CMA credit rejections, turn &gt;45-day buyer dues into cash, and run 13-week cash visibility—without a ₹2L/mo full-time CFO.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        openAssessmentForm(
                          'SME Diagnostic Call — Complimentary 20-minute founder review'
                        );
                      }}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1438f5] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#0e2cd4]"
                    >
                      Book 20-Min Founder Call <ArrowRight className="h-4 w-4" />
                    </a>
                    <a
                      href="/benchmarks"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToTab('benchmarks');
                      }}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#cfdafa] bg-white px-6 py-3 text-sm font-semibold text-[#0b1536] transition hover:border-[#1438f5] hover:text-[#1438f5]"
                    >
                      <Calculator className="h-4 w-4 text-[#1438f5]" />
                      Try Free SME Calculators
                    </a>
                  </div>

                  <div className="mt-8 grid gap-2.5 sm:grid-cols-2">
                    {SME_PROOF_PILLS.map((pill) => (
                      <div
                        key={pill.label}
                        className="rounded-2xl border border-[#e3eaf9] bg-white/85 px-4 py-2.5 text-xs"
                      >
                        <span className="font-bold text-[#0b1536]">{pill.label}:</span>{' '}
                        <span className="text-slate-600">{pill.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Transparent Fee & Tool Ladder Card */}
                <div className="rounded-3xl border border-[#dce4f8] bg-white p-6 sm:p-7 space-y-5 shadow-[0_18px_45px_-28px_rgba(20,56,245,0.22)]">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-[#1438f5]">Transparent INR Menu</p>
                      <h2 className="mt-1 text-lg font-extrabold text-[#0b1536]">
                        Start at ₹0–₹499 or a fixed sprint
                      </h2>
                    </div>
                    <a
                      href="/pricing"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToTab('pricing');
                      }}
                      className="text-xs font-bold text-[#1438f5] underline shrink-0"
                    >
                      Full pricing →
                    </a>
                  </div>

                  <div className="space-y-3 border-y border-[#eef2fb] py-4 text-sm">
                    <a
                      href="/benchmarks?tool=reports"
                      onClick={(e) => {
                        e.preventDefault();
                        openBenchmarkTool('reports');
                      }}
                      className="block rounded-xl border border-[#eef2fb] bg-[#f9fbff] p-3 hover:border-[#1438f5] transition"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#0b1536]">Self-Serve SME Calculators &amp; PDFs</span>
                        <span className="text-xs font-bold text-[#1438f5]">Free · ₹299–₹499</span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600">
                        DSCR check, 43B(h) Tally CSV screen &amp; overdue follow-up letter
                      </p>
                    </a>

                    <a
                      href="/services?service=cash-recovery-treds"
                      onClick={(e) => {
                        e.preventDefault();
                        openServiceDetail('cash-recovery-treds');
                      }}
                      className="block rounded-xl border border-[#eef2fb] bg-[#f9fbff] p-3 hover:border-[#1438f5] transition"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#0b1536]">Cash Recovery, Contracts &amp; TReDS</span>
                        <span className="text-xs font-bold text-[#1438f5]">₹19,999 fixed</span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600">
                        7–10 days · 3 buyer contract redlines + 90-day collections &amp; TReDS setup
                      </p>
                    </a>

                    <a
                      href="/services?service=bank-credit-cma"
                      onClick={(e) => {
                        e.preventDefault();
                        openServiceDetail('bank-credit-cma');
                      }}
                      className="block rounded-xl border border-[#eef2fb] bg-[#f9fbff] p-3 hover:border-[#1438f5] transition"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#0b1536]">Bank Credit &amp; CMA Readiness Sprint</span>
                        <span className="text-xs font-bold text-[#1438f5]">₹24,999 fixed</span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600">
                        7–10 days · GST–ITR tie-out, CMA Forms I–VI &amp; CGTMSE/renewal prep
                      </p>
                    </a>

                    <a
                      href="/services?service=fractional-finance-desk"
                      onClick={(e) => {
                        e.preventDefault();
                        openServiceDetail('fractional-finance-desk');
                      }}
                      className="block rounded-xl border border-[#eef2fb] bg-[#f9fbff] p-3 hover:border-[#1438f5] transition"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#0b1536]">Fractional Finance &amp; Controls Desk</span>
                        <span className="text-xs font-bold text-[#1438f5]">₹35,000 / mo</span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Monthly MIS by 10th, bi-weekly cash/AR calls &amp; contract checks (max 10 clients)
                      </p>
                    </a>
                  </div>

                  <p className="text-xs text-slate-500">
                    50% of any fixed-sprint fee credits toward Month 1 if you upgrade within 30 days.
                  </p>
                </div>
              </div>
            </section>

            {/* 2. THREE ACUTE SME PAIN TRACKS */}
            <section className="bg-white py-14 sm:py-18 px-4 sm:px-6">
              <div className="mx-auto max-w-6xl space-y-8">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-xs font-bold text-[#1438f5]">Evidence-Backed SME Focus</p>
                    <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[#0b1536]">
                      Three cash leaks we fix for Indian SMEs
                    </h2>
                  </div>
                  <a
                    href="/services"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToTab('services');
                    }}
                    className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#1438f5] hover:underline md:self-auto"
                  >
                    Explore all 4 offers <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                  {ADVISORY_PILLARS.map((pillar) => (
                    <article
                      key={pillar.id}
                      className="navigalex-card flex flex-col justify-between rounded-2xl p-6"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-[#1438f5]">{pillar.badge}</span>
                          <span className="rounded-full bg-[#eef2ff] px-2.5 py-0.5 font-bold text-[#0b1536]">
                            {pillar.startingPrice}
                          </span>
                        </div>
                        <h3 className="text-xl font-extrabold text-[#0b1536]">{pillar.title}</h3>
                        <p className="rounded-xl bg-[#f7f9ff] px-3 py-2 text-xs font-semibold text-slate-700 border border-[#e6ecfa]">
                          {pillar.painStat}
                        </p>
                        <p className="text-sm leading-relaxed text-slate-600">
                          {pillar.outcomeSummary}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#eef2fb] pt-4">
                        <a
                          href={`/services?category=${pillar.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            window.history.pushState(null, '', `/services?category=${pillar.id}`);
                            setActiveTab('services');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="text-xs font-bold text-[#1438f5] hover:underline"
                        >
                          See sprint scope →
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            openAssessmentForm(`Briefing — ${pillar.title} (${pillar.startingPrice})`)
                          }
                          className="text-xs font-bold text-[#0b1536] hover:text-[#1438f5]"
                        >
                          Book call
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 3. INTERACTIVE SME SCOPE & FEE ESTIMATOR */}
            <div id="executive-diagnostic" className="bg-[#f7f9ff] border-y border-[#e8eefb]">
              <GenieWorkspace
                aiProviderConfigured={healthState.integrations.aiProviderConfigured}
                onOpenAssessment={openAssessmentForm}
                onNavigateTab={navigateToTab}
              />
            </div>

            {/* 4. FREE TOOLS & INSTANT PACKS STRIP */}
            <section className="bg-white py-14 px-4 sm:px-6">
              <div className="mx-auto max-w-6xl space-y-8">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-xs font-bold text-[#1438f5]">Zero-Friction Diagnostic Entry</p>
                    <h2 className="mt-1 text-2xl font-extrabold text-[#0b1536] sm:text-3xl">
                      Screen your numbers free before hiring anyone
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-600">
                      Run free browser calculations first. Optional formatted PDF packs (₹299–₹499) are available if you want ready letters or bank checklists.
                    </p>
                  </div>
                  <a
                    href="/benchmarks"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToTab('benchmarks');
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1438f5] hover:underline"
                  >
                    Open all 6 free tools <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                  {INSTANT_PACKS.map((pack) => (
                    <div
                      key={pack.id}
                      className="rounded-2xl border border-[#dce4f8] bg-[#f8faff] p-5 flex flex-col justify-between"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#1438f5]">{pack.timeframe}</span>
                          <span className="rounded-full bg-white border border-[#d5dff5] px-2.5 py-0.5 text-xs font-bold text-[#0b1536]">
                            {pack.price}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold text-[#0b1536]">{pack.title}</h3>
                        <p className="text-xs text-slate-600">
                          <strong className="text-[#0b1536]">Free:</strong> {pack.freePreview}
                        </p>
                        <p className="text-xs text-slate-600">
                          <strong className="text-[#0b1536]">PDF adds:</strong> {pack.paidDeliverable}
                        </p>
                      </div>
                      <a
                        href={`/benchmarks?tool=${pack.toolRoute}`}
                        onClick={(e) => {
                          e.preventDefault();
                          openBenchmarkTool(pack.toolRoute);
                        }}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1438f5] hover:underline"
                      >
                        Run free check now <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. WHY TWO FOUNDERS + WORKING TOGETHER */}
            <section className="border-y border-[#e8eefb] bg-[#f7f9ff] py-14 px-4 sm:px-6">
              <div className="mx-auto max-w-6xl space-y-8">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold text-[#1438f5]">Two-Founder Boutique Model</p>
                  <h2 className="mt-1 text-2xl font-extrabold text-[#0b1536] sm:text-3xl">
                    Built to de-risk SME decisions—and work beside your CA
                  </h2>
                </div>

                <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                  <div className="space-y-2.5">
                    {SYNERGY_PATHWAYS.map((pathway) => {
                      const active = pathway.id === activeSynergy.id;
                      return (
                        <button
                          key={pathway.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setActiveSynergyId(pathway.id)}
                          className={`w-full rounded-2xl border p-4 text-left transition ${
                            active
                              ? 'border-[#1438f5] bg-[#1438f5] text-white'
                              : 'border-[#e3eaf9] bg-white text-[#0b1536] hover:border-[#9eb3fb]'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span>
                              {pathway.from} → {pathway.to}
                            </span>
                            <ChevronRight className="h-4 w-4" />
                          </div>
                          <p className={`mt-1 text-sm font-bold ${active ? 'text-white' : 'text-[#0b1536]'}`}>
                            {pathway.headline}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl border border-[#dce4f8] bg-white p-6 sm:p-7">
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
                      <p className="rounded-xl bg-[#f7f9ff] border border-[#e6ecfa] px-4 py-3 text-xs text-slate-700">
                        <strong className="text-[#0b1536]">Outcome:</strong> {activeSynergy.outcome}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3 pt-4 border-t border-[#eef2fb]">
                      <button
                        type="button"
                        onClick={() =>
                          openAssessmentForm(
                            `Briefing — ${activeSynergy.from} & ${activeSynergy.to}`
                          )
                        }
                        className="rounded-full bg-[#1438f5] px-5 py-2 text-xs font-bold text-white hover:bg-[#0e2cd4]"
                      >
                        Book 20-min call
                      </button>
                      <a
                        href={`/services?service=${activeSynergy.recommendedModuleId}`}
                        onClick={(e) => {
                          e.preventDefault();
                          openServiceDetail(activeSynergy.recommendedModuleId);
                        }}
                        className="rounded-full border border-[#d5dff5] bg-white px-5 py-2 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5]"
                      >
                        View matched scope
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. PROMOTER FAQ ACCORDION */}
            <section className="bg-white py-14 px-4 sm:px-6">
              <div className="mx-auto max-w-4xl space-y-6">
                <div className="text-center space-y-2">
                  <p className="text-xs font-bold text-[#1438f5]">Common Questions</p>
                  <h2 className="text-2xl font-extrabold text-[#0b1536] sm:text-3xl">
                    Before you book a call
                  </h2>
                </div>
                <div className="space-y-3">
                  {BUYER_FAQS.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.question} className="rounded-2xl border border-[#e3eaf9] bg-[#f9fbff]">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#0b1536]"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#1438f5] transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="px-5 pb-4 text-xs leading-relaxed text-slate-600">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}

        {/* ══════════════ SERVICES ══════════════ */}
        {activeTab === 'services' && (
          <ServicesPage onInquiry={openAssessmentForm} onNavigateTab={navigateToTab} />
        )}

        {/* ══════════════ PRICING PAGE (/pricing) ══════════════ */}
        {activeTab === 'pricing' && (
          <section className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
            <header className="mx-auto max-w-3xl space-y-3 text-center">
              <p className="text-xs font-bold tracking-wide text-[#1438f5]">
                Transparent INR Pricing · Zero Surprise Quotes
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#0b1536] sm:text-5xl">
                Test us for ₹0–₹499, then scale with fixed sprints
              </h1>
              <p className="text-base leading-relaxed text-slate-600">
                Every fee is published upfront. Start with a free calculator or a 7–14 day fixed sprint—50% of any sprint fee credits toward Month 1 of our Fractional Finance Desk.
              </p>
            </header>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Column 1: Self-Serve */}
              <div className="rounded-3xl border border-[#dce4f8] bg-white p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-[#eef2ff] px-3 py-1 text-xs font-bold text-[#1438f5]">
                    Tier 1 · Self-Serve Tools
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#0b1536]">₹0 – ₹499</h2>
                  <p className="text-xs text-slate-600">
                    Instant browser tools for SMEs checking bank DSCR, overdue MSMED interest, or 43B(h) supplier exposure before booking a call.
                  </p>
                  <ul className="space-y-2 pt-2 text-xs text-slate-700">
                    <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1438f5]" /><span>Free DSCR &amp; EMI screening + ₹499 Loan Readiness PDF</span></li>
                    <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1438f5]" /><span>Free MSMED overdue interest math + ₹299 Follow-Up Pack PDF</span></li>
                    <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1438f5]" /><span>Free Tally CSV 43B(h) screening + ₹499 PDF (₹3,000/yr)</span></li>
                  </ul>
                </div>
                <a
                  href="/benchmarks"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToTab('benchmarks');
                  }}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#1438f5] bg-white px-5 py-2.5 text-xs font-bold text-[#1438f5] hover:bg-[#eef2ff]"
                >
                  Open Free Calculators →
                </a>
              </div>

              {/* Column 2: Fixed Sprints */}
              <div className="rounded-3xl border-2 border-[#1438f5] bg-[#f8faff] p-6 flex flex-col justify-between space-y-6 shadow-sm">
                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-[#1438f5] px-3 py-1 text-xs font-bold text-white">
                    Tier 2 · Fixed-Fee Sprints (Most Popular)
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#0b1536]">₹19,999 – ₹29,999</h2>
                  <p className="text-xs text-slate-600">
                    Bounded 7–14 working-day engagements executed personally by both founders. 50% upfront, 50% upon walkthrough delivery.
                  </p>
                  <ul className="space-y-2 pt-2 text-xs text-slate-700">
                    <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1438f5]" /><span><strong>₹19,999</strong> · Cash Recovery, 3 Buyer Contract Redlines &amp; TReDS Sprint</span></li>
                    <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1438f5]" /><span><strong>₹24,999</strong> · Bank Credit, 3-Way GST/ITR Tie-Out &amp; CMA Sprint (&le;₹10 Cr)</span></li>
                    <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1438f5]" /><span><strong>₹29,999</strong> · 13-Week Cash Forecast, GSTR-2B ITC &amp; Margin Control Sprint</span></li>
                    <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1438f5]" /><span><strong>50% sprint fee credited</strong> toward Month 1 of Fractional Desk</span></li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => openAssessmentForm('Fixed-Fee Sprint Inquiry (₹19,999–₹29,999)')}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#1438f5] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0e2cd4]"
                >
                  Book 20-Min Sprint Call →
                </button>
              </div>

              {/* Column 3: Monthly Fractional Desk */}
              <div className="rounded-3xl border border-[#dce4f8] bg-white p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-[#eef2ff] px-3 py-1 text-xs font-bold text-[#1438f5]">
                    Tier 3 · Fractional Finance Desk
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#0b1536]">₹35,000 – ₹60,000/mo</h2>
                  <p className="text-xs text-slate-600">
                    Ongoing two-founder CFO &amp; commercial control alongside your existing CA. Capped at 10 active SMEs so quality never slips.
                  </p>
                  <ul className="space-y-2 pt-2 text-xs text-slate-700">
                    <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1438f5]" /><span><strong>₹35,000/mo</strong> · Growth SME (₹5 Cr – ₹25 Cr turnover)</span></li>
                    <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1438f5]" /><span><strong>₹60,000/mo</strong> · Scale SME (₹25 Cr – ₹75 Cr turnover)</span></li>
                    <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1438f5]" /><span>Monthly MIS by the 10th + bi-weekly cash/AR calls + contract pre-checks</span></li>
                    <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1438f5]" /><span>Quarterly cycle · 30-day exit notice · GST extra as applicable</span></li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => openAssessmentForm('Fractional Finance Desk Retainer (₹35,000–₹60,000/mo)')}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#1438f5] bg-white px-5 py-2.5 text-xs font-bold text-[#1438f5] hover:bg-[#eef2ff]"
                >
                  Check Monthly Availability →
                </button>
              </div>
            </div>

            <div className="rounded-3xl border border-[#e3eaf9] bg-[#f7f9ff] p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-extrabold text-[#0b1536]">Detailed Offer Comparison</h2>
              <div className="overflow-x-auto">
                <table className="min-w-[680px] w-full text-left text-xs">
                  <thead className="border-b border-[#dce4f8] text-slate-500">
                    <tr>
                      <th className="py-2.5 pr-4 font-bold">Offer</th>
                      <th className="py-2.5 pr-4 font-bold">Published Fee</th>
                      <th className="py-2.5 pr-4 font-bold">Turnaround</th>
                      <th className="py-2.5 font-bold">Core Outcome</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e8eefb] text-slate-700">
                    {ADVISORY_MODULES.map((m) => (
                      <tr key={m.id}>
                        <td className="py-3 pr-4 font-bold text-[#0b1536]">{m.title}</td>
                        <td className="py-3 pr-4 font-bold text-[#1438f5]">{m.priceLabel}</td>
                        <td className="py-3 pr-4">{m.timeframe}</td>
                        <td className="py-3">{m.tagline}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* ══════════════ FREE TOOLS & BENCHMARKS ══════════════ */}
        {activeTab === 'benchmarks' && (
          <LiveAssessmentsPage
            visitorId={visitorId}
            cashfreeConfigured={healthState.integrations.cashfreeConfigured}
            onOpenAssessment={openAssessmentForm}
            onNavigateTab={navigateToTab}
          />
        )}

        {/* ══════════════ HOW WE WORK ══════════════ */}
        {activeTab === 'how-it-works' && (
          <section className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
            <div className="space-y-3 text-center">
              <p className="text-xs font-bold text-[#1438f5]">Delivery Workflow</p>
              <h1 className="text-3xl font-extrabold text-[#0b1536] sm:text-4xl">
                Template-driven speed, zero disruption to your CA
              </h1>
              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600">
                Scope, INR fees, inputs needed from your Tally/Zoho team, and exclusions are agreed in writing before work begins.
              </p>
            </div>

            <ol className="space-y-3">
              {[
                {
                  title: '01 · Screen numbers free in 3 minutes',
                  desc: 'Run our browser DSCR, 43B(h) Tally CSV, or contract clause screen first so you arrive with concrete figures.',
                },
                {
                  title: '02 · 20-minute founder diagnostic call',
                  desc: 'Speak directly with the Finance or Commercial Lead—confirm which fixed sprint (₹19,999–₹29,999) moves cash fastest.',
                },
                {
                  title: '03 · NDA, 50% milestone & Tally/GST data pack',
                  desc: 'Share standard CSV/PDF exports (zero net-banking passwords or OTPs). We reconcile and model across 7–14 working days.',
                },
                {
                  title: '04 · Deliverable handover (or Monthly Desk credit)',
                  desc: 'Walk through the finished CMA model, 13-week cash workbook, or recovery playbook—and optionally roll 50% into Month 1.',
                },
              ].map((step) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-[#e3eaf9] bg-white p-5"
                >
                  <h2 className="font-bold text-[#0b1536]">{step.title}</h2>
                  <p className="mt-1 text-sm text-slate-600">{step.desc}</p>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap gap-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  openAssessmentForm('Complimentary 20-minute founder diagnostic call');
                }}
                className="inline-flex min-h-11 items-center rounded-full bg-[#1438f5] px-6 text-sm font-bold text-white hover:bg-[#0e2cd4]"
              >
                Book 20-min call
              </a>
              <a
                href="/pricing"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToTab('pricing');
                }}
                className="inline-flex min-h-11 items-center rounded-full border border-[#d5dff5] bg-white px-6 text-sm font-semibold text-[#0b1536] hover:border-[#1438f5]"
              >
                See transparent pricing
              </a>
            </div>
          </section>
        )}

        {/* ══════════════ ABOUT (TWO-FOUNDER MODEL) ══════════════ */}
        {activeTab === 'about' && (
          <section className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
            <div className="space-y-3 text-center">
              <p className="text-xs font-bold text-[#1438f5]">
                About Navigalex {healthState.publicContact?.officeCity ? `· ${healthState.publicContact.officeCity}` : ''}
              </p>
              <h1 className="text-3xl font-extrabold text-[#0b1536] sm:text-4xl">
                Two founders focused on SME credit, collections &amp; cash control
              </h1>
              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600">
                Most Indian SMEs sit between basic compliance filing CAs and unaffordable ₹2L/mo CFO hires. Navigalex pairs finance/credit rigour with commercial contract &amp; workflow execution—capped at 10 active monthly retainers.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {FOUNDER_POD_ROLES.map((role, index) => {
                const configuredName =
                  index === 0
                    ? healthState.publicContact?.founderFinanceName
                    : healthState.publicContact?.founderOpsName;
                return (
                  <article
                    key={role.id}
                    className="rounded-3xl border border-[#dce4f8] bg-white p-6 space-y-3"
                  >
                    <div className="flex items-center gap-2.5 text-[#1438f5]">
                      <Users className="h-5 w-5" />
                      <span className="text-xs font-bold">
                        {configuredName ? `${configuredName} · ${role.title}` : role.title}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-[#0b1536]">{role.focus}</p>
                    <ul className="space-y-2 text-xs text-slate-600">
                      {role.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1438f5]" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            <div className="rounded-3xl border border-[#e3eaf9] bg-[#f7f9ff] p-6 space-y-4">
              <h2 className="text-lg font-extrabold text-[#0b1536]">Hard boundaries that protect your ROI</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {ANTI_SCOPE_LIST.map((item) => (
                  <div key={item.avoid} className="rounded-2xl border border-[#e3eaf9] bg-white p-4">
                    <p className="flex items-center gap-2 text-xs font-bold text-[#0b1536]">
                      <Ban className="h-4 w-4 shrink-0 text-amber-600" />
                      {item.avoid}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{item.why}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center">
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToTab('services');
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1438f5] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0e2cd4]"
              >
                Explore all 4 SME offers <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </section>
        )}

        {/* ══════════════ CONTACT / BOOKING ══════════════ */}
        {activeTab === 'contact' && (
          <section className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6 sm:py-16">
            <div className="text-center space-y-2">
              <p className="text-xs font-bold text-[#1438f5]">
                Complimentary 20-Minute Founder Diagnostic Call
              </p>
              <h1 className="text-3xl font-extrabold text-[#0b1536] sm:text-4xl">
                Book a Diagnostic Call
              </h1>
              <p className="text-sm text-slate-600">
                Pick a preferred IST slot and tell us briefly what is stuck—cash, bank renewal, or overdue buyer invoices.
              </p>
            </div>

            {(whatsappHref || healthState.publicContact?.contactEmail || healthState.publicContact?.calendlyUrl) && (
              <div className="flex flex-wrap justify-center gap-3">
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-5 py-2.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
                  >
                    <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                  </a>
                )}
                {healthState.publicContact?.calendlyUrl && (
                  <a
                    href={healthState.publicContact.calendlyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#1438f5] bg-[#eef2ff] px-5 py-2.5 text-xs font-bold text-[#1438f5] hover:bg-[#e1e9ff]"
                  >
                    Pick live calendar slot →
                  </a>
                )}
                {healthState.publicContact?.contactEmail && (
                  <a
                    href={`mailto:${healthState.publicContact.contactEmail}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#d5dff5] bg-white px-5 py-2.5 text-xs font-bold text-[#0b1536] hover:border-[#1438f5]"
                  >
                    <Mail className="h-4 w-4" /> {healthState.publicContact.contactEmail}
                  </a>
                )}
              </div>
            )}

            {!healthState.integrations.inquiryEmailConfigured && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <span>
                  <strong>Direct email relay pending setup:</strong> If automated form submission returns unavailable, copy your completed summary below to share via WhatsApp/email.
                </span>
                <button
                  type="button"
                  onClick={() => void copyBriefingToClipboard()}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400 bg-white px-3.5 py-1.5 text-xs font-bold text-amber-950"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copiedBriefFallback ? 'Copied brief' : 'Copy brief'}
                </button>
              </div>
            )}

            <div className="rounded-3xl border border-[#dce4f8] bg-white p-6 shadow-sm sm:p-8">
              {leadSubmitted ? (
                <div className="py-8 text-center space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eef2ff] text-[#1438f5]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-extrabold text-[#0b1536]">
                    Thanks — your diagnostic call request is confirmed
                  </h2>
                  <p className="mx-auto max-w-md text-sm text-slate-600">
                    We will confirm your <strong>{selectedDate}</strong> ({selectedWindow}){' '}
                    {leadForm.contactMethod.toLowerCase()} slot to <strong>{leadForm.email}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setLeadSubmitted(false)}
                    className="rounded-full border border-[#d5dff5] px-5 py-2 text-xs font-semibold text-[#0b1536]"
                  >
                    Book another slot
                  </button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} noValidate className="space-y-5">
                  {leadSubmitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 space-y-2"
                    >
                      <p>{leadSubmitError}</p>
                      <button
                        type="button"
                        onClick={() => void copyBriefingToClipboard()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3 py-1 text-xs font-bold text-red-900"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copiedBriefFallback ? 'Copied to clipboard' : 'Copy briefing details'}
                      </button>
                    </div>
                  )}

                  <div className="space-y-3 rounded-2xl border border-[#e3eaf9] bg-[#f7f9ff] p-4">
                    <p className="text-xs font-bold text-[#0b1536]">
                      1. Preferred 20-minute IST slot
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
                        <option value="Video call">Video call (20 min)</option>
                        <option value="Phone">Phone call</option>
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Email">Email reply first</option>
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
                    <summary className="cursor-pointer text-sm font-semibold">Add company &amp; turnover details (optional)</summary>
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
                          placeholder="Apex Engineering Pvt Ltd"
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
                          placeholder="Managing Director / Finance Head"
                          className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="lead-turnover" className="mb-1 block text-xs font-semibold text-[#0b1536]">
                          Annual turnover (optional)
                        </label>
                        <select
                          id="lead-turnover"
                          value={leadForm.turnover}
                          onChange={(e) => setLeadForm({ ...leadForm, turnover: e.target.value })}
                        >
                          <option value="">Prefer not to say</option>
                          <option>₹2 Cr – ₹5 Cr</option>
                          <option>₹5 Cr – ₹25 Cr</option>
                          <option>₹25 Cr – ₹75 Cr</option>
                          <option>₹75 Cr+</option>
                        </select>
                      </div>
                    </div>
                  </details>

                  <div>
                    <label htmlFor="lead-concern" className="mb-1 block text-xs font-semibold text-[#0b1536]">
                      What cash, bank loan, or receivables issue should we focus on? *
                    </label>
                    <textarea
                      id="lead-concern"
                      rows={4}
                      required
                      value={leadForm.primaryConcern}
                      onChange={(e) => setLeadForm({ ...leadForm, primaryConcern: e.target.value })}
                      placeholder="e.g. Applying for ₹4 Cr CC enhancement or ₹35L overdue from corporate buyers past 90 days…"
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
                        I agree to Navigalex contacting me about this diagnostic call. Do not share bank passwords, OTPs, or confidential records before NDA terms are agreed.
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
                    {leadSubmitting ? 'Sending request…' : 'Confirm 20-Minute Founder Call'}
                  </button>
                </form>
              )}
            </div>
          </section>
        )}

        {/* ══════════════ 404 NOT FOUND ══════════════ */}
        {activeTab === 'not-found' && (
          <section className="mx-auto max-w-xl space-y-5 px-4 py-20 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1438f5]">404 · Page Not Found</p>
            <h1 className="text-3xl font-extrabold text-[#0b1536]">
              This page does not exist on Navigalex
            </h1>
            <p className="text-sm text-slate-600">
              Jump back to our transparent SME pricing, fixed-fee sprints, or free browser diagnostic tools.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToTab('home');
                }}
                className="rounded-full bg-[#1438f5] px-6 py-2.5 text-xs font-bold text-white"
              >
                Go Home
              </a>
              <a
                href="/pricing"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToTab('pricing');
                }}
                className="rounded-full border border-[#d5dff5] bg-white px-5 py-2.5 text-xs font-bold text-[#0b1536]"
              >
                View Pricing
              </a>
              <a
                href="/benchmarks"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToTab('benchmarks');
                }}
                className="rounded-full border border-[#d5dff5] bg-white px-5 py-2.5 text-xs font-bold text-[#0b1536]"
              >
                Free Tools
              </a>
            </div>
          </section>
        )}
      </main>

      {/* ══════════════ FOOTER ══════════════ */}
      <footer className="border-t border-[#e4eaf8] bg-[#f7f9ff] px-4 py-10 text-xs text-slate-600 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <div className="space-y-2.5">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToTab('home');
                }}
                className="flex items-center gap-2 text-left"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1438f5]">
                  <Shield className="h-3.5 w-3.5 text-white" />
                </span>
                <span className="text-sm font-extrabold text-[#0b1536]">NAVIGALEX</span>
              </a>
              <p className="max-w-sm leading-relaxed text-slate-600">
                Two-founder SME credit, cash recovery, and Fractional Finance desk helping ₹2 Cr–₹75 Cr Indian businesses unblock cash alongside their existing CA.
              </p>
            </div>

            <div>
              <h4 className="mb-2.5 font-bold text-[#0b1536]">Pages</h4>
              <ul className="space-y-1.5">
                {NAV_ITEMS.map(([tab, label, href]) => (
                  <li key={tab}>
                    <a
                      href={href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToTab(tab);
                      }}
                      aria-current={activeTab === tab ? 'page' : undefined}
                      className="hover:text-[#1438f5] transition"
                    >
                      {label}
                    </a>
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
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      openAssessmentForm('Direct founder call request');
                    }}
                    className="hover:text-[#1438f5] transition"
                  >
                    Book a 20-min call
                  </a>
                </li>
                {whatsappHref && (
                  <li>
                    <a href={whatsappHref} target="_blank" rel="noreferrer" className="font-semibold text-emerald-700 hover:underline">
                      WhatsApp Desk
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="border-t border-[#e4eaf8] pt-5 flex flex-col justify-between gap-2 text-[11px] text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} Navigalex Advisory. All rights reserved.</p>
            <p>
              Management finance, CMA prep, commercial contract screening, and MIS advisory within written scope — not statutory audit, advocate representation, or tax filing.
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
                <p className="text-xs text-slate-500">How we handle diagnostic tools &amp; briefing requests</p>
              </div>
            </div>
            <div className="space-y-2.5 text-xs leading-relaxed text-slate-600">
              <p>
                CSV rows uploaded in the MSME 43B(h) browser checker stay inside your browser memory and are not stored on Navigalex servers.
              </p>
              <p>
                Details entered in the booking form are used solely to schedule your 20-minute founder call. Never share bank logins, OTPs, or confidential agreements before written NDA terms are agreed.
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
                Navigalex delivers CMA &amp; credit preparation, commercial PO/contract screening, 13-week cash forecasting, and monthly MIS advisory within a written engagement scope.
              </p>
              <p>
                Statutory audits, tax return filings, advocate notices/litigation, loan broking, and credit underwriting decisions remain with your licensed CA, advocate, and lender.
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
