# CH.2B.1 verification checkpoint — 2026-12-24

## Scope and provenance

The fetched main baseline is unchanged from CH.2A. No application runtime or dataset
was changed. New files are `.gitignore`, `_headers`, `README.md` and this record.
Preparation is reviewable; this record is not a production release approval.

Static verification passed: exact output allowlist, byte parity between source and
staged output, exact two-origin CSP, no conflicting X-Frame-Options, no runtime diff,
and no build/package dependency introduction. Output contains no documentation,
editor configuration, example embed, test harness or Git internals.

## Browser evidence and limitations

Browser extension attachment failed with a desktop network-policy compatibility
error. Native Chrome allowed fresh same-origin measurement-harness tests of staged
files. Frames used `allow-scripts allow-same-origin` and actual CSS-pixel widths;
heights below are rounded-up body heights, not iframe viewport heights.

Native browser focus changed during the overnight matrix run. Do not count that
partially completed run as a pass. All listed initial and evening measurements below
were observed; the overnight measurements explicitly marked CH.2A are historical.

Cross-origin (separate localhost ports), keyboard, full-game and resource-loading
checks from CH.2A remain relevant because runtime bytes are unchanged, but were not
fully repeated against staging in CH.2B.1. Fresh standalone verification at every
width, all interactive states at every width, complete console/network inspection,
physical touch tests, 200% zoom and actual Current Story integration remain open.
No assertion of zero browser errors or universally unclipped controls is made.

Local Python hosting does not apply Cloudflare `_headers`; no live HTTPS CSP test,
Cloudflare resource creation or public deployment occurred.

## Shifts measurements

| Actual iframe width | Day (px) | Evening (px) |
| ---: | ---: | ---: |
| 1152 | 579 | 532 |
| 1078 | 579 | 532 |
| 736 | 570 | 547 |
| 343 | 990 | 990 |
| 288 | 1089 | 1042 |
| 539 | 846 | 849 |
| 540 | 820 | 823 |
| 541 | 735 | 735 |
| 575 | 663 | 616 |
| 576 | 663 | 616 |
| 577 | 663 | 616 |
| 599 | 639 | 593 |
| 600 | 639 | 593 |
| 601 | 639 | 593 |

All these measurements had document scrollWidth equal to clientWidth: no horizontal
overflow measured. All evening selections were executed through real browser controls.
The app has a 540px breakpoint. 575/576/577 checks cover widths around Current's
36rem reference, but do not substitute for testing the actual parent-page viewport.

CH.2A separately verified all three selections and Tab + Space in a cross-origin
sandboxed iframe. At 288px the historical Overnight height was 951px. Its full new
matrix remains unverified after interruption. Focus styling is present in unchanged
source; screen-reader and complete current keyboard verification remain outstanding.

## Recommendation and completion checklist

Initial heights: 900px desktop / 1150px mobile, replacing the earlier 650px desktop
proposal because a narrower iframe can be tall even when the parent is desktop.
Do not disable internal scrolling. Height recommendations are not visual sign-off.

- [x] Initial and Evening states at all requested widths and relevant boundaries.
- [x] Static staged inventory, CSP contents and unchanged application bytes.
- [ ] Complete fresh Overnight and keyboard/focus checks at requested widths.
- [ ] Standalone and separate-origin staging verification at requested widths.
- [ ] Console/network inspection, zoom, touch device and real Story integration.
- [ ] Verify real HTTPS response headers after separately authorized deployment.

Do not change the existing GitHub Pages deployment during preparation.
