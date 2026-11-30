import React from 'react';
import { ExecutiveBriefingCTA, DiagnosticCTA } from './ExecutiveBriefingCTA';

export interface CTABandProps {
  eyebrow?: string;
  heading: string;
  description: string;
  onBookBriefing: () => void;
  onRunDiagnostic: () => void;
  ctaLocation: string;
  pillar?: string;
}

export default function CTABand({
  eyebrow = 'Executive Consultation',
  heading,
  description,
  onBookBriefing,
  onRunDiagnostic,
  ctaLocation,
  pillar,
}: CTABandProps) {
  return (
    <section className="border-t border-[#e8eefb] bg-white py-14 px-4 sm:px-6 sm:py-16">
      <div className="spaceship-banner-light mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl border border-[#dce4f8] p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-bold tracking-wide text-[#1438f5]">{eyebrow}</p>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#0b1536] sm:text-3xl">
            {heading}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">{description}</p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <ExecutiveBriefingCTA
            onClick={onBookBriefing}
            ctaLocation={ctaLocation}
            pillar={pillar}
          />
          <DiagnosticCTA
            onClick={onRunDiagnostic}
            ctaLocation={ctaLocation}
            pillar={pillar}
          />
        </div>
      </div>
    </section>
  );
}
