import {
  Briefcase,
  ChartNoAxesCombined,
  FileText,
  Globe,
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
  synergyPair: string;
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
  { code: 'SOX & IFC', detail: 'Internal control design, testing readiness and sign-off prep' },
  { code: 'IFRS & US GAAP', detail: 'Clean reporting discipline across global standards' },
  { code: 'ESG', detail: 'Practical board oversight and non-financial risk tracking' },
  { code: 'Statutory compliance', detail: 'Clear ownership for recurring regulatory filings and rules' },
] as const;

export const ADVISORY_PILLARS: AdvisoryPillar[] = [
  {
    id: 'resilience',
    title: 'Stronger Controls & Operational Resilience',
    shortTitle: 'Controls & Resilience',
    badge: 'Risk & Controls',
    outcomeHeadline: 'Fix process gaps before auditors, lenders, or regulators spot them.',
    outcomeSummary:
      'We strengthen day-to-day approvals, cut fraud exposure, and turn scattered risks into clear action plans—using internal audits and ERM behind the scenes.',
    mechanisms: [
      'Internal audit & operational reviews',
      'Enterprise risk management (ERM)',
      'SOX & IFC control testing prep',
      'Fraud-risk & approval checks',
    ],
    regulatoryTags: ['SOX', 'IFC', 'ESG', 'Statutory compliance'],
    anonymizedCaseSummary:
      'Tightened payment approvals and control testing across multi-plant manufacturing units, clearing open audit gaps ahead of statutory sign-off.',
    synergyPair: 'Works hand-in-hand with vCFO & PMO',
    Icon: ShieldCheck,
  },
  {
    id: 'capital',
    title: 'Capital Efficiency & Financial Clarity',
    shortTitle: 'Cash & Back-Office',
    badge: 'vCFO & Back-Office',
    outcomeHeadline: 'Free up trapped cash, run smooth back-office ops, and meet lenders prepared.',
    outcomeSummary:
      'We combine rolling cash visibility, cost optimisation, and IFRS / US GAAP discipline with reliable day-to-day back-office support—bookkeeping, AP/AR, reconciliations, and timely MIS.',
    mechanisms: [
      'vCFO advisory & cash planning',
      'Back-office AP/AR, reconciliations & MIS',
      'Working-capital & cost optimisation',
      'Bank readiness & IFRS / US GAAP close',
    ],
    regulatoryTags: ['IFRS', 'US GAAP', 'Statutory compliance'],
    anonymizedCaseSummary:
      'Built a 13-week rolling cash plan, standardised month-end MIS close, and tightened overdue collections for an industrial group ahead of facility renewal.',
    synergyPair: 'Feeds clean numbers into ERM & IT tools',
    Icon: Wallet,
  },
  {
    id: 'growth',
    title: 'Growth Strategy & Boardroom Decisions',
    shortTitle: 'Growth & Decisions',
    badge: 'Strategy & Board',
    outcomeHeadline: 'Back big growth, turnaround, or M&A bets with clear facts and ownership.',
    outcomeSummary:
      'We help promoters, CEOs, and boards compare realistic options, test the downside, and make sure everyone knows who owns what as the business scales.',
    mechanisms: [
      'Market & growth options review',
      'M&A & partnership readiness',
      'Decision-rights & board charters',
      'Margin turnaround support',
    ],
    regulatoryTags: ['ESG', 'IFRS', 'Rigorous governance'],
    anonymizedCaseSummary:
      'Set up capital-allocation scorecards and clear sign-off charters for a diversified promoter group, speeding up expansion decisions.',
    synergyPair: 'Links cash plans to project delivery',
    Icon: TrendingUp,
  },
  {
    id: 'delivery',
    title: 'Project Delivery & Digital Governance',
    shortTitle: 'PMO, IT & Web',
    badge: 'PMO, IT & Web Dev',
    outcomeHeadline: 'Get delayed programs moving, build modern web tools, and tighten IT controls.',
    outcomeSummary:
      'We reset slipping project baselines, build dependable business websites, client portals, and internal web apps, and put clean IT controls around your systems.',
    mechanisms: [
      'PMO governance & baseline reset',
      'Custom web dev, client portals & dashboards',
      'IT General Controls (ITGC) & cloud hygiene',
      'API integrations & vendor oversight',
    ],
    regulatoryTags: ['SOX / ITGC', 'ESG', 'Digital governance'],
    anonymizedCaseSummary:
      'Successfully restructured project baselines, RAID tracking, and vendor accountability for a multi-million-dollar digital transformation program.',
    synergyPair: 'Turns back-office routines into fast web workflows',
    Icon: Layers,
  },
];

export const SYNERGY_PATHWAYS: SynergyPathway[] = [
  {
    id: 'vcfo-erm',
    from: 'vCFO Advisory',
    to: 'ERM & Controls',
    headline: 'Cash visibility shapes risk limits',
    description:
      'Our cash-flow and margin work feeds straight into your risk register and approval limits—so finance and risk teams pull in the same direction.',
    outcome: 'Fewer surprises in working capital, approvals, and audit reviews.',
    recommendedModuleId: 'financial-clarity',
  },
  {
    id: 'backoffice-web',
    from: 'Back-Office Ops',
    to: 'IT & Web Systems',
    headline: 'Smooth daily ops meet custom web tools',
    description:
      'Instead of chasing loose spreadsheets across teams, our back-office specialists partner with our web developers to build simple client portals, dashboards, and automated workflows.',
    outcome: 'Cleaner month-end closes, fewer manual errors, and tools fitted around your business.',
    recommendedModuleId: 'it-web-development',
  },
  {
    id: 'pmo-strategy',
    from: 'PMO Governance',
    to: 'Growth Capital',
    headline: 'Project milestones protect capital spend',
    description:
      'New funding tranches release only when real project gates and vendor checks pass—stopping budget drift early.',
    outcome: 'Faster turnaround velocity and tighter control over transformation spend.',
    recommendedModuleId: 'project-delivery',
  },
  {
    id: 'controls-lender',
    from: 'SOX & Reporting',
    to: 'Lender Trust',
    headline: 'Clean controls build credit confidence',
    description:
      'Documented controls and IFRS / US GAAP discipline show banks, investors, and boards that the numbers behind the pitch are solid.',
    outcome: 'Smoother lender renewals and stronger M&A or investor readiness.',
    recommendedModuleId: 'funding-readiness',
  },
];

export const ADVISORY_MODULES: AdvisoryModule[] = [
  {
    id: 'risk-assurance',
    pillarId: 'resilience',
    pillarTitle: 'Stronger Controls & Operational Resilience',
    title: 'Business Risk & Assurance Review',
    badge: 'ERM',
    problemHook: 'Important operational or vendor risks feel scattered and unowned',
    tagline: 'See the risks that really matter, agree who owns them, and track what gets fixed.',
    summary:
      'Turns leadership worries into a clear, ranked risk register and practical review rhythm without burying teams in paperwork.',
    outcomes: [
      'A focused risk register ranked by likelihood and cash impact',
      'Named owners and target dates for every key risk',
      'Clean alignment with SOX, IFC, ESG, and statutory compliance',
    ],
    mechanisms: ['ERM workshops', 'Risk scoring & heat map', 'Mitigation tracker'],
    deliverables: ['Prioritised risk register', 'Owner & action tracker', 'Leadership review session'],
    regulatoryAlignment: ['SOX / IFC', 'ESG', 'Statutory compliance'],
    caseProof: 'Aligned plant-level risk registers with quarterly audit-committee reviews across industrial operations.',
    crossPillarSynergy: 'Feeds directly into vCFO budgeting and PMO risk tracking.',
    clientInputs: 'Current plans, known incidents, key vendor list, and brief leadership chats.',
    timeframe: '7–10 working days',
    exclusions: 'Advisory framework only; not a statutory audit opinion, legal advice, or regulatory certificate.',
    Icon: ShieldCheck,
  },
  {
    id: 'controls-fraud',
    pillarId: 'resilience',
    pillarTitle: 'Stronger Controls & Operational Resilience',
    title: 'Control Environment & Process Resilience',
    badge: 'Controls & Audit',
    problemHook: 'Approvals feel loose, errors repeat, or audit findings keep coming back',
    tagline: 'Strengthen the control environment around payments, purchasing, and daily operations.',
    summary:
      'We lead with stronger operational resilience—using targeted internal audit walkthroughs and SOX/IFC checks as the tools to spot and close gaps.',
    outcomes: [
      'A clear map of where approvals, handoffs, or duties overlap',
      'Practical fixes ranked by financial exposure',
      'Audit-ready documentation your team can actually maintain',
    ],
    mechanisms: ['Internal audit walkthroughs', 'SOX / IFC gap review', 'Approval & fraud-risk checks'],
    deliverables: ['Process risk-control sheet', 'Action tracker with owners', 'Findings walkthrough call'],
    regulatoryAlignment: ['SOX', 'IFC', 'Statutory compliance'],
    caseProof: 'Closed critical purchasing and payment-approval gaps across regional units before year-end audit sign-off.',
    crossPillarSynergy: 'Protects cash flow (vCFO) and backs up ERP access controls (ITGC).',
    clientInputs: 'Existing process notes, approval rules, sample transactions, and one process-owner call.',
    timeframe: '5–10 working days',
    exclusions: 'Process advisory review; not a statutory audit sign-off, forensic probe, or legal opinion.',
    Icon: Workflow,
  },
  {
    id: 'financial-clarity',
    pillarId: 'capital',
    pillarTitle: 'Capital Efficiency & Financial Clarity',
    title: 'vCFO & Cash-Flow Transformation',
    badge: 'vCFO Advisory',
    problemHook: 'Cash feels tight, margins are hazy, or reporting arrives too late to steer',
    tagline: 'Get a reliable 13-week cash view and spot where cost optimisation helps fastest.',
    summary:
      'Gives founders and finance heads clear weekly liquidity visibility, margin drivers, and reporting aligned with IFRS or US GAAP.',
    outcomes: [
      'A working 13-week cash-flow view tied to real collections and payables',
      'Clear list of cost leaks and trapped working capital',
      'A practical 30/60/90-day cash and margin action plan',
    ],
    mechanisms: ['vCFO advisory', '13-week cash governance', 'IFRS / US GAAP alignment'],
    deliverables: ['13-week cash model', 'Margin & cost findings note', '30/60/90-day plan & review call'],
    regulatoryAlignment: ['IFRS', 'US GAAP', 'Statutory compliance'],
    caseProof: 'Replaced disconnected spreadsheets with weekly cash governance, improving working-capital visibility.',
    crossPillarSynergy: 'Connects directly with ERM risk limits and bank readiness.',
    clientInputs: 'Recent P&L, bank summaries, receivables/payables ageing, and upcoming commitments.',
    timeframe: '5–7 working days',
    exclusions: 'Management finance advisory; not a statutory audit, tax filing, or investment advice.',
    Icon: Wallet,
    benchmarkRoute: 'health',
  },
  {
    id: 'contract-collections',
    pillarId: 'capital',
    pillarTitle: 'Capital Efficiency & Financial Clarity',
    title: 'Commercial Contracts & Collections Review',
    badge: 'Cash & Terms',
    problemHook: 'Customers pay late or one-sided contract terms trap your receivables',
    tagline: 'Clean up payment friction in customer contracts and speed up overdue collections.',
    summary:
      'Turns slow invoice cycles and risky commercial terms into a simple priority follow-up plan.',
    outcomes: [
      'Clear list of risky payment, penalty, and liability clauses',
      'Ranked overdue-invoice follow-up sequence',
      'Practical term edits ready for your legal counsel to approve',
    ],
    mechanisms: ['Commercial clause check', 'Receivables ageing review', 'Collections cadence'],
    deliverables: ['Contract risk checklist', 'Collections priority tracker', 'Commercial review call'],
    regulatoryAlignment: ['Statutory compliance', 'IFRS revenue discipline'],
    caseProof: 'Standardised contract-to-cash checks and follow-up cadence, improving receivables turnaround velocity.',
    crossPillarSynergy: 'Feeds predictable inflow timing into vCFO cash forecasts.',
    clientInputs: 'Agreed sample customer agreements and an anonymised overdue-invoice summary.',
    timeframe: '5–7 working days',
    exclusions: 'Commercial review only; not legal representation, advocate notice, or debt recovery agency work.',
    Icon: FileText,
    benchmarkRoute: 'contract',
  },
  {
    id: 'funding-readiness',
    pillarId: 'capital',
    pillarTitle: 'Capital Efficiency & Financial Clarity',
    title: 'Lender & Funding Readiness Check',
    badge: 'Lender Prep',
    problemHook: 'Preparing for a new facility, loan renewal, or investor financial review',
    tagline: 'Make sure your DSCR story, numbers, and governance hold up before lenders ask.',
    summary:
      'Checks your debt-service capacity, fixes inconsistencies across statements, and gets your data room ready for credit scrutiny.',
    outcomes: [
      'Clear view of indicative DSCR, leverage, and lender pressure points',
      'Data-gap checklist cleaned up ahead of credit committee review',
      'A crisp financial story backing the facility request',
    ],
    mechanisms: ['Debt-service stress check', 'Credit data-room audit', 'IFRS / US GAAP check'],
    deliverables: ['Lender readiness checklist', 'Coverage & ratio brief', 'Preparation walkthrough'],
    regulatoryAlignment: ['IFRS', 'US GAAP', 'SOX / IFC'],
    caseProof: 'Prepared credit-ready financial packs linking cash-flow coverage with documented internal controls.',
    crossPillarSynergy: 'Backed by Controls & Resilience to give lenders higher confidence.',
    clientInputs: 'Recent financials, existing loan schedules, and proposed borrowing details.',
    timeframe: '5–7 working days',
    exclusions: 'Preparation advisory only; not loan broking, credit rating, or financing approval.',
    Icon: Landmark,
    benchmarkRoute: 'dscr',
  },
  {
    id: 'back-office-ops',
    pillarId: 'capital',
    pillarTitle: 'Capital Efficiency & Financial Clarity',
    title: 'Managed Back-Office, Finance Ops & MIS Desk',
    badge: 'Back-Office Ops',
    problemHook: 'Daily bookkeeping, vendor bills, payroll ops, or monthly MIS steal leadership time',
    tagline: 'Keep accounts payable, receivables, reconciliations, and monthly MIS running like clockwork.',
    summary:
      'Dedicated remote back-office operations for day-to-day bookkeeping, AP/AR processing, bank and vendor reconciliations, payroll coordination, and clean monthly MIS packs.',
    outcomes: [
      'Clean monthly books closed on schedule with reconciled bank and vendor balances',
      'Consistent monthly MIS, cash-ageing packs, and statutory compliance trackers',
      'Fewer manual bottlenecks across invoicing, expense approvals, and vendor payouts',
    ],
    mechanisms: ['AP/AR & bank reconciliations', 'Monthly MIS & close checklists', 'Payroll & compliance tracking'],
    deliverables: ['Structured daily/weekly ops desk', 'Monthly MIS & ageing report', 'Compliance reminder calendar'],
    regulatoryAlignment: ['Statutory compliance', 'IFRS', 'US GAAP'],
    caseProof: 'Standardised multi-location AP/AR workflows and month-end MIS reporting, cutting close cycles without adding full-time overhead.',
    crossPillarSynergy: 'Feeds reliable numbers straight into vCFO cash planning, ERM checks, and live web dashboards.',
    clientInputs: 'Accounting software access, invoice approval workflow, and recurring statutory due dates.',
    timeframe: '2-week setup or ongoing desk',
    exclusions: 'Operational back-office and MIS support; statutory audits and formal tax filings remain with licensed auditors or tax counsel.',
    Icon: Briefcase,
    benchmarkRoute: 'health',
  },
  {
    id: 'growth-governance',
    pillarId: 'growth',
    pillarTitle: 'Growth Strategy & Boardroom Decisions',
    title: 'Leadership & Decision Governance Sprint',
    badge: 'Governance',
    problemHook: 'Decisions stall between teams or ownership feels blurry as the company grows',
    tagline: 'Set clear decision rights, meeting rhythms, and executive accountability.',
    summary:
      'Helps growing and promoter-led firms define who decides, who signs off, and what gets reviewed every month.',
    outcomes: [
      'Simple decision-rights and approval charter',
      'Focused weekly and monthly leadership review rhythm',
      'Realistic 90-day rollout plan with clear owners',
    ],
    mechanisms: ['Decision-rights mapping', 'Operating cadence design', 'ESG & board reporting'],
    deliverables: ['Decision & escalation map', 'Management scorecard template', '90-day governance plan'],
    regulatoryAlignment: ['ESG', 'Rigorous governance', 'Statutory compliance'],
    caseProof: 'Put practical decision charters and monthly board review packs in place for a multi-entity group.',
    crossPillarSynergy: 'Clarifies who owns ERM risks and PMO milestones.',
    clientInputs: 'Org chart, recurring decision bottlenecks, and short leadership interviews.',
    timeframe: '7–10 working days',
    exclusions: 'Management advisory; not company-secretarial filing, legal counsel, or statutory board audit.',
    Icon: Users,
  },
  {
    id: 'strategy-sprint',
    pillarId: 'growth',
    pillarTitle: 'Growth Strategy & Boardroom Decisions',
    title: 'Growth Options & M&A Readiness Sprint',
    badge: 'Strategy & M&A',
    problemHook: 'Choosing where to invest next, fixing margins, or preparing for a deal',
    tagline: 'Test up to three big growth or turnaround choices before committing capital.',
    summary:
      'Compares strategic paths side by side using real numbers, stated assumptions, and clear go/no-go checkpoints.',
    outcomes: [
      'Apples-to-apples comparison of up to three strategic choices',
      'Explicit downside risks and assumptions to verify first',
      'Stage-gated 90-day execution roadmap',
    ],
    mechanisms: ['Unit-economics modelling', 'M&A / partnership prep', 'Capital stage gates'],
    deliverables: ['Decision brief & options sheet', 'Assumptions & risk log', '90-day roadmap'],
    regulatoryAlignment: ['IFRS', 'ESG', 'Rigorous governance'],
    caseProof: 'Built stage-gated expansion and M&A readiness plans for a mid-market industrial portfolio.',
    crossPillarSynergy: 'Links directly to vCFO funding capacity and PMO delivery.',
    clientInputs: 'Decision question, baseline performance, market context, and target timeline.',
    timeframe: '7–10 working days',
    exclusions: 'Decision advisory; not investment banking, valuation sign-off, or legal due diligence.',
    Icon: ChartNoAxesCombined,
  },
  {
    id: 'project-delivery',
    pillarId: 'delivery',
    pillarTitle: 'Project Delivery & Digital Governance',
    title: 'PMO Baseline & Program Recovery Review',
    badge: 'PMO Reset',
    problemHook: 'A strategic or IT project is slipping, over budget, or losing accountability',
    tagline: 'Reset slipping project baselines, clear blockers, and hold vendors to milestones.',
    summary:
      'Gives sponsors an honest baseline health check—rebuilding schedules, RAID logs, and decision gates so delivery moves again.',
    outcomes: [
      'Honest view of schedule slip, budget variance, and critical path',
      'Clean RAID log with named owners and escalation triggers',
      'Practical recovery plan and vendor governance rhythm',
    ],
    mechanisms: ['PMO baseline review', 'RAID & dependency control', 'Sponsor steering setup'],
    deliverables: ['Baseline recovery brief', 'Prioritised RAID register', 'Steering cadence guide'],
    regulatoryAlignment: ['SOX / program controls', 'Rigorous governance'],
    caseProof: 'Successfully restructured project baselines for a multi-million-dollar digital transformation program.',
    crossPillarSynergy: 'Protects strategic capital plans and digital rollouts.',
    clientInputs: 'Project plan, current status & budget snapshot, and sponsor/PMO leads.',
    timeframe: '5–7 working days',
    exclusions: 'PMO review and reset; ongoing full-time project staffing scoped separately.',
    Icon: Workflow,
  },
  {
    id: 'digital-workflow-review',
    pillarId: 'delivery',
    pillarTitle: 'Project Delivery & Digital Governance',
    title: 'Digital Workflows & IT Governance Review',
    badge: 'IT & Systems',
    problemHook: 'Systems do not talk cleanly, work relies on manual files, or IT controls lag',
    tagline: 'Streamline daily workflows and tighten IT controls before buying more software.',
    summary:
      'Maps one key workflow end-to-end to remove duplicate work while checking access hygiene, ITGC basics, and vendor risk.',
    outcomes: [
      'Clear picture of manual workarounds and system handoff delays',
      'Ordered fix list covering process rules and tool settings',
      'Practical ITGC, access, and vendor-control checklist',
    ],
    mechanisms: ['Workflow optimisation', 'ITGC & access review', 'SaaS / vendor governance'],
    deliverables: ['Workflow & friction map', 'Prioritised IT & process plan', 'Next-step brief'],
    regulatoryAlignment: ['SOX / ITGC', 'Statutory compliance', 'Digital governance'],
    caseProof: 'Cut duplicate finance handoffs and tightened application access controls across ERP workflows.',
    crossPillarSynergy: 'Supports SOX control strength and cleaner vCFO reporting.',
    clientInputs: 'Workflow description, sample outputs, and process-owner session (no logins needed).',
    timeframe: '5–7 working days',
    exclusions: 'Process and ITGC advisory review; custom websites, portals, and full software builds are scoped separately under our IT & Web Development desk.',
    Icon: Layers,
  },
  {
    id: 'it-web-development',
    pillarId: 'delivery',
    pillarTitle: 'Project Delivery & Digital Governance',
    title: 'IT Systems, Custom Web Dev & Client Portals',
    badge: 'IT & Web Dev',
    problemHook: 'You need a clean website, custom client portal, internal dashboard, or connected IT workflows',
    tagline: 'Design, build, and maintain fast business websites, custom web apps, portals, and API links.',
    summary:
      'End-to-end IT and web engineering paired with PMO discipline—covering responsive company websites, client self-service portals, MIS dashboards, system integrations, and ongoing support.',
    outcomes: [
      'A crisp, fast corporate website or web application fitted to how customers actually buy',
      'Custom client portals and internal dashboards connecting finance, back-office ops, and CRM tools',
      'Clean, maintainable code with practical security hygiene and predictable ongoing support',
    ],
    mechanisms: ['Full-stack web & portal builds', 'API & ERP/CRM integrations', 'Cloud setup & ongoing support'],
    deliverables: ['Responsive UI & web build', 'Workflow & API integrations', 'Deployment guide & support plan'],
    regulatoryAlignment: ['ITGC', 'Data security hygiene', 'Digital governance'],
    caseProof: 'Delivered a unified client portal and MIS dashboard tying billing ops to live project milestones, ending manual status chasing.',
    crossPillarSynergy: 'Turns manual back-office trackers, ERM logs, and vCFO reports into live software.',
    clientInputs: 'Goals, user flows, brand assets, and any existing tools or APIs to connect.',
    timeframe: '2–6 weeks by milestone',
    exclusions: 'Built against written sprint milestones and NDA; independent SOC 2 / ISO audit certification stays with accredited assessors.',
    Icon: Globe,
  },
];

export const SERVICE_HANDOFFS: Record<string, string> = {
  'financial-clarity': 'financial-clarity',
  lenderready: 'funding-readiness',
  'loan-eligibility': 'funding-readiness',
  'business-health': 'financial-clarity',
  'controlcfo-sprint': 'financial-clarity',
  'funding-readiness': 'funding-readiness',
  'back-office-ops': 'back-office-ops',
  'back-office': 'back-office-ops',
  'finance-ops': 'back-office-ops',
  'mis-bookkeeping': 'back-office-ops',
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
  'it-web-development': 'it-web-development',
  'web-development': 'it-web-development',
  'web-dev': 'it-web-development',
  'it-services': 'it-web-development',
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
    strapline: 'Tight liquidity, margin leaks, or needing a clear 13-week cash view',
    pillarId: 'capital',
    moduleId: 'financial-clarity',
    synergyNote: 'Paired with ERM & approval controls so savings actually stick.',
    diagnosticQuestions: [
      'Where is working capital sitting—slow collections, stock, or unmanaged overheads?',
      'Do weekly leadership reviews track a real 13-week rolling cash forecast?',
      'Are management numbers aligned cleanly with IFRS or US GAAP expectations?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Set up a rolling 13-week cash view and plug obvious cost leaks',
      'Days 31–60: Track working-capital release and unit margins weekly',
      'Days 61–90: Tie vCFO cash governance directly to board risk limits',
    ],
    benchmarkFocus: 'Cash & Capital Efficiency',
  },
  {
    id: 'contract-receivables',
    label: 'Late Payments & Contract Risks',
    strapline: 'Overdue B2B bills, tough buyer clauses, or slow billing cycles',
    pillarId: 'capital',
    moduleId: 'contract-collections',
    synergyNote: 'Connects commercial terms directly with vCFO cash planning.',
    diagnosticQuestions: [
      'Which agreements carry uncapped liability, vague acceptance rules, or long payment triggers?',
      'How much overdue cash comes from billing delays versus customer disputes?',
      'Are follow-ups and statutory compliance records logged consistently?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Screen top contracts and rank overdue invoices by cash impact',
      'Days 31–60: Standardise payment terms and tighten milestone sign-offs',
      'Days 61–90: Keep overdue days (DSO) visible inside monthly finance reviews',
    ],
    benchmarkFocus: 'Commercial & Receivables Control',
  },
  {
    id: 'controls-erm',
    label: 'Controls, Internal Audit & Risk (ERM)',
    strapline: 'Loose approvals, SOX / IFC audit prep, fraud gaps, or scattered risks',
    pillarId: 'resilience',
    moduleId: 'controls-fraud',
    synergyNote: 'Works with vCFO & IT controls so compliance never slows the business down.',
    diagnosticQuestions: [
      'Do payments, procurement, and vendor setup enforce clear maker-checker rules?',
      'Would your control evidence hold up under SOX, IFC, ESG, or statutory review?',
      'Does every top business risk have a named owner and a next review date?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Walk through critical processes and isolate the biggest control gaps',
      'Days 31–60: Tighten approval matrices, SOX/IFC evidence, and risk ownership',
      'Days 61–90: Test updated controls and brief the audit committee',
    ],
    benchmarkFocus: 'Controls & Operational Resilience',
  },
  {
    id: 'lender-reporting',
    label: 'Lender, Debt & Reporting Readiness',
    strapline: 'Loan renewal, expansion debt, DSCR review, or IFRS / US GAAP close',
    pillarId: 'capital',
    moduleId: 'funding-readiness',
    synergyNote: 'Backed by stronger internal controls to lower friction with credit teams.',
    diagnosticQuestions: [
      'How does your DSCR look if interest rates rise or receivables slip by 15 days?',
      'Do historical accounts, debt schedules, and forecasts tell one consistent story?',
      'Could control or compliance gaps hold up lender credit approval?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Run DSCR sensitivity checks and list missing lender documents',
      'Days 31–60: Reconcile reporting notes (IFRS/US GAAP) and control evidence',
      'Days 61–90: Present a tight, credible credit pack and covenant tracker',
    ],
    benchmarkFocus: 'Lender & Reporting Readiness',
  },
  {
    id: 'strategy-board',
    label: 'Growth Strategy & Board Decisions',
    strapline: 'Choosing expansion bets, M&A readiness, or clarifying leadership roles',
    pillarId: 'growth',
    moduleId: 'strategy-sprint',
    synergyNote: 'Links board decision charters with real budgets and project checkpoints.',
    diagnosticQuestions: [
      'Which growth plans still rest on untested margin or payback assumptions?',
      'Is it crystal clear who decides vs who executes across founders and CXOs?',
      'Do expansion and deal options factor in ESG and regulatory compliance early?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Frame the decision, compare three options, and map decision rights',
      'Days 31–60: Pressure-test unit economics and set stage-gate funding triggers',
      'Days 61–90: Run a steady board cadence with clear ownership',
    ],
    benchmarkFocus: 'Growth & Decision Governance',
  },
  {
    id: 'pmo-digital',
    label: 'Stalled Projects, PMO & IT Risk',
    strapline: 'Slipping transformation timelines, messy ERP tools, or vendor drift',
    pillarId: 'delivery',
    moduleId: 'project-delivery',
    synergyNote: 'Connects PMO baseline recovery with ITGC and capital stage gates.',
    diagnosticQuestions: [
      'Where have project milestones, vendor commitments, or budgets drifted?',
      'Are disconnected tools forcing manual re-entry or leaving ITGC gaps?',
      'Do sponsor updates surface real blockers early enough to act?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Reset the project baseline, build a live RAID log, and map workflows',
      'Days 31–60: Enforce vendor milestones, fix ITGC basics, and set stage gates',
      'Days 61–90: Hand over a steady steering rhythm with predictable delivery',
    ],
    benchmarkFocus: 'PMO & Digital Governance',
  },
  {
    id: 'back-office-ops',
    label: 'Back-Office, Bookkeeping & MIS',
    strapline: 'Daily AP/AR, reconciliations, payroll ops, or late month-end reports',
    pillarId: 'capital',
    moduleId: 'back-office-ops',
    synergyNote: 'Pairs dependable daily finance ops with vCFO insight and automated workflows.',
    diagnosticQuestions: [
      'Which daily tasks—vendor bills, bank reconciliations, payroll support, or MIS packs—pull focus away from growth?',
      'Do monthly books and ageing schedules close on a fixed date without manual firefighting?',
      'Are recurring statutory compliance due dates tracked cleanly in one shared owner sheet?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Document daily AP/AR steps, clear backlog items, and lock a close calendar',
      'Days 31–60: Run steady bookkeeping, reconciliations, and statutory compliance reminders',
      'Days 61–90: Deliver reliable monthly MIS feeds directly into vCFO reviews and web dashboards',
    ],
    benchmarkFocus: 'Back-Office & MIS Reliability',
  },
  {
    id: 'it-web-dev',
    label: 'IT Systems & Web Development',
    strapline: 'Company websites, client portals, MIS dashboards, or custom API workflows',
    pillarId: 'delivery',
    moduleId: 'it-web-development',
    synergyNote: 'Combines clean web engineering with PMO milestones and ITGC security hygiene.',
    diagnosticQuestions: [
      'Are you launching or refreshing a website, building a client/vendor portal, or automating manual work?',
      'Which accounting, CRM, or back-office systems need to share live data cleanly?',
      'What launch timeline, hosting setup, and ongoing maintenance plan fit your team?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Confirm UX wireframes, technical architecture, and fixed sprint milestones',
      'Days 31–60: Build responsive web screens, portals, and system integrations with weekly demos',
      'Days 61–90: Launch with QA checks, security hygiene, clean handover docs, and support',
    ],
    benchmarkFocus: 'IT & Web Delivery',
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
    title: 'Cash & Working Capital',
    pillarId: 'capital',
    question: 'How does your team track upcoming cash flow and working capital?',
    options: [
      { score: 1, label: 'Mostly bank-balance checks as bills come due', posture: 'Tight visibility' },
      { score: 2, label: 'Monthly P&L review, without a weekly cash forecast', posture: 'Partial view' },
      { score: 3, label: 'Rolling 13-week cash forecast tied to collections & payables', posture: 'Strong grip' },
    ],
  },
  {
    id: 'control-environment',
    title: 'Controls & Risk (ERM)',
    pillarId: 'resilience',
    question: 'How well do approvals, maker-checker rules, and risk reviews run day to day?',
    options: [
      { score: 1, label: 'Informal sign-offs; issues get fixed after something goes wrong', posture: 'Exposed' },
      { score: 2, label: 'Policies exist on paper, though checks are uneven', posture: 'Needs tightening' },
      { score: 3, label: 'Clear control matrix, named risk owners & SOX/IFC discipline', posture: 'Audit-ready' },
    ],
  },
  {
    id: 'reporting-standards',
    title: 'Back-Office Close, MIS & Compliance',
    pillarId: 'capital',
    question: 'How smooth are daily bookkeeping, MIS close, statutory compliance, IFRS, US GAAP, or ESG?',
    options: [
      { score: 1, label: 'Books lag behind with frequent last-minute adjustments', posture: 'Bottlenecked' },
      { score: 2, label: 'Core filings happen on time, though MIS or multi-standard prep lags', posture: 'Catching up' },
      { score: 3, label: 'Timely monthly MIS close aligned cleanly with IFRS / US GAAP & ESG', posture: 'Board-ready' },
    ],
  },
  {
    id: 'commercial-exposure',
    title: 'Contracts & Collections',
    pillarId: 'capital',
    question: 'How carefully do you review customer terms and chase overdue bills?',
    options: [
      { score: 1, label: 'Sign buyer templates quickly; chase overdue bills ad hoc', posture: 'Cash leakage' },
      { score: 2, label: 'Periodic ageing checks, though contract terms vary widely', posture: 'Mixed discipline' },
      { score: 3, label: 'Pre-sign risk checklist and steady weekly collections cadence', posture: 'Protected' },
    ],
  },
  {
    id: 'board-decision',
    title: 'Decisions & Capital Bets',
    pillarId: 'growth',
    question: 'How clear are leadership sign-offs and investment trade-offs as you grow?',
    options: [
      { score: 1, label: 'Decisions wait on one or two people; roles overlap', posture: 'Slowed down' },
      { score: 2, label: 'Direction is clear, though ROI assumptions are rarely tested', posture: 'Uneven rigour' },
      { score: 3, label: 'Clear decision rights with stage-gated capital reviews', posture: 'Sharp execution' },
    ],
  },
  {
    id: 'pmo-digital',
    title: 'Projects, IT & Web Tools',
    pillarId: 'delivery',
    question: 'How reliably do projects, company web portals, and IT controls support daily work?',
    options: [
      { score: 1, label: 'Deadlines slip and teams still rely on disconnected spreadsheets', posture: 'At risk' },
      { score: 2, label: 'Tools work in silos, though web workflows, vendors, and ITGC lag behind', posture: 'Needs reset' },
      { score: 3, label: 'Clean portals and project baselines backed by tested IT controls', posture: 'On track' },
    ],
  },
];
