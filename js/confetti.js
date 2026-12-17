// You didn't see this.
import { prefersReducedMotion } from './loop.js';

const SECRET = 'hello';
const PIECES = 150;
const COLORS = ['#f5e0dc', '#f2cdcd', '#f5c2e7', '#cba6f7', '#f38ba8', '#fab387',
  '#f9e2af', '#a6e3a1', '#94e2d5', '#89dceb', '#89b4fa', '#b4befe'];

export function startConfetti() {
  let typed = '';
  document.addEventListener('keydown', (e) => {
    typed = (typed + e.key).slice(-SECRET.length);
    if (typed !== SECRET) return;
    typed = '';
    if (!prefersReducedMotion()) launch();
  });
}

function launch() {
  for (let i = 0; i < PIECES; i++) {
    const piece = document.createElement('div');
    Object.assign(piece.style, {
      position: 'fixed',
      width: Math.random() * 10 + 5 + 'px',
      height: Math.random() * 10 + 5 + 'px',
      backgroundColor: COLORS[Math.floor(Math.random() * COLORS.length)],
      left: Math.random() * 100 + 'vw',
      top: '-20px',
      borderRadius: Math.random() > 0.5 ? '50%' : '2px',
      zIndex: '9999',
      pointerEvents: 'none',
    });
    document.body.appendChild(piece);
    drop(piece);
  }
}

function drop(piece) {
  const duration = Math.random() * 2000 + 2000;
  const spin = Math.random() * 720 - 360;
  const drift = Math.random() * 200 - 100;
  const start = Date.now() + Math.random() * 1000;

  function update() {
    const progress = (Date.now() - start) / duration;
    if (progress >= 1) {
      piece.remove();
      return;
    }
    if (progress >= 0) {
      const x = Math.sin(progress * Math.PI * 2) * drift;
      const y = progress * (window.innerHeight + 40);
      const fade = progress > 0.7 ? 1 - (progress - 0.7) / 0.3 : 1;
      piece.style.transform = `translateX(${x}px) translateY(${y}px) rotate(${progress * spin}deg)`;
      piece.style.opacity = fade * (Math.random() * 0.3 + 0.7);
    }
    requestAnimationFrame(update);
  }

  update();
}
