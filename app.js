// Cesta Tarotu — Interaktivní průvodce Velkou arkánou & Zkouška moudrosti
(function () {
  "use strict";

  const STORAGE_KEY = "cesta_tarotu_progress_v1";

  const state = {
    view: "guide",
    layout: "all", // 'all' | 'series' | 'unstudied'
    search: "",
    currentCardId: 0,
    studied: new Set(),
    xp: 0,
    bestStreak: 0,
    quiz: null,
    drawnCardId: null,
    isFlipped: false
  };

  // ---------- Persistence ----------
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.studied)) {
        state.studied = new Set(parsed.studied);
      }
      if (typeof parsed.xp === "number") state.xp = parsed.xp;
      if (typeof parsed.bestStreak === "number") state.bestStreak = parsed.bestStreak;
    } catch (_) {
      // ignore storage errors in sandboxed iframes
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          studied: Array.from(state.studied),
          xp: state.xp,
          bestStreak: state.bestStreak
        })
      );
    } catch (_) {
      // ignore
    }
  }

  function getRank(xp, studiedCount) {
    const score = xp + studiedCount * 15;
    if (score >= 550) return "Mistr Tarotu";
    if (score >= 350) return "Strážce arkán";
    if (score >= 180) return "Tovaryš";
    if (score >= 60) return "Učedník";
    return "Poutník";
  }

  function updateProgressUI() {
    const studiedEl = document.getElementById("studied-count");
    const rankEl = document.getElementById("user-rank");
    const xpEl = document.getElementById("quiz-xp-display");
    const streakEl = document.getElementById("quiz-best-streak");
    if (studiedEl) studiedEl.textContent = String(state.studied.size);
    if (rankEl) rankEl.textContent = getRank(state.xp, state.studied.size);
    if (xpEl) xpEl.textContent = String(state.xp);
    if (streakEl) streakEl.textContent = String(state.bestStreak);
  }

  // ---------- Helpers ----------
  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function getCard(id) {
    return ARCANA_DATA.find((c) => c.id === id) || ARCANA_DATA[0];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickDistractors(correctId, count, poolIds) {
    const pool = (poolIds || ARCANA_DATA.map((c) => c.id)).filter((id) => id !== correctId);
    return shuffle(pool).slice(0, count);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- View Routing ----------
  function switchView(viewName) {
    state.view = viewName;
    document.querySelectorAll(".view").forEach((el) => el.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      const isMatch = tab.dataset.view === viewName || (viewName === "detail" && tab.dataset.view === "guide");
      tab.classList.toggle("active", isMatch);
    });

    if (viewName === "guide") renderGuide();
    if (viewName === "duets") renderDuets();
    if (viewName === "quiz" && !state.quiz) showQuizMenu();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- 1. Guide & Gallery ----------
  function renderCardTile(card) {
    const studiedClass = state.studied.has(card.id) ? "studied" : "";
    return `
      <button class="tarot-card ${studiedClass}" data-card-id="${card.id}" type="button">
        <div class="card-art-wrap">
          <img src="${card.image}" alt="${escapeHtml(card.czechName)} (${escapeHtml(card.frenchName)})" loading="lazy" />
        </div>
        <div class="card-meta">
          <div class="card-num-row">
            <span>${escapeHtml(card.numeral)}</span>
            <span>${escapeHtml(card.frenchName)}</span>
          </div>
          <div class="card-name">${escapeHtml(card.czechName)}</div>
          <div class="card-sub">${escapeHtml(card.subtitle)}</div>
        </div>
      </button>
    `;
  }

  function renderGuide() {
    const container = document.getElementById("guide-content");
    const q = normalizeText(state.search.trim());

    const matchesSearch = (card) => {
      if (!q) return true;
      const hay = normalizeText(
        [
          card.czechName,
          card.frenchName,
          card.numeral,
          card.subtitle,
          card.essence,
          card.keywords.join(" "),
          card.symbolism.join(" ")
        ].join(" ")
      );
      return hay.includes(q);
    };

    if (state.layout === "series" && !q) {
      const firstRow = ARCANA_DATA.filter((c) => c.series === "first");
      const secondRow = ARCANA_DATA.filter((c) => c.series === "second");
      const outer = ARCANA_DATA.filter((c) => c.series === "outer");

      const rowHtml = (list) =>
        list
          .map(
            (c) => `
          <button class="series-row-card" data-card-id="${c.id}" type="button">
            <img src="${c.image}" alt="${escapeHtml(c.czechName)}" loading="lazy" />
            <div class="row-info">
              <div class="card-num-row" style="justify-content:flex-start; gap:8px;">
                <span>${escapeHtml(c.numeral)}</span>
                <span style="color:var(--ink-soft); font-weight:500;">${escapeHtml(c.frenchName)}</span>
                ${state.studied.has(c.id) ? '<span style="color:var(--sage);">✓ Prostudováno</span>' : ""}
              </div>
              <div class="row-title">${escapeHtml(c.czechName)}</div>
              <div class="row-sub">${escapeHtml(c.subtitle)}</div>
            </div>
          </button>
        `
          )
          .join("");

      container.innerHTML = `
        <div class="series-intro">
          <div class="series-box">
            <h3>Mimo desítky: Blázen &amp; XXI Svět</h3>
            <p>Blázen (bez čísla) je čistá prvotní energie před začátkem cyklu; Svět (XXI) je úplné dovršení obou řad.</p>
          </div>
          <div class="series-box">
            <h3>1. řada (I–X) · Hmotný a vědomý svět</h3>
            <p>Cesta od počáteční volby Mága přes tvorbu, řád, vztah a čin až ke konci prvního cyklu (Kolo štěstí).</p>
          </div>
          <div class="series-box">
            <h3>2. řada (XI–XX) · Hlubiny a duchovní cesta</h3>
            <p>Zrcadlová cesta nevědomím: instinktivní Síla, meditace, proměna, stín Ďábla, osvobození, Hvězda až k probuzení Soudu.</p>
          </div>
        </div>

        <div class="arcana-grid" style="grid-template-columns: repeat(auto-fit, minmax(220px, 260px)); justify-content:center; margin-bottom:28px;">
          ${outer.map(renderCardTile).join("")}
        </div>

        <div class="series-columns">
          <div>
            <h2 class="series-col-title">1. desítková řada <span>I – X</span></h2>
            <div class="series-list">${rowHtml(firstRow)}</div>
          </div>
          <div>
            <h2 class="series-col-title">2. desítková řada <span>XI – XX</span></h2>
            <div class="series-list">${rowHtml(secondRow)}</div>
          </div>
        </div>
      `;
    } else {
      let cards = ARCANA_DATA.filter(matchesSearch);
      if (state.layout === "unstudied") {
        cards = cards.filter((c) => !state.studied.has(c.id));
      }

      if (cards.length === 0) {
        container.innerHTML = `
          <div class="info-panel" style="text-align:center; padding:36px 20px;">
            <h2>${state.layout === "unstudied" ? "Skvělá práce — máš prostudovány všechny arkány!" : "Žádná karta neodpovídá hledání"}</h2>
            <p style="color:var(--ink-muted); margin-bottom:14px;">
              ${state.layout === "unstudied" ? "Teď si můžeš své znalosti vyzkoušet ve Zkoušce moudrosti." : "Zkus jiné klíčové slovo nebo vymaž filtr."}
            </p>
            <button class="btn btn-primary" id="btn-reset-filter" type="button">
              ${state.layout === "unstudied" ? "Spustit Zkoušku moudrosti" : "Zobrazit všech 22 arkán"}
            </button>
          </div>
        `;
        const resetBtn = document.getElementById("btn-reset-filter");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            if (state.layout === "unstudied") {
              switchView("quiz");
            } else {
              state.search = "";
              state.layout = "all";
              document.getElementById("search-input").value = "";
              updateSegmentUI();
              renderGuide();
            }
          });
        }
        return;
      }

      container.innerHTML = `<div class="arcana-grid">${cards.map(renderCardTile).join("")}</div>`;
    }

    container.querySelectorAll("[data-card-id]").forEach((btn) => {
      btn.addEventListener("click", () => openCardDetail(Number(btn.dataset.cardId)));
    });
  }

  // ---------- 2. Card Detail ----------
  function openCardDetail(id) {
    state.currentCardId = id;
    const card = getCard(id);
    const mirror = getCard(card.mirrorId);
    const root = document.getElementById("detail-root");

    const markBtn = document.getElementById("btn-mark-studied");
    const updateMarkBtn = () => {
      const done = state.studied.has(card.id);
      markBtn.textContent = done ? "✓ Prostudováno" : "Označit jako prostudované";
      markBtn.classList.toggle("btn-sage", done);
    };
    updateMarkBtn();

    root.innerHTML = `
      <div class="detail-layout">
        <aside class="detail-art-col">
          <div class="detail-card-frame">
            <img src="${card.image}" alt="${escapeHtml(card.czechName)} (${escapeHtml(card.frenchName)})" />
          </div>

          <button class="mirror-box" id="btn-open-mirror" type="button">
            <img src="${mirror.image}" alt="${escapeHtml(mirror.czechName)}" />
            <div>
              <div class="mirror-label">Zrcadlo v mandale →</div>
              <div class="mirror-title">${escapeHtml(mirror.numeral)} ${escapeHtml(mirror.czechName)}</div>
              <div style="font-size:12px; color:var(--ink-muted);">${escapeHtml(mirror.subtitle)}</div>
            </div>
          </button>
        </aside>

        <article class="detail-content">
          <header class="detail-header">
            <div class="detail-kicker">
              <span class="tag-pill">${escapeHtml(card.numeralNote)}</span>
              <span class="tag-pill lapis">${escapeHtml(card.seriesLabel)}</span>
            </div>
            <h1>${card.numeral !== "—" ? `${escapeHtml(card.numeral)} · ` : ""}${escapeHtml(card.czechName)}</h1>
            <div class="detail-french">${escapeHtml(card.frenchName)}</div>
            <div class="detail-subtitle">${escapeHtml(card.subtitle)}</div>
          </header>

          <div class="keywords-wrap">
            ${card.keywords.map((kw) => `<span class="kw-chip">${escapeHtml(kw)}</span>`).join("")}
          </div>

          <section class="info-panel">
            <h2>Podstata a numerologie</h2>
            <p>${escapeHtml(card.essence)}</p>
          </section>

          <section class="info-panel">
            <h2>Optický jazyk a skryté detaily kresby</h2>
            <ul class="symbol-list">
              ${card.symbolism.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
            </ul>
          </section>

          <section class="info-panel">
            <h2>Ve výkladu (světlo i stín)</h2>
            <p>${escapeHtml(card.inReading)}</p>
          </section>

          <section class="voice-panel">
            <h2>Kdyby ${escapeHtml(card.czechName)} promluvil(a)…</h2>
            <blockquote class="voice-quote">${escapeHtml(card.voice)}</blockquote>
          </section>
        </article>
      </div>
    `;

    document.getElementById("btn-open-mirror").addEventListener("click", () => {
      openCardDetail(mirror.id);
    });

    switchView("detail");
  }

  // ---------- 3. Duets ----------
  function renderDuets() {
    const grid = document.getElementById("duets-grid");
    grid.innerHTML = DUETS_DATA.map((d) => {
      const ca = getCard(d.a);
      const cb = getCard(d.b);
      return `
        <article class="duet-card">
          <div class="duet-pair-imgs">
            <button class="duet-mini-btn" data-card-id="${ca.id}" type="button">
              <img src="${ca.image}" alt="${escapeHtml(ca.czechName)}" loading="lazy" />
              <span>${escapeHtml(ca.numeral)} ${escapeHtml(ca.czechName)}</span>
            </button>
            <span class="duet-connector">↔</span>
            <button class="duet-mini-btn" data-card-id="${cb.id}" type="button">
              <img src="${cb.image}" alt="${escapeHtml(cb.czechName)}" loading="lazy" />
              <span>${escapeHtml(cb.numeral)} ${escapeHtml(cb.czechName)}</span>
            </button>
          </div>
          <div>
            <h3>${escapeHtml(d.title)}</h3>
            <div class="duet-sub">${escapeHtml(d.subtitle)}</div>
            <p class="duet-desc">${escapeHtml(d.description)}</p>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-card-id]").forEach((btn) => {
      btn.addEventListener("click", () => openCardDetail(Number(btn.dataset.cardId)));
    });
  }

  // ---------- 4. Quiz Engine ----------
  function buildVoiceQuestion(card) {
    const opts = shuffle([card.id, ...pickDistractors(card.id, 3)]);
    return {
      type: "voice",
      badge: "Kdo ke mně promlouvá?",
      prompt: card.voice,
      isQuote: true,
      correctId: card.id,
      options: opts,
      explanation: `Tato slova patří kartě ${card.numeral !== "—" ? card.numeral + " " : ""}${card.czechName} (${card.frenchName}) — „${card.subtitle}“.`
    };
  }

  function buildOpticalQuestion(item) {
    return {
      type: "optical",
      badge: "Optický detektiv",
      prompt: item.question,
      isQuote: false,
      correctId: item.correctId,
      options: shuffle(item.options),
      explanation: item.explanation
    };
  }

  function buildMirrorQuestion(duet) {
    const askSecond = Math.random() > 0.5;
    const given = getCard(askSecond ? duet.a : duet.b);
    const target = getCard(askSecond ? duet.b : duet.a);
    const sameSeriesPool =
      target.series === "outer"
        ? ARCANA_DATA.map((c) => c.id)
        : ARCANA_DATA.filter((c) => c.series === target.series).map((c) => c.id);
    const opts = shuffle([target.id, ...pickDistractors(target.id, 3, sameSeriesPool)]);
    return {
      type: "mirror",
      badge: "Zrcadlo desítek",
      prompt: `Která arkána tvoří v Jodorowského mandale přímý zrcadlový protějšek ke kartě ${given.numeral !== "—" ? given.numeral + " " : ""}${given.czechName}?`,
      isQuote: false,
      mirrorRef: given,
      correctId: target.id,
      options: opts,
      explanation: `${duet.title}: ${duet.description}`
    };
  }

  function buildScenarioQuestion(card) {
    const opts = shuffle([card.id, ...pickDistractors(card.id, 3)]);
    return {
      type: "scenario",
      badge: "Životní situace",
      prompt: card.scenario,
      isQuote: false,
      correctId: card.id,
      options: opts,
      explanation: `K této situaci nejvíce promlouvá ${card.numeral !== "—" ? card.numeral + " " : ""}${card.czechName} (${card.subtitle}). ${card.inReading.split(".")[0]}.`
    };
  }

  function generateQuiz(mode) {
    let questions = [];
    if (mode === "voice") {
      questions = shuffle(ARCANA_DATA).slice(0, 6).map(buildVoiceQuestion);
    } else if (mode === "optical") {
      questions = shuffle(OPTICAL_QUESTIONS).slice(0, 7).map(buildOpticalQuestion);
    } else if (mode === "mirror") {
      questions = shuffle(DUETS_DATA).slice(0, 6).map(buildMirrorQuestion);
    } else if (mode === "scenario") {
      questions = shuffle(ARCANA_DATA).slice(0, 6).map(buildScenarioQuestion);
    } else {
      // Mixed Master Quiz: 10 varied questions
      const voices = shuffle(ARCANA_DATA).slice(0, 3).map(buildVoiceQuestion);
      const opticals = shuffle(OPTICAL_QUESTIONS).slice(0, 3).map(buildOpticalQuestion);
      const mirrors = shuffle(DUETS_DATA).slice(0, 2).map(buildMirrorQuestion);
      const scenarios = shuffle(ARCANA_DATA).slice(3, 5).map(buildScenarioQuestion);
      questions = shuffle([...voices, ...opticals, ...mirrors, ...scenarios]);
    }

    state.quiz = {
      mode,
      questions,
      index: 0,
      score: 0,
      streak: 0,
      earnedXp: 0,
      answered: false,
      missedIds: []
    };

    document.getElementById("quiz-menu").style.display = "none";
    document.getElementById("quiz-active-container").style.display = "block";
    renderQuizQuestion();
  }

  function showQuizMenu() {
    state.quiz = null;
    document.getElementById("quiz-menu").style.display = "block";
    document.getElementById("quiz-active-container").style.display = "none";
  }

  function renderQuizQuestion() {
    const qState = state.quiz;
    const container = document.getElementById("quiz-active-container");
    const q = qState.questions[qState.index];
    const pct = Math.round((qState.index / qState.questions.length) * 100);

    const mirrorRefHtml = q.mirrorRef
      ? `
        <div class="quiz-mirror-ref">
          <img src="${q.mirrorRef.image}" alt="${escapeHtml(q.mirrorRef.czechName)}" />
          <div>
            <div style="font-size:12px; color:var(--ink-soft); font-weight:700;">${escapeHtml(q.mirrorRef.numeralNote)}</div>
            <div style="font-family:var(--font-serif); font-size:21px; font-weight:700;">${escapeHtml(q.mirrorRef.czechName)} (${escapeHtml(q.mirrorRef.frenchName)})</div>
            <div style="font-size:13px; color:var(--ink-muted);">${escapeHtml(q.mirrorRef.subtitle)}</div>
          </div>
        </div>
      `
      : "";

    container.innerHTML = `
      <div class="quiz-stage">
        <div class="quiz-top-meta">
          <button class="btn" id="btn-quiz-exit" type="button" style="padding:5px 12px; font-size:12.5px;">← Zpět na výběr zkoušky</button>
          <span>Otázka <strong>${qState.index + 1}</strong> / ${qState.questions.length}</span>
          <span>Série: <strong id="quiz-live-streak" style="color:var(--gold);">${qState.streak} 🔥</strong></span>
        </div>

        <div class="quiz-progress-track">
          <div class="quiz-progress-fill" style="width:${pct}%"></div>
        </div>

        <div class="quiz-prompt-box">
          <div class="quiz-prompt-type">${escapeHtml(q.badge)}</div>
          <p class="quiz-prompt-text ${q.isQuote ? "quiz-prompt-quote" : ""}">${escapeHtml(q.prompt)}</p>
          ${mirrorRefHtml}
        </div>

        <div class="quiz-options-grid">
          ${q.options
            .map((optId) => {
              const c = getCard(optId);
              return `
                <button class="quiz-opt-card" data-opt-id="${c.id}" type="button">
                  <img src="${c.image}" alt="${escapeHtml(c.czechName)}" />
                  <div class="quiz-opt-num">${escapeHtml(c.numeral)}</div>
                  <div class="quiz-opt-title">${escapeHtml(c.czechName)}</div>
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="quiz-feedback" id="quiz-feedback"></div>
      </div>
    `;

    document.getElementById("btn-quiz-exit").addEventListener("click", showQuizMenu);

    container.querySelectorAll(".quiz-opt-card").forEach((btn) => {
      btn.addEventListener("click", () => handleQuizAnswer(Number(btn.dataset.optId)));
    });
  }

  function handleQuizAnswer(chosenId) {
    const qState = state.quiz;
    if (!qState || qState.answered) return;
    qState.answered = true;

    const q = qState.questions[qState.index];
    const isCorrect = chosenId === q.correctId;

    if (isCorrect) {
      qState.score += 1;
      qState.streak += 1;
      const xpGain = 20 + (qState.streak >= 3 ? 10 : 0);
      qState.earnedXp += xpGain;
      state.xp += xpGain;
      if (qState.streak > state.bestStreak) state.bestStreak = qState.streak;
    } else {
      qState.streak = 0;
      if (!qState.missedIds.includes(q.correctId)) {
        qState.missedIds.push(q.correctId);
      }
    }

    saveProgress();
    updateProgressUI();
    const liveStreak = document.getElementById("quiz-live-streak");
    if (liveStreak) liveStreak.textContent = `${qState.streak} 🔥`;

    document.querySelectorAll(".quiz-opt-card").forEach((btn) => {
      btn.disabled = true;
      const id = Number(btn.dataset.optId);
      if (id === q.correctId) {
        btn.classList.add("correct");
      } else if (id === chosenId && !isCorrect) {
        btn.classList.add("wrong");
      } else {
        btn.classList.add("dimmed");
      }
    });

    const fb = document.getElementById("quiz-feedback");
    const isLast = qState.index + 1 >= qState.questions.length;
    fb.className = `quiz-feedback show ${isCorrect ? "is-correct" : "is-wrong"}`;
    fb.innerHTML = `
      <div class="quiz-feedback-head">${isCorrect ? "✓ Správně! Výborný vhled." : "✕ Tentokrát to byla jiná arkána."}</div>
      <p class="quiz-feedback-body">${escapeHtml(q.explanation)}</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-primary" id="btn-quiz-next" type="button">
          ${isLast ? "Zobrazit vyhodnocení →" : "Další otázka →"}
        </button>
        <button class="btn" id="btn-quiz-study-card" type="button">Prohlédnout kartu v průvodci</button>
      </div>
    `;

    document.getElementById("btn-quiz-next").addEventListener("click", () => {
      if (isLast) {
        renderQuizSummary();
      } else {
        qState.index += 1;
        qState.answered = false;
        renderQuizQuestion();
      }
    });

    document.getElementById("btn-quiz-study-card").addEventListener("click", () => {
      openCardDetail(q.correctId);
    });
  }

  function renderQuizSummary() {
    const qState = state.quiz;
    const container = document.getElementById("quiz-active-container");
    const pct = Math.round((qState.score / qState.questions.length) * 100);

    let verdict = "Skvělý začátek na Cestě Tarotu!";
    if (pct === 100) verdict = "Dokonalý výsledek! Opravdové mistrovství Velké arkány.";
    else if (pct >= 80) verdict = "Výborné porozumění Jodorowského optickému jazyku.";
    else if (pct >= 60) verdict = "Dobrý základ — pár karet si ještě zaslouží bližší pohled.";

    const reviewHtml =
      qState.missedIds.length > 0
        ? `
          <div style="margin-top:22px; text-align:left; border-top:1px solid var(--border); padding-top:16px;">
            <div style="font-weight:700; font-size:13.5px; margin-bottom:10px; color:var(--ink-muted);">
              Doporučené karty k zopakování:
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              ${qState.missedIds
                .map((id) => {
                  const c = getCard(id);
                  return `<button class="btn" data-review-id="${c.id}" type="button">${escapeHtml(c.numeral)} ${escapeHtml(c.czechName)} →</button>`;
                })
                .join("")}
            </div>
          </div>
        `
        : "";

    container.innerHTML = `
      <div class="quiz-stage">
        <div class="quiz-summary">
          <div class="tag-pill">Zkouška dokončena</div>
          <div class="quiz-score-big">${qState.score} / ${qState.questions.length}</div>
          <p style="font-size:16px; font-weight:600; margin:4px 0 8px;">${verdict}</p>
          <p style="color:var(--ink-muted); margin:0;">
            Získáno <strong>+${qState.earnedXp} XP</strong> · Aktuální hodnost: <strong style="color:var(--gold);">${getRank(state.xp, state.studied.size)}</strong>
          </p>

          <div class="quiz-summary-actions">
            <button class="btn btn-primary" id="btn-quiz-retry" type="button">Zkusit znovu</button>
            <button class="btn" id="btn-quiz-other" type="button">Jiný typ zkoušky</button>
          </div>

          ${reviewHtml}
        </div>
      </div>
    `;

    document.getElementById("btn-quiz-retry").addEventListener("click", () => generateQuiz(qState.mode));
    document.getElementById("btn-quiz-other").addEventListener("click", showQuizMenu);
    container.querySelectorAll("[data-review-id]").forEach((btn) => {
      btn.addEventListener("click", () => openCardDetail(Number(btn.dataset.reviewId)));
    });
  }

  // ---------- 5. Daily Card Draw ----------
  function drawRandomCard() {
    const flipCard = document.getElementById("flip-card");
    const imgEl = document.getElementById("draw-card-img");
    const resultEl = document.getElementById("draw-result");
    const detailBtn = document.getElementById("btn-draw-open-detail");
    const drawBtn = document.getElementById("btn-draw-new");

    const reveal = () => {
      const card = ARCANA_DATA[Math.floor(Math.random() * ARCANA_DATA.length)];
      state.drawnCardId = card.id;
      imgEl.src = card.image;
      imgEl.alt = card.czechName;
      flipCard.classList.add("flipped");
      state.isFlipped = true;
      drawBtn.textContent = "Vytáhnout jinou kartu";
      detailBtn.style.display = "inline-flex";

      resultEl.innerHTML = `
        <div class="voice-panel" style="margin-bottom:14px;">
          <h2>${card.numeral !== "—" ? `${escapeHtml(card.numeral)} · ` : ""}${escapeHtml(card.czechName)} — ${escapeHtml(card.subtitle)}</h2>
          <blockquote class="voice-quote">${escapeHtml(card.voice)}</blockquote>
        </div>
        <div class="info-panel">
          <h2>Poselství pro dnešní výklad</h2>
          <p>${escapeHtml(card.inReading)}</p>
        </div>
      `;
      resultEl.classList.add("show");
    };

    if (state.isFlipped) {
      flipCard.classList.remove("flipped");
      resultEl.classList.remove("show");
      setTimeout(reveal, 320);
    } else {
      reveal();
    }
  }

  // ---------- UI Binding ----------
  function updateSegmentUI() {
    document.querySelectorAll(".seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.layout === state.layout);
    });
  }

  function init() {
    loadProgress();
    updateProgressUI();
    renderGuide();

    // Top nav
    document.getElementById("brand-home").addEventListener("click", () => switchView("guide"));
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    // Continue journey button
    document.getElementById("btn-start-journey").addEventListener("click", () => {
      const nextUnstudied = ARCANA_DATA.find((c) => !state.studied.has(c.id)) || ARCANA_DATA[0];
      openCardDetail(nextUnstudied.id);
    });

    // Segmented layout switch
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.layout = btn.dataset.layout;
        updateSegmentUI();
        renderGuide();
      });
    });

    // Search
    document.getElementById("search-input").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderGuide();
    });

    // Detail controls
    document.getElementById("btn-back-guide").addEventListener("click", () => switchView("guide"));
    document.getElementById("btn-prev-card").addEventListener("click", () => {
      const prev = (state.currentCardId + ARCANA_DATA.length - 1) % ARCANA_DATA.length;
      openCardDetail(prev);
    });
    document.getElementById("btn-next-card").addEventListener("click", () => {
      const next = (state.currentCardId + 1) % ARCANA_DATA.length;
      openCardDetail(next);
    });
    document.getElementById("btn-mark-studied").addEventListener("click", () => {
      if (state.studied.has(state.currentCardId)) {
        state.studied.delete(state.currentCardId);
      } else {
        state.studied.add(state.currentCardId);
      }
      saveProgress();
      updateProgressUI();
      const btn = document.getElementById("btn-mark-studied");
      const done = state.studied.has(state.currentCardId);
      btn.textContent = done ? "✓ Prostudováno" : "Označit jako prostudované";
      btn.classList.toggle("btn-sage", done);
    });

    // Keyboard navigation in Detail view
    document.addEventListener("keydown", (e) => {
      if (state.view !== "detail") return;
      if (e.key === "ArrowLeft") {
        openCardDetail((state.currentCardId + ARCANA_DATA.length - 1) % ARCANA_DATA.length);
      } else if (e.key === "ArrowRight") {
        openCardDetail((state.currentCardId + 1) % ARCANA_DATA.length);
      }
    });

    // Quiz mode buttons
    document.querySelectorAll(".mode-card").forEach((btn) => {
      btn.addEventListener("click", () => generateQuiz(btn.dataset.mode));
    });

    // Daily card draw
    const flipScene = document.getElementById("flip-scene");
    flipScene.addEventListener("click", drawRandomCard);
    flipScene.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        drawRandomCard();
      }
    });
    document.getElementById("btn-draw-new").addEventListener("click", drawRandomCard);
    document.getElementById("btn-draw-open-detail").addEventListener("click", () => {
      if (state.drawnCardId !== null) openCardDetail(state.drawnCardId);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
