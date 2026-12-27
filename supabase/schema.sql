-- =============================================================================
-- WASI-BAJWA Portfolio — Supabase Schema
-- Run this SQL in your Supabase Dashboard -> SQL Editor -> New Query
-- =============================================================================
-- SECURITY NOTE:
-- The admin panel (/admin) uses a casual in-page password gate (client-side).
-- Only the public anon key is used in the frontend — NEVER use service_role.
-- Public read & update policies below let /admin save changes for all visitors.
-- For stricter production security, replace public write policies with
-- Supabase Auth + authenticated role checks.
-- =============================================================================

create table if not exists public.portfolio_settings (
  id integer primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.portfolio_settings enable row level security;

-- Drop existing policies if re-running this script
drop policy if exists "Allow public read on portfolio_settings" on public.portfolio_settings;
drop policy if exists "Allow public insert on portfolio_settings" on public.portfolio_settings;
drop policy if exists "Allow public update on portfolio_settings" on public.portfolio_settings;

-- Anyone visiting the site can read portfolio settings
create policy "Allow public read on portfolio_settings"
  on public.portfolio_settings
  for select
  using (true);

-- Casual admin password gate protects /admin in the UI
create policy "Allow public insert on portfolio_settings"
  on public.portfolio_settings
  for insert
  with check (id = 1);

create policy "Allow public update on portfolio_settings"
  on public.portfolio_settings
  for update
  using (id = 1)
  with check (id = 1);

-- Table permissions for the public anon key (required, policies alone are not enough)
grant select, insert, update on public.portfolio_settings to anon;
grant select, insert, update on public.portfolio_settings to authenticated;
