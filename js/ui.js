/* Marvel Güç Simülatörü v2.1 - Ana Arayüz, Çift Filtre, 9:16 Shorts & PNG KO Kartı */
window.MGS = window.MGS || {};

window.MGS.UI = (function () {
  const CUSTOM_KEY = "mgs_custom_chars_v21";
  let customChars = loadCustomChars();
  let state = {
    p1: { charId: "doctor_doom", formId: "god_emperor", mult: 1.0, tier: "all", style: "all", q: "" },
    p2: { charId: "thanos", formId: "ig_mcu", mult: 1.0, tier: "all", style: "all", q: "" },
    arenaId: "battleworld",
    speed: 1,
    shortsMode: false,
    fighting: false,
    result: null,
    tournamentCallback: null
  };

  /* Live battle visual state */
  const anim = {
    time: 0,
    p1: { x: 0, hp: 1000, maxHp: 1000, hit: 0, atk: 0, sigGlow: 0, ko: false },
    p2: { x: 0, hp: 1000, maxHp: 1000, hit: 0, atk: 0, sigGlow: 0, ko: false },
    turn: 0,
    actionText: "",
    actionBadges: []
  };

  let canvas = null;
  let ctx = null;
  let rafId = null;
  let battleTimer = null;
  let recorder = null;
  let recordedChunks = [];
  let isStartingRec = false;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadCustomChars() {
    try {
      const raw = localStorage.getItem(CUSTOM_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveCustomChars() {
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(customChars));
    } catch {}
  }

  function getAllCharacters() {
    return [...window.MGS.CHARACTERS, ...customChars];
  }

  function getFighterObjects(sideKey) {
    const s = state[sideKey];
    const pool = getAllCharacters();
    const char = pool.find(c => c.id === s.charId) || pool[0];
    const form = char.forms.find(f => f.id === s.formId) || char.forms[0];
    const arena = window.MGS.ARENAS.find(a => a.id === state.arenaId) || window.MGS.ARENAS[0];
    return window.MGS.Engine.effectiveStats(char, form, s.mult, arena);
  }

  function setCanvasSize() {
    if (!canvas) return;
    if (state.shortsMode) {
      canvas.width = 720;
      canvas.height = 1280;
      canvas.parentElement.classList.add("shorts-active");
    } else {
      canvas.width = 1120;
      canvas.height = 600;
      canvas.parentElement.classList.remove("shorts-active");
    }
  }

  function setActionBand(text, badges) {
    anim.actionText = text;
    anim.actionBadges = badges || [];
    const elText = document.getElementById("actionBandText");
    const elBadges = document.getElementById("actionBandBadges");
    if (elText) elText.textContent = text;
    if (elBadges) {
      elBadges.innerHTML = (badges || []).map(b =>
        `<span class="ab-pill ${b.cls || ""}">${esc(window.MGS.upper(b.label))}</span>`
      ).join("");
    }
  }

  function syncHudFromState() {
    const f1 = getFighterObjects("p1");
    const f2 = getFighterObjects("p2");
    if (!state.fighting && !state.result) {
      anim.p1.hp = f1.maxHp; anim.p1.maxHp = f1.maxHp; anim.p1.ko = false;
      anim.p2.hp = f2.maxHp; anim.p2.maxHp = f2.maxHp; anim.p2.ko = false;
      anim.turn = 0;
    }
    const arena = window.MGS.ARENAS.find(a => a.id === state.arenaId) || window.MGS.ARENAS[0];
    const prob1 = window.MGS.Engine.estimateWinChance(f1, f2, arena);
    const probEl = document.getElementById("winProbBar");
    if (probEl) {
      probEl.innerHTML = `
        <div class="wp-labels">
          <span>${esc(window.MGS.upper(window.MGS.loc(f1.char.name)))} <b>%${prob1}</b></span>
          <span class="wp-mid">${esc(window.MGS.upper(window.MGS.t("winProb")))}</span>
          <span><b>%${100 - prob1}</b> ${esc(window.MGS.upper(window.MGS.loc(f2.char.name)))}</span>
        </div>
        <div class="wp-track">
          <div class="wp-fill-p1" style="width:${prob1}%;background:${f1.form.color || f1.char.color}"></div>
          <div class="wp-fill-p2" style="width:${100 - prob1}%;background:${f2.form.color || f2.char.color}"></div>
        </div>
      `;
    }
    renderFighterMeta("p1", f1, f2, arena);
    renderFighterMeta("p2", f2, f1, arena);
  }

  function renderFighterMeta(side, f, opp, arena) {
    const box = document.getElementById(`${side}Meta`);
    if (!box) return;
    const t = window.MGS.t;
    const cEval = window.MGS.Engine.evaluateCounters(f, opp, arena);
    const s = f.stats;
    const statItems = [
      [t("statsStr"), s.str], [t("statsSpd"), s.spd], [t("statsDur"), s.dur],
      [t("statsInt"), s.int], [t("statsEng"), s.eng], [t("statsCmb"), s.cmb]
    ];
    box.innerHTML = `
      <div class="meta-top">
        <span class="meta-pwr">${esc(t("pwrLabel"))}: <b>${Math.round(f.powerScore)}</b></span>
        <span class="meta-hp">${esc(t("hpLabel"))}: <b>${f.maxHp}</b></span>
        ${f.arenaBonusActive ? `<span class="meta-badge badge-gold">⚡ ${esc(t("arenaBonus"))}</span>` : ""}
      </div>
      <div class="stat-grid">
        ${statItems.map(([lbl, val]) => `
          <div class="stat-row">
            <span>${esc(lbl)}</span>
            <div class="stat-track"><div class="stat-fill" style="width:${Math.min(100, val)}%;background:${f.form.accent || f.char.accent}"></div></div>
            <b>${val}</b>
          </div>
        `).join("")}
      </div>
      <div class="sig-line">🔥 <span>${esc(t("sigText"))}:</span> <b>${esc(window.MGS.loc(f.form.sigMove))}</b></div>
      <div class="counter-preview">
        ${cEval.triggered.length
          ? cEval.triggered.map(x => `<span class="ab-pill pill-cnt">▲ ${esc(x.label)} (+%${x.bonusPct})</span>`).join("")
          : `<span class="cnt-none">${esc(t("noCounter"))}</span>`}
      </div>
    `;
  }

  function populateFilters() {
    const t = window.MGS.t;
    const tierOpts = `<option value="all">${esc(t("all"))}</option>` +
      Object.keys(t("tiers")).map(k => `<option value="${k}">${esc(t("tiers." + k))}</option>`).join("");
    const styleOpts = `<option value="all">${esc(t("all"))}</option>` +
      Object.keys(t("styles")).map(k => `<option value="${k}">${esc(t("styles." + k))}</option>`).join("");

    ["p1", "p2"].forEach(side => {
      const tierSel = document.getElementById(`${side}Tier`);
      const styleSel = document.getElementById(`${side}Style`);
      if (tierSel) { tierSel.innerHTML = tierOpts; tierSel.value = state[side].tier; }
      if (styleSel) { styleSel.innerHTML = styleOpts; styleSel.value = state[side].style; }
      fillCharSelect(side);
    });

    const cTier = document.getElementById("cTier");
    const cStyle = document.getElementById("cStyle");
    if (cTier) cTier.innerHTML = Object.keys(t("tiers")).map(k => `<option value="${k}">${esc(t("tiers." + k))}</option>`).join("");
    if (cStyle) cStyle.innerHTML = Object.keys(t("styles")).map(k => `<option value="${k}">${esc(t("styles." + k))}</option>`).join("");

    const arenaSel = document.getElementById("arenaSelect");
    if (arenaSel) {
      arenaSel.innerHTML = window.MGS.ARENAS.map(a =>
        `<option value="${a.id}">${esc(window.MGS.loc(a.name))}</option>`
      ).join("");
      arenaSel.value = state.arenaId;
      updateArenaDesc();
    }
  }

  function updateArenaDesc() {
    const el = document.getElementById("arenaDesc");
    const arena = window.MGS.ARENAS.find(a => a.id === state.arenaId) || window.MGS.ARENAS[0];
    if (el) el.textContent = window.MGS.loc(arena.desc);
  }

  function fillCharSelect(side) {
    const s = state[side];
    const q = (s.q || "").toLocaleLowerCase(window.MGS.lang === "tr" ? "tr-TR" : "en-US");
    const pool = getAllCharacters().filter(c => {
      const tierOk = s.tier === "all" || c.tier === s.tier || c.forms.some(f => f.tier === s.tier);
      const styleOk = s.style === "all" || c.style === s.style;
      const nameStr = (window.MGS.loc(c.name) + " " + window.MGS.loc(c.alias)).toLocaleLowerCase(window.MGS.lang === "tr" ? "tr-TR" : "en-US");
      const qOk = !q || nameStr.includes(q);
      return tierOk && styleOk && qOk;
    });
    const list = pool.length ? pool : getAllCharacters();
    if (!list.some(c => c.id === s.charId)) {
      s.charId = list[0].id;
      s.formId = list[0].forms[0].id;
    }
    const sel = document.getElementById(`${side}Char`);
    if (sel) {
      sel.innerHTML = list.map(c =>
        `<option value="${c.id}">${esc(window.MGS.loc(c.name))} (${esc(window.MGS.t("tiers." + c.tier))})</option>`
      ).join("");
      sel.value = s.charId;
    }
    fillFormSelect(side);
  }

  function fillFormSelect(side) {
    const s = state[side];
    const char = getAllCharacters().find(c => c.id === s.charId) || getAllCharacters()[0];
    if (!char.forms.some(f => f.id === s.formId)) {
      s.formId = char.forms[0].id;
    }
    const sel = document.getElementById(`${side}Form`);
    if (sel) {
      sel.innerHTML = char.forms.map(f =>
        `<option value="${f.id}">${esc(window.MGS.loc(f.name))} — PWR ${f.power}</option>`
      ).join("");
      sel.value = s.formId;
    }
    syncHudFromState();
  }

  function renderDerbies() {
    const el = document.getElementById("derbyGrid");
    if (!el) return;
    const pool = getAllCharacters();
    const loc = window.MGS.loc;
    const t = window.MGS.t;
    el.innerHTML = window.MGS.DERBIES.map(d => {
      const c1 = pool.find(c => c.id === d.p1);
      const c2 = pool.find(c => c.id === d.p2);
      const ar = window.MGS.ARENAS.find(a => a.id === d.arena);
      return `
        <div class="derby-card" data-derby="${d.id}" style="border-top:5px solid ${ar ? ar.accent : "#ffd600"}">
          <div class="dc-title comic-outline-sm">${esc(loc(d.title))}</div>
          <div class="dc-vs">${esc(loc(c1.name))} <span class="dc-x">VS</span> ${esc(loc(c2.name))}</div>
          <div class="dc-desc">${esc(loc(d.desc))}</div>
          <div class="dc-arena">🏟 ${esc(ar ? loc(ar.name) : "")}</div>
          <button class="btn-mini btn-red">${esc(t("loadMatch"))}</button>
        </div>
      `;
    }).join("");

    el.querySelectorAll("[data-derby]").forEach(card => {
      card.addEventListener("click", () => {
        const d = window.MGS.DERBIES.find(x => x.id === card.getAttribute("data-derby"));
        if (!d) return;
        loadMatchIntoArena(d.p1, d.f1, d.p2, d.f2, d.arena, null);
      });
    });
  }

  function renderRules() {
    const el = document.getElementById("rulesGrid");
    if (!el) return;
    const loc = window.MGS.loc;
    const up = window.MGS.upper;
    el.innerHTML = window.MGS.COUNTER_RULES.map((r, i) => `
      <div class="rule-card">
        <div class="rc-top">
          <span class="rc-num">#${i + 1}</span>
          <span class="rc-mult">+%${Math.round((r.mult - 1) * 100)}</span>
        </div>
        <div class="rc-tags"><b>${esc(up(r.attTag))}</b> ➜ <span>${esc(up(r.defTag))}</span></div>
        <div class="rc-label">${esc(loc(r.label))}</div>
        <div class="rc-desc">${esc(loc(r.desc))}</div>
      </div>
    `).join("");
  }

  function renderCustomList() {
    const el = document.getElementById("customList");
    if (!el) return;
    const t = window.MGS.t;
    const loc = window.MGS.loc;
    if (!customChars.length) {
      el.innerHTML = `<div class="empty-msg">${esc(t("cEmpty"))}</div>`;
      return;
    }
    el.innerHTML = customChars.map(c => {
      const f = c.forms[0];
      return `
        <div class="custom-item" style="border-left:6px solid ${c.color}">
          <div>
            <b>${esc(loc(c.name))}</b> <span class="ci-meta">${esc(t("tiers." + c.tier))} • PWR ${f.power} • ${esc(loc(f.sigMove))}</span>
          </div>
          <div class="ci-btns">
            <button class="btn-mini btn-blue" data-cu-p1="${c.id}">${esc(t("cUseP1"))}</button>
            <button class="btn-mini btn-red" data-cu-p2="${c.id}">${esc(t("cUseP2"))}</button>
            <button class="btn-mini btn-dark" data-cu-del="${c.id}">${esc(t("cDelete"))}</button>
          </div>
        </div>
      `;
    }).join("");

    el.querySelectorAll("[data-cu-p1]").forEach(b => b.addEventListener("click", () => {
      const id = b.getAttribute("data-cu-p1");
      const c = customChars.find(x => x.id === id);
      if (c) loadMatchIntoArena(c.id, c.forms[0].id, state.p2.charId, state.p2.formId, state.arenaId, null);
    }));
    el.querySelectorAll("[data-cu-p2]").forEach(b => b.addEventListener("click", () => {
      const id = b.getAttribute("data-cu-p2");
      const c = customChars.find(x => x.id === id);
      if (c) loadMatchIntoArena(state.p1.charId, state.p1.formId, c.id, c.forms[0].id, state.arenaId, null);
    }));
    el.querySelectorAll("[data-cu-del]").forEach(b => b.addEventListener("click", () => {
      const id = b.getAttribute("data-cu-del");
      customChars = customChars.filter(x => x.id !== id);
      saveCustomChars();
      renderCustomList();
      fillCharSelect("p1");
      fillCharSelect("p2");
    }));
  }

  function switchTab(tabId) {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.getAttribute("data-tab") === tabId));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${tabId}`));
    if (tabId === "tournament") window.MGS.Tournament.render();
    if (tabId === "derbies") renderDerbies();
    if (tabId === "rules") renderRules();
    if (tabId === "custom") renderCustomList();
    window.MGS.Audio.click();
  }

  function loadMatchIntoArena(p1Id, f1Id, p2Id, f2Id, arenaId, tournCb) {
    stopBattle();
    state.p1.tier = "all"; state.p1.style = "all"; state.p1.q = ""; state.p1.charId = p1Id; state.p1.formId = f1Id; state.p1.mult = 1;
    state.p2.tier = "all"; state.p2.style = "all"; state.p2.q = ""; state.p2.charId = p2Id; state.p2.formId = f2Id; state.p2.mult = 1;
    if (arenaId) state.arenaId = arenaId;
    state.tournamentCallback = tournCb || null;
    state.result = null;
    const p1s = document.getElementById("p1Search"); if (p1s) p1s.value = "";
    const p2s = document.getElementById("p2Search"); if (p2s) p2s.value = "";
    const p1m = document.getElementById("p1Mult"); if (p1m) { p1m.value = "1"; document.getElementById("p1MultVal").textContent = "1.0x"; }
    const p2m = document.getElementById("p2Mult"); if (p2m) { p2m.value = "1"; document.getElementById("p2MultVal").textContent = "1.0x"; }
    populateFilters();
    window.MGS.Effects.clear();
    setActionBand(window.MGS.t("readyBand"), []);
    switchTab("arena");
    syncHudFromState();
  }

  function stopBattle() {
    if (battleTimer) { clearTimeout(battleTimer); battleTimer = null; }
    state.fighting = false;
  }

  function finishBattle(winnerSide, f1, f2, turns, mvpMove, mvpDmg, countersSet, arena) {
    stopBattle();
    const remHp = winnerSide === 2 ? anim.p2.hp : anim.p1.hp;
    if (winnerSide === 1) anim.p2.ko = true;
    if (winnerSide === 2) anim.p1.ko = true;
    state.result = {
      winnerSide, f1, f2,
      hp1: anim.p1.hp, hp2: anim.p2.hp,
      turns, mvpMove, mvpDmg,
      countersHit: Array.from(countersSet),
      arena
    };
    const wObj = winnerSide === 2 ? f2 : f1;
    const koTitle = winnerSide === 0
      ? window.MGS.t("drawBanner")
      : `${window.MGS.upper(window.MGS.t("winnerBanner"))}: ${window.MGS.upper(window.MGS.loc(wObj.char.name))}!`;
    setActionBand(`${koTitle} (${mvpMove} — ${mvpDmg} DMG)`, [
      { label: window.MGS.t("koBadge"), cls: "pill-ko" },
      { label: `T${turns}`, cls: "pill-cnt" }
    ]);

    const cx = canvas.width * 0.5;
    const cy = canvas.height * (state.shortsMode ? 0.45 : 0.42);
    window.MGS.Effects.spawnPopup(cx, cy, winnerSide === 0 ? window.MGS.t("drawBanner") : "K.O.!", "#ffea00", 1.55, true);
    window.MGS.Effects.spawnShockwave(cx, cy, "#ff1744", 260);
    window.MGS.Effects.spawnBurst(cx, cy, wObj.form.accent || "#ffea00", 42, 12);
    window.MGS.Effects.addShake(22);
    window.MGS.Effects.addFlash("#ffea00", 0.45);
    window.MGS.Audio.ko();
    setTimeout(() => window.MGS.Audio.victory(), 280);

    const koBtn = document.getElementById("btnKoCard");
    if (koBtn) koBtn.disabled = false;

    if (recorder && recorder.state === "recording") {
      setTimeout(() => stopRecording(), 1200);
    }

    if (state.tournamentCallback) {
      const cb = state.tournamentCallback;
      state.tournamentCallback = null;
      cb(winnerSide, remHp, turns);
    }
  }

  function startBattle() {
    window.MGS.Audio.unlock();
    stopBattle();
    window.MGS.Effects.clear();
    const f1 = getFighterObjects("p1");
    const f2 = getFighterObjects("p2");
    const arena = window.MGS.ARENAS.find(a => a.id === state.arenaId) || window.MGS.ARENAS[0];
    state.result = null;
    state.fighting = true;
    anim.p1 = { x: 0, hp: f1.maxHp, maxHp: f1.maxHp, hit: 0, atk: 0, sigGlow: 0, ko: false };
    anim.p2 = { x: 0, hp: f2.maxHp, maxHp: f2.maxHp, hit: 0, atk: 0, sigGlow: 0, ko: false };
    anim.turn = 0;

    let turn = 1;
    let mvpMove = window.MGS.loc(f1.form.sigMove);
    let mvpDmg = 0;
    const countersSet = new Set();
    const queue = [];

    const delayMs = () => Math.max(260, Math.round(920 / state.speed));

    function step() {
      if (!state.fighting) return;
      if (anim.p1.hp <= 0 || anim.p2.hp <= 0 || turn > 40) {
        const w = anim.p1.hp === anim.p2.hp ? 0 : (anim.p1.hp > anim.p2.hp ? 1 : 2);
        finishBattle(w, f1, f2, turn - 1, mvpMove, mvpDmg, countersSet, arena);
        return;
      }

      if (!queue.length) {
        const p1First = (f1.stats.spd + Math.random() * 18) >= (f2.stats.spd + Math.random() * 18);
        if (p1First) { queue.push([f1, f2, 1], [f2, f1, 2]); }
        else { queue.push([f2, f1, 2], [f1, f2, 1]); }
      }

      const [att, def, side] = queue.shift();
      if (!queue.length) turn++;
      anim.turn = Math.max(1, turn - (queue.length ? 0 : 1));

      const res = window.MGS.Engine.resolveAttack(att, def, arena, anim.turn);
      res.counterLabels.forEach(l => countersSet.add(l));
      const aState = side === 1 ? anim.p1 : anim.p2;
      const dState = side === 1 ? anim.p2 : anim.p1;

      const coords = getFighterCoords();
      const sx = side === 1 ? coords.x1 : coords.x2;
      const tx = side === 1 ? coords.x2 : coords.x1;
      const sy = coords.y - 78 * coords.scale;
      const ty = coords.y - 78 * coords.scale;

      aState.atk = 1;
      aState.x = side === 1 ? 65 : -65;
      if (res.isSig) aState.sigGlow = 1;

      const badges = [];
      if (res.isSig) badges.push({ label: window.MGS.t("sigText"), cls: "pill-sig" });
      if (res.isCrit) badges.push({ label: window.MGS.t("critText"), cls: "pill-crit" });
      res.counterLabels.forEach(cl => badges.push({ label: cl, cls: "pill-cnt" }));

      if (res.dodged) {
        window.MGS.Audio.dodge();
        window.MGS.Effects.spawnPopup(tx, ty - 50, window.MGS.t("dodgeText"), "#80d8ff", 0.95, false);
        setActionBand(`[${window.MGS.loc(att.char.name)}] ${res.moveName} → ${window.MGS.loc(def.char.name)} ${window.MGS.t("dodgeText")}`, []);
      } else {
        dState.hp = Math.max(0, dState.hp - res.dmg);
        dState.hit = 1;
        dState.x = side === 1 ? 36 : -36;
        if (res.healed > 0) {
          aState.hp = Math.min(aState.maxHp, aState.hp + res.healed);
          window.MGS.Audio.heal();
          window.MGS.Effects.spawnPopup(sx, sy - 60, `+${res.healed} HP`, "#00e676", 0.85, false);
        }
        if (res.dmg > mvpDmg) { mvpDmg = res.dmg; mvpMove = res.moveName; }

        /* Visual FX & Audio */
        const fxCol = att.form.color || "#ff5252";
        const fxAcc = att.form.accent || "#ffea00";
        if (res.kind === "lightning") {
          window.MGS.Effects.spawnLightning(sx, sy - 20, tx, ty, fxAcc);
          window.MGS.Audio.thunder();
        } else if (res.kind === "web") {
          window.MGS.Effects.spawnBeam(sx, sy, tx, ty, fxCol, fxAcc, "web");
          window.MGS.Audio.slash();
        } else if (res.kind === "slash") {
          window.MGS.Effects.spawnBeam(sx, sy, tx, ty, fxCol, fxAcc, "slash");
          window.MGS.Audio.slash();
        } else if (res.kind === "beam" || res.kind === "sig") {
          window.MGS.Effects.spawnBeam(sx, sy, tx, ty, fxCol, fxAcc, res.kind);
          window.MGS.Audio.beam();
        } else {
          window.MGS.Audio.punch();
        }

        if (res.isCrit) {
          window.MGS.Audio.crit();
          window.MGS.Effects.addShake(16);
          window.MGS.Effects.addFlash(fxAcc, 0.25);
          window.MGS.Effects.spawnShockwave(tx, ty, fxAcc, 175);
        } else if (res.isSig) {
          window.MGS.Effects.addShake(12);
          window.MGS.Effects.spawnShockwave(tx, ty, fxCol, 155);
        } else {
          window.MGS.Effects.addShake(6);
        }
        if (res.counterLabels.length) window.MGS.Audio.counter();

        window.MGS.Effects.spawnBurst(tx, ty, fxAcc, res.isSig ? 28 : 15, res.isSig ? 10 : 7);
        const onoma = res.isCrit ? "BOOM!" : (res.isSig ? "KRAK!" : (res.kind === "slash" ? "SHING!" : (res.kind === "lightning" ? "ZAP!" : "POW!")));
        window.MGS.Effects.spawnPopup(tx + (Math.random() - 0.5) * 40, ty - 45, `-${res.dmg}`, res.isCrit ? "#ffea00" : "#ffffff", res.isCrit ? 1.25 : 0.95, false);
        if (res.isCrit || res.isSig || res.counterLabels.length) {
          window.MGS.Effects.spawnPopup((sx + tx) * 0.5, ty - 110, res.counterLabels[0] || onoma, "#ffea00", 1.0, res.isSig);
        }

        setActionBand(
          `T${anim.turn} • ${window.MGS.loc(att.char.name)}: ${res.moveName} (-${res.dmg} HP)`,
          badges
        );
      }

      if (anim.p1.hp <= 0 || anim.p2.hp <= 0) {
        battleTimer = setTimeout(() => {
          const w = anim.p1.hp > anim.p2.hp ? 1 : 2;
          finishBattle(w, f1, f2, anim.turn, mvpMove, mvpDmg, countersSet, arena);
        }, 420);
      } else {
        battleTimer = setTimeout(step, delayMs());
      }
    }

    step();
  }

  function runInstant() {
    window.MGS.Audio.unlock();
    stopBattle();
    window.MGS.Effects.clear();
    const f1 = getFighterObjects("p1");
    const f2 = getFighterObjects("p2");
    const arena = window.MGS.ARENAS.find(a => a.id === state.arenaId) || window.MGS.ARENAS[0];
    const res = window.MGS.Engine.simulateInstant(f1.char, f1.form, f1.mult, f2.char, f2.form, f2.mult, arena);
    anim.p1.maxHp = f1.maxHp; anim.p1.hp = res.hp1; anim.p1.ko = res.winnerSide === 2;
    anim.p2.maxHp = f2.maxHp; anim.p2.hp = res.hp2; anim.p2.ko = res.winnerSide === 1;
    anim.turn = res.turns;
    finishBattle(res.winnerSide, f1, f2, res.turns, res.mvpMove, res.mvpDmg, new Set(res.countersHit), arena);
  }

  function getFighterCoords() {
    const w = canvas.width;
    const h = canvas.height;
    if (state.shortsMode) {
      return {
        x1: w * 0.25 + anim.p1.x,
        x2: w * 0.75 + anim.p2.x,
        y: h * 0.74,
        scale: 1.08
      };
    }
    return {
      x1: w * 0.24 + anim.p1.x,
      x2: w * 0.76 + anim.p2.x,
      y: h * 0.74,
      scale: 1.15
    };
  }

  function drawCanvasHud(w, h, f1, f2, arena) {
    const pad = state.shortsMode ? 28 : 34;
    const topY = state.shortsMode ? 96 : 26;
    const barW = state.shortsMode ? (w - pad * 2 - 64) * 0.5 : (w - pad * 2 - 120) * 0.5;
    const barH = 26;

    /* Shorts header */
    if (state.shortsMode) {
      ctx.save();
      ctx.font = "900 32px 'Rubik', sans-serif";
      ctx.textAlign = "center";
      ctx.lineWidth = 8;
      ctx.strokeStyle = "#09090b";
      const ht = window.MGS.upper(window.MGS.t("appTitle"));
      ctx.strokeText(ht, w * 0.5, 52);
      ctx.fillStyle = "#ffea00";
      ctx.fillText(ht, w * 0.5, 52);
      ctx.restore();
    }

    /* Arena pill */
    ctx.save();
    ctx.font = "800 15px 'Rubik', sans-serif";
    ctx.textAlign = "center";
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#09090b";
    const arText = window.MGS.upper(window.MGS.loc(arena.name));
    ctx.strokeText(arText, w * 0.5, topY + 78);
    ctx.fillStyle = arena.accent || "#facc15";
    ctx.fillText(arText, w * 0.5, topY + 78);
    ctx.restore();

    function drawSideBar(fighter, hp, maxHp, x, alignRight) {
      const pct = Math.max(0, Math.min(1, hp / Math.max(1, maxHp)));
      ctx.save();
      ctx.fillStyle = "#09090b";
      ctx.fillRect(x - 4, topY + 28, barW + 8, barH + 8);
      ctx.fillStyle = "#1f2937";
      ctx.fillRect(x, topY + 32, barW, barH);
      const fillW = barW * pct;
      const barCol = pct < 0.28 ? "#ef4444" : (pct < 0.55 ? "#f59e0b" : (fighter.form.color || "#22c55e"));
      ctx.fillStyle = barCol;
      if (alignRight) ctx.fillRect(x + (barW - fillW), topY + 32, fillW, barH);
      else ctx.fillRect(x, topY + 32, fillW, barH);

      /* Name */
      ctx.font = state.shortsMode ? "900 22px 'Rubik', sans-serif" : "900 24px 'Rubik', sans-serif";
      ctx.textAlign = alignRight ? "right" : "left";
      ctx.lineWidth = 6;
      ctx.strokeStyle = "#09090b";
      const nm = window.MGS.upper(window.MGS.loc(fighter.char.name));
      ctx.strokeText(nm, alignRight ? x + barW : x, topY + 20);
      ctx.fillStyle = "#ffffff";
      ctx.fillText(nm, alignRight ? x + barW : x, topY + 20);

      /* HP & Form */
      ctx.font = "800 14px 'Rubik', sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.strokeText(`${hp} / ${maxHp}`, x + barW * 0.5, topY + 50);
      ctx.fillText(`${hp} / ${maxHp}`, x + barW * 0.5, topY + 50);

      ctx.textAlign = alignRight ? "right" : "left";
      ctx.font = "700 14px 'Rubik', sans-serif";
      const fn = window.MGS.loc(fighter.form.name);
      ctx.strokeText(fn, alignRight ? x + barW : x, topY + 80);
      ctx.fillStyle = fighter.form.accent || "#fde047";
      ctx.fillText(fn, alignRight ? x + barW : x, topY + 80);
      ctx.restore();
    }

    drawSideBar(f1, anim.p1.hp, anim.p1.maxHp, pad, false);
    drawSideBar(f2, anim.p2.hp, anim.p2.maxHp, w - pad - barW, true);

    /* Center VS Badge */
    ctx.save();
    ctx.font = state.shortsMode ? "900 30px 'Rubik', sans-serif" : "900 38px 'Rubik', sans-serif";
    ctx.textAlign = "center";
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#09090b";
    ctx.strokeText("VS", w * 0.5, topY + 46);
    ctx.fillStyle = "#ffea00";
    ctx.fillText("VS", w * 0.5, topY + 46);
    ctx.restore();

    /* Action ticker embedded inside Shorts mode so recordings look great */
    if (state.shortsMode && anim.actionText) {
      ctx.save();
      ctx.fillStyle = "rgba(9, 9, 11, 0.86)";
      ctx.strokeStyle = "#ffea00";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(24, h - 170, w - 48, 120, 18);
      ctx.fill();
      ctx.stroke();

      ctx.font = "900 22px 'Rubik', sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff";
      wrapText(ctx, anim.actionText, w * 0.5, h - 118, w - 92, 28);
      ctx.restore();
    }
  }

  function wrapText(context, text, x, y, maxW, lh) {
    const words = String(text).split(" ");
    let line = "";
    let cy = y;
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + " ";
      if (context.measureText(test).width > maxW && i > 0) {
        context.fillText(line.trim(), x, cy);
        line = words[i] + " ";
        cy += lh;
      } else line = test;
    }
    context.fillText(line.trim(), x, cy);
  }

  function renderLoop() {
    if (!ctx) return;
    anim.time += 0.016;
    anim.p1.x *= 0.82; anim.p2.x *= 0.82;
    anim.p1.hit = Math.max(0, anim.p1.hit - 0.08);
    anim.p2.hit = Math.max(0, anim.p2.hit - 0.08);
    anim.p1.atk = Math.max(0, anim.p1.atk - 0.08);
    anim.p2.atk = Math.max(0, anim.p2.atk - 0.08);
    anim.p1.sigGlow = Math.max(0, anim.p1.sigGlow - 0.04);
    anim.p2.sigGlow = Math.max(0, anim.p2.sigGlow - 0.04);

    window.MGS.Effects.update();

    const w = canvas.width;
    const h = canvas.height;
    const arena = window.MGS.ARENAS.find(a => a.id === state.arenaId) || window.MGS.ARENAS[0];
    const f1 = getFighterObjects("p1");
    const f2 = getFighterObjects("p2");

    ctx.save();
    const sh = window.MGS.Effects.getShake();
    if (sh > 0) {
      ctx.translate((Math.random() - 0.5) * sh * 2, (Math.random() - 0.5) * sh * 2);
    }

    window.MGS.Models.drawArena(ctx, w, h, arena, anim.time);
    const coords = getFighterCoords();
    window.MGS.Models.drawFighter(ctx, f1, coords.x1, coords.y, 1, coords.scale, { ...anim.p1, time: anim.time });
    window.MGS.Models.drawFighter(ctx, f2, coords.x2, coords.y, -1, coords.scale, { ...anim.p2, time: anim.time });
    window.MGS.Effects.draw(ctx, w, h);
    drawCanvasHud(w, h, f1, f2, arena);
    ctx.restore();

    rafId = requestAnimationFrame(renderLoop);
  }

  function exportKoCard() {
    const r = state.result;
    if (!r) return;
    const c = document.createElement("canvas");
    c.width = 1080;
    c.height = 1350;
    const k = c.getContext("2d");
    const up = window.MGS.upper;
    const loc = window.MGS.loc;
    const winner = r.winnerSide === 2 ? r.f2 : r.f1;
    const loser = r.winnerSide === 2 ? r.f1 : r.f2;

    window.MGS.Models.drawArena(k, c.width, c.height, r.arena, 1.2);
    /* Dark dramatic card frame */
    k.fillStyle = "rgba(9, 9, 11, 0.55)";
    k.fillRect(0, 0, c.width, c.height);
    k.strokeStyle = "#ffea00";
    k.lineWidth = 18;
    k.strokeRect(18, 18, c.width - 36, c.height - 36);

    /* Title */
    k.textAlign = "center";
    k.lineWidth = 12;
    k.strokeStyle = "#09090b";
    k.font = "900 54px 'Rubik', sans-serif";
    const hdr = r.winnerSide === 0 ? up(window.MGS.t("drawBanner")) : `🏆 ${up(window.MGS.t("winnerBanner"))} • K.O.`;
    k.strokeText(hdr, 540, 128);
    k.fillStyle = "#ffea00";
    k.fillText(hdr, 540, 128);

    /* Winner silhouette spotlight */
    window.MGS.Models.drawFighter(k, winner, 350, 740, 1, 2.25, { time: 0.5, hit: 0, atk: 0.35, sigGlow: 1, ko: false });
    window.MGS.Models.drawFighter(k, loser, 770, 760, -1, 1.6, { time: 0.5, hit: 0, atk: 0, sigGlow: 0, ko: true });

    /* Winner & VS headline */
    k.font = "900 68px 'Rubik', sans-serif";
    k.strokeText(up(loc(winner.char.name)), 540, 224);
    k.fillStyle = "#ffffff";
    k.fillText(up(loc(winner.char.name)), 540, 224);

    k.font = "800 32px 'Rubik', sans-serif";
    k.strokeText(`${loc(winner.form.name)}  •  PWR ${Math.round(winner.powerScore)}`, 540, 276);
    k.fillStyle = winner.form.accent || "#ffea00";
    k.fillText(`${loc(winner.form.name)}  •  PWR ${Math.round(winner.powerScore)}`, 540, 276);

    /* Stats panel */
    k.fillStyle = "rgba(15, 23, 42, 0.92)";
    k.strokeStyle = "#ef4444";
    k.lineWidth = 8;
    k.beginPath();
    k.roundRect(72, 860, 936, 360, 28);
    k.fill();
    k.stroke();

    k.textAlign = "left";
    k.font = "800 30px 'Rubik', sans-serif";
    k.fillStyle = "#fde047";
    k.fillText(`${up(loc(r.f1.char.name))} vs ${up(loc(r.f2.char.name))}`, 120, 930);

    k.font = "700 26px 'Rubik', sans-serif";
    k.fillStyle = "#f8fafc";
    k.fillText(`🏟 Arena: ${loc(r.arena.name)}`, 120, 990);
    k.fillText(`⚔ ${window.MGS.t("roundLabel")}: ${r.turns}   |   HP: ${r.hp1} - ${r.hp2}`, 120, 1042);
    k.fillText(`🔥 MVP: ${r.mvpMove} (${r.mvpDmg} DMG)`, 120, 1094);
    const cnt = r.countersHit.length ? r.countersHit.join(" • ") : window.MGS.t("noCounter");
    wrapText(k, `▲ Counter: ${cnt}`, 120, 1148, 840, 34);

    k.textAlign = "center";
    k.font = "900 24px 'Rubik', sans-serif";
    k.fillStyle = "#94a3b8";
    k.fillText("MARVEL GÜÇ SİMÜLATÖRÜ v2.1  •  PIKSEL EDITION", 540, 1282);

    const a = document.createElement("a");
    a.download = `KO-${winner.char.id}-vs-${loser.char.id}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
    setActionBand(window.MGS.t("koCardDone"), [{ label: "PNG", cls: "pill-sig" }]);
  }

  async function startRecording() {
    if (isStartingRec || (recorder && recorder.state === "recording")) return;
    if (!canvas || !canvas.captureStream || typeof MediaRecorder === "undefined") {
      setActionBand(window.MGS.t("recUnsupported"), []);
      return;
    }
    isStartingRec = true;
    try {
      const audioPromise = (window.MGS.Audio && typeof window.MGS.Audio.prepareRecording === "function")
        ? window.MGS.Audio.prepareRecording()
        : Promise.resolve(null);

      if (!state.shortsMode) {
        state.shortsMode = true;
        setCanvasSize();
        document.getElementById("btnShorts")?.classList.add("active");
      }

      const audioStream = await audioPromise;
      const videoStream = canvas.captureStream(30);
      const audioTracks = audioStream ? audioStream.getAudioTracks().filter(t => t.readyState === "live") : [];
      const combinedStream = new MediaStream([...videoStream.getVideoTracks(), ...audioTracks]);

      const hasAudio = audioTracks.length > 0;
      const mimeCandidates = hasAudio
        ? ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm", "video/mp4"]
        : ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm", "video/mp4"];
      const mime = mimeCandidates.find(m => {
        try { return MediaRecorder.isTypeSupported(m); } catch { return false; }
      }) || "";

      recordedChunks = [];
      recorder = mime ? new MediaRecorder(combinedStream, { mimeType: mime }) : new MediaRecorder(combinedStream);
      const activeMime = recorder.mimeType || mime || "video/webm";
      const isMp4 = activeMime.includes("mp4");

      recorder.ondataavailable = e => { if (e.data && e.data.size > 0) recordedChunks.push(e.data); };
      recorder.onstop = () => {
        videoStream.getVideoTracks().forEach(t => t.stop());
        const blob = new Blob(recordedChunks, { type: isMp4 ? "video/mp4" : "video/webm" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Marvel-Shorts-${state.p1.charId}-vs-${state.p2.charId}.${isMp4 ? "mp4" : "webm"}`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        const btn = document.getElementById("btnRecord");
        if (btn) { btn.textContent = window.MGS.t("btnRecord"); btn.classList.remove("rec-on"); }
      };
      recorder.start(250);
      const btn = document.getElementById("btnRecord");
      if (btn) { btn.textContent = window.MGS.t("btnStopRec"); btn.classList.add("rec-on"); }
      setActionBand(window.MGS.t("recHint"), [{ label: hasAudio ? "REC 9:16 + SFX" : "REC 9:16", cls: "pill-ko" }]);
    } catch (err) {
      console.error("Kayıt başlatılamadı:", err);
      setActionBand(window.MGS.t("recUnsupported"), []);
    } finally {
      isStartingRec = false;
    }
  }

  function stopRecording() {
    if (recorder && recorder.state === "recording") recorder.stop();
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = window.MGS.t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => {
      el.setAttribute("placeholder", window.MGS.t(el.getAttribute("data-i18n-ph")));
    });
    const sndBtn = document.getElementById("btnSound");
    if (sndBtn) sndBtn.textContent = window.MGS.t(window.MGS.Audio.isEnabled() ? "btnSoundOn" : "btnSoundOff");
    const recBtn = document.getElementById("btnRecord");
    if (recBtn) recBtn.textContent = window.MGS.t(recorder && recorder.state === "recording" ? "btnStopRec" : "btnRecord");
    populateFilters();
    renderDerbies();
    renderRules();
    renderCustomList();
    window.MGS.Tournament.render();
    if (!state.fighting && !state.result) setActionBand(window.MGS.t("readyBand"), []);
  }

  function bindEvents() {
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });

    ["p1", "p2"].forEach(side => {
      document.getElementById(`${side}Tier`)?.addEventListener("change", e => {
        state[side].tier = e.target.value; fillCharSelect(side);
      });
      document.getElementById(`${side}Style`)?.addEventListener("change", e => {
        state[side].style = e.target.value; fillCharSelect(side);
      });
      document.getElementById(`${side}Search`)?.addEventListener("input", e => {
        state[side].q = e.target.value; fillCharSelect(side);
      });
      document.getElementById(`${side}Char`)?.addEventListener("change", e => {
        state[side].charId = e.target.value;
        const c = getAllCharacters().find(x => x.id === state[side].charId);
        state[side].formId = c ? c.forms[0].id : "";
        fillFormSelect(side);
        window.MGS.Audio.click();
      });
      document.getElementById(`${side}Form`)?.addEventListener("change", e => {
        state[side].formId = e.target.value;
        syncHudFromState();
        window.MGS.Audio.click();
      });
      document.getElementById(`${side}Mult`)?.addEventListener("input", e => {
        state[side].mult = Number(e.target.value);
        document.getElementById(`${side}MultVal`).textContent = `${state[side].mult.toFixed(1)}x`;
        syncHudFromState();
      });
    });

    document.getElementById("arenaSelect")?.addEventListener("change", e => {
      state.arenaId = e.target.value;
      updateArenaDesc();
      syncHudFromState();
      window.MGS.Audio.click();
    });

    document.getElementById("speedSelect")?.addEventListener("change", e => {
      state.speed = Number(e.target.value) || 1;
    });

    document.getElementById("btnFight")?.addEventListener("click", startBattle);
    document.getElementById("btnInstant")?.addEventListener("click", runInstant);
    document.getElementById("btnRandom")?.addEventListener("click", () => {
      const pool = getAllCharacters();
      const c1 = pool[Math.floor(Math.random() * pool.length)];
      let c2 = pool[Math.floor(Math.random() * pool.length)];
      if (pool.length > 1 && c2.id === c1.id) c2 = pool[(pool.indexOf(c1) + 1) % pool.length];
      const f1 = c1.forms[Math.floor(Math.random() * c1.forms.length)];
      const f2 = c2.forms[Math.floor(Math.random() * c2.forms.length)];
      const ar = window.MGS.ARENAS[Math.floor(Math.random() * window.MGS.ARENAS.length)];
      loadMatchIntoArena(c1.id, f1.id, c2.id, f2.id, ar.id, null);
    });
    document.getElementById("btnSwap")?.addEventListener("click", () => {
      const tmp = JSON.parse(JSON.stringify(state.p1));
      state.p1 = JSON.parse(JSON.stringify(state.p2));
      state.p2 = tmp;
      populateFilters();
      window.MGS.Audio.click();
    });
    document.getElementById("btnReset")?.addEventListener("click", () => {
      stopBattle();
      state.result = null;
      window.MGS.Effects.clear();
      syncHudFromState();
      setActionBand(window.MGS.t("readyBand"), []);
      document.getElementById("btnKoCard").disabled = true;
    });
    document.getElementById("btnShorts")?.addEventListener("click", e => {
      state.shortsMode = !state.shortsMode;
      e.currentTarget.classList.toggle("active", state.shortsMode);
      setCanvasSize();
      window.MGS.Audio.click();
    });
    document.getElementById("btnRecord")?.addEventListener("click", () => {
      if (recorder && recorder.state === "recording") stopRecording();
      else startRecording();
    });
    document.getElementById("btnKoCard")?.addEventListener("click", exportKoCard);
    document.getElementById("btnSound")?.addEventListener("click", e => {
      const on = window.MGS.Audio.toggle();
      e.currentTarget.textContent = window.MGS.t(on ? "btnSoundOn" : "btnSoundOff");
    });
    document.getElementById("btnLang")?.addEventListener("click", e => {
      window.MGS.lang = window.MGS.lang === "tr" ? "en" : "tr";
      e.currentTarget.textContent = window.MGS.lang === "tr" ? "TR / EN" : "EN / TR";
      document.documentElement.lang = window.MGS.lang;
      applyTranslations();
    });

    /* Tournament Controls */
    document.getElementById("tournFill")?.addEventListener("click", () => window.MGS.Tournament.fillRandom());
    document.getElementById("tournAddP1")?.addEventListener("click", () => window.MGS.Tournament.addEntry(state.p1.charId, state.p1.formId));
    document.getElementById("tournSimRound")?.addEventListener("click", () => window.MGS.Tournament.simRound());
    document.getElementById("tournSimAll")?.addEventListener("click", () => window.MGS.Tournament.simAll());

    /* Custom Character Form */
    document.getElementById("customForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("cName").value.trim();
      const sig = document.getElementById("cSig").value.trim();
      const msg = document.getElementById("cMsg");
      if (!name || !sig) {
        if (msg) { msg.textContent = window.MGS.t("cErrMsg"); msg.className = "form-msg err"; }
        return;
      }
      const alias = document.getElementById("cAlias").value.trim() || "Özel Savaşçı";
      const formName = document.getElementById("cForm").value.trim() || "Zirve Formu";
      const tier = document.getElementById("cTier").value;
      const style = document.getElementById("cStyle").value;
      const color = document.getElementById("cColor").value;
      const accent = document.getElementById("cAccent").value;
      const model = document.getElementById("cModel").value;
      const str = Number(document.getElementById("cStr").value);
      const spd = Number(document.getElementById("cSpd").value);
      const dur = Number(document.getElementById("cDur").value);
      const intl = Number(document.getElementById("cInt").value);
      const eng = Number(document.getElementById("cEng").value);
      const cmb = Number(document.getElementById("cCmb").value);
      const avg = Math.round((str + spd + dur + intl + eng + cmb) / 6);
      const id = "custom_" + Date.now();
      const tags = Array.from(document.querySelectorAll("input[name='cTags']:checked")).map(x => x.value);

      customChars.push({
        id,
        name: { tr: name, en: name },
        alias: { tr: alias, en: alias },
        tier, style, model, color, accent, alignment: "hero",
        tags: tags.length ? tags : ["tactical"],
        forms: [{
          id: "base",
          name: { tr: formName, en: formName },
          power: Math.max(50, Math.min(100, avg)),
          hp: Math.round(780 + avg * 10),
          stats: { str, spd, dur, int: intl, eng, cmb },
          sigMove: { tr: sig, en: sig },
          color, accent
        }]
      });
      saveCustomChars();
      if (msg) { msg.textContent = window.MGS.t("cSavedMsg"); msg.className = "form-msg ok"; }
      e.target.reset();
      renderCustomList();
      fillCharSelect("p1");
      fillCharSelect("p2");
      window.MGS.Audio.victory();
    });
  }

  function init() {
    canvas = document.getElementById("battleCanvas");
    ctx = canvas.getContext("2d");
    setCanvasSize();
    bindEvents();
    applyTranslations();
    syncHudFromState();
    renderLoop();
  }

  return { init, esc, getAllCharacters, loadMatchIntoArena };
})();

window.addEventListener("DOMContentLoaded", () => {
  window.MGS.UI.init();
});