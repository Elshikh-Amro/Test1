# Test1 - Beginner JS Loop Exercise

## Live Demo
The web exercise is deployed on GitHub Pages:

https://Elshikh-Amro.github.io/Test1/

## What this project is
This repository contains a beginner-friendly JavaScript loop learning exercise built as a small static web app. It includes:

- A game-like challenge page that asks learners to compute output from a `for` loop.
- Immediate feedback on answer correctness.
- Hints and progress tracking.
- Multiple challenges with a `Next Challenge` button.
- Full feature specification and planning artifacts in `/specs/`.

## How it was built (step-by-step)

1. **Initialize feature spec**
   - Used Spec Kit commands to create a new feature branch and spec skeleton.
   - Wrote a complete spec in `specs/001-.../spec.md` with user stories, functional requirements, entities, and success criteria.

2. **Created plan and docs**
   - Generated and edited `plan.md`, `research.md`, `data-model.md`, `quickstart.md`, and `tasks.md` under feature directory.
   - Added a specification quality checklist in `specs/.../checklists/requirements.md` and validated completeness.

3. **Implemented static web app**
   - Added `web/index.html`, `web/styles.css`, and `web/script.js`.
   - Implemented challenge UI, answer validation, hint system, restart, progress tracking, and multi-challenge navigation.

4. **Tested locally**
   - Ran `python -m http.server 8000` and verified the app in browser at `http://localhost:8000/web/index.html`.
   - Confirmed the challenge content, answer checking, and navigation behavior worked.

5. **Committed and pushed**
   - Committed feature changes and pushed to GitHub.
   - Added remote and pushed branch.

6. **Deployed to GitHub Pages**
   - Used `git subtree push --prefix web origin gh-pages` to deploy static `web/` folder.
   - Confirmed site is live at `https://Elshikh-Amro.github.io/Test1/`.

## What is included in this repo

- `web/` - The static web challenge app.
- `specs/001-...` - Full Specs, Plan, Research, Data Model, Quickstart, Tasks, and Checklist for this feature.
- `.specify/` - Spec Kit tooling state and templates.

## How to run locally

1. Clone repository.
2. In project root, run:
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000/web/index.html`.

## How to update or extend exercises

1. Edit `web/script.js` and add new objects to the `exercises` array.
2. Update challenge `code`, `expected`, and `hint`.
3. Save and refresh the browser.

## Contact
For questions or improvements, open an issue or submit a pull request on GitHub.
