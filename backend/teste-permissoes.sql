-- Teste transacional: não cria contas nem altera senhas; todos os dados de teste são revertidos.
begin;
insert into public.portal_students(user_id,teacher_id,name,ra,class_name,email,must_change_password,session_not_before) values
('UUID_ALUNO_A','UUID_DO_PROFESSOR','Teste A','QA-A','QA-A','qa-a@example.invalid',true,0),
('UUID_ALUNO_B','UUID_DO_PROFESSOR','Teste B','QA-B','QA-B','qa-b@example.invalid',false,0);
insert into public.portal_results(teacher_id,exam_code,student_id,title,published,payload) values
('UUID_DO_PROFESSOR','qa-cadastro-20261130','UUID_ALUNO_A','Teste',true,'{"note":8}'),
('UUID_DO_PROFESSOR','qa-cadastro-20261130','UUID_ALUNO_B','Teste',true,'{"note":6}');
insert into public.portal_student_content(teacher_id,kind,title,class_name,published) values
('UUID_DO_PROFESSOR','notice','QA-portal-A','QA-A',true),
('UUID_DO_PROFESSOR','notice','QA-portal-B','QA-B',true),
('UUID_DO_PROFESSOR','notice','QA-portal-geral','',true),
('UUID_DO_PROFESSOR','notice','QA-portal-rascunho','QA-A',false);
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"UUID_ALUNO_A","iat":2000000000,"role":"authenticated"}',true);
do $$ begin
 if public.portal_access_ready() then raise exception 'Senha temporária liberou acesso'; end if;
 if exists(select 1 from public.portal_results where exam_code='qa-cadastro-20261130') then raise exception 'Notas expostas antes de trocar senha'; end if;
 if exists(select 1 from public.portal_student_content where title like 'QA-portal-%') then raise exception 'Conteúdo exposto antes de trocar senha'; end if;
 begin update public.portal_students set must_change_password=false where user_id=auth.uid();raise exception 'Aluno alterou bloqueio';exception when insufficient_privilege then null;end;
 begin perform 1 from public.portal_registration_requests;raise exception 'Aluno leu solicitações';exception when insufficient_privilege then null;end;
end $$;
reset role;
update public.portal_students set must_change_password=false,session_not_before=1900000000 where user_id='UUID_ALUNO_A';
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"UUID_ALUNO_A","iat":2000000000,"role":"authenticated"}',true);
do $$ begin
 if (select count(*) from public.portal_results where exam_code='qa-cadastro-20261130')<>1 then raise exception 'Falha de isolamento de nota A';end if;
 if (select count(*) from public.portal_student_content where title like 'QA-portal-%')<>2 then raise exception 'Falha de isolamento por turma A';end if;
 if exists(select 1 from public.portal_student_content where title in ('QA-portal-B','QA-portal-rascunho')) then raise exception 'Turma ou rascunho exposto';end if;
end $$;
select set_config('request.jwt.claims','{"sub":"UUID_ALUNO_A","iat":1800000000,"role":"authenticated"}',true);
do $$ begin if public.portal_access_ready() then raise exception 'Token antigo liberado';end if;end $$;
select set_config('request.jwt.claims','{"sub":"UUID_ALUNO_B","iat":2000000000,"role":"authenticated"}',true);
do $$ begin
 if (select count(*) from public.portal_results where exam_code='qa-cadastro-20261130')<>1 then raise exception 'Falha de isolamento B';end if;
 if exists(select 1 from public.portal_student_content where title='QA-portal-A') then raise exception 'B viu turma A';end if;
end $$;
set local role anon;
do $$ begin
 begin perform 1 from public.portal_registration_requests;raise exception 'Solicitações expostas anonimamente';exception when insufficient_privilege then null;end;
 begin perform 1 from public.portal_students;raise exception 'Cadastros expostos anonimamente';exception when insufficient_privilege then null;end;
end $$;
reset role;
rollback;
select 'APROVADO: troca obrigatória, bloqueio de token antigo, isolamento de notas e turmas, rascunhos, privacidade de solicitações. Nenhum dado de teste mantido.' as resultado;
