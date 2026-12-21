# Proof: foundations

Checked on 2026-12-17 on the branch `refactor/foundations`, against the design's "Done when" list. "Compared" means the old and new pages were loaded side by side in Chrome 156 and measured by script.

- [x] **Looks the same.** At 1280 x 800, all 72 pieces of text have the same position, size, font and colour in dark and light, except the logo and greeting, whose colour typo was fixed. At 375 x 812, the differences are the two-row bar and the wider experience section, which makes the page 73 px shorter.
- [x] **Same words.** Every piece of text on the old page is on the new one. The four jobs were copied out of the old script by code.
- [x] **Under 250 KB.** 221,604 bytes, from about 7.6 MB. The web font is extra, as before.
- [x] **A job added only in the HTML works.** A fifth block got its own ring, planet and card. It was on a test page, not in the repo.
- [x] **Planets stay on screen.** Tests cover a full orbit at eight canvas widths from 280 to 850 px.
- [x] **The phone bar fits.** At 320, 375 and 430 px, scrolled and not: everything on screen, nothing touching. Also at 481 and 768.
- [x] **No wasted drawing.** The solar system drew 0 frames off screen in the browser. Hidden tabs are covered by a test with a stand-in browser.
- [x] **Same speed at 60 and 120 Hz.** Covered by a test.
- [x] **Colours in one place.** Covered by a test.
- [x] **No location or phone details in the photo.** Covered by a test, and macOS finds none.
- [x] **Everything still works.** Each planet, quick clicks between planets, the theme button, back to top and `hello`, with no console errors.
- [x] **Reduced motion.** Nothing drew by itself, no confetti, and all four planets could be picked. The setting was simulated.

Also checked: with no JavaScript, all four jobs and the tagline show. If the planets fail to start, the jobs stay as a list and the theme button still works.

After publishing: every live file matched the repo, and the live page at 375 x 812 showed the two-row bar, the upright planets and the photo in HDR, with no console errors.

## Not shown

- [ ] A real phone. These were phone-sized windows in Chrome.
- [ ] Safari and Firefox.
- [ ] A real 120 Hz screen.

# Proof: content

Checked on 2026-12-17 on the branch `feat/content`, in Chrome 156 at 1280 x 800 and 375 x 812.

- [x] The flight log opens on Averis, and all five planets can be picked.
- [x] Argus and Asteria link to their public repos. Covered by a test.
- [x] On phones, the 1 MB demo isn't downloaded until it's near. Desktop Chrome fetches it early, after the rest of the page.
- [x] With reduced motion on, a still picture replaces the demo. Covered by a test of the HTML only.
- [x] Every light mode text colour has a contrast of at least 3 to 1. Job names were judged by eye.
- [x] No sideways scrolling on phones, and no console errors.

## Not shown

- [ ] The Argus results. They come from its README and weren't run again.
- [ ] Safari, Firefox and a real phone.

# Proof: opening screen

Checked on 2026-12-17 on the branch `feat/opening`, in Chrome 156, with caching off.

- [x] **Everything fits.** At 1280 x 800, 768 x 1024, 375 x 812 and 375 x 667, plus 320 x 568 and 740 x 360: the name, sun and tagline are on screen and don't touch. Measured by script in dark mode; light mode was looked at on desktop.
- [x] **The rings stay clear** of the menu and the card. Tests cover every job, a full orbit and the whole scroll on eight screens. In the browser, every planet name stayed above the card.
- [x] **Every job can be reached** by the Older button, which takes keyboard focus. Clicking was tried on one planet, with a simulated click.
- [x] **A photo changes only the sun.** The same checks pass with it.
- [x] **Reduced motion:** the same checks pass. The setting was simulated.
- [x] **No JavaScript, a script that won't load, and planets that fail to start:** all five jobs show as a plain list.
- [x] **Under 250 KB,** and that allows for a photo the page doesn't load yet. Covered by a test.
- [x] Reloading halfway down keeps the place. Turning a phone on its side measures again. Nothing is drawn off screen, and there are no console errors.

On short phones the longest job needs a little more scrolling, because it can't fit under the rings.

## Not shown

- [ ] A real phone, real touch, Safari and Firefox.
- [ ] Smoothness on a slower device.

# Proof: opening adjustments

Checked on 2026-12-17 on the branch `feat/opening-tweaks`, in Chrome 156, with caching off.

- [x] Picking a planet on the opening goes to the Flight Log with that job showing, at six screen sizes and with reduced motion.
- [x] The picked job slides in and flares in its colour. Looked at part-way through.
- [x] The name, sun, planet names and tagline don't overlap at those six sizes.
- [x] The photo is square, upright and has no location or device details.
- [x] A 900 x 230 window draws without errors, and recovers when it grows. This crash was on the live site too.
- [x] With no photo, the plain sun still works.

## Not shown

- [ ] A real phone, real touch, Safari and Firefox.

# Proof: new photo in the sun

Checked on 2026-12-21 on the branch `feat/sun-photo`, in the desktop app's built-in browser.

- [x] All 48 tests pass, including square, upright, no location or phone details, and page weight.
- [x] Looked at in the sun in dark and light mode, and in dark mode at 375 x 812.

## Not shown

- [ ] A real phone, Safari and Firefox.
- [ ] At full size the hair has a slightly hard edge. It's hard to see in the circle.
