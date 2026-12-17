import { prefersReducedMotion } from './loop.js';

export function startTypewriter() {
  if (prefersReducedMotion()) return;

  const tagline = document.getElementById('typed-text');
  const text = tagline.textContent;
  let typed = 0;

  function type() {
    tagline.textContent = text.slice(0, ++typed);
    if (typed < text.length) setTimeout(type, 100);
  }

  type();
}
