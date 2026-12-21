/* ════════════════════════════════════════════════════════════════════
   DRKXM EDITZ — BEYOND THE FRAME.
   Modular Vanilla JavaScript · Zero Frameworks · GitHub Pages Ready
   ════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  document.documentElement.classList.remove('no-js');

  /* ──────────────────────────────────────────────────────────────────
     01. CONFIGURATION & REAL MEDIA LIBRARY
     Add your real local MP4 files (./assets/videos/...) or verified
     YouTube video IDs here. Empty by default so zero fabricated video
     titles, statistics, or fake IDs are ever displayed.
     ────────────────────────────────────────────────────────────────── */
  const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@drkxm_editz';

  /**
   * Example entries when adding real edits:
   * {
   *   id: 'edit-01',
   *   type: 'mp4', // 'mp4' | 'youtube'
   *   src: './assets/videos/your-edit.mp4',
   *   previewSrc: './assets/videos/your-edit-preview.mp4', // optional muted hover preview
   *   thumb: './assets/thumbnails/your-edit.jpg',
   *   title: 'Exact Published Edit Title',
   *   category: 'ANIME', // ANIME | MOVIES | EMOTIONAL | ACTION | CINEMATIC
   *   aspect: 'landscape', // 'landscape' | 'portrait'
   *   duration: '0:42', // optional real duration
   *   externalUrl: 'https://www.youtube.com/watch?v=YOUR_ID'
   * }
   * {
   *   id: 'edit-02',
   *   type: 'youtube',
   *   youtubeId: 'YOUR_REAL_11_CHAR_ID',
   *   thumb: './assets/thumbnails/your-thumb.jpg',
   *   title: 'Exact Published YouTube Edit Title',
   *   category: 'MOVIES',
   *   aspect: 'portrait',
   *   externalUrl: 'https://www.youtube.com/shorts/YOUR_REAL_11_CHAR_ID'
   * }
   */
  const EDITS_LIBRARY = [
    {
      id: 'anime-short-01',
      type: 'youtube',
      youtubeId: '_xwZkuZRnYg',
      thumb: './assets/images/world-anime.jpg',
      title: 'Anime Edit',
      category: 'ANIME',
      aspect: 'portrait',
      externalUrl: 'https://youtube.com/shorts/_xwZkuZRnYg?si=egjLgbDQxhPJjGAX'
    },
    {
      id: 'movie-short-01',
      type: 'youtube',
      youtubeId: 'DR1JC4EktsI',
      thumb: './assets/images/world-movie.jpg',
      title: 'Movie Edit',
      category: 'MOVIES',
      aspect: 'portrait',
      externalUrl: 'https://youtube.com/shorts/DR1JC4EktsI?si=oHnArSW_KQ0MGREN'
    }
  ];

  /**
   * Explicit Studio Atmosphere Preview Reels so every control of the
   * fullscreen Black & Gold Video Player can be interactively tested
   * without inventing fake published YouTube edits.
   */
  const STUDIO_PREVIEW_REELS = [
    {
      id: 'preview-eclipse',
      type: 'canvas',
      theme: 'eclipse',
      category: 'STUDIO PREVIEW REEL',
      title: 'Gold Eclipse Motion Study (Demo Reel)',
      durationSec: 24,
      notice: 'STUDIO ATMOSPHERE PREVIEW — Add your real MP4s or verified YouTube video IDs to EDITS_LIBRARY in script.js.',
      externalUrl: YOUTUBE_CHANNEL_URL
    },
    {
      id: 'preview-slash',
      type: 'canvas',
      theme: 'slash',
      category: 'STUDIO PREVIEW REEL',
      title: 'Velocity Arc & Ember Study (Demo Reel)',
      durationSec: 20,
      notice: 'STUDIO ATMOSPHERE PREVIEW — Demonstrates playback, seeking, volume, keyboard shortcuts & fullscreen controls.',
      externalUrl: YOUTUBE_CHANNEL_URL
    },
    {
      id: 'preview-portal',
      type: 'canvas',
      theme: 'portal',
      category: 'STUDIO PREVIEW REEL',
      title: 'Anamorphic Gold Light Study (Demo Reel)',
      durationSec: 22,
      notice: 'STUDIO ATMOSPHERE PREVIEW — Watch all real published edits on youtube.com/@drkxm_editz.',
      externalUrl: YOUTUBE_CHANNEL_URL
    }
  ];

  /**
   * Optional real contact backend configuration.
   * - endpoint: Formspree / Web3Forms / custom POST URL returning JSON 2xx
   * - email: verified email address for mailto fallback
   * While unconfigured, the form NEVER fakes a successful submission.
   */
  const CONTACT_CONFIG = {
    endpoint: '',
    email: ''
  };

  /* ──────────────────────────────────────────────────────────────────
     02. ENVIRONMENT PREFERENCES & HELPERS
     ────────────────────────────────────────────────────────────────── */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isSmallScreen = () => window.innerWidth <= 768;

  const qs = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const s = Math.floor(seconds);
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${String(rem).padStart(2, '0')}`;
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = String(str);
    return div.innerHTML;
  }

  /* ──────────────────────────────────────────────────────────────────
     03. GOLD DUST PARTICLE ENGINE (rAF + Visibility Pausing)
     ────────────────────────────────────────────────────────────────── */
  function createParticleField(canvas, opts = {}) {
    if (!canvas || prefersReducedMotion) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const {
      density = 56,
      mobileDensity = 24,
      maxSize = 2.4,
      speed = 0.28,
      sparkChance = 0.14
    } = opts;

    let w = 0;
    let h = 0;
    let particles = [];
    let rafId = null;
    let isRunning = false;
    let isVisible = true;

    const colors = [
      '212, 175, 55',   // #D4AF37
      '245, 222, 154',  // #F5DE9A
      '153, 101, 21'    // #996515
    ];

    function seedParticles() {
      const target = isSmallScreen() ? mobileDensity : density;
      particles = Array.from({ length: target }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * maxSize,
        vx: (Math.random() - 0.42) * speed * 0.75,
        vy: -(0.12 + Math.random() * speed),
        alpha: 0.18 + Math.random() * 0.58,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.012 + Math.random() * 0.025,
        col: colors[Math.floor(Math.random() * colors.length)],
        isSpark: Math.random() < sparkChance
      }));
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    }

    function draw() {
      if (!isRunning) return;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.phaseSpeed;

        if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase);
        const a = p.alpha * twinkle;

        if (p.isSpark && p.r > 1.35) {
          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5.2);
          glow.addColorStop(0, `rgba(${p.col}, ${a * 0.72})`);
          glow.addColorStop(1, `rgba(${p.col}, 0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 5.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${p.col}, ${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    function start() {
      if (isRunning || !isVisible || document.hidden) return;
      isRunning = true;
      rafId = requestAnimationFrame(draw);
    }

    function stop() {
      isRunning = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resize();
    start();

    window.addEventListener('resize', () => {
      resize();
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible) start();
        else stop();
      }, { threshold: 0.02 });
      io.observe(canvas);
    }

    return { start, stop, destroy: () => { stop(); ctx.clearRect(0, 0, w, h); } };
  }

  /* ──────────────────────────────────────────────────────────────────
     04. CINEMATIC PRELOADER (MAX 2.5s · SESSION-ONCE · REDUCED MOTION)
     ────────────────────────────────────────────────────────────────── */
  function initPreloader() {
    const preloader = qs('#preloader');
    const bar = qs('#preloaderBar');
    const skipBtn = qs('#skipIntroBtn');
    const preCanvas = qs('#preloaderParticles');

    if (!preloader) {
      document.body.classList.add('intro-ready');
      return;
    }

    let seen = false;
    try {
      seen = sessionStorage.getItem('drkxm_intro_seen') === '1';
    } catch (_) {
      seen = false;
    }

    if (seen || prefersReducedMotion) {
      preloader.classList.add('is-hidden');
      document.body.classList.add('intro-ready');
      return;
    }

    document.body.classList.add('is-locked');
    const preField = createParticleField(preCanvas, {
      density: 46,
      mobileDensity: 20,
      maxSize: 2.0,
      speed: 0.35
    });

    const totalDuration = 2150; // strictly under 2.5 seconds max
    const startTs = performance.now();
    let finished = false;
    let progressRaf = null;

    function finishIntro() {
      if (finished) return;
      finished = true;
      if (progressRaf) cancelAnimationFrame(progressRaf);
      if (bar) bar.style.width = '100%';
      try {
        sessionStorage.setItem('drkxm_intro_seen', '1');
      } catch (_) {}

      preloader.classList.add('is-revealing');
      document.body.classList.remove('is-locked');
      document.body.classList.add('intro-ready');

      window.setTimeout(() => {
        if (preField) preField.destroy();
        preloader.classList.add('is-hidden');
      }, 760);
    }

    function tick(now) {
      if (finished) return;
      const pct = Math.min(1, (now - startTs) / totalDuration);
      if (bar) bar.style.width = `${(pct * 100).toFixed(1)}%`;
      if (pct >= 1) {
        finishIntro();
      } else {
        progressRaf = requestAnimationFrame(tick);
      }
    }

    progressRaf = requestAnimationFrame(tick);
    const safetyTimer = window.setTimeout(finishIntro, 2450); // hard 2.5s cap even on throttled tabs
    if (skipBtn) skipBtn.addEventListener('click', () => {
      window.clearTimeout(safetyTimer);
      finishIntro();
    });
    window.addEventListener('keydown', (e) => {
      if (!finished && (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ')) {
        finishIntro();
      }
    }, { once: true });
  }

  /* ──────────────────────────────────────────────────────────────────
     05. CUSTOM GOLDEN CURSOR & MAGNETIC BUTTONS (DESKTOP ONLY)
     ────────────────────────────────────────────────────────────────── */
  function initCursorAndMagnetics() {
    if (!isFinePointer || prefersReducedMotion) return;

    const dot = qs('#cursorDot');
    const ring = qs('#cursorRing');
    const labelEl = qs('#cursorLabel');
    if (!dot || !ring) return;

    document.body.classList.add('has-cursor');

    let mx = -100, my = -100;
    let rx = -100, ry = -100;
    let visible = false;

    window.addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
      if (!visible) {
        visible = true;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });

    function animateRing() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      requestAnimationFrame(animateRing);
    }
    requestAnimationFrame(animateRing);

    const interactiveSel = 'a, button, [role="button"], [role="slider"], input, textarea, .tool-card';

    document.addEventListener('pointerover', (e) => {
      const labeled = e.target.closest('[data-cursor]');
      const interactive = e.target.closest(interactiveSel);
      if (labeled) {
        ring.classList.add('is-labeled');
        ring.classList.remove('is-hover');
        if (labelEl) labelEl.textContent = labeled.dataset.cursor;
      } else if (interactive) {
        ring.classList.add('is-hover');
        ring.classList.remove('is-labeled');
        if (labelEl) labelEl.textContent = '';
      }
    });

    document.addEventListener('pointerout', (e) => {
      if (!e.relatedTarget || !e.relatedTarget.closest(interactiveSel)) {
        ring.classList.remove('is-hover', 'is-labeled');
        if (labelEl) labelEl.textContent = '';
      }
    });

    // Subtle magnetic hover pull
    qsa('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
        el.style.transform = `translate3d(${relX.toFixed(1)}px, ${relY.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ──────────────────────────────────────────────────────────────────
     06. NAVBAR SCROLL STATE, ACTIVE LINK & MOBILE DRAWER
     ────────────────────────────────────────────────────────────────── */
  function initNavigation() {
    const navbar = qs('#navbar');
    const progressLine = qs('#navScrollProgress');
    const navLinks = qsa('.nav-link');
    const mobileLinks = qsa('.mobile-link');
    const hamburger = qs('#hamburgerBtn');
    const drawer = qs('#mobileDrawer');
    const backdrop = qs('#mobileBackdrop');
    const closeBtn = qs('#mobileCloseBtn');

    function updateScroll() {
      const y = window.scrollY;
      if (navbar) navbar.classList.toggle('is-scrolled', y > 40);
      if (progressLine) {
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        progressLine.style.width = `${Math.min(100, (y / docH) * 100).toFixed(2)}%`;
      }
    }
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    // Highlight active section on scroll
    const sections = ['home', 'about', 'world', 'edits', 'toolkit', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const secObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          const mapped = id === 'world' ? 'edits' : id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === mapped);
          });
          mobileLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        });
      }, { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 });

      sections.forEach((s) => secObserver.observe(s));
    }

    // Mobile drawer controls
    let lastFocus = null;
    function openDrawer() {
      if (!drawer) return;
      lastFocus = document.activeElement;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      if (hamburger) {
        hamburger.classList.add('is-open');
        hamburger.setAttribute('aria-expanded', 'true');
      }
      document.body.classList.add('is-locked');
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      if (!drawer || !drawer.classList.contains('is-open')) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (hamburger) {
        hamburger.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
      document.body.classList.remove('is-locked');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    if (hamburger) {
      hamburger.addEventListener('click', () => {
        if (drawer && drawer.classList.contains('is-open')) closeDrawer();
        else openDrawer();
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    mobileLinks.forEach((l) => l.addEventListener('click', closeDrawer));

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    // Back to top button
    const topBtn = qs('#backToTopBtn');
    if (topBtn) {
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }
  }

  /* ──────────────────────────────────────────────────────────────────
     07. HERO PARALLAX & SCROLL REVEAL OBSERVER
     ────────────────────────────────────────────────────────────────── */
  function initMotionEffects() {
    // Scroll reveals
    const revealEls = qsa('[data-reveal]');
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const revealIO = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          if (delay > 0) {
            el.style.transitionDelay = `${delay}ms`;
          }
          el.classList.add('is-visible');
          obs.unobserve(el);
        });
      }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });

      revealEls.forEach((el) => revealIO.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // Subtle mouse-controlled parallax on hero media (desktop fine pointer)
    const heroMedia = qs('#heroMedia');
    const heroSection = qs('#home');
    if (heroMedia && heroSection && isFinePointer && !prefersReducedMotion) {
      let tx = 0, ty = 0, cx = 0, cy = 0;
      heroSection.addEventListener('pointermove', (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        tx = nx * -22;
        ty = ny * -16;
      }, { passive: true });
      heroSection.addEventListener('pointerleave', () => {
        tx = 0; ty = 0;
      });

      function tickParallax() {
        cx += (tx - cx) * 0.06;
        cy += (ty - cy) * 0.06;
        heroMedia.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
        requestAnimationFrame(tickParallax);
      }
      requestAnimationFrame(tickParallax);
    }

    // Ambient gold particle fields
    createParticleField(qs('#heroParticles'), {
      density: 62,
      mobileDensity: 24,
      maxSize: 2.3,
      speed: 0.3,
      sparkChance: 0.18
    });
    createParticleField(qs('#quoteParticles'), {
      density: 42,
      mobileDensity: 18,
      maxSize: 2.1,
      speed: 0.18,
      sparkChance: 0.12
    });

    // Subtle 3D tilt on Toolkit cards (desktop only)
    if (isFinePointer && !prefersReducedMotion) {
      qsa('.tilt-card').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          const rotX = (0.5 - py) * 10;
          const rotY = (px - 0.5) * 12;
          card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
          card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-6px)`;
        });
        card.addEventListener('pointerleave', () => {
          card.style.transform = '';
        });
      });
    }
  }

  /* ──────────────────────────────────────────────────────────────────
     08. FEATURED EDITS GALLERY + FULLSCREEN CINEMATIC VIDEO PLAYER
     ────────────────────────────────────────────────────────────────── */
  let activePlaylist = [];
  let currentTrackIndex = 0;
  let isPlayerOpen = false;
  let lastPlayerFocus = null;

  // Canvas Studio Preview state
  let previewRaf = null;
  let previewPlaying = false;
  let previewElapsed = 0;
  let previewDuration = 24;
  let previewLastTs = 0;
  let previewTheme = 'eclipse';
  let previewMuted = true;
  let previewVolume = 0.8;

  // Optional gentle Web Audio ambient drone when user unmutes preview
  let audioCtx = null;
  let audioGain = null;
  let audioOsc = null;

  function ensureAmbientAudio() {
    if (audioCtx) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
      audioGain = audioCtx.createGain();
      audioGain.gain.value = 0;
      audioOsc = audioCtx.createOscillator();
      audioOsc.type = 'sine';
      audioOsc.frequency.value = 110;
      const osc2 = audioCtx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.value = 164.81;
      const g2 = audioCtx.createGain();
      g2.gain.value = 0.25;
      audioOsc.connect(audioGain);
      osc2.connect(g2);
      g2.connect(audioGain);
      audioGain.connect(audioCtx.destination);
      audioOsc.start();
      osc2.start();
    } catch (_) {
      audioCtx = null;
    }
  }

  function updateAmbientGain() {
    if (!audioCtx || !audioGain) return;
    if (audioCtx.state === 'suspended' && previewPlaying && !previewMuted) {
      audioCtx.resume().catch(() => {});
    }
    const target = (isPlayerOpen && previewPlaying && !previewMuted) ? previewVolume * 0.045 : 0;
    audioGain.gain.setTargetAtTime(target, audioCtx.currentTime, 0.08);
  }

  function initEditsAndPlayer() {
    const filterBar = qs('#editFilters');
    const editsGrid = qs('#editsGrid');
    const premiereVault = qs('#premiereVault');

    const modal = qs('#videoPlayerModal');
    const backdrop = qs('#playerBackdrop');
    const shell = qs('#playerShell');
    const stage = qs('#playerStage');
    const videoEl = qs('#playerVideo');
    const iframeEl = qs('#playerIframe');
    const previewCanvas = qs('#playerPreviewCanvas');
    const pCtx = previewCanvas ? previewCanvas.getContext('2d') : null;

    const titleEl = qs('#playerTitle');
    const catEl = qs('#playerCategory');
    const indexEl = qs('#playerIndexLabel');
    const noticeEl = qs('#playerNotice');
    const extLinkEl = qs('#playerExternalLink');
    const closeBtn = qs('#playerCloseBtn');
    const prevBtn = qs('#playerPrevBtn');
    const nextBtn = qs('#playerNextBtn');
    const playPauseBtn = qs('#playerPlayPauseBtn');
    const centerPlayBtn = qs('#playerCenterPlayBtn');
    const centerIcon = qs('#playerCenterIcon');
    const muteBtn = qs('#playerMuteBtn');
    const muteIcon = qs('#playerMuteIcon');
    const volSlider = qs('#playerVolumeSlider');
    const fsBtn = qs('#playerFullscreenBtn');
    const timeEl = qs('#playerTime');
    const progressEl = qs('#playerProgress');
    const progressFill = qs('#playerProgressFill');
    const progressThumb = qs('#playerProgressThumb');

    let currentFilter = 'ALL';
    let filteredEdits = [];

    // Build filter buttons strictly from categories with real content
    function renderFilters() {
      if (!filterBar) return;
      if (!EDITS_LIBRARY.length) {
        filterBar.innerHTML = '';
        filterBar.hidden = true;
        return;
      }

      const uniqueCats = Array.from(new Set(EDITS_LIBRARY.map((item) => item.category.toUpperCase())));
      const cats = ['ALL', ...uniqueCats];
      filterBar.hidden = false;
      filterBar.innerHTML = cats.map((cat) => (
        `<button type="button" class="filter-btn${cat === currentFilter ? ' active' : ''}" role="tab" aria-selected="${cat === currentFilter}" data-filter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )).join('');

      qsa('.filter-btn', filterBar).forEach((btn) => {
        btn.addEventListener('click', () => {
          currentFilter = btn.dataset.filter;
          qsa('.filter-btn', filterBar).forEach((b) => {
            const act = b.dataset.filter === currentFilter;
            b.classList.toggle('active', act);
            b.setAttribute('aria-selected', String(act));
          });
          renderEditsGrid();
        });
      });
    }

    function renderEditsGrid() {
      if (!editsGrid || !premiereVault) return;
      if (!EDITS_LIBRARY.length) {
        editsGrid.hidden = true;
        premiereVault.hidden = false;
        return;
      }

      premiereVault.hidden = true;
      editsGrid.hidden = false;
      filteredEdits = currentFilter === 'ALL'
        ? [...EDITS_LIBRARY]
        : EDITS_LIBRARY.filter((e) => e.category.toUpperCase() === currentFilter);

      const cardsMarkup = filteredEdits.map((item, idx) => {
        const cls = item.aspect === 'portrait'
          ? 'edit-card edit-card--portrait'
          : (idx === 0 && currentFilter === 'ALL' ? 'edit-card edit-card--featured' : 'edit-card');
        const previewTag = item.previewSrc
          ? `<video src="${escapeHtml(item.previewSrc)}" muted loop playsinline preload="none"></video>`
          : '';
        const durTag = item.duration
          ? `<span class="edit-card__duration">${escapeHtml(item.duration)}</span>`
          : '';
        const extLink = item.externalUrl
          ? `<a href="${escapeHtml(item.externalUrl)}" target="_blank" rel="noopener noreferrer" class="text-link mono-label">YOUTUBE &#8599;</a>`
          : '';

        return `
          <article class="${cls}" data-edit-index="${idx}">
            <div class="edit-card__media" data-cursor="WATCH">
              <img src="${escapeHtml(item.thumb)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" />
              ${previewTag}
              <button type="button" class="edit-card__play" data-open-edit="${idx}" aria-label="Play ${escapeHtml(item.title)}">&#9654;</button>
              ${durTag}
            </div>
            <div class="edit-card__body">
              <div>
                <span class="mono-label">${escapeHtml(item.category)}</span>
                <h3 class="edit-card__title">${escapeHtml(item.title)}</h3>
              </div>
              <div class="edit-card__actions">
                <button type="button" class="text-link mono-label" data-open-edit="${idx}">PLAY &#9654;</button>
                ${extLink}
              </div>
            </div>
          </article>
        `;
      }).join('');

      const allPortrait = filteredEdits.every((e) => e.aspect === 'portrait');
      const showCompanion = allPortrait && (filteredEdits.length === 1 || filteredEdits.length === 2);
      const companionCls = filteredEdits.length === 2
        ? 'edit-companion edit-companion--narrow'
        : 'edit-companion';
      const companionMarkup = showCompanion
        ? `
          <aside class="${companionCls}">
            <img src="./assets/thumbnails/channel-premiere.jpg" alt="" class="edit-companion__bg" loading="lazy" decoding="async" aria-hidden="true" />
            <div class="edit-companion__scrim" aria-hidden="true"></div>
            <div class="edit-companion__content">
              <span class="mono-label gold-text">OFFICIAL CHANNEL &middot; @DRKXM_EDITZ</span>
              <h3 class="edit-companion__title">MORE ON <span class="gold-text">YOUTUBE.</span></h3>
              <p class="edit-companion__desc">
                Stream the latest Anime, Movie, Emotional, Action, Cinematic and Short-Form edits directly on the official channel.
              </p>
              <div class="edit-companion__actions">
                <a href="${YOUTUBE_CHANNEL_URL}" target="_blank" rel="noopener noreferrer" class="btn btn--gold magnetic" data-magnetic>
                  <span>&#9654;</span>
                  <span>VISIT YOUTUBE CHANNEL</span>
                  <span aria-hidden="true">&#8599;</span>
                </a>
                <a href="${YOUTUBE_CHANNEL_URL}/shorts" target="_blank" rel="noopener noreferrer" class="btn btn--ghost magnetic" data-magnetic>
                  <span>BROWSE SHORTS &#8599;</span>
                </a>
              </div>
            </div>
          </aside>
        `
        : '';

      editsGrid.innerHTML = cardsMarkup + companionMarkup;

      qsa('[data-open-edit]', editsGrid).forEach((btn) => {
        btn.addEventListener('click', () => {
          openPlayer(filteredEdits, Number(btn.dataset.openEdit));
        });
      });

      // Muted hover video preview when available
      qsa('.edit-card', editsGrid).forEach((card) => {
        const vid = qs('video', card);
        if (!vid) return;
        card.addEventListener('pointerenter', () => {
          vid.classList.add('is-playing');
          vid.play().catch(() => {});
        });
        card.addEventListener('pointerleave', () => {
          vid.pause();
          vid.classList.remove('is-playing');
        });
      });
    }

    // Wire Editing World panels to filter if available
    qsa('[data-world-filter]').forEach((panel) => {
      panel.addEventListener('click', () => {
        const target = panel.dataset.worldFilter;
        if (EDITS_LIBRARY.some((e) => e.category.toUpperCase() === target)) {
          currentFilter = target;
          renderFilters();
          renderEditsGrid();
        }
      });
    });

    renderFilters();
    renderEditsGrid();

    // ── Studio Atmosphere Canvas Motion Reel Renderer ──
    function drawPreviewFrame(t) {
      if (!pCtx || !previewCanvas) return;
      const w = previewCanvas.width;
      const h = previewCanvas.height;
      pCtx.fillStyle = '#000000';
      pCtx.fillRect(0, 0, w, h);

      const prog = t / previewDuration;
      const cx = w * 0.5;
      const cy = h * 0.5;

      // Ambient gold radial bloom
      const rad = pCtx.createRadialGradient(
        cx + Math.sin(t * 0.6) * 120,
        cy + Math.cos(t * 0.45) * 40,
        10,
        cx,
        cy,
        w * 0.56
      );
      rad.addColorStop(0, 'rgba(245, 222, 154, 0.22)');
      rad.addColorStop(0.35, 'rgba(212, 175, 55, 0.11)');
      rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      pCtx.fillStyle = rad;
      pCtx.fillRect(0, 0, w, h);

      if (previewTheme === 'eclipse') {
        const r = 135 + Math.sin(t * 0.9) * 10;
        pCtx.save();
        pCtx.strokeStyle = 'rgba(245, 222, 154, 0.72)';
        pCtx.lineWidth = 2.5;
        pCtx.shadowColor = '#D4AF37';
        pCtx.shadowBlur = 34;
        pCtx.beginPath();
        pCtx.arc(cx, cy, r, 0, Math.PI * 2);
        pCtx.stroke();

        // Orbiting diamond flare
        const a = t * 0.85;
        const fx = cx + Math.cos(a) * r;
        const fy = cy + Math.sin(a) * r;
        const flare = pCtx.createRadialGradient(fx, fy, 1, fx, fy, 52);
        flare.addColorStop(0, 'rgba(255, 248, 220, 0.95)');
        flare.addColorStop(0.35, 'rgba(212, 175, 55, 0.4)');
        flare.addColorStop(1, 'rgba(0,0,0,0)');
        pCtx.fillStyle = flare;
        pCtx.beginPath();
        pCtx.arc(fx, fy, 52, 0, Math.PI * 2);
        pCtx.fill();
        pCtx.restore();
      } else if (previewTheme === 'slash') {
        for (let k = 0; k < 3; k++) {
          const phase = ((t * 0.55 + k * 0.33) % 1);
          const x0 = w * (0.1 + phase * 0.12);
          const y0 = h * (0.78 - k * 0.08);
          const x1 = w * (0.85 + phase * 0.08);
          const y1 = h * (0.24 + k * 0.08);
          const grad = pCtx.createLinearGradient(x0, y0, x1, y1);
          grad.addColorStop(0, 'rgba(153,101,21,0)');
          grad.addColorStop(0.5, `rgba(245,222,154,${Math.sin(phase * Math.PI) * 0.85})`);
          grad.addColorStop(1, 'rgba(153,101,21,0)');
          pCtx.strokeStyle = grad;
          pCtx.lineWidth = 3 - k * 0.6;
          pCtx.beginPath();
          pCtx.moveTo(x0, y0);
          pCtx.quadraticCurveTo(cx, cy - 110 + k * 40, x1, y1);
          pCtx.stroke();
        }
      } else {
        // Portal anamorphic light lines
        const slitW = 36 + Math.sin(t * 1.1) * 18;
        const g = pCtx.createLinearGradient(cx - slitW * 2, 0, cx + slitW * 2, 0);
        g.addColorStop(0, 'rgba(212,175,55,0)');
        g.addColorStop(0.5, 'rgba(245,222,154,0.45)');
        g.addColorStop(1, 'rgba(212,175,55,0)');
        pCtx.fillStyle = g;
        pCtx.fillRect(cx - slitW * 2, h * 0.14, slitW * 4, h * 0.72);
      }

      // Deterministic floating dust motes
      for (let i = 0; i < 42; i++) {
        const px = ((i * 197.3 + t * (28 + (i % 7) * 9)) % (w + 40)) - 20;
        const py = ((i * 113.1 - t * (16 + (i % 5) * 7)) % h + h) % h;
        const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2 + i));
        pCtx.fillStyle = `rgba(245, 222, 154, ${alpha.toFixed(2)})`;
        pCtx.beginPath();
        pCtx.arc(px, py, 1 + (i % 3) * 0.75, 0, Math.PI * 2);
        pCtx.fill();
      }

      // Center title watermark
      pCtx.textAlign = 'center';
      pCtx.fillStyle = 'rgba(245, 222, 154, 0.92)';
      pCtx.font = '700 46px Cinzel, Georgia, serif';
      pCtx.fillText('DRKXM EDITZ', cx, cy + 10);

      pCtx.fillStyle = 'rgba(245, 245, 245, 0.62)';
      pCtx.font = '400 15px "Space Mono", monospace';
      pCtx.fillText('STUDIO ATMOSPHERE PREVIEW  ·  BEYOND THE FRAME.', cx, cy + 48);

      // Subtle cinema letterbox frame lines
      pCtx.strokeStyle = 'rgba(212, 175, 55, 0.25)';
      pCtx.lineWidth = 1;
      pCtx.strokeRect(36, 36, w - 72, h - 72);

      // Bottom inner progress whisper
      pCtx.fillStyle = 'rgba(212, 175, 55, 0.55)';
      pCtx.fillRect(36, h - 38, (w - 72) * Math.min(1, prog), 2);
    }

    function stopPreviewLoop() {
      previewPlaying = false;
      if (previewRaf) {
        cancelAnimationFrame(previewRaf);
        previewRaf = null;
      }
      updateAmbientGain();
    }

    function tickPreview(now) {
      if (!previewPlaying || !isPlayerOpen) return;
      const dt = Math.min(0.1, (now - previewLastTs) / 1000);
      previewLastTs = now;
      previewElapsed += dt;
      if (previewElapsed >= previewDuration) {
        previewElapsed = 0;
      }
      drawPreviewFrame(previewElapsed);
      updateProgressUI(previewElapsed, previewDuration);
      previewRaf = requestAnimationFrame(tickPreview);
    }

    function updateProgressUI(cur, dur) {
      const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
      if (progressFill) progressFill.style.width = `${pct.toFixed(2)}%`;
      if (progressThumb) progressThumb.style.left = `${pct.toFixed(2)}%`;
      if (progressEl) progressEl.setAttribute('aria-valuenow', String(Math.round(pct)));
      if (timeEl) timeEl.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
    }

    function syncPlayButtons(playing) {
      if (playPauseBtn) playPauseBtn.innerHTML = playing ? '&#10074;&#10074;' : '&#9654;';
      if (centerIcon) centerIcon.innerHTML = playing ? '&#10074;&#10074;' : '&#9654;';
      if (centerPlayBtn) centerPlayBtn.classList.toggle('is-hidden-playing', playing);
    }

    function syncMuteUI() {
      const track = activePlaylist[currentTrackIndex];
      const muted = track && track.type === 'mp4' ? videoEl.muted : previewMuted;
      if (muteIcon) muteIcon.textContent = muted ? 'OFF' : 'VOL';
    }

    function loadTrack(idx) {
      const track = activePlaylist[idx];
      if (!track) return;
      currentTrackIndex = idx;

      // Reset all media surfaces first
      stopPreviewLoop();
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.load();
      videoEl.hidden = true;
      iframeEl.removeAttribute('src');
      iframeEl.hidden = true;
      previewCanvas.hidden = true;

      if (titleEl) titleEl.textContent = track.title;
      if (catEl) catEl.textContent = track.category;
      if (indexEl) indexEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(activePlaylist.length).padStart(2, '0')}`;
      if (extLinkEl) extLinkEl.href = track.externalUrl || YOUTUBE_CHANNEL_URL;
      if (prevBtn) prevBtn.disabled = activePlaylist.length <= 1;
      if (nextBtn) nextBtn.disabled = activePlaylist.length <= 1;

      if (noticeEl) {
        if (track.notice) {
          noticeEl.textContent = track.notice;
          noticeEl.hidden = false;
        } else {
          noticeEl.hidden = true;
        }
      }

      if (track.type === 'mp4') {
        videoEl.hidden = false;
        videoEl.src = track.src;
        videoEl.volume = previewVolume;
        videoEl.muted = false;
        centerPlayBtn.hidden = false;
        progressEl.parentElement.style.opacity = '1';
        updateProgressUI(0, 0);
        syncPlayButtons(false);
        syncMuteUI();
      } else if (track.type === 'youtube') {
        iframeEl.hidden = false;
        iframeEl.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(track.youtubeId)}?rel=0&modestbranding=1&autoplay=0`;
        centerPlayBtn.hidden = true;
        progressEl.parentElement.style.opacity = '0.45';
        updateProgressUI(0, 0);
        syncPlayButtons(false);
      } else {
        previewCanvas.hidden = false;
        previewTheme = track.theme || 'eclipse';
        previewDuration = track.durationSec || 24;
        previewElapsed = 0;
        centerPlayBtn.hidden = false;
        progressEl.parentElement.style.opacity = '1';
        drawPreviewFrame(0);
        updateProgressUI(0, previewDuration);
        syncPlayButtons(false);
        syncMuteUI();
      }
    }

    function openPlayer(playlist, startIndex = 0) {
      if (!modal || !playlist.length) return;
      lastPlayerFocus = document.activeElement;
      activePlaylist = playlist;
      isPlayerOpen = true;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
      loadTrack(startIndex);
      if (closeBtn) closeBtn.focus();
    }

    function closePlayer() {
      if (!modal || !isPlayerOpen) return;
      isPlayerOpen = false;
      stopPreviewLoop();
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.load();
      iframeEl.removeAttribute('src');
      if (document.fullscreenElement === shell && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
      syncPlayButtons(false);
      if (lastPlayerFocus && typeof lastPlayerFocus.focus === 'function') lastPlayerFocus.focus();
    }

    function togglePlay() {
      const track = activePlaylist[currentTrackIndex];
      if (!track || track.type === 'youtube') return;
      if (track.type === 'mp4') {
        if (videoEl.paused) videoEl.play().catch(() => {});
        else videoEl.pause();
      } else {
        previewPlaying = !previewPlaying;
        if (previewPlaying) {
          previewLastTs = performance.now();
          previewRaf = requestAnimationFrame(tickPreview);
        } else {
          if (previewRaf) cancelAnimationFrame(previewRaf);
        }
        syncPlayButtons(previewPlaying);
        updateAmbientGain();
      }
    }

    function toggleMute() {
      const track = activePlaylist[currentTrackIndex];
      if (!track) return;
      if (track.type === 'mp4') {
        videoEl.muted = !videoEl.muted;
      } else {
        previewMuted = !previewMuted;
        if (!previewMuted) ensureAmbientAudio();
        updateAmbientGain();
      }
      syncMuteUI();
    }

    function toggleFullscreen() {
      if (!shell) return;
      if (!document.fullscreenElement) {
        if (shell.requestFullscreen) shell.requestFullscreen().catch(() => {});
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }

    function prevTrack() {
      if (activePlaylist.length <= 1) return;
      loadTrack((currentTrackIndex - 1 + activePlaylist.length) % activePlaylist.length);
    }

    function nextTrack() {
      if (activePlaylist.length <= 1) return;
      loadTrack((currentTrackIndex + 1) % activePlaylist.length);
    }

    function seekToFraction(frac) {
      const f = Math.min(1, Math.max(0, frac));
      const track = activePlaylist[currentTrackIndex];
      if (!track) return;
      if (track.type === 'mp4' && Number.isFinite(videoEl.duration)) {
        videoEl.currentTime = videoEl.duration * f;
      } else if (track.type === 'canvas') {
        previewElapsed = previewDuration * f;
        drawPreviewFrame(previewElapsed);
        updateProgressUI(previewElapsed, previewDuration);
      }
    }

    // Bind local MP4 events
    if (videoEl) {
      videoEl.addEventListener('play', () => syncPlayButtons(true));
      videoEl.addEventListener('pause', () => syncPlayButtons(false));
      videoEl.addEventListener('timeupdate', () => updateProgressUI(videoEl.currentTime, videoEl.duration));
      videoEl.addEventListener('loadedmetadata', () => updateProgressUI(0, videoEl.duration));
      videoEl.addEventListener('ended', () => syncPlayButtons(false));
    }

    // Bind buttons
    if (closeBtn) closeBtn.addEventListener('click', closePlayer);
    if (backdrop) backdrop.addEventListener('click', closePlayer);
    if (playPauseBtn) playPauseBtn.addEventListener('click', togglePlay);
    if (centerPlayBtn) centerPlayBtn.addEventListener('click', togglePlay);
    if (muteBtn) muteBtn.addEventListener('click', toggleMute);
    if (fsBtn) fsBtn.addEventListener('click', toggleFullscreen);
    if (prevBtn) prevBtn.addEventListener('click', prevTrack);
    if (nextBtn) nextBtn.addEventListener('click', nextTrack);

    if (volSlider) {
      volSlider.addEventListener('input', () => {
        previewVolume = Number(volSlider.value);
        videoEl.volume = previewVolume;
        if (previewVolume > 0 && videoEl.muted) videoEl.muted = false;
        updateAmbientGain();
        syncMuteUI();
      });
    }

    // Scrubber click & drag
    if (progressEl) {
      let scrubbing = false;
      const updateFromEvent = (e) => {
        const rect = progressEl.getBoundingClientRect();
        seekToFraction((e.clientX - rect.left) / rect.width);
      };
      progressEl.addEventListener('pointerdown', (e) => {
        scrubbing = true;
        progressEl.setPointerCapture(e.pointerId);
        updateFromEvent(e);
      });
      progressEl.addEventListener('pointermove', (e) => {
        if (scrubbing) updateFromEvent(e);
      });
      progressEl.addEventListener('pointerup', () => { scrubbing = false; });
      progressEl.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const track = activePlaylist[currentTrackIndex];
          if (track && track.type === 'mp4') videoEl.currentTime = Math.min(videoEl.duration || 0, videoEl.currentTime + 5);
          else if (track && track.type === 'canvas') seekToFraction((previewElapsed + 2) / previewDuration);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const track = activePlaylist[currentTrackIndex];
          if (track && track.type === 'mp4') videoEl.currentTime = Math.max(0, videoEl.currentTime - 5);
          else if (track && track.type === 'canvas') seekToFraction((previewElapsed - 2) / previewDuration);
        }
      });
    }

    // Launch Preview Player from Premiere Vault buttons
    const launchBtn1 = qs('#launchPreviewPlayerBtn');
    const launchBtn2 = qs('#openStudioPreviewBtn');
    [launchBtn1, launchBtn2].forEach((b) => {
      if (b) b.addEventListener('click', () => openPlayer(STUDIO_PREVIEW_REELS, 0));
    });

    // Touch swipe prev/next on player stage
    if (stage) {
      let sx = 0;
      stage.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 65) {
          if (dx < 0) nextTrack();
          else prevTrack();
        }
      }, { passive: true });
    }

    // Keyboard shortcuts strictly when player modal is open
    window.addEventListener('keydown', (e) => {
      if (!isPlayerOpen) return;
      if (e.target.matches('input, textarea')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closePlayer();
      } else if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevTrack();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextTrack();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleMute();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      }
    });
  }

  /* ──────────────────────────────────────────────────────────────────
     10. BEFORE / AFTER COMPARISON SLIDER (MOUSE, TOUCH & KEYBOARD)
     ────────────────────────────────────────────────────────────────── */
  function initComparisonSlider() {
    const section = qs('#compare');
    const frame = qs('#compareFrame');
    const handle = qs('#compareHandle');
    const beforeImg = qs('#compareBeforeImg');
    const afterImg = qs('#compareAfterImg');

    if (!section || !frame || !handle) return;

    // Gracefully hide section if either matching plate is unavailable
    function hideIfBroken() {
      section.hidden = true;
    }
    if (beforeImg) {
      beforeImg.addEventListener('error', hideIfBroken);
      if (beforeImg.complete && beforeImg.naturalWidth === 0) hideIfBroken();
    }
    if (afterImg) {
      afterImg.addEventListener('error', hideIfBroken);
      if (afterImg.complete && afterImg.naturalWidth === 0) hideIfBroken();
    }

    let percent = 50;
    let dragging = false;

    function setSplit(val) {
      percent = Math.min(100, Math.max(0, val));
      frame.style.setProperty('--split', `${percent.toFixed(2)}%`);
      handle.setAttribute('aria-valuenow', String(Math.round(percent)));
    }

    function updateFromClientX(clientX) {
      const rect = frame.getBoundingClientRect();
      setSplit(((clientX - rect.left) / rect.width) * 100);
    }

    frame.addEventListener('pointerdown', (e) => {
      dragging = true;
      frame.classList.add('is-dragging');
      frame.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    frame.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    function endDrag() {
      dragging = false;
      frame.classList.remove('is-dragging');
    }
    frame.addEventListener('pointerup', endDrag);
    frame.addEventListener('pointercancel', endDrag);

    handle.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 10 : 3;
      if (e.key === 'ArrowLeft') { e.preventDefault(); setSplit(percent - step); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); setSplit(percent + step); }
      else if (e.key === 'Home') { e.preventDefault(); setSplit(0); }
      else if (e.key === 'End') { e.preventDefault(); setSplit(100); }
    });

    setSplit(50);
  }

  /* ──────────────────────────────────────────────────────────────────
     11. CONTACT FORM (HONEST — NEVER FAKES SUBMISSION)
     ────────────────────────────────────────────────────────────────── */
  function initContactForm() {
    const form = qs('#contactForm');
    const statusEl = qs('#formStatus');
    const submitBtn = qs('#contactSubmitBtn');
    if (!form || !statusEl) return;

    function showStatus(html, isError = false) {
      statusEl.innerHTML = html;
      statusEl.classList.toggle('is-error', isError);
      statusEl.hidden = false;
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        showStatus('Please fill in your name, email, and message before sending.', true);
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus('Please enter a valid email address.', true);
        return;
      }

      // 1) Configured backend endpoint (real HTTP POST)
      if (CONTACT_CONFIG.endpoint) {
        if (submitBtn) submitBtn.disabled = true;
        try {
          const res = await fetch(CONTACT_CONFIG.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, message })
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          form.reset();
          showStatus('Thank you — your message was delivered.');
        } catch (_) {
          showStatus(
            `Message could not be sent right now. Please reach out directly via <a href="${YOUTUBE_CHANNEL_URL}" target="_blank" rel="noopener noreferrer">@drkxm_editz on YouTube &#8599;</a>.`,
            true
          );
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
        return;
      }

      // 2) Configured real email mailto fallback
      if (CONTACT_CONFIG.email) {
        const subject = encodeURIComponent(`DRKXM EDITZ Inquiry from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
        window.location.href = `mailto:${CONTACT_CONFIG.email}?subject=${subject}&body=${body}`;
        showStatus(`Opening your email app to send your message to <strong>${escapeHtml(CONTACT_CONFIG.email)}</strong>.`);
        return;
      }

      // 3) No backend/email configured — be 100% honest, NEVER fake success!
      const draft = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      let copiedNote = '';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(draft);
          copiedNote = ' Your message draft has been copied to your clipboard.';
        }
      } catch (_) {}

      showStatus(
        `No contact email or form backend is connected yet, so this message was <strong>not</strong> sent.${copiedNote} Reach out directly on the official channel: <a href="${YOUTUBE_CHANNEL_URL}" target="_blank" rel="noopener noreferrer">youtube.com/@drkxm_editz &#8599;</a>.`,
        true
      );
    });
  }

  /* ──────────────────────────────────────────────────────────────────
     12. BOOTSTRAP ALL MODULES
     ────────────────────────────────────────────────────────────────── */
  function init() {
    initPreloader();
    initNavigation();
    initMotionEffects();
    initEditsAndPlayer();
    initComparisonSlider();
    initContactForm();
    initCursorAndMagnetics();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
