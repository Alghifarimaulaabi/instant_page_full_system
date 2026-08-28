---
target: the dashboardclient ui ux
total_score: 32.5
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 2
timestamp: 2026-08-28T06-49-25Z
slug: app-shell-dashboard
---
# Design Critique: Client Dashboard UI/UX (`app/(shell)/dashboard`)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3.5/4 | Clear real-time loading skeletons, sync indicators, and quota rings; minor delay on dynamic leads pagination. |
| 2 | Match System / Real World | 3.5/4 | High localization fidelity: ID phone normalization (628xxx), direct WA deep links, IDR currency, Indonesian clinic presets. |
| 3 | User Control and Freedom | 3.0/4 | Comprehensive modal dismissals and site duplication; lead deletion and status transitions lack undo toasts. |
| 4 | Consistency and Standards | 3.0/4 | Cohesive design token usage; minor duplicate font classes across sections. |
| 5 | Error Prevention | 3.5/4 | Downgrade site-selection modal prevents accidental data loss; password setup prevents OAuth lockouts. |
| 6 | Recognition Rather Than Recall | 3.5/4 | Interactive live preview in site creation wizard; color swatches visible at point of choice. |
| 7 | Flexibility and Efficiency | 3.0/4 | Quick WhatsApp direct-action buttons; lacks batch actions (multi-lead export, multi-site publish). |
| 8 | Aesthetic and Minimalist Design | 3.0/4 | High-quality Emerald brand palette; card action overload and raw JSON dump in Activity Logs violate minimalism. |
| 9 | Help Users Recognize, Diagnose, and Recover from Errors | 3.0/4 | Actionable SEO missing-field alerts; some generic catch-all network error toasts. |
| 10 | Help and Documentation | 2.5/4 | Good contextual tooltips; lacks onboarding product tour and clear definitions for analytics metrics. |
| **Total** | | **32.5/40** | **Good (Solid Foundation with High-Impact Polish Opportunities)** |

## Design Specificity Verdict

- **LLM Assessment**: Strongly grounded in the specific realities of Indonesian MSME operations. Features like automatic international phone normalization (`628xxx`), 1-click WhatsApp lead follow-up, UU PDP self-service data portability, and clinic-tailored presets (*Klinik Gigi*, *Klinik Hewan*, *Rawat Inap Anabul*) give the system authentic operational character. However, the analytics overview and raw JSON activity logs still lean toward generic SaaS boilerplate.
- **Deterministic Scan**: 19 files evaluated across `app/(shell)/dashboard` with 0 deterministic anti-pattern violations (`detect.mjs` clean pass). Token usage, semantic variables, animation performance, and mobile accessibility primitives are strictly implemented.
- **Visual Overlays**: No live browser injection active in this headless scan.

## Overall Impression

The client dashboard is exceptionally robust and functional, with thoughtful touches specifically crafted for Indonesian small businesses (notably the WhatsApp conversion engine and UU PDP compliance). The biggest opportunity lies in **cognitive simplification**: decluttering action-heavy site cards and transforming developer-facing technical logs into user-friendly business event timelines.

## What's Working

1. **WhatsApp & Lead Acceleration Engine**: Instant phone sanitization and automatic status progression (`new` -> `contacted`) upon clicking the WhatsApp action button removes immense friction for local business owners.
2. **Post-Checkout Auto-Fulfillment**: Seamless transition from Midtrans checkout back to `billing/page.tsx`, which automatically recovers wizard drafts and forwards the client straight into the visual editor.
3. **UU PDP Data Sovereignty**: Self-service data export (JSON/CSV) and multi-step verified account deletion workflows establish trust and legal compliance.

## Priority Issues

- **[P1] Action Overload in Pages Grid Cards**
  - **Why it matters**: Each site card currently exposes 5-7 simultaneous clickable targets (Live Preview, Edit, Insights, Leads, SEO Warning, Duplicate, Archive, Delete), creating decision paralysis and visual noise.
  - **Fix**: Retain only primary actions (*Edit in Builder*, *View Leads*) directly visible on the card; consolidate secondary administrative actions into a 3-dot kebab dropdown menu.
  - **Suggested Command**: `/impeccable distill app/(shell)/dashboard/_components/PagesSection.tsx`

- **[P1] Raw Developer JSON Dump in Activity Logs**
  - **Why it matters**: `LogsSection.tsx` dumps raw unparsed JSON payloads directly to end-users (e.g., `{"siteId": "...", "action": "SITE_PUBLISH"}`), which breaks the non-technical persona experience.
  - **Fix**: Parse event payloads into human-readable Indonesian audit sentences with event-specific icons (e.g., "Situs Klinik Gigi berhasil dipublikasikan").
  - **Suggested Command**: `/impeccable clarify app/(shell)/dashboard/_components/LogsSection.tsx`

- **[P2] Native Browser `confirm()` and `alert()` Prompts**
  - **Why it matters**: Certain deletion and unpublish actions still invoke native browser dialogs, which feel unpolished and break theme immersion.
  - **Fix**: Standardize all destructive actions on in-app animated modal dialogs with undo toast support.
  - **Suggested Command**: `/impeccable harden app/(shell)/dashboard/_components/SiteModals.tsx`

- **[P2] Inconsistent Analytics Tooltip & Metric Depth**
  - **Why it matters**: Overview chart and per-site Insights chart use slightly different tooltip layouts and date range selectors, requiring users to relearn how to read stats.
  - **Fix**: Unify chart components under a shared glassmorphic Recharts container with consistent time-window toggles (7D / 30D / 90D).
  - **Suggested Command**: `/impeccable polish app/(shell)/dashboard/_components/LeadsAnalyticsChart.tsx`

## Persona Red Flags

- **Alex (Power User)**: Cannot perform batch operations (e.g. bulk export leads, multi-site publish status toggle). Must click into each lead individually.
- **Jordan (First-Timer UMKM Owner)**: Overwhelmed by raw terminology in analytics (*Bounce Rate*, *Slug*, *Payload Log*). Needs contextual microcopy explaining how metrics translate to sales.
- **Casey (Distracted Mobile User)**: Small action icons in site card footers risk fat-finger misclicks; leads table requires horizontal scroll on small viewports.
- **Sam (Accessibility Dependent)**: Certain icon-only interactive elements in table rows lack explicit `aria-label` descriptors.

## Minor Observations

- Duplicate Tailwind font weight classes (`font-black`, `font-extrabold`) in some overview headers.
- `sites/[id]/analytics/page.tsx` acts as a redundant redirect wrapper to `sites/[id]/insights`.

## Questions to Consider

1. What if site cards showed an integrated conversion funnel (*Visitors -> WA Clicks -> Form Leads*) instead of raw page view counters?
2. Could we add 1-click WhatsApp message templates (e.g., "Halo [Nama], terima kasih sudah menghubungi Klinik...") directly in the leads table?
3. Should the site creation wizard feature a 1-sentence prompt generator to pre-fill clinic address, operating hours, and doctor names?
