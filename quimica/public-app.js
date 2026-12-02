const glyphs = {
  flask: '<path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-8V3M8 15h8"/><path d="M12 12h.01M11 18h.01"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',
  repeat: '<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3"/>',
  grid: '<rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><rect x="14.5" y="14.5" width="6" height="6" rx="1"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
  memory: '<rect x="8" y="4" width="12" height="16" rx="2"/><path d="M4 16V8m8 4h4m-2-2v4"/>',
  chart: '<path d="M4 4v16h17M9 15v-3m5 3V8m5 7V5"/>',
  user: '<circle cx="12" cy="8" r="3"/><path d="M5.5 20v-1.5a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4V20"/>',
  fire: '<path fill="currentColor" stroke="none" d="M13.6 1.7c1 4.8-1.9 6 1.2 9 .9-.7 1.5-1.8 1.6-3.2 3 2.8 4.3 5.2 4.3 8a8.7 8.7 0 0 1-17.4 0c0-3.2 2-6.5 4.2-8.8-.2 2.3.6 3.1 1.6 3.9.2-3.9 3.3-5.5 4.5-8.9Z"/><path fill="#fff0dd" stroke="none" d="M12.6 12.1c.3 2.5 1.7 3.1 2.4 4.3 1.2 2-.3 4.5-2.9 4.5-2 0-3.6-1.3-3.6-3.4 0-2 1.9-3.9 4.1-5.4Z"/>',
  bolt: '<path d="m13 2-8 12h6l-1 8 9-12h-6l1-8Z"/>',
  atom: '<ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  droplet: '<path d="M12 2.5c2.2 4.4 6.5 7.5 6.5 11.7a6.5 6.5 0 0 1-13 0c0-4.2 4.3-7.3 6.5-11.7Z"/><path d="M9 15a3 3 0 0 0 2 3"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  link: '<path d="m10 13 4-4m-6 6-1 1a3.5 3.5 0 0 1-5-5l4.5-4.5a3.5 3.5 0 0 1 5 0m1 11a3.5 3.5 0 0 0 5 0L22 13a3.5 3.5 0 0 0-5-5l-1 1" transform="translate(0 1)"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  award: '<circle cx="12" cy="9" r="5.5"/><path d="m8 13-3 7 4-.7 3 2 1-6m3-2 3 7-4-.7-3 2"/>',
  book: '<path d="M12 6c-2-2-5-2.5-9-2v15c4-.5 7 0 9 2 2-2 5-2.5 9-2V4c-4-.5-7 0-9 2Zm0 0v15"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  play: '<path fill="currentColor" stroke="none" d="M8 5.9a1 1 0 0 1 1.5-.8l10 6a1 1 0 0 1 0 1.8l-10 6a1 1 0 0 1-1.5-.8Z"/>'
};
const icon = (name) => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + glyphs[name] + '</svg>';
document.querySelectorAll('[data-icon]').forEach(node => node.innerHTML = icon(node.dataset.icon));

const main = document.querySelector('#main');
const rail = document.querySelector('#rail');
const dialog = document.querySelector('#lesson-dialog');
const lessonBox = document.querySelector('#lesson');
const tracks = {
  children: {
    units: course,
    storage: 'quimica-em-jogo-v1',
    title: 'A química está<br>em todo lugar!',
    description: 'Do gelo no copo ao ar no balão, descubra a química brincando.'
  },
  advanced: {
    units: advancedCourse,
    storage: 'quimica-na-web-jovens-adultos-v1',
    title: 'Explore a química<br>no seu ritmo.',
    description: 'Pratique conceitos, faça cálculos e entenda situações do cotidiano.'
  }
};
const trackPreference = 'quimica-na-web-trilha';
const trackPicker = document.querySelector('.track-picker');
let activeTrack = 'children';
try {
  if (localStorage.getItem(trackPreference) === 'advanced') activeTrack = 'advanced';
} catch {}
let units, lessons, progress;
loadTrack();

function loadTrack() {
  units = tracks[activeTrack].units;
  lessons = units.flatMap((unit, unitIndex) =>
    unit.lessons.map(([name, note, symbol, questions]) => ({ unitIndex, name, note, symbol, questions }))
  ).map((lesson, id) => ({ ...lesson, id }));
  progress = readProgress();
}
const pages = { trilha: 'Trilha de química', revisao: 'Revisão', elementos: 'Elementos químicos', progresso: 'Meu progresso' };
const categories = { ametal: 'Ametal', nobre: 'Gás nobre', alcalino: 'Metal alcalino', alcalinoterroso: 'Metal alcalinoterroso', semimetal: 'Semimetal', halogenio: 'Halogênio', metal: 'Metal' };
const dailyGoal = 30;
const questionsPerRound = 3;
const passingScore = 2;

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(tracks[activeTrack].storage));
    if (saved) return { ...saved, rounds: saved.rounds ?? {} };
  } catch {}
  return { best: {}, days: {}, mistakes: [], rounds: {} };
}
let session;
let hasSessionUpdates = false;
let selectedElement = 0;

function saveProgress() {
  try { localStorage.setItem(tracks[activeTrack].storage, JSON.stringify(progress)); } catch {}
}
function dateKey(offset = 0) {
  const now = new Date();
  now.setDate(now.getDate() + offset);
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].join('-');
}
function streak() {
  let offset = progress.days[dateKey()] ? 0 : -1;
  let count = 0;
  while (progress.days[dateKey(offset--)]) count++;
  return count;
}
const hasPassed = id => (progress.best[id] ?? 0) >= passingScore;
const unlocked = id => id === 0 || hasPassed(id - 1);
const completion = () => lessons.filter(lesson => hasPassed(lesson.id)).length;
const nextLesson = () => lessons.find(lesson => !hasPassed(lesson.id));
const roundCount = lesson => Math.ceil(lesson.questions.length / questionsPerRound);
const nextRound = lesson => progress.rounds[lesson.id] ?? (hasPassed(lesson.id) ? 1 : 0);
const roundLabel = (lesson, round) => 'Rodada ' + (round + 1) + ' de ' + roundCount(lesson);

function updateStats() {
  const xpToday = progress.days[dateKey()] ?? 0;
  const xpTotal = Object.values(progress.days).reduce((total, xp) => total + xp, 0);
  const streakDays = streak();
  document.querySelector('#top-stats').innerHTML =
    '<span class="fire" title="Sequência de estudo" aria-label="Sequência de ' + streakDays + ' dias">' + icon('fire') + streakDays + '<span class="stat-unit"> dias</span></span>' +
    '<span class="xp" title="Pontos que você ganhou">' + icon('bolt') + xpTotal + ' XP</span>';
  const weekdays = Array.from({ length: 7 }, (_, index) => {
    const offset = index - 6;
    const date = new Date();
    date.setDate(date.getDate() + offset);
    const name = date.toLocaleDateString('pt-BR', { weekday: 'long' });
    return '<div class="week-day ' + (progress.days[dateKey(offset)] ? 'studied' : '') + (offset === 0 ? ' today' : '') + '" title="' + name + '"><span>' + name.slice(0, 2).replace(/^./, letter => letter.toUpperCase()) + '</span><span>' + (progress.days[dateKey(offset)] ? icon('check') : '') + '</span></div>';
  }).join('');
  rail.innerHTML = `
    <section class="rail-card goal">
      <div class="rail-heading"><span class="tile purple">${icon('target')}</span><h2>Meta de hoje</h2></div>
      <p>Ganhe 30 pontos (XP) hoje.</p>
      <div class="meter" role="progressbar" aria-label="Meta de hoje de XP" aria-valuemin="0" aria-valuemax="${dailyGoal}" aria-valuenow="${Math.min(xpToday, dailyGoal)}"><span style="width:${Math.min(xpToday / dailyGoal * 100, 100)}%"></span></div>
      <div class="goal-number"><strong>${xpToday} / ${dailyGoal} XP</strong>${xpToday >= dailyGoal ? '<span>Você bateu a meta!</span>' : ''}</div>
    </section>
    <section class="rail-card">
      <div class="rail-heading"><span class="tile peach">${icon('fire')}</span><h2>Dias de estudo</h2></div>
      <p>${streakDays ? streakDays + (streakDays === 1 ? ' dia seguido de estudo.' : ' dias seguidos de estudo.') : 'Faça uma lição para começar.'}</p>
      <div class="week" aria-label="Últimos sete dias">${weekdays}</div>
    </section>
    <section class="rail-card reference">
      <div class="rail-heading"><span class="tile mint">${icon('grid')}</span><h2>Elementos químicos</h2></div>
      <p>Conheça os 20 primeiros elementos, como o oxigênio e o cálcio.</p>
      <a class="text-link" href="#elementos">Ver os elementos</a>
    </section>
    ${location.hash !== '#progresso' ? `
      <section class="rail-card">
        <div class="rail-heading"><span class="tile purple">${icon('phone')}</span><h2>Química na web no celular</h2></div>
        <p>Coloque o ícone do site na tela inicial para voltar às suas lições.</p>
        <a class="text-link" href="#progresso">Como adicionar o ícone</a>
      </section>
    ` : ''}
  `;
}
function renderTrail() {
  const next = nextLesson();
  main.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow"><span>${icon('flask')}</span> QUÍMICA NO DIA A DIA</p>
        <h1>${tracks[activeTrack].title}</h1>
        <p>${tracks[activeTrack].description}</p>
        ${next ? '<button class="button lime" data-action="lesson" data-id="' + next.id + '">' + icon('play') + (next.id === 0 ? 'Começar a explorar' : 'Continuar a trilha') + '</button>' : '<a href="#revisao" class="button lime">Praticar de novo</a>'}
      </div>
      <div class="hero-art" aria-hidden="true"><div class="orbit"></div><img src="quimica/mascote.webp" alt=""></div>
    </section>
    <div class="quick-access">
      <a class="quick-card" href="portal-aluno.html">
        <span class="tile purple">${icon('user')}</span><strong>Área do Aluno</strong>
      </a>
      <button class="quick-card" type="button" data-action="private-lessons" aria-haspopup="dialog">
        <img src="quimica/aulas-particulares.webp" alt="" width="800" height="800"><strong>Aulas Particulares</strong>
      </button>
    </div>
    <div class="trail-title"><h2>Sua trilha</h2><span>${completion()} de ${lessons.length} lições concluídas</span></div>
    ${units.map((unit, unitIndex) => `
      <section class="unit ${unit.color}">
        <div class="unit-header"><span class="unit-icon">${icon(unit.icon)}</span><div><p>ETAPA ${unitIndex + 1}</p><h3>${unit.name}</h3></div><span class="unit-count">${lessons.filter(lesson => lesson.unitIndex === unitIndex && hasPassed(lesson.id)).length}/${unit.lessons.length}</span></div>
        <ol class="lesson-list">
          ${lessons.filter(lesson => lesson.unitIndex === unitIndex).map(lesson => {
            const passed = hasPassed(lesson.id);
            const ready = unlocked(lesson.id);
            return `
              <li class="lesson-row ${passed ? 'passed' : ready ? 'ready' : 'locked'}">
                <span class="node">${icon(passed ? 'check' : ready ? lesson.symbol : 'lock')}</span>
                <div class="lesson-name"><strong>${lesson.name}</strong><small>${ready ? lesson.questions.length + ' perguntas · ' + roundLabel(lesson, nextRound(lesson)) : 'Faça a lição anterior primeiro'}</small></div>
                ${ready ? '<button class="button lesson-button" data-action="lesson" data-id="' + lesson.id + '" aria-label="' + (passed ? 'Praticar ' : 'Iniciar ') + lesson.name + '">' + (passed ? 'Praticar' : 'Iniciar') + '</button>' : ''}
              </li>
            `;
          }).join('')}
        </ol>
      </section>
    `).join('')}
  `;
}
function renderReview() {
  const recent = lessons.filter(lesson => lesson.id in progress.best);
  main.innerHTML = `
    <div class="section-intro"><span class="tile purple">${icon('repeat')}</span><h1>Revisão</h1><p>Tente de novo as perguntas que você errou e relembre o que aprendeu.</p></div>
    <section class="panel">
      <h2>Perguntas para tentar de novo</h2>
      <p>${progress.mistakes.length ? 'Ainda dá para tentar ' + progress.mistakes.length + (progress.mistakes.length === 1 ? ' pergunta de novo.' : ' perguntas de novo.') + ' Você pode responder até 6 por vez.' : 'Se você errar uma pergunta, ela aparece aqui para você tentar de novo.'}</p>
      ${progress.mistakes.length ? '<button class="button primary" data-action="review">Tentar de novo</button>' : '<a class="button primary" href="#trilha">Ir para a trilha</a>'}
    </section>
    ${recent.length ? '<section class="panel"><h2>Lições que você já fez</h2><ul class="compact-list">' + recent.map(lesson => '<li><span>' + lesson.name + '</span><button class="button lesson-button" data-action="lesson" data-id="' + lesson.id + '">Praticar</button></li>').join('') + '</ul></section>' : ''}
  `;
}
function renderElements() {
  main.innerHTML = `
    <div class="section-intro"><span class="tile mint">${icon('grid')}</span><h1>Elementos químicos</h1><p>Conheça os 20 primeiros elementos e pratique seus símbolos.</p></div>
    <section class="panel" id="element-memory" aria-labelledby="memory-title"></section>
    <section class="panel element-panel">
      <h2>Escolha um elemento</h2>
      <div class="element-grid">${elements.map(([symbol, name, , , category], index) => '<button class="element ' + category + '" data-action="element" data-id="' + index + '" aria-label="' + name + '" aria-pressed="' + (selectedElement === index) + '"><small>' + (index + 1) + '</small><strong>' + symbol + '</strong></button>').join('')}</div>
      <div id="element-detail" class="element-detail" aria-live="polite"></div>
    </section>
  `;
  renderElementMemory();
  renderElementDetail();
}
function renderElementDetail() {
  const [symbol, name, group, period, category] = elements[selectedElement];
  document.querySelector('#element-detail').innerHTML = `<div class="element big ${category}">${symbol}</div><div><h3>${name}</h3><p>${categories[category]} · Coluna ${group} · Linha ${period}</p><p>Número atômico ${selectedElement + 1} · ${selectedElement + 1} ${selectedElement === 0 ? "próton" : "prótons"} no átomo</p></div>`;
}
function renderProgress() {
  const total = Object.values(progress.days).reduce((sum, xp) => sum + xp, 0);
  main.innerHTML = `
    <div class="section-intro"><span class="tile peach">${icon('chart')}</span><h1>Meu progresso</h1><p>Veja quantas lições você já fez e quantos pontos ganhou.</p></div>
    <div class="score-grid">
      <div class="panel"><span class="tile purple">${icon('bolt')}</span><strong>${total}</strong><span>Pontos ganhos</span></div>
      <div class="panel"><span class="tile mint">${icon('check')}</span><strong>${completion()}/${lessons.length}</strong><span>Lições concluídas</span></div>
      <div class="panel"><span class="tile peach">${icon('fire')}</span><strong>${streak()}</strong><span>${streak() === 1 ? 'Dia seguido' : 'Dias seguidos'}</span></div>
    </div>
    <section class="panel"><h2>Lições por etapa</h2><ul class="compact-list">${units.map((unit, index) => '<li><span>' + unit.name + '</span><strong>' + lessons.filter(lesson => lesson.unitIndex === index && hasPassed(lesson.id)).length + '/' + unit.lessons.length + '</strong></li>').join('')}</ul></section>
    <section class="panel phone-guide">
      <div class="rail-heading"><span class="tile purple">${icon('phone')}</span><h2>Coloque o site na tela inicial</h2></div>
      <p>Com o ícone na tela do celular, fica fácil voltar às suas lições. Se precisar, peça ajuda a um adulto.</p>
      <ul>
        <li><strong>iPhone:</strong> abra o site no Safari, toque em <strong>Compartilhar</strong> e escolha <strong>Adicionar à Tela de Início</strong>. Se aparecer <strong>Abrir como App da Web</strong>, deixe essa opção desligada para criar um atalho que abre no navegador padrão. Depois, toque em <strong>Adicionar</strong>.</li>
        <li><strong>Android:</strong> abra o site no Chrome e toque nos <strong>três pontinhos</strong>. Procure <strong>Adicionar à tela inicial</strong> ou <strong>Instalar e criar atalho</strong>, escolha <strong>Criar atalho</strong> se aparecer e toque em <strong>Adicionar</strong>.</li>
      </ul>
      <p><strong>Para guardar seus pontos:</strong> use o mesmo navegador, fora do modo anônimo, e mantenha os dados do site. Se seus pontos não aparecerem ao tocar no ícone, volte ao navegador em que você jogava. O ícone facilita o acesso. Se você apagar os dados do site ou trocar de celular, seu progresso pode ficar para trás.</p>
    </section>
  `;
}
function renderPage(focus = false) {
  const key = location.hash.slice(1);
  const page = Object.hasOwn(pages, key) ? key : 'trilha';
  document.querySelector('#page-label').textContent = pages[page];
  trackPicker.hidden = page === 'elementos';
  trackPicker.querySelectorAll('[data-track]').forEach(button =>
    button.setAttribute('aria-pressed', button.dataset.track === activeTrack)
  );
  document.querySelectorAll('[data-page]').forEach(link => {
    if (link.dataset.page === page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  ({ trilha: renderTrail, revisao: renderReview, elementos: renderElements, progresso: renderProgress })[page]();
  updateStats();
  if (focus) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
}
window.addEventListener('hashchange', () => renderPage(true));
trackPicker.addEventListener('click', event => {
  const button = event.target.closest('[data-track]');
  if (!button || button.dataset.track === activeTrack) return;
  activeTrack = button.dataset.track;
  try { localStorage.setItem(trackPreference, activeTrack); } catch {}
  loadTrack();
  renderPage();
});

function shuffle(items) {
  for (let last = items.length - 1; last > 0; last--) {
    const swap = Math.floor(Math.random() * (last + 1));
    [items[last], items[swap]] = [items[swap], items[last]];
  }
  return items;
}
function makeQuestion(lesson, index) {
  const [prompt, choices, answer, explanation] = lesson.questions[index];
  const options = shuffle(choices.map((label, id) => ({ label, id })));
  return { key: lesson.id + ':' + index, prompt, options, answer, explanation };
}
function startLesson(id, round) {
  const lesson = lessons[id];
  if (!lesson || !unlocked(id)) return;
  round ??= nextRound(lesson);
  const first = round * questionsPerRound;
  const questions = lesson.questions.slice(first, first + questionsPerRound)
    .map((_, index) => makeQuestion(lesson, first + index));
  startSession(lesson, questions, round);
}
function startReview() {
  const questions = progress.mistakes.slice(0, 6).map(key => {
    const [lessonId, questionId] = key.split(':').map(Number);
    return makeQuestion(lessons[lessonId], questionId);
  });
  if (questions.length) startSession(null, questions);
}
function startSession(lesson, questions, round) {
  session = { lesson, questions, round, stage: lesson ? 'intro' : 'question', index: 0, selected: null, answered: false, correct: 0, results: {} };
  renderSession();
  if (!dialog.open) dialog.showModal();
  lessonBox.querySelector('h2').focus();
}
function renderSession(focus = false) {
  const { lesson, questions, round, stage, index, selected, answered, correct } = session;
  const total = questions.length;
  const close = '<button class="close" data-action="quit" aria-label="Fechar">' + icon('close') + '</button>';
  const heading = (text) => '<h2 id="lesson-title" tabindex="-1">' + text + '</h2>';
  if (stage === 'intro') {
    lessonBox.innerHTML = `<div class="dialog-top">${close}<span>${units[lesson.unitIndex].name} · ${roundLabel(lesson, round)}</span></div><div class="dialog-body intro"><span class="tile purple">${icon('book')}</span>${heading(lesson.name)}<p>${lesson.note}</p><button class="button primary" data-action="begin">Responder perguntas</button></div>`;
  } else if (stage === 'summary') {
    const passed = correct >= passingScore;
    const anotherRound = lesson && round + 1 < roundCount(lesson);
    lessonBox.innerHTML = `
      <div class="dialog-top">${close}<span>${lesson ? roundLabel(lesson, round) : 'Revisão'}</span></div>
      <div class="dialog-body summary">
        <span class="tile ${passed ? 'mint' : 'peach'}">${icon('award')}</span>
        ${heading(lesson ? 'Rodada concluída!' : 'Revisão concluída!')}
        <p>Você acertou ${correct} de ${total} ${total === 1 ? 'pergunta' : 'perguntas'} e ganhou <strong>${correct * 10} XP</strong>.</p>
        ${lesson && !hasPassed(lesson.id) ? '<p>Acerte pelo menos ' + passingScore + ' perguntas em uma rodada para abrir a próxima lição.</p>' : ''}
        <div class="summary-actions">
          ${anotherRound ? '<button class="button primary" data-action="next-round">Próxima rodada</button>' : ''}
          <button class="button ${anotherRound ? 'lesson-button' : 'primary'}" data-action="quit">Concluir</button>
          ${lesson && !passed ? '<button class="button lesson-button" data-action="retry">Repetir rodada</button>' : ''}
        </div>
      </div>`;
  } else {
    const question = questions[index];
    const correctChoice = selected === question.answer;
    lessonBox.innerHTML = `
      <div class="dialog-top question-top">${close}<div class="meter"><span style="width:${(index + (answered ? 1 : 0)) / total * 100}%"></span></div><span>${index + 1}/${total}</span></div>
      <div class="dialog-body">
        <div class="question-caption">${lesson ? lesson.name + ' · ' + roundLabel(lesson, round) : 'Revisão'}</div>
        ${heading(question.prompt)}
        <div class="options" role="group" aria-labelledby="lesson-title">
          ${question.options.map(({ label, id }, position) => '<button class="option ' + (answered && id === question.answer ? 'correct' : answered && selected === id ? 'incorrect' : '') + '" data-action="choice" data-id="' + id + '" aria-pressed="' + (selected === id) + '" ' + (answered ? 'disabled' : '') + '><span>' + (position + 1) + '</span>' + label + '</button>').join('')}
        </div>
        ${answered ? '<div class="feedback ' + (correctChoice ? 'positive' : 'negative') + '" role="status"><strong>' + (correctChoice ? 'Você acertou!' : 'Veja a resposta') + '</strong><p>' + question.explanation + '</p></div><button class="button primary" data-action="advance">' + (index + 1 === total ? 'Ver resultado' : 'Continuar') + '</button>' : '<button class="button primary" data-action="answer" ' + (selected === null ? 'disabled' : '') + '>Conferir resposta</button>'}
      </div>`;
  }
  if (focus) lessonBox.querySelector('h2').focus();
}
function verifyAnswer() {
  if (session.selected === null || session.answered) return;
  const question = session.questions[session.index];
  const correct = session.selected === question.answer;
  session.results[question.key] = correct;
  if (correct) session.correct++;
  session.answered = true;
  renderSession();
  lessonBox.querySelector('[data-action="advance"]').focus();
}
function advance() {
  if (!session.answered) return;
  session.index++;
  if (session.index < session.questions.length) {
    session.selected = null;
    session.answered = false;
  } else {
    const { lesson, round, correct, results } = session;
    if (lesson) {
      progress.best[lesson.id] = Math.max(progress.best[lesson.id] ?? 0, correct);
      progress.rounds[lesson.id] = (round + 1) % roundCount(lesson);
    }
    const mistakes = new Set(progress.mistakes);
    Object.entries(results).forEach(([key, isCorrect]) => isCorrect ? mistakes.delete(key) : mistakes.add(key));
    progress.mistakes = [...mistakes];
    if (correct) progress.days[dateKey()] = (progress.days[dateKey()] ?? 0) + correct * 10;
    saveProgress();
    hasSessionUpdates = true;
    session.stage = 'summary';
    updateStats();
  }
  renderSession(true);
}
function choose(id) {
  if (session.answered) return;
  session.selected = id;
  lessonBox.querySelectorAll('[data-action="choice"]').forEach(option => option.setAttribute('aria-pressed', Number(option.dataset.id) === id));
  lessonBox.querySelector('[data-action="answer"]').disabled = false;
}
document.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const id = Number(button.dataset.id);
  switch (button.dataset.action) {
    case 'lesson': startLesson(id); break;
    case 'review': startReview(); break;
    case 'private-lessons': document.querySelector('#private-lessons-dialog').showModal(); break;
    case 'element':
      selectedElement = id;
      main.querySelectorAll('[data-action="element"]').forEach(element => element.setAttribute('aria-pressed', Number(element.dataset.id) === id));
      renderElementDetail();
      break;
    case 'quit': dialog.close(); break;
    case 'retry': startLesson(session.lesson.id, session.round); break;
    case 'next-round': startLesson(session.lesson.id, session.round + 1); break;
    case 'begin': session.stage = 'question'; renderSession(true); break;
    case 'choice': choose(id); break;
    case 'answer': verifyAnswer(); break;
    case 'advance': advance(); break;
  }
});
dialog.addEventListener('close', () => {
  if (!session) return;
  if (hasSessionUpdates) {
    renderPage();
    (main.querySelector('.hero .button, .section-intro + .panel .button') ?? main).focus({ preventScroll: true });
  }
  session = null;
  hasSessionUpdates = false;
});
renderPage();
