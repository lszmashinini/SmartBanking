create extension if not exists pgcrypto;

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  posted_at timestamptz not null,
  description text not null,
  amount numeric(14,2) not null,
  category text not null,
  direction text not null,
  created_at timestamptz default now()
);

create table if not exists public.health_score_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  health_score int not null,
  category text not null,
  score_snapshot jsonb not null,
  created_at timestamptz default now()
);

alter table public.transactions enable row level security;
alter table public.health_score_runs enable row level security;
