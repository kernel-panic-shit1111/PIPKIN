# Pipkin

**Everyday learning, at your own pace.**

Pipkin is an inclusive, calm, child-friendly web application that helps children explore foundational academic concepts, everyday routines, picture-based communication, feelings, illustrated everyday stories, and low-pressure practice games.

> **Important boundary:** Pipkin is an educational and communication support tool. It is **not** a diagnostic tool, medical device, therapy replacement, clinical treatment, or substitute for qualified educators, speech-language professionals, or healthcare providers.

---

## Features Implemented (MVP)

- **Public Information & Transparency:** Landing page (`/`), About & Accessibility commitment (`/about`), Plain-language Privacy Summary (`/privacy`), and real Caregiver Sign In / Registration (`/sign-in`).
- **Caregiver Area (`/caregiver`):** Real password-hashed caregiver authentication, HttpOnly session cookies, rate limiting, strict server-side data isolation, learner profile CRUD, live sensory & accessibility preferences, configurable starting screen and **Speaking tiles only (Communication Board focused mode)**, enabled learning areas, communication symbol customization, calm "Activities explored" history (no scores, rankings, or developmental age), private caregiver notes, and permanent profile deletion.
- **Child Mode (`/learn`):** Visually and functionally separated child shell with persistent **Home** and **Help** controls, live application of learner preferences (Standard / Large / Extra-Large text, High Contrast, Reduced Clutter, Reduced Motion, Audio Off, Keyboard / Switch focus styles), and large 48px+ touch targets.
- **Learn (`/learn/academic`):** 6 working, Zod-validated data-driven activities covering letters & beginning sounds, everyday words, numbers & counting, colors & shapes, simple patterns, and big/small & more/less comparisons.
- **Everyday Skills (`/learn/life-skills`):** 4 step-by-step visual routines (Washing Hands, Brushing Teeth, Packing a School Bag, Getting Ready to Leave Home) with materials lists, supportive phrasing, Back/Next/Repeat/Exit controls, and neutral summaries.
- **Communication Board (`/learn/communication`):** 30 custom-illustrated, labelled picture symbols across 6 categories (including Help & Boundaries: *I need help*, *Stop*, *No*, *I want a break*, *Something hurts*, *Toilet*, *Not sure*, *Something else*), visible message strip with add, remove, accessible left/right reorder, clear, and optional user-initiated Web Speech API playback.
- **Feelings Board (`/learn/feelings`):** 10 calm illustrated choices including *"I am not sure"* and *"I do not want to choose"*, optional supportive next-step cards (*I want a break*, *I want help*, *I want quiet*, *I want to talk*, *Stay with me*, *Give me space*), and everyday feeling examples.
- **Everyday Stories (`/learn/stories`):** 4 illustrated everyday stories (*My First Day at School*, *Visiting a Doctor*, *Waiting for a Turn*, *Asking for Help and Saying No*) preserving agency, sensory options, and personal safety boundaries.
- **Play (`/learn/play`):** 4 accessible low-pressure game mechanics (*Picture Matching*, *Sort by Group*, *Put Steps in Order*, *Count and Select*) with full tap/click and keyboard support and zero drag-only or timed interactions.

---

## Local Setup & Running

### Prerequisites
- Node.js 22.14+ or Node.js 24+ (built-in `node:sqlite` is used for zero-config local persistence)
- npm 10+

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Clerk authentication (recommended)
Copy `.env.example` to `.env.local` and paste your Clerk keys from [dashboard.clerk.com](https://dashboard.clerk.com):
```bash
cp .env.example .env.local
```
Set:
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` — your Clerk publishable key (`pk_test_...` or `pk_live_...`)
- `CLERK_SECRET_KEY` — your Clerk secret key (`sk_test_...` or `sk_live_...`)

When both keys are present in `.env.local`, Pipkin automatically activates Clerk (`ClerkProvider`, `clerkMiddleware`, `<SignIn />`, `<SignUp />`, and `<UserButton />`) styled in Pipkin's warm paper & forest-green palette. Without Clerk keys, Pipkin falls back gracefully to local email/password sessions for offline development.
- `PIPKIN_DB_PATH` — path to the local SQLite database file (defaults to `./data/pipkin.sqlite`, created automatically on first run).

### 3. Run in development mode
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

You can either **create a caregiver account** on `/sign-in` or click **Try local preview account**, then enter your child's name and choose the activities and starting screen you want.

---

## Architecture Note

- **Framework:** Next.js App Router with TypeScript strict mode (`src/app/`).
  - `(public)` — Landing, About, Privacy, Sign In.
  - `(caregiver)` — Server-side auth-guarded caregiver dashboard, learner profiles, preferences, history, and private notes.
  - `(child)` — Separated child shell applying live learner preferences via CSS tokens (`data-text-size`, `data-visual`, `data-motion`, `data-input`).
- **Database & Migrations:**
  - Local SQLite migrations run automatically in `src/lib/database/db.ts` (`caregivers`, `sessions`, `learner_profiles`, `activity_progress`, `caregiver_notes` with cascading deletes).
  - Production PostgreSQL / Supabase schema with Row Level Security policies is provided in `supabase/migrations/0001_initial_schema.sql`.
- **Content Catalog:** Structured, version-controlled TypeScript content under `src/content/en/` validated at load time by Zod (`src/lib/validation/schemas.ts`). Draft activities are automatically excluded from publication. `src/content/hi/` is prepared for human-reviewed Hindi translations.
- **Visual System:** Custom paper-and-botanical CSS tokens (`src/app/globals.css`), `Atkinson Hyperlegible` font, and a cohesive bespoke SVG illustration library (`src/components/illustrations/`) with meaningful alternative text.

---

## Testing & Verification

```bash
# Type check
npm run typecheck

# Unit & integration tests (content schema, MVP counts, auth hashing, caregiver isolation, cascade delete, rate limiting)
npm test

# Production build check
npm run build
```

---

## Known Limitations & Pre-Launch Requirements

1. **Formal Educator & Clinical Content Review:** Sample activities, routines, stories, and communication symbols have not yet undergone formal external review by special educators, speech-language professionals, occupational therapists, or lived-experience reviewers. See `CONTENT_REVIEW_CHECKLIST.md`.
2. **Legal & Privacy Review:** `/privacy` is a plain-language draft summary. Before any public launch, qualified counsel must review child-data privacy obligations (COPPA, GDPR-K, India DPDP Rules, etc.) in each target jurisdiction.
3. **Browser Speech Synthesis Variance:** Optional spoken output uses the browser's built-in Web Speech API; voice quality varies by OS/browser, and unsupported browsers fall back cleanly to visible text.
4. **Cloud Deployment Adapter:** Local persistence uses SQLite with server-side caregiver ownership checks. Deploying to a multi-instance serverless host requires pointing the repository layer to PostgreSQL/Supabase using `supabase/migrations/0001_initial_schema.sql`.
5. **Localization:** Only English (`en`) is currently published. Hindi (`hi`) is scaffolded and awaits fluent human-reviewed translations.
