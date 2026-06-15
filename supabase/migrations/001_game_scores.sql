-- Wondercode Memory Match — production schema
-- Run in Supabase SQL Editor or via: supabase db push

create table if not exists public.game_scores (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  company text check (company is null or char_length(company) <= 200),
  seconds numeric(6,1) not null check (seconds >= 5 and seconds <= 600),
  moves integer not null check (moves >= 8 and moves <= 200),
  tier text not null check (tier in ('GOLD', 'SILVER', 'BRONZE')),
  prize text,
  prize_value numeric(10,2) not null default 0,
  prize_code text,
  consent_given boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists game_scores_leaderboard_idx
  on public.game_scores (seconds asc, moves asc, created_at asc);

create index if not exists game_scores_email_idx
  on public.game_scores (email);

alter table public.game_scores enable row level security;

-- Public read for leaderboard (anon key)
drop policy if exists "Public leaderboard read" on public.game_scores;
create policy "Public leaderboard read"
  on public.game_scores for select
  to anon, authenticated
  using (true);

-- No direct client inserts — scores go through Next.js API (service role)

comment on table public.game_scores is 'Memory Match booth game runs and lead capture';
