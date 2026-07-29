# QuizWise — Project Structure

> **Updated Day 3:** `firebase.js` replaced with `supabase.js`; `quizAttemptsService.js` now talks to Supabase instead of Firestore. See ARCHITECTURE.md decision log.

## Folder Structure

```
QuizWise/
├── public/                      # Static assets (favicon, etc.)
├── src/
│   ├── assets/                  # Images, logos
│   ├── components/              # Reusable UI pieces used across pages
│   │   ├── Header.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── PublicRoute.jsx      # Redirects logged-in users away from Login/Signup (added Day 4)
│   │   ├── ErrorBoundary.jsx    # Catches runtime errors app-wide (added Day 8)
│   │   ├── QuestionCard.jsx
│   │   ├── DifficultyBadge.jsx  # Colored Easy/Medium/Hard badge (added Day 6)
│   │   ├── Footer.jsx           # Challenge attribution footer, on every screen (added Day 6)
│   │   └── ProgressChart.jsx    # Recharts line chart for dashboard (added Day 7)
│   ├── context/
│   │   ├── AuthContext.jsx      # Global auth state (current user, loading)
│   │   └── ThemeContext.jsx     # Dark/light theme state, persisted to localStorage (added Day 8)
│   ├── pages/                   # One file per screen (matches UI-WIREFRAMES.md)
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Topics.jsx
│   │   ├── Quiz.jsx
│   │   ├── QuizSummary.jsx
│   │   ├── Dashboard.jsx
│   │   └── NotFound.jsx         # 404 page (added Day 8)
│   ├── services/                # All external calls live here — nothing else touches Supabase/AI directly
│   │   ├── aiService.js         # generateQuestion()
│   │   ├── quizAttemptsService.js # saveQuizAttempt(), getQuizAttempts()
│   │   ├── questionHistoryService.js # localStorage-based seen-question tracking, prevents repeats (added Day 8)
│   │   └── pdfService.js        # PDF text extraction, lazy-loaded only when needed (added Day 8, code-split Day 9)
│   ├── supabase.js              # Supabase client init/config
│   ├── App.jsx                  # Route definitions
│   └── main.jsx                 # App entry point
├── .env                         # Local secrets (Supabase URL/key, AI API key) — never committed
├── .env.example                 # Template showing required env vars, safe to commit
├── .gitignore
├── ARCHITECTURE.md
├── SCHEMA.md
├── API.md
├── UI-WIREFRAMES.md
├── PROJECT-STRUCTURE.md
├── SETUP.md
├── ENVIRONMENT.md
├── README.md
├── LICENSE                      # MIT license (added Day 9)
└── package.json
```

## Why This Structure

- **`pages/` mirrors the screen flow 1:1** — anyone (including a fresh AI assistant on a future day) can match a wireframe in `UI-WIREFRAMES.md` to its exact file without guessing.
- **`services/` isolates all external calls.** Every Supabase and Claude API call goes through `aiService.js` or `quizAttemptsService.js` — pages and components never call the SDK directly. This means Day 5's AI integration and Day 7's data persistence are self-contained changes that don't ripple through the UI layer.
- **`components/` holds only things reused across 2+ pages** (or clearly reusable pieces like `QuestionCard`). Nothing screen-specific lives here — that goes in `pages/`.
- **`context/AuthContext.jsx`** is the single source of truth for "who is logged in," consumed by `ProtectedRoute` and any page/component that needs the current user.
- **Flat, type-based structure (not feature folders)** is the right call at this scale — 6 screens and ~10 components don't justify feature-based nesting, and a flatter structure is faster to navigate in a 1–2 hr/day build.
- **Root-level `.md` docs stay in the repo root** so they're the first thing visible on GitHub — reinforces the portfolio value of clear documentation.

## Where Future Code Lands (by day)

| Day | Adds to |
|---|---|
| Day 3 | Full skeleton above (empty pages, routing, `supabase.js` config) |
| Day 4 | `AuthContext.jsx` (real signUp/signIn/signOut), `PublicRoute.jsx`, real `Login.jsx`/`Signup.jsx` logic |
| Day 5 | `aiService.js` (Gemini integration), `QuestionCard.jsx`, real `Topics.jsx`/`Quiz.jsx` (question display only) |
| Day 6 | `Quiz.jsx` (full session logic), `QuizSummary.jsx`, `DifficultyBadge.jsx`, `Footer.jsx`, `QuestionCard.jsx` (answer feedback), `App.jsx` (footer layout) |
| Day 7 | `quizAttemptsService.js`, `Dashboard.jsx`, `ProgressChart.jsx`, `Header.jsx` (real nav), plus UI/UX polish across Login, Signup, Topics, QuizSummary, Dashboard |
| Day 8 | Styling only, across all existing files, plus `Header.jsx` |
| Day 8 | `ErrorBoundary.jsx`, `NotFound.jsx`, `ThemeContext.jsx`, `questionHistoryService.js`, `pdfService.js`; updates to `aiService.js`, `Topics.jsx`, `Quiz.jsx`, `App.jsx`, `main.jsx`, all pages/components (dark mode + theme) |
| Day 9 | Code-splitting for `pdfService.js`, `index.html` (SEO/meta), `README.md`, `LICENSE`, `package.json` metadata |
| Day 10 | No new files — deployment config only |
