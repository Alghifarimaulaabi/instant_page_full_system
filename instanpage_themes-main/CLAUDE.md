# AI Handover Guide — Instan[page]

Dokumen ini adalah operational context untuk AI coding agent yang melanjutkan pengembangan prototype Instan[page].

## Project Objective

Maintain a polished, responsive, static MVP for Instan[page], an Indonesian instant landing-page platform. The repository now covers both the public marketing site and a complete browser-local order/edit/publish funnel.

Preserve this priority order:

1. Funnel continuity and state integrity
2. Template catalog quality
3. Clear CTA and pricing flow
4. Editor and publish usability
5. Strong mobile, light/dark, and bilingual behavior

## Product Context

Primary audience:

- Indonesian UMKM owners
- Freelancers and service businesses
- Event organizers
- Course and digital-product creators
- Local businesses and professional services

Tone:

- Friendly and practical
- Indonesian conversational language
- Professional without sounding corporate
- Short and direct copy

Avoid generic AI copy, exaggerated claims, unsupported metrics, fake testimonials, and fabricated urgency.

## Repository Map

### Marketing pages

```text
index.html          Homepage and homepage recommendation handoff
about.html          Brand story and principles
fitur.html          Product capability and workflow overview
template.html       Filterable template catalog
harga.html          Pricing, IDR/USD toggle, comparison, and package selection
faq.html            Product and prototype frequently asked questions
term.html           Terms and conditions
privacy.html        Privacy and browser-data policy
```

### Order, account, and publishing flow

```text
mulai.html          Two-step onboarding: page type and goal
rekomendasi.html    Ranked template recommendations
preview.html        Desktop/mobile template preview
checkout.html       Order summary and mocked payment
login.html          Mock sign-in
forgot.html         Browser-local email, demo OTP, and password-reset flow
register.html       Mock registration
dashboard.html      Client control center: overview, pages, leads, templates, billing, settings
editor.html         Guided content editor with live preview
publish.html        Slug selection and mocked publish state
p.html              Public-page renderer; expects ?slug=<project-slug>
```

### Code and assets

```text
css/styles.css                  Shared design system and all page styles
js/flow-data.js                 Canonical template catalog, plans, scoring, project factory
js/flow-common.js               Shared funnel shell: theme, language, menu, reveal, FlowStore
js/shared/core.js               Shared utilities for storage, text, URL safety, and clipboard
js/main.js                      Homepage interactions and flow handoff
js/about.js                     About-page interactions
js/fitur.js                     Features-page interactions
js/template.js                  Catalog filtering and page interactions
js/harga.js                     Pricing, currency, and plan selection
js/info.js                      Shared FAQ/legal theme, language, menu, metadata, reveal
js/mulai.js                     Onboarding logic
js/rekomendasi.js               Recommendation rendering
js/preview.js                   Preview rendering and device toggle
js/checkout.js                  Checkout and mocked payment logic
js/auth-utils.js                Browser-local user storage and SHA-256 password helpers
js/forgot.js                    Email validation, demo OTP, and password update flow
js/login.js / js/register.js    Mock authentication
js/dashboard.js                 Data-driven dashboard rendering, filters, actions, leads, billing, settings
src/puck-editor/main.jsx        Puck visual editor source and project-content sync
js/generated/puck-editor.js     Built static Puck editor bundle for editor.html
js/publish.js                   Publish state and share actions
js/p.js                         Standalone public-page renderer
product_os/index.html           Product Management documentation hub SPA
product_os/style.css            Product OS visual system and responsive layout
product_os/script.js            Product OS hardcoded data, rendering, and interactions
templates/                      Real Puck template registry files loaded before flow-data
assets/logo/                    Favicon and theme-aware logos
assets/themes_thumbs/           Six template thumbnails
assets/hero-business-owner.png  Homepage hero image
```

## Source of Truth

- Template and plan data: `js/flow-data.js`
- Real Puck template definitions: `templates/*.js`
- Funnel state API: `FlowStore` in `js/flow-common.js`
- Shared helper API: `window.Instanpage` in `js/shared/core.js`
- Project schema/default content: `createDefaultProject()` in `js/flow-data.js`
- Puck editor source: `src/puck-editor/`
- Built Puck editor assets: `js/generated/puck-editor.js` and `css/puck-editor.css`
- Page structure: the corresponding `.html` file
- Shared visual tokens, responsive behavior, and components: `css/styles.css`
- Human-facing workflow and setup: `README.md`
- Daily developer maintenance checklist: `docs/MAINTENANCE.md`
- Product OS content and interactions: `productData` in `product_os/script.js`

Do not recreate template arrays in page scripts. Real templates live in `templates/*.js`; `js/flow-data.js` merges them into `TEMPLATE_CATALOG`. `js/main.js` intentionally uses `const templates = TEMPLATE_CATALOG`.

## Runtime Architecture

The project has no build step, package manager, backend, or framework. Every page uses classic scripts and browser-native APIs.

### Marketing-page scripts

`about.js`, `fitur.js`, `template.js`, and `harga.js` own their page-specific language, theme, menu, and interactions. They share storage keys so preferences remain consistent across pages.

### Funnel-page contract

Funnel pages load scripts in this order:

1. `js/shared/core.js` for shared storage, text, URL, and clipboard utilities
2. `js/flow-data.js` when template/plan/project helpers are required
3. The page script, which defines `window.FLOW_PAGE`
4. `js/flow-common.js`, which initializes shared behavior and calls `FLOW_PAGE.onReady(context)`

Do not move `flow-common.js` before the page script. A page can implement:

```js
window.FLOW_PAGE = {
  title: { id: "...", en: "..." },
  meta: { id: "...", en: "..." },
  translations: { en: { /* data-i18n keys */ } },
  onReady({ FlowStore, isEnglish, applyFlowLanguage }) {},
  onLanguageChange({ FlowStore, isEnglish }) {},
};
```

`login.html` and `register.html` do not need `flow-data.js`, but still load `js/shared/core.js`, auth utilities, the page script, then `flow-common.js`. `p.html` is standalone and loads `js/shared/core.js` before `js/p.js`.

### Puck editor contract

`editor.html` loads the built React/Puck bundle from `js/generated/puck-editor.js`. Do not hand-edit generated files. Edit `src/puck-editor/main.jsx` or `src/puck-editor/puck-editor.css`, then run:

```bash
npm run build:puck
```

The editor stores Puck layout data in `instanpage-project.puckData` and mirrors core public-page fields back to `instanpage-project.content`. `p.html` renders `puckData` when available and falls back to the legacy content renderer for older projects.

## Funnel and Route Guards

```text
Homepage CTA
  → mulai.html
  → rekomendasi.html
  → preview.html
  → harga.html
  → checkout.html
  → dashboard.html
  → editor.html
  → publish.html
  → p.html?slug=<slug>
```

Expected guards:

- `rekomendasi.html` redirects to `mulai.html` without complete onboarding answers.
- `preview.html` redirects to `rekomendasi.html` without a selected template.
- `checkout.html` redirects to recommendations or pricing when template/plan state is missing.
- `editor.html` self-seeds a draft project from the selected template, or the first catalog template, when no project exists.
- `publish.html` redirects to `dashboard.html` without a project.
- `dashboard.html` may create a default project from an already-selected template.
- `p.html` shows not-found when stored project/slug does not match.

## Browser State Contract

All current persistence is browser-local:

```text
instanpage-theme       "light" | "dark"
instanpage-language    "id" | "en"
instanpage-currency    "idr" | "usd"
instanpage-onboarding  { pageType, goal }
instanpage-template    template id
instanpage-plan        "starter" | "growth" | "pro"
instanpage-user        mock user/auth object
instanpage-project     LandingPageProject
instanpage-dashboard-settings  client profile and dashboard defaults
```

`dashboard.html` is a single-page prototype shell with hash views: `#overview`, `#pages`, `#leads`, `#templates`, `#billing`, and `#settings`. It combines the active `FlowStore` project with explicit mock data from `js/dashboard.js`. Do not describe dashboard metrics, leads, invoices, or subscription dates as backend data until real APIs are connected.

## Client Dashboard Contract

The dashboard uses a dedicated application shell rather than the public marketing navbar/footer.

Current layout rules:

- Desktop uses a persistent left sidebar; widths below 980 px use a drawer.
- Sidebar navigation owns Dashboard, Landing Pages, Leads, Templates, Billing, and Settings.
- Language and theme controls belong in the sidebar Preferences block.
- Plan quota remains in the lower sidebar and the full Billing view.
- The topbar contains only global search and the account menu. Do not re-add a create-page, language, or theme action there unless explicitly requested.
- Create-page CTAs remain in the overview welcome area and the Landing Pages view.

Overview intentionally contains only:

- Welcome header and create CTA
- Six summary metric cards
- Full-width recent landing-page list
- Full-width recent lead list

Do not add the active-plan panel or recommended-template panel back to overview. Plan details belong to Billing; template discovery belongs to Templates.

Hash views:

```text
#overview   Summary, recent projects, recent leads
#pages      Search/filter/sort and project actions
#leads      Search/filter/status updates and CSV export
#templates  Filtered TEMPLATE_CATALOG library
#billing    Plan slots, expiry, invoices, upgrade actions
#settings   Browser-local account and business defaults
```

`js/dashboard.js` owns explicit demo arrays for six landing pages and eight leads. It merges the current `FlowStore` project into the project list when available. Dashboard actions that open editor/preview first activate the selected project in `FlowStore`. Template "Use" actions from the dashboard create a project from that template and open `editor.html`.

Available project actions are edit, preview, copy link, publish/unpublish, analytics snapshot, leads filter, duplicate, and archive. These remain prototype/browser actions and are not persisted as a multi-project backend collection.

### Project Action Hierarchy

Landing-page cards must keep two visually distinct action groups:

```text
Primary: Edit | Preview | Publish/Unpublish
Utility: Copy Link | Analytics | Leads | Duplicate | Archive
```

Implementation classes:

```text
.client-page-actions
  .client-page-actions-main
    .client-action-main.edit
    .client-action-main.preview
    .client-action-main.publish
  .client-page-actions-more
```

Rules:

- Primary actions are rectangular, icon-led, and visually strong.
- Edit uses the forest primary treatment, Preview is outlined, and Publish uses emerald.
- Utility actions sit below a divider on soft surfaces with left-aligned icons.
- Archive uses danger styling and spans the utility grid width.
- Do not style project actions like category chips, filter tabs, or pill toggles.
- Preserve button semantics and the existing `data-project-action` attributes when changing visuals.

`LandingPageProject` contains `templateId`, `title`, `slug`, `status`, `content`, and timestamps. `content` includes hero copy, CTA, offer, benefits, testimonial, contact data, and brand color. Update it through `FlowStore.updateProject()` so `updatedAt` remains correct.

## Product OS Contract

`product_os/` is a standalone internal product documentation SPA, not part of the public marketing funnel or client dashboard.

Purpose:

- Align PM and developer around product direction.
- Document roadmap, 30-day validation, sales learning, production pipeline, metrics, backlog, and decision log.
- Keep strategic product context in one navigable document.

Implementation files:

```text
product_os/index.html  Semantic section shell and sidebar anchors
product_os/style.css   Local Product OS tokens and layout
product_os/script.js   productData, render functions, filters, timeline, theme, scroll state
```

Architecture rules:

- Keep it vanilla HTML, CSS, and JavaScript.
- Keep all Product OS content in `productData` unless static fallback markup is required.
- Do not import `js/flow-data.js`, `js/flow-common.js`, or `FlowStore`.
- Do not mix Product OS styles into `css/styles.css` unless the user explicitly asks to unify design systems.
- Keep links from `product_os/` relative to its folder, e.g. `../assets/...` and `../dashboard.html`.
- Preserve the section IDs used by sidebar anchors: `overview`, `core`, `map`, `system`, `validation`, `roles`, `metrics`, `backlog`, `roadmap`, `rhythm`, and `principles`.

Current interactions:

- Sticky sidebar navigation with active scroll state.
- Mobile drawer navigation.
- Scroll progress indicator.
- Expand/collapse 30-day timeline cards.
- Completion progress for the 30-day map.
- Backlog search and decision filters.
- Dark mode toggle persisted as `product-os-theme`.

When editing Product OS, validate:

```bash
node --check product_os/script.js
```

Then manually check desktop and mobile layouts, especially sticky sidebar behavior and backlog filtering.

## Current MVP Boundaries

- Payment is simulated; no payment gateway is connected.
- Login/register/Google buttons create mock local state; there is no real authentication.
- Forgot-password OTP is displayed in the UI for prototype testing; no email is sent.
- Password hashes use browser Web Crypto only. There is no server-side credential storage, salting, or production security boundary.
- Projects exist only in `localStorage`; there is no database or multi-device sync.
- `p.html` renders only the project stored on the same browser/device.
- `p.html` public mode requires `?slug=<slug>` and only renders projects with `status: "published"`. Dashboard may use `&preview=1` for same-browser local previews.
- `instan.page/<slug>` is display copy. The working static route is `p.html?slug=<slug>`.
- Custom domains are not implemented.
- USD prices are fixed product prices, not live exchange-rate conversions.

Do not describe these capabilities as production-ready without implementing the missing backend infrastructure.

## Technical Constraints

- Static semantic HTML, shared CSS, and vanilla JavaScript only.
- No framework migration unless explicitly requested.
- No inline CSS or inline JavaScript.
- Use `js/shared/core.js` before adding duplicated storage, escaping, URL, or clipboard helpers.
- Preserve light/dark theme and ID/EN support.
- Preserve usable primary content without JavaScript where practical.
- Use browser-native APIs before adding dependencies.
- Keep all local references relative so the project works through a static server.

## Design System

- Ivory background
- Deep forest text and surfaces
- Emerald accent
- Rounded cards and pill buttons
- Large whitespace
- Subtle borders and shadows
- Plus Jakarta Sans with system fallbacks

Tokens live at the top of `css/styles.css`. Reuse existing tokens and shared classes before adding values. Any new surface must be checked in both themes.

Responsive hierarchy:

- 1050 px: tablet landscape
- 820 px: tablet portrait
- 600 px: mobile
- Required manual check: 390 px viewport

Respect `prefers-reduced-motion`. Avoid `!important` unless resolving a documented third-party conflict.

## Data and Content Rules

When adding a real editable template, create a new file in `templates/` that pushes into `window.InstanpageTemplateRegistry`. Include:

- Stable `id`
- Base Indonesian presentation copy
- `type`, `goals`, and `bestFor` funnel metadata
- Thumbnail path and meaningful alt text
- Color tokens and benefits
- Complete `en` override
- Complete `puckData` using component types supported by `src/puck-editor/main.jsx` and `js/p.js`

Load the template script before `js/flow-data.js` on every page that consumes the catalog.

When changing plans, modify `PACKAGE_PLANS` and keep the matching pricing markup/translation copy synchronized until pricing is fully rendered from data.

Required terminology:

- `landing page`, not `website builder`, as the primary framing
- `siap dipromosikan`, not `siap di promosikan`
- `dipakai`, not `di pakai`
- `Pilihan`, not `Pilhan`
- `Ticketing` or `Tiket`, not `Tiketing`

## HTML and Accessibility Rules

- Keep semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`).
- Preserve section IDs and cross-page links used by navigation.
- Icon-only buttons require `aria-label`.
- Toggle controls must keep `aria-pressed`/`aria-expanded` synchronized.
- Use `<button>` for actions and `<a>` for navigation.
- Images require meaningful alt text and explicit dimensions.
- Keep all `data-i18n` keys synchronized with the page dictionary.

## Change Workflow

Before editing:

1. Read `README.md` and this file.
2. Read `docs/MAINTENANCE.md` when changing script order, storage, public rendering, or shared helpers.
3. Identify whether the page is a standalone marketing page or a `FLOW_PAGE` page.
4. Inspect `flow-data.js` and `FlowStore` before changing template, plan, or project state.
5. Trace redirects and downstream consumers for any state-shape change.

After editing:

1. Format changed files.
2. Run syntax checks for every JavaScript file.
3. Verify local `src`/`href` references.
4. Exercise the affected funnel path from its earliest required state.
5. Test ID/EN, light/dark, desktop, and 390 px mobile.
6. Check the browser console and report anything not verified.

## Local Validation

Run from the repository root:

```bash
python -m http.server 8000
```

Validate all JavaScript in PowerShell:

```powershell
Get-ChildItem js -Recurse -Filter *.js | ForEach-Object { node --check $_.FullName }
Get-ChildItem templates -Filter *.js | ForEach-Object { node --check $_.FullName }
node --check product_os/script.js
```

List local references:

```powershell
rg -n 'src="|href="' *.html
rg -n 'src="|href="' product_os/*.html
```

Check for embedded style/script blocks:

```powershell
rg -n "<style>|<script>" *.html
rg -n "<style>|<script>" product_os/*.html
```

External `<script src="...">` elements are expected; exact `<script>` blocks should not be added.

## High-Risk Changes

- Changing storage keys or `LandingPageProject` shape
- Reordering funnel scripts
- Removing `js/shared/core.js` from pages that use `FlowStore`, auth utilities, dashboard helpers, publish copy, or public rendering
- Changing template ids, plan ids, or route-guard redirects
- Altering `TEMPLATE_CATALOG`, recommendation scoring, or package data
- Changing design tokens, section IDs, or progressive-enhancement fallbacks
- Replacing hero/logo/template assets
- Presenting mocked payment/auth/publishing as real functionality
- Adding a countdown without a verified campaign deadline and expired state

## Definition of Done

A change is complete only when the requested behavior works, downstream funnel pages still consume state correctly, local references resolve, JavaScript syntax passes, and desktop/mobile plus light/dark and ID/EN remain usable.
