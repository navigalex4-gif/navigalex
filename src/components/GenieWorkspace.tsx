import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  RotateCcw,
  Send,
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
};

const MANDATE_OBJECTIVES = [
  'Fix a pressing problem fast',
  'Get ready for a board, bank, or audit review',
  'Put steady cost & governance habits in place',
] as const;

const ENTERPRISE_SCALES = [
  'Growing firm (< ₹25 Cr)',
  'Mid-market (₹25–250 Cr)',
  'Large / multi-entity (₹250 Cr+)',
] as const;

const REGULATORY_OPTIONS = ['SOX / IFC', 'IFRS / US GAAP', 'ESG', 'Statutory compliance'] as const;

const QUICK_PROMPTS = [
  'We need reliable back-office & MIS support',
  'Looking for custom IT & web development',
  'How do vCFO and ERM work together?',
] as const;

function matchBottleneckFromText(raw: string): ScopingBottleneck | null {
  const q = raw.toLowerCase();
  if (/(back[- ]?office|bookkeeping|payroll|ap\/ar|reconciliation|mis\b|accounting ops|admin support|shared services)/.test(q)) {
    return SCOPING_BOTTLENECKS.find((b) => b.id === 'back-office-ops') ?? null;
  }
  if (/(web dev|website|web app|portal|custom software|api integration|dashboard|frontend|backend|it services|ui\/ux)/.test(q)) {
    return SCOPING_BOTTLENECKS.find((b) => b.id === 'it-web-dev') ?? null;
  }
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
  const [regulatoryFocus, setRegulatoryFocus] = useState<string[]>(['Statutory compliance']);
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
    const regList = regulatoryFocus.length ? regulatoryFocus.join(', ') : 'General governance';
    return [
      `Tailored Diagnostic Summary — ${recommendedModule.title}`,
      `Pillar: ${recommendedPillar.title}`,
      `Priority area: ${selectedBottleneck.label}`,
      `Goal: ${objective}`,
      `Business size: ${scale}`,
      `Standards: ${regList}`,
      `Joined-up approach: ${selectedBottleneck.synergyNote}`,
      contextNote.trim() ? `Note: ${contextNote.trim()}` : '',
      'Requested: Complimentary 30-minute discovery call with a practice lead.',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleBookDiscoveryCall = () => {
    const summary = buildDiagnosticSummaryText();
    onOpenAssessment(
      summary || 'Guided Scoping — Complimentary 30-minute discovery call requested'
    );
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildDiagnosticSummaryText());
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      /* clipboard may be blocked */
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
    setRegulatoryFocus(['Statutory compliance']);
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
            'Financial Genie could not reply just now. Pick an area above to build your summary.'
        );
      }

      setChatReplies((prev) => [
        ...prev,
        { id: `reply-${Date.now()}`, question, answer: data.reply },
      ]);
    } catch (error) {
      if (requestVersion !== chatRequestVersion.current) return;
      setChatError(
        error instanceof Error ? error.message : 'Could not reach Financial Genie right now.'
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
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="overflow-hidden rounded-3xl border border-[#dce4f8] bg-white shadow-[0_18px_45px_-24px_rgba(20,56,245,0.18)]">
        {/* Light Editorial Header */}
        <div className="border-b border-[#e4eaf8] bg-[#f6f8ff] px-6 py-6 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#1438f5]">
                Financial Genie · Executive Scoping Engine
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0b1536] sm:text-3xl">
                Find the right starting point in under a minute
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                Pick what needs attention, add a touch of context, and get a Tailored Diagnostic Summary with a complimentary 30-minute discovery call.
              </p>
            </div>

            {step !== 'select' && (
              <button
                type="button"
                onClick={resetEngine}
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start rounded-full border border-[#d5dff5] bg-white px-4 py-2 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5] hover:text-[#1438f5]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Start over
              </button>
            )}
          </div>

          {/* Clean 3-Step Indicator */}
          <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-3">
            {[
              { n: 1, title: '1. Pick the bottleneck' },
              { n: 2, title: '2. Add context' },
              { n: 3, title: '3. Diagnostic summary' },
            ].map((item) => {
              const active = item.n === stepIndex;
              const complete = item.n < stepIndex;
              return (
                <span
                  key={item.n}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#1438f5] text-white'
                      : complete
                      ? 'bg-[#e6ecff] text-[#1438f5]'
                      : 'bg-white text-slate-500 border border-[#e3eaf9]'
                  }`}
                >
                  {complete && <Check className="h-3.5 w-3.5" />}
                  {item.title}
                </span>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          {/* ─── STEP 1 ─── */}
          {step === 'select' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="text-lg font-bold text-[#0b1536]">
                  What needs attention first?
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigateTab('benchmarks')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1438f5] hover:underline"
                >
                  Or try the 3-minute readiness check <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {SCOPING_BOTTLENECKS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectBottleneck(item)}
                    className="group flex flex-col justify-between rounded-2xl border border-[#e3eaf9] bg-white p-5 text-left transition hover:border-[#1438f5] hover:bg-[#f7f9ff]"
                  >
                    <div>
                      <span className="text-xs font-bold text-[#1438f5]">
                        0{idx + 1}
                      </span>
                      <h4 className="mt-2 text-base font-bold text-[#0b1536]">
                        {item.label}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {item.strapline}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1438f5] group-hover:translate-x-0.5 transition">
                      Choose this <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                ))}
              </div>

              {/* Simple Ask-in-Plain-Words Bar */}
              <div className="rounded-2xl border border-[#e3eaf9] bg-[#f8faff] p-5 space-y-3">
                <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
                  <p className="text-sm font-semibold text-[#0b1536]">
                    Prefer to ask in your own words?
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        disabled={chatBusy}
                        onClick={() => void sendAdvisoryQuery(prompt)}
                        className="rounded-full border border-[#d5dff5] bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:border-[#1438f5] hover:text-[#1438f5] disabled:opacity-50"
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
                  className="flex flex-col gap-2.5 sm:flex-row"
                >
                  <input
                    id="financial-genie-message"
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="e.g. Cash flow is tight ahead of our bank renewal and project timelines are slipping…"
                    className="min-h-11 flex-1 rounded-xl border border-[#d5dff5] bg-white px-4 py-2.5 text-sm text-[#0b1536] outline-none placeholder:text-slate-400 focus:border-[#1438f5]"
                  />
                  <button
                    type="submit"
                    disabled={chatBusy || !chatInput.trim()}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#1438f5] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#0e2cd4] disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {chatBusy ? 'Checking…' : 'Ask Genie'}
                  </button>
                </form>

                {chatError && (
                  <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-800">
                    {chatError}
                  </p>
                )}

                {chatReplies.length > 0 && (
                  <div className="space-y-3 pt-1" aria-live="polite">
                    {chatReplies.map((item) => (
                      <div key={item.id} className="rounded-2xl border border-[#dce4f8] bg-white p-4">
                        <p className="text-xs font-semibold text-[#1438f5]">{item.question}</p>
                        <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                          {item.answer}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                          {selectedBottleneck && (
                            <button
                              type="button"
                              onClick={() => setStep('calibrate')}
                              className="inline-flex items-center gap-1 rounded-full bg-[#1438f5] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#0e2cd4]"
                            >
                              Build summary for {selectedBottleneck.label} <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              onOpenAssessment(`Scoping question: ${item.question}\n\nNote:\n${item.answer}`)
                            }
                            className="inline-flex items-center gap-1 rounded-full border border-[#d5dff5] bg-white px-4 py-1.5 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5]"
                          >
                            Book a 30-min call
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ─── STEP 2 ─── */}
          {step === 'calibrate' && selectedBottleneck && recommendedModule && (
            <div className="mx-auto max-w-3xl space-y-6 animate-fadeIn">
              <button
                type="button"
                onClick={() => setStep('select')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1438f5] hover:underline"
              >
                <ChevronLeft className="h-4 w-4" /> Pick a different issue
              </button>

              <div className="rounded-2xl border border-[#dce4f8] bg-[#f6f8ff] p-5">
                <p className="text-xs font-semibold text-[#1438f5]">
                  {recommendedModule.pillarTitle}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-[#0b1536]">
                  {selectedBottleneck.label}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{selectedBottleneck.synergyNote}</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-[#0b1536]">
                    What are you aiming for right now?
                  </label>
                  <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                    {MANDATE_OBJECTIVES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={objective === item}
                        onClick={() => setObjective(item)}
                        className={`rounded-xl border p-3.5 text-left text-xs font-medium leading-snug transition ${
                          objective === item
                            ? 'border-[#1438f5] bg-[#eef2ff] text-[#0b1536] font-semibold'
                            : 'border-[#e3eaf9] bg-white text-slate-700 hover:border-[#9eb3fb]'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0b1536]">
                    Company size
                  </label>
                  <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                    {ENTERPRISE_SCALES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={scale === item}
                        onClick={() => setScale(item)}
                        className={`rounded-xl border p-3.5 text-left text-xs font-medium transition ${
                          scale === item
                            ? 'border-[#1438f5] bg-[#eef2ff] text-[#0b1536] font-semibold'
                            : 'border-[#e3eaf9] bg-white text-slate-700 hover:border-[#9eb3fb]'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0b1536]">
                    Standards that matter here
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {REGULATORY_OPTIONS.map((tag) => {
                      const active = regulatoryFocus.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleReg(tag)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                            active
                              ? 'border-[#1438f5] bg-[#1438f5] text-white'
                              : 'border-[#d5dff5] bg-white text-slate-700 hover:border-[#1438f5]'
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
                  <label htmlFor="scoping-context-note" className="block text-xs font-bold text-[#0b1536]">
                    Anything else we should keep in mind? (optional)
                  </label>
                  <input
                    id="scoping-context-note"
                    type="text"
                    value={contextNote}
                    onChange={(e) => setContextNote(e.target.value)}
                    placeholder="e.g. Audit committee meeting next month or loan renewal coming up"
                    className="mt-2 w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-3 text-sm text-[#0b1536] outline-none focus:border-[#1438f5] focus:bg-white"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#e4eaf8] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500">
                  No paywall, no generic PDF — just a clear plan for your call.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStep('summary');
                    scrollToWorkspace();
                  }}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1438f5] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#0e2cd4]"
                >
                  See your diagnostic summary <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* ─── STEP 3 ─── */}
          {step === 'summary' && selectedBottleneck && recommendedModule && recommendedPillar && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setStep('calibrate')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1438f5] hover:underline"
                >
                  <ChevronLeft className="h-4 w-4" /> Change context
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopySummary()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d5dff5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copiedSummary ? 'Copied' : 'Copy summary'}
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#dce4f8] bg-white">
                <div className="border-b border-[#e4eaf8] bg-[#f6f8ff] p-6">
                  <p className="text-xs font-bold text-[#1438f5]">
                    Tailored Diagnostic Summary · {recommendedPillar.shortTitle}
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-[#0b1536]">
                    {recommendedModule.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                    {recommendedModule.tagline}
                  </p>
                  <p className="mt-3 text-xs text-slate-600">
                    <strong className="text-[#0b1536]">Fit:</strong> {scale} · {objective} · Typical cycle: {recommendedModule.timeframe}
                  </p>
                </div>

                <div className="grid gap-6 p-6 lg:grid-cols-2">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        What we will cover on your 30-min call
                      </h4>
                      <ul className="mt-2.5 space-y-2">
                        {selectedBottleneck.diagnosticQuestions.map((q) => (
                          <li key={q} className="flex items-start gap-2 text-sm text-slate-700">
                            <Check className="mt-1 h-4 w-4 shrink-0 text-[#1438f5]" />
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="rounded-xl bg-[#f7f9ff] p-3.5 text-xs leading-relaxed text-slate-700 border border-[#e4eaf8]">
                      <strong className="text-[#0b1536]">Joined-up benefit:</strong> {selectedBottleneck.synergyNote}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Typical 90-day rhythm
                      </h4>
                      <div className="mt-2.5 space-y-2">
                        {selectedBottleneck.roadmap30_60_90.map((phase) => (
                          <div
                            key={phase}
                            className="rounded-xl border border-[#e4eaf8] bg-white px-3.5 py-2.5 text-xs text-slate-700"
                          >
                            {phase}
                          </div>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-slate-600">
                      <strong className="text-[#0b1536]">Recent work:</strong> {recommendedModule.caseProof}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-[#e4eaf8] bg-[#f6f8ff] p-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-semibold text-[#0b1536]">
                    Your complimentary 30-minute discovery call is ready to book.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleViewFullScope}
                      className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#d5dff5] bg-white px-4 py-2 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5]"
                    >
                      See full scope
                    </button>
                    <button
                      type="button"
                      onClick={handleBookDiscoveryCall}
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-[#1438f5] px-5 py-2 text-xs font-bold text-white hover:bg-[#0e2cd4]"
                    >
                      Book 30-Min Discovery Call <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Follow-up question */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendAdvisoryQuery(chatInput);
                }}
                className="flex flex-col gap-2 sm:flex-row"
              >
                <input
                  id="genie-followup-input"
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={`Have a question about ${recommendedModule.title}?`}
                  className="min-h-10 flex-1 rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2 text-sm text-[#0b1536] outline-none focus:border-[#1438f5] focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={chatBusy || !chatInput.trim()}
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-[#d5dff5] bg-white px-4 py-2 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5] disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  {chatBusy ? 'Checking…' : 'Ask Genie'}
                </button>
              </form>
              {chatError && <p role="alert" className="text-xs text-red-700">{chatError}</p>}
              {chatReplies.length > 0 && (
                <div className="space-y-2">
                  {chatReplies.slice(-2).map((reply) => (
                    <div key={reply.id} className="rounded-xl border border-[#e3eaf9] bg-[#f9fbff] p-3.5 text-xs text-slate-700">
                      <strong className="block text-[#0b1536]">{reply.question}</strong>
                      <p className="mt-1 whitespace-pre-line">{reply.answer}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
