import test from 'node:test';
import assert from 'node:assert/strict';
import { ringFor, viewFor, planetPosition } from '../js/orbits.js';

const today = [
  { a: 0.16, b: 0.28, speed: 0.003 },
  { a: 0.26, b: 0.42, speed: 0.002 },
  { a: 0.36, b: 0.58, speed: 0.0014 },
  { a: 0.46, b: 0.78, speed: 0.001 },
];

test('four jobs get exactly the rings the site had before', () => {
  today.forEach((ring, i) => assert.deepEqual(ringFor(i, 4), ring));
});

test('one job gets the inner ring', () => {
  assert.deepEqual(ringFor(0, 1), today[0]);
});

test('five jobs are spread between the same inner and outer rings', () => {
  const rings = [0, 1, 2, 3, 4].map((i) => ringFor(i, 5));
  assert.deepEqual(rings[0], today[0]);
  assert.deepEqual(rings[4], today[3]);
  for (let i = 1; i < 5; i++) {
    assert.ok(rings[i].a > rings[i - 1].a && rings[i].b > rings[i - 1].b);
    assert.ok(rings[i].speed < rings[i - 1].speed);
  }
});

test('desktop positions match the old formula, squeezed only to fit the height', () => {
  const view = viewFor(1100, 550);
  for (const ring of today) {
    const at = planetPosition({ ring, angle: 1.9 }, 500, view);
    const angle = 1.9 + 500 * ring.speed;
    assert.ok(Math.abs(at.x - (550 + Math.cos(angle) * 550 * ring.b)) < 1e-9);
    assert.ok(Math.abs(at.y - (264 + Math.sin(angle) * 550 * ring.a)) < 8);
  }
});

for (const width of [280, 335, 390, 549, 551, 600, 700, 850, 1100]) {
  test(`every planet and moon stays inside a ${width} px wide canvas`, () => {
    const view = viewFor(width, 550);
    for (const ring of today) {
      for (let step = 0; step < 720; step++) {
        const { x, y } = planetPosition({ ring, angle: (step * Math.PI) / 360 }, 0, view);
        assert.ok(x >= 30.9 && x <= width - 30.9, `x ${x}`);
        assert.ok(y >= 17.9 && y <= 550 - 35.9, `y ${y}`);
      }
    }
  });

  test(`the inner planet clears the sun at ${width} px`, () => {
    const view = viewFor(width, 550);
    for (let step = 0; step < 360; step++) {
      const { x, y } = planetPosition({ ring: today[0], angle: (step * Math.PI) / 180 }, 0, view);
      assert.ok(Math.hypot(x - view.centerX, y - view.centerY) >= 28 + 8, `${width}`);
    }
  });
}
