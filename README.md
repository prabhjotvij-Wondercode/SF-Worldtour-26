# Wondercode Memory Match

Booth memory match game with Supabase leaderboard and Vercel deployment.

## Quick start

```bash
npm install
cp .env.example .env
# Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
npm run dev
```

## Supabase

Run `supabase/schema.sql` in the SQL Editor.

Required env:

```env
NEXT_PUBLIC_SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
```

## Score → prize

`score = 5500 − (seconds × 80) − (moves × 10)`

| Score | Prize |
|-------|-------|
| 4300+ | 10h Implementation |
| 4200–4299 | 9h |
| 4000–4199 | 8h |
| 3900–3999 | 7h |
| 3800–3899 | 6h |
| 2000–3799 | 5h |
| 0–1999 | 3h Consultation |

## Deploy

Push to GitHub → import on [vercel.com/new](https://vercel.com/new) → add env vars.
