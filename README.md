# Wondercode Memory Match

Production-ready booth memory match game with **Supabase leaderboard**, **configurable prize tiers**, and **Vercel deployment**.

## Stack

- **Next.js 15** — app + API routes
- **Supabase** — `game_scores` table (leaderboard + lead capture)
- **Vercel** — hosting

## Quick start

```bash
npm install
cp .env.example .env.local
# Fill in Supabase keys (see below)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run `supabase/migrations/001_game_scores.sql`.
3. Copy credentials from **Project Settings → API**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (optional for future client reads)
   - `SUPABASE_SERVICE_ROLE_KEY` (server only — never expose to the browser)

## Prize / pricing tiers

Tiers are defined in `src/lib/tiers.js` and overridable via env vars:

| Tier   | Default threshold      | Default prize              |
|--------|------------------------|----------------------------|
| GOLD   | &lt;27s, ≤13 moves     | $500 credit (`WC-GOLD`)    |
| SILVER | &lt;33s, ≤14 moves     | $100 credit (`WC-SILVER`)  |
| BRONZE | finish the board       | Swag (`WC-BRONZE`)         |

Set `NEXT_PUBLIC_PRIZE_*` and `NEXT_PUBLIC_TIER_*` in Vercel to change copy and thresholds without redeploying code logic.

## API routes

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/leaderboard` | GET | Top 50 fastest runs |
| `/api/scores` | POST | Save a completed run (validated server-side) |
| `/api/export?key=ADMIN_EXPORT_KEY` | GET | Full leads CSV (admin) |

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the project in [vercel.com/new](https://vercel.com/new).
3. Add environment variables from `.env.example`.
4. Deploy.

Or with the CLI:

```bash
npx vercel --prod
```

Set `ADMIN_EXPORT_KEY` to a long random string. Download all leads:

```
https://your-app.vercel.app/api/export?key=YOUR_ADMIN_KEY
```

## Game flow

1. Player enters name, email, company (optional), and consent.
2. Match all 8 pairs on a 4×4 grid — fastest time wins tier.
3. Result screen shows prize + claim code.
4. Score syncs to Supabase and appears on the live leaderboard (🏆).

Skip mode still works for demos; scores only persist when name, valid email, and consent are provided.
