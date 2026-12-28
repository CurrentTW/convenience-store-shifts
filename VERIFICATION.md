# CH.2B.1 Final verification — 2026-12-29 (Asia/Tokyo)

This record supersedes the incomplete 2026-12-24 checkpoint. Only checks explicitly
listed as executed below count as PASS. v1 remains a candidate, not a frozen or
published release. No merge, hosting resource, deployment or Current change occurred.

## Static and release-preservation tests

PASS for both repositories:

- Fetched main and feature refs match the owner-provided baselines/starting HEADs.
- Source runtime bytes remain identical to the baseline; no dependency introduction.
- Exact allowlisted output, root `_headers`, no documentation/development files.
- Pinned Git blobs equal staged assets; repeat assembly produces identical bytes.
- Editing development `index.html` in an isolated test clone does not alter v1 output.
- A required missing asset causes nonzero exit and retains the prior successful output.
- A synthetic v2 record emits both v1 and v2; all v1 bytes remain unchanged.
- Removing v1 after committing a catalog in an isolated fixture causes nonzero exit.
- Downgrading a historically published record to candidate causes nonzero exit.
- Shell syntax and Git whitespace checks pass. No test commits were made on the real
  feature branches; preservation mutation tests ran in disposable local clones.
- Both actual clones initially had shallow history; full history was fetched. Build
  environments must permit that fetch. Cloudflare execution remains NOT TESTED.

Local HTTP checks returned 200 for every allowlisted `/v1/` runtime file. Shutdown
inspection of the local parent-server log also found a browser `/favicon.ico` 404;
that optional harness-root request is not an application runtime asset or a passed
request. It does not establish a deployed-site error. The exact
CSP remains the two approved origins, no X-Frame-Options, and the `/*` path selector.
This is a configuration check only: actual HTTPS/CSP enforcement is NOT TESTED and
belongs to CH.2B.3.

## Browser method and limits

Native Google Chrome was used after extension attachment failed with a network-policy
compatibility error and the in-app browser timed out. The owner authorized use of the
foreground test window. All interactions were real browser UI actions; application
scripts and datasets were not instrumented or changed.

The temporary measurement harness read DOM geometry from same-origin iframes, with
`sandbox="allow-scripts allow-same-origin"`. Heights are rounded-up body content
heights in CSS pixels, not viewport heights. A distinct cross-origin harness used
parent port 4193 and application port 4194 with the same sandbox. Same-origin geometry
measurements are not reported as cross-origin isolation tests. Harnesses are excluded
from deployment and from Git. No iframe auto-resize protocol was added.

Responsive Device Toolbar width entry was unreliable for some standalone sizes.
Only confirmed viewport values are counted. Physical touch, screen-reader testing,
200% zoom, a complete network request audit and real Current Story layout were NOT
TESTED. No universal assertion of zero errors or accessible/unclipped controls is made.

Current's unchanged renderer was read: its height breakpoint is parent `max-width:
36rem`, while app CSS evaluates the iframe viewport. 575/576/577 iframe checks do not
substitute for an actual Current parent-width test. A narrow iframe inside a desktop
parent can need internal scrolling despite passing the mobile-height measurement.

## Shifts test matrix

| Check | 1152 | 1078 | 736 | 343 | 288 |
| --- | --- | --- | --- | --- | --- |
| Same-origin initial and all 3 shift states / heights / horizontal overflow | PASS | PASS | PASS | PASS | PASS |
| Separate-origin Day, Evening, Overnight selection and aria-pressed | PASS | PASS | PASS | PASS | PASS |
| Separate-origin Tab + Space activation | PASS | PASS | PASS | PASS | PASS |
| Standalone exact-width 3 states and Tab + Enter | NOT TESTED | NOT TESTED | PASS | NOT TESTED | PASS |
| Complete console/network audit per width | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED |

Standalone ordinary desktop rendering, all 3 selections and Tab + Enter also passed,
but that initial desktop viewport was not measured. Native AX confirmed pressed state
and keyboard focus. A desktop 1152 cross-origin screenshot showed the visible focus
outline and unobstructed controls. No screenshot-based all-width focus certification
is claimed. All cross-origin shift buttons were operable at every requested width.
The cross-origin desktop test's DevTools Console showed **0 messages** after the
interaction sequence. This is an observed session result, not an all-width audit.

Actual v1 body heights (px), all with document horizontal overflow 0:

| Width | Day | Evening | Overnight |
| ---: | ---: | ---: | ---: |
| 1152 | 579 | 532 | 538 |
| 1078 | 579 | 532 | 538 |
| 736 | 570 | 547 | 553 |
| 343 | 990 | 990 | 969 |
| 288 | 1089 | 1042 | 951 |
| 539 | 846 | 849 | 832 |
| 540 | 820 | 823 | 805 |
| 541 | 735 | 735 | 598 |
| 575 | 663 | 616 | 571 |
| 576 | 663 | 616 | 571 |
| 577 | 663 | 616 | 571 |
| 599 | 639 | 593 | 571 |
| 600 | 639 | 593 | 571 |
| 601 | 639 | 593 | 571 |

The 540px app boundary was checked on both sides. Initial fixed heights remain
**900 desktop / 1150 mobile**. 1150 covers the measured mobile maximum of 1089;
900 covers measured desktop-sized iframe content and the 539px boundary height of
849. If Current places a 288px iframe in a desktop parent, 900 would require up to
189px internal scrolling for the observed Day state. Verify actual Story gutters and
parent breakpoint before final sign-off; do not suppress scrolling.

Classification: **B — remaining verification/operational conditions**. Versioned
preparation is reviewable. Remaining checks include the unconfirmed standalone sizes,
complete console/network matrix, zoom, real device, real Story and CH.2B.3 headers.
No runtime blocker was observed in the executed Shifts interactions. Existing GitHub
Pages deployment and configuration are unchanged.
