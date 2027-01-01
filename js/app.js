/* ==========================================================================
   ZARIYA — BANARASI SILK
   Interactive Experience Logic
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     DATA: LOOKS, SILK CARDS, AND RAIL ITEMS
     ------------------------------------------------------------------------ */
  const LOOKS_DATA = [
    {
      id: 'saffron-zari',
      name: 'Saffron Zari Silk',
      img: './assets/model-saffron-orange.png',
      totalPrice: 41800,
      pieces: [
        { name: 'Saree', price: 24500, img: './assets/folded-2.png', x: 54, y: 55 },
        { name: 'Blouse', price: 5800, img: './assets/folded-3.png', x: 45, y: 31 },
        { name: 'Skirt', price: 4600, img: './assets/folded-7.png', x: 50, y: 74 },
        { name: 'Border', price: 3900, img: './assets/curtain-zari.png', x: 58, y: 68 },
        { name: 'Drape', price: 3000, img: './assets/folded-2.png', x: 61, y: 46 }
      ]
    },
    {
      id: 'palace-cobalt',
      name: 'Palace Cobalt Silk',
      img: './assets/model-cobalt-blue.png',
      totalPrice: 36400,
      pieces: [
        { name: 'Saree', price: 19900, img: './assets/folded-4.png', x: 53, y: 54 },
        { name: 'Blouse', price: 5400, img: './assets/folded-1.png', x: 44, y: 30 },
        { name: 'Skirt', price: 4500, img: './assets/folded-4.png', x: 49, y: 75 },
        { name: 'Border', price: 3600, img: './assets/curtain-zari.png', x: 58, y: 66 },
        { name: 'Drape', price: 3000, img: './assets/folded-1.png', x: 61, y: 46 }
      ]
    },
    {
      id: 'rani-pink',
      name: 'Rani Pink Silk',
      img: './assets/model-rani-pink.png',
      totalPrice: 40200,
      pieces: [
        { name: 'Saree', price: 23300, img: './assets/folded-3.png', x: 55, y: 56 },
        { name: 'Blouse', price: 5500, img: './assets/folded-6.png', x: 45, y: 30 },
        { name: 'Skirt', price: 4800, img: './assets/folded-3.png', x: 50, y: 74 },
        { name: 'Border', price: 3400, img: './assets/curtain-zari.png', x: 58, y: 69 },
        { name: 'Drape', price: 3200, img: './assets/folded-6.png', x: 62, y: 48 }
      ]
    },
    {
      id: 'peacock-teal',
      name: 'Peacock Teal Silk',
      img: './assets/model-peacock-teal.png',
      totalPrice: 38600,
      pieces: [
        { name: 'Saree', price: 22100, img: './assets/folded-1.png', x: 54, y: 54 },
        { name: 'Blouse', price: 5200, img: './assets/folded-5.png', x: 44, y: 30 },
        { name: 'Skirt', price: 4600, img: './assets/folded-1.png', x: 49, y: 75 },
        { name: 'Border', price: 3700, img: './assets/curtain-zari.png', x: 58, y: 68 },
        { name: 'Drape', price: 3000, img: './assets/folded-5.png', x: 61, y: 47 }
      ]
    },
    {
      id: 'kanchi-purple',
      name: 'Kanchi Royal Purple',
      img: './assets/model-royal-purple.png',
      totalPrice: 42400,
      pieces: [
        { name: 'Saree', price: 25400, img: './assets/folded-6.png', x: 54, y: 55 },
        { name: 'Blouse', price: 5600, img: './assets/folded-4.png', x: 44, y: 30 },
        { name: 'Skirt', price: 4600, img: './assets/folded-6.png', x: 50, y: 74 },
        { name: 'Border', price: 3800, img: './assets/curtain-zari.png', x: 58, y: 68 },
        { name: 'Drape', price: 3000, img: './assets/folded-4.png', x: 61, y: 47 }
      ]
    },
    {
      id: 'ivory-tissue-gold',
      name: 'Ivory Tissue Gold',
      img: './assets/model-ivory-gold.png',
      totalPrice: 40200,
      pieces: [
        { name: 'Saree', price: 18000, img: './assets/folded-7.png', x: 54, y: 56 },
        { name: 'Blouse', price: 6000, img: './assets/folded-2.png', x: 44, y: 30 },
        { name: 'Skirt', price: 7800, img: './assets/folded-7.png', x: 50, y: 74 },
        { name: 'Border', price: 5100, img: './assets/curtain-zari.png', x: 59, y: 68 },
        { name: 'Drape', price: 3300, img: './assets/folded-2.png', x: 61, y: 46 }
      ]
    }
  ];

  const SILK_CARDS = [
    { id: 'c1', title: 'RENTA\nSILK', category: 'bridal', price: 26400, bg: '#4318FF', img: './assets/model-rani-pink.png' },
    { id: 'c2', title: 'PALACE\nCHECK', category: 'check', price: 19900, bg: '#EF1A2D', img: './assets/model-cobalt-blue.png' },
    { id: 'c3', title: 'BENGAL\nGARDEN', category: 'tissue', price: 24800, bg: '#FFB800', img: './assets/model-ivory-gold.png' },
    { id: 'c4', title: 'KANCHI\nRANI', category: 'bridal', price: 32400, bg: '#D81145', img: './assets/model-royal-purple.png' },
    { id: 'c5', title: 'BENARES\nGOLD', category: 'tissue', price: 41800, bg: '#FFAE00', img: './assets/model-saffron-orange.png' },
    { id: 'c6', title: 'KOORAI\nCHECK', category: 'check', price: 18600, bg: '#0B9444', img: './assets/model-peacock-teal.png' },
    { id: 'c7', title: 'MURSHIDA\nMAROON', category: 'bridal', price: 22300, bg: '#EE2B16', img: './assets/model-murshida-maroon.png' },
    { id: 'c8', title: 'MONSOON\nTEAL', category: 'check', price: 27500, bg: '#0F5BD8', img: './assets/model-emerald-green.png' }
  ];

  const RACK_ITEMS = [
    { id: 'r1', name: 'Kashi Maroon Butti', price: 24900, img: './assets/real-hanger-1.png' },
    { id: 'r2', name: 'Chamundi Crimson Zari', price: 28400, img: './assets/real-hanger-2.png' },
    { id: 'r3', name: 'Mysore Rani Polka', price: 26800, img: './assets/real-hanger-3.png' },
    { id: 'r4', name: 'Saffron Tissue Jaal', price: 32500, img: './assets/real-hanger-4.png' },
    { id: 'r5', name: 'Royal Indigo Zari', price: 27500, img: './assets/real-hanger-5.png' },
    { id: 'r6', name: 'Peacock Emerald Silk', price: 25900, img: './assets/real-hanger-6.png' },
    { id: 'r7', name: 'Kanchi Amethyst Zari', price: 29200, img: './assets/real-hanger-7.png' }
  ];

  /* ------------------------------------------------------------------------
     STATE
     ------------------------------------------------------------------------ */
  const state = {
    bag: [],
    wishlist: new Set(),
    activeLook: null,
    activeLookIndex: 2, // Start centered on Rani Pink Silk
    activeRackIndex: 3, // Start centered on Saffron Tissue Jaal
    heroSlide: 0
  };

  const formatINR = (num) => '\u20B9' + num.toLocaleString('en-IN');

  /* ------------------------------------------------------------------------
     1. CURTAIN PRELOADER REVEAL
     ------------------------------------------------------------------------ */
  const curtain = document.getElementById('curtain-preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      curtain.classList.add('lifted');
    }, 850);
  });
  // Fallback if load already fired
  setTimeout(() => curtain.classList.add('lifted'), 2000);

  /* ------------------------------------------------------------------------
     2. 3D SCROLL-DRIVEN HERO CANVAS (240 FULL-HD FRAMES + SUB-FRAME BLENDING)
     ------------------------------------------------------------------------ */
  const FRAME_COUNT = 240;
  const heroTrack = document.getElementById('home');
  const heroStage = document.getElementById('hero-sticky-stage');
  const heroCanvas = document.getElementById('hero-canvas');
  const ctx = heroCanvas.getContext('2d', { alpha: false });
  const heroHeadline = document.getElementById('hero-headline');
  const heroScrollCue = document.getElementById('hero-scroll-cue');
  const heroProgressFill = document.getElementById('hero-progress-fill');

  const heroBitmaps = new Array(FRAME_COUNT).fill(null);
  const heroImages = new Array(FRAME_COUNT).fill(null);
  let targetFrame = 0;
  let currentFrame = 0;
  let lastDrawnPos = -1;

  const heroChapters = [
    { until: 0.42, headline: 'Woven for Every Story.' },
    { until: 1.01, headline: 'An heirloom from the first fold.' }
  ];

  function resizeHeroCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    heroCanvas.width = Math.floor(window.innerWidth * dpr);
    heroCanvas.height = Math.floor(window.innerHeight * dpr);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    lastDrawnPos = -1;
  }

  function getReadyFrame(index) {
    if (heroBitmaps[index]) return heroBitmaps[index];
    const img = heroImages[index];
    if (img && img.complete && img.naturalWidth > 0) return img;
    // Nearest loaded fallback
    for (let d = 1; d < 20; d++) {
      if (index - d >= 0 && heroBitmaps[index - d]) return heroBitmaps[index - d];
      if (index + d < FRAME_COUNT && heroBitmaps[index + d]) return heroBitmaps[index + d];
    }
    return null;
  }

  function drawCover(source, alpha) {
    if (!source) return;
    const cw = heroCanvas.width;
    const ch = heroCanvas.height;
    const iw = source.width || source.naturalWidth;
    const ih = source.height || source.naturalHeight;
    if (!iw || !ih) return;

    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.35;

    ctx.globalAlpha = alpha;
    ctx.drawImage(source, dx, dy, dw, dh);
  }

  function drawInterpolatedFrame(pos) {
    const clamped = Math.min(FRAME_COUNT - 1, Math.max(0, pos));
    const idxA = Math.floor(clamped);
    const idxB = Math.min(FRAME_COUNT - 1, idxA + 1);
    const frac = clamped - idxA;

    const srcA = getReadyFrame(idxA);
    const srcB = getReadyFrame(idxB);
    if (!srcA && !srcB) return;

    ctx.globalAlpha = 1;
    if (srcA) drawCover(srcA, 1);
    if (srcB && idxB !== idxA && frac > 0.02) {
      drawCover(srcB, frac);
    }
    ctx.globalAlpha = 1;
    lastDrawnPos = clamped;
  }

  // Load & pre-decode 240 frames in controlled batches (keyframes first, max 6 concurrent)
  function loadSingleFrame(i) {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (typeof createImageBitmap === 'function') {
          createImageBitmap(img).then((bmp) => {
            heroBitmaps[i] = bmp;
            if (i === 0) {
              resizeHeroCanvas();
              drawInterpolatedFrame(currentFrame);
            }
            resolve();
          }).catch(() => resolve());
        } else {
          if (i === 0) {
            resizeHeroCanvas();
            drawInterpolatedFrame(0);
          }
          resolve();
        }
      };
      img.onerror = () => resolve();
      img.src = `./assets/hero-frames/frame_${String(i).padStart(3, '0')}.jpg`;
      heroImages[i] = img;
    });
  }

  (async () => {
    await loadSingleFrame(0);
    // Order: coarse keyframes (every 8th) first, then fill all remaining frames
    const order = [];
    for (let step = 8; step >= 1; step = Math.floor(step / 2)) {
      for (let i = 1; i < FRAME_COUNT; i++) {
        if (i % step === 0 && !order.includes(i)) order.push(i);
      }
      if (step === 1) break;
    }
    const CONCURRENCY = 6;
    let cursor = 0;
    async function worker() {
      while (cursor < order.length) {
        const idx = order[cursor++];
        await loadSingleFrame(idx);
      }
    }
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  })();

  function updateScrollTarget() {
    const rect = heroTrack.getBoundingClientRect();
    const scrollable = heroTrack.offsetHeight - window.innerHeight;
    const raw = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
    targetFrame = raw * (FRAME_COUNT - 1);

    heroProgressFill.style.width = `${(raw * 100).toFixed(2)}%`;
    heroScrollCue.classList.toggle('hidden-cue', raw > 0.05);

    const chapter = heroChapters.find((c) => raw <= c.until) || heroChapters[heroChapters.length - 1];
    if (heroHeadline.textContent !== chapter.headline) {
      heroHeadline.textContent = chapter.headline;
    }
  }

  function renderHeroLoop() {
    const diff = targetFrame - currentFrame;
    if (Math.abs(diff) > 0.002) {
      currentFrame += diff * 0.085;
      drawInterpolatedFrame(currentFrame);
    } else if (lastDrawnPos < 0) {
      drawInterpolatedFrame(currentFrame);
    }
    requestAnimationFrame(renderHeroLoop);
  }

  // Subtle 3D Mouse Parallax Tilt (RAF-friendly, no CSS transition fighting)
  heroStage.addEventListener('mousemove', (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    heroCanvas.style.transform = `scale(1.02) rotateY(${nx * 1.4}deg) rotateX(${-ny * 1.0}deg) translate3d(${-nx * 5}px, ${-ny * 4}px, 0)`;
  });

  heroStage.addEventListener('mouseleave', () => {
    heroCanvas.style.transform = 'translateZ(0)';
  });

  window.addEventListener('scroll', updateScrollTarget, { passive: true });
  window.addEventListener('resize', () => {
    resizeHeroCanvas();
    drawInterpolatedFrame(currentFrame);
  });

  resizeHeroCanvas();
  updateScrollTarget();
  renderHeroLoop();

  /* ------------------------------------------------------------------------
     3. FLOATING NAVBAR SCROLL SPY
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0.05 }
  );

  sections.forEach((sec) => observer.observe(sec));

  /* ------------------------------------------------------------------------
     4. TRY THE LOOK (SLIDING RAIL + DETAIL HOTSPOTS)
     ------------------------------------------------------------------------ */
  const looksRailWrap = document.getElementById('looks-rail-wrap');
  const looksGallery = document.getElementById('looks-gallery');
  const looksPrev = document.getElementById('looks-prev');
  const looksNext = document.getElementById('looks-next');
  const lookDetail = document.getElementById('look-detail');
  const tryLookHeader = document.getElementById('try-look-header');
  const backLooksBtn = document.getElementById('back-looks-btn');
  const detailModelImg = document.getElementById('detail-model-img');
  const detailLabelPill = document.getElementById('detail-label-pill');
  const hotspotsLayer = document.getElementById('hotspots-layer');
  const piecesList = document.getElementById('pieces-list');
  const addLookBtn = document.getElementById('add-look-btn');

  function renderLooksGallery() {
    looksGallery.innerHTML = '';
    LOOKS_DATA.forEach((look, idx) => {
      const card = document.createElement('div');
      card.className = 'look-card-portrait';
      card.innerHTML = `
        <img src="${look.img}" alt="${look.name}">
        <span class="look-card-name">${look.name} &middot; Tap to inspect</span>
      `;
      card.addEventListener('click', () => {
        if (idx === state.activeLookIndex) {
          openLookDetail(look);
        } else {
          state.activeLookIndex = idx;
          updateLooksRailPositions();
        }
      });
      looksGallery.appendChild(card);
    });
    updateLooksRailPositions();
  }

  function updateLooksRailPositions() {
    const cards = looksGallery.querySelectorAll('.look-card-portrait');
    const center = state.activeLookIndex;
    const spacing = window.innerWidth < 768 ? 145 : 205;

    cards.forEach((el, idx) => {
      const offset = idx - center;
      const absOff = Math.abs(offset);
      el.classList.remove('is-center', 'is-side', 'is-far');

      if (offset === 0) {
        el.classList.add('is-center');
        el.style.transform = 'translateX(0px) scale(1.16)';
        el.style.zIndex = 20;
      } else {
        el.classList.add(absOff === 1 ? 'is-side' : 'is-far');
        const scale = Math.max(0.68, 0.86 - absOff * 0.06);
        el.style.transform = `translateX(${offset * spacing}px) scale(${scale})`;
        el.style.zIndex = 12 - absOff;
      }
    });
  }

  function attachSlideGesture(el, onPrev, onNext) {
    let startX = null;
    let moved = false;

    el.addEventListener('pointerdown', (e) => {
      startX = e.clientX;
      moved = false;
    });

    el.addEventListener('pointermove', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 48) {
        moved = true;
        if (dx > 0) onPrev();
        else onNext();
        startX = e.clientX;
      }
    });

    const reset = () => { startX = null; };
    el.addEventListener('pointerup', reset);
    el.addEventListener('pointercancel', reset);

    // Suppress accidental click after a drag slide
    el.addEventListener('click', (e) => {
      if (moved) {
        e.stopPropagation();
        moved = false;
      }
    }, true);

    // Horizontal trackpad / Shift+wheel sliding
    let wheelLock = false;
    el.addEventListener('wheel', (e) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
      if (Math.abs(delta) < 18) return;
      e.preventDefault();
      if (wheelLock) return;
      wheelLock = true;
      if (delta > 0) onNext();
      else onPrev();
      setTimeout(() => { wheelLock = false; }, 220);
    }, { passive: false });
  }

  const stepLooks = (dir) => {
    state.activeLookIndex = (state.activeLookIndex + dir + LOOKS_DATA.length) % LOOKS_DATA.length;
    updateLooksRailPositions();
  };

  looksPrev.addEventListener('click', () => stepLooks(-1));
  looksNext.addEventListener('click', () => stepLooks(1));
  attachSlideGesture(looksGallery, () => stepLooks(-1), () => stepLooks(1));
  window.addEventListener('resize', updateLooksRailPositions);

  const COLOR_VARIATIONS = [
    { id: 'rani-pink', name: 'Rani Pink Silk', price: 26800, modelImg: './assets/model-rani-pink.png', thumbImg: './assets/real-hanger-3.png', swatch: '#D81145' },
    { id: 'palace-cobalt', name: 'Royal Indigo Zari', price: 27500, modelImg: './assets/model-cobalt-blue.png', thumbImg: './assets/real-hanger-5.png', swatch: '#1F3A93' },
    { id: 'saffron-zari', name: 'Saffron Tissue Jaal', price: 32500, modelImg: './assets/model-saffron-orange.png', thumbImg: './assets/real-hanger-4.png', swatch: '#D96B27' },
    { id: 'peacock-teal', name: 'Peacock Emerald Silk', price: 25900, modelImg: './assets/model-peacock-teal.png', thumbImg: './assets/real-hanger-6.png', swatch: '#0B7A65' },
    { id: 'kanchi-purple', name: 'Kanchi Amethyst Zari', price: 29200, modelImg: './assets/model-royal-purple.png', thumbImg: './assets/real-hanger-7.png', swatch: '#6A1B9A' },
    { id: 'ivory-tissue-gold', name: 'Kashi Maroon Butti', price: 24900, modelImg: './assets/model-ivory-gold.png', thumbImg: './assets/real-hanger-1.png', swatch: '#7A1C24' }
  ];

  function openLookDetail(look) {
    state.activeLook = look;
    looksRailWrap.classList.add('hidden');
    tryLookHeader.classList.add('hidden');
    lookDetail.classList.remove('hidden');

    const initialIdx = Math.max(0, COLOR_VARIATIONS.findIndex((c) => c.id === look.id));
    renderColorVariations(initialIdx);
  }

  const lookModelWrap = document.getElementById('look-model-wrap');
  let activeZoomSpot = null;

  function resetModelZoom() {
    activeZoomSpot = null;
    lookModelWrap.classList.remove('is-zoomed');
    detailModelImg.style.transformOrigin = '50% 50%';
    detailModelImg.style.transform = 'scale(1)';
    hotspotsLayer.querySelectorAll('.hotspot-dot').forEach((d) => d.classList.remove('active'));
    const existingPill = lookModelWrap.querySelector('.zoom-reset-pill');
    if (existingPill) existingPill.remove();
  }

  function zoomToHotspot(pt, idx) {
    if (activeZoomSpot === idx) {
      resetModelZoom();
      return;
    }
    activeZoomSpot = idx;
    lookModelWrap.classList.add('is-zoomed');
    detailModelImg.style.transformOrigin = `${pt.x}% ${pt.y}%`;
    detailModelImg.style.transform = 'scale(2.2)';
    hotspotsLayer.querySelectorAll('.hotspot-dot').forEach((d, i) => d.classList.toggle('active', i === idx));

    let pill = lookModelWrap.querySelector('.zoom-reset-pill');
    if (!pill) {
      pill = document.createElement('button');
      pill.className = 'zoom-reset-pill';
      pill.addEventListener('click', resetModelZoom);
      lookModelWrap.appendChild(pill);
    }
    pill.textContent = `${pt.label} · Click to zoom out`;
  }

  detailModelImg.addEventListener('click', () => {
    if (activeZoomSpot !== null) resetModelZoom();
  });

  function renderColorVariations(activeIdx) {
    const active = COLOR_VARIATIONS[activeIdx] || COLOR_VARIATIONS[0];
    state.activeVariation = active;
    resetModelZoom();

    detailModelImg.src = active.modelImg;
    detailModelImg.alt = active.name;
    detailLabelPill.textContent = `${active.name} · ${formatINR(active.price)}`;

    // Clickable zoom hotspots on Pallu, Weave & Butti, and Zari Border
    const spots = [
      { x: 60, y: 45, label: 'Pallu Zari Drape' },
      { x: 54, y: 56, label: 'Pure Silk & Butti Weave' },
      { x: 56, y: 74, label: 'Handwoven Zari Border' }
    ];
    hotspotsLayer.innerHTML = '';
    spots.forEach((pt, idx) => {
      const dot = document.createElement('button');
      dot.className = 'hotspot-dot';
      dot.style.left = pt.x + '%';
      dot.style.top = pt.y + '%';
      dot.title = `Zoom into ${pt.label}`;
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        zoomToHotspot(pt, idx);
      });
      hotspotsLayer.appendChild(dot);
    });

    piecesList.innerHTML = '';
    COLOR_VARIATIONS.forEach((variant, idx) => {
      const item = document.createElement('div');
      item.className = 'piece-item' + (idx === activeIdx ? ' active' : '');
      item.innerHTML = `
        <div class="piece-thumb"><img src="${variant.thumbImg}" alt="${variant.name}"></div>
        <div class="piece-meta">
          <span class="piece-name">${variant.name}</span>
          <span class="piece-price">${formatINR(variant.price)}</span>
        </div>
      `;
      item.addEventListener('click', () => renderColorVariations(idx));
      piecesList.appendChild(item);
    });
  }

  backLooksBtn.addEventListener('click', () => {
    lookDetail.classList.add('hidden');
    looksRailWrap.classList.remove('hidden');
    tryLookHeader.classList.remove('hidden');
  });

  addLookBtn.addEventListener('click', () => {
    const chosen = state.activeVariation || state.activeLook;
    if (!chosen) return;
    addToBag({
      id: 'variant-' + chosen.id,
      name: chosen.name,
      price: chosen.price,
      img: chosen.modelImg || chosen.img
    });
    openBag();
  });

  /* ------------------------------------------------------------------------
     5. PICK A SILK (3D TILT CARDS + FILTERS + QUICK-VIEW MODAL)
     ------------------------------------------------------------------------ */
  const cardsTrack = document.getElementById('silk-cards-track');
  const cardsPrev = document.getElementById('cards-prev');
  const cardsNext = document.getElementById('cards-next');
  const filterChips = document.querySelectorAll('.filter-chip');
  let activeFilter = 'all';

  const qvBackdrop = document.getElementById('quickview-backdrop');
  const qvClose = document.getElementById('qv-close');
  const qvMedia = document.getElementById('qv-media');
  const qvImg = document.getElementById('qv-img');
  const qvTitle = document.getElementById('qv-title');
  const qvPrice = document.getElementById('qv-price');
  const qvAddBtn = document.getElementById('qv-add-btn');
  let qvCurrentCard = null;

  function openQuickView(card) {
    qvCurrentCard = card;
    qvMedia.style.background = card.bg;
    qvImg.src = card.img;
    qvImg.alt = card.title.replace('\n', ' ');
    qvTitle.textContent = card.title.replace('\n', ' ');
    qvPrice.textContent = formatINR(card.price);
    qvBackdrop.classList.remove('hidden');
  }

  function closeQuickView() {
    qvBackdrop.classList.add('hidden');
  }

  qvClose.addEventListener('click', closeQuickView);
  qvBackdrop.addEventListener('click', (e) => {
    if (e.target === qvBackdrop) closeQuickView();
  });
  qvAddBtn.addEventListener('click', () => {
    if (!qvCurrentCard) return;
    addToBag({
      id: qvCurrentCard.id,
      name: qvCurrentCard.title.replace('\n', ' '),
      price: qvCurrentCard.price,
      img: qvCurrentCard.img
    });
    closeQuickView();
    openBag();
  });

  function renderSilkCards() {
    cardsTrack.innerHTML = '';
    const filtered = activeFilter === 'all'
      ? SILK_CARDS
      : SILK_CARDS.filter((c) => c.category === activeFilter);

    filtered.forEach((card) => {
      const el = document.createElement('article');
      el.className = 'silk-card';
      el.style.background = card.bg;

      const isLiked = state.wishlist.has(card.id);
      el.innerHTML = `
        <div class="silk-card-top">
          <h3 class="silk-card-title">${card.title.replace('\n', '<br>')}</h3>
          <button class="wish-btn ${isLiked ? 'liked' : ''}" aria-label="Wishlist">${isLiked ? '&hearts;' : '&#9825;'}</button>
        </div>
        <img src="${card.img}" alt="${card.title}" class="silk-card-model" loading="lazy">
        <div class="silk-card-bottom">
          <span class="silk-card-price">${formatINR(card.price)}</span>
          <button class="card-add-btn" aria-label="Add to bag">+</button>
        </div>
      `;

      el.addEventListener('click', () => openQuickView(card));

      // 3D Tilt Physics
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${x * 16}deg) rotateX(${-y * 14}deg) translateY(-8px) scale(1.03)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0) scale(1)';
      });

      el.querySelector('.wish-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        const btn = e.currentTarget;
        if (state.wishlist.has(card.id)) {
          state.wishlist.delete(card.id);
          btn.classList.remove('liked');
          btn.innerHTML = '&#9825;';
          showToast('Removed from saved silks');
        } else {
          state.wishlist.add(card.id);
          btn.classList.add('liked');
          btn.innerHTML = '&hearts;';
          showToast('Saved to your silk wishlist');
        }
        renderWishlist();
      });

      el.querySelector('.card-add-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        addToBag({
          id: card.id,
          name: card.title.replace('\n', ' '),
          price: card.price,
          img: card.img
        });
      });

      cardsTrack.appendChild(el);
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter;
      filterChips.forEach((c) => c.classList.toggle('active', c === chip));
      renderSilkCards();
    });
  });

  cardsPrev.addEventListener('click', () => {
    cardsTrack.scrollBy({ left: -300, behavior: 'smooth' });
  });
  cardsNext.addEventListener('click', () => {
    cardsTrack.scrollBy({ left: 300, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------------
     6. THE RACK ("EVERY SILK, ON THE RAIL.")
     ------------------------------------------------------------------------ */
  const rackTrack = document.getElementById('rack-track');
  const rackPrev = document.getElementById('rack-prev');
  const rackNext = document.getElementById('rack-next');
  const rackItemName = document.getElementById('rack-item-name');
  const rackItemPrice = document.getElementById('rack-item-price');
  const rackAddBtn = document.getElementById('rack-add-btn');

  function renderRack() {
    rackTrack.innerHTML = '';
    RACK_ITEMS.forEach((item, idx) => {
      const hanger = document.createElement('div');
      hanger.className = 'rack-hanger';
      hanger.innerHTML = `<img src="${item.img}" alt="${item.name}">`;
      hanger.addEventListener('click', () => {
        state.activeRackIndex = idx;
        updateRackPositions();
      });
      rackTrack.appendChild(hanger);
    });
    updateRackPositions();
  }

  function updateRackPositions() {
    const hangers = rackTrack.querySelectorAll('.rack-hanger');
    const center = state.activeRackIndex;
    const spacing = window.innerWidth < 768 ? 135 : 175;

    hangers.forEach((el, idx) => {
      const offset = idx - center;
      const absOff = Math.abs(offset);
      el.classList.remove('is-center', 'is-side', 'is-far');

      if (offset === 0) {
        el.classList.add('is-center');
        el.style.transform = `translateX(0px) scale(1.12)`;
        el.style.zIndex = 20;
      } else {
        el.classList.add(absOff === 1 ? 'is-side' : 'is-far');
        const scale = Math.max(0.68, 0.88 - absOff * 0.06);
        el.style.transform = `translateX(${offset * spacing}px) scale(${scale})`;
        el.style.zIndex = 10 - absOff;
      }
    });

    const active = RACK_ITEMS[center];
    rackItemName.textContent = active.name;
    rackItemPrice.textContent = formatINR(active.price);
  }

  const stepRack = (dir) => {
    state.activeRackIndex = (state.activeRackIndex + dir + RACK_ITEMS.length) % RACK_ITEMS.length;
    updateRackPositions();
  };

  rackPrev.addEventListener('click', () => stepRack(-1));
  rackNext.addEventListener('click', () => stepRack(1));
  attachSlideGesture(rackTrack, () => stepRack(-1), () => stepRack(1));

  rackAddBtn.addEventListener('click', () => {
    const active = RACK_ITEMS[state.activeRackIndex];
    addToBag(active);
  });

  window.addEventListener('resize', updateRackPositions);

  /* ------------------------------------------------------------------------
     7. SHOPPING BAG DRAWER & CHECKOUT
     ------------------------------------------------------------------------ */
  const bagTrigger = document.getElementById('bag-trigger');
  const bagDrawer = document.getElementById('bag-drawer');
  const bagBackdrop = document.getElementById('bag-backdrop');
  const bagClose = document.getElementById('bag-close');
  const bagItemsEl = document.getElementById('bag-items');
  const wishItemsEl = document.getElementById('wish-items');
  const bagFooterEl = document.getElementById('bag-footer');
  const tabBag = document.getElementById('tab-bag');
  const tabWish = document.getElementById('tab-wish');
  const drawerBagCount = document.getElementById('drawer-bag-count');
  const drawerWishCount = document.getElementById('drawer-wish-count');
  const bagCountEl = document.getElementById('bag-count');
  const bagSubtotalEl = document.getElementById('bag-subtotal');
  const checkoutBtn = document.getElementById('checkout-btn');

  function switchDrawerTab(tab) {
    const isBag = tab === 'bag';
    tabBag.classList.toggle('active', isBag);
    tabWish.classList.toggle('active', !isBag);
    bagItemsEl.classList.toggle('hidden', !isBag);
    bagFooterEl.classList.toggle('hidden', !isBag);
    wishItemsEl.classList.toggle('hidden', isBag);
  }

  tabBag.addEventListener('click', () => switchDrawerTab('bag'));
  tabWish.addEventListener('click', () => switchDrawerTab('wish'));

  function renderWishlist() {
    drawerWishCount.textContent = state.wishlist.size;
    if (state.wishlist.size === 0) {
      wishItemsEl.innerHTML = '<div class="bag-empty">No saved silks yet. Tap &hearts; on any saree card to save it here.</div>';
      return;
    }
    wishItemsEl.innerHTML = '';
    state.wishlist.forEach((id) => {
      const card = SILK_CARDS.find((c) => c.id === id);
      if (!card) return;
      const row = document.createElement('div');
      row.className = 'bag-item';
      row.innerHTML = `
        <img src="${card.img}" alt="${card.title.replace('\n', ' ')}">
        <div class="bag-item-info">
          <h4>${card.title.replace('\n', ' ')}</h4>
          <span>${formatINR(card.price)}</span>
        </div>
        <button class="filter-chip active" data-move="${card.id}">+ Bag</button>
      `;
      row.querySelector('[data-move]').addEventListener('click', () => {
        addToBag({ id: card.id, name: card.title.replace('\n', ' '), price: card.price, img: card.img });
        switchDrawerTab('bag');
      });
      wishItemsEl.appendChild(row);
    });
  }

  function addToBag(item) {
    const existing = state.bag.find((b) => b.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({ ...item, qty: 1 });
    }
    renderBag();
    showToast(`Added "${item.name}" to your bag`);
  }

  function renderBag() {
    const totalCount = state.bag.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = state.bag.reduce((sum, i) => sum + i.price * i.qty, 0);

    bagCountEl.textContent = totalCount;
    drawerBagCount.textContent = totalCount;
    bagSubtotalEl.textContent = formatINR(subtotal);

    if (state.bag.length === 0) {
      bagItemsEl.innerHTML = '<div class="bag-empty">Your bag is empty. Tap + on any silk or add a complete look.</div>';
      return;
    }

    bagItemsEl.innerHTML = '';
    state.bag.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'bag-item';
      row.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="bag-item-info">
          <h4>${item.name}</h4>
          <span>${formatINR(item.price)}</span>
        </div>
        <div class="bag-qty">
          <button data-act="dec" aria-label="Decrease">&minus;</button>
          <span>${item.qty}</span>
          <button data-act="inc" aria-label="Increase">+</button>
        </div>
      `;
      row.querySelector('[data-act="dec"]').addEventListener('click', () => {
        if (item.qty > 1) item.qty -= 1;
        else state.bag.splice(idx, 1);
        renderBag();
      });
      row.querySelector('[data-act="inc"]').addEventListener('click', () => {
        item.qty += 1;
        renderBag();
      });
      bagItemsEl.appendChild(row);
    });
  }

  function openBag() {
    bagDrawer.classList.add('open');
    bagBackdrop.classList.add('open');
  }
  function closeBag() {
    bagDrawer.classList.remove('open');
    bagBackdrop.classList.remove('open');
  }

  bagTrigger.addEventListener('click', openBag);
  bagClose.addEventListener('click', closeBag);
  bagBackdrop.addEventListener('click', closeBag);

  checkoutBtn.addEventListener('click', () => {
    if (state.bag.length === 0) {
      showToast('Please add a silk saree to your bag first.');
      return;
    }
    showToast('Concierge order request received! Our stylist will connect shortly.');
    state.bag = [];
    renderBag();
    closeBag();
  });

  /* ------------------------------------------------------------------------
     8. BRIDAL CUSTOMIZER, STORE FORM, KEYBOARD SHORTCUTS & TOAST
     ------------------------------------------------------------------------ */
  const zariPills = document.querySelectorAll('.zari-pill');
  const monogramInput = document.getElementById('bridal-monogram');
  const monogramTag = document.getElementById('monogram-preview-tag');
  const addBespokeBtn = document.getElementById('add-bespoke-bridal');
  let selectedZari = '24K Antique Gold';

  function updateMonogramPreview() {
    const init = (monogramInput.value || 'M&S').toUpperCase();
    monogramTag.textContent = `${selectedZari} · ${init}`;
  }

  zariPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      selectedZari = pill.dataset.zari;
      zariPills.forEach((p) => p.classList.toggle('active', p === pill));
      updateMonogramPreview();
    });
  });

  monogramInput.addEventListener('input', updateMonogramPreview);

  addBespokeBtn.addEventListener('click', () => {
    const init = (monogramInput.value || 'M&S').toUpperCase();
    addToBag({
      id: `bespoke-${selectedZari}-${init}`,
      name: `Chamundi Bridal (${selectedZari}, "${init}")`,
      price: 54000,
      img: './assets/model-rani-pink.png'
    });
    openBag();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuickView();
      closeBag();
      resetModelZoom();
    }
  });

  const storeForm = document.getElementById('store-form');
  const formFeedback = document.getElementById('form-feedback');

  storeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('visit-name').value.trim();
    const city = document.getElementById('visit-city').value;
    formFeedback.textContent = `Thank you, ${name}. Your private viewing at ${city} is confirmed.`;
    storeForm.reset();
  });

  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  /* ------------------------------------------------------------------------
     INIT
     ------------------------------------------------------------------------ */
  renderLooksGallery();
  renderSilkCards();
  renderRack();
  renderBag();
  renderWishlist();
})();
