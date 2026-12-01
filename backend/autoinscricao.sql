alter table public.portal_students add column approval_status text not null default 'approved' check(approval_status in('pending','approved','rejected'));
alter table public.portal_registration_requests add column registration_mode text not null default 'legacy' check(registration_mode in('legacy','self'));
create or replace function public.portal_access_ready() returns boolean language sql stable security invoker set search_path='' as $$
 select not exists(select 1 from public.portal_students where user_id=(select auth.uid()) and (approval_status<>'approved' or must_change_password or coalesce(((select auth.jwt())->>'iat')::bigint,0)<session_not_before));
$$;
create function public.portal_reserve_self_signup(p_batch uuid,p_name text,p_class text,p_email text) returns jsonb language plpgsql security invoker set search_path='' as $$
declare r jsonb;
begin
 r:=public.portal_submit_registration_v2(p_batch,p_name,p_class,p_email);
 if r is not null then update public.portal_registration_requests set registration_mode='self',status='processing' where id=(r->>'id')::uuid;end if;
 return r;
end $$;
revoke all on function public.portal_reserve_self_signup(uuid,text,text,text) from public,anon,authenticated;
grant execute on function public.portal_reserve_self_signup(uuid,text,text,text) to service_role;
create function public.portal_finish_self_signup(p_request uuid,p_user uuid) returns void language plpgsql security invoker set search_path='' as $$
declare r public.portal_registration_requests;
begin
 select * into r from public.portal_registration_requests where id=p_request and registration_mode='self' and status='processing' and user_id is null for update;
 if not found then raise exception 'Inscrição indisponível';end if;
 insert into public.portal_students(user_id,teacher_id,request_id,name,display_name,ra,class_name,email,must_change_password,approval_status)
 values(p_user,r.teacher_id,r.id,r.name,r.name,r.ra,r.class_name,r.email,false,'pending');
 update public.portal_registration_requests set user_id=p_user,status='pending' where id=r.id;
end $$;
revoke all on function public.portal_finish_self_signup(uuid,uuid) from public,anon,authenticated;
grant execute on function public.portal_finish_self_signup(uuid,uuid) to service_role;
create function public.portal_decide_self_signup(p_request uuid,p_teacher uuid,p_approve boolean) returns void language plpgsql security invoker set search_path='' as $$
declare r public.portal_registration_requests;
begin
 select * into r from public.portal_registration_requests where id=p_request and teacher_id=p_teacher and registration_mode='self' for update;
 if not found or r.user_id is null or r.status not in('pending','rejected') then raise exception 'Inscrição não está disponível para decisão';end if;
 update public.portal_students set approval_status=case when p_approve then 'approved' else 'rejected' end where user_id=r.user_id and teacher_id=p_teacher and request_id=r.id;
 if not found then raise exception 'Vínculo da inscrição não encontrado';end if;
 update public.portal_registration_requests set status=case when p_approve then 'approved' else 'rejected' end where id=r.id;
end $$;
revoke all on function public.portal_decide_self_signup(uuid,uuid,boolean) from public,anon,authenticated;
grant execute on function public.portal_decide_self_signup(uuid,uuid,boolean) to service_role;
