# Atualização preparada — ativação pendente

## Configuração ativada após sua aprovação

A migração foi aprovada e aplicada ao Supabase. A função portal-registration está ativa na versão 4. O armazenamento portal-materiais é privado e limita cada arquivo a 20 MB. As regras de distribuição por turma e por aluno foram instaladas.

Verificação antes/depois: 4 contas, 2 resultados e 1 aluno no cadastro gerenciado, sem alteração nessas quantidades. Os testes de dados foram transacionais e revertidos. Não foram alteradas senhas nem notas existentes.

Você já pode substituir os arquivos do GitHub por este pacote. Não execute novamente os scripts de instalação. O envio de notificações por e-mail continua dependendo da configuração de um serviço de envio.

## Incluído nos arquivos

- Bloco destacado “Gerenciamento de alunos e conteúdos” na página inicial.
- Senha pessoal com mínimo de 8 caracteres; continuam exigidas maiúscula, minúscula, número e símbolo. Senhas atuais não são modificadas.
- Aviso de troca da senha temporária antes dos campos de nova senha.
- Edição do nome de exibição pelo painel do professor, para sua conta e as contas administradas/vinculadas às suas avaliações. O nome escolar e resultados históricos não são reescritos.
- RA automático, no padrão AL-00001000, gerado pelo banco. Os RAs existentes não são renumerados.
- Turma opcional na inscrição.
- Arquivos Word (.doc/.docx), Excel (.xls/.xlsx) e PDF, até 5 por publicação e 20 MB por arquivo.
- Destinatários: todos os seus alunos, uma ou mais turmas, ou alunos específicos. Sem turma pode receber conteúdo geral ou individual.
- Armazenamento privado: o acesso aos arquivos depende do login e da distribuição definida. Nenhum arquivo de aluno deve ser colocado no GitHub.
- Exportação dos acessos em Excel (.xlsx) e CSV, ordenada por turma e nome, preservando zeros iniciais do RA.
- Aviso automático de inscrição por e-mail ao professor, preparado para Brevo. A fila registra avisos pendentes e o painel informa quando o serviço não está configurado.

## E-mail: dependência separada

O envio de notificações não está ativo. Não foi contratada conta nem configurada chave de envio. Para ativar o envio depois, será necessário configurar as credenciais aprovadas da Brevo nos segredos do Supabase: BREVO_API_KEY e BREVO_SENDER_EMAIL. Esses valores não ficam no GitHub e não devem ser enviados em capturas de tela.

Com essas credenciais, a função enviará avisos de novas inscrições ao e-mail da conta do professor que gerou o lote. Nenhuma senha é incluída no e-mail. O painel permite reenviar até 20 avisos pendentes por execução. Sem o serviço, cadastro e aprovação continuam funcionando pelo painel com a configuração atual.

## Como usar

1. Substitua no GitHub os arquivos da raiz deste pacote, mantendo index.html na raiz do repositório gerador-de-provas.
2. backend/, tests/ e configuracao-supabase/ são referências técnicas e não precisam ser publicados. Não execute os scripts por conta própria.
3. Na página inicial, clique em “Abrir gerenciamento do professor” e entre com sua conta existente.
4. Gere o link de inscrição. O aluno informa nome, e-mail e, se desejar, turma; o RA aparece após o envio. Ele não escolhe senha nessa etapa.
5. Confira e aprove os dados. Baixe os acessos temporários em Excel ou CSV antes de sair e entregue cada acesso individualmente.
6. O aluno entra em aluno.html, troca a senha temporária e passa a ver as notas e conteúdos destinados a ele.
7. Para avisos, materiais e calendário, escolha os destinatários, preencha o conteúdo e selecione os arquivos. Publicações com falha no envio de arquivos ficam ocultas; exclua o rascunho e envie novamente.
8. Use “Salvar nome de exibição” no painel para atualizar o nome mostrado na autenticação do Supabase, sem programação.

A lista de senhas temporárias continua somente na memória da aba e no arquivo que você baixar. Se perder uma senha, use Redefinir acesso. Não envie a planilha inteira aos alunos nem publique o arquivo no GitHub.

RAs automáticos são identificadores do portal. Se usar uma lista de avaliação com outro RA escolar, ajuste o vínculo na avaliação antes de publicar as notas. Alunos e resultados antigos continuam com seus identificadores atuais.

## Validação

Concluídos: sintaxe dos módulos; testes anteriores de cálculo e envio de notas; testes simulados do servidor; senha de 8 aceita e de 7 rejeitada; cadastro com turma vazia e RA automático; exportação .xlsx lida novamente preservando RA/senha; estrutura HTML, aviso anterior aos campos e links locais.

Concluídos no Supabase após sua aprovação: migração aplicada; função nova publicada; teste transacional de RA automático, turma vazia, duplicatas e fila de avisos; isolamento por turma/aluno, anexos, rascunhos e troca obrigatória de senha. Os registros de teste foram revertidos. Foi confirmado que visitantes sem login não têm leitura da tabela de arquivos e o bucket é privado.

O endpoint ativo foi conferido por HTTP. A recuperação e configuração do código de cadastro são reconhecidas pelo serviço.

Ainda precisa de seu teste no site após atualizar o GitHub: criação de um acesso com dados fictícios, edição de nome, upload e download de arquivo real e navegação dos destinatários. Não houve envio de e-mail, pois as credenciais desse serviço não estão configuradas.

O diagnóstico do Supabase continua apontando uma opção preexistente de proteção contra senhas vazadas desativada: https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection. As regras de tamanho e tipos de caracteres continuam ativas; nenhum recurso pago foi contratado.
