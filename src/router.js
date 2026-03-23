// ============================================
// EchoLearn — SPA Router (Hash-based)
// ============================================

import { animatePageOut, animatePageIn } from './utils/animations.js';

const routes = {};
let currentPage = null;

export function registerRoute(path, handler) {
  routes[path] = handler;
}

export function navigate(path) {
  window.location.hash = path;
}

async function handleRoute() {
  const fullHash = window.location.hash.slice(1) || '/';
  const [hash, queryString] = fullHash.split('?');
  const queryParams = new URLSearchParams(queryString);
  const app = document.getElementById('app');

  // Parse route
  let matchedRoute = null;
  let params = {};

  // Try exact match first
  if (routes[hash]) {
    matchedRoute = routes[hash];
  } else {
    // Try pattern matching
    for (const [pattern, handler] of Object.entries(routes)) {
      const patternParts = pattern.split('/');
      const hashParts = hash.split('/');

      if (patternParts.length === hashParts.length) {
        let match = true;
        const tmpParams = {};

        for (let i = 0; i < patternParts.length; i++) {
          if (patternParts[i].startsWith(':')) {
            tmpParams[patternParts[i].slice(1)] = decodeURIComponent(hashParts[i]);
          } else if (patternParts[i] !== hashParts[i]) {
            match = false;
            break;
          }
        }

        if (match) {
          matchedRoute = handler;
          params = tmpParams;
          break;
        }
      }
    }
  }

  if (!matchedRoute) {
    matchedRoute = routes['/'] || (() => '<h1>404</h1>');
  }

  // Animate out current page
  if (currentPage) {
    await animatePageOut(app);
  }

  // Toggle global neural particles automatically
  const globalParticles = document.getElementById('global-particles');
  if (globalParticles) {
    globalParticles.style.display = (hash === '' || hash === '/') ? 'none' : 'block';
  }

  // Render new page
  const content = await matchedRoute(params, queryParams);
  if (typeof content === 'string') {
    app.innerHTML = content;
  }

  // Animate in new page
  await animatePageIn(app);
  currentPage = hash;

  // Scroll to top or specific element if query param exists
  const scrollTarget = queryParams.get('scroll');
  if (scrollTarget) {
    setTimeout(() => {
      const el = document.getElementById(scrollTarget);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 500); // Wait for animations
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}
