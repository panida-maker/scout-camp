-- Leaderboard table — run this once in the Supabase SQL Editor
-- (Dashboard → SQL Editor → New query → paste → Run).
--
-- One row per player (keyed by user_id, upserted), so everyone sees a
-- shared leaderboard across devices instead of the old per-browser
-- localStorage version. Login is mandatory to play this game, so every
-- row always has a real auth.users owner — there is no anonymous/guest
-- save path to account for here.

create table if not exists public.leaderboard (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null,
  avatar text not null default '🏕️',
  score numeric not null default 0,
  tier text,
  updated_at timestamptz not null default now()
);

alter table public.leaderboard enable row level security;

-- Everyone (any logged-in player) can see the whole leaderboard — that's
-- the point of it being shared. Only the owning player can write/update
-- their own row, so one player can never overwrite or inflate another's
-- score (e.g. via browser DevTools calling the Supabase client directly).
create policy "leaderboard_select_all" on public.leaderboard
  for select using (true);

create policy "leaderboard_insert_own" on public.leaderboard
  for insert with check (auth.uid() = user_id);

create policy "leaderboard_update_own" on public.leaderboard
  for update using (auth.uid() = user_id);
