# Navigalex

Navigalex is a React, TypeScript, and Express platform for cash and compliance help aimed at Indian businesses up to ₹100 Cr turnover. The site leads with three fixed-price tools (MSME 43B(h) payment check, delayed-payment follow-up pack, loan readiness snapshot) and offers founder-led done-with-you support through a scoping call.

## Architecture Overview

- **Homepage & Executive Positioning (`src/App.tsx`)**: Sharp boardroom positioning aligned with SOX, IFC, IFRS, US GAAP, and ESG standards, dual executive CTAs (*Book an Executive Briefing* and *Run Interactive Diagnostic*), four outcome-led advisory pillars with anonymised case proof, an interactive cross-pillar synergy explorer, and a 30-minute briefing scheduler.
- **Financial Genie · Executive Scoping Engine (`src/components/GenieWorkspace.tsx`)**: 3-step guided scoping workflow (Bottleneck Selector → Scope & Regulatory Calibration → Tailored Diagnostic Summary) that unlocks a complimentary 30-minute Practice Lead discovery call and connects to `/api/bot/chat`.
- **Advisory Pillars (`src/pages/ServicesPage.tsx`)**: Outcome-first capability architecture driven by `src/lib/advisoryFramework.ts`, cleanly filtering across the 4 integrated pillars and supporting deep-linked scoping recommendations.
- **Blind Readiness Benchmarks (`src/pages/LiveAssessmentsPage.tsx`)**: Advisory-first lead magnet hub featuring a 6-dimension Blind Benchmark Readiness Scorecard alongside live Capital/DSCR (`/api/debt-service-check` (legacy alias `/api/cibil-scan`)), Contract Exposure (`/api/documents/analyze`), and Enterprise Health (`/api/assessments/run`) diagnostics.
- **Admin Governance Console (`src/components/AdminPanel.tsx`)**: Authenticated workspace for inquiry pipeline management, visitor telemetry, case study curation, and audit logs.

## Local Setup & Validation

**Requirements:** Node.js 22+ and npm.

1. `npm ci`
2. Copy `.env.example` to `.env` and configure any optional provider keys (`GEMINI_API_KEY`, `ANTHROPIC_API_KEY`, `RESEND_API_KEY`, `ADMIN_PASSWORD`, `NAVIGALEX_DATA_DIR`).
3. Run `npm run dev` for local development.
4. Run `npm run ci` to execute static integration checks, TypeScript validation, Vite production build + encoding repair, and runtime API smoke tests.

## Production Deployment

Configured for Railway via `railway.toml` (`npm run build`, `npm start`, health check at `/api/health`).
