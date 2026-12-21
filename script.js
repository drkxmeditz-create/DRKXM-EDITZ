/* ==========================================================================
   DRKXM EDITZ — Interactive Cinema Engine
   Vanilla JS | Zero dependencies | Video Player & Preview Reel Support
   ========================================================================== */

'use strict';

const YOUTUBE_CHANNEL_URL = 'http://www.youtube.com/@drkxm_editz';

/* --------------------------------------------------------------------------
   PROJECT MEDIA ARCHIVE — TAMIL MOVIE EDITS, MARVEL EDITS & ANIME EDITS
   To plug in real video files later:
   - Set `videoSrc: 'assets/videos/your-edit.mp4'` for native HTML5 playback, OR
   - Set `youtubeId: 'YOUR_VIDEO_ID'` for an embedded YouTube player.
   - Replace `poster` with your own edit thumbnail whenever ready.
   When both `videoSrc` and `youtubeId` are empty, the player runs a smooth
   cinematic preview reel using the poster artwork and interactive timeline.
   -------------------------------------------------------------------------- */
const EDITS_DATA = [
  {
    id: 'tamil-movie-edits',
    number: '01',
    title: 'TAMIL MOVIE EDITS',
    category: 'tamil',
    categoryLabel: 'TAMIL MOVIES',
    duration: 'SHORT',
    durationSec: 45,
    format: 'YOUTUBE SHORT • 9:16',
    poster: 'assets/tamil-cover.jpg',
    posterPosition: 'center 25%',
    description: 'Theatrical mass cuts, haunting BGMs, and high-contrast slow motion crafted from iconic Tamil cinema moments.',
    videoSrc: '',
    youtubeId: 'itMtkFOtaRc',
    isShort: true,
    youtubeUrl: 'https://youtube.com/shorts/itMtkFOtaRc?si=NYPskQzO0ay-8OBA',
    featured: true
  },
  {
    id: 'marvel-edits',
    number: '02',
    title: 'MARVEL EDITS',
    category: 'marvel',
    categoryLabel: 'MARVEL',
    duration: 'SHORT',
    durationSec: 38,
    format: 'YOUTUBE SHORT • 9:16',
    poster: 'assets/marvel-cover.jpg',
    posterFit: 'contain',
    posterBg: '#000000',
    description: 'Dark noir frames, hero build-ups, and hard-hitting score drops cut across the Marvel universe.',
    videoSrc: '',
    youtubeId: 'SRA6gOOYOvE',
    isShort: true,
    youtubeUrl: 'https://youtube.com/shorts/SRA6gOOYOvE?si=9huX3JcLOQZnyeIK',
    featured: false
  },
  {
    id: 'anime-edits',
    number: '03',
    title: 'ANIME EDITS',
    category: 'anime',
    categoryLabel: 'ANIME',
    duration: 'SHORT',
    durationSec: 42,
    format: 'YOUTUBE SHORT • 9:16',
    poster: 'assets/anime-cover.jpg',
    posterPosition: 'center 22%',
    description: 'Razor-sharp rhythm, atmospheric tension, and fluid visual storytelling shaped around anime sequences.',
    videoSrc: '',
    youtubeId: '_xwZkuZRnYg',
    isShort: true,
    youtubeUrl: 'https://youtube.com/shorts/_xwZkuZRnYg?si=9hIzr9XV4ZWMbxSL',
    featured: false
  }
];

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

function formatTime(seconds) {
  const safe = Math.max(0, Math.floor(seconds || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/* --------------------------------------------------------------------------
   DOM References
   -------------------------------------------------------------------------- */
const preloader = $('#preloader');
const navbar = $('#navbar');
const navToggle = $('#navToggle');
const mobileMenu = $('#mobileMenu');
const navLinks = $$('.nav-link[data-section]');
const mobileLinks = $$('.mobile-link[data-section]');
const editsGrid = $('#editsGrid');
const filterButtons = $$('.filter-btn');
const backToTopBtn = $('#backToTop');

/* Video Player Elements */
const videoModal = $('#videoModal');
const playerShell = $('#playerShell');
const playerStage = $('#playerStage');
const playerVideo = $('#playerVideo');
const playerIframe = $('#playerIframe');
const previewImg = $('#previewImg');
const previewBadge = $('#previewBadge');
const playerIndex = $('#playerIndex');
const playerTitle = $('#playerTitle');
const playerCategory = $('#playerCategory');
const playerCaption = $('#playerCaption');
const playerDescription = $('#playerDescription');
const playerYtLink = $('#playerYtLink');
const playerYtBtn = $('#playerYtBtn');
const playerClose = $('#playerClose');
const stageToggleBtn = $('#stageToggleBtn');
const playPauseBtn = $('#playPauseBtn');
const prevEditBtn = $('#prevEditBtn');
const nextEditBtn = $('#nextEditBtn');
const muteBtn = $('#muteBtn');
const fullscreenBtn = $('#fullscreenBtn');
const progressWrap = $('#progressWrap');
const progressFill = $('#progressFill');
const progressThumb = $('#progressThumb');
const progressTooltip = $('#progressTooltip');
const currentTimeEl = $('#currentTime');
const totalTimeEl = $('#totalTime');

/* --------------------------------------------------------------------------
   State
   -------------------------------------------------------------------------- */
let activeFilter = 'all';
let currentEditIndex = 0;
let isPlaying = false;
let isMuted = false;
let playerMode = 'preview'; // 'preview' | 'video' | 'youtube'
let previewElapsed = 0;
let previewDuration = 42;
let previewRafId = null;
let lastFrameTime = 0;
let isScrubbing = false;

/* --------------------------------------------------------------------------
   Preloader & Hero Reveal
   -------------------------------------------------------------------------- */
function initIntro() {
  const finish = () => {
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    if (preloader) preloader.classList.add('is-done');
  };

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish();
    return;
  }

  window.setTimeout(finish, 620);
}

/* --------------------------------------------------------------------------
   Render Featured Edits
   -------------------------------------------------------------------------- */
function renderEdits() {
  if (!editsGrid) return;

  editsGrid.innerHTML = EDITS_DATA.map((edit, idx) => `
    <article
      class="edit-card reveal ${edit.featured ? 'edit-card--featured' : ''}"
      data-id="${edit.id}"
      data-index="${idx}"
      data-category="${edit.category}"
      role="button"
      tabindex="0"
      aria-label="Play ${edit.title}"
    >
      <div class="edit-thumb"${edit.posterBg ? ` style="background-color: ${edit.posterBg}"` : ''}>
        <img src="${edit.poster}" alt="${edit.title}" loading="${idx === 0 ? 'eager' : 'lazy'}"${(edit.posterPosition || edit.posterFit) ? ` style="${edit.posterPosition ? `object-position: ${edit.posterPosition};` : ''}${edit.posterFit ? `object-fit: ${edit.posterFit};` : ''}"` : ''}>
        <span class="edit-number-overlay">${edit.number}</span>
        <span class="edit-duration-badge">${edit.duration}</span>
        <span class="edit-play" aria-hidden="true">
          <svg viewBox="0 0 18 18" fill="none">
            <path d="M5 3L15 9L5 15V3Z" fill="currentColor"/>
          </svg>
        </span>
      </div>

      <div class="edit-body">
        <div>
          <div class="edit-meta-row">
            <span class="edit-category">${edit.categoryLabel}</span>
            <span class="edit-format">${edit.format}</span>
          </div>
          <h3 class="edit-title">${edit.title}</h3>
          <p class="edit-desc">${edit.description}</p>
        </div>

        <div class="edit-foot">
          ${edit.youtubeId
            ? `<a href="${edit.youtubeUrl}" class="edit-direct-yt mono-label" target="_blank" rel="noopener noreferrer">
                 OPEN ON YOUTUBE
                 <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
                   <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" stroke-width="1.2"/>
                 </svg>
               </a>`
            : `<span class="mono-label">EDIT ${edit.number}</span>`}
          <span class="edit-action">
            ${edit.youtubeId ? 'PLAY HERE' : 'WATCH EDIT'}
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5" stroke="currentColor" stroke-width="1.3"/>
            </svg>
          </span>
        </div>
      </div>
    </article>
  `).join('');

  $$('.edit-direct-yt', editsGrid).forEach((link) => {
    link.addEventListener('click', (e) => e.stopPropagation());
  });

  $$('.edit-card', editsGrid).forEach((card) => {
    const idx = Number(card.dataset.index);
    card.addEventListener('click', () => openVideoPlayer(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openVideoPlayer(idx);
      }
    });
  });
}

/* Filter Edits */
function applyFilter(filter) {
  activeFilter = filter;
  filterButtons.forEach((btn) => {
    const isActive = btn.dataset.filter === filter;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });

  const cards = $$('.edit-card', editsGrid);
  const matchingCards = cards.filter((card) => filter === 'all' || card.dataset.category === filter);
  const isSingle = matchingCards.length === 1;

  cards.forEach((card) => {
    const match = filter === 'all' || card.dataset.category === filter;
    card.classList.toggle('is-hidden', !match);
    card.classList.toggle('is-filtered-single', match && isSingle);
    if (match) card.classList.add('is-visible');
  });
}

/* --------------------------------------------------------------------------
   Navigation & Scroll Spy
   -------------------------------------------------------------------------- */
function initNavigation() {
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile Menu Toggle
  const toggleMenu = (forceState) => {
    const next = typeof forceState === 'boolean'
      ? forceState
      : !mobileMenu.classList.contains('is-open');

    mobileMenu.classList.toggle('is-open', next);
    mobileMenu.setAttribute('aria-hidden', String(!next));
    navToggle.classList.toggle('is-active', next);
    navToggle.setAttribute('aria-expanded', String(next));
    document.body.classList.toggle('modal-open', next);
  };

  navToggle.addEventListener('click', () => toggleMenu());
  $$('.mobile-link', mobileMenu).forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // Active Section Observer
  const sections = ['home', 'edits', 'about']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
        mobileLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      });
    }, { rootMargin: '-40% 0px -48% 0px', threshold: 0.01 });

    sections.forEach((sec) => spy.observe(sec));
  }

  // Smooth Back to Top
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   Scroll Reveal Observer
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  const revealEls = $$('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  revealEls.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Premium Dark Video Player Logic
   -------------------------------------------------------------------------- */
function updateProgressUI(current, total) {
  const safeTotal = total > 0 ? total : 1;
  const pct = Math.min(100, Math.max(0, (current / safeTotal) * 100));
  progressFill.style.width = `${pct}%`;
  progressThumb.style.left = `${pct}%`;
  progressWrap.setAttribute('aria-valuenow', String(Math.round(pct)));
  currentTimeEl.textContent = formatTime(current);
  totalTimeEl.textContent = formatTime(total);
}

function stopPreviewLoop() {
  if (previewRafId !== null) {
    cancelAnimationFrame(previewRafId);
    previewRafId = null;
  }
}

function startPreviewLoop() {
  stopPreviewLoop();
  lastFrameTime = performance.now();

  const tick = (now) => {
    if (!isPlaying || playerMode !== 'preview') {
      previewRafId = null;
      return;
    }

    const deltaSec = (now - lastFrameTime) / 1000;
    lastFrameTime = now;
    previewElapsed += deltaSec;

    if (previewElapsed >= previewDuration) {
      previewElapsed = 0;
    }

    updateProgressUI(previewElapsed, previewDuration);
    previewRafId = requestAnimationFrame(tick);
  };

  previewRafId = requestAnimationFrame(tick);
}

function setPlayingState(next) {
  isPlaying = next;
  playerShell.classList.toggle('is-playing', next);
  playPauseBtn.setAttribute('aria-label', next ? 'Pause' : 'Play');

  if (playerMode === 'video') {
    if (next) {
      playerVideo.play().catch(() => {
        isPlaying = false;
        playerShell.classList.remove('is-playing');
      });
    } else {
      playerVideo.pause();
    }
  } else if (playerMode === 'preview') {
    if (next) {
      startPreviewLoop();
    } else {
      stopPreviewLoop();
    }
  }
}

function setMutedState(next) {
  isMuted = next;
  playerShell.classList.toggle('is-muted', next);
  playerVideo.muted = next;
  muteBtn.setAttribute('aria-label', next ? 'Unmute' : 'Mute');
}

function loadEditIntoPlayer(index) {
  currentEditIndex = (index + EDITS_DATA.length) % EDITS_DATA.length;
  const edit = EDITS_DATA[currentEditIndex];

  stopPreviewLoop();
  playerVideo.pause();
  if (playerVideo.hasAttribute('src')) {
    playerVideo.removeAttribute('src');
    playerVideo.load();
  }
  if (playerIframe.hasAttribute('src')) {
    playerIframe.removeAttribute('src');
  }

  playerIndex.textContent = edit.number;
  playerTitle.textContent = edit.title;
  playerCategory.textContent = edit.categoryLabel;
  playerCaption.textContent = edit.format;
  playerDescription.textContent = edit.description;
  playerYtLink.href = edit.youtubeUrl || YOUTUBE_CHANNEL_URL;
  if (playerYtBtn) {
    playerYtBtn.href = edit.youtubeUrl || YOUTUBE_CHANNEL_URL;
    playerYtBtn.firstChild.textContent = edit.isShort ? 'OPEN SHORT ON YOUTUBE ' : 'WATCH ON YOUTUBE ';
  }

  playerStage.classList.remove('mode-video', 'mode-youtube', 'mode-preview', 'is-short');
  playerShell.classList.remove('mode-youtube');

  if (edit.youtubeId) {
    playerMode = 'youtube';
    playerStage.classList.add('mode-youtube');
    playerShell.classList.add('mode-youtube');
    if (edit.isShort) {
      playerStage.classList.add('is-short');
    }
    playerIframe.src = `https://www.youtube.com/embed/${edit.youtubeId}?autoplay=1&rel=0&playsinline=1`;
    previewDuration = edit.durationSec;
    updateProgressUI(0, previewDuration);
    setPlayingState(true);
  } else if (edit.videoSrc) {
    playerMode = 'video';
    playerStage.classList.add('mode-video');
    playerVideo.src = edit.videoSrc;
    playerVideo.poster = edit.poster;
    playerVideo.muted = isMuted;
    updateProgressUI(0, edit.durationSec);
    setPlayingState(true);
  } else {
    playerMode = 'preview';
    playerStage.classList.add('mode-preview');
    previewImg.src = edit.poster;
    previewImg.alt = edit.title;
    previewBadge.innerHTML = `<span class="badge-dot"></span><span>PREVIEW REEL</span>`;
    previewElapsed = 0;
    previewDuration = edit.durationSec;
    updateProgressUI(0, previewDuration);
    setPlayingState(true);
  }
}

function openVideoPlayer(index) {
  videoModal.classList.add('is-open');
  videoModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  loadEditIntoPlayer(index);
  playerClose.focus({ preventScroll: true });
}

function closeVideoPlayer() {
  if (!videoModal.classList.contains('is-open')) return;
  stopPreviewLoop();
  playerVideo.pause();
  if (playerIframe.hasAttribute('src')) {
    playerIframe.removeAttribute('src');
  }
  isPlaying = false;
  playerShell.classList.remove('is-playing');
  videoModal.classList.remove('is-open');
  videoModal.setAttribute('aria-hidden', 'true');

  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }

  if (!mobileMenu.classList.contains('is-open')) {
    document.body.classList.remove('modal-open');
  }
}

function seekToFraction(fraction) {
  const clamped = Math.min(1, Math.max(0, fraction));
  if (playerMode === 'video' && Number.isFinite(playerVideo.duration) && playerVideo.duration > 0) {
    playerVideo.currentTime = clamped * playerVideo.duration;
    updateProgressUI(playerVideo.currentTime, playerVideo.duration);
  } else if (playerMode === 'preview') {
    previewElapsed = clamped * previewDuration;
    updateProgressUI(previewElapsed, previewDuration);
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    if (playerShell.requestFullscreen) {
      playerShell.requestFullscreen().catch(() => {});
    }
  } else if (document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}

function initVideoPlayer() {
  const togglePlay = () => setPlayingState(!isPlaying);

  playPauseBtn.addEventListener('click', togglePlay);
  stageToggleBtn.addEventListener('click', togglePlay);
  prevEditBtn.addEventListener('click', () => loadEditIntoPlayer(currentEditIndex - 1));
  nextEditBtn.addEventListener('click', () => loadEditIntoPlayer(currentEditIndex + 1));
  muteBtn.addEventListener('click', () => setMutedState(!isMuted));
  fullscreenBtn.addEventListener('click', toggleFullscreen);
  playerClose.addEventListener('click', closeVideoPlayer);

  // HTML5 Video sync events
  playerVideo.addEventListener('timeupdate', () => {
    if (playerMode !== 'video' || isScrubbing) return;
    updateProgressUI(playerVideo.currentTime, playerVideo.duration || EDITS_DATA[currentEditIndex].durationSec);
  });

  playerVideo.addEventListener('ended', () => {
    if (playerMode === 'video') {
      loadEditIntoPlayer(currentEditIndex + 1);
    }
  });

  // Progress bar scrubbing + hover tooltip
  const getFractionFromEvent = (e) => {
    const rect = progressWrap.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  };

  progressWrap.addEventListener('mousemove', (e) => {
    const frac = getFractionFromEvent(e);
    const total = playerMode === 'video' && Number.isFinite(playerVideo.duration)
      ? playerVideo.duration
      : previewDuration;
    progressTooltip.style.left = `${frac * 100}%`;
    progressTooltip.textContent = formatTime(frac * total);
  });

  progressWrap.addEventListener('mousedown', (e) => {
    isScrubbing = true;
    seekToFraction(getFractionFromEvent(e));
  });

  window.addEventListener('mousemove', (e) => {
    if (!isScrubbing) return;
    seekToFraction(getFractionFromEvent(e));
  });

  window.addEventListener('mouseup', () => {
    isScrubbing = false;
  });

  progressWrap.addEventListener('touchstart', (e) => {
    isScrubbing = true;
    seekToFraction(getFractionFromEvent(e));
  }, { passive: true });

  progressWrap.addEventListener('touchmove', (e) => {
    if (!isScrubbing) return;
    seekToFraction(getFractionFromEvent(e));
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isScrubbing = false;
  });

  // Keyboard scrubbing on slider
  progressWrap.addEventListener('keydown', (e) => {
    const step = 0.05;
    const total = playerMode === 'video' && Number.isFinite(playerVideo.duration)
      ? playerVideo.duration
      : previewDuration;
    const current = playerMode === 'video' ? playerVideo.currentTime : previewElapsed;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      seekToFraction(current / total + step);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      seekToFraction(current / total - step);
    }
  });
}

/* --------------------------------------------------------------------------
   Global Modal Backdrop & Keyboard Controls
   -------------------------------------------------------------------------- */
function initGlobalEvents() {
  $$('[data-close="videoModal"]').forEach((el) => el.addEventListener('click', closeVideoPlayer));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  document.addEventListener('keydown', (e) => {
    const videoOpen = videoModal.classList.contains('is-open');

    if (e.key === 'Escape') {
      if (videoOpen) closeVideoPlayer();
      if (mobileMenu.classList.contains('is-open')) {
        mobileMenu.classList.remove('is-open');
        mobileMenu.setAttribute('aria-hidden', 'true');
        navToggle.classList.remove('is-active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('modal-open');
      }
      return;
    }

    if (videoOpen) {
      if (e.code === 'Space' && playerMode !== 'youtube' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') {
        e.preventDefault();
        setPlayingState(!isPlaying);
      } else if (e.key === 'ArrowRight') {
        loadEditIntoPlayer(currentEditIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        loadEditIntoPlayer(currentEditIndex - 1);
      } else if (e.key.toLowerCase() === 'm' && playerMode !== 'youtube') {
        setMutedState(!isMuted);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    }
  });
}

/* --------------------------------------------------------------------------
   Custom Metallic Golden Ball Cursor (Desktop Fine-Pointer Only)
   -------------------------------------------------------------------------- */
function initGoldCursor() {
  const cursor = $('#goldCursor');
  const ball = $('#goldCursorBall');
  const ring = $('#goldCursorRing');
  if (!cursor || !ball || !ring) return;

  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!isFinePointer || prefersReduced) return;

  document.body.classList.add('has-gold-cursor');

  let targetX = -100;
  let targetY = -100;
  let ballX = -100;
  let ballY = -100;
  let ringX = -100;
  let ringY = -100;
  let hasMoved = false;
  let rafId = null;

  const interactiveSelector = 'a, button, [role="button"], [role="slider"], [role="tab"], .edit-card';

  const render = () => {
    ballX += (targetX - ballX) * 0.42;
    ballY += (targetY - ballY) * 0.42;
    ringX += (targetX - ringX) * 0.16;
    ringY += (targetY - ringY) * 0.16;

    ball.style.transform = `translate3d(${ballX}px, ${ballY}px, 0)`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

    const settled =
      Math.abs(targetX - ballX) < 0.05 &&
      Math.abs(targetY - ballY) < 0.05 &&
      Math.abs(targetX - ringX) < 0.05 &&
      Math.abs(targetY - ringY) < 0.05;

    if (!settled) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = null;
    }
  };

  const kick = () => {
    if (rafId === null) {
      rafId = requestAnimationFrame(render);
    }
  };

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    targetX = e.clientX;
    targetY = e.clientY;

    if (!hasMoved) {
      hasMoved = true;
      ballX = targetX;
      ballY = targetY;
      ringX = targetX;
      ringY = targetY;
      cursor.classList.add('is-visible');
    } else if (e.target && e.target.tagName === 'IFRAME') {
      cursor.classList.remove('is-visible');
    } else {
      cursor.classList.add('is-visible');
    }

    const overInteractive = Boolean(e.target && e.target.closest && e.target.closest(interactiveSelector));
    cursor.classList.toggle('is-hover', overInteractive);
    kick();
  }, { passive: true });

  document.addEventListener('pointerdown', () => {
    cursor.classList.add('is-down');
  }, { passive: true });

  document.addEventListener('pointerup', () => {
    cursor.classList.remove('is-down');
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-visible', 'is-down');
  });

  window.addEventListener('blur', () => {
    cursor.classList.remove('is-visible', 'is-down');
  });

  document.addEventListener('mouseenter', () => {
    if (hasMoved) cursor.classList.add('is-visible');
  });

  // Hide custom cursor while hovering over embedded YouTube iframe
  $$('iframe').forEach((frame) => {
    frame.addEventListener('mouseenter', () => cursor.classList.remove('is-visible'));
    frame.addEventListener('mouseleave', () => {
      if (hasMoved) cursor.classList.add('is-visible');
    });
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderEdits();
  initNavigation();
  initScrollReveals();
  initVideoPlayer();
  initGlobalEvents();
  initGoldCursor();
  initIntro();
});
