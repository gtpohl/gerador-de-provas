begin;
do $$ declare teacher_id uuid;subject_id uuid;batch_id uuid;reserved jsonb;
begin
 select user_id into teacher_id from public.portal_teachers limit 1;
 select u.id into subject_id from auth.users u where not exists(select 1 from public.portal_students s where s.user_id=u.id) and not exists(select 1 from public.portal_teachers t where t.user_id=u.id) limit 1;
 if subject_id is null then raise exception 'Sem conta de teste disponível';end if;
 insert into public.portal_registration_batches(teacher_id,title,token_hash) values(teacher_id,'QA autoinscrição','qa-autoinscricao-transacional') returning id into batch_id;
 reserved:=public.portal_reserve_self_signup(batch_id,'Aluno QA sem turma','','qa-autoinscricao@example.invalid');
 perform public.portal_finish_self_signup((reserved->>'id')::uuid,subject_id);
 perform set_config('qa.subject',subject_id::text,true);perform set_config('qa.teacher',teacher_id::text,true);perform set_config('qa.request',reserved->>'id',true);
 if not exists(select 1 from public.portal_students where user_id=subject_id and not must_change_password and approval_status='pending') then raise exception 'Estado inicial incorreto';end if;
 insert into public.portal_results(teacher_id,exam_code,student_id,title,published,payload) values(teacher_id,'qa-autoinscricao-20261201',subject_id,'QA',true,'{"note":8}');
 insert into public.portal_student_content(teacher_id,kind,title,published,audience_mode) values(teacher_id,'notice','QA-autoinscricao-conteudo',true,'all');
end $$;
set local role authenticated;
select set_config('request.jwt.claims',jsonb_build_object('sub',current_setting('qa.subject'),'iat',2000000000,'role','authenticated')::text,true);
do $$ begin
 if public.portal_access_ready() then raise exception 'Inscrição pendente liberou dados';end if;
 if exists(select 1 from public.portal_results where exam_code='qa-autoinscricao-20261201') then raise exception 'Nota visível sem aprovação';end if;
 if exists(select 1 from public.portal_student_content where title='QA-autoinscricao-conteudo') then raise exception 'Conteúdo visível sem aprovação';end if;
 begin update public.portal_students set approval_status='approved' where user_id=auth.uid();raise exception 'Aluno aprovou a si mesmo';exception when insufficient_privilege then null;end;
 begin perform public.portal_decide_self_signup(current_setting('qa.request')::uuid,current_setting('qa.teacher')::uuid,true);raise exception 'Aluno chamou aprovação privilegiada';exception when insufficient_privilege then null;end;
end $$;
reset role;
select public.portal_decide_self_signup(current_setting('qa.request')::uuid,current_setting('qa.teacher')::uuid,false);
set local role authenticated;
do $$ begin if public.portal_access_ready() then raise exception 'Inscrição rejeitada liberou dados';end if;end $$;
reset role;
select public.portal_decide_self_signup(current_setting('qa.request')::uuid,current_setting('qa.teacher')::uuid,true);
set local role authenticated;
do $$ begin
 if not public.portal_access_ready() then raise exception 'Aprovação não liberou dados';end if;
 if (select count(*) from public.portal_results where exam_code='qa-autoinscricao-20261201')<>1 then raise exception 'Nota indisponível após aprovação';end if;
 if (select count(*) from public.portal_student_content where title='QA-autoinscricao-conteudo')<>1 then raise exception 'Conteúdo indisponível após aprovação';end if;
end $$;
reset role;
rollback;
select 'APROVADO: conta pendente sem senha temporária, notas/conteúdos bloqueados, autoaprovação impedida, rejeição bloqueia e aprovação libera. Nenhuma conta, senha ou nota real alterada.' as resultado;
