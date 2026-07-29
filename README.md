# QuizWise

AI-powered adaptive quiz app for exam prep — built as a 10-day capstone for the AB Talks 60-Day Claude AI Challenge.

**Live app:** https://quizwise-1e1cc.web.app

## What it does

Pick a topic (or paste/upload your own notes), and QuizWise generates an AI quiz on the spot. Question difficulty adapts in real time based on your answers — get one right, it gets harder; get one wrong, it gets easier. Every attempt is saved to your personal dashboard so you can track progress over time.

## Features

- Email/password authentication
- AI-generated multiple-choice questions (topic or your own notes/PDF)
- Adaptive difficulty engine (Easy / Medium / Hard)
- User-selectable starting difficulty
- No-repeat question history per topic
- Progress dashboard with score history and trend chart
- Dark/light theme toggle
- Fully responsive, accessible UI

## Tech Stack

- **Frontend:** React (Vite), React Router, Tailwind CSS
- **Backend:** Supabase (Auth + Postgres)
- **AI:** Google Gemini API
- **Charts:** Recharts
- **Hosting:** Firebase Hosting

## Getting Started

```bash
git clone https://github.com/gulrafia93-rgb/QuizWise.git
cd QuizWise
npm install
```

Create a `.env` file in the project root (see `.env.example` for the required variables):

VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GEMINI_API_KEY=your_gemini_api_key


Run locally:

```bash
npm run dev
```

Full setup details (Supabase table creation, security rules, getting API keys) are in `SETUP.md`.

## Project Documentation

- `PRD_QuizWise.docx` — Product Requirements Document
- `ARCHITECTURE.md` — System design, tech stack decisions, decision log
- `SCHEMA.md` — Database schema
- `API.md` — Data operations reference
- `UI-WIREFRAMES.md` — Screen flow and wireframes
- `PROJECT-STRUCTURE.md` — Folder structure and rationale
- `SETUP.md` / `ENVIRONMENT.md` — Setup and environment variable guide
- `DAY3-SUMMARY.md` through `DAY9-SUMMARY.md` — Daily build logs

## License

MIT — see `LICENSE`.

---

Built  as part of the AB Talks 60-Day Claude AI Challenge.