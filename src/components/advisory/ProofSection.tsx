import React from 'react';

export interface CaseSummaryItem {
  id: string;
  pillarSlug: string;
  sector: string;
  challenge: string;
  intervention: string;
  outcome: string;
}

export interface CaseSummaryProps {
  item: CaseSummaryItem;
}

export function CaseSummary({ item }: CaseSummaryProps) {
  return (
    <article className="rounded-2xl border border-[#dce4f8] bg-white p-6 space-y-3">
      <p className="text-xs font-bold tracking-wide text-[#1438f5]">{item.sector}</p>
      <div className="space-y-2 text-xs leading-relaxed text-slate-600">
        <p>
          <strong className="text-[#0b1536]">Challenge:</strong> {item.challenge}
        </p>
        <p>
          <strong className="text-[#0b1536]">Intervention:</strong> {item.intervention}
        </p>
        <p className="rounded-xl border border-[#e6ecfa] bg-[#f7f9ff] px-3.5 py-2.5 text-slate-700">
          <strong className="text-[#0b1536]">Outcome:</strong> {item.outcome}
        </p>
      </div>
    </article>
  );
}

export interface ImpactMetricItem {
  id: string;
  label: string;
  value: string;
  note: string;
}

export interface ImpactMetricsProps {
  metrics: ImpactMetricItem[];
}

export function ImpactMetrics({ metrics }: ImpactMetricsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <div
          key={metric.id}
          className="rounded-2xl border border-[#dce4f8] bg-[#f7f9ff] p-5 space-y-1.5"
        >
          <p className="text-xs font-bold text-[#1438f5]">{metric.label}</p>
          <p className="text-base font-extrabold text-[#0b1536]">{metric.value}</p>
          <p className="text-xs leading-relaxed text-slate-600">{metric.note}</p>
        </div>
      ))}
    </div>
  );
}
