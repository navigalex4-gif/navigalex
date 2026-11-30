import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { AdvisoryPillar } from '../../lib/advisoryFramework';

export interface PillarCardProps {
  pillar: AdvisoryPillar;
  index: number;
  onExplore: (pillar: AdvisoryPillar) => void;
}

export default function PillarCard({ pillar, index, onExplore }: PillarCardProps) {
  return (
    <article className="navigalex-card flex flex-col justify-between rounded-2xl p-6">
      <div className="space-y-2.5">
        <p className="text-xs font-bold text-[#1438f5]">
          {String(index + 1).padStart(2, '0')} · {pillar.navLabel}
        </p>
        <h3 className="text-xl font-extrabold leading-snug text-[#0b1536]">
          {pillar.outcomeHeadline}
        </h3>
        <p className="text-sm leading-relaxed text-slate-600">
          {pillar.oneLineDescription}
        </p>
      </div>

      <div className="mt-5 border-t border-[#eef2fb] pt-4">
        <button
          type="button"
          onClick={() => onExplore(pillar)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1438f5] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1438f5] rounded cursor-pointer"
        >
          <span>Explore {pillar.navLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
