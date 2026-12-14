import React, { useMemo, useState } from 'react';
import { ArrowRight, Ban, Check, Search } from 'lucide-react';
import {
  ADVISORY_MODULES,
  ADVISORY_PILLARS,
  ANTI_SCOPE_LIST,
  SERVICE_HANDOFFS,
  type PillarId,
} from '../lib/advisoryFramework';

export interface ServicesPageProps {
  onInquiry: (deskTitle: string) => void;
  onNavigateTab: (tab: string) => void;
}

function readRecommendedService(): string | null {
  if (typeof window === 'undefined') return null;
  const service = new URLSearchParams(window.location.search).get('service');
  return service ? SERVICE_HANDOFFS[service] || null : null;
}

function readCategoryFilter(): PillarId | 'all' {
  if (typeof window === 'undefined') return 'all';
  const cat = new URLSearchParams(window.location.search).get('category');
  if (cat === 'credit' || cat === 'recovery' || cat === 'cash-cfo') {
    return cat;
  }
  return 'all';
}

const RELATED_SERVICE: Record<string, string> = {
  'bank-credit-cma': 'cash-recovery-treds',
  'cash-recovery-treds': 'working-capital-sprint',
  'working-capital-sprint': 'fractional-finance-desk',
  'fractional-finance-desk': 'bank-credit-cma',
};

const TOOL_LABELS: Record<string, string> = {
  dscr: 'Run free Bank & DSCR Check',
  contract: 'Run free Contract Clause Screen',
  '43bh': 'Run free 43B(h) / 37(2)(g) Ledger Check',
  reports: 'Open Instant ₹299/₹499 PDF Tools',
  health: 'Run free Business Health Screen',
};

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

  const related =
    recommendedModule &&
    ADVISORY_MODULES.find((item) => item.id === RELATED_SERVICE[recommendedModule.id]);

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
            m.priceLabel,
            m.idealFor,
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

  const openModule = (moduleId: string) => {
    setRecommendedId(moduleId);
    window.history.pushState(null, '', `/services?service=${moduleId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    window.history.replaceState(
      null,
      '',
      pillar === 'all' ? '/services' : `/services?category=${pillar}`
    );
  };

  return (
    <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="mx-auto max-w-3xl space-y-3 text-center">
        <p className="text-xs font-bold tracking-wide text-[#1438f5]">
          Two-Founder SME Advisory · Fixed INR Scope
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0b1536] sm:text-5xl">
          {recommendedModule ? recommendedModule.title : 'Four focused offers built for Indian SMEs'}
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          {recommendedModule
            ? `${recommendedModule.priceLabel} · ${recommendedModule.timeframe}. Review exact deliverables and book a 20-minute call directly with a founder.`
            : 'No bloated 11-service agency menus. Start with a fixed-fee diagnostic sprint or our capped monthly Fractional Finance Desk alongside your existing CA.'}
        </p>
      </header>

      {/* Recommended Single-Engagement Spotlight */}
      {recommendedModule && (
        <section
          aria-labelledby="recommended-service-heading"
          className="overflow-hidden rounded-3xl border border-[#dce4f8] bg-white shadow-sm"
        >
          <div className="border-b border-[#e4eaf8] bg-[#f6f8ff] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-bold text-[#1438f5]">
                Matched scope · {recommendedModule.pillarTitle}
              </p>
              <span className="rounded-full bg-[#1438f5] px-3.5 py-1 text-xs font-bold text-white">
                {recommendedModule.priceLabel} · {recommendedModule.timeframe}
              </span>
            </div>
            <h2
              id="recommended-service-heading"
              className="mt-2 text-2xl font-extrabold text-[#0b1536] sm:text-3xl"
            >
              What you get &amp; who it is built for
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              {recommendedModule.summary}
            </p>
            <p className="mt-3 text-xs font-semibold text-slate-600">
              <strong className="text-[#0b1536]">Pricing terms:</strong> {recommendedModule.priceDetail}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {recommendedModule.regulatoryAlignment.join(' · ')}
            </p>
          </div>

          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-2">
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Concrete deliverables &amp; outcomes
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {recommendedModule.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#1438f5]" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-slate-600">
                <strong className="text-[#0b1536]">Best for:</strong> {recommendedModule.idealFor}.
              </p>
              <p className="text-xs text-slate-600">
                <strong className="text-[#0b1536]">Mechanisms:</strong>{' '}
                {recommendedModule.mechanisms.join(', ')}.
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-[#e4eaf8] bg-[#f8faff] p-4 text-xs leading-relaxed text-slate-700 space-y-2.5">
                <p>
                  <strong className="text-[#0b1536]">How this connects:</strong>{' '}
                  {recommendedModule.crossPillarSynergy}
                </p>
                {related && (
                  <a
                    href={`/services?service=${related.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      openModule(related.id);
                    }}
                    className="block font-bold text-[#1438f5] underline"
                  >
                    Next logical offer: {related.title} ({related.priceLabel})
                  </a>
                )}
                {recommendedModule.benchmarkRoute && (
                  <a
                    href={
                      recommendedModule.benchmarkRoute === '43bh'
                        ? '/benchmarks?tool=43bh'
                        : recommendedModule.benchmarkRoute === 'reports'
                        ? '/benchmarks?tool=reports'
                        : `/benchmarks?tool=${recommendedModule.benchmarkRoute}`
                    }
                    onClick={(e) => {
                      e.preventDefault();
                      const route = recommendedModule.benchmarkRoute!;
                      window.history.pushState(null, '', `/benchmarks?tool=${route}`);
                      onNavigateTab('benchmarks');
                    }}
                    className="block font-bold text-[#1438f5] underline"
                  >
                    {TOOL_LABELS[recommendedModule.benchmarkRoute] ?? 'Try the related free tool'} →
                  </a>
                )}
              </div>

              <details className="rounded-xl border border-[#e3eaf9] p-4 text-xs text-slate-600" open>
                <summary className="cursor-pointer font-semibold text-[#0b1536]">
                  Deliverables, inputs needed &amp; scope limits
                </summary>
                <div className="mt-2.5 space-y-1.5 leading-relaxed">
                  <p>
                    <strong className="text-[#0b1536]">Deliverables:</strong>{' '}
                    {recommendedModule.deliverables.join(' · ')}
                  </p>
                  <p>
                    <strong className="text-[#0b1536]">What we need from you:</strong>{' '}
                    {recommendedModule.clientInputs}
                  </p>
                  <p>
                    <strong className="text-[#0b1536]">Boundaries:</strong>{' '}
                    {recommendedModule.exclusions}
                  </p>
                </div>
              </details>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#e4eaf8] bg-[#f6f8ff] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <button
              type="button"
              onClick={showAll}
              className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#d5dff5] bg-white px-4 py-2 text-xs font-semibold text-[#0b1536] hover:border-[#1438f5]"
            >
              Browse all 4 offers
            </button>
            <button
              type="button"
              onClick={() =>
                onInquiry(
                  `Briefing request — ${recommendedModule.title} (${recommendedModule.priceLabel})`
                )
              }
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-[#1438f5] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0e2cd4]"
            >
              Book 20-min call for this scope <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      )}

      {/* Filter & Search Strip */}
      {!recommendedId && (
        <div className="flex flex-col gap-3 rounded-2xl border border-[#e3eaf9] bg-[#f7f9ff] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="SME advisory track filters">
            {(
              [
                ['all', 'All offers'],
                ['credit', 'Bank Credit & CMA'],
                ['recovery', 'Collections & TReDS'],
                ['cash-cfo', 'Cash & Fractional CFO'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={selectedPillar === id}
                onClick={() => selectPillar(id)}
                className={
                  selectedPillar === id
                    ? 'min-h-9 rounded-full bg-[#1438f5] px-4 py-1.5 text-xs font-bold text-white'
                    : 'min-h-9 rounded-full border border-[#d5dff5] bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#1438f5] hover:text-[#1438f5]'
                }
              >
                {label}
              </button>
            ))}
          </div>

          <label className="flex min-h-10 items-center gap-2 rounded-full border border-[#d5dff5] bg-white px-3.5 lg:w-72">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search CMA, 43B(h), TReDS, cash…"
              aria-label="Search SME advisory offers"
              className="w-full min-w-0 py-1.5 text-xs text-[#0b1536] outline-none"
            />
            {(query || selectedPillar !== 'all') && (
              <button
                type="button"
                onClick={showAll}
                className="shrink-0 text-xs font-semibold text-[#1438f5] hover:underline"
              >
                Clear
              </button>
            )}
          </label>
        </div>
      )}

      {/* Pillar Groups */}
      {!recommendedId &&
        visiblePillars.map(({ pillar, modules }) => (
          <section key={pillar.id} className="space-y-5">
            <div className="flex flex-col gap-2 border-b border-[#e4eaf8] pb-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold text-[#1438f5]">
                  {pillar.badge} · {pillar.startingPrice}
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#0b1536]">{pillar.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{pillar.outcomeSummary}</p>
              </div>
              <p className="text-xs font-semibold text-slate-500">{pillar.painStat}</p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {modules.map((mod) => (
                <article
                  key={mod.id}
                  className="navigalex-card flex flex-col justify-between rounded-2xl p-6"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#1438f5]">{mod.badge}</span>
                      <span className="rounded-full bg-[#eef2ff] px-3 py-1 font-bold text-[#0b1536]">
                        {mod.priceLabel} · {mod.timeframe}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold leading-snug text-[#0b1536]">
                      {mod.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600">{mod.tagline}</p>

                    <ul className="space-y-1.5 pt-1 text-xs text-slate-700">
                      {mod.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1438f5]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#eef2fb] pt-4">
                    <a
                      href={`/services?service=${mod.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openModule(mod.id);
                      }}
                      aria-label={`View scope for ${mod.title}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1438f5] hover:underline"
                    >
                      See scope &amp; inputs <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onInquiry(`Briefing request — ${mod.title} (${mod.priceLabel})`)}
                      className="rounded-full bg-[#1438f5] px-4 py-2 text-xs font-bold text-white hover:bg-[#0e2cd4]"
                    >
                      Book call
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

      {!recommendedId && visiblePillars.length === 0 && (
        <div className="rounded-2xl border border-[#e3eaf9] bg-[#f8faff] p-8 text-center">
          <p className="text-sm text-slate-600">
            Nothing matched &ldquo;{query}&rdquo;. Reset filters or book a quick chat directly with a founder.
          </p>
          <button
            type="button"
            onClick={showAll}
            className="mt-4 rounded-full bg-[#1438f5] px-5 py-2 text-xs font-bold text-white"
          >
            Show all offers
          </button>
        </div>
      )}

      {/* Anti-Scope / Why Two Founders Stay Focused */}
      <section className="rounded-3xl border border-[#dce4f8] bg-[#f7f9ff] p-6 sm:p-8 space-y-5">
        <div className="max-w-2xl">
          <p className="text-xs font-bold text-[#1438f5]">Scope discipline</p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#0b1536]">
            What we deliberately don&apos;t do
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Two founders cannot serve 50 disparate mandates well. Keeping hard exclusions protects quality, turnaround speed, and your ROI.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {ANTI_SCOPE_LIST.map((item) => (
            <div key={item.avoid} className="rounded-2xl border border-[#e3eaf9] bg-white p-4">
              <p className="flex items-center gap-2 text-sm font-bold text-[#0b1536]">
                <Ban className="h-4 w-4 shrink-0 text-amber-600" />
                {item.avoid}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.why}</p>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
