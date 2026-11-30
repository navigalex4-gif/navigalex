import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  FileText,
  Landmark,
  ShieldCheck,
  Upload,
} from 'lucide-react';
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
  const [activeTab, setActiveTab] = useState<DiagnosticTab>('benchmark');

  /* ── 1. Blind Benchmark & Executive Readiness Scorecard ── */
  const [scores, setScores] = useState<Record<string, number>>({});
  const answeredCount = Object.keys(scores).length;
  const benchmarkComplete = answeredCount === BLIND_BENCHMARK_DIMENSIONS.length;

  const benchmarkSummary = useMemo(() => {
    if (answeredCount === 0) return null;
    const totalPoints = Object.values(scores).reduce((sum, v) => sum + v, 0);
    const maxPoints = answeredCount * 3;
    const pct = Math.round((totalPoints / maxPoints) * 100);
    const posture =
      pct >= 78
        ? { label: 'Committee-Grade Readiness', tone: 'text-emerald-800 bg-emerald-50 border-emerald-200' }
        : pct >= 55
        ? { label: 'Transitional Governance', tone: 'text-blue-800 bg-blue-50 border-blue-200' }
        : { label: 'Elevated Operational Exposure', tone: 'text-amber-900 bg-amber-50 border-amber-200' };

    const weakest = BLIND_BENCHMARK_DIMENSIONS.filter((d) => scores[d.id] !== undefined)
      .sort((a, b) => (scores[a.id] ?? 3) - (scores[b.id] ?? 3))
      .slice(0, 2);

    const priorityPillar = weakest[0]
      ? ADVISORY_PILLARS.find((p) => p.id === weakest[0].pillarId) ?? ADVISORY_PILLARS[0]
      : ADVISORY_PILLARS[0];

    return { pct, posture, weakest, priorityPillar };
  }, [scores, answeredCount]);

  /* ── 2. Capital & Debt-Service Readiness Check (/api/cibil-scan) ── */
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

  /* ── 3. Commercial Contract Exposure Screen (/api/documents/analyze) ── */
  const [docFile, setDocFile] = useState<File | null>(null);
  const [docText, setDocText] = useState('');
  const [isAnalyzingDoc, setIsAnalyzingDoc] = useState(false);
  const [isExtractingDocument, setIsExtractingDocument] = useState(false);
  const [docResult, setDocResult] = useState<any>(null);
  const [docInputError, setDocInputError] = useState('');

  /* ── 4. Enterprise Health Assessment (/api/assessments/run) ── */
  const [diagnosticIndustry, setDiagnosticIndustry] = useState('');
  const [diagnosticRevenue, setDiagnosticRevenue] = useState('');
  const [diagnosticNotes, setDiagnosticNotes] = useState('');
  const [diagnosticInputError, setDiagnosticInputError] = useState('');
  const [isRunningDiagnostic, setIsRunningDiagnostic] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<any>(null);

  const handleScanCibil = async (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.values(cibilForm).some((value) => value === '')) {
      setCibilInputError('Enter all five financial figures (use 0 where genuinely zero).');
      return;
    }
    setCibilInputError('');
    setIsScanningCibil(true);
    try {
      const res = await fetch('/api/cibil-scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...cibilForm, visitorId }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setCibilInputError(data.error || 'Capital readiness calculation could not be completed.');
        return;
      }
      setCibilResult(data.report);
    } catch {
      setCibilInputError('Could not reach the readiness calculation service.');
    } finally {
      setIsScanningCibil(false);
    }
  };

  const handleAnalyzeDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    setDocInputError('');
    let sourceText = docText.trim();
    if (docFile && docFile.size > 2 * 1024 * 1024) {
      setDocInputError('Select a text file smaller than 2 MB.');
      return;
    }
    if (!sourceText && docFile) {
      const isText =
        /(^text\/)|(csv)|(json)/i.test(docFile.type) || /\.(txt|csv|json)$/i.test(docFile.name);
      if (!isText) {
        setDocInputError('Paste extracted clause text directly for PDF/DOCX agreements.');
        return;
      }
      setIsExtractingDocument(true);
      try {
        sourceText = (await docFile.text()).trim();
      } catch {
        setDocInputError('Unable to read the selected file.');
        return;
      } finally {
        setIsExtractingDocument(false);
      }
    }
    if (sourceText.length < 80) {
      setDocInputError('Enter at least 80 characters of commercial agreement text to screen.');
      return;
    }
    setIsAnalyzingDoc(true);
    try {
      const res = await fetch('/api/documents/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentText: sourceText,
          fileName: docFile?.name || 'Commercial Clause Extract',
          visitorId,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setDocInputError(data.error || 'Contract exposure screen could not be completed.');
        return;
      }
      setDocResult(data.analysis);
    } catch {
      setDocInputError('Unable to run contract exposure screening right now.');
    } finally {
      setIsAnalyzingDoc(false);
    }
  };

  const handleRunDiagnostic = async (e: React.FormEvent) => {
    e.preventDefault();
    setDiagnosticInputError('');
    if (!diagnosticIndustry || !diagnosticRevenue) {
      setDiagnosticInputError('Select both industry sector and annual revenue scale.');
      return;
    }
    const sourceText = diagnosticNotes.trim();
    if (sourceText.length < 40) {
      setDiagnosticInputError('Provide at least 40 characters of operating and financial context.');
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
          serviceType: 'Executive Readiness Scoping',
          financialSummary: sourceText,
          visitorId,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setDiagnosticInputError(data.error || 'Executive health diagnostic could not be generated.');
        return;
      }
      setDiagnosticResult(data.assessment);
    } catch {
      setDiagnosticInputError('Unable to reach the executive diagnostic engine.');
    } finally {
      setIsRunningDiagnostic(false);
    }
  };

  const bookBenchmarkBriefing = () => {
    if (!benchmarkSummary) return;
    const gaps = benchmarkSummary.weakest.map((w) => w.title).join(', ');
    onOpenAssessment(
      `Blind Benchmark Readiness Briefing — Score: ${benchmarkSummary.pct}% (${benchmarkSummary.posture.label})\nPriority Pillar: ${benchmarkSummary.priorityPillar.title}\nFocus Gaps: ${gaps || 'Balanced governance review'}\nRequested: Complimentary 30-minute discovery call.`
    );
  };

  return (
    <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      {/* Page Header */}
      <header className="mx-auto max-w-4xl space-y-3 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-blue-800">
          Advisory-First Executive Diagnostics
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          Live AI Financial &amp; Commercial Assessments
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600">
          Benchmark your governance posture, stress-test debt-service readiness, or screen commercial exposure—culminating in a complimentary 30-minute Practice Lead briefing.
        </p>
      </header>

      {/* Clean Tab Selector (Prevents Visual Overload) */}
      <div
        role="tablist"
        aria-label="Executive assessment modules"
        className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {(
          [
            { id: 'benchmark', label: 'Blind Readiness Benchmark', sub: '6-pillar governance posture', icon: BarChart3 },
            { id: 'dscr', label: 'Capital & DSCR Readiness', sub: 'Lender coverage & working capital', icon: Landmark },
            { id: 'contract', label: 'Contract Risk Screen', sub: 'Indemnity & payment terms', icon: FileText },
            { id: 'health', label: 'Executive Health Brief', sub: 'Tailored operational review', icon: Activity },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-blue-700 bg-blue-700 text-white shadow-md'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-slate-50'
              }`}
            >
              <span
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  active ? 'bg-white/15 text-white' : 'bg-blue-50 text-blue-700'
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold leading-snug">{tab.label}</span>
                <span className={`mt-0.5 block text-xs ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                  {tab.sub}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* ─── TAB 1: BLIND READINESS BENCHMARK ─── */}
      {activeTab === 'benchmark' && (
        <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 animate-fadeIn">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Blind Benchmark Assessment · No Sensitive Figures Required
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-950">
                Executive Governance &amp; Capital Readiness Scorecard
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Rate each operational dimension below to calibrate your readiness posture against institutional expectations.
              </p>
            </div>
            <div className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700">
              {answeredCount} of {BLIND_BENCHMARK_DIMENSIONS.length} dimensions scored
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {BLIND_BENCHMARK_DIMENSIONS.map((dim, idx) => (
              <div key={dim.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                    0{idx + 1} · {dim.title}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{dim.question}</p>
                </div>
                <div className="space-y-2">
                  {dim.options.map((opt) => {
                    const chosen = scores[dim.id] === opt.score;
                    return (
                      <button
                        key={opt.score}
                        type="button"
                        aria-pressed={chosen}
                        onClick={() => setScores((prev) => ({ ...prev, [dim.id]: opt.score }))}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                          chosen
                            ? 'border-blue-700 bg-blue-700 font-semibold text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            chosen ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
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
            <div className="rounded-2xl border border-blue-200 bg-slate-950 p-6 text-white space-y-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-300">
                    {benchmarkComplete ? 'Complete Blind Benchmark Posture' : 'Preliminary Benchmark Posture'}
                  </span>
                  <h3 className="mt-1 text-2xl font-extrabold">
                    Readiness Index: {benchmarkSummary.pct}% · {benchmarkSummary.posture.label}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    Recommended Lead Pillar: <strong className="text-white">{benchmarkSummary.priorityPillar.title}</strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={bookBenchmarkBriefing}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500"
                >
                  <CalendarClock className="h-4 w-4" />
                  Book 30-Min Readiness Briefing
                </button>
              </div>
              {benchmarkSummary.weakest.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {benchmarkSummary.weakest.map((gap) => (
                    <div key={gap.id} className="rounded-xl border border-slate-800 bg-slate-900 p-3.5 text-xs">
                      <span className="font-bold text-amber-300">Priority Remediation Area:</span>
                      <p className="mt-1 font-semibold text-white">{gap.title}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* ─── TAB 2: BANK & CAPITAL DSCR READINESS ─── */}
      {activeTab === 'dscr' && (
        <section
          id="bank-dscr-scanner"
          className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 animate-fadeIn"
        >
          <div className="border-b border-slate-100 pb-5">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Capital Efficiency · Indicative Debt-Service Screening
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-950">
              Bank &amp; Institutional Funding Readiness Calculator
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Evaluate indicative DSCR, facility share, and overdue receivables intensity ahead of a lender or board capital discussion.
            </p>
          </div>

          <form onSubmit={handleScanCibil} className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Annual Business Turnover (₹ Cr)
              </label>
              <input
                type="number"
                step="any"
                value={cibilForm.turnover}
                onChange={(e) => setCibilForm({ ...cibilForm, turnover: e.target.value })}
                placeholder="e.g. 25"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Total Monthly Loan EMIs (₹ Lakhs)
              </label>
              <input
                type="number"
                step="any"
                value={cibilForm.monthlyEmi}
                onChange={(e) => setCibilForm({ ...cibilForm, monthlyEmi: e.target.value })}
                placeholder="e.g. 8.5"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Sanctioned CC / OD Limit (₹ Cr)
              </label>
              <input
                type="number"
                step="any"
                value={cibilForm.ccLimit}
                onChange={(e) => setCibilForm({ ...cibilForm, ccLimit: e.target.value })}
                placeholder="e.g. 4.0"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Overdue Receivables &gt; 90 Days (₹ Lakhs)
              </label>
              <input
                type="number"
                step="any"
                value={cibilForm.overdueDebtors}
                onChange={(e) => setCibilForm({ ...cibilForm, overdueDebtors: e.target.value })}
                placeholder="e.g. 60"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Annual Operating Profit / EBITDA (₹ Cr)
              </label>
              <input
                type="number"
                step="any"
                min="0"
                value={cibilForm.annualOperatingProfit}
                onChange={(e) =>
                  setCibilForm({ ...cibilForm, annualOperatingProfit: e.target.value })
                }
                placeholder="e.g. 3.2"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={isScanningCibil}
                className="w-full rounded-xl bg-emerald-700 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:opacity-60"
              >
                {isScanningCibil ? 'Computing Capital Readiness…' : 'Calculate Indicative Readiness Posture'}
              </button>
            </div>
            {cibilInputError && (
              <div role="alert" className="sm:col-span-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                {cibilInputError}
              </div>
            )}
          </form>

          {cibilResult && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <span className="text-[11px] font-bold uppercase text-slate-500">Indicative DSCR</span>
                  <span className="mt-1 block text-lg font-extrabold text-blue-700">{cibilResult.calculatedDscr}</span>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <span className="text-[11px] font-bold uppercase text-slate-500">Annualised EMI</span>
                  <span className="mt-1 block text-lg font-extrabold text-slate-900">{cibilResult.annualEmi}</span>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <span className="text-[11px] font-bold uppercase text-slate-500">Overdue Receivables Share</span>
                  <span className="mt-1 block text-lg font-extrabold text-slate-900">{cibilResult.overdueReceivablesShareOfTurnover}</span>
                </div>
              </div>
              <div className="space-y-1.5">
                {(cibilResult.observations || []).map((obs: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700">
                    <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
                    <span>{obs}</span>
                  </div>
                ))}
              </div>
              <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-[11px] text-amber-900">
                {cibilResult.calculationDisclaimer || 'Indicative screening only. Confirm with a qualified finance professional.'}
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenAssessment(
                    `Capital & Lender Readiness Briefing — Indicative DSCR: ${cibilResult.calculatedDscr}; Overdue Share: ${cibilResult.overdueReceivablesShareOfTurnover}`
                  )
                }
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
              >
                Book Complimentary 30-Min Capital &amp; vCFO Briefing <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* ─── TAB 3: CONTRACT RISK SCREEN ─── */}
      {activeTab === 'contract' && (
        <section
          id="contract-risk-scanner"
          className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 animate-fadeIn"
        >
          <div className="border-b border-slate-100 pb-5">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Commercial Risk Governance · Agreement Screening
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-950">
              Commercial Contract Exposure Screen
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Screen indemnity, limitation of liability, payment triggers, and termination clauses before executive sign-off.
            </p>
          </div>

          <form onSubmit={handleAnalyzeDocument} className="space-y-5">
            <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 text-center">
              <input
                id="contract-file-upload-live"
                type="file"
                accept=".txt,.csv,.json"
                onChange={(e) => setDocFile(e.target.files?.[0] || null)}
                className="hidden"
              />
              <label htmlFor="contract-file-upload-live" className="flex cursor-pointer flex-col items-center gap-1.5">
                <Upload className="h-6 w-6 text-blue-700" />
                <span className="text-sm font-bold text-slate-800">
                  {docFile ? docFile.name : 'Upload TXT/CSV contract extract (optional)'}
                </span>
                <span className="text-xs text-slate-500">Or paste commercial clauses directly below</span>
              </label>
            </div>

            <textarea
              rows={5}
              value={docText}
              onChange={(e) => setDocText(e.target.value)}
              placeholder="Paste indemnity, limitation of liability, payment milestones, or termination clauses…"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 p-4 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            />

            <button
              type="submit"
              disabled={isAnalyzingDoc || isExtractingDocument || (!docText.trim() && !docFile)}
              className="w-full rounded-xl bg-blue-700 py-3.5 text-sm font-bold text-white transition hover:bg-blue-800 disabled:opacity-50"
            >
              {isAnalyzingDoc || isExtractingDocument
                ? 'Screening Commercial Exposure…'
                : 'Screen Commercial Clauses'}
            </button>

            {docInputError && (
              <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                {docInputError}
              </div>
            )}
          </form>

          {docResult && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-950">Exposure Summary · {docResult.fileName}</h3>
                </div>
                <span className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-800">
                  {docResult.riskScore} · {docResult.riskLevel}
                </span>
              </div>
              <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700">
                {docResult.summary}
              </p>
              {(docResult.clauses || []).length > 0 && (
                <div className="space-y-2">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase text-rose-700">
                    <AlertTriangle className="h-4 w-4" /> Priority Clause Findings
                  </p>
                  {docResult.clauses.slice(0, 4).map((clause: string, idx: number) => (
                    <div key={idx} className="rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-800">
                      {idx + 1}. {clause}
                    </div>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={() =>
                  onOpenAssessment(
                    `Commercial Contract Briefing — Document: ${docResult.fileName} (${docResult.riskScore} · ${docResult.riskLevel})`
                  )
                }
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
              >
                Book 30-Min Commercial Risk Briefing <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* ─── TAB 4: ENTERPRISE HEALTH BRIEF ─── */}
      {activeTab === 'health' && (
        <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 animate-fadeIn">
          <div className="border-b border-slate-100 pb-5">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              Cross-Pillar Transformation · AI-Assisted Scoping
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-950">
              Executive Business Health Assessment
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Provide key operational facts (avoid confidential IDs) to receive an AI-structured diagnostic brief and data-gap checklist.
            </p>
          </div>

          <form onSubmit={handleRunDiagnostic} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <select
                value={diagnosticIndustry}
                onChange={(e) => setDiagnosticIndustry(e.target.value)}
                aria-label="Industry sector"
              >
                <option value="" disabled>Select industry sector</option>
                <option>Manufacturing &amp; Engineering</option>
                <option>Exporters &amp; International Trade</option>
                <option>Distributors &amp; Wholesale</option>
                <option>Real Estate, Infrastructure &amp; Construction</option>
                <option>Financial Services &amp; Fintech</option>
                <option>Healthcare &amp; Life Sciences</option>
                <option>Technology &amp; Professional Services</option>
              </select>

              <select
                value={diagnosticRevenue}
                onChange={(e) => setDiagnosticRevenue(e.target.value)}
                aria-label="Annual revenue scale"
              >
                <option value="" disabled>Select annual revenue scale</option>
                <option>&lt; ₹5 Cr</option>
                <option>₹5 Cr – ₹25 Cr</option>
                <option>₹25 Cr – ₹100 Cr</option>
                <option>₹100 Cr – ₹250 Cr</option>
                <option>₹250 Cr+</option>
              </select>
            </div>

            <textarea
              rows={5}
              value={diagnosticNotes}
              onChange={(e) => setDiagnosticNotes(e.target.value)}
              placeholder="e.g. Revenue ₹48 Cr; EBITDA margin compressed by 220 bps; 90-day receivables rising; ERP rollout delayed by 4 months…"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 p-4 text-sm text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none"
            />

            <button
              type="submit"
              disabled={isRunningDiagnostic}
              className="w-full rounded-xl bg-indigo-700 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-800 disabled:opacity-60"
            >
              {isRunningDiagnostic ? 'Synthesising Executive Brief…' : 'Generate Executive Health Brief'}
            </button>

            {diagnosticInputError && (
              <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                {diagnosticInputError}
              </div>
            )}
          </form>

          {diagnosticResult && (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-base font-bold text-slate-950">
                Executive Brief · {diagnosticResult.industry} ({diagnosticResult.revenue})
              </h3>
              <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
                {diagnosticResult.report.executiveSummary}
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-bold uppercase text-rose-700">Key Findings</p>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                    {(diagnosticResult.report.keyFindings || []).map((f: string, idx: number) => (
                      <li key={idx}>• {f}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-bold uppercase text-emerald-700">Recommended Actions</p>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                    {(diagnosticResult.report.actionSteps || []).map((a: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenAssessment(
                    `Executive Health Assessment Briefing — ${diagnosticResult.industry} (${diagnosticResult.revenue})\nSummary: ${diagnosticResult.report.executiveSummary}`
                  )
                }
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
              >
                Book 30-Min Discovery Call on These Findings <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* Advisory Guardrail Note */}
      <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
        <span>
          All benchmark scores and diagnostic tools are executive scoping aids aligned with corporate governance best practices (SOX, IFRS, US GAAP, ESG). They do not constitute statutory audit opinions, legal advice, or lending commitments.
        </span>
      </div>
    </section>
  );
}
