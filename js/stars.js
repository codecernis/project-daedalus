// Quiet stars behind the whole page. Nearer ones drift faster as you scroll.
import { animate, prefersReducedMotion } from './loop.js';

const STARS = 170;

export function startStars() {
  const canvas = document.getElementById('stars');
  const ctx = canvas.getContext('2d');
  let width, height, color;
  let time = 0;

  const stars = Array.from({ length: STARS }, () => ({
    x: Math.random(),
    y: Math.random(),
    near: Math.random() ** 2 * 0.9 + 0.1,
    twinkle: Math.random() * Math.PI * 2,
  }));

  function resize() {
    const density = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * density;
    canvas.height = height * density;
    ctx.setTransform(density, 0, 0, density, 0, 0);
  }

  function readColor() {
    color = getComputedStyle(document.body).getPropertyValue('--star-rgb').trim();
  }

  resize();
  readColor();

  const loop = animate((delta) => {
    ctx.clearRect(0, 0, width, height);
    time += delta;
    const scrolled = prefersReducedMotion() ? 0 : window.scrollY;
    for (const { x, y, near, twinkle } of stars) {
      const left = (x * width + time * near * 0.05) % width;
      const top = (((y * height - scrolled * near * 0.25) % height) + height) % height;
      const brightness = (0.25 + 0.45 * near) * (0.75 + 0.25 * Math.sin(time * 0.02 + twinkle));
      ctx.beginPath();
      ctx.arc(left, top, near * 1.5 + 0.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color}, ${brightness})`;
      ctx.fill();
    }
  });

  window.addEventListener('resize', () => { resize(); loop.redraw(); });
  document.addEventListener('themechange', () => { readColor(); loop.redraw(); });
}
