/* =====================================================================
 * 3D-физика, GSAP-таймлайн раскрытия (4 фазы), голография, dual Canvas
 * и drag-to-swipe для Club Wrapped 2026.
 * Перенесено по спецификации из social-group-club.
 * ===================================================================== */
(function () {
  'use strict';

  const CARD_THEMES = {
    amber: {
      accent: '#f8815c',
      border: 'rgba(255, 209, 102, 0.58)',
      glowRgb: '255, 190, 59',
      beamRgb: '255, 122, 24',
      beam: [255, 148, 56],
      glow: [255, 190, 59],
      sparkle: [255, 244, 210],
      rim: 'linear-gradient(135deg, #ffd166, #ff7a18, #fb7185, #ffd166)',
      flash: 'rgba(255, 224, 150, 0.92)',
      frameBg: 'linear-gradient(116.72deg, rgb(36, 25, 42) 0%, rgb(18, 16, 30) 39.29%, rgb(29, 21, 16) 71.43%)',
      chipBg: 'rgba(255, 255, 255, 0.42)',
    },
    coral: {
      accent: '#f8815c',
      border: 'rgba(248, 129, 92, 0.58)',
      glowRgb: '248, 129, 92',
      beamRgb: '255, 160, 100',
      beam: [255, 148, 86],
      glow: [248, 129, 92],
      sparkle: [255, 240, 220],
      rim: 'linear-gradient(135deg, #f8815c, #ffd166, #fb7185, #f8815c)',
      flash: 'rgba(255, 218, 190, 0.92)',
      frameBg: 'linear-gradient(116.72deg, rgb(36, 25, 42) 0%, rgb(18, 16, 30) 39.29%, rgb(29, 21, 16) 71.43%)',
      chipBg: 'rgba(255, 255, 255, 0.42)',
    },
    violet: {
      accent: '#c4b5fd',
      border: 'rgba(196, 181, 253, 0.58)',
      glowRgb: '167, 139, 250',
      beamRgb: '124, 58, 237',
      beam: [167, 139, 250],
      glow: [124, 58, 237],
      sparkle: [237, 233, 254],
      rim: 'linear-gradient(135deg, #c4b5fd, #8b5cf6, #ec4899, #38bdf8)',
      flash: 'rgba(216, 198, 255, 0.92)',
      frameBg: 'linear-gradient(116.72deg, rgb(30, 22, 53) 0%, rgb(15, 16, 34) 39.29%, rgb(26, 18, 46) 71.43%)',
      chipBg: 'rgba(255, 255, 255, 0.42)',
    },
    cyan: {
      accent: '#67e8f9',
      border: 'rgba(103, 232, 249, 0.58)',
      glowRgb: '34, 211, 238',
      beamRgb: '56, 189, 248',
      beam: [56, 189, 248],
      glow: [34, 211, 238],
      sparkle: [207, 250, 254],
      rim: 'linear-gradient(135deg, #67e8f9, #3b82f6, #a78bfa, #34d399)',
      flash: 'rgba(186, 245, 255, 0.92)',
      frameBg: 'linear-gradient(116.72deg, rgb(13, 34, 51) 0%, rgb(11, 18, 32) 39.29%, rgb(16, 30, 44) 71.43%)',
      chipBg: 'rgba(255, 255, 255, 0.42)',
    },
    crimson: {
      accent: '#fda4af',
      border: 'rgba(253, 164, 175, 0.58)',
      glowRgb: '244, 63, 94',
      beamRgb: '239, 68, 68',
      beam: [251, 113, 133],
      glow: [244, 63, 94],
      sparkle: [255, 228, 230],
      rim: 'linear-gradient(135deg, #fda4af, #f43f5e, #fb923c, #c084fc)',
      flash: 'rgba(255, 200, 210, 0.92)',
      frameBg: 'linear-gradient(116.72deg, rgb(43, 19, 29) 0%, rgb(20, 14, 24) 39.29%, rgb(35, 17, 23) 71.43%)',
      chipBg: 'rgba(255, 255, 255, 0.42)',
    },
    emerald: {
      accent: '#86efac',
      border: 'rgba(134, 239, 172, 0.58)',
      glowRgb: '52, 211, 153',
      beamRgb: '16, 185, 129',
      beam: [74, 222, 128],
      glow: [16, 185, 129],
      sparkle: [220, 252, 231],
      rim: 'linear-gradient(135deg, #86efac, #10b981, #22d3ee, #fde047)',
      flash: 'rgba(187, 247, 208, 0.92)',
      frameBg: 'linear-gradient(116.72deg, rgb(15, 38, 32) 0%, rgb(11, 20, 26) 39.29%, rgb(18, 33, 27) 71.43%)',
      chipBg: 'rgba(255, 255, 255, 0.42)',
    },
    legendary: {
      accent: '#fde047',
      border: 'rgba(253, 224, 71, 0.58)',
      glowRgb: '250, 204, 21',
      beamRgb: '249, 115, 22',
      beam: [253, 224, 71],
      glow: [249, 115, 22],
      sparkle: [254, 249, 195],
      rim: 'linear-gradient(135deg, #fde047, #ff7a18, #f472b6, #38bdf8, #fde047)',
      flash: 'rgba(255, 245, 190, 0.96)',
      frameBg: 'linear-gradient(116.72deg, rgb(45, 30, 16) 0%, rgb(23, 18, 38) 39.29%, rgb(36, 24, 32) 71.43%)',
      chipBg: 'rgba(255, 255, 255, 0.42)',
    },
    slate: {
      accent: '#cbd5e1',
      border: 'rgba(203, 213, 225, 0.58)',
      glowRgb: '148, 163, 184',
      beamRgb: '100, 116, 139',
      beam: [148, 163, 184],
      glow: [100, 116, 139],
      sparkle: [226, 232, 240],
      rim: 'linear-gradient(135deg, #cbd5e1, #64748b, #94a3b8)',
      flash: 'rgba(226, 232, 240, 0.72)',
      frameBg: 'linear-gradient(116.72deg, rgb(27, 34, 48) 0%, rgb(16, 20, 31) 39.29%, rgb(21, 26, 38) 71.43%)',
      chipBg: 'rgba(255, 255, 255, 0.42)',
    },
  };

  const HOLO_BY_RARITY = {
    locked: 0.12,
    common: 0.48,
    rare: 0.62,
    epic: 0.74,
    legendary: 0.88,
  };

  function clamp(val, min, max) {
    return val < min ? min : val > max ? max : val;
  }

  function rgba(rgb, a) {
    return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${clamp(a, 0, 1).toFixed(4)})`;
  }

  function easeOutCubic(t) {
    const inv = 1 - clamp(t, 0, 1);
    return 1 - inv * inv * inv;
  }

  function applyTheme(cardEl, themeKey) {
    const theme = CARD_THEMES[themeKey] || CARD_THEMES.amber;
    if (!cardEl) return theme;
    cardEl.style.setProperty('--card-accent', theme.accent);
    cardEl.style.setProperty('--card-border', theme.border || theme.accent);
    cardEl.style.setProperty('--card-glow-rgb', theme.glowRgb);
    cardEl.style.setProperty('--card-beam-rgb', theme.beamRgb);
    cardEl.style.setProperty('--card-rim', theme.rim);
    cardEl.style.setProperty('--card-flash', theme.flash);
    cardEl.style.setProperty('--card-frame-bg', theme.frameBg);
    cardEl.style.setProperty('--card-chip-bg', theme.chipBg);
    return theme;
  }

  function drawFourPointStar(ctx, x, y, outerR, innerR, rot, alpha, colorRgb) {
    if (alpha <= 0.005 || outerR <= 0.3) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    const haloR = outerR * 2.1;
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, haloR);
    halo.addColorStop(0, rgba(colorRgb, alpha * 0.65));
    halo.addColorStop(0.45, rgba(colorRgb, alpha * 0.18));
    halo.addColorStop(1, rgba(colorRgb, 0));
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, haloR, 0, Math.PI * 2);
    ctx.fill();

    const c = innerR * 0.25;
    ctx.beginPath();
    ctx.moveTo(0, -outerR);
    ctx.quadraticCurveTo(c, -c, outerR, 0);
    ctx.quadraticCurveTo(c, c, 0, outerR);
    ctx.quadraticCurveTo(-c, c, -outerR, 0);
    ctx.quadraticCurveTo(-c, -c, 0, -outerR);
    ctx.closePath();

    ctx.fillStyle = `rgba(255,255,255,${clamp(alpha * 0.96, 0, 1).toFixed(4)})`;
    ctx.fill();

    const coreR = Math.max(0.8, outerR * 0.22);
    ctx.beginPath();
    ctx.arc(0, 0, coreR, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${clamp(alpha, 0, 1).toFixed(4)})`;
    ctx.fill();

    ctx.restore();
  }

  function mount(opts) {
    const {
      backdrop,
      stage,
      rig,
      card,
      washEl,
      award = {},
      isUnlockMode = false,
      quickReveal = false,
      startBack = false,
      introStar = false,
      onSwipeNext,
      onSwipePrev,
      onCardTap,
    } = opts;

    const theme = applyTheme(card, award.theme || 'amber');
    const rarity = award.rarity || 'common';
    if (card) {
      card.setAttribute('data-rarity', award.earned === false ? 'locked' : rarity);
    }
    const holoScale = award.earned === false ? 0.12 : (HOLO_BY_RARITY[rarity] ?? 0.48);
    const gsap = window.gsap;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sfx = window.WrappedCardSFX ? window.WrappedCardSFX.createSession() : {
      playSummon() {},
      playAnticipation() {},
      playReveal() {},
      stop() {},
    };

    let destroyed = false;
    let isBackShown = !!startBack;

    // Создаём два high-DPI Canvas (bg и fg)
    const bgCanvas = document.createElement('canvas');
    bgCanvas.className = 'award-fx-canvas is-bg';
    bgCanvas.setAttribute('aria-hidden', 'true');

    const fgCanvas = document.createElement('canvas');
    fgCanvas.className = 'award-fx-canvas is-fg';
    fgCanvas.setAttribute('aria-hidden', 'true');

    backdrop.appendChild(bgCanvas);
    backdrop.appendChild(fgCanvas);

    const bgCtx = bgCanvas.getContext('2d');
    const fgCtx = fgCanvas.getContext('2d');

    let vw = window.innerWidth || 1280;
    let vh = window.innerHeight || 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const cardRectState = { cx: vw * 0.5, cy: vh * 0.5, hw: 204, hh: 304 };

    function updateCardMetrics() {
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width > 10 && rect.height > 10) {
        cardRectState.cx = rect.left + rect.width * 0.5;
        cardRectState.cy = rect.top + rect.height * 0.5;
        cardRectState.hw = rect.width * 0.5;
        cardRectState.hh = rect.height * 0.5;
      }
    }

    function resizeCanvases() {
      vw = window.innerWidth || 1280;
      vh = window.innerHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      [bgCanvas, fgCanvas].forEach((c) => {
        c.width = Math.round(vw * dpr);
        c.height = Math.round(vh * dpr);
      });
      updateCardMetrics();
    }

    resizeCanvases();

    // 48 фоновых частиц звёздной пыли
    const stardust = Array.from({ length: 48 }, () => ({
      x: Math.random() * vw,
      y: Math.random() * vh,
      vx: (Math.random() - 0.35) * 9,
      vy: -(4 + Math.random() * 11),
      r: 0.8 + Math.random() * 1.7,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 1.0 + Math.random() * 2.2,
      swayFreq: 0.4 + Math.random() * 0.9,
      isGlint: Math.random() < 0.25,
      baseAlpha: 0.16 + Math.random() * 0.36,
    }));

    const shockwaves = [];
    const tickBursts = [];
    const orbs = [];
    const flashBlooms = [];
    const burstParticles = [];
    const edgeStars = [];
    const maxEdgeStars = award.earned === false ? 0 : 17;
    let exitHeroStar = null;
    let introHeroStar = null;
    let exiting = false;

    let auraBoost = 0;
    let elapsed = 0;

    function spawnEdgeStar(initialPhase = false) {
      const { cx, cy, hw, hh } = cardRectState;
      const side = Math.floor(Math.random() * 4);
      const pad = 22;
      let x, y, vx, vy;
      if (side === 0) {
        x = cx + (Math.random() * 2 - 1) * (hw + 18);
        y = cy - hh + (Math.random() * 2 - 1) * pad;
        vx = (Math.random() - 0.5) * 8;
        vy = -(7 + Math.random() * 11);
      } else if (side === 1) {
        x = cx + (Math.random() * 2 - 1) * (hw + 18);
        y = cy + hh + (Math.random() * 2 - 1) * pad;
        vx = (Math.random() - 0.5) * 8;
        vy = -(5 + Math.random() * 9);
      } else if (side === 2) {
        x = cx - hw + (Math.random() * 2 - 1) * pad;
        y = cy + (Math.random() * 2 - 1) * (hh + 14);
        vx = -(4 + Math.random() * 8);
        vy = -(6 + Math.random() * 10);
      } else {
        x = cx + hw + (Math.random() * 2 - 1) * pad;
        y = cy + (Math.random() * 2 - 1) * (hh + 14);
        vx = 4 + Math.random() * 8;
        vy = -(6 + Math.random() * 10);
      }
      const life = 1.6 + Math.random() * 1.7;
      return {
        x,
        y,
        vx,
        vy,
        size: 4.5 + Math.random() * 7.5,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.9,
        life,
        age: initialPhase ? Math.random() * life * 0.7 : 0,
        swayAmp: 3 + Math.random() * 6,
        swayFreq: 1.4 + Math.random() * 2.0,
        phase: Math.random() * Math.PI * 2,
        isDot: Math.random() < 0.28,
        peakAlpha: 0.55 + Math.random() * 0.45,
      };
    }

    function triggerSummonBurst() {
      updateCardMetrics();
      const { cx, cy } = cardRectState;
      shockwaves.push({
        x: cx, y: cy, r0: 18, r1: 170, lw0: 2.6, lw1: 0.5, alpha0: 0.95, age: 0, life: 0.55,
        color: [255, 255, 255], glow: false,
      });

      const ticks = [];
      for (let i = 0; i < 12; i++) {
        const baseAngle = (i / 12) * Math.PI * 2 - Math.PI / 2;
        ticks.push({
          angle: baseAngle + (Math.random() - 0.5) * 0.08,
          len0: 14 + Math.random() * 4,
          len1: 24 + Math.random() * 6,
          r0: 36,
          r1: 195 + Math.random() * 18,
        });
      }
      tickBursts.push({ x: cx, y: cy, ticks, rotSpeed: 0.26, age: 0, life: 0.58 });

      const orbAng = -Math.PI / 2 + 0.26;
      orbs.push({
        x: cx + Math.cos(orbAng) * 56,
        y: cy + Math.sin(orbAng) * 56,
        vx: Math.cos(orbAng) * 58,
        vy: Math.sin(orbAng) * 58,
        r0: 9,
        r1: 24,
        age: 0,
        life: 0.65,
      });
    }

    function triggerRevealBurst(unlock) {
      updateCardMetrics();
      const { cx, cy, hw, hh } = cardRectState;
      auraBoost = 1.0;

      flashBlooms.push({
        x: cx, y: cy, r0: 60, r1: Math.max(hw, hh) * 1.95, age: 0, life: 0.78, color: theme.glow,
      });

      shockwaves.push({
        x: cx, y: cy, r0: 42, r1: 255, lw0: 4.0, lw1: 0.6, alpha0: 0.92, age: 0, life: 0.72,
        color: theme.sparkle, glow: true,
      });

      const count = unlock ? 84 : (award.earned === false ? 28 : 54);
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const speed = 130 + Math.random() * (unlock ? 360 : 280);
        burstParticles.push({
          x: cx + (Math.random() - 0.5) * 32,
          y: cy + (Math.random() - 0.5) * 32,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 25,
          isStar: Math.random() < 0.45,
          size: 2.5 + Math.random() * 8.5,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 4.2,
          age: 0,
          life: 0.65 + Math.random() * 0.9,
          color: Math.random() < 0.5 ? theme.sparkle : theme.beam,
        });
      }
    }

    // Состояние 3D-движения: рубашка видна сразу с первого кадра
    const motion = {
      scale: introStar ? 0 : (quickReveal ? 0.78 : 0.55),
      opacity: introStar ? 0 : (quickReveal ? 1 : 0.9),
      rotY: startBack ? 180 : (introStar ? 180 : (quickReveal ? 196 : 210)),
      rotX: startBack ? 6 : (introStar ? 8 : 10),
      rotZ: startBack ? -4 : (introStar ? -140 : -10),
      y: introStar ? 0 : (quickReveal ? 8 : 18),
      z: introStar ? 0 : (quickReveal ? -40 : -90),
      idleWeight: 0,
      flipOffset: startBack ? 180 : 0,
    };

    const pointer = { active: false, tx: 0, ty: 0, x: 0, y: 0, w: 0 };
    const drag = { active: false, startX: 0, startY: 0, dx: 0, smoothX: 0, moved: false };

    function updateSurfaceLighting(rotX, rotY) {
      const nx = clamp(rotY / 18, -1, 1);
      const ny = clamp(rotX / 15, -1, 1);
      const sx = 50 + nx * 42;
      const sy = 44 - ny * 40;
      const tiltMag = Math.min(1, Math.hypot(nx, ny));
      const bgX = 50 - nx * 28;
      const bgY = 50 + ny * 28;
      const rimAng = (Math.atan2(ny, nx) * 180) / Math.PI + 90;

      card.style.setProperty('--sx', `${sx.toFixed(1)}%`);
      card.style.setProperty('--sy', `${sy.toFixed(1)}%`);
      card.style.setProperty('--s-ang', `${(118 + nx * 36 - ny * 14).toFixed(1)}deg`);
      card.style.setProperty('--s-op', `${(0.14 + tiltMag * 0.34).toFixed(3)}`);
      card.style.setProperty('--rim-x', `${(nx * 2.2).toFixed(2)}px`);
      card.style.setProperty('--rim-ang', `${rimAng.toFixed(1)}deg`);
      card.style.setProperty('--shadow-x', `${(-nx * 20).toFixed(1)}px`);
      card.style.setProperty('--shadow-y', `${(26 + ny * 10).toFixed(1)}px`);
      card.style.setProperty('--holo-x', `${(50 + nx * 48).toFixed(1)}%`);
      card.style.setProperty('--holo-y', `${(50 - ny * 48).toFixed(1)}%`);
      card.style.setProperty('--holo-x2', `${(50 - nx * 38).toFixed(1)}%`);
      card.style.setProperty('--holo-y2', `${(50 + ny * 38).toFixed(1)}%`);
      card.style.setProperty('--holo-bg-x', `${bgX.toFixed(1)}%`);
      card.style.setProperty('--holo-bg-y', `${bgY.toFixed(1)}%`);
      card.style.setProperty('--holo-ang', `${(122 + nx * 42 - ny * 24).toFixed(1)}deg`);
      card.style.setProperty('--holo-hue', `${(nx * 48 + ny * 24).toFixed(1)}deg`);
      card.style.setProperty('--holo-tilt', tiltMag.toFixed(3));
      card.style.setProperty('--holo-op', `${clamp((0.16 + tiltMag * 0.36) * holoScale, 0, 0.56).toFixed(3)}`);
      card.style.setProperty('--holo-prism-op', `${clamp((0.12 + tiltMag * 0.30) * holoScale, 0, 0.48).toFixed(3)}`);
      card.style.setProperty('--holo-glitter-op', `${clamp((0.12 + tiltMag * 0.36) * holoScale, 0, 0.55).toFixed(3)}`);
    }

    function renderFrame(dt, finalRotX, finalRotY) {
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bgCtx.clearRect(0, 0, vw, vh);

      fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fgCtx.clearRect(0, 0, vw, vh);

      // 1. Объёмный луч света сверху-слева
      const drift = Math.sin(elapsed * 0.35) * 40;
      const beam = bgCtx.createLinearGradient(vw * 0.12 + drift, 0, vw * 0.65, vh * 0.85);
      beam.addColorStop(0, rgba(theme.beam, 0.14 + auraBoost * 0.12));
      beam.addColorStop(0.55, rgba(theme.beam, 0.04));
      beam.addColorStop(1, rgba(theme.beam, 0));
      bgCtx.fillStyle = beam;
      bgCtx.fillRect(0, 0, vw, vh);

      // 2. Аура за карточкой с параллаксом напротив поворота
      const ax = cardRectState.cx - finalRotY * 2.2;
      const ay = cardRectState.cy + finalRotX * 1.8;
      const ar = Math.max(cardRectState.hw, cardRectState.hh) * (1.55 + auraBoost * 0.35);
      const aura = bgCtx.createRadialGradient(ax, ay, 10, ax, ay, ar);
      aura.addColorStop(0, rgba(theme.glow, 0.28 + auraBoost * 0.34));
      aura.addColorStop(0.45, rgba(theme.beam, 0.12 + auraBoost * 0.16));
      aura.addColorStop(1, rgba(theme.glow, 0));
      bgCtx.fillStyle = aura;
      bgCtx.fillRect(0, 0, vw, vh);

      // 3. Звёздная пыль (48 частиц)
      for (const p of stardust) {
        p.x += (p.vx + Math.sin(elapsed * p.swayFreq + p.phase) * 8) * dt;
        p.y += p.vy * dt;
        if (p.y < -12) { p.y = vh + 10; p.x = Math.random() * vw; }
        if (p.x < -12) p.x = vw + 10;
        if (p.x > vw + 12) p.x = -10;
        const tw = 0.55 + 0.45 * Math.sin(elapsed * p.twinkleSpeed + p.phase);
        const a = p.baseAlpha * tw;
        if (p.isGlint) {
          drawFourPointStar(bgCtx, p.x, p.y, p.r * 3.1, p.r * 0.9, p.phase, a * 0.9, theme.sparkle);
        } else {
          bgCtx.fillStyle = rgba(theme.sparkle, a);
          bgCtx.beginPath();
          bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          bgCtx.fill();
        }
      }

      // FG layer with additive blend
      fgCtx.save();
      fgCtx.globalCompositeOperation = 'lighter';

      // Shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const s = shockwaves[i];
        s.age += dt;
        if (s.age >= s.life) { shockwaves.splice(i, 1); continue; }
        const t = easeOutCubic(s.age / s.life);
        const r = s.r0 + (s.r1 - s.r0) * t;
        const lw = s.lw0 + (s.lw1 - s.lw0) * t;
        const a = s.alpha0 * (1 - s.age / s.life);
        fgCtx.save();
        if (s.glow) {
          fgCtx.shadowColor = rgba(s.color, 0.9);
          fgCtx.shadowBlur = 22;
        }
        fgCtx.strokeStyle = rgba(s.color, a);
        fgCtx.lineWidth = lw;
        fgCtx.beginPath();
        fgCtx.arc(s.x, s.y, r, 0, Math.PI * 2);
        fgCtx.stroke();
        fgCtx.restore();
      }

      // Radial tick bursts
      for (let i = tickBursts.length - 1; i >= 0; i--) {
        const b = tickBursts[i];
        b.age += dt;
        if (b.age >= b.life) { tickBursts.splice(i, 1); continue; }
        const p = b.age / b.life;
        const t = easeOutCubic(p);
        const a = (1 - p) * 0.88;
        fgCtx.strokeStyle = `rgba(255,255,255,${a.toFixed(4)})`;
        fgCtx.lineWidth = 2.0 * (1 - p * 0.55);
        fgCtx.lineCap = 'round';
        for (const tk of b.ticks) {
          const ang = tk.angle + b.rotSpeed * b.age;
          const r = tk.r0 + (tk.r1 - tk.r0) * t;
          const len = tk.len0 + (tk.len1 - tk.len0) * t;
          fgCtx.beginPath();
          fgCtx.moveTo(b.x + Math.cos(ang) * r, b.y + Math.sin(ang) * r);
          fgCtx.lineTo(b.x + Math.cos(ang) * (r + len), b.y + Math.sin(ang) * (r + len));
          fgCtx.stroke();
        }
      }

      // Orbs
      for (let i = orbs.length - 1; i >= 0; i--) {
        const o = orbs[i];
        o.age += dt;
        if (o.age >= o.life) { orbs.splice(i, 1); continue; }
        const p = o.age / o.life;
        o.x += o.vx * dt;
        o.y += o.vy * dt;
        const r = o.r0 + (o.r1 - o.r0) * easeOutCubic(p);
        fgCtx.strokeStyle = `rgba(255,255,255,${((1 - p) * 0.85).toFixed(4)})`;
        fgCtx.lineWidth = 2;
        fgCtx.beginPath();
        fgCtx.arc(o.x, o.y, r, 0, Math.PI * 2);
        fgCtx.stroke();
      }

      // Flash blooms
      for (let i = flashBlooms.length - 1; i >= 0; i--) {
        const f = flashBlooms[i];
        f.age += dt;
        if (f.age >= f.life) { flashBlooms.splice(i, 1); continue; }
        const p = f.age / f.life;
        const peak = 0.1;
        const a = p < peak ? p / peak : Math.pow(1 - (p - peak) / (1 - peak), 1.6);
        const r = f.r0 + (f.r1 - f.r0) * easeOutCubic(p);
        const grad = fgCtx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
        grad.addColorStop(0, rgba([255, 255, 255], a * 0.72));
        grad.addColorStop(0.35, rgba(f.color, a * 0.48));
        grad.addColorStop(1, rgba(f.color, 0));
        fgCtx.fillStyle = grad;
        fgCtx.beginPath();
        fgCtx.arc(f.x, f.y, r, 0, Math.PI * 2);
        fgCtx.fill();
      }

      // Burst particles
      const dragFactor = Math.pow(0.06, dt);
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const bp = burstParticles[i];
        bp.age += dt;
        if (bp.age >= bp.life) { burstParticles.splice(i, 1); continue; }
        bp.vx *= dragFactor;
        bp.vy *= dragFactor;
        bp.vy -= 18 * dt; // лёгкая плавучесть вверх
        bp.x += bp.vx * dt;
        bp.y += bp.vy * dt;
        bp.rot += bp.vRot * dt;
        const a = Math.pow(1 - bp.age / bp.life, 1.35);
        if (bp.isStar) {
          drawFourPointStar(fgCtx, bp.x, bp.y, bp.size, bp.size * 0.34, bp.rot, a, bp.color);
        } else {
          fgCtx.fillStyle = rgba(bp.color, a * 0.9);
          fgCtx.beginPath();
          fgCtx.arc(bp.x, bp.y, bp.size * 0.42, 0, Math.PI * 2);
          fgCtx.fill();
        }
      }

      // Постоянные плавающие 4-лучевые звёзды по периметру карточки
      if (!exiting && elapsed > 1.15 && maxEdgeStars > 0) {
        while (edgeStars.length < maxEdgeStars) {
          edgeStars.push(spawnEdgeStar(edgeStars.length < 6));
        }
        for (let i = edgeStars.length - 1; i >= 0; i--) {
          const es = edgeStars[i];
          es.age += dt;
          if (es.age >= es.life) {
            edgeStars[i] = spawnEdgeStar(false);
            continue;
          }
          es.x += (es.vx + Math.sin(elapsed * es.swayFreq + es.phase) * es.swayAmp) * dt;
          es.y += es.vy * dt;
          es.rot += es.vRot * dt;
          const p = es.age / es.life;
          const env = Math.sin(p * Math.PI);
          const a = es.peakAlpha * env;
          if (es.isDot) {
            fgCtx.fillStyle = rgba(theme.sparkle, a * 0.85);
            fgCtx.beginPath();
            fgCtx.arc(es.x, es.y, es.size * 0.28, 0, Math.PI * 2);
            fgCtx.fill();
          } else {
            drawFourPointStar(fgCtx, es.x, es.y, es.size, es.size * 0.32, es.rot, a, theme.sparkle);
          }
        }
      }

      // Центральная звезда при появлении (интро)
      if (introHeroStar && introHeroStar.alpha > 0.005 && introHeroStar.size > 0.5) {
        drawFourPointStar(
          fgCtx,
          introHeroStar.x,
          introHeroStar.y,
          introHeroStar.size,
          introHeroStar.size * 0.28,
          introHeroStar.rot,
          introHeroStar.alpha,
          theme.sparkle
        );
      }

      // Центральная звезда при сжатии карточки и выходе
      if (exitHeroStar && exitHeroStar.alpha > 0.005 && exitHeroStar.size > 0.5) {
        drawFourPointStar(
          fgCtx,
          exitHeroStar.x,
          exitHeroStar.y,
          exitHeroStar.size,
          exitHeroStar.size * 0.28,
          exitHeroStar.rot,
          exitHeroStar.alpha,
          theme.sparkle
        );
      }

      fgCtx.restore();
    }

    function syncCardFace(rotY) {
      const cosY = Math.cos((rotY * Math.PI) / 180);
      card.classList.toggle('is-showing-back', cosY < 0);
    }

    // Синхронно применяем начальную позу до первого кадра, чтобы не было мелькания старой стороны
    rig.style.opacity = motion.opacity.toFixed(4);
    rig.style.transform = `translate3d(0px, ${motion.y.toFixed(2)}px, ${motion.z.toFixed(2)}px) rotateX(${motion.rotX.toFixed(2)}deg) rotateY(${motion.rotY.toFixed(2)}deg) rotateZ(${motion.rotZ.toFixed(2)}deg) scale(${motion.scale.toFixed(4)})`;
    syncCardFace(motion.rotY);

    // Статический фолбэк если нет GSAP или reducedMotion
    if (!gsap || reducedMotion) {
      rig.style.transform = startBack ? 'rotateY(180deg)' : 'none';
      rig.style.opacity = '1';
      syncCardFace(startBack ? 180 : 0);
      updateSurfaceLighting(4, -6);
      renderFrame(0.016, 0, 0);
      sfx.playReveal(award, isUnlockMode);

      function flipStatic(toBack) {
        isBackShown = typeof toBack === 'boolean' ? toBack : !isBackShown;
        rig.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.4, 0.64, 1)';
        rig.style.transform = isBackShown ? 'rotateY(180deg)' : 'rotateY(0deg)';
        setTimeout(() => syncCardFace(isBackShown ? 180 : 0), 180);
        sfx.playReveal(award, isUnlockMode);
        return isBackShown;
      }

      return {
        flip: flipStatic,
        isBack: () => isBackShown,
        playExitSequence(onComplete) {
          if (typeof onComplete === 'function') onComplete();
        },
        destroy() {
          sfx.stop();
          bgCanvas.remove();
          fgCanvas.remove();
        },
      };
    }

    // ================== 4-ФАЗНЫЙ GSAP ТАЙМЛАЙН ==================
    const tl = gsap.timeline();

    if (startBack) {
      // Карточка 16 («Какой ты гусь?») появляется рубашкой с вопросом
      tl.to(motion, {
        scale: 1, opacity: 1, rotY: 180, rotX: 3, rotZ: 2.5, y: 0, z: 0,
        duration: 0.52, ease: 'power3.out',
      }, 0)
      .add(() => { triggerSummonBurst(); sfx.playSummon(true); }, 0.04)
      .to(motion, {
        rotX: 0, rotZ: 0, idleWeight: 1,
        duration: 0.55, ease: 'sine.inOut',
      }, 0.38);
    } else {
      const b1Dur = quickReveal ? 0.4 : 0.58;
      const b2Dur = quickReveal ? 0.22 : 0.36;
      const introOffset = introStar ? 0.32 : 0;
      const b2Start = introOffset + b1Dur;
      const b3Start = b2Start + b2Dur;

      if (introStar) {
        updateCardMetrics();
        const { cx, cy, hw, hh } = cardRectState;
        introHeroStar = { x: cx, y: cy, size: 0, rot: -Math.PI * 0.4, alpha: 0 };

        // Интро: экран открывается через яркую 4-лучевую звёздочку
        tl.to(introHeroStar, {
          size: 62,
          alpha: 1,
          rot: 0,
          duration: 0.32,
          ease: 'back.out(1.6)',
        }, 0)
        .add(() => {
          triggerSummonBurst();
          auraBoost = 1.05;
          flashBlooms.push({
            x: cx, y: cy, r0: 20, r1: Math.max(hw, hh) * 1.9, age: 0, life: 0.65, color: theme.sparkle,
          });
          for (let i = 0; i < 52; i++) {
            const ang = (i / 52) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
            const speed = 130 + Math.random() * 340;
            burstParticles.push({
              x: cx,
              y: cy,
              vx: Math.cos(ang) * speed,
              vy: Math.sin(ang) * speed,
              isStar: true,
              size: 4 + Math.random() * 9.5,
              rot: Math.random() * Math.PI,
              vRot: (Math.random() - 0.5) * 4.5,
              age: 0,
              life: 0.58 + Math.random() * 0.55,
              color: Math.random() < 0.55 ? theme.sparkle : theme.beam,
            });
          }
          for (let i = 0; i < 24; i++) {
            const ang = Math.random() * Math.PI * 2;
            const speed = 100 + Math.random() * 260;
            burstParticles.push({
              x: cx,
              y: cy,
              vx: Math.cos(ang) * speed,
              vy: Math.sin(ang) * speed,
              isStar: false,
              size: 2 + Math.random() * 4,
              rot: 0,
              vRot: 0,
              age: 0,
              life: 0.45 + Math.random() * 0.45,
              color: Math.random() < 0.5 ? [255, 255, 255] : theme.glow,
            });
          }
          sfx.playSummon(false);
        }, introOffset)
        .to(introHeroStar, {
          size: 84,
          rot: Math.PI * 0.25,
          duration: 0.1,
          ease: 'power2.out',
        }, introOffset)
        .to(introHeroStar, {
          size: 0,
          alpha: 0,
          rot: Math.PI * 0.65,
          duration: 0.3,
          ease: 'power2.in',
        }, introOffset + 0.1);
      }

      // Beat 1 — Summon Spin (при introStar карточка раскрывается прямо из звёздочки)
      tl.to(motion, {
        scale: 1, opacity: 1, rotY: 180, rotX: 4, rotZ: 5.5, y: -4, z: 0,
        duration: b1Dur, ease: introStar ? 'back.out(1.2)' : 'power3.out',
      }, introOffset);
      if (!introStar) {
        tl.add(() => {
          triggerSummonBurst();
          sfx.playSummon(quickReveal);
        }, 0.04);
      }

      // Beat 2 — Anticipation
      tl.to(motion, {
        rotY: 194, rotZ: 7.2, rotX: 5, y: -10, scale: 0.97,
        duration: b2Dur, ease: 'sine.inOut',
      }, b2Start)
      .add(() => {
        sfx.playAnticipation();
      }, b2Start);

      // Beat 3 — Elastic Reveal Flip
      tl.to(motion, { rotY: 0, duration: 0.66, ease: 'back.out(1.45)' }, b3Start)
        .to(motion, { rotZ: 0, rotX: 0, y: 0, duration: 0.64, ease: 'power3.out' }, b3Start)
        .to(motion, { scale: 1.055, duration: 0.18, ease: 'power2.out' }, b3Start)
        .to(motion, { scale: 1.0, duration: 0.48, ease: 'elastic.out(1, 0.65)' }, b3Start + 0.18)
        .add(() => {
          triggerRevealBurst(isUnlockMode);
          sfx.playReveal(award, isUnlockMode);
          if (washEl) {
            gsap.fromTo(
              washEl,
              { opacity: 0 },
              {
                opacity: 0.95,
                duration: 0.1,
                ease: 'power2.out',
                onComplete: () => {
                  gsap.to(washEl, { opacity: 0, duration: 0.72, ease: 'power2.out' });
                },
              }
            );
          }
        }, b3Start + 0.12);

      // Beat 4 — Organic Sway
      tl.to(motion, { idleWeight: 1, duration: 0.65, ease: 'sine.inOut' }, b3Start + 0.44);
    }

    // Непрерывный тикер
    function onTick() {
      if (destroyed) return;
      const dt = Math.min(0.05, gsap.ticker.deltaRatio() / 60);
      elapsed += dt;
      auraBoost = Math.max(0, auraBoost - dt * 1.1);

      const st = elapsed;
      // Многогармоническое живое покачивание
      const swayRotY = Math.sin(st * 1.22) * 9.5 + Math.sin(st * 0.51 + 1.1) * 3.0;
      const swayRotX = Math.sin(st * 0.88 + 0.7) * 3.6 + Math.cos(st * 0.39) * 1.3;
      const swayRotZ = Math.sin(st * 1.22 - 0.55) * 2.5;
      const swayY = Math.sin(st * 1.48) * 6.5;

      // Сглаживание указателя
      const pk = 1 - Math.exp(-dt * 7.5);
      pointer.x += ((pointer.active ? pointer.tx : 0) - pointer.x) * pk;
      pointer.y += ((pointer.active ? pointer.ty : 0) - pointer.y) * pk;
      pointer.w += ((pointer.active ? 1 : 0) - pointer.w) * pk;

      const hoverRotY = pointer.x * 15;
      const hoverRotX = -pointer.y * 12.75;
      const hoverRotZ = pointer.x * 3;
      const idleScale = 1 - pointer.w * 0.82;

      // Сглаживание drag/swipe
      const dk = 1 - Math.exp(-dt * (drag.active ? 18 : 9));
      drag.smoothX += ((drag.active ? drag.dx : 0) - drag.smoothX) * dk;
      const dragTX = drag.smoothX * 0.45;
      const dragRotY = clamp(drag.smoothX * 0.11, -20, 20);
      const dragRotZ = clamp(drag.smoothX * 0.032, -6.5, 6.5);

      const w = motion.idleWeight;
      const finalRotY = motion.rotY + (swayRotY * idleScale + hoverRotY) * w + dragRotY;
      const finalRotX = motion.rotX + (swayRotX * idleScale + hoverRotX) * w;
      const finalRotZ = motion.rotZ + (swayRotZ * idleScale + hoverRotZ) * w + dragRotZ;
      const finalY = motion.y + swayY * idleScale * w;
      const finalScale = motion.scale * (1 + pointer.w * 0.015);

      rig.style.opacity = motion.opacity.toFixed(4);
      rig.style.transform = `translate3d(${dragTX.toFixed(2)}px, ${finalY.toFixed(2)}px, ${motion.z.toFixed(2)}px) rotateX(${finalRotX.toFixed(2)}deg) rotateY(${finalRotY.toFixed(2)}deg) rotateZ(${finalRotZ.toFixed(2)}deg) scale(${finalScale.toFixed(4)})`;
      syncCardFace(finalRotY);

      // Нормализуем угол для расчёта блика (даже на рубашке)
      const normY = ((finalRotY + 90) % 180) - 90;
      updateSurfaceLighting(finalRotX, normY);
      renderFrame(dt, finalRotX, normY);
    }

    gsap.ticker.add(onTick);

    // События указателя (hover tilt)
    function onMouseMove(e) {
      if (drag.active) return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      pointer.active = true;
      pointer.tx = clamp(((e.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.72)), -1, 1);
      pointer.ty = clamp(((e.clientY - (rect.top + rect.height / 2)) / (rect.height * 0.72)), -1, 1);
    }
    function onMouseLeave() {
      pointer.active = false;
    }

    // Drag-to-swipe + тап по карточке (для переворота гуся)
    function onPointerDown(e) {
      if (e.target.closest('a, button')) return;
      drag.active = true;
      drag.moved = false;
      drag.startX = e.clientX;
      drag.startY = e.clientY;
      drag.dx = 0;
      try { stage.setPointerCapture(e.pointerId); } catch { /* noop */ }
    }
    function onPointerMove(e) {
      if (!drag.active) return;
      drag.dx = e.clientX - drag.startX;
      if (Math.abs(drag.dx) > 10 || Math.abs(e.clientY - drag.startY) > 10) {
        drag.moved = true;
      }
    }
    function onPointerUp(e) {
      if (!drag.active) return;
      drag.active = false;
      try { stage.releasePointerCapture(e.pointerId); } catch { /* noop */ }
      const dx = drag.dx;
      drag.dx = 0;
      if (dx <= -55) {
        if (onSwipeNext) onSwipeNext();
      } else if (dx >= 55) {
        if (onSwipePrev) onSwipePrev();
      } else if (!drag.moved && onCardTap) {
        onCardTap();
      }
    }

    backdrop.addEventListener('mousemove', onMouseMove);
    backdrop.addEventListener('mouseleave', onMouseLeave);
    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerup', onPointerUp);
    stage.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('resize', resizeCanvases);

    function flip(toBack) {
      isBackShown = typeof toBack === 'boolean' ? toBack : !isBackShown;
      const targetY = isBackShown ? 180 : 0;
      gsap.killTweensOf(motion, 'rotY,scale');
      gsap.to(motion, { rotY: targetY, duration: 0.72, ease: 'back.out(1.45)' });
      gsap.to(motion, {
        scale: 1.055, duration: 0.18, ease: 'power2.out',
        onComplete: () => gsap.to(motion, { scale: 1.0, duration: 0.45, ease: 'elastic.out(1, 0.65)' }),
      });
      setTimeout(() => {
        if (destroyed) return;
        triggerRevealBurst(!isBackShown);
        sfx.playReveal(award, !isBackShown);
        if (!isBackShown && washEl) {
          gsap.fromTo(
            washEl,
            { opacity: 0 },
            {
              opacity: 0.92, duration: 0.1, ease: 'power2.out',
              onComplete: () => gsap.to(washEl, { opacity: 0, duration: 0.68, ease: 'power2.out' }),
            }
          );
        }
      }, 120);
      return isBackShown;
    }

    function triggerExitBurst() {
      updateCardMetrics();
      const { cx, cy, hw, hh } = cardRectState;
      auraBoost = 1.25;

      flashBlooms.push({
        x: cx, y: cy, r0: 24, r1: Math.max(hw, hh) * 2.1, age: 0, life: 0.72, color: theme.sparkle,
      });

      shockwaves.push({
        x: cx, y: cy, r0: 14, r1: 300, lw0: 3.4, lw1: 0.5, alpha0: 0.95, age: 0, life: 0.68,
        color: [255, 255, 255], glow: true,
      });
      shockwaves.push({
        x: cx, y: cy, r0: 22, r1: 220, lw0: 2.2, lw1: 0.4, alpha0: 0.75, age: 0, life: 0.58,
        color: theme.glow, glow: false,
      });

      // Основной салют из 4-лучевых звёздочек
      const starCount = 78;
      for (let i = 0; i < starCount; i++) {
        const ang = (i / starCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
        const speed = 150 + Math.random() * 440;
        burstParticles.push({
          x: cx + (Math.random() - 0.5) * 16,
          y: cy + (Math.random() - 0.5) * 16,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 18,
          isStar: true,
          size: 4 + Math.random() * 11,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 5.2,
          age: 0,
          life: 0.65 + Math.random() * 0.65,
          color: Math.random() < 0.55 ? theme.sparkle : theme.beam,
        });
      }

      // Мелкие искры
      for (let i = 0; i < 36; i++) {
        const ang = Math.random() * Math.PI * 2;
        const speed = 110 + Math.random() * 320;
        burstParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 10,
          isStar: false,
          size: 2.2 + Math.random() * 4.5,
          rot: 0,
          vRot: 0,
          age: 0,
          life: 0.5 + Math.random() * 0.55,
          color: Math.random() < 0.5 ? [255, 255, 255] : theme.glow,
        });
      }
    }

    function playExitSequence(onComplete) {
      if (exiting || destroyed) return;
      exiting = true;
      pointer.active = false;
      drag.active = false;
      edgeStars.length = 0;
      tl.kill();
      gsap.killTweensOf(motion);
      updateCardMetrics();

      const { cx, cy } = cardRectState;
      const baseY = isBackShown ? 180 : 0;

      exitHeroStar = {
        x: cx,
        y: cy,
        size: 0,
        rot: 0,
        alpha: 0,
      };

      const exitTl = gsap.timeline({
        onComplete: () => {
          if (typeof onComplete === 'function') onComplete();
        },
      });

      // Фаза 1: лёгкий замах карточки
      exitTl.to(motion, {
        idleWeight: 0,
        rotX: 0,
        rotY: baseY,
        rotZ: 0,
        y: 0,
        z: 0,
        scale: 1.07,
        duration: 0.14,
        ease: 'power2.out',
      }, 0);

      if (washEl) {
        gsap.killTweensOf(washEl);
        exitTl.to(washEl, { opacity: 0.55, duration: 0.14, ease: 'power2.out' }, 0.04)
              .to(washEl, { opacity: 1, duration: 0.2, ease: 'power2.in' }, 0.18);
      }

      // Фаза 2: карточка скручивается и сжимается в центральную звёздочку
      exitTl.to(motion, {
        scale: 0,
        opacity: 0,
        rotZ: 180,
        rotY: baseY + 140,
        duration: 0.34,
        ease: 'back.in(1.2)',
      }, 0.14);

      exitTl.to(exitHeroStar, {
        size: 46,
        alpha: 1,
        rot: Math.PI * 0.25,
        duration: 0.28,
        ease: 'back.out(1.7)',
      }, 0.22);

      // Фаза 3: взрыв из звёздочек!
      exitTl.add(() => {
        triggerExitBurst();
        sfx.playReveal(award, true);
      }, 0.42);

      exitTl.to(exitHeroStar, {
        size: 76,
        rot: Math.PI * 0.55,
        duration: 0.12,
        ease: 'power2.out',
      }, 0.42)
      .to(exitHeroStar, {
        size: 0,
        alpha: 0,
        rot: Math.PI * 1.15,
        duration: 0.42,
        ease: 'power2.in',
      }, 0.54);

      // Короткая пауза, чтобы звёздочки успели красиво разлететься
      exitTl.to({}, { duration: 0.38 }, 0.58);
    }

    function destroy() {
      if (destroyed) return;
      destroyed = true;
      sfx.stop();
      tl.kill();
      gsap.killTweensOf(motion);
      if (exitHeroStar) gsap.killTweensOf(exitHeroStar);
      if (introHeroStar) gsap.killTweensOf(introHeroStar);
      if (washEl) gsap.killTweensOf(washEl);
      gsap.ticker.remove(onTick);
      backdrop.removeEventListener('mousemove', onMouseMove);
      backdrop.removeEventListener('mouseleave', onMouseLeave);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', resizeCanvases);
      bgCanvas.remove();
      fgCanvas.remove();
    }

    return {
      flip,
      isBack: () => isBackShown,
      playExitSequence,
      destroy,
    };
  }

  window.WrappedCardFX = {
    CARD_THEMES,
    applyTheme,
    mount,
  };
})();
