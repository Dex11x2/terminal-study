// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "تصليح الأخطاء",
      l: 3,
      time: R`حوالي ١٢ ساعة (١٢ درس على ريبو معمل واحد، و ٦ مشاريع بحلولها)`,
      n: "أهم قسم: Git نادرًا ما بيمسح حاجة بجد، ومعظم الغلطات ليها رجوع",
      goal: [
        R`ترجّع ملف أو commit أو فرع ضاع، وتعرف قبلها هل ليه رجوع ولا لأ.`,
        R`تختار بين [[restore]] و [[reset]] و [[revert]] و [[amend]] من سؤال واحد: اترفع ولا لسه؟`,
        R`تنضّف الفولدر من غير ما تمسح [[.env]] ولا شغل حد.`,
        R`تلغي commit من على main المشترك من غير force ومن غير ما تكسر حد.`,
        R`تلاقي الـ commit اللي كسر حاجة وسط ميات بأمر واحد، وتعرف مين كتب أي سطر وليه.`,
        R`تعلّم النسخ بـ tags، وتنزّل hotfix لنسخة قديمة، وتشتغل على فرعين في نفس اللحظة.`,
      ],
      use: {
        work: R`في أي فريق الغلطة بتحصل كل أسبوع: commit على main، أو فرع اتمسح، أو إصدار بيحسب غلط. اللي بيعرف الوحدة دي بيصلّحها في دقيقتين وهو هادي، واللي ميعرفهاش بيمسح الفولدر ويعمل clone جديد، وده اللي بيضيّع الشغل فعلًا.`,
        cs: R`كل أمر هنا بيلمس واحد من تلات أماكن (ملفاتك، والـ staging، والـ commits) أو بيحرّك اسم بيشاور على commit. و bisect هو binary search: ألف احتمال في عشر أسئلة.`,
        prog: R`هتكتب سكربت يقولك هيضيع إيه قبل أي أمر خطير، وسلة مهملات بدل [[git clean]]، وصياد bugs بيشتغل في فولدر لوحده، و [[git oops]] بيلغي آخر حركة مهما كانت، ومدرّب بيعملك كوارث تحلها.`,
      },
      lab: R`mkdir -p ~/lab/oops && cd ~/lab/oops
# lab.sh: في آخر شرح أول درس هنا («git restore»). احفظه في الفولدر ده
sh lab.sh && cd shop
git log --oneline --graph --all     # ٩ commits بنفس الأرقام اللي في الدروس
# كل تمرين بيبدأ من معمل نضيف: cd .. && sh lab.sh && cd shop
# الأرقام بتاعة commits انت عملتها هتختلف عن المكتوب، لأن التاريخ والساعة جزء منها`,
      pre: [
        { to: "git/git add / commit", why: R`كل الوحدة عن اللي اتعمله commit واللي لأ` },
        { to: "git/git switch / branch", why: R`التصليح ساعات بيبقى «حرّك الفرع»` },
        { to: "git/git remote / push / pull", why: R`السؤال الأول دايمًا: اترفع ولا لسه؟` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[risk.sh]]: هيضيع إيه لو دوست Enter؟`, what: R`قبل [[git reset --hard]] أو [[git clean -fd]] أو مسح الفولدر، السكربت بيقولك بالظبط إيه اللي هيروح مع كل أمر، وأنهي فيهم ليه رجوع. بيعرض بس، ومبيغيّرش حاجة. من دروس «git restore» و «git clean» و «git reset».`, done: R`على ريبو نضيف بيطلع [[0]]، ومع تعديل وملف جديد و [[.env]] و stash بيعرض كل واحد تحت الأمر اللي بيمسحه ويطلع [[1]]، وبعده [[git status]] زي ما كان.`, sol: R`## شكله

ريبو فيه تعديل متجهّز وتعديل لأ، وملف جديد، و [[.env]]، وفرع مترفعش، و stash:

~~~text sh risk.sh   (رقم الخروج 1)
لو شغّلت دلوقتي (main):
  ✗ restore .          مالوش رجوع
        index.html  +1 -0
  ✗ restore --staged . بيلغي الـ add بس، التعديل يفضل
        cart.js  +1 -1
  ✗ reset --hard       مالوش رجوع، غير اللي اتعمله add (git fsck)
        cart.js  +1 -1
        index.html  +1 -0
  ✗ clean -fd          مالوش رجوع
        idea2.md
  ✗ clean -fdX         مالوش رجوع، راجع .env
        .env
        node_modules/
  ✗ مسح الفولدر commits على الجهاز ده بس
        0a5d9be wip 2
        34f8ec4 wip coupon
  ✗ مسح الفولدر stash على الجهاز ده بس
        stash@{0}: WIP on main: ac528c3 feat: footer
rc=1
~~~

ومعمل نضيف:

~~~text sh risk.sh   (رقم الخروج 0)
لو شغّلت دلوقتي (main):
  ✓ restore .          مفيش حاجة تضيع
  ✓ restore --staged . مفيش حاجة تضيع
  ✓ reset --hard       مفيش حاجة تضيع
  ✓ clean -fd          مفيش حاجة تضيع
  ✓ clean -fdX         مفيش حاجة تضيع
  ✗ مسح الفولدر commits على الجهاز ده بس
        0a5d9be wip 2
        34f8ec4 wip coupon
  ✓ مسح الفولدر مفيش حاجة تضيع
rc=0
~~~

## الكود

~~~bash risk.sh
#!/bin/sh
# risk.sh: قبل أي أمر خطير، هيضيع إيه بالظبط؟ مبيغيّرش أي حاجة. خروج 1 لو فيه حاجة مالهاش رجوع
cd "$(git rev-parse --show-toplevel 2> /dev/null)" 2> /dev/null && git rev-parse -q --verify HEAD > /dev/null 2>&1 ||
  { echo "مش جوه ريبو فيه commits" >&2; exit 2; }
lost=0
part() { # part الأمر الرجعة السطور
  body=$3
  if [ -z "$body" ]; then printf '  ✓ %-18s مفيش حاجة تضيع\n' "$1"; return; fi
  printf '  ✗ %-18s %s\n' "$1" "$2"
  printf '%s\n' "$body" | head -5 | sed 's/^/        /'
  more=$(printf '%s\n' "$body" | wc -l); [ "$more" -gt 5 ] && echo "        ... و $((more - 5)) كمان"
  case $2 in *"مالوش رجوع"*) lost=1 ;; esac
}
stat() { awk -F'\t' '{ printf "%s  +%s -%s\n", $3, $1, $2 }'; }
echo "لو شغّلت دلوقتي ($(git branch --show-current)):"
part "restore ." "مالوش رجوع" "$(git diff --numstat | stat)"
part "restore --staged ." "بيلغي الـ add بس، التعديل يفضل" "$(git diff --cached --numstat | stat)"
part "reset --hard" "مالوش رجوع، غير اللي اتعمله add (git fsck)" "$(git diff HEAD --numstat | stat)"
part "clean -fd" "مالوش رجوع" "$(git clean -nd | sed 's/^Would remove //; s/^Would skip repository /ريبو جوه ريبو، هيتساب: /')"
part "clean -fdX" "مالوش رجوع، راجع .env" "$(git clean -ndX | sed 's/^Would remove //')"
part "مسح الفولدر" "commits على الجهاز ده بس" "$(git log --oneline --branches --not --remotes)"
part "مسح الفولدر" "stash على الجهاز ده بس" "$(git stash list)"
exit $lost
~~~

## الشرح

- **كل أمر ليه معاينة بنفس معناه:** [[git diff]] هو بالظبط اللي [[restore .]] بيرميه (ملفاتك مقارنة بالـ staging)، و [[git diff HEAD]] اللي [[reset --hard]] بيرميه (مقارنة بآخر commit)، و [[clean -nd]] نفس [[clean -fd]] من غير تنفيذ. مفيش تخمين.
- **[[--numstat]]:** ناتج ثابت للسكربتات: زيادة ونقصان واسم، بينهم Tab.
- **«مسح الفولدر»:** الخطر اللي محدش بيفكر فيه. [[git log --branches --not --remotes]] هي الـ commits اللي مالهاش نسخة على أي سيرفر، والـ stash عمره ما بيترفع.
- **رقم الخروج:** [[1]] بس لو فيه حاجة **مالهاش رجوع**. فتقدر تكتب [[sh risk.sh && git reset --hard]].
- [[part]] بتاخد السطور كـ argument مش بالـ pipe. في النسخة الأولى كتبتها [[git diff | part]]، ورقم الخروج فضل [[0]] دايمًا: اللي بعد [[|]] بيشتغل في shell فرعي، فتغيير [[lost=1]] بيختفي معاه.

**الغلط الشائع:** تعتمد على [[git status]] لوحده. مبيوريش الـ ignored ([[.env]])، ولا الـ commits المحلية على فروع تانية، ولا الـ stash.` },
        { lvl: 'صغير', t: R`[[trash.sh]]: سلة مهملات بدل [[git clean]]`, what: R`[[git clean -fd]] بيمسح من غير رجعة. السكربت بيحط نفس الملفات في أرشيف جوه [[.git]] ويتأكد منه، وبعدين يمسح. و [[--back]] بيرجّعهم بنفس أماكنهم. من درس «git clean».`, done: R`ملف اسمه فيه مسافة وعربي اتشال ورجع بمحتواه، و [[.env]] متلمسش، ولو فيه ملف بنفس الاسم بيرفض يكتب فوقه.`, sol: R`## شكله

~~~text sh trash.sh
  a.tmp
  my notes/a/فكرة.md
الملفات: 2   (شيلهم: trash.sh --do)
~~~
~~~text sh trash.sh --do
اتشال 2 ملف في 20261120-101500.tar   (رجّعهم: trash.sh --back)
~~~
~~~text sh trash.sh --list
20261120-101500.tar  2 ملف
~~~
~~~text echo new > a.tmp; sh trash.sh --back; echo "rc=$?"
موجود بالفعل: a.tmp (انقله الأول)
rc=1
~~~
~~~text rm a.tmp; sh trash.sh --back; cat "my notes/a/فكرة.md" a.tmp; sh trash.sh --list
رجع 20261120-101500.tar
1
2
السلة فاضية
~~~

## الكود

~~~bash trash.sh
#!/bin/sh
# trash.sh: بدل git clean -fd. بيحط الملفات الجديدة في أرشيف جوه .git وبعدين يمسحها
#   trash.sh           وريني هيشيل إيه        trash.sh --do      شيلهم
#   trash.sh --list    الأرشيفات              trash.sh --back    رجّع آخر أرشيف
set -e
cd "$(git rev-parse --show-toplevel)"
box=$(git rev-parse --git-path trash)
files() { git ls-files -z --others --exclude-standard; }
case $__{1:-} in
  "")
    files | tr '\0' '\n' | sed 's/^/  /'
    echo "الملفات: $(files | tr -cd '\0' | wc -c | tr -d ' ')   (شيلهم: trash.sh --do)" ;;
  --do)
    [ "$(files | wc -c)" -gt 0 ] || { echo "مفيش ملفات جديدة"; exit 0; }
    mkdir -p "$box"
    t="$box/$(date +%Y%m%d-%H%M%S).tar"
    files | tar --null -T - -cf "$t"
    want=$(files | tr -cd '\0' | wc -c); got=$(tar -tf "$t" | grep -vc '/$')
    [ "$got" -ge "$want" ] || { echo "الأرشيف ناقص ($got من $want)، ملمستش حاجة" >&2; exit 1; }
    git clean -fdq
    echo "اتشال $((want)) ملف في $(basename "$t")   (رجّعهم: trash.sh --back)" ;;
  --list)
    for t in "$box"/*.tar; do
      [ -e "$t" ] || { echo "السلة فاضية"; break; }
      echo "$(basename "$t")  $(tar -tf "$t" | grep -vc '/$') ملف"
    done ;;
  --back)
    t=$(ls "$box"/*.tar 2> /dev/null | LC_ALL=C sort | tail -1)
    [ -n "$t" ] || { echo "السلة فاضية" >&2; exit 1; }
    tar -tf "$t" | while IFS= read -r f; do
      if [ -f "$f" ]; then echo "موجود بالفعل: $f (انقله الأول)" >&2; exit 1; fi
    done
    tar -xf "$t"; rm "$t"
    echo "رجع $(basename "$t")" ;;
  *) sed -n '2,4s/^# *//p' "$0"; exit 2 ;;
esac
~~~

## الشرح

- **[[git ls-files --others --exclude-standard]]:** نفس قايمة [[clean -fd]]: الجديد، من غير اللي في [[.gitignore]]. عشان كده [[.env]] في أمان.
- **[[-z]] و [[tar --null -T -]]:** بين كل اسم والتاني حرف صفر بدل سطر جديد، فالمسافات والعربي مبيكسروش حاجة. ([[tr '\0' '\n']] للعرض بس.)
- **[[git rev-parse --git-path trash]]:** مكان جوه [[.git]]، فمش هيظهر في [[git status]] ومش هيترفع، وبيطلع صح في worktree كمان.
- **العدّ قبل المسح:** عدد الملفات في الأرشيف لازم يساوي القايمة. القرص مليان؟ يقف قبل ما يمسح. ده الفرق بين أداة وسطرين ملزوقين.
- **[[--back]]** بيفحص كل الأسامي الأول، وبعدين يفك. من غير كده هيكتب نص الملفات ويقف.

**الغلط الشائع:** [[mv]] لفولدر بره المشروع. بتفقد المكان الأصلي لكل ملف، واسمين زي بعض في فولدرين بيكتبوا فوق بعض.

الأرشيفات بتتراكم: كل فترة بص على [[trash.sh --list]] وامسح القديم بإيدك من [[.git/trash]].` },
        { lvl: 'متوسط', t: R`[[hunt.sh]]: صياد bugs مبيلمسش شغلك`, what: R`[[git bisect]] بينقل ملفاتك لـ commits قديمة، فلازم توقف شغلك. السكربت بيعمل البحث كله في worktree مؤقت، وبيتأكد من نقطتين البداية الأول (أشهر سبب لنتيجة غلط)، وبيطبع المسئول وأمر الإلغاء، وبيسيب سجل. من دروس «git bisect» و «git worktree».`, done: R`بيلاقي [[2559853]] وعندك تعديل مفتوح ميتلمسش، وبيرفض لو «السليم» بايظ، ومع commits مبتشتغلش بيطبع قايمة المشتبه فيهم، ومفيش worktree ولا فرع بيفضل وراه.`, sol: R`## شكله

~~~text sh hunt.sh v1.0.0 main "node check.js"
أول commit بايظ، بعد 2 تجارب من 4:
  2559853  2026-11-05  Ali
  refactor: simpler numbers


 price.js | 4 ++--
 1 file changed, 2 insertions(+), 2 deletions(-)
  > FAIL total = 22.80

الخطوات في .git/hunt.log
للإلغاء: git revert 2559853
~~~
~~~text git status -sb; git worktree list | wc -l; git branch -a | grep -c bisect
## main...origin/main
 M cart.js
1
0
~~~

الشغل المفتوح في [[cart.js]] مكانه، و worktree واحد بس (الأصلي).

نقطة بداية غلط:

~~~text sh hunt.sh 2559853 main "node check.js"   (رقم الخروج 3)
2559853 نفسه مش سليم (خروج 1):
FAIL total = 22.80
~~~

وتاريخ فيه commits مكسورة:

~~~text sh hunt.sh v1.0.0 main "node --check price.js || exit 125; node check.js"
وقف بعد 4 تجارب من 5. المسئول واحد من دول (الباقي مبيشتغلش):
  5d7eb0b refactor: done
  fa3ffbe wip: more
  cd16ceb wip: half edit
rc=1
~~~

## الكود

~~~bash hunt.sh
#!/bin/sh
# hunt.sh <سليم> <بايظ> 'الأمر': bisect في فولدر لوحده، وشغلك الحالي ميتلمسش
#   الأمر: 0 سليم، 125 مينفعش يتجرّب، وأي حاجة تانية بايظ
#   SETUP='npm ci' sh hunt.sh v1.0.0 main 'npm test'     لو محتاج تجهيز قبل كل تجربة
[ $# -eq 3 ] || { sed -n '2,4s/^# *//p' "$0" >&2; exit 2; }
good=$(git rev-parse -q --verify "$1^{commit}") || { echo "مش لاقي $1" >&2; exit 2; }
bad=$(git rev-parse -q --verify "$2^{commit}") || { echo "مش لاقي $2" >&2; exit 2; }
git merge-base --is-ancestor "$good" "$bad" || { echo "$1 مش قبل $2 في التاريخ" >&2; exit 2; }
tmp=$(mktemp -d) log=$(git rev-parse --path-format=absolute --git-path hunt.log)
gd=$(git rev-parse --path-format=absolute --git-common-dir)
git worktree add -q --detach "$tmp/wt" "$bad" || exit 2
trap 'cd /; git --git-dir="$gd" worktree remove --force "$tmp/wt"; rm -rf "$tmp"' EXIT; trap "exit 130" INT TERM
cd "$tmp/wt" || exit 2
printf '%s\n' '( eval "$__{SETUP:-:}" ) > /dev/null 2>&1 || exit 125' "$3" > "$tmp/try.sh"
run() { git checkout -q "$1" && sh "$tmp/try.sh" > "$tmp/out" 2>&1; }

# الفخ الأول: نقطتين بداية غلط. نتأكد قبل ما نبدأ
run "$good"; rc=$?
[ $rc -eq 0 ] || { echo "$1 نفسه مش سليم (خروج $rc):" >&2; { grep -m2 -iE "error|fail" "$tmp/out" || tail -3 "$tmp/out"; } >&2; exit 3; }
run "$bad"; rc=$?
[ $rc -ne 0 ] && [ $rc -ne 125 ] || { echo "$2 مش بايظ (خروج $rc)، مفيش حاجة ندوّر عليها" >&2; exit 3; }

git bisect start "$bad" "$good" > /dev/null
git bisect run sh "$tmp/try.sh" > "$tmp/run" 2>&1; rc=$?
git bisect log > "$log"
n=$(grep -c '^git bisect \(good\|bad\|skip\)' "$log"); all=$(git rev-list --count "$good..$bad")
if [ $rc -ne 0 ]; then
  echo "وقف بعد $n تجارب من $all. المسئول واحد من دول (الباقي مبيشتغلش):"
  sed -n "s/^# possible first '*bad'* commit: \[\(.......\).*\] /  \1 /p" "$log"; exit 1
fi
sha=$(git rev-parse refs/bisect/bad)
echo "أول commit بايظ، بعد $n تجارب من $all:"
git show --stat --date=short --format='  %h  %ad  %an%n  %s%n' "$sha"
git checkout -q "$sha"; sh "$tmp/try.sh" 2>&1 | tail -2 | sed 's/^/  > /'
echo; echo "الخطوات في $(basename "$(dirname "$log")")/hunt.log"
echo "للإلغاء: git revert $(git rev-parse --short "$sha")"
~~~

## الشرح

- **worktree بـ [[--detach]]:** فولدر مؤقت على نفس الريبو. حالة bisect محفوظة **لكل worktree لوحده**، فحتى لو انت في نص bisect تاني في فولدرك مش هيتلخبطوا.
- **[[trap ... EXIT]]:** التنضيف بيحصل مهما كان سبب الخروج، حتى Ctrl+C (السطر التاني من [[trap]] عشان [[sh]] بتاع Ubuntu مبيشغّلش EXIT لوحده لو اتقطع). من غيره كل تجربة بتسيب فولدر وتسجيل.
- **فحص النقطتين:** «الأمر بيقع على السليم كمان» معناها الأمر نفسه غلط (اسم ملف، أو مكتبة ناقصة). bisect العادي كان هيمشي ويطلع متهم بريء بكل ثقة.
- **[[SETUP]]:** الفولدر الجديد مفيهوش [[node_modules]]. اللي جواه بيتشغّل قبل كل تجربة، ولو وقع بنرجّع [[125]] (skip) مش bad.
- **السجل** في [[.git/hunt.log]]: نفس شكل [[git bisect log]]، فتقدر تعيده بـ [[git bisect replay]] أو تحطه في الـ issue.

**الغلط الشائع:** اختبار بيعتمد على ملف مش في الريبو، زي [[.env]] أو قاعدة بيانات محلية. هيقع على **كل** الـ commits، والفحص الأول هيقولك. انسخه في [[SETUP]].` },
        { lvl: 'متوسط', t: R`[[rollback.sh]]: رجّع main لنسخة سليمة بـ commit واحد`, what: R`الإصدار الجديد وقع والمطلوب ترجع [[v1.0.0]] دلوقتي، والتحقيق بعدين. السكربت بيرجّع **محتوى** الفرع للـ tag بـ commit جديد فيه قايمة اللي اتلغى، ويقدر يسيب فولدرات زي ما هي. من دروس «git restore» و «git revert» و «git tag».`, done: R`[[git diff v1.0.0 HEAD]] فاضي، والـ push عدّى من غير force، و [[-n]] مبيغيّرش حاجة، وبيرفض لو عندك تعديلات.`, sol: R`## شكله

~~~text sh rollback.sh -n v1.0.0
هيترجع لـ v1.0.0:
  README.md  | 2 --
  cart.js    | 1 -
  index.html | 1 -
  price.js   | 4 ++--
  4 files changed, 2 insertions(+), 6 deletions(-)
~~~
~~~text sh rollback.sh v1.0.0
هيترجع لـ v1.0.0:
  README.md  | 2 --
  cart.js    | 1 -
  index.html | 1 -
  price.js   | 4 ++--
  4 files changed, 2 insertions(+), 6 deletions(-)

b9b7ccb revert: roll back to v1.0.0

Undoes:
- ac528c3 feat: footer
- 5ed6c12 docs: how to run
- 2559853 refactor: simpler numbers
- c87474b feat: empty cart

ارفعه عادي: git push
~~~
~~~text node check.js; ls; git diff --stat v1.0.0 HEAD; git status -sb; git push
ok total = 23.94
README.md
check.js
index.html
price.js
## main...origin/main [ahead 1]
To ../shop.git
   ac528c3..b9b7ccb  main -> main
~~~

تشغيله تاني، ومع تعديل متحفظش:

~~~text sh rollback.sh v1.0.0
المحتوى أصلًا زي v1.0.0
~~~
~~~text echo x >> README.md; sh rollback.sh v1.0.0; echo "rc=$?"
عندك تعديلات متحفظتش: commit أو stash الأول
rc=1
~~~

## الكود

~~~bash rollback.sh
#!/bin/sh
# rollback.sh [-n] <tag> [فولدر يفضل زي ما هو...]
# يرجّع محتوى الفرع لنسخة قديمة بـ commit جديد واحد، من غير force. و -n يعرض بس
dry=; [ "$1" = -n ] && { dry=1; shift; }
[ -n "$1" ] || { sed -n '2,3s/^# *//p' "$0" >&2; exit 2; }
tag=$1; shift
cd "$(git rev-parse --show-toplevel)" || exit 2
git rev-parse -q --verify "$tag^{commit}" > /dev/null || { echo "مش لاقي $tag" >&2; exit 2; }
git merge-base --is-ancestor "$tag" HEAD || { echo "$tag مش في تاريخ الفرع ده" >&2; exit 2; }
git diff --quiet HEAD || { echo "عندك تعديلات متحفظتش: commit أو stash الأول" >&2; exit 1; }

set -- "$@" --end                          # الفولدرات المستثناة تبقى ':(exclude)فولدر'
while [ "$1" != --end ]; do a=$1; shift; set -- "$@" ":(exclude)$a"; done; shift
set -- . "$@"
git diff --quiet "$tag" HEAD -- "$@" && { echo "المحتوى أصلًا زي $tag"; exit 0; }

echo "هيترجع لـ $tag:"
git diff --stat HEAD "$tag" -- "$@" | sed 's/^/ /'
[ -n "$dry" ] && exit 0

git restore --source "$tag" --staged --worktree -- "$@"
git diff --cached --quiet "$tag" -- "$@" || { git restore -S -W .; echo "النتيجة مش مطابقة، رجّعت كل حاجة" >&2; exit 1; }
{ echo "revert: roll back to $tag"; echo; echo "Undoes:"; git log --format='- %h %s' "$tag..HEAD"; } | git commit -q -F - || exit 1
echo; git log -1 --format='%h %s%n%n%b'
echo "ارفعه عادي: git push"
~~~

## الشرح

- **ليه مش [[git reset --hard v1.0.0]]؟** محتاج force على main، ويمسح commits من عند الكل.
- **ليه مش [[git revert v1.0.0..HEAD]]؟** صح لو التاريخ خط واحد. مع merge commits بيقف ويطلب [[-m]] لكل واحد، وممكن conflicts. إحنا مش محتاجين نعكس التعديلات: عايزين **الشكل النهائي**، وده عندنا جاهز في الـ tag.
- **[[restore --source TAG --staged --worktree -- .]]:** بيخلّي الملفات مطابقة للـ tag، ومنها مسح اللي اتضاف بعده ([[cart.js]]).
- **[[:(exclude)migrations]]:** لو قاعدة البيانات اتغيّرت مع الإصدار، ملفات الـ migrations القديمة لازم تفضل، وإلا الأداة هتفتكر إن فيه migrations اتمسحت. مثال: [[sh rollback.sh v1.0.0 migrations]].
- **التأكد قبل الـ commit:** لو الناتج مش مطابق للـ tag بيرجّع كل حاجة ويقف.

جرّبنا الاستثناء بـ [[README.md]] و [[index.html]]، فالفرق الباقي هما بس:

~~~text sh rollback.sh v1.0.0 README.md index.html; git diff --stat v1.0.0 HEAD
 README.md  | 2 ++
 index.html | 1 +
 2 files changed, 3 insertions(+)
~~~

**الغلط الشائع:** ترجع الكود وتنسى إن قاعدة البيانات اتقدمت. الكود القديم لازم يعرف يشتغل مع الجدول الجديد، وده بيتفكر فيه **قبل** النشر. ولما تصلّح السبب، ارجع للجديد بـ [[git revert]] للـ commit ده.` },
        { lvl: 'كبير', t: R`[[git oops]]: الغي آخر حركة، مهما كانت`, what: R`أمر واحد بيقرا الدفتر ويفهم آخر حاجة حصلت: commit أو amend أو reset أو rebase أو merge أو cherry-pick أو switch. بيقولك هيلغيها إزاي وليه، و [[--do]] ينفّذ، و [[--redo]] يرجع في كلامه. بيرفض لو الـ commit اترفع، ولو هيمسح شغل متحفظش. Node من غير مكتبات، ومعاه ١١ اختبار. من دروس «git reflog» و «git reset» و «git alias».`, done: R`الـ ١١ اختبار بيعدّوا، و [[git oops]] شغال من أي مشروع، وبعد rebase بيرجع لقبل **البداية** مش لنص الطريق، وعلى commit مرفوع بيقولك [[git revert]].`, ext: R`[[git oops 3]] يلغي آخر ٣ حركات بالترتيب. وكلمة [[--since 10:30]] ترجع لحالة الفرع الساعة كذا. و [[--branches]] يعرض تاريخ آخر انتقال. ونسخة بتتكتب في [[post-checkout]] hook تحذّرك لو سبت commits من غير فرع.`, sol: R`## شكله

~~~text git oops
آخر حركة: commit
  دلوقتي:  88c3fa4 feat: cart items
  هترجع لـ: ac528c3 feat: footer
  بالأمر:  git reset --soft ac528c3
  (التعديل يفضل متجهّز (staged))
نفّذ: git oops --do
~~~
~~~text git oops --do; git status -s
✓ اتلغى: commit
  git reset --soft ac528c3
  دلوقتي: ac528c3 feat: footer
  رجعت في كلامك؟ git oops --redo
M  cart.js
~~~
~~~text git oops --redo; git status -sb
✓ رجع: commit
  دلوقتي: 88c3fa4 feat: cart items
## main...origin/main [ahead 1]
~~~

بعد rebase، لاحظ إن رقم الهدف هو الرقم القديم قبل ما يبدأ:

~~~text git oops; git oops --do; git log --oneline -2
آخر حركة: rebase
  دلوقتي:  93f4fc7 wip 2
  هترجع لـ: 0a5d9be wip 2
  بالأمر:  git reset --keep 0a5d9be
  (الـ commits القديمة ترجع بأرقامها)
نفّذ: git oops --do
✓ اتلغى: rebase
  git reset --keep 0a5d9be
  دلوقتي: 0a5d9be wip 2
  رجعت في كلامك؟ git oops --redo
0a5d9be wip 2
34f8ec4 wip coupon
~~~

فرع اتمسح، و commit مرفوع:

~~~text git oops --branches
feature/coupon     0a5d9be wip 2
  git branch feature/coupon 0a5d9be
~~~
~~~text git oops --do; echo "rc=$?"
✗ 8075bf6 اترفع على السيرفر، فإلغاؤه هنا هيخالف الباقي.
الصح: git revert 8075bf6   (أو --force لو الفرع بتاعك لوحدك)
rc=3
~~~

## الملفات

~~~text
~/bin/
  git-oops.js          الأداة كلها
  git-oops.test.mjs    ١١ اختبار، كل واحد في ريبو مؤقت
~~~

~~~js git-oops.js
#!/usr/bin/env node
// git oops: إيه آخر حاجة حصلت، والغيها. من غير --do بيعرض بس
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

class Stop extends Error { constructor(msg, code = 1) { super(msg); this.code = code; } }

function git(args, { ok = false } = {}) {
  const r = spawnSync("git", args, { encoding: "utf8" });
  if (r.error) throw new Stop("git مش موجود على الـ PATH", 2);
  if (r.status !== 0 && !ok) throw new Stop($__btgit $__{args.join(" ")}\n$__{r.stderr.trim()}$__bt);
  return { code: r.status, out: r.stdout.trimEnd(), err: r.stderr.trim() };
}

// الدفتر: كل سطر = المكان اللي وصلناله بعد الحركة، والسطر اللي تحته = المكان قبلها
function reflog(ref, max = 200) {
  const r = git(["log", "-g", $__bt-$__{max}$__bt, "--format=%H%x00%gs", ref, "--"], { ok: true });
  return r.code ? [] : r.out.split("\n").filter(Boolean).map(l => {
    const [sha, what] = l.split("\0");
    return { sha, what };
  });
}

const short = sha => sha.slice(0, 7);
const title = sha => git(["log", "-1", "--format=%h %s", sha]).out;
const exists = name => git(["show-ref", "-q", "--verify", $__btrefs/heads/$__{name}$__bt], { ok: true }).code === 0;

// الأمر اللي بيلغي آخر حركة: { name, cmd, to, mode, note }
function plan() {
  const log = reflog("HEAD");
  if (log.length < 2) throw new Stop("مفيش حركة قبل دي في الدفتر");
  const branch = git(["branch", "--show-current"]).out;
  const { what } = log[0];
  let to = log[1].sha;

  const move = /^checkout: moving from (\S+) to (\S+)/.exec(what);
  if (move) {
    const back = exists(move[1]) ? ["switch", move[1]] : ["switch", "--detach", to];
    return { name: $__btانتقال من $__{move[1]} لـ $__{move[2]}$__bt, cmd: back, to, note: "بترجع للفرع اللي كنت عليه" };
  }
  if (/^commit \(initial\)/.test(what)) throw new Stop("ده أول commit في الريبو، مفيش حاجة قبله");
  if (/^rebase.*\(finish\)/.test(what)) {
    // جوه الـ rebase فيه سطر لكل commit. دفتر الفرع فيه قبل وبعد بس
    const own = reflog(branch, 2);
    if (own.length < 2) throw new Stop("دفتر الفرع مفيهوش المكان القديم");
    to = own[1].sha;
    return { name: "rebase", cmd: ["reset", "--keep", to], to, note: "الـ commits القديمة ترجع بأرقامها" };
  }
  if (/^commit( \(amend\))?:/.test(what)) {
    const name = what.startsWith("commit:") ? "commit" : "amend";
    return { name, cmd: ["reset", "--soft", to], to, note: "التعديل يفضل متجهّز (staged)" };
  }
  if (/^reset:/.test(what)) {
    // لو ملفاتك أصلًا زي المكان القديم يبقى كان --soft أو mixed: رجّع الفرع بس
    const same = git(["diff", "--quiet", to], { ok: true }).code === 0;
    return same
      ? { name: "reset", cmd: ["reset", "-q", to], to, note: "الفرع يرجع، وملفاتك زي ما هي" }
      : { name: "reset", cmd: ["reset", "--keep", to], to, note: "الفرع والملفات يرجعوا" };
  }
  if (/^(merge|pull|cherry-pick|revert|commit \((merge|cherry-pick)\))/.test(what)) {
    return { name: what.split(":")[0], cmd: ["reset", "--keep", to], to, note: "الـ commit يتشال ومعاه تعديلاته" };
  }
  throw new Stop($__btمعرفش ألغي ده: $__{what}\nبص على: git reflog -5$__bt);
}

function guard(p, force) {
  const dir = git(["rev-parse", "--git-dir"]).out;
  const busy = { MERGE_HEAD: "merge", CHERRY_PICK_HEAD: "cherry-pick", REVERT_HEAD: "revert", "rebase-merge": "rebase", "rebase-apply": "rebase" };
  for (const [file, name] of Object.entries(busy))
    if (fs.existsSync(path.join(dir, file))) throw new Stop($__btإنت في نص $__{name}: git $__{name} --abort يرجّعك$__bt);
  if (p.cmd[0] !== "reset" || force) return;
  // commits هتتشال وهي أصلًا على السيرفر؟ ده شغل revert
  const gone = git(["rev-list", "HEAD", $__bt^$__{p.to}$__bt]).out.split("\n").filter(Boolean);
  const local = git(["rev-list", "HEAD", $__bt^$__{p.to}$__bt, "--not", "--remotes"]).out.split("\n").filter(Boolean);
  if (gone.length > local.length)
    throw new Stop($__bt$__{short(gone[0])} اترفع على السيرفر، فإلغاؤه هنا هيخالف الباقي.\nالصح: git revert $__{short(gone[0])}   (أو --force لو الفرع بتاعك لوحدك)$__bt, 3);
}

const book = () => path.join(git(["rev-parse", "--git-common-dir"]).out, "oops.log");
const history = () => fs.existsSync(book()) ? fs.readFileSync(book(), "utf8").trim().split("\n").filter(Boolean).map(l => JSON.parse(l)) : [];
const write = list => fs.writeFileSync(book(), list.map(x => JSON.stringify(x) + "\n").join(""));

function undo(force) {
  const p = plan();
  guard(p, force);
  const from = git(["rev-parse", "HEAD"]).out, branch = git(["branch", "--show-current"]).out;
  const list = history(), id = (list.at(-1)?.id || 0) + 1;
  git(["update-ref", $__btrefs/oops/$__{id}$__bt, from]);           // اسم بيمسك المكان الحالي، فـ gc ميمسحوش
  git(p.cmd);
  write([...list, { id, at: new Date().toISOString(), name: p.name, cmd: p.cmd, from, branch, to: p.to }]);
  console.log($__bt✓ اتلغى: $__{p.name}\n  git $__{show(p.cmd)}\n  دلوقتي: $__{title("HEAD")}\n  رجعت في كلامك؟ git oops --redo$__bt);
}

function redo() {
  const list = history(), last = list.at(-1);
  if (!last) throw new Stop("مفيش حاجة اتلغت بـ git oops");
  const now = git(["rev-parse", "HEAD"]).out;
  if (now !== last.to) throw new Stop($__btاتحركت من ساعتها ($__{short(now)}). المكان القديم لسه موجود: git branch back refs/oops/$__{last.id}$__bt);
  const cmd = last.cmd[0] === "switch" ? ["switch", ...(last.branch ? [last.branch] : ["--detach", last.from])] : [...last.cmd.slice(0, -1), last.from];
  git(cmd);
  git(["update-ref", "-d", $__btrefs/oops/$__{last.id}$__bt]);
  write(list.slice(0, -1));
  console.log($__bt✓ رجع: $__{last.name}\n  دلوقتي: $__{title("HEAD")}$__bt);
}

// فروع اتمسحت: الدفتر فيه «moving from X to Y»، والسطر اللي تحته هو آخر مكان لـ X
function branches() {
  const log = reflog("HEAD", 1000), seen = new Map();
  log.forEach((e, i) => {
    const m = /^checkout: moving from (\S+) to/.exec(e.what);
    if (!m || seen.has(m[1]) || !log[i + 1] || exists(m[1]) || /^[0-9a-f]{7,40}$/.test(m[1])) return;
    seen.set(m[1], log[i + 1].sha);
  });
  const lost = [...seen].filter(([n]) => git(["rev-parse", "-q", "--verify", $__bt$__{n}^{commit}$__bt], { ok: true }).code !== 0);
  if (!lost.length) return console.log("مفيش فروع ممسوحة في الدفتر");
  for (const [name, sha] of lost) console.log($__bt$__{name.padEnd(18)} $__{title(sha)}\n  git branch $__{name} $__{short(sha)}$__bt);
}

const show = cmd => cmd.map(a => /^[0-9a-f]{40}$/.test(a) ? short(a) : a).join(" ");

function main(argv) {
  const flag = argv[0];
  git(["rev-parse", "--git-dir"]);
  if (flag === "--redo") return redo();
  if (flag === "--branches") return branches();
  if (flag === "--log") return history().forEach(x => console.log($__bt$__{x.id}  $__{x.at.slice(0, 16).replace("T", " ")}  $__{x.name}  $__{short(x.from)} -> $__{short(x.to)}$__bt));
  if (flag === "--do") return undo(argv.includes("--force"));
  if (flag) throw new Stop("git oops [--do [--force] | --redo | --branches | --log]", 2);
  const p = plan();
  console.log($__btآخر حركة: $__{p.name}\n  دلوقتي:  $__{title("HEAD")}\n  هترجع لـ: $__{title(p.to)}\n  بالأمر:  git $__{show(p.cmd)}\n  ($__{p.note})$__bt);
  guard(p, false);
  console.log("نفّذ: git oops --do");
}

try { main(process.argv.slice(2)); }
catch (e) { if (!(e instanceof Stop)) throw e; console.error($__bt✗ $__{e.message}$__bt); process.exitCode = e.code; }
~~~

~~~js git-oops.test.mjs
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const tool = fileURLToPath(new URL("./git-oops.js", import.meta.url));
let root, dir;
// إعدادات معزولة: الاختبار ميعتمدش على ~/.gitconfig بتاعك وميكتبش فيه
const env = () => ({ ...process.env, HOME: root, GIT_CONFIG_GLOBAL: join(root, "cfg"), GIT_CONFIG_NOSYSTEM: "1", GIT_EDITOR: "true" });
const git = (...a) => execFileSync("git", a, { cwd: dir, env: env(), encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const oops = (...a) => { const r = spawnSync(process.execPath, [tool, ...a], { cwd: dir, env: env(), encoding: "utf8" }); return { code: r.status, out: r.stdout + r.stderr }; };
const put = (f, t) => writeFileSync(join(dir, f), t);
const commit = (f, t, m) => { put(f, t); git("add", "."); git("commit", "-qm", m); return git("rev-parse", "HEAD"); };
const head = () => git("rev-parse", "HEAD");

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "oops-")); dir = join(root, "r");
  writeFileSync(join(root, "cfg"), "[user]\n\tname = ali\n\temail = ali@example.com\n[init]\n\tdefaultBranch = main\n[core]\n\tautocrlf = false\n");
  execFileSync("git", ["init", "-q", dir], { env: env() });
  commit("a.txt", "1\n", "one"); commit("a.txt", "2\n", "two");
});
afterEach(() => rmSync(root, { recursive: true, force: true, maxRetries: 5 }));

test("من غير --do مبيغيّرش حاجة", () => {
  const h = head(), r = oops();
  assert.equal(r.code, 0); assert.match(r.out, /reset --soft/); assert.equal(head(), h);
});
test("commit: الفرع يرجع والتعديل يفضل staged، و --redo يرجّعه", () => {
  const h = head(); oops("--do");
  assert.equal(git("log", "-1", "--format=%s"), "one"); assert.equal(git("status", "-s"), "M  a.txt");
  assert.equal(oops("--redo").code, 0); assert.equal(head(), h); assert.equal(git("status", "-s"), "");
});
test("amend: الـ commit القديم يرجع والزيادة staged", () => {
  const h = head(); put("b.txt", "b\n"); git("add", "."); git("commit", "-q", "--amend", "-m", "oops"); oops("--do");
  assert.equal(head(), h); assert.equal(git("status", "-s"), "A  b.txt");
});
test("reset --hard: الـ commits والملفات يرجعوا", () => {
  const h = head(); git("reset", "-q", "--hard", "HEAD~1"); assert.equal(oops("--do").code, 0);
  assert.equal(head(), h); assert.equal(readFileSync(join(dir, "a.txt"), "utf8"), "2\n");
});
test("reset عادي: الفرع يرجع والشغل زي ما هو", () => {
  const h = head(); git("reset", "-q", "HEAD~1"); oops("--do");
  assert.equal(head(), h); assert.equal(git("status", "-s"), "");
});
test("rebase: يرجع لقبل البداية مش لنص الطريق", () => {
  git("switch", "-qc", "f", "HEAD~1"); commit("f.txt", "1\n", "f1"); const h = commit("f.txt", "2\n", "f2");
  git("rebase", "-q", "main"); assert.notEqual(head(), h);
  assert.equal(oops("--do").code, 0); assert.equal(head(), h); assert.equal(git("branch", "--show-current"), "f");
});
test("merge بـ fast-forward ومن غيره", () => {
  git("switch", "-qc", "f"); commit("f.txt", "1\n", "f1"); git("switch", "-q", "main"); const h = head();
  git("merge", "-q", "f"); oops("--do"); assert.equal(head(), h);
  git("merge", "-q", "--no-ff", "f"); oops("--do"); assert.equal(head(), h); assert.equal(existsSync(join(dir, "f.txt")), false);
});
test("تعديل متحفظش على نفس الملف: يرفض وميمسحوش", () => {
  git("reset", "-q", "--hard", "HEAD~1"); put("a.txt", "شغل\n"); const r = oops("--do");
  assert.equal(r.code, 1); assert.equal(readFileSync(join(dir, "a.txt"), "utf8"), "شغل\n");
});
test("اترفع: يرفض ويقول revert، و --force يعدّي", () => {
  execFileSync("git", ["init", "-q", "--bare", join(root, "o.git")], { env: env() });
  git("remote", "add", "origin", join(root, "o.git")); git("push", "-q", "-u", "origin", "main");
  const r = oops("--do"); assert.equal(r.code, 3); assert.match(r.out, /git revert/);
  assert.equal(oops("--do", "--force").code, 0);
});
test("في نص merge: يقول --abort", () => {
  git("switch", "-qc", "f", "HEAD~1"); commit("a.txt", "f\n", "f1"); spawnSync("git", ["merge", "main"], { cwd: dir, env: env() });
  const r = oops("--do"); assert.equal(r.code, 1); assert.match(r.out, /merge --abort/);
});
test("فرع اتمسح: --branches يلاقيه بهاشه", () => {
  git("switch", "-qc", "lost"); const h = commit("l.txt", "l\n", "lost work"); git("switch", "-q", "main"); git("branch", "-D", "lost");
  const r = oops("--branches"); assert.match(r.out, /lost work/); assert.ok(r.out.includes($__btgit branch lost $__{h.slice(0, 7)}$__bt));
});
~~~

## شغّله

~~~bash
mkdir -p ~/bin && cp git-oops.js git-oops.test.mjs ~/bin/
git config --global alias.oops '!node ~/bin/git-oops.js'
node --test ~/bin/git-oops.test.mjs
~~~

~~~text node --test --test-reporter=tap git-oops.test.mjs | grep -E "^(ok|not ok|# (tests|pass|fail))"
ok 1 - من غير --do مبيغيّرش حاجة
ok 2 - commit: الفرع يرجع والتعديل يفضل staged، و --redo يرجّعه
ok 3 - amend: الـ commit القديم يرجع والزيادة staged
ok 4 - reset --hard: الـ commits والملفات يرجعوا
ok 5 - reset عادي: الفرع يرجع والشغل زي ما هو
ok 6 - rebase: يرجع لقبل البداية مش لنص الطريق
ok 7 - merge بـ fast-forward ومن غيره
ok 8 - تعديل متحفظش على نفس الملف: يرفض وميمسحوش
ok 9 - اترفع: يرفض ويقول revert، و --force يعدّي
ok 10 - في نص merge: يقول --abort
ok 11 - فرع اتمسح: --branches يلاقيه بهاشه
# tests 11
# pass 11
# fail 0
~~~

## الشرح: رتّب البنا كده

**١. اقرا الدفتر.** [[git log -g --format=%H%x00%gs]] بيدي رقم المكان وسبب الحركة، وبينهم حرف صفر ([[%x00]]) مستحيل يبقى في رسالة. القاعدة اللي كل حاجة مبنية عليها: السطر ٠ هو دلوقتي، والسطر ١ هو **قبل** آخر حركة.

**٢. [[plan]] بتختار الأمر، ومبتنفّذش.** كل نوع ليه إلغاء مختلف:

| آخر حركة | الإلغاء | ليه |
|---|---|---|
| commit أو amend | [[reset --soft]] | الشغل يفضل متجهّز |
| merge أو pull أو cherry-pick | [[reset --keep]] | الملفات ترجع، وتعديلاتك المفتوحة لأ |
| reset | [[reset --keep]] أو [[reset]] | حسب ملفاتك اتغيّرت ولا لأ |
| rebase | دفتر **الفرع** | دفتر HEAD فيه كل خطوة pick |
| switch | [[switch]] للفرع القديم | |

مفيش [[--hard]] في الأداة كلها.

**٣. حالة reset اللي بتخدع.** الدفتر بيكتب [[reset: moving to HEAD~1]] سواء كان soft أو hard. فبنسأل الملفات: [[git diff --quiet OLD]]. لو ملفاتك زي المكان القديم يبقى الـ reset ملمسهاش، ونرجّع الفرع والـ staging بس.

**٤. [[guard]] بترفض قبل ما نلمس.** في نص merge أو rebase؟ الحل [[--abort]]. الـ commit على السيرفر ([[--not --remotes]])؟ الحل revert. ولو فيه شغل متحفظش على نفس الملف، [[--keep]] نفسها بترفض (الاختبار رقم ٨).

**٥. الرجوع في الكلام.** قبل أي تنفيذ بنحط [[refs/oops/N]] على المكان الحالي. ده اسم حقيقي، فـ [[git gc]] ميقدرش يمسح الـ commits دي، على عكس الدفتر. و [[--redo]] بيرفض لو اتحركت بعدها.

**٦. الاختبارات معزولة.** [[GIT_CONFIG_GLOBAL]] بيشاور على ملف في الفولدر المؤقت، فالاختبار مبيلمسش إعداداتك ونتيجته واحدة على أي جهاز. اتشغّلوا على ويندوز (Git 2.56 و Node 24) و Ubuntu 24.04 (Git 2.43 و Node 18).

**الغلط الشائع:** تنادي git بنص واحد ([[exec("git reset " + x)]]). اسم فرع فيه مسافة أو [[;]] بيتنفّذ كأمر. [[spawnSync("git", [...])]] بيبعت كل كلمة لوحدها.

**حدودها:** مبترجّعش تعديل عمره ما دخل Git، ولا بتلغي push. و [[--do]] مرتين ورا بعض بترجّعك مكانك (بتلغي الإلغاء)، زي Ctrl+Z في برامج قديمة.` },
        { lvl: 'فكرة', t: R`[[disaster.sh]]: مدرّب كوارث`, what: R`اللي بيتوتر وقت المصيبة هو اللي أول مرة يشوفها. السكربت بيعملك كارثة عشوائية في المعمل ويحكيلك الموقف، وانت تصلّحها، و [[check]] يفحص الحالة نفسها مش الأوامر اللي كتبتها. ابدأ بالست كوارث دي، وزوّد عليهم أول حاجة تحصلك في الشغل.`, done: R`الست كوارث بيتحلوا و [[check]] بيقول «اتحلّت»، والحل الغلط (زي [[reset --hard]] في رقم ٣) بيتمسك.`, ext: R`عدّاد وقت وأحسن رقم ليك، ووضع امتحان بخمس كوارث ورا بعض، وكارثة فيها اتنين شغالين على نفس الفرع (clone تاني)، ومراجعة الأوامر اللي استخدمتها من الدفتر مع الحل الأقصر.`, sol: R`## شكله

~~~text sh disaster.sh new 3
عملت commit على main وكان المفروض يبقى على feature/gift. وعندك تعديل متحفظش في cart.js.
المطلوب: الـ commit على feature/gift، و main زي origin/main، والتعديل لسه موجود.

الكارثة 3 جاهزة في shop. خلصت؟ sh disaster.sh check
~~~
~~~text sh disaster.sh check; echo "rc=$?"
الكارثة 3:
  ✗ الـ commit على feature/gift
  ✗ main زي origin/main
  ✓ التعديل المتحفظش موجود
لسه. تلميح: sh disaster.sh hint
rc=1
~~~

حل غلط بيبان إنه اشتغل:

~~~text cd shop; git reset --hard origin/main; cd ..; sh disaster.sh check
الكارثة 3:
  ✗ الـ commit على feature/gift
  ✓ main زي origin/main
  ✗ التعديل المتحفظش موجود
لسه. تلميح: sh disaster.sh hint
~~~

main فعلًا بقت زي السيرفر، بس الـ commit ملوش فرع والتعديل اللي من ساعة راح. والصح:

~~~text cd shop; git branch feature/gift; git reset --keep origin/main; cd ..; sh disaster.sh check
الكارثة 3:
  ✓ الـ commit على feature/gift
  ✓ main زي origin/main
  ✓ التعديل المتحفظش موجود
اتحلّت
~~~

## الكود

لازم [[lab.sh]] (من درس «git restore») يبقى في نفس الفولدر.

~~~bash disaster.sh
#!/bin/sh
# disaster.sh: مدرّب كوارث. new [رقم] يعمل كارثة، و check يقولك اتحلّت ولا لأ، و hint تلميح
# لازم lab.sh جنبه. كل حاجة بتحصل جوه فولدر shop بتاع المعمل بس
here=$(cd "$(dirname "$0")" && pwd); cd "$here" || exit 2
g() { git -C shop "$@"; }
state() { g config "lab.$1"; }
say() { printf '%s\n' "$@"; }
ok() { if eval "$2"; then echo "  ✓ $1"; else echo "  ✗ $1"; bad=1; fi; }
now=2026-11-20T10:00:00+0200; export GIT_AUTHOR_DATE=$now GIT_COMMITTER_DATE=$now

new() {
  n=$__{1:-$(( $(date +%S | sed 's/^0//') % 6 + 1 ))}
  case $n in [1-6]) ;; *) echo "الكوارث من 1 لـ 6" >&2; exit 2 ;; esac
  sh lab.sh || exit 1
  case $n in
    1) echo 'module.exports = [1, 2];' > shop/cart.js; g commit -qam "feat: two items in cart"
       g config lab.want "$(g rev-parse HEAD)"; g reset -q --hard HEAD~1
       say "عملت reset --hard والـ commit بتاع «feat: two items in cart» اختفى." "المطلوب: main ترجع واقفة عليه بنفس رقمه." ;;
    2) g config lab.want "$(g rev-parse feature/coupon)"; g branch -q -D feature/coupon
       say "مسحت feature/coupon وهو لسه مترفعش." "المطلوب: الفرع يرجع بنفس الاسم ونفس الـ commits، وإنت فاضل على main." ;;
    3) echo 'const gift = true;' > shop/gift.js; g add .; g commit -qm "feat: gift wrap"; g config lab.want "$(g rev-parse HEAD)"
       echo '// شغل متحفظش' >> shop/cart.js
       say "عملت commit على main وكان المفروض يبقى على feature/gift. وعندك تعديل متحفظش في cart.js." "المطلوب: الـ commit على feature/gift، و main زي origin/main، والتعديل لسه موجود." ;;
    4) echo 'TOKEN=abc123' > shop/secret.txt; echo 'module.exports = [1];' > shop/cart.js; g add .; g commit -qm "feat: first item"
       say "secret.txt دخل في آخر commit، ولسه متعملش push." "المطلوب: نفس الـ commit (رسالته وتعديل cart.js) من غير الملف، والملف يفضل على جهازك." ;;
    5) g config lab.want "$(g rev-parse origin/main)"
       say "node check.js بيقول FAIL، والـ commit السبب على main ومرفوع من أيام." "المطلوب: الاختبار ينجح، واللي صلّحته يبقى على السيرفر، من غير ما تغيّر تاريخ حد." ;;
    6) echo 'module.exports = [1];' > shop/cart.js; g commit -qam "feat: first item"; g config lab.want "$(g rev-parse HEAD)"
       echo '<p>sale</p>' >> shop/index.html; g commit -q -a --amend -m "feat: sale banner"
       say "كتبت --amend بالغلط، فالـ commit بتاع «feat: first item» اتبلع جوه «feat: sale banner»." "المطلوب: commitين منفصلين بالترتيب ده، والأول بنفس رقمه القديم." ;;
  esac
  g config lab.n "$n"; echo; echo "الكارثة $n جاهزة في shop. خلصت؟ sh disaster.sh check"
}

hint() {
  case $(state n) in
    1) echo "اسأل الدفتر: git reflog" ;;
    2) echo "git مسجّل كل انتقال. دوّر على آخر مرة كنت على الفرع: git reflog | grep coupon" ;;
    3) echo "الفرع مجرد اسم: اعمل اسم جديد هنا، وبعدين رجّع main. وأنهي reset بيحافظ على التعديل؟" ;;
    4) echo "شيله من الـ index مش من الديسك، وبعدين --amend" ;;
    5) echo "git bisect run node check.js، وبعدين revert مش reset" ;;
    6) echo "الـ commit القديم لسه في HEAD@{1}. وأنهي reset بيسيب التعديل متجهّز؟" ;;
    *) echo "ابدأ بـ: sh disaster.sh new" ;;
  esac
}

check() {
  n=$(state n 2> /dev/null) || { hint; exit 2; }
  bad=0 want=$(state want); echo "الكارثة $n:"
  case $n in
    1) ok "main على الـ commit الضايع" '[ "$(g rev-parse main)" = "$want" ]'; ok "الملف رجع" 'grep -q "1, 2" shop/cart.js' ;;
    2) ok "الفرع رجع بنفس الـ commit" '[ "$(g rev-parse -q --verify feature/coupon)" = "$want" ]'; ok "إنت على main" '[ "$(g branch --show-current)" = main ]' ;;
    3) ok "الـ commit على feature/gift" '[ "$(g rev-parse -q --verify feature/gift)" = "$want" ]'; ok "main زي origin/main" '[ "$(g rev-parse main)" = "$(g rev-parse origin/main)" ]'; ok "التعديل المتحفظش موجود" 'grep -q "متحفظش" shop/cart.js' ;;
    4) ok "الملف مش في آخر commit" '! g cat-file -e HEAD:secret.txt 2> /dev/null'; ok "commit واحد بنفس الرسالة" '[ "$(g log --format=%s origin/main..)" = "feat: first item" ]'; ok "تعديل cart.js جواه" 'g show HEAD:cart.js | grep -q 1'; ok "الملف لسه على الديسك" '[ -f shop/secret.txt ]' ;;
    5) ok "الاختبار بينجح" '(cd shop && node check.js > /dev/null)'; ok "التاريخ القديم زي ما هو" 'g merge-base --is-ancestor "$want" main'; ok "السيرفر عنده التصليح" '[ "$(git -C shop.git rev-parse main)" = "$(g rev-parse main)" ]'; ok "مفيش حاجة متحفظتش" 'g diff --quiet HEAD' ;;
    6) ok "الأول بنفس رقمه" '[ "$(g rev-parse HEAD~1)" = "$want" ]'; ok "التاني فيه البانر بس" '[ "$(g show --format= --name-only HEAD)" = index.html ]' ;;
  esac
  [ $bad = 0 ] && echo "اتحلّت" || echo "لسه. تلميح: sh disaster.sh hint"
  return $bad
}

case $__{1:-} in new) new "$2" ;; check) check ;; hint) hint ;; *) sed -n '2,3s/^# *//p' "$0"; exit 2 ;; esac
~~~

## الشرح: ليه التصميم ده

- **بيفحص الحالة مش الطريقة.** فيه كذا حل صح لكل كارثة ([[cherry-pick]] أو [[branch]] + [[reset]]...). كل [[ok]] سؤال واحد عن الريبو: الفرع واقف فين؟ الملف لسه موجود؟ السيرفر عنده إيه؟
- **الإجابة محفوظة في [[git config lab.want]]** بتاع الريبو نفسه: رقم الـ commit اللي المفروض توصله، اتسجّل قبل الكارثة.
- **كل كارثة فيها فخ.** في ٣ تعديل مفتوح بيمسك اللي بيستخدم [[--hard]]، وفي ٤ لازم الملف يفضل على الديسك، وفي ٥ لازم التاريخ القديم يفضل (فـ reset و force مبيعدّوش).
- **أمان:** [[lab.sh]] بيرفض يمسح فولدر [[shop]] لو مش هو اللي عامله (علامة [[lab.oops]] في إعداداته). جرّبناه على فولدر عادي:

~~~text mkdir shop; sh disaster.sh new 1; echo "rc=$?"
فيه فولدر shop هنا مش بتاع المعمل، مش هلمسه
rc=1
shop
~~~

## حلول الستة (بعد ما تحاول)

| الكارثة | الحل |
|---|---|
| ١: reset --hard | [[git reset --hard "HEAD@{1}"]] |
| ٢: فرع اتمسح | [[git branch feature/coupon "HEAD@{1}"]] |
| ٣: commit على main | [[git branch feature/gift]] وبعدين [[git reset --keep origin/main]] |
| ٤: ملف سر في الـ commit | [[git rm --cached secret.txt]] وبعدين [[git commit --amend --no-edit]] |
| ٥: bug مرفوع | [[git bisect run node check.js]]، و [[reset]]، و [[git revert]]، و [[git push]] |
| ٦: amend بالغلط | [[git reset --soft "HEAD@{1}"]] وبعدين [[git commit -m "feat: sale banner"]] |

كلهم اتجرّبوا، وده مثلًا آخرهم:

~~~text git reset --soft "HEAD@{1}"; git commit -m "feat: sale banner"; sh disaster.sh check
الكارثة 6:
  ✓ الأول بنفس رقمه
  ✓ التاني فيه البانر بس
اتحلّت
~~~

**الغلط الشائع** في رقم ٢: تاخد الرقم من أول سطر في الدفتر:

~~~text git reflog
ac528c3 HEAD@{0}: checkout: moving from feature/coupon to main
0a5d9be HEAD@{1}: commit: wip 2
34f8ec4 HEAD@{2}: commit: wip coupon
ac528c3 HEAD@{3}: checkout: moving from main to feature/coupon
~~~

السطر [[HEAD@{0}]] فيه اسم الفرع، بس رقمه هو المكان اللي **رحتله** (main). آخر commit على الفرع في السطر اللي تحته. و [[check]] بيمسكها: «الفرع رجع بنفس الـ commit» بتطلع ✗.` },
      ],
      items: [
        {
          cmd: "git restore",
          title: "ارجع ملف لآخر commit",
          learn: R`ترجّع ملف أو فولدر لأي نسخة محفوظة، وتلغي [[git add]] من غير ما تخسر التعديل، وتعرف قبل ما تدوس Enter النسخة جاية منين ورايحة فين.`,
          out: R`بعد [[git restore --staged notes.txt]] الملف بيفضل على جهازك بـ [[??]]، وبعد [[git restore index.js]] التعديل بيختفي و [[git status -s]] فاضي.`,
          desc: R`[[git restore]] بيرجّع ملف لنسخة محفوظة. من غير فلاجات ([[git restore index.js]]) بيكتب فوق ملفك آخر نسخة متحفظة (من منطقة التحضير، أو من آخر commit لو مفيش حاجة متجهزة)، يعني أي تعديل عملته ولسه معملتلوش add بيتمسح. التعديل ده عمره ما دخل Git، فمالوش رجوع من أي حتة.

[[--staged]] حاجة تانية خالص: بتلغي الـ [[add]] بس، يعني بتشيل الملف من منطقة التحضير والتعديل نفسه بيفضل في ملفك. دي آمنة تمامًا. و [[--source a1b2c3d]] بتجيب الملف زي ما كان في commit معين (الرقم ده الـ hash من [[git log --oneline]])، والملفات التانية مش بتتأثر.

قبل أي restore من غير [[--staged]] بص على [[git diff index.js]]: اللي هيظهر ده بالظبط اللي هيضيع.`,
          example: R`git restore index.js
git restore --staged index.js
git restore --source a1b2c3d index.js`,
          try: "بوّظ ملف عمدًا، ورجّعه بـ restore.",
          flag: "danger",
          deep: {
            why: "عدّلت ملف وبوّظته، وعايز ترجّعه زي ما كان في آخر commit. أو عملت add لملف بالغلط وعايز تشيله من التحضير.",
            how: R`افتكر التلات أماكن (ملفاتك، ومنطقة التحضير، والـ commits). [[restore]] بياخد نسخة من مكان ويحطها في مكان تاني:

[[git restore file]] بياخد النسخة اللي في منطقة التحضير (أو آخر commit لو مفيش حاجة متحضرة) ويكتبها فوق ملفك. يعني تعديلاتك اللي معملتلهاش add بتتمسح. وده من الحاجات القليلة في Git اللي مالهاش رجوع، لأن التعديلات دي عمرها ما اتحفظت في Git.

[[git restore --staged file]] العكس: بيشيل الملف من منطقة التحضير (يعني يلغي الـ add)، والتعديل نفسه بيفضل في ملفك. آمن تمامًا.

و [[--source a1b2c3d]] بيجيب الملف زي ما كان في commit معين قديم، والباقي ميتأثرش.`,
            when: "جرّبت حاجة ومنفعتش: ارجع لآخر commit. عملت [[add .]] ودخل ملف مش عايزه: [[--staged]]. ملف اتبوّظ من كام commit: [[--source]].",
            mistakes: "[[restore]] من غير [[--staged]] وانت كنت عايز تلغي الـ add بس، فتمسح شغلك. اقرا الأمر كويس. وتعمل تعديل مؤقت وترجّعه بـ [[git checkout -- file]] وفي الملف شغل مش متعمله commit، فيروح معاه. وتصدّق [[git status]] النضيف وتنسى إن الملفات المبنية (المتجاهَلة) لسه فيها التعديل لحد ما تبني تاني."
          },
          teach: R`## الأول: التلات أماكن اللي الملف بيتنقل بينهم

[[git restore]] بياخد نسخة من ملف من مكان ويكتبها في مكان تاني. فلازم تفتكر الأماكن التلاتة:

| المكان | اسمه في Git | فيه إيه |
|---|---|---|
| ملفاتك اللي قدامك | working tree | اللي بتعدّله في المحرر |
| منطقة التحضير | staging area أو index | اللي عملتله [[git add]] |
| آخر commit | [[HEAD]] | آخر نسخة اتحفظت في التاريخ |

كل سطر في المثال بينقل نسخة في اتجاه مختلف. كل الأوامر تحت اتشغّلت في Git Bash على ويندوز (Git 2.56) في repo تجربة فيه ملف [[index.js]] وعليه commitين: [[v1]] و [[v2]].

---

## ١. [[git restore index.js]]

### الحالة قبل الأمر

بوّظنا الملف بسطر زيادة:

~~~bash
echo 'BROKEN' >> index.js
git status -s
~~~

~~~text الناتج
 M index.js
~~~

[[-s]] من short: سطر لكل ملف. والحرف [[M]] (modified) في **العمود التاني** معناه إن الملف اتعدّل في ملفاتك ولسه متعملهوش add. العمود الأول للـ staging والتاني لملفاتك.

### بص الأول على اللي هيضيع

~~~bash
git diff index.js
~~~

~~~text الناتج
diff --git a/index.js b/index.js
index 64d0be2..58d3f11 100644
--- a/index.js
+++ b/index.js
@@ -1 +1,2 @@
 console.log("v2")
+BROKEN
~~~

أول ٤ سطور بتقول إن المقارنة بين [[a/index.js]] (النسخة المحفوظة) و [[b/index.js]] (ملفك). و [[@@ -1 +1,2 @@]] معناها: السطر ١ في القديم بقى سطرين في الجديد. والسطر اللي قدامه [[+]] ده بالظبط اللي هيتمسح.

### الأمر نفسه

~~~bash
git restore index.js
git status -s
cat index.js
~~~

~~~text الناتج
console.log("v2")
~~~

[[git restore]] مطبعش أي حاجة، و [[git status -s]] مطبعش حاجة (يعني مفيش تعديلات)، والملف رجع زي آخر commit. السكوت في Git معناه إن الأمر نجح.

> من غير أي فلاج، restore بياخد النسخة من **منطقة التحضير** ويكتبها فوق ملفك. ولو مفيش حاجة متحضرة، منطقة التحضير بتبقى نفس آخر commit. والتعديل اللي اتمسح عمره ما دخل Git، فمالوش رجوع، ولا حتى من [[git reflog]].

### الفخ: عملت add للبوظان

~~~bash
echo 'BAD' >> index.js
git add index.js
git restore index.js
git status -s
~~~

~~~text الناتج
M  index.js
~~~

الملف **مارجعش**. ليه؟ لأن restore جاب النسخة من منطقة التحضير، واللي في منطقة التحضير هو البوظان نفسه. و [[M]] هنا في العمود **الأول**، يعني التعديل staged.

---

## ٢. [[git restore --staged index.js]]

[[--staged]] بتغيّر الاتجاه: خد النسخة من آخر commit واكتبها في **منطقة التحضير** بس، وسيب ملفك في حاله. يعني بتلغي الـ add:

~~~bash
git restore --staged index.js
git status -s
~~~

~~~text الناتج
 M index.js
~~~

الـ [[M]] اتنقلت من العمود الأول للتاني: التعديل لسه في ملفك بس مبقاش متحضر. ده آمن تمامًا، مفيش حاجة بتضيع. ودلوقتي لو عايز ترمي التعديل كمان: [[git restore index.js]].

---

## ٣. [[git restore --source a1b2c3d index.js]]

[[--source]] بتقول: «هات النسخة من الـ commit ده، مش من التحضير». والرقم ده الـ hash بتاع الـ commit، وبتجيبه من:

~~~bash
git log --oneline
~~~

~~~text الناتج
058b834 v2
bc4f15f v1
~~~

كل سطر: أول ٧ حروف من رقم الـ commit (الـ hash)، وبعده الرسالة. Git بيقبل الرقم المختصر طول ما مفيش commit تاني بيبدأ بنفس الحروف.

~~~bash
git restore --source bc4f15f index.js
cat index.js
git status -s
~~~

~~~text الناتج
console.log("v1")
 M index.js
~~~

الملف رجع زي [[v1]]، وباقي الملفات متأثرتش. ولاحظ إن [[git status]] شايفه **متعدّل** ([[ M]]): restore مش بيعمل commit، هو بيغيّر ملفك بس. لو عايز التغيير ده يتحفظ: [[git add]] و [[git commit]] عادي، ولو غيّرت رأيك: [[git restore index.js]] يرجّعه لآخر commit.

---

## ٤. حالة: تعديل مؤقت عشان تصوّر شاشة، وترجّعه من غير ما يفضل منه حاجة

**الموقف:** محتاج صورة لشاشة في برنامجك (لتوثيق، أو لتقرير باج) والشاشة دي مبتتوصلش بسهولة (محتاجة حساب معيّن، أو خطوات كتير). أسرع حل: تعدّل سطر واحد مؤقتًا يخلي البرنامج يفتح عليها، تبني، تصوّر، وترجّع. والخطر: التعديل المؤقت يفضل في الكود، أو في **الملف المبني**، ويوصل للناس.

المعمل (ريبو صغير: [[app.js]] و [[build.sh]] بيطلّع [[out/app.js]]، و [[out/]] في [[.gitignore]]):

~~~bash تجهيز المعمل
mkdir -p shots && git init -q shotlab && cd shotlab
printf "const START = 'home';\nconsole.log('screen:', START);\n" > app.js
printf '%s\n' 'mkdir -p out' '{ echo "// built $(date +%H:%M:%S)"; cat app.js; } > out/app.js' > build.sh
echo out/ > .gitignore
git add . && git commit -qm init
~~~

والخطوات:

~~~bash
git status --short            # ١. لازم يطلع فاضي قبل ما تبدأ
sed -i "s/const START = 'home';/const START = process.env.LAB_SCREEN || 'home';/" app.js
git diff --stat               # ٢. سطر واحد بس اتغيّر
bash build.sh
LAB_SCREEN=settings node out/app.js
cp out/app.js ../shots/settings-build.js
git checkout -- app.js        # ٣. رجّع الكود
git status --short
LAB_SCREEN=settings node out/app.js
bash build.sh                 # ٤. ابني تاني
LAB_SCREEN=settings node out/app.js
~~~

~~~text الناتج (Git Bash)
 app.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
screen: settings
screen: settings
screen: home
~~~

- [[git status --short]] فاضي في الأول: مفيش شغل مش محفوظ. ده شرط، مش تفصيلة (تحت ليه).
- [[git diff --stat]] بعد التعديل: [[1 insertion(+), 1 deletion(-)]] = سطر واحد اتبدّل. لو طلع أكتر، فيه حاجة اتغيّرت غير اللي قاصده.
- [[LAB_SCREEN=settings]]: التعديل نفسه مبيفتحش الشاشة لوحده؛ بيفتحها **لو** المتغير موجود. فحتى لو نسيته، البرنامج العادي ميتغيّرش. (و [[VAR=value command]] بيحط المتغير للأمر ده بس: درس bash «VAR=value».)
- [[git checkout -- app.js]] (أو [[git restore app.js]]، نفس الحاجة): الملف رجع زي آخر commit، و [[git status --short]] رجع فاضي.

**الفخ:** بعد الـ checkout و [[git status]] النضيف، [[out/app.js]] لسه بيفتح [[settings]]! [[grep -c LAB_SCREEN out/app.js]] طلّع [[1]]. Git مش شايف [[out/]] أصلًا (متجاهَل)، فـ «نضيف» معناها الكود بس. الملف المبني لسه فيه التعديل لحد ما تبني تاني، ولو حد نشر أو رفع اللي في [[out/]] دلوقتي هيطلع بيه. بعد [[bash build.sh]]: [[screen: home]] و [[grep -c]] طلّع [[0]]. عشان كده آخر خطوة إجبارية.

**ليه لازم commit (أو stash) الأول:** جرّبنا من غير:

~~~text الناتج (فيه سطر جديد [[version 2]] مش متعمله commit، وبعدين التعديل المؤقت، وبعدين checkout)
 M app.js
--- after checkout
const START = 'home';
console.log('screen:', START);
~~~

[[git checkout -- app.js]] رجّع الملف كله لآخر commit، فراح التعديل المؤقت **وراح معاه** [[version 2]] اللي كان شغل حقيقي، ومالوش رجوع (مكانش في Git أصلًا). الحلّين اللي اشتغلوا:

| الطريقة | الخطوات | النتيجة |
|---|---|---|
| commit الأول | [[git commit -am "wip: ..."]] ثم التعديل المؤقت ثم [[git checkout -- app.js]] | [[version 2]] فضل، لأنه بقى في آخر commit |
| stash الأول | [[git stash]] ثم التعديل والبناء والتصوير ثم [[git restore app.js]] و [[bash build.sh]] ثم [[git stash pop]] | رجع [[ M app.js]] فيه [[version 3]] (الشغل)، والبناء [[screen: home]] |

**حلول رفضناها:**
- تعدّل [[out/app.js]] نفسه بدل الكود: أي build بيمسح تعديلك، ولو البناء بيعمل minify مش هتلاقي السطر.
- تضيف الخاصية دي للبرنامج بشكل دائم «عشان المرة الجاية»: ممكن تبقى فكرة كويسة، بس دي قرار تصميم لوحده (أمان وواجهة)، مش جزء من «صورة واحدة».
- ترجّع التعديل بـ [[sed]] عكسي: لو كتبته غلط (مسافة زيادة) هيفضل فرق. [[git checkout]] بيرجّع الملف بالظبط، و [[git status --short]] يأكد.

**الخطوات في سطر:** نضيف ← سطر واحد ([[git diff --stat]]) ← ابني ← صوّر وانسخ ← [[git checkout -- file]] ← [[git status --short]] فاضي ← ابني تاني ← اتأكد إن الناتج رجع عادي.

---
## مين بيكتب فين

| الأمر | بياخد النسخة من | بيكتبها في | ممكن يضيّع شغل؟ |
|---|---|---|---|
| [[git restore file]] | منطقة التحضير | ملفك | آه، تعديلاتك اللي من غير add |
| [[git restore --staged file]] | آخر commit | منطقة التحضير | لأ |
| [[git restore --source hash file]] | الـ commit ده | ملفك | آه، تعديلاتك الحالية على الملف ده |

الأوامر دي نفسها بالظبط في PowerShell و CMD والماك، لأنها أوامر Git مش أوامر الشيل.

## الخلاصة

- [[--staged]] = الغي الـ add بس، آمن.
- من غير [[--staged]] = ارمي تعديلاتك، ومالهاش رجوع، فبص على [[git diff]] الأول.
- لو عملت add للبوظان: [[--staged]] الأول، وبعدين restore العادي.
- تعديل مؤقت (لصورة أو تجربة): commit أو stash الأول، وبعد الرجوع [[git status --short]] فاضي **وابني تاني**، لأن Git مش شايف الملفات المبنية.

بعد كده: ترجيع حتة من ملف بس في درس «git restore -p و reset -p»، والمقارنة الكاملة في درس «reset ولا checkout ولا restore».

## معمل الوحدة: [[lab.sh]]

تمارين الوحدة كلها على ريبو واحد اسمه [[shop]]، ومعاه [[shop.git]] بيلعب دور GitHub. اعمل فولدر [[~/lab/oops]]، واحفظ فيه السكربت ده، وشغّله:

~~~bash lab.sh
#!/bin/sh
# lab.sh: ريبو shop للتجارب، ومعاه shop.git مكان GitHub. شغّله تاني يرجّع كل حاجة زي الأول
set -e
if [ -d shop ] && [ "$(git -C shop config lab.oops)" != yes ]; then
  echo "فيه فولدر shop هنا مش بتاع المعمل، مش هلمسه" >&2; exit 1
fi
rm -rf shop shop.git
git init -q --bare -b main shop.git
git init -q -b main shop
cd shop
git config lab.oops yes
git config user.name Ali; git config user.email ali@example.com
git config core.autocrlf false; git config commit.gpgsign false
git remote add origin ../shop.git
n=0
save() { # save "مين" "الرسالة"
  n=$((n + 1)); d="2026-11-0$__{n}T10:00:00+0200"; mail=$(echo "$1" | tr 'AS' 'as')@example.com
  git add .
  GIT_AUTHOR_NAME=$1 GIT_AUTHOR_EMAIL=$mail GIT_COMMITTER_NAME=$1 GIT_COMMITTER_EMAIL=$mail \
  GIT_AUTHOR_DATE=$d GIT_COMMITTER_DATE=$d git commit -q -m "$2"
}
printf 'node_modules/\n.env\n*.log\n' > .gitignore
printf '# shop\n' > README.md
printf '<h1>shop</h1>\n' > index.html
save Ali "init: shop page"
cat > price.js <<'E'
const TAX = 0.14;

function total(items) {
  const sum = items.reduce((s, i) => s + i.price * i.qty, 0);
  return sum * (1 + TAX);
}

module.exports = { total };
E
save Sara "feat: price with tax"
cat > check.js <<'E'
const { total } = require("./price.js");
const got = total([{ price: 10.5, qty: 2 }]);
if (Math.abs(got - 23.94) > 0.001) { console.log("FAIL total =", got.toFixed(2)); process.exit(1); }
console.log("ok total =", got.toFixed(2));
E
save Ali "test: check the total"
GIT_COMMITTER_DATE=2026-11-03T11:00:00+0200 git tag -a v1.0.0 -m "Release v1.0.0"
printf 'module.exports = [];\n' > cart.js
save Ali "feat: empty cart"
sed 's/return sum \* (1 + TAX)/return Math.floor(sum) * (1 + TAX)/; s/i.price \* i.qty/Math.floor(i.price) * i.qty/' price.js > t; cat t > price.js; rm t
save Ali "refactor: simpler numbers"
printf '# shop\n\nRun: node check.js\n' > README.md
save Sara "docs: how to run"
printf '<h1>shop</h1>\n<footer>2026</footer>\n' > index.html
save Ali "feat: footer"
git push -q -u origin main
git push -q origin v1.0.0
git switch -q -c feature/coupon
printf 'const COUPONS = { SAVE10: 0.1 };\n' > coupon.js
save Ali "wip coupon"
printf 'const COUPONS = { SAVE10: 0.1 };\nmodule.exports = { COUPONS };\n' > coupon.js
save Ali "wip 2"
git switch -q main
~~~

~~~text git log --oneline --graph --all --decorate
* 0a5d9be (feature/coupon) wip 2
* 34f8ec4 wip coupon
* ac528c3 (HEAD -> main, origin/main) feat: footer
* 5ed6c12 docs: how to run
* 2559853 refactor: simpler numbers
* c87474b feat: empty cart
* bae997c (tag: v1.0.0) test: check the total
* 23665d1 feat: price with tax
* 2271071 init: shop page
~~~

- التواريخ والأسامي ثابتة جوه السكربت، ورقم أي commit محسوب من محتواه وتاريخه واسم صاحبه. عشان كده الأرقام عندك هتبقى هي هي اللي في الدروس.
- فيه غلطة مقصودة في [[2559853]]: الـ refactor رمى الكسور، و [[node check.js]] بيقول [[FAIL total = 22.80]] بدل [[23.94]]. هتدوّر عليها في كذا درس.
- لخبطت الدنيا؟ [[cd .. && sh lab.sh && cd shop]] يرجّع كل حاجة. والسكربت بيرفض يمسح فولدر [[shop]] لو مش هو اللي عامله.
- كل الأوامر في الوحدة بترجع لإعدادات محلية في الريبو ده، فمبتلمسش [[~/.gitconfig]] بتاعك (ماعدا درس alias).`,
          lines: [
            "رجّع الملف زي آخر نسخة محفوظة، وتعديلاتك عليه تضيع.",
            "شيل الملف من التحضير (الغي الـ add)، والتعديل يفضل.",
            "هات الملف زي ما كان في commit معين قديم."
          ],
          sol: R`بعد ما تبوّظ الملف: [[git status -s]] بيوري [[ M index.js]]. بعد [[git restore index.js]]: [[git status -s]] مش بيطلّع حاجة، و [[cat]] بيوري المحتوى زي آخر commit.

[[restore]] مش بيطبع أي رسالة لو نجح، والسكوت هنا معناه إنه اشتغل.

الغلط الشائع: تبوّظ الملف وتعمل [[git add]] وبعدين [[git restore index.js]] فمايرجعش. الـ restore العادي بيرجّع من الـ staging، واللي في الـ staging هو البوظان. اعمل [[git restore --staged index.js]] الأول وبعدين [[git restore index.js]]. وخلّي بالك: التعديل اللي بيضيع بـ restore مش بيرجع من أي حتة.`,
          ref: [
            { t: "git docs: git-restore", url: "https://git-scm.com/docs/git-restore" },
            { t: "Pro Git: Undoing Things", url: "https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things" },
          ],
          pre: ["git/git status", { to: "git/git add / commit", why: R`الفرق بين ملفاتك والـ staging هو الدرس كله` }, "git/git diff"],
          practice: [
            { lvl: 'تحدي', t: R`اكتب [[shot.sh SCREEN DEST]] للمعمل بتاع «تعديل مؤقت عشان تصوّر شاشة»: يرفض يبدأ لو الريبو مش نضيف، ويعمل التعديل المؤقت ويرفض لو الـ diff مش سطر واحد بالظبط، ويبني وينسخ الناتج لـ [[DEST]]، و **في كل الأحوال** (حتى لو حاجة وقعت في النص) يرجّع [[app.js]] ويبني تاني. جرّبه ٣ مرات: ريبو نضيف، وريبو فيه تعديل مش محفوظ، وريبو السطر اللي بيعدّله اتغيّر.`, done: R`المرة الأولى بتنسخ وبعدها [[screen: home]] و [[git status]] فاضي و [[LAB_SCREEN]] مش في [[out/]]. التانية [[refused: working tree not clean]]. التالتة [[refused: expected 1 changed line, diff says 0]].`, sol: R`~~~bash shot.sh
#!/usr/bin/env bash
# shot.sh SCREEN DEST : يبني نسخة مؤقتة بتفتح SCREEN، ينسخها لـ DEST، ويرجّع كل حاجة
set -euo pipefail
screen=$1; dest=$2
if [ -n "$(git status --short)" ]; then
  echo "refused: working tree not clean:"; git status --short; exit 1
fi
sed -i "s/const START = 'home';/const START = process.env.LAB_SCREEN || 'home';/" app.js
changed=$(git diff --numstat | awk '{s+=$1+$2} END {print s+0}')
if [ "$changed" != "2" ]; then echo "refused: expected 1 changed line, diff says $changed"; git checkout -- app.js; exit 1; fi
trap 'git checkout -- app.js; bash build.sh; echo "restored and rebuilt"' EXIT
bash build.sh
echo "temp build: $(LAB_SCREEN="$screen" node out/app.js)"
cp out/app.js "$dest"
echo "copied to $dest"
~~~

~~~text الناتج (Git Bash): المرة الأولى، وبعدها فحص
temp build: screen: settings
copied to ../settings-build.js
restored and rebuilt
exit=0
after: screen: home | status: [] | LAB_SCREEN in out: 0
~~~

~~~text التانية ([[echo "// wip" >> app.js]] قبلها)
refused: working tree not clean:
 M app.js
exit=1
~~~

~~~text التالتة (السطر بقى [[const START = 'start';]] ومتعمله commit)
refused: expected 1 changed line, diff says 0
exit=1
~~~

**ليه كده:** [[git diff --numstat]] بيطبع لكل ملف «سطور اتضافت، سطور اتشالت، الاسم»؛ سطر واحد اتبدّل = [[1 1]] فمجموعهم [[2]]. و [[awk '{s+=$1+$2} END {print s+0}']] بيجمع كل الملفات، و [[s+0]] بيطبع [[0]] لما مفيش diff خالص بدل سطر فاضي (أول نسخة من السكربت طبعت [[diff says ]] فاضية). والـ [[trap ... EXIT]] بيتسجّل **بعد** ما التعديل اتعمل واتأكد، فبيشتغل مع أي خروج بعدها: عادي، أو [[set -e]] وقّف السكربت عشان [[node]] أو [[cp]] فشل. وقبل التسجيل، لو رفضنا، بنرجّع بإيدنا. والترتيب جوه الـ trap مهم: نرجّع الكود **وبعدين** نبني، عشان [[out/]] كمان يرجع.

الغلطة الشائعة: تحط [[git checkout -- app.js]] في آخر السكربت بدل [[trap]]: أي خطوة تفشل قبلها والتعديل المؤقت يفضل في الكود والبناء.` },
            { lvl: 'سريع', t: R`في المعمل: غيّر [[0.14]] لـ [[0.15]] في [[price.js]] واعمل [[git add price.js]]، وبعدين [[echo "BROKEN(" >> price.js]]. قبل ما تشغّل حاجة توقّع: [[git status -s]] هيكتب إيه؟ وبعد [[git restore price.js]] هيفضل إيه في الملف؟`, done: R`كتبت توقعك للحالتين، وبعدين شغّلت ولقيت الضريبة 0.15 لسه موجودة والسطر المكسور راح.`, sol: R`فيه تلات نسخ من نفس الملف دلوقتي: آخر commit فيه [[0.14]]، والـ staging فيه [[0.15]]، وملفك فيه [[0.15]] ومعاه السطر المكسور. عشان كده [[MM]]: حرف لكل فرق.

~~~text git status -s
MM price.js
~~~
~~~text بعد git restore price.js
M  price.js
~~~
~~~text git diff --staged | grep "^[+-]"
--- a/price.js
+++ b/price.js
-const TAX = 0.14;
+const TAX = 0.15;
~~~

[[restore]] من غير فلاجات جاب نسخة الـ **staging**، مش آخر commit. فالسطر المكسور راح، والضريبة الجديدة فضلت و [[M]] في العمود الأول.

**الغلط الشائع:** تفتكر إن [[git restore]] بيرجّع «آخر commit» دايمًا. ده بيحصل بس لما الـ staging يكون زي آخر commit. لو عايز الاتنين يرجعوا: [[git restore --staged --worktree price.js]].` },
            { lvl: 'تطبيق', t: R`كتبت كلمة سر في [[notes.txt]]، وعدّلت [[cart.js]]، وبعدين [[git add .]] دخّل الاتنين. طلّع [[notes.txt]] بس من غير ما تمسحه. وبعدين جرّب نفس الموقف في ريبو جديد لسه **مفيهوش ولا commit**، وصلّح الخطأ اللي هيطلع.`, done: R`[[notes.txt]] بقى [[??]] ومحتواه زي ما هو و [[cart.js]] لسه متجهّز، وفي الريبو الجديد كمان خرج من غير ما يتمسح.`, sol: R`~~~bash
git restore --staged notes.txt
git status -s
~~~

~~~text git status -s
M  cart.js
?? notes.txt
~~~

[[--staged]] بيكتب في الـ staging بس، وملفك على الديسك متلمسش.

في ريبو من غير commits نفس الأمر بيقع:

~~~text git restore --staged notes.txt
fatal: could not resolve 'HEAD'
~~~

السبب: [[--staged]] بياخد النسخة من [[HEAD]] (آخر commit)، ولسه مفيش HEAD. البديل [[git rm --cached]]: «انسى الملف ده من الـ staging وسيبه على الديسك»:

~~~text git rm --cached notes.txt
rm 'notes.txt'
~~~
~~~text git status -s
A  a.js
?? notes.txt
~~~

**الغلط الشائع:** [[git rm notes.txt]] من غير [[--cached]]. ده بيمسح الملف من الديسك كمان. وبعد ما تطلّعه حط اسمه في [[.gitignore]] عشان [[git add .]] الجاي ميرجّعهوش.` },
            { lvl: 'تطبيق', t: R`موقفين: (١) مسحت [[cart.js]] من الفولدر بالغلط. (٢) [[check.js]] اتمسح في commit قديم ([[git rm check.js]] وبعده commit، وبعدهم commit تاني). رجّع الاتنين. في التاني [[git restore check.js]] هيرفض: اعرف ليه، ولاقي الـ commit اللي مسحه لوحدك.

جهّز الحالة (من معمل نضيف):

~~~bash
rm cart.js                                             # الأول: صلّحه وبعدين كمّل
git rm check.js && git commit -m "chore: cleanup"      # التاني
echo >> README.md && git commit -am "docs: space"
~~~`, done: R`الملفين رجعوا، وعرفت رقم الـ commit اللي مسح [[check.js]] من غير ما تقلّب في الـ log بعينك.`, sol: R`الأول سهل، لأن النسخة في الـ staging:

~~~text git status -s
 D cart.js
~~~
~~~text git restore cart.js && git status -s && ls cart.js
cart.js
~~~

[[ D]] في العمود التاني: ممسوح من ملفاتك، ولسه موجود في الـ staging.

التاني:

~~~text git restore check.js
error: pathspec 'check.js' did not match any file(s) known to git
~~~

[[did not match any file(s) known to git]] يعني الاسم مش موجود لا في الـ staging ولا في آخر commit. لازم نقول لـ restore ياخده من commit **قبل** المسح:

~~~text git log --oneline --diff-filter=D -- check.js
1a683b6 chore: cleanup
~~~

[[--diff-filter=D]] بيسيب الـ commits اللي **مسحت** (Deleted) الملف بس. والنسخة السليمة في اللي قبله، وعلامتها [[^]]:

~~~bash
git restore --source "1a683b6^" check.js
git status -s
~~~

~~~text الناتج
?? check.js
~~~

[[??]] لأن restore كتب في ملفاتك بس، و HEAD ميعرفش الملف ده. كمّل بـ [[git add]] و [[git commit]].

**الغلط الشائع:** [[--source 1a683b6]] من غير [[^]]. ده الـ commit اللي الملف **مش** فيه، فيقولك [[pathspec did not match]] تاني.` },
            { lvl: 'تطبيق', t: R`عايز تشوف المشروع كله كان شكله إيه في [[v1.0.0]] من غير ما تنتقل من main: شغّل [[git restore --source v1.0.0 .]]. توقّع قبلها: [[cart.js]] (اللي اتضاف بعد [[v1.0.0]]) هيحصله إيه؟ وبعدين رجّع كل حاجة.`, done: R`عرفت مصير [[cart.js]]، ورجعت لـ [[git status -s]] فاضي بأمر واحد.`, sol: R`~~~bash
git restore --source v1.0.0 .
~~~
~~~text git status -s
 M README.md
 D cart.js
 M index.html
 M price.js
~~~
~~~text ls
README.md
check.js
index.html
price.js
~~~

[[cart.js]] **اتمسح** ([[ D]]). [[restore --source]] بيخلّي المسار اللي اديتهوله ([[.]] يعني كل حاجة) **مطابق** للنسخة القديمة، والنسخة القديمة مكانش فيها الملف ده. الملفات اللي Git مش متابعها بس هي اللي مبتتلمسش.

الرجوع:

~~~text git restore . && git status -s && ls
README.md
cart.js
check.js
index.html
price.js
~~~

لو عايز الملفات القديمة تيجي فوق الجديدة من غير مسح: [[--overlay]].

~~~text git restore --overlay --source v1.0.0 . && git status -s
 M README.md
 M index.html
 M price.js
~~~

**الغلط الشائع:** تشغّلها وعندك تعديلات من غير commit. [[.]] بيكتب فوق كل الملفات مرة واحدة ومفيش رجوع، فـ [[git status -s]] لازم يكون فاضي قبلها. ولو عايز تتفرّج بس من غير ما تلمس ملفاتك، [[git show v1.0.0:price.js]] أو worktree (التمرين ٤ هناك).` },
            { lvl: 'تحدي', t: R`متصدّقش جدول «مين بيكتب فين» اللي في الشرح: اثبته. اكتب [[matrix.sh]] بيجهّز [[README.md]] كل مرة بنفس الحالة (نسخة مختلفة في الـ commit والـ staging والديسك)، ويشغّل خمس أشكال من [[restore]]، ويطبع بعد كل واحد الـ staging فيه إيه والديسك فيه إيه.`, done: R`خمس سطور، وكل سطر مطابق للجدول، والريبو نضيف في الآخر.`, sol: R`~~~bash matrix.sh
#!/bin/sh
# matrix.sh: كل شكل من restore بيكتب فين؟ تجربة مش كلام
try() {
  git restore --source HEAD --staged --worktree README.md     # نقطة بداية واحدة
  echo STAGED > README.md; git add README.md; echo DISK > README.md
  "$@" README.md
  printf '%-40s index=%-8s disk=%s\n' "$(echo "$*" | cut -d' ' -f2-)" "$(git show :README.md | head -1)" "$(head -1 README.md)"
}
try git status -s > /dev/null
try git restore
try git restore --staged
try git restore --staged --worktree
try git restore --source HEAD
try git restore --source HEAD~6 --staged
git restore --source HEAD --staged --worktree README.md
~~~

~~~text sh ../matrix.sh
restore                                  index=STAGED   disk=STAGED
restore --staged                         index=# shop   disk=DISK
restore --staged --worktree              index=# shop   disk=# shop
restore --source HEAD                    index=STAGED   disk=# shop
restore --source HEAD~6 --staged         index=# shop   disk=DISK
~~~

اقراه سطر سطر:

- [[restore]] لوحده: الديسك خد نسخة الـ staging ([[STAGED]]).
- [[--staged]]: الـ staging خد نسخة الـ commit، والديسك زي ما هو ([[DISK]]).
- [[--staged --worktree]]: الاتنين خدوا نسخة الـ commit. ده اللي بيرجّع الملف خالص.
- [[--source HEAD]] من غير [[--staged]]: الديسك خد من الـ commit، والـ staging متلمسش.

الحيلة في السكربت: [["$@"]] هو الأمر نفسه اللي اتبعت للـ function، فبنشغّله وبعده اسم الملف. و [[git show :README.md]] (نقطتين من غير حاجة قبلهم) بيطبع نسخة الـ **staging**.

**الغلط الشائع:** تنسى ترجّع الحالة قبل كل تجربة، فكل سطر يتأثر باللي قبله والجدول يطلع غلط. عشان كده أول سطر في [[try]] بيرجّع الملف لـ HEAD.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo a > n.txt; git add .; git restore --staged n.txt 2> /dev/null || echo "no HEAD yet"
echo v1 > f; git add .; git commit -qm one; echo extra > g; git add g; git commit -qm two
echo STAGED > f; git add f; echo DISK > f; git restore f; echo "disk=$(cat f)"
echo DISK > f; git restore --staged f; echo "index=$(git show :f) disk=$(cat f)"
git restore f; git restore --source HEAD~1 .; [ -e g ] || echo "g removed by --source"
git restore .; [ -e g ] && echo "g is back"`, expect: [R`no HEAD yet`, R`disk=STAGED`, R`index=v1 disk=DISK`, R`g removed by --source`, R`g is back`] },
          ],
        },
        {
          cmd: "git clean",
          title: "امسح الملفات اللي Git مش متابعها",
          learn: R`تنضّف مخلفات الـ build والتجارب وانت عارف بالظبط إيه اللي هيتمسح، وتفرّق بين [[-x]] و [[-X]]، وتحمي [[.env]].`,
          out: R`[[git clean -nd]] بيطبع [[Would remove build/]]، ونفس الأمر بـ [[-fd]] بيطبع [[Removing build/]]، و [[git status -s]] بعدها فاضي.`,
          desc: "[[restore]] و [[reset --hard]] بيرجّعوا الملفات المتابعة بس، والملفات الجديدة (untracked) بيسيبوها. [[clean]] هو اللي بيمسحها. ابدأ دايمًا بـ [[-n]] يوريك هيمسح إيه من غير ما يمسح. [[-d]] الفولدرات كمان، و [[-x]] حتى اللي في .gitignore زي node_modules و .env. واللي بيتمسح بـ clean مالوش رجوع، ولا حتى من reflog.",
          example: R`git clean -n
git clean -nd
git clean -fd
git clean -ndx`,
          try: "اعمل ملفين جداد وفولدر، شوفهم بـ [[-n]]، وبعدين امسحهم بـ [[-fd]].",
          flag: "danger",
          deep: {
            why: "بعد تجربة أو build أو merge فاشل، الفولدر بيتملى ملفات جديدة مش عايزها، و [[restore]] مش بيشيلها.",
            how: R`Git بيقسم الملفات لمتابعة وغير متابعة. [[clean]] بيشتغل على غير المتابعة بس: أي ملف عمره ما اتعمله add.

وعشان خطير، Git مش هيمسح حاجة من غير [[-f]] (force). و [[-n]] بيعرض القايمة بس، و [[-d]] بيضيف الفولدرات، و [[-x]] بيضيف كمان الملفات اللي في [[.gitignore]].

ولأن الملفات دي عمرها ما دخلت Git، مفيش نسخة منها في أي مكان.`,
            when: "عايز الفولدر يرجع نضيف زي ما clone لسه نازل. وقبلها [[git status]] و [[-n]].",
            mistakes: "[[-fdx]] على طول، فيمسح .env ومعاه كل الـ secrets المحلية. دايمًا [[-n]] الأول."
          },
          teach: R`## الأول: Git شايف الملفات ٣ أنواع

[[git clean]] بيمسح الملفات اللي Git **مش متابعها**. فقبل الأمر لازم تعرف الأنواع:

| النوع | يعني إيه | [[git status -s]] بيعرضه |
|---|---|---|
| tracked (متابَع) | دخل commit قبل كده | [[ M]] لو اتعدّل |
| untracked (جديد) | عمره ما اتعمله add | [[??]] |
| ignored (متجاهَل) | اسمه في [[.gitignore]] | مش بيظهر خالص (غير بـ [[--ignored]]) |

[[restore]] و [[reset --hard]] بيشتغلوا على الـ tracked بس. و [[clean]] للنوعين التانيين.

جهّزنا repo تجربة (Git Bash على ويندوز، Git 2.56) فيه [[.gitignore]] بيتجاهل [[.env]] و [[*.log]]، وعملنا ملفات جديدة:

~~~bash
touch a.tmp b.tmp
mkdir build && touch build/x
echo SECRET=1 > .env
echo log > app.log
git status -s
~~~

~~~text الناتج
?? a.tmp
?? b.tmp
?? build/
~~~

[[touch]] بيعمل ملف فاضي، و [[mkdir]] فولدر. ولاحظ إن [[.env]] و [[app.log]] مش ظاهرين لأنهم ignored.

---

## ١. [[git clean -n]]

[[-n]] من dry run: «قولّي هتمسح إيه، ومتمسحش».

~~~text الناتج
Would remove a.tmp
Would remove b.tmp
~~~

[[Would remove]] يعني «كان هيمسح». والفولدر [[build/]] مش في القايمة: clean من غير [[-d]] مش بيلمس الفولدرات الجديدة.

## ٢. [[git clean -nd]]

[[-d]] من directories: ضيف الفولدرات الجديدة. و [[-nd]] هي [[-n]] و [[-d]] لازقين في بعض، زي أغلب الأوامر.

~~~text الناتج
Would remove a.tmp
Would remove b.tmp
Would remove build/
~~~

## ٣. [[git clean -fd]]

[[-f]] من force: «امسح بجد». من غيرها Git بيرفض خالص. جرّبنا [[git clean]] لوحده:

~~~text الناتج (Git 2.56)
fatal: clean.requireForce is true and -f not given: refusing to clean
~~~

يعني الإعداد [[clean.requireForce]] قيمته true، فمن غير [[-f]] مش هيمسح. وفي Git أقدم (2.43 اللي على أوبونتو 24.04) نفس الرفض بكلام تاني: [[clean.requireForce defaults to true and neither -i, -n, nor -f given; refusing to clean]].

ودلوقتي المسح الحقيقي:

~~~text الناتج
Removing a.tmp
Removing b.tmp
Removing build/
~~~

[[Removing]] بدل [[Would remove]]: اتمسحوا فعلًا. ومش في سلة المهملات.

## ٤. [[git clean -ndx]]

[[-x]] بتضيف الملفات الـ ignored كمان. واحنا لسه حاطين [[-n]]، فده عرض بس:

~~~text الناتج
Would remove .env
Would remove app.log
~~~

(لو كانت الملفات الجديدة لسه موجودة كانت هتظهر معاهم.) ده بالظبط سبب خطورة [[-x]]: [[.env]] فيه الـ secrets بتاعتك، و [[node_modules]] و [[dist]] غالبًا في [[.gitignore]] برضه. [[-fdx]] بيرجّع الفولدر زي clone لسه نازل، وبيمسح كل ده.

---

## الفلاجات مع بعض

| الفلاج | من | بيعمل إيه |
|---|---|---|
| [[-n]] | dry run | يعرض بس |
| [[-f]] | force | يمسح فعلًا (لازمة) |
| [[-d]] | directories | الفولدرات الجديدة كمان |
| [[-x]] | | الـ ignored كمان (خطر) |
| [[-X]] كابيتال | | الـ ignored **بس**: بيمسح مخلفات الـ build ويسيب ملفاتك الجديدة |
| [[-e PATTERN]] | exclude | سيب اللي اسمه كده |
| [[-i]] | interactive | يسألك ملف ملف |

أشهر استخدام لـ [[-X]]: «الـ build بايظ، ابدأ من جديد» من غير ما تخسر ملف لسه معملتلوش add. على نفس الملفات فوق (وهي لسه موجودة):

~~~text git clean -nX
Would remove .env
Would remove app.log
~~~

خلّي بالك: [[.env]] في القايمة برضه. [[git clean -fdX -e '!.env']] بيستثنيه (التمرين ٢).

والأوامر نفسها في PowerShell و CMD والماك. الفرق الوحيد في تجهيز الملفات: [[touch]] مش موجود في PowerShell، استخدم [[New-Item a.tmp, b.tmp]] أو اعمل الملفات من المحرر.

## الخلاصة

- دايمًا [[-n]] الأول، وبعدين نفس الأمر بـ [[-f]] مكانها.
- [[-x]] بيمسح [[.env]]: متستخدموش غير وانت عارف.
- اللي clean مسحه مالوش رجوع من Git ولا reflog، لأنه عمره ما دخل Git. عايز نفس النتيجة برجوع؟ [[git stash -u]] (التمرين ٥).`,
          lines: [
            "وريني الملفات الجديدة اللي هتتمسح ([[-n]] dry run). مفيش حاجة بتتمسح.",
            "نفسه والفولدرات الجديدة كمان ([[-d]]).",
            "امسحهم فعلًا. [[-f]] لازمة، من غيرها Git بيرفض.",
            "وريني اللي هيتمسح لو ضفت [[-x]]: هتلاقي node_modules و .env. متشيلش [[-n]] من ده غير لو متأكد."
          ],
          sol: R`[[git clean -n]] بيطبع [[Would remove a.tmp]] و [[Would remove b.tmp]] بس، من غير الفولدر. و [[-nd]] بيزوّد [[Would remove build/]]. و [[-fd]] بيمسحهم فعلًا ويطبع [[Removing a.tmp]]، و [[Removing b.tmp]]، و [[Removing build/]].

و [[-ndx]] بعدها بيوري الملفات المتجاهلة زي [[.env]] و [[app.log]]، ودي اللي [[-x]] كان هيمسحها. عشان كده [[-x]] خطير: ممكن يمسح [[.env]] بتاعك.

الغلط الشائع: [[git clean]] من غير [[-n]] ولا [[-f]] يرفض ويقول [[clean.requireForce defaults to true]]، وده مقصود. والملفات اللي clean مسحها مش في سلة المهملات ولا في reflog.`,
          solCode: R`touch a.tmp b.tmp && mkdir build && touch build/x
git clean -n
git clean -nd
git clean -fd
git clean -ndx`,
          ref: [
            { t: "git docs: git-clean", url: "https://git-scm.com/docs/git-clean" },
            { t: "Pro Git: Stashing and Cleaning", url: "https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning" },
          ],
          pre: ["git/git status", { to: "git/.gitignore", why: R`[[-x]] و [[-X]] بيشتغلوا على اللي مكتوب فيه` }, "git/git restore"],
          practice: [
            { lvl: 'سريع', t: R`عندك: [[a.tmp]] و [[build/x]] جداد، و [[.env]] و [[app.log]] و [[node_modules/]] في الـ [[.gitignore]]. من غير ما تشغّل: كل أمر هيعرض إيه؟ (١) [[git clean -n]] (٢) [[git clean -nd]] (٣) [[git clean -nX]] (٤) [[git clean -ndX]] (٥) [[git clean -ndx]]

جهّز الحالة (من معمل نضيف):

~~~bash
mkdir -p build node_modules/x
touch a.tmp build/x node_modules/x/i.js
echo SECRET=1 > .env && echo log > app.log
~~~`, done: R`خمس قوايم مكتوبة، وبعدين شغّلتهم وعرفت كل غلطة توقعتها سببها إيه.`, sol: R`~~~text git clean -n
Would remove a.tmp
~~~
~~~text git clean -nd
Would remove a.tmp
Would remove build/
~~~
~~~text git clean -nX
Would remove .env
Would remove app.log
~~~
~~~text git clean -ndX
Would remove .env
Would remove app.log
Would remove node_modules/
~~~
~~~text git clean -ndx
Would remove .env
Would remove a.tmp
Would remove app.log
Would remove build/
Would remove node_modules/
~~~

سؤالين بس بيحددوا الناتج:

- **الفولدرات؟** من غير [[-d]] مبيلمسش فولدر جديد.
- **الـ ignored؟** من غير حاجة: الجديد بس. [[-X]] كابيتال: الـ ignored **بس**. [[-x]] سمول: الاتنين.

**الغلط الشائع:** تكتب [[-x]] وانت قصدك [[-X]]. الكابيتال بيسيب ملفاتك الجديدة اللي لسه معملتلهاش add، والسمول بيمسحها مع الباقي. وشوف [[.env]]: الاتنين بيمسحوه.` },
            { lvl: 'تطبيق', t: R`الـ build بايظ وعايز تمسح كل اللي بيتولّد ([[node_modules]] واللوجات) وتبدأ من جديد، بس [[.env]] لازم يفضل، وملفاتك الجديدة كمان. اكتبها في أمر واحد، وشوفه بـ [[-n]] الأول.

جهّز الحالة (من معمل نضيف):

~~~bash
mkdir -p build node_modules/x
touch a.tmp build/x node_modules/x/i.js
echo SECRET=1 > .env && echo log > app.log
~~~`, done: R`المعاينة مفيهاش [[.env]] ولا [[a.tmp]]، وبعد التنفيذ [[ls -A]] فيه الاتنين ومفيش [[node_modules]].`, sol: R`~~~text git clean -ndX -e '!.env'
Would remove app.log
Would remove node_modules/
~~~
~~~text git clean -fdX -e '!.env'
Removing app.log
Removing node_modules/
~~~

- [[-X]]: الـ ignored بس، فملفاتك الجديدة في أمان.
- [[-e '!.env']]: [[-e]] بيزوّد سطر على قواعد الـ ignore للأمر ده بس، و [[!]] معناها «متتجاهلش ده». فـ [[.env]] مبقاش ignored، و [[-X]] مبيشوفهوش.
- التنصيص المفرد لازم، لأن bash بيفهم [[!]] جوه المزدوج على إنها history.

**الغلط الشائع:** [[-e .env]] من غير [[!]]. مع [[-X]] ده بيقول «اعتبره ignored»، يعني **امسحه**.

وبعدها [[npm ci]] يرجّع [[node_modules]].` },
            { lvl: 'تطبيق', t: R`صلّح: زميلك عمل [[git clone ../shop.git lib]] جوه المشروع بالغلط. شغّل [[git clean -fd]] والفولدر [[lib/]] مرضيش يتمسح، ومن غير أي خطأ. ليه؟ وإيه اللي تتأكد منه قبل ما تمسحه بالقوة؟`, done: R`عرفت السبب، واتأكدت إن مفيش commits جواه متترفعش، والمعاينة بتقول [[Would remove lib/]].`, sol: R`~~~text git status -s
?? b.tmp
?? lib/
~~~
~~~text git clean -fd
Removing b.tmp
~~~

[[lib/]] مش فولدر عادي: جواه [[.git]] بتاعه، يعني ريبو كامل. Git بيحميه لأن جواه ممكن يبقى فيه commits ملهاش نسخة تانية. عشان تمسحه محتاج [[-f]] **مرتين**:

~~~text git clean -nffd
Would remove lib/
~~~

بس قبلها اسأل الريبو اللي جوه: فيك حاجة مترفعتش؟

~~~text git -C lib status -sb; git -C lib log --oneline @{u}.. | wc -l
## main...origin/main
0
~~~

[[0]] معناها كل الـ commits على السيرفر، ومفيش سطور تحت اسم الفرع يعني مفيش تعديلات. دلوقتي [[git clean -ffd]].

**الغلط الشائع:** تتعوّد على [[-ffdx]] من مقال على النت، وتشغّلها في مشروع فيه submodule أو ريبو شغل جوه ريبو.` },
            { lvl: 'تطبيق', t: R`عندك مسودة [[docs/draft.md]] وفولدر [[build/]] وملف [[root.tmp]]، كلهم جداد. جرّب تلات طرق تحصر بيها المسح: من جوه فولدر، وبمسار، وباستثناء نوع. وبعدين امسح [[build/]] بس.

جهّز الحالة (من معمل نضيف):

~~~bash
mkdir docs build
echo d > docs/a.md && git add docs/a.md && git commit -m "docs"
touch docs/draft.md build/out.js root.tmp
~~~`, done: R`[[build/]] راح، والمسودة و [[root.tmp]] لسه [[??]].`, sol: R`~~~text git clean -nd
Would remove build/
Would remove docs/draft.md
Would remove root.tmp
~~~
~~~text cd docs && git clean -nd
Would remove draft.md
~~~
~~~text git clean -nd build/
Would remove build/
~~~
~~~text git clean -nd -e "*.md"
Would remove build/
Would remove root.tmp
~~~

- **من جوه فولدر:** clean بيشتغل على مكانك وتحته بس، عكس [[git status]] اللي بيوري الريبو كله. دي بتلخبط: ممكن تقول «مفيش حاجة تتمسح» وانت واقف في الفولدر الغلط.
- **بمسار:** [[build/]] في الآخر. أوضح وأأمن طريقة.
- **[[-e "*.md"]]:** كل حاجة ماعدا النوع ده.

~~~text git clean -fd build/ && git status -s
Removing build/
?? docs/draft.md
?? root.tmp
~~~

**الغلط الشائع:** [[git clean -fd *.tmp]] من غير تنصيص: الـ shell بيوسّع النجمة قبل Git على ملفات الفولدر الحالي بس. اكتب [["*.tmp"]] فـ Git يطبّقها على كل الفولدرات.` },
            { lvl: 'تحدي', t: R`عايز تنضّف الفولدر بس مش متأكد ١٠٠٪. اعمل نفس نتيجة [[git clean -fd]] بطريقة **ليها رجوع**، وبعدين رجّع ملف واحد بس ([[idea.md]]) من اللي اتشالوا، من غير الباقي.

جهّز الحالة (من معمل نضيف):

~~~bash
echo "ساعة شغل" > idea.md
mkdir tmp && echo 1 > tmp/a
~~~`, done: R`الفولدر نضيف، و [[idea.md]] لوحده رجع بمحتواه، والباقي لسه محفوظ.`, sol: R`~~~text git stash push -u -m "before clean"
Saved working directory and index state On main: before clean
~~~
~~~text git status -s; ls
README.md
cart.js
check.js
index.html
price.js
~~~

[[stash push -u]] ([[-u]] من untracked) بيشيل الملفات الجديدة ويحفظها في commit جوه Git. نفس شكل clean، بس مفيش حاجة ضاعت:

~~~text git stash show --include-untracked --stat stash@{0}
 idea.md | 1 +
 tmp/a   | 1 +
 2 files changed, 2 insertions(+)
~~~

الملفات الجديدة بتتحفظ في **الأب التالت** للـ stash، وده [[stash@{0}^3]]. فنقدر ناخد ملف واحد منه بـ [[restore]]:

~~~text git restore --source "stash@{0}^3" idea.md && cat idea.md
ساعة شغل
~~~
~~~text git status -s
?? idea.md
~~~

لما تتأكد إنك مش محتاج الباقي: [[git stash drop]]. وحتى بعدها بيفضل كام يوم في [[git fsck --lost-found]] (درس «git reflog show و expire و fsck --lost-found»).

**الغلط الشائع:** [[git stash]] من غير [[-u]]: بيشيل تعديلات الملفات المتابعة بس، والملفات الجديدة بتفضل مكانها.

والمشروع الصغير [[trash.sh]] تحت بيعمل نفس الفكرة بأرشيف.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com
printf '.env\n*.log\nnode_modules/\n' > .gitignore; git add .; git commit -qm init
mkdir build node_modules; touch a.tmp build/x node_modules/i .env app.log
echo "n=$(git clean -n | wc -l | tr -d ' ') nd=$(git clean -nd | wc -l | tr -d ' ') nX=$(git clean -nX | wc -l | tr -d ' ') ndX=$(git clean -ndX | wc -l | tr -d ' ') ndx=$(git clean -ndx | wc -l | tr -d ' ')"
git clean 2> /dev/null || echo "refused without -f"
git clean -fdXq -e '!.env'; [ -e .env ] && [ ! -e node_modules ] && [ -e a.tmp ] && echo "env kept"
git init -q lib; touch lib/z; git clean -fdq; [ -d lib ] && echo "nested repo kept"
git clean -ffdq; [ -d lib ] || echo "gone with -ff"`, expect: [R`n=1 nd=2 nX=2 ndX=3 ndx=5`, R`refused without -f`, R`env kept`, R`nested repo kept`, R`gone with -ff`] },
          ],
        },
        {
          cmd: "git commit --amend",
          title: "صلّح آخر commit",
          learn: R`تصلّح آخر commit: ملف ناسيه، أو ملف دخل بالغلط، أو رسالة فيها غلطة. وتعرف إمتى amend ممنوع، وإزاي تلغيه لو ندمت.`,
          out: R`[[git log --oneline]] لسه فيه commit واحد بنفس الرسالة، بس الرقم بتاعه اتغيّر و [[git show --stat]] بيوري الملف الناقص جواه.`,
          desc: R`[[--amend]] بيصلّح آخر commit بدل ما تعمل commit جديد اسمه «forgot file». لو نسيت ملف: [[git add]] للملف، وبعدين [[git commit --amend --no-edit]]، فالملف يدخل في آخر commit، و [[--no-edit]] معناها سيب الرسالة زي ما هي. ولو الرسالة نفسها فيها غلطة: [[git commit --amend -m "better message"]].

Git مش بيعدّل commits أبدًا: amend بيعمل commit جديد برقم (hash) جديد ويحطه مكان القديم. عشان كده استخدمه بس على commit لسه معملتلوش push. لو القديم اترفع، الـ push الجاي هيترفض، ولو أجبرته بـ force هتبوّظ تاريخ أي حد سحبه.`,
          example: R`git add forgotten.js
git commit --amend --no-edit
git commit --amend -m "better message"`,
          try: "اعمل commit، وبعدين ضيف له ملف بـ amend.",
          deep: {
            why: "لسه عامل commit، ولاحظت إنك نسيت ملف، أو الرسالة فيها غلطة. بدل commit جديد اسمه «forgot file»، صلّح الأخير.",
            how: R`[[--amend]] مش بيعدّل الـ commit القديم، لأن Git مش بيعدّل commits أبدًا. هو بيعمل commit جديد فيه كل حاجة كانت في القديم زائد اللي ضفته، ويخلي الـ branch تشاور عليه بدل القديم. والقديم بيفضل موجود في reflog.

فلو عملت [[add]] لملف وبعدين [[commit --amend --no-edit]]، الملف بيدخل في الـ commit الأخير وبنفس الرسالة. و [[-m]] بيغيّر الرسالة.

ولأن ده commit جديد برقم جديد، لو كان القديم اترفع على GitHub، دلوقتي عندك تاريخ مختلف عن GitHub.`,
            when: "بعد commit على طول، قبل ما تعمل push.",
            mistakes: "amend لـ commit اترفع وحد تاني سحبه. هتضطر تعمل force push، وتبوّظ تاريخ اللي معاك. القاعدة: amend للحاجات اللي على جهازك بس."
          },
          teach: R`## الأول: amend مش بيعدّل، بيستبدل

[[git commit --amend]] بيعمل commit جديد فيه محتوى آخر commit زائد أي حاجة في منطقة التحضير، ويحطه **مكان** آخر commit. القديم مش بيتعدّل (Git عمره ما بيعدّل commit)، هو بس بيبطّل يبقى في الـ branch.

اتشغّل في Git Bash على ويندوز (Git 2.56)، في repo فيه commit اسمه [[init]]، وعملنا commit جديد:

~~~bash
echo x > main.js
git add main.js
git commit -m "feat x"
~~~

~~~text الناتج
[main 7213014] feat x
 1 file changed, 1 insertion(+)
 create mode 100644 main.js
~~~

السطر الأول: الـ branch ([[main]])، ورقم الـ commit المختصر ([[7213014]])، والرسالة. و [[create mode 100644]] معناها ملف جديد عادي (مش executable).

---

## ١. [[git add forgotten.js]]

افتكرت إن فيه ملف نسيته. أول خطوة زي أي commit: حطه في منطقة التحضير.

~~~bash
echo f > forgotten.js
git add forgotten.js
~~~

## ٢. [[git commit --amend --no-edit]]

- [[--amend]]: متعملش commit جديد فوق الأخير، اعمل واحد **مكانه**.
- [[--no-edit]]: سيب الرسالة زي ما هي ومتفتحش المحرر. من غيرها Git بيفتح المحرر بالرسالة القديمة عشان تعدّلها لو حبيت.

~~~text الناتج
[main 731c62f] feat x
 Date: Tue Oct 6 13:32:49 2026 +0300
 2 files changed, 2 insertions(+)
 create mode 100644 forgotten.js
 create mode 100644 main.js
~~~

بص على ٣ حاجات:

1. الرقم اتغير: [[7213014]] بقى [[731c62f]]. ده commit جديد فعلًا.
2. سطر [[Date:]]: ده تاريخ الـ commit الأصلي. amend بيحافظ عليه.
3. [[2 files changed]]: Git بيوري كل اللي في الـ commit مقارنة باللي قبله، يعني الملف القديم والجديد مع بعض.

~~~bash
git log --oneline
~~~

~~~text الناتج
731c62f feat x
1da83be init
~~~

commit واحد بالرسالة دي، مش اتنين. و [[7213014]] اختفى من التاريخ (بس لسه في [[git reflog]] لو احتجته).

## ٣. [[git commit --amend -m "better message"]]

[[-m]] من message: رسالة جديدة بدل القديمة. ولو مفيش حاجة في منطقة التحضير، الملفات مش بتتغير، الرسالة بس:

~~~bash
git commit --amend -m "feat: add x"
git log --oneline
~~~

~~~text الناتج
50d8619 feat: add x
1da83be init
~~~

رقم جديد تاني، لأن الرسالة جزء من الـ commit، وأي تغيير فيها بيدّي رقم جديد.

---

## ليه ميتعملش على حاجة اترفعت

رفعنا الـ commit لـ remote تجريبي (bare repo على نفس الجهاز)، وبعدين عملنا amend تاني وجرّبنا push:

~~~text الناتج
 ! [rejected]        main -> main (non-fast-forward)
error: failed to push some refs to '.../origin.git'
hint: Updates were rejected because the tip of your current branch is behind
hint: its remote counterpart.
~~~

[[non-fast-forward]] معناها إن الـ remote عنده commit ([[50d8619]]) مش موجود في تاريخك، لأنك استبدلته. Git بيرفض عشان ميمسحش حاجة من عنده. الحل الوحيد force push، ودي بتبوّظ تاريخ أي حد سحب.

| الحالة | تعمل إيه |
|---|---|
| الـ commit على جهازك بس | [[--amend]] براحتك |
| اترفع على branch لوحدك | [[--amend]] وبعدين [[git push --force-with-lease]] |
| اترفع على main مشترك | commit جديد عادي، متعملش amend |

> [[--amend]] بيحتفظ بالـ author الأصلي. لو بتصلّح الإيميل نفسه لازم [[--amend --reset-author --no-edit]]، والتفاصيل (ومعاها [[--force-if-includes]]) في درس «إيميل الـ commit غلط والنشر اتقفل».

الأوامر نفسها في PowerShell و CMD والماك.

## الخلاصة

- [[--amend --no-edit]]: ضيف اللي في التحضير لآخر commit بنفس رسالته.
- [[--amend -m]]: غيّر رسالة آخر commit.
- أي amend = رقم جديد، فمتعملوش لحاجة حد تاني عنده.
- الغلطة في commit أقدم من الأخير؟ درس «git commit --fixup و rebase --autosquash».`,
          lines: [
            "جهّز الملف اللي نسيته.",
            "ضيفه لآخر commit، بنفس الرسالة ([[--no-edit]]).",
            "أو غيّر رسالة آخر commit."
          ],
          sol: R`[[git commit --amend --no-edit]] بيطبع نفس رسالة الـ commit القديم بس برقم جديد (زي [[[main 095033e] feat x]])، وتحته [[create mode 100644 forgotten.js]].

[[git log --oneline]] لسه فيه commit واحد بالرسالة دي مش اتنين، و [[git show --stat HEAD]] بيوري الملف الجديد جواه. الرقم اتغير لأن amend بيعمل commit جديد مكان القديم.

الغلط الشائع: تعمل amend لـ commit اتعمله push، وبعدين [[git push]] يترفض بـ [[rejected (non-fast-forward)]]. على branch لوحدك استخدم [[--force-with-lease]]، لكن على main المشترك متعملش amend، اعمل commit جديد.`,
          solCode: R`echo x > main.js && git add main.js && git commit -m "feat x"
echo f > forgotten.js && git add forgotten.js
git commit --amend --no-edit
git log --oneline -2
git show --stat HEAD`,
          ref: [
            { t: "git docs: git-commit --amend", url: "https://git-scm.com/docs/git-commit#Documentation/git-commit.txt---amend" },
            { t: "Pro Git: Undoing Things", url: "https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things" },
          ],
          pre: ["git/git add / commit", "git/git log", { to: "git/git remote / push / pull", why: R`عشان تفهم ليه الـ push بيترفض بعد amend` }],
          practice: [
            { lvl: 'سريع', t: R`في المعمل عدّل [[cart.js]] واعمل commit، وبعدها افتكرت [[cart.test.js]]. ضيفه بـ amend. توقّع قبلها: الـ commit هيبقى فيه تاريخين (author و commit)، أنهي فيهم هيتغيّر؟`, done: R`commit واحد بس فوق [[origin/main]] فيه الملفين، وعرفت أنهي تاريخ اتغيّر.`, sol: R`~~~text قبل: git log -1 --format="%h | author %ad | commit %cd"
45fd077 | author 10:02 | commit 10:02
~~~
~~~text git add cart.test.js && git commit --amend --no-edit
[main ef9a9c7] feat: cart has items
 Date: Fri Nov 20 10:02:00 2026 +0200
 2 files changed, 2 insertions(+), 1 deletion(-)
 create mode 100644 cart.test.js
~~~
~~~text بعد
ef9a9c7 | author 10:02 | commit 10:04
~~~
~~~text git log --oneline origin/main..
ef9a9c7 feat: cart has items
~~~

الـ **author date** ([[%ad]]، إمتى الشغل اتكتب) فضل. والـ **commit date** ([[%cd]]، إمتى الـ commit ده اتعمل) بقى دلوقتي، لأنه commit جديد فعلًا. [[git log]] العادي بيعرض الأول، عشان كده amend ساعات يبان كإنه محصلش.

**الغلط الشائع:** تنسى [[git add]] قبل amend. ساعتها Git بيعمل commit جديد بنفس المحتوى ورقم مختلف، والملف لسه برّه.` },
            { lvl: 'تطبيق', t: R`عملت commit فيه [[cart.js]] ومعاه [[dump.sql]] (فيه كلمة سر) بالغلط، ولسه معملتش push. شيل [[dump.sql]] من الـ commit وسيبه على جهازك. وبعدين جاوب: هل كلمة السر اختفت من الريبو بجد؟

جهّز الحالة (من معمل نضيف):

~~~bash
echo "module.exports = [1];" > cart.js
echo "SECRET=1" > dump.sql
git add . && git commit -m "feat: cart has items"
~~~`, done: R`[[git show --stat HEAD]] فيه [[cart.js]] بس، والملف لسه على الديسك، وعرفت تجيب المحتوى القديم من جوه Git.`, sol: R`~~~text git show --stat --format=%s HEAD
feat: cart has items

 cart.js  | 2 +-
 dump.sql | 1 +
 2 files changed, 2 insertions(+), 1 deletion(-)
~~~
~~~text git rm --cached dump.sql
rm 'dump.sql'
~~~
~~~text git commit --amend --no-edit
[main 09df3b3] feat: cart has items
 Date: Fri Nov 20 10:02:00 2026 +0200
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~
~~~text git show --stat --format=%s HEAD; ls dump.sql; git status -s
feat: cart has items

 cart.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
dump.sql
?? dump.sql
~~~

[[git rm --cached]] شاله من الـ staging بس، و amend عمل commit جديد من الـ staging ده.

هل اختفت؟ **لأ**:

~~~text git show "HEAD@{1}:dump.sql"
SECRET=1
~~~

الـ commit القديم لسه عندك في [[HEAD@{1}]] لحد ما يتنضّف. بس هو على جهازك بس، و [[git push]] مبيبعتوش، فلو معملتش push انت في أمان. اكتب [[dump.sql]] في [[.gitignore]] دلوقتي.

**الغلط الشائع:** تعمل كده بعد push وتفتكر الموضوع خلص. أي سر اترفع يتغيّر من مصدره الأول (كلمة سر جديدة أو token جديد)، وبعدها تنضّف التاريخ: درس «ملف كبير في التاريخ: تلاقيه وتشيله».` },
            { lvl: 'تطبيق', t: R`صلّح: عملت commit و push على main المشترك، وبعدين عدّلت [[cart.js]] وعملت [[git commit -a --amend --no-edit]]، والـ push اترفض. خلّي التعديل الجديد يوصل للسيرفر **من غير force**.

جهّز الحالة (من معمل نضيف):

~~~bash
echo "module.exports = [1];" > cart.js
git commit -am "feat: cart has items" && git push
echo "module.exports = [1, 2];" > cart.js
git commit -a --amend --no-edit
~~~`, done: R`الـ push عدّى عادي، والسيرفر فيه الـ commit القديم زي ما هو وفوقه commit جديد.`, sol: R`~~~text git status -sb
## main...origin/main [ahead 1, behind 1]
~~~
~~~text git push
To ../shop.git
 ! [rejected]        main -> main (non-fast-forward)
error: failed to push some refs to '../shop.git'
hint: Updates were rejected because the tip of your current branch is behind
hint: its remote counterpart. If you want to integrate the remote changes,
hint: use 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
~~~

[[ahead 1, behind 1]]: عندك commit هو ميعرفوش (الجديد)، وعنده commit انت رميته (القديم). الحل: ارجع للـ commit اللي على السيرفر وسيب التعديل متجهّز، واعمله commit لوحده:

~~~bash
git reset --soft origin/main
~~~
~~~text git status -sb
## main...origin/main
M  cart.js
~~~
~~~text git commit -m "feat: cart has two items" && git push
[main 41ab936] feat: cart has two items
 1 file changed, 1 insertion(+), 1 deletion(-)
To ../shop.git
   45fd077..41ab936  main -> main
~~~
~~~text git log --oneline -3
41ab936 feat: cart has two items
45fd077 feat: cart has items
ac528c3 feat: footer
~~~

[[reset --soft]] حرّك الفرع بس. ملفاتك فيها التعديل، فالفرق بينها وبين [[origin/main]] هو بالظبط اللي زاد في الـ amend.

**الغلط الشائع:** تسمع نصيحة الـ hint وتعمل [[git pull]]. هيدمج الـ commit القديم مع نسخته المعدّلة، وممكن conflict مع نفسك، ويبقى في التاريخ نسختين من نفس الشغل. و [[push --force]] على main بيكسر أي حد سحب.` },
            { lvl: 'تطبيق', t: R`كتبت [[--amend]] بإيدك وكنت عايز commit جديد، فالتعديل الجديد اتبلع في القديم والرسالة اتغيّرت. افصلهم تاني، والـ commit الأول يرجع بنفس رقمه القديم.

جهّز الحالة (من معمل نضيف):

~~~bash
echo "module.exports = [1];" > cart.js
git commit -am "feat: cart has items"
echo "x" >> README.md && git commit -a --amend -m "oops"
~~~`, done: R`[[git log --oneline -1]] بيوري الرقم والرسالة القدام، والتعديل الجديد لوحده [[M]] متجهّز.`, sol: R`~~~text git reflog -3
531de46 HEAD@{0}: commit (amend): oops
45fd077 HEAD@{1}: commit: feat: cart has items
ac528c3 HEAD@{2}: checkout: moving from feature/coupon to main
~~~
~~~text git diff --stat "HEAD@{1}" HEAD
 README.md | 1 +
 1 file changed, 1 insertion(+)
~~~

السطر التاني في الدفتر هو الـ commit قبل ما amend يبدّله، والفرق بين الاتنين هو اللي اتبلع.

~~~bash
git reset --soft "HEAD@{1}"
~~~
~~~text git log --oneline -1; git status -s
45fd077 feat: cart has items
M  README.md
~~~

ودلوقتي [[git commit -m "..."]] برسالة التعديل الجديد.

ليه [[--soft]]؟ لأن الـ staging فيه محتوى الـ amend، والفرع رجع للقديم، فالفرق بينهم بيبان جاهز للـ commit.

**الغلط الشائع:** [[git reset --soft HEAD~1]] بدل [["HEAD@{1}"]]. [[HEAD~1]] هو **أبو** الـ commit، فهتلغي الشغل القديم كمان. [[~]] بيمشي في التاريخ، و [[@{ }]] بيمشي في حركاتك.` },
            { lvl: 'تحدي', t: R`رسالة آخر commit فيها غلطة ([[feat: crat]])، وانت مجهّز [[index.html]] لـ commit **تاني خالص**. صلّح الرسالة من غير ما [[index.html]] يدخل معاها. جرّب الأول [[git commit --amend -m]] العادي وشوف المصيبة، وارجع منها.

جهّز الحالة (من معمل نضيف):

~~~bash
echo "module.exports = [1];" > cart.js
git commit -am "feat: crat"
echo "half" >> index.html && git add index.html
~~~`, done: R`الرسالة اتصلحت، والـ commit فيه [[cart.js]] بس، و [[index.html]] لسه متجهّز.`, sol: R`~~~text git status -s
M  index.html
~~~
~~~text git commit --amend -m "feat: cart"
[main 8b0b919] feat: cart
 Date: Fri Nov 20 10:02:00 2026 +0200
 2 files changed, 2 insertions(+), 1 deletion(-)
~~~

[[2 files changed]]: دخل. لأن amend بياخد **كل اللي في الـ staging**. نرجع:

~~~text git reset --soft "HEAD@{1}" && git status -s && git log -1 --format=%s
M  index.html
feat: crat
~~~

والصح [[--only]] من غير أسامي ملفات: «عدّل الـ commit ده ومتاخدش حاجة من الـ staging»:

~~~text git commit --amend --only -m "feat: cart"
[main 48be041] feat: cart
 Date: Fri Nov 20 10:02:00 2026 +0200
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~
~~~text git status -s; git show --stat --format=%s HEAD
M  index.html
feat: cart

 cart.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

**الغلط الشائع:** تعدّل الرسالة في نص شغلك من غير ما تبص على [[git status]]. خليها عادة: قبل أي amend بص على العمود الأول.

لو الرسالة اللي فيها الغلطة مش في آخر commit: درس «git commit --fixup و rebase --autosquash».` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo a > a; git add .; git commit -qm init; echo b > b; git add .; GIT_AUTHOR_DATE=2026-01-01T10:00:00Z git commit -qm "feat: crat"; old=$(git rev-parse HEAD)
echo half > c; git add c; git commit -q --amend --only -m "feat: cart"
echo "files: $(git show --format= --name-only HEAD) | staged: $(git diff --cached --name-only) | count: $(git rev-list --count HEAD)"
git log -1 --format="author %as"; [ "$(git rev-parse HEAD)" != "$old" ] && echo "new hash"
git commit -q --amend --no-edit; git show --format= --name-only HEAD | wc -l | tr -d ' '
git reset -q --soft "HEAD@{2}"; [ "$(git rev-parse HEAD)" = "$old" ] && echo "old one is back"`, expect: [R`files: b | staged: c | count: 2`, R`author 2026-01-01`, R`new hash`, R`old one is back`] },
          ],
        },
        {
          cmd: "git reset",
          title: "ارجع لورا",
          learn: R`تلغي commits لسه على جهازك، وتختار التعديلات تروح فين، وتنقل commit اتعمل على الفرع الغلط، وتقسم commit لاتنين.`,
          out: R`بعد [[git reset --soft HEAD~1]] الـ commit اختفى من [[git log]] والملفات لسه [[A]] أو [[M]] في العمود الأول.`,
          desc: R`[[git reset]] بيرجّع الفرع لـ commit أقدم، فالـ commits اللي بعده بتختفي من [[git log]]. وانت بتختار التعديلات اللي كانت فيها تروح فين: [[--soft]] بيسيبها متجهّزة في الـ staging، ومن غير فلاج بتفضل في ملفاتك بس، و [[--hard]] بيمسحها من ملفاتك كمان.

[[HEAD~1]] معناها «الـ commit اللي قبل الحالي». فـ [[git reset --soft HEAD~1]] هو «الغي آخر commit وسيبلي الشغل»، وده آمن. أما [[--hard]] فأي تعديل من غير commit وقتها بيضيع ومالوش رجوع.

استخدمه على commits لسه على جهازك بس. لو اتعملها push وحد تاني سحبها، الأمر الصح [[git revert]].`,
          example: R`git reset --soft HEAD~1
git reset HEAD~1
git reset --hard HEAD~1`,
          try: "اعمل commit والغيه بـ [[--soft]]، ولاحظ إن التعديلات لسه موجودة.",
          flag: "danger",
          deep: {
            why: "عايز «تلغي» commit أو كذا commit، وترجع لنقطة قبلهم.",
            how: R`[[HEAD~1]] معناها «الـ commit اللي قبل الحالي بواحد»، و [[HEAD~3]] قبله بتلاتة.

[[reset]] بيحرّك الـ branch لورا، تشاور على commit أقدم. والفرق بين الأنواع التلاتة هو إيه اللي بيحصل للتعديلات اللي كانت في الـ commits اللي «اتشالت»:

[[--soft]]: الـ commits بتتشال، بس التعديلات بتاعتها بتفضل في منطقة التحضير، جاهزة تعمل commit تاني. كأنك رجعت للحظة قبل [[git commit]] بالظبط. آمن تمامًا.

من غير حاجة (اسمه mixed): الـ commits بتتشال، والتعديلات بتفضل في ملفاتك بس مش متحضرة. كأنك رجعت لقبل [[git add]].

[[--hard]]: الـ commits بتتشال والتعديلات كمان، وملفاتك بترجع زي الـ commit القديم بالظبط. أي حاجة مش متحفظة بتضيع.

والـ commits اللي اتشالت مش بتتمسح فورًا، بتفضل في reflog حوالي شهر، فتقدر ترجعها.`,
            when: "[[--soft HEAD~1]]: عملت commit بدري أو عايز تقسمه. [[--hard]]: عايز ترمي كل حاجة من ساعة commit معين وتبدأ من الأول.",
            mistakes: "reset لـ commits اترفعت على GitHub واتشاركت، فتاريخك يختلف عن الفريق. استخدم revert. و [[--hard]] وعندك تعديلات مش متحفظة في أي commit، دي بتضيع ومالهاش رجوع."
          },
          teach: R`## الأول: reset بيحرّك الـ branch لورا

[[git reset]] بياخد الـ branch اللي انت عليها ويخليها تشاور على commit أقدم. الـ commits اللي بعده بتختفي من [[git log]]. والسؤال الوحيد اللي بيفرق بين الأنواع التلاتة: **التعديلات اللي كانت في الـ commits دي تروح فين؟**

### يعني إيه [[HEAD~1]]؟

- [[HEAD]]: الـ commit اللي انت واقف عليه دلوقتي.
- [[~]] (tilde): «ارجع لورا». و [[~1]] خطوة واحدة، يعني الـ commit اللي قبله. [[HEAD~3]] تلات خطوات.

اتشغّل في Git Bash على ويندوز (Git 2.56)، في repo فيه commitين:

~~~bash
echo r > r.txt
git add r.txt
git commit -m "rtest"
git log --oneline
~~~

~~~text الناتج
07e81d3 rtest
11d9e52 init
~~~

---

## ١. [[git reset --soft HEAD~1]]

[[--soft]] (ناعم): حرّك الـ branch بس، وسيب كل حاجة تانية.

~~~bash
git reset --soft HEAD~1
git log --oneline
git status -s
~~~

~~~text الناتج
11d9e52 init
A  r.txt
~~~

الـ commit اختفى من الـ log، بس [[A]] (added) في العمود الأول معناها إن الملف لسه **staged**، جاهز لـ commit تاني. كأنك رجعت للحظة اللي قبل [[git commit]] بالظبط. مفيد لو عايز تعدّل حاجة وتعمل commit من تاني، أو تقسم commit لاتنين.

## ٢. [[git reset HEAD~1]]

من غير فلاج، اسمه [[--mixed]]: حرّك الـ branch، وفضّي منطقة التحضير، وسيب ملفاتك زي ما هي.

عملنا الـ commit تاني وجرّبنا:

~~~text الناتج
?? r.txt
~~~

الملف لسه موجود على الديسك، بس رجع untracked ([[??]]) لأنه كان ملف جديد. ولو التعديل كان على ملف متابَع، Git بيطبع:

~~~text الناتج
Unstaged changes after reset:
M	a.txt
~~~

يعني رجعت للحظة اللي قبل [[git add]].

## ٣. [[git reset --hard HEAD~1]]

[[--hard]] (جامد): حرّك الـ branch، وفضّي التحضير، **واكتب فوق ملفاتك** بنسخة الـ commit القديم.

~~~bash
echo more >> a.txt
git commit -am "edit a"
git reset --hard HEAD~1
cat a.txt
~~~

~~~text الناتج
HEAD is now at 07e81d3 rtest
a
~~~

[[-am]] في الـ commit يعني [[-a]] (اعمل add لكل الملفات المتابعة اللي اتعدّلت) و [[-m]] (الرسالة). و [[HEAD is now at]] بيقولك وقفت فين. والسطر [[more]] اختفى من الملف.

> الـ commit اللي اتشال لسه في [[git reflog]] حوالي ٣٠ يوم، فترجّعه منه. لكن أي تعديل كان في ملفاتك ومش في commit وقت [[--hard]]، ده بيضيع ومالوش رجوع.

---

## التلاتة جنب بعض

| النوع | الـ branch | منطقة التحضير | ملفاتك | كأنك رجعت لـ |
|---|---|---|---|---|
| [[--soft]] | ترجع | زي ما هي (التعديل staged) | زي ما هي | قبل [[commit]] |
| (mixed) | ترجع | بتتفضى | زي ما هي | قبل [[add]] |
| [[--hard]] | ترجع | بتتفضى | بتتكتب من جديد | قبل ما تعدّل خالص |

الأوامر نفسها في كل الشيلات. بس في CMD الرمز [[^]] ليه معنى خاص، فلو شفت حد كاتب [[HEAD^]] (معناها برضه الـ commit اللي قبله) هتلاقي CMD بيشيل الـ [[^]] بصمت: جرّبنا [[git log --oneline -1 HEAD^ --]] في CMD فطلّع [[07e81d3 rtest]] (الـ HEAD نفسه مش اللي قبله). في CMD اكتبها [[HEAD^^]] أو [["HEAD^"]] بين علامات تنصيص. و [[HEAD~1]] مفيهاش المشكلة دي في أي شيل.

## الخلاصة

- [[--soft]] آمن، [[--hard]] بيمسح من ملفاتك.
- reset لحاجة على جهازك بس. اللي اترفع واتشارك: [[git revert]].
- [[--keep]] زي [[--hard]] بس بيرفض لو هيمسح تعديل من غير commit، فخليه عادتك (التمرين ٤).
- لو ضاع commit بعد reset: [[git reflog]].
- الجدول الكامل مع [[checkout]] و [[restore]] في درس «reset ولا checkout ولا restore».`,
          lines: [
            "الغي آخر commit، والتعديلات تفضل متجهزة.",
            "الغي آخر commit، والتعديلات تفضل في ملفاتك بس.",
            "الغي آخر commit وامسح تعديلاته من ملفاتك. خطر."
          ],
          sol: R`بعد [[git reset --soft HEAD~1]]: [[git log --oneline -1]] بيوري الـ commit اللي قبله (بتاعك اختفى من التاريخ)، بس [[git status -s]] بيوري [[A  r.txt]]، يعني التعديل موجود و staged وجاهز تعمل له commit تاني.

الفرق: [[--soft]] بيسيب التعديل staged، والـ reset العادي بيسيبه في الملفات بس مش staged ([[?? r.txt]] أو [[ M]])، و [[--hard]] بيمسحه خالص.

الغلط الشائع: [[--hard]] بدل [[--soft]] فالتعديل يختفي. لو كان متعمله commit ترجّعه من [[git reflog]]. ولو عملت reset لـ commit اتعمله push، الـ push الجاي هيترفض، وده معناه إنك كان المفروض تستخدم revert.`,
          solCode: R`echo r > r.txt && git add r.txt && git commit -m "rtest"
git reset --soft HEAD~1
git status -s
git log --oneline -1`,
          ref: [
            { t: "git docs: git-reset", url: "https://git-scm.com/docs/git-reset" },
            { t: "Pro Git: Reset Demystified", url: "https://git-scm.com/book/en/v2/Git-Tools-Reset-Demystified" },
          ],
          pre: ["git/git add / commit", { to: "git/git restore", why: R`نفس التلات أماكن، بس هنا الفرع نفسه بيتحرك` }, "git/git switch / branch"],
          practice: [
            { lvl: 'سريع', t: R`commit واحد عدّل [[cart.js]] (ملف موجود) وضاف [[cart.test.js]] (ملف جديد). توقّع ناتج [[git status -s]] بعد كل نوع: [[--soft HEAD~1]]، و [[HEAD~1]] من غير فلاج، و [[--hard HEAD~1]].

جهّز الحالة (من معمل نضيف):

~~~bash
echo "module.exports = [1];" > cart.js && echo t > cart.test.js
git add . && git commit -m "feat: cart items"
# وبعد كل تجربة رجّعها: git reset --hard ORIG_HEAD
~~~`, done: R`كتبت الحروف في تلات حالات قبل ما تشغّل، وعرفت ليه الملف الجديد بقى [[??]] في التانية.`, sol: R`~~~text git reset --soft HEAD~1 && git status -s
M  cart.js
A  cart.test.js
~~~
~~~text git reset HEAD~1; git status -s
Unstaged changes after reset:
M	cart.js
 M cart.js
?? cart.test.js
~~~
~~~text git reset --hard HEAD~1; git status -s; ls cart.test.js
HEAD is now at ac528c3 feat: footer
ls: cannot access 'cart.test.js': No such file or directory
~~~

- **[[--soft]]:** العمود الأول، كله جاهز للـ commit.
- **من غير فلاج:** الـ staging اتفضّى، فالمعدّل بقى [[ M]]، والجديد بقى [[??]]: من غير staging ولا commit، Git ميعرفوش خالص.
- **[[--hard]]:** مفيش سطور، والملف الجديد راح من الديسك. بس لأنه كان في commit، لسه يرجع من [[git reflog]].

**الغلط الشائع:** بعد reset العادي تعمل [[git commit -am]] وتفتكر رجّعت كل حاجة. [[-a]] مبياخدش الـ [[??]]، فالملف الجديد بيتنسي برّه.` },
            { lvl: 'تطبيق', t: R`اشتغلت commitين وبعدين خدت بالك إنك على [[main]]، وكان المفروض فرع [[feature/cart]]. ومعاك كمان تعديل في [[README.md]] لسه من غير commit. انقل الـ commitين للفرع، ورجّع main زي السيرفر، والتعديل ميضيعش.

جهّز الحالة (من معمل نضيف):

~~~bash
echo "module.exports = [1];" > cart.js && git commit -am "feat: cart items"
echo "// hi" >> cart.js && git commit -am "feat: hi"
echo "my notes" >> README.md
~~~`, done: R`[[main]] زي [[origin/main]]، و [[git log --oneline main..feature/cart]] فيه اتنين، وتعديل [[README.md]] لسه موجود.`, sol: R`~~~text git status -sb
## main...origin/main [ahead 2]
 M README.md
~~~
~~~bash
git branch feature/cart
~~~
~~~bash
git reset --keep origin/main
~~~
~~~text git status -sb
## main...origin/main
 M README.md
~~~
~~~text git log --oneline main..feature/cart
027e773 feat: hi
88c3fa4 feat: cart items
~~~
~~~text git switch feature/cart
Switched to branch 'feature/cart'
M	README.md
~~~

الفرع مجرد اسم على commit. [[git branch feature/cart]] حط اسم تاني على نفس المكان، فالـ commits بقت ممسوكة. بعدها تحريك [[main]] لورا مبيضيّعش حاجة.

[[--keep]] بيعمل اللي [[--hard]] بيعمله للـ commits، بس بيحافظ على تعديلاتك اللي من غير commit. ولو التعديل على ملف هيتغيّر، بيرفض بدل ما يمسح (التمرين ٤).

**الغلط الشائع:** [[git reset --hard origin/main]] **قبل** ما تعمل الفرع، أو وعندك تعديل: الـ commits ترجع من reflog، والتعديل لأ.` },
            { lvl: 'تطبيق', t: R`على [[feature/coupon]] عندك تلات commits: [[wip coupon]] و [[wip 2]] و [[wip 3]]. خليهم commit واحد اسمه [[feat: coupons table]] من غير rebase، واثبت إن مفيش حرف اتغيّر في الملفات.

جهّز الحالة (من معمل نضيف):

~~~bash
git switch feature/coupon
echo "// done" >> coupon.js && git commit -am "wip 3"
~~~`, done: R`[[git log --oneline main..]] فيه سطر واحد، و [[git diff ORIG_HEAD HEAD]] فاضي.`, sol: R`~~~text git log --oneline main..
3a44fef wip 3
0a5d9be wip 2
34f8ec4 wip coupon
~~~
~~~bash
git reset --soft HEAD~3
~~~
~~~text git status -s
A  coupon.js
~~~
~~~text git commit -m "feat: coupons table"
[feature/coupon 473de39] feat: coupons table
 1 file changed, 3 insertions(+)
 create mode 100644 coupon.js
~~~
~~~text git log --oneline main..
473de39 feat: coupons table
~~~
~~~text git diff ORIG_HEAD HEAD | wc -l
0
~~~

الفرع رجع ٣ خطوات، والـ staging لسه فيه شكل الملفات بعد التلاتة، فـ commit واحد ياخدهم كلهم. ده أسرع من [[rebase -i]] لما تكون عايز **كله** في واحد.

[[ORIG_HEAD]]: علامة Git بيحطها لوحده على مكانك قبل أي reset أو merge أو rebase. صفر سطور فرق معناها نفس المحتوى بالظبط.

**الغلط الشائع:** تعدّ غلط وتكتب [[HEAD~4]]، فتبلع commit بتاع main. اكتب [[git reset --soft main]] لو main متحركتش من ساعة ما تفرّعت، وراجع [[git log]] بعدها.` },
            { lvl: 'تطبيق', t: R`صلّح الموقف: آخر commit عايز تلغيه، وفي [[cart.js]] سطر كتبته من ساعة ومن غير commit. جرّب [[git reset --keep HEAD~1]] واقرا الرد، وبعدين [[git reset --hard HEAD~1]]. إيه اللي رجع بعدها من reflog وإيه اللي راح للأبد؟

جهّز الحالة (من معمل نضيف):

~~~bash
echo "module.exports = [1];" > cart.js && git commit -am "feat: cart items"
echo "ساعة شغل" >> cart.js
~~~`, done: R`عرفت تقول الفرق بين رد [[--keep]] ورد [[--hard]]، وجرّبت بنفسك إن السطر مرجعش.`, sol: R`~~~text git reset --keep HEAD~1
error: Entry 'cart.js' not uptodate. Cannot merge.
fatal: Could not reset index file to revision 'HEAD~1'.
~~~
~~~text git status -s; git log --oneline -1
 M cart.js
9ff6aa0 feat: cart items
~~~

[[--keep]] رفض وملمسش حاجة: الملف هيتغيّر في الـ reset وانت كمان معدّله. أما [[--hard]]:

~~~text git reset --hard HEAD~1
HEAD is now at ac528c3 feat: footer
~~~
~~~text cat cart.js
module.exports = [];
~~~

نرجع من reflog:

~~~text git reset --hard "HEAD@{1}"; cat cart.js
HEAD is now at 9ff6aa0 feat: cart items
module.exports = [1];
~~~

الـ **commit** رجع ([[[1]]])، والسطر بتاع الساعة **مرجعش**: عمره ما كان في commit ولا staging.

**الدرس:** خلّي إيدك متعودة على [[--keep]] بدل [[--hard]]. نفس النتيجة لو ملفاتك نضيفة، وبيوقفك لو مش نضيفة. وقبل أي [[--hard]] مقصود: [[git stash -u]].` },
            { lvl: 'تحدي', t: R`آخر commit اسمه [[cart and page]] وفيه حاجتين ملهمش علاقة ببعض: [[cart.js]] و [[index.html]]. قسمه لاتنين برسالتين، واثبت إن المجموع هو نفس الأصلي.

جهّز الحالة (من معمل نضيف):

~~~bash
echo "module.exports = [1];" > cart.js
echo "<p>hi</p>" >> index.html
git commit -am "cart and page"
~~~`, done: R`commitين، كل واحد فيه ملف واحد، و [[git diff ORIG_HEAD HEAD | wc -l]] بيطبع [[0]].`, sol: R`~~~text git reset HEAD~1
Unstaged changes after reset:
M	cart.js
M	index.html
~~~
~~~text git add cart.js && git commit -m "feat: first cart item"
[main 2ed0d83] feat: first cart item
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~
~~~text git commit -am "feat: welcome line"
[main b75c9fc] feat: welcome line
 1 file changed, 1 insertion(+)
~~~
~~~text git log --oneline --stat origin/main..
b75c9fc feat: welcome line
 index.html | 1 +
 1 file changed, 1 insertion(+)
2ed0d83 feat: first cart item
 cart.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~
~~~text git diff ORIG_HEAD HEAD | wc -l
0
~~~

reset العادي لغى الـ commit وساب التعديلات في ملفاتك، فبقيت تختار إيه يدخل الأول. ولو الحاجتين في **نفس الملف**: [[git add -p]] بيخليك تختار حتة حتة.

**الغلط الشائع:** تنسى حاجة برّه. عشان كده المقارنة بـ [[ORIG_HEAD]] في الآخر مش رفاهية. وخلّي بالك: أي reset تاني في النص بيغيّر [[ORIG_HEAD]]، فلو هتعمل كذا حركة اكتب الرقم القديم عندك.

لو الـ commit مش الأخير: كلمة [[edit]] في درس «git rebase -i: رتّب واحذف وقسّم». والجدول الكامل للفرق بين الأوامر التلاتة في درس «reset ولا checkout ولا restore».` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo 1 > a; git add .; git commit -qm one; echo 2 > a; echo n > n; git add .; git commit -qm two; T=$(git rev-parse HEAD)
git reset -q --soft HEAD~1; echo "soft: $(git status -s | tr '\n' ',')"; git reset -q --hard $T
git reset -q HEAD~1; echo "mixed: $(git status -s | tr '\n' ',')"; git add .; git reset -q --hard $T
echo mine >> a; git reset --keep HEAD~1 > /dev/null 2>&1 || echo "keep refused"; [ "$(git rev-parse HEAD)" = "$T" ] && tail -1 a
git reset -q --hard HEAD~1; git reset -q --hard "HEAD@{1}"; echo "after hard: $(cat a)"
echo mine >> n; git branch other; git reset --keep HEAD~1 > /dev/null 2>&1 || echo "keep refused again"`, expect: [R`soft: M  a,A  n,`, R`mixed:  M a,?? n,`, R`keep refused`, R`mine`, R`after hard: 2`, R`keep refused again`] },
          ],
        },
        {
          cmd: "git revert",
          title: "الغي commit اتعمله push",
          learn: R`تلغي commit اترفع من غير ما تكسر حد، وتلغي مجموعة مع بعض، وتحل الـ conflict لو السطور اتغيّرت بعده، وترجّع اللي لغيته.`,
          out: R`[[git log --oneline]] فيه الـ commit القديم زي ما هو وفوقه [[Revert "..."]]، و [[git push]] عدّى من غير force.`,
          desc: R`[[git revert]] بيلغي commit قديم بإنه يعمل commit جديد فيه العكس بالظبط: السطور اللي القديم ضافها تتشال، واللي شالها ترجع. الـ commit الأصلي بيفضل في التاريخ، وفوقه commit اسمه [[Revert "..."]].

ليه ده مهم؟ لأن التاريخ مش بيتمسح ولا بيتغير، فتعمل [[git push]] عادي، وأي حد في الفريق يعمل pull من غير مشاكل. ده عكس [[reset]] اللي بيشيل commits من التاريخ ومحتاج force push. عشان كده revert هو الطريق الآمن لأي commit اترفع على main.

في المثال: [[git log --oneline]] تجيب منه رقم الـ commit (الـ hash)، و [[git revert a1b2c3d]] بيفتح المحرر برسالة جاهزة، تقفله فيتعمل الـ commit، وبعدين [[git push]]. لو مش عايز المحرر يفتح: [[--no-edit]].`,
          example: R`git log --oneline
git revert a1b2c3d
git push`,
          try: "اعمل revert لـ commit قديم وبص على log.",
          deep: {
            why: "commit اترفع على main وعمل مشكلة في الإنتاج. مينفعش تمسحه بـ reset لأن الفريق عنده. محتاج تلغيه بطريقة آمنة.",
            how: R`[[revert]] مش بيمسح الـ commit. بيبص على التعديلات اللي عملها، ويعمل commit جديد بعكسها بالظبط: كل سطر اتضاف يتشال، وكل سطر اتشال يرجع.

النتيجة: التاريخ فيه الـ commit الأصلي، وبعده commit اسمه «Revert ...». محدش تاريخه اتغير، فكله يعمل pull عادي. ولو بعدين عايز الميزة ترجع، تعمل revert للـ revert.

والفرق مع reset: reset بيعيد كتابة التاريخ (زي ما تقطع صفحة من الكشكول)، revert بيضيف للتاريخ (زي ما تكتب «السطر اللي فوق غلط، الصح كذا»).`,
            when: "أي تصليح لحاجة اترفعت ومتشاركة، خصوصًا على main.",
            mistakes: "استخدام reset و force push على main المشتركة بدل revert."
          },
          teach: R`## الأول: revert بيضيف، مش بيمسح

[[git revert]] بياخد commit قديم، ويحسب عكسه بالظبط، ويعمل بيه **commit جديد** فوق التاريخ. الـ commit القديم بيفضل مكانه. ولأن التاريخ مااتغيرش غير إنه زاد commit، الـ push بيعدّي عادي من غير force.

اتشغّل في Git Bash على ويندوز (Git 2.56)، مع remote تجريبي (bare repo على نفس الجهاز) بدل GitHub. التاريخ فيه ٣ commits ومرفوع:

---

## ١. [[git log --oneline]]

~~~text الناتج
b71aca6 feat y
1e3e90e feat x
48a7dbc init
~~~

[[--oneline]] سطر لكل commit: الرقم المختصر (hash) والرسالة. الأحدث فوق. عايزين نلغي [[feat x]] (اللي ضاف [[x.js]])، فرقمه [[1e3e90e]]. ولاحظ إنه **مش** آخر commit، وده عادي: revert بيلغي أي commit في التاريخ.

## ٢. [[git revert a1b2c3d]]

بنحط الرقم الحقيقي مكان [[a1b2c3d]]:

~~~bash
git revert 1e3e90e
~~~

Git بيفتح المحرر برسالة جاهزة [[Revert "feat x"]]، ولما تحفظ وتقفل:

~~~text الناتج
[main 67c3e11] Revert "feat x"
 Date: Tue Oct 6 13:33:02 2026 +0300
 1 file changed, 1 deletion(-)
 delete mode 100644 x.js
~~~

[[feat x]] كان ضاف [[x.js]]، فالعكس إنه يتمسح: [[delete mode]]. ولو كان عدّل سطور، العكس بيرجّع السطور القديمة.

~~~bash
git log --oneline
~~~

~~~text الناتج
67c3e11 Revert "feat x"
b71aca6 feat y
1e3e90e feat x
48a7dbc init
~~~

الـ commit الأصلي لسه موجود، وفوقه الـ revert. و [[git show HEAD]] بيوري إن الرسالة فيها سطر زيادة بيقول بيلغي إيه بالرقم الكامل:

~~~text الناتج
    Revert "feat x"

    This reverts commit 1e3e90edcf4f5b7ccb5978cd08865ef0600c7f27.
~~~

لو مش عايز المحرر يفتح: [[git revert --no-edit 1e3e90e]].

## ٣. [[git push]]

~~~text الناتج
To .../origin.git
   b71aca6..67c3e11  main -> main
~~~

[[b71aca6..67c3e11]] يعني الـ remote كان عند [[b71aca6]] واتقدّم لـ [[67c3e11]]. push عادي، لأن الـ remote عنده كل اللي قبل كده، واحنا زوّدنا بس.

---

## حالة خاصة: revert لـ merge commit

~~~text الناتج
error: commit 2c56ded... is a merge but no -m option was given.
fatal: revert failed
~~~

الـ merge commit ليه أبين (parents)، و Git مش عارف يعكس بالنسبة لأنهي واحد. [[-m 1]] معناها «الأب الأول»، يعني الـ branch اللي كنت عليها وقت الـ merge (غالبًا main):

~~~bash
git revert -m 1 HEAD --no-edit
~~~

~~~text الناتج
[main c0690ee] Revert "Merge f"
 Date: Tue Oct 6 13:33:08 2026 +0300
 1 file changed, 1 deletion(-)
 delete mode 100644 z.js
~~~

---

## revert ولا reset؟

| | [[git revert]] | [[git reset]] |
|---|---|---|
| التاريخ | بيزيد commit | بيشيل commits |
| الـ push بعده | عادي | محتاج force |
| مناسب لـ | أي حاجة اترفعت ومتشاركة | حاجات على جهازك بس |

الأوامر نفسها في PowerShell و CMD والماك.

## الخلاصة

- revert = commit جديد بعكس القديم، والقديم بيفضل.
- ده الطريق الآمن على main.
- merge commit محتاج [[-m 1]]. والفخ اللي بيحصل لما ترجّع الفرع بعدها في درس «ORIG_HEAD و revert -m».`,
          lines: ["لاقي رقم الـ commit اللي عايز تلغيه.", "اعمل commit جديد بعكسه.", "ارفع، ومحدش تاريخه هيتلخبط."],
          sol: R`[[git revert]] بيفتح المحرر برسالة جاهزة [[Revert "feat x"]]، ولما تقفله بيطبع [[[main f9fca78] Revert "feat x"]] والملفات اللي اتعكست (لو الـ commit كان ضاف ملف هتلاقي [[delete mode]]).

[[git log --oneline]] بيوري الـ commit الأصلي زي ما هو، وفوقه commit جديد بيلغيه. ده الفرق عن reset: التاريخ مااتمسحش، فتقدر تعمل push عادي من غير force.

الغلط الشائع: revert لـ merge commit بيطلع [[is a merge but no -m option was given]]، وساعتها لازم [[-m 1]]. ولو التعديل ده اتعدّل بعده، ممكن يطلع conflict زي الـ merge: صلّح و [[git revert --continue]].`,
          ref: [
            { t: "git docs: git-revert", url: "https://git-scm.com/docs/git-revert" },
            { t: "Pro Git: Undoing Merges (Reverse the commit)", url: "https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging" },
          ],
          pre: ["git/git commit --amend", { to: "git/git reset", why: R`عشان تعرف إمتى revert وإمتى reset` }, "git/الـ conflicts"],
          practice: [
            { lvl: 'سريع', t: R`عملت revert لـ [[feat: footer]]، وبعدها المدير قال «لأ رجّعه». تعمل إيه؟ وتوقّع: عنوان الـ commit الجديد هيبقى إيه؟ وهيبقى فيه كام commit عن الـ footer في التاريخ؟`, done: R`الـ footer رجع في [[index.html]]، وعدّيت تلات commits.`, sol: R`~~~text git revert --no-edit HEAD
[main 58bcd8c] Reapply "refactor: simpler numbers"
 Date: Fri Nov 20 10:08:00 2026 +0200
 1 file changed, 2 insertions(+), 2 deletions(-)
~~~
~~~text git log --oneline -3
58bcd8c Reapply "refactor: simpler numbers"
d570ede Revert "refactor: simpler numbers"
ac528c3 feat: footer
~~~
~~~text git revert --no-edit HEAD && git log -1 --format=%s
[main 8303777] Revert "Reapply "refactor: simpler numbers""
 Date: Fri Nov 20 10:12:00 2026 +0200
 1 file changed, 2 insertions(+), 2 deletions(-)
Revert "Reapply "refactor: simpler numbers""
~~~

revert للـ revert بيرجّع الشغل، و Git بيسميه [[Reapply]] من نسخة 2.43 (قبلها كان [[Revert "Revert ..."]]). التاريخ فيه تلاتة: الأصلي، والإلغاء، والإرجاع. ده المقصود: أي حد يقرا يعرف القصة كلها.

**الغلط الشائع:** [[git reset --hard HEAD~1]] عشان «تلغي الـ revert» بعد ما اترفع. التاريخ المرفوع بنزوّد عليه بس.` },
            { lvl: 'تطبيق', t: R`[[node check.js]] في المعمل بيقول [[FAIL total = 22.80]]، والسبب [[refactor: simpler numbers]] اللي اترفع من يومين وفوقه commits تانية. أصلحه على main وارفع، واثبت إن [[price.js]] رجع زي ما كان قبل الـ refactor بالظبط.`, done: R`[[node check.js]] بيقول [[ok]]، والـ push عدّى، والـ diff مع النسخة اللي قبل الغلطة صفر سطور.`, sol: R`~~~text node check.js
FAIL total = 22.80
~~~
~~~text git log --oneline
ac528c3 feat: footer
5ed6c12 docs: how to run
2559853 refactor: simpler numbers
c87474b feat: empty cart
bae997c test: check the total
23665d1 feat: price with tax
2271071 init: shop page
~~~
~~~text git revert --no-edit 2559853
[main d570ede] Revert "refactor: simpler numbers"
 Date: Fri Nov 20 10:04:00 2026 +0200
 1 file changed, 2 insertions(+), 2 deletions(-)
~~~
~~~text node check.js && git push
ok total = 23.94
To ../shop.git
   ac528c3..d570ede  main -> main
~~~
~~~text git diff 2559853~1 HEAD -- price.js | wc -l
0
~~~

- [[revert]] مبيهتمش إن فيه commits فوقه: بيحسب عكس الـ commit ده **بس**.
- [[2559853~1]] الـ commit اللي قبله، و [[-- price.js]] يقارن الملف ده لوحده، لأن الملفات التانية اتغيّرت فعلًا بعدها.
- الاختبار قبل الـ push بـ [[&&]]: لو فشل مفيش push.

**الغلط الشائع:** تلغي وترفع من غير ما تشغّل الاختبار. ساعات الـ commit اللي فوقه معتمد عليه، والإلغاء لوحده يكسر حاجة تانية من غير أي conflict.` },
            { lvl: 'تطبيق', t: R`آخر ٣ commits كلهم لازم يتلغوا دلوقتي والموقع واقع. اعملها بطريقتين: تلات commits إلغاء، وبعدين (بعد ما ترجّع المعمل) commit **واحد** برسالة مفهومة.`, done: R`الطريقة التانية طلّعت commit واحد، و [[git diff HEAD~4 HEAD]] فاضي.`, sol: R`الطريقة الأولى، commit لكل إلغاء، ومن الأحدث للأقدم:

~~~text git revert --no-edit HEAD~3..HEAD
[main def436c] Revert "feat: footer"
[main d83389b] Revert "docs: how to run"
[main ce09734] Revert "refactor: simpler numbers"
~~~

والتانية:

~~~bash
git revert --no-commit HEAD~3..HEAD
~~~
~~~text git status
On branch main
Your branch is up to date with 'origin/main'.

You are currently reverting commit 2559853.
  (all conflicts fixed: run "git revert --continue")
  (use "git revert --skip" to skip this patch)
  (use "git revert --abort" to cancel the revert operation)

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   README.md
	modified:   index.html
	modified:   price.js
~~~

[[--no-commit]] بيطبّق العكس في الـ staging ويستنى. و Git فاكر إنك «في نص revert»، عشان كده الـ status بيقول كده.

~~~text git commit -m "revert: back to the empty cart, checkout is down"
[main 6c6f602] revert: back to the empty cart, checkout is down
 3 files changed, 2 insertions(+), 5 deletions(-)
~~~
~~~text git diff HEAD~4 HEAD | wc -l
0
~~~

الصفر معناه: المشروع دلوقتي زي ما كان قبل التلاتة.

المدى [[HEAD~3..HEAD]] معناه «اللي بعد [[HEAD~3]] لحد HEAD»، يعني الأول مش داخل. عشان تلغي من [[2559853]] نفسه: [[2559853^..HEAD]].

**الغلط الشائع:** commit واحد أنضف، بس ساعتها مينفعش ترجّع واحد بس من التلاتة بـ revert للـ revert. لو هترجّعهم واحد واحد بعد التصليح، سيبهم منفصلين.` },
            { lvl: 'تطبيق', t: R`صلّح: حد عدّل [[Math.floor(sum)]] لـ [[Math.round(sum)]] في commit فوق الـ refactor، ودلوقتي [[git revert 2559853]] وقف بـ conflict. كمّل لحد ما الاختبار ينجح. وبعدين جرّب مرة تانية وارجع من نص الطريق.

جهّز الحالة (من معمل نضيف):

~~~bash
sed "s/Math.floor(sum)/Math.round(sum)/" price.js > t && mv t price.js
git commit -am "fix: round, not floor"
~~~`, done: R`[[Revert "refactor: simpler numbers"]] اتعمل والاختبار [[ok]]، وفي المرة التانية [[--abort]] رجّعك نضيف.`, sol: R`~~~text git revert --no-edit 2559853
Auto-merging price.js
CONFLICT (content): Merge conflict in price.js
error: could not revert 2559853... refactor: simpler numbers
hint: After resolving the conflicts, mark them with
hint: "git add/rm <pathspec>", then run
hint: "git revert --continue".
hint: You can instead skip this commit with "git revert --skip".
hint: To abort and get back to the state before "git revert",
hint: run "git revert --abort".
hint: Disable this message with "git config set advice.mergeConflict false"
~~~

revert عايز يرجّع السطر لشكله القديم، بس السطر مبقاش زي ما الـ commit سابه. فيه تلات نسخ: بتاعتك ([[ours]]: round)، واللي revert عايزها ([[theirs]]: قبل الـ refactor). هنا عايزين التانية كلها:

~~~text git checkout --theirs price.js; sed -n 3,6p price.js
Updated 1 path from the index
function total(items) {
  const sum = items.reduce((s, i) => s + i.price * i.qty, 0);
  return sum * (1 + TAX);
}
~~~
~~~text node check.js && git add price.js && git revert --continue
ok total = 23.94
[main b835e06] Revert "refactor: simpler numbers"
 1 file changed, 2 insertions(+), 2 deletions(-)
~~~
~~~text git log --oneline -3
b835e06 Revert "refactor: simpler numbers"
3c158fc fix: round, not floor
ac528c3 feat: footer
~~~

ولو اتلخبطت:

~~~text git revert --abort; git status -sb
## main...origin/main [ahead 1]
~~~

**الغلط الشائع:** في revert، [[theirs]] معناها «النسخة اللي **قبل** الـ commit اللي بتلغيه»، مش نسخة زميلك. بص على الملف قبل [[git add]]، ولو لازم تاخد من الاتنين عدّله بإيدك زي أي conflict.` },
            { lvl: 'تحدي', t: R`على main متلغي كام commit، وفيهم اللي رجع تاني. اكتب [[reverted.sh]]: بيقرا التاريخ ويقول لكل commit اتلغى في يوم: [[ملغي]] دلوقتي ولا [[رجع]]. ولازم يفهم الإلغاء اللي اتلغى هو كمان، ومهما طالت السلسلة.

جهّز الحالة (من معمل نضيف):

~~~bash
git revert --no-edit 2559853      # الـ refactor: ملغي
git revert --no-edit ac528c3      # الـ footer: ملغي
git revert --no-edit HEAD         # ورجع تاني
~~~`, done: R`بعد revert وبعده revert للـ revert بيقول [[رجع]]، وبعد تالت revert بيقول [[ملغي]] تاني.`, sol: R`~~~bash reverted.sh
#!/bin/sh
# reverted.sh [فرع]: أنهي commits ملغية دلوقتي، وأنهي رجعت تاني
git log --reverse --format='%H' --grep='^This reverts commit' "$__{1:-HEAD}" | while read -r r; do
  t=$(git log -1 --format=%B "$r" | sed -n 's/^This reverts commit \([0-9a-f]\{40\}\).*/\1/p' | head -1)
  echo "$t $r"
done | awk '
  { by[$1] = $2; list[++n] = $1; isrev[$2] = 1 }
  function off(c) { return (c in by) && !off(by[c]) }          # ملغي لو الإلغاء نفسه شغال
  END { for (i = 1; i <= n; i++) if (!(list[i] in isrev)) print (off(list[i]) ? "ملغي" : "رجع "), list[i] }' |
while read -r state sha; do printf '%s  %s\n' "$state" "$(git log -1 --format='%h %an: %s' "$sha")"; done
~~~

~~~text git log --oneline -4
e000075 Reapply "feat: footer"
5cd8713 Revert "feat: footer"
f8384c9 Revert "refactor: simpler numbers"
ac528c3 feat: footer
~~~
~~~text sh ../reverted.sh
ملغي  2559853 Ali: refactor: simpler numbers
رجع  ac528c3 Ali: feat: footer
~~~

وبعد ما نلغي الـ Reapply كمان:

~~~text sh ../reverted.sh
ملغي  2559853 Ali: refactor: simpler numbers
ملغي  ac528c3 Ali: feat: footer
~~~

- **[[--grep='^This reverts commit']]:** السطر ده Git بيكتبه لوحده في رسالة أي revert، ومعاه الرقم الكامل. عشان كده متمسحوش من الرسالة.
- **[[off(c)]]:** الـ commit ملغي لو ليه إلغاء، والإلغاء نفسه **شغّال** (مش ملغي). الـ function بتنادي نفسها، فأي طول سلسلة بيتحسب صح.
- **[[isrev]]:** الإلغاءات نفسها مبنطبعهاش، إحنا عايزين الشغل الأصلي.

**الغلط الشائع:** تعدّ كام revert وتقول «زوجي يبقى رجع». بيقع لو حد عمل revert لنفس الـ commit من فرعين واندمجوا. امشي ورا الأرقام مش العدد.

الحالة اللي فيها merge commit اتلغى ومحتاج يرجع: درس «ORIG_HEAD و revert -m».` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
c() { echo "$2" > "$1"; git add .; git commit -qm "$3"; }
c a 1 base; c a 2 bad; B=$(git rev-parse HEAD); c b x other
git revert --no-edit $B > /dev/null; echo "a=$(cat a) count=$(git rev-list --count HEAD) b=$(cat b)"; git log -1 --format=%B | grep -c "This reverts commit $B"
git reset -q --hard HEAD~1; c a 3 fix; git revert --no-edit $B > /dev/null 2>&1 || echo "conflict"
git checkout -q --theirs a; git add a; GIT_EDITOR=true git revert --continue > /dev/null; echo "a=$(cat a) $(git log -1 --format=%s)"
git revert --no-commit HEAD~3..HEAD; git commit -qm back; git diff --quiet HEAD~4 HEAD && echo "range undone"`, expect: [R`a=1 count=4 b=x`, R`conflict`, R`a=1 Revert "bad"`, R`range undone`] },
          ],
        },
        {
          cmd: "git reflog",
          title: "طوق النجاة",
          learn: R`ترجّع أي commit أو فرع ضاع من ساعة أو من أسبوع، وتختار السطر الصح من الدفتر من أول مرة، وترجّع ملف زي ما كان الساعة كذا.`,
          out: R`[[git reflog]] بيوري السطر اللي قبل الغلطة، وبعد الرجوع [[git log --oneline]] زي ما كان بنفس الأرقام.`,
          desc: "كل مكان HEAD كان فيه في آخر 90 يوم تقريبًا. والـ commits اللي «مسحتها» بـ reset --hard بتفضل موجودة حوالي 30 يوم بس. خد الـ hash من هنا وارجعله. في PowerShell لازم [[HEAD@{2}]] بين علامات تنصيص، فاكتبها كده في كل الشيلات.",
          example: R`git reflog
git reset --hard "HEAD@{2}"
git branch rescue a1b2c3d`,
          try: "اعمل [[reset --hard]] يمسح commit، وبعدين رجّعه من reflog.",
          deep: {
            why: "عملت [[reset --hard]] بالغلط، أو مسحت branch، وحسيت إن شغلك راح. غالبًا مراحش.",
            how: R`Git بيسجّل في دفتر خاص كل مرة [[HEAD]] بيتحرك: كل commit، وكل switch، وكل reset، وكل merge. الدفتر ده هو [[reflog]] (من reference log).

فحتى لو الـ commit مبقاش ليه branch بتشاور عليه، واتشال من [[git log]]، هو لسه موجود في Git، ورقمه متسجّل في الـ reflog.

[[git reflog]] بيعرض الدفتر: كل سطر فيه رقم الـ commit، و [[HEAD@{n}]] (يعني «HEAD كان هنا من n خطوات»)، واللي حصل. بتلاقي السطر اللي قبل الغلطة، وترجع له: إما [[reset --hard HEAD@{2}]] ترجّع الـ branch كلها، أو [[git branch rescue رقم]] تعمل branch جديدة على الـ commit ده وتنقذه من غير ما تلمس حاجة.

والـ commits اللي مالهاش branch بتتمسح نهائي بعد حوالي ٣٠ يوم.

والـ reflog على جهازك بس، مش على GitHub.`,
            when: "بعد أي غلطة كبيرة في Git. قبل ما تيأس، شوف الـ reflog.",
            mistakes: "إنك متعرفش إنه موجود وتعيد الشغل من الأول. وإنك تستنى أكتر من شهر."
          },
          teach: R`## الأول: Git عنده دفتر بكل حركة

كل مرة [[HEAD]] بيتحرك (commit، switch، reset، merge، rebase)، Git بيكتب سطر في دفتر على جهازك اسمه [[reflog]] (من reference log). فحتى لو commit اختفى من [[git log]] بعد [[reset --hard]]، رقمه لسه مكتوب في الدفتر، والـ commit نفسه لسه في Git لحد ما يتنضّف بعد حوالي ٣٠ يوم.

اتشغّل في Git Bash على ويندوز (Git 2.56). جهّزنا الكارثة:

~~~bash
git log --oneline
git reset --hard HEAD~1
git log --oneline
~~~

~~~text الناتج
547b1d9 precious
a750d4b init
HEAD is now at a750d4b init
a750d4b init
~~~

الـ commit [[precious]] اختفى من الـ log.

---

## ١. [[git reflog]]

~~~text الناتج
a750d4b HEAD@{0}: reset: moving to HEAD~1
547b1d9 HEAD@{1}: commit: precious
a750d4b HEAD@{2}: commit (initial): init
~~~

نقرا السطر حتة حتة:

| الحتة | معناها |
|---|---|
| [[a750d4b]] | الـ commit اللي HEAD كان عليه في الخطوة دي |
| [[HEAD@{0}]] | الخطوة: [[{0}]] دلوقتي، [[{1}]] قبلها بخطوة، وهكذا |
| [[reset: moving to HEAD~1]] | إيه اللي حصل في الخطوة دي |

الأحدث فوق. السطر [[HEAD@{1}: commit: precious]] هو المكان اللي كنا فيه قبل الغلطة، ورقمه [[547b1d9]].

> رقم [[{n}]] بيتغير مع كل حركة جديدة: اللي كان [[{1}]] بيبقى [[{2}]] بعد أي commit أو reset. عشان كده المثال بيقول [[{2}]] والتجربة هنا طلعت [[{1}]]: اقرا الـ reflog بتاعك الأول وخد الرقم منه.

## ٢. [[git reset --hard "HEAD@{2}"]]

في حالتنا الخطوة اللي عايزينها [[{1}]]:

~~~bash
git reset --hard "HEAD@{1}"
git log --oneline
~~~

~~~text الناتج
HEAD is now at 547b1d9 precious
547b1d9 precious
a750d4b init
~~~

رجع. [[reset --hard]] هنا بيحرّك الـ branch **لقدام** لمكانها القديم.

### ليه علامات التنصيص؟

في PowerShell الأقواس [[{ }]] ليها معنى (script block)، فمن غير تنصيص Git بيستلم كلام ناقص. جرّبناها في PowerShell 7:

~~~powershell
git log --oneline -1 HEAD@{1}
~~~

~~~text الناتج
fatal: ambiguous argument 'HEAD@': unknown revision or path not in the working tree.
~~~

Git استلم [[HEAD@]] بس. ومع التنصيص اشتغلت في PowerShell 7 و Windows PowerShell 5.1:

~~~powershell
git log --oneline -1 "HEAD@{1}"
~~~

~~~text الناتج
547b1d9 precious
~~~

وفي bash و zsh و CMD التنصيص مش ضروري بس مش بيضر، فاكتبها دايمًا كده.

## ٣. [[git branch rescue a1b2c3d]]

الطريقة الأأمن: متحرّكش حاجة، اعمل branch جديدة اسمها [[rescue]] بتشاور على الـ commit الضايع بالرقم:

~~~bash
git branch rescue 547b1d9
git log --oneline rescue
git branch
~~~

~~~text الناتج
547b1d9 precious
a750d4b init
* main
  rescue
~~~

[[main]] زي ما هي (النجمة [[*]] معناها انت عليها)، والـ commit بقى ليه branch، فمش هيتمسح أبدًا. بعدها تعمل [[git merge rescue]] أو [[cherry-pick]] براحتك.

---

## الخلاصة

| عايز | الأمر |
|---|---|
| تشوف كل الحركات | [[git reflog]] |
| ترجّع الـ branch كلها لمكان قديم | [[git reset --hard "HEAD@{n}"]] |
| تنقذ commit من غير ما تلمس حاجة | [[git branch rescue hash]] |

- الـ reflog على جهازك بس، مش على GitHub.
- بيحفظ الـ commits، مش التعديلات اللي عمرها ما اتعملها commit.
- لما الدفتر نفسه ميكفيش (فرع بدفتره اتمسح، أو stash مرمي): درس «git reflog show و expire و fsck --lost-found».`,
          lines: [
            "اعرض كل الأماكن اللي HEAD كان فيها.",
            "ارجع بالـ branch لمكانها من خطوتين.",
            "أو اعمل branch جديدة على الـ commit ده تنقذه بيها."
          ],
          sol: R`بعد [[git reset --hard HEAD~1]]، [[git reflog]] بيوري حاجة زي:

[[f9fca78 HEAD@{0}: reset: moving to HEAD~1]] و [[7fb1381 HEAD@{1}: commit: precious]]. الـ commit اللي اتمسح موجود في [[HEAD@{1}]] (مش لازم [[{2}]] زي المثال، الرقم بيعتمد على عملت كام حاجة بعده)، فـ [[git reset --hard "HEAD@{1}"]] بيطبع [[HEAD is now at 7fb1381 precious]] و [[git log]] بيرجع زي ما كان.

الغلط الشائع: تعمل reset على رقم reflog غلط. عشان كده الأضمن [[git branch rescue 7fb1381]]: بيحفظ الـ commit في branch من غير ما يلمس اللي انت فيه. والتعديلات اللي عمرها ما اتعملها commit مش في reflog.`,
          solCode: R`git commit --allow-empty -m "precious"
git reset --hard HEAD~1
git reflog | head -3
git reset --hard "HEAD@{1}"
git log --oneline -1`,
          ref: [
            { t: "git docs: git-reflog", url: "https://git-scm.com/docs/git-reflog" },
            { t: "Pro Git: Maintenance and Data Recovery", url: "https://git-scm.com/book/en/v2/Git-Internals-Maintenance-and-Data-Recovery" },
          ],
          pre: ["git/git log", "git/git reset"],
          practice: [
            { lvl: 'سريع', t: R`اقرا الدفتر ده من غير ما تشغّل حاجة، وقول: (١) أنهي [[HEAD@{n}]] ترجعله لو عايز تلغي الـ reset بس؟ (٢) ولو عايز الفرع زي ما كان قبل الـ rebase كله؟ (٣) ليه [[HEAD@{3}]] إجابة غلط للسؤال التاني؟
~~~text git reflog -8
31608aa HEAD@{0}: reset: moving to HEAD~2
aeb86d4 HEAD@{1}: commit: docs: x
115b406 HEAD@{2}: rebase (finish): returning to refs/heads/feature/coupon
115b406 HEAD@{3}: rebase (pick): feat: coupon table
31608aa HEAD@{4}: rebase (pick): wip coupon
0803be7 HEAD@{5}: rebase (start): checkout main
41035f9 HEAD@{6}: commit (amend): feat: coupon table
0a5d9be HEAD@{7}: checkout: moving from main to feature/coupon
~~~`, done: R`تلات إجابات بالرقم والسبب.`, sol: R`1. **[[HEAD@{1}]]:** السطر اللي تحت الـ reset على طول هو المكان اللي كنت فيه قبله ([[docs: x]]).
2. **[[HEAD@{6}]]:** السطر اللي تحت [[rebase (start)]]، وهو آخر حالة للفرع بالأرقام القديمة ([[41035f9]]).
3. [[HEAD@{3}]] **في نص** الـ rebase: فيه commit اتنقل ولسه الباقي. كل خطوة pick بتكتب سطر في دفتر HEAD.

القاعدة: كل سطر بيقول «وصلت هنا بسبب كذا». فعشان تلغي حركة، خد السطر اللي **تحتها** (الأقدم منها بواحد).

**الغلط الشائع:** تاخد رقم السطر اللي مكتوب فيه اسم الغلطة نفسها. [[HEAD@{0}]] هو المكان بعد الـ reset، يعني انت واقف فيه أصلًا.

طريق أسهل للـ rebase: دفتر **الفرع** مفيهوش خطوات النص، فـ [["feature/coupon@{1}"]] بيكفي. التفاصيل في درس «git reflog show و expire و fsck --lost-found».` },
            { lvl: 'تطبيق', t: R`[[git branch -D feature/coupon]] بالغلط. رجّعه بطريقتين: مرة والـ terminal لسه مفتوح، ومرة كإنك قفلته ومش فاكر أي رقم.

جهّز الحالة (من معمل نضيف):

~~~bash
git branch -D feature/coupon                          # الأول
git switch -c feature/search && echo s > search.js    # التاني
git add . && git commit -m "feat: search"
git switch main && git branch -D feature/search
~~~`, done: R`الفرع رجع بنفس الـ commits في المرتين.`, sol: R`الأولى: Git قالك الرقم وهو بيمسح.

~~~text git branch -D feature/coupon
Deleted branch feature/coupon (was 0a5d9be).
~~~
~~~text git branch feature/coupon 0a5d9be && git log --oneline -2 feature/coupon
0a5d9be wip 2
34f8ec4 wip coupon
~~~

التانية (على فرع [[feature/search]] اتمسح كمان): الدفتر فيه كل انتقال.

~~~text git reflog -4
ac528c3 HEAD@{0}: checkout: moving from feature/search to main
2575b15 HEAD@{1}: commit: feat: search
ac528c3 HEAD@{2}: checkout: moving from main to feature/search
ac528c3 HEAD@{3}: checkout: moving from feature/coupon to main
~~~
~~~text git branch feature/search "HEAD@{1}" && git log --oneline -1 feature/search
2575b15 feat: search
~~~

دوّر على [[moving from feature/search]]، وخد السطر اللي **تحته**: ده آخر مكان كنت فيه على الفرع.

**الغلط الشائع:** تاخد الرقم من سطر الـ [[checkout]] نفسه ([[ac528c3]]). ده رقم المكان اللي **رحتله** (main)، فهتعمل فرع بالاسم الصح على commit غلط ومش هتاخد بالك. اتأكد بـ [[git log --oneline -1 feature/search]].` },
            { lvl: 'تطبيق', t: R`من ساعتين عملت [[feat: gift wrap]] وبعدها [[reset --hard]]، واشتغلت بعدها ٦ commits. دلوقتي العميل عايز الميزة. هاتها من غير ما تقلّب في الدفتر سطر سطر، ومن غير ما تلغي الستة.

جهّز الحالة (من معمل نضيف):

~~~bash
echo "const x = 1;" >> cart.js && git commit -am "feat: gift wrap"
git reset --hard HEAD~1
for i in 1 2 3 4 5 6; do echo n >> README.md; git commit -qam "docs: note"; done
~~~`, done: R`الـ commit موجود فوق main، والستة زي ما هم.`, sol: R`~~~bash
git log --oneline --all --grep="gift"
~~~

مفيش: [[--all]] بيدوّر في الفروع والـ tags، والـ commit ده مالوش اسم. أما [[-g]] فبيمشي في **الدفتر** بدل الفروع:

~~~text git log -g --oneline --grep="gift"
034f7dd HEAD@{7}: commit: feat: gift wrap
~~~

وبعدين [[cherry-pick]] ينسخه فوق شغلك:

~~~bash
git cherry-pick 034f7dd
~~~

~~~text الناتج
[main 41fa41e] feat: gift wrap
 Date: Fri Nov 20 10:02:00 2026 +0200
 1 file changed, 1 insertion(+)
~~~

**الغلط الشائع:** [[git reset --hard 034f7dd]]: هيجيب الميزة ويشيل الستة. reset بيرجّع **الفرع كله**، و cherry-pick بيجيب **commit واحد**.` },
            { lvl: 'تطبيق', t: R`صلّح: عملت [[one]] و [[two]]، وبعدين [[reset --hard HEAD~2]] بالغلط. بصيت على الدفتر من شوية وكتبت [[git reset --hard "HEAD@{2}"]]، فرجع [[one]] بس. ليه؟ وارجع لـ [[two]].

جهّز الحالة (من معمل نضيف):

~~~bash
echo 1 >> cart.js && git commit -am "one"
echo 2 >> cart.js && git commit -am "two"
git reset --hard HEAD~2
git reset --hard "HEAD@{2}"       # الغلطة التانية
~~~`, done: R`[[git log --oneline -2]] بيوري [[two]] وتحته [[one]]، وعرفت تشرح ليه الرقم اتغيّر.`, sol: R`~~~text git log --oneline -2
91ab068 one
ac528c3 feat: footer
~~~
~~~text git reflog -5
91ab068 HEAD@{0}: reset: moving to HEAD@{2}
ac528c3 HEAD@{1}: reset: moving to HEAD~2
30c8c93 HEAD@{2}: commit: two
91ab068 HEAD@{3}: commit: one
ac528c3 HEAD@{4}: checkout: moving from feature/coupon to main
~~~

بعد الـ reset الأول، [[two]] كان [[HEAD@{1}]] و [[one]] كان [[HEAD@{2}]]. عدّيت غلط وخدت [[one]]. ودلوقتي الـ reset التاني كتب سطر جديد، فكل حاجة **اتزحلقت** خطوة: [[two]] بقى [[HEAD@{2}]].

~~~text git reset --hard "HEAD@{2}" && git log --oneline -2
HEAD is now at 30c8c93 two
30c8c93 two
91ab068 one
~~~

**الدرس:** الرقم [[{n}]] صالح لحد أول حركة بعده بس. الأضمن تنسخ الـ **hash** من أول عمود ([[30c8c93]])، ده مبيتغيّرش أبدًا. وأي رجوع غلط هو نفسه حركة في الدفتر، فمفيش «غلطة نهائية» هنا.` },
            { lvl: 'تحدي', t: R`«الكود كان شغال الساعة ١١». عندك commit الساعة [[10:05]]، وواحد [[10:40]]، والساعة [[11:15]] عملت reset وبدأت من جديد. اعرف main كانت واقفة فين الساعة ١١ بالظبط، وقارنها بدلوقتي، وهات [[cart.js]] بس من وقتها.

جهّز الحالة (من معمل نضيف):

~~~bash
at() { export GIT_AUTHOR_DATE="2026-11-20T$1:00+0200" GIT_COMMITTER_DATE="2026-11-20T$1:00+0200"; }
at 10:05; echo 1 >> cart.js; git commit -am "cart: one"
at 10:40; echo 2 >> cart.js; git commit -am "cart: two"
at 11:15; git reset --hard HEAD~2; echo 3 >> cart.js; git commit -am "cart: three"
unset GIT_AUTHOR_DATE GIT_COMMITTER_DATE
~~~`, done: R`[[cart.js]] رجع زي الساعة ١١ كتعديل عادي، والفرع متحركش.`, sol: R`~~~text git reflog --date=iso -4
5ee2d32 HEAD@{2026-11-20 11:15:00 +0200}: commit: cart: three
ac528c3 HEAD@{2026-11-20 11:15:00 +0200}: reset: moving to HEAD~2
17752ea HEAD@{2026-11-20 10:40:00 +0200}: commit: cart: two
d912039 HEAD@{2026-11-20 10:05:00 +0200}: commit: cart: one
~~~
~~~text git log -1 --format="%h %s" "main@{2026-11-20 11:00}"
17752ea cart: two
~~~
~~~text git diff --stat "main@{2026-11-20 11:00}" main
 cart.js | 3 +--
 1 file changed, 1 insertion(+), 2 deletions(-)
~~~
~~~text git restore --source "main@{2026-11-20 11:00}" cart.js; cat cart.js
 M cart.js
module.exports = [];
1
2
~~~

[[main@{date}]] بيدوّر في دفتر main على آخر حركة **قبل** الوقت ده. الساعة ١١ كانت الفرع لسه عند [[10:40]]. وبيفهم كلام كمان: [["main@{yesterday}"]] و [["main@{2 hours ago}"]].

ولو التاريخ أقدم من الدفتر:

~~~text git log -1 --oneline "main@{2020-01-01}"
warning: log for 'main' only goes back to Sun, 1 Nov 2026 10:00:00 +0200
2271071 init: shop page
~~~

تحذير بس، وبيديك أقدم حاجة عنده. متاخدهوش على إنه الإجابة.

**الغلط الشائع:** تفتكر إن ده «تاريخ الـ commit». ده وقت ما الفرع **عندك** وقف هنا. commit اتعمل الأحد وعملتله pull الأربع، هيبان في دفترك الأربع.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
at() { export GIT_AUTHOR_DATE="2026-11-20T$1:00+0200" GIT_COMMITTER_DATE="2026-11-20T$1:00+0200"; }
at 10:00; echo 0 > a; git add .; git commit -qm zero; at 10:05; echo 1 > a; git commit -qam one; at 10:40; echo 2 > a; git commit -qam "two gift"
at 11:15; git reset -q --hard HEAD~2; echo 3 > a; git commit -qam three
git log -1 --format="at 11: %s" "main@{2026-11-20 11:00:00 +0200}"
[ -z "$(git log --all --oneline --grep=gift)" ] && echo "not on a branch"; git log -g --format="found: %s" --grep=gift
git restore --source "main@{2026-11-20 11:00:00 +0200}" a; echo "a=$(cat a)"; git restore a
git switch -qc lost; echo l > l; git add .; git commit -qm lost; L=$(git rev-parse HEAD); git switch -q main; git branch -qD lost
git branch lost "HEAD@{1}"; [ "$(git rev-parse lost)" = "$L" ] && echo "branch back"`, expect: [R`at 11: two gift`, R`not on a branch`, R`found: two gift`, R`a=2`, R`branch back`] },
          ],
        },
        {
          cmd: "git rebase",
          title: "خلّي التاريخ نضيف",
          learn: R`تحدّث فرعك من main بخط واحد، وتدمج commits صغيرة قبل ما حد يشوفها، وترفع بعدها من غير ما تمسح شغل زميلك، وترجع لو عملتها بالعكس.`,
          out: R`[[git log --oneline --graph]] خط واحد: commits بتاعتك بأرقام جديدة فوق آخر main، و [[git push --force-with-lease]] بيقول [[forced update]].`,
          desc: "[[rebase main]] بيحط commits الـ branch بتاعتك فوق آخر main كأنك لسه بادئ. و [[-i HEAD~3]] بيفتح آخر 3 commits تدمجهم (squash) أو تعدّل رسايلهم. القاعدة: متعملش rebase لحاجة حد تاني شغال عليها، ولو اضطريت تعمل push بعده استخدم [[--force-with-lease]] مش [[--force]].",
          example: R`git switch feature/login
git rebase main
git rebase -i HEAD~3
git push --force-with-lease`,
          try: "اعمل 3 commits صغيرة وادمجهم في واحد بـ rebase -i.",
          flag: "danger",
          deep: {
            why: "branch بتاعتك بدأت من main من أسبوع، وmain اتقدمت. عايز شغلك يبقى مبني على آخر main، والتاريخ يبقى خط مستقيم نضيف من غير merge commits كتير.",
            how: R`[[git rebase main]] وانت على الـ feature بيعمل التالي: يشيل الـ commits بتاعتك مؤقتًا، ويحرّك الـ branch لآخر commit في main، وبعدين يعيد تطبيق الـ commits بتاعتك واحد واحد فوقه. كأنك لسه بادئ النهارده من آخر main.

بس خد بالك: الـ commits اللي بتتعاد دي commits جديدة بأرقام جديدة، حتى لو محتواها نفسه. يعني rebase بيعيد كتابة التاريخ.

و [[rebase -i HEAD~3]] (interactive) بيفتحلك محرر فيه آخر ٣ commits، وقدام كل واحد كلمة [[pick]]. تغيّرها لـ [[squash]] تدمجه في اللي قبله، أو [[reword]] تغيّر رسالته، أو تمسح السطر تشيله. مفيد تنضّف commits زي «wip» و «fix typo» قبل ما ترفع.

وبعد rebase لـ branch كانت مرفوعة، GitHub عنده النسخة القديمة، و push عادي هيترفض. [[--force-with-lease]] بيرفع غصب، بس بيتأكد الأول إن محدش رفع حاجة جديدة في الوقت ده، فلو حد رفع يرفض. أأمن بكتير من [[--force]].`,
            when: "تحدّث branch بتاعتك من main قبل ما تعمل PR. تنضّف commits صغيرة قبل ما تشاركها.",
            mistakes: "القاعدة الذهبية: متعملش rebase لـ branch حد تاني شغال عليها، أو لـ main. هتعيد كتابة تاريخ هو عنده. و [[--force]] بدل [[--force-with-lease]]."
          },
          teach: R`## الأول: rebase بيعيد تطبيق commits بتاعتك في مكان تاني

[[git rebase main]] بياخد الـ commits اللي على الـ branch بتاعتك ومش في main، ويشيلهم مؤقتًا، ويقف على آخر commit في main، ويعيد تطبيقهم واحد واحد فوقه. والنتيجة commits **جديدة** بنفس المحتوى وأرقام جديدة.

اتشغّل في Git Bash على ويندوز (Git 2.56)، مع remote تجريبي (bare repo على نفس الجهاز) مكان GitHub. الحالة قبل:

~~~bash
git log --oneline --graph --all
~~~

~~~text الناتج
* b3c6f84 add login
| * b2c0d38 main: new stuff
|/
* d230295 init
~~~

[[--graph]] بيرسم الفروع بخطوط، و [[--all]] كل الـ branches مش الحالية بس. الـ branch [[feature/login]] اتفرّعت من [[init]]، وبعدها main اتقدمت بـ commit.

---

## ١. [[git switch feature/login]]

rebase بيشتغل على الـ branch اللي انت **واقف عليها**، فلازم تروحلها الأول.

~~~text الناتج
Switched to branch 'feature/login'
Your branch is up to date with 'origin/feature/login'.
~~~

## ٢. [[git rebase main]]

~~~text الناتج
Successfully rebased and updated refs/heads/feature/login.
~~~

([[refs/heads/feature/login]] ده الاسم الكامل للـ branch جوه Git.)

~~~text الناتج
* 34fa693 add login
* b2c0d38 main: new stuff
| * b3c6f84 add login
|/
* d230295 init
~~~

بص على الرسمة:

- [[add login]] بقى فوق [[main: new stuff]] على خط واحد، برقم جديد [[34fa693]].
- لسه فيه [[b3c6f84 add login]] على الجنب: ده [[origin/feature/login]]، يعني النسخة القديمة اللي على الـ remote. و [[--all]] بيعرضها.

## ٣. [[git rebase -i HEAD~3]]

[[-i]] من interactive: بدل ما يطبّق كل حاجة لوحده، بيفتحلك المحرر بقايمة الـ commits تقرر تعمل فيهم إيه. و [[HEAD~3]] يعني «آخر ٣ commits». عملنا ٣ commits صغيرة [[wip 1]] و [[wip 2]] و [[wip 3]]، والقايمة اللي فتحت:

~~~text الملف اللي بيفتح في المحرر
pick ca903d4 # wip 1
pick 1ded463 # wip 2
pick 9abb6cc # wip 3

# Rebase 34fa693..9abb6cc onto 34fa693 (3 commands)
#
# Commands:
# p, pick <commit> = use commit
# r, reword <commit> = use commit, but edit the commit message
# e, edit <commit> = use commit, but stop for amending
# s, squash <commit> = use commit, but meld into previous commit
# f, fixup [-C | -c] <commit> = like "squash" but keep only the previous
# d, drop <commit> = remove commit
~~~

(قصّرنا التعليقات.) **الأقدم فوق**، عكس [[git log]]. وكل سطر: أمر، ورقم الـ commit، ورسالته. الأوامر المهمة:

| الأمر | بيعمل إيه |
|---|---|
| [[pick]] | خلّيه زي ما هو |
| [[squash]] أو [[s]] | ادمجه في اللي فوقه واجمع الرسايل |
| [[fixup]] أو [[f]] | ادمجه في اللي فوقه وارمي رسالته |
| [[reword]] أو [[r]] | خلّيه، بس غيّر رسالته |
| [[drop]] أو تمسح السطر | شيله خالص |

غيّرنا السطرين التاني والتالت لـ [[squash]] وحفظنا. Git فتح المحرر تاني بالرسايل التلاتة مع بعض عشان تكتب منهم رسالة واحدة. احنا سبناها زي ما هي، فالرسالة بقت التلات سطور ورا بعض، وأولهم [[wip 1]] (وده اللي [[--oneline]] بيعرضه). وفي الآخر:

~~~text الناتج
Successfully rebased and updated refs/heads/feature/login.
~~~

~~~bash
git log --oneline -3
~~~

~~~text الناتج
bceedbb wip 1
34fa693 add login
b2c0d38 main: new stuff
~~~

commit واحد مكان التلاتة، و [[git show --stat HEAD]] بيوري [[sq.txt | 3 +++]]: التعديلات التلاتة جواه.

> لو حطيت [[squash]] على **أول** سطر: [[error: cannot 'squash' without a previous commit]]، لأن مفيش حاجة فوقه يندمج فيها. [[git rebase --abort]] بيرجّعك لقبل الـ rebase.

والمحرر اللي بيفتح هو اللي في [[core.editor]]: على Git for Windows بيبقى اللي اخترته وقت التثبيت (Vim افتراضيًا، أو Notepad أو VS Code). في Vim: [[i]] تكتب، و [[Esc]] وبعدين [[:wq]] تحفظ وتخرج.

## ٤. [[git push --force-with-lease]]

الـ remote عنده [[b3c6f84]] القديم، وانت شلته من تاريخك. فـ push العادي:

~~~text الناتج
 ! [rejected]        feature/login -> feature/login (non-fast-forward)
~~~

و [[--force-with-lease]]:

~~~text الناتج
 + b3c6f84...34fa693 feature/login -> feature/login (forced update)
~~~

[[+]] و [[forced update]]: الـ remote اتكتب فوقه. والفرق عن [[--force]]: الـ lease (عقد إيجار) بيتأكد الأول إن الـ remote لسه عند [[b3c6f84]] اللي انت شايفه. لو حد رفع حاجة جديدة في النص، بيرفض بدل ما يمسحها.

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[git rebase main]] | commits بتاعتك فوق آخر main، بأرقام جديدة |
| [[git rebase -i HEAD~3]] | رتّب آخر ٣: squash أو reword أو drop |
| [[git push --force-with-lease]] | ارفع التاريخ الجديد بأمان |

- الأوامر نفسها في كل الشيلات.
- rebase لـ commits محدش غيرك عنده بس.
- بعد كده: «git rebase -i: رتّب واحذف وقسّم»، و «git rebase --onto»، ولو وقف بتعارض: «rebase --continue / --abort».`,
          lines: [
            "روح لـ branch بتاعتك.",
            "حط الـ commits بتاعتك فوق آخر main.",
            "افتح آخر ٣ commits عشان تدمجهم أو تعدّل رسايلهم.",
            "ارفع غصب، بس بعد ما تتأكد إن محدش رفع حاجة جديدة."
          ],
          sol: R`[[git rebase -i HEAD~3]] بيفتح ملف فيه تلات سطور [[pick]]، الأقدم فوق. سيب الأول [[pick]] وغيّر التانيين لـ [[squash]] (أو [[s]])، واحفظ. هيفتح محرر تاني بالرسايل التلاتة مع بعض، اكتب رسالة واحدة واحفظ.

في الآخر هيطبع [[Successfully rebased and updated refs/heads/main.]]، و [[git log --oneline]] هيوري commit واحد مكان التلاتة، برقم جديد، و [[git show]] بيوري التعديلات التلاتة جواه.

الغلط الشائع: تحط [[squash]] على السطر الأول، فيقول [[cannot 'squash' without a previous commit]]. ولو اتلخبطت في النص [[git rebase --abort]] بيرجّع كل حاجة. ولو الـ commits دي اتعملها push قبل كده، هتحتاج [[git push --force-with-lease]].`,
          solCode: R`for i in 1 2 3; do echo $i >> sq.txt; git add sq.txt; git commit -m "wip $i"; done
git rebase -i HEAD~3
# في المحرر: pick, squash, squash
git log --oneline -3`,
          ref: [
            { t: "git docs: git-rebase", url: "https://git-scm.com/docs/git-rebase" },
            { t: "Pro Git: Rebasing", url: "https://git-scm.com/book/en/v2/Git-Branching-Rebasing" },
            { t: "git docs: --force-with-lease", url: "https://git-scm.com/docs/git-push#Documentation/git-push.txt---force-with-lease" },
          ],
          pre: ["git/git merge", "git/الـ conflicts", { to: "git/git reflog", why: R`طريق الرجوع لو الـ rebase طلع غلط` }],
          practice: [
            { lvl: 'سريع', t: R`[[feature/coupon]] عليه ٣ commits، و main زاد عليها [[docs: more]] بعد ما اتفرّعت. ارسم على ورقة شكل التاريخ بعد [[git rebase main]]، وجاوب: كام commit رقمه هيتغيّر؟ و main نفسها هتتحرك؟

جهّز الحالة (من معمل نضيف):

~~~bash
git switch feature/coupon
echo "// c" >> coupon.js && git commit -am "wip 3"
git switch main && echo "more" >> README.md && git commit -am "docs: more"
git switch feature/coupon
~~~`, done: R`الرسمة زي ناتج [[git log --oneline --graph --all]]، وإجابتك ٣ و «لأ».`, sol: R`~~~text قبل: git log --oneline --graph --all -6
* 2a5ff52 wip 3
* 0a5d9be wip 2
* 34f8ec4 wip coupon
| * 94c674f docs: more
|/
* ac528c3 feat: footer
* 5ed6c12 docs: how to run
~~~
~~~text بعد
* ebaca1f wip 3
* fa2dad3 wip 2
* 337f8fb wip coupon
* 94c674f docs: more
* ac528c3 feat: footer
* 5ed6c12 docs: how to run
~~~

تلات أرقام جديدة، و main مكانها: rebase بيحرّك الفرع اللي انت **واقف عليه** بس.

إزاي تتأكد إن مفيش حاجة ضاعت؟ [[git cherry]] بيقارن **المحتوى** مش الأرقام:

~~~text git cherry -v ORIG_HEAD
+ 94c674f1e994c35f6dbec6082cbfee96cda2738f docs: more
- 337f8fbde217c9e0a86c9367175efdf01349e4fc wip coupon
- fa2dad39eedc87cb26683c3bbda0a8448ddfc849 wip 2
- ebaca1f12eb490bd164c9c1dda81eb2891545e73 wip 3
~~~

[[-]] معناها نفس التعديل موجود في النسخة القديمة (التلاتة بتوعك)، و [[+]] جديد عليها (بتاع main). تلاتة [[-]] يبقى كله وصل.

**الغلط الشائع:** تفتكر إن الـ commits القديمة اتمسحت. لسه في [[ORIG_HEAD]] والدفتر، وده اللي خلّى المقارنة ممكنة.` },
            { lvl: 'تطبيق', t: R`على [[feature/coupon]] تلات commits أساميهم [[wip coupon]] و [[wip 2]] و [[wip 3]]. بـ [[git rebase -i main]] خليهم commit واحد اسمه [[feat: coupons table]]، من غير ما رسايل الـ wip تدخل في الرسالة الجديدة.

جهّز الحالة (من معمل نضيف):

~~~bash
git switch feature/coupon
echo "// c" >> coupon.js && git commit -am "wip 3"
git switch main && echo "more" >> README.md && git commit -am "docs: more"
git switch feature/coupon
git rebase main
~~~`, done: R`[[git log --oneline main..]] سطر واحد، و [[git diff ORIG_HEAD HEAD]] فاضي.`, sol: R`القايمة اللي بتفتح (الأقدم فوق):

~~~text الملف اللي بيفتح في المحرر
pick 337f8fb # wip coupon
pick fa2dad3 # wip 2
pick ebaca1f # wip 3
~~~

غيّرها لكده واحفظ:

~~~text بعد التعديل
reword 337f8fb # wip coupon
fixup fa2dad3 # wip 2
fixup ebaca1f # wip 3
~~~

[[fixup]] بيدمج ويرمي الرسالة، و [[reword]] بيفتح المحرر تاني للرسالة: اكتب [[feat: coupons table]]. (كلمة [[#]] قبل العنوان من النسخ الجديدة، وفي 2.43 العنوان على طول بعد الرقم.)

~~~text git log --oneline main..; git diff ORIG_HEAD HEAD | wc -l
c9bd20e feat: coupons table
0
~~~

**الغلط الشائع:** تحط [[squash]] بدل [[fixup]] وتسيب رسالة فيها «wip 2» و «wip 3» تدخل main. ولو عايز **كله** في واحد من غير قايمة، [[git reset --soft main]] أسرع (درس «git reset»، التمرين ٣).` },
            { lvl: 'تطبيق', t: R`صلّح: واقف على [[feature/coupon]] وعندك تعديل في [[README.md]] لسه من غير commit، و [[git rebase main]] بيرفض. حدّث الفرع من غير ما تعمل commit مؤقت ومن غير ما تكتب [[stash]] بإيدك.

جهّز الحالة (من معمل نضيف):

~~~bash
echo "<p>1</p>" >> index.html && git commit -am "feat: p"
git switch feature/coupon
echo "more" >> README.md
~~~`, done: R`الفرع فوق آخر main، والتعديل لسه [[ M README.md]] زي ما كان.`, sol: R`~~~text git rebase main
error: cannot rebase: You have unstaged changes.
error: Please commit or stash them.
~~~

rebase بيكتب فوق ملفاتك وهو بيعيد التطبيق، فبيرفض لو فيها حاجة متحفظتش.

~~~bash
git rebase --autostash main
~~~

~~~text الناتج
Created autostash: 1c1b4fc
Applied autostash.
Successfully rebased and updated refs/heads/feature/coupon.
~~~

~~~text git status -s; git log --oneline -3
 M README.md
057cf0d wip 2
87bec19 wip coupon
866d022 feat: p
~~~

عمل stash لوحده، وبعدين rebase، وبعدين رجّع التعديل. ولو عايزها دايمًا: [[git config --global rebase.autoStash true]].

**الغلط الشائع:** لو التعديل بيتعارض مع الجديد، الـ rebase بيخلص والـ stash بيفضل محفوظ وبيقولك. متكملش شغل قبل ما تشوف [[git stash list]].` },
            { lvl: 'تطبيق', t: R`صلّحت رسالة آخر commit على [[feature/coupon]] المرفوع، و [[git push --force-with-lease]] رفض بـ [[stale info]]. إيه اللي حصل، وإزاي ترفع من غير ما تمسح حاجة؟

جهّز الحالة (من معمل نضيف):

~~~bash
git switch feature/coupon && git push -u origin feature/coupon
git clone -b feature/coupon ../shop.git ../sara
echo "// sara" >> ../sara/coupon.js
git -C ../sara -c user.name=Sara -c user.email=sara@example.com commit -am "fix: sara edit"
git -C ../sara push
git commit --amend -m "feat: coupon table"
~~~`, done: R`السيرفر فيه commit سارة ورسالتك الجديدة مع بعض.`, sol: R`~~~text git push --force-with-lease
To ../shop.git
 ! [rejected]        feature/coupon -> feature/coupon (stale info)
error: failed to push some refs to '../shop.git'
~~~

[[stale info]]: آخر مكان انت **شايفه** للفرع على السيرفر مش مكانه الحقيقي. حد رفع حاجة. ده بالظبط اللي [[--force]] كان هيمسحه في سكوت. شوف جه إيه:

~~~text git fetch && git log --oneline --left-right HEAD...@{u}
From ../shop
   0a5d9be..ad21525  feature/coupon -> origin/feature/coupon
< 046ebd8 feat: coupon table
> ad21525 fix: sara edit
> 0a5d9be wip 2
~~~

[[<]] عندك بس، و [[>]] عند السيرفر بس. [[wip 2]] هي النسخة القديمة من commit بتاعك، و [[fix: sara edit]] شغل جديد لازم يفضل. هاته فوق شغلك وارفع:

~~~text git cherry-pick origin/feature/coupon
[feature/coupon c19877f] fix: sara edit
 Author: Sara <sara@example.com>
 Date: Fri Nov 20 10:02:00 2026 +0200
 1 file changed, 1 insertion(+)
~~~
~~~text git push --force-with-lease && git log --oneline -3
To ../shop.git
 + ad21525...c19877f feature/coupon -> feature/coupon (forced update)
c19877f fix: sara edit
046ebd8 feat: coupon table
34f8ec4 wip coupon
~~~

**الغلط الشائع:** بعد [[git fetch]] تعيد [[--force-with-lease]] على طول من غير ما تاخد شغل سارة. دلوقتي الـ lease **هيعدّي**، لأن fetch حدّث اللي انت شايفه، وشغلها يتمسح! [[--force-if-includes]] معاها بيقفل الباب ده: بيتأكد إن اللي على السيرفر دخل فرعك فعلًا.` },
            { lvl: 'تحدي', t: R`كنت عايز تحدّث [[feature/coupon]] من main، بس كنت واقف على **main** وكتبت [[git rebase feature/coupon]]. بص على [[git status -sb]] واشرح إيه اللي حصل لـ main، وارجع كإن محصلش حاجة. ولازم commit بتاعك المحلي [[feat: p]] ميضيعش.

جهّز الحالة (من معمل نضيف):

~~~bash
echo "<p>1</p>" >> index.html && git commit -am "feat: p"
git rebase feature/coupon         # الغلطة
~~~`, done: R`main رجعت [[ahead 1]] بس، وبنفس رقم [[feat: p]] القديم.`, sol: R`~~~text قبل: git log --oneline --graph --all -5
* 866d022 feat: p
| * 0a5d9be wip 2
| * 34f8ec4 wip coupon
|/
* ac528c3 feat: footer
* 5ed6c12 docs: how to run
~~~
~~~text git log --oneline --graph --all -5; git status -sb | head -1
* d74f025 feat: p
* 0a5d9be wip 2
* 34f8ec4 wip coupon
* ac528c3 feat: footer
* 5ed6c12 docs: how to run
## main...origin/main [ahead 3]
~~~

main بقى فيها [[wip coupon]] و [[wip 2]] اللي لسه مخلصوش، و [[feat: p]] اتكتب برقم جديد فوقهم. لو عملت push دلوقتي، شغل نص مستوي ينزل للكل. عشان كده [[ahead 3]] وانت عامل commit واحد علامة خطر.

~~~text git reset --hard ORIG_HEAD
HEAD is now at 866d022 feat: p
~~~
~~~text git log --oneline -2; git status -sb | head -1
866d022 feat: p
ac528c3 feat: footer
## main...origin/main [ahead 1]
~~~

ليه [[ORIG_HEAD]] مش [[origin/main]]؟ لأن [[origin/main]] كان هيرمي [[feat: p]] كمان. ولو عملت حاجة بعد الـ rebase و [[ORIG_HEAD]] اتغيّر، دفتر الفرع:

~~~text git reflog show main -4
866d022 main@{0}: reset: moving to ORIG_HEAD
d74f025 main@{1}: rebase (finish): refs/heads/main onto 0a5d9be3c64689b356716d3a55b090edbd6661a5
866d022 main@{2}: commit: feat: p
ac528c3 main@{3}: commit: feat: footer
~~~

[[rebase (finish)]] وتحته مكانك القديم: [["main@{2}"]] دلوقتي.

**القاعدة:** قبل [[git rebase X]] اقراها «حط **الفرع اللي أنا عليه** فوق X». ومتكتبهاش وانت على main.

وللتنضيف المتقدم: دروس «git rebase -i: رتّب واحذف وقسّم» و «git rebase --onto».` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
c() { echo "$2" > "$1"; git add .; git commit -qm "$3"; }
c a 0 base; git switch -qc f; c f 1 w1; c f 2 w2; c f 3 w3; git switch -q main; c b 1 more; git switch -q f
git rebase -q main; echo "merges: $(git rev-list --merges --count HEAD)"
echo "same content: $(git cherry ORIG_HEAD HEAD | grep -c '^-')"
printf '1s/^pick/reword/;2,3s/^pick/fixup/' > ../e.sed; GIT_SEQUENCE_EDITOR="sed -i.bak -f ../e.sed" GIT_EDITOR="sed -i.bak -e 1s/.*/feat/" git rebase -q -i main
echo "one: $(git log --format=%s main..) same files: $(git diff ORIG_HEAD HEAD | wc -l | tr -d ' ')"
echo dirty >> b; git rebase main > /dev/null 2>&1; git switch -q main; git stash -q; c b 2 again; git switch -q f; echo dirty >> f
git rebase main > /dev/null 2>&1 || echo "dirty refused"; git rebase --autostash main > /dev/null 2>&1; git status -s`, expect: [R`merges: 0`, R`same content: 3`, R`one: feat same files: 0`, R`dirty refused`, R`M f`] },
          ],
        },
        {
          cmd: "git log -S / blame",
          title: "مين كتب ده وإمتى",
          learn: R`تعرف أي سطر جه منين وليه، وإمتى نص ظهر أو اختفى من التاريخ، وتعدّي commit الفورمات اللي مغطي على السبب الحقيقي.`,
          out: R`[[git log -S]] بيطلّع commit أو اتنين بس من كل التاريخ، و [[git show]] على واحد فيهم بيوريك التعديل والسبب.`,
          desc: R`لما تلاقي سطر غريب أو bug، أول سؤال: السطر ده دخل إمتى وليه؟ [[git blame index.js]] بيعرض الملف، وقدام كل سطر رقم آخر commit عدّله ومين وإمتى. [[-L 10,20]] بيحصر الناتج في السطور من 10 لـ 20. بعدها خد الرقم واعمل عليه [[git show]] تشوف رسالة الـ commit وباقي التعديلات اللي معاه، وده اللي بيفهّمك السبب.

[[git log -S "calculateTotal"]] بيدوّر في التاريخ كله على الـ commits اللي ضافت النص ده أو شالته، حتى لو مبقاش موجود في الكود دلوقتي، و [[--oneline]] سطر لكل commit. ده أسرع طريقة تعرف إمتى فانكشن اتعملت أو اتمسحت، أو إمتى bug دخل. البحث بيفرّق بين الحروف الكابيتال والسمول.`,
          example: R`git blame index.js
git blame -L 10,20 index.js
git log -S "calculateTotal" --oneline`,
          try: "دوّر على أول commit ظهر فيه اسم فانكشن عندك.",
          deep: {
            why: "لاقيت سطر كود غريب، أو bug. مين كتبه؟ إمتى؟ وفي أنهي commit، ومع أنهي تعديلات تانية؟ عشان تفهم «ليه» اتكتب كده.",
            how: R`[[git blame file]] بيعرض الملف، وقدام كل سطر: رقم آخر commit عدّل السطر ده، ومين، وإمتى. و [[-L 10,20]] سطور معينة بس. الاسم «blame» (لوم) مضلل شوية، الفايدة الحقيقية إنك تاخد رقم الـ commit وتعمله [[git show]] فتشوف الرسالة والتعديلات اللي معاه، وتفهم السياق.

[[git log -S "text"]] بيعمل حاجة مختلفة: بيدوّر في التاريخ كله على الـ commits اللي «عدد مرات» ظهور النص ده اتغير فيها، يعني commits ضافته أو شالته. فتلاقي الـ commit اللي الفانكشن دي اتعملت فيه، أو اتمسحت فيه، حتى لو مش موجودة دلوقتي.

وده أداة قوية في الـ debugging: «الحاجة دي كانت شغالة الشهر اللي فات»، تلاقي إمتى اتغيرت.`,
            when: "كود مش فاهم سببه. bug ظهر فجأة وعايز تعرف أنهي commit جابه. VS Code فيه extension اسمها GitLens بتعرض blame جنب كل سطر.",
            mistakes: "إنك تستخدم blame تلوم حد. الهدف الفهم. وأحيانًا السطر اتعدّل في commit فورمات (مسافات بس)، فـ blame يوريك الـ commit ده، فارجع لورا منه."
          },
          teach: R`## الأول: سؤالين مختلفين

- [[git blame]]: «السطر ده **دلوقتي**، مين آخر حد عدّله وفي أنهي commit؟»
- [[git log -S]]: «النص ده، **إمتى** اتضاف أو اتشال في التاريخ كله؟» حتى لو مبقاش موجود.

اتشغّل في Git Bash على ويندوز (Git 2.56)، في repo فيه ملف [[calc.js]] اشتغل عليه اتنين (Ahmed و Sara) في ٤ commits:

~~~text git log --oneline
29dcf86 export calculateTotal
f61134c tax 15%
63856f0 add calc
9b88ac0 init
~~~

---

## ١. [[git blame index.js]]

في تجربتنا الملف اسمه [[calc.js]]:

~~~bash
git blame calc.js
~~~

~~~text الناتج
f61134c (Ahmed 2026-10-06 13:33:45 +0300 1) const tax = 0.15
63856f0 (Sara  2026-10-06 13:33:45 +0300 2) function calculateTotal(p) {
63856f0 (Sara  2026-10-06 13:33:45 +0300 3)   return p * (1 + tax)
63856f0 (Sara  2026-10-06 13:33:45 +0300 4) }
29dcf86 (Ahmed 2026-10-06 13:33:45 +0300 5) module.exports = { calculateTotal }
~~~

كل سطر من الملف قدامه:

| الحتة | معناها |
|---|---|
| [[f61134c]] | آخر commit غيّر السطر ده |
| [[Ahmed]] | مين عمل الـ commit ده |
| [[2026-10-06 13:33:45 +0300]] | إمتى، و [[+0300]] فرق التوقيت عن UTC (توقيت مصر الصيفي) |
| [[1]] | رقم السطر في الملف |
| الباقي | السطر نفسه |

لاحظ السطر الأول: Sara هي اللي كتبت الملف، بس السطر بيقول Ahmed، لأنه آخر حد **عدّله** ([[0.14]] بقت [[0.15]] في commit [[tax 15%]]). blame بيوريك آخر لمسة بس.

## ٢. [[git blame -L 10,20 index.js]]

[[-L]] من lines: من سطر لسطر. ملفنا صغير، فجرّبنا [[-L 2,3]]:

~~~text الناتج
63856f0 (Sara 2026-10-06 13:33:45 +0300 2) function calculateTotal(p) {
63856f0 (Sara 2026-10-06 13:33:45 +0300 3)   return p * (1 + tax)
~~~

والخطوة اللي بعدها دايمًا: خد الرقم واعمل [[git show]] تفهم ليه:

~~~bash
git show --stat 63856f0
~~~

~~~text الناتج
commit 63856f033694d5152bcaf6887bc0adb36b95eeb7
Author: Sara <sara@example.com>
Date:   Tue Oct 6 13:33:45 2026 +0300

    add calc

 calc.js | 3 +++
 1 file changed, 3 insertions(+)
~~~

[[--stat]] بيعرض أسماء الملفات وعدد السطور بس بدل التعديلات كاملة.

## ٣. [[git log -S "calculateTotal" --oneline]]

[[-S]] (Git بيسميها pickaxe، يعني فاس) بيدوّر على الـ commits اللي **عدد مرات** ظهور النص اتغير فيها:

~~~text الناتج
29dcf86 export calculateTotal
63856f0 add calc
~~~

- [[63856f0 add calc]]: الكلمة ظهرت لأول مرة (من ٠ لـ ١). الأقدم تحت، فده أول ظهور.
- [[29dcf86 export calculateTotal]]: ظهرت مرة تانية (من ١ لـ ٢).
- [[tax 15%]] مش ظاهر: لمس الملف بس مالمسش الكلمة.

### -S ولا -G؟

عملنا commit غيّر [[calculateTotal(p)]] لـ [[calculateTotal(price)]]. الكلمة لسه موجودة مرتين، فالعدد مااتغيرش:

~~~text git log -S "calculateTotal" --oneline
29dcf86 export calculateTotal
63856f0 add calc
~~~

~~~text git log -G "calculateTotal" --oneline
526d3f5 rename p to price
29dcf86 export calculateTotal
63856f0 add calc
~~~

[[-G]] بيطلّع أي commit غيّر **سطر فيه** الكلمة، حتى لو العدد ثابت.

> البحث بيفرّق بين الكابيتال والسمول: [[git log -S "calculatetotal"]] مطلّعش ولا commit. ضيف [[-i]] لو عايز تتجاهل الفرق.

---

## الخلاصة

| عايز | الأمر |
|---|---|
| مين آخر حد لمس كل سطر | [[git blame file]] |
| سطور معينة | [[git blame -L 10,20 file]] |
| إمتى نص اتضاف أو اتشال | [[git log -S "text" --oneline]] |
| أي commit غيّر سطر فيه النص | [[git log -G "text" --oneline]] |

الأوامر نفسها في كل الشيلات (ماعدا [[-L "/كلام/"]] في Git Bash، التمرين ٢). وبعد أي رقم تلاقيه: [[git show]]. وتاريخ function كاملة في درس «git log -L و blame -w».`,
          lines: [
            "قدام كل سطر: مين آخر حد عدّله وفي أنهي commit.",
            "نفسه للسطور من ١٠ لـ ٢٠ بس.",
            "هات الـ commits اللي ضافت أو شالت النص ده."
          ],
          sol: R`[[git log -S "calculateTotal" --oneline]] بيطلّع الـ commits اللي زوّدت أو شالت الكلمة دي بس، مش كل commit لمس الملف. أقدم واحد فيهم (الأخير في القايمة) هو اللي الفانكشن ظهرت فيه أول مرة، زي [[b51ccba add calc]].

ولو عدّلت سطر تاني في نفس الملف بعد كده، commit التعديل ده مش هيظهر، لأن عدد مرات ظهور الكلمة مااتغيرش. و [[git blame calc.js]] بيوري جنب كل سطر رقم الـ commit واسمك والتاريخ.

الغلط الشائع: [[-S]] مايطلّعش حاجة لأن الاسم مكتوب بحروف مختلفة (case-sensitive). ولو عايز كل commit غيّر سطر فيه الاسم حتى لو العدد مااتغيرش، استخدم [[-G]].`,
          ref: [
            { t: "git docs: git-blame", url: "https://git-scm.com/docs/git-blame" },
            { t: "Pro Git: Debugging with Git", url: "https://git-scm.com/book/en/v2/Git-Tools-Debugging-with-Git" },
            { t: "Pro Git: Searching", url: "https://git-scm.com/book/en/v2/Git-Tools-Searching" },
          ],
          pre: ["git/git log", "git/git diff", { to: "git/git add / commit", why: R`كل رقم بيطلع هنا هو commit هتفتحه` }],
          practice: [
            { lvl: 'سريع', t: R`في المعمل كلمة [[Math.floor]] موجودة في [[price.js]] مرتين. توقّع: [[git log --oneline -S"Math.floor"]] هيطلّع كام commit؟ و [[-S"math.floor"]] بحرف سمول؟ ولو حد بكرة نقل السطر زي ما هو لمكان تاني في نفس الملف، هيظهر في [[-S]]؟ وفي [[-G]]؟`, done: R`جاوبت على الأربعة، وجرّبت أول اتنين.`, sol: R`~~~text git log --oneline -S"Math.floor"
2559853 refactor: simpler numbers
~~~
~~~bash
git log --oneline -S"math.floor"
~~~
~~~text git log --oneline -i -S"math.floor"
2559853 refactor: simpler numbers
~~~

- الكابيتال: واحد، اللي ضافهم الاتنين مع بعض.
- السمول: ولا حاجة، لأن البحث بيفرّق بين الحروف. [[-i]] بيلغي الفرق.
- نقل السطر: **مش** هيظهر في [[-S]] (العدد قبل وبعد زي بعض)، وهيظهر في [[-G]] (فيه سطر اتشال وسطر اتضاف فيهم الكلمة).

**الغلط الشائع:** الناتج فاضي فتقول «عمره ما كان موجود». قبلها جرّب [[-i]]، وكلمة أقصر، و [[--all]] عشان الفروع التانية.` },
            { lvl: 'تطبيق', t: R`السطرين الغلط في function اسمها [[total]]. من غير ما تعدّ أرقام السطور، اعرض blame للـ function دي بس، وبعدين افتح الـ commit اللي غيّر الحساب. (في Git Bash على ويندوز جرّب كمان [[-L "/function total/,+4"]] وشوف هيحصل إيه.)`, done: R`عرفت إن سارة كتبت الـ function وعلي غيّر الحساب، وفتحت الـ commit بتاعه.`, sol: R`~~~text git blame --date=short -L :total price.js
23665d1 (Sara 2026-11-02 3) function total(items) {
2559853 (Ali  2026-11-05 4)   const sum = items.reduce((s, i) => s + Math.floor(i.price) * i.qty, 0);
2559853 (Ali  2026-11-05 5)   return Math.floor(sum) * (1 + TAX);
23665d1 (Sara 2026-11-02 6) }
23665d1 (Sara 2026-11-02 7)
~~~

[[-L :total]] معناها «من أول الـ function اللي اسمها total لحد اللي بعدها». Git بيلاقي البداية بنفس الطريقة اللي بيكتب بيها العنوان بعد [[@@]] في الـ diff.

~~~text git show 2559853
commit 2559853efe07da246cc136d1fbad6cc966c7be21
Author: Ali <ali@example.com>
Date:   Thu Nov 5 10:00:00 2026 +0200

    refactor: simpler numbers

diff --git a/price.js b/price.js
index db0cc3d..e7f3f6f 100644
--- a/price.js
+++ b/price.js
@@ -1,8 +1,8 @@
 const TAX = 0.14;

 function total(items) {
-  const sum = items.reduce((s, i) => s + i.price * i.qty, 0);
-  return sum * (1 + TAX);
+  const sum = items.reduce((s, i) => s + Math.floor(i.price) * i.qty, 0);
+  return Math.floor(sum) * (1 + TAX);
 }

 module.exports = { total };
~~~

الشكل التاني ([[/regex/,+4]]: من أول سطر فيه الكلام ده، وأربع سطور) بيشتغل على لينكس والماك، وفي Git Bash بيقع:

~~~text git blame --date=short -L "/function total/,+4" price.js
usage: git blame [<options>] [<rev-opts>] [<rev>] [--] <file>
~~~

السبب مش Git: Git Bash بيشوف كلام أوله [[/]] فيفتكره مسار لينكس، ويحوّله لمسار ويندوز قبل ما Git يستلمه. اقفل التحويل للأمر ده بس:

~~~text MSYS_NO_PATHCONV=1 git blame -s -L "/function total/,+4" price.js
23665d1 3) function total(items) {
2559853 4)   const sum = items.reduce((s, i) => s + Math.floor(i.price) * i.qty, 0);
2559853 5)   return Math.floor(sum) * (1 + TAX);
23665d1 6) }
~~~

**الغلط الشائع:** [[usage: ...]] بتخليك تراجع الفلاجات وهي صح. أي أمر في Git Bash فيه كلام بيبدأ بـ [[/]] ومش مسار، جرّبه بـ [[MSYS_NO_PATHCONV=1]].` },
            { lvl: 'تطبيق', t: R`صلّح: حد عمل commit اسمه [[style: 4 spaces]] غيّر المسافات في [[price.js]]، فـ blame بقى بيقول إنه هو اللي كتب الحساب. عدّي الـ commit ده بتلات طرق: بإيدك، وبفلاج، وبملف يشتغل للفريق كله.

جهّز الحالة (من معمل نضيف):

~~~bash
sed "s/^  /    /" price.js > t && mv t price.js
git commit -am "style: 4 spaces"
~~~`, done: R`التلات طرق بيوصلوا لـ [[2559853]].`, sol: R`~~~text git blame -s -L 3,6 price.js
23665d1 3) function total(items) {
07b928f 4)     const sum = items.reduce((s, i) => s + Math.floor(i.price) * i.qty, 0);
07b928f 5)     return Math.floor(sum) * (1 + TAX);
23665d1 6) }
~~~

بإيدك: blame من **قبل** الـ commit ده ([[^]]):

~~~text git blame -s -L 3,6 "62ccbb5^" -- price.js
23665d1 3) function total(items) {
2559853 4)   const sum = items.reduce((s, i) => s + Math.floor(i.price) * i.qty, 0);
2559853 5)   return Math.floor(sum) * (1 + TAX);
23665d1 6) }
~~~

بفلاج: [[-w]] بيتجاهل المسافات:

~~~text git blame -s -w -L 3,6 price.js
23665d1 3) function total(items) {
2559853 4)     const sum = items.reduce((s, i) => s + Math.floor(i.price) * i.qty, 0);
2559853 5)     return Math.floor(sum) * (1 + TAX);
23665d1 6) }
~~~

للفريق: ملف فيه أرقام الـ commits اللي تتعدّى، و GitHub كمان بيقراه لوحده من جذر الريبو:

~~~bash
git log -1 --format=%H >> .git-blame-ignore-revs
git config blame.ignoreRevsFile .git-blame-ignore-revs
git blame -s -L 3,6 price.js
~~~

[[-s]] بيشيل الاسم والتاريخ عشان السطر يقصر.

**الغلط الشائع:** [[-w]] بينفع للمسافات بس. لو الـ commit غيّر التنصيص أو قسم السطور (Prettier مثلًا)، الملف هو الحل. والرقم فيه لازم يبقى **كامل** ٤٠ حرف، المختصر بيطلّع [[fatal: invalid object name]].` },
            { lvl: 'تطبيق', t: R`[[price.js]] اتمسح من المشروع في commit اسمه [[chore: drop old price]]، والعميل عايز الحساب القديم. اعرف مين مسحه وإمتى وإنت فاكر اسم الـ function بس، واطبع الـ function زي ما كانت.

جهّز الحالة (من معمل نضيف):

~~~bash
git rm price.js check.js && git commit -m "chore: drop old price"
~~~`, done: R`الاسم والتاريخ ظهروا، والـ function اتطبعت من غير ما ترجّع الملف.`, sol: R`~~~text git log --oneline -S"function total"
827b933 chore: drop old price
23665d1 feat: price with tax
~~~

آخر commit (فوق) هو اللي **شالها**، وأول واحد (تحت) هو اللي ضافها. [[grep]] في الفولدر مكانش هيلاقي حاجة: هي مش موجودة دلوقتي أصلًا.

~~~text git log -1 --format="%h %an %ad %s" --date=short -S"function total"
827b933 Ali 2026-11-20 chore: drop old price
~~~

~~~text git show "827b933^:price.js" | sed -n 3,6p
function total(items) {
  const sum = items.reduce((s, i) => s + Math.floor(i.price) * i.qty, 0);
  return Math.floor(sum) * (1 + TAX);
}
~~~

[[827b933^:price.js]] = الملف ده زي ما كان **قبل** الـ commit ده. ومن غير [[^]] هيقولك الملف مش موجود.

**الغلط الشائع:** ترجّع النسخة دي وتنسى إن آخر نسخة قبل المسح هي اللي فيها [[Math.floor]] الغلط. لو عايز السليمة: [[git log --oneline -- price.js]] واختار.` },
            { lvl: 'تحدي', t: R`blame بيقولك آخر لمسة بس. اكتب [[why.sh price.js:5]]: يبدأ من السطر دلوقتي، ويطبع الـ commit اللي غيّره وشكله وقتها، وبعدين يكمّل لورا لحد أول ظهور للسطر. ويرفض الاستخدام الغلط برسالة.`, done: R`على السطر ٥ بيطبع خطوتين (علي ثم سارة)، وعلى ملف مش موجود بيطلع ٢.`, sol: R`~~~bash why.sh
#!/bin/sh
# why.sh ملف:سطر — السطر ده جه منين، وكان إيه قبلها، خطوة خطوة لحد أول ظهور
file=$__{1%:*} line=$__{1##*:} rev=HEAD
case $line in ''|*[!0-9]*) echo "الاستخدام: why.sh price.js:4" >&2; exit 2;; esac
git cat-file -e "HEAD:$file" 2>/dev/null || { echo "مش في HEAD: $file" >&2; exit 2; }
while :; do
  info=$(git blame -w -p -L "$line,$line" "$rev" -- "$file" 2>/dev/null) || break
  sha=$(echo "$info" | head -1 | cut -d' ' -f1)
  line=$(echo "$info" | head -1 | cut -d' ' -f2)          # رقمه وقت الـ commit ده
  echo "$(git log -1 --date=short --format='%h  %ad  %an  %s' "$sha")"
  echo "$info" | awk '/^\t/ { sub(/^\t/, "    "); print }'
  echo "$info" | grep -q '^previous ' || break            # مفيش قبله: الملف اتولد هنا
  old=$(git diff -U0 "$sha^" "$sha" -- "$file" | awk -v n="$line" '
    /^@@/ { split($2, a, ","); split($3, b, ","); os = -a[1]; oc = (a[2] == "" ? 1 : a[2]); ns = +b[1]; nc = (b[2] == "" ? 1 : b[2])
            if (n >= ns && n < ns + nc) { print (oc == 0 ? 0 : os + (n - ns < oc ? n - ns : oc - 1)); exit } }')
  [ "$__{old:-0}" -gt 0 ] || { echo "    ^ اتضاف هنا، مكنش له أصل"; break; }
  rev="$sha^" line=$old
done
~~~

~~~text sh ../why.sh price.js:5
2559853  2026-11-05  Ali  refactor: simpler numbers
      return Math.floor(sum) * (1 + TAX);
23665d1  2026-11-02  Sara  feat: price with tax
      return sum * (1 + TAX);
~~~
~~~text sh ../why.sh price.js:1
01e8ab9  2026-11-20  Ali  tax 15%
    const TAX = 0.15;
23665d1  2026-11-02  Sara  feat: price with tax
    const TAX = 0.14;
~~~
~~~text sh ../why.sh nope.js:3
مش في HEAD: nope.js
~~~

- **[[git blame -p]]:** ناتج للسكربتات. أول سطر فيه الرقم الكامل ورقم السطر **وقت الـ commit ده**، لأن السطر ٥ دلوقتي ممكن يكون كان ٣ زمان.
- **سطر [[previous]]:** موجود بس لو الملف كان ليه نسخة قبلها. غيابه معناه وصلنا لأول الملف.
- **الـ awk:** بيقرا [[@@ -4,2 +4,2 @@]] ويحسب السطر الجديد كان أنهي سطر قبلها. لو مكانش فيه سطور قديمة (إضافة خالصة) بيقف.
- [[-w]] عشان commits المسافات متدخلش في القصة.

**الغلط الشائع:** تعيد blame على [[sha^]] بنفس رقم السطر. لو اتضاف سطرين فوقه، هتقرا قصة سطر تاني خالص.

لو عايزها جاهزة: [[git log -L 5,5:price.js]] في درس «git log -L و blame -w».` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
c() { git add -A; git commit -qm "$1"; }
printf 'function total(a) {\n  return a;\n}\n' > p.js; c add; printf 'function total(a) {\n  return Math.floor(a);\n}\n' > p.js; c floor; sed 's/^  /    /' p.js > t; mv t p.js; c style
echo "S: $(git log --format=%s -S"Math.floor" | tr '\n' ' ')lower: [$(git log --format=%s -S"math.floor")]"
w() { git log -1 --format=%s "$(git blame -s "$@" -L 2,2 p.js | cut -d' ' -f1 | tr -d '^')"; }
echo "plain: $(w) | -w: $(w -w)"; git log -1 --format=%H > ign; echo "ignore-revs: $(w --ignore-revs-file ign)"
git blame -s -L :total p.js | wc -l | tr -d ' '; git rm -q p.js; c drop
echo "removed by: $(git log -1 --format=%s -S"function total")"; git show "$(git log -1 --format=%h -S"function total")^:p.js" | head -1`, expect: [R`S: floor lower: []`, R`plain: style | -w: floor`, R`ignore-revs: floor`, R`removed by: drop`, R`function total(a) {`] },
          ],
        },
        {
          cmd: "git bisect",
          title: "لاقي الـ commit اللي جاب الـ bug",
          learn: R`تلاقي الـ commit اللي كسر حاجة وسط ميات في كام دقيقة، بإيدك أو لوحده، وتتعامل مع commits مبتشتغلش، وتصلّح إجابة غلط من غير ما تبدأ من الأول.`,
          out: R`[[git bisect run node check.js]] بيطبع رقم الـ commit وبعده [[is the first 'bad' commit]]، و [[git bisect reset]] بيرجّعك لـ main.`,
          desc: "بتقول لـ Git commit فيه الـ bug وcommit كان سليم، وهو بيقسم اللي بينهم نصين كل مرة. في 1000 commit هتلاقيه في حوالي 10 خطوات. و [[bisect run]] بيعمل الاختبار لوحده بأي أمر بيفشل لما الـ bug يظهر. و [[reset]] يرجّعك مكانك.",
          example: R`git bisect start
git bisect bad
git bisect good v1.0.0
# جرّب النسخة اللي Git وقف عليها، وقوله good أو bad، وكرر
git bisect good
git bisect reset
# أو خلّيه يجرّب لوحده:
git bisect start HEAD v1.0.0
git bisect run npm test
git bisect reset`,
          try: "اعمل 8 commits، ودخّل غلطة في الخامس، ولاقيه بـ bisect.",
          deep: {
            why: "حاجة كانت شغالة الشهر اللي فات ودلوقتي بايظة، وفي النص 200 commit. بدل ما تجرّبهم واحد واحد، bisect بيلاقي المسئول في دقايق.",
            how: R`ده binary search: Git بيوقفك على commit في النص بالظبط، تجرّب، وتقول [[good]] أو [[bad]]. كل إجابة بتشيل نص الاحتمالات، فـ 200 commit محتاجين حوالي 8 خطوات بس.

وفي الآخر Git بيطبع «is the first bad commit» ومعاه الـ commit. تعمله [[git show]] وتفهم إيه اللي اتغير.

و [[bisect run]] بياخد أي أمر بيرجع exit code: 0 يعني good، وغيره يعني bad. فلو عندك تست بيكشف الـ bug، Git بيخلّص البحث كله لوحده.`,
            when: "bug ظهر ومش عارف إمتى دخل، و [[log -S]] مش كفاية لأن مفيش نص معين تدوّر عليه. والقضية الكاملة من الإنتاج (سكربت بيرجّع 0 و 1 و 125، و commit مبيتبنيش، وفخ السكربت اللي جوه الريبو) في تاب التشخيص، درس «git bisect لعطل في الإنتاج».",
            mistakes: "تنسى [[bisect reset]]، فتفضل واقف على commit قديم (detached HEAD). وتقول good لنسخة مجرّبتهاش كويس، فالنتيجة تطلع غلط."
          },
          teach: R`## الأول: لعبة «خمّن الرقم»

لو حد قالك «فكّرت في رقم من ١ لـ ١٠٠٠» وبيرد «أكبر» أو «أصغر»، أحسن طريقة تسأل عن النص كل مرة، فتلاقيه في ١٠ أسئلة. [[git bisect]] بيعمل نفس الحكاية على الـ commits: انت بتقوله نقطة سليمة ونقطة بايظة، وهو بيوقفك في النص، وانت تقول [[good]] أو [[bad]]. ده اسمه binary search.

اتشغّل في Git Bash على ويندوز (Git 2.56) على repo فيه ٨ commits ([[c1]] لـ [[c8]])، والـ bug دخل في [[c5]]، و [[c1]] عليه tag اسمه [[v1.0.0]]. ملف [[v.txt]] فيه رقم الـ commit عشان نعرف احنا فين.

---

## الطريقة الأولى: بإيدك

### ١. [[git bisect start]]

~~~text الناتج
status: waiting for both 'good' and 'bad' commits
~~~

ابتدينا، و Git مستني نقطتين.

### ٢. [[git bisect bad]]

من غير رقم = الـ commit اللي انت عليه دلوقتي (HEAD، يعني [[c8]]) فيه الـ bug.

~~~text الناتج
status: waiting for 'good' commit(s), 'bad' commit known
~~~

### ٣. [[git bisect good v1.0.0]]

[[v1.0.0]] كان سليم. ممكن تكتب tag أو رقم commit.

~~~text الناتج
Bisecting: 3 revisions left to test after this (roughly 2 steps)
[fb7497a6163d83edfb28401a49fbb52a008a5ee3] c4
~~~

- [[3 revisions left to test after this]]: فاضل ٣ احتمالات بعد الخطوة دي.
- [[roughly 2 steps]]: تقريبًا خطوتين كمان.
- [[[fb7497a...] c4]]: Git **نقل ملفاتك** لـ [[c4]] (نص المسافة). [[cat v.txt]] بيطبع [[4]].

دلوقتي انت بتجرّب: شغّل البرنامج أو التست.

### ٤. [[git bisect good]]

[[c4]] سليم، فالـ bug بعده:

~~~text الناتج
Bisecting: 1 revision left to test after this (roughly 1 step)
[ee6e90877b77e2e081b6e9e518248717bf982376] c6
~~~

كمّلنا: [[c6]] بايظ ([[git bisect bad]])، فنقلنا لـ [[c5]]، وبايظ كمان ([[git bisect bad]]):

~~~text الناتج
9573d92f9a938fbf459e5034d0f7c78ca4ea9a40 is the first 'bad' commit
commit 9573d92f9a938fbf459e5034d0f7c78ca4ea9a40
Author: Ahmed <ahmed@example.com>
Date:   Tue Oct 6 13:33:55 2026 +0300

    c5

 test.sh | 2 +-
 v.txt   | 2 +-
 2 files changed, 2 insertions(+), 2 deletions(-)
~~~

[[is the first 'bad' commit]]: أول commit بايظ هو [[c5]]، ومعاه الملفات اللي اتغيرت فيه. (Git الأقدم زي 2.43 بيكتبها من غير علامات التنصيص: [[is the first bad commit]].)

### ٥. [[git bisect reset]]

~~~text الناتج
Previous HEAD position was 9573d92 c5
Switched to branch 'main'
~~~

رجّعك للـ branch اللي كنت عليها. لو نسيته هتفضل واقف على commit قديم (detached HEAD).

---

## الطريقة التانية: [[git bisect run]]

### ٦. [[git bisect start HEAD v1.0.0]]

نفس الخطوات ١ و ٢ و ٣ في سطر: الأول البايظ ([[HEAD]])، وبعده السليم ([[v1.0.0]]).

### ٧. [[git bisect run npm test]]

بدل ما تقول good و bad بإيدك، بتدّيه أمر يشغّله في كل خطوة، ويحكم من الـ **exit code** (الرقم اللي أي برنامج بيرجّعه لما يخلص):

| الـ exit code | Git بيفهمه |
|---|---|
| [[0]] | good |
| [[1]] لـ [[127]] ماعدا [[125]] | bad |
| [[125]] | skip: الـ commit ده مينفعش يتجرّب |

[[npm test]] بيرجّع 0 لو التستات نجحت. في تجربتنا مفيش npm، فعملنا ملف [[test.sh]] فيه [[exit 0]] في الـ commits السليمة و [[exit 1]] في البايظة، وشغّلنا [[git bisect run sh test.sh]] ([[sh]] هو الشيل اللي بيشغّل الملف):

~~~text الناتج
Bisecting: 3 revisions left to test after this (roughly 2 steps)
[fb7497a6163d83edfb28401a49fbb52a008a5ee3] c4
running 'sh' 'test.sh'
Bisecting: 1 revision left to test after this (roughly 1 step)
[ee6e90877b77e2e081b6e9e518248717bf982376] c6
running 'sh' 'test.sh'
Bisecting: 0 revisions left to test after this (roughly 0 steps)
[9573d92f9a938fbf459e5034d0f7c78ca4ea9a40] c5
running 'sh' 'test.sh'
9573d92f9a938fbf459e5034d0f7c78ca4ea9a40 is the first 'bad' commit
...
bisect found first 'bad' commit
~~~

نفس النتيجة في ٣ تجارب لوحده. ونفس الأمر اشتغل في PowerShell 7 كمان، لأن Git for Windows بيشغّل الأمر بالـ sh بتاعه.

### ٨. [[git bisect reset]]

زي فوق: ارجع مكانك.

---

## لما الطريق ميبقاش سهل: [[skip]] و [[log]] و [[replay]]

| الأمر | إمتى | بيعمل إيه |
|---|---|---|
| [[git bisect skip]] | النسخة اللي وقفت عليها مبتشتغلش أصلًا، فمش عارف تحكم | يسيبها ويختار commit قريب منها. وفي [[run]] نفس المعنى برقم الخروج [[125]] |
| [[git bisect log]] | شكّيت في إجابة، أو عايز توري حد إزاي وصلت | يطبع كل good و bad و skip قلتها، بالترتيب |
| [[git bisect replay FILE]] | صلّحت سطر في اللوج المحفوظ | يعيد الخطوات اللي في الملف ويكمّل من عندها |
| [[git bisect visualize --oneline]] | فاضل إيه؟ | الـ commits اللي لسه في الشك |

اللوج على ريبو المعمل بعد [[run]]:

~~~text git bisect log
# bad: [ac528c3bf8f3022e132df71eb0e923a3ab12fb6f] feat: footer
# good: [bae997cf45dc6668f9086833a5097d913970dc2b] test: check the total
git bisect start 'main' 'v1.0.0'
# bad: [2559853efe07da246cc136d1fbad6cc966c7be21] refactor: simpler numbers
git bisect bad 2559853efe07da246cc136d1fbad6cc966c7be21
# good: [c87474bcdbb74f0de95d0a28020a01670049d44a] feat: empty cart
git bisect good c87474bcdbb74f0de95d0a28020a01670049d44a
# first 'bad' commit: [2559853efe07da246cc136d1fbad6cc966c7be21] refactor: simpler numbers
~~~

السطور اللي بتبدأ بـ [[#]] شرح، والباقي أوامر بجد. عشان كده ينفع يتعاد بـ [[replay]]. ولو الـ [[skip]] غطّى على المسئول نفسه، Git مش بيخمّن وبيقول [[There are only 'skip'ped commits left to test]] ومعاها قايمة المشتبه فيهم (التمرين ٤).

---

## ليه خطوات قليلة كده؟

كل إجابة بتقسم الاحتمالات نصين:

| عدد الـ commits | خطوات تقريبًا |
|---|---|
| 8 | 3 |
| 200 | 8 |
| 1000 | 10 |

## الخلاصة

- [[start]] وبعدين [[bad]] و [[good]] بنقطتين، وبعدين تجرّب وتقول good أو bad لحد ما يقولك [[first 'bad' commit]].
- [[bisect run]] لو عندك أمر بيرجّع 0 للسليم.
- دايمًا [[git bisect reset]] في الآخر.`,
          lines: [
            "ابدأ جلسة بحث جديدة: Git بيسجّل مكانك الحالي عشان يرجّعك له، ويستنى منك نقطة بايظة ونقطة سليمة.",
            "النسخة الحالية فيها الـ bug.",
            "النسخة v1.0.0 كانت سليمة. Git هينقلك لـ commit في النص.",
            "النسخة دي سليمة، فالـ bug بعدها. Git ينقلك للنص اللي بعده.",
            "خلصت: ارجع للـ branch اللي كنت عليها.",
            "ابدأ من تاني، والسيئ HEAD والسليم v1.0.0 في سطر واحد.",
            "خلّي Git يشغّل الاختبار على كل خطوة لوحده: لو نجح يبقى good، ولو فشل يبقى bad.",
            "اقفل جلسة البحث وارجع للـ branch اللي كنت عليها، وإلا هتفضل واقف على commit قديم."
          ],
          sol: R`[[git bisect start HEAD v1.0.0]] و [[git bisect run]] بيجرّب نص المسافة كل مرة، ولـ 8 commits بيوصل في حوالي ٣ خطوات. وفي الآخر بيطبع:

[[cfd341e... is the first bad commit]] وتحته تفاصيل commit رقم 5 ([[c5]]) والملفات اللي اتغيرت فيه، و [[bisect found first bad commit]].

[[git bisect reset]] بيرجّعك للـ branch بتاعك ([[Switched to branch 'main']]). الغلط الشائع: تحدد good على commit فيه الـ bug أصلًا، فيطلّعلك commit غلط. واختبار [[bisect run]] لازم يرجع 0 للسليم وأي رقم من 1 لـ 127 للمكسور (ماعدا 125 اللي معناها skip).`,
          solCode: R`git init bis && cd bis
for i in 1 2 3 4 5 6 7 8; do
  if [ $i -ge 5 ]; then echo "exit 1" > test.sh; else echo "exit 0" > test.sh; fi
  echo $i > v.txt; git add .; git commit -m "c$i"
  [ $i = 1 ] && git tag v1.0.0
done
git bisect start HEAD v1.0.0
git bisect run sh test.sh
git bisect reset`,
          ref: [
            { t: "git docs: git-bisect", url: "https://git-scm.com/docs/git-bisect" },
            { t: "Pro Git: Debugging with Git (Binary Search)", url: "https://git-scm.com/book/en/v2/Git-Tools-Debugging-with-Git" },
          ],
          pre: ["git/git log", { to: "git/git switch / branch", why: R`bisect بينقلك لـ commits قديمة ويرجّعك` }, { to: "git/git revert", why: R`اللي هتعمله بعد ما تلاقي المسئول` }],
          practice: [
            { lvl: 'سريع', t: R`من غير تشغيل: بين [[v1.0.0]] و main أربع commits. (١) أول واحد Git هيوقفك عليه أنهي تقريبًا؟ (٢) محتاج كام تجربة في أسوأ حالة؟ (٣) ولو كانوا ٥٠٠؟ (٤) لو الـ commit اللي وقفت عليه مبيشتغلش أصلًا، تقول good ولا bad؟`, done: R`أربع إجابات، وبعدين [[git bisect start main v1.0.0]] أكّد أول اتنين.`, sol: R`~~~text git log --oneline v1.0.0..main
ac528c3 feat: footer
5ed6c12 docs: how to run
2559853 refactor: simpler numbers
c87474b feat: empty cart
~~~
~~~text git bisect start main v1.0.0
Bisecting: 1 revision left to test after this (roughly 1 step)
[2559853efe07da246cc136d1fbad6cc966c7be21] refactor: simpler numbers
~~~

1. اللي في النص: [[2559853]].
2. اتنين: النص، وبعدين واحد من الباقي. [[roughly 1 step]] يعني خطوة كمان بعد دي.
3. حوالي ٩، لأن ٢ أس ٩ = ٥١٢.
4. **ولا واحدة.** [[git bisect skip]]: «مقدرش أحكم». لو قلت bad هتتهم commit بريء، والنتيجة تطلع غلط.

**الغلط الشائع:** الترتيب في [[start]]: **البايظ الأول** وبعده السليم. لو عكستهم Git بيقف ويقول [[Maybe you mistook 'good' and 'bad' revs?]].

متنساش [[git bisect reset]].` },
            { lvl: 'تطبيق', t: R`[[node check.js]] كان [[ok]] في [[v1.0.0]] ودلوقتي [[FAIL]]. خلّي Git يلاقي المسئول لوحده، وافتح الـ commit، وقول بجملة ليه الحساب غلط.`, done: R`النتيجة [[2559853]]، ورجعت على main، وجملتك فيها كلمة «كسور» أو «قروش».`, sol: R`~~~text git bisect start main v1.0.0
Bisecting: 1 revision left to test after this (roughly 1 step)
[2559853efe07da246cc136d1fbad6cc966c7be21] refactor: simpler numbers
~~~
~~~text git bisect run node check.js
running 'node' 'check.js'
FAIL total = 22.80
Bisecting: 0 revisions left to test after this (roughly 0 steps)
[c87474bcdbb74f0de95d0a28020a01670049d44a] feat: empty cart
running 'node' 'check.js'
ok total = 23.94
2559853efe07da246cc136d1fbad6cc966c7be21 is the first 'bad' commit
commit 2559853efe07da246cc136d1fbad6cc966c7be21
Author: Ali <ali@example.com>
Date:   Thu Nov 5 10:00:00 2026 +0200

    refactor: simpler numbers

 price.js | 4 ++--
 1 file changed, 2 insertions(+), 2 deletions(-)
bisect found first 'bad' commit
~~~
~~~text git bisect reset
Previous HEAD position was c87474b feat: empty cart
Switched to branch 'main'
Your branch is up to date with 'origin/main'.
~~~

[[node check.js]] بيطلع بـ [[0]] لو سليم و [[1]] لو غلط، وده كل اللي [[run]] محتاجه. تجربتين بس من أربع commits.

بعدها [[git show 2559853]]: الـ refactor حط [[Math.floor]] على السعر وعلى المجموع، فكل الكسور اترمت: 10.50 بقت 10.

الخطوة الجاية [[git revert --no-edit 2559853]] (درس «git revert»).

**الغلط الشائع:** أمر بيطبع FAIL بس بيطلع بـ [[0]]. bisect مبيقراش الكلام، بيقرا رقم الخروج. جرّب قبلها: [[node check.js; echo $?]].` },
            { lvl: 'تطبيق', t: R`صلّح: ماشي بإيدك، والنسخة [[2559853]] قالت [[FAIL]] وانت كتبت [[git bisect good]] من السرعة. كمّلت، و Git اتهم [[docs: how to run]] اللي غيّر [[README.md]] بس! صلّح الإجابة الغلط من غير ما تعيد كل التجارب.`, done: R`بعد إعادة التشغيل والخطوة الفاضلة، النتيجة [[2559853]].`, sol: R`~~~text node check.js; git bisect bad
FAIL total = 22.80
5ed6c124aa2f164b8db30381fe4a6aa05a1e25ac is the first 'bad' commit
commit 5ed6c124aa2f164b8db30381fe4a6aa05a1e25ac
Author: Sara <sara@example.com>
Date:   Fri Nov 6 10:00:00 2026 +0200

    docs: how to run

 README.md | 2 ++
 1 file changed, 2 insertions(+)
~~~

علامة إن فيه إجابة غلط: commit في ملف توثيق مستحيل يغيّر حساب. [[git bisect log]] بيطبع كل اللي قلته:

~~~text git bisect log > ../bisect.log; git bisect reset; cat ../bisect.log
Previous HEAD position was 5ed6c12 docs: how to run
Switched to branch 'main'
Your branch is up to date with 'origin/main'.
# bad: [ac528c3bf8f3022e132df71eb0e923a3ab12fb6f] feat: footer
# good: [bae997cf45dc6668f9086833a5097d913970dc2b] test: check the total
git bisect start 'main' 'v1.0.0'
# good: [2559853efe07da246cc136d1fbad6cc966c7be21] refactor: simpler numbers
git bisect good 2559853efe07da246cc136d1fbad6cc966c7be21
# bad: [5ed6c124aa2f164b8db30381fe4a6aa05a1e25ac] docs: how to run
git bisect bad 5ed6c124aa2f164b8db30381fe4a6aa05a1e25ac
# first 'bad' commit: [5ed6c124aa2f164b8db30381fe4a6aa05a1e25ac] docs: how to run
~~~

امسح من أول السطر الغلط لآخر الملف (كل اللي بعده اتبنى عليه)، واكتب الصح:

~~~text fixed.log
git bisect start 'main' 'v1.0.0'
git bisect bad 2559853
~~~

~~~text git bisect replay ../fixed.log
Bisecting: 1 revision left to test after this (roughly 1 step)
[2559853efe07da246cc136d1fbad6cc966c7be21] refactor: simpler numbers
Bisecting: 0 revisions left to test after this (roughly 0 steps)
[c87474bcdbb74f0de95d0a28020a01670049d44a] feat: empty cart
~~~

[[replay]] بيعيد الخطوات دي كلها في لحظة ويوقفك على التجربة الجاية:

~~~text node check.js; git bisect good
ok total = 23.94
2559853efe07da246cc136d1fbad6cc966c7be21 is the first 'bad' commit
commit 2559853efe07da246cc136d1fbad6cc966c7be21
Author: Ali <ali@example.com>
Date:   Thu Nov 5 10:00:00 2026 +0200

    refactor: simpler numbers

 price.js | 4 ++--
 1 file changed, 2 insertions(+), 2 deletions(-)
~~~

وبعدين [[git bisect reset]].

**الغلط الشائع:** تصلّح السطر الغلط وتسيب اللي بعده. الإجابات اللي بعده صح لوحدها، بس كانت على commits اتختارت من طريق غلط، فممكن تتعارض. امسحها وسيب Git يختار.` },
            { lvl: 'تطبيق', t: R`في تاريخ فيه commits نص مستوية ([[wip: half edit]] و [[wip: more]] فيهم سطر [[oops(]] فـ node بيقع). المشي بإيدك: وقفت على واحد منهم تعمل إيه؟ وبعدين اكتب [[try.sh]] يخلّي [[bisect run]] يعدّيهم لوحده.

جهّز الحالة (من معمل نضيف):

~~~bash
cp price.js ../bad.js                                 # النسخة الغلط
git reset --hard c87474b                              # آخر commit سليم
echo "oops(" >> price.js && git commit -am "wip: half edit"
cp ../bad.js price.js && echo "oops(" >> price.js && git commit -am "wip: more"
cp ../bad.js price.js && git commit -am "refactor: done"
for i in 1 2 3; do echo >> README.md; git commit -qam "docs: line $i"; done
~~~`, done: R`[[run]] خلص، وقالك المسئول واحد من تلاتة بالاسم، وعرفت ليه مش واحد.`, sol: R`~~~text git log --oneline v1.0.0..
40a1fbf docs: line 3
bc5bb6a docs: line 2
701c8db docs: line
3675913 refactor: done
3a528d8 wip: more
c20cc18 wip: half edit
c87474b feat: empty cart
~~~

بإيدك:

~~~text git bisect start HEAD v1.0.0; node check.js 2>&1 | grep Error
Bisecting: 3 revisions left to test after this (roughly 2 steps)
[3a528d849ff1c78f789983076792cb9f688d4455] wip: more
SyntaxError: Unexpected end of input
~~~
~~~text git bisect skip
Bisecting: 2 revisions left to test after this (roughly 2 steps)
[36759132587a7adb64030edfdeb5c5cd5837a988] refactor: done
~~~

[[SyntaxError]] مش [[FAIL]]: الاختبار مشتغلش أصلًا، فمفيش حكم. [[skip]] بياخدك لـ commit قريب.

لوحده، رقم الخروج [[125]] معناه skip:

~~~bash try.sh
#!/bin/sh
# try.sh: 125 لو الكود مبيشتغلش أصلًا، وإلا نتيجة الاختبار
node --check price.js 2> /dev/null || exit 125
node check.js
~~~

~~~text git bisect start HEAD v1.0.0 > /dev/null; git bisect run sh ../try.sh
running 'sh' '../try.sh'
Bisecting: 2 revisions left to test after this (roughly 2 steps)
[36759132587a7adb64030edfdeb5c5cd5837a988] refactor: done
running 'sh' '../try.sh'
FAIL total = 22.80
Bisecting: 1 revision left to test after this (roughly 1 step)
[c20cc18c41e083a4f7d7509cbf5c39b7f58e2847] wip: half edit
running 'sh' '../try.sh'
Bisecting: 1 revision left to test after this (roughly 1 step)
[c87474bcdbb74f0de95d0a28020a01670049d44a] feat: empty cart
running 'sh' '../try.sh'
ok total = 23.94
There are only 'skip'ped commits left to test.
The first 'bad' commit could be any of:
3a528d849ff1c78f789983076792cb9f688d4455
c20cc18c41e083a4f7d7509cbf5c39b7f58e2847
36759132587a7adb64030edfdeb5c5cd5837a988
We cannot bisect more!
error: bisect run cannot continue any more
~~~

تلات احتمالات مش واحد: [[c87474b]] سليم و [[3675913]] بايظ، والاتنين اللي بينهم مبيتجرّبوش. Git مش هيخمّن. افتح التلاتة بـ [[git show]]: الحساب اتغيّر في [[wip: more]]. وده سبب عملي لقاعدة «كل commit يشتغل لوحده».

وكل حاجة متسجلة، ومنها اللي اتعدّى:

~~~text git bisect log
# bad: [40a1fbfe2e800b8948a967855e39607229698655] docs: line 3
# good: [bae997cf45dc6668f9086833a5097d913970dc2b] test: check the total
git bisect start 'HEAD' 'v1.0.0'
# skip: [3a528d849ff1c78f789983076792cb9f688d4455] wip: more
git bisect skip 3a528d849ff1c78f789983076792cb9f688d4455
# bad: [36759132587a7adb64030edfdeb5c5cd5837a988] refactor: done
git bisect bad 36759132587a7adb64030edfdeb5c5cd5837a988
# skip: [c20cc18c41e083a4f7d7509cbf5c39b7f58e2847] wip: half edit
git bisect skip c20cc18c41e083a4f7d7509cbf5c39b7f58e2847
# good: [c87474bcdbb74f0de95d0a28020a01670049d44a] feat: empty cart
git bisect good c87474bcdbb74f0de95d0a28020a01670049d44a
# only skipped commits left to test
# possible first 'bad' commit: [36759132587a7adb64030edfdeb5c5cd5837a988] refactor: done
# possible first 'bad' commit: [3a528d849ff1c78f789983076792cb9f688d4455] wip: more
# possible first 'bad' commit: [c20cc18c41e083a4f7d7509cbf5c39b7f58e2847] wip: half edit
~~~

**الغلط الشائع:** [[npm test]] على طول في [[run]]. لو الـ build نفسه وقع بيرجّع [[1]]، يعني bad، وتتهم commit بريء. افصل «مبيشتغلش» ([[125]]) عن «شغال وغلط» ([[1]]).` },
            { lvl: 'تحدي', t: R`bisect مش للـ bugs بس: ده بيلاقي **أي لحظة تغيير**. لاقي أول commit بقى فيه [[README.md]] ١٥ بايت أو أكتر. ومتستخدمش good و bad، لأن مفيش حاجة «بايظة»: سمّيهم [[small]] و [[big]].`, done: R`النتيجة [[5ed6c12]] والرسالة بتقول [[is the first 'big' commit]].`, sol: R`~~~bash size.sh
#!/bin/sh
# size.sh: 0 لو README أصغر من 15 بايت
[ "$(wc -c < README.md)" -lt 15 ]
~~~

~~~text git bisect start --term-old=small --term-new=big; git bisect small v1.0.0; git bisect big main
status: waiting for both 'small' and 'big' commits
status: waiting for 'big' commit, 1 'small' commit known
Bisecting: 1 revision left to test after this (roughly 1 step)
[2559853efe07da246cc136d1fbad6cc966c7be21] refactor: simpler numbers
~~~
~~~text git bisect run sh ../size.sh
running 'sh' '../size.sh'
Bisecting: 0 revisions left to test after this (roughly 0 steps)
[5ed6c124aa2f164b8db30381fe4a6aa05a1e25ac] docs: how to run
running 'sh' '../size.sh'
5ed6c124aa2f164b8db30381fe4a6aa05a1e25ac is the first 'big' commit
commit 5ed6c124aa2f164b8db30381fe4a6aa05a1e25ac
Author: Sara <sara@example.com>
Date:   Fri Nov 6 10:00:00 2026 +0200

    docs: how to run

 README.md | 2 ++
 1 file changed, 2 insertions(+)
bisect found first 'big' commit
~~~
~~~text git bisect reset
Previous HEAD position was 5ed6c12 docs: how to run
Switched to branch 'main'
Your branch is up to date with 'origin/main'.
~~~

[[--term-old]] اسم الحالة القديمة و [[--term-new]] اسم الجديدة، وبعدها الأسامي دي بتبقى أوامر: [[git bisect small]]. و [[run]] لسه بنفس الأرقام: [[0]] = القديمة.

نفس الطريقة لـ: إمتى الـ bundle عدّى ٥٠٠ كيلو؟ إمتى الاختبار بقى بياخد أكتر من ثانيتين؟ وإمتى bug **اتصلح**؟ (بـ [[broken]] و [[fixed]]، وده اللي بيلخبط جدًا لو استخدمت good و bad بالعكس).

**الغلط الشائع:** تكتب [[git bisect good]] بعد ما اخترت أساميك: [[Invalid command: you're currently in a big/small bisect]]. لو نسيتهم: [[git bisect terms]].

والقضية الكاملة من الإنتاج في تاب الـ diag. والمشروع المتوسط [[hunt.sh]] تحت بيعمل كل ده من غير ما يلمس شغلك.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
c() { echo "$1 $2" > v; git add .; git commit -qm "$2"; }
c ok c1; git tag good; c ok c2; c broken w1; c broken w2; c bad c3; c bad c4; c bad c5
printf 'grep -q broken v && exit 125\ngrep -q ok v\n' > ../try.sh
git bisect start HEAD good > /dev/null; git bisect run sh ../try.sh > ../out 2>&1; echo "rc=$?"; echo "suspects=$(grep -c '^[0-9a-f]\{40\}$' ../out) skipped=$(git bisect log | grep -c '^git bisect skip')"
git bisect log | grep -v '^#' | sed '$d' > ../l; git bisect reset > /dev/null 2>&1; git bisect replay ../l > /dev/null 2>&1 && echo "replayed"; git bisect reset > /dev/null 2>&1
git bisect start --term-old=small --term-new=big > /dev/null; git bisect small good > /dev/null; git bisect big c9 2> /dev/null; git bisect big HEAD > /dev/null
git bisect run sh -c 'grep -qE "ok|broken" v' > ../o2 2>&1; grep -q "is the first '*big'* commit" ../o2 && echo "first big: $(git log -1 --format=%s refs/bisect/big)"; git bisect reset > /dev/null 2>&1; git branch --show-current`, expect: [R`rc=2`, R`suspects=3 skipped=2`, R`replayed`, R`first big: c3`, R`main`] },
          ],
        },
        {
          cmd: "git tag / cherry-pick",
          title: "نسخ وتصليحات سريعة",
          learn: R`تعلّم كل نسخة بتنزل باسم ثابت وترفعه، وتصلّح tag غلط قبل ما حد يشوفه، وتنقل إصلاح واحد لفرع تاني من غير باقي الشغل، وتنزّل hotfix لنسخة قديمة.`,
          out: R`[[git describe]] بيطبع [[v1.1.1]]، و [[git push origin v1.1.1]] بيقول [[[new tag]]]، والإصلاح على main برقم جديد.`,
          desc: "[[tag]] بيعلّم commit كنسخة (v1.0.0)، و [[-a]] بيعمله برسالة ومين عمله وإمتى، ودي اللي تعلّم بيها كل نسخة قبل الديبلوي. و [[cherry-pick]] بياخد commit واحد بعينه من branch تانية، زي تصليح عاجل محتاجه على main دلوقتي.",
          example: R`git tag -a v1.0.0 -m "Release v1.0.0"
git push origin --tags
git cherry-pick a1b2c3d`,
          try: "اعمل tag لآخر commit وارفعه.",
          deep: {
            why: "[[tag]]: تعلّم نسخة مهمة (v1.0.0 اللي نزلت للعملاء) عشان ترجعلها بسهولة. و [[cherry-pick]]: محتاج تصليح واحد من branch تانية دلوقتي، من غير باقي شغلها.",
            how: R`الـ tag زي الـ branch: اسم بيشاور على commit. الفرق إن الـ branch بتتحرك لقدام مع كل commit جديد، والـ tag ثابت للأبد على نفس الـ commit. فـ [[v1.0.0]] دايمًا بتشاور على نفس النسخة.

وفيه نوعين: [[git tag v1.0.0]] لوحده «lightweight»، مجرد اسم. و [[git tag -a v1.0.0 -m "..."]] «annotated»: object في Git فيه رسالة ومين عمله وإمتى، و [[git show v1.0.0]] بيعرضهم. للنسخ اللي بتنزل استخدم [[-a]]، و [[git describe]] وأدوات الـ release بتعتمد عليه.

والـ tags مش بتترفع مع [[git push]] العادي، محتاجة [[--tags]]. وعلى GitHub بتقدر تعمل منها «Release».

[[cherry-pick hash]] بياخد التعديلات اللي في commit واحد بس، ويطبّقها كـ commit جديد على الـ branch اللي انت عليها. مثال: صلّحت bug في feature branch لسه مخلصتش، والتصليح محتاجه في الإنتاج دلوقتي. تروح main، وتعمل cherry-pick للتصليح بس.`,
            when: "tag مع كل نسخة بتنزل. cherry-pick لإصلاحات عاجلة (hotfix).",
            mistakes: "استخدام cherry-pick بدل merge بشكل متكرر، فنفس التعديلات تبقى موجودة بأرقام مختلفة في branches مختلفة، وده بيعمل conflicts بعدين."
          },
          teach: R`## الأول: أمرين ملهمش علاقة ببعض غير إنهم بيتعاملوا مع commit واحد

- [[git tag]]: يحط **اسم ثابت** على commit (زي [[v1.0.0]])، عشان ترجعله بالاسم.
- [[git cherry-pick]]: ياخد **تعديلات commit واحد** من أي branch ويطبّقها هنا.

اتشغّل في Git Bash على ويندوز (Git 2.56)، مع remote تجريبي (bare repo على نفس الجهاز) مكان GitHub.

---

## ١. [[git tag -a v1.0.0 -m "Release v1.0.0"]]

| الحتة | معناها |
|---|---|
| [[tag]] | اعمل tag على الـ commit الحالي (HEAD) |
| [[-a]] | annotated: tag كامل فيه اسمك والتاريخ ورسالة |
| [[v1.0.0]] | اسم الـ tag. [[v]] من version، والأرقام major.minor.patch |
| [[-m "..."]] | رسالة الـ tag |

الأمر مش بيطبع حاجة. نتأكد:

~~~bash
git tag
git show v1.0.0
~~~

~~~text الناتج
v1.0.0
tag v1.0.0
Tagger: Ahmed <ahmed@example.com>
Date:   Tue Oct 6 13:34:04 2026 +0300

Release v1.0.0

commit 013226dd7447bcfc69f52d14c620540af49a411d
Author: Ahmed <ahmed@example.com>
...
~~~

[[git tag]] لوحده بيعرض كل الـ tags. و [[git show]] بيبدأ ببيانات الـ tag نفسه ([[Tagger]] مين عمله، والرسالة)، وبعدين الـ commit اللي بيشاور عليه.

### annotated ولا lightweight؟

~~~bash
git cat-file -t v1.0.0
git tag light
git cat-file -t light
~~~

~~~text الناتج
tag
commit
~~~

[[git cat-file -t]] بيقولك نوع الحاجة جوه Git ([[-t]] من type). [[v1.0.0]] بتاع [[-a]] object مستقل نوعه [[tag]]. أما [[git tag light]] من غير [[-a]] فده مجرد اسم بيشاور على الـ commit على طول، مفيهوش رسالة ولا مين عمله. للنسخ اللي بتنزل استخدم [[-a]]، و [[git describe]] من غير فلاجات بيشوف الـ annotated بس:

~~~text git describe
v1.0.0
~~~

## ٢. [[git push origin --tags]]

[[git push]] العادي مش بيرفع tags. [[--tags]] بيرفعهم كلهم:

~~~text الناتج
To .../origin.git
 * [new tag]         v1.0.0 -> v1.0.0
~~~

[[[new tag]]] يعني اتعمل على الـ remote. ولو عايز واحد بس: [[git push origin v1.0.0]].

ولو جربت تعمل نفس الاسم تاني:

~~~text الناتج
fatal: tag 'v1.0.0' already exists
~~~

## ٣. [[git cherry-pick a1b2c3d]]

على branch اسمها [[feature/cart]] عملنا commitين: [[wip cart]] (شغل لسه مخلصش) و [[fix: price rounding]] (تصليح محتاجينه على main دلوقتي):

~~~text git log --oneline
27c574d fix: price rounding
7acd339 wip cart
013226d init
~~~

نروح main وناخد التصليح بس:

~~~bash
git switch main
git cherry-pick 27c574d
~~~

~~~text الناتج
[main 3d79113] fix: price rounding
 Date: Tue Oct 6 13:34:05 2026 +0300
 1 file changed, 1 insertion(+)
 create mode 100644 fix.js
~~~

~~~text git log --oneline و ls
3d79113 fix: price rounding
013226d init
README.md
fix.js
~~~

- التصليح دخل main بنفس الرسالة، بس برقم **جديد** ([[3d79113]] مش [[27c574d]])، لأن الأب اتغير.
- [[wip.js]] مش موجود: [[wip cart]] مادخلش.

> لو التعديل بيلمس سطور اتغيرت في main، cherry-pick بيوقف بـ conflict زي الـ merge: صلّح، و [[git add]]، و [[git cherry-pick --continue]]، أو [[--abort]].

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[git tag -a v1.0.0 -m "..."]] | اسم ثابت برسالة على الـ commit الحالي |
| [[git push origin --tags]] | ارفع الـ tags (مش بتترفع لوحدها) |
| [[git cherry-pick hash]] | انسخ تعديلات commit واحد هنا كـ commit جديد |

الأوامر نفسها في كل الشيلات. وبعد كده: كذا commit مرة واحدة في درس «git cherry-pick -x و -n و A..B»، وترتيب الـ tags ومسحها في «git tag -l و -d و --sort و describe».`,
          lines: [
            "علّم الـ commit الحالي بنسخة v1.0.0، برسالة ([[-a]] annotated و [[-m]] الرسالة).",
            "ارفع الـ tags لـ GitHub (مش بتترفع لوحدها).",
            "خد commit واحد بس من أي branch وطبّقه هنا."
          ],
          sol: R`[[git tag]] بيوري [[v1.0.0]] في القايمة، و [[git show v1.0.0]] بيبدأ بـ [[tag v1.0.0]] و [[Tagger:]] و [[Release v1.0.0]] وبعدين الـ commit. ده لأن [[-a]] بيعمل annotated tag فيه اسمك وتاريخ ورسالة.

[[git push origin --tags]] بيطبع [[* [new tag] v1.0.0 -> v1.0.0]]، والـ tag بيظهر في GitHub تحت Tags وتقدر تعمل منه Release.

الغلط الشائع: [[git push]] العادي لوحده مش بيرفع الـ tags، فتلاقيها مش على GitHub. ولو قال [[tag 'v1.0.0' already exists]] يبقى الاسم مستخدم؛ متمسحش tag اترفع وناس نزّلته، اعمل واحد برقم أكبر.`,
          ref: [
            { t: "git docs: git-tag", url: "https://git-scm.com/docs/git-tag" },
            { t: "git docs: git-cherry-pick", url: "https://git-scm.com/docs/git-cherry-pick" },
            { t: "Pro Git: Tagging", url: "https://git-scm.com/book/en/v2/Git-Basics-Tagging" },
            { t: "Semantic Versioning", url: "https://semver.org/" },
          ],
          pre: ["git/git log", "git/git switch / branch", "git/git remote / push / pull"],
          practice: [
            { lvl: 'سريع', t: R`main في المعمل قدام [[v1.0.0]] (annotated) بأربع commits. شغّل [[git tag light]] على HEAD، وتوقّع: [[git describe]] هيطبع إيه؟ و [[git describe --tags]]؟ ونوع كل tag إيه في [[git cat-file -t]]؟`, done: R`عرفت تفسّر [[v1.0.0-4-gac528c3]] حتة حتة.`, sol: R`~~~text git tag light; git cat-file -t light; git cat-file -t v1.0.0
commit
tag
~~~
~~~text git describe
v1.0.0-4-gac528c3
~~~
~~~text git describe --tags
light
~~~

[[describe]] العادي بيشوف الـ **annotated** بس، فعدّى [[light]] وراح لـ [[v1.0.0]]:

- [[v1.0.0]]: أقرب tag ورا مكانك.
- [[4]]: بعده بكام commit.
- [[gac528c3]]: حرف [[g]] (من git) وبعده رقم الـ commit.

مفيد كرقم build: «النسخة اللي على السيرفر هي أربع commits بعد 1.0.0».

**الغلط الشائع:** سكربت نشر بـ [[git describe]] وفريق بيعمل tags من غير [[-a]]، فالرقم بيفضل قديم. يا إما [[-a]] دايمًا، يا إما [[--tags]].` },
            { lvl: 'تطبيق', t: R`نزّلتوا نسخة يوم ٤ نوفمبر من الـ commit [[feat: empty cart]] ونسيتوا الـ tag. اعمل [[v1.1.0]] على الـ commit ده **دلوقتي**، وارفعه هو بس، واتأكد من السيرفر نفسه.`, done: R`[[git ls-remote --tags origin]] فيه [[v1.1.0]] وبيشاور على [[c87474b]].`, sol: R`~~~bash
git tag -a v1.1.0 c87474b -m "Release v1.1.0: cart"
~~~
~~~text git log --oneline --decorate -4 c87474b
c87474b (tag: v1.1.0) feat: empty cart
bae997c (tag: v1.0.0) test: check the total
23665d1 feat: price with tax
2271071 init: shop page
~~~
~~~text git push origin v1.1.0
To ../shop.git
 * [new tag]         v1.1.0 -> v1.1.0
~~~
~~~text git ls-remote --tags origin
7adf200ebbb3e49bf257cf914c6825663a3ec27d	refs/tags/v1.0.0
bae997cf45dc6668f9086833a5097d913970dc2b	refs/tags/v1.0.0^{}
0d030ac8499972aaa828c162e9ced46691406525	refs/tags/v1.1.0
c87474bcdbb74f0de95d0a28020a01670049d44a	refs/tags/v1.1.0^{}
~~~

آخر argument في [[git tag]] هو الـ commit. من غيره بيبقى HEAD، فكنت هتعلّم نسخة غلط. وعلى السيرفر كل annotated tag ليه سطرين: الـ object بتاعه، و [[^{}]] الـ commit اللي جواه.

تاريخ الـ tag نفسه:

~~~text git for-each-ref --format="%(refname:short) tagged ... commit ..." refs/tags
v1.0.0  tagged 2026-11-03  commit 2026-11-03
v1.1.0  tagged 2026-11-20  commit 2026-11-04
~~~

الـ tag اتعمل النهارده على commit قديم، وده صادق. ولو محتاج التاريخ القديم على الـ tag: [[GIT_COMMITTER_DATE="2026-11-04 12:00"]] قبل الأمر.

**الغلط الشائع:** [[git push --tags]] بيرفع **كل** الـ tags اللي عندك، ومنها اللي جرّبت بيها. ارفع بالاسم.` },
            { lvl: 'تطبيق', t: R`صلّح: عملت [[v1.2.0]] على commit غلط ([[HEAD~1]]) ولسه مرفعتوش. انقله. وبعدين جرّب تنقل [[v1.1.0]] اللي **مرفوع** وشوف السيرفر هيقول إيه، وقرّر الحل الصح.

جهّز الحالة (من معمل نضيف):

~~~bash
git tag -a v1.1.0 c87474b -m "Release v1.1.0" && git push origin v1.1.0
git tag -a v1.2.0 HEAD~1 -m "Release v1.2.0"
~~~`, done: R`[[v1.2.0]] على HEAD، وعرفت ليه المرفوع مبيتنقلش وإيه البديل.`, sol: R`~~~text git tag -a v1.2.0 HEAD -m "Release v1.2.0"
fatal: tag 'v1.2.0' already exists
~~~
~~~text git tag -d v1.2.0 && git tag -a v1.2.0 -m "Release v1.2.0" && git log -1 --oneline --decorate
Deleted tag 'v1.2.0' (was cc46f54)
ac528c3 (HEAD -> main, tag: v1.2.0, origin/main) feat: footer
~~~

قبل الرفع: امسح واعمل تاني، محدش شافه. بعد الرفع:

~~~text git tag -f -a v1.1.0 -m "Release v1.1.0" HEAD; git push origin v1.1.0
Updated tag 'v1.1.0' (was 0d030ac)
To ../shop.git
 ! [rejected]        v1.1.0 -> v1.1.0 (already exists)
error: failed to push some refs to '../shop.git'
hint: Updates were rejected because the tag already exists in the remote.
~~~

السيرفر رفض. وحتى لو أجبرته، اللي نزّل [[v1.1.0]] قبل كده هيفضل عنده القديم: [[git fetch]] مبيغيّرش tag موجود. فيبقى فيه نسختين مختلفتين بنفس الاسم.

الصح: رجّع بتاعك زي السيرفر، وانزل برقم جديد:

~~~bash
git tag -d v1.1.0
git fetch origin tag v1.1.0
git tag -a v1.1.1 -m "Release v1.1.1"
~~~

**الغلط الشائع:** «هبدّله بسرعة قبل ما حد ياخد باله». npm و Docker وأي CI ممكن يكون سحبه في الدقيقة دي.` },
            { lvl: 'تطبيق', t: R`على [[feature/coupon]] فيه [[fix: keep the piasters]] وسط commits لسه مخلصتش، و main محتاجاه دلوقتي. انقله. وبعدين حدّث الفرع بـ [[rebase main]]، وتوقّع: الإصلاح هيتكرر؟ وهيحصل إيه لو نقلته تاني بالغلط؟

جهّز الحالة (من معمل نضيف):

~~~bash
git switch feature/coupon
sed "s/Math.floor(sum)/sum/; s/Math.floor(i.price)/i.price/" price.js > t && mv t price.js
git commit -am "fix: keep the piasters"
echo "// next" >> coupon.js && git commit -am "wip 3"
~~~`, done: R`[[node check.js]] على main بقى [[ok]]، والإصلاح موجود مرة واحدة، ونضّفت الـ cherry-pick الفاضي.`, sol: R`~~~text git log --oneline main..
fbb4e07 wip 3
195f827 fix: keep the piasters
0a5d9be wip 2
34f8ec4 wip coupon
~~~
~~~text git switch main; git cherry-pick "feature/coupon~1"; node check.js
Switched to branch 'main'
Your branch is up to date with 'origin/main'.
FAIL total = 22.80
[main 7c63b3c] fix: keep the piasters
 Date: Fri Nov 20 10:02:00 2026 +0200
 1 file changed, 2 insertions(+), 2 deletions(-)
ok total = 23.94
~~~

[[git cherry -v]] بيقولك أنهي commits تعديلاتها وصلت main، حتى لو الرقم مختلف. [[-]] يعني وصل:

~~~text git cherry -v main feature/coupon
+ 34f8ec457bdef26e6ec59231879af27cedb16731 wip coupon
+ 0a5d9be3c64689b356716d3a55b090edbd6661a5 wip 2
- 195f82791d86ae7a778d28e4777a5cf3b65ae166 fix: keep the piasters
+ fbb4e0745cd39f6ff05b4d4f232d2ddbee270df0 wip 3
~~~

عشان كده rebase بيعدّيه لوحده:

~~~text git switch feature/coupon && git rebase main
Switched to branch 'feature/coupon'
warning: skipped previously applied commit 195f827
hint: use --reapply-cherry-picks to include skipped commits
~~~

~~~text git log --oneline main..
faff544 wip 3
c3b7ef9 wip 2
1d695d7 wip coupon
~~~

ولو نقلته تاني على main:

~~~text git cherry-pick 195f827
The previous cherry-pick is now empty, possibly due to conflict resolution.
If you wish to commit it anyway, use:

    git commit --allow-empty
~~~

[[now empty]]: التعديل موجود أصلًا، فمفيش حاجة تتكتب. [[git cherry-pick --skip]] وخلاص.

**الغلط الشائع:** [[git commit --allow-empty]] زي ما الرسالة بتقترح، فيبقى في التاريخ commit باسم إصلاح وجواه ولا حاجة.` },
            { lvl: 'تحدي', t: R`نسخة [[v1.1.0]] (على الـ commit [[2559853]]) عند العملا وفيها غلط الحساب. main فيها الإصلاح بس ومعاه الضريبة الجديدة 15% اللي العملا **لسه** مش عايزينها. نزّل [[v1.1.1]] فيها الإصلاح لوحده، من غير أي حاجة تانية من main.

جهّز الحالة (من معمل نضيف):

~~~bash
git tag -a v1.1.0 2559853 -m "Release v1.1.0"
sed "s/Math.floor(sum)/sum/; s/Math.floor(i.price)/i.price/; s/0.14/0.15/" price.js > t && mv t price.js
git commit -am "fix: keep the piasters, tax 15%" && git push
~~~`, done: R`على فرع [[release/1.1]]: [[node check.js]] بيقول [[ok total = 23.94]]، و [[git describe]] بيقول [[v1.1.1]].`, sol: R`~~~text git switch -c release/1.1 v1.1.0
Switched to a new branch 'release/1.1'
~~~
~~~text git cherry-pick main
[release/1.1 c502a5c] fix: keep the piasters, tax 15%
 Date: Fri Nov 20 10:02:00 2026 +0200
 1 file changed, 3 insertions(+), 3 deletions(-)
~~~
~~~text node check.js; git show --stat --oneline HEAD; git describe
FAIL total = 24.15
c502a5c fix: keep the piasters, tax 15%
 price.js | 6 +++---
 1 file changed, 3 insertions(+), 3 deletions(-)
v1.1.0-1-gc502a5c
~~~

[[24.15]]: الضريبة الجديدة دخلت مع الإصلاح، لأنهم في **نفس الـ commit**. cherry-pick بياخد الـ commit كله. نشيل الزيادة ونصلّح الرسالة:

~~~text sed -i "s/0.15/0.14/" price.js; git commit -a --amend -m "fix: keep the piasters"; node check.js
[release/1.1 b6485c3] fix: keep the piasters
 Date: Fri Nov 20 10:02:00 2026 +0200
 1 file changed, 2 insertions(+), 2 deletions(-)
ok total = 23.94
~~~
~~~text git tag -a v1.1.1 -m "Release v1.1.1" && git describe && git log --oneline --decorate -3
v1.1.1
b6485c3 (HEAD -> release/1.1, tag: v1.1.1) fix: keep the piasters
2559853 (tag: v1.1.0) refactor: simpler numbers
c87474b feat: empty cart
~~~
~~~text git push origin release/1.1 v1.1.1
To ../shop.git
 * [new branch]      release/1.1 -> release/1.1
 * [new tag]         v1.1.1 -> v1.1.1
~~~

- الفرع بدأ من **الـ tag** مش من main، فمفيش أي حاجة من الشغل الجديد.
- الاختبار هو اللي كشف إن فيه حاجة زيادة. من غيره كانت النسخة نزلت بضريبة غلط.
- رقم الـ patch زاد ([[1.1.0]] لـ [[1.1.1]]): إصلاح بس، من غير ميزات.

**الغلط الشائع:** إصلاح وميزة في commit واحد على main. هنا دفعنا تمنها. و [[git cherry-pick -x]] بيكتب في الرسالة جه منين (درس «git cherry-pick -x و -n و A..B»).` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false && git init -q --bare ../o.git && git remote add origin ../o.git
c() { echo "$2" > "$1"; git add .; git commit -qm "$3"; }
c a 1 one; git tag -a v1.0.0 -m r; c a 2 two; git tag light; git describe | sed 's/-g.*/-gHASH/'; git describe --tags
git push -q origin v1.0.0; git tag -f -a v1.0.0 -m again HEAD > /dev/null; git push origin v1.0.0 > /dev/null 2>&1 || echo "moved tag refused"
git switch -qc f; c w 1 wip; c x 1 fix; F=$(git rev-parse HEAD); git switch -q main; git cherry-pick $F > /dev/null; ls w 2> /dev/null; echo "main: $(git log -1 --format=%s)"
git cherry main f | cut -c1 | tr -d '\n'; echo; git cherry-pick $F > /dev/null 2>&1 || git cherry-pick --skip; git status -s | wc -l | tr -d ' '`, expect: [R`v1.0.0-1-gHASH`, R`light`, R`moved tag refused`, R`main: fix`, R`+-`] },
          ],
        },
        {
          cmd: "git worktree",
          title: "branch تانية في فولدر تاني",
          learn: R`تفتح فرعين أو نسختين في فولدرين في نفس اللحظة، وتعمل hotfix من غير ما تلمس شغلك المفتوح، وتنضّف التسجيلات اللي سابتها [[rm -rf]].`,
          out: R`[[git worktree list]] فيه سطر لكل فولدر ومعاه فرعه، و [[git status -s]] في الفولدر الأصلي زي ما سبته.`,
          desc: "محتاج تصلّح حاجة عاجلة وانت في نص شغل؟ بدل stash، [[worktree add]] يفتح branch تانية في فولدر منفصل من نفس الـ repo، فشغلك الحالي ميتلمسش. و [[remove]] يشيله لما تخلص.",
          example: R`git worktree add -b hotfix/cart ../myapp-hotfix main
cd ../myapp-hotfix
git worktree list
cd ../myapp
git worktree remove ../myapp-hotfix`,
          try: "افتح worktree لـ branch جديدة، اعمل فيها commit، وارجع لفولدرك الأصلي ولاحظ إن تعديلاتك زي ما هي.",
          deep: {
            why: "stash بيلخبط لو عندك تعديلات كتير أو build شغال. worktree بيدّيك نسخة تانية من المشروع على branch تانية، في نفس اللحظة.",
            how: R`الـ repo واحد (فولدر [[.git]] واحد)، بس ليه كذا working directory، كل واحد على branch. أي commit في واحد بيبان في التاني فورًا لأن التاريخ مشترك.

من جوه: الفولدر الجديد فيه **ملف** اسمه [[.git]] (مش فولدر) فيه سطر واحد بيشاور على [[.git/worktrees/<name>]] في الأصل، وهناك محفوظ لكل فولدر الـ HEAD والـ staging بتوعه لوحده. عشان كده [[git add]] هنا مبيبانش هناك، بس الفروع والـ stash والإعدادات مشتركة. ونفس الفرع مينفعش يتفتح في الاتنين، لأن commit في واحد هيحرّك الفرع من تحت التاني.

والفولدر الجديد مفيهوش node_modules ولا .env، لأنهم مش في Git، فهتحتاج [[npm install]] هناك.`,
            when: "hotfix عاجل وانت في نص ميزة. مراجعة PR وانت مش عايز تقفل شغلك.",
            mistakes: "تمسح الفولدر بـ [[rm -rf]] بدل [[worktree remove]]، فيفضل متسجّل (صلّحها بـ [[git worktree prune]]). ومينفعش نفس الـ branch تتفتح في worktreeين."
          },
          teach: R`## الأول: repo واحد، كذا فولدر شغل

العادي إن كل repo ليه فولدر شغل واحد (working tree) على branch واحدة. [[git worktree]] بيضيف فولدر شغل **تاني** مربوط بنفس الـ [[.git]]، على branch تانية. فتشتغل في الاتنين في نفس الوقت، وأي commit في واحد بيبان في التاني فورًا لأن التاريخ واحد.

اتشغّل في Git Bash على ويندوز (Git 2.56). المشروع في فولدر [[myapp]] على main، وفيه تعديل لسه مش متسجّل في [[old.txt]].

---

## ١. [[git worktree add -b hotfix/cart ../myapp-hotfix main]]

| الحتة | معناها |
|---|---|
| [[worktree add]] | اعمل فولدر شغل جديد |
| [[-b hotfix/cart]] | واعمل فيه branch جديدة بالاسم ده ([[b]] من branch) |
| [[../myapp-hotfix]] | مكان الفولدر. [[..]] يعني الفولدر اللي فوق، فبيتعمل **جنب** المشروع مش جواه |
| [[main]] | الـ branch الجديدة تبدأ من main |

~~~text الناتج
Preparing worktree (new branch 'hotfix/cart')
HEAD is now at 2732594 init
~~~

## ٢. [[cd ../myapp-hotfix]]

[[cd]] (change directory) يدخلك الفولدر الجديد. جوه:

~~~bash
git branch --show-current
git status -s
cat old.txt
~~~

~~~text الناتج
hotfix/cart
o
~~~

انت على [[hotfix/cart]]، والفولدر نضيف: التعديل اللي في [[old.txt]] بتاع الفولدر الأصلي مش هنا، لأن كل فولدر شغل ليه ملفاته.

## ٣. [[git worktree list]]

~~~text الناتج
.../wt/myapp        2732594 [main]
.../wt/myapp-hotfix 2732594 [hotfix/cart]
~~~

كل سطر: مكان الفولدر (قصّرنا المسار)، والـ commit اللي واقف عليه، والـ branch بين [[[ ]]].

## ٤. [[cd ../myapp]]

عملنا commit في الـ hotfix ([[hotfix cart]]) ورجعنا:

~~~bash
git status -s
git log --oneline -1 hotfix/cart
~~~

~~~text الناتج
 M old.txt
2c818aa hotfix cart
~~~

تعديلك زي ما سبته، و commit الـ hotfix ظاهر من هنا كمان لأن الاتنين شايفين نفس الـ repo.

> لو حاولت تعمل [[git switch hotfix/cart]] هنا: [[fatal: 'hotfix/cart' is already used by worktree at '.../myapp-hotfix']]. الـ branch الواحدة مينفعش تبقى مفتوحة في فولدرين.

## ٥. [[git worktree remove ../myapp-hotfix]]

بيمسح الفولدر ويشيل تسجيله. الـ branch والـ commits بيفضلوا ([[git branch]] لسه فيه [[hotfix/cart]]). ولو في الفولدر ملفات مش متسجلة بيرفض:

~~~text الناتج
fatal: '../myapp-hotfix' contains modified or untracked files, use --force to delete it
~~~

### لو مسحته بـ [[rm -rf]] بالغلط

~~~text git worktree list
.../wt/myapp  2732594 [main]
.../wt/tmpwt  2c818aa [hotfix/cart] prunable
~~~

[[prunable]] يعني الفولدر مش موجود والتسجيل لسه موجود. [[git worktree prune]] بينضّفه.

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[git worktree add -b name ../folder main]] | فولدر جديد على branch جديدة من main |
| [[git worktree list]] | كل الفولدرات المربوطة |
| [[git worktree remove ../folder]] | امسح الفولدر، والـ branch تفضل |
| [[git worktree prune]] | نضّف تسجيل فولدر اتمسح بإيدك |

أوامر Git نفسها في كل الشيلات، و [[cd ../myapp-hotfix]] بالـ [[/]] بتشتغل زي ما هي في PowerShell و CMD كمان (جرّبناها). والفولدر الجديد مفيهوش [[node_modules]] ولا [[.env]] (مش في Git)، فهتحتاج [[npm install]] هناك. وبعد كده: النقل والقفل وتجهيز [[node_modules]] لوحده في درس «git worktree move و lock و node_modules».`,
          lines: [
            "اعمل branch جديدة hotfix/cart من main ([[-b]])، وافتحها في فولدر جنب المشروع.",
            "ادخل الفولدر الجديد واشتغل عادي.",
            "اعرض كل الفولدرات المربوطة بالـ repo ده.",
            "ارجع لمشروعك الأصلي، وشغلك زي ما سبته.",
            "امسح فولدر الـ worktree (الـ branch والـ commits بيفضلوا)."
          ],
          sol: R`[[git worktree list]] بيوري فولدرين، كل واحد جنبه الـ branch بتاعته: [[.../myapp 815e63b [main]]] و [[.../myapp-hotfix 815e63b [hotfix/cart]]].

بعد الـ commit في myapp-hotfix والرجوع لـ myapp: [[git status -s]] لسه بيوري تعديلاتك زي ما هي ([[ M old.txt]])، والملف الجديد مش موجود هنا. لكن [[git log --oneline -1 hotfix/cart]] بيوري commit الـ hotfix، لأن الفولدرين شايفين نفس الـ repo.

الغلط الشائع: تعمل [[git switch hotfix/cart]] في الفولدر الأصلي وهي مفتوحة في worktree، فيرفض بـ [[already used by worktree]]. و [[worktree remove]] بيرفض لو فيه تعديلات مش متسجلة في الفولدر ده، وده بيحميك.`,
          ref: [
            { t: "git docs: git-worktree", url: "https://git-scm.com/docs/git-worktree" },
          ],
          pre: ["git/git switch / branch", { to: "git/git stash", why: R`البديل التاني لنفس الموقف` }],
          practice: [
            { lvl: 'سريع', t: R`[[git worktree add ../shop-coupon feature/coupon]]. توقّع قبل ما تبص: [[node_modules]] و [[.env]] و تعديلك المفتوح في [[cart.js]] هيبقوا في الفولدر الجديد؟ و [[.git]] اللي هناك فولدر ولا ملف؟

جهّز الحالة (من معمل نضيف):

~~~bash
mkdir node_modules && echo SECRET=1 > .env
echo "// half" >> cart.js
~~~`, done: R`[[ls -A ../shop-coupon]] أكّد إجاباتك الأربعة.`, sol: R`~~~text git worktree add ../shop-coupon feature/coupon
Preparing worktree (checking out 'feature/coupon')
HEAD is now at 0a5d9be wip 2
~~~
~~~text ls -A ../shop-coupon
.git
.gitignore
README.md
cart.js
check.js
coupon.js
index.html
price.js
~~~

ولا واحد من التلاتة: الفولدر الجديد فيه اللي في **commits الفرع** بس. [[node_modules]] و [[.env]] مش في Git، وتعديلك لسه متعملوش commit.

و [[.git]] ملف من سطر واحد بيشاور على الريبو الأصلي:

~~~text cat ../shop-coupon/.git
gitdir: C:/Users/ali/lab/shop/.git/worktrees/shop-coupon
~~~
~~~text git worktree list
C:/Users/ali/lab/shop        ac528c3 [main]
C:/Users/ali/lab/shop-coupon 0a5d9be [feature/coupon]
~~~

**الغلط الشائع:** تفتكره عطلان لأن [[npm start]] وقع. محتاج [[npm ci]] ونسخة من [[.env]]. ولو بتعملها كل يوم، سكربت [[wt.sh]] في مشاريع وحدة الفروع بيعملهم لوحده.` },
            { lvl: 'تطبيق', t: R`عندك نص شغل في [[cart.js]] وملف جديد [[new.js]]، والمدير بيقول الحساب غلط على main **دلوقتي**. صلّحه (revert لـ [[2559853]]) وارفعه من فولدر تاني، ونضّف وراك. ممنوع stash، وممنوع commit مؤقت.

جهّز الحالة (من معمل نضيف):

~~~bash
echo "// half" >> cart.js
echo "idea" > new.js
~~~`, done: R`التصليح على السيرفر، والـ worktree والفرع المؤقت اتمسحوا، وشغلك زي ما هو بالظبط.`, sol: R`~~~text git status -s
 M cart.js
?? new.js
~~~
~~~text git worktree add -b hotfix/price ../shop-hotfix main
Preparing worktree (new branch 'hotfix/price')
HEAD is now at ac528c3 feat: footer
~~~
~~~text cd ../shop-hotfix && git revert --no-edit 2559853 && node check.js && git push origin HEAD:main
[hotfix/price 140962d] Revert "refactor: simpler numbers"
 Date: Fri Nov 20 10:10:00 2026 +0200
 1 file changed, 2 insertions(+), 2 deletions(-)
ok total = 23.94
To ../shop.git
   ac528c3..140962d  HEAD -> main
~~~

[[HEAD:main]] معناها «ارفع مكاني الحالي على main بتاعة السيرفر». إحنا على [[hotfix/price]]، و main مفتوحة في الفولدر الأصلي.

~~~text git status -sb
## main...origin/main [behind 1]
 M cart.js
?? new.js
~~~

شغلك زي ما هو، و main بقت ورا بواحد: الـ push حدّث [[origin/main]] للاتنين لأنهم ريبو واحد. نضّف بالترتيب:

~~~text git worktree remove ../shop-hotfix && git merge --ff-only origin/main && git branch -d hotfix/price
Updating ac528c3..140962d
Fast-forward
 price.js | 4 ++--
 1 file changed, 2 insertions(+), 2 deletions(-)
Deleted branch hotfix/price (was 140962d).
~~~
~~~text git status -sb
## main...origin/main
 M cart.js
?? new.js
~~~

**الغلط الشائع:** تمسح الفرع الأول:

~~~text git branch -d hotfix/price
error: cannot delete branch 'hotfix/price' used by worktree at 'C:/Users/ali/lab/shop-hotfix'
~~~

الفولدر الأول، وبعدين [[merge]]، وبعدين الفرع. ولو عملت [[branch -d]] قبل الـ [[merge]] هيقول [[not fully merged]]، لأن main عندك لسه مخدتش التصليح.` },
            { lvl: 'تطبيق', t: R`صلّح: زميلك مسح فولدر الـ worktree بـ [[rm -rf ../shop-coupon]]. دلوقتي لا [[git switch feature/coupon]] شغال ولا [[git branch -D]]. رجّع كل حاجة طبيعية من غير [[--force]].

جهّز الحالة (من معمل نضيف):

~~~bash
git worktree add ../shop-coupon feature/coupon
rm -rf ../shop-coupon
~~~`, done: R`[[git worktree list]] سطر واحد، وقدرت تنتقل للفرع.`, sol: R`~~~text git switch feature/coupon
fatal: 'feature/coupon' is already used by worktree at 'C:/Users/ali/lab/shop-coupon'
~~~
~~~text git branch -D feature/coupon
error: cannot delete branch 'feature/coupon' used by worktree at 'C:/Users/ali/lab/shop-coupon'
~~~
~~~text git worktree list
C:/Users/ali/lab/shop        140962d [main]
C:/Users/ali/lab/shop-coupon 0a5d9be [feature/coupon] prunable
~~~

الفولدر راح، بس التسجيل لسه في [[.git/worktrees/shop-coupon]]، و Git فاكر إن الفرع مفتوح هناك. كلمة [[prunable]] بتقول «ده ممكن يتنضّف»:

~~~text git worktree prune -v
Removing worktrees/shop-coupon: gitdir file points to non-existent location
~~~
~~~text git worktree list; git switch feature/coupon
C:/Users/ali/lab/shop 140962d [main]
Switched to branch 'feature/coupon'
M	cart.js
~~~

والـ commits كلها موجودة، لأنها في الريبو الأصلي مش في الفولدر اللي اتمسح. اللي ضاع أي تعديل هناك من غير commit.

**الغلط الشائع:** [[git switch --ignore-other-worktrees]] من مقال. بيعدّي، وبيسيب التسجيل الميت. ولو الفولدر على فلاشة مفصولة مش ممسوح، **متعملش** prune: استخدم [[git worktree lock]] (درس «git worktree move و lock و node_modules»).` },
            { lvl: 'تطبيق', t: R`العميل بيقول «النسخة القديمة كانت بتحسب صح». افتح [[v1.0.0]] جنب النسخة الحالية، وشغّل [[check.js]] في الاتنين، واعرض الفرق في [[price.js]]، وامسح النسخة.`, done: R`الاختبار قدامك مرة [[FAIL]] ومرة [[ok]]، وفي الآخر [[git worktree list]] سطر واحد.`, sol: R`~~~text git worktree add --detach ../shop-v1 v1.0.0
Preparing worktree (detached HEAD bae997c)
HEAD is now at bae997c test: check the total
~~~
~~~text node check.js; node ../shop-v1/check.js
FAIL total = 22.80
ok total = 23.94
~~~
~~~text diff ../shop-v1/price.js price.js
4,5c4,5
<   const sum = items.reduce((s, i) => s + i.price * i.qty, 0);
<   return sum * (1 + TAX);
---
>   const sum = items.reduce((s, i) => s + Math.floor(i.price) * i.qty, 0);
>   return Math.floor(sum) * (1 + TAX);
~~~
~~~text git worktree remove ../shop-v1; git worktree list
C:/Users/ali/lab/shop ac528c3 [main]
~~~

[[--detach]]: الـ tag مش فرع، فافتح النسخة من غير فرع. مناسب للفرجة والتجربة. في مشروع ويب تقدر تشغّل الاتنين مع بعض على port مختلف وتقارن بعينك.

لو حاولت تفتح فيها main:

~~~text git -C ../shop-v1 switch main
fatal: 'main' is already used by worktree at 'C:/Users/ali/lab/shop'
~~~

نفس الفرع مينفعش في فولدرين، لأن commit في واحد هيحرّك الفرع من تحت التاني.

**الغلط الشائع:** تعدّل في نسخة الـ detach وتعمل commit، وبعدين تمسح الفولدر. الـ commit ده مالوش فرع. لو هتكتب فيها: [[-b]] من الأول.` },
            { lvl: 'تحدي', t: R`قيس بنفسك: worktree ولا clone تاني؟ كبّر الريبو بـ ٦ نسخ من ملف عشوائي ٤ ميجا ([[head -c 4000000 /dev/urandom > big.bin]] و commit، ست مرات)، وقارن حجم الفولدرين. وبعدين قول إمتى **clone** هو الصح رغم الحجم.`, done: R`رقمين بالكيلو، وسبب واحد على الأقل لاختيار clone.`, sol: R`~~~text du -sk .git | cut -f1
23575
~~~
~~~bash
git worktree add --detach ../one
git clone --no-hardlinks . ../two
du -sk ../one ../two
~~~

~~~text الناتج (بالكيلوبايت)
3919	../one
27480	../two
~~~

الـ worktree خد حجم الملفات اللي قدامك بس (حوالي ٤ ميجا)، والـ clone نسخ التاريخ كله معاها (٢٧ ميجا). وفرق تاني مبيبانش في الأرقام: الـ worktree فيه كل فروعك و stash بتاعك، من غير [[fetch]].

[[--no-hardlinks]] عشان المقارنة تبقى عادلة: clone على نفس القرص بيوفّر المساحة بإنه يشارك الملفات، وده مبيحصلش لما تنزّل من GitHub.

إمتى clone أحسن: تجربة خطيرة على التاريخ نفسه ([[filter-repo]] أو [[gc]])، أو إعدادات مختلفة، أو hooks مختلفة، أو الفولدر هيتنقل لجهاز تاني. في الـ worktree كل ده **مشترك** مع الأصل.

**الغلط الشائع:** تنقل فولدر worktree بالماوس. الملف [[.git]] اللي جواه فيه مسار كامل، فبينكسر. [[git worktree move]] أو [[repair]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo .env > .gitignore; echo 1 > a; git add .; git commit -qm one; git tag v1; echo 2 > a; git commit -qam two; echo S > .env; echo half >> a
git worktree add -q -b hot ../hot main 2> /dev/null; [ -f ../hot/.git ] && [ ! -e ../hot/.env ] && echo "hot a=$(cat ../hot/a)"; git switch hot > /dev/null 2>&1 || echo "already used"
(cd ../hot && echo fix > b && git add . && git commit -qm fix); echo "seen here: $(git log -1 --format=%s hot) mine: $(git status -s)"
rm -rf ../hot; git branch -D hot > /dev/null 2>&1 || echo "branch locked"; git worktree list | grep -c prunable; git worktree prune; git branch -qD hot && echo "pruned"
git worktree add -q --detach ../old v1 2> /dev/null; echo "old a=$(cat ../old/a)"; git worktree remove ../old; git worktree list | wc -l | tr -d ' '`, expect: [R`hot a=2`, R`already used`, R`seen here: fix mine:  M a`, R`branch locked`, R`pruned`, R`old a=1`] },
          ],
        },
        {
          cmd: "git alias",
          title: "اختصاراتك",
          learn: R`تختصر أوامرك اليومية، وتعمل أوامر إنقاذ بأسامي تفهمها زي [[git undo]]، وتكتب alias بياخد كلام منك ويشتغل على كل الأجهزة.`,
          out: R`[[git lg]] و [[git st]] شغالين في أي مشروع وأي terminal، و [[git help lg]] بيقولك الاختصار معناه إيه.`,
          desc: R`لو فيه أمر Git طويل بتكتبه كل شوية، زي [[git log --oneline --graph --all]]، تقدر تدّيله اسم قصير جوه Git نفسه. [[git config --global alias.lg "..."]] بيكتب في ملف [[~/.gitconfig]] إن [[git lg]] معناها الأمر اللي بين علامات التنصيص، و [[--global]] معناها لكل مشاريعك.

الأمر بيتكتب من غير كلمة [[git]] في أوله. وأي حاجة تكتبها بعد الاختصار بتتحط في الآخر: [[git lg -5]] تبقى [[git log --oneline --graph --all -5]].

الفرق عن alias الشيل: ده جوه Git، فبيشتغل بنفس الشكل في bash و zsh و PowerShell و CMD، وبينتقل معاك لو نسخت [[~/.gitconfig]] لجهاز تاني.`,
          example: R`git config --global alias.lg "log --oneline --graph --all"
git config --global alias.st "status -s"
git lg`,
          try: "اعمل alias لأكتر أمر بتكتبه.",
          deep: {
            why: "فيه أوامر Git طويلة بتكتبها عشرين مرة في اليوم، زي [[git log --oneline --graph --all]].",
            how: R`[[git config --global alias.lg "..."]] بيضيف في ملف [[~/.gitconfig]] إن [[git lg]] معناها الأمر الطويل ده. وبعد كده Git بيبدّل الاختصار قبل ما ينفّذ.

والفرق بينه وبين alias الـ bash: ده جوه Git نفسه، فبيشتغل في أي شيل (bash و zsh و PowerShell و CMD) ومع أي حد بيستخدم نفس الـ gitconfig. وتقدر تكمّل بعده arguments عادي: [[git lg -5]].`,
            when: "أكتر ٣ أو ٤ أوامر بتكتبها.",
            mistakes: "اختصارات كتير أوي فتنسى الأوامر الأصلية، ولما تشتغل على جهاز حد تاني تتلخبط. خليهم قليلين."
          },
          teach: R`## الأول: alias = اسم قصير لأمر Git طويل

[[git config --global alias.NAME "..."]] بيكتب في ملف إعدادات Git إن [[git NAME]] معناها الكلام اللي بين علامات التنصيص. ولما تكتب الاختصار، Git بيبدّله بالأمر الطويل قبل ما ينفّذ.

اتشغّل في Git Bash على ويندوز (Git 2.56). وعشان منغيّرش إعدادات الجهاز الحقيقية، وجّهنا [[--global]] لملف تجريبي بمتغير البيئة [[GIT_CONFIG_GLOBAL]]. انت هتشغّلها عادي من غيره.

---

## ١. [[git config --global alias.lg "log --oneline --graph --all"]]

| الحتة | معناها |
|---|---|
| [[git config]] | اكتب أو اقرا إعداد |
| [[--global]] | في ملف إعداداتك انت ([[~/.gitconfig]])، فيشتغل في كل مشاريعك |
| [[alias.lg]] | الإعداد اسمه [[lg]] جوه قسم [[alias]] |
| [["log --oneline --graph --all"]] | الأمر، **من غير** كلمة [[git]] في أوله |

[[~]] يعني فولدر اليوزر بتاعك (على ويندوز [[C:\Users\ali]]). والأمر مش بيطبع حاجة. الملف بقى فيه:

~~~text جوه ~/.gitconfig
[alias]
	lg = log --oneline --graph --all
~~~

## ٢. [[git config --global alias.st "status -s"]]

نفس الفكرة: [[git st]] = [[git status -s]]. والملف:

~~~text جوه ~/.gitconfig
[alias]
	lg = log --oneline --graph --all
	st = status -s
~~~

## ٣. [[git lg]]

~~~text الناتج
* 27c574d fix: price rounding
* 7acd339 wip cart
| * 3d79113 fix: price rounding
|/
* 013226d init
~~~

نفس ناتج [[git log --oneline --graph --all]] بالظبط. وأي حاجة تكتبها بعد الاختصار بتتحط في آخر الأمر: [[git lg -2]] بقت [[git log --oneline --graph --all -2]] وطلّعت أول سطرين بس.

وتشوف كل الاختصارات بـ:

~~~bash
git config --global --get-regexp '^alias\.'
~~~

~~~text الناتج
alias.lg log --oneline --graph --all
alias.st status -s
~~~

[[--get-regexp]] بيدوّر على أسامي إعدادات بـ regex، و [[^alias\.]] يعني «يبدأ بـ alias.».

---

## الغلطة المشهورة: [[git]] جوه الـ alias

~~~bash
git config --global alias.bad "git log --oneline"
git bad
~~~

~~~text الناتج
expansion of alias 'bad' failed; 'git' is not a git command
~~~

Git حط كلمة [[git]] بعد [[git]]، فبقت [[git git log]].

### alias بيشغّل أمر shell

لو بدأت القيمة بـ [[!]]، Git بيشغّلها كأمر shell مش كأمر Git:

~~~bash
git config --global alias.hi '!echo hello from shell'
git hi
~~~

~~~text الناتج
hello from shell
~~~

(استخدمنا علامات تنصيص مفردة لأن bash التفاعلي بيفهم [[!]] جوه التنصيص المزدوج على إنها history expansion، يعني «هات أمر قديم».)

---

## على ويندوز

نفس الأوامر في PowerShell و CMD، والاختصارات نفسها اشتغلت في PowerShell 7 ([[git st]] و [[git lg -1]]) لأنها جوه Git مش جوه الشيل.

## الخلاصة

- alias بيتكتب من غير [[git]].
- [[--global]] = لكل مشاريعك، في [[~/.gitconfig]].
- اللي بعد الاختصار بيتحط في الآخر.
- [[!]] في الأول = أمر shell.`,
          lines: ["اعمل اختصار lg لعرض التاريخ مرسوم.", "اختصار st لـ status المختصر.", "شغّل الاختصار: Git بيبدّل lg بالأمر الطويل ويرسم تاريخ كل الفروع."],
          sol: R`[[git config --global --get-regexp '^alias\.']] بيوري الاختصارات بتاعتك، زي [[alias.lg log --oneline --graph --all]] و [[alias.st status -s]]. و [[git st]] بيطلّع نفس ناتج [[git status -s]] بالظبط، و [[git lg]] نفس الـ graph.

اختار أمر بتكتبه كتير فعلًا (زي [[switch]] أو [[log --oneline -10]])، والاختصار يبقى قصير ومايتلخبطش مع أمر Git موجود.

الغلط الشائع: تكتب [[git config --global alias.lg "git log --oneline"]] بكلمة git جوه، فيطلع [[expansion of alias 'lg' failed; 'git' is not a git command]]. الـ alias بيتكتب من غير git. ولو عايز alias يشغّل أمر shell حطه بعلامة [[!]] في الأول.`,
          ref: [
            { t: "Pro Git: Git Aliases", url: "https://git-scm.com/book/en/v2/Git-Basics-Git-Aliases" },
            { t: "git docs: git-config (alias.*)", url: "https://git-scm.com/docs/git-config#Documentation/git-config.txt-alias" },
          ],
          pre: ["git/git config", "git/git log", { to: "git/git reset", why: R`هتعمل منه [[git undo]]` }],
          practice: [
            { lvl: 'سريع', t: R`لقيت [[git lg]] شغال على جهاز زميلك. اعرف معناه من غير ما تفتح ملفات. وبعدين توقّع: لو عملت [[alias.log]] قيمته [[log --oneline]]، أمر [[git log -1]] هيطلع مختصر ولا كامل؟`, done: R`عرفت المعنى بأمر واحد، وعرفت ليه الاختصار التاني ملوش أي أثر.`, sol: R`~~~text git help lg
'lg' is aliased to 'log --oneline --graph --all'
~~~

والتاني:

~~~text git config --global alias.log "log --oneline" ; git log -1
commit ac528c3bf8f3022e132df71eb0e923a3ab12fb6f
Author: Ali <ali@example.com>
Date:   Sat Nov 7 10:00:00 2026 +0200

    feat: footer
~~~

كامل. Git **بيتجاهل** أي alias على اسم أمر موجود عنده، من غير تحذير. ده حماية: سكربت بيستخدم [[git log]] لازم يلاقي نفس الناتج على أي جهاز.

لو عايز الشكل المختصر دايمًا: اسم جديد ([[lo]])، أو الإعداد المخصوص [[git config --global format.pretty oneline]].

امسح التجربة: [[git config --global --unset alias.log]].

**الغلط الشائع:** تكتب alias وتقول «مش شغال» وهو متجاهَل. شوف الاسم موجود في [[git help -a]] الأول.` },
            { lvl: 'تطبيق', t: R`اعمل أربع اختصارات إنقاذ وجرّب كل واحد: [[unstage]] يطلّع ملف من الـ staging، و [[undo]] يلغي آخر commit والتعديل يفضل، و [[last]] يوري آخر commit بملفاته، و [[aliases]] يعرض كل الاختصارات.`, done: R`الأربعة شغالين، و [[git unstage a.txt]] خلّى الملف [[??]]، و [[git undo]] خلّاه [[A]].`, sol: R`~~~bash
git config --global alias.unstage "restore --staged --"
git config --global alias.undo "reset --soft HEAD~1"
git config --global alias.last "log -1 --stat"
git config --global alias.aliases "config --get-regexp ^alias\\."
git aliases
~~~

~~~text الناتج
alias.lg log --oneline --graph --all
alias.st status -s
alias.l5 log --oneline -5
alias.unstage restore --staged --
alias.undo reset --soft HEAD~1
alias.last log -1 --stat
alias.aliases config --get-regexp ^alias\.
~~~

~~~text echo x > a.txt; git add a.txt; git unstage a.txt; git status -s
?? a.txt
~~~
~~~text git add a.txt; git commit -q -m "a"; git undo; git status -s
A  a.txt
~~~
~~~text git last
commit ac528c3bf8f3022e132df71eb0e923a3ab12fb6f
Author: Ali <ali@example.com>
Date:   Sat Nov 7 10:00:00 2026 +0200

    feat: footer

 index.html | 1 +
 1 file changed, 1 insertion(+)
~~~

[[--]] في آخر [[unstage]] بتقول «اللي بعدها ملفات مش فلاجات»، فملف اسمه [[-x.txt]] ميبوّظش الأمر.

**الغلط الشائع:** [[undo]] قيمته [[reset --hard HEAD~1]]. اسم لطيف على أمر بيمسح شغل. خلّي الاختصارات السهلة للأوامر الآمنة بس. (ونسخة أذكى بكتير: المشروع الكبير تحت.)` },
            { lvl: 'تطبيق', t: R`صلّح: عايز [[git by Sara]] يجيب commits سارة. كتبت [['!git log --oneline --author=$1']] وطلع [[ambiguous argument 'Sara']]. صلّحه بحيث [[git by Ali -2]] يشتغل كمان، وعلى Ubuntu زي ويندوز.`, done: R`الاتنين شغالين: اسم لوحده، واسم وبعده فلاجات.`, sol: R`~~~text git by Sara
fatal: ambiguous argument 'Sara': unknown revision or path not in the working tree.
Use '--' to separate paths from revisions, like this:
'git <command> [<revision>...] -- [<file>...]'
~~~

Git بيبدّل [[$1]]، **وكمان** بيلزق الكلام كله في آخر الأمر. فالأمر بقى [[git log --oneline --author=Sara Sara]]، و [[Sara]] التانية اتفهمت كاسم فرع.

الحل إن الأمر يبقى function، والكلام اللي بيتلزق يبقى ليها هي:

~~~bash
git config --global alias.by '!f() { who=$1; shift; git log --oneline --author="$who" "$@"; }; f'
git by Sara
echo --
git by Ali -2
~~~

~~~text الناتج
5ed6c12 docs: how to run
23665d1 feat: price with tax
--
ac528c3 feat: footer
2559853 refactor: simpler numbers
~~~

[[shift]] بيرمي أول كلمة (الاسم، وحفظناه في [[who]])، و [["$@"]] الباقي زي ما هو.

ليه مش [["$__{@:2}"]] الأقصر؟ شغالة في Git Bash، وعلى Ubuntu:

~~~text الناتج (Ubuntu 24.04)
f() { git log --oneline --author="$1" "$__{@:2}"; }; f: 1: Bad substitution
~~~

alias اللي بيبدأ بـ [[!]] بيشتغل بـ [[sh]] مش bash، و [[sh]] على Ubuntu هو dash. اكتب اللي dash بيفهمه بس.

**الغلط الشائع:** تنصيص مزدوج حوالين الـ alias: الـ shell بتاعك بيبدّل [[$1]] بفاضي **وقت الكتابة**. مفرد دايمًا مع [[!]].` },
            { lvl: 'تطبيق', t: R`عملت [[git count]] بيعدّ ملفات الفولدر: [['!ls | wc -l']]. جوه [[src/]] (فيه ملف واحد) بيطبع ٧! اعرف هو واقف فين، وصلّحه.`, done: R`جوه [[src]] بيطبع ١، ومن بره ٧.`, sol: R`~~~text cd src; ls | wc -l; git count
1
7
~~~

أمر الـ [[!]] بيشتغل دايمًا من **جذر الريبو**، مهما كنت واقف فين. Git بيسيبلك مكانك الأصلي في متغير [[GIT_PREFIX]]:

~~~text alias.here = !pwd; echo "[$GIT_PREFIX]"
.../shop
[src/]
~~~

فنرجع له الأول:

~~~bash
git config --global alias.count '!cd -- "$__{GIT_PREFIX:-.}" && ls | wc -l'
~~~

~~~text جوه src، وبعدين من بره
1
7
~~~

[[$__{GIT_PREFIX:-.}]]: لو المتغير فاضي (انت في الجذر أصلًا) استخدم [[.]] (الفولدر الحالي).

**الغلط الشائع:** alias فيه [[rm]] أو [[clean]] بـ [[!]] وانت فاكره هيشتغل في الفولدر اللي واقف فيه. هيشتغل على المشروع كله.` },
            { lvl: 'تحدي', t: R`متخمنش: أنهي أوامر تستاهل اختصار؟ اكتب [[top-git.sh]] بيقرا [[~/.bash_history]]، ويعدّ أوامر git بفلاجاتها، ويرتّبهم بعدد **الحروف** اللي هتوفرها لو بقى حرفين.`, done: R`خمس سطور مترتبة، وأول واحد هو الأمر الطويل المتكرر مش الأكتر تكرارًا.`, sol: R`~~~bash top-git.sh
#!/bin/sh
# top-git.sh [ملف]: أكتر أوامر git بتكتبها، والحروف اللي هتوفرها بـ alias
f=$__{1:-$HOME/.bash_history}
[ -r "$f" ] || { echo "مش لاقي $f" >&2; exit 1; }
sed -n 's/^\(git [a-z-]*\( --*[a-z-]*\)*\).*/\1/p' "$f" | LC_ALL=C sort | uniq -c |
  awk '{ n = $1; $1 = ""; sub(/^ /, ""); printf "%4d  %3d مرة  %s\n", n * (length($0) - 6), n, $0 }' |
  LC_ALL=C sort -rn | head -5
~~~

على ملف تجربة فيه ١٦ سطر:

~~~text sh ../top-git.sh ../history.txt
  75    3 مرة  git log --oneline --graph --all
  16    4 مرة  git status
  14    2 مرة  git commit -m
   6    1 مرة  git switch -
   4    1 مرة  git switch
~~~

[[git status]] اتكتب أكتر (٤ مرات)، بس [[git log --oneline --graph --all]] هو اللي يستاهل: ٧٥ حرف اتوفروا من ٣ مرات.

- **[[sed -n 's/.../\1/p']]:** بيسيب الأمر والفلاجات، وبيرمي الرسايل وأسامي الفروع، عشان [[commit -m "x"]] و [[commit -m "y"]] يتعدّوا واحد.
- **[[length - 6]]:** الطول من غير [[git ]] وحرفين للاختصار.
- **[[LC_ALL=C sort]]:** نفس الترتيب على أي جهاز.

**الغلط الشائع:** bash بيكتب التاريخ في الملف لما الـ terminal **يتقفل**. لو الناتج قديم: [[history -a]] الأول. و zsh ملفه [[~/.zsh_history]] وشكله مختلف شوية.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/cfg"; : > cfg; git config --global user.name ali; git config --global user.email ali@example.com
git init -q -b main r && cd r; git commit -q --allow-empty -m one; git commit -q --allow-empty --author="Sara <sara@example.com>" -m two
git config --global alias.log "log --oneline"; git log -1 | head -1 | cut -c1-6
git config --global alias.bad '!git log --oneline --author=$1'; git bad Sara > /dev/null 2>&1 || echo "args twice"
git config --global alias.by '!f() { who=$1; shift; git log --format=%s --author="$who" "$@"; }; f'; echo "by: $(git by Sara -1)"
mkdir src; touch src/a x y; cd src; git config --global alias.n '!ls | wc -l | tr -d " "'; git config --global alias.m '!cd -- "$__{GIT_PREFIX:-.}" && ls | wc -l | tr -d " "'; echo "root=$(git n) here=$(git m)"
git config --global alias.undo "reset -q --soft HEAD~1"; git undo; git rev-list --count HEAD`, expect: [R`commit`, R`args twice`, R`by: two`, R`root=3 here=1`] },
          ],
        }
      ]
    }
]);
