# Foundations: modular and lighter

Status: approved by Kyle on 2026-12-17, and built. Evidence is in [PROOF.md](../../../PROOF.md).

## Why

Kyle wants the site more modular and efficient before its information is updated. Today, changing a job means editing JavaScript, changing a colour means editing two rules, and the page downloads a 7.6 MB photo.

## Goals

- One file per feature, and one place for each fact: a job, a colour, a setting.
- Adding a job means adding one block of HTML.
- A much smaller download, and no drawing that nobody can see.
- The site looks and reads the same, apart from the changes listed under "What will look or feel different".

## Not in this version

- New or rewritten content: jobs, projects, links, wording. That comes next.
- A new look, search and link-preview tags, remembering the chosen theme, or keyboard access to the planets.

It has failed if it adds npm packages, a framework or a build step, or if it loses the jokes, the spaceship or the `hello` easter egg.

## Approaches

| | What | Trade-off |
| --- | --- | --- |
| A. Tidy in place | Fix the faults, keep three files | Smallest change, but `script.js` stays one 500-line file |
| **B. Plain modules** (Kyle's pick) | Browser-native modules, jobs in the HTML | Preview needs a one-line local server |
| C. Site generator | Astro or similar | Brings npm, dependencies and a build step |

A and B would run about equally fast. What B adds is the modularity.

## Design

### Files

```
index.html          all content, including every job
styles.css          colours as variables at the top, then one block per section
js/
  main.js           starts each feature
  loop.js           shared animation loop and "reduce motion" check
  nav.js            navbar, active link, progress bar, back to top
  typewriter.js
  particles.js
  reveal.js
  effects.js        text scramble and card tilt, shared by both card types
  orbits.js         orbit maths only, no drawing, so it can be tested
  solar-system.js   draws the sun, planets and ship; handles clicks
  experience.js     reads the jobs from the HTML, shows the chosen one
  theme.js
  confetti.js
tests/              run with Node's built-in test runner, no packages
Photos/profile.jpg  small version
```

Each feature file exports one start function. Features don't reach into each other, except where the solar system tells the experience card which job was picked. One feature failing to start must not stop the others.

### Jobs

Each job is one HTML block holding its company, type, role, dates and description. Its colour, planet size and whether it has a moon are attributes on that block. The JavaScript reads the blocks and makes one planet for each, in order from the inside out.

Ring size and speed are worked out from the number of jobs. With four jobs, the rings and speeds are exactly today's. A fifth job fits without changing any numbers.

If JavaScript doesn't run, every job shows as a plain list.

### Colours

The 43 dark and 43 light rules become one set of variables per theme. The canvases read their theme colour from the same variables. The logo and greeting use `#cba6f4` where everything else uses `#cba6f7`; that typo becomes `#cba6f7`.

### Animation

- The solar system stops drawing when it's off screen. Both animations stop when the tab is hidden.
- Movement is based on elapsed time, so it runs at the same speed on every screen. Today's speed at 60 Hz is the reference.
- The four scroll listeners become one, and it does its work at most once per frame.
- With "reduce motion" on: still backgrounds, the tagline appears whole, no tilt, scramble or confetti. Planets can still be clicked.

### Phones

On a narrow screen the orbits turn upright, so the long side runs down the page instead of off its edges. Every planet stays in view all the way round, and planet names are kept inside the edges.

### Top bar on phones

Today everything sits on one row that doesn't fit. At 375 pixels wide the theme button runs 6 pixels off the right edge, and 30 once the page is scrolled, because the scrolled style brings back the desktop side padding (40 pixels). At 320 pixels wide and scrolled, the button is off the screen entirely.

Below 480 pixels the bar becomes two rows: logo and theme button on top, the four links spread evenly underneath. No hidden menu, so every link stays one tap away. Side padding stays the same when scrolled. Jumping to a section leaves its title clear of the bar.

### Photo

Resized to 800 pixels on its long side (a trial came out at 92 KB). Location and phone details are removed. The original stays in git history.

## What will look or feel different

1. Phones: the orbits are upright, and the top bar has two rows.
2. High-refresh screens: animations run at their intended speed, not faster.
3. "Reduce motion" is respected.
4. Opening `index.html` by double-clicking shows the content without the interactive parts. To preview: `python3 -m http.server`, then open `http://localhost:8000`.

## Constraints

- No dependencies, no framework, no build step. GitHub Pages keeps publishing from the top of `main`, which puts everything in this repo, `docs/` included, in public.
- Work stays on `refactor/foundations`. Merging and pushing wait for Kyle.

## Left to the builder

Function names, attribute names, the exact width where the orbits turn, and how the tests are laid out.

The README's project structure section is updated. The rest of its wording stays, on Kyle's word.

## Done when

- [ ] Before and after screenshots match at 1280 x 800 and 375 x 812, in dark and light, apart from the list above.
- [ ] Every sentence on the page is unchanged.
- [ ] HTML, CSS, JavaScript and photo together are under 250 KB (today: about 7.6 MB).
- [ ] A test job added only in the HTML gets a working planet, then is removed.
- [ ] At 375 pixels wide, tests show every planet inside the canvas for a full orbit.
- [ ] At 320, 375 and 430 pixels wide, scrolled and not, the logo, all four links and the theme button are fully on screen and don't touch.
- [ ] The solar system draws nothing while off screen, and both animations draw nothing while the tab is hidden.
- [ ] A simulated 60 Hz and 120 Hz second move the planets the same distance.
- [ ] Theme colours are written only in the variables at the top of `styles.css`.
- [ ] The photo has no location or phone details.
- [ ] Clicking each planet, the theme button, back to top and typing `hello` all work, with no console errors.
- [ ] With "reduce motion" on, nothing moves by itself and planets still work.
