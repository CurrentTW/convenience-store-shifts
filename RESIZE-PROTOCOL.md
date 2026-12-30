# Current embed resize protocol v1

CH.4.1 implementation; feature review only. Live approved-parent verification remains pending after separately approved deployments. No content/authoring schema or CMS contract changes.

## Trusted registration

Current's CustomHtmlAppDefinition can opt into `resize: 'content-v1'`. Only
convenience-store-shifts opts in. The expected child origin is derived with
`new URL(definition.hostedUrl).origin` from repository code. No URL, height,
sandbox, identity or resize setting comes from ArchieML. Existing Game remains
unchanged. Keep initial CSS fallback at 900px desktop / 1150px at parent widths
at or below 36rem. An inline height is set only after a valid response.

## Messages

Parent initialization/request (only these keys):

```json
{"type":"current:embed:init","version":1,"session":"<fresh UUID v4>"}
```

Child response/update (only these keys):

```json
{"type":"current:embed:height","version":1,"session":"<echoed UUID v4>","height":579}
```

Height is a finite number in CSS pixels, inclusive range 100–6000. Parent rounds
up. Zero, negative, NaN, Infinity, strings, out-of-bounds values, arrays, missing
or additional fields, wrong types/versions and stale sessions are ignored.
Messages carry only protocol metadata and intrinsic height, never Story data,
credentials, editor identity, markup, scripts, CSS or URLs.

## Parent lifecycle and security

For each opted-in frame, require both exact `event.origin` and
`event.source === iframe.contentWindow`, then validate payload and current
session. Each instance/load gets a fresh random UUID; load clears pending work
and reverts to fixed height before initializing again. Send only to the exact
registered child origin. Install the message/load listeners before the first
request. Retry up to ten requests, 500ms apart; stop retries on a valid response.
A later lazy iframe load always starts a new session even after retries expire.

Coalesce valid updates to one trailing application per 100ms; duplicates do not
write the DOM, and a flood cannot create an unbounded timer queue. Unmount/source
change removes listeners, clears retry/update timers and clears accepted height.
The controller can change only numeric height, never src, sandbox, app ID or
publication eligibility. Same-origin sibling frames cannot speak for each other.
Sandbox remains `allow-scripts allow-same-origin`; no overflow is hidden.

## Compatible child implementation

Shifts loads `embed-resize.js` after its existing markup. It does nothing when
standalone. Accept init only from `window.parent` and exactly either:

- https://current-preview.pages.dev
- https://thecurrentsnews.com

Validate the exact schema and UUID, then reply only to that validated origin.
Never use a wildcard target. Observe the intrinsic `main` container with one
ResizeObserver. Its bounding-box height includes padding; add offsetTop and
bottom margin. Do not measure document scrollHeight or a viewport-min-height
container: those cannot reliably shrink and can cause feedback loops.

Observe size changes, window resize and font readiness/loading completion. Shift
switching changes intrinsic layout and triggers the observer. Schedule at most
one timeout plus animation-frame measurement, suppress unchanged integer heights,
and disconnect/cancel/remove handlers on pagehide. Preserve original content,
CSS, keyboard behavior and standalone interaction. Apps with viewport-coupled
layouts must first provide an intrinsic measurement container; do not copy this
measurement blindly to them.

## Fallback and bounds

Until a valid reply, legacy/unresponsive apps keep fixed responsive heights and
normal internal scrolling. Untrusted/stale replies never clear the fallback.
Content beyond the supported maximum must be reviewed rather than silently
clamped or clipped. A previously accepted height remains until the next accepted
update or load/unmount reset; normal iframe scrolling remains available if a
later update is unavailable. Protocol throttling can introduce a brief delay
(roughly two 100ms stages) after reflow; it does not continuously animate height.

## Registration, releases, deployment and rollback

Future apps must use a reviewed canonical HTTPS registration, matching shared
publication eligibility, intrinsic sizing and exact approved parent origins;
opt in only after protocol and responsive tests. Registration does not confer
publication readiness. No Apps Script bundle changes are required for this
frontend-only capability.

Shifts v1 remains candidate. Runtime source is pinned to
`0c1006e6e2c0fc214ee96b5c6c4ef310fb5fffd6`; asset allowlist is
`index.html embed-resize.js`. The canonical `/v1/` URL is unchanged. Existing
assembly/history/published-release guards are unchanged. Adding v2 emits another
directory and preserves pinned v1 bytes; candidate source changes remain explicit
reviewed catalog changes. Published versions cannot change source/status/assets.

After separate approval, merge/deploy Shifts first so the compatible child is
available at `/v1/`; the older Current parent safely ignores it. Verify bytes and
headers, then merge/deploy Current. Do not expand CSP for hash-specific preview
URLs or localhost. Verify on the stable approved Current parent after Access
login. Roll back Current opt-in/controller first to fixed heights; if needed,
restore the candidate Shifts source/allowlist through a reviewed catalog commit.
Never rewrite a published release or broaden CSP as rollback. No merge/deploy
or publication-ready/published promotion is part of this feature.

## Local evidence and limits

Separate-origin local fixture copies substituted exact local origins only in
those disposable copies. Repository CSP and trusted production URLs stayed
unchanged. Temporary copies were removed before final builds; screenshots and
measurements are outside both repositories.

All Day/Evening/Overnight states were measured at parent widths
1920, 1440, 1024, 768, 375, 320, 1110, 571, 572, 573, 576 and 577.
This covers actual iframe widths 1152, 1078, 736, 343 and 288, the child 540px
breakpoint and parent 36rem boundary. Content/allocated heights match after
resizing, with no horizontal overflow or inner vertical scroll range. All
required rows and controls remain inside the frame. Keyboard Tab/Enter and Space,
multiple independent frames, reload, remount, silent fallback and an initially
8000px-offscreen lazy iframe passed. Source/identity/stale/malformed/flood cases
are deterministic unit tests, not a claim of live security verification.

| Iframe width | Day | Evening | Overnight |
| --- | --- | --- | --- |
| 1152 / 1078 | 579 | 532 | 538 |
| 736 | 570 | 547 | 553 |
| 343 | 990 | 990 | 969 |
| 288 | 1089 | 1042 | 951 |

Baseline mobile Day also fit inside 1150px with no inner scrolling. The reported
incomplete owner screenshot could not be reproduced; original images were not
attached, so screenshot capture versus a different live environment is unresolved.
Do not treat screenshots or local fixtures as all CH.4a interaction/publication
checks. Actual live approved-parent auto-resize, physical devices, zoom and assistive
technology remain NOT TESTED. Existing publication blockers are covered by the
Current regression suite, but live CMS actions are not performed here.
