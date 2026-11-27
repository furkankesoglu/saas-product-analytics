# SaaS Product Analytics

Independent AI-assisted portfolio prototype for subscription product analytics. Explore recurring revenue, acquisition, retention and unit economics using deterministic synthetic customer histories across 12 reporting months and three acquisition plans. No real customer data or external service.

## Run
Open `index.html` with `model.js` in the same directory. No dependencies or API keys. For GitHub Pages, publish `main` / root. Run `node test.js` (Node.js 18+) for the test suite.

## Business questions
- Is revenue growth driven by acquisition or existing customer expansion?
- Where do prospective customers drop out of the acquisition funnel?
- Which acquisition cohorts retain paid subscribers over time?
- How do acquisition cost and modeled lifetime value vary by plan?

## Metrics and definitions
- MRR: closing monthly recurring subscription charges. ARR = 12 × MRR, not recognized annual revenue.
- MRR bridge: opening + new + expansion − contraction − churn = closing. No reactivations are modeled.
- Logo churn: lost paid customers / opening paid customers. Net revenue retention (NRR): (opening MRR + expansion − contraction − churn) / opening MRR.
- ARPA: closing MRR / closing active paid accounts. CAC: synthetic acquisition spend / newly acquired paid customers.
- Modeled LTV: ARPA × assumed 80% gross margin / monthly logo churn. LTV/CAC divides this estimate by CAC. Undefined denominators are shown as dashes, not zero.
- Funnel: visitors → signups → activated → paid within the same generated month. This is a simplified aggregate funnel, not a session-level attribution model.
- Cohort retention: active paid accounts at month age / original paid accounts in that acquisition cohort. Future months are blank.
- Plan segments are fixed at acquisition; expansion and contraction change monthly charges within the same acquisition segment.

## Architecture
`model.js` creates reproducible subscriber histories and aggregates them. `index.html` renders the filterable dashboard, revenue chart, bridge, funnel, cohort heatmap and CSV export. `test.js` checks 48 month/plan selections, five edge checks and 12 segment reconciliation checks, including MRR and customer identities, funnel ordering and monotonic cohort retention.

## Suggested analysis
Compare January and December to understand growth. Compare Starter and Business segments for churn and CAC. Inspect the revenue bridge to separate expansion from new revenue. Examine cohort retention before drawing conclusions from aggregate churn.

## Limitations
The 2026 dataset is fictional (including future months). No trials spanning periods, reactivation, taxes, discounts, billing cycles, refunds, product event ingestion, statistical significance or cohort-adjusted LTV. The fixed gross margin and selected-month churn approximation can materially distort LTV. The project is a learning prototype, not production analytics or a validated forecast. Future work: event ingestion, cohort survival modeling, experiment analysis and a warehouse-backed semantic metric layer.
