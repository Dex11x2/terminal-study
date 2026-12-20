// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "مشروع: سكربت إصدار",
      l: 3,
      time: R`حوالي ساعتين`,
      goal: [
        R`تكتب [[release.sh]] بيعمل إصدار جديد بأمر واحد: يتأكد، يكتب changelog، ويعمل tag.`,
        R`تقرا حالة الريبو بأوامر **مستقرة** تنفع في سكربت.`,
        R`تولّد الـ changelog من [[git log]] نفسه، مش بإيدك.`,
        R`تعرف تتراجع عن الإصدار قبل ما تدفعه.`,
      ],
      use: {
        prog: R`الـ changelog المولّد من الـ commits هو السبب اللي يخلي رسايل الـ commit مهمة. ولما السكربت يقراها، بتبطّل تكتب «fix» لوحدها.`,
        net: R`الإصدار اللي بيتعمل بإيدك بينسى خطوة. والسكربت بيحفظ الخطوات وترتيبها، وبيرفض يشتغل لو حاجة ناقصة.`,
        cs: R`الـ tag مؤشّر ثابت على نقطة في التاريخ. والفرق بينه وبين الفرع إن الفرع بيتحرك والـ tag لأ — ودي الحاجة اللي بتخليه صالح كمرجع لإصدار.`,
        work: R`كل إصدار بتعمله بإيدك مرة كل شهر هتفتكر خطواته غلط. السكربت بيعرفها.`,
      },
      lab: R`mkdir -p ~/lab/gitlab && cd ~/lab/gitlab && git init -b main`,
      pre: [{ to: "git/git help -a و -g", why: R`porcelain و plumbing: السكربت كله مبني عليها` }, "git/git tag / cherry-pick", "bash/set -euo pipefail"],
      projects: [
        { lvl: 'صغير', t: R`زوّد النسخة لوحدها`, what: R`[[next-version.sh major|minor|patch]] بيطبع النسخة الجاية بعد أعلى إصدار موجود. [[minor]] لازم يصفّر [[patch]]، ومشروع من غير إصدارات يبدأ من [[v0.1.0]]، و [[v1.10.0]] أعلى من [[v1.9.0]]، والـ rc ميتحسبش إصدار. من درس «من آخر tag لحد دلوقتي».`, done: R`بعد [[v1.11.0]] بيطلّع [[v2.0.0]] و [[v1.12.0]] و [[v1.11.1]]، وفي ريبو جديد [[minor]] بيطلّع [[v0.1.0]]، وكلمة غلط رقم خروجها ٢.`, ext: R`زوّد [[auto]]: يختار لوحده من الـ commits: فيه [[!]] أو [[BREAKING CHANGE]] يبقى major، وفيه [[feat]] يبقى minor، غير كده patch.`, sol: R`## الكود

~~~bash next-version.sh
#!/usr/bin/env bash
# next-version.sh major|minor|patch: the next version after the highest release tag
set -euo pipefail
part=$__{1:?usage: next-version.sh major|minor|patch}
last=$(git tag --list 'v[0-9]*' --sort=-v:refname | grep -E '^v[0-9]+\.[0-9]+\.[0-9]+$' | head -1 || true)
IFS=. read -r major minor patch <<<"$__{last#v}"
major=$__{major:-0} minor=$__{minor:-0} patch=$__{patch:-0}
case $part in
  major) major=$((major + 1)) minor=0 patch=0 ;;
  minor) minor=$((minor + 1)) patch=0 ;;
  patch) patch=$((patch + 1)) ;;
  *) echo "usage: next-version.sh major|minor|patch" >&2; exit 2 ;;
esac
echo "v$major.$minor.$patch"
~~~

## الناتج

~~~text
$ for p in major minor patch x; do next-version.sh $p; done
v2.0.0
v1.12.0
v1.11.1
usage: next-version.sh major|minor|patch
~~~

## الشرح

- **[[--sort=-v:refname]]:** ترتيب نسخ مش أبجدي، من الكبير للصغير.
- **[[grep -E '^v[0-9]+…$']]:** بيشيل [[v1.11.0-rc.1]]. من غيره، الـ rc كان هيطلع الأول لأن git بيعتبره أعلى من [[v1.11.0]] (إلا لو [[versionsort.suffix]] مظبوط).
- **[[IFS=. read -r major minor patch <<<"$__{last#v}"]]:** شيل [[v]]، وقسّم على النقطة في تلات متغيّرات. [[IFS=.]] قبل الأمر بيأثر عليه هو بس.
- **[[$__{major:-0}]]:** لو مفيش أي tag، كله أصفار.
- **[[|| true]]:** [[grep]] بيرجّع ١ لو مفيش نتيجة، و [[pipefail]] كان هيوقف السكربت.

## امتى تزوّد إيه

كسرت حاجة الناس بتستخدمها: major. ميزة جديدة والقديم شغال: minor. تصليح: patch. وقبل [[1.0.0]] أي minor ممكن يكسر.` },
        { lvl: 'صغير', t: R`امنع الإصدار من فرع مكسور`, what: R`زوّد لسكربت الإصدار خطوة اختبارات قبل الـ tag: [[npm test]] أو أي أمر في [[TEST_CMD]]. فشلت؟ يطبع آخر سطور ويقف من غير ما يغيّر حاجة. و [[--skip-tests]] للطوارئ، بس بيكتبها في الـ changelog. ولو الاختبارات نفسها غيّرت ملفات، يقف.`, done: R`مع [[TEST_CMD=false]] مفيش commit ولا tag جديد، ومع [[--skip-tests]] السطر مكتوب في [[CHANGELOG.md]]، ومع اختبار بيكتب ملف بيقف ويقولك اسمه.`, ext: R`زوّد فحص الـ CI: [[gh run list --commit "$(git rev-parse HEAD)" --json conclusion]] لازم كله [[success]].`, sol: R`## الجزء اللي يتضاف

حطه بعد حساب النطاق وقبل كتابة الـ changelog:

~~~bash
note=
if [ "$skip" = 1 ]; then
  note=$'> Released without running the tests.\n\n'
elif ! $__{TEST_CMD:-npm test} >test.log 2>&1; then
  tail -5 test.log >&2; rm -f test.log; die "tests failed (--skip-tests only in an emergency)"
fi
rm -f test.log
[ -z "$(git status --porcelain)" ] || { git status --short >&2; die "the tests changed files"; }
~~~

(السكربت كامل في المشروع الكبير تحت.)

## الناتج

~~~text
$ TEST_CMD=false release.sh minor
STOP: tests failed (--skip-tests only in an emergency)

$ TEST_CMD='sh ../t.sh' release.sh minor        # اختبار بيكتب ملف
?? made
STOP: the tests changed files

$ release.sh --skip-tests minor; head -3 CHANGELOG.md
## v0.1.0 (2026-12-20)

> Released without running the tests.
~~~

## الشرح

- **[[elif ! أمر]]:** الأمر جوه [[if]]، فـ [[set -e]] مش هيوقف السكربت قبل ما نطبع السبب.
- **[[$__{TEST_CMD:-npm test}]] من غير تنصيص:** مقصودة، عشان تتقسم لأمر و arguments. يعني أمر بسيط من غير علامات تنصيص جواه؛ لو معقّد حطه في ملف [[.sh]].
- **«الاختبارات غيّرت ملفات»:** snapshot اتحدّث، أو [[package-lock.json]] اتغيّر. معناها إن اللي اتجرّب مش هو اللي هيتعمله tag.
- **باب الطوارئ مكتوب:** لو مفيش طريقة رسمية تنط الفحص، الناس هتعمل الإصدار بإيدها. والسطر في الـ changelog بيخليها قرار مش سر.` },
        { lvl: 'متوسط', t: R`changelog بالأقسام`, what: R`[[changelog.sh <نطاق>]] بيقرا رسايل شكلها [[feat(cart): coupons]] ويطلّع markdown بأربع أقسام: Breaking changes و New و Fixes و Other. الـ [[scope]] يبقى بخط عريض، و [[!]] أو [[BREAKING CHANGE:]] في جسم الرسالة يحطوا الـ commit في القسم الأول كمان، و [[chore]] و [[ci]] و [[test]] ميظهروش، ورسالة مش ماشية على النظام تروح Other ومتضيعش. من درس «الـ changelog والـ tag».`, done: R`على ٧ رسايل متنوعة كل واحدة في مكانها، والقسم الفاضي مبيظهرش خالص، ونطاق فاضي بيطلّع ولا حاجة ورقم خروجه ٠.`, ext: R`حوّل [[#12]] لرابط، واكتب اسم اللي عمله لو مش من الفريق.`, sol: R`## الكود

~~~bash changelog.sh
#!/usr/bin/env bash
# changelog.sh RANGE: markdown sections from "type(scope): text" commit messages
set -euo pipefail
range=$__{1:?usage: changelog.sh RANGE}
breaking= feat= fix= other=
re='^([a-z]+)(\(([^)]+)\))?(!)?: (.+)$'
body=" $(git log "$range" --no-merges -E --grep='^BREAKING[ -]CHANGE: ' --format=%h | tr '\n' ' ')"
while IFS=$'\t' read -r hash subject; do
  type= scope= bang= text=$subject
  if [[ $subject =~ $re ]]; then type=$__{BASH_REMATCH[1]} scope=$__{BASH_REMATCH[3]} bang=$__{BASH_REMATCH[4]} text=$__{BASH_REMATCH[5]}; fi
  line="- $__{scope:+**$scope:** }$text ($hash)"$'\n'
  if [ -n "$bang" ] || [[ $body == *" $hash "* ]]; then breaking+=$line; fi
  case $type in
    feat) feat+=$line ;;
    fix) fix+=$line ;;
    chore | ci | test | style) ;;                          # not interesting for the reader
    *) other+=$line ;;
  esac
done < <(git log "$range" --no-merges --format='%h%x09%s')
out() { [ -z "$2" ] || printf '### %s\n\n%s\n' "$1" "$2"; }
out "Breaking changes" "$breaking"; out "New" "$feat"; out "Fixes" "$fix"; out "Other changes" "$other"
~~~

## الناتج

~~~text changelog.sh v1.0.0..HEAD
### Breaking changes

- login (f38c3b9)
- new config file (74b0f62)

### New

- login (f38c3b9)
- **cart:** coupons (bfcec7a)

### Fixes

- **api:** <script> in names (b811bce)
- total with cents (cca2cc1)

### Other changes

- quick change (a57b6b2)
- new config file (74b0f62)
~~~

## الشرح

- **[[BASH_REMATCH]]:** بعد [[=~]]، كل قوسين في النمط بقوا خانة: ١ النوع، و ٣ الـ scope، و ٤ علامة [[!]]، و ٥ النص. الخانة ٢ هي القوسين نفسهم، فبنسيبها.
- **النمط في متغيّر [[re]]:** فيه أقواس ومسافات، ولو اتكتب جوه الشرط على طول هيتفسّر غلط.
- **[[$'\n']]:** سطر جديد بجد جوه متغيّر.
- **[[BREAKING CHANGE]] بـ [[--grep]]:** ده في جسم الرسالة مش الموضوع، فبنجيب هاشاتهم مرة واحدة ونسأل عن كل commit.

## الباگ اللي وقعت فيه

أول نسخة كانت بتجيب كل حاجة في سطر واحد، تلات خانات بينهم tab، والتانية غالبًا فاضية. وطلع إن **كل** الـ commits في Breaking changes، أو الموضوع راح في الخانة الغلط:

~~~text
$ printf 'a\t\tb\n'     | { IFS=$'\t'   read -r x y z; echo "x=$x y=$y z=$z"; }
x=a y=b z=
$ printf 'a\x1f\x1fb\n' | { IFS=$'\x1f' read -r x y z; echo "x=$x y=$y z=$z"; }
x=a y= z=b
~~~

[[read]] بيعامل الـ tab زي المسافة: كذا واحدة ورا بعض = فاصل واحد، فالخانة الفاضية بتختفي. لو محتاج خانات ممكن تكون فاضية، افصل بحرف زي [[%x1f]]. اللي كشفها هو اختبار «الإصدار التاني فيه commit واحد بس»، مش العين.

## ملاحظة أمان

رسالة الـ commit نص من أي حد. [[<script>]] هتطلع زي ما هي في الملف. GitHub بينضّفها في العرض، بس لو هتحوّل الـ changelog لصفحة HTML عندك، اعملها escape.` },
        { lvl: 'متوسط', t: R`اربطه بـ GitHub`, what: R`[[publish.sh <نسخة> [ملفات…]]] بعد [[release.sh]]: يتأكد إن الـ tag مشروح والملفات موجودة و [[gh]] متسجّل دخول، ويرفع الفرع والـ tag مع بعض، ويعمل GitHub release نصه من رسالة الـ tag، ويرفع الملفات ومعاهم [[checksums.txt]]. والـ [[-rc]] يبقى pre-release. ولو اتشغّل تاني ميعملش حاجة مرتين.`, done: R`[[sha256sum -c checksums.txt]] على الملفات المرفوعة بيقول OK، والتشغيل التاني بيقول موجود، و tag خفيف أو ملف ناقص بيقف **قبل** أي push.`, ext: R`خلّي الإصدار draft الأول ([[--draft]])، وبعد ما تبص عليه [[gh release edit v1.1.0 --draft=false]].`, sol: R`## الكود

~~~bash publish.sh
#!/usr/bin/env bash
# publish.sh VERSION [FILE...]: push the release, then make the GitHub release from the tag message
set -euo pipefail
die() { echo "STOP: $1" >&2; exit 1; }
version=$__{1:?usage: publish.sh VERSION [FILE...]}; shift
[ "$(git cat-file -t "refs/tags/$version" 2>/dev/null)" = tag ] || die "$version is not an annotated tag"
for f in "$@"; do [ -s "$f" ] || die "missing or empty: $f"; done
gh auth status >/dev/null 2>&1 || die "run: gh auth login"
branch=$(git branch --show-current)
git push --atomic origin "$branch" "refs/tags/$version"
if gh release view "$version" >/dev/null 2>&1; then echo "release $version is already there"; exit 0; fi
notes=$(mktemp); sums=$(mktemp -d)/checksums.txt; trap 'rm -rf -- "$notes" "$(dirname "$sums")"' EXIT
git for-each-ref --format='%(contents)' "refs/tags/$version" | tail -n +3 > "$notes"      # the title is already in the release
args=(--verify-tag --title "$version" --notes-file "$notes")
case $version in *-rc.*) args+=(--prerelease) ;; esac
if [ $# -gt 0 ]; then
  for f in "$@"; do (cd "$(dirname "$f")" && sha256sum "$(basename "$f")"); done > "$sums"
  args+=("$@" "$sums")
fi
gh release create "$version" "$__{args[@]}"
~~~

## الناتج

~~~text
$ publish.sh v0.1.0 dist/shop.tar.gz
   bde0a5c..2bbd7ae  main -> main
 * [new tag]         v0.1.0 -> v0.1.0
https://github.com/acme/shop/releases/tag/v0.1.0

$ publish.sh v0.1.0
Everything up-to-date
release v0.1.0 is already there

$ publish.sh l1
STOP: l1 is not an annotated tag
$ publish.sh v0.1.0 dist/none
STOP: missing or empty: dist/none
~~~

(جزء الـ push اتجرّب على bare repo بجد. وجزء [[gh]] اتجرّب بنسخة بديلة بتسجّل الأوامر، مش على GitHub نفسه؛ الخيارات من [[gh release create --help]]. أول مرة جرّبه على ريبو تجارب، وبـ [[--draft]].)

## الشرح

- **كل الفحوصات قبل الـ push:** الـ push هو نقطة اللا رجعة. فملف ناقص لازم يبان قبلها.
- **[[--atomic]]:** الفرع والـ tag يا مع بعض يا لأ.
- **[[--verify-tag]]:** من غيرها، لو الـ tag مش على GitHub، [[gh release create]] **بيعمل واحد بنفسه** من آخر الفرع الافتراضي. وده غالبًا مش الـ commit اللي انت قصدته.
- **[[%(contents)]] و [[tail -n +3]]:** رسالة الـ tag من غير سطر العنوان والسطر الفاضي، لأن [[--title]] موجود.
- **[[cd "$(dirname "$f")" && sha256sum "$(basename …)"]]:** عشان الملف يتكتب باسمه بس، فاللي ينزّله يقدر يشغّل [[sha256sum -c]] عنده. على الماك القديم: [[shasum -a 256]].` },
        { lvl: 'كبير', t: R`[[release.sh]] كامل، وباختبار`, what: R`جمّع الوحدة كلها في أداة بتستخدمها بجد: [[release.sh [-n] [--skip-tests] major|minor|patch|vX.Y.Z]]. (١) الفحوصات من [[ready.sh]]. (٢) النسخة من [[next-version.sh]]. (٣) الاختبارات. (٤) الـ changelog بالأقسام. (٥) commit و tag مشروح بنفس النص. (٦) لو الـ tag فشل، الـ commit يرجع. (٧) متعملش push، اطبع أمر النشر وأمر التراجع. ومعاه [[test-release.sh]] بيجرّب الدورة كلها في ريبو مؤقت.`, done: R`الاختبارات كلها [[ok]]، ومنها: المعاينة مبتغيّرش حاجة، والإصدار التاني فيه الجديد بس، والتراجع بيشيل الاتنين، واللي اترفع مبيترجعش.`, ext: R`شغّل [[test-release.sh]] في GitHub Actions على [[ubuntu-latest]] و [[macos-latest]] و [[windows-latest]]. الماك هيكشف أي حاجة محتاجة bash 4.`, sol: R`## شكله وهو شغّال

~~~text release.sh minor
ready for v0.1.0
3 commit(s) since the first commit

## v0.1.0 (2026-12-20)

### New

- orders (beaebed)
- first (bde0a5c)

### Fixes

- total (dc1055b)

done: v0.1.0. nothing was pushed yet
  publish: git push --atomic origin main v0.1.0
  undo:    undo-release.sh
~~~

## الملفات

~~~text
tools/
  ready.sh           من تمرين «الشجرة جاهزة؟»
  next-version.sh    المشروع الأول
  changelog.sh       المشروع التالت
  undo-release.sh    من تمرين «المعاينة والتراجع»
  release.sh         الجديد
  test-release.sh    الجديد
~~~

~~~bash release.sh
#!/usr/bin/env bash
# release.sh [-n] [--skip-tests] major|minor|patch|vX.Y.Z: check, test, changelog, commit, tag
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
die() { echo "STOP: $1" >&2; exit "$__{2:-1}"; }
dry=0 skip=0 want=
for a in "$@"; do
  case $a in
    -n | --dry-run) dry=1 ;;
    --skip-tests) skip=1 ;;
    -*) die "unknown option $a" 2 ;;
    *) want=$a ;;
  esac
done
cd "$(git rev-parse --show-toplevel)"
case $want in
  major | minor | patch) version=$("$here/next-version.sh" "$want") ;;
  *) version=$want ;;
esac
"$here/ready.sh" "$version"

last=$(git describe --tags --abbrev=0 2>/dev/null || true)
range=$__{last:+$last..}HEAD
count=$(git rev-list --count --no-merges "$range")
[ "$count" -gt 0 ] || die "nothing new since $last"
echo "$count commit(s) since $__{last:-the first commit}"

note=
if [ "$skip" = 1 ]; then
  note=$'> Released without running the tests.\n\n'
elif ! $__{TEST_CMD:-npm test} >test.log 2>&1; then
  tail -5 test.log >&2; rm -f test.log; die "tests failed (--skip-tests only in an emergency)"
fi
rm -f test.log
[ -z "$(git status --porcelain)" ] || { git status --short >&2; die "the tests changed files"; }

body="## $version ($(date +%Y-%m-%d))"$'\n\n'"$note$("$here/changelog.sh" "$range")"
printf '\n%s\n\n' "$body"
if [ "$dry" = 1 ]; then echo "preview only: no commit, no tag"; exit 0; fi

{ printf '%s\n\n' "$body"; if [ -f CHANGELOG.md ]; then cat CHANGELOG.md; fi; } > CHANGELOG.md.tmp
mv CHANGELOG.md.tmp CHANGELOG.md
git add CHANGELOG.md
git commit -qm "chore(release): $version"
git tag -a "$version" --cleanup=verbatim -m "$body" || { git reset -q --keep HEAD~1; die "tag failed, commit taken back"; }
echo "done: $version. nothing was pushed yet"
echo "  publish: git push --atomic origin $(git branch --show-current) $version"
echo "  undo:    undo-release.sh"
~~~

~~~bash test-release.sh
#!/usr/bin/env bash
# test-release.sh: the whole release, in a new repo each time
set -uo pipefail
here=$(cd "$(dirname "$0")" && pwd); lab=$(mktemp -d); trap 'rm -rf -- "$lab"' EXIT
export GIT_CONFIG_GLOBAL="$lab/config" GIT_CONFIG_NOSYSTEM=1 TEST_CMD=true
git config --global user.name Test; git config --global user.email test@example.com; git config --global init.defaultBranch main
fail=0 n=0
ok() { n=$((n + 1)); if eval "$2"; then echo "ok   $1"; else echo "FAIL $1"; fail=1; fi; }
new() {
  rm -rf -- "$__{lab:?}/repo" "$lab/origin.git"; git init -q --bare "$lab/origin.git"; git clone -q "$lab/origin.git" "$lab/repo" 2>/dev/null; cd "$lab/repo"
  echo 1 > a; git add .; git commit -qm "feat: first"; git push -q -u origin main 2>/dev/null
}
new; before=$(git rev-parse HEAD)
"$here/release.sh" -n minor > out 2>&1; rm out
ok "preview changes nothing" '[ "$(git rev-parse HEAD)" = "$before" ] && [ -z "$(git tag)$(git status --porcelain)" ]'
"$here/release.sh" minor > /dev/null
ok "first release is v0.1.0" '[ "$(git tag)" = v0.1.0 ]'
ok "the tag is annotated and keeps the ## title" '[ "$(git cat-file -t v0.1.0)" = tag ] && git cat-file tag v0.1.0 | grep -q "^## v0.1.0"'
ok "nothing new: stops" '! "$here/release.sh" patch > /dev/null 2>&1 || false'
git commit -q --allow-empty -m "fix: second"; "$here/release.sh" patch > /dev/null
ok "new notes go on top" '[ "$(grep -m1 "^## " CHANGELOG.md | cut -d" " -f2)" = v0.1.1 ] && grep -q "^## v0.1.0" CHANGELOG.md'
ok "only the new commit is in it" '[ "$(git cat-file tag v0.1.1 | grep -c "^- ")" = 1 ]'
"$here/undo-release.sh" > /dev/null
ok "undo removes the tag and the commit" '[ "$(git tag)" = v0.1.0 ] && [ "$(git log -1 --format=%s)" = "fix: second" ]'
head=$(git rev-parse HEAD)
ok "failing tests stop it" '! TEST_CMD=false "$here/release.sh" patch > /dev/null 2>&1 && [ "$(git rev-parse HEAD)" = "$head" ] && [ -z "$(git status --porcelain)" ]'
TEST_CMD=false "$here/release.sh" --skip-tests patch > /dev/null
ok "--skip-tests is written down" 'grep -q "without running the tests" CHANGELOG.md'
git push -q --atomic origin main v0.1.1 2>/dev/null
ok "a pushed release cannot be undone" '! "$here/undo-release.sh" > /dev/null 2>&1 && [ -n "$(git tag -l v0.1.1)" ]'
[ "$fail" = 0 ] && echo "all $n passed"
exit "$fail"
~~~

~~~text bash test-release.sh
ok   preview changes nothing
ok   first release is v0.1.0
ok   the tag is annotated and keeps the ## title
ok   nothing new: stops
ok   new notes go on top
ok   only the new commit is in it
ok   undo removes the tag and the commit
ok   failing tests stop it
ok   --skip-tests is written down
ok   a pushed release cannot be undone
all 10 passed
~~~

## الشرح

- **كل سكربت بيعمل حاجة واحدة،** و [[release.sh]] بينادي عليهم. كل واحد بيتجرّب لوحده، وينفع تستخدمه لوحده في الـ CI.
- **[[here=$(cd "$(dirname "$0")" && pwd)]]:** مكان السكربت نفسه. بعدها [[cd]] لجذر المشروع، فيشتغل من أي فولدر.
- **[[$__{last:+$last..}HEAD]]:** أول إصدار بياخد كل التاريخ من غير [[if]].
- **[[git tag … || { git reset --keep HEAD~1; die …; }]]:** من غيرها، فشل الـ tag (توقيع مثلًا) كان هيسيب commit إصدار من غير إصدار.
- **[[if [ -f CHANGELOG.md ]; then cat …]]** بدل [[&&]]: عشان البلوك ميرجّعش ١ في أول إصدار.
- **مبيعملش push:** التجهيز بيترجع، والنشر لأ. الأداة بتقف على الحد وبتسيبك تقرر.

## ليه مش [[npm version]] أو أداة جاهزة؟

[[npm version minor]] بيزوّد الرقم ويعمل commit و tag، ومفيهوش changelog. و [[release-please]] و [[semantic-release]] بيعملوا كل ده وأكتر. لمشروع في شركة استخدم واحدة منهم. وبعد ما كتبت دي بإيدك، هتعرف كل خطوة عندهم بتعمل إيه، وتصلّحها لما تقف.` },
        { lvl: 'فكرة', t: R`الإصدار يطلع لوحده من الـ tag`, what: R`انت بترفع الـ tag، و GitHub Actions يعمل الباقي: يتأكد إن الـ tag على [[main]]، ويشغّل الاختبارات، ويبني الملف، ويعمل الـ release بالـ changelog والـ checksums. فكّر: إيه اللي يحصل لو الاختبارات فشلت بعد ما الـ tag اترفع؟`, done: R`على ريبو تجارب: رفعت [[v0.0.1]] والـ release ظهر بملفاته من غير ما تلمس حاجة، و tag على فرع تاني الـ workflow رفضه.`, ext: R`زوّد [[actions/attest-build-provenance]]، فاللي ينزّل الملف يتأكد بـ [[gh attestation verify]] إنه طالع من الريبو ده.`, sol: R`## نقطة بداية

~~~yaml .github/workflows/release.yml
name: release
on:
  push:
    tags: ["v[0-9]+.[0-9]+.[0-9]+", "v[0-9]+.[0-9]+.[0-9]+-rc.[0-9]+"]
permissions:
  contents: write
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      - name: The tag must be on main
        run: git merge-base --is-ancestor "$GITHUB_SHA" origin/main
      - run: npm ci && npm test
      - name: Build
        run: |
          mkdir -p dist
          git archive --prefix="shop-$GITHUB_REF_NAME/" -o "dist/shop-$GITHUB_REF_NAME.tar.gz" HEAD
          cd dist && sha256sum *.tar.gz > checksums.txt
      - name: Release
        env:
          GH_TOKEN: $__{{ github.token }}
        run: |
          git fetch --force origin "refs/tags/$GITHUB_REF_NAME:refs/tags/$GITHUB_REF_NAME"
          git for-each-ref --format='%(contents)' "refs/tags/$GITHUB_REF_NAME" | tail -n +3 > notes.md
          case $GITHUB_REF_NAME in *-rc.*) pre=--prerelease ;; *) pre= ;; esac
          gh release create "$GITHUB_REF_NAME" dist/* --verify-tag --title "$GITHUB_REF_NAME" --notes-file notes.md $pre
~~~

(الملف ده من توثيق GitHub Actions ومتشغّلش على GitHub. الأوامر اللي جوه [[run]] بتوع git اتجرّبوا محليًا.)

## الشرح

- **[[fetch-depth: 0]]:** الافتراضي commit واحد، ومعاه [[merge-base]] و [[describe]] مش هيلاقوا التاريخ.
- **[[git fetch --force … refs/tags]]:** الـ checkout مع tag مشروح ممكن يخلّيه خفيف عندك، فالرسالة تضيع. السطر ده بيجيب الكائن الأصلي.
- **[[$GITHUB_REF_NAME]] كمتغيّر بيئة:** مش [[$__{{ github.ref_name }}]] جوه [[run]]. اسم الـ tag نص من بره، ولو اتحط جوه السكربت مباشرة ممكن يتنفّذ كأمر.
- **[[permissions: contents: write]]:** أقل صلاحية تكفي لعمل release.

## إجابة سؤال «الاختبارات فشلت بعد الـ tag»

الـ tag اترفع، ومفيش release. عندك طريقين: تمسحه بسرعة لو محدش سحبه، أو تسيبه وتعمل [[patch]] جديد. الأحسن إنه ميحصلش: [[release.sh]] بيشغّل الاختبارات **قبل** الـ tag، والـ workflow بيعيدها على جهاز نضيف.` },
      ],
      n: R`سكربت [[release.sh]] بياخد رقم نسخة ويعمل الباقي: يتأكد إن الشجرة نضيفة وإنك على الفرع الصح، ويجمع الـ commits من آخر إصدار، ويكتب [[CHANGELOG.md]]، ويعمل tag مشروح. ٤ خطوات، وفيها باگين وقعت فيهم وانا ببنيه`,
      items: [
        {
          cmd: "مشروع — الشجرة جاهزة؟",
          title: "--porcelain و branch --show-current و rev-parse",
          learn: R`تفحص حالة الريبو بأوامر ناتجها مستقر، قبل ما تعمل أي حاجة.`,
          out: R`السكربت بيرفض يشتغل لو فيه تغييرات أو انت على فرع غلط.`,
          use: {
            prog: R`الفحص قبل العمل: نفس الـ guard clauses في أول أي دالة. ارفض بدري وبرسالة واضحة.`,
            net: R`إصدار من شجرة فيها تغييرات مش معمول لها commit معناه إن الـ tag بيشاور على حاجة مش موجودة في أي مكان تاني.`,
            cs: R`الـ precondition: الشروط اللي لازم تتحقق قبل العملية. ولو مش متحققة، العملية متبدأش أصلًا.`,
          },
          desc: R`أول حاجة في سكربت الإصدار مش الإصدار — دي **الرفض**. أربع حالات لازم السكربت يرفض فيها:

**الشجرة فيها تغييرات.** الـ tag بيشاور على commit. ولو فيه حاجات مش معمول لها commit، الإصدار مش بيحتويها.
**انت على فرع غلط.** الإصدار من [[main]] بس.
**الـ tag موجود خلاص.**
**شكل النسخة غلط.** [[v1.2.3]]، مش [[1.2]] ولا [[version-2]].

والأوامر اللي بتفحص بيها لازم تكون **مستقرة** (درس porcelain و plumbing):

[[git status --porcelain]] — بترجّع سطر لكل ملف متغيّر، و**فاضي** لو الشجرة نضيفة. وده أبسط فحص ممكن: [[-n "$(...)"]].
[[git branch --show-current]] — بترجّع اسم الفرع لوحده. (والقديمة [[git rev-parse --abbrev-ref HEAD]].)
[[git rev-parse --verify --quiet "refs/tags/$V"]] — بترجّع صفر لو الـ ref موجود. و [[--quiet]] عشان متطبعش error.
[[git rev-parse --git-dir]] — بتفشل لو انت مش جوه ريبو أصلًا.

ولاحظ إن التلاتة الأخيرين كلهم [[rev-parse]] — ده سكينة الجيش السويسري بتاعة الـ plumbing، وبيرد على أي سؤال عن «إيه ده؟» في git.`,
          example: R`#!/usr/bin/env bash
set -euo pipefail

die() { echo "خطأ: $1" >&2; exit "$__{2:-1}"; }

VERSION="$1"
BRANCH="main"

[[ "$VERSION" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]] || die "النسخة لازم تكون زي v1.2.3، مش «$VERSION»" 2

git rev-parse --git-dir >/dev/null 2>&1 || die "مش جوه ريبو git"

cur="$(git branch --show-current)"
[ "$cur" = "$BRANCH" ] || die "انت على «$cur» والإصدار من «$BRANCH» بس"

if [ -n "$(git status --porcelain)" ]; then
    echo "فيه تغييرات لسه:" >&2
    git status --short >&2
    die "نضّف الشجرة الأول"
fi

git rev-parse --verify --quiet "refs/tags/$VERSION" >/dev/null && die "الـ tag «$VERSION» موجود خلاص"`,
          lines: [
            R`يقف عند أي غلطة، ويزعق للمتغير المش معرّف.`,
            R`[[die]] بتطبع وتخرج. **[[$1]] مش [[$*]]** — الباگ ده وقعت فيه، شوف الشرح.`,
            R`رقم النسخة من الـ argument.`,
            R`الفرع الوحيد اللي بيطلع منه إصدار. في متغيّر عشان يتكتب في الفحص وفي رسالة الخطأ من مكان واحد.`,
            R`[[=~]] مقارنة regex في bash. والـ [[^...$]] عشان تطابق السطر كله.`,
            R`بتفشل لو انت مش جوه ريبو. و [[>/dev/null 2>&1]] عشان تخرس الناتج والخطأ.`,
            R`اسم الفرع الحالي، لوحده من غير أي زينة.`,
            R`لو الفرع الحالي مش [[main]]، اللي بعد [[||]] بيشتغل: [[die]] بتطبع الاسمين وتخرج بـ ١.`,
            R`[[-n]] يعني «مش فاضي». وناتج [[--porcelain]] بيبقى فاضي لو الشجرة نضيفة.`,
            R`عنوان للقايمة اللي جاية، وعلى stderr لأن دي رسالة خطأ مش ناتج.`,
            R`[[--short]] للعين، و [[>&2]] عشان تروح للأخطاء.`,
            R`الرسالة الأخيرة وخروج بـ ١، فأي سكربت بينادي ده هيقف هو كمان.`,
            R`[[fi]] بتقفل [[if]]. اللي بعدها بيتطبع في الحالتين.`,
            R`[[--verify]] بتتأكد إن الـ ref موجود، و [[--quiet]] بتخرس الخطأ لو مش موجود. و [[&&]] بتخلي [[die]] تشتغل بس لو لقاه.`,
          ],
          try: R`اعمل الملف وجرّب أربع حالات: شجرة فيها ملف جديد، ونسخة شكلها غلط، وفرع تاني، و tag موجود. كل واحدة المفروض تدي رسالة مختلفة وكود خروج معبّر.`,
          flag: "script",
          mac: ["both", R`كل الأوامر دي شغالة زي ما هي على الماك ولينكس. و [[git branch --show-current]] محتاجة git 2.22 أو أحدث؛ لو أقدم استخدم [[git rev-parse --abbrev-ref HEAD]].`],
          deep: {
            why: R`الإصدار عملية ليها أثر بره الريبو: الناس بتحمّل الـ tag ده. فالخطأ فيه مش زي خطأ في commit — مش بتصلّحه، بتعمل إصدار جديد.`,
            how: R`[[git status --porcelain]] بترجّع سطر لكل ملف **متغيّر أو مش متتبّع**. وبتشمل [[??]] للملفات الجديدة — وده اللي انت عايزه: ملف جديد مش في الإصدار.

ولو عايز تتجاهل الملفات الجديدة: [[git status --porcelain --untracked-files=no]].

وفيه بديل أدق للتغييرات المتتبّعة بس:

[[git diff --quiet]] — بترجّع ١ لو فيه فرق بين شجرة العمل والـ index.
[[git diff --cached --quiet]] — نفس الحاجة بين الـ index و HEAD.

التنتين مع بعض = نفس فحص [[--porcelain]] ماعدا الملفات الجديدة. و [[--quiet]] معناها «متطبعش، ردّ بالكود بس».

[[git rev-parse]] هو الأمر اللي بيحوّل أي اسم لـ hash: [[git rev-parse HEAD]] و [[git rev-parse v1.0.0]] و [[git rev-parse main@{yesterday}]]. ومعاه خيارات بتسأل عن الريبو نفسه: [[--git-dir]] و [[--show-toplevel]] (جذر المشروع) و [[--is-inside-work-tree]].

و [[--verify]] بتخلي [[rev-parse]] يفشل لو الاسم مش بيحل لحاجة واحدة بالظبط. من غيرها بيرجّع الاسم زي ما هو أحيانًا — وده بيخلي الفحص كداب.

**والباگ اللي وقعت فيه:** كتبت [[die() { echo "خطأ: $*" >&2; exit "$__{2:-1}"; }]] عشان أنادي [[die "رسالة" 2]]. والمشكلة إن [[$*]] فيها **كل** الـ arguments، فالرسالة طلعت [[خطأ: النسخة لازم تكون زي v1.2.3، مش «1.1» 2]] — كود الخروج اتطبع جوه الرسالة. الحل [[$1]] بدل [[$*]].`,
            when: R`أي سكربت بيغيّر حاجة في ريبو. والفحوصات دي قبل أي سطر تاني.`,
            mistakes: R`تقرا ناتج [[git status]] العادي بدل [[--porcelain]]. أو تنسى [[--quiet]] في [[rev-parse]] فتطبع error للمستخدم وهو مش خطأ. أو تستخدم [[$*]] في دالة بتاخد argument زيادة. أو تفحص الفرع بـ [[git branch | grep '*']] بدل [[--show-current]].`
          },
          teach: R`## السكربت بيبدأ بالرفض

أربع حالات لازم يرفض فيها:

| الحالة | ليه |
|---|---|
| الشجرة فيها تغييرات | الـ tag هيشاور على حاجة ناقصة |
| فرع غلط | الإصدار من [[main]] بس |
| الـ tag موجود | متكتبش فوق إصدار |
| شكل النسخة غلط | [[v1.2.3]] مش [[1.2]] |

---

## ١. الشجرة نضيفة؟

~~~bash
[ -n "$(git status --porcelain)" ] && die "نضّف الشجرة الأول"
~~~

[[--porcelain]] بترجّع سطر لكل ملف، و**فاضي** لو نضيفة. فالفحص سطر واحد.

~~~text لما جرّبت بملف جديد (اتشغّل فعلًا · git 2.56)
فيه تغييرات لسه:
?? dirty.txt
خطأ: نضّف الشجرة الأول
كود: 1
~~~

> وبتشمل [[??]] للملفات الجديدة — وده اللي انت عايزه. لو مش عايزه: [[--untracked-files=no]].

---

## ٢. وبديل أدق

| الأمر | بيفحص إيه |
|---|---|
| [[git diff --quiet]] | شجرة العمل مقابل الـ index |
| [[git diff --cached --quiet]] | الـ index مقابل HEAD |
| [[git status --porcelain]] | **الاتنين + الملفات الجديدة** |

[[--quiet]] معناها «متطبعش، ردّ بالكود بس»: ٠ يعني مفيش فرق.

---

## ٣. انت على أنهي فرع؟

~~~bash
cur="$(git branch --show-current)"
[ "$cur" = "main" ] || die "انت على «$cur» والإصدار من «main» بس"
~~~

~~~text اتشغّل فعلًا
خطأ: انت على «feature» والإصدار من «main» بس
كود: 1
~~~

> [[--show-current]] من git 2.22. الأقدم: [[git rev-parse --abbrev-ref HEAD]]. **ومتعملش** [[git branch | grep '*']] — ده ناتج للبني آدم.

---

## ٤. [[rev-parse]]: سكينة الجيش السويسري

~~~bash الـ tag موجود؟
git rev-parse --verify --quiet "refs/tags/$VERSION" >/dev/null && die "الـ tag موجود خلاص"
~~~

~~~text اتشغّل فعلًا
خطأ: الـ tag «v1.0.0» موجود خلاص
كود: 1
~~~

| الاستخدام | بيدّي |
|---|---|
| [[git rev-parse HEAD]] | الـ hash الحالي |
| [[git rev-parse v1.0.0]] | hash الـ tag |
| [[git rev-parse --git-dir]] | مسار [[.git]] (أو فشل لو مش في ريبو) |
| [[git rev-parse --show-toplevel]] | جذر المشروع |

و [[--verify]] بتخليه **يفشل** لو الاسم مش بيحل لحاجة واحدة بالظبط. من غيرها الفحص بيبقى كداب.

---

## ٥. وشكل النسخة

~~~bash
[[ "$VERSION" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]] || die "النسخة لازم تكون زي v1.2.3" 2
~~~

كود الخروج [[2]] هنا مقصود: ده **خطأ استخدام**، مش حالة ريبو. والتفرقة دي بتخلي اللي بينادي السكربت يعرف المشكلة فين.

---

## ٦. باگ وقعت فيه وانا بكتب

كتبت [[die]] كده:

~~~bash غلط
die() { echo "خطأ: $*" >&2; exit "$__{2:-1}"; }
~~~

وناديتها [[die "النسخة لازم تكون زي v1.2.3، مش «$VERSION»" 2]]. والناتج:

~~~text اتشغّل فعلًا
خطأ: النسخة لازم تكون زي v1.2.3، مش «1.1» 2
~~~

**بص على الـ [[2]] في آخر الرسالة.** [[$*]] فيها كل الـ arguments، وكود الخروج واحد منهم.

~~~bash صح
die() { echo "خطأ: $1" >&2; exit "$__{2:-1}"; }
~~~

~~~text وبعدها
خطأ: النسخة لازم تكون زي v1.2.3، مش «1.1»
كود: 2
~~~

---

## الخلاصة

- السكربت بيبدأ بالرفض، مش بالشغل.
- [[--porcelain]] فاضي = نضيفة. أبسط فحص ممكن.
- [[--show-current]] للفرع، مش [[grep]] على [[git branch]].
- [[rev-parse --verify --quiet]] لوجود أي ref.
- [[$1]] مش [[$*]] في دالة بتاخد argument زيادة.`,
          sol: R`أربع حالات الرفض بناتجهم الحقيقي، وكود خروج مختلف لخطأ الاستخدام.`,
          solCode: R`# شجرة فيها ملف جديد
# فيه تغييرات لسه:
# ?? dirty.txt
# خطأ: نضّف الشجرة الأول
# كود: 1

# نسخة شكلها غلط
# خطأ: النسخة لازم تكون زي v1.2.3، مش «1.1»
# كود: 2

# فرع تاني
# خطأ: انت على «feature» والإصدار من «main» بس
# كود: 1

# tag موجود
# خطأ: الـ tag «v1.0.0» موجود خلاص
# كود: 1

# (اتشغّلوا فعلًا على git 2.56.0.windows.3)`,
          ref: [
            { t: "git docs: git status (porcelain)", url: "https://git-scm.com/docs/git-status" },
            { t: "git docs: git rev-parse", url: "https://git-scm.com/docs/git-rev-parse" },
            { t: "Semantic Versioning 2.0.0", url: "https://semver.org/" },
          ],
          pre: ["git/git status", "git/git diff --quiet"],
          practice: [
            { lvl: 'سريع', t: R`السكربت اللي في الدرس آخر سطر فيه [[git rev-parse … && die "الـ tag موجود"]]. شغّله على ريبو جاهز ١٠٠٪ وبعده [[echo $?]]. الرقم كام؟ وليه [[bash ready.sh v1.0.0 && echo release]] مبيطبعش حاجة؟ صلّحه بتغيير سطر واحد.`, done: R`عندك الرقم قبل وبعد، والسكربت الصح بيرجّع ٠ لما كل حاجة تمام.`, sol: R`## الناتج

~~~text
$ bash old.sh v1.0.0; echo rc=$?
rc=1
$ bash old.sh v1.0.0 && echo release
(مفيش)
~~~

ولا رسالة خطأ، ورقم الخروج ١.

## ليه

[[أ && ب]]: الـ tag مش موجود، فـ [[rev-parse]] رجّع ١، و [[die]] متشغّلتش. تمام. بس **رقم خروج السكربت هو رقم آخر أمر**، وآخر أمر رجّع ١. و [[set -e]] مبيوقفش على [[&&]]، فمفيش علامة إن فيه مشكلة.

## الصح

~~~bash
if git rev-parse --verify --quiet "refs/tags/$VERSION" >/dev/null; then die "الـ tag «$VERSION» موجود خلاص"; fi
~~~

[[if]] من غير [[else]] بيرجّع ٠ لما الشرط ميتحققش. بديل تاني: سطر أخير [[echo "جاهز"]]، وده بيفيد كمان إن المستخدم يشوف حاجة.

**القاعدة:** [[&& die]] تنفع في النص، وعمرها ما تبقى آخر سطر في ملف ولا في دالة.` },
            { lvl: 'سريع', t: R`تلات فحوصات «نضيفة؟»: [[git diff --quiet]] و [[git diff --cached --quiet]] و [[git status --porcelain]]. املا جدول: كل واحد بيقول إيه لما (١) تعديل من غير add، (٢) تعديل بعد add، (٣) ملف جديد، (٤) [[touch]] من غير تغيير محتوى.`, done: R`جدول ٤×٣ من تشغيل بجد، والفحص اللي بيمسك التلات حالات الأولانيين متعلّم عليه.`, sol: R`## الجدول

| الحالة | [[diff --quiet]] | [[diff --cached --quiet]] | [[status --porcelain]] |
|---|---|---|---|
| نضيفة | 0 | 0 | فاضي |
| تعديل من غير add | **1** | 0 | [[ M app.js]] |
| بعد add | 0 | **1** | [[M  app.js]] |
| ملف جديد | 0 | 0 | [[?? new]] |
| add وبعدين رجّعته على القرص | **1** | **1** | [[MM app.js]] |
| [[touch]] بس | 0 | 0 | فاضي |

## القراية

- **الملف الجديد هو الفخ:** الاتنين الأولانيين بيقولوا «نضيفة». ولو نسيت تعمل add لملف الكود محتاجه، الإصدار هيطلع ناقص وعندك شغال.
- **[[touch]] مش بيلخبط:** git بيقارن المحتوى لما يلاقي الوقت اتغيّر.
- **إمتى [[diff --quiet]]؟** لما السؤال أضيق: «الأمر اللي فات غيّر ملف متتبّع؟». أسرع، ومش بيهمّه الملفات الجديدة.` },
            { lvl: 'تطبيق', t: R`الـ regex في الدرس بيقبل [[v01.2.3]]، وبيرفض [[v1.2.3-rc.1]]. اكتب واحد بيرفض الأصفار في الأول، ويقبل [[-rc.<رقم>]] بس، وجرّبه على ١٠ أشكال في لوب، منهم [[V1.2.3]] و [["v1.2.3 x"]] وسطرين.`, done: R`جدول قديم/جديد للعشرة، والجديد بيقبل تلاتة بس.`, sol: R`## الكود

~~~bash re.sh
n='(0|[1-9][0-9]*)'
for v in v1.2.3 v10.0.0 1.2.3 v1.2 v01.2.3 v1.2.3-rc.1 v1.2.3-beta V1.2.3 'v1.2.3 x' $'v1.2.3\nx'; do
  a=no b=no
  [[ $v =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]] && a=yes
  [[ $v =~ ^v$n\.$n\.$n(-rc\.$n)?$ ]] && b=yes
  printf '%-16q %-4s %s\n' "$v" $a $b
done
~~~

~~~text            القديم  الجديد
v1.2.3           yes  yes
v10.0.0          yes  yes
1.2.3            no   no
v1.2             no   no
v01.2.3          yes  no
v1.2.3-rc.1      no   yes
v1.2.3-beta      no   no
V1.2.3           no   no
v1.2.3\ x        no   no
$'v1.2.3\nx'     no   no
~~~

## الشرح

- **[[(0|[1-9][0-9]*)]]:** يا صفر لوحده، يا رقم بيبدأ بغير الصفر. دي قاعدة SemVer: [[01]] مش رقم نسخة.
- **النمط في متغيّر من غير تنصيص:** [[^v$n\.]] شغالة. لو حطيت الجزء اليمين بين علامتين، bash هيقارنه كنص عادي ومفيش حاجة هتطابق.
- **[[%q]]:** بيطبع القيمة بالشكل اللي ينفع تكتبها بيه، فالمسافة والسطر الجديد بيبانوا.
- **السطرين اترفضوا:** [[$]] في bash معناها آخر النص كله، مش آخر السطر. في [[grep]] كانت هتعدّي، لأن [[grep]] بيشوف كل سطر لوحده.` },
            { lvl: 'تطبيق', t: R`أربع حالات الدرس مش كفاية. زوّد: (١) انت ورا الـ remote، (٢) الـ tag موجود على الـ remote ومش عندك، (٣) الـ clone سطحي ([[--depth 1]])، (٤) شغّلته من فولدر جوه المشروع. لكل واحدة قول ليه مهمة قبل ما تكتبها.`, done: R`[[ready.sh]] بيرفض في التلاتة الأولى برسالة مختلفة، وبيشتغل عادي في الرابعة.`, sol: R`## ليه كل واحدة

| الحالة | لو سبتها |
|---|---|
| ورا الـ remote | الـ tag على نسخة ناقصها شغل زمايلك، والـ push هيترفض بعد ما عملت كل حاجة |
| tag هناك ومش عندك | [[git tag]] هينجح عندك، والـ push بيقول [[already exists]] |
| clone سطحي | التاريخ مقطوع: [[describe]] مبيلاقيش آخر إصدار، والـ changelog يطلع غلط من غير أي رسالة |
| فولدر جوه المشروع | [[git status --porcelain]] بيبص على الريبو كله، فشغال. اللي بيقع هو كتابة [[CHANGELOG.md]] في المكان الغلط |

## الكود

~~~bash ready.sh
#!/usr/bin/env bash
# ready.sh VERSION: can this repo be released now? exit 0 = yes, 1 = the repo is not ready, 2 = wrong usage
set -euo pipefail
die() { echo "STOP: $1" >&2; exit "$__{2:-1}"; }
version=$__{1:-} branch=$__{RELEASE_BRANCH:-main}
n='(0|[1-9][0-9]*)'
[[ $version =~ ^v$n\.$n\.$n(-rc\.$n)?$ ]] || die "version must look like v1.2.3 or v1.2.3-rc.1, not '$version'" 2
git rev-parse --git-dir >/dev/null 2>&1 || die "not a git repository" 2
[ "$(git rev-parse --is-shallow-repository)" = false ] || die "shallow clone: run git fetch --unshallow"
cur=$(git branch --show-current)
[ "$cur" = "$branch" ] || die "you are on '$__{cur:-a detached HEAD}', releases come from '$branch'"
if [ -n "$(git status --porcelain)" ]; then git status --short >&2; die "commit or stash these first"; fi
if git rev-parse --verify --quiet "refs/tags/$version" >/dev/null; then die "tag $version exists"; fi
if git rev-parse --verify --quiet '@{upstream}' >/dev/null; then
  git fetch --quiet --tags
  if git rev-parse --verify --quiet "refs/tags/$version" >/dev/null; then die "tag $version exists on the remote"; fi
  behind=$(git rev-list --count 'HEAD..@{upstream}')
  [ "$behind" = 0 ] || die "$behind commit(s) behind $(git rev-parse --abbrev-ref '@{upstream}')"
fi
echo "ready for $version"
~~~

## الشرح

- **[[@{upstream}]]:** الفرع اللي بتاعك مربوط بيه، أيًا كان اسم الـ remote. لو مفيش، بنعدّي الفحص ده: مشروع لسه على جهازك بس.
- **[[git fetch --quiet --tags]] قبل المقارنة:** من غيره هتقارن بآخر مرة سألت فيها.
- **رقم خروج ١ و ٢:** ١ «الريبو مش جاهز»، و ٢ «انت كتبت الأمر غلط». اللي بينادي السكربت يقدر يفرّق.
- **[[RELEASE_BRANCH]]:** الفرع من بره، من غير ما تعدّل الملف.` },
            { lvl: 'تحدي', t: R`إزاي تعرف إن [[ready.sh]] لسه بيرفض كل الحالات بعد ما تعدّله؟ اكتب [[test-ready.sh]]: كل حالة سطر واحد (الاسم، ورقم الخروج المتوقع، وجزء من الرسالة، وأوامر التجهيز)، وكل حالة في ريبو جديد مؤقت، من غير ما يلمس إعداداتك.`, done: R`١٢ حالة على الأقل كلها [[ok]]، ولما تشيل سطر من [[ready.sh]] فيه حالة بتقول [[FAIL]].`, sol: R`## الكود

~~~bash test-ready.sh
#!/usr/bin/env bash
# test-ready.sh: every case in a new repo
set -uo pipefail
here=$(cd "$(dirname "$0")" && pwd); lab=$(mktemp -d); trap 'rm -rf -- "$lab"' EXIT
export GIT_CONFIG_GLOBAL="$lab/config" GIT_CONFIG_NOSYSTEM=1
git config --global user.name Test; git config --global user.email test@example.com; git config --global init.defaultBranch main
fail=0 i=0
t() { # t NAME WANT_RC WANT_TEXT SETUP VERSION
  i=$((i + 1)); mkdir "$lab/$i"; cd "$lab/$i"
  git init -q --bare origin.git; git clone -q origin.git repo 2>/dev/null; cd repo
  echo 1 > a; mkdir sub; echo 1 > sub/b; git add .; git commit -qm one; git push -q -u origin main 2>/dev/null
  eval "$4" >/dev/null 2>&1
  local out rc=0; out=$(bash "$here/ready.sh" "$5" 2>&1) || rc=$?
  if [ "$rc" = "$2" ] && [[ $out == *"$3"* ]]; then echo "ok   $1"; else echo "FAIL $1: rc=$rc, $out"; fail=1; fi
}
t "clean"              0 "ready for v1.0.0"   ":"                                  v1.0.0
t "release candidate"  0 "ready"              ":"                                  v1.0.0-rc.1
t "from a subfolder"   0 "ready"              "cd sub"                             v1.0.0
t "no v"               2 "must look like"     ":"                                  1.0.0
t "leading zero"       2 "must look like"     ":"                                  v01.0.0
t "no version"         2 "must look like"     ":"                                  ""
t "new file"           1 "?? new"             "echo x > new"                       v1.0.0
t "staged only"        1 "M  a"               "echo x > a; git add a"              v1.0.0
t "other branch"       1 "on 'feat'"          "git switch -c feat"                 v1.0.0
t "detached"           1 "a detached HEAD"    "git switch --detach"                v1.0.0
t "tag exists"         1 "tag v1.0.0 exists"  "git tag v1.0.0"                     v1.0.0
t "tag on the remote"  1 "on the remote"      "git tag v1.0.0; git push origin v1.0.0; git tag -d v1.0.0" v1.0.0
t "behind"             1 "1 commit(s) behind" "git commit --allow-empty -m 2; git push; git reset --hard HEAD~1" v1.0.0
[ "$fail" = 0 ] && echo "all $i passed"
exit "$fail"
~~~

## الناتج

~~~text
ok   clean
ok   release candidate
ok   from a subfolder
ok   no v
ok   leading zero
ok   no version
ok   new file
ok   staged only
ok   other branch
ok   detached
ok   tag exists
ok   tag on the remote
ok   behind
all 13 passed
~~~

## الشرح

- **جدول مش كود:** الحالة الجديدة سطر واحد. لما إضافة اختبار تبقى رخيصة، بتتكتب فعلًا.
- **[[GIT_CONFIG_GLOBAL]] و [[GIT_CONFIG_NOSYSTEM]]:** إعدادات git مؤقتة. من غيرها الاختبار هينجح عندك ويقع في الـ CI عشان مفيش [[user.name]]، أو هيكتب في إعداداتك بجد.
- **بنفحص الرسالة كمان:** رقم ١ ممكن ييجي من أي فشل تاني. «رفض **للسبب الصح**» هو المطلوب.
- **[[set -uo pipefail]] من غير [[-e]]:** الاختبار المفروض يكمّل بعد أول حالة فاشلة ويوريك الباقي.

**جرّب الاختبار نفسه:** شيل سطر الـ [[shallow]] ومفيش حاجة هتفشل، لأن مفيش حالة ليه! زوّدها: [[git clone --depth 1 "file://$PWD/origin.git"]]. اختبار عمره ما فشل مش دليل على حاجة.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo a > app; git add .; git commit -qm one
n='(0|[1-9][0-9]*)'; for v in v1.2.3 v01.2.3 v1.2.3-rc.1 1.2; do if [[ $v =~ ^v$n\.$n\.$n(-rc\.$n)?$ ]]; then echo "$v yes"; else echo "$v no"; fi; done
[ -z "$(git status --porcelain)" ] && echo clean
echo n > new; git diff --quiet && echo "diff says clean"; git status --porcelain
git branch --show-current
git tag v1.0.0; git rev-parse --verify --quiet refs/tags/v1.0.0 > /dev/null && echo "tag exists"
git rev-parse --verify --quiet refs/tags/v9 > /dev/null || echo "no tag"`, expect: [R`v1.2.3 yes`, R`v01.2.3 no`, R`v1.2.3-rc.1 yes`, R`1.2 no`, R`clean`, R`diff says clean`, R`?? new`, R`main`, R`tag exists`, R`no tag`] },
          ],
        },

        {
          cmd: "مشروع — من آخر tag لحد دلوقتي",
          title: "describe و النطاقات و rev-list --count",
          learn: R`تعرف آخر إصدار، وتجيب كل الـ commits اللي بعده.`,
          out: R`السكربت بيعرف لوحده إيه الجديد من آخر مرة.`,
          use: {
            prog: R`النطاق [[A..B]] هو لغة git للسؤال «إيه اللي في B ومش في A». وهي نفسها اللي الـ PR بيستخدمها.`,
            net: R`«اتغيّر إيه من آخر نشرة؟» سؤال بيتسأل كل يوم. والإجابة أمر واحد.`,
            cs: R`تاريخ git جراف. والنطاق [[A..B]] عملية على الجراف: كل اللي يوصل لـ B وميوصلش لـ A.`,
          },
          desc: R`عشان تكتب changelog، محتاج تعرف **من فين لفين**.

[[git describe --tags --abbrev=0]] بترجّع **آخر tag** قبل HEAD. و [[--abbrev=0]] هي اللي بتخليها ترجّع الاسم بس.

ومن غيرها، [[git describe --tags]] بترجّع حاجة زي [[v1.0.0-2-g66a0e66]]، ومعناها: آخر tag هو [[v1.0.0]]، وبعده **٢** commit، وآخر واحد هاشه [[66a0e66]]. وده مفيد لوحده: اسم نسخة بيوصف أي نقطة في التاريخ بدقة.

وبعدين النطاق. في git، [[A..B]] معناها «كل اللي في [[B]] ومش في [[A]]». فلو آخر tag [[v1.0.0]]:

[[git log v1.0.0..HEAD]] = كل اللي بعد الإصدار اللي فات.

ولو مفيش ولا tag (أول إصدار)، النطاق بيبقى [[HEAD]] لوحدها — يعني من أول commit.

وقبل ما تكمّل، اتأكد إن فيه حاجة أصلًا: [[git rev-list --count <النطاق>]] بترجّع **رقم**. لو صفر، مفيش جديد، والسكربت يقف.

ولاحظ إن [[rev-list]] من الـ plumbing: ناتجها رقم صافي، من غير أي زينة. وعشان كده هي اللي تستخدمها في السكربت، مش [[git log | wc -l]].`,
          example: R`# آخر tag، بالاسم بس
last="$(git describe --tags --abbrev=0 2>/dev/null || true)"

# والنطاق
if [ -n "$last" ]; then range="$last..HEAD"; else range="HEAD"; fi
echo "النطاق: $__{last:-من أول commit} -> HEAD"

# فيه جديد أصلًا؟
count="$(git rev-list --count "$range")"
[ "$count" -gt 0 ] || die "مفيش ولا commit جديد بعد $last"
echo "فيه $count commit"`,
          lines: [
            R`[[--abbrev=0]] بتخليها ترجّع الاسم بس. و [[|| true]] عشان أول إصدار مفيش فيه tag و [[set -e]] متوقّفش.`,
            R`فيه tag؟ النطاق من عنده. مفيش؟ من أول commit.`,
            R`[[$__{last:-نص}]] بتستخدم النص ده لو [[$last]] فاضية — أنضف من [[if]] تانية.`,
            R`عدد الـ commits اللي في النطاق، رقم لوحده من غير أي نص، فينفع يتقارن على طول.`,
            R`[[-gt 0]] يعني أكبر من صفر. لو صفر، إصدار فاضي ملوش لازمة، فالسكربت بيقف.`,
            R`بيطبع العدد للمستخدم، فلو الرقم غريب ياخد باله قبل ما الـ tag يتعمل.`,
          ],
          try: R`في ريبو فيه tag، شغّل [[git describe --tags]] و [[git describe --tags --abbrev=0]] وقارن. وبعدين [[git rev-list --count v1.0.0..HEAD]] وقارنه بـ [[git log --oneline v1.0.0..HEAD | wc -l]].`,
          flag: "script",
          mac: ["both", R`[[describe]] و [[rev-list]] والنطاقات كلهم شغالين زي ما هم.`],
          deep: {
            why: R`الـ changelog اللي بتكتبه بإيدك بينسى commits. واللي بيتولّد من النطاق مش بينسى — وده بيخلي رسايل الـ commit نفسها تبقى مهمة.`,
            how: R`[[git describe]] بيدوّر من HEAD لورا على أقرب tag **بيوصل له**. وافتراضيًا بيبص على الـ annotated tags بس؛ [[--tags]] بتخليه يبص على الخفيفة (lightweight) كمان.

الشكل [[v1.0.0-2-g66a0e66]]:

| الجزء | معناه |
|---|---|
| [[v1.0.0]] | آخر tag |
| [[2]] | عدد الـ commits بعده |
| [[g66a0e66]] | الهاش، والـ [[g]] معناها «git» |

ولو انت واقف على الـ tag بالظبط، بترجّع الاسم لوحده.

النطاقات في git تلاتة أشكال:

| الشكل | معناه |
|---|---|
| [[A..B]] | في B ومش في A |
| [[A...B]] | في واحد منهم بس (التناظر) |
| [[B]] | كل اللي يوصل لـ B |

و [[A..B]] هي اللي بتستخدمها في الـ changelog. والـ [[A...B]] بيستخدمها GitHub في عرض الـ PR.

[[git rev-list]] هو الـ plumbing بتاع [[git log]]: بيطلّع هاشات بس، سطر لكل واحد. و [[--count]] بتعدّهم من غير ما تطبعهم. وهي **أسرع** من [[git log | wc -l]] لأنها مش بتجهّز أي ناتج للعرض.

و [[--no-merges]] مهمة في الـ changelog: من غيرها هتلاقي سطور «Merge pull request #12» وسط التغييرات.

ولو عايز تعرف الـ commits اللي في فرع ومش في [[main]]: [[git rev-list --count main..HEAD]]. ودي نفس اللي GitHub بيعرضه في الـ PR.`,
            when: R`أي حاجة بتسأل «اتغيّر إيه من وقت كذا»: changelog، أو نشرة، أو تقرير.`,
            mistakes: R`تنسى [[--abbrev=0]] فتاخد [[v1.0.0-2-g66a0e66]] كاسم tag. أو تنسى [[|| true]] فأول إصدار يفشل. أو تستخدم [[A...B]] بتلات نقط عن طريق الخطأ. أو تعد بـ [[git log | wc -l]] وتنسى [[--no-merges]].`
          },
          teach: R`## السؤال: من فين لفين؟

---

## ١. آخر tag

~~~bash git 2.56
git describe --tags
git describe --tags --abbrev=0
~~~

~~~text الناتج (اتشغّل فعلًا)
v1.0.0-2-g66a0e66
v1.0.0
~~~

الأولى بتوصف **مكانك بالظبط**:

| الجزء | معناه |
|---|---|
| [[v1.0.0]] | آخر tag |
| [[2]] | بعده بـ ٢ commit |
| [[g66a0e66]] | الهاش ([[g]] = git) |

والتانية بـ [[--abbrev=0]] بترجّع **الاسم بس** — ودي اللي السكربت محتاجها.

> [[v1.0.0-2-g66a0e66]] اسم نسخة كامل لوحده. ناس كتير بتستخدمه في الـ builds بين الإصدارات.

---

## ٢. النطاقات

~~~text
A..B    اللي في B ومش في A      <-- ده اللي بتستخدمه
A...B   اللي في واحد منهم بس
B       كل اللي يوصل لـ B
~~~

~~~bash
git log v1.0.0..HEAD --oneline
~~~

«كل اللي بعد الإصدار اللي فات».

> النقط التلاتة [[A...B]] هي اللي GitHub بيستخدمها في عرض الـ PR. وفي الـ changelog انت عايز النقطتين.

---

## ٣. فيه جديد أصلًا؟

~~~bash
count="$(git rev-list --count "$range")"
[ "$count" -gt 0 ] || die "مفيش ولا commit جديد بعد $last"
~~~

~~~text الناتج (اتشغّل فعلًا)
النطاق: v1.0.0 -> HEAD
فيه 4 commit
~~~

[[git rev-list]] هو الـ plumbing بتاع [[git log]]: هاشات بس، من غير زينة. و [[--count]] بتعدّهم من غير ما تطبعهم — أسرع من [[git log | wc -l]].

---

## ٤. وأول إصدار؟

~~~bash
last="$(git describe --tags --abbrev=0 2>/dev/null || true)"
if [ -n "$last" ]; then range="$last..HEAD"; else range="HEAD"; fi
~~~

مفيش ولا tag؟ [[describe]] بتفشل. و [[|| true]] بتخلي الناتج فاضي بدل ما [[set -e]] توقّف السكربت.

والنطاق بيبقى [[HEAD]] لوحدها: من أول commit.

---

## ٥. [[$__{last:-...}]]

~~~bash
echo "النطاق: $__{last:-من أول commit} -> HEAD"
~~~

[[$__{متغير:-قيمة}]] معناها «استخدم المتغير، وإن كان فاضي استخدم القيمة دي». أنضف من [[if]] تانية عشان سطر طباعة.

---

## ٦. مين عمل إيه في الإصدار ده؟

~~~bash
git shortlog -sn v1.0.0..HEAD
git shortlog -sn HEAD --not v1.0.0       # نفس الحاجة بالشكل الطويل
~~~

~~~text اتشغّل فعلًا
     2	Ali
     1	Mona
~~~

[[-s]] العدد بس، و [[-n]] الأكتر الأول. و [[--not]] بتقلب كل اللي بعدها: «كل اللي في HEAD، ومش في v1.0.0». بتكسب لما تستبعد أكتر من حاجة: [[HEAD --not v1.0.0 v1.1.0]].

> في سكربت اكتب [[HEAD]] أو نطاق دايمًا. [[git shortlog]] لوحدها من غير ترمنال بتقرا من stdin بدل التاريخ، وبتطلّع فاضي من غير أي خطأ.

---

## ٧. وفي الممارسة

~~~bash أسئلة بتتسأل كل يوم
git rev-list --count main..HEAD        # فرعي قدام main بكام؟
git log main..HEAD --oneline           # وبإيه؟
git log v1.0.0..HEAD --no-merges       # اتغيّر إيه من آخر إصدار؟
~~~

---

## الخلاصة

- [[describe --tags --abbrev=0]] للاسم، ومن غيرها بتوصف مكانك كامل.
- [[A..B]] نقطتين للـ changelog.
- [[rev-list --count]] للعدّ، مش [[log | wc -l]].
- [[|| true]] عشان أول إصدار.
- [[$__{var:-بديل}]] بدل [[if]] زيادة.`,
          sol: R`الفرق بين صورتي [[describe]]، وحساب النطاق والعدد.`,
          solCode: R`git describe --tags
# v1.0.0-2-g66a0e66      <-- آخر tag، وبعده 2 commit، وهاش آخر واحد

git describe --tags --abbrev=0
# v1.0.0                 <-- الاسم بس

# وفي السكربت:
# النطاق: v1.0.0 -> HEAD
# فيه 4 commit

# (اتشغّل فعلًا على git 2.56.0.windows.3)`,
          ref: [
            { t: "git docs: git describe", url: "https://git-scm.com/docs/git-describe" },
            { t: "git docs: git rev-list", url: "https://git-scm.com/docs/git-rev-list" },
            { t: "git docs: git shortlog", url: "https://git-scm.com/docs/git-shortlog" },
            { t: "git docs: gitrevisions (النطاقات)", url: "https://git-scm.com/docs/gitrevisions" },
          ],
          pre: ["git/git log", "git/git tag / cherry-pick"],
          practice: [
            { lvl: 'سريع', t: R`ريبو فيه [[v1.0.0]] مشروح، وبعده commit عليه tag خفيف [[light]]، وبعده commit كمان. توقّع ناتج: [[git describe]] و [[git describe --tags]] و [[git describe --tags --abbrev=0]] و [[git describe --exact-match]]. وإيه اللي يحصل في ريبو مفيهوش tags خالص؟`, done: R`خمس توقعات قارنتهم بالناتج، وعرفت ليه أول اتنين مختلفين.`, sol: R`## الناتج

~~~text
$ git describe
v1.0.0-2-g669cc01
$ git describe --tags
light-1-g669cc01
$ git describe --tags --abbrev=0
light
$ git describe --exact-match
fatal: no tag exactly matches '669cc010793b67998685cf527bb19c8dbd2ce167'
~~~

~~~text ريبو من غير tags
$ git describe --tags
fatal: No names found, cannot describe anything.
$ git describe --tags --always
db210ce
~~~

## ليه

- **من غير [[--tags]] بيشوف المشروح بس.** و [[--tags]] بتدخّل الخفيف، فأقرب واحد بقى [[light]].
- **ده فخ في سكربت الإصدار:** أي حد يعمل tag خفيف للتجربة هيبقى هو «آخر إصدار». لو كل إصداراتك مشروحة، شيل [[--tags]] وهتبقى أأمن. أو حدد الشكل: [[git describe --tags --match 'v[0-9]*']].
- **[[--exact-match]]:** سؤال بنعم ولا لأ: «أنا واقف على إصدار؟». مفيد في الـ CI.
- **[[--always]]:** لو مفيش tag اطبع الهاش، فاسم النسخة في الـ build ميبقاش فاضي.` },
            { lvl: 'سريع', t: R`[[main]] زاد ٢ commits بعد ما [[feat]] اتفرّع، و [[feat]] عليه ٣. قبل ما تشغّل، قول كل واحد هيطبع كام: [[rev-list --count main..feat]] و [[feat..main]] و [[main...feat]] و [[--left-right --count main...feat]] و [[rev-list --count feat]] (فيه commit واحد قبل التفرّع).`, done: R`خمس أرقام صح قبل التشغيل، أو عرفت الغلطة كانت فين.`, sol: R`## الناتج

| الأمر | الرقم | معناه |
|---|---|---|
| [[main..feat]] | 3 | في feat ومش في main |
| [[feat..main]] | 2 | في main ومش في feat |
| [[main...feat]] | 5 | في واحد منهم بس |
| [[--left-right --count main...feat]] | [[2	3]] | نفس الخمسة، مقسومين: شمال ويمين |
| [[feat]] | 4 | كل اللي feat بيوصله، من أول التاريخ |

## إزاي تفتكرها

اقرا [[A..B]] كأنها **B ناقص A**. الترتيب بيفرق، وعكسه بيدّي رقم منطقي برضه، فالغلطة مش بتبان.

[[--left-right --count]] هي اللي بتطلع منها «قدام بكام وورا بكام» في سطر واحد، ودي اللي [[git status -sb]] بيطبعها.` },
            { lvl: 'تطبيق', t: R`ريبو فيه [[v1.9.0]] و [[v1.10.0]] على main، وفرع [[hotfix]] طالع من [[v1.9.0]] وعليه [[v1.9.1]]. وانت على [[hotfix]]: مين «آخر إصدار»؟ جرّب [[git describe --tags --abbrev=0]] و [[git tag | tail -1]] و [[git tag --sort=-v:refname | head -1]]. وبعدين زوّد [[v1.11.0]] و [[v1.11.0-rc.1]] وشوف الترتيب.`, done: R`عرفت تلات إجابات مختلفة لنفس السؤال، وأنهي واحدة للـ changelog وأنهي للرقم الجاي، والـ rc بقى قبل الإصدار النهائي.`, sol: R`## الناتج على [[hotfix]]

| الأمر | بيقول | السؤال اللي بيجاوب عليه |
|---|---|---|
| [[describe --tags --abbrev=0]] | [[v1.9.1]] | آخر إصدار **في تاريخ الفرع ده** |
| [[git tag | tail -1]] | [[v1.9.1]] | آخر واحد أبجديًا: صدفة |
| [[git tag --sort=-v:refname | head -1]] | [[v1.10.0]] | أعلى رقم في المشروع كله |

- **للـ changelog:** الأول. عايز اللي اتغيّر من آخر إصدار في **نفس الخط**.
- **للرقم الجاي على main:** التالت.
- **التاني متستخدموش:** الترتيب الأبجدي بيحط [[v1.10.0]] قبل [[v1.9.0]]، لأن [[1]] قبل [[9]].

## الـ rc

~~~text
$ git tag --list 'v1.11*' --sort=-v:refname
v1.11.0-rc.1
v1.11.0
$ git -c versionsort.suffix=-rc tag --list 'v1.11*' --sort=-v:refname
v1.11.0
v1.11.0-rc.1
~~~

من غير الإعداد، git فاكر إن [[v1.11.0-rc.1]] أعلى من [[v1.11.0]]، لأنه أطول. [[versionsort.suffix]] بيقوله إن [[-rc]] «قبل». ثبّته في الريبو: [[git config versionsort.suffix -rc]].` },
            { lvl: 'تطبيق', t: R`مين اشتغل من آخر إصدار، وكل واحد عمل كام commit؟ اطلع بالقايمة بطريقتين: بالنطاق [[v1.0.0..HEAD]]، وبـ [[--not]]. وبعدين: «اللي على أي فرع ولسه مدخلش في أي إصدار». وجرّب [[git shortlog -sn]] من غير أي حاجة بعده جوه سكربت: ليه بيطبع فاضي؟`, done: R`نفس القايمة بالطريقتين، وعرفت ليه [[shortlog]] في السكربت لازم ياخد نطاق أو [[HEAD]].`, sol: R`## الطريقتين

~~~text
$ git shortlog -sn v1.0.0..HEAD
     2	Ali
     1	Mona
$ git shortlog -sn HEAD --not v1.0.0
     2	Ali
     1	Mona
~~~

[[A..B]] اختصار لـ [[B --not A]]. الشكل الطويل بيكسب لما يبقى عندك أكتر من طرف:

~~~bash
git shortlog -sn --branches --not --tags       # على أي فرع، ومش في أي tag
git log --oneline HEAD --not v1.0.0 v1.1.0     # مش في أي واحد من الاتنين
~~~

[[--not]] بتقلب كل اللي **بعدها**، فحطها بعد اللي عايزه.

## الفخ

~~~text
$ git shortlog -sn </dev/null; echo rc=$?
rc=0
~~~

فاضي، ورقم الخروج ٠! [[git shortlog]] من غير نطاق بيشوف: داخله حاجة من pipe ولا ترمنال؟ في سكربت أو CI مفيش ترمنال، فبيقرا من stdin **بدل** ما يقرا التاريخ. اكتب [[HEAD]] دايمًا: [[git shortlog -sn HEAD]].` },
            { lvl: 'تحدي', t: R`عندك فولدر فيه ١٠ ريبوهات. ابني [[unreleased.sh <فولدر>…]]: جدول فيه لكل ريبو آخر إصدار، وكام commit مستنيين، وبقاله كام يوم. الأكتر الأول. وريبو من غير إصدارات خالص، وفولدر مش ريبو، مينفعش يوقفوا السكربت.`, done: R`الجدول مرتّب، وريبو من غير tags ظاهر بـ [[-]]، وفولدر عادي اتعدّى من غير رسالة خطأ.`, sol: R`## الكود

~~~bash unreleased.sh
#!/usr/bin/env bash
# unreleased.sh DIR...: commits that wait for a release in each repo
set -euo pipefail
printf '%-14s %-10s %8s %6s\n' repo last commits days
for d in "$@"; do
  git -C "$d" rev-parse --git-dir >/dev/null 2>&1 || continue
  last=$(git -C "$d" describe --tags --abbrev=0 2>/dev/null || true)
  n=$(git -C "$d" rev-list --count --no-merges "$__{last:+$last..}HEAD")
  days=-
  if [ -n "$last" ]; then days=$((($(date +%s) - $(git -C "$d" log -1 --format=%ct "$last")) / 86400)); fi
  printf '%-14s %-10s %8s %6s\n' "$(basename "$d")" "$__{last:--}" "$n" "$days"
done | sort -k3,3nr
~~~

## الناتج

~~~text unreleased.sh ~/work/*
repo           last        commits   days
shop           v1.0.0            3     80
blog           -                 1      -
tools          light             1     80
site           v1.10.0           0     80
~~~

## الشرح

- **[[git -C "$d"]]:** شغّل الأمر كأنك واقف هناك، من غير [[cd]] ورجوع.
- **[[$__{last:+$last..}HEAD]]:** لو [[last]] فيها قيمة حط [[v1.0.0..]] قبل [[HEAD]]، ولو فاضية سيبها [[HEAD]] بس. سطر واحد بدل [[if]].
- **[[%ct]]:** وقت الـ commit بالثواني، فالطرح والقسمة على ٨٦٤٠٠ بيدّوا أيام.
- **[[--no-merges]]:** الرقم «كام حاجة اتعملت»، مش «كام مرة دمجنا».
- **[[sort -k3,3nr]] بعد اللوب:** العنوان اتطبع قبلها فمش بيتلخبط معاهم.

**لاحظ [[tools]]:** آخر «إصدار» اسمه [[light]]، وده tag خفيف حد عمله وهو بيجرّب. زوّد [[--match 'v[0-9]*']] لـ [[describe]] وهيختفي.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
git commit -q --allow-empty -m one; git tag -a v1.0.0 -m v1; git commit -q --allow-empty -m two; git tag light; git -c user.name=mona commit -q --allow-empty -m three
git describe | sed 's/-g.*//'; git describe --tags | sed 's/-g.*//'; git describe --tags --abbrev=0; git describe --abbrev=0
echo "count $(git rev-list --count v1.0.0..HEAD)"
git shortlog -s HEAD --not v1.0.0 | tr -s ' \t' ' ' | LC_ALL=C sort
echo "[$(git shortlog -sn < /dev/null)]"
git tag v1.9.0; git tag v1.10.0; git tag v1.10.0-rc.1; git tag --list 'v1.*' --sort=-v:refname | tr '\n' ' '; echo
git -c versionsort.suffix=-rc tag --list 'v1.*' --sort=-v:refname | tr '\n' ' '; echo`, expect: [R`v1.0.0-2`, R`light-1`, R`light`, R`v1.0.0`, R`count 2`, R` 1 ali`, R` 1 mona`, R`[]`, R`v1.10.0-rc.1 v1.10.0 v1.9.0 v1.0.0`, R`v1.10.0 v1.10.0-rc.1 v1.9.0 v1.0.0`] },
          ],
        },

        {
          cmd: "مشروع — الـ changelog والـ tag",
          title: "log --pretty، و tag -a، وفخ --cleanup",
          learn: R`تولّد نص الـ changelog من [[git log]]، وتعمل tag مشروح من غير ما يتشال منه حاجة.`,
          out: R`[[CHANGELOG.md]] و tag فيه نفس المحتوى.`,
          use: {
            prog: R`[[--pretty=format:]] بتحوّل [[git log]] لمولّد نصوص. ومنها بتطلّع تقارير و changelogs وأي شكل انت عايزه.`,
            work: R`الـ tag المشروح بيحمل الرسالة معاه. يعني بعد سنة، [[git show v1.1.0]] بتقولك الإصدار ده كان فيه إيه.`,
            cs: R`الـ annotated tag كائن كامل في git ليه هاش ورسالة وتوقيع. والخفيف مجرد مؤشّر. والفرق بيظهر وقت المزامنة والتوقيع.`,
          },
          desc: R`دلوقتي معانا النطاق. نحوّله لنص.

[[git log --pretty=format:'...']] بتخليك تحدد شكل كل سطر. والرموز اللي هتحتاجها:

[[%s]] موضوع الـ commit (أول سطر).
[[%h]] الهاش المختصر.
[[%an]] اسم الكاتب، و [[%ad]] تاريخه.
[[%b]] باقي الرسالة.

فالسطر بتاعنا: [[--pretty=format:'- %s (%h)']] بيطلّع قايمة ماركداون جاهزة.

ومعاها [[--no-merges]]، وإلا هتلاقي «Merge pull request #12» وسط التغييرات.

وبعدين الـ tag. وفيه نوعين:

**خفيف (lightweight)**: [[git tag v1.1.0]]. ده مجرد اسم على commit.
**مشروح (annotated)**: [[git tag -a v1.1.0 -m "..."]]. ده **كائن كامل** في git: ليه هاش، وكاتب، وتاريخ، ورسالة. وينفع يتوقّع.

للإصدارات استخدم المشروح دايمًا — لأنه بيحمل الـ changelog معاه.

**وهنا الفخ اللي وقعت فيه.** كتبت الـ changelog بعنوان ماركداون:

[[## v1.1.0 — 2026-10-28]]

وبعد ما عملت الـ tag، لقيت السطر ده **مش موجود**. السبب إن [[git tag]] بيشيل أي سطر بيبدأ بـ [[#]] من الرسالة — بيعتبره تعليق. وعنوان الماركداون بيبدأ بـ [[#]].

والحل [[--cleanup=verbatim]]: سيب الرسالة زي ما هي.

والطريف إن [[git commit -m]] **مش** بيعمل كده: بيسيب سطور [[#]] زي ما هي. يعني نفس النص بيتصرّف بطريقتين في أمرين مختلفين.`,
          example: R`# نص الـ changelog من git log
notes="$(git log "$range" --no-merges --pretty=format:'- %s (%h)')"
body="$(printf '## %s — %s\n\n%s\n' "$VERSION" "$(date +%Y-%m-%d)" "$notes")"

# اكتبه في أول الملف، والقديم تحته
{ printf '%s\n\n' "$body"; [ -f CHANGELOG.md ] && cat CHANGELOG.md; } > CHANGELOG.md.tmp
mv CHANGELOG.md.tmp CHANGELOG.md
git add CHANGELOG.md
git commit -qm "chore(release): $VERSION"

# والـ tag المشروح — لاحظ --cleanup=verbatim
git tag -a "$VERSION" --cleanup=verbatim -m "$body"`,
          lines: [
            R`سطر لكل commit. [[%s]] الموضوع و [[%h]] الهاش، و [[--no-merges]] عشان رسايل الدمج متدخلش.`,
            R`عنوان بالنسخة والتاريخ، وتحته القايمة.`,
            R`بلوك [[{ }]] بيجمّع ناتج أكتر من أمر في ملف واحد: الجديد الأول، والقديم تحته.`,
            R`الكتابة الذرّية: ملف مؤقت وبعدين نقل.`,
            R`بيجهّز الملف ده بس للـ commit. مش [[git add .]]، عشان مفيش حاجة تانية تدخل في commit الإصدار.`,
            R`و commit. و [[chore(release):]] اتفاق شائع لرسايل الصيانة.`,
            R`**[[--cleanup=verbatim]] مش رفاهية**: من غيرها سطر [[## ...]] بيتشال لأن git بيعتبره تعليق.`,
          ],
          try: R`اعمل tag بـ [[-m "## عنوان"]] من غير [[--cleanup]]، وبعدين [[git cat-file tag <الاسم>]] وشوف العنوان موجود ولا لأ. وبعدين اعمله بـ [[--cleanup=verbatim]] وقارن. وبعدين جرّب نفس النص في [[git commit -m]].`,
          flag: "script",
          mac: ["both", R`[[--pretty=format:]] و [[--cleanup]] شغالين زي ما هم. وفخ الـ [[#]] نفسه موجود في الأنظمة التلاتة لأنه سلوك git مش سلوك الشيل.`],
          deep: {
            why: R`الرسالة اللي بتتشال في صمت أسوأ من رسالة بتفشل. ولو مكنتش بصيت جوه الـ tag، كان الـ changelog هيتنشر ناقص عنوانه.`,
            how: R`[[--pretty=format:]] فيها عشرات الرموز. أشهرها:

| الرمز | بيدّي | مثال |
|---|---|---|
| [[%H]] / [[%h]] | هاش الـ commit كامل (٤٠ حرف) / أول ٧ حروف منه | [[7482c53]] |
| [[%s]] | موضوع الرسالة: أول سطر فيها | [[fix: login]] |
| [[%b]] | كل اللي بعد الموضوع والسطر الفاضي | [[Closes #12]] |
| [[%an]] / [[%ae]] | اسم اللي كتب التعديل / إيميله | [[Ali]] |
| [[%ad]] / [[%ar]] | تاريخ الكتابة بالشكل اللي [[--date]] بيحدده / منسوب لدلوقتي | [[2 days ago]] |
| [[%d]] | الفروع والـ tags الواقفة على الـ commit | [[(tag: v1.0.0)]] |

وفيه [[--pretty=format:]] و [[--format=]] — نفس الحاجة. و [[tformat:]] بتحط سطر جديد بعد الأخير كمان.

**عن الـ cleanup:** git عنده أوضاع تنظيف للرسائل:

| الوضع | بيعمل إيه |
|---|---|
| [[strip]] | يشيل السطور الفاضية الزيادة **وسطور [[#]]** |
| [[whitespace]] | يشيل الفاضي بس، **بيسيب [[#]]** |
| [[verbatim]] | ميلمسش حاجة |
| [[scissors]] | يشيل اللي تحت سطر المقص |

والافتراضي **مختلف حسب الأمر وحسب إزاي الرسالة وصلت**:

- [[git tag -a -m]] → [[strip]] — وعشان كده [[##]] بتتشال.
- [[git commit -m]] → [[whitespace]] — فـ [[##]] بتفضل.

ودي مش لخبطة عشوائية: [[git commit]] بيفترض إن اللي كتب [[-m]] قاصد كل حرف، و [[git tag]] بيعامل الرسالة زي اللي جاية من محرر فيه تعليقات.

**والنوعين بتوع الـ tag:**

~~~text
git tag v1.1.0           خفيف: مجرد ref بيشاور على commit
git tag -a v1.1.0 -m ..  مشروح: كائن ليه هاش ورسالة وكاتب وتاريخ
~~~

و [[git describe]] افتراضيًا بيبص على المشروحة بس — وعشان كده بنكتب [[--tags]].

وتشوف الفرق بـ [[git cat-file -t v1.1.0]]: بترجّع [[tag]] للمشروح و [[commit]] للخفيف.`,
            when: R`أي إصدار. والـ [[--cleanup=verbatim]] في أي رسالة فيها ماركداون أو [[#]].`,
            mistakes: R`تعمل tag خفيف لإصدار فتخسر الرسالة. أو تنسى [[--no-merges]] فالـ changelog يمتلي برسايل الدمج. أو تكتب ماركداون في رسالة tag من غير [[--cleanup=verbatim]]. أو تفتكر إن سلوك [[commit]] و [[tag]] واحد.`
          },
          teach: R`## ١. [[git log]] كمولّد نصوص

~~~bash
git log "$range" --no-merges --pretty=format:'- %s (%h)'
~~~

~~~text الناتج (اتشغّل فعلًا · git 2.56)
- fix: die كانت بتطبع كود الخروج جوه الرسالة (1973a98)
- chore: سكربت الإصدار (db76be2)
- feat: ميزة تانية (66a0e66)
- fix: صلّحت الحاجة الفلانية (7482c53)
~~~

ماركداون جاهز.

| الرمز | بيدّي | مثال من الناتج |
|---|---|---|
| [[%s]] | موضوع الرسالة: أول سطر فيها | [[feat: ميزة تانية]] |
| [[%h]] | أول ٧ حروف من هاش الـ commit، وكفاية عشان توصل له | [[66a0e66]] |
| [[%an]] | اسم اللي كتب التعديل، من [[user.name]] عنده وقتها | [[Ali]] |
| [[%ar]] | من قد إيه اتكتب، منسوب لوقت التشغيل | [[2 days ago]] |

> [[--no-merges]] مش اختيارية: من غيرها «Merge pull request #12» بيدخل وسط التغييرات.

### وأسامي الفروع اللي بتظهر جنب الهاش؟

لو بتستخدم [[--oneline]] بدل [[--pretty]]، في الترمنال بتشوف [[(HEAD -> main, tag: v1.0.0)]]، وفي ملف أو pipe بتختفي. اسمها decorations، والافتراضي [[auto]]: للترمنال بس. ولو حد عنده [[log.decorate=short]] في إعداداته هتدخل في الملف كمان. عشان ناتجك يفضل ثابت:

~~~bash
git log --oneline --no-decorate v1.0.0..HEAD
~~~

ومع [[--pretty=format:]] المشكلة مش موجودة: اللي مكتبتوش مش بيظهر.

---

## ٢. نوعين من الـ tags

| | [[git tag v1.1.0]] | [[git tag -a v1.1.0 -m ...]] |
|---|---|---|
| إيه هو | **ref** بيشاور على commit | **كائن كامل** في git |
| فيه رسالة | لأ | أيوه |
| فيه كاتب وتاريخ | لأ | أيوه |
| ينفع يتوقّع | لأ | أيوه |

للإصدارات: **المشروح دايمًا**. لأنه بيحمل الـ changelog معاه، فبعد سنة [[git show v1.1.0]] بتقولك الإصدار ده كان فيه إيه.

> و [[git describe]] افتراضيًا بيبص على المشروحة بس — وعشان كده بنكتب [[--tags]].

---

## ٣. الفخ: عنوان الماركداون بيختفي

عملت الـ tag بالرسالة دي:

~~~text
## v1.1.0 — 2026-10-28

- fix: ...
- feat: ...
~~~

وبصيت جوه الـ tag:

~~~bash
git cat-file tag v1.1.0
~~~

~~~text الناتج (اتشغّل فعلًا)
object f8fc16d85091242dca432d04c26c2d351395366a
type commit
tag v1.1.0
tagger Test <t@e.st> 1793210722 +0300

- fix: die كانت بتطبع كود الخروج جوه الرسالة (1973a98)
- chore: سكربت الإصدار (db76be2)
~~~

**سطر [[## v1.1.0 — 2026-10-28]] مش موجود.**

السبب: [[git tag]] بيعتبر أي سطر بيبدأ بـ [[#]] **تعليق** وبيشيله. وعنوان الماركداون بيبدأ بـ [[#]].

---

## ٤. الحل، والفرق اللي بيستغرب

~~~bash
git tag -a v1.1.0 --cleanup=verbatim -m "$body"
~~~

~~~text وبعدها (اتشغّل فعلًا)
## v1.1.0 — 2026-10-28

- fix: --cleanup=verbatim عشان عنوان الماركداون ميتشالش (cd217b4)
~~~

وجرّبت نفس النص في [[git commit -m]]:

~~~text اتشغّل فعلًا
[## عنوان ماركداون] [- حاجة]
~~~

**العنوان فضل!** يعني نفس النص بيتصرّف بطريقتين في أمرين مختلفين.

| الأمر | وضع التنظيف الافتراضي | بيشيل [[#]]؟ |
|---|---|---|
| [[git tag -a -m]] | [[strip]] | **أيوه** |
| [[git commit -m]] | [[whitespace]] | لأ |

ودي مش لخبطة: [[commit]] بيفترض إن اللي كتب [[-m]] قاصد كل حرف، و [[tag]] بيعامل الرسالة زي اللي جاية من محرر فيه تعليقات.

---

## ٥. أوضاع التنظيف الأربعة

| الوضع | بيعمل إيه |
|---|---|
| [[strip]] | يشيل الفاضي الزيادة **وسطور [[#]]** |
| [[whitespace]] | يشيل الفاضي بس |
| [[verbatim]] | ميلمسش حاجة |
| [[scissors]] | يشيل اللي تحت سطر المقص |

---

## ٦. الكتابة في [[CHANGELOG.md]]

~~~bash الجديد فوق والقديم تحته
{ printf '%s\n\n' "$body"; [ -f CHANGELOG.md ] && cat CHANGELOG.md; } > CHANGELOG.md.tmp
mv CHANGELOG.md.tmp CHANGELOG.md
~~~

البلوك [[{ }]] بيجمّع ناتج أمرين في ملف واحد. وبنكتب في [[.tmp]] وبعدين [[mv]] — الكتابة الذرّية بتاعة مشروع bash.

~~~text CHANGELOG.md بعدها (اتشغّل فعلًا)
## v1.1.0 — 2026-10-28

- chore: معاينة الـ tag سطر واحد (5743093)
- fix: die كانت بتطبع كود الخروج جوه الرسالة (1973a98)
- chore: سكربت الإصدار (db76be2)
~~~

---

## الخلاصة

- [[--pretty=format:'- %s (%h)']] بيطلّع ماركداون جاهز.
- [[--no-merges]] إجبارية في الـ changelog.
- tag مشروح للإصدارات، دايمًا.
- [[--cleanup=verbatim]] لأي رسالة فيها [[#]].
- [[tag]] و [[commit]] ليهم سلوك مختلف مع نفس النص.
- [[git cat-file tag]] بتوريك اللي اتخزّن فعلًا.`,
          sol: R`الفخ بناتجه: نفس الرسالة، مرة من غير [[--cleanup]] ومرة بيها، و [[git commit]] بيتصرّف عكسهم.`,
          solCode: R`git tag -a t-default -m "## v9.9.9 — 2026-10-28

- حاجة"
git cat-file tag t-default | tail -4
# tagger Test <t@e.st> 1793210753 +0300
#
# - حاجة                        <-- العنوان اتشال

git tag -a t-verbatim --cleanup=verbatim -m "## v9.9.9 — 2026-10-28

- حاجة"
git cat-file tag t-verbatim | tail -4
# ## v9.9.9 — 2026-10-28        <-- فضل
#
# - حاجة

git commit -m "## عنوان ماركداون

- حاجة"
git log -1 --pretty=format:'[%s] [%b]'
# [## عنوان ماركداون] [- حاجة]  <-- commit مش بيشيله أصلًا

# (اتشغّلوا فعلًا على git 2.56.0.windows.3)`,
          ref: [
            { t: "git docs: git log (PRETTY FORMATS)", url: "https://git-scm.com/docs/git-log#_pretty_formats" },
            { t: "git docs: git tag (--cleanup)", url: "https://git-scm.com/docs/git-tag" },
            { t: "Keep a Changelog", url: "https://keepachangelog.com/en/1.1.0/" },
          ],
          pre: ["git/مشروع — من آخر tag لحد دلوقتي"],
          practice: [
            { lvl: 'سريع', t: R`اكتب [[--format]] بيطلّع بالظبط: (١) [[2026-10-05  Ali  fix: login (#12)]]، و (٢) صف جدول markdown فيه الهاش والموضوع. وبعدين: [[git log --oneline]] في الترمنال بيوريك [[(HEAD -> main)]]، وفي ملف لأ. ليه؟ وإزاي تتحكم فيها؟`, done: R`الشكلين طابقوا، وعرفت [[--decorate]] و [[--no-decorate]] والافتراضي.`, sol: R`## الشكلين

~~~bash
git log --date=short --format='%ad  %an  %s'
git log --format='| %h | %s |' v1.0.0..
~~~

~~~text
2026-10-05  Ali  feat(cart): coupons
2026-10-05  Ali  fix: login (#12)
| a35814f | feat(cart): coupons |
| 5043c83 | fix: login (#12) |
~~~

[[--date=short]] بيتحكم في [[%ad]]. و [[v1.0.0..]] من غير حاجة بعدها معناها [[v1.0.0..HEAD]].

## الـ decorate

~~~text
$ git log --oneline --decorate -1 | cat
a35814f (HEAD -> main) feat(cart): coupons
$ git log --oneline --no-decorate -1
a35814f feat(cart): coupons
~~~

الافتراضي [[auto]]: أسامي الفروع والـ tags بتظهر في الترمنال بس، وبتختفي في pipe أو ملف. فسكربت جرّبته بعينك ممكن يطلع ناتجه مختلف جوه [[$( )]].

ولو حد عنده [[log.decorate=short]] في إعداداته، بتظهر حتى في الـ pipe وتبوّظ التقطيع. في سكربت اكتب [[--no-decorate]] صريحة، أو الأحسن [[--format]]: اللي مكتبتوش مش هيظهر.` },
            { lvl: 'سريع', t: R`ريبو فيه [[v1.0.0]] و [[light]]. اعرف من غير ما تفتكر أنهي مشروح وأنهي خفيف، بأمرين مختلفين. وليه [[git rev-parse v1.0.0]] بيطلّع رقم مش موجود في [[git log]]؟`, done: R`عندك نوع كل tag، والهاشين (بتاع الـ tag وبتاع الـ commit)، وعرفت [[^{commit}]].`, sol: R`## الناتج

~~~text
$ git cat-file -t light
commit
$ git cat-file -t v1.0.0
tag
$ git for-each-ref refs/tags --format='%(objecttype) %(refname:short) %(*objectname:short)'
commit light
tag v1.0.0 0a9a4c7
~~~

## الشرح

- **الخفيف** اسم بيشاور على commit على طول، فنوعه [[commit]].
- **المشروح** كائن لوحده ليه هاش، وجواه هاش الـ commit. فـ [[git rev-parse v1.0.0]] بيدّيك هاش **الـ tag**، ومش هتلاقيه في [[git log]].
- **[[v1.0.0^{commit}]]:** «امشي لحد ما توصل لـ commit». ده اللي تكتبه في سكربت بيقارن بهاش [[HEAD]].
- **[[%(*objectname)]]:** النجمة معناها «اللي الـ tag بيشاور عليه».

الباگ المشهور: [[[ "$(git rev-parse v1.0.0)" = "$(git rev-parse HEAD)" ]]] بتطلع غلط مع tag مشروح حتى لو انت واقف عليه بالظبط.` },
            { lvl: 'تطبيق', t: R`اعمل ملف رسالة فيه: سطور فاضية في الأول والآخر، و [[# Title]]، وسطر آخره مسافات، وتلات سطور فاضية ورا بعض، و [[# last]]. اعمل منه tag بكل وضع: [[strip]] و [[whitespace]] و [[verbatim]]، وشوف اللي اتخزّن بـ [[git cat-file tag … | cat -A]]. وبعدين نفس الملف مع [[git commit -F]].`, done: R`جدول: كل وضع عمل إيه في الخمس حاجات، والافتراضي بتاع [[tag]] وبتاع [[commit]].`, sol: R`## الناتج

| | [[# Title]] | مسافات آخر السطر | الفاضي ورا بعض | الفاضي في الأول والآخر |
|---|---|---|---|---|
| [[strip]] | **اتشال** | اتشالت | بقى سطر | اتشال |
| [[whitespace]] | فضل | اتشالت | بقى سطر | اتشال |
| [[verbatim]] | فضل | فضلت | فضل ٣ | فضل |

- [[git tag -F]] من غير حاجة = [[strip]].
- [[git commit -F]] من غير حاجة = [[whitespace]].

~~~text git tag -a t -F m.txt
line one$
$
line two$
~~~

## تختار إيه

[[whitespace]] أحسن للـ changelog من [[verbatim]]: بتسيب العناوين، وبتنضّف الباقي. و [[verbatim]] لما كل حرف مقصود.

**[[scissors]]** مش شغالة مع [[git tag]]: [[fatal: Invalid cleanup mode scissors]]. دي بتاعت [[git commit]] بس.

**[[cat -A]]** (في لينكس و Git Bash) بتحط [[$]] في آخر كل سطر، فالمسافات والسطور الفاضية بتبان. على الماك: [[cat -e]].` },
            { lvl: 'تطبيق', t: R`صلّح السطر ده، فيه ٤ مشاكل: [[git log v1.0.0..HEAD --pretty=format:'- %s' >> CHANGELOG.md]]. شغّله على ريبو فيه merge commit و [[CHANGELOG.md]] آخره من غير سطر جديد، وبص على الملف.`, done: R`الأربعة مكتوبين بدليل من الناتج، والنسخة الصح بتحط الجديد فوق، وتشغيلها مرتين مبيكررش.`, sol: R`## الناتج

~~~text
# Changelog

## v1.0.0

- first- Merge branch 't'
- feat: t
- docs: changelog
- feat(cart): coupons
- fix: login (#12)<END
~~~

## الأربع مشاكل

1. **لزق في آخر سطر:** [[- first- Merge…]]. الملف مكانش آخره سطر جديد، و [[>>]] مبيزوّدش.
2. **رسالة الـ merge دخلت:** ناقص [[--no-merges]].
3. **الجديد تحت القديم،** ومن غير عنوان نسخة.
4. **آخر سطر من غير سطر جديد:** [[--pretty=format:]] بتحط السطر الجديد **بين** الـ commits بس. [[--format=]] (اللي هي [[tformat]]) بتحطه بعد كل واحد. اتأكدنا بـ [[od -c]]. يعني المرة الجاية هتلزق هي كمان.

## الصح

~~~bash
v=v1.1.0
grep -q "^## $v " CHANGELOG.md 2>/dev/null && { echo "$v موجود"; exit 0; }
{
  printf '## %s (%s)\n\n' "$v" "$(date +%F)"
  git log v1.0.0..HEAD --no-merges --format='- %s (%h)'
  echo
  if [ -f CHANGELOG.md ]; then cat CHANGELOG.md; fi
} > CHANGELOG.tmp && mv CHANGELOG.tmp CHANGELOG.md
~~~

- **الكتابة في ملف مؤقت:** [[{ …; cat CHANGELOG.md; } > CHANGELOG.md]] بيفضّي الملف **قبل** ما [[cat]] يقراه، والقديم كله بيروح.
- **[[grep]] في الأول** بيخلّي التشغيل التاني آمن.` },
            { lvl: 'تحدي', t: R`مشروع عمره سنتين وعليه tags، ومفيهوش [[CHANGELOG.md]]. ابني [[rebuild-changelog.sh]] بيكتبه كله من التاريخ: قسم لكل tag بتاريخه، من الجديد للقديم، وأول إصدار ياخد كل اللي قبله، و [[v1.10.0]] فوق [[v1.9.0]]، ومن غير commits الإصدار نفسها.`, done: R`على ريبو فيه ٣ إصدارات الأقسام مترتبة صح بتواريخها، وكل commit في قسم واحد بس.`, sol: R`## الكود

~~~bash rebuild-changelog.sh
#!/usr/bin/env bash
# rebuild-changelog.sh: write the whole changelog again, from the tags
set -euo pipefail
mapfile -t tags < <(git tag --merged HEAD --list 'v[0-9]*' --sort=-v:refname)
for i in "$__{!tags[@]}"; do
  t=$__{tags[i]} prev=$__{tags[i + 1]:-}
  printf '## %s (%s)\n\n' "$t" "$(git for-each-ref --format='%(creatordate:short)' "refs/tags/$t")"
  git log "$__{prev:+$prev..}$t" --no-merges --invert-grep --grep='^chore(release)' --format='- %s (%h)'
  echo
done
~~~

## الناتج

~~~text
## v1.10.0 (2026-10-20)

- fix: c (fa18d12)

## v1.1.0 (2026-10-09)

- feat: b (7542dc8)

## v1.0.0 (2026-10-02)

- fix: a (c097654)
- feat: first (ea063c7)
~~~

## الشرح

- **[[mapfile -t tags < <(…)]]:** كل سطر بقى عنصر في مصفوفة. محتاجين المصفوفة عشان نعرف «اللي بعده» بـ [[tags[i + 1]]]. (محتاج bash 4؛ اللي على الماك 3.2، فسطّبه من Homebrew.)
- **[[$__{prev:+$prev..}$t]]:** [[v1.0.0..v1.1.0]]، أو [[v1.0.0]] لوحدها لأول إصدار، يعني من أول التاريخ.
- **[[--merged HEAD]]:** الـ tags اللي في تاريخ الفرع ده بس، فإصدارات hotfix على فرع تاني متدخلش.
- **[[%(creatordate:short)]]:** تاريخ الـ tag لو مشروح، وتاريخ الـ commit لو خفيف. بيشتغل مع الاتنين.
- **[[--invert-grep --grep]]:** كل اللي رسالته **مش** زي النمط.

**اتأكد إن مفيش حاجة ضاعت:** عدد سطور [[- ]] في الملف لازم يساوي [[git rev-list --count --no-merges <آخر tag>]] ناقص commits الإصدار.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
git commit -q --allow-empty -m "feat: first"; git tag light
printf '## v1\n\n- one\n' > ../m.txt
git tag -a strip -F ../m.txt; git tag -a keep --cleanup=verbatim -F ../m.txt
echo "strip $(git cat-file tag strip | grep -c '^## v1')"; echo "keep $(git cat-file tag keep | grep -c '^## v1')"
git commit -q --allow-empty -F ../m.txt; git log -1 --format='commit: %s'
git cat-file -t light; git cat-file -t keep
git log --format='- %s' | tail -1 | wc -l | tr -d ' '; git log --pretty=format:'- %s' | tail -1 | wc -l | tr -d ' '
git -c log.decorate=short log --oneline -1 | grep -c 'HEAD -> main'; git -c log.decorate=short log --oneline --no-decorate -1 | grep -c HEAD || true`, expect: [R`strip 0`, R`keep 1`, R`commit: ## v1`, R`commit`, R`tag`, R`1`, R`0`] },
          ],
        },

        {
          cmd: "مشروع — المعاينة والتراجع",
          title: "-n قبل أي حاجة، وإزاي ترجع قبل الدفع",
          learn: R`تشغّل الإصدار كله في وضع معاينة، وترجع عنه لو طلع غلط.`,
          out: R`تجرّب الإصدار من غير ما تغيّر حاجة، وتلغيه لو عملته بالغلط.`,
          use: {
            prog: R`نفس نمط «خطة ثم تنفيذ» بتاع مشروع PowerShell الخامس. الفرق إن اللي بيتغيّر هنا تاريخ git.`,
            net: R`الـ tag اللي اتدفع بيوصل للناس. وقبل الدفع هو حاجة محلية تمسحها بأمر. الحد الفاصل ده هو أهم حاجة تعرفها.`,
            cs: R`نقطة اللا رجعة: قبلها الحالة محلية وقابلة للتغيير، بعدها بقت مشتركة. وكل نظام موزّع فيه نقطة زي دي.`,
          },
          desc: R`السكربت بيعمل حاجتين بيغيّروا الريبو: commit للـ [[CHANGELOG.md]]، و tag. والاتنين **محليين** لحد ما تدفع.

فالحد الفاصل واضح: **قبل [[git push]]، كل حاجة بتترجع بأمرين.**

~~~text
git tag -d v1.1.0
git reset --hard HEAD~1
~~~

الأولى بتمسح الـ tag، والتانية بترجّع آخر commit (اللي هو commit الـ changelog).

وبعد الدفع؟ بتبقى أصعب: محتاج [[git push --delete origin v1.1.0]]، وأي حد سحب الـ tag عنده نسخة. وعشان كده الأدوات بتنصح إنك **متمسحش** tag اتنشر — تعمل إصدار جديد بدله.

ولأن الرجوع بعد الدفع وجع، السكربت بيدي **وضع معاينة** بـ [[-n]]: بيعمل كل الفحوصات، ويطلّع الـ changelog على الشاشة، ويقولك هيعمل إيه — من غير ما يكتب ولا يعمل tag.

وفيه حتة أخيرة: الدفع نفسه. [[git push]] العادية **مش بتدفع الـ tags**. محتاج:

[[git push --follow-tags]] — بتدفع الـ commits والـ tags المشروحة اللي عليها.
[[git push --tags]] — بتدفع كل الـ tags، حتى القديمة.

و [[--follow-tags]] هي الصح للإصدار.

وقبلها [[git push --dry-run]] بتقولك هيدفع إيه بالظبط من غير ما يدفع.`,
          example: R`# وضع المعاينة
if [ "$DRY" -eq 1 ]; then
    echo "  [معاينة] هيتكتب CHANGELOG.md و commit"
    echo "  [معاينة] git tag -a $VERSION -m <الـ changelog اللي فوق>"
else
    # ... الكتابة والـ commit والـ tag
    git tag -a "$VERSION" --cleanup=verbatim -m "$body"
fi

echo "خلص. وللدفع:"
echo "  git push origin $BRANCH --follow-tags"
echo "وللتراجع قبل الدفع:"
echo "  git tag -d $VERSION && git reset --hard HEAD~1"`,
          lines: [
            R`[[DRY]] بقت ١ لو المستخدم كتب [[-n]]. و [[-eq]] مقارنة أرقام.`,
            R`بيطبع الخطوة بدل ما ينفّذها: الملف اللي هيتكتب والـ commit.`,
            R`وقول الأمر اللي كان هيتنفّذ، بس **من غير ما تفرد الرسالة** — وإلا الشاشة هتمتلي.`,
            R`من غير [[-n]]: التنفيذ بجد يبدأ من هنا.`,
            R`[[--cleanup=verbatim]] عشان العنوان ميتشالش (درس ٣).`,
            R`[[fi]] بتقفل [[if]]. اللي بعدها بيتطبع في الحالتين.`,
            R`بنقول للمستخدم الخطوة الجاية.`,
            R`[[--follow-tags]] مش [[--tags]]: دي بتدفع المشروحة اللي على الـ commits المدفوعة بس.`,
            R`عنوان لسطر الرجوع اللي بعده. بيتطبع دايمًا، عشان اللي غلط يلاقي الحل قدامه من غير ما يدوّر.`,
            R`الأمرين اللي بيلغوا الإصدار — طول ما هو متدفعش.`,
          ],
          try: R`شغّل السكربت بـ [[-n]] واقرا الناتج، وبعدين [[git status]] و [[git tag -l]] للتأكد إن مفيش حاجة اتغيّرت. وبعدين شغّله بجد، وبعدين ارجع بالأمرين، واتأكد إن الـ tag والـ commit راحوا.`,
          flag: "script",
          mac: ["both", R`كل الأوامر دي شغالة زي ما هي.`],
          deep: {
            why: R`الإصدار الغلط اللي اتدفع بيوصل للناس. والفرق بين «أمرين» و«مشكلة» هو إنك عرفت توقف قبل الدفع.`,
            how: R`الـ tag المحلي مجرد ملف في [[.git/refs/tags/]] (أو سطر في [[.git/packed-refs]]). و [[git tag -d]] بتمسحه. أما كائن الـ tag نفسه فبيفضل في قاعدة البيانات لحد ما [[git gc]] ينضّف.

[[git reset --hard HEAD~1]] بترجّع الفرع commit لورا **وبتمسح التغييرات من شجرة العمل**. وهي آمنة هنا لأن الـ commit اللي بترجع عنه هو اللي السكربت عمله. ولو عندك شغل تاني مش معمول له commit، هيروح — وعشان كده السكربت بيرفض يشتغل أصلًا لو الشجرة مش نضيفة (درس ١).

ولو ندمت بعد [[reset --hard]]: [[git reflog]] فيها الـ commit لحد ٩٠ يوم.

**وبعد الدفع:**

~~~text
git push --delete origin v1.1.0     # من الـ remote
git tag -d v1.1.0                   # ومن عندك
~~~

بس أي حد سحب الـ tag قبل كده عنده نسخة، و [[git fetch]] العادي **مش بيمسح** الـ tags المحلية. محتاج [[git fetch --prune --prune-tags]].

وعشان كده القاعدة: **متمسحش tag اتنشر**. اعمل [[v1.1.1]] بدله.

**والدفع:**

| | بتدفع إيه |
|---|---|
| [[git push]] | الـ commits بس |
| [[git push --follow-tags]] | الـ commits + الـ tags **المشروحة** اللي عليها |
| [[git push --tags]] | **كل** الـ tags، حتى القديمة والخفيفة |

[[--follow-tags]] هي الصح: بتدفع اللي ليه علاقة بالدفعة دي بس.

ولو عايزها افتراضية: [[git config --global push.followTags true]].

و [[git push --dry-run]] بتعمل كل حاجة ماعدا الكتابة، فبتكشف مشاكل الصلاحيات قبلها.`,
            when: R`المعاينة قبل أي إصدار. والرجوع أول ما تكتشف الغلط — قبل الدفع.`,
            mistakes: R`تعمل [[git push]] عادي وتستغرب إن الـ tag مش موجود على GitHub. أو تستخدم [[--tags]] فتدفع tags قديمة مكنتش عايز تدفعها. أو تعمل [[reset --hard]] وفيه شغل مش معمول له commit. أو تمسح tag اتنشر بدل ما تعمل واحد جديد.`
          },
          teach: R`## الحد الفاصل

~~~text
          commit + tag  ──────[ git push ]──────>  الناس
               │                                      │
        بترجع بأمرين                          بقت مشكلة
~~~

---

## ١. المعاينة: شوف الإصدار كله قبل ما يحصل

~~~bash
./release.sh -n v1.1.0
~~~

~~~text الناتج (اتشغّل فعلًا · git 2.56)
النطاق: v1.0.0 -> HEAD
فيه 4 commit

## v1.1.0 — 2026-10-28

- fix: die كانت بتطبع كود الخروج جوه الرسالة (1973a98)
- chore: سكربت الإصدار (db76be2)
- feat: ميزة تانية (66a0e66)
- fix: صلّحت الحاجة الفلانية (7482c53)

  [معاينة] هيتكتب CHANGELOG.md و commit
  [معاينة] git tag -a v1.1.0 -m <الـ changelog اللي فوق>

خلص. وللدفع:
  git push origin main --follow-tags
وللتراجع قبل الدفع:
  git tag -d v1.1.0 && git reset --hard HEAD~1
~~~

كل الفحوصات اتعملت، والـ changelog اتولّد، **ومفيش حاجة اتغيّرت**.

> ولاحظ إن المعاينة بتطبع [[<الـ changelog اللي فوق>]] بدل الرسالة كاملة. جرّبت أفردها بـ [[printf '%q']] والناتج طلع العربي كله أوكتال — أوحش من المشكلة.

---

## ٢. والتراجع

~~~bash
git tag -d v1.1.0
git reset --hard HEAD~1
~~~

~~~text الناتج (اتشغّل فعلًا)
Deleted tag 'v1.1.0' (was cf37d44)
بعد التراجع — الـ tags:
v1.0.0
آخر commit: 5743093 chore: معاينة الـ tag سطر واحد
CHANGELOG موجود؟ لأ
~~~

التلاتة رجعوا: الـ tag، والـ commit، والملف.

> [[reset --hard]] آمنة **هنا بالذات** لأن الـ commit اللي بترجع عنه هو اللي السكربت عمله، والشجرة كانت نضيفة قبلها (درس ١). ولو ندمت: [[git reflog]].

---

## ٣. [[git push]] مش بتدفع الـ tags

~~~bash
git push origin main
git tag -l           # عندك
# وعلى GitHub: مفيش tags
~~~

| الأمر | بيدفع |
|---|---|
| [[git push]] | الـ commits بس |
| [[git push --follow-tags]] | **الـ commits + المشروحة اللي عليها** |
| [[git push --tags]] | كل الـ tags، حتى القديمة |

[[--follow-tags]] هي الصح: بتدفع اللي ليه علاقة بالدفعة دي بس.

~~~bash وخلّيها افتراضية
git config --global push.followTags true
~~~

---

## ٤. وقبل الدفع

~~~bash
git push --dry-run origin main --follow-tags
~~~

بتعمل كل حاجة ماعدا الكتابة: بتتصل، وبتحسب، وبتقولك هيروح إيه. فبتكشف مشاكل الصلاحيات قبل ما تحصل.

---

## ٥. وبعد الدفع؟

~~~bash
git push --delete origin v1.1.0
git tag -d v1.1.0
~~~

بس:

- أي حد سحب الـ tag عنده نسخة.
- [[git fetch]] العادي **مش بيمسح** الـ tags المحلية. محتاج [[--prune --prune-tags]].

**القاعدة: متمسحش tag اتنشر.** اعمل [[v1.1.1]] بدله.

---

## ٦. والسكربت كامل

~~~text الخطوات
١. الفحوصات (درس ١)         ──> يرفض ويخرج بكود معبّر
٢. النطاق والعدد (درس ٢)    ──> يرفض لو مفيش جديد
٣. الـ changelog والـ tag (درس ٣)
٤. يقولك الأمرين: الدفع، والرجوع
~~~

وأهم حاجة فيه إنه **بيقول للمستخدم الخطوة الجاية**. السكربت اللي بيخلص من غير ما يقولك تعمل إيه بيخليك تدوّر.

---

## الخلاصة

- [[-n]] بتعمل كل الفحوصات وبتولّد الـ changelog من غير ما تغيّر.
- قبل الدفع: [[tag -d]] + [[reset --hard HEAD~1]].
- [[git push]] **مش** بتدفع الـ tags.
- [[--follow-tags]] مش [[--tags]].
- بعد الدفع، اعمل إصدار جديد بدل ما تمسح.`,
          sol: R`المعاينة والتراجع بناتجهم الحقيقي. بعد التراجع: الـ tag اتمسح، والـ commit رجع، والملف راح.`,
          solCode: R`./release.sh -n v1.1.0
#   [معاينة] هيتكتب CHANGELOG.md و commit
#   [معاينة] git tag -a v1.1.0 -m <الـ changelog اللي فوق>
# (ومفيش حاجة اتغيّرت)

./release.sh v1.1.0        # بجد
git tag -l
# v1.0.0
# v1.1.0

git tag -d v1.1.0 && git reset --hard HEAD~1
# Deleted tag 'v1.1.0' (was cf37d44)
# الـ tags: v1.0.0
# آخر commit: 5743093 chore: معاينة الـ tag سطر واحد
# CHANGELOG موجود؟ لأ

# (اتشغّلوا فعلًا على git 2.56.0.windows.3)`,
          ref: [
            { t: "git docs: git push (--follow-tags و --atomic)", url: "https://git-scm.com/docs/git-push" },
            { t: "git docs: git tag (On Re-tagging)", url: "https://git-scm.com/docs/git-tag#_on_re_tagging" },
            { t: "git docs: git fetch (--prune-tags)", url: "https://git-scm.com/docs/git-fetch" },
          ],
          pre: ["git/git reset", "git/git remote / push / pull", "git/المعاينة في git: -n و --dry-run"],
          practice: [
            { lvl: 'سريع', t: R`ريبو فيه: tag خفيف قديم [[old-light]]، و [[v1.1.0]] مشروح على آخر commit، و [[tmp-light]] خفيف عليه كمان، و [[v9]] مشروح على فرع تاني. قول كل واحدة هترفع أنهي: [[git push origin main]] و [[--follow-tags]] و [[--tags]].`, done: R`تلات قوايم توقّعتها وبعدين اتأكدت بـ [[git ls-remote --tags origin]].`, sol: R`## الناتج

| الأمر | الـ tags اللي وصلت |
|---|---|
| [[git push origin main]] | ولا واحد |
| [[git push --follow-tags origin main]] | [[v1.1.0]] بس |
| [[git push --tags origin main]] | الكل: [[old-light]] و [[tmp-light]] و [[v1.1.0]] و [[v9]] |

## الشرح

[[--follow-tags]] بيرفع الـ tag بشرطين مع بعض: **مشروح**، وعلى commit **بيترفع أو موجود** في الفروع دي. [[tmp-light]] وقع في الشرط الأول، و [[v9]] في التاني.

عشان كده الاتفاق المفيد: **المشروح للناس، والخفيف ليك.** تعلّم أي مكان بـ [[git tag tmp]] وعمره ما هيطلع بالغلط.

و [[--tags]] بيرفع كل تجاربك القديمة، ومن GitHub كل واحد فيهم بيبان كأنه إصدار.` },
            { lvl: 'سريع', t: R`عملت إصدار، وكتبت [[git tag -d v1.1.0]]، وبعد دقيقة اكتشفت إن الإصدار كان صح. رجّع الـ tag **نفسه** برسالته وتاريخه، من غير ما تعمل واحد جديد.`, done: R`[[git cat-file -t v1.1.0]] بيقول [[tag]]، والرسالة هي هي.`, sol: R`## لو الترمنال لسه مفتوح

~~~text
Deleted tag 'v1.1.0' (was 1c45bad)
~~~

~~~bash
git update-ref refs/tags/v1.1.0 1c45bad
~~~

## لو الرقم راح

~~~bash
git fsck --no-progress | grep 'dangling tag'
git cat-file tag <الهاش>                       # اتأكد إنه هو: الاسم والرسالة جواه
git update-ref refs/tags/v1.1.0 <الهاش>
~~~

~~~text
dangling tag 1c45badc941b9c4ccf39a04cdeeb734c6e980888
~~~

## الشرح

- **[[git tag -d]]** مسح الاسم بس. كائن الـ tag المشروح لسه في [[.git]]، ومفيش حاجة بتشاور عليه: [[dangling]].
- **[[git update-ref]]:** اكتب الاسم ده على الهاش ده. لو كتبت [[git tag v1.1.0 1c45bad]] هتشتغل كمان، لأنها بتعمل ref خفيف على **كائن الـ tag**.
- **الـ reflog مبيساعدش:** الـ tags ملهاش reflog افتراضيًا.
- **الوقت محدود:** [[git gc]] بيمسح الـ dangling بعد أسبوعين.
- **لو كان خفيف:** مفيش كائن أصلًا. دوّر على الـ commit في [[git reflog]].` },
            { lvl: 'تطبيق', t: R`الدرس بيقول «ارجع بـ [[tag -d]] و [[reset --hard HEAD~1]]». اعمل [[undo-release.sh]] بيعملهم بأمان: يرفض لو آخر commit مش commit إصدار، أو فيه تعديلات، أو الـ tag موجود على أي remote، أو مقدرش يسأل الـ remote.`, done: R`بيرجّع إصدار محلي ويطبع الهاش بتاعه، وتشغيله تاني بيرفض، وبعد الـ push بيرفض ومبيلمسش حاجة.`, sol: R`## الكود

~~~bash undo-release.sh
#!/usr/bin/env bash
# undo-release.sh: take back the last local release (its tag and its commit), only if nobody has it
set -euo pipefail
die() { echo "STOP: $1" >&2; exit 1; }
tag=$(git describe --tags --exact-match HEAD 2>/dev/null) || die "HEAD is not a release"
[ "$(git log -1 --format=%s)" = "chore(release): $tag" ] || die "the last commit is not 'chore(release): $tag'"
[ -z "$(git status --porcelain)" ] || die "commit or stash your changes first"
for r in $(git remote); do
  sent=$(git ls-remote --tags "$r" "refs/tags/$tag") || die "cannot ask $r, so I do not know"
  [ -z "$sent" ] || die "$tag is on $r: make a new release instead"
done
echo "tag object $(git rev-parse "$tag"), commit $(git rev-parse --short HEAD)"
git tag -d "$tag" >/dev/null
git reset -q --keep HEAD~1
echo "undone: $tag. now at $(git log -1 --format='%h %s')"
~~~

## الناتج

~~~text
$ undo-release.sh
tag object a3d0bc32cf7bb5ff21b799d9f619d6c5fb6c0bf1, commit b62af94
undone: v1.1.0. now at 853423a feat: 2
$ undo-release.sh
STOP: HEAD is not a release
$ undo-release.sh                  # بعد git push
STOP: v1.1.0 is on origin: make a new release instead
~~~

## الشرح

- **[[describe --exact-match]]:** انت واقف على tag بالظبط؟ وبعدها بنتأكد إن رسالة الـ commit هي اللي السكربت بيكتبها. من غير الشرط ده، [[HEAD~1]] ممكن يشيل شغلك.
- **[[git reset --keep]] بدل [[--hard]]:** بيرجّع زيها، بس لو فيه تعديل هيضيع بيرفض. حزام أمان تاني.
- **[[git ls-remote]]:** بيسأل السيرفر دلوقتي. [[refs/remotes]] عندك آخر مرة عملت fetch، والـ tags أصلًا مش متسجّلة فيها.
- **[[|| die "cannot ask…"]]:** النت قاطع معناه «مش عارف»، ومش عارف يبقى لأ.
- **بيطبع الهاش قبل ما يمسح:** لو غلطت، الرجوع سطر واحد (التمرين اللي فات).` },
            { lvl: 'تطبيق', t: R`زميلك غيّر مكان [[v1.1.0]] بعد ما اترفع ([[git tag -f]] و [[git push -f]]). انت عندك القديم. إيه اللي يحصل مع [[git pull]]؟ و [[git fetch --tags]]؟ وبعدين مسحه من الـ remote خالص: [[git fetch --prune]] بيمسحه من عندك؟`, done: R`عرفت إن عندك نسختين مختلفتين بنفس الاسم ومفيش تحذير، وعرفت الأمر اللي بيقولك، والأمر اللي بينضّف وخطره.`, sol: R`## الناتج

~~~text
$ git rev-parse --short v1.1.0;  git pull;  git rev-parse --short v1.1.0
1c45bad
Fast-forward
1c45bad
$ git fetch --tags; echo rc=$?
 ! [rejected] v1.1.0     -> v1.1.0  (would clobber existing tag)
rc=1
~~~

- **[[git pull]]: ولا كلمة.** [[v1.1.0]] عندك وعنده حاجتين مختلفتين. كل واحد فيكم هيبني «نفس الإصدار» ويطلع بملفات مختلفة.
- **[[fetch --tags]]** هي اللي بترفض وتقول [[would clobber existing tag]]. لو متأكد إن الجديد صح: [[git fetch --tags --force]].

~~~text بعد ما اتمسح من الـ remote
$ git fetch --prune; git tag
v1.0.0
v1.1.0
$ git fetch --prune --prune-tags; git tag
v1.0.0
~~~

[[--prune]] للفروع بس. و [[--prune-tags]] بتمسح **أي tag مش على الـ remote، ومنهم بتوعك المحلية** اللي لسه مرفعتهاش. فمتخلّيهاش افتراضية.

**عشان كده القاعدة:** إصدار اتنشر مبيتحرّكش. اعمل [[v1.1.1]]. وعلى GitHub فيه tag ruleset بيمنع التغيير والمسح.` },
            { lvl: 'تحدي', t: R`اعمل الموقف ده: زميلتك رفعت commit على [[main]]، وانت عملت إصدار ورفعته بـ [[git push --follow-tags origin main]]. بص على الـ remote بعدها: الفرع اترفض، والـ tag؟ وبعدين لاقي الخيار اللي بيخلّي الاتنين يا يدخلوا مع بعض يا لأ.`, done: R`أثبتّ إن الـ tag وصل لوحده من غير الفرع، وبالخيار الجديد مفيش حاجة وصلت، وعرفت تصلّح الموقف الأول.`, sol: R`## الموقف

~~~text
$ git push --follow-tags origin main
 * [new tag]         v1.1.0 -> v1.1.0
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '…/origin.git'
$ git ls-remote --tags origin
refs/tags/v1.1.0
refs/tags/v1.1.0^{}
~~~

**الإصدار بقى منشور، والكود بتاعه مش على main.** كل ref بيتحكم عليه لوحده. ولو فيه GitHub Action بيشتغل على الـ tags، فهو بيبني ويننشر دلوقتي حالًا.

## الحل

~~~text
$ git push --atomic origin main v1.1.0
error: atomic push failed for ref refs/heads/main. status: 5
 ! [rejected]        main -> main (fetch first)
 ! [rejected]        v1.1.0 -> v1.1.0 (atomic push failed)
$ git ls-remote --tags origin
(فاضي)
~~~

[[--atomic]]: يا كله يا مفيش. ولازم تكتب الـ tag بالاسم، وده أحسن: انت شايف بترفع إيه.

## تصلّح الموقف الأول إزاي

لو في أول دقايق ومحدش سحبه: [[git push --delete origin v1.1.0]]، وبعدها [[git pull --rebase]]. بس الـ rebase بيعمل commits جديدة، والـ tag لسه على القديم: امسحه واعمل الإصدار من الأول. ولو عدّى وقت: سيبه، واعمل [[v1.1.1]].

عشان كده [[ready.sh]] بيعمل fetch ويفحص «انت ورا؟» **قبل** ما يعمل الإصدار، و [[--atomic]] بتقفل الكام ثانية اللي بينهم.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
git init -q --bare -b main o.git; git clone -q o.git me 2> /dev/null; (cd me; git switch -q -c main 2> /dev/null; git commit -q --allow-empty -m one; git push -q -u origin main)
git clone -q o.git mona; (cd mona; git commit -q --allow-empty -m mona; git push -q)
cd me; git commit -q --allow-empty -m two; git tag light; git tag -a v1.1.0 -m v
git push --follow-tags origin main > /dev/null 2>&1; echo "follow: $(git ls-remote --tags origin | grep -v '\^' | sed 's/.*tags.//' | tr '\n' ' ')"
git push -q --delete origin v1.1.0; git push --atomic origin main v1.1.0 > /dev/null 2>&1; echo "atomic: [$(git ls-remote --tags origin)]"
h=$(git rev-parse v1.1.0); git tag -d v1.1.0 > /dev/null; git fsck --no-progress 2> /dev/null | grep -c 'dangling tag'
git update-ref refs/tags/v1.1.0 "$h"; git cat-file -t v1.1.0
git push -q origin v1.1.0; (cd ../mona; git fetch -q --tags); git tag -f -a v1.1.0 -m again > /dev/null; git push -q -f origin v1.1.0
cd ../mona; git fetch --tags 2>&1 | grep -o 'would clobber existing tag'`, expect: [R`follow: v1.1.0`, R`atomic: []`, R`1`, R`tag`, R`would clobber existing tag`] },
          ],
        }
      ]
    }
]);
