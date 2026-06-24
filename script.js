/* ===================================================
   B-MAX SITES — script.js
   Premium Interactions & Animations
=================================================== */

'use strict';

// ── CUSTOM CURSOR ────────────────────────────────
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;
  if (window.matchMedia('(pointer: coarse)').matches) {
    cursor.style.display = 'none';
    follower.style.display = 'none';
    document.body.style.cursor = 'auto';
    return;
  }
  let mx = 0, my = 0, fx = 0, fy = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });
  (function animateFollower() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(animateFollower);
  })();
})();

// ── NAVBAR SCROLL ────────────────────────────────
(function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 60);
    lastY = y;
  }, { passive: true });
})();

// ── MOBILE MENU ──────────────────────────────────
(function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// ── HERO PARTICLE CANVAS ─────────────────────────
(function initParticles() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  const COUNT = 80;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.5 - 0.1,
      alpha: Math.random() * 0.5 + 0.1,
      life: Math.random()
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life += 0.003;
      if (p.life > 1 || p.y < -10) {
        particles[i] = createParticle();
        particles[i].y = H + 5;
        return;
      }
      const alpha = p.alpha * Math.sin(p.life * Math.PI);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fill();
    });

    // Connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 100) {
          const alpha = (1 - d / 100) * 0.08;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  init();
  draw();
  window.addEventListener('resize', init, { passive: true });
})();

// ── PARALLAX HERO ────────────────────────────────
(function initParallax() {
  const mountains = document.querySelector('.hero-mountains');
  const glow = document.querySelector('.hero-glow');
  if (!mountains) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    mountains.style.transform = `translateY(${y * 0.3}px)`;
    if (glow) glow.style.transform = `translate(-50%, calc(-50% + ${y * 0.15}px))`;
  }, { passive: true });
})();

// ── SCROLL REVEAL ────────────────────────────────
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
})();

// ── COUNTER ANIMATION ────────────────────────────
(function initCounters() {
  function animateCount(el, target, prefix, suffix, isFloat) {
    const duration = 1800;
    const start = performance.now();
    function update(now) {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const val = isFloat
        ? (ease * target).toFixed(1)
        : Math.floor(ease * target);
      el.textContent = prefix + val + suffix;
      if (t < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const counters = document.querySelectorAll('.stat-number, .asc-value');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.target || el.dataset.count || 0);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const isFloat = String(target).includes('.');
      animateCount(el, target, prefix, suffix, isFloat);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => obs.observe(el));
})();

// ── PORTFOLIO FILTER ─────────────────────────────
(function initPortfolioFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const cat = card.dataset.category;
        const show = filter === 'all' || cat === filter;
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        if (show) {
          card.classList.remove('hidden');
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          setTimeout(() => card.classList.add('hidden'), 300);
        }
      });
    });
  });

  // Init transitions on cards
  cards.forEach(c => {
    c.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    c.style.opacity = '1';
  });
})();

// ── ADMIN AREA ───────────────────────────────────
(function initAdmin() {
  const overlay = document.getElementById('adminOverlay');
  const loginView = document.getElementById('adminLogin');
  const dashView = document.getElementById('adminDashboard');
  const loginBtn = document.getElementById('adminLoginBtn');
  const closeBtn = document.getElementById('adminCloseBtn');
  const logoutBtn = document.getElementById('adminLogoutBtn');
  const userInput = document.getElementById('adminUser');
  const passInput = document.getElementById('adminPass');
  const errEl = document.getElementById('adminError');
  const navItems = document.querySelectorAll('.admin-nav-item');
  const titleEl = document.getElementById('adminPanelTitle');

  const CREDENTIALS = { user: 'BMAXSITES', pass: 'SCPHANZEN' };

  // Expose open function globally for URL routing
  window._bmaxAdminOpen = function () {
    overlay.style.display = 'flex';
    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.add('active');
    loginView.style.display = '';
    dashView.hidden = true;
  };

  // Route: check hash or path
  function checkRoute() {
    if (window.location.hash === '#admin' || window.location.pathname.endsWith('/admin')) {
      window._bmaxAdminOpen();
    }
  }
  checkRoute();
  window.addEventListener('hashchange', checkRoute);

  if (closeBtn) {
    closeBtn.addEventListener('click', closeAdmin);
  }
  if (logoutBtn) {
    logoutBtn.addEventListener('click', closeAdmin);
  }

  function closeAdmin() {
    overlay.style.display = 'none';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('active');
    if (window.location.hash === '#admin') history.pushState('', '', window.location.pathname);
    if (errEl) errEl.textContent = '';
    if (userInput) userInput.value = '';
    if (passInput) passInput.value = '';
  }

  if (loginBtn) {
    loginBtn.addEventListener('click', attemptLogin);
  }
  [userInput, passInput].forEach(el => {
    if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') attemptLogin(); });
  });

  function attemptLogin() {
    if (!userInput || !passInput) return;
    const u = userInput.value.trim();
    const p = passInput.value.trim();
    if (u === CREDENTIALS.user && p === CREDENTIALS.pass) {
      loginView.style.display = 'none';
      dashView.hidden = false;
      if (errEl) errEl.textContent = '';
    } else {
      if (errEl) {
        errEl.textContent = 'Usuário ou senha incorretos.';
        errEl.style.animation = 'none';
        void errEl.offsetWidth;
        errEl.style.animation = 'fadeUp 0.3s ease';
      }
      if (passInput) { passInput.value = ''; passInput.focus(); }
    }
  }

  // Panel navigation
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      const panel = item.dataset.panel;
      if (titleEl) titleEl.textContent = item.textContent.trim();
      document.querySelectorAll('.admin-panel').forEach(p => p.classList.add('hidden'));
      const target = document.getElementById('panel-' + panel);
      if (target) {
        target.classList.remove('hidden');
        // Trigger counters in admin panels
        target.querySelectorAll('.asc-value').forEach(el => {
          el.dispatchEvent(new Event('intersect'));
        });
      }
    });
  });

  // Admin counter re-trigger when dashboard opens
  if (dashView) {
    const dashObserver = new MutationObserver(() => {
      if (!dashView.hidden) {
        const counters = dashView.querySelectorAll('.asc-value[data-count]');
        counters.forEach(el => {
          const target = parseFloat(el.dataset.count || 0);
          const isFloat = String(target).includes('.');
          animateAdminCount(el, target, isFloat);
        });
      }
    });
    dashObserver.observe(dashView, { attributes: true, attributeFilter: ['hidden'] });
  }

  function animateAdminCount(el, target, isFloat) {
    const duration = 1400;
    const start = performance.now();
    function update(now) {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = isFloat ? (ease * target).toFixed(1) : Math.floor(ease * target);
      if (t < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }
})();

// ── SMOOTH SCROLL ────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href').slice(1);
    if (!id || id === 'admin') return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 80;
    const top = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ── NAVBAR ACTIVE LINK HIGHLIGHT ─────────────────
(function initActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  const navH = 100;

  function update() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - navH) current = sec.id;
    });
    links.forEach(link => {
      const href = link.getAttribute('href').slice(1);
      link.style.color = href === current ? 'var(--white)' : '';
    });
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// ── CARD TILT EFFECT ─────────────────────────────
(function initTilt() {
  document.querySelectorAll('.portfolio-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-8px) scale(1.01) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// ── EASTER EGG — console message ─────────────────
console.log(
  '%c⛰ B-MAX SITES\n%cConstruímos projetos que chegam ao topo.\n%cwww.bmaxsites.top',
  'font-size:20px;font-weight:900;color:#fff;',
  'color:#aaa;font-size:13px;',
  'color:#555;font-size:11px;'
);
