/* =============================================================
   DevPortal · Shared JavaScript
   Progress Tracking · Search · Navigation · UI
   ============================================================= */

'use strict';

/* ── Search Data ──────────────────────────────────────────── */
const SEARCH_INDEX = [
  // LLD
  { section: 'LLD', icon: '🏗️', title: 'SOLID Principles', desc: 'SRP, OCP, LSP, ISP, DIP', url: 'lld.html#solid' },
  { section: 'LLD', icon: '🔵', title: 'Single Responsibility (SRP)', desc: 'One class, one reason to change', url: 'lld.html#srp' },
  { section: 'LLD', icon: '🟢', title: 'Open/Closed Principle', desc: 'Open for extension, closed for modification', url: 'lld.html#ocp' },
  { section: 'LLD', icon: '🟡', title: 'Liskov Substitution (LSP)', desc: 'Child class substitutes parent seamlessly', url: 'lld.html#lsp' },
  { section: 'LLD', icon: '🟠', title: 'Interface Segregation (ISP)', desc: "Don't force clients to implement unused interfaces", url: 'lld.html#isp' },
  { section: 'LLD', icon: '🔴', title: 'Dependency Inversion (DIP)', desc: 'Depend on abstractions, not concretions', url: 'lld.html#dip' },
  { section: 'LLD', icon: '🔁', title: 'DRY Principle', desc: "Don't Repeat Yourself", url: 'lld.html#dry' },
  { section: 'LLD', icon: '💋', title: 'KISS Principle', desc: 'Keep It Simple, Stupid', url: 'lld.html#kiss' },
  { section: 'LLD', icon: '🚫', title: 'YAGNI', desc: "You Aren't Gonna Need It", url: 'lld.html#yagni' },
  { section: 'LLD', icon: '🔗', title: 'Coupling & Cohesion', desc: 'Loose coupling, high cohesion', url: 'lld.html#coupling' },
  { section: 'LLD', icon: '⚙️', title: 'Composition vs Inheritance', desc: 'Favour composition over inheritance', url: 'lld.html#composition' },
  { section: 'LLD', icon: '💉', title: 'Dependency Injection', desc: 'Constructor, setter, interface injection', url: 'lld.html#di' },
  { section: 'LLD', icon: '🧹', title: 'Clean Code', desc: 'Naming, functions, comments, formatting', url: 'lld.html#cleancode' },
  // Design Patterns
  { section: 'Patterns', icon: '🏭', title: 'Singleton Pattern', desc: 'Only one instance of a class', url: 'patterns.html#singleton' },
  { section: 'Patterns', icon: '🏭', title: 'Factory Pattern', desc: 'Create objects without specifying exact class', url: 'patterns.html#factory' },
  { section: 'Patterns', icon: '🏭', title: 'Abstract Factory', desc: 'Factory of factories', url: 'patterns.html#abstract-factory' },
  { section: 'Patterns', icon: '🏭', title: 'Builder Pattern', desc: 'Build complex objects step by step', url: 'patterns.html#builder' },
  { section: 'Patterns', icon: '🏭', title: 'Prototype Pattern', desc: 'Clone existing objects', url: 'patterns.html#prototype' },
  { section: 'Patterns', icon: '🔌', title: 'Adapter Pattern', desc: 'Make incompatible interfaces compatible', url: 'patterns.html#adapter' },
  { section: 'Patterns', icon: '🎨', title: 'Decorator Pattern', desc: 'Add responsibilities to objects dynamically', url: 'patterns.html#decorator' },
  { section: 'Patterns', icon: '🏠', title: 'Facade Pattern', desc: 'Simplified interface to complex subsystem', url: 'patterns.html#facade' },
  { section: 'Patterns', icon: '🪄', title: 'Proxy Pattern', desc: 'Surrogate or placeholder for another object', url: 'patterns.html#proxy' },
  { section: 'Patterns', icon: '👁️', title: 'Observer Pattern', desc: 'Publish/Subscribe event system', url: 'patterns.html#observer' },
  { section: 'Patterns', icon: '🎯', title: 'Strategy Pattern', desc: 'Select algorithm at runtime', url: 'patterns.html#strategy' },
  { section: 'Patterns', icon: '📋', title: 'Command Pattern', desc: 'Encapsulate requests as objects', url: 'patterns.html#command' },
  { section: 'Patterns', icon: '🔄', title: 'State Pattern', desc: 'Object changes behavior when state changes', url: 'patterns.html#state' },
  // HLD
  { section: 'HLD', icon: '⚖️', title: 'Load Balancing', desc: 'Distribute traffic across multiple servers', url: 'hld.html#load-balancing' },
  { section: 'HLD', icon: '⚡', title: 'Caching', desc: 'Redis, Memcached, CDN caching strategies', url: 'hld.html#caching' },
  { section: 'HLD', icon: '📨', title: 'Message Queues', desc: 'Kafka, RabbitMQ, async communication', url: 'hld.html#queues' },
  { section: 'HLD', icon: '🔷', title: 'Microservices', desc: 'Microservices vs Monolith architecture', url: 'hld.html#microservices' },
  { section: 'HLD', icon: '📐', title: 'CAP Theorem', desc: 'Consistency, Availability, Partition tolerance', url: 'hld.html#cap' },
  { section: 'HLD', icon: '🗄️', title: 'Database Sharding', desc: 'Horizontal scaling of databases', url: 'hld.html#sharding' },
  { section: 'HLD', icon: '#️⃣', title: 'Consistent Hashing', desc: 'Distribute load with minimal reshuffling', url: 'hld.html#consistent-hashing' },
  { section: 'HLD', icon: '📺', title: 'Design YouTube', desc: 'HLD case study: YouTube/Netflix', url: 'hld.html#youtube' },
  { section: 'HLD', icon: '💬', title: 'Design WhatsApp', desc: 'HLD case study: Chat application', url: 'hld.html#whatsapp' },
  { section: 'HLD', icon: '🚗', title: 'Design Uber', desc: 'HLD case study: Ride sharing', url: 'hld.html#uber' },
  { section: 'HLD', icon: '🔗', title: 'URL Shortener', desc: 'HLD case study: URL shortening service', url: 'hld.html#url-shortener' },
  // OOPs
  { section: 'OOPs', icon: '📦', title: 'Classes & Objects', desc: 'Blueprint and instances', url: 'oops.html#classes' },
  { section: 'OOPs', icon: '🔒', title: 'Encapsulation', desc: 'Data hiding and access control', url: 'oops.html#encapsulation' },
  { section: 'OOPs', icon: '🎭', title: 'Abstraction', desc: 'Hide complexity, show essentials', url: 'oops.html#abstraction' },
  { section: 'OOPs', icon: '🧬', title: 'Inheritance', desc: 'Extend and reuse parent class', url: 'oops.html#inheritance' },
  { section: 'OOPs', icon: '🔀', title: 'Polymorphism', desc: 'Many forms, one interface', url: 'oops.html#polymorphism' },
  { section: 'OOPs', icon: '☕', title: 'JVM Internals', desc: 'Heap, Stack, Garbage Collection', url: 'oops.html#jvm' },
  // React
  { section: 'React', icon: '⚛️', title: 'useState Hook', desc: 'Local state management in functional components', url: 'react.html#usestate' },
  { section: 'React', icon: '⚛️', title: 'useEffect Hook', desc: 'Side effects and lifecycle in functions', url: 'react.html#useeffect' },
  { section: 'React', icon: '⚛️', title: 'useMemo & useCallback', desc: 'Performance optimization hooks', url: 'react.html#memo' },
  { section: 'React', icon: '⚛️', title: 'Context API', desc: 'Global state without prop drilling', url: 'react.html#context' },
  { section: 'React', icon: '⚛️', title: 'React Router', desc: 'Client-side routing', url: 'react.html#router' },
  // NodeJS
  { section: 'Node.js', icon: '🟩', title: 'Event Loop', desc: 'Non-blocking I/O explained', url: 'nodejs.html#event-loop' },
  { section: 'Node.js', icon: '🟩', title: 'Streams', desc: 'Readable, Writable, Transform streams', url: 'nodejs.html#streams' },
  { section: 'Node.js', icon: '🟩', title: 'Express.js', desc: 'Routing, middleware, REST APIs', url: 'nodejs.html#express' },
  { section: 'Node.js', icon: '🟩', title: 'Authentication', desc: 'JWT, OAuth, sessions', url: 'nodejs.html#auth' },
  // LLD Problems
  { section: 'LLD Problems', icon: '🅿️', title: 'Parking Lot System', desc: 'Multi-level parking, ticketing, payment', url: 'lld-problems.html#parking-lot' },
  { section: 'LLD Problems', icon: '⚡', title: 'LRU Cache', desc: 'Least Recently Used cache with O(1) ops', url: 'lld-problems.html#lru-cache' },
  { section: 'LLD Problems', icon: '🚦', title: 'Rate Limiter', desc: 'Token bucket, sliding window rate limiting', url: 'lld-problems.html#rate-limiter' },
  { section: 'LLD Problems', icon: '🏪', title: 'Vending Machine', desc: 'State machine: idle, selection, payment', url: 'lld-problems.html#vending-machine' },
  { section: 'LLD Problems', icon: '🛗', title: 'Elevator System', desc: 'Multi-elevator dispatch, scheduling', url: 'lld-problems.html#elevator' },
  { section: 'LLD Problems', icon: '💬', title: 'Chat Application', desc: 'WhatsApp-style 1:1 and group chat', url: 'lld-problems.html#chat-app' },
  { section: 'LLD Problems', icon: '📦', title: 'Amazon Locker', desc: 'Package delivery and pickup system', url: 'lld-problems.html#amazon-locker' },
  { section: 'LLD Problems', icon: '💸', title: 'Splitwise', desc: 'Expense splitting and settlement', url: 'lld-problems.html#splitwise' },
  { section: 'LLD Problems', icon: '🛒', title: 'Shopping Cart', desc: 'E-commerce cart with inventory', url: 'lld-problems.html#shopping-cart' },
  { section: 'LLD Problems', icon: '📚', title: 'Library Management', desc: 'Books, members, borrow/return system', url: 'lld-problems.html#library' },
  { section: 'LLD Problems', icon: '🎬', title: 'Movie Ticket Booking', desc: 'Seat selection, booking, payment', url: 'lld-problems.html#movie-booking' },
  { section: 'LLD Problems', icon: '♟️', title: 'Chess Game', desc: 'Pieces, board, move validation', url: 'lld-problems.html#chess' },
  { section: 'LLD Problems', icon: '🏧', title: 'ATM Machine', desc: 'Card auth, withdrawal, state machine', url: 'lld-problems.html#atm' },
  { section: 'LLD Problems', icon: '🐍', title: 'Snake & Ladder', desc: 'Board game design with players/dice', url: 'lld-problems.html#snake-ladder' },
  { section: 'LLD Problems', icon: '🔔', title: 'Pub-Sub System', desc: 'Event-driven publisher subscriber', url: 'lld-problems.html#pub-sub' },
  // DSA
  { section: 'DSA', icon: '📊', title: 'Sorting Algorithms', desc: 'Bubble, Selection, Insertion, Merge, Quick, Heap Sort', url: 'dsa.html#sorting' },
  { section: 'DSA', icon: '🔢', title: 'Arrays & Two Pointers', desc: 'Sliding window, two sum, trapping rain water', url: 'dsa.html#arrays' },
  { section: 'DSA', icon: '🔍', title: 'Binary Search', desc: 'Classic binary search and its variants', url: 'dsa.html#binary-search' },
  { section: 'DSA', icon: '🔗', title: 'Linked Lists', desc: 'Reversal, cycle detection, merge sort', url: 'dsa.html#linked-lists' },
  { section: 'DSA', icon: '📚', title: 'Stack & Queue', desc: 'Monotonic stack, deque, sliding window max', url: 'dsa.html#stack-queue' },
  { section: 'DSA', icon: '🌳', title: 'Trees & BST', desc: 'Traversals, LCA, diameter, balanced BST', url: 'dsa.html#trees' },
  { section: 'DSA', icon: '🕸️', title: 'Graphs', desc: 'BFS, DFS, Dijkstra, Topological Sort', url: 'dsa.html#graphs' },
  { section: 'DSA', icon: '💎', title: 'Dynamic Programming', desc: 'Knapsack, LCS, LIS, DP patterns', url: 'dsa.html#dp' },
  { section: 'DSA', icon: '🔙', title: 'Recursion & Backtracking', desc: 'N-Queens, Subsets, Permutations', url: 'dsa.html#backtracking' },
  { section: 'DSA', icon: '🏔️', title: 'Heaps & Priority Queue', desc: 'Min/Max heap, K-th largest, merge K lists', url: 'dsa.html#heaps' },
  { section: 'DSA', icon: '#️⃣', title: 'Hash Maps & Sets', desc: 'Anagram, frequency counter, sliding window', url: 'dsa.html#hashmaps' },
  { section: 'DSA', icon: '🔤', title: 'Strings', desc: 'KMP, palindrome, string manipulation', url: 'dsa.html#strings' },
];

/* ── Progress Tracking ────────────────────────────────────── */
const Progress = {
  KEY_PREFIX: 'devportal_progress_',

  get(section) {
    try {
      return JSON.parse(localStorage.getItem(this.KEY_PREFIX + section) || '{}');
    } catch { return {}; }
  },

  save(section, data) {
    localStorage.setItem(this.KEY_PREFIX + section, JSON.stringify(data));
  },

  toggle(section, topicId) {
    const data = this.get(section);
    if (data[topicId]) {
      delete data[topicId];
    } else {
      data[topicId] = Date.now();
    }
    this.save(section, data);
    return !!data[topicId];
  },

  isComplete(section, topicId) {
    return !!this.get(section)[topicId];
  },

  getPercent(section, total) {
    const count = Object.keys(this.get(section)).length;
    return total > 0 ? Math.round((count / total) * 100) : 0;
  },

  getCount(section) {
    return Object.keys(this.get(section)).length;
  },

  // Get overall stats across all sections
  getOverall() {
    const sections = {
      lld: { total: 13 }, patterns: { total: 13 },
      hld: { total: 11 }, oops: { total: 8 },
      react: { total: 8 }, nodejs: { total: 8 },
      'lld-problems': { total: 15 }, dsa: { total: 12 }
    };
    let totalDone = 0, totalTopics = 0;
    for (const [key, val] of Object.entries(sections)) {
      const done = this.getCount(key);
      totalDone += done;
      totalTopics += val.total;
      sections[key].done = done;
      sections[key].percent = this.getPercent(key, val.total);
    }
    return { sections, totalDone, totalTopics, percent: Math.round(totalDone / totalTopics * 100) };
  }
};

/* ── UI: Sidebar Checkboxes ───────────────────────────────── */
function initCheckboxes(section) {
  const checkboxes = document.querySelectorAll('.sidebar-check[data-topic]');
  checkboxes.forEach(cb => {
    const topicId = cb.dataset.topic;
    const isDone = Progress.isComplete(section, topicId);
    updateCheckUI(cb, isDone);
    cb.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const done = Progress.toggle(section, topicId);
      updateCheckUI(cb, done);
      // update sidebar item
      const sidebarItem = cb.closest('.sidebar-item');
      if (sidebarItem) sidebarItem.classList.toggle('done', done);
      // update content button
      const contentBtn = document.querySelector(`.topic-check-btn[data-topic="${topicId}"]`);
      if (contentBtn) updateContentBtn(contentBtn, done);
      updateProgressBar(section);
    });
    const sidebarItem = cb.closest('.sidebar-item');
    if (sidebarItem && isDone) sidebarItem.classList.add('done');
  });

  // Content check buttons
  const contentBtns = document.querySelectorAll('.topic-check-btn[data-topic]');
  contentBtns.forEach(btn => {
    const topicId = btn.dataset.topic;
    const isDone = Progress.isComplete(section, topicId);
    updateContentBtn(btn, isDone);
    btn.addEventListener('click', () => {
      const done = Progress.toggle(section, topicId);
      updateContentBtn(btn, done);
      // update sidebar checkbox
      const cb = document.querySelector(`.sidebar-check[data-topic="${topicId}"]`);
      if (cb) {
        updateCheckUI(cb, done);
        cb.closest('.sidebar-item')?.classList.toggle('done', done);
      }
      updateProgressBar(section);
      if (done) showToast('✓ Topic marked complete!');
    });
  });

  updateProgressBar(section);
}

function updateCheckUI(el, done) {
  el.textContent = done ? '✓' : '';
  el.classList.toggle('checked', done);
}

function updateContentBtn(btn, done) {
  btn.textContent = done ? '✓ Done' : 'Mark Done';
  btn.classList.toggle('done', done);
}

function updateProgressBar(section) {
  const total = document.querySelectorAll('.sidebar-check[data-topic]').length;
  const percent = Progress.getPercent(section, total);
  const fill = document.querySelector('.progress-fill');
  const pct = document.querySelector('.progress-pct');
  if (fill) fill.style.width = percent + '%';
  if (pct) pct.textContent = percent + '%';
}

/* ── Toast Notification ───────────────────────────────────── */
function showToast(msg) {
  const t = document.createElement('div');
  t.style.cssText = `
    position:fixed; bottom:24px; right:24px; z-index:9999;
    background:#131726; border:1px solid #38f0c0;
    color:#38f0c0; padding:10px 20px; border-radius:8px;
    font-size:13px; font-family:'Space Mono',monospace;
    box-shadow:0 8px 24px rgba(0,0,0,0.4);
    animation:fadeUp 0.3s ease;
  `;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
}

/* ── Search ───────────────────────────────────────────────── */
function initSearch() {
  const overlay = document.getElementById('searchOverlay');
  const input   = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  if (!overlay) return;

  function open() { overlay.classList.add('open'); input?.focus(); render(''); }
  function close() { overlay.classList.remove('open'); }

  document.querySelectorAll('.search-btn').forEach(b => b.addEventListener('click', open));
  document.getElementById('searchClose')?.addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); open(); }
    if (e.key === 'Escape') close();
  });

  input?.addEventListener('input', () => render(input.value.trim().toLowerCase()));

  function render(q) {
    if (!results) return;
    const filtered = q
      ? SEARCH_INDEX.filter(r =>
          r.title.toLowerCase().includes(q) ||
          r.desc.toLowerCase().includes(q) ||
          r.section.toLowerCase().includes(q))
      : SEARCH_INDEX.slice(0, 8);

    if (!filtered.length) {
      results.innerHTML = `<div class="search-empty">No results for "${q}"</div>`;
      return;
    }
    results.innerHTML = filtered.map(r => `
      <a class="search-result" href="${r.url}">
        <span class="sr-icon">${r.icon}</span>
        <div>
          <div class="sr-section">${r.section}</div>
          <div class="sr-title">${highlight(r.title, q)}</div>
          <div class="sr-desc">${r.desc}</div>
        </div>
      </a>
    `).join('');
  }

  function highlight(str, q) {
    if (!q) return str;
    const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return str.replace(re, '<mark style="background:rgba(79,142,247,0.25);color:#dce4f5;border-radius:2px;">$1</mark>');
  }
}

/* ── Sidebar Active State ─────────────────────────────────── */
function initSidebarActive() {
  const items = document.querySelectorAll('.sidebar-item[href]');
  const sections = [];
  items.forEach(item => {
    const id = item.getAttribute('href')?.replace('#', '');
    if (id) sections.push({ el: document.getElementById(id), item });
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        items.forEach(i => i.classList.remove('active'));
        const found = sections.find(s => s.el === entry.target);
        if (found) found.item.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -60% 0px' });

  sections.forEach(s => { if (s.el) observer.observe(s.el); });
}

/* ── Mobile Sidebar Toggle ────────────────────────────────── */
function initMobileSidebar() {
  const ham   = document.querySelector('.hamburger');
  const sb    = document.querySelector('.sidebar');
  const ov    = document.querySelector('.sidebar-overlay');

  if (!ham || !sb) return;

  function open() { sb.classList.add('open'); ov?.classList.add('open'); }
  function close() { sb.classList.remove('open'); ov?.classList.remove('open'); }

  ham.addEventListener('click', () => sb.classList.contains('open') ? close() : open());
  ov?.addEventListener('click', close);
  sb.querySelectorAll('.sidebar-item').forEach(i => i.addEventListener('click', close));
}

/* ── Active Nav Link ──────────────────────────────────────── */
function setActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    const matches = path.endsWith(href) || (href !== 'index.html' && path.includes(href.replace('.html', '')));
    a.classList.toggle('active', matches);
  });
}

/* ── Home Page: Topic Cards Progress ─────────────────────── */
function initHomeProgress() {
  const cards = document.querySelectorAll('.topic-card[data-section]');
  cards.forEach(card => {
    const section = card.dataset.section;
    const total = parseInt(card.dataset.total || '0');
    const percent = Progress.getPercent(section, total);
    const fill = card.querySelector('.tc-progress-fill');
    const label = card.querySelector('.tc-count');
    const done = Progress.getCount(section);
    if (fill) fill.style.width = percent + '%';
    if (label) label.textContent = `${done}/${total} topics`;
  });

  // Overall stats
  const overall = Progress.getOverall();
  const el = document.getElementById('overallProgress');
  if (el) {
    el.querySelector('.progress-fill').style.width = overall.percent + '%';
    const num = el.querySelector('.overall-num');
    if (num) num.textContent = overall.percent + '%';
  }
  const totalEl = document.getElementById('totalTopics');
  if (totalEl) totalEl.textContent = overall.totalDone + ' / ' + overall.totalTopics;
}

/* ── Smooth Scroll for anchor links ──────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ── Code Copy Button ─────────────────────────────────────── */
function initCodeCopy() {
  document.querySelectorAll('.code-wrap').forEach(wrap => {
    const btn = document.createElement('button');
    btn.textContent = 'Copy';
    btn.style.cssText = `
      background:rgba(79,142,247,0.1); border:1px solid rgba(79,142,247,0.2);
      color:#7a8aaa; padding:2px 10px; border-radius:4px; cursor:pointer;
      font-size:11px; font-family:'Space Mono',monospace; transition:all 0.2s;
    `;
    btn.addEventListener('click', () => {
      const code = wrap.querySelector('.code-block')?.textContent || '';
      navigator.clipboard.writeText(code).then(() => {
        btn.textContent = 'Copied!';
        btn.style.color = '#38f0c0';
        setTimeout(() => { btn.textContent = 'Copy'; btn.style.color = '#7a8aaa'; }, 2000);
      });
    });
    const header = wrap.querySelector('.code-header');
    if (header) header.appendChild(btn);
  });
}

/* ── Init All ─────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initSearch();
  initMobileSidebar();
  initSmoothScroll();
  initCodeCopy();
  if (document.querySelector('.topic-card')) initHomeProgress();
  if (document.querySelector('.sidebar-check')) {
    const section = document.body.dataset.section || 'lld';
    initCheckboxes(section);
    initSidebarActive();
  }
});
