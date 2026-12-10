# Pipkin — Implementation Plan

**Product Name:** Pipkin (formerly working title *LittleSteps*)  
**Tagline:** Everyday learning, at your own pace.  
**Specification Reference:** `LittleSteps_Antigravity_Product_Build_Spec.md` (v1.0)

---

## 1. Workspace Inspection Summary

- **Directory:** `/Users/cruiz9/Documents/new project`
- **Existing files:** Empty directory (greenfield workspace; no existing files overwritten).
- **Runtime environment:** Node.js `v24.20.0`, npm `11.19.0`, Git `2.54.0`, built-in `node:sqlite` verified.

---

## 2. Architecture & Technology Stack

| Layer | Choice | Rationale |
|---|---|---|
| Framework | Next.js (App Router, TypeScript strict mode) | Standard full-stack React framework matching Section 10.1; clean route-group separation for `(public)`, `(caregiver)`, and `(child)`. |
| Styling | Custom CSS design-token system (`tokens.css` + semantic component classes) + Tailwind CSS utilities | Strictly enforces Section 8's warm paper, ink, forest, sage, sky, ochre, and clay palette with zero stock SaaS styling. Real live CSS variable overrides for text size, high contrast, reduced motion, and reduced clutter. |
| Typography | `Atkinson Hyperlegible` (via `next/font/google`) + system sans-serif fallback | Open-source typeface engineered for low-vision and cognitive legibility; sentence-case hierarchy throughout. |
| Persistence & Auth | Local SQLite via Node 24 built-in `node:sqlite` + real `scrypt` password hashing + HMAC-SHA256 HttpOnly session cookies + server-side ownership enforcement. PostgreSQL/Supabase migration with RLS included in `supabase/migrations/0001_initial_schema.sql`. | Zero-config real persistence locally with full authentication, rate limiting, and strict tenant isolation (`caregiver_id` checked server-side on every query/mutation), while keeping a direct path to managed Supabase/PostgreSQL in production. |
| Validation | `zod` | Strict runtime validation for caregiver auth, learner profile preferences, caregiver notes, activity progress, and versioned activity content files. |
| Speech | Browser Web Speech API (`src/lib/speech/speech.ts`) | Strictly optional, user-initiated, repeatable, respects learner `audioPreference === 'off'`, and degrades gracefully when speech synthesis is unavailable. Never autoplays. |
| Illustrations | Cohesive bespoke SVG illustration library (`src/components/illustrations/`) | Consistent `2.2px` ink strokes, warm botanical/paper palette, inclusive representation (varied skin tones, glasses, mobility aids, ear defenders), zero raw emoji UI icons, meaningful alt text on all content illustrations. |
| Testing | Vitest (unit/integration/auth isolation/content schema tests) + Playwright + `@axe-core/playwright` (E2E journeys and WCAG 2.2 AA audits) | Covers all 10 core user journeys from Section 13.1 and automated accessibility checks. |

---

## 3. Route Map

### Public Routes (`src/app/(public)/`)
- `/` — Landing page: calm editorial introduction to Pipkin, the 6 learning areas, how it works, respect-first principles, and entry to Sign In / Create Account (plus a clearly labelled local demo caregiver option for immediate exploration).
- `/about` — Purpose, intended use, explicit boundaries (what Pipkin is not), accessibility commitment, and content review transparency.
- `/sign-in` — Real caregiver Sign In & Create Account flow with plain-language validation and rate limiting.
- `/privacy` — Plain-language privacy summary, data minimization table, caregiver deletion controls, and legal-review notice.

### Caregiver Routes (`src/app/(caregiver)/`) — Server-side auth required
- `/caregiver` — Calm caregiver dashboard: learner switcher, launch into Child Mode, quick links to settings & history, recent "Activities explored" list.
- `/caregiver/learners` — Learner profiles directory with Create, Open Child Mode, Settings, Progress, and Delete controls.
- `/caregiver/learners/new` — Create learner profile (display name/nickname only, neutral avatar, language, sensory/accessibility preferences, selected learning areas).
- `/caregiver/learners/[id]/settings` — Edit profile, sensory & accessibility preferences (explicit saving/saved/error feedback), select enabled learning areas and communication symbols, delete profile.
- `/caregiver/learners/[id]/progress` — Simple "Activities explored" history (name, area, status, date — no scores, percentages, streaks, or developmental age) and clearly labelled private caregiver notes.

### Child Routes (`src/app/(child)/`) — Separated layout, live learner preferences applied
- `/learn` — Child Home: single simple greeting, 6 large tactile entry tiles (Learn, Everyday Skills, Communication, Feelings, Everyday Stories, Play), persistent Home & Help controls, discreet adult-gated return to Caregiver Area.
- `/learn/academic` — Academic activities list (6 working data-driven activities).
- `/learn/life-skills` — Everyday Skills routines list (4 complete step-by-step routines).
- `/learn/communication` — Picture Communication Board (28 labelled custom-illustrated symbols across 6 categories, message bar with add/remove/reorder/clear/optional Speak).
- `/learn/feelings` — Feelings Board (10 illustrated choices including "I am not sure" and "I do not want to choose", optional supportive next-step cards, illustrated everyday feeling stories).
- `/learn/stories` — Everyday Stories library (4 illustrated, non-coercive everyday stories).
- `/learn/play` — Low-pressure Play practice (4 accessible game mechanics with tap/click and keyboard support, zero timers or drag-only interactions).
- `/activity/[activityId]` — Universal Reusable Activity Player supporting academic activities, everyday skills routines, stories, and play mechanics with preserved step state, optional audio, hints, Back/Repeat/Next/Pause & Exit, and progress recording.

### API Routes (`src/app/api/`)
- `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `POST /api/auth/demo`
- `GET/POST /api/learners`, `GET/PATCH/DELETE /api/learners/[id]`
- `POST /api/learners/[id]/select` (sets active learner cookie for Child Mode)
- `GET/POST /api/learners/[id]/progress`
- `GET/POST /api/learners/[id]/notes`, `DELETE /api/learners/[id]/notes/[noteId]`

---

## 4. Data Model

- `caregivers`: `id`, `email` (unique), `password_hash`, `created_at`
- `sessions`: `id`, `caregiver_id`, `token_hash`, `expires_at`, `created_at`
- `learner_profiles`: `id`, `caregiver_id`, `display_name`, `avatar_key`, `language`, `preferences_json`, `created_at`, `updated_at`
- `activity_progress`: `id`, `learner_id`, `activity_id`, `learning_area`, `status` (`started` | `explored` | `completed` | `paused`), `started_at`, `last_activity_at`, `completed_at`
- `caregiver_notes`: `id`, `learner_id`, `caregiver_id`, `note_text`, `created_at`
- Content catalog: Version-controlled, Zod-validated TypeScript/JSON modules under `src/content/en/` (with `src/content/hi/` scaffolded for future human-reviewed translations). Only activities with `reviewStatus !== 'draft'` are published.

---

## 5. Build Milestones

1. **Phase 0:** Workspace inspection and `IMPLEMENTATION_PLAN.md` (this document).
2. **Phase 1:** Scaffold Next.js project, Atkinson Hyperlegible font, Pipkin design tokens, bespoke SVG illustration library, public/caregiver/child layouts, landing page, `/about`, `/privacy`.
3. **Phase 2:** SQLite database + migrations + Supabase RLS SQL, real caregiver auth with rate limiting, learner profile CRUD, live preference provider (text size, high contrast, reduced motion, reduced clutter, audio off).
4. **Phase 3:** Zod-validated activity content schema, reusable `ActivityPlayer`, and 6 complete Learn academic activities.
5. **Phase 4:** 4 Everyday Skills step-by-step routines and 4 illustrated Everyday Stories.
6. **Phase 5:** Customizable Picture Communication Board (28 symbols, message strip, reorder/remove/clear, optional speech) and Feelings Board (10 choices including opt-outs + follow-up needs + examples).
7. **Phase 6:** Play module (4 accessible game mechanics: Picture Matching, Same/Different Sorting, Simple Sequencing, Count & Select), progress recording, caregiver progress review, private notes, and profile deletion.
8. **Phase 7:** Automated unit/integration tests, Playwright E2E + axe-core WCAG 2.2 AA verification across mobile/tablet/desktop viewports, live browser visual verification, and complete `README.md`, `.env.example`, and `CONTENT_REVIEW_CHECKLIST.md`.

---

## 6. Assumptions & Safe Defaults

- **Local Demo Access:** In addition to full email/password caregiver sign-up and sign-in, `/sign-in` provides a clearly labelled "Try local preview account" button that creates/opens an isolated local demo caregiver account with a starter learner profile so reviewers can immediately explore both caregiver and child modes while keeping real persistence.
- **Content Review Transparency:** All bundled sample activities are marked `reviewStatus: "reviewed"` internally for MVP playback with an explicit disclaimer on `/about` and in `CONTENT_REVIEW_CHECKLIST.md` that formal external clinical/educator review is required prior to public launch. No professional endorsement badges are displayed.
- **Environment Variables:** `PIPKIN_SESSION_SECRET` (defaults safely to a generated dev secret in non-production) and `PIPKIN_DB_PATH` (defaults to `./data/pipkin.sqlite`). Documented in `.env.example`.
