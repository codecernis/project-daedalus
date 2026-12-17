import test from 'node:test';
import assert from 'node:assert/strict';
import { ringFor, systemFor, planetPosition } from '../js/orbits.js';

const JOBS = [8, 9, 14, 17, 18].map((size, i) => ({ size, moon: [0, 0, 24, 28, 28][i], ring: ringFor(i, 5) }));

// Screen sizes, with what sits above and below the rings on each.
const SCREENS = [
  { name: 'desktop', width: 1280, top: 76, openFloor: 600, logFloor: 450 },
  { name: 'wide', width: 1920, top: 76, openFloor: 880, logFloor: 730 },
  { name: 'tablet', width: 768, top: 76, openFloor: 824, logFloor: 660 },
  { name: 'phone', width: 375, top: 92, openFloor: 620, logFloor: 400 },
  { name: 'short phone', width: 375, top: 92, openFloor: 475, logFloor: 352 },
  { name: 'small phone', width: 320, top: 92, openFloor: 376, logFloor: 352 },
  { name: 'big phone', width: 430, top: 92, openFloor: 740, logFloor: 540 },
  { name: 'phone on its side', width: 740, top: 76, openFloor: 250, logFloor: 336 },
];

test('jobs are spread evenly from the inner ring to the outer one', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => ringFor(i, 5).place), [0, 0.25, 0.5, 0.75, 1]);
  assert.equal(ringFor(0, 1).place, 0);
});

test('planets keep the speeds they always had, slower further out', () => {
  assert.deepEqual([0, 1, 2, 3].map((i) => ringFor(i, 4).speed), [0.003, 0.002, 0.0014, 0.001]);
  for (let i = 1; i < 5; i++) assert.ok(ringFor(i, 5).speed < ringFor(i - 1, 5).speed);
});

for (const screen of SCREENS) {
  const everyPosition = (check) => {
    for (let progress = 0; progress <= 1; progress += 0.1) {
      const system = systemFor(screen, progress);
      const floor = screen.openFloor + (screen.logFloor - screen.openFloor) * system.ease;
      for (const job of JOBS) {
        for (let step = 0; step < 180; step++) {
          const at = planetPosition({ ring: job.ring, angle: (step * Math.PI) / 90 }, 0, system);
          check({ job, at, system, floor, radius: job.size * at.scale });
        }
      }
    }
  };

  test(`${screen.name}: planets stay clear of the menu and of what is below, all the way in`, () => {
    everyPosition(({ at, floor, radius }) => {
      assert.ok(at.y - radius - 6 >= screen.top - 0.5, `top ${at.y - radius}`);
      assert.ok(at.y + radius + 20 <= floor + 0.5, `bottom ${at.y + radius} of ${floor}`);
    });
  });

  test(`${screen.name}: planets and moons stay inside the sides`, () => {
    everyPosition(({ job, at, radius }) => {
      const reach = Math.max(radius, job.moon * at.scale + 2.5);
      assert.ok(at.x - reach >= 0 && at.x + reach <= screen.width, `x ${at.x} reach ${reach}`);
    });
  });

  test(`${screen.name}: planets never touch the sun`, () => {
    everyPosition(({ at, system, radius }) => {
      const gap = Math.hypot(at.x - system.centerX, at.y - system.centerY) - system.sun - radius;
      assert.ok(gap >= 0, `gap ${gap}`);
    });
  });
}

test('a window with almost no room still gets sizes that can be drawn', () => {
  for (const width of [0, 40, 200, 1280]) {
    for (const floor of [-200, 0, 76, 90, 150]) {
      for (const progress of [0, 0.5, 1]) {
        const system = systemFor({ width, top: 76, openFloor: floor, logFloor: floor }, progress);
        for (const { ring } of JOBS) {
          const sizes = [system.sun, system.size, system.radiusX(ring), system.radiusY(ring)];
          assert.ok(sizes.every((size) => Number.isFinite(size) && size > 0), `${width} ${floor}: ${sizes}`);
        }
      }
    }
  }
});

test('the sun stays the biggest thing in the sky', () => {
  for (const screen of SCREENS) {
    for (const progress of [0, 1]) {
      const system = systemFor(screen, progress);
      assert.ok(system.sun > 18 * system.size * 1.15, `${screen.name} at ${progress}: ${system.sun}`);
    }
  }
});

test('only tall, narrow screens stand the rings upright', () => {
  const upright = SCREENS.filter((screen) => systemFor(screen, 0).upright).map(({ name }) => name);
  assert.deepEqual(upright, ['phone', 'short phone', 'small phone', 'big phone']);
});

test('planets on the near side are lower and bigger', () => {
  const system = systemFor(SCREENS[0], 0);
  const near = planetPosition({ ring: ringFor(2, 5), angle: Math.PI / 2 }, 0, system);
  const far = planetPosition({ ring: ringFor(2, 5), angle: -Math.PI / 2 }, 0, system);
  assert.ok(near.y > far.y && near.scale > far.scale && near.depth > 0 && far.depth < 0);
});
