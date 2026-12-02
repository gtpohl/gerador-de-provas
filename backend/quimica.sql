create table public.portal_chemistry_progress (
user_id uuid not null references auth.users(id) on delete cascade,
track text not null check(track in ('children','advanced')),
payload jsonb not null check(jsonb_typeof(payload)='object' and octet_length(payload::text)<200000),
updated_at timestamptz not null default now(),
primary key(user_id,track));
alter table public.portal_chemistry_progress enable row level security;
revoke all on public.portal_chemistry_progress from anon,authenticated;
grant select,insert,update on public.portal_chemistry_progress to authenticated;
create policy chemistry_select on public.portal_chemistry_progress for select to authenticated using (user_id=(select auth.uid()) and (select public.portal_access_ready()));
create policy chemistry_insert on public.portal_chemistry_progress for insert to authenticated with check (user_id=(select auth.uid()) and (select public.portal_access_ready()));
create policy chemistry_update on public.portal_chemistry_progress for update to authenticated using (user_id=(select auth.uid()) and (select public.portal_access_ready())) with check (user_id=(select auth.uid()) and (select public.portal_access_ready()));
