/* Marvel Güç Simülatörü v2.1 - Dinamik Canvas Arena ve Karakter Modelleri */
window.MGS = window.MGS || {};

window.MGS.Models = (function () {
  function drawArena(ctx, w, h, arena, time) {
    const bg = arena ? arena.bg : ["#0f172a", "#1e293b", "#b91c1c"];
    const acc = arena ? arena.accent : "#facc15";
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, bg[0]);
    grad.addColorStop(0.55, bg[1]);
    grad.addColorStop(1, bg[2]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    /* Subtle comic halftone dots */
    ctx.save();
    ctx.fillStyle = "rgba(255,255,255,0.045)";
    const step = w < 800 ? 28 : 34;
    for (let y = 12; y < h * 0.72; y += step) {
      for (let x = (y % (step * 2) === 0 ? 12 : 26); x < w; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    const floorY = h * 0.76;
    const sky = arena ? arena.skyline : "city";

    ctx.save();
    if (sky === "cosmic" || sky === "bifrost") {
      for (let i = 0; i < 42; i++) {
        const sx = ((i * 197 + 31) % w);
        const sy = ((i * 97 + 19) % Math.floor(h * 0.62));
        const r = 1 + (i % 3) + Math.sin(time * 2 + i) * 0.5;
        ctx.fillStyle = i % 5 === 0 ? acc : "rgba(255,255,255,0.75)";
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.6, r), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = acc;
      ctx.globalAlpha = 0.25;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.28, w * 0.42, h * 0.11, -0.14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    if (sky === "city") {
      ctx.fillStyle = "rgba(9, 13, 24, 0.85)";
      const bw = Math.max(48, w / 16);
      for (let i = 0; i < Math.ceil(w / bw) + 1; i++) {
        const bh = 110 + ((i * 73) % 190);
        const bx = i * bw - 8;
        ctx.fillRect(bx, floorY - bh, bw - 4, bh);
        ctx.fillStyle = "rgba(250, 204, 21, 0.35)";
        for (let wy = floorY - bh + 18; wy < floorY - 22; wy += 24) {
          for (let wx = bx + 8; wx < bx + bw - 14; wx += 14) {
            if ((wx + wy + i) % 3 !== 0) ctx.fillRect(wx, wy, 6, 10);
          }
        }
        ctx.fillStyle = "rgba(9, 13, 24, 0.85)";
      }
    } else if (sky === "castle") {
      ctx.fillStyle = "rgba(10, 24, 18, 0.85)";
      ctx.beginPath();
      ctx.moveTo(0, floorY);
      ctx.lineTo(w * 0.15, floorY - 120);
      ctx.lineTo(w * 0.22, floorY - 220);
      ctx.lineTo(w * 0.28, floorY - 130);
      ctx.lineTo(w * 0.42, floorY - 260);
      ctx.lineTo(w * 0.5, floorY - 310);
      ctx.lineTo(w * 0.58, floorY - 260);
      ctx.lineTo(w * 0.72, floorY - 130);
      ctx.lineTo(w * 0.78, floorY - 220);
      ctx.lineTo(w * 0.85, floorY - 120);
      ctx.lineTo(w, floorY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(52, 211, 153, 0.28)";
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.24, Math.min(w, h) * 0.11, 0, Math.PI * 2);
      ctx.fill();
    } else if (sky === "hive") {
      ctx.strokeStyle = "rgba(255, 23, 68, 0.35)";
      ctx.lineWidth = 7;
      for (let i = 0; i < 9; i++) {
        const bx = (w / 8) * i;
        ctx.beginPath();
        ctx.moveTo(bx, floorY);
        ctx.quadraticCurveTo(bx + Math.sin(time + i) * 40, floorY - 160, bx - 25 + (i % 2) * 50, floorY - 290);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(255, 23, 68, 0.25)";
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.26, 90, 0, Math.PI * 2);
      ctx.fill();
    } else if (sky === "wakanda") {
      ctx.fillStyle = "rgba(18, 12, 42, 0.82)";
      for (let i = 0; i < 11; i++) {
        const x = (w / 10) * i;
        const th = 120 + (i % 4) * 55;
        ctx.beginPath();
        ctx.moveTo(x - 28, floorY);
        ctx.lineTo(x, floorY - th);
        ctx.lineTo(x + 28, floorY);
        ctx.fill();
        ctx.fillStyle = "rgba(192, 132, 252, 0.38)";
        ctx.fillRect(x - 2, floorY - th + 12, 4, th - 26);
        ctx.fillStyle = "rgba(18, 12, 42, 0.82)";
      }
    } else if (sky === "bifrost") {
      const rGrad = ctx.createLinearGradient(0, floorY - 20, w, floorY + 80);
      rGrad.addColorStop(0, "rgba(255,82,82,0.55)");
      rGrad.addColorStop(0.3, "rgba(255,214,0,0.55)");
      rGrad.addColorStop(0.6, "rgba(0,230,118,0.55)");
      rGrad.addColorStop(1, "rgba(56,189,248,0.65)");
      ctx.fillStyle = rGrad;
      ctx.fillRect(0, floorY - 12, w, 46);
    } else if (sky === "island") {
      ctx.fillStyle = "rgba(6, 78, 59, 0.7)";
      ctx.beginPath();
      ctx.ellipse(w * 0.5, floorY + 10, w * 0.65, 160, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(251, 191, 36, 0.3)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(w * 0.5, floorY - 10, Math.min(w, h) * 0.25, Math.PI, Math.PI * 2);
      ctx.stroke();
    } else if (sky === "arena") {
      ctx.strokeStyle = "rgba(251, 146, 60, 0.32)";
      ctx.lineWidth = 10;
      for (let i = 0; i < 12; i++) {
        const x = (w / 11) * i;
        ctx.beginPath();
        ctx.arc(x, floorY, 55, Math.PI, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();

    /* Ground platform */
    const fg = ctx.createLinearGradient(0, floorY, 0, h);
    fg.addColorStop(0, "#111827");
    fg.addColorStop(0.15, "#0b0f19");
    fg.addColorStop(1, "#030712");
    ctx.fillStyle = fg;
    ctx.fillRect(0, floorY, w, h - floorY);

    ctx.strokeStyle = acc;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    ctx.lineTo(w, floorY);
    ctx.stroke();

    /* Energy horizon glow */
    ctx.save();
    ctx.globalAlpha = 0.22 + Math.sin(time * 2.5) * 0.05;
    const glow = ctx.createRadialGradient(w * 0.5, floorY, 10, w * 0.5, floorY, w * 0.45);
    glow.addColorStop(0, acc);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, floorY - 160, w, 240);
    ctx.restore();
  }

  function drawFighter(ctx, fighter, x, y, facing, scale, anim) {
    const { char, form } = fighter;
    const color = form.color || char.color || "#d32f2f";
    const accent = form.accent || char.accent || "#ffea00";
    const model = char.model || "brawler";
    const bulky = ["hulk", "thanos", "galactus", "venom"].includes(model);
    const bodyW = bulky ? 74 : 52;
    const bob = Math.sin(anim.time * 4.2 + (facing > 0 ? 0 : 1.7)) * 5;
    const koRot = anim.ko ? -facing * 1.38 : 0;
    const koY = anim.ko ? 58 : 0;
    const hitTilt = anim.hit > 0 ? -facing * 0.18 * anim.hit : 0;
    const atkTilt = anim.atk > 0 ? facing * 0.16 * anim.atk : 0;

    ctx.save();
    ctx.translate(x, y + koY);

    /* Shadow */
    ctx.save();
    ctx.scale(1, 0.24);
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    ctx.beginPath();
    ctx.arc(0, 260, bulky ? 74 * scale : 56 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.scale(facing * scale, scale);
    ctx.rotate((koRot + hitTilt + atkTilt) * facing);
    ctx.translate(0, bob);

    /* Aura ring for cosmic / god / active hit / high power */
    const isHigh = form.power >= 92 || anim.sigGlow > 0;
    if (isHigh) {
      ctx.save();
      ctx.globalAlpha = 0.25 + anim.sigGlow * 0.4 + Math.sin(anim.time * 6) * 0.08;
      const aura = ctx.createRadialGradient(0, -68, 12, 0, -68, 108);
      aura.addColorStop(0, accent);
      aura.addColorStop(0.6, color);
      aura.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, -68, 108, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    /* Cape / Wings / Tendrils behind body */
    const hasCape = ["doom", "thor", "strange", "sentry", "magneto", "loki", "vision", "witch", "storm", "moonknight", "knull"].includes(model);
    if (hasCape) {
      ctx.save();
      const sway = Math.sin(anim.time * 5) * 14;
      ctx.fillStyle = model === "doom" || model === "loki" ? color : model === "thor" ? "#d32f2f" : accent;
      ctx.strokeStyle = "#09090b";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-18, -118);
      ctx.quadraticCurveTo(-72 + sway * 0.5, -52, -78 + sway, 16);
      ctx.lineTo(-10, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (["venom", "carnage", "knull"].includes(model)) {
      ctx.strokeStyle = color === "#eceff1" ? "#263238" : accent;
      ctx.lineWidth = 6;
      for (let t = 0; t < 4; t++) {
        const ty = -105 + t * 20;
        const wave = Math.sin(anim.time * 7 + t) * 14;
        ctx.beginPath();
        ctx.moveTo(-18, ty);
        ctx.quadraticCurveTo(-56, ty - 28 + wave, -74, ty + 8 - wave * 0.5);
        ctx.stroke();
      }
    }

    if (model === "phoenix") {
      ctx.save();
      ctx.fillStyle = "rgba(255, 193, 7, 0.55)";
      ctx.beginPath();
      ctx.moveTo(0, -82);
      ctx.quadraticCurveTo(-90, -175, -108, -70);
      ctx.quadraticCurveTo(-60, -90, 0, -56);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, -82);
      ctx.quadraticCurveTo(90, -175, 108, -70);
      ctx.quadraticCurveTo(60, -90, 0, -56);
      ctx.fill();
      ctx.restore();
    }

    /* Legs */
    ctx.strokeStyle = "#09090b";
    ctx.lineWidth = 4;
    ctx.fillStyle = color;
    ctx.fillRect(-bodyW * 0.44, -44, bodyW * 0.34, 52);
    ctx.strokeRect(-bodyW * 0.44, -44, bodyW * 0.34, 52);
    ctx.fillRect(bodyW * 0.1, -44, bodyW * 0.34, 52);
    ctx.strokeRect(bodyW * 0.1, -44, bodyW * 0.34, 52);

    /* Torso */
    ctx.fillStyle = anim.hit > 0.3 ? "#ffffff" : color;
    ctx.beginPath();
    ctx.roundRect(-bodyW * 0.52, -122, bodyW * 1.04, 84, 14);
    ctx.fill();
    ctx.stroke();

    /* Emblem / Chest Accent */
    ctx.fillStyle = accent;
    if (model === "ironman" || model === "ultron" || model === "vision" || model === "nova") {
      ctx.beginPath();
      ctx.arc(4, -92, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#09090b";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    } else if (model === "spider" || model === "miles" || model === "venom") {
      ctx.beginPath();
      ctx.moveTo(2, -104);
      ctx.lineTo(14, -84);
      ctx.lineTo(2, -74);
      ctx.lineTo(-10, -84);
      ctx.closePath();
      ctx.fill();
    } else if (model === "punisher") {
      ctx.beginPath();
      ctx.arc(2, -92, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-6, -86, 16, 10);
    } else if (model === "sentry") {
      ctx.font = "900 26px 'Rubik', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("S", 2, -76);
    } else {
      ctx.fillRect(-bodyW * 0.38, -104, bodyW * 0.76, 14);
    }

    /* Belt */
    ctx.fillStyle = accent;
    ctx.fillRect(-bodyW * 0.5, -52, bodyW, 12);
    ctx.strokeRect(-bodyW * 0.5, -52, bodyW, 12);

    /* Forward Attacking Arm */
    ctx.save();
    ctx.translate(bodyW * 0.44, -102);
    ctx.rotate(anim.atk > 0 ? -0.35 : 0.25);
    ctx.fillStyle = anim.hit > 0.3 ? "#ffffff" : color;
    ctx.beginPath();
    ctx.roundRect(0, -10, 44, 22, 9);
    ctx.fill();
    ctx.stroke();

    /* Iconic weapons */
    if (model === "thor") {
      ctx.fillStyle = "#5d4037";
      ctx.fillRect(36, -6, 10, 32);
      ctx.fillStyle = "#b0bec5";
      ctx.fillRect(28, -28, 30, 22);
      ctx.strokeRect(28, -28, 30, 22);
    } else if (model === "cap") {
      ctx.fillStyle = "#d32f2f";
      ctx.beginPath(); ctx.arc(46, 0, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#eceff1";
      ctx.beginPath(); ctx.arc(46, 0, 19, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1565c0";
      ctx.beginPath(); ctx.arc(46, 0, 10, 0, Math.PI * 2); ctx.fill();
    } else if (model === "wolverine" || model === "panther") {
      ctx.strokeStyle = model === "panther" ? accent : "#eceff1";
      ctx.lineWidth = 4;
      for (let c = -6; c <= 6; c += 6) {
        ctx.beginPath();
        ctx.moveTo(42, c);
        ctx.lineTo(74, c - 4);
        ctx.stroke();
      }
    } else if (model === "knull" || model === "blade" || model === "deadpool") {
      ctx.fillStyle = model === "knull" ? "#ff1744" : "#cfd8dc";
      ctx.beginPath();
      ctx.moveTo(42, -5);
      ctx.lineTo(98, -14);
      ctx.lineTo(92, 4);
      ctx.lineTo(42, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (model === "thanos") {
      ctx.fillStyle = "#ffd600";
      ctx.beginPath(); ctx.roundRect(30, -14, 24, 28, 6); ctx.fill(); ctx.stroke();
      ["#00e5ff", "#ff1744", "#d500f9", "#00e676"].forEach((sc, idx) => {
        ctx.fillStyle = sc;
        ctx.beginPath(); ctx.arc(36 + (idx % 2) * 10, -5 + Math.floor(idx / 2) * 10, 3, 0, Math.PI * 2); ctx.fill();
      });
    } else if (model === "ghostrider") {
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(42, 0);
      ctx.quadraticCurveTo(68, -22, 88, 12);
      ctx.stroke();
    }
    ctx.restore();

    /* Head / Helmet / Hood */
    const headR = bulky ? 25 : 22;
    ctx.fillStyle = anim.hit > 0.3 ? "#ffffff" : (model === "ghostrider" ? "#f5f5f5" : model === "doom" ? "#cfd8dc" : color);
    ctx.beginPath();
    ctx.arc(0, -148, headR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    /* Special head silhouettes */
    if (model === "doom") {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(-2, -150, headR + 4, Math.PI * 0.68, Math.PI * 2.15);
      ctx.lineTo(headR - 2, -168);
      ctx.lineTo(-headR - 6, -124);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (model === "galactus") {
      ctx.fillStyle = color;
      ctx.fillRect(-38, -172, 14, 38); ctx.strokeRect(-38, -172, 14, 38);
      ctx.fillRect(24, -172, 14, 38); ctx.strokeRect(24, -172, 14, 38);
    } else if (model === "loki" || model === "magneto" || model === "witch") {
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.moveTo(-14, -166);
      ctx.lineTo(-28, -206);
      ctx.lineTo(-4, -170);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(12, -166);
      ctx.lineTo(30, -204);
      ctx.lineTo(6, -170);
      ctx.fill();
    } else if (model === "ghostrider") {
      ctx.fillStyle = accent;
      for (let f = -16; f <= 16; f += 8) {
        ctx.beginPath();
        ctx.moveTo(f - 6, -164);
        ctx.quadraticCurveTo(f, -198 - Math.sin(anim.time * 12 + f) * 10, f + 6, -164);
        ctx.fill();
      }
    } else if (model === "wolverine") {
      ctx.fillStyle = "#09090b";
      ctx.beginPath();
      ctx.moveTo(-10, -158); ctx.lineTo(-26, -184); ctx.lineTo(-2, -168); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(10, -158); ctx.lineTo(28, -184); ctx.lineTo(4, -168); ctx.fill();
    }

    /* Eyes / Visor */
    if (model === "cyclops") {
      ctx.fillStyle = accent;
      ctx.fillRect(2, -154, 18, 8);
      ctx.strokeRect(2, -154, 18, 8);
    } else if (model === "spider" || model === "miles" || model === "deadpool" || model === "venom") {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#09090b";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(10, -150, 9, 5, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = ["doom", "thor", "storm", "sentry", "knull", "phoenix", "psychic", "ultron", "ironman", "nova", "capmarvel"].includes(model)
        ? accent : "#ffffff";
      ctx.beginPath();
      ctx.arc(10, -150, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    /* Psychic rings for telepaths */
    if (model === "psychic" || model === "strange") {
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(12, -148, 34 + Math.sin(anim.time * 6) * 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    /* Silver Surfer board */
    if (model === "surfer") {
      ctx.fillStyle = "#eceff1";
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 12, 68, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  return { drawArena, drawFighter };
})();
