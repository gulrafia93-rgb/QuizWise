# QuizWise — UI & User Flow

## User Flow Diagram

```mermaid
flowchart TD
    A[Landing / Login] -->|New user| B[Signup]
    A -->|Existing user| C[Topics]
    B --> C
    C -->|Pick topic + start| D[Quiz Session]
    D -->|Answer loop, N questions| D
    D -->|Quiz complete| E[Quiz Summary]
    E -->|Take another quiz| C
    E -->|View progress| F[Dashboard]
    F -->|Start new quiz| C
    F -->|Logout| A
```

## Screen Flow & Purpose

| Screen | Purpose | Reachable From |
|---|---|---|
| Login | Authenticate existing user | Landing, logout redirect |
| Signup | Create new account | Login screen link |
| Topics | Choose subject + start a quiz | Post-login, Dashboard, Quiz Summary |
| Quiz Session | Take the adaptive quiz | Topics |
| Quiz Summary | Show results of a completed quiz | End of Quiz Session |
| Dashboard | View progress history | Nav header (all authenticated screens), Quiz Summary |

Every screen exists to serve exactly one PRD feature — no screen is decorative or speculative.

## Low-Fidelity Wireframes

### Login
```
┌─────────────────────────────┐
│  QuizWise                    │
│                               │
│  Email    [______________]   │
│  Password [______________]   │
│                               │
│         [   Log In   ]       │
│                               │
│  New here? Sign up →         │
└─────────────────────────────┘
```

### Signup
```
┌─────────────────────────────┐
│  QuizWise                    │
│                               │
│  Email    [______________]   │
│  Password [______________]   │
│  Confirm  [______________]   │
│                               │
│         [  Sign Up  ]        │
│                               │
│  Already have an account?    │
│  Log in →                    │
└─────────────────────────────┘
```

### Topics
```
┌─────────────────────────────┐
│  QuizWise         [Logout]   │
│─────────────────────────────│
│  What do you want to study?  │
│  [ Type any topic...      ]  │
│                               │
│  Or pick a suggestion:       │
│  [Biology] [History] [React] │
│  [Chemistry] [Math]          │
│                               │
│        [  Start Quiz  ]      │
└─────────────────────────────┘
```

### Quiz Session
```
┌─────────────────────────────┐
│  QuizWise         [Logout]   │
│─────────────────────────────│
│  Q4/10        Score: 3   [Medium]│
│                               │
│  What is the powerhouse of   │
│  the cell?                   │
│                               │
│  [ ] Nucleus                 │
│  [ ] Mitochondria             │
│  [ ] Ribosome                 │
│  [ ] Golgi apparatus           │
└─────────────────────────────┘
```

### Quiz Summary
```
┌─────────────────────────────┐
│  QuizWise         [Logout]   │
│─────────────────────────────│
│        Quiz Complete!         │
│                               │
│   Topic: Biology              │
│   Score: 7 / 10               │
│   Highest difficulty: Hard    │
│                               │
│  [Take Another Quiz] [Dashboard]│
└─────────────────────────────┘
```

### Dashboard
```
┌─────────────────────────────┐
│  QuizWise         [Logout]   │
│─────────────────────────────│
│  Your Progress                │
│                               │
│  [ Line chart: score % over  │
│    recent attempts ]          │
│                               │
│  Recent Attempts              │
│  Biology     7/10   Hard  •7/25│
│  History     5/10   Medium•7/24│
│  React       9/10   Hard  •7/23│
│                               │
│        [ Start New Quiz ]     │
└─────────────────────────────┘
```

## Navigation Rules

- Unauthenticated users can only reach Login and Signup; any other route redirects to Login.
- Authenticated users see a persistent header (logo + Logout) on every screen except Login/Signup.
- Mid-quiz navigation away (back button, refresh) is allowed to fail gracefully — quiz progress is not recoverable (out of scope for v1.0), but the app must not crash.
