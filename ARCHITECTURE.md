# QuizWise — Architecture

Day 2 deliverable. Source of truth for system design, alongside `SCHEMA.md`, `API.md`, `UI-WIREFRAMES.md`, and `PROJECT-STRUCTURE.md`.

## 1. Tech Stack (Finalized)

| Layer | Choice | Why |
|---|---|---|
| Frontend | React (Vite) | Matches job-search target stack; fast local dev |
| Routing | React Router | Standard, lightweight |
| Styling | Tailwind CSS | Fast, consistent styling |
| Backend | Supabase (client SDK only) | No server to manage or deploy; free tier requires no billing card |
| Database | Supabase (Postgres) | Free tier, no card required; relational model fits users→quizAttempts naturally |
| Authentication | Supabase Auth (Email/Password) | Free, minimal code, secure, bundled with the same free project as the database |
| AI API | Google Gemini API (Gemini Flash) | Free tier, no billing card required, reliable structured JSON output |
| Hosting | Firebase Hosting | Free tier, single CLI deploy command |
| Charting | Recharts | Lightweight, React-native |
| Version control | Git + GitHub | Already set up (`gulrafia93-rgb/QuizWise`) |

**Decision log (Day 9):**
- Release-readiness review: code-split `pdfjs-dist` via dynamic import (only loads when a user clicks "Upload a PDF"), reducing the main JS bundle from ~808KB to ~384KB. Added SEO/social meta tags, a proper page title, README.md, LICENSE (MIT), and package.json metadata (version 1.0.0, description).

**Decision log (Day 8):**
- Production hardening pass: added an ErrorBoundary (prevents full app crash on runtime errors), a 404 page, offline detection in `aiService.js`, topic input sanitization/length limits, and unique React keys in `QuestionCard`. Fixed all ESLint warnings (missing `cause` chaining on wrapped errors).
- **Approved scope additions** (requested by user, deliberately expanding beyond the original Day 8 QA-only scope): (1) MCQ repetition fix — questions are now excluded from re-generation within a session and across repeat attempts of the same topic (tracked via `localStorage`, since there's no dedicated question-history table). (2) User-selectable starting difficulty — the quiz now lets the user pick Easy/Medium/Hard as a starting point, with the adaptive engine still adjusting from there each question. This is a conflict with the original PRD's "starts at Medium" language, formally superseded here. (3) "From Your Notes" mode — users can paste text or upload a PDF (via `pdfjs-dist`) as quiz source material, generating questions from that content instead of a topic name. This directly reverses the PRD's Day 1 "explicitly out of scope for v1.0" exclusion for file/note uploads — approved explicitly by the user despite the standing scope-protection instructions, and documented here for transparency. (4) Dark/light theme toggle, using CSS custom properties and a `ThemeContext`, persisted via `localStorage`.

**Decision log (Day 6):**
- The app was deployed to Firebase Hosting today (`https://quizwise-1e1cc.web.app`) as a working demo of Day 6's adaptive quiz MVP, ahead of the blueprint's originally-scheduled Day 10 final deployment. This is a demo checkpoint, not the final production deployment — Day 7's persistence/dashboard and Day 8's polish will be deployed as follow-up updates to this same Hosting site, with final verification still happening on Day 10 as planned.

**Decision log (Day 5):**
- `gemini-2.0-flash` and `gemini-2.5-flash` both returned errors when actually called (zero free-tier quota / deprecated for new users, respectively). `gemini-flash-latest` (resolving to Gemini 3.6 Flash) worked but only allows 5 requests/minute and 20/day on the free tier — far too low for a 10-question quiz session. **Final decision: use `gemini-3.1-flash-lite`**, which has a much more generous free tier (15 requests/minute, 500/day) and responds faster (no "thinking" step). Also removed an unsupported `thinkingConfig` parameter that caused 400 errors with an earlier model version.

**Decision log (Day 3):**
- The Anthropic API requires a billing card to activate, conflicting with the "no card" constraint. **Decision: switched AI question generation to Google Gemini API (Gemini Flash)**, which has a genuinely free tier with no billing card required.
- During Firestore setup, discovered Google now requires the Blaze (pay-as-you-go, card-required) plan for Firestore even at free-tier usage — a policy change conflicting with our "no card" constraint. **Decision: replaced Firebase Authentication + Firestore with Supabase Auth + Supabase (Postgres)**, which offers a genuinely free tier with no billing card required. Firebase Hosting is retained for deployment, since Hosting's free Spark plan does not require billing.

**Decision log (Day 2):**
- Considered routing the Claude API call through a Firebase Cloud Function to hide the API key server-side. Rejected because Cloud Functions require upgrading to Firebase's Blaze (pay-as-you-go) plan, which requires adding a billing method — conflicts with the "no paid tools" constraint from the PRD. **Decision: call the Claude API directly from the client.** The API key will be present in client-side code. This is an accepted, documented risk for a capstone-scale demo app with no payment or sensitive data — mitigated by keeping usage light and not widely publicizing the raw key. Revisit for any post-capstone v2 with real users.

## 2. Component Diagram

```mermaid
flowchart TD
    U[User Browser] -->|HTTPS| FE[React App - Firebase Hosting]
    FE -->|Auth SDK calls| AUTH[Supabase Auth]
    FE -->|Postgres queries| DB[(Supabase Postgres)]
    FE -->|REST API call| AI[Claude API - Anthropic]
    AUTH -.->|user session| FE
    DB -.->|quiz attempts, user data| FE
    AI -.->|generated question JSON| FE
```

## 3. Data Flow / Request Lifecycle — Quiz Session

```mermaid
sequenceDiagram
    participant User
    participant React App
    participant Firebase Auth
    participant Claude API
    participant Firestore

    User->>React App: Selects topic, starts quiz
    React App->>Claude API: generateQuestion(topic, difficulty)
    Claude API-->>React App: {question, options, answer, difficulty}
    React App-->>User: Renders question
    User->>React App: Selects an answer
    React App->>React App: Check answer, update score & difficulty
    React App->>Claude API: generateQuestion(topic, newDifficulty)
    Note over React App: Repeats for N questions (default 10)
    React App->>Firestore: Save quiz attempt (on completion)
    React App-->>User: Show summary + updated dashboard
```

## 4. Auth Lifecycle

```mermaid
sequenceDiagram
    participant User
    participant React App
    participant Supabase Auth

    User->>React App: Enters email + password (Signup)
    React App->>Supabase Auth: supabase.auth.signUp()
    Supabase Auth-->>React App: user object + session token
    React App-->>User: Redirect to Topics (authenticated)
    Note over React App: On every load, onAuthStateChange() listener checks session
    User->>React App: Refreshes page
    React App->>Supabase Auth: onAuthStateChange() fires
    Supabase Auth-->>React App: Existing session restored
```

## 5. AI Interaction Detail

- Trigger: start of quiz, and after every answered question.
- Input: `{ topic: string, difficulty: "easy" | "medium" | "hard" }`
- Prompt template requests strict JSON output: `{ question, options: [4 strings], correctAnswer, difficulty }`.
- Output is parsed client-side; malformed responses trigger one retry, then a friendly error state.
- No conversation history is sent — each question generation is a stateless, single-turn request to the Gemini API.

## 6. External Services

| Service | Purpose | Free tier limits to be aware of |
|---|---|---|
| Supabase Auth | User accounts | Free tier: 50K monthly active users — far more than needed |
| Supabase (Postgres) | Data storage | Free tier: 500MB database, no card required — far more than needed |
| Firebase Hosting | Static hosting | Free tier: 10GB storage, 360MB/day transfer — sufficient, no card required |
| Anthropic Claude API | ~~Quiz question generation~~ (replaced Day 3 — see decision log) | N/A |
| Google Gemini API | Quiz question generation | Free tier: generous per-minute/per-day request limits — sufficient for capstone-scale use |

**Note:** Supabase free projects pause automatically after 7 days of inactivity (easily resumed with one click in the dashboard) — worth knowing if you return to the project after a break.

## 7. Risk Notes (carried from PRD, refined today)

- **AI API key exposure (client-side):** Accepted risk for v1.0, documented above. No production/paid-tier mitigation planned for this capstone.
- **AI response reliability:** Mitigated via strict prompt formatting + one retry + graceful error UI (per Day 5 blueprint).
- **Firestore security:** Read/write rules must restrict all `quizAttempts` documents to `request.auth.uid == resource.data.userId` — implemented Day 7, verified Day 9–10.
