/* =====================================================================
 * Контроллер интерактивного прототипа Club Wrapped 2026
 * ===================================================================== */
(function () {
  'use strict';

  const { PERSONAS, buildDeck } = window.WrappedData;

  const els = {
    showcase: document.getElementById('wrappedShowcase'),
    showcasePersonaName: document.getElementById('showcasePersonaName'),
    progress: document.getElementById('showcaseProgress'),
    soundBtn: document.getElementById('soundToggleBtn'),
    closeBtn: document.getElementById('showcaseCloseBtn'),
    downloadBtnBottom: document.getElementById('downloadCardBtnBottom'),
    returnToClubBtn: document.getElementById('returnToClubBtn'),
    prevBtn: document.getElementById('prevCardBtn'),
    nextBtn: document.getElementById('nextCardBtn'),

    stage: document.getElementById('card3dStage'),
    rig: document.getElementById('cardMotionRig'),
    card: document.getElementById('wrappedCard'),
    cardBackFace: document.getElementById('cardBackFace'),
    wash: document.getElementById('cardRevealWash'),
    contentSlot: document.getElementById('cardContentSlot'),
    cardBackContent: document.getElementById('cardBackContent'),
    toast: document.getElementById('wrappedToast'),
  };

  let currentPersona = PERSONAS[0];
  let currentDeck = buildDeck(currentPersona);
  let currentIndex = 0;
  let fxHandle = null;
  let toastTimer = null;
  let isClosing = false;

  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('is-show'), 2200);
  }

  function syncSoundIcon() {
    const muted = window.WrappedCardSFX ? window.WrappedCardSFX.isMuted() : false;
    els.soundBtn.classList.toggle('is-muted', muted);
  }

  function renderHeader() {
    return `
      <div class="f-card-header">
        <img class="f-card-logo" src="assets/cards/logo-dns-club.svg" alt="DNS КЛУБ" />
        <span class="f-card-year">2026</span>
      </div>`;
  }

  function renderCardContent(card) {
    const detailsParts = [];

    if (card.roles && card.roles.length) {
      card.roles.forEach((r) => {
        detailsParts.push(`
          <div class="f-tile f-role-tile">
            <div class="f-avatar" style="background:${r.color}">${r.initials}</div>
            <div class="f-role-info">
              <span class="f-role-tag">${r.tag}</span>
              <span class="f-role-nick">${r.nick}</span>
              <span class="f-role-desc">${r.desc}</span>
            </div>
          </div>`);
      });
    }

    if (card.reviewLink) {
      detailsParts.push(`
        <div class="f-tile f-quote-tile">
          <a class="f-quote-link" href="${card.reviewLink.url}" target="_blank" rel="noopener">«${card.reviewLink.title}»</a>
        </div>`);
    }

    if (card.quote) {
      detailsParts.push(`
        <div class="f-tile f-quote-tile">
          <p class="f-quote-text">«${card.quote}»</p>
        </div>`);
    }

    if (card.bodyTileLines && card.bodyTileLines.length) {
      detailsParts.push(`
        <div class="f-tile f-quote-tile">
          <p class="f-quote-text is-body">${card.bodyTileLines.join('<br>')}</p>
        </div>`);
    }

    if (card.badge) {
      detailsParts.push(`
        <div class="f-tile f-quote-tile">
          <p class="f-badge-text">${card.badge}</p>
        </div>`);
    }

    if (card.stats && card.stats.length) {
      const tripleCls = card.stats.length >= 3 ? ' is-triple' : '';
      const tilesHtml = card.stats.map((s) => {
        let valHtml = '';
        if (s.emojiImg) {
          valHtml = `<img class="f-stat-emoji-img" src="${s.emojiImg}" alt="${s.emoji || ''}" />`;
        } else if (s.emoji) {
          valHtml = `<span class="f-stat-emoji-char">${s.emoji}</span>`;
        } else {
          valHtml = `<span class="f-stat-val">${s.val}</span>`;
        }
        return `
          <div class="f-tile f-stat-tile">
            ${valHtml}
            <span class="f-stat-lbl">${s.lbl}</span>
          </div>`;
      }).join('');
      detailsParts.push(`<div class="f-stats-row${tripleCls}">${tilesHtml}</div>`);
    }

    const hasDetails = detailsParts.length > 0;
    const spacingCls = !hasDetails
      ? ' is-text-only'
      : card.bottomSpacing === 'spacious'
        ? ' is-spacious'
        : card.bottomSpacing === 'tight'
          ? ' is-tight'
          : '';
    const titleSizeCls = card.titleSize ? ` is-${card.titleSize}` : '';
    const artHtml = card.art
      ? `<div class="f-card-illustration"><img src="${card.art.src}" alt="" style="${card.art.style}" /></div>`
      : '';

    els.contentSlot.innerHTML = `
      ${renderHeader()}
      ${artHtml}
      <div class="f-card-bottom${spacingCls}">
        <div class="f-text-block">
          <h2 class="f-title${titleSizeCls}">${card.title}</h2>
          ${card.subtitle ? `<p class="f-subtitle">${card.subtitle}</p>` : ''}
        </div>
        ${hasDetails ? `<div class="f-details">${detailsParts.join('')}</div>` : ''}
      </div>`;

    // Настройка рубашки: общая (4:665) или вопрос для 16-й карточки (4:673)
    if (els.cardBackFace) {
      els.cardBackFace.classList.toggle('is-goose-question', !!card.isGooseCard);
    }
    if (card.isGooseCard) {
      els.cardBackContent.innerHTML = `
        <div class="cb-goose-wrap">
          <div class="cb-goose-glow" aria-hidden="true"></div>
          ${renderHeader()}
          <div class="cb-goose-art">
            <img src="assets/cards/goose-question.png" alt="Какой вы гусь в этом году?" />
          </div>
          <div class="cb-goose-bottom">
            <p class="cb-goose-title">Какой вы гусь<br>в этом году?</p>
            <p class="cb-goose-hint">Нажмите на карточку, чтобы узнать</p>
          </div>
        </div>`;
    } else {
      els.cardBackContent.innerHTML = `
        <img class="cb-general-bg" src="assets/cards/card-back-bg.png" alt="" />
        <div class="cb-general-glow" aria-hidden="true"></div>
        <div class="cb-general-brand">
          <img class="cb-general-logo" src="assets/cards/logo-dns-club.svg" alt="DNS КЛУБ" />
          <p class="cb-general-year">2026</p>
        </div>
        <div class="cb-general-border" aria-hidden="true"></div>
        <img class="cb-corner-dot is-tl" src="assets/cards/dot-tl.svg" alt="" />
        <img class="cb-corner-dot is-tr" src="assets/cards/dot-tr.svg" alt="" />
        <img class="cb-corner-dot is-bl" src="assets/cards/dot-bl.svg" alt="" />
        <img class="cb-corner-dot is-br" src="assets/cards/dot-br.svg" alt="" />
        <img class="cb-corner-orbit is-tl" src="assets/cards/orbit-tl.svg" alt="" />
        <img class="cb-corner-orbit is-tr" src="assets/cards/orbit-tr.svg" alt="" />
        <img class="cb-corner-orbit is-bl" src="assets/cards/orbit-bl.svg" alt="" />
        <img class="cb-corner-orbit is-br" src="assets/cards/orbit-br.svg" alt="" />`;
    }
  }

  function renderProgress() {
    els.progress.innerHTML = currentDeck.map((_, i) => {
      const cls = i < currentIndex ? 'is-done' : i === currentIndex ? 'is-active' : '';
      return `<button type="button" class="progress-seg ${cls}" data-idx="${i}" aria-label="Карточка ${i + 1}"></button>`;
    }).join('');
    els.progress.querySelectorAll('.progress-seg').forEach((seg) => {
      seg.addEventListener('click', () => {
        const target = Number(seg.dataset.idx);
        if (target !== currentIndex) mountCard(target, true);
      });
    });
  }

  function updateControlsForCard() {
    els.prevBtn.disabled = currentIndex === 0;
    els.nextBtn.disabled = currentIndex === currentDeck.length - 1;
    syncReturnBtn();
  }

  function syncReturnBtn() {
    if (!els.returnToClubBtn) return;
    const card = currentDeck[currentIndex];
    const isLast = currentIndex === currentDeck.length - 1;
    const isGooseRevealed = !!(card && card.isGooseCard && fxHandle && !fxHandle.isBack());
    els.returnToClubBtn.hidden = !(isLast && isGooseRevealed);
  }

  function mountCard(index, quickReveal, introStar) {
    if (fxHandle) {
      fxHandle.destroy();
      fxHandle = null;
    }

    // Ставим рубашку вперёд до замены контента (без скрытия в opacity:0)
    els.card.classList.add('is-showing-back');

    currentIndex = Math.max(0, Math.min(currentDeck.length - 1, index));
    const card = currentDeck[currentIndex];
    renderCardContent(card, currentIndex, currentDeck.length);
    renderProgress();
    updateControlsForCard(card);

    fxHandle = window.WrappedCardFX.mount({
      backdrop: els.showcase,
      stage: els.stage,
      rig: els.rig,
      card: els.card,
      washEl: els.wash,
      award: {
        id: card.id,
        theme: card.theme,
        rarity: card.rarity,
        earned: card.rarity !== 'locked',
      },
      isUnlockMode: !!card.isSpecial || card.rarity === 'legendary',
      quickReveal: !!quickReveal,
      startBack: !!card.isGooseCard,
      introStar: !!introStar,
      onSwipeNext: () => {
        if (currentIndex < currentDeck.length - 1) mountCard(currentIndex + 1, true);
      },
      onSwipePrev: () => {
        if (currentIndex > 0) mountCard(currentIndex - 1, true);
      },
      onCardTap: () => {
        if (card.isGooseCard && fxHandle) {
          fxHandle.flip();
          syncReturnBtn();
        }
      },
    });
    syncReturnBtn();
  }

  function openShowcase() {
    if (window.WrappedCardSFX) window.WrappedCardSFX.unlock();
    els.card.classList.add('is-showing-back');
    els.showcase.style.opacity = '';
    els.showcase.classList.add('is-open');
    els.showcase.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-showcase-open');
    if (els.showcasePersonaName) {
      els.showcasePersonaName.textContent = currentPersona.label;
    }
    syncSoundIcon();

    // Плавно проявляем интерфейс после вспышки стартовой звёздочки
    const topBar = els.showcase.querySelector('.showcase-topbar');
    const bottomBar = els.showcase.querySelector('.showcase-bottombar');
    if (window.gsap) {
      [topBar, bottomBar, els.prevBtn, els.nextBtn].filter(Boolean).forEach((el) => {
        window.gsap.fromTo(
          el,
          { opacity: 0 },
          { opacity: 1, duration: 0.48, delay: 0.36, ease: 'power2.out' }
        );
      });
    }

    mountCard(0, false, true);
  }

  async function handleDownload() {
    const card = currentDeck[currentIndex];
    if (!card || !window.WrappedCardExport) return;
    try {
      const hideGoose = card.isGooseCard && fxHandle && fxHandle.isBack();
      const name = await window.WrappedCardExport.download(card, {
        personaLabel: currentPersona.label,
        hideGooseFace: hideGoose,
      });
      showToast(`Сохранено: ${name}`);
    } catch {
      showToast('Не удалось сохранить PNG');
    }
  }

  function closeShowcase() {
    const finishClose = () => {
      if (fxHandle) {
        fxHandle.destroy();
        fxHandle = null;
      }
      els.showcase.classList.remove('is-open');
      els.showcase.setAttribute('aria-hidden', 'true');
      els.showcase.style.opacity = '';
      document.body.classList.remove('is-showcase-open');
      isClosing = false;
      if (els.returnToClubBtn) els.returnToClubBtn.disabled = false;
      if (els.closeBtn) els.closeBtn.disabled = false;
    };

    if (window.gsap) {
      window.gsap.to(els.showcase, {
        opacity: 0,
        duration: 0.34,
        ease: 'power2.out',
        onComplete: finishClose,
      });
    } else {
      finishClose();
    }
  }

  function requestExitShowcase() {
    if (isClosing || !els.showcase.classList.contains('is-open')) return;
    isClosing = true;
    if (els.returnToClubBtn) els.returnToClubBtn.disabled = true;
    if (els.closeBtn) els.closeBtn.disabled = true;

    // Плавно скрываем панели, чтобы фокус был на карточке и взрыве звёзд
    const topBar = els.showcase.querySelector('.showcase-topbar');
    const bottomBar = els.showcase.querySelector('.showcase-bottombar');
    if (window.gsap) {
      [topBar, bottomBar, els.prevBtn, els.nextBtn].filter(Boolean).forEach((el) => {
        window.gsap.to(el, { opacity: 0, duration: 0.22, ease: 'power2.out' });
      });
    }

    if (fxHandle && typeof fxHandle.playExitSequence === 'function') {
      fxHandle.playExitSequence(closeShowcase);
    } else {
      closeShowcase();
    }
  }

  // Привязка событий
  els.prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) mountCard(currentIndex - 1, true);
  });
  els.nextBtn.addEventListener('click', () => {
    if (currentIndex < currentDeck.length - 1) mountCard(currentIndex + 1, true);
  });
  els.soundBtn.addEventListener('click', () => {
    if (!window.WrappedCardSFX) return;
    window.WrappedCardSFX.toggleMuted();
    syncSoundIcon();
  });
  els.downloadBtnBottom.addEventListener('click', handleDownload);
  if (els.returnToClubBtn) {
    els.returnToClubBtn.addEventListener('click', requestExitShowcase);
  }
  if (els.closeBtn) {
    els.closeBtn.addEventListener('click', requestExitShowcase);
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      requestExitShowcase();
    } else if (e.key === 'ArrowRight' && currentIndex < currentDeck.length - 1) {
      mountCard(currentIndex + 1, true);
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
      mountCard(currentIndex - 1, true);
    } else if (e.key === ' ' && currentDeck[currentIndex]?.isGooseCard && fxHandle) {
      e.preventDefault();
      fxHandle.flip();
      syncReturnBtn();
    }
  });

  // Инициализация — сразу открываем 3D-карточки Wrapped
  openShowcase();
})();
