(() => {
  'use strict';

  const CURRENCIES = {
    NGN: { symbol: '₦', rate: 1 },
    USD: { symbol: '$', rate: 1 / 1550 },
    GBP: { symbol: '£', rate: 1 / 1960 }
  };

  const BLUEPRINTS = {
    penthouse: [
      {
        id: 'salon',
        label: 'Great Salon',
        x: 38, y: 38, w: 320, h: 210,
        name: 'Great Salon & Loggia',
        desc: 'Double-aspect entertaining room wrapped in acoustic floor-to-ceiling low-iron glazing facing the lagoon breeze.',
        area: '164 sqm (1,765 sq ft)',
        ceiling: '4.2 meters',
        orientation: 'South-West waterfront',
        material: 'Honed Roman travertine slab'
      },
      {
        id: 'terrace',
        label: 'Lagoon Terrace',
        x: 38, y: 260, w: 460, h: 162,
        name: 'Cantilevered Lagoon Terrace',
        desc: 'Shaded outdoor dining deck and plunge pool platform lined with fluted bronze architectural louvers.',
        area: '132 sqm (1,420 sq ft)',
        ceiling: 'Open sky canopy',
        orientation: 'Full South lagoon horizon',
        material: 'Bush-hammered slip-resistant limestone'
      },
      {
        id: 'suite',
        label: 'Primary Suite',
        x: 372, y: 38, w: 350, h: 210,
        name: 'Primary Sanctuary & Dressing Gallery',
        desc: 'Corner bedroom pavilion with bespoke walnut wardrobe joinery and book-matched stone wet room.',
        area: '118 sqm (1,270 sq ft)',
        ceiling: '3.6 meters',
        orientation: 'East morning light',
        material: 'Smoked oak plank & matte lime plaster'
      },
      {
        id: 'kitchen',
        label: 'Chef Gallery',
        x: 512, y: 260, w: 210, h: 162,
        name: 'Monolithic Chef Gallery',
        desc: 'Concealed back-of-house service kitchen paired with a monolithic bronze and stone entertaining island.',
        area: '74 sqm (796 sq ft)',
        ceiling: '3.6 meters',
        orientation: 'North-East service wing',
        material: 'Patina brass & honed basalt'
      }
    ],
    skyvilla: [
      {
        id: 'atrium',
        label: 'Double Atrium',
        x: 38, y: 38, w: 400, h: 230,
        name: 'Double-Height Atlantic Atrium',
        desc: 'Six-meter vertical volume anchored by a sculpted helical stone stair linking upper sky suites.',
        area: '195 sqm (2,098 sq ft)',
        ceiling: '6.0 meters',
        orientation: 'Direct Atlantic Ocean west',
        material: 'Cast architectural stone & bronze'
      },
      {
        id: 'pool',
        label: 'Infinity Deck',
        x: 38, y: 280, w: 400, h: 142,
        name: 'Horizon Infinity Pool Deck',
        desc: 'Suspended twenty-two meters above boulevard level with integrated solar perimeter heating.',
        area: '148 sqm (1,593 sq ft)',
        ceiling: 'Open sky',
        orientation: 'South-West ocean horizon',
        material: 'Basalt slate & teak grating'
      },
      {
        id: 'study',
        label: 'Private Library',
        x: 452, y: 38, w: 270, h: 384,
        name: 'Acoustic Boardroom & Sky Library',
        desc: 'Private executive study isolated from entertaining rooms with dedicated biometric lift lobby.',
        area: '112 sqm (1,205 sq ft)',
        ceiling: '3.8 meters',
        orientation: 'North skyline view',
        material: 'Fluted walnut & saddle leather'
      }
    ],
    mayfair: [
      {
        id: 'drawing',
        label: 'Drawing Room',
        x: 38, y: 38, w: 340, h: 260,
        name: 'Arched Garden Drawing Room',
        desc: 'Restored Georgian proportions with four-meter arched sash windows overlooking private Mayfair gardens.',
        area: '124 sqm (1,334 sq ft)',
        ceiling: '4.1 meters',
        orientation: 'North-West garden light',
        material: 'Belgian bluestone & lime plaster'
      },
      {
        id: 'orangery',
        label: 'Stone Orangery',
        x: 392, y: 38, w: 330, h: 260,
        name: 'Bronze-Framed Winter Orangery',
        desc: 'Heated glass conservatory joining the dining room to a walled Portland-stone courtyard.',
        area: '88 sqm (947 sq ft)',
        ceiling: '3.9 meters',
        orientation: 'South courtyard exposure',
        material: 'Thermally broken bronze & oak'
      },
      {
        id: 'vault',
        label: 'Vault & Gallery',
        x: 38, y: 312, w: 684, h: 110,
        name: 'Subterranean Wine Vault & Art Gallery',
        desc: 'Climate-stabilized lower level engineered for private art holdings and 900-bottle storage.',
        area: '140 sqm (1,506 sq ft)',
        ceiling: '3.3 meters',
        orientation: 'Climate controlled',
        material: 'Portland stone & dark bronze racks'
      }
    ]
  };

  const RESIDENCES = [
    {
      id: 'ikoyi-penthouse',
      title: 'The Ikoyi Lagoon Penthouse',
      district: 'Ikoyi, Lagos',
      zone: 'ikoyi',
      wide: true,
      priceNGN: 2850000000,
      area: '680 sqm (7,320 sq ft)',
      beds: '4 Suites + Private Staff Wing',
      material: 'Roman travertine, fluted bronze, acoustic glazing',
      image: './assets/penthouse-living.jpg',
      narrative: 'Positioned above Bourdillon Road with direct private lift landing, double-aspect water views, and shaded travertine loggias built for effortless Lagos entertaining.'
    },
    {
      id: 'eko-sky-villa',
      title: 'Eko Atlantic Sky Villa',
      district: 'Eko Atlantic, Lagos',
      zone: 'eko',
      wide: true,
      priceNGN: 3400000000,
      area: '810 sqm (8,718 sq ft)',
      beds: '5 Suites + Private Pool Deck',
      material: 'Salt-mist bronze louvers, basalt slate, low-iron glass',
      image: './assets/sky-villa-terrace.jpg',
      narrative: 'A two-level coastal sky residence hovering directly above the Atlantic coastline with a cantilevered heated plunge pool and private executive study.'
    },
    {
      id: 'mayfair-residence',
      title: 'Mayfair Garden Residence',
      district: 'Mayfair, London',
      zone: 'london',
      wide: false,
      priceNGN: 4250000000,
      area: '445 sqm (4,790 sq ft)',
      beds: '4 Suites + Winter Orangery',
      material: 'Portland stone, wide-plank smoked oak, Belgian bluestone',
      image: './assets/mayfair-residence.jpg',
      narrative: 'Behind a Grade II facade on Mount Street sits an open contemporary residence flooded with northern garden light and quiet bespoke joinery.'
    },
    {
      id: 'bourdillon-pavilion',
      title: 'Bourdillon Courtyard Pavilion',
      district: 'Ikoyi, Lagos',
      zone: 'ikoyi',
      wide: false,
      priceNGN: 1950000000,
      area: '520 sqm (5,597 sq ft)',
      beds: '4 Suites + Sculptural Atrium',
      material: 'Cast architectural concrete, Roman travertine columns',
      image: './assets/travertine-atrium.jpg',
      narrative: 'Organized around a double-height travertine entrance atrium that draws cooling lagoon breezes through shaded interior courtyards.'
    },
    {
      id: 'atlantic-horizon',
      title: 'Atlantic Horizon Duplex',
      district: 'Eko Atlantic, Lagos',
      zone: 'eko',
      wide: false,
      priceNGN: 2150000000,
      area: '560 sqm (6,028 sq ft)',
      beds: '4 Suites + Waterfront Terrace',
      material: 'Limestone facade, brushed bronze, acoustic glazing',
      image: './assets/hero-ikoyi-tower.jpg',
      narrative: 'Twilight-oriented waterfront residence combining private marina berth access with full-floor entertaining rooms and acoustic privacy.'
    }
  ];

  const state = {
    currency: 'NGN',
    locationFilter: 'all',
    activePlan: 'penthouse',
    activeRoomIdx: 0
  };

  function formatMoney(ngnValue) {
    const cfg = CURRENCIES[state.currency];
    return cfg.symbol + Math.round(ngnValue * cfg.rate).toLocaleString('en-US');
  }

  // Fallback registration for browsers without native CSS animation-timeline: view()
  if (!CSS.supports('animation-timeline: view()')) {
    document.documentElement.classList.add('no-sda');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });
    document.querySelectorAll('.rv, .inl, .inr').forEach((el) => io.observe(el));
  }

  // 1. Coralux Master-Clock Opening + Optical Giant Word Sizing
  const heroStage = document.getElementById('opening-hero');
  const giantWord = document.getElementById('giant-word');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const freezeAt = new URLSearchParams(window.location.search).has('t')
    ? Number(new URLSearchParams(window.location.search).get('t'))
    : null;

  const GIANT_TEXT = 'HORIZON';
  giantWord.textContent = GIANT_TEXT;

  function sizeGiantTitle() {
    const m = document.createElement('div');
    m.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;white-space:nowrap;font:500 100px/0.9 "Cormorant Garamond",Georgia,serif;letter-spacing:-0.04em';
    m.textContent = GIANT_TEXT;
    document.body.append(m);
    const wRatio = m.getBoundingClientRect().width / 100;
    m.remove();
    const fitW = (window.innerWidth * 0.92) / Math.max(1, wRatio);
    giantWord.style.fontSize = `${Math.max(48, Math.min(fitW, 340))}px`;
  }
  sizeGiantTitle();
  document.fonts.ready.then(sizeGiantTitle);
  window.addEventListener('resize', sizeGiantTitle, { passive: true });

  const DUR = 4200;
  const S = 1450;
  const anims = [];
  function seq(el, pts) {
    if (!el || typeof el.animate !== 'function') return;
    const kf = [];
    if (pts[0][0] > 0) kf.push({ offset: 0, ...pts[0][1], easing: 'linear' });
    for (const [t, props, easing] of pts) kf.push({ offset: t / DUR, ...props, easing: easing || 'linear' });
    if (pts.at(-1)[0] < DUR) kf.push({ offset: 1, ...pts.at(-1)[1] });
    const a = el.animate(kf, { duration: DUR, fill: 'both' });
    a.pause();
    a.currentTime = 0;
    anims.push(a);
  }

  seq(document.getElementById('door-left'), [[20, { transform: 'translateX(0)' }, 'cubic-bezier(0.15, 0.25, 0.8, 1)'], [920, { transform: 'translateX(-101%)' }]]);
  seq(document.getElementById('door-right'), [[20, { transform: 'translateX(0)' }, 'cubic-bezier(0.35, 0.55, 0.85, 1)'], [980, { transform: 'translateX(101%)' }]]);
  seq(document.getElementById('opening-signature'), [
    [180, { opacity: 0, clipPath: 'inset(0 100% 0 0)', transform: 'translateY(16px)' }, 'cubic-bezier(0.16, 1, 0.3, 1)'],
    [900, { opacity: 1, clipPath: 'inset(-20% -10% -20% -10%)', transform: 'translateY(0)' }],
    [1300, { opacity: 1 }, 'ease-in-out'],
    [1680, { opacity: 0, transform: 'translateY(-10px) scale(1.03)' }]
  ]);
  seq(document.getElementById('img-opening-push'), [[20, { transform: 'scale(1)' }, 'cubic-bezier(0.4, 0, 0.35, 1)'], [2100, { transform: 'scale(1.28)' }]]);
  seq(document.getElementById('opening-push'), [[1100, { opacity: 1 }, 'ease-in-out'], [S + 300, { opacity: 0 }]]);
  seq(document.getElementById('world-stack'), [[20, { transform: 'scale(1.22)' }, 'cubic-bezier(0.3, 0, 0.3, 1)'], [S + 650, { transform: 'scale(1)' }]]);
  seq(document.getElementById('hero-copy-col'), [[S + 100, { opacity: 0, transform: 'translateY(28px)' }, 'cubic-bezier(0.2, 0.7, 0.2, 1)'], [S + 1100, { opacity: 1, transform: 'translateY(0)' }]]);
  seq(document.getElementById('hero-flagship-card'), [[S + 250, { opacity: 0, transform: 'translateY(34px)' }, 'cubic-bezier(0.2, 0.7, 0.2, 1)'], [S + 1250, { opacity: 1, transform: 'translateY(0)' }]]);

  function finishIntro() {
    anims.forEach((a) => a.cancel());
    heroStage.classList.remove('intro');
    heroStage.classList.add('done');
  }

  if (reduceMotion) {
    finishIntro();
  } else if (freezeAt !== null && !Number.isNaN(freezeAt)) {
    anims.forEach((a) => { a.currentTime = Math.max(0, Math.min(DUR, freezeAt * 1000)); });
    if (freezeAt * 1000 >= DUR) finishIntro();
  } else {
    let t0 = 0;
    function tick(now) {
      if (!t0) t0 = now;
      const elapsed = Math.min(now - t0, DUR);
      anims.forEach((a) => { a.currentTime = elapsed; });
      if (elapsed >= DUR) finishIntro();
      else requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    setTimeout(finishIntro, DUR + 350);
  }

  // 2. Sightline Word-by-Word Scroll Reveal Setup
  const manifestoWrap = document.getElementById('manifesto-words');
  const MANIFESTO_TEXT = 'Architecture that *holds* the horizon. From private Lagos waterfront towers to restored Mayfair stone, every residence is engineered around *natural light,* quiet scale, and *lasting value.*';
  const wordSpans = [];
  MANIFESTO_TEXT.split(/\s+/).forEach((raw) => {
    const isItalic = raw.startsWith('*') && raw.endsWith('*') || raw.startsWith('*') || raw.endsWith('*');
    const clean = raw.replace(/\*/g, '');
    const span = document.createElement('span');
    span.className = `w-token${isItalic ? ' is-italic' : ''}`;
    span.textContent = clean;
    span.setAttribute('aria-hidden', 'true');
    manifestoWrap.appendChild(span);
    wordSpans.push(span);
  });

  // 3. Right-Edge Chapter Rail & Nav Active Tracking
  const railLinks = Array.from(document.querySelectorAll('.rail-link'));
  const navLinks = Array.from(document.querySelectorAll('.pill-nav a'));
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      railLinks.forEach((l) => l.classList.toggle('is-active', l.dataset.section === id));
      navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${id}`));
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-i]').forEach((sec) => sectionObserver.observe(sec));

  // 4. Blueprint Rendering
  const blueprintZones = document.getElementById('blueprint-zones');
  function renderBlueprint() {
    const zones = BLUEPRINTS[state.activePlan];
    if (state.activeRoomIdx >= zones.length) state.activeRoomIdx = 0;

    blueprintZones.innerHTML = zones.map((z, idx) => `
      <g class="bp-zone ${idx === state.activeRoomIdx ? 'is-active' : ''}" data-room-idx="${idx}" tabindex="0" role="button" aria-label="Inspect ${z.name}">
        <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="6" />
        <text x="${z.x + 16}" y="${z.y + 30}">${z.label}</text>
      </g>
    `).join('');

    blueprintZones.querySelectorAll('.bp-zone').forEach((g) => {
      const select = () => {
        state.activeRoomIdx = Number(g.dataset.roomIdx);
        renderBlueprint();
      };
      g.addEventListener('click', select);
      g.addEventListener('mouseenter', select);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          select();
        }
      });
    });

    const r = zones[state.activeRoomIdx];
    document.getElementById('room-name').textContent = r.name;
    document.getElementById('room-desc').textContent = r.desc;
    document.getElementById('room-area').textContent = r.area;
    document.getElementById('room-ceiling').textContent = r.ceiling;
    document.getElementById('room-orientation').textContent = r.orientation;
    document.getElementById('room-material').textContent = r.material;
  }

  document.querySelectorAll('input[name="plan-select"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      state.activePlan = e.target.value;
      state.activeRoomIdx = 0;
      renderBlueprint();
    });
  });

  // 5. Residences Archive & Corner Card Dossier Wiring
  const residencesGrid = document.getElementById('residences-grid');
  const dossierDrawer = document.getElementById('dossier-drawer');

  function renderResidences() {
    const list = RESIDENCES.filter((r) => state.locationFilter === 'all' || r.zone === state.locationFilter);
    residencesGrid.innerHTML = list.map((res) => `
      <article class="res-card liquid-glass ${res.wide && state.locationFilter === 'all' ? 'is-wide' : ''}" data-res-id="${res.id}" tabindex="0" role="button" aria-label="Open dossier for ${res.title}">
        <div class="res-thumb">
          <img src="${res.image}" alt="${res.title}" loading="lazy">
        </div>
        <div class="res-meta-row">
          <h3>${res.title}</h3>
          <span class="res-price">${formatMoney(res.priceNGN)}</span>
        </div>
        <p class="res-district">${res.district}</p>
      </article>
    `).join('');

    residencesGrid.querySelectorAll('.res-card').forEach((card) => {
      const open = () => openDossier(card.dataset.resId);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  document.querySelectorAll('.corner-card, #hero-flagship-card').forEach((el) => {
    const id = el.dataset.resId || 'ikoyi-penthouse';
    el.addEventListener('click', () => openDossier(id));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDossier(id);
      }
    });
  });

  document.querySelectorAll('input[name="loc-filter"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      state.locationFilter = e.target.value;
      renderResidences();
    });
  });

  document.querySelectorAll('input[name="res-currency"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      state.currency = e.target.value;
      renderResidences();
      updateCalculator();
      if (!dossierDrawer.hidden && dossierDrawer.dataset.activeId) {
        const res = RESIDENCES.find((r) => r.id === dossierDrawer.dataset.activeId);
        if (res) document.getElementById('dossier-price').textContent = formatMoney(res.priceNGN);
      }
    });
  });

  // 6. Calculator Engine
  const calcPrice = document.getElementById('calc-price');
  const calcDown = document.getElementById('calc-down');
  const calcTenor = document.getElementById('calc-tenor');
  const calcRate = document.getElementById('calc-rate');

  function updateCalculator() {
    const priceNGN = Number(calcPrice.value);
    const downPct = Number(calcDown.value);
    const years = Number(calcTenor.value);
    const annualRate = Number(calcRate.value);

    const depositNGN = priceNGN * (downPct / 100);
    const principalNGN = priceNGN - depositNGN;
    const monthlyRate = (annualRate / 100) / 12;
    const months = years * 12;
    const factor = Math.pow(1 + monthlyRate, months);
    const monthlyNGN = monthlyRate === 0 ? principalNGN / months : (principalNGN * monthlyRate * factor) / (factor - 1);
    const totalPaidNGN = monthlyNGN * months;
    const principalSharePct = Math.round((principalNGN / totalPaidNGN) * 100);
    const interestSharePct = 100 - principalSharePct;

    document.getElementById('calc-price-val').textContent = formatMoney(priceNGN);
    document.getElementById('calc-down-val').textContent = `${downPct}%`;
    document.getElementById('calc-tenor-val').textContent = `${years} years`;
    document.getElementById('calc-rate-val').textContent = `${annualRate}%`;

    document.getElementById('out-monthly').textContent = formatMoney(monthlyNGN);
    document.getElementById('out-deposit').textContent = formatMoney(depositNGN);
    document.getElementById('out-rent').textContent = formatMoney(priceNGN * 0.07);
    document.getElementById('out-five-year').textContent = formatMoney(priceNGN * 0.35);

    document.getElementById('legend-principal').textContent = `Principal share: ${principalSharePct}%`;
    document.getElementById('legend-interest').textContent = `Interest share: ${interestSharePct}%`;
    document.getElementById('ratio-fill').style.transform = `scaleX(${(principalSharePct / 100).toFixed(2)})`;
  }

  [calcPrice, calcDown, calcTenor, calcRate].forEach((input) => input.addEventListener('input', updateCalculator));

  // Dossier Drawer Controls
  function openDossier(resId) {
    const res = RESIDENCES.find((r) => r.id === resId);
    if (!res) return;
    dossierDrawer.dataset.activeId = res.id;
    document.getElementById('dossier-title').textContent = res.title;
    const img = document.getElementById('dossier-img');
    img.src = res.image;
    img.alt = res.title;
    document.getElementById('dossier-price').textContent = formatMoney(res.priceNGN);
    document.getElementById('dossier-narrative').textContent = res.narrative;
    document.getElementById('dossier-district').textContent = res.district;
    document.getElementById('dossier-area').textContent = res.area;
    document.getElementById('dossier-beds').textContent = res.beds;
    document.getElementById('dossier-material').textContent = res.material;
    dossierDrawer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeDossier() {
    dossierDrawer.hidden = true;
    document.body.style.overflow = '';
  }

  document.getElementById('close-dossier-btn').addEventListener('click', closeDossier);
  dossierDrawer.addEventListener('click', (e) => {
    if (e.target === dossierDrawer) closeDossier();
  });

  document.getElementById('dossier-book-btn').addEventListener('click', () => {
    const title = document.getElementById('dossier-title').textContent;
    document.getElementById('v-residence').value = title;
    closeDossier();
    document.getElementById('viewing').scrollIntoView({ behavior: 'smooth' });
  });

  // Viewing Form
  document.getElementById('viewing-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('v-name').value.trim();
    const email = document.getElementById('v-email');
    const date = document.getElementById('v-date').value;
    const residence = document.getElementById('v-residence').value;
    const mode = document.querySelector('input[name="view-mode"]:checked')?.value || 'In-person Lagos';
    const status = document.getElementById('viewing-status');

    if (!name || !email.value || !email.validity.valid || !date) {
      status.textContent = 'Enter your name, a valid email, and preferred viewing date.';
      return;
    }
    status.textContent = `Private ${mode.toLowerCase()} appointment requested for ${residence} on ${date}. Our advisor will confirm within two hours.`;
    e.target.reset();
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileNavDrawer.hidden;
    mobileNavDrawer.hidden = !open;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileNavDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileNavDrawer.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dossierDrawer.hidden) closeDossier();
  });

  // Single 60fps rAF Scroll Handler (Header + Manifesto Word Illumination)
  const siteHeader = document.getElementById('site-header');
  let ticking = false;
  function onScroll() {
    ticking = false;
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const docH = document.documentElement.scrollHeight;
    const mRect = manifestoWrap.getBoundingClientRect();

    siteHeader.classList.toggle('is-scrolled', scrollY > 40);

    if (reduceMotion) return;

    let pr = Math.max(0, Math.min(1, (vh - mRect.top) / (vh * 0.34 + mRect.height)));
    if (scrollY + vh >= docH - 6) pr = 1;
    const n = wordSpans.length;
    for (let i = 0; i < n; i++) {
      const local = Math.max(0, Math.min(1, (pr - i / n) * n));
      wordSpans[i].style.opacity = (0.2 + 0.8 * local).toFixed(3);
    }
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  renderBlueprint();
  renderResidences();
  updateCalculator();
  onScroll();
})();
