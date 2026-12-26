/* ==========================================================================
   TOMATOES & TRANSISTORS // V60.1 SITE CONFIGURATION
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
    projectThumbCycleMs: 24000,
    gardenCycleMs: 18000,
    cacheTtlMs: 30 * 60 * 1000
  },

  storageKeys: {
    theme: 'tt_site_theme_v1',
    dailyFeed: 'tt_unified_daily_pool_v3',
    github: 'tt_github_telemetry_v5',
    museumArt: 'tt_museum_art_pool_v3'
  },

  github: {
    repoLabel: 'PaulBKeys / Tomatoes-and-Transistors',
    repoUrl: 'https://github.com/PaulBKeys/Tomatoes-and-Transistors',
    apiBase: 'https://api.github.com/repos/PaulBKeys/Tomatoes-and-Transistors',
    commitLimit: 10,
    defaultLangSplit: { html: 18, css: 40, js: 42 },
    fallbackCommits: [
      {
        dateStr: '1d ago',
        hash: '9dd8b87',
        msg: 'V51: Compact desktop & tablet scale, trim Hero/Media heights & limit Git feed to 3 commits',
        author: 'PaulBKeys',
        url: 'https://github.com/PaulBKeys/Tomatoes-and-Transistors'
      },
      {
        dateStr: '1d ago',
        hash: '813cbc8',
        msg: 'V50: Compact Telemetry grid, lock IP lookup height, scrub copy & add PATCH openers',
        author: 'PaulBKeys',
        url: 'https://github.com/PaulBKeys/Tomatoes-and-Transistors'
      },
      {
        dateStr: '2d ago',
        hash: '745ded4',
        msg: 'Hotfix_V49.2: Stack PATCH chalkboard & wrap/limit Telemetry commits to 3 on mobile',
        author: 'PaulBKeys',
        url: 'https://github.com/PaulBKeys/Tomatoes-and-Transistors'
      }
    ]
  },

  patch: {
    endpoint: 'https://patch-agent.ashtreyhead.workers.dev/',
    timeoutMs: 15000,
    openers: [
      {
        prompt: "> PATCH // DON'T PANIC",
        html: '<p>In the beginning, the garden was planted. This has made a lot of people very happy and been widely regarded as a good move.</p><p>I handle quick heirloom tomato and networking lookups locally—plus live Edge AI for everything else. Ask away.</p>'
      },
      {
        prompt: '> PATCH // BENCH WARM',
        html: "<p>I have a brain the size of a Cloudflare Edge node, and they have me troubleshooting heirloom tomatoes and subnet masks. Frankly, I don't mind.</p><p>Ask about soil pH, blossom end rot, CIDR ranges, or whatever's on your mind today.</p>"
      },
      {
        prompt: '> PATCH // IMPROBABILITY DRIVE',
        html: '<p>The chances of a tomato plant thriving without someone checking the soil pH are approximately 3,720 to 1, though nobody has bothered to tell the tomatoes.</p><p>Local workshop notes and live Edge AI are both online. What are we troubleshooting?</p>'
      },
      {
        prompt: '> PATCH // COFFEE: NOMINAL',
        html: "<p>Most of the universe is mostly empty space, much like this terminal before you type something into it. Let's fix that.</p><p>I keep instant gardening and networking notes in local ROM, and route everything else to the Edge. Fire away.</p>"
      },
      {
        prompt: '> PATCH // WORKSHOP WATCH',
        html: '<p>Time is an illusion. A misconfigured subnet mask, however, is a remarkably stubborn bit of math that your router will hold a grudge over.</p><p>Ask me anything—from heirloom tomatoes and houseplants to networking, code, and hardware.</p>'
      },
      {
        prompt: '> PATCH // STANDING BY',
        html: "<p>Somewhere in the uncharted backwaters of a dark-mode CSS grid sits a small, overly polite workshop computer. That would be me.</p><p>Local gardening &amp; networking notes are warm and the Cloudflare Edge uplink is live. What's on the bench today?</p>"
      }
    ],
    replies: [
      "<strong>BENCH NOTE:</strong> Edge uplink is offline right now. Local ROM is still online—try asking about <em>tomato soil pH</em>, <em>blossom end rot</em>, <em>watering</em>, or <em>CIDR subnets</em>.",
      "<strong>WORKSHOP QUIP:</strong> Edge link timed out—falling back to local notes (tomatoes, soil pH, watering, and networking basics). Try again in a moment.",
      "<strong>BENCH SCAN:</strong> Couldn&rsquo;t reach the Cloudflare Worker. Local helper is still online—try <em>&ldquo;soil pH&rdquo;</em>, <em>&ldquo;blossom end rot&rdquo;</em>, or <em>&ldquo;subnet mask&rdquo;</em>."
    ]
  },

  projects: [
    {
      tag: 'DUAL VIEW // LIVE DASHBOARD & CODE',
      title: 'Tomatoes & Transistors: Dual-View Live Development',
      desc: 'Side-by-side layout tuning and visual QA across the live V60 telemetry dashboard and vanilla ES6 main.js source—dialing in responsive breakpoints, dark/light themes, and zero-shift tab transitions.',
      pills: ['HTML5 / CSS Grid', 'Vanilla JS (ES6+)', 'Visual QA', 'Responsive Design', 'Live Server'],
      notes: 'Workflow: Iterated live with zero build steps, container queries, fluid CSS Grid tracks, and 97% image payload optimization across desktop, tablet, and mobile.',
      img: 'images/projects/Site_VS_Dual.png?v=4'
    },
    {
      tag: 'SOURCE CODE // MAIN.JS',
      title: 'Tomatoes & Transistors: Architecture & Debugging (main.js)',
      desc: 'Architected and debugged in plain vanilla JavaScript, coordinating live REST API telemetry, local caching, HUD modals, touch swipes, and media syncing with zero external dependencies.',
      pills: ['Vanilla JS (ES6+)', 'GitHub REST API', 'Cloudflare Edge', 'DOM State & A11y'],
      notes: 'Architecture: Managed locally with Git commits, DevTools inspection, and cached fallback states so every telemetry and feed card stays online even when external feeds stall.',
      img: 'images/projects/VS_Dual.png?v=3'
    },
    {
      tag: 'GITHUB // REPOSITORY',
      title: 'Tomatoes & Transistors: Deployment, DNS & Search Indexing',
      desc: 'Public repository tracking 50+ commits across HTML, CSS, and JS, powering both the hosted site and the live commit telemetry card on the dashboard.',
      pills: ['Git & GitHub Pages', 'Custom CNAME / DNS', 'Google Search Console', 'Favicon Suite', 'Version Control'],
      notes: 'Deployment: Hosted off the main branch via GitHub Pages with custom DNS routing, verified Google Search indexing, multi-device favicons, and live REST API stats.',
      img: 'images/projects/Github_thumb.png'
    },
    {
      tag: 'CLOUDFLARE // EDGE WORKER',
      title: 'PATCH Edge AI: Serverless Cloudflare Worker Proxy',
      desc: 'Lightweight Cloudflare Worker routing gardening, networking, and general tech queries from the Grow Bench to live AI models while keeping API keys locked server-side.',
      pills: ['Cloudflare Workers', 'Edge Compute', 'REST API Proxy', 'CORS & Secrets', 'Sub-ms CPU'],
      notes: 'Architecture: Common gardening and networking lookups resolve instantly in-browser; open-ended questions route cleanly to the Cloudflare Worker with session history context.',
      img: 'images/projects/cloudflare_Thumb.png'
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
      video: 'media/growroom_2.mp4'
    },
    {
      num: '02',
      title: '// AMBIENT FEED SIM // NODE 02',
      heading: 'Server Core 02 // Mainframe & Network Uplink',
      desc: 'Subterranean server corridor running routing arrays, sensor logging, and automated telemetry.',
      video: 'media/serverroom_1.mp4'
    },
    {
      num: '03',
      title: '// AMBIENT FEED SIM // NODE 03',
      heading: 'Canopy Feed 03 // Lower Aisle Hydro Array',
      desc: 'Secondary cavern growth chamber monitoring high-density foliage and nutrient irrigation lines.',
      video: 'media/growroom_3.mp4'
    },
    {
      num: '04',
      title: '// AMBIENT FEED SIM // NODE 04',
      heading: 'Reactor Sub-Level 04 // Power & Cooling Sector',
      desc: 'Heavy-duty mechanical turbines and high-pressure steam cooling infrastructure.',
      video: 'media/steamroom.mp4'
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
      title: 'Soil Perlite Ratios, Fabric Pots & Root Zone Drainage Guide',
      desc: 'How breathable containers and proper aeration amendments keep heirloom tomato roots healthy and prevent waterlogging.',
      link: 'https://www.epicgardening.com/',
      img: 'images/feeds/livinggarden.jpg'
    },
    {
      category: 'grow',
      source: 'HOMESTEAD & CHILL',
      title: 'Pruning Indeterminate Tomatoes: Trellising, Suckers & Airflow',
      desc: 'Opening up lower foliage for better airflow and directing plant energy toward strong trusses and ripening fruit.',
      link: 'https://homesteadandchill.com/',
      img: 'images/feeds/livinggarden2.jpg'
    },
    {
      category: 'grow',
      source: 'PLANET NATURAL',
      title: 'Organic Pest Control: Beneficial Insects for Vegetable Gardens',
      desc: 'Natural garden strategies to keep aphids, hornworms, and whiteflies off your tomatoes and houseplants.',
      link: 'https://www.planetnatural.com/',
      img: 'images/feeds/mock4.jpg'
    }
  ],

  techFallbackPool: [
    {
      category: 'tech',
      source: 'HACKADAY',
      title: 'Building Custom Environmental Telemetry Nodes & Retro Hardware Mods',
      desc: 'From 8-bit Sinclair ZX81 keyboard conversions to modern microcontroller sensor arrays and automated relays.',
      link: 'https://hackaday.com/',
      img: 'images/feeds/server.jpg'
    },
    {
      category: 'tech',
      source: 'SERVETHEHOME',
      title: 'Quiet Home Lab Server Builds, Wake-on-LAN Automation & Power Efficiency',
      desc: 'Configuring headless nodes, remote packet wake triggers, and low-wattage 24/7 home lab clusters.',
      link: 'https://www.servethehome.com/',
      img: 'images/feeds/server2.jpg'
    },
    {
      category: 'tech',
      source: 'ARS TECHNICA',
      title: 'Cloud Infrastructure, Distributed Compute & Next-Gen Networking Protocols',
      desc: 'Inside the hardware architectures powering modern distributed computing and local edge servers.',
      link: 'https://arstechnica.com/',
      img: 'images/projects/VS_thumb1.png'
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
  let patchDrawerOpen = false;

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
    if (window.innerWidth > 1200 || isNavMenuOpen() || activeModals.size > 0 || patchDrawerOpen || currentY <= 48) {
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

  const isSwipeGuarded = () => Date.now() - lastGlobalSwipeAt < 400;

  const syncBackToTop = () => {
    if (!backToTopBtn) return;
    const shouldShow = window.scrollY > 320 && activeModals.size === 0 && !patchDrawerOpen;
    backToTopBtn.classList.toggle('is-visible', shouldShow);
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.style.display = 'none';
    activeModals.delete(modal);
    if (activeModals.size === 0) {
      if (!patchDrawerOpen) {
        document.body.style.overflow = '';
      }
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

      if (Math.abs(diffX) > 34 && Math.abs(diffX) > Math.abs(diffY) * 0.85) {
        lastSwipeAt = Date.now();
        lastGlobalSwipeAt = lastSwipeAt;
        if (diffX < 0 && onSwipeLeft) onSwipeLeft();
        if (diffX > 0 && onSwipeRight) onSwipeRight();
      }
    }, { passive: true });

    element.addEventListener('click', (e) => {
      if (Date.now() - lastSwipeAt < 400) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  };

  /* ------------------------------------------------------------------------
     2B. Side-Docked PATCH AI Drawer Controller
     ------------------------------------------------------------------------ */
  const patchDrawer = document.getElementById('patch-drawer');
  const patchDrawerBackdrop = document.getElementById('patch-drawer-backdrop');
  const patchDrawerToggle = document.getElementById('patch-drawer-toggle');
  const patchDrawerClose = document.getElementById('patch-drawer-close');
  let patchDrawerCloseTimer = null;

  const openPatchDrawer = () => {
    if (!patchDrawer || patchDrawerOpen) return;
    closeNavMenu();
    setNavHidden(false);
    if (patchDrawerCloseTimer) {
      clearTimeout(patchDrawerCloseTimer);
      patchDrawerCloseTimer = null;
    }
    patchDrawerOpen = true;
    document.body.classList.add('drawer-open');
    if (patchDrawerBackdrop) {
      patchDrawerBackdrop.hidden = false;
      requestAnimationFrame(() => patchDrawerBackdrop.classList.add('is-open'));
    }
    patchDrawer.classList.add('is-open');
    patchDrawer.setAttribute('aria-hidden', 'false');
    if (patchDrawerToggle) patchDrawerToggle.setAttribute('aria-expanded', 'true');
    syncBackToTop();

    const screenEl = document.getElementById('grow-agent-screen');
    if (screenEl) {
      requestAnimationFrame(() => {
        screenEl.scrollTop = screenEl.scrollHeight;
      });
    }

    const inputEl = document.getElementById('grow-agent-input');
    if (inputEl) {
      setTimeout(() => inputEl.focus(), 220);
    }
  };

  const closePatchDrawer = (restoreFocus = false) => {
    if (!patchDrawer || !patchDrawerOpen) return;
    patchDrawerOpen = false;
    patchDrawer.classList.remove('is-open');
    patchDrawer.setAttribute('aria-hidden', 'true');
    if (patchDrawerToggle) patchDrawerToggle.setAttribute('aria-expanded', 'false');
    if (patchDrawerBackdrop) {
      patchDrawerBackdrop.classList.remove('is-open');
      patchDrawerCloseTimer = setTimeout(() => {
        if (!patchDrawerOpen && patchDrawerBackdrop) {
          patchDrawerBackdrop.hidden = true;
        }
      }, 240);
    }
    document.body.classList.remove('drawer-open');
    if (activeModals.size === 0) {
      document.body.style.overflow = '';
    }
    syncBackToTop();
    if (restoreFocus && patchDrawerToggle) {
      patchDrawerToggle.focus();
    }
  };

  if (patchDrawerToggle) {
    patchDrawerToggle.addEventListener('click', () => {
      if (patchDrawerOpen) closePatchDrawer(false);
      else openPatchDrawer();
    });
  }
  if (patchDrawerClose) {
    patchDrawerClose.addEventListener('click', () => closePatchDrawer(true));
  }
  if (patchDrawerBackdrop) {
    patchDrawerBackdrop.addEventListener('click', () => closePatchDrawer(true));
  }

  /* ------------------------------------------------------------------------
     3. About & Contact Modals
     ------------------------------------------------------------------------ */
  const aboutModal = document.getElementById('about-me-modal');

  document.querySelectorAll('.open-about-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(aboutModal);
    });
  });
  bindModalCloseEvents(aboutModal);

  const netlabModal = document.getElementById('netlab-modal');
  const netlabCard = document.getElementById('network-lab-card');
  bindCardKeyboard(netlabCard);
  document.querySelectorAll('.open-netlab-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(netlabModal);
    });
  });
  bindModalCloseEvents(netlabModal);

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
  const PROJECT_THUMB_CYCLE_MS = SITE_CONFIG.timings.projectThumbCycleMs || 24000;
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
     5. Personal Art Gallery (ART Tab) & Cleveland Museum of Art (CMA Tab)
        Single Full-Width Feature Card per Tab
     ------------------------------------------------------------------------ */
  const artItems = SITE_CONFIG.artItems;
  const MUSEUM_CACHE_KEY = SITE_CONFIG.storageKeys.museumArt;
  const MUSEUM_CACHE_TTL_MS = SITE_CONFIG.timings.cacheTtlMs;
  const artAnimTimers = new WeakMap();
  const preloadedArt = new Set();

  const valeraiIdx = artItems.findIndex(item => item.file === 'Valerai_by_ashtreyhead.jpg');

  let modalArtSourceType = 'local'; // 'local' | 'museum'
  let localArtIndex = valeraiIdx >= 0 ? valeraiIdx : 0;
  let localCardIndex = localArtIndex;
  let museumArtIndex = 0;
  let museumCardIndex = 0;
  let museumItems = [];
  let museumBatchPromise = null;
  let museumShuffleCount = 0;

  const artFilmstripTrack = document.getElementById('art-filmstrip-track');
  const cardArtCounter = document.getElementById('card-art-counter');
  const cardArtShuffleBtn = document.getElementById('card-art-shuffle');

  const cmaFilmstripTrack = document.getElementById('cma-filmstrip-track');
  const cardCmaCounter = document.getElementById('card-cma-counter');
  const cardCmaShuffleBtn = document.getElementById('card-cma-shuffle');

  const artModal = document.getElementById('digital-archives-modal');
  const modalArtTitle = document.getElementById('art-modal-title');
  const modalArtImg = document.getElementById('modal-art-img');
  const modalArtBackdrop = document.getElementById('modal-art-backdrop');
  const modalArtHeading = document.getElementById('modal-art-heading');
  const modalArtDesc = document.getElementById('modal-art-desc');
  const modalArtCounter = document.getElementById('modal-art-counter');
  const modalArtSource = document.getElementById('modal-art-source');
  const modalArtShuffleBtn = document.getElementById('modal-art-shuffle');

  const getActiveModalArtSource = () => (
    modalArtSourceType === 'museum' && museumItems.length > 0 ? 'museum' : 'local'
  );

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

  const syncGalleryCounters = () => {
    if (cardArtCounter) {
      cardArtCounter.textContent = `${localCardIndex + 1} / ${artItems.length}`;
    }
    if (cardCmaCounter) {
      cardCmaCounter.textContent = museumItems.length > 0
        ? `${museumCardIndex + 1} / ${museumItems.length}`
        : 'OPEN ACCESS';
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

  const preloadArtAt = (idx, source = getActiveModalArtSource()) => {
    const pool = source === 'museum' && museumItems.length > 0 ? museumItems : artItems;
    if (!pool.length) return;
    const target = pool[(idx + pool.length) % pool.length];
    if (source === 'museum' && target.cardUrl) {
      preloadImageUrl(target.cardUrl);
    } else if (target.file) {
      preloadImageUrl(`images/art/${target.file}`);
    }
  };

  const loadMuseumArtBatch = (forceFresh = false) => {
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
            modalUrl: item.images.web.url,
            sourceUrl: item.url || `https://www.clevelandart.org/art/${item.accession_number || ''}`
          }));

        if (valid.length > 0) {
          museumItems = valid;
          museumCardIndex = Math.floor(Math.random() * museumItems.length);
          museumArtIndex = museumCardIndex;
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
        console.warn('Museum API unavailable.', err);
      }

      return museumItems.length > 0;
    })().finally(() => {
      museumBatchPromise = null;
    });

    return museumBatchPromise;
  };

  const renderSingleGalleryCard = (trackEl, slot) => {
    if (!trackEl || !slot) return;
    const safeTitle = escapeHtml(slot.title);
    const safeDesc = escapeHtml(slot.desc);
    const safeImg = escapeHtml(slot.img);
    const safeTag = escapeHtml(slot.tag);
    trackEl.innerHTML = `
      <button type="button" class="filmstrip-thumb filmstrip-thumb--art filmstrip-thumb--single open-archive-modal" role="listitem" data-art-source="${slot.source}" data-art-index="${slot.index}" aria-haspopup="dialog" aria-label="View ${safeTitle}">
        <span class="filmstrip-img-box">
          <img src="${safeImg}" alt="${safeTitle}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='images/art/Valerai_by_ashtreyhead.jpg';">
          <span class="filmstrip-tag filmstrip-tag--museum">${safeTag}</span>
        </span>
        <span class="filmstrip-text-block">
          <span class="filmstrip-caption clamp-1">${safeTitle}</span>
          <span class="filmstrip-desc clamp-2">${safeDesc}</span>
        </span>
      </button>
    `;
  };

  const renderLocalArtCard = (index = localCardIndex) => {
    localCardIndex = ((index % artItems.length) + artItems.length) % artItems.length;
    const item = artItems[localCardIndex];
    const cat = SITE_CONFIG.artCategories[item.type] || SITE_CONFIG.artCategories.landscape;
    syncGalleryCounters();
    renderSingleGalleryCard(artFilmstripTrack, {
      source: 'local',
      index: localCardIndex,
      title: item.title,
      desc: cat.cardDesc,
      img: `images/art/${item.file}`,
      tag: cat.tag
    });
  };

  const renderCmaCard = (index = museumCardIndex) => {
    if (!cmaFilmstripTrack) return;
    if (museumItems.length === 0) {
      syncGalleryCounters();
      cmaFilmstripTrack.innerHTML = `
        <div class="filmstrip-thumb filmstrip-thumb--art filmstrip-thumb--single" role="listitem">
          <span class="filmstrip-img-box">
            <img src="images/art/Valerai_by_ashtreyhead.jpg" alt="CMA offline" loading="lazy" decoding="async">
            <span class="filmstrip-tag filmstrip-tag--museum">CMA CC0</span>
          </span>
          <span class="filmstrip-text-block">
            <span class="filmstrip-caption clamp-1">Cleveland Museum of Art Offline</span>
            <span class="filmstrip-desc clamp-2">Tap the shuffle button to retry fetching CC0 open-access works.</span>
          </span>
        </div>
      `;
      return;
    }

    museumCardIndex = ((index % museumItems.length) + museumItems.length) % museumItems.length;
    const item = museumItems[museumCardIndex];
    syncGalleryCounters();
    renderSingleGalleryCard(cmaFilmstripTrack, {
      source: 'museum',
      index: museumCardIndex,
      title: item.title,
      desc: `${item.artist} \u2022 ${item.date} \u2022 ${item.medium}`,
      img: item.cardUrl,
      tag: 'CMA CC0'
    });
  };

  const applyArtImageWithFallback = (imgEl, backdropEl, primaryUrl, fallbackUrl, altText, fadeIn = false) => {
    if (!imgEl) return;

    const requestId = (Number(imgEl.dataset.artReqId) || 0) + 1;
    imgEl.dataset.artReqId = String(requestId);
    let settled = false;

    if (fadeIn) {
      imgEl.classList.add('is-loading');
      if (backdropEl) backdropEl.classList.add('is-loading');
    }

    const commitImage = (url) => {
      if (settled || imgEl.dataset.artReqId !== String(requestId)) return;
      settled = true;
      clearTimeout(safetyTimer);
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

    const safetyTimer = setTimeout(() => {
      commitImage(primaryUrl || fallbackUrl);
    }, 5000);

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

  const updateArtModalDisplay = (index, direction = null) => {
    const activeSource = getActiveModalArtSource();
    const isMuseum = activeSource === 'museum';
    const pool = isMuseum ? museumItems : artItems;
    const nextIdx = (index + pool.length) % pool.length;

    if (isMuseum) {
      museumArtIndex = nextIdx;
    } else {
      localArtIndex = nextIdx;
    }

    const item = pool[nextIdx];
    const countLabel = `${nextIdx + 1} / ${pool.length}`;
    const localFallbackImg = `images/art/${artItems[localArtIndex % artItems.length].file}`;

    if (isMuseum) {
      const modalDescText = `${item.artist} \u2022 ${item.date} \u2022 ${item.medium} \u2022 Cleveland Museum of Art (CC0)`;
      const museumImgUrl = item.cardUrl || item.modalUrl;
      if (modalArtTitle) modalArtTitle.textContent = '// MUSEUM ARCHIVE // CLEVELAND MUSEUM OF ART';
      applyArtImageWithFallback(modalArtImg, modalArtBackdrop, museumImgUrl, localFallbackImg, item.title, true);
      if (modalArtHeading) modalArtHeading.textContent = item.title;
      if (modalArtDesc) modalArtDesc.textContent = modalDescText;
      if (modalArtCounter) modalArtCounter.textContent = countLabel;
      if (modalArtSource) {
        modalArtSource.href = item.sourceUrl;
        modalArtSource.textContent = 'View at Cleveland Museum of Art \u2197';
        modalArtSource.style.display = 'inline-flex';
      }
    } else {
      const category = SITE_CONFIG.artCategories[item.type] || SITE_CONFIG.artCategories.landscape;
      const fullPath = `images/art/${item.file}`;
      if (modalArtTitle) modalArtTitle.textContent = `// DIGITAL ARCHIVES // ${category.tag}`;
      applyArtImageWithFallback(modalArtImg, modalArtBackdrop, fullPath, localFallbackImg, item.title, true);
      if (modalArtHeading) modalArtHeading.textContent = item.title;
      if (modalArtDesc) modalArtDesc.textContent = `${category.modalDesc} (${item.file})`;
      if (modalArtCounter) modalArtCounter.textContent = countLabel;
      if (modalArtSource) {
        modalArtSource.style.display = 'none';
      }
    }

    if (direction && activeModals.has(artModal)) {
      triggerArtSwipe(modalArtImg, direction);
    }

    preloadArtAt(nextIdx + 1, activeSource);
    preloadArtAt(nextIdx - 1, activeSource);
  };

  const stepArtModal = (delta = 1) => {
    const dir = delta < 0 ? 'prev' : 'next';
    const baseIdx = getActiveModalArtSource() === 'museum' ? museumArtIndex : localArtIndex;
    updateArtModalDisplay(baseIdx + delta, dir);
  };

  const shuffleModalArt = async () => {
    const activeSource = getActiveModalArtSource();
    if (activeSource === 'museum') {
      museumShuffleCount++;
      if (museumItems.length === 0 || museumShuffleCount >= museumItems.length) {
        const ok = await loadMuseumArtBatch(true);
        if (!ok && museumItems.length === 0) {
          modalArtSourceType = 'local';
        }
      }
    }

    const pool = getActiveModalArtSource() === 'museum' ? museumItems : artItems;
    const baseIdx = getActiveModalArtSource() === 'museum' ? museumArtIndex : localArtIndex;
    if (pool.length <= 1) {
      updateArtModalDisplay(0, 'next');
      return;
    }

    let randomIdx = baseIdx;
    while (randomIdx === baseIdx) {
      randomIdx = Math.floor(Math.random() * pool.length);
    }
    updateArtModalDisplay(randomIdx, 'next');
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

  // Initial render for ART (Valerai) + background load for CMA
  renderLocalArtCard(localCardIndex);
  loadMuseumArtBatch(false).then(() => {
    renderCmaCard(museumCardIndex);
  });

  if (cardArtShuffleBtn) {
    cardArtShuffleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      let nextIdx = localCardIndex;
      if (artItems.length > 1) {
        while (nextIdx === localCardIndex) {
          nextIdx = Math.floor(Math.random() * artItems.length);
        }
      }
      renderLocalArtCard(nextIdx);
    });
  }

  if (cardCmaShuffleBtn) {
    cardCmaShuffleBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      museumShuffleCount++;
      if (museumItems.length === 0 || museumShuffleCount >= museumItems.length) {
        await loadMuseumArtBatch(true);
      }
      if (museumItems.length > 0) {
        let nextIdx = museumCardIndex;
        if (museumItems.length > 1) {
          while (nextIdx === museumCardIndex) {
            nextIdx = Math.floor(Math.random() * museumItems.length);
          }
        }
        renderCmaCard(nextIdx);
      } else {
        renderCmaCard(0);
      }
    });
  }

  if (modalArtShuffleBtn) {
    modalArtShuffleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      shuffleModalArt();
    });
  }

  // Delegate clicks on any .open-archive-modal (lane-locked: local -> ART, museum -> CMA)
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.open-archive-modal');
    if (!trigger) return;
    if (isSwipeGuarded()) return;
    if (e.target.closest('.art-shuffle-btn')) return;

    e.preventDefault();
    const srcAttr = trigger.getAttribute('data-art-source');
    const idxAttr = trigger.getAttribute('data-art-index');
    let startIdx = localArtIndex;

    if (srcAttr === 'museum' && museumItems.length > 0) {
      modalArtSourceType = 'museum';
      const parsed = parseInt(idxAttr, 10);
      if (!Number.isNaN(parsed)) museumArtIndex = parsed;
      startIdx = museumArtIndex;
    } else {
      modalArtSourceType = 'local';
      const parsed = parseInt(idxAttr, 10);
      if (!Number.isNaN(parsed)) localArtIndex = parsed;
      startIdx = localArtIndex;
    }

    clearArtModalImage();
    openModal(artModal);
    updateArtModalDisplay(startIdx, null);
  });

  bindModalCloseEvents(artModal, () => {
    closeModal(artModal);
    clearArtModalImage();
  });

  const modalArtPrev = document.getElementById('modal-art-prev');
  const modalArtNext = document.getElementById('modal-art-next');
  if (modalArtPrev) {
    modalArtPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      stepArtModal(-1);
    });
  }
  if (modalArtNext) {
    modalArtNext.addEventListener('click', (e) => {
      e.stopPropagation();
      stepArtModal(1);
    });
  }

  attachTouchSwipe(
    document.getElementById('modal-art-touch'),
    () => stepArtModal(1),
    () => stepArtModal(-1)
  );
  attachTouchSwipe(
    artFilmstripTrack,
    () => renderLocalArtCard(localCardIndex + 1),
    () => renderLocalArtCard(localCardIndex - 1)
  );
  attachTouchSwipe(
    cmaFilmstripTrack,
    () => renderCmaCard(museumCardIndex + 1),
    () => renderCmaCard(museumCardIndex - 1)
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

  const feedNodeBtns = Array.from(document.querySelectorAll('.feed-node-btn[data-garden-node]'));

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
    feedNodeBtns.forEach(btn => {
      const match = Number(btn.getAttribute('data-garden-node')) === currentGardenIndex;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', String(match));
    });
    loadAndPlayVideo(cardFeedVideo, feed.video, 0);

    if (modalGardenTitle) modalGardenTitle.textContent = feed.title;
    if (modalGardenHeading) modalGardenHeading.textContent = feed.heading;
    if (modalGardenDesc) modalGardenDesc.textContent = feed.desc;

    if (activeModals.has(gardenModal)) {
      loadAndPlayVideo(modalFeedVideo, feed.video, 0);
    }
  };

  feedNodeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.getAttribute('data-garden-node'), 10);
      if (!Number.isNaN(idx)) {
        updateGardenFeed(idx, true);
        resetGardenInterval();
      }
    });
  });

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
     6B. Folder-Tabbed Hubs: Telemetry (GIT & NET | NET LAB) & Culture (5 Tabs)
     ------------------------------------------------------------------------ */
  const telemetryHubCard = document.getElementById('telemetry-hub-card');
  const teleTabs = Array.from(document.querySelectorAll('[data-tele-tab]'));
  const telePanels = Array.from(document.querySelectorAll('[data-tele-panel]'));
  const teleCtrls = Array.from(document.querySelectorAll('[data-tele-ctrl]'));

  const setTelemetryTab = (tabName) => {
    if (!telemetryHubCard || !tabName) return;
    telemetryHubCard.setAttribute('data-active-tab', tabName);
    telemetryHubCard.classList.toggle('theme-red', tabName === 'telemetry');
    telemetryHubCard.classList.toggle('theme-blue', tabName === 'netlab');

    teleTabs.forEach(tab => {
      const isMatch = tab.getAttribute('data-tele-tab') === tabName;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    telePanels.forEach(panel => {
      const isMatch = panel.getAttribute('data-tele-panel') === tabName;
      panel.hidden = !isMatch;
      panel.classList.toggle('is-active', isMatch);
    });

    teleCtrls.forEach(ctrl => {
      ctrl.hidden = ctrl.getAttribute('data-tele-ctrl') !== tabName;
    });
  };

  if (teleTabs.length > 0) {
    teleTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        setTelemetryTab(tab.getAttribute('data-tele-tab'));
      });

      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const delta = e.key === 'ArrowRight' ? 1 : -1;
          const nextTab = teleTabs[(idx + delta + teleTabs.length) % teleTabs.length];
          if (nextTab) {
            setTelemetryTab(nextTab.getAttribute('data-tele-tab'));
            nextTab.focus();
          }
        }
      });
    });

    setTelemetryTab(telemetryHubCard?.getAttribute('data-active-tab') || 'telemetry');
  }

  const cultureHubCard = document.getElementById('media-filmstrip-card');
  const cultureTabs = Array.from(document.querySelectorAll('[data-culture-tab]'));
  const culturePanels = Array.from(document.querySelectorAll('[data-culture-panel]'));
  const cultureCtrls = Array.from(document.querySelectorAll('[data-culture-ctrl]'));
  const cultureFoots = Array.from(document.querySelectorAll('[data-culture-foot]'));

  const setCultureTab = (tabName) => {
    if (!cultureHubCard || !tabName) return;
    cultureHubCard.setAttribute('data-active-tab', tabName);
    cultureHubCard.classList.toggle('theme-amber', tabName === 'feed' || tabName === 'art' || tabName === 'cma');
    cultureHubCard.classList.toggle('theme-green', tabName === 'grow');
    cultureHubCard.classList.toggle('theme-red', tabName === 'tech');

    cultureTabs.forEach(tab => {
      const isMatch = tab.getAttribute('data-culture-tab') === tabName;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    culturePanels.forEach(panel => {
      const isMatch = panel.getAttribute('data-culture-panel') === tabName;
      panel.hidden = !isMatch;
      panel.classList.toggle('is-active', isMatch);
    });

    cultureCtrls.forEach(ctrl => {
      ctrl.hidden = ctrl.getAttribute('data-culture-ctrl') !== tabName;
    });

    cultureFoots.forEach(foot => {
      foot.hidden = foot.getAttribute('data-culture-foot') !== tabName;
    });

    if (tabName === 'feed' && cardFeedVideo && cardFeedVideo.paused) {
      cardFeedVideo.muted = true;
      cardFeedVideo.play().catch(() => {});
    }
  };

  if (cultureTabs.length > 0) {
    cultureTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        setCultureTab(tab.getAttribute('data-culture-tab'));
      });

      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const delta = e.key === 'ArrowRight' ? 1 : -1;
          const nextTab = cultureTabs[(idx + delta + cultureTabs.length) % cultureTabs.length];
          if (nextTab) {
            setCultureTab(nextTab.getAttribute('data-culture-tab'));
            nextTab.focus();
          }
        }
      });
    });

    setCultureTab(cultureHubCard?.getAttribute('data-active-tab') || 'feed');
  }

  /* ------------------------------------------------------------------------
     7. Global Keyboard Shortcuts (Nav Dropdown + PATCH Drawer + Modals)
     ------------------------------------------------------------------------ */
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModals.size === 0) {
      if (patchDrawerOpen) {
        closePatchDrawer(true);
        return;
      }
      if (isNavMenuOpen()) {
        closeNavMenu(true);
        return;
      }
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
      }
      if (wasGardenOpen) {
        resetGardenInterval();
      }
    } else if (e.key === 'ArrowLeft') {
      if (activeModals.has(projectModal)) updateProjectSlide(currentSlide - 1);
      if (activeModals.has(artModal)) stepArtModal(-1);
      if (activeModals.has(gardenModal)) updateGardenFeed(currentGardenIndex - 1, true);
    } else if (e.key === 'ArrowRight') {
      if (activeModals.has(projectModal)) updateProjectSlide(currentSlide + 1);
      if (activeModals.has(artModal)) stepArtModal(1);
      if (activeModals.has(gardenModal)) updateGardenFeed(currentGardenIndex + 1, true);
    }
  });

  /* ------------------------------------------------------------------------
     8. Dedicated GROW & TECH RSS Feature Cards (1 Card Each, Shuffle + Swipe)
     ------------------------------------------------------------------------ */
  const stripHtmlToText = (html) => {
    if (!html) return '';
    let text = htmlToPlainText(html);

    text = text
      .replace(/\s*The post\s+.+?\s+(?:appeared first|first appeared)\s+on\s+[^.]+\.?/gi, '')
      .replace(/^The post\s+.+?\s+(?:is by|by)\s+[^.]+\.\s*/i, '')
      .replace(/\s*(?:Continue reading|Read more)\s*(?:»|\.{0,3}|…)?$/gi, '')
      .trim();

    return text.length > 145 ? `${text.substring(0, 145).trimEnd()}...` : text;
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

  const initCategoryRssFeeds = async () => {
    const FEED_CACHE_KEY = SITE_CONFIG.storageKeys.dailyFeed;
    const CACHE_TTL_MS = SITE_CONFIG.timings.cacheTtlMs;

    const growTrackEl = document.getElementById('grow-filmstrip-track');
    const techTrackEl = document.getElementById('tech-filmstrip-track');
    const growBadgeEl = document.getElementById('grow-source-badge');
    const techBadgeEl = document.getElementById('tech-source-badge');
    const growShuffleBtn = document.getElementById('card-grow-shuffle');
    const techShuffleBtn = document.getElementById('card-tech-shuffle');

    if (!growTrackEl && !techTrackEl) return;

    const { growFeedSources, techFeedSources, growFallbackPool, techFallbackPool } = SITE_CONFIG;

    let growPool = [...growFallbackPool];
    let techPool = [...techFallbackPool];
    let growOffset = 0;
    let techOffset = 0;

    const renderCategoryCard = (trackEl, badgeEl, pool, offset, category) => {
      if (!trackEl || !pool.length) return;
      const isTech = category === 'tech';
      const fallbackImg = isTech ? 'images/feeds/server2.jpg' : 'images/feeds/livinggarden.jpg';
      const tagClass = isTech ? 'filmstrip-tag--tech' : 'filmstrip-tag--grow';
      const thumbClass = isTech ? 'filmstrip-thumb--tech' : 'filmstrip-thumb--grow';
      const tagFallback = isTech ? 'TECH' : 'GROW';

      const idx = ((offset % pool.length) + pool.length) % pool.length;
      const item = pool[idx];

      const safeLink = escapeHtml(item.link || 'https://github.com/PaulBKeys');
      const safeTitle = escapeHtml(item.title || 'Latest Update');
      const safeDesc = escapeHtml(item.desc || `Read the full article on ${item.source || tagFallback}.`);
      const safeSource = escapeHtml(item.source || tagFallback);
      const safeImg = escapeHtml(item.img || fallbackImg);

      if (badgeEl) {
        badgeEl.textContent = `${item.source || tagFallback} (${idx + 1}/${pool.length})`;
      }

      trackEl.innerHTML = `
        <a href="${safeLink}" target="_blank" rel="noopener noreferrer" class="filmstrip-thumb ${thumbClass} filmstrip-thumb--single" role="listitem" title="[${safeSource}] ${safeTitle}">
          <span class="filmstrip-img-box">
            <img src="${safeImg}" referrerpolicy="no-referrer" alt="${safeTitle}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${fallbackImg}';">
            <span class="filmstrip-tag ${tagClass}">${safeSource}</span>
          </span>
          <span class="filmstrip-text-block">
            <span class="filmstrip-caption clamp-1">${safeTitle}</span>
            <span class="filmstrip-desc clamp-2">${safeDesc}</span>
          </span>
        </a>
      `;
    };

    const renderAllCategoryCards = () => {
      renderCategoryCard(growTrackEl, growBadgeEl, growPool, growOffset, 'grow');
      renderCategoryCard(techTrackEl, techBadgeEl, techPool, techOffset, 'tech');
    };

    if (growShuffleBtn) {
      growShuffleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        growOffset += 1;
        renderCategoryCard(growTrackEl, growBadgeEl, growPool, growOffset, 'grow');
      });
    }

    if (techShuffleBtn) {
      techShuffleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        techOffset += 1;
        renderCategoryCard(techTrackEl, techBadgeEl, techPool, techOffset, 'tech');
      });
    }

    attachTouchSwipe(
      growTrackEl,
      () => { growOffset += 1; renderCategoryCard(growTrackEl, growBadgeEl, growPool, growOffset, 'grow'); },
      () => { growOffset -= 1; renderCategoryCard(growTrackEl, growBadgeEl, growPool, growOffset, 'grow'); }
    );
    attachTouchSwipe(
      techTrackEl,
      () => { techOffset += 1; renderCategoryCard(techTrackEl, techBadgeEl, techPool, techOffset, 'tech'); },
      () => { techOffset -= 1; renderCategoryCard(techTrackEl, techBadgeEl, techPool, techOffset, 'tech'); }
    );

    let didInitialRender = false;
    try {
      const cachedRaw = localStorage.getItem(FEED_CACHE_KEY);
      if (cachedRaw) {
        const cachedObj = JSON.parse(cachedRaw);
        if (cachedObj && Array.isArray(cachedObj.items) && cachedObj.items.length > 0) {
          const cachedGrow = cachedObj.items.filter(item => item.category === 'grow');
          const cachedTech = cachedObj.items.filter(item => item.category === 'tech');
          if (cachedGrow.length) growPool = cachedGrow;
          if (cachedTech.length) techPool = cachedTech;
          renderAllCategoryCards();
          didInitialRender = true;
          if (Date.now() - cachedObj.timestamp < CACHE_TTL_MS) {
            return;
          }
        }
      }
    } catch (e) {}

    if (!didInitialRender) {
      renderAllCategoryCards();
    }

    const allSources = [...growFeedSources, ...techFeedSources];
    const fetchedLists = await Promise.all(
      allSources.map(async (src) => {
        const fallbackImg = src.category === 'tech' ? 'images/feeds/server2.jpg' : 'images/feeds/livinggarden.jpg';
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

    if (finalGrow.length > 0) growPool = finalGrow;
    if (finalTech.length > 0) techPool = finalTech;

    if (finalGrow.length > 0 || finalTech.length > 0) {
      renderAllCategoryCards();
      try {
        localStorage.setItem(FEED_CACHE_KEY, JSON.stringify({
          timestamp: Date.now(),
          items: [...growPool, ...techPool]
        }));
      } catch (e) {}
    }
  };

  initCategoryRssFeeds();

  /* ------------------------------------------------------------------------
     9. GitHub Telemetry & Repository Modal (3 Commits on Card, 10 in Modal)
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
    const commitsHtml = commitsList.slice(0, 3).map(c => {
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
            const diffDays = Math.floor((Date.now() - d.getTime()) / 86400000);
            const dateStr = diffDays <= 0
              ? 'Today'
              : diffDays === 1
                ? '1d ago'
                : diffDays < 30
                  ? `${diffDays}d ago`
                  : `${d.getMonth() + 1}/${d.getDate()}`;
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
              ytTrackThumb.src = 'images/site/HeroBan.jpg';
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
  const netTelemetryCard = document.getElementById('net-telemetry-card');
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

  const netSparklineLine = document.getElementById('net-sparkline-line');
  const netSparklineArea = document.getElementById('net-sparkline-area');
  const netSparklineReadout = document.getElementById('net-sparkline-readout');
  const pingHistory = [];

  const renderPingSparkline = (ms) => {
    if (typeof ms === 'number' && ms > 0) {
      pingHistory.push(ms);
      if (pingHistory.length > 14) pingHistory.shift();
    }
    if (!netSparklineLine || !netSparklineArea || pingHistory.length === 0) return;

    const samples = pingHistory.length === 1
      ? [Math.max(1, Math.round(pingHistory[0] * 1.06)), Math.max(1, Math.round(pingHistory[0] * 0.96)), pingHistory[0]]
      : pingHistory;
    const minVal = Math.min(...samples);
    const maxVal = Math.max(...samples);
    const span = Math.max(12, maxVal - minVal);
    const width = 240;
    const topPad = 5;
    const bottomY = 30;
    const usableH = bottomY - topPad;

    const pts = samples.map((val, idx) => {
      const x = samples.length === 1 ? width : Math.round((idx / (samples.length - 1)) * width);
      const norm = (val - minVal) / span;
      const y = Math.round(bottomY - (0.18 + norm * 0.68) * usableH);
      return `${x},${y}`;
    });

    netSparklineLine.setAttribute('points', pts.join(' '));
    netSparklineArea.setAttribute('points', `0,34 ${pts.join(' ')} ${width},34`);
    if (netSparklineReadout) {
      const latest = pingHistory[pingHistory.length - 1];
      netSparklineReadout.textContent = pingHistory.length > 1
        ? `${minVal}-${maxVal} ms`
        : `${latest} ms LIVE`;
    }
  };

  const probeEdgePing = async () => {
    if (!netPingVal) return null;
    if (!navigator.onLine) {
      netPingVal.textContent = 'OFFLINE';
      if (netSparklineReadout) netSparklineReadout.textContent = 'OFFLINE';
      return null;
    }
    const baseUrl = SITE_CONFIG.network.speedEndpoint;
    const makeNonce = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    try {
      const w0 = performance.now();
      await fetchWithTimeout(`${baseUrl}?bytes=0&nc=${makeNonce()}`, { cache: 'no-store' }, 4500);
      const warmMs = Math.max(1, Math.round(performance.now() - w0));
      const t0 = performance.now();
      await fetchWithTimeout(`${baseUrl}?bytes=0&nc=${makeNonce()}`, { cache: 'no-store' }, 4500);
      const ms = Math.max(1, Math.round(performance.now() - t0));
      netPingVal.textContent = `${ms} ms • CF EDGE`;
      if (pingHistory.length === 0) {
        renderPingSparkline(Math.min(warmMs, Math.round(ms * 1.45)));
      }
      renderPingSparkline(ms);
      return ms;
    } catch (e) {
      netPingVal.textContent = 'TIMEOUT';
      if (netSparklineReadout) netSparklineReadout.textContent = 'TIMEOUT';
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
    if (netTelemetryCard) netTelemetryCard.classList.remove('is-revealed');
    if (netIpValue) netIpValue.textContent = '•••.•••.•••.•••';
    if (netIspVal) {
      netIspVal.textContent = 'On-demand';
      netIspVal.removeAttribute('title');
    }
    if (netLocVal) {
      netLocVal.textContent = 'Masked';
      netLocVal.removeAttribute('title');
    }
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
      if (netTelemetryCard) netTelemetryCard.classList.add('is-revealed');
      netLastIp = ipData.ip;
      if (netIpValue) netIpValue.textContent = ipData.ip;
      if (netIspVal) {
        const ispText = ipData.asn ? `${ipData.isp} (${ipData.asn})` : ipData.isp;
        netIspVal.textContent = ispText;
        netIspVal.title = ispText;
      }
      if (netLocVal) {
        const locText = ipData.loc || 'Unavailable';
        netLocVal.textContent = locText;
        netLocVal.title = locText;
      }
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
      pings.forEach(p => renderPingSparkline(Math.max(1, Math.round(p))));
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
          setUplinkMeter(0, 'STANDBY', '');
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
     14. PATCH // GROW BENCH (SCROLLING CHAT THREAD + EDGE AI + SESSION LOG)
     ------------------------------------------------------------------------ */
  const growAgentForm = document.getElementById('grow-agent-form');
  const growAgentInput = document.getElementById('grow-agent-input');
  const growAgentSend = document.getElementById('grow-agent-send');
  const growAgentScreen = document.getElementById('grow-agent-screen');
  const gbClearBtn = document.getElementById('gb-clear-btn');
  const gbChipBtns = Array.from(document.querySelectorAll('.gb-chip-btn'));

  const growLogModal = document.getElementById('grow-log-modal');
  const gbModalLogList = document.getElementById('gb-modal-log-list');
  const gbLogCount = document.getElementById('gb-log-count');
  const gbLogCopyBtn = document.getElementById('gb-log-copy-btn');
  const gbLogExportBtn = document.getElementById('gb-log-export-btn');

  if (growAgentForm && growAgentInput && growAgentScreen) {
    const patchOpeners = SITE_CONFIG.patch.openers;
    const patchReplies = SITE_CONFIG.patch.replies;
    const patchEndpoint = SITE_CONFIG.patch.endpoint;
    const patchTimeoutMs = SITE_CONFIG.patch.timeoutMs || 15000;

    let lastOpenerIdx = -1;
    let lastReplyIdx = -1;
    let logCopyResetTimer = null;
    let patchBusy = false;

    const buildChipPayload = (chipKey) => {
      const todayLabel = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
      const tone = 'Keep it clean, family-friendly, short (2-3 sentences), and voiced with dry Douglas Adams / Robert Asprin (Myth-Adventures) humor.';
      const map = {
        paul: {
          label: 'About Paul',
          query: 'Tell me about Paul Keys, his background, and why a team should hire him.'
        },
        netlab: {
          label: 'Home Net Lab',
          query: 'What is in Pauls home networking lab?'
        },
        joke: {
          label: 'Tell a Joke',
          query: `Tell me a clever, clean joke or pun about anything. ${tone}`
        },
        fact: {
          label: 'Random Fact',
          query: `Tell me a genuinely surprising random fact about anything. ${tone}`
        },
        history: {
          label: 'Today in History',
          query: `Share one interesting thing that happened on ${todayLabel} in history, told like an entry from the Hitchhiker's Guide or Aahz explaining it to Skeeve. ${tone}`
        },
        shower: {
          label: 'Shower Thought',
          query: `Give me a weirdly true everyday shower thought with slightly absurd logic. ${tone}`
        }
      };
      return map[chipKey] || null;
    };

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

    const resolveLocalPatchReply = (rawQuestion) => {
      const q = rawQuestion.toLowerCase();

      if (/net\s*lab|home\s*(?:net(?:working)?\s*)?lab|managed\s*switch|vlan|topology/.test(q)) {
        return '<p><strong>HOME NET LAB:</strong> Paul is building a physical Gigabit managed-switch lab linking two wired CAT6 workstations (Paul PC &amp; Dana PC) to a 1 Gbps TEC Fiber WAN gateway.</p><p><strong>PLANNED SEGMENTS:</strong> VLAN 10 (Management <code>192.168.10.0/24</code>), VLAN 20 (Workstations <code>192.168.20.0/24</code>), and VLAN 30 (Isolated Lab/Testing <code>192.168.30.0/24</code>) with 802.1Q trunking. Click <strong>LAB SPECS &#8599;</strong> on the Home Net Lab card for the full matrix.</p>';
      }

      if (/\bpaul\b|\bhire\b|\bresume\b|\bcv\b|\bbackground\b|\bqualifications\b|\bwho built\b/.test(q)) {
        return '<p><strong>PAUL KEYS // OVERVIEW:</strong> U.S. Air Force avionics veteran (F-15/F-16 LANTIRN systems) and former Zebra Technologies enterprise Technical Support Technician, currently pursuing an A.A.S. in Computer Information Technology (Networking Concentration) at Dyersburg State Community College.</p><p><strong>STRENGTHS:</strong> Calm root-cause troubleshooting, WAN/LAN &amp; DNS diagnostics, SOP documentation, 23 Microsoft Learn modules (5 trophies), zero-framework web dev, and remote AI workflow QA. Open to IT, Networking, Hardware Support, and Technical QA roles—click <strong>RESUME &#8599;</strong> or <strong>GET IN TOUCH</strong> to connect.</p>';
      }

      if (/zebra|avionics|air\s*force|lantirn|workada|microsoft\s*learn|diesel/.test(q)) {
        return '<p><strong>FIELD &amp; TECH EXPERIENCE:</strong> Trained on F-15/F-16 LANTIRN avionics &amp; photosensor systems in the U.S. Air Force, diagnosed complex enterprise hardware/software remotely at Zebra Technologies (SLAs, log analysis, engineering bug escalations), supervised OSHA/FDA operations at Knotts Foods, and evaluates multimodal AI datasets remotely at Workada—backed by 23 Microsoft Learn modules (5 trophies).</p>';
      }

      if (/\bcontact\b|\bemail\b|\blinkedin\b|\bgithub\b|\breach\b/.test(q)) {
        return '<p><strong>DIRECT CONTACT:</strong> Email <strong>ashtreyhead@gmail.com</strong>, view the printable web resume at <strong>resume.html</strong>, or connect on LinkedIn and GitHub via the <strong>GET IN TOUCH</strong> button in the top bar.</p>';
      }

      if (/\bph\b/.test(q)) {
        return '<strong>TOMATO SOIL pH:</strong> Aim for <strong>6.2 to 6.8</strong> in garden beds or potting mix (around 6.5 keeps calcium and potassium available for healthy fruiting).';
      }

      if (/blossom\s*end\s*rot|\bber\b/.test(q)) {
        return '<strong>BLOSSOM END ROT:</strong> Usually caused by inconsistent watering blocking calcium uptake, not a lack of calcium in the soil. Keep soil moisture steady, mulch the base, and keep pH near 6.5.';
      }

      if (/\bcidr\b|\bsubnet\b/.test(q)) {
        return '<strong>QUICK CIDR CHEAT SHEET:</strong> <strong>/24</strong> = 254 hosts (255.255.255.0), <strong>/25</strong> = 126 hosts (.128), <strong>/26</strong> = 62 hosts (.192), <strong>/30</strong> = 2 usable hosts (.252, point-to-point links).';
      }

      return null;
    };

    let patchHistory = [pickRandomOpener()];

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
      gbChipBtns.forEach(btn => { btn.disabled = busy; });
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

    const renderPatchThread = (pendingQuestion = null) => {
      const turnsHtml = patchHistory.map(entry => `
        <div class="gb-turn">
          <div class="gb-prompt-echo">${escapeHtml(entry.prompt)}</div>
          <div class="gb-response-body">${entry.html}</div>
        </div>
      `).join('');

      const pendingHtml = pendingQuestion
        ? `
          <div class="gb-turn gb-turn--pending">
            <div class="gb-prompt-echo">&gt; ${escapeHtml(pendingQuestion)}</div>
            <div class="gb-response-body"><p class="gb-loading-line">Querying PATCH Edge...</p></div>
          </div>
        `
        : '';

      growAgentScreen.innerHTML = turnsHtml + pendingHtml;
      requestAnimationFrame(() => {
        growAgentScreen.scrollTop = growAgentScreen.scrollHeight;
      });
      renderPatchLogModal();
    };

    const submitPatchQuestion = async (rawQuestion, displayLabel = null) => {
      if (patchBusy) return;
      const question = String(rawQuestion || '').trim();
      if (!question) return;
      const shownQuestion = displayLabel ? String(displayLabel).trim() : question;

      const timestamp = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      const localReplyHtml = resolveLocalPatchReply(question);
      if (localReplyHtml) {
        patchHistory.push({
          isOpener: false,
          question: shownQuestion,
          prompt: `> ${shownQuestion}`,
          html: /^<p\b/i.test(localReplyHtml) ? localReplyHtml : `<p>${localReplyHtml}</p>`,
          time: timestamp
        });
        growAgentInput.value = '';
        renderPatchThread();
        return;
      }

      const historyPayload = buildEdgeHistoryPayload();
      growAgentInput.value = '';
      setPatchBusy(true);
      renderPatchThread(shownQuestion);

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
        question: shownQuestion,
        prompt: `> ${shownQuestion}`,
        html: finalHtml,
        time: timestamp
      });
      renderPatchThread();
      growAgentInput.focus();
    };

    growAgentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      submitPatchQuestion(growAgentInput.value);
    });

    gbChipBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const chipKey = btn.getAttribute('data-patch-chip');
        const payload = buildChipPayload(chipKey);
        if (payload) {
          submitPatchQuestion(payload.query, payload.label);
        }
      });
    });

    if (gbClearBtn) {
      gbClearBtn.addEventListener('click', () => {
        if (patchBusy) return;
        patchHistory = [pickRandomOpener()];
        growAgentInput.value = '';
        renderPatchThread();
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

    renderPatchThread();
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