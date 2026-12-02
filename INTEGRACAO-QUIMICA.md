# Integração com Química na web

Atualize os arquivos do seu repositório gerador-de-provas com todo o conteúdo deste ZIP. Mantenha a pasta quimica e seus arquivos juntos. O Portal do Aluno continua no mesmo endereço divulgado.

Após entrar, o aluno aprovado verá a aba “Aprender Química”. As duas trilhas, as 270 questões e o jogo da memória foram preservados. As rodadas concluídas guardam XP, dias de estudo, melhores resultados e revisão dos erros na conta do aluno no Supabase, separadamente por trilha.

A estrutura do banco já foi instalada no projeto conectado. Não execute os scripts antigos de configuração novamente. backend/quimica.sql é apenas uma cópia da alteração para referência.

Aguarde “Progresso salvo na sua conta” antes de sair. Se houver falha na conexão, os dados ficam pendentes neste navegador, separados por conta; use “Tentar sincronizar”. Não limpe os dados do navegador enquanto houver pendências. Evite usar a mesma conta para estudar em dois aparelhos ao mesmo tempo: prevalece a última gravação de cada trilha.

O progresso local feito na versão anterior e isolada do site não é importado automaticamente. As contas, os resultados e o gerenciamento do professor continuam no portal atual.

Para testar: entre com uma conta aprovada, abra “Aprender Química”, conclua uma rodada e aguarde o salvamento. Saia e entre em outro navegador com a mesma conta para conferir a continuidade.

Verificação realizada: uma rodada de três questões na prévia com sessão simulada; testes do adaptador de sincronização; teste transacional no banco de acesso próprio, bloqueio de outro aluno e bloqueio de conta pendente. Nenhuma conta de teste foi mantida. O login real e a publicação no GitHub devem ser conferidos após a atualização.
