begin;
insert into public.portal_registration_batches(id,teacher_id,title,token_hash) values('30000000-0000-4000-8000-000000000001','UUID_DO_PROFESSOR','QA transacional','qa-transacao-dezembro');
do $$ declare r jsonb;begin
 r:=public.portal_submit_registration_v2('30000000-0000-4000-8000-000000000001','Teste RA automático','','qa-ra-automatico@example.invalid');
 if r->>'ra' not like 'AL-%' then raise exception 'RA não gerado';end if;
 if not exists(select 1 from public.portal_registration_requests where id=(r->>'id')::uuid and class_name='') then raise exception 'Turma vazia não aceita';end if;
 if not exists(select 1 from public.portal_registration_notifications where request_id=(r->>'id')::uuid and status='pending') then raise exception 'Aviso não enfileirado';end if;
 if public.portal_submit_registration_v2('30000000-0000-4000-8000-000000000001','Teste repetido','','qa-ra-automatico@example.invalid') is not null then raise exception 'Duplicata aceita';end if;
end $$;
insert into public.portal_students(user_id,teacher_id,name,ra,class_name,email,must_change_password) values
('UUID_ALUNO_A','UUID_DO_PROFESSOR','QA A','QA-A','QA-A','qa-a@example.invalid',false),
('UUID_ALUNO_B','UUID_DO_PROFESSOR','QA B','QA-B','QA-B','qa-b@example.invalid',false);
insert into public.portal_student_content(id,teacher_id,kind,title,published,audience_mode,audience_classes,audience_students) values
('40000000-0000-4000-8000-000000000001','UUID_DO_PROFESSOR','notice','QA-dez-geral',true,'all','{}','{}'),
('40000000-0000-4000-8000-000000000002','UUID_DO_PROFESSOR','material','QA-dez-turma-A',true,'classes',array['QA-A'],'{}'),
('40000000-0000-4000-8000-000000000003','UUID_DO_PROFESSOR','event','QA-dez-aluno-B',true,'students','{}',array['UUID_ALUNO_B']::uuid[]),
('40000000-0000-4000-8000-000000000004','UUID_DO_PROFESSOR','notice','QA-dez-rascunho',false,'all','{}','{}');
insert into public.portal_content_files(content_id,teacher_id,original_name,path,size_bytes,mime_type) values
('40000000-0000-4000-8000-000000000002','UUID_DO_PROFESSOR','QA.pdf','UUID_DO_PROFESSOR/40000000-0000-4000-8000-000000000002/qa.pdf',10,'application/pdf');
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"UUID_ALUNO_A","iat":2000000000,"role":"authenticated"}',true);
do $$ begin
 if (select count(*) from public.portal_student_content where title like 'QA-dez-%')<>2 then raise exception 'A: audiência incorreta';end if;
 if exists(select 1 from public.portal_student_content where title in('QA-dez-aluno-B','QA-dez-rascunho')) then raise exception 'A viu conteúdo indevido';end if;
 if (select count(*) from public.portal_content_files where original_name='QA.pdf')<>1 then raise exception 'A não viu seu anexo';end if;
 begin insert into public.portal_student_content(teacher_id,kind,title,published,audience_mode) values(auth.uid(),'notice','Inválido',true,'all');raise exception 'Aluno conseguiu publicar';exception when insufficient_privilege then null;end;
end $$;
select set_config('request.jwt.claims','{"sub":"UUID_ALUNO_B","iat":2000000000,"role":"authenticated"}',true);
do $$ begin
 if (select count(*) from public.portal_student_content where title like 'QA-dez-%')<>2 then raise exception 'B: audiência incorreta';end if;
 if exists(select 1 from public.portal_student_content where title='QA-dez-turma-A') then raise exception 'B viu turma A';end if;
 if exists(select 1 from public.portal_content_files where original_name='QA.pdf') then raise exception 'B viu anexo de A';end if;
end $$;
reset role;
update public.portal_students set must_change_password=true where user_id='UUID_ALUNO_A';
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"UUID_ALUNO_A","iat":2000000000,"role":"authenticated"}',true);
do $$ begin
 if exists(select 1 from public.portal_student_content where title like 'QA-dez-%') then raise exception 'Senha temporária liberou conteúdo';end if;
 if exists(select 1 from public.portal_content_files where original_name='QA.pdf') then raise exception 'Senha temporária liberou anexo';end if;
end $$;
set local role anon;
do $$ begin begin perform 1 from public.portal_content_files;raise exception 'Anexos expostos anonimamente';exception when insufficient_privilege then null;end;end $$;
reset role;
rollback;
select 'APROVADO: RA automático, turma vazia, duplicata, fila de avisos, audiência por turma/aluno, anexos, rascunhos e troca de senha. Testes revertidos.' as resultado;
