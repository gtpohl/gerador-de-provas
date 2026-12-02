const course = [
  {
    name: 'As coisas ao nosso redor', color: 'violet', icon: 'atom',
    lessons: [
      ['O que é matéria?', 'Uma pedra, uma gota de água e até o ar são feitos de matéria. Tudo o que tem massa e ocupa espaço é matéria. O nome do espaço que algo ocupa é volume. Se duas coisas têm o mesmo tamanho, a que tem mais massa é mais densa.', 'atom', [
        ['Qual dessas coisas é feita de matéria?', ['A luz de uma lanterna', 'O som de uma palma', 'O ar dentro de um balão', 'A sombra de uma árvore'], 2, 'O ar ocupa espaço e tem massa. É ele que enche o balão!'],
        ['Dois copos iguais têm água até a mesma altura. O que podemos dizer sobre a água nos dois copos?', ['Está quente nos dois', 'Ocupa o mesmo espaço nos dois', 'Está mais fria no primeiro', 'É mais densa no segundo'], 1, 'A água ocupa o mesmo espaço nos dois copos. Esse espaço é o volume.'],
        ['Duas bolinhas têm o mesmo tamanho. A de ferro tem mais massa que a de madeira. Qual é mais densa?', ['A de madeira', 'As duas são iguais', 'Depende da cor', 'A de ferro'], 3, 'A bolinha de ferro tem mais massa no mesmo espaço. Por isso ela é mais densa.'],
        ["Qual objeto ocupa espaço dentro de uma mochila?", ["A sombra da mochila", "Um caderno", "O som de um apito", "A luz de uma lanterna"], 1, "O caderno é feito de matéria e ocupa espaço dentro da mochila."],
        ["Qual instrumento ajuda a medir a massa de uma maçã?", ["Uma régua", "Um termômetro", "Uma balança", "Um relógio"], 2, "A balança indica a massa da maçã. Ela pode mostrar o resultado em gramas."],
        ["O que aumenta quando você coloca mais água em uma jarra?", ["A altura da jarra vazia", "A espessura do vidro", "O tamanho da alça", "O volume de água"], 3, "Com mais água, ela ocupa mais espaço. O volume aumenta."],
        ["Qual destas opções tem massa e ocupa espaço?", ["Uma gota de chuva", "Um reflexo no espelho", "O barulho da chuva", "A luz de um relâmpago"], 0, "Uma gota é água líquida. Ela tem massa e ocupa espaço."],
        ["Um pote tem 100 mL de água. Outro tem 200 mL. Qual tem mais água?", ["Só dá para saber pela cor", "O de 200 mL", "O de 100 mL", "Os dois têm a mesma quantidade"], 1, "O mililitro (mL) é uma unidade de volume. 200 mL é mais que 100 mL."],
        ["Uma bola de papel foi amassada para ficar menor. Nenhum pedaço caiu. O que aconteceu com a massa do papel?", ["Virou zero", "Aumentou só porque a bola encolheu", "Continuou igual", "Dobrou"], 2, "O papel ficou mais apertado, mas a quantidade de papel continuou a mesma."],
        ["Em uma balança, uma pedra marcou 80 g e uma folha marcou 2 g. O que tem mais massa?", ["A folha", "Os dois têm a mesma massa", "Não dá para saber pelos números", "A pedra"], 3, "80 gramas é mais que 2 gramas. A pedra tem mais massa."],
        ["Duas caixas têm a mesma massa. Uma ocupa menos espaço. Qual é mais densa?", ["A que ocupa menos espaço", "A que ocupa mais espaço", "As duas têm a mesma densidade", "A de cor mais clara"], 0, "A mesma massa em um espaço menor significa densidade maior."],
        ["Por que uma bola cheia de ar fica maior do que quando está vazia?", ["Porque todo gás vira água", "Porque o ar ocupa espaço", "Porque o ar não é matéria", "Porque a cor da bola muda"], 1, "O ar é matéria. Ao entrar, ele ocupa espaço dentro da bola."],
        ["Qual medida mostra quanto espaço um objeto ocupa?", ["Tempo", "Massa", "Volume", "Temperatura"], 2, "O volume indica quanto espaço algo ocupa."],
        ["Qual medida indica se um copo de água está mais quente ou mais frio?", ["Volume", "Massa", "Largura", "Temperatura"], 3, "O termômetro mede a temperatura. Dois copos com o mesmo volume podem ter temperaturas diferentes."],
        ["Se você tira um pedaço de uma barra de massinha, o que acontece com a massa da parte que sobrou?", ["Diminui", "Sempre dobra", "Continua a mesma", "Aumenta"], 0, "Ao tirar um pedaço, sobra menos massinha. Por isso a massa diminui."]
      ]],
      ['Gelo, água e vapor', 'O gelo é água sólida e tem forma própria. A água líquida toma a forma do recipiente. Já o vapor de água é um gás e pode se espalhar pelo ar. A mesma água pode mudar de estado quando esquenta ou esfria.', 'droplet', [
        ['Em que estado está a água que você bebe?', ['Líquido', 'Sólido', 'Gasoso', 'Em dois estados ao mesmo tempo'], 0, 'A água que você bebe é líquida. Ela toma a forma do copo.'],
        ['O que acontece com o gelo quando ele derrete?', ['Vira sal', 'Vira gás na hora', 'Vira água líquida', 'Fica mais duro'], 2, 'O gelo passa de sólido para líquido. Essa mudança se chama fusão.'],
        ['De onde vêm as gotinhas do lado de fora de um copo gelado?', ['Do vidro que derrete', 'Da mesa embaixo do copo', 'Do gelo que atravessa o copo', 'Do vapor de água que já estava no ar'], 3, 'O vapor de água do ar esfria perto do copo e vira gotinhas. Isso se chama condensação.'],
        ["Qual destes é um exemplo de água no estado sólido?", ["Uma gota de chuva", "Vapor de água", "Um cubo de gelo", "Água numa torneira"], 2, "O gelo é água no estado sólido."],
        ["O que acontece com a água de uma forma de gelo dentro do congelador?", ["Vira areia", "Vira gás na hora", "Deixa de ocupar espaço", "Vira gelo"], 3, "A água perde calor e congela. Ela passa de líquido para sólido."],
        ["Como se chama a passagem da água líquida para o estado sólido?", ["Solidificação", "Fusão", "Condensação", "Evaporação"], 0, "Ao congelar, a água se solidifica. Ela vira gelo."],
        ["Por que uma roupa molhada vai secando no varal?", ["A água perde toda a sua massa", "A água evapora e se mistura ao ar", "O tecido vira água", "A água vira gelo"], 1, "Ao evaporar, a água muda de líquido para vapor e se espalha pelo ar."],
        ["Qual é a passagem de vapor de água para gotinhas líquidas?", ["Congelamento", "Evaporação", "Condensação", "Fusão"], 2, "Na condensação, a água passa de gás para líquido."],
        ["Quando a mesma água é colocada em dois copos de formas diferentes, o que muda?", ["A substância que forma a água", "A quantidade de água transferida", "O estado físico, que vira sólido", "A forma da água"], 3, "O líquido toma a forma do recipiente. Se nada derramar, a quantidade continua a mesma."],
        ["Qual das opções mantém sua própria forma ao ser colocada num prato?", ["Uma pedra", "Um pouco de água", "Vapor de água", "O ar que saiu de um balão"], 0, "A pedra é sólida e mantém sua forma."],
        ["O vapor de água tem forma própria?", ["Sim. Ele toma apenas a forma de uma gota", "Não. Ele pode se espalhar pelo ar", "Sim. Ele sempre forma um cubo", "Sim. Ele sempre forma uma bola"], 1, "O vapor de água é um gás. Ele se espalha pelo espaço disponível."],
        ["O que acontece com a água de uma poça que some depois de um dia de sol, se ela não escorreu nem entrou no chão?", ["Ela se transformou em sal", "Ela congelou por causa do sol", "Passou para o ar como vapor", "Ela virou pedra"], 2, "A água da poça pode evaporar aos poucos e se misturar ao ar."],
        ["Um espelho fica embaçado depois do banho quente. O que fica sobre o vidro?", ["Pedaços de vidro", "Grãos de sal", "Bolhinhas de gelo", "Gotinhas de água"], 3, "O vapor encosta no espelho mais frio e vira gotinhas de água."],
        ["O gelo de um suco derreteu. Qual substância continua presente no cubo derretido?", ["Água", "Sal", "Ferro", "Açúcar"], 0, "O gelo e a água líquida são a mesma substância em estados diferentes."],
        ["Compare um gelo inteiro e a água que aparece quando ele derrete. Qual tem forma própria?", ["Nenhum dos dois", "O gelo", "A água líquida", "Os dois"], 1, "O gelo é sólido e tem forma própria. O líquido se adapta ao recipiente."]
      ]],
      ['O que acontece ao misturar?', 'Uma mistura junta duas ou mais substâncias. Quando o sal se dissolve na água, tudo parece uma coisa só. Já a areia na água continua aparecendo. Uma substância pura tem a mesma composição em toda amostra, como a água pura.', 'layers', [
        ['Em qual copo tudo parece uma coisa só depois de misturar?', ['Água com óleo', 'Água com sal dissolvido', 'Água com areia', 'Água com pedrinhas'], 1, 'Quando o sal se dissolve todo, ele fica espalhado pela água.'],
        ['Qual destas opções tem apenas uma substância?', ['Ar', 'Leite', 'Água com açúcar', 'Água pura'], 3, 'A água pura tem apenas uma substância. Na água com açúcar, por exemplo, há duas.'],
        ['O que ajuda a separar a areia da água?', ['Passar a mistura por um filtro', 'Juntar mais areia', 'Mexer com uma colher', 'Colocar sal na mistura'], 0, 'O filtro segura a areia, e a água consegue passar.'],
        ["Em uma salada de frutas, ainda dá para ver os pedaços de maçã e banana. O que isso mostra?", ["Que há apenas uma substância na salada", "Que as frutas viraram água pura", "Que todos os pedaços desapareceram", "Que dá para distinguir partes da mistura"], 3, "Uma mistura pode ter partes que ainda conseguimos enxergar."],
        ["Se todo o açúcar de um copo com água se dissolver, onde ele fica?", ["Espalhado pela água", "Só no fundo", "Só perto da borda", "Fora do copo"], 0, "O açúcar dissolvido fica espalhado pela água, mesmo sem grãos visíveis."],
        ["Qual ferramenta ajuda a separar pedrinhas grandes da areia seca?", ["Uma balança", "Uma peneira", "Uma colher sem furos", "Um termômetro"], 1, "A areia fina passa pelos furos, e as pedrinhas maiores ficam na peneira."],
        ["Ao deixar água e óleo de cozinha em um copo por alguns minutos, o que você pode ver?", ["Grãos de sal", "Uma pedra no fundo", "Duas camadas", "Uma camada de gelo"], 2, "O óleo e a água não se misturam por completo. O óleo costuma ficar por cima."],
        ["Qual destes tem uma única substância?", ["Suco de laranja", "Ar do quintal", "Água com sal", "Gás oxigênio puro"], 3, "O oxigênio puro é uma substância. O ar, por exemplo, tem vários gases."],
        ["Se a água salgada evaporar toda, o que pode sobrar no recipiente?", ["Sal", "Somente vapor", "Ferro", "Areia"], 0, "A água passa para o ar como vapor. O sal dissolvido fica no recipiente."],
        ["Por que um filtro com furinhos pode reter areia e deixar a água passar?", ["Os furinhos puxam a areia para fora", "Os grãos de areia são maiores que os furinhos", "A areia congela ao encostar no filtro", "A água vira areia dentro do filtro"], 1, "O tamanho dos furos permite que a água passe, mas segura os grãos."],
        ["Qual mistura tem pedacinhos que você consegue ver?", ["Água com pouco açúcar dissolvido", "Água com corante bem misturado", "Água com pedrinhas", "Água com pouco sal dissolvido"], 2, "As pedrinhas ficam visíveis e separadas da água."],
        ["Quando o sal se dissolve, ele desaparece do copo?", ["Sim. Some sem deixar nada", "Sim. Vira areia", "Não. Ele sempre fica todo no fundo", "Não. Continua ali, espalhado na água"], 3, "Dissolver muda como o sal fica espalhado, mas ele permanece no copo."],
        ["Você mistura feijão seco e macarrão seco. Como pode separar os dois?", ["Pegando os pedaços de cada tipo", "Esperando o feijão evaporar", "Esfriando até virar gelo", "Acrescentando açúcar"], 0, "Como o feijão e o macarrão continuam visíveis, dá para separá-los com a mão."],
        ["Qual mistura pode parecer igual em toda parte depois de mexer bem?", ["Água com folhas inteiras", "Água com corante próprio para alimentos", "Água com pedrinhas", "Água com salada de frutas"], 1, "O corante pode se espalhar pela água e deixar a cor parecida em todo o copo."],
        ["Depois de passar água com areia por um filtro, onde fica a maior parte da areia?", ["Do lado de fora antes de tocar o filtro", "Dissolvida toda na água que passou", "No filtro", "Espalhada no ar como vapor"], 2, "Os grãos maiores do que os poros ficam presos no filtro."]
      ]]
    ]
  },
  {
    name: 'O mundo dos átomos', color: 'teal', icon: 'grid',
    lessons: [
      ['O que tem dentro de um átomo?', 'Átomos são pecinhas minúsculas que formam a matéria. No centro, chamado núcleo, ficam os prótons e, na maioria dos átomos, também os nêutrons. Os elétrons ficam ao redor. Contar os prótons ajuda a descobrir qual é o elemento.', 'atom', [
        ['Qual dessas partes do átomo fica ao redor do núcleo?', ['O próton', 'O nêutron', 'O elétron', 'O próprio núcleo'], 2, 'Os elétrons ficam em regiões ao redor do núcleo.'],
        ['O que você conta para descobrir de qual elemento é um átomo?', ['Os prótons', 'Os nêutrons', 'Os átomos ao lado', 'Os símbolos na tabela'], 0, 'O número de prótons é como a identidade do elemento. Todo átomo de oxigênio tem 8 prótons.'],
        ['Um átomo é neutro quando tem o mesmo número de prótons e elétrons. Se ele tem 8 prótons, quantos elétrons tem?', ['4', '16', '0', '8'], 3, 'São 8 elétrons. A carga negativa deles equilibra a carga positiva dos 8 prótons.'],
        ["Como se chama o centro de um átomo?", ["Núcleo", "Casca", "Molécula", "Camada de ar"], 0, "O núcleo fica no centro do átomo."],
        ["Qual partícula tem carga positiva?", ["Molécula", "Próton", "Elétron", "Nêutron"], 1, "O próton tem carga positiva e fica no núcleo."],
        ["Qual partícula tem carga negativa?", ["Nêutron", "Núcleo inteiro", "Elétron", "Próton"], 2, "O elétron tem carga negativa e fica ao redor do núcleo."],
        ["Qual partícula tem carga elétrica zero?", ["Elétron", "Próton", "Íon positivo", "Nêutron"], 3, "O nêutron não tem carga elétrica."],
        ["Onde ficam os prótons dentro de um átomo?", ["No núcleo", "Longe do átomo", "Apenas na borda", "Entre dois átomos, sempre"], 0, "Os prótons fazem parte do núcleo."],
        ["Um átomo neutro tem 3 prótons. Quantos elétrons ele tem?", ["0", "3", "1", "6"], 1, "Num átomo neutro, o número de prótons é igual ao número de elétrons."],
        ["Dois átomos têm números diferentes de prótons. O que isso indica?", ["Que têm o mesmo tamanho", "Que nenhum tem núcleo", "Que são de elementos diferentes", "Que são sempre do mesmo elemento"], 2, "O número de prótons diz qual é o elemento."],
        ["Um átomo de carbono tem 6 prótons. Que número mostra a identidade do carbono na tabela?", ["3", "12", "0", "6"], 3, "A tabela usa o número de prótons para identificar cada elemento."],
        ["Um átomo neutro tem 5 elétrons. Quantos prótons ele tem?", ["5", "10", "1", "0"], 0, "Cinco prótons têm carga positiva suficiente para equilibrar a carga de cinco elétrons."],
        ["Qual destas coisas é formada por átomos?", ["O som feito pela colher", "Uma colher de metal", "A sombra da colher", "A luz refletida na colher"], 1, "O metal da colher é feito de átomos."],
        ["Um núcleo tem 2 prótons e 2 nêutrons. Quantas partículas há nesse núcleo?", ["1", "0", "4", "2"], 2, "Somamos as partículas do núcleo: 2 prótons + 2 nêutrons = 4."],
        ["Um átomo de hidrogênio tem 1 próton. Um de hélio tem 2 prótons. Qual é o elemento de um átomo com 2 prótons?", ["Hidrogênio", "Os dois ao mesmo tempo", "Nenhum dos dois", "Hélio"], 3, "Dois prótons identificam o hélio. Um próton identifica o hidrogênio."]
      ]],
      ['O mapa dos elementos', 'A tabela periódica é como um mapa dos elementos. As linhas são chamadas de períodos, e as colunas, de grupos. Cada elemento tem um símbolo curto. O do sódio é Na. O neônio (Ne) faz parte do grupo dos gases nobres.', 'grid', [
        ['Na tabela dos elementos, qual é o nome das linhas?', ['Símbolos', 'Colunas', 'Períodos', 'Grupos'], 2, 'As linhas deitadas se chamam períodos. As colunas se chamam grupos.'],
        ['Qual é o símbolo do sódio, um dos elementos do sal de cozinha?', ['S', 'Na', 'So', 'N'], 1, 'Na é o símbolo do sódio. Você pode encontrá-lo na seção Elementos.'],
        ['Qual destes elementos é um gás nobre?', ['Sódio', 'Cloro', 'Oxigênio', 'Neônio'], 3, 'O neônio é um gás nobre e fica na última coluna da tabela.'],
        ["Para que serve a tabela periódica?", ["Para pesar átomos em casa", "Para organizar os elementos químicos", "Para marcar os dias da semana", "Para medir a temperatura"], 1, "A tabela periódica é um mapa que organiza os elementos."],
        ["Que nome recebem as colunas da tabela periódica?", ["Moléculas", "Fórmulas", "Grupos", "Períodos"], 2, "Cada coluna é um grupo. As linhas são os períodos."],
        ["Qual é o símbolo do oxigênio?", ["Ox", "Og", "X", "O"], 3, "O símbolo do oxigênio é O."],
        ["Qual símbolo representa o carbono?", ["C", "Ca", "Cl", "Co"], 0, "C é o símbolo do carbono. Ca é o símbolo do cálcio."],
        ["Qual é o símbolo do cálcio?", ["Al", "Ca", "C", "Cl"], 1, "O símbolo do cálcio é Ca, com C maiúsculo e a minúsculo."],
        ["No símbolo He, de hélio, como escrevemos a segunda letra?", ["Como um número", "Com um ponto", "Minúscula", "Maiúscula"], 2, "Quando um símbolo tem duas letras, a primeira é maiúscula e a segunda é minúscula."],
        ["O oxigênio tem número atômico 8. Quantos prótons tem um átomo de oxigênio?", ["4", "16", "0", "8"], 3, "O número atômico mostra quantos prótons tem um átomo daquele elemento."],
        ["O sódio está no grupo 1 e no período 3. Como achar esse lugar na tabela?", ["Na coluna 1 e na linha 3", "Na coluna 3 e na linha 1", "Na coluna 1 e na linha 1", "Na coluna 3 e na linha 3"], 0, "Grupo significa coluna. Período significa linha."],
        ["O hélio e o neônio estão na mesma última coluna. O que eles têm em comum?", ["São o mesmo elemento", "Fazem parte do grupo dos gases nobres", "Têm o mesmo símbolo", "Têm o mesmo número de prótons"], 1, "Hélio e neônio são elementos diferentes da família dos gases nobres."],
        ["Qual destes símbolos tem apenas uma letra?", ["Ne", "Ni", "N", "Na"], 2, "N é o símbolo de nitrogênio. Os outros três têm duas letras."],
        ["Na tabela, o lítio tem número atômico 3 e o berílio tem 4. Qual vem primeiro em ordem de número atômico?", ["Berílio", "Os dois na mesma posição", "O de nome mais comprido", "Lítio"], 3, "O número 3 vem antes do 4, então o lítio vem antes do berílio."],
        ["No quadrinho do cloro aparecem o número 17 e o símbolo Cl. Qual parte é o símbolo?", ["Cl", "17", "C sozinho", "O número 7"], 0, "Cl é o símbolo. O número 17 indica quantos prótons há em um átomo de cloro."]
      ]],
      ['Átomos que ganham ou perdem partes', 'Se um átomo perde um elétron, ele fica com mais cargas positivas do que negativas. Se ganha um elétron, fica com mais negativas. Um átomo com carga é um íon. Já os isótopos são versões do mesmo elemento com números diferentes de nêutrons.', 'bolt', [
        ['Um átomo neutro perdeu um elétron. Com que tipo de carga ele fica?', ['Positiva', 'Negativa', 'Continua neutro', 'Depende do seu tamanho'], 0, 'O elétron tem carga negativa. Quando ele sai, sobra uma carga positiva.'],
        ['Dois átomos são do mesmo elemento, mas são isótopos diferentes. O que muda entre eles?', ['O símbolo', 'O número de prótons', 'O número de nêutrons', 'O nome do elemento'], 2, 'Os isótopos têm o mesmo número de prótons e números diferentes de nêutrons.'],
        ['Um átomo neutro ganhou dois elétrons. Como ele fica?', ['Com duas cargas positivas a mais', 'Com duas cargas negativas a mais', 'Sem carga', 'Sem núcleo'], 1, 'Cada elétron que chega soma uma carga negativa.'],
        ["Se um átomo neutro ganha 1 elétron, qual carga ele passa a ter?", ["Zero", "Duas cargas positivas", "Negativa", "Positiva"], 2, "O elétron acrescenta uma carga negativa."],
        ["Se um átomo neutro perde 2 elétrons, qual é a carga que sobra?", ["−2", "0", "−1", "+2"], 3, "Cada elétron perdido retira uma carga negativa. Sobram duas cargas positivas."],
        ["Um átomo tem 6 prótons e 6 elétrons. Como ele está?", ["Neutro", "Com carga positiva", "Com carga negativa", "Sem núcleo"], 0, "As cargas positivas e negativas se equilibram."],
        ["Um átomo tem 4 prótons e 3 elétrons. Qual carga sobra?", ["−3", "+1", "−1", "0"], 1, "Há uma carga positiva a mais do que cargas negativas."],
        ["Um átomo tem 8 prótons e 9 elétrons. Qual carga sobra?", ["0", "+8", "−1", "+1"], 2, "Há um elétron a mais. Sobra uma carga negativa."],
        ["Como se chama um átomo que ficou com carga por ganhar ou perder elétrons?", ["Próton", "Nêutron", "Elemento novo", "Íon"], 3, "Um átomo com carga elétrica é um íon."],
        ["Dois átomos têm 6 prótons. Um tem 6 nêutrons e o outro tem 7. Como se chamam essas versões?", ["Isótopos", "Elétrons", "Compostos", "Grupos"], 0, "Eles são do mesmo elemento e têm números diferentes de nêutrons. Por isso são isótopos."],
        ["Um átomo perdeu um elétron. O número de prótons mudou?", ["Sim. Ficou sem prótons", "Não. A quantidade de prótons é a mesma", "Sim. Ele perdeu um próton", "Sim. Ganhou dois prótons"], 1, "Perder um elétron muda a carga. O núcleo fica com os mesmos prótons."],
        ["O que permanece igual em dois isótopos de oxigênio?", ["O total de prótons mais nêutrons", "A massa do núcleo", "O número de prótons", "O número de nêutrons"], 2, "São dois átomos do mesmo elemento. Por isso têm o mesmo número de prótons."],
        ["Um íon tinha carga +1 e ganhou um elétron. Como ele fica?", ["Com carga +2", "Com carga −2", "Com carga +3", "Neutro"], 3, "Uma carga negativa equilibra a carga positiva que sobrava."],
        ["O que acontece com o núcleo quando um átomo ganha um elétron?", ["Continua com os mesmos prótons e nêutrons", "Ganha um próton", "Perde um nêutron", "Vira um elétron"], 0, "O elétron fica ao redor do núcleo. Ele muda a carga, sem alterar o núcleo."],
        ["Qual par pode ser de isótopos do mesmo elemento?", ["3 prótons e 1 nêutron; 4 prótons e 1 nêutron", "2 prótons e 1 nêutron; 2 prótons e 2 nêutrons", "2 prótons e 2 nêutrons; 3 prótons e 2 nêutrons", "1 próton e 1 nêutron; 2 prótons e 1 nêutron"], 1, "Isótopos têm o mesmo número de prótons e números diferentes de nêutrons."]
      ]]
    ]
  },
  {
    name: 'Como os átomos se juntam', color: 'orange', icon: 'link',
    lessons: [
      ['Quando cargas se atraem', 'Cargas positivas e negativas se atraem. Quando a atração mantém juntos íons de cargas opostas, é uma ligação iônica. No sal de cozinha, o íon de sódio tem carga positiva e o íon cloreto tem carga negativa.', 'bolt', [
        ['Quais são as duas cargas que se atraem?', ['Positiva e positiva', 'Negativa e negativa', 'Positiva e negativa', 'Duas sem carga'], 2, 'Uma carga positiva atrai uma negativa. Cargas iguais se repelem.'],
        ['Qual destes é um exemplo de material feito de íons?', ['Gás oxigênio', 'Água pura', 'Gás carbônico', 'Sal de cozinha'], 3, 'No sal de cozinha, os íons de sódio e cloreto ficam juntos por causa da atração entre suas cargas.'],
        ['Um íon tem carga +2. Quantos íons com carga −1 equilibram essa carga?', ['Dois', 'Um', 'Três', 'Nenhum'], 0, 'Duas cargas de −1 somam −2 e equilibram a carga +2.'],
        ["Como se chama a atração que mantém juntos íons de cargas opostas?", ["Evaporação", "Ligação metálica", "Condensação", "Ligação iônica"], 3, "A ligação iônica é a atração elétrica entre íons de sinais opostos."],
        ["O que acontece quando dois íons negativos se aproximam?", ["Eles se repelem", "Eles se atraem", "Eles viram água", "Eles perdem os núcleos"], 0, "Cargas de mesmo sinal se repelem."],
        ["Um íon positivo se aproxima de outro íon positivo. O que acontece?", ["Eles ficam neutros automaticamente", "Eles se repelem", "Eles se atraem", "Eles formam uma gota"], 1, "Duas cargas positivas têm o mesmo sinal e se repelem."],
        ["No sal de cozinha, qual íon tem carga positiva?", ["Os dois íons", "Nenhum dos dois íons", "O íon de sódio", "O íon cloreto"], 2, "O íon de sódio é positivo. O íon cloreto é negativo."],
        ["No sal de cozinha, qual íon tem carga negativa?", ["O íon de sódio", "Ambos têm carga negativa", "Ambos são neutros", "O íon cloreto"], 3, "O cloreto é o íon negativo do sal de cozinha."],
        ["Qual íon é atraído por um íon de carga +1?", ["Um íon de carga −1", "Outro íon de carga +1", "Um íon de carga +2", "Um íon de carga +3"], 0, "O sinal negativo é o oposto do positivo. Por isso ocorre atração."],
        ["Uma carga +1 se junta a uma carga −1. Qual é o total?", ["+1", "0", "+2", "−2"], 1, "Uma carga positiva e outra negativa de mesmo tamanho se equilibram."],
        ["Qual par de íons soma carga zero?", ["−2 e −2", "+2 e −1", "+2 e −2", "+2 e +2"], 2, "Somando +2 e −2, o resultado é zero."],
        ["Uma carga +3 precisa de quantas cargas −1 para ficar equilibrada?", ["Uma", "Duas", "Quatro", "Três"], 3, "Três cargas −1 somam −3, que equilibra +3."],
        ["Um íon ganhou um elétron e ficou negativo. Que tipo de íon pode atraí-lo?", ["Um íon positivo", "Outro íon negativo", "Só um íon mais pesado", "Só um íon da mesma cor"], 0, "Um íon negativo é atraído por um íon positivo."],
        ["Imagine cartões com sinais + e − representando íons. Qual grupo soma zero?", ["Três + e um −", "Dois + e dois −", "Dois + e um −", "Um + e dois −"], 1, "Dois sinais positivos e dois negativos de mesmo valor se equilibram."],
        ["Em um cristal de sal, como os íons ficam juntos?", ["Os íons ficam sem carga", "O cristal é preso por fios invisíveis", "As cargas opostas se atraem", "Todas as cargas são iguais e se atraem"], 2, "O cristal é feito de vários íons. A atração entre cargas de sinais opostos ajuda a manter sua estrutura."]
      ]],
      ['Quando átomos compartilham', 'Em algumas ligações, dois átomos compartilham elétrons. É a ligação covalente. Um par de elétrons compartilhado faz uma ligação simples. Dois pares fazem uma ligação dupla. Átomos ligados dessa forma podem formar moléculas, como as da água e do gás oxigênio.', 'link', [
        ['O que dois átomos compartilham numa ligação covalente?', ['O núcleo', 'Elétrons', 'Prótons', 'Nêutrons'], 1, 'Eles compartilham elétrons. Esse compartilhamento mantém os átomos ligados.'],
        ['Numa ligação dupla, quantos pares de elétrons os átomos compartilham?', ['Quatro', 'Um', 'Três', 'Dois'], 3, 'Uma ligação dupla tem dois pares de elétrons compartilhados.'],
        ['Qual dessas moléculas tem só dois átomos, ambos de oxigênio (O)?', ['Água (H₂O)', 'Gás carbônico (CO₂)', 'Gás oxigênio (O₂)', 'Gás nitrogênio (N₂)'], 2, 'Em O₂, a letra O é o símbolo do oxigênio e o número 2 mostra que são dois átomos.'],
        ["Qual nome damos à ligação em que átomos compartilham elétrons?", ["Ligação covalente", "Ligação iônica", "Ligação metálica", "Condensação"], 0, "Na ligação covalente, dois átomos compartilham elétrons."],
        ["Quantos pares de elétrons os átomos compartilham numa ligação simples?", ["Nenhum", "Um", "Dois", "Três"], 1, "Na ligação simples compartilha-se um par de elétrons."],
        ["Um par tem dois elétrons. Quantos elétrons compartilhados há em uma ligação simples?", ["4", "6", "2", "1"], 2, "Uma ligação simples tem um par, ou seja, dois elétrons compartilhados."],
        ["Uma ligação dupla tem dois pares. Quantos elétrons são compartilhados ao todo?", ["2", "3", "8", "4"], 3, "Cada par tem dois elétrons. Dois pares somam quatro elétrons."],
        ["Qual ligação compartilha mais pares de elétrons?", ["A dupla", "A simples", "As duas compartilham a mesma quantidade", "Nenhuma compartilha pares"], 0, "A dupla compartilha dois pares, e a simples compartilha um."],
        ["O que representa o 2 pequeno na fórmula H₂?", ["Duas moléculas de hidrogênio", "Dois átomos de hidrogênio", "Dois átomos de hélio", "Dois átomos de oxigênio"], 1, "H é o símbolo do hidrogênio. O 2 pequeno conta os átomos de H na molécula."],
        ["Na molécula de água (H₂O), quantos átomos de hidrogênio existem?", ["3", "0", "2", "1"], 2, "O 2 pequeno ao lado do H conta os átomos de hidrogênio."],
        ["Na molécula de água (H₂O), qual outro elemento está ligado ao hidrogênio?", ["Carbono", "Sódio", "Cloro", "Oxigênio"], 3, "O símbolo O indica um átomo de oxigênio na molécula de água."],
        ["Qual fórmula mostra dois átomos de nitrogênio ligados numa molécula?", ["N₂", "O₂", "H₂", "CO₂"], 0, "N é o símbolo do nitrogênio, e o 2 pequeno mostra que há dois desses átomos."],
        ["Quantos átomos há ao todo numa molécula de água (H₂O)?", ["4", "3", "1", "2"], 1, "A água tem 2 átomos de hidrogênio e 1 de oxigênio. São 3 átomos."],
        ["Qual símbolo aparece na fórmula do gás carbônico (CO₂) para mostrar o carbono?", ["Ca", "Cl", "C", "O"], 2, "C é o símbolo do carbono. O indica o oxigênio."],
        ["Qual destas moléculas tem dois átomos de elementos diferentes?", ["Gás oxigênio (O₂)", "Gás nitrogênio (N₂)", "Gás hidrogênio (H₂)", "Monóxido de carbono (CO)"], 3, "CO tem um átomo de carbono e um de oxigênio."]
      ]],
      ['O segredo dos metais', 'O cobre e o alumínio são metais. Nos metais, alguns elétrons podem circular pelo material. Isso ajuda a eletricidade a passar. Muitos metais também podem ser moldados em folhas finas, como o papel-alumínio.', 'layers', [
        ['O que se move no metal e ajuda a eletricidade a passar?', ['Elétrons', 'Nêutrons', 'Pedaços do fio', 'Átomos inteiros'], 0, 'Alguns elétrons conseguem se mover pelo metal e levar carga elétrica de um ponto a outro.'],
        ['Qual destes materiais é um metal usado em fios elétricos?', ['Açúcar', 'Cobre', 'Vidro', 'Gelo'], 1, 'O cobre é usado em fios porque deixa a eletricidade passar com facilidade.'],
        ['O papel-alumínio mostra que alguns metais podem virar o quê?', ['Gotas de água', 'Grãos de sal', 'Folhas finas', 'Vapor de água'], 2, 'O alumínio pode ser achatado em folhas bem finas. Essa capacidade se chama maleabilidade.'],
        ["Qual objeto costuma ser feito de metal?", ["Uma borracha escolar", "Uma panela de alumínio", "Uma régua de madeira", "Uma garrafa de vidro"], 1, "O alumínio é um metal muito usado em panelas."],
        ["Qual destes é um bom material para a parte de dentro de um fio elétrico?", ["Vidro", "Borracha", "Cobre", "Papel"], 2, "O cobre deixa a corrente elétrica passar com facilidade."],
        ["Por que muitos fios elétricos têm uma capa de plástico?", ["O plástico transforma eletricidade em metal", "O plástico conduz melhor que o cobre", "O plástico serve para o cobre desaparecer", "O plástico dificulta a passagem da eletricidade para fora do fio"], 3, "A capa funciona como isolante. Ela ajuda a impedir o contato direto com o metal."],
        ["Dizemos que o cobre é condutor. O que isso quer dizer num fio?", ["Que deixa a corrente elétrica passar com facilidade", "Que sempre bloqueia a eletricidade", "Que muda para plástico ao esfriar", "Que nunca pode ser dobrado"], 0, "Um condutor é um material pelo qual a corrente elétrica passa com facilidade."],
        ["Qual destes objetos mostra um metal que virou uma folha bem fina?", ["Um prato de vidro", "Um pedaço de papel-alumínio", "Uma folha de caderno", "Um pano"], 1, "O papel-alumínio é uma folha fina feita de metal."],
        ["Como se chama a capacidade de um metal de ser moldado em lâminas finas?", ["Condensação", "Acidez", "Maleabilidade", "Evaporação"], 2, "A maleabilidade permite produzir chapas e folhas de metal."],
        ["Um ourives bate de leve numa tira de metal para deixá-la mais fina. Que propriedade ele usa?", ["A capacidade de virar gás na hora", "A capacidade de se dissolver no ar", "A capacidade de perder todos os elétrons", "A capacidade de mudar a forma do metal"], 3, "A batida muda a forma do metal. Isso é um exemplo de maleabilidade."],
        ["Qual material costuma espalhar calor mais depressa?", ["Alumínio", "Madeira", "Cortiça", "Isopor"], 0, "O alumínio, como muitos metais, conduz bem o calor."],
        ["Por que uma panela de metal pode ter cabo de madeira ou de plástico resistente?", ["O cabo aquece mais rápido do que o metal", "O cabo dificulta a passagem do calor para a mão", "O cabo distrai o fogo", "O cabo deixa o metal virar água"], 1, "Madeira e muitos plásticos conduzem menos calor que o metal."],
        ["Um fio tem cobre dentro e plástico por fora. Qual parte leva a corrente de uma ponta a outra?", ["As duas partes do mesmo jeito", "O ar do lado de fora", "O cobre", "O plástico"], 2, "O cobre é condutor. O plástico da capa ajuda a isolar."],
        ["O que acontece com alguns elétrons dentro de um metal?", ["Viraram nêutrons", "Sempre ficam todos presos num só ponto", "Precisam sair do metal para o fio funcionar", "Podem se mover pelo material"], 3, "A capacidade de se mover pelo metal ajuda os elétrons a conduzir eletricidade."],
        ["Uma latinha de alumínio ficou amassada. Que mudança aconteceu?", ["Uma mudança de forma", "Uma mudança de metal para vidro", "Uma mudança de sólido para gás", "O alumínio virou açúcar"], 0, "A latinha mudou de forma, mas continua sendo feita de alumínio."]
      ]]
    ]
  },
  {
    name: 'Coisas que se transformam', color: 'pink', icon: 'flask',
    lessons: [
      ['Quando surge algo novo', 'Uma reação química acontece quando substâncias se transformam e dão origem a outras. Chamamos as substâncias do começo de reagentes. Chamamos as novas de produtos. Formar ferrugem é um exemplo de reação.', 'flask', [
        ['Qual dessas mudanças forma uma nova substância?', ['Um gelo que derrete', 'Uma poça que seca', 'Um copo de vidro que quebra', 'Um portão de ferro que enferruja'], 3, 'Ao enferrujar, o ferro reage com o oxigênio na presença de água. Assim se forma a ferrugem.'],
        ['Qual nome damos às substâncias que entram numa reação?', ['Produtos', 'Reagentes', 'Misturadores', 'Sobras'], 1, 'Os reagentes são as substâncias que participam da reação. Os produtos são as que se formam.'],
        ['Em qual caso aparecem bolhas sem que surja uma substância nova?', ['Num comprimido efervescente na água', 'Na água fervendo', 'Num bolo crescendo no forno', 'Numa reação de vinagre com bicarbonato'], 1, 'As bolhas da água fervendo contêm vapor de água. A água apenas passou de líquido para gás.'],
        ["Qual destes casos é um exemplo de reação química?", ["Um gelo derretendo", "Uma poça secando", "Um bolo assando", "Um papel sendo cortado"], 2, "Ao assar, os ingredientes do bolo passam por mudanças que formam novas substâncias."],
        ["Qual destes casos muda só a forma de um material?", ["Um prego enferruja", "Uma maçã cortada escurece com o tempo", "Um ovo cozinha", "Uma folha de papel é rasgada"], 3, "Ao rasgar, os pedaços continuam feitos de papel."],
        ["Como chamamos as novas substâncias que se formam numa reação?", ["Produtos", "Reagentes", "Misturadores", "Recipientes"], 0, "Os produtos são as substâncias que aparecem depois da reação acontecer."],
        ["O gelo derrete e fica líquido. Por que essa mudança é física?", ["Porque todo gelo é sal", "Porque a substância continua sendo água", "Porque surge ferro", "Porque se forma uma substância nova"], 1, "Água sólida e água líquida são a mesma substância em estados diferentes."],
        ["Qual destas mudanças é um exemplo do ferro reagindo com o ambiente?", ["Um prego fica torto ao ser batido", "Um prego muda de lugar", "Um prego fica coberto de ferrugem", "Um prego cai da mesa"], 2, "A ferrugem se forma quando o ferro reage com oxigênio na presença de água."],
        ["A parte cortada de uma maçã escurece com o passar do tempo. O que pode causar isso?", ["O açúcar virando areia", "A luz obrigando a maçã a congelar", "Uma mudança de tamanho da faca", "Uma reação com o oxigênio do ar"], 3, "Substâncias da maçã reagem com o oxigênio, o que ajuda a causar a cor escura."],
        ["Qual mudança pode acontecer sem uma reação química?", ["Amassar uma lata", "Cozinhar um ovo", "Fazer um bolo assar", "Deixar ferro enferrujar"], 0, "Amassar muda a forma, mas a lata continua feita do mesmo material."],
        ["O fermento biológico na massa de pão libera um gás. O que esse gás ajuda a fazer?", ["Fazer a massa perder todo o volume", "Deixar a massa crescer", "Transformar a massa toda em sal", "Congelar a massa"], 1, "O gás forma pequenas bolhas que ocupam espaço e ajudam a massa a crescer."],
        ["Por que observar bolhas nem sempre prova que aconteceu uma reação química?", ["Porque só o gelo faz bolhas", "Porque gases não ocupam espaço", "Porque a água fervendo também tem bolhas", "Porque nenhuma reação forma gás"], 2, "Na água fervendo, as bolhas são de vapor, uma mudança de estado."],
        ["No caso do ferro enferrujando, qual é um produto visível?", ["Gelo", "Fumaça", "Sal de cozinha", "Ferrugem"], 3, "A ferrugem é o material que se forma sobre o ferro durante essa reação."],
        ["Qual frase combina com uma reação química?", ["Algumas substâncias dão origem a outras", "O material só muda de lugar", "Os átomos desaparecem", "A substância sempre vira gelo"], 0, "Numa reação, os átomos se rearranjam e formam novas substâncias."],
        ["Qual par mostra duas mudanças químicas?", ["Água evaporando e vapor virando gotas", "Ferrugem se formando e um ovo cozinhando", "Água congelando e gelo derretendo", "Papel sendo cortado e lata sendo amassada"], 1, "Ferrugem se formando e ovo cozinhando envolvem mudanças nas substâncias."]
      ]],
      ['Contando átomos numa reação', 'Em uma reação, os átomos trocam de lugar e formam novas combinações. Dá para imaginar peças de montar sendo reorganizadas. A quantidade de átomos de cada elemento precisa ser igual antes e depois. Para acertar a conta, ajustamos os números na frente das fórmulas.', 'layers', [
        ['Ao acertar a conta de uma reação, que números podemos mudar?', ['Os do nome do elemento', 'Os pequenos dentro da fórmula', 'Os que ficam na frente das fórmulas', 'Os da tabela periódica'], 2, 'Os números da frente dizem quantas cópias de cada fórmula entram na conta. Mudar o número pequeno mudaria a substância.'],
        ['Uma molécula de água (H₂O) tem 2 átomos de hidrogênio. Quantos há em 2 moléculas de água?', ['4', '1', '2', '6'], 0, 'São 2 átomos em cada molécula. Juntando 2 + 2, temos 4.'],
        ['Antes de uma reação havia 4 átomos de oxigênio. Quantos devem existir depois?', ['1', '2', '8', '4'], 3, 'Os átomos se reorganizam. Os 4 átomos de oxigênio continuam ali, agora em outras combinações.'],
        ["Numa reação, o que acontece com os átomos dos elementos?", ["Eles desaparecem todos", "Todos se transformam em ferro", "Sempre passam a ter o dobro da quantidade", "Eles se rearranjam"], 3, "Os átomos se juntam de outras formas. O número de átomos de cada elemento continua igual."],
        ["Quantos átomos de oxigênio há em uma molécula de O₂?", ["2", "1", "3", "4"], 0, "O número 2 pequeno mostra que a molécula tem dois átomos de oxigênio."],
        ["Na fórmula CO₂, quantos átomos de oxigênio há?", ["0", "2", "1", "3"], 1, "O 2 pequeno depois do O indica dois átomos de oxigênio."],
        ["Na fórmula CO₂, quantos átomos de carbono há?", ["3", "0", "1", "2"], 2, "Como o C aparece sem número pequeno, ele conta como um átomo."],
        ["Em 2 CO₂, o 2 grande na frente indica o quê?", ["Dois átomos de carbono em cada molécula", "Dois símbolos O em cada molécula", "Que não há carbono", "Duas moléculas de CO₂"], 3, "O número na frente vale para a fórmula toda. Temos duas cópias de CO₂."],
        ["Cada molécula de O₂ tem 2 átomos. Quantos átomos há em 3 moléculas de O₂?", ["6", "2", "3", "5"], 0, "São três grupos de dois átomos. 2 + 2 + 2 = 6."],
        ["Quantos átomos de oxigênio há em 2 moléculas de água (2 H₂O)?", ["6", "2", "1", "4"], 1, "Cada molécula tem 1 oxigênio. Duas moléculas têm 1 + 1 = 2."],
        ["Quantos átomos de hidrogênio há no total em 3 moléculas de água (3 H₂O)?", ["3", "9", "6", "2"], 2, "Cada molécula tem dois hidrogênios. Três moléculas somam 2 + 2 + 2 = 6."],
        ["Uma conta mostra 5 átomos de um elemento antes da reação e 3 depois. A conta está certa?", ["Sim. Os átomos sempre somem aos poucos", "Sim. Qualquer quantidade vale", "Sim, se a reação estiver fria", "Não. O número desse elemento deve ser igual dos dois lados"], 3, "Se um lado tem 5 átomos desse elemento e o outro tem 3, a equação ainda precisa ser ajustada."],
        ["Uma reação começa com 2 átomos de carbono e 4 de oxigênio. Como deve terminar a contagem?", ["Com 2 de carbono e 4 de oxigênio", "Com 4 de carbono e 2 de oxigênio", "Com 6 de carbono e nenhum de oxigênio", "Com 2 de cada"], 0, "É preciso conservar a quantidade de cada elemento separadamente."],
        ["Ao trocar o 2 pequeno de H₂O por outro número, o que muda?", ["Apenas o número de moléculas", "A fórmula da substância", "Apenas o tamanho das letras", "A posição da fórmula na página"], 1, "O número pequeno indica átomos dentro de cada molécula. Ao mudá-lo, escrevemos outra fórmula."],
        ["Se antes há 1 carbono e 2 oxigênios e depois há 2 carbonos e 1 oxigênio, o total de átomos é 3 dos dois lados. A equação está certa?", ["Sim. O carbono virou oxigênio", "Sim. O oxigênio virou carbono", "Não. A quantidade de cada elemento mudou", "Sim. Basta o total dos átomos ser igual"], 2, "O total pode ser igual e ainda assim a conta estar errada. Cada elemento precisa ter a mesma quantidade antes e depois."]
      ]],
      ['Limão, sabão e pH', 'O suco de limão é ácido e a água com sabão costuma ser básica. O pH é um número que ajuda a entender essa diferença. Em misturas com água a 25 °C, pH abaixo de 7 indica acidez. pH 7 é neutro, e acima de 7 indica que a solução é básica.', 'droplet', [
        ['O suco de limão tem pH abaixo de 7. O que isso quer dizer?', ['Que ele é neutro', 'Que ele é ácido', 'Que ele é básico', 'Que ele é feito só de água'], 1, 'Um pH abaixo de 7 indica acidez, como no suco de limão.'],
        ['Qual destes números de pH é o maior?', ['pH 2', 'pH 11', 'pH 7', 'pH 5'], 1, '11 é maior que 2, 7 e 5. Um pH 11 indica que a solução é básica.'],
        ['Qual é o pH da água pura a 25 °C?', ['0', '14', '7', '1'], 2, 'Nessa temperatura, a água pura tem pH 7. Dizemos que ela é neutra.'],
        ["O que o pH ajuda a descobrir sobre uma mistura com água?", ["Se ela é ácida, neutra ou básica", "Se ela é pesada ou leve", "Se ela é clara ou escura", "Há quantos dias ela foi feita"], 0, "O pH ajuda a descrever a acidez ou a basicidade de uma mistura com água."],
        ["Qual destes exemplos costuma ser ácido?", ["Gelo de água pura", "Suco de limão", "Água pura", "Água com sabão"], 1, "O suco de limão tem substâncias ácidas, como o ácido cítrico."],
        ["Que tipo de mistura costuma ser a água com sabão?", ["Sempre neutra", "Sempre congelada", "Básica", "Ácida"], 2, "A água com sabão geralmente tem pH acima de 7."],
        ["Qual destas soluções está na faixa ácida a 25 °C?", ["pH 7", "pH 9", "pH 12", "pH 4"], 3, "Um pH abaixo de 7 indica acidez nessa temperatura."],
        ["Qual destas soluções está na faixa básica a 25 °C?", ["pH 10", "pH 7", "pH 5", "pH 2"], 0, "Um pH acima de 7 indica que a solução é básica nessa temperatura."],
        ["Entre soluções de pH 3 e pH 5 a 25 °C, qual é mais ácida?", ["As duas têm a mesma acidez", "A de pH 3", "A de pH 5", "As duas são neutras"], 1, "Entre esses valores, o pH menor indica maior acidez."],
        ["Entre pH 6 e pH 8 a 25 °C, qual valor indica uma solução básica?", ["Os dois", "Nenhum dos dois", "pH 8", "pH 6"], 2, "O pH 8 fica acima de 7. O pH 6 fica abaixo de 7."],
        ["O que uma fita própria para medir pH costuma fazer quando encosta num líquido?", ["Pesa o líquido", "Deixa o líquido sempre neutro", "Mostra a idade do líquido", "Muda de cor de acordo com o pH"], 3, "Comparamos a cor da fita com uma escala para estimar o pH."],
        ["Uma mistura tem pH 7 e outra tem pH 9, ambas a 25 °C. Qual é neutra?", ["A de pH 7", "A de pH 9", "As duas", "Nenhuma"], 0, "A 25 °C, pH 7 é neutro. Já pH 9 indica uma solução básica."],
        ["Qual destas opções tem o menor valor de pH?", ["pH 13", "pH 1", "pH 4", "pH 8"], 1, "1 é o menor número entre os quatro valores."],
        ["Um líquido tem pH 4 e outro tem pH 11, ambos a 25 °C. Qual está abaixo do valor neutro?", ["Os dois", "Nenhum dos dois", "O de pH 4", "O de pH 11"], 2, "4 está abaixo de 7. O líquido de pH 4 é ácido."],
        ["Vinagre tem pH abaixo de 7. Como ele é classificado?", ["Neutro", "Básico", "Sólido", "Ácido"], 3, "Um pH abaixo de 7 indica acidez em uma solução como o vinagre."]
      ]]
    ]
  }
];

const elements = [
  ['H','Hidrogênio',1,1,'ametal'], ['He','Hélio',18,1,'nobre'],
  ['Li','Lítio',1,2,'alcalino'], ['Be','Berílio',2,2,'alcalinoterroso'], ['B','Boro',13,2,'semimetal'], ['C','Carbono',14,2,'ametal'], ['N','Nitrogênio',15,2,'ametal'], ['O','Oxigênio',16,2,'ametal'], ['F','Flúor',17,2,'halogenio'], ['Ne','Neônio',18,2,'nobre'],
  ['Na','Sódio',1,3,'alcalino'], ['Mg','Magnésio',2,3,'alcalinoterroso'], ['Al','Alumínio',13,3,'metal'], ['Si','Silício',14,3,'semimetal'], ['P','Fósforo',15,3,'ametal'], ['S','Enxofre',16,3,'ametal'], ['Cl','Cloro',17,3,'halogenio'], ['Ar','Argônio',18,3,'nobre'],
  ['K','Potássio',1,4,'alcalino'], ['Ca','Cálcio',2,4,'alcalinoterroso']
];
