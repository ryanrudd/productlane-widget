# Productlane Widget

Native React component library for Productlane's changelog, feedback, and roadmap features.

## Project structure

- `src/api/` — API client and types for Productlane's REST API
- `src/context/` — React context provider
- `src/hooks/` — Data fetching hooks
- `src/components/` — UI components
- `src/utils/` — Utilities (cn helper)

## Commands

- `npm run build` — Build library (Vite + tsc declarations)
- `npm run typecheck` — Type-check without emitting
- `npm run dev` — Dev server

## Key decisions

- No runtime deps beyond React (peer dep) — uses native `fetch`
- Tailwind v4 for styling, compiled CSS shipped as `style.css`
- Vite library mode outputs ESM + CJS
- The "widget key" used in Productlane's embed is the workspace ID
