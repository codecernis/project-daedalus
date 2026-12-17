import test from 'node:test';
import assert from 'node:assert/strict';
import { frameDelta, animate } from '../js/loop.js';

// A stand-in browser: just enough to drive animate() by hand.
function fakeBrowser({ reduced = false } = {}) {
  const queue = new Map();
  let id = 0;
  let now = 0;
  const browser = { hidden: false, observer: null };
  const onVisibility = [];
  const onMotion = [];
  const motion = { matches: reduced, addEventListener: (_, fn) => onMotion.push(fn) };
  globalThis.requestAnimationFrame = (fn) => { queue.set(++id, fn); return id; };
  globalThis.cancelAnimationFrame = (key) => queue.delete(key);
  globalThis.matchMedia = () => motion;
  globalThis.document = {
    get hidden() { return browser.hidden; },
    addEventListener: (_, fn) => onVisibility.push(fn),
  };
  globalThis.IntersectionObserver = class {
    constructor(fn) { browser.observer = fn; }
    observe() {}
  };
  browser.tick = (ms) => {
    now += ms;
    const due = [...queue.values()];
    queue.clear();
    due.forEach((fn) => fn(now));
  };
  browser.setHidden = (hidden) => { browser.hidden = hidden; onVisibility.forEach((fn) => fn()); };
  browser.setOnScreen = (isIntersecting) => browser.observer([{ isIntersecting }]);
  browser.setReduced = (matches) => { motion.matches = matches; onMotion.forEach((fn) => fn()); };
  return browser;
}

function run(hz) {
  const browser = fakeBrowser();
  let moved = 0;
  animate((delta) => { moved += delta; });
  browser.tick(0);
  moved = 0;
  for (let i = 0; i < hz; i++) browser.tick(1000 / hz);
  return moved;
}

test('one second moves things the same distance at 60 Hz and 120 Hz', () => {
  assert.ok(Math.abs(run(60) - 60) < 1e-6);
  assert.ok(Math.abs(run(120) - 60) < 1e-6);
});

test('coming back after ten minutes does not make the planets leap', () => {
  assert.equal(frameDelta(0, 600_000), 3);
});

test('nothing is drawn off screen or in a hidden tab, and it picks up again', () => {
  const browser = fakeBrowser();
  let draws = 0;
  animate(() => { draws++; }, {});
  browser.tick(16);
  assert.equal(draws, 0, 'waits until it is on screen');

  browser.setOnScreen(true);
  browser.tick(16);
  browser.tick(16);
  assert.equal(draws, 2);

  browser.setOnScreen(false);
  browser.tick(16);
  assert.equal(draws, 2);

  browser.setOnScreen(true);
  browser.setHidden(true);
  browser.tick(16);
  assert.equal(draws, 2);

  browser.setHidden(false);
  browser.tick(16);
  assert.equal(draws, 3);
});

test('with reduced motion it draws one still frame, and again only when asked', () => {
  const browser = fakeBrowser({ reduced: true });
  const deltas = [];
  const loop = animate((delta) => deltas.push(delta));
  browser.tick(16);
  browser.tick(16);
  assert.deepEqual(deltas, [0]);
  loop.redraw();
  assert.deepEqual(deltas, [0, 0]);
});

test('switching reduced motion on stops the loop, and off restarts it', () => {
  const browser = fakeBrowser();
  let draws = 0;
  animate(() => { draws++; });
  browser.tick(16);
  browser.setReduced(true);
  const still = draws;
  browser.tick(16);
  assert.equal(draws, still);
  browser.setReduced(false);
  browser.tick(16);
  assert.equal(draws, still + 1);
});
