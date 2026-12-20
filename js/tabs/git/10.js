// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "git للفريق والشغل الكبير",
      l: 3,
      time: R`حوالي ٧ ساعات (٨ دروس، كل واحد بمعمله)`,
      goal: [
        R`تكتب hooks بتفحص الـ commit والرسالة والـ push قبل ما يحصلوا، وتشاركها مع الفريق بـ [[core.hooksPath]]، وتعرف ليه الـ hook لوحده مش ضمان.`,
        R`تنزّل ريبو ضخم في ثواني بـ [[--depth]] و [[--filter=blob:none]] و [[sparse-checkout]]، وتعرف أنهي أوامر بتبوظ في الـ clone السطحي.`,
        R`تحمي main: تفهم branch protection و CODEOWNERS من GitHub، وتعمل نفس الحماية على ريبو bare بتاعك بـ [[pre-receive]].`,
        R`تخلّي كل فولدر ياخد الهوية الصح لوحده بـ [[includeIf]]، وتعرف الفخاخ اللي بتخليه يتجاهل الشرط من غير ما يقول.`,
        R`تكتب رسايل Conventional Commits، وتطلّع منها رقم الإصدار الجاي والـ changelog بسكربت.`,
        R`تختار طريقة الـ branches للفريق (trunk-based ولا git flow) وانت فاهم التكلفة.`,
        R`تفتح [[.git/]] وتقرا الـ objects والـ refs والـ index بإيدك، وتعمل commit من غير [[git commit]].`,
        R`تعرف GitHub Actions بيشوف الريبو إزاي: أنهي commit بيشتغل، وليه [[fetch-depth]] بيكسر [[git describe]].`,
      ],
      use: {
        work: R`أي فريق فيه أكتر من ٣ أشخاص بيستخدم حاجات من الوحدة دي كل يوم: hooks و CODEOWNERS وحماية main و Conventional Commits وطريقة branches متفق عليها. ولو انت اللي هتظبطها، لازم تعرف كل واحدة بتحمي من إيه وبتتكسر إزاي.`,
        cs: R`git في الآخر قاعدة بيانات بسيطة: objects متخزنة بالهاش بتاع محتواها (content-addressable)، و refs أسماء بتشاور على هاش. لما تفهم ده، الـ shallow clone والـ partial clone والـ rebase والـ reflog كلهم بيبقوا منطقيين.`,
        prog: R`كل درس فيه سكربت حقيقي اتجرّب: hook بيرفض [[.env]]، وأداة بتطلّع صاحب كل ملف من CODEOWNERS، وسكربت رقم الإصدار من الـ commits، وcommit معمول بالـ plumbing.`,
      },
      lab: R`mkdir -p ~/lab/gitteam && cd ~/lab/gitteam`,
      pre: [
        { to: "git/git remote / push / pull", why: R`كل الوحدة عن ريبو مشترك بين ناس، فلازم الـ push والـ fetch يبقوا عاديين عندك` },
        { to: "git/git tag / cherry-pick", why: R`الإصدارات والـ hotfix مبنيين عليهم` },
        { to: "git/A..B و A...B و merge-base", why: R`الفحوصات في الـ hooks والـ CI كلها بتقارن بين commitين` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[hooks/]] مشترك للفريق`, what: R`فولدر [[.githooks/]] في الريبو فيه [[pre-commit]] (يرفض [[.env]] وملفات أكبر من 5MB وأي [[console.log]] جديد في [[src/]])، و [[commit-msg]] (Conventional Commits)، و [[pre-push]] (يرفض push مباشر على main). وسكربت [[setup.sh]] بيعمل [[git config core.hooksPath .githooks]]. من درسين «git hooks» و «Conventional Commits».`, done: R`على ريبو جديد بعد [[sh setup.sh]]: commit فيه [[.env]] بيترفض، ورسالة [[updated stuff]] بتترفض، و [[git push origin main]] بيترفض والـ push لـ branch بيعدّي، والـ hooks بتشتغل نفس الشكل في Git Bash و Linux.`, sol: R`## شكل الفولدر

~~~text المشروع
shop-api/
├── .githooks/
│   ├── pre-commit      الأسرار والملفات الكبيرة و console.log
│   ├── commit-msg      شكل الرسالة
│   └── pre-push        ممنوع push على main
├── setup.sh            مرة واحدة بعد الـ clone
└── src/
~~~

الأسامي من غير امتداد ([[pre-commit]] مش [[pre-commit.sh]])، لأن git بيدوّر على الاسم ده بالحرف.

## الملفات

~~~bash .githooks/pre-commit
#!/bin/sh
# الأسرار والملفات الكبيرة و console.log الجديد. بيفحص اللي داخل الـ commit بس
max=$((5 * 1024 * 1024)) bad=0
say() { echo "pre-commit: $*" >&2; bad=1; }

list=$(mktemp); trap 'rm -f "$list"' EXIT
git -c core.quotePath=false diff --cached --name-only --diff-filter=ACMR > "$list"

while IFS= read -r f; do
  case $__{f##*/} in
    .env.example) ;;
    .env|.env.*) say "$f مش هيدخل الـ commit" ;;
  esac
  size=$(git cat-file -s ":$f")                             # حجم النسخة اللي في الـ index
  [ "$size" -le "$max" ] || say "$f حجمه $((size / 1048576))MB (الحد 5MB)"
done < "$list"

added=$(git diff --cached -U0 -- src | grep '^+[^+]' | grep -F 'console.log')
[ -z "$added" ] || { say "console.log جديد في src:"; printf '%s\n' "$added" >&2; }
exit $bad
~~~

~~~bash .githooks/commit-msg
#!/bin/sh
first=$(head -n 1 "$1")
case $first in 'Merge '*|'Revert "'*|'fixup! '*|'squash! '*) exit 0 ;; esac    # رسايل git الجاهزة
types='feat|fix|docs|refactor|perf|test|build|ci|chore|style|revert'
printf '%s\n' "$first" | grep -qE "^($types)(\([a-z0-9-]+\))?!?: .+" && exit 0
echo "commit-msg: الرسالة لازم تبقى زي: fix(cart): round totals" >&2
echo "  اللي كتبته: $first" >&2
exit 1
~~~

~~~bash .githooks/pre-push
#!/bin/sh
while read -r _ _ remote_ref _; do
  [ "$remote_ref" != refs/heads/main ] || { echo "pre-push: ممنوع push مباشر على main، ارفع branch وافتح PR" >&2; exit 1; }
done
~~~

~~~bash setup.sh
#!/bin/sh
# setup.sh: مرة واحدة بعد الـ clone
set -e
cd "$(git rev-parse --show-toplevel)"
old=$(git config --get core.hooksPath || true)
[ -z "$old" ] || [ "$old" = .githooks ] || { echo "core.hooksPath متظبط على $old: شيله الأول" >&2; exit 1; }
chmod +x .githooks/*
git config core.hooksPath .githooks
echo "hooks: $(ls .githooks | tr '\n' ' ')"
~~~

## الشرح

- **[[list]] في ملف مؤقت مش pipe:** [[git diff … | while read]] بيشغّل اللوب في shell تاني، فـ [[bad=1]] جواه كانت هتضيع والـ hook يعدّي كل حاجة.
- **[[case $__{f##*/}]]:** الاسم من غير المسار. كده [[src/.env.local]] بيتمسك زي [[.env]]، و [[.env.example]] بيعدّي لأنه مكتوب قبلهم.
- **[[git cat-file -s ":$f"]]:** حجم النسخة اللي في الـ index. [[wc -c "$f"]] كان هيقيس اللي على الديسك، وممكن تكون غيّرته بعد الـ [[add]].
- **[[git diff --cached -U0 -- src | grep '^+[^+]']]:** السطور **المتضافة** بس. [[console.log]] القديم مش ذنبك انت، و [[[^+]]] بيشيل سطر [[+++ b/src/app.js]].
- **[[commit-msg]] بيستثني [[Merge]] و [[Revert]] و [[fixup!]]:** رسايل git بيكتبها بنفسه، ورفضها كان هيكسر [[git merge]] و [[rebase --autosquash]].
- **[[setup.sh]] بيرفض لو [[core.hooksPath]] متظبط على حاجة تانية:** (husky مثلًا). الكتابة فوقه كانت هتوقّف hooks الفريق من غير ما حد يعرف.

## التشغيل والناتج

~~~text sh setup.sh
hooks: commit-msg pre-commit pre-push
~~~

| جرّبت | الناتج |
|---|---|
| commit فيه [[.env]] | [[pre-commit: .env مش هيدخل الـ commit]]، رقم الخروج ١ |
| commit فيه [[.env.example]] | عدّى |
| ملف ٧ ميجا و [[console.log(a)]] جديد | السطرين مع بعض: [[big.bin حجمه 7MB (الحد 5MB)]] و [[console.log جديد في src:]] |
| رسالة [[updated stuff]] | [[commit-msg: الرسالة لازم تبقى زي: fix(cart): round totals]] |
| رسالة [[feat(app): b]] | عدّت |
| [[git push origin main]] | [[pre-push: ممنوع push مباشر على main، ارفع branch وافتح PR]] |
| [[git push origin feature/b]] | عدّى، و [[git ls-remote --heads origin]] فيه الـ branch ده بس |

نفس النتايج بالحرف على Git Bash و Ubuntu.

## فخ بيظهر بعد الـ clone على Linux

~~~text git ls-files -s .githooks (اتعمله commit من ويندوز)
100644 …	.githooks/commit-msg
100644 …	.githooks/pre-commit
100644 …	.githooks/pre-push
~~~

[[100644]] = مش executable. ويندوز مبيفرّقش، بس على Linux و Mac git بيتجاهل الـ hook اللي مش executable. [[setup.sh]] بيعمل [[chmod +x]] فبيشتغل، بس الـ [[chmod]] ده نفسه هيخلّي التلات ملفات ظاهرين [[ M]] في [[git status]] عند كل واحد. الحل مرة واحدة من جهازك:

~~~bash
git update-index --chmod=+x .githooks/*
git commit -m "chore: make the hooks executable"
~~~

## متنساش

دي راحة مش حماية: [[--no-verify]] بيتخطاهم. نفس الفحوصات محتاجة تبقى في الـ CI (مشروع «دليل git للفريق بتاعك» فيه الـ workflow جاهز).` },
        { lvl: 'صغير', t: R`[[who-owns]]: صاحب كل ملف`, what: R`سكربت Python بياخد ملف CODEOWNERS ويطبع لكل ملف في [[git ls-files]] أصحابه (آخر سطر بيطابق بيكسب)، و [[--unowned]] يطبع الملفات اللي ملهاش حد بس، و [[--diff main]] يطبع أصحاب الملفات اللي اتغيّرت في الـ branch بس. من درس «branch protection و CODEOWNERS».`, done: R`على ملف المعمل بيطبع [[src/payments/README.md]] لـ [[@acme-co/docs]] مش لفريق الـ payments، و [[--unowned]] بيطبع [[package.json]]، و [[--diff main]] على branch غيّر ملف واحد بيطبع سطر واحد.`, sol: R`## الكود

~~~python who_owns.py
#!/usr/bin/env python3
"""who_owns.py [--unowned] [--diff BASE] [PATH...]: owners of each tracked file, from CODEOWNERS"""
import argparse, pathlib, re, subprocess, sys

sys.stdout.reconfigure(encoding="utf-8")
cli = argparse.ArgumentParser()
cli.add_argument("paths", nargs="*")
cli.add_argument("--unowned", action="store_true", help="only files without an owner, exit 1 if any")
cli.add_argument("--diff", metavar="BASE", help="only files changed since BASE")
cli = cli.parse_args()


def git(*cmd):
    done = subprocess.run(["git", *cmd], capture_output=True)
    if done.returncode:
        sys.exit(done.stderr.decode("utf-8", "replace").strip())
    return done.stdout.decode("utf-8")


def to_regex(pat):
    anchored = "/" in pat.rstrip("/")          # فيه / في الأول أو النص = من أول الريبو
    body = re.escape(pat.strip("/"))
    body = body.replace(r"\*\*/", "(?:.*/)?").replace(r"\*\*", ".*").replace(r"\*", "[^/]*").replace(r"\?", "[^/]")
    if pat.endswith("/"):
        tail = "/.+"                           # فولدر: كل اللي جواه
    elif pat.endswith("/*"):
        tail = ""                              # docs/* = الملفات المباشرة بس
    else:
        tail = "(?:/.+)?"                      # الاسم ممكن يبقى ملف أو فولدر
    return re.compile(("" if anchored else "(?:.*/)?") + body + tail)


top = pathlib.Path(git("rev-parse", "--show-toplevel").strip())
for place in (".github", ".", "docs"):         # نفس ترتيب GitHub: أول واحد موجود
    source = top / place / "CODEOWNERS"
    if source.exists():
        break
else:
    sys.exit("no CODEOWNERS file")

rules = []
for n, line in enumerate(source.read_text(encoding="utf-8").splitlines(), 1):
    words = line.split("#", 1)[0].split()
    if not words:
        continue
    if words[0].startswith("!") or "[" in words[0]:
        print(f"CODEOWNERS:{n}: '{words[0]}' is not supported on GitHub, skipped", file=sys.stderr)
        continue
    rules.append((n, to_regex(words[0]), words[1:]))

if cli.diff:
    names = git("-C", str(top), "diff", "--name-only", "--diff-filter=d", "-z", f"{cli.diff}...HEAD")
else:
    names = git("-C", str(top), "ls-files", "-z", "--", *cli.paths)

orphans = 0
for path in filter(None, names.split("\0")):
    line, who = 0, []
    for n, rule, people in rules:              # آخر سطر بيطابق بيكسب
        if rule.fullmatch(path):
            line, who = n, people
    if not who:
        orphans += 1
    if not cli.unowned or not who:
        print(f"{path:30} {' '.join(who) or '(no owner)':34} {f'line {line}' if line else 'no rule'}")
sys.exit(1 if cli.unowned and orphans else 0)
~~~

## الفكرة

من كل سطر في CODEOWNERS بنعمل regex، وكل ملف بنجرّبه على السطور **بالترتيب**، وآخر واحد طابق بيكسب.

| السطر | الـ regex بيطابق |
|---|---|
| [[*]] | أي ملف |
| [[*.md]] | أي [[.md]] في أي عمق: مفيش [[/]]، فبنسمح بأي مسار قبله |
| [[/src/payments/]] | كل اللي جوه الفولدر ده، من أول الريبو |
| [[docs/*]] | اللي في [[docs/]] على طول بس، و [[docs/deep/b.txt]] لأ |
| [[apps/]] | فولدر [[apps]] في أي مكان |
| [[**/logs]] | [[logs]] في أي عمق |

## أهم الأجزاء

- **[[anchored = "/" in pat.rstrip("/")]]:** قاعدة gitignore: [[/]] في الأول أو النص بتثبّت السطر على أول الريبو، و [[/]] في الآخر لوحدها لأ.
- **[[re.escape]] الأول:** عشان النقطة في [[.md]] تبقى نقطة مش «أي حرف»، وبعدين بنرجّع معنى [[*]] و [[**]] و [[?]].
- **[[*]] بتبقى [[[^/]*]]:** أي حاجة ما عدا [[/]]، فمبتعدّيش فولدر.
- **[[for place in (".github", ".", "docs")]]:** نفس ترتيب GitHub، وأول واحد موجود بس هو اللي بيتقري.
- **[[!]] و [[[ ]]]:** GitHub مش بيدعمهم وبيتخطى السطر، فإحنا بنتخطاه وبنقول على stderr.
- **[[-z]]:** الأسامي مفصولة ببايت صفر، فالمسافات والعربي سلام.
- **رقم السطر في الناتج:** بيجاوب «ليه الملف ده راح لهم؟» من غير ما تعيد القراية.

## الناتج

~~~text python who_owns.py
.github/CODEOWNERS             @acme-co/web                       line 2
.github/workflows.yml          @acme-co/web                       line 2
docs/setup.md                  @acme-co/docs                      line 5
package.json                   (no owner)                         line 6
prisma/migrations/001.sql      @acme-co/backend                   line 4
src/cart/cart.js               @acme-co/web                       line 2
src/payments/README.md         @acme-co/docs                      line 5
src/payments/charge.js         @acme-co/payments @mona            line 3
~~~

~~~text python who_owns.py --unowned (رقم الخروج 1)
package.json                   (no owner)                         line 6
~~~

~~~text python who_owns.py --diff main
src/cart/cart.js               @acme-co/web                       line 2
~~~

[[package.json]] عليه [[line 6]] مش [[no rule]]: فيه سطر طابقه عن قصد ومن غير أصحاب. [[no rule]] معناها إن مفيش ولا سطر وصل للملف، وده غالبًا نسيان.

وعلى ملف فيه سطور صعبة:

~~~text stderr
CODEOWNERS:7: '!x' is not supported on GitHub, skipped
CODEOWNERS:8: 'src/[ab].js' is not supported on GitHub, skipped
~~~

و [[x/my file.ts]] و [[x/عربي.ts]] اتطبعوا كل واحد في سطره وبصاحبه.

## حدوده

بيعرف المطابقة بس. مبيعرفش إن [[@acme-co/payments]] موجود فعلًا وعنده write على الريبو (شرط GitHub). دي تتشاف في صفحة الملف على GitHub، أو من [[gh api repos/OWNER/REPO/codeowners/errors]] (من وثائق GitHub).` },
        { lvl: 'متوسط', t: R`[[release.sh]] من Conventional Commits`, what: R`سكربت بيقرا الـ commits من آخر tag، ويطلّع رقم الإصدار الجاي (major و minor و patch)، ويكتب [[CHANGELOG.md]] مقسوم (Features و Fixes و Breaking)، ويعمل tag عليه رسالة. ويرفض لو فيه commit رسالته مش على الشكل، ويطبعها. و [[--dry-run]] يطبع بس. من درس «Conventional Commits».`, done: R`على معمل الدرس بيطبع [[v1.4.2 -> v2.0.0 (major)]] ويرفض بسبب [[update stuff]]، وبعد ما تشيل الـ commit ده بـ [[rebase]] بيكتب الـ changelog والـ tag، وتشغيله تاني مبيعملش tag مكرر.`, sol: R`## الملفين

[[changelog.sh]] هو حل تمرين الدرس، و [[release.sh]] بيناديه. حطهم جنب بعض.

~~~bash release.sh
#!/usr/bin/env bash
# release.sh [--dry-run]: رقم الإصدار الجاي و CHANGELOG.md والـ tag من الـ commits
set -euo pipefail
dry=0; [ "$__{1:-}" != --dry-run ] || dry=1
here=$(cd "$(dirname "$0")" && pwd)
cd "$(git rev-parse --show-toplevel)"

last=$(git describe --tags --abbrev=0 --match 'v[0-9]*' 2>/dev/null) || { echo "no tag yet: git tag -a v0.1.0 -m v0.1.0" >&2; exit 1; }
range=$last..HEAD

# ١) الزيادة: أكبر واحدة بتكسب
subjects=$(git log --no-merges --format=%s "$range")
has() { grep -qE "$1" <<< "$2"; }
if   has '^[a-z]+(\([^)]*\))?!: ' "$subjects" || has '^BREAKING[ -]CHANGE: ' "$(git log --format=%b "$range")"; then bump=major
elif has '^feat(\([^)]*\))?: ' "$subjects"; then bump=minor
elif has '^(fix|perf)(\([^)]*\))?: ' "$subjects"; then bump=patch
else echo "$last: no feat or fix since, nothing to release"; exit 0; fi

IFS=. read -r major minor patch <<< "$__{last#v}"
case $bump in
  major) next=v$((major + 1)).0.0 ;;
  minor) next=v$major.$((minor + 1)).0 ;;
  patch) next=v$major.$minor.$((patch + 1)) ;;
esac
echo "$last -> $next ($bump)"

# ٢) الرسايل الغلط: بترفض قبل أي تغيير
bad=$(git log --no-merges --format='  %h %s' "$range" | grep -vE '^  [0-9a-f]+ [a-z]+(\([a-z0-9-]+\))?!?: .' || true)
[ -z "$bad" ] || { printf 'refused, not Conventional Commits:\n%s\n' "$bad" >&2; exit 1; }

notes=$(VERSION=$next bash "$here/changelog.sh" "$last" HEAD)
if [ "$dry" = 1 ]; then printf '%s\n' "$notes"; exit 0; fi

# ٣) الكتابة
[ -z "$(git status --porcelain --untracked-files=no)" ] || { echo "refused: commit or stash your changes first" >&2; exit 1; }
old=$(tail -n +3 CHANGELOG.md 2>/dev/null || true)          # من غير العنوان والسطر الفاضي
{ printf '# Changelog\n\n%s\n' "$notes"; [ -z "$old" ] || printf '\n%s\n' "$old"; } > CHANGELOG.md.new
mv CHANGELOG.md.new CHANGELOG.md
git add CHANGELOG.md
git commit -qm "chore(release): $next"
git tag -a "$next" -m "$notes" --cleanup=verbatim
echo "tagged $next. Next: git push --follow-tags"
~~~

~~~bash changelog.sh
#!/usr/bin/env bash
# changelog.sh FROM TO: قسم CHANGELOG من الـ commits اللي بينهم
set -euo pipefail
from=$__{1:?usage: changelog.sh FROM TO} to=$__{2:?usage: changelog.sh FROM TO}
breaking='' features='' fixes='' performance=''
shape='^([a-z]+)(\(([a-z0-9-]+)\))?(!?): (.+)$'

while read -r hash subject; do
  [[ $subject =~ $shape ]] || continue                      # مش على الشكل: مش بيدخل
  type=$__{BASH_REMATCH[1]} scope=$__{BASH_REMATCH[3]} bang=$__{BASH_REMATCH[4]} text=$__{BASH_REMATCH[5]}
  line="- $__{scope:+**$scope:** }$text ($hash)"$'\n'
  note=$(git log -1 --format=%b "$hash" | sed -nE 's/^BREAKING[ -]CHANGE: //p' | head -n 1)

  if [ -n "$bang$note" ]; then breaking+=$line; [ -z "$note" ] || breaking+="  - $note"$'\n'; fi
  case $type in
    feat) features+=$line ;;
    fix)  fixes+=$line ;;
    perf) performance+=$line ;;
  esac
done < <(git log --no-merges --format='%h %s' "$from..$to")

section() { [ -z "$2" ] || printf '\n### %s\n\n%s' "$1" "$2"; }
echo "## $__{VERSION:-$to} ($(git log -1 --format=%cs "$to"))"
section '⚠ BREAKING CHANGES' "$breaking"
section 'Features' "$features"
section 'Bug Fixes' "$fixes"
section 'Performance' "$performance"
~~~

## الترتيب هو أهم حاجة

| الخطوة | ليه هنا |
|---|---|
| ١) احسب الرقم واطبعه | من غير أي كتابة |
| ٢) ارفض لو فيه رسالة غلط | قبل ما أي ملف يتلمس، فالرفض مبيسيبش حاجة نص معمولة |
| [[--dry-run]] بيقف هنا | اتفحص زي الحقيقي بالظبط، وطبع بدل ما يكتب |
| ٣) ارفض لو فيه تعديلات مش متعملها commit | عشان الـ commit بتاع الإصدار يبقى فيه [[CHANGELOG.md]] بس |
| اكتب، commit، tag | الـ tag آخر حاجة: لو أي حاجة قبله وقعت مفيش إصدار |

## الشرح

- **[[git describe --tags --abbrev=0 --match 'v[0-9]*']]:** اسم آخر tag وبس، ومن الـ tags اللي شكلها رقم إصدار.
- **[[has]]:** [[grep -q]] على نص في متغيّر. الترتيب major ثم minor ثم patch، وأول واحد يتحقق هو الأكبر.
- **[[IFS=. read -r major minor patch]]:** بيقسّم [[1.4.2]] على النقطة لتلات متغيّرات.
- **[[$((minor + 1))]]:** حساب مش نص. لو [[1.9.0]] الجاي [[1.10.0]] مش [[2.0.0]].
- **[[tail -n +3]]:** محتوى الـ changelog القديم من غير عنوانه والسطر الفاضي، والجديد بيتحط فوقه.
- **[[--cleanup=verbatim]]:** من غيرها git بيمسح أي سطر أوله [[#]] من رسالة الـ tag، يعني كل عناوين الـ markdown.
- **[[chore(release): v2.0.0]]:** نوعه مبيزوّدش رقم، فالتشغيلة الجاية مبتشوفوش كتغيير.

## الناتج

~~~text bash release.sh --dry-run (رقم الخروج 1)
v1.4.2 -> v2.0.0 (major)
refused, not Conventional Commits:
  864a64b update stuff
~~~

شيل الـ commit ده. [[git rebase -i v1.4.2]] واكتب [[drop]] قدامه، أو [[reword]] لو شغله مهم:

~~~text git log --oneline -2
1d2fb63 refactor(db): pool
bde8a7b fix(api)!: rename /order to /orders
~~~

~~~text bash release.sh
v1.4.2 -> v2.0.0 (major)
tagged v2.0.0. Next: git push --follow-tags
~~~

~~~markdown CHANGELOG.md
# Changelog

## v2.0.0 (2026-11-03)

### ⚠ BREAKING CHANGES

- **db:** pool (1d2fb63)
  - DB_URL replaces DB_HOST and DB_PORT
- **api:** rename /order to /orders (bde8a7b)

### Features

- **cart:** coupon codes (06771a2)

### Bug Fixes

- **api:** rename /order to /orders (bde8a7b)
- **cart:** round totals to 2 decimals (e9f5087)
~~~

| بعدها | الناتج |
|---|---|
| شغّله تاني على طول | [[v2.0.0: no feat or fix since, nothing to release]]، ومفيش tag جديد |
| ملف متعدّل ومش متعمله commit | [[refused: commit or stash your changes first]]، رقم الخروج ١ |
| [[fix(cart): empty cart]] وشغّله | [[v2.0.0 -> v2.0.1 (patch)]]، والقسم الجديد فوق القديم في الملف |

## ليه مبيعملش push

الـ tag لما يترفع ممكن يشغّل deploy (درس «git و GitHub Actions»)، وسحبه بعد كده صعب. فالسكربت بيوقف عند آخر حاجة تقدر تتراجع عنها: [[git tag -d v2.0.0 && git reset --hard HEAD~1]].` },
        { lvl: 'متوسط', t: R`[[clone-smart]]: أسرع clone للشغل اللي محتاجه`, what: R`سكربت بياخد URL ومسارات ([[apps/api docs]])، ويعمل [[clone --filter=blob:none --sparse]] و [[sparse-checkout set]]، ويطبع الحجم والوقت قبل وبعد مقارنة بـ clone كامل. و [[--ci]] يعمل [[--depth 1]] بدل كده. من درس «shallow clone و sparse-checkout».`, done: R`على ريبو المعمل (٣٠ commit وملف 200KB بيتغيّر كل مرة) بيطبع جدول فيه الكامل حوالي 6MB والـ sparse أقل من 200KB، ووقت كل واحد، و [[git status]] بيقول [[sparse checkout with]] ونسبة الملفات.`, sol: R`## الكود

~~~bash clone-smart.sh
#!/usr/bin/env bash
# clone-smart.sh [--ci] [--compare] URL DIR [PATH...]: انسخ أقل حاجة تكفي شغلك
set -euo pipefail
ci=0 compare=0
while [[ $__{1:-} == --* ]]; do
  case $1 in --ci) ci=1 ;; --compare) compare=1 ;; *) echo "unknown option: $1" >&2; exit 2 ;; esac; shift
done
url=$__{1:?usage: clone-smart.sh [--ci] [--compare] URL DIR [PATH...]} dir=$__{2:?DIR}; shift 2
[ ! -e "$dir" ] || { echo "refused: $dir exists" >&2; exit 1; }

size() { local k; k=$(du -sk "$1/.git" | cut -f1); echo "$__{k}K"; }
ms()   { if [[ $(date +%N) == *N* ]]; then echo $(( $(date +%s) * 1000 )); else echo $(( $(date +%s%N) / 1000000 )); fi; }
row()  { printf '%-9s %8s %8s  %s\n' "$@"; }
report() { row "$1" "$(size "$2")" "$(( $(ms) - start ))ms" "$(git -C "$2" rev-list --count HEAD)"; }

row CLONE .git TIME COMMITS
if [ "$compare" = 1 ]; then
  tmp=$(mktemp -d); trap 'rm -rf -- "$tmp"' EXIT
  start=$(ms); git clone -q "$url" "$tmp/full"; report full "$tmp/full"
fi

start=$(ms)
if [ "$ci" = 1 ]; then
  git clone -q --depth 1 "$url" "$dir"; report ci "$dir"
else
  out=$(git clone -q --filter=blob:none --sparse "$url" "$dir" 2>&1) || { echo "$out" >&2; exit 1; }
  case $out in *'not recognized'*) echo "note: the server ignored --filter, so all the old content came down" >&2 ;; esac
  [ $# = 0 ] || git -C "$dir" sparse-checkout set "$@"
  report smart "$dir"
fi
git -C "$dir" status | grep 'sparse checkout' || true
~~~

## الشرح

- **[[--ci]] بيعمل [[--depth 1]]:** الـ runner بيتمسح بعد الـ job، فالتاريخ ملوش لازمة. من غيره [[--filter=blob:none --sparse]]: تاريخ كامل، ومحتوى اللي انت محتاجه بس.
- **[[sparse-checkout set "$@"]]:** المسارات اللي فاضلة بعد الـ URL والفولدر.
- **[[--compare]] في [[mktemp -d]]:** الـ clone الكامل بيتعمل في فولدر مؤقت بيتمسح لوحده بـ [[trap … EXIT]]، حتى لو السكربت وقع.
- **[[refused: … exists]]:** مبيكتبش فوق فولدر موجود أبدًا.
- **[[ms]]:** [[date +%N]] (النانو ثانية) مش موجودة في كل نسخ [[date]] على Mac، فلو مش مدعومة بيحسب بالثواني.
- **[[not recognized]]:** السيرفر اللي مش مفعّل [[uploadpack.allowFilter]] بيتجاهل [[--filter]] وبيبعت كل حاجة، و git بيحذّر بس. السكربت بيقولهالك بوضوح بدل ما تستغرب من الحجم.

## الناتج

~~~text bash clone-smart.sh --compare "$URL" small apps/api docs
CLONE         .git     TIME  COMMITS
full         5964K   1885ms  30
smart         109K    645ms  30
You are in a sparse checkout with 67% of tracked files present.
~~~

~~~text bash clone-smart.sh --ci "$URL" small-ci
CLONE         .git     TIME  COMMITS
ci            274K    444ms  1
~~~

على Ubuntu: 6068K في 390ms، و 228K في 119ms. الوقت هنا من القرص. على سيرفر بعيد الفرق بيكبر، لأن اللي بيتوفّر هو اللي كان هينزل من الشبكة.

## التأكيد إن النسخة الصغيرة شغّالة

~~~text git -C small log --oneline | wc -l ثم الملفات اللي على الديسك
30
small/apps/api/server.js
small/docs/guide.md
~~~

الـ ٣٠ commit كلهم موجودين، والملف الكبير اللي برة المسارات لأ.

## لو السيرفر مش بيدعم الفلتر

~~~text
note: the server ignored --filter, so all the old content came down
smart        5967K   2035ms  30
~~~

الـ sparse اشتغل (الفولدر صغير)، بس الـ [[.git]] كامل. GitHub و GitLab بيدعموه. على سيرفرك: [[git -C repo.git config uploadpack.allowFilter true]].` },
        { lvl: 'كبير', t: R`سيرفر git صغير بحماية main`, what: R`ريبو bare على سيرفر (أو كونتينر) فيه: [[receive.denyNonFastForwards]] و [[receive.denyDeletes]]، و [[pre-receive]] بيرفض push مباشر على main إلا من يوزر [[release-bot]] (عن طريق متغيّر السيرفر بيحطه من [[authorized_keys]] لكل مفتاح)، وبيرفض commits رسايلها مش Conventional، وبيرفض ملفات أكبر من حد. و [[post-receive]] بيكتب سطر لوج (مين، أنهي ref، من هاش لهاش). من دروس «git hooks» و «branch protection و CODEOWNERS».`, done: R`على المعمل: أي push على main من يوزر عادي (حتى بـ [[--force]]) بيطلّع [[(pre-receive hook declined)]] برسالتك، و push عادي من [[release-bot]] بيعدّي، و [[push --force]] منه هو كمان بيطلّع [[(non-fast-forward)]]، وملف كبير بيترفض باسمه، واللوج فيه سطر لكل push نجح بس.`, ext: R`زوّد CODEOWNERS حقيقي: [[pre-receive]] بيقرا [[.github/CODEOWNERS]] من الـ commit الجديد، ويرفض تعديل ملفات فريق الـ payments من غير trailer [[Approved-by:]] من حد في الفريق ده.`, sol: R`## الملفات

~~~text
hub-init.sh         بيعمل الريبو ويظبطه
git-key.sh          بيطلّع سطر authorized_keys لكل واحد
hub/pre-receive     القواعد: قبل القبول
hub/post-receive    اللوج: بعد القبول
~~~

~~~bash hub-init.sh
#!/bin/sh
# hub-init.sh DIR: ريبو bare بقواعد على main
set -eu
dir=$__{1:?usage: hub-init.sh DIR} here=$(cd "$(dirname "$0")" && pwd)
git init -q --bare -b main "$dir"
git -C "$dir" config receive.denyNonFastForwards true
git -C "$dir" config receive.denyDeletes true
git -C "$dir" config hub.maxFile 1m
cp "$here/hub/pre-receive" "$here/hub/post-receive" "$dir/hooks/"
chmod +x "$dir/hooks/pre-receive" "$dir/hooks/post-receive"
echo "ready: $dir"
~~~

~~~bash hub/pre-receive
#!/bin/sh
# pre-receive: بيتشغّل مرة واحدة قبل ما أي ref يتغيّر. أي رفض = الـ push كله مرفوض
user=$__{PUSHER:-unknown} bad=0
max=$(git config --type=int --get hub.maxFile || echo 5242880)
types='feat|fix|docs|refactor|perf|test|build|ci|chore|style|revert'
no() { echo "refused: $*" >&2; bad=1; }

while read -r old new ref; do
  case $new in *[!0]*) ;; *) continue ;; esac               # مسح: receive.denyDeletes بيتصرف فيه
  [ "$ref" != refs/heads/main ] || [ "$user" = release-bot ] ||
    no "$user مينفعش يعمل push على main: ارفع branch وافتح PR"

  for c in $(git rev-list --no-merges "$new" --not --all); do         # الـ commits الجديدة على السيرفر بس
    subject=$(git log -1 --format=%s "$c")
    printf '%s\n' "$subject" | grep -qE "^($types)(\([a-z0-9-]+\))?!?: .+" ||
      no "$(git rev-parse --short "$c") رسالته مش على الشكل: $subject"
  done

  big=$(git rev-list --objects "$new" --not --all |
    git cat-file --batch-check='%(objecttype) %(objectsize) %(rest)' |
    awk -v max="$max" '$1 == "blob" && $2 > max { size = $2; sub(/^[^ ]+ [^ ]+ /, ""); printf "%s (%d KB) ", $0, size / 1024 }')
  [ -z "$big" ] || no "ملفات أكبر من $((max / 1024)) KB: $big"
done
exit $bad
~~~

~~~bash hub/post-receive
#!/bin/sh
# post-receive: بيتشغّل بعد القبول، وبياخد الـ refs اللي اتغيّرت فعلًا بس
while read -r old new ref; do
  printf '%s %s %s %.7s..%.7s\n' "$(date '+%F %T')" "$__{PUSHER:-unknown}" "$ref" "$old" "$new" >> push.log
done
~~~

~~~bash git-key.sh
#!/bin/sh
# git-key.sh NAME < key.pub: سطر authorized_keys بيثبّت الاسم على المفتاح
name=$__{1:?usage: git-key.sh NAME < key.pub}
read -r key
printf 'restrict,command="PUSHER=%s git-shell -c \\"$SSH_ORIGINAL_COMMAND\\"" %s\n' "$name" "$key"
~~~

## السيرفر يعرف مين بيعمل push إزاي؟

الكل بيدخل بيوزر واحد اسمه [[git]]، فاسم اليوزر مش كفاية. اللي بيفرّق هو **المفتاح**. كل مفتاح في [[authorized_keys]] ليه سطر بيفرض أمر معين:

~~~text ~git/.ssh/authorized_keys
restrict,command="PUSHER=ali git-shell -c \"$SSH_ORIGINAL_COMMAND\"" ssh-ed25519 AAAA... ali@laptop
restrict,command="PUSHER=release-bot git-shell -c \"$SSH_ORIGINAL_COMMAND\"" ssh-ed25519 AAAA... bot
~~~

- **[[command="…"]]:** مهما طلب العميل، السيرفر بيشغّل ده. وهو اللي بيحط [[PUSHER]]، مش العميل.
- **[[$SSH_ORIGINAL_COMMAND]]:** اللي العميل طلبه فعلًا ([[git-receive-pack 'shop.git']]).
- **[[git-shell]]:** بيشغّل أوامر git بس. لو سُرق المفتاح مش هيدّي حد shell.
- **[[restrict]]:** قافل الـ port forwarding والـ agent والـ terminal.

ليه مش [[git push -o user=release-bot]]؟ لأن [[GIT_PUSH_OPTIONS]] **العميل** هو اللي بيكتبها، فأي حد يقول إنه الـ bot. مناسبة لملاحظات زي [[-o skip-ci]]، مش لإثبات هوية.

## شرح [[pre-receive]]

- **[[git rev-list --no-merges "$new" --not --all]]:** الـ commits اللي لسه مش على السيرفر. شغّالة مع branch جديد وقديم من غير فرق.
- **[[git rev-list --objects … | git cat-file --batch-check]]:** كل الملفات اللي في الـ commits الجديدة وأحجامها. بيمسك ملف كبير اتضاف في commit واتمسح في اللي بعده، لأنه لسه هيدخل التاريخ.
- **[[%(rest)]] و [[sub()]] في awk:** اسم الملف كامل حتى لو فيه مسافات.
- **[[hub.maxFile]]:** الحد في إعدادات الريبو، فكل ريبو ليه حد من غير ما تعدّل السكربت.
- **[[post-receive]]** بياخد الـ refs اللي اتغيّرت **فعلًا** بس، عشان كده اللوج مفيهوش محاولات مرفوضة.

## الناتج

~~~text ali: git push origin main
remote: refused: ali مينفعش يعمل push على main: ارفع branch وافتح PR
 ! [remote rejected] main -> main (pre-receive hook declined)
~~~

~~~text ali: push لـ feature/x فيه رسالة غلط وملف 2MB
remote: refused: 3714e7c رسالته مش على الشكل: updated stuff
remote: refused: ملفات أكبر من 1024 KB: my video.mp4 (1953 KB)
 ! [remote rejected] feature/x -> feature/x (pre-receive hook declined)
~~~

~~~text release-bot: git push --force origin main
remote: error: denying non-fast-forward refs/heads/main (you should pull first)
 ! [remote rejected] main -> main (non-fast-forward)
~~~

| جرّبت | النتيجة |
|---|---|
| [[release-bot]] بيعمل push عادي على main | عدّى |
| [[ali]] بيعمل [[push --force]] على main | [[(pre-receive hook declined)]]: الـ hook بيتشغّل **قبل** فحص الـ fast-forward |
| مسح [[feature/x]] | [[(deletion prohibited)]] حتى من الـ bot |
| [[ali]] عنده [[PUSHER=release-bot]] على جهازه | اترفض برضه: [[refused: ali …]] |
| [[ssh git@server ls]] | [[fatal: unrecognized command 'ls']] |

~~~text push.log
2026-12-20 10:15:00 release-bot refs/heads/main 0000000..7db67cd
2026-12-20 10:15:00 ali refs/heads/feature/x 0000000..50cc767
2026-12-20 10:15:00 release-bot refs/heads/main 7db67cd..7e2e0bc
~~~

٣ push نجحوا = ٣ سطور.

## اتجرّب فين

القواعد اتجرّبت على Git Bash و Ubuntu بريبو على الديسك (و [[PUSHER]] بإيدنا). وسطور [[authorized_keys]] ومحاولة انتحال الاسم اتجرّبوا بـ sshd حقيقي في كونتينر Ubuntu.

## خد بالك

[[git revert]] بيكتب [[Revert "…"]] والـ hook هيرفضها. عدّل الرسالة لـ [[revert: …]]. وادمج على main بيوزر [[release-bot]] من سكربت بيتأكد إن الاختبارات عدّت، وإلا الـ bot بقى باب خلفي.` },
        { lvl: 'كبير', t: R`[[git-inspect]]: اقرا ريبو من جوه`, what: R`أداة Python من غير مكتبات بتقرا [[.git/]] مباشرة: [[HEAD]] والـ refs (من الملفات و [[packed-refs]])، وتفك أي loose object بـ [[zlib]] وتطبع نوعه وحجمه ومحتواه، وتمشي على تاريخ main من الـ [[parent]]. وتقارن ناتجها بـ [[git cat-file -p]] و [[git log --format=%H]]. من درس «جوه .git/».`, done: R`على معمل الدرس بالتواريخ الثابتة بتطبع نفس الهاشات ([[7b4a021]] و [[b7673e5]]) ونفس محتوى [[git cat-file -p HEAD]] حرف بحرف، وبعد [[git gc]] بتقول «object موجود في pack» بدل ما تقع.`, ext: R`زوّد قراية ملفات الـ pack ([[.idx]] و [[.pack]]) وفك الـ deltas، أو اعمل [[git-inspect fsck]] يتأكد إن كل object هاشه بيطابق محتواه.`, sol: R`## الكود

~~~python git-inspect.py
"""git-inspect: اقرا ريبو من .git مباشرة، من غير أمر git.

git-inspect.py head            HEAD فين
git-inspect.py refs            كل الـ refs (ملفات و packed-refs)
git-inspect.py show NAME       نوع وحجم ومحتوى object (هاش، أو branch، أو HEAD)
git-inspect.py cat NAME        المحتوى بس، زي git cat-file -p
git-inspect.py log [NAME]      الهاشات من NAME لأول commit
"""
import re
import struct
import sys
import zlib
from pathlib import Path


class Packed(Exception):
    """الـ object موجود، بس جوه packfile."""


def find_git_dir() -> Path:
    here = Path.cwd()
    for folder in (here, *here.parents):
        git = folder / ".git"
        if git.is_dir():
            return git
        if git.is_file():                                  # worktree أو submodule: سطر «gitdir: المسار»
            return (folder / git.read_text().split(":", 1)[1].strip()).resolve()
    sys.exit("not inside a git repository")


GIT = find_git_dir()
COMMON = GIT                                               # الـ refs والـ objects في الريبو الأصلي لو ده worktree
if (GIT / "commondir").is_file():
    COMMON = (GIT / (GIT / "commondir").read_text().strip()).resolve()


def all_refs() -> dict:
    refs = {}
    packed = COMMON / "packed-refs"
    if packed.is_file():
        for line in packed.read_text().splitlines():
            if line and line[0] not in "#^":               # # عنوان، و ^ الـ commit اللي تحت tag annotated
                sha, name = line.split(" ", 1)
                refs[name] = sha
    for path in (COMMON / "refs").rglob("*"):              # الملف أحدث من packed-refs، فبيغلبه
        if path.is_file():
            value = path.read_text().strip()
            refs[path.relative_to(COMMON).as_posix()] = value
    return refs


def resolve(name: str) -> str:
    if name == "HEAD":
        value = (GIT / "HEAD").read_text().strip()
        return resolve(value[5:]) if value.startswith("ref: ") else value
    refs = all_refs()
    for full in (name, f"refs/heads/{name}", f"refs/tags/{name}", f"refs/remotes/{name}"):
        if full in refs:
            value = refs[full]
            return resolve(value[5:]) if value.startswith("ref: ") else value
    if re.fullmatch(r"[0-9a-f]{4,40}", name):
        found = set()
        if len(name) == 40:
            return name
        for path in (COMMON / "objects" / name[:2]).glob(name[2:] + "*"):
            found.add(name[:2] + path.name)
        for idx in (COMMON / "objects" / "pack").glob("*.idx"):
            found.update(sha for sha in idx_hashes(idx) if sha.startswith(name))
        if len(found) == 1:
            return found.pop()
        if found:
            sys.exit(f"ambiguous: {name} matches {len(found)} objects")
    if name.startswith("refs/heads/"):
        sys.exit(f"no commit yet on {name}")
    sys.exit(f"unknown name: {name}")


def idx_hashes(path: Path) -> list:
    """هاشات ملف idx نسخة 2: توقيع 8 بايت، وجدول 256 رقم، وبعده الهاشات مرتبة (20 بايت للواحد)."""
    data = path.read_bytes()
    if data[:8] != b"\xfftOc\x00\x00\x00\x02":
        return []
    count = struct.unpack(">I", data[8 + 255 * 4:8 + 256 * 4])[0]
    start = 8 + 256 * 4
    return [data[start + i * 20:start + (i + 1) * 20].hex() for i in range(count)]


def read_object(sha: str) -> tuple:
    path = COMMON / "objects" / sha[:2] / sha[2:]
    if not path.is_file():
        for idx in (COMMON / "objects" / "pack").glob("*.idx"):
            if sha in idx_hashes(idx):
                raise Packed(f"{sha}: object موجود في pack: {idx.with_suffix('.pack').name}")
        sys.exit(f"missing object: {sha}")
    header, _, body = zlib.decompress(path.read_bytes()).partition(b"\0")
    kind, size = header.decode().split(" ")
    if int(size) != len(body):
        sys.exit(f"corrupt object: {sha} says {size} bytes, has {len(body)}")
    return kind, body


def pretty(kind: str, body: bytes) -> bytes:
    """نفس شكل git cat-file -p: الـ tree بس هو اللي binary ومحتاج ترجمة."""
    if kind != "tree":
        return body
    out, at = [], 0
    while at < len(body):
        space = body.index(b" ", at)
        zero = body.index(b"\0", space)
        mode, name, sha = body[at:space], body[space + 1:zero], body[zero + 1:zero + 21].hex()
        what = {b"40000": b"tree", b"160000": b"commit"}.get(mode, b"blob")
        out.append(b"%s %s %s\t%s\n" % (mode.rjust(6, b"0"), what, sha.encode(), name))
        at = zero + 21
    return b"".join(out)


def history(sha: str):
    """بيمشي على أول parent بس (زي git log --first-parent)."""
    while sha:
        yield sha
        kind, body = read_object(sha)
        if kind != "commit":
            sys.exit(f"{sha} is a {kind}, not a commit")
        head = body.split(b"\n\n", 1)[0].decode(errors="replace")
        parents = [line[7:] for line in head.splitlines() if line.startswith("parent ")]
        sha = parents[0] if parents else None


def main() -> None:
    sys.stdout.reconfigure(encoding="utf-8", newline="\n")
    args = sys.argv[1:]
    if not args or args[0] not in {"head", "refs", "show", "cat", "log"}:
        sys.exit(__doc__)
    command, name = args[0], args[1] if len(args) > 1 else "HEAD"
    try:
        if command == "head":
            value = (GIT / "HEAD").read_text().strip()
            print(value if value.startswith("ref: ") else f"detached: {value}")
            print(resolve("HEAD"))
        elif command == "refs":
            for ref, sha in sorted(all_refs().items()):
                print(sha, ref)
        elif command == "log":
            for sha in history(resolve(name)):
                print(sha)
        else:
            kind, body = read_object(resolve(name))
            if command == "show":
                print(f"{kind}, {len(body)} bytes")
                sys.stdout.flush()
            sys.stdout.buffer.write(pretty(kind, body))
    except Packed as where:
        print(where)


main()
~~~

## ماشي إزاي

**١) [[find_git_dir]]:** بيطلع فولدر فولدر لحد ما يلاقي [[.git]]. ولو [[.git]] **ملف** مش فولدر (worktree أو submodule) بيقرا منه المكان الحقيقي. و [[commondir]] بيقول الـ objects المشتركة فين.

**٢) [[all_refs]]:** بيقرا [[packed-refs]] الأول، وبعده ملفات [[refs/]]. الترتيب مقصود: لو نفس الـ ref في الاتنين، الملف هو الأحدث. وسطر [[^…]] في [[packed-refs]] هو الـ commit اللي تحت tag annotated، مش ref.

**٣) [[resolve]]:** من اسم لهاش. [[HEAD]] بيشاور على ref، والـ ref على هاش. ولو الاسم هاش مختصر بيدوّر في الـ objects وفي فهارس الـ packs.

**٤) [[read_object]]:** بيفك الملف بـ [[zlib]]، ويقسمه عند أول بايت صفر: الراس ([[commit 200]]) والمحتوى، ويتأكد إن الطول المكتوب هو الطول الحقيقي.

**٥) [[pretty]]:** الـ blob والـ commit والـ tag نصهم زي ما هو. الـ tree بس اللي binary: [[mode مسافة اسم صفر]] وبعدهم ٢٠ بايت هاش، من غير فواصل بين العناصر.

**٦) [[idx_hashes]]:** ملف [[.idx]]: توقيع ٨ بايت، وجدول ٢٥٦ رقم (آخرهم = عدد الـ objects)، وبعده الهاشات مرتبة. [[struct.unpack(">I")]] = رقم ٤ بايت، الكبير الأول.

## الناتج

~~~text python git-inspect.py show HEAD
commit, 200 bytes
tree 8ddef1cb5ecc3a2e9c1d910413c9fe0f81b1aae9
parent 7b4a021b26c76d9f5fe4a8960cb954cf470dd689
author ali <ali@example.com> 1793520300 +0200
committer ali <ali@example.com> 1793520300 +0200

docs copy
~~~

~~~text python git-inspect.py show 8ddef1c
tree, 102 bytes
100644 blob ce013625030ba8dba906f756967f9e9ca394464a	README.md
100644 blob ce013625030ba8dba906f756967f9e9ca394464a	docs.md
040000 tree 6bf39f886ffb9362a2d2c1fae780940353ea5bb5	src
~~~

## المقارنة بـ git نفسه، بايت بايت

~~~bash
for x in HEAD 7b4a 8ddef1 6bf39f ce0136 e14c; do
  python git-inspect.py cat $x | cmp - <(git cat-file -p $x) && echo "same $x"
done
diff <(python git-inspect.py log) <(git log --format=%H) && echo "same log"
~~~

الستة طبعوا [[same]] (٢ commits و ٢ trees و ٢ blobs)، والـ log كمان: [[b7673e5…]] و [[7b4a021…]].

لاحظ إن git كاتب [[040000]] في الناتج، والمتخزن جوه الـ tree [[40000]] من غير الصفر. [[rjust(6, b"0")]] هي اللي بتخلّي المقارنة تنجح.

## بعد [[git gc]]

~~~text python git-inspect.py show HEAD
b7673e599b38ca3cbcadbdd5a76cab6dc097d558: object موجود في pack: pack-bdd87b79….pack
~~~

و [[python git-inspect.py refs]] لسه بيطبع نفس [[git show-ref]]، من [[packed-refs]]. وهاش مش موجود خالص بيطلّع [[missing object: 1111…]] ورقم الخروج ١: فيه فرق بين «موجود ومش عارف أفكه» و «ضايع».

## حدوده

[[log]] ماشي على أول parent بس، فعلى تاريخ فيه merges هيطابق [[git log --first-parent]] مش [[git log]]. ومبيقراش ريبوهات SHA-256 ولا [[reftable]]. فك الـ deltas في الـ packs هو الجزء اللي في «زوّد عليه».` },
        { lvl: 'فكرة', t: R`دليل git للفريق بتاعك`, what: R`صفحة واحدة (أو [[CONTRIBUTING.md]]) بتقول: طريقة الـ branches (trunk ولا flow وليه)، وشكل الرسالة، والـ hooks وإزاي تتسطّب، ومين يراجع إيه، وإزاي تعمل release، وإيه اللي ممنوع على main. وكل قاعدة جنبها الأداة اللي بتفرضها (hook، أو CI، أو حماية).`, done: R`زميل جديد قدر يعمل أول PR من غير ما يسأل حد، وكل قاعدة في الدليل ليها أداة بتمسكها لو اتنست، ومفيش قاعدة «بنفتكرها وخلاص».`, ext: R`اعمل منه template ريبو على GitHub فيه الـ hooks والـ workflow والـ CODEOWNERS جاهزين، وأي مشروع جديد يبدأ منه.`, sol: R`## الدليل

~~~markdown CONTRIBUTING.md
# إزاي بنشتغل على shop-api

## أول يوم
    git clone git@github.com:acme-co/shop-api.git && cd shop-api
    sh setup.sh            # بيشغّل الـ hooks
    npm ci && npm test     # لازم يعدّوا قبل ما تبدأ

## الـ branches: GitHub flow
- $__btmain$__bt دايمًا قابل للنشر. مفيش develop.
- branch من آخر main، عمره يومين بالكتير: $__btali/SHOP-142-coupons$__bt.
- ليه مش git flow: بننشر كل يوم، ومفيش غير إصدار واحد شغّال.

## الرسالة
$__btنوع(مكان): وصف$__bt زي $__btfix(cart): round totals to 2 decimals$__bt.
حاجة هتكسر العميل: $__bt!$__bt قبل النقطتين، وسطر $__btBREAKING CHANGE:$__bt في الآخر.

## الـ PR
- أقل من ٤٠٠ سطر، وفيه إيه اتغيّر وإزاي اتجرّب.
- المراجع بيتحدد لوحده من $__bt.github/CODEOWNERS$__bt.
- الدمج بـ Squash and merge، وعنوان الـ PR هو رسالة الـ commit.

## الإصدار
من main وهو نضيف: $__btbash release.sh --dry-run$__bt، وبعدين من غيرها، وبعدين $__btgit push --follow-tags$__bt.

## اتسرّب سر؟
غيّره من مصدره **الأول**، وبعدين قول للفريق. مسحه من git مش كفاية.
~~~

## كل قاعدة والأداة اللي بتمسكها

| القاعدة | على جهازك (بيتخطى) | على السيرفر (مبيتخطاش) |
|---|---|---|
| ممنوع push على main | [[.githooks/pre-push]] | Require a pull request |
| شكل الرسالة | [[.githooks/commit-msg]] | [[check-subjects.sh]] في الـ CI |
| مفيش [[.env]] ولا ملف أكبر من 5MB | [[.githooks/pre-commit]] | [[check-files.sh]] في الـ CI |
| صاحب الملف يراجع | مفيش | CODEOWNERS و Require review from Code Owners |
| كل ملف جديد ليه صاحب | مفيش | [[who_owns.py --unowned --diff]] في الـ CI |
| التاريخ مبيتغيّرش | مفيش | Block force pushes |
| main مش بايظ | مفيش | Require status checks |

**الاختبار:** قاعدة مالهاش خانة في العمود الأخير هتتنسى. يا تلاقي لها أداة، يا تشيلها من الدليل. وعشان كده «أقل من ٤٠٠ سطر» مكتوبة كنصيحة بس مش في الجدول.

## الـ workflow

~~~yaml .github/workflows/team-rules.yml
name: Team rules
on:
  pull_request:
permissions:
  contents: read
jobs:
  rules:
    runs-on: ubuntu-latest
    env:
      BASE: $__{{ github.base_ref }}
      HEAD_SHA: $__{{ github.event.pull_request.head.sha }}
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      - name: Commit messages
        run: bash scripts/check-subjects.sh "origin/$BASE" "$HEAD_SHA"
      - name: Every changed file has an owner
        run: python3 scripts/who_owns.py --unowned --diff "origin/$BASE"
      - name: No secrets and no big files
        run: bash scripts/check-files.sh "origin/$BASE" "$HEAD_SHA"
~~~

~~~bash scripts/check-subjects.sh
#!/usr/bin/env bash
# check-subjects.sh BASE HEAD: كل رسالة جديدة لازم تبقى Conventional Commits
set -euo pipefail
types='feat|fix|docs|refactor|perf|test|build|ci|chore|style|revert'
bad=$(git log --no-merges --format='%h %s' "$1..$2" | grep -vE "^[0-9a-f]+ ($types)(\([a-z0-9-]+\))?!?: .+" || true)
[ -n "$bad" ] || { echo "messages: ok"; exit 0; }
echo "::error::these commit messages are not Conventional Commits"
printf '%s\n' "$bad"; exit 1
~~~

~~~bash scripts/check-files.sh
#!/usr/bin/env bash
# check-files.sh BASE HEAD: مفيش .env ولا ملف أكبر من 5MB في أي commit جديد، حتى لو اتمسح بعدها
set -euo pipefail
bad=$(git rev-list --objects "$1..$2" |
  git cat-file --batch-check='%(objecttype) %(objectsize) %(rest)' |
  awk '$1 == "blob" { size = $2; sub(/^[^ ]+ [^ ]+ /, "")
         if ($0 ~ /(^|\/)\.env(\.|$)/ && $0 !~ /\.env\.example$/) print "secret file: " $0
         else if (size > 5 * 1024 * 1024) printf "too big: %s (%d MB)\n", $0, size / 1048576 }')
[ -n "$bad" ] || { echo "files: ok"; exit 0; }
echo "::error::files that must not enter the history"
printf '%s\n' "$bad"; exit 1
~~~

([[who_owns.py]] من مشروع [[who-owns]].)

- **[[fetch-depth: 0]]:** التلات فحوصات محتاجين التاريخ من [[origin/main]].
- **[[github.event.pull_request.head.sha]]:** آخر commit بتاع الـ branch، مش الـ merge التجريبي.
- **القيم في [[env]] مش جوه [[run]]:** اسم branch فيه أوامر shell ميتنفذش.
- **[[check-files.sh]] بيفحص كل الـ commits مش آخر نسخة:** [[.env]] اتضاف واتمسح في نفس الـ PR لسه في التاريخ.

## اتجرّب

الفحوصات على branch سليم: [[messages: ok]] و [[files: ok]] ورقم الخروج ٠. وعلى branch فيه كل الغلطات:

~~~text
::error::these commit messages are not Conventional Commits
8625b39 stuff
infra/main.tf                  (no owner)                         line 2
::error::files that must not enter the history
too big: src/my big.bin (6 MB)
secret file: .env
~~~

[[.env]] هنا اتمسح في commit بعده، واتمسك برضه. السكربتات اتشغّلت على Git Bash و Ubuntu، والـ workflow عدّى actionlint من غير أخطاء. تشغيله على GitHub نفسه، وقواعد الحماية اللي في الجدول، من الوثائق.

## إزاي تعرف إن الدليل نجح

ادّيه لحد جديد وقوله «اعمل PR يصلّح غلطة في README»، ومتردش على أي سؤال. كل سؤال سأله = سطر ناقص. ضيف السطر مش الإجابة.` },
      ],
      n: R`الحاجات اللي بتظهر لما تشتغل في فريق أو ريبو كبير: git hooks، و shallow clone و sparse-checkout، وحماية main و CODEOWNERS، و includeIf للهوية، و Conventional Commits، و trunk-based ولا git flow، وجوه فولدر .git، و git مع GitHub Actions`,
      items: [
        {
          cmd: "git hooks",
          title: "git hooks و pre-commit: فحص أوتوماتيك قبل الـ commit والـ push",
          learn: R`تكتب hook بيمنع commit أو رسالة أو push غلط، وتشاركه مع الفريق، وتعرف إمتى بيتجاهَل ومين بيقدر يتخطاه.`,
          out: R`[[git commit]] على [[.env]] بيطبع [[pre-commit: .env مش هيدخل الـ commit]] ورقم الخروج ١، والـ commit مااتعملش.`,
          desc: R`الـ hook سكربت في [[.git/hooks/]] اسمه على اسم لحظة معينة ([[pre-commit]]، و [[commit-msg]]، و [[pre-push]]...). git بيشغّله لوحده في اللحظة دي، ولو خرج برقم غير صفر git **بيوقف العملية**. ده بيخليك تمنع [[.env]] يدخل commit، أو رسالة زي [[update]]، أو push مباشر على main، من غير ما حد يفتكر.

وأهم ٣ حقايق: الـ hooks **مبتتنسخش** مع [[git clone]] (فولدر [[.git/hooks]] مش جزء من التاريخ)، فالفريق بيشاركها بفولدر في الريبو و [[git config core.hooksPath]]. وأي حد يقدر يتخطاها بـ [[--no-verify]]، فهي مساعدة على جهازك مش ضمان: الضمان الحقيقي على السيرفر (CI و branch protection). وعلى لينكس والماك الـ hook لازم يبقى executable ([[chmod +x]])، وإلا git بيتجاهله ويطبع hint بس.`,
          example: R`ls .git/hooks
cat > .git/hooks/pre-commit <<'EOF'
#!/bin/sh
if git diff --cached --name-only | grep -qE '(^|/)\.env$'; then
  echo "pre-commit: .env مش هيدخل الـ commit" >&2
  exit 1
fi
EOF
chmod +x .git/hooks/pre-commit
git add .env app.js && git commit -m "first"
git commit --no-verify -m "first"
mkdir -p .githooks && cp .git/hooks/pre-commit .githooks/
git config core.hooksPath .githooks
git hook run pre-commit`,
          lines: [
            R`بيعرض الـ hooks اللي git حطها كأمثلة وقت [[git init]]: كلها آخرها [[.sample]]، فمحدش فيهم شغّال لحد ما تشيل الامتداد.`,
            R`بيكتب ملف اسمه [[pre-commit]] بالظبط (من غير امتداد) لحد السطر اللي فيه [[EOF]]. و [[<<'EOF']] بعلامات التنصيص معناها «متفكّش [[$]] ولا أي حاجة جوه»، فالسكربت يتكتب زي ما هو.`,
            R`[[git diff --cached --name-only]] بيطبع أسامي الملفات اللي **داخلة** الـ commit (الـ staged)، و [[grep -qE]] بيدوّر بهدوء على ملف اسمه [[.env]] في أي فولدر.`,
            R`لو لقاه: رسالة للمستخدم على stderr ([[>&2]])، عشان تظهر حتى لو حد بيحوّل الناتج العادي.`,
            R`[[exit 1]] هو اللي بيوقف الـ commit. أي رقم غير صفر = git يلغي العملية.`,
            R`قفلة الـ [[if]]. ولو مالقاش [[.env]] السكربت بيخلص برقم صفر لوحده، فالـ commit يكمّل.`,
            R`نهاية الـ heredoc: السطر ده لازم يبقى [[EOF]] لوحده من غير مسافات قبله.`,
            R`بيخلّي الملف قابل للتشغيل. على لينكس والماك من غيرها git بيتجاهل الـ hook ويطبع hint، وعلى Git Bash في ويندوز مش لازمة بس مبتضرش.`,
            R`بيحاول يعمل commit فيه [[.env]]: الـ hook بيرفض وبيطبع الرسالة، ورقم الخروج ١. بس خد بالك: [[git add]] نجح، فـ [[.env]] لسه staged.`,
            R`[[--no-verify]] (أو [[-n]]) بيتخطى [[pre-commit]] و [[commit-msg]]. هنا الـ commit هيدخل فيه [[.env]] فعلًا، وده بالظبط ليه الـ hook مش ضمان.`,
            R`بيعمل فولدر [[.githooks]] **جوه الريبو** وبينسخ الـ hook فيه، عشان يتعمله commit ويوصل لكل الفريق.`,
            R`بيقول لـ git «دوّر على الـ hooks في [[.githooks]] بدل [[.git/hooks]]». الإعداد ده محلي، فكل واحد في الفريق بيكتبه مرة بعد الـ clone.`,
            R`بيشغّل الـ hook بإيدك من غير commit، عشان تجرّبه وانت بتكتبه (موجود من Git 2.36).`,
          ],
          try: R`في [[~/lab/gitteam/hk]] اعمل ريبو، واكتب الـ [[pre-commit]] اللي في المثال، وجرّب commit فيه [[.env]] و commit من غيره. وبعدين اكتب [[commit-msg]] بيرفض أي رسالة مش على شكل [[type(scope): وصف]]، وجرّب [[updated stuff]] و [[fix(cart): round totals]].`,
          teach: R`## الفكرة

git بيشغّل سكربتات بتاعتك في لحظات معينة: قبل الـ commit، وبعد ما تكتب الرسالة، وقبل الـ push، وبعد الـ checkout، وعلى السيرفر لما حد يعمل push. كل سكربت اسمه على اسم اللحظة، ومكانه [[.git/hooks/]]. ولو السكربت خرج برقم غير صفر في hook اسمه [[pre-...]] أو [[commit-msg]]، العملية بتتلغي.

اتجرّب على Git Bash في ويندوز (Git 2.56) و PowerShell 7.6، وعلى [[ubuntu:24.04]] في Docker (Git 2.43).

---

## ١. المعمل

~~~bash
mkdir -p ~/lab/gitteam/hk && cd ~/lab/gitteam/hk
git init -q -b main shop-api && cd shop-api
git config user.name ali && git config user.email ali@example.com
ls .git/hooks
~~~

~~~text الناتج
applypatch-msg.sample
commit-msg.sample
fsmonitor-watchman.sample
post-update.sample
pre-applypatch.sample
pre-commit.sample
pre-merge-commit.sample
pre-push.sample
pre-rebase.sample
pre-receive.sample
prepare-commit-msg.sample
push-to-checkout.sample
sendemail-validate.sample
update.sample
~~~

كلها أمثلة آخرها [[.sample]]. git بيدوّر على ملف اسمه [[pre-commit]] بالظبط، فـ [[pre-commit.sample]] مش بيشتغل. ولو عايز تستخدم المثال: [[cp .git/hooks/pre-commit.sample .git/hooks/pre-commit]].

---

## ٢. أول hook: [[pre-commit]] بيمنع [[.env]]

اكتب السكربت اللي في المثال، وبعدين:

~~~bash
echo "PORT=1" > .env; echo hi > app.js
git add .env app.js
git commit -m "first"; echo "exit=$?"
~~~

~~~text الناتج
pre-commit: .env مش هيدخل الـ commit
exit=1
~~~

[[git log]] بعدها بيقول [[does not have any commits yet]]: مفيش commit اتعمل.

| رقم خروج الـ hook | git بيعمل إيه |
|---|---|
| [[0]] | يكمّل العملية عادي |
| أي رقم تاني | يلغي العملية، والملفات زي ما هي (لسه staged) |

### ليه [[--cached]]؟

الـ commit بياخد الـ **index** (اللي عملتله add)، مش الفولدر. [[git diff --cached --name-only]] بيطبع الملفات اللي في الـ index ومختلفة عن آخر commit، يعني بالظبط اللي داخل. لو استخدمت [[ls]] أو [[git status]] هتلاقي ملفات مش داخلة أصلًا.

### الفخ: الـ hook بيشوف الفولدر، مش الـ index

لو الـ hook بيشغّل linter أو تستات، هيشغّلها على الملفات **على الديسك**. فلو عدّلت ملف بعد الـ add، الـ hook بيفحص نسخة غير اللي داخلة. الحلول: [[git stash push --keep-index --include-untracked]] قبل الفحص و [[git stash pop]] بعده، أو أداة زي lint-staged (تاب جودة الكود، درس «lint-staged») بتعمل ده لوحدها.

---

## ٣. على لينكس: الـ hook لازم يبقى executable

نفس الملف على [[ubuntu:24.04]] من غير [[chmod +x]]:

~~~text الناتج
hint: The '.git/hooks/pre-commit' hook was ignored because it's not set as executable.
hint: You can disable this warning with $__btgit config advice.ignoredHook false$__bt.
exit=0
~~~

الـ commit **عدّى**. git مبيعتبرش ده غلط، بيطبع hint بس. بعد [[chmod +x .git/hooks/pre-commit]] الـ hook اشتغل ورفض. وعلى Git Bash في ويندوز مفيش فكرة executable بالشكل ده، فالـ hook اشتغل من غير [[chmod]] (و [[ls -l]] بيوريه [[-rwxr-xr-x]]).

### وفخ تاني: الـ hook مكتوب بـ CRLF

لو حد عدّل الـ hook على ويندوز بمحرر حفظه بـ CRLF، على لينكس:

~~~text الناتج
fatal: cannot exec '.git/hooks/pre-commit': No such file or directory
~~~

الملف موجود! بس أول سطر بقى [[#!/bin/sh]] وبعده [[\r]] مخفي، فالنظام بيدوّر على برنامج اسمه [[sh\r]] ومش لاقيه. على Git Bash نفس الملف اشتغل عادي، فالمشكلة بتظهر عند زميلك على الماك أو في الـ CI بس. الحل: [[.gitattributes]] فيه [[.githooks/* text eol=lf]] (درس «.gitattributes»).

---

## ٤. [[commit-msg]]: افحص الرسالة

git بيدّي الـ hook ده **مسار ملف** فيه الرسالة ([[$1]])، مش الرسالة نفسها:

~~~bash
cat > .git/hooks/commit-msg <<'EOF'
#!/bin/sh
first=$(head -n1 "$1")
if ! printf '%s\n' "$first" | grep -qE '^(feat|fix|docs|chore|refactor|test)(\([a-z0-9-]+\))?!?: .+'; then
  echo "commit-msg: الرسالة لازم تبقى زي: fix(cart): رسالة" >&2
  echo "  اللي كتبته: $first" >&2
  exit 1
fi
EOF
chmod +x .git/hooks/commit-msg
~~~

- [[head -n1 "$1"]]: أول سطر بس (العنوان).
- [[printf '%s\n']] بدل [[echo]]: لو الرسالة أولها [[-n]] أو فيها [[\]]، [[echo]] ممكن يبوّظها.
- الـ regex: نوع من لستة، وبعده اختياري [[(scope)]]، واختياري [[!]]، وبعدين [[: ]] ووصف. ده شكل Conventional Commits (ليه درس لوحده في الوحدة دي).

~~~text git commit -qam "updated stuff"
commit-msg: الرسالة لازم تبقى زي: fix(cart): رسالة
  اللي كتبته: updated stuff
exit=1
~~~

و [[git commit -qam "fix(cart): round totals"]] عدّى. والرسالة اللي git كان بيفحصها موجودة في [[.git/COMMIT_EDITMSG]].

ومن PowerShell 7.6 نفس الريبو: [[git commit -qam "oops"]] طلّع نفس الرسالة و [[$LASTEXITCODE]] بـ ١. git for Windows بيشغّل الـ hook بالـ sh بتاعه مهما كان الترمنال.

---

## ٥. [[pre-push]]: آخر فرصة قبل ما الكود يطلع

git بيدّيه اسم الـ remote والـ URL كـ arguments، وعلى الـ stdin سطر لكل ref رايح:

~~~bash
cat > .git/hooks/pre-push <<'EOF'
#!/bin/sh
echo "pre-push args: remote=$1 url=$2" >&2
while read local_ref local_sha remote_ref remote_sha; do
  echo "pre-push stdin: $local_ref $local_sha -> $remote_ref $remote_sha" >&2
  if [ "$remote_ref" = "refs/heads/main" ]; then echo "pre-push: ممنوع push مباشر على main" >&2; exit 1; fi
done
EOF
chmod +x .git/hooks/pre-push
git init -q --bare -b main ../origin.git && git remote add origin ../origin.git
git push origin main
~~~

~~~text الناتج
pre-push args: remote=origin url=../origin.git
pre-push stdin: refs/heads/main 57ef7e2fad94f4fa1a01f9c99659c6400e105515 -> refs/heads/main 0000000000000000000000000000000000000000
pre-push: ممنوع push مباشر على main
error: failed to push some refs to '../origin.git'
~~~

- [[remote_sha]] كله أصفار = الـ branch ده مش موجود على الـ remote لسه (أول push).
- ولو [[local_sha]] كله أصفار = انت بتمسح الـ branch من الـ remote ([[git push origin --delete x]]).
- و [[git push origin main:feature/x]] عدّى ([[exit=0]]) لأن الـ [[remote_ref]] بقى [[refs/heads/feature/x]].

الهاشات عندك هتختلف (فيها الوقت).

---

## ٦. التخطي: [[--no-verify]] و [[core.hooksPath]]

~~~bash
git commit --no-verify -m "first"          # بيتخطى pre-commit و commit-msg
git push --no-verify origin main           # بيتخطى pre-push
git -c core.hooksPath=/dev/null commit -m "x"   # بيلغي كل الـ hooks لأمر واحد
~~~

والعكس موجود: [[git commit --verify]] يعني «شغّل الـ hooks». ده الافتراضي، فمش هتحتاجه غير لما الأمر جواه [[--no-verify]] مخفية. مثلًا عندك [[git config alias.wip 'commit --no-verify']] للحفظ السريع، وعايز المرة دي الفحص يشتغل:

~~~text
$ git wip -am "wip: one"
[main 06d0a3f] wip: one
$ git wip --verify -am "wip: two"
pre-commit: checked
[main 2a72837] wip: two
~~~

آخر واحدة مكتوبة من الاتنين هي اللي بتكسب. ونفس القاعدة في أغلب خيارات git اللي ليها [[--no-]].

في المعمل التالت عدّى برسالة [[bad msg 2]] مع إن [[commit-msg]] بيرفضها. يعني: **الـ hook بيساعد اللي عايز يلتزم، مبيمنعش اللي عايز يتخطى**. اللي بيمنع فعلًا على السيرفر: [[pre-receive]] على ريبو بتاعك، أو branch protection و CI على GitHub (درسين «branch protection و CODEOWNERS» و «git و GitHub Actions»).

---

## ٧. الـ hooks مبتتنسخش مع الـ clone

~~~bash
git clone -q origin.git mona-copy
ls mona-copy/.git/hooks | grep -v sample
~~~

ولا سطر: [[mona-copy]] جالها الأمثلة بس. [[.git/hooks]] مش جوه أي commit، وده مقصود: لو الـ clone بيجيب hooks، أي ريبو تنزّله كان يقدر يشغّل كود على جهازك أول ما تعمل commit.

الحل المتفق عليه:

~~~bash
mkdir -p .githooks && cp .git/hooks/commit-msg .githooks/
git config core.hooksPath .githooks
git add .githooks && git commit -m "chore: shared hooks"
~~~

وكل واحد في الفريق بعد الـ clone بيكتب [[git config core.hooksPath .githooks]] مرة (حطها في [[README]] أو سكربت [[setup]] أو [[npm]] script اسمه [[prepare]]). وخد بالك: بعد [[core.hooksPath]] git **مبيبصش** في [[.git/hooks]] خالص، فأي hook قديم هناك بطّل يشتغل.

ولو بتعمل الـ commit من ويندوز: الملفات بتتسجّل [[100644]] (مش executable)، وعلى لينكس والماك git هيتجاهلها. سجّل الصلاحية في git نفسه مرة واحدة: [[git update-index --chmod=+x .githooks/*]] وبعدها commit. اتأكد بـ [[git ls-files -s .githooks]]: لازم يبقى [[100755]].

---

## ٨. [[git hook run]]: جرّب الـ hook من غير commit

~~~bash
git hook run pre-commit; echo "exit=$?"
git hook run --ignore-missing post-merge; echo "exit=$?"
~~~

بيشغّل الـ hook بنفس الطريقة اللي git بيشغّله بيها. و [[--ignore-missing]] متطلعش غلط لو الـ hook مش موجود. على Ubuntu بالـ [[pre-commit.sample]] الأصلي وملف فيه مسافة في آخر السطر:

~~~text git hook run pre-commit
w.txt:1: trailing whitespace.
+a
~~~

ورقم الخروج ٢ (من [[git diff-index --check]] اللي جوه المثال)، و [[git commit]] بنفس الحالة اترفض.

---

## ٩. الـ hooks اللي هتستخدمها فعلًا

| الـ hook | إمتى | يقدر يوقف؟ | بيستخدموه في |
|---|---|---|---|
| [[pre-commit]] | قبل ما الرسالة تتكتب | أيوه | lint وأسرار وملفات ممنوعة |
| [[prepare-commit-msg]] | قبل ما المحرر يفتح | أيوه | يحط رقم التذكرة من اسم الـ branch |
| [[commit-msg]] | بعد ما الرسالة تتكتب | أيوه | شكل الرسالة |
| [[post-commit]] | بعد الـ commit | لأ | إشعار أو لوج |
| [[pre-rebase]] | قبل [[rebase]] | أيوه | يمنع rebase لـ branch منشور |
| [[post-checkout]] و [[post-merge]] | بعد [[switch]] و [[pull]] | لأ | [[npm install]] لو [[package-lock.json]] اتغيّر |
| [[pre-push]] | قبل ما الـ push يبعت | أيوه | تستات سريعة، ومنع push على main |
| [[pre-receive]] و [[update]] | على السيرفر قبل قبول الـ push | أيوه | حماية الـ branches على ريبو bare بتاعك |
| [[post-receive]] | على السيرفر بعد القبول | لأ | deploy أو إشعار |

---

## ١٠. الأدوات اللي فوق الـ hooks

- **husky** (مشاريع Node): بيعمل [[core.hooksPath]] لوحده مع [[npm install]]. درس «husky» في تاب جودة الكود.
- **pre-commit** (أداة Python، [[pip install pre-commit]]): ملف [[.pre-commit-config.yaml]] فيه لستة فحوصات من ريبوهات، و [[pre-commit install]] بيكتب الـ hook. (من الوثائق الرسمية لـ pre-commit.com؛ متسطّبتش هنا لأن مساحة الجهاز ضيقة.)
- الاتنين في الآخر بيكتبوا نفس الملف اللي كتبناه بإيدنا، فلو حاجة مش شغّالة: [[git config core.hooksPath]] و [[ls -l]] على الـ hook هما أول فحص.

---

## الخلاصة

| عايز | اعمل |
|---|---|
| تمنع ملف أو سر | [[pre-commit]] بـ [[git diff --cached --name-only]] |
| شكل الرسالة | [[commit-msg]] بيقرا [[$1]] |
| تمنع push على main | [[pre-push]] بيقرا الـ stdin |
| الفريق كله | [[.githooks/]] في الريبو و [[core.hooksPath]] |
| ضمان حقيقي | على السيرفر: [[pre-receive]] أو حماية GitHub و CI |`,
          ref: [
            { t: R`githooks: كل الـ hooks ومعاملاتها`, url: "https://git-scm.com/docs/githooks" },
            { t: R`git-config: core.hooksPath`, url: "https://git-scm.com/docs/git-config" },
            { t: R`Pro Git: Git Hooks`, url: "https://git-scm.com/book/en/v2/Customizing-Git-Git-Hooks" },
            { t: R`git-interpret-trailers`, url: "https://git-scm.com/docs/git-interpret-trailers" },
          ],
          pre: ["git/git add / commit", { to: "git/git diff", why: R`الـ hook بيفحص [[git diff --cached]]، يعني اللي داخل الـ commit بس` }, { to: "git/فحص أسرار قبل الـ commit", why: R`أول hook مفيد فعلًا` }],
          deep: {
            why: R`الغلطات اللي بتتكرر (سر في commit، رسالة ملهاش معنى، push على main الساعة ٢ بالليل) مبتتحلش بـ «خد بالك». الـ hook بيمسكها في ثانية على جهاز اللي بيغلط، قبل ما توصل لحد تاني، ومن غير ما حد يراجع يدوي.`,
            how: R`git بيدوّر على ملف executable بالاسم ده في [[core.hooksPath]] (أو [[.git/hooks]] لو مش متحدد)، ويشغّله وفولدر الشغل هو أول الريبو. الـ arguments والـ stdin بيختلفوا حسب الـ hook: [[commit-msg]] بياخد مسار ملف الرسالة، و [[pre-push]] بياخد اسم الـ remote والـ URL وسطر لكل ref على الـ stdin، و [[pre-receive]] على السيرفر بياخد سطور [[old new ref]]. ولو الـ hook خرج برقم غير صفر في hook من النوع اللي «يقدر يوقف»، git بيلغي العملية ومبيغيّرش حاجة. وعلى ويندوز Git for Windows بيقرا أول سطر ([[#!/bin/sh]] أو [[#!/usr/bin/env python3]]) ويشغّل البرنامج ده من الـ sh بتاعه.`,
            when: R`في أي ريبو بتشتغل عليه أكتر من مرة: [[pre-commit]] للأسرار وملفات الـ build، و [[commit-msg]] لو الفريق متفق على شكل. وفي ريبو الفريق: فولدر hooks مشترك. ولو محتاج حاجة **لازم** تتنفذ: متعتمدش على الـ hook لوحده، حط نفس الفحص في CI.`,
            mistakes: R`تنسى [[chmod +x]] على لينكس فالـ hook يتجاهَل بـ hint ومحدش يشوفه. والـ hook بـ CRLF فيقع عند زمايلك بـ [[cannot exec]]. وتفحص الفولدر بدل الـ staged. و hook بطيء (تستات كاملة ٣ دقايق) فالناس تتعوّد على [[--no-verify]]. وتفتكر إن الـ hook بيتنسخ مع الـ clone. وتحط [[core.hooksPath]] وتنسى إن [[.git/hooks]] القديم بطّل يشتغل. و [[pkill]] أو [[rm -rf]] جوه hook من غير ما تختبره بـ [[git hook run]].`
          },
          sol: R`commit فيه [[.env]]: [[pre-commit: .env مش هيدخل الـ commit]] و [[exit=1]]، ومن غيره: commit عادي. و [[updated stuff]]: [[commit-msg: الرسالة لازم تبقى زي: fix(cart): رسالة]] و [[exit=1]]، و [[fix(cart): round totals]] عدّى و [[git log --oneline -1]] بيطبعها.

اتجرّب على Git Bash (Git 2.56) و PowerShell 7.6 على ويندوز، وعلى [[ubuntu:24.04]] (Git 2.43): رسالة الـ hint بتاعة الـ hook اللي مش executable، و [[cannot exec]] بتاعة الـ CRLF، وناتج [[pre-commit.sample]].`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: اكتب ٤ hooks وكل واحد بيتشغّل إمتى، وأنهي واحد فيهم بياخد الرسالة كمسار ملف، وأنهي واحد بيقرا سطور من الـ stdin.`, done: R`كتبت [[pre-commit]] و [[commit-msg]] و [[pre-push]] و [[post-merge]] صح، وقلت إن [[commit-msg]] بياخد [[$1]] مسار ملف، و [[pre-push]] بيقرا [[local_ref local_sha remote_ref remote_sha]] من الـ stdin.`, sol: R`## الأربعة

| الـ hook | بيتشغّل إمتى | بياخد إيه | لو رجّع رقم غير صفر |
|---|---|---|---|
| [[pre-commit]] | أول ما تكتب [[git commit]]، قبل الرسالة | ولا حاجة | الـ commit بيقف |
| [[commit-msg]] | بعد ما الرسالة اتكتبت | [[$1]] = مسار ملف فيه الرسالة | الـ commit بيقف |
| [[pre-push]] | قبل ما أي حاجة تتبعت للـ remote | [[$1]] اسم الـ remote و [[$2]] الـ URL، وعلى الـ stdin سطر لكل ref | الـ push بيقف |
| [[post-merge]] | بعد ما [[git merge]] أو [[git pull]] يخلص بنجاح | [[$1]] = ١ لو كان squash | ولا حاجة، الدمج حصل خلاص |

**اللي بياخد الرسالة كمسار:** [[commit-msg]]. [[$1]] فيه حاجة زي [[.git/COMMIT_EDITMSG]]، مش نص الرسالة. فالفحص بيبقى [[head -n 1 "$1"]] (اقرا أول سطر من الملف) مش [[echo "$1"]].

**اللي بيقرا سطور من الـ stdin:** [[pre-push]]. كل سطر ٤ كلمات:

~~~text سطر واحد
refs/heads/feature/pay 5f3c… refs/heads/feature/pay 0000…
└ local_ref             └ local_sha └ remote_ref     └ remote_sha
~~~

## إزاي تفتكرهم

اللي اسمه [[pre-]] بيتشغّل **قبل** الحاجة ويقدر يمنعها. واللي اسمه [[post-]] بيتشغّل **بعدها** فمبيمنعش، وبنستخدمه للتنبيه أو لتشغيل حاجة زي [[npm ci]]. و [[commit-msg]] شاذ في الاسم بس بيمنع زي الـ [[pre-]].` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: hook [[pre-commit]] بيرفض لو [[ls .env]] لقى الملف، بدل ما يبص في [[git diff --cached]]. عملت [[git add app.js]] بس، و [[.env]] موجود في الفولدر ومش متعمله add. الـ commit هيعدّي؟ وبعدين العكس: [[.env]] staged واتمسح من الفولدر بـ [[rm]]. جرّب الحالتين، وبعدهم جرّب [[ls *.env]] وشوف بيلاقي [[.env]] ولا لأ.`, done: R`توقعت إن الأولى بترفض غلط (الملف مش داخل أصلًا) والتانية بتعدّي غلط ([[.env]] داخل الـ commit)، والمعمل أكد ده، وصلّحت الـ hook بـ [[git diff --cached --name-only]] فالحالتين اتعكسوا صح، وعرفت إن [[*.env]] مبتطابقش [[.env]] لأن النجمة بتتخطى الملفات اللي أولها نقطة.`, sol: R`## الحالة الأولى: الملف موجود ومش داخل الـ commit

الـ hook:

~~~bash .git/hooks/pre-commit (الغلط)
#!/bin/sh
ls .env >/dev/null 2>&1 && { echo "pre-commit: .env موجود" >&2; exit 1; }
exit 0
~~~

~~~text git add app.js && git commit -m 'feat: one'
pre-commit: .env موجود
~~~

اترفض، مع إن [[.env]] مش هيدخل الـ commit أصلًا. **رفض غلط.**

## الحالة التانية: staged واتمسح من الفولدر

~~~text git add -f .env && rm .env && git status --short
AD .env
M  app.js
~~~

[[A]] = متضاف في الـ index، و [[D]] = مش موجود على الديسك. الـ commit عدّى، وبص جواه إيه:

~~~text git show --name-only --format=%s HEAD
feat: two

.env
app.js
~~~

السر دخل التاريخ والـ hook سكت. **قبول غلط**، وده الأخطر.

## السبب

[[ls]] بيبص على **الفولدر**، والـ commit بياخد من **الـ index**. الاتنين ممكن يبقوا مختلفين تمامًا، فالسؤال الصح «إيه اللي داخل؟» مش «إيه اللي موجود؟».

## التصليح

~~~bash .git/hooks/pre-commit
#!/bin/sh
if git diff --cached --name-only | grep -qE '(^|/)\.env$'; then
  echo "pre-commit: .env داخل الـ commit" >&2
  exit 1
fi
~~~

- [[git diff --cached --name-only]]: أسماء الملفات اللي في الـ index ومختلفة عن آخر commit.
- [[(^|/)\.env$]]: [[.env]] في أول الريبو أو جوه أي فولدر، ومش [[my.env]].

بعدها الحالة الأولى عدّت والتانية اترفضت بـ [[pre-commit: .env داخل الـ commit]].

## فخ في نفس الحتة: [[ls *.env]]

لو كتبتها [[ls *.env]] الـ hook مش هيشتغل خالص:

~~~text ls *.env (و .env موجود)
ls: cannot access '*.env': No such file or directory
~~~

النجمة في الـ shell **مبتطابقش** الملفات اللي أولها نقطة. فـ [[*.env]] بتلاقي [[prod.env]] ومبتلاقيش [[.env]]، وده بالظبط الملف اللي فيه الأسرار.` },
            { lvl: 'تطبيق', t: R`ابني [[prepare-commit-msg]]: لو اسم الـ branch زي [[feature/SHOP-142-coupons]]، يحط [[SHOP-142]] في آخر الرسالة لوحده لو مش موجود. (اسم الـ branch من [[git symbolic-ref --short HEAD]]، والـ hook بياخد مسار ملف الرسالة في [[$1]].)`, done: R`على branch [[feature/SHOP-142-coupons]]: [[git commit -m "feat(cart): coupons"]] بيعمل رسالة آخرها [[SHOP-142]]، وتشغيله مرتين مبيكررش الرقم، وعلى main مبيضيفش حاجة، وعلى detached HEAD مبيقعش.`, sol: R`## الكود

~~~bash .git/hooks/prepare-commit-msg
#!/bin/sh
# prepare-commit-msg: رقم التذكرة من اسم الـ branch في آخر الرسالة
file=$1
case $__{2:-} in merge|squash) exit 0 ;; esac                  # رسايل git الجاهزة مبنلمسهاش

branch=$(git symbolic-ref --short -q HEAD) || exit 0        # detached HEAD: مفيش اسم
ticket=$(printf '%s\n' "$branch" | grep -oE '[A-Z][A-Z0-9]*-[0-9]+' | head -n 1)
[ -n "$ticket" ] || exit 0                                  # main مثلًا: مفيش رقم في الاسم
grep -v '^#' "$file" | grep -qwF -- "$ticket" && exit 0     # الرقم مكتوب أصلًا

git interpret-trailers --in-place --trailer "Refs: $ticket" "$file"
~~~

وبعدها [[chmod +x .git/hooks/prepare-commit-msg]].

## الشرح

- **[[case $__{2:-}]]:** [[$2]] بيقول الرسالة جاية منين. [[merge]] و [[squash]] رسايل git كتبها بنفسه، فبنسيبها.
- **[[git symbolic-ref --short -q HEAD]]:** اسم الـ branch. في detached HEAD مفيش اسم، و [[-q]] بيخليه يرجّع ١ من غير رسالة، و [[|| exit 0]] بيعدّي الـ commit عادي.
- **[[grep -oE '[A-Z][A-Z0-9]*-[0-9]+']]:** [[-o]] بيطبع الجزء اللي طابق بس. من [[feature/SHOP-142-coupons]] بيطلع [[SHOP-142]].
- **[[grep -v '^#' | grep -qwF]]:** شيل سطور التعليقات اللي git بيحطها (فيها اسم الـ branch، فالرقم هيتلاقى فيها غلط)، ودوّر على الرقم ككلمة كاملة ([[-w]]) عشان [[SHOP-14]] ميطابقش [[SHOP-142]].
- **[[git interpret-trailers --in-place]]:** بيضيف السطر في آخر الرسالة بالشكل الرسمي (سطر فاضي قبله، وقبل التعليقات). أنضف من [[echo >>]] اللي ممكن يحطه بعد التعليقات فيتمسح معاها.

## الناتج

~~~text feature/SHOP-142-coupons: git commit -am 'feat(cart): coupons'
feat(cart): coupons

Refs: SHOP-142
~~~

| جرّبت | الرسالة |
|---|---|
| [[git commit --amend --no-edit]] بعدها | الرقم ظهر مرة واحدة ([[grep -c SHOP-142]] = 1) |
| الرقم مكتوب أصلًا: [[fix(cart): SHOP-142 rounding]] | فضلت زي ما هي |
| على [[main]] | فضلت زي ما هي |
| detached HEAD | فضلت زي ما هي، والـ commit نجح |

## ليه [[prepare-commit-msg]] مش [[commit-msg]]

[[prepare-commit-msg]] بيتشغّل **قبل** ما المحرر يتفتح، فانت بتشوف السطر وتقدر تغيّره. و [[commit-msg]] بعد ما تقفل المحرر، فمكانه الفحص مش التعديل. وخد بالك: [[--no-verify]] **مبيتخطاش** [[prepare-commit-msg]] (من وثائق githooks).` },
            { lvl: 'تطبيق', t: R`صلّح الـ hook ده: [[#!/bin/sh]] ثم [[npm test]] ثم [[echo done]]. المشكلة إن التستات لما تفشل الـ commit بيعدّي برضه. ليه؟ وصلّحه، وجرّبه بتست بيفشل (أي أمر بيرجّع ١، زي [[false]] مكان [[npm test]]).`, done: R`عرفت إن رقم خروج السكربت = رقم خروج **آخر** أمر ([[echo done]] = 0)، وصلّحته بـ [[set -e]] أو [[npm test || exit 1]]، ومع [[false]] الـ commit بيترفض ومن غيره بيعدّي.`, sol: R`## ليه بيعدّي

رقم خروج أي سكربت هو رقم خروج **آخر أمر فيه**. آخر أمر هنا [[echo done]]، و [[echo]] بينجح دايمًا، فالـ hook بيرجّع ٠ و git فاهم إن كله تمام. مع [[false]] مكان [[npm test]]:

~~~text git commit -m one
done
~~~

والـ commit اتعمل ([[git log --oneline | wc -l]] = 1).

## التصليح: طريقتين

~~~bash الأولى: set -e
#!/bin/sh
set -e
npm test
echo done
~~~

~~~bash التانية: || exit 1
#!/bin/sh
npm test || exit 1
echo done
~~~

- [[set -e]]: السكربت بيقف عند **أول** أمر يفشل، وبيرجّع رقمه. مناسبة لو فيه ٣ أو ٤ فحوصات ورا بعض.
- [[|| exit 1]]: بتتكتب على السطر اللي يهمك بس، وبتقدر تزوّد رسالة: [[npm test || { echo "التستات وقعت" >&2; exit 1; }]].

## التأكيد

| الأمر جوه الـ hook | [[git commit]] رجّع | الـ commit اتعمل؟ |
|---|---|---|
| [[false]] مع [[set -e]] | 1 | لأ، ومفيش [[done]] |
| [[false || exit 1]] | 1 | لأ |
| [[true]] مع [[set -e]] | 0 | أيوه، و [[done]] اتطبعت |

## الفخ في [[set -e]]

[[set -e]] **مبيقفش** على أمر جوه [[if]] أو قبل [[&&]] أو [[||]] أو في أول pipe. يعني [[npm test | tee log.txt]] هيعدّي حتى لو التستات وقعت، لأن رقم الـ pipe هو رقم [[tee]]. في الحالة دي اكتب [[npm test > log.txt 2>&1 || { cat log.txt; exit 1; }]].` },
            { lvl: 'تحدي', t: R`ابني [[pre-push]] بيشغّل [[sh check.sh]] على الـ commits الجديدة بس: من الـ stdin خد [[remote_sha]] و [[local_sha]]، ولو [[remote_sha]] أصفار استخدم [[git rev-list local_sha --not --remotes]]، وإلا [[remote_sha..local_sha]]، وارفض لو أي commit رسالته فيها [[WIP]].`, done: R`push فيه commit رسالته [[WIP: half]] بيترفض ويطبع الهاش والرسالة، و push من غيره بيعدّي، وأول push لـ branch جديد بيفحص الـ commits اللي مش على أي remote بس، و push بيمسح branch (أصفار في [[local_sha]]) مبيقعش.`, sol: R`## الكود

~~~bash .git/hooks/pre-push
#!/bin/sh
# pre-push: شغّل check.sh على كل commit جديد، وارفض لو واحد فيهم وقع
remote=$1 bad=0
while read -r local_ref local_sha remote_ref remote_sha; do
  case $local_sha in *[!0]*) ;; *) continue ;; esac         # كله أصفار: بتمسح branch
  if git cat-file -e "$remote_sha^{commit}" 2>/dev/null; then
    new=$(git rev-list "$remote_sha..$local_sha")
  else                                                      # branch جديد، أو السيرفر عليه commit مش عندك
    new=$(git rev-list "$local_sha" --not --remotes="$remote")
  fi
  echo "pre-push: $(printf '%s' "$new" | grep -c .) new commit(s) for $__{remote_ref#refs/heads/}" >&2
  for c in $new; do
    sh check.sh "$c" || { echo "pre-push: rejected $(git log -1 --format='%h %s' "$c")" >&2; bad=1; }
  done
done
exit $bad
~~~

~~~bash check.sh
#!/bin/sh
# check.sh COMMIT: رقم خروج غير صفر لو الـ commit ده مينفعش يترفع
case $(git log -1 --format=%s "$1") in WIP*|wip*) exit 1 ;; esac
~~~

## الشرح سطر سطر

- **[[while read -r local_ref local_sha remote_ref remote_sha]]:** سطر لكل branch أو tag في الـ push. لو عملت [[git push --all]] هيبقى فيه كذا سطر.
- **[[case $local_sha in *[!0]*) ;; *) continue]]:** [[*[!0]*]] يعني «فيه حرف واحد على الأقل مش صفر». لو كله أصفار يبقى بتمسح branch، ومفيش commits نفحصها.
- **[[git cat-file -e "$remote_sha^{commit}"]]:** عندي الـ commit اللي على السيرفر؟ أيوه ← الجديد = [[remote_sha..local_sha]]. لأ (أصفار يعني branch جديد، أو حد رفع حاجة ومعملتش fetch) ← الجديد = اللي مش على أي branch من الـ remote.
- **[[--not --remotes=origin]]:** شيل كل اللي [[origin/*]] واصله. من غيرها أول push لـ branch جديد هيفحص تاريخ المشروع كله.
- **[[bad=1]] ونكمّل:** بيطبع كل الـ commits الغلط مرة واحدة بدل ما تصلّح واحد وتكتشف التاني.

## الناتج

~~~text git push origin feature/pay (فيه commit رسالته WIP: half)
pre-push: 2 new commit(s) for feature/pay
pre-push: rejected d59b702 WIP: half
error: failed to push some refs to '/home/ali/lab/d.git'
~~~

| الحالة | الناتج |
|---|---|
| branch جديد بعد ما صلّحت الرسالة | [[2 new commit(s)]] وعدّى. الريبو فيه أكتر، والـ ٢ دول بس اللي مش على السيرفر |
| commit زيادة على نفس الـ branch | [[1 new commit(s)]] وعدّى |
| [[git push origin --delete feature/pay]] | عدّى من غير أي سطر |

## ليه [[check.sh]] ملف لوحده

الـ hook شغله يطلّع **أنهي** commits جديدة، و [[check.sh]] شغله يقول الـ commit ده **سليم ولا لأ**. بكده نفس [[check.sh]] بيتشغّل في الـ CI من غير تعديل، وده اللي بيضمن الفحص حتى لو حد عمل [[--no-verify]].` },
            { lvl: 'تحدي', t: R`اشرحها لزميل في ٤ سطور: ليه git مبينسخش الـ hooks مع الـ clone؟ وإزاي الفريق يتأكد إن الفحص ده بيحصل فعلًا حتى لو حد عمل [[--no-verify]]؟`, done: R`الشرح فيه: لو اتنسخت أي ريبو تنزّله يقدر يشغّل كود على جهازك (أمان)، والمشاركة بـ [[core.hooksPath]] اختيارية، والضمان بنفس الفحص في CI وحماية main على السيرفر، و [[--no-verify]] بيتخطى الجهاز المحلي بس.`, sol: R`## الشرح في ٤ سطور

> الـ hooks برامج بتشتغل على جهازك بصلاحياتك. لو كانت بتتنسخ مع الـ clone، أي ريبو تنزّله من النت كان هيشغّل كود عندك مع أول [[git commit]]، فـ git بيسيبها برة.
> عشان الفريق يتشارك فيها بنحطها في فولدر عادي جوه الريبو ([[.githooks/]]) وكل واحد يشغّل [[git config core.hooksPath .githooks]] **مرة** بإيده. يعني بيوافق بنفسه.
> [[--no-verify]] بيتخطى اللي على الجهاز بس. فالـ hook فايدته إنه يقولك بسرعة، مش إنه يحمي.
> اللي بيضمن هو السيرفر: نفس السكربت في الـ CI كـ required check، و main محمي فمحدش يدخّل حاجة من غير ما الـ check يعدّي.

## لو سألك: «طب ليه نتعب في الـ hook؟»

| | الـ hook على جهازك | الـ CI على السيرفر |
|---|---|---|
| بيرد عليك بعد | ثانية | دقايق بعد الـ push |
| ينفع يتخطى؟ | أيوه، بـ [[--no-verify]] أو لو متسطّبش | لأ، طول ما الـ check مطلوب |
| السر ([[.env]]) | بيتمسك **قبل** ما يطلع من جهازك | بيتمسك بعد ما اترفع، يعني لازم تغيّره |

الصف الأخير هو السبب: الـ CI بيمنع الدمج، بس السر خرج خلاص. فمحتاج الاتنين.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
git init -q -b main shop-api && cd shop-api
cat > .git/hooks/pre-commit <<'EOF'
#!/bin/sh
if git diff --cached --name-only | grep -qE '(^|/)\.env$'; then
  echo "pre-commit: blocked .env" >&2
  exit 1
fi
EOF
cat > .git/hooks/commit-msg <<'EOF'
#!/bin/sh
head -n1 "$1" | grep -qE '^(feat|fix|docs|chore)(\([a-z0-9-]+\))?!?: .+' || { echo "commit-msg: bad message" >&2; exit 1; }
EOF
chmod +x .git/hooks/pre-commit .git/hooks/commit-msg
echo PORT=1 > .env; echo hi > app.js
git add .env app.js
git commit -qm "feat: first" 2>&1; echo "env commit exit=$?"
git rm -q --cached .env
git commit -qm "updated stuff" 2>&1; echo "msg commit exit=$?"
git commit -qm "feat(app): first" && echo "good commit: $(git log --format=%s -1)"
git clone -q . ../copy && echo "hooks in clone: $(ls ../copy/.git/hooks | grep -vc sample)"`, expect: [R`pre-commit: blocked .env`, R`env commit exit=1`, R`commit-msg: bad message`, R`msg commit exit=1`, R`good commit: feat(app): first`, R`hooks in clone: 0`] },
          ],
        },
        {
          cmd: "shallow clone و sparse-checkout",
          title: "ريبو ضخم: clone بـ --depth و --filter و sparse-checkout من غير ما تنزّل كل التاريخ",
          learn: R`تنزّل الجزء اللي محتاجه بس من ريبو كبير (تاريخ أقل، أو ملفات أقل، أو فولدرات أقل)، وتعرف أنهي أوامر بتبوظ بسبب كده وإزاي تكمّل الناقص.`,
          out: R`[[du -sh .git]] بعد [[--depth 1]] حوالي 274K بدل 5.9M، و [[git sparse-checkout list]] بيطبع الفولدرات اللي اخترتها بس.`,
          desc: R`الـ clone العادي بينزّل **كل** commit و **كل** نسخة من كل ملف من أول المشروع. في ريبو عمره ١٠ سنين ده ممكن يبقى جيجات. وفيه ٣ طرق تنزّل أقل، وكل واحدة بتقص حاجة مختلفة:

- [[--depth 1]] (shallow clone): بتقص **التاريخ**: آخر commit بس. ده اللي GitHub Actions بيعمله افتراضي.
- [[--filter=blob:none]] (partial clone): بتنزّل كل الـ commits والـ trees، بس **محتوى الملفات** القديمة مبينزلش غير لما تحتاجه.
- [[sparse-checkout]]: بتقص **الفولدرات** اللي بتظهر على الديسك (مثلًا [[apps/api]] بس من monorepo).

والثمن: في الـ shallow clone أوامر زي [[git describe]] و [[git merge-base]] و [[diff A...B]] بتفشل أو بتدّي نتيجة ناقصة، لأن التاريخ اللي بتدوّر فيه مش عندك. والحل [[git fetch --deepen]] أو [[--unshallow]] لما تحتاج.`,
          example: R`git clone --depth 1 https://github.com/acme-co/shop-api.git
git -C shop-api rev-parse --is-shallow-repository
git -C shop-api log --oneline --decorate
git -C shop-api fetch --deepen 10
git -C shop-api fetch --unshallow
git clone --filter=blob:none --sparse https://github.com/acme-co/shop-api.git mono
git -C mono sparse-checkout set apps/api docs
git -C mono sparse-checkout list
git -C mono sparse-checkout disable`,
          lines: [
            R`بينزّل آخر commit بس على الـ branch الافتراضي، ومعاه الملفات بتاعته. و [[--depth 1]] بيعني ضمنيًا [[--single-branch]]: الـ branches التانية مش هتنزل.`,
            R`بيطبع [[true]] لو الريبو سطحي ([[false]] لو كامل). ده الفحص اللي تستخدمه في سكربت قبل أمر محتاج التاريخ.`,
            R`آخر commit هيظهر جنبه [[grafted]]: معناها «التاريخ مقطوع هنا»، git عارف إن له parent بس مش عنده.`,
            R`بيجيب ١٠ commits زيادة لورا من النقطة اللي اتقطع عندها، من غير ما ينزّل التاريخ كله.`,
            R`بيجيب الباقي كله، فالريبو يبقى كامل عادي و [[--is-shallow-repository]] يبقى [[false]].`,
            R`partial clone: كل الـ commits والـ trees، ومحتوى الملفات بيتنزّل لما تحتاجه بس. و [[--sparse]] بيبدأ بالملفات اللي في أول الريبو بس من غير أي فولدر.`,
            R`بيقول «اعرض الفولدرين دول بس على الديسك». git بينزّل محتوى ملفاتهم ساعتها بس، والباقي مبيتلمسش.`,
            R`بيطبع الفولدرات اللي اخترتها، عشان تتأكد انت شايف إيه.`,
            R`بيرجّع كل الملفات تظهر على الديسك (و git هينزّل الناقص ساعتها)، والتاريخ والـ branch زي ما هم.`,
          ],
          try: R`ابني ريبو المعمل اللي في الشرح (٣٠ commit، وملف 200KB عشوائي بيتغيّر كل مرة)، وقارن [[du -sh .git]] لـ clone كامل و [[--depth 1]] و [[--filter=blob:none]] و [[--sparse]]. وبعدين في الـ shallow جرّب [[git describe --tags]] واقرا الغلط، وصلّحه.`,
          teach: R`## المعمل: ريبو تقيل على الجهاز

اتجرّب على Git Bash في ويندوز (Git 2.56)، والأوامر نفسها على لينكس والماك:

~~~bash
mkdir -p ~/lab/gitteam/sh && cd ~/lab/gitteam/sh
git init -q -b main work && cd work
mkdir -p apps/web apps/api docs
for i in $(seq 1 30); do
  head -c 200000 /dev/urandom > apps/web/bundle.bin
  echo "v$i" > apps/api/server.js
  echo "doc $i" > docs/guide.md
  git add -A && git commit -qm "release $i"
  [ $i = 10 ] && git tag v1.0.0
  [ $i = 25 ] && git tag v2.0.0
done
git switch -qc feature/pay && echo pay > apps/api/pay.js && git add . && git commit -qm "feat(pay): add pay" && git switch -q main
cd .. && git clone -q --bare work origin.git
~~~

- [[head -c 200000 /dev/urandom]]: ملف عشوائي 200KB. عشوائي عشان git ميعرفش يضغطه ولا يعمله delta، زي ملف build أو صورة.
- كل commit بيغيّر الملف ده، فالتاريخ فيه ٣٠ نسخة منه = حوالي 6MB.
- [[git clone --bare]]: نسخة «سيرفر» من غير ملفات شغل، هتلعب دور GitHub.

---

## ١. أول فخ: [[--depth]] على مسار محلي

~~~text git clone --depth 1 origin.git c1
Cloning into 'c1'...
warning: --depth is ignored in local clones; use file:// instead.
done.
~~~

و [[git -C c1 rev-parse --is-shallow-repository]] قال [[false]]: الـ clone المحلي بيعمل hardlinks للـ objects بدل ما ينقلها، فالـ depth اتجاهل. عشان تقلّد سيرفر حقيقي استخدم [[file://]]:

~~~bash
U="file://$(pwd)/origin.git"
git clone -q "$U" full
git clone -q --depth 1 "$U" shallow
for d in full shallow; do echo "$d: $(du -sh $d/.git | cut -f1) commits=$(git -C $d rev-list --count HEAD) shallow=$(git -C $d rev-parse --is-shallow-repository)"; done
~~~

~~~text الناتج
full: 5.9M commits=30 shallow=false
shallow: 274K commits=1 shallow=true
~~~

حوالي ٢٢ مرة أصغر. وعلى ريبو حقيقي في GitHub الفرق بيبقى من دقايق لثواني.

---

## ٢. جوه الـ shallow clone

~~~bash
cat shallow/.git/shallow
git -C shallow log --oneline --decorate
git -C shallow branch -r
~~~

~~~text الناتج
4df9fcfdda44bb0e07d7dae56c29a073d5291732
4df9fcf (grafted, HEAD -> main, origin/main, origin/HEAD) release 30
  origin/HEAD -> origin/main
  origin/main
~~~

- [[.git/shallow]]: ملف فيه هاش الـ commits اللي التاريخ «مقطوع» عندها. ده كل الفرق بين الـ shallow والعادي.
- [[grafted]]: الـ commit ده عنده parent في الحقيقة، بس git بيتعامل كأن مالوش. ومن غير [[--decorate]] مش هتشوفها لو الناتج رايح لـ pipe.
- [[feature/pay]] مش موجود: [[--depth]] بيعني [[--single-branch]]. لو محتاج كل الـ branches: [[--no-single-branch]]، أو بعدين:

~~~bash
git -C shallow remote set-branches origin '*'
git -C shallow fetch
git -C shallow config --get-all remote.origin.fetch
~~~

~~~text الناتج
+refs/heads/*:refs/remotes/origin/*
~~~

قبلها كانت [[+refs/heads/main:refs/remotes/origin/main]] بس، وده السبب إن [[git fetch]] العادي مكانش بيجيب branches تانية.

---

## ٣. الأوامر اللي بتبوظ في الـ shallow

### [[git describe]]

~~~text git -C shallow describe --tags
fatal: No names found, cannot describe anything.
~~~

الـ tags [[v1.0.0]] و [[v2.0.0]] على commits مش عندك، فـ [[describe]] مش لاقي tag يحسب منه. ده بالظبط اللي بيحصل في CI لما سكربت الإصدار يقع (درس «git و GitHub Actions»).

### [[merge-base]] و [[A...B]]

عملنا branch [[fix/old]] من commit قديم (قبل main بـ ١٠)، و clone بـ [[--depth 1 --no-single-branch]] (زي CI بيعمل fetch للـ PR والـ main بعمق ١):

~~~text الناتج
git merge-base origin/main origin/fix/old      ← رقم خروج 1 ومفيش ناتج
git diff --stat origin/main...origin/fix/old
fatal: origin/main...origin/fix/old: no merge base
~~~

[[...]] (تلات نقط) معناها «من النقطة اللي اتفرعوا منها»، والنقطة دي مش في التاريخ اللي عندك. ده الغلط اللي بتشوفه في CI بيفحص «الملفات اللي اتغيّرت في الـ PR».

### التكميل

~~~bash
git -C shallow fetch --deepen 4          # ٤ commits زيادة لورا
git -C shallow log --oneline --decorate | tail -2
git -C shallow fetch --unshallow         # الباقي كله
git -C shallow describe --tags
~~~

~~~text الناتج
8ab36bc release 27
695410e (grafted) release 26
v2.0.0-5-g4df9fcf
~~~

- [[--deepen 4]]: الـ grafted نزل من [[release 30]] لـ [[release 26]].
- [[--unshallow]]: التاريخ كله، و [[describe]] اشتغل: [[v2.0.0-5-g4df9fcf]] يعني «بعد [[v2.0.0]] بـ ٥ commits، وآخرهم [[4df9fcf]]».
- وفيه كمان [[--shallow-since=2026-01-01]] (من التاريخ ده) و [[--shallow-exclude=v1.0.0]] (لحد الـ tag ده).

---

## ٤. partial clone: كل التاريخ، من غير المحتوى القديم

~~~text git clone -q --filter=blob:none "$U" p1
warning: filtering not recognized by server, ignoring
~~~

السيرفر لازم يسمح بالـ filter. GitHub و GitLab بيسمحوا، وريبو bare بتاعك محتاج:

~~~bash
git -C origin.git config uploadpack.allowFilter true
git clone -q --filter=blob:none "$U" p2
du -sh p2/.git; git -C p2 rev-list --count HEAD
git -C p2 config --get remote.origin.promisor
~~~

~~~text الناتج
302K
30
true
~~~

- [[302K]] بس، و **كل** الـ ٣٠ commit موجودين: [[git log]] و [[git blame]] و [[describe]] شغّالين.
- [[promisor = true]]: الـ remote ده «وعد» إنه هيدّيك أي object ناقص. فلما تعمل [[git log -p]] على ملف قديم git بينزّله ساعتها (الحجم بقى 308K بعد ما فتحنا نسخة قديمة من [[server.js]]).
- العيب: كل أمر محتاج محتوى قديم بيعمل اتصال بالسيرفر، فمن غير نت هيقع.

| الطريقة | التاريخ | محتوى الملفات القديمة | الحجم في المعمل |
|---|---|---|---|
| clone عادي | كامل | كله عندك | 5.9M |
| [[--depth 1]] | آخر commit بس | الأخير بس | 274K |
| [[--filter=blob:none]] | كامل | بينزل لما تحتاجه | 302K |
| [[--filter=blob:none --sparse]] و [[set apps/api]] | كامل | الفولدر ده بس | 109K |

وفيه كمان [[--filter=blob:limit=1m]]: نزّل كل حاجة ماعدا الملفات اللي أكبر من 1MB.

---

## ٥. sparse-checkout: فولدرات معينة بس

~~~bash
git clone -q --filter=blob:none --sparse "$U" sp
ls sp
git -C sp sparse-checkout set apps/api
ls -R sp
git -C sp status | sed -n 4p
~~~

~~~text الناتج
sp:
apps

sp/apps:
api

sp/apps/api:
server.js
You are in a sparse checkout with 34% of tracked files present.
~~~

- بعد [[--sparse]] مباشرة [[ls sp]] فاضي: في الـ cone mode بيظهر الملفات اللي في أول الريبو بس، وريبونا مفيهوش ملفات هناك.
- [[set apps/api]]: [[apps/web]] و [[docs]] مش على الديسك، بس لسه في الريبو ([[git ls-files]] بيطبعهم). وأي commit بتعمله بيحافظ عليهم زي ما هم.

~~~bash
git -C sp sparse-checkout add docs
git -C sp sparse-checkout list
cat sp/.git/info/sparse-checkout
~~~

~~~text الناتج
apps/api
docs
/*
!/*/
/apps/
!/apps/*/
/apps/api/
/docs/
~~~

- [[add]] بيزوّد على اللي موجود، و [[set]] بيستبدل.
- الملف [[.git/info/sparse-checkout]] هو اللي git بيقراه، وده شكله في الـ cone mode (الافتراضي، و [[core.sparseCheckoutCone]] = [[true]]): كل الملفات في أول الريبو، ومن كل فولدر في الطريق ملفاته المباشرة، والفولدرات اللي اخترتها كاملة.

~~~text git -C sp sparse-checkout set 'apps/web/*.bin'
fatal: specify directories rather than patterns.  If your directory really has any of '*?[]\' in it, pass --skip-checks
~~~

الـ cone mode فولدرات بس، وده اللي بيخليه سريع في ريبوهات فيها ملايين ملف. لو محتاج patterns فيه [[--no-cone]]، بس الوثائق بتقول إنه أبطأ ومش منصوح بيه.

و [[git sparse-checkout disable]] بيرجّع كل حاجة (والحجم بقى 320K لأن محتوى [[apps/web]] نزل).

---

## ٦. تختار إيه؟

| الحالة | الأنسب |
|---|---|
| CI بيبني ويختبر آخر commit بس | [[--depth 1]] (الافتراضي في [[actions/checkout]]) |
| CI محتاج tags أو changelog أو مقارنة بـ main | [[fetch-depth: 0]] أو [[--filter=blob:none]] |
| جهازك، ريبو تاريخه تقيل (ملفات كبيرة اتغيّرت كتير) | [[--filter=blob:none]]: التاريخ كامل وخفيف |
| monorepo وانت شغّال في جزء واحد | [[--filter=blob:none --sparse]] و [[sparse-checkout set]] |
| عايز الملفات بس من غير git خالص | [[git archive]] أو [[--depth 1]] وامسح [[.git]] |

وخد بالك: الـ shallow clone **مش** حل لريبو بقى تقيل عشان حد رفع ملف 2GB زمان: ده بيتحل بـ Git LFS (درس «submodule و lfs») أو بإعادة كتابة التاريخ.

---

## على PowerShell

نفس أوامر git بالظبط. بس الـ URL المحلي: [[file:///C:/lab/gitteam/sh/origin.git]] (تلات [[/]] و [[/]] مش [[\]])، والحجم بـ [[(Get-ChildItem -Recurse -File .git | Measure-Object Length -Sum).Sum]] بدل [[du]].`,
          ref: [
            { t: R`git-clone: --depth و --filter و --sparse`, url: "https://git-scm.com/docs/git-clone" },
            { t: R`git-sparse-checkout`, url: "https://git-scm.com/docs/git-sparse-checkout" },
            { t: R`git-fetch: --deepen و --unshallow`, url: "https://git-scm.com/docs/git-fetch" },
            { t: R`partial clone من جوه`, url: "https://git-scm.com/docs/partial-clone" },
          ],
          pre: ["git/git init / clone", "git/git remote / push / pull", { to: "git/A..B و A...B و merge-base", why: R`الـ shallow clone بيكسر [[merge-base]]، فلازم تبقى عارف هو إيه` }],
          deep: {
            why: R`ريبوهات الشركات بتكبر بسرعة: ملفات build اترفعت بالغلط، وصور، و monorepo فيه ٥٠ مشروع. clone كامل في كل CI job بيضيّع دقايق ومساحة، و clone كامل على لابتوب لفولدر واحد بتشتغل فيه مالوش لازمة. الطرق التلاتة بتخليك تدفع بس تمن اللي بتستخدمه.`,
            how: R`الـ shallow clone بيكتب الهاشات اللي التاريخ مقطوع عندها في [[.git/shallow]]، وأي أمر بيمشي في الـ parents بيقف عندها كأنها أول commit. الـ partial clone بيطلب من السيرفر (protocol v2) pack من غير blobs، وبيعلّم الـ remote إنه [[promisor]]: أي object ناقص git بيطلبه لوحده وقت الحاجة. و sparse-checkout بيأثر على الـ working tree والـ index بس: الملفات اللي برة الـ cone بتتعلم [[skip-worktree]] في الـ index، فالـ commit بيحتفظ بيهم من غير ما يبقوا على الديسك. والتلاتة ممكن يتجمعوا.`,
            when: R`[[--depth 1]] في CI وأي سكربت deploy بيحتاج آخر نسخة بس. و [[--filter=blob:none]] على جهازك في ريبو تقيل، لأنه بيسيب [[log]] و [[blame]] و [[describe]] شغّالين. و sparse-checkout في monorepo. ولما خطوة في CI محتاجة التاريخ (tags، changelog، diff مع main) زوّد العمق للخطوة دي بس.`,
            mistakes: R`[[--depth]] على مسار محلي فيتجاهل وانت فاكره اشتغل. وتنسى إن [[--depth]] بيجيب branch واحد فتدوّر على branch مش موجود. و [[git describe]] أو [[A...B]] في CI shallow فيقع بـ [[No names found]] أو [[no merge base]]. و [[git push]] من shallow clone لريبو تاني فاضي (بيترفض لأن التاريخ ناقص). و partial clone وانت هتشتغل من غير نت. و patterns في cone mode. وتفتكر إن [[sparse-checkout]] بيقلل حجم [[.git]] لوحده (من غير [[--filter]] كل الـ objects بتنزل برضه).`
          },
          sol: R`في المعمل: [[full: 5.9M]] و [[shallow: 274K]]، و [[git describe --tags]] في الـ shallow طبع [[fatal: No names found, cannot describe anything.]]. والحل [[git fetch --unshallow]] وبعده [[v2.0.0-5-g...]] (الهاش بتاعك). و [[--filter=blob:none]] بعد [[uploadpack.allowFilter true]] حوالي 300K و [[rev-list --count]] = 30، و [[--sparse]] مع [[set apps/api]] حوالي 110K.

الأحجام ممكن تختلف شوية عندك (الضغط والـ filesystem)، بس النسبة نفسها. اتجرّب على Git Bash (Git 2.56) في ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تشغّل: كل واحد من دول بيقص إيه (التاريخ ولا محتوى الملفات القديمة ولا الفولدرات): [[--depth 1]]، و [[--filter=blob:none]]، و [[sparse-checkout set apps/api]]، و [[--single-branch]]؟`, done: R`كتبت: التاريخ، ومحتوى الملفات القديمة، والفولدرات على الديسك، و branches تانية. وقلت إن [[--depth]] بيعمل [[--single-branch]] ضمنيًا.`, sol: R`## الإجابة

| الخيار | بيقص إيه | اللي فاضل عندك |
|---|---|---|
| [[--depth 1]] | **التاريخ**: الـ commits القديمة كلها | آخر commit بملفاته كاملة، و branch واحد |
| [[--filter=blob:none]] | **محتوى الملفات القديمة** | كل الـ commits والـ trees، والمحتوى القديم بينزل لما تطلبه |
| [[sparse-checkout set apps/api]] | **الفولدرات على الديسك** | التاريخ كامل، بس الشغل ظاهر فيه [[apps/api]] والملفات اللي في أول الريبو |
| [[--single-branch]] | **الـ branches التانية** | تاريخ branch واحد كامل |

[[--depth]] بيشغّل [[--single-branch]] ضمنيًا. لو عايز كل الـ branches بعمق ١: [[--depth 1 --no-single-branch]].

## الفرق اللي بيتلخبط فيه الناس

[[--filter]] بيقلّل **اللي بينزل من الشبكة**، و [[sparse-checkout]] بيقلّل **اللي بيتكتب على الديسك**. لوحده، sparse-checkout بعد clone عادي مبيوفّرش ميجا واحدة من [[.git]]. مع بعض ([[--filter=blob:none --sparse]]) بيوفّروا في الاتنين: محتوى الفولدرات اللي مش محتاجها مبينزلش أصلًا.` },
            { lvl: 'تطبيق', t: R`قارن وقيس: على ريبو المعمل قيس الوقت والحجم لأربع طرق ([[time git clone ...]] و [[du -sh .git]]): عادي، و [[--depth 1]]، و [[--filter=blob:none]]، و [[--filter=blob:none --sparse]] بعد [[set apps/api]]. واعمل جدول.`, done: R`الجدول فيه ٤ صفوف بالحجم والوقت، والـ shallow والـ sparse الأصغر، والعادي حوالي 6MB، وكتبت جملة: أنهي واحد هتختاره لـ CI وأنهي لجهازك وليه.`, sol: R`## الأوامر

~~~bash
U="file://$PWD/mono"                 # file:// مهم: من غيره git بينسخ الملفات ويتجاهل --depth
time git clone -q "$U" full
time git clone -q --depth 1 "$U" shallow
time git clone -q --filter=blob:none "$U" partial
time git clone -q --filter=blob:none --sparse "$U" sparse && git -C sparse sparse-checkout set apps/api
du -sk full/.git shallow/.git partial/.git sparse/.git
~~~

## الجدول

| الطريقة | حجم [[.git]] على ويندوز | الوقت على ويندوز | على Ubuntu | الـ commits |
|---|---|---|---|---|
| عادي | 5964K | 2.1s | 6068K في 0.38s | 30 |
| [[--depth 1]] | 274K | 0.4s | 384K في 0.05s | 1 |
| [[--filter=blob:none]] | 302K | 0.7s | 412K في 0.10s | 30 |
| [[--filter=blob:none --sparse]] و [[set apps/api]] | 109K | 0.7s | 228K في 0.10s | 30 |

(الوقت بيتغيّر من تشغيلة للتانية، والحجم ثابت تقريبًا. وفرق الـ 100K بين النظامين ملفات الـ hooks الجاهزة اللي git بيحطها.)

## ليه العادي ٦ ميجا والباقي مش كده

المعمل فيه ملف 200KB **بيتغيّر كله** في كل commit، و ٣٠ commit × ٢٠٠KB ≈ ٦MB. العادي بياخد الـ ٣٠ نسخة. التلاتة التانيين بياخدوا نسخة واحدة، والـ sparse مبياخدش ولا واحدة لأن الملف مش في [[apps/api]].

## أختار إيه

- **CI بيبني ويختبر بس:** [[--depth 1]]. أسرع واحد، والفولدر بيتمسح بعدها فالتاريخ الناقص مش مشكلة.
- **جهازي:** [[--filter=blob:none]]، ومعاه [[--sparse]] لو الريبو monorepo. الـ ٣٠ commit موجودين، فـ [[log]] و [[merge-base]] و [[describe]] شغّالين عادي.` },
            { lvl: 'تطبيق', t: R`صلّح الـ CI البايظ ده: خطوة بتعمل [[git clone --depth 1 "$URL" app && cd app && git describe --tags > VERSION]] وبتقع. اكتب ٣ طرق تصلّحها، وجرّب كل واحدة على المعمل، وقول أنهي أخف.`, done: R`الطرق: [[--unshallow]] بعد الـ clone، و clone بـ [[--filter=blob:none]] بدل [[--depth]]، و [[git fetch --depth=1 origin "refs/tags/*:refs/tags/*"]] مع حساب الرقم بطريقة تانية. التلاتة اشتغلوا (أو كتبت ليه التالتة بتدّي tag من غير عدد الـ commits)، واخترت [[--filter=blob:none]] بالحجم.`, sol: R`## العطل

~~~text git clone -q --depth 1 "$URL" app && cd app && git describe --tags > VERSION
fatal: No names found, cannot describe anything.
~~~

[[describe]] بيمشي من HEAD لورا لحد ما يلاقي tag. هنا مفيش ورا، ومفيش tags نزلت.

## التلات طرق

~~~bash الأولى: كمّل التاريخ
git clone -q --depth 1 "$URL" app && cd app
git fetch -q --unshallow
git describe --tags                                  # v2.0.0-5-g6b948fa
~~~

~~~bash التانية: التاريخ من غير المحتوى القديم
git clone -q --filter=blob:none "$URL" app && cd app
git describe --tags                                  # v2.0.0-5-g6b948fa
~~~

~~~bash التالتة: الـ tags بس
git clone -q --depth 1 "$URL" app && cd app
git fetch -q --depth=1 origin "refs/tags/*:refs/tags/*"
git tag --sort=-v:refname | head -n 1                # v2.0.0
~~~

## المقارنة

| الطريقة | [[describe]] | حجم [[.git]] |
|---|---|---|
| [[--unshallow]] | [[v2.0.0-5-g6b948fa]] | 5972K (كأنك معملتش shallow) |
| [[--filter=blob:none]] | [[v2.0.0-5-g6b948fa]] | **302K** |
| الـ tags بعمق ١ | بيقع: [[No tags can describe '6b948fa…']] | 689K |

**التالتة مبتصلّحش [[describe]]:** الـ tags نزلت، بس السلسلة بينها وبين HEAD مقطوعة، فـ git مش عارف إن HEAD بعد [[v2.0.0]] بـ ٥ commits. بتديك اسم آخر tag بس، ومن غير عدد الـ commits. ينفع تكتب بيها [[v2.0.0+g$(git rev-parse --short HEAD)]] لو ده كفاية.

**اختياري: التانية.** الرقم الصح بـ ٥٪ من الحجم. ولو الخطوة محتاجة الرقم بس ومش الملفات: زوّد [[--no-checkout]] وهينزل 100K.

## في GitHub Actions

[[actions/checkout]] بياخد [[fetch-depth: 0]] (زي الأولى)، ومعاها [[filter: blob:none]] بتبقى زي التانية.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: في shallow clone بعمق ١ من غير [[--no-single-branch]]، توقّع ناتج: [[git branch -r]]، و [[git log --oneline | wc -l]]، و [[git switch feature/pay]]. وبعدين نفّذ.`, done: R`توقعت: [[origin/main]] بس، و [[1]]، و [[switch]] بيقول إنه مش لاقي [[feature/pay]] (رسالة [[invalid reference]])، والنتيجة طابقت، وبعد [[remote set-branches origin '*']] و [[fetch]] الـ switch اشتغل.`, sol: R`## الناتج

~~~text git branch -r
  origin/HEAD -> origin/main
  origin/main
~~~

~~~text git log --oneline | wc -l
1
~~~

~~~text git switch feature/pay
fatal: invalid reference: feature/pay
~~~

## ليه

[[--depth 1]] شغّل [[--single-branch]]، وده مش بس مجابش الـ branches التانية. ده **كتب في الإعدادات** إنه يجيب main بس:

~~~text git config remote.origin.fetch
+refs/heads/main:refs/remotes/origin/main
~~~

فحتى [[git fetch]] بعدها مش هيجيب [[feature/pay]]. و [[git switch]] بيدوّر على branch محلي أو على [[origin/feature/pay]]، ومفيش ده ولا ده.

## التصليح

~~~bash
git remote set-branches origin '*'     # رجّع الإعداد لكل الـ branches
git fetch -q
git switch feature/pay
~~~

~~~text الناتج
Switched to a new branch 'feature/pay'
branch 'feature/pay' set up to track 'origin/feature/pay'.
~~~

[[set-branches]] غيّر السطر اللي في الإعدادات لـ [[+refs/heads/*:refs/remotes/origin/*]]، و [[fetch]] جاب الباقي بنفس العمق. ولو عايز branch واحد بس زيادة: [[git remote set-branches --add origin feature/pay]].` },
            { lvl: 'تحدي', t: R`ابني [[changed-in-pr.sh <base-branch>]] بيطبع الملفات اللي اتغيّرت في الـ branch الحالي مقارنة بالـ base، ويشتغل صح حتى في shallow clone: لو [[git merge-base]] فشل، يعمل [[git fetch --deepen 50]] ويحاول تاني، لحد ٥ مرات، وبعدين [[--unshallow]].`, done: R`على clone بعمق ١ فيه [[fix/old]] (اتفرع قبل main بـ ١٠) بيطبع [[apps/api/fix.js]] بس، وبيطبع على stderr كام مرة عمل deepen، وعلى clone كامل مبيعملش fetch خالص.`, sol: R`## الكود

~~~bash changed-in-pr.sh
#!/bin/sh
# changed-in-pr.sh BASE: الملفات اللي الـ branch الحالي غيّرها من ساعة ما اتفرع من BASE، حتى في shallow clone
set -eu
base=$__{1:?usage: changed-in-pr.sh BASE} step=$__{STEP:-50} n=0
ref=refs/remotes/origin/$base
want="+refs/heads/$base:$ref"                              # الـ shallow clone مبيجيبش الـ base لوحده
here=$(git rev-parse HEAD)

more() { git fetch -q "$@" origin "$want"; git fetch -q "$@" origin "$here"; }   # كل طرف لوحده

git rev-parse -q --verify "$ref" >/dev/null || git fetch -q --depth 1 origin "$want"
until git merge-base "$ref" HEAD >/dev/null; do
  [ "$(git rev-parse --is-shallow-repository)" = true ] || { echo "no common history with $base" >&2; exit 1; }
  n=$((n + 1))
  if [ "$n" -le 5 ]; then more --deepen "$step"; else git fetch -q --unshallow origin "$want"; fi
done
[ "$n" = 0 ] || echo "deepened $n time(s), $(git rev-list --count HEAD) commits here now" >&2
git -c core.quotePath=false diff --name-only "$ref...HEAD"
~~~

## الشرح

- **[[want="+refs/heads/$base:$ref"]]:** «هات [[main]] من السيرفر وحطه في [[origin/main]]». لازم نكتبه صريح، لأن الـ shallow clone إعداداته بتجيب الـ branch بتاعه بس. من غيره [[git diff origin/main...HEAD]] بيقع بـ [[unknown revision]].
- **[[until git merge-base …]]:** [[merge-base]] بيطبع الـ commit اللي الاتنين اتفرعوا منه، وبيرجّع ١ لو مش عندك. فاللوب معناه «كمّل لحد ما نقطة التفرّع تنزل».
- **[[--deepen]]:** زوّد الـ عدد ده من الـ commits على اللي عندك. [[--depth 50]] معناه «٥٠ من آخر الـ branch»، و [[--deepen 50]] معناه «٥٠ كمان تحت اللي معايا».
- **[[--is-shallow-repository]] جوه اللوب:** لو التاريخ بقى كامل ولسه مفيش أصل مشترك، يبقى الاتنين مالهمش علاقة. من غير السطر ده اللوب مش هيخلص.
- **[[diff A...B]] بـ ٣ نقط:** من نقطة التفرّع لـ B، يعني شغل الـ branch بس مش اللي زاد على main من ساعتها.

## الناتج

| التشغيل | stderr | stdout |
|---|---|---|
| shallow بعمق ١ | [[deepened 1 time(s), 21 commits here now]] | [[apps/api/fix.js]] |
| نفسه بـ [[STEP=3]] | [[deepened 4 time(s)]] على ويندوز، و [[2]] على Ubuntu | [[apps/api/fix.js]] |
| التشغيلة اللي بعدها على نفس الفولدر | مفيش | [[apps/api/fix.js]] |
| clone كامل | مفيش، و [[GIT_TRACE=1]] بيأكد إن عدد الـ fetch صفر | [[apps/api/fix.js]] |

الرسالة على **stderr** عشان [[files=$(changed-in-pr.sh main)]] ياخد أسماء الملفات بس.

## الفخ اللي اتقابل: [[--deepen]] مش بيتصرف زي بعضه

أول نسخة كانت بتجيب الطرفين في [[fetch]] واحد. على Git 2.43 الطرفين نزلوا أعمق مع بعض، وعلى Git 2.56 **طرف واحد** بس اتعمّق كل مرة والتاني فضل على ١، فكل التشغيلات وصلت لـ [[--unshallow]]. الحل: [[more()]] بتعمل [[fetch]] لكل طرف لوحده. عشان كده عدد المرات مختلف بين النظامين، والنتيجة واحدة.` },
            { lvl: 'تحدي', t: R`دوّر بنفسك: من [[git help clone]] و [[git help sparse-checkout]]: إيه الفرق بين [[--filter=blob:none]] و [[--filter=tree:0]]؟ وإيه اللي [[git sparse-checkout reapply]] بيعمله؟ جرّب الاتنين على المعمل.`, done: R`كتبت إن [[tree:0]] كمان مبينزّلش الـ trees القديمة (أخف بس [[git log -- path]] بيبقى أبطأ لأنه بينزّل trees)، وجرّبته وقست الحجم، وإن [[reapply]] بيطبّق القواعد تاني على الملفات بعد merge أو تغيير يدوي.`, sol: R`## [[blob:none]] ولا [[tree:0]]

- [[--filter=blob:none]]: كل الـ commits وكل الـ trees (أسامي الملفات في كل commit)، ومن غير محتوى الملفات القديمة.
- [[--filter=tree:0]]: كل الـ commits بس. لا trees ولا محتوى، غير بتوع آخر commit اللي الـ checkout احتاجه.

| على ريبو المعمل | [[blob:none]] | [[tree:0]] |
|---|---|---|
| حجم [[.git]] بعد الـ clone | 302K | 293K |
| عدد الـ trees اللي نزلت | 156 | 5 |
| مرات الاتصال بالسيرفر في [[git log -- docs/guide.md]] | 0 | **29** |
| الحجم بعد الأمر ده | 302K | 527K |

عشان git يعرف «الـ commit ده غيّر الملف ولا لأ» لازم يقارن trees. مع [[tree:0]] الـ trees مش موجودة، فبيروح يجيبها **commit ورا commit**. على سيرفر بعيد كل مرة فيهم مشوار شبكة، والتوفير كان ٩K بس. فهو مناسب لـ CI بيبني آخر commit ويمشي، مش لجهاز بتشتغل عليه كل يوم.

(المعدود بـ [[GIT_TRACE=1 git log --oneline -- docs/guide.md 2>&1 | grep -c "built-in: git fetch"]].)

## [[git sparse-checkout reapply]]

بيطبّق القواعد تاني على الفولدر، من غير ما يغيّر القواعد. بتحتاجه لما ملف برة القواعد يظهر: بعد merge أو rebase فيه conflict، أو لما تكتبه بإيدك.

~~~bash ملف رجع بنفس محتواه
git show HEAD:docs/guide.md > docs/guide.md      # docs مش في القواعد
git sparse-checkout reapply
ls                                               # apps بس: docs اختفى
~~~

ولو الملف **متعدّل** مش بيمسحه:

~~~text echo mine > docs/guide.md; git sparse-checkout reapply
warning: The following paths are not up to date and were left despite sparse patterns:
	docs/guide.md

After fixing the above paths, you may want to run $__btgit sparse-checkout reapply$__bt.
~~~

يعني شغلك آمن: بيشيل اللي git يقدر يرجّعه بس. اعمل commit أو [[git restore docs/guide.md]]، وشغّله تاني.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
git init -q -b main work && cd work
mkdir -p apps/web apps/api docs
for i in 1 2 3 4 5 6; do echo "v$i" > apps/api/server.js; echo "w$i" > apps/web/app.js; echo "d$i" > docs/guide.md; git add -A; git commit -qm "release $i"; [ $i = 2 ] && git tag v1.0.0; done
cd .. && git clone -q --bare work origin.git
git -C origin.git config uploadpack.allowFilter true
U="file://$(pwd)/origin.git"
git clone -q --depth 1 "$U" shallow
echo "shallow=$(git -C shallow rev-parse --is-shallow-repository) count=$(git -C shallow rev-list --count HEAD)"
git -C shallow describe --tags 2>&1 | head -1
git -C shallow fetch -q --unshallow
echo "after: $(git -C shallow describe --tags) count=$(git -C shallow rev-list --count HEAD)"
git clone -q --filter=blob:none --sparse "$U" sp
git -C sp sparse-checkout set apps/api
echo "dirs: $(ls sp/apps) list=$(git -C sp sparse-checkout list)"
echo "tracked=$(git -C sp ls-files | wc -l | tr -d ' ')"`, expect: [R`shallow=true count=1`, R`No names found`, R`after: v1.0.0-4-g`, R`count=6`, R`dirs: api list=apps/api`, R`tracked=3`] },
          ],
        },
        {
          cmd: "branch protection و CODEOWNERS",
          title: "محدش يكتب على main مباشرة: branch protection و CODEOWNERS على GitHub، ونفس الفكرة على ريبو bare بتاعك",
          learn: R`تعرف الحماية بتمنع إيه بالظبط وبتتكسر إزاي، وتعرف صاحب كل ملف من CODEOWNERS، وتعمل حماية حقيقية على سيرفر git بتاعك بـ [[receive.*]] و [[pre-receive]].`,
          out: R`[[git push origin main]] بيطلّع [[(pre-receive hook declined)]]، و [[git push --force]] بيطلّع [[(non-fast-forward)]]، و push لـ branch بيعدّي.`,
          desc: R`الـ hooks على جهازك بيتخطوا بـ [[--no-verify]]. الحماية الحقيقية لازم تبقى **على السيرفر** اللي بيستقبل الـ push. على GitHub ده اسمه branch protection (أو rulesets، الأحدث): قواعد على main زي «لازم PR»، و «لازم approval»، و «لازم الـ CI يعدّي»، و «ممنوع force push»، و «ممنوع المسح». و CODEOWNERS ملف بيقول كل مسار مين صاحبه، فـ GitHub يطلب مراجعته أوتوماتيك، ولو القاعدة «Require review from Code Owners» شغّالة يبقى لازم موافقته.

ومن غير GitHub (ريبو bare على سيرفرك، أو Gitea و GitLab بنفس الفكرة) الحماية دي بتتعمل بإعدادات [[receive.denyNonFastForwards]] و [[receive.denyDeletes]] و hook اسمه [[pre-receive]] بيرفض أي push على main. ودي اتجرّبت كلها في المعمل. أما شاشات GitHub ورسايله فمن وثائق GitHub الرسمية، لأنها محتاجة ريبو حقيقي على حساب.`,
          example: R`cat .github/CODEOWNERS
python owners.py .github/CODEOWNERS
git -C hub.git config receive.denyNonFastForwards true
git -C hub.git config receive.denyDeletes true
git push --force origin main
git push origin main
git push origin HEAD:fix/v2
gh ruleset check main`,
          lines: [
            R`بيعرض ملف CODEOWNERS: كل سطر مسار (بقواعد شبه [[.gitignore]]) وبعده أصحابه ([[@user]] أو [[@org/team]]).`,
            R`سكربت صغير في المعمل بيطبع صاحب كل ملف بنفس قاعدة GitHub: **آخر سطر بيطابق هو اللي بيكسب**. مفيد عشان تتأكد من الملف قبل ما ترفعه.`,
            R`على الريبو اللي على السيرفر (bare): ارفض أي push بيمسح commits من التاريخ (force push).`,
            R`وارفض مسح أي branch أو tag عن طريق push.`,
            R`تجربة: force push بعد [[--amend]]. السيرفر بيرفض والرسالة فيها [[(non-fast-forward)]].`,
            R`push عادي على main بعد ما حطينا [[pre-receive]]: بيترفض برسالة الـ hook، و [[(pre-receive hook declined)]].`,
            R`نفس الـ commit على branch جديد بيعدّي. ده شكل «افتح PR» على أي سيرفر.`,
            R`بـ GitHub CLI: بيطبع القواعد اللي بتنطبق على main في الريبو الحالي (من وثائق [[gh]]، محتاج ريبو على GitHub).`,
          ],
          try: R`ابني المعمل اللي في الشرح: [[hub.git]] bare، و clone اسمه [[ali]]. فعّل [[receive.denyNonFastForwards]] وجرّب [[push --force]]، وبعدين حط الـ [[pre-receive]] وجرّب push على main و push على [[fix/v2]]. وفي ريبو تاني اعمل ملف CODEOWNERS وشغّل [[owners.py]] عليه.`,
          teach: R`## العَرَض اللي بيخلّيك تحتاج ده

حد عمل [[git push --force]] على main بعد rebase، و ٣ commits بتوع زمايله اختفوا. أو حد عدّل ملف الـ payments من غير ما فريق الـ payments يشوفه. أو PR اتدمج والـ CI أحمر. كل ده بيتمنع بقواعد على السيرفر، مش بـ «خلي بالك».

---

## ١. على GitHub: branch protection و rulesets (من الوثائق)

من Settings ثم Branches (القديمة) أو Rules ثم Rulesets (الأحدث). أهم القواعد لـ main:

| القاعدة | بتمنع إيه |
|---|---|
| Require a pull request before merging | أي [[git push origin main]] مباشر. لازم يدخل من PR |
| Required approvals (رقم) | دمج PR من غير موافقة عدد معين من الناس |
| Dismiss stale approvals | إن حد ياخد approval وبعدين يزوّد commits من غير مراجعة |
| Require review from Code Owners | دمج PR بيلمس ملف ليه صاحب في CODEOWNERS من غير موافقته |
| Require status checks to pass | دمج PR والـ CI بتاعه أحمر أو لسه شغّال |
| Require branches to be up to date | دمج PR مبني على main قديم |
| Require linear history | merge commits (لازم squash أو rebase) |
| Block force pushes | [[--force]] على الـ branch ده |
| Restrict deletions | مسح الـ branch |

ولما حد يعمل push مباشر على branch محمي، الرسالة (من وثائق GitHub) شكلها:

~~~text الناتج (من الوثائق)
remote: error: GH006: Protected branch update failed for refs/heads/main.
remote: error: Changes must be made through a pull request.
 ! [remote rejected] main -> main (protected branch hook declined)
~~~

ومع الـ rulesets الكود [[GH013]] و [[Repository rule violations found for refs/heads/main]]. لاحظ [[hook declined]]: GitHub من جوه بيعمل نفس اللي هنعمله تحت بـ [[pre-receive]].

والاتنين ممكن يشتغلوا مع بعض على نفس الـ branch: القواعد بتتجمع، ولو نفس القاعدة مكتوبة برقمين (approval واحد هنا واتنين هناك) **الأشد** هو اللي بيمشي. وميزة الـ rulesets إن أي حد عنده read يقدر يشوفها، وتقدر توقّفها مؤقتًا من غير ما تمسحها.

ومن الترمنال: [[gh ruleset list]] و [[gh ruleset check main]] بيطبعوا القواعد. ولو انت لوحدك في الريبو و «Required approvals» = ١، هتقفل على نفسك لأن GitHub مبيسمحش تعمل approve لـ PR بتاعك (تفاصيل في درس «CODEOWNERS و rulesets» في تاب هندسة البرمجيات).

---

## ٢. CODEOWNERS: مين صاحب إيه

الملف في [[.github/CODEOWNERS]] أو أول الريبو أو [[docs/CODEOWNERS]] (GitHub بياخد أول واحد يلاقيه بالترتيب ده):

~~~text .github/CODEOWNERS
# العام الأول، والخاص بعده: آخر سطر بيطابق هو اللي بيكسب
*                    @acme-co/web
/src/payments/       @acme-co/payments @mona
/prisma/migrations/  @acme-co/backend
*.md                 @acme-co/docs
/package.json
~~~

- [[*]]: كل حاجة، لفريق [[web]]. لازم يبقى **الأول**، لأن لو جه في الآخر هيكسب على كل اللي قبله.
- [[/src/payments/]]: [[/]] في الأول = من أول الريبو، و [[/]] في الآخر = الفولدر بكل اللي جواه.
- [[*.md]]: أي ملف [[.md]] في أي مكان.
- [[/package.json]] من غير أصحاب: معناها «الملف ده ملوش صاحب» (حتى لو [[*]] فوق).

### اتأكد من الملف قبل ما ترفعه

GitHub بيعلّم الأخطاء في صفحة الملف، بس محتاج تعرف قبلها «الـ PR ده هيروح لمين». سكربت صغير بنفس قاعدة آخر سطر (نسخة مبسطة: بيفهم [[/]] في الأول والآخر و [[*]]، مش كل قواعد gitignore):

~~~python owners.py
import fnmatch, subprocess, sys

def match(pat, path):
    anchored = pat.startswith("/")
    pat = pat.lstrip("/")
    if pat.endswith("/"):                     # فولدر: كل اللي جواه
        return path.startswith(pat) if anchored else ("/" + pat) in "/" + path
    if "/" not in pat:                         # اسم أو *.md: في أي مكان
        return fnmatch.fnmatch(path.rsplit("/", 1)[-1], pat)
    return fnmatch.fnmatch(path, pat)

rules = []
for line in open(sys.argv[1], encoding="utf-8"):
    line = line.split("#", 1)[0].split()
    if line:
        rules.append((line[0], line[1:]))

files = subprocess.run(["git", "ls-files", "--others", "--cached", "--exclude-standard"],
                       capture_output=True, text=True).stdout.split()
for f in sorted(files):
    owners = None
    for pat, who in rules:                     # آخر واحد بيطابق بيكسب
        if match(pat, f):
            owners = who
    print(f"{f:32} {' '.join(owners) if owners else '(no owner)'}")
~~~

~~~text python owners.py .github/CODEOWNERS
.github/CODEOWNERS               @acme-co/web
.github/workflows.yml            @acme-co/web
docs/setup.md                    @acme-co/docs
package.json                     (no owner)
prisma/migrations/001.sql        @acme-co/backend
src/cart/cart.js                 @acme-co/web
src/payments/README.md           @acme-co/docs
src/payments/charge.js           @acme-co/payments @mona
~~~

بص على [[src/payments/README.md]]: راح لـ [[@acme-co/docs]] مش لفريق الـ payments، لأن [[*.md]] جه **بعد** [[/src/payments/]]. ده غالبًا مش اللي كاتب الملف كان عايزه، والسكربت مسكه قبل أي PR.

قواعد من وثائق GitHub لازم تعرفها:
- الأصحاب لازم يبقى عندهم صلاحية write على الريبو، وإلا السطر بيتجاهَل.
- [[!]] (النفي) و [[[a-z]]] مش مدعومين في CODEOWNERS، مع إنهم شغّالين في [[.gitignore]].
- CODEOWNERS لوحده **بيطلب** المراجعة بس. اللي **بيفرضها** قاعدة «Require review from Code Owners».
- GitHub بيقرا الملف من الـ **base branch** مش من الـ branch بتاع الـ PR، فتعديله جوه PR مبيغيّرش مراجعين نفس الـ PR.
- الملف نفسه ليه صاحب ([[@acme-co/web]] هنا)، وده مهم: اللي يقدر يعدّل CODEOWNERS يقدر يشيل نفسه من أي حماية.

---

## ٣. نفس الحماية على ريبو bare بتاعك (اتجرّبت)

### المعمل

~~~bash
mkdir -p ~/lab/gitteam/bp && cd ~/lab/gitteam/bp
git init -q --bare -b main hub.git
git clone -q hub.git ali && cd ali
echo v1 > app.js && git add . && git commit -qm "feat: v1" && git push -q origin main
cd ..
~~~

### ممنوع force push وممنوع المسح

~~~bash
git -C hub.git config receive.denyNonFastForwards true
git -C hub.git config receive.denyDeletes true
cd ali && git commit -q --amend -m "feat: v1 (edited)"
git push --force origin main
git push origin --delete main
~~~

~~~text الناتج
remote: error: denying non-fast-forward refs/heads/main (you should pull first)
 ! [remote rejected] main -> main (non-fast-forward)
error: failed to push some refs to '.../hub.git'
remote: error: denying ref deletion for refs/heads/main
 ! [remote rejected] main (deletion prohibited)
~~~

- [[--amend]] عمل commit جديد بهاش جديد مكان القديم، فالـ push محتاج يشيل commit من التاريخ اللي على السيرفر = non-fast-forward.
- [[--force]] على جهازك بيقول «ابعت حتى لو هتمسح»، بس السيرفر هو اللي بيقرر. ده الفرق بين القاعدة على السيرفر والـ hook على جهازك.
- [[remote:]] في أول السطر = الكلام ده جاي من السيرفر.

### ممنوع push مباشر على main: [[pre-receive]]

على السيرفر، git بيشغّل [[hooks/pre-receive]] قبل ما يقبل أي حاجة، وبيدّيله على الـ stdin سطر لكل ref: [[old new ref]]:

~~~bash
cat > hub.git/hooks/pre-receive <<'EOF'
#!/bin/sh
while read old new ref; do
  if [ "$ref" = "refs/heads/main" ]; then
    echo "main محمي: افتح PR من branch" >&2
    exit 1
  fi
done
exit 0
EOF
chmod +x hub.git/hooks/pre-receive
~~~

~~~text git push origin main (بعد commit جديد)
remote: main محمي: افتح PR من branch
 ! [remote rejected] main -> main (pre-receive hook declined)
error: failed to push some refs to '.../hub.git'
~~~

و [[git push origin HEAD:fix/v2]] عدّى. والـ [[pre-receive]] ده **مبيتخطاش** بـ [[--no-verify]]، لأنه مش على جهاز اللي بيعمل push.

- لو أي سطر في الـ stdin اترفض، الـ push **كله** بيترفض (ولو بتبعت ٣ branches مع بعض).
- فيه كمان [[update]]: بيتشغّل مرة لكل ref لوحده، فتقدر ترفض واحد وتقبل الباقي.
- و [[post-receive]] بعد القبول: مكان الـ deploy أو الإشعار، ومبيقدرش يرفض.

وفي [[pre-receive]] حقيقي بتسمح لحد معين (bot الـ release مثلًا): متغيّر السيرفر بيحطه من [[authorized_keys]] لكل مفتاح ([[command="..."]]). أما [[git push -o]] و [[GIT_PUSH_OPTIONS]] (محتاجين [[receive.advertisePushOptions]]) فاللي بيعمل push هو اللي بيكتبهم، فينفعوا كملاحظة مش كإثبات هوية.

---

## ٤. الحماية بتتكسر إزاي (عشان متتفاجئش)

| الثغرة | الحل |
|---|---|
| الأدمن مسموحله يتخطى (bypass) | قاعدة «Do not allow bypassing» أو bypass لـ bot بس |
| اسم الـ check اتغيّر في الـ workflow، فالـ PR مستني check عمره ما هييجي | راجع الـ required checks بعد أي تغيير في أسماء الـ jobs |
| CODEOWNERS لـ [[*]] في الآخر | العام الأول دايمًا، وشغّل [[owners.py]] |
| حد يعدّل CODEOWNERS نفسه في PR | الملف ليه صاحب، و «Require review from Code Owners» |
| التاج مش محمي | rulesets على [[refs/tags/v*]] كمان |
| الحماية على GitHub بس، وفيه mirror تاني بيتعمله push | نفس القواعد على كل سيرفر |

---

## الخلاصة

| عايز تمنع | على GitHub | على ريبو bare بتاعك |
|---|---|---|
| force push | Block force pushes | [[receive.denyNonFastForwards]] |
| مسح الـ branch | Restrict deletions | [[receive.denyDeletes]] |
| push مباشر | Require a pull request | [[pre-receive]] يرفض [[refs/heads/main]] |
| دمج والـ CI أحمر | Require status checks | [[pre-receive]] يشغّل الفحص (أبطأ) |
| مراجعة صاحب الملف | CODEOWNERS و Require review from Code Owners | trailer [[Approved-by:]] يتفحص في [[pre-receive]] |`,
          ref: [
            { t: R`GitHub Docs: About code owners`, url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners" },
            { t: R`GitHub Docs: About protected branches`, url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches" },
            { t: R`GitHub Docs: About rulesets`, url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets" },
            { t: R`GitHub Docs: Available rules for rulesets`, url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets" },
            { t: R`git-receive-pack: pre-receive و update`, url: "https://git-scm.com/docs/git-receive-pack" },
          ],
          pre: [{ to: "git/git hooks", why: R`الفرق بين hook على جهازك و hook على السيرفر هو فكرة الدرس` }, "git/git remote / push / pull", "git/gh pr"],
          deep: {
            why: R`أي قاعدة على جهاز المطوّر (hook، أو [[alias]]، أو «خلي بالك») ممكن تتخطى بالغلط أو عمدًا. الـ branch اللي بيتعمل منه deploy أو release لازم يكون محمي في المكان الوحيد اللي كل push لازم يعدّي عليه: السيرفر. و CODEOWNERS بيحل مشكلة تانية: إن الشخص الصح يشوف التغيير قبل ما يدخل، من غير ما حد يفتكر يضيفه.`,
            how: R`لما تعمل push، الـ client بيبعت للسيرفر لستة «غيّر الـ ref ده من الهاش ده للهاش ده» ومعاها الـ objects. السيرفر قبل ما يحدّث أي ref بيشغّل الفحوصات: [[receive.denyNonFastForwards]] بيتأكد إن الهاش القديم ancestor للجديد، و [[pre-receive]] بياخد كل السطور مرة واحدة ولو خرج بغير صفر مفيش ولا ref بيتحدّث، و [[update]] لكل ref لوحده. والرد بيرجع للـ client كـ [[remote rejected]] مع السبب، وأي حاجة الـ hook كتبها على stdout أو stderr بتظهر عندك قبلها [[remote:]]. و GitHub بيعمل نفس الحكاية من جوه ومعاها بيانات الـ PR والـ checks والـ reviews.`,
            when: R`main وأي branch بيتعمل منه release أو deploy، والـ tags بتاعة الإصدارات. وفي ريبو شخصي على الأقل «Block force pushes» و «Require status checks». و CODEOWNERS لما الريبو فيه أجزاء ليها ناس مسؤولة عنها (payments، و migrations، و workflows، و infrastructure).`,
            mistakes: R`CODEOWNERS فيه [[*]] في الآخر فبيلغي كل اللي قبله. وشخص واحد صاحب كل حاجة فبيبقى bottleneck. و required check باسم قديم فكل الـ PRs واقفة. و bypass للكل «عشان الطوارئ». وتحط الحماية على main وتنسى الـ tags. وتكتب [[pre-receive]] من غير [[chmod +x]] على السيرفر فمبيشتغلش ومبيقولش. وتفتكر إن [[git push --force]] اترفض بسبب جهازك فتدوّر في الإعدادات المحلية، والـ [[remote:]] في أول السطر بيقول إنه السيرفر.`
          },
          sol: R`[[git push --force origin main]]: [[remote: error: denying non-fast-forward refs/heads/main (you should pull first)]] و [[(non-fast-forward)]]. و [[git push origin --delete main]]: [[(deletion prohibited)]]. وبعد الـ [[pre-receive]]: [[remote: main محمي: افتح PR من branch]] و [[(pre-receive hook declined)]]، و [[git push origin HEAD:fix/v2]] بيعدّي. و [[owners.py]] بيطبع [[src/payments/README.md]] لـ [[@acme-co/docs]].

اتجرّب على Git Bash (Git 2.56) و Python 3.14 على ويندوز. شاشات GitHub ورسايل [[GH006]] و [[GH013]] و [[gh ruleset]] من وثائق GitHub الرسمية ومش متجرّبة (محتاجة ريبو على حساب).`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تشغّل: في الملف ده مين صاحب [[src/payments/README.md]] و [[src/payments/charge.js]] و [[docs/api.md]]؟ [[*.md @docs]] ثم [[* @web]] ثم [[/src/payments/ @pay]].`, done: R`كتبت التلاتة [[@pay]] و [[@pay]] و [[@web]]، وقلت ليه: [[*]] جه بعد [[*.md]] فكسب عليه في [[docs/api.md]]، و [[/src/payments/]] آخر واحد فكسب في الاتنين التانيين، وكتبت الترتيب الصح.`, sol: R`## الإجابة

الملف بالترتيب:

~~~text CODEOWNERS
*.md                @docs
*                   @web
/src/payments/      @pay
~~~

| الملف | السطور اللي بتطابق | اللي كسب (آخر واحد) |
|---|---|---|
| [[src/payments/README.md]] | ١ و ٢ و ٣ | [[@pay]] |
| [[src/payments/charge.js]] | ٢ و ٣ | [[@pay]] |
| [[docs/api.md]] | ١ و ٢ | [[@web]] |

القاعدة: **آخر سطر بيطابق**، مش أول واحد ومش الأدق. [[docs/api.md]] راح لـ [[@web]] مع إن [[*.md]] أدق، لأن [[*]] جه بعده وبيطابق كل حاجة. يعني السطر الأول هنا ميّت: مفيش ملف في الدنيا هيوصل لـ [[@docs]].

## الترتيب الصح

~~~text CODEOWNERS
*                   @web
*.md                @docs
/src/payments/      @pay
~~~

من العام للخاص. كده [[docs/api.md]] لـ [[@docs]]، وكل اللي تحت payments لـ [[@pay]] حتى الـ [[.md]]. وده اتأكد بتشغيل [[owners.py]] على الملف.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: على [[hub.git]] بـ [[denyNonFastForwards]]، توقّع إيه اللي هيحصل في كل واحدة: (١) [[git revert HEAD]] و push، (٢) [[git reset --hard HEAD~1]] و [[push --force]]، (٣) [[git push --force-with-lease]] بعد [[--amend]]. وجرّب.`, done: R`توقعت (١) بيعدّي لأن الـ revert commit جديد فوق القديم، و (٢) و (٣) بيترفضوا بـ [[non-fast-forward]] لأن [[--force-with-lease]] بيحمي من الـ overwrite على جهازك بس مش بيتخطى السيرفر، والنتيجة طابقت.`, sol: R`## (١) [[git revert HEAD]] و push: بيعدّي

~~~text git log --oneline
df4f454 Revert "feat: v2"
72d6e14 feat: v2
e39c1f5 feat: v1
~~~

الـ revert commit **جديد فوق** القديم. اللي على السيرفر ([[72d6e14]]) لسه جد للجديد، فده fast-forward ومفيش حاجة اتمسحت.

## (٢) [[git reset --hard HEAD~1]] و [[push --force]]: بيترفض

~~~text الناتج
remote: error: denying non-fast-forward refs/heads/main (you should pull first)
 ! [remote rejected] main -> main (non-fast-forward)
~~~

انت بتطلب من السيرفر يرجّع main لورا، يعني commit هيختفي. [[denyNonFastForwards]] بيقارن: الهاش القديم جد للجديد؟ لأ، فبيرفض.

## (٣) [[--force-with-lease]] بعد [[--amend]]: بيترفض بنفس الرسالة

[[--amend]] عمل commit بديل بهاش جديد، فالقديم مبقاش جد ليه.

[[--force-with-lease]] بيسأل سؤال **تاني خالص**: «main على السيرفر لسه زي آخر مرة عملت fetch؟». أيوه، فالشرط ده عدّى. بعدها السيرفر طبّق قاعدته هو ورفض. يعني:

| | بيحمي مين | القرار فين |
|---|---|---|
| [[--force-with-lease]] | شغل زمايلك من إنك تدوس عليه من غير ما تعرف | في طلبك انت |
| [[denyNonFastForwards]] | التاريخ من أي حد | على السيرفر، ومفيش خيار عندك بيتخطاه |

**الخلاصة:** على branch محمي التراجع بيبقى بـ [[git revert]] دايمًا.` },
            { lvl: 'تطبيق', t: R`ابني [[pre-receive]] بيرفض أي commit جديد رسالته مش Conventional Commits، على أي branch. (لكل سطر [[old new ref]]: الـ commits الجديدة [[git rev-list old..new]]، ولو [[old]] أصفار: [[git rev-list new --not --all]].) ويطبع الهاش والرسالة الغلط.`, done: R`push فيه commit [[updated stuff]] بيترفض و [[remote:]] بيطبع الهاش المختصر والرسالة، و push برسايل سليمة بيعدّي، وأول push لـ branch جديد بيفحص الـ commits الجديدة بس مش التاريخ كله.`, sol: R`## الكود

~~~bash hub.git/hooks/pre-receive
#!/bin/sh
bad=0
while read -r old new ref; do
  case $new in *[!0]*) ;; *) continue ;; esac               # مسح branch: مفيش commits نفحصها
  case $old in
    *[!0]*) commits=$(git rev-list "$old..$new") ;;
    *)      commits=$(git rev-list "$new" --not --all) ;;   # branch جديد: اللي مش على السيرفر أصلًا
  esac
  for c in $commits; do
    git log -1 --format=%s "$c" | grep -qE '^[a-z]+(\([a-z0-9-]+\))?!?: .+' && continue
    echo "رسالة مش على الشكل: $(git log -1 --format='%h %s' "$c")" >&2; bad=1
  done
done
exit $bad
~~~

وبعدها [[chmod +x hub.git/hooks/pre-receive]].

## الشرح

- **[[case $new in *[!0]*]]:** لو الهاش الجديد كله أصفار، ده طلب مسح branch. [[continue]] لأن مفيش commits جديدة (المسح بيتصرف فيه [[receive.denyDeletes]]).
- **branch موجود:** [[old..new]] = اللي زاد في الـ push ده.
- **branch جديد:** [[old]] أصفار، ومينفعش نكتب [[0000..new]]. [[git rev-list "$new" --not --all]] = «كل اللي الجديد واصله، ناقص كل اللي أي ref على السيرفر واصله». فلو الـ branch طالع من main مبيفحصش تاريخ main.
- **[[grep … && continue]]:** سليم؟ كمّل. مش سليم؟ اطبع الهاش والرسالة على stderr، وعلّم [[bad=1]].
- **[[exit $bad]] في الآخر مش [[exit 1]] جوه اللوب:** عشان اللي بيعمل push يشوف **كل** الرسايل الغلط مرة واحدة.

## الناتج

~~~text git push origin main (فيه commit اسمه updated stuff)
remote: رسالة مش على الشكل: 614cdd7 updated stuff
 ! [remote rejected] main -> main (pre-receive hook declined)
~~~

| جرّبت | النتيجة |
|---|---|
| push برسايل سليمة على main | عدّى |
| أول push لـ [[feature/x]] من main، و main فيه commits قديمة رسايلها غلط | عدّى: القديم على السيرفر أصلًا |
| commit اسمه [[WIP]] على [[feature/x]] | اترفض بـ [[رسالة مش على الشكل: 620060f WIP]] |

## خد بالك

[[Revert "feat: v2"]] (اللي [[git revert]] بيكتبها) و [[Merge branch ...]] مش على الشكل، فهيترفضوا. يا تغيّر الرسالة لـ [[revert: feat v2]]، يا تستثنيهم: [[--no-merges]] في الـ [[rev-list]]، وسطر [[case]] للـ Revert. قرّر واحدة واكتبها للفريق.` },
            { lvl: 'تطبيق', t: R`صلّح CODEOWNERS ده عشان الـ payments تروح لفريقها حتى ملفات [[.md]] جواها، وملف [[package.json]] يبقى لفريق [[@acme-co/platform]]: [[/src/payments/ @acme-co/payments]] ثم [[*.md @acme-co/docs]] ثم [[* @acme-co/web]]. واتأكد بـ [[owners.py]].`, done: R`الترتيب الجديد: [[*]] الأول، وبعده [[*.md]]، وبعده [[/src/payments/]]، و [[/package.json @acme-co/platform]]. و [[owners.py]] بيطبع [[src/payments/README.md]] لـ [[@acme-co/payments]] و [[package.json]] لـ [[@acme-co/platform]].`, sol: R`## الملف الصح

~~~text .github/CODEOWNERS
# العام الأول، والخاص في الآخر
*                @acme-co/web
*.md             @acme-co/docs
/src/payments/   @acme-co/payments
/package.json    @acme-co/platform
~~~

## قبل وبعد

| الملف | الملف القديم | الملف الجديد |
|---|---|---|
| [[docs/setup.md]] | [[@acme-co/web]] | [[@acme-co/docs]] |
| [[package.json]] | [[@acme-co/web]] | [[@acme-co/platform]] |
| [[src/payments/README.md]] | [[@acme-co/web]] | [[@acme-co/payments]] |
| [[src/payments/charge.js]] | [[@acme-co/web]] | [[@acme-co/payments]] |

(من [[python owners.py .github/CODEOWNERS]] في الحالتين.)

## ليه القديم كان بايظ بالكامل

[[*]] في آخر سطر بيطابق كل الملفات، فبيكسب دايمًا. السطرين اللي قبله مالهمش أي تأثير. والأسوأ إن الملف **شكله سليم**: GitHub مش هيعلّم غلط، لأن مفيش غلط في الكتابة. الـ PR بتاع الـ payments كان هيروح لفريق الويب ومحدش هياخد باله، فشغّل [[owners.py]] بعد أي تعديل.

## ليه [[/src/payments/]] بعد [[*.md]]

عشان [[src/payments/README.md]] بيطابق الاتنين، وعايزينه يروح للـ payments. لو عكستهم هيروح لـ docs (وده بالظبط الفخ اللي في معمل الدرس).` },
            { lvl: 'تحدي', t: R`زوّد [[owners.py]]: [[--diff <base>]] يطبع أصحاب الملفات اللي اتغيّرت بس ([[git diff --name-only base...HEAD]])، ومن غير تكرار، و [[--unowned]] يخرج بـ ١ لو فيه ملف جديد ملوش صاحب (عشان يتشغّل في CI).`, done: R`على branch غيّر [[src/payments/charge.js]] و [[docs/setup.md]]: [[--diff main]] بيطبع [[@acme-co/docs @acme-co/payments @mona]]، وبعد ما تزوّد في CODEOWNERS سطر [[/infra/]] من غير أصحاب وملف [[infra/main.tf]]، [[--unowned]] بيطبع [[no owner: infra/main.tf]] ويخرج بـ ١.`, sol: R`## الكود

~~~python owners.py
import argparse, fnmatch, subprocess, sys

args = argparse.ArgumentParser()
args.add_argument("codeowners")
args.add_argument("--diff", metavar="BASE", help="owners of the files changed since BASE")
args.add_argument("--unowned", action="store_true", help="exit 1 if a file has no owner")
args = args.parse_args()

def match(pat, path):
    anchored = pat.startswith("/")
    pat = pat.lstrip("/")
    if pat.endswith("/"):                     # فولدر: كل اللي جواه
        return path.startswith(pat) if anchored else ("/" + pat) in "/" + path
    if "/" not in pat:                         # اسم أو *.md: في أي مكان
        return fnmatch.fnmatch(path.rsplit("/", 1)[-1], pat)
    return fnmatch.fnmatch(path, pat)

rules = []
for line in open(args.codeowners, encoding="utf-8"):
    line = line.split("#", 1)[0].split()
    if line:
        rules.append((line[0], line[1:]))

def git(*cmd):
    out = subprocess.run(["git", *cmd, "-z"], capture_output=True, check=True).stdout
    return [f for f in out.decode("utf-8").split("\0") if f]

def owners(path):
    found = []
    for pat, who in rules:                     # آخر واحد بيطابق بيكسب
        if match(pat, path):
            found = who
    return found

if args.diff:
    files = git("diff", "--name-only", "--diff-filter=d", f"{args.diff}...HEAD")
else:
    files = git("ls-files", "--others", "--cached", "--exclude-standard")

if args.unowned:
    orphans = [f for f in files if not owners(f)]
    for f in orphans:
        print(f"no owner: {f}", file=sys.stderr)
    sys.exit(1 if orphans else 0)
if args.diff:
    print(*dict.fromkeys(who for f in files for who in owners(f)))     # من غير تكرار، وبنفس الترتيب
else:
    for f in sorted(files):
        print(f"{f:32} {' '.join(owners(f)) or '(no owner)'}")
~~~

## الجديد عن نسخة الدرس

- **[[argparse]]:** بيقرا الخيارات ويعمل [[--help]] لوحده.
- **[[git diff --name-only BASE...HEAD]]:** ٣ نقط = اللي اتغيّر في الـ branch من ساعة ما اتفرع. و [[--diff-filter=d]] (حرف صغير) = من غير الملفات الممسوحة.
- **[[-z]] و [[split("\0")]]:** git بيفصل الأسامي ببايت صفر، فملف اسمه فيه مسافة أو عربي بيتقري صح. نسخة الدرس بـ [[.split()]] كانت بتقسّم [[my file.ts]] لاتنين.
- **[[dict.fromkeys(...)]]:** بيشيل التكرار وبيحافظ على الترتيب. [[set]] كان هيلخبط الترتيب كل مرة.
- **[[sys.exit(1 if orphans else 0)]]:** الـ CI بيبص على رقم الخروج. وأسامي الملفات على stderr.

## الناتج

الـ branch غيّر [[docs/setup.md]] و [[src/payments/charge.js]]:

~~~text python owners.py .github/CODEOWNERS --diff main
@acme-co/docs @acme-co/payments @mona
~~~

وبعدين زوّدنا في CODEOWNERS سطر [[/infra/]] من غير أصحاب، وملف [[infra/main.tf]]:

~~~text python owners.py .github/CODEOWNERS --unowned --diff main
no owner: infra/main.tf
~~~

رقم الخروج ١. وقبلها كان ٠ ومن غير ناتج.

## ليه [[--unowned]] مع [[--diff]] في الـ CI

لوحده [[--unowned]] بيفحص الريبو كله، فهيقع على [[package.json]] القديم في كل PR ومحدش هيعرف يدمج. مع [[--diff]] بيسأل عن الملفات اللي الـ PR ده لمسها بس، فالوضع بيتحسن بالتدريج من غير ما يقفل على الناس.` },
            { lvl: 'تحدي', t: R`اشرحها لزميل في ٥ سطور: الفرق بين hook [[pre-push]] على جهازه و [[pre-receive]] على السيرفر و «Require a pull request» على GitHub، ومين فيهم يقدر يتخطاه وإزاي.`, done: R`الشرح فيه: [[pre-push]] بيتخطى بـ [[--no-verify]] أو بمسحه، و [[pre-receive]] مبيتخطاش غير من حد عنده صلاحية على السيرفر نفسه، وقاعدة GitHub بتتخطى بالـ bypass لو مسموح، والضمان الحقيقي في الاتنين اللي على السيرفر.`, sol: R`## الشرح في ٥ سطور

> [[pre-push]] سكربت على **جهازك**. بيتخطى بـ [[git push --no-verify]]، أو بمسح الملف، أو بإنك متسطّبوش أصلًا. فايدته إنه ينبّهك بسرعة.
> [[pre-receive]] نفس الفكرة بس على **السيرفر**. مفيش خيار في [[git push]] بيتخطاه. اللي يقدر هو اللي عنده دخول على السيرفر نفسه ويعدّل الملف.
> «Require a pull request» على GitHub قاعدة على السيرفر برضه، بس من غير سكربت: GitHub بيرفض الـ push المباشر ويطلب PR.
> دي بتتخطى بالـ bypass: الأدمن مسموحله افتراضيًا في الـ branch protection، إلا لو شغّلت «Do not allow bypassing the above settings».
> فالضمان في الاتنين اللي على السيرفر، والـ hook المحلي راحة بس.

## في جدول

| | مكانه | مين يتخطاه | إزاي |
|---|---|---|---|
| [[pre-push]] | جهازك | أي حد | [[--no-verify]] أو ميسطّبوش |
| [[pre-receive]] | السيرفر | أدمن السيرفر | يعدّل الملف أو يكتب في الريبو الـ bare مباشرة |
| قاعدة GitHub | GitHub | اللي في لستة الـ bypass، أو الأدمن | زرار الدمج من غير شروط، أو تعديل القاعدة |

(الجزء بتاع GitHub من وثائق «About protected branches». الاتنين التانيين اتجرّبوا في المعمل.)` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
git init -q --bare -b main hub.git
git clone -q hub.git ali 2>/dev/null && cd ali
echo v1 > app.js && git add . && git commit -qm "feat: v1" && git push -q origin main && cd ..
git -C hub.git config receive.denyNonFastForwards true
git -C hub.git config receive.denyDeletes true
cd ali
git commit -q --amend -m "feat: v1 edited"
git push --force origin main 2>&1 | grep -o 'non-fast-forward' | head -1
git push origin --delete main 2>&1 | grep -o 'deletion prohibited'
cat > ../hub.git/hooks/pre-receive <<'EOF'
#!/bin/sh
while read old new ref; do
  if [ "$ref" = "refs/heads/main" ]; then echo "main is protected: open a PR" >&2; exit 1; fi
done
EOF
chmod +x ../hub.git/hooks/pre-receive
git reset -q --hard origin/main && echo v2 > app.js && git commit -qam "fix: v2"
git push origin main 2>&1 | grep -oE 'main is protected: open a PR|pre-receive hook declined'
git push -q origin HEAD:fix/v2 && echo "branch push ok"`, expect: [R`non-fast-forward`, R`deletion prohibited`, R`main is protected: open a PR`, R`pre-receive hook declined`, R`branch push ok`] },
          ],
        },
        {
          cmd: "includeIf",
          title: "إيميل الشغل في فولدر الشغل لوحده: includeIf وفخاخه",
          learn: R`تخلّي git يختار الهوية (والإعدادات) حسب مكان الريبو أو الـ branch أو الـ remote، وتعرف الإعداد جاي من أنهي ملف، وتلاقي ليه الشرط مش بيشتغل.`,
          out: R`[[git config --show-origin --show-scope user.email]] في [[~/work/shop-api]] بيطبع [[global	file:~/.gitconfig-work	ali@acme-co.example]].`,
          desc: R`عندك إيميل شغل وإيميل شخصي، وكل مرة بتعمل commit في ريبو الشغل بالإيميل الشخصي (أو العكس) والنشر بيتقفل أو التاريخ بيتلخبط. الحل: [[includeIf]] في [[~/.gitconfig]]: «لو الريبو تحت [[~/work/]]، اقرا كمان ملف [[~/.gitconfig-work]]». والملف ده فيه [[user.email]] بتاع الشغل (وممكن [[core.sshCommand]] بمفتاح الشغل، و [[commit.gpgsign]]...).

الشروط المتاحة: [[gitdir:]] (مكان الريبو)، و [[gitdir/i:]] (من غير فرق كابيتال وسمول)، و [[onbranch:]] (اسم الـ branch)، و [[hasconfig:remote.*.url:]] (عنوان الـ remote، من Git 2.36).

والمهم إن الشرط لو مااتطابقش **git مبيقولش حاجة**: لا غلط ولا تحذير. فأي حرف غلط (من غير [[/]] في الآخر، أو [[Work]] بدل [[work]]، أو اسم ملف غلط) = الإيميل الشخصي هو اللي هيشتغل بهدوء. الاستثناء الوحيد [[\]] زي [[path = ~\.gitconfig-work]]: دي بتوقّف git كله بـ [[fatal: bad config line]]. و [[git config --show-origin]] هو اللي بيكشف ده.`,
          example: R`git config --global user.email ali@personal.example
git config --global includeIf."gitdir:~/work/".path "~/.gitconfig-work"
git config --file ~/.gitconfig-work user.email ali@acme-co.example
cd ~/work/shop-api && git config --show-origin --show-scope user.email
git var GIT_AUTHOR_IDENT
git config --global includeIf."hasconfig:remote.*.url:https://github.com/acme-co/**".path "~/.gitconfig-work"`,
          lines: [
            R`الإيميل الافتراضي (الشخصي) في [[~/.gitconfig]]. ده اللي هيشتغل في أي ريبو مش تحت [[~/work/]].`,
            R`بيضيف في [[~/.gitconfig]] قسم [[[includeIf "gitdir:~/work/"]]] وجواه [[path]]. الـ [[/]] في آخر [[~/work/]] معناها «الفولدر ده وكل اللي تحته».`,
            R`[[--file]] بيكتب في ملف معين بدل global أو local: هنا ملف إعدادات الشغل، وفيه الإيميل بتاعه بس.`,
            R`جوه ريبو تحت [[~/work]]: [[--show-origin]] بيقول الإعداد جاي من أنهي ملف، و [[--show-scope]] بيقول global ولا local ولا system.`,
            R`بيطبع الهوية اللي git **هيستخدمها فعلًا** في الـ commit الجاي، بعد ما يحسب كل الملفات والشروط.`,
            R`شرط تاني: لو أي remote في الريبو عنوانه على [[acme-co]] في GitHub، حمّل نفس الملف. مفيد لو ريبوهات الشغل مش في فولدر واحد.`,
          ],
          try: R`من غير ما تلمس إعداداتك الحقيقية: اعمل فولدر [[~/lab/gitteam/inc/home]] وشغّل كل الأوامر بـ [[HOME=~/lab/gitteam/inc/home]] قدامها (زي المعمل). اعمل ريبو في [[home/work/shop-api]] وريبو في [[home/personal/blog]]، وطلّع إيميل كل واحد. وبعدين جرّب الفخاخ اللي في الشرح واحد واحد.`,
          teach: R`## المعمل: HOME مزيّف عشان متلمسش إعداداتك

git بيقرا [[~/.gitconfig]] من [[$HOME]]. فلو غيّرنا [[HOME]] للأوامر بتاعة المعمل بس، إعداداتك الحقيقية متتلمسش. و [[GIT_CONFIG_NOSYSTEM=1]] بيخلّيه ميقراش ملف النظام كمان (فيه إعدادات Git for Windows):

~~~bash
mkdir -p ~/lab/gitteam/inc && cd ~/lab/gitteam/inc
export HOME="$(pwd)/home" GIT_CONFIG_NOSYSTEM=1
mkdir -p home/work/shop-api home/personal/blog home/work2
git config --global user.name Ali
git config --global user.email ali@personal.example
git config --global includeIf."gitdir:~/work/".path "~/.gitconfig-work"
git config --file ~/.gitconfig-work user.email ali@acme-co.example
cat ~/.gitconfig ~/.gitconfig-work
~~~

~~~text الناتج
[user]
	name = Ali
	email = ali@personal.example
[includeIf "gitdir:~/work/"]
	path = ~/.gitconfig-work
[user]
	email = ali@acme-co.example
~~~

(أول ٥ سطور [[~/.gitconfig]] وآخر سطرين [[~/.gitconfig-work]].) واتجرّب على Git Bash في ويندوز (Git 2.56). لما تخلص اقفل الترمنال، أو [[unset HOME]] مش هيرجّعه، فافتح ترمنال جديد.

---

## ١. اشتغل؟

~~~bash
for r in work/shop-api personal/blog work2; do git init -q home/$r; echo "$r => $(git -C home/$r config user.email)"; done
~~~

~~~text الناتج
work/shop-api => ali@acme-co.example
personal/blog => ali@personal.example
work2 => ali@personal.example
~~~

- [[work2]] مش تحت [[work/]] حتى لو اسمه شبهه: [[gitdir:~/work/]] بيطابق [[~/work/]] وبعدها أي حاجة، و [[work2]] مش كده.

### منين جه؟

~~~bash
cd home/work/shop-api
git config --show-origin --show-scope user.email
git config --show-origin --get-all user.email
git var GIT_AUTHOR_IDENT | sed 's/>.*/>/'
~~~

~~~text الناتج
global	file:~/.gitconfig-work	ali@acme-co.example
file:~/.gitconfig	ali@personal.example
file:~/.gitconfig-work	ali@acme-co.example
Ali <ali@acme-co.example>
~~~

- [[--get-all]]: كل القيم بالترتيب اللي git قراها فيه. **آخر واحدة هي اللي بتكسب**، وده كل سر [[includeIf]]: الملف بيتقري في مكان القسم بالظبط.
- [[git var GIT_AUTHOR_IDENT]]: الاسم والإيميل ووقت دلوقتي (و [[sed]] شال الوقت عشان السطر يبقى أقصر). ده أصدق من [[git config]] لأنه بيحسب كمان متغيّرات زي [[GIT_AUTHOR_EMAIL]] لو متحطوطة.
- (المسار الكامل بيظهر مكان [[~]]؛ اختصرناه هنا.)

### برة أي ريبو

~~~text cd home/work && git config user.email
ali@personal.example
~~~

[[gitdir]] بيتحسب من فولدر [[.git]] بتاع الريبو. برة ريبو مفيش [[.git]]، فالشرط مبيتطابقش. ده مش مشكلة في الـ commits (دايمًا جوه ريبو)، بس لو بتختبر بـ [[git config]] من فولدر الشغل نفسه هتتلخبط.

---

## ٢. الفخاخ (كلها اتجرّبت، وولا واحدة طلّعت أي رسالة)

كل سطر: شكل [[~/.gitconfig]]، والإيميل اللي طلع في [[work/shop-api]]:

| الحالة | الإيميل | ليه |
|---|---|---|
| [[includeIf]] **قبل** [[[user]]] | personal | الملف اتقري الأول، وبعده [[[user]]] كتب فوقه |
| [[gitdir:~/work]] من غير [[/]] | personal | من غير [[/]] الشرط بيطابق [[.git]] مساره هو [[~/work]] بالحرف (ريبو bare هناك مثلًا)، مش الريبوهات اللي جواه. وحتى ريبو عادي في [[~/work]] نفسه مبيطابقش، لأن مساره [[~/work/.git]] |
| [[gitdir:~/Work/]] (W كابيتال) | personal | المقارنة حساسة لحالة الحروف، **حتى على ويندوز** |
| [[gitdir/i:~/Work/]] | work ✓ | [[/i]] = من غير فرق كابيتال وسمول |
| [[gitdir:C:\Users\...\work\]] بـ backslash | personal | [[\]] في ملف الإعدادات escape، فالمسار باظ |
| [[gitdir:C:/Users/.../work/]] بـ forward slash | work ✓ | على ويندوز اكتب المسار بـ [[/]] |
| [[path = ~/.gitconfig-wrok]] (اسم غلط) | personal | ملف مش موجود = بيتجاهَل من غير ما يقول |

القاعدة: بعد أي تعديل في [[includeIf]]، اعمل [[git config --show-origin user.email]] في ريبو من كل نوع.

---

## ٣. باقي الشروط

### [[onbranch:]]

~~~text ~/.gitconfig
[includeIf "onbranch:release/**"]
	path = ~/.gitconfig-release
~~~

على [[main]] الإيميل الشخصي، وبعد [[git switch -c release/1.0]] بقى بتاع الملف. [[**]] = أي حاجة بعد [[release/]] حتى لو فيها [[/]]. مفيد مثلًا عشان [[commit.gpgsign = true]] على branches الإصدارات بس.

### [[hasconfig:remote.*.url:]]

~~~text ~/.gitconfig
[includeIf "hasconfig:remote.*.url:https://github.com/acme-co/**"]
	path = ~/.gitconfig-work
~~~

قبل [[git remote add]]: الإيميل الشخصي. بعد [[git remote add origin https://github.com/acme-co/shop-api.git]]: إيميل الشغل. ده بيحل مشكلة «ريبوهات الشغل متفرّقة في فولدرات». ولو بتستخدم SSH حط شرط تاني لـ [[git@github.com:acme-co/**]].

وقيد من وثائق git: الملف اللي بيتحمّل بشرط [[hasconfig:remote.*.url:]] ممنوع يكون فيه عناوين remote هو نفسه (عشان الشرط ميعتمدش على نفسه). فحط فيه الهوية والمفاتيح بس.

---

## ٤. إيه اللي ينفع يتحط في ملف الشغل

~~~text ~/.gitconfig-work
[user]
	email = ali@acme-co.example
	signingkey = ~/.ssh/id_work.pub
[core]
	sshCommand = ssh -i ~/.ssh/id_work -o IdentitiesOnly=yes
[commit]
	gpgsign = true
[gpg]
	format = ssh
~~~

- [[core.sshCommand]]: الريبوهات دي تستخدم مفتاح SSH بتاع الشغل (تفاصيل المفاتيح المتعددة في تاب SSH، درس الحسابات المتعددة على GitHub).
- [[gpg.format = ssh]] و [[signingkey]]: توقيع الـ commits بمفتاح SSH (Git 2.34+، من الوثائق).

---

## ٥. على PowerShell

~~~powershell
git config --global includeIf."gitdir:~/work/".path "~/.gitconfig-work"
git config --show-origin --show-scope user.email
~~~

نفس الأوامر. و [[~]] في ملف إعدادات git معناها [[$HOME]] بتاعة git (على ويندوز [[C:\Users\<اسمك>]])، ومش لازم تكتب المسار كامل. لو كتبته، بـ [[/]].

---

## الخلاصة

| عايز | اكتب |
|---|---|
| حسب الفولدر | [[[includeIf "gitdir:~/work/"]]] وفي آخره [[/]] |
| من غير فرق كابيتال | [[gitdir/i:]] |
| حسب الـ branch | [[onbranch:release/**]] |
| حسب الـ remote | [[hasconfig:remote.*.url:https://github.com/acme-co/**]] |
| تتأكد | [[git config --show-origin --show-scope user.email]] و [[git var GIT_AUTHOR_IDENT]] |
| ترتيب | [[includeIf]] بعد [[[user]]] في الملف |`,
          ref: [
            { t: R`git-config: Conditional includes`, url: "https://git-scm.com/docs/git-config#_conditional_includes" },
            { t: R`git-var: GIT_AUTHOR_IDENT`, url: "https://git-scm.com/docs/git-var" },
          ],
          pre: [{ to: "git/git config", why: R`أول مرة بنشوف [[--global]] و [[--show-origin]]` }, { to: "git/ssh key لـ GitHub", why: R`لتمرين المفتاح التاني` }],
          deep: {
            why: R`الهوية الغلط في commit مش بس شكل: منصات النشر بتقفل الـ deploy، والـ commits مبتتربطش بحسابك، وإيميلك الشخصي بيتنشر في تاريخ ريبو الشركة للأبد. [[includeIf]] بيخلّي القرار أوتوماتيك حسب المكان، فمش محتاج تفتكر [[git config user.email]] في كل ريبو جديد.`,
            how: R`git بيقرا ملفات الإعدادات بالترتيب: system ثم global ([[~/.gitconfig]] أو [[~/.config/git/config]]) ثم local ([[.git/config]]) ثم worktree. وجوه أي ملف، أول ما يقابل [[[include]]] أو [[[includeIf]]] شرطه اتحقق، بيقرا الملف التاني **في المكان ده** كأنه مكتوب هناك. وأي key بيتقري تاني بيكتب فوق اللي قبله. [[gitdir:]] بيتقارن بمسار فولدر [[.git]] (بعد ما يحوّل [[~]] ويضيف [[**]] لو الشرط آخره [[/]])، و [[onbranch:]] باسم الـ branch الحالي، و [[hasconfig:]] بقيم الإعدادات اللي اتقرت لحد دلوقتي. ولو الملف مش موجود، الـ include بيتجاهَل عمدًا (عشان نفس [[~/.gitconfig]] يشتغل على أجهزة مختلفة).`,
            when: R`أي حد عنده أكتر من هوية: شغل وشخصي، أو شركتين، أو حساب open source. وكمان لإعدادات مش هوية: مفتاح SSH مختلف، أو توقيع إجباري، أو [[core.autocrlf]] لفولدر مشاريع ويندوز بس.`,
            mistakes: R`[[includeIf]] قبل [[[user]]] في نفس الملف. ونسيان [[/]] في آخر المسار. وكابيتال مختلف في اسم الفولدر على ويندوز أو الماك. و backslash في المسار. واسم ملف غلط ومحدش بيقول. وتختبر بـ [[git config user.email]] برة أي ريبو. وتحط [[user.email]] local في الريبو ([[git config user.email]] من غير [[--global]]) فيكسب على كل ده وتنساه؛ [[--show-scope]] بيكشفه كـ [[local]].`
          },
          sol: R`[[work/shop-api => ali@acme-co.example]] و [[personal/blog => ali@personal.example]] و [[work2 => ali@personal.example]]. و [[--show-origin --show-scope]] بيطبع [[global]] و [[file:.../.gitconfig-work]]. والفخاخ: قبل [[[user]]]، ومن غير [[/]]، و [[Work]]، و backslash، واسم ملف غلط، كلهم طلّعوا [[ali@personal.example]] من غير أي رسالة، و [[gitdir/i:]] و forward slashes طلّعوا [[ali@acme-co.example]].

اتجرّب على Git Bash (Git 2.56) على ويندوز بـ [[HOME]] مزيّف و [[GIT_CONFIG_NOSYSTEM=1]].`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تشغّل: اكتب الـ ٤ شروط بتاعة [[includeIf]] ومثال لكل واحد، وقول أنهي واحد بيشتغل في ريبوهات الشغل اللي متفرّقة في فولدرات كتير.`, done: R`كتبت [[gitdir:]] و [[gitdir/i:]] و [[onbranch:]] و [[hasconfig:remote.*.url:]] بمثال صح لكل واحد، واخترت [[hasconfig]] للريبوهات المتفرّقة، وقلت إنه من Git 2.36.`, sol: R`## الشروط

~~~ini ~/.gitconfig
# ١) مكان الريبو
[includeIf "gitdir:~/work/"]
	path = ~/.gitconfig-work

# ٢) نفسه، من غير فرق بين الكابيتال والسمول (مهم على ويندوز وماك)
[includeIf "gitdir/i:C:/Users/ali/Work/"]
	path = ~/.gitconfig-work

# ٣) اسم الـ branch اللي انت واقف عليه
[includeIf "onbranch:release/**"]
	path = ~/.gitconfig-release

# ٤) رابط أي remote في الريبو (من Git 2.36)
[includeIf "hasconfig:remote.*.url:git@github.com:acme-co/**"]
	path = ~/.gitconfig-work
~~~

## للريبوهات المتفرّقة: [[hasconfig:remote.*.url:]]

[[gitdir:]] بيسأل «الريبو **فين**؟»، فلو شغلك في ٥ فولدرات محتاج ٥ شروط، وأول ريبو تنزّله في مكان سادس بياخد الإيميل الشخصي. [[hasconfig]] بيسأل «الريبو **بتاع مين**؟» من الرابط، ومكانه على الديسك ميفرقش.

عيبه: ريبو لسه معمول بـ [[git init]] ومن غير remote مش هيطابق، فأول commit فيه بياخد الإيميل العام. عشان كده ناس كتير بتستخدم الاتنين مع بعض.

ومن قواعده (من وثائق [[git config]]): الملف اللي [[hasconfig]] بيضيفه ممنوع يكون فيه remote URLs هو نفسه.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: [[~/.gitconfig]] فيه بالترتيب: [[[includeIf "gitdir:~/work/"]]] بـ path، ثم [[[user]]] بالإيميل الشخصي. والريبو [[~/work/shop-api]] فيه [[git config user.email local@x.example]] (local). الإيميل إيه؟ ولو شلت الـ local؟ جرّب في المعمل.`, done: R`توقعت [[local@x.example]] (الـ local بيتقري بعد الـ global) وبعد [[git config --unset user.email]] الإيميل الشخصي (لأن الـ include قبل [[[user]]])، والنتيجة طابقت، و [[--show-scope]] بيوري [[local]] في الأولى.`, sol: R`## الناتج

~~~text git config --show-scope --show-origin user.email
local	file:.git/config	local@x.example
~~~

وبعد [[git config --unset user.email]]:

~~~text git config --show-scope --show-origin user.email
global	file:~/.gitconfig	ali@personal.example
~~~

الشخصي، مع إن الريبو جوه [[~/work/]] والشرط **طابق**!

## ليه

~~~text git config --show-scope --show-origin --get-all user.email
global	file:~/.gitconfig-work	ali@acme-co.example
global	file:~/.gitconfig	ali@personal.example
~~~

[[--get-all]] بيطبع كل القيم بترتيب القراية، و git بياخد **الأخيرة**. الـ [[includeIf]] مكتوب فوق [[[user]]]، فملف الشغل اتقري الأول، وبعده [[[user]]] داس عليه.

وقبل الـ unset، [[.git/config]] (الـ local) بيتقري بعد الـ global كله، فكسب على الاتنين.

## التصليح

انقل الـ [[includeIf]] **تحت** [[[user]]]:

~~~ini ~/.gitconfig
[user]
	name = Ali
	email = ali@personal.example
[includeIf "gitdir:~/work/"]
	path = ~/.gitconfig-work
~~~

بعدها [[git -C work/shop-api config user.email]] طبع [[ali@acme-co.example]]. القاعدة: الافتراضي فوق، والاستثناءات في آخر الملف.` },
            { lvl: 'تطبيق', t: R`صلّح الملف ده عشان ريبوهات [[C:\Users\ali\Work\clients\]] تاخد إيميل العملاء: [[[includeIf "gitdir:C:\Users\ali\Work\clients"]]] و [[path = ~\.gitconfig-clients]]. فيه ٣ مشاكل على الأقل.`, done: R`لقيت: backslashes في المسار، ومفيش [[/]] في الآخر، و [[Work]] لازم [[gitdir/i:]] أو نفس الحالة بالظبط، و [[~\]] في الـ path (ودي لوحدها بتطلّع [[fatal: bad config line]]، والباقي ساكتين). والنسخة بتاعتك [[gitdir/i:C:/Users/ali/Work/clients/]] و [[path = ~/.gitconfig-clients]]، واتأكدت بـ [[--show-origin]] على ريبو تجربة.`, sol: R`## المشاكل

| المكتوب | المشكلة | اللي حصل لما جرّبتها لوحدها |
|---|---|---|
| [[path = ~\.gitconfig-clients]] | [[\.]] مش escape معروف في ملفات git | [[fatal: bad config line 4 in file ~/.gitconfig]]، و**كل** أوامر git بتقف |
| [[clients]] من غير [[/]] في الآخر | بيطابق [[.git]] اسمه كده بالظبط، مش اللي جوه الفولدر | الإيميل الشخصي، من غير أي رسالة |
| [[\]] في مسار الشرط | git بيقارن المسار بـ [[/]] حتى على ويندوز | الإيميل الشخصي، حتى لما كتبتها [[\\]] |
| [[gitdir:]] والفولدر مكتوب بحالة تانية ([[work]] و [[Work]]) | المقارنة حساسة لحالة الحروف | الإيميل الشخصي |

أول مشكلة بتصرخ، والتلاتة الباقيين **ساكتين**: الـ commits بتطلع بالإيميل الغلط ومحدش بيقولك.

## النسخة الصح

~~~ini C:\Users\ali\.gitconfig
[user]
	name = Ali
	email = ali@personal.example
[includeIf "gitdir/i:C:/Users/ali/Work/clients/"]
	path = ~/.gitconfig-clients
~~~

~~~ini C:\Users\ali\.gitconfig-clients
[user]
	email = ali@clients.example
~~~

- [[/]] في كل حتة، وواحدة في الآخر (git بيزوّد [[**]] بعدها، يعني أي عمق).
- [[gitdir/i:]] بيتجاهل حالة الحروف، ومناسب لويندوز لأن الفولدر هناك بيتفتح بأي حالة.
- [[~/]] بتشتغل على ويندوز عادي، وممكن تكتب بيها الشرط كمان: [[gitdir/i:~/Work/clients/]].

## التأكيد

لازم من **جوه ريبو** (الشرط بيتقيّم على [[.git]]):

~~~text cd Work/clients/acme && git config --show-origin user.email
file:C:/Users/ali/.gitconfig-clients	ali@clients.example
~~~` },
            { lvl: 'تطبيق', t: R`ابني [[whoami-git.sh]] (أو PowerShell): جوه أي ريبو يطبع الهوية الفعلية ([[git var GIT_AUTHOR_IDENT]] من غير الوقت)، وكل الأماكن اللي [[user.email]] متعرّف فيها بـ [[--show-origin --show-scope --get-all]]، ويحذّر لو الإيميل مش في لستة مسموحة في ملف.`, done: R`في [[work/shop-api]] بيطبع [[Ali <ali@acme-co.example>]] وسطرين (global من الملفين)، وفي [[work2]] بيحذّر لو اللستة فيها إيميل الشغل بس، ورقم الخروج ١ في الحالة دي.`, sol: R`## الكود

~~~bash whoami-git.sh
#!/usr/bin/env bash
# whoami-git.sh: أنا هعمل commit بأنهي هوية، وجاية منين؟
set -euo pipefail
allowed=$__{ALLOWED:-$HOME/.allowed-emails}
git rev-parse --git-dir > /dev/null                         # برة ريبو: git بيقول السبب ويقف

ident=$(git var GIT_AUTHOR_IDENT)                           # Ali <ali@x.example> 1793520000 +0200
who=$__{ident% * *}                                           # شيل الوقت والمنطقة
email=$__{who##*<}; email=$__{email%>}
echo "you are: $who"
[ -z "$__{GIT_AUTHOR_EMAIL:-}" ] || echo "from:    the GIT_AUTHOR_EMAIL variable"
git config --show-scope --show-origin --get-all user.email | sed 's/^/  /' || true

[ -f "$allowed" ] || { echo "no list at $allowed, nothing to compare" >&2; exit 0; }
grep -qixF -- "$email" "$allowed" && exit 0
echo "WARN: $email is not in $allowed" >&2
exit 1
~~~

واللستة المسموحة، إيميل في كل سطر:

~~~text ~/.allowed-emails
ali@acme-co.example
~~~

## الشرح

- **[[git var GIT_AUTHOR_IDENT]]:** الهوية اللي git هيكتبها **فعلًا** في الـ commit، بعد كل الإعدادات ومتغيّرات البيئة. أدق من [[git config user.email]]، لأن [[GIT_AUTHOR_EMAIL]] بيكسب على الإعدادات.
- **[[$__{ident% * *}]]:** شيل آخر كلمتين من الآخر (الوقت والمنطقة الزمنية).
- **[[$__{who##*<}]] وبعدها [[$__{email%>}]]:** خد اللي بعد آخر [[<]]، وشيل [[>]] من الآخر.
- **[[--get-all]] مع [[--show-scope --show-origin]]:** كل مكان الإيميل متعرّف فيه. آخر سطر هو اللي كسب.
- **[[grep -qixF]]:** [[-x]] السطر كله مش جزء منه، و [[-F]] النقطة نقطة مش «أي حرف»، و [[-i]] لأن حالة الحروف في الإيميل مش مهمة هنا.

## الناتج

~~~text work/shop-api
you are: Ali <ali@acme-co.example>
  global	file:~/.gitconfig	ali@personal.example
  global	file:~/.gitconfig-work	ali@acme-co.example
~~~

~~~text work2 (برة الفولدر اللي في الشرط)، رقم الخروج 1
you are: Ali <ali@personal.example>
  global	file:~/.gitconfig	ali@personal.example
WARN: ali@personal.example is not in ~/.allowed-emails
~~~

~~~text GIT_AUTHOR_EMAIL=x@y.example bash ~/whoami-git.sh، رقم الخروج 1
you are: Ali <x@y.example>
from:    the GIT_AUTHOR_EMAIL variable
  global	file:~/.gitconfig	ali@personal.example
  global	file:~/.gitconfig-work	ali@acme-co.example
WARN: x@y.example is not in ~/.allowed-emails
~~~

الحالة التالتة هي سبب استخدام [[git var]]: الإعدادات كلها سليمة، والـ commit كان هيطلع بإيميل تاني.

## استخدمه فين

كـ [[pre-commit]] عام: رقم الخروج ١ بيوقف الـ commit قبل ما يتعمل بالإيميل الغلط.` },
            { lvl: 'تحدي', t: R`زوّد على المعمل: ريبوهات تحت [[~/oss/]] تاخد إيميل [[ali@users.noreply.example]] **ومفتاح SSH تاني** ([[core.sshCommand]])، وريبوهات الشغل على أي فولدر لو الـ remote على [[acme-co]]. اكتب الإعدادات، واتأكد من الـ ٣ حالات بـ [[git config --show-origin core.sshCommand]] و [[user.email]].`, done: R`٣ ريبوهات تجربة (oss، و شغل في فولدر عشوائي بـ remote على acme-co، وشخصي) كل واحد بيطبع الإيميل والـ sshCommand الصح ومنين جم، ومفيش ريبو بياخد إعدادات اتنين مع بعض.`, sol: R`## الإعدادات

~~~ini ~/.gitconfig
[user]
	name = Ali
	email = ali@personal.example
[includeIf "gitdir:~/oss/"]
	path = ~/.gitconfig-oss
[includeIf "hasconfig:remote.*.url:https://github.com/acme-co/**"]
	path = ~/.gitconfig-work
[includeIf "hasconfig:remote.*.url:git@github.com:acme-co/**"]
	path = ~/.gitconfig-work
~~~

~~~ini ~/.gitconfig-oss
[user]
	email = ali@users.noreply.example
[core]
	sshCommand = ssh -i ~/.ssh/id_oss -o IdentitiesOnly=yes
~~~

~~~ini ~/.gitconfig-work
[user]
	email = ali@acme-co.example
[core]
	sshCommand = ssh -i ~/.ssh/id_work -o IdentitiesOnly=yes
~~~

- **شرطين للشغل:** نفس الريبو ممكن يتنزّل بـ HTTPS أو بـ SSH، والرابطين شكلهم مختلف.
- **[[core.sshCommand]]:** الأمر اللي git بيشغّله بدل [[ssh]] في أي fetch أو push.
- **[[IdentitiesOnly=yes]]:** جرّب المفتاح ده بس. من غيرها الـ ssh-agent ممكن يقدّم مفتاح تاني الأول، و GitHub يقبله ويدخّلك بالحساب الغلط.

## التأكيد

~~~text git config --show-origin user.email و core.sshCommand في كل ريبو
== oss/lib
file:~/.gitconfig-oss	ali@users.noreply.example
file:~/.gitconfig-oss	ssh -i ~/.ssh/id_oss -o IdentitiesOnly=yes
== code/app
file:~/.gitconfig-work	ali@acme-co.example
file:~/.gitconfig-work	ssh -i ~/.ssh/id_work -o IdentitiesOnly=yes
== personal/blog
file:~/.gitconfig	ali@personal.example
(default ssh)
~~~

[[code/app]] مكانه عشوائي وملوش علاقة بأي [[gitdir]]، واتعرف من الـ remote [[git@github.com:acme-co/app.git]].

## الحالة اللي بتلخبط: ريبو بيطابق الاتنين

لو ريبو تحت [[~/oss/]] والـ remote بتاعه على [[acme-co]]، الشرطين بيطابقوا:

~~~text git -C oss/lib config --show-origin --get-all user.email
file:~/.gitconfig	ali@personal.example
file:~/.gitconfig-oss	ali@users.noreply.example
file:~/.gitconfig-work	ali@acme-co.example
~~~

الأخير بيكسب: الشغل. وده غالبًا اللي انت عايزه (شغل الشركة يطلع بإيميل الشركة حتى لو نزّلته في الفولدر الغلط)، فخلّي شرط الشغل **آخر واحد** في الملف عن قصد. والاتنين مبيتخلطوش لأن كل ملف فيهم بيحدد نفس الحاجتين؛ لو ملف الشغل ناقص فيه [[sshCommand]] كان هياخد مفتاح الـ oss.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export HOME="$(pwd)/home" GIT_CONFIG_NOSYSTEM=1
unset GIT_AUTHOR_EMAIL GIT_COMMITTER_EMAIL GIT_AUTHOR_NAME GIT_COMMITTER_NAME
mkdir -p home/work/shop-api home/personal/blog home/work2
git config --global user.name Ali
git config --global user.email ali@personal.example
git config --global includeIf."gitdir:~/work/".path "~/.gitconfig-work"
git config --file "$HOME/.gitconfig-work" user.email ali@acme-co.example
for r in work/shop-api personal/blog work2; do git init -q home/$r; echo "$r => $(git -C home/$r config user.email)"; done
git -C home/work/shop-api config --show-scope user.email
printf '[includeIf "gitdir:~/Work/"]\n\tpath = ~/.gitconfig-work\n' > home/.gitconfig-case
git config --global --unset includeIf.gitdir:~/work/.path
git config --global include.path "~/.gitconfig-case"
echo "wrong case => $(git -C home/work/shop-api config user.email)"
printf '[includeIf "gitdir/i:~/Work/"]\n\tpath = ~/.gitconfig-work\n' > home/.gitconfig-case
echo "gitdir/i => $(git -C home/work/shop-api config user.email)"`, expect: [R`work/shop-api => ali@acme-co.example`, R`personal/blog => ali@personal.example`, R`work2 => ali@personal.example`, R`global`, R`wrong case => ali@personal.example`, R`gitdir/i => ali@acme-co.example`] },
          ],
        },
        {
          cmd: "Conventional Commits",
          title: "Conventional Commits: رسالة ليها شكل ثابت يطلع منها رقم الإصدار والـ changelog",
          learn: R`تكتب رسالة commit بالشكل المتفق عليه، وتعرف كل نوع بيزوّد رقم الإصدار إزاي، وتطلّع من التاريخ رقم الإصدار الجاي والـ changelog بسكربت.`,
          out: R`[[sh next-version.sh]] على المعمل بيطبع [[v1.4.2 -> v2.0.0 (major)]]، وعلى branch فيه [[feat]] بس [[v1.4.2 -> v1.5.0 (minor)]].`,
          desc: R`Conventional Commits اتفاق على شكل أول سطر في رسالة الـ commit: [[type(scope): وصف]]. مثلًا [[fix(cart): round totals to 2 decimals]] و [[feat(api): add /coupons]]. الـ [[type]] من لستة ثابتة ([[feat]] و [[fix]] و [[docs]] و [[refactor]] و [[test]] و [[chore]] و [[perf]] و [[ci]] و [[build]] و [[style]] و [[revert]])، والـ [[scope]] اختياري (الجزء من المشروع)، و [[!]] قبل [[:]] أو سطر [[BREAKING CHANGE:]] في آخر الرسالة معناه «التغيير ده بيكسر حاجة عند اللي بيستخدمك».

الفايدة مش الشكل: لأن الرسالة بقت بيانات، سكربت يقدر يقرا التاريخ ويقول الإصدار الجاي إيه بـ SemVer ([[feat]] = minor، و [[fix]] = patch، و [[!]] أو [[BREAKING CHANGE]] = major)، ويكتب الـ changelog مقسوم لوحده، و [[git log --grep]] يلاقي كل الـ fixes في جزء معين. والفرض بيحصل بـ hook [[commit-msg]] على جهازك، وفحص في CI (أداة commitlint في تاب جودة الكود).`,
          example: R`git commit -m "feat(cart): coupon codes"
git commit -m "fix(api)!: rename /order to /orders"
git commit -m "refactor(db): pool" -m "BREAKING CHANGE: DB_URL replaces DB_HOST and DB_PORT"
git log --format=%s v1.4.2..HEAD | grep -vE '^[a-z]+(\([a-z0-9-]+\))?!?: '
git log --format=%B v1.4.2..HEAD | grep -E '^BREAKING[ -]CHANGE: '
git log --format='- %s (%h)' v1.4.2..HEAD | grep -E '^- feat(\(|!|:)'
sh next-version.sh`,
          lines: [
            R`ميزة جديدة في جزء [[cart]]. ده هيزوّد الرقم الأوسط (minor): من [[1.4.2]] لـ [[1.5.0]].`,
            R`تصليح، بس الـ [[!]] بيقول إنه بيكسر حاجة: اللي كان بيكلّم [[/order]] هيقع. ده major حتى لو النوع [[fix]].`,
            R`[[-m]] التانية بتعمل فقرة تانية في الرسالة (الـ body). سطر [[BREAKING CHANGE:]] فيها = major، حتى لو العنوان [[refactor]].`,
            R`بيطبع العناوين اللي **مش** على الشكل ([[-v]] = عكس الـ match) من آخر tag لحد دلوقتي. ده فحص سريع قبل release.`,
            R`[[%B]] الرسالة كاملة (عنوان وbody)، و [[grep]] بيطلّع سطور الـ breaking. [[[ -]]] عشان الشكلين [[BREAKING CHANGE]] و [[BREAKING-CHANGE]] الاتنين مسموحين.`,
            R`سطر changelog لكل [[feat]]: [[%s]] العنوان و [[%h]] الهاش المختصر، و [[grep]] بياخد [[feat]] اللي بعدها [[(]] أو [[!]] أو [[:]] بس، فـ [[feature]] مثلًا متتحسبش.`,
            R`سكربت المعمل: بيقرا الـ commits من آخر tag ويطبع رقم الإصدار الجاي ونوع الزيادة.`,
          ],
          try: R`ابني المعمل اللي في الشرح (tag [[v1.4.2]] وبعده ٦ commits منهم واحد [[update stuff]])، وشغّل الأوامر اللي في المثال. وبعدين اكتب [[next-version.sh]] وجرّبه على ٣ branches: واحد فيه [[fix]] بس، وواحد فيه [[feat]]، وواحد فيه [[docs]] بس.`,
          teach: R`## الشكل بالظبط (من مواصفة conventionalcommits.org 1.0.0)

~~~text رسالة commit
type(scope)!: وصف قصير بصيغة الأمر

body اختياري: ليه التغيير ده، وإيه اللي كان قبله.

BREAKING CHANGE: إيه اللي اتكسر وإزاي تنقل
Refs: #142
~~~

| الحتة | لازم؟ | معناها |
|---|---|---|
| [[type]] | أيوه | نوع التغيير: [[feat]] و [[fix]] في المواصفة نفسها، والباقي اتفاق شائع (من Angular) |
| [[(scope)]] | لأ | الجزء اللي اتغيّر: [[(cart)]] و [[(api)]] و [[(db)]]. كلمة واحدة متفق عليها في الفريق |
| [[!]] | لأ | التغيير بيكسر التوافق مع اللي قبله |
| [[: ]] | أيوه | نقطتين ومسافة، وبعدهم الوصف |
| body | لأ | بعد سطر فاضي. هنا «ليه» |
| footer | لأ | سطور [[Key: value]] في الآخر: [[BREAKING CHANGE:]] و [[Refs:]] و [[Co-authored-by:]] |

### الأنواع وأثرها على الإصدار (SemVer: MAJOR.MINOR.PATCH)

| النوع | معناه | الإصدار |
|---|---|---|
| [[feat]] | ميزة جديدة يحسّ بيها المستخدم | MINOR |
| [[fix]] | تصليح bug | PATCH |
| [[perf]] | أسرع من غير ما السلوك يتغيّر | PATCH (اتفاق شائع) |
| [[docs]] و [[test]] و [[chore]] و [[ci]] و [[build]] و [[style]] و [[refactor]] | مش بيغيّر السلوك | ولا حاجة |
| أي نوع + [[!]] أو [[BREAKING CHANGE:]] | بيكسر | MAJOR |

وقبل [[1.0.0]] الاتفاق الشائع إن الـ breaking بيزوّد الـ minor بس، لأن المشروع لسه مش مستقر.

---

## المعمل

اتجرّب على Git Bash في ويندوز (Git 2.56):

~~~bash
mkdir -p ~/lab/gitteam/cc && cd ~/lab/gitteam/cc
git init -q -b main shop-api && cd shop-api
c(){ echo "$RANDOM" >> f; git add f; git commit -q -m "$1" $__{2:+-m "$2"}; }
c "chore: init"; git tag v1.4.2
c "feat(cart): coupon codes"
c "fix(cart): round totals to 2 decimals"
c "docs: how to run"
c "fix(api)!: rename /order to /orders"
c "refactor(db): pool" "BREAKING CHANGE: DB_URL replaces DB_HOST and DB_PORT"
c "update stuff"
git log --format='%h %s' v1.4.2..HEAD
~~~

[[c]] function صغيرة: بتغيّر ملف وتعمل commit بالرسالة، ولو اديتها نص تاني بتحطه body. و [[$__{2:+-m "$2"}]] معناها «لو فيه argument تاني، حط قبله [[-m]]، ولو مفيش متحطش حاجة خالص».

~~~text الناتج
5afa8a8 update stuff
4e3cb76 refactor(db): pool
4509b09 fix(api)!: rename /order to /orders
0b1df23 docs: how to run
ff7af2b fix(cart): round totals to 2 decimals
5588811 feat(cart): coupon codes
~~~

الهاشات عندك هتختلف.

---

## ١. مين مش على الشكل؟

~~~bash
git log --format=%s v1.4.2..HEAD | grep -cE '^[a-z]+(\([a-z0-9-]+\))?!?: '
git log --format=%s v1.4.2..HEAD | grep -vE '^[a-z]+(\([a-z0-9-]+\))?!?: '
~~~

~~~text الناتج
5
update stuff
~~~

نفك الـ regex:

| الحتة | بتطابق |
|---|---|
| [[^[a-z]+]] | من أول السطر: حروف صغيرة (النوع) |
| [[(\([a-z0-9-]+\))?]] | اختياري: قوس وجواه حروف وأرقام و [[-]] وقوس |
| [[!?]] | اختياري: علامة تعجب |
| [[: ]] | نقطتين ومسافة |

---

## ٢. مين بيكسر حاجة؟

~~~bash
git log --format=%B v1.4.2..HEAD | grep -E '^BREAKING[ -]CHANGE: '
git log --format=%s v1.4.2..HEAD | grep -E '^[a-z]+(\([^)]*\))?!: '
~~~

~~~text الناتج
BREAKING CHANGE: DB_URL replaces DB_HOST and DB_PORT
fix(api)!: rename /order to /orders
~~~

اتنين بطريقتين مختلفتين، والاتنين معناهم major.

### فخ: [[%(trailers)]] مبيشوفش [[BREAKING CHANGE]]

git عنده أداة جاهزة لسطور الـ footer ([[Key: value]])، بس الـ key لازم يبقى كلمة من غير مسافات:

~~~bash
git log -1 --format='%(trailers)' HEAD~1
git commit -q --allow-empty -m "feat: x" -m "BREAKING-CHANGE: y"
git log -1 --format='%(trailers:key=BREAKING-CHANGE,valueonly)'
~~~

الأول طبع **سطر فاضي** (مع إن الـ commit فيه [[BREAKING CHANGE:]])، والتاني طبع [[y]]. فلو هتستخدم trailers في سكربت اكتب [[BREAKING-CHANGE]] بالشَرطة (المواصفة بتسمح بيه)، أو اعمل [[grep]] على [[%B]] زي فوق.

---

## ٣. الـ changelog

~~~bash
for t in feat fix docs perf; do
  echo "## $t"
  git log --format='- %s (%h)' v1.4.2..HEAD | grep -E "^- $t(\(|!|:)"
done
~~~

~~~text الناتج
## feat
- feat(cart): coupon codes (5588811)
## fix
- fix(api)!: rename /order to /orders (4509b09)
- fix(cart): round totals to 2 decimals (ff7af2b)
## docs
- docs: how to run (0b1df23)
## perf
~~~

[[## perf]] فاضي و [[grep]] رجّع ١ (ملقاش). في سكربت حقيقي بتطبع العنوان بس لو فيه سطور تحته. ومشروع «سكربت إصدار» في نفس التاب بيبني ده كامل بالـ tag.

---

## ٤. رقم الإصدار الجاي: [[next-version.sh]]

~~~bash next-version.sh
#!/bin/sh
last=$(git describe --tags --abbrev=0 2>/dev/null) || { echo "no tag yet: start with v0.1.0"; exit 1; }
subjects=$(git log --format=%s "$last..HEAD")
bodies=$(git log --format=%b "$last..HEAD")
if printf '%s\n' "$bodies" | grep -qE '^BREAKING[ -]CHANGE: ' ||
   printf '%s\n' "$subjects" | grep -qE '^[a-z]+(\([^)]*\))?!: '; then bump=major
elif printf '%s\n' "$subjects" | grep -qE '^feat(\([^)]*\))?: '; then bump=minor
elif printf '%s\n' "$subjects" | grep -qE '^(fix|perf)(\([^)]*\))?: '; then bump=patch
else echo "$last: no feat or fix since, no release"; exit 0; fi
ver=$(printf '%s' "$last" | sed 's/^v//')
ma=$(echo "$ver" | cut -d. -f1); mi=$(echo "$ver" | cut -d. -f2); pa=$(echo "$ver" | cut -d. -f3)
case $bump in
  major) ma=$((ma+1)); mi=0; pa=0 ;;
  minor) mi=$((mi+1)); pa=0 ;;
  patch) pa=$((pa+1)) ;;
esac
echo "$last -> v$ma.$mi.$pa ($bump)"
~~~

- [[git describe --tags --abbrev=0]]: أقرب tag ورا HEAD (من غير [[-5-g...]]). ولو مفيش: رسالة وخروج.
- الترتيب مهم: نسأل عن major الأول، لأن [[fix(api)!]] فيه [[fix]] بس الـ [[!]] أهم.
- [[sed 's/^v//']]: نشيل الـ [[v]]، و [[cut -d. -f1]] الرقم الأول وهكذا.
- [[$((ma+1))]]: حساب في الشيل.

~~~text الناتج على ٤ حالات
v1.4.2 -> v2.0.0 (major)          ← main: فيه ! و BREAKING CHANGE
v1.4.2 -> v1.5.0 (minor)          ← branch فيه fix و feat
v1.4.2 -> v1.4.3 (patch)          ← branch فيه fix بس
v1.4.2: no feat or fix since, no release   ← branch فيه docs بس
~~~

ده بالظبط اللي أدوات زي semantic-release و release-please بيعملوه (مع حاجات زيادة: tag و changelog و publish).

---

## ٥. الفرض: hook و CI

- على جهازك: hook [[commit-msg]] (درس «git hooks» في نفس الوحدة فيه واحد جاهز)، أو commitlint مع husky (تاب جودة الكود، درس «commitlint»).
- في CI: نفس الـ regex على [[git log --format=%s origin/main..HEAD]]، أو على عنوان الـ PR لو الفريق بيعمل squash merge (العنوان هو اللي بيبقى رسالة الـ commit على main).

---

## ٦. رسايل حلوة ورسايل وحشة

| وحشة | ليه | أحسن |
|---|---|---|
| [[fix: bug]] | أنهي bug؟ | [[fix(cart): round totals to 2 decimals]] |
| [[feat: updated stuff]] | مش ميزة، ومش واضح | [[refactor(db): move queries to repo layer]] |
| [[Fix(Cart): Rounding.]] | الأدوات بتتوقع [[fix]] صغير، والنقطة في الآخر مش متعارف عليها | [[fix(cart): round totals]] |
| [[feat: add coupons and fix rounding and update docs]] | ٣ حاجات في commit = ٣ commits | [[feat]] و [[fix]] و [[docs]] لوحدهم |
| [[fix(api): rename /order]] (بيكسر العملاء) | مفيش [[!]]، فالإصدار هيبقى patch والناس هتتكسر | [[fix(api)!: rename /order to /orders]] |

الوصف بصيغة الأمر ([[add]] مش [[added]])، لأنه بيكمّل جملة «لو اتطبّق، الـ commit ده هيـ...».`,
          ref: [
            { t: R`Conventional Commits 1.0.0`, url: "https://www.conventionalcommits.org/en/v1.0.0/" },
            { t: R`Semantic Versioning 2.0.0`, url: "https://semver.org/" },
            { t: R`git-describe`, url: "https://git-scm.com/docs/git-describe" },
            { t: R`git-log: pretty formats و trailers`, url: "https://git-scm.com/docs/git-log#_pretty_formats" },
          ],
          pre: ["git/git add / commit", { to: "git/git tag / cherry-pick", why: R`الرقم الجديد بيتحسب من آخر tag` }, { to: "git/git hooks", why: R`[[commit-msg]] هو اللي بيفرض الشكل` }],
          deep: {
            why: R`رسالة الـ commit هي الوحيدة اللي بتشرح التغيير لحد بعد سنة. لما ليها شكل ثابت، الآلة كمان تقدر تقراها: رقم الإصدار يتحسب بدل ما حد يخمّنه، والـ changelog يتكتب لوحده، و «فيه حاجة بتكسر؟» بقى [[grep]]. وفي المكتبات اللي ناس تانية بتستخدمها، major غلط أو ناقص بيكسر مشاريع غيرك.`,
            how: R`المواصفة بتحدد العنوان ([[type(scope)!: description]]) والـ footer (سطور [[token: value]] أو [[token #value]] في آخر الرسالة بعد سطر فاضي)، وإن [[BREAKING CHANGE]] الـ token الوحيد اللي ينفع فيه مسافة. والأدوات بتمشي على الـ commits من آخر tag ([[git describe --tags --abbrev=0]] ثم [[git log tag..HEAD]])، وتصنّف كل واحد بالـ regex، وتاخد أعلى زيادة (major فوق minor فوق patch). و git نفسه مبيعرفش حاجة عن الاتفاق ده: كله نص في الرسالة، والفرض بالـ hooks والـ CI.`,
            when: R`أي مشروع ليه إصدارات (مكتبة، أو API ليه عملاء، أو تطبيق بيتعمله release)، وأي فريق عايز changelog من غير ما حد يكتبه بإيده. وفي مشروع شخصي صغير مفيد كعادة، بس متخليش الـ hook يرفضك وانت بتجرّب: الـ [[chore:]] موجود عشان كده.`,
            mistakes: R`تنسى الـ [[!]] على تغيير بيكسر فالإصدار يطلع patch. و [[BREAKING CHANGE]] في العنوان بدل الـ footer. و [[Feat]] أو [[FIX]] بحروف كبيرة فالأدوات متعرفهاش. و commit واحد فيه feat و fix. و scope مختلف لنفس الجزء ([[cart]] و [[basket]]). وتعتمد على [[%(trailers)]] مع [[BREAKING CHANGE]] بمسافة. و squash merge والـ PR عنوانه مش على الشكل فالرسالة اللي على main بايظة.`
          },
          sol: R`[[grep -c]] طبع [[5]] و [[grep -v]] طبع [[update stuff]] بس. والـ breaking: سطر [[BREAKING CHANGE: DB_URL replaces DB_HOST and DB_PORT]] و [[fix(api)!: rename /order to /orders]]. و [[next-version.sh]]: [[v1.4.2 -> v2.0.0 (major)]] على main، و [[v1.4.2 -> v1.5.0 (minor)]] لما فيه [[feat]]، و [[v1.4.2 -> v1.4.3 (patch)]] لما فيه [[fix]] بس، و [[no feat or fix since, no release]] لما [[docs]] بس.

اتجرّب على Git Bash (Git 2.56) على ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: كل رسالة من دول هتزوّد أنهي رقم في [[1.4.2]]؟ [[docs: typo]]، و [[feat(api): add /coupons]]، و [[perf(db): index orders]]، و [[chore!: drop node 18]]، و [[fix: x]] وفي الـ body [[BREAKING CHANGE: y]].`, done: R`كتبت: ولا حاجة، و [[1.5.0]]، و [[1.4.3]]، و [[2.0.0]]، و [[2.0.0]]، وقلت إن [[!]] و [[BREAKING CHANGE]] بيكسبوا على أي نوع.`, sol: R`## الإجابة

| الرسالة | الزيادة | من [[1.4.2]] لـ |
|---|---|---|
| [[docs: typo]] | مفيش إصدار | [[1.4.2]] |
| [[feat(api): add /coupons]] | minor: ميزة جديدة والقديم شغّال | [[1.5.0]] |
| [[perf(db): index orders]] | patch: أسرع ونفس السلوك | [[1.4.3]] |
| [[chore!: drop node 18]] | major: الـ [[!]] | [[2.0.0]] |
| [[fix: x]] والـ body فيه [[BREAKING CHANGE: y]] | major: الـ footer | [[2.0.0]] |

اتأكدت بعمل ريبو فيه tag [[v1.4.2]] وتشغيل [[next-version.sh]] بتاع الدرس على كل رسالة لوحدها، والخمسة طلعوا كده.

## القواعد

- **[[!]] و [[BREAKING CHANGE]] بيكسبوا على النوع.** حتى [[chore]] أو [[docs]] لو معاهم [[!]] يبقوا major. لأن السؤال «هل حد بيستخدم المشروع هيتكسر؟» مش «نوع الشغل إيه؟».
- **لما رقم يزيد، اللي على يمينه بيتصفّر:** [[1.4.2]] مع minor بقت [[1.5.0]] مش [[1.5.2]].
- **[[feat]] و [[fix]] بس اللي المواصفة بتربطهم برقم.** إن [[perf]] = patch ده اختيار أدوات زي semantic-release، والدرس ماشي عليه.` },
            { lvl: 'تطبيق', t: R`refactor: الـ ٥ رسايل دي اكتبها من جديد على الشكل: [[fixed the cart]]، و [[Added coupons + fixed rounding]]، و [[WIP]]، و [[update README]]، و [[changed /order endpoint to /orders]] (العملاء بيكلّموه).`, done: R`[[fix(cart): ...]] بوصف حقيقي، والتانية اتقسمت لـ commitين [[feat]] و [[fix]]، و [[WIP]] اتشالت أو بقت جزء من commit، و [[docs: ...]]، و [[fix(api)!: rename /order to /orders]] أو [[feat(api)!]]، والـ regex بتاع الدرس بيقبل الكل.`, sol: R`## قبل وبعد

| قبل | بعد | ليه |
|---|---|---|
| [[fixed the cart]] | [[fix(cart): round totals to 2 decimals]] | «fixed» مبتقولش إيه اللي اتصلّح. الوصف لازم يتفهم من غير ما تفتح الـ diff |
| [[Added coupons + fixed rounding]] | commitين: [[feat(cart): add coupon codes]] و [[fix(cart): stop negative totals]] | حاجتين مختلفتين. لو الـ coupons طلعت بايظة، [[revert]] كان هيشيل التصليح معاها |
| [[WIP]] | بتختفي | مش حاجة حد هيحتاجها. [[git commit --amend]] أو [[--fixup]] جوه الـ commit بتاعها قبل الدمج |
| [[update README]] | [[docs: explain how to run locally]] | النوع [[docs]]، والوصف بيقول اتحدّث إيه |
| [[changed /order endpoint to /orders]] | [[fix(api)!: rename /order to /orders]] | العملاء بيكلّموا [[/order]]، فأول ما ننشر هيتكسروا. لازم [[!]] |

وللأخيرة زوّد footer بيقول للعميل يعمل إيه:

~~~text الرسالة كاملة
fix(api)!: rename /order to /orders

BREAKING CHANGE: clients must call /orders, /order returns 404
~~~

## التأكيد بالـ regex

~~~text grep -cE '^(feat|fix|docs|chore|refactor|test)(\([a-z0-9-]+\))?!?: .+' messages.txt
5
~~~

الملف فيه الخمسة الجداد ومعاهم [[fixed the cart]] و [[WIP]] القدام. [[grep -c]] عدّ ٥، و [[grep -v]] طبع القديمين بس.

## إزاي تقسم commit واحد فيه شغلين

[[git reset HEAD~1]] (الملفات بتفضل)، وبعدين [[git add -p]] لكل جزء و commit. التفاصيل في درس «git add -p».` },
            { lvl: 'تطبيق', t: R`بيانات حقيقية الشكل: اعمل ملف [[subjects.txt]] فيه ٣٠ عنوان commit (أي أنواع، وفيهم ٤ مش على الشكل و ٢ فيهم [[!]]). طلّع بأمر واحد عدد كل نوع مرتّب من الأكتر للأقل، وبأمر تاني العناوين الغلط بأرقام سطورها.`, done: R`الأمر الأول (فلتر العناوين السليمة بـ [[grep -E]] الأول، وبعدين [[grep -oE '^[a-z]+' | sort | uniq -c | sort -rn]]) بيطبع جدول الأعداد والمجموع ٢٦، والتاني ([[grep -nvE]]) بيطبع الـ ٤ بأرقام سطورهم.`, sol: R`## الأمرين

~~~bash
ok='^[a-z]+(\([a-z0-9-]+\))?!?: .+'
grep -E "$ok" subjects.txt | grep -oE '^[a-z]+' | sort | uniq -c | sort -k1,1nr -k2
grep -nvE "$ok" subjects.txt
~~~

~~~text الأول: عدد كل نوع
      9 fix
      5 feat
      3 chore
      3 docs
      2 refactor
      2 test
      1 ci
      1 perf
~~~

~~~text التاني: الغلط بأرقام سطورها
5:updated stuff
12:Fix: typo
21:WIP
29:feat add search
~~~

٢٦ + ٤ = ٣٠، وده نفس [[wc -l < subjects.txt]]. و [[grep -cE '^[a-z]+(\([a-z0-9-]+\))?!: ' subjects.txt]] طبع ٢: الـ breaking.

## الشرح

- **[[grep -E "$ok"]] الأول:** العناوين السليمة بس. لو بدأت بـ [[grep -oE '^[a-z]+']] على طول، [[updated stuff]] هتتعد كنوع اسمه [[updated]]، و [[feat add search]] هتزوّد [[feat]] واحد وهي غلط. المجموع كان هيطلع ٢٨ بدل ٢٦.
- **[[sort | uniq -c]]:** [[uniq]] بيعدّ السطور المتكررة **اللي ورا بعض**، فلازم [[sort]] قبله.
- **[[sort -k1,1nr -k2]]:** رتّب بالعدد من الكبير للصغير، ولو اتساووا بالاسم. كده الترتيب ثابت كل مرة.
- **[[grep -nv]]:** [[-v]] اللي **مش** مطابق، و [[-n]] رقم السطر.

## ليه الأربعة غلط

[[updated stuff]] و [[WIP]] مفيهمش [[:]]. و [[Fix: typo]] حرفها كابيتال، والفريق متفق على السمول. و [[feat add search]] ناسية الـ [[:]]، ودي أخطر واحدة لأن شكلها سليم في عينك.

وعلى ريبو حقيقي بدل الملف: [[git log --no-merges --format=%s]].` },
            { lvl: 'تطبيق', t: R`صلّح الـ regex ده اللي في hook [[commit-msg]]: [[^(feat|fix|docs)(.*): .*]]. جرّبه على: [[feat: ]] (فاضي)، و [[fix(): x]]، و [[feature: x]]، و [[docs(api) x]]، و [[fix(api)!: x]]، وقول مين لازم يتقبل ومين يترفض وصلّح.`, done: R`الأصلي بيقبل ٣ غلط: [[feat: ]] و [[fix(): x]] و [[feature: x]]، وبيقبل [[fix(api)!: x]] بالصدفة عشان [[.*]] بتاخد أي حاجة. والـ regex بتاعك ([[^(feat|fix|docs)(\([a-z0-9-]+\))?!?: .+]]) بيقبل [[fix(api)!: x]] بس ويرفض الأربعة الباقيين، واتجرّب بـ [[printf ... | grep -E]] على الخمسة.`, sol: R`## الأصلي بيعمل إيه

[[^(feat|fix|docs)(.*): .*]] على الخمسة:

| الرسالة | المفروض | الأصلي | الجديد |
|---|---|---|---|
| [[feat: ]] (فاضي) | يترفض | **بيقبل** | بيرفض |
| [[fix(): x]] | يترفض | **بيقبل** | بيرفض |
| [[feature: x]] | يترفض | **بيقبل** | بيرفض |
| [[docs(api) x]] | يترفض | بيرفض | بيرفض |
| [[fix(api)!: x]] | يتقبل | بيقبل | بيقبل |

## ليه

[[(.*)]] معناها «**أي حاجة**، وممكن ولا حاجة». فهي مش «scope اختياري». في [[feature: x]] الـ [[feat]] طابقت، والـ [[.*]] بلعت [[ure]]. وفي [[fix(api)!]] بلعت [[(api)!]]، فقبلت الصح بالصدفة. و [[.*]] اللي في الآخر بتقبل وصف فاضي.

## الجديد

~~~bash
re='^(feat|fix|docs)(\([a-z0-9-]+\))?!?: .+'
printf 'fix(api)!: x' | grep -qE "$re" && echo yes || echo no
~~~

- [[(\([a-z0-9-]+\))?]]: قوس **حقيقي** ([[\(]]) وجواه حرف على الأقل، والكل اختياري بـ [[?]] مرة واحدة. فـ [[()]] الفاضية بتترفض.
- [[!?]]: علامة تعجب واحدة أو ولا واحدة.
- [[: .+]]: نقطتين ومسافة وحرف واحد على الأقل.

## الدرس

اختبر الـ regex على اللي المفروض **يترفض** زي ما بتختبره على اللي يتقبل. الأصلي كان هيعدّي أي تجربة برسايل سليمة، والتلاتة الغلط اللي عدّوا هم اللي كشفوه.` },
            { lvl: 'تحدي', t: R`ابني [[changelog.sh <from> <to>]] بيكتب markdown: عنوان [[## v1.5.0 (2026-11-03)]]، وتحته أقسام [[### ⚠ BREAKING CHANGES]] (العنوان مع سطر الـ footer لو موجود)، و [[### Features]]، و [[### Bug Fixes]]، وكل سطر فيه الـ scope بـ bold والهاش. والقسم الفاضي ميظهرش.`, done: R`على المعمل بيطبع ٣ أقسام، والـ breaking فيه الاتنين (واحد بـ [[!]] وواحد بـ footer ومعاه نص الـ footer)، و [[docs]] و [[update stuff]] مش ظاهرين، ومفيش [[### Performance]] فاضي.`, sol: R`## الكود

~~~bash changelog.sh
#!/usr/bin/env bash
# changelog.sh FROM TO: قسم CHANGELOG من الـ commits اللي بينهم
set -euo pipefail
from=$__{1:?usage: changelog.sh FROM TO} to=$__{2:?usage: changelog.sh FROM TO}
breaking='' features='' fixes='' performance=''
shape='^([a-z]+)(\(([a-z0-9-]+)\))?(!?): (.+)$'

while read -r hash subject; do
  [[ $subject =~ $shape ]] || continue                      # مش على الشكل: مش بيدخل
  type=$__{BASH_REMATCH[1]} scope=$__{BASH_REMATCH[3]} bang=$__{BASH_REMATCH[4]} text=$__{BASH_REMATCH[5]}
  line="- $__{scope:+**$scope:** }$text ($hash)"$'\n'
  note=$(git log -1 --format=%b "$hash" | sed -nE 's/^BREAKING[ -]CHANGE: //p' | head -n 1)

  if [ -n "$bang$note" ]; then breaking+=$line; [ -z "$note" ] || breaking+="  - $note"$'\n'; fi
  case $type in
    feat) features+=$line ;;
    fix)  fixes+=$line ;;
    perf) performance+=$line ;;
  esac
done < <(git log --no-merges --format='%h %s' "$from..$to")

section() { [ -z "$2" ] || printf '\n### %s\n\n%s' "$1" "$2"; }
echo "## $__{VERSION:-$to} ($(git log -1 --format=%cs "$to"))"
section '⚠ BREAKING CHANGES' "$breaking"
section 'Features' "$features"
section 'Bug Fixes' "$fixes"
section 'Performance' "$performance"
~~~

## الشرح

- **[[shape]] و [[=~]]:** bash بيطبّق الـ regex وبيحط كل قوس في [[BASH_REMATCH]]: ١ النوع، و ٣ الـ scope من غير أقواسه، و ٤ الـ [[!]]، و ٥ الوصف. والـ regex في متغيّر عشان bash ميفهمش الأقواس غلط لو اتكتبت جوه الشرط على طول.
- **[[$__{scope:+**$scope:** }]]:** لو فيه scope اطبعه bold ووراه مسافة، ولو مفيش متطبعش حاجة.
- **[[note]]:** نص الـ footer من الـ body. [[sed -nE 's/…//p']] بيطبع السطر اللي اتغيّر بس.
- **breaking مش بدل النوع:** [[fix(api)!]] بيظهر في القسمين. ده مقصود: اللي بيرقّي يبص على الـ breaking، واللي بيدوّر على تصليح يلاقيه في مكانه.
- **[[section]]:** بيطبع العنوان لو فيه محتوى بس، فمفيش [[### Performance]] فاضي.
- **[[< <(git log …)]]** مش [[git log … | while]]: الـ pipe بيشغّل اللوب في shell تاني، والمتغيّرات كانت هترجع فاضية.

## الناتج

~~~markdown bash changelog.sh v1.4.2 v2.0.0
## v2.0.0 (2026-11-03)

### ⚠ BREAKING CHANGES

- **db:** pool (1d2fb63)
  - DB_URL replaces DB_HOST and DB_PORT
- **api:** rename /order to /orders (bde8a7b)

### Features

- **cart:** coupon codes (06771a2)

### Bug Fixes

- **api:** rename /order to /orders (bde8a7b)
- **cart:** round totals to 2 decimals (e9f5087)
~~~

[[docs: how to run]] و [[update stuff]] مش موجودين: الأول نوعه مبيهمش المستخدم، والتاني مش على الشكل أصلًا. و [[refactor(db): pool]] ظهر في الـ breaking **بس**، لأن الـ footer بتاعه بيكسر العملاء.

لاحظ إن [[pool]] وصف ضعيف، وفي الـ changelog بان. رسالة الـ commit هنا بقت كلام بيقراه المستخدم.` },
            { lvl: 'تحدي', t: R`دوّر بنفسك: من [[git help log]] (جزء [[trailers]]) و [[git help interpret-trailers]]: إزاي تضيف [[Refs: #142]] لآخر رسالة بأمر واحد من غير ما تفتح محرر؟ وإزاي تطبع قيمة [[Refs]] بس من آخر ١٠ commits؟`, done: R`الأمر [[git commit --amend --trailer "Refs: #142" --no-edit]] اشتغل و [[git log -1]] فيه السطر في الآخر، و [[git log -10 --format='%(trailers:key=Refs,valueonly)' | grep .]] بيطبع [[#142]] بس (من غير [[grep .]] بيطلع سطر فاضي لكل commit مالوش Refs).`, sol: R`## إضافة الـ trailer

~~~bash
git commit --amend --trailer "Refs: #142" --no-edit
~~~

~~~text git log -1 --format=%B
update stuff

Refs: #142
~~~

- [[--trailer]] بيحط السطر في آخر الرسالة وقبله سطر فاضي.
- [[--no-edit]]: سيب باقي الرسالة ومتفتحش المحرر.
- [[--amend]] بيعمل commit **جديد** بهاش جديد، فاعملها قبل الـ push بس.

## قراية القيمة

~~~bash
git log -10 --format='%(trailers:key=Refs,valueonly)'
~~~

بيطبع [[#142]]، **وسطر فاضي لكل commit مالوش Refs**. عشان تشيلهم زوّد [[| grep .]] (أي سطر فيه حرف):

~~~text git log -10 --format='%(trailers:key=Refs,valueonly)' | grep .
#142
~~~

ولو عايز تعرف الرقم ده بتاع أنهي commit:

~~~text git log -10 --format='%h%x09%(trailers:key=Refs,valueonly,separator=%x2C)' | grep '#'
32ecacc	#142
~~~

- [[key=Refs]]: المفتاح ده بس. و [[valueonly]]: القيمة من غير [[Refs: ]].
- [[separator=%x2C]]: لو الـ commit فيه كذا Refs، افصلهم بفاصلة بدل سطر جديد. [[%x2C]] هي الفاصلة بالـ hex، لأن الفاصلة العادية بتفصل الخيارات. و [[%x09]] tab.

## من برة commit

~~~text printf 'fix: x\n' | git interpret-trailers --trailer 'Refs: #9'
fix: x

Refs: #9
~~~

نفس الشغل على أي نص، وده اللي بنستخدمه جوه hook (درس «git hooks»، تمرين [[prepare-commit-msg]]). و [[#142]] لوحدها في آخر الرسالة على GitHub بتبقى لينك للـ issue، بس مبتقفلوش؛ للقفل اكتب [[Closes #142]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
git init -q -b main shop-api && cd shop-api
n=0; c(){ n=$((n+1)); echo "$n" >> f; git add f; git commit -q -m "$1" "$2" "$3"; }
c "chore: init" -m "init"; git tag v1.4.2
c "feat(cart): coupon codes" -m "coupons"
c "fix(cart): round totals" -m "round"
c "fix(api)!: rename /order to /orders" -m "rename"
c "refactor(db): pool" -m "BREAKING CHANGE: DB_URL replaces DB_HOST"
c "update stuff" -m "misc"
echo "bad: $(git log --format=%s v1.4.2..HEAD | grep -vE '^[a-z]+(\([a-z0-9-]+\))?!?: ')"
git log --format=%B v1.4.2..HEAD | grep -E '^BREAKING[ -]CHANGE: '
echo "trailer-space: [$(git log -1 --format='%(trailers:key=BREAKING CHANGE,valueonly)' HEAD~1 | tr -d '\n')]"
next(){
  last=$(git describe --tags --abbrev=0)
  s=$(git log --format=%s "$last..HEAD"); b=$(git log --format=%b "$last..HEAD")
  if printf '%s\n' "$b" | grep -qE '^BREAKING[ -]CHANGE: ' || printf '%s\n' "$s" | grep -qE '^[a-z]+(\([^)]*\))?!: '; then echo major
  elif printf '%s\n' "$s" | grep -qE '^feat(\([^)]*\))?: '; then echo minor
  elif printf '%s\n' "$s" | grep -qE '^(fix|perf)(\([^)]*\))?: '; then echo patch
  else echo none; fi
}
echo "main: $(next)"
git switch -q -c only-fix v1.4.2 && c "fix(cart): x" -m "x" && echo "only-fix: $(next)"
git switch -q -c only-docs v1.4.2 && c "docs: y" -m "y" && echo "only-docs: $(next)"`, expect: [R`bad: update stuff`, R`BREAKING CHANGE: DB_URL replaces DB_HOST`, R`trailer-space: []`, R`main: major`, R`only-fix: patch`, R`only-docs: none`] },
          ],
        },
        {
          cmd: "trunk-based ولا git flow",
          title: "الفريق يمشي إزاي في الـ branches؟ trunk-based ولا git flow، وإيه اللي كل واحد بيكلّفه",
          learn: R`تفرق بين git flow و GitHub flow و trunk-based بالرسم والأوامر، وتعرف كل واحد مناسب لأنهي فريق ومنتج، وتعمل release branch و hotfix و feature flag صح.`,
          out: R`[[git log --graph --oneline --all]] على معمل git flow فيه [[develop]] و [[release/1.1.0]] و [[hotfix/1.1.1]] و merge commits، وعلى trunk-based خط واحد تقريبًا و [[release/1.1]] فيه commit واحد [[cherry picked from]].`,
          desc: R`أي فريق محتاج يتفق: الشغل الجديد بيعيش فين، وبيدخل main إمتى، والـ release بيطلع منين، والـ hotfix بيتعمل إزاي. فيه ٣ طرق مشهورة:

- **git flow**: [[main]] فيه الإصدارات بس، و [[develop]] فيه الشغل الجاي، و [[feature/*]] من [[develop]]، و [[release/*]] لتجهيز الإصدار، و [[hotfix/*]] من [[main]]. تقيلة، ومناسبة لمنتج بيطلع بإصدارات ليها أرقام وفيه أكتر من إصدار مدعوم (برنامج بيتسطّب، أو مكتبة).
- **GitHub flow**: [[main]] دايمًا قابل للنشر، و branch قصير لكل تغيير، و PR، و merge، و deploy.
- **trunk-based**: الكل بيدمج في [[main]] (الـ trunk) كل يوم أو أقل، بـ branches عمرها ساعات، والشغل اللي لسه مخلصش بيدخل مقفول بـ feature flag. والـ release من main بـ tag، ولو محتاج تصلّح إصدار قديم: [[release/*]] من الـ tag و [[cherry-pick -x]].

أغلب فرق الويب اللي بتنشر كل يوم بتستخدم trunk-based أو GitHub flow، لأن الـ branch اللي بيعيش أسابيع بيبعد عن main، والدمج بيبقى وجع (conflicts وbugs من التجميع).`,
          example: R`git switch -c develop && git switch -c feature/coupons
git switch develop && git merge --no-ff feature/coupons
git switch -c release/1.1.0 && git switch main && git merge --no-ff release/1.1.0 && git tag v1.1.0
git switch -c ali/coupons main && git switch main && git merge --ff-only ali/coupons
git merge --squash mona/rounding && git commit -m "fix(cart): round totals (#12)"
git switch -c release/1.1 v1.1.0 && git cherry-pick -x main
git log --graph --oneline --all
git rev-list --left-right --count main...develop`,
          lines: [
            R`git flow: [[develop]] من main، وكل ميزة branch من [[develop]].`,
            R`الميزة بتخلص بـ merge في [[develop]]. [[--no-ff]] بيعمل merge commit حتى لو ممكن fast-forward، عشان الميزة تفضل باينة كمجموعة في الرسم.`,
            R`release branch من [[develop]] للتجهيز (رقم الإصدار، تصليحات أخيرة)، وبعدين merge في main و tag عليه. وفي git flow لازم يرجع [[develop]] كمان.`,
            R`trunk-based: branch قصير من main، وبعد المراجعة بيدخل main بـ fast-forward (أو rebase)، فالتاريخ خط واحد.`,
            R`أو squash: كل commits الـ branch بيبقوا commit واحد على main برسالة الـ PR. ده اللي زرار «Squash and merge» في GitHub بيعمله.`,
            R`تصليح لإصدار قديم في trunk-based: branch من الـ tag، و [[cherry-pick -x]] للتصليح اللي اتعمل على main. [[-x]] بيكتب في الرسالة أصل الـ commit.`,
            R`بيرسم كل الـ branches. شكل الرسم لوحده بيقولك الفريق ماشي بأنهي طريقة.`,
            R`بيطبع رقمين: كام commit في main مش في [[develop]]، وكام في [[develop]] مش في main. كل ما الأرقام تكبر، الدمج الجاي أصعب.`,
          ],
          try: R`ابني المعملين اللي في الشرح ([[gitflow]] و [[trunk]]) في [[~/lab/gitteam/flow]]، وقارن [[git log --graph --oneline --all]] في الاتنين. وبعدين في [[gitflow]]: عدّل نفس السطر في [[develop]] وفي [[hotfix/1.1.2]] وشوف الـ conflict اللي بيحصل لما ترجّع الـ hotfix لـ [[develop]].`,
          teach: R`## ليه الموضوع ده مهم أصلًا؟

الطريقة دي بتحدد: كام مرة في اليوم الناس بتعمل conflicts، والكود بيستنى قد إيه عشان يتنشر، وإزاي تصلّح bug في الإنتاج الساعة ٢ بالليل. مفيش طريقة «صح» لكل فريق، بس فيه طريقة غلط لفريقك.

اتجرّب على Git Bash في ويندوز (Git 2.56). الهاشات عندك هتختلف.

---

## ١. git flow في معمل

~~~bash
mkdir -p ~/lab/gitteam/flow && cd ~/lab/gitteam/flow
git init -q -b main gitflow && cd gitflow
c(){ echo "$1" >> log.txt; git add .; git commit -qm "$1"; }
c "init"; git tag v1.0.0
git switch -qc develop
git switch -qc feature/coupons; c "feat: coupons"
git switch -q develop; git merge -q --no-ff -m "Merge branch 'feature/coupons' into develop" feature/coupons
git switch -qc release/1.1.0; c "chore: bump 1.1.0"
git switch -q main; git merge -q --no-ff -m "Merge branch 'release/1.1.0'" release/1.1.0; git tag v1.1.0
git switch -q develop; git merge -q --no-ff -m "Merge branch 'release/1.1.0' into develop" release/1.1.0
git switch -q main; git switch -qc hotfix/1.1.1; c "fix: total rounding"
git switch -q main; git merge -q --no-ff -m "Merge branch 'hotfix/1.1.1'" hotfix/1.1.1; git tag v1.1.1
git switch -q develop; git merge -q --no-ff -m "Merge branch 'hotfix/1.1.1' into develop" hotfix/1.1.1
git log --graph --oneline --all --format='%h%d %s'
~~~

~~~text الناتج
*   32bee8e (HEAD -> develop) Merge branch 'hotfix/1.1.1' into develop
|\
* \   1ed07ff Merge branch 'release/1.1.0' into develop
|\ \
| | | *   d46c39d (tag: v1.1.1, main) Merge branch 'hotfix/1.1.1'
| | | |\
| | | |/
| | |/|
| | * | acf2163 (hotfix/1.1.1) fix: total rounding
| | |/
| | *   576734f (tag: v1.1.0) Merge branch 'release/1.1.0'
| | |\
| | |/
| |/|
| * | b212719 (release/1.1.0) chore: bump 1.1.0
|/ /
* |   f8d2cc2 Merge branch 'feature/coupons' into develop
|\ \
| |/
|/|
| * df807d4 (feature/coupons) feat: coupons
|/
* 4af72ea (tag: v1.0.0) init
~~~

٣ commits فيهم شغل حقيقي ([[coupons]] و [[bump]] و [[rounding]])، و ٥ merge commits. والرسم ده لميزة واحدة وإصدار واحد و hotfix واحد.

| الـ branch | بيتعمل من | بيرجع لـ | عمره |
|---|---|---|---|
| [[main]] | — | — | دايمًا، وفيه الإصدارات بس (كل commit عليه tag) |
| [[develop]] | [[main]] | — | دايمًا، وفيه الإصدار الجاي |
| [[feature/*]] | [[develop]] | [[develop]] | أيام لأسابيع |
| [[release/*]] | [[develop]] | [[main]] **و** [[develop]] | لحد الإصدار |
| [[hotfix/*]] | [[main]] | [[main]] **و** [[develop]] | ساعات |

### الثمن

- كل تصليح بيتدمج مرتين. لو نسيت ترجّع الـ hotfix لـ [[develop]]، الإصدار الجاي هيرجّع الـ bug.
- [[develop]] و [[main]] بيبعدوا عن بعض. [[git rev-list --left-right --count main...develop]] بيقيس ده: الرقم الشمال commits في main مش في [[develop]] والعكس.
- الـ feature اللي عاشت أسبوعين بتدخل [[develop]] مرة واحدة، والـ conflicts بتبقى كبيرة.

---

## ٢. trunk-based في معمل

~~~bash
cd ~/lab/gitteam/flow && git init -q -b main trunk && cd trunk
c(){ echo "$1" > "$2"; git add .; git commit -qm "$1"; }
c "init" README
git switch -qc ali/coupons; c "feat(cart): coupons behind flag" coupons.js
git switch -q main; git merge -q --ff-only ali/coupons; git branch -qd ali/coupons
git switch -qc mona/rounding; c "fix(cart): round totals" total.js
git switch -q main; git merge -q --squash mona/rounding; git commit -qm "fix(cart): round totals (#12)"; git branch -qD mona/rounding
git tag v1.1.0
c "feat(cart): enable coupons flag by default" flags.json
git switch -qc release/1.1 v1.1.0
git switch -q main; c "fix(api): null price crash" price.js
git switch -q release/1.1; git cherry-pick -x main; git tag v1.1.1
git switch -q main
git log --graph --oneline --all --format='%h%d %s'
~~~

~~~text الناتج
* d31494b (HEAD -> main) fix(api): null price crash
* a987d1e feat(cart): enable coupons flag by default
| * bcb4820 (tag: v1.1.1, release/1.1) fix(api): null price crash
|/
* 1f4195e (tag: v1.1.0) fix(cart): round totals (#12)
* 8c50860 feat(cart): coupons behind flag
* f6133c7 init
~~~

- خط واحد. كل commit على main عدّى CI وممكن يتنشر.
- [[--ff-only]] مع branch [[ali]] و [[--squash]] مع branch [[mona]]: الاتنين مبيعملوش merge commits.
- [[git branch -D]] (كابيتال) مع الـ squash: git مش شايف إن [[mona/rounding]] اتدمج (الـ commit على main جديد)، فـ [[-d]] بيرفض.
- [[release/1.1]] اتعمل **بعدين**، لما احتجنا نصلّح [[v1.1.0]] من غير ما ننشر الـ [[flag by default]] اللي على main.

~~~text git log -1 --format=%B release/1.1
fix(api): null price crash

(cherry picked from commit d31494ba86c34bc443f82807406fc59a75349af7)
~~~

[[-x]] كتب الأصل، فأي حد يقدر يعرف التصليح ده جه منين. والتصليح **دايمًا** على main الأول وبعدين cherry-pick، مش العكس، عشان ميضيعش.

### فخ اتقابل في المعمل: cherry-pick و conflict

أول نسخة من المعمل كانت كل الـ commits بتكتب في نفس الملف [[log.txt]]، و [[cherry-pick]] على [[release/1.1]] وقف:

~~~text الناتج
error: could not apply b2330d1... fix(api): null price crash
hint: After resolving the conflicts, mark them with
hint: "git add/rm <pathspec>", then run
hint: "git cherry-pick --continue".
fatal: cannot switch branch while cherry-picking
~~~

الـ commit اتعمل فوق سطر مش موجود في الـ release، فـ git مش عارف يحطه فين. وبعدها [[git switch]] رفض لأن الـ cherry-pick لسه مفتوح. الحل: تحل الـ conflict و [[git cherry-pick --continue]]، أو [[git cherry-pick --abort]]. وده بيحصل كتير لما main يبعد عن الـ release: سبب تاني إن release branches تعيش قصيرة.

---

## ٣. الـ feature flag: إزاي تدمج شغل لسه مخلصش

trunk-based معناه إن الـ coupons ممكن تدخل main وهي نص شغالة. اللي بيمنعها توصل للمستخدم:

~~~javascript coupons.js
const flags = require('./flags.json');           // { "coupons": false }
function applyCoupon(cart, code) {
  if (!flags.coupons) return cart;              // مقفولة: الكود موجود بس مش بيشتغل
  return { ...cart, discount: lookup(code) };
}
~~~

- الـ flag ممكن يبقى ملف، أو متغيّر بيئة، أو خدمة (LaunchDarkly أو Unleash) تقفل وتفتح من غير deploy.
- لما الميزة تخلص: commit صغير يفتح الـ flag ([[enable coupons flag by default]] في المعمل)، وبعد أسبوع commit يشيل الـ [[if]] والـ flag. لو سبت الـ flags تتراكم الكود بيبقى متاهة.

---

## ٤. تختار إيه

| الحالة | الأنسب | ليه |
|---|---|---|
| موقع أو API بيتنشر كل يوم، و CI كويس | trunk-based أو GitHub flow | أقل conflicts، والكود يوصل أسرع |
| فريق صغير وبيعمل PRs | GitHub flow | بسيط: main و branch قصير |
| تطبيق موبايل أو برنامج بيتسطّب، وإصدارات بأرقام | trunk-based مع release branches، أو git flow | لازم تصلّح إصدار قديم والجديد شغّال |
| مكتبة بتدعم v1 و v2 مع بعض | branches طويلة لكل إصدار رئيسي ([[v1.x]]) | كل إصدار ليه تصليحاته |
| مفيش اختبارات أوتوماتيك | مش الطريقة المشكلة: اكتب CI الأول | trunk-based من غير CI = main بايظ دايمًا |

وصاحب git flow نفسه (Vincent Driessen) كتب ملاحظة في ٢٠٢٠ على المقال الأصلي إن الفرق اللي بتنشر باستمرار (web apps) يبصوا على حاجة أبسط زي GitHub flow.

---

## الخلاصة

| | git flow | GitHub flow | trunk-based |
|---|---|---|---|
| branches دايمة | [[main]] و [[develop]] | [[main]] | [[main]] |
| عمر الـ feature branch | أيام لأسابيع | أيام | ساعات ليوم |
| الشغل اللي مخلصش | في الـ branch | في الـ branch | في main ورا flag |
| الـ release | [[release/*]] من [[develop]] | كل merge = deploy | tag على main، و [[release/*]] لو محتاج |
| الـ hotfix | [[hotfix/*]] من main ويرجع للاتنين | branch و PR عادي | على main و [[cherry-pick -x]] |
| الرسم | merges كتير | merges قصيرة | خط واحد |`,
          ref: [
            { t: R`A successful Git branching model (Vincent Driessen)`, url: "https://nvie.com/posts/a-successful-git-branching-model/" },
            { t: R`GitHub Docs: GitHub flow`, url: "https://docs.github.com/en/get-started/using-github/github-flow" },
            { t: R`trunkbaseddevelopment.com`, url: "https://trunkbaseddevelopment.com/" },
            { t: R`git-merge-tree`, url: "https://git-scm.com/docs/git-merge-tree" },
          ],
          pre: ["git/git switch / branch", { to: "git/git merge", why: R`الفرق بين [[--no-ff]] و [[--ff-only]] و [[--squash]]` }, "git/git tag / cherry-pick", "git/الـ conflicts"],
          deep: {
            why: R`كل branch بيعيش لوحده بيبعد عن الباقي، وتمن الدمج بيكبر مع الوقت مش بشكل ثابت. الطرق دي في الحقيقة إجابات مختلفة على سؤال «نسيب الكود يبعد قد إيه قبل ما نجمّعه؟». git flow بيقبل بعد كبير مقابل إصدارات مرتبة، و trunk-based بيدمج كل يوم مقابل إنه محتاج CI قوي و feature flags.`,
            how: R`الفرق كله في الأوامر اللي بتتكرر: git flow بيعتمد على [[merge --no-ff]] عشان كل feature و release يفضل باين كـ merge commit، وعلى tags على main. و trunk-based بيعتمد على [[merge --ff-only]] أو [[--squash]] أو rebase فالتاريخ يبقى خطي، وعلى [[cherry-pick -x]] لتصليح الإصدارات. وقياس البعد: [[git rev-list --left-right --count A...B]]، وقياس الـ conflicts قبل ما تحصل: [[git merge-tree --write-tree A B]] (Git 2.38+) بيعمل merge في الذاكرة ويطبع الـ conflicts من غير ما يلمس الفولدر.`,
            when: R`اختار مرة في أول المشروع واكتبها في [[CONTRIBUTING.md]]، وراجعها لما حاجة تتغيّر: الفريق كبر، أو بقيتوا تنشروا أكتر، أو بقى عندكم عملاء على إصدار قديم. وفي المقابلات «اشرح git flow وإيه البديل» سؤال شائع (تاب المقابلات، درس «trunk-based»).`,
            mistakes: R`git flow في موقع بيتنشر ١٠ مرات في اليوم، فـ [[develop]] و main بيبقوا نفس الحاجة مع خطوة زيادة. و hotfix بيرجع main بس وينسى [[develop]]. و feature branch عايش شهر «عشان يخلص الأول». و trunk-based من غير CI ولا flags فـ main بايظ. و feature flags بتتراكم ومحدش بيشيلها. والتصليح على [[release/*]] الأول وينسى main فالـ bug يرجع في الإصدار الجاي. و [[squash]] وبعدين [[git branch -d]] يرفض فتفتكر إن الدمج فشل.`
          },
          sol: R`[[gitflow]]: ٣ commits شغل و ٥ merges، و [[develop]] فيه كل حاجة، و main فيه [[v1.1.0]] و [[v1.1.1]]. و [[trunk]]: خط واحد، و [[release/1.1]] فيه commit واحد رسالته آخرها [[(cherry picked from commit ...)]]. ولو عدّلت نفس السطر في [[develop]] و hotfix، الـ merge الأخير بيقف بـ [[CONFLICT (content): Merge conflict in log.txt]].

اتجرّب على Git Bash (Git 2.56) على ويندوز. ملاحظة Vincent Driessen من صفحة المقال الأصلي (nvie.com)، و [[merge-tree --write-tree]] من وثائق git.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: في git flow، الـ hotfix بيتعمل من أنهي branch وبيرجع لأنهي branches؟ وفي trunk-based التصليح لإصدار قديم بيتعمل فين الأول وإزاي بيوصل للإصدار؟`, done: R`كتبت: من main ويرجع main و develop (وأي release مفتوح)، و في trunk-based على main الأول وبعدين [[cherry-pick -x]] على [[release/*]] من الـ tag.`, sol: R`## الإجابة

**git flow:** الـ [[hotfix/*]] بيتعمل من [[main]] (عشان ياخد الكود اللي في الإنتاج بالظبط، مش شغل [[develop]] اللي لسه مخلصش)، وبيرجع لـ [[main]] **و** [[develop]]. ولو فيه [[release/*]] مفتوح، بيرجع له بدل [[develop]]، لأن الـ release نفسه هيرجع لـ [[develop]] بعدين (من مقال git flow الأصلي).

**trunk-based:** التصليح بيتعمل على [[main]] **الأول**، وبعدين [[git cherry-pick -x]] على [[release/*]] اللي اتعمل من الـ tag.

## ليه الاتجاه مختلف

| | لو نسيت الخطوة التانية |
|---|---|
| git flow: نسيت ترجّع لـ [[develop]] | الإصدار الجاي بيرجّع الـ bug |
| trunk-based: نسيت الـ cherry-pick | الإصدار القديم لسه فيه الـ bug، بس العميل لسه بيشتكي فهتفتكر |

في trunk-based النسيان **بيبان على طول**. في git flow بيستخبى لحد الإصدار الجاي، وده أوحش وقت تكتشفه فيه.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: في معمل [[gitflow]]، [[git rev-list --left-right --count main...develop]] هيطبع إيه؟ وبعد ما تعمل commit على [[develop]] من غير ما يتدمج؟ وجرّب.`, done: R`توقعت الأرقام قبل التشغيل وطابقت، وشرحت إن الرقم الشمال commits main اللي مش في develop (١ بس: الـ merge بتاع الـ hotfix، لأن merge الـ release وصل develop مع الـ hotfix)، وإن الـ commit الجديد زوّد اليمين بواحد ([[1 2]] بقت [[1 3]]).`, sol: R`## الناتج

~~~text git rev-list --left-right --count main...develop
1	2
~~~

وبعد commit على develop:

~~~text
1	3
~~~

## إيه هم بالظبط

~~~text git log --left-right --format='%m %s' main...develop
< Merge branch 'hotfix/1.1.1'
> Merge branch 'hotfix/1.1.1' into develop
> Merge branch 'release/1.1.0' into develop
~~~

- [[<]] في main بس، و [[>]] في develop بس.
- **الشمال ١ مش ٢:** main فيه merge commitين، بس الأول ([[Merge branch 'release/1.1.0']]) **وصل** لـ develop: [[hotfix/1.1.1]] اتعمل من main بعده، ولما اتدمج في develop جاب معاه كل اللي قبله. أغلب الناس بتتوقع ٢ هنا.
- **اليمين ٢:** الـ merge commits اللي اتعملت على develop نفسه.

## المهم

~~~text git rev-list --no-merges --left-right --count main...develop (بعد الـ commit الجديد)
0	1
~~~

من غير الـ merges: main مفيهوش أي شغل ناقص من develop، و develop سابق بـ commit واحد حقيقي. يعني الأرقام الأولى كانت مراسم git flow مش اختلاف في الكود. لو الشمال هنا بقى أكبر من صفر، ده **hotfix اتنسى** ومرجعش لـ develop، وده أحسن استخدام للأمر ده في CI.` },
            { lvl: 'تطبيق', t: R`ابني محاكاة: سكربت بيعمل ريبو وفريق من ٣ (ali و mona و sara)، كل واحد بيعدّل ملف [[config.json]] مشترك في سطور مختلفة على مدار ١٠ «أيام». مرة كل واحد بيدمج كل يوم (trunk)، ومرة كل واحد بيدمج يوم ١٠ بس (branches طويلة). اعدّ الـ conflicts في كل حالة، وكام سطر جواها.`, done: R`السكربت بيطبع عدد الـ conflicts في الحالتين (الطويلة أكتر بوضوح)، وتشغيله تاني بيدّي نفس الأرقام، وكتبت جملة بتفسّر الفرق.`, sol: R`## الكود

~~~bash sim-conflicts.sh
#!/usr/bin/env bash
# sim-conflicts.sh: نفس التعديلات مرتين، مرة بدمج كل يوم ومرة بدمج في آخر يوم
set -euo pipefail
people=(ali mona sara) days=10 keys=24
work=$(mktemp -d); trap 'rm -rf "$work"' EXIT
export GIT_AUTHOR_NAME=sim GIT_AUTHOR_EMAIL=sim@example.com GIT_COMMITTER_NAME=sim GIT_COMMITTER_EMAIL=sim@example.com
export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.autocrlf GIT_CONFIG_VALUE_0=false

new_repo() {                                   # config.json فيه 24 مفتاح، كل واحد في سطر
  git init -q -b main "$work/$1"; cd "$work/$1"
  { echo '{'; for ((k = 0; k < keys; k++)); do printf '  "key%02d": "start",\n' "$k"; done; echo '  "end": true'; echo '}'; } > config.json
  git add . && git commit -qm init
}
edit() {                                       # edit DAY PERSON: سطر واحد، مكانه ثابت في الحالتين
  local k=$(( ($1 * 7 + $2 * 5) % keys ))
  sed "s/\"key$(printf %02d $k)\": .*/\"key$(printf %02d $k)\": \"$__{people[$2]}-day$1\",/" config.json > c.tmp
  mv c.tmp config.json; git commit -qam "day $1: $__{people[$2]}"
}
merge() {                                      # بيزوّد merges و stops و blocks و lines
  merges=$((merges + 1))
  git merge -q --no-edit "$1" >/dev/null 2>&1 && return
  stops=$((stops + 1)); blocks=$((blocks + $(grep -c '^<<<<<<<' config.json)))
  lines=$((lines + $(sed -n '/^<<<<<<</,/^>>>>>>>/p' config.json | grep -c '"key')))     # سطور لازم إنسان يقارنها
  git merge --abort; git merge -q --no-edit -X theirs "$1" >/dev/null   # حل آلي عشان المحاكاة تكمّل
}
report() { printf '%-22s merges=%-3s stopped=%-3s blocks=%-3s lines to compare=%s\n' "$1" "$merges" "$stops" "$blocks" "$lines"; }

merges=0 stops=0 blocks=0 lines=0; new_repo daily
for ((d = 1; d <= days; d++)); do
  for p in 0 1 2; do git switch -qc "d$d-$__{people[$p]}" main; edit $d $p; done   # التلاتة بدأوا الصبح من نفس main
  git switch -q main
  for p in 0 1 2; do merge "d$d-$__{people[$p]}"; done
done
report 'merge every day'

merges=0 stops=0 blocks=0 lines=0; new_repo long
for p in 0 1 2; do
  git switch -qc "$__{people[$p]}" main
  for ((d = 1; d <= days; d++)); do edit $d $p; done
done
git switch -q main
for p in 0 1 2; do merge "$__{people[$p]}"; done
report "merge on day $days only"
~~~

## الشرح

- **نفس التعديلات في الحالتين:** [[edit]] بيحسب السطر من رقم اليوم والشخص بس ([[(day * 7 + person * 5) % 24]]). لو استخدمنا [[$RANDOM]] كل تشغيلة هتطلع برقم ومش هنعرف الفرق من طريقة الدمج ولا من الحظ.
- **[[merge every day]]:** الصبح التلاتة بياخدوا branch من نفس main، وآخر اليوم بيدمجوا واحد ورا التاني.
- **[[merge on day 10 only]]:** كل واحد على branch لوحده ١٠ أيام، والدمج كله في الآخر.
- **[[merge]]:** لو وقف، بيعدّ بلوكات [[<<<<<<<]] والسطور اللي جواها، وبعدين [[-X theirs]] بيحلها آليًا عشان المحاكاة تكمّل. في الحقيقة ده شغل إنسان.
- **[[GIT_CONFIG_COUNT]]:** إعداد لـ git من متغيّرات البيئة، فالسكربت مبيلمسش إعداداتك.

## الناتج (نفسه كل تشغيلة، ونفسه على Ubuntu)

~~~text bash sim-conflicts.sh
merge every day        merges=30  stopped=0   blocks=0   lines to compare=0
merge on day 10 only   merges=3   stopped=2   blocks=2   lines to compare=90
~~~

## التفسير

git بيعمل conflict لما اتنين يعدّلوا نفس السطر **أو سطور لازقة في بعض**. في يوم واحد ٣ تعديلات في ملف من ٢٤ سطر نادر يلزقوا. بعد ١٠ أيام كل واحد غيّر ١٠ سطور، فبقى شبه مستحيل ميلزقوش.

وبص على **السطور** مش على عدد الوقفات:

| يوم الدمج | وقفات | بلوكات | سطور للمقارنة |
|---|---|---|---|
| كل يوم | 0 | 0 | 0 |
| يوم ٥ | 2 | 4 | 16 |
| يوم ١٠ | 2 | 2 | 90 |

من ٥ أيام لـ ١٠، البلوكات **قلّت** لأنها لزقت في بعض وبقت بلوك واحد كبير، والسطور زادت ٥ مرات ونص. ضعف الوقت مش بيعمل ضعف الوجع، بيعمل أكتر بكتير. ودي محاكاة: رقمها مش رقم فريقك، بس اتجاهها هو هو.` },
            { lvl: 'تطبيق', t: R`صلّح الموقف: فريق trunk-based صلّح bug على [[release/1.1]] مباشرة وعمل [[v1.1.1]]، ونسي main. الإصدار [[v1.2.0]] رجّع الـ bug. اعمل الحالة في المعمل، ورجّع التصليح لـ main صح، واكتب قاعدة تمنعها.`, done: R`عملت [[cherry-pick -x]] من [[release/1.1]] لـ main (أو العكس صح في المرة الجاية)، و [[git log --grep "cherry picked"]] بيوري الأصل، و [[git cherry -v main release/1.1]] بقى أول السطر فيه [[-]] بدل [[+]] (مش [[git branch --contains]]: الـ cherry-pick هاشه جديد)، والقاعدة مكتوبة: التصليح على main الأول.`, sol: R`## الحالة

~~~text التصليح على الإصدار القديم بس
git show v1.1.1:total.js    →  round=half-up     (متصلّح)
git show v1.2.0:total.js    →  round=floor       (الـ bug رجع)
~~~

## لاقي اللي ناقص من main

~~~text git cherry -v main release/1.1
+ f038dd75e5c5e16ece6def36ac46a5cc488b1d37 fix(cart): round totals
~~~

[[git cherry]] بيقارن **محتوى** التغيير مش الهاش: [[+]] يعني مفيش زيه على main، و [[-]] يعني موجود.

## رجّعه

~~~bash
git switch main
git cherry-pick -x release/1.1
git tag v1.2.1
~~~

~~~text git log -1 --format=%B
fix(cart): round totals

(cherry picked from commit f038dd75e5c5e16ece6def36ac46a5cc488b1d37)
~~~

[[total.js]] بقى [[round=half-up]]، و [[git log --oneline --grep 'cherry picked' main]] بيطبع الـ commit ده، ومنه تعرف أصله.

## التأكيد، وفخ فيه

~~~text git cherry -v main release/1.1
- f038dd75e5c5e16ece6def36ac46a5cc488b1d37 fix(cart): round totals
~~~

بقت [[-]]: التصليح وصل main.

**متستخدمش [[git branch --contains f038dd7]] للتأكيد.** طبع [[release/1.1]] بس، حتى بعد ما رجّعنا التصليح، لأن الـ cherry-pick عمل commit تاني **بهاش تاني**. [[--contains]] بيدوّر على الهاش نفسه، و [[git cherry]] على التغيير.

## القاعدة

> أي تصليح بيدخل main الأول بـ PR، وبعدين [[cherry-pick -x]] على [[release/*]]. ومينفعش tag على [[release/*]] و [[git cherry main release/*]] فيه سطر أوله [[+]].

والجزء التاني بيتفرض أوتوماتيك في CI قبل الـ tag:

~~~bash
if git cherry origin/main HEAD | grep '^+'; then
  echo "التصليحات دي مش على main" >&2; exit 1
fi
~~~

لو التصليح اتعدّل وهو بيتنقل (كان فيه conflict)، التغيير مبقاش متطابق و [[git cherry]] هيقول [[+]] بالغلط. ساعتها سطر [[cherry picked from]] هو الدليل.` },
            { lvl: 'تحدي', t: R`قارن وقيس: بـ [[git merge-tree --write-tree]] (Git 2.38+) اكتب [[will-conflict.sh <branch>]] بيقول قبل ما تعمل merge لو الـ branch هيعمل conflict مع main وفي أنهي ملفات، من غير ما يلمس فولدرك. جرّبه على branch بيلمس نفس السطر وعلى branch نضيف.`, done: R`على الـ branch اللي فيه conflict بيطبع اسم الملف ويخرج بـ ١، وعلى النضيف [[clean]] ويخرج بـ ٠، و [[git status]] بعده فاضي في الحالتين.`, sol: R`## الكود

~~~bash will-conflict.sh
#!/usr/bin/env bash
# will-conflict.sh BRANCH [BASE]: هل دمج BRANCH في BASE هيعمل conflict؟ من غير ما يلمس الفولدر
set -uo pipefail
branch=$__{1:?usage: will-conflict.sh BRANCH [BASE]} base=$__{2:-main}
for ref in "$branch" "$base"; do
  git rev-parse -q --verify "$ref^{commit}" >/dev/null || { echo "no such branch: $ref" >&2; exit 2; }
done

out=$(git merge-tree --write-tree --name-only --no-messages "$base" "$branch"); code=$?
case $code in
  0) echo "clean: $branch merges into $base" ;;
  1) echo "conflict: $branch into $base"; tail -n +2 <<< "$out" | sed 's/^/  /'; exit 1 ;;
  *) echo "git merge-tree failed ($code), it needs git 2.38 or newer" >&2; exit 2 ;;
esac
~~~

## الشرح

- **[[git merge-tree --write-tree BASE BRANCH]]:** بيعمل الدمج كامل في [[.git/objects]] بس، من غير ما يلمس فولدرك ولا الـ index ولا أي branch. بيرجّع ٠ لو نضيف، و ١ لو فيه conflict، وأي رقم تاني يعني الأمر نفسه فشل.
- **[[--name-only]]:** من الملفات اللي فيها conflict اطبع الاسم بس. و [[--no-messages]]: من غير سطور [[CONFLICT (content)]].
- **[[tail -n +2]]:** أول سطر هاش الـ tree الناتج، وإحنا عايزين الأسامي اللي بعده.
- **[[out=$(…); code=$?]]:** لازم ناخد الرقم فورًا. ومن غير [[set -e]] هنا، لأن ١ نتيجة عادية مش عطل.
- **رقم ٢ لأخطاء الاستخدام:** عشان اللي بينادي السكربت يفرّق بين «فيه conflict» و «اسم الـ branch غلط».

## الناتج

~~~text bash will-conflict.sh mona/total
conflict: mona/total into main
  total.js
~~~

~~~text bash will-conflict.sh sara/docs
clean: sara/docs merges into main
~~~

~~~text bash will-conflict.sh nope
no such branch: nope
~~~

أرقام الخروج: ١ و ٠ و ٢. و [[git status --short]] بعدهم فاضي، و main على نفس الـ commit.

## على كل الـ branches المفتوحة

~~~bash
for b in $(git for-each-ref --format='%(refname:short)' refs/heads --no-merged main); do
  bash will-conflict.sh "$b"
done
~~~

كل يوم الصبح كده بيقولك مين محتاج يحدّث branch بتاعه قبل ما المشكلة تكبر.

**حدوده:** بيمسك conflict النص بس. لو منى غيّرت اسم دالة وسارة ندهت عليها بالاسم القديم في ملف تاني، git هيقول [[clean]] والكود هيتكسر. ده شغل الاختبارات.` },
            { lvl: 'تحدي', t: R`اشرحها لمدير فريق في ٦ سطور: الفريق ٥ أشخاص، وموقع بينشر كل يوم، ومفيش اختبارات أوتوماتيك، وعايزين git flow «عشان يبقى منظم». تنصح بإيه وليه، وإيه أول خطوة؟`, done: R`النصيحة فيها: GitHub flow أو trunk-based، وإن git flow هيزوّد خطوات من غير ما يحل مشكلتهم، وإن أول خطوة CI بيشغّل اختبارات على كل PR، وإن main محمي (درس «branch protection و CODEOWNERS»)، وسبب واحد على الأقل بالأرقام (عدد الـ merges أو الـ conflicts من المعمل).`, sol: R`## الرد

> أنصح بـ GitHub flow: [[main]] واحد دايمًا قابل للنشر، و branch قصير (يوم أو اتنين) لكل تغيير، و PR، وبعد الدمج بننشر.
> git flow معمول لمنتج بيطلع بإصدارات ليها أرقام وبيدعم القديم. إحنا بننشر كل يوم ومفيش غير إصدار واحد، فـ [[develop]] و [[release/*]] هيبقوا خطوات زيادة من غير فايدة.
> بالأرقام: في تجربة صغيرة، ميزة واحدة وإصدار و hotfix احتاجوا ٥ عمليات دمج لـ ٣ تغييرات. نفس الشغل بالطريقة التانية: صفر.
> والـ branches الطويلة هي اللي بتوجع: محاكاة لـ ٣ أشخاص، الدمج كل يوم = صفر تعارض، والدمج بعد ١٠ أيام = ٩٠ سطر حد لازم يراجعهم بعينه.
> بس فيه مشكلة أكبر: مفيش اختبارات، وأي طريقة من غيرها هتطلّع main بايظ. فأول خطوة الأسبوع ده: اختبار واحد لأهم مسار (الدفع) بيتشغّل على كل PR.
> وتاني خطوة: نحمي main، فمحدش يدخّل حاجة من غير PR والاختبار أخضر. وبعد شهر نبص: كام مرة رجّعنا نشر؟

## ليه الرد ده بيقنع مدير

- **بدأ بالنصيحة** في أول سطر، والأسباب بعدها.
- **مقالش «git flow وحش»:** قال هو معمول لإيه، وإحنا مش كده.
- **أرقام من تجربة**، ومسمّيها تجربة ومحاكاة مش حقيقة مطلقة.
- **رد على اللي هو عايزه فعلًا.** هو قال «منظم»، والنظام اللي محتاجه هو اختبارات وحماية، مش أسامي branches أكتر.
- **أول خطوة صغيرة وليها معاد**، ومعاها رقم نقيس بيه.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
git init -q -b main trunk && cd trunk
c(){ echo "$1" > "$2"; git add .; git commit -qm "$1"; }
c "init" README
git switch -qc ali/coupons; c "feat(cart): coupons behind flag" coupons.js
git switch -q main; git merge -q --ff-only ali/coupons
git switch -qc mona/rounding; c "fix(cart): round totals" total.js
git switch -q main; git merge -q --squash mona/rounding >/dev/null; git commit -qm "fix(cart): round totals (#12)"
git branch -d mona/rounding 2>&1 | grep -o 'not fully merged'
git tag v1.1.0
c "feat(cart): enable flag" flags.json
git switch -qc release/1.1 v1.1.0
git switch -q main; c "fix(api): null price crash" price.js
git switch -q release/1.1; git cherry-pick -x main >/dev/null
git log -1 --format=%B | grep -o 'cherry picked from commit'
echo "merges on main: $(git rev-list --merges --count main)"
echo "release has flag: $(git ls-files | grep -c flags.json)"`, expect: [R`not fully merged`, R`cherry picked from commit`, R`merges on main: 0`, R`release has flag: 0`] },
          ],
        },
        {
          cmd: "جوه .git/: objects و refs و HEAD",
          title: "git internals: افتح فولدر .git/ واقرا الـ objects والـ refs والـ index بإيدك",
          learn: R`تعرف كل حاجة في [[.git/]] بتعمل إيه، وتقرا commit و tree و blob بـ [[git cat-file -p]]، وتحسب هاش ملف بإيدك، وتعمل commit من غير [[git commit]]، فتفهم ليه أوامر زي reset و reflog و rebase شغّالة كده.`,
          out: R`[[printf 'blob 6\0hello\n' | sha1sum]] بيطبع نفس [[ce01362...]] اللي [[git hash-object README.md]] طبعه، و [[git cat-file -p HEAD]] بيطبع [[tree]] و [[parent]] و [[author]].`,
          desc: R`فولدر [[.git]] هو الريبو كله. الملفات اللي بتشتغل عليها مجرد نسخة طالعة منه. وجواه ٣ حاجات أساسية:

- **objects** ([[.git/objects/]]): كل حاجة git حفظها، متخزنة باسم الهاش بتاع محتواها. ٤ أنواع: [[blob]] (محتوى ملف، من غير اسمه)، و [[tree]] (فولدر: أسامي وأنواع وهاشات)، و [[commit]] (tree ومين وإمتى ورسالة والـ parent)، و [[tag]] (الـ annotated).
- **refs** ([[.git/refs/]] و [[packed-refs]]): أسامي بتشاور على هاش. الـ branch [[main]] ملف فيه ٤١ حرف (هاش وسطر جديد) وبس. و [[HEAD]] بيشاور على الـ branch اللي انت عليه ([[ref: refs/heads/main]]) أو على هاش مباشرة (detached).
- **index** ([[.git/index]]): اللقطة الجاية، اللي [[git add]] بيكتب فيها.

ولأن اسم كل object هو هاش محتواه: نفس الملف في ١٠ أماكن = object واحد، وأي تغيير في أي حرف = هاش جديد، وتعديل commit قديم = commit جديد وكل اللي بعده جديد (ده ليه rebase بيغيّر الهاشات). والأوامر اللي بتقرا ده من غير ما تغيّر حاجة اسمها plumbing: [[git cat-file]] و [[git rev-parse]] و [[git ls-files -s]] و [[git hash-object]].`,
          example: R`ls -A .git
cat .git/HEAD
git rev-parse HEAD
git cat-file -t HEAD
git cat-file -p HEAD
git cat-file -p 'HEAD^{tree}'
git cat-file -p HEAD:README.md
git ls-files -s
git hash-object README.md
printf 'blob 6\0hello\n' | sha1sum`,
          lines: [
            R`بيعرض كل اللي في [[.git]] حتى الملفات اللي أولها نقطة: [[HEAD]] و [[config]] و [[objects]] و [[refs]] و [[index]] و [[logs]] وغيرهم.`,
            R`[[HEAD]] ملف نصي: [[ref: refs/heads/main]] يعني «انت على branch main». لو فيه هاش مباشرة يبقى detached HEAD.`,
            R`بيحوّل أي اسم (HEAD، أو branch، أو tag، أو [[HEAD~2]]) لهاش كامل ٤٠ حرف. ده أساس أي سكربت.`,
            R`[[-t]] بيطبع نوع الـ object: [[commit]] هنا.`,
            R`[[-p]] (pretty) بيطبع المحتوى: هاش الـ tree، والـ parent، والـ author والـ committer بالوقت بالثواني، والرسالة.`,
            R`[[^{tree}]] معناها «الـ tree بتاع الـ commit ده»: كل سطر ملف أو فولدر بالـ mode والنوع والهاش والاسم.`,
            R`[[HEAD:README.md]] = الـ blob بتاع الملف ده في الـ commit ده. [[-p]] بيطبع محتواه زي ما اتحفظ.`,
            R`بيطبع الـ index: لكل ملف الـ mode وهاش الـ blob والـ stage ([[0]] عادي، و [[1]] و [[2]] و [[3]] وقت الـ conflict) والاسم.`,
            R`بيحسب الهاش اللي الملف ده هياخده لو اتحفظ، من غير ما يحفظه (ضيف [[-w]] عشان يكتبه في objects).`,
            R`نفس الحساب بإيدنا: الكلمة [[blob]] ومسافة والحجم بالبايت وبايت صفر ([[\0]]) وبعدين المحتوى، والـ SHA-1 بتاع ده كله هو الهاش.`,
          ],
          try: R`في [[~/lab/gitteam/in]] ابني الريبو اللي في الشرح بالتواريخ الثابتة (عشان الهاشات تطلع زي الدرس بالظبط)، واقرا كل object بـ [[cat-file -p]] لحد ما ترسم الشجرة: commit ثم tree ثم tree [[src]] ثم blobs. وبعدين اعمل commit بإيدك بـ [[write-tree]] و [[commit-tree]] و [[update-ref]].`,
          teach: R`## المعمل: هاشات تطلع عندك زي ما هي هنا

الهاش بتاع الـ commit فيه الاسم والإيميل والوقت. لو ثبّتناهم، أي حد يعمل نفس الخطوات ياخد نفس الهاشات بالظبط. اتجرّب على Git Bash في ويندوز (Git 2.56) وعلى [[ubuntu:24.04]] (Git 2.43)، ونفس الهاشات طلعت في الاتنين:

~~~bash
mkdir -p ~/lab/gitteam/in && cd ~/lab/gitteam/in
export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
export GIT_AUTHOR_DATE="2026-11-01T10:00:00+02:00" GIT_COMMITTER_DATE="2026-11-01T10:00:00+02:00"
git init -q -b main shop-api && cd shop-api
git config core.autocrlf false
ls -A .git
~~~

~~~text الناتج
HEAD
config
description
hooks
info
objects
refs
~~~

| الحاجة | فيها إيه |
|---|---|
| [[HEAD]] | انت واقف فين: [[ref: refs/heads/main]] |
| [[config]] | إعدادات الريبو ([[git config]] من غير [[--global]] بيكتب هنا) |
| [[description]] | بيستخدمه [[gitweb]] بس، تجاهله |
| [[hooks/]] | الـ hooks (درس «git hooks») |
| [[info/]] | [[exclude]]: زي [[.gitignore]] بس محلي ومش بيتعمله commit |
| [[objects/]] | كل الـ objects. فاضي دلوقتي |
| [[refs/]] | [[heads/]] للـ branches، و [[tags/]]، و [[remotes/]] |

[[core.autocrlf false]]: عشان ويندوز ميغيّرش نهايات السطور فالهاش يختلف عن لينكس.

---

## ١. أول blob

~~~bash
cat .git/HEAD
find .git/objects -type f | wc -l
printf 'hello\n' > README.md
git add README.md
find .git/objects -type f
git ls-files -s
~~~

~~~text الناتج
ref: refs/heads/main
0
.git/objects/ce/013625030ba8dba906f756967f9e9ca394464a
100644 ce013625030ba8dba906f756967f9e9ca394464a 0	README.md
~~~

- [[HEAD]] بيشاور على [[refs/heads/main]] اللي **لسه مش موجود** (مفيش commit). ده اسمه unborn branch، وده سبب الرسالة اللي تحت.
- [[git add]] عمل حاجتين: كتب object، وسجّل في الـ index إن [[README.md]] = الهاش ده.
- الملف اسمه أول حرفين فولدر والباقي اسم ملف ([[ce/0136...]]) عشان الفولدر الواحد ميبقاش فيه ملايين ملف.

### نحسب الهاش بإيدنا

~~~bash
git hash-object README.md
printf 'blob 6\0hello\n' | sha1sum
python -c "import zlib,sys;print(zlib.decompress(open(sys.argv[1],'rb').read()))" .git/objects/ce/013625030ba8dba906f756967f9e9ca394464a
~~~

~~~text الناتج
ce013625030ba8dba906f756967f9e9ca394464a
ce013625030ba8dba906f756967f9e9ca394464a *-
b'blob 6\x00hello\n'
~~~

- الهاش = SHA-1 لـ «النوع مسافة الحجم بايت-صفر المحتوى». [[hello]] وسطر جديد = ٦ بايت.
- الملف على الديسك هو نفس الكلام ده مضغوط بـ zlib، و Python فكّه ([[\x00]] هو بايت الصفر).
- **اسم الملف مش في الـ blob**. الاسم في الـ tree. فلو عندك ملفين بنفس المحتوى = blob واحد.

### قبل أول commit

~~~text git log -1 ثم git rev-parse HEAD
fatal: your current branch 'main' does not have any commits yet
fatal: ambiguous argument 'HEAD': unknown revision or path not in the working tree.
~~~

---

## ٢. أول commit: tree و commit

~~~bash
mkdir src && printf 'console.log(1)\n' > src/app.js
git add . && git commit -qm "first"
cat .git/refs/heads/main
git cat-file -t HEAD
git cat-file -p HEAD
~~~

~~~text الناتج
7b4a021b26c76d9f5fe4a8960cb954cf470dd689
commit
tree 4ddcf3071007618fa00203f516646c84d059d2f2
author ali <ali@example.com> 1793520000 +0200
committer ali <ali@example.com> 1793520000 +0200

first
~~~

- [[refs/heads/main]] اتعمل دلوقتي، وفيه هاش الـ commit. ده كل الـ branch.
- [[1793520000]]: الوقت بالثواني من ١٩٧٠ (Unix time)، و [[+0200]] المنطقة الزمنية.
- مفيش [[parent]]: ده أول commit (root).

~~~bash
git cat-file -p 'HEAD^{tree}'
git cat-file -p HEAD:src
git cat-file -p HEAD:README.md
git cat-file -s HEAD:README.md
~~~

~~~text الناتج
100644 blob ce013625030ba8dba906f756967f9e9ca394464a	README.md
040000 tree 6bf39f886ffb9362a2d2c1fae780940353ea5bb5	src
100644 blob e14c4f2a9561ade31986f9319d5c639094509905	app.js
hello
6
~~~

| الـ mode | معناه |
|---|---|
| [[100644]] | ملف عادي |
| [[100755]] | ملف executable (ده اللي [[chmod +x]] بيغيّره) |
| [[040000]] | فولدر (tree تاني) |
| [[120000]] | symlink |
| [[160000]] | submodule (هاش commit في ريبو تاني) |

دلوقتي [[find .git/objects -type f]] فيه ٥: blob [[README.md]] و blob [[app.js]] و tree [[src]] و tree أول الريبو و commit. الرسم:

~~~text الشجرة
commit 7b4a021 ── tree 4ddcf30 ─┬─ README.md → blob ce01362 ("hello")
                                └─ src/ → tree 6bf39f8 ── app.js → blob e14c4f2
~~~

---

## ٣. commit تاني: الـ parent والملفات المكررة

~~~bash
export GIT_AUTHOR_DATE="2026-11-01T10:05:00+02:00" GIT_COMMITTER_DATE="2026-11-01T10:05:00+02:00"
cp README.md docs.md && git add docs.md && git commit -qm "docs copy"
find .git/objects -type f | wc -l
git cat-file -p HEAD
git cat-file -p 'HEAD^{tree}'
~~~

~~~text الناتج
7
tree 8ddef1cb5ecc3a2e9c1d910413c9fe0f81b1aae9
parent 7b4a021b26c76d9f5fe4a8960cb954cf470dd689
author ali <ali@example.com> 1793520300 +0200
committer ali <ali@example.com> 1793520300 +0200

docs copy
100644 blob ce013625030ba8dba906f756967f9e9ca394464a	README.md
100644 blob ce013625030ba8dba906f756967f9e9ca394464a	docs.md
040000 tree 6bf39f886ffb9362a2d2c1fae780940353ea5bb5	src
~~~

- من ٥ لـ ٧ بس: tree جديد و commit جديد. [[docs.md]] نفس محتوى [[README.md]] فـ **نفس الـ blob**، و [[src]] متغيّرش فـ **نفس الـ tree** [[6bf39f8]].
- [[parent]]: ده اللي بيعمل التاريخ. [[git log]] بيمشي من HEAD لـ parent لـ parent.
- ولو غيّرت حرف في الـ commit الأول، هاشه هيتغيّر، فالـ [[parent]] هنا هيتغيّر، فهاش ده كمان. ده ليه [[--amend]] و rebase بيعملوا commits جديدة، وليه محدش يقدر يزوّر التاريخ من غير ما الهاشات تفضحه.

---

## ٤. الـ reflog والـ gc والـ packed-refs

~~~bash
cat .git/logs/HEAD
git gc -q
find .git/objects -type f | sort
cat .git/packed-refs
ls .git/refs/heads
~~~

~~~text الناتج
0000000000000000000000000000000000000000 7b4a021b26c76d9f5fe4a8960cb954cf470dd689 ali <ali@example.com> 1793520000 +0200	commit (initial): first
7b4a021b26c76d9f5fe4a8960cb954cf470dd689 b7673e599b38ca3cbcadbdd5a76cab6dc097d558 ali <ali@example.com> 1793520300 +0200	commit: docs copy
.git/objects/info/commit-graph
.git/objects/info/packs
.git/objects/pack/pack-dc71bad54b04120be84925b3105f9b5286d17778.idx
.git/objects/pack/pack-dc71bad54b04120be84925b3105f9b5286d17778.pack
.git/objects/pack/pack-dc71bad54b04120be84925b3105f9b5286d17778.rev
# pack-refs with: peeled fully-peeled sorted
b7673e599b38ca3cbcadbdd5a76cab6dc097d558 refs/heads/main
~~~

- [[.git/logs/HEAD]]: كل مرة HEAD اتحرّك، من هاش لهاش وليه. ده بالظبط اللي [[git reflog]] بيقراه (درس «git reflog»)، وده ليه commit اتمسح بـ [[reset --hard]] بيرجع: الـ object لسه موجود والـ reflog فاكر هاشه.
- [[git gc]]: جمع الـ ٧ objects في ملف [[.pack]] واحد مضغوط (وفيه deltas بين النسخ المتشابهة)، و [[.idx]] فهرس عشان يلاقي أي object بسرعة.
- الـ branches اتنقلت لـ [[packed-refs]] (سطر لكل ref)، و [[refs/heads]] بقى فاضي. فسكربت بيعمل [[cat .git/refs/heads/main]] هيقع بعد [[gc]]: استخدم [[git rev-parse main]] دايمًا.

---

## ٥. الـ branch والـ detached HEAD

~~~bash
git branch feature/x
cat .git/refs/heads/feature/x; wc -c < .git/refs/heads/feature/x
git switch -q --detach HEAD~1 && cat .git/HEAD
git switch -q main
~~~

~~~text الناتج
b7673e599b38ca3cbcadbdd5a76cab6dc097d558
41
7b4a021b26c76d9f5fe4a8960cb954cf470dd689
~~~

- عمل branch = كتابة ملف ٤١ بايت. ده ليه الـ branches في git ببلاش، على عكس أنظمة قديمة كانت بتنسخ الملفات.
- detached: [[HEAD]] فيه هاش بدل [[ref:]]. أي commit هنا مالوش branch يشاور عليه، فلو مشيت من غير ما تعمله branch هيضيع من [[git log]] (والـ reflog بس هيفتكره).

---

## ٦. commit من غير [[git commit]]

~~~bash
export GIT_AUTHOR_DATE="2026-11-01T10:10:00+02:00" GIT_COMMITTER_DATE="2026-11-01T10:10:00+02:00"
printf 'v2\n' > README.md && git add README.md
T=$(git write-tree); echo "tree=$T"
C=$(echo "chore: by hand" | git commit-tree "$T" -p HEAD); echo "commit=$C"
git status --short
git update-ref refs/heads/main "$C"
git log --oneline
git status --short
~~~

~~~text الناتج
tree=1c62e34f2e39f3a66e0247eee5f3b20878797b13
commit=50f5883673b47c81103483a8b12d7314d5861da7
M  README.md
50f5883 chore: by hand
b7673e5 docs copy
7b4a021 first
~~~

- [[write-tree]]: حوّل الـ index لـ trees واطبع هاش الأول.
- [[commit-tree]]: اعمل commit object بالـ tree ده والـ parent ده والرسالة من الـ stdin. لسه **مفيش branch** بيشاور عليه: [[git status]] لسه بيقول [[M  README.md]] (staged).
- [[update-ref]]: حرّك main للـ commit الجديد (وبيكتب في الـ reflog كمان). بعدها [[status]] فاضي.

يعني [[git commit]] = [[write-tree]] + [[commit-tree]] + [[update-ref]] + الـ hooks. ونفس الفكرة: [[git branch x]] = [[update-ref refs/heads/x HEAD]].

---

## ٧. [[rev-parse]] للسكربتات

(المسار في تاني سطر هيبقى مسار الفولدر عندك.)

~~~bash
git rev-parse --git-dir --show-toplevel --abbrev-ref HEAD
git rev-parse --short HEAD~1
git rev-parse HEAD:README.md
git show-ref
~~~

~~~text الناتج
.git
C:/Users/ali/lab/gitteam/in/shop-api
main
b7673e5
8c1384d825dbbe41309b7dc18ee7991a9085c46e
b7673e599b38ca3cbcadbdd5a76cab6dc097d558 refs/heads/feature/x
50f5883673b47c81103483a8b12d7314d5861da7 refs/heads/main
~~~

| الأمر | بيرجّع | مفيد في |
|---|---|---|
| [[--git-dir]] | مكان [[.git]] (ممكن يبقى مش في الفولدر الحالي: worktree أو submodule) | سكربت محتاج يكتب في [[.git]] |
| [[--show-toplevel]] | أول الريبو | سكربت بيتشغّل من أي فولدر جوه |
| [[--abbrev-ref HEAD]] | اسم الـ branch (أو [[HEAD]] لو detached) | الـ prompt والـ hooks |
| [[--short]] | هاش مختصر وفريد في الريبو | الرسايل واللوج |
| [[--is-inside-work-tree]] | [[true]] لو انت جوه ريبو | أول سطر في أي سكربت git |

وفيه ريبوهات بـ SHA-256 ([[git init --object-format=sha256]])، هاشاتها ٦٤ حرف. نفس الأفكار، بس لسه مش منتشرة على GitHub.`,
          ref: [
            { t: R`Pro Git: Git Objects`, url: "https://git-scm.com/book/en/v2/Git-Internals-Git-Objects" },
            { t: R`Pro Git: Git References`, url: "https://git-scm.com/book/en/v2/Git-Internals-Git-References" },
            { t: R`gitrepository-layout: كل ملف في .git`, url: "https://git-scm.com/docs/gitrepository-layout" },
            { t: R`git-cat-file`, url: "https://git-scm.com/docs/git-cat-file" },
            { t: R`شكل ملفات pack و idx`, url: "https://git-scm.com/docs/gitformat-pack" },
          ],
          pre: ["git/git add / commit", "git/git switch / branch", { to: "git/git reflog", why: R`في آخر الدرس هتشوف الملف اللي [[reflog]] بيقراه` }],
          deep: {
            why: R`لما تشوف git كقاعدة بيانات بسيطة (objects بالهاش و refs بأسامي)، الأوامر اللي كانت سحر بتبقى منطقية: [[reset]] بيحرّك ref، و [[reflog]] لوج حركة الـ refs، و [[rebase]] بيعمل commits جديدة لأن الـ parent اتغيّر، و [[gc]] بيمسح الـ objects اللي محدش بيشاور عليها، و shallow clone بيقطع سلسلة الـ parents. وده اللي بيخليك تنقذ ريبو بايظ بدل ما تمسحه.`,
            how: R`كل object بيتخزن كـ «النوع مسافة الحجم بايت-صفر المحتوى» مضغوط بـ zlib، واسمه SHA-1 للكلام ده قبل الضغط (أو SHA-256 في الريبوهات الجديدة بالخيار ده). الـ tree فيه سطر لكل عنصر: mode واسم وهاش (binary). والـ commit نص: [[tree]] وصفر أو أكتر [[parent]] و [[author]] و [[committer]] ورسالة. والـ refs ملفات نصية أو سطور في [[packed-refs]] (وفي Git الجديد ممكن reftable، ملف binary). و [[git gc]] بيعمل packfiles: objects كتير في ملف واحد، والنسخ المتشابهة متخزنة كـ delta من بعض. وأي object مش موصول بأي ref أو reflog بيتمسح بعد مدة ([[gc.pruneExpire]]، الافتراضي أسبوعين).`,
            when: R`لما ريبو يتصرف بغرابة (ref بيشاور على حاجة مش موجودة، أو [[fatal: bad object]])، ولما تكتب سكربت أو hook (استخدم plumbing: [[rev-parse]] و [[cat-file]] و [[for-each-ref]]، مش ناتج [[git status]] و [[git log]] العادي اللي ممكن يتغيّر شكله)، ولما تحتاج تفهم ليه عملية بتاخد مساحة أو وقت.`,
            mistakes: R`تعدّل ملفات في [[.git]] بإيدك وانت مش متأكد (خد نسخة الأول، واستخدم [[update-ref]] مش محرر). وسكربت بيقرا [[.git/refs/heads/main]] مباشرة فيقع بعد [[gc]]. وتفتكر إن اسم الملف جزء من الـ blob. وتفتكر إن [[git rm]] بيمسح الملف من التاريخ (الـ blob لسه موجود في كل commit قديم: السر اللي اترفع لازم يتغيّر). وتقارن هاشات بين ويندوز ولينكس و [[autocrlf]] شغّال فتلاقيها مختلفة.`
          },
          sol: R`الهاشات بالتواريخ الثابتة: blob [[README.md]] = [[ce01362]]، والـ commit الأول [[7b4a021]] وجواه [[tree 4ddcf30]]، والتاني [[b7673e5]] وفيه [[parent 7b4a021...]]، والـ commit اليدوي [[50f5883]]. و [[sha1sum]] على [[blob 6\0hello\n]] = [[ce01362...]]. وعدد الـ objects من ٥ لـ ٧ بعد [[docs.md]] (الـ blob متكررش)، وبعد [[gc]] كله في [[pack-*.pack]] و main في [[packed-refs]].

اتجرّب على Git Bash (Git 2.56) و Python 3.14 على ويندوز، و [[ubuntu:24.04]] (Git 2.43) بنفس الهاشات.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: إيه الـ ٤ أنواع objects، وكل واحد فيه إيه؟ واسم الملف بيتخزن في أنهي واحد؟`, done: R`كتبت blob (المحتوى بس) و tree (أسامي و modes وهاشات) و commit (tree و parents و author و committer ورسالة) و tag (annotated: الـ object والاسم واللي عمله ورسالة)، والاسم في الـ tree.`, sol: R`## الأربعة

| النوع | جواه إيه | شوفه بـ |
|---|---|---|
| [[blob]] | محتوى ملف، والمحتوى **بس** | [[git cat-file -p HEAD:README.md]] |
| [[tree]] | فولدر: سطر لكل عنصر فيه الـ mode والاسم والهاش (لـ blob أو لـ tree تاني) | [[git cat-file -p 'HEAD^{tree}']] |
| [[commit]] | هاش الـ tree، وهاشات الـ parents، والـ author والـ committer بالوقت، والرسالة | [[git cat-file -p HEAD]] |
| [[tag]] | (الـ annotated بس) هاش الـ object اللي عليه ونوعه، واسم الـ tag، ومين عمله، ورسالته | [[git cat-file -p v1.0.0]] |

## اسم الملف فين؟

في الـ **tree**، مش في الـ blob. وده بيفسّر ٣ حاجات:

- ملفين بنفس المحتوى وأسامي مختلفة = blob **واحد**.
- [[git mv a.txt b.txt]] مبيعملش blob جديد، بيعمل tree جديد بس. عشان كده git مبيسجّلش «إعادة تسمية»، بيستنتجها من إن نفس الهاش ظهر باسم تاني.
- [[HEAD:src/app.js]] معناها امشي: commit ← tree ← tree اسمه [[src]] ← السطر اللي اسمه [[app.js]].

والـ tag العادي ([[git tag v1]] من غير [[-a]]) **مش object**: ملف في [[refs/tags/]] فيه هاش الـ commit على طول.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: في معمل الدرس لو عملت [[printf 'hello\n' > a.txt && git add a.txt]]، عدد الملفات في [[.git/objects]] (قبل [[gc]]) هيزيد كام؟ وبعد [[git commit]]؟ ولو [[a.txt]] محتواه [[hello]] من غير سطر جديد؟`, done: R`توقعت صفر بعد الـ add (نفس blob [[ce01362]])، و ٢ بعد الـ commit (tree و commit)، و ١ زيادة لو من غير سطر جديد (blob تاني لأن المحتوى ٥ بايت)، وجرّبت ونفس الأرقام.`, sol: R`## الناتج

| الخطوة | عدد الملفات في [[.git/objects]] | الزيادة |
|---|---|---|
| البداية | 7 | |
| [[printf 'hello\n' > a.txt && git add a.txt]] | 7 | **صفر** |
| [[git commit -m a]] | 9 | ٢ |
| [[printf 'hello' > b.txt && git add b.txt]] (من غير سطر جديد) | 10 | ١ |

## ليه

**صفر:** الهاش من المحتوى بس، و [[hello]] بسطر جديد متخزن من أيام [[README.md]]:

~~~text git ls-files -s a.txt
100644 ce013625030ba8dba906f756967f9e9ca394464a 0	a.txt
~~~

الـ index اتغيّر (بقى فيه سطر لـ [[a.txt]])، والـ objects لأ.

**٢:** tree جديد (فيه السطر الجديد) و commit جديد. الـ tree بتاع [[src]] متغيّرش فمتعملش تاني.

**١:** [[hello]] من غير [[\n]] = ٥ بايت مش ٦، يعني محتوى تاني وهاش تاني:

~~~text git ls-files -s b.txt
100644 b6fc4c620b67d95f953a5c1c1230aaab5db5a1b0 0	b.txt
~~~

يعني الفرق اللي [[git diff]] بيقول عليه [[\ No newline at end of file]] بيعمل object كامل جديد.

## عدّهم بنفسك

[[find .git/objects -type f | wc -l]]، أو [[git count-objects]]. بعد [[git gc]] الاتنين هيقولوا أرقام تانية، لأن الكل بقى جوه ملف pack واحد.` },
            { lvl: 'تطبيق', t: R`مسألة: اكتب [[blobhash.py <file>]] بيحسب هاش الـ blob بنفسه بـ [[hashlib]] (من غير git) ويقارنه بـ [[git hash-object]]. جرّبه على ملف فاضي، وملف عربي، وملف binary.`, done: R`الملف الفاضي بيطلّع [[e69de29bb2d1d6434b8b29ae775ad8c2e48c5391]] زي git، والملفين التانيين نفس هاش [[git hash-object]]، والسكربت بيقرا الملف bytes مش text (وإلا العربي و CRLF هيختلفوا).`, sol: R`## الكود

~~~python blobhash.py
"""blobhash.py FILE...: هاش الـ blob من غير git، ومقارنته بـ git hash-object."""
import hashlib
import subprocess
import sys


def blob_hash(data: bytes) -> str:
    return hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest()


if len(sys.argv) < 2:
    sys.exit("usage: blobhash.py FILE...")
bad = 0
for path in sys.argv[1:]:
    with open(path, "rb") as f:                    # rb: البايتات زي ما هي، من غير ترجمة سطور ولا encoding
        data = f.read()
    mine = blob_hash(data)
    git = subprocess.run(["git", "hash-object", "--no-filters", "--", path],
                         capture_output=True, text=True, check=True).stdout.strip()
    same = mine == git
    bad += not same
    print(f"{mine}  {len(data):>5} bytes  {'same as git' if same else 'git says ' + git}  {path}")
sys.exit(1 if bad else 0)
~~~

## الشرح

- **[[b"blob %d\0" % len(data)]]:** الراس اللي git بيحطه: كلمة [[blob]] ومسافة والطول وبايت صفر. [[len]] على [[bytes]] بيعدّ البايتات.
- **[[open(path, "rb")]]:** [[b]] يعني هات البايتات زي ما هي.
- **[[--no-filters]]:** من غيرها [[git hash-object]] بيطبّق إعدادات الريبو الأول. على ويندوز ([[core.autocrlf=true]]) بيحوّل CRLF لـ LF قبل الحساب، فالهاش بيطلع مختلف مع إن حسابك صح.

## الناتج

~~~text python blobhash.py empty.txt ar.txt bin.dat crlf.txt
e69de29bb2d1d6434b8b29ae775ad8c2e48c5391      0 bytes  same as git  empty.txt
b736254a28d32f2479e4cb632d0cebc41333e3ab     21 bytes  same as git  ar.txt
73318755de24e2ef93aa67f4f552807292c660c4   2000 bytes  same as git  bin.dat
c30dea8a3641ea99b125d04d599d843712292759      6 bytes  same as git  crlf.txt
~~~

[[e69de29…]] هتشوفها كتير: أي ملف فاضي في أي ريبو في الدنيا.

## لو قريته كنص بيحصل إيه

~~~python wrong.py
import sys, hashlib
d = open(sys.argv[1], encoding="utf-8").read()
print(hashlib.sha1(("blob %d\0" % len(d) + d).encode()).hexdigest())
~~~

| الملف | [[wrong.py]] | الصح |
|---|---|---|
| [[ar.txt]] | [[4733b799…]] | [[b736254a…]] |
| [[crlf.txt]] | [[422c2b7a…]] | [[c30dea8a…]] |

- **العربي:** [[سلام يا منى]] وسطر جديد = ١٢ حرف بس **٢١ بايت** (كل حرف عربي بايتين في UTF-8). [[len]] على نص بيعدّ الحروف، فالراس بقى [[blob 12]] بدل [[blob 21]].
- **CRLF:** Python بيحوّل [[\r\n]] لـ [[\n]] وهو بيقرا نص. ونفس الهاش الغلط [[422c2b7a…]] هو اللي [[git -c core.autocrlf=true hash-object crlf.txt]] بيطبعه، لأنه عمل نفس التحويل.
- **[[bin.dat]]:** مش هيتقري أصلًا، [[UnicodeDecodeError]].` },
            { lvl: 'تطبيق', t: R`صلّح السكربت ده اللي بيطبع الـ branch الحالي وهاشه: [[cat .git/HEAD | cut -d/ -f3]] و [[cat .git/refs/heads/$b]]. جرّبه بعد [[git gc]] وعلى branch اسمه [[feature/x]] وعلى detached HEAD، واكتبه بـ plumbing.`, done: R`لقيت ٣ مشاكل (بعد gc الملف مش موجود، و [[feature/x]] بيطلع [[feature]]، و detached بيطبع الهاش مكان اسم الـ branch وبعده غلط)، والنسخة بتاعتك [[git rev-parse --abbrev-ref HEAD]] و [[git rev-parse HEAD]] شغّالة في التلات حالات.`, sol: R`## المشاكل

السكربت القديم:

~~~bash old.sh
b=$(cat .git/HEAD | cut -d/ -f3)
echo "$b $(cat .git/refs/heads/$b)"
~~~

| الحالة | اللي بيطبعه | السبب |
|---|---|---|
| بعد [[git gc]] | [[cat: .git/refs/heads/main: No such file or directory]] | الـ ref اتنقل لـ [[packed-refs]] |
| على [[feature/x]] | [[cat: .git/refs/heads/feature: Is a directory]] والاسم [[feature]] | [[cut -f3]] بياخد لحد أول [[/]] بعد [[heads]] |
| detached HEAD | الهاش مكان **اسم الـ branch**، وبعده [[No such file or directory]] | [[HEAD]] فيه هاش على طول ومفيهوش [[/]]، فـ [[cut]] رجّع السطر كله |
| من جوه [[src/]] | [[cat: .git/HEAD: No such file or directory]] | المسار نسبي لأول الريبو |

## النسخة بالـ plumbing

~~~bash where.sh
#!/bin/sh
hash=$(git rev-parse -q --verify HEAD) || { echo "$(git symbolic-ref --short HEAD) (no commits yet)"; exit 0; }
branch=$(git symbolic-ref -q --short HEAD) || branch="(detached)"
echo "$branch $hash"
~~~

~~~text الناتج في نفس الحالات
main b7673e599b38ca3cbcadbdd5a76cab6dc097d558            بعد gc
feature/x b7673e599b38ca3cbcadbdd5a76cab6dc097d558
(detached) 7b4a021b26c76d9f5fe4a8960cb954cf470dd689      detached، ومن جوه src كمان
main (no commits yet)                                    ريبو جديد
~~~

## ليه [[symbolic-ref]] مش [[rev-parse --abbrev-ref]]

[[git rev-parse --abbrev-ref HEAD]] صح في التلات حالات، وكفاية في أغلب السكربتات. بس:

- في detached بيطبع كلمة [[HEAD]] وبيرجّع ٠، فلازم تقارن بالكلمة. و [[symbolic-ref -q]] بيرجّع ١، فـ [[||]] بتشتغل.
- في ريبو من غير ولا commit بيقع بـ [[fatal: ambiguous argument 'HEAD']]، و [[symbolic-ref]] بيقول [[main]].

والقاعدة: متقراش ملفات [[.git/]] في سكربت. شكلها ممكن يتغيّر (زي [[reftable]])، وأوامر git بتفضل زي ما هي.` },
            { lvl: 'تحدي', t: R`ابني commit فيه ملفين من غير [[git add]] ولا [[git commit]]: [[git hash-object -w]] لكل ملف، و [[git mktree]] (بياخد سطور زي ناتج [[ls-tree]])، و [[commit-tree]]، و [[update-ref]]. وبعدين [[git checkout]] الـ branch واتأكد إن الملفين ظاهرين.`, done: R`[[git log --stat -1]] على الـ branch الجديد فيه الملفين، و [[git fsck]] مبيطبعش errors، و [[git cat-file -p HEAD^{tree}]] فيه سطرين بالهاشات اللي [[hash-object]] طبعها.`, sol: R`## الخطوات

~~~bash
A=$(printf 'hello\n'     | git hash-object -w --stdin)     # ١) blob لكل ملف
B=$(printf 'port=3000\n' | git hash-object -w --stdin)
T=$(printf '100644 blob %s\tREADME.md\n100644 blob %s\tapp.conf\n' "$A" "$B" | git mktree)   # ٢) tree
C=$(echo 'feat: built by hand' | git commit-tree "$T")     # ٣) commit من غير parent
git update-ref refs/heads/by-hand "$C"                     # ٤) branch
git checkout by-hand
~~~

## الشرح

- **[[-w]]:** اكتبه في [[.git/objects]]. من غيرها بيطبع الهاش بس، و [[mktree]] هيقع بعدها.
- **[[mktree]]:** كل سطر [[mode نوع هاش<TAB>اسم]]. قبل الاسم **tab** مش مسافة، عشان كده [[printf]] بـ [[\t]].
- **[[commit-tree]] من غير [[-p]]:** commit من غير أصل، فالـ branch تاريخه منفصل عن main. لو عايزه فوق main: [[-p main]].
- **[[update-ref]]:** أحسن من [[echo > .git/refs/heads/by-hand]]: بيتأكد إن الهاش موجود، وبيكتب في الـ reflog، وشغّال مع أي شكل تخزين.

لاحظ إن مفيش ولا أمر لمس الفولدر ولا الـ index لحد [[checkout]].

## التأكيد

~~~text git log --stat -1 --format='%h %s' by-hand
89003e2 feat: built by hand

 README.md | 1 +
 app.conf  | 1 +
 2 files changed, 2 insertions(+)
~~~

~~~text git cat-file -p 'HEAD^{tree}'
100644 blob ce013625030ba8dba906f756967f9e9ca394464a	README.md
100644 blob 8555dab80c5869d5431ea36cb44ab1892baaf0b4	app.conf
~~~

نفس الهاشات اللي [[hash-object]] طبعها (و [[ce01362]] هو [[hello]] بتاع الدرس). و [[git fsck]] خرج بـ ٠ من غير كلام، و [[git status --short]] فاضي، والملفين في الفولدر.

## لو الهاش غلط

~~~text printf '100644 blob 1111111111111111111111111111111111111111\tx\n' | git mktree
fatal: entry 'x' object 1111111111111111111111111111111111111111 is unavailable
~~~

[[mktree]] بيتأكد إن كل object موجود، فمش هتعمل بالغلط tree بيشاور على حاجة ناقصة (إلا لو طلبت ده صريح بـ [[--missing]]).` },
            { lvl: 'تحدي', t: R`اشرحها لزميل في ٥ سطور: عمل [[git reset --hard HEAD~3]] بالغلط. ليه الـ commits مااتمسحتش فعلًا؟ وفين git فاكر هاشاتها؟ وإمتى هتتمسح بجد؟`, done: R`الشرح فيه: [[reset]] حرّك ref بس، والـ objects لسه في [[.git/objects]]، والهاشات في [[.git/logs/HEAD]] و [[logs/refs/heads/main]] (الـ reflog)، وبتتمسح بعد ما الـ reflog يخلص (٩٠ يوم للموصول و ٣٠ لغيره افتراضيًا) و [[gc]] يشتغل، والحل [[git reset --hard HEAD@{1}]].`, sol: R`## الشرح في ٥ سطور

> الـ branch ملف فيه هاش واحد. [[git reset --hard HEAD~3]] كتب فيه هاش أقدم ورجّع الملفات لشكله، وبس. الـ ٣ commits لسه في [[.git/objects]] زي ما كانوا.
> اللي ضاع هو **الطريق** ليهم: [[git log]] بيبدأ من الـ branch وبيمشي لورا، فمش هيعدّي عليهم.
> git كاتب كل حركة في الـ reflog: [[.git/logs/HEAD]] و [[.git/logs/refs/heads/main]]، وكل سطر فيه «من هاش لهاش وليه».
> فالرجوع: [[git reflog]]، وبعدين [[git reset --hard HEAD@{1}]] (مكان HEAD قبل آخر حركة).
> هيتمسحوا بجد لما سطر الـ reflog يخلص (٣٠ يوم لـ commit محدش واصله من الـ branch، و ٩٠ للباقي) **وبعدها** [[git gc]] يشتغل. وقبل ده كله متشغّلش [[git gc --prune=now]].

## الدليل

~~~text git reflog (بعد الـ reset)
b7673e5 HEAD@{0}: reset: moving to HEAD~3
f3aac61 HEAD@{1}: commit: c5
50eae4e HEAD@{2}: commit: c4
~~~

~~~text git cat-file -t HEAD@{1}
commit
~~~

~~~text git reset --hard HEAD@{1} ثم git log --oneline -1
f3aac61 c5
~~~

رجعوا التلاتة، بنفس هاشاتهم وملفاتهم.

## اللي مش هيرجع

التعديلات اللي **مكانتش commit**. [[--hard]] داس على الملفات، والـ reflog بيسجّل commits بس. لو كنت عملت [[git add]] على ملف، الـ blob بتاعه لسه موجود و [[git fsck --lost-found]] بيلاقيه؛ ولو لأ، خلاص.

والـ reflog **على جهازك بس**: مش بيتنسخ مع clone ومش بيترفع مع push. (المدد من وثائق [[git gc]]: [[gc.reflogExpire]] و [[gc.reflogExpireUnreachable]].)` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
export GIT_AUTHOR_DATE="2026-11-01T10:00:00+02:00" GIT_COMMITTER_DATE="2026-11-01T10:00:00+02:00"
export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.autocrlf GIT_CONFIG_VALUE_0=false
git init -q -b main shop-api && cd shop-api
cat .git/HEAD
printf 'hello\n' > README.md && git add README.md
git hash-object README.md
mkdir src && printf 'console.log(1)\n' > src/app.js && git add . && git commit -qm "first"
git rev-parse HEAD
git cat-file -t HEAD
git cat-file -p HEAD | head -1
echo "objects: $(git count-objects -v | sed -n 's/^count: //p')"
export GIT_AUTHOR_DATE="2026-11-01T10:05:00+02:00" GIT_COMMITTER_DATE="2026-11-01T10:05:00+02:00"
cp README.md docs.md && git add docs.md && git commit -qm "docs copy"
echo "objects: $(git count-objects -v | sed -n 's/^count: //p')"
printf 'v2\n' > README.md && git add README.md
C=$(echo "chore: by hand" | git commit-tree "$(git write-tree)" -p HEAD)
git update-ref refs/heads/main "$C" && git log --format=%s -1`, expect: [R`ref: refs/heads/main`, R`ce013625030ba8dba906f756967f9e9ca394464a`, R`7b4a021b26c76d9f5fe4a8960cb954cf470dd689`, R`commit`, R`tree 4ddcf3071007618fa00203f516646c84d059d2f2`, R`objects: 5`, R`objects: 7`, R`chore: by hand`] },
          ],
        },
        {
          cmd: "git و GitHub Actions",
          title: "GitHub Actions من ناحية git: أنهي commit بيشتغل، وليه fetch-depth بيكسر describe والـ diff",
          learn: R`تعرف الـ push والـ PR والـ tag بيشغّلوا الـ workflow إزاي، والـ runner بيشوف الريبو بأنهي عمق وعلى أنهي commit، وتصلّح الأخطاء اللي جاية من ده، وتعرف تكمّل فين في تاب GitHub Actions.`,
          out: R`[[actionlint]] على workflow فيه [[pull_requests]] بيطبع [[unknown Webhook event "pull_requests"]]، وبعد التصليح بيخرج بـ ٠.`,
          desc: R`GitHub Actions بيشغّل أوامر على ماكينة (runner) لما حاجة تحصل في الريبو: [[push]] على branch، أو PR اتفتح أو اتحدّث، أو tag اترفع، أو مواعيد. والـ workflow ملف YAML في [[.github/workflows/]] **جوه الريبو نفسه**، فهو بيتعمله commit ومراجعة زي الكود، والنسخة اللي بتشتغل هي اللي في الـ commit اللي عمل الحدث.

والدرس ده مش بيعيد تاب GitHub Actions (فيه [[ci.yml]] و matrix و secrets و deploy بالتفصيل). ده الجزء اللي بيخص git: [[actions/checkout]] بيعمل clone **سطحي** ([[fetch-depth: 1]]) افتراضي، فأي خطوة محتاجة تاريخ أو tags ([[git describe]]، و changelog، و «الملفات اللي اتغيّرت في الـ PR») هتقع بنفس الأخطاء اللي شفناها في درس «shallow clone و sparse-checkout». وفي الـ PR الـ commit اللي بيتختبر مش آخر commit في الـ branch، ده merge commit تجريبي بين الـ branch و main. ورسالة commit فيها [[[skip ci]]] بتمنع الـ workflow خالص.`,
          example: R`mkdir -p .github/workflows
cat .github/workflows/ci.yml
docker run --rm -v "$PWD:/repo" -w /repo rhysd/actionlint:latest -no-color -oneline
git add .github && git commit -m "ci: run tests on push and PR"
git push origin HEAD:feature/ci
git commit --allow-empty -m "docs: typo [skip ci]"
git tag v1.2.0 && git push origin v1.2.0`,
          lines: [
            R`المكان الوحيد اللي GitHub بيدوّر فيه على الـ workflows. أي ملف [[.yml]] أو [[.yaml]] هنا = workflow.`,
            R`بيعرض الـ workflow اللي في الشرح: إمتى يشتغل ([[on]])، وعلى أنهي ماكينة، والخطوات، ومنها [[actions/checkout]] بـ [[fetch-depth: 0]].`,
            R`بيفحص الـ YAML بـ actionlint في Docker قبل الـ push: أحداث غلط، ومفاتيح غلط، ومتغيّرات مش موجودة. لازم يتشغّل جوه ريبو git.`,
            R`الـ workflow كود: بيتعمله commit برسالة زي أي تغيير (هنا Conventional Commits بنوع [[ci]]).`,
            R`push لـ branch: لو الـ workflow فيه [[pull_request]] هيشتغل لما تفتح PR منه، ولو فيه [[push]] على [[main]] بس مش هيشتغل هنا.`,
            R`commit رسالته فيها [[[skip ci]]] (أو [[[ci skip]]] أو [[[no ci]]]): الـ workflows اللي بتشتغل على push و pull_request متتشغّلش للـ commit ده (من وثائق GitHub).`,
            R`push لـ tag: بيشغّل الـ workflow اللي فيه [[tags: ['v*']]]. ده الشكل المعتاد لـ release أو deploy (درس «deploy على tag» في تاب GitHub Actions).`,
          ],
          try: R`في ريبو تجربة اعمل [[.github/workflows/ci.yml]] اللي في الشرح، وبوّظه عمدًا (اكتب [[pull_requests]] و [[step]] بدل [[steps]])، وشغّل actionlint واقرا الأخطاء، وصلّحه لحد ما يخرج بـ ٠. ولو عندك ريبو على GitHub: ارفعه وشوف خطوة [[git describe --tags]] بتعدّي، وبعدين شيل [[fetch-depth: 0]] وشوفها بتقع.`,
          teach: R`## ١. الحدث بييجي منين

| انت عملت | الحدث | الـ workflow يشتغل لو فيه | الـ commit اللي بيتختبر |
|---|---|---|---|
| [[git push origin main]] | [[push]] | [[on: push: branches: [main]]] | آخر commit في الـ push |
| فتحت أو حدّثت PR | [[pull_request]] | [[on: pull_request]] | merge commit تجريبي: الـ branch مدموج في main ([[refs/pull/N/merge]]) |
| [[git push origin v1.2.0]] | [[push]] على tag | [[on: push: tags: ['v*']]] | الـ commit اللي عليه الـ tag |
| مواعيد أو زرار | [[schedule]] و [[workflow_dispatch]] | [[on: schedule]] | آخر commit في الـ branch الافتراضي |

(الجدول من وثائق GitHub، «Events that trigger workflows».)

النقطة اللي بتفاجئ الناس: في الـ PR، الاختبارات بتشتغل على **نتيجة الدمج**، مش على الـ branch لوحده. فلو main اتغيّر وفيه conflict، الـ workflow مش هيشتغل أصلًا لحد ما يتحل. ولو التست وقع في CI ومش واقع عندك: جرّب على [[git merge origin/main]] محلي.

---

## ٢. الـ workflow ده كود

~~~yaml .github/workflows/ci.yml
name: CI
on:
  push:
    branches: [main]
    tags: ['v*']
  pull_request:
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      - run: git log --oneline -3
      - run: git describe --tags
~~~

- [[actions/checkout@v7]]: بيعمل clone للريبو على الـ runner. من غيره الفولدر فاضي.
- [[fetch-depth: 0]]: كل التاريخ والـ tags. **الافتراضي ١** (shallow).
- [[git describe --tags]]: محتاج tag في التاريخ. مع العمق الافتراضي بيقع.

### افحصه قبل الـ push

~~~bash
cp ci.yml bad.yml        # وغيّرنا pull_request لـ pull_requests وزودنا step: تحت runs-on
docker run --rm -v "$PWD:/repo" -w /repo rhysd/actionlint:latest -no-color -oneline
~~~

~~~text الناتج (actionlint 1.7.12)
.github/workflows/bad.yml:6:3: unknown Webhook event "pull_requests". see https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#webhook-events for list of all Webhook event names [events]
.github/workflows/bad.yml:10:5: unexpected key "step" for "job" section. expected one of "concurrency", "container", "continue-on-error", "defaults", "env", "environment", "if", "name", "needs", "outputs", "permissions", "runs-on", "secrets", "services", "snapshot", "steps", "strategy", "timeout-minutes", "uses", "with" [syntax-check]
~~~

ورقم الخروج ١، وبعد ما مسحنا [[bad.yml]] رقم الخروج ٠ ومفيش ناتج. وأول مرة شغّلناه في فولدر مش ريبو:

~~~text الناتج
no project was found in any parent directories of "/repo". check workflows directory is put correctly in your Git repository
~~~

actionlint بيدوّر على أول الريبو عشان يلاقي [[.github/workflows]]، فلازم [[git init]] أو تشغّله جوه ريبو حقيقي. (على Git Bash في ويندوز حط [[MSYS_NO_PATHCONV=1]] قبل [[docker run]] عشان [[/repo]] ميتحوّلش لمسار ويندوز.) وتفاصيل actionlint في درس «actionlint» في تاب GitHub Actions.

---

## ٣. أخطاء git اللي بتظهر في Actions، وأصلها

كلها اتجرّبت محلي على clone بعمق ١ (درس «shallow clone و sparse-checkout»):

| الخطوة في CI | الغلط | السبب | التصليح |
|---|---|---|---|
| [[git describe --tags]] | [[fatal: No names found, cannot describe anything.]] | مفيش tags في التاريخ اللي نزل | [[fetch-depth: 0]]، أو [[fetch-tags: true]] مع عمق كفاية |
| [[git diff --name-only origin/main...HEAD]] | [[fatal: origin/main...HEAD: no merge base]] | نقطة التفرّع مش عندك | [[fetch-depth: 0]]، أو [[git fetch --deepen 50]] لحد ما [[merge-base]] ينجح |
| changelog من [[git log v1.1.0..HEAD]] | [[unknown revision or path not in the working tree]] | الـ tag مش نازل | زي الأول |
| [[git log -1 --format=%s]] في PR | رسالة [[Merge ... into ...]] مش رسالة الـ commit | الـ commit المختبر هو الـ merge التجريبي | [[github.event.pull_request.head.sha]] |
| [[git push]] من الـ workflow | [[Permission denied]] أو 403 | الـ token صلاحيته read | [[permissions: contents: write]] (تاب GitHub Actions، درس «الأمان») |
| [[git commit]] من الـ workflow | [[Author identity unknown]] | مفيش [[user.name]] على الـ runner | [[git config user.name]] و [[user.email]] في خطوة قبلها |

---

## ٤. [[[skip ci]]] والـ paths

- رسالة الـ commit في الـ push (وفي الـ PR رسالة آخر commit في الـ branch) فيها [[[skip ci]]] أو [[[ci skip]]] أو [[[no ci]]] أو [[[skip actions]]] أو [[[actions skip]]]: الـ workflows على [[push]] و [[pull_request]] متتشغّلش. (من وثائق GitHub. وخد بالك: لو check مطلوب في الحماية، الـ PR هيفضل مستنيه على [[Pending]]. ومبيأثرش على [[pull_request_target]] ولا [[schedule]].)
- [[on: push: paths: ['src/**']]]: اشتغل بس لو ملف تحت [[src/]] اتغيّر. GitHub بيقارن ملفات الـ push، مش محتاج تاريخ عندك.

---

## ٥. الريبو على الـ runner: حاجات بتفرق

- الـ runner بيبدأ **فاضي** كل مرة: مفيش hooks بتاعتك، ومفيش [[includeIf]]، ومفيش هوية git. فأي فحص لازم يحصل هناك يتكتب في الـ workflow نفسه (ده الضمان اللي الـ hooks مبتديهوش، درس «git hooks»).
- [[actions/checkout]] بيسيب الريبو على **detached HEAD** في الـ PRs (الـ merge commit مالوش branch)، فـ [[git rev-parse --abbrev-ref HEAD]] بيطبع [[HEAD]]. استخدم [[GITHUB_HEAD_REF]] أو [[GITHUB_REF_NAME]].
- [[safe.directory]]: لو الـ job شغّال في container بيوزر غير صاحب الفولدر، git بيرفض بـ [[detected dubious ownership]] (درس «safe.directory»).
- ويندوز runner عليه [[core.autocrlf=true]] افتراضي، فلو فيه تست بيقارن ملفات، حط [[.gitattributes]] (درس «.gitattributes»).

---

## ٦. كمّل فين

| عايز | الدرس في تاب GitHub Actions |
|---|---|
| أول workflow خطوة خطوة | «ci.yml» و «المفاهيم» |
| تقرا ليه الـ job وقع | «قراية الفشل» |
| أسرار ومتغيّرات | «secrets و env» |
| أكتر من نسخة Node أو نظام | «matrix» |
| نشر لما tag يترفع | «deploy على tag» |
| تجرّب الـ workflow على جهازك | «act» |
| تفحص الـ YAML | «actionlint» |`,
          ref: [
            { t: R`GitHub Docs: Events that trigger workflows`, url: "https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows" },
            { t: R`GitHub Docs: Skipping workflow runs`, url: "https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs" },
            { t: R`actions/checkout`, url: "https://github.com/actions/checkout" },
            { t: R`actionlint`, url: "https://github.com/rhysd/actionlint" },
          ],
          pre: [{ to: "git/shallow clone و sparse-checkout", why: R`كل أعطال الدرس ده سببها clone بعمق ١` }, "git/gh pr", { to: "gha/المفاهيم", why: R`يعني إيه workflow و job و step و runner` }],
          deep: {
            why: R`أغلب مشاكل CI اللي «بتشتغل عندي ومش بتشتغل هناك» مش في الـ YAML، في إن الـ runner شايف ريبو مختلف: تاريخ ناقص، أو commit تاني (الـ merge التجريبي)، أو من غير إعدادات. لما تعرف ده، بتصلّح في دقيقة بدل ما تجرّب ١٠ commits [[fix ci]].`,
            how: R`لما حدث يحصل، GitHub بيقرا الـ workflows من الـ commit بتاع الحدث (في [[pull_request]] من الـ merge commit التجريبي، فتعديل الـ workflow في الـ PR بيتجرّب في نفس الـ PR)، ويقيّم [[on]] والفلاتر ([[branches]] و [[tags]] و [[paths]])، ويشغّل الـ jobs على runners جديدة. و [[actions/checkout]] بيعمل [[git init]] و [[git fetch --depth=1 origin <sha>]] (أو العمق اللي انت قايله) و [[git checkout]] للهاش ده، ومعاه token في الإعدادات للـ fetch والـ push. ومتغيّرات زي [[GITHUB_SHA]] و [[GITHUB_REF]] و [[GITHUB_HEAD_REF]] بتقولك انت فين.`,
            when: R`أول ما مشروعك يبقى عليه حد غيرك أو بيتنشر: workflow بيشغّل الاختبارات على كل PR. وكل ما خطوة فيها [[git]] بتتضاف للـ workflow، اسأل نفسك: محتاجة تاريخ؟ tags؟ اسم branch؟ هوية؟`,
            mistakes: R`[[git describe]] أو changelog مع العمق الافتراضي. وتختبر [[git log -1]] في PR فتلاقي رسالة merge. وتعدّل الـ workflow وتعمل push على branch مستني [[push: branches: [main]]] فمش بيشتغل وتفتكره بايظ. و [[[skip ci]]] على commit والـ check مطلوب فالـ PR يقف. و workflow بيعمل [[git push]] لنفس الـ branch فيشغّل نفسه تاني (loop)؛ GitHub بيمنع ده مع [[GITHUB_TOKEN]] بس مش مع PAT. والـ YAML بمسافات غلط ومحدش شغّل actionlint.`
          },
          sol: R`actionlint على [[bad.yml]]: سطرين، [[unknown Webhook event "pull_requests"]] و [[unexpected key "step" for "job" section]]، ورقم الخروج ١. بعد التصليح: مفيش ناتج ورقم الخروج ٠. ومن غير [[fetch-depth: 0]] خطوة [[git describe --tags]] بتقع بـ [[fatal: No names found, cannot describe anything.]] (نفس اللي اتجرّب محلي على clone بعمق ١)، ومعاه بتطبع زي [[v1.1.0-3-gabc1234]].

actionlint 1.7.12 في Docker على ويندوز، و git 2.56. جدول الأحداث و [[[skip ci]]] و [[refs/pull/N/merge]] من وثائق GitHub Actions الرسمية (مش متجرّبين على حساب).`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: في PR، الـ commit اللي بيتختبر هو أنهي واحد؟ و [[fetch-depth]] الافتراضي كام؟ وإزاي commit يمنع الـ workflow؟`, done: R`كتبت: merge commit تجريبي بين الـ branch والـ base ([[refs/pull/N/merge]])، والعمق ١، و [[[skip ci]]] (أو [[[ci skip]]] و [[[no ci]]]) في الرسالة.`, sol: R`## الإجابة

- **الـ commit في الـ PR:** merge commit تجريبي بيعمله GitHub بين الـ branch والـ base، اسمه [[refs/pull/N/merge]]. يعني بتختبر «لو دمجنا دلوقتي هيحصل إيه»، مش الـ branch لوحده. ولو فيه conflict مفيش merge commit، فالـ workflow **مبيشتغلش أصلًا**.
- **[[fetch-depth]] الافتراضي:** ١. commit واحد ومن غير tags.
- **commit يمنع الـ workflow:** [[[skip ci]]] أو [[[ci skip]]] أو [[[no ci]]] أو [[[skip actions]]] أو [[[actions skip]]] في الرسالة. في الـ PR اللي بيتبص عليه رسالة **آخر** commit في الـ branch.

## اللي بيلخبط في التالتة

الـ check اللي اتمنع بيفضل [[Pending]]، مش أخضر. فلو الـ check ده مطلوب للدمج، الـ PR هيقف لحد ما ترفع commit تاني من غير الكلمة دي. وده بيشتغل على [[push]] و [[pull_request]] بس: [[pull_request_target]] و [[schedule]] مبيتأثروش.

(من وثائق GitHub: «Events that trigger workflows» و «Skipping workflow runs».)` },
            { lvl: 'تطبيق', t: R`صلّح الـ workflow ده بـ actionlint لحد ما يعدّي من غير ما تغيّر غرضه: [[on: [push, pull_requests]]]، و job فيه [[runs_on: ubuntu-latest]]، و [[steps:]] فيها [[- uses: actions/checkout@v7]] و [[- run: git describe --tags]].`, done: R`actionlint طبع الأخطاء (الحدث و [[runs_on]])، والنسخة بتاعتك فيها [[pull_request]] و [[runs-on]] و [[fetch-depth: 0]]، و actionlint بيخرج بـ ٠.`, sol: R`## الأخطاء

~~~text actionlint -no-color -oneline (رقم الخروج 1)
.github/workflows/ci.yml:2:12: unknown Webhook event "pull_requests". see https://docs.github.com/… [events]
.github/workflows/ci.yml:4:3: "runs-on" section is missing in job "test" [syntax-check]
.github/workflows/ci.yml:5:5: unexpected key "runs_on" for "job" section. expected one of "concurrency", "container", … [syntax-check]
~~~

٣ سطور لغلطتين: [[runs_on]] بالـ underscore طلّعت اتنين، «المفتاح ده مش معروف» و «[[runs-on]] ناقص». لما تلاقي غلطتين في نفس الـ job بص عليهم مع بعض الأول.

اقراها كده: [[الملف:السطر:العمود: المشكلة [اسم الفحص]]].

## النسخة الصح

~~~yaml .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      - run: git describe --tags
~~~

actionlint خرج بـ ٠ ومن غير ناتج.

## الغلطة اللي actionlint مش هيقولها

[[fetch-depth: 0]]. الملف من غيرها **سليم تمامًا** كـ YAML و actionlint بيعدّيه، بس على الـ runner خطوة [[git describe --tags]] هتقع بـ [[fatal: No names found, cannot describe anything.]] لأن الـ checkout بعمق ١. ده الفرق بين «الملف مكتوب صح» و «الملف بيعمل اللي أنا عايزه».

ولو الريبو مفيهوش ولا tag لسه، هيقع حتى مع [[fetch-depth: 0]]: [[git describe --tags --always]] بيطبع الهاش بدل ما يقع.` },
            { lvl: 'تطبيق', t: R`محاكاة محلي: اعمل اللي [[actions/checkout]] بيعمله بإيدك على ريبو المعمل: [[git init]] فولدر فاضي، و [[git fetch --depth=1 <url> <sha>]]، و [[git checkout FETCH_HEAD]]. وبعدين شغّل الـ ٣ خطوات اللي في الجدول ([[describe]] و [[diff A...B]] و [[log tag..HEAD]]) واكتب ناتج كل واحدة.`, done: R`التلاتة وقعوا بالرسايل اللي في الجدول بالظبط، وبعد [[git fetch --unshallow --tags]] التلاتة اشتغلوا، و [[git rev-parse --abbrev-ref HEAD]] طبع [[HEAD]] (detached).`, sol: R`## اعمل زي الـ checkout

~~~bash
SHA=$(git -C ../src rev-parse feature/x)
mkdir runner && cd runner && git init -q
git fetch -q --depth=1 "$URL" "$SHA"
git checkout -q FETCH_HEAD
~~~

~~~text git log --oneline ثم git rev-parse --is-shallow-repository --abbrev-ref HEAD
ba8a08c feat: n
true
HEAD
~~~

commit واحد، و shallow، و detached ([[HEAD]] بدل اسم branch).

## التلات خطوات

الـ diff محتاج [[origin/main]]، فجبناه بعمق ١ زي ما بيحصل في CI: [[git fetch --depth=1 --no-tags origin +refs/heads/main:refs/remotes/origin/main]].

~~~text git describe --tags
fatal: No names found, cannot describe anything.
~~~

~~~text git diff --name-only origin/main...HEAD
fatal: origin/main...HEAD: no merge base
~~~

~~~text git log --oneline v1.1.0..HEAD
fatal: ambiguous argument 'v1.1.0..HEAD': unknown revision or path not in the working tree.
~~~

التلاتة رقم خروجهم ١٢٨، والسبب واحد: ناقصهم تاريخ. الأولى محتاجة tags، والتانية نقطة التفرّع، والتالتة الاتنين.

## بعد ما التاريخ يكمل

~~~bash
git fetch -q --unshallow --tags origin '+refs/heads/*:refs/remotes/origin/*'
~~~

~~~text الناتج
v1.1.0-2-gba8a08c          ← describe: بعد v1.1.0 بـ ٢ commits
n                          ← diff: الملف اللي الـ branch زوّده
ba8a08c feat: n            ← log من v1.1.0
74c77ff feat: c3
~~~

و [[git rev-parse --abbrev-ref HEAD]] **لسه** بيطبع [[HEAD]]. العمق ملوش علاقة بالـ detached: ده بسبب إننا عملنا checkout لهاش. اسم الـ branch في CI بييجي من [[GITHUB_HEAD_REF]] مش من git.

[[fetch-depth: 0]] بيعمل الخطوة الأخيرة دي من الأول، فالتلاتة بيشتغلوا.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: workflow فيه [[on: push: branches: [main]]] و [[paths: ['src/**']]]. ٤ حالات: push على main غيّر [[README.md]] بس، و push على main غيّر [[src/app.js]]، و push على [[feature/x]] غيّر [[src/app.js]]، و PR من [[feature/x]]. أنهي واحدة بتشغّله؟`, done: R`كتبت: لأ، أيوه، لأ، لأ (مفيش [[pull_request]] في [[on]])، وشرحت الفلترين، ولو عندك ريبو على GitHub جرّبت حالتين على الأقل وشفت تبويب Actions.`, sol: R`## الإجابة

| الحالة | الفرع [[main]]؟ | ملف تحت [[src/]]؟ | بيشتغل؟ |
|---|---|---|---|
| push على main غيّر [[README.md]] | أيوه | لأ | **لأ** |
| push على main غيّر [[src/app.js]] | أيوه | أيوه | **أيوه** |
| push على [[feature/x]] غيّر [[src/app.js]] | لأ | أيوه | **لأ** |
| PR من [[feature/x]] | مفيش [[pull_request]] في [[on]] | مش مهم | **لأ** |

## القواعد

- [[branches]] و [[paths]] مع بعض = الاتنين **لازم** يتحققوا.
- [[paths]] بيعدّي لو ملف **واحد** على الأقل طابق. push فيه [[README.md]] و [[src/app.js]] بيشغّله.
- حدث مش مكتوب في [[on]] = مش موجود. فلترة [[push]] مالهاش أي تأثير على الـ PRs.

## الفخ

النتيجة هنا إن الاختبارات بتشتغل **بعد** الدمج على main، مش على الـ PR. يعني بتعرف إن الكود بايظ بعد ما دخل. الشكل المعتاد:

~~~yaml
on:
  push:
    branches: [main]
  pull_request:
~~~

ومن غير [[paths]] لو الـ check مطلوب للدمج: workflow اتفلتر بيسيب الـ check على [[Pending]]، و PR غيّر [[README.md]] بس مش هيتدمج أبدًا.

(من وثائق GitHub لصيغة الـ workflow و «Skipping workflow runs». actionlint بيفحص كتابة الفلاتر مش نتيجتها، فالطريقة الوحيدة تتأكد منها عمليًا ريبو تجربة وتبويب Actions.)` },
            { lvl: 'تحدي', t: R`ابني [[ci-git-check.sh]] يتشغّل كأول خطوة في أي workflow: يطبع [[--is-shallow-repository]]، وعدد الـ tags، واسم الـ branch من [[GITHUB_HEAD_REF]] أو [[GITHUB_REF_NAME]] أو [[git rev-parse --abbrev-ref HEAD]]، والهوية لو موجودة، وينبّه بـ [[::warning::]] لو الريبو shallow ومفيش tags. جرّبه محلي على clone عادي و clone بعمق ١.`, done: R`على clone بعمق ١ بيطبع [[shallow=true tags=0]] وسطر [[::warning::]]، وعلى clone كامل [[shallow=false]] وعدد الـ tags الصح، ومبيقعش لو المتغيّرات مش موجودة (محلي).`, sol: R`## الكود

~~~bash ci-git-check.sh
#!/usr/bin/env bash
# ci-git-check.sh: أول خطوة بعد checkout: الـ runner شايف الريبو إزاي؟
set -euo pipefail
shallow=$(git rev-parse --is-shallow-repository)
tags=$(git tag | wc -l | tr -d ' ')
commits=$(git rev-list --count HEAD)

# في الـ PR: GITHUB_HEAD_REF فيه اسم الـ branch. في الـ push بيبقى فاضي و GITHUB_REF_NAME هو اللي فيه الاسم
branch=$__{GITHUB_HEAD_REF:-$__{GITHUB_REF_NAME:-$(git symbolic-ref -q --short HEAD || echo detached)}}

name=$(git config user.name || true)
echo "shallow=$shallow tags=$tags commits=$commits"
echo "branch=$branch head=$(git rev-parse --short HEAD) event=$__{GITHUB_EVENT_NAME:-local}"
echo "identity=$__{name:-none}"

if [ "$shallow" = true ] && [ "$tags" = 0 ]; then
  echo "::warning title=Shallow clone::history is cut and there are no tags: git describe, changelogs and A...B diffs will fail. Set fetch-depth: 0 on actions/checkout"
fi
if [ -z "$name" ]; then
  echo "::notice::no git identity: a git commit in this job needs git config user.name and user.email first"
fi
~~~

## الشرح

- **[[$__{GITHUB_HEAD_REF:-$__{GITHUB_REF_NAME:-…}}]]:** أول قيمة **مش فاضية**. [[:-]] مهمة: في الـ push المتغيّر الأول موجود بس فاضي. وفي الـ PR الـ [[GITHUB_REF_NAME]] بيبقى [[12/merge]]، عشان كده الـ HEAD_REF الأول.
- **[[|| echo detached]] و [[|| true]]:** [[set -e]] كان هيوقّف السكربت لو مفيش branch أو مفيش [[user.name]].
- **[[::warning title=…::نص]]:** سطر عادي على جهازك، وعلى GitHub بيظهر كتنبيه أصفر في صفحة الـ run. و [[::notice::]] أزرق. (من وثائق workflow commands.)
- **بينبّه ومبيوقّعش الـ job:** فيه jobs مش محتاجة تاريخ أصلًا.

## الناتج

~~~text clone بعمق ١، ومتغيّرات PR
shallow=true tags=0 commits=1
branch=feature/x head=ba8a08c event=pull_request
identity=none
::warning title=Shallow clone::history is cut and there are no tags: git describe, changelogs and A...B diffs will fail. Set fetch-depth: 0 on actions/checkout
::notice::no git identity: a git commit in this job needs git config user.name and user.email first
~~~

~~~text clone كامل على جهازك، من غير أي متغيّر
shallow=false tags=1 commits=4
branch=main head=0cb87ee event=local
identity=ali
~~~

وعلى الـ clone السطحي من غير المتغيّرات [[branch=detached]]، ومقعش.

## في الـ workflow

~~~yaml
      - uses: actions/checkout@v7
      - run: bash ci-git-check.sh
~~~

(المتغيّرات اتحطت بإيدنا محلي، وقيمها من وثائق GitHub. السكربت نفسه اتجرّب على Git Bash و Ubuntu.)` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
git init -q -b main src && cd src
for i in 1 2 3 4; do echo "$i" > f; git add f; git commit -qm "c$i"; [ $i = 2 ] && git tag v1.1.0; done
SHA=$(git rev-parse HEAD); cd ..
mkdir runner && cd runner && git init -q
git fetch -q --depth=1 "file://$(cd ../src && pwd)" "$SHA"
git checkout -q FETCH_HEAD
echo "shallow=$(git rev-parse --is-shallow-repository) branch=$(git rev-parse --abbrev-ref HEAD)"
git describe --tags 2>&1 | head -1
git fetch -q --unshallow --tags "file://$(cd ../src && pwd)"
echo "after: $(git describe --tags)"`, expect: [R`shallow=true branch=HEAD`, R`No names found`, R`after: v1.1.0-2-g`] },
          ],
        },
      ],
    }
]);
