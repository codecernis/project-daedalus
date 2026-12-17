# Status

Read this first. Evidence is in [PROOF.md](../PROOF.md).

## Now

The rebuilt foundations are live from `main` at <https://codecernis.github.io/project-daedalus/>: small modules, jobs in the HTML, a 222 KB page. Pushing `main` publishes the site.

## Open

- Kyle: look at it on a real phone. Safari and Firefox are unchecked too.
- Next: update the information. UOB ends in January 2026 with nothing after it, Asteria is missing, and no project card has a link.
- Faults that were there before and were left alone: in light mode, the mSix&Partners name, the "Data" label and the spaceship are nearly invisible.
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
| 2026-12-17 | Clicking between two planets picks the nearer one | They sit closer together on phones |

## Timeline

| When | What |
| --- | --- |
| 2026-12-17 | Cloned to this Mac, reviewed, foundations designed and approved |
| 2026-12-17 | Foundations built and checked on `refactor/foundations` |
| 2026-12-17 | Merged to `main` and pushed on Kyle's word. The live files match the repo |
