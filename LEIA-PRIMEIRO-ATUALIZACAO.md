# Integração com Química na web

Atualize os arquivos do seu repositório gerador-de-provas com todo o conteúdo deste ZIP. Mantenha a pasta quimica e seus arquivos juntos. O Portal do Aluno continua no mesmo endereço divulgado.

Após entrar, o aluno aprovado verá a aba “Aprender Química”. As duas trilhas, as 270 questões e o jogo da memória foram preservados. As rodadas concluídas guardam XP, dias de estudo, melhores resultados e revisão dos erros na conta do aluno no Supabase, separadamente por trilha.

A estrutura do banco já foi instalada no projeto conectado. Não execute os scripts antigos de configuração novamente. backend/quimica.sql é apenas uma cópia da alteração para referência.

Aguarde “Progresso salvo na sua conta” antes de sair. Se houver falha na conexão, os dados ficam pendentes neste navegador, separados por conta; use “Tentar sincronizar”. Não limpe os dados do navegador enquanto houver pendências. Evite usar a mesma conta para estudar em dois aparelhos ao mesmo tempo: prevalece a última gravação de cada trilha.

O progresso local feito na versão anterior e isolada do site não é importado automaticamente. As contas, os resultados e o gerenciamento do professor continuam no portal atual.

Para testar: entre com uma conta aprovada, abra “Aprender Química”, conclua uma rodada e aguarde o salvamento. Saia e entre em outro navegador com a mesma conta para conferir a continuidade.

Verificação realizada: uma rodada de três questões na prévia com sessão simulada; testes do adaptador de sincronização; teste transacional no banco de acesso próprio, bloqueio de outro aluno e bloqueio de conta pendente. Nenhuma conta de teste foi mantida. O login real e a publicação no GitHub devem ser conferidos após a atualização.

---

# Nova entrada exclusiva para alunos

Publique todos os arquivos deste ZIP, incluindo portal-aluno.html, portal-aluno.js, portal-aluno.css e student-portal-config.js. Em seguida divulgue:
https://gtpohl.github.io/gerador-de-provas/portal-aluno.html

Os botões “Criar minha conta” e “Já tenho conta” direcionam o aluno ao cadastro ou login. Veja PORTAL-DO-ALUNO.md para os detalhes. O painel do professor continua separado e a aprovação das inscrições permanece obrigatória.

---

# Ateliê de Provas — autoinscrição com senha pessoal

## O que muda nesta versão

O aluno informa nome, e-mail, turma opcional e cria sua própria senha. O banco gera o RA automaticamente. A conta já permite entrar na área do aluno, mas notas, arquivos e conteúdos ficam bloqueados até o professor conferir e aprovar a inscrição.

O professor passa a baixar uma lista de inscrições em Excel ou CSV com nome, RA, turma, e-mail, situação e data. A senha pessoal nunca aparece nessa lista nem no painel do professor.

A configuração desta versão já foi aplicada ao Supabase. A função portal-registration está ativa na versão 5. O site no GitHub não foi alterado por esta entrega: você precisa atualizar os arquivos do repositório com este ZIP.

## Atualizar o GitHub

1. Guarde seu backup da avaliação no editor.
2. Descompacte o ZIP e substitua os arquivos na raiz do repositório gerador-de-provas, mantendo index.html na raiz.
3. As pastas backend/, tests/ e configuracao-supabase/ são referências técnicas; não precisam ser publicadas. Não execute os scripts: a configuração já foi instalada.
4. Aguarde o GitHub Pages atualizar e recarregue a página ignorando o cache se necessário.

## Testar o novo fluxo

1. No site inicial, clique em “Abrir gerenciamento do professor” e entre com sua conta existente.
2. Gere ou reutilize um link de cadastro válido no painel. Compartilhe o link completo, com o código após #codigo=.
3. Abra o link como aluno e preencha nome e e-mail. A turma pode ficar vazia. Escolha e confirme uma senha com pelo menos 8 caracteres, incluindo maiúscula, minúscula, número e símbolo.
4. Envie o cadastro. Anote o RA exibido e entre na área do aluno com a senha escolhida. Será mostrado “Cadastro aguardando aprovação”.
5. No painel do professor, atualize a lista, confira a identidade e os dados e clique em “Aprovar acesso”. Para várias inscrições, selecione e use “Aprovar selecionados”. A aprovação não cria outra senha nem exige entrega de credenciais.
6. O aluno sai e entra novamente com a mesma senha para ver os conteúdos destinados a ele e eventuais notas já publicadas.
7. Use “Baixar lista de inscrições Excel” ou “CSV” para seu controle. As listas ficam ordenadas por turma e nome e não incluem senha.

Para o teste, use e-mail fictício que ainda não tenha conta no projeto. E-mails com contas preexistentes não são sobrescritos. Se já existir uma solicitação para os mesmos dados, o formulário orienta a entrar com a conta existente ou procurar o professor.

## Aprovação e conferência

Sem confirmação por e-mail, o sistema não comprova que a pessoa controla o endereço informado. Confira identidade, nome e dados antes de liberar o acesso. O usuário pode entrar enquanto aguarda, mas as regras do banco também bloqueiam os dados restritos: não é apenas uma tela oculta.

Você pode corrigir nome e turma de uma inscrição pendente. Nessa etapa, o RA automático e o e-mail da conta criada ficam preservados, evitando quebrar o login. A edição do nome de exibição continua disponível em sua seção própria.

Ao rejeitar uma inscrição, a conta continua sem acesso às notas e conteúdos. Não há exclusão automática de contas.

## Contas antigas e recuperação de acesso

As contas, senhas, resultados e alunos já aprovados foram preservados. O novo controle foi adicionado com valor “aprovado” para os cadastros existentes, para que não sejam bloqueados por esta atualização.

O fluxo legado de solicitações sem senha ainda é reconhecido para cadastros antigos, caso existam. O novo formulário usa sempre a autoinscrição.

Se um aluno esquecer a senha, o professor ainda pode usar “Redefinir acesso”, que gera uma senha temporária individual e exige troca no próximo acesso. A seção “Acessos temporários desta sessão” permanece apenas para essa recuperação ou cadastros legados; não é necessária na autoinscrição normal. Senhas pessoais não podem ser visualizadas nem recuperadas pelo professor.

## E-mails

Esta versão não envia e-mails e não contata a Brevo nem outro provedor externo. As inscrições e avisos ficam registrados no Supabase e são consultados no painel do professor. O código não lê credenciais de envio.

A revisão automática bloqueou uma primeira tentativa porque ela ainda incluía o envio externo de dados ao provedor Brevo. Esse trecho foi removido, e a versão sem envio externo foi publicada com sucesso. Uma integração futura de e-mail precisará ser configurada e autorizada separadamente.

## Outros recursos preservados

Continuam disponíveis o editor de provas, correção, anulação e recálculo, relatórios, nome de exibição editável, RA automático, turma opcional, conteúdos por turmas ou alunos específicos e arquivos Word/Excel/PDF em armazenamento privado.

O RA automático é um identificador do portal. Se a lista importada da avaliação usa outro RA escolar, confira e ajuste o vínculo antes de enviar os resultados.

## Verificação

- Sintaxe de todos os módulos alterados.
- Testes existentes de cálculo, anulação, pesos, pontos, envio de notas, validação de vínculos e exportação Excel.
- Testes simulados do servidor para criar conta com senha pessoal, bloquear senha fraca, manter cadastro pendente, aprovar sem reset de senha, rejeitar, evitar duplicatas e preservar contas existentes.
- Teste da lista exportada: campos e situação corretos, ordenação e ausência de coluna de senha; arquivo Excel lido novamente com os mesmos valores.
- Testes transacionais no Supabase: conta pendente bloqueada, autoaprovação impedida, rejeição bloqueia e aprovação libera notas/conteúdos. Os registros de teste foram revertidos. Nenhuma senha real foi alterada.
- Conferência final: 5 contas, 2 resultados e 2 perfis, as mesmas quantidades de antes da instalação. Os perfis anteriores continuam aprovados.

O teste completo com uma nova conta real no navegador deve ser feito após atualizar o GitHub. Não utilizei senhas de usuários existentes para validar esta mudança.

Permanece um aviso preexistente do Supabase sobre proteção contra senhas vazadas desativada: https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection. O mínimo de 8 caracteres e a exigência de tipos de caracteres continuam ativos; nenhum recurso pago foi contratado.
