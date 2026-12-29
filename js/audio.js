/* Marvel Güç Simülatörü v2.1 - Web Audio API Ses Motoru */
window.MGS = window.MGS || {};

window.MGS.Audio = (function () {
  let ctx = null;
  let masterGain = null;
  let recordDest = null;
  let keepAliveSrc = null;
  let enabled = true;

  function initCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = 1;
      masterGain.connect(ctx.destination);
      if (typeof ctx.createMediaStreamDestination === "function") {
        recordDest = ctx.createMediaStreamDestination();
        masterGain.connect(recordDest);
        /* Sessiz anlarda kayıtta ses izinin kesilmemesi için sessiz akış */
        if (typeof ctx.createConstantSource === "function") {
          try {
            keepAliveSrc = ctx.createConstantSource();
            keepAliveSrc.offset.value = 0;
            keepAliveSrc.connect(recordDest);
            keepAliveSrc.start();
          } catch {}
        }
      }
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function ensureCtx() {
    if (!enabled) return null;
    return initCtx();
  }

  function tone(freq, dur, type, vol, slideTo) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(25, slideTo), now + dur);
    gain.gain.setValueAtTime(vol || 0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(masterGain || c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function noise(dur, vol, cutoff) {
    const c = ensureCtx();
    if (!c) return;
    const len = Math.floor(c.sampleRate * dur);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const filter = c.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cutoff || 1600;
    const gain = c.createGain();
    gain.gain.setValueAtTime(vol || 0.15, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain || c.destination);
    src.start();
  }

  return {
    isEnabled: () => enabled,
    toggle: () => { enabled = !enabled; return enabled; },
    unlock: () => { ensureCtx(); },
    prepareRecording: () => {
      const c = initCtx();
      if (!c) return Promise.resolve(null);
      const ready = c.state === "suspended"
        ? Promise.race([
            c.resume().catch(() => {}),
            new Promise(resolve => setTimeout(resolve, 400))
          ])
        : Promise.resolve();
      return ready.then(() => (recordDest ? recordDest.stream : null));
    },
    click: () => tone(520, 0.05, "square", 0.04, 340),
    punch: () => {
      noise(0.11, 0.20, 900);
      tone(150, 0.12, "triangle", 0.22, 42);
    },
    slash: () => {
      noise(0.14, 0.18, 3200);
      tone(780, 0.10, "sawtooth", 0.08, 180);
    },
    beam: () => {
      tone(220, 0.28, "sawtooth", 0.12, 880);
      tone(110, 0.30, "sine", 0.10, 440);
      noise(0.22, 0.09, 2400);
    },
    thunder: () => {
      noise(0.32, 0.26, 2800);
      tone(260, 0.25, "sawtooth", 0.11, 55);
    },
    crit: () => {
      noise(0.16, 0.26, 1500);
      tone(180, 0.18, "sawtooth", 0.18, 52);
      setTimeout(() => tone(660, 0.12, "triangle", 0.10, 990), 55);
    },
    counter: () => {
      tone(520, 0.09, "square", 0.09, 780);
      setTimeout(() => tone(780, 0.14, "square", 0.09, 1170), 65);
    },
    dodge: () => {
      tone(420, 0.09, "sine", 0.07, 190);
    },
    heal: () => {
      tone(440, 0.14, "sine", 0.07, 660);
      setTimeout(() => tone(660, 0.16, "sine", 0.07, 880), 90);
    },
    ko: () => {
      noise(0.45, 0.30, 1200);
      tone(160, 0.55, "sawtooth", 0.22, 34);
      setTimeout(() => tone(120, 0.45, "triangle", 0.18, 28), 120);
    },
    victory: () => {
      [523, 659, 784, 1046].forEach((f, idx) => {
        setTimeout(() => tone(f, idx === 3 ? 0.45 : 0.16, "triangle", 0.12), idx * 105);
      });
    }
  };
})();