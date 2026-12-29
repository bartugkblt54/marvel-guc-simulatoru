/* Marvel Güç Simülatörü v2.1 - Parçacık, Işın, Şok Dalgası & Pop-up Efekt Motoru */
window.MGS = window.MGS || {};

window.MGS.Effects = (function () {
  const particles = [];
  const projectiles = [];
  const popups = [];
  const shockwaves = [];
  const bolts = [];
  let shake = 0;
  let flashAlpha = 0;
  let flashColor = "#ffffff";

  function clear() {
    particles.length = 0;
    projectiles.length = 0;
    popups.length = 0;
    shockwaves.length = 0;
    bolts.length = 0;
    shake = 0;
    flashAlpha = 0;
  }

  function addShake(amount) {
    shake = Math.min(28, Math.max(shake, amount));
  }

  function addFlash(color, alpha) {
    flashColor = color || "#ffffff";
    flashAlpha = Math.max(flashAlpha, alpha || 0.35);
  }

  function spawnBurst(x, y, color, count, speed) {
    const n = count || 18;
    const spd = speed || 7;
    for (let i = 0; i < n; i++) {
      const ang = Math.random() * Math.PI * 2;
      const v = (0.35 + Math.random() * 0.9) * spd;
      particles.push({
        x, y,
        vx: Math.cos(ang) * v,
        vy: Math.sin(ang) * v - 1.2,
        r: 2.5 + Math.random() * 4.5,
        color,
        life: 1,
        decay: 0.025 + Math.random() * 0.028,
        gravity: 0.14
      });
    }
  }

  function spawnShockwave(x, y, color, maxR) {
    shockwaves.push({
      x, y, color: color || "#ffd600",
      r: 12, maxR: maxR || 150, life: 1, width: 10
    });
  }

  function spawnPopup(x, y, text, color, scale, isBurst) {
    popups.push({
      x, y,
      text: window.MGS.upper(text),
      color: color || "#ffea00",
      scale: scale || 1,
      life: 1,
      vy: -1.6,
      rot: (Math.random() - 0.5) * 0.18,
      isBurst: Boolean(isBurst)
    });
  }

  function spawnLightning(x1, y1, x2, y2, color) {
    const segs = 10;
    const pts = [{ x: x1, y: y1 }];
    for (let i = 1; i < segs; i++) {
      const t = i / segs;
      pts.push({
        x: x1 + (x2 - x1) * t + (Math.random() - 0.5) * 38,
        y: y1 + (y2 - y1) * t + (Math.random() - 0.5) * 44
      });
    }
    pts.push({ x: x2, y: y2 });
    bolts.push({ pts, color: color || "#40c4ff", life: 1 });
  }

  function spawnBeam(x1, y1, x2, y2, color, accent, kind) {
    projectiles.push({
      x1, y1, x2, y2,
      color: color || "#ff5252",
      accent: accent || "#ffea00",
      kind: kind || "beam",
      life: 1,
      width: kind === "sig" ? 28 : 14
    });
  }

  function update() {
    shake *= 0.86;
    if (shake < 0.3) shake = 0;
    flashAlpha *= 0.85;
    if (flashAlpha < 0.01) flashAlpha = 0;

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.life -= p.decay;
      if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const s = shockwaves[i];
      s.r += (s.maxR - s.r) * 0.22;
      s.life -= 0.05;
      if (s.life <= 0) shockwaves.splice(i, 1);
    }

    for (let i = projectiles.length - 1; i >= 0; i--) {
      const pr = projectiles[i];
      pr.life -= pr.kind === "sig" ? 0.042 : 0.065;
      if (pr.life <= 0) projectiles.splice(i, 1);
    }

    for (let i = bolts.length - 1; i >= 0; i--) {
      bolts[i].life -= 0.07;
      if (bolts[i].life <= 0) bolts.splice(i, 1);
    }

    for (let i = popups.length - 1; i >= 0; i--) {
      const pp = popups[i];
      pp.y += pp.vy;
      pp.vy *= 0.96;
      pp.life -= 0.022;
      if (pp.life <= 0) popups.splice(i, 1);
    }
  }

  function drawStarburst(ctx, x, y, r, color, spikes) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    const n = spikes || 10;
    for (let i = 0; i < n * 2; i++) {
      const rad = i % 2 === 0 ? r : r * 0.56;
      const a = (i * Math.PI) / n;
      const px = Math.cos(a) * rad * 1.45;
      const py = Math.sin(a) * rad * 0.72;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#09090b";
    ctx.stroke();
    ctx.restore();
  }

  function draw(ctx, w, h) {
    /* Beams / Webs / Slashes */
    for (const pr of projectiles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pr.life);
      if (pr.kind === "web") {
        ctx.strokeStyle = "#f8fafc";
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 6]);
        ctx.beginPath();
        ctx.moveTo(pr.x1, pr.y1);
        ctx.lineTo(pr.x2, pr.y2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = pr.accent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pr.x1, pr.y1 - 8);
        ctx.lineTo(pr.x2, pr.y2 + 6);
        ctx.stroke();
      } else if (pr.kind === "slash") {
        const cx = (pr.x1 + pr.x2) * 0.5;
        const cy = (pr.y1 + pr.y2) * 0.5;
        ctx.strokeStyle = pr.accent;
        ctx.lineWidth = 10 * pr.life;
        for (let k = -1; k <= 1; k++) {
          ctx.beginPath();
          ctx.arc(pr.x2 + k * 14, pr.y2 + k * 8, 56, -1.2, 0.85);
          ctx.stroke();
        }
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3 * pr.life;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 30);
        ctx.lineTo(pr.x2 + 25, pr.y2 + 35);
        ctx.stroke();
      } else {
        ctx.lineCap = "round";
        ctx.strokeStyle = pr.color;
        ctx.lineWidth = (pr.width + 18) * pr.life;
        ctx.beginPath();
        ctx.moveTo(pr.x1, pr.y1);
        ctx.lineTo(pr.x2, pr.y2);
        ctx.stroke();

        ctx.strokeStyle = pr.accent;
        ctx.lineWidth = pr.width * pr.life;
        ctx.beginPath();
        ctx.moveTo(pr.x1, pr.y1);
        ctx.lineTo(pr.x2, pr.y2);
        ctx.stroke();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = Math.max(2, pr.width * 0.4 * pr.life);
        ctx.beginPath();
        ctx.moveTo(pr.x1, pr.y1);
        ctx.lineTo(pr.x2, pr.y2);
        ctx.stroke();
      }
      ctx.restore();
    }

    /* Lightning Bolts */
    for (const b of bolts) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, b.life);
      ctx.lineJoin = "round";
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 9 * b.life;
      ctx.beginPath();
      b.pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3 * b.life;
      ctx.stroke();
      ctx.restore();
    }

    /* Shockwaves */
    for (const s of shockwaves) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, s.life * 0.9);
      ctx.strokeStyle = s.color;
      ctx.lineWidth = Math.max(2, s.width * s.life);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    /* Particles */
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    /* Comic Onomatopoeia Popups */
    for (const pp of popups) {
      ctx.save();
      const alpha = Math.min(1, pp.life * 1.45);
      const pop = pp.life > 0.82 ? 1 + (1 - pp.life) * 2.1 : 1;
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.translate(pp.x, pp.y);
      ctx.rotate(pp.rot);
      ctx.scale(pp.scale * pop, pp.scale * pop);
      if (pp.isBurst) {
        drawStarburst(ctx, 0, 0, 52, "#e53935", 11);
      }
      const fontSize = pp.isBurst ? 34 : 26;
      ctx.font = `900 ${fontSize}px 'Rubik', system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.miterLimit = 2;
      ctx.lineWidth = pp.isBurst ? 8 : 6;
      ctx.strokeStyle = "#09090b";
      ctx.strokeText(pp.text, 0, 0);
      ctx.fillStyle = pp.color;
      ctx.fillText(pp.text, 0, 0);
      ctx.restore();
    }

    /* Screen flash */
    if (flashAlpha > 0) {
      ctx.save();
      ctx.globalAlpha = flashAlpha;
      ctx.fillStyle = flashColor;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
  }

  return {
    clear, update, draw, addShake, addFlash,
    spawnBurst, spawnShockwave, spawnPopup, spawnLightning, spawnBeam,
    getShake: () => shake
  };
})();
