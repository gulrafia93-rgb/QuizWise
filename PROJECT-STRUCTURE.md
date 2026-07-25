# QuizWise — Project Structure

## Folder Structure (finalized for Day 3 setup)

```
QuizWise/
├── public/                      # Static assets (favicon, etc.)
├── src/
│   ├── assets/                  # Images, logos
│   ├── components/              # Reusable UI pieces used across pages
│   │   ├── Header.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── QuestionCard.jsx
│   │   ├── DifficultyBadge.jsx
│   │   └── ProgressChart.jsx
│   ├── context/
│   │   └── AuthContext.jsx      # Global auth state (current user, loading)
│   ├── pages/                   # One file per screen (matches UI-WIREFRAMES.md)
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Topics.jsx
│   │   ├── Quiz.jsx
│   │   ├── QuizSummary.jsx
│   │   └── Dashboard.jsx
│   ├── services/                # All external calls live here — nothing else touches Firebase/AI directly
│   │   ├── aiService.js         # generateQuestion()
│   │   └── quizAttemptsService.js # saveQuizAttempt(), getQuizAttempts()
│   ├── firebase.js              # Firebase SDK init/config
│   ├── App.jsx                  # Route definitions
│   └── main.jsx                 # App entry point
├── .env                         # Local secrets (Firebase config, AI API key) — never committed
├── .env.example                 # Template showing required env vars, safe to commit
├── .gitignore
├── ARCHITECTURE.md
├── SCHEMA.md
├── API.md
├── UI-WIREFRAMES.md
├── PROJECT-STRUCTURE.md
├── README.md
└── package.json
```

## Why This Structure

- **`pages/` mirrors the screen flow 1:1** — anyone (including a fresh AI assistant on a future day) can match a wireframe in `UI-WIREFRAMES.md` to its exact file without guessing.
- **`services/` isolates all external calls.** Every Firebase and Claude API call goes through `aiService.js` or `quizAttemptsService.js` — pages and components never call the SDK directly. This means Day 5's AI integration and Day 7's data persistence are self-contained changes that don't ripple through the UI layer.
- **`components/` holds only things reused across 2+ pages** (or clearly reusable pieces like `QuestionCard`). Nothing screen-specific lives here — that goes in `pages/`.
- **`context/AuthContext.jsx`** is the single source of truth for "who is logged in," consumed by `ProtectedRoute` and any page/component that needs the current user.
- **Flat, type-based structure (not feature folders)** is the right call at this scale — 6 screens and ~10 components don't justify feature-based nesting, and a flatter structure is faster to navigate in a 1–2 hr/day build.
- **Root-level `.md` docs stay in the repo root** so they're the first thing visible on GitHub — reinforces the portfolio value of clear documentation.

## Where Future Code Lands (by day)

| Day | Adds to |
|---|---|
| Day 3 | Full skeleton above (empty pages, routing, Firebase config) |
| Day 4 | `AuthContext.jsx`, `ProtectedRoute.jsx`, real `Login.jsx`/`Signup.jsx` logic |
| Day 5 | `aiService.js`, `QuestionCard.jsx`, real `Topics.jsx`/`Quiz.jsx` (question display only) |
| Day 6 | `Quiz.jsx` (full session logic), `QuizSummary.jsx`, `DifficultyBadge.jsx` |
| Day 7 | `quizAttemptsService.js`, `Dashboard.jsx`, `ProgressChart.jsx` |
| Day 8 | Styling only, across all existing files, plus `Header.jsx` |
| Day 9 | Bug fixes wherever found, `README.md` |
| Day 10 | No new files — deployment config only |
