/* Marvel Güç Simülatörü v2.1 - 8'li Eleme Turnuva Ağacı */
window.MGS = window.MGS || {};

window.MGS.Tournament = (function () {
  let slots = []; // Array of 8 { charId, formId }
  let rounds = [[], [], []]; // QF (4), SF (2), F (1)
  let champion = null;
  let active = false;

  function getPool() {
    return window.MGS.UI ? window.MGS.UI.getAllCharacters() : window.MGS.CHARACTERS;
  }

  function pickEntry(charId, formId) {
    const pool = getPool();
    const c = pool.find(x => x.id === charId) || pool[0];
    const f = c.forms.find(x => x.id === formId) || c.forms[c.forms.length - 1];
    return { char: c, form: f };
  }

  function fillRandom() {
    const pool = [...getPool()].sort(() => Math.random() - 0.5);
    slots = [];
    for (let i = 0; i < 8; i++) {
      const c = pool[i % pool.length];
      const f = c.forms[Math.floor(Math.random() * c.forms.length)];
      slots.push({ charId: c.id, formId: f.id });
    }
    buildBracket();
  }

  function addEntry(charId, formId) {
    if (slots.length >= 8) slots.shift();
    slots.push({ charId, formId });
    buildBracket();
  }

  function buildBracket() {
    while (slots.length < 8) {
      const pool = getPool();
      const c = pool[Math.floor(Math.random() * pool.length)];
      const f = c.forms[c.forms.length - 1];
      slots.push({ charId: c.id, formId: f.id });
    }
    rounds = [
      [
        { a: pickEntry(slots[0].charId, slots[0].formId), b: pickEntry(slots[1].charId, slots[1].formId), winner: null, score: "" },
        { a: pickEntry(slots[2].charId, slots[2].formId), b: pickEntry(slots[3].charId, slots[3].formId), winner: null, score: "" },
        { a: pickEntry(slots[4].charId, slots[4].formId), b: pickEntry(slots[5].charId, slots[5].formId), winner: null, score: "" },
        { a: pickEntry(slots[6].charId, slots[6].formId), b: pickEntry(slots[7].charId, slots[7].formId), winner: null, score: "" }
      ],
      [
        { a: null, b: null, winner: null, score: "" },
        { a: null, b: null, winner: null, score: "" }
      ],
      [
        { a: null, b: null, winner: null, score: "" }
      ]
    ];
    champion = null;
    active = true;
    render();
  }

  function advanceWinner(rIdx, mIdx, winnerEntry, scoreText) {
    const match = rounds[rIdx][mIdx];
    match.winner = winnerEntry;
    match.score = scoreText || "KO";
    if (rIdx < 2) {
      const nextM = rounds[rIdx + 1][Math.floor(mIdx / 2)];
      if (mIdx % 2 === 0) nextM.a = winnerEntry;
      else nextM.b = winnerEntry;
    } else {
      champion = winnerEntry;
    }
  }

  function simMatch(rIdx, mIdx) {
    const match = rounds[rIdx][mIdx];
    if (!match || !match.a || !match.b || match.winner) return;
    const arena = window.MGS.ARENAS[Math.floor(Math.random() * window.MGS.ARENAS.length)];
    const res = window.MGS.Engine.simulateInstant(match.a.char, match.a.form, 1, match.b.char, match.b.form, 1, arena);
    const w = res.winnerSide === 2 ? match.b : match.a;
    const remHp = res.winnerSide === 2 ? res.hp2 : res.hp1;
    advanceWinner(rIdx, mIdx, w, `${remHp} HP • T${res.turns}`);
    window.MGS.Audio.click();
    render();
  }

  function simRound() {
    for (let r = 0; r < 3; r++) {
      const pending = rounds[r].some(m => m.a && m.b && !m.winner);
      if (pending) {
        rounds[r].forEach((m, i) => {
          if (m.a && m.b && !m.winner) simMatch(r, i);
        });
        return;
      }
    }
  }

  function simAll() {
    for (let r = 0; r < 3; r++) {
      rounds[r].forEach((m, i) => {
        if (m.a && m.b && !m.winner) simMatch(r, i);
      });
    }
    if (champion) window.MGS.Audio.victory();
  }

  function watchMatch(rIdx, mIdx) {
    const match = rounds[rIdx][mIdx];
    if (!match || !match.a || !match.b) return;
    window.MGS.UI.loadMatchIntoArena(match.a.char.id, match.a.form.id, match.b.char.id, match.b.form.id, null, (winnerSide, remHp, turns) => {
      const w = winnerSide === 2 ? match.b : match.a;
      advanceWinner(rIdx, mIdx, w, `${remHp} HP • T${turns}`);
      render();
    });
  }

  function renderMatchCard(m, rIdx, mIdx) {
    const t = window.MGS.t;
    const loc = window.MGS.loc;
    const esc = window.MGS.UI ? window.MGS.UI.esc : (s => String(s));
    const ready = m.a && m.b && !m.winner;
    const aName = m.a ? `${esc(loc(m.a.char.name))} <span class="tm-form">${esc(loc(m.a.form.name))}</span>` : "—";
    const bName = m.b ? `${esc(loc(m.b.char.name))} <span class="tm-form">${esc(loc(m.b.form.name))}</span>` : "—";
    const aWin = m.winner && m.a && m.winner.char.id === m.a.char.id && m.winner.form.id === m.a.form.id;
    const bWin = m.winner && m.b && m.winner.char.id === m.b.char.id && m.winner.form.id === m.b.form.id;
    return `
      <div class="tm-card ${m.winner ? "tm-done" : ""}">
        <div class="tm-row ${aWin ? "tm-winner" : ""}"><span>${aName}</span><b>${m.a ? m.a.form.power : ""}</b></div>
        <div class="tm-row ${bWin ? "tm-winner" : ""}"><span>${bName}</span><b>${m.b ? m.b.form.power : ""}</b></div>
        <div class="tm-actions">
          ${m.winner ? `<span class="tm-score">✔ ${esc(m.score)}</span>` : ""}
          ${ready ? `
            <button class="btn-mini btn-gold" data-tm-watch="${rIdx}:${mIdx}">${esc(t("tournWatch"))}</button>
            <button class="btn-mini btn-blue" data-tm-sim="${rIdx}:${mIdx}">${esc(t("tournSimBtn"))}</button>
          ` : ""}
        </div>
      </div>
    `;
  }

  function render() {
    const el = document.getElementById("bracketContainer");
    if (!el) return;
    if (!active) { fillRandom(); return; }
    const t = window.MGS.t;
    const loc = window.MGS.loc;
    const up = window.MGS.upper;
    const esc = window.MGS.UI ? window.MGS.UI.esc : (s => String(s));

    el.innerHTML = `
      <div class="bracket-grid">
        <div class="bracket-col">
          <h4 class="comic-outline-sm">${esc(t("tournQF"))}</h4>
          ${rounds[0].map((m, i) => renderMatchCard(m, 0, i)).join("")}
        </div>
        <div class="bracket-col">
          <h4 class="comic-outline-sm">${esc(t("tournSF"))}</h4>
          ${rounds[1].map((m, i) => renderMatchCard(m, 1, i)).join("")}
        </div>
        <div class="bracket-col">
          <h4 class="comic-outline-sm">${esc(t("tournFinal"))}</h4>
          ${rounds[2].map((m, i) => renderMatchCard(m, 2, i)).join("")}
          ${champion ? `
            <div class="champ-box">
              <div class="champ-label">🏆 ${esc(up(t("tournChamp")))}</div>
              <div class="champ-name comic-outline">${esc(up(loc(champion.char.name)))}</div>
              <div class="champ-form">${esc(loc(champion.form.name))} • PWR ${champion.form.power}</div>
            </div>
          ` : ""}
        </div>
      </div>
    `;

    el.querySelectorAll("[data-tm-watch]").forEach(btn => {
      btn.addEventListener("click", () => {
        const [r, m] = btn.getAttribute("data-tm-watch").split(":").map(Number);
        watchMatch(r, m);
      });
    });
    el.querySelectorAll("[data-tm-sim]").forEach(btn => {
      btn.addEventListener("click", () => {
        const [r, m] = btn.getAttribute("data-tm-sim").split(":").map(Number);
        simMatch(r, m);
      });
    });
  }

  return { fillRandom, addEntry, buildBracket, simRound, simAll, render };
})();
