create table if not exists public.portfolio_content (
  id text primary key default 'main' check (id = 'main'),
  owner_id uuid not null,
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  updated_at timestamptz not null default now()
);

alter table public.portfolio_content enable row level security;

grant select on public.portfolio_content to anon, authenticated;
grant insert, update on public.portfolio_content to authenticated;

drop policy if exists "Portfolio is public" on public.portfolio_content;
create policy "Portfolio is public"
  on public.portfolio_content
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Portfolio owner can insert" on public.portfolio_content;
create policy "Portfolio owner can insert"
  on public.portfolio_content
  for insert
  to authenticated
  with check (
    auth.uid() = owner_id
    and owner_id = '00000000-0000-0000-0000-000000000000'::uuid
  );
drop policy if exists "Portfolio owner can update" on public.portfolio_content;
create policy "Portfolio owner can update"
  on public.portfolio_content
  for update
  to authenticated
  using (
    auth.uid() = owner_id
    and owner_id = '00000000-0000-0000-0000-000000000000'::uuid
  )
  with check (
    auth.uid() = owner_id
    and owner_id = '00000000-0000-0000-0000-000000000000'::uuid
  );
