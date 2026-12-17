// The animation loop every canvas shares. Time is counted in 60 Hz frames, so
// things move at the same speed on every screen.

const FRAME = 1000 / 60;
const LONGEST_STEP = 3; // after a pause, carry on instead of leaping ahead

const motionQuery = () => matchMedia('(prefers-reduced-motion: reduce)');

export function prefersReducedMotion() {
  return motionQuery().matches;
}

export function frameDelta(previous, now) {
  return Math.min((now - previous) / FRAME, LONGEST_STEP);
}

// Calls draw(delta) every frame while the element is on screen, the tab is
// visible and motion is allowed. With reduced motion it draws one still frame.
export function animate(draw, element) {
  let onScreen = !element;
  let request = null;
  let previous = null;

  function frame(now) {
    request = requestAnimationFrame(frame);
    draw(previous === null ? 1 : frameDelta(previous, now));
    previous = now;
  }

  function update() {
    const shouldRun = onScreen && !document.hidden && !prefersReducedMotion();
    if (shouldRun && request === null) {
      previous = null;
      request = requestAnimationFrame(frame);
    } else if (!shouldRun && request !== null) {
      cancelAnimationFrame(request);
      request = null;
    }
  }

  function updateMotion() {
    update();
    if (prefersReducedMotion()) draw(0);
  }

  if (element) {
    new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      update();
    }).observe(element);
  }
  document.addEventListener('visibilitychange', update);
  motionQuery().addEventListener('change', updateMotion);
  updateMotion();

  return { redraw: () => draw(0) };
}
