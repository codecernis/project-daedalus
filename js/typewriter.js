import { prefersReducedMotion } from './loop.js';

export function startTypewriter() {
  if (prefersReducedMotion()) return;

  const tagline = document.getElementById('typed-text');
  const text = tagline.textContent;
  let typed = 0;

  // The rest of the line keeps its place while it waits, so nothing moves around it.
  const done = document.createElement('span');
  const waiting = document.createElement('span');
  waiting.className = 'untyped';
  tagline.setAttribute('aria-label', text);
  tagline.replaceChildren(done, waiting);

  function type() {
    done.textContent = text.slice(0, ++typed);
    waiting.textContent = text.slice(typed);
    if (typed < text.length) setTimeout(type, 100);
  }

  type();
}
