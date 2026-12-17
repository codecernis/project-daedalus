# Foundations Implementation Plan

**Goal:** The same portfolio site, split into small modules, with jobs in the HTML and a page under 250 KB.

**Architecture:** `index.html` holds all content. `js/main.js` starts each feature module on its own. Orbit maths (`orbits.js`) and timing (`loop.js`) are separate from drawing, so Node can test them.

**Tech Stack:** HTML, CSS, browser-native JavaScript modules, Node's built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-17-foundations-design.md`

## Global Constraints

- No npm packages, framework or build step. All paths relative, for GitHub Pages.
- No sentence on the page changes.
- Work stays on `refactor/foundations`. No merge, no push.
- Time is measured in 60 Hz frames, so today's speeds carry over unchanged.

## Review Focus

1. Returning to a tab after minutes away: planets carry on, they don't leap. (Task 2)
2. One job, or five: rings still make sense. (Task 2)
3. Clicking planets faster than the card fades: the last one picked is shown. (Task 4)
4. Tablet widths, between phone and desktop: planets stay on screen. (Task 2)
5. Clicking a nav link before that section has faded in: its title isn't hidden by the bar. (Task 4)

### Task 1: Photo and colours

**Files:** Modify `Photos/profile.jpg`, `styles.css`. Test `tests/site.test.js`.

- [ ] Failing tests: page files total under 250,000 bytes; the JPEG has no APP1 segment (EXIF, XMP); hex colours and `rgb(` with literal numbers appear in `styles.css` only inside the `body.dark` and `body.light` variable blocks.
- [ ] Resize to 800 px with `sips`, quality 80, then drop metadata segments but keep the colour profile.
- [ ] Rewrite `styles.css` with variables. `#cba6f4` becomes `#cba6f7`.
- [ ] Tests pass. Commit.

### Task 2: Orbit maths and timing

**Files:** Create `js/orbits.js`, `js/loop.js`. Test `tests/orbits.test.js`, `tests/loop.test.js`.

**Produces:**
- `ringFor(index, count) -> {a, b, speed}`, interpolated along today's four rings: a `.16 .26 .36 .46`, b `.28 .42 .58 .78`, speed `.003 .002 .0014 .001`.
- `viewFor(width, height) -> {centerX, centerY, radiusX(ring), radiusY(ring)}`. Desktop is today's maths. Narrower than tall: upright. Any width: scaled so the outer ring plus 31 px (planet and moon) fits sideways.
- `planetPosition(planet, time, view) -> {x, y}`, where planet has `ring` and `angle`.
- `frameDelta(previous, now) -> number`, in 60 Hz frames, at most 3.
- `animate(draw, element?) -> {redraw()}`; calls `draw(delta)` only while the element is on screen, the tab is visible and motion is allowed. With reduced motion it draws once with delta 0.
- `prefersReducedMotion() -> boolean`.

- [ ] Failing tests for each signature: four jobs give today's values exactly; one and five jobs; every planet inside a 335 and a 280 px canvas for a full orbit, and inside 600 and 700; the desktop position equals the old formula; 60 and 120 steps in a second add up to the same delta; a ten-minute gap gives 3; hidden, off screen and reduced motion stop drawing.
- [ ] Implement. Tests pass. Commit.

### Task 3: Content in the HTML

**Files:** Modify `index.html`.

- [ ] Four `<li class="job">` blocks in `<ol id="jobs">`, wording copied from today's script. `style="--job: r, g, b"`, `data-size`, `data-angle`, and `data-moon="orbit speed"` where there is a moon.
- [ ] Tagline text in its `<h2>`. Image `width` and `height`. Load `js/main.js` as a module. Progress bar inside the navbar.

### Task 4: Feature modules

**Files:** Create the remaining files in `js/`. Delete `script.js`. Modify `styles.css`.

Each module exports `start<Feature>()`. `startExperience()` reads the jobs, calls `startSolarSystem(jobs, onPick)`, then shows one job at a time; if the canvas fails, the plain list stays.

- [ ] Port each feature. Reveal animates a section's children, so nav links land in the right place.
- [ ] Top bar: two rows below 480 px, and scrolling changes only its vertical padding.
- [ ] `node --test` passes. Commit.

### Task 5: Prove it

- [ ] Compare the old and new pages in the browser: text, element positions and colours at 1280 x 800 and 375 x 812, dark and light. Look at screenshots.
- [ ] Work through the spec's "Done when" list, with evidence in `PROOF.md`.
- [ ] Update the README file list and `docs/STATUS.md`. Commit.
