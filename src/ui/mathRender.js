/**
 * EconLab Micro — Safe KaTeX Rendering Helper
 * Renders LaTeX delimiters ($...$, $$...$$, \(...\), \[...\]) dynamically
 * and queues a re-render if KaTeX deferred scripts are still loading.
 */

const DELIMITERS = [
  { left: '$$', right: '$$', display: true },
  { left: '\\[', right: '\\]', display: true },
  { left: '$', right: '$', display: false },
  { left: '\\(', right: '\\)', display: false },
];

const pendingContainers = new Set();
let retryTimer = null;

function flushPending() {
  if (typeof window.renderMathInElement !== 'function') return;
  for (const el of pendingContainers) {
    if (el && el.isConnected) {
      try {
        window.renderMathInElement(el, {
          delimiters: DELIMITERS,
          throwOnError: false,
          strict: false,
        });
      } catch {
        // Leave original LaTeX readable on unexpected parse edge
      }
    }
  }
  pendingContainers.clear();
  if (retryTimer) {
    clearInterval(retryTimer);
    retryTimer = null;
  }
}

export function renderMath(container) {
  if (!container) return;
  if (typeof window.renderMathInElement === 'function') {
    try {
      window.renderMathInElement(container, {
        delimiters: DELIMITERS,
        throwOnError: false,
        strict: false,
      });
    } catch {
      // Graceful fallback
    }
    return;
  }

  pendingContainers.add(container);
  if (!retryTimer) {
    let attempts = 0;
    retryTimer = setInterval(() => {
      attempts += 1;
      if (typeof window.renderMathInElement === 'function') {
        flushPending();
      } else if (attempts > 40) {
        clearInterval(retryTimer);
        retryTimer = null;
      }
    }, 150);
  }
}

export function renderTexInline(texString) {
  if (typeof window.katex !== 'undefined') {
    try {
      return window.katex.renderToString(texString, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return texString;
    }
  }
  return `$${texString}$`;
}
