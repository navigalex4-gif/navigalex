import React from 'react';
import { REGULATORY_STANDARDS } from '../../lib/advisoryFramework';

export interface StandardsStripProps {
  relevantCodes?: string[];
  compact?: boolean;
}

export default function StandardsStrip({ relevantCodes, compact = false }: StandardsStripProps) {
  const items = relevantCodes?.length
    ? REGULATORY_STANDARDS.filter((std) =>
        relevantCodes.some((code) =>
          std.code.toLowerCase().includes(code.toLowerCase()) ||
          code.toLowerCase().includes(std.code.toLowerCase())
        )
      )
    : [...REGULATORY_STANDARDS];

  const displayed = items.length ? items : [...REGULATORY_STANDARDS];

  return (
    <section
      aria-label="Regulatory standards and frameworks"
      className={compact ? 'py-6' : 'border-b border-[#e8eefb] bg-[#f7f9ff] px-4 py-8 sm:px-6'}
    >
      <div className="mx-auto max-w-6xl space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-xs font-bold tracking-wide text-[#1438f5]">
            Standards &amp; Regulatory Alignment
          </p>
          <p className="text-xs text-slate-500">
            Management advisory and readiness alignment — statutory audit sign-off remains with appointed auditors.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {displayed.map((std) => (
            <div
              key={std.code}
              className="rounded-xl border border-[#dce4f8] bg-white px-4 py-3"
            >
              <span className="inline-block rounded-md bg-[#eef2ff] px-2.5 py-0.5 text-xs font-bold text-[#1438f5]">
                {std.code}
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {std.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
