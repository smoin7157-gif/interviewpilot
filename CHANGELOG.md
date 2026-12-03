# Changelog

## Unreleased — product day-20-dec03 (2026-12-03)

### UX & a11y

- Skip link on mock-interview focus layout; 404 skip link and metadata; `aria-busy` on route loading skeletons.
- List empty states use `headingLevel`; session menu and landing mobile nav expose menu semantics.
- Focus mock error links to voice FAQ; settings and dashboard canonical metadata.

### Content & ops

- FAQ for deleting mock sessions; shared `HEALTH_CONFIG_FALLBACK_HINT` for degraded health responses.

## Unreleased — product day-20-dec01 (2026-12-01)

### UX & a11y

- Skip links on marketing, auth, and legal layouts; clearer pagination and filter controls.
- `EmptyState` supports `headingLevel`; dashboard and list empty states link to FAQ.
- Cookie banner and manifest copy tightened for screen readers and install prompts.

### Ops

- `summarizeHealthProblems` helper powers concise degraded health hints; unit tests added.

## Unreleased — product day-20 (2026-11-30)

### UX & a11y

- Skip link to main content in the signed-in shell; dashboard progress bars expose `progressbar` semantics.
- FAQ entry for Ctrl+K / ⌘K command palette; dashboard mock empty state links to voice-mock FAQ.
- Debrief export download button labelled for screen readers.

### Ops & docs

- Health `503 degraded` responses include `problems` from `checkEnv()`; API.md documents degraded vs unhealthy.
- `humans.txt` / `security.txt` point at production URLs; `.env.example` shows `APP_URL` for interviewos-v2.
- Contact page deep-links to Settings → Privacy & data; PRELAUNCH adds deploy health journey.

### Metadata

- Richer descriptions on My Interviews and Mock History list pages.

## Unreleased — product polish-30 (2026-11-29)

### Ops & deploy

- Health endpoint returns **503 degraded** when required env vars are missing; deploy doc stresses exact `OPENROUTER_API_KEY` name.
- Vercel env helper scripts documented in `scripts/README.md`; push script warns on blank OpenRouter key.

### UX & a11y

- Richer 404/error copy; mock focus errors link to practice history.
- Command palette keywords for privacy, terms, export, and FAQ; login/signup FAQ links; empty states on interviews and history.
- Settings `#privacy` anchor; account export note; legal footer FAQ on narrow layouts.
- `EmptyState` heading level and labelled-by support.

### SEO

- `getIndexing` rules tested in `tests/seo.test.ts`; interviews/new canonical metadata.

## Unreleased — product better-10 (2026-11-26)

- Workspace focus mode remembers your preference across visits.
- Command palette and mobile header shortcuts for creating interviews and contacting support.
- Clearer FAQ anchors, rate-limit numbers, and voice-browser guidance on mock preflight.
- API client surfaces database-outage copy for HTTP 503.

## Unreleased — product polish (2026-11-22)

- Replaced HireAI-branded placeholders with InterviewOS examples across setup and docs.
- Command palette links to FAQ, Privacy, and Cookie policy.
- Account-deletion confirmation banner on the home page.
- FAQ entries for downloading and deleting account data.
- Health endpoint reports application version.
- `security.txt` and `humans.txt` for operators and crawlers.