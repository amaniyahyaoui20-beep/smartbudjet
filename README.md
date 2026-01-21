
# SmartBudget

SmartBudget is a client-side personal finance web app that helps users track income, expenses, categories and receive AI-driven budgeting advice. It's a lightweight SPA built with Vite, React and local persistence (IndexedDB via Dexie).

This README is written for a new developer onboarding on the project — it explains the architecture, how to run and develop locally, where key logic lives, and how the AI integration works.

## Quick Start

- Install dependencies:

```bash
npm install
```

- Run dev server:

```bash
npm run dev
```

- Build for production:

```bash
npm run build
```

- Preview build locally:

```bash
npm run preview
```

## Environment variables

Create a `.env` file at project root (Vite reads `import.meta.env`) to configure optional AI credentials:

```env
# API key for Gemini / Google GenAI SDK (optional)
VITE_GEMINI_API_KEY=your_api_key_here

# Preferred model name (optional). Defaults to gemini-3-flash-preview in code.
VITE_GEMINI_MODEL=gemini-3-flash-preview

# Optional fallback model if the configured model is unsupported
VITE_GEMINI_FALLBACK_MODEL=gemini-3-flash-preview
```

If `VITE_GEMINI_API_KEY` is not present or the app is offline, the AI assistant falls back to a deterministic mock response generator so the chat UI still works.

## Project structure (important files)

- `src/main.jsx` — App entry; mounts React root and global toaster.
- `src/App.jsx` — Main shell, routing, navigation and theme provider.
- `src/pages/` — Route pages. Key pages:
	- `Advice.jsx` — AI chat UI and stats cards.
	- `Dashboard.jsx` — Main dashboard of charts and summaries.
	- `AddExpense.jsx`, `History.jsx`, `Statistics.jsx`, `Settings.jsx` — other pages.
- `src/components/` — Reusable UI components (forms, charts, budget summary, and a small design system under `ui/`).
- `src/store/useBudgetStore.js` — Global state using Zustand. Persists partial data to localStorage and syncs with IndexedDB. Primary source of truth for UI.
- `src/lib/database.js` — Dexie (IndexedDB) schema and helper methods for settings, categories, expenses and chat messages; seeds demo data.
- `src/lib/data-export.js` — Import / export / download helpers for backup and demo data.
- `src/services/aiService.js` — AI assistant integration (Gemini/Google GenAI SDK) with offline + mock fallback.
- `package.json` — scripts and deps. Notable dependency: `@google/genai` (SDK used by `aiService.js`).

## Data flow and persistence

- UI -> actions: components call actions exposed by `useBudgetStore`.
- Store -> persistence: `useBudgetStore` writes to IndexedDB via helper wrappers in `src/lib/database.js`.
- Hydration: On app startup the store rehydrates from `localStorage` then initializes IndexedDB data and seeds demo data if necessary.

Persistence summary:
- Settings and a small subset (monthlyIncome, categories) are kept in `localStorage` (via Zustand persist) for fast hydration.
- Full datasets (expenses, categories, chat messages) are stored in IndexedDB using Dexie.

## AI assistant (how it works)

- Location: `src/services/aiService.js`
- Behavior:
	- Builds a system prompt including the user's `monthlyIncome`, `totalExpenses`, `balance`, and per-category totals.
	- If the app is offline (navigator offline) or `VITE_GEMINI_API_KEY` is not set, returns a context-aware mock response via `generateMockResponse()` so the UI remains useful.
	- Uses the `@google/genai` client (`GoogleGenAI`) and calls `genAI.models.generateContent(...)`.
	- The service will try the configured model (`VITE_GEMINI_MODEL`) and then a fallback (`VITE_GEMINI_FALLBACK_MODEL`, default `gemini-3-flash-preview`) if the first model is unsupported or returns a 404.
	- Parses multiple possible SDK response shapes and falls back to mock content on error.

Security & cost notes:
- Keep `VITE_GEMINI_API_KEY` secret. In a client-side app a public API key is visible to users — for production consider proxying requests through a server that hides keys and enforces rate limits and usage controls.

## Developer notes and recommendations

- To change mock AI behavior, edit `generateMockResponse()` in `src/services/aiService.js`.
- To change the assistant's system prompt (tone, language, constraints), edit `buildSystemContext()`.
- The app seeds demo expenses on first run. To reset DB during development use the `resetDatabase()` helper exported from `src/lib/database.js` or open the browser devtools to clear IndexedDB.
- Add a visual indicator in the chat UI if you want to show when a fallback model or mock response was used (the code already returns `isMock` and `isOffline` flags on messages).

## Testing & linting

- Lint:

```bash
npm run lint
npm run lint:fix
```

- Format:

```bash
npm run format
```

- There are no built-in unit tests in the repo yet — recommended next steps:
	- Add unit tests for `useBudgetStore` helper functions and `lib/database` analytics using Jest or Vitest.
	- Add integration tests for `aiService` by mocking the `@google/genai` client.

## Troubleshooting

- If you see a 404 like `models/gemini-1.5-flash is not found for API version v1beta`, set `VITE_GEMINI_MODEL` to a supported model (the code defaults to `gemini-3-flash-preview`) or set `VITE_GEMINI_FALLBACK_MODEL`.
- If chat always returns canned responses, confirm `VITE_GEMINI_API_KEY` exists and that your browser has network connectivity.

## Where to look for specific tasks

- Change theme behavior: `src/components/theme-provider.jsx` and `src/components/theme-toggle.jsx`.
- Change expense model or form validation: `src/components/ExpenseForm.jsx` and `src/pages/AddExpense.jsx`.
- Update charts: `src/components/Charts.jsx` and data helpers in `src/lib/database.js` or `src/store/useBudgetStore.js`.
- AI assistant: `src/services/aiService.js` and chat UI in `src/pages/Advice.jsx`.

## Contact / next steps

If you'd like, I can:
- Add a small UI badge when the AI falls back to mock responses or fallback models.
- Add example `.env.example` and a short `DEVELOPMENT.md` with common tips.

---

This README should give a new developer everything needed to run, explore, and modify the project. If you want a shorter contributor guide or a diagram of data flow, I can add that next.

"# smartbudjet" 
