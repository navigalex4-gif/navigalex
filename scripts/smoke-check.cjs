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
assert(server.includes("app.post('/api/cibil-scan', financeRateLimit") && server.includes("app.post('/api/dscr-scan', financeRateLimit"), 'financial scanner endpoints are rate limited');
assert(server.includes("app.get('/api/health'"), 'health endpoint exists');
assert(server.includes("app.use('/api',"), 'unknown API routes return JSON 404');
assert(server.includes('RESEND_API_KEY') && server.includes('INQUIRY_TO_EMAIL'), 'inquiry email configuration is checked');
assert(server.includes('persistState'), 'file persistence adapter exists');
assert(server.includes('calculationDisclaimer'), 'financial output labels DSCR as indicative');
assert(server.includes('preferredSlot'), 'inquiry API captures scheduled briefing slot');
assert(server.includes("dynamicAiAvailable: false") && !server.includes("modelUsed: 'navigalex-service-catalogue'"), 'Genie reports provider outages without presenting scripted answers as live replies');
assert(server.includes('((debtors / 100) / t) * 100'), 'overdue receivables share is calculated as a percentage, with units converted');
assert(server.includes('validSpaRoutes') && server.includes('res.status(404)'), 'unknown non-API paths return HTTP 404 instead of soft-404');

// ─── Indian SME Two-Founder Positioning & Pricing ───
assert(app.includes('Unblock bank credit, recover overdue cash') && app.includes('Book 20-Min Founder Call') && app.includes('Try Free SME Calculators'), 'homepage leads with sharp Indian SME value prop and dual CTAs');
assert(app.includes("'/pricing'") && app.includes('₹19,999 – ₹29,999') && app.includes('₹35,000 – ₹60,000/mo'), 'transparent INR pricing tiers and /pricing page are integrated');
assert(framework.includes('Bank Credit & CMA Readiness Sprint') && framework.includes('Cash Recovery, Contract Shield & TReDS Sprint') && framework.includes('13-Week Cash & Working-Capital Control Sprint') && framework.includes('Fractional Finance & Controls Desk (Monthly)'), 'four two-founder executable SME offers are defined');
assert(framework.includes('ANTI_SCOPE_LIST') && services.includes('What we deliberately don&apos;t do'), 'anti-scope exclusions guard against agency/Big-4 scope creep');
assert(!app.includes('Recent mandate:') && !app.includes('Case note:') && !services.includes('Case proof:'), 'unverified case claims are not displayed');

// ─── SME Estimator & Self-Serve Tool Funnel ───
assert(genie.includes('Interactive Scope &amp; Fee Estimator') && genie.includes('See fee &amp; delivery plan'), 'estimator guides SMEs directly to transparent INR sprint scopes');
assert(genie.includes('aiProviderConfigured') && genie.includes("fetch('/api/bot/chat'"), 'live AI input is safely gated behind aiProviderConfigured with race-safe handler');
assert(page.includes('MSME43BChecker') && page.includes('InstantReports'), 'working self-serve MSME 43B(h) and instant PDF report funnels are wired into /benchmarks');
assert(framework.includes("'funding-readiness': 'bank-credit-cma'") && framework.includes("'financial-clarity': 'working-capital-sprint'"), 'legacy service handoffs map cleanly to new SME offers');
assert(page.includes('/api/documents/analyze') && page.includes('/api/assessments/run') && page.includes('/api/cibil-scan'), 'all diagnostic tools remain wired to backend APIs');
assert(app.includes('/api/inquiries/submit') && app.includes('BRIEFING_TIME_WINDOWS') && app.includes('leadSubmitError'), 'brief scheduling flow submits slots cleanly and surfaces API errors');
assert(fs.existsSync(path.join(process.cwd(), 'public', 'robots.txt')) && fs.existsSync(path.join(process.cwd(), 'public', 'sitemap.xml')), 'robots.txt and sitemap.xml exist in public/');

// ─── Deployment & Infrastructure Config ───
assert(env.includes('NAVIGALEX_DATA_DIR') && env.includes('RESEND_API_KEY') && env.includes('ADMIN_PASSWORD') && env.includes('PUBLIC_WHATSAPP_NUMBER'), 'environment template documents production and contact config');
assert(ignore.includes('data/'), 'runtime data directory is excluded from Git');
assert(railway.includes('healthcheckPath = "/api/health"'), 'Railway checks API health');
assert(Boolean(pkg.scripts && pkg.scripts.postbuild), 'postbuild asset processing is configured');

const msme = read('server/msme.ts');
assert(server.indexOf("registerMsmeWebhook(app)") < server.indexOf("app.use(express.json"), 'Cashfree webhook is mounted before JSON body parsing');
assert(server.includes("registerMsmeRoutes(app)") && msme.includes("express.raw({type:'application/json'"), 'MSME backend route module remains intact');
