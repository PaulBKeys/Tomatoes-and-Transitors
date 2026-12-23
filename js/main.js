/* ==========================================================================
   TOMATOES & TRANSISTORS // V48 SITE CONFIGURATION
   ========================================================================== */
const SITE_CONFIG = {
  contact: {
    email: 'ashtreyhead@gmail.com'
  },

  audio: {
    playlistId: 'PLSebMVy5d6tw',
    playlistUrl: 'https://music.youtube.com/playlist?list=PLSebMVy5d6tw&si=uvTjkJjl_xY5oSMp&drli=1'
  },

  network: {
    speedEndpoint: 'https://speed.cloudflare.com/__down',
    lookupTimeoutMs: 7000,
    speedTimeoutMs: 12000
  },

  timings: {
    projectThumbCycleMs: 9000,
    artCycleMs: 14000,
    gardenCycleMs: 8000,
    dailyFeedCycleMs: 15000,
    cacheTtlMs: 30 * 60 * 1000
  },

  storageKeys: {
    theme: 'tt_site_theme_v1',
    dailyFeed: 'tt_unified_daily_pool_v3',
    github: 'tt_github_telemetry_v4',
    museumArt: 'tt_museum_art_pool_v2'
  },

  github: {
    repoLabel: 'PaulBKeys / Tomatoes-and-Transitors',
    repoUrl: 'https://github.com/PaulBKeys/Tomatoes-and-Transitors',
    apiBase: 'https://api.github.com/repos/PaulBKeys/Tomatoes-and-Transitors',
    commitLimit: 10,
    defaultLangSplit: { html: 18, css: 40, js: 42 },
    fallbackCommits: [
      {
        dateStr: '[2026-12-18]',
        hash: '9858c88',
        msg: 'UI_Polish_V42: Profile, Light Mode & mobile',
        author: 'PaulBKeys',
        url: 'https://github.com/PaulBKeys/Tomatoes-and-Transitors'
      },
      {
        dateStr: '[2026-12-18]',
        hash: '8ed595a',
        msg: 'UI_Polish_V41: Tighter copy, glass nav, YT lazy-load & a11y',
        author: 'PaulBKeys',
        url: 'https://github.com/PaulBKeys/Tomatoes-and-Transitors'
      },
      {
        dateStr: '[2026-12-16]',
        hash: 'dfb2b3f',
        msg: 'UI_Polish_V40: 3-2-3 layout consolidation, dual-bay telemetry & mobile nav polish',
        author: 'PaulBKeys',
        url: 'https://github.com/PaulBKeys/Tomatoes-and-Transitors'
      },
      {
        dateStr: '[2026-12-16]',
        hash: '4efe373',
        msg: 'UI_Polish_V38: PATCH local VPD/grow engine, framed project copy, audio metadata & CSS fixes',
        author: 'PaulBKeys',
        url: 'https://github.com/PaulBKeys/Tomatoes-and-Transitors'
      }
    ]
  },

  patch: {
    endpoint: 'https://patch-agent.ashtreyhead.workers.dev/',
    timeoutMs: 15000,
    openers: [
      {
        prompt: '> PATCH // BENCH WARM',
        html: '<p>Sensors nominal. Drop a temp/RH reading or ask anything.</p>'
      },
      {
        prompt: '> PATCH // STANDING BY',
        html: '<p>Local VPD/pH/EC/DLI math + live Edge AI online. What are we working on?</p>'
      },
      {
        prompt: '> PATCH // READY',
        html: '<p>Coffee&rsquo;s hot. Enter a tent reading or ask a general question.</p>'
      },
      {
        prompt: '> PATCH // CANOPY WATCH',
        html: '<p>Local math board &amp; Cloudflare Edge AI uplink are live.</p>'
      }
    ],
    replies: [
      "<strong>BENCH NOTE:</strong> Edge uplink is offline right now. Drop a temp/RH reading for local VPD math, or ask about pH, EC, DLI, airflow, watering, or pests.",
      "<strong>WORKSHOP QUIP:</strong> Edge link timed out—falling back to local ROM (VPD, pH, EC, DLI, watering, and IPM). Try again in a moment.",
      "<strong>CANOPY SCAN:</strong> Couldn&rsquo;t reach the Cloudflare Worker. Local math is still online—try <em>&ldquo;76F 55% RH&rdquo;</em>, <em>&ldquo;soil pH&rdquo;</em>, or <em>&ldquo;flower DLI&rdquo;</em>."
    ]
  },

  projects: [
    {
      tag: 'VS CODE // MAIN.JS',
      title: 'Tomatoes & Transistors: Architecture & Debugging (main.js)',
      desc: 'Architected and debugged in plain vanilla JavaScript, coordinating live REST API telemetry, local caching, HUD modals, touch swipes, and media syncing with zero external dependencies.',
      pills: ['HTML5 / CSS Grid', 'Vanilla JS (ES6+)', 'GitHub REST API', 'Chrome DevTools'],
      notes: 'Workflow: Managed locally in VS Code with Git commits, Chrome DevTools inspection, and cached fallback states so cards stay online even when external feeds stall.',
      img: 'images/VS_Dual.png'
    },
    {
      tag: 'DUAL MONITOR // LIVE DEV',
      title: 'Tomatoes & Transistors: Dual-Monitor Live Debugging',
      desc: 'Side-by-side layout tuning and visual QA across the live telemetry dashboard and VS Code source files while dialing in spacing, breakpoints, and responsive behavior.',
      pills: ['VS Code', 'Chrome DevTools', 'Visual QA', 'Responsive CSS Grid', 'Live Server'],
      notes: 'Layout Tuning: Tested across desktop, tablet, and phone viewports using container queries, fluid CSS Grid tracks, and lightweight looping HTML5 video.',
      img: 'images/Site_VS_Dual.png'
    },
    {
      tag: 'GITHUB // REPOSITORY',
      title: 'Tomatoes & Transistors: Deployment, DNS & Search Indexing',
      desc: 'Public repository tracking 50+ commits across HTML, CSS, and JS, powering both the hosted site and the live commit telemetry card on the dashboard.',
      pills: ['Git & GitHub Pages', 'Custom CNAME / DNS', 'Google Search Console', 'Favicon Suite', 'Version Control'],
      notes: 'Deployment: Hosted off the main branch via GitHub Pages with custom DNS routing, verified Google Search indexing, multi-device favicons, and live REST API stats.',
      img: 'images/Github_thumb.png'
    },
    {
      tag: 'CLOUDFLARE // EDGE WORKER',
      title: 'PATCH Edge AI: Serverless Cloudflare Worker Proxy',
      desc: 'Lightweight Cloudflare Worker routing general horticulture and tech queries from the Grow Bench to live AI models while keeping API keys locked server-side.',
      pills: ['Cloudflare Workers', 'Edge Compute', 'REST API Proxy', 'CORS & Secrets', 'Sub-ms CPU'],
      notes: 'Architecture: Local VPD, pH, EC, and DLI math resolves instantly in-browser; open-ended questions fail over cleanly to the Cloudflare Worker with session history context.',
      img: 'images/cloudflare_Thumb.png'
    }
  ],

  artCategories: {
    landscape: {
      tag: 'TERRAGEN + PS',
      cardDesc: 'Early 2000s Terragen landscape render with hand-painted Photoshop detail.',
      modalDesc: 'Early 2000s landscape rendered in Terragen and hand-detailed in Photoshop.'
    },
    sig: {
      tag: 'PS / BRYCE',
      cardDesc: 'Early 2000s forum signature crafted with Photoshop and Bryce.',
      modalDesc: 'Early 2000s forum signature created using a mix of Photoshop and Bryce.'
    },
    fractal: {
      tag: 'APOPHYSIS',
      cardDesc: 'Early 2000s flame fractal generated in Apophysis.',
      modalDesc: 'Early 2000s algorithmic flame fractal rendered in Apophysis.'
    }
  },

  artItems: [
    { file: 'angry.jpg', type: 'sig', title: 'Angry' },
    { file: 'bell.jpg', type: 'sig', title: 'Ma Bell' },
    { file: 'cansig5.jpg', type: 'sig', title: 'Can: And So It Begins' },
    { file: 'close1.jpg', type: 'sig', title: 'Closeboy39' },
    { file: 'cross3.gif', type: 'sig', title: 'Cross Death' },
    { file: 'elkong.jpg', type: 'sig', title: 'El Kong' },
    { file: 'eltigre.jpg', type: 'sig', title: 'El Tigre' },
    { file: 'evel2.jpg', type: 'sig', title: 'Evelgirl' },
    { file: 'Grimstone_by_ashtreyhead.jpg', type: 'landscape', title: 'Grimstone' },
    { file: 'Lanigan__s_Bluff_by_ashtreyhead.jpg', type: 'landscape', title: "Lanigan's Bluff" },
    { file: 'limestone-peak1.jpg', type: 'landscape', title: 'Limestone Peak 1' },
    { file: 'Lone_Pools_by_ashtreyhead.jpg', type: 'landscape', title: 'Lone Pools' },
    { file: 'lusty.gif', type: 'sig', title: 'Lusty Luke' },
    { file: 'Messiah_by_ashtreyhead.jpg', type: 'landscape', title: 'Messiah' },
    { file: 'Mustang_Gulch_by_ashtreyhead.jpg', type: 'landscape', title: 'Mustang Gulch' },
    { file: 'peewee_1.jpg', type: 'sig', title: 'Pee Wee' },
    { file: 'pray.jpg', type: 'sig', title: 'Pray For Death' },
    { file: 'Revereb_by_ashtreyhead.jpg', type: 'fractal', title: 'Reverb' },
    { file: 'rogues.jpg', type: 'sig', title: 'Rogues' },
    { file: 'seal2.jpg', type: 'sig', title: 'Sealteam' },
    { file: 'thievesavitest1.jpg', type: 'sig', title: 'Thieves' },
    { file: 'thunder.jpg', type: 'sig', title: 'Thunder' },
    { file: 'tiger1eyes.gif', type: 'sig', title: 'TigerTooth' },
    { file: 'trillian_by_ashtreyhead.jpg', type: 'landscape', title: 'Trillian' },
    { file: 'turningtospring.jpg', type: 'landscape', title: 'Turning to Spring' },
    { file: 'Valerai_by_ashtreyhead.jpg', type: 'landscape', title: 'Valerai' },
    { file: 'wally.jpg', type: 'sig', title: 'Wal-Mart' },
    { file: 'Xaivier_by_ashtreyhead.jpg', type: 'landscape', title: 'Xaivier' }
  ],

  gardenFeeds: [
    {
      num: '01',
      title: '// AMBIENT FEED SIM // NODE 01',
      heading: 'Canopy Feed 01 // Subterranean Cavern Sector',
      desc: 'Deep-rock vault cultivation array with automated trellis tracking and pressurized atmospheric misting.',
      video: 'images/growroom_2.mp4'
    },
    {
      num: '02',
      title: '// AMBIENT FEED SIM // NODE 02',
      heading: 'Server Core 02 // Mainframe & Network Uplink',
      desc: 'Subterranean server corridor running routing arrays, sensor logging, and automated telemetry.',
      video: 'images/serverroom_1.mp4'
    },
    {
      num: '03',
      title: '// AMBIENT FEED SIM // NODE 03',
      heading: 'Canopy Feed 03 // Lower Aisle Hydro Array',
      desc: 'Secondary cavern growth chamber monitoring high-density canopy foliage and nutrient irrigation lines.',
      video: 'images/growroom_3.mp4'
    },
    {
      num: '04',
      title: '// AMBIENT FEED SIM // NODE 04',
      heading: 'Reactor Sub-Level 04 // Power & Cooling Sector',
      desc: 'Heavy-duty mechanical turbines and high-pressure steam cooling infrastructure.',
      video: 'images/steamroom.mp4'
    }
  ],

  growFeedSources: [
    { name: 'EPIC GARDENING', url: 'https://www.epicgardening.com/feed/', category: 'grow' },
    { name: 'HOMESTEAD & CHILL', url: 'https://homesteadandchill.com/feed/', category: 'grow' },
    { name: 'SAVVY GARDENING', url: 'https://savvygardening.com/feed/', category: 'grow' },
    { name: 'JOE GARDENER', url: 'https://joegardener.com/feed/', category: 'grow' },
    { name: 'PLANET NATURAL', url: 'https://www.planetnatural.com/feed/', category: 'grow' }
  ],

  techFeedSources: [
    { name: 'HACKADAY', url: 'https://hackaday.com/blog/feed/', category: 'tech' },
    { name: 'ARS TECHNICA', url: 'https://feeds.arstechnica.com/arstechnica/technology-lab', category: 'tech' },
    { name: "TOM'S HARDWARE", url: 'https://www.tomshardware.com/feeds/all', category: 'tech' },
    { name: 'SERVETHEHOME', url: 'https://www.servethehome.com/feed/', category: 'tech' },
    { name: 'JEFF GEERLING', url: 'https://www.jeffgeerling.com/blog.xml', category: 'tech' }
  ],

  growFallbackPool: [
    {
      category: 'grow',
      source: 'EPIC GARDENING',
      title: 'Soil Perlite Ratios, Fabric Grow Bags & Root Zone Oxygenation Guide',
      desc: 'How breathable fabric containers and proper aeration amendments prevent root-bound stress and boost nutrient uptake.',
      link: 'https://www.epicgardening.com/',
      img: 'images/livinggarden.png'
    },
    {
      category: 'grow',
      source: 'HOMESTEAD & CHILL',
      title: 'Organic Canopy Management: Trellis Netting, Pruning & Lollipopping',
      desc: 'Opening up lower canopy airflow and directing plant energy toward top colas and fruiting sites.',
      link: 'https://homesteadandchill.com/',
      img: 'images/livinggarden2.png'
    },
    {
      category: 'grow',
      source: 'PLANET NATURAL',
      title: 'Biological Pest Control: Using Predatory Mites in Indoor Grow Tents',
      desc: 'Integrated pest management strategies to keep spider mites and fungus gnats out of your indoor garden.',
      link: 'https://www.planetnatural.com/',
      img: 'images/mock4.png'
    }
  ],

  techFallbackPool: [
    {
      category: 'tech',
      source: 'HACKADAY',
      title: 'Building Custom Environmental Telemetry Nodes & Retro Hardware Mods',
      desc: 'From 8-bit Sinclair ZX81 keyboard conversions to modern microcontroller sensor arrays and automated relays.',
      link: 'https://hackaday.com/',
      img: 'images/server.png'
    },
    {
      category: 'tech',
      source: 'SERVETHEHOME',
      title: 'Quiet Home Lab Server Builds, Wake-on-LAN Automation & Power Efficiency',
      desc: 'Configuring headless nodes, remote packet wake triggers, and low-wattage 24/7 home lab clusters.',
      link: 'https://www.servethehome.com/',
      img: 'images/server2.png'
    },
    {
      category: 'tech',
      source: 'ARS TECHNICA',
      title: 'Cloud Infrastructure, Distributed Compute & Next-Gen Networking Protocols',
      desc: 'Inside the hardware architectures powering modern distributed computing and local edge servers.',
      link: 'https://arstechnica.com/',
      img: 'images/VS_thumb1.png'
    }
  ]
};

/* ==========================================================================
   APPLICATION INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Utilities & Shared Helpers
     ------------------------------------------------------------------------ */
  const escapeHtml = (str = '') => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const htmlToPlainText = (html = '') => {
    const temp = document.createElement('div');
    temp.innerHTML = html;
    return (temp.textContent || temp.innerText || '').replace(/\s+/g, ' ').trim();
  };

  const bindCardKeyboard = (cardEl) => {
    if (!cardEl) return;
    cardEl.addEventListener('keydown', (e) => {
      if (e.target !== cardEl) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        cardEl.click();
      }
    });
  };

  const copyTextToClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    document.execCommand('copy');
    document.body.removeChild(helper);
  };

  const fetchWithTimeout = async (url, options = {}, timeoutMs = 7000) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  };

  /* ------------------------------------------------------------------------
     2. Command Bar Dropdown, Auto-Hide Shelf, Modal Manager & Touch Swipe
     ------------------------------------------------------------------------ */
  const heroOuterWrapper = document.getElementById('home');
  const topCommandBar = document.getElementById('top-command-bar');
  const navMenuToggle = document.getElementById('nav-menu-toggle');
  const activeModals = new Set();
  const backToTopBtn = document.getElementById('mobile-back-to-top');
  let lastFocusedElement = null;
  let lastGlobalSwipeAt = 0;
  let lastNavScrollY = window.scrollY;
  let navHidden = false;
  let navScrollTicking = false;

  const isNavMenuOpen = () => Boolean(topCommandBar && topCommandBar.classList.contains('is-menu-open'));

  const setNavHidden = (hidden) => {
    if (!heroOuterWrapper || navHidden === hidden) return;
    navHidden = hidden;
    heroOuterWrapper.classList.toggle('is-nav-hidden', hidden);
  };

  const closeNavMenu = (restoreFocus = false) => {
    if (!topCommandBar || !topCommandBar.classList.contains('is-menu-open')) return;
    topCommandBar.classList.remove('is-menu-open');
    if (navMenuToggle) {
      navMenuToggle.setAttribute('aria-expanded', 'false');
      if (restoreFocus) navMenuToggle.focus();
    }
  };

  const toggleNavMenu = () => {
    if (!topCommandBar) return;
    const nextOpen = !topCommandBar.classList.contains('is-menu-open');
    topCommandBar.classList.toggle('is-menu-open', nextOpen);
    if (navMenuToggle) navMenuToggle.setAttribute('aria-expanded', String(nextOpen));
    if (nextOpen) setNavHidden(false);
  };

  const updateNavAutoHide = () => {
    navScrollTicking = false;
    if (!heroOuterWrapper) return;

    const currentY = Math.max(0, window.scrollY);
    if (window.innerWidth > 1200 || isNavMenuOpen() || activeModals.size > 0 || currentY <= 48) {
      setNavHidden(false);
      lastNavScrollY = currentY;
      return;
    }

    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (maxScroll > 0 && currentY >= maxScroll - 4) {
      lastNavScrollY = currentY;
      return;
    }

    const delta = currentY - lastNavScrollY;
    if (delta > 8 && currentY > 72) {
      setNavHidden(true);
      lastNavScrollY = currentY;
    } else if (delta < -6) {
      setNavHidden(false);
      lastNavScrollY = currentY;
    }
  };

  if (navMenuToggle && topCommandBar) {
    navMenuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleNavMenu();
    });

    document.addEventListener('click', (e) => {
      if (isNavMenuOpen() && !topCommandBar.contains(e.target)) {
        closeNavMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1200 && isNavMenuOpen()) {
        closeNavMenu();
      }
      updateNavAutoHide();
    }, { passive: true });
  } else {
    window.addEventListener('resize', updateNavAutoHide, { passive: true });
  }

  window.addEventListener('scroll', () => {
    if (!navScrollTicking) {
      navScrollTicking = true;
      requestAnimationFrame(updateNavAutoHide);
    }
  }, { passive: true });

  const isSwipeGuarded = () => Date.now() - lastGlobalSwipeAt < 350;

  const syncBackToTop = () => {
    if (!backToTopBtn) return;
    const shouldShow = window.scrollY > 320 && activeModals.size === 0;
    backToTopBtn.classList.toggle('is-visible', shouldShow);
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.style.display = 'none';
    activeModals.delete(modal);
    if (activeModals.size === 0) {
      document.body.style.overflow = '';
      document.body.classList.remove('modal-open');
      document.querySelectorAll('.dock-nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('data-target') === 'home');
      });
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
        lastFocusedElement = null;
      }
    }
    syncBackToTop();
  };

  const openModal = (modal) => {
    if (!modal) return;
    closeNavMenu();
    setNavHidden(false);
    if (activeModals.size === 0) {
      lastFocusedElement = document.activeElement;
    }
    modal.style.display = 'flex';
    activeModals.add(modal);
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    syncBackToTop();
    const closeBtn = modal.querySelector('.close-btn');
    if (closeBtn) closeBtn.focus();
  };

  const bindModalCloseEvents = (modal, customOnClose = null) => {
    if (!modal) return;
    const closeBtn = modal.querySelector('.close-btn');
    const handleClose = () => {
      if (customOnClose) customOnClose();
      else closeModal(modal);
    };

    if (closeBtn) closeBtn.addEventListener('click', handleClose);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) handleClose();
    });
  };

  document.querySelectorAll('.dock-nav-link').forEach(navEl => {
    navEl.addEventListener('click', (e) => {
      if (navEl.getAttribute('data-target') === 'home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      document.querySelectorAll('.dock-nav-link').forEach(link => link.classList.remove('active'));
      navEl.classList.add('active');
      closeNavMenu();
    });
  });

  const attachTouchSwipe = (element, onSwipeLeft, onSwipeRight, ignoreSelector = null) => {
    if (!element) return;
    let startX = 0;
    let startY = 0;
    let lastSwipeAt = 0;
    let shouldIgnore = false;

    element.addEventListener('touchstart', (e) => {
      if (!e.touches || e.touches.length === 0) return;
      shouldIgnore = Boolean(ignoreSelector && e.target.closest(ignoreSelector));
      if (shouldIgnore) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });

    element.addEventListener('touchend', (e) => {
      if (shouldIgnore || !e.changedTouches || e.changedTouches.length === 0) {
        shouldIgnore = false;
        return;
      }
      const diffX = e.changedTouches[0].clientX - startX;
      const diffY = e.changedTouches[0].clientY - startY;

      if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
        lastSwipeAt = Date.now();
        lastGlobalSwipeAt = lastSwipeAt;
        if (diffX < 0 && onSwipeLeft) onSwipeLeft();
        if (diffX > 0 && onSwipeRight) onSwipeRight();
      }
    }, { passive: true });

    element.addEventListener('click', (e) => {
      if (Date.now() - lastSwipeAt < 350) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  };

  /* ------------------------------------------------------------------------
     3. About & Contact Modals
     ------------------------------------------------------------------------ */
  const aboutModal = document.getElementById('about-me-modal');
  const aboutCard = document.getElementById('about-card');
  bindCardKeyboard(aboutCard);

  document.querySelectorAll('.open-about-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(aboutModal);
    });
  });
  bindModalCloseEvents(aboutModal);

  const contactModal = document.getElementById('contact-modal');
  const contactEmailDisplay = document.getElementById('contact-email-display');
  const contactMailtoLink = document.getElementById('contact-mailto-link');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const contactEmail = SITE_CONFIG.contact.email;
  let copyResetTimer = null;

  if (contactEmailDisplay) contactEmailDisplay.textContent = contactEmail;
  if (contactMailtoLink) contactMailtoLink.href = `mailto:${contactEmail}`;

  document.querySelectorAll('.open-contact-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(contactModal);
    });
  });
  bindModalCloseEvents(contactModal);

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await copyTextToClipboard(contactEmail);
        copyEmailBtn.textContent = 'COPIED \u2713';
        copyEmailBtn.classList.add('is-copied');
      } catch (err) {
        copyEmailBtn.textContent = 'COPY FAILED';
      }
      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        copyEmailBtn.textContent = 'COPY EMAIL';
        copyEmailBtn.classList.remove('is-copied');
      }, 2200);
    });
  }

  /* ------------------------------------------------------------------------
     4. Featured Project Case Study Modal (4-Slide Gallery + Workbench Rotation)
     ------------------------------------------------------------------------ */
  const projectsData = SITE_CONFIG.projects;
  const PROJECT_THUMB_CYCLE_MS = SITE_CONFIG.timings.projectThumbCycleMs || 9000;
  const projectsCard = document.getElementById('projects');
  const projectThumbButtons = Array.from(document.querySelectorAll('.featured-project-thumbs .featured-project-media'));
  const projectModal = document.getElementById('featured-project-modal');
  const modalProjImg = document.getElementById('modal-project-img');
  const modalProjHeading = document.getElementById('modal-project-heading');
  const modalProjDesc = document.getElementById('modal-project-desc');
  const modalProjPills = document.getElementById('modal-project-pills');
  const modalProjNotes = document.getElementById('modal-project-notes');
  const modalProjTitle = document.getElementById('modal-project-title');
  const modalProjCounter = document.getElementById('modal-project-counter');

  let currentSlide = 0;
  let projectsPreloaded = false;
  let projectThumbStep = 0;
  let projectThumbInterval = null;

  const preloadProjectShots = () => {
    if (projectsPreloaded) return;
    projectsPreloaded = true;
    projectsData.forEach(item => {
      const img = new Image();
      img.decoding = 'async';
      img.src = item.img;
    });
  };

  const renderWorkbenchThumbs = (pairIndices) => {
    if (projectThumbButtons.length < 2 || projectsData.length < 2) return;
    projectThumbButtons.forEach((btn, slot) => {
      const idx = pairIndices[slot] % projectsData.length;
      const slide = projectsData[idx];
      const img = btn.querySelector('img');
      btn.setAttribute('data-project-index', String(idx));
      btn.setAttribute('aria-label', `Open Case Study slide ${idx + 1}: ${slide.title}`);
      if (img && img.getAttribute('src') !== slide.img) {
        img.classList.add('is-swapping');
        setTimeout(() => {
          img.src = slide.img;
          img.alt = slide.title;
          requestAnimationFrame(() => img.classList.remove('is-swapping'));
        }, 160);
      }
    });
  };

  const startProjectThumbRotation = () => {
    if (projectThumbButtons.length < 2 || projectsData.length <= 2) return;
    if (projectThumbInterval) clearInterval(projectThumbInterval);
    projectThumbInterval = setInterval(() => {
      if (document.hidden || activeModals.has(projectModal)) return;
      preloadProjectShots();
      projectThumbStep = (projectThumbStep + 1) % projectsData.length;
      const leftIdx = projectThumbStep;
      const rightIdx = (projectThumbStep + 2) % projectsData.length;
      renderWorkbenchThumbs([leftIdx, rightIdx]);
    }, PROJECT_THUMB_CYCLE_MS);
  };

  if (projectsCard && projectThumbButtons.length >= 2 && projectsData.length > 2) {
    startProjectThumbRotation();
    projectsCard.addEventListener('mouseenter', () => {
      if (projectThumbInterval) clearInterval(projectThumbInterval);
    });
    projectsCard.addEventListener('mouseleave', () => {
      if (!activeModals.has(projectModal)) startProjectThumbRotation();
    });
  }

  const updateProjectSlide = (index) => {
    currentSlide = (index + projectsData.length) % projectsData.length;
    const activeData = projectsData[currentSlide];

    if (modalProjImg) {
      modalProjImg.src = activeData.img;
      modalProjImg.alt = activeData.title;
    }
    if (modalProjTitle) modalProjTitle.textContent = `// ${activeData.tag || activeData.title.toUpperCase()}`;
    if (modalProjHeading) modalProjHeading.textContent = activeData.title;
    if (modalProjDesc) modalProjDesc.textContent = activeData.desc;
    if (modalProjNotes) modalProjNotes.textContent = activeData.notes;
    if (modalProjCounter) modalProjCounter.textContent = `${currentSlide + 1} / ${projectsData.length}`;

    if (modalProjPills) {
      modalProjPills.innerHTML = activeData.pills
        .map(p => `<span class="tech-pill">${escapeHtml(p)}</span>`)
        .join('');
    }
  };

  const modalProjPrev = document.getElementById('modal-proj-prev');
  const modalProjNext = document.getElementById('modal-proj-next');
  if (modalProjPrev) {
    modalProjPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      updateProjectSlide(currentSlide - 1);
    });
  }
  if (modalProjNext) {
    modalProjNext.addEventListener('click', (e) => {
      e.stopPropagation();
      updateProjectSlide(currentSlide + 1);
    });
  }

  attachTouchSwipe(
    document.getElementById('modal-project-touch'),
    () => updateProjectSlide(currentSlide + 1),
    () => updateProjectSlide(currentSlide - 1)
  );

  document.querySelectorAll('.open-project-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (isSwipeGuarded()) return;
      e.preventDefault();
      preloadProjectShots();
      const idxAttr = btn.getAttribute('data-project-index');
      const targetIdx = idxAttr !== null ? parseInt(idxAttr, 10) : currentSlide;
      updateProjectSlide(Number.isNaN(targetIdx) ? 0 : targetIdx);
      openModal(projectModal);
    });
  });

  bindModalCloseEvents(projectModal);

  /* ------------------------------------------------------------------------
     5. Art Archive Gallery (MIX 1-for-1 + Local Archive + Cleveland CMA API)
     ------------------------------------------------------------------------ */
  const artItems = SITE_CONFIG.artItems;
  const ART_CYCLE_MS = SITE_CONFIG.timings.artCycleMs;
  const MUSEUM_CACHE_KEY = SITE_CONFIG.storageKeys.museumArt;
  const MUSEUM_CACHE_TTL_MS = SITE_CONFIG.timings.cacheTtlMs;
  const artAnimTimers = new WeakMap();
  const preloadedArt = new Set();

  const defaultArtIdx = artItems.findIndex(item => item.file === 'limestone-peak1.jpg');

  let artMode = 'mix';          // 'mix' | 'local' | 'museum'
  let artMixSource = 'local';   // tracks active side when in 'mix' mode
  let localArtIndex = defaultArtIdx >= 0 ? defaultArtIdx : 0;
  let museumArtIndex = 0;
  let currentArtIndex = localArtIndex;
  let museumItems = [];
  let museumBatchPromise = null;
  let museumShuffleCount = 0;

  const archivesCard = document.getElementById('archives');
  const artCardTouch = document.getElementById('art-card-touch');
  const artHeaderLabel = document.getElementById('art-header-label');
  const artCardThumb = document.getElementById('art-card-thumb');
  const artCardBackdrop = document.getElementById('art-card-backdrop');
  const artCardTitle = document.getElementById('art-card-title');
  const artCardTag = document.getElementById('art-card-tag');
  const artCardDesc = document.getElementById('art-card-desc');
  const cardArtCounter = document.getElementById('card-art-counter');

  const artModal = document.getElementById('digital-archives-modal');
  const modalArtTitle = document.getElementById('art-modal-title');
  const modalArtImg = document.getElementById('modal-art-img');
  const modalArtBackdrop = document.getElementById('modal-art-backdrop');
  const modalArtHeading = document.getElementById('modal-art-heading');
  const modalArtDesc = document.getElementById('modal-art-desc');
  const modalArtCounter = document.getElementById('modal-art-counter');
  const modalArtSource = document.getElementById('modal-art-source');

  const artModeBtns = document.querySelectorAll('.art-mode-btn');
  const artShuffleBtns = document.querySelectorAll('.art-shuffle-btn');

  bindCardKeyboard(artCardTouch);

  const getActiveArtSource = () => {
    if (artMode === 'museum') return museumItems.length > 0 ? 'museum' : 'local';
    if (artMode === 'local') return 'local';
    return artMixSource === 'museum' && museumItems.length > 0 ? 'museum' : 'local';
  };

  const triggerArtSwipe = (el, direction) => {
    if (!el || !direction) return;
    const prevTimer = artAnimTimers.get(el);
    if (prevTimer) clearTimeout(prevTimer);

    const animClass = direction === 'prev' ? 'art-swipe-prev' : 'art-swipe-next';
    el.classList.remove('art-swipe-next', 'art-swipe-prev');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.classList.add(animClass);
      });
    });

    artAnimTimers.set(el, setTimeout(() => {
      el.classList.remove('art-swipe-next', 'art-swipe-prev');
    }, 240));
  };

  const syncArtModeButtons = () => {
    artModeBtns.forEach(btn => {
      const isActive = btn.getAttribute('data-art-mode') === artMode;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
    if (artHeaderLabel) {
      const src = getActiveArtSource();
      artHeaderLabel.textContent = src === 'museum' ? 'MUSEUM FEED' : 'ART ARCHIVE';
    }
  };

  const preloadImageUrl = (url) => {
    if (!url || preloadedArt.has(url)) return;
    preloadedArt.add(url);
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {});
    }
  };

  const preloadArtAt = (idx, source = getActiveArtSource()) => {
    const pool = source === 'museum' && museumItems.length > 0 ? museumItems : artItems;
    if (!pool.length) return;
    const target = pool[(idx + pool.length) % pool.length];
    if (source === 'museum' && target.cardUrl) {
      preloadImageUrl(target.cardUrl);
      if (target.modalUrl && target.modalUrl !== target.cardUrl) {
        preloadImageUrl(target.modalUrl);
      }
    } else if (target.file) {
      preloadImageUrl(`images/art/${target.file}`);
    }
  };

  const loadMuseumArtBatch = (forceFresh = false, silent = false) => {
    if (museumBatchPromise) return museumBatchPromise;

    museumBatchPromise = (async () => {
      if (!forceFresh) {
        try {
          const cachedRaw = localStorage.getItem(MUSEUM_CACHE_KEY);
          if (cachedRaw) {
            const cached = JSON.parse(cachedRaw);
            if (cached && Array.isArray(cached.items) && cached.items.length > 0 && (Date.now() - cached.timestamp < MUSEUM_CACHE_TTL_MS)) {
              museumItems = cached.items;
              return true;
            }
          }
        } catch (e) {}
      }

      if (!silent) {
        if (artCardTitle && artMode === 'museum') artCardTitle.textContent = 'Syncing museum archive...';
        if (modalArtHeading && artMode === 'museum') modalArtHeading.textContent = 'Syncing museum archive...';
      }

      try {
        const randomSkip = Math.floor(Math.random() * 1000);
        const endpoint = `https://openaccess-api.clevelandart.org/api/artworks/?cc0=1&has_image=1&limit=30&skip=${randomSkip}`;
        const res = await fetchWithTimeout(endpoint, {}, 8000);
        if (!res.ok) throw new Error('CMA API HTTP error');
        const json = await res.json();

        const valid = (json.data || [])
          .filter(item => item.images && item.images.web && item.images.web.url)
          .map(item => ({
            id: item.id,
            title: item.title || 'Untitled',
            artist: (item.creators && item.creators[0] && item.creators[0].description) || 'Unknown Artist',
            date: item.creation_date || 'n.d.',
            medium: item.technique || 'Public Domain Collection',
            cardUrl: item.images.web.url,
            modalUrl: (item.images.print && item.images.print.url) || item.images.web.url,
            sourceUrl: item.url || `https://www.clevelandart.org/art/${item.accession_number || ''}`
          }));

        if (valid.length > 0) {
          museumItems = valid;
          museumArtIndex = Math.floor(Math.random() * museumItems.length);
          museumShuffleCount = 0;
          try {
            localStorage.setItem(MUSEUM_CACHE_KEY, JSON.stringify({
              timestamp: Date.now(),
              items: museumItems
            }));
          } catch (e) {}
          return true;
        }
      } catch (err) {
        console.warn('Museum API unavailable, keeping local archive.', err);
      }

      return museumItems.length > 0;
    })().finally(() => {
      museumBatchPromise = null;
    });

    return museumBatchPromise;
  };

  const applyArtImageWithFallback = (imgEl, backdropEl, primaryUrl, fallbackUrl, altText, fadeIn = false) => {
    if (!imgEl) return;

    const requestId = (Number(imgEl.dataset.artReqId) || 0) + 1;
    imgEl.dataset.artReqId = String(requestId);

    if (fadeIn) {
      imgEl.classList.add('is-loading');
      if (backdropEl) backdropEl.classList.add('is-loading');
    }

    const commitImage = (url) => {
      if (imgEl.dataset.artReqId !== String(requestId)) return;
      imgEl.src = url;
      imgEl.alt = altText;
      if (backdropEl) backdropEl.src = url;
      if (fadeIn) {
        requestAnimationFrame(() => {
          imgEl.classList.remove('is-loading');
          if (backdropEl) backdropEl.classList.remove('is-loading');
        });
      }
    };

    const loader = new Image();
    loader.decoding = 'async';
    loader.src = primaryUrl;

    const ready = typeof loader.decode === 'function'
      ? loader.decode()
      : new Promise((resolve, reject) => {
          loader.onload = resolve;
          loader.onerror = reject;
        });

    ready
      .then(() => commitImage(primaryUrl))
      .catch(() => commitImage(fallbackUrl));
  };

  const updateArtDisplay = (index, direction = null, syncModal = activeModals.has(artModal)) => {
    const activeSource = getActiveArtSource();
    const isMuseum = activeSource === 'museum';
    const pool = isMuseum ? museumItems : artItems;
    const nextIdx = (index + pool.length) % pool.length;
    currentArtIndex = nextIdx;

    if (isMuseum) {
      museumArtIndex = nextIdx;
    } else {
      localArtIndex = nextIdx;
    }

    syncArtModeButtons();

    const item = pool[nextIdx];
    const countLabel = `${nextIdx + 1} / ${pool.length}`;
    const localFallbackImg = `images/art/${artItems[localArtIndex % artItems.length].file}`;

    if (isMuseum) {
      const cardDescText = `${item.artist} (${item.date}) // ${item.medium}`;
      const modalDescText = `${item.artist} • ${item.date} • ${item.medium} • Cleveland Museum of Art (CC0)`;

      applyArtImageWithFallback(artCardThumb, artCardBackdrop, item.cardUrl, localFallbackImg, item.title, false);
      if (artCardTitle) artCardTitle.textContent = item.title;
      if (artCardTag) artCardTag.textContent = 'CLEVELAND CMA';
      if (artCardDesc) artCardDesc.textContent = cardDescText;
      if (cardArtCounter) cardArtCounter.textContent = countLabel;

      if (syncModal) {
        if (modalArtTitle) modalArtTitle.textContent = '// MUSEUM ARCHIVE // CLEVELAND MUSEUM OF ART';
        applyArtImageWithFallback(modalArtImg, modalArtBackdrop, item.modalUrl, localFallbackImg, item.title, true);
        if (modalArtHeading) modalArtHeading.textContent = item.title;
        if (modalArtDesc) modalArtDesc.textContent = modalDescText;
        if (modalArtCounter) modalArtCounter.textContent = countLabel;
        if (modalArtSource) {
          modalArtSource.href = item.sourceUrl;
          modalArtSource.textContent = 'View at Cleveland Museum of Art \u2197';
          modalArtSource.style.display = 'inline-flex';
        }
      }
    } else {
      const category = SITE_CONFIG.artCategories[item.type] || SITE_CONFIG.artCategories.landscape;
      const cleanTitle = item.title;
      const fullPath = `images/art/${item.file}`;

      applyArtImageWithFallback(artCardThumb, artCardBackdrop, fullPath, localFallbackImg, cleanTitle, false);
      if (artCardTitle) artCardTitle.textContent = cleanTitle;
      if (artCardTag) artCardTag.textContent = category.tag;
      if (artCardDesc) artCardDesc.textContent = category.cardDesc;
      if (cardArtCounter) cardArtCounter.textContent = countLabel;

      if (syncModal) {
        if (modalArtTitle) modalArtTitle.textContent = `// DIGITAL ARCHIVES // ${category.tag}`;
        applyArtImageWithFallback(modalArtImg, modalArtBackdrop, fullPath, localFallbackImg, cleanTitle, true);
        if (modalArtHeading) modalArtHeading.textContent = cleanTitle;
        if (modalArtDesc) modalArtDesc.textContent = `${category.modalDesc} (${item.file})`;
        if (modalArtCounter) modalArtCounter.textContent = countLabel;
        if (modalArtSource) {
          modalArtSource.style.display = 'none';
        }
      }
    }

    if (direction) {
      triggerArtSwipe(artCardThumb, direction);
      if (syncModal && activeModals.has(artModal)) {
        triggerArtSwipe(modalArtImg, direction);
      }
    }

    preloadArtAt(nextIdx + 1, activeSource);
    preloadArtAt(nextIdx - 1, activeSource);
    if (artMode === 'mix') {
      const otherSource = isMuseum ? 'local' : 'museum';
      const otherIdx = isMuseum ? localArtIndex + 1 : museumArtIndex + 1;
      preloadArtAt(otherIdx, otherSource);
    }
  };

  const stepArt = async (delta = 1) => {
    const dir = delta < 0 ? 'prev' : 'next';
    if (artMode === 'mix') {
      if (artMixSource === 'local') {
        if (museumItems.length === 0) {
          await loadMuseumArtBatch(false, true);
        }
        if (museumItems.length > 0) {
          artMixSource = 'museum';
          updateArtDisplay(museumArtIndex + delta, dir);
          return;
        }
        updateArtDisplay(localArtIndex + delta, dir);
      } else {
        artMixSource = 'local';
        updateArtDisplay(localArtIndex + delta, dir);
      }
      return;
    }

    updateArtDisplay(currentArtIndex + delta, dir);
  };

  const switchArtMode = async (targetMode) => {
    if (targetMode !== 'mix' && targetMode !== 'local' && targetMode !== 'museum') return;
    artMode = targetMode;

    if (artMode === 'museum') {
      if (museumItems.length === 0) {
        const ok = await loadMuseumArtBatch(false, false);
        if (!ok) {
          artMode = 'local';
          updateArtDisplay(localArtIndex, 'next');
          return;
        }
      }
      updateArtDisplay(museumArtIndex, 'next');
    } else if (artMode === 'local') {
      updateArtDisplay(localArtIndex, 'next');
    } else {
      if (museumItems.length === 0) {
        await loadMuseumArtBatch(false, true);
      }
      artMixSource = 'local';
      updateArtDisplay(localArtIndex, 'next');
    }
  };

  const shuffleActiveArt = async () => {
    if (artMode === 'mix') {
      if (artMixSource === 'local' && museumItems.length === 0) {
        await loadMuseumArtBatch(false, true);
      }
      if (museumItems.length > 0) {
        artMixSource = artMixSource === 'local' ? 'museum' : 'local';
      }
    }

    const activeSource = getActiveArtSource();
    if (activeSource === 'museum') {
      museumShuffleCount++;
      if (museumItems.length === 0 || museumShuffleCount >= museumItems.length) {
        const ok = await loadMuseumArtBatch(true, false);
        if (!ok && museumItems.length === 0) {
          artMode = 'local';
          artMixSource = 'local';
        }
      }
    }

    const pool = getActiveArtSource() === 'museum' ? museumItems : artItems;
    const baseIdx = getActiveArtSource() === 'museum' ? museumArtIndex : localArtIndex;
    if (pool.length <= 1) {
      updateArtDisplay(0, 'next');
      return;
    }

    let randomIdx = baseIdx;
    while (randomIdx === baseIdx) {
      randomIdx = Math.floor(Math.random() * pool.length);
    }
    updateArtDisplay(randomIdx, 'next');
  };

  const clearArtModalImage = () => {
    if (modalArtImg) {
      modalArtImg.classList.add('is-loading');
      modalArtImg.removeAttribute('src');
    }
    if (modalArtBackdrop) {
      modalArtBackdrop.classList.add('is-loading');
      modalArtBackdrop.removeAttribute('src');
    }
  };

  syncArtModeButtons();
  updateArtDisplay(currentArtIndex, null, false);
  loadMuseumArtBatch(false, true);

  const startArtInterval = () => setInterval(() => {
    if (document.hidden) return;
    stepArt(1);
  }, ART_CYCLE_MS);

  let artInterval = startArtInterval();
  const resetArtInterval = () => {
    clearInterval(artInterval);
    artInterval = startArtInterval();
  };

  artModeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const targetMode = btn.getAttribute('data-art-mode');
      if (targetMode && targetMode !== artMode) {
        switchArtMode(targetMode);
      } else if (targetMode === artMode) {
        shuffleActiveArt();
      }
      if (!activeModals.has(artModal)) resetArtInterval();
    });
  });

  artShuffleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      shuffleActiveArt();
      if (!activeModals.has(artModal)) resetArtInterval();
    });
  });

  if (archivesCard) {
    archivesCard.addEventListener('mouseenter', () => clearInterval(artInterval));
    archivesCard.addEventListener('mouseleave', () => {
      if (!activeModals.has(artModal)) resetArtInterval();
    });
  }

  document.querySelectorAll('.open-archive-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (isSwipeGuarded()) return;
      if (e.target.closest('.art-mode-pills, .art-shuffle-btn')) return;
      e.preventDefault();
      clearInterval(artInterval);
      clearArtModalImage();
      openModal(artModal);
      updateArtDisplay(currentArtIndex, null, true);
    });
  });

  bindModalCloseEvents(artModal, () => {
    closeModal(artModal);
    clearArtModalImage();
    resetArtInterval();
  });

  const modalArtPrev = document.getElementById('modal-art-prev');
  const modalArtNext = document.getElementById('modal-art-next');
  if (modalArtPrev) {
    modalArtPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      stepArt(-1);
    });
  }
  if (modalArtNext) {
    modalArtNext.addEventListener('click', (e) => {
      e.stopPropagation();
      stepArt(1);
    });
  }

  attachTouchSwipe(
    artCardTouch,
    () => { stepArt(1); resetArtInterval(); },
    () => { stepArt(-1); resetArtInterval(); },
    '.art-mode-pills, .art-shuffle-btn'
  );
  attachTouchSwipe(
    document.getElementById('modal-art-touch'),
    () => stepArt(1),
    () => stepArt(-1)
  );

  /* ------------------------------------------------------------------------
     6. Ambient Video Telemetry & CRT Glitch Transitions
     ------------------------------------------------------------------------ */
  const gardenFeeds = SITE_CONFIG.gardenFeeds;
  const GARDEN_CYCLE_MS = SITE_CONFIG.timings.gardenCycleMs;
  let currentGardenIndex = 0;

  const growthCard = document.getElementById('growth');
  const cardGardenStage = document.getElementById('card-garden-stage');
  const cardFeedVideo = document.getElementById('card-feed-video');
  const gardenFeedNum = document.getElementById('garden-feed-num');
  const gardenClock = document.getElementById('garden-clock');

  const gardenModal = document.getElementById('living-garden-modal');
  const modalGardenStage = document.getElementById('modal-garden-stage');
  const modalFeedVideo = document.getElementById('modal-feed-video');
  const modalGardenTitle = document.getElementById('modal-garden-title');
  const modalGardenHeading = document.getElementById('modal-garden-heading');
  const modalGardenDesc = document.getElementById('modal-garden-desc');
  const modalGardenClock = document.getElementById('modal-garden-clock');

  bindCardKeyboard(growthCard);

  const triggerCRTGlitch = (stageEl) => {
    if (!stageEl) return;
    stageEl.classList.remove('crt-glitch-active');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        stageEl.classList.add('crt-glitch-active');
      });
    });
    setTimeout(() => {
      stageEl.classList.remove('crt-glitch-active');
    }, 320);
  };

  const loadAndPlayVideo = (videoEl, src, syncTime = 0) => {
    if (!videoEl) return;
    videoEl.muted = true;
    videoEl.defaultMuted = true;
    videoEl.playsInline = true;
    const isNewSrc = videoEl.getAttribute('src') !== src;
    if (isNewSrc) {
      videoEl.setAttribute('src', src);
      videoEl.load();
    }
    if (!isNewSrc || syncTime > 0) {
      try {
        videoEl.currentTime = syncTime;
      } catch (e) {}
    }
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  };

  const updateGardenFeed = (index, withGlitch = true) => {
    currentGardenIndex = (index + gardenFeeds.length) % gardenFeeds.length;
    const feed = gardenFeeds[currentGardenIndex];

    if (withGlitch) {
      triggerCRTGlitch(cardGardenStage);
      if (activeModals.has(gardenModal)) {
        triggerCRTGlitch(modalGardenStage);
      }
    }

    if (gardenFeedNum) gardenFeedNum.textContent = feed.num;
    loadAndPlayVideo(cardFeedVideo, feed.video, 0);

    if (modalGardenTitle) modalGardenTitle.textContent = feed.title;
    if (modalGardenHeading) modalGardenHeading.textContent = feed.heading;
    if (modalGardenDesc) modalGardenDesc.textContent = feed.desc;

    if (activeModals.has(gardenModal)) {
      loadAndPlayVideo(modalFeedVideo, feed.video, 0);
    }
  };

  updateGardenFeed(0, false);

  if (cardFeedVideo && 'IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && cardFeedVideo.paused) {
          cardFeedVideo.muted = true;
          cardFeedVideo.play().catch(() => {});
        }
      });
    }, { threshold: 0.15 });
    videoObserver.observe(cardFeedVideo);
  }

  const updateTelemetryClocks = () => {
    const timeStr = new Date().toTimeString().split(' ')[0];
    if (gardenClock) gardenClock.textContent = timeStr;
    if (modalGardenClock) modalGardenClock.textContent = timeStr;
  };
  updateTelemetryClocks();
  setInterval(() => {
    if (!document.hidden) updateTelemetryClocks();
  }, 1000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateTelemetryClocks();
  });

  const startGardenInterval = () => setInterval(() => {
    if (document.hidden) return;
    updateGardenFeed(currentGardenIndex + 1, true);
  }, GARDEN_CYCLE_MS);

  let gardenInterval = startGardenInterval();
  const resetGardenInterval = () => {
    clearInterval(gardenInterval);
    gardenInterval = startGardenInterval();
  };

  if (growthCard) {
    growthCard.addEventListener('mouseenter', () => clearInterval(gardenInterval));
    growthCard.addEventListener('mouseleave', () => {
      if (!activeModals.has(gardenModal)) resetGardenInterval();
    });
  }

  document.querySelectorAll('.open-garden-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (isSwipeGuarded()) return;
      e.preventDefault();
      clearInterval(gardenInterval);
      const feed = gardenFeeds[currentGardenIndex];
      const syncTime = cardFeedVideo ? cardFeedVideo.currentTime || 0 : 0;

      if (modalGardenTitle) modalGardenTitle.textContent = feed.title;
      if (modalGardenHeading) modalGardenHeading.textContent = feed.heading;
      if (modalGardenDesc) modalGardenDesc.textContent = feed.desc;

      openModal(gardenModal);
      loadAndPlayVideo(modalFeedVideo, feed.video, syncTime);
      triggerCRTGlitch(modalGardenStage);
    });
  });

  bindModalCloseEvents(gardenModal, () => {
    if (modalFeedVideo) modalFeedVideo.pause();
    closeModal(gardenModal);
    resetGardenInterval();
  });

  const modalGardenPrev = document.getElementById('modal-garden-prev');
  const modalGardenNext = document.getElementById('modal-garden-next');
  if (modalGardenPrev) {
    modalGardenPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      updateGardenFeed(currentGardenIndex - 1, true);
    });
  }
  if (modalGardenNext) {
    modalGardenNext.addEventListener('click', (e) => {
      e.stopPropagation();
      updateGardenFeed(currentGardenIndex + 1, true);
    });
  }

  attachTouchSwipe(
    cardGardenStage,
    () => { updateGardenFeed(currentGardenIndex + 1, true); resetGardenInterval(); },
    () => { updateGardenFeed(currentGardenIndex - 1, true); resetGardenInterval(); }
  );
  attachTouchSwipe(
    modalGardenStage,
    () => updateGardenFeed(currentGardenIndex + 1, true),
    () => updateGardenFeed(currentGardenIndex - 1, true)
  );

  /* ------------------------------------------------------------------------
     7. Global Keyboard Shortcuts (Nav Dropdown + Modal Focus Trap)
     ------------------------------------------------------------------------ */
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModals.size === 0 && isNavMenuOpen()) {
      closeNavMenu(true);
      return;
    }

    if (activeModals.size === 0) return;

    if (e.key === 'Tab') {
      const openList = Array.from(activeModals);
      const topModal = openList[openList.length - 1];
      const focusables = Array.from(
        topModal.querySelectorAll(
          'a[href], button:not([disabled]), summary, input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(el => el.getClientRects().length > 0);

      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first || !topModal.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !topModal.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
      return;
    }

    if (e.key === 'Escape') {
      const wasArtOpen = activeModals.has(artModal);
      const wasGardenOpen = activeModals.has(gardenModal);
      if (wasGardenOpen && modalFeedVideo) {
        modalFeedVideo.pause();
      }
      Array.from(activeModals).forEach(modal => closeModal(modal));
      if (wasArtOpen) {
        clearArtModalImage();
        resetArtInterval();
      }
      if (wasGardenOpen) {
        resetGardenInterval();
      }
    } else if (e.key === 'ArrowLeft') {
      if (activeModals.has(projectModal)) updateProjectSlide(currentSlide - 1);
      if (activeModals.has(artModal)) stepArt(-1);
      if (activeModals.has(gardenModal)) updateGardenFeed(currentGardenIndex - 1, true);
    } else if (e.key === 'ArrowRight') {
      if (activeModals.has(projectModal)) updateProjectSlide(currentSlide + 1);
      if (activeModals.has(artModal)) stepArt(1);
      if (activeModals.has(gardenModal)) updateGardenFeed(currentGardenIndex + 1, true);
    }
  });

  /* ------------------------------------------------------------------------
     8. Unified Daily RSS Feed (Grow / Tech)
     ------------------------------------------------------------------------ */
  const stripHtmlToText = (html) => {
    if (!html) return '';
    let text = htmlToPlainText(html);

    text = text
      .replace(/\s*The post\s+.+?\s+(?:appeared first|first appeared)\s+on\s+[^.]+\.?/gi, '')
      .replace(/^The post\s+.+?\s+(?:is by|by)\s+[^.]+\.\s*/i, '')
      .replace(/\s*(?:Continue reading|Read more)\s*(?:»|\.{0,3}|…)?$/gi, '')
      .trim();

    return text.length > 130 ? `${text.substring(0, 130).trimEnd()}...` : text;
  };

  const isUsableFeedImg = (url = '') => {
    if (!url || typeof url !== 'string') return false;
    const clean = url.trim();
    if (!/^https?:\/\//i.test(clean)) return false;
    if (/1x1|pixel|gravatar|emoji|s\.w\.org|blank\.gif|spacer|placeholder/i.test(clean)) return false;
    return true;
  };

  const extractImageFromHtml = (html) => {
    if (!html) return null;
    const imgTags = html.match(/<img[^>]+>/gi) || [];
    for (const tag of imgTags) {
      const candidates = [
        tag.match(/data-lazy-src=["']([^"'>]+)["']/i)?.[1],
        tag.match(/data-src=["']([^"'>]+)["']/i)?.[1],
        tag.match(/data-original=["']([^"'>]+)["']/i)?.[1],
        tag.match(/\bsrc=["']([^"'>]+)["']/i)?.[1]
      ];
      for (const candidate of candidates) {
        if (isUsableFeedImg(candidate)) return candidate;
      }
    }
    return null;
  };

  const fetchViaRss2Json = async (sourceObj, defaultFallbackImg) => {
    const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(sourceObj.url)}`;
    const res = await fetchWithTimeout(endpoint, {}, 7000);
    if (!res.ok) throw new Error('rss2json HTTP error');
    const data = await res.json();
    if (data.status !== 'ok' || !Array.isArray(data.items) || data.items.length === 0) {
      throw new Error('rss2json empty');
    }
    return data.items.slice(0, 2).map(item => {
      const rawImg =
        (isUsableFeedImg(item.thumbnail) && item.thumbnail) ||
        (item.enclosure && isUsableFeedImg(item.enclosure.link) && item.enclosure.link) ||
        (item.enclosure && isUsableFeedImg(item.enclosure.thumbnail) && item.enclosure.thumbnail) ||
        extractImageFromHtml(item.content || item.description) ||
        null;
      return {
        category: sourceObj.category,
        source: sourceObj.name,
        title: item.title,
        desc: stripHtmlToText(item.description || item.content) || `Latest update from ${sourceObj.name}.`,
        link: item.link,
        img: rawImg || defaultFallbackImg,
        hasRealImg: Boolean(rawImg)
      };
    });
  };

  const fetchViaXmlProxy = async (sourceObj, defaultFallbackImg) => {
    const proxies = [
      `https://api.allorigins.win/raw?url=${encodeURIComponent(sourceObj.url)}`,
      `https://corsproxy.io/?${encodeURIComponent(sourceObj.url)}`
    ];

    for (const proxyUrl of proxies) {
      try {
        const res = await fetchWithTimeout(proxyUrl, {}, 7000);
        if (!res.ok) continue;
        const xmlText = await res.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'text/xml');

        const items = Array.from(xmlDoc.querySelectorAll('item, entry')).slice(0, 2);
        if (items.length === 0) continue;

        return items.map(node => {
          const title = (node.querySelector('title')?.textContent || '').trim();
          const linkNode = node.querySelector('link');
          const link = (linkNode?.getAttribute('href') || linkNode?.textContent || '').trim();
          const rawDesc =
            node.querySelector('description')?.textContent ||
            node.querySelector('summary')?.textContent ||
            node.querySelector('content')?.textContent ||
            '';
          const encoded = node.getElementsByTagNameNS('*', 'encoded')[0]?.textContent || '';

          let rawImg = null;
          const mediaContent = node.getElementsByTagNameNS('*', 'content')[0];
          const mediaThumb = node.getElementsByTagNameNS('*', 'thumbnail')[0];
          const enclosure = node.querySelector('enclosure');

          const mediaUrl = mediaContent && mediaContent.getAttribute('url');
          const thumbUrl = mediaThumb && mediaThumb.getAttribute('url');
          const encUrl = enclosure && enclosure.getAttribute('url');

          if (isUsableFeedImg(mediaUrl)) {
            rawImg = mediaUrl;
          } else if (isUsableFeedImg(thumbUrl)) {
            rawImg = thumbUrl;
          } else if (isUsableFeedImg(encUrl)) {
            rawImg = encUrl;
          } else {
            rawImg = extractImageFromHtml(encoded || rawDesc);
          }

          return {
            category: sourceObj.category,
            source: sourceObj.name,
            title: title || `Latest from ${sourceObj.name}`,
            desc: stripHtmlToText(rawDesc || encoded) || `Read the full article on ${sourceObj.name}.`,
            link: link || 'https://github.com/PaulBKeys',
            img: rawImg || defaultFallbackImg,
            hasRealImg: Boolean(rawImg)
          };
        });
      } catch (e) {}
    }
    throw new Error('All XML proxies failed');
  };

  const applyFeedThumbnail = (imgEl, newSrc, fallbackSrc) => {
    if (!imgEl) return;
    const safeFallback = fallbackSrc || 'images/livinggarden.png';
    imgEl.onerror = () => {
      imgEl.onerror = null;
      imgEl.src = safeFallback;
    };
    imgEl.src = newSrc || safeFallback;
  };

  const initUnifiedDailyFeed = async () => {
    const DAILY_CYCLE_MS = SITE_CONFIG.timings.dailyFeedCycleMs;
    const FEED_CACHE_KEY = SITE_CONFIG.storageKeys.dailyFeed;
    const CACHE_TTL_MS = SITE_CONFIG.timings.cacheTtlMs;

    const cardEl = document.getElementById('daily-feed-card');
    const linkEl = document.getElementById('daily-feed-link');
    const headerLabelEl = document.getElementById('daily-feed-header-label');
    const badgeEl = document.getElementById('daily-source-badge');
    const titleEl = document.getElementById('daily-link-title');
    const descEl = document.getElementById('daily-link-desc');
    const imgEl = document.getElementById('daily-link-img');
    const textWrapEl = document.getElementById('daily-text-wrap');
    const filterBtns = document.querySelectorAll('.feed-filter-btn');

    if (!cardEl || !linkEl || !titleEl) return;

    const { growFeedSources, techFeedSources, growFallbackPool, techFallbackPool } = SITE_CONFIG;

    let masterPool = [
      growFallbackPool[0],
      techFallbackPool[0],
      growFallbackPool[1],
      techFallbackPool[1],
      growFallbackPool[2],
      techFallbackPool[2]
    ];
    let currentIndex = 0;
    let feedRenderTimer = null;

    const syncFilterPills = (category) => {
      filterBtns.forEach(btn => {
        const isActive = btn.getAttribute('data-feed-mode') === category;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
    };

    const renderDailyItem = (item, immediate = false) => {
      if (!item) return;
      if (feedRenderTimer) {
        clearTimeout(feedRenderTimer);
        feedRenderTimer = null;
      }

      const isTech = item.category === 'tech';
      const defaultFallback = isTech ? 'images/server2.png' : 'images/livinggarden.png';

      cardEl.classList.toggle('theme-red', isTech);
      cardEl.classList.toggle('theme-green', !isTech);
      syncFilterPills(item.category);
      if (headerLabelEl) {
        headerLabelEl.textContent = isTech ? 'TECH DECK' : 'GROW FEED';
      }

      const applyContent = () => {
        if (badgeEl) badgeEl.textContent = item.source;
        titleEl.textContent = item.title;
        if (descEl) descEl.textContent = item.desc;
        linkEl.href = item.link;
        linkEl.title = `[${item.source}] ${item.title}`;
        applyFeedThumbnail(imgEl, item.img, defaultFallback);
      };

      if (immediate) {
        if (textWrapEl) textWrapEl.classList.remove('feed-fade-transition');
        applyContent();
        return;
      }

      if (textWrapEl) textWrapEl.classList.add('feed-fade-transition');

      feedRenderTimer = setTimeout(() => {
        applyContent();
        if (textWrapEl) textWrapEl.classList.remove('feed-fade-transition');
        feedRenderTimer = null;
      }, 160);
    };

    const stepFeed = (delta = 1) => {
      if (masterPool.length === 0) return;
      currentIndex = (currentIndex + delta + masterPool.length) % masterPool.length;
      renderDailyItem(masterPool[currentIndex]);
    };

    const jumpToCategory = (category) => {
      if (masterPool.length === 0) return;
      for (let offset = 1; offset <= masterPool.length; offset++) {
        const idx = (currentIndex + offset) % masterPool.length;
        if (masterPool[idx].category === category) {
          currentIndex = idx;
          renderDailyItem(masterPool[currentIndex]);
          return;
        }
      }
    };

    const startDailyTimer = () => setInterval(() => {
      if (document.hidden) return;
      stepFeed(1);
    }, DAILY_CYCLE_MS);

    let dailyTimer = startDailyTimer();
    const resetDailyTimer = () => {
      clearInterval(dailyTimer);
      dailyTimer = startDailyTimer();
    };

    cardEl.addEventListener('mouseenter', () => clearInterval(dailyTimer));
    cardEl.addEventListener('mouseleave', resetDailyTimer);

    attachTouchSwipe(
      cardEl,
      () => { stepFeed(1); resetDailyTimer(); },
      () => { stepFeed(-1); resetDailyTimer(); },
      '.feed-mode-pills'
    );

    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const targetCategory = btn.getAttribute('data-feed-mode');
        if (targetCategory) {
          jumpToCategory(targetCategory);
          resetDailyTimer();
        }
      });
    });

    let didInitialRender = false;
    try {
      const cachedRaw = localStorage.getItem(FEED_CACHE_KEY);
      if (cachedRaw) {
        const cachedObj = JSON.parse(cachedRaw);
        if (cachedObj && Array.isArray(cachedObj.items) && cachedObj.items.length > 0) {
          masterPool = cachedObj.items;
          currentIndex = 0;
          renderDailyItem(masterPool[0], true);
          didInitialRender = true;
          if (Date.now() - cachedObj.timestamp < CACHE_TTL_MS) {
            return;
          }
        }
      }
    } catch (e) {}

    if (!didInitialRender) {
      renderDailyItem(masterPool[0], true);
    }

    const allSources = [...growFeedSources, ...techFeedSources];
    const fetchedLists = await Promise.all(
      allSources.map(async (src) => {
        const fallbackImg = src.category === 'tech' ? 'images/server2.png' : 'images/livinggarden.png';
        try {
          return await fetchViaRss2Json(src, fallbackImg);
        } catch (e1) {
          try {
            return await fetchViaXmlProxy(src, fallbackImg);
          } catch (e2) {
            return [];
          }
        }
      })
    );

    const growLists = fetchedLists.slice(0, growFeedSources.length).flat();
    const techLists = fetchedLists.slice(growFeedSources.length).flat();

    const growWithImg = growLists.filter(item => item.hasRealImg);
    const techWithImg = techLists.filter(item => item.hasRealImg);
    const finalGrow = growWithImg.length > 0 ? growWithImg : growLists;
    const finalTech = techWithImg.length > 0 ? techWithImg : techLists;

    const interleaved = [];
    const maxLen = Math.max(finalGrow.length, finalTech.length);
    for (let i = 0; i < maxLen; i++) {
      if (finalGrow[i]) interleaved.push(finalGrow[i]);
      if (finalTech[i]) interleaved.push(finalTech[i]);
    }

    if (interleaved.length > 0) {
      const activeCategory = masterPool[currentIndex]?.category;
      masterPool = interleaved;
      const matchIdx = activeCategory
        ? masterPool.findIndex(item => item.category === activeCategory)
        : 0;
      currentIndex = matchIdx >= 0 ? matchIdx : 0;
      renderDailyItem(masterPool[currentIndex]);
      try {
        localStorage.setItem(FEED_CACHE_KEY, JSON.stringify({
          timestamp: Date.now(),
          items: interleaved
        }));
      } catch (e) {}
    }
  };

  initUnifiedDailyFeed();

  /* ------------------------------------------------------------------------
     9. GitHub Telemetry & Repository Modal (4 Commits on Card, 10 in Modal)
     ------------------------------------------------------------------------ */
  const GH_REPO_LABEL = SITE_CONFIG.github.repoLabel;
  const GH_REPO_URL = SITE_CONFIG.github.repoUrl;
  const GH_API_BASE = SITE_CONFIG.github.apiBase;
  const GH_COMMIT_LIMIT = SITE_CONFIG.github.commitLimit || 10;
  const GH_CACHE_KEY = SITE_CONFIG.storageKeys.github;
  const GH_CACHE_TTL_MS = SITE_CONFIG.timings.cacheTtlMs;
  const defaultLangSplit = SITE_CONFIG.github.defaultLangSplit;

  const githubCardRepoLink = document.getElementById('github-card-repo-link');
  bindCardKeyboard(document.getElementById('github-card'));
  const githubModal = document.getElementById('github-repo-modal');
  const githubModalRepoName = document.getElementById('github-modal-repo-name');
  const githubModalRepoBadge = document.getElementById('github-modal-repo-badge');
  const githubModalRepoLink = document.getElementById('github-modal-repo-link');
  const githubModalCommitsLink = document.getElementById('github-modal-commits-link');
  const githubModalCount = document.getElementById('github-modal-count');
  const githubModalLangBar = document.getElementById('github-modal-lang-bar');
  const githubModalLangLegend = document.getElementById('github-modal-lang-legend');
  const githubModalCommits = document.getElementById('github-modal-commits');

  if (githubCardRepoLink) githubCardRepoLink.href = GH_REPO_URL;
  if (githubModalRepoName) githubModalRepoName.textContent = GH_REPO_LABEL;
  if (githubModalRepoBadge) githubModalRepoBadge.href = GH_REPO_URL;
  if (githubModalRepoLink) githubModalRepoLink.href = GH_REPO_URL;
  if (githubModalCommitsLink) githubModalCommitsLink.href = `${GH_REPO_URL}/commits/main`;

  document.querySelectorAll('.open-github-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      e.preventDefault();
      openModal(githubModal);
    });
  });
  bindModalCloseEvents(githubModal);

  const buildLangBarSegmentsHtml = (langSplit) => `
    <span class="gh-lang-seg gh-seg-html" style="width: ${langSplit.html}%"></span>
    <span class="gh-lang-seg gh-seg-css" style="width: ${langSplit.css}%"></span>
    <span class="gh-lang-seg gh-seg-js" style="width: ${langSplit.js}%"></span>
  `;

  const buildLangLegendItemsHtml = (langSplit) => `
    <div class="gh-legend-items">
      <span class="gh-legend-item"><i class="gh-legend-dot gh-seg-html"></i>HTML ${langSplit.html}%</span>
      <span class="gh-legend-item"><i class="gh-legend-dot gh-seg-css"></i>CSS ${langSplit.css}%</span>
      <span class="gh-legend-item"><i class="gh-legend-dot gh-seg-js"></i>JS ${langSplit.js}%</span>
    </div>
  `;

  const renderGitHubModal = (commitsList, langSplit = defaultLangSplit) => {
    const visibleCommits = commitsList.slice(0, GH_COMMIT_LIMIT);

    if (githubModalCount) {
      const label = visibleCommits.length === 1 ? '1 COMMIT' : `${visibleCommits.length} COMMITS`;
      githubModalCount.textContent = `LAST ${label}`;
    }

    if (githubModalLangBar) {
      githubModalLangBar.innerHTML = buildLangBarSegmentsHtml(langSplit);
    }

    if (githubModalLangLegend) {
      githubModalLangLegend.innerHTML = `
        ${buildLangLegendItemsHtml(langSplit)}
        <span class="gh-branch-tag">SYNCED LIVE</span>
      `;
    }

    if (!githubModalCommits) return;

    githubModalCommits.innerHTML = visibleCommits.map((c, idx) => {
      const numStr = String(idx + 1).padStart(2, '0');
      const safeUrl = escapeHtml(c.url || GH_REPO_URL);
      const safeDate = escapeHtml(c.dateStr);
      const safeHash = escapeHtml(c.hash);
      const safeMsg = escapeHtml(c.msg);
      const safeAuthor = escapeHtml(c.author || 'PaulBKeys');

      return `
        <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="github-modal-commit-row" title="Open commit #${safeHash} on GitHub">
          <span class="gh-modal-index">${numStr}</span>
          <div class="gh-modal-commit-body">
            <div class="gh-modal-commit-meta">
              <span class="gh-commit-date">${safeDate}</span>
              <span class="gh-commit-hash">#${safeHash}</span>
              <span class="gh-modal-author">@${safeAuthor}</span>
            </div>
            <div class="gh-modal-commit-msg">${safeMsg}</div>
          </div>
          <span class="gh-modal-arrow" aria-hidden="true">&#8599;</span>
        </a>
      `;
    }).join('');
  };

  const renderGitHubTelemetry = (container, commitsList, langSplit = defaultLangSplit) => {
    const commitsHtml = commitsList.slice(0, 4).map(c => {
      const safeDate = escapeHtml(c.dateStr);
      const safeHash = escapeHtml(c.hash);
      const safeMsg = escapeHtml(c.msg);
      return `
        <div class="github-commit-item" title="Click to view last ${GH_COMMIT_LIMIT} updates">
          <span class="gh-commit-date">${safeDate}</span> <span class="gh-commit-hash">#${safeHash}</span>
          <span class="github-commit-msg">${safeMsg}</span>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="gh-commits-list">
        ${commitsHtml}
      </div>
      <div class="gh-telemetry-wrap">
        <div class="gh-lang-bar" title="Repository Code Composition">
          ${buildLangBarSegmentsHtml(langSplit)}
        </div>
        <div class="gh-lang-legend">
          ${buildLangLegendItemsHtml(langSplit)}
          <span class="gh-branch-tag">MAIN &#10003;</span>
        </div>
      </div>
    `;

    
    renderGitHubModal(commitsList, langSplit);

    const shopVersionTag = document.getElementById('shop-version-tag');
    if (shopVersionTag && Array.isArray(commitsList)) {
      const versionCommit = commitsList.find(c => /(?:^|[\s_-])(V\d+(?:\.\d+)?)\b/i.test(c.msg || ''));
      const match = versionCommit && versionCommit.msg.match(/(?:^|[\s_-])(V\d+(?:\.\d+)?)\b/i);
      if (match) {
        shopVersionTag.textContent = `SHOP_${match[1].toUpperCase()}`;
      }
    }
  };

  const fetchGitHub = async () => {
    const container = document.getElementById('github-feed-content');
    if (!container) return;

    let cachedData = null;
    try {
      const cachedRaw = localStorage.getItem(GH_CACHE_KEY);
      if (cachedRaw) {
        cachedData = JSON.parse(cachedRaw);
        if (cachedData && Array.isArray(cachedData.commits) && cachedData.commits.length > 0) {
          renderGitHubTelemetry(container, cachedData.commits, cachedData.langSplit || defaultLangSplit);
          if (Date.now() - cachedData.timestamp < GH_CACHE_TTL_MS) {
            return;
          }
        }
      }
    } catch (e) {}

    let langSplit = (cachedData && cachedData.langSplit) ? { ...cachedData.langSplit } : { ...defaultLangSplit };

    try {
      const [commitsRes, langsRes] = await Promise.all([
        fetchWithTimeout(`${GH_API_BASE}/commits?per_page=${GH_COMMIT_LIMIT}`, {}, 7000),
        fetchWithTimeout(`${GH_API_BASE}/languages`, {}, 7000)
      ]);

      if (langsRes.ok) {
        const langBytes = await langsRes.json();
        const hBytes = langBytes.HTML || 0;
        const cBytes = langBytes.CSS || 0;
        const jBytes = langBytes.JavaScript || 0;
        const total = hBytes + cBytes + jBytes;
        if (total > 0) {
          const htmlPct = Math.max(5, Math.round((hBytes / total) * 100));
          const cssPct = Math.max(5, Math.round((cBytes / total) * 100));
          const jsPct = Math.max(5, 100 - htmlPct - cssPct);
          langSplit = { html: htmlPct, css: cssPct, js: jsPct };
        }
      }

      if (commitsRes.ok) {
        const commits = await commitsRes.json();
        if (Array.isArray(commits) && commits.length > 0) {
          const formattedCommits = commits.slice(0, GH_COMMIT_LIMIT).map(c => {
            const hash = c.sha.substring(0, 7);
            const d = new Date(c.commit.author.date);
            const dateStr = `[${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}]`;
            const msg = c.commit.message.split('\n')[0];
            const author = (c.author && c.author.login) || (c.commit && c.commit.author && c.commit.author.name) || 'PaulBKeys';
            const url = c.html_url || GH_REPO_URL;
            return { hash, dateStr, msg, author, url };
          });

          try {
            localStorage.setItem(GH_CACHE_KEY, JSON.stringify({
              timestamp: Date.now(),
              commits: formattedCommits,
              langSplit
            }));
          } catch (e) {}

          renderGitHubTelemetry(container, formattedCommits, langSplit);
          return;
        }
      }
    } catch (err) {}

    if (cachedData && Array.isArray(cachedData.commits) && cachedData.commits.length > 0) {
      renderGitHubTelemetry(container, cachedData.commits, langSplit);
      return;
    }

    renderGitHubTelemetry(container, SITE_CONFIG.github.fallbackCommits, langSplit);
  };

  fetchGitHub();

  /* ------------------------------------------------------------------------
     10. Docked YouTube Audio Deck (Lazy-Loaded on Interaction)
     ------------------------------------------------------------------------ */
  const audioDeckCard = document.getElementById('audio-deck-card');
  const ytTrackThumb = document.getElementById('yt-track-thumb');
  const ytTrackTitle = document.getElementById('yt-track-title');
  const ytTrackArtist = document.getElementById('yt-track-artist');
  const ytPrevBtn = document.getElementById('yt-prev-btn');
  const ytPlayBtn = document.getElementById('yt-play-btn');
  const ytNextBtn = document.getElementById('yt-next-btn');
  const ytShuffleBtn = document.getElementById('yt-shuffle-btn');
  const ytMuteBtn = document.getElementById('yt-mute-btn');
  const ytPlaylistLink = document.getElementById('yt-playlist-link');
  const ytTimeElapsed = document.getElementById('yt-time-elapsed');
  const ytTimeDuration = document.getElementById('yt-time-duration');
  const ytProgressTrack = document.getElementById('yt-progress-track');
  const ytProgressFill = document.getElementById('yt-progress-fill');
  const ytHostEl = document.getElementById('yt-audio-host');

  if (ytPlaylistLink) ytPlaylistLink.href = SITE_CONFIG.audio.playlistUrl;
  if (ytTrackTitle) ytTrackTitle.textContent = 'T&T Workshop Mix';
  if (ytTrackArtist) ytTrackArtist.textContent = 'Ready to play';

  const YT_SVG_PLAY = `<svg class="yt-ctrl-svg yt-play-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>`;
  const YT_SVG_PAUSE = `<svg class="yt-ctrl-svg yt-play-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>`;
  const YT_SVG_VOL = `<svg class="yt-ctrl-svg yt-vol-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;
  const YT_SVG_MUTE = `<svg class="yt-ctrl-svg yt-vol-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`;

  const YT_MAX_CONSECUTIVE_ERRORS = 4;
  const ytArtistCache = new Map();
  let ytPlayer = null;
  let ytReady = false;
  let ytApiRequested = false;
  let ytPendingAction = null;
  let ytProgressTimer = null;
  let ytConsecutiveErrors = 0;
  let ytMetaRetryTimers = [];

  const formatAudioTime = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const total = Math.floor(sec);
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const cleanYouTubeArtist = (author = '') => {
    const cleaned = String(author)
      .replace(/\s*-\s*Topic$/i, '')
      .replace(/\s*Official\s*Artist\s*Channel$/i, '')
      .replace(/\s*VEVO$/i, '')
      .trim();
    return cleaned || 'Tomatoes & Transistors Mix';
  };

  const fetchTrackArtistFallback = async (videoId) => {
    if (!videoId || !ytTrackArtist) return;

    if (ytArtistCache.has(videoId)) {
      const cached = ytArtistCache.get(videoId);
      if (cached) ytTrackArtist.textContent = cached;
      return;
    }

    ytArtistCache.set(videoId, null);
    try {
      const url = `https://noembed.com/embed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}`;
      const res = await fetchWithTimeout(url, {}, 4000);
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.author_name) {
        const cleaned = cleanYouTubeArtist(data.author_name);
        ytArtistCache.set(videoId, cleaned);
        const activeId = ytPlayer && typeof ytPlayer.getVideoData === 'function'
          ? ytPlayer.getVideoData()?.video_id
          : null;
        if (!activeId || activeId === videoId) {
          ytTrackArtist.textContent = cleaned;
        }
      }
    } catch (e) {}
  };

  const stopAudioProgressTimer = () => {
    if (ytProgressTimer) {
      clearInterval(ytProgressTimer);
      ytProgressTimer = null;
    }
  };

  const clearAudioMetaRetries = () => {
    ytMetaRetryTimers.forEach(t => clearTimeout(t));
    ytMetaRetryTimers = [];
  };

  const syncAudioProgress = () => {
    if (!ytPlayer || !ytReady) return;
    const rawCurrent = typeof ytPlayer.getCurrentTime === 'function' ? ytPlayer.getCurrentTime() : 0;
    const rawDuration = typeof ytPlayer.getDuration === 'function' ? ytPlayer.getDuration() : 0;
    const current = Number.isFinite(rawCurrent) && rawCurrent > 0 ? rawCurrent : 0;
    const duration = Number.isFinite(rawDuration) && rawDuration > 0 ? rawDuration : 0;
    const pct = duration > 0 ? Math.min(100, Math.max(0, (current / duration) * 100)) : 0;

    if (ytTimeElapsed) ytTimeElapsed.textContent = formatAudioTime(current);
    if (ytTimeDuration) ytTimeDuration.textContent = formatAudioTime(duration);
    if (ytProgressFill) ytProgressFill.style.width = `${pct.toFixed(1)}%`;
    if (ytProgressTrack) ytProgressTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
  };

  const startAudioProgressTimer = () => {
    stopAudioProgressTimer();
    syncAudioProgress();
    ytProgressTimer = setInterval(syncAudioProgress, 500);
  };

  const syncAudioUI = (state) => {
    const isPlaying = state === 1;

    if (audioDeckCard) audioDeckCard.classList.toggle('audio-playing', isPlaying);
    if (ytPlayBtn) {
      ytPlayBtn.innerHTML = isPlaying ? YT_SVG_PAUSE : YT_SVG_PLAY;
    }

    if (isPlaying) {
      ytConsecutiveErrors = 0;
      startAudioProgressTimer();
    } else {
      stopAudioProgressTimer();
      syncAudioProgress();
    }

    let hasTitle = false;
    let hasArtist = false;
    if (ytPlayer && typeof ytPlayer.getVideoData === 'function') {
      const vData = ytPlayer.getVideoData();
      if (vData) {
        if (ytTrackTitle && vData.title) {
          ytTrackTitle.textContent = vData.title;
          hasTitle = true;
        }
        if (ytTrackArtist) {
          if (vData.author) {
            const cleaned = cleanYouTubeArtist(vData.author);
            ytTrackArtist.textContent = cleaned;
            if (vData.video_id) ytArtistCache.set(vData.video_id, cleaned);
            hasArtist = true;
          } else if (vData.video_id) {
            const cachedArtist = ytArtistCache.get(vData.video_id);
            if (cachedArtist) {
              ytTrackArtist.textContent = cachedArtist;
              hasArtist = true;
            } else {
              fetchTrackArtistFallback(vData.video_id);
            }
          }
        }
        if (ytTrackThumb && vData.video_id) {
          const thumbUrl = `https://i.ytimg.com/vi/${vData.video_id}/hqdefault.jpg`;
          if (ytTrackThumb.getAttribute('src') !== thumbUrl) {
            ytTrackThumb.onerror = () => {
              ytTrackThumb.onerror = null;
              ytTrackThumb.src = 'images/HeroBan.png';
            };
            ytTrackThumb.src = thumbUrl;
            ytTrackThumb.alt = vData.title ? `${vData.title} cover art` : 'Track cover';
          }
        }
      }
    }

    return hasTitle && hasArtist;
  };

  const scheduleAudioMetaSync = () => {
    clearAudioMetaRetries();
    [350, 900, 1800, 3200].forEach(delay => {
      const timer = setTimeout(() => {
        if (!ytPlayer || !ytReady) return;
        const currentState = typeof ytPlayer.getPlayerState === 'function' ? ytPlayer.getPlayerState() : -1;
        const complete = syncAudioUI(currentState);
        if (complete) clearAudioMetaRetries();
      }, delay);
      ytMetaRetryTimers.push(timer);
    });
  };

  const playRandomFromPlaylist = () => {
    if (!ytPlayer || !ytReady) return;
    const list = typeof ytPlayer.getPlaylist === 'function' ? ytPlayer.getPlaylist() : null;
    if (Array.isArray(list) && list.length > 1) {
      const current = typeof ytPlayer.getPlaylistIndex === 'function' ? ytPlayer.getPlaylistIndex() : -1;
      let randIdx = Math.floor(Math.random() * list.length);
      if (randIdx === current) {
        randIdx = (randIdx + 1) % list.length;
      }
      if (typeof ytPlayer.playVideoAt === 'function') {
        ytPlayer.playVideoAt(randIdx);
        return;
      }
    }
    ytPlayer.playVideo();
  };

  const createYtPlayer = () => {
    if (!ytHostEl || !window.YT || !window.YT.Player || ytPlayer) return;
    ytPlayer = new window.YT.Player('yt-audio-host', {
      height: '1',
      width: '1',
      playerVars: {
        listType: 'playlist',
        list: SITE_CONFIG.audio.playlistId,
        autoplay: 0,
        controls: 0,
        modestbranding: 1,
        rel: 0,
        origin: window.location.origin
      },
      events: {
        onReady: () => {
          ytReady = true;
          if (typeof ytPlayer.setShuffle === 'function') {
            ytPlayer.setShuffle(true);
          }

          if (ytPendingAction) {
            const { action, payload } = ytPendingAction;
            ytPendingAction = null;
            if (action === 'toggle' || action === 'shuffle') {
              const list = typeof ytPlayer.getPlaylist === 'function' ? ytPlayer.getPlaylist() : null;
              if (Array.isArray(list) && list.length > 1 && typeof ytPlayer.loadPlaylist === 'function') {
                const startIdx = Math.floor(Math.random() * list.length);
                ytPlayer.loadPlaylist({
                  listType: 'playlist',
                  list: SITE_CONFIG.audio.playlistId,
                  index: startIdx
                });
              } else {
                ytPlayer.playVideo();
              }
            } else {
              runYtAction(action, payload);
            }
          }

          syncAudioUI(-1);
          scheduleAudioMetaSync();
        },
        onStateChange: (e) => {
          const complete = syncAudioUI(e.data);
          if (!complete) scheduleAudioMetaSync();
        },
        onError: () => {
          ytConsecutiveErrors++;
          if (ytConsecutiveErrors <= YT_MAX_CONSECUTIVE_ERRORS && ytPlayer && typeof ytPlayer.nextVideo === 'function') {
            ytPlayer.nextVideo();
          } else {
            if (ytTrackTitle) ytTrackTitle.textContent = 'T&T Workshop Mix';
            if (ytTrackArtist) ytTrackArtist.textContent = 'Open playlist via YT \u2197';
            syncAudioUI(-1);
          }
        }
      }
    });
  };

  const initYouTubeAudio = () => {
    if (!ytHostEl) return;
    if (window.YT && window.YT.Player) {
      createYtPlayer();
      return;
    }
    if (ytApiRequested) return;
    ytApiRequested = true;

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      createYtPlayer();
    };

    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    tag.onerror = () => {
      ytApiRequested = false;
      ytPendingAction = null;
      if (ytTrackTitle) ytTrackTitle.textContent = 'T&T Workshop Mix';
      if (ytTrackArtist) ytTrackArtist.textContent = 'Offline — open YT \u2197';
    };
    document.head.appendChild(tag);
  };

  const runYtAction = (action, payload = null) => {
    ytConsecutiveErrors = 0;
    if (!ytPlayer || !ytReady) {
      ytPendingAction = { action, payload };
      if (ytTrackTitle && action !== 'mute') ytTrackTitle.textContent = 'Loading Deck...';
      if (ytTrackArtist && action !== 'mute') ytTrackArtist.textContent = 'Connecting...';
      initYouTubeAudio();
      return;
    }
    if (action === 'toggle') {
      const state = typeof ytPlayer.getPlayerState === 'function' ? ytPlayer.getPlayerState() : -1;
      if (state === 1) ytPlayer.pauseVideo();
      else ytPlayer.playVideo();
    } else if (action === 'next') {
      ytPlayer.nextVideo();
    } else if (action === 'prev') {
      ytPlayer.previousVideo();
    } else if (action === 'shuffle') {
      playRandomFromPlaylist();
    } else if (action === 'playAt' && typeof payload === 'number') {
      if (typeof ytPlayer.playVideoAt === 'function') {
        ytPlayer.playVideoAt(payload);
      }
    } else if (action === 'mute') {
      if (ytPlayer.isMuted()) {
        ytPlayer.unMute();
        if (ytMuteBtn) {
          ytMuteBtn.innerHTML = YT_SVG_VOL;
          ytMuteBtn.classList.remove('is-muted');
        }
      } else {
        ytPlayer.mute();
        if (ytMuteBtn) {
          ytMuteBtn.innerHTML = YT_SVG_MUTE;
          ytMuteBtn.classList.add('is-muted');
        }
      }
    }
  };

  if (ytPlayBtn) ytPlayBtn.addEventListener('click', () => runYtAction('toggle'));
  if (ytNextBtn) ytNextBtn.addEventListener('click', () => runYtAction('next'));
  if (ytPrevBtn) ytPrevBtn.addEventListener('click', () => runYtAction('prev'));
  if (ytShuffleBtn) ytShuffleBtn.addEventListener('click', () => runYtAction('shuffle'));
  if (ytMuteBtn) ytMuteBtn.addEventListener('click', () => runYtAction('mute'));

  if (ytProgressTrack) {
    ytProgressTrack.style.cursor = 'pointer';
    ytProgressTrack.addEventListener('click', (e) => {
      if (!ytPlayer || !ytReady || typeof ytPlayer.getDuration !== 'function') return;
      const duration = ytPlayer.getDuration();
      if (!Number.isFinite(duration) || duration <= 0) return;
      const rect = ytProgressTrack.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      ytPlayer.seekTo(duration * ratio, true);
      syncAudioProgress();
    });
  }

  /* ------------------------------------------------------------------------
     11. Net / IP Telemetry (WAN Lookup + Edge Ping + Protocol + Hardware)
     ------------------------------------------------------------------------ */
  const netStatusBadge = document.getElementById('net-status-badge');
  const netIpValue = document.getElementById('net-ip-value');
  const netLookupBtn = document.getElementById('net-lookup-btn');
  const netSpeedBtn = document.getElementById('net-speed-btn');
  const netCopyBtn = document.getElementById('net-copy-btn');
  const netIspVal = document.getElementById('net-isp-val');
  const netLocVal = document.getElementById('net-loc-val');
  const netLinkLabel = document.getElementById('net-link-label');
  const netLinkVal = document.getElementById('net-link-val');
  const netPingVal = document.getElementById('net-ping-val');
  const netProtoVal = document.getElementById('net-proto-val');
  const netEnvVal = document.getElementById('net-env-val');
  const netClientVal = document.getElementById('net-client-val');
  const netHwVal = document.getElementById('net-hw-val');
  const netSignalLabel = document.getElementById('net-signal-label');
  const netSignalTrack = document.getElementById('net-signal-track');
  const netSignalFill = document.getElementById('net-signal-fill');

  let netRevealed = false;
  let netLastIp = '';
  let netCopyTimer = null;
  let netSpeedMeasured = false;
  let netSpeedRunning = false;

  const setUplinkMeter = (percent, labelText, stateClass = '') => {
    const clamped = Math.max(0, Math.min(100, Math.round(percent)));
    if (netSignalLabel) {
      netSignalLabel.textContent = labelText;
      netSignalLabel.classList.remove('is-good', 'is-mid', 'is-low', 'is-testing');
      if (stateClass) netSignalLabel.classList.add(stateClass);
    }
    if (netSignalFill) {
      netSignalFill.style.width = `${clamped}%`;
      netSignalFill.classList.remove('is-good', 'is-mid', 'is-low', 'is-testing');
      if (stateClass) netSignalFill.classList.add(stateClass);
    }
    if (netSignalTrack) {
      netSignalTrack.setAttribute('aria-valuenow', String(clamped));
    }
  };

  const detectProtocolTls = () => {
    if (!netProtoVal) return;
    let proto = '';
    try {
      const navEntry = performance.getEntriesByType('navigation')[0];
      const hop = (navEntry && navEntry.nextHopProtocol) ? navEntry.nextHopProtocol.toLowerCase() : '';
      if (hop.startsWith('h3')) proto = 'HTTP/3';
      else if (hop === 'h2') proto = 'HTTP/2';
      else if (hop.startsWith('http/1')) proto = 'HTTP/1.1';
    } catch (e) {}

    const isHttps = window.location.protocol === 'https:';
    const tlsLabel = isHttps ? 'TLS' : 'LOCAL';
    netProtoVal.textContent = proto ? `${proto} • ${tlsLabel}` : (isHttps ? 'HTTPS • TLS' : 'HTTP • LOCAL');
  };

  const detectClientHardware = () => {
    if (netClientVal) {
      const ua = navigator.userAgent || '';
      let browser = 'Browser';
      if (/Edg\//i.test(ua)) browser = 'Edge';
      else if (/OPR\//i.test(ua)) browser = 'Opera';
      else if (/Firefox\//i.test(ua)) browser = 'Firefox';
      else if (/Chrome\//i.test(ua)) browser = 'Chrome';
      else if (/Safari\//i.test(ua)) browser = 'Safari';

      let os = (navigator.userAgentData && navigator.userAgentData.platform) || '';
      if (!os) {
        if (/Windows/i.test(ua)) os = 'Windows';
        else if (/Android/i.test(ua)) os = 'Android';
        else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
        else if (/Mac OS X/i.test(ua)) os = 'macOS';
        else if (/Linux/i.test(ua)) os = 'Linux';
        else os = 'OS';
      }
      netClientVal.textContent = `${browser} • ${os}`;
    }

    if (netHwVal) {
      const cores = navigator.hardwareConcurrency;
      const ram = navigator.deviceMemory;
      if (cores && ram) {
        netHwVal.textContent = `${cores}T • ${ram}GB+ RAM`;
        netHwVal.title = `${cores} logical threads • ${ram}GB+ reported memory`;
      } else if (cores) {
        netHwVal.textContent = `${cores} Threads`;
        netHwVal.removeAttribute('title');
      } else if (ram) {
        netHwVal.textContent = `${ram}GB+ RAM`;
        netHwVal.removeAttribute('title');
      } else {
        netHwVal.textContent = 'Standard';
        netHwVal.removeAttribute('title');
      }
    }
  };

  const probeEdgePing = async () => {
    if (!netPingVal) return null;
    if (!navigator.onLine) {
      netPingVal.textContent = 'OFFLINE';
      return null;
    }
    const baseUrl = SITE_CONFIG.network.speedEndpoint;
    const makeNonce = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    try {
      // Warm up DNS/TLS connection before timing actual edge RTT
      await fetchWithTimeout(`${baseUrl}?bytes=0&nc=${makeNonce()}`, { cache: 'no-store' }, 4500);
      const t0 = performance.now();
      await fetchWithTimeout(`${baseUrl}?bytes=0&nc=${makeNonce()}`, { cache: 'no-store' }, 4500);
      const ms = Math.max(1, Math.round(performance.now() - t0));
      netPingVal.textContent = `${ms} ms • CF EDGE`;
      return ms;
    } catch (e) {
      netPingVal.textContent = 'TIMEOUT';
      return null;
    }
  };

  const updateLocalNetTelemetry = () => {
    if (netLinkVal && (!netSpeedMeasured || !navigator.onLine)) {
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (!navigator.onLine) {
        netSpeedMeasured = false;
        if (netLinkLabel) netLinkLabel.textContent = 'EST. LINK / RTT';
        netLinkVal.textContent = 'OFFLINE';
        netLinkVal.removeAttribute('title');
        setUplinkMeter(0, 'OFFLINE', 'is-low');
      } else if (conn) {
        const parts = [];
        if (typeof conn.downlink === 'number' && conn.downlink > 0) {
          parts.push(conn.downlink >= 10 ? '10+ Mbps' : `${conn.downlink} Mbps`);
        } else if (conn.effectiveType) {
          parts.push(conn.effectiveType === '4g' ? 'Broadband' : conn.effectiveType.toUpperCase());
        }
        if (typeof conn.rtt === 'number' && conn.rtt > 0) {
          parts.push(`${conn.rtt}ms`);
        }
        if (netLinkLabel) netLinkLabel.textContent = 'EST. LINK / RTT';
        netLinkVal.textContent = parts.length ? parts.join(' • ') : 'ONLINE';
        netLinkVal.title = 'Browser Network API caps downlink estimates at 10 Mbps. Click TEST for measured speed.';
      } else {
        if (netLinkLabel) netLinkLabel.textContent = 'EST. LINK / RTT';
        netLinkVal.textContent = 'ONLINE';
        netLinkVal.removeAttribute('title');
      }
    }

    if (netEnvVal) {
      let tzShort = '';
      try {
        const tzParts = new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' }).formatToParts(new Date());
        tzShort = tzParts.find(p => p.type === 'timeZoneName')?.value || '';
      } catch (e) {}
      const vp = `${window.innerWidth}×${window.innerHeight}`;
      netEnvVal.textContent = tzShort ? `${vp} • ${tzShort}` : vp;
    }

    detectProtocolTls();
  };

  updateLocalNetTelemetry();
  detectClientHardware();
  probeEdgePing();
  window.addEventListener('resize', updateLocalNetTelemetry, { passive: true });
  window.addEventListener('online', () => {
    updateLocalNetTelemetry();
    probeEdgePing();
  });
  window.addEventListener('offline', updateLocalNetTelemetry);

  const maskNetTelemetry = () => {
    netRevealed = false;
    netLastIp = '';
    if (netIpValue) netIpValue.textContent = '•••.•••.•••.•••';
    if (netIspVal) netIspVal.textContent = 'On-demand';
    if (netLocVal) netLocVal.textContent = 'Masked';
    if (netStatusBadge) {
      netStatusBadge.textContent = 'MASKED';
      netStatusBadge.classList.remove('is-live');
    }
    if (netLookupBtn) netLookupBtn.textContent = 'LOOKUP';
    if (netCopyBtn) netCopyBtn.disabled = true;
  };

  const runIpLookup = async () => {
    if (netRevealed) {
      maskNetTelemetry();
      return;
    }

    if (netLookupBtn) {
      netLookupBtn.disabled = true;
      netLookupBtn.textContent = 'WAIT...';
    }
    if (netStatusBadge) netStatusBadge.textContent = 'SYNCING';

    let ipData = null;
    const timeoutMs = SITE_CONFIG.network.lookupTimeoutMs;

    try {
      const res = await fetchWithTimeout('https://ipwho.is/', {}, timeoutMs);
      if (res.ok) {
        const json = await res.json();
        if (json && json.success !== false && json.ip) {
          ipData = {
            ip: json.ip,
            isp: (json.connection && (json.connection.isp || json.connection.org)) || 'Unknown ISP',
            asn: json.connection && json.connection.asn ? `AS${json.connection.asn}` : '',
            loc: [json.city, json.region_code || json.region, json.country_code].filter(Boolean).join(', ')
          };
        }
      }
    } catch (e) {}

    if (!ipData) {
      try {
        const res2 = await fetchWithTimeout('https://ipapi.co/json/', {}, timeoutMs);
        if (res2.ok) {
          const json2 = await res2.json();
          if (json2 && json2.ip) {
            ipData = {
              ip: json2.ip,
              isp: json2.org || 'Unknown ISP',
              asn: json2.asn || '',
              loc: [json2.city, json2.region_code || json2.region, json2.country_code].filter(Boolean).join(', ')
            };
          }
        }
      } catch (e2) {}
    }

    if (netLookupBtn) netLookupBtn.disabled = false;

    if (ipData) {
      netRevealed = true;
      netLastIp = ipData.ip;
      if (netIpValue) netIpValue.textContent = ipData.ip;
      if (netIspVal) netIspVal.textContent = ipData.asn ? `${ipData.isp} (${ipData.asn})` : ipData.isp;
      if (netLocVal) netLocVal.textContent = ipData.loc || 'Unavailable';
      if (netStatusBadge) {
        netStatusBadge.textContent = 'LIVE';
        netStatusBadge.classList.add('is-live');
      }
      if (netLookupBtn) netLookupBtn.textContent = 'MASK';
      if (netCopyBtn) netCopyBtn.disabled = false;
    } else {
      if (netStatusBadge) netStatusBadge.textContent = 'OFFLINE';
      if (netLookupBtn) netLookupBtn.textContent = 'RETRY';
    }
  };

  const runSpeedTest = async () => {
    if (netSpeedRunning || !netLinkVal) return;
    if (!navigator.onLine) {
      netLinkVal.textContent = 'OFFLINE';
      setUplinkMeter(0, 'OFFLINE', 'is-low');
      return;
    }

    netSpeedRunning = true;
    if (netSpeedBtn) {
      netSpeedBtn.disabled = true;
      netSpeedBtn.classList.add('is-testing');
      netSpeedBtn.textContent = 'RUN...';
    }
    if (netLinkLabel) netLinkLabel.textContent = 'SPEED TEST';
    netLinkVal.textContent = 'Pinging edge...';
    if (netPingVal) netPingVal.textContent = 'Pinging...';
    setUplinkMeter(28, 'PINGING EDGE...', 'is-testing');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), SITE_CONFIG.network.speedTimeoutMs);
    const baseUrl = SITE_CONFIG.network.speedEndpoint;
    const makeNonce = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    try {
      await fetch(`${baseUrl}?bytes=0&nc=${makeNonce()}`, {
        cache: 'no-store',
        signal: controller.signal
      });

      const pings = [];
      for (let i = 0; i < 2; i++) {
        const t0 = performance.now();
        await fetch(`${baseUrl}?bytes=0&nc=${makeNonce()}`, {
          cache: 'no-store',
          signal: controller.signal
        });
        pings.push(performance.now() - t0);
      }
      const pingMs = Math.max(1, Math.round(Math.min(...pings)));
      if (netPingVal) netPingVal.textContent = `${pingMs} ms • CF EDGE`;

      netLinkVal.textContent = `Testing DL • ${pingMs}ms`;
      setUplinkMeter(62, `MEASURING DL • ${pingMs}ms`, 'is-testing');

      const probeStart = performance.now();
      const probeRes = await fetch(`${baseUrl}?bytes=1000000&nc=${makeNonce()}`, {
        cache: 'no-store',
        signal: controller.signal
      });
      if (!probeRes.ok) throw new Error('Speed probe failed');
      const probeBuf = await probeRes.arrayBuffer();
      const probeSec = Math.max((performance.now() - probeStart) / 1000, 0.001);
      const probeMbps = ((probeBuf.byteLength * 8) / probeSec) / 1_000_000;

      const streams = probeMbps >= 80 ? 4 : 2;
      const chunkBytes = probeMbps >= 80 ? 5_000_000 : 2_000_000;

      const dlStart = performance.now();
      const buffers = await Promise.all(
        Array.from({ length: streams }, () =>
          fetch(`${baseUrl}?bytes=${chunkBytes}&nc=${makeNonce()}`, {
            cache: 'no-store',
            signal: controller.signal
          }).then(res => {
            if (!res.ok) throw new Error('Speed stream failed');
            return res.arrayBuffer();
          })
        )
      );
      const dlSec = Math.max((performance.now() - dlStart) / 1000, 0.001);
      const totalBytes = buffers.reduce((sum, buf) => sum + buf.byteLength, 0);
      const measuredMbps = ((totalBytes * 8) / dlSec) / 1_000_000;

      const formattedMbps = measuredMbps >= 100
        ? Math.round(measuredMbps)
        : measuredMbps >= 10
          ? measuredMbps.toFixed(1)
          : measuredMbps.toFixed(2);

      netSpeedMeasured = true;
      if (netLinkLabel) netLinkLabel.textContent = 'LIVE DL / RTT';
      netLinkVal.textContent = `${formattedMbps} Mbps • ${pingMs}ms`;
      netLinkVal.title = `Measured via Cloudflare edge (${(totalBytes / 1_000_000).toFixed(0)} MB across ${streams} parallel streams)`;
      if (netSpeedBtn) netSpeedBtn.textContent = 'RETEST';

      const meterPct = Math.min(100, Math.max(12, Math.round((Math.log10(measuredMbps + 1) / Math.log10(500)) * 100)));
      const tierClass = measuredMbps >= 75 ? 'is-good' : measuredMbps >= 20 ? 'is-mid' : 'is-low';
      const tierTag = measuredMbps >= 75 ? 'OPTIMAL' : measuredMbps >= 20 ? 'STABLE' : 'CONSTRAINED';
      setUplinkMeter(meterPct, `${formattedMbps} Mbps // ${tierTag}`, tierClass);
    } catch (err) {
      if (netLinkLabel) netLinkLabel.textContent = 'EST. LINK / RTT';
      netLinkVal.textContent = 'TEST FAILED';
      if (netSpeedBtn) netSpeedBtn.textContent = 'RETRY';
      setUplinkMeter(0, 'TEST FAILED // RETRY', 'is-low');
      setTimeout(() => {
        if (!netSpeedMeasured && !netSpeedRunning) {
          updateLocalNetTelemetry();
          if (netSpeedBtn) netSpeedBtn.textContent = 'TEST';
          setUplinkMeter(0, 'STANDBY // CLICK TEST', '');
        }
      }, 2200);
    } finally {
      clearTimeout(timeoutId);
      netSpeedRunning = false;
      if (netSpeedBtn) {
        netSpeedBtn.disabled = false;
        netSpeedBtn.classList.remove('is-testing');
      }
    }
  };

  if (netLookupBtn) netLookupBtn.addEventListener('click', runIpLookup);
  if (netSpeedBtn) netSpeedBtn.addEventListener('click', runSpeedTest);

  if (netCopyBtn) {
    netCopyBtn.addEventListener('click', async () => {
      if (!netLastIp) return;
      try {
        await copyTextToClipboard(netLastIp);
        netCopyBtn.textContent = 'COPIED \u2713';
        netCopyBtn.classList.add('is-copied');
      } catch (e) {
        netCopyBtn.textContent = 'FAILED';
      }
      if (netCopyTimer) clearTimeout(netCopyTimer);
      netCopyTimer = setTimeout(() => {
        netCopyBtn.textContent = 'COPY';
        netCopyBtn.classList.remove('is-copied');
      }, 2000);
    });
  }

  /* ------------------------------------------------------------------------
     12. Theme Switcher (Single-Key Sun / Moon Toggle + Mobile Theme-Color)
     ------------------------------------------------------------------------ */
  const THEME_STORAGE_KEY = SITE_CONFIG.storageKeys.theme;
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (themeId) => {
    const isLight = themeId === 'light';
    if (isLight) {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', isLight ? '#e5dfd2' : '#0a0f0e');
    }

    if (themeToggleBtn) {
      const nextLabel = isLight ? 'Switch to Dark mode' : 'Switch to Light mode';
      themeToggleBtn.setAttribute('aria-checked', String(isLight));
      themeToggleBtn.setAttribute('aria-label', nextLabel);
      themeToggleBtn.title = nextLabel;
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, isLight ? 'light' : 'dark');
    } catch (e) {}
  };

  let savedTheme = 'dark';
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') savedTheme = stored;
  } catch (e) {}
  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isCurrentlyLight = document.documentElement.getAttribute('data-theme') === 'light';
      applyTheme(isCurrentlyLight ? 'dark' : 'light');
    });
  }

  /* ------------------------------------------------------------------------
     13. Mobile Back-to-Top Button
     ------------------------------------------------------------------------ */
  if (backToTopBtn) {
    window.addEventListener('scroll', syncBackToTop, { passive: true });
    backToTopBtn.addEventListener('click', () => {
      setNavHidden(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    syncBackToTop();
  }

  /* ------------------------------------------------------------------------
     14. PATCH // GROW BENCH (LOCAL HORTICULTURE ENGINE + EDGE AI + LOG)
     ------------------------------------------------------------------------ */
  const growAgentForm = document.getElementById('grow-agent-form');
  const growAgentInput = document.getElementById('grow-agent-input');
  const growAgentSend = document.getElementById('grow-agent-send');
  const growAgentScreen = document.getElementById('grow-agent-screen');
  const gbPromptEcho = document.getElementById('gb-prompt-echo');
  const gbResponseBody = document.getElementById('gb-response-body');
  const gbPrevBtn = document.getElementById('gb-prev-btn');
  const gbNextBtn = document.getElementById('gb-next-btn');
  const gbClearBtn = document.getElementById('gb-clear-btn');

  const growLogModal = document.getElementById('grow-log-modal');
  const gbModalLogList = document.getElementById('gb-modal-log-list');
  const gbLogCount = document.getElementById('gb-log-count');
  const gbLogCopyBtn = document.getElementById('gb-log-copy-btn');
  const gbLogExportBtn = document.getElementById('gb-log-export-btn');

  if (growAgentForm && growAgentInput && gbPromptEcho && gbResponseBody) {
    const patchOpeners = SITE_CONFIG.patch.openers;
    const patchReplies = SITE_CONFIG.patch.replies;
    const patchEndpoint = SITE_CONFIG.patch.endpoint;
    const patchTimeoutMs = SITE_CONFIG.patch.timeoutMs || 15000;

    let lastOpenerIdx = -1;
    let lastReplyIdx = -1;
    let logCopyResetTimer = null;
    let patchBusy = false;

    const pickRandomOpener = () => {
      let idx;
      do {
        idx = Math.floor(Math.random() * patchOpeners.length);
      } while (idx === lastOpenerIdx && patchOpeners.length > 1);
      lastOpenerIdx = idx;
      return {
        isOpener: true,
        prompt: patchOpeners[idx].prompt,
        html: patchOpeners[idx].html,
        time: null
      };
    };

    const pickFallbackQuip = () => {
      let idx;
      do {
        idx = Math.floor(Math.random() * patchReplies.length);
      } while (idx === lastReplyIdx && patchReplies.length > 1);
      lastReplyIdx = idx;
      return patchReplies[idx];
    };

   const formatEdgeProseToHtml = (rawText = '') => {
      const cleaned = String(rawText || '')
        .trim()
        .replace(/\s+\.(com|org|net|dev|io)\b/gi, '.$1');
      if (!cleaned) return '<p>No response returned from PATCH Edge.</p>';

      return cleaned
        .split(/\n{2,}/)
        .map(block => {
          const safe = escapeHtml(block.trim())
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.+?)\*/g, '<em>$1</em>')
            .replace(/\s*\n\s*/g, ' ');
          return `<p>${safe}</p>`;
        })
        .join('');
    };

    const calculateVpdReply = (rawInput) => {
      const text = rawInput.toLowerCase();
      const rhMatch =
        text.match(/(\d+(?:\.\d+)?)\s*(?:%|percent\b|\brh\b)/i) ||
        text.match(/(?:\brh\b|humidity)\s*[:=]?\s*(\d+(?:\.\d+)?)/i);
      const tempMatch =
        text.match(/(-?\d+(?:\.\d+)?)\s*(?:°|deg(?:rees?)?)?\s*([fc])\b/i) ||
        text.match(/(?:temp(?:erature)?)\s*[:=]?\s*(-?\d+(?:\.\d+)?)\s*(?:°?\s*([fc]))?/i);

      if (!rhMatch || !tempMatch) return null;

      const rh = parseFloat(rhMatch[1]);
      const rawTemp = parseFloat(tempMatch[1]);
      let unit = (tempMatch[2] || '').toUpperCase();
      if (!unit) unit = rawTemp <= 42 ? 'C' : 'F';

      if (!Number.isFinite(rh) || !Number.isFinite(rawTemp) || rh < 5 || rh > 100) {
        return '<strong>VPD INPUT CHECK:</strong> Humidity needs to sit between 5% and 100% RH. Example: <em>78F 60% RH</em> or <em>25C 55% RH</em>.';
      }

      const tempC = unit === 'F' ? ((rawTemp - 32) * 5) / 9 : rawTemp;
      if (tempC < 5 || tempC > 48) {
        return '<strong>VPD INPUT CHECK:</strong> Temp looks outside normal tent range (41-118&deg;F / 5-48&deg;C). Double-check the unit (F or C).';
      }

      const svp = (c) => 0.61078 * Math.exp((17.27 * c) / (c + 237.3));
      const svpAir = svp(tempC);
      const actualVp = svpAir * (rh / 100);
      const airVpd = Math.max(0, svpAir - actualVp);
      const leafTempC = tempC - 1.111; // ~2F leaf surface offset under LEDs
      const leafVpd = Math.max(0, svp(leafTempC) - actualVp);

      let zone = '';
      if (leafVpd < 0.4) {
        zone = 'Too humid (low transpiration, higher mold risk). Drop RH or warm the tent.';
      } else if (leafVpd < 0.8) {
        zone = 'Propagation / seedling zone (0.4-0.8 kPa). Gentle on fresh roots and clones.';
      } else if (leafVpd <= 1.2) {
        zone = 'Veg sweet spot (0.8-1.2 kPa). Steady transpiration and nutrient pull.';
      } else if (leafVpd <= 1.55) {
        zone = 'Flower / fruiting zone (1.2-1.55 kPa). Solid for dense canopies and tomatoes.';
      } else {
        zone = 'Dry / high stress (>1.55 kPa). Plants drink hard; watch for curled edges or tip burn.';
      }

      const tempLabel = `${rawTemp}&deg;${unit}`;
      return `<strong>VPD CALC (${tempLabel} @ ${rh}% RH):</strong> Air VPD <strong>${airVpd.toFixed(2)} kPa</strong> | Leaf VPD (~-2&deg;F): <strong>${leafVpd.toFixed(2)} kPa</strong>. ${zone}`;
    };

    const resolveLocalPatchReply = (rawQuestion) => {
      const vpdResult = calculateVpdReply(rawQuestion);
      if (vpdResult) return vpdResult;

      const q = rawQuestion.toLowerCase();

      if (/\bph\b/.test(q)) {
        if (/coco|coir/.test(q)) {
          return '<strong>COCO pH TARGET:</strong> Keep feed solution between <strong>5.7 and 6.2</strong> (sweet spot 5.8-6.0). Letting it drift slightly across that band keeps calcium, magnesium, and phosphorus available.';
        }
        if (/hydro|dwc|rdwc|aero|nft/.test(q)) {
          return '<strong>HYDRO pH TARGET:</strong> Run <strong>5.5 to 6.0</strong> (ideal 5.8). If pH drops while EC climbs, your reservoir feed is running a little hot.';
        }
        return '<strong>SOIL pH TARGET:</strong> Aim for <strong>6.2 to 6.8</strong> in soil or peat mixes (around 6.5-6.6 keeps potassium and calcium unlocked for heavy fruiting tomatoes).';
      }

      if (/\bdli\b|\bppfd\b|\bpar\b/.test(q)) {
        if (/veg|vegetative|seedling|clone/.test(q)) {
          return '<strong>VEG DLI TARGET:</strong> Aim for <strong>25-35 mol/m&sup2;/day</strong> (roughly 400-600 PPFD on 18/6). Seedlings prefer 12-18 DLI (200-300 PPFD).';
        }
        if (/flower|bloom|fruit|tomato/.test(q)) {
          return '<strong>FLOWER / FRUIT DLI:</strong> Push <strong>35-45+ mol/m&sup2;/day</strong> (650-900 PPFD on 12/12 to 16/8). Above 40 DLI without extra CO2, watch top leaves for light stress.';
        }
        return '<strong>LIGHTING BASELINE:</strong> Seedlings 12-18 DLI, Veg 25-35 DLI, Flower/Fruit 35-45+ DLI. Quick math: <strong>DLI = PPFD &times; hours &times; 0.0036</strong>.';
      }

      if (/\bvpd\b/.test(q)) {
        return '<strong>LEAF VPD TARGETS:</strong> Seedlings <strong>0.4-0.8 kPa</strong>, Veg <strong>0.8-1.2 kPa</strong>, Flower/Fruit <strong>1.2-1.5 kPa</strong>. Type any temp and RH (like <em>78F 60% RH</em>) for instant math.';
      }

      if (/\bec\b|\bppm\b|\brunoff\b/.test(q)) {
        return '<strong>EC &amp; RUNOFF CHECK:</strong> Seedlings 0.4-0.8 EC, Veg 1.2-1.8 EC, Heavy Fruiting 1.8-2.4 EC. If runoff EC climbs more than 0.4 above input, back off feed strength or water to 15-20% runoff.';
      }

      return null;
    };

    let patchHistory = [{
      isOpener: true,
      prompt: '> PATCH // READY',
      html: '<p>Local VPD/pH/EC math + live Edge AI. Ask anything.</p>',
      time: null
    }];
    let patchIndex = 0;

    const getLoggedEntries = () => patchHistory.filter(entry => !entry.isOpener);

    const buildEdgeHistoryPayload = () => {
      const recent = getLoggedEntries().slice(-4);
      const turns = [];
      recent.forEach(entry => {
        turns.push({ role: 'user', text: entry.question });
        turns.push({ role: 'model', text: htmlToPlainText(entry.html) });
      });
      return turns;
    };

    const setPatchBusy = (busy) => {
      patchBusy = busy;
      growAgentInput.disabled = busy;
      if (growAgentSend) {
        growAgentSend.disabled = busy;
        growAgentSend.textContent = busy ? '...' : 'ASK \u21B5';
      }
    };

    const buildPlainTextLog = (entries) => {
      const today = new Date().toISOString().slice(0, 10);
      const header = `PATCH // GROW BENCH SESSION LOG (${today})\n${'='.repeat(48)}`;
      const body = entries.map((entry, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const answerText = htmlToPlainText(entry.html);
        return `[${num}] ${entry.time}\nQ: ${entry.question}\nA: ${answerText}`;
      }).join('\n\n');
      return `${header}\n\n${body}\n`;
    };

    const renderPatchLogModal = () => {
      const entries = getLoggedEntries();
      const count = entries.length;

      if (gbLogCount) {
        gbLogCount.textContent = count === 1 ? '1 ENTRY' : `${count} ENTRIES`;
      }
      if (gbLogCopyBtn) gbLogCopyBtn.disabled = count === 0;
      if (gbLogExportBtn) gbLogExportBtn.disabled = count === 0;

      if (!gbModalLogList) return;

      if (count === 0) {
        gbModalLogList.innerHTML = '<div class="gb-log-empty">No questions logged this session yet. Ask PATCH something on the Grow Bench to start recording.</div>';
        return;
      }

      gbModalLogList.innerHTML = entries.map((entry, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        return `
          <article class="gb-log-entry">
            <div class="gb-log-meta">
              <span class="gb-log-index">ENTRY #${num}</span>
              <span class="gb-log-time">${escapeHtml(entry.time)}</span>
            </div>
            <div class="gb-log-prompt">&gt; ${escapeHtml(entry.question)}</div>
            <div class="gb-log-answer">${entry.html}</div>
          </article>
        `;
      }).join('');
    };

    const renderPatchEntry = () => {
      const current = patchHistory[patchIndex];
      gbPromptEcho.textContent = current.prompt;
      gbResponseBody.innerHTML = current.html;
      if (growAgentScreen) growAgentScreen.scrollTop = 0;
      if (gbPrevBtn) gbPrevBtn.disabled = patchIndex <= 0;
      if (gbNextBtn) gbNextBtn.disabled = patchIndex >= patchHistory.length - 1;
      renderPatchLogModal();
    };

    const submitPatchQuestion = async (rawQuestion) => {
      if (patchBusy) return;
      const question = String(rawQuestion || '').trim();
      if (!question) return;

      const timestamp = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      const localReplyHtml = resolveLocalPatchReply(question);
      if (localReplyHtml) {
        patchHistory.push({
          isOpener: false,
          question,
          prompt: `> ${question}`,
          html: `<p>${localReplyHtml}</p>`,
          time: timestamp
        });
        patchIndex = patchHistory.length - 1;
        growAgentInput.value = '';
        renderPatchEntry();
        return;
      }

      // Route general questions to Cloudflare Edge AI Worker
      const historyPayload = buildEdgeHistoryPayload();
      growAgentInput.value = '';
      setPatchBusy(true);
      gbPromptEcho.textContent = `> ${question}`;
      gbResponseBody.innerHTML = '<p class="gb-loading-line">Querying PATCH Edge...</p>';
      if (growAgentScreen) growAgentScreen.scrollTop = 0;

      let finalHtml = '';
      try {
        const res = await fetchWithTimeout(
          patchEndpoint,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: question, history: historyPayload })
          },
          patchTimeoutMs
        );
        const data = await res.json();
        if (!res.ok || !data || !data.answer) {
          throw new Error(data?.error || 'Edge proxy error');
        }
        finalHtml = formatEdgeProseToHtml(data.answer);
      } catch (err) {
        finalHtml = `<p>${pickFallbackQuip()}</p>`;
      } finally {
        setPatchBusy(false);
      }

      patchHistory.push({
        isOpener: false,
        question,
        prompt: `> ${question}`,
        html: finalHtml,
        time: timestamp
      });
      patchIndex = patchHistory.length - 1;
      renderPatchEntry();
      growAgentInput.focus();
    };

    growAgentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      submitPatchQuestion(growAgentInput.value);
    });

    if (gbPrevBtn) {
      gbPrevBtn.addEventListener('click', () => {
        if (patchIndex > 0) {
          patchIndex--;
          renderPatchEntry();
        }
      });
    }

    if (gbNextBtn) {
      gbNextBtn.addEventListener('click', () => {
        if (patchIndex < patchHistory.length - 1) {
          patchIndex++;
          renderPatchEntry();
        }
      });
    }

    if (gbClearBtn) {
      gbClearBtn.addEventListener('click', () => {
        if (patchBusy) return;
        patchHistory = [pickRandomOpener()];
        patchIndex = 0;
        growAgentInput.value = '';
        renderPatchEntry();
      });
    }

    document.querySelectorAll('.open-grow-log-modal').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        renderPatchLogModal();
        openModal(growLogModal);
      });
    });
    bindModalCloseEvents(growLogModal);

    if (gbLogCopyBtn) {
      gbLogCopyBtn.addEventListener('click', async () => {
        const entries = getLoggedEntries();
        if (entries.length === 0) return;
        try {
          await copyTextToClipboard(buildPlainTextLog(entries));
          gbLogCopyBtn.textContent = 'COPIED \u2713';
          gbLogCopyBtn.classList.add('is-copied');
        } catch (err) {
          gbLogCopyBtn.textContent = 'COPY FAILED';
        }
        if (logCopyResetTimer) clearTimeout(logCopyResetTimer);
        logCopyResetTimer = setTimeout(() => {
          gbLogCopyBtn.textContent = 'COPY LOG';
          gbLogCopyBtn.classList.remove('is-copied');
        }, 2000);
      });
    }

    if (gbLogExportBtn) {
      gbLogExportBtn.addEventListener('click', () => {
        const entries = getLoggedEntries();
        if (entries.length === 0) return;
        const text = buildPlainTextLog(entries);
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `patch-session-log-${new Date().toISOString().slice(0, 10)}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
    }

    renderPatchEntry();
  }

  /* ------------------------------------------------------------------------
     15. Editorial Band Scroll Reveal (Progressive Enhancement)
     ------------------------------------------------------------------------ */
  const revealBands = document.querySelectorAll('.reveal-band');
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (revealBands.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const bandObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -28px 0px'
    });

    revealBands.forEach(band => {
      const rect = band.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        band.classList.add('reveal-ready');
        bandObserver.observe(band);
      }
    });
  }
});