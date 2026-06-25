// =====================================================================
// LPI-1 TRAINER — Aplicação principal
// =====================================================================

// ---------- 1. Agregação do banco de questões ----------

const ALL_QUESTIONS = [
  ...(typeof EXAM101_TOPICO101 !== 'undefined' ? EXAM101_TOPICO101 : []),
  ...(typeof EXAM101_TOPICO102 !== 'undefined' ? EXAM101_TOPICO102 : []),
  ...(typeof EXAM101_TOPICO103_PARTE1 !== 'undefined' ? EXAM101_TOPICO103_PARTE1 : []),
  ...(typeof EXAM101_TOPICO103_PARTE2 !== 'undefined' ? EXAM101_TOPICO103_PARTE2 : []),
  ...(typeof EXAM101_TOPICO104_PARTE1 !== 'undefined' ? EXAM101_TOPICO104_PARTE1 : []),
  ...(typeof EXAM101_TOPICO104_PARTE2 !== 'undefined' ? EXAM101_TOPICO104_PARTE2 : []),
  // Espaço reservado: quando o Exame 102 (tópicos 105-110) for adicionado,
  // os arrays correspondentes (EXAM102_TOPICO105 etc.) entram aqui.
].map(q => ({ ...q, examCode: 'exam101' }));

const QUESTIONS_BY_SUBTOPIC = {};
ALL_QUESTIONS.forEach(q => {
  if (!QUESTIONS_BY_SUBTOPIC[q.subtopic]) QUESTIONS_BY_SUBTOPIC[q.subtopic] = [];
  QUESTIONS_BY_SUBTOPIC[q.subtopic].push(q);
});

// ---------- 2. Estado global da aplicação (em memória, sem localStorage) ----------

const AppState = {
  screen: 'home',
  // Histórico de tentativas: { qid, subtopic, correct, timestamp, mode }
  history: [],
  // Resultados de provas completas: { timestamp, score, total, byTopic, durationSec }
  examResults: [],
  // Sessão atual (prova ou treino em andamento)
  session: null,
};

let clockInterval = null;

// ---------- 3. Utilidades ----------

function shuffle(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickRandom(array, n) {
  return shuffle(array).slice(0, Math.min(n, array.length));
}

// Embaralha as opções de uma questão, preservando qual é a correta (por novo índice)
function shuffleQuestionOptions(q) {
  const indices = shuffle(q.options.map((_, i) => i));
  const newOptions = indices.map(i => q.options[i]);
  const newCorrect = indices.indexOf(q.correct);
  return { ...q, options: newOptions, correct: newCorrect, _originalId: q.id };
}

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const s = Math.floor(totalSeconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function letterFor(index) {
  return String.fromCharCode(65 + index); // A, B, C, D...
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// ---------- 4. Geração de provas / sessões de treino ----------

function generateExam(examCode) {
  const subtopics = getSubtopicsForExam(examCode);
  let selected = [];
  subtopics.forEach(st => {
    const pool = QUESTIONS_BY_SUBTOPIC[st.subCode] || [];
    const picked = pickRandom(pool, st.weight);
    selected.push(...picked);
  });
  selected = shuffle(selected).map(shuffleQuestionOptions);
  return selected;
}

function generatePractice(subtopicCodes, count) {
  let pool = [];
  subtopicCodes.forEach(code => {
    pool.push(...(QUESTIONS_BY_SUBTOPIC[code] || []));
  });
  pool = shuffle(pool);
  if (count && count < pool.length) pool = pool.slice(0, count);
  return pool.map(shuffleQuestionOptions);
}

function generateErrorReview() {
  const wrongIds = new Set();
  AppState.history.forEach(h => { if (!h.correct) wrongIds.add(h.qid); else wrongIds.delete(h.qid); });
  const pool = ALL_QUESTIONS.filter(q => wrongIds.has(q.id));
  return shuffle(pool).map(shuffleQuestionOptions);
}

// ---------- 5. Roteamento / render principal ----------

function setScreen(screen, data) {
  AppState.screen = screen;
  AppState.screenData = data || null;
  render();
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

function render() {
  const main = document.getElementById('main');
  switch (AppState.screen) {
    case 'home': main.innerHTML = renderHome(); attachHomeEvents(); break;
    case 'examConfig': main.innerHTML = renderExamConfig(); attachExamConfigEvents(); break;
    case 'practiceConfig': main.innerHTML = renderPracticeConfig(); attachPracticeConfigEvents(); break;
    case 'running': main.innerHTML = renderRunning(); attachRunningEvents(); break;
    case 'examResult': main.innerHTML = renderExamResult(); attachResultEvents(); break;
    case 'practiceResult': main.innerHTML = renderPracticeResult(); attachResultEvents(); break;
    case 'stats': main.innerHTML = renderStats(); attachStatsEvents(); break;
    case 'about': main.innerHTML = renderAbout(); attachAboutEvents(); break;
    default: main.innerHTML = renderHome(); attachHomeEvents();
  }
  updateTopbarPath();
}

function updateTopbarPath() {
  const map = {
    home: '~', examConfig: '~/prova', practiceConfig: '~/treino', running: '~/sessao-ativa',
    examResult: '~/resultado', practiceResult: '~/resultado', stats: '~/estatisticas', about: '~/sobre'
  };
  const el = document.getElementById('topbar-path');
  if (el) el.textContent = map[AppState.screen] || '~';
}

// ---------- 6. Tela: Home ----------

function computeGlobalStats() {
  const total = AppState.history.length;
  const correct = AppState.history.filter(h => h.correct).length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const lastExam = AppState.examResults[AppState.examResults.length - 1];
  return { total, correct, pct, lastExam, examsTaken: AppState.examResults.length };
}

function renderHome() {
  const stats = computeGlobalStats();
  return `
    <section class="panel" style="margin-bottom:24px;">
      <div class="panel-head"><span class="dot"></span><span class="eyebrow">lpi-trainer v1.0 — exame 101-500</span></div>
      <h1>Plataforma de Treino LPIC-1 &mdash; Exame 101</h1>
      <p class="subtitle">480 questões originais cobrindo os 23 objetivos oficiais (101.1 a 104.7), geradas a partir do material didático oficial da LPI. Cada sessão sorteia perguntas e embaralha alternativas — nunca a mesma sequência duas vezes.</p>
      <div class="grid grid-4">
        <div class="stat-block" style="--accent-color: var(--accent)">
          <div class="stat-label">Questões respondidas</div>
          <div class="stat-value">${stats.total}</div>
        </div>
        <div class="stat-block" style="--accent-color: var(--accent-2)">
          <div class="stat-label">Taxa de acerto (sessão)</div>
          <div class="stat-value">${stats.pct}<span class="unit">%</span></div>
        </div>
        <div class="stat-block" style="--accent-color: var(--warn)">
          <div class="stat-label">Provas simuladas feitas</div>
          <div class="stat-value">${stats.examsTaken}</div>
        </div>
        <div class="stat-block" style="--accent-color: var(--pink)">
          <div class="stat-label">Última nota</div>
          <div class="stat-value">${stats.lastExam ? Math.round(stats.lastExam.score / stats.lastExam.total * 100) + '%' : '—'}</div>
        </div>
      </div>
    </section>

    <div class="grid grid-2" style="margin-bottom:18px;">
      <div class="mode-card" id="card-exam">
        <span class="tag">Modo prova</span>
        <h2>&#9656; Simulado Completo</h2>
        <p>60 perguntas, 45 minutos no cronômetro, distribuição proporcional ao peso oficial de cada tópico — o mais próximo possível da prova real.</p>
      </div>
      <div class="mode-card" id="card-practice">
        <span class="tag">Modo treino</span>
        <h2>&#9656; Treino por Tópico</h2>
        <p>Escolha um ou mais subtópicos (ex: 103.5 — Processos) e treine sem cronômetro, com a resposta correta revelada imediatamente ao errar.</p>
      </div>
      <div class="mode-card ${generateErrorReview().length === 0 ? 'disabled' : ''}" id="card-review">
        <span class="tag">Revisão</span>
        <h2>&#9656; Revisar Meus Erros</h2>
        <p>Refaça apenas as questões que você errou nesta sessão (ou importadas de um progresso salvo). ${generateErrorReview().length} questão(ões) disponível(is) agora.</p>
      </div>
      <div class="mode-card" id="card-stats">
        <span class="tag">Desempenho</span>
        <h2>&#9656; Estatísticas por Tópico</h2>
        <p>Veja seu percentual de acerto em cada um dos 23 subtópicos para saber exatamente onde focar o estudo.</p>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><span class="dot" style="background:var(--text-faint); box-shadow:none;"></span><span class="eyebrow">$ tree /lpic-1/exame-101</span></div>
      ${renderTopicTree()}
    </div>

    <div class="btn-row" style="margin-top:20px; justify-content:center;">
      <button class="btn btn-sm" id="btn-export">&darr; Exportar progresso</button>
      <button class="btn btn-sm" id="btn-import">&uarr; Importar progresso</button>
      <input type="file" id="file-import" accept=".json" style="display:none;">
      <button class="btn btn-sm btn-ghost" id="btn-about">sobre / como usar</button>
    </div>
  `;
}

function renderTopicTree() {
  const topicCodes = Object.keys(TOPIC_META);
  let html = '<div class="tree">';
  topicCodes.forEach((code, ti) => {
    const topic = TOPIC_META[code];
    const isLast = ti === topicCodes.length - 1;
    html += `<div class="tree-topic" data-topic="${code}"><span class="chev">&#9656;</span><span class="dirname" style="--topic-color:${topic.color}; color:${topic.color}">${code}/</span><span style="color:var(--text-dim); font-weight:400;">${topic.name}</span></div>`;
    html += `<div class="tree-children" data-topic-children="${code}">`;
    const subCodes = Object.keys(topic.subtopics);
    subCodes.forEach((subCode, si) => {
      const sub = topic.subtopics[subCode];
      const acc = subtopicAccuracy(subCode);
      const branch = si === subCodes.length - 1 ? '&#9492;&#9472;' : '&#9500;&#9472;';
      html += `<div class="tree-sub" data-subtopic="${subCode}">
        <span class="branch">${branch}</span>
        <span class="subname">${subCode} — ${sub.name}</span>
        <span class="weight-badge">peso ${sub.weight}</span>
        ${acc !== null ? `<span class="acc-badge" style="color:${acc >= 70 ? 'var(--accent)' : acc >= 40 ? 'var(--warn)' : 'var(--danger)'}; border:1px solid currentColor;">${acc}%</span>` : ''}
      </div>`;
    });
    html += `</div>`;
  });
  html += '</div>';
  return html;
}

function subtopicAccuracy(code) {
  const records = AppState.history.filter(h => h.subtopic === code);
  if (records.length === 0) return null;
  const correct = records.filter(h => h.correct).length;
  return Math.round((correct / records.length) * 100);
}

function attachHomeEvents() {
  document.getElementById('card-exam').onclick = () => setScreen('examConfig');
  document.getElementById('card-practice').onclick = () => setScreen('practiceConfig');
  document.getElementById('card-review').onclick = () => {
    const qs = generateErrorReview();
    if (qs.length === 0) { showToast('Nenhum erro registrado ainda nesta sessão.'); return; }
    startSession('review', qs, { noTimer: true, immediateFeedback: true });
  };
  document.getElementById('card-stats').onclick = () => setScreen('stats');
  document.getElementById('btn-about').onclick = () => setScreen('about');

  document.querySelectorAll('.tree-topic').forEach(el => {
    el.onclick = () => {
      el.classList.toggle('open');
      document.querySelector(`[data-topic-children="${el.dataset.topic}"]`).classList.toggle('open');
    };
  });
  document.querySelectorAll('.tree-sub').forEach(el => {
    el.onclick = (e) => {
      e.stopPropagation();
      setScreen('practiceConfig', { preselect: el.dataset.subtopic });
    };
  });

  document.getElementById('btn-export').onclick = exportProgress;
  document.getElementById('btn-import').onclick = () => document.getElementById('file-import').click();
  document.getElementById('file-import').onchange = importProgress;
}

// ---------- 7. Tela: Configuração de prova ----------

function renderExamConfig() {
  const exam = EXAM_REGISTRY.exam101;
  const subtopics = getSubtopicsForExam('exam101');
  return `
    <button class="btn btn-sm btn-ghost" id="btn-back">&larr; voltar</button>
    <h1 style="margin-top:16px;">Simulado Completo — ${exam.name}</h1>
    <p class="subtitle">Código do exame: ${exam.code}. A prova sorteia ${exam.questionsPerExam} perguntas distribuídas exatamente conforme o peso oficial de cada subtópico, com tempo de ${exam.timeMinutes} minutos.</p>

    <div class="panel" style="margin-bottom:20px;">
      <h3>Distribuição de perguntas por tópico nesta prova</h3>
      <table class="breakdown">
        <thead><tr><th>Subtópico</th><th>Perguntas nesta prova</th></tr></thead>
        <tbody>
          ${subtopics.map(st => `<tr><td class="tname">${st.subCode} — ${st.subName}</td><td>${st.weight}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>

    <div class="panel" style="margin-bottom:20px;">
      <h3>Exame 102 (Tópicos 105-110)</h3>
      <p style="color:var(--text-dim); font-size:13px;">Ainda não disponível — o material de estudo correspondente ainda não foi adicionado à plataforma. A estrutura já está pronta para receber esse conteúdo.</p>
    </div>

    <button class="btn btn-primary btn-block" id="btn-start-exam" style="font-size:15px; padding:16px;">&#9658; Iniciar prova — ${exam.questionsPerExam} perguntas / ${exam.timeMinutes} min</button>
  `;
}

function attachExamConfigEvents() {
  document.getElementById('btn-back').onclick = () => setScreen('home');
  document.getElementById('btn-start-exam').onclick = () => {
    const qs = generateExam('exam101');
    startSession('exam', qs, { timeMinutes: EXAM_REGISTRY.exam101.timeMinutes, immediateFeedback: false });
  };
}

// ---------- 8. Tela: Configuração de treino ----------

function renderPracticeConfig() {
  const preselect = AppState.screenData && AppState.screenData.preselect;
  let html = `
    <button class="btn btn-sm btn-ghost" id="btn-back">&larr; voltar</button>
    <h1 style="margin-top:16px;">Treino por Tópico</h1>
    <p class="subtitle">Marque um ou mais subtópicos para praticar. Sem cronômetro — ao errar, a resposta correta e a explicação aparecem na hora.</p>
    <div class="panel" style="margin-bottom:20px;">
  `;
  Object.keys(TOPIC_META).forEach(code => {
    const topic = TOPIC_META[code];
    html += `<h3 style="color:${topic.color}; margin-top:18px;">${code} — ${topic.name}</h3>`;
    Object.keys(topic.subtopics).forEach(subCode => {
      const sub = topic.subtopics[subCode];
      const checked = preselect === subCode ? 'checked' : '';
      const bankSize = (QUESTIONS_BY_SUBTOPIC[subCode] || []).length;
      const acc = subtopicAccuracy(subCode);
      html += `<label class="tree-sub" style="cursor:pointer;">
        <input type="checkbox" class="sub-check" value="${subCode}" ${checked}>
        <span class="subname">${subCode} — ${sub.name}</span>
        <span class="weight-badge">${bankSize} questões no banco</span>
        ${acc !== null ? `<span class="acc-badge" style="color:${acc >= 70 ? 'var(--accent)' : acc >= 40 ? 'var(--warn)' : 'var(--danger)'}; border:1px solid currentColor;">${acc}%</span>` : ''}
      </label>`;
    });
  });
  html += `</div>
    <div class="panel" style="margin-bottom:20px;">
      <div class="field">
        <label>Quantidade de perguntas</label>
        <select id="practice-count">
          <option value="10">10 perguntas</option>
          <option value="20" selected>20 perguntas</option>
          <option value="40">40 perguntas</option>
          <option value="0">Todas as disponíveis na seleção</option>
        </select>
      </div>
    </div>
    <div class="btn-row">
      <button class="btn btn-sm" id="btn-select-all">marcar todos</button>
      <button class="btn btn-sm" id="btn-select-none">desmarcar todos</button>
    </div>
    <button class="btn btn-primary btn-block" id="btn-start-practice" style="font-size:15px; padding:16px; margin-top:16px;">&#9658; Iniciar treino</button>
  `;
  return html;
}

function attachPracticeConfigEvents() {
  document.getElementById('btn-back').onclick = () => setScreen('home');
  document.getElementById('btn-select-all').onclick = () => document.querySelectorAll('.sub-check').forEach(c => c.checked = true);
  document.getElementById('btn-select-none').onclick = () => document.querySelectorAll('.sub-check').forEach(c => c.checked = false);
  document.getElementById('btn-start-practice').onclick = () => {
    const selected = Array.from(document.querySelectorAll('.sub-check:checked')).map(c => c.value);
    if (selected.length === 0) { showToast('Selecione ao menos um subtópico.'); return; }
    const countVal = parseInt(document.getElementById('practice-count').value, 10);
    const qs = generatePractice(selected, countVal || null);
    if (qs.length === 0) { showToast('Nenhuma questão encontrada para essa seleção.'); return; }
    startSession('practice', qs, { noTimer: true, immediateFeedback: true });
  };
}

// ---------- 9. Motor de sessão (prova / treino / revisão) ----------

function startSession(mode, questions, opts) {
  AppState.session = {
    mode,
    questions,
    opts: opts || {},
    current: 0,
    answers: {}, // index -> { selected, correct, locked }
    flagged: new Set(),
    startedAt: Date.now(),
    timeLeftSec: opts && opts.timeMinutes ? opts.timeMinutes * 60 : null,
  };
  setScreen('running');
  if (AppState.session.timeLeftSec !== null) startTimer();
}

function startTimer() {
  stopTimer();
  clockInterval = setInterval(() => {
    if (!AppState.session) { stopTimer(); return; }
    AppState.session.timeLeftSec--;
    updateTimerDisplay();
    if (AppState.session.timeLeftSec <= 0) {
      stopTimer();
      finishSession(true);
    }
  }, 1000);
}
function stopTimer() { if (clockInterval) { clearInterval(clockInterval); clockInterval = null; } }

function updateTimerDisplay() {
  const el = document.getElementById('exam-timer');
  if (!el || !AppState.session) return;
  const t = AppState.session.timeLeftSec;
  el.textContent = formatTime(Math.max(0, t));
  el.classList.remove('warn', 'danger');
  if (t <= 60) el.classList.add('danger');
  else if (t <= 300) el.classList.add('warn');
}

function renderRunning() {
  const s = AppState.session;
  if (!s) return renderHome();
  const q = s.questions[s.current];
  const ans = s.answers[s.current];
  // Só travamos a pergunta e revelamos certo/errado em modos com feedback imediato
  // (treino/revisão). No modo prova, o usuário pode mudar de resposta livremente
  // até finalizar, e o resultado só é revelado na tela final.
  const lockAnswer = !!ans && s.opts.immediateFeedback;
  const total = s.questions.length;

  let optionsHtml = q.options.map((opt, i) => {
    let cls = 'option';
    if (lockAnswer) {
      cls += ' locked';
      if (i === q.correct) cls += ' correct';
      else if (ans.selected === i) cls += ' incorrect';
    } else if (ans && ans.selected === i) {
      cls += ' selected';
    }
    return `<div class="${cls}" data-idx="${i}"><span class="letter">${letterFor(i)}</span><span>${escapeHtml(opt)}</span></div>`;
  }).join('');

  let feedbackHtml = '';
  if (lockAnswer) {
    const correctNow = ans.selected === q.correct;
    feedbackHtml = `<div class="feedback-box ${correctNow ? 'correct' : 'incorrect'}">
      <span class="fb-title">${correctNow ? '&#10003; Correto' : '&#10007; Resposta correta: ' + letterFor(q.correct) + ') ' + escapeHtml(q.options[q.correct])}</span>
      ${escapeHtml(q.explanation)}
    </div>`;
  }

  const timerHtml = s.opts.timeMinutes ? `<div class="timer" id="exam-timer">${formatTime(s.timeLeftSec)}</div>` : '';
  const modeLabel = { exam: 'PROVA SIMULADA', practice: 'TREINO', review: 'REVISÃO DE ERROS' }[s.mode];

  const qgrid = s.mode === 'exam' ? `<div class="qgrid">${s.questions.map((_, i) => {
    let cls = 'qgrid-item';
    if (s.answers[i]) cls += ' answered';
    if (s.flagged.has(i)) cls += ' flagged';
    if (i === s.current) cls += ' current';
    return `<div class="${cls}" data-goto="${i}">${i + 1}</div>`;
  }).join('')}</div>` : '';

  return `
    <div class="exam-header">
      <div>
        <span class="eyebrow">${modeLabel}</span>
        <div class="exam-progress-text">Pergunta <b>${s.current + 1}</b> de <b>${total}</b></div>
      </div>
      ${timerHtml}
    </div>
    <div class="progressbar"><div class="progressbar-fill" style="width:${((s.current + 1) / total) * 100}%"></div></div>

    <div class="question-meta">
      <span class="badge topic" style="background:${TOPIC_META[q.topic ? q.topic : q.subtopic.split('.')[0]] ? TOPIC_META[q.subtopic.split('.')[0]].color : '#888'}">${q.subtopic}</span>
      <span class="badge">${escapeHtml(q.subtopicName)}</span>
    </div>

    <p class="question-text">${escapeHtml(q.question)}</p>
    <div class="options">${optionsHtml}</div>
    ${feedbackHtml}

    ${qgrid}

    <div class="nav-row">
      <div class="btn-row">
        <button class="btn btn-sm" id="btn-prev" ${s.current === 0 ? 'disabled' : ''}>&larr; Anterior</button>
        ${s.mode === 'exam' ? `<button class="btn btn-sm" id="btn-flag">${s.flagged.has(s.current) ? '&#9873; Desmarcar' : '&#9872; Marcar p/ revisão'}</button>` : ''}
      </div>
      <div class="btn-row">
        <button class="btn btn-danger btn-sm" id="btn-finish">Finalizar ${s.mode === 'exam' ? 'prova' : 'sessão'}</button>
        ${s.current < total - 1
          ? `<button class="btn btn-primary" id="btn-next">Próxima &rarr;</button>`
          : `<button class="btn btn-primary" id="btn-finish-2">Finalizar e ver resultado</button>`}
      </div>
    </div>
  `;
}

function attachRunningEvents() {
  const s = AppState.session;
  if (!s) return;
  const ans = s.answers[s.current];
  const lockAnswer = !!ans && s.opts.immediateFeedback;

  if (!lockAnswer) {
    document.querySelectorAll('.option').forEach(el => {
      el.onclick = () => {
        const idx = parseInt(el.dataset.idx, 10);
        selectAnswer(idx);
      };
    });
  }

  const prevBtn = document.getElementById('btn-prev');
  if (prevBtn) prevBtn.onclick = () => { s.current--; render(); };
  const nextBtn = document.getElementById('btn-next');
  if (nextBtn) nextBtn.onclick = () => { s.current++; render(); };
  const flagBtn = document.getElementById('btn-flag');
  if (flagBtn) flagBtn.onclick = () => {
    if (s.flagged.has(s.current)) s.flagged.delete(s.current); else s.flagged.add(s.current);
    render();
  };
  const finishBtn = document.getElementById('btn-finish');
  if (finishBtn) finishBtn.onclick = () => confirmFinish();
  const finishBtn2 = document.getElementById('btn-finish-2');
  if (finishBtn2) finishBtn2.onclick = () => confirmFinish();

  document.querySelectorAll('[data-goto]').forEach(el => {
    el.onclick = () => { s.current = parseInt(el.dataset.goto, 10); render(); };
  });
}

function selectAnswer(idx) {
  const s = AppState.session;
  const q = s.questions[s.current];
  const correct = idx === q.correct;
  s.answers[s.current] = { selected: idx, correct };

  if (s.opts.immediateFeedback) {
    // Treino/Revisão: resposta é definitiva e já entra no histórico imediatamente.
    AppState.history.push({ qid: q._originalId || q.id, subtopic: q.subtopic, correct, timestamp: Date.now(), mode: s.mode });
  }
  // Modo prova: a resposta fica guardada na sessão, mas só entra no histórico
  // permanente quando a prova é finalizada (o usuário pode mudar de ideia até lá).
  render();
}

function confirmFinish() {
  const s = AppState.session;
  const answeredCount = Object.keys(s.answers).length;
  const total = s.questions.length;
  if (answeredCount < total) {
    showModal(
      'Finalizar sessão?',
      `Você respondeu ${answeredCount} de ${total} perguntas. As perguntas não respondidas serão contadas como erradas. Deseja continuar?`,
      [
        { label: 'Continuar respondendo', class: 'btn' },
        { label: 'Finalizar agora', class: 'btn btn-danger', action: () => finishSession(false) },
      ]
    );
  } else {
    finishSession(false);
  }
}

function finishSession(timeUp) {
  stopTimer();
  const s = AppState.session;
  const total = s.questions.length;
  let score = 0;
  const byTopic = {};

  s.questions.forEach((q, i) => {
    const ans = s.answers[i];
    const correct = ans ? ans.correct : false;
    if (correct) score++;
    const topicCode = q.subtopic.split('.')[0];
    if (!byTopic[topicCode]) byTopic[topicCode] = { correct: 0, total: 0, name: TOPIC_META[topicCode] ? TOPIC_META[topicCode].name : topicCode };
    byTopic[topicCode].total++;
    if (correct) byTopic[topicCode].correct++;
    // No modo prova, nenhuma resposta (certa ou errada) foi gravada no histórico
    // ainda — gravamos tudo aqui, na finalização. Nos modos com feedback imediato
    // (treino/revisão), apenas as perguntas NÃO respondidas precisam ser gravadas
    // agora; as respondidas já entraram no histórico no momento da resposta.
    if (s.mode === 'exam' || !ans) {
      AppState.history.push({ qid: q._originalId || q.id, subtopic: q.subtopic, correct, timestamp: Date.now(), mode: s.mode });
    }
  });

  const durationSec = Math.round((Date.now() - s.startedAt) / 1000);

  if (s.mode === 'exam') {
    AppState.examResults.push({ timestamp: Date.now(), score, total, byTopic, durationSec, timeUp });
    setScreen('examResult', { score, total, byTopic, durationSec, timeUp, questions: s.questions, answers: s.answers });
  } else {
    setScreen('practiceResult', { score, total, byTopic, questions: s.questions, answers: s.answers, mode: s.mode });
  }
  AppState.session = null;
}

// ---------- 10. Tela: resultado da prova ----------

function renderExamResult() {
  const d = AppState.screenData;
  const pct = Math.round((d.score / d.total) * 100);
  const passed = pct >= 60; // referência: nota de corte aproximada da LPI (varia por exame)
  return `
    <div class="score-hero panel">
      <div class="eyebrow">${d.timeUp ? 'TEMPO ESGOTADO — PROVA FINALIZADA AUTOMATICAMENTE' : 'PROVA FINALIZADA'}</div>
      <div class="score-circle ${passed ? '' : 'fail'}">
        <div class="pct">${pct}%</div>
        <div class="lbl">${d.score} / ${d.total}</div>
      </div>
      <div class="result-status ${passed ? 'pass' : 'fail'}">${passed ? '&#10003; Resultado de referência: APROVADO' : '&#10007; Resultado de referência: REPROVADO'}</div>
      <p style="color:var(--text-dim); font-size:13px;">Referência interna de ~60% de acerto. A nota de corte oficial da LPI usa uma escala de 200-800 pontos e varia por versão da prova — use este resultado apenas como indicador de progresso.</p>
      <p class="eyebrow">Tempo total: ${formatTime(d.durationSec)}</p>
    </div>

    <div class="panel" style="margin-top:20px;">
      <h3>Desempenho por tópico</h3>
      <table class="breakdown">
        <thead><tr><th>Tópico</th><th>Acerto</th><th class="bar-cell"></th></tr></thead>
        <tbody>
          ${Object.keys(d.byTopic).map(code => {
            const t = d.byTopic[code];
            const p = Math.round((t.correct / t.total) * 100);
            const barClass = p >= 70 ? '' : p >= 40 ? 'mid' : 'low';
            return `<tr><td class="tname">${code} — ${t.name}</td><td>${t.correct}/${t.total} (${p}%)</td>
              <td class="bar-cell"><div class="bar-track"><div class="bar-fill ${barClass}" style="width:${p}%"></div></div></td></tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>

    <div class="panel" style="margin-top:20px;">
      <h3>Revisão completa do gabarito</h3>
      ${renderReviewList(d.questions, d.answers)}
    </div>

    <div class="btn-row" style="margin-top:20px;">
      <button class="btn btn-primary" id="btn-new-exam">&#9658; Nova prova (perguntas diferentes)</button>
      <button class="btn" id="btn-home">Voltar ao início</button>
    </div>
  `;
}

function renderPracticeResult() {
  const d = AppState.screenData;
  const pct = Math.round((d.score / d.total) * 100);
  return `
    <div class="score-hero panel">
      <div class="eyebrow">SESSÃO DE ${d.mode === 'review' ? 'REVISÃO' : 'TREINO'} FINALIZADA</div>
      <div class="score-circle ${pct >= 60 ? '' : 'fail'}">
        <div class="pct">${pct}%</div>
        <div class="lbl">${d.score} / ${d.total}</div>
      </div>
    </div>
    <div class="panel" style="margin-top:20px;">
      <h3>Desempenho por tópico</h3>
      <table class="breakdown">
        <thead><tr><th>Tópico</th><th>Acerto</th><th class="bar-cell"></th></tr></thead>
        <tbody>
          ${Object.keys(d.byTopic).map(code => {
            const t = d.byTopic[code];
            const p = Math.round((t.correct / t.total) * 100);
            const barClass = p >= 70 ? '' : p >= 40 ? 'mid' : 'low';
            return `<tr><td class="tname">${code} — ${t.name}</td><td>${t.correct}/${t.total} (${p}%)</td>
              <td class="bar-cell"><div class="bar-track"><div class="bar-fill ${barClass}" style="width:${p}%"></div></div></td></tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
    <div class="panel" style="margin-top:20px;">
      <h3>Revisão das perguntas</h3>
      ${renderReviewList(d.questions, d.answers)}
    </div>
    <div class="btn-row" style="margin-top:20px;">
      <button class="btn btn-primary" id="btn-new-practice">&#9658; Treinar de novo</button>
      <button class="btn" id="btn-home">Voltar ao início</button>
    </div>
  `;
}

function renderReviewList(questions, answers) {
  return questions.map((q, i) => {
    const ans = answers[i];
    const correct = ans ? ans.correct : false;
    return `<div class="panel" style="margin-bottom:10px; border-color:${correct ? 'var(--accent-dim)' : 'var(--danger)'};">
      <div class="question-meta">
        <span class="badge">${i + 1}</span>
        <span class="badge">${q.subtopic}</span>
        <span class="badge" style="color:${correct ? 'var(--accent)' : 'var(--danger)'}">${correct ? 'CORRETO' : (ans ? 'INCORRETO' : 'NÃO RESPONDIDA')}</span>
      </div>
      <p class="question-text" style="font-size:14.5px;">${escapeHtml(q.question)}</p>
      <div style="font-size:13px; color:var(--text-dim); margin-bottom:8px;">
        ${q.options.map((opt, oi) => {
          let style = '';
          if (oi === q.correct) style = 'color:var(--accent); font-weight:600;';
          else if (ans && ans.selected === oi) style = 'color:var(--danger); text-decoration:line-through;';
          return `<div style="${style}">${letterFor(oi)}) ${escapeHtml(opt)}</div>`;
        }).join('')}
      </div>
      <div style="font-size:13px; color:var(--text-dim); border-top:1px solid var(--border); padding-top:8px;">${escapeHtml(q.explanation)}</div>
    </div>`;
  }).join('');
}

function attachResultEvents() {
  const homeBtn = document.getElementById('btn-home');
  if (homeBtn) homeBtn.onclick = () => setScreen('home');
  const newExamBtn = document.getElementById('btn-new-exam');
  if (newExamBtn) newExamBtn.onclick = () => setScreen('examConfig');
  const newPracticeBtn = document.getElementById('btn-new-practice');
  if (newPracticeBtn) newPracticeBtn.onclick = () => setScreen('practiceConfig');
}

// ---------- 11. Tela: Estatísticas ----------

function renderStats() {
  const allSubs = [];
  Object.keys(TOPIC_META).forEach(tcode => {
    Object.keys(TOPIC_META[tcode].subtopics).forEach(scode => {
      allSubs.push({ code: scode, name: TOPIC_META[tcode].subtopics[scode].name, topicColor: TOPIC_META[tcode].color });
    });
  });
  return `
    <button class="btn btn-sm btn-ghost" id="btn-back">&larr; voltar</button>
    <h1 style="margin-top:16px;">Estatísticas por Tópico</h1>
    <p class="subtitle">Baseado em ${AppState.history.length} respostas registradas nesta sessão (e em qualquer progresso importado).</p>
    <div class="panel">
      <table class="breakdown">
        <thead><tr><th>Subtópico</th><th>Respondidas</th><th>Acerto</th><th class="bar-cell"></th></tr></thead>
        <tbody>
          ${allSubs.map(s => {
            const records = AppState.history.filter(h => h.subtopic === s.code);
            const total = records.length;
            const correct = records.filter(h => h.correct).length;
            const p = total ? Math.round((correct / total) * 100) : null;
            const barClass = p === null ? '' : p >= 70 ? '' : p >= 40 ? 'mid' : 'low';
            return `<tr>
              <td class="tname" style="border-left:3px solid ${s.topicColor}; padding-left:8px;">${s.code} — ${s.name}</td>
              <td>${total}</td>
              <td>${p === null ? '—' : p + '%'}</td>
              <td class="bar-cell">${p === null ? '' : `<div class="bar-track"><div class="bar-fill ${barClass}" style="width:${p}%"></div></div>`}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}
function attachStatsEvents() { document.getElementById('btn-back').onclick = () => setScreen('home'); }

// ---------- 12. Tela: Sobre ----------

function renderAbout() {
  return `
    <button class="btn btn-sm btn-ghost" id="btn-back">&larr; voltar</button>
    <h1 style="margin-top:16px;">Sobre esta plataforma</h1>
    <div class="panel">
      <h3>O que é</h3>
      <p>Uma ferramenta de treino para o Exame 101 (101-500) da certificação LPIC-1, com 480 questões originais organizadas pelos 23 objetivos oficiais (101.1 a 104.7), geradas a partir do material didático oficial da LPI.</p>
      <div class="divider"></div>
      <h3>Por que não são perguntas "reais" da prova</h3>
      <p>Reproduzir perguntas reais vazadas da prova viola o NDA da LPI e pode até anular sua certificação. Por isso, todas as questões aqui são originais — escritas no mesmo estilo e nível de dificuldade da prova real, cobrindo os mesmos comandos, conceitos e arquivos de configuração.</p>
      <div class="divider"></div>
      <h3>Como funciona o sorteio anti-decoreba</h3>
      <p>A cada nova prova ou sessão de treino, as perguntas sorteadas, sua ordem e a ordem das alternativas são embaralhadas novamente (algoritmo Fisher-Yates). Você nunca verá exatamente a mesma sequência duas vezes.</p>
      <div class="divider"></div>
      <h3>Distribuição da Prova Simulada</h3>
      <p>O Exame 101 da LPI tem peso total 60 distribuído entre os 23 objetivos. A Prova Simulada usa exatamente esse peso oficial como número de perguntas de cada subtópico — por isso ela sempre soma 60 perguntas no total.</p>
      <div class="divider"></div>
      <h3>Salvando seu progresso</h3>
      <p>Por restrição do ambiente, esta página não usa armazenamento do navegador (localStorage). Use os botões <span class="kbd">Exportar progresso</span> e <span class="kbd">Importar progresso</span> na tela inicial para salvar um arquivo .json com seu histórico e recarregá-lo em uma sessão futura (mesmo em outro computador).</p>
      <div class="divider"></div>
      <h3>Expansão futura — Exame 102</h3>
      <p>A estrutura de dados já está preparada para receber o material dos tópicos 105 a 110 (Exame 102) quando disponível, sem precisar refazer a plataforma.</p>
    </div>
  `;
}
function attachAboutEvents() { document.getElementById('btn-back').onclick = () => setScreen('home'); }

// ---------- 13. Modal genérico ----------

function showModal(title, body, buttons) {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<div class="modal">
    <h2 style="margin-bottom:10px;">${title}</h2>
    <p style="color:var(--text-dim); font-size:13.5px; margin-bottom:18px;">${body}</p>
    <div class="btn-row" id="modal-btns"></div>
  </div>`;
  document.body.appendChild(backdrop);
  const btnContainer = backdrop.querySelector('#modal-btns');
  buttons.forEach(b => {
    const btn = document.createElement('button');
    btn.className = b.class || 'btn';
    btn.textContent = b.label;
    btn.onclick = () => { backdrop.remove(); if (b.action) b.action(); };
    btnContainer.appendChild(btn);
  });
  backdrop.onclick = (e) => { if (e.target === backdrop) backdrop.remove(); };
}

// ---------- 14. Exportar / Importar progresso ----------

function exportProgress() {
  const data = {
    exportedAt: new Date().toISOString(),
    history: AppState.history,
    examResults: AppState.examResults,
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lpi-trainer-progresso-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Progresso exportado com sucesso.');
}

function importProgress(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!Array.isArray(data.history)) throw new Error('Formato inválido');
      AppState.history = AppState.history.concat(data.history);
      AppState.examResults = AppState.examResults.concat(data.examResults || []);
      showToast(`Progresso importado: ${data.history.length} respostas carregadas.`);
      render();
    } catch (err) {
      showToast('Erro ao importar arquivo. Verifique se é um JSON exportado por esta plataforma.');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}

// ---------- 15. Relógio do topbar ----------

function startClock() {
  const el = document.getElementById('topbar-clock');
  function tick() {
    if (!el) return;
    const now = new Date();
    el.textContent = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  tick();
  setInterval(tick, 1000);
}

// ---------- 16. Inicialização ----------

window.addEventListener('DOMContentLoaded', () => {
  startClock();
  render();
});

window.addEventListener('beforeunload', (e) => {
  if (AppState.history.length > 0) {
    e.preventDefault();
    e.returnValue = '';
  }
});
