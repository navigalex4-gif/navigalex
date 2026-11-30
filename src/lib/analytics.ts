export type AnalyticsEventName =
  | 'hero_cta_click'
  | 'nav_cta_click'
  | 'diagnostic_start'
  | 'diagnostic_step_complete'
  | 'diagnostic_complete'
  | 'lead_submitted'
  | 'briefing_form_submit'
  | 'booking_confirmed'
  | 'pillar_page_view'
  | 'accordion_expand';

export interface AnalyticsProperties {
  pillar?: string;
  cta_location?: string;
  intent_score?: number;
  label?: string;
  step?: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function getOrCreateVisitorId(): string {
  if (typeof window === 'undefined') return 'v_client';
  try {
    const existing = window.localStorage.getItem('navigalex_visitor_id');
    if (existing) return existing;
  } catch {
    /* localStorage may be blocked */
  }
  const generated =
    'v_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
  try {
    window.localStorage.setItem('navigalex_visitor_id', generated);
  } catch {
    /* ignore storage write error */
  }
  return generated;
}

export function captureUtmParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
  const result: Record<string, string> = {};
  for (const key of keys) {
    const value = params.get(key)?.trim();
    if (value) result[key] = value.slice(0, 120);
  }
  return result;
}

/**
 * Dispatches structured UX and conversion telemetry to Navigalex's server tracker
 * and optional browser dataLayer/gtag listeners without blocking navigation.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  properties: AnalyticsProperties = {}
): void {
  if (typeof window === 'undefined') return;

  const payload = {
    event: eventName,
    pillar: properties.pillar || '',
    cta_location: properties.cta_location || '',
    intent_score:
      typeof properties.intent_score === 'number' ? properties.intent_score : undefined,
    label: properties.label || '',
    step: properties.step || '',
  };

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(payload);
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    }
  } catch {
    /* third-party listeners must not interrupt flow */
  }

  try {
    const visitorId = getOrCreateVisitorId();
    const detailSummary = [
      eventName,
      properties.pillar ? `pillar=${properties.pillar}` : '',
      properties.cta_location ? `loc=${properties.cta_location}` : '',
      typeof properties.intent_score === 'number'
        ? `intent=${properties.intent_score}`
        : '',
    ]
      .filter(Boolean)
      .join(' | ');

    void fetch('/api/track/activity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        visitorId,
        eventName,
        properties: payload,
        path: window.location.pathname || '/',
        details: detailSummary.slice(0, 480),
      }),
    }).catch(() => undefined);
  } catch {
    /* ignore network failures during navigation */
  }
}
