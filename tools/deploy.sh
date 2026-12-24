#!/usr/bin/env bash
# Upload the site to its own hosting (courses subdomain) over SSH.
#
#   tools/deploy.sh check   test the connection and show the site folder on the server
#   tools/deploy.sh site    upload the pages (index.html, js, css, icons, vendor…) — what GitHub Actions also does
#   tools/deploy.sh audio   upload only the audio files the server doesn't have yet (audio is not in git)
#
# Settings come from the environment, or from .deploy.env at the repo root (git-ignored):
#   DEPLOY_HOST, DEPLOY_PORT, DEPLOY_USER, DEPLOY_PATH (the site folder on the server), DEPLOY_KEY (private key file)
# No rsync is needed on this machine: files go as a tar stream over ssh, which Git Bash and every Linux/Mac have.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f .deploy.env ] && . ./.deploy.env
: "${DEPLOY_HOST:?set DEPLOY_HOST}" "${DEPLOY_USER:?set DEPLOY_USER}" "${DEPLOY_PATH:?set DEPLOY_PATH}"
PORT="${DEPLOY_PORT:-22}" KEY="${DEPLOY_KEY:-$HOME/.ssh/learnup_courses_deploy}"
SSH=(ssh -p "$PORT" -i "$KEY" -o IdentitiesOnly=yes -o BatchMode=yes "$DEPLOY_USER@$DEPLOY_HOST")

# what the page itself loads; everything else in the repo (tools, syllabus, drafts, docs) stays off the server
SITE=(index.html sw.js manifest.webmanifest robots.txt .htaccess css js icons vendor fonts img)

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
    have=$(mktemp) want=$(mktemp)
    "${SSH[@]}" "cd '$DEPLOY_PATH' && mkdir -p audio && find audio -type f -name '*.mp3' -printf '%p %s\n' | LC_ALL=C sort" > "$have"
    find audio -type f -name '*.mp3' -printf '%p %s\n' | LC_ALL=C sort > "$want"
    new=$(LC_ALL=C comm -13 "$have" "$want" | sed 's/ [0-9]*$//')
    n=$(printf '%s' "$new" | grep -c . || true)
    echo "server has $(wc -l < "$have"), this machine $(wc -l < "$want"), sending $n"
    [ "$n" -gt 0 ] && printf '%s\n' "$new" | tar czf - -T - | "${SSH[@]}" "cd '$DEPLOY_PATH' && tar xzf - && echo done"
    rm -f "$have" "$want"
    ;;
  *) sed -n '2,10p' "$0"; exit 1 ;;
esac
