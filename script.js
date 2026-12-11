(() => {
  'use strict';

  const CURRENCIES = {
    NGN: { symbol: '₦', rate: 1 },
    USD: { symbol: '$', rate: 1 / 1550 },
    GBP: { symbol: '£', rate: 1 / 1960 }
  };

  const ELEVATION_STEPS = [
    {
      id: 'ikoyi-penthouse',
      title: 'The Ikoyi Lagoon Penthouse',
      desc: 'Spanning the eighteenth floor with private lift access, wrap-around travertine decks, and uninterrupted views across Lagos Lagoon.',
      location: 'Bourdillon Road, Ikoyi, Lagos',
      area: '680 sqm (7,320 sq ft)',
      finish: 'Honed Roman travertine & bronze'
    },
    {
      id: 'eko-sky-villa',
      title: 'Eko Atlantic Sky Villa',
      desc: 'Cantilevered rooftop infinity plunge pool and double-height Atlantic glazing engineered for coastal microclimate comfort.',
      location: 'Marina District, Eko Atlantic, Lagos',
      area: '810 sqm (8,718 sq ft)',
      finish: 'Salt-mist brushed bronze & limestone'
    },
    {
      id: 'mayfair-residence',
      title: 'Mayfair Garden Residence',
      desc: 'Restored Grade II Portland-stone interior pairing tall arched garden windows with wide-plank smoked oak floors.',
      location: 'Mount Street, Mayfair, London',
      area: '445 sqm (4,790 sq ft)',
      finish: 'Portland stone & smoked European oak'
    }
  ];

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
        id: 'wine',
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
      material: 'Limestone façade, brushed bronze, acoustic glazing',
      image: './assets/hero-ikoyi-tower.jpg',
      narrative: 'Twilight-oriented waterfront residence combining private marina berth access with full-floor entertaining rooms and acoustic privacy.'
    }
  ];

  const state = {
    currency: 'NGN',
    locationFilter: 'all',
    activeElevation: 0,
    activePlan: 'penthouse',
    activeRoomIdx: 0
  };

  function formatMoney(ngnValue) {
    const cfg = CURRENCIES[state.currency];
    const val = Math.round(ngnValue * cfg.rate);
    return cfg.symbol + val.toLocaleString('en-US');
  }

  // DOM Elements
  const siteHeader = document.getElementById('site-header');
  const portalTrack = document.getElementById('portal-track');
  const heroCopyLayer = document.getElementById('hero-copy-layer');
  const archPortalLayer = document.getElementById('arch-portal-layer');
  const archPortalImg = document.getElementById('arch-portal-img');
  const archCaptionBand = document.getElementById('arch-caption-band');

  const elevationSection = document.getElementById('elevation');
  const curtainPlates = Array.from(document.querySelectorAll('.curtain-plate.is-wipe'));
  const elevRadios = Array.from(document.querySelectorAll('input[name="elevation-step"]'));
  const elevTitle = document.getElementById('elev-title');
  const elevDesc = document.getElementById('elev-desc');
  const elevLocation = document.getElementById('elev-location');
  const elevArea = document.getElementById('elev-area');
  const elevFinish = document.getElementById('elev-finish');
  const elevDossierBtn = document.getElementById('elev-dossier-btn');

  const blueprintZones = document.getElementById('blueprint-zones');
  const roomName = document.getElementById('room-name');
  const roomDesc = document.getElementById('room-desc');
  const roomArea = document.getElementById('room-area');
  const roomCeiling = document.getElementById('room-ceiling');
  const roomOrientation = document.getElementById('room-orientation');
  const roomMaterial = document.getElementById('room-material');

  const residencesGrid = document.getElementById('residences-grid');

  const calcPrice = document.getElementById('calc-price');
  const calcDown = document.getElementById('calc-down');
  const calcTenor = document.getElementById('calc-tenor');
  const calcRate = document.getElementById('calc-rate');

  const dossierDrawer = document.getElementById('dossier-drawer');
  const closeDossierBtn = document.getElementById('close-dossier-btn');
  const dossierBookBtn = document.getElementById('dossier-book-btn');

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

  // Elevation Update
  function setElevationCopy(idx) {
    if (state.activeElevation === idx) return;
    state.activeElevation = idx;
    const item = ELEVATION_STEPS[idx];
    elevTitle.textContent = item.title;
    elevDesc.textContent = item.desc;
    elevLocation.textContent = item.location;
    elevArea.textContent = item.area;
    elevFinish.textContent = item.finish;
    elevRadios.forEach((r, i) => {
      r.checked = i === idx;
    });
  }

  elevRadios.forEach((radio) => {
    radio.addEventListener('change', (e) => {
      const idx = Number(e.target.value);
      const isDesktopSticky = window.innerWidth > 900 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isDesktopSticky) {
        const rect = elevationSection.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const travel = Math.max(1, elevationSection.offsetHeight - window.innerHeight);
        const targetP = idx === 0 ? 0.02 : idx === 1 ? 0.52 : 0.96;
        window.scrollTo({ top: sectionTop + travel * targetP, behavior: 'smooth' });
      } else {
        setElevationCopy(idx);
        curtainPlates.forEach((plate, pIdx) => {
          plate.style.clipPath = idx >= pIdx + 1 ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)';
        });
      }
    });
  });

  elevDossierBtn.addEventListener('click', () => {
    const id = ELEVATION_STEPS[state.activeElevation].id;
    openDossier(id);
  });

  // Blueprint Rendering
  function renderBlueprint() {
    const zones = BLUEPRINTS[state.activePlan];
    if (state.activeRoomIdx >= zones.length) state.activeRoomIdx = 0;

    blueprintZones.innerHTML = zones.map((z, idx) => `
      <g class="bp-zone ${idx === state.activeRoomIdx ? 'is-active' : ''}" data-room-idx="${idx}" tabindex="0" role="button" aria-label="Inspect ${z.name}">
        <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" />
        <text x="${z.x + 16}" y="${z.y + 30}">${z.label}</text>
      </g>
    `).join('');

    blueprintZones.querySelectorAll('.bp-zone').forEach((g) => {
      const selectRoom = () => {
        state.activeRoomIdx = Number(g.dataset.roomIdx);
        renderBlueprint();
      };
      g.addEventListener('click', selectRoom);
      g.addEventListener('mouseenter', selectRoom);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectRoom();
        }
      });
    });

    const activeRoom = zones[state.activeRoomIdx];
    roomName.textContent = activeRoom.name;
    roomDesc.textContent = activeRoom.desc;
    roomArea.textContent = activeRoom.area;
    roomCeiling.textContent = activeRoom.ceiling;
    roomOrientation.textContent = activeRoom.orientation;
    roomMaterial.textContent = activeRoom.material;
  }

  document.querySelectorAll('input[name="plan-select"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      state.activePlan = e.target.value;
      state.activeRoomIdx = 0;
      renderBlueprint();
    });
  });

  // Residences Archive
  function renderResidences() {
    const list = RESIDENCES.filter((r) => state.locationFilter === 'all' || r.zone === state.locationFilter);
    residencesGrid.innerHTML = list.map((res) => `
      <article class="res-card ${res.wide && state.locationFilter === 'all' ? 'is-wide' : ''}" data-res-id="${res.id}" tabindex="0" role="button" aria-label="Open dossier for ${res.title}">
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

  // Calculator Engine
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
    const monthlyNGN = monthlyRate === 0
      ? principalNGN / months
      : (principalNGN * monthlyRate * factor) / (factor - 1);

    const totalPaidNGN = monthlyNGN * months;
    const totalInterestNGN = Math.max(0, totalPaidNGN - principalNGN);
    const principalSharePct = Math.round((principalNGN / totalPaidNGN) * 100);
    const interestSharePct = 100 - principalSharePct;

    const annualNetRentNGN = priceNGN * 0.07;
    const fiveYearRentNGN = annualNetRentNGN * 5;

    document.getElementById('calc-price-val').textContent = formatMoney(priceNGN);
    document.getElementById('calc-down-val').textContent = `${downPct}%`;
    document.getElementById('calc-tenor-val').textContent = `${years} years`;
    document.getElementById('calc-rate-val').textContent = `${annualRate}%`;

    document.getElementById('out-monthly').textContent = formatMoney(monthlyNGN);
    document.getElementById('out-deposit').textContent = formatMoney(depositNGN);
    document.getElementById('out-rent').textContent = formatMoney(annualNetRentNGN);
    document.getElementById('out-five-year').textContent = formatMoney(fiveYearRentNGN);

    document.getElementById('legend-principal').textContent = `Principal share: ${principalSharePct}%`;
    document.getElementById('legend-interest').textContent = `Interest share: ${interestSharePct}%`;
    document.getElementById('ratio-fill').style.transform = `scaleX(${(principalSharePct / 100).toFixed(2)})`;
  }

  [calcPrice, calcDown, calcTenor, calcRate].forEach((input) => {
    input.addEventListener('input', updateCalculator);
  });

  // Dossier Drawer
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

  closeDossierBtn.addEventListener('click', closeDossier);
  dossierDrawer.addEventListener('click', (e) => {
    if (e.target === dossierDrawer) closeDossier();
  });

  dossierBookBtn.addEventListener('click', () => {
    const title = document.getElementById('dossier-title').textContent;
    const select = document.getElementById('v-residence');
    if (select) select.value = title;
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
  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileNavDrawer.hidden;
    mobileNavDrawer.hidden = !isHidden;
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });

  mobileNavDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNavDrawer.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dossierDrawer.hidden) closeDossier();
  });

  // Single 60fps rAF Scroll Engine
  let scrollTicking = false;
  function updateOnScroll() {
    scrollTicking = false;

    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const portalRect = portalTrack.getBoundingClientRect();
    const portalHeight = portalTrack.offsetHeight;
    const elevRect = elevationSection.getBoundingClientRect();
    const elevHeight = elevationSection.offsetHeight;

    siteHeader.classList.toggle('is-scrolled', scrollY > 60);

    if (reduced || vw <= 900) return;

    // 1. Hero & Architectural Arch Portal Scrubbing
    const portalTravel = Math.max(1, portalHeight - vh);
    const p = Math.max(0, Math.min(1, -portalRect.top / portalTravel));

    const copyFade = Math.max(0, 1 - p * 3.2);
    heroCopyLayer.style.setProperty('--hero-copy-o', copyFade.toFixed(3));
    heroCopyLayer.style.setProperty('--hero-copy-y', `${(-p * 60).toFixed(1)}px`);

    // Arch expands smoothly from lower center up to full-bleed viewport
    const archEase = Math.min(1, Math.max(0, (p - 0.06) / 0.72));
    const topInset = ((1 - archEase) * 62).toFixed(2);
    const sideInset = ((1 - archEase) * 32).toFixed(2);
    const bottomInset = ((1 - archEase) * 8).toFixed(2);
    const radiusTop = Math.round((1 - archEase) * 260);
    archPortalLayer.style.clipPath = `inset(${topInset}% ${sideInset}% ${bottomInset}% ${sideInset}% round ${radiusTop}px ${radiusTop}px 0 0)`;
    archPortalImg.style.setProperty('--arch-scale', (1.12 - archEase * 0.12).toFixed(3));
    archCaptionBand.style.setProperty('--arch-caption-o', Math.max(0, (archEase - 0.55) / 0.45).toFixed(3));

    // 2. Elevation Curtain Wipe Scrubbing
    const elevTravel = Math.max(1, elevHeight - vh);
    const ep = Math.max(0, Math.min(1, -elevRect.top / elevTravel));

    const activeIdx = ep < 0.34 ? 0 : ep < 0.72 ? 1 : 2;
    setElevationCopy(activeIdx);

    curtainPlates.forEach((plate, idx) => {
      const start = idx * 0.45;
      const end = start + 0.42;
      const local = Math.max(0, Math.min(1, (ep - start) / (end - start)));
      const topCut = ((1 - local) * 100).toFixed(2);
      plate.style.clipPath = `inset(${topCut}% 0 0 0)`;
    });
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });

  window.addEventListener('resize', updateOnScroll, { passive: true });

  // Initialize
  renderBlueprint();
  renderResidences();
  updateCalculator();
  updateOnScroll();
})();
