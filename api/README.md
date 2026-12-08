# Celeste Mountain API

A RESTful API inspired by **Celeste**, built with **Node.js**, **TypeScript**, **Express**, **Zod**, and **OpenAPI / Swagger UI**.

## Features

- **Chapters** (`/api/v1/chapters`): Chapters 1–9 with A-Side, B-Side, and C-Side details, strawberry counts, and theme colors.
- **Characters** (`/api/v1/characters`): Madeline, Badeline, Theo, Granny, Mr. Oshiro, and Mountain Bird.
- **Collectibles** (`/api/v1/collectibles`): Red, Winged, Golden, and Moon Strawberries, Cassette Tapes, and Crystal Hearts.
- **Mechanics** (`/api/v1/mechanics`): Core, Environmental, and Advanced movement tech (Air Dash, Dream Block, Golden Feather, Wavedash, Wallbounce, Neutral Wall Jump).
- **Soundtrack** (`/api/v1/soundtrack`): Lena Raine tracks with BPM, duration, chapter, and mood.
- **Full CRUD + Filtering**: `GET`, `POST`, `PATCH`, `PUT`, `DELETE`, `?search=`, and resource-specific query filters.
- **JSON Persistence**: Auto-seeds `data/celeste.db.json` and persists mutations across restarts (`POST /api/v1/reset` restores seed data).
- **Interactive Docs**: Swagger UI at `/docs` and OpenAPI 3.0 spec at `/openapi.json`.

## Quick Start

```bash
npm install
npm run dev
```

Server starts at `http://localhost:3000`:
- Swagger UI: `http://localhost:3000/docs`
- Health check: `http://localhost:3000/health`

## Scripts

- `npm run dev` — Run in watch mode with `tsx`
- `npm run build` — Compile TypeScript to `dist/`
- `npm start` — Run compiled production server
- `npm test` — Run Vitest + Supertest integration suite
