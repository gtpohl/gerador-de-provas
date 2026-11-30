create table public.portal_registration_batches (
 id uuid primary key default gen_random_uuid(), teacher_id uuid not null references public.portal_teachers(user_id),
 title text not null check(length(title) between 1 and 120), token_hash text not null unique,
 active boolean not null default true, expires_at timestamptz not null default now()+interval '30 days',
 created_at timestamptz not null default now()
);
create table public.portal_registration_requests (
 id uuid primary key default gen_random_uuid(),batch_id uuid not null references public.portal_registration_batches(id),
 teacher_id uuid not null references public.portal_teachers(user_id), name text not null check(length(name) between 2 and 150),
 ra text not null check(length(ra) between 1 and 40),class_name text not null check(length(class_name) between 1 and 80),
 email text not null check(length(email) between 3 and 254),
 status text not null default 'pending' check(status in ('pending','processing','approved','rejected')),
 user_id uuid references auth.users(id),created_at timestamptz not null default now(),
 unique(teacher_id,ra),unique(teacher_id,email)
);
create table public.portal_students (
 user_id uuid primary key references auth.users(id) on delete cascade,
 teacher_id uuid not null references public.portal_teachers(user_id),request_id uuid unique references public.portal_registration_requests(id),
 name text not null,ra text not null,class_name text not null,email text not null,
 must_change_password boolean not null default true, session_not_before bigint not null default 0,
 unique(teacher_id,ra),unique(teacher_id,email)
);
create table public.portal_student_content (
 id uuid primary key default gen_random_uuid(),teacher_id uuid not null references public.portal_teachers(user_id),
 kind text not null check(kind in ('notice','material','event')),title text not null check(length(title) between 1 and 150),
 body text not null default '' check(length(body)<=5000),url text check(url is null or url ~ '^https://'),
 class_name text not null default '',event_date date, published boolean not null default false,created_at timestamptz not null default now()
);
create table public.portal_registration_rate (
 bucket text primary key,window_start timestamptz not null default now(),hits integer not null default 1
);
alter table public.portal_registration_batches enable row level security;
alter table public.portal_registration_requests enable row level security;
alter table public.portal_students enable row level security;
alter table public.portal_student_content enable row level security;
alter table public.portal_registration_rate enable row level security;
revoke all on public.portal_registration_batches,public.portal_registration_requests,public.portal_students,public.portal_student_content,public.portal_registration_rate from anon,authenticated;
grant all on public.portal_registration_batches,public.portal_registration_requests,public.portal_students,public.portal_student_content,public.portal_registration_rate to service_role;
grant select on public.portal_students to authenticated;
create policy students_self_or_teacher on public.portal_students for select to authenticated using(user_id=(select auth.uid()) or teacher_id=(select auth.uid()));
create function public.portal_access_ready() returns boolean language sql stable security invoker set search_path='' as $$
 select not exists(select 1 from public.portal_students where user_id=(select auth.uid()) and (must_change_password or coalesce(((select auth.jwt())->>'iat')::bigint,0)<session_not_before));
$$;
revoke all on function public.portal_access_ready() from public,anon;
grant execute on function public.portal_access_ready() to authenticated;
drop policy own_result on public.portal_results;
create policy own_result on public.portal_results for select to authenticated using (
 teacher_id=(select auth.uid()) or (student_id=(select auth.uid()) and published and (select public.portal_access_ready()))
);
grant select,insert,update,delete on public.portal_student_content to authenticated;
create policy content_read on public.portal_student_content for select to authenticated using(
 teacher_id=(select auth.uid()) or (published and (select public.portal_access_ready()) and exists(
 select 1 from public.portal_students s where s.user_id=(select auth.uid()) and s.teacher_id=portal_student_content.teacher_id and (portal_student_content.class_name='' or portal_student_content.class_name=s.class_name)))
);
create policy content_write on public.portal_student_content for insert to authenticated with check(teacher_id=(select auth.uid()) and exists(select 1 from public.portal_teachers where user_id=(select auth.uid())));
create policy content_update on public.portal_student_content for update to authenticated using(teacher_id=(select auth.uid()) and exists(select 1 from public.portal_teachers where user_id=(select auth.uid()))) with check(teacher_id=(select auth.uid()) and exists(select 1 from public.portal_teachers where user_id=(select auth.uid())));
create policy content_delete on public.portal_student_content for delete to authenticated using(teacher_id=(select auth.uid()) and exists(select 1 from public.portal_teachers where user_id=(select auth.uid())));
create function public.portal_registration_limit(p_bucket text) returns boolean language plpgsql security invoker set search_path='' as $$
declare count_hits integer;
begin
 insert into public.portal_registration_rate(bucket) values(p_bucket)
 on conflict(bucket) do update set hits=case when portal_registration_rate.window_start<now()-interval '1 hour' then 1 else portal_registration_rate.hits+1 end,
 window_start=case when portal_registration_rate.window_start<now()-interval '1 hour' then now() else portal_registration_rate.window_start end
 returning hits into count_hits;
 return count_hits<=100;
end $$;
revoke all on function public.portal_registration_limit(text) from public,anon,authenticated;
grant execute on function public.portal_registration_limit(text) to service_role;
create function public.portal_finish_registration(p_request uuid,p_user uuid) returns void language plpgsql security invoker set search_path='' as $$
declare r public.portal_registration_requests;
begin
 select * into r from public.portal_registration_requests where id=p_request and status='processing' for update;
 if not found then raise exception 'Solicitação indisponível'; end if;
 insert into public.portal_students(user_id,teacher_id,request_id,name,ra,class_name,email) values(p_user,r.teacher_id,r.id,r.name,r.ra,r.class_name,r.email);
 update public.portal_registration_requests set status='approved',user_id=p_user where id=r.id;
end $$;
revoke all on function public.portal_finish_registration(uuid,uuid) from public,anon,authenticated;
grant execute on function public.portal_finish_registration(uuid,uuid) to service_role;
create index portal_batches_teacher_idx on public.portal_registration_batches(teacher_id);
create index portal_requests_batch_idx on public.portal_registration_requests(batch_id);
create index portal_requests_user_idx on public.portal_registration_requests(user_id);
create index portal_students_teacher_idx on public.portal_students(teacher_id);
create index portal_content_teacher_idx on public.portal_student_content(teacher_id);
create function public.portal_submit_registration(p_batch uuid,p_name text,p_ra text,p_class text,p_email text) returns boolean language plpgsql security invoker set search_path='' as $$
declare b public.portal_registration_batches;
begin
 select * into b from public.portal_registration_batches where id=p_batch for update;
 if not found or not b.active or b.expires_at<=now() then raise exception 'Este link de cadastro está fechado ou expirou.';end if;
 if (select count(*) from public.portal_registration_requests where batch_id=p_batch)>=1000 then raise exception 'Inscrições encerradas neste lote.';end if;
 insert into public.portal_registration_requests(batch_id,teacher_id,name,ra,class_name,email) values(b.id,b.teacher_id,p_name,p_ra,p_class,p_email) on conflict do nothing;
 return true;
end $$;
revoke all on function public.portal_submit_registration(uuid,text,text,text,text) from public,anon,authenticated;
grant execute on function public.portal_submit_registration(uuid,text,text,text,text) to service_role;
