/* ==========================================================================
   A Little World for You — Interactive Engine
   Reads 100% of editable content from window.SITE_CONFIG (config.js)
   ========================================================================== */

(() => {
  'use strict';

  const cfg = window.SITE_CONFIG;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------- POPULATE EDITABLE CONTENT -------------------- */
  document.title = `${cfg.siteTitle} ❤️`;
  document.getElementById('hero-name').textContent = cfg.girlfriend.name;
  document.getElementById('year-big').textContent = cfg.year;
  document.getElementById('foot-gf').textContent = cfg.girlfriend.name;
  document.getElementById('foot-bf').textContent = cfg.boyfriend.name;

  // Letter content
  document.getElementById('letter-salutation').textContent = cfg.letter.salutation;
  document.getElementById('letter-opening').textContent = cfg.letter.opening;
  const letterBody = document.getElementById('letter-body');
  cfg.letter.paragraphs.forEach((p) => {
    const el = document.createElement('p');
    el.textContent = p;
    letterBody.appendChild(el);
  });
  document.getElementById('letter-closing').textContent = cfg.letter.closing;
  document.getElementById('letter-signature').textContent = cfg.letter.signature;
  document.getElementById('letter-sig-name').textContent = cfg.letter.signatureName;
  document.getElementById('letter-ps').textContent = cfg.letter.ps;

  /* -------------------- LUCIDE-STYLE INLINE ICONS -------------------- */
  const ICONS = {
    smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
    sparkles: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    star: '<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',
    flower: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="6" r="2.5"/><circle cx="17.5" cy="9.5" r="2.5"/><circle cx="17.5" cy="15" r="2.5"/><circle cx="12" cy="18" r="2.5"/><circle cx="6.5" cy="15" r="2.5"/><circle cx="6.5" cy="9.5" r="2.5"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
    feather: '<path d="M20.2 12.2a6 6 0 0 0-8.5-8.5L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/>',
    crown: '<path d="M2 18h20L20 7l-5 4-3-6-3 6-5-4z"/>',
  };

  /* -------------------- 10 INTERACTIVE REASON CARDS -------------------- */
  const reasonsGrid = document.getElementById('reasons-grid');
  const reasonsCounter = document.getElementById('reasons-counter');
  const flippedReasons = new Set();

  cfg.reasons.forEach((item, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'reason-card';
    card.setAttribute('aria-label', `Reveal reason ${idx + 1}`);
    card.innerHTML = `
      <div class="reason-inner">
        <div class="reason-face reason-front">
          <svg class="reason-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            ${ICONS[item.icon] || ICONS.heart}
          </svg>
          <span class="reason-num">NO. ${String(idx + 1).padStart(2, '0')}</span>
        </div>
        <div class="reason-face reason-back">${item.text}</div>
      </div>
    `;
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
      flippedReasons.add(idx);
      reasonsCounter.textContent = flippedReasons.size === cfg.reasons.length
        ? 'All 10 opened — and there are still a thousand more ❤️'
        : `Tap a card to flip it · ${flippedReasons.size} of ${cfg.reasons.length} opened`;
      const r = card.getBoundingClientRect();
      spawnHearts(r.left + r.width / 2, r.top + r.height / 2, 10, 4.4);
    });
    reasonsGrid.appendChild(card);
  });

  /* -------------------- POLAROID SCRAPBOOK & LIGHTBOX -------------------- */
  const polaroidGrid = document.getElementById('polaroid-grid');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCaption = document.getElementById('lb-caption');
  const lbDate = document.getElementById('lb-date');
  let activePhotoIdx = 0;

  cfg.memories.forEach((m, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'polaroid';
    btn.innerHTML = `
      <span class="polaroid-tape" aria-hidden="true"></span>
      <div class="polaroid-frame ${m.contain ? 'contain' : ''}">
        <img src="${m.src}" alt="${m.caption}" ${m.pos ? `style="object-position:${m.pos}"` : ''} loading="lazy" />
      </div>
      <p class="polaroid-cap script-accent">${m.caption}</p>
      <span class="polaroid-date">${m.date}</span>
    `;
    btn.addEventListener('click', () => openLightbox(idx));
    polaroidGrid.appendChild(btn);
  });

  function openLightbox(idx) {
    activePhotoIdx = (idx + cfg.memories.length) % cfg.memories.length;
    const m = cfg.memories[activePhotoIdx];
    lbImg.src = m.src;
    lbImg.alt = m.caption;
    lbCaption.textContent = m.caption;
    lbDate.textContent = m.date;
    lightbox.hidden = false;
  }

  function closeLightbox() { lightbox.hidden = true; }
  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev').addEventListener('click', () => openLightbox(activePhotoIdx - 1));
  document.getElementById('lb-next').addEventListener('click', () => openLightbox(activePhotoIdx + 1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  window.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(activePhotoIdx - 1);
    if (e.key === 'ArrowRight') openLightbox(activePhotoIdx + 1);
  });

  /* -------------------- 6 PROMISES -------------------- */
  const promisesGrid = document.getElementById('promises-grid');
  cfg.promises.forEach((text) => {
    const card = document.createElement('div');
    card.className = 'promise-card';
    card.innerHTML = `<span class="promise-heart-badge" aria-hidden="true">♥</span><p>${text}</p>`;
    promisesGrid.appendChild(card);
  });

  /* -------------------- SCROLL PROGRESS, NAV & REVEAL -------------------- */
  const progressBar = document.getElementById('scroll-progress-bar');
  const navLinks = document.querySelectorAll('.chapter-links a');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function updateScrollUI() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : '0%';
  }
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.14 });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    });
  }, { rootMargin: '-40% 0px -45% 0px' });
  document.querySelectorAll('section.chapter').forEach((sec) => sectionObserver.observe(sec));

  menuToggle.addEventListener('click', () => {
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => { mobileDrawer.hidden = true; menuToggle.setAttribute('aria-expanded', 'false'); });
  });

  /* -------------------- AMBIENT FLOATING HEARTS & STARS CANVAS -------------------- */
  const ambientCanvas = document.getElementById('ambient-canvas');
  const aCtx = ambientCanvas.getContext('2d');
  let floaters = [];

  function resizeCanvases() {
    ambientCanvas.width = window.innerWidth;
    ambientCanvas.height = window.innerHeight;
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
    const count = Math.min(28, Math.max(12, Math.floor(window.innerWidth / 52)));
    floaters = Array.from({ length: count }, () => ({
      x: Math.random() * ambientCanvas.width,
      y: Math.random() * ambientCanvas.height,
      s: 6 + Math.random() * 8,
      vy: -(0.18 + Math.random() * 0.28),
      sway: Math.random() * Math.PI * 2,
      isHeart: Math.random() < 0.58,
      alpha: 0.14 + Math.random() * 0.22,
    }));
  }

  function drawTinyHeart(ctx, x, y, s, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.scale(s / 14, s / 14);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.bezierCurveTo(-9, 1, -9, -7, -3.5, -7);
    ctx.bezierCurveTo(-1, -7, 0, -4.5, 0, -4);
    ctx.bezierCurveTo(0, -4.5, 1, -7, 3.5, -7);
    ctx.bezierCurveTo(9, -7, 9, 1, 0, 6);
    ctx.fill();
    ctx.restore();
  }

  function animateAmbient() {
    if (!reducedMotion) {
      aCtx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
      for (const f of floaters) {
        f.y += f.vy;
        f.sway += 0.014;
        f.x += Math.sin(f.sway) * 0.22;
        if (f.y < -20) {
          f.y = ambientCanvas.height + 20;
          f.x = Math.random() * ambientCanvas.width;
        }
        if (f.isHeart) {
          drawTinyHeart(aCtx, f.x, f.y, f.s, '#E9A8BB', f.alpha);
        } else {
          aCtx.save();
          aCtx.globalAlpha = f.alpha * 1.1;
          aCtx.fillStyle = '#D7A15C';
          aCtx.beginPath();
          aCtx.arc(f.x, f.y, f.s * 0.2, 0, Math.PI * 2);
          aCtx.fill();
          aCtx.restore();
        }
      }
      requestAnimationFrame(animateAmbient);
    }
  }

  /* -------------------- FX CANVAS (HEARTS, CONFETTI, FIREWORKS) -------------------- */
  const fxCanvas = document.getElementById('fx-canvas');
  const fxCtx = fxCanvas.getContext('2d');
  let particles = [];

  function spawnHearts(x, y, count = 20, power = 6) {
    const cols = ['#B85C7A', '#E9A8BB', '#F8DCE5', '#E8C273'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.8) * power;
      particles.push({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 2,
        s: 9 + Math.random() * 9, color: cols[Math.floor(Math.random() * cols.length)],
        alpha: 1, decay: 0.013 + Math.random() * 0.01, kind: 'heart',
      });
    }
  }

  function spawnConfettiBurst(x, y, count = 48) {
    const cols = ['#E9A8BB', '#B85C7A', '#F2CB88', '#F8DCE5', '#FFF0D9'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 2.6 + Math.random() * 7.2;
      particles.push({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 2.6,
        s: 5 + Math.random() * 6, rot: Math.random() * Math.PI * 2, vRot: (Math.random() - 0.5) * 0.2,
        color: cols[Math.floor(Math.random() * cols.length)], alpha: 1, decay: 0.01 + Math.random() * 0.008, kind: 'conf',
      });
    }
  }

  function animateFx() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vy += p.kind === 'conf' ? 0.16 : 0.09;
      p.vx *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;
      if (p.alpha <= 0) { particles.splice(i, 1); continue; }
      if (p.kind === 'heart') {
        drawTinyHeart(fxCtx, p.x, p.y, p.s, p.color, p.alpha);
      } else {
        p.rot += p.vRot;
        fxCtx.save();
        fxCtx.globalAlpha = Math.max(0, p.alpha);
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate(p.rot);
        fxCtx.fillStyle = p.color;
        fxCtx.fillRect(-p.s / 2, -p.s * 0.3, p.s, p.s * 0.6);
        fxCtx.restore();
      }
    }
    requestAnimationFrame(animateFx);
  }

  /* -------------------- HERO & CELEBRATION ACTIONS -------------------- */
  document.getElementById('open-surprise-btn').addEventListener('click', (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    spawnHearts(r.left + r.width / 2, r.top + r.height / 2, 24, 6.4);
    document.getElementById('celebration').scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  });

  document.getElementById('celebrate-btn').addEventListener('click', () => {
    spawnConfettiBurst(window.innerWidth * 0.28, window.innerHeight * 0.38, 44);
    spawnConfettiBurst(window.innerWidth * 0.72, window.innerHeight * 0.36, 44);
    spawnHearts(window.innerWidth * 0.5, window.innerHeight * 0.42, 22, 6.2);
    document.getElementById('celebrate-msg').textContent = `Happy New Year ${cfg.year}, my ${cfg.girlfriend.name}! 🥂❤️`;
  });

  /* -------------------- ANIMATED ENVELOPE & PROGRESSIVE LETTER -------------------- */
  const envBtn = document.getElementById('envelope-btn');
  const envHint = document.getElementById('envelope-hint');
  const letterPaper = document.getElementById('letter-paper');
  const letterFooter = document.getElementById('letter-footer');

  function openLetterEnvelope() {
    if (envBtn.classList.contains('opening')) return;
    envBtn.classList.add('opening');
    envBtn.setAttribute('aria-expanded', 'true');
    const r = envBtn.getBoundingClientRect();
    spawnHearts(r.left + r.width / 2, r.top + r.height * 0.35, 16, 5.2);

    setTimeout(() => {
      envBtn.classList.add('hide');
      envHint.classList.add('hide');
      letterPaper.hidden = false;

      const paras = letterBody.querySelectorAll('p');
      paras.forEach((p, i) => {
        setTimeout(() => p.classList.add('shown'), reducedMotion ? 0 : 120 + i * 130);
      });
      setTimeout(() => letterFooter.classList.add('shown'), reducedMotion ? 0 : 160 + paras.length * 130);
    }, reducedMotion ? 0 : 620);
  }
  envBtn.addEventListener('click', openLetterEnvelope);

  /* -------------------- BACKGROUND MUSIC (ON BY DEFAULT + FADE!) -------------------- */
  const bgMusic = new Audio(cfg.audio.backgroundMusic);
  bgMusic.loop = true;
  bgMusic.volume = 0;
  let bgEnabled = true;
  let fadeTimer = null;

  const musicToggle = document.getElementById('music-toggle');
  const musicLabel = document.getElementById('music-label');

  function syncMusicUI() {
    musicToggle.classList.toggle('muted', !bgEnabled);
    musicToggle.setAttribute('aria-pressed', String(bgEnabled));
    musicToggle.setAttribute('aria-label', bgEnabled ? 'Turn background music off' : 'Turn background music on');
    musicToggle.title = bgEnabled ? 'Music: On' : 'Music: Off';
    musicLabel.textContent = bgEnabled ? 'Music On' : 'Music Off';
  }

  function fadeBgTo(target, done) {
    if (fadeTimer) clearInterval(fadeTimer);
    fadeTimer = setInterval(() => {
      const step = target > bgMusic.volume ? 0.04 : -0.05;
      const next = Math.max(0, Math.min(0.42, bgMusic.volume + step));
      bgMusic.volume = Math.min(next, target > bgMusic.volume ? target : next);
      if (Math.abs(bgMusic.volume - target) <= 0.045) {
        bgMusic.volume = target;
        clearInterval(fadeTimer);
        fadeTimer = null;
        if (done) done();
      }
    }, 60);
  }

  function tryStartMusic() {
    if (!bgEnabled || !bgMusic.paused) return;
    bgMusic.play().then(() => {
      fadeBgTo(0.4);
      removeAutoplayUnlock();
    }).catch(() => {});
  }

  function onFirstInteraction(e) {
    if (e.target && e.target.closest('#music-toggle')) return;
    tryStartMusic();
  }

  function removeAutoplayUnlock() {
    ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((ev) => {
      window.removeEventListener(ev, onFirstInteraction, true);
    });
  }

  syncMusicUI();
  tryStartMusic();
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((ev) => {
    window.addEventListener(ev, onFirstInteraction, true);
  });

  musicToggle.addEventListener('click', () => {
    bgEnabled = !bgEnabled;
    syncMusicUI();

    if (bgEnabled) {
      bgMusic.play().then(() => fadeBgTo(0.4)).catch(() => {});
    } else {
      removeAutoplayUnlock();
      fadeBgTo(0, () => bgMusic.pause());
    }
  });

  /* -------------------- FINAL HUG HEART EXPLOSION -------------------- */
  document.getElementById('hug-btn').addEventListener('click', (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    spawnHearts(r.left + r.width / 2, r.top + r.height / 2, 46, 8.2);
    spawnConfettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.48, 42);
    document.getElementById('hug-response').hidden = false;
  });

  /* -------------------- LOCK SCREEN -------------------- */
  const lockScreen = document.getElementById('lock-screen');
  const lockCard = document.getElementById('lock-card');
  const lockHint = document.getElementById('lock-hint');
  const lockError = document.getElementById('lock-error');
  const pinDots = document.querySelectorAll('#pin-dots span');
  const lockCfg = cfg.lock || { enabled: false };
  const secretCode = String(lockCfg.code || '1530');
  let enteredPin = '';
  let unlocked = !lockCfg.enabled;

  if (lockCfg.hint) lockHint.textContent = `Hint: ${lockCfg.hint}`;
  if (!lockCfg.enabled) {
    document.body.classList.remove('locked');
    lockScreen.classList.add('unlocked');
  }

  function renderPinDots() {
    pinDots.forEach((dot, i) => dot.classList.toggle('filled', i < enteredPin.length));
  }

  function triggerUnlock() {
    if (unlocked) return;
    unlocked = true;
    const r = lockCard.getBoundingClientRect();
    spawnHearts(r.left + r.width / 2, r.top + r.height * 0.4, 34, 7.2);
    spawnConfettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.42, 40);
    lockScreen.classList.add('unlocked');
    document.body.classList.remove('locked');
    tryStartMusic();
  }

  function checkPin() {
    if (enteredPin === secretCode) {
      lockError.textContent = '';
      triggerUnlock();
    } else {
      lockError.textContent = 'Almost! Try again ♥';
      lockCard.classList.remove('shake');
      void lockCard.offsetWidth;
      lockCard.classList.add('shake');
      setTimeout(() => {
        enteredPin = '';
        renderPinDots();
      }, 360);
    }
  }

  function pressLockKey(key) {
    if (unlocked) return;
    if (key === 'back') {
      enteredPin = enteredPin.slice(0, -1);
      lockError.textContent = '';
      renderPinDots();
      return;
    }
    if (key === 'enter') {
      if (enteredPin.length > 0) checkPin();
      return;
    }
    if (/^\d$/.test(key) && enteredPin.length < secretCode.length) {
      enteredPin += key;
      lockError.textContent = '';
      renderPinDots();
      if (enteredPin.length === secretCode.length) {
        setTimeout(checkPin, 140);
      }
    }
  }

  document.getElementById('lock-keypad').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-key]');
    if (btn) pressLockKey(btn.dataset.key);
  });

  window.addEventListener('keydown', (e) => {
    if (unlocked) return;
    if (/^\d$/.test(e.key)) pressLockKey(e.key);
    else if (e.key === 'Backspace') pressLockKey('back');
    else if (e.key === 'Enter') pressLockKey('enter');
  });

  /* -------------------- INIT -------------------- */
  resizeCanvases();
  animateAmbient();
  animateFx();
  window.addEventListener('resize', resizeCanvases);

  // Support optional ?open=letter query param for instant letter preview
  if (new URLSearchParams(window.location.search).get('open') === 'letter') {
    openLetterEnvelope();
  }
})();
