create table if not exists public.projects (
 id uuid primary key, owner uuid not null references auth.users(id) on delete cascade,
 data jsonb not null check (jsonb_typeof(data)='object' and data->>'id'=id::text)
);
alter table public.projects enable row level security;
revoke all on public.projects from anon;
grant select,insert,update,delete on public.projects to authenticated;
drop policy if exists own_projects on public.projects;
create policy own_projects on public.projects for all to authenticated
using ((select auth.uid())=owner) with check ((select auth.uid())=owner);
