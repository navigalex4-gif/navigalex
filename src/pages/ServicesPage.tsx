import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import {
  ADVISORY_MODULES,
  ADVISORY_PILLARS,
  PILLAR_ROUTE_HANDOFFS,
  REGULATORY_STANDARDS,
  SERVICE_HANDOFFS,
  type PillarId,
} from '../lib/advisoryFramework';
import { ExecutiveBriefingCTA, DiagnosticCTA } from '../components/advisory/ExecutiveBriefingCTA';

export interface ServicesPageProps {
  onInquiry: (deskTitle: string, pillar?: PillarId) => void;
  onNavigateTab?: (tab: string) => void;
}

function readRecommendedService(): string | null {
  if (typeof window === 'undefined') return null;
  const service = new URLSearchParams(window.location.search).get('service');
  return service ? SERVICE_HANDOFFS[service] || null : null;
}

function readCategoryFilter(): PillarId | 'all' {
  if (typeof window === 'undefined') return 'all';
  const pathname = window.location.pathname.toLowerCase();
  const slugMatch = pathname.match(/^\/services\/([a-z0-9-]+)/);
  if (slugMatch && PILLAR_ROUTE_HANDOFFS[slugMatch[1]]) {
    return PILLAR_ROUTE_HANDOFFS[slugMatch[1]];
  }
  const cat = new URLSearchParams(window.location.search).get('category');
  if (cat && PILLAR_ROUTE_HANDOFFS[cat.toLowerCase()]) {
    return PILLAR_ROUTE_HANDOFFS[cat.toLowerCase()];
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
    window.history.replaceState(null, '', pillar === 'all' ? '/services' : `/services/${pillar}`);
  };

  return (
    <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="mx-auto max-w-3xl space-y-3 text-center">
        <p className="text-xs font-bold tracking-wide text-[#1438f5]">
          Corporate Advisory Practice
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0b1536] sm:text-5xl">
          {recommendedModule
            ? 'Recommended starting engagement scope'
            : 'Five advisory pillars. One coordinated leadership team.'}
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          {recommendedModule
            ? 'Review expected business outcomes, indicative timeline and scope boundaries ahead of your executive consultation.'
            : 'We lead with business outcomes across risk management, strategy, finance, programme assurance and enterprise IT execution.'}
        </p>
        <p className="pt-1 text-xs font-medium text-slate-500">
          Aligned with {REGULATORY_STANDARDS.map((s) => s.code).join(' · ')}
        </p>
      </header>

      {recommendedModule && (
        <section
          aria-labelledby="recommended-service-heading"
          className="overflow-hidden rounded-3xl border border-[#dce4f8] bg-white shadow-sm"
        >
          <div className="border-b border-[#e4eaf8] bg-[#f6f8ff] p-6 sm:p-8">
            <p className="text-xs font-bold text-[#1438f5]">
              Recommended Scope · {recommendedModule.pillarTitle}
            </p>
            <h2
              id="recommended-service-heading"
              className="mt-1 text-2xl font-extrabold text-[#0b1536] sm:text-3xl"
            >
              {recommendedModule.title}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              {recommendedModule.summary}
            </p>
            <p className="mt-3 text-xs font-semibold text-slate-500">
              Indicative cadence: {recommendedModule.timeframe} ·{' '}
              {recommendedModule.regulatoryAlignment.join(' · ')}
            </p>
          </div>

          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-2">
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Target outcomes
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
                <strong className="text-[#0b1536]">Delivery mechanisms:</strong>{' '}
                {recommendedModule.mechanisms.join(', ')}.
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-[#e4eaf8] bg-[#f8faff] p-4 text-xs leading-relaxed text-slate-700">
                <p>
                  <strong className="text-[#0b1536]">Cross-pillar synergy:</strong>{' '}
                  {recommendedModule.crossPillarSynergy}
                </p>
              </div>
              <details className="rounded-xl border border-[#e3eaf9] p-4 text-xs text-slate-600">
                <summary className="cursor-pointer font-semibold text-[#0b1536]">
                  How we deliver: deliverables, inputs &amp; boundaries
                </summary>
                <div className="mt-2.5 space-y-1.5 leading-relaxed">
                  <p>
                    <strong className="text-[#0b1536]">Deliverables:</strong>{' '}
                    {recommendedModule.deliverables.join(' · ')}
                  </p>
                  <p>
                    <strong className="text-[#0b1536]">Client inputs:</strong>{' '}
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
              View all five pillars
            </button>
            <ExecutiveBriefingCTA
              variant="inline"
              ctaLocation="service_spotlight"
              pillar={recommendedModule.pillarId}
              onClick={() =>
                onInquiry(`Executive Briefing — ${recommendedModule.title}`, recommendedModule.pillarId)
              }
            />
          </div>
        </section>
      )}

      {!recommendedId && (
        <div className="flex flex-col gap-3 rounded-2xl border border-[#e3eaf9] bg-[#f7f9ff] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Advisory pillar filters">
            <button
              type="button"
              aria-pressed={selectedPillar === 'all'}
              onClick={() => selectPillar('all')}
              className={
                selectedPillar === 'all'
                  ? 'min-h-9 rounded-full bg-[#1438f5] px-4 py-1.5 text-xs font-bold text-white'
                  : 'min-h-9 rounded-full border border-[#d5dff5] bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#1438f5] hover:text-[#1438f5]'
              }
            >
              All Pillars
            </button>
            {ADVISORY_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                aria-pressed={selectedPillar === pillar.id}
                onClick={() => selectPillar(pillar.id)}
                className={
                  selectedPillar === pillar.id
                    ? 'min-h-9 rounded-full bg-[#1438f5] px-4 py-1.5 text-xs font-bold text-white'
                    : 'min-h-9 rounded-full border border-[#d5dff5] bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#1438f5] hover:text-[#1438f5]'
                }
              >
                {pillar.navLabel}
              </button>
            ))}
          </div>

          <label className="flex min-h-10 items-center gap-2 rounded-full border border-[#d5dff5] bg-white px-3.5 lg:w-72">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SOX, ERM, vCFO, PMO, IT…"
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

      {!recommendedId &&
        visiblePillars.map(({ pillar, modules }) => (
          <section key={pillar.id} className="space-y-5">
            <div className="flex flex-col gap-3 border-b border-[#e4eaf8] pb-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold text-[#1438f5]">{pillar.badge}</p>
                <h2 className="mt-1 text-2xl font-extrabold text-[#0b1536]">{pillar.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{pillar.outcomeSummary}</p>
              </div>
              <p className="max-w-md rounded-2xl border border-[#e3eaf9] bg-[#f7f9ff] px-4 py-3 text-xs leading-relaxed text-slate-700">
                <strong className="text-[#0b1536]">Cross-pillar synergy:</strong>{' '}
                {pillar.synergyNarrative}
              </p>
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

                    <ul className="space-y-1.5 pt-1">
                      {mod.outcomes.slice(0, 2).map((o) => (
                        <li key={o} className="flex items-start gap-2 text-xs text-slate-700">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1438f5]" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>

                    <details className="rounded-xl border border-[#e4eaf8] bg-[#f9fbff] p-3 text-xs text-slate-600">
                      <summary className="cursor-pointer font-semibold text-[#0b1536]">
                        How we deliver &amp; scope boundaries
                      </summary>
                      <div className="mt-2 space-y-1.5 leading-relaxed">
                        <p>
                          <strong className="text-[#0b1536]">Mechanisms:</strong>{' '}
                          {mod.mechanisms.join(' · ')}
                        </p>
                        <p>
                          <strong className="text-[#0b1536]">Deliverables:</strong>{' '}
                          {mod.deliverables.join(' · ')}
                        </p>
                        <p>
                          <strong className="text-[#0b1536]">Standards:</strong>{' '}
                          {mod.regulatoryAlignment.join(', ')}
                        </p>
                        <p>
                          <strong className="text-[#0b1536]">Boundaries:</strong> {mod.exclusions}
                        </p>
                      </div>
                    </details>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#eef2fb] pt-4">
                    <ExecutiveBriefingCTA
                      variant="inline"
                      ctaLocation="services_module_card"
                      pillar={pillar.id}
                      onClick={() =>
                        onInquiry(`Executive Briefing — ${mod.title}`, pillar.id)
                      }
                    />
                    {onNavigateTab && (
                      <button
                        type="button"
                        onClick={() => onNavigateTab('diagnostic')}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1438f5] hover:underline"
                      >
                        Run Interactive Diagnostic <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

      {!recommendedId && visiblePillars.length === 0 && (
        <div className="rounded-2xl border border-[#e3eaf9] bg-[#f8faff] p-8 text-center space-y-4">
          <p className="text-sm text-slate-600">
            No advisory module matched &ldquo;{query}&rdquo;. Reset filters or run the interactive scoping diagnostic.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={showAll}
              className="rounded-full border border-[#d5dff5] bg-white px-5 py-2.5 text-xs font-bold text-[#0b1536]"
            >
              Show all pillars
            </button>
            {onNavigateTab && (
              <DiagnosticCTA
                ctaLocation="services_empty_state"
                onClick={() => onNavigateTab('diagnostic')}
              />
            )}
          </div>
        </div>
      )}

      <p className="rounded-2xl border border-[#e3eaf9] bg-[#f7f9ff] p-5 text-xs leading-relaxed text-slate-600">
        <strong className="text-[#0b1536]">Scope boundaries:</strong> Navigalex delivers corporate advisory across risk management, strategy, finance, PMO governance and enterprise IT within written engagement scopes. Alignment for SOX, IFRS, US GAAP, ESG and statutory compliance prepares management teams; statutory audits, formal legal representation and tax attestations remain exclusively with authorised auditors and legal counsel.
      </p>
    </section>
  );
}
