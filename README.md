# Accessibility Risk & Compliance Dashboard

## Description

A dashboard that helps developers identify, prioritize, and fix accessibility issues based on WCAG standards. It surfaces compliance scores, ranked remediation work, and trends so teams can reduce accessibility risk before it becomes production debt.

## Key features

- **WCAG compliance scoring** — Overall score plus breakdown for levels **A**, **AA**, and **AAA**
- **Critical issue detection** — Typed issues (contrast, ARIA, keyboard, semantics) with severity and WCAG references
- **Fix Priority Engine** — Ranks work using **severity**, **user impact**, and **business risk** weights
- **Page-level heatmap** — Simulated layout with risk overlays and quick context
- **Accessibility debt tracking** — Trend charts for issue volume and severity-weighted health over time
- **Narrative guidance** — An **At a glance** summary derived from live report data, plus per-section explanations (score, filters, issue list, heatmap, top fixes, debt tracker) including why metrics matter, how to read charts, and practical remediation tips

## Tech stack

| Layer    | Technology        |
|----------|-------------------|
| Frontend | React, Vite, Tailwind CSS |
| Backend  | Node.js, Express  |
| Charts   | Recharts          |

## Project structure

```
.
├── client/          # React (Vite) dashboard
├── server/          # Express API + JSON scan data
└── README.md
```

## Setup instructions

**1. API (Express)**

```bash
cd server
npm install
npm start
```

Runs the API (default: `http://localhost:3001`). Endpoint: `GET /api/accessibility-report`.

**2. Frontend (Vite)**

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`). The dev server proxies `/api` to the backend.

**Production build (client)**

```bash
cd client
npm run build
```

Serve the API separately and proxy `/api` to it, or host client and API behind one reverse proxy.

## Use case

**Developers** use this to triage accessibility findings from scans or CI, focus on high-impact fixes first, and track progress sprint over sprint. **Product and engineering leads** use the compliance breakdown and debt trends to justify roadmap investment and to monitor risk related to regulations, procurement requirements, and inclusive design goals. **Organizations** align remediation with WCAG expectations and reduce exposure to legal and reputational issues while improving usability for people who rely on assistive technologies.

## API overview

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/accessibility-report` | Full JSON report (mock data in `server/data/`) |
| GET | `/api/health` | Health check |

## Priority score

Issues are ranked with:

`priority_score = (severity_weight × 0.5) + (user_impact × 0.3) + (business_risk × 0.2)`

Implementation: `client/src/utils/priorityEngine.js`.

Optional evaluation of ranking behavior (fixtures and metrics):

```bash
cd server
npm run test:priority
```

(`node scripts/eval-priority-engine.mjs` is equivalent.) Output is written to `server/data/priority-engine-eval.json`.

## In-app copy (where it lives)

| Area | Purpose | Main files |
|------|---------|------------|
| Cross-dashboard summary | Interprets score, WCAG levels, backlog, heatmap hotspot, debt trend | `client/src/utils/dashboardSummary.js`, `client/src/components/DashboardSummary.jsx` |
| Section callouts | Short “what this shows / how to use it” text per widget | `client/src/utils/sectionInsights.js`, `client/src/components/SectionInsight.jsx`, `RichText.jsx` |
| Top 5 cards | Why each issue ranks high, scan **Fix** line, extra tactics by issue type | `TopPriorityFixes.jsx` + `explainTopPriorityFix()` in `sectionInsights.js` |
| Debt chart | Why dual series exists, how to read lines, ideas to strengthen the metric | `DebtChart.jsx` + `getDebtTrackerInsights()` in `sectionInsights.js` |

## Future improvements

- **Chrome extension integration** — Capture context from the live tab and send results to the dashboard
- **Real DOM scanning** — Connect to axe-core or similar for actual page analysis instead of mock payloads
- **AI-based fix suggestions** — Suggest patches and copy changes grounded in WCAG techniques and your component library

## License

Add your license here (e.g. MIT) if you publish the repository publicly.
