function renderElementMemory() {
  const game = document.querySelector('#element-memory');
  game.innerHTML = `
    <div class="rail-heading"><span class="tile purple">${icon('memory')}</span><h2 id="memory-title">Memória dos elementos</h2></div>
    <p>Vire duas cartas e encontre o nome e o símbolo do mesmo elemento. Por exemplo, <strong>Oxigênio</strong> faz par com <strong>O</strong>.</p>
    <form class="memory-controls">
      <label for="memory-level">Tamanho do jogo
        <select id="memory-level">
          <option value="4">Fácil · 4 pares</option>
          <option value="6">Médio · 6 pares</option>
          <option value="8">Difícil · 8 pares</option>
        </select>
      </label>
      <button class="button primary" type="submit">Começar jogo</button>
    </form>
    <div class="memory-board" role="group" aria-label="Cartas do jogo"></div>
    <div class="memory-feedback" hidden>
      <div class="memory-score"></div>
      <p class="memory-message" role="status"></p>
      <button class="button lesson-button memory-hide-cards" type="button" hidden>Desvirar cartas</button>
    </div>`;

  const controls = game.querySelector('form');
  const level = game.querySelector('#memory-level');
  const play = controls.querySelector('button');
  const board = game.querySelector('.memory-board');
  const footer = game.querySelector('.memory-feedback');
  const score = game.querySelector('.memory-score');
  const message = game.querySelector('.memory-message');
  const hideCards = game.querySelector('.memory-hide-cards');
  let cards, buttons, openCards, matches, attempts;

  function updateScore() {
    score.textContent = matches + ' de ' + cards.length / 2 + ' pares · ' + attempts + (attempts === 1 ? ' tentativa' : ' tentativas');
  }

  function showCard(index, state) {
    const card = cards[index];
    const button = buttons[index];
    const label = 'Carta ' + (index + 1);
    const kind = card.isSymbol ? 'símbolo' : 'nome';
    button.dataset.state = state;
    button.textContent = state === 'hidden' ? '?' : card.text;
    button.setAttribute('aria-label', state === 'hidden'
      ? label + ', virada para baixo'
      : label + ', ' + kind + ' ' + card.text + (state === 'matched' ? ', par encontrado' : ''));
    button.setAttribute('aria-disabled', state !== 'hidden');
  }

  controls.addEventListener('submit', event => {
    event.preventDefault();
    const selected = shuffle([...elements]).slice(0, Number(level.value));
    cards = shuffle(selected.flatMap(([symbol, name]) => [
      { symbol, name, text: symbol, isSymbol: true },
      { symbol, name, text: name, isSymbol: false }
    ]));
    openCards = [];
    matches = 0;
    attempts = 0;
    board.innerHTML = cards.map((_, index) =>
      '<button class="memory-card" type="button" data-card="' + index + '"></button>'
    ).join('');
    buttons = [...board.querySelectorAll('button')];
    buttons.forEach((_, index) => showCard(index, 'hidden'));
    play.textContent = 'Nova partida';
    hideCards.hidden = true;
    footer.hidden = false;
    updateScore();
    message.textContent = 'Escolha duas cartas.';
    buttons[0].focus();
  });

  board.addEventListener('click', event => {
    const button = event.target.closest('.memory-card');
    if (!button || button.dataset.state !== 'hidden' || openCards.length === 2) return;
    const index = Number(button.dataset.card);
    showCard(index, 'open');
    openCards.push(index);
    if (openCards.length === 1) {
      message.textContent = cards[index].text + '. Agora escolha a segunda carta.';
      return;
    }

    const [first, second] = openCards;
    const card = cards[first];
    attempts++;
    if (card.symbol === cards[second].symbol) {
      showCard(first, 'matched');
      showCard(second, 'matched');
      openCards = [];
      matches++;
      const complete = matches === cards.length / 2;
      message.textContent = card.name + ' tem o símbolo ' + card.symbol + '. ' +
        (complete ? 'Parabéns! Você encontrou todos os pares!' : 'Você encontrou um par!');
      if (complete) play.textContent = 'Jogar de novo';
    } else {
      showCard(first, 'miss');
      showCard(second, 'miss');
      message.textContent = card.text + ' e ' + cards[second].text + ' não formam um par. Desvire as cartas e tente de novo.';
      hideCards.hidden = false;
      hideCards.focus();
    }
    updateScore();
  });

  hideCards.addEventListener('click', () => {
    const [first, second] = openCards;
    showCard(first, 'hidden');
    showCard(second, 'hidden');
    openCards = [];
    hideCards.hidden = true;
    message.textContent = 'Escolha mais duas cartas.';
    buttons[first].focus();
  });
}
