# Celeste Mountain Compendium (`AstroCeleste`)

A responsive web application built with **Astro** and **Tailwind CSS v4** that explores the world of **Celeste** — chapters, A/B/C-Sides, Crystal Hearts, characters, Lena Raine's soundtrack, collectibles, and movement mechanics — powered by **CelesteAPI** with an automatic local snapshot fallback.

## Features

- **6 Navigable Pages + Dynamic Routes**:
  - `/` — Summit overview, mountain stats, featured chapters, soundtrack & tech highlights
  - `/chapters` — Full chapter catalog with live search and B-Side/C-Side filtering
  - `/chapters/[id]` — Dynamic chapter detail page with A/B/C-Side Crystal Hearts and interconnected Soundtrack, Characters, and Mechanics panels
  - `/characters` — Character directory with role filters and debut chapter links
  - `/soundtrack` — Lena Raine OST catalog with tempo/mood filters and chapter links
  - `/mechanics` — Movement tech (Wavedash, Wallbounce, Neutral Jump, etc.) + Collectibles guide
- **Tailwind CSS v4 Native Setup**: Uses `@import "tailwindcss";` and `@theme` design tokens in `src/styles/global.css`.
- **CelesteAPI Integration**: Fetches live data from `CELESTE_API_URL` (defaults to `http://localhost:3000/api/v1`) and gracefully falls back to `src/data/celesteFallback.json` if the API server is offline.

## Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Start CelesteAPI in another terminal so live API data is used
# cd ../CelesteAPI && npm run dev

# 3. Start Astro dev server
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
