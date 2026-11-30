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
assert(server.includes("app.post('/api/cibil-scan', financeRateLimit"), 'financial scanner endpoint is rate limited');
assert(server.includes("app.get('/api/health'"), 'health endpoint exists');
assert(server.includes("app.use('/api',"), 'unknown API routes return JSON 404');
assert(server.includes('RESEND_API_KEY') && server.includes('INQUIRY_TO_EMAIL'), 'inquiry email configuration is checked');
assert(server.includes('persistState'), 'file persistence adapter exists');
assert(server.includes('calculationDisclaimer'), 'financial output labels DSCR as indicative');
assert(server.includes('preferredSlot'), 'inquiry API captures scheduled briefing slot');
assert(server.includes("dynamicAiAvailable: false") && server.includes("provider: 'catalogue-fallback'"), 'chat returns a helpful catalogue fallback instead of failing when AI providers are unavailable');
assert(server.includes('((debtors / 100) / t) * 100'), 'overdue receivables share is calculated as a percentage, with units converted');

// ─── Enterprise Repositioning: 5 Pillars, Homepage Structure & Standardised CTAs ───
assert(app.includes('Governance, risk and financial clarity') && app.includes('ExecutiveBriefingCTA') && app.includes('DiagnosticCTA'), 'homepage uses executive advisory headline and shared CTA components');
assert(app.includes('an integrated extension of your leadership team'), 'homepage frames vCFO, ERM and PMO as an integrated extension of leadership');
assert(app.includes('HOMEPAGE_CASE_SUMMARIES') && app.includes('HOMEPAGE_IMPACT_METRICS'), 'homepage renders structured proof and impact metrics placeholders');
assert(app.includes('StandardsStrip') && framework.includes("'US GAAP'") && framework.includes("'Statutory Compliance'"), 'standards SOX, IFRS, US GAAP, ESG and Statutory Compliance are prominently displayed');
assert(
  framework.includes('Control Environment Strengthening & Operational Resilience') &&
    framework.includes('Strategic Transformation & Capital Allocation Clarity') &&
    framework.includes('Capital Efficiency & Financial Control') &&
    framework.includes('Capital Programme Assurance & Delivery Velocity') &&
    framework.includes('Enterprise IT Governance & Digital Execution'),
  'five outcome-led advisory pillars are defined cleanly'
);
assert(framework.includes('Structured Finance Operations & MIS Support') && framework.includes('Enterprise Web Platforms, Portals & MIS Dashboards'), 'back-office operations and IT/web platform services are integrated cleanly');
assert(framework.includes('[PLACEHOLDER:'), 'proof items use explicit placeholders with zero fabricated statistics');

// ─── Executive Diagnostic & Funnel Consistency ───
assert(genie.includes('Executive Diagnostic') && genie.includes('Tailored Diagnostic Summary'), 'diagnostic produces a Tailored Diagnostic Summary');
assert(genie.includes('Book an Executive Briefing'), 'diagnostic routes directly to Executive Briefing CTA');
assert(!genie.includes('299') && !app.includes('InstantReports') && !services.includes('InstantReports') && !app.includes('Buy report'), 'instant report pricing and purchase funnels are excluded from UI');
assert(!page.includes('{{DIAGNOSTIC_PRICE}}') && !page.includes('Start Paid Diagnostic'), 'legacy paid-diagnostic placeholder copy is removed');
assert(app.includes('/api/inquiries/submit') && app.includes('BRIEFING_TIME_WINDOWS') && app.includes('leadSubmitError'), 'briefing form submits slots cleanly and surfaces API errors');
assert(app.includes("'/diagnostic'") && app.includes("'/insights'") && app.includes('`/services/${resolved}`'), 'new navigation routes resolve cleanly');

// ─── Deployment & Infrastructure Config ───
assert(env.includes('NAVIGALEX_DATA_DIR') && env.includes('RESEND_API_KEY') && env.includes('ADMIN_PASSWORD'), 'environment template documents production config');
assert(ignore.includes('data/'), 'runtime data directory is excluded from Git');
assert(railway.includes('healthcheckPath = "/api/health"'), 'Railway checks API health');
assert(Boolean(pkg.scripts && pkg.scripts.postbuild), 'postbuild asset processing is configured');

const msme = read('server/msme.ts');
assert(server.indexOf("registerMsmeWebhook(app)") < server.indexOf("app.use(express.json"), 'Cashfree webhook is mounted before JSON body parsing');
assert(server.includes("registerMsmeRoutes(app)") && msme.includes("express.raw({type:'application/json'"), 'MSME backend route module remains intact');
