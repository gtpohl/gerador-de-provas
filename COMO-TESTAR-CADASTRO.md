# Cadastro e área do aluno — teste sem e-mail

## O que já foi configurado

As tabelas, regras de acesso e a função `portal-registration` já foram instaladas no seu projeto Supabase. Nenhuma solicitação ou conta de aluno foi criada por esta entrega. O site no GitHub ainda precisa receber os novos arquivos.

Este pacote preserva o editor de provas, a correção, as folhas de respostas e o envio de notas da versão anterior. Inclui formulário de solicitação, painel de aprovação, criação individual ou em lote com senha temporária, redefinição pelo professor e área do aluno com resultados, avisos, materiais e calendário.

## Atualizar o GitHub

1. Guarde seu backup da avaliação no editor.
2. Descompacte o ZIP e atualize os arquivos da raiz do repositório `gerador-de-provas`. O `index.html` deve continuar na raiz.
3. Os diretórios `backend`, `tests` e `configuracao-supabase` são referências técnicas e não precisam ser publicados. Não execute de novo os scripts de instalação: o banco já foi configurado.
4. Aguarde a atualização do GitHub Pages. Se necessário, recarregue ignorando o cache.

Não publique planilhas de acessos temporários, backups de avaliação, dados de alunos ou senhas no repositório. O código da função servidor não contém chaves secretas; lê as credenciais do ambiente protegido do Supabase.

## Teste 1 — solicitar cadastro

1. Abra `https://gtpohl.github.io/gerador-de-provas/professor-cadastros.html`.
2. Entre com sua conta de professor já existente.
3. Em “Link de cadastro”, informe um nome de lote e clique em “Gerar link de cadastro”.
4. Copie o link gerado ou use “Abrir formulário de teste”. Ele aponta para `cadastro.html#codigo=...` e vale por 30 dias. O endereço sem código mostra o formulário, mas bloqueia o envio: use o link completo.
5. Preencha nome, RA, turma e e-mail fictícios. Use um e-mail que ainda não exista no seu projeto e preserve zeros iniciais do RA.
6. Envie a solicitação. Ela não cria uma conta nem libera acesso às notas.

O código do link autoriza somente o envio de solicitações; não dá acesso às listas, contas ou resultados. Guarde-o ao gerar: o banco guarda apenas sua versão criptograficamente resumida. Se perder, gere outro lote. Pode encerrar um link no painel a qualquer momento.

## Teste 2 — conferir e criar o acesso

1. Volte ao painel do professor e clique em “Atualizar lista”.
2. Confira nome, RA, turma e e-mail. Se corrigir campos, clique em “Salvar correções” antes de aprovar. O preenchimento do formulário não comprova que o solicitante é o dono do RA.
3. Clique em “Aprovar e criar acesso”. Para vários alunos, selecione as solicitações pendentes e use “Criar acessos selecionados”.
4. A senha aleatória aparece na área “Acessos temporários desta sessão”. Clique em “Baixar acessos CSV” e entregue cada acesso individualmente.
5. As senhas ficam somente na memória dessa aba e no CSV que você baixar; não são guardadas no banco de solicitações. Se perder a senha antes de entregar, use “Redefinir acesso”. Não compartilhe a lista inteira com a turma.

Não há envio de e-mail nesse fluxo. A conta é criada administrativamente após sua aprovação, sem comprovação da posse do e-mail. Por isso, a conferência e a entrega individual são essenciais. Não aprove como aluno o e-mail da sua conta de professor. E-mails com conta preexistente não são sobrescritos nem recebem senha nova por esta aprovação.

Uma solicitação repetida com o mesmo RA ou e-mail nesse professor não cria outra. O formulário usa uma resposta genérica para não revelar cadastros existentes. Se houver erro em um item do lote, os demais são processados e as pendências aparecem na tela. “Em criação” persistente após falha exige revisão administrativa para não criar contas duplicadas.

## Teste 3 — primeiro login

1. Abra `https://gtpohl.github.io/gerador-de-provas/aluno.html`, de preferência em outra janela, e entre com o e-mail e a senha temporária.
2. Crie uma senha pessoal diferente, com 12 a 128 caracteres e ao menos uma maiúscula, minúscula, número e símbolo.
3. Após salvar, entre novamente com a nova senha.
4. Confira as abas “Meus resultados”, “Avisos”, “Materiais de estudo”, “Calendário” e “Meu cadastro”.

Antes de trocar a senha, o bloqueio às notas e conteúdos também ocorre no banco. Não é apenas uma tela sobreposta. Após trocar/redefinir a senha, tokens emitidos antes do marco de troca são bloqueados para esses dados.

## Teste 4 — conteúdos e turmas

No painel do professor, use “Avisos, materiais e calendário”. Escolha o tipo, título, texto, turma e, se aplicável, link HTTPS e data. Turma vazia publica para todas as suas turmas. A turma preenchida deve coincidir com a turma do cadastro do aluno.

Para materiais, esta versão usa links de páginas, vídeos ou arquivos hospedados em outro local; não faz upload de arquivos. Um link não concede permissão no serviço de destino: se o arquivo estiver privado, o aluno também precisará de acesso lá.

O calendário exibe as avaliações em lista por data. Você pode ocultar ou excluir conteúdos no painel. Só os alunos aprovados pelo novo fluxo são vinculados às turmas para receber esses conteúdos. Contas manuais antigas continuam consultando as notas já vinculadas, mas precisam de vínculo administrativo para os conteúdos por turma.

## Teste 5 — vincular e publicar notas

No editor de avaliações, entre no módulo “Área do aluno · envio de resultados” e clique em “Carregar vínculos dos alunos aprovados”. Isso preenche os UUIDs automaticamente por RA; os vínculos manuais anteriores são preservados quando não há substituto no cadastro aprovado.

Salve/recálcule a avaliação local, confirme as correções, reutilize o código único da avaliação, marque a liberação e envie. O envio continua manual para você controlar quando as alterações ficam visíveis. Não há importação automática de correções para alunos que ainda não fizeram a avaliação.

## Recuperar acesso sem e-mail

No painel de cadastros, clique em “Redefinir acesso” no aluno aprovado. A senha anterior será substituída por outra temporária; a consulta fica bloqueada até o aluno escolher novamente sua senha pessoal. A nova senha é mostrada uma vez nesta sessão e pode ser baixada no CSV.

## Verificações feitas

- Sintaxe dos módulos de servidor e navegador.
- Testes de cálculo anteriores: anulação, pesos, pontos e detalhes.
- Testes do envio de notas e validação de vínculos.
- 11 cenários do servidor com serviços simulados: autenticação, professor/aluno, submissão, duplicatas, criação, concorrência, compensação de falha, redefinição e senha.
- Testes transacionais no Supabase com as duas contas de teste existentes, sem alterar suas senhas: troca obrigatória, bloqueio de token antigo, isolamento de notas, turmas, rascunhos e privacidade das solicitações. Todos os dados de teste foram revertidos.
- Função ativa testada por HTTP: bloqueia chamada sem login e código inexistente; conexão ao banco validada.
- Inspeção no navegador das páginas públicas de cadastro, login do aluno e entrada do professor.

O fluxo completo com senha real no navegador deve ser confirmado por você após atualizar o GitHub. Não utilizei sua senha e não criei contas reais durante os testes.

O diagnóstico do Supabase sinaliza uma configuração já existente de proteção contra senhas vazadas desativada: https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection. A exigência de tamanho e tipos de caracteres permanece; não houve contratação de recurso pago.

Este piloto limita 100 solicitações por hora por lote/endereço de origem e até 1.000 solicitações por lote. Para uso amplo, revise retenção de solicitações, regras de identificação e proteção adicional contra abuso antes de distribuir para toda a escola.
