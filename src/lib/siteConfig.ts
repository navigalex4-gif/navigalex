export interface PublicHealthState {
  integrations: {
    inquiryEmailConfigured: boolean;
    aiProviderConfigured: boolean;
    cashfreeConfigured: boolean;
    adminConfigured: boolean;
  };
  publicContact?: {
    whatsappNumber?: string;
    contactEmail?: string;
    calendlyUrl?: string;
    founderFinanceName?: string;
    founderOpsName?: string;
    officeCity?: string;
  };
}

export const DEFAULT_HEALTH_STATE: PublicHealthState = {
  integrations: {
    inquiryEmailConfigured: false,
    aiProviderConfigured: false,
    cashfreeConfigured: false,
    adminConfigured: false,
  },
};

export function buildWhatsAppHref(rawNumber?: string, message?: string): string | null {
  if (!rawNumber) return null;
  const digits = rawNumber.replace(/\D/g, '');
  if (digits.length < 10) return null;
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${normalized}${query}`;
}
