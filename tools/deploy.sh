#!/usr/bin/env bash
# Upload the site to its own hosting (courses subdomain) over SSH.
#
#   tools/deploy.sh check   test the connection and show the site folder on the server
#   tools/deploy.sh site    upload the pages (index.html, js, css, icons, vendor…) — what GitHub Actions also does
#   tools/deploy.sh audio   upload only the audio files the server doesn't have yet (new recordings are not in git); stopped half way? run it again
#
# Settings come from the environment, or from .deploy.env at the repo root (git-ignored):
#   DEPLOY_HOST, DEPLOY_PORT, DEPLOY_USER, DEPLOY_PATH (the site folder on the server), DEPLOY_KEY (private key file)
# No rsync is needed on this machine: files go as a tar stream over ssh, which Git Bash and every Linux/Mac have.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f .deploy.env ] && . ./.deploy.env
: "${DEPLOY_HOST:?set DEPLOY_HOST}" "${DEPLOY_USER:?set DEPLOY_USER}" "${DEPLOY_PATH:?set DEPLOY_PATH}"
PORT="${DEPLOY_PORT:-22}" KEY="${DEPLOY_KEY:-$HOME/.ssh/learnup_courses_deploy}"
# ServerAlive: a connection that went dead ends after a minute instead of hanging
SSH=(ssh -p "$PORT" -i "$KEY" -o IdentitiesOnly=yes -o BatchMode=yes -o ServerAliveInterval=15 -o ServerAliveCountMax=4 "$DEPLOY_USER@$DEPLOY_HOST")

# what the page itself loads; everything else in the repo (tools, syllabus, drafts, docs) stays off the server
SITE=(index.html privacy.html sw.js manifest.webmanifest robots.txt .htaccess css js icons vendor fonts img)

case "${1:-}" in
  check)
    "${SSH[@]}" "echo connected as \$(whoami); mkdir -p '$DEPLOY_PATH' && cd '$DEPLOY_PATH' && pwd && ls -A | head -20; df -h . | tail -1"
    ;;
  site)
    for f in "${SITE[@]}"; do [ -e "$f" ] || { echo "missing: $f" >&2; exit 1; }; done
    # unpack into a fresh folder, then swap it in, so a half-finished upload never serves broken pages
    tar czf - "${SITE[@]}" | "${SSH[@]}" "set -e; cd '$DEPLOY_PATH'; rm -rf .new; mkdir .new; tar xzf - -C .new
      for f in ${SITE[*]}; do rm -rf \"\$f\"; mv \".new/\$f\" \"\$f\"; done; rmdir .new; echo uploaded: ${SITE[*]}"
    ;;
  audio)
    # the server's list of audio files, compared with ours by name and size: only the new ones travel, and the ones recorded again
    # (same sentence, same name). LC_ALL=C: both machines have to sort the same way, or comm compares two different orders
    tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
    list="mkdir -p audio && find audio -type f -name '*.mp3' -printf '%p %s\n' | LC_ALL=C sort"
    "${SSH[@]}" "cd '$DEPLOY_PATH' && $list" > "$tmp/have"
    bash -c "$list" > "$tmp/want"
    LC_ALL=C comm -13 "$tmp/have" "$tmp/want" | sed 's/ [0-9]*$//' > "$tmp/new"
    n=$(wc -l < "$tmp/new") sent=0
    echo "server has $(wc -l < "$tmp/have"), this machine $(wc -l < "$tmp/want"), sending $n"
    # in batches, each unpacked beside the site and moved in only when all of it has arrived: a cut connection loses that batch, never leaves
    # half a recording in its place, and the next run starts from there
    split -a 4 -l "${DEPLOY_BATCH:-1000}" "$tmp/new" "$tmp/batch."
    for b in "$tmp"/batch.*; do
      [ -e "$b" ] || break
      k=$(wc -l < "$b")
      tar czf - -T "$b" | "${SSH[@]}" "set -e; cd '$DEPLOY_PATH'; rm -rf .audio-new; mkdir .audio-new; trap 'rm -rf .audio-new' EXIT
        tar xzf - -C .audio-new; [ \"\$(find .audio-new -type f | wc -l)\" -eq $k ]
        (cd .audio-new && find audio -type d) | while read -r d; do mkdir -p \"\$d\"; find \".audio-new/\$d\" -maxdepth 1 -type f -exec mv -f -t \"\$d\" {} +; done" ||
        { echo "stopped after $sent of $n: the connection was cut or the server refused. Run the same command again, it sends only what is left" >&2; exit 1; }
      sent=$((sent + k)); echo "  $sent of $n"
    done
    # what the pages promise (audio/<code>.txt) against what the server has now
    "${SSH[@]}" "cd '$DEPLOY_PATH' && $list" | sed 's/ [0-9]*$//' > "$tmp/have"
    for l in audio/*.txt; do
      awk -v d="audio/$(basename "$l" .txt)/" '{ sub(/\r$/, "") } /^#/ || !NF { next } $2 != "slow" { print d $1 ".mp3" } $2 != "normal" { print d "slow/" $1 ".mp3" }' "$l"
    done | LC_ALL=C sort > "$tmp/listed"
    LC_ALL=C comm -13 "$tmp/have" "$tmp/listed" > "$tmp/missing"
    if [ -s "$tmp/missing" ]; then
      echo "NOT COMPLETE: $(wc -l < "$tmp/missing") clips of audio/*.txt are not on the server (and not on this machine), like:" >&2; head -3 "$tmp/missing" >&2; exit 1
    fi
    echo "complete: all $(wc -l < "$tmp/listed") clips of audio/*.txt are on the server"
    ;;
  *) sed -n '2,10p' "$0"; exit 1 ;;
esac
