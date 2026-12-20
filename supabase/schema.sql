-- Run in the Supabase SQL editor for project tufnkierxcclfdmuazzd. Safe to run more than once.
create table if not exists public.cases (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{"cases":[]}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.cases enable row level security;

drop policy if exists "own row select" on public.cases;
create policy "own row select" on public.cases
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "own row insert" on public.cases;
create policy "own row insert" on public.cases
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "own row update" on public.cases;
create policy "own row update" on public.cases
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "own row delete" on public.cases;
create policy "own row delete" on public.cases
  for delete to authenticated using (auth.uid() = user_id);

grant select, insert, update, delete on public.cases to authenticated;
revoke all on public.cases from anon;
