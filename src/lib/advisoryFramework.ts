import { FileText, Landmark, ShieldCheck, Wallet, type LucideIcon } from 'lucide-react';

export type PillarId = 'payments' | 'lenders' | 'cash';

export interface AdvisoryModule {
  id: string;
  pillarId: PillarId;
  pillarTitle: string;
  title: string;
  badge: string;
  problemHook: string;
  tagline: string;
  summary: string;
  outcomes: string[];
  mechanisms: string[];
  deliverables: string[];
  regulatoryAlignment: string[];
  crossPillarSynergy: string;
  clientInputs: string;
  timeframe: string;
  exclusions: string;
  Icon: LucideIcon;
  benchmarkRoute?: 'dscr' | 'contract' | 'health';
}

export interface AdvisoryPillar {
  id: PillarId;
  title: string;
  shortTitle: string;
  badge: string;
  outcomeHeadline: string;
  outcomeSummary: string;
  mechanisms: string[];
  regulatoryTags: string[];
  Icon: LucideIcon;
}

export const ADVISORY_PILLARS: AdvisoryPillar[] = [
  {
    id: 'payments',
    title: 'Paying and Getting Paid on Time',
    shortTitle: 'Payments',
    badge: 'Payment discipline',
    outcomeHeadline: 'Fewer late payments and fewer tax surprises',
    outcomeSummary:
      'Check what you owe small suppliers and recover what customers owe you, using the Section 43B(h) and MSMED Act rules.',
    mechanisms: ['43B(h) ledger screen', 'Delayed-payment interest calculation', 'Follow-up and demand letters'],
    regulatoryTags: ['Section 43B(h)', 'MSMED Act 2006'],
    Icon: FileText,
  },
  {
    id: 'lenders',
    title: 'Bank and Lender Readiness',
    shortTitle: 'Lenders',
    badge: 'Loan readiness',
    outcomeHeadline: 'A loan file lenders can read quickly',
    outcomeSummary:
      'Know your repayment strength, fix the red flags and bring the documents lenders usually ask for.',
    mechanisms: ['Debt-service coverage with a stress test', 'GST, tax and bank-data consistency check', 'Lender document checklist'],
    regulatoryTags: ['Lender credit norms', 'Credit guarantee scheme check'],
    Icon: Landmark,
  },
  {
    id: 'cash',
    title: 'Cash and Collections Control',
    shortTitle: 'Cash',
    badge: 'Cash desk',
    outcomeHeadline: 'See the next quarter of cash before it surprises you',
    outcomeSummary:
      'A rolling 13-week cash view, a collections list ranked by amount and age, and a one-page owner report.',
    mechanisms: ['13-week cash model', 'Receivable ageing', 'Owner report'],
    regulatoryTags: ['Section 43B(h) exposure', 'MSMED Act payment limits'],
    Icon: Wallet,
  },
];

export const ADVISORY_MODULES: AdvisoryModule[] = [
  {
    id: 'contract-collections',
    pillarId: 'payments',
    pillarTitle: 'Paying and Getting Paid on Time',
    title: 'Payment Rule Shield',
    badge: '43B(h) year-end review',
    problemHook: 'You buy from micro or small suppliers and are unsure which dues could cost you a tax deduction',
    tagline: 'Find late supplier payments and clear them before the financial year ends.',
    summary:
      'Screens your supplier ledger against the MSMED Act payment limits and Section 43B(h), shows the interest exposure and gives a pay-before-year-end schedule.',
    outcomes: [
      'A list of supplier invoices outside the 15- or 45-day limit',
      'Interest exposure and the amounts at risk of deduction disallowance',
      'A payment schedule to clear priority dues inside the financial year',
    ],
    mechanisms: ['Ledger screening', 'Supplier Udyam status list', 'Interest estimate'],
    deliverables: ['Ledger screen report (PDF)', 'Supplier confirmation letter template', 'Pay-before-year-end schedule'],
    regulatoryAlignment: ['Section 43B(h), Income-tax Act', 'MSMED Act 2006, sections 15 and 16'],
    crossPillarSynergy: 'Feeds the Cash & Collections Desk so supplier payments sit inside the 13-week cash plan.',
    clientInputs: 'Supplier ledger or payables ageing as CSV or Excel, with supplier names and invoice dates.',
    timeframe: 'About 3 working days',
    exclusions: 'Screening and preparation only, not tax or legal advice. Your CA decides the final tax treatment.',
    Icon: ShieldCheck,
  },
  {
    id: 'dues-recovery',
    pillarId: 'payments',
    pillarTitle: 'Paying and Getting Paid on Time',
    title: 'Dues Recovery Kit',
    badge: 'Delayed-payment recovery',
    problemHook: 'You are a micro or small supplier and customers pay well beyond 45 days',
    tagline: 'Turn overdue invoices into a calculated claim and a clear follow-up plan.',
    summary:
      'Calculates the interest due on delayed payments, drafts the follow-up letter and lists what to gather before filing on the MSME dispute-resolution portal.',
    outcomes: [
      'Interest due on each overdue invoice',
      'A demand letter ready to send',
      'A filing checklist and a follow-up calendar',
    ],
    mechanisms: ['Interest calculation', 'Letter drafting', 'Evidence checklist'],
    deliverables: ['Calculation schedule', 'Demand letter', 'Filing checklist'],
    regulatoryAlignment: ['MSMED Act 2006, sections 15 to 18', 'MSME online dispute resolution portal'],
    crossPillarSynergy: 'Pairs with the Cash & Collections Desk, which keeps a weekly collections list so fewer invoices go overdue.',
    clientInputs: 'Invoice list with dates and amounts, delivery proof, customer details and your Udyam registration.',
    timeframe: 'About 2 working days',
    exclusions: 'Not legal representation. For matters before a facilitation council or court, use an advocate.',
    Icon: FileText,
    benchmarkRoute: 'contract',
  },
  {
    id: 'funding-readiness',
    pillarId: 'lenders',
    pillarTitle: 'Bank and Lender Readiness',
    title: 'Bank-Ready Loan File',
    badge: 'Loan readiness',
    problemHook: 'A loan, renewal or limit increase is coming up and the paperwork is not ready',
    tagline: 'Know your repayment strength and fix the gaps before the bank asks.',
    summary:
      'Works out debt-service coverage with a stress test, flags mismatches across GST, income-tax and bank data, and prepares the lender document list and a one-page business note.',
    outcomes: [
      'Debt-service coverage with a rate and receivable-delay stress test',
      'Red flags to fix before you apply',
      'A lender document checklist and a one-page business note',
    ],
    mechanisms: ['DSCR calculation', 'Consistency review', 'Document checklist'],
    deliverables: ['Loan readiness report', 'Document checklist', 'One-page business note'],
    regulatoryAlignment: ['Lender credit norms', 'Credit guarantee scheme eligibility check'],
    crossPillarSynergy: 'Uses the same cash view as the Cash & Collections Desk.',
    clientInputs: 'Two to three years of financials, GST returns, bank statements and a list of existing loans.',
    timeframe: 'About 5 working days',
    exclusions: 'Preparation only. We do not arrange loans, take success fees or guarantee approval.',
    Icon: Landmark,
    benchmarkRoute: 'dscr',
  },
  {
    id: 'financial-clarity',
    pillarId: 'cash',
    pillarTitle: 'Cash and Collections Control',
    title: 'Cash & Collections Desk',
    badge: 'Monthly support',
    problemHook: 'Cash feels tight and you only see the numbers once a month',
    tagline: 'A weekly cash view and collections list, reviewed by a founder.',
    summary:
      'Builds a rolling 13-week cash view from your receivables and payables, prepares a collections call list and sends a one-page owner report.',
    outcomes: [
      'A rolling 13-week cash view tied to receivables and payables',
      'A weekly collections list ranked by amount and age',
      'A one-page owner report with the supplier-payment exposure',
    ],
    mechanisms: ['13-week cash model', 'Receivable ageing', 'Owner report'],
    deliverables: ['Cash model', 'Weekly collections list', 'Monthly owner report'],
    regulatoryAlignment: ['Section 43B(h) exposure line', 'MSMED Act payment limits'],
    crossPillarSynergy: 'Combines the supplier-payment check and the collections list in one weekly rhythm.',
    clientInputs: 'Receivables and payables ageing, bank balance and a weekly update from your accounts person.',
    timeframe: 'Setup in the first week, then a weekly cycle',
    exclusions: 'Management information only, not bookkeeping, audit or tax filing.',
    Icon: Wallet,
    benchmarkRoute: 'health',
  },
];

export const SERVICE_HANDOFFS: Record<string, string> = {
  'contract-collections': 'contract-collections',
  'contract-to-cash': 'contract-collections',
  'contract-43b-h': 'contract-collections',
  tradeshield: 'contract-collections',
  'dues-recovery': 'dues-recovery',
  'funding-readiness': 'funding-readiness',
  lenderready: 'funding-readiness',
  'loan-eligibility': 'funding-readiness',
  'financial-clarity': 'financial-clarity',
  'business-health': 'financial-clarity',
  'controlcfo-sprint': 'financial-clarity',
  'back-office-ops': 'financial-clarity',
  'back-office': 'financial-clarity',
  'finance-ops': 'financial-clarity',
  'mis-bookkeeping': 'financial-clarity',
};

export interface ScopingBottleneck {
  id: string;
  label: string;
  strapline: string;
  pillarId: PillarId;
  moduleId: string;
  synergyNote: string;
  diagnosticQuestions: string[];
  roadmap30_60_90: [string, string, string];
  benchmarkFocus: string;
}

export const SCOPING_BOTTLENECKS: ScopingBottleneck[] = [
  {
    id: 'supplier-payments',
    label: 'Paying small suppliers late',
    strapline: 'Supplier invoices crossing 45 days and a tax deduction at risk',
    pillarId: 'payments',
    moduleId: 'contract-collections',
    synergyNote: 'Paired with the cash view so clearing dues does not strain working capital.',
    diagnosticQuestions: [
      'Do you know which supplier invoices are outside the 15- or 45-day limit?',
      'Have you checked which suppliers are micro or small enterprises with Udyam registration?',
      'Is there a plan to clear the priority dues before 31 March?',
    ],
    roadmap30_60_90: [
      'Days 1–7: Screen the supplier ledger and list overdue MSME dues',
      'Days 8–30: Clear priority dues and collect supplier Udyam details',
      'Days 31–90: Review the ledger monthly so dues are paid inside the limit',
    ],
    benchmarkFocus: 'supplier-payments',
  },
  {
    id: 'contract-receivables',
    label: 'Customers pay late',
    strapline: 'Overdue invoices and no clear way to claim interest',
    pillarId: 'payments',
    moduleId: 'dues-recovery',
    synergyNote: 'Paired with a weekly collections list so fewer invoices turn overdue.',
    diagnosticQuestions: [
      'Which overdue invoices are older than 45 days and who owes the most?',
      'Do you have delivery proof and written payment terms for them?',
      'Is your business a registered micro or small enterprise (Udyam)?',
    ],
    roadmap30_60_90: [
      'Days 1–7: Calculate the interest due and send a formal follow-up',
      'Days 8–30: Escalate unpaid invoices using the filing checklist',
      'Days 31–90: Move to a weekly collections list and clearer payment terms',
    ],
    benchmarkFocus: 'commercial-exposure',
  },
  {
    id: 'lender-reporting',
    label: 'Loan or bank review coming up',
    strapline: 'A renewal, limit increase or first loan and the file is not ready',
    pillarId: 'lenders',
    moduleId: 'funding-readiness',
    synergyNote: 'Built on the same cash view that the Cash & Collections Desk keeps current.',
    diagnosticQuestions: [
      'Do you know your debt-service coverage and how it moves if rates rise or receivables slip?',
      'Do your GST returns, income-tax returns and bank statements tell the same story?',
      'Which documents does your lender ask for, and which are missing?',
    ],
    roadmap30_60_90: [
      'Days 1–7: Calculate coverage and list the red flags',
      'Days 8–30: Fix mismatches and complete the document file',
      'Days 31–90: Apply with a one-page business note and review lender feedback',
    ],
    benchmarkFocus: 'lender-readiness',
  },
  {
    id: 'cash-capital',
    label: 'Cash feels tight',
    strapline: 'No weekly view of cash and no clear collections list',
    pillarId: 'cash',
    moduleId: 'financial-clarity',
    synergyNote: 'Supplier payments and collections sit in one weekly rhythm.',
    diagnosticQuestions: [
      'Do you review a rolling 13-week cash forecast every week?',
      'Which five customers hold most of your overdue money?',
      'Which supplier payments fall due in the next four weeks?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Set up the 13-week view and the collections list',
      'Days 31–60: Review weekly and track cash released from overdue invoices',
      'Days 61–90: Add the supplier-payment line and a monthly owner report',
    ],
    benchmarkFocus: 'cash-governance',
  },
];

export const BRIEFING_TIME_WINDOWS = [
  'Morning · 10:00 – 12:30 IST',
  'Afternoon · 14:00 – 17:00 IST',
  'Evening · 17:30 – 19:30 IST',
] as const;

export function getNextBusinessDays(count = 5): Array<{ iso: string; label: string }> {
  const days: Array<{ iso: string; label: string }> = [];
  const cursor = new Date();
  const isoFormatter = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' });
  const labelFormatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
  const weekdayFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
  });
  while (days.length < count) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    const weekday = weekdayFormatter.format(cursor);
    if (weekday === 'Sat' || weekday === 'Sun') continue;
    const iso = isoFormatter.format(cursor);
    const label = labelFormatter.format(cursor);
    if (!days.some((d) => d.iso === iso)) {
      days.push({ iso, label });
    }
  }
  return days;
}

export interface BenchmarkDimension {
  id: string;
  title: string;
  pillarId: PillarId;
  question: string;
  options: Array<{ score: number; label: string; posture: string }>;
}

export const BLIND_BENCHMARK_DIMENSIONS: BenchmarkDimension[] = [
  {
    id: 'cash-governance',
    title: 'Cash & Working Capital',
    pillarId: 'cash',
    question: 'How does your team track upcoming cash flow and working capital?',
    options: [
      { score: 1, label: 'Mostly bank-balance checks as bills come due', posture: 'Tight visibility' },
      { score: 2, label: 'Monthly P&L review, without a weekly cash forecast', posture: 'Partial view' },
      { score: 3, label: 'Rolling 13-week cash forecast tied to collections & payables', posture: 'Strong grip' },
    ],
  },
  {
    id: 'commercial-exposure',
    title: 'Contracts & Collections',
    pillarId: 'payments',
    question: 'How carefully do you review customer terms and chase overdue bills?',
    options: [
      { score: 1, label: 'Sign buyer templates quickly; chase overdue bills ad hoc', posture: 'Cash leakage' },
      { score: 2, label: 'Periodic ageing checks, though contract terms vary widely', posture: 'Mixed discipline' },
      { score: 3, label: 'Pre-sign risk checklist and steady weekly collections cadence', posture: 'Protected' },
    ],
  },
  {
    id: 'supplier-payments',
    title: 'Supplier Payment Discipline',
    pillarId: 'payments',
    question: 'How do you track payment deadlines for small suppliers?',
    options: [
      { score: 1, label: 'We pay when cash allows and do not track the 45-day limit', posture: 'Exposed' },
      { score: 2, label: 'We watch the biggest suppliers but have no list of MSME suppliers', posture: 'Partly covered' },
      { score: 3, label: 'Supplier list with Udyam status and a weekly due-date review', posture: 'Controlled' },
    ],
  },
  {
    id: 'lender-readiness',
    title: 'Bank & Lender Readiness',
    pillarId: 'lenders',
    question: 'How ready are your numbers and documents for a bank review?',
    options: [
      { score: 1, label: 'We gather documents only when the bank asks', posture: 'Not ready' },
      { score: 2, label: 'Financials are current, but GST, tax and bank data are not reconciled', posture: 'Partly ready' },
      { score: 3, label: 'Reconciled financials, a coverage calculation and a document file ready', posture: 'Bank-ready' },
    ],
  },
];
