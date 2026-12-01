alter table public.portal_students add column if not exists display_name text;
update public.portal_students s set display_name=coalesce(u.raw_user_meta_data->>'display_name',s.name) from auth.users u where s.user_id=u.id and s.display_name is null;
alter table public.portal_registration_requests drop constraint if exists portal_registration_requests_class_name_check;
alter table public.portal_registration_requests add constraint portal_registration_requests_class_name_check check(length(class_name)<=80);
create sequence if not exists public.portal_ra_seq start 1000;
revoke all on sequence public.portal_ra_seq from public,anon,authenticated;
grant usage,select on sequence public.portal_ra_seq to service_role;
create table public.portal_registration_notifications (
 request_id uuid primary key references public.portal_registration_requests(id) on delete cascade,
 teacher_id uuid not null references public.portal_teachers(user_id),status text not null default 'pending' check(status in('pending','sent','failed')),
 attempts integer not null default 0,created_at timestamptz not null default now(),sent_at timestamptz
);
alter table public.portal_registration_notifications enable row level security;
revoke all on public.portal_registration_notifications from anon,authenticated;
grant all on public.portal_registration_notifications to service_role;
create index portal_notifications_teacher_idx on public.portal_registration_notifications(teacher_id);
create function public.portal_submit_registration_v2(p_batch uuid,p_name text,p_class text,p_email text) returns jsonb language plpgsql security invoker set search_path='' as $$
declare b public.portal_registration_batches;r public.portal_registration_requests;new_ra text;
begin
 select * into b from public.portal_registration_batches where id=p_batch for update;
 if not found or not b.active or b.expires_at<=now() then raise exception 'Este link de cadastro está fechado ou expirou.';end if;
 if exists(select 1 from public.portal_registration_requests where teacher_id=b.teacher_id and email=lower(p_email)) then return null;end if;
 if (select count(*) from public.portal_registration_requests where batch_id=p_batch)>=1000 then raise exception 'Inscrições encerradas neste lote.';end if;
 loop
 new_ra:='AL-'||lpad(nextval('public.portal_ra_seq')::text,8,'0');
 exit when not exists(select 1 from public.portal_registration_requests where teacher_id=b.teacher_id and ra=new_ra) and not exists(select 1 from public.portal_students where teacher_id=b.teacher_id and ra=new_ra);
 end loop;
 insert into public.portal_registration_requests(batch_id,teacher_id,name,ra,class_name,email) values(b.id,b.teacher_id,p_name,new_ra,coalesce(p_class,''),lower(p_email)) returning * into r;
 insert into public.portal_registration_notifications(request_id,teacher_id) values(r.id,b.teacher_id);
 return jsonb_build_object('id',r.id,'ra',r.ra);
end $$;
revoke all on function public.portal_submit_registration_v2(uuid,text,text,text) from public,anon,authenticated;
grant execute on function public.portal_submit_registration_v2(uuid,text,text,text) to service_role;
alter table public.portal_student_content add column audience_mode text not null default 'legacy' check(audience_mode in('legacy','all','classes','students'));
alter table public.portal_student_content add column audience_classes text[] not null default '{}';
alter table public.portal_student_content add column audience_students uuid[] not null default '{}';
alter table public.portal_student_content add constraint audience_selection check((audience_mode<>'classes' or cardinality(audience_classes)>0) and (audience_mode<>'students' or cardinality(audience_students)>0));
create function public.portal_recipients_valid(p_teacher uuid,p_students uuid[]) returns boolean language sql stable security invoker set search_path='' as $$
 select not exists(select 1 from unnest(p_students) as x(id) where not exists(select 1 from public.portal_students where user_id=x.id and teacher_id=p_teacher) and not exists(select 1 from public.portal_results where student_id=x.id and teacher_id=p_teacher));
$$;
revoke all on function public.portal_recipients_valid(uuid,uuid[]) from public,anon;
grant execute on function public.portal_recipients_valid(uuid,uuid[]) to authenticated;
drop policy content_read on public.portal_student_content;
create policy content_read on public.portal_student_content for select to authenticated using(
 teacher_id=(select auth.uid()) or (published and (select public.portal_access_ready()) and (
  (audience_mode='students' and (select auth.uid())=any(audience_students)) or
  (audience_mode in('legacy','all','classes') and exists(select 1 from public.portal_students s where s.user_id=(select auth.uid()) and s.teacher_id=portal_student_content.teacher_id and (
  audience_mode='all' or (audience_mode='legacy' and (portal_student_content.class_name='' or portal_student_content.class_name=s.class_name)) or (audience_mode='classes' and s.class_name=any(audience_classes))))) or
  (audience_mode='all' and exists(select 1 from public.portal_results r where r.student_id=(select auth.uid()) and r.teacher_id=portal_student_content.teacher_id))
 ))
);
drop policy content_write on public.portal_student_content;
create policy content_write on public.portal_student_content for insert to authenticated with check(teacher_id=(select auth.uid()) and exists(select 1 from public.portal_teachers where user_id=(select auth.uid())) and public.portal_recipients_valid(teacher_id,audience_students));
drop policy content_update on public.portal_student_content;
create policy content_update on public.portal_student_content for update to authenticated using(teacher_id=(select auth.uid()) and exists(select 1 from public.portal_teachers where user_id=(select auth.uid()))) with check(teacher_id=(select auth.uid()) and exists(select 1 from public.portal_teachers where user_id=(select auth.uid())) and public.portal_recipients_valid(teacher_id,audience_students));
create table public.portal_content_files (
 id uuid primary key default gen_random_uuid(),content_id uuid not null references public.portal_student_content(id) on delete cascade,
 teacher_id uuid not null references public.portal_teachers(user_id),original_name text not null check(length(original_name) between 1 and 255),
 path text not null unique,size_bytes bigint not null check(size_bytes>0 and size_bytes<=20971520),mime_type text not null,created_at timestamptz not null default now(),
 check(path like teacher_id::text||'/'||content_id::text||'/%')
);
alter table public.portal_content_files enable row level security;
revoke all on public.portal_content_files from anon,authenticated;
grant select,insert,delete on public.portal_content_files to authenticated;
grant all on public.portal_content_files to service_role;
create policy file_read on public.portal_content_files for select to authenticated using(exists(select 1 from public.portal_student_content c where c.id=content_id));
create policy file_insert on public.portal_content_files for insert to authenticated with check(teacher_id=(select auth.uid()) and exists(select 1 from public.portal_student_content c where c.id=content_id and c.teacher_id=(select auth.uid())));
create policy file_delete on public.portal_content_files for delete to authenticated using(teacher_id=(select auth.uid()));
create index portal_files_content_idx on public.portal_content_files(content_id);
create index portal_files_teacher_idx on public.portal_content_files(teacher_id);
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('portal-materiais','portal-materiais',false,20971520,array['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']) on conflict(id) do nothing;
create policy portal_file_upload on storage.objects for insert to authenticated with check(bucket_id='portal-materiais' and (storage.foldername(name))[1]=(select auth.uid())::text and exists(select 1 from public.portal_student_content c where c.id::text=(storage.foldername(name))[2] and c.teacher_id=(select auth.uid())));
create policy portal_file_download on storage.objects for select to authenticated using(bucket_id='portal-materiais' and exists(select 1 from public.portal_content_files f where f.path=name));
create policy portal_file_remove on storage.objects for delete to authenticated using(bucket_id='portal-materiais' and (storage.foldername(name))[1]=(select auth.uid())::text);
