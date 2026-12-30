# Quien Juega Hoy

A football agenda for **today's and tomorrow's matches**, with kickoff times in each visitor's timezone.

Live: [quienjuegahoy.vercel.app](https://quienjuegahoy.vercel.app)

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Cache Components)
- React 19 + TypeScript
- Tailwind CSS 4 + [shadcn/ui](https://ui.shadcn.com)
- [API-Football](https://www.api-football.com) v3
- Deployed on [Vercel](https://vercel.com)

## Getting started

Node.js 22.

```bash
npm install
cp .env.example .env   # then add your API key
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script          | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Production build             |
| `npm run start` | Serve the production build   |
| `npm run lint`  | Run ESLint                   |

## Environment

`API_KEY_FOOTBALL` — API-Football key, used only on the server. Never commit `.env`. On Vercel, set it for Production and Preview.

`API_KEY_FOOTBALL_2` — [football-data.org](https://www.football-data.org) key, used only on the server.

`API_KEY_1` — `true` uses API-Football; `false` (default) uses football-data.org, which covers fewer leagues.

## Data

One API request per date, filtered to a curated list of competitions ([`lib/football/leagues.ts`](lib/football/leagues.ts)) and cached in Vercel's shared runtime cache (`'use cache: remote'`): while a match is in progress, 20 minutes (API-Football) or 5 minutes (football-data.org); 1 hour otherwise.

Live matches show an **EN VIVO** badge (no score). Finished matches show **FINAL** and the result.

## Deployment

- `main` → Production
- `development` and feature branches → Preview
- GitHub Actions runs lint and build on push to `development` and `main`
