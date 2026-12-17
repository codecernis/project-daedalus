// Orbit maths only. No drawing and no page access, so it can be tested.
// Speeds are radians per 60 Hz frame. A ring's place runs from 0 (inner) to 1 (outer).

const SPEEDS = [0.003, 0.002, 0.0014, 0.001];
const BIGGEST = 18; // the largest planet's size in the HTML
const MOON_REACH = 28; // the widest moon orbit in the HTML
const NEAR = 1.15; // how much bigger planets look on the near side
const FAR = 0.78;
const TILT = -0.07;

const mix = (from, to, amount) => from + (to - from) * amount;

// Spreads any number of jobs evenly between the inner and outer rings.
export function ringFor(index, count) {
  const place = count > 1 ? index / (count - 1) : 0;
  const step = count > 1 ? (index * (SPEEDS.length - 1)) / (count - 1) : 0;
  return { place, speed: mix(SPEEDS[Math.floor(step)], SPEEDS[Math.ceil(step)], step % 1) };
}

// The whole system at one point of the scroll: 0 is the opening, 1 the Flight Log.
// It always fits between `top` and a floor that moves from openFloor to logFloor.
export function systemFor({ width, top, openFloor, logFloor }, progress) {
  const ease = progress * progress * (3 - 2 * progress);
  const floor = mix(openFloor, logFloor, ease);
  const area = Math.max(floor - top, 40); // a tiny window still needs sizes that can be drawn
  const upright = width < 700 && openFloor > width;
  const tilt = upright ? 0 : TILT;
  const size = Math.min(upright ? 0.85 : 1.25, area / 270); // smaller planets when there's little height

  // Room for the biggest planet: its ring above, its name below, its moon beside it.
  const radius = BIGGEST * size * NEAR;
  const highest = top + radius + 6;
  const lowest = floor - radius - 20;
  const beside = MOON_REACH * size * NEAR + 4;

  const outerX = Math.max(20, Math.min(width / 2 - beside, upright ? Infinity : width * 0.44));
  const half = Math.max(0, lowest - highest) / 2;
  const outerY = Math.max(10, Math.min(
    Math.sqrt(Math.max(0, half ** 2 - (outerX * Math.sin(tilt)) ** 2)) / Math.cos(tilt),
    outerX * (upright ? 1.6 : 0.62),
  ));

  // The sun gives way if the innermost planet wouldn't clear it.
  const inner = 8 * size * NEAR + 3;
  const wanted = upright
    ? Math.min(width * mix(0.2, 0.13, ease), area * mix(0.2, 0.17, ease))
    : Math.min(width * mix(0.1, 0.07, ease), area * mix(0.23, 0.17, ease));
  const sun = Math.max(8, Math.min(wanted, outerY * 0.85 - inner));
  const innerX = Math.min(sun * (upright ? 1.3 : 1.7) + inner, outerX * 0.85);
  const innerY = Math.min(sun + inner + 8, outerY * 0.85);

  return {
    ease,
    upright,
    sun,
    tilt,
    size,
    centerX: width / 2,
    centerY: (highest + lowest) / 2,
    radiusX: ({ place }) => mix(innerX, outerX, place),
    radiusY: ({ place }) => mix(innerY, outerY, place),
  };
}

export function planetPosition({ ring, angle }, time, system) {
  const now = angle + time * ring.speed;
  const x = Math.cos(now) * system.radiusX(ring);
  const y = Math.sin(now) * system.radiusY(ring);
  const depth = Math.sin(now); // -1 is the far side, 1 the near side
  return {
    x: system.centerX + x * Math.cos(system.tilt) - y * Math.sin(system.tilt),
    y: system.centerY + x * Math.sin(system.tilt) + y * Math.cos(system.tilt),
    depth,
    scale: system.size * mix(FAR, NEAR, (depth + 1) / 2),
  };
}
