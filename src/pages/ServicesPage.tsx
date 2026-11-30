import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock3,
  Layers,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  ADVISORY_MODULES,
  ADVISORY_PILLARS,
  REGULATORY_STANDARDS,
  SERVICE_HANDOFFS,
  type PillarId,
} from '../lib/advisoryFramework';

export interface ServicesPageProps {
  onInquiry: (deskTitle: string) => void;
  onNavigateTab?: (tab: string) => void;
}

function readRecommendedService(): string | null {
  if (typeof window === 'undefined') return null;
  const service = new URLSearchParams(window.location.search).get('service');
  return service ? SERVICE_HANDOFFS[service] || null : null;
}

function readCategoryFilter(): PillarId | 'all' {
  if (typeof window === 'undefined') return 'all';
  const cat = new URLSearchParams(window.location.search).get('category');
  if (cat === 'resilience' || cat === 'capital' || cat === 'growth' || cat === 'delivery') {
    return cat;
  }
  return 'all';
}

export default function ServicesPage({ onInquiry, onNavigateTab }: ServicesPageProps) {
  const [query, setQuery] = useState('');
  const [recommendedId, setRecommendedId] = useState<string | null>(readRecommendedService);
  const [selectedPillar, setSelectedPillar] = useState<PillarId | 'all'>(() => {
    const rec = readRecommendedService();
    if (rec) {
      return ADVISORY_MODULES.find((m) => m.id === rec)?.pillarId ?? 'all';
    }
    return readCategoryFilter();
  });

  const recommendedModule = useMemo(
    () => ADVISORY_MODULES.find((m) => m.id === recommendedId) ?? null,
    [recommendedId]
  );

  const visiblePillars = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ADVISORY_PILLARS.filter((p) => selectedPillar === 'all' || p.id === selectedPillar)
      .map((pillar) => {
        const modules = ADVISORY_MODULES.filter((m) => {
          if (m.pillarId !== pillar.id) return false;
          if (!q) return true;
          return [
            m.title,
            m.pillarTitle,
            m.problemHook,
            m.tagline,
            m.summary,
            ...m.outcomes,
            ...m.mechanisms,
            ...m.regulatoryAlignment,
          ]
            .join(' ')
            .toLowerCase()
            .includes(q);
        });
        return { pillar, modules };
      })
      .filter((group) => group.modules.length > 0);
  }, [selectedPillar, query]);

  const showAll = () => {
    setQuery('');
    setRecommendedId(null);
    setSelectedPillar('all');
    window.history.replaceState(null, '', '/services');
  };

  const selectPillar = (pillar: PillarId | 'all') => {
    setQuery('');
    setRecommendedId(null);
    setSelectedPillar(pillar);
    window.history.replaceState(null, '', pillar === 'all' ? '/services' : `/services?category=${pillar}`);
  };

  const accentBorderMap: Record<string, string> = {
    blue: 'border-t-blue-700',
    emerald: 'border-t-emerald-700',
    indigo: 'border-t-indigo-700',
    violet: 'border-t-violet-700',
  };

  const accentBadgeMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-800 border-blue-200',
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    indigo: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    violet: 'bg-violet-50 text-violet-800 border-violet-200',
  };

  return (
    <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      {/* Page Header */}
      <header className="mx-auto max-w-4xl space-y-4 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-blue-800">
          Navigalex Advisory Architecture
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
          {recommendedModule
            ? 'Recommended Engagement Scope'
            : 'Four integrated pillars. Built around measurable outcomes.'}
        </h1>
        <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-600">
          {recommendedModule
            ? 'Review the outcome framing, underlying mechanisms, regulatory alignment, and engagement boundaries before booking your 30-minute discovery briefing.'
            : 'Every engagement leads with business transformation and governance resilience—integrating vCFO Advisory, ERM, and PMO governance as an extension of your leadership team.'}
        </p>

        {/* Regulatory Trust Strip */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {REGULATORY_STANDARDS.map((std) => (
            <span
              key={std.code}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-blue-700" />
              {std.code}
            </span>
          ))}
        </div>
      </header>

      {/* Recommended Single-Engagement Spotlight (from Genie deep-link) */}
      {recommendedModule && (
        <section
          aria-labelledby="recommended-service-heading"
          className="overflow-hidden rounded-3xl border border-blue-200 bg-white shadow-lg"
        >
          <div className="bg-slate-950 p-6 text-white sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600/30 border border-blue-400/30 px-3 py-1 text-xs font-semibold text-blue-100">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Tailored Scope Match · {recommendedModule.pillarTitle}
                </span>
                <h2 id="recommended-service-heading" className="text-2xl font-extrabold sm:text-3xl">
                  {recommendedModule.title}
                </h2>
                <p className="max-w-3xl text-sm leading-relaxed text-slate-300">
                  {recommendedModule.summary}
                </p>
              </div>
              <div className="shrink-0 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-xs">
                <span className="block text-slate-400">Indicative Horizon</span>
                <span className="mt-1 block font-bold text-white">{recommendedModule.timeframe}</span>
              </div>
            </div>
          </div>

          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-2">
            <div className="space-y-5">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Business Outcomes Delivered
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {recommendedModule.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-800">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Underlying Mechanisms
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {recommendedModule.mechanisms.map((mech) => (
                    <span
                      key={mech}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
                    >
                      {mech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Anonymised Engagement Proof
                </p>
                <p className="mt-1 text-sm text-slate-800">{recommendedModule.caseProof}</p>
              </div>
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-800">
                  Cross-Disciplinary Synergy
                </p>
                <p className="mt-1 text-sm text-slate-800">{recommendedModule.crossPillarSynergy}</p>
              </div>
              <details className="rounded-xl border border-slate-200 p-4 text-xs text-slate-600">
                <summary className="cursor-pointer font-bold text-slate-800">
                  Required inputs, deliverables &amp; scope boundaries
                </summary>
                <div className="mt-3 space-y-2 leading-relaxed">
                  <p>
                    <strong className="text-slate-900">Deliverables:</strong> {recommendedModule.deliverables.join(' · ')}
                  </p>
                  <p>
                    <strong className="text-slate-900">Client inputs:</strong> {recommendedModule.clientInputs}
                  </p>
                  <p>
                    <strong className="text-slate-900">Regulatory alignment:</strong>{' '}
                    {recommendedModule.regulatoryAlignment.join(', ')}
                  </p>
                  <p>
                    <strong className="text-slate-900">Scope boundary:</strong> {recommendedModule.exclusions}
                  </p>
                </div>
              </details>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <button
              type="button"
              onClick={showAll}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Explore all 4 advisory pillars
            </button>
            <button
              type="button"
              onClick={() => onInquiry(`Executive Briefing — ${recommendedModule.title}`)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-800"
            >
              Book Complimentary 30-Min Discovery Call <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* Pillar Filter Bar + Search */}
      {!recommendedId && (
        <section
          aria-label="Filter advisory pillars"
          className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:p-6"
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Advisory pillar filters">
              {(
                [
                  ['all', 'All 4 Pillars'],
                  ['resilience', 'Resilience & Controls'],
                  ['capital', 'Capital & vCFO'],
                  ['growth', 'Strategy & Board'],
                  ['delivery', 'PMO & Digital'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={selectedPillar === id}
                  onClick={() => selectPillar(id)}
                  className={
                    selectedPillar === id
                      ? 'min-h-10 rounded-full bg-blue-700 px-4 py-2 text-xs font-bold text-white shadow-xs sm:text-sm'
                      : 'min-h-10 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-800 sm:text-sm'
                  }
                >
                  {label}
                </button>
              ))}
            </div>

            <label className="flex min-h-10 items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 lg:w-80">
              <Search className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search SOX, vCFO, PMO, IFRS, ERM…"
                aria-label="Search advisory capabilities"
                className="w-full min-w-0 py-2 text-sm text-slate-900 outline-none"
              />
              {(query || selectedPillar !== 'all') && (
                <button
                  type="button"
                  onClick={showAll}
                  className="shrink-0 text-xs font-semibold text-blue-700 hover:underline"
                >
                  Reset
                </button>
              )}
            </label>
          </div>
        </section>
      )}

      {/* Pillar Sections */}
      {!recommendedId &&
        visiblePillars.map(({ pillar, modules }) => {
          const PillarIcon = pillar.Icon;
          return (
            <section
              key={pillar.id}
              className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8"
            >
              {/* Pillar Header + Anonymized Case Impact */}
              <div className="grid gap-5 border-b border-slate-100 pb-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${accentBadgeMap[pillar.accent]}`}
                    >
                      <PillarIcon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
                      {pillar.badge}
                    </span>
                  </div>
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
                    {pillar.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">{pillar.outcomeSummary}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pillar.regulatoryTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-800">
                      <Layers className="h-3 w-3" /> {pillar.synergyPair}
                    </span>
                  </div>
                </div>

                {/* Anonymised Case Proof Box */}
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                    <Award className="h-4 w-4" /> Anonymised Engagement Proof
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-800">
                    {pillar.anonymizedCaseSummary}
                  </p>
                </div>
              </div>

              {/* Outcome-Led Engagement Cards (Compact + Progressive Disclosure) */}
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {modules.map((mod) => {
                  const ModIcon = mod.Icon;
                  return (
                    <article
                      key={mod.id}
                      className={`flex flex-col justify-between rounded-2xl border border-slate-200 border-t-4 ${accentBorderMap[pillar.accent]} bg-slate-50/50 p-5 transition hover:bg-white hover:shadow-md`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 border border-slate-200">
                            <ModIcon className="h-3.5 w-3.5 text-blue-700" />
                            {mod.badge}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                            <Clock3 className="h-3.5 w-3.5" />
                            {mod.timeframe}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-lg font-extrabold leading-snug text-slate-950">
                            {mod.title}
                          </h3>
                          <p className="mt-1.5 text-xs font-semibold text-blue-800">
                            Solves: {mod.problemHook}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-slate-600">{mod.tagline}</p>
                        </div>

                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                            Key Business Outcomes
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {mod.outcomes.slice(0, 2).map((o) => (
                              <li key={o} className="flex items-start gap-2 text-xs text-slate-700">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                                <span>{o}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            Underlying Mechanisms
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {mod.mechanisms.map((mech) => (
                              <span
                                key={mech}
                                className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-700"
                              >
                                {mech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <details className="rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-600">
                          <summary className="cursor-pointer font-semibold text-slate-800">
                            Deliverables, inputs &amp; scope limits
                          </summary>
                          <div className="mt-2.5 space-y-2 leading-relaxed">
                            <p>
                              <strong className="text-slate-900">Deliverables:</strong>{' '}
                              {mod.deliverables.join('; ')}
                            </p>
                            <p>
                              <strong className="text-slate-900">Inputs:</strong> {mod.clientInputs}
                            </p>
                            <p>
                              <strong className="text-slate-900">Boundary:</strong> {mod.exclusions}
                            </p>
                          </div>
                        </details>
                      </div>

                      <div className="mt-5 flex flex-col gap-2 border-t border-slate-200 pt-4">
                        <button
                          type="button"
                          onClick={() => onInquiry(`Executive Briefing — ${mod.title}`)}
                          className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-800"
                        >
                          Book Executive Briefing <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                        {mod.benchmarkRoute && onNavigateTab && (
                          <button
                            type="button"
                            onClick={() => onNavigateTab('benchmarks')}
                            className="inline-flex min-h-9 w-full items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            Run Readiness Benchmark <ArrowRight className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}

      {!recommendedId && visiblePillars.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
          <p className="text-sm text-slate-600">
            No advisory modules matched "{query}". Reset filters or speak directly with a Practice Lead.
          </p>
          <div className="mt-4 flex justify-center gap-3">
            <button
              type="button"
              onClick={showAll}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800"
            >
              Show all pillars
            </button>
            <button
              type="button"
              onClick={() => onInquiry('Custom Executive Scoping Briefing')}
              className="rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-bold text-white"
            >
              Book Briefing
            </button>
          </div>
        </div>
      )}

      {/* Governance & Scope Boundaries */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
        <h3 className="text-sm font-bold text-slate-900">
          Professional Scope, Independence &amp; Regulatory Alignment
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Navigalex delivers business advisory, financial transformation, risk governance, and PMO enablement within written engagement scopes agreed with each client. Regulatory readiness work (including SOX, IFC, IFRS, US GAAP, and ESG alignment) supports management preparation and control design; statutory audit opinions, legal representation, tax attestations, and regulatory certifications remain outside scope unless executed by appropriately licensed professionals under separate engagement.
        </p>
      </div>
    </section>
  );
}
