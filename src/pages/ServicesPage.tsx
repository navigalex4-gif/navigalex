import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import {
  ADVISORY_MODULES,
  ADVISORY_PILLARS,
  SERVICE_HANDOFFS,
  type PillarId,
} from '../lib/advisoryFramework';

export interface ServicesPageProps {
  onInquiry: (deskTitle: string) => void;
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

const RELATED_SERVICE: Record<string, string> = {
  'risk-assurance': 'controls-fraud',
  'controls-fraud': 'funding-readiness',
  'financial-clarity': 'contract-collections',
  'contract-collections': 'financial-clarity',
  'funding-readiness': 'financial-clarity',
  'back-office-ops': 'it-web-development',
  'growth-governance': 'risk-assurance',
  'strategy-sprint': 'project-delivery',
  'project-delivery': 'strategy-sprint',
  'digital-workflow-review': 'controls-fraud',
  'it-web-development': 'back-office-ops',
};

export default function ServicesPage({ onInquiry }: ServicesPageProps) {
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

  const related = recommendedModule && ADVISORY_MODULES.find(item => item.id === RELATED_SERVICE[recommendedModule.id]);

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

  return (
    <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="mx-auto max-w-3xl space-y-3 text-center">
        <p className="text-xs font-bold tracking-wide text-[#1438f5]">
          Advisory Services
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0b1536] sm:text-5xl">
          {recommendedModule
            ? recommendedModule.title
            : 'What do you need help with?'}
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          {recommendedModule
            ? 'Review what this scope covers, how long it takes, and book a quick 30-minute call to agree details.'
            : 'Choose an area or search for a problem. Open a service to see the work, the timeline and related support.'}
        </p>
        
      </header>

      {/* Recommended Single-Engagement Spotlight */}
      {recommendedModule && (
        <section
          aria-labelledby="recommended-service-heading"
          className="overflow-hidden rounded-3xl border border-[#dce4f8] bg-white shadow-sm"
        >
          <div className="border-b border-[#e4eaf8] bg-[#f6f8ff] p-6 sm:p-8">
            <p className="text-xs font-bold text-[#1438f5]">
              Your matched starting scope · {recommendedModule.pillarTitle}
            </p>
            <h2 id="recommended-service-heading" className="mt-1 text-2xl font-extrabold text-[#0b1536] sm:text-3xl">
              Service overview
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              {recommendedModule.summary}
            </p>
            <p className="mt-3 text-xs font-semibold text-slate-500">
              Typical timeline: {recommendedModule.timeframe} · {recommendedModule.regulatoryAlignment.join(' · ')}
            </p>
          </div>

          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-2">
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  What changes for your business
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
                <strong className="text-[#0b1536]">Mechanisms:</strong>{' '}
                {recommendedModule.mechanisms.join(', ')}.
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-[#e4eaf8] bg-[#f8faff] p-4 text-xs leading-relaxed text-slate-700">
                
                <p className="mt-2">
                  <strong className="text-[#0b1536]">How this connects:</strong> {recommendedModule.crossPillarSynergy}
                </p>
                {related && <a href={`/services?service=${related.id}`} className="mt-2 block font-bold text-[#1438f5] underline">Related service: {related.title}</a>}
                {recommendedModule.benchmarkRoute && <a href={`/benchmarks?tool=${recommendedModule.benchmarkRoute}`} className="mt-3 block font-bold text-[#1438f5] underline">Try the related readiness check</a>}
              </div>
              <details className="rounded-xl border border-[#e3eaf9] p-4 text-xs text-slate-600">
                <summary className="cursor-pointer font-semibold text-[#0b1536]">
                  Deliverables, inputs &amp; scope limits
                </summary>
                <div className="mt-2.5 space-y-1.5 leading-relaxed">
                  <p><strong className="text-[#0b1536]">Deliverables:</strong> {recommendedModule.deliverables.join(' · ')}</p>
                  <p><strong className="text-[#0b1536]">What we need from you:</strong> {recommendedModule.clientInputs}</p>
                  <p><strong className="text-[#0b1536]">Boundaries:</strong> {recommendedModule.exclusions}</p>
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
              Browse all services
            </button>
            <button
              type="button"
              onClick={() => onInquiry(`Briefing request — ${recommendedModule.title}`)}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-[#1438f5] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0e2cd4]"
            >
              Discuss this scope <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      )}

      {/* Clean Filter & Search Strip */}
      {!recommendedId && (
        <div className="flex flex-col gap-3 rounded-2xl border border-[#e3eaf9] bg-[#f7f9ff] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Advisory pillar filters">
            {(
              [
                ['all', 'All areas'],
                ['resilience', 'Controls & Risk'],
                ['capital', 'Cash & Back-Office'],
                ['growth', 'Growth & Board'],
                ['delivery', 'PMO, IT & Web'],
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
              placeholder="Search cash, back-office, web dev, SOX…"
              aria-label="Search advisory capabilities"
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
            <div className="flex flex-col gap-3 border-b border-[#e4eaf8] pb-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold text-[#1438f5]">{pillar.badge}</p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#0b1536]">
                  {pillar.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{pillar.outcomeSummary}</p>
              </div>
              
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {modules.map((mod) => (
                <article
                  key={mod.id}
                  className="navigalex-card flex flex-col justify-between rounded-2xl p-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold text-[#1438f5]">{mod.badge}</span>
                      <span>{mod.timeframe}</span>
                    </div>

                    <h3 className="text-lg font-extrabold leading-snug text-[#0b1536]">
                      {mod.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600">{mod.tagline}</p>

                  </div>
                  <a href={`/services?service=${mod.id}`} aria-label={`View scope for ${mod.title}`}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#1438f5] hover:underline">
                    View scope <ArrowRight className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>
          </section>
        ))}

      {!recommendedId && visiblePillars.length === 0 && (
        <div className="rounded-2xl border border-[#e3eaf9] bg-[#f8faff] p-8 text-center">
          <p className="text-sm text-slate-600">
            Nothing matched "{query}". Reset filters or book a quick chat with a practice lead.
          </p>
          <button
            type="button"
            onClick={showAll}
            className="mt-4 rounded-full bg-[#1438f5] px-5 py-2 text-xs font-bold text-white"
          >
            Show all services
          </button>
        </div>
      )}

      <p className="rounded-2xl border border-[#e3eaf9] bg-[#f7f9ff] p-5 text-xs leading-relaxed text-slate-600">
        <strong className="text-[#0b1536]">Scope note:</strong> Navigalex provides business advisory, finance, back-office operations, risk, PMO, and IT/web delivery within written client scopes. Support for SOX, IFC, IFRS, US GAAP, and ESG prepares management teams; statutory audits, legal representation, and formal tax filings remain outside scope unless carried out by licensed practitioners under separate engagement.
      </p>
    </section>
  );
}
