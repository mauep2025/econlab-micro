/**
 * EconLab Micro — Main Application Bootstrap & Hash Router
 * Hash-based routing guarantees zero 404 errors on GitHub Pages subpath hosting.
 */

import { getTheme, setTheme } from './state/storage.js';
import { renderHome } from './modules/home.js';
import { renderStudy } from './modules/study.js';
import { renderPractice } from './modules/practice.js';
import { renderExplore } from './modules/explore/explore.js';

const appEl = document.getElementById('app');
const navEl = document.getElementById('main-nav');
const themeBtn = document.getElementById('theme-toggle');
const mobileMenuBtn = document.getElementById('mobile-menu-toggle');

let currentCleanup = null;

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
}

function parseHash() {
  const raw = (window.location.hash || '#/').replace(/^#/, '');
  const [pathPart, queryPart] = raw.split('?');
  const normalized = (pathPart || '/').replace(/^\/+|\/+$/g, '');
  const route = normalized || 'home';
  const query = {};
  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    for (const [k, v] of params.entries()) {
      query[k] = v;
    }
  }
  return { route, query };
}

function updateActiveNav(route) {
  const known = ['home', 'study', 'practice', 'explore'].includes(route) ? route : 'home';
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === known);
  });
}

function closeMobileNav() {
  if (!navEl || !mobileMenuBtn) return;
  navEl.classList.remove('open');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

function navigate() {
  if (typeof currentCleanup === 'function') {
    currentCleanup();
    currentCleanup = null;
  }

  const { route, query } = parseHash();
  updateActiveNav(route);
  closeMobileNav();

  appEl.innerHTML = '';

  let cleanup = null;
  switch (route) {
    case 'study':
      cleanup = renderStudy(appEl, query);
      break;
    case 'practice':
      cleanup = renderPractice(appEl, query);
      break;
    case 'explore':
      cleanup = renderExplore(appEl, query);
      break;
    case 'home':
    default:
      cleanup = renderHome(appEl, query);
      break;
  }

  if (typeof cleanup === 'function') {
    currentCleanup = cleanup;
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

// Initialize theme
applyTheme(getTheme());

themeBtn?.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  setTheme(next);
  applyTheme(next);
});

mobileMenuBtn?.addEventListener('click', () => {
  const isOpen = navEl.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

let initialized = false;
function init() {
  if (initialized) return;
  initialized = true;
  if (!window.location.hash) {
    window.history.replaceState(null, '', '#/');
  }
  navigate();
}

window.addEventListener('hashchange', navigate);
if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
