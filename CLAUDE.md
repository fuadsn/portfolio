# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `bun dev` (runs on port 8080)
- **Build:** `bun run build` (production) or `bun run build:dev` (development mode)
- **Lint:** `bun run lint` (ESLint with flat config)
- **Preview:** `bun run preview`
- **Install deps:** `bun install`

## Architecture

Single-page portfolio site with a minimal black and white aesthetic.

**Stack:** React 18 + TypeScript + Vite (SWC) + Tailwind CSS 3

**Package manager:** bun

**Path alias:** `@` maps to `./src`

**Key structure:**
- `src/pages/Index.tsx` — Main page (currently minimal placeholder)
- `src/pages/NotFound.tsx` — 404 catch-all
- `src/lib/utils.ts` — `cn()` helper (clsx + tailwind-merge)
- `src/index.css` — Design system: all CSS variables (HSL format)

**Routing:** React Router v6 in `App.tsx`. Add new routes above the `*` catch-all.

## Design System

- Font: Inter (weights 100-700)
- Black background, white text, grayscale palette
- All theme colors use HSL CSS variables defined in `src/index.css`

## Adding UI Components

shadcn/ui components have been removed for a clean start. Re-add as needed:
```bash
bunx --bun shadcn-ui@latest add <component>
```
