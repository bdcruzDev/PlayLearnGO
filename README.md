# PlayLearn Go

A lightweight, dependency-free English practice application built with vanilla JavaScript. PlayLearn Go runs entirely in the browser and stores progress locally with `localStorage`, making it suitable for static hosting on GitHub Pages.

**Español:** Aplicación web ligera para practicar inglés, desarrollada con JavaScript vanilla y almacenamiento local del navegador.

## Highlights

- 63 verbs with present, continuous, and past forms
- 84 grammar exercises across Present Simple, Present Continuous, and Past Simple
- Multiple practice modes: selection, reorder, cloze, matching, recall, and tense matrix
- Local profiles, XP, streaks, records, mistake reviews, and achievements
- Light and dark themes
- Optional Web Speech pronunciation and Web Audio effects
- Full progress and custom data import/export in JSON format
- Responsive interface with no build step or third-party runtime dependencies

## Requirements

No installation or build tools are required.

You only need:

- A modern browser with `localStorage`, Web Audio, or Speech Synthesis support
- Optional: VS Code Live Preview or a local HTTP server for development

## Run Locally

Open `index.html` directly in your browser. This is sufficient for normal local use.

For development, you may optionally use VS Code's built-in browser preview or a preview extension.

## Deploy to GitHub Pages

1. Push the project contents to a GitHub repository.
2. Open **Settings > Pages**.
3. Select the repository branch and the `/` project root.
4. Save the configuration and open the generated GitHub Pages URL.

No build, compilation, package installation, or server is required. The entry point is `index.html`.

## Project Structure

```text
PlayLearnGO/
├── index.html
├── assets/
│   └── styles/
│       └── main.css
├── src/
│   ├── core/
│   │   ├── app.js
│   │   ├── data-loader.js
│   │   ├── effects.js
│   │   ├── storage.js
│   │   └── utils.js
│   ├── data/
│   │   └── catalogs.js
│   └── features/
│       ├── achievements.js
│       ├── progress-views.js
│       ├── quiz-engine.js
│       ├── session-service.js
│       ├── settings-controller.js
│       └── verb-questions.js
└── docs/
    └── architecture.md
```

## Architecture

`App` is the public application orchestrator. It maintains shared state and exposes the API used by the existing HTML handlers through `window.App`.

Specialized responsibilities are delegated to focused modules:

- `core/storage.js` manages versioned browser persistence.
- `core/data-loader.js` loads, normalizes, and audits catalog data.
- `core/effects.js` encapsulates Web Audio and confetti effects.
- `core/utils.js` provides pure reusable helpers.
- `features/session-service.js` creates and retries practice sessions.
- `features/quiz-engine.js` validates answers, updates XP and lives, and completes lessons.
- `features/verb-questions.js` generates every verb practice submode.
- `features/achievements.js` evaluates achievement unlock conditions.
- `features/progress-views.js` renders achievements, records, charts, and history.
- `features/settings-controller.js` manages profile, goals, notifications, backups, and JSON editing.

Detailed design decisions are documented in [docs/architecture.md](docs/architecture.md).

## Data and Local Persistence

Progress and custom content are stored in the browser. The main state key is:

```text
playlearn_go_state_v1
```

Additional custom-data keys include:

```text
playlearn_go_verbs
playlearn_go_exercises
```

No user information is sent to a server. Clearing browser storage removes the local profile, progress, and custom catalog changes. Users can export full progress or individual JSON catalogs from the in-app tools.

## Development Guide

### Adding a Verb

Add or update an entry in `src/data/catalogs.js`. A verb should include:

- `id`
- `base`
- `thirdPerson`
- `continuous`
- `past`
- `meaningEs`
- `meaningContinuousEs`
- `meaningPastEs`
- `isRegular`
- `type`
- `example`

Keep verb data consistent with the existing catalog before editing generated question logic.

### Adding an Exercise

Add an exercise to `DEFAULT_EXERCISES` in `src/data/catalogs.js`. Include a unique `id`, module, structure, exercise kind, prompt, and a clear expected answer.

Supported existing exercise kinds include:

- `choice`
- `structure`
- `reorder`
- `cloze`
- `pairs`
- `recall`
- `tense_matrix`

### Adding a Feature

Place feature-specific behavior inside `src/features/`. Keep modules focused on one responsibility and expose a small public object or function to `App`.

## Code Conventions

- Use plain, modern JavaScript supported by current browsers.
- Keep HTML handlers compatible with `window.App` unless the application is migrated to modules with an explicit bundler.
- Separate data, browser persistence, UI rendering, session state, and validation rules.
- Use clear names and short comments for non-obvious behavior.
- Preserve existing `localStorage` keys or provide a migration before changing their format.
- Do not introduce runtime dependencies unless they reduce substantial implementation risk.
- Add or update relevant documentation alongside architectural changes.

## Browser Compatibility

PlayLearn Go targets modern Chromium, Firefox, and Safari releases. Speech synthesis, notifications, and Web Audio availability may vary by browser and operating system.

## License

Add a license file before publishing or distributing the project publicly.
