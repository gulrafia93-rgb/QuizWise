# QuizWise — Database Schema (Firestore)

## Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ QUIZ_ATTEMPTS : has
    USERS {
        string uid PK
        string email
        timestamp createdAt
    }
    QUIZ_ATTEMPTS {
        string id PK
        string userId FK
        string topic
        number score
        number totalQuestions
        string difficultyReached
        timestamp completedAt
    }
```

## Collections

### `users` (optional — Firebase Auth already stores core identity)
| Field | Type | Notes |
|---|---|---|
| uid | string (PK) | Matches Firebase Auth uid |
| email | string | From Auth |
| createdAt | timestamp | Account creation time |

Only needed if we want to query user metadata beyond what Auth's SDK exposes client-side.
Can be skipped entirely for v1.0 if Auth alone is sufficient — decide during Day 4 implementation.

### `quizAttempts`
| Field | Type | Notes |
|---|---|---|
| id | string (PK) | Auto-generated Firestore document ID |
| userId | string (FK → users.uid) | Owner of this attempt; required, never null |
| topic | string | Topic the user quizzed on |
| score | number | Correct answers count |
| totalQuestions | number | Fixed at 10 for v1.0 |
| difficultyReached | string | One of: Easy, Medium, Hard |
| completedAt | timestamp | When the quiz was finished |

**Constraints (enforced by Firestore Security Rules, not schema):**
- `score` ≤ `totalQuestions`
- `difficultyReached` ∈ {Easy, Medium, Hard}
- `userId` must equal `request.auth.uid` on both read and write (no cross-user access)

**Indexes:** composite index on `userId` (ascending) + `completedAt` (descending) to power the
dashboard's "most recent first" query.

## PRD Validation

| PRD User Story | Supported By |
|---|---|
| Sign up / log in | Firebase Auth (no Firestore doc required) |
| Pick a topic | Session-only state, no storage needed |
| Adaptive quiz | Session-only state, no storage needed |
| Score / progress tracking | `quizAttempts` collection |
| Progress dashboard | Query on `quizAttempts` filtered by `userId` |

No PRD requirement is unsupported. No data is stored beyond what's needed for v1.0 scope.
