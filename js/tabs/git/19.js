// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "gh من الأول للآخر: GitHub كله من الترمنال",
      l: 2,
      time: R`حوالي ٩ ساعات (٩ دروس على ريبو تدريب بتاعك، و ٧ مشاريع بحلولها)`,
      n: R`تدير حسابك والريبوهات والـ issues والـ PRs والـ CI والـ releases من غير ما تفتح المتصفح، وتطلع أي رقم من GitHub بـ jq، وتكتب سكربتات بتعمل ده لوحدها`,
      goal: [
        R`تشتغل بأكتر من حساب GitHub على نفس الجهاز، وتعرف كل أمر ماشي بأنهي حساب.`,
        R`تنشر مشروع من فولدر في أمر واحد، وتتأكد من السيرفر إن مفيش سر اترفع.`,
        R`تدير الـ issues والـ labels في كذا ريبو من ملف.`,
        R`تمشي الـ PR من أول draft لحد الدمج، وتعرف ليه الدمج مرفوض من أول نظرة.`,
        R`تراجع PR زميلك بجد: تشغّله، وتطلب تعديل، وتوافق على النسخة اللي جربتها بالظبط.`,
        R`تعرف ليه الـ CI وقع من سطر واحد، وتتعامل مع job معلّق.`,
        R`تاخد أي بيانات من GitHub بـ [[--json]] و [[--jq]] و [[gh api]]، بكل الصفحات.`,
        R`تنشر release بملفات و checksum، وتعمل أوامر قصيرة خاصة بيك.`,
      ],
      use: {
        work: R`«الـ CI أحمر ليه؟»، و «مين مستني مراجعة؟»، و «اعمل release»، و «ظبّط نفس الـ labels في الـ ١٢ ريبو»: أسئلة كل يوم. كل واحد منهم خمس ضغطات في الموقع، أو أمر واحد بيتحط في سكربت.`,
        cs: R`[[gh]] عميل لـ API: كل أمر فيه بيبعت طلب HTTP ويرتّب الرد. لما تفهم ده، [[gh api]] بيفتحلك كل حاجة GitHub بيعرف يعملها حتى لو مفيش أمر جاهز ليها، ونفس طريقة التفكير بتنفع مع أي API تاني: token، وصفحات، وحد أقصى للطلبات، وأكواد ردود.`,
        prog: R`هتكتب أداة بتستنى الـ CI وتقول أخضر ولا أحمر، وأداة بتوحّد الـ labels، وسكربت release بيتأكد من اللي رفعه، وتقرير أسبوعي بـ Node ومعاه اختبارات.`,
      },
      lab: R`# مرة واحدة: سطّب gh وادخل بحسابك (درس «gh pr» و «gh auth»)
mkdir -p ~/lab/ghcli && cd ~/lab/ghcli
# start.sh: في أول درس تحت. احفظه هنا. بيعمل ريبو private اسمه shop على حسابك انت، فيه كود و CI وتلات issues
bash start.sh && cd shop
# عندك ريبو اسمه shop أصلًا؟ غيّر الاسم في السكربت قبل ما تشغّله`,
      pre: [
        { to: "git/gh pr", why: R`التسطيب وأول PR` },
        { to: "git/Closes #12", why: R`الـ issue وربطه بالـ PR` },
        { to: "git/git و GitHub Actions", why: R`الـ workflow والـ job والـ run` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[pr-wait.sh]]: استنى الـ CI وقولّي أخضر ولا أحمر`, what: R`سكربت بياخد commit (أو HEAD)، ويستنى كل الـ workflows بتاعته، ويرجّع رقم خروج مختلف لكل حالة: أخضر، وأحمر، ومفيش runs أصلًا، ولسه شغالة بعد المهلة. من درس «gh run».`, done: R`بيشتغل بالهاش القصير، ومبيلفّش للأبد لو مفيش runs، ولو أحمر بيطبعلك الأمر اللي هيوريك السبب.`, sol: R`## شكله

~~~text bash pr-wait.sh origin/fix/coupon   (رقم الخروج 1)
[1s] commit 513b90b: 1 runs, 1 still open
[3s] commit 513b90b: 1 runs, 1 still open
[5s] commit 513b90b: 1 runs, 1 still open
[7s] commit 513b90b: 1 runs, 1 still open
[9s] commit 513b90b: 1 runs, 0 still open
RED:
  ci: failure  (gh run view 7002 --log-failed)
~~~

~~~text bash pr-wait.sh HEAD 3   (commit لسه مالوش runs، رقم الخروج 2)
[0s] commit ce4a14e: 0 runs, 0 still open
[1s] commit ce4a14e: 0 runs, 0 still open
[2s] commit ce4a14e: 0 runs, 0 still open
[4s] commit ce4a14e: 0 runs, 0 still open
no runs for ce4a14eed4b21a5ff60c30093903b3ff245730be after 3s: was it pushed? does the workflow run on this branch?
~~~

## الكود

~~~bash pr-wait.sh
#!/usr/bin/env bash
# bash pr-wait.sh [commit] [max-seconds]: wait for every CI run of one commit, then say green or red
# exit: 0 all green, 1 something failed, 2 no runs appeared, 3 still running after the limit
set -euo pipefail
sha=$(git rev-parse --verify --quiet "$__{1:-HEAD}^{commit}") || { echo "no such commit: $1" >&2; exit 2; }
max=$__{2:-900} step=$__{STEP:-10} start=$SECONDS

while :; do
  rows=$(gh run list --commit "$sha" --json status,conclusion,workflowName,databaseId \
    --jq '.[] | [.databaseId, .workflowName, .status, .conclusion] | @tsv')
  total=$(printf '%s' "$rows" | grep -c . || true)
  open=$(printf '%s\n' "$rows" | awk -F'\t' '$1 && $3 != "completed"' | grep -c . || true)
  passed=$((SECONDS - start))
  echo "[$__{passed}s] commit $__{sha:0:7}: $total runs, $open still open"
  if [ "$total" -gt 0 ] && [ "$open" -eq 0 ]; then break; fi
  if [ "$passed" -ge "$max" ]; then
    [ "$total" -gt 0 ] && { echo "still running after $__{max}s" >&2; exit 3; }
    echo "no runs for $sha after $__{max}s: was it pushed? does the workflow run on this branch?" >&2; exit 2
  fi
  sleep "$step"
done

bad=$(printf '%s\n' "$rows" | awk -F'\t' '$4 != "success" && $4 != "skipped" && $4 != "neutral"')
if [ -n "$bad" ]; then
  echo "RED:"; printf '%s\n' "$bad" | while IFS=$'\t' read -r id name _ conclusion; do echo "  $name: $conclusion  (gh run view $id --log-failed)"; done
  exit 1
fi
echo "GREEN"
~~~

## الشرح

- **أول سطر شغل بيحوّل أي اسم لهاش كامل.** [[gh run list --commit]] بيقارن الـ ٤٠ حرف. لو اديته هاش قصير بيرجّع قايمة فاضية من غير خطأ، والحلقة تفضل تلف على الفاضي.
- **«فاضي» غير «خلص».** عشان كده بيعدّ [[total]] و [[open]] لوحدهم، ومبيقولش خلصت غير لو فيه runs فعلًا وكلها [[completed]].
- **فيه مهلة، وليها سبب مكتوب.** حلقة انتظار من غير حد أقصى هي سكربت هيعلّق في يوم.
- **[[skipped]] و [[neutral]] مش فشل.** الـ job اللي [[if:]] بتاعها false بترجع skipped.
- **أرقام الخروج** بتخليك تكتب [[bash pr-wait.sh && bash deploy.sh]]: النشر ميحصلش غير مع الأخضر.

ليه مش [[gh run watch]]؟ ده بيستنى run **واحد** برقمه. والـ commit الواحد ممكن يشغّل ٣ workflows.

**الغلط الشائع:** [[sleep 300]] وبعدين نشر. ده بيفترض إن الـ CI بياخد ٥ دقايق دايمًا وإنه دايمًا أخضر.` },
        { lvl: 'صغير', t: R`[[gh-aliases.yml]]: أوامرك القصيرة في ملف بينتقل معاك`, what: R`ملف فيه ٧ أوامر مختصرة لشغلك اليومي، وتركّبه على أي جهاز بأمر واحد. من درس «gh search و alias و ruleset».`, done: R`[[gh alias import]] بيضيفهم كلهم، و [[gh fail]] بيطبع سبب آخر run أحمر من غير ما تكتب رقمه، و [[gh who sara]] بيشتغل باسم أو من غيره.`, sol: R`## شكله

~~~text gh alias import gh-aliases.yml
- Importing aliases from file "/w/sol/gh-aliases.yml"
✓ Added alias fail
✓ Added alias last
✓ Added alias mine
✓ Added alias sq
✓ Added alias todo
✓ Added alias who
✓ Added alias wip
~~~

~~~text gh fail | tail -3
test	Run node --test	2026-12-20T02:21:49.0000000Z # pass 1
test	Run node --test	2026-12-20T02:21:49.0000000Z # fail 1
test	Run node --test	2026-12-20T02:21:49.0000000Z ##[error]Process completed with exit code 1.
~~~

~~~text gh who
#3 README: how to run the shop
~~~

## الكود

~~~yaml gh-aliases.yml
mine: pr list --author @me
todo: search prs --review-requested=@me --state=open
wip: pr create --draft --fill
sq: pr merge --squash --delete-branch
last: run list --limit 1
fail: '!gh run view --log-failed "$(gh run list --status failure --limit 1 --json databaseId --jq ".[0].databaseId")"'
who: '!gh issue list --assignee "$__{1:-@me}" --json number,title --jq ".[] | \"#\(.number) \(.title)\""'
~~~

## الشرح

| الاسم | بيوفّر إيه |
|---|---|
| [[gh mine]] | الـ PRs اللي انت فاتحها في الريبو ده |
| [[gh todo]] | كل PR في أي ريبو مستني مراجعتك |
| [[gh wip]] | افتح draft من الـ commits |
| [[gh sq]] | ادمج squash وامسح الفرع |
| [[gh last]] | آخر run |
| [[gh fail]] | لوج آخر run وقع، من غير ما تدوّر على رقمه |
| [[gh who NAME]] | الـ issues اللي على حد. من غير اسم: عليك انت |

- **اللي أوله [[!]] بيتشغّل في shell،** فينفع فيه [[$(...)]] و [[|]]. واللي من غيرها مجرد كلمات بتتحط مكان الاسم.
- **[[$__{1:-@me}]]:** لو مفيش كلمة بعد الاسم، استخدم [[@me]].
- **علامات التنصيص في YAML:** القيمة كلها بين [[']] عشان [[!]] و [[:]] ليهم معنى في YAML.

**على ويندوز:** الأوامر اللي أولها [[!]] محتاجة [[sh]]، وده بييجي مع Git for Windows.

**حدوده:** [[gh alias import]] بيسيب أي اسم موجود عندك قبل كده. عايز تبدّله؟ زوّد [[--clobber]].` },
        { lvl: 'متوسط', t: R`[[labels-sync.sh]]: نفس الـ labels في كل الريبوهات`, what: R`ملف واحد فيه الـ labels بتاعة الفريق، وسكربت بيمشي على قايمة ريبوهات: يزوّد الناقص، ويصلّح اللون والوصف، ويعرض الزيادة. من غير [[--apply]] بيطبع الخطة بس. من درس «gh issue و gh label».`, done: R`التشغيلة التانية بتقول صفر تغييرات، وعمره ما بيمسح label مستخدم في issue أو PR، وبيرفض ملف فيه لون غلط قبل ما يلمس أي ريبو.`, sol: R`## شكله

~~~text bash labels-sync.sh labels.tsv ahmed/shop ahmed/cafe
== ahmed/shop
  ~ bug
  + feature
  + docs
  + priority: high
  ! documentation: not in the file, but still in use (kept)
  - duplicate
  ! enhancement: not in the file, but still in use (kept)
  ! good first issue: not in the file, but still in use (kept)
  - help wanted
  - invalid
  - question
  - wontfix
  add 3, change 1, extra 5
== ahmed/cafe
  ~ bug
  + feature
  + docs
  + priority: high
  - documentation
  - duplicate
  - enhancement
  - good first issue
  - help wanted
  - invalid
  - question
  - wontfix
  add 3, change 1, extra 8
plan only: add --apply to do it (and --prune to delete the extra ones)
~~~

~~~text وبعد --apply --prune، تشغيلة تانية
== ahmed/shop
  ! documentation: not in the file, but still in use (kept)
  ! enhancement: not in the file, but still in use (kept)
  ! good first issue: not in the file, but still in use (kept)
  add 0, change 0, extra 0
== ahmed/cafe
  add 0, change 0, extra 0
plan only: add --apply to do it (and --prune to delete the extra ones)
~~~

## الملفات

~~~text labels.tsv   (بين الخانات Tab)
bug	d73a4a	Something is broken
feature	0e8a16	New behaviour
docs	0075ca	Text only
priority: high	b60205	This week
~~~

~~~bash labels-sync.sh
#!/usr/bin/env bash
# bash labels-sync.sh labels.tsv OWNER/REPO... [--apply] [--prune]
# labels.tsv: name <TAB> color <TAB> description. Without --apply it only prints the plan.
set -euo pipefail
file=$__{1:?labels file}; shift
apply=0 prune=0 repos=()
for a in "$@"; do case $a in --apply) apply=1 ;; --prune) prune=1 ;; *) repos+=("$a") ;; esac; done
[ $__{#repos[@]} -gt 0 ] || { echo "give at least one OWNER/REPO" >&2; exit 2; }

tab=$'\t' wrong=$(awk -F'\t' 'NF && ($1 == "" || $2 !~ /^[0-9A-Fa-f]{6}$/) {print NR": "$0}' "$file")
[ -z "$wrong" ] || { echo "bad lines in $file (name, 6-digit color):" >&2; echo "$wrong" >&2; exit 2; }

do_it() { if [ "$apply" = 1 ]; then "$@" > /dev/null; fi; }
for repo in "$__{repos[@]}"; do
  echo "== $repo"
  have=$(gh label list -R "$repo" --limit 500 --json name,color,description --jq '.[] | [.name, .color, .description] | @tsv')
  add=0 fix=0 extra=0
  while IFS=$'\t' read -r name color desc || [ -n "$name" ]; do
    [ -n "$name" ] || continue
    line=$(printf '%s\n' "$have" | awk -F'\t' -v n="$name" 'tolower($1) == tolower(n)')
    if [ -z "$line" ]; then echo "  + $name"; add=$((add + 1)); do_it gh label create "$name" -R "$repo" --color "$color" --description "$desc"
    elif [ "$(printf '%s' "$line" | tr 'A-F' 'a-f')" != "$(printf '%s' "$name$tab$color$tab$desc" | tr 'A-F' 'a-f')" ]; then
      echo "  ~ $name"; fix=$((fix + 1)); do_it gh label edit "$(printf '%s' "$line" | cut -f1)" -R "$repo" --name "$name" --color "$color" --description "$desc"
    fi
  done < "$file"
  while IFS=$'\t' read -r name _; do
    [ -n "$name" ] || continue
    cut -f1 "$file" | grep -qixF -- "$name" && continue
    used=$(($(gh issue list -R "$repo" --label "$name" --state all --limit 1 --json number --jq length) +
            $(gh pr list -R "$repo" --label "$name" --state all --limit 1 --json number --jq length)))
    if [ "$used" != 0 ]; then echo "  ! $name: not in the file, but still in use (kept)"
    else echo "  - $name"; extra=$((extra + 1)); [ "$prune" = 1 ] && do_it gh label delete "$name" -R "$repo" --yes; fi
  done <<< "$have"
  echo "  add $add, change $fix, extra $extra"
done
[ "$apply" = 1 ] || echo "plan only: add --apply to do it (and --prune to delete the extra ones)"
~~~

## الشرح

- **الخطة هي الوضع العادي.** سكربت بيغيّر ١٢ ريبو لازم يوريك هيعمل إيه الأول. الدالة [[do_it]] هي المكان الوحيد اللي بينفّذ، فمستحيل سطر يفلت من غير [[--apply]].
- **فحص الملف كله قبل أول طلب.** لون غلط في السطر الأخير كان هيسيب نص الريبوهات متغيّرة ونصها لأ.
- **[[gh label edit]] مش «امسح واعمل من جديد».** المسح بيشيل الـ label من كل issue عليها. التعديل بيسيبها في مكانها، حتى لو الاسم نفسه اتغيّر.
- **قبل المسح بيسأل: حد بيستخدمها؟** بيعدّ الـ issues والـ PRs، المفتوح والمقفول. أول نسخة من السكربت كانت بتعدّ الـ issues بس، يعني label مستخدمة في PRs كانت هتتمسح.
- **[[tr 'A-F' 'a-f']]:** الألوان [[B60205]] و [[b60205]] نفس الحاجة، من غير التحويل كان هيقول «متغيّر» كل مرة.
- **[[--limit 500]]:** الافتراضي ٣٠، وريبو فيه ٤٠ label كان هيبان إن فيه ١٠ ناقصين.

فيه أمر جاهز قريب: [[gh label clone ahmed/shop -R ahmed/cafe]]. بينسخ من ريبو لريبو، بس مبيصلّحش الموجود من غير [[--force]]، ومبيقولكش إيه الزيادة.` },
        { lvl: 'متوسط', t: R`[[release.sh]]: نسخة جديدة بأمر واحد، بتتأكد من اللي رفعته`, what: R`سكربت بياخد رقم النسخة: يفحص ويشغّل الاختبارات، ويعمل tag، ويبني ملف مضغوط و [[SHA256SUMS]]، ويرفعهم draft، وينزّلهم تاني ويتأكد منهم، وبعدين ينشر. من درس «gh release و gh gist».`, done: R`بيقف قبل أي تغيير لو فيه حاجة مش متسيّفة أو النسخة موجودة أو الاختبارات واقعة، و [[1.3.0-beta.1]] بتطلع Pre-release لوحدها ومبتبقاش Latest.`, sol: R`## شكله

~~~text bash release.sh 1.2.0
draft v1.2.0 is up
published http://github.localhost/ahmed/shop/releases/tag/v1.2.0 (2 files, prerelease: false)
~~~

~~~text نفس الأمر تاني (رقم الخروج 1)
STOP: tag v1.2.0 already exists
~~~

~~~text gh release list   (بعد 1.3.0-beta.1 كمان)
TITLE          TYPE         TAG NAME       PUBLISHED
v1.3.0-beta.1  Pre-release  v1.3.0-beta.1  less than a minute ago
v1.2.0         Latest       v1.2.0         less than a minute ago
~~~

## الكود

~~~bash release.sh
#!/usr/bin/env bash
# bash release.sh 1.2.0: test, tag, build, upload as a draft, check the download, then publish
set -euo pipefail
v=$__{1:?version, like 1.2.0}; tag=v$v name=$(basename "$(git rev-parse --show-toplevel)")
stop() { echo "STOP: $1" >&2; exit 1; }

[[ $v =~ ^[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.]+)?$ ]] || stop "$v is not a version like 1.2.0"
[ "$(git branch --show-current)" = main ] || stop "not on main"
[ -z "$(git status --porcelain)" ] || stop "uncommitted changes"
git fetch -q --tags origin
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || stop "main and origin/main differ: pull or push first"
! git rev-parse -q --verify "refs/tags/$tag" > /dev/null || stop "tag $tag already exists"
node --test > /dev/null 2>&1 || stop "tests fail"

out=$(mktemp -d); trap 'rm -rf -- "$out"' EXIT
git archive --format=tar.gz --prefix="$name-$v/" -o "$out/$name-$v.tar.gz" HEAD
(cd "$out" && sha256sum "$name-$v.tar.gz" > SHA256SUMS)

git tag -a "$tag" -m "$tag"; git push -q origin "$tag"
pre=(); [[ $v == *-* ]] && pre=(--prerelease)
gh release create "$tag" "$out/$name-$v.tar.gz" "$out/SHA256SUMS" --draft --verify-tag --generate-notes --title "$tag" $__{pre[@]+"$__{pre[@]}"} > /dev/null
echo "draft $tag is up"

mkdir "$out/check"; gh release download "$tag" -D "$out/check"
(cd "$out/check" && sha256sum -c --quiet SHA256SUMS) || stop "what was uploaded is not what was built: the draft stays for you to look at"
gh release edit "$tag" --draft=false > /dev/null
gh release view "$tag" --json url,isDraft,isPrerelease,assets --jq '"published \(.url) (\(.assets | length) files, prerelease: \(.isPrerelease))"'
~~~

## الشرح

- **كل الفحوصات قبل أول حاجة مبترجعش.** الـ tag المرفوع والـ release المنشور حاجات ناس تانية بتشوفها.
- **[[git archive]] مش [[tar]]:** بياخد الملفات من الـ commit نفسه، فملف متجاهل زي [[.env]] مستحيل يدخل.
- **draft، وبعدين تنزيل، وبعدين نشر:** لو الرفع اتقطع في النص، الناس مبتشوفش release ناقص. والـ draft بيفضل مكانه تبص عليه.
- **[[--verify-tag]]:** من غيره، لو الـ tag مش على السيرفر [[gh]] بيعمله على آخر main، وممكن يكون commit غير اللي اختبرته.
- **[[$__{pre[@]+"$__{pre[@]}"}]]:** على bash 3.2 (بتاع الماك) القايمة الفاضية مع [[set -u]] بتوقّف السكربت. الشكل ده بيشتغل على الاتنين.
- **على الماك القديم** مفيش [[sha256sum]]: استخدم [[shasum -a 256]] بدلها.

**الغلط الشائع:** تبني من الفولدر بتاعك، وفيه تعديل متسيّفش. الملف المنشور يبقى فيه كود مش موجود في أي commit، ومحدش يعرف يصلّحه بعدين.` },
        { lvl: 'كبير', t: R`تقرير أسبوعي للريبو بـ Node، وبينشر نفسه`, what: R`أداة [[report.mjs]] بتجيب من [[gh api]] كل الـ issues والـ PRs والـ runs في آخر ٧ أيام، وتطلع Markdown: اتدمج كام، والوقت الوسطي للدمج، ومين دمج إيه، والـ runs الحمرا، والـ issues اللي محدش ماسكها. ومع [[--post]] بتكتبه في issue واحدة وتحدّثها كل أسبوع. من درس «gh api و --json و --jq».`, done: R`٦ اختبارات خضرا من غير نت، والتشغيلة التانية بـ [[--post]] بتعدّل نفس الـ issue مش بتفتح واحدة جديدة.`, ext: R`شغّلها من GitHub Actions كل يوم أحد بـ [[schedule]] و [[GH_TOKEN: $__{{ github.token }}]]، وزوّد مقارنة بالأسبوع اللي قبله، واعمل [[--repo]] بياخد أكتر من ريبو.`, sol: R`## شكله

~~~text node report.mjs
# ahmed/shop: last 7 days

| | |
|---|---|
| PRs merged | 1 |
| median time to merge | 26.0 h |
| issues opened / closed | 3 / 1 |
| CI runs / red | 3 / 1 |

## Merged
- [#4](http://github.localhost/ahmed/shop/pull/4) fix: SAVE10 changes the cart total (sara)

## By person
- sara: 1

## Red runs
- [7002](http://github.localhost/ahmed/shop/actions/runs/7002) fix/coupon: failure

## Open and nobody has it
- [#2](http://github.localhost/ahmed/shop/issues/2) Show shipping cost before checkout
~~~

~~~text node report.mjs --post   (مرتين)

Creating issue in ahmed/shop

created http://github.localhost/ahmed/shop/issues/5
updated http://github.localhost/ahmed/shop/issues/5
~~~

## الملفات

~~~text
report/
├── report.mjs
└── test/
    └── report.test.mjs
~~~

~~~js report.mjs
// node report.mjs [--days 7] [--repo OWNER/REPO] [--post]: a Markdown report of one repo, built from gh api
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const inside = (iso, since) => Boolean(iso) && Date.parse(iso) >= since;

export function summarize({ issues, pulls, runs }, since) {
  const real = issues.filter(i => !i.pull_request);              // the issues API returns PRs too
  const merged = pulls.filter(p => inside(p.merged_at, since));
  const done = runs.filter(r => inside(r.created_at, since) && r.status === 'completed' && r.conclusion !== 'cancelled');
  const red = done.filter(r => r.conclusion !== 'success' && r.conclusion !== 'skipped');
  const by = {};
  for (const p of merged) by[p.user.login] = (by[p.user.login] || 0) + 1;
  const hours = merged.map(p => (Date.parse(p.merged_at) - Date.parse(p.created_at)) / 36e5).sort((a, b) => a - b);
  return {
    opened: real.filter(i => inside(i.created_at, since)), closed: real.filter(i => inside(i.closed_at, since)),
    merged, people: Object.entries(by).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])),
    median: hours.length ? (hours[(hours.length - 1) >> 1] + hours[hours.length >> 1]) / 2 : null,
    runs: done.length, red, unassigned: real.filter(i => i.state === 'open' && i.assignees.length === 0),
  };
}

export function render(repo, days, s) {
  const list = (rows, f) => rows.length ? rows.map(f).join('\n') : '- none';
  const link = x => $__bt- [#$__{x.number}]($__{x.html_url}) $__{x.title}$__bt;
  return $__bt# $__{repo}: last $__{days} days

| | |
|---|---|
| PRs merged | $__{s.merged.length} |
| median time to merge | $__{s.median === null ? '-' : s.median.toFixed(1) + ' h'} |
| issues opened / closed | $__{s.opened.length} / $__{s.closed.length} |
| CI runs / red | $__{s.runs} / $__{s.red.length} |

## Merged
$__{list(s.merged, p => $__bt$__{link(p)} ($__{p.user.login})$__bt)}

## By person
$__{list(s.people, ([who, n]) => $__bt- $__{who}: $__{n}$__bt)}

## Red runs
$__{list(s.red, r => $__bt- [$__{r.id}]($__{r.html_url}) $__{r.head_branch}: $__{r.conclusion}$__bt)}

## Open and nobody has it
$__{list(s.unassigned, link)}
$__bt;
}

const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const pages = path => JSON.parse(gh('api', path, '--paginate', '--slurp')).flat();

function main(argv) {
  const opt = name => { const i = argv.indexOf(name); return i < 0 ? undefined : argv[i + 1]; };
  const days = Number(opt('--days') ?? 7);
  if (!Number.isInteger(days) || days < 1) { console.error('--days wants a whole number from 1'); process.exit(2); }
  const repo = opt('--repo') ?? gh('repo', 'view', '--json', 'nameWithOwner', '--jq', '.nameWithOwner').trim();
  const since = Date.now() - days * 864e5, iso = new Date(since).toISOString().slice(0, 19) + 'Z';
  const data = {
    issues: pages($__btrepos/$__{repo}/issues?state=all&per_page=100&since=$__{iso}$__bt),
    pulls: pages($__btrepos/$__{repo}/pulls?state=all&sort=updated&direction=desc&per_page=100$__bt),
    runs: pages($__btrepos/$__{repo}/actions/runs?per_page=100&created=%3E%3D$__{iso}$__bt).flatMap(p => p.workflow_runs),
  };
  const open = pages($__btrepos/$__{repo}/issues?state=open&per_page=100$__bt);
  data.issues = [...new Map([...data.issues, ...open].map(i => [i.number, i])).values()];
  const text = render(repo, days, summarize(data, since));
  if (!argv.includes('--post')) return console.log(text);
  const title = 'Weekly report', old = data.issues.find(i => i.title === title && i.state === 'open' && !i.pull_request);
  const out = execFileSync('gh', old ? ['issue', 'edit', String(old.number), '-R', repo, '--body-file', '-'] : ['issue', 'create', '-R', repo, '--title', title, '--body-file', '-'], { input: text, encoding: 'utf8' });
  console.log(old ? 'updated' : 'created', out.trim().split('\n').pop());
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2));
~~~

~~~js test/report.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { summarize, render, inside } from '../report.mjs';

const since = Date.parse('2026-12-13T00:00:00Z'), u = login => ({ login });
const issue = (number, o = {}) => ({ number, title: 't' + number, html_url: 'x/' + number, state: 'open', created_at: '2026-12-01T00:00:00Z', closed_at: null, assignees: [], ...o });
const pull = (number, login, created_at, merged_at) => ({ number, title: 'p' + number, html_url: 'x/' + number, user: u(login), created_at, merged_at });
const run = (id, conclusion, status = 'completed', created_at = '2026-12-15T00:00:00Z') => ({ id, conclusion, status, created_at, head_branch: 'main', html_url: 'x/' + id });
const empty = { issues: [], pulls: [], runs: [] };

test('inside: null is outside, the edge is inside', () => { assert.equal(inside(null, since), false); assert.equal(inside('2026-12-13T00:00:00Z', since), true); });
test('a PR in the issues list is not counted as an issue', () => { const s = summarize({ ...empty, issues: [issue(1, { created_at: '2026-12-14T00:00:00Z' }), issue(2, { created_at: '2026-12-14T00:00:00Z', pull_request: {} })] }, since); assert.deepEqual(s.opened.map(i => i.number), [1]); });
test('a PR closed without a merge is not merged', () => { const s = summarize({ ...empty, pulls: [pull(3, 'sara', '2026-12-13T00:00:00Z', null)] }, since); assert.equal(s.merged.length, 0); assert.equal(s.median, null); });
test('people sorted by count, and the median of an even list', () => {
  const s = summarize({ ...empty, pulls: [pull(1, 'sara', '2026-12-14T00:00:00Z', '2026-12-14T02:00:00Z'), pull(2, 'mona', '2026-12-14T00:00:00Z', '2026-12-14T04:00:00Z'), pull(3, 'mona', '2026-12-14T00:00:00Z', '2026-12-14T10:00:00Z'), pull(4, 'mona', '2026-12-14T00:00:00Z', '2026-12-15T06:00:00Z')] }, since);
  assert.deepEqual(s.people, [['mona', 3], ['sara', 1]]); assert.equal(s.median, 7); });
test('cancelled and running runs are not red', () => { const s = summarize({ ...empty, runs: [run(1, 'success'), run(2, 'failure'), run(3, 'cancelled'), run(4, null, 'in_progress'), run(5, 'failure', 'completed', '2026-12-01T00:00:00Z')] }, since); assert.equal(s.runs, 2); assert.deepEqual(s.red.map(r => r.id), [2]); });
test('an empty week still renders', () => { const t = render('a/b', 7, summarize(empty, since)); assert.match(t, /PRs merged \| 0/); assert.match(t, /median time to merge \| - \|/); assert.equal(t.match(/- none/g).length, 4); });
~~~

~~~text node --test
# tests 6
# pass 6
# fail 0
~~~

## ترتيب البناء

1. **[[summarize]] الأول، ومعاها الاختبارات.** دالة بتاخد بيانات وترجّع أرقام، من غير نت. اكتبها على JSON صغير بإيدك.
2. **[[render]]:** من الأرقام لـ Markdown.
3. **[[pages]]:** السطر الوحيد اللي بيكلّم GitHub. [[--paginate]] يجيب كل الصفحات، و [[--slurp]] يحطهم في قايمة واحدة سليمة.
4. **[[main]]:** الخيارات والنشر.

## الشرح

- **[[!i.pull_request]]:** الـ API بتاع الـ issues بيرجّع الـ PRs معاها، لأن عندهم نفس العدّاد. من غير الفلتر، أرقام الـ issues كلها غلط.
- **[[merged_at]] مش [[state]]:** PR مقفول من غير دمج حالته [[closed]] هو كمان.
- **الوسطي (median) مش المتوسط:** PR واحد قعد شهر بيخلي المتوسط رقم ميوصفش حد.
- **[[cancelled]] مش أحمر:** غالبًا اتلغى عشان commit أحدث وصل.
- **[[execFileSync]] بقايمة مش نص واحد:** مفيش shell في النص، فاسم ريبو أو عنوان فيه [[;]] أو [[$]] مش هيتنفّذ.
- **[[%3E%3D]]** هي [[>=]] في رابط.
- **[[--post]] بيدوّر على issue مفتوحة بنفس العنوان الأول.** من غير ده، بعد سنة هيبقى عندك ٥٢ issue.

**غلطة حصلت في البناء:** القايمة بتيجي بـ [[since]]، فـ issue قديمة ومحدش لمسها مكانتش بتظهر في «محدش ماسكها». الحل طلب تاني للمفتوح بس، ودمج الاتنين بـ [[Map]] على الرقم.` },
        { lvl: 'كبير', t: R`[[ship.sh]]: من آخر commit لحد الدمج`, what: R`سكربت بتشغّله على فرعك: يرفع، ويفتح الـ PR لو مش مفتوح، ويستنى الـ CI، ولو أخضر يدمج نفس الـ commit اللي اتفحص، ولو أحمر يقولك أنهي فحص وقع ويقف. من درس «gh pr checks و ready و update-branch».`, done: R`جرّبته على فرع أحمر (وقف برقم خروج ١ من غير دمج)، وعلى فرع أخضر (اندمج واتمسح الفرع)، وعلى main (رفض يشتغل).`, ext: R`خلّيه يعمل [[gh pr update-branch]] لو الفرع متأخر، ويعدّي الـ PR على [[review.sh]] قبل الدمج، ويطبع الوقت اللي كل مرحلة خدته.`, sol: R`## شكله

~~~text bash ship.sh   (الاختبار واقع، رقم الخروج 1)
PR #4 at 36e73e7
fail: test
~~~

~~~text bash ship.sh   (بعد الإصلاح)
PR #4 at aff0260
Updating 7b862e1..fb4dcf1
Fast-forward
 README.md | 2 ++
 1 file changed, 2 insertions(+)
MERGED fb4dcf1
~~~

## الكود

~~~bash ship.sh
#!/usr/bin/env bash
# bash ship.sh: push this branch, open its PR if there is none, wait for CI, squash-merge exactly what was tested
set -euo pipefail
b=$(git branch --show-current); base=$(gh repo view --json defaultBranchRef --jq .defaultBranchRef.name)
[ -n "$b" ] && [ "$b" != "$base" ] || { echo "not on a feature branch" >&2; exit 2; }
[ -z "$(git status --porcelain --untracked-files=no)" ] || { echo "uncommitted changes" >&2; exit 2; }
git push -q -u origin "$b"
n=$(gh pr list --head "$b" --json number --jq '.[0].number // empty')
[ -n "$n" ] || { gh pr create --fill > /dev/null; n=$(gh pr list --head "$b" --json number --jq '.[0].number'); }
sha=$(git rev-parse HEAD); echo "PR #$n at $__{sha:0:7}"
for _ in $(seq 1 "$__{TRIES:-30}"); do [ "$(gh pr view "$n" --json statusCheckRollup --jq '.statusCheckRollup | length')" -gt 0 ] && break; sleep "$__{STEP:-5}"; done
if ! gh pr checks "$n" --watch --fail-fast --interval "$__{STEP:-5}" > /dev/null; then
  gh pr checks "$n" --json name,bucket --jq '.[] | select(.bucket != "pass") | .bucket + ": " + .name'; exit 1
fi
gh pr merge "$n" --squash --delete-branch --match-head-commit "$sha" 2> /dev/null
gh pr view "$n" --json state,mergeCommit --jq '.state + " " + .mergeCommit.oid[0:7]'
~~~

## الشرح

- **[[--match-head-commit "$sha"]] أهم سطر:** لو حد رفع commit على الفرع وانت مستني، الدمج بيترفض. من غيره هتدمج كود محدش اختبره.
- **الحلقة قبل [[gh pr checks]]:** أول ثواني بعد فتح الـ PR مفيش فحوصات لسه، و [[gh pr checks]] ساعتها بيقول [[no checks reported]] ويخرج بخطأ. بنستنى أول فحص يظهر.
- **[[--watch --fail-fast]]:** يستنى، ويقف مع أول فحص أحمر بدل ما يستنى الباقي.
- **[[.[0].number // empty]]:** لو مفيش PR، [[.[0].number]] بتبقى [[null]]، و [[// empty]] بتخليها نص فاضي.
- **التشغيلة التانية بتكمّل مكانها:** الفرع مرفوع والـ PR مفتوح، فبيعدّي عليهم. سكربت بيتشغّل تاني من غير مشاكل هو اللي هتستخدمه فعلًا.

**البديل الجاهز:** [[gh pr merge --squash --auto]]: GitHub بيدمج لوحده لما الشروط تكمل. أحسن، بس محتاج auto-merge متفعّل في الريبو وقاعدة حماية على main، وإلا هيدمج فورًا. و [[ship.sh]] بيشتغل على أي ريبو.

**حدوده:** ريبو مفيهوش CI أصلًا هيستنى ٣٠ مرة وبعدها يقف بخطأ. ده مقصود: «مفيش فحوصات» مش «كله أخضر».` },
        { lvl: 'فكرة', t: R`منضّف الفروع القديمة على GitHub`, what: R`سكربت بيقرا بس: يقولك أنهي فرع على السيرفر اندمج خلاص، وأنهي واحد قديم ومالوش PR مفتوح، عشان تقرر تمسح إيه.`, done: R`بيلاقي الفرع اللي اندمج squash (و [[git branch --merged]] مش بيشوفه)، ومبيعرضش فرع محمي ولا فرع عليه PR مفتوح.`, ext: R`زوّد [[--delete]] بيمسح بعد ما يسألك، ويكتب الهاش في ملف عشان ترجّع أي فرع، واعرض صاحب آخر commit.`, sol: R`## شكله

~~~text bash stale-branches.sh 30
merged  fix/coupon
old     old/idea (last commit 2026-09-01)
~~~

## الكود

~~~bash stale-branches.sh
#!/usr/bin/env bash
# bash stale-branches.sh [days]: remote branches that are merged, or old with no open PR. Prints only.
set -euo pipefail
days=$__{1:-30} limit=$(( $(date +%s) - $__{1:-30} * 86400 )) base=$(gh repo view --json defaultBranchRef --jq .defaultBranchRef.name)
open=$(gh pr list --limit 500 --json headRefName --jq '.[].headRefName')
merged=$(gh pr list --state merged --limit 500 --json headRefName,headRefOid --jq '.[] | .headRefName + " " + .headRefOid')
gh api 'repos/{owner}/{repo}/branches?per_page=100' --paginate --jq '.[] | select(.protected | not) | .name + " " + .commit.sha' |
while read -r name sha; do
  [ "$name" = "$base" ] && continue
  if printf '%s\n' "$open" | grep -qxF -- "$name"; then continue; fi
  if printf '%s\n' "$merged" | grep -qxF -- "$name $sha"; then echo "merged  $name"; continue; fi
  when=$(gh api "repos/{owner}/{repo}/commits/$sha" --jq '.commit.author.date | fromdate')
  if [ "$when" -lt "$limit" ]; then echo "old     $name (last commit $(date -u -d "@$when" +%F))"; fi
done
~~~

## ليه التصميم ده

- **«اندمج» بتيجي من الـ PR مش من git.** بعد squash، الـ commits الأصلية مش في main، فـ git مش شايف إن الفرع اندمج. GitHub عارف.
- **[[headRefOid]] مع الاسم:** حد ممكن يعيد استخدام اسم فرع اندمج قبل كده. لو آخر commit مش نفس اللي اندمج، يبقى فيه شغل جديد.
- **[[select(.protected | not)]]:** [[main]] وفروع الإصدارات برا القايمة من الأول.
- **بيطبع بس.** المسح: [[git push origin --delete NAME]]، أو من صفحة الـ PR زرار «Delete branch»، وفيه «Restore branch» لو ندمت.

أسهل من كل ده للمستقبل: [[gh repo edit --delete-branch-on-merge]]، والفرع يتمسح لوحده بعد كل دمج.

**على الماك:** [[date -d "@$when"]] مش موجودة، استخدم [[date -u -r "$when" +%F]].` },
      ],
      items: [
        {
          cmd: "gh auth",
          title: "حساباتك في gh: دخول، وحسابين، و token للسكربتات، ومفاتيح SSH",
          learn: R`تعرف كل أمر [[gh]] و [[git push]] ماشي بأنهي حساب، وتبدّل بين حسابين في ثانية، وتدّي سكربت token من غير ما تسجّل دخول، وتزوّد صلاحية ناقصة.`,
          out: R`[[gh auth status]] بيوريك حسابين، واحد منهم active، و [[gh auth switch]] بيقلب بينهم.`,
          desc: R`[[gh auth login]] بيجيب من GitHub **token**: كلمة سر طويلة خاصة بالبرنامج ده، بصلاحيات محددة. كل أمر [[gh]] بعد كده بيبعت الـ token ده مع الطلب.

الدرس ده عن اللي بعد أول تسجيل دخول: حسابين (شخصي وشغل)، وصلاحية ناقصة، وسكربت شغال على سيرفر، و [[git push]] بيطلب باسورد.`,
          example: R`gh auth status
gh auth login
gh auth switch
gh auth refresh -s delete_repo
gh auth setup-git
gh ssh-key list
gh auth logout`,
          lines: [
            R`مين اللي داخل دلوقتي، وبأنهي صلاحيات، ومحفوظ فين.`,
            R`ادخل بحساب. لو فيه حساب قبله، ده بيتضاف جنبه ويبقى هو النشط.`,
            R`بدّل الحساب النشط. لو حسابين بس، بيقلب بينهم من غير أسئلة.`,
            R`زوّد صلاحية ناقصة على الـ token (هنا: مسح ريبو).`,
            R`خلّي [[git push]] عن طريق HTTPS يستخدم حساب gh بدل ما يطلب باسورد.`,
            R`مفاتيح SSH المتسجّلة على حسابك.`,
            R`اخرج من الحساب على الجهاز ده.`,
          ],
          try: R`شغّل [[gh auth status]] على جهازك، وقول: أنهي حساب؟ الـ token محفوظ فين؟ عنده صلاحية [[workflow]] ولا لأ؟`,
          sol: R`السطر الأول فيه الاسم، وبين قوسين المكان: [[(keyring)]] يعني خزنة النظام (Credential Manager على ويندوز، و Keychain على الماك)، ومسار ملف يعني متخزّن نص مكشوف. والصلاحيات في سطر [[Token scopes]].

لو مفيهاش [[workflow]]، أول مرة ترفع ملف جوه [[.github/workflows]] الـ push هيترفض. الحل: [[gh auth refresh -s workflow]].`,
          teach: R`> **المعمل:** نواتج [[gh]] في الوحدة دي من [[gh 2.103.2]] الحقيقي، شغال على سيرفر تدريب بيقلّد GitHub. عشان كده الروابط فيها [[github.localhost]]، وعندك هتبقى [[github.com]]. والأسامي (أحمد وسارة ومنى) مخترعة.

## ١. ريبو التدريب

الوحدة كلها على ريبو صغير اسمه [[shop]]. السكربت ده بيعمله **private على حسابك انت**، فيه كود واختبار و workflow وتلات issues:

~~~bash start.sh
#!/usr/bin/env bash
# bash start.sh: a private practice repo called "shop" on your own GitHub account, with a test, a CI workflow and three issues
set -euo pipefail
mkdir shop && cd shop && git init -q -b main && mkdir -p src test .github/workflows
cat > README.md <<'X'
# shop

Small online shop. Run the tests with $__btnode --test$__bt.
X
cat > package.json <<'X'
{
  "name": "shop",
  "version": "1.0.0",
  "scripts": { "test": "node --test" }
}
X
cat > src/cart.js <<'X'
const total = items => items.reduce((sum, i) => sum + i.price * i.qty, 0);
module.exports = { total };
X
cat > src/shipping.js <<'X'
const shipping = total => total >= 500 ? 0 : 40;
module.exports = { shipping };
X
cat > test/cart.test.js <<'X'
const test = require('node:test'), assert = require('node:assert');
const { total } = require('../src/cart');
test('total', () => assert.equal(total([{ price: 10, qty: 2 }]), 20));
X
cat > .github/workflows/ci.yml <<'X'
name: ci
on:
  push: { branches: [main] }
  pull_request:
jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with: { node-version: 22 }
      - run: node --test
  lint:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v5
      - run: node --check src/cart.js
X
git add . && git commit -qm 'feat: cart total, shipping, and CI'
gh repo create shop --private --description 'Small online shop (Node.js)' --source . --push
gh issue create --title 'Cart total ignores coupon' --body 'Steps: add an item, apply SAVE10, total does not change.' --label bug
gh issue create --title 'Show shipping cost before checkout' --body 'Customers see the 40 EGP only on the last page.' --label enhancement
gh issue create --title 'README: how to run the shop' --body 'Node version, install, and the test command.' --label documentation --assignee @me
~~~

~~~text bash start.sh
✓ Created repository ahmed/shop on github.localhost
  http://github.localhost/ahmed/shop
✓ Added remote http://github.localhost/ahmed/shop.git
To http://github.localhost/ahmed/shop.git
 * [new branch]      HEAD -> main
branch 'main' set up to track 'origin/main'.
✓ Pushed commits to http://github.localhost/ahmed/shop.git

Creating issue in ahmed/shop

http://github.localhost/ahmed/shop/issues/1

...
~~~

خلصت من الوحدة؟ امسحه من صفحته: Settings، وآخر الصفحة، Delete this repository.

---

## ٢. مين أنا؟

~~~text gh auth status
github.localhost
  ✓ Logged in to github.localhost account ahmed (/root/.config/gh/hosts.yml)
  - Active account: true
  - Git operations protocol: https
  - Token: gho_**************
  - Token scopes: 'gist', 'read:org', 'repo', 'workflow'
~~~

| السطر | معناه |
|---|---|
| [[Logged in to ... account ahmed]] | الحساب، وبين قوسين الـ token محفوظ فين |
| [[Active account: true]] | ده اللي الأوامر ماشية بيه |
| [[Git operations protocol]] | [[gh repo clone]] هيستخدم HTTPS ولا SSH |
| [[Token scopes]] | الصلاحيات اللي الـ token ده يقدر يعملها، ومشروحة تحت |

الـ token مخفي. [[gh auth status --show-token]] و [[gh auth token]] بيطبعوه كامل، فمتشغّلهمش وانت بتشارك الشاشة.

في سكربت، الأقصر: [[gh api user --jq .login]].

### الصلاحيات (scopes)

| الـ scope | بيسمح بإيه |
|---|---|
| [[repo]] | الريبوهات: قراية وكتابة، الـ private كمان |
| [[workflow]] | ترفع ملفات جوه [[.github/workflows]] |
| [[gist]] | تعمل وتعدّل وتمسح gists بحسابك |
| [[read:org]] | تقرا الفرق في الـ organization |
| [[delete_repo]] | تمسح ريبو. **مش موجود في الأول**، وده مقصود |

ناقصك واحد؟ متعملش login من جديد:

~~~text gh auth refresh -s delete_repo
Open this URL to continue in your web browser: http://github.localhost/login/oauth/authorize?client_id=178c6fc778ccc68e1d6a&redirect_uri=http%3A%2F%2F127.0.0.1%3A37085%2Fcallback&scope=repo+read%3Aorg+gist+gist+read%3Aorg+repo+workflow+delete_repo&state=291e88b5659591501b6b
~~~

بيفتح المتصفح يطلب موافقتك على الزيادة. وبعد ما تخلص: [[gh auth refresh -r delete_repo]] بيشيلها. صلاحية خطر متسيبهاش مفتوحة.

---

## ٣. حسابين على نفس الجهاز

[[gh auth login]] تاني بحساب تاني، والاتنين بيفضلوا:

~~~text gh auth status
github.localhost
  ✓ Logged in to github.localhost account sara (/root/.config/gh/hosts.yml)
  - Active account: true
  - Git operations protocol: https
  - Token: gho_*************
  - Token scopes: 'gist', 'read:org', 'repo', 'workflow'

  ✓ Logged in to github.localhost account ahmed (/root/.config/gh/hosts.yml)
  - Active account: false
  - Git operations protocol: https
  - Token: gho_**************
  - Token scopes: 'gist', 'read:org', 'repo', 'workflow'
~~~

~~~text gh auth switch
✓ Switched active account for github.localhost to ahmed
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[gh auth switch]] | اقلب. لو أكتر من اتنين بيسألك |
| [[gh auth switch -u sara]] | روح لحساب بعينه. لو مش داخل بيه: [[not logged in to ... account]] |
| [[gh auth status --active]] | الحساب النشط لوحده: اللي الأوامر الجاية هتمشي بيه |
| [[gh auth logout -u sara]] | اخرج من واحد منهم |

**فخ مهم:** الـ switch بيغيّر **مين بيكلّم GitHub**، مش **مين كاتب الـ commit**.

~~~text gh auth switch; gh api user --jq .login; git config user.email
✓ Switched active account for github.localhost to ahmed
ahmed
ahmed@example.com
~~~

اسم وإيميل الـ commit من [[git config]]، ومالهمش علاقة. حساب شغل وحساب شخصي؟ ظبّط الإيميل لكل فولدر بـ [[includeIf]]، وده في وحدة الإعدادات.

---

## ٤. [[git push]] بيطلب باسورد

~~~text git push   (مفيش credential helper)
fatal: could not read Username for 'http://github.localhost': terminal prompts disabled
~~~

دخلت بـ [[gh]] وبرضه git مش عارفك: دول برنامجين منفصلين. السطر ده بيربطهم:

~~~bash
gh auth setup-git
~~~

بيكتب في [[~/.gitconfig]] إن git يسأل [[gh]] كل ما يحتاج باسورد:

~~~text git config --global --get-regexp credential
credential.http://github.localhost.helper
credential.http://github.localhost.helper !/usr/local/bin/gh auth git-credential
~~~

السطر الأول فاضي عن قصد: بيلغي أي helper قديم، والتاني بيحط [[gh]]. ولما git يسأل، [[gh]] بيرد كده:

~~~text اللي بيحصل من جوه
protocol=https
host=github.localhost
username=ahmed
password=gho_labtoken_ahmed
~~~

يعني بعد [[gh auth switch]] الـ push كمان بيمشي بالحساب النشط. (لو الـ remote [[git@github.com:...]] ده SSH، وبيستخدم مفتاحك مش الـ token.)

---

## ٥. من غير login: [[GH_TOKEN]]

على سيرفر أو في CI مفيش متصفح. حط الـ token في متغيّر:

~~~bash
GH_TOKEN=... gh issue list -R ahmed/shop
~~~

| المتغيّر | بيعمل إيه |
|---|---|
| [[GH_TOKEN]] | استخدم الـ token ده، وتجاهل الحسابات المحفوظة |
| [[GH_REPO]] | الريبو، بدل ما تكتب [[-R]] كل مرة أو تقف جوه الفولدر |
| [[GH_HOST]] | سيرفر غير github.com (GitHub Enterprise) |
| [[GH_CONFIG_DIR]] | فولدر إعدادات تاني خالص. مفيد للتجارب |

في GitHub Actions الـ token جاهز: [[env: { GH_TOKEN: "$__{{ github.token }}" }]].

[[GH_TOKEN]] أقوى من أي حساب محفوظ. لو [[gh auth switch]] مش بيغيّر حاجة، غالبًا المتغيّر ده متظبط: [[echo $GH_TOKEN]].

### رقم الخروج بيقول المشكلة

| الموقف | الرسالة | الرقم |
|---|---|---|
| مش داخل خالص | [[To get started with GitHub CLI, please run: gh auth login]] | 4 |
| الـ token غلط أو منتهي | [[HTTP 401: Bad credentials]] | 1 |
| الـ token سليم ومالوش صلاحية | [[HTTP 403]] أو [[HTTP 404]] | 1 |

الـ 404 مش غلطة كتابة دايمًا: GitHub بيقول «مش موجود» على الـ private اللي مالكش فيه، عشان ميأكدلكش إنه موجود.

---

## ٦. مفاتيح SSH من غير الموقع

~~~text gh ssh-key add ~/.ssh/id_ed25519.pub --title laptop
✓ Public key added to your account
~~~

~~~text gh ssh-key list
TITLE   ID    KEY                                                       TYPE            ADDED
laptop  9000  ssh-ed25519 AAAAC3NzaC1lZDI...uKV5eFy1L3SydQg58L4SQCX5Z/  authentication  less than a minute ago
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[gh ssh-key add FILE.pub]] | سجّل المفتاح العام. ملف [[.pub]] بس، أوعى التاني |
| [[gh ssh-key add FILE.pub --type signing]] | مفتاح للتوقيع مش للدخول |
| [[gh ssh-key list]] | المفاتيح وأرقامها وإمتى اتضافت |
| [[gh ssh-key delete 9000]] | امسح برقمه. [[--yes]] من غير سؤال |

جهاز ضاع أو اتباع؟ [[gh ssh-key list]]، وامسح مفتاحه من هنا. مش محتاج الجهاز نفسه.

(الأوامر دي محتاجة صلاحية [[admin:public_key]]. لو ناقصة، [[gh]] بيطبعلك أمر الـ [[refresh]] بالظبط.)

---

## الخلاصة

- [[gh auth status]] أول أمر لما أي حاجة تترفض.
- الحساب النشط بيحدد مين بيكلّم GitHub. اسم الـ commit من [[git config]].
- سكربت أو سيرفر: [[GH_TOKEN]]، مش login.
- [[git push]] بيسأل على باسورد: [[gh auth setup-git]].`,
          deep: {
            why: R`نص مشاكل «GitHub مش راضي» سببها إن الأمر ماشي بحساب غير اللي في بالك، أو إن الـ token ناقصه صلاحية. خمس ثواني في [[gh auth status]] بتوفّر نص ساعة.`,
            how: R`[[gh auth login]] بيعمل OAuth: بيفتح GitHub في المتصفح، وانت بتوافق، و GitHub بيرجّع token لـ [[gh]]. التوكن بيتحفظ في خزنة النظام (keyring)، ولو مش موجودة بيتكتب في [[hosts.yml]] مكشوف. وكل طلب بعدها بيتبعت معاه [[Authorization: token ...]]. عايز تشوف الطلبات بعينك؟ [[GH_DEBUG=api gh api user]]، والـ token بيبان مطموس.`,
            when: R`[[login]] للجهاز اللي قدامك. [[GH_TOKEN]] لأي حاجة بتشتغل لوحدها: cron وسيرفر و CI. ولها token مخصوص (fine-grained) على ريبو واحد، وبتاريخ انتهاء.`,
            mistakes: R`تحط [[GH_TOKEN]] في [[.bashrc]] وتنساه، فكل حاجة تمشي بيه. وتنسخ [[hosts.yml]] لجهاز تاني. وتلزق ناتج [[--show-token]] في سؤال على الإنترنت: لو حصل، امسحه فورًا من Settings ثم Applications. وتفتكر إن الـ switch غيّر إيميل الـ commits.`,
          },
          ref: [
            { t: "GitHub CLI manual: gh auth", url: "https://cli.github.com/manual/gh_auth" },
            { t: "GitHub CLI manual: gh ssh-key", url: "https://cli.github.com/manual/gh_ssh-key" },
            { t: "GitHub CLI manual: environment variables", url: "https://cli.github.com/manual/gh_help_environment" },
            { t: "GitHub Docs: Scopes for OAuth apps", url: "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps" },
          ],
          pre: [{ to: "git/gh pr", why: R`تسطيب gh وأول login` }, { to: "git/ssh key لـ GitHub", why: R`المفتاح العام والخاص` }],
          practice: [
            { lvl: 'سريع', t: R`من غير ما تشغّل: إيه اللي هيحصل؟ (١) داخل بحساب أحمد، و [[GH_TOKEN]] فيه token بتاع منى، وكتبت [[gh api user --jq .login]]. (٢) [[gh auth switch]] لسارة، وبعدين [[git commit]]. اسم مين على الـ commit؟ (٣) مش داخل خالص، وسكربت شغّل [[gh issue list]]. رقم الخروج كام؟`, done: R`التلات إجابات بسبب كل واحدة.`, sol: R`1. **منى.** المتغيّر أقوى من أي حساب محفوظ.
2. **الاسم اللي في [[git config user.name]]،** أيًا كان. الـ commit بيتعمل على جهازك و git ميعرفش حاجة عن [[gh]].
3. **4،** وهو رقم مخصوص لـ «محتاج تسجيل دخول»:

~~~text gh issue list   (من غير أي login)
To get started with GitHub CLI, please run:  gh auth login
Alternatively, populate the GH_TOKEN environment variable with a GitHub API authentication token.
~~~

السكربت الشاطر بيفرّق: 4 يعني «ظبّط الـ token»، و 1 يعني «الأمر نفسه فشل».` },
            { lvl: 'تطبيق', t: R`جهّز حالة: مين داخل، وبأنهي حساب بيعمل push، وبأنهي إيميل بيعمل commit. اكتب السطور اللي تطلع التلاتة، وشغّلها جوه أي ريبو عندك.`, done: R`تلات سطور ناتج: اسم الحساب النشط، ونوع الـ remote (HTTPS أو SSH)، والإيميل.`, sol: R`~~~bash
gh api user --jq .login                 # بيكلّم GitHub باسم مين
git remote get-url --push origin        # https://... يعني token، و git@... يعني مفتاح SSH
git config user.email                   # على الـ commits
~~~

لو الـ remote بـ SSH، اسم الحساب بيتحدد بالمفتاح مش بـ [[gh]]: [[ssh -T git@github.com]] بيرد باسمك.

الغلط الشائع: تصلّح الإيميل بـ [[--global]] وانت عايزه لريبو واحد. [[git config user.email you@work.example]] من غير [[--global]] بيتحفظ في الريبو ده بس.` },
            { lvl: 'تطبيق', t: R`حالة: زميلك بيقول «دخلت بـ gh وكله تمام، بس [[git push]] بيقول [[could not read Username]]». وريه الترتيب اللي تمشي بيه لحد السبب، والحل، وإزاي تتأكد.`, done: R`الـ push بينجح من غير ما يكتب أي باسورد، وتقدر تشرح ليه [[gh]] كان شغال و git لأ.`, sol: R`1. **[[git remote -v]]:** الرابط [[https]]؟ يبقى git محتاج token. (لو [[git@]] المشكلة في مفتاح SSH، مش هنا.)
2. **[[gh auth status]]:** داخل؟ أيوه. يبقى الـ token موجود بس git مش بيسأل عليه.
3. **[[git config --global --get-regexp credential]]:** فاضي. ده السبب: محدش قال لـ git يجيب الباسورد منين.
4. **الحل:** [[gh auth setup-git]].
5. **التأكيد:**

~~~text git push
To http://github.localhost/ahmed/shop.git
   367cdc4..3c3368b  main -> main
~~~

**البديل اللي رفضناه:** تحط الـ token جوه الرابط ([[https://TOKEN@github.com/...]]). بيشتغل، بس الـ token بيتكتب مكشوف في [[.git/config]] وبيبان في كل [[git remote -v]].

رسالة قريبة ومعناها تاني: [[Permission to ... denied to USER]]. هنا git **عارفك**، بس بالحساب الغلط. الحل [[gh auth switch]].` },
            { lvl: 'تطبيق', t: R`سكربت نسخ احتياطي على سيرفر محتاج يقرا الـ issues كل يوم. اكتب الطريقة الآمنة: الـ token منين، وبأنهي صلاحيات، ومحفوظ فين، وإزاي السكربت يقول بوضوح لو انتهى.`, done: R`الـ token مش مكتوب جوه السكربت ولا في git، والسكربت بيطبع سبب مفهوم ويخرج بخطأ لو الـ token غلط.`, sol: R`~~~bash backup-issues.sh
#!/usr/bin/env bash
set -euo pipefail
GH_TOKEN=$(cat /etc/backup/gh-token); export GH_TOKEN
who=$(gh api user --jq .login 2> /dev/null) || { echo "gh token is missing, wrong or expired: make a new one" >&2; exit 1; }
gh issue list -R ahmed/shop --state all --limit 5000 --json number,title,state,body > "issues-$(date +%F).json"
echo "saved as $who"
~~~

- **النوع:** fine-grained token من Settings ثم Developer settings، على الريبو ده بس، وصلاحية [[Issues: Read-only]]، وبتاريخ انتهاء.
- **المكان:** ملف [[chmod 600]] ملك المستخدم اللي بيشغّل الـ cron. ولو الخدمة systemd، [[LoadCredential=]] أحسن.
- **فحص [[gh api user]] في الأول:** من غيره هتعرف إن الـ token انتهى يوم ما تحتاج النسخة.

الغلط الشائع: تنسخ الـ token بتاعك الشخصي من [[gh auth token]]. ده بيفتح **كل** ريبوهاتك للسيرفر.` },
            { lvl: 'تحدي', t: R`اكتب [[gh-as.sh]]: يشغّل أمر واحد بحساب تاني من غير ما يبدّل الحساب النشط. [[bash gh-as.sh sara gh pr list]]. ولو الحساب مش موجود يقول كده ويخرج بـ 2.`, done: R`بعد ما تشغّله، [[gh api user --jq .login]] لسه بيطبع حسابك الأصلي.`, sol: R`~~~bash gh-as.sh
#!/usr/bin/env bash
# bash gh-as.sh USER command...: run one command as another logged-in gh account, without switching
set -euo pipefail
who=$__{1:?user}; shift; [ $# -gt 0 ] || { echo "usage: gh-as.sh USER command..." >&2; exit 2; }
token=$(gh auth token -h "$__{GH_HOST:-github.com}" -u "$who") || { echo "$who is not logged in: gh auth login" >&2; exit 2; }
GH_TOKEN=$token exec "$@"
~~~

~~~text الأمر بسارة، وبعده على طول الحساب العادي
sara
ahmed
~~~

~~~text حساب مش موجود (رقم الخروج 2)
no oauth token found for github.localhost account mona
mona is not logged in: gh auth login
~~~

- **[[gh auth token -u sara]]** بيطلع token الحساب ده من الخزنة.
- **[[GH_TOKEN=... exec "$@"]]:** المتغيّر بيعيش للأمر ده بس. ومش بيبان في قايمة العمليات زي لو كتبته في سطر الأوامر.
- **[["$@"]] بين علامتين:** عشان عنوان فيه مسافات يفضل كلمة واحدة.

ليه مش [[switch]] وبعدين [[switch]] تاني؟ لو السكربت وقع في النص هتفضل على الحساب الغلط من غير ما تاخد بالك.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GH_CONFIG_DIR="$PWD/cfg"; unset GH_TOKEN GITHUB_TOKEN GH_HOST
gh issue list -R octocat/hello > /dev/null 2>&1; echo "no login=$?"
GH_TOKEN=from-env gh auth token
git init -q r && cd r && git config user.email me@example.com; GH_TOKEN=x git config user.email
gh auth --help | grep -E '^  (login|logout|refresh|setup-git|status|switch|token):' | wc -l | tr -d ' '`, expect: [R`no login=4`, R`from-env`, R`me@example.com`, R`7`] },
          ],
        },
        {
          cmd: "gh repo و gh browse",
          title: "الريبوهات من الترمنال: إنشاء ونشر آمن وإعدادات و fork متحدّث",
          learn: R`تنشر فولدر على GitHub في أمر واحد من غير ما يطلع معاه سر، وتغيّر إعدادات الريبو، وتظبط الـ fork عشان الأوامر تروح للمكان الصح، وتفتح أي صفحة أو سطر كود من الترمنال.`,
          out: R`[[gh repo create notes --private --source . --push]] عمل الريبو ورفع الكود، وقايمة الملفات اللي على السيرفر مفيهاش [[.env]].`,
          desc: R`[[gh repo]] هو صفحة الريبو وإعداداتها: إنشاء، وعرض، وتعديل، ونسخ، ومزامنة fork. و [[gh browse]] بيفتح المتصفح على المكان اللي عايزه بالظبط: ملف وسطر، أو issue، أو الإعدادات.

وأهم حاجة في الدرس الترتيب: الـ [[.gitignore]] قبل أول [[git add]]، والتأكيد **من السيرفر** بعد الرفع.`,
          example: R`gh repo create notes --private --source . --push
gh repo view --json visibility,url
gh repo clone ahmed/shop
gh repo edit --delete-branch-on-merge
gh repo set-default
gh repo sync
gh browse src/cart.js:12`,
          lines: [
            R`اعمل ريبو private اسمه notes، من الفولدر ده ([[--source .]])، وارفع.`,
            R`اقرا من السيرفر: private ولا public؟ والرابط.`,
            R`نزّل ريبو بالاسم بس، من غير رابط.`,
            R`خلّي GitHub يمسح الفرع لوحده بعد الدمج.`,
            R`في fork: قول لـ gh أنهي ريبو هو الأساسي.`,
            R`حدّث فرعك من الريبو الأصلي.`,
            R`افتح الملف في المتصفح على سطر ١٢.`,
          ],
          try: R`اعمل فولدر جديد فيه [[README.md]]، وانشره private بأمر واحد، واتأكد من السيرفر إنه private وإن فيه ملف واحد بس.`,
          sol: R`~~~bash
mkdir hello-gh && cd hello-gh && echo '# hello' > README.md
git init -q -b main && git add . && git commit -qm 'first commit'
gh repo create hello-gh --private --source . --push
gh repo view --json visibility,url --jq '.visibility + " " + .url'
gh api 'repos/{owner}/{repo}/git/trees/main?recursive=1' --jq '.tree[].path'
~~~

السطر الأخير لازم يطبع [[README.md]] بس.`,
          teach: R`## ١. انشر فولدر من غير ما ينشر أسرارك

المشروع فيه [[.env]] وفولدر [[public/media]] فيه ملفات خاصة. **الترتيب هو الدرس:**

~~~text (١) التجاهل قبل أول git add، والتأكد إنه شغال
.gitignore:1:.env	.env
.gitignore:2:public/media/	public/media/plan.pdf
~~~

[[check-ignore -v]] بيقولك أنهي سطر في أنهي ملف سبب التجاهل. مطبعش حاجة لملف؟ يبقى الملف ده **هيترفع**.

~~~text (٢) git add -A && git diff --cached --name-only : إيه اللي هيدخل الـ commit بالظبط
.gitignore
README.md
app.js
~~~

~~~text (٣) gh repo create notes --private --source . --push
✓ Created repository ahmed/notes on github.localhost
  http://github.localhost/ahmed/notes
✓ Added remote http://github.localhost/ahmed/notes.git
To http://github.localhost/ahmed/notes.git
 * [new branch]      HEAD -> main
branch 'main' set up to track 'origin/main'.
✓ Pushed commits to http://github.localhost/ahmed/notes.git
~~~

| الحتة | معناها |
|---|---|
| [[--private]] | لازم تختار: [[--private]] أو [[--public]] أو [[--internal]] (للشركات) |
| [[--source .]] | الفولدر ده هو المصدر. بيعمل الـ remote [[origin]] لوحده |
| [[--push]] | ارفع الفرع الحالي |
| [[--remote upstream]] | اسم تاني للـ remote |
| [[--description]] | الوصف تحت الاسم |
| [[--add-readme]] و [[--gitignore Node]] و [[--license mit]] | لريبو جديد فاضي، مش مع [[--source]] |
| [[--template OWNER/REPO]] | ابدأ من ريبو قالب |

~~~text (٤) التأكيد من السيرفر، مش من جهازك
.gitignore
README.md
app.js
~~~

[[git status]] بيقولك عن جهازك. الأمر ده بيقولك إيه اللي موجود على GitHub فعلًا. لو ريبو المشروع جه من [[create-next-app]] فيه git جاهز على فرع [[master]]: [[git branch -m main]] الأول.

سر طلع غلط؟ مسحه في commit جديد مش كفاية، ده بيفضل في التاريخ. **غيّر السر نفسه الأول**، وبعدين شوف درس «git filter-repo».

---

## ٢. شوف

~~~text gh repo view ahmed/shop
ahmed/shop
Small online shop (Node.js)


  # shop

  Small online shop. Run the tests with node --test.



View this repository on GitHub: http://github.localhost/ahmed/shop
~~~

~~~text gh repo list

Showing 1 of 1 repositories in @ahmed that match your search

NAME         DESCRIPTION   INFO     UPDATED
ahmed/notes  My notes app  private  about 1 hour ago
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[gh repo view]] | الريبو اللي انت فيه: وصف و README |
| [[gh repo view --web]] | افتحه في المتصفح |
| [[gh repo list]] | ريبوهاتك. [[gh repo list sara]] لحد تاني |
| [[--limit 200]] | الافتراضي ٣٠ بس |
| [[--visibility private]] و [[--language go]] و [[--topic nodejs]] و [[--no-archived]] | فلاتر بتتجمع مع بعض: الظهور، واللغة، والموضوع، ومن غير المؤرشف |

وفي سكربت: [[gh repo view --json visibility --jq .visibility]].

---

## ٣. غيّر الإعدادات

~~~text gh repo edit --description '...' --add-topic nodejs,notes --homepage https://notes.example.com
✓ Edited repository ahmed/notes
~~~

| الخيار | بيعمل إيه |
|---|---|
| [[--delete-branch-on-merge]] | الفرع يتمسح لوحده بعد الدمج. شغّله في كل ريبو |
| [[--enable-auto-merge]] | يسمح بـ [[gh pr merge --auto]] |
| [[--enable-merge-commit=false]] | سيب squash و rebase بس |
| [[--default-branch main]] | غيّر الفرع الأساسي |
| [[--enable-wiki=false]] و [[--enable-issues=false]] | اقفل الحاجات اللي مش بتستخدمها |

الخيارات اللي بتتشغّل وتتقفل بتاخد [[=false]]. من غيرها معناها true.

### private لـ public

~~~text gh repo edit --visibility public
use of --visibility flag requires --accept-visibility-change-consequences flag
~~~

بيرفض لحد ما تزوّد [[--accept-visibility-change-consequences]]. مش روتين: التاريخ **كله** هيبقى مكشوف، ومنه أي سر اتمسح من سنة. والعكس (public لـ private) بيشيل النجوم وبيفصل الـ forks.

| أوامر تانية | بتعمل إيه |
|---|---|
| [[gh repo rename NEW]] | الاسم، وبيعدّل الـ remote عندك. الروابط القديمة بتتحوّل لوحدها |
| [[gh repo archive]] | قراية بس. للمشاريع اللي خلصت |
| [[gh repo delete NAME]] | محتاج صلاحية [[delete_repo]]، ومفيش رجوع |

---

## ٤. clone باسم قصير

~~~bash
gh repo clone shop                    # بتاعك
gh repo clone ahmed/shop my-shop      # في فولدر باسم تاني
gh repo clone ahmed/shop -- --depth 1 # اللي بعد -- بيروح لـ git
~~~

الفرق عن [[git clone]]: بيستخدم حسابك في الـ private من غير باسورد، ولو الريبو fork بيضيف [[upstream]] لوحده.

---

## ٥. الـ fork: الأوامر بتروح لمين؟

~~~text gh repo fork sara/menu --clone; cd menu; git remote -v
http://github.localhost/ahmed/menu
Cloning into 'menu'...
From http://github.localhost/sara/menu
 * [new branch]      main       -> upstream/main
origin	http://github.localhost/ahmed/menu.git (fetch)
origin	http://github.localhost/ahmed/menu.git (push)
upstream	http://github.localhost/sara/menu.git (fetch)
upstream	http://github.localhost/sara/menu.git (push)
~~~

ريبوهين. لما تكتب [[gh pr list]]، قصدك أنهي؟

~~~text gh repo set-default --view
sara/menu
~~~

ده الريبو اللي [[gh issue]] و [[gh pr]] هيشتغلوا عليه. بعد [[gh repo fork --clone]] بيبقى الأصلي لوحده. ولو عملت clone بـ [[git]]، [[gh]] بيسألك أول مرة، أو ظبّطه:

~~~text gh repo set-default sara/menu
✓ Set sara/menu as the default repository for the current directory
~~~

### حدّثه

~~~text سارة زوّدت commit. gh repo sync ahmed/menu
✓ Synced the "ahmed:main" branch from "sara:main"
~~~

~~~text gh repo sync   (من غير اسم: الفرع عندك)
✓ Synced the "main" branch from "sara/menu" to local repository
2d987d2 add tea
1735226 first menu
~~~

| الأمر | مين بيتحدّث |
|---|---|
| [[gh repo sync OWNER/FORK]] | الـ fork على GitHub، من الأصلي |
| [[gh repo sync]] | نسختك على الجهاز |
| [[--branch v2]] | فرع غير الأساسي |
| [[--force]] | **بيرمي** أي commits زيادة عند الوجهة. reset كامل |

من غير [[--force]] بيقبل fast-forward بس، فلو عندك commits على main هيرفض. ده سبب تاني إنك تشتغل على فرع دايمًا.

---

## ٦. [[gh browse]]

[[-n]] بتطبع الرابط بدل ما تفتحه، مفيدة عشان تبعته لحد:

~~~text gh browse -n src/cart.js:1-2
http://github.localhost/ahmed/shop/blob/main/src/cart.js?plain=1#L1-L2
~~~

| الأمر | بيفتح |
|---|---|
| [[gh browse]] | الصفحة الأساسية للريبو اللي انت جواه |
| [[gh browse 3]] | issue أو PR رقم ٣ |
| [[gh browse src/cart.js:12]] | الملف على السطر |
| [[gh browse src/cart.js:12 --blame]] | مين كتب السطر |
| [[gh browse --commit]] | الملفات عند آخر commit. رابط ثابت مبيتغيّرش لما main يتحرك |
| [[gh browse --settings]] و [[--releases]] و [[--actions]] | صفحة الإعدادات، أو النسخ المنشورة، أو الـ CI على طول |

هتبعت رابط سطر لزميل؟ خليه بالـ commit: [[gh browse -n src/cart.js:12 --commit]]. رابط على main ممكن بكرة يشاور على سطر تاني.

---

## الخلاصة

- ignore، وبعدين [[check-ignore]]، وبعدين [[add]]، وبعدين بص على القايمة، وبعدين ارفع.
- التأكيد من السيرفر بـ [[gh api .../git/trees]].
- في fork: [[gh repo set-default --view]] قبل أي [[gh pr]].
- [[sync --force]] بيمسح.`,
          deep: {
            why: R`أكتر سر بيتسرّب بيطلع في أول [[git add .]] لمشروع جديد. والإعدادات اللي بتتظبط بإيدك من الموقع بتختلف من ريبو لريبو من غير ما حد ياخد باله. الأمر المكتوب بيتعاد بنفس الشكل كل مرة.`,
            how: R`[[gh]] بيعرف انت في أنهي ريبو من [[git remote -v]]. لو remote واحد، خلاص. لو أكتر من واحد، بيدوّر على سطر [[gh-resolved]] في [[.git/config]]، وده اللي [[set-default]] بيكتبه. و [[-R OWNER/REPO]] أو [[GH_REPO]] بيتخطوا ده كله، فينفعوا من أي فولدر. عشان كده نفس الأمر ممكن يروح لريبوهين مختلفين من فولدرين، وأول حاجة تتأكد منها لما النتيجة تبقى غريبة هي [[gh repo view]]: اسم الريبو في أول سطر.`,
            when: R`[[create --source]] لمشروع موجود. و [[create --clone --add-readme]] لحاجة جديدة من الصفر. و [[--template]] لو الفريق عنده هيكل ثابت.`,
            mistakes: R`تعمل [[git add .]] قبل الـ [[.gitignore]]. وتفتح PR على الـ fork بتاعك بدل الأصلي. وتكتب [[--enable-wiki]] وانت عايز تقفله. وتعمل ريبو من الموقع بـ README وبعدين تحاول ترفع عليه فولدر فيه تاريخ، فالـ push يترفض. وتفتكر إن [[gh repo list]] عرضلك كل حاجة وهو واقف عند ٣٠.`,
          },
          ref: [
            { t: "GitHub CLI manual: gh repo", url: "https://cli.github.com/manual/gh_repo" },
            { t: "GitHub CLI manual: gh browse", url: "https://cli.github.com/manual/gh_browse" },
            { t: "GitHub Docs: Removing sensitive data from a repository", url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository" },
          ],
          pre: [{ to: "git/أول ريبو على GitHub من فولدر", why: R`الطريقة اليدوية اللي الأمر ده بيختصرها` }, { to: "git/fork و upstream", why: R`الريبوهين والـ remote التاني` }, { to: "git/gh auth" }],
          practice: [
            { lvl: 'سريع', t: R`اكتب أمر [[gh browse]] لكل طلب: (١) رابط السطور ١٠ لـ ٢٠ في [[src/app.js]] تبعته لزميل ويفضل صح بعد شهر. (٢) افتح إعدادات الريبو. (٣) مين كتب السطر ٥ في [[README.md]]. (٤) افتح PR رقم ١٢ في ريبو [[sara/menu]] وانت في فولدر تاني.`, done: R`أربع أوامر، وجرّبت كل واحد بـ [[-n]] الأول.`, sol: R`~~~bash
gh browse -n src/app.js:10-20 --commit
gh browse --settings
gh browse README.md:5 --blame
gh browse 12 -R sara/menu
~~~

السر في الأول [[--commit]]: الرابط فيه الهاش مش [[main]]، فالسطور متتحركش لما حد يزوّد كود فوقيها.

~~~text gh browse -n --commit
http://github.localhost/ahmed/shop/tree/7b89a0b71f4a1330cae6db40caee1f51609e3ca2
~~~` },
            { lvl: 'تطبيق', t: R`حالة: عندك فولدر فيه [[.env]] و [[config.js]] مكتوب جواه مفتاح. انشره private من غير ما أي واحد فيهم يطلع، واثبت ده من السيرفر.`, done: R`قايمة الملفات من [[gh api]] فيها [[.env.example]] ومفيهاش [[.env]]، و [[git log -p | grep ghp_]] فاضي.`, sol: R`~~~bash
printf '.env\n' > .gitignore
# شيل المفتاح من الكود: يتقرا من البيئة
echo 'const k = process.env.TOKEN;' > config.js
echo 'TOKEN=' > .env.example
git init -q -b main
git check-ignore -v .env
git add -A && git diff --cached --name-only
git diff --cached | grep -nE 'ghp_|sk_live|PRIVATE KEY' && echo STOP
git commit -qm 'first commit'
gh repo create blog --private --source . --push
gh api 'repos/{owner}/{repo}/git/trees/main?recursive=1' --jq '.tree[].path'
~~~

- **[[.env.example]] بيترفع عن قصد:** فيه أسامي المتغيّرات من غير قيم، عشان اللي ينزّل المشروع يعرف محتاج إيه.
- **[[private]] مش حماية كفاية.** أي حد في الفريق بيقرا، وبكرة الريبو ممكن يبقى public.
- المفتاح اللي كان في [[config.js]] اتكشف قبل كده لحد؟ غيّره.

الغلط الشائع: تزوّد [[.env]] في [[.gitignore]] بعد ما git بدأ يتابعه. التجاهل مش بيأثّر على ملف متابَع: لازم [[git rm --cached .env]].` },
            { lvl: 'تطبيق', t: R`اطلع جرد لريبوهاتك: الاسم، و public ولا private، وآخر تعديل، الأقدم الأول. وبعدين اعرض اللي من غير وصف بس.`, done: R`جدول كل سطر فيه تاريخ وحالة واسم، وعدد السطور بيساوي عدد ريبوهاتك كلهم مش ٣٠.`, sol: R`~~~bash
gh repo list --limit 1000 --json name,visibility,pushedAt \
  --jq 'sort_by(.pushedAt) | .[] | [.pushedAt[0:10], .visibility, .name] | @tsv'
~~~

~~~text الناتج (على حساب المعمل)
2026-12-20	PUBLIC	shop
2026-12-20	PRIVATE	blog
~~~

~~~bash
gh repo list --limit 1000 --json name,description --jq '.[] | select(.description == "") | .name'
~~~

- [[.pushedAt[0:10]]] أول ١٠ حروف: التاريخ من غير الوقت.
- [[@tsv]] بيحط Tab بين الخانات، فتلزقها في Excel على طول.
- من غير [[--limit 1000]] الناتج بيقف عند ٣٠ من غير أي تحذير.

اللي قديم وخلص: [[gh repo archive NAME]]. قراية بس، وترجّعه بـ [[unarchive]].` },
            { lvl: 'تطبيق', t: R`حالة: عملت fork وكتبت [[gh pr create]]، والـ PR اتفتح على الـ **fork بتاعك** مش الريبو الأصلي. ليه؟ صلّحها، وامنعها تتكرر في الريبو ده.`, done: R`[[gh repo set-default --view]] بيطبع الريبو الأصلي، و [[gh pr create]] الجاي بيروح له.`, sol: R`**السبب:** [[gh repo set-default]] كان على الـ fork (حد ظبّطه غلط، أو اخترته لما [[gh]] سأل أول مرة).

~~~bash
gh repo set-default --view            # ahmed/menu: ده الغلط
gh pr close 1 -R ahmed/menu           # اقفل الـ PR الغلط
gh repo set-default sara/menu
gh pr create --fill
~~~

~~~text gh repo set-default sara/menu
✓ Set sara/menu as the default repository for the current directory
~~~

الاختيار محفوظ في [[.git/config]] بتاع الـ clone ده. clone تاني محتاج يتظبط هو كمان.

لمرة واحدة من غير تغيير: [[gh pr create -R sara/menu --head ahmed:feature/x]].` },
            { lvl: 'تحدي', t: R`اكتب [[publish.sh]]: ينشر الفولدر الحالي private، بس يقف قبل أي commit لو فيه ملف شكله سر ([[.env]] أو مفتاح)، أو token مكتوب جوه ملف، أو ملف أكبر من ٢٠ ميجا. وفي الآخر يطبع الملفات اللي على السيرفر.`, done: R`على فولدر التمرين التاني قبل التنضيف بيطبع الملفين ويخرج بـ 1 من غير ما يعمل commit، وبعد التنضيف بينشر.`, sol: R`~~~bash publish.sh
#!/usr/bin/env bash
# bash publish.sh NAME: commit this folder and put it in a private repo, but stop if a secret or a big file is about to go up
set -euo pipefail
name=$__{1:?repo name}
[ -d .git ] || git init -q -b main
git add -A
bad=$(git diff --cached --name-only --diff-filter=ACMR | grep -iE '(^|/)(\.env(\..+)?|id_(rsa|ed25519)|.*\.(pem|key|p12|jks|sqlite|sql))$' | grep -vE '\.env\.example$' || true)
keys=$(git grep --cached -lIE 'gh[pousr]_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY' || true)
big=$(git diff --cached --name-only --diff-filter=ACMR -z | while IFS= read -r -d '' f; do [ "$(wc -c < "$f")" -gt 20000000 ] && echo "$f"; done || true)
if [ -n "$bad$keys$big" ]; then
  [ -z "$bad" ] || printf 'secret-looking file: %s\n' $bad >&2
  [ -z "$keys" ] || printf 'key inside: %s\n' $keys >&2
  [ -z "$big" ] || printf 'bigger than 20 MB: %s\n' "$big" >&2
  git reset -q 2>/dev/null || git rm -rq --cached . ; echo "nothing was committed: add them to .gitignore first" >&2; exit 1
fi
git diff --cached --quiet || git commit -qm "$__{MSG:-first commit}"
gh repo create "$name" --private --source . --push > /dev/null
gh repo view "$name" --json visibility,url --jq '.visibility + " " + .url'
echo "files on GitHub:"; gh api 'repos/{owner}/{repo}/git/trees/HEAD?recursive=1' --jq '.tree[] | select(.type == "blob") | "  " + .path'
~~~

~~~text قبل التنضيف (رقم الخروج 1)
secret-looking file: .env
key inside: config.js
nothing was committed: add them to .gitignore first
~~~

~~~text وبعده
To http://github.localhost/ahmed/blog.git
 * [new branch]      HEAD -> main
PRIVATE http://github.localhost/ahmed/blog
files on GitHub:
  .env.example
  .gitignore
  README.md
  config.js
~~~

- **[[git diff --cached --name-only]] مش [[ls]]:** بيفحص اللي هيدخل الـ commit بالظبط، بعد الـ [[.gitignore]].
- **[[git grep --cached]]** بيدوّر جوه المحتوى المجهّز، مش الملفات على الديسك.
- **[[.env.example]] مستثنى** بـ [[grep -v]].
- **[[git reset]] بيفشل في ريبو من غير commits،** عشان كده فيه بديل [[git rm --cached]].

ده فحص بسيط للشكل المشهور. الأدوات الجاهزة زي gitleaks بتعرف مئات الأشكال، و GitHub نفسه عنده push protection في الـ public.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com
printf '.env\npublic/media/\n' > .gitignore; mkdir -p public/media; echo T=1 > .env; echo x > public/media/plan.pdf; echo hi > app.js
git check-ignore -v .env public/media/plan.pdf | tr '\t' ' '
git add -A && git diff --cached --name-only | tr '\n' ' '; echo
echo oops > key.pem; git add -A; git diff --cached --name-only | grep -iE '\.(pem|key)$'
git commit -qm x; echo key.pem >> .gitignore; git check-ignore -q key.pem; echo "tracked, ignore=$?"
git rm -q --cached key.pem; git check-ignore -q key.pem; echo "untracked, ignore=$?"`, expect: [R`.gitignore:1:.env .env`, R`.gitignore:2:public/media/ public/media/plan.pdf`, R`.gitignore app.js`, R`key.pem`, R`tracked, ignore=1`, R`untracked, ignore=0`] },
          ],
        },
        {
          cmd: "gh issue و gh label",
          title: "إدارة الـ issues والـ labels: فرز، وتعديل بالجملة، وإقفال بسبب",
          learn: R`تفرز قايمة issues في دقيقة: توزّع، وتلزق labels، وتعلّق، وتقفل بالسبب الصح، وتعدّل عشرة بأمر واحد، وتوحّد الـ labels بين الريبوهات.`,
          out: R`[[gh issue list --search 'no:assignee']] فاضية: كل issue عليها اسم أو مقفولة بسبب.`,
          desc: R`الـ issue مكان المشكلة أو الطلب. اتعلمت تفتحها وتربطها بـ PR في «Closes #12». هنا الشغل اليومي عليها بعد ما تبقى خمسين: مين ماسك إيه، وإيه المهم، وإيه اللي يتقفل.

الـ label وسم ملوّن بتفلتر بيه. ريبو من غير labels متفق عليها بيبقى قايمة محدش بيفتحها.`,
          example: R`gh issue status
gh issue list --search 'no:assignee'
gh issue edit 1 --add-label bug --add-assignee @me
gh issue comment 1 --body 'Reproduced on main.'
gh issue close 4 --reason 'not planned'
gh issue reopen 4
gh label create checkout --color 0E8A16
gh label clone ahmed/shop -R ahmed/cafe`,
          lines: [
            R`اللي يخصّك: متكلّف بيها، واتعمل لك mention، وفاتحها.`,
            R`اللي محدش ماسكها. [[--search]] بياخد لغة البحث بتاعة GitHub.`,
            R`زوّد label واستلمها. [[@me]] يعني حسابك.`,
            R`علّق من غير ما تفتح المتصفح.`,
            R`اقفلها بسبب «مش هنعملها»، مش «خلصت».`,
            R`افتحها تاني لو المشكلة رجعت. التعليقات القديمة بتفضل.`,
            R`label جديدة باللون ده.`,
            R`انسخ كل الـ labels من ريبو لريبو.`,
          ],
          try: R`على ريبو التدريب: اعمل label اسمها [[checkout]]، وحطها على issue 1 و 2 بأمر واحد، واستلم رقم 1، واعرض اللي عليها الـ label دي.`,
          sol: R`~~~bash
gh label create checkout --color 0E8A16 --description 'Cart and payment pages'
gh issue edit 1 2 --add-label checkout
gh issue edit 1 --add-assignee @me
gh issue list --label checkout
~~~

[[gh issue edit]] بياخد أكتر من رقم، فالتعديل بالجملة مش محتاج loop.

لو الـ label مش موجودة الأمر بيقف: [[could not add label: 'checkout' not found]]. مش بيعملها لوحده، وده كويس: غلطة كتابة مش هتبقى label جديدة.`,
          teach: R`## ١. اقرا القايمة

~~~text gh issue list

Showing 3 of 3 open issues in ahmed/shop

ID  TITLE                               LABELS                           UPDATED
#3  README: how to run the shop         documentation, good first issue  about 2 days ago
#2  Show shipping cost before checkout  enhancement                      about 3 days ago
#1  Cart total ignores coupon           bug                              about 5 days ago
~~~

| الخيار | بيجيب |
|---|---|
| [[--assignee @me]] | اللي متحطة باسمك. [[@me]] بتتبدّل بحسابك النشط |
| [[--author sara]] | اللي سارة فتحتها |
| [[--label bug --label checkout]] | اللي عليها الاتنين مع بعض |
| [[--state closed]] و [[--state all]] | الافتراضي المفتوح بس |
| [[--milestone v2]] | اللي مربوطة بالإصدار ده، بالاسم أو الرقم |
| [[--limit 200]] | لحد كام نتيجة. من غيرها ٣٠ بس، ومن غير ما يقولك إن فيه باقي |
| [[--search '...']] | أي حاجة تانية |

جوه [[--search]] نفس اللي بتكتبه في خانة البحث في الموقع:

~~~text gh issue list --search 'no:assignee sort:created-asc'

Showing 2 of 2 issues in ahmed/shop that match your search

ID  TITLE                               LABELS       UPDATED
#2  Show shipping cost before checkout  enhancement  about 3 days ago
#1  Cart total ignores coupon           bug          about 5 days ago
~~~

| الكلمة | معناها |
|---|---|
| [[no:assignee]] و [[no:label]] | اللي محدش ماسكها، واللي من غير تصنيف |
| [[-label:bug]] | مش عليها الـ label دي |
| [[created:>2026-12-01]] و [[updated:<2026-09-01]] | اتفتحت بعد يوم معيّن، أو محدش لمسها من قبل يوم معيّن |
| [[sort:created-asc]] و [[sort:reactions-desc]] | الأقدم الأول، أو اللي عليها تفاعل أكتر الأول |
| [[coupon in:title]] | الكلمة في العنوان |

**على PowerShell** اكتب [["@me"]] بين علامتين. من غيرهم PowerShell بيفهم [[@me]] على إنها متغيّر، وبيبعت ولا حاجة:

~~~text PS> gh issue list --assignee @me
flag needs an argument: --assignee
~~~

### اللي يخصّني

~~~text gh issue status
Issues assigned to you
ID    TITLE                                      LABELS                           UPDATED
  #4  Coupon field accepts spaces                bug, checkout                    less than a minute ago
  #3  README: how to run the shop and the tests  documentation, good first issue  less than a minute ago
...
~~~

---

## ٢. اقرا واحدة بالتعليقات

~~~text gh issue view 1 --comments
Cart total ignores coupon ahmed/shop#1
Open • sara (Sara) opened about 5 days ago • 2 comments
Assignees: ahmed (Ahmed)
Labels: checkout, priority: high


  Steps: add an item, apply SAVE10, total does not change.


ahmed (Owner) • 0m

  Reproduced on main. The coupon is never passed to total().
...
~~~

من غير [[--comments]] بيعرض الوصف بس. و [[--web]] للمتصفح.

---

## ٣. عدّل

~~~text gh issue edit 1 --add-label 'priority: high,checkout' --remove-label bug --add-assignee @me
http://github.localhost/ahmed/shop/issues/1
~~~

| الخيار | بيعمل إيه |
|---|---|
| [[--add-label a,b]] و [[--remove-label a]] | زوّد وشيل. اسم فيه مسافة: كله بين علامتين |
| [[--add-assignee]] و [[--remove-assignee]] | حط حد عليها أو شيله، ومن غير ما تلمس الباقيين |
| [[--title]] و [[--body]] و [[--body-file]] | عنوان جديد، أو وصف جديد بيكتب فوق القديم كله (من ملف لو طويل) |
| [[--milestone]] و [[--remove-milestone]] | اربطها بإصدار، أو فكّها منه |
| [[gh issue edit 2 4 7 ...]] | كذا واحدة بنفس التعديل |

---

## ٤. علّق

~~~bash
gh issue comment 1 --body 'Reproduced on main. The coupon is never passed to total().'
gh issue comment 1 --body-file notes.md     # من ملف، أو - من الـ pipe
gh issue comment 1 --edit-last --body '...' # صلّح آخر تعليق ليك
~~~

كل واحد بيطبع رابط التعليق. ناتج أمر طويل؟ [[node --test 2>&1 | gh issue comment 1 --body-file -]].

**فخ:** [[--body "cost $5"]] بين علامتين مزدوجة: bash هيبدّل [[$5]] بفاضي. استخدم [[']]، أو [[--body-file]].

---

## ٥. اقفل بالسبب الصح

~~~text gh issue close 4 --reason 'not planned' --comment 'Duplicate of #1'
✓ Closed issue ahmed/shop#4 (Coupon field accepts spaces)
~~~

| الأمر | إمتى |
|---|---|
| [[gh issue close 4]] | خلصت ([[completed]]). غالبًا الـ PR بيعملها لوحده |
| [[--reason 'not planned']] | مش هنعملها، أو مش عطل |
| [[--duplicate-of 1]] | مكررة، وبيربطها بالأصلية |
| [[--comment '...']] | السبب بالكلام. دايمًا اكتبه |
| [[gh issue reopen 4]] | المشكلة رجعت تاني، أو اتقفلت بالغلط |

الفرق بيبان في العلامة: [[completed]] بنفسجي، و [[not planned]] رمادي. ولما حد يعدّ «خلّصنا كام»، المكرر ميتحسبش:

~~~text gh issue view 1 --json state,stateReason   (بعد --duplicate-of 2)
{"state":"CLOSED","stateReason":"DUPLICATE"}
~~~

فيه كمان [[gh issue pin]] (تثبيت فوق)، و [[lock]] (قفل التعليقات)، و [[transfer]] (نقل لريبو تاني)، و [[delete]]. التفاصيل في [[gh help issue]].

---

## ٦. الـ labels

كل ريبو جديد بييجي بـ ٩ جاهزين:

~~~text gh label list

Showing 9 of 9 labels in ahmed/shop

NAME              DESCRIPTION                                 COLOR
bug               Something isn't working                     #d73a4a
documentation     Improvements or additions to documentation  #0075ca
duplicate         This issue or pull request already exists   #cfd3d7
enhancement       New feature or request                      #a2eeef
good first issue  Good for newcomers                          #7057ff
help wanted       Extra attention is needed                   #008672
invalid           This doesn't seem right                     #e4e669
question          Further information is requested            #d876e3
wontfix           This will not be worked on                  #ffffff
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[gh label create NAME --color B60205 --description '...']] | جديدة. من غير لون بيختار عشوائي |
| [[gh label create NAME ... --force]] | لو موجودة، حدّث لونها ووصفها بدل ما يقف |
| [[gh label edit OLD --name NEW]] | غيّر الاسم. كل الـ issues اللي عليها بتتغيّر معاها |
| [[gh label delete NAME --yes]] | امسحها، وبتتشال من كل issue |
| [[gh label list --search pay]] و [[--sort name]] | الـ labels اللي فيها الكلمة دي، أو كلهم بالترتيب الأبجدي |
| [[gh label clone FROM -R TO]] | انسخ الناقص. [[--force]] يبدّل الموجود كمان |

موجودة قبل كده؟

~~~text gh label create 'priority: high' --color B60205
label with name "priority: high" already exists; use $__bt--force$__bt to update its color and description
~~~

~~~text gh label clone ahmed/shop -R ahmed/cafe
! Cloned 2 labels of 10 from ahmed/shop to ahmed/cafe
~~~

«٢ من ١٠»: التمانية التانيين موجودين هناك بنفس الاسم، فسابهم زي ما هما حتى لو اللون مختلف.

**مجموعة صغيرة تكفي فريق:** نوع ([[bug]]، [[feature]]، [[docs]])، وأهمية ([[priority: high]])، ومكان ([[checkout]]، [[admin]]). أكتر من ١٥ محدش بيستخدمها صح.

---

## ٧. رسايل هتقابلها

| الرسالة | يعني |
|---|---|
| [[could not add label: 'urgent' not found]] | الـ label مش في الريبو ده. اعملها الأول |
| [[must provide --title and --body when not running interactively]] | في سكربت مفيش أسئلة: اديله الاتنين |
| [[Could not resolve to an issue or pull request with the number of 99]] | الرقم مش موجود، أو انت في ريبو تاني |
| [[the 'OWNER/REPO' repository has disabled issues]] | الـ issues مقفولة، وغالبًا ده fork |

في الـ fork الـ issues مقفولة في الأول. راجع [[gh repo set-default --view]].

---

## الخلاصة

- القايمة الصبح: [[gh issue status]]، وبعدها [[--search 'no:assignee']].
- التعديل بالجملة: أرقام ورا بعض لنفس [[gh issue edit]].
- كل إقفال معاه سبب.
- label غلط اسمها؟ [[edit --name]]، مش مسح وإنشاء.`,
          deep: {
            why: R`الـ issues اللي محدش بيفرزها بتتراكم لحد ما الفريق يبطّل يبص عليها، والعميل يفتح نفس المشكلة للمرة الرابعة. الفرز من الترمنال بياخد دقيقتين، فبيحصل كل يوم.`,
            how: R`الـ issues والـ PRs بياخدوا أرقام من نفس العدّاد، ومخزّنين تقريبًا بنفس الشكل. عشان كده [[gh issue comment 4]] بيشتغل حتى لو ٤ طلع PR، والـ labels مشتركة بينهم. لما تفلتر بـ [[--label]] أو [[--assignee]]، [[gh]] بيسأل عن القايمة على طول، ومع [[--search]] بيروح لمحرك البحث، وده بيتأخر شوية ثواني عن آخر تعديل.`,
            when: R`issue لكل حاجة محتاجة قرار أو متابعة. سؤال مفتوح أو فكرة لسه بتتناقش: Discussions أنسب.`,
            mistakes: R`تقفل «مش هنعملها» على إنها [[completed]]. وتمسح label عشان تغيّر اسمها فتضيع من كل الـ issues. وتكتب العنوان «مش شغال». وتعمل loop بينشئ issues من غير ما تفحص الموجود، فالتشغيلة التانية تكررهم كلهم.`,
          },
          ref: [
            { t: "GitHub CLI manual: gh issue", url: "https://cli.github.com/manual/gh_issue" },
            { t: "GitHub CLI manual: gh label", url: "https://cli.github.com/manual/gh_label" },
            { t: "GitHub Docs: Filtering and searching issues and pull requests", url: "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/filtering-and-searching-issues-and-pull-requests" },
          ],
          pre: [{ to: "git/Closes #12", why: R`فتح issue وربطها بـ PR` }, { to: "git/gh repo و gh browse" }],
          practice: [
            { lvl: 'سريع', t: R`ترجم لأوامر: (١) الـ bugs المفتوحة اللي محدش ماسكها. (٢) حط [[docs]] على ٣ و ٧ و ٩. (٣) اقفل ٨ لأنها مكررة من ٢. (٤) issues اتفتحت من أول ديسمبر ومش عليها أي label. (٥) صلّح آخر تعليق كتبته على ٥.`, done: R`خمس أوامر من غير loop.`, sol: R`~~~bash
gh issue list --label bug --search 'no:assignee'
gh issue edit 3 7 9 --add-label docs
gh issue close 8 --duplicate-of 2
gh issue list --search 'no:label created:>=2026-12-01'
gh issue comment 5 --edit-last --body 'النص الجديد'
~~~

ليه [[']] مش [["]] في الرابع؟ علامة [[>]] جوه أي نوع علامات أمان، بس لو نسيتهم خالص، الـ shell هيفهم [[>]] «اكتب في ملف»، وهتلاقي ملف غريب اسمه [[=2026-12-01]] في الفولدر.` },
            { lvl: 'تطبيق', t: R`استلم كل الـ bugs اللي محدش ماسكها بأمر واحد، حتى لو عددهم ٢٠.`, done: R`[[gh issue list --label bug --search 'no:assignee']] بعدها فاضية، ولو شغّلته تاني مبيقعش.`, sol: R`~~~bash
gh issue list --label bug --search 'no:assignee' --json number --jq '.[].number' |
  xargs gh issue edit --add-assignee @me
~~~

~~~text الناتج
http://github.localhost/ahmed/shop/issues/1
~~~

- [[--json number --jq '.[].number']] بيطلّع الأرقام بس، كل واحد في سطر.
- [[xargs]] بيلزقهم في آخر الأمر: [[gh issue edit --add-assignee @me 1 5 9]].

لو القايمة فاضية، GNU xargs بيشغّل الأمر من غير أرقام فبيطلع خطأ. [[xargs -r]] بيمنع ده (على الماك ده الوضع العادي).

**جرّبها الأول** من غير [[xargs]] وبص على الأرقام. تعديل بالجملة على الفلتر الغلط متعب يترجع.` },
            { lvl: 'تطبيق', t: R`اطلع قايمة الـ issues المفتوحة من أكتر من يومين ونص، وجنب كل واحدة عدد الأيام.`, done: R`كل سطر فيه الرقم والأيام والعنوان، والأرقام مطابقة للتواريخ في [[gh issue list]].`, sol: R`~~~bash
gh issue list --state open --json number,title,createdAt --jq '.[]
  | ((now - (.createdAt | fromdate)) / 86400) as $days
  | select($days > 2.5)
  | "#\(.number) \($days | floor) days: \(.title)"'
~~~

~~~text الناتج
#2 3 days: Show shipping cost before checkout
#1 5 days: Cart total ignores coupon
~~~

- [[fromdate]] بيحوّل التاريخ لثواني، و [[now]] الوقت دلوقتي بالثواني. الفرق على [[86400]] يبقى أيام.
- [[as $days]] بيحفظ الرقم عشان متكتبوش مرتين.

البديل من غير jq: [[--search 'created:<2026-12-17']]. أسهل، بس التاريخ مكتوب بإيدك.` },
            { lvl: 'تطبيق', t: R`حالة: الفريق عنده label اسمها [[payments]] على ٣٠ issue، وقرروا الاسم يبقى [[checkout]]. زميل اقترح: امسحها واعمل الجديدة. قوله ليه لأ، واعملها صح، واتأكد.`, done: R`العدد على [[checkout]] بعد التغيير هو نفس العدد على [[payments]] قبله.`, sol: R`المسح بيشيلها من الـ ٣٠ issue، والجديدة هتبدأ على صفر، ومفيش undo.

~~~bash
gh issue list --label payments --state all --limit 1000 --json number --jq length   # قبل
gh label edit payments --name checkout --color 0E8A16
gh issue list --label checkout --state all --limit 1000 --json number --jq length   # بعد: نفس الرقم
~~~

~~~text gh label edit payments --name checkout --color 0E8A16
✓ Label "payments" updated in ahmed/shop
~~~

كل issue بتشاور على الـ label نفسها مش على اسمها، فتغيير الاسم بيبان عند الكل فورًا.

خد بالك من اللي مكتوب بالاسم القديم برا GitHub: workflow فيه [[if: contains(... 'payments')]]، أو قالب issue. [[git grep payments .github]].` },
            { lvl: 'تحدي', t: R`اكتب [[issues-import.sh]]: ياخد ملف TSV (عنوان، label، وصف) ويفتح issue لكل سطر، والتشغيلة التانية متكررش حاجة.`, done: R`أول مرة بيقول كام جديد، وتاني مرة [[new: 0]]، وسطر من غير label أو وصف بيعدّي.`, sol: R`~~~bash issues-import.sh
#!/usr/bin/env bash
# bash issues-import.sh tasks.tsv: title <TAB> label <TAB> body. A title that already exists (open or closed) is skipped.
set -euo pipefail
file=$__{1:?tasks.tsv}; have=$(gh issue list --state all --limit 1000 --json title --jq '.[].title'); new=0 old=0
while IFS=$'\t' read -r title label body || [ -n "$title" ]; do
  title=$__{title%$'\r'}; [ -n "$title" ] || continue
  if printf '%s\n' "$have" | grep -qixF -- "$title"; then old=$((old + 1)); continue; fi
  args=(--title "$title" --body "$__{body:-}"); [ -z "$label" ] || args+=(--label "$label")
  gh issue create "$__{args[@]}" < /dev/null 2> /dev/null; have+=$'\n'$title; new=$((new + 1))
done < "$file"
echo "new: $new, already there: $old"
~~~

~~~text أول مرة (تلات سطور، واحد منهم موجود أصلًا)
http://github.localhost/ahmed/shop/issues/4
http://github.localhost/ahmed/shop/issues/5
new: 2, already there: 1
~~~

~~~text تاني مرة
new: 0, already there: 3
~~~

- **[[--state all]]:** لو فحصت المفتوح بس، أي issue خلصت واتقفلت هتتفتح من جديد.
- **[[< /dev/null]]:** جوه [[while read]] أي أمر بيقرا من الـ stdin بياكل باقي الملف، فالحلقة بتقف بعد أول سطر. دي من أشهر مشاكل bash.
- **[[grep -qixF]]:** السطر كله ([[-x]])، وحرفي مش نمط ([[-F]])، ومن غير فرق كبير وصغير ([[-i]]).
- **[[$__{title%$'\r'}]]:** ملف متسيّف من Excel على ويندوز بيبقى في آخر كل سطر فيه [[\r]].

الحد: العنوان هو الهوية. غيّرت العنوان في الملف؟ هيتفتح واحد جديد.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`mkdir bin; printf '%s\n' '#!/usr/bin/env bash' 'if [ "$2" = list ]; then cat have.txt; else shift 2; while [ $# -gt 0 ]; do [ "$1" = --title ] && echo "$2" >> have.txt; shift; done; echo "created"; fi' > bin/gh; chmod +x bin/gh; PATH="$PWD/bin:$PATH"; echo 'README: how to run the shop' > have.txt
cat > imp.sh <<'X'
#!/usr/bin/env bash
# bash issues-import.sh tasks.tsv: title <TAB> label <TAB> body. A title that already exists (open or closed) is skipped.
set -euo pipefail
file=$__{1:?tasks.tsv}; have=$(gh issue list --state all --limit 1000 --json title --jq '.[].title'); new=0 old=0
while IFS=$'\t' read -r title label body || [ -n "$title" ]; do
  title=$__{title%$'\r'}; [ -n "$title" ] || continue
  if printf '%s\n' "$have" | grep -qixF -- "$title"; then old=$((old + 1)); continue; fi
  args=(--title "$title" --body "$__{body:-}"); [ -z "$label" ] || args+=(--label "$label")
  gh issue create "$__{args[@]}" < /dev/null 2> /dev/null; have+=$'\n'$title; new=$((new + 1))
done < "$file"
echo "new: $new, already there: $old"
X
printf 'Coupon field\tbug\tbody\nREADME: how to run the shop\tdocs\t\nDark mode\n' > tasks.tsv
bash imp.sh tasks.tsv | tail -1; bash imp.sh tasks.tsv | tail -1; wc -l < have.txt | tr -d ' '`, expect: [R`new: 2, already there: 1`, R`new: 0, already there: 3`, R`3`] },
          ],
        },
        {
          cmd: "gh pr checks و ready و update-branch",
          title: "الـ PR بتاعك من draft لحد الدمج: فحوصات، وتحديث، وتعارض، ورجوع",
          learn: R`تمشي الـ PR بتاعك خطوة خطوة من الترمنال: draft، ومراجعين، وفحوصات، وتحديث من main، ودمج، وتقرا سبب رفض الدمج من حقل واحد، وترجّع PR اندمج غلط.`,
          out: R`[[gh pr checks]] كله أخضر، و [[gh pr merge --squash --delete-branch]] دمج ومسح الفرع ورجّعك على main محدّث.`,
          desc: R`الدرس الأولاني «gh pr» كان الدورة الأساسية: اعمل، واعرض، وادمج. هنا الحالات اللي بتقابلك كل يوم: لسه بشتغل عليه، و CI أحمر، و main سبقني، وتعارض، ودمج مرفوض.

كل الأوامر من غير رقم بتشتغل على الـ PR بتاع الفرع اللي انت واقف عليه.`,
          example: R`gh pr create --draft --fill
gh pr ready
gh pr edit --add-reviewer sara --add-label bug
gh pr checks --watch
gh pr update-branch
gh pr merge --squash --delete-branch
gh pr revert 4
gh pr close 5 --comment 'Fixed forward instead.'`,
          lines: [
            R`افتحه بدري كـ draft: الـ CI بيشتغل، ومحدش بيدمجه بالغلط.`,
            R`خلصت: جاهز للمراجعة، والمراجعين بيوصلهم إشعار.`,
            R`اطلب مراجعة من سارة، وزوّد label.`,
            R`استنى الفحوصات لحد ما تخلص.`,
            R`هات آخر main جوه فرع الـ PR، على السيرفر.`,
            R`ادمجه commit واحد وامسح الفرع من المكانين.`,
            R`افتح PR جديد بيعكس PR رقم ٤.`,
            R`اقفل من غير دمج، ومعاه السبب.`,
          ],
          try: R`على ريبو التدريب: فرع جديد وتعديل في README، وافتحه draft، وبعدين ready، واستنى الفحوصات، وادمجه squash. كله من غير متصفح.`,
          sol: R`~~~bash
git switch -c docs/hours
echo 'Open 9 to 5.' >> README.md
git commit -am 'docs: opening hours'
git push -u origin docs/hours
gh pr create --draft --fill
gh pr ready
gh pr checks --watch
gh pr merge --squash --delete-branch
git log --oneline -2
~~~

لو [[gh pr checks]] قال [[no checks reported]] في أول ثواني، ده عادي: GitHub لسه بيبدأ الـ workflow. استنى وكرّر.`,
          teach: R`## ١. افتحه بدري: draft

~~~bash
git push -u origin fix/coupon
gh pr create --draft --title 'Fix: coupon changes the total' --body 'Closes #1' --reviewer sara --label bug
~~~

| الخيار | بيعمل إيه |
|---|---|
| [[--fill]] | commit واحد: عنوانه ووصفه. أكتر: اسم الفرع عنوان، والـ commits نقط في الوصف |
| [[--fill-first]] و [[--fill-verbose]] | أول commit بس، أو الـ commits بوصفها الكامل |
| [[--draft]] | لسه مش جاهز: مينفعش يندمج |
| [[--base v1]] | ادخل فرع غير الأساسي |
| [[--reviewer sara,mona]] و [[--assignee @me]] | اطلب مراجعة من مين، والـ PR مسؤولية مين |
| [[--template FILE]] و [[--body-file FILE]] | الوصف من ملف |
| [[--attach shot.png]] | صورة في الوصف |
| [[--dry-run]] | وريني هتعمل إيه |
| [[--web]] | كمّل في المتصفح |

### التلات رفضات المشهورة

| الرسالة | السبب | الحل |
|---|---|---|
| [[you must first push the current branch to a remote]] | الفرع على جهازك بس | [[git push -u origin HEAD]] |
| [[No commits between main and fix/coupon]] | مفيش فرق: نسيت الـ commit أو الـ push | [[git log origin/main..]] |
| [[a pull request for branch ... already exists]] | فيه واحد مفتوح، والرابط تحتها | مش محتاج واحد جديد: [[git push]] بيحدّثه |

---

## ٢. شوفه وعدّله

~~~text gh pr view
Fix: coupon changes the total ahmed/shop#4
Draft • ahmed (Ahmed) wants to merge 1 commit into main from fix/coupon • less than a minute ago
+4 -1 • No checks
Reviewers: sara (Sara) (Requested)
Labels: bug


  Closes #1


View this pull request on GitHub: http://github.localhost/ahmed/shop/pull/4
~~~

~~~text gh pr status
Current branch
  #4  Fix: coupon changes the total [fix/coupon]

Created by you
  #4  Fix: coupon changes the total [fix/coupon]

Requesting a code review from you
  You have no pull requests to review
~~~

[[gh pr status]] بيجاوب على سؤال الصبح: فرعي ده ليه PR؟ أنا فاتح إيه؟ ومين مستنيني؟

| الأمر | بيعمل إيه |
|---|---|
| [[gh pr edit --title 'fix: SAVE10 changes the cart total']] | عنوان جديد. وزيه [[--body]] |
| [[gh pr edit --add-reviewer mona --add-label 'help wanted']] | اطلب مراجعة، وحط label |
| [[gh pr edit --base main]] | غيّر الفرع اللي داخل فيه، من غير ما تقفل وتفتح |
| [[gh pr comment --body 'Ready: one test still missing.']] | تعليق عادي في المحادثة. [[--edit-last]] يصلّح آخر واحد كتبته |
| [[gh pr ready]] | من draft لجاهز، وبيوصل للمراجعين |
| [[gh pr ready --undo]] | رجّعه draft: لقيت إن لسه فيه شغل، فمحدش يراجع دلوقتي |

---

## ٣. الفحوصات

~~~text gh pr checks   (رقم الخروج 8)
Some checks are still pending
0 cancelled, 0 failing, 1 successful, 0 skipped, and 1 pending checks

   NAME                    DESCRIPTION  ELAPSED  URL
*  ci/test (pull_request)                        http://github.localhost/ahmed/shop/actions/runs/71/job/711
✓  ci/lint (pull_request)               36s      http://github.localhost/ahmed/shop/actions/runs/71/job/712
~~~

~~~text وبعد دقيقة (رقم الخروج 1)
Some checks were not successful
0 cancelled, 1 failing, 1 successful, 0 skipped, and 0 pending checks

   NAME                    DESCRIPTION  ELAPSED  URL
X  ci/test (pull_request)                        http://github.localhost/ahmed/shop/actions/runs/71/job/711
✓  ci/lint (pull_request)               36s      http://github.localhost/ahmed/shop/actions/runs/71/job/712
~~~

| رقم الخروج | معناه |
|---|---|
| 0 | كل الفحوصات خلصت ونجحت، أو اتخطت |
| 1 | فيه فحص وقع، أو مفيش فحوصات أصلًا |
| 8 | فيه فحص لسه مخلصش، ومفيش حاجة وقعت لحد دلوقتي |

| الخيار | بيعمل إيه |
|---|---|
| [[--watch]] | يفضل يحدّث لحد ما يخلصوا. [[--interval 20]] كل كام ثانية |
| [[--fail-fast]] | مع [[--watch]]: اقف مع أول أحمر |
| [[--required]] | الفحوصات اللي الدمج واقف عليها بس. الباقي ممكن يقع وتدمج |
| [[--web]] | افتح صفحة الفحوصات في المتصفح، لما تحتاج اللوج كله |

وقع ليه؟ رقم الـ run في آخر الرابط: [[gh run view RUN --log-failed]]، وده درس «gh run».

---

## ٤. main سبقك

منى دمجت حاجة وانت شغال. فرعك متأخر:

~~~text gh pr update-branch
✓ PR branch updated
~~~

بيحصل **على السيرفر**، فعندك لسه قديم:

~~~text git pull; git log --oneline --graph -5
*   7a854e5 Merge branch 'main' into fix/coupon
|\
| * 78b1de5 docs: license
* | 5e1c524 test: SAVE10 takes 10% off
* | f4b30ca fix: apply SAVE10 to the total
|/
~~~

عمل merge commit. عايز تاريخ خط واحد؟ [[gh pr update-branch --rebase]]، بس ده بيكتب الفرع من جديد، فعندك لازم [[git fetch]] وبعدها [[git reset --keep @{u}]].

مش لازم تحدّث كل PR متأخر. حدّثه لو الريبو بيشترط ده، أو لو main فيها حاجة شغلك بيعتمد عليها.

### وفيه تعارض

~~~text gh pr update-branch   (رقم الخروج 1)
X Cannot update PR branch due to conflicts
~~~

~~~text gh pr merge --squash
X Pull request ahmed/shop#4 is not mergeable: the merge commit cannot be cleanly created.
To have the pull request merged after all the requirements have been met, add the $__bt--auto$__bt flag.
Run the following to resolve the merge conflicts locally:
  gh pr checkout 4 && git fetch origin main && git merge origin/main
~~~

الرسالة فيها الحل مكتوب:

~~~text git fetch -q; git merge origin/main
Auto-merging src/shipping.js
CONFLICT (content): Merge conflict in src/shipping.js
Automatic merge failed; fix conflicts and then commit the result.
~~~

حل الملف، و [[git add]] و [[git commit]] و [[git push]]، والـ PR يتحدّث لوحده.

---

## ٥. الدمج مرفوض ليه؟ حقل واحد بيجاوب

~~~bash
gh pr view --json mergeStateStatus,reviewDecision,mergeable
~~~

| [[mergeStateStatus]] | يعني | تعمل إيه |
|---|---|---|
| [[CLEAN]] | جاهز | ادمج |
| [[DRAFT]] | لسه draft | [[gh pr ready]] |
| [[DIRTY]] | تعارض | القسم اللي فوق |
| [[BEHIND]] | الريبو بيشترط آخر main | [[gh pr update-branch]] |
| [[UNSTABLE]] | فحص مش إجباري واقع أو لسه شغال | ينفع يندمج، بس بص الأول |
| [[BLOCKED]] | ناقص موافقة أو فحص إجباري | [[reviewDecision]] و [[gh pr checks --required]] |
| [[UNKNOWN]] | GitHub لسه بيحسب | استنى ثانيتين وكرّر |

---

## ٦. ادمج

~~~text gh pr merge --squash --delete-branch
✓ Squashed and merged pull request ahmed/shop#4 (fix: SAVE10 changes the cart total)
From http://github.localhost/ahmed/shop
 * branch            main       -> FETCH_HEAD
   78b1de5..8d81efa  main       -> origin/main
Updating 751f0a5..8d81efa
Fast-forward
 LICENSE           | 1 +
 src/cart.js       | 5 ++++-
 test/cart.test.js | 1 +
 3 files changed, 6 insertions(+), 1 deletion(-)
 create mode 100644 LICENSE
✓ Deleted local branch fix/coupon and switched to branch main
✓ Deleted remote branch fix/coupon
~~~

تلات حاجات في أمر: دمج هناك، وتنزيل main عندك، ومسح الفرع من المكانين.

| الخيار | بيعمل إيه |
|---|---|
| [[--squash]] أو [[--merge]] أو [[--rebase]] | لازم تختار واحد في سكربت |
| [[--subject]] و [[--body]] | رسالة الـ commit |
| [[--auto]] | ادمج لوحدك لما الشروط تكمل. [[--disable-auto]] يلغيها |
| [[--match-head-commit SHA]] | ادمج بس لو آخر commit هو ده |
| [[--admin]] | اتخطى الشروط. للطوارئ، وبيتسجّل باسمك |

الـ PR كان مكتوب فيه [[Closes #1]]، والـ issue اتقفلت معاه:

~~~text gh issue view 1 --json state,stateReason
CLOSED COMPLETED
~~~

---

## ٧. اندمج وطلع غلط

~~~text gh pr revert 4 --body 'SAVE10 was applied to sale items too.'
http://github.localhost/ahmed/shop/pull/5
~~~

**مبيرجّعش حاجة لوحده**: بيفتح PR جديد بالعكس، يتراجع ويتفحص ويندمج زي أي واحد. ده مقصود، الرجوع تغيير هو كمان.

~~~text gh pr close 5 --comment 'Fixed forward instead.'
✓ Closed pull request ahmed/shop#5 (Revert "fix: SAVE10 changes the cart total")
~~~

[[gh pr reopen 5]] بيفتحه تاني، بشرط الفرع يكون لسه موجود. مسحت الفرع؟ زرار «Restore branch» في صفحته الأول.

---

## الخلاصة

- draft بدري، وبعدين [[ready]].
- [[gh pr checks --watch]] ورقم الخروج: 0 و 1 و 8.
- رفض الدمج؟ [[mergeStateStatus]] قبل أي تخمين.
- [[revert]] بيفتح PR، مش بيمسح تاريخ.`,
          deep: {
            why: R`الوقت في الـ PR بيضيع في الانتظار والتنقّل: أفتح الصفحة، أشوف الـ CI، أرجع للكود. لما الحالة كلها في أمر ورقم خروج، تقدر تقول «استنى وادمج» وتروح تعمل حاجة تانية.`,
            how: R`الـ PR مش جزء من git. هو سجل على GitHub فيه فرعين ورقم وحالة. الفحوصات متسجّلة على **الـ commit** مش على الـ PR، فكل push بيبدأ من صفر. و GitHub بيجرّب الدمج لوحده في الخلفية ويحفظ النتيجة في [[mergeable]]، وعشان كده أول ثانية بعد push بتلاقيها [[UNKNOWN]].`,
            when: R`[[--auto]] لما الريبو عليه شروط: بتدوس وتمشي. ومن غير شروط [[--auto]] بيدمج فورًا، فاستنى بإيدك بـ [[gh pr checks --watch && gh pr merge --squash]].`,
            mistakes: R`تدمج والفحوصات لسه بتبدأ: [[gh pr checks]] من غير فحوصات بيرجّع 1 مش 0، فمتتجاهلش الرقم. وتعمل [[update-branch]] وتكمّل شغل من غير [[git pull]]. وتستخدم [[--admin]] عشان مستعجل. وتقفل PR وتفتح غيره عشان تغيّر العنوان.`,
          },
          ref: [
            { t: "GitHub CLI manual: gh pr", url: "https://cli.github.com/manual/gh_pr" },
            { t: "GitHub CLI manual: gh pr checks", url: "https://cli.github.com/manual/gh_pr_checks" },
            { t: "GitHub GraphQL: MergeStateStatus", url: "https://docs.github.com/en/graphql/reference/enums#mergestatestatus" },
            { t: "GitHub Docs: Reverting a pull request", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/reverting-a-pull-request" },
          ],
          pre: [{ to: "git/gh pr", why: R`create و checkout و merge` }, { to: "git/الـ conflicts", why: R`حل التعارض` }],
          practice: [
            { lvl: 'سريع', t: R`[[gh pr checks]] في سكربت رجّع 8 مرة، و 1 مرة، و 0 مرة. قول معنى كل رقم، وليه السطر ده خطر: [[gh pr checks || true; gh pr merge --squash]].`, done: R`تقدر تقول هيدمج في أنهي حالة من التلاتة.`, sol: R`- **0** كله أخضر، و **1** فيه أحمر أو مفيش فحوصات، و **8** لسه شغال.
- السطر هيدمج في **التلاتة**. [[|| true]] بيرمي الرقم، والفاصلة المنقوطة بتكمّل مهما حصل.

الصح:

~~~bash
gh pr checks --watch --fail-fast && gh pr merge --squash --delete-branch
~~~

[[&&]] معناها «بس لو اللي قبلها رجّع صفر».` },
            { lvl: 'تطبيق', t: R`افتح draft لفرع فيه اختبار واقع عن قصد، واستنى الفحوصات، واقرا أنهي واحد وقع، وصلّحه بـ commit جديد، وخلّيه أخضر وجاهز.`, done: R`[[gh pr view --json isDraft,mergeStateStatus]] بيطبع [[false]] و [[CLEAN]].`, sol: R`~~~bash
git switch -c fix/coupon
# عدّل src/cart.js وسيب الاختبار الجديد واقع
git commit -am 'fix: apply SAVE10 to the total' && git push -u origin fix/coupon
gh pr create --draft --fill
gh pr checks --watch --fail-fast; echo "code $?"
gh pr view --json statusCheckRollup --jq '.statusCheckRollup[] | select(.conclusion == "FAILURE") | .name'
# صلّح، وبعدين
git commit -am 'test: SAVE10 takes 10% off' && git push
gh pr checks --watch && gh pr ready
gh pr view --json isDraft,mergeStateStatus
~~~

~~~text والحالة وهو واقع
{
  "checks": [
    "test: FAILURE",
    "lint: SUCCESS"
  ],
  "mergeStateStatus": "UNSTABLE",
  "reviewDecision": ""
}
~~~

الـ push الجديد بيشغّل الفحوصات من الأول. النتيجة القديمة بتاعة الـ commit اللي فات.` },
            { lvl: 'تطبيق', t: R`حالة: [[gh pr merge --squash]] بيرفض، و [[gh pr update-branch]] كمان بيرفض. شخّص وصلّح لحد ما يندمج، من غير [[--admin]].`, done: R`[[gh pr view --json mergeable]] بقت [[MERGEABLE]]، والملف فيه القيمة اللي اتفقتوا عليها.`, sol: R`1. **اسأل الحالة:**

~~~text gh pr view --json mergeable,mergeStateStatus
{"mergeStateStatus":"DIRTY","mergeable":"CONFLICTING"}
~~~

[[DIRTY]]: تعارض. عشان كده [[update-branch]] رفض: السيرفر مبيحلّش تعارض.

2. **هاته عندك:** [[git fetch && git merge origin/main]]، و git يقولك أنهي ملف.
3. **افهم الاتنين قبل ما تختار.** هنا منى خلّت الحد ٦٠٠ وانت خليته ٤٥٠. ده قرار مش كود: اسأل.
4. **صلّح وارفع:** عدّل الملف، و [[git add]]، و [[git commit]]، و [[git push]].
5. **أكّد:** [[gh pr view --json mergeable --jq .mergeable]] بتطبع [[MERGEABLE]].

**رفضنا** زرار «Resolve conflicts» في الموقع لتعارض زي ده: مينفعش تشغّل الاختبارات قبل ما تحفظ.

الغلط الشائع: تقفل الـ PR وتفتح فرع جديد. بيضيّع المراجعة والتعليقات كلها.` },
            { lvl: 'تطبيق', t: R`PR رقم ٤ اندمج من ساعة وكسر الأسعار في الإنتاج. رجّع الوضع بأسرع طريقة سليمة، واشرح لزميل ليه معملتش [[git reset]] على main.`, done: R`PR مفتوح عنوانه [[Revert "..."]]، و [[gh pr diff]] بتاعه عكس الأصلي بالظبط.`, sol: R`~~~bash
gh pr revert 4 --body 'SAVE10 was applied to sale items too. Reverting until we agree on the rule.'
gh pr diff 5 | head
gh pr checks 5 --watch && gh pr merge 5 --squash --delete-branch
~~~

~~~text gh pr list

Showing 1 of 1 open pull request in ahmed/shop

ID  TITLE                                        BRANCH               CREATED AT
#5  Revert "fix: SAVE10 changes the cart total"  revert-4-fix/coupon  less than a minute ago
~~~

ليه مش [[git reset --hard]] وبعده push force على main؟ كل واحد عنده main القديمة هيرجّع الـ commit في أول push، والسيرفر اللي بينشر ممكن يكون بيقارن الهاشات. الـ revert commit جديد: كله بيسحبه عادي.

لما تصلّح المشكلة الحقيقية: **ارجع الـ revert** الأول (PR يعكس العكس) وبعدين زوّد الإصلاح. لو دمجت الفرع القديم تاني، git هيقول «مدموج قبل كده» ومش هيجيب حاجة. ده متشرّح في وحدة «الدمج المتقدم».` },
            { lvl: 'تحدي', t: R`اكتب سطر واحد بيطبع جدول بكل PRs المفتوحة: الرقم، والحالة ([[mergeStateStatus]])، وعدد الفحوصات الواقعة، والعنوان. الواقع فوق.`, done: R`بتشغّله في أي ريبو، ومبيقعش على PR مالوش فحوصات.`, sol: R`~~~bash
gh pr list --json number,title,mergeStateStatus,statusCheckRollup --jq '
  map(. + {bad: [.statusCheckRollup[]? | select(.conclusion == "FAILURE")] | length})
  | sort_by(-.bad) | .[] | [.number, .mergeStateStatus, .bad, .title] | @tsv'
~~~

~~~text الناتج
4	UNSTABLE	1	feat: round the total
5	CLEAN	0	docs: hours
~~~

- [[.[]?]] بعلامة الاستفهام: لو القيمة null عدّيها بدل ما توقف.
- [[sort_by(-.bad)]] السالب بيقلب الترتيب.

احفظه بـ [[gh alias]] وسمّيه [[prs]]. لو الريبو فيه مئات، الحقول دي تقيلة: زوّد [[--limit 20]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`], sh: R`bash`, run: R`gh pr checks --help | grep -o '8: Checks pending'
gh pr merge --help | grep -oE -- '--match-head-commit SHA'
cat > pr.json <<'X'
[{"number":4,"title":"a","mergeStateStatus":"CLEAN","statusCheckRollup":[{"conclusion":"SUCCESS"}]},{"number":7,"title":"b","mergeStateStatus":"UNSTABLE","statusCheckRollup":[{"conclusion":"FAILURE"}]},{"number":9,"title":"c","mergeStateStatus":"DRAFT","statusCheckRollup":null}]
X
jq -r 'map(. + {bad: ([.statusCheckRollup[]? | select(.conclusion == "FAILURE")] | length)}) | sort_by(-.bad) | .[] | [.number, .mergeStateStatus, .bad, .title] | @csv' pr.json | tr -d '\r'
check() { return 8; }; check || true; echo "thrown away=$?"; check && echo merge || echo "stopped"`, expect: [R`8: Checks pending`, R`--match-head-commit SHA`, R`7,"UNSTABLE",1,"b"`, R`4,"CLEAN",0,"a"`, R`9,"DRAFT",0,"c"`, R`thrown away=0`, R`stopped`] },
          ],
        },
        {
          cmd: "gh pr review و gh status",
          title: "راجع PR زميلك بجد: اقرا وشغّل واطلب تعديل ووافق",
          learn: R`تعرف مين مستني مراجعتك في كل الريبوهات، وتشغّل كود الـ PR عندك قبل ما توافق، وتطلب تعديل بكلام واضح، وتدمج النسخة اللي جربتها بالظبط.`,
          out: R`لقيت إن طلب بـ ٥٠٠ جنيه بقى يدفع شحن، وطلبت تعديل، واتصلّح، ووافقت، واندمج.`,
          desc: R`المراجعة مش قراية الـ diff بس. أغلب المشاكل اللي بتعدّي بتبقى شكلها سليم، وبتبان لما تشغّل الكود بقيمة على الحد.

الدرس قصة واحدة: سارة فتحت PR، الفحوصات كلها خضرا، وفيه غلطة. هنلاقيها.`,
          example: R`gh status
gh pr diff 4 --name-only
gh pr diff 4
gh pr checkout 4
gh pr review 4 --request-changes --body 'shipping(500) was 0 and is now 40'
gh pr review 4 --approve
gh pr merge 4 --squash --auto`,
          lines: [
            R`كل اللي مستنيك في كل الريبوهات في شاشة واحدة.`,
            R`أنهي ملفات اتغيّرت: تعرف حجم المراجعة قبل ما تبدأ.`,
            R`الفرق كله بين الـ PR وفرع main، في الترمنال.`,
            R`نزّل فرع الـ PR عندك وشغّله.`,
            R`اطلب تعديل: الدمج بيتمنع لحد ما توافق (لو الريبو محمي).`,
            R`وافق باسمك. لو الريبو طالب موافقة، دي اللي بتفتح الدمج.`,
            R`اندمج لوحدك لما الفحوصات تكمل.`,
          ],
          try: R`خد أي PR مفتوح في مشروع open source صغير، ومن غير ما تكتب أي حاجة: اعرف ملفاته، واقرا الفرق، ونزّله عندك، وشغّل الاختبارات.`,
          sol: R`~~~bash
gh repo clone OWNER/REPO && cd REPO
gh pr list --limit 5
gh pr diff 123 --name-only
gh pr diff 123
gh pr checkout 123
# شغّل اختبارات المشروع: npm test أو pytest أو go test ./...
git switch -
~~~

[[gh pr checkout]] بيشتغل حتى لو الـ PR جاي من fork، ومبيكتبش أي حاجة على GitHub. التعليق والموافقة بس اللي بيظهروا للناس.

كود من حد متعرفوش؟ اقرا الفرق **قبل** ما تشغّل أي حاجة، وبالذات [[package.json]] والسكربتات.`,
          teach: R`## ١. مين مستنيني؟

~~~text gh status
Assigned Issues                                      │ Assigned Pull Requests
ahmed/shop#3  README: how to run the shop            │ Nothing here ^_^
                                                     │
Review Requests                                      │ Mentions
ahmed/shop#4  Shipping note on the cart page         │ Nothing here ^_^
                                                     │
Repository Activity
Nothing here ^_^
~~~

في كل الريبوهات، مش الريبو ده بس: اللي عليك، واللي مطلوب منك تراجعه، واللي حد ذكرك فيه. [[gh status -o ORG]] لمؤسسة واحدة، و [[-e OWNER/REPO]] يستبعد ريبو زحمة.

~~~text gh search prs --review-requested=@me --state=open

Showing 1 of 1 pull requests

REPO        ID  TITLE                           LABELS  UPDATED
ahmed/shop  #4  Shipping note on the cart page          about 50 minutes ago
~~~

وفي الريبو ده بس: [[gh pr list --search 'review-requested:@me']].

---

## ٢. خد فكرة قبل ما تقرا

~~~text gh pr view 4
Shipping note on the cart page ahmed/shop#4
Open • sara (Sara) wants to merge 2 commits into main from feat/shipping • about 50 minutes ago
+7 -2 • ✓ Checks passing
Reviewers: ahmed (Ahmed) (Requested)


  Closes #2


View this pull request on GitHub: http://github.localhost/ahmed/shop/pull/4
~~~

~~~text gh pr diff 4 --name-only
README.md
src/shipping.js
~~~

[[+7 -2]] وملفين. PR فيه ٤٠ ملف محتاج طريقة تانية: اطلب منه يتقسم، أو راجعه commit بـ commit: [[gh pr view 4 --json commits --jq '.commits[] | .oid[0:7] + " " + .messageHeadline']].

---

## ٣. اقرا الفرق

~~~text gh pr diff 4
diff --git a/README.md b/README.md
index fef0972..772d1e4 100644
--- a/README.md
+++ b/README.md
@@ -1,3 +1,7 @@
 # shop

 Small online shop. Run the tests with $__btnode --test$__bt.
+
+## Shipping
+
+Free over 500 EGP.
diff --git a/src/shipping.js b/src/shipping.js
index 9d2cdea..293cca6 100644
--- a/src/shipping.js
+++ b/src/shipping.js
@@ -1,2 +1,3 @@
-const shipping = total => total >= 500 ? 0 : 40;
-module.exports = { shipping };
+const shipping = total => total > 500 ? 0 : 40;
+const note = total => shipping(total) ? "Shipping: 40 EGP" : "Free shipping";
+module.exports = { shipping, note };
~~~

كل الفحوصات خضرا، والكود شكله سليم. فيه سطر واحد اتغيّر فيه حرف: [[>= 500]] بقت [[> 500]].

| الخيار | بيعمل إيه |
|---|---|
| [[--name-only]] | أسامي الملفات بس |
| [[--patch]] | كـ commits منفصلة، بالأسامي والتواريخ. ينفع مع [[git am]] |
| [[--exclude '*.lock']] | سيب الملفات المولّدة |
| [[--color never]] | من غير ألوان، لما الناتج رايح لملف أو لبرنامج تاني |

قراية أحسن: [[gh pr checkout 4]] وبعدها [[git diff -w main...]]، وكل أدوات git بقت معاك.

---

## ٤. شغّله

~~~text gh pr checkout 4; git log --oneline main..
From http://github.localhost/ahmed/shop
 * [new branch]      feat/shipping -> origin/feat/shipping
Switched to a new branch 'feat/shipping'
branch 'feat/shipping' set up to track 'origin/feat/shipping'.
86eb898 docs: shipping
9863be6 feat: shipping note on the cart page
~~~

جرّب **القيمة اللي على الحد**، مش قيمة عادية:

~~~text على فرع الـ PR
40 Shipping: 40 EGP
~~~

~~~text وعلى main
0
~~~

طلب بـ ٥٠٠ بالظبط كان شحنه مجاني وبقى بـ ٤٠. مفيش اختبار على ٥٠٠، عشان كده الـ CI أخضر. **الأخضر معناه إن الاختبارات الموجودة نجحت، مش إن الكود صح.**

---

## ٥. ابعت المراجعة

~~~bash
gh pr review 4 --request-changes --body 'shipping(500) was 0 and is now 40: the condition changed from >= to >. Please keep >=.'
~~~

| الأمر | معناه | بيمنع الدمج؟ |
|---|---|---|
| [[--request-changes]] | لازم يتصلّح | أيوه، لو الريبو محمي |
| [[--comment]] | ملحوظة | لأ |
| [[--approve]] | موافق | لأ، وبيفتح الطريق |

الأولين لازم معاهم [[--body]]. والتعليق على سطر بعينه من الموقع (Files changed) أسهل.

**تعليق مفيد = القيمة، وكان إيه، وبقى إيه، والمطلوب.** «فيه مشكلة في الشحن» بيخلي زميلك يدوّر من الأول.

مينفعش تراجع نفسك:

~~~text سارة بتحاول توافق على الـ PR بتاعها (رقم الخروج 1)
failed to create review: GraphQL: Review Can not approve your own pull request (addPullRequestReview)
~~~

دلوقتي الدمج مقفول:

~~~text gh pr view 4 --json reviewDecision,mergeStateStatus ...
{
  "mergeStateStatus": "BLOCKED",
  "reviewDecision": "CHANGES_REQUESTED",
  "reviews": [
    "ahmed: COMMENTED"
  ]
}
~~~

لاحظ: أنا علّقت بعد ما طلبت تعديل، و [[latestReviews]] بيوري التعليق، بس [[reviewDecision]] لسه [[CHANGES_REQUESTED]]. التعليق مبيلغيش الطلب: لازم [[--approve]].

---

## ٦. صلّحت. راجع الجديد بس

~~~text gh pr checkout 4   (تاني مرة)
From http://github.localhost/ahmed/shop
   86eb898..847ac4d  feat/shipping -> origin/feat/shipping
Switched to branch 'feat/shipping'
Your branch is behind 'origin/feat/shipping' by 1 commit, and can be fast-forwarded.
  (use "git pull" to update your local branch)
Updating 86eb898..847ac4d
Fast-forward
 src/shipping.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
847ac4d fix: 500 exactly is free
86eb898 docs: shipping
9863be6 feat: shipping note on the cart page
~~~

~~~text git diff HEAD~1
diff --git a/src/shipping.js b/src/shipping.js
index 293cca6..a09bb62 100644
--- a/src/shipping.js
+++ b/src/shipping.js
@@ -1,3 +1,3 @@
-const shipping = total => total > 500 ? 0 : 40;
+const shipping = total => total >= 500 ? 0 : 40;
 const note = total => shipping(total) ? "Shipping: 40 EGP" : "Free shipping";
~~~

بعد [[checkout]] التاني، [[ORIG_HEAD]] بيشاور على المكان اللي كنت واقف فيه: [[git diff ORIG_HEAD..]] هو «إيه اللي اتغيّر من آخر مرة راجعت»، لو commit أو خمسة.

~~~bash
gh pr review 4 --approve --body 'Checked 500 and 499 locally.'
~~~

---

## ٧. ادمج اللي جربته

~~~text gh pr merge 4 --squash   (فحص لسه شغال، رقم الخروج 1)
X Pull request ahmed/shop#4 is not mergeable: the base branch policy prohibits the merge.
To have the pull request merged after all the requirements have been met, add the $__bt--auto$__bt flag.
To use administrator privileges to immediately merge the pull request, add the $__bt--admin$__bt flag.
~~~

~~~text gh pr merge 4 --squash --auto
✓ Pull request ahmed/shop#4 will be automatically merged via squash when all requirements are met
~~~

[[--auto]] بيحفظ طلبك، و GitHub بيدمج لوحده لما الشروط تكمل. لو ندمت: [[--disable-auto]].

وبين ما وافقت وما دمجت، ممكن حد يرفع commit جديد. ده بيمنعها:

~~~bash
gh pr merge 4 --squash --delete-branch --match-head-commit "$(git rev-parse HEAD)"
~~~

(وانت واقف على الفرع بعد المراجعة.) لو آخر commit في الـ PR مش هو ده، الدمج بيترفض.

---

## الخلاصة

- الصبح: [[gh status]].
- الترتيب: الملفات، والفرق، وبعدين شغّل القيم اللي على الحدود.
- الطلب فيه قيمة وقبل وبعد.
- وافقت؟ ادمج بنفس الهاش.`,
          deep: {
            why: R`أغلب الفرق عندها مراجعة على الورق: حد بيدوس Approve بعد ما يبص دقيقتين. المراجعة اللي بتمسك حاجة هي اللي اتشغّل فيها الكود، والأمرين دول ([[checkout]] وتجربة) بياخدوا نص دقيقة.`,
            how: R`المراجعة متسجّلة باسم وحالة ووقت، ومربوطة بالـ commit اللي كان آخر واحد ساعتها. GitHub بياخد آخر حالة لكل شخص ويطلع [[reviewDecision]]. ولو الريبو فيه قاعدة [[dismiss stale reviews]]، أي push جديد بيلغي الموافقات القديمة، وده بيقفل ثغرة «وافقت، وبعدها اتغيّر الكود»، واللي راجع لازم يبص تاني على الجديد.`,
            when: R`PR صغير: الفرق والتجربة في قعدة واحدة. كبير: [[review.sh]] (التمرين الأخير) يقولك الأول لو الاختبارات بتنجح بعد الدمج مع main، وبعدين اقرا.`,
            mistakes: R`توافق عشان الـ CI أخضر. وتكتب [[--comment]] وانت قصدك تمنع الدمج. وتراجع على فرعك من غير ما ترجع، فتكمّل شغلك على فرع زميلك: [[git switch -]]. وتكتب رأي شخصي كإنه طلب إجباري: قول «اقتراح» لو ده اقتراح.`,
          },
          ref: [
            { t: "GitHub CLI manual: gh pr review", url: "https://cli.github.com/manual/gh_pr_review" },
            { t: "GitHub CLI manual: gh status", url: "https://cli.github.com/manual/gh_status" },
            { t: "GitHub Docs: About pull request reviews", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews" },
            { t: "GitHub Docs: Automatically merging a pull request", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/automatically-merging-a-pull-request" },
          ],
          pre: [{ to: "git/gh pr checks و ready و update-branch", why: R`نفس الـ PR من ناحية صاحبه` }],
          practice: [
            { lvl: 'سريع', t: R`اختار: [[--comment]] ولا [[--request-changes]] ولا [[--approve]]؟ (١) اسم متغيّر ممكن يبقى أوضح. (٢) الـ endpoint الجديد مفيهوش فحص صلاحيات. (٣) مش فاهم ليه السطر ده موجود. (٤) كله تمام بس فيه غلطة إملائية في تعليق.`, done: R`أربع اختيارات، وسبب لكل واحد.`, sol: R`1. **[[--approve]] مع الاقتراح مكتوب.** مش سبب توقف حد.
2. **[[--request-changes]].** ثغرة: لازم الدمج يتمنع.
3. **[[--comment]] بسؤال.** لسه مش عارف هي مشكلة ولا لأ.
4. **[[--approve]]** وقوله عليها. جولة مراجعة كاملة عشان حرف بتكلّف أكتر من الحرف.

القاعدة: امنع الدمج بس لو ندمك بعد الدمج أكيد.` },
            { lvl: 'سريع', t: R`الـ PR ده فحوصاته خضرا: [[const total = items => items.reduce((sum, i) => Math.round(sum + i.price), 0);]] والأصل كان [[sum + i.price * i.qty]]. من غير تشغيل: إيه الغلطتين؟ اكتب تعليق المراجعة.`, done: R`تعليقك فيه مثال بأرقام لكل غلطة.`, sol: R`1. **الكمية اختفت:** صنف بـ ١٠ وكميته ٢ كان ٢٠ وبقى ١٠.
2. **التقريب جوه الـ loop:** بيقرّب بعد كل صنف، فالفروق بتتجمع. ٣ أصناف بـ 0.4: المجموع الصح 1.2 يعني 1، وهنا كل مرة بيترمي الـ 0.4 والناتج 0.

~~~text gh pr review 4 --request-changes --body '...'
total([{price: 10, qty: 2}]) was 20 and is now 10: "* i.qty" was dropped.
Also, rounding inside reduce adds up: three items at 0.4 give 0, not 1. Round once, after reduce.
~~~

~~~js الصح
const total = items => Math.round(items.reduce((sum, i) => sum + i.price * i.qty, 0));
~~~

والسؤال المهم: إزاي الفحوصات خضرا والكمية اختفت؟ يبقى مفيش اختبار بكمية غير ١. اطلب واحد مع الإصلاح.` },
            { lvl: 'تطبيق', t: R`على ريبو التدريب: اعمل الـ PR بتاع الشحن بنفسك (غيّر [[>=]] لـ [[>]])، ونزّله بـ [[gh pr checkout]]، واكتب الاختبار اللي كان هيمسك الغلطة.`, done: R`الاختبار بيقع على فرع الـ PR وبينجح على main.`, sol: R`~~~js test/shipping.test.js
const test = require('node:test'), assert = require('node:assert');
const { shipping } = require('../src/shipping');
for (const [total, want] of [[0, 40], [499, 40], [500, 0], [501, 0]]) {
  test('shipping(' + total + ')', () => assert.equal(shipping(total), want));
}
~~~

~~~text node --test على فرع الـ PR
ok 1 - shipping(0)
ok 2 - shipping(499)
not ok 3 - shipping(500)
ok 4 - shipping(501)
# pass 3
# fail 1
~~~

أي شرط فيه [[>]] أو [[<]] محتاج تلات قيم: قبل الحد، وعليه، وبعده. غلطة «واحد زيادة أو ناقص» بتبان على الحد بس.

زوّده للـ PR بدل ما تكتب تعليق؟ لو معاك صلاحية push على الفرع، [[git commit]] و [[git push]] من مكانك.` },
            { lvl: 'تطبيق', t: R`حالة: وافقت على PR، وبعد ساعة اندمج وفيه كود انت مشفتوش. إزاي حصل؟ واكتب تلات طرق تمنعه، واحدة منهم في إعدادات الريبو.`, done: R`تقدر تقول على كل طريقة بتحمي مين: انت بس، ولا كل الفريق.`, sol: R`**حصل إيه:** صاحب الـ PR رفع commit بعد موافقتك. الموافقة فضلت زي ما هي، والدمج خد آخر commit.

1. **في إيدك:** [[gh pr merge 4 --squash --match-head-commit SHA]] بالهاش اللي راجعته.
2. **في سكربت الفريق:** نفس الفكرة زي [[ship.sh]] في مشاريع الوحدة.
3. **لكل الريبو:** ruleset على main فيها «Dismiss stale pull request approvals when new commits are pushed». أي push بيلغي الموافقة.

التأكد بعد ما حصل:

~~~bash
gh pr view 4 --json reviews,commits --jq '{approved: [.reviews[] | select(.state == "APPROVED") | .submittedAt], last: .commits[-1].committedDate}'
~~~

لو [[last]] بعد [[approved]]، يبقى فيه كود دخل من غير مراجعة.` },
            { lvl: 'تحدي', t: R`اكتب [[review.sh]]: ياخد رقم PR، ويدمجه مع main في فولدر مؤقت لوحده، ويشغّل الاختبارات هناك، ويطبع النتيجة، وينضّف وراه. من غير ما يلمس فرعك ولا ملفاتك.`, done: R`شغّلته وعندك تعديلات متسيّفتش، وبعده [[git status]] و [[git worktree list]] زي ما كانوا.`, sol: R`~~~bash review.sh
#!/usr/bin/env bash
# bash review.sh NUMBER: the PR in a folder of its own, merged with the base, and the tests run there. Your branch is not touched.
set -euo pipefail
n=$__{1:?PR number}; dir=$(mktemp -d)/pr-$n
info=$(gh pr view "$n" --json baseRefName,author,title --jq '[.baseRefName, .author.login, .title] | join(" ")')
read -r base author title <<< "$info"
echo "#$n $title ($author)"; gh pr view "$n" --json files --jq '.files[] | "  \(.path) +\(.additions) -\(.deletions)"'
git fetch -q origin "$base" "pull/$n/head:refs/review/$n" --force
trap 'git worktree remove --force "$dir" 2> /dev/null; git update-ref -d "refs/review/$n"' EXIT
git worktree add -q --detach "$dir" "origin/$base"
git -C "$dir" merge -q --no-edit "refs/review/$n" > /dev/null 2>&1 || { echo "conflicts with $base:"; git -C "$dir" diff --name-only --diff-filter=U | sed 's/^/  /'; exit 1; }
if (cd "$dir" && sh -c "$__{TEST:-node --test}") > "$dir.log" 2>&1; then echo "tests: pass (merged with $base)"; else echo "tests: FAIL"; grep -E '^not ok|^ +(error|[0-9]+ !==)' "$dir.log" | head -5; exit 1; fi
~~~

~~~text bash review.sh 4   (رقم الخروج 1)
#4 feat: round the total (sara)
  src/cart.js +1 -1
tests: FAIL
not ok 1 - total
  error: '10 == 20'
~~~

~~~text bash review.sh 5
#5 docs: hours (sara)
  README.md +1 -0
tests: pass (merged with main)
~~~

- **[[git worktree]]** بيفتح فولدر تاني لنفس الريبو، ففرعك وتعديلاتك مكانهم. ده في وحدة الفروع.
- **الاختبار على نتيجة الدمج،** مش على الفرع لوحده. ممكن الفرع ينجح و main ينجح والاتنين مع بعض يقعوا.
- **[[pull/4/head]]** موجود على GitHub لكل PR حتى لو من fork.
- **[[trap ... EXIT]]** بينضّف حتى لو الاختبار وقع.

**أمان:** ده بيشغّل كود الـ PR على جهازك. لناس تعرفهم بس. لكود غريب: في container من غير أسرار.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > review.sh <<'X'
#!/usr/bin/env bash
# bash review.sh NUMBER: the PR in a folder of its own, merged with the base, and the tests run there. Your branch is not touched.
set -euo pipefail
n=$__{1:?PR number}; dir=$(mktemp -d)/pr-$n
info=$(gh pr view "$n" --json baseRefName,author,title --jq '[.baseRefName, .author.login, .title] | join(" ")')
read -r base author title <<< "$info"
echo "#$n $title ($author)"; gh pr view "$n" --json files --jq '.files[] | "  \(.path) +\(.additions) -\(.deletions)"'
git fetch -q origin "$base" "pull/$n/head:refs/review/$n" --force
trap 'git worktree remove --force "$dir" 2> /dev/null; git update-ref -d "refs/review/$n"' EXIT
git worktree add -q --detach "$dir" "origin/$base"
git -C "$dir" merge -q --no-edit "refs/review/$n" > /dev/null 2>&1 || { echo "conflicts with $base:"; git -C "$dir" diff --name-only --diff-filter=U | sed 's/^/  /'; exit 1; }
if (cd "$dir" && sh -c "$__{TEST:-node --test}") > "$dir.log" 2>&1; then echo "tests: pass (merged with $base)"; else echo "tests: FAIL"; grep -E '^not ok|^ +(error|[0-9]+ !==)' "$dir.log" | head -5; exit 1; fi
X
mkdir bin; printf '%s\n' '#!/usr/bin/env bash' 'case "$*" in *baseRefName*) echo "main sara round the total";; *) echo "  src/cart.js +1 -1";; esac' > bin/gh; chmod +x bin/gh; PATH="$PWD/bin:$PATH"
git init -q --bare -b main s.git; git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo 20 > total.txt; git add .; git commit -qm one; git remote add origin ../s.git; git push -q -u origin main
git switch -q -c x; echo 10 > total.txt; git commit -qam bad; git push -q origin x:refs/pull/4/head; git switch -q main; echo draft > mine.txt
TEST='test "$(cat total.txt)" = 20' bash ../review.sh 4; echo "code=$?"
TEST='test -f total.txt' bash ../review.sh 4 | tail -1
git status -s; git worktree list | wc -l | tr -d ' '; git for-each-ref refs/review | wc -l | tr -d ' '`, expect: [R`tests: FAIL`, R`code=1`, R`tests: pass (merged with main)`, R`?? mine.txt`] },
          ],
        },
        {
          cmd: "gh run",
          title: "الـ CI من الترمنال: مين وقع وليه، واستنى وأعد، و job معلّق",
          learn: R`تعرف سبب وقوع الـ CI في أمرين، وتستنى run وتكمّل بعده، وتعيد الواقع بس، وتتعامل مع job متعلّق، وتكتب حلقة انتظار مبتلفّش للأبد.`,
          out: R`[[gh run view --log-failed]] طبع السطر اللي الاختبار وقع فيه، من غير ما تفتح المتصفح.`,
          desc: R`كل مرة الـ workflow يشتغل ده اسمه **run**، وليه رقم. جواه **jobs**، وجوه كل job **steps**. [[gh run]] بيوريك التلات مستويات، واللوج بتاع اللي وقع بس.

كتابة الـ workflow نفسه في درس «git و GitHub Actions» وكورس GitHub Actions. هنا المتابعة.`,
          example: R`gh run list --branch main --limit 5
gh run view 7002
gh run view 7002 --log-failed
gh run watch 7002 --exit-status
gh run rerun 7002 --failed
gh run cancel 7004`,
          lines: [
            R`آخر ٥ على main، الأحدث فوق.`,
            R`ملخص: كل job وخطواته، والعلامة X على اللي وقع.`,
            R`اللوج بتاع الخطوات الواقعة بس.`,
            R`استنى لحد ما يخلص، ورقم الخروج 1 لو وقع.`,
            R`أعد الـ jobs الواقعة بس، مش كله.`,
            R`وقّف run لسه شغال أو معلّق. ده طلب، ومبيتنفّذش في نفس اللحظة.`,
          ],
          try: R`على ريبو التدريب: اكسر اختبار وارفع، واعرف من الترمنال أنهي job وأنهي خطوة والسبب، وصلّح وارفع واستنى الأخضر.`,
          sol: R`~~~bash
gh run list --limit 3                     # خد الرقم
gh run view RUN                           # أنهي job وأنهي خطوة
gh run view RUN --log-failed | tail -20   # السبب
# صلّح وارفع، وبعدها
gh run list --limit 1 --json databaseId --jq '.[0].databaseId'
gh run watch RUN --exit-status && echo GREEN
~~~

من غير رقم، [[gh run view]] و [[gh run watch]] بيسألوك تختار من قايمة. في سكربت لازم رقم.`,
          teach: R`## ١. القايمة

~~~text gh run list
STATUS  TITLE                          WORKFLOW  BRANCH      EVENT         ID    ELAPSED  AGE
✓       docs: hours                    ci        main        push          7003  1m12s    about 12 minutes ago
X       fix: SAVE10 changes the ca...  ci        fix/coupon  pull_request  7002  1m12s    about 35 minutes ago
✓       feat: free shipping over 500   ci        main        push          7001  1m12s    about 1 day ago
~~~

| العمود | معناه |
|---|---|
| [[STATUS]] | [[✓]] نجح، و [[X]] وقع أو اتلغى، و [[*]] شغال، و [[-]] اتخطى |
| [[EVENT]] | مين شغّله: [[push]] أو [[pull_request]] أو [[schedule]] أو [[workflow_dispatch]] |
| [[ID]] | الرقم اللي هتستخدمه في كل الأوامر |
| [[ELAPSED]] | خد قد إيه |

| الفلتر | مثال |
|---|---|
| الفرع | [[--branch main]] |
| الحالة | [[--status failure]]، و [[in_progress]]، و [[queued]] |
| الـ workflow | [[--workflow ci.yml]] |
| الـ commit | [[--commit "$(git rev-parse HEAD)"]] بالهاش **الكامل** |
| مين | [[--user sara]]، و [[--event schedule]] |

---

## ٢. وقع ليه؟ أمرين

~~~text gh run view 7002

X fix/coupon ci ahmed/shop#4 · 7002
Triggered via pull_request about 35 minutes ago

JOBS
X test in 54s (ID 81003)
  ✓ Set up job
  ✓ Run actions/checkout@v5
  ✓ Run actions/setup-node@v5
  X Run node --test
✓ lint in 54s (ID 81004)

ANNOTATIONS
X Process completed with exit code 1.
test: .github#14


To see what failed, try: gh run view 7002 --log-failed
View this run on GitHub: http://github.localhost/ahmed/shop/actions/runs/7002
~~~

~~~text gh run view 7002 --log-failed
test	Run node --test	2026-12-20T01:48:59.0000000Z ##[group]Run node --test
test	Run node --test	2026-12-20T01:48:59.0000000Z ##[endgroup]
test	Run node --test	2026-12-20T01:48:59.0000000Z not ok 2 - SAVE10 takes 10% off
test	Run node --test	2026-12-20T01:48:59.0000000Z   error: |-
test	Run node --test	2026-12-20T01:48:59.0000000Z     Expected values to be strictly equal:
test	Run node --test	2026-12-20T01:48:59.0000000Z     20 !== 18
test	Run node --test	2026-12-20T01:48:59.0000000Z   code: 'ERR_ASSERTION'
test	Run node --test	2026-12-20T01:48:59.0000000Z # tests 2
test	Run node --test	2026-12-20T01:48:59.0000000Z # pass 1
test	Run node --test	2026-12-20T01:48:59.0000000Z # fail 1
test	Run node --test	2026-12-20T01:48:59.0000000Z ##[error]Process completed with exit code 1.
~~~

كل سطر: الـ job، والخطوة، والوقت، والنص. السبب هنا: [[20 !== 18]].

| الخيار | بيعمل إيه |
|---|---|
| [[--log-failed]] | الخطوات الواقعة بس. ابدأ بيه دايمًا |
| [[--log]] | كله. طويل: [[| less]] أو [[| grep]] |
| [[--job 81003]] | job واحد، والرقم من الملخص |
| [[--attempt 1]] | محاولة قديمة بعد rerun |
| [[--verbose]] | كل الخطوات حتى الناجحة |
| [[--exit-status]] | رقم خروج 1 لو الـ run واقع. من غيره 0 دايمًا |
| [[--web]] | افتح صفحة الـ run في المتصفح |

الأعمدة الأولى بتزحم؟ [[gh run view 7002 --log-failed | cut -f3- | cut -c30-]].

ولو اللوج مقالش حاجة مفهومة، شوف الخطوة اللي **قبلها**، وبعدين [[gh run rerun 7002 --failed --debug]] بيعيد مع لوج أوسع.

---

## ٣. استنى

~~~text gh run watch 7002 --exit-status   (آخر الناتج)
code 1
  X Run node --test
✓ lint in 54s (ID 81004)
  ✓ Set up job
  ✓ Run actions/checkout@v5
  ✓ Run node --check src/cart.js

ANNOTATIONS
X Process completed with exit code 1.
test: .github#14


X Run ci (7002) completed with 'failure'
~~~

[[--compact]] بيعرض المهم بس. وأهم خيار [[--exit-status]]: من غيره الأمر بيرجّع 0 حتى لو الـ run وقع، و [[gh run watch && deploy]] هينشر كود واقع.

[[gh run watch]] بيستنى run **واحد**. لكل الفحوصات على PR: [[gh pr checks --watch]]. ولكل الـ workflows على commit: [[pr-wait.sh]] في مشاريع الوحدة.

---

## ٤. أعد

~~~text gh run rerun 7002 --failed
✓ Requested rerun (failed jobs) of run 7002
~~~

| الأمر | إمتى |
|---|---|
| [[gh run rerun RUN --failed]] | شبكة قطعت، أو runner وقع. الناجح مبيتعادش |
| [[gh run rerun RUN]] | كله من الأول |
| [[gh run rerun RUN --job ID]] | job واحد واللي بيعتمد عليه |

**الإعادة على نفس الـ commit.** صلّحت الكود؟ متعيدش، ارفع commit جديد.

عدّى في الإعادة من غير ما تغيّر حاجة؟ ده **متقلّب** (flaky) مش مكسور. اكتبه في issue، لأنه هيقع تاني يوم ما تكون مستعجل.

---

## ٥. فخ الهاش القصير

رفعت، وعايز الـ runs بتاعة الـ commit ده:

~~~text gh run list --commit $(git rev-parse --short HEAD)
no runs found
~~~

مفيش خطأ. بس [[--commit]] بيقارن الأربعين حرف، فالقصير مبيطابقش حاجة. بالكامل:

~~~text gh run list --commit "$(git rev-parse HEAD)"
STATUS  TITLE                         WORKFLOW  BRANCH  EVENT  ID    ELAPSED  AGE
✓       docs: hours                   ci        main    push   7003  1m12s    about 12 minutes ago
✓       feat: free shipping over 500  ci        main    push   7001  1m12s    about 1 day ago
~~~

والمشكلة الحقيقية لما ده يبقى جوه حلقة:

~~~bash
# غلط: لو القايمة فاضية، الشرط عمره ما بيتحقق والحلقة بتفضل للأبد
until [ "$(gh run list --commit "$SHORT" --json status --jq '.[0].status')" = completed ]; do sleep 20; done
~~~

**فلتر مبيطابقش حاجة بيرجّع فاضي، مش خطأ.** أي حلقة انتظار محتاجة تلات حاجات: الهاش الكامل، وتفريق بين «فاضي» و «لسه شغال»، وحد أقصى للوقت.

---

## ٦. حالة: job متعلّق

الـ CI بياخد دقيقة عادة. دلوقتي ١١ دقيقة ولسه.

~~~text (١) gh run list --limit 2
STATUS  TITLE        WORKFLOW  BRANCH  EVENT  ID    ELAPSED  AGE
*       docs: hours  ci        main    push   7004  11m1s    about 11 minutes ago
✓       docs: hours  ci        main    push   7003  1m12s    about 12 minutes ago
~~~

~~~text (٢) أنهي خطوة واقفة؟
test in_progress
  Run actions/setup-node@v5: in_progress
  Run node --test: queued
lint completed
~~~

واقف في تسطيب Node، قبل ما كودك يشتغل أصلًا. يبقى المشكلة في الجهاز مش في التعديل.

~~~text (٣) قارن بالعادي: كام ثانية خد كل run ناجح
7003	72
7002	2119
7001	72
~~~

٧٢ ثانية. (الرقم الكبير run اتعاد بعد وقت، و [[createdAt]] بتاعه قديم: خد [[startedAt]] أدق.)

~~~text (٤) gh run cancel 7004 ... ولسه in_progress
✓ Request to cancel workflow 7004 submitted.
in_progress
~~~

طلب الإلغاء اتبعت، بس الـ runner مش بيرد. و [[rerun]] بيرفض طول ما هو شغال: [[This workflow is already running]]. الحل أمر مش موجود في [[gh run]]، من الـ API مباشرة:

~~~text (٥) gh api -X POST 'repos/{owner}/{repo}/actions/runs/7004/force-cancel'
{}completed cancelled
~~~

~~~text (٦) gh run rerun 7004 --failed
✓ Requested rerun (failed jobs) of run 7004
success
~~~

**الوقاية:** [[timeout-minutes: 10]] على كل job. من غيره الحد الافتراضي ٦ ساعات، وبيتحسبوا من رصيدك.

**رفضنا** نعمل commit فاضي عشان نشغّله من جديد: بيوسّخ التاريخ، والـ run المتعلّق بيفضل شغال.

### حالة قريبة: اتلغى من غير ما يبدأ

الـ job مكتوب [[cancelled]] وخطواته فاضية، وفي الـ annotations: [[The job was not acquired by Runner of type hosted even after multiple attempts]]. زحمة على أجهزة GitHub (بتحصل مع macOS أكتر). مش عطل عندك: [[gh run rerun RUN --failed]].

---

## الخلاصة

- وقع: [[view]]، وبعده [[--log-failed]].
- الانتظار دايمًا بـ [[--exit-status]].
- الهاش كامل: [[git rev-parse HEAD]].
- متعلّق: شوف الخطوة، وبعدين [[cancel]]، وبعدين [[force-cancel]].
- فيه كمان [[gh run download]] للملفات اللي الـ run رفعها، و [[gh workflow run]] لتشغيل بإيدك: دول في كورس GitHub Actions.`,
          deep: {
            why: R`الـ CI الأحمر اللي محدش فتحه بيفضل أحمر، وبعد أسبوع محدش بيصدّقه. لما السبب بيبان في أمرين، بيتصلّح في ساعتها.`,
            how: R`كل push أو حدث بيعمل run لكل workflow بينطبق عليه. الـ job بيتحط في طابور لحد ما runner (جهاز مؤقت) ياخده، وكل خطوة بتطلع لوج. الحالة ليها حقلين: [[status]] (في الطابور، شغال، خلص) و [[conclusion]] (نجح، وقع، اتلغى، اتخطى)، والتاني فاضي لحد ما الأول يبقى [[completed]]. سكربت بيفحص [[conclusion]] بس هيتلخبط في اللي لسه شغال.`,
            when: R`[[gh pr checks]] لما عندك PR. [[gh run]] لأي حاجة تانية: main بعد الدمج، و workflow مجدول، ومقارنة أوقات.`,
            mistakes: R`تعمل rerun خمس مرات لحد ما يعدّي من غير ما تسجّل إنه متقلّب. وتنسى [[--exit-status]]. وتقرا آخر سطر في اللوج بس ([[Process completed with exit code 1]])، والسبب فوقه بعشر سطور. وتستنى بـ [[sleep 300]].`,
          },
          ref: [
            { t: "GitHub CLI manual: gh run", url: "https://cli.github.com/manual/gh_run" },
            { t: "GitHub Docs: Canceling a workflow run", url: "https://docs.github.com/en/actions/how-tos/manage-workflow-runs/cancel-a-workflow-run" },
            { t: "GitHub REST: Force cancel a workflow run", url: "https://docs.github.com/en/rest/actions/workflow-runs#force-cancel-a-workflow-run" },
            { t: "GitHub Docs: timeout-minutes", url: "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idtimeout-minutes" },
          ],
          pre: [{ to: "git/git و GitHub Actions", why: R`الـ workflow والـ jobs` }, { to: "git/gh pr checks و ready و update-branch", why: R`الفحوصات على PR` }],
          practice: [
            { lvl: 'سريع', t: R`من ناتج [[gh run view 7002]] في الشرح: أنهي job وقع؟ وأنهي خطوة؟ وهل [[lint]] كان هيمنع المشكلة؟ واكتب الأمر اللي يطبع اسم الخطوة الواقعة بس.`, done: R`الأمر بيطبع سطر واحد فيه اسم الخطوة.`, sol: R`[[test]]، في خطوة [[Run node --test]]. و [[lint]] بيفحص إن الملف جافاسكريبت سليم، والملف سليم: الحساب هو اللي غلط.

~~~bash
gh run view 7002 --json jobs --jq '.jobs[] | select(.conclusion == "failure")
  | .steps[] | select(.conclusion == "failure") | .name'
~~~

~~~text الناتج
Run node --test
~~~` },
            { lvl: 'تطبيق', t: R`صلّح الحلقة دي، فيها تلات مشاكل: [[while [ "$(gh run list --commit $(git rev-parse --short HEAD) --json status --jq '.[0].status')" != completed ]; do sleep 5; done; ./deploy.sh]]`, done: R`تقدر تسمّي التلات مشاكل، والنسخة الجديدة بتقف لو الـ CI أحمر أو لو مفيش runs.`, sol: R`1. **هاش قصير:** القايمة فاضية دايمًا، فالحلقة مبتخلصش.
2. **[[completed]] مش معناها نجح:** الواقع كمان [[completed]]. هينشر كود أحمر.
3. **[[.[0]]] بس:** أول run. لو فيه ٣ workflows، التانيين محدش بص عليهم. ومفيش حد أقصى للوقت.

~~~bash
bash pr-wait.sh HEAD 900 && ./deploy.sh
~~~

أو من غير ملف، لـ workflow واحد:

~~~bash
run=$(gh run list --commit "$(git rev-parse HEAD)" --workflow ci.yml --limit 1 --json databaseId --jq '.[0].databaseId // empty')
[ -n "$run" ] || { echo "no run yet"; exit 2; }
timeout 900 gh run watch "$run" --exit-status > /dev/null && ./deploy.sh
~~~

~~~text والفخ بالأرقام: رقم الخروج صفر والعدد صفر
0
code 0
~~~` },
            { lvl: 'تطبيق', t: R`حالة: الـ CI وقع على commit غيّر سطر في README بس. هو متقلّب ولا مكسور؟ اكتب الترتيب اللي تمشي بيه، وإيه اللي تعمله في كل نتيجة.`, done: R`عندك قرار مكتوب لكل نتيجة، ومفيش «أعيد لحد ما يعدّي».`, sol: R`1. **اقرا السبب:** [[gh run view RUN --log-failed]]. شبكة ([[ECONNRESET]]، [[503]])؟ ولا اختبار؟
2. **[[gh run list --branch main --limit 10]]:** main نفسه أحمر؟ يبقى مكسور قبلك.
3. **أعد مرة واحدة:** [[gh run rerun RUN --failed]].
   - **عدّى:** متقلّب. افتح issue فيها اسم الاختبار ورابط المحاولة الواقعة: [[gh run view RUN --attempt 1 --web]].
   - **وقع بنفس السبب:** مكسور. حاجة برا الكود اتغيّرت: نسخة dependency، أو تاريخ، أو صورة الـ runner.
4. **متقلّب بيتكرر؟** خلّي الاختبار يطبع الرقم اللي بيحكم عليه، مش «فشل» بس. الوقعة الجاية هتقول السبب لوحدها.

رفع المهلة حل لو المشكلة بطء فعلًا. لو race condition، بيخبّيها بس.` },
            { lvl: 'تطبيق', t: R`زميلك زوّد [[timeout-minutes]]. طلّع من آخر ٥٠ run ناجح أطول وقت، عشان تختارله رقم منطقي.`, done: R`رقم بالثواني، والمهلة المقترحة حوالي ٣ أضعافه.`, sol: R`~~~bash
gh run list --workflow ci.yml --status success --limit 50 --json startedAt,updatedAt \
  --jq 'map((.updatedAt | fromdate) - (.startedAt | fromdate)) | {runs: length, longest: max, average: (add / length | round)}'
~~~

~~~text الناتج
{
  "average": 40,
  "longest": 72,
  "runs": 4
}
~~~

[[startedAt]] مش [[createdAt]]: الأول بيتجدد مع الـ rerun، والتاني بيفضل وقت أول مرة.

أطول وقت ٧٢ ثانية؟ [[timeout-minutes: 5]] كفاية جدًا. ضيّق أوي هيقتل run سليم في يوم زحمة، وواسع أوي مالوش فايدة.` },
            { lvl: 'تحدي', t: R`اكتب [[ci-report.sh]]: من آخر N runs، نسبة الأخضر، والوقت الوسطي، والخطوات اللي بتقع أكتر مرتبة.`, done: R`بيشتغل على ريبو مفيهوش أي run واقع من غير ما يقع، ومبيحسبش الملغي ضمن الأحمر.`, sol: R`~~~bash ci-report.sh
#!/usr/bin/env bash
# bash ci-report.sh [how-many-runs]: green rate, typical time, and the steps that fail most
set -euo pipefail
n=$__{1:-50}; tmp=$(mktemp); trap 'rm -f -- "$tmp"' EXIT
gh run list --limit "$n" --status completed --json databaseId,conclusion,startedAt,updatedAt > "$tmp"
jq -r 'map(select(.conclusion == "success" or .conclusion == "failure")) as $r
  | ($r | map(select(.conclusion == "success") | (.updatedAt | fromdate) - (.startedAt | fromdate)) | sort) as $t
  | "runs: \($r | length), green: \(if ($r | length) > 0 then (($r | map(select(.conclusion == "success")) | length) * 100 / ($r | length) | round) else 0 end)%, middle time: \($t[($t | length) / 2 | floor] // 0)s"' "$tmp"
echo "failing steps:"
jq -r '.[] | select(.conclusion == "failure") | .databaseId' "$tmp" | while read -r id; do
  gh run view "$id" --json jobs --jq '.jobs[] | select(.conclusion == "failure") | .name as $j | .steps[] | select(.conclusion == "failure") | $j + " / " + .name' < /dev/null
done | sort | uniq -c | sort -rn
~~~

~~~text bash ci-report.sh 20
runs: 3, green: 67%, middle time: 72s
failing steps:
      1 test / Run node --test
~~~

- **طلب واحد للقايمة، وطلب لكل run واقع بس.** لو جبت تفاصيل الـ ٥٠ كلهم هتبقى ٥٠ طلب من غير لازمة.
- **[[sort | uniq -c | sort -rn]]** أشهر سطر في عدّ التكرار.
- **[[select success or failure]]:** الـ [[cancelled]] غالبًا اتلغى عشان فيه أحدث منه، مش عيب.
- **الوسطي مش المتوسط:** run واحد اتعلّق ساعة ميبوّظش الرقم.

خطوة بتتكرر في أول القايمة من غير علاقة بالكود؟ دي المتقلّبة، وهي اللي تستاهل وقتك.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > wait.sh <<'X'
#!/usr/bin/env bash
# bash pr-wait.sh [commit] [max-seconds]: wait for every CI run of one commit, then say green or red
# exit: 0 all green, 1 something failed, 2 no runs appeared, 3 still running after the limit
set -euo pipefail
sha=$(git rev-parse --verify --quiet "$__{1:-HEAD}^{commit}") || { echo "no such commit: $1" >&2; exit 2; }
max=$__{2:-900} step=$__{STEP:-10} start=$SECONDS

while :; do
  rows=$(gh run list --commit "$sha" --json status,conclusion,workflowName,databaseId \
    --jq '.[] | [.databaseId, .workflowName, .status, .conclusion] | @tsv')
  total=$(printf '%s' "$rows" | grep -c . || true)
  open=$(printf '%s\n' "$rows" | awk -F'\t' '$1 && $3 != "completed"' | grep -c . || true)
  passed=$((SECONDS - start))
  echo "[$__{passed}s] commit $__{sha:0:7}: $total runs, $open still open"
  if [ "$total" -gt 0 ] && [ "$open" -eq 0 ]; then break; fi
  if [ "$passed" -ge "$max" ]; then
    [ "$total" -gt 0 ] && { echo "still running after $__{max}s" >&2; exit 3; }
    echo "no runs for $sha after $__{max}s: was it pushed? does the workflow run on this branch?" >&2; exit 2
  fi
  sleep "$step"
done

bad=$(printf '%s\n' "$rows" | awk -F'\t' '$4 != "success" && $4 != "skipped" && $4 != "neutral"')
if [ -n "$bad" ]; then
  echo "RED:"; printf '%s\n' "$bad" | while IFS=$'\t' read -r id name _ conclusion; do echo "  $name: $conclusion  (gh run view $id --log-failed)"; done
  exit 1
fi
echo "GREEN"
X
mkdir bin; printf '%s\n' '#!/usr/bin/env bash' 'while [ $# -gt 0 ]; do [ "$1" = --commit ] && c=$2; shift; done' '[ "$c" = "$(cat full.txt)" ] && cat rows.txt || true' > bin/gh; chmod +x bin/gh; PATH="$PWD/bin:$PATH"
git init -q -b main . && git config user.name ali && git config user.email ali@example.com && git commit -q --allow-empty -m one; git rev-parse HEAD > full.txt; export STEP=1
printf '7001\tci\tcompleted\tsuccess\n7002\tlint\tcompleted\tskipped\n' > rows.txt; bash wait.sh "$(git rev-parse --short HEAD)" 5 | tail -1
printf '7003\tci\tcompleted\tfailure\n' > rows.txt; bash wait.sh HEAD 5 | tail -1; bash wait.sh HEAD 5 > /dev/null; echo "red=$?"
printf '7004\tci\tin_progress\t\n' > rows.txt; bash wait.sh HEAD 1 > /dev/null 2>&1; echo "stuck=$?"
: > rows.txt; bash wait.sh HEAD 1 > /dev/null 2>&1; echo "none=$?"`, expect: [R`GREEN`, R`ci: failure  (gh run view 7003 --log-failed)`, R`red=1`, R`stuck=3`, R`none=2`] },
          ],
        },
        {
          cmd: "gh api و --json و --jq",
          title: "أي بيانات من GitHub: --json و --jq والـ API بكل صفحاته",
          learn: R`تطلّع أي رقم أو قايمة من GitHub بالشكل اللي عايزه، وتستخدم أي endpoint حتى لو مفيش أمر [[gh]] ليه، وتجيب كل الصفحات مش أول ٣٠، وتكتب نفس الأمر صح على bash و PowerShell.`,
          out: R`[[gh api 'repos/{owner}/{repo}/issues' --paginate]] جاب كل الـ issues، و [[--jq]] حوّلهم لجدول.`,
          desc: R`أي أمر عرض في [[gh]] بياخد [[--json]] (أنهي حقول) و [[--jq]] (اعمل بيهم إيه). والناتج بيانات ثابتة الشكل، بدل جدول معمول للعين.

ولو مفيش أمر للي عايزه، [[gh api]] بيبعت أي طلب لـ GitHub بحسابك: من غير token بإيدك، ومن غير [[curl]].`,
          example: R`gh issue list --json number,title --jq '.[].title'
gh api 'repos/{owner}/{repo}' --jq .open_issues_count
gh api 'repos/{owner}/{repo}/issues?state=all&per_page=100' --paginate --jq '.[].number'
gh api 'repos/{owner}/{repo}/issues/1/comments' -f body='Looking at it now.'
gh api -X PATCH 'repos/{owner}/{repo}' -F has_wiki=false
gh api graphql -f query='{ viewer { login } }'`,
          lines: [
            R`هات حقلين بس، واطبع العناوين سطر سطر.`,
            R`طلب قراية للـ API. [[{owner}]] و [[{repo}]] بيتملوا من الفولدر اللي انت فيه.`,
            R`كل الصفحات: ١٠٠ في الصفحة، ويكمّل لحد الآخر.`,
            R`فيه [[-f]]، فبقى طلب كتابة (POST): تعليق جديد.`,
            R`تعديل (PATCH). [[-F]] بيبعت [[false]] كقيمة منطقية مش كنص.`,
            R`الـ API التاني: GraphQL، بتطلب الحقول بالظبط.`,
          ],
          try: R`على ريبو التدريب: اطبع كل issue مفتوحة في سطر: الرقم والعنوان والـ labels مفصولة بفاصلة.`,
          sol: R`~~~bash
gh issue list --json number,title,labels \
  --jq '.[] | "#\(.number) \(.title) [\([.labels[].name] | join(", "))]"'
~~~

[[.labels]] قايمة objects، فبناخد من كل واحد [[.name]] ونجمعهم في قايمة ([[[...]]])، و [[join]] بيلزقهم.

ابني الفلتر حتة حتة: الأول [[--jq '.[0]']] وبص على الشكل، وبعدين زوّد.`,
          teach: R`## ١. [[--json]]: أنهي حقول موجودة؟

اكتبه من غير قيمة وهو يقولك:

~~~text gh issue list --json
Specify one or more comma-separated fields for $__bt--json$__bt:
  assignees
  author
  blockedBy
  blocking
  body
  closed
  closedAt
  ...
~~~

كل أمر ليه قايمة: [[gh pr list --json]]، و [[gh run view --json]]، و [[gh repo view --json]]. غلطت في اسم؟ بيطبعلك [[Unknown JSON field]] ومعاها القايمة كلها.

---

## ٢. [[--jq]] في ٦ خطوات

jq لغة صغيرة لفلترة JSON، و [[gh]] فيه نسخة جواه، فمش محتاج تسطّبها.

~~~text --jq '.[0]' : أول عنصر
{
  "number": 11,
  "title": "Dark mode"
}
~~~

~~~text --jq '.[] | select(.labels | any(.name == "bug")) | "#\(.number) \(.title)"' : فلتر ونص
#10 Export orders to CSV
#7 Search ignores accents
#4 Checkout button hidden on small screens
#1 Cart total ignores coupon
~~~

| الحتة | بتعمل إيه |
|---|---|
| [[.title]] | قيمة الحقل ده من الـ object اللي واقف عليه |
| [[.[]]] | فك القايمة: عنصر عنصر |
| [[|]] | ناتج ده يدخل على اللي بعده |
| [[select(شرط)]] | سيب اللي ينطبق عليه بس |
| [["#\(.number)"]] | قيمة جوه نص |
| [[[.labels[].name]]] | اجمع الناتج في قايمة |
| [[length]] و [[sort_by(.x)]] و [[group_by(.x)]] و [[map(...)]] | عدّ ورتّب وجمّع وعدّل |
| [[@tsv]] و [[@csv]] | سطر جدول من قايمة |
| [[.x // "none"]] | قيمة بديلة لو فاضي |

~~~text عدّ كل label: group_by ثم map
[
  {
    "count": 4,
    "label": "bug"
  },
  {
    "count": 1,
    "label": "documentation"
  },
  ...
~~~

لملف Excel: [[--jq '.[] | [.number, .title] | @csv' > issues.csv]].

### [[--template]]: لما الجدول للعين

~~~text --template '{{range .}}{{tablerow (printf "#%v" .number) .title .author.login (timeago .createdAt)}}{{end}}'
#11  Dark mode             sara  12 hours ago
#10  Export orders to CSV  mona  16 hours ago
#9   Slow product page     sara  20 hours ago
#8   Add a wishlist        mona  1 day ago
~~~

[[tablerow]] بيظبط الأعمدة، و [[timeago]] بيحوّل التاريخ لكلام. فيهم كمان [[truncate]] و [[color]] و [[hyperlink]]: [[gh help formatting]].

---

## ٣. [[gh api]]: القراية

~~~text gh api repos/ahmed/shop --jq '{full_name, default_branch, open_issues_count}'
{
  "default_branch": "main",
  "full_name": "ahmed/shop",
  "open_issues_count": 11
}
~~~

العنوان من [[docs.github.com/rest]] من غير [[https://api.github.com/]]. و [[{owner}]] و [[{repo}]] و [[{branch}]] بيتملوا لوحدهم.

**فخ:** [[open_issues_count]] بيعدّ الـ PRs كمان. ونفس الحاجة في [[repos/.../issues]]: كل PR هناك issue. الفلتر: [[select(.pull_request | not)]].

| المسار | بيجيب |
|---|---|
| [[user]] و [[users/sara]] | حسابك، وحساب حد |
| [[repos/{owner}/{repo}/contents/README.md]] | ملف، ومحتواه base64 |
| [[repos/{owner}/{repo}/git/trees/main?recursive=1]] | كل أسامي الملفات |
| [[repos/{owner}/{repo}/compare/main...dev]] | [[ahead_by]] و [[behind_by]] |
| [[repos/actions/checkout/releases/latest]] | آخر نسخة من أي مشروع |
| [[rate_limit]] | فاضلك كام طلب |

السطر قبل الأخير بيتستخدم كل يوم: قبل ما تكتب [[uses: actions/checkout@v...]] في workflow، اعرف آخر نسخة مستقرة:

~~~text gh api repos/actions/checkout/releases --jq '[.[] | select(.prerelease | not) | .tag_name][0:3]'
[
  "v7.0.1",
  "v6.1.0",
  "v5.1.0"
]
~~~

القايمة مترتبة بالتاريخ مش بالرقم. اللي صاحب المشروع معلّم عليه «Latest» بييجي من [[releases/latest]].

---

## ٤. الصفحات: أشهر غلطة

الـ API بيرجّع ٣٠ في المرة (١٠٠ بالكتير). الباقي في صفحات، ومفيش تحذير:

~~~text gh api 'repos/{owner}/{repo}/issues?per_page=5&state=all' --jq 'length'
5
~~~

~~~text ومع --paginate
5
5
1
~~~

جاب الـ ١١، بس [[--jq]] اشتغل على **كل صفحة لوحدها**: تلات أرقام مش رقم. للعدد أو الترتيب على الكل:

~~~text --paginate --slurp | jq 'map(length)'
[
  5,
  5,
  1
]
~~~

[[--slurp]] بيلم الصفحات في قايمة واحدة، وكل صفحة قايمة جواها، فـ [[jq 'add | length']] يعدّ الكل. ([[--slurp]] مبيشتغلش مع [[--jq]] في نفس الأمر، فمحتاج [[jq]] نفسه.) أو الأبسط لعدد السطور: [[--jq '.[].number' | wc -l]].

الـ API بيقول فيه صفحة تانية في header اسمه [[Link]]:

~~~text gh api -i 'repos/{owner}/{repo}/issues?per_page=5' --silent
Link: <http://api.github.localhost/repos/ahmed/shop/issues?per_page=5&page=2>; rel="next", <http://api.github.localhost/repos/ahmed/shop/issues?per_page=5&page=3>; rel="last"
X-Oauth-Scopes: gist, read:org, repo, workflow
X-Ratelimit-Limit: 5000
X-Ratelimit-Remaining: 4987
X-Ratelimit-Used: 13
~~~

[[-i]] بيعرض الـ headers، و [[X-Ratelimit-Remaining]] فاضلك كام من ٥٠٠٠ طلب في الساعة.

---

## ٥. الكتابة

**أول ما تزوّد [[-f]] أو [[-F]]، الطلب بيبقى POST.** دي ميزة وفخ:

~~~text gh api 'repos/{owner}/{repo}/issues/1/comments' -f body='Looking at it now.' --jq .html_url
http://github.localhost/ahmed/shop/issues/1#issuecomment-1035
~~~

~~~text عايز تقرا labels، وكتبت gh api 'repos/{owner}/{repo}/labels' -f per_page=2
{"message":"Validation Failed","errors":[{"resource":"Label","code":"missing_field","field":"name"}],"documentation_url":"https://docs.github.com/rest","status":"422"}gh: Validation Failed (HTTP 422)
~~~

ده حاول **ينشئ** label. للقراية: [[-X GET]] مع [[-f]]، أو حطها في العنوان [[?per_page=2]].

| الخيار | بيبعت |
|---|---|
| [[-f key=value]] | نص دايمًا، حتى لو كتبت رقم أو [[true]] |
| [[-F key=value]] | [[true]] و [[false]] و [[null]] والأرقام بنوعها، و [[@file]] محتوى ملف |
| [[-f 'labels[]=bug' -f 'labels[]=docs']] | قايمة: كل تكرار لنفس الاسم وبعده قوسين فاضيين بيزوّد عنصر |
| [[-f 'a[b]=1']] | object جوه object |
| [[--input body.json]] | الـ JSON كله جاهز، أو [[-]] من الـ pipe |
| [[-X PATCH]] و [[PUT]] و [[DELETE]] | نوع الطلب بإيدك: تعديل جزء، أو حط كامل، أو مسح |
| [[-H 'Accept: ...']] | header زيادة، زي طلب شكل مختلف للرد |
| [[--cache 1h]] | متطلبش تاني لمدة ساعة |

[[-f has_wiki=false]] بيبعت النص [["false"]]. استخدم [[-F]] لأي حاجة مش نص.

غلط؟ [[gh]] بيطبع الرد كامل، وبعده سطر [[gh: ... (HTTP 422)]]، ويخرج بـ 1. عايز تشوف الطلب نفسه: [[GH_DEBUG=api]] قبل الأمر.

---

## ٦. GraphQL: حقول من كذا مكان في طلب واحد

الـ REST بيدّيك الشكل اللي هو عايزه. GraphQL انت اللي بترسم الشكل:

~~~graphql all-issues.graphql
query($owner: String!, $name: String!, $endCursor: String) {
  repository(owner: $owner, name: $name) {
    issues(first: 5, after: $endCursor, states: OPEN) {
      nodes { number title comments { totalCount } }
      pageInfo { hasNextPage endCursor }
    }
  }
}
~~~

~~~text gh api graphql --paginate -F owner='{owner}' -F name='{repo}' -F query=@all-issues.graphql --jq '...'
1	0	Cart total ignores coupon
2	0	Show shipping cost before checkout
3	0	README: how to run the shop
6	0	Checkout button hidden on small screens
7	0	Wrong currency in the receipt
8	0	Order email goes to spam
9	0	Search ignores accents
10	0	Add a wishlist
11	0	Slow product page
12	0	Export orders to CSV
13	0	Dark mode
~~~

| الحتة | ليه |
|---|---|
| [[-F query=@FILE]] | السؤال من ملف |
| [[$owner: String!]] | متغيّر إجباري، وقيمته من [[-F owner=...]] |
| [[$endCursor]] و [[pageInfo]] | **لازم بالاسم ده** عشان [[--paginate]] يشتغل |
| [[nodes]] | العناصر نفسها في الصفحة دي، وجواها الحقول اللي طلبتها |

حقل غلط بيرد بـ [[Field 'color' doesn't exist on type 'User']]. جرّب من [[docs.github.com/graphql]]، الحقول بتظهرلك وانت بتكتب.

---

## ٧. على PowerShell

أربع حاجات بتتكسر، اتجرّبوا واحدة واحدة:

| اللي بتكتبه | بيحصل إيه | الصح |
|---|---|---|
| [[--assignee @me]] | [[flag needs an argument]] | [["@me"]] |
| [[gh api repos/{owner}/{repo}]] | [[The command parameter was already specified]] | العنوان كله بين علامتين |
| [[--jq '.[] | "#\(.number)"']] على 5.1 | [[unknown argument]]: النسخة القديمة بتاكل [["]] | [[\"#\(.number)\"]]، أو استخدم [[@tsv]] من غير نص |
| [[gh ... | ConvertFrom-Json | Where-Object]] على 5.1 | فاضي: القايمة بتعدّي كحتة واحدة | [[(gh ... | ConvertFrom-Json) | Where-Object]] |

على PowerShell 7 التالت والرابع شغالين زي bash. و [[\"]] على 7 بيطلع خطأ: الحل اللي بيشتغل على الاتنين هو [[@tsv]].

~~~powershell
(gh issue list --json number,title | ConvertFrom-Json) | Where-Object number -gt 1 | Format-Table number, title
~~~

---

## الخلاصة

- [[--json]] فاضي بيعرض الحقول، وابني الـ [[--jq]] من [[.[0]]].
- قايمة من الـ API: [[per_page=100]] و [[--paginate]]، دايمًا.
- [[-f]] و [[-F]] بيخلّوه POST.
- [[-F]] للأرقام والمنطقي، و [[-f]] للنص.
- على PowerShell: علامتين حوالين أي حاجة فيها [[@]] أو [[{}]].`,
          deep: {
            why: R`الجدول اللي [[gh]] بيطبعه معمول ليك انت، وشكله بيتغيّر من نسخة لنسخة وحسب عرض الشاشة. سكربت بيقصّه بـ [[awk]] هيقع في يوم. الـ JSON حقوله ثابتة.`,
            how: R`لما [[gh]] يكتب في شاشة بيلوّن ويظبط الأعمدة، ولما يكتب في pipe بيطبع TSV من غير عناوين. مع [[--json]] بيطلب من GitHub الحقول دي بس، وبعدين [[--jq]] بيتنفّذ على جهازك. يعني [[--jq 'select']] مبيوفّرش طلبات: الفلترة اللي على السيرفر ([[--label]] أو [[--search]] أو [[?state=open]]) هي اللي بتوفّر.`,
            when: R`أمر جاهز بـ [[--json]] الأول. مش موجود؟ [[gh api]] REST. محتاج حاجات من كذا مكان لكل عنصر (عدد تعليقات كل issue)؟ GraphQL: طلب واحد بدل مية.`,
            mistakes: R`تعدّ من غير [[--paginate]] وتقول «عندنا ٣٠ issue». وتكتب [[-f]] لطلب قراية. وتبعت [[-f draft=false]] كنص. وتعمل loop بـ ٥٠٠٠ طلب وتخلّص رصيد الساعة. وتلزق ناتج [[GH_DEBUG=api]] في issue عامة من غير ما تبص فيه.`,
          },
          ref: [
            { t: "GitHub CLI manual: gh api", url: "https://cli.github.com/manual/gh_api" },
            { t: "GitHub CLI manual: formatting", url: "https://cli.github.com/manual/gh_help_formatting" },
            { t: "GitHub REST API", url: "https://docs.github.com/en/rest" },
            { t: "GitHub Docs: Using pagination in the REST API", url: "https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api" },
            { t: "jq manual", url: "https://jqlang.org/manual/" },
          ],
          pre: [{ to: "git/gh issue و gh label" }, { to: "git/gh auth", why: R`الـ token والصلاحيات` }],
          practice: [
            { lvl: 'سريع', t: R`GET ولا POST، وهيوصل إيه بالظبط؟ (١) [[gh api user]]. (٢) [[gh api repos/{owner}/{repo}/labels -f per_page=100]]. (٣) [[gh api -X GET repos/{owner}/{repo}/labels -f per_page=100]]. (٤) [[gh api -X PATCH repos/{owner}/{repo} -f has_issues=false]].`, done: R`أربع إجابات، وقلت أنهي اتنين فيهم غلط وإزاي يتصلّحوا.`, sol: R`1. **GET.** مفيش حقول.
2. **POST،** وبيحاول ينشئ label من غير اسم. غلط: الصح رقم ٣، أو [[labels?per_page=100]].
3. **GET،** والحقل بيتحط في العنوان.
4. **PATCH،** بس [[false]] وصلت **نص**. الصح [[-F has_issues=false]].

~~~text الرد على رقم ٢
{"message":"Validation Failed","errors":[{"resource":"Label","code":"missing_field","field":"name"}],"documentation_url":"https://docs.github.com/rest","status":"422"}gh: Validation Failed (HTTP 422)
~~~

ومعاهم غلطة لو انت على PowerShell: التلاتة الأخرانيين محتاجين علامتين حوالين العنوان.` },
            { lvl: 'تطبيق', t: R`أربع أسئلة على ريبو التدريب، كل واحد بأمر: (١) عدد الـ issues المفتوحة لكل label. (٢) أقدم issue مفتوحة. (٣) الـ issues اللي محدش علّق عليها. (٤) ملف CSV فيه الرقم والعنوان والكاتب.`, done: R`أربع نواتج، وملف CSV بيفتح صح وعنوان فيه فاصلة مبيتقسمش.`, sol: R`~~~bash
gh issue list --limit 1000 --json labels --jq '[.[].labels[].name] | group_by(.) | map("\(length) \(.[0])") | .[]'
gh issue list --limit 1000 --json number,title,createdAt --jq 'min_by(.createdAt) | "#\(.number) \(.title)"'
gh issue list --limit 1000 --json number,title,comments --jq '.[] | select(.comments | length == 0) | .number'
gh issue list --limit 1000 --json number,title,author --jq '.[] | [.number, .title, .author.login] | @csv' > issues.csv
~~~

~~~text head -3 issues.csv (من غير عمود الكاتب)
11,"Dark mode"
10,"Export orders to CSV"
9,"Slow product page"
~~~

- [[min_by(.createdAt)]]: التواريخ بالشكل ده بتترتب صح كنصوص.
- [[@csv]] بيحط علامات التنصيص حوالين النص لوحده. لو لزقت الأعمدة بإيدك بـ [[","]]، أول عنوان فيه فاصلة هيبوّظ الملف.
- [[--limit 1000]] في كل سطر. من غيرها الإجابات على أحدث ٣٠ بس.` },
            { lvl: 'تطبيق', t: R`جرد صلاحيات: على كل ريبوهاتك، اطبع الاسم وهل انت admin ولا push بس وتاريخ آخر رفع. وعلى ريبو واحد: مين ليه صلاحية وأنهي واحدة، وفيه كام deploy key.`, done: R`جدول بكل الريبوهات (مع [[--paginate]])، وقايمة ناس بأدوارهم.`, sol: R`~~~bash
gh api 'user/repos?per_page=100&affiliation=owner,collaborator,organization_member' --paginate \
  --jq '.[] | [.full_name, .permissions.admin, .permissions.push, .pushed_at[0:10]] | @tsv'
gh api 'repos/{owner}/{repo}/collaborators' --paginate --jq '.[] | .login + " " + .role_name'
gh api 'repos/{owner}/{repo}/keys' --jq length
gh api 'repos/{owner}/{repo}/hooks' --jq '.[].config.url'
~~~

~~~text collaborators
ahmed admin
sara write
mona triage
~~~

لمؤسسة: [[orgs/ORG/members?role=admin]]، و [[orgs/ORG/outside_collaborators]] (ناس من برا وليهم صلاحية على ريبو).

بتدوّر على إيه؟ حد ساب الشغل ولسه [[admin]]، و deploy key محدش فاكر هو بتاع أنهي سيرفر، و webhook رايح لدومين مش بتاعكم. آخر رفع من سنة: [[gh repo archive]].` },
            { lvl: 'تطبيق', t: R`السكربت ده شغال على الماك وبيقع عند زميلك على Windows PowerShell 5.1. صلّح الأربع سطور بحيث يشتغلوا على 5.1 و 7: [[gh issue list --assignee @me]]، و [[gh api repos/{owner}/{repo}/labels]]، و [[gh issue list --json number,title --jq '.[] | "#\(.number) \(.title)"']]، و [[gh issue list --json number | ConvertFrom-Json | ForEach-Object { $_.number }]].`, done: R`نفس الأربع سطور بيطلعوا نفس الناتج في [[powershell]] و [[pwsh]].`, sol: R`~~~powershell
gh issue list --assignee "@me"
gh api "repos/{owner}/{repo}/labels"
gh issue list --json number,title --jq '.[] | [.number, .title] | @tsv'
(gh issue list --json number | ConvertFrom-Json) | ForEach-Object { $_.number }
~~~

1. [[@me]] من غير علامات اسمها splatting: «فك المتغيّر [[$me]] هنا»، ومفيش متغيّر فبيتبعت لا شيء.
2. [[{owner}]] من غير علامات بلوك كود. والرسالة ([[The command parameter was already specified]]) مبتقولش ده خالص.
3. 5.1 مبيعرفش يبعت [["]] جوه argument لبرنامج خارجي. [[@tsv]] مش محتاج علامات أصلًا، فالسطر واحد على النسختين.
4. 5.1 بيطلّع القايمة عنصر واحد من [[ConvertFrom-Json]]. القوسين بيفكّوها.` },
            { lvl: 'تحدي', t: R`اكتب طلب GraphQL بيجيب كل الـ PRs المفتوحة: الرقم، والعنوان، وعدد المراجعات، وحالة الفحوصات على آخر commit، في طلب واحد لكل ٥٠ PR، ويكمّل الصفحات لوحده.`, done: R`بيطبع جدول، و [[gh api rate_limit]] قبله وبعده بيقول إنه كلّف نقط قليلة مش طلب لكل PR.`, sol: R`~~~graphql open-prs.graphql
query($owner: String!, $name: String!, $endCursor: String) {
  repository(owner: $owner, name: $name) {
    pullRequests(first: 50, after: $endCursor, states: OPEN) {
      nodes {
        number
        title
        reviews { totalCount }
        commits(last: 1) { nodes { commit { statusCheckRollup { state } } } }
      }
      pageInfo { hasNextPage endCursor }
    }
  }
}
~~~

~~~bash
gh api graphql --paginate -F owner='{owner}' -F name='{repo}' -F query=@open-prs.graphql \
  --jq '.data.repository.pullRequests.nodes[]
        | [.number, .reviews.totalCount, (.commits.nodes[0].commit.statusCheckRollup.state // "none"), .title] | @tsv'
~~~

~~~text الناتج
5	0	none	docs: hours
4	0	FAILURE	feat: round the total
~~~

- **[[commits(last: 1)]]:** آخر commit بس، لأن الفحوصات عليه.
- **[[// "none"]]:** PR من غير CI بيرجّع null.
- **الاسمين [[$endCursor]] و [[pageInfo { hasNextPage endCursor }]]** لازم بالحرف، وإلا [[--paginate]] بيجيب صفحة واحدة.

بالـ REST: طلب للقايمة، وطلبين لكل PR. على ١٠٠ PR ده ٢٠١ طلب بدل ٢.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`], sh: R`bash`, run: R`cat > i.json <<'X'
[{"number":7,"title":"Dark mode, please","labels":[],"createdAt":"2026-12-02T00:00:00Z"},{"number":2,"title":"Cart total","labels":[{"name":"bug"},{"name":"checkout"}],"createdAt":"2026-12-01T00:00:00Z"}]
X
jq -r '.[] | select(.labels | any(.name == "bug")) | "#\(.number) \(.title) [\([.labels[].name] | join(", "))]"' i.json | tr -d '\r'
jq -r 'min_by(.createdAt) | .number' i.json | tr -d '\r'; jq -r '.[0] | [.number, .title] | @csv' i.json | tr -d '\r'
echo '[[1,2,3],[4,5]]' | jq -c 'map(length), (add | length)' | tr -d '\r'
export GH_CONFIG_DIR="$PWD/c"; GH_TOKEN=x gh issue list -R a/b --json titel 2>&1 | head -1
gh api --help | grep -o 'default HTTP request method is .GET.'`, expect: [R`#2 Cart total [bug, checkout]`, R`7,"Dark mode, please"`, R`[3,2]`, R`Unknown JSON field: "titel"`, R`default HTTP request method is`] },
            { os: [R`windows`], sh: R`pwsh`, run: R`$a = node -e "console.log(process.argv.slice(1).length)" -- --assignee @me; "bare: $a"
$b = node -e "console.log(process.argv.slice(1).length)" -- --assignee "@me"; "quoted: $b"
$five = powershell -NoProfile -Command '$x = ''[{"n":1},{"n":2}]'' | ConvertFrom-Json | ForEach-Object { 1 }; $y = (''[{"n":1},{"n":2}]'' | ConvertFrom-Json) | ForEach-Object { 1 }; "$(@($x).Count) then $(@($y).Count)"'; "5.1: $five"`, expect: [R`bare: 1`, R`quoted: 2`, R`5.1: 1 then 2`] },
          ],
        },
        {
          cmd: "gh release و gh gist",
          title: "انشر نسخة بملفات و checksum، وشارك حتة كود في gist",
          learn: R`تنشر release من tag فيه ملفات وملاحظات متكتبة لوحدها، وتراجعه draft قبل ما الناس تشوفه، وتستبدل ملف غلط، وتستخدم الـ gist لحتة كود من غير ريبو.`,
          out: R`[[gh release list]] فيه [[v1.1.0]] وجنبه [[Latest]]، واللي ينزّل الملف يقدر يتأكد منه بـ [[sha256sum -c]].`,
          desc: R`الـ **tag** اسم على commit جوه git. والـ **release** صفحة على GitHub مبنية على tag: عنوان، وملاحظات، وملفات تتنزّل. الـ tag للي بيشتغل على الكود، والـ release للي بيستخدمه.

والـ **gist** أصغر حاجة تتشارك على GitHub: ملف أو اتنين برابط، ووراه ريبو git صغير.`,
          example: R`git tag -a v1.1.0 -m 'free shipping' && git push origin v1.1.0
gh release create v1.1.0 dist/* --draft --verify-tag --generate-notes
gh release view v1.1.0
gh release edit v1.1.0 --draft=false
gh release upload v1.1.0 dist/SHA256SUMS --clobber
gh release download v1.1.0 -D dl
gh gist create total.js --desc 'Cart total in one line'`,
          lines: [
            R`الـ tag الأول، ومرفوع.`,
            R`release مخفي لسه ([[--draft]])، فيه ملفات [[dist]]، وملاحظات من الـ PRs اللي اندمجت.`,
            R`راجعه قبل ما يتنشر.`,
            R`انشره: من دلوقتي ظاهر للناس، والـ tag اتعمل لو مكانش موجود.`,
            R`بدّل ملف مرفوع بنفس الاسم.`,
            R`نزّل الملفات زي أي مستخدم، في فولدر [[dl]].`,
            R`شارك ملف واحد برابط. سري في الأول.`,
          ],
          try: R`على ريبو التدريب: اعمل release تجريبي draft فيه ملف واحد، وشوفه، وانشره، ونزّله في فولدر تاني، وبعدين امسحه هو والـ tag.`,
          sol: R`~~~bash
git tag -a v0.0.1 -m 'try' && git push origin v0.0.1
echo hello > hello.txt
gh release create v0.0.1 hello.txt --draft --verify-tag --notes 'trying'
gh release view v0.0.1
gh release edit v0.0.1 --draft=false
gh release download v0.0.1 -D ../dl && cat ../dl/hello.txt
gh release delete v0.0.1 --cleanup-tag --yes
git tag -d v0.0.1
~~~

[[--cleanup-tag]] بيمسح الـ tag من السيرفر. نسختك المحلية محتاجة [[git tag -d]].`,
          teach: R`## ١. الـ tag الأول

~~~text عملت الـ tag محلي بس، و gh release create v1.0.0 (رقم الخروج 1)
tag v1.0.0 exists locally but has not been pushed to ahmed/shop, please push it before continuing or specify the $__bt--target$__bt flag to create a new tag
~~~

~~~text بعد git push origin v1.0.0
http://github.localhost/ahmed/shop/releases/tag/v1.0.0
~~~

لو الـ tag مش موجود خالص، [[gh]] **بيعمله لوحده** على آخر main على السيرفر. مريح، وخطر: ممكن يكون commit دخل من دقيقة ومحدش جرّبه. [[--verify-tag]] بيقفل الباب ده: مفيش tag، مفيش release.

---

## ٢. ملفات و checksum

~~~text tar و sha256sum
d8494aeaa43ca8f13dbbc238fabc986847096e70d3949f9d84b70e531e54fb85  shop-1.1.0.tar.gz
~~~

~~~text gh release create v1.1.0 dist/* --draft --generate-notes --notes-start-tag v1.0.0
http://github.localhost/ahmed/shop/releases/tag/v1.1.0
~~~

| الخيار | بيعمل إيه |
|---|---|
| [[dist/*]] | الملفات المرفقة. [['app.zip#App for Windows']] بيدّي الملف عنوان |
| [[--draft]] | محدش شايفه غير الفريق |
| [[--generate-notes]] | ملاحظات من عناوين الـ PRs اللي اندمجت |
| [[--notes-start-tag v1.0.0]] | من أول أنهي نسخة |
| [[--notes '...']] و [[--notes-file CHANGES.md]] | ملاحظات كتبتها بإيدك، في السطر أو من ملف Markdown |
| [[--notes-from-tag]] | رسالة الـ annotated tag |
| [[--prerelease]] | تجريبي: مبيبقاش Latest |
| [[--latest=false]] | إصلاح لنسخة قديمة: متخليهوش Latest |
| [[--target SHA]] | الـ commit، لو الـ tag لسه مش موجود |

~~~text gh release view v1.1.0
v1.1.0
Draft • ahmed created this less than a minute ago

  ## What's Changed

  • feat: free shipping over 500 by @mona in http://github.localhost/ahmed/shop/pull/4
  • fix: coupon with spaces by @sara in http://github.localhost/ahmed/shop/pull/5

  **Full Changelog**: http://github.localhost/ahmed/shop/compare/v1.0.0...v1.1.0


Assets
NAME               DIGEST                                                                   SIZE
shop-1.1.0.tar.gz  sha256:d8494aeaa43ca8f13dbbc238fabc986847096e70d3949f9d84b70e531e54fb85  433 B
SHA256SUMS         sha256:0cda28bb364a9aa12f1bc2e588de6244fa2a24f627165c5b21f502f49d950902  84 B

View on GitHub: http://github.localhost/ahmed/shop/releases/tag/v1.1.0
~~~

الملاحظات المولّدة عناوين الـ PRs زي ما هي. عنوان [[fix stuff]] هيظهر للعملاء [[fix stuff]].

الـ draft مبيعملش tag: الـ tag بيتعمل لحظة النشر. وده سبب إن رابط الـ draft بيتغيّر بعد النشر.

---

## ٣. انشر، وصلّح

~~~text gh release edit v1.1.0 --draft=false --title 'v1.1.0: free shipping' ثم gh release list
TITLE                  TYPE         TAG NAME       PUBLISHED
v2.0.0-beta.1          Pre-release  v2.0.0-beta.1  less than a minute ago
v1.1.0: free shipping  Latest       v1.1.0         less than a minute ago
v1.0.0                              v1.0.0         less than a minute ago
~~~

[[Latest]] هو اللي بيفتحه رابط [[releases/latest]]، واللي [[gh release download]] بياخده من غير tag. الـ Pre-release مبياخدهوش حتى لو أحدث.

ملف غلط؟

~~~text gh release upload v1.1.0 dist/shop-1.1.0.tar.gz   (رقم الخروج 1)
asset under the same name already exists: [shop-1.1.0.tar.gz]
~~~

~~~text gh release upload v1.1.0 dist/* --clobber
Successfully uploaded 2 assets to v1.1.0
~~~

**[[--clobber]] للـ draft، أو في أول دقايق.** بعد ما ناس نزّلت، نفس الرقم بقى عنده ملفين مختلفين، ومحدش يعرف عنده أنهي. اطلع [[v1.1.1]]. ولو صاحب الريبو مفعّل immutable releases، GitHub نفسه بيمنع التبديل.

| الأمر | بيعمل إيه |
|---|---|
| [[gh release edit TAG]] | العنوان والملاحظات والحالة |
| [[gh release delete TAG --yes]] | الصفحة والملفات. **الـ tag بيفضل** |
| [[gh release delete TAG --cleanup-tag]] | ومعاه الـ tag من السيرفر |
| [[gh release delete-asset TAG FILE]] | امسح ملف مرفوع واحد، والـ release يفضل زي ما هو |

---

## ٤. جرّبه كمستخدم

~~~text gh release download v1.1.0 -D dl && cd dl && sha256sum -c SHA256SUMS
shop-1.1.0.tar.gz: OK
~~~

[[-p '*.tar.gz']] لملف بعينه، و [[--skip-existing]] للي عندك. ولاقط أدوات من مشاريع تانية: درس «أداة من GitHub Releases بـ checksum».

GitHub كمان بيحسب بصمة لكل ملف لوحده، فتقدر تقارن من غير ملف [[SHA256SUMS]]:

~~~text gh release view v1.1.0 --json assets --jq '.assets[] | [.name, .size, .digest[0:18]] | @tsv'
shop-1.1.0.tar.gz	438	sha256:efd56cc5f9d
SHA256SUMS	84	sha256:c92b69e859d
~~~

---

## ٥. gist: حتة كود برابط

~~~text gh gist create total.js --desc 'Cart total in one line'
- Creating gist total.js
✓ Created secret gist total.js
http://gist.github.localhost/1a05e578706e9334529f45176f074da8
~~~

~~~text gh gist list
ID                                DESCRIPTION             FILES   VISIBILITY  UPDATED
16e65b2b396a18668f8cfed980a5af6f  status.txt              1 file  public      less than a minute ago
1a05e578706e9334529f45176f074da8  Cart total in one line  1 file  secret      less than a minute ago
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[gh gist create a.js b.md]] | gist واحد فيه الملفات دي كلها، برابط واحد |
| [[cmd | gh gist create -f out.txt]] | من الـ pipe، لازم اسم بـ [[-f]] |
| [[--public]] | يظهر في البحث وفي صفحتك |
| [[gh gist view ID]] | اعرضه. [[--files]] الأسامي، و [[-r]] من غير تنسيق |
| [[gh gist edit ID total.js]] | بدّل المحتوى بملفك المحلي |
| [[gh gist edit ID --add how.md]] و [[--remove how.md]] | زوّد وشيل ملف |
| [[gh gist rename ID old.md new.md]] | غيّر اسم ملف جواه. الرابط مبيتغيّرش |
| [[gh gist clone ID]] | ريبو git كامل بتاريخه |
| [[gh gist delete ID --yes]] | امسحه نهائي من غير ما يسأل. مفيش سلة محذوفات |

تشغيل على طول: [[gh gist view ID -f total.js | node -]] طبع [[12]].

> **secret مش private.** أي حد معاه الرابط بيفتحه، من غير تسجيل دخول. «secret» معناها مش في البحث بس. **متحطش فيه باسورد أو token أو بيانات عميل.** لحاجة خاصة: ريبو private.

فيه غلطة لو الـ gist فيه كذا ملف: [[gh gist edit ID --desc '...']] بيقف بـ [[unsure what file to edit]]. زوّد [[-f FILE]].

---

## الخلاصة

- tag، وبعدين push، وبعدين release بـ [[--verify-tag]].
- draft، وراجع، ونزّل وجرّب، وبعدين [[--draft=false]].
- اتنشر وناس نزّلته؟ رقم جديد، مش [[--clobber]].
- الـ gist السري مفتوح لأي حد معاه الرابط.`,
          deep: {
            why: R`لو العميل عنده مشكلة، أول سؤال «أنهي نسخة؟». release برقم وملفات ثابتة بيخلي للسؤال إجابة. والـ gist بيحل «ابعتلي السكربت ده» من غير ريبو ومن غير ملف في الشات بيتكسر تنسيقه.`,
            how: R`الـ release سجل على GitHub بيشاور على اسم tag، والملفات متخزّنة برا git خالص، فحجمها مبيأثّرش على الـ clone (لحد ٢ جيجا للملف). عشان كده الملفات المبنية مكانها release مش commit. والـ gist ريبو git عادي: ليه clone وتاريخ وتعليقات.`,
            when: R`release لأي حاجة حد برا الفريق بيستخدمها: أداة، وتطبيق، ومكتبة. موقع بيتنشر ١٠ مرات في اليوم مش محتاج، الـ tag أو الهاش كفاية.`,
            mistakes: R`تعمل release والـ tag بيشاور على commit قديم. وتبني الملف من فولدر فيه تعديلات. وتمسح release وتفتكر إن الـ tag راح. وتحط سر في secret gist. وتبدّل ملف منشور في صمت.`,
          },
          ref: [
            { t: "GitHub CLI manual: gh release", url: "https://cli.github.com/manual/gh_release" },
            { t: "GitHub CLI manual: gh gist", url: "https://cli.github.com/manual/gh_gist" },
            { t: "GitHub Docs: Managing releases in a repository", url: "https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository" },
            { t: "GitHub Docs: Creating gists", url: "https://docs.github.com/en/get-started/writing-on-github/editing-and-sharing-content-with-gists/creating-gists" },
          ],
          pre: [{ to: "git/أداة من GitHub Releases بـ checksum", why: R`نفس الـ release من ناحية المستخدم` }, { to: "git/gh pr checks و ready و update-branch" }],
          practice: [
            { lvl: 'سريع', t: R`صح ولا غلط: (١) مسح الـ release بيمسح الـ tag. (٢) [[gh release create v2]] من غير tag بيقف. (٣) الـ draft بيظهر للزوار. (٤) [[v2.0.0-beta.1]] بـ [[--prerelease]] بيبقى Latest لو هو الأحدث. (٥) الـ secret gist محتاج تسجيل دخول.`, done: R`خمس إجابات، والصح لكل غلط.`, sol: R`كلهم غلط.

1. الـ tag بيفضل، إلا مع [[--cleanup-tag]].
2. بيعمل الـ tag بنفسه على آخر main. [[--verify-tag]] هو اللي بيقفه.
3. للي معاهم صلاحية كتابة بس.
4. لأ، وده فايدة [[--prerelease]]:

~~~text gh release list --json tagName,isLatest --jq '.[] | select(.isLatest) | .tagName'
v1.1.0
~~~

5. أي حد معاه الرابط.` },
            { lvl: 'تطبيق', t: R`انشر نسخة من ريبو التدريب فيها ملف مضغوط و [[SHA256SUMS]]، بالترتيب الآمن: draft، وتأكد من اللي اترفع، ونشر. من غير سكربت، سطر سطر.`, done: R`[[sha256sum -c]] على الملف اللي **نزّلته** بيقول OK، و [[gh release view]] مفيهاش كلمة Draft.`, sol: R`~~~bash
git switch main && git pull && node --test
git tag -a v1.1.0 -m 'free shipping' && git push origin v1.1.0
git archive --format=tar.gz --prefix=shop-1.1.0/ -o shop-1.1.0.tar.gz v1.1.0
sha256sum shop-1.1.0.tar.gz > SHA256SUMS          # على الماك: shasum -a 256
gh release create v1.1.0 shop-1.1.0.tar.gz SHA256SUMS --draft --verify-tag --generate-notes
gh release download v1.1.0 -D /tmp/check && (cd /tmp/check && sha256sum -c SHA256SUMS)
gh release edit v1.1.0 --draft=false
~~~

~~~text التأكد
shop-1.1.0.tar.gz: OK
~~~

[[git archive ... v1.1.0]] بيبني من الـ tag نفسه، فمستحيل يدخل ملف من فولدرك. نفس الخطوات في سكربت واحد: [[release.sh]] في مشاريع الوحدة.` },
            { lvl: 'تطبيق', t: R`حالة: نشرت [[v1.1.0]] من ساعة، و ١٤ واحد نزّلوه، واكتشفت إن الملف مبني من كود قديم. زميلك بيقول [[--clobber]]. اكتب اللي هتعمله بالأوامر، والرد على زميلك، وإزاي عرفت رقم ١٤.`, done: R`فيه نسخة جديدة هي الـ Latest، والقديمة مكتوب فيها تحذير، ومفيش ملف اتبدّل.`, sol: R`~~~bash
gh release view v1.1.0 --json assets --jq '.assets[] | "\(.name): \(.downloadCount)"'   # ١٤
# ابني صح من tag جديد
git tag -a v1.1.1 -m 'rebuild of 1.1.0 from the right commit' && git push origin v1.1.1
bash release.sh 1.1.1        # أو خطوات التمرين اللي فات
gh release edit v1.1.0 --notes 'Do not use: built from old code. Get v1.1.1.'
~~~

**الرد:** لو بدّلنا الملف، الـ ١٤ عندهم [[v1.1.0]] مختلف عن [[v1.1.0]] اللي هينزل بكرة. أي بلاغ بعد كده هنضيّع وقت نعرف هو عنده أنهي. ولو حد كاتب الـ checksum في سكربت تركيب، هيقع عنده ويفتكره اختراق. الرقم الجديد بيكلّف دقيقة.

[[--clobber]] يبقى سليم طول ما هو draft.` },
            { lvl: 'تطبيق', t: R`اعمل gist فيه السكربت بتاعك وملف شرح، وبعد كده حدّث السكربت من نسخة معدّلة عندك، وغيّر اسم ملف الشرح، وهات رابط تشغيل مباشر. وقول تبعته لعميل ولا لأ ولو فيه رقم تليفونه.`, done: R`[[gh gist view ID --files]] فيه الاسمين الجداد، والمحتوى هو آخر نسخة، والرابط لسه نفسه.`, sol: R`~~~bash
gh gist create total.js how.md --desc 'Cart total, with notes'
id=$(gh gist list --limit 1 | awk '{print $1}')      # جوه $( ) مفيش سطر عناوين
gh gist edit "$id" total.js                           # ارفع نسختك المحلية الجديدة
gh gist rename "$id" how.md usage.md
gh gist view "$id" --files
gh gist view "$id" -r -f total.js | node -
~~~

~~~text التحديث
one
two
~~~

[[gh gist edit ID FILE]] بيقرا الملف من جهازك لو موجود بنفس الاسم. من غير اسم بيفتح المحرر.

رقم تليفون العميل؟ **لأ.** «secret» مش حماية، وأي نسخة قديمة بتفضل في تاريخ الـ gist حتى بعد ما تعدّله.` },
            { lvl: 'تحدي', t: R`اكتب [[get-latest.sh]]: ياخد ريبو ونمط اسم ملف وفولدر، وينزّل آخر نسخة ويتأكد منها، ولو النسخة اللي عندك هي الأخيرة ميعملش حاجة. ينفع يتشغّل كل يوم من cron.`, done: R`أول تشغيلة بتركّب، والتانية [[already on ...]]، ولو الـ checksum غلط الفولدر بيفضل على القديم.`, sol: R`~~~bash get-latest.sh
#!/usr/bin/env bash
# bash get-latest.sh OWNER/REPO PATTERN DIR: download the latest release's file, check it, and skip if we already have that version
set -euo pipefail
repo=$__{1:?repo} pattern=$__{2:?pattern} dir=$__{3:?dir}; mkdir -p "$dir"
tag=$(gh api "repos/$repo/releases/latest" --jq .tag_name 2> /dev/null) || { echo "no published release in $repo" >&2; exit 1; }
[ "$(cat "$dir/.version" 2> /dev/null || true)" = "$tag" ] && { echo "already on $tag"; exit 0; }
tmp=$(mktemp -d); trap 'rm -rf -- "$tmp"' EXIT
gh release download "$tag" -R "$repo" -p "$pattern" -p SHA256SUMS -D "$tmp"
(cd "$tmp" && sha256sum -c --quiet --ignore-missing SHA256SUMS)
rm -- "$tmp/SHA256SUMS"; mv -- "$tmp"/* "$dir/"; echo "$tag" > "$dir/.version"; echo "installed $tag: $(ls "$dir")"
~~~

~~~text أول مرة، وبعدها
installed v1.2.0: shop-1.2.0.tar.gz
already on v1.2.0
~~~

~~~text ريبو مالوش releases (رقم الخروج 1)
no published release in ahmed/shop
~~~

- **كله في فولدر مؤقت،** ومبينقلش غير بعد [[sha256sum -c]]. تنزيل اتقطع مبيبوّظش اللي شغال.
- **[[releases/latest]] مش أول سطر في القايمة:** أول سطر ممكن يبقى beta.
- **[[--ignore-missing]]:** ملف [[SHA256SUMS]] فيه سطور لملفات أنظمة تانية محدش نزّلها.
- **[[.version]]** هي اللي بتخلّي التشغيل اليومي رخيص: طلب واحد ويخرج.

لأداة على سيرفر، زوّد نسخة احتياطية من القديم وفحص إن الجديد بيشتغل ([[--version]]) قبل ما تبدّل.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`bash`, run: R`cat > rel.sh <<'X'
#!/usr/bin/env bash
# bash release.sh 1.2.0: test, tag, build, upload as a draft, check the download, then publish
set -euo pipefail
v=$__{1:?version, like 1.2.0}; tag=v$v name=$(basename "$(git rev-parse --show-toplevel)")
stop() { echo "STOP: $1" >&2; exit 1; }

[[ $v =~ ^[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.]+)?$ ]] || stop "$v is not a version like 1.2.0"
[ "$(git branch --show-current)" = main ] || stop "not on main"
[ -z "$(git status --porcelain)" ] || stop "uncommitted changes"
git fetch -q --tags origin
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || stop "main and origin/main differ: pull or push first"
! git rev-parse -q --verify "refs/tags/$tag" > /dev/null || stop "tag $tag already exists"
node --test > /dev/null 2>&1 || stop "tests fail"

out=$(mktemp -d); trap 'rm -rf -- "$out"' EXIT
git archive --format=tar.gz --prefix="$name-$v/" -o "$out/$name-$v.tar.gz" HEAD
(cd "$out" && sha256sum "$name-$v.tar.gz" > SHA256SUMS)

git tag -a "$tag" -m "$tag"; git push -q origin "$tag"
pre=(); [[ $v == *-* ]] && pre=(--prerelease)
gh release create "$tag" "$out/$name-$v.tar.gz" "$out/SHA256SUMS" --draft --verify-tag --generate-notes --title "$tag" $__{pre[@]+"$__{pre[@]}"} > /dev/null
echo "draft $tag is up"

mkdir "$out/check"; gh release download "$tag" -D "$out/check"
(cd "$out/check" && sha256sum -c --quiet SHA256SUMS) || stop "what was uploaded is not what was built: the draft stays for you to look at"
gh release edit "$tag" --draft=false > /dev/null
gh release view "$tag" --json url,isDraft,isPrerelease,assets --jq '"published \(.url) (\(.assets | length) files, prerelease: \(.isPrerelease))"'
X
git init -q --bare -b main s.git; git init -q -b main shop && cd shop && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false; echo hi > a.txt; echo S=1 > .env; git add a.txt; git commit -qm one; git remote add origin ../s.git; git push -q -u origin main
bash ../rel.sh 1.2 2>&1 | head -1; echo .env > .git/info/exclude; echo x > b.txt; bash ../rel.sh 1.2.0 2>&1 | head -1; rm b.txt
git tag v1.2.0; bash ../rel.sh 1.2.0 2>&1 | head -1
git archive --format=tar.gz --prefix=shop-1.2.0/ -o ../shop.tar.gz v1.2.0; cd ..; tar -tzf shop.tar.gz | tr '\n' ' '; echo
sha256sum shop.tar.gz > SUMS; sha256sum -c SUMS; echo broken >> shop.tar.gz; sha256sum -c SUMS > /dev/null 2>&1; echo "changed=$?"`, expect: [R`STOP: 1.2 is not a version like 1.2.0`, R`STOP: uncommitted changes`, R`STOP: tag v1.2.0 already exists`, R`shop-1.2.0/ shop-1.2.0/a.txt`, R`shop.tar.gz: OK`, R`changed=1`] },
          ],
        },
        {
          cmd: "gh search و alias و ruleset",
          title: "دوّر في GitHub كله، واعمل أوامرك الخاصة، واعرف قواعد الفرع",
          learn: R`تلاقي ريبو أو issue أو كود في GitHub كله بفلاتر دقيقة، وتحوّل أي أمر طويل لاسم قصير بياخد كلمات، وتعرف قبل ما ترفع إيه القواعد على main.`,
          out: R`[[gh bugs open]] بيشتغل كإنه أمر أصلي، و [[gh ruleset check main]] قالك إن main محتاجة PR وموافقة.`,
          desc: R`تلات أدوات صغيرة بتكمّل الوحدة. [[gh search]] بيدوّر برا الريبو بتاعك. و [[gh alias]] بيخلي الأوامر اللي بتكررها كلمة واحدة. و [[gh ruleset]] بيقرا قواعد الحماية، فتفهم ليه الـ push اترفض.`,
          example: R`gh search repos --topic nodejs --stars '>100000'
gh search issues 'coupon' --repo ahmed/shop
gh search code 'isTerminal' --repo cli/cli
gh alias set bugs 'issue list --label bug --state $1'
gh alias list
gh alias import aliases.yml
gh ruleset list
gh ruleset check main`,
          lines: [
            R`ريبوهات بموضوع معيّن وفوق ١٠٠ ألف نجمة. علامة [[>]] لازم بين علامتين.`,
            R`issues فيها كلمة في ريبو واحد.`,
            R`سطور كود فيها الكلمة دي.`,
            R`أمر جديد اسمه [[gh bugs]]. [[$1]] أول كلمة بعده.`,
            R`كل الأوامر اللي عملتها.`,
            R`ضيف مجموعة من ملف.`,
            R`قواعد الحماية على الريبو.`,
            R`القواعد اللي هتنطبق على فرع بالاسم ده.`,
          ],
          try: R`اعمل alias اسمه [[mine]] بيعرض الـ issues المفتوحة اللي عليك، وجرّبه، وبعدين زوّد كلمة: [[gh mine closed]] يعرض المقفول.`,
          sol: R`~~~bash
gh alias set mine 'issue list --assignee @me --state $1'
gh mine open
gh mine closed
gh mine            # not enough arguments for alias
~~~

لو عايز قيمة افتراضية لما مفيش كلمة، استخدم [[--shell]]:

~~~bash
gh alias set mine --clobber --shell 'gh issue list --assignee @me --state "$__{1:-open}"'
~~~`,
          teach: R`## ١. دوّر على ريبو

~~~text gh search repos --topic nodejs --stars '>100000' --json fullName,stargazersCount --jq '...'
freeCodeCamp/freeCodeCamp	460397
Chalarangelo/30-seconds-of-code	129785
electron/electron	124421
nodejs/node	122625
...
~~~

(التواريخ والأرقام في القسم ده من GitHub الحقيقي يوم كتابة الدرس.)

| الخيار | مثال |
|---|---|
| [[--language rust]] و [[--topic cli]] و [[--license mit]] | لغة الكود، أو موضوع صاحب الريبو حاطه، أو الرخصة |
| [[--stars '>1000']] و [[--stars 10..50]] | أكبر من، أو بين |
| [[--good-first-issues '>10']] | ريبوهات بترحّب بالمبتدئين |
| [[--updated '>2026-11-01']] و [[--archived=false]] | لسه عايش: حد حدّثه بعد التاريخ ده، ومش مقفول للقراية بس |
| [[--owner cli]] | في ريبوهات الحساب أو المؤسسة دي بس |
| [[--sort stars]] و [[--limit 50]] | الأكتر نجوم الأول، ولحد ٥٠ نتيجة بدل ٣٠ |

### فخ [[>]]

~~~bash
gh search repos --language go --stars >1000000 --limit 1     # غلط
~~~

~~~text الناتج
Invalid search query "1 language:go stars:--limit".
"--limit" is not a numeric value - please provide an integer value
~~~

الـ shell شاف [[>]] وقال «اكتب الناتج في ملف». اتعمل ملف فاضي اسمه [[1000000]] في فولدرك، و [[--stars]] خد الكلمة اللي بعدها. لو لقيت ملف اسمه رقم ومش فاكر جه منين، ده سببه. دايمًا [['>1000']].

---

## ٢. issues و PRs

~~~text gh search issues 'coupon' --repo ahmed/shop

Showing 1 of 1 issues

REPO        ID  TITLE                      LABELS  UPDATED
ahmed/shop  #1  Cart total ignores coupon  bug     about 5 days ago
~~~

| الأمر | بيجاوب على |
|---|---|
| [[gh search issues --assignee=@me --state=open]] | اللي عليا في كل الريبوهات |
| [[gh search prs --review-requested=@me --state=open]] | مين مستني مراجعتي |
| [[gh search prs --author=@me --merged --merged-at '>2026-12-01']] | أنا خلّصت إيه الشهر ده |
| [[gh search issues 'ECONNRESET' --repo nodejs/node --match title]] | حد قابل نفس الخطأ؟ |
| [[gh search issues --label 'good first issue' --language python --no-assignee]] | أبدأ أساهم منين؟ سهلة، وبلغتي، ومحدش ماسكها |

الفرق عن [[gh issue list]]: ده لكل GitHub، والتاني للريبو اللي انت فيه.

الاستبعاد بعلامة [[-]] لازم قبله [[--]]، وإلا [[gh]] هيفتكره خيار:

~~~text gh search issues --repo ahmed/shop -- '-label:bug'

Showing 2 of 2 issues

REPO        ID  TITLE                               LABELS                           UPDATED
ahmed/shop  #3  README: how to run the shop         documentation, good first issue  about 2 days ago
ahmed/shop  #2  Show shipping cost before checkout  enhancement                      about 3 days ago
~~~

من غيرها: [[unknown shorthand flag: 'l' in -label:bug]]. وعلى PowerShell محتاج [[gh --% search issues --repo ahmed/shop -- "-label:bug"]] (من help الأمر نفسه).

---

## ٣. كود و commits

~~~text gh search code 'isTerminal' --repo cli/cli --extension go --limit 3
cli/cli internal/update/update.go
	// IsTerminal determines if a file descriptor is an interactive terminal / TTY.
	func IsTerminal(f *os.File) bool {
	return isatty.IsTerminal(f.Fd()) || isatty.IsCygwinTerminal(f.Fd())

cli/cli pkg/iostreams/iostreams.go
	func isTerminal(f *os.File) bool {
	return ghTerm.IsTerminal(f) || isCygwinTerminal(f.Fd())
...
~~~

[[--filename package.json]] و [[--extension go]] و [[--language]] و [[--owner]]. أحسن استخدام: «المكتبة دي ناس بتستخدمها إزاي فعلًا؟» بدل ما تخمّن من التوثيق.

| | بيدوّر فين |
|---|---|
| [[gh search code]] | الفرع الأساسي بس، من غير regex |
| [[git grep]] | كل حاجة عندك، وأسرع، و regex |
| [[gh search commits 'fix typo' --repo cli/cli]] | رسايل الـ commits على GitHub |
| [[git log --grep]] | نفس الفكرة عندك |

الحدود في الدقيقة أقل من باقي الـ API:

~~~text gh api rate_limit --jq '.resources | {...}'
{
  "code_search": 10,
  "core": 5000,
  "graphql": 5000,
  "search": 30
}
~~~

[[core]] في الساعة، و [[search]] و [[code_search]] في **الدقيقة**. حلقة بحث محتاجة [[sleep]].

---

## ٤. [[gh alias]]: أوامرك انت

~~~text gh alias set bugs 'issue list --label bug --state $1'
- Creating alias for bugs: issue list --label bug --state $1
✓ Added alias bugs
~~~

~~~text gh bugs open

Showing 1 of 1 issue in ahmed/shop that matches your search

ID  TITLE                      LABELS  UPDATED
#1  Cart total ignores coupon  bug     about 5 days ago
~~~

| النوع | إزاي | إمتى |
|---|---|---|
| عادي | [[gh alias set prs 'pr list --author @me']] | أمر gh واحد. أي كلام زيادة بيتلزق في الآخر |
| بكلمات | [[$1]] و [[$2]] | لازم تديهم، وإلا [[not enough arguments for alias]] |
| shell | [[--shell]]، وبيتحفظ أوله [[!]] | فيه [[|]] أو [[$()]] أو أمرين |

حط الأمر بين [[']] مش [["]]. مع [["]] الـ shell بيبدّل [[$1]] بفاضي **ساعة الحفظ**.

الأسامي المحجوزة:

~~~text gh alias set pr 'issue list'
- Creating alias for pr: issue list
X Could not create alias pr: already a gh command or extension
~~~

~~~text gh alias set prs 'pr list --state all'   (موجود)
- Creating alias for prs: pr list --state all
X Could not create alias prs: name already taken, use the --clobber flag to overwrite it
~~~

الأول مستحيل (أمر أصلي)، والتاني [[--clobber]] بيبدّله.

### ملف للفريق

~~~yaml aliases.yml
co: pr checkout
ready: pr ready
wip: pr create --draft --fill
last: run list --limit 1
~~~

~~~text gh alias import aliases.yml
- Importing aliases from file "aliases.yml"
X Could not import alias co: name already taken
✓ Added alias last
✓ Added alias ready
✓ Added alias wip
~~~

[[co]] موجود أصلًا مع كل تسطيب. الباقي اتضاف. [[gh alias delete NAME]] لواحد، و [[--all]] للكل.

الأوامر محفوظة في [[~/.config/gh/config.yml]] (وعلى ويندوز [[%AppData%\GitHub CLI\config.yml]])، فجهاز جديد = [[gh alias import]] من ملفك.

لو الـ alias كبر لحد ما بقى سطرين، حوّله سكربت أو extension: [[gh extension create]].

---

## ٥. [[gh ruleset]]: ليه الـ push اترفض؟

ريبو الشغل غالبًا main فيه محمية. بدل ما تجرّب وتترفض:

~~~text gh ruleset check main
4 rules apply to branch main in repo ahmed/shop

- deletion
  (configured in ruleset 501 from repository ahmed/shop)

- non_fast_forward
  (configured in ruleset 501 from repository ahmed/shop)

- pull_request: [dismiss_stale_reviews_on_push: true] [required_approving_review_count: 1]
  (configured in ruleset 501 from repository ahmed/shop)

- required_status_checks: [required_status_checks: [map[context:test]]] [strict_required_status_checks_policy: true]
  (configured in ruleset 501 from repository ahmed/shop)
~~~

| القاعدة | معناها |
|---|---|
| [[deletion]] | محدش يقدر يمسح الفرع، ولا بالغلط |
| [[non_fast_forward]] | مفيش force push |
| [[pull_request]] | مفيش push مباشر: لازم PR، وكام موافقة |
| [[required_status_checks]] | فحوصات لازم تخضر |

[[gh ruleset check feature/x]] قال [[0 rules apply]]: فروع الشغل حرة.

~~~text gh ruleset list

Showing 1 of 1 rulesets in ahmed/shop and its parents

ID   NAME          SOURCE             STATUS  RULES
501  protect main  ahmed/shop (repo)  active  4
~~~

| الأمر | بيعرض |
|---|---|
| [[gh ruleset list]] | كل المجموعات، ومنها اللي جاية من المؤسسة |
| [[gh ruleset view 501]] | واحدة بتفاصيلها، ومين يقدر يتخطاها |
| [[gh ruleset check BRANCH]] | اللي ينطبق على الفرع ده، حتى لو الفرع لسه متعملش |

الأوامر دي بتقرا بس. الإنشاء والتعديل من الموقع (Settings ثم Rules)، أو [[gh api -X POST repos/{owner}/{repo}/rulesets]].

اللي بيطلع فاضي مع إن الـ push بيترفض؟ غالبًا الريبو على النظام القديم (branch protection): [[gh api repos/{owner}/{repo}/branches/main/protection]]، ودي محتاجة admin.

---

## الخلاصة

- أي [[>]] في البحث بين علامتين.
- بحث للكل: [[gh search]]. للريبو ده: [[gh issue list --search]].
- أمر كتبته تلات مرات = alias.
- قبل أول push على ريبو جديد: [[gh ruleset check main]].`,
          deep: {
            why: R`تلاتتهم بيوفّروا نفس الحاجة: التخمين. مش بتخمّن حد قابل الخطأ ده قبلك ولا لأ، ولا بتفتكر أمر من ٦٠ حرف، ولا بتكتشف القواعد من رسالة رفض.`,
            how: R`[[gh search]] بيبني نص بحث من الخيارات ([[--stars '>1000']] بتبقى [[stars:>1000]]) ويبعته لنفس محرك الموقع. زوّد [[--web]] وهتشوفه. والـ alias استبدال نص قبل التنفيذ: العادي بيتحوّل لكلمات [[gh]]، و [[!]] بيتبعت لـ [[sh]] (على ويندوز اللي جاي مع Git). والـ ruleset بيتطبّق على السيرفر ساعة الـ push، فمفيش hook محلي يقدر يتخطاه.`,
            when: R`alias للي بتكتبه انت. لو الفريق كله محتاجه في CI، حطه سكربت في الريبو: الـ alias مش موجود على الجهاز التاني.`,
            mistakes: R`تنسى العلامات حوالين [[>]]. وتحفظ alias بعلامتين مزدوجتين فـ [[$1]] تختفي. وتعتمد على alias جوه سكربت بيتشغّل على جهاز تاني. وتلف ٢٠٠ بحث من غير [[sleep]] وتاخد [[HTTP 403: API rate limit exceeded]].`,
          },
          ref: [
            { t: "GitHub CLI manual: gh search", url: "https://cli.github.com/manual/gh_search" },
            { t: "GitHub CLI manual: gh alias", url: "https://cli.github.com/manual/gh_alias" },
            { t: "GitHub CLI manual: gh ruleset", url: "https://cli.github.com/manual/gh_ruleset" },
            { t: "GitHub Docs: Understanding the search syntax", url: "https://docs.github.com/en/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax" },
            { t: "GitHub Docs: About rulesets", url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets" },
          ],
          pre: [{ to: "git/gh issue و gh label" }, { to: "git/gh api و --json و --jq" }],
          practice: [
            { lvl: 'سريع', t: R`حوّل لأمر [[gh search]]: (١) مكتبات Python فوق ٥٠٠٠ نجمة ورخصتها MIT. (٢) الـ PRs بتاعتك اللي اندمجت السنة دي. (٣) حد كتب issue في ريبو [[nodejs/node]] عنوانها فيه [[EADDRINUSE]]. (٤) كل issues ريبو ماعدا اللي عليها [[docs]].`, done: R`أربع أوامر بيشتغلوا من غير خطأ، ومفيش ملف غريب اتعمل في الفولدر.`, sol: R`~~~bash
gh search repos --language python --stars '>5000' --license mit --sort stars
gh search prs --author=@me --merged --merged-at '>=2026-01-01'
gh search issues 'EADDRINUSE' --repo nodejs/node --match title
gh search issues --repo ahmed/shop -- '-label:docs'
~~~

الرابع من غير [[--]]:

~~~text gh search issues --repo ahmed/shop '-label:bug'
unknown shorthand flag: 'l' in -label:bug
~~~

مش متأكد من الفلتر؟ زوّد [[--web]] وشوف النص اللي اتبعت.` },
            { lvl: 'تطبيق', t: R`اعمل alias اسمه [[who]] بياخد اسم حد ويعرض عناوين الـ issues اللي عليه في الريبو ده. من غير اسم: اللي عليك انت.`, done: R`[[gh who]] و [[gh who sara]] شغالين، و [[gh alias list]] بيعرضه كامل وفيه [[$__{1:-@me}]].`, sol: R`~~~bash
gh alias set who --shell 'gh issue list --assignee "$__{1:-@me}" --json number,title --jq ".[] | \"#\(.number) \(.title)\""'
~~~

~~~text gh who
#3 README: how to run the shop
~~~

- [[--shell]] عشان [[$__{1:-@me}]] دي لغة الـ shell، مش بتاعة [[gh]].
- [[']] برا و [["]] جوه: لو عكستهم، [[$1]] هيتبدّل وانت بتحفظ. اتأكد بـ [[gh alias list]]: لازم تشوف العلامة نفسها مش قيمتها.

العلامات جوه بعضها متعبة؟ حطه في ملف YAML و [[gh alias import]]، أو استخدم [[@tsv]] ومفيش علامات خالص.` },
            { lvl: 'سريع', t: R`من ناتج [[gh ruleset check main]] في الشرح، قول إيه اللي هيحصل: (١) [[git push]] على main. (٢) [[git push --force]] على [[feature/x]]. (٣) [[gh pr merge]] والفحص [[test]] أخضر ومفيش موافقة. (٤) موافقة من إمبارح، ورفعت commit من ساعة.`, done: R`أربع إجابات، وكل واحدة معاها اسم القاعدة.`, sol: R`1. **مرفوض:** [[pull_request]]. لازم PR.
2. **بيعدّي:** مفيش قواعد على [[feature/x]]، و [[non_fast_forward]] على main بس.
3. **مرفوض:** [[required_approving_review_count: 1]].
4. **مرفوض:** [[dismiss_stale_reviews_on_push: true]]، يعني الـ commit الجديد لغى الموافقة.

وفيه واحدة سهل تعدّي عليها: [[strict_required_status_checks_policy: true]]، يعني الفرع لازم يكون محدّث من main قبل الدمج، و [[gh pr update-branch]] هتبقى جزء من يومك.` },
            { lvl: 'تطبيق', t: R`حالة: لقيت في فولدر المشروع ملف فاضي اسمه [[1000]]، وزميلك رفعه في commit. جه منين؟ واكتب إزاي تتأكد من السبب، وتشيله، وتمنعه.`, done: R`عرفت الأمر اللي عمله، والملف مش في آخر commit.`, sol: R`أمر فيه [[>1000]] من غير علامات، غالبًا [[gh search repos --stars >1000]]. الـ shell عمل الملف **قبل** ما [[gh]] يشتغل أصلًا.

~~~bash
git log --oneline --diff-filter=A -- 1000   # مين ضافه وإمتى
history | grep -E '>[0-9]'                  # الأمر نفسه
git rm 1000 && git commit -m 'chore: remove a file made by a stray redirect'
~~~

المنع: [[git status]] قبل كل [[git add]]، و [[git add FILE]] بدل [[git add .]]. وفي bash: [[set -o noclobber]] بيمنع [[>]] يكتب فوق ملف موجود (بس مبيمنعش ملف جديد).` },
            { lvl: 'تحدي', t: R`اكتب [[oss-finder.sh]]: يديله لغة، ويطلعلك issues للمبتدئين محدش ماسكها، في ريبوهات اتحدّثت في آخر شهر، ومن غير ما يعدّي حد البحث.`, done: R`بيطبع قايمة روابط قصيرة، وكل issue فيها مفتوحة ومن غير assignee لما تفتحها، ومفيش 403.`, sol: R`~~~bash oss-finder.sh
#!/usr/bin/env bash
# bash oss-finder.sh LANGUAGE [min-stars]: open beginner issues that nobody took, in repos that are alive
set -euo pipefail
lang=$__{1:?language} stars=$__{2:-500}; since=$(date -u -d '30 days ago' +%F 2> /dev/null || date -u -v-30d +%F)
gh search repos --language "$lang" --stars ">=$stars" --good-first-issues '>=3' --archived=false --updated ">=$since" --sort updated --limit 5 --json fullName --jq '.[].fullName' |
while read -r repo; do
  gh search issues --repo "$repo" --label 'good first issue' --state open --no-assignee --created ">=$since" --limit 2 --json repository,number,title,commentsCount \
    --jq '.[] | select(.commentsCount < 5) | "\(.repository.nameWithOwner)#\(.number)  \(.title[0:60])"' < /dev/null
  sleep 2
done
~~~

~~~bash
bash oss-finder.sh go 2000
~~~

- **فلتر الريبو الأول:** [[--archived=false --updated]]. issue سهلة في مشروع ميت محدش هيراجع الـ PR بتاعها.
- **[[commentsCount < 5]]:** لو فيها ١٥ تعليق غالبًا فيه ناس بتتكلم عليها خلاص.
- **[[sleep 2]]:** حد البحث ٣٠ طلب في الدقيقة.
- **[[< /dev/null]]** عشان [[gh]] مياكلش باقي سطور الـ [[while]].
- **[[date]] مرتين:** شكل GNU، ولو فشل شكل الماك.

اتشغّل على GitHub الحقيقي وطلّع نتايج، وهتلاقي فيها ريبوهات اسمها غريب وعدد نجومها كبير: بص على الـ commits والناس قبل ما تحط وقتك. وبعد ما تختار: اقرا [[CONTRIBUTING.md]]، وعلّق «هاخدها» الأول.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GH_CONFIG_DIR="$PWD/cfg"; unset GH_TOKEN GITHUB_TOKEN
gh alias set bugs 'issue list --label bug --state $1' > /dev/null 2>&1; gh alias list | grep bugs
gh bugs 2>&1 | head -1
gh alias set pr 'issue list' 2>&1 | grep -o 'already a gh command or extension'
gh alias set hi --shell 'echo "hi $__{1:-nobody}"' > /dev/null 2>&1; gh hi; gh hi sara
printf 'last: run list --limit 1\nwip: pr create --draft --fill\n' > a.yml; gh alias import a.yml > /dev/null 2>&1; gh alias list | wc -l | tr -d ' '
gh alias delete --all > /dev/null 2>&1; echo "left: $(gh alias list 2> /dev/null | wc -l | tr -d ' ')"
gh search repos x --stars >1000 --limit 1 > /dev/null 2>&1; ls 1000`, expect: [R`bugs: issue list --label bug --state $1`, R`not enough arguments for alias`, R`already a gh command or extension`, R`hi nobody`, R`hi sara`, R`left: 0`, R`1000`] },
          ],
        },
        {
          cmd: "جرّب gh (أو أي CLI) على API وهمي بدل الحقيقي",
          title: "تجرّب سكربت بيستخدم gh من غير ما تلمس GitHub الحقيقي: سيرفر Node صغير بيرد على المسارات، و GH_HOST و GH_TOKEN و HTTP_PROXY بيوجّهوا gh له، ولوج السيرفر بيقولك المسار الجاي اللي محتاج تعلّمه. وفخين: Go مبيحلّش *.localhost، والسيرفر القديم ماسك البورت",
          learn: R`تبني API وهمي بيطبع كل طلب ويرد على المسارات اللي علّمتهاله بس، وتوجّه له [[gh]] بمتغيرات بيئة (من غير ما تغيّر إعداداتك ولا توكن حقيقي)، وتمشي بدورة: شغّل الأمر ← اقرا اللوج ← علّم المسار ← كرر. وتعرف حدود الطريقة: الوهمي بيثبت شكل الأداة مش سلوك الخدمة، وتعرف تلاقي مين ماسك البورت لما التعديل «مش بيظهر».`,
          out: R`[[gh api user --jq .login]] = [[lab-user]] من السيرفر الوهمي. [[gh repo view lab-org/shop]] الأول: [[HTTP 404: Not Found (fake) (http://api.github.localhost/graphql)]]، واللوج [[404 POST /graphql]]. بعد ما علّمته: [[name: lab-org/shop]]. ومن غير [[HTTP_PROXY]]: [[lookup api.github.localhost: no such host]].`,
          desc: R`عندك سكربت بيعمل [[gh repo view]] و [[gh api]] ومحتاج تجرّبه (أو تكتب له اختبار) من غير ما يعمل حاجة على GitHub بجد.
1. **السيرفر الوهمي:** Node بيطبع [[METHOD path]] لكل طلب، وبيرد بـ JSON للمسارات اللي في جدول، و [[404]] للباقي.
2. **التوجيه:** [[GH_HOST=github.localhost]] (اسم gh بيعامله كسيرفر تطوير على HTTP)، و [[GH_TOKEN]] مخترع، و [[GH_CONFIG_DIR]] فولدر فاضي (عشان إعداداتك الحقيقية متتقريش)، و [[HTTP_PROXY]] على السيرفر الوهمي.
3. **الدورة:** الأمر وقع بـ [[404]]؟ اللوج بيقول [[404 POST /graphql]] ← ضيف المسار ← شغّل تاني.
4. **فخ ١:** من غير [[HTTP_PROXY]]، gh (مكتوب بـ Go) قال [[lookup api.github.localhost: no such host]] مع إن [[curl]] على نفس الاسم اشتغل.
5. **فخ ٢:** عدّلت السيرفر وشغّلته تاني والنتيجة زي ما هي: [[EADDRINUSE]]، والقديم لسه شغال. [[Get-NetTCPConnection -LocalPort]] بيقولك مين.
6. **الحد:** [[gh issue list]] رجّع ولا حاجة و [[exit=0]]: الوهمي مبيعرفش issues. القواعد الحقيقية من الوثائق.`,
          example: R`node fake.js 8792 &
export GH_HOST=github.localhost GH_TOKEN=lab-token-123 GH_CONFIG_DIR="$PWD/ghcfg" HTTP_PROXY=http://127.0.0.1:8792
gh api user --jq .login
gh repo view lab-org/shop
GH_DEBUG=api gh api user 2>&1 | grep -E "Request to|lookup"
Get-NetTCPConnection -LocalPort 8794 -State Listen | Select-Object LocalPort, OwningProcess`,
          lines: [
            R`بيشغّل السيرفر الوهمي في الخلفية على بورت ٨٧٩٢. كل طلب هيتطبع في الترمنال ده.`,
            R`أربع متغيرات للشيل ده بس: السيرفر اللي gh يعتبره GitHub، وتوكن مخترع (gh مش هيطلب login)، وفولدر إعدادات فاضي، والـ proxy اللي كل طلبات HTTP تروحله.`,
            R`[[gh api]] بيطلب [[GET /user]]، والوهمي بيرد [[{"login":"lab-user"}]]، و [[--jq .login]] بيطلّع الاسم.`,
            R`[[gh repo view]] بيستخدم GraphQL ([[POST /graphql]]). أول مرة: [[404]] من الوهمي، لحد ما تعلّمه المسار.`,
            R`[[GH_DEBUG=api]] بيطبع كل طلب gh بيبعته (والتوكن متغطّي). منه عرفنا الرابط بالظبط وسبب فشل الاتصال.`,
            R`PowerShell: مين ماسك البورت؟ [[OwningProcess]] = رقم العملية، و [[Get-Process -Id]] بيقولك اسمها.`,
          ],
          try: R`شغّل السيرفر الوهمي، وجرّب [[gh api repos/lab-org/shop]]. اقرا اللوج: أنهي مسار اتطلب؟ ضيفه للجدول برد فيه [[name]] و [[default_branch]]، وشغّل تاني.`,
          teach: R`## ١. السيرفر الوهمي

~~~js fake.js
// fake GitHub API: logs every request, answers only the routes we taught it
const http = require('http');
const port = +process.argv[2] || 8792;
const routes = {
  'GET /user': () => ({ login: 'lab-user', id: 1 }),
};
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://' + req.headers.host);   // works for "/user" and for proxy-style "http://api.github.localhost/user"
  const key = req.method + ' ' + u.pathname;
  const route = routes[key];
  console.log(route ? 200 : 404, key);
  res.writeHead(route ? 200 : 404, { 'content-type': 'application/json', 'x-oauth-scopes': 'repo' });
  res.end(JSON.stringify(route ? route(u) : { message: 'Not Found (fake)' }));
}).listen(port, () => console.log('fake api on', port));
~~~

- **[[routes]]:** جدول «طلب ← رد». أي حاجة مش فيه = [[404]] برسالة فيها [[(fake)]] عشان تعرف إن الرد من الوهمي.
- **[[new URL(req.url, …)]]:** لما الطلب جاي عن طريق proxy، [[req.url]] بيبقى الرابط كامل ([[http://api.github.localhost/user]]) مش [[/user]] بس. [[URL]] بيفصل الـ path في الحالتين.
- **[[console.log]] لكل طلب:** ده أهم سطر. هو اللي بيقولك الأداة طلبت إيه.

## ٢. وجّه gh للوهمي

~~~bash
node fake.js 8792 &
export GH_HOST=github.localhost GH_TOKEN=lab-token-123 GH_CONFIG_DIR="$PWD/ghcfg" HTTP_PROXY=http://127.0.0.1:8792
gh api user
gh api user --jq .login
~~~

~~~text
{"login":"lab-user","id":1}
lab-user
~~~

| المتغير | ليه |
|---|---|
| [[GH_HOST=github.localhost]] | gh بيعامل الاسم ده كسيرفر تطوير: بيكلّمه بـ HTTP على [[api.github.localhost]] مش HTTPS على GitHub |
| [[GH_TOKEN=lab-token-123]] | توكن مخترع، فـ gh مش هيطلب login ومش هيستخدم توكنك |
| [[GH_CONFIG_DIR=…/ghcfg]] | فولدر فاضي بدل إعدادات gh بتاعتك (aliases، hosts، توكنات) |
| [[HTTP_PROXY=http://127.0.0.1:8792]] | كل طلب HTTP يروح للوهمي (الفخ الأول تحت بيشرح ليه محتاجينه) |

ولأن كله [[export]] في الشيل ده، تقفله وكل حاجة ترجع زي ما كانت. ([[export]] في ملف اختبار، أو [[env VAR=… gh …]] لأمر واحد.)

## ٣. الفخ الأول: [[curl]] شايف السيرفر و gh لأ

من غير [[HTTP_PROXY]]، والوهمي على بورت ٨٠:

~~~bash
curl -s http://api.github.localhost/user
GH_DEBUG=api gh api user 2>&1 | grep -E "Request to|lookup"
~~~

~~~text
{"login":"lab-user","id":1}
* Request to http://api.github.localhost/user
* dial tcp: lookup api.github.localhost: no such host
lookup api.github.localhost: no such host
~~~

[[curl]] بيعامل أي اسم بيخلص بـ [[.localhost]] كـ [[127.0.0.1]] من نفسه. gh مكتوب بـ Go، والـ resolver بتاعه على ويندوز بيسأل الـ DNS العادي، واللي مبيعرفش [[api.github.localhost]]. نفس الاسم، أداتين، نتيجتين. الحل من غير ما تعدّل ملف [[hosts]] (محتاج admin): [[HTTP_PROXY]]: gh بيبعت الطلب للـ proxy بالرابط كامل، والـ proxy (الوهمي نفسه) هو اللي بيرد، فمحدش محتاج يحل الاسم.

## ٤. الدورة: شغّل ← اقرا اللوج ← علّم ← كرر

~~~bash
gh repo view lab-org/shop
~~~

~~~text
HTTP 404: Not Found (fake) (http://api.github.localhost/graphql)
~~~

~~~text لوج الوهمي
200 GET /user
200 GET /user
404 POST /graphql
~~~

[[gh repo view]] مبيستخدمش REST؛ بيبعت استعلام GraphQL. ضيف رد:

~~~js fake2.js (الجدول بس)
const routes = {
  'GET /user': () => ({ login: 'lab-user', id: 1 }),
  'POST /graphql': () => ({ data: { repository: { id: 'R_1', name: 'shop', owner: { login: 'lab-org' },
    description: 'lab shop (fake)', url: 'http://github.localhost/lab-org/shop', readme: null,
    defaultBranchRef: { name: 'main' }, isPrivate: false, isArchived: false, hasIssuesEnabled: true } } }),
};
~~~

~~~bash
gh repo view lab-org/shop
gh repo view lab-org/shop --json name,description,defaultBranchRef
~~~

~~~text
name:	lab-org/shop
description:	lab shop (fake)
{"defaultBranchRef":{"name":"main"},"description":"lab shop (fake)","name":"shop"}
~~~

~~~text لوج الوهمي
200 POST /graphql
404 GET /repos/lab-org/shop/readme
200 POST /graphql
~~~

لاحظ [[404 GET /repos/lab-org/shop/readme]]: gh جرّب يجيب الـ README، ولما لقى [[404]] كمّل من غيره. اللوج بيوريك حتى الطلبات اللي الأداة بتتحمل فشلها. عايز الـ README يظهر؟ ضيف المسار ده.

لو مش عارف الأداة بتبعت إيه في الـ body: [[GH_DEBUG=api]] بيطبعه، أو خلي الوهمي يطبع [[req]] كله.

## ٥. الفخ التاني: «عدّلت السيرفر ومفيش فرق»

~~~bash
node fake2.js 8794
~~~

~~~text
Error: listen EADDRINUSE: address already in use :::8794
  code: 'EADDRINUSE',
~~~

النسخة القديمة لسه شغالة في الخلفية وماسكة البورت، فالجديدة وقعت (ولو كانت في الخلفية بـ [[&]] ممكن متاخدش بالك من الرسالة)، و gh لسه بيكلّم القديمة. مين؟

~~~powershell
Get-NetTCPConnection -LocalPort 8794 -State Listen | Select-Object LocalPort, OwningProcess, @{n="Name";e={(Get-Process -Id $_.OwningProcess).ProcessName}}
~~~

~~~text
LocalPort OwningProcess Name
--------- ------------- ----
     8794          3060 node
~~~

~~~text Git Bash: netstat -ano | grep ":8794 .*LISTEN"
  TCP    0.0.0.0:8794           0.0.0.0:0              LISTENING       3060
  TCP    [::]:8794              [::]:0                 LISTENING       3060
~~~

اقفل العملية دي بالذات ([[Stop-Process -Id 3060]] أو [[kill]] لو انت اللي شغّلتها من نفس الشيل) وشغّل الجديدة. على لينكس: [[ss -ltnp 'sport = :8794']]. والأحسن: السيرفر يطبع رقم نسخة أو تاريخ أول ما يشتغل، فتعرف من اللوج أنهي نسخة بترد.

## ٦. الحد: الوهمي بيثبت الشكل، مش القواعد

~~~bash
gh issue list -R lab-org/shop; echo "exit=$?"
~~~

~~~text
exit=0
~~~

ولا حاجة، و [[exit=0]]. الوهمي بيرد بنفس الـ repository على أي GraphQL، فمفيش [[issues]] في الرد، و gh اعتبرها «قايمة فاضية». يعني:

- الوهمي بيثبت إن سكربتك بيبعت الطلبات الصح ويقرا الردود الصح (الشكل).
- مش بيثبت الصلاحيات، ولا حدود الطلبات (rate limits)، ولا رسايل الأخطاء الحقيقية، ولا إن GitHub بيرجّع نفس الحقول. دول من الوثائق، أو من تجربة واحدة على ريبو تجارب حقيقي في الآخر.
- اختبار بيعدّي على الوهمي ممكن يعدّي «بالصدفة» زي هنا: لو سكربتك بيقول «مفيش issues مفتوحة» كان هيبقى غلط وهو أخضر.`,
          deep: {
            why: R`أي أداة بتكلّم API هي في الآخر طلبات HTTP. لو انت اللي بترد على الطلبات دي، تقدر تجرّب كل الحالات (نجاح، 404، رد غريب) في ثانية، من غير شبكة ولا حساب ولا خوف إنك تمسح ريبو. والأداة نفسها مش محتاجة تتغيّر: متغيرات البيئة بتوجّهها.`,
            how: R`(١) سيرفر بيطبع كل طلب ويرد من جدول. (٢) وجّه الأداة: اسم السيرفر ([[GH_HOST]] أو [[--api-url]] أو [[BASE_URL]] حسب الأداة)، وتوكن مخترع، وفولدر إعدادات فاضي، و proxy لو الاسم مبيتحلّش. (٣) شغّل الأمر، واقرا اللوج، وضيف المسار الناقص بأقل رد يرضي الأداة، وكرر. (٤) قبل ما تصدّق أي تعديل في السيرفر: اتأكد إن النسخة الجديدة هي اللي شغالة (البورت). (٥) اكتب في الاختبار نفسه إيه اللي الوهمي **مش** بيختبره.`,
            when: R`اختبار سكربت release أو CI بيستخدم [[gh]]، وتجربة أداة CLI جديدة قبل ما تديها توكن حقيقي، وتطوير أداة بتكلّم API لسه مش جاهز، وإعادة إنتاج bug بيحصل مع رد معين من الخدمة.`,
            mistakes: R`- تنسى [[GH_CONFIG_DIR]] فـ gh يستخدم إعداداتك (alias أو host) وانت مش واخد بالك.
- تفتكر إن [[curl]] شغال يبقى أي أداة هتشوف نفس الاسم.
- تعدّل السيرفر وتجرّب على النسخة القديمة.
- تخلّي الوهمي يرد بنفس الرد على كل حاجة، فاختبارات تعدّي غلط.
- تحط توكن حقيقي في [[GH_TOKEN]] وانت بتجرّب الوهمي.`,
          },
          sol: R`اتجرّب على ويندوز من Git Bash: gh 2.103.2، و Node 24 للسيرفر الوهمي، و [[pwsh]] لـ [[Get-NetTCPConnection]]. كل الأسماء والتوكن مخترعة، ومفيش ولا طلب راح لـ GitHub. معاملة [[github.localhost]] كسيرفر HTTP من سلوك gh نفسه في التجربة ([[Request to http://api.github.localhost/user]] في [[GH_DEBUG]])؛ أمر [[ss]] من وثائق لينكس.`,
          ref: [
            { t: "gh environment variables (GH_HOST, GH_TOKEN, GH_CONFIG_DIR, GH_DEBUG)", url: "https://cli.github.com/manual/gh_help_environment" },
            { t: "gh api", url: "https://cli.github.com/manual/gh_api" },
            { t: "Go net/http ProxyFromEnvironment (HTTP_PROXY)", url: "https://pkg.go.dev/net/http#ProxyFromEnvironment" },
            { t: "Get-NetTCPConnection", url: "https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-nettcpconnection" },
          ],
          practice: [
            { lvl: 'سريع', t: R`من غير ما تشغّل: لو نسيت [[GH_CONFIG_DIR]] وانت عامل alias اسمه [[rv]] لـ [[repo view]] في إعدادات gh بتاعتك، و [[GH_TOKEN]] مش متحط، إيه اللي ممكن يحصل لما تجرّب على الوهمي؟`, done: R`قلت إن gh هيقرا إعداداتك الحقيقية (الـ alias والتوكن المحفوظ لـ github.com) وممكن يكلّم GitHub الحقيقي لو [[GH_HOST]] اتشال.`, sol: R`**الإجابة:**

- gh بيقرا [[config.yml]] و [[hosts.yml]] من فولدر إعداداته العادي، فالـ alias [[rv]] هيشتغل في التجربة (والاختبار هيعدّي عندك ويقع عند غيرك).
- من غير [[GH_TOKEN]]، gh هيدوّر على توكن محفوظ للـ host. لـ [[github.localhost]] مفيش، فهيقول إنك مش عامل login. بس لو [[GH_HOST]] اتشال في سطر (أو في subshell)، هيرجع لـ github.com بتوكنك الحقيقي.
- عشان كده التلاتة مع بعض: [[GH_HOST]] و [[GH_TOKEN]] مخترع و [[GH_CONFIG_DIR]] فاضي. الفولدر الفاضي بيضمن إن مفيش حاجة من جهازك بتدخل التجربة.` },
            { lvl: 'تطبيق', t: R`علّم الوهمي [[gh api repos/lab-org/shop]]: شغّل الأمر، واقرا اللوج، وضيف المسار برد فيه [[name]] و [[default_branch]] و [[private]]، وبعدين [[gh api repos/lab-org/shop --jq .default_branch]].`, done: R`اللوج قال [[404 GET /repos/lab-org/shop]] وبعد التعديل [[200]]، والناتج [[main]].`, sol: R`~~~js fake3.js (سطر زيادة في الجدول)
  'GET /repos/lab-org/shop': () => ({ name: 'shop', full_name: 'lab-org/shop', default_branch: 'main', private: false }),
~~~

~~~text قبل التعديل
$ gh api repos/lab-org/shop
{"message":"Not Found (fake)"}gh: Not Found (fake) (HTTP 404)
لوج: 404 GET /repos/lab-org/shop
~~~

~~~text بعد التعديل (وبعد ما اتأكدت إن القديم اتقفل)
$ gh api repos/lab-org/shop --jq .default_branch
main
لوج: 200 GET /repos/lab-org/shop
~~~

- [[gh api]] بيطبع جسم الرد حتى مع 404، وبعده سطر الخطأ، والـ exit code مش صفر.
- الرد فيه الحقول اللي سكربتك محتاجها بس. GitHub الحقيقي بيرجّع عشرات الحقول، ولو سكربتك اعتمد على حقل مش في الوهمي هتعرف من [[null]] في الناتج.` },
            { lvl: 'تحدي', t: R`خلّي الوهمي يفرّق بين الريبوهات: [[lab-org/shop]] موجود و [[lab-org/ghost]] مش موجود (404 بنفس شكل رسالة GitHub: [[{"message":"Not Found"}]])، واكتب سكربت bash بيستخدم [[gh api]] ويطبع [[exists]] أو [[missing]] من الـ exit code. جرّبه على الاتنين.`, done: R`[[shop: exists]] و [[ghost: missing]]، والوهمي طبع [[200]] و [[404]].`, sol: R`~~~js fake4.js (الجزء المهم)
const repos = { 'lab-org/shop': { name: 'shop', default_branch: 'main' } };
// ... جوه الـ handler، قبل الجدول:
const m = u.pathname.match(/^\/repos\/([^/]+\/[^/]+)$/);
if (req.method === 'GET' && m) {
  const r = repos[m[1]];
  console.log(r ? 200 : 404, key);
  res.writeHead(r ? 200 : 404, { 'content-type': 'application/json' });
  return res.end(JSON.stringify(r || { message: 'Not Found' }));
}
~~~

~~~bash check-repos.sh
for r in lab-org/shop lab-org/ghost; do
  if gh api "repos/$r" --silent 2>/dev/null; then echo "$__{r#*/}: exists"; else echo "$__{r#*/}: missing"; fi
done
~~~

~~~text
shop: exists
ghost: missing
لوج: 200 GET /repos/lab-org/shop
لوج: 404 GET /repos/lab-org/ghost
~~~

- الـ regex بيطلّع [[owner/name]] من المسار، فمسار واحد بيخدم كل الريبوهات.
- [[--silent]]: gh ميطبعش الرد، والسكربت بيعتمد على الـ exit code بس.
- [[$__{r#*/}]]: اسم الريبو من غير الـ owner.
- اللي الوهمي **مش** بيختبره: إن GitHub بيرجّع 404 كمان لريبو private انت مش عندك صلاحية عليه (مش 403)، حسب وثائق GitHub. لو سكربتك بيقول «missing»، ممكن يكون موجود ومخفي عنك.` },
          ],
        },
        {
          cmd: "سكربت انتظار الـ CI قال «عدّى» وهو ماشافش حاجة",
          title: "سكربت بيستنى الـ CI قال «CI done» و exit 0، والحقيقة إن gh كان فاشل أو القايمة فاضية: الانتظار يتأكد إن الأمر نجح، ويفرّق «فاضي» عن «خلص»، ويدوّر على completed/success مش على غياب كلمة. و job اتلغى من غير ولا step",
          learn: R`تعرف ليه حلقة بتعدّ [[queued|in_progress]] وتخرج لما العدد صفر بتنجح غلط في حالتين (gh فشل، أو [[--commit]] بالهاش القصير رجّع [[[]]])، وتكتب حلقة انتظار بتفحص رقم خروج [[gh]] الأول، وبتعتبر القايمة الفاضية «لسه»، وبتخرج بـ 0 بس لما كل run يبقى [[completed success]]، وبحد أقصى. وتعرف تقرا job اتلغى من غير ولا step (الـ runner ماستلمش الشغل) وتعيده بـ [[gh run rerun --failed]].`,
          out: R`السكربت الغلط: [[CI done]] و [[exit=0]] والسيرفر مقفول، ونفس الكلام بالهاش القصير. السكربت الصح: [[try 1: gh failed: failed to get runs: …]] و [[gave up after 2 tries]] و [[exit=2]]، و [[not green: lessons]] و [[exit=1]] لما run اتلغى، و [[all green: 2 runs]] و [[exit=0]].`,
          desc: R`بعد push، سكربت بيلف على [[gh run list]] ويخرج لما «مفيش حاجة لسه شغالة». خرج بسرعة وقال [[CI done]]، فكمّلت. الـ runs كانت لسه شغالة، وواحد منهم اتلغى بعدها.
1. **العَرَض:** [[CI done]] و exit 0 في أول لفة.
2. **التضييق:** شغّلت [[gh run list]] بإيدك: [[failed to get runs: … proxyconnect tcp …]] و exit 1 (النت وقع لحظتها). ومرة تانية بالهاش القصير: [[[]]] و exit 0.
3. **السبب:** السكربت بيدوّر على **غياب** كلمة ([[grep -c 'queued|in_progress']] = 0). سطر الخطأ مفيهوش الكلمة، والقايمة الفاضية مفيهاش الكلمة، فالاتنين «خلصوا».
4. **الحل:** اسأل الأمر نجح ولا لأ ([[if ! out=$(gh …)]])، والقايمة الفاضية = «لسه» مش «خلص»، والخروج بنجاح بس لما تلاقي القيمة اللي انت عايزها ([[completed success]]) في كل سطر، وحد أقصى للفّات.
5. **حالة معاها:** job على macOS اتلغى بعد ١٥ دقيقة من غير ولا step: الـ runner ماستلمش الشغل، مش الكود. [[gh run rerun RUN --failed]] بيعيد الواقع والملغي بس.`,
          example: R`gh run list --commit "$SHA" --json status --jq '.[].status' 2>&1 | grep -cE 'queued|in_progress|waiting'
sha=$(git rev-parse --verify "$1^{commit}") || exit 2
if ! out=$(gh run list --commit "$sha" --json status,conclusion,name --jq '.[] | "\(.status) \(.conclusion) \(.name)"' 2>&1); then continue; fi
if [ -z "$out" ]; then continue; fi
printf '%s\n' "$out" | grep -qv '^completed ' && continue
gh run rerun 7102 --failed`,
          lines: [
            R`السطر الغلط: بيعدّ السطور اللي فيها كلمة «شغال». لو gh طبع خطأ (و [[2>&1]] دخّله في نفس الـ pipe)، أو القايمة فاضية، العدد = 0، والحلقة بتخرج كأن كله خلص.`,
            R`أول حاجة: الهاش الكامل. [[--commit]] بيقارن الأربعين حرف، و [[^{commit}]] بيرفض أي اسم مش commit. لو الاسم غلط، اخرج بـ 2 بدل ما تلف على قايمة فاضية للأبد.`,
            R`[[out=$(…)]] جوه [[if !]]: الـ [[if]] بيشوف رقم خروج [[gh]] نفسه (مفيش pipe هنا). فشل = استنى وجرّب تاني، مش «خلص». و [[--jq]] بيطلّع كل run في سطر: الحالة والنتيجة والاسم.`,
            R`مفيش ولا سطر = مفيش runs لسه (الـ workflow لسه ماتسجلش، أو الهاش غلط). ده «لسه»، مش «خلص».`,
            R`لو فيه أي سطر مش بادئ بـ [[completed ]]، فيه run لسه شغال. [[grep -qv]]: صامت، ونجاحه معناه «لقيت سطر مش مطابق».`,
            R`بيعيد الـ jobs اللي فشلت **أو اتلغت** بس في الـ run ده، والناجح بيفضل زي ما هو.`,
          ],
          try: R`ابني الـ API الوهمي اللي تحت، وشغّل السكربت الغلط مرة والسيرفر مقفول ومرة بالهاش القصير، وشوفه بيقول [[CI done]] في الاتنين. وبعدين شغّل [[wait-ci.sh]] على نفس الحالات، وعلى run متلغي، وعلى كله أخضر.`,
          pre: [{ to: "git/جرّب gh (أو أي CLI) على API وهمي بدل الحقيقي", why: R`المعمل هنا هو نفس الـ API الوهمي، بمسار runs زيادة` }, { to: "git/gh run", why: R`[[gh run list]] و [[rerun]] وفخ الهاش القصير أول مرة` }, { to: "git/git push | tail -1 قال Everything up-to-date والـ push فشل", why: R`نفس العيلة: آخر سطر أو غياب كلمة مش دليل نجاح` }],
          teach: R`## ١. المعمل: API وهمي فيه runs

نفس السيرفر الوهمي بتاع درس «جرّب gh على API وهمي»، بمسارين زيادة: لستة الـ workflows، ولستة الـ runs بتتقري من ملف [[runs.json]] في كل طلب (عشان تغيّر الحالة وانت شغال):

~~~js fake.js
// fake GitHub API for the wait lab: runs come from runs.json, read on every request
const http = require('http'), fs = require('fs');
const port = +process.argv[2] || 8793;
const routes = {
  'GET /repos/lab-org/shop/actions/workflows': () => ({ total_count: 2, workflows: [
    { id: 1, name: 'ci', path: '.github/workflows/ci.yml', state: 'active' },
    { id: 2, name: 'lessons', path: '.github/workflows/lessons.yml', state: 'active' }] }),
  'GET /repos/lab-org/shop/actions/runs': u => {
    const all = JSON.parse(fs.readFileSync('runs.json', 'utf8'));
    const sha = u.searchParams.get('head_sha');               // GitHub compares the FULL sha
    const runs = sha ? all.filter(r => r.head_sha === sha) : all;
    return { total_count: runs.length, workflow_runs: runs };
  },
};
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://' + req.headers.host);
  const key = req.method + ' ' + u.pathname;
  const route = routes[key];
  console.log(route ? 200 : 404, key + u.search);
  res.writeHead(route ? 200 : 404, { 'content-type': 'application/json', 'x-oauth-scopes': 'repo' });
  res.end(JSON.stringify(route ? route(u) : { message: 'Not Found (fake)' }));
}).listen(port, () => console.log('fake api on', port));
~~~

- [[head_sha]]: ده اللي [[gh run list --commit X]] بيبعته. الوهمي بيقارن بالمساواة الكاملة زي GitHub، فالهاش القصير مبيطابقش حاجة.
- مسار الـ workflows: [[gh run list]] بيطلبه عشان يعرض أسامي الـ workflows. من غيره: [[failed to get runs: HTTP 404: Not Found (fake)]] (ده اللي حصل أول مرة، واللوج قال المسار الناقص).

~~~bash
git init -q -b main . && git commit -q --allow-empty -m "docs: hours"
git remote add origin https://github.localhost/lab-org/shop.git
node fake.js 8793 > fake.log 2>&1 &
export GH_HOST=github.localhost GH_TOKEN=lab-token-123 GH_CONFIG_DIR="$PWD/ghcfg" HTTP_PROXY=http://127.0.0.1:8793
gh run list --commit "$(git rev-parse HEAD)" --json name,status,conclusion
gh run list --commit "$(git rev-parse --short HEAD)" --json name,status
~~~

~~~text
[{"conclusion":"success","name":"ci","status":"completed"},{"conclusion":"","name":"lessons","status":"in_progress"}]
[]
~~~

[[runs.json]] فيه run اسمه [[ci]] خلص، و [[lessons]] لسه شغال (عملته بسكربت node صغير بيكتب الهاش الحالي في كل run). والهاش القصير: [[[]]] و exit 0، من غير ولا كلمة خطأ.

## ٢. السكربت الغلط

~~~bash wait-bad.sh
SHA=$1
while :; do
  n=$(gh run list --commit "$SHA" --json status --jq '.[].status' 2>&1 | grep -cE 'queued|in_progress|waiting')
  [ "$n" = 0 ] && break
  sleep "$__{WAIT:-20}"
done
echo "CI done"
~~~

شكله معقول: طول ما فيه run حالته «في الطابور» أو «شغال» أو «مستني»، استنى. جرّبه في الحالتين اللي حصلوا فعلًا:

~~~text bash wait-bad.sh c74cc66   (هاش قصير، و lessons لسه in_progress)
CI done
exit=0
~~~

~~~text bash wait-bad.sh <الهاش الكامل>   (السيرفر الوهمي مقفول، زي نت وقع)
CI done
exit=0
~~~

ده الخطأ اللي gh طبعه في الحالة التانية، لو شغّلته لوحده:

~~~text gh run list --commit <sha> --json status; echo "exit=$?"
failed to get runs: Get "http://api.github.localhost/repos/lab-org/shop/actions/runs?exclude_pull_requests=true&head_sha=c74cc66679911df63369f5b7d23f71d9b3cfebe9&per_page=20": proxyconnect tcp: dial tcp 127.0.0.1:8793: connectex: No connection could be made because the target machine actively refused it.
exit=1
~~~

الحالتين بيوصلوا لنفس النتيجة من طريقين:

| الحالة | ناتج gh | [[grep -c]] | السكربت فهم |
|---|---|---|---|
| هاش قصير | [[[]]] (ولا سطر بعد [[--jq]]) | 0 | «مفيش حاجة شغالة» = خلص |
| النت وقع | سطر [[failed to get runs]] | 0 (مفيهوش [[in_progress]]) | «مفيش حاجة شغالة» = خلص |
| شغال فعلًا | [[completed]] و [[in_progress]] | 1 | استنى (الحالة الوحيدة اللي اشتغل فيها صح) |

**القاعدة:** غياب الكلمة اللي بتدوّر عليها مش دليل على حاجة. ممكن تكون غايبة لأن مفيش ناتج أصلًا.

## ٣. السكربت الصح

~~~bash wait-ci.sh
sha=$(git rev-parse --verify "$1^{commit}") || exit 2; tries=$__{2:-60}
for i in $(seq 1 "$tries"); do
  if ! out=$(gh run list --commit "$sha" --json status,conclusion,name --jq '.[] | "\(.status) \(.conclusion) \(.name)"' 2>&1); then
    echo "try $i: gh failed: $__{out:0:60}..." >&2; sleep "$__{WAIT:-20}"; continue
  fi
  if [ -z "$out" ]; then echo "try $i: no runs for $sha yet" >&2; sleep "$__{WAIT:-20}"; continue; fi
  if printf '%s\n' "$out" | grep -qv '^completed '; then echo "try $i: still running" >&2; sleep "$__{WAIT:-20}"; continue; fi
  bad=$(printf '%s\n' "$out" | grep -v '^completed success ' | cut -d' ' -f3-)
  if [ -z "$bad" ]; then echo "all green: $(printf '%s\n' "$out" | wc -l | tr -d ' ') runs"; exit 0; fi
  echo "not green: $bad"; exit 1
done
echo "gave up after $tries tries" >&2; exit 2
~~~

كل سطر بيقفل باب من اللي فوق:

- **السطر الأول:** الهاش الكامل من أي اسم ([[HEAD]]، [[c74cc66]]، اسم فرع). اسم غلط: [[fatal: Needed a single revision]] و exit 2 على طول.
- **[[if ! out=$(…)]]:** فشل gh = محاولة ضايعة، مش نتيجة. [[$__{out:0:60}]] أول ٦٠ حرف من الخطأ بس عشان اللوج ميتملاش.
- **[[-z "$out"]]:** القايمة الفاضية = «لسه». (لو فضلت فاضية للآخر، الحد الأقصى هيوقفها برسالة واضحة.)
- **[[grep -qv '^completed ']]:** أي run مش خالص = استنى.
- **[[bad=…]]:** كله خلص، بس خلص إزاي؟ أي سطر مش [[completed success]] اسمه بيتطبع. [[cancelled]] و [[failure]] و [[timed_out]] و [[skipped]] كلهم «مش أخضر».
- **التلات أرقام خروج:** 0 = أخضر، 1 = خلص ومش أخضر، 2 = ماقدرتش أعرف (gh فاشل، أو مفيش runs، أو اسم غلط). اللي بينادي السكربت يفرّق بينهم.

النتايج ([[WAIT=1]] عشان المعمل يخلص بسرعة):

~~~text bash wait-ci.sh <hash> 2   (السيرفر مقفول)
try 1: gh failed: failed to get runs: Get "http://api.github.localhost/repos/l...
try 2: gh failed: failed to get runs: Get "http://api.github.localhost/repos/l...
gave up after 2 tries
exit=2
~~~

~~~text bash wait-ci.sh c74cc66 2   (lessons لسه شغال)
try 1: still running
try 2: still running
gave up after 2 tries
exit=2
~~~

~~~text bash wait-ci.sh c74cc66 1   (ci و release نجحوا، و lessons اتلغى)
not green: lessons
exit=1
~~~

~~~text bash wait-ci.sh HEAD 1   (الاتنين نجحوا)
all green: 2 runs
exit=0
~~~

لاحظ إن الهاش القصير بقى شغال: السطر الأول حوّله للكامل.

## ٤. حالة: job اتلغى من غير ولا step

الـ CI فيه ٤ workflows. تلاتة عدّوا، والرابع فيه job على macOS حالته [[cancelled]] بعد ١٥ دقيقة بالظبط. الإغراء: «تلاتة من أربعة، يبقى تمام». السكربت الصح قال [[not green]]، فبصّيت:

~~~bash
gh run view 7102 --json jobs --jq '.jobs[] | "\(.name) \(.conclusion) steps=\(.steps | length)"'
gh api repos/OWNER/REPO/check-runs/JOB_ID/annotations --jq '.[].message'
gh run rerun 7102 --failed
~~~

- [[steps=0]]: الـ job ماشتغلش فيه ولا خطوة، ولا حتى [[Set up job]]. يعني كودك ماتشغلش أصلًا، فده مش اختبار فاشل.
- الـ annotations (ملاحظات GitHub على الـ job) قالت إن الـ job [[was not acquired by Runner of type hosted even after multiple attempts]]، ومعاها ملاحظة إن runners بتاعة macOS arm64 عليها زحمة. يعني GitHub مالقاش جهاز فاضي يشغّله.
- [[--failed]] بيعيد الـ jobs اللي فشلت أو اتلغت بس. الإعادة الأولى ممكن تتلغي بنفس السبب لو الزحمة لسه موجودة: استنى شوية وأعد، وشغّل [[wait-ci.sh]] تاني على نفس الـ commit.

| البديل | ليه لأ |
|---|---|
| تعتبره ناجح لأن ٣ من ٤ عدّوا | الرابع ماتشغلش. ممكن يكون هو اللي كان هيلاقي المشكلة (درس مبيشتغلش على macOS مثلًا) |
| [[gh run rerun 7102]] من غير [[--failed]] | بيعيد اللي نجح كمان، وقت ودقايق CI على الفاضي |
| تعدّل الكود وترفع عشان «يتعاد» | commit جديد ملوش علاقة بالمشكلة، والتاريخ بيتوسّخ |

## ٥. القاعدة لأي حلقة انتظار

1. الأمر نفسه نجح؟ (رقم الخروج، مش شكل الناتج)
2. فيه ناتج أصلًا؟ (فاضي = لسه، أو غلط في السؤال)
3. دوّر على القيمة اللي **عايزها** ([[completed success]])، مش على غياب اللي مش عايزه.
4. حد أقصى، وأرقام خروج مختلفة لـ «نجح» و «فشل» و «ماعرفتش».

وده نفس درس [[git push | tail -1]]: آخر سطر، أو غياب كلمة، مش دليل.`,
          deep: {
            why: R`الحلقات دي بتتكتب وكل حاجة شغالة، فبتتجرّب على الحالة السعيدة بس. وأسهل شرط تكتبه هو «لو مفيش X، خلصنا»، وده بيعدّي أي فشل بيمسح X: نت، صلاحيات، فلتر غلط، API غيّر اسم الحقل. والشرط الإيجابي («لقيت success في كل سطر») بيفشل في كل الحالات دي بدل ما ينجح غلط.`,
            how: R`(١) الهاش الكامل بـ [[git rev-parse --verify "$1^{commit}"]]. (٢) [[if ! out=$(cmd 2>&1)]] من غير pipe. (٣) [[[ -z "$out" ]]] = لسه. (٤) كله [[completed]]؟ (٥) كله [[success]]؟ (٦) أرقام خروج 0/1/2 وحد أقصى، عشان اللي بينادي السكربت (deploy مثلًا) يكمّل في 0 بس، ويقف في 1، ويعيد أو ينبّه في 2. ولما job يتلغى: [[gh run view --json jobs]] (عدد الـ steps)، والـ annotations، و [[gh run rerun --failed]].`,
            when: R`أي سكربت بيستنى حاجة بره جهازك: CI، أو deploy لحد ما الـ health يبقى ok، أو DNS لحد ما يتحدّث، أو كونتينر لحد ما يبقى healthy، أو ملف لحد ما يظهر.`,
            mistakes: R`- [[grep -c 'running']] = 0 يعني خلص.
- [[2>&1]] جوه الـ pipe، فرسالة الخطأ بقت «ناتج».
- الهاش القصير في [[--commit]].
- مفيش حد أقصى، فالفلتر الغلط بيلف للأبد (أو بيخرج غلط على طول).
- «٣ من ٤ عدّوا» = نجح.
- تعيد الـ run كله بدل [[--failed]].`,
          },
          sol: R`اتجرّب في Git Bash على ويندوز بـ [[gh]] 2.103.2 الحقيقي ضد الـ API الوهمي اللي فوق ([[GH_HOST=github.localhost]] و [[HTTP_PROXY]] وتوكن مخترع و [[GH_CONFIG_DIR]] فاضي)، و «النت وقع» = السيرفر الوهمي مقفول (رسالة gh الحقيقية). الريبو [[lab-org/shop]] مخترع. القسم ٤ (job ماستلمش runner، ونص الـ annotation) من run حقيقي على GitHub ومن وثائق [[gh run rerun]]، ومينفعش يتعاد في المعمل.`,
          ref: [
            { t: "gh run list", url: "https://cli.github.com/manual/gh_run_list" },
            { t: "gh run rerun (--failed)", url: "https://cli.github.com/manual/gh_run_rerun" },
            { t: "gh run view (--json jobs)", url: "https://cli.github.com/manual/gh_run_view" },
            { t: "REST: list workflow runs (head_sha)", url: "https://docs.github.com/en/rest/actions/workflow-runs#list-workflow-runs-for-a-repository" },
            { t: "REST: check run annotations", url: "https://docs.github.com/en/rest/checks/runs#list-check-run-annotations" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في [[wait-bad.sh]]، لو [[gh]] طبع [[HTTP 401: Bad credentials]] (التوكن انتهى)، السكربت هيعمل إيه؟ ولو شلت [[2>&1]] من السطر، هيفرق؟`, done: R`قلت إنه هيقول [[CI done]] في الحالتين، وعرفت ليه شيل [[2>&1]] مش حل.`, sol: R`**الإجابة:**

جرّبتها بنسخة من الـ API الوهمي بترد [[401]] لما التوكن فيه كلمة [[expired]] ([[GH_TOKEN=expired-token]]):

~~~text gh run list --commit <sha> --json status; echo "exit=$?"
failed to get runs: HTTP 401: Bad credentials (http://api.github.localhost/repos/lab-org/shop/actions/runs?exclude_pull_requests=true&head_sha=c74cc66679911df63369f5b7d23f71d9b3cfebe9&per_page=20)
Try authenticating with:  gh auth login -h github.localhost
exit=1
~~~

~~~text bash wait-bad.sh <sha>   (مع 2>&1)
CI done
exit=0
~~~

~~~text نفس السكربت من غير 2>&1
failed to get runs: HTTP 401: Bad credentials (http://api.github.localhost/repos/lab-org/shop/actions/runs?exclude_pull_requests=true&head_sha=c74cc66679911df63369f5b7d23f71d9b3cfebe9&per_page=20)
Try authenticating with:  gh auth login -h github.localhost
CI done
exit=0
~~~

- مع [[2>&1]]: سطرين الخطأ دخلوا [[grep -c]]، مفيهمش [[queued]] ولا [[in_progress]]، فالعدد 0، و [[CI done]]. نفس اللي حصل مع السيرفر المقفول.
- من غير [[2>&1]]: الخطأ طلع على الشاشة بدل ما يتعدّ، بس الـ stdout فاضي، فـ [[grep -c]] برضه 0، و [[CI done]]. الفرق الوحيد إنك شفت الخطأ.
- الحل مش في الـ pipe، الحل إنك تسأل رقم خروج gh ([[if ! out=$(gh …)]]) قبل ما تفسّر الناتج.` },
            { lvl: 'تطبيق', t: R`**صلّح بأقل تعديل:** خلّي [[wait-bad.sh]] (من غير ما تكتبه من الأول) ميخرجش إلا لما gh ينجح **و** يرجّع runs **و** كلها [[completed]]. جرّبه: run شغال وبيخلص بعد ثانيتين ونص، والسيرفر مقفول ٤ ثواني ([[timeout 4]]).`, done: R`الأولى: [[CI done]] بعد ما الـ run خلص. التانية: رسالة «مفيش رد» كل لفة و [[timeout]] قتله ([[exit=124]])، من غير [[CI done]].`, sol: R`~~~bash wait-fix.sh
SHA=$(git rev-parse --verify "$1^{commit}") || exit 2
while :; do
  if out=$(gh run list --commit "$SHA" --json status --jq '.[].status' 2>/dev/null) && [ -n "$out" ]; then
    printf '%s\n' "$out" | grep -qv '^completed$' || break
  else
    echo "no answer from gh, or no runs yet" >&2
  fi
  sleep "$__{WAIT:-20}"
done
echo "CI done"
~~~

~~~text WAIT=1، و runs.json اتغيّر بعد ٢.٥ ثانية لـ completed
CI done
exit=0
~~~

~~~text WAIT=1 timeout 4 bash wait-fix.sh HEAD   (السيرفر مقفول)
no answer from gh, or no runs yet
no answer from gh, or no runs yet
no answer from gh, or no runs yet
no answer from gh, or no runs yet
exit=124
~~~

- السطر الأول: الهاش الكامل (ده لوحده كان بيصلّح حالة الهاش القصير).
- [[out=$(…) && [ -n "$out" ]]]: نجح **و** فيه ناتج. غير كده = رسالة واستنى.
- [[grep -qv '^completed$' || break]]: لو مفيش ولا سطر مش [[completed]]، اخرج.
- اللي لسه ناقص عن [[wait-ci.sh]]: مبيفرّقش بين نجح واتلغى (كله «done»)، وملوش حد أقصى (الـ [[timeout 4]] هنا من بره). ده التمرين الجاي.` },
            { lvl: 'تحدي', t: R`**بيانات + اشرحها:** خلّي [[runs.json]] فيه ٤ runs: ٣ [[success]] و [[lessons]] [[cancelled]]. بـ [[gh run list --jq]] بس (من غير grep)، اطبع أسامي اللي مش [[success]]، وعدد الناجحين. وبعدين اكتب في ٣ سطور لزميلك ليه «٣ من ٤» مش نجاح، وإيه أول أمرين يشغّلهم.`, done: R`طلع [[lessons]] و [[3]]، والشرح فيه: ماتشغلش، وعدد الـ steps، و [[rerun --failed]].`, sol: R`~~~bash
gh run list --commit "$sha" --json name,conclusion --jq '.[] | select(.conclusion != "success") | .name'
gh run list --commit "$sha" --json name,conclusion --jq '[.[] | select(.conclusion == "success")] | length'
~~~

~~~text
lessons
3
~~~

- [[select(.conclusion != "success")]]: فلتر jq بيسيب العناصر اللي الشرط عليها صح بس. [[.name]] بعده بيطلّع الاسم.
- [[[ … ] | length]]: الأقواس بتجمع الناتج في مصفوفة عشان تعدّها.

**الشرح لزميل:**

> الـ run اللي اتلغى ماختبرش حاجة، فمعندناش أي معلومة عن الكود على النظام ده، ومش «نجح بنسبة ٧٥٪». أول حاجة: [[gh run view RUN --json jobs --jq '.jobs[] | "\(.name) \(.conclusion) steps=\(.steps | length)"']]: لو الـ steps صفر، الـ runner ماستلمش الشغل (مش كودنا). وبعدها [[gh run rerun RUN --failed]] ونستنى نتيجته بـ [[wait-ci.sh]].` },
          ],
        },
      ],
    },
]);
