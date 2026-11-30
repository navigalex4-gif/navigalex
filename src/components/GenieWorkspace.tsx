import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Layers,
  MessageSquare,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  ADVISORY_MODULES,
  ADVISORY_PILLARS,
  SCOPING_BOTTLENECKS,
  type ScopingBottleneck,
} from '../lib/advisoryFramework';

export type GenieProps = {
  onOpenAssessment: (concern?: string) => void;
  onNavigateTab: (tab: string) => void;
};

type Step = 'select' | 'calibrate' | 'summary';

type ChatReply = {
  id: string;
  question: string;
  answer: string;
  provider?: string;
};

const MANDATE_OBJECTIVES = [
  'Stabilise an immediate operational bottleneck',
  'Prepare for a board, audit, or lender milestone',
  'Build scalable governance & cost optimisation',
] as const;

const ENTERPRISE_SCALES = [
  'Growth Enterprise (< ₹25 Cr)',
  'Mid-Market (₹25–250 Cr)',
  'Large / Multi-Entity (₹250 Cr+)',
] as const;

const REGULATORY_OPTIONS = ['SOX / IFC', 'IFRS / US GAAP', 'ESG', 'Statutory Compliance'] as const;

const QUICK_EXECUTIVE_PROMPTS = [
  'How does vCFO advisory integrate with ERM & PMO?',
  'Our transformation program milestones are slipping',
  'How do we strengthen SOX / IFRS control readiness?',
] as const;

function matchBottleneckFromText(raw: string): ScopingBottleneck | null {
  const q = raw.toLowerCase();
  if (/(invoice|overdue|late payment|receivable|collection|contract|clause)/.test(q)) {
    return SCOPING_BOTTLENECKS.find((b) => b.id === 'contract-receivables') ?? null;
  }
  if (/(lender|loan|dscr|debt|refinanc|funding|ifrs|gaap|valuation)/.test(q)) {
    return SCOPING_BOTTLENECKS.find((b) => b.id === 'lender-reporting') ?? null;
  }
  if (/(sox|ifc|audit|fraud|control|erm|risk|compliance|esg)/.test(q)) {
    return SCOPING_BOTTLENECKS.find((b) => b.id === 'controls-erm') ?? null;
  }
  if (/(pmo|milestone|project|digital|erp|itgc|workflow|vendor|software|turnaround)/.test(q)) {
    return SCOPING_BOTTLENECKS.find((b) => b.id === 'pmo-digital') ?? null;
  }
  if (/(board|strategy|m&a|expansion|capital allocation|governance|ownership)/.test(q)) {
    return SCOPING_BOTTLENECKS.find((b) => b.id === 'strategy-board') ?? null;
  }
  if (/(cash|cost|margin|working capital|vcfo|liquidity|profit)/.test(q)) {
    return SCOPING_BOTTLENECKS.find((b) => b.id === 'cash-capital') ?? null;
  }
  return null;
}

export default function GenieWorkspace({ onOpenAssessment, onNavigateTab }: GenieProps) {
  const [step, setStep] = useState<Step>('select');
  const [selectedBottleneckId, setSelectedBottleneckId] = useState<string | null>(null);
  const [objective, setObjective] = useState<string>(MANDATE_OBJECTIVES[0]);
  const [scale, setScale] = useState<string>(ENTERPRISE_SCALES[1]);
  const [regulatoryFocus, setRegulatoryFocus] = useState<string[]>(['Statutory Compliance']);
  const [contextNote, setContextNote] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const [chatInput, setChatInput] = useState('');
  const [chatBusy, setChatBusy] = useState(false);
  const [chatError, setChatError] = useState('');
  const [chatReplies, setChatReplies] = useState<ChatReply[]>([]);
  const chatRequestVersion = useRef(0);

  const selectedBottleneck = useMemo(
    () => SCOPING_BOTTLENECKS.find((b) => b.id === selectedBottleneckId) ?? null,
    [selectedBottleneckId]
  );

  const recommendedModule = useMemo(
    () => ADVISORY_MODULES.find((m) => m.id === selectedBottleneck?.moduleId) ?? null,
    [selectedBottleneck]
  );

  const recommendedPillar = useMemo(
    () => ADVISORY_PILLARS.find((p) => p.id === selectedBottleneck?.pillarId) ?? null,
    [selectedBottleneck]
  );

  const scrollToWorkspace = () => {
    window.setTimeout(() => {
      document.getElementById('financial-genie-workspace')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 40);
  };

  const selectBottleneck = (bottleneck: ScopingBottleneck) => {
    setSelectedBottleneckId(bottleneck.id);
    setChatError('');
    setStep('calibrate');
    scrollToWorkspace();
  };

  const toggleReg = (tag: string) => {
    setRegulatoryFocus((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const buildDiagnosticSummaryText = () => {
    if (!selectedBottleneck || !recommendedModule || !recommendedPillar) return '';
    const regList = regulatoryFocus.length ? regulatoryFocus.join(', ') : 'Commercial governance';
    return [
      `Tailored Diagnostic Summary — ${recommendedModule.title}`,
      `Advisory Pillar: ${recommendedPillar.title}`,
      `Core Bottleneck: ${selectedBottleneck.label}`,
      `Mandate Objective: ${objective}`,
      `Enterprise Scale: ${scale}`,
      `Regulatory Alignment: ${regList}`,
      `Cross-Pillar Integration: ${selectedBottleneck.synergyNote}`,
      contextNote.trim() ? `Executive Context: ${contextNote.trim()}` : '',
      'Requested: Complimentary 30-minute discovery call with Practice Lead.',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleBookDiscoveryCall = () => {
    const summary = buildDiagnosticSummaryText();
    onOpenAssessment(
      summary || 'Executive Scoping Engine — Complimentary 30-minute discovery call requested'
    );
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildDiagnosticSummaryText());
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      /* clipboard may be unavailable */
    }
  };

  const handleViewFullScope = () => {
    if (!recommendedModule) return;
    window.history.pushState(null, '', `/services?service=${recommendedModule.id}`);
    onNavigateTab('services');
  };

  const resetEngine = () => {
    chatRequestVersion.current += 1;
    setStep('select');
    setSelectedBottleneckId(null);
    setObjective(MANDATE_OBJECTIVES[0]);
    setScale(ENTERPRISE_SCALES[1]);
    setRegulatoryFocus(['Statutory Compliance']);
    setContextNote('');
    setChatInput('');
    setChatError('');
    setChatBusy(false);
    setChatReplies([]);
    scrollToWorkspace();
  };

  const sendAdvisoryQuery = async (rawPrompt: string) => {
    const question = rawPrompt.trim();
    if (!question || chatBusy) return;

    const requestVersion = ++chatRequestVersion.current;
    setChatInput('');
    setChatError('');
    setChatBusy(true);

    const matched = matchBottleneckFromText(question);
    if (!selectedBottleneckId && matched) {
      setSelectedBottleneckId(matched.id);
    }

    try {
      const historyPayload = chatReplies.slice(-4).flatMap((item) => [
        { role: 'user', text: item.question },
        { role: 'model', text: item.answer },
      ]);

      const response = await fetch('/api/bot/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: selectedBottleneck
            ? `[Context: ${selectedBottleneck.label}, Scale: ${scale}] ${question}`
            : question,
          history: historyPayload,
          visitorId: 'executive-scoping-engine',
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (requestVersion !== chatRequestVersion.current) return;

      if (!response.ok || data.success !== true || typeof data.reply !== 'string') {
        throw new Error(
          data.error ||
            'Financial Genie could not respond right now. Select a priority card above to generate your Tailored Diagnostic Summary.'
        );
      }

      setChatReplies((prev) => [
        ...prev,
        {
          id: `reply-${Date.now()}`,
          question,
          answer: data.reply,
          provider: data.provider,
        },
      ]);
    } catch (error) {
      if (requestVersion !== chatRequestVersion.current) return;
      setChatError(
        error instanceof Error
          ? error.message
          : 'Unable to reach Financial Genie right now.'
      );
    } finally {
      if (requestVersion === chatRequestVersion.current) setChatBusy(false);
    }
  };

  const stepIndex = step === 'select' ? 1 : step === 'calibrate' ? 2 : 3;

  return (
    <section
      id="financial-genie-workspace"
      aria-label="Financial Genie Executive Scoping Engine"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)]">
        {/* Top Executive Bar */}
        <div className="border-b border-slate-800 bg-slate-950 px-5 py-6 text-white sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-blue-200">
                <Sparkles className="h-3.5 w-3.5" /> Financial Genie · Executive Scoping Engine
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Map operational bottlenecks to an executive advisory brief in 60 seconds
              </h2>
              <p className="max-w-2xl text-sm text-slate-300">
                Select your priority challenge, calibrate governance context, and unlock a Tailored Diagnostic Summary with a complimentary 30-minute Practice Lead discovery call.
              </p>
            </div>

            {step !== 'select' && (
              <button
                type="button"
                onClick={resetEngine}
                className="inline-flex min-h-10 shrink-0 items-center gap-2 self-start rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Start over
              </button>
            )}
          </div>

          {/* 3-Step Visual Stepper */}
          <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { n: 1, title: 'Pinpoint bottleneck' },
              { n: 2, title: 'Calibrate scope' },
              { n: 3, title: 'Diagnostic summary' },
            ].map((item) => {
              const active = item.n === stepIndex;
              const complete = item.n < stepIndex;
              return (
                <div
                  key={item.n}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-xs sm:text-sm transition ${
                    active
                      ? 'border-blue-400 bg-blue-600/25 font-semibold text-white'
                      : complete
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                      : 'border-slate-800 bg-slate-900/70 text-slate-400'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      active
                        ? 'bg-blue-500 text-white'
                        : complete
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {complete ? <Check className="h-3.5 w-3.5" /> : item.n}
                  </span>
                  <span className="truncate">{item.title}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Workspace Body */}
        <div className="p-5 sm:p-8">
          {/* ─── STEP 1: PROBLEM SELECTOR + ASK GENIE ─── */}
          {step === 'select' && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      Step 1 of 3 · Select primary bottleneck
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-slate-950">
                      Where does leadership require immediate clarity or transformation?
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('benchmarks')}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 sm:mt-0"
                  >
                    Or take the 3-minute Blind Readiness Benchmark <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {SCOPING_BOTTLENECKS.map((item) => {
                    const mod = ADVISORY_MODULES.find((m) => m.id === item.moduleId);
                    const Icon = mod?.Icon ?? ShieldCheck;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectBottleneck(item)}
                        className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-blue-500 hover:bg-blue-50/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                              <Icon className="h-5 w-5" />
                            </span>
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                              {mod?.badge}
                            </span>
                          </div>
                          <h4 className="mt-4 text-base font-bold leading-snug text-slate-950">
                            {item.label}
                          </h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {item.strapline}
                          </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-700 group-hover:translate-x-0.5 transition">
                          Scope this bottleneck <ChevronRight className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Integrated Ask Financial Genie Bar */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                      <MessageSquare className="h-4 w-4" />
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-950">
                        Prefer to describe your scenario in your own words?
                      </h4>
                      <p className="text-xs text-slate-600">
                        Ask Financial Genie about multi-pillar scoping, SOX/IFRS alignment, or turnaround timelines (do not enter confidential account data).
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_EXECUTIVE_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        disabled={chatBusy}
                        onClick={() => void sendAdvisoryQuery(prompt)}
                        className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-800 disabled:opacity-50"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void sendAdvisoryQuery(chatInput);
                  }}
                  className="mt-4 flex flex-col gap-2.5 sm:flex-row"
                >
                  <input
                    id="financial-genie-message"
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="e.g. We need vCFO cash governance alongside SOX control remediation ahead of refinancing…"
                    className="min-h-11 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                  <button
                    type="submit"
                    disabled={chatBusy || !chatInput.trim()}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800 disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" />
                    {chatBusy ? 'Analysing…' : 'Ask Genie'}
                  </button>
                </form>

                {chatError && (
                  <p role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-800">
                    {chatError}
                  </p>
                )}

                {chatReplies.length > 0 && (
                  <div className="mt-4 space-y-3" aria-live="polite">
                    {chatReplies.map((item) => (
                      <div key={item.id} className="rounded-xl border border-blue-200 bg-white p-4 shadow-xs">
                        <p className="text-xs font-semibold text-blue-700">Your question: {item.question}</p>
                        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-800">
                          {item.answer}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                          {selectedBottleneck && (
                            <button
                              type="button"
                              onClick={() => setStep('calibrate')}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-800"
                            >
                              Calibrate {selectedBottleneck.label} <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              onOpenAssessment(`Executive Scoping Inquiry: ${item.question}\n\nGenie Guidance:\n${item.answer}`)
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                          >
                            Book 30-Min Discovery Call
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ─── STEP 2: CALIBRATE OPERATIONAL & REGULATORY CONTEXT ─── */}
          {step === 'calibrate' && selectedBottleneck && recommendedModule && (
            <div className="mx-auto max-w-4xl space-y-6 animate-fadeIn">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setStep('select')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-900"
                >
                  <ChevronLeft className="h-4 w-4" /> Change bottleneck
                </button>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">
                  Step 2 of 3 · 30-second calibration
                </span>
              </div>

              <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-800">
                  Selected Focus · {recommendedModule.pillarTitle}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-950">
                  {selectedBottleneck.label}
                </h3>
                <p className="mt-1 text-sm text-slate-700">{selectedBottleneck.synergyNote}</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    1. Primary mandate objective
                  </label>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                    {MANDATE_OBJECTIVES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={objective === item}
                        onClick={() => setObjective(item)}
                        className={`rounded-xl border p-3.5 text-left text-xs font-semibold leading-snug transition ${
                          objective === item
                            ? 'border-blue-700 bg-blue-50 text-blue-950 ring-1 ring-blue-700'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    2. Organisation scale
                  </label>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                    {ENTERPRISE_SCALES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={scale === item}
                        onClick={() => setScale(item)}
                        className={`rounded-xl border p-3.5 text-left text-xs font-semibold transition ${
                          scale === item
                            ? 'border-blue-700 bg-blue-50 text-blue-950 ring-1 ring-blue-700'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    3. Applicable governance &amp; regulatory standards
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {REGULATORY_OPTIONS.map((tag) => {
                      const active = regulatoryFocus.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleReg(tag)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                            active
                              ? 'border-blue-700 bg-blue-700 text-white'
                              : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" />}
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="scoping-context-note" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    4. Key context or milestone deadline (optional)
                  </label>
                  <input
                    id="scoping-context-note"
                    type="text"
                    value={contextNote}
                    onChange={(e) => setContextNote(e.target.value)}
                    placeholder="e.g. Board audit committee next month, ERP migration recovery, or facility renewal…"
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-blue-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500">
                  Produces a Tailored Diagnostic Summary on screen — no instant paywall or report upsell.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStep('summary');
                    scrollToWorkspace();
                  }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-800"
                >
                  Generate Tailored Diagnostic Summary <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* ─── STEP 3: TAILORED DIAGNOSTIC SUMMARY -> DISCOVERY CALL ─── */}
          {step === 'summary' && selectedBottleneck && recommendedModule && recommendedPillar && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setStep('calibrate')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-900"
                >
                  <ChevronLeft className="h-4 w-4" /> Adjust scoping parameters
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopySummary()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copiedSummary ? 'Summary copied' : 'Copy brief'}
                  </button>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-200">
                    Discovery Call Unlocked
                  </span>
                </div>
              </div>

              {/* Diagnostic Summary Card */}
              <div className="overflow-hidden rounded-2xl border border-blue-200 bg-gradient-to-br from-slate-50 to-white">
                <div className="border-b border-blue-100 bg-blue-50/70 px-6 py-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-blue-800">
                        Tailored Diagnostic Summary · {recommendedPillar.shortTitle}
                      </span>
                      <h3 className="mt-1 text-2xl font-extrabold text-slate-950">
                        {recommendedModule.title}
                      </h3>
                      <p className="mt-1.5 max-w-2xl text-sm text-slate-700">
                        {recommendedModule.tagline}
                      </p>
                    </div>
                    <div className="shrink-0 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-xs">
                      <span className="block font-semibold text-slate-500">Typical Scoping Cycle</span>
                      <span className="mt-0.5 block font-bold text-slate-900">{recommendedModule.timeframe}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-slate-700 border border-slate-200">
                      Scale: {scale}
                    </span>
                    <span className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-slate-700 border border-slate-200">
                      Objective: {objective}
                    </span>
                    {(regulatoryFocus.length ? regulatoryFocus : ['Corporate Governance']).map((reg) => (
                      <span
                        key={reg}
                        className="rounded-lg bg-blue-700 px-3 py-1 text-xs font-semibold text-white"
                      >
                        {reg}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-6 p-6 lg:grid-cols-2">
                  {/* Left: Diagnostic Focus & Synergy */}
                  <div className="space-y-5">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        Key Executive Questions for Your 30-Minute Discovery Call
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {selectedBottleneck.diagnosticQuestions.map((q) => (
                          <li key={q} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-800">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-800">
                        <Layers className="h-4 w-4" /> Cross-Disciplinary Integration
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                        {selectedBottleneck.synergyNote} ({recommendedModule.crossPillarSynergy})
                      </p>
                    </div>
                  </div>

                  {/* Right: 30/60/90 Roadmap & Proof */}
                  <div className="space-y-5">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        Indicative 90-Day Advisory Cadence
                      </h4>
                      <div className="mt-3 space-y-2.5">
                        {selectedBottleneck.roadmap30_60_90.map((phase, idx) => (
                          <div
                            key={phase}
                            className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-800"
                          >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-[11px] font-bold text-white">
                              {idx + 1}
                            </span>
                            <span>{phase}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                        Representative Engagement Impact
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        {recommendedModule.caseProof}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Discovery Call Unlock Footer */}
                <div className="flex flex-col gap-4 border-t border-slate-200 bg-slate-950 p-6 text-white lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                      <CalendarClock className="h-4 w-4" /> Complimentary 30-Minute Discovery Call Unlocked
                    </div>
                    <p className="text-sm text-slate-300">
                      Review this diagnostic summary directly with a Practice Lead to confirm scope, regulatory requirements, and measurable deliverables.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:shrink-0">
                    <button
                      type="button"
                      onClick={handleViewFullScope}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                    >
                      Inspect Pillar Scope
                    </button>
                    <button
                      type="button"
                      onClick={handleBookDiscoveryCall}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
                    >
                      Book 30-Min Discovery Call <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Follow-up Q&A inside Step 3 */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void sendAdvisoryQuery(chatInput);
                  }}
                  className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
                >
                  <label htmlFor="genie-followup-input" className="sr-only">
                    Ask a follow-up question about this diagnostic summary
                  </label>
                  <input
                    id="genie-followup-input"
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={`Ask a specific question about ${recommendedModule.title}…`}
                    className="min-h-11 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                  />
                  <button
                    type="submit"
                    disabled={chatBusy || !chatInput.trim()}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-slate-800 disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {chatBusy ? 'Thinking…' : 'Ask Practice Guide'}
                  </button>
                </form>
                {chatError && (
                  <p role="alert" className="mt-2.5 text-xs text-red-700">
                    {chatError}
                  </p>
                )}
                {chatReplies.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {chatReplies.slice(-2).map((reply) => (
                      <div key={reply.id} className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-700">
                        <strong className="block text-slate-900">{reply.question}</strong>
                        <p className="mt-1 whitespace-pre-line">{reply.answer}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <footer className="border-t border-slate-200 bg-slate-50 px-5 py-3.5 text-xs text-slate-600 sm:px-8">
          Navigalex Executive Scoping Engine supports advisory scoping across governance, finance, risk, and transformation delivery. Formal scope, deliverables, and fees are agreed in writing prior to commencement.
        </footer>
      </div>
    </section>
  );
}
