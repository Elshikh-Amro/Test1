# Feature Specification: Beginner JS Loop Game Exercise

**Feature Branch**: `001-i-need-a-web-macromaterial-exercise-for-loops-in-js-that-is-simple-and-can-be-solved-by-bigners-keep-it-simple-and-game-like`  
**Created**: 2026-03-18  
**Status**: Draft  
**Input**: User description: "i need a web macromaterial exercise for loops in js that is simple and can be solved by bigners keep it simple and game like"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Start the loop game (Priority: P1)

As a beginner student, I want to open a simple web exercise page and see a game-like loop challenge with instructions and input fields so I can practice for loops in JavaScript.

**Why this priority**: This is the core onboarding experience; without it, there is no usable exercise.

**Independent Test**: Load the exercise page and verify challenge text, input field, button, and progress display are visible.

**Acceptance Scenarios**:
1. **Given** the student opens the exercise page, **When** the page loads, **Then** the page shows a short challenge story, the required loop output format, an input area, and a "Check Answer" button.
2. **Given** the page has loaded, **When** the student clicks "Restart", **Then** the challenge resets and the student can try again.

---

### User Story 2 - Validate loop answer and show immediate feedback (Priority: P2)

As a beginner student, I want the exercise to accept my loop-generated output and immediately tell me if it's correct or not so I can learn quickly.

**Why this priority**: Instant feedback is essential for learning and keeps the exercise game-like.

**Independent Test**: Enter test input and verify the system shows correct/incorrect feedback text and keeps score of attempts.

**Acceptance Scenarios**:
1. **Given** a challenge is active, **When** the student submits an answer, **Then** the page displays "Correct!" for correct output or "Try again" for incorrect output.
2. **Given** a wrong answer, **When** the student corrects and resubmits, **Then** the page updates to "Correct!" and increments success count.

---

### User Story 3 - Show loop hints and success badge (Priority: P3)

As a beginner student, I want a short hint for loop syntax and a success badge when I complete the challenge so I feel encouraged.

**Why this priority**: Improves motivation and supports learners who need just-in-time guidance.

**Independent Test**: Click hint button and verify hint text appears; complete challenge and verify success badge appears.

**Acceptance Scenarios**:
1. **Given** a challenge is active, **When** the student clicks "Need a hint?", **Then** a simple hint message about `for` loops appears.
2. **Given** the student submits a correct answer, **When** they succeed, **Then** the page shows a visual success badge and text "Great job!".

---

### Edge Cases

- Student enters non-numeric or empty answer (boundary condition): show validation message and do not crash.
- Student enters valid format but wrong sequence (error scenario): show "Try again" and allow retry.
- Student refreshes page mid-game: preserve initial challenge state by reloading same challenge in this session.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The web exercise must present a beginner loop challenge statement and expected output format.
- **FR-002**: Students must be able to enter an answer (text or list) and submit it for validation.
- **FR-003**: The system must validate input and show immediate feedback: correct/incorrect/hint.
- **FR-004**: The system must allow retry and restart of the challenge without losing the basic game state.
- **FR-005**: The page must include a lightweight hint section explaining `for` loop structure.

### Key Entities *(include if feature involves data)*

- **Challenge**: Represents the current loop exercise (title, instructions, correct output, hint text).
- **Attempt**: Represents a student try (submitted text, result pass/fail, timestamp).
- **User Progress**: Represents immediate game stats (attempts count, successes) held in page state.

## Dependencies & Assumptions

- This feature assumes a modern browser environment supporting ES6 and standard DOM APIs.
- This feature assumes the user can open `web/index.html` in a static server or local file system.
- No backend or database is required; all state is in client-side JS.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A beginner can load the page and see the loop challenge within 3 seconds.
- **SC-002**: The system gives correct/incorrect feedback in under 1 second after submission.
- **SC-003**: At least 90% of test users in a quick sample can complete the exercise in 3 retries or fewer.
- **SC-004**: The page handles invalid inputs gracefully (no errors shown to user) and continues accepting retries.
