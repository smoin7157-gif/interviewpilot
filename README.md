# InterviewOS

> Practice your interview before the real one.

**Live app:** [interviewos-v2.vercel.app](https://interviewos-v2.vercel.app) (Vercel project `interviewos-v2`) · [health check](https://interviewos-v2.vercel.app/api/health)

InterviewOS is an AI-powered interview practice platform. Tell it about the job
you're targeting — role, experience level, company, company type, interview
type and the job description — and optionally add your resume, public GitHub
profile and projects. It generates a realistic, personalized question set and
offers two practice modes: **written practice** with specific AI feedback on
every answer, and an **AI mock interview** where you practice aloud with an AI
interviewer that asks live follow-ups (mic + optional private camera view).

This build covers **Phases 1–5** of the V1 roadmap: the InterviewOS setup
model, candidate context (resume/GitHub/projects), the question engine,
written practice, the AI mock interview, and the mock **debrief + history**
(scored 6-dimension feedback from your spoken answers, saved sessions,
re-practice, delete) — plus the Phase 5 polish: accessibility, rate limiting,
security headers, and automated tests (see [ROADMAP.md](./ROADMAP.md)).

Product overview for operators and contributors: [docs/PRODUCT.md](./docs/PRODUCT.md). Release notes: [CHANGELOG.md](./CHANGELOG.md).

## Highlights

- **⌘K command palette** — jump to any page or start a new interview from
  anywhere in the app (Ctrl+K on Windows/Linux).
- **Skip links & progress semantics** — marketing, auth, legal, and signed-in
  shells expose skip-to-main; interview cards expose practiced progress to assistive tech.
- **Dashboard momentum panel** — your practice streak, practiced/total
  questions, completed mocks and best debrief score, plus a single "next step"
  card that points at the most useful thing to do next.
- **Interactive landing sample** — open a real sample question per role (why it
  matters, a revealable suggested answer, follow-ups) before you sign up.
- **Focus mode** — collapse the question list in the practice workspace for
  distraction-free reading and answer comparison.
- **Searchable sessions** — My Interviews and Mock History take a free-text
  search (role or company) plus a lifecycle filter, applied server-side and
  carried in the URL, so a filtered view is shareable and survives pagination.
- **Answer-reactive follow-ups** — after written feedback, ask for a follow-up
  that probes the answer you just wrote, then practice it in the Follow Up tab.
- **Attempt history** — see your last five written attempts on a question, with
  scores and relative timing, instead of only the latest score.

## Stack

- **Next.js 16** (App Router, React 19, TypeScript) — pages + API routes
- **Tailwind CSS v4** + hand-rolled UI primitives + Lucide icons
- **Prisma ORM** on **PostgreSQL** (Neon serverless Postgres — works on Vercel and locally)
- **Auth**: email + password (bcrypt), signed httpOnly session cookies (jose)
- **AI**: OpenRouter with a provider abstraction and a deterministic offline fallback
- **Resume parsing**: pdfjs-dist + mammoth (server-side PDF and DOCX text extraction; facts are structured by the AI provider)
- **Mock interview voice**: browser-native (Web Speech API STT + speechSynthesis TTS + getUserMedia) through a swappable speech layer — no API keys, audio never stored

## Getting started

```bash
npm install
cp .env.example .env        # then fill in values
npx prisma migrate dev      # applies migrations to the Postgres DB in DATABASE_URL
npm run dev                 # http://localhost:3000
```

Required in `.env`:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (e.g. Neon `-pooler` URL) |
| `AUTH_SECRET` | random string signing session cookies |
| `OPENROUTER_API_KEY` | enables live AI generation/evaluation |

These are validated at startup (`src/lib/env.ts`, invoked from
`src/instrumentation.ts`) before the server accepts traffic: a missing or blank
required variable fails the boot with a message naming it — instead of a 500 on
the first request. `DATABASE_URL` and `AUTH_SECRET` are always required;
`OPENROUTER_API_KEY` is required in production, so a deploy can never silently
serve the offline question bank.

In development OpenRouter is optional, and at runtime a failed AI call always
falls back to the built-in deterministic question bank and evaluator so every
screen still works. When the target role matches a seed job description, that
bank is grounded in the role's real skills, responsibilities and interview
focus areas instead of generic templates (see the JD dataset section below).
When you paste your own job description, the technologies and duties in it take
precedence over that seed variant — a Node/Postgres/TypeScript posting is never
asked about Java just because the catalog's Backend Engineer entry lists it.
The UI tells you when the fallback is active.

Create an account at `/signup` to start.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/signup`, `/login` | Auth (server actions + session cookie; protected routes are gated at the edge by `src/proxy.ts` and support `?next=` redirects) |
| `/dashboard` | Greeting, score trend across mock interviews, recent interviews (real data) |
| `/interviews` | My Interviews (cards, progress, practice-again, delete; 10 per page; `?q=&status=ready|practiced|draft` search & filter) |
| `/interviews/new` | Interview setup → streams AI generation (`?from=<sessionId>` prefills it) |
| `/interviews/[id]` | Practice workspace (questions, follow-ups, answers, evaluation) |
| `/interviews/[id]/edit` | Edit a draft's setup before questions exist (role, level, company, JD, count) |
| `/mock/[id]` | AI Mock Interview (preflight → live spoken interview → debrief) |
| `/history` | Mock history — every spoken session, scores, re-practice, delete (10 per page; `?q=&status=complete|active|scored` search & filter) |
| `/history/[id]` | Full debrief (6-dimension breakdown, strengths/weaknesses, transcript) |
| `/faq` | Frequently asked questions (public) |
| `/privacy`, `/terms` | Privacy policy and terms of service (public) |
| `/settings` | Profile name + password |

`GET /api/health` reports whether the app can reach its database — the quickest
way to confirm a fresh Vercel deploy is actually wired up (`200` healthy,
`503` with the reason in the server logs).

## Workflow

```text
Open app → Create account / Log in
  → Dashboard (streak · practice stats · one "next step" card)
    → "+ New Interview", or ⌘K → "Create interview" from anywhere
    (or "Practice again with this setup" on a card in My Interviews / a saved
    debrief, which reopens the form pre-filled with that role, company and job
    description)
    → target job: Company / Company type · Job role (required) ·
      Experience level (required) · Interview type · Job description · 10/15/20 questions
    → "Generate Interview" (streams: Analyzing role → Questions → Follow-ups → Saving)
  → Workspace: question list on the left, detail on the right
    → opens on the first unpracticed question; once every question is
      practiced a completion banner offers the spoken mock
    → pick a question → read "Why this question matters"
    → reveal the suggested answer when ready → practice written answers with a
      live word count (and estimated spoken length) and an optional per-question
      timer against the 2-minute answer target
    → follow-up chips probe deeper
    → submit → score + strengths / missing / improvements
  → Progress bar tracks practiced/total per interview
  → /interviews lists sessions with progress; delete via the ⋯ menu

AI Mock Interview (from any interview card or the workspace header):

```text
Practice aloud → preflight (mic + optional camera self-view, permission copy)
  → Start → AI interviewer speaks the first question (TTS)
  → answer aloud → live transcript → interviewer reacts with follow-ups / new questions
  → End → completion screen auto-generates your debrief (6-dimension score,
    strengths/weaknesses, recommended practice) → full debrief + transcript
    saved to /history for re-practice or delete
  → copy the debrief + transcript as Markdown, or download a .md file, from
    the completion screen or the saved debrief at /history/{id}
```

## Useful commands

```bash
npm run dev       # dev server on :3000
npm run build     # production build
npm run lint      # eslint
npm test          # unit tests (node:test + tsx)
npm run db:seed   # idempotent demo account + sample interview
npm run seed:jds  # regenerate the JD seed dataset (offline by default)
npm run seed:jds:load  # mirror the dataset into job_description_templates (--verify-only to check without a DB)
npx tsc --noEmit  # typecheck
npx prisma studio # inspect the local database
curl -i localhost:3000/api/health   # is the database reachable?
```

Optional AI cost control: set `OPENROUTER_CHEAP_MODEL` to route resume
parsing / answer evaluation / follow-up generation through a cheaper model
than `OPENROUTER_MODEL`. AI/expensive endpoints are rate-limited per user
(see `src/lib/rate-limit.ts`); exceeding a limit returns `429` with
`Retry-After` — the debrief UI counts the cooldown down for you. Login and
signup use a separate per-IP limiter (`src/lib/auth-rate-limit.ts`) so
brute-force attempts can't consume the AI budget.

## Job description seed dataset

`prisma/seed-data/job-descriptions.json` holds **1,282 original job
descriptions** covering all 29 catalog roles × 3 seniorities × 3 company types.
Each entry is validated against the shared Zod schema (`src/lib/jd/schema.ts`)
and de-duplicated with the same token-overlap pass the question engine uses.
Every JD is composed from this repo's own role catalog — nothing is scraped,
quoted or paraphrased from a job board.

```bash
npm run seed:jds -- --provider=local --variants=5 --target=1000   # offline, ~6s, no API key
npm run seed:jds -- --provider=openrouter --fresh                 # richer wording (needs OPENROUTER_API_KEY)
npm run seed:jds -- --roles="Backend Engineer" --variants=3       # partial rebuild
```

`--provider=auto` (the default) uses OpenRouter when a key is configured and
falls back to the deterministic composer otherwise, so the dataset can always
be rebuilt — even with no credits. Runs are resumable from a git-ignored
checkpoint, so a partial run can be topped up later, and `--json-only` skips
the generated markdown dataset document (`techjd.md`). The design + integration
spec is in [techjd-spec.md](./techjd-spec.md); `tests/jd-seed.test.ts` pins the
dataset's schema validity, coverage and de-duplication.

The JSON file is the source of truth; `npm run seed:jds:load` mirrors it into
the `job_description_templates` table so the set is also queryable server-side.
The load validates every entry against the shared schema, replaces the table in
one transaction (idempotent — re-running it converges on the committed
dataset), and aborts loudly on any malformed entry instead of silently
dropping it. Add `--verify-only` to run the same validation without touching
the database.

## Continuous integration

Every push to `main` and every pull request runs `.github/workflows/ci.yml`:
`npm ci`, ESLint, `tsc --noEmit`, the full unit test suite, and a production
`next build`. All of it is offline — no database or API keys are needed — so a
broken change is caught before it ships.

## Docs

- [ARCHITECTURE.md](./ARCHITECTURE.md) — structure, data flow, AI pipeline
- [DATABASE.md](./DATABASE.md) — schema and ownership rules
- [API.md](./API.md) — HTTP endpoints
- [ROADMAP.md](./ROADMAP.md) — phase plan for V1
- [CONTRIBUTING.md](./CONTRIBUTING.md) — local setup, conventions, checks
- `.env.example` — environment template
