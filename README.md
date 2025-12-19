# To‑Do List

A simple To‑Do app built with React, Vite, TypeScript, Tailwind, and shadcn/ui. This repo contains both the source (under `workspace/shadcn-ui/`) and prebuilt static files (under `build/`).

## Quick Start

- Prereq: Node.js 18+ recommended. Use either `pnpm` or `npm`.

```bash
# go to the app source
cd workspace/shadcn-ui

# install deps
pnpm install    # or: npm install

# run dev server
pnpm dev        # or: npm run dev
```

App starts on http://localhost:5173 by default (Vite).

## Build

```bash
cd workspace/shadcn-ui
pnpm build      # or: npm run build
```

- Output: `workspace/shadcn-ui/dist/`
- Prebuilt examples also exist in `build/v1/` and `build/v3/`.

## Deploy (GitHub Pages)

Option A — Use existing prebuilt files:
- In your repository settings → Pages, set Source to `main` branch, folder `/build/v3` (or `/build/v1`).

Option B — Build from source then publish `dist/`:
- Use an action/workflow to build and publish `workspace/shadcn-ui/dist` to Pages.

## Project Structure

- `build/` — Prebuilt static bundles (v1, v3).
- `workspace/shadcn-ui/` — React + Vite source code.
  - `src/components/` — UI and todo components
  - `src/hooks/` — custom hooks
  - `src/pages/` — routes

## Scripts (from workspace/shadcn-ui)

```bash
pnpm dev        # start dev server
pnpm build      # production build
pnpm preview    # preview local production build
# (npm equivalents also work)
```

## License

MIT (or your preference).