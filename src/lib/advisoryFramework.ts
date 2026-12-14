import {
  Banknote,
  FileCheck2,
  Landmark,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

export type PillarId = 'credit' | 'recovery' | 'cash-cfo';

export interface AdvisoryModule {
  id: string;
  pillarId: PillarId;
  pillarTitle: string;
  title: string;
  badge: string;
  problemHook: string;
  tagline: string;
  summary: string;
  priceLabel: string;
  priceDetail: string;
  idealFor: string;
  outcomes: string[];
  mechanisms: string[];
  deliverables: string[];
  regulatoryAlignment: string[];
  crossPillarSynergy: string;
  clientInputs: string;
  timeframe: string;
  exclusions: string;
  Icon: LucideIcon;
  benchmarkRoute?: 'dscr' | 'contract' | 'health' | 'reports' | '43bh';
}

export interface AdvisoryPillar {
  id: PillarId;
  title: string;
  shortTitle: string;
  badge: string;
  painStat: string;
  outcomeHeadline: string;
  outcomeSummary: string;
  mechanisms: string[];
  regulatoryTags: string[];
  startingPrice: string;
  Icon: LucideIcon;
}

export interface InstantPackSummary {
  id: 'supplier-pack' | 'loan-readiness' | 'msme-43bh';
  title: string;
  price: string;
  freePreview: string;
  paidDeliverable: string;
  timeframe: string;
  toolRoute: 'reports' | '43bh';
  anchorId?: string;
}

export interface SynergyPathway {
  id: string;
  from: string;
  to: string;
  headline: string;
  description: string;
  outcome: string;
  recommendedModuleId: string;
}

export interface FounderPodRole {
  id: string;
  title: string;
  focus: string;
  responsibilities: string[];
}

export interface BuyerFaq {
  question: string;
  answer: string;
}

export const SME_PROOF_PILLS = [
  { label: 'Target segment', detail: '₹2 Cr – ₹75 Cr Indian SMEs, suppliers & exporters' },
  { label: 'Self-serve tools', detail: 'Free browser calculators · PDFs from ₹299' },
  { label: 'Fixed-fee sprints', detail: '₹19,999 – ₹29,999 · 7–14 working days' },
  { label: 'Two-founder delivery', detail: 'Capped at 10 monthly retainers — no junior handoff' },
] as const;

export const INSTANT_PACKS: InstantPackSummary[] = [
  {
    id: 'supplier-pack',
    title: 'Delayed-Payment Follow-Up Pack',
    price: '₹299 PDF',
    freePreview: 'Free overdue days + MSMED Act 3× RBI rate interest calculation on screen',
    paidDeliverable: 'Calculation schedule, custom follow-up letter & Samadhaan evidence checklist',
    timeframe: 'Ready in 2 minutes',
    toolRoute: 'reports',
    anchorId: 'supplier-pack',
  },
  {
    id: 'loan-readiness',
    title: 'Loan & DSCR Readiness Snapshot',
    price: '₹499 PDF',
    freePreview: 'Free combined DSCR, monthly EMI & indicative lender band on screen',
    paidDeliverable: 'Full repayment & coverage ratios, red-flag fixes & bank document checklist',
    timeframe: 'Ready in 2 minutes',
    toolRoute: 'reports',
    anchorId: 'loan-readiness',
  },
  {
    id: 'msme-43bh',
    title: 'MSME 43B(h) / Sec 37(2)(g) Ledger Checker',
    price: 'Free CSV · ₹499 PDF',
    freePreview: 'Upload Tally/Excel CSV locally in browser & download full screening CSV free',
    paidDeliverable: 'Formatted supplier-wise tax disallowance & interest PDF report (₹3,000/yr unlimited)',
    timeframe: 'Instant in browser',
    toolRoute: '43bh',
  },
];

export const ADVISORY_PILLARS: AdvisoryPillar[] = [
  {
    id: 'credit',
    title: 'Bank Credit & CMA Readiness',
    shortTitle: 'Bank Credit & CMA',
    badge: 'Loans, CC/OD & CGTMSE',
    painStat: '22–28% of MSME loan files fail on mismatched data & weak CMA projections',
    outcomeHeadline: 'Fix GST-ITR-bank mismatches and walk into credit committee ready for sanction.',
    outcomeSummary:
      'We reconcile GSTR-1/3B, ITR, and bank statements, build bank-format CMA projections (Forms I–VI / MPBF), and prepare your CGTMSE or CC/OD renewal pack.',
    mechanisms: [
      'GSTR vs ITR vs Bank 3-way tie-out',
      'CMA Data (Forms I–VI) & MPBF sizing',
      'DSCR & working-capital stress check',
      'Lender Q&A and collateral/CGTMSE prep',
    ],
    regulatoryTags: ['RBI MPBF / Turnover Method', 'CGTMSE', 'GST–ITR Tie-Out'],
    startingPrice: '₹24,999 fixed sprint',
    Icon: Landmark,
  },
  {
    id: 'recovery',
    title: 'Overdue Cash, Contracts & TReDS',
    shortTitle: 'Collections & TReDS',
    badge: 'Receivables & Buyer Terms',
    painStat: '₹7.34L+ Cr stuck in delayed MSME payments across Indian supply chains',
    outcomeHeadline: 'Unlock trapped receivables, cut bad buyer clauses, and get paid faster on TReDS.',
    outcomeSummary:
      'We redline risky buyer PO/contract terms, build a disciplined 90-day collection sequence backed by Section 43B(h) / 37(2)(g) leverage, and clean up TReDS & e-invoice readiness.',
    mechanisms: [
      'Buyer PO & MSA commercial redlines',
      '90-day receivables escalation cadence',
      'MSMED Act / 43B(h) & 37(2)(g) evidence pack',
      'TReDS onboarding & GRN/HSN hygiene',
    ],
    regulatoryTags: ['MSMED Act', 'Sec 43B(h) / 37(2)(g)', 'TReDS Ready'],
    startingPrice: '₹19,999 fixed sprint',
    Icon: FileCheck2,
  },
  {
    id: 'cash-cfo',
    title: '13-Week Cash & Fractional Finance Desk',
    shortTitle: 'Cash & Fractional CFO',
    badge: 'Working Capital & MIS',
    painStat: '85% of Indian MSMEs run without structured cash forecasting or margin visibility',
    outcomeHeadline: 'Stop cash crunches and ITC leaks while keeping your existing filing CA.',
    outcomeSummary:
      'We install a 13-week rolling cash forecast, reconcile GSTR-2B ITC blocks & supplier ageing, and run a monthly Fractional Finance Desk delivering board-grade MIS by the 10th.',
    mechanisms: [
      '13-week rolling cash forecast (Tally/Zoho)',
      'GSTR-2B ITC & vendor 43B(h) exposure check',
      'Customer / SKU margin leak audit',
      'Monthly MIS & maker-checker payment rules',
    ],
    regulatoryTags: ['Tally / Zoho MIS', 'GSTR-2B ITC', 'Maker-Checker'],
    startingPrice: '₹29,999 sprint · ₹35k/mo desk',
    Icon: Banknote,
  },
];

export const SYNERGY_PATHWAYS: SynergyPathway[] = [
  {
    id: 'sprint-to-cfo',
    from: 'Diagnostic Sprint',
    to: 'Monthly Desk',
    headline: 'Start with a 10-day fixed win, then credit 50% to Month 1',
    description:
      'Test us on a bounded ₹19,999–₹29,999 sprint with zero long-term lock-in. If you continue to our Fractional Finance Desk within 30 days, 50% of your sprint fee is credited to Month 1.',
    outcome: 'De-risked engagement: tangible cash or loan deliverables before any monthly retainer.',
    recommendedModuleId: 'working-capital-sprint',
  },
  {
    id: 'collections-to-credit',
    from: 'Collections & TReDS',
    to: 'Bank Credit',
    headline: 'Cleaner receivables lower your interest cost and unlock CC limits',
    description:
      'Cutting >90-day overdue debtors and routing eligible corporate invoices via TReDS directly improves your DSCR and drawing power before your annual bank renewal.',
    outcome: 'Stronger borrower rating and lower working-capital interest outflow.',
    recommendedModuleId: 'bank-credit-cma',
  },
  {
    id: 'books-to-mis',
    from: 'Your Existing CA',
    to: 'Navigalex Desk',
    headline: 'We complement your statutory CA — never replace them',
    description:
      'Your CA focuses on year-end audits, tax returns, and routine GST filings. Our two-founder desk handles weekly cash flow, buyer contract checks, lender CMA packs, and monthly MIS.',
    outcome: 'Zero disruption to statutory filings and no expensive ₹1.5L–₹2.5L/mo full-time hire.',
    recommendedModuleId: 'fractional-finance-desk',
  },
];

export const ADVISORY_MODULES: AdvisoryModule[] = [
  {
    id: 'bank-credit-cma',
    pillarId: 'credit',
    pillarTitle: 'Bank Credit & CMA Readiness',
    title: 'Bank Credit & CMA Readiness Sprint',
    badge: 'Fixed Sprint · Credit',
    problemHook: 'Preparing for a new CC/OD limit, CGTMSE loan, or annual bank renewal',
    tagline: 'Eliminate the GST, ITR, and CMA discrepancies that cause 1 in 4 MSME loan rejections.',
    summary:
      'A focused 7–10 working-day pack that aligns your GST returns, ITRs, and bank statements, builds bank-ready CMA Data (Forms I–VI), stress-tests DSCR, and prepares your promoter team for credit questions.',
    priceLabel: '₹24,999 fixed',
    priceDetail: 'Up to ₹10 Cr facility (₹39,999 above ₹10 Cr) · 50% upfront, 50% on delivery',
    idealFor: 'SMEs seeking fresh working capital, term loans, CGTMSE cover, or smoother renewals',
    outcomes: [
      'Complete 3-way reconciliation of GSTR-1/3B, ITR, and 12-month bank statements',
      'Bank-ready CMA Data projection model (Forms I–VI / MPBF / Turnover Method)',
      'Clear DSCR sensitivity table, ratio defense notes, and indexed lender data room',
    ],
    mechanisms: ['3-way statutory tie-out', 'CMA & MPBF modelling', 'DSCR & lender Q&A prep'],
    deliverables: ['Bank-ready CMA Data workbook', 'GST–ITR discrepancy fix list', 'Credit-committee prep call'],
    regulatoryAlignment: ['RBI MPBF norms', 'CGTMSE eligibility', 'Sec 43B(h) / 37(2)(g) creditor view'],
    crossPillarSynergy: 'Pairs cleanly with Overdue Collections to drop >90-day debtor ratios before submission.',
    clientInputs: 'Last 2–3 years audited financials/ITRs, 12-month GSTR-1/3B, bank statements, and sanction letters.',
    timeframe: '7–10 working days',
    exclusions: 'Preparation and financial modelling advisory only; not loan broking, CA certification, or lender credit guarantee.',
    Icon: Landmark,
    benchmarkRoute: 'dscr',
  },
  {
    id: 'cash-recovery-treds',
    pillarId: 'recovery',
    pillarTitle: 'Overdue Cash, Contracts & TReDS',
    title: 'Cash Recovery, Contract Shield & TReDS Sprint',
    badge: 'Fixed Sprint · Collections',
    problemHook: 'Invoices stuck past 45–90 days or signing one-sided corporate buyer POs',
    tagline: 'Protect payment rights in customer contracts, structure collections, and activate TReDS discounting.',
    summary:
      'Turns passive payment chasing into an evidence-backed recovery workflow—combining commercial PO/MSA redlines, MSMED 43B(h)/37(2)(g) notice hygiene, and TReDS seller onboarding.',
    priceLabel: '₹19,999 fixed',
    priceDetail: 'Covers up to 3 customer contracts/POs + full overdue receivables ledger & TReDS prep',
    idealFor: 'B2B manufacturers, component suppliers & service SMEs with ₹15L+ stuck in late receivables',
    outcomes: [
      'Plain-English redline notes on payment triggers, acceptance traps, and LD caps across 3 buyer agreements',
      'Prioritised 90-day overdue recovery cadence with Section 43B(h)/37(2)(g) and Samadhaan evidence checklists',
      'TReDS (RXIL / M1xchange / Invoicemart) onboarding checklist & e-invoice/HSN error cleanup',
    ],
    mechanisms: ['Commercial clause redlines', 'Priority ageing escalation', 'TReDS & GRN acceptance hygiene'],
    deliverables: ['Contract redline checklist', '90-day collections playbook', 'TReDS onboarding & evidence pack'],
    regulatoryAlignment: ['MSMED Act Sec 15–16', 'Income-tax Sec 43B(h) / 37(2)(g)', 'RBI TReDS norms'],
    crossPillarSynergy: 'Feeds predictable collections timing straight into your 13-week cash forecast.',
    clientInputs: 'Up to 3 customer POs/agreements, Tally/Excel receivables ageing export, and Udyam certificate.',
    timeframe: '7–10 working days',
    exclusions: 'Commercial and operational recovery structuring only; not an advocate notice, litigation, or debt-collection agency.',
    Icon: FileCheck2,
    benchmarkRoute: 'contract',
  },
  {
    id: 'working-capital-sprint',
    pillarId: 'cash-cfo',
    pillarTitle: '13-Week Cash & Fractional Finance Desk',
    title: '13-Week Cash & Working-Capital Control Sprint',
    badge: 'Fixed Sprint · Cash Control',
    problemHook: 'Sales are growing on paper, yet cash feels tight and margins or ITC keep leaking',
    tagline: 'Install weekly cash visibility, plug GSTR-2B ITC leaks, and lock supplier payment discipline.',
    summary:
      'A high-ROI 10–14 working-day diagnostic built for ₹5 Cr–₹75 Cr SMEs—delivering a live 13-week rolling cash tool, GSTR-2B ITC blockage audit, 43B(h)/37(2)(g) supplier flag check, and customer margin ranking.',
    priceLabel: '₹29,999 fixed',
    priceDetail: '50% (₹15,000) credited toward Month 1 if you upgrade to the Fractional Finance Desk within 30 days',
    idealFor: 'Promoters flying blind between Tally balances and unexpected tax/GST/payroll cash crunches',
    outcomes: [
      'Working 13-week rolling cash model tied to real customer collections, vendor dues, and EMIs',
      'Supplier-wise GSTR-2B ITC mismatch list and MSME 43B(h)/37(2)(g) year-end disallowance flags',
      'Customer/SKU gross-margin ranking and simple maker-checker payout rules',
    ],
    mechanisms: ['13-week cash flow build', 'GSTR-2B & 43B(h) ledger audit', 'Margin & overhead leak review'],
    deliverables: ['13-week rolling cash workbook', 'ITC & cost-leak findings brief', '30/60/90-day action review call'],
    regulatoryAlignment: ['GSTR-2B ITC discipline', 'Sec 43B(h) / 37(2)(g)', 'Maker-checker controls'],
    crossPillarSynergy: 'Serves as the diagnostic launchpad for the monthly Fractional Finance & Controls Desk.',
    clientInputs: 'Tally/Zoho trial balance, P&L, GSTR-2B/purchase register export, and AP/AR ageing.',
    timeframe: '10–14 working days',
    exclusions: 'Management cash and control advisory; statutory tax filings and audits remain with your existing CA.',
    Icon: TrendingUp,
    benchmarkRoute: '43bh',
  },
  {
    id: 'fractional-finance-desk',
    pillarId: 'cash-cfo',
    pillarTitle: '13-Week Cash & Fractional Finance Desk',
    title: 'Fractional Finance & Controls Desk (Monthly)',
    badge: 'Monthly Retainer · Max 10 Clients',
    problemHook: 'You need ongoing CFO-level cash, margin, and contract control without a ₹2L/mo hire',
    tagline: 'Two-founder monthly finance & commercial oversight working alongside your existing CA.',
    summary:
      'Predictable monthly finance leadership: clean MIS by the 10th, bi-weekly 13-week cash & debtor reviews, pre-sign screening of new customer contracts, and ongoing lender readiness—capped at 10 active SMEs.',
    priceLabel: '₹35,000 – ₹60,000 / mo',
    priceDetail: 'Growth (₹5–25 Cr): ₹35,000/mo · Scale (₹25–75 Cr): ₹60,000/mo · Quarterly cycle, 30-day exit',
    idealFor: 'Scaling ₹5 Cr–₹75 Cr SMEs ready for consistent monthly financial discipline and fewer surprises',
    outcomes: [
      'Monthly MIS, unit-margin & variance pack delivered by the 10th working day of each month',
      'Bi-weekly 13-week cash, >45-day receivables, and GSTR-2B / 43B(h) vendor compliance reviews',
      'Pre-sign commercial check on new customer/vendor contracts and quarterly bank covenant readiness',
    ],
    mechanisms: ['Monthly MIS by the 10th', 'Bi-weekly cash & AR calls', 'Pre-sign contract & bank oversight'],
    deliverables: ['Monthly MIS & cash pack', 'Bi-weekly founder review calls', 'Priority WhatsApp/email desk'],
    regulatoryAlignment: ['Statutory compliance tracking', 'Bank covenant hygiene', 'Commercial risk guardrails'],
    crossPillarSynergy: 'Keeps cash flow, credit readiness, and commercial terms aligned every month alongside your CA.',
    clientInputs: 'Monthly Tally/Zoho export by the 5th (bookkeeping stays with your internal team or CA) + new draft contracts.',
    timeframe: 'Ongoing quarterly retainer',
    exclusions: 'Does not replace daily bookkeeping/data entry, statutory audits, tax return filing, or custom software builds.',
    Icon: ShieldCheck,
    benchmarkRoute: 'health',
  },
];

export const FOUNDER_POD_ROLES: FounderPodRole[] = [
  {
    id: 'finance-lead',
    title: 'Founder 1 · Finance, Credit & Cash Lead',
    focus: 'Bank CMA packs, 13-week cash flow, GSTR/ITR reconciliation & Monthly MIS',
    responsibilities: [
      'Owns every DSCR, CMA Data (Forms I–VI), and MPBF model personally',
      'Leads bi-weekly cash-flow, ITC leakage, and margin reviews with promoters',
      'Coordinates directly with your existing CA and bank relationship managers',
    ],
  },
  {
    id: 'commercial-ops-lead',
    title: 'Founder 2 · Commercial, Contracts & Systems Lead',
    focus: 'Receivables recovery, contract redlines, TReDS onboarding & MIS automation',
    responsibilities: [
      'Reviews buyer POs/MSAs for payment traps, LD caps, and unfair exit terms',
      'Runs 43B(h) / 37(2)(g) supplier & buyer documentation and TReDS readiness',
      'Builds Tally/Zoho-to-MIS templates and maker-checker payment workflows',
    ],
  },
];

export const ANTI_SCOPE_LIST = [
  {
    avoid: 'No statutory audits or tax filings',
    why: 'Your existing CA keeps statutory audit and tax return sign-offs—we make their inputs clean and give you forward-looking cash & bank control.',
  },
  {
    avoid: 'No junior analyst bait-and-switch',
    why: 'We cap active monthly retainers at 10 SMEs so both founders stay directly hands-on with your numbers and contracts.',
  },
  {
    avoid: 'No daily bookkeeping data-entry trap',
    why: 'We automate MIS templates over your Tally/Zoho exports instead of charging CFO retainers for routine voucher entry.',
  },
  {
    avoid: 'No custom web agency or Big-4 bloat',
    why: 'We skip irrelevant SOX/US GAAP bureaucracy and software dev distractions so 100% of our hours unblock credit, cash, and margins.',
  },
] as const;

export const BUYER_FAQS: BuyerFaq[] = [
  {
    question: 'We already have a Chartered Accountant. Why do we need Navigalex?',
    answer:
      'Your CA handles historical accounting, statutory audit, GST/ITR filings, and tax compliance. Navigalex handles what usually falls between the cracks: forward 13-week cash forecasting, bank CMA packs before loan rejections, buyer contract redlines, overdue debtor recovery, and monthly margin MIS.',
  },
  {
    question: 'Why do you publish fixed INR prices instead of "Contact us for a quote"?',
    answer:
      'Indian SME promoters hate vague hourly billing and open-ended retainers. Productized sprints (₹19,999–₹29,999) and transparent monthly tiers (₹35,000–₹60,000/mo) let you calculate ROI before booking a call.',
  },
  {
    question: 'Do we have to switch away from Tally, Zoho Books, or Excel?',
    answer:
      'No. Our workflows and self-serve tools run directly on CSV/Excel exports from Tally, Zoho Books, or Busy—zero expensive ERP migration required.',
  },
  {
    question: 'What happens after a 10-day Sprint if we do not want a monthly retainer?',
    answer:
      'Nothing forces a retainer. You keep the CMA model, 13-week cash workbook, contract redlines, or TReDS pack outright. If you do upgrade to our Fractional Finance Desk within 30 days, 50% of the sprint fee is credited to Month 1.',
  },
  {
    question: 'How safe are our financial ledgers and draft contracts?',
    answer:
      'Our MSME 43B(h) CSV checker runs 100% inside your browser without storing invoice rows on our server. For advisory sprints, we share an NDA first and never ask for net-banking passwords or OTPs.',
  },
];

export const SERVICE_HANDOFFS: Record<string, string> = {
  'bank-credit-cma': 'bank-credit-cma',
  'funding-readiness': 'bank-credit-cma',
  lenderready: 'bank-credit-cma',
  'loan-eligibility': 'bank-credit-cma',
  'cash-recovery-treds': 'cash-recovery-treds',
  'contract-collections': 'cash-recovery-treds',
  'contract-to-cash': 'cash-recovery-treds',
  'contract-43b-h': 'cash-recovery-treds',
  tradeshield: 'cash-recovery-treds',
  'working-capital-sprint': 'working-capital-sprint',
  'financial-clarity': 'working-capital-sprint',
  'business-health': 'working-capital-sprint',
  'controlcfo-sprint': 'working-capital-sprint',
  'fractional-finance-desk': 'fractional-finance-desk',
  'back-office-ops': 'fractional-finance-desk',
  'controls-fraud': 'fractional-finance-desk',
  'risk-assurance': 'fractional-finance-desk',
  'growth-governance': 'fractional-finance-desk',
  'strategy-sprint': 'working-capital-sprint',
  'project-delivery': 'fractional-finance-desk',
  'digital-workflow-review': 'working-capital-sprint',
  'it-web-development': 'fractional-finance-desk',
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
    id: 'bank-cma',
    label: 'Bank Loan / CC-OD Renewal',
    strapline: 'Need clean CMA data, DSCR defense, or CGTMSE loan prep without rejection',
    pillarId: 'credit',
    moduleId: 'bank-credit-cma',
    synergyNote: 'Pairs with Overdue Collections so >90-day debtor spikes do not hurt your drawing power.',
    diagnosticQuestions: [
      'Do your last 12 months of GSTR-1/3B turnover match ITR and bank credit summaries?',
      'Does your projected DSCR stay above 1.25x if receivables slip by 15–30 days?',
      'Are existing sanction letters, stock statements, and CMA assumptions consistent?',
    ],
    roadmap30_60_90: [
      'Days 1–5: Reconcile GST, ITR & bank figures and flag credit-committee red flags',
      'Days 6–10: Deliver bank-ready CMA Data (Forms I–VI), MPBF sizing & lender Q&A brief',
      'Ongoing: Optional monthly covenant & stock-statement tracking before renewals',
    ],
    benchmarkFocus: 'Bank Credit & DSCR Readiness',
  },
  {
    id: 'overdue-contracts',
    label: 'Overdue Invoices & Buyer Contracts',
    strapline: 'Money stuck >45–90 days, unfair PO clauses, or needing TReDS onboarding',
    pillarId: 'recovery',
    moduleId: 'cash-recovery-treds',
    synergyNote: 'Feeds predictable collection dates straight into your weekly cash forecast.',
    diagnosticQuestions: [
      'Which customer POs carry hidden acceptance delays, unlimited liability, or >45-day terms?',
      'Which overdue bills qualify for Section 43B(h) / 37(2)(g) and MSMED interest leverage?',
      'Have corporate buyers onboarded on TReDS and are your e-invoice/HSN records clean?',
    ],
    roadmap30_60_90: [
      'Days 1–5: Redline top 3 buyer contracts and rank overdue invoices by recovery leverage',
      'Days 6–10: Launch 90-day escalation pack + Samadhaan evidence hygiene & TReDS setup',
      'Ongoing: Weekly DSO tracking and pre-sign checks on new enterprise buyer POs',
    ],
    benchmarkFocus: 'Collections & Commercial Shield',
  },
  {
    id: 'cash-itc-leaks',
    label: 'Tight Cash, ITC Leaks & Margins',
    strapline: 'Profitable on paper but cash-starved, with GSTR-2B or 43B(h) tax surprises',
    pillarId: 'cash-cfo',
    moduleId: 'working-capital-sprint',
    synergyNote: '50% of this ₹29,999 sprint fee is credited if you transition to the Monthly Desk.',
    diagnosticQuestions: [
      'Can you see your next 13 weeks of net cash position before salaries, GST, and EMIs hit?',
      'How much working capital is blocked in GSTR-2B supplier mismatches or slow inventory?',
      'Which customers or product lines have thin net margins once credit days are priced in?',
    ],
    roadmap30_60_90: [
      'Days 1–7: Build 13-week rolling cash forecast and screen Tally/GSTR-2B & 43B(h) gaps',
      'Days 8–14: Rank margin leaks, tighten payment approvals, and deliver 30/60/90 plan',
      'Month 2+: Transition to monthly MIS by the 10th with 50% sprint fee credited',
    ],
    benchmarkFocus: '13-Week Cash & ITC Control',
  },
  {
    id: 'fractional-cfo-desk',
    label: 'Ongoing Fractional Finance Desk',
    strapline: 'Want monthly MIS by the 10th, cash governance & contract checks beside your CA',
    pillarId: 'cash-cfo',
    moduleId: 'fractional-finance-desk',
    synergyNote: 'Works seamlessly with your existing CA—zero bookkeeping overlap or full-time CFO cost.',
    diagnosticQuestions: [
      'Do you get reliable P&L, margin, and debtor-ageing MIS before the 10th of each month?',
      'Who pressure-tests new credit terms, capex, or working-capital limits before you sign?',
      'Does your CA get clean monthly schedules so year-end tax and audit work stays smooth?',
    ],
    roadmap30_60_90: [
      'Month 1: Lock monthly close calendar (5th Tally export → 10th MIS) & 13-week cash rhythm',
      'Month 2: Bi-weekly debtor, ITC, and maker-checker payment discipline in full swing',
      'Month 3: Quarterly bank-renewal & margin review with zero last-minute surprises',
    ],
    benchmarkFocus: 'Fractional Finance & MIS Cadence',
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
  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) continue;
    const iso = cursor.toISOString().slice(0, 10);
    const label = cursor.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
    days.push({ iso, label });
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
    id: 'cash-forecast',
    title: '13-Week Cash Visibility',
    pillarId: 'cash-cfo',
    question: 'How far ahead do you forecast net bank cash before GST, payroll, and EMIs hit?',
    options: [
      { score: 1, label: 'Mostly daily bank-balance checks as payments come due', posture: 'High crunch risk' },
      { score: 2, label: 'Monthly P&L review after month-end, no weekly cash plan', posture: 'Reactive view' },
      { score: 3, label: 'Rolling 13-week cash forecast updated weekly against collections', posture: 'In control' },
    ],
  },
  {
    id: 'gst-itc-tieout',
    title: 'GST–ITR & ITC Hygiene',
    pillarId: 'credit',
    question: 'Do GSTR-1/3B, GSTR-2B purchase credits, and Tally/ITR numbers reconcile cleanly?',
    options: [
      { score: 1, label: 'Checked only during annual tax audit or when a notice arrives', posture: 'Notice / rejection risk' },
      { score: 2, label: 'Filings go on time, though 2B mismatches & vendor holdbacks pile up', posture: 'ITC leakage' },
      { score: 3, label: 'Monthly 3-way tie-out with vendor payment holds for non-filers', posture: 'Bank-ready' },
    ],
  },
  {
    id: 'receivables-43bh',
    title: 'Collections & Buyer Contracts',
    pillarId: 'recovery',
    question: 'How do you manage >45-day overdue buyer bills and customer contract terms?',
    options: [
      { score: 1, label: 'Sign buyer POs as-is and follow up by WhatsApp/calls ad hoc', posture: 'Cash trapped' },
      { score: 2, label: 'Track ageing periodically, without structured escalation or TReDS', posture: 'Slow DSO' },
      { score: 3, label: 'Pre-sign term checks, 43B(h)/37(2)(g) logs, and TReDS/escalation rhythm', posture: 'Protected' },
    ],
  },
  {
    id: 'lender-cma',
    title: 'Bank & CMA Readiness',
    pillarId: 'credit',
    question: 'If you applied for a CC/OD increase or CGTMSE loan next week, how ready is your file?',
    options: [
      { score: 1, label: 'Would scramble for CMA projections and explain debtor spikes later', posture: 'High rejection odds' },
      { score: 2, label: 'Financials exist, though DSCR stress and stock tie-outs aren’t checked', posture: 'Needs prep' },
      { score: 3, label: 'DSCR > 1.25x verified, CMA & projections consistent with GST/ITR', posture: 'Sanction-ready' },
    ],
  },
  {
    id: 'supplier-43bh',
    title: 'Supplier 43B(h) / 37(2)(g) Compliance',
    pillarId: 'cash-cfo',
    question: 'Do you track Micro/Small vendor credit periods to avoid year-end tax disallowances?',
    options: [
      { score: 1, label: 'Udyam status of suppliers is not tagged in our payable ledger', posture: 'Tax shock risk' },
      { score: 2, label: 'Reviewed hurriedly in February–March before financial year close', posture: 'Last-minute scramble' },
      { score: 3, label: 'Udyam tags & 15/45-day due dates monitored monthly in payable ageing', posture: 'Audit-safe' },
    ],
  },
  {
    id: 'mis-controls',
    title: 'Monthly MIS & Payment Approvals',
    pillarId: 'cash-cfo',
    question: 'When do you receive customer-margin MIS, and how are vendor payouts approved?',
    options: [
      { score: 1, label: 'Wait until quarter/year-end for margins; payouts rely on verbal sign-off', posture: 'Margin blind spot' },
      { score: 2, label: 'Basic Tally P&L mid-month, limited unit-margin or approval tracking', posture: 'Partial control' },
      { score: 3, label: 'Monthly MIS by the 10th with maker-checker limits on every payout', posture: 'Controlled growth' },
    ],
  },
];
