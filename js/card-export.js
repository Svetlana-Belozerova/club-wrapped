/* =====================================================================
 * Экспорт текущей 3D-карточки в PNG (816x1216 px, 2x Retina)
 * Чистый Canvas API — работает локально без CORS-ограничений.
 * ===================================================================== */
(function () {
  'use strict';

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, maxWidth) {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let current = '';
    for (const w of words) {
      const next = current ? `${current} ${w}` : w;
      if (ctx.measureText(next).width > maxWidth && current) {
        lines.push(current);
        current = w;
      } else {
        current = next;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  async function download(card, opts = {}) {
    const W = 816;
    const H = 1216;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const themes = (window.WrappedCardFX && window.WrappedCardFX.CARD_THEMES) || {};
    const t = themes[card.theme] || themes.amber || {
      accent: '#ffd166',
      glowRgb: '255, 190, 59',
      beamRgb: '255, 122, 24',
    };

    // Фон
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#19162e');
    bg.addColorStop(0.55, '#0d111e');
    bg.addColorStop(1, '#181224');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Световые пятна
    const g1 = ctx.createRadialGradient(W * 0.2, H * 0.14, 10, W * 0.2, H * 0.14, 420);
    g1.addColorStop(0, `rgba(${t.glowRgb}, 0.34)`);
    g1.addColorStop(1, `rgba(${t.glowRgb}, 0)`);
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(W * 0.8, H * 0.88, 10, W * 0.8, H * 0.88, 460);
    g2.addColorStop(0, `rgba(${t.beamRgb}, 0.28)`);
    g2.addColorStop(1, `rgba(${t.beamRgb}, 0)`);
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Рамка карточки
    roundRect(ctx, 26, 26, W - 52, H - 52, 54);
    ctx.lineWidth = 4;
    ctx.strokeStyle = t.accent;
    ctx.stroke();

    // Верхняя строка
    ctx.font = '800 24px "Unbounded", "Inter", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('КЛУБ ’26', 68, 92);

    ctx.font = '700 20px "Inter", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    const badge = opts.personaLabel || 'CLUB WRAPPED';
    const bw = ctx.measureText(badge).width;
    ctx.fillText(badge, W - 68 - bw, 90);

    // Eyebrow
    ctx.font = '700 20px "Inter", sans-serif';
    ctx.fillStyle = t.accent;
    ctx.fillText(String(card.eyebrow || '').toUpperCase(), 68, 174);

    // Заголовок
    ctx.font = '800 50px "Unbounded", "Inter", sans-serif';
    ctx.fillStyle = '#ffffff';
    let y = 240;
    for (const line of wrapText(ctx, card.title, W - 136)) {
      ctx.fillText(line, 68, y);
      y += 62;
    }

    // Если есть иллюстрация карточки — рисуем её в Canvas
    const artSrc = (card.art && card.art.src)
      ? (opts.hideGooseFace && card.isGooseCard ? 'assets/cards/goose-question.png' : card.art.src)
      : null;
    if (artSrc) {
      try {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = artSrc;
        });
        const maxSize = 420;
        const scale = Math.min(maxSize / img.naturalWidth, maxSize / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        ctx.save();
        ctx.globalCompositeOperation = 'lighten';
        ctx.drawImage(img, (W - dw) / 2, y + 10, dw, dh);
        ctx.restore();
        y += dh + 36;
      } catch {
        y += 40;
      }
    } else if (card.bigValue) {
      ctx.font = '800 104px "Unbounded", "Inter", sans-serif';
      ctx.fillStyle = '#ffffff';
      const cleanVal = String(card.bigValue).replace(/<[^>]+>/g, '');
      ctx.fillText(cleanVal, 68, y + 120);
      y += 170;
    } else if (card.emoji) {
      ctx.font = '110px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
      ctx.fillText(card.emoji, 68, y + 110);
      y += 160;
    } else {
      y += 40;
    }

    // Основные строки
    ctx.font = '600 32px "Inter", sans-serif';
    ctx.fillStyle = 'rgba(245, 247, 251, 0.92)';
    const lines = card.exportLines && card.exportLines.length ? card.exportLines : [];
    for (const raw of lines) {
      for (const l of wrapText(ctx, raw, W - 136)) {
        if (y > H - 180) break;
        ctx.fillText(l, 68, y + 48);
        y += 48;
      }
      y += 18;
    }

    // Нижняя строка
    ctx.font = '600 22px "Inter", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.52)';
    ctx.fillText('Клуб · Итоги года 2026', 68, H - 72);

    const fileName = `club-wrapped-2026-${card.id || 'card'}.png`;
    const link = document.createElement('a');
    link.download = fileName;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();
    return fileName;
  }

  window.WrappedCardExport = { download };
})();
