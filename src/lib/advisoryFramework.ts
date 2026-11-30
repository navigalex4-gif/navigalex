import {
  ChartNoAxesCombined,
  FileText,
  Landmark,
  Layers,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

export type PillarId = 'resilience' | 'capital' | 'growth' | 'delivery';

export interface AdvisoryModule {
  id: string;
  pillarId: PillarId;
  pillarTitle: string;
  title: string;
  badge: string;
  problemHook: string;
  tagline: string;
  summary: string;
  idealFor: string;
  outcomes: string[];
  mechanisms: string[];
  deliverables: string[];
  regulatoryAlignment: string[];
  caseProof: string;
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
  anonymizedCaseSummary: string;
  impactMetricLabel: string;
  synergyPair: string;
  accent: 'blue' | 'emerald' | 'indigo' | 'violet';
  Icon: LucideIcon;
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

export const REGULATORY_STANDARDS = [
  { code: 'SOX & IFC', detail: 'Internal control design, testing readiness & governance' },
  { code: 'IFRS & US GAAP', detail: 'Reporting discipline & financial transformation alignment' },
  { code: 'ESG Governance', detail: 'Board oversight, non-financial risk & accountability' },
  { code: 'Statutory Compliance', detail: 'Structured adherence across commercial & regulatory mandates' },
] as const;

export const ADVISORY_PILLARS: AdvisoryPillar[] = [
  {
    id: 'resilience',
    title: 'Control Environment Strengthening & Operational Resilience',
    shortTitle: 'Operational Resilience & Controls',
    badge: 'Risk & Assurance',
    outcomeHeadline: 'Eliminate process blind spots before audit committees or regulators find them.',
    outcomeSummary:
      'Protect enterprise value with risk-prioritised controls, fraud-resilient workflows, and committee-ready assurance frameworks.',
    mechanisms: [
      'Internal Audit & Operational Reviews',
      'Enterprise Risk Management (ERM)',
      'SOX & IFC Control Frameworks',
      'Fraud-Risk & Approval Governance',
    ],
    regulatoryTags: ['SOX', 'IFC', 'Statutory Compliance', 'ESG'],
    anonymizedCaseSummary:
      'Strengthened internal control environments and approval governance across multi-location manufacturing operations, accelerating statutory audit readiness.',
    impactMetricLabel: 'Audit-Ready Control Environment',
    synergyPair: 'Integrates with vCFO Advisory & PMO Governance',
    accent: 'blue',
    Icon: ShieldCheck,
  },
  {
    id: 'capital',
    title: 'Capital Efficiency & Financial Transformation',
    shortTitle: 'Capital Efficiency & vCFO',
    badge: 'Finance & vCFO',
    outcomeHeadline: 'Release trapped working capital and command institutional lender confidence.',
    outcomeSummary:
      'Replace fragmented spreadsheets with rolling cash governance, margin clarity, receivables discipline, and reporting rigour.',
    mechanisms: [
      'vCFO Advisory & Cash-Flow Optimisation',
      'Working Capital & Receivables Control',
      'Institutional Lender Readiness',
      'IFRS & US GAAP Reporting Alignment',
    ],
    regulatoryTags: ['IFRS', 'US GAAP', 'Statutory Compliance'],
    anonymizedCaseSummary:
      'Instituted 13-week rolling cash governance and receivables prioritisation for a mid-market industrial group, unlocking working capital and sharpening lender negotiations.',
    impactMetricLabel: 'Capital & Cash Velocity',
    synergyPair: 'Feeds directly into ERM Risk Registers & Strategy',
    accent: 'emerald',
    Icon: Wallet,
  },
  {
    id: 'growth',
    title: 'Strategic Growth & Boardroom Governance',
    shortTitle: 'Strategy & Governance',
    badge: 'Board & Strategy',
    outcomeHeadline: 'Align expansion, M&A readiness, and executive ownership around hard economics.',
    outcomeSummary:
      'Evaluate high-stakes strategic options, capital allocation, and operating accountability without execution drift.',
    mechanisms: [
      'Strategic Options & Market Modelling',
      'M&A & Partnership Readiness',
      'Board & Decision-Ownership Charters',
      'Margin Turnaround Programs',
    ],
    regulatoryTags: ['ESG', 'IFRS', 'Rigorous Governance'],
    anonymizedCaseSummary:
      'Designed capital-allocation scorecards and executive decision charters for a diversified promoter group, tightening accountability across expansion initiatives.',
    impactMetricLabel: 'Disciplined Capital Allocation',
    synergyPair: 'Connects Capital Efficiency with Transformation Delivery',
    accent: 'indigo',
    Icon: TrendingUp,
  },
  {
    id: 'delivery',
    title: 'Transformation Delivery & Digital Governance',
    shortTitle: 'PMO & Digital Governance',
    badge: 'PMO & IT Risk',
    outcomeHeadline: 'Restore baseline predictability across complex programs and enterprise systems.',
    outcomeSummary:
      'Govern multi-workstream transformations, reset slipping baselines, and align IT controls and digital workflows with business outcomes.',
    mechanisms: [
      'PMO Governance & Baseline Recovery',
      'Digital Workflow & ERP Optimisation',
      'IT General Controls (ITGC) & Access Governance',
      'Vendor & Third-Party Risk Oversight',
    ],
    regulatoryTags: ['SOX / ITGC', 'ESG', 'Digital Governance'],
    anonymizedCaseSummary:
      'Successfully restructured project baselines, RAID governance, and vendor accountability for a multi-million-dollar digital transformation program.',
    impactMetricLabel: 'Turnaround Velocity & Baseline Control',
    synergyPair: 'Protects vCFO Capital Plans & Strategic Roadmaps',
    accent: 'violet',
    Icon: Layers,
  },
];

export const SYNERGY_PATHWAYS: SynergyPathway[] = [
  {
    id: 'vcfo-erm',
    from: 'vCFO Advisory',
    to: 'ERM & Controls',
    headline: 'Cash visibility informs enterprise risk thresholds',
    description:
      'Working-capital diagnostics and margin sensitivities feed directly into risk registers, delegation-of-authority limits, and internal audit priorities.',
    outcome: 'Unified financial and operational risk governance without siloed retainers.',
    recommendedModuleId: 'financial-clarity',
  },
  {
    id: 'pmo-strategy',
    from: 'PMO Governance',
    to: 'Strategic Capital',
    headline: 'Program milestones protect strategic capital deployment',
    description:
      'Stage-gate capital approvals tie directly to verified transformation milestones, RAID resolution, and vendor delivery accountability.',
    outcome: 'Higher turnaround velocity and earlier intervention on budget or scope drift.',
    recommendedModuleId: 'project-delivery',
  },
  {
    id: 'controls-lender',
    from: 'SOX & Reporting Rigour',
    to: 'Lender & Board Trust',
    headline: 'Control strength lowers friction with banks and investors',
    description:
      'IFRS/US GAAP alignment, ITGC hygiene, and documented internal controls substantiate creditworthiness and M&A readiness.',
    outcome: 'Stronger negotiating posture with institutional lenders, boards, and partners.',
    recommendedModuleId: 'funding-readiness',
  },
];

export const ADVISORY_MODULES: AdvisoryModule[] = [
  {
    id: 'risk-assurance',
    pillarId: 'resilience',
    pillarTitle: 'Control Environment Strengthening & Operational Resilience',
    title: 'Enterprise Risk & Assurance Architecture',
    badge: 'ERM & Assurance',
    problemHook: 'Unmapped operational, vendor, or regulatory risks threatening business continuity',
    tagline: 'Convert fragmented leadership concerns into a board-ready risk register and owned mitigation cadence.',
    summary:
      'Establishes an actionable enterprise risk posture linking operational vulnerabilities, compliance obligations, and executive accountability.',
    idealFor: 'Boards, CFOs, and leadership teams formalising ERM ahead of scale, audit scrutiny, or institutional investment.',
    outcomes: [
      'Board-ready enterprise risk register calibrated by likelihood and capital impact',
      'Clear risk ownership mapped to executive roles and review gates',
      'Integrated alignment with statutory compliance, SOX/IFC, and ESG expectations',
    ],
    mechanisms: [
      'Enterprise Risk Management (ERM) workshops',
      'Risk-priority scoring & heat mapping',
      'Mitigation governance & escalation charter',
    ],
    deliverables: [
      'Prioritised enterprise risk register & heat map',
      'Executive ownership & mitigation tracker',
      'Committee-ready summary & cadence briefing',
    ],
    regulatoryAlignment: ['SOX / IFC', 'ESG', 'Statutory Compliance'],
    caseProof: 'Aligned multi-unit operational risk registers with audit-committee reporting cycles across industrial operations.',
    crossPillarSynergy: 'Connects directly with vCFO Capital Planning & PMO Risk Registers.',
    clientInputs: 'Current governance notes, key vendor/customer dependencies, known incidents, and leadership stakeholders.',
    timeframe: '7–10 working days post-discovery',
    exclusions: 'Advisory governance framework; not a statutory audit opinion, legal opinion, or regulatory certification.',
    Icon: ShieldCheck,
  },
  {
    id: 'controls-fraud',
    pillarId: 'resilience',
    pillarTitle: 'Control Environment Strengthening & Operational Resilience',
    title: 'Control Environment & Fraud-Resilience Review',
    badge: 'Controls & Audit',
    problemHook: 'Approval weaknesses, leakage, or audit gaps inside critical operational processes',
    tagline: 'Strengthen internal controls, segregation of duties, and process resilience where financial exposure sits.',
    summary:
      'Leads with control environment resilience—using targeted internal audit walkthroughs and gap diagnostics as the underlying mechanism.',
    idealFor: 'Finance and risk leaders addressing procurement, treasury, payroll, inventory, or SOX/IFC readiness.',
    outcomes: [
      'End-to-end visibility of control bottlenecks and segregation-of-duties gaps',
      'Prioritised remediation roadmap ranked by financial exposure',
      'Sustainable control evidence standards for audit readiness',
    ],
    mechanisms: [
      'Internal audit & operational walkthroughs',
      'Control design & gap analysis (SOX / IFC)',
      'Fraud-risk & approval-matrix testing',
    ],
    deliverables: [
      'Process control walkthrough & risk-control matrix',
      'Prioritised remediation & owner tracker',
      'Executive findings briefing',
    ],
    regulatoryAlignment: ['SOX', 'IFC', 'Statutory Compliance'],
    caseProof: 'Remediated procurement and payment-approval control gaps prior to statutory audit sign-off.',
    crossPillarSynergy: 'Reinforces Capital Efficiency (cash protection) and Digital Governance (ERP access controls).',
    clientInputs: 'Process documentation, approval matrices, sample records, and one process owner walkthrough.',
    timeframe: '5–10 working days',
    exclusions: 'Advisory process review; not a statutory audit attestation, forensic investigation, or legal advice.',
    Icon: Workflow,
  },
  {
    id: 'financial-clarity',
    pillarId: 'capital',
    pillarTitle: 'Capital Efficiency & Financial Transformation',
    title: 'vCFO & Capital Efficiency Transformation',
    badge: 'vCFO Flagship',
    problemHook: 'Cash-flow strain, margin leakage, or disconnected financial reporting',
    tagline: 'Establish rolling cash visibility, cost optimisation, and executive financial discipline.',
    summary:
      'Delivers institutional-grade financial clarity—pinpointing where working capital is trapped and building a 13-week cash governance engine.',
    idealFor: 'CFOs, promoters, and PE-backed growth enterprises tightening liquidity, unit economics, and financial reporting.',
    outcomes: [
      '13-week rolling cash-flow visibility anchored in operational drivers',
      'Quantified working-capital and cost-optimisation priorities',
      'Executive 30/60/90-day capital discipline roadmap',
    ],
    mechanisms: [
      'vCFO advisory & cash-flow governance',
      'Margin & cost-structure diagnostics',
      'IFRS / US GAAP management reporting alignment',
    ],
    deliverables: [
      '13-week cash-flow & sensitivity framework',
      'Margin & working-capital diagnostic brief',
      '30/60/90-day action plan & executive briefing',
    ],
    regulatoryAlignment: ['IFRS', 'US GAAP', 'Statutory Compliance'],
    caseProof: 'Replaced fragmented reporting with 13-week rolling cash governance, improving working-capital predictability.',
    crossPillarSynergy: 'Integrates seamlessly with ERM Risk Thresholds and Lender Readiness.',
    clientInputs: 'Management accounts, cash summaries, ageing schedules, and upcoming capital commitments.',
    timeframe: '5–7 working days post-inputs',
    exclusions: 'Management advisory engagement; not a statutory audit, tax opinion, or investment recommendation.',
    Icon: Wallet,
    benchmarkRoute: 'health',
  },
  {
    id: 'contract-collections',
    pillarId: 'capital',
    pillarTitle: 'Capital Efficiency & Financial Transformation',
    title: 'Commercial Contract & Receivables Governance',
    badge: 'Commercial & Cash',
    problemHook: 'Overdue B2B receivables, asymmetrical contract clauses, or payment friction',
    tagline: 'Reduce commercial leakage and accelerate receivables conversion through structured contract-to-cash governance.',
    summary:
      'Aligns commercial payment terms, dispute triggers, and receivables escalation into a repeatable working-capital discipline.',
    idealFor: 'B2B enterprises experiencing prolonged DSO, disputed milestones, or unhedged liability/indemnity exposure.',
    outcomes: [
      'Clear inventory of commercial payment bottlenecks and clause risks',
      'Prioritised receivables escalation & collections playbook',
      'Targeted commercial revisions prepared for legal counsel sign-off',
    ],
    mechanisms: [
      'Commercial contract risk screening',
      'Receivables ageing & DSO velocity review',
      'Structured collections governance',
    ],
    deliverables: [
      'Clause & payment-friction risk matrix',
      'Prioritised receivables action tracker',
      'Executive commercial review briefing',
    ],
    regulatoryAlignment: ['Statutory Compliance', 'IFRS Revenue / ECL'],
    caseProof: 'Structured contract-to-cash controls and escalation playbooks that compressed receivables turnaround velocity.',
    crossPillarSynergy: 'Links Commercial Exposure directly into vCFO Liquidity Forecasting.',
    clientInputs: 'Agreed commercial agreements, payment terms summary, and anonymised overdue ledger.',
    timeframe: '5–7 working days',
    exclusions: 'Commercial advisory review; not legal representation, advocate notice, or debt collection agency action.',
    Icon: FileText,
    benchmarkRoute: 'contract',
  },
  {
    id: 'funding-readiness',
    pillarId: 'capital',
    pillarTitle: 'Capital Efficiency & Financial Transformation',
    title: 'Institutional Lender & Funding Readiness',
    badge: 'Capital & Debt',
    problemHook: 'Preparing for facility expansion, debt refinancing, or institutional diligence',
    tagline: 'Present an airtight financial narrative, DSCR posture, and control story before approaching lenders.',
    summary:
      'Bridges financial metrics, debt-service capacity, and governance hygiene so credit committees see lower execution risk.',
    idealFor: 'Enterprises preparing for working-capital enhancement, capex financing, or refinancing.',
    outcomes: [
      'Objective pre-diligence view of DSCR, leverage, and credit sensitivities',
      'Reconciled data-room checklist aligned to lender scrutiny',
      'Structured briefing narrative for credit-committee discussions',
    ],
    mechanisms: [
      'Debt-service & liquidity stress testing',
      'Credit-committee data-gap remediation',
      'IFRS / US GAAP financial presentation alignment',
    ],
    deliverables: [
      'Lender-readiness & data-gap diagnostic',
      'Debt-service coverage & ratio brief',
      'Credit-discussion preparation briefing',
    ],
    regulatoryAlignment: ['IFRS', 'US GAAP', 'SOX / IFC'],
    caseProof: 'Prepared institutional-grade lender readiness packages connecting operating cash flows with control assurance.',
    crossPillarSynergy: 'Draws proof directly from Operational Resilience & Controls to strengthen credit posture.',
    clientInputs: 'Historical financials, existing facility schedules, capital use plan, and repayment projections.',
    timeframe: '5–7 working days',
    exclusions: 'Preparation advisory only; not loan brokerage, credit rating, or financing approval guarantee.',
    Icon: Landmark,
    benchmarkRoute: 'dscr',
  },
  {
    id: 'growth-governance',
    pillarId: 'growth',
    pillarTitle: 'Strategic Growth & Boardroom Governance',
    title: 'Board & Executive Decision Governance',
    badge: 'Governance',
    problemHook: 'Bottlenecked approvals, unclear accountability, or scaling friction across leadership',
    tagline: 'Instil crisp decision charters, escalation clarity, and an executive operating rhythm.',
    summary:
      'Eliminates governance ambiguity in expanding and promoter-led enterprises by defining who decides, who executes, and how performance is reviewed.',
    idealFor: 'Scaling mid-market and family-enterprise leadership teams transitioning to institutional governance.',
    outcomes: [
      'Unambiguous decision-rights and delegation-of-authority charter',
      'Structured weekly/monthly executive KPI and risk cadence',
      '90-day governance transition roadmap',
    ],
    mechanisms: [
      'Decision-rights & accountability mapping',
      'Executive committee operating cadence design',
      'ESG & board reporting alignment',
    ],
    deliverables: [
      'Executive decision & escalation charter',
      'Leadership review scorecard & cadence',
      '90-day governance roadmap',
    ],
    regulatoryAlignment: ['ESG', 'Rigorous Governance', 'Statutory Compliance'],
    caseProof: 'Established boardroom operating cadences and delegation charters across multi-entity leadership teams.',
    crossPillarSynergy: 'Anchors Risk Ownership (ERM) and Strategic Capital Allocation.',
    clientInputs: 'Organisational structure, key recurring decisions, and brief leadership interviews.',
    timeframe: '7–10 working days',
    exclusions: 'Management governance advisory; not company-secretarial filing, legal advice, or statutory board evaluation.',
    Icon: Users,
  },
  {
    id: 'strategy-sprint',
    pillarId: 'growth',
    pillarTitle: 'Strategic Growth & Boardroom Governance',
    title: 'Strategic Options & Capital Allocation Sprint',
    badge: 'Strategy & M&A',
    problemHook: 'High-stakes expansion, portfolio trade-offs, turnaround, or M&A readiness',
    tagline: 'Pressure-test up to three strategic paths with explicit economics, risk bounds, and stage gates.',
    summary:
      'Turns complex strategic debates into structured capital-allocation decisions backed by sensitivity assumptions and execution gates.',
    idealFor: 'Boards and CEOs evaluating market expansion, business turnaround, or transaction/partnership readiness.',
    outcomes: [
      'Rigorous side-by-side economics and risk comparison of strategic options',
      'Explicit validation triggers before committing irreversible capital',
      'Phased 90-day execution and milestone governance roadmap',
    ],
    mechanisms: [
      'Strategic options & unit-economics modelling',
      'M&A / partnership commercial readiness',
      'Stage-gate capital deployment framework',
    ],
    deliverables: [
      'Executive decision brief & options matrix',
      'Assumptions, downside & evidence-gap log',
      '90-day stage-gated execution roadmap',
    ],
    regulatoryAlignment: ['IFRS', 'ESG', 'Rigorous Governance'],
    caseProof: 'Structured capital-allocation options and M&A readiness workstreams for growth-stage industrial portfolios.',
    crossPillarSynergy: 'Connects directly with vCFO Capital Modelling & PMO Stage-Gate Governance.',
    clientInputs: 'Strategic mandate, baseline performance figures, commercial evidence, and decision horizon.',
    timeframe: '7–10 working days',
    exclusions: 'Strategic decision support; not investment banking, valuation certification, tax structuring, or legal due diligence.',
    Icon: ChartNoAxesCombined,
  },
  {
    id: 'project-delivery',
    pillarId: 'delivery',
    pillarTitle: 'Transformation Delivery & Digital Governance',
    title: 'PMO Baseline & Program Recovery Review',
    badge: 'PMO Turnaround',
    problemHook: 'Delayed transformation programs, eroding baselines, or opaque vendor accountability',
    tagline: 'Reset slipping program baselines, surface critical-path blockers, and restore delivery velocity.',
    summary:
      'Provides an authoritative PMO health reset—re-anchoring scope, milestones, RAID logs, and sponsor decision gates.',
    idealFor: 'Sponsors of ERP, digital, capital, or post-merger integration programs facing schedule or budget drift.',
    outcomes: [
      'Transparent baseline variance and critical-path recovery diagnosis',
      'Actionable RAID log with sponsor-level escalation triggers',
      'Stabilised delivery cadence and vendor accountability controls',
    ],
    mechanisms: [
      'PMO baseline & critical-path audit',
      'RAID & dependency governance',
      'Sponsor steering & recovery cadence',
    ],
    deliverables: [
      'Baseline health & critical-path reset brief',
      'Prioritised RAID & dependency register',
      'Recovery governance & steering playbook',
    ],
    regulatoryAlignment: ['SOX / Program Controls', 'Rigorous Governance'],
    caseProof: 'Successfully restructured project baselines for a multi-million-dollar digital transformation initiative.',
    crossPillarSynergy: 'Integrates with Strategic Capital Allocation and Digital Workflow Governance.',
    clientInputs: 'Program plan, milestone logs, budget baseline, and sponsor/PMO leads.',
    timeframe: '5–7 working days',
    exclusions: 'PMO advisory & recovery design; ongoing full-time program staffing scoped separately.',
    Icon: Workflow,
  },
  {
    id: 'digital-workflow-review',
    pillarId: 'delivery',
    pillarTitle: 'Transformation Delivery & Digital Governance',
    title: 'Digital Operations & IT Governance Review',
    badge: 'IT & Digital Risk',
    problemHook: 'Disconnected ERP/SaaS workflows, manual handoffs, or unaddressed ITGC risks',
    tagline: 'Streamline enterprise workflows and strengthen IT governance before committing new technology spend.',
    summary:
      'Eliminates manual friction across systems while addressing access controls, data integrity, and third-party vendor governance.',
    idealFor: 'COOs, CIOs, and CFOs modernising ERP, finance workflows, or IT General Controls (ITGC).',
    outcomes: [
      'Clear architecture of workflow handoffs, duplication, and control gaps',
      'Prioritised digital optimisation sequence with dependency mapping',
      'Strengthened ITGC, access hygiene, and vendor oversight posture',
    ],
    mechanisms: [
      'Workflow & ERP handoff optimisation',
      'ITGC & application control assessment',
      'Third-party SaaS & vendor risk review',
    ],
    deliverables: [
      'Current-state workflow & control friction map',
      'Prioritised optimisation & ITGC roadmap',
      'Implementation governance brief',
    ],
    regulatoryAlignment: ['SOX / ITGC', 'Statutory Compliance', 'Digital Governance'],
    caseProof: 'Streamlined cross-functional ERP handoffs and strengthened application-level access governance.',
    crossPillarSynergy: 'Supports Control Environment Strengthening (ITGC) and vCFO Reporting Integrity.',
    clientInputs: 'Workflow overview, system landscape summary, and process-owner session (no credentials required).',
    timeframe: '5–7 working days',
    exclusions: 'Advisory governance review; not penetration testing, software engineering, or managed IT helpdesk.',
    Icon: Layers,
  },
];

export const SERVICE_HANDOFFS: Record<string, string> = {
  'financial-clarity': 'financial-clarity',
  lenderready: 'funding-readiness',
  'loan-eligibility': 'funding-readiness',
  'business-health': 'financial-clarity',
  'controlcfo-sprint': 'financial-clarity',
  'funding-readiness': 'funding-readiness',
  'contract-collections': 'contract-collections',
  'contract-to-cash': 'contract-collections',
  'contract-43b-h': 'contract-collections',
  tradeshield: 'contract-collections',
  'risk-assurance': 'risk-assurance',
  'controls-snapshot': 'controls-fraud',
  'controls-fraud': 'controls-fraud',
  'board-box': 'growth-governance',
  'do-key-person-gap': 'growth-governance',
  regtech: 'controls-fraud',
  'compliance-calendar': 'controls-fraud',
  fraudsignal: 'controls-fraud',
  'internal-audit': 'controls-fraud',
  'growth-governance': 'growth-governance',
  'strategy-sprint': 'strategy-sprint',
  'project-delivery': 'project-delivery',
  'strategy-growth-sprint': 'strategy-sprint',
  'project-delivery-review': 'project-delivery',
  'digital-workflow-review': 'digital-workflow-review',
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
    id: 'cash-capital',
    label: 'Cash Flow & Cost Optimisation',
    strapline: 'Margin pressure, trapped working capital, or 13-week liquidity visibility',
    pillarId: 'capital',
    moduleId: 'financial-clarity',
    synergyNote: 'Paired with ERM & Approval Controls to prevent recurring margin leakage.',
    diagnosticQuestions: [
      'Where is working capital tied up across receivables, inventory, or unmonitored overheads?',
      'Do leadership reviews track rolling 13-week cash conversion against budget assumptions?',
      'Are management accounts aligned cleanly with IFRS / US GAAP reporting expectations?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Baseline 13-week cash governance & immediate cost leakage capture',
      'Days 31–60: Working-capital release & unit-margin KPI instrumentation',
      'Days 61–90: Institutional vCFO cadence linked to board risk thresholds',
    ],
    benchmarkFocus: 'Capital Efficiency & Liquidity Velocity',
  },
  {
    id: 'contract-receivables',
    label: 'Contract Exposure & Receivables Friction',
    strapline: 'Overdue B2B collections, liability traps, or slow contract-to-cash cycles',
    pillarId: 'capital',
    moduleId: 'contract-collections',
    synergyNote: 'Connects commercial clause governance directly into vCFO liquidity planning.',
    diagnosticQuestions: [
      'Which customer agreements contain uncapped indemnity, ambiguous acceptance, or asymmetric payment triggers?',
      'What proportion of overdue receivables stems from billing/milestone friction vs credit risk?',
      'Are escalation triggers and statutory compliance records consistently documented?',
    ],
    roadmap30_60_90: [
      'Days 1–30: High-exposure contract clause audit & priority receivables triage',
      'Days 31–60: Standardised commercial terms playbook & billing gate controls',
      'Days 61–90: Automated DSO tracking embedded in monthly finance reviews',
    ],
    benchmarkFocus: 'Commercial Resilience & Contract-to-Cash',
  },
  {
    id: 'controls-erm',
    label: 'Control Environment, Internal Audit & ERM',
    strapline: 'Operational blind spots, SOX/IFC readiness, fraud resilience, or compliance gaps',
    pillarId: 'resilience',
    moduleId: 'controls-fraud',
    synergyNote: 'Integrates with vCFO Advisory and ITGC so risk controls support growth velocity.',
    diagnosticQuestions: [
      'Do high-value treasury, procurement, and vendor onboarding flows enforce segregation of duties?',
      'Is your control matrix defensible under SOX, IFC, ESG, and statutory compliance scrutiny?',
      'Are enterprise risks mapped to named executive owners with measurable remediation dates?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Risk-prioritised process walkthroughs & critical control-gap isolation',
      'Days 31–60: Approval matrix hardening, SOX/IFC evidence design & risk register launch',
      'Days 61–90: Control validation testing & audit-committee readiness briefing',
    ],
    benchmarkFocus: 'Control Environment & Operational Resilience',
  },
  {
    id: 'lender-reporting',
    label: 'Lender, Valuation & Reporting Readiness',
    strapline: 'Facility expansion, refinancing, DSCR scrutiny, or IFRS / US GAAP readiness',
    pillarId: 'capital',
    moduleId: 'funding-readiness',
    synergyNote: 'Strengthened by Internal Controls & Governance Hygiene to elevate credit posture.',
    diagnosticQuestions: [
      'How resilient is combined DSCR under realistic interest-rate and working-capital sensitivities?',
      'Are historical statements, debt schedules, and management projections consistent across lenders?',
      'Will control environment or governance gaps slow credit-committee or diligence sign-off?',
    ],
    roadmap30_60_90: [
      'Days 1–30: DSCR & financial narrative stress-test + lender data-gap audit',
      'Days 31–60: Reconciliation of credit pack, IFRS/US GAAP notes & governance hygiene',
      'Days 61–90: Structured institutional lender briefing & covenant monitoring cadence',
    ],
    benchmarkFocus: 'Institutional Credit & Reporting Readiness',
  },
  {
    id: 'strategy-board',
    label: 'Growth Strategy & Board Decision Governance',
    strapline: 'Capital allocation trade-offs, M&A readiness, or unclear leadership accountability',
    pillarId: 'growth',
    moduleId: 'strategy-sprint',
    synergyNote: 'Ties boardroom governance charters directly to capital modelling and PMO stage gates.',
    diagnosticQuestions: [
      'Which strategic initiatives lack explicit unit-economics validation or downside bounds?',
      'Are decision rights and escalation thresholds unambiguous across founders, CXOs, and board?',
      'Do expansion and M&A options incorporate ESG and regulatory readiness upfront?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Decision brief, strategic options matrix & executive accountability map',
      'Days 31–60: Assumption stress-testing & stage-gated capital allocation criteria',
      'Days 61–90: Boardroom review cadence & controlled execution launch',
    ],
    benchmarkFocus: 'Strategic Capital & Decision Governance',
  },
  {
    id: 'pmo-digital',
    label: 'Transformation Delivery, PMO & IT Risk',
    strapline: 'Slipping transformation baselines, ERP friction, ITGC gaps, or vendor drift',
    pillarId: 'delivery',
    moduleId: 'project-delivery',
    synergyNote: 'Connects PMO Baseline Recovery with ITGC & vCFO Capital Governance.',
    diagnosticQuestions: [
      'Where have critical-path milestones, vendor deliverables, or budget baselines drifted?',
      'Are ERP and SaaS workflows introducing manual handoffs, duplicate data, or ITGC exposure?',
      'Does steering-committee reporting expose real dependencies early enough for intervention?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Baseline variance reset, RAID log triage & critical workflow mapping',
      'Days 31–60: Vendor SLA accountability, ITGC remediation & stage-gate governance',
      'Days 61–90: Predictable steering cadence & controlled transformation handover',
    ],
    benchmarkFocus: 'Transformation Velocity & Digital Governance',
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
    id: 'cash-governance',
    title: 'Cash & Working Capital Governance',
    pillarId: 'capital',
    question: 'How consistently does leadership review rolling 13-week cash flow and working-capital conversion?',
    options: [
      { score: 1, label: 'Reactive / ad-hoc bank balance checks', posture: 'High liquidity sensitivity' },
      { score: 2, label: 'Monthly P&L review without forward cash modelling', posture: 'Developing visibility' },
      { score: 3, label: 'Rolling forecast with driver-based working-capital KPIs', posture: 'Institutional readiness' },
    ],
  },
  {
    id: 'control-environment',
    title: 'Internal Controls & ERM',
    pillarId: 'resilience',
    question: 'How structured are segregation of duties, approval matrices, and enterprise risk reviews?',
    options: [
      { score: 1, label: 'Informal approvals; risks addressed after incidents', posture: 'Control exposure' },
      { score: 2, label: 'Policies exist on paper but testing is irregular', posture: 'Partial resilience' },
      { score: 3, label: 'Documented control matrix, named risk owners & SOX/IFC discipline', posture: 'Committee-grade resilience' },
    ],
  },
  {
    id: 'reporting-standards',
    title: 'Regulatory & Financial Reporting Alignment',
    pillarId: 'capital',
    question: 'How aligned is your reporting posture with IFRS, US GAAP, ESG, and statutory compliance requirements?',
    options: [
      { score: 1, label: 'Year-end statutory scrambling with frequent adjustments', posture: 'Compliance bottleneck' },
      { score: 2, label: 'Core compliance met; ESG or multi-standard mapping lags', posture: 'Transitional posture' },
      { score: 3, label: 'Audit-ready close cadence aligned with IFRS/US GAAP & ESG', posture: 'Board-confident reporting' },
    ],
  },
  {
    id: 'commercial-exposure',
    title: 'Commercial Contracts & Receivables',
    pillarId: 'capital',
    question: 'How rigorously are customer payment terms, indemnity clauses, and overdue receivables governed?',
    options: [
      { score: 1, label: 'Standard buyer paper signed with minimal commercial review', posture: 'Unhedged leakage' },
      { score: 2, label: 'Manual follow-up on overdue bills; inconsistent clause checks', posture: 'Moderate friction' },
      { score: 3, label: 'Pre-signature risk checklist & structured DSO escalation cadence', posture: 'Protected contract-to-cash' },
    ],
  },
  {
    id: 'board-decision',
    title: 'Executive Ownership & Capital Allocation',
    pillarId: 'growth',
    question: 'How clearly are decision rights and strategic capital trade-offs governed across leadership?',
    options: [
      { score: 1, label: 'Centralised bottlenecks or overlapping executive accountability', posture: 'Execution drag' },
      { score: 2, label: 'Clear senior intent, but capital cases lack sensitivity discipline', posture: 'Scaling gap' },
      { score: 3, label: 'Explicit delegation charter with stage-gated ROI accountability', posture: 'High governance velocity' },
    ],
  },
  {
    id: 'pmo-digital',
    title: 'Transformation PMO & IT Governance',
    pillarId: 'delivery',
    question: 'How predictable are transformation milestones, ERP workflows, and ITGC safeguards?',
    options: [
      { score: 1, label: 'Programs slip baselines; spreadsheet workarounds proliferate', posture: 'Delivery & ITGC risk' },
      { score: 2, label: 'Status tracked, but vendor dependencies and IT controls lag', posture: 'Stabilisation needed' },
      { score: 3, label: 'Baseline RAID governance, integrated workflows & tested ITGC', posture: 'Controlled transformation' },
    ],
  },
];
