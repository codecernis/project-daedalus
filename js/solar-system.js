// The jobs as planets around the sun, with a spaceship that flies to whichever
// one is picked. Scrolling takes it from the opening to the Flight Log.
// Far planets are drawn behind the name, near ones in front.
import { animate, prefersReducedMotion } from './loop.js';
import { planetPosition, systemFor } from './orbits.js';

const LEAST_ROOM = 240; // the rings never get less height than this
const TRAIL_LENGTH = 26;
const CLICK_ROOM = 20;
const SHADE = [17, 17, 27];

const $ = (id) => document.getElementById(id);
const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value));

export function startSolarSystem(jobs, first, onPick) {
  const [back, front] = ['solarBack', 'solarFront'].map((id) => $(id).getContext('2d'));
  const stage = front.canvas.parentElement;
  const trip = stage.parentElement;
  const hero = trip.parentElement;
  const [intro, log, sun, firstName, lastName] = ['intro', 'flight-log', 'sun', 'name-first', 'name-last'].map($);

  let screen, names, theme, system, applied;
  let time = 0;
  let active = first;
  let hovered = -1;
  let ship = null;

  // ---- Measuring -------------------------------------------------------------

  function measure() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const top = width <= 480 ? 92 : 76; // clear of the menu
    const cardRoom = clamp(log.offsetHeight, 0, Math.max(0, height - top - LEAST_ROOM));
    hero.style.setProperty('--card-room', `${cardRoom}px`);
    screen = { width, height, top, openFloor: height - intro.offsetHeight - 32, logFloor: height - cardRoom - 8 };

    const density = Math.min(window.devicePixelRatio || 1, 2);
    for (const ctx of [back, front]) {
      ctx.canvas.width = width * density;
      ctx.canvas.height = height * density;
      ctx.setTransform(density, 0, 0, density, 0, 0);
    }

    const opening = systemFor(screen, 0);
    const area = screen.openFloor - top;
    const size = opening.upright ? Math.min(width * 0.19, area * 0.125) : Math.min(width * 0.092, area * 0.24);
    firstName.style.fontSize = lastName.style.fontSize = `${size}px`;
    names = { size, first: firstName.offsetWidth, last: lastName.offsetWidth };
    ship = null;
    applied = null;
  }

  // The canvas can't see CSS, so the theme's colours are read out for it.
  function readTheme() {
    const style = getComputedStyle(document.body);
    const value = (name) => style.getPropertyValue(name).trim();
    theme = {
      sun: value('--sun-rgb'),
      ring: value('--ring-rgb'),
      ship: value('--ship'),
      names: jobs.map((job) => job.nameColor()),
    };
  }

  // 0 at the top of the page, 1 at the end of the flight. With reduced motion
  // it's one or the other, so nothing moves along with the scrolling.
  function progress() {
    const flown = clamp(window.scrollY / (trip.offsetHeight - screen.height));
    return prefersReducedMotion() ? Number(flown > 0.5) : flown;
  }

  // ---- The name and the sun --------------------------------------------------

  function place(element, x, y, opacity = 1) {
    element.style.transform = `translate(${x}px, ${y}px)`;
    element.style.opacity = opacity;
  }

  function arrange(flown) {
    if (applied === flown) return;
    applied = flown;
    const { centerX: x, centerY: y, sun: r, ease, upright } = system;
    const { size } = names;
    const opacity = clamp(1 - ease * 1.7);

    sun.style.width = sun.style.height = `${r * 2}px`;
    place(sun, x - r, y - r);

    if (upright) {
      place(firstName, x - names.first / 2, y - r - size * 1.35 - ease * 90, opacity);
      place(lastName, x - names.last / 2, y + r + size * 0.35 + ease * 90, opacity);
    } else {
      const gap = r + screen.width * 0.03;
      const drift = ease * screen.width * 0.3;
      place(firstName, x - gap - names.first - drift, y - size / 2, opacity);
      place(lastName, x + gap + drift, y - size / 2, opacity);
    }
    intro.style.opacity = clamp(1 - flown * 3.2);
  }

  // ---- Drawing ---------------------------------------------------------------

  function circle(ctx, x, y, radius, fill) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function glow(ctx, x, y, from, to, color, strength) {
    const gradient = ctx.createRadialGradient(x, y, from, x, y, to);
    gradient.addColorStop(0, `rgba(${color}, ${strength})`);
    gradient.addColorStop(1, `rgba(${color}, 0)`);
    circle(ctx, x, y, to, gradient);
  }

  function drawRing(ctx, job, isActive) {
    const near = ctx === front;
    ctx.beginPath();
    ctx.ellipse(system.centerX, system.centerY, system.radiusX(job.ring), system.radiusY(job.ring),
      system.tilt, near ? 0 : Math.PI, near ? Math.PI : Math.PI * 2);
    ctx.strokeStyle = `rgba(${isActive ? job.color : theme.ring}, ${(isActive ? 0.55 : 0.2) * (near ? 1 : 0.6)})`;
    ctx.lineWidth = isActive ? 1.4 : 1;
    ctx.stroke();
  }

  function drawPlanet({ job, index, x, y, depth, scale }) {
    const ctx = depth < 0 ? back : front;
    const radius = job.size * scale;
    glow(ctx, x, y, radius * 0.6, radius * 2.3, job.color, 0.28);

    // Lit from the side that faces the sun.
    const away = Math.hypot(system.centerX - x, system.centerY - y) || 1;
    const lit = [x + ((system.centerX - x) / away) * radius * 0.5, y + ((system.centerY - y) / away) * radius * 0.5];
    const surface = ctx.createRadialGradient(...lit, radius * 0.1, x, y, radius * 1.05);
    surface.addColorStop(0, `rgb(${job.color})`);
    surface.addColorStop(1, `rgb(${job.shade})`);
    circle(ctx, x, y, radius, surface);

    if (job.moon) {
      const angle = time * job.moon.speed;
      const orbit = job.moon.orbit * scale;
      circle(ctx, x + Math.cos(angle) * orbit, y + Math.sin(angle) * orbit * 0.35, 2.4, `rgba(${job.color}, 0.8)`);
    }

    if (index === active || index === hovered) {
      ctx.beginPath();
      ctx.arc(x, y, radius + 5, 0, Math.PI * 2);
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = `rgb(${job.color})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);
    }

  }

  // Planet names keep out of the way of the big letters, and come back on the way in.
  // They're always drawn in front, so the sun can't cover them.
  function drawLabel({ job, index, x, y, scale }) {
    const ctx = front;
    const clearOfName = system.upright ? 0 : clamp((Math.abs(y - system.centerY) - names.size * 0.45) / 30);
    ctx.globalAlpha = Math.max(clearOfName, clamp((system.ease - 0.4) / 0.4), index === hovered ? 1 : 0);
    ctx.font = '11px JetBrains Mono';
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.names[index];
    const half = ctx.measureText(job.name).width / 2 + 4;
    ctx.fillText(job.name, clamp(x, half, screen.width - half), y + job.size * scale + 17);
    ctx.globalAlpha = 1;
  }

  // Flies to the picked planet, then circles it.
  function drawShip(delta, { job, x, y, depth, scale }) {
    const radius = job.size * scale + 13;
    const circling = time * 0.03;
    const target = { x: x + Math.cos(circling) * radius, y: y + Math.sin(circling) * radius * 0.6 };
    ship ??= { ...target, angle: circling + Math.PI / 2, trail: [], sinceTrail: 0 };

    const dx = target.x - ship.x;
    const dy = target.y - ship.y;
    const distance = Math.hypot(dx, dy);
    const step = prefersReducedMotion() ? distance : Math.min(distance, Math.max(distance * 0.06, 0.6) * delta);
    if (step > 0) {
      ship.x += (dx / distance) * step;
      ship.y += (dy / distance) * step;
      ship.angle = Math.atan2(dy, dx);
    }

    ship.sinceTrail += delta;
    if (ship.sinceTrail >= 0.99) {
      ship.sinceTrail = 0;
      ship.trail.push({ x: ship.x, y: ship.y });
      if (ship.trail.length > TRAIL_LENGTH) ship.trail.shift();
    }

    const ctx = depth < 0 && distance < 60 ? back : front;
    ship.trail.forEach((puff, i) => circle(ctx, puff.x, puff.y, i / 17, `rgba(${theme.sun}, ${i / 60})`));
    ctx.save();
    ctx.translate(ship.x, ship.y);
    ctx.rotate(ship.angle);
    ctx.beginPath();
    [[9, 0], [-5, -4.5], [-2, 0], [-5, 4.5]].forEach((point) => ctx.lineTo(...point));
    ctx.closePath();
    ctx.fillStyle = theme.ship;
    ctx.fill();
    ctx.restore();
  }

  const planetsNow = () => jobs.map((job, index) => ({ job, index, ...planetPosition(job, time, system) }));

  function draw(delta) {
    time += delta;
    const flown = progress();
    system = systemFor(screen, flown);
    arrange(flown);

    for (const ctx of [back, front]) {
      ctx.clearRect(0, 0, screen.width, screen.height);
      jobs.forEach((job, i) => drawRing(ctx, job, i === active));
    }
    const pulse = Math.sin(time * 0.015) * 0.12;
    glow(back, system.centerX, system.centerY, system.sun * 0.8, system.sun * (3.1 + pulse), theme.sun, 0.3);

    const planets = planetsNow();
    [...planets].sort((a, b) => a.depth - b.depth).forEach(drawPlanet);
    planets.forEach(drawLabel);
    drawShip(delta, planets[active]);
  }

  // ---- Starting up and listening ---------------------------------------------

  for (const job of jobs) {
    job.shade = job.color.split(',').map((part, i) => Math.round(Number(part) * 0.45 + SHADE[i] * 0.55)).join(', ');
  }
  readTheme();
  measure();
  const loop = animate(draw, stage);
  loop.redraw();
  stage.classList.add('ready');

  // Sizes change with the window, the font arriving, or a longer job.
  const sizes = new ResizeObserver(() => { measure(); loop.redraw(); });
  [stage, intro, log].forEach((element) => sizes.observe(element));
  document.fonts.ready.then(() => { measure(); loop.redraw(); });
  document.addEventListener('themechange', () => { readTheme(); loop.redraw(); });
  window.addEventListener('scroll', () => { if (prefersReducedMotion()) loop.redraw(); }, { passive: true });

  function pick(index) {
    active = index;
    loop.redraw();
  }

  function planetUnder(event) {
    const box = front.canvas.getBoundingClientRect();
    const reach = planetsNow().map(({ job, x, y, scale }) =>
      Math.hypot(event.clientX - box.left - x, event.clientY - box.top - y) - job.size * scale);
    const nearest = reach.indexOf(Math.min(...reach));
    return reach[nearest] < CLICK_ROOM ? nearest : -1;
  }

  front.canvas.addEventListener('click', (event) => {
    const index = planetUnder(event);
    if (index === -1) return;
    pick(index);
    onPick(index);
  });
  front.canvas.addEventListener('mousemove', (event) => {
    hovered = planetUnder(event);
    front.canvas.style.cursor = hovered === -1 ? '' : 'pointer';
  });
  front.canvas.addEventListener('mouseleave', () => { hovered = -1; });

  return { pick };
}
