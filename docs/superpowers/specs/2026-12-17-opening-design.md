# Opening screen: the solar system comes first

Status: approved by Kyle on 2026-12-17, and built. Evidence is in [PROOF.md](../../../PROOF.md).

## Why

The solar system is the best thing on the site, and visitors have to scroll past two ordinary screens to find it. The opening should be something only this site has.

## What a visitor sees

1. **Opening.** "Kyle" and "Chong" in large letters either side of a glowing sun, with the jobs orbiting it. Planets pass behind the name on the far side and in front on the near side. The tagline, the two-line description and "Scroll to fly in" sit underneath.
2. **Scrolling.** The name drifts apart and fades, the sun shrinks, and the current job's card rises.
3. **Flight Log.** The rings sit above the card. Clicking a planet sends the ship there and changes the card.

On phones the name stacks above and below the sun and the orbits stand upright. Planet names appear once the visitor scrolls, because before that they run into the letters.

## Decisions

| What | Who decided |
| --- | --- |
| The solar system is the opening screen | Kyle, from a mock-up |
| JetBrains Mono for the name, to stay in theme | Kyle |
| A new photo will become the sun later. Until then it's a plain glowing sun | Kyle |
| The opening and the Flight Log become one section, so Experience now comes before About. The menu and section numbers follow | Proposed |
| "Older" and "Newer" buttons on the job card, so every job can be reached by keyboard and without catching a moving planet | Proposed |
| Quiet stars replace the neural network on the whole page | Proposed |

## Approaches

| | What | Trade-off |
| --- | --- | --- |
| **A. Extend today's modules** (pick) | Grow the solar system to fill the opening, and tie it to scrolling | Most reuse: orbit maths, timing and their tests stay |
| B. Add a second, decorative system to the opening | Leave the Flight Log alone | Two solar systems, and the same idea twice |
| C. Use a 3D library | Real depth and camera moves | Far heavier, and breaks "zero dependencies" |

## Rules

- All words stay in the HTML. Without JavaScript the page shows the name, the tagline and every job as a list.
- Adding a job still means adding one block of HTML.
- The photo is one optional image in the HTML. With it, the sun shows the photo; without it, the plain sun. Nothing else changes.
- The rings always fit between the menu and the card, however tall the card is. In the mock-up the card covered the outer ring.
- With reduced motion on, nothing moves by itself and nothing is tied to scrolling: the opening and the Flight Log show as two still screens.
- Light mode works throughout. Nothing to install, no build step.
- The menu's Experience link lands on the Flight Log with its card showing.

## Not in this version

The Mission Control console, the satellite, the labyrinth page, left-aligned text, and removing the scramble and tilt effects. Those are separate ideas, in `IDEAS.md`.

## Left to the builder

File and function names, exact sizes and timings, and how far the visitor scrolls for the fly-in.

## Done when

- [ ] At 1280 x 800, 768 x 1024, 375 x 812 and 375 x 667, dark and light: the name, sun, planets and tagline all fit on the opening screen, and nothing overlaps that shouldn't.
- [ ] At those sizes, for every job, the rings and planets stay clear of the menu and the card for a full orbit.
- [ ] Every job can be reached by clicking, tapping and keyboard alone.
- [ ] Adding or removing the photo changes only the sun.
- [ ] Reduced motion and no-JavaScript versions show everything.
- [ ] The first load stays under 250 KB, not counting the font and the Asteria demo.
- [ ] The existing tests still pass, or are changed for a reason given here. No console errors.
