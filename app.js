// Cesta Tarotu — Interaktivní průvodce Velkou arkánou & Zkouška moudrosti
(function () {
  "use strict";

  const STORAGE_KEY = "cesta_tarotu_progress_v1";

  const state = {
    view: "guide",
    layout: "all", // 'all' | 'series' | 'unstudied'
    opticalTab: "colors", // 'colors' | 'rules'
    selectedColorId: null,
    drawTab: "spread", // 'spread' | 'daily'
    spreadMode: "timeline", // 'timeline' | 'advice'
    spreadIds: [0, 8, 21], // Výchozí 3-karetní výklad (Blázen · Spravedlnost · Svět)
    pickerOpen: false,
    pickerSlot: 0,
    search: "",
    currentCardId: 0,
    studied: new Set(),
    xp: 0,
    bestStreak: 0,
    quiz: null,
    drawnCardId: null,
    isFlipped: false,
    navStack: []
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

  function getColor(id) {
    return ELEVEN_COLORS.find((c) => c.id === id) || ELEVEN_COLORS[0];
  }

  function buildCurrentSnapshot() {
    let label = "přehled arkán";
    if (state.view === "detail") {
      const c = getCard(state.currentCardId);
      label = `kartu ${c.numeral !== "—" ? c.numeral + " · " : ""}${c.czechName}`;
    } else if (state.view === "quiz") {
      if (state.quiz && !state.quiz.finished) {
        label = `rozdělanou zkoušku (${state.quiz.index + 1}/${state.quiz.questions.length})`;
      } else if (state.quiz && state.quiz.finished) {
        label = "vyhodnocení zkoušky";
      } else {
        label = "Zkoušku moudrosti";
      }
    } else if (state.view === "optical") {
      if (state.opticalTab === "rules") label = "pravidla orientace";
      else if (state.opticalTab === "compositions") label = "kompozice výkladů";
      else label = "11 barev Tarotu";
    } else if (state.view === "duets") {
      label = "Dvojice & Zrcadla";
    } else if (state.view === "draw") {
      label = state.drawTab === "daily" ? "Kartu dne" : "výklad 3 karet";
    }
    return {
      view: state.view,
      label,
      cardId: state.currentCardId,
      opticalTab: state.opticalTab,
      drawTab: state.drawTab,
      selectedColorId: state.selectedColorId
    };
  }

  function pushNavSnapshot() {
    const snap = buildCurrentSnapshot();
    const top = state.navStack[state.navStack.length - 1];
    if (
      top &&
      top.view === snap.view &&
      top.cardId === snap.cardId &&
      top.opticalTab === snap.opticalTab &&
      top.drawTab === snap.drawTab &&
      top.label === snap.label
    ) {
      return;
    }
    state.navStack.push(snap);
    if (state.navStack.length > 15) state.navStack.shift();
  }

  function updateQuizTabBadge() {
    const tab = document.getElementById("tab-quiz");
    if (!tab) return;
    const hasActive = Boolean(state.quiz && !state.quiz.finished);
    tab.innerHTML = hasActive
      ? `Zkouška moudrosti<span class="quiz-dot" title="Máš rozdělanou zkoušku"></span>`
      : "Zkouška moudrosti";
  }

  function updateBackUI() {
    const top = state.navStack[state.navStack.length - 1];

    // Detail view back button
    const backBtn = document.getElementById("btn-back-guide");
    const allCardsBtn = document.getElementById("btn-detail-all-cards");
    if (backBtn) {
      if (top) {
        backBtn.textContent = `← Zpět na ${top.label}`;
        backBtn.classList.toggle("btn-gold", top.view !== "guide");
      } else {
        backBtn.textContent = "← Zpět na přehled arkán";
        backBtn.classList.remove("btn-gold");
      }
    }
    if (allCardsBtn) {
      allCardsBtn.style.display = top && top.view !== "guide" ? "inline-flex" : "none";
    }

    // Optical view contextual return bar
    const optBar = document.getElementById("optical-back-bar");
    if (optBar) {
      if (state.view === "optical" && top && top.view !== "optical") {
        optBar.hidden = false;
        optBar.innerHTML = `
          <button class="btn btn-gold" id="btn-optical-back" type="button">← Zpět na ${escapeHtml(top.label)}</button>
          <span class="context-back-hint">Kdykoliv se můžeš vrátit přesně tam, odkud jsi přišel.</span>
        `;
        document.getElementById("btn-optical-back").addEventListener("click", goBack);
      } else {
        optBar.hidden = true;
        optBar.innerHTML = "";
      }
    }
  }

  function goBack() {
    const snap = state.navStack.pop();
    if (!snap) {
      switchView("guide");
      return;
    }
    if (snap.view === "detail") {
      openCardDetail(snap.cardId, { skipPush: true });
      return;
    }
    if (snap.view === "optical") {
      state.opticalTab = snap.opticalTab || "colors";
      state.selectedColorId = snap.selectedColorId || null;
      switchView("optical");
      return;
    }
    if (snap.view === "draw") {
      state.drawTab = snap.drawTab || "spread";
      switchView("draw");
      return;
    }
    switchView(snap.view);
  }

  // ---------- View Routing ----------
  function switchView(viewName, opts) {
    if (opts && opts.clearStack) {
      state.navStack = [];
    }
    state.view = viewName;
    document.querySelectorAll(".view").forEach((el) => el.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      const isMatch = tab.dataset.view === viewName || (viewName === "detail" && tab.dataset.view === "guide");
      tab.classList.toggle("active", isMatch);
    });

    if (viewName === "guide") renderGuide();
    if (viewName === "optical") renderOptical();
    if (viewName === "duets") renderDuets();
    if (viewName === "draw") renderDrawView();
    if (viewName === "quiz") {
      if (state.quiz) {
        document.getElementById("quiz-menu").style.display = "none";
        document.getElementById("quiz-active-container").style.display = "block";
      } else {
        showQuizMenu();
      }
    }

    updateBackUI();
    updateQuizTabBadge();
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
  function openCardDetail(id, opts) {
    if (!(opts && opts.skipPush) && (state.view !== "detail" || state.currentCardId !== id)) {
      pushNavSnapshot();
    }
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
          <div class="detail-card-frame zoomable" id="detail-card-zoom-trigger" role="button" tabindex="0" aria-label="Přiblížit kartu">
            <img src="${card.image}" alt="${escapeHtml(card.czechName)} (${escapeHtml(card.frenchName)})" />
            <span class="zoom-badge">🔍 Přiblížit</span>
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

          ${
            (CARD_DETAILS[card.id] || []).length > 0
              ? `
          <section class="info-panel">
            <h2>Výřezy z knihy (lupa na skryté symboly)</h2>
            <p style="font-size:13.5px; color:var(--ink-muted); margin-bottom:6px;">
              Původní kruhové výřezy z knihy <em>The Way of Tarot</em> — kliknutím na libovolný výřez si ho zvětšíš.
            </p>
            <div class="details-cutouts-grid">
              ${CARD_DETAILS[card.id]
                .map(
                  (d, i) => `
                <button class="detail-medallion-card" data-detail-idx="${i}" type="button">
                  <img class="detail-medallion-img" src="${d.image}" alt="${escapeHtml(d.caption)}" loading="lazy" />
                  <span class="detail-medallion-caption">${escapeHtml(d.caption)}</span>
                  <span class="detail-medallion-hint">Výklad symbolu →</span>
                </button>
              `
                )
                .join("")}
            </div>
          </section>
          `
              : ""
          }

          <section class="info-panel">
            <h2>Ve výkladu: Světlo i stinná podstata</h2>
            <div class="light-shadow-grid">
              <div class="polarity-box polarity-light">
                <h3>☀ Světlá stránka (dar a potenciál)</h3>
                <p>${escapeHtml(card.inReading)}</p>
              </div>
              <div class="polarity-box polarity-shadow">
                <h3>☾ Stinná podstata (blok, přebytek či past)</h3>
                <div class="shadow-chips">
                  ${(CARD_SHADOWS[card.id]?.keywords || [])
                    .map((kw) => `<span class="shadow-chip">${escapeHtml(kw)}</span>`)
                    .join("")}
                </div>
                <p>${escapeHtml(CARD_SHADOWS[card.id]?.summary || "")}</p>
                <p class="shadow-warning-line"><strong>Na co si dát pozor:</strong> ${escapeHtml(CARD_SHADOWS[card.id]?.warning || "")}</p>
              </div>
            </div>
          </section>

          <section class="info-panel">
            <h2>Optický podpis karty (pohled, barvy a centrum)</h2>
            <div class="optical-meta-strip" style="margin-bottom:12px;">
              <span class="gaze-pill">
                <span class="gaze-arrow">${escapeHtml(CARD_OPTICAL[card.id].gazeArrow)}</span>
                <span>${escapeHtml(CARD_OPTICAL[card.id].gazeLabel)}</span>
              </span>
              <span class="tag-pill lapis">${escapeHtml(CARD_OPTICAL[card.id].center)}</span>
            </div>
            <p style="margin-bottom:12px;">${escapeHtml(CARD_OPTICAL[card.id].gazeNote)}</p>
            <div class="color-dots-row">
              ${CARD_OPTICAL[card.id].colors
                .map((cid) => {
                  const col = getColor(cid);
                  return `<button class="color-dot-btn" data-jump-color="${col.id}" type="button">
                    <span class="color-swatch-dot" style="background:${col.hex}; border:1px solid ${col.border};"></span>
                    <span>${escapeHtml(col.name)}</span>
                  </button>`;
                })
                .join("")}
            </div>
          </section>

          <section class="voice-panel">
            <h2>Kdyby ${escapeHtml(card.czechName)} promluvil(a)…</h2>
            <blockquote class="voice-quote">${escapeHtml(card.voice)}</blockquote>
          </section>

          <section class="poetic-panel">
            <h2>Poetický krok (inspirace psychomagií)</h2>
            <p>${escapeHtml(CARD_OPTICAL[card.id].poeticAct)}</p>
          </section>
        </article>
      </div>
    `;

    const zoomTrigger = document.getElementById("detail-card-zoom-trigger");
    if (zoomTrigger) {
      zoomTrigger.addEventListener("click", () => openCardZoom(card));
      zoomTrigger.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCardZoom(card);
        }
      });
    }

    document.getElementById("btn-open-mirror").addEventListener("click", () => {
      openCardDetail(mirror.id);
    });

    root.querySelectorAll("[data-jump-color]").forEach((btn) => {
      btn.addEventListener("click", () => {
        pushNavSnapshot();
        state.opticalTab = "colors";
        state.selectedColorId = btn.dataset.jumpColor;
        updateOpticalTabUI();
        switchView("optical");
      });
    });

    const dets = CARD_DETAILS[card.id] || [];
    root.querySelectorAll("[data-detail-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showDetailLightbox(dets, Number(btn.dataset.detailIdx));
      });
    });

    switchView("detail");
  }

  let activeLightboxList = [];
  let activeLightboxIdx = 0;

  function showDetailLightbox(list, idx) {
    if (!list || !list.length) return;
    activeLightboxList = list;
    activeLightboxIdx = ((idx % list.length) + list.length) % list.length;
    const d = list[activeLightboxIdx];
    const lb = document.getElementById("detail-lightbox");
    document.getElementById("lightbox-img").src = d.image;
    document.getElementById("lightbox-img").alt = d.caption;
    document.getElementById("lightbox-caption").textContent = d.caption;
    const noteEl = document.getElementById("lightbox-note");
    if (noteEl) noteEl.textContent = d.note || "";
    const counterEl = document.getElementById("lightbox-counter");
    if (counterEl) counterEl.textContent = `${activeLightboxIdx + 1} / ${list.length}`;
    lb.hidden = false;
  }

  // ---------- 2A. Sharp Card Zoom Modal ----------
  const zoomState = {
    scale: 1,
    tx: 0,
    ty: 0,
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    originTx: 0,
    originTy: 0
  };

  function clampZoom(s) {
    return Math.min(4, Math.max(1, Math.round(s * 100) / 100));
  }

  function applyZoomTransform() {
    const img = document.getElementById("zoom-img");
    const lvl = document.getElementById("zoom-level");
    if (zoomState.scale <= 1) {
      zoomState.tx = 0;
      zoomState.ty = 0;
    }
    if (img) {
      img.style.transform = `translate(${zoomState.tx}px, ${zoomState.ty}px) scale(${zoomState.scale})`;
    }
    if (lvl) {
      lvl.textContent = `${Math.round(zoomState.scale * 100)} %`;
    }
  }

  function setZoomScale(nextScale) {
    zoomState.scale = clampZoom(nextScale);
    if (zoomState.scale <= 1) {
      zoomState.tx = 0;
      zoomState.ty = 0;
    }
    applyZoomTransform();
  }

  function openCardZoom(card) {
    const modal = document.getElementById("card-zoom-modal");
    const img = document.getElementById("zoom-img");
    const title = document.getElementById("zoom-title");
    if (!modal || !img) return;
    img.src = card.image;
    img.alt = `${card.czechName} (${card.frenchName})`;
    if (title) {
      title.textContent = `${card.numeral !== "—" ? card.numeral + " · " : ""}${card.czechName} (${card.frenchName})`;
    }
    zoomState.scale = 1;
    zoomState.tx = 0;
    zoomState.ty = 0;
    applyZoomTransform();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCardZoom() {
    const modal = document.getElementById("card-zoom-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function initCardZoomModal() {
    const modal = document.getElementById("card-zoom-modal");
    const viewport = document.getElementById("zoom-viewport");
    const img = document.getElementById("zoom-img");
    if (!modal || !viewport || !img) return;

    const btnIn = document.getElementById("zoom-in");
    const btnOut = document.getElementById("zoom-out");
    const btnClose = document.getElementById("zoom-close");

    if (btnIn) btnIn.addEventListener("click", () => setZoomScale(zoomState.scale + 0.5));
    if (btnOut) btnOut.addEventListener("click", () => setZoomScale(zoomState.scale - 0.5));
    if (btnClose) btnClose.addEventListener("click", closeCardZoom);

    modal.querySelectorAll("[data-zoom-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = Number(btn.dataset.zoomPreset);
        if (preset === 1) {
          zoomState.tx = 0;
          zoomState.ty = 0;
        }
        setZoomScale(preset);
      });
    });

    viewport.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.25 : -0.25;
        setZoomScale(zoomState.scale + delta);
      },
      { passive: false }
    );

    viewport.addEventListener("dblclick", (e) => {
      e.preventDefault();
      if (zoomState.scale > 1.2) {
        zoomState.tx = 0;
        zoomState.ty = 0;
        setZoomScale(1);
      } else {
        setZoomScale(2.5);
      }
    });

    viewport.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      zoomState.dragging = true;
      zoomState.moved = false;
      zoomState.startX = e.clientX;
      zoomState.startY = e.clientY;
      zoomState.originTx = zoomState.tx;
      zoomState.originTy = zoomState.ty;
      viewport.classList.add("dragging");
      try {
        viewport.setPointerCapture(e.pointerId);
      } catch (_) {}
    });

    viewport.addEventListener("pointermove", (e) => {
      if (!zoomState.dragging) return;
      const dx = e.clientX - zoomState.startX;
      const dy = e.clientY - zoomState.startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) zoomState.moved = true;
      if (zoomState.scale > 1) {
        zoomState.tx = zoomState.originTx + dx;
        zoomState.ty = zoomState.originTy + dy;
        applyZoomTransform();
      }
    });

    const endDrag = (e) => {
      if (!zoomState.dragging) return;
      zoomState.dragging = false;
      viewport.classList.remove("dragging");
      try {
        viewport.releasePointerCapture(e.pointerId);
      } catch (_) {}
    };

    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);

    viewport.addEventListener("click", (e) => {
      if (e.target === viewport && !zoomState.moved) {
        closeCardZoom();
      }
    });
  }

  // ---------- 2B. Optical Language & 3-Card Optical Reading ----------
  function updateOpticalTabUI() {
    document.querySelectorAll("[data-optical-tab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.opticalTab === state.opticalTab);
    });
  }

  function describePairOptical(leftId, rightId) {
    const lCard = getCard(leftId);
    const rCard = getCard(rightId);
    const lg = CARD_OPTICAL[leftId].gaze;
    const rg = CARD_OPTICAL[rightId].gaze;

    if (lg === "right" && rg === "left") {
      return {
        symbol: "→ ←",
        short: "Živý dialog",
        text: `${lCard.czechName} (→) a ${rCard.czechName} (←) se dívají přímo na sebe! Vedou intenzivní rozhovor, vzájemně se přitahují a jejich energie se spojuje.`
      };
    }
    if (lg === "left" && rg === "right") {
      return {
        symbol: "← →",
        short: "Odvracejí se",
        text: `${lCard.czechName} (←) a ${rCard.czechName} (→) se k sobě otáčejí zády — ukazuje to napětí, rozchod, opuštění starého nebo potřebu vědomě přemostit rozdíl mezi nimi.`
      };
    }
    if (lg === "right" && rg === "right") {
      return {
        symbol: "→ →",
        short: "Proud vpřed",
        text: `${lCard.czechName} (→) předává svou energii dál k ${rCard.czechName} (→) — silný, plynulý pohyb kupředu do budoucnosti.`
      };
    }
    if (lg === "left" && rg === "left") {
      return {
        symbol: "← ←",
        short: "Pohled zpět",
        text: `Obě karty (${lCard.czechName} i ${rCard.czechName}) se ohlížejí doleva — ${rCard.czechName} naslouchá kartě před sebou a obě společně zpracovávají minulost a kořeny.`
      };
    }
    if (lg === "front" && rg === "front") {
      return {
        symbol: "◉ ◉",
        short: "Dvojité zrcadlo",
        text: `${lCard.czechName} i ${rCard.czechName} hledí zpříma na tebe — silná přímá výzva v přítomnosti, před kterou nelze uhnout.`
      };
    }
    if (lg === "front") {
      return {
        symbol: rg === "left" ? "◉ ←" : "◉ →",
        short: rg === "left" ? "Opora zprava" : "Impuls vpřed",
        text: `${lCard.czechName} (◉) tě oslovuje zpříma v přítomnosti, zatímco ${rCard.czechName} (${CARD_OPTICAL[rightId].gazeArrow}) ${rg === "left" ? "na ni přímo reaguje a opírá se o ni" : "otevírá cestu dál do budoucnosti"}.`
      };
    }
    return {
      symbol: lg === "right" ? "→ ◉" : "← ◉",
      short: lg === "right" ? "Cíl v přítomnosti" : "Otevřené zrcadlo",
      text: `${lCard.czechName} (${CARD_OPTICAL[leftId].gazeArrow}) ${lg === "right" ? "směřuje svou energii přímo k" : "se ohlíží do minulosti před"} kartou ${rCard.czechName} (◉), která na tebe hledí zpříma.`
    };
  }

  function renderOptical() {
    const root = document.getElementById("optical-root");
    updateOpticalTabUI();

    if (state.opticalTab === "colors") {
      root.innerHTML = `
        <div class="info-panel" style="margin-bottom:20px;">
          <h2>Jedenáctibarevná škála (Nebe · Horizont · Země)</h2>
          <p>
            V restaurovaném Marseillském tarotu má každá barva <strong>světlou i stínovou rovinu</strong>.
            Světlejší odstíny (bílá, azurová, světle žlutá) patří <strong>Nebi a vědomí</strong>,
            <strong>tělová</strong> tvoří lidský horizont uprostřed a tmavší či zemské barvy (červená, zelená, černá)
            patří <strong>Zemi, vitalitě a hlubinám nevědomí</strong>. Kliknutím na kartu u barvy otevřeš její detail.
          </p>
        </div>
        <div class="colors-grid">
          ${ELEVEN_COLORS.map((col) => {
            const isSel = state.selectedColorId === col.id;
            return `
              <article class="color-card ${isSel ? "selected" : ""}" id="color-card-${col.id}">
                <div class="color-card-head">
                  <div class="color-swatch-lg" style="background:${col.hex}; border:1px solid ${col.border};"></div>
                  <div>
                    <div class="color-realm">${escapeHtml(col.realm)} · ${escapeHtml(col.polarity)}</div>
                    <h3>${escapeHtml(col.name)}</h3>
                  </div>
                </div>
                <div class="color-meaning-row">
                  <div class="color-pos"><strong>Světlo:</strong> ${escapeHtml(col.positive)}</div>
                  <div class="color-neg"><strong>Stín:</strong> ${escapeHtml(col.negative)}</div>
                </div>
                <p style="margin:0; font-size:13px; color:var(--ink-muted);">${escapeHtml(col.note)}</p>
                <div class="color-card-thumbs">
                  ${col.cardIds
                    .map((cid) => {
                      const c = getCard(cid);
                      return `<button class="mini-arc-chip" data-open-card="${c.id}" type="button">${escapeHtml(c.numeral)} ${escapeHtml(c.czechName)}</button>`;
                    })
                    .join("")}
                </div>
              </article>
            `;
          }).join("")}
        </div>
      `;

      root.querySelectorAll("[data-open-card]").forEach((btn) => {
        btn.addEventListener("click", () => openCardDetail(Number(btn.dataset.openCard)));
      });

      if (state.selectedColorId) {
        const el = document.getElementById(`color-card-${state.selectedColorId}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (state.opticalTab === "rules") {
      const ds = ORIENTATION_RULES.doubleSquare;
      root.innerHTML = `
        <section class="double-square-panel">
          <h2>${escapeHtml(ds.title)}</h2>
          <p style="margin:0; font-size:14px; color:var(--ink-muted);">${escapeHtml(ds.intro)}</p>

          <div class="ds-axes-top">
            <span>← Vlevo: Vnímavé · Ženské · Sudé · Minulost</span>
            <span>↑ Nebe / ↓ Země</span>
            <span>Vpravo: Aktivní · Mužské · Liché · Budoucnost →</span>
          </div>

          <div class="ds-grid-wrap">
            ${ds.quadrants
              .map(
                (q, idx) => `
              <div class="ds-quadrant ${idx < 2 ? "sky" : "earth"}">
                <div class="ds-quad-pos">${escapeHtml(q.pos)}</div>
                <div class="ds-quad-axis">${escapeHtml(q.axis)}</div>
                <div class="ds-quad-sym">${escapeHtml(q.symbol)}</div>
                <p class="ds-quad-desc">${escapeHtml(q.meaning)}</p>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="ds-center-banner">
            <span><strong>◉ ${escapeHtml(ds.centerNote)}</strong></span>
            <button class="btn btn-gold" data-open-card="21" type="button" style="padding:5px 12px; font-size:12.5px;">Prohlédnout kartu XXI Svět →</button>
          </div>
        </section>

        <div class="rules-grid">
          ${ORIENTATION_RULES.axes
            .map(
              (a) => `
            <article class="rule-card">
              <div class="rule-icon">${escapeHtml(a.icon)}</div>
              <h3>${escapeHtml(a.title)}</h3>
              <ul class="symbol-list">
                ${a.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
              </ul>
            </article>
          `
            )
            .join("")}
        </div>

        <div class="info-panel" style="margin-bottom:20px;">
          <h2>Čtyři centra člověka (Mandala karty XXI Svět)</h2>
          <p style="margin-bottom:16px;">
            V Jodorowského pojetí tvoří celý Tarot jednu bytost se čtyřmi centry. Každé centrum má svůj živel,
            svou barvu i svou bytost v rozích karty Svět:
          </p>
          <div class="centers-grid">
            ${ORIENTATION_RULES.centers
              .map(
                (ct) => `
              <div class="center-card">
                <div class="color-realm">${escapeHtml(ct.suit)}</div>
                <h4>${escapeHtml(ct.center)}</h4>
                <div style="font-size:12px; font-weight:700; color:var(--lapis); margin-bottom:6px;">Barva: ${escapeHtml(ct.color)}</div>
                <p style="margin:0; font-size:13.5px; color:var(--ink-muted);">${escapeHtml(ct.desc)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;

      root.querySelectorAll("[data-open-card]").forEach((btn) => {
        btn.addEventListener("click", () => openCardDetail(Number(btn.dataset.openCard)));
      });
      return;
    }

    if (state.opticalTab === "compositions") {
      root.innerHTML = `
        <div class="info-panel" style="margin-bottom:20px;">
          <h2>Kompozice výkladů podle Jodorowského &amp; Costy</h2>
          <p>
            V <em>Cestě Tarotu</em> není výklad jen seznamem jednotlivých karet — karty spolu tvoří <strong>kompozici</strong>
            jako obrazy na plátně nebo postavy na jevišti. Vyber si tvar výkladu podle toho, jak hlubokou otázku řešíš,
            a vyzkoušej si ho přímo ve <strong>Výkladu 3 karet</strong>.
          </p>
        </div>

        <div class="compositions-grid">
          ${ORIENTATION_RULES.compositions
            .map(
              (comp) => `
            <article class="comp-card">
              <div class="mode-tag">${escapeHtml(comp.badge)}</div>
              <h3>${escapeHtml(comp.title)}</h3>
              <div class="comp-diagram">
                ${comp.diagram
                  .map((part) =>
                    part.length <= 2
                      ? `<span>${escapeHtml(part)}</span>`
                      : `<span class="comp-diagram-chip">${escapeHtml(part)}</span>`
                  )
                  .join("")}
              </div>
              <p style="margin:0; font-size:14px; color:var(--ink);">${escapeHtml(comp.howItWorks)}</p>
              <p class="comp-when"><strong>Kdy použít:</strong> ${escapeHtml(comp.whenToUse)}</p>
              ${
                comp.tryMode
                  ? `<div style="margin-top:auto; padding-top:4px;">
                      <button class="btn btn-primary" data-try-comp="${escapeHtml(comp.tryMode)}" type="button" style="width:100%; justify-content:center;">
                        Vyzkoušet tuto kompozici ve Výkladu →
                      </button>
                    </div>`
                  : ""
              }
            </article>
          `
            )
            .join("")}
        </div>
      `;

      root.querySelectorAll("[data-try-comp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.spreadMode = btn.dataset.tryComp;
          state.drawTab = "spread";
          switchView("draw", { clearStack: true });
        });
      });
      return;
    }

    // Fallback: ensure colors tab is shown if opticalTab is unrecognized
    state.opticalTab = "colors";
    updateOpticalTabUI();
    renderOptical();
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

  function buildOpticalLangQuestion(item) {
    const shuffledOpts = shuffle(item.options);
    const correctOpt = shuffledOpts.find((o) => o.correct);
    return {
      type: "optical_lang",
      isTextMode: true,
      badge: item.badge,
      prompt: item.prompt,
      isQuote: false,
      correctId: correctOpt.id,
      options: shuffledOpts,
      explanation: item.explanation
    };
  }

  function generateQuiz(mode) {
    let questions = [];
    if (mode === "voice") {
      questions = shuffle(ARCANA_DATA).slice(0, 6).map(buildVoiceQuestion);
    } else if (mode === "optical") {
      questions = shuffle(OPTICAL_QUESTIONS).slice(0, 7).map(buildOpticalQuestion);
    } else if (mode === "optical_lang") {
      questions = shuffle(OPTICAL_READING_QUIZ).slice(0, 8).map(buildOpticalLangQuestion);
    } else if (mode === "mirror") {
      questions = shuffle(DUETS_DATA).slice(0, 6).map(buildMirrorQuestion);
    } else if (mode === "scenario") {
      questions = shuffle(ARCANA_DATA).slice(0, 6).map(buildScenarioQuestion);
    } else {
      // Mixed Master Quiz: 10 varied questions across all 5 disciplines
      const voices = shuffle(ARCANA_DATA).slice(0, 2).map(buildVoiceQuestion);
      const opticals = shuffle(OPTICAL_QUESTIONS).slice(0, 2).map(buildOpticalQuestion);
      const optLang = shuffle(OPTICAL_READING_QUIZ).slice(0, 2).map(buildOpticalLangQuestion);
      const mirrors = shuffle(DUETS_DATA).slice(0, 2).map(buildMirrorQuestion);
      const scenarios = shuffle(ARCANA_DATA).slice(3, 5).map(buildScenarioQuestion);
      questions = shuffle([...voices, ...opticals, ...optLang, ...mirrors, ...scenarios]);
    }

    state.quiz = {
      mode,
      questions,
      index: 0,
      score: 0,
      streak: 0,
      earnedXp: 0,
      answered: false,
      finished: false,
      missedIds: []
    };

    document.getElementById("quiz-menu").style.display = "none";
    document.getElementById("quiz-active-container").style.display = "block";
    updateQuizTabBadge();
    renderQuizQuestion();
  }

  function showQuizMenu() {
    state.quiz = null;
    document.getElementById("quiz-menu").style.display = "block";
    document.getElementById("quiz-active-container").style.display = "none";
    updateQuizTabBadge();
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

    const optionsMarkup = q.isTextMode
      ? `
        <div class="quiz-text-options">
          ${q.options
            .map(
              (opt) => `
            <button class="quiz-text-opt" data-opt-id="${escapeHtml(opt.id)}" type="button">
              ${escapeHtml(opt.label)}
            </button>
          `
            )
            .join("")}
        </div>
      `
      : `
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
      `;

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

        ${optionsMarkup}

        <div class="quiz-feedback" id="quiz-feedback"></div>
      </div>
    `;

    document.getElementById("btn-quiz-exit").addEventListener("click", showQuizMenu);

    if (q.isTextMode) {
      container.querySelectorAll(".quiz-text-opt").forEach((btn) => {
        btn.addEventListener("click", () => handleQuizAnswer(btn.dataset.optId));
      });
    } else {
      container.querySelectorAll(".quiz-opt-card").forEach((btn) => {
        btn.addEventListener("click", () => handleQuizAnswer(Number(btn.dataset.optId)));
      });
    }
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
      if (!q.isTextMode && !qState.missedIds.includes(q.correctId)) {
        qState.missedIds.push(q.correctId);
      }
    }

    saveProgress();
    updateProgressUI();
    const liveStreak = document.getElementById("quiz-live-streak");
    if (liveStreak) liveStreak.textContent = `${qState.streak} 🔥`;

    const sel = q.isTextMode ? ".quiz-text-opt" : ".quiz-opt-card";
    document.querySelectorAll(sel).forEach((btn) => {
      btn.disabled = true;
      const id = q.isTextMode ? btn.dataset.optId : Number(btn.dataset.optId);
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
      <div class="quiz-feedback-head">${isCorrect ? "✓ Správně! Výborný vhled." : "✕ Tentokrát to nebylo ono."}</div>
      <p class="quiz-feedback-body">${escapeHtml(q.explanation)}</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-primary" id="btn-quiz-next" type="button">
          ${isLast ? "Zobrazit vyhodnocení →" : "Další otázka →"}
        </button>
        ${
          q.isTextMode
            ? `<button class="btn" id="btn-quiz-open-optical" type="button">Otevřít Optický jazyk</button>`
            : `<button class="btn" id="btn-quiz-study-card" type="button">Prohlédnout kartu v průvodci</button>`
        }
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

    const studyBtn = document.getElementById("btn-quiz-study-card");
    if (studyBtn) {
      studyBtn.addEventListener("click", () => openCardDetail(q.correctId));
    }
    const optBtn = document.getElementById("btn-quiz-open-optical");
    if (optBtn) {
      optBtn.addEventListener("click", () => {
        pushNavSnapshot();
        state.opticalTab = "colors";
        switchView("optical");
      });
    }
  }

  function renderQuizSummary() {
    const qState = state.quiz;
    if (qState) qState.finished = true;
    updateQuizTabBadge();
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

  // ---------- 5. Readings (3-Card Spread + Daily Card) ----------
  function updateDrawTabUI() {
    document.querySelectorAll("[data-draw-tab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.drawTab === state.drawTab);
    });
    const spreadPanel = document.getElementById("draw-panel-spread");
    const dailyPanel = document.getElementById("draw-panel-daily");
    if (spreadPanel) spreadPanel.hidden = state.drawTab !== "spread";
    if (dailyPanel) dailyPanel.hidden = state.drawTab !== "daily";
  }

  function renderDrawView() {
    updateDrawTabUI();
    if (state.drawTab === "spread") {
      renderSpread();
    }
  }

  function findDuetsInSpread(ids) {
    const found = [];
    const pairs = [
      [ids[0], ids[1], "1. a 2. karta"],
      [ids[1], ids[2], "2. a 3. karta"],
      [ids[0], ids[2], "1. a 3. karta (rámec výkladu)"]
    ];
    pairs.forEach(([a, b, where]) => {
      if (a === b) return;
      const duet = DUETS_DATA.find((d) => (d.a === a && d.b === b) || (d.a === b && d.b === a));
      if (duet && !found.some((f) => f.duet === duet)) {
        found.push({ duet, where });
      }
    });
    return found;
  }

  function analyzeSpreadCombination(c0, c1, c2, p12, p23, mode) {
    const cards = [c0, c1, c2];
    const ids = [c0.id, c1.id, c2.id];
    const hasDuplicate = new Set(ids).size < 3;

    // 1. Role labels by spread mode
    const roles =
      mode === "advice"
        ? [
            { short: "1 · Situace / Jádro", lead: "Výchozí situace" },
            { short: "2 · Výzva / Klíčová rada", lead: "Hlavní výzva a rada" },
            { short: "3 · Výsledek / Kam to vede", lead: "Možné vyústění" }
          ]
        : mode === "drama"
        ? [
            { short: "1 · Protagonista (Hrdina)", lead: "Protagonista (ty / aktér)" },
            { short: "2 · Prostředník (Klíč / Most)", lead: "Prostředník a řešení" },
            { short: "3 · Antagonista (Výzva)", lead: "Antagonista / Protisíla" }
          ]
        : [
            { short: "1 · Minulost / Kořeny (vlevo)", lead: "Kořeny a minulost" },
            { short: "2 · Přítomnost / Střed", lead: "Přítomný okamžik" },
            { short: "3 · Budoucnost / Směr (vpravo)", lead: "Budoucí směr" }
          ];

    // 2. Numerological arc & progression (Jodorowsky's progressive numbering + A+B / B+C / Quintessence)
    const [n0, n1, n2] = ids;
    const reduceArcanum = (num) => {
      let x = num;
      while (x > 21) {
        x = String(x)
          .split("")
          .reduce((acc, d) => acc + Number(d), 0);
      }
      return x;
    };
    const leftSumCard = getCard(reduceArcanum(n0 + n1));
    const rightSumCard = getCard(reduceArcanum(n1 + n2));
    const quintCard = getCard(reduceArcanum(n0 + n1 + n2));
    const numerologySums = {
      leftRaw: n0 + n1,
      leftCard: leftSumCard,
      rightRaw: n1 + n2,
      rightCard: rightSumCard,
      totalRaw: n0 + n1 + n2,
      quintCard
    };

    let numArcTitle = "";
    let numArcText = "";
    if (n0 < n1 && n1 < n2) {
      numArcTitle = `Vzestupný oblouk (${c0.numeral} → ${c1.numeral} → ${c2.numeral})`;
      numArcText =
        "Čísla karet plynule rostou zleva doprava. V Jodorowského čtení to značí přirozený vývoj, zrání a pohyb vpřed — situace má jasnou dynamiku růstu a nese tě k vyšší úrovni vědomí.";
    } else if (n0 > n1 && n1 > n2) {
      numArcTitle = `Sestupný oblouk (${c0.numeral} → ${c1.numeral} → ${c2.numeral})`;
      numArcText =
        "Čísla klesají směrem doprava. Nejde o neúspěch, ale o pozvání vrátit se k pevnějším základům, zjednodušit věci a dořešit dřívější vývojovou lekci dříve, než vykročíš dál.";
    } else if (n1 > n0 && n1 > n2) {
      numArcTitle = `Vrchol uprostřed (${c0.numeral} ↗ ${c1.numeral} ↘ ${c2.numeral})`;
      numArcText =
        `Nejvyšší číslo leží na středové kartě ${c1.czechName}. Přítomnost nebo klíčový moment představuje bod kulminace a nejintenzivnější proměny, po které následuje zklidnění a ukotvení v kartě ${c2.czechName}.`;
    } else if (n1 < n0 && n1 < n2) {
      numArcTitle = `Zastavení u kořene a nový vzlet (${c0.numeral} ↘ ${c1.numeral} ↗ ${c2.numeral})`;
      numArcText =
        `Středová karta ${c1.czechName} tě nejprve vrací k podstatnému základu či vnitřní očistě, aby se mohla naplno rozvinout vyšší energie karty ${c2.czechName}.`;
    } else {
      numArcTitle = `Zrcadlení čísel (${c0.numeral} · ${c1.numeral} · ${c2.numeral})`;
      numArcText = hasDuplicate
        ? "Ve výkladu se opakuje stejná arkána — pro reálný výklad z jednoho balíčku vyber 3 různé karty, aby kombinace ukázala skutečný dialog."
        : "Čísla se v této trojici vyvažují a ukazují, že děj neprobíhá lineárně, ale ve spirále návratů a skoků.";
    }

    // Special notes for Fool (0), World (21), and First vs Second decimal series
    const specialNotes = [];
    if (ids.includes(0)) {
      const posFool = ids.indexOf(0);
      if (posFool === 0) specialNotes.push("Blázen (bez čísla) na začátku vnáší čistý, nespoutaný impuls a odvahu vykročit do neznáma.");
      else if (posFool === 1) specialNotes.push("Blázen uprostřed funguje jako silný zdroj energie — roztáčí celou situaci a uvolňuje zablokované místo.");
      else specialNotes.push("Blázen na konci otevírá situaci do naprosté svobody — nic není uzavřeno, čeká tě úplně nová etapa.");
    }
    if (ids.includes(21)) {
      const posWorld = ids.indexOf(21);
      if (posWorld === 2) specialNotes.push("Svět (XXI) na závěru je silným znamením celistvosti, naplnění a úspěšného završení cyklu.");
      else specialNotes.push("Přítomnost Světa (XXI) připomíná, že se dotýkáš dokončeného celku a hledáš, jak ho uvést do pohybu dál.");
    }

    const firstCount = cards.filter((c) => c.series === "first").length;
    const secondCount = cards.filter((c) => c.series === "second").length;
    let seriesNote = "Vyvážený dialog mezi 1. řadou (I–X, hmotný a vědomý svět) a 2. řadou (XI–XX, hlubinná proměna a duchovní cesta).";
    if (firstCount === 3) {
      seriesNote = "Všechny 3 karty patří do 1. desítkové řady (I–X): výklad je silně uzemněný v praktickém životě, vztazích, rozhodnutích a konkrétních činech.";
    } else if (secondCount === 3) {
      seriesNote = "Všechny 3 karty patří do 2. desítkové řady (XI–XX): jde o hluboký vnitřní, psychologický a duchovní proces proměny přesahující běžnou každodennost.";
    } else if (firstCount === 2) {
      seriesNote = "Převládá 1. desítková řada (I–X): těžiště je v konkrétních činech a hmotné realitě, s jedním hlubším podtónem.";
    } else if (secondCount === 2) {
      seriesNote = "Převládá 2. desítková řada (XI–XX): výklad se dotýká hlubokého nevědomí, transformace a duchovního zrání.";
    }

    // 3. Four Human Centers analysis
    const centerCounts = {};
    cards.forEach((c) => {
      const ct = CARD_OPTICAL[c.id].center;
      centerCounts[ct] = (centerCounts[ct] || 0) + 1;
    });
    const centerEntries = Object.entries(centerCounts).sort((a, b) => b[1] - a[1]);
    let centerSummary = "";
    if (centerEntries[0][1] >= 2) {
      centerSummary = `Ve výkladu výrazně dominuje centrum „${centerEntries[0][0]}“ (${centerEntries[0][1]} ze 3 karet). Právě tady leží hlavní téma i energie celé kombinace.`;
    } else {
      centerSummary = `Každá karta zapojuje jiné lidské centrum (${centerEntries.map(([k]) => k).join(" · ")}). Výklad tak působí celistvě na více rovinách najednou.`;
    }

    // 4. Narrative synthesis linking all 3 cards + optical flow
    const kw0 = c0.keywords.slice(0, 2).join(" a ").toLowerCase();
    const kw1 = c1.keywords.slice(0, 2).join(" a ").toLowerCase();
    const kw2 = c2.keywords.slice(0, 2).join(" a ").toLowerCase();

    const storyLead =
      mode === "advice"
        ? `Výchozí situace stojí na energii karty ${c0.czechName} (${c0.subtitle.toLowerCase()} — ${kw0}). Klíčovou výzvou a radou je zde ${c1.czechName} (${c1.subtitle.toLowerCase()} — ${kw1}), což otevírá cestu k výsledku v podobě karty ${c2.czechName} (${c2.subtitle.toLowerCase()} — ${kw2}).`
        : mode === "drama"
        ? `Jako hlavní aktér (protagonista) vstupuješ do děje s energií karty ${c0.czechName} (${c0.subtitle.toLowerCase()} — ${kw0}). Proti tobě stojí výzva či protisíla v podobě karty ${c2.czechName} (${c2.subtitle.toLowerCase()} — ${kw2}) a klíčovým prostředníkem, který oba póly spojuje a řeší, je ${c1.czechName} (${c1.subtitle.toLowerCase()} — ${kw1}).`
        : `Příběh vychází z kořenů karty ${c0.czechName} (${c0.subtitle.toLowerCase()} — ${kw0}), v přítomnosti se láme a zhmotňuje skrze kartu ${c1.czechName} (${c1.subtitle.toLowerCase()} — ${kw1}) a směřuje k naplnění v kartě ${c2.czechName} (${c2.subtitle.toLowerCase()} — ${kw2}).`;

    const opticalBridge = `Vizuální dynamika trojice spojuje ${p12.short.toLowerCase()} (${p12.symbol}) mezi 1. a 2. kartou s motivem „${p23.short.toLowerCase()}“ (${p23.symbol}) mezi 2. a 3. kartou.`;

    // 5. Duets detected
    const duetsFound = findDuetsInSpread(ids);

    // 6. Study questions for the user to practice reading combinations
    const studyQuestions = [
      `Co si z kořene karty ${c0.czechName} („${c0.keywords[0]}“) bereš s sebou do přítomné lekce karty ${c1.czechName}?`,
      `Jak se mění tón výkladu při pohledu na přechod ${c1.czechName} → ${c2.czechName} (${p23.symbol} ${p23.short.toLowerCase()}) — podporují se jejich pohledy, nebo mezi nimi vzniká tvůrčí napětí?`,
      `Který z těchto tří hlasů — ${c0.czechName}, ${c1.czechName}, nebo ${c2.czechName} — v tobě dnes vyvolává nejsilnější emoci (přitažlivost nebo odpor)?`
    ];

    return {
      roles,
      numArcTitle,
      numArcText,
      numerologySums,
      specialNotes,
      seriesNote,
      centerSummary,
      centerEntries,
      storyLead,
      opticalBridge,
      duetsFound,
      studyQuestions
    };
  }

  function renderSpread() {
    const root = document.getElementById("spread-root");
    if (!root) return;

    const [id0, id1, id2] = state.spreadIds;
    const c0 = getCard(id0);
    const c1 = getCard(id1);
    const c2 = getCard(id2);
    const p12 = describePairOptical(id0, id1);
    const p23 = describePairOptical(id1, id2);
    const syn = analyzeSpreadCombination(c0, c1, c2, p12, p23, state.spreadMode);

    // Dominant colors across the 3 drawn cards
    const colorCounts = {};
    [id0, id1, id2].forEach((id) => {
      CARD_OPTICAL[id].colors.forEach((cid) => {
        colorCounts[cid] = (colorCounts[cid] || 0) + 1;
      });
    });
    const topColors = Object.entries(colorCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([cid, count]) => ({ col: getColor(cid), count }));

    const optionsHtml = (selectedId) =>
      ARCANA_DATA.map(
        (c) => `<option value="${c.id}" ${c.id === selectedId ? "selected" : ""}>${escapeHtml(c.numeral)} ${escapeHtml(c.czechName)}</option>`
      ).join("");

    const slotHtml = (posLabel, card, slotIdx) => {
      const opt = CARD_OPTICAL[card.id];
      const isPicking = state.pickerOpen && state.pickerSlot === slotIdx;
      return `
        <div class="spread-slot ${isPicking ? "active-pick" : ""}">
          <div class="spread-pos-label">${posLabel}</div>
          <img src="${card.image}" alt="${escapeHtml(card.czechName)}" data-open-card="${card.id}" title="Klikni pro detail karty" />
          <span class="gaze-pill">
            <span class="gaze-arrow">${escapeHtml(opt.gazeArrow)}</span>
            <span>${escapeHtml(opt.gazeLabel.split(" (")[0])}</span>
          </span>
          <select class="spread-select" data-slot="${slotIdx}" aria-label="${posLabel}">
            ${optionsHtml(card.id)}
          </select>
          <button class="btn spread-slot-pick-btn" data-pick-slot="${slotIdx}" type="button">
            ${isPicking ? "✓ Vybírám tuto pozici" : "Vybrat z karet"}
          </button>
        </div>
      `;
    };

    const pickerHtml = state.pickerOpen
      ? `
      <div class="real-picker-panel" id="real-picker-panel">
        <div class="real-picker-head">
          <div>
            <h3>Naklikej karty z reálného výkladu</h3>
            <p style="margin:2px 0 0; font-size:13px; color:var(--ink-muted);">
              Klikni postupně na karty, které jsi vytáhl ze svého balíčku — pozice se automaticky posune (1 → 2 → 3).
            </p>
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <div class="real-picker-steps">
              ${[0, 1, 2]
                .map(
                  (idx) => `
                <button class="picker-slot-pill ${state.pickerSlot === idx ? "active" : ""}" data-picker-target="${idx}" type="button">
                  ${idx + 1}. karta: ${escapeHtml(getCard(state.spreadIds[idx]).czechName)}
                </button>
              `
                )
                .join("")}
            </div>
            <button class="btn btn-primary" id="btn-picker-done" type="button" style="padding:6px 14px; font-size:12.5px;">Hotovo ✓</button>
          </div>
        </div>
        <div class="real-picker-grid">
          ${ARCANA_DATA.map((c) => {
            const posMatches = [];
            state.spreadIds.forEach((sid, sIdx) => {
              if (sid === c.id) posMatches.push(sIdx + 1);
            });
            const inSpread = posMatches.length > 0;
            const isCurrent = state.spreadIds[state.pickerSlot] === c.id;
            return `
              <button class="picker-card-btn ${inSpread ? "in-spread" : ""} ${isCurrent ? "is-current-slot" : ""}" data-pick-card-id="${c.id}" type="button">
                ${inSpread ? `<span class="picker-pos-badge">${posMatches.join(",")}</span>` : ""}
                <img src="${c.image}" alt="${escapeHtml(c.czechName)}" loading="lazy" />
                <span class="picker-card-num">${escapeHtml(c.numeral)}</span>
                <span class="picker-card-name">${escapeHtml(c.czechName)}</span>
              </button>
            `;
          }).join("")}
        </div>
      </div>
      `
      : "";

    const duetsHtml = syn.duetsFound
      .map(
        ({ duet, where }) => `
      <div class="duet-alert-box">
        <div class="mode-tag" style="margin-bottom:4px;">✦ Zrcadlo desítkových řad ve výkladu (${escapeHtml(where)})</div>
        <h3>${escapeHtml(duet.title)} — ${escapeHtml(duet.subtitle)}</h3>
        <p>${escapeHtml(duet.description)}</p>
      </div>
    `
      )
      .join("");

    root.innerHTML = `
      <div class="spread-toolbar">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-primary" id="btn-spread-random" type="button">✦ Vytáhnout náhodné 3 karty</button>
          <button class="btn ${state.pickerOpen ? "btn-gold" : ""}" id="btn-toggle-picker" type="button">
            ${state.pickerOpen ? "Skrýt výběr karet" : "🃏 Naklikat vlastní karty z reality"}
          </button>
          <button class="btn" id="btn-spread-demo-fw" type="button">Ukázka: Blázen → Svět</button>
          <button class="btn" id="btn-spread-demo-wf" type="button">Prohodit: Svět → Blázen</button>
        </div>

        <div class="segmented" role="tablist" aria-label="Význam 3 pozic">
          <button class="seg-btn ${state.spreadMode === "timeline" ? "active" : ""}" data-spread-mode="timeline" type="button">Minulost · Přítomnost · Budoucnost</button>
          <button class="seg-btn ${state.spreadMode === "advice" ? "active" : ""}" data-spread-mode="advice" type="button">Situace · Rada · Výsledek</button>
          <button class="seg-btn ${state.spreadMode === "drama" ? "active" : ""}" data-spread-mode="drama" type="button">Protagonista · Prostředník · Výzva</button>
        </div>
      </div>

      ${pickerHtml}

      <div class="spread-stage">
        ${slotHtml(syn.roles[0].short, c0, 0)}
        <div class="spread-connector">
          <span>${p12.symbol}</span>
          <small>${escapeHtml(p12.short)}</small>
        </div>
        ${slotHtml(syn.roles[1].short, c1, 1)}
        <div class="spread-connector">
          <span>${p23.symbol}</span>
          <small>${escapeHtml(p23.short)}</small>
        </div>
        ${slotHtml(syn.roles[2].short, c2, 2)}
      </div>

      <!-- CELKOVÝ VÝKLAD TROJICE (SYNTÉZA & UČENÍ KOMBINACÍ) -->
      <section class="synthesis-hero">
        <h2>Celkový výklad trojice (Syntéza kombinace)</h2>
        <p class="synthesis-lead">${escapeHtml(syn.storyLead)}</p>
        <p style="margin:0; font-size:14px; color:var(--ink-muted);">${escapeHtml(syn.opticalBridge)}</p>
      </section>

      ${duetsHtml}

      <div class="synthesis-cards-row">
        ${[c0, c1, c2]
          .map((card, idx) => {
            const sh = CARD_SHADOWS[card.id];
            return `
          <article class="synthesis-pos-card">
            <div class="synthesis-pos-head">
              <div>
                <div class="synthesis-pos-role">${escapeHtml(syn.roles[idx].lead)}</div>
                <h3 class="synthesis-pos-title">${card.numeral !== "—" ? `${escapeHtml(card.numeral)} · ` : ""}${escapeHtml(card.czechName)}</h3>
                <div class="synthesis-pos-sub">${escapeHtml(card.subtitle)}</div>
              </div>
              <button class="mini-arc-chip" data-open-card="${card.id}" type="button">Detail →</button>
            </div>
            <div class="keywords-wrap" style="gap:5px;">
              ${card.keywords.slice(0, 3).map((kw) => `<span class="kw-chip" style="font-size:11.5px; padding:2px 8px;">${escapeHtml(kw)}</span>`).join("")}
            </div>
            <p class="synthesis-pos-text">${escapeHtml(card.inReading)}</p>
            ${
              sh
                ? `
            <div class="pos-shadow-note">
              <strong>☾ Ve stínu (${escapeHtml(sh.keywords.slice(0, 3).join(" · "))}):</strong> ${escapeHtml(sh.warning)}
            </div>
            `
                : ""
            }
          </article>
        `;
          })
          .join("")}
      </div>

      <section class="spread-shadow-panel">
        <h2>☾ Stinná rovina a pasti této kombinace</h2>
        <p style="margin:0 0 10px;">
          Každá arkána nese světlo i stín (přebytek, nedostatek nebo past ega). Pokud se situace zadrhává nebo cítíš napětí, zkontroluj tyto tři stinné roviny:
        </p>
        <ul class="symbol-list">
          ${[c0, c1, c2]
            .map((card, idx) => {
              const sh = CARD_SHADOWS[card.id];
              return `<li><strong>${idx + 1}. ${escapeHtml(card.czechName)} (${escapeHtml(syn.roles[idx].lead)}):</strong> ${escapeHtml(sh ? sh.summary : "")}</li>`;
            })
            .join("")}
          ${
            topColors[0]
              ? `<li><strong>Stín dominantní barvy (${escapeHtml(topColors[0].col.name)}):</strong> ${escapeHtml(topColors[0].col.negative)}</li>`
              : ""
          }
        </ul>
      </section>

      <div class="combo-insights-grid">
        <section class="info-panel">
          <h2>Co říká kombinace čísel a řad</h2>
          <ul class="symbol-list">
            <li><strong>${escapeHtml(syn.numArcTitle)}:</strong> ${escapeHtml(syn.numArcText)}</li>
            <li><strong>Rovnováha desítkových řad:</strong> ${escapeHtml(syn.seriesNote)}</li>
            <li>
              <strong>Numerologie trojice (Jodorowsky):</strong>
              Vnímavý vliv (A+B = ${syn.numerologySums.leftRaw}) →
              <button class="mini-arc-chip" data-open-card="${syn.numerologySums.leftCard.id}" type="button">${escapeHtml(syn.numerologySums.leftCard.numeral)} ${escapeHtml(syn.numerologySums.leftCard.czechName)}</button>,
              aktivní vliv (B+C = ${syn.numerologySums.rightRaw}) →
              <button class="mini-arc-chip" data-open-card="${syn.numerologySums.rightCard.id}" type="button">${escapeHtml(syn.numerologySums.rightCard.numeral)} ${escapeHtml(syn.numerologySums.rightCard.czechName)}</button>,
              <strong>Kvintesence výkladu</strong> (A+B+C = ${syn.numerologySums.totalRaw}) →
              <button class="mini-arc-chip" data-open-card="${syn.numerologySums.quintCard.id}" type="button">${escapeHtml(syn.numerologySums.quintCard.numeral)} ${escapeHtml(syn.numerologySums.quintCard.czechName)}</button>.
            </li>
            ${syn.specialNotes.map((n) => `<li><strong>Klíčová arkána:</strong> ${escapeHtml(n)}</li>`).join("")}
          </ul>
        </section>

        <section class="info-panel">
          <h2>Čtyři centra člověka v této kombinaci</h2>
          <p style="margin-bottom:10px;">${escapeHtml(syn.centerSummary)}</p>
          <ul class="symbol-list">
            ${[c0, c1, c2]
              .map(
                (card, idx) =>
                  `<li><strong>${idx + 1}. ${escapeHtml(card.czechName)}:</strong> ${escapeHtml(CARD_OPTICAL[card.id].center)}</li>`
              )
              .join("")}
          </ul>
        </section>
      </div>

      <!-- VIZUÁLNÍ (OPTICKÝ) VÝKLAD -->
      <div class="optical-analysis-grid">
        <section class="info-panel">
          <h2>Vizuální výklad: Optický dialog pohledů</h2>
          <ul class="symbol-list">
            <li><strong>Mezi 1. a 2. kartou (${escapeHtml(p12.symbol)}):</strong> ${escapeHtml(p12.text)}</li>
            <li><strong>Mezi 2. a 3. kartou (${escapeHtml(p23.symbol)}):</strong> ${escapeHtml(p23.text)}</li>
          </ul>
        </section>

        <section class="info-panel">
          <h2>Vizuální výklad: Barevná dominance (světlo i stín)</h2>
          <p style="margin-bottom:12px; font-size:13.5px; color:var(--ink-muted);">
            Kliknutím na barvu otevřeš její plný popis v Optickém jazyce a můžeš se jedním klikem vrátit zpět:
          </p>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${topColors
              .map(
                ({ col, count }) => `
              <div style="display:flex; gap:10px; align-items:flex-start;">
                <button class="color-dot-btn" data-jump-color="${col.id}" type="button" style="flex-shrink:0;">
                  <span class="color-swatch-dot" style="background:${col.hex}; border:1px solid ${col.border};"></span>
                  <span>${escapeHtml(col.name)} (${count}×)</span>
                </button>
                <div style="font-size:13px; color:var(--ink); padding-top:2px;">
                  <div><strong style="color:var(--sage);">☀</strong> ${escapeHtml(col.positive)}</div>
                  <div style="color:var(--ink-muted);"><strong style="color:var(--vermilion);">☾</strong> ${escapeHtml(col.negative)}</div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </section>
      </div>

      <section class="poetic-panel" style="margin-top:16px;">
        <h2>Poetický krok pro tento výklad (podle středové karty ${escapeHtml(c1.czechName)})</h2>
        <p>${escapeHtml(CARD_OPTICAL[c1.id].poeticAct)}</p>
      </section>

      <section class="study-prompts-box">
        <h3>Otázky pro trénink vlastního výkladu</h3>
        <ul class="symbol-list">
          ${syn.studyQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join("")}
        </ul>
      </section>
    `;

    // Bindings
    document.getElementById("btn-spread-random").addEventListener("click", () => {
      state.spreadIds = shuffle(ARCANA_DATA.map((c) => c.id)).slice(0, 3);
      renderSpread();
    });
    document.getElementById("btn-toggle-picker").addEventListener("click", () => {
      state.pickerOpen = !state.pickerOpen;
      if (state.pickerOpen) state.pickerSlot = 0;
      renderSpread();
    });
    document.getElementById("btn-spread-demo-fw").addEventListener("click", () => {
      state.spreadIds = [0, 8, 21];
      renderSpread();
    });
    document.getElementById("btn-spread-demo-wf").addEventListener("click", () => {
      state.spreadIds = [21, 13, 0];
      renderSpread();
    });

    root.querySelectorAll("[data-spread-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.spreadMode = btn.dataset.spreadMode;
        renderSpread();
      });
    });

    root.querySelectorAll(".spread-select").forEach((sel) => {
      sel.addEventListener("change", (e) => {
        const idx = Number(e.target.dataset.slot);
        state.spreadIds[idx] = Number(e.target.value);
        renderSpread();
      });
    });

    root.querySelectorAll("[data-pick-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pickerSlot = Number(btn.dataset.pickSlot);
        state.pickerOpen = true;
        renderSpread();
        const panel = document.getElementById("real-picker-panel");
        if (panel) panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    root.querySelectorAll("[data-picker-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pickerSlot = Number(btn.dataset.pickerTarget);
        renderSpread();
      });
    });

    const pickerDoneBtn = document.getElementById("btn-picker-done");
    if (pickerDoneBtn) {
      pickerDoneBtn.addEventListener("click", () => {
        state.pickerOpen = false;
        renderSpread();
      });
    }

    root.querySelectorAll("[data-pick-card-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosenId = Number(btn.dataset.pickCardId);
        state.spreadIds[state.pickerSlot] = chosenId;
        if (state.pickerSlot < 2) {
          state.pickerSlot += 1;
        }
        renderSpread();
      });
    });

    root.querySelectorAll("[data-open-card]").forEach((el) => {
      el.addEventListener("click", () => openCardDetail(Number(el.dataset.openCard)));
    });

    root.querySelectorAll("[data-jump-color]").forEach((btn) => {
      btn.addEventListener("click", () => {
        pushNavSnapshot();
        state.opticalTab = "colors";
        state.selectedColorId = btn.dataset.jumpColor;
        updateOpticalTabUI();
        switchView("optical");
      });
    });
  }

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

      const opt = CARD_OPTICAL[card.id];
      const sh = CARD_SHADOWS[card.id];
      resultEl.innerHTML = `
        <div class="voice-panel" style="margin-bottom:14px;">
          <h2>${card.numeral !== "—" ? `${escapeHtml(card.numeral)} · ` : ""}${escapeHtml(card.czechName)} — ${escapeHtml(card.subtitle)}</h2>
          <blockquote class="voice-quote">${escapeHtml(card.voice)}</blockquote>
        </div>
        <div class="poetic-panel" style="margin-bottom:14px;">
          <h2>Dnešní poetický krok</h2>
          <p>${escapeHtml(opt.poeticAct)}</p>
        </div>
        <div class="info-panel">
          <h2>Poselství, stinná stránka a optický podpis</h2>
          <div class="optical-meta-strip" style="margin-bottom:12px;">
            <span class="gaze-pill">
              <span class="gaze-arrow">${escapeHtml(opt.gazeArrow)}</span>
              <span>${escapeHtml(opt.gazeLabel)}</span>
            </span>
            <span class="tag-pill lapis">${escapeHtml(opt.center)}</span>
          </div>
          <div class="light-shadow-grid">
            <div class="polarity-box polarity-light">
              <h3>☀ Světlé poselství</h3>
              <p>${escapeHtml(card.inReading)}</p>
            </div>
            ${
              sh
                ? `
            <div class="polarity-box polarity-shadow">
              <h3>☾ Stinná stránka (na co si dát pozor)</h3>
              <div class="shadow-chips">
                ${sh.keywords.map((kw) => `<span class="shadow-chip">${escapeHtml(kw)}</span>`).join("")}
              </div>
              <p>${escapeHtml(sh.summary)}</p>
              <p class="shadow-warning-line"><strong>Dnešní výstraha:</strong> ${escapeHtml(sh.warning)}</p>
            </div>
            `
                : ""
            }
          </div>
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
    document.querySelectorAll("[data-layout]").forEach((b) => {
      b.classList.toggle("active", b.dataset.layout === state.layout);
    });
  }

  function init() {
    loadProgress();
    updateProgressUI();
    renderGuide();

    // Top nav
    document.getElementById("brand-home").addEventListener("click", () => switchView("guide", { clearStack: true }));
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view, { clearStack: true }));
    });

    // Continue journey button
    document.getElementById("btn-start-journey").addEventListener("click", () => {
      const nextUnstudied = ARCANA_DATA.find((c) => !state.studied.has(c.id)) || ARCANA_DATA[0];
      openCardDetail(nextUnstudied.id);
    });

    // Segmented layout switch (Guide)
    document.querySelectorAll("[data-layout]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.layout = btn.dataset.layout;
        updateSegmentUI();
        renderGuide();
      });
    });

    // Segmented sub-tabs (Optical Language)
    document.querySelectorAll("[data-optical-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.opticalTab = btn.dataset.opticalTab;
        state.selectedColorId = null;
        renderOptical();
      });
    });

    // Quick jump from Optical Language to 3-Card Reading
    const gotoSpreadBtn = document.getElementById("btn-optical-goto-spread");
    if (gotoSpreadBtn) {
      gotoSpreadBtn.addEventListener("click", () => {
        state.drawTab = "spread";
        switchView("draw", { clearStack: true });
      });
    }

    // Segmented sub-tabs (Výklad & Karta dne)
    document.querySelectorAll("[data-draw-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.drawTab = btn.dataset.drawTab;
        renderDrawView();
      });
    });

    // Search
    document.getElementById("search-input").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderGuide();
    });

    // Detail controls
    document.getElementById("btn-back-guide").addEventListener("click", goBack);
    const allCardsBtn = document.getElementById("btn-detail-all-cards");
    if (allCardsBtn) {
      allCardsBtn.addEventListener("click", () => switchView("guide", { clearStack: true }));
    }
    document.getElementById("btn-prev-card").addEventListener("click", () => {
      const prev = (state.currentCardId + ARCANA_DATA.length - 1) % ARCANA_DATA.length;
      openCardDetail(prev, { skipPush: true });
    });
    document.getElementById("btn-next-card").addEventListener("click", () => {
      const next = (state.currentCardId + 1) % ARCANA_DATA.length;
      openCardDetail(next, { skipPush: true });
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
      const zm = document.getElementById("card-zoom-modal");
      const lbEl = document.getElementById("detail-lightbox");
      if ((zm && !zm.hidden) || (lbEl && !lbEl.hidden)) return;
      if (state.view !== "detail") return;
      if (e.key === "ArrowLeft") {
        openCardDetail((state.currentCardId + ARCANA_DATA.length - 1) % ARCANA_DATA.length, { skipPush: true });
      } else if (e.key === "ArrowRight") {
        openCardDetail((state.currentCardId + 1) % ARCANA_DATA.length, { skipPush: true });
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

    // Detail cutout lightbox close
    const lb = document.getElementById("detail-lightbox");
    const closeLb = () => {
      if (lb) lb.hidden = true;
    };
    const lbCloseBtn = document.getElementById("lightbox-close");
    if (lbCloseBtn) lbCloseBtn.addEventListener("click", closeLb);
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    if (lbPrev) lbPrev.addEventListener("click", () => showDetailLightbox(activeLightboxList, activeLightboxIdx - 1));
    if (lbNext) lbNext.addEventListener("click", () => showDetailLightbox(activeLightboxList, activeLightboxIdx + 1));
    if (lb) {
      lb.addEventListener("click", (e) => {
        if (e.target === lb) closeLb();
      });
    }

    initCardZoomModal();

    document.addEventListener("keydown", (e) => {
      const zm = document.getElementById("card-zoom-modal");
      if (e.key === "Escape") {
        closeCardZoom();
        closeLb();
      } else if (zm && !zm.hidden) {
        if (e.key === "+" || e.key === "=") {
          e.preventDefault();
          setZoomScale(zoomState.scale + 0.5);
        } else if (e.key === "-" || e.key === "_") {
          e.preventDefault();
          setZoomScale(zoomState.scale - 0.5);
        } else if (e.key === "0") {
          e.preventDefault();
          setZoomScale(1);
        }
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
