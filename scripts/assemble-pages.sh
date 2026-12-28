#!/bin/sh
# Assemble every pinned release. Requires only POSIX shell and Git.
set -eu
cd "$(dirname "$0")/.."
fail() { echo "Assembly failed: $*" >&2; exit 1; }
# Pages may clone shallowly. Full history is required for preservation checks.
if [ "$(git rev-parse --is-shallow-repository)" = true ]; then
  git fetch --unshallow origin
fi
[ "$(git rev-parse --is-shallow-repository)" = false ] || fail "full Git history required"
[ -f releases.tsv ] || fail "missing release catalog"
[ -f _headers ] || fail "missing root headers"
# Format: version full-source-SHA candidate|published explicit-runtime-files...
awk '
  /^#/ || NF == 0 { next }
  $1 !~ /^v[1-9][0-9]*$/ || length($2) != 40 || $2 ~ /[^0-9a-f]/ ||
  ($3 != "candidate" && $3 != "published") || NF < 4 { exit 1 }
  seen[$1]++ { exit 1 }
  { for (i=4;i<=NF;i++) {
      if ($i !~ /^[A-Za-z0-9][A-Za-z0-9._-]*$/ || file[$1,$i]++) exit 1
    }; count++ }
  END { if (!count) exit 1 }
' releases.tsv || fail "invalid or duplicate catalog entry/asset"
stage=$(mktemp -d .pages-output.tmp.XXXXXX)
trap 'rm -rf "$stage"' EXIT HUP INT TERM
# Every version recorded on this branch ancestry must remain in the catalog.
# Once published, revision, status and inventory are immutable without an
# explicitly reviewed exceptional change to this guard.
git log --format=%H -- releases.tsv > "$stage/history"
while IFS= read -r revision; do
  git show "$revision:releases.tsv" > "$stage/previous"
  awk '
    FNR==NR { if ($0 !~ /^#/ && NF) { current[$1]=$0 }; next }
    /^#/ || NF==0 { next }
    !($1 in current) { exit 1 }
    $3=="published" && current[$1]!=$0 { exit 1 }
  ' releases.tsv "$stage/previous" || fail "omitted historical version or changed published release"
done < "$stage/history"
rm "$stage/history"
[ ! -f "$stage/previous" ] || rm "$stage/previous"
while read -r version revision status files; do
  case "$version" in ''|'#'*) continue ;; esac
  git cat-file -e "$revision^{commit}" || fail "source revision unavailable: $version"
  mkdir "$stage/$version"
  # Asset names are restricted above, so deliberate word splitting is safe.
  for asset in $files; do
    [ "$(git cat-file -t "$revision:$asset")" = blob ] || fail "not a runtime file: $version/$asset"
    git show "$revision:$asset" > "$stage/$version/$asset" || fail "missing asset: $version/$asset"
  done
  [ -f "$stage/$version/index.html" ] || fail "missing entry point: $version"
done < releases.tsv
cp _headers "$stage/_headers"
# Replace only this generated directory after all validation/export succeeds.
[ ! -L .pages-output ] || fail "output must not be a symlink"
rm -rf .pages-output
mv "$stage" .pages-output
trap - EXIT HUP INT TERM
echo "Assembled all pinned releases in .pages-output/"
