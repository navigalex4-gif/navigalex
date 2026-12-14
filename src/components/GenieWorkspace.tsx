import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Check,
  ChevronLeft,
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
  aiProviderConfigured: boolean;
  onOpenAssessment: (concern?: string) => void;
  onNavigateTab: (tab: string) => void;
};

type Step = 'select' | 'calibrate' | 'summary';

type ChatReply = {
  id: string;
  question: string;
  answer: string;
  scope: ScopingBottleneck | null;
};

const MANDATE_OBJECTIVES = [
  'Fix an urgent cash or bank-renewal bottleneck',
  'Clean up overdue debtors, 43B(h) & buyer terms',
  'Put monthly MIS & margin control in place',
] as const;

const ENTERPRISE_SCALES = [
  'Micro / Small (₹2 Cr – ₹10 Cr)',
  'Growth SME (₹10 Cr – ₹35 Cr)',
  'Mid-Market SME (₹35 Cr – ₹75 Cr+)',
] as const;

const FOCUS_TOOLS = ['Tally / Zoho Books', 'GSTR-2B / 43B(h)', 'CMA / CC-OD Limit', 'TReDS / Receivables'] as const;

const QUICK_PROMPTS = [
  'Our CC/OD bank renewal needs clean CMA data',
  'Buyers are paying past 60 days — how do we use 43B(h) & TReDS?',
  'How do you work alongside our existing CA?',
] as const;

function matchBottleneckFromText(raw: string): ScopingBottleneck | null {
  const q = raw.toLowerCase();
  if (/(invoice|overdue|late payment|receivable|collection|contract|clause|treds|samadhaan)/.test(q)) {
    return SCOPING_BOTTLENECKS.find((b) => b.id === 'overdue-contracts') ?? null;
  }
  if (/(lender|loan|dscr|debt|cma|cc|od|limit|renewal|cgtmse|bank)/.test(q)) {
    return SCOPING_BOTTLENECKS.find((b) => b.id === 'bank-cma') ?? null;
  }
  if (/(retainer|fractional|monthly mis|existing ca|ongoing|cfo desk)/.test(q)) {
    return SCOPING_BOTTLENECKS.find((b) => b.id === 'fractional-cfo-desk') ?? null;
  }
  if (/(cash|cost|margin|working capital|itc|2b|43b|liquidity|profit|tally)/.test(q)) {
    return SCOPING_BOTTLENECKS.find((b) => b.id === 'cash-itc-leaks') ?? null;
  }
  return null;
}

export default function GenieWorkspace({
  aiProviderConfigured,
  onOpenAssessment,
  onNavigateTab,
}: GenieProps) {
  const [step, setStep] = useState<Step>('select');
  const [selectedBottleneckId, setSelectedBottleneckId] = useState<string | null>(null);
  const [objective, setObjective] = useState<string>(MANDATE_OBJECTIVES[0]);
  const [scale, setScale] = useState<string>(ENTERPRISE_SCALES[1]);
  const [stackFocus, setStackFocus] = useState<string[]>(['Tally / Zoho Books']);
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

  const toggleStack = (tag: string) => {
    setStackFocus((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const buildDiagnosticSummaryText = () => {
    if (!selectedBottleneck || !recommendedModule || !recommendedPillar) return '';
    const toolsList = stackFocus.length ? stackFocus.join(', ') : 'General SME finance';
    return [
      `SME Scope & Fee Estimate — ${recommendedModule.title}`,
      `Track: ${recommendedPillar.title}`,
      `Published Fee: ${recommendedModule.priceLabel} (${recommendedModule.timeframe})`,
      `Priority bottleneck: ${selectedBottleneck.label}`,
      `Goal: ${objective}`,
      `Annual turnover: ${scale}`,
      `Current focus: ${toolsList}`,
      `Joined-up benefit: ${selectedBottleneck.synergyNote}`,
      contextNote.trim() ? `Note: ${contextNote.trim()}` : '',
      'Requested: Complimentary 20-minute founder diagnostic call.',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleBookDiscoveryCall = () => {
    const summary = buildDiagnosticSummaryText();
    onOpenAssessment(
      summary || 'SME Scope Estimate — Complimentary 20-minute founder diagnostic call requested'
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

  const handleOpenMatchingTool = () => {
    const route = recommendedModule?.benchmarkRoute || 'benchmark';
    window.history.pushState(null, '', `/benchmarks?tool=${route}`);
    onNavigateTab('benchmarks');
  };

  const resetEngine = () => {
    chatRequestVersion.current += 1;
    setStep('select');
    setSelectedBottleneckId(null);
    setObjective(MANDATE_OBJECTIVES[0]);
    setScale(ENTERPRISE_SCALES[1]);
    setStackFocus(['Tally / Zoho Books']);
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
    const scope = matched ?? selectedBottleneck;

    try {
      const historyPayload = chatReplies.slice(-4).flatMap((item) => [
        { role: 'user', text: item.question },
        { role: 'model', text: item.answer },
      ]);

      const response = await fetch('/api/bot/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: scope
            ? `[Context: ${scope.label}, Scale: ${scale}] ${question}`
            : question,
          history: historyPayload,
          visitorId: 'sme-scoping-estimator',
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (requestVersion !== chatRequestVersion.current) return;

      if (!response.ok || data.success !== true || typeof data.reply !== 'string') {
        throw new Error(
          data.error ||
            'Could not reach live advisory chat right now. Pick a bottleneck above for your fixed-fee estimate.'
        );
      }

      setChatReplies((prev) => [
        ...prev,
        { id: `reply-${Date.now()}`, question, answer: data.reply, scope },
      ]);
    } catch {
      if (requestVersion !== chatRequestVersion.current) return;
      const fallbackScope = scope ?? SCOPING_BOTTLENECKS[0];
      const fallbackModule = ADVISORY_MODULES.find((m) => m.id === fallbackScope.moduleId);
      const deterministicReply = fallbackModule
        ? `Instant Scope Match: Based on your question, start with "${fallbackModule.title}" (${fallbackModule.priceLabel} · ${fallbackModule.timeframe}).\n\nWhat it delivers: ${fallbackModule.deliverables.join(' · ')}.\nNext step: ${fallbackScope.synergyNote}`
        : `Instant Scope Match: Review "${fallbackScope.label}" below or run our free browser calculators before booking a 20-minute founder call.`;
      setChatReplies((prev) => [
        ...prev,
        { id: `reply-${Date.now()}`, question, answer: deterministicReply, scope: fallbackScope },
      ]);
    } finally {
      if (requestVersion === chatRequestVersion.current) setChatBusy(false);
    }
  };

  const stepIndex = step === 'select' ? 1 : step === 'calibrate' ? 2 : 3;

  return (
    <section
      id="financial-genie-workspace"
      aria-label="Navigalex SME Scope and Fee Estimator"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="overflow-hidden rounded-3xl border border-[#dce4f8] bg-white shadow-[0_18px_45px_-24px_rgba(20,56,245,0.18)]">
        <div className="border-b border-[#e4eaf8] bg-[#f6f8ff] px-6 py-6 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#1438f5]">
                Interactive Scope &amp; Fee Estimator
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0b1536] sm:text-3xl">
                Match your bottleneck to a fixed INR sprint in 45 seconds
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                See exact pricing, timeline, deliverables, and the matching free browser calculator before booking a call.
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

          <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-3">
            {[
              { n: 1, title: '1. Pick bottleneck' },
              { n: 2, title: '2. Turnover & stack' },
              { n: 3, title: '3. Exact fee & tool match' },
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

        <div className="p-6 sm:p-8">
          {step === 'select' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="text-lg font-bold text-[#0b1536]">
                  What is costing you cash or slowing sanction right now?
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigateTab('benchmarks')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1438f5] hover:underline"
                >
                  Or jump straight to free calculators <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {SCOPING_BOTTLENECKS.map((item) => {
                  const mod = ADVISORY_MODULES.find((m) => m.id === item.moduleId);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectBottleneck(item)}
                      className="group flex flex-col justify-between rounded-2xl border border-[#e3eaf9] bg-white p-5 text-left transition hover:border-[#1438f5] hover:bg-[#f7f9ff]"
                    >
                      <div>
                        {mod && (
                          <span className="inline-block rounded-full bg-[#eef2ff] px-2.5 py-0.5 text-[11px] font-bold text-[#1438f5]">
                            {mod.priceLabel}
                          </span>
                        )}
                        <h4 className="mt-2.5 text-base font-bold text-[#0b1536]">{item.label}</h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {item.strapline}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1438f5]">
                        Check scope <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>

              {aiProviderConfigured ? (
                <div className="rounded-2xl border border-[#e3eaf9] bg-[#f8faff] p-5 space-y-3">
                  <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
                    <p className="text-sm font-semibold text-[#0b1536]">
                      Prefer to describe your situation?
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
                      placeholder="e.g. Turnover ₹18 Cr, bank CC renewal next month, ₹40L stuck past 90 days…"
                      className="min-h-11 flex-1 rounded-xl border border-[#d5dff5] bg-white px-4 py-2.5 text-sm text-[#0b1536] outline-none placeholder:text-slate-400 focus:border-[#1438f5]"
                    />
                    <button
                      type="submit"
                      disabled={chatBusy || !chatInput.trim()}
                      className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#1438f5] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#0e2cd4] disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {chatBusy ? 'Checking…' : 'Get scope advice'}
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
                            {item.scope && (
                              <button
                                type="button"
                                onClick={() => item.scope && selectBottleneck(item.scope)}
                                className="inline-flex items-center gap-1 rounded-full bg-[#1438f5] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#0e2cd4]"
                              >
                                View estimate for {item.scope.label} <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                onOpenAssessment(`Scoping question: ${item.question}\n\nNote:\n${item.answer}`)
                              }
                              className="inline-flex items-center gap-1 rounded-full border border-[#d5dff5] bg-white px-4 py-1.5 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5]"
                            >
                              Book 20-min call
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col gap-3 rounded-2xl border border-[#e3eaf9] bg-[#f8faff] p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eef2ff] text-[#1438f5]">
                      <Calculator className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#0b1536]">
                        Need numbers before talking to anyone?
                      </p>
                      <p className="text-xs text-slate-600">
                        Check your DSCR, overdue MSMED interest, 43B(h) tax risk, or buyer contract clauses free in your browser.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        window.history.pushState(null, '', '/benchmarks?tool=dscr');
                        onNavigateTab('benchmarks');
                      }}
                      className="rounded-full border border-[#d5dff5] bg-white px-3.5 py-2 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5]"
                    >
                      DSCR Check
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        window.history.pushState(null, '', '/benchmarks?tool=43bh');
                        onNavigateTab('benchmarks');
                      }}
                      className="rounded-full border border-[#d5dff5] bg-white px-3.5 py-2 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5]"
                    >
                      43B(h) CSV Check
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        window.history.pushState(null, '', '/benchmarks?tool=reports');
                        onNavigateTab('benchmarks');
                      }}
                      className="rounded-full bg-[#1438f5] px-4 py-2 text-xs font-bold text-white hover:bg-[#0e2cd4]"
                    >
                      ₹299 / ₹499 Packs
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 'calibrate' && selectedBottleneck && recommendedModule && (
            <div className="mx-auto max-w-3xl space-y-6 animate-fadeIn">
              <button
                type="button"
                onClick={() => setStep('select')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1438f5] hover:underline"
              >
                <ChevronLeft className="h-4 w-4" /> Pick a different bottleneck
              </button>

              <div className="rounded-2xl border border-[#dce4f8] bg-[#f6f8ff] p-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#1438f5]">
                    {recommendedModule.pillarTitle}
                  </p>
                  <h3 className="mt-1 text-xl font-extrabold text-[#0b1536]">
                    {selectedBottleneck.label}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{selectedBottleneck.synergyNote}</p>
                </div>
                <span className="rounded-full bg-[#1438f5] px-3.5 py-1 text-xs font-bold text-white">
                  {recommendedModule.priceLabel}
                </span>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-[#0b1536]">
                    Primary objective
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
                    Annual turnover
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
                    Systems &amp; priorities involved
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {FOCUS_TOOLS.map((tag) => {
                      const active = stackFocus.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleStack(tag)}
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
                    Specific deadline or bank/buyer context (optional)
                  </label>
                  <input
                    id="scoping-context-note"
                    type="text"
                    value={contextNote}
                    onChange={(e) => setContextNote(e.target.value)}
                    placeholder="e.g. CC renewal due next month or ₹35L overdue from OEM buyer"
                    className="mt-2 w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-3 text-sm text-[#0b1536] outline-none focus:border-[#1438f5] focus:bg-white"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#e4eaf8] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500">
                  Instant scope &amp; INR fee breakdown—no email gate required.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStep('summary');
                    scrollToWorkspace();
                  }}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1438f5] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#0e2cd4]"
                >
                  See fee &amp; delivery plan <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {step === 'summary' && selectedBottleneck && recommendedModule && recommendedPillar && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setStep('calibrate')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1438f5] hover:underline"
                >
                  <ChevronLeft className="h-4 w-4" /> Change inputs
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopySummary()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d5dff5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copiedSummary ? 'Copied' : 'Copy scope'}
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#dce4f8] bg-white">
                <div className="border-b border-[#e4eaf8] bg-[#f6f8ff] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-bold text-[#1438f5]">
                      Matched Offer · {recommendedPillar.shortTitle}
                    </p>
                    <span className="rounded-full bg-[#1438f5] px-3.5 py-1 text-xs font-bold text-white">
                      {recommendedModule.priceLabel} · {recommendedModule.timeframe}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-2xl font-extrabold text-[#0b1536]">
                    {recommendedModule.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                    {recommendedModule.priceDetail}
                  </p>
                  <p className="mt-2 text-xs text-slate-600">
                    <strong className="text-[#0b1536]">Your fit:</strong> {scale} · {objective}
                  </p>
                </div>

                <div className="grid gap-6 p-6 lg:grid-cols-2">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        What we validate on your 20-min diagnostic call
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
                      <strong className="text-[#0b1536]">Why it compounds:</strong>{' '}
                      {selectedBottleneck.synergyNote}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Delivery rhythm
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
                    <button
                      type="button"
                      onClick={handleOpenMatchingTool}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1438f5] bg-[#eef2ff] px-4 py-2.5 text-xs font-bold text-[#1438f5] hover:bg-[#e1e9ff]"
                    >
                      <Calculator className="h-4 w-4" />
                      Start free self-check for this issue first
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-[#e4eaf8] bg-[#f6f8ff] p-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-semibold text-[#0b1536]">
                    Speak directly with a Navigalex founder — no sales reps.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleViewFullScope}
                      className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#d5dff5] bg-white px-4 py-2 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5]"
                    >
                      Full deliverables
                    </button>
                    <button
                      type="button"
                      onClick={handleBookDiscoveryCall}
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-[#1438f5] px-6 py-2 text-xs font-bold text-white hover:bg-[#0e2cd4]"
                    >
                      Book 20-Min Founder Call <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
