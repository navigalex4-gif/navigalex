import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Upload } from 'lucide-react';
import {
  ADVISORY_PILLARS,
  BLIND_BENCHMARK_DIMENSIONS,
} from '../lib/advisoryFramework';

export interface LiveAssessmentsPageProps {
  visitorId: string;
  onOpenAssessment: (concern?: string) => void;
}

type DiagnosticTab = 'benchmark' | 'dscr' | 'contract' | 'health';

export default function LiveAssessmentsPage({
  visitorId,
  onOpenAssessment,
}: LiveAssessmentsPageProps) {
  const [activeTab, setActiveTab] = useState<DiagnosticTab>(() => {
    const tool = new URLSearchParams(window.location.search).get('tool');
    if (tool === 'dscr' || tool === 'contract' || tool === 'health') return tool;
    return window.location.pathname === '/43b-h-check' ? 'contract' : 'benchmark';
  });

  /* ── 1. Blind Benchmark ── */
  const [scores, setScores] = useState<Record<string, number>>({});
  const answeredCount = Object.keys(scores).length;

  const benchmarkSummary = useMemo(() => {
    if (answeredCount === 0) return null;
    const totalPoints = Object.values(scores).reduce((sum, v) => sum + v, 0);
    const pct = Math.round((totalPoints / (answeredCount * 3)) * 100);
    const posture =
      pct >= 78 ? 'Strong footing' : pct >= 55 ? 'Steady, with gaps to tighten' : 'Needs early attention';

    const weakest = BLIND_BENCHMARK_DIMENSIONS.filter((d) => scores[d.id] !== undefined)
      .sort((a, b) => (scores[a.id] ?? 3) - (scores[b.id] ?? 3))
      .slice(0, 2);

    const priorityPillar = weakest[0]
      ? ADVISORY_PILLARS.find((p) => p.id === weakest[0].pillarId) ?? ADVISORY_PILLARS[0]
      : ADVISORY_PILLARS[0];

    return { pct, posture, weakest, priorityPillar };
  }, [scores, answeredCount]);

  /* ── 2. DSCR & Bank Readiness ── */
  const [cibilForm, setCibilForm] = useState({
    turnover: '',
    monthlyEmi: '',
    ccLimit: '',
    overdueDebtors: '',
    annualOperatingProfit: '',
  });
  const [isScanningCibil, setIsScanningCibil] = useState(false);
  const [cibilResult, setCibilResult] = useState<any>(null);
  const [cibilInputError, setCibilInputError] = useState('');

  /* ── 3. Contract Exposure Check ── */
  const [docFile, setDocFile] = useState<File | null>(null);
  const [docText, setDocText] = useState('');
  const [isAnalyzingDoc, setIsAnalyzingDoc] = useState(false);
  const [isExtractingDocument, setIsExtractingDocument] = useState(false);
  const [docResult, setDocResult] = useState<any>(null);
  const [docInputError, setDocInputError] = useState('');

  /* ── 4. Business Health Brief ── */
  const [diagnosticIndustry, setDiagnosticIndustry] = useState('');
  const [diagnosticRevenue, setDiagnosticRevenue] = useState('');
  const [diagnosticNotes, setDiagnosticNotes] = useState('');
  const [diagnosticInputError, setDiagnosticInputError] = useState('');
  const [isRunningDiagnostic, setIsRunningDiagnostic] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<any>(null);

  const handleScanCibil = async (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.values(cibilForm).some((value) => value === '')) {
      setCibilInputError('Enter all five figures (use 0 if an item does not apply).');
      return;
    }
    setCibilInputError('');
    setIsScanningCibil(true);
    try {
      const res = await fetch('/api/debt-service-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...cibilForm, visitorId }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setCibilInputError(data.error || 'Could not calculate readiness figures.');
        return;
      }
      setCibilResult(data.report);
    } catch {
      setCibilInputError('Could not reach the readiness check right now.');
    } finally {
      setIsScanningCibil(false);
    }
  };

  const handleAnalyzeDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    setDocInputError('');
    let sourceText = docText.trim();
    if (docFile && docFile.size > 2 * 1024 * 1024) {
      setDocInputError('Choose a text file under 2 MB.');
      return;
    }
    if (!sourceText && docFile) {
      const isText =
        /(^text\/)|(csv)|(json)/i.test(docFile.type) || /\.(txt|csv|json)$/i.test(docFile.name);
      if (!isText) {
        setDocInputError('Please paste clause text directly for PDF or Word files.');
        return;
      }
      setIsExtractingDocument(true);
      try {
        sourceText = (await docFile.text()).trim();
      } catch {
        setDocInputError('Could not read the selected file.');
        return;
      } finally {
        setIsExtractingDocument(false);
      }
    }
    if (sourceText.length < 80) {
      setDocInputError('Paste at least 80 characters of contract text.');
      return;
    }
    setIsAnalyzingDoc(true);
    try {
      const res = await fetch('/api/documents/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentText: sourceText,
          fileName: docFile?.name || 'Contract Clause Extract',
          visitorId,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setDocInputError(data.error || 'Could not complete the contract check.');
        return;
      }
      setDocResult(data.analysis);
    } catch {
      setDocInputError('Could not run the contract check right now.');
    } finally {
      setIsAnalyzingDoc(false);
    }
  };

  const handleRunDiagnostic = async (e: React.FormEvent) => {
    e.preventDefault();
    setDiagnosticInputError('');
    if (!diagnosticIndustry || !diagnosticRevenue) {
      setDiagnosticInputError('Select your sector and revenue range.');
      return;
    }
    const sourceText = diagnosticNotes.trim();
    if (sourceText.length < 40) {
      setDiagnosticInputError('Share at least a couple of sentences on your current situation.');
      return;
    }
    setIsRunningDiagnostic(true);
    try {
      const res = await fetch('/api/assessments/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          industry: diagnosticIndustry,
          revenue: diagnosticRevenue,
          serviceType: 'Business Health Readiness',
          financialSummary: sourceText,
          visitorId,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setDiagnosticInputError(data.error || 'Could not create the health summary.');
        return;
      }
      setDiagnosticResult(data.assessment);
    } catch {
      setDiagnosticInputError('Could not reach the health check right now.');
    } finally {
      setIsRunningDiagnostic(false);
    }
  };

  const bookBenchmarkBriefing = () => {
    if (!benchmarkSummary) return;
    const gaps = benchmarkSummary.weakest.map((w) => w.title).join(', ');
    onOpenAssessment(
      `Readiness Benchmark — Score: ${benchmarkSummary.pct}% (${benchmarkSummary.posture})\nPriority Area: ${benchmarkSummary.priorityPillar.title}\nFocus Topics: ${gaps || 'General readiness check'}\nRequested: Complimentary 30-minute discovery call.`
    );
  };

  return (
    <section className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <header className="mx-auto max-w-3xl space-y-3 text-center">
        <p className="text-xs font-bold tracking-wide text-[#1438f5]">
          Readiness Checks
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0b1536] sm:text-5xl">
          See where you stand before booking a call
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          Start with the general check, or choose a tool for a financing, contract or operating question.
        </p>
      </header>

      {/* Simple Pill Tabs */}
      <div
        role="tablist"
        aria-label="Readiness tools"
        className="flex flex-wrap justify-center gap-2"
      >
        {(
          [
            ['benchmark', '3-Min Readiness Benchmark'],
            ['dscr', 'Bank & DSCR Check'],
            ['contract', 'Contract Risk Check'],
            ['health', 'Business Health Check'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            onClick={() => {
              setActiveTab(id);
              window.history.replaceState(null, '', id === 'benchmark' ? '/benchmarks' : `/benchmarks?tool=${id}`);
            }}
            className={
              activeTab === id
                ? 'min-h-10 rounded-full bg-[#1438f5] px-5 py-2 text-xs font-bold text-white'
                : 'min-h-10 rounded-full border border-[#d5dff5] bg-white px-5 py-2 text-xs font-semibold text-slate-700 hover:border-[#1438f5] hover:text-[#1438f5]'
            }
          >
            {label}
          </button>
        ))}
      </div>

      {/* ─── TAB 1: BLIND READINESS BENCHMARK ─── */}
      {activeTab === 'benchmark' && (
        <section className="space-y-6 rounded-3xl border border-[#dce4f8] bg-white p-6 sm:p-8 animate-fadeIn">
          <div className="flex flex-col gap-2 border-b border-[#eef2fb] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-[#0b1536]">
                6-Point Governance &amp; Cash Readiness Scorecard
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Tap the option that sounds closest to how things run today. No sensitive data needed.
              </p>
            </div>
            <span className="text-xs font-bold text-[#1438f5]">
              {answeredCount} / {BLIND_BENCHMARK_DIMENSIONS.length} answered
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {BLIND_BENCHMARK_DIMENSIONS.map((dim, idx) => (
              <div key={dim.id} className="rounded-2xl border border-[#e4eaf8] bg-[#f9fbff] p-4 space-y-2.5">
                <div>
                  <span className="text-[11px] font-bold text-[#1438f5]">
                    0{idx + 1} · {dim.title}
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-[#0b1536]">{dim.question}</p>
                </div>
                <div className="space-y-1.5">
                  {dim.options.map((opt) => {
                    const chosen = scores[dim.id] === opt.score;
                    return (
                      <button
                        key={opt.score}
                        type="button"
                        aria-pressed={chosen}
                        onClick={() => setScores((prev) => ({ ...prev, [dim.id]: opt.score }))}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-xs transition ${
                          chosen
                            ? 'border-[#1438f5] bg-[#1438f5] font-semibold text-white'
                            : 'border-[#e3eaf9] bg-white text-slate-700 hover:border-[#9eb3fb]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className={`shrink-0 text-[10px] font-semibold ${chosen ? 'text-blue-100' : 'text-slate-400'}`}>
                          {opt.posture}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {benchmarkSummary && (
            <div className="flex flex-col gap-4 rounded-2xl border border-[#cfdafa] bg-[#f4f7ff] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#1438f5]">{answeredCount === BLIND_BENCHMARK_DIMENSIONS.length ? "Your benchmark result" : "Preliminary result"}</p>
                <h3 className="text-2xl font-extrabold text-[#0b1536]">
                  {benchmarkSummary.pct}% · {benchmarkSummary.posture}
                </h3>
                <p className="text-xs text-slate-600">
                  Suggested starting area: <strong className="text-[#0b1536]">{benchmarkSummary.priorityPillar.title}</strong>
                  {benchmarkSummary.weakest.length > 0 && ` · Focus on ${benchmarkSummary.weakest.map((w) => w.title).join(' & ')}`}
                </p>
              </div>
              <a href={`/services?category=${benchmarkSummary.priorityPillar.id}`} className="inline-flex min-h-11 items-center text-sm font-bold text-[#1438f5] underline">Explore suggested services</a>
              <button
                type="button"
                onClick={bookBenchmarkBriefing}
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#1438f5] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0e2cd4]"
              >
                Book 30-Min Readiness Briefing <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* ─── TAB 2: BANK & DSCR CHECK ─── */}
      {activeTab === 'dscr' && (
        <section
          id="bank-dscr-scanner"
          className="space-y-6 rounded-3xl border border-[#dce4f8] bg-white p-6 sm:p-8 animate-fadeIn"
        >
          <div>
            <h2 className="text-xl font-extrabold text-[#0b1536]">Bank &amp; Debt-Service Readiness Check</h2>
            <p className="mt-1 text-sm text-slate-600">
              See your indicative DSCR and overdue receivables share before speaking with lenders.
            </p>
          </div>

          <form onSubmit={handleScanCibil} className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0b1536]">Annual Turnover (₹ Cr)</label>
              <input
                type="number"
                step="any"
                value={cibilForm.turnover}
                onChange={(e) => setCibilForm({ ...cibilForm, turnover: e.target.value })}
                placeholder="e.g. 25"
                className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0b1536]">Monthly Loan EMIs (₹ Lakhs)</label>
              <input
                type="number"
                step="any"
                value={cibilForm.monthlyEmi}
                onChange={(e) => setCibilForm({ ...cibilForm, monthlyEmi: e.target.value })}
                placeholder="e.g. 8.5"
                className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0b1536]">CC / OD Limit (₹ Cr)</label>
              <input
                type="number"
                step="any"
                value={cibilForm.ccLimit}
                onChange={(e) => setCibilForm({ ...cibilForm, ccLimit: e.target.value })}
                placeholder="e.g. 4.0"
                className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0b1536]">Overdue Receivables &gt; 90 Days (₹ Lakhs)</label>
              <input
                type="number"
                step="any"
                value={cibilForm.overdueDebtors}
                onChange={(e) => setCibilForm({ ...cibilForm, overdueDebtors: e.target.value })}
                placeholder="e.g. 60"
                className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-[#0b1536]">Annual Operating Profit (₹ Cr)</label>
              <input
                type="number"
                step="any"
                min="0"
                value={cibilForm.annualOperatingProfit}
                onChange={(e) => setCibilForm({ ...cibilForm, annualOperatingProfit: e.target.value })}
                placeholder="e.g. 3.2"
                className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] px-4 py-2.5 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={isScanningCibil}
                className="rounded-full bg-[#1438f5] px-6 py-3 text-xs font-bold text-white hover:bg-[#0e2cd4] disabled:opacity-60"
              >
                {isScanningCibil ? 'Calculating…' : 'Calculate readiness'}
              </button>
            </div>
            {cibilInputError && (
              <p role="alert" className="sm:col-span-2 rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs text-amber-900">
                {cibilInputError}
              </p>
            )}
          </form>

          {cibilResult && (
            <div className="space-y-4 rounded-2xl border border-[#dce4f8] bg-[#f7f9ff] p-5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-white p-4 border border-[#e4eaf8]">
                  <span className="text-xs text-slate-500">Indicative DSCR</span>
                  <p className="mt-1 text-lg font-extrabold text-[#1438f5]">{cibilResult.calculatedDscr}</p>
                </div>
                <div className="rounded-xl bg-white p-4 border border-[#e4eaf8]">
                  <span className="text-xs text-slate-500">Yearly EMI</span>
                  <p className="mt-1 text-lg font-extrabold text-[#0b1536]">{cibilResult.annualEmi}</p>
                </div>
                <div className="rounded-xl bg-white p-4 border border-[#e4eaf8]">
                  <span className="text-xs text-slate-500">Overdue Receivables Share</span>
                  <p className="mt-1 text-lg font-extrabold text-[#0b1536]">{cibilResult.overdueReceivablesShareOfTurnover}</p>
                </div>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {(cibilResult.observations || []).map((obs: string, idx: number) => (
                  <li key={idx}>• {obs}</li>
                ))}
              </ul>
              <p className="text-[11px] text-slate-500">{cibilResult.calculationDisclaimer}</p>
              <button
                type="button"
                onClick={() =>
                  onOpenAssessment(
                    `Bank & Lender Readiness Briefing — Indicative DSCR: ${cibilResult.calculatedDscr}; Overdue Share: ${cibilResult.overdueReceivablesShareOfTurnover}`
                  )
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#1438f5] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0e2cd4]"
              >
                Book 30-min lender readiness call <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* ─── TAB 3: CONTRACT RISK CHECK ─── */}
      {activeTab === 'contract' && (
        <section
          id="contract-risk-scanner"
          className="space-y-5 rounded-3xl border border-[#dce4f8] bg-white p-6 sm:p-8 animate-fadeIn"
        >
          <div>
            <h2 className="text-xl font-extrabold text-[#0b1536]">Commercial Contract Check</h2>
            <p className="mt-1 text-sm text-slate-600">
              Paste key clauses to highlight payment traps, uncapped indemnity, or unfair exit terms.
            </p>
          </div>

          <form onSubmit={handleAnalyzeDocument} className="space-y-4">
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-[#c5d3f6] bg-[#f8faff] p-4 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5]">
              <Upload className="h-4 w-4 text-[#1438f5]" />
              <span>{docFile ? docFile.name : 'Attach TXT/CSV clause file (optional)'}</span>
              <input
                id="contract-file-upload-live"
                type="file"
                accept=".txt,.csv,.json"
                onChange={(e) => setDocFile(e.target.files?.[0] || null)}
                className="sr-only"
              />
            </label>

            <textarea
              rows={5}
              value={docText}
              onChange={(e) => setDocText(e.target.value)}
              placeholder="Paste payment terms, indemnity, limitation of liability, or termination wording…"
              className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] p-4 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
            />

            <button
              type="submit"
              disabled={isAnalyzingDoc || isExtractingDocument || (!docText.trim() && !docFile)}
              className="rounded-full bg-[#1438f5] px-6 py-3 text-xs font-bold text-white hover:bg-[#0e2cd4] disabled:opacity-50"
            >
              {isAnalyzingDoc || isExtractingDocument ? 'Checking clauses…' : 'Check contract risks'}
            </button>
            {docInputError && (
              <p role="alert" className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs text-amber-900">
                {docInputError}
              </p>
            )}
          </form>

          {docResult && (
            <div className="space-y-4 rounded-2xl border border-[#dce4f8] bg-[#f7f9ff] p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#0b1536]">{docResult.fileName}</h3>
                <span className="text-xs font-bold text-[#1438f5]">{docResult.riskScore} · {docResult.riskLevel}</span>
              </div>
              <p className="text-sm text-slate-700">{docResult.summary}</p>
              {(docResult.clauses || []).length > 0 && (
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {docResult.clauses.slice(0, 4).map((clause: string, idx: number) => (
                    <li key={idx}>• {clause}</li>
                  ))}
                </ul>
              )}
              <button
                type="button"
                onClick={() =>
                  onOpenAssessment(`Contract Check Briefing — ${docResult.fileName} (${docResult.riskScore})`)
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#1438f5] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0e2cd4]"
              >
                Book 30-min commercial call <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* ─── TAB 4: BUSINESS HEALTH CHECK ─── */}
      {activeTab === 'health' && (
        <section className="space-y-5 rounded-3xl border border-[#dce4f8] bg-white p-6 sm:p-8 animate-fadeIn">
          <div>
            <h2 className="text-xl font-extrabold text-[#0b1536]">Business Health Check</h2>
            <p className="mt-1 text-sm text-slate-600">
              Share a quick snapshot of where things stand (avoid confidential details) for a short action brief.
            </p>
          </div>

          <form onSubmit={handleRunDiagnostic} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <select
                value={diagnosticIndustry}
                onChange={(e) => setDiagnosticIndustry(e.target.value)}
                aria-label="Sector"
              >
                <option value="" disabled>Choose your sector</option>
                <option>Manufacturing &amp; Engineering</option>
                <option>Exporters &amp; International Trade</option>
                <option>Distributors &amp; Wholesale</option>
                <option>Real Estate &amp; Construction</option>
                <option>Financial Services &amp; Fintech</option>
                <option>Healthcare &amp; Education</option>
                <option>Technology &amp; Services</option>
              </select>

              <select
                value={diagnosticRevenue}
                onChange={(e) => setDiagnosticRevenue(e.target.value)}
                aria-label="Annual revenue"
              >
                <option value="" disabled>Annual revenue range</option>
                <option>&lt; ₹5 Cr</option>
                <option>₹5 Cr – ₹25 Cr</option>
                <option>₹25 Cr – ₹100 Cr</option>
                <option>₹100 Cr – ₹250 Cr</option>
                <option>₹250 Cr+</option>
              </select>
            </div>

            <textarea
              rows={4}
              value={diagnosticNotes}
              onChange={(e) => setDiagnosticNotes(e.target.value)}
              placeholder="e.g. Revenue ₹45 Cr; margins slipped 2%; receivables ageing past 90 days; ERP rollout running behind schedule…"
              className="w-full rounded-xl border border-[#d5dff5] bg-[#f9fbff] p-4 text-sm text-[#0b1536] focus:border-[#1438f5] focus:bg-white focus:outline-none"
            />

            <button
              type="submit"
              disabled={isRunningDiagnostic}
              className="rounded-full bg-[#1438f5] px-6 py-3 text-xs font-bold text-white hover:bg-[#0e2cd4] disabled:opacity-60"
            >
              {isRunningDiagnostic ? 'Building summary…' : 'Create health summary'}
            </button>
            {diagnosticInputError && (
              <p role="alert" className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs text-amber-900">
                {diagnosticInputError}
              </p>
            )}
          </form>

          {diagnosticResult && (
            <div className="space-y-4 rounded-2xl border border-[#dce4f8] bg-[#f7f9ff] p-5">
              <p className="text-sm text-slate-700">{diagnosticResult.report.executiveSummary}</p>
              <div className="grid gap-4 sm:grid-cols-2 text-xs text-slate-700">
                <div className="rounded-xl bg-white p-4 border border-[#e4eaf8]">
                  <p className="font-bold text-[#0b1536]">Key findings</p>
                  <ul className="mt-2 space-y-1">
                    {(diagnosticResult.report.keyFindings || []).map((f: string, idx: number) => (
                      <li key={idx}>• {f}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-white p-4 border border-[#e4eaf8]">
                  <p className="font-bold text-[#0b1536]">Next moves</p>
                  <ul className="mt-2 space-y-1">
                    {(diagnosticResult.report.actionSteps || []).map((a: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1438f5]" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenAssessment(`Business Health Briefing — ${diagnosticResult.industry} (${diagnosticResult.revenue})`)
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#1438f5] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0e2cd4]"
              >
                Book 30-min call on these findings <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </section>
      )}
    </section>
  );
}
