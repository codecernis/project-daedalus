# Checks

Every fault found becomes a check, so it can't come back. Run them with `node --test`.

| When | Fault | Check |
| --- | --- | --- |
| 2026-12-17 | Stripping the photo's details also stripped its rotation, so it showed sideways | `tests/site.test.js`: stored upright and square |
| 2026-12-17 | The photo's GPS location was public | `tests/site.test.js`: no location or phone details |
| 2026-12-17 | Planets ran off the side of phones | `tests/orbits.test.js`: nine widths, full orbit |
| 2026-12-17 | On desktop, the outer planet ran a few pixels off the top and bottom | `tests/orbits.test.js`: top and bottom, at nine widths |
| 2026-12-17 | Light mode text was too faint to read | `tests/content.test.js`: contrast of at least 3 to 1 |
| 2026-12-17 | On a phone on its side, planets were bigger than the sun | `tests/orbits.test.js`: the sun is always bigger |
| 2026-12-17 | Dark mode's small text was too faint | `tests/content.test.js`: the contrast check covers both themes |
| 2026-12-17 | A planet's name slipped behind the sun | None automatic. Look at the Flight Log at 375 x 667 |
| 2026-12-17 | A browser check passed on old, cached scripts | Serve with `Cache-Control: no-store` when checking |
| 2026-12-17 | Drawing crashed in a very short window | `tests/orbits.test.js`: a window with almost no room |
| 2026-12-17 | The photo check raised a false alarm on chance letters in the pixels | `tests/site.test.js` reads only the photo's headers. Run with `PHOTO=` on a photo that has a location to see it fail |
| 2026-12-17 | A dropped script made browser checks fail at random | The test server's queue was too short. Use a longer one |
| 2026-12-17 | The top bar ran off the side of phones | None automatic, as it needs a browser. Look at 320 and 375 px, scrolled and not |
