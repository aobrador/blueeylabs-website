const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// ── Mobile menu ──
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }));
}

// ── Mark the current section in the menu ──
const pageName = (path) => (path.split('/').filter(Boolean).pop() || 'index').replace(/\.html$/, '');
const currentPage = document.body.dataset.nav || pageName(window.location.pathname);
document.querySelectorAll('.nav-links a').forEach(link => {
  if (pageName(link.getAttribute('href')) === currentPage) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});

// ── Trading cards tilt toward the pointer and catch the light ──
if (canHover && !reduceMotion) {
  document.querySelectorAll('.tcard').forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', ((nx - 0.5) * 16).toFixed(2) + 'deg');
      card.style.setProperty('--rx', ((0.5 - ny) * 12).toFixed(2) + 'deg');
      card.style.setProperty('--hx', (nx * 100).toFixed(1) + '%');
      card.style.setProperty('--hy', (ny * 100).toFixed(1) + '%');
      card.style.setProperty('--holo', 1);
    });
    card.addEventListener('pointerleave', () => {
      ['--rx', '--ry', '--hx', '--hy', '--holo'].forEach(v => card.style.removeProperty(v));
    });
  });
}

// ── Light and dark mode: follows the device until you pick one ──
const root = document.documentElement;
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;
const toggle = document.querySelector('.theme-toggle');
const labelToggle = () => toggle && toggle.setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode');
labelToggle();
systemDark.addEventListener('change', labelToggle);
if (toggle) {
  toggle.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      labelToggle();
    };
    if (document.startViewTransition && !reduceMotion) {
      const r = toggle.getBoundingClientRect();
      root.style.setProperty('--wx', (r.left + r.width / 2) + 'px');
      root.style.setProperty('--wy', (r.top + r.height / 2) + 'px');
      root.classList.add('theme-swap');
      document.startViewTransition(apply).finished.finally(() => root.classList.remove('theme-swap'));
    } else apply();
  });
}

// ── Headlines that type themselves (text is in the HTML, so it reads fine without JS) ──
document.querySelectorAll('[data-type]').forEach(el => {
  const full = el.textContent;
  if (reduceMotion) return;
  el.setAttribute('aria-label', full);
  el.textContent = '';
  const typed = document.createElement('span');
  const caret = document.createElement('span');
  const ghost = document.createElement('span');
  typed.setAttribute('aria-hidden', 'true');
  ghost.setAttribute('aria-hidden', 'true');
  caret.className = 'caret';
  ghost.style.visibility = 'hidden';
  ghost.textContent = full;
  el.append(typed, caret, ghost);
  let i = 0;
  const speed = Number(el.dataset.typeSpeed) || 48;
  const step = () => {
    i++;
    typed.textContent = full.slice(0, i);
    ghost.textContent = full.slice(i);
    if (i < full.length) {
      const ch = full[i - 1];
      setTimeout(step, ch === '.' ? speed * 7 : ch === ' ' ? speed * 1.4 : speed);
    } else {
      setTimeout(() => caret.classList.add('done'), 2400);
    }
  };
  setTimeout(step, Number(el.dataset.typeDelay) || 350);
});

// ── Sections slide in once as you scroll ──
const reveals = document.querySelectorAll('[data-reveal]');
if (!reduceMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add('in'));
}

// ── Money figures count up when they come into view ──
document.querySelectorAll('[data-count]').forEach(el => {
  const target = parseFloat(el.dataset.count);
  if (reduceMotion || !('IntersectionObserver' in window)) return;
  const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  el.textContent = fmt(0);
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.6 });
  io.observe(el);
});

// ── Scroll progress bar and nav shadow (from the old site) ──
const bar = document.createElement('div');
bar.id = 'scroll-progress';
bar.setAttribute('aria-hidden', 'true');
document.body.prepend(bar);
const siteNav = document.querySelector('nav');
const onScroll = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
  if (siteNav) siteNav.classList.toggle('scrolled', window.scrollY > 10);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ── Rotating typewriter: types a phrase, deletes it, types the next ──
document.querySelectorAll('[data-rotate]').forEach(el => {
  const words = el.dataset.rotate.split('|');
  if (reduceMotion || words.length < 2) return;
  const parent = el.closest('h1, h2, p');
  if (parent) parent.setAttribute('aria-label', parent.textContent.trim());
  el.setAttribute('aria-hidden', 'true');
  const caret = document.createElement('span');
  caret.className = 'caret';
  caret.setAttribute('aria-hidden', 'true');
  el.after(caret);
  let w = 0, c = words[0].length, deleting = false;
  const tick = () => {
    const word = words[w];
    el.textContent = word.slice(0, c);
    if (!deleting && c === word.length) { deleting = true; return setTimeout(tick, 2200); }
    if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; return setTimeout(tick, 300); }
    c += deleting ? -1 : 1;
    setTimeout(tick, deleting ? 34 : 75);
  };
  setTimeout(tick, 1800);
});

// ── The card hand drifts with the cursor (from the old site's hero) ──
if (canHover && !reduceMotion) {
  document.querySelectorAll('.hero').forEach(hero => {
    const hand = hero.querySelector('.hand');
    if (!hand) return;
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      hand.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hand.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    hero.addEventListener('pointerleave', () => { hand.style.setProperty('--px', 0); hand.style.setProperty('--py', 0); });
  });
}
