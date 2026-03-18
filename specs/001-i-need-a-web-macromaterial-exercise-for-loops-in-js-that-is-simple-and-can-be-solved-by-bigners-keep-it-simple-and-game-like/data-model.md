# Data Model: Beginner JS Loop Exercise (Client-Side State)

## Entities

### Challenge
- `id`: string
- `title`: string
- `description`: string
- `goal`: string
- `expectedOutput`: string
- `hint`: string

### Attempt
- `inputAnswer`: string
- `isCorrect`: boolean
- `message`: string
- `timestamp`: datetime

### UserProgress
- `attempts`: number
- `successCount`: number
- `currentMessage`: string

## State transitions
- Start: Create `Challenge` and initialize `UserProgress`.
- Submit: Create `Attempt` from user input, validate, update `UserProgress`.
- Success: Set `currentMessage` to success badge text and increment `successCount`.
- Retry: Keep challenge, increment `attempts`, update feedback.
- Restart: Reset progress to initial state.
