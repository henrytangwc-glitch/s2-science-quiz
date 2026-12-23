// Main application controller for S2 Science Sparkle Quiz

(function () {
  const BEST_SCORE_KEY = 's2_science_u7_best_score_v1';
  const QUIZ_DURATION_SECONDS = 15 * 60;

  const CHEER_MESSAGES = [
    'Yay! Sparkling right answer! ✨',
    'Brilliant thinking! Keep going! 💖',
    'Spot on, Science Star! 🌟',
    'Woo-hoo! You nailed that one! 🌸',
    'Super smart! Mochi is cheering for you! 🐰✨'
  ];

  const IDLE_PROMPTS = [
    'Take your time and tap the best choice ✨',
    'You’ve got this! Think like a scientist 🧪',
    'Read every keyword carefully 🌸',
    'Mochi believes in you! 💖'
  ];

  const state = {
    questions: [],
    currentIndex: 0,
    answers: [],
    streak: 0,
    locked: false,
    soundEnabled: true,
    timerEnabled: false,
    shuffleEnabled: false,
    timeLeft: QUIZ_DURATION_SECONDS,
    timerInterval: null,
    reviewFilter: 'all'
  };

  // DOM references
  const screens = {
    welcome: document.getElementById('screen-welcome'),
    quiz: document.getElementById('screen-quiz'),
    results: document.getElementById('screen-results')
  };

  const els = {
    bestBanner: document.getElementById('best-score-banner'),
    bestValue: document.getElementById('best-score-value'),
    toggleSound: document.getElementById('toggle-sound'),
    toggleTimer: document.getElementById('toggle-timer'),
    toggleShuffle: document.getElementById('toggle-shuffle'),
    startBtn: document.getElementById('start-quiz-btn'),
    iosTip: document.getElementById('ios-install-tip'),
    dismissIosTip: document.getElementById('dismiss-ios-tip'),
    quitBtn: document.getElementById('quit-quiz-btn'),
    quizSoundBtn: document.getElementById('quiz-sound-btn'),
    progressPill: document.getElementById('progress-pill'),
    timerPill: document.getElementById('timer-pill'),
    progressFill: document.getElementById('progress-fill'),
    miniMochi: document.getElementById('mini-mochi'),
    mascotSpeech: document.getElementById('mascot-speech'),
    partBadge: document.getElementById('part-badge'),
    marksBadge: document.getElementById('marks-badge'),
    questionContext: document.getElementById('question-context'),
    questionDiagram: document.getElementById('question-diagram'),
    questionPrompt: document.getElementById('question-prompt'),
    optionsContainer: document.getElementById('options-container'),
    finalScoreNum: document.getElementById('final-score-num'),
    finalScoreSub: document.getElementById('final-score-sub'),
    sectionBreakdown: document.getElementById('section-breakdown'),
    rewardStageSlot: document.getElementById('reward-stage-slot'),
    retryBtn: document.getElementById('retry-quiz-btn'),
    homeResultsBtn: document.getElementById('home-results-btn'),
    reviewList: document.getElementById('review-list'),
    filterTabs: document.querySelectorAll('.filter-tab')
  };

  function showScreen(name) {
    Object.entries(screens).forEach(([key, node]) => {
      node.classList.toggle('active', key === name);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function loadBestScore() {
    try {
      const saved = parseInt(localStorage.getItem(BEST_SCORE_KEY) || '', 10);
      if (!Number.isNaN(saved) && saved >= 0) {
        els.bestValue.textContent = String(saved);
        els.bestBanner.classList.remove('hidden');
      }
    } catch (_) {}
  }

  function saveBestScore(score) {
    try {
      const prev = parseInt(localStorage.getItem(BEST_SCORE_KEY) || '-1', 10);
      if (Number.isNaN(prev) || score > prev) {
        localStorage.setItem(BEST_SCORE_KEY, String(score));
      }
    } catch (_) {}
    loadBestScore();
  }

  function syncSoundUI() {
    window.soundEngine.setEnabled(state.soundEnabled);
    els.toggleSound.checked = state.soundEnabled;
    els.quizSoundBtn.textContent = state.soundEnabled ? '🔊' : '🔇';
    els.quizSoundBtn.setAttribute(
      'aria-label',
      state.soundEnabled ? 'Mute sound' : 'Unmute sound'
    );
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildQuizSession() {
    const letters = ['A', 'B', 'C', 'D'];
    return window.QUIZ_QUESTIONS.map((q) => {
      let opts = q.options.map((o) => ({ ...o }));
      if (state.shuffleEnabled && q.type !== 'tf') {
        opts = shuffleArray(opts).map((o, idx) => ({
          ...o,
          displayLabel: letters[idx] || o.label
        }));
      } else {
        opts = opts.map((o) => ({ ...o, displayLabel: o.label }));
      }
      return { ...q, sessionOptions: opts };
    });
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function formatTime(secs) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startTimer() {
    stopTimer();
    if (!state.timerEnabled) {
      els.timerPill.classList.add('hidden');
      return;
    }
    state.timeLeft = QUIZ_DURATION_SECONDS;
    els.timerPill.classList.remove('hidden', 'urgent');
    els.timerPill.textContent = `⏱️ ${formatTime(state.timeLeft)}`;

    state.timerInterval = setInterval(() => {
      state.timeLeft -= 1;
      if (state.timeLeft <= 60) {
        els.timerPill.classList.add('urgent');
      }
      if (state.timeLeft <= 0) {
        els.timerPill.textContent = '⏱️ 00:00';
        stopTimer();
        finishQuiz();
      } else {
        els.timerPill.textContent = `⏱️ ${formatTime(state.timeLeft)}`;
      }
    }, 1000);
  }

  function startQuiz() {
    window.soundEngine.unlock();
    window.QuizAnimations.stopAll();
    window.soundEngine.stopAll();

    state.soundEnabled = els.toggleSound.checked;
    state.timerEnabled = els.toggleTimer.checked;
    state.shuffleEnabled = els.toggleShuffle.checked;
    syncSoundUI();

    state.questions = buildQuizSession();
    state.currentIndex = 0;
    state.answers = [];
    state.streak = 0;
    state.locked = false;

    window.soundEngine.playStart();
    startTimer();
    showScreen('quiz');
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const q = state.questions[state.currentIndex];
    const total = state.questions.length;

    els.progressPill.textContent = `${state.currentIndex + 1} / ${total}`;
    els.progressFill.style.width = `${((state.currentIndex + 1) / total) * 100}%`;

    els.partBadge.textContent = `${q.part} • ${q.partLabel}`;
    els.partBadge.className = `part-badge part-${q.partColor}`;
    els.marksBadge.textContent = `${q.marks} marks`;

    if (q.context) {
      els.questionContext.textContent = q.context;
      els.questionContext.style.display = 'block';
    } else {
      els.questionContext.style.display = 'none';
    }

    els.questionDiagram.innerHTML = q.diagramHtml || '';

    if (q.promptHtml) {
      els.questionPrompt.innerHTML = q.promptHtml;
    } else {
      els.questionPrompt.textContent = q.prompt;
    }

    // Reset mascot bar to friendly idle prompt
    els.miniMochi.textContent = '🐰';
    els.miniMochi.classList.remove('happy-hop');
    els.mascotSpeech.classList.remove('cheer');
    els.mascotSpeech.textContent = IDLE_PROMPTS[state.currentIndex % IDLE_PROMPTS.length];

    // Render options
    els.optionsContainer.innerHTML = '';
    els.optionsContainer.className = 'options-container';
    if (q.type === 'tf') {
      els.optionsContainer.classList.add('tf-grid');
    } else if (q.type === 'mc-visual') {
      els.optionsContainer.classList.add('visual-grid');
    }

    q.sessionOptions.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.optionId = opt.id;

      const letterEl = document.createElement('span');
      letterEl.className = 'option-letter';
      letterEl.textContent = opt.displayLabel;

      const contentEl = document.createElement('span');
      contentEl.className = 'option-content';
      if (opt.html) {
        contentEl.innerHTML = opt.html;
      } else {
        contentEl.textContent = opt.text;
      }

      btn.appendChild(letterEl);
      btn.appendChild(contentEl);
      btn.addEventListener('click', () => handleAnswer(q, opt, btn));
      els.optionsContainer.appendChild(btn);
    });

    state.locked = false;
  }

  function handleAnswer(question, chosenOption, btnEl) {
    if (state.locked) return;
    state.locked = true;
    window.soundEngine.unlock();

    const isCorrect = chosenOption.id === question.correctId;

    // Disable all buttons during brief transition
    const allBtns = els.optionsContainer.querySelectorAll('.option-btn');
    allBtns.forEach((b) => {
      b.disabled = true;
    });

    state.answers.push({
      questionId: question.id,
      chosenId: chosenOption.id,
      isCorrect,
      marksEarned: isCorrect ? question.marks : 0
    });

    let advanceDelay = 620;

    if (isCorrect) {
      state.streak += 1;
      btnEl.classList.add('selected-correct');
      window.soundEngine.playCorrect(state.streak);
      window.QuizAnimations.spawnSparkleBurst(btnEl, `+${question.marks} ✨`);

      els.miniMochi.textContent = state.streak >= 3 ? '🌟' : '🥰';
      els.miniMochi.classList.remove('happy-hop');
      void els.miniMochi.offsetWidth;
      els.miniMochi.classList.add('happy-hop');
      els.mascotSpeech.classList.add('cheer');
      els.mascotSpeech.textContent =
        state.streak >= 3
          ? `${state.streak} in a row! ${CHEER_MESSAGES[state.streak % CHEER_MESSAGES.length]}`
          : CHEER_MESSAGES[state.currentIndex % CHEER_MESSAGES.length];

      advanceDelay = 1050;
    } else {
      state.streak = 0;
      // Only show neutral selection; correct answer is revealed after the test ends!
      btnEl.classList.add('selected-recorded');
      window.soundEngine.playSoftTap();
      els.mascotSpeech.textContent = 'Answer saved! Keep going — next question coming up ✨';
    }

    setTimeout(() => {
      state.currentIndex += 1;
      if (state.currentIndex < state.questions.length) {
        renderCurrentQuestion();
      } else {
        finishQuiz();
      }
    }, advanceDelay);
  }

  function animateScoreCounter(targetScore) {
    const duration = 850;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      els.finalScoreNum.textContent = String(Math.round(targetScore * eased));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        els.finalScoreNum.textContent = String(targetScore);
      }
    };
    requestAnimationFrame(step);
  }

  function getOptionReviewLabel(question, optionId) {
    if (!optionId) return 'Not answered (time up)';
    const opt = question.sessionOptions.find((o) => o.id === optionId);
    if (!opt) return '—';
    const text = opt.reviewText || opt.text || '';
    if (question.type === 'tf') {
      return `${opt.text} (${opt.label})`;
    }
    return `${opt.displayLabel}. ${text}`;
  }

  function renderSectionBreakdown(answerMap) {
    const parts = [
      { key: 'Part A', max: 25 },
      { key: 'Part B', max: 25 },
      { key: 'Part C', max: 15 },
      { key: 'Part D', max: 35 }
    ];

    els.sectionBreakdown.innerHTML = parts
      .map((p) => {
        const earned = state.questions
          .filter((q) => q.part === p.key)
          .reduce((sum, q) => sum + (answerMap[q.id]?.marksEarned || 0), 0);
        return `
          <div class="sec-chip">
            <span>${p.key}</span>
            <strong>${earned}/${p.max}</strong>
          </div>
        `;
      })
      .join('');
  }

  function renderReviewList(answerMap) {
    const items = state.questions.map((q, idx) => ({
      q,
      idx,
      rec: answerMap[q.id] || { chosenId: null, isCorrect: false, marksEarned: 0 }
    }));

    const wrongCount = items.filter((item) => !item.rec.isCorrect).length;
    els.filterTabs.forEach((tab) => {
      if (tab.dataset.filter === 'all') {
        tab.textContent = `All (${items.length})`;
      } else {
        tab.textContent = `Missed (${wrongCount})`;
      }
      const active = tab.dataset.filter === state.reviewFilter;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    const filtered =
      state.reviewFilter === 'wrong'
        ? items.filter((item) => !item.rec.isCorrect)
        : items;

    if (filtered.length === 0) {
      els.reviewList.innerHTML = `
        <div class="review-empty">
          🎉 Amazing! You didn’t miss a single question!
        </div>
      `;
      return;
    }

    els.reviewList.innerHTML = filtered
      .map(({ q, idx, rec }) => {
        const yours = getOptionReviewLabel(q, rec.chosenId);
        const correct = getOptionReviewLabel(q, q.correctId);
        return `
          <article class="review-card ${rec.isCorrect ? 'is-correct' : 'is-wrong'}">
            <div class="review-top">
              <span class="part-badge part-${q.partColor}">Q${idx + 1} • ${q.part}</span>
              <span class="review-status ${rec.isCorrect ? 'status-ok' : 'status-no'}">
                ${rec.isCorrect ? `✓ +${q.marks} marks` : `✗ 0 / ${q.marks} marks`}
              </span>
            </div>
            <p class="review-question">${q.prompt}</p>
            <div class="review-answers">
              ${
                rec.isCorrect
                  ? `<div class="ans-line ans-correct"><strong>Your answer (Correct):</strong> ${correct}</div>`
                  : `
                    <div class="ans-line ans-yours-wrong"><strong>Your answer:</strong> ${yours}</div>
                    <div class="ans-line ans-correct"><strong>Correct answer:</strong> ${correct}</div>
                  `
              }
            </div>
            <p class="review-explain"><strong>Why:</strong> ${q.explanation}</p>
          </article>
        `;
      })
      .join('');
  }

  function finishQuiz() {
    stopTimer();
    const answerMap = {};
    state.answers.forEach((a) => {
      answerMap[a.questionId] = a;
    });

    const totalMarks = state.questions.reduce(
      (sum, q) => sum + (answerMap[q.id]?.marksEarned || 0),
      0
    );
    const originalEquivalent = totalMarks / 5;
    const correctCount = state.questions.filter((q) => answerMap[q.id]?.isCorrect).length;

    saveBestScore(totalMarks);
    state.reviewFilter = 'all';

    showScreen('results');
    animateScoreCounter(totalMarks);
    els.finalScoreSub.textContent = `${correctCount} / ${state.questions.length} correct • Paper equivalent: ${originalEquivalent} / 20 marks`;
    renderSectionBreakdown(answerMap);
    renderReviewList(answerMap);

    // Reward tiers:
    // - 100 marks: exciting fireworks/confetti animation + encouraging message + fanfare
    // - > 90 marks (91-99): encouraging animated cartoon + cartoon music
    // - <= 90 marks: warm supportive encouragement
    if (totalMarks === 100) {
      window.QuizAnimations.renderPerfectStage(els.rewardStageSlot);
    } else if (totalMarks > 90) {
      window.QuizAnimations.renderCartoonStage(els.rewardStageSlot, totalMarks);
    } else {
      window.QuizAnimations.renderEncouragingStage(els.rewardStageSlot, totalMarks);
      window.soundEngine.playEncouragingFinish();
    }

    // Bind filter tabs to this session's answerMap
    els.filterTabs.forEach((tab) => {
      tab.onclick = () => {
        state.reviewFilter = tab.dataset.filter;
        renderReviewList(answerMap);
      };
    });
  }

  function goHome() {
    stopTimer();
    window.QuizAnimations.stopAll();
    window.soundEngine.stopAll();
    loadBestScore();
    showScreen('welcome');
  }

  // Event listeners
  els.startBtn.addEventListener('click', startQuiz);
  els.retryBtn.addEventListener('click', startQuiz);
  els.homeResultsBtn.addEventListener('click', goHome);
  els.quitBtn.addEventListener('click', goHome);

  els.toggleSound.addEventListener('change', () => {
    state.soundEnabled = els.toggleSound.checked;
    syncSoundUI();
    if (state.soundEnabled) {
      window.soundEngine.unlock();
    }
  });

  els.quizSoundBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    syncSoundUI();
    if (state.soundEnabled) {
      window.soundEngine.unlock();
      window.soundEngine.playSparkleNote(783.99, window.soundEngine.ensureContext().currentTime + 0.01, 0.12, 0.12);
    }
  });

  // Hide iPhone Home Screen tip if already running standalone or dismissed
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (isStandalone) {
    els.iosTip.classList.add('hidden');
  }
  els.dismissIosTip.addEventListener('click', () => {
    els.iosTip.classList.add('hidden');
  });

  // Register Service Worker for offline PWA support
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Initialize
  loadBestScore();
  syncSoundUI();
})();
