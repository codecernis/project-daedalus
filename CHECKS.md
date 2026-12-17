# Checks

Every fault found becomes a check, so it can't come back. Run them with `node --test`.

| When | Fault | Check |
| --- | --- | --- |
| 2026-12-17 | Stripping the photo's details also stripped its rotation, so it showed sideways | `tests/site.test.js`: stored upright, 600 x 800 |
| 2026-12-17 | The first small photo lost the HDR layer | `tests/site.test.js`: keeps its HDR layer |
| 2026-12-17 | The photo's GPS location was public | `tests/site.test.js`: no location or phone details |
| 2026-12-17 | Planets ran off the side of phones | `tests/orbits.test.js`: eight widths, full orbit |
| 2026-12-17 | The top bar ran off the side of phones | None automatic, as it needs a browser. Look at 320 and 375 px, scrolled and not |
