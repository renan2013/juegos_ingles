const STORAGE_KEY = "wordplay_a1_progress_v1";

const state = {
  mode: "memory",
  category: "all",
  xp: 0,
  streak: 0,
  masteredIds: [],
  flashIndex: 0,
  flashFlipped: false,
  memory: {
    cards: [],
    flippedIndices: [],
    matchedPairs: 0,
    totalPairs: 0,
    moves: 0,
    locked: false
  },
  quiz: {
    questions: [],
    current: 0,
    score: 0,
    answered: false
  }
};

const stageEl = document.getElementById("game-stage");
const categoryBarEl = document.getElementById("category-bar");
const xpEl = document.getElementById("xp-count");
const streakEl = document.getElementById("streak-count");
const masteredEl = document.getElementById("mastered-count");
const totalWordsEl = document.getElementById("total-words-label");
const soundToggleBtn = document.getElementById("sound-toggle");
const roundProgressEl = document.getElementById("round-progress");
const progressLabelEl = document.getElementById("progress-label");

function setRoundProgress(current, total) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0;
  if (roundProgressEl) roundProgressEl.style.width = `${pct}%`;
  if (progressLabelEl) progressLabelEl.textContent = `${pct}%`;
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    state.xp = Number(saved.xp) || 0;
    state.streak = Number(saved.streak) || 0;
    state.masteredIds = Array.isArray(saved.masteredIds) ? saved.masteredIds : [];
  } catch {
    // Ignorar errores de almacenamiento
  }
}

function saveProgress() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        xp: state.xp,
        streak: state.streak,
        masteredIds: state.masteredIds
      })
    );
  } catch {
    // Ignorar errores de almacenamiento
  }
}

function updateStatsUI() {
  xpEl.textContent = state.xp;
  streakEl.textContent = state.streak;
  masteredEl.textContent = state.masteredIds.length;
  totalWordsEl.textContent = `/ ${VOCABULARY.length}`;
}

function addXP(points) {
  state.xp += points;
  saveProgress();
  updateStatsUI();
}

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getFilteredWords() {
  if (state.category === "all") return VOCABULARY;
  return VOCABULARY.filter((w) => w.category === state.category);
}

function renderCategories() {
  categoryBarEl.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cat-chip ${state.category === cat.id ? "active" : ""}`;
    btn.textContent = `${cat.emoji} ${cat.label}`;
    btn.addEventListener("click", () => {
      state.category = cat.id;
      state.flashIndex = 0;
      state.flashFlipped = false;
      renderCategories();
      startMode();
    });
    categoryBarEl.appendChild(btn);
  });
}

function bindModeTabs() {
  document.querySelectorAll(".mode-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".mode-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      state.mode = tab.dataset.mode;
      startMode();
    });
  });
}

/* ---------------- MODO 1: PAREJAS (MEMORY) ---------------- */
function initMemoryGame() {
  const pool = shuffle(getFilteredWords());
  const selected = pool.slice(0, Math.min(6, pool.length));
  const cards = [];

  selected.forEach((word) => {
    cards.push({
      pairId: word.id,
      lang: "EN",
      text: word.en,
      emoji: word.emoji,
      speak: word.en,
      matched: false
    });
    cards.push({
      pairId: word.id,
      lang: "ES",
      text: word.es,
      emoji: "",
      speak: null,
      matched: false
    });
  });

  state.memory = {
    cards: shuffle(cards),
    flippedIndices: [],
    matchedPairs: 0,
    totalPairs: selected.length,
    moves: 0,
    locked: false
  };

  renderMemoryGame();
}

function renderMemoryGame() {
  const { cards, flippedIndices, matchedPairs, totalPairs, moves } = state.memory;
  setRoundProgress(matchedPairs, totalPairs);

  if (matchedPairs === totalPairs && totalPairs > 0) {
    stageEl.innerHTML = `
      <div class="victory-banner">
        <div style="font-size:3rem">🎉</div>
        <h2>¡Excelente memoria!</h2>
        <p>Completaste <strong>${totalPairs}</strong> parejas en <strong>${moves}</strong> intentos.</p>
        <p>+30 XP ganados</p>
        <button class="btn btn-primary" id="mem-restart">Jugar otra ronda</button>
      </div>
    `;
    document.getElementById("mem-restart").addEventListener("click", initMemoryGame);
    return;
  }

  stageEl.innerHTML = `
    <div class="stage-header">
      <h2 class="stage-title">Encuentra cada palabra en inglés con su significado</h2>
      <div class="stage-meta">
        <span>Parejas: ${matchedPairs}/${totalPairs}</span>
        <span>Intentos: ${moves}</span>
        <button class="btn btn-soft" id="mem-reset">🔄 Reiniciar</button>
      </div>
    </div>
    <div class="memory-grid" id="memory-grid"></div>
  `;

  document.getElementById("mem-reset").addEventListener("click", initMemoryGame);
  const grid = document.getElementById("memory-grid");

  cards.forEach((card, idx) => {
    const isFlipped = flippedIndices.includes(idx);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `mem-card ${isFlipped ? "flipped" : ""} ${card.matched ? "matched" : ""}`;
    btn.setAttribute("aria-label", isFlipped || card.matched ? card.text : "Carta oculta");
    btn.innerHTML = `
      <div class="mem-card-inner">
        <div class="mem-face mem-front">?</div>
        <div class="mem-face mem-back">
          <span class="mem-lang">${card.lang}</span>
          ${card.emoji ? `<span class="mem-emoji">${card.emoji}</span>` : ""}
          <span class="mem-word">${card.text}</span>
        </div>
      </div>
    `;

    btn.addEventListener("click", () => handleMemoryFlip(idx));
    grid.appendChild(btn);
  });
}

function handleMemoryFlip(idx) {
  const mem = state.memory;
  if (mem.locked) return;
  if (mem.flippedIndices.includes(idx) || mem.cards[idx].matched) return;

  AudioFX.playFlip();
  mem.flippedIndices.push(idx);
  if (mem.cards[idx].speak) {
    AudioFX.speakEnglish(mem.cards[idx].speak);
  }
  renderMemoryGame();

  if (mem.flippedIndices.length < 2) return;

  mem.moves += 1;
  mem.locked = true;
  const [firstIdx, secondIdx] = mem.flippedIndices;
  const firstCard = mem.cards[firstIdx];
  const secondCard = mem.cards[secondIdx];

  if (firstCard.pairId === secondCard.pairId) {
    setTimeout(() => {
      firstCard.matched = true;
      secondCard.matched = true;
      mem.matchedPairs += 1;
      mem.flippedIndices = [];
      mem.locked = false;
      state.streak += 1;
      AudioFX.playSuccess();
      addXP(10);

      if (mem.matchedPairs === mem.totalPairs) {
        AudioFX.playWin();
        addXP(30);
      }
      renderMemoryGame();
    }, 350);
  } else {
    setTimeout(() => {
      mem.flippedIndices = [];
      mem.locked = false;
      state.streak = 0;
      AudioFX.playError();
      saveProgress();
      updateStatsUI();
      renderMemoryGame();
    }, 780);
  }
}

/* ---------------- MODO 2: QUIZ RÁPIDO ---------------- */
function initQuizGame() {
  const words = shuffle(getFilteredWords());
  const roundWords = words.slice(0, Math.min(8, words.length));

  const questions = roundWords.map((word) => {
    const distractors = shuffle(VOCABULARY.filter((w) => w.id !== word.id)).slice(0, 3);
    const enToEs = Math.random() >= 0.4;
    const options = shuffle([
      { text: enToEs ? word.es : word.en, isCorrect: true },
      ...distractors.map((d) => ({ text: enToEs ? d.es : d.en, isCorrect: false }))
    ]);
    return { word, enToEs, options };
  });

  state.quiz = {
    questions,
    current: 0,
    score: 0,
    answered: false
  };

  renderQuizGame();
}

function renderQuizGame() {
  const { questions, current, score } = state.quiz;
  setRoundProgress(current, questions.length);

  if (current >= questions.length) {
    AudioFX.playWin();
    stageEl.innerHTML = `
      <div class="victory-banner">
        <div style="font-size:3.2rem">🏆</div>
        <h2>¡Lección completada!</h2>
        <p>Acertaste <strong>${score}</strong> de <strong>${questions.length}</strong> preguntas.</p>
        <button class="btn btn-primary" id="quiz-restart">Practicar otra vez</button>
      </div>
    `;
    document.getElementById("quiz-restart").addEventListener("click", initQuizGame);
    return;
  }

  const q = questions[current];
  const promptText = q.enToEs ? q.word.en : q.word.es;
  const directionText = q.enToEs ? "Selecciona el significado correcto" : "¿Cómo se dice en inglés?";

  stageEl.innerHTML = `
    <div class="stage-header">
      <h2 class="stage-title">${directionText}</h2>
      <div class="stage-meta">
        <span>Pregunta ${current + 1}/${questions.length}</span>
        <span>Aciertos: ${score}</span>
      </div>
    </div>
    <div class="quiz-box">
      <div class="quiz-speech-row">
        <div class="quiz-mascot-bubble" aria-hidden="true">🐿️</div>
        <div class="quiz-prompt-bubble">
          <div class="quiz-word-wrap">
            <span class="quiz-emoji">${q.word.emoji}</span>
            <div>
              <p class="quiz-word">${promptText}</p>
              <p class="quiz-dir">${q.enToEs ? "Inglés → Español" : "Español → Inglés"}</p>
            </div>
          </div>
          <button class="btn btn-soft" id="quiz-speak" type="button">🔊 Escuchar</button>
        </div>
      </div>
      <div class="quiz-options" id="quiz-options"></div>
      <div id="quiz-feedback-slot"></div>
    </div>
  `;

  document.getElementById("quiz-speak").addEventListener("click", () => {
    AudioFX.speakEnglish(q.word.en);
  });

  if (q.enToEs) {
    AudioFX.speakEnglish(q.word.en);
  }

  const optionsEl = document.getElementById("quiz-options");
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.innerHTML = `<span class="opt-num">${idx + 1}</span><span>${opt.text}</span>`;
    btn.addEventListener("click", () => handleQuizAnswer(btn, opt, q));
    optionsEl.appendChild(btn);
  });
}

function handleQuizAnswer(selectedBtn, opt, q) {
  if (state.quiz.answered) return;
  state.quiz.answered = true;

  const buttons = document.querySelectorAll(".quiz-option");
  buttons.forEach((b, idx) => {
    b.disabled = true;
    if (q.options[idx].isCorrect) {
      b.classList.add("correct");
    }
  });

  const feedbackSlot = document.getElementById("quiz-feedback-slot");
  const isOk = opt.isCorrect;

  if (isOk) {
    state.quiz.score += 1;
    state.streak += 1;
    AudioFX.playSuccess();
    addXP(15);
  } else {
    selectedBtn.classList.add("wrong");
    state.streak = 0;
    AudioFX.playError();
    saveProgress();
    updateStatsUI();
  }

  if (!q.enToEs) {
    AudioFX.speakEnglish(q.word.en);
  }

  setRoundProgress(state.quiz.current + 1, state.quiz.questions.length);

  feedbackSlot.innerHTML = `
    <div class="duo-feedback-banner ${isOk ? "correct" : "wrong"}">
      <div class="feedback-msg">
        ${isOk ? `✅ ¡Excelente! "${q.word.en}" = "${q.word.es}"` : `❌ Respuesta correcta: "${q.enToEs ? q.word.es : q.word.en}"`}
      </div>
      <button class="btn ${isOk ? "btn-success" : "btn-danger"}" id="quiz-next-btn" type="button">
        ${isOk ? "Continuar" : "Entendido"}
      </button>
    </div>
  `;

  document.getElementById("quiz-next-btn").addEventListener("click", () => {
    state.quiz.current += 1;
    state.quiz.answered = false;
    renderQuizGame();
  });
}

/* ---------------- MODO 3: TARJETAS (FLASHCARDS) ---------------- */
function initFlashcards() {
  const words = getFilteredWords();
  if (state.flashIndex >= words.length) {
    state.flashIndex = 0;
  }
  state.flashFlipped = false;
  renderFlashcards();
}

function renderFlashcards() {
  const words = getFilteredWords();
  const word = words[state.flashIndex];
  const isMastered = state.masteredIds.includes(word.id);
  setRoundProgress(state.flashIndex + 1, words.length);

  stageEl.innerHTML = `
    <div class="stage-header">
      <h2 class="stage-title">Tarjetas de Vocabulario</h2>
      <div class="stage-meta">
        <span>Tarjeta ${state.flashIndex + 1} de ${words.length}</span>
        <span>${isMastered ? "✅ Dominada" : "📝 En práctica"}</span>
      </div>
    </div>

    <div class="flashcard-wrap">
      <div class="flashcard ${state.flashFlipped ? "flipped" : ""}" id="flashcard" tabindex="0" role="button" aria-label="Voltear tarjeta">
        <div class="flashcard-inner">
          <div class="flashcard-face">
            <span class="flash-emoji">${word.emoji}</span>
            <p class="flash-word">${word.en}</p>
            <span class="flash-hint">Haz clic para ver la traducción y ejemplo</span>
          </div>
          <div class="flashcard-face flashcard-back">
            <span class="flash-emoji">${word.emoji}</span>
            <p class="flash-word">${word.es}</p>
            <p class="flash-example"><strong>${word.exampleEn}</strong><br>${word.exampleEs}</p>
          </div>
        </div>
      </div>

      <div class="flash-actions">
        <button class="btn btn-soft" id="fc-prev" type="button">⬅️ Anterior</button>
        <button class="btn btn-soft" id="fc-speak" type="button">🔊 Normal</button>
        <button class="btn btn-soft" id="fc-slow" type="button">🐢 Lento</button>
        <button class="btn ${isMastered ? "btn-soft" : "btn-success"}" id="fc-master" type="button">
          ${isMastered ? "Repasar luego" : "✅ Ya la sé (+10 XP)"}
        </button>
        <button class="btn btn-primary" id="fc-next" type="button">Siguiente ➡️</button>
      </div>
    </div>
  `;

  const cardEl = document.getElementById("flashcard");
  const toggleFlip = () => {
    state.flashFlipped = !state.flashFlipped;
    AudioFX.playFlip();
    cardEl.classList.toggle("flipped", state.flashFlipped);
  };

  cardEl.addEventListener("click", toggleFlip);
  cardEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  });

  document.getElementById("fc-speak").addEventListener("click", () => AudioFX.speakEnglish(word.en, 0.95));
  document.getElementById("fc-slow").addEventListener("click", () => AudioFX.speakEnglish(word.exampleEn, 0.72));

  document.getElementById("fc-prev").addEventListener("click", () => {
    state.flashIndex = (state.flashIndex - 1 + words.length) % words.length;
    state.flashFlipped = false;
    renderFlashcards();
  });

  document.getElementById("fc-next").addEventListener("click", () => {
    state.flashIndex = (state.flashIndex + 1) % words.length;
    state.flashFlipped = false;
    renderFlashcards();
  });

  document.getElementById("fc-master").addEventListener("click", () => {
    if (isMastered) {
      state.masteredIds = state.masteredIds.filter((id) => id !== word.id);
      saveProgress();
      updateStatsUI();
    } else {
      state.masteredIds.push(word.id);
      AudioFX.playSuccess();
      addXP(10);
    }
    renderFlashcards();
  });
}

function startMode() {
  if (state.mode === "memory") initMemoryGame();
  else if (state.mode === "quiz") initQuizGame();
  else initFlashcards();
}

soundToggleBtn.addEventListener("click", () => {
  const muted = AudioFX.toggleMute();
  soundToggleBtn.textContent = muted ? "🔇" : "🔊";
});

loadProgress();
updateStatsUI();
renderCategories();
bindModeTabs();
startMode();
