// Orbit maths only. No drawing and no page access, so it can be tested.
// Sizes are fractions of the canvas's shorter side. Speeds are radians per 60 Hz frame.

const RINGS = [
  { a: 0.16, b: 0.28, speed: 0.003 },
  { a: 0.26, b: 0.42, speed: 0.002 },
  { a: 0.36, b: 0.58, speed: 0.0014 },
  { a: 0.46, b: 0.78, speed: 0.001 },
];
const OUTER = RINGS[RINGS.length - 1];

const SIDE_ROOM = 31; // the biggest planet with its moon
const TOP_ROOM = 18; // the biggest planet
const BOTTOM_ROOM = 36; // the biggest planet with its name underneath

// Spreads any number of jobs between the inner and outer rings.
export function ringFor(index, count) {
  const place = count > 1 ? (index * (RINGS.length - 1)) / (count - 1) : 0;
  const inner = RINGS[Math.floor(place)];
  const outer = RINGS[Math.ceil(place)];
  const between = (key) => inner[key] + (outer[key] - inner[key]) * (place % 1);
  return { a: between('a'), b: between('b'), speed: between('speed') };
}

// Where the sun sits and how far the rings reach. Narrow canvases turn the rings
// upright, and anything too wide is squeezed until it fits.
export function viewFor(width, height) {
  const side = Math.min(width, height);
  const centerX = width * 0.5;
  const centerY = height * 0.48;
  const upright = width < height;
  const [across, down] = upright ? ['a', 'b'] : ['b', 'a'];

  const scaleX = Math.min(1, (centerX - SIDE_ROOM) / (OUTER[across] * side));
  const roomY = Math.min(centerY - TOP_ROOM, height - centerY - BOTTOM_ROOM);
  const scaleY = upright ? Math.min(1, roomY / (OUTER[down] * side)) : 1;

  return {
    centerX,
    centerY,
    radiusX: (ring) => ring[across] * side * scaleX,
    radiusY: (ring) => ring[down] * side * scaleY,
  };
}

export function planetPosition({ ring, angle }, time, view) {
  const now = angle + time * ring.speed;
  return {
    x: view.centerX + Math.cos(now) * view.radiusX(ring),
    y: view.centerY + Math.sin(now) * view.radiusY(ring),
  };
}
