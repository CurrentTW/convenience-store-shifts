# Convenience Store Shifts

A framework-free interactive clock about convenience-store work across three shifts.
All editorial text, CSS, JavaScript and SVG are in `index.html`. No package manager,
compilation, external APIs, external fonts or runtime dependencies are needed.

## CH.2B.1 baseline and scope

Remote `main` fetched on 2026-12-24: `70c2b87c9340cafd216ab0e5fe6ab2434682c7ca`,
identical to CH.2A. Application HTML, editorial content, visuals and interactions are
unchanged. This preparation adds deployment metadata and documentation only.

## Local development and deployable inventory

From the repository root:

```sh
python3 -m http.server 4184 --bind 127.0.0.1
```

Open `http://127.0.0.1:4184/`. Stop with Ctrl-C. No installation is needed.

The deployable inventory is exactly `index.html` and `_headers`.
Stage it in a **fresh checkout**, from the repository root:

```sh
mkdir .pages-output && cp index.html _headers .pages-output/
```

This is file copying, not compilation or a new build system. `mkdir` intentionally
fails if the directory exists, preventing stale output from being silently reused.
For repeat local packaging use a fresh checkout or a separately reviewed clean output
directory. `.pages-output/` is ignored by Git. Do not deploy the whole repository:
README, verification notes, Git internals and local test harnesses are excluded.
To serve the exact staged output, add `--directory .pages-output` to the server command.

## Proposed Cloudflare Pages settings

| Setting | Value |
| --- | --- |
| GitHub organization | `CurrentTW` |
| Repository | `convenience-store-shifts` |
| Project name | `current-convenience-store-shifts` (proposed) |
| Production branch | `main` |
| Framework preset | None |
| Root directory | Blank / repository root |
| Build command | `mkdir .pages-output && cp index.html _headers .pages-output/` |
| Build output directory | `.pages-output` |
| Environment variables | None |

Use a clean build checkout; do not configure an output-directory cache. There is no
npm or framework build. The explicit copy step replaces CH.2A's broad root-directory
output recommendation so documentation and development files are not published.

## Existing GitHub Pages and future migration

The existing deployment is `https://currenttw.github.io/convenience-store-shifts/`,
served from `main` at the repository root. CH.2B.1 does not change its configuration,
source branch or deployed content. Pushing this preparation feature branch is not a
request to deploy it. Do not merge until the owner schedules the next step.

After a separately authorized Cloudflare deployment passes verification, make that
returned URL the canonical Current registration. Retain the GitHub Pages deployment
until the owner explicitly approves retirement or redirects; do not silently maintain
two independently updated canonical versions. `_headers` is a Cloudflare feature,
not a GitHub Pages header configuration.

## Responsive behavior and initial iframe heights

The app caps its content at 800px and stacks at iframe viewport widths <=540px.
Shift changes alter content height. Recommend **900px desktop / 1150px mobile** as
initial fixed heights; these are not a new renderer contract or final visual sign-off.
The desktop proposal supersedes CH.2A's 650px: boundary testing found up to 849px near
539px iframe width. Current's 36rem height switch uses the parent viewport, whereas
this app's breakpoint uses the iframe viewport. Test both together in the actual
Story and retain internal scrolling if content exceeds the frame (including zoom).

Native buttons provide Tab/Shift-Tab and Enter/Space operation, `aria-pressed`,
focus outlines and a polite details region. No touch-device certification is claimed.
See `VERIFICATION.md` for measured states and outstanding checks.

## Embedding policy

`_headers` contains exactly:

```text
/*
  Content-Security-Policy: frame-ancestors https://current-preview.pages.dev https://thecurrentsnews.com
```

Keep the application on an origin separate from Current. Retain the Current iframe
contract `sandbox="allow-scripts allow-same-origin"`, lazy loading, full container
width, and fixed heights. No broader sandbox permissions, automatic resize protocol,
raw HTML authoring, or arbitrary authored URLs are introduced.

The two named HTTPS parent origins are the entire allowlist. Add a specific
additional Current preview origin only after approval; never allow all Pages sites.
The app's own deployment URL is not a parent-origin requirement. Do not add
conflicting X-Frame-Options headers. This header does not restrict top-level visits
or make static files private.

Python's static server ignores `_headers`. Local tests therefore verify application
behavior, not enforcement of the production CSP. After deployment inspect real HTTPS
responses, verify embedding from both approved Current origins, and verify rejection
from an unapproved origin. Do not change Current's Cloudflare Access configuration.

## Editorial release policy — recommendation, not implemented

Use one independent Pages project for this repository. The stable project root URL
is mutable: a new production deployment replaces it. Do not treat a Git commit noted
in a document as sufficient to freeze the contents of that URL.

Before the first published Story, approve a simple immutable release directory such
as `/v1/`, containing that edition's HTML and all local assets. Keep every previously
published version directory in every later production output; never overwrite it
with a new editorial edition. Future editions use `/v2/`, etc. Register a new Current
App ID for a materially changed edition so previous Stories keep their original
mapping. Corrections affecting a published edition require an explicit editorial
decision and recorded release, not an automatic update from development.

Record the full Git SHA, release path, deployment ID, canonical URL, date and approval.
Use reviewed changes on `main` for production and feature branches for development.
Hash-based Pages deployment URLs are useful QA references but are not an archival
guarantee: deployment retention/deletion can make them unavailable. External fonts,
Mapbox services and basemap data are also not frozen by preserving local files.

This change does not create `/v1/`, migrate paths, configure branch deployment,
create hosting resources, or change Current registrations. When eventually registered,
this application must start as `preview-only`. Publication eligibility and CMS work
are separate tasks.

## Before CH.2B.2

1. Review this feature branch; do not merge or deploy as part of CH.2B.1.
2. Approve the release-path recommendation and any application-specific conditions above.
3. Check the Cloudflare account for existing projects and confirm the canonical project
   name. Proposed names are not confirmed hosts. Grant only necessary GitHub repository
   access in the later authorized setup; preserve repository visibility.
4. Complete the outstanding verification in `VERIFICATION.md`. Decide on any proposed
   runtime corrections before claiming publication readiness.
5. In the separately authorized deployment task, configure the settings above, deploy
   an approved revision, and record the returned hostname and full commit.
6. Verify HTTPS resources, real embedding headers, browser console/network results,
   and the complete interactive flow on desktop and a real touch device.
7. Continue to Current registry integration only in CH.3. Keep `preview-only` until
   actual Story integration passes. No Current main-site or CMS changes belong here.

References: [Pages headers](https://developers.cloudflare.com/pages/configuration/headers/),
[build settings](https://developers.cloudflare.com/pages/configuration/build-configuration/),
[deployment retention](https://developers.cloudflare.com/pages/platform/limits/).
