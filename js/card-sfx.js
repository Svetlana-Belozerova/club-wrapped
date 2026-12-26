/* =====================================================================
 * Процедурный звук для 3D-карточек Club Wrapped 2026 (Web Audio API)
 * Без внешних mp3-файлов. Архитектура по спецификации social-group-club.
 * ===================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'dns_club_wrapped_sfx_muted';

  let audioCtx = null;
  let masterBus = null;
  let reverbNode = null;
  let compressor = null;
  let noiseBuffer = null;

  const REVEAL_CHORDS = {
    common: [261.63, 329.63, 392.0, 523.25],
    rare: [293.66, 369.99, 440.0, 587.33],
    epic: [329.63, 415.3, 493.88, 659.25, 783.99],
    legendary: [261.63, 329.63, 392.0, 493.88, 587.33, 783.99],
    locked: [220.0, 261.63, 329.63],
  };

  function isMuted() {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  }

  function setMuted(muted) {
    try {
      localStorage.setItem(STORAGE_KEY, muted ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }

  function toggleMuted() {
    const next = !isMuted();
    setMuted(next);
    if (!next) {
      unlock();
      playToggleConfirm();
    }
    return next;
  }

  function ensureContext() {
    if (audioCtx) return audioCtx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;

    audioCtx = new AC();
    compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.004;
    compressor.release.value = 0.16;
    compressor.connect(audioCtx.destination);

    masterBus = audioCtx.createGain();
    masterBus.gain.value = 0.82;

    const dry = audioCtx.createGain();
    dry.gain.value = 0.78;
    masterBus.connect(dry);
    dry.connect(compressor);

    // Синтезированная реверберация (хвост 2.1s)
    reverbNode = audioCtx.createConvolver();
    const len = Math.floor(audioCtx.sampleRate * 2.1);
    const ir = audioCtx.createBuffer(2, len, audioCtx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const decay = Math.pow(1 - i / len, 2.6);
        data[i] = (Math.random() * 2 - 1) * decay;
      }
    }
    reverbNode.buffer = ir;

    const wet = audioCtx.createGain();
    wet.gain.value = 0.42;
    masterBus.connect(reverbNode);
    reverbNode.connect(wet);
    wet.connect(compressor);

    // Общий буфер шума
    const nLen = Math.floor(audioCtx.sampleRate * 1.2);
    noiseBuffer = audioCtx.createBuffer(1, nLen, audioCtx.sampleRate);
    const nd = noiseBuffer.getChannelData(0);
    for (let i = 0; i < nLen; i++) nd[i] = Math.random() * 2 - 1;

    return audioCtx;
  }

  function unlock() {
    const ctx = ensureContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  function playToggleConfirm() {
    if (isMuted()) return;
    const ctx = ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1046.5, now); // C6
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.11, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(g);
    g.connect(masterBus);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  function createSession() {
    const ctx = ensureContext();
    if (!ctx || isMuted()) {
      return {
        playSummon() {},
        playAnticipation() {},
        playReveal() {},
        stop() {},
      };
    }

    const sessionGain = ctx.createGain();
    sessionGain.gain.value = 1.0;
    sessionGain.connect(masterBus);
    let stopped = false;

    function playWhoosh(startFreq, endFreq, dur, vol, q = 1.4) {
      if (stopped || isMuted() || !noiseBuffer) return;
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = q;
      filter.frequency.setValueAtTime(startFreq, now);
      filter.frequency.exponentialRampToValueAtTime(endFreq, now + dur);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(vol, now + dur * 0.25);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      src.connect(filter);
      filter.connect(g);
      g.connect(sessionGain);
      src.start(now);
      src.stop(now + dur + 0.03);
    }

    function playTone(freq, startOffset, dur, vol, type = 'triangle') {
      if (stopped || isMuted()) return;
      const t = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(sessionGain);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    }

    return {
      playSummon(quickReveal) {
        if (stopped || isMuted()) return;
        playWhoosh(420, 1480, quickReveal ? 0.26 : 0.42, quickReveal ? 0.1 : 0.14, 1.8);
        const notes = quickReveal ? [783.99, 987.77] : [783.99, 987.77, 1174.66]; // G5, B5, D6
        notes.forEach((f, i) => playTone(f, i * 0.055, 0.28, 0.045, 'sine'));
      },

      playAnticipation() {
        if (stopped || isMuted()) return;
        playWhoosh(900, 380, 0.26, 0.06, 2.2);
        playTone(392.0, 0.0, 0.24, 0.032, 'sine');
        playTone(587.33, 0.08, 0.24, 0.028, 'sine');
      },

      playReveal(card, isUnlockMode) {
        if (stopped || isMuted()) return;
        const rarity = (card && card.rarity) || 'common';
        const boost = isUnlockMode ? 1.1 : 1.0;
        const now = ctx.currentTime;

        // 1. Щелчок карточки (highpass noise 18ms)
        if (noiseBuffer) {
          const click = ctx.createBufferSource();
          click.buffer = noiseBuffer;
          const hp = ctx.createBiquadFilter();
          hp.type = 'highpass';
          hp.frequency.value = 1800;
          const cg = ctx.createGain();
          cg.gain.setValueAtTime(0.08 * boost, now);
          cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);
          click.connect(hp);
          hp.connect(cg);
          cg.connect(sessionGain);
          click.start(now);
          click.stop(now + 0.03);
        }

        // 2. Shimmer whoosh
        playWhoosh(900, 3600, 0.52, 0.085 * boost, 1.5);

        // 3. Аккорд по редкости
        const chord = REVEAL_CHORDS[rarity] || REVEAL_CHORDS.common;
        chord.forEach((f, idx) => {
          playTone(f, idx * 0.032, 0.85, (0.05 / Math.sqrt(chord.length)) * boost, 'triangle');
        });

        // 4. Верхние колокольчики
        const bells = rarity === 'legendary' ? 5 : rarity === 'epic' ? 4 : rarity === 'rare' ? 3 : 2;
        for (let i = 0; i < bells; i++) {
          const bf = chord[chord.length - 1] * (i % 2 === 0 ? 2 : 1.5);
          playTone(bf, 0.06 + i * 0.075, 0.55, 0.024 * boost, 'sine');
        }
      },

      stop() {
        if (stopped) return;
        stopped = true;
        try {
          const now = ctx.currentTime;
          sessionGain.gain.cancelScheduledValues(now);
          sessionGain.gain.setValueAtTime(Math.max(0.0001, sessionGain.gain.value), now);
          sessionGain.gain.linearRampToValueAtTime(0.0001, now + 0.095);
          setTimeout(() => {
            try { sessionGain.disconnect(); } catch { /* noop */ }
          }, 120);
        } catch {
          // noop
        }
      },
    };
  }

  window.WrappedCardSFX = {
    isMuted,
    setMuted,
    toggleMuted,
    unlock,
    createSession,
    playToggleConfirm,
  };
})();
