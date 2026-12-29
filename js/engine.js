/* Marvel Güç Simülatörü v2.1 - Savaş Hesaplama, Counter & Arena Motoru */
window.MGS = window.MGS || {};

window.MGS.Engine = (function () {
  function mergeTags(char, form) {
    const set = new Set(char.tags || []);
    (form.tagsAdd || []).forEach(t => set.add(t));
    return Array.from(set);
  }

  function effectiveStats(char, form, mult, arena) {
    const tags = mergeTags(char, form);
    const s = Object.assign({}, form.stats);
    let arenaBonusActive = false;

    if (arena && arena.bonusTags) {
      const hit = tags.some(t => arena.bonusTags.includes(t));
      if (hit) {
        arenaBonusActive = true;
        Object.keys(arena.statBonus || {}).forEach(k => {
          s[k] = Math.round((s[k] || 50) * (1 + arena.statBonus[k] / 100));
        });
      }
      if (arena.id === "latveria" && char.id === "doctor_doom") {
        s.dur = Math.round(s.dur * 1.06);
      }
    }

    const m = Math.max(0.5, Math.min(2.5, Number(mult) || 1));
    const powerScore = form.power * m * (arenaBonusActive ? 1.05 : 1);
    const maxHp = Math.round(form.hp * (0.65 + 0.35 * m) * (arenaBonusActive ? 1.04 : 1));
    return {
      char, form, mult: m, tags, stats: s,
      powerScore, maxHp, arenaBonusActive
    };
  }

  function evaluateCounters(att, def, arena) {
    const rules = window.MGS.COUNTER_RULES || [];
    const triggered = [];
    let totalMult = 1;

    for (const r of rules) {
      if (att.tags.includes(r.attTag) && def.tags.includes(r.defTag)) {
        let boost = r.mult - 1;
        /* Klyntar halves fire/sonic weakness against symbiotes */
        if (arena && arena.id === "klyntar" && (r.attTag === "fire" || r.attTag === "sonic") && r.defTag === "symbiote") {
          boost *= 0.5;
        }
        triggered.push({
          id: r.id,
          label: window.MGS.loc(r.label),
          bonusPct: Math.round(boost * 100),
          desc: window.MGS.loc(r.desc)
        });
        totalMult += boost;
      }
    }
    /* Cap combined counter multiplier so battles stay fun and dramatic */
    totalMult = Math.min(1.42, totalMult);
    return { mult: totalMult, triggered };
  }

  function estimateWinChance(f1, f2, arena) {
    const c1 = evaluateCounters(f1, f2, arena);
    const c2 = evaluateCounters(f2, f1, arena);
    const score1 = f1.powerScore * Math.pow(c1.mult, 0.9) + (f1.stats.spd + f1.stats.cmb) * 0.14;
    const score2 = f2.powerScore * Math.pow(c2.mult, 0.9) + (f2.stats.spd + f2.stats.cmb) * 0.14;
    const diff = (score1 - score2) / 11;
    const p1 = 1 / (1 + Math.exp(-diff));
    return Math.max(5, Math.min(95, Math.round(p1 * 100)));
  }

  function resolveAttack(att, def, arena, turn) {
    const counter = evaluateCounters(att, def, arena);
    const dodgeChance = Math.min(0.24, Math.max(0.03, (def.stats.spd - att.stats.spd) * 0.004 + 0.06));
    const isSig = (turn % 3 === 0) || Math.random() < 0.24;
    const dodged = !isSig && Math.random() < dodgeChance;

    const atkPower = (att.stats.str * 0.42 + att.stats.eng * 0.36 + att.stats.cmb * 0.22 + att.stats.int * 0.12) * (0.72 + att.mult * 0.42);
    const defMit = (def.stats.dur * 0.52 + def.stats.int * 0.12) * 0.42;
    const critChance = 0.12 + (arena && arena.id === "battleworld" ? 0.06 : 0) + (att.stats.cmb > 90 ? 0.05 : 0);
    const isCrit = !dodged && Math.random() < critChance;

    const base = Math.max(42, (atkPower * 2.15 - defMit) * (0.86 + Math.random() * 0.30));
    let dmg = dodged ? 0 : Math.round(
      base * (isSig ? 1.46 : 1) * (isCrit ? 1.45 : 1) * counter.mult
    );

    /* Slight power-tier scaling so God Emperor Doom beats Street Punisher authentically */
    const tierDiff = att.powerScore - def.powerScore;
    if (!dodged) {
      dmg = Math.max(24, Math.round(dmg * (1 + Math.max(-0.45, Math.min(0.95, tierDiff * 0.022)))));
    }

    /* Regen check for symbiotes / Hulk / Wolverine / Deadpool */
    let healed = 0;
    if (!dodged && att.tags.includes("regen") && Math.random() < 0.35) {
      healed = Math.round(att.maxHp * (arena && arena.id === "klyntar" && att.tags.includes("symbiote") ? 0.065 : 0.038));
    }

    return {
      dmg, dodged, isCrit, isSig, healed,
      counterMult: counter.mult,
      counterLabels: counter.triggered.map(t => t.label),
      moveName: isSig ? window.MGS.loc(att.form.sigMove) : (
        window.MGS.lang === "tr" ? "Seri Kombo Darbesi" : "Flurry Strike"
      ),
      kind: pickVisualKind(att, isSig)
    };
  }

  function pickVisualKind(att, isSig) {
    const t = att.tags;
    if (t.includes("web")) return "web";
    if (t.includes("lightning")) return "lightning";
    if (t.includes("blade") && !isSig) return "slash";
    if (isSig && (t.includes("magic") || t.includes("cosmic") || t.includes("reality") || t.includes("ranged") || t.includes("psychic"))) return "sig";
    if (t.includes("ranged") || t.includes("energy_absorb") || t.includes("magic") || t.includes("psychic")) return "beam";
    if (t.includes("blade")) return "slash";
    return isSig ? "sig" : "melee";
  }

  function simulateInstant(char1, form1, m1, char2, form2, m2, arena) {
    const f1 = effectiveStats(char1, form1, m1, arena);
    const f2 = effectiveStats(char2, form2, m2, arena);
    let hp1 = f1.maxHp;
    let hp2 = f2.maxHp;
    let turn = 1;
    let mvpMove = window.MGS.loc(f1.form.sigMove);
    let mvpDmg = 0;
    const countersHit = new Set();

    while (hp1 > 0 && hp2 > 0 && turn <= 40) {
      const f1First = (f1.stats.spd + Math.random() * 18) >= (f2.stats.spd + Math.random() * 18);
      const order = f1First ? [[f1, f2, 1], [f2, f1, 2]] : [[f2, f1, 2], [f1, f2, 1]];
      for (const [att, def, side] of order) {
        if (hp1 <= 0 || hp2 <= 0) break;
        const res = resolveAttack(att, def, arena, turn);
        res.counterLabels.forEach(l => countersHit.add(l));
        if (side === 1) {
          hp2 = Math.max(0, hp2 - res.dmg);
          hp1 = Math.min(f1.maxHp, hp1 + res.healed);
        } else {
          hp1 = Math.max(0, hp1 - res.dmg);
          hp2 = Math.min(f2.maxHp, hp2 + res.healed);
        }
        if (res.dmg > mvpDmg) {
          mvpDmg = res.dmg;
          mvpMove = res.moveName;
        }
      }
      turn++;
    }

    const winnerSide = hp1 === hp2 ? 0 : (hp1 > hp2 ? 1 : 2);
    return {
      winnerSide,
      f1, f2,
      hp1, hp2,
      turns: turn - 1,
      mvpMove,
      mvpDmg,
      countersHit: Array.from(countersHit),
      arena
    };
  }

  return {
    effectiveStats,
    evaluateCounters,
    estimateWinChance,
    resolveAttack,
    simulateInstant
  };
})();
