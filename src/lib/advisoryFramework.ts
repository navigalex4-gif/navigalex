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
import type { CaseSummaryItem, ImpactMetricItem } from '../components/advisory/ProofSection';

export type PillarId =
  | 'risk-resilience'
  | 'strategy-transformation'
  | 'finance-capital'
  | 'pmo-programme-assurance'
  | 'it-digital-execution';

export type RegulatoryStandardCode = 'SOX' | 'IFRS' | 'US GAAP' | 'ESG' | 'Statutory Compliance';

export interface RegulatoryStandardItem {
  code: RegulatoryStandardCode;
  detail: string;
}

export const REGULATORY_STANDARDS: readonly RegulatoryStandardItem[] = [
  {
    code: 'SOX',
    detail: 'How we apply it: Design risk-control matrices, ITGC evidence and walkthrough prep.',
  },
  {
    code: 'IFRS',
    detail: 'How we apply it: Align management reporting, close packs and revenue discipline.',
  },
  {
    code: 'US GAAP',
    detail: 'How we apply it: Standardise multi-entity schedules and audit-committee packs.',
  },
  {
    code: 'ESG',
    detail: 'How we apply it: Embed board oversight and traceable non-financial risk tracking.',
  },
  {
    code: 'Statutory Compliance',
    detail: 'How we apply it: Establish named ownership and calendars across regulatory duties.',
  },
] as const;

export interface ProblemSolutionRow {
  facing: string;
  deliver: string;
  result: string;
}

export interface HowWeDeliverGroup {
  title: string;
  items: string[];
}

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
  diagnosticAnchor?: string;
}

export interface PillarSynergyLink {
  targetPillarId: PillarId;
  relationship: string;
}

export interface AdvisoryPillar {
  id: PillarId;
  slug: PillarId;
  path: string;
  title: string;
  navLabel: string;
  shortTitle: string;
  badge: string;
  outcomeHeadline: string;
  oneLineDescription: string;
  outcomeSummary: string;
  pathways: ProblemSolutionRow[];
  howWeDeliverIntro: string;
  howWeDeliverGroups: HowWeDeliverGroup[];
  regulatoryCodes: RegulatoryStandardCode[];
  relatedPillars: PillarSynergyLink[];
  synergyNarrative: string;
  caseProof: CaseSummaryItem;
  pillarMetrics: ImpactMetricItem[];
  seoTitle: string;
  seoDescription: string;
  Icon: LucideIcon;
}

export interface SynergyPathway {
  id: string;
  from: string;
  to: string;
  headline: string;
  description: string;
  outcome: string;
  recommendedPillarId: PillarId;
}

export const HOMEPAGE_CASE_SUMMARIES: CaseSummaryItem[] = [
  {
    id: 'case-pmo-transformation',
    pillarSlug: 'pmo-programme-assurance',
    sector: '[PLACEHOLDER: Enterprise Technology / Industrial Group]',
    challenge:
      'A multi-million-dollar digital transformation programme faced schedule drift, fragmented vendor accountability and unclear stage gates.',
    intervention:
      'Restructured project baselines, RAID governance and vendor milestone controls integrated with CFO capital gates.',
    outcome:
      'Restructured project baselines for a multi-million-dollar digital transformation initiative: [PLACEHOLDER: verified schedule recovery and budget variance metric].',
  },
  {
    id: 'case-controls-resilience',
    pillarSlug: 'risk-resilience',
    sector: '[PLACEHOLDER: Multi-Site Manufacturing & Distribution]',
    challenge:
      '[PLACEHOLDER: Recurring audit observations across payment approvals, ITGC access and entity-level controls].',
    intervention:
      'Aligned risk-control matrices, SOX/IFC remediation testing and application control governance across operating units.',
    outcome:
      'Strengthened the enterprise control environment prior to statutory audit review: [PLACEHOLDER: audit observation closure rate and cycle-time impact].',
  },
  {
    id: 'case-capital-vcfo',
    pillarSlug: 'finance-capital',
    sector: '[PLACEHOLDER: Mid-Market Services & Export Enterprise]',
    challenge:
      '[PLACEHOLDER: Constrained working capital visibility, delayed month-end close and lender reporting gaps].',
    intervention:
      'Instituted 13-week cash governance, back-office MIS standardisation and IFRS/US GAAP reporting alignment.',
    outcome:
      'Improved capital efficiency and boardroom reporting cadence: [PLACEHOLDER: working capital release and month-end close reduction metric].',
  },
];

export const HOMEPAGE_IMPACT_METRICS: ImpactMetricItem[] = [
  {
    id: 'metric-engagements',
    label: 'Mandates Assessed',
    value: '[PLACEHOLDER: verified engagement count]',
    note: 'Multi-entity governance, vCFO, PMO and IT mandates scoped.',
  },
  {
    id: 'metric-working-capital',
    label: 'Working Capital Impact',
    value: '[PLACEHOLDER: verified cash/cost optimisation figure]',
    note: 'Capital efficiency identified through cash-flow and collections discipline.',
  },
  {
    id: 'metric-control-closure',
    label: 'Control Remediation',
    value: '[PLACEHOLDER: verified control closure %]',
    note: 'SOX, IFC and ITGC findings closed prior to committee review.',
  },
  {
    id: 'metric-programme-recovery',
    label: 'Programme Assurance',
    value: '[PLACEHOLDER: verified milestone adherence %]',
    note: 'Stage-gated PMO baseline adherence across transformation initiatives.',
  },
];

export const ADVISORY_PILLARS: AdvisoryPillar[] = [
  {
    id: 'risk-resilience',
    slug: 'risk-resilience',
    path: '/services/risk-resilience',
    title: 'Control Environment Strengthening & Operational Resilience',
    navLabel: 'Risk Management',
    shortTitle: 'Risk & Controls',
    badge: 'Pillar 01 · Risk Management',
    outcomeHeadline: 'Strengthen controls and operational resilience across your enterprise',
    oneLineDescription:
      'Mitigate operational, IT and compliance exposures with structured governance assurance.',
    outcomeSummary:
      'Boards and audit committees gain reliable visibility over high-impact operational, financial and IT exposures before audit or regulatory escalation.',
    pathways: [
      {
        facing: 'recurring internal audit findings or informal payment approvals',
        deliver: 'process walkthroughs, clear approval matrices and SOX/IFC control testing readiness',
        result: 'a defensible control environment trusted by audit committees.',
      },
      {
        facing: 'fragmented IT access, application control gaps or unowned data risks',
        deliver: 'structured IT risk, ITGC and data governance remediation plans',
        result: 'reduced cyber-operational disruption and stronger audit sign-off.',
      },
      {
        facing: 'disconnected departmental risk registers without executive ownership',
        deliver: 'an enterprise risk framework tied to capital and programme decisions',
        result: 'faster risk mitigation with clear accountability across leadership.',
      },
    ],
    howWeDeliverIntro:
      'Technical assurance methods are executed discreetly beneath board-level outcomes.',
    howWeDeliverGroups: [
      {
        title: 'Enterprise Risk Management & Internal Audit',
        items: [
          'Enterprise Risk Management (ERM) frameworks & board risk appetite',
          'Risk-based internal audit planning & operational walkthroughs',
          'SOX 404 & IFC risk-control matrix design and testing preparation',
          'Fraud-risk reviews & segregation-of-duties (SoD) remediation',
        ],
      },
      {
        title: 'IT Risk, ITGC & Data Governance',
        items: [
          'IT General Controls (ITGC) covering access, change and operations',
          'ERP & automated application control reviews',
          'Data governance policies, lineage controls & statutory compliance readiness',
          'Third-party vendor risk & ESG governance tracking',
        ],
      },
    ],
    regulatoryCodes: ['SOX', 'ESG', 'Statutory Compliance'],
    relatedPillars: [
      {
        targetPillarId: 'finance-capital',
        relationship: 'Protects working capital and reinforces IFRS/US GAAP reporting integrity.',
      },
      {
        targetPillarId: 'it-digital-execution',
        relationship: 'Aligns application workflows directly with ITGC and data governance standards.',
      },
      {
        targetPillarId: 'pmo-programme-assurance',
        relationship: 'Embeds risk mitigation gates into strategic transformation programmes.',
      },
    ],
    synergyNarrative:
      'Control Environment Strengthening works directly alongside vCFO cash governance and IT Services so compliance protects capital without slowing operational execution.',
    caseProof: {
      id: 'pillar-case-risk',
      pillarSlug: 'risk-resilience',
      sector: '[PLACEHOLDER: Multi-Plant Manufacturing Enterprise]',
      challenge: '[PLACEHOLDER: Material payment control and ITGC access exceptions ahead of statutory audit].',
      intervention: 'Consolidated ERM ownership, SoD remediation and ITGC walkthrough evidence across entities.',
      outcome: 'Closed priority control gaps before committee review: [PLACEHOLDER: verified closure metric].',
    },
    pillarMetrics: [
      {
        id: 'risk-m1',
        label: 'Control Remediation Velocity',
        value: '[PLACEHOLDER: remediation timeline metric]',
        note: 'From walkthrough discovery to tested management remediation.',
      },
      {
        id: 'risk-m2',
        label: 'ITGC & App Control Coverage',
        value: '[PLACEHOLDER: systems scope metric]',
        note: 'Core finance and ERP workflows covered under governance checks.',
      },
    ],
    seoTitle: 'Control Environment Strengthening & Operational Resilience | Navigalex',
    seoDescription:
      'Enterprise risk management, internal audit, ITGC, application controls and data governance advisory aligned with SOX, ESG and statutory compliance.',
    Icon: ShieldCheck,
  },
  {
    id: 'strategy-transformation',
    slug: 'strategy-transformation',
    path: '/services/strategy-transformation',
    title: 'Strategic Transformation & Capital Allocation Clarity',
    navLabel: 'Strategy',
    shortTitle: 'Strategy & M&A',
    badge: 'Pillar 02 · Strategy',
    outcomeHeadline: 'Back M&A and transformation decisions with rigorous capital clarity',
    oneLineDescription:
      'Evaluate strategic options, M&A readiness and board decision rights before committing capital.',
    outcomeSummary:
      'Promoters, CEOs and boards test strategic trade-offs against real unit economics, post-merger integration plans and clear executive ownership.',
    pathways: [
      {
        facing: 'expansion or M&A plans resting on unverified margin assumptions',
        deliver: 'comparative scenario modelling, commercial readiness checks and capital stage gates',
        result: 'disciplined capital allocation with quantified downside protection.',
      },
      {
        facing: 'stalled decision-making across promoter entities or leadership teams',
        deliver: 'formal decision-rights charters and focused board operating cadences',
        result: 'faster governance alignment from boardroom strategy to operations.',
      },
      {
        facing: 'post-acquisition integration drift or margin compression',
        deliver: 'structured 90-day transformation roadmaps tied to cash and PMO milestones',
        result: 'measurable turnaround velocity across newly integrated business units.',
      },
    ],
    howWeDeliverIntro:
      'Structured analytical frameworks supporting board-level strategic judgements.',
    howWeDeliverGroups: [
      {
        title: 'M&A Readiness & Capital Allocation',
        items: [
          'Pre-transaction financial and operational readiness sprints',
          'Three-option strategic sensitivity & unit-economics comparisons',
          'Stage-gated capital release design & board investment memos',
        ],
      },
      {
        title: 'Transformation & Governance Architecture',
        items: [
          'Post-merger integration governance & synergy tracking',
          'Executive decision-rights (RACI) and board charter frameworks',
          'ESG & statutory alignment across corporate restructuring options',
        ],
      },
    ],
    regulatoryCodes: ['IFRS', 'US GAAP', 'ESG', 'Statutory Compliance'],
    relatedPillars: [
      {
        targetPillarId: 'finance-capital',
        relationship: 'Grounds growth and M&A ambitions in 13-week liquidity and lender capacity.',
      },
      {
        targetPillarId: 'pmo-programme-assurance',
        relationship: 'Converts approved board strategy into governed execution milestones.',
      },
      {
        targetPillarId: 'risk-resilience',
        relationship: 'Evaluates downside regulatory, SOX and operational risks ahead of commitments.',
      },
    ],
    synergyNarrative:
      'Strategic Transformation connects boardroom priorities straight into vCFO capital budgets and PMO stage gates so strategic bets turn into measurable delivery.',
    caseProof: {
      id: 'pillar-case-strategy',
      pillarSlug: 'strategy-transformation',
      sector: '[PLACEHOLDER: Diversified Industrial Group]',
      challenge: '[PLACEHOLDER: Competing expansion proposals with inconsistent ROI baselines].',
      intervention: 'Established stage-gated capital allocation models and board decision charters.',
      outcome: 'Aligned capital commitments and executive ownership: [PLACEHOLDER: verified ROI or turnaround metric].',
    },
    pillarMetrics: [
      {
        id: 'strat-m1',
        label: 'Capital Decision Cycle',
        value: '[PLACEHOLDER: decision turnaround metric]',
        note: 'Structured comparison across strategic options before board approval.',
      },
      {
        id: 'strat-m2',
        label: 'Transformation Realisation',
        value: '[PLACEHOLDER: synergy tracking metric]',
        note: 'Post-approval initiatives governed through stage gates.',
      },
    ],
    seoTitle: 'Strategic Transformation & Capital Allocation Clarity | Navigalex',
    seoDescription:
      'M&A readiness, business transformation and board governance advisory aligned with IFRS, US GAAP, ESG and statutory standards.',
    Icon: TrendingUp,
  },
  {
    id: 'finance-capital',
    slug: 'finance-capital',
    path: '/services/finance-capital',
    title: 'Capital Efficiency & Financial Control',
    navLabel: 'Finance',
    shortTitle: 'Finance & Back-Office',
    badge: 'Pillar 03 · Finance',
    outcomeHeadline: 'Improve capital efficiency, cash visibility and financial reporting rigour',
    oneLineDescription:
      'Unite vCFO leadership, statutory compliance, reporting and dependable finance back-office operations.',
    outcomeSummary:
      'CFOs and founders replace delayed spreadsheets with rolling cash discipline, clean IFRS/US GAAP reporting, contract-to-cash rigour and structured finance operations.',
    pathways: [
      {
        facing: 'tight cash visibility or unexplained working-capital leakage',
        deliver: 'rolling 13-week cash governance, cost optimisation and collections prioritisation',
        result: 'predictable liquidity and measurable capital efficiency.',
      },
      {
        facing: 'lender scrutiny, facility renewals or multi-standard IFRS/US GAAP close gaps',
        deliver: 'debt-service readiness packs and reconciled reporting schedules',
        result: 'higher credit confidence and smoother audit-committee reviews.',
      },
      {
        facing: 'overstretched internal finance teams bogged down in daily AP/AR and MIS',
        deliver: 'structured back-office bookkeeping, reconciliations and close calendars',
        result: 'timely monthly MIS without compromising statutory compliance.',
      },
    ],
    howWeDeliverIntro:
      'Fractional senior finance leadership paired with disciplined execution support.',
    howWeDeliverGroups: [
      {
        title: 'vCFO Advisory, Cash & Reporting',
        items: [
          'vCFO leadership & 13-week rolling cash-flow governance',
          'IFRS & US GAAP technical reporting alignment & close calendars',
          'Working-capital release, margin analysis & cost optimisation',
          'Debt-service (DSCR) readiness & credit data-room preparation',
        ],
      },
      {
        title: 'Statutory Compliance & Back-Office Operations',
        items: [
          'Commercial contract compliance & overdue receivables governance',
          'Structured finance back-office desk: AP/AR, bank & vendor reconciliations',
          'Monthly MIS reporting packs & payroll operations coordination',
          'Statutory compliance calendar tracking & audit-prep documentation',
        ],
      },
    ],
    regulatoryCodes: ['IFRS', 'US GAAP', 'SOX', 'Statutory Compliance'],
    relatedPillars: [
      {
        targetPillarId: 'risk-resilience',
        relationship: 'Reinforces payment controls, fraud prevention and statutory compliance discipline.',
      },
      {
        targetPillarId: 'pmo-programme-assurance',
        relationship: 'Ties project funding releases directly to verified programme milestones.',
      },
      {
        targetPillarId: 'it-digital-execution',
        relationship: 'Replaces manual finance reconciliations with governed MIS dashboards and portals.',
      },
    ],
    synergyNarrative:
      'Capital Efficiency & Financial Control feeds live cash constraints and MIS data into ERM limits, strategic planning and PMO capital stage gates.',
    caseProof: {
      id: 'pillar-case-finance',
      pillarSlug: 'finance-capital',
      sector: '[PLACEHOLDER: Mid-Market Export & Services Business]',
      challenge: '[PLACEHOLDER: Fragmented receivables tracking and delayed month-end MIS ahead of facility renewal].',
      intervention: 'Implemented 13-week cash governance, standardised back-office close and lender packs.',
      outcome: 'Improved liquidity visibility and lender readiness: [PLACEHOLDER: verified working-capital or close metric].',
    },
    pillarMetrics: [
      {
        id: 'fin-m1',
        label: 'Close Cycle Standardisation',
        value: '[PLACEHOLDER: close days reduction metric]',
        note: 'Consistent month-end close across back-office and reporting desks.',
      },
      {
        id: 'fin-m2',
        label: 'Receivables Turnaround',
        value: '[PLACEHOLDER: DSO improvement metric]',
        note: 'Structured contract-to-cash governance across key accounts.',
      },
    ],
    seoTitle: 'Capital Efficiency & Financial Control | Navigalex',
    seoDescription:
      'vCFO advisory, 13-week cash governance, IFRS and US GAAP reporting, statutory compliance and structured finance back-office support.',
    Icon: Wallet,
  },
  {
    id: 'pmo-programme-assurance',
    slug: 'pmo-programme-assurance',
    path: '/services/pmo-programme-assurance',
    title: 'Capital Programme Assurance & Delivery Velocity',
    navLabel: 'Project Management',
    shortTitle: 'PMO Governance',
    badge: 'Pillar 04 · Project Management',
    outcomeHeadline: 'Restore turnaround velocity across critical capital and digital programmes',
    oneLineDescription:
      'Reset slipping baselines, govern third-party vendors and protect transformation budgets.',
    outcomeSummary:
      'Sponsors and audit committees obtain independent baseline assurance, clean RAID governance and accountable steering rhythms when strategic initiatives stall.',
    pathways: [
      {
        facing: 'a strategic or ERP programme running behind baseline and over budget',
        deliver: 'independent baseline recovery reviews, critical-path resets and RAID control',
        result: 'restored turnaround velocity and transparent sponsor reporting.',
      },
      {
        facing: 'unclear vendor accountability or unmanaged cross-team dependencies',
        deliver: 'stage-gated milestone sign-offs tied to commercial payment triggers',
        result: 'tighter budget discipline and predictable vendor delivery.',
      },
    ],
    howWeDeliverIntro:
      'Independent programme governance connecting sponsors, finance and technical vendors.',
    howWeDeliverGroups: [
      {
        title: 'PMO Governance & Programme Assurance',
        items: [
          'Independent programme health & baseline variance diagnostics',
          'Critical-path restructuring & capital budget re-baselining',
          'RAID (Risks, Assumptions, Issues, Dependencies) governance',
        ],
      },
      {
        title: 'Steering Cadence & Vendor Control',
        items: [
          'Executive steering committee packs & stage-gate release criteria',
          'Third-party systems-integrator SLA & milestone verification',
          'Benefits-realisation tracking aligned with CFO expectations',
        ],
      },
    ],
    regulatoryCodes: ['SOX', 'ESG', 'Statutory Compliance'],
    relatedPillars: [
      {
        targetPillarId: 'finance-capital',
        relationship: 'Aligns milestone sign-offs with vCFO capital release and budget discipline.',
      },
      {
        targetPillarId: 'it-digital-execution',
        relationship: 'Governs engineering, ERP and web delivery schedules cleanly.',
      },
      {
        targetPillarId: 'risk-resilience',
        relationship: 'Feeds programme delivery exposures directly into enterprise risk registers.',
      },
    ],
    synergyNarrative:
      'PMO Governance bridges strategy and delivery—pairing vCFO funding gates with ERM risk triggers so capital programmes deliver intended value.',
    caseProof: {
      id: 'pillar-case-pmo',
      pillarSlug: 'pmo-programme-assurance',
      sector: '[PLACEHOLDER: Enterprise Transformation Client]',
      challenge: 'Multi-million-dollar digital transformation initiative experienced baseline drift and vendor coordination gaps.',
      intervention: 'Restructured project baselines, RAID escalation triggers and sponsor steering governance.',
      outcome:
        'Restructured project baselines for a multi-million-dollar digital transformation initiative: [PLACEHOLDER: verified schedule and cost variance outcome].',
    },
    pillarMetrics: [
      {
        id: 'pmo-m1',
        label: 'Baseline Restructuring',
        value: '[PLACEHOLDER: milestone recovery metric]',
        note: 'Clear critical-path accountability established across workstreams.',
      },
      {
        id: 'pmo-m2',
        label: 'Budget Variance Control',
        value: '[PLACEHOLDER: budget adherence metric]',
        note: 'Stage-gated spending aligned to verified vendor deliverables.',
      },
    ],
    seoTitle: 'Capital Programme Assurance & Delivery Velocity | Navigalex',
    seoDescription:
      'Enterprise PMO governance, programme assurance, baseline recovery and vendor accountability advisory for leadership teams.',
    Icon: Layers,
  },
  {
    id: 'it-digital-execution',
    slug: 'it-digital-execution',
    path: '/services/it-digital-execution',
    title: 'Enterprise IT Governance & Digital Execution',
    navLabel: 'IT Services',
    shortTitle: 'IT & Digital',
    badge: 'Pillar 05 · IT Services',
    outcomeHeadline: 'Build resilient IT workflows, enterprise web platforms and governed portals',
    oneLineDescription:
      'Eliminate manual friction with governed system architecture, custom web portals and IT delivery.',
    outcomeSummary:
      'Connects practical engineering—corporate web platforms, client portals, MIS dashboards and APIs—with ITGC hygiene so technology reinforces business governance.',
    pathways: [
      {
        facing: 'manual spreadsheet handoffs between finance, operations and client teams',
        deliver: 'workflow architecture mapping and bespoke internal portals or API links',
        result: 'fewer manual errors and traceable data flows across systems.',
      },
      {
        facing: 'outdated web platforms or fragmented customer/vendor onboarding workflows',
        deliver: 'custom web development, responsive client portals and security hygiene',
        result: 'a reliable digital presence governed under clear engineering milestones.',
      },
    ],
    howWeDeliverIntro:
      'Practical IT systems delivery built with governance assurance from architecture to support.',
    howWeDeliverGroups: [
      {
        title: 'Digital Workflows & Systems Architecture',
        items: [
          'End-to-end business workflow simplification & system handoff design',
          'ERP, accounting and CRM API integrations with audit-trail logging',
          'Executive MIS & governance reporting dashboards',
        ],
      },
      {
        title: 'Custom Web Platforms & Managed Support',
        items: [
          'Corporate web engineering, accessible UI and responsive portals',
          'Client & vendor self-service portal design and deployment',
          'Cloud hosting governance, deployment docs & ongoing application maintenance',
        ],
      },
    ],
    regulatoryCodes: ['SOX', 'Statutory Compliance'],
    relatedPillars: [
      {
        targetPillarId: 'risk-resilience',
        relationship: 'Builds ITGC access hygiene, change logging and data governance into systems.',
      },
      {
        targetPillarId: 'pmo-programme-assurance',
        relationship: 'Executes software and portal builds under stage-gated PMO milestones.',
      },
      {
        targetPillarId: 'finance-capital',
        relationship: 'Transforms back-office AP/AR and MIS packs into unified executive dashboards.',
      },
    ],
    synergyNarrative:
      'Enterprise IT Governance unites software delivery with Risk Management ITGC controls and PMO milestone tracking so digital builds never become compliance blind spots.',
    caseProof: {
      id: 'pillar-case-it',
      pillarSlug: 'it-digital-execution',
      sector: '[PLACEHOLDER: B2B Financial & Operational Services Firm]',
      challenge: '[PLACEHOLDER: Manual spreadsheet handoffs across billing and client reporting workflows].',
      intervention: 'Delivered unified web portal and MIS dashboard with role-based ITGC access controls.',
      outcome: 'Consolidated operational workflows under governed systems: [PLACEHOLDER: verified cycle-time metric].',
    },
    pillarMetrics: [
      {
        id: 'it-m1',
        label: 'Workflow Consolidation',
        value: '[PLACEHOLDER: manual touchpoint reduction metric]',
        note: 'Core handoffs digitised with structured role permissions.',
      },
      {
        id: 'it-m2',
        label: 'Delivery Predictability',
        value: '[PLACEHOLDER: sprint milestone metric]',
        note: 'Milestone-governed IT and web releases with full documentation.',
      },
    ],
    seoTitle: 'Enterprise IT Governance & Digital Execution | Navigalex',
    seoDescription:
      'Enterprise IT services, workflow architecture, custom web platforms, client portals and governed application delivery.',
    Icon: Globe,
  },
];

export const PILLAR_BY_ID: Record<PillarId, AdvisoryPillar> = ADVISORY_PILLARS.reduce(
  (acc, pillar) => {
    acc[pillar.id] = pillar;
    return acc;
  },
  {} as Record<PillarId, AdvisoryPillar>
);

export const SYNERGY_PATHWAYS: SynergyPathway[] = [
  {
    id: 'vcfo-erm',
    from: 'vCFO Advisory',
    to: 'ERM',
    headline: 'Cash visibility informs enterprise risk tolerance',
    description:
      'Liquidity forecasting and capital limits feed straight into your risk register and approval matrices—ensuring finance and risk leadership pull together.',
    outcome: 'Stronger working-capital protection and fewer surprises in audit reviews.',
    recommendedPillarId: 'finance-capital',
  },
  {
    id: 'erm-pmo',
    from: 'ERM',
    to: 'PMO Governance',
    headline: 'Control gates keep strategic programmes on course',
    description:
      'Capital tranches and vendor sign-offs align directly with documented risk gates and RAID escalation triggers across digital and operational programmes.',
    outcome: 'Disciplined turnaround velocity without compliance blind spots.',
    recommendedPillarId: 'pmo-programme-assurance',
  },
  {
    id: 'pmo-vcfo',
    from: 'PMO Governance',
    to: 'vCFO Advisory',
    headline: 'Programme baselines protect capital allocation',
    description:
      'Board transformation investments are tracked against live budgets, earned milestones and CFO cash forecasts from inception through handover.',
    outcome: 'Higher capital efficiency and transparent steering for boards.',
    recommendedPillarId: 'pmo-programme-assurance',
  },
];

export const ADVISORY_MODULES: AdvisoryModule[] = [
  {
    id: 'risk-assurance',
    pillarId: 'risk-resilience',
    pillarTitle: PILLAR_BY_ID['risk-resilience'].title,
    title: 'Enterprise Risk & Governance Assurance',
    badge: 'ERM',
    problemHook: 'Operational or vendor exposures feel scattered without clear leadership ownership',
    tagline: 'Align leadership priorities into a ranked risk framework and steady review rhythm.',
    summary:
      'Turns distributed business concerns into an executive risk register with clear owners, exposure scoring and mitigation cadence.',
    outcomes: [
      'Prioritised enterprise risk register ranked by financial and operational exposure',
      'Named executive owners and realistic remediation dates',
      'Alignment with SOX, ESG and statutory compliance obligations',
    ],
    mechanisms: ['ERM workshops', 'Risk scoring & heat maps', 'Mitigation tracking'],
    deliverables: ['Enterprise risk register', 'Governance accountability matrix', 'Committee review pack'],
    regulatoryAlignment: ['SOX', 'ESG', 'Statutory Compliance'],
    crossPillarSynergy: 'Feeds directly into vCFO budgeting and PMO risk tracking.',
    clientInputs: 'Current plans, key vendor lists and brief executive interviews.',
    timeframe: '7–10 working days',
    exclusions: 'Management advisory framework only; not a statutory audit opinion or legal advice.',
    Icon: ShieldCheck,
  },
  {
    id: 'controls-fraud',
    pillarId: 'risk-resilience',
    pillarTitle: PILLAR_BY_ID['risk-resilience'].title,
    title: 'Control Environment & Assurance Readiness',
    badge: 'Controls & Audit',
    problemHook: 'Approvals feel inconsistent or audit findings keep recurring across periods',
    tagline: 'Strengthen approvals, maker-checker discipline and audit-committee readiness.',
    summary:
      'Uses targeted internal audit walkthroughs and SOX/IFC testing discipline to reinforce financial and operational controls.',
    outcomes: [
      'Clear visibility across payment, purchasing and duty-segregation gaps',
      'Practical control fixes ranked by exposure and effort',
      'Maintainable risk-control documentation ahead of external audit',
    ],
    mechanisms: ['Internal audit walkthroughs', 'SOX / IFC gap testing', 'SoD & approval checks'],
    deliverables: ['Process risk-control matrix', 'Remediation tracker', 'Committee walkthrough briefing'],
    regulatoryAlignment: ['SOX', 'Statutory Compliance'],
    crossPillarSynergy: 'Protects capital efficiency and reinforces ERP application controls.',
    clientInputs: 'Process documentation, approval matrices and sample walkthroughs.',
    timeframe: '5–10 working days',
    exclusions: 'Control advisory only; not a statutory audit sign-off or forensic legal investigation.',
    Icon: Workflow,
  },
  {
    id: 'it-risk-itgc',
    pillarId: 'risk-resilience',
    pillarTitle: PILLAR_BY_ID['risk-resilience'].title,
    title: 'IT Risk, ITGC & Data Governance Assurance',
    badge: 'ITGC & Data',
    problemHook: 'System access rules, change logs or data controls lag behind audit scrutiny',
    tagline: 'Close IT General Control gaps and establish clean application and data governance.',
    summary:
      'Reviews user-access provisioning, change management, automated application controls and data lineage across core enterprise systems.',
    outcomes: [
      'Defensible user-access and change-management evidence for SOX/IFC reviews',
      'Clear remediation roadmap for ERP application controls',
      'Structured data ownership and retention governance',
    ],
    mechanisms: ['ITGC testing prep', 'Application control reviews', 'Data governance mapping'],
    deliverables: ['ITGC control gap register', 'Access hygiene checklist', 'Remediation plan'],
    regulatoryAlignment: ['SOX', 'Statutory Compliance'],
    crossPillarSynergy: 'Bridges Risk Management directly with Enterprise IT Execution.',
    clientInputs: 'System landscape overview, user-role policies and process-owner sessions.',
    timeframe: '5–10 working days',
    exclusions: 'IT governance advisory; not external penetration testing or ISO certification.',
    Icon: Layers,
  },
  {
    id: 'growth-governance',
    pillarId: 'strategy-transformation',
    pillarTitle: PILLAR_BY_ID['strategy-transformation'].title,
    title: 'Board Charter & Decision-Rights Architecture',
    badge: 'Governance',
    problemHook: 'Strategic decisions stall across promoter entities and senior management teams',
    tagline: 'Establish clear decision rights, escalation rules and monthly leadership rhythms.',
    summary:
      'Clarifies authority matrices, committee charters and performance scorecards across scaling and multi-entity groups.',
    outcomes: [
      'Clear decision-rights and capital-approval charter',
      'Consistent weekly operational and monthly board review cadence',
      '90-day governance transition plan with named owners',
    ],
    mechanisms: ['Decision-rights mapping', 'Operating cadence design', 'ESG & board reporting'],
    deliverables: ['Decision & escalation map', 'Executive scorecard model', '90-day rollout plan'],
    regulatoryAlignment: ['ESG', 'Statutory Compliance'],
    crossPillarSynergy: 'Clarifies ownership for enterprise risk and capital programmes.',
    clientInputs: 'Organisation structure, recurring bottlenecks and leadership interviews.',
    timeframe: '7–10 working days',
    exclusions: 'Governance advisory only; statutory company-secretarial filings remain outside scope.',
    Icon: Users,
  },
  {
    id: 'strategy-sprint',
    pillarId: 'strategy-transformation',
    pillarTitle: PILLAR_BY_ID['strategy-transformation'].title,
    title: 'M&A Readiness & Deal Governance',
    badge: 'Strategy & M&A',
    problemHook: 'Preparing for an acquisition, joint venture, or strategic capital raise',
    tagline: 'Pressure-test three strategic choices and quantify downside exposure first.',
    summary:
      'Compares expansion and M&A paths side by side with clear commercial assumptions, integration plans and stage gates.',
    outcomes: [
      'Comparable economic evaluation across up to three strategic choices',
      'Identified diligence, regulatory and operational integration risks',
      'Stage-gated 90-day execution blueprint',
    ],
    mechanisms: ['Unit-economics modelling', 'Pre-deal readiness', 'Stage-gated capital design'],
    deliverables: ['Strategic options brief', 'Assumptions & risk log', 'Stage-gate roadmap'],
    regulatoryAlignment: ['IFRS', 'US GAAP', 'ESG'],
    crossPillarSynergy: 'Links deal thesis directly with vCFO funding capacity and PMO delivery.',
    clientInputs: 'Decision mandate, historical baselines and market parameters.',
    timeframe: '7–10 working days',
    exclusions: 'Management decision advisory; not investment banking, valuation sign-off or legal diligence.',
    Icon: ChartNoAxesCombined,
  },
  {
    id: 'turnaround-optimisation',
    pillarId: 'strategy-transformation',
    pillarTitle: PILLAR_BY_ID['strategy-transformation'].title,
    title: 'Operating Turnaround & Margin Optimisation',
    badge: 'Transformation',
    problemHook: 'Margin pressure or post-merger complexity is slowing business performance',
    tagline: 'Pinpoint unit-margin leaks and align cross-functional execution under a single plan.',
    summary:
      'Combines commercial pricing discipline, cost structure review and transformation milestones to restore operating margin.',
    outcomes: [
      'Prioritised margin-recovery levers across lines and entities',
      'Clear accountability across commercial, finance and operations leads',
      'Weekly progress governance tied to P&L impact',
    ],
    mechanisms: ['Margin diagnostics', 'Operating turnaround PMO', 'Cost optimisation gates'],
    deliverables: ['Margin bridge diagnostic', 'Turnaround action plan', 'Governance cadence'],
    regulatoryAlignment: ['IFRS', 'ESG'],
    crossPillarSynergy: 'Pairs Finance cost discipline with PMO milestone control.',
    clientInputs: 'Segment P&Ls, cost structure summaries and leadership priorities.',
    timeframe: '10–14 working days',
    exclusions: 'Advisory transformation mandate; interim C-suite appointments scoped separately.',
    Icon: TrendingUp,
  },
  {
    id: 'financial-clarity',
    pillarId: 'finance-capital',
    pillarTitle: PILLAR_BY_ID['finance-capital'].title,
    title: 'vCFO Advisory & Cash-Flow Governance',
    badge: 'vCFO Advisory',
    problemHook: 'Cash liquidity feels unpredictable or management packs arrive too late to steer',
    tagline: 'Establish 13-week rolling liquidity visibility and disciplined cost optimisation.',
    summary:
      'Gives founders and CFOs weekly cash forecasting, margin drivers and management reporting aligned to IFRS and US GAAP.',
    outcomes: [
      'Rolling 13-week cash model tied to real inflows and commitments',
      'Prioritised cost-optimisation and working-capital levers',
      'Structured 30/60/90-day capital efficiency plan',
    ],
    mechanisms: ['vCFO leadership', '13-week cash modelling', 'Cost optimisation reviews'],
    deliverables: ['13-week cash model', 'Margin & liquidity brief', '90-day action roadmap'],
    regulatoryAlignment: ['IFRS', 'US GAAP', 'Statutory Compliance'],
    crossPillarSynergy: 'Aligns financial limits with ERM risk governance and PMO budgets.',
    clientInputs: 'Management accounts, cash balances and payables/receivables schedules.',
    timeframe: '5–7 working days',
    exclusions: 'Management finance advisory; statutory audit and formal tax filings remain separate.',
    Icon: Wallet,
  },
  {
    id: 'funding-readiness',
    pillarId: 'finance-capital',
    pillarTitle: PILLAR_BY_ID['finance-capital'].title,
    title: 'Financial Reporting & Lender Readiness',
    badge: 'Reporting & Credit',
    problemHook: 'Preparing for facility renewal, growth debt or cross-border IFRS / US GAAP scrutiny',
    tagline: 'Ensure financial narratives, coverage ratios and close schedules hold up cleanly.',
    summary:
      'Reviews debt-service coverage, reconciles inconsistencies across reporting packs and organises lender data rooms.',
    outcomes: [
      'Stress-tested coverage view and lender sensitivity analysis',
      'Technical reporting gaps addressed ahead of credit or audit review',
      'Cohesive financial narrative backing capital requests',
    ],
    mechanisms: ['Debt-service modelling', 'IFRS / US GAAP alignment', 'Credit data-room review'],
    deliverables: ['Lender readiness file', 'Reporting alignment memo', 'Credit committee prep'],
    regulatoryAlignment: ['IFRS', 'US GAAP', 'SOX'],
    crossPillarSynergy: 'Backed by Risk Management controls to strengthen institutional trust.',
    clientInputs: 'Historical financials, debt schedules and facility terms.',
    timeframe: '5–7 working days',
    exclusions: 'Preparation advisory only; not credit rating, loan broking or statutory attestation.',
    Icon: Landmark,
  },
  {
    id: 'contract-collections',
    pillarId: 'finance-capital',
    pillarTitle: PILLAR_BY_ID['finance-capital'].title,
    title: 'Commercial Terms & Receivables Resilience',
    badge: 'Contract-to-Cash',
    problemHook: 'Extended credit cycles or one-sided buyer clauses lock up receivables',
    tagline: 'Identify payment friction in customer terms and instil collection discipline.',
    summary:
      'Reviews key commercial contracts for adverse payment/liability exposure and sequences overdue recovery steps.',
    outcomes: [
      'Clear register of adverse payment, acceptance and liability clauses',
      'Prioritised collections follow-up cadence across ageing buckets',
      'Practical redline inputs prepared for your legal counsel',
    ],
    mechanisms: ['Commercial clause review', 'Receivables ageing governance', 'Collections cadence'],
    deliverables: ['Commercial term checklist', 'Collections priority plan', 'Review walkthrough'],
    regulatoryAlignment: ['Statutory Compliance', 'IFRS'],
    crossPillarSynergy: 'Stabilises cash inflow timing for vCFO treasury forecasts.',
    clientInputs: 'Sample commercial agreements and anonymised ageing summaries.',
    timeframe: '5–7 working days',
    exclusions: 'Commercial review only; not legal representation or recovery agency work.',
    Icon: FileText,
  },
  {
    id: 'back-office-ops',
    pillarId: 'finance-capital',
    pillarTitle: PILLAR_BY_ID['finance-capital'].title,
    title: 'Structured Finance Operations & MIS Support',
    badge: 'Back-Office Ops',
    problemHook: 'Daily bookkeeping, reconciliations and month-end MIS consume senior capacity',
    tagline: 'Run dependable AP/AR, bank reconciliations, close checklists and statutory calendars.',
    summary:
      'Dedicated remote back-office operations keeping daily ledgers, vendor reconciliations, payroll coordination and MIS reporting on schedule.',
    outcomes: [
      'Disciplined month-end close backed by reconciled ledger accounts',
      'Consistent executive MIS and cash-ageing reporting packs',
      'Trackable ownership across recurring statutory compliance deadlines',
    ],
    mechanisms: ['AP/AR & bank reconciliations', 'Monthly MIS close desk', 'Compliance calendar ops'],
    deliverables: ['Operating close calendar', 'Monthly MIS & ageing pack', 'Compliance tracker'],
    regulatoryAlignment: ['Statutory Compliance', 'IFRS', 'US GAAP'],
    crossPillarSynergy: 'Supplies clean underlying numbers to vCFO plans and web MIS dashboards.',
    clientInputs: 'Read-only system setup, approval workflows and recurring compliance dates.',
    timeframe: 'Ongoing desk or 2-week transition',
    exclusions: 'Operational back-office support; statutory audit and formal tax filings remain external.',
    Icon: Briefcase,
  },
  {
    id: 'project-delivery',
    pillarId: 'pmo-programme-assurance',
    pillarTitle: PILLAR_BY_ID['pmo-programme-assurance'].title,
    title: 'Programme Baseline Reset & Turnaround Assurance',
    badge: 'PMO Reset',
    problemHook: 'A flagship ERP or strategic transformation initiative is slipping behind schedule',
    tagline: 'Rebuild honest baselines, resolve critical blockers and tighten vendor governance.',
    summary:
      'Delivers sponsors an objective baseline health check, restructured schedules, RAID logs and clear escalation gates.',
    outcomes: [
      'Objective assessment of schedule variance, critical path and spend',
      'Clean RAID register with executive owners and trigger dates',
      'Practical recovery plan and vendor governance rhythm',
    ],
    mechanisms: ['Baseline recovery review', 'RAID & dependency control', 'Sponsor steering setup'],
    deliverables: ['Baseline recovery brief', 'Prioritised RAID log', 'Steering charter'],
    regulatoryAlignment: ['SOX', 'Statutory Compliance'],
    crossPillarSynergy: 'Connects capital budgets with Enterprise IT Execution.',
    clientInputs: 'Current project schedule, budget summary and vendor milestones.',
    timeframe: '5–7 working days',
    exclusions: 'PMO assurance advisory; full-time delivery staffing scoped separately.',
    Icon: Workflow,
  },
  {
    id: 'pmo-steering',
    pillarId: 'pmo-programme-assurance',
    pillarTitle: PILLAR_BY_ID['pmo-programme-assurance'].title,
    title: 'Enterprise PMO Design & Steering Rhythm',
    badge: 'PMO Governance',
    problemHook: 'Multiple cross-functional initiatives compete for capital without common reporting',
    tagline: 'Standardise portfolio intake, stage gates and board-level programme visibility.',
    summary:
      'Establishes light, rigorous PMO standards tying project approvals to strategic priorities and finance budgets.',
    outcomes: [
      'Uniform stage-gate criteria from business case through go-live',
      'Consistent portfolio status pack for executive committees',
      'Reduced duplication across parallel workstreams',
    ],
    mechanisms: ['Portfolio governance design', 'Stage-gate templates', 'Benefit-tracking setup'],
    deliverables: ['PMO governance playbook', 'Executive portfolio dashboard', 'Steering calendar'],
    regulatoryAlignment: ['ESG', 'Statutory Compliance'],
    crossPillarSynergy: 'Turns Strategy mandates into trackable PMO execution.',
    clientInputs: 'Active initiative inventory and executive reporting requirements.',
    timeframe: '7–10 working days',
    exclusions: 'Governance framework design; third-party software licences procured by client.',
    Icon: Layers,
  },
  {
    id: 'vendor-stage-gates',
    pillarId: 'pmo-programme-assurance',
    pillarTitle: PILLAR_BY_ID['pmo-programme-assurance'].title,
    title: 'Vendor Accountability & Stage-Gate Governance',
    badge: 'Vendor Control',
    problemHook: 'External implementation partners miss deliverables while change requests climb',
    tagline: 'Link commercial sign-offs directly to verified deliverable acceptance criteria.',
    summary:
      'Reviews vendor SOW structures, acceptance gates and SLA governance to protect capital budgets.',
    outcomes: [
      'Measurable acceptance criteria before milestone releases',
      'Controlled change-request evaluation aligned with budget authority',
      'Regular vendor performance reviews against contracted SLAs',
    ],
    mechanisms: ['SOW & milestone alignment', 'Change-control boards', 'SLA governance'],
    deliverables: ['Vendor control matrix', 'Change-request protocol', 'Scorecard pack'],
    regulatoryAlignment: ['SOX', 'Statutory Compliance'],
    crossPillarSynergy: 'Coordinates Finance contract control with IT system launches.',
    clientInputs: 'Vendor SOW summaries, open change logs and sponsor criteria.',
    timeframe: '5–7 working days',
    exclusions: 'Programme commercial governance; formal contract litigation stays with legal counsel.',
    Icon: ShieldCheck,
  },
  {
    id: 'digital-workflow-review',
    pillarId: 'it-digital-execution',
    pillarTitle: PILLAR_BY_ID['it-digital-execution'].title,
    title: 'Digital Workflow Optimisation & Systems Architecture',
    badge: 'Systems Design',
    problemHook: 'Teams rely on manual reconciliations because core enterprise tools do not connect',
    tagline: 'Eliminate duplicate data entry and design clean, auditable system workflows.',
    summary:
      'Maps high-friction workflows across finance and operations, defining pragmatic integrations before committing new licence spend.',
    outcomes: [
      'Clear end-to-end map of workflow friction and system bottlenecks',
      'Ordered architecture plan covering APIs, roles and process rules',
      'Audit-ready alignment with ITGC and access hygiene',
    ],
    mechanisms: ['Workflow mapping', 'Systems integration planning', 'SaaS & ERP governance'],
    deliverables: ['Architecture & friction map', 'Integration blueprint', 'Implementation plan'],
    regulatoryAlignment: ['SOX', 'Statutory Compliance'],
    crossPillarSynergy: 'Links Back-Office Operations directly into clean engineering specifications.',
    clientInputs: 'Process overview, sample outputs and workflow owner sessions.',
    timeframe: '5–7 working days',
    exclusions: 'Architecture and workflow design; bespoke web builds scoped under sibling module.',
    Icon: Workflow,
  },
  {
    id: 'it-web-development',
    pillarId: 'it-digital-execution',
    pillarTitle: PILLAR_BY_ID['it-digital-execution'].title,
    title: 'Enterprise Web Platforms, Portals & MIS Dashboards',
    badge: 'Web & Portals',
    problemHook: 'You need a robust corporate website, client portal or live MIS dashboard',
    tagline: 'Engineer responsive web platforms, self-service portals and executive dashboards cleanly.',
    summary:
      'Full-stack web and portal engineering delivered under PMO milestones and ITGC access hygiene, including ongoing maintenance.',
    outcomes: [
      'Accessible corporate website or web application fitted to enterprise buyers',
      'Bespoke client/vendor portals and live MIS executive views',
      'Maintainable codebase with clean security hygiene and handover documentation',
    ],
    mechanisms: ['Full-stack web engineering', 'Client & vendor portals', 'MIS dashboard builds'],
    deliverables: ['Responsive UI & application', 'Role-based portal workflows', 'Runbook & support'],
    regulatoryAlignment: ['SOX', 'Statutory Compliance'],
    crossPillarSynergy: 'Digitises Back-Office MIS and PMO status tracking into live software.',
    clientInputs: 'Objectives, user journeys, brand guidelines and target integrations.',
    timeframe: 'Milestone-based delivery',
    exclusions: 'Engineered to written milestone SOWs; external SOC 2 certification remains separate.',
    Icon: Globe,
  },
  {
    id: 'cloud-api-governance',
    pillarId: 'it-digital-execution',
    pillarTitle: PILLAR_BY_ID['it-digital-execution'].title,
    title: 'Cloud Hygiene, API Integration & Application Support',
    badge: 'Cloud & API',
    problemHook: 'Integrations break silently or production applications lack structured support',
    tagline: 'Stabilise system APIs, cloud configurations and application lifecycle controls.',
    summary:
      'Establishes disciplined CI/CD hygiene, environment separation, structured monitoring and SLA-backed application maintenance.',
    outcomes: [
      'Reliable API data exchange across ERP, accounting and CRM layers',
      'Documented environment controls supporting ITGC audits',
      'Predictable ongoing support and incident escalation',
    ],
    mechanisms: ['API integration engineering', 'Cloud configuration hygiene', 'Managed maintenance'],
    deliverables: ['Integration connectors', 'Environment & ITGC checklist', 'Support schedule'],
    regulatoryAlignment: ['SOX', 'Statutory Compliance'],
    crossPillarSynergy: 'Supports Risk Management ITGC standards and ongoing Finance continuity.',
    clientInputs: 'System documentation, API specifications and support windows.',
    timeframe: '2–4 weeks or ongoing support',
    exclusions: 'Application governance and support; dedicated third-party pen-testing separate.',
    Icon: Layers,
  },
];

export const PILLAR_ROUTE_HANDOFFS: Record<string, PillarId> = {
  'risk-resilience': 'risk-resilience',
  'strategy-transformation': 'strategy-transformation',
  'finance-capital': 'finance-capital',
  'pmo-programme-assurance': 'pmo-programme-assurance',
  'it-digital-execution': 'it-digital-execution',
  resilience: 'risk-resilience',
  growth: 'strategy-transformation',
  capital: 'finance-capital',
  delivery: 'it-digital-execution',
  pmo: 'pmo-programme-assurance',
  strategy: 'strategy-transformation',
  finance: 'finance-capital',
  risk: 'risk-resilience',
  it: 'it-digital-execution',
};

export const SERVICE_TO_PILLAR_HANDOFF: Record<string, PillarId> = {
  'risk-assurance': 'risk-resilience',
  'controls-snapshot': 'risk-resilience',
  'controls-fraud': 'risk-resilience',
  'internal-audit': 'risk-resilience',
  regtech: 'risk-resilience',
  'compliance-calendar': 'risk-resilience',
  fraudsignal: 'risk-resilience',
  'it-risk-itgc': 'risk-resilience',
  'board-box': 'strategy-transformation',
  'do-key-person-gap': 'strategy-transformation',
  'growth-governance': 'strategy-transformation',
  'strategy-sprint': 'strategy-transformation',
  'strategy-growth-sprint': 'strategy-transformation',
  'turnaround-optimisation': 'strategy-transformation',
  'financial-clarity': 'finance-capital',
  lenderready: 'finance-capital',
  'loan-eligibility': 'finance-capital',
  'business-health': 'finance-capital',
  'controlcfo-sprint': 'finance-capital',
  'funding-readiness': 'finance-capital',
  'contract-collections': 'finance-capital',
  'contract-to-cash': 'finance-capital',
  'contract-43b-h': 'finance-capital',
  tradeshield: 'finance-capital',
  'back-office-ops': 'finance-capital',
  'back-office': 'finance-capital',
  'finance-ops': 'finance-capital',
  'mis-bookkeeping': 'finance-capital',
  'project-delivery': 'pmo-programme-assurance',
  'project-delivery-review': 'pmo-programme-assurance',
  'pmo-steering': 'pmo-programme-assurance',
  'vendor-stage-gates': 'pmo-programme-assurance',
  'digital-workflow-review': 'it-digital-execution',
  'it-web-development': 'it-digital-execution',
  'web-development': 'it-digital-execution',
  'web-dev': 'it-digital-execution',
  'it-services': 'it-digital-execution',
  'cloud-api-governance': 'it-digital-execution',
};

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
    label: 'Cash Flow & Capital Efficiency',
    strapline: 'Tight liquidity visibility, margin leakage or needing 13-week cash discipline',
    pillarId: 'finance-capital',
    moduleId: 'financial-clarity',
    synergyNote: 'Paired with ERM & approval controls so savings endure.',
    diagnosticQuestions: [
      'Where is working capital constrained—collections cycle, inventory or fixed overheads?',
      'Do leadership reviews track a verified 13-week rolling cash forecast?',
      'Are management accounts aligned cleanly with IFRS or US GAAP expectations?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Institute rolling 13-week cash visibility and address priority leaks',
      'Days 31–60: Track working-capital release and line margins weekly',
      'Days 61–90: Tie vCFO cash governance directly to board risk limits',
    ],
    benchmarkFocus: 'Capital Efficiency',
  },
  {
    id: 'contract-receivables',
    label: 'Contract Compliance & Receivables',
    strapline: 'Extended receivables ageing, adverse buyer clauses or delayed milestone billing',
    pillarId: 'finance-capital',
    moduleId: 'contract-collections',
    synergyNote: 'Aligns commercial terms directly with vCFO liquidity planning.',
    diagnosticQuestions: [
      'Which customer agreements carry uncapped liability or ambiguous acceptance triggers?',
      'How much overdue cash stems from billing friction versus commercial disputes?',
      'Are statutory compliance records and follow-up logs maintained systematically?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Screen principal contracts and prioritise overdue accounts by impact',
      'Days 31–60: Standardise commercial payment clauses and acceptance gates',
      'Days 61–90: Embed receivables days (DSO) inside monthly executive governance',
    ],
    benchmarkFocus: 'Contract Compliance',
  },
  {
    id: 'controls-erm',
    label: 'Risk, Internal Audit & Control Environment',
    strapline: 'Control exceptions, SOX / IFC audit prep, SoD gaps or unowned enterprise risks',
    pillarId: 'risk-resilience',
    moduleId: 'controls-fraud',
    synergyNote: 'Coordinates risk mitigation with finance approvals and ITGC hygiene.',
    diagnosticQuestions: [
      'Do procurement, vendor onboarding and disbursements enforce maker-checker segregation?',
      'Would control evidence satisfy external audit testing under SOX, IFC or ESG?',
      'Does each enterprise risk carry a named senior owner and review date?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Conduct critical process walkthroughs and rank control gaps',
      'Days 31–60: Tighten authority matrices, SOX/IFC evidence and ITGC alignment',
      'Days 61–90: Validate remediated controls and brief the audit committee',
    ],
    benchmarkFocus: 'Operational Resilience',
  },
  {
    id: 'strategy-board',
    label: 'M&A Readiness & Strategic Transformation',
    strapline: 'Evaluating expansion bets, transaction readiness or leadership decision rights',
    pillarId: 'strategy-transformation',
    moduleId: 'strategy-sprint',
    synergyNote: 'Grounds strategic investments in verified vCFO capacity and PMO stage gates.',
    diagnosticQuestions: [
      'Which expansion or M&A hypotheses still rest on untested unit economics?',
      'Are board and executive decision rights unambiguously documented?',
      'Do capital allocation proposals incorporate ESG and statutory compliance early?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Frame the mandate, evaluate options and clarify decision authority',
      'Days 31–60: Stress-test economics and design stage-gated funding triggers',
      'Days 61–90: Establish steady board cadence around transformation milestones',
    ],
    benchmarkFocus: 'Strategic Transformation',
  },
  {
    id: 'pmo-digital',
    label: 'Project Delivery & Programme Assurance',
    strapline: 'Slipping transformation baselines, vendor drift or unclear steering accountability',
    pillarId: 'pmo-programme-assurance',
    moduleId: 'project-delivery',
    synergyNote: 'Connects PMO baseline recovery with CFO budget gates and ERM risk logs.',
    diagnosticQuestions: [
      'Where have programme milestones, budgets or vendor deliverables drifted?',
      'Do sponsor packs surface critical dependencies early enough to intervene?',
      'Are vendor fee releases tied to verified deliverable acceptance?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Restructure programme baselines and establish a live RAID register',
      'Days 31–60: Enforce vendor SLA gates and formal change-control thresholds',
      'Days 61–90: Hand over a steady executive steering rhythm',
    ],
    benchmarkFocus: 'Programme Assurance',
  },
  {
    id: 'it-control-web',
    label: 'IT Environment, Controls & Web Systems',
    strapline: 'Disconnected workflows, ITGC gaps, portal engineering or system integration needs',
    pillarId: 'it-digital-execution',
    moduleId: 'digital-workflow-review',
    synergyNote: 'Pairs systems architecture and web engineering with ITGC and PMO controls.',
    diagnosticQuestions: [
      'Where do disconnected tools create manual spreadsheet workarounds?',
      'Are application access controls (ITGC) and change logs consistently enforced?',
      'Do leadership teams require governed client portals, web platforms or MIS views?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Map core workflows, audit ITGC basics and lock system specifications',
      'Days 31–60: Deliver portal/API milestones or access remediations in weekly reviews',
      'Days 61–90: Complete QA validation, documentation handover and ongoing support',
    ],
    benchmarkFocus: 'IT & Control Environment',
  },
  {
    id: 'back-office-ops',
    label: 'Finance Operations, Back-Office & MIS',
    strapline: 'High daily bookkeeping, AP/AR, reconciliation or month-end MIS workload',
    pillarId: 'finance-capital',
    moduleId: 'back-office-ops',
    synergyNote: 'Connects reliable finance operations straight to vCFO decisions and MIS tools.',
    diagnosticQuestions: [
      'Which recurring finance tasks pull executive bandwidth from strategic priorities?',
      'Do monthly books, reconciliations and MIS close on a predictable calendar?',
      'Are statutory compliance deadlines tracked across one shared accountability sheet?',
    ],
    roadmap30_60_90: [
      'Days 1–30: Standardise AP/AR workflows, clear reconciliations and lock close dates',
      'Days 31–60: Operate steady bookkeeping and statutory calendar governance',
      'Days 61–90: Feed verified MIS packs directly into executive dashboards and vCFO reviews',
    ],
    benchmarkFocus: 'Finance Operations',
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
    title: 'Capital & Liquidity Governance',
    pillarId: 'finance-capital',
    question: 'How does leadership monitor upcoming cash flow and working capital?',
    options: [
      { score: 1, label: 'Primarily bank-balance checks as commitments arise', posture: 'Tight visibility' },
      { score: 2, label: 'Monthly P&L review, without a rolling weekly forecast', posture: 'Partial view' },
      { score: 3, label: 'Rolling 13-week cash governance tied to receivables and payables', posture: 'Strong grip' },
    ],
  },
  {
    id: 'control-environment',
    title: 'Control Environment & ERM',
    pillarId: 'risk-resilience',
    question: 'How reliably do approvals, maker-checker rules and risk reviews operate?',
    options: [
      { score: 1, label: 'Informal sign-offs; exceptions addressed reactively', posture: 'Exposed' },
      { score: 2, label: 'Written policies exist, though enforcement varies by entity', posture: 'Needs tightening' },
      { score: 3, label: 'Formal control matrix, named risk owners and SOX/IFC discipline', posture: 'Audit-ready' },
    ],
  },
  {
    id: 'reporting-standards',
    title: 'Reporting, MIS & Statutory Compliance',
    pillarId: 'finance-capital',
    question: 'How predictable is your close across statutory compliance, IFRS, US GAAP or ESG?',
    options: [
      { score: 1, label: 'Period-end close delays with frequent post-close adjustments', posture: 'Bottlenecked' },
      { score: 2, label: 'Core filings on schedule, though MIS or multi-standard prep lags', posture: 'Developing' },
      { score: 3, label: 'Timely monthly MIS close aligned cleanly to IFRS / US GAAP & ESG', posture: 'Board-ready' },
    ],
  },
  {
    id: 'board-decision',
    title: 'Strategy & Capital Allocation',
    pillarId: 'strategy-transformation',
    question: 'How disciplined are M&A, growth investment and leadership sign-offs?',
    options: [
      { score: 1, label: 'Decisions bottleneck on individuals; roles overlap', posture: 'Slowed' },
      { score: 2, label: 'Direction set, though downside assumptions are rarely tested', posture: 'Uneven rigour' },
      { score: 3, label: 'Clear decision charters with stage-gated capital allocation', posture: 'Disciplined' },
    ],
  },
  {
    id: 'pmo-assurance',
    title: 'Programme Delivery & PMO',
    pillarId: 'pmo-programme-assurance',
    question: 'How dependably do capital and transformation programmes hold baseline?',
    options: [
      { score: 1, label: 'Timelines slip and vendor accountability remains ambiguous', posture: 'At risk' },
      { score: 2, label: 'Status tracked manually, though RAID triggers lack enforcement', posture: 'Needs reset' },
      { score: 3, label: 'Honest baseline control, RAID governance and stage-gated sign-offs', posture: 'On course' },
    ],
  },
  {
    id: 'it-controls',
    title: 'IT Governance, Workflows & Platforms',
    pillarId: 'it-digital-execution',
    question: 'How well do IT systems, web portals and ITGC support business workflows?',
    options: [
      { score: 1, label: 'Teams bridge disconnected systems using manual spreadsheets', posture: 'Fragmented' },
      { score: 2, label: 'Core software operates, though integrations and ITGC lag', posture: 'Silod' },
      { score: 3, label: 'Integrated platforms and workflows backed by tested IT controls', posture: 'Resilient' },
    ],
  },
];
