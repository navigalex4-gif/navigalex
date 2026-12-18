const fs = require('node:fs');
const path = require('node:path');
const read = (file) => fs.readFileSync(path.join(process.cwd(), file), 'utf8');
const assert = (condition, message) => {
  if (!condition) {
    console.error('FAIL:', message);
    process.exitCode = 1;
  } else {
    console.log('PASS:', message);
  }
};

const server = read('server.ts');
const page = read('src/pages/LiveAssessmentsPage.tsx');
const app = read('src/App.tsx');
const genie = read('src/components/GenieWorkspace.tsx');
const services = read('src/pages/ServicesPage.tsx');
const framework = read('src/lib/advisoryFramework.ts');
const env = read('.env.example');
const ignore = read('.gitignore');
const railway = read('railway.toml');
const pkg = JSON.parse(read('package.json'));

// ─── Server Security & Safeguards ───
assert(server.includes("app.post('/api/inquiries/submit', inquiryRateLimit"), 'inquiry endpoint is rate limited');
assert(server.includes("app.post('/api/admin/login', loginRateLimit"), 'admin login endpoint is rate limited');
assert(server.includes("const adminAccessRateLimit = rateLimit('admin-access', 120, 60 * 1000)") && server.includes("app.get('/api/admin/visitors', adminAccessRateLimit, authenticateAdmin"), 'protected admin endpoints have a dedicated rate limit');
assert(server.includes('const suppliedVisitorId = typeof visitorId === \'string\' ? visitorId.trim().slice(0, 120) : \'\'') && server.includes('const safeDetails = typeof details === \'string\' ? details.slice(0, 500) : \'\''), 'telemetry input sizes are bounded before storage');
assert(server.includes('if (visitorSessions.size > 5000)') && server.includes('if (adminTokens.size >= 1000)'), 'long-running in-memory telemetry and admin sessions are capped');
assert(server.includes("app.post('/api/bot/chat', botRateLimit"), 'bot endpoint is rate limited in server source');
assert(server.includes("app.post('/api/documents/analyze', documentRateLimit"), 'contract analysis endpoint is rate limited');
assert(server.includes("app.post('/api/assessments/run', assessmentRateLimit"), 'business assessment endpoint is rate limited');
assert(server.includes("app.post(['/api/debt-service-check', '/api/cibil-scan'], financeRateLimit"), 'debt-service check endpoint is rate limited and keeps the legacy alias');
assert(server.includes("app.get('/api/health'"), 'health endpoint exists');
assert(server.includes("app.use('/api',"), 'unknown API routes return JSON 404');
assert(server.includes('RESEND_API_KEY') && server.includes('INQUIRY_TO_EMAIL'), 'inquiry email configuration is checked');
assert(server.includes('persistState'), 'file persistence adapter exists');
assert(server.includes('calculationDisclaimer'), 'financial output labels DSCR as indicative');
assert(server.includes('preferredSlot'), 'inquiry API captures scheduled briefing slot');
assert(server.includes("dynamicAiAvailable: false") && !server.includes("modelUsed: 'navigalex-service-catalogue'"), 'Genie reports provider outages without presenting scripted answers as live replies');
assert(server.includes('((debtors / 100) / t) * 100'), 'overdue receivables share is calculated as a percentage, with units converted');

// ─── Light Theme, Non-AI Copy & Outcome Pillars ───
assert(app.includes('Get paid on time.') && app.includes('Check your 43B(h) exposure') && app.includes('See instant reports'), 'homepage leads with the SME problem and the two tool CTAs');
assert(!app.includes('Three fixed-price reports') && !app.includes('Talk to a founder') && app.includes('What could be silently costing you cash?') && app.includes('Book a free review call'), 'homepage uses curiosity hook instead of fixed-price menu and replaces Talk to a founder copy');
assert(app.includes('spaceship-hero-glow') && app.includes('#1438f5'), 'website uses light Spaceship-inspired cobalt blue palette');
assert(framework.includes('Section 43B(h)') && framework.includes('MSMED Act 2006') && !framework.includes('US GAAP') && !framework.includes('SOX'), 'service catalogue cites Indian payment rules and not SOX or US GAAP');
assert(framework.includes('Paying and Getting Paid on Time') && framework.includes('Bank and Lender Readiness') && framework.includes('Cash and Collections Control') && !framework.includes('Growth Strategy & Boardroom Decisions'), 'three SME pillars are defined cleanly');
assert(framework.includes('Payment Rule Shield') && framework.includes('Dues Recovery Kit') && framework.includes('Bank-Ready Loan File') && framework.includes('Cash & Collections Desk'), 'the four SME service names are present');
assert(!framework.includes('Custom Web Dev') && !framework.includes('Managed Back-Office') && !framework.includes('PMO Baseline'), 'enterprise-only services are removed from the catalogue');
assert(server.includes('Service 1 — Payment Rule Shield') && server.includes('Not offered: statutory audit'), 'bot chat catalogue matches the four SME services and states what is not offered');
assert(!app.includes('Recent mandate:') && !app.includes('Case note:') && !services.includes('Case proof:'), 'unverified case claims are not displayed');

// ─── Financial Genie Executive Scoping Engine ───
assert(genie.includes('Quick Scoping') && genie.includes('Tailored Diagnostic Summary'), 'Financial Genie runs quick scoping and produces a Tailored Diagnostic Summary');
assert(['contract-collections', 'dues-recovery', 'funding-readiness', 'financial-clarity'].every((id) => framework.includes(`id: '${id}'`)) && !framework.includes('risk-assurance') && !framework.includes('it-web-development') && !framework.includes('SYNERGY_PATHWAYS'), 'service catalogue holds only the four SME services');
assert(genie.includes('Book 30-Min Discovery Call'), 'Financial Genie leads directly to a complimentary 30-minute discovery call');
assert(genie.includes("fetch('/api/bot/chat'") && genie.includes('chatBusy') && genie.includes('chatRequestVersion.current += 1'), 'Financial Genie connects safely to live advisory chat API with race-safe resets');
assert(app.includes("import('./components/InstantReports')") && app.includes("import('./components/MSME43BChecker')") && app.includes("pathname.startsWith('/43b-h-check')") && app.includes("pathname.startsWith('/instant-reports')"), 'paid SME tools are reachable at /43b-h-check and /instant-reports');
assert(!app.includes('SYNERGY_PATHWAYS') && !app.includes('US GAAP') && !app.includes('SOX'), 'homepage and info pages no longer lead with SOX, US GAAP or the synergy explorer');

// ─── Services & Advisory-First Lead Magnets ───
assert(services.includes('Mechanisms:') && services.includes('Your matched starting scope'), 'Services page frames outcomes first, subordinates mechanisms and matches starting scope');
assert(framework.includes("'dues-recovery': 'dues-recovery'") && framework.includes("'back-office-ops': 'financial-clarity'"), 'service handoffs and aliases resolve cleanly');
assert(page.includes('3-Min Readiness Benchmark') && page.includes('Readiness Scorecard') && page.includes('Book 30-Min Readiness Briefing'), 'Benchmarks hub leads with blind benchmark readiness assessment');
assert(page.includes('/api/documents/analyze') && page.includes('/api/assessments/run') && page.includes('/api/debt-service-check'), 'all diagnostic tools remain wired to their backend APIs');
assert(!page.includes('{{DIAGNOSTIC_PRICE}}') && !page.includes('Start Paid Diagnostic'), 'legacy paid-diagnostic placeholder copy is removed');
assert(app.includes('/api/inquiries/submit') && app.includes('BRIEFING_TIME_WINDOWS') && app.includes('leadSubmitError'), 'brief scheduling flow submits slots cleanly and surfaces API errors');
assert(app.includes('resolveActiveTabFromLocation()') && app.includes("'/benchmarks'") && app.includes("'/services'"), 'direct route reloads and legacy route handoffs map cleanly');

// ─── Deployment & Infrastructure Config ───
assert(env.includes('NAVIGALEX_DATA_DIR') && env.includes('RESEND_API_KEY') && env.includes('ADMIN_PASSWORD'), 'environment template documents production config');
assert(ignore.includes('data/'), 'runtime data directory is excluded from Git');
assert(railway.includes('healthcheckPath = "/api/health"'), 'Railway checks API health');
assert(Boolean(pkg.scripts && pkg.scripts.postbuild), 'postbuild asset processing is configured');

const msme = read('server/msme.ts');
assert(server.indexOf("registerMsmeWebhook(app)") < server.indexOf("app.use(express.json"), 'Cashfree webhook is mounted before JSON body parsing');
assert(server.includes("registerMsmeRoutes(app)") && msme.includes("express.raw({type:'application/json'"), 'MSME backend route module remains intact');
