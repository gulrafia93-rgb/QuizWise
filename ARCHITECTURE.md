# QuizWise — Architecture

Day 2 deliverable. Source of truth for system design, alongside `SCHEMA.md`, `API.md`, `UI-WIREFRAMES.md`, and `PROJECT-STRUCTURE.md`.

## 1. Tech Stack (Finalized)

| Layer | Choice | Why |
|---|---|---|
| Frontend | React (Vite) | Matches job-search target stack; fast local dev |
| Routing | React Router | Standard, lightweight |
| Styling | Tailwind CSS | Fast, consistent styling |
| Backend | Firebase (client SDK only, no Cloud Functions) | No server to manage or deploy |
| Database | Firebase Firestore | Free tier, integrates natively with Firebase Auth |
| Authentication | Firebase Authentication (Email/Password) | Free, minimal code, secure |
| AI API | Anthropic Claude API (Claude Haiku) | Reliable structured JSON output, low cost |
| Hosting | Firebase Hosting | Free tier, single CLI deploy command |
| Charting | Recharts | Lightweight, React-native |
| Version control | Git + GitHub | Already set up (`gulrafia93-rgb/QuizWise`) |

**Decision log (Day 2):**
- Considered routing the Claude API call through a Firebase Cloud Function to hide the API key server-side. Rejected because Cloud Functions require upgrading to Firebase's Blaze (pay-as-you-go) plan, which requires adding a billing method — conflicts with the "no paid tools" constraint from the PRD. **Decision: call the Claude API directly from the client.** The API key will be present in client-side code. This is an accepted, documented risk for a capstone-scale demo app with no payment or sensitive data — mitigated by keeping usage light and not widely publicizing the raw key. Revisit for any post-capstone v2 with real users.

## 2. Component Diagram

```mermaid
flowchart TD
    U[User Browser] -->|HTTPS| FE[React App - Firebase Hosting]
    FE -->|Auth SDK calls| AUTH[Firebase Authentication]
    FE -->|Firestore SDK calls| DB[(Firestore Database)]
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
    participant Firebase Auth

    User->>React App: Enters email + password (Signup)
    React App->>Firebase Auth: createUserWithEmailAndPassword()
    Firebase Auth-->>React App: user object + session token
    React App-->>User: Redirect to Topics (authenticated)
    Note over React App: On every load, onAuthStateChanged() listener checks session
    User->>React App: Refreshes page
    React App->>Firebase Auth: onAuthStateChanged() fires
    Firebase Auth-->>React App: Existing session restored
```

## 5. AI Interaction Detail

- Trigger: start of quiz, and after every answered question.
- Input: `{ topic: string, difficulty: "easy" | "medium" | "hard" }`
- Prompt template requests strict JSON output: `{ question, options: [4 strings], correctAnswer, difficulty }`.
- Output is parsed client-side; malformed responses trigger one retry, then a friendly error state.
- No conversation history is sent — each question generation is a stateless, single-turn request.

## 6. External Services

| Service | Purpose | Free tier limits to be aware of |
|---|---|---|
| Firebase Authentication | User accounts | Generous free tier, no realistic risk at capstone scale |
| Firebase Firestore | Data storage | Free tier: 50K reads/20K writes per day — far more than needed |
| Firebase Hosting | Static hosting | Free tier: 10GB storage, 360MB/day transfer — sufficient |
| Anthropic Claude API | Quiz question generation | Usage-based; keep quiz length reasonable (10 questions/session) to control usage |

## 7. Risk Notes (carried from PRD, refined today)

- **AI API key exposure (client-side):** Accepted risk for v1.0, documented above. No production/paid-tier mitigation planned for this capstone.
- **AI response reliability:** Mitigated via strict prompt formatting + one retry + graceful error UI (per Day 5 blueprint).
- **Firestore security:** Read/write rules must restrict all `quizAttempts` documents to `request.auth.uid == resource.data.userId` — implemented Day 7, verified Day 9–10.
