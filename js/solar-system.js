// Draws the jobs as planets around a sun called Data, with a spaceship that
// flies to whichever one is picked.
import { animate, prefersReducedMotion } from './loop.js';
import { planetPosition, viewFor } from './orbits.js';

const SUN_RADIUS = 28;
const STARS = 70;
const TRAIL_LENGTH = 20;
const CLICK_ROOM = 20;

export function startSolarSystem(jobs, first, onPick) {
  const canvas = document.getElementById('solarCanvas');
  const ctx = canvas.getContext('2d');
  let width, height, view;
  let time = 0;
  let active = first;
  let theme;

  function resize() {
    const density = window.devicePixelRatio || 1;
    width = canvas.parentElement.clientWidth;
    height = canvas.parentElement.clientHeight;
    canvas.width = width * density;
    canvas.height = height * density;
    ctx.setTransform(density, 0, 0, density, 0, 0);
    view = viewFor(width, height);
  }

  // The canvas can't see CSS, so the theme's colours are read out for it.
  function readTheme() {
    const style = getComputedStyle(document.body);
    const value = (name) => style.getPropertyValue(name).trim();
    theme = {
      sunName: value('--sun-name'),
      ship: value('--ship'),
      star: value('--star-rgb'),
      planetEdge: value('--planet-edge'),
      names: jobs.map((job) => job.nameColor()),
    };
  }

  resize();
  readTheme();

  const stars = Array.from({ length: STARS }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: Math.random() + 0.2,
    twinkleSpeed: Math.random() * 0.02 + 0.005,
    twinkleOffset: Math.random() * Math.PI * 2,
  }));

  const positionOf = (job) => planetPosition(job, time, view);
  const ship = { ...positionOf(jobs[active]), angle: 0, trail: [], sinceTrail: 0 };

  function circle(x, y, radius, fill) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function glow(x, y, from, to, color, strength) {
    const gradient = ctx.createRadialGradient(x, y, from, x, y, to);
    gradient.addColorStop(0, `rgba(${color}, ${strength})`);
    gradient.addColorStop(1, `rgba(${color}, 0)`);
    circle(x, y, to, gradient);
  }

  function shape(points, fill) {
    ctx.beginPath();
    points.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // Names slide inwards rather than run off the edge.
  function label(text, x, y, size, fill) {
    ctx.font = `${size}px JetBrains Mono`;
    ctx.textAlign = 'center';
    ctx.fillStyle = fill;
    const half = ctx.measureText(text).width / 2 + 2;
    ctx.fillText(text, Math.max(half, Math.min(width - half, x)), y);
  }

  function drawStars() {
    for (const star of stars) {
      const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.25 + 0.3;
      circle(star.x * width, star.y * height, star.size, `rgba(${theme.star}, ${twinkle})`);
    }
  }

  function drawSun() {
    const { centerX: x, centerY: y } = view;
    const r = SUN_RADIUS;
    const pulse = Math.sin(time * 0.015) * 3;
    glow(x, y, r, r + 50 + pulse, '249, 226, 175', 0.06);
    glow(x, y, r * 0.5, r + 25 + pulse, '250, 179, 135', 0.12);
    const surface = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
    surface.addColorStop(0, '#f9e2af');
    surface.addColorStop(0.4, '#fab387');
    surface.addColorStop(1, '#e8834a');
    circle(x, y, r, surface);
    circle(x - r * 0.2, y - r * 0.2, r * 0.3, 'rgba(255, 255, 255, 0.12)');
    label('Data', x, y + r + 18, 12, theme.sunName);
  }

  function drawRing(job, isActive) {
    ctx.beginPath();
    ctx.ellipse(view.centerX, view.centerY, view.radiusX(job.ring), view.radiusY(job.ring), 0, 0, Math.PI * 2);
    ctx.strokeStyle = isActive ? `rgba(${job.color}, 0.18)` : 'rgba(88, 91, 112, 0.15)';
    ctx.lineWidth = isActive ? 1 : 0.5;
    ctx.stroke();
  }

  function drawMoon({ color, moon }, x, y) {
    const angle = time * moon.speed;
    ctx.beginPath();
    ctx.ellipse(x, y, moon.orbit, moon.orbit * 0.35, 0, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${color}, 0.12)`;
    ctx.lineWidth = 0.5;
    ctx.stroke();
    circle(x + Math.cos(angle) * moon.orbit, y + Math.sin(angle) * moon.orbit * 0.35, 2.5, `rgba(${color}, 0.4)`);
  }

  function drawPlanet({ job, index, x, y }) {
    const { color, size } = job;
    if (job.moon) drawMoon(job, x, y);

    glow(x, y, size * 0.3, size + 12 + Math.sin(time * 0.018 + index * 1.5) * 2, color, 0.15);

    const surface = ctx.createRadialGradient(
      x - size * 0.3, y - size * 0.3, size * 0.1, x + size * 0.1, y + size * 0.1, size);
    surface.addColorStop(0, `rgba(${color}, 1)`);
    surface.addColorStop(0.6, `rgba(${color}, 0.75)`);
    surface.addColorStop(1, `rgba(${color}, 0.3)`);
    circle(x, y, size, surface);
    ctx.strokeStyle = theme.planetEdge;
    ctx.lineWidth = 1;
    ctx.stroke();
    circle(x - size * 0.25, y - size * 0.25, size * 0.22, 'rgba(255, 255, 255, 0.1)');

    if (index === active) {
      ctx.beginPath();
      ctx.arc(x, y, size + 5, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${color}, 0.5)`;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    label(job.name, x, y + size + 16, 10, theme.names[index]);
  }

  // Flies towards the picked planet, then circles it. Returns whether it's still travelling.
  function moveShip(delta) {
    const { size } = jobs[active];
    const target = positionOf(jobs[active]);
    const dx = target.x - ship.x;
    const dy = target.y - ship.y;
    const distance = Math.hypot(dx, dy);

    if (distance > size + 8 && !prefersReducedMotion()) {
      const step = Math.min(distance * 0.03, 4.5) * delta;
      ship.x += (dx / distance) * step;
      ship.y += (dy / distance) * step;
      ship.angle = Math.atan2(dy, dx);
      ship.sinceTrail += delta;
      if (ship.sinceTrail >= 0.99) {
        ship.sinceTrail = 0;
        ship.trail.push({ x: ship.x, y: ship.y, age: 0 });
        if (ship.trail.length > TRAIL_LENGTH) ship.trail.shift();
      }
    } else {
      const angle = time * 0.02;
      ship.x = target.x + Math.cos(angle) * (size + 10);
      ship.y = target.y + Math.sin(angle) * (size + 10) * 0.6;
      ship.angle = angle + Math.PI * 0.5;
    }
    return distance > size + 10 && !prefersReducedMotion();
  }

  function drawShip(delta) {
    const travelling = moveShip(delta);

    ship.trail.forEach((puff, i) => {
      puff.age += delta;
      const alpha = (1 - puff.age / 45) * 0.3;
      if (alpha > 0) circle(puff.x, puff.y, 1.2 * (1 - i / ship.trail.length), `rgba(250, 179, 135, ${alpha})`);
    });

    ctx.save();
    ctx.translate(ship.x, ship.y);
    ctx.rotate(ship.angle);
    shape([[8, 0], [-4, -3.5], [-1.5, 0], [-4, 3.5]], theme.ship);
    shape([[-4, -2.5], [-6.5, 0], [-4, 2.5]], 'rgba(137, 180, 250, 0.4)');
    if (travelling) {
      const flicker = (size) => Math.random() * size;
      shape([
        [-1.5, 0],
        [-7 - flicker(4), -1.5 + flicker(3)],
        [-5 - flicker(2), 0],
        [-7 - flicker(4), 1.5 - flicker(3)],
      ], `rgba(250, 179, 135, ${0.35 + flicker(0.3)})`);
    }
    ctx.restore();
  }

  function draw(delta) {
    ctx.clearRect(0, 0, width, height);
    time += delta;
    drawStars();
    drawSun();
    jobs.forEach((job, i) => drawRing(job, i === active));
    jobs
      .map((job, index) => ({ job, index, ...positionOf(job) }))
      .sort((a, b) => a.y - b.y) // nearer planets in front
      .forEach(drawPlanet);
    drawShip(delta);
  }

  const loop = animate(draw, canvas);

  window.addEventListener('resize', () => { resize(); loop.redraw(); });
  document.addEventListener('themechange', () => { readTheme(); loop.redraw(); });

  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const reach = jobs.map((job) => {
      const { x, y } = positionOf(job);
      return Math.hypot(e.clientX - rect.left - x, e.clientY - rect.top - y) - job.size;
    });
    const nearest = reach.indexOf(Math.min(...reach));
    if (reach[nearest] >= CLICK_ROOM) return;
    active = nearest;
    ship.trail = [];
    onPick(nearest);
    loop.redraw();
  });
}
