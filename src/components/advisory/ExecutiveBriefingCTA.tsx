import React from 'react';
import { ArrowRight } from 'lucide-react';
import { trackEvent } from '../../lib/analytics';

export interface ExecutiveBriefingCTAProps {
  onClick: () => void;
  ctaLocation: string;
  pillar?: string;
  variant?: 'primary' | 'secondary' | 'header' | 'inline';
  className?: string;
}

/**
 * Standardised primary executive consultation CTA used site-wide to keep
 * conversion copy and analytics properties uniform across every page.
 */
export function ExecutiveBriefingCTA({
  onClick,
  ctaLocation,
  pillar,
  variant = 'primary',
  className = '',
}: ExecutiveBriefingCTAProps) {
  const handleClick = () => {
    const eventName =
      ctaLocation === 'header' || ctaLocation === 'mobile_nav'
        ? 'nav_cta_click'
        : 'hero_cta_click';
    trackEvent(eventName, {
      cta_location: ctaLocation,
      pillar,
      label: 'Book an Executive Briefing',
    });
    onClick();
  };

  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-full font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1438f5] focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap';

  const variantStyles: Record<NonNullable<ExecutiveBriefingCTAProps['variant']>, string> = {
    primary: 'min-h-12 bg-[#1438f5] px-7 py-3 text-sm text-white hover:bg-[#0e2cd4]',
    secondary:
      'min-h-11 border border-[#cfdafa] bg-white px-6 py-2.5 text-sm text-[#0b1536] hover:border-[#1438f5] hover:text-[#1438f5]',
    header:
      'min-h-10 bg-[#1438f5] px-4 py-2 text-xs text-white hover:bg-[#0e2cd4] sm:px-5 sm:text-sm',
    inline:
      'min-h-10 bg-[#1438f5] px-5 py-2 text-xs text-white hover:bg-[#0e2cd4]',
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`.trim()}
    >
      <span>Book an Executive Briefing</span>
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </button>
  );
}

export interface DiagnosticCTAProps {
  onClick: () => void;
  ctaLocation: string;
  pillar?: string;
  className?: string;
}

export function DiagnosticCTA({
  onClick,
  ctaLocation,
  pillar,
  className = '',
}: DiagnosticCTAProps) {
  const handleClick = () => {
    trackEvent(ctaLocation === 'hero' ? 'hero_cta_click' : 'diagnostic_start', {
      cta_location: ctaLocation,
      pillar,
      label: 'Run Interactive Diagnostic',
    });
    onClick();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex min-h-12 items-center justify-center rounded-full border border-[#cfdafa] bg-white px-7 py-3 text-sm font-semibold text-[#0b1536] transition hover:border-[#1438f5] hover:text-[#1438f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1438f5] focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap ${className}`.trim()}
    >
      Run Interactive Diagnostic
    </button>
  );
}
