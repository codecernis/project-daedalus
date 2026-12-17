# Status

Read this first. Evidence is in [PROOF.md](../PROOF.md).

## Now

The rebuilt foundations are live from `main` at <https://codecernis.github.io/project-daedalus/>: small modules, jobs in the HTML, a 222 KB page. Pushing `main` publishes the site.

The content was updated on 2026-12-17: Averis, Asteria, project links, new wording, and light mode that can be read.

A new opening screen is built on the branch `feat/opening`, not merged or pushed: [design](superpowers/specs/2026-12-17-opening-design.md).

## Open

- Kyle: preview the opening screen, then say whether to merge and push.
- Kyle: find a new photo. Head and shoulders, plain dark background, warm light from one side, at least 1,000 x 1,000 pixels.
- Kyle: look at it on a real phone. Safari and Firefox are unchecked too.
- Kyle: what is Averis's brand colour? Its website didn't answer, so the planet is green from the site's own palette.
- Virtual Air and MAMAPRENEUR have no link, because no public one was found.
- The old photo, with its GPS location, stays in the public git history.

## Decisions

| When | What | Why |
| --- | --- | --- |
| 2026-12-17 | Foundations before content | Makes the content changes easier |
| 2026-12-17 | Plain browser modules, not a site generator | Modular, with no dependencies or build step |
| 2026-12-17 | Two-row top bar on phones, not a menu button | Every link stays one tap away |
| 2026-12-17 | README wording stays | Kyle's call |
| 2026-12-17 | The experience section gets the same narrow side margins on phones as the others | Gives the planets room |
| 2026-12-17 | The photo keeps its HDR layer, at 176 KB instead of 91 KB | It should look the same on HDR screens |
| 2026-12-17 | Averis is described in general terms only | Kyle's call |
| 2026-12-17 | No stated end goal; quant is no longer the long game | Kyle's call |
| 2026-12-17 | The skills list stays as it was | Kyle's call |
| 2026-12-17 | Commits carry no AI credit | Kyle's call. Six public commits were rewritten to match |
| 2026-12-17 | Asteria gets a full-width card with its demo | Beside the other cards it left a big gap |
| 2026-12-17 | Job names keep their brand hue but change brightness with the theme | mSix was invisible in light mode, and UOB was dim in dark |
| 2026-12-17 | The solar system is the opening screen, in JetBrains Mono, with a plain sun until there's a new photo | Kyle's call, from a mock-up |
| 2026-12-17 | The job card is part of the page, pulled up over the stage, not floating on it | On short phones the page just scrolls on, so the card can't cover the rings |
| 2026-12-17 | All jobs share a spot as tall as the longest | The page doesn't jump when the job changes |
| 2026-12-17 | Clicking between two planets picks the nearer one | They sit closer together on phones |

## Timeline

| When | What |
| --- | --- |
| 2026-12-17 | Cloned to this Mac, reviewed, foundations designed and approved |
| 2026-12-17 | Foundations built and checked on `refactor/foundations` |
| 2026-12-17 | Merged to `main` and pushed on Kyle's word. The live files match the repo |
| 2026-12-17 | History rewritten to remove AI credit lines, and pushed. The old history is in `~/developer/project/daedalus-before-credit-removal-2026-12-17.bundle`; don't upload it, and delete it when it's no longer wanted |
| 2026-12-17 | New content built and checked on `feat/content` |
| 2026-12-17 | Content merged to `main` and pushed on Kyle's word |
| 2026-12-17 | New opening screen mocked up and designed |
| 2026-12-17 | Opening screen built and checked on `feat/opening` |
