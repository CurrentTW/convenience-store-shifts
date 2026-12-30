# Convenience Store Shifts

CH.2B.1c pre-deployment review checkpoint: **2026-12-29 (Asia/Tokyo)**.
Framework-free static application. No runtime, editorial, visual or dataset changes.

Fetched remote main: `70c2b87c9340cafd216ab0e5fe6ab2434682c7ca` (unchanged from CH.2A).
Starting local/remote feature HEAD: `377385ce32efa5c1e0c04babcd04ae7b4eb1dd1b`.
Continue `feat/ch-2b-1-embedding-preparation`; no merge or deployment in this task.
Owner approved `/v1/` versioned output. Both eventual registrations remain preview-only.

Exact generated output:

```text
.pages-output/
  _headers
  v1/
    index.html
```

The inventory was checked against HTML, CSS and JavaScript references. No source-path
adjustments were necessary. The generated output is not committed.

## Reproducible versioned assembly

Run from a Git checkout at the repository root:

```sh
sh scripts/assemble-pages.sh
python3 -m http.server 4194 --bind 127.0.0.1 --directory .pages-output
```

Open `http://127.0.0.1:4194/v1/`. For unversioned development only, serve the
repository root instead. Do not confuse development source with the pinned output.
No npm, framework, compilation, package installation or token substitution is used.
The assembly script requires POSIX shell utilities and Git. It fetches full history
from `origin` only if the checkout is shallow; unavailable history causes failure.
Keep build Git access available, including access to this repository's history.
Do not rewrite the release branch history or remove pinned source commits.

`releases.tsv` records each version, full source Git SHA, candidate/published status
and explicit runtime file allowlist. Assembly exports Git blobs from that SHA, never
from current development files. Missing assets, missing commits, duplicate/invalid
entries and missing entry points fail the build. All versions in the catalog are
assembled. Full ancestor catalog history is checked: a previously recorded version
cannot be omitted. A previously `published` record cannot change its source SHA,
status or inventory without an explicitly reviewed exceptional guard change.

Output is staged first; validation failure leaves the previous output untouched.
Successful assembly replaces only the generated `.pages-output/` directory. The
output and temporary assembly directories are ignored by Git. Only allowlisted
runtime assets and the root `_headers` are deployed; `.git`, `.vscode`, README files,
verification records, embed examples, test harnesses and scripts are excluded.
No large dataset is duplicated in tracked release directories.

## Preservation and release procedure

**v1 is a release candidate, not frozen or published.** Its recorded source revision
is in `releases.tsv`. Working-tree source edits do not alter the v1 output. Candidate
repinning requires a reviewed source commit plus an explicit catalog update and
verification record; do not merely edit source and assume packaging picked it up.

Before publication, record approved source SHA, checksums, canonical `/v1/` URL,
deployment ID, approval/date and verification evidence, then approve the catalog
status transition to `published`. Publication has not occurred in this task.

For v2: commit the reviewed runtime source; append a `v2 <full-SHA> candidate <files>`
record to `releases.tsv`, retaining every older record. Assemble and verify both
`/v1/` and `/v2/`. Use a new Current registry ID for a materially different edition;
previous Stories must retain their previous mapping. Never regenerate v1 from v2
source. The stable project root and mutable branch preview URLs are not immutable
release references. Git history and the retained catalog supply reproducibility;
Pages deployment URLs alone are not archival storage.

Exceptional security/operational fixes (including token rotation after publication)
require a separate reviewed change recording reason, owner approval, old/new source
SHAs, affected editions, regression checks and rollback plan. Prefer a new edition
when possible. If an existing published path must change, explicitly amend the
preservation guard with a narrow reviewed exception and retain the historical record;
never silently weaken it or relabel the published row as candidate. This preparation
adds no exception mechanism. External services/basemaps/fonts remain external and
are not frozen by preserving local assets.

## Embedding policy

The unchanged `_headers` is copied to the deployment output root:

```text
/*
  Content-Security-Policy: frame-ancestors https://current-preview.pages.dev https://thecurrentsnews.com
```

The path rule covers `/v1/` and other static responses. It contains no wildcard parent
origin and no X-Frame-Options. Keep a separate application origin and the Current
sandbox `allow-scripts allow-same-origin`. No automatic iframe resizing, arbitrary
ArchieML URL, raw HTML, registry, schema or CMS changes are part of this task.

Python does not enforce `_headers`. Local testing does not verify live CSP. CH.2B.3
must inspect actual HTTPS responses and test both allowed parents and a disallowed
parent. This policy controls framing, not top-level access or file confidentiality.
No Cloudflare Access configuration changes are authorized or required here.

## Cloudflare Pages settings for CH.2B.2

| Setting | Value |
| --- | --- |
| Repository | `CurrentTW/convenience-store-shifts` |
| Proposed project | `current-convenience-store-shifts` |
| Production branch | `main` after separately approved review/merge |
| Framework preset | None |
| Root directory | Blank / repository root |
| Build/assembly command | `sh scripts/assemble-pages.sh` |
| Build output directory | `.pages-output` |
| Environment variables | None; no runtime-token substitution exists |
| Proposed application URL | `https://current-convenience-store-shifts.pages.dev/v1/` |

Names/hostnames are proposed, not reserved or verified. Git integration must be
approved by the organization owner for the selected repository only (including
private-repository read access where applicable), with the integration's required
repository/build permissions. Do not grant broad unrelated repository access.
Check existing projects and branch deployment settings before setup; connecting a
repository can initiate a deployment and belongs only to the authorized next phase.
The shell command assembles files; it does not call a deployment API.

## Owner steps before and during the next phase

1. Review this existing feature branch and verification record. Resolve the remaining
   conditions below; do not merge or deploy in CH.2B.1c.
2. Confirm the Cloudflare project name, account and repository access. Review branch
   deployment controls to prevent unintended feature-branch deployments.
3. Complete application-specific prerequisites and outstanding tests. Approve a
   release candidate revision; game token configuration must be finalized first.
4. In separately authorized CH.2B.2, approve the merge/revision and configure the
   settings above. Record the actual returned hostname and deployed SHA.
5. In CH.2B.3, verify `/v1/`, all assets, headers, allowed/disallowed framing,
   console/network, separate-origin sandbox, real-device behavior and preserved
   versions. Do not equate a successful Pages build with publication readiness.
6. Subsequent Current registration must remain **preview-only** until separate
   publication-readiness approval. Current registry and CMS remain untouched here.

References: [Pages build settings](https://developers.cloudflare.com/pages/configuration/build-configuration/)
and [Pages headers](https://developers.cloudflare.com/pages/configuration/headers/).

## Application behavior and limitations

All editorial content, CSS, JavaScript and SVG remain in `index.html`. No external
fonts, APIs or runtime libraries are required. Existing GitHub Pages configuration
and main are unchanged. Retain that deployment until an explicitly approved future
canonical Cloudflare migration; this branch does not redirect or retire it.

Recommend initial fixed heights **900px desktop / 1150px mobile**. The app stacks at
iframe widths <=540px; Current's 36rem height switch uses the parent viewport.
An iframe may therefore be narrow while its parent uses desktop height. Preserve
scrolling and test the actual Story combination. No renderer change is included.
All three states and measured width boundaries are in `VERIFICATION.md`; true touch,
zoom, complete standalone viewport verification and actual Story testing remain open.

CH.2B.1c classification: **B — verification/operational conditions remain**. The
complete feature diff contains only `.gitignore`, `README.md`, `VERIFICATION.md`,
`_headers`, `releases.tsv` and `scripts/assemble-pages.sh`. `index.html` remains
byte-identical to main and to v1 source `70c2b87c9340cafd216ab0e5fe6ab2434682c7ca`.
The release guards and all 14 same-origin width/state measurements were rerun.
See the current checkpoint at the top of `VERIFICATION.md` for evidence limits.


## CH.4.1 candidate resize capability

`embed-resize.js` implements the [Current resize v1 contract](RESIZE-PROTOCOL.md)
for the two existing approved parents. It leaves standalone content, styles and
interaction unchanged. Candidate v1 now pins runtime commit
`0c1006e6e2c0fc214ee96b5c6c4ef310fb5fffd6`, with `index.html embed-resize.js`
allowlisted. Canonical URL remains `https://convenience-store-shifts.pages.dev/v1/`.
No deployment or published/frozen promotion is included.

Verify with `node scripts/verify-resize.mjs`, `node scripts/verify-releases.mjs`
and `sh scripts/assemble-pages.sh`. The release verifier uses disposable local
clones; it never marks this repository's candidate published.
