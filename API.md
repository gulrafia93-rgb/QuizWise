# QuizWise — API Design

QuizWise has no custom REST backend — "endpoints" below are Firebase SDK calls plus one
external AI API call, documented in the same structure as REST endpoints for clarity.
No implementation in this document — design only.

---

### `signUp(email, password)`
- **Purpose:** Create a new user account
- **Request:** `{ email: string, password: string }`
- **Response:** Firebase user object (`uid`, `email`)
- **Auth:** None (public)
- **Validation:** Valid email format; password ≥ 6 characters (Firebase Auth minimum)
- **Errors:** `auth/email-already-in-use`, `auth/weak-password`, `auth/invalid-email`

### `logIn(email, password)`
- **Purpose:** Authenticate an existing user
- **Request:** `{ email: string, password: string }`
- **Response:** Firebase user object + active session
- **Auth:** None (public)
- **Validation:** Non-empty email and password fields
- **Errors:** `auth/user-not-found`, `auth/wrong-password`, `auth/invalid-email`

### `logOut()`
- **Purpose:** End the current session
- **Request:** none
- **Response:** none
- **Auth:** Requires a logged-in user
- **Validation:** none
- **Errors:** none expected (rare network error only)

### `generateQuestion(topic, difficulty)`
- **Purpose:** Request one AI-generated multiple-choice question
- **Request:** `{ topic: string, difficulty: "Easy" | "Medium" | "Hard" }`
- **Response:** `{ question: string, options: string[4], correctAnswer: string, difficulty: string }`
- **Auth:** Requires a logged-in user (checked client-side before calling)
- **Validation:** `topic` non-empty and sanitized before insertion into the prompt; `difficulty` must be one of the three valid tiers
- **Errors:** AI timeout (retry once, then friendly error), malformed/non-JSON response (retry once, then friendly error)

### `saveQuizAttempt(attempt)`
- **Purpose:** Persist a completed quiz to Firestore
- **Request:** `{ userId: string, topic: string, score: number, totalQuestions: number, difficultyReached: string }`
- **Response:** New Firestore document ID
- **Auth:** Requires a logged-in user; `userId` in the request must equal `request.auth.uid`
- **Validation:** `score` ≤ `totalQuestions`; `difficultyReached` is a valid tier
- **Errors:** `permission-denied` (security rule violation), network failure

### `getQuizAttempts(userId)`
- **Purpose:** Fetch a user's quiz history for the dashboard
- **Request:** `{ userId: string }`
- **Response:** Array of quiz attempt documents, sorted by `completedAt` descending
- **Auth:** Requires a logged-in user; can only query own `userId`
- **Validation:** none beyond auth check
- **Errors:** `permission-denied` if querying another user's `userId`

---

## Authorization Model

There is no traditional backend authorization layer. Instead, **Firestore Security Rules**
enforce that a user can only read/write `quizAttempts` documents where
`resource.data.userId == request.auth.uid`. This is the actual access-control boundary for
the app and must be configured during Day 3 setup, before any real user data is written.
