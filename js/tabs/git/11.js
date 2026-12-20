// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "اقرا التاريخ: من أي commit لأي سطر",
      l: 2,
      time: R`حوالي ٧ ساعات (٧ دروس على ريبو واحد، و ٦ مشاريع بحلولها)`,
      n: R`تسمّي أي commit، وتقارن أي فرعين، وتفلتر التاريخ، وتطلّعه بالشكل اللي محتاجه، وتعرف قصة أي سطر، وتدوّر في الكود والتاريخ، وتعرف مين عمل إيه`,
      goal: [
        R`توصل لأي commit بالاسم المناسب ([[HEAD~2]] و [[@{u}]] و [[:/text]]) من غير ما تنسخ هاش.`,
        R`تفرّق بين [[A..B]] و [[A...B]]، وتعرف إيه اللي هيطلع في الـ push، والإصلاح ده نزل في أنهي إصدار.`,
        R`تجاوب من [[git log]] على: مين، وإمتى، وفي أنهي ملف، وليه.`,
        R`تطلّع التاريخ كجدول أو TSV يدخل سكربت، من غير ما تقصّ ناتج مكتوب للبني آدم.`,
        R`تتتبع سطر واحد من النهارده لأول مرة اتكتب، حتى لو الملف اتغيّر اسمه أو اتعمله format.`,
        R`تدوّر في الكود وفي أي إصدار قديم وفي كل الـ branches بـ [[git grep]].`,
        R`توحّد أسامي الناس بـ [[.mailmap]] وتطلّع قايمة المشاركين.`,
      ],
      use: {
        work: R`أول سؤال في أي مشكلة: «إيه اللي اتغيّر؟». والإجابة في التاريخ، لو عارف تسأله. الأوامر دي هي اللي بتستخدمها قبل الـ push، وفي مراجعة PR، ولما حاجة تقف فجأة، ولما تدخل مشروع مكتوب من سنين.`,
        cs: R`التاريخ graph: كل commit بيشاور على الـ parent بتاعه (أو اتنين لو merge). [[HEAD~2]] يعني امشي خطوتين في الـ graph، و [[A..B]] يعني فرق مجموعتين من الـ commits. لما تشوفها كده، كل الرموز بتبقى منطقية.`,
        prog: R`هتكتب سكربتات بتشتغل على أي ريبو: تقرير أسبوع، وحالة كل الـ branches، و«النص ده راح فين»، وتقرير HTML كامل بالـ Python ومعاه اختباراته.`,
      },
      lab: R`mkdir -p ~/lab/githistory && cd ~/lab/githistory
# احفظ make.sh من أول درس هنا، وبعدين شغّله وادخل الفولدر
sh make.sh && cd shop`,
      pre: [
        { to: "git/git log", why: R`الشكل العادي لـ [[git log]] قبل ما نفلتره` },
        { to: "git/git merge", why: R`عشان تفهم commit ليه parent اتنين` },
        { to: "git/git log -S / blame", why: R`هناك أول استخدام لـ [[blame]] و [[-S]]، وهنا بنكمّل عليهم` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[week.sh]]: تقرير الأسبوع من الـ commits`, what: R`سكربت بياخد تاريخين ويطبع تقرير Markdown: كام commit، وكام واحد اشتغل، والسطور اللي اتضافت واتمسحت، وتحت كل اسم الـ commits بتاعته بالترتيب. ينفع تلصقه في رسالة الفريق كل خميس. من درسين «فلتر التاريخ» و «شكل الناتج».`, done: R`[[sh week.sh 2026-11-09 2026-11-15]] على ريبو المعمل بيطبع ٣ commits لـ ٣ أشخاص، وأسبوع فاضي بيقول كده من غير ما يقع، وتاريخ شكله غلط بيترفض برسالة ورقم خروج ٢.`, sol: R`## شكله

~~~text sh week.sh 2026-11-09 2026-11-15
# من 2026-11-09 لحد 2026-11-15

- commits: 3
- ناس: 3
- سطور: +6 -5

## Ahmed
- 14/11 style: indent with 4 spaces (b83169d)

## Mona
- 10/11 fix: search ignores case (eec1806)

## Sara
- 09/11 fix: tax rate is 14% (f4a9317)
~~~

## الكود

~~~bash week.sh
#!/bin/sh
# week.sh <من> <لحد>: تقرير الفترة بالـ Markdown، مثال: sh week.sh 2026-11-09 2026-11-15
set -e
[ $# -eq 2 ] || { echo "الاستخدام: sh week.sh <من YYYY-MM-DD> <لحد YYYY-MM-DD>" >&2; exit 2; }
for d in "$1" "$2"; do
  case $d in
    [0-9][0-9][0-9][0-9]-[01][0-9]-[0-3][0-9]) ;;
    *) echo "تاريخ غلط: $d (الشكل 2026-11-09)" >&2; exit 2 ;;
  esac
done
from="$1T00:00:00"; to="$2T23:59:59"

log() { git log --branches --no-merges --since="$from" --until="$to" "$@"; }

count=$(log --format=%h | wc -l)
echo "# من $1 لحد $2"
echo
if [ "$count" -eq 0 ]; then echo "مفيش شغل في الفترة دي."; exit 0; fi

echo "- commits: $((count))"
echo "- ناس: $(log --format=%aN | sort -u | wc -l | tr -d ' ')"
log --format= --numstat | awk '{ a += $1; d += $2 } END { printf "- سطور: +%d -%d\n", a, d }'

log --format=%aN | sort -u | while read -r name; do
  echo
  echo "## $name"
  log --author="^$name <" --reverse --date=format:'%d/%m' --format='- %ad %s (%h)'
done
~~~

## الشرح

- **الساعة مكتوبة عمدًا:** [[T00:00:00]] و [[T23:59:59]]. لو كتبت التاريخ لوحده، git بيكمّله بساعة تشغيل الأمر، فأول يوم بيطلع ناقص. (الفخ ده متشرح بناتجه في درس «فلتر التاريخ».)
- **دالة [[log]]:** الشروط المشتركة في مكان واحد، و [["$@"]] بتزوّد الشكل المطلوب كل مرة. فمستحيل العدد يتحسب بشروط والقايمة بشروط تانية.
- **[[--branches]]:** كل الـ branches المحلية، عشان الشغل اللي لسه ماتدمجش يظهر. و [[--no-merges]] بيشيل commits الدمج لأنها مش شغل.
- **[[--format= --numstat]]:** [[format]] فاضي يعني «مطبعش بيانات الـ commit»، فيفضل سطور الأرقام بس، و [[awk]] بيجمعها.
- **[[--author="^$name <"]]:** git بيطابق على [[Name <email>]]. من غير [[^]] و [[<]]، اسم «Mona» كان هيطابق «Monaliza» كمان.
- **فحص التاريخ بـ [[case]]:** git مبيرفضش تاريخ غلط، بيخمّن. فالسكربت لازم يرفض هو.

## الحالات التانية

~~~text sh week.sh 2026-12-01 2026-12-07
# من 2026-12-01 لحد 2026-12-07

مفيش شغل في الفترة دي.
~~~

~~~text sh week.sh 9-11 2026-11-15   (رقم الخروج 2)
تاريخ غلط: 9-11 (الشكل 2026-11-09)
~~~` },
        { lvl: 'صغير', t: R`[[who-knows.sh]]: أسأل مين عن الملف ده؟`, what: R`سكربت بياخد ملف ويرتّب الناس اللي اشتغلت عليه: كام commit، وكام سطر من اللي موجودين دلوقتي بتاعهم، ونسبتهم، وآخر مرة لمسوه. من درسين «قصة سطر» و «مين عمل إيه».`, done: R`على [[src/price.js]] بيطبع Ahmed و Sara بالأرقام، مع إن الملف اتغيّر اسمه في النص، وعلى ملف git مش متابعه بيطلع رسالة ورقم خروج ١.`, sol: R`## شكله

~~~text sh who-knows.sh src/price.js
commits  lines  share  last        name
      3      5    71%  2026-11-24  Ahmed
      3      2    28%  2026-11-17  Sara
~~~

## الكود

~~~bash who-knows.sh
#!/bin/sh
# who-knows.sh <ملف>: مين أكتر حد يعرف الملف ده؟
set -e
file=$1
[ -n "$file" ] || { echo "الاستخدام: sh who-knows.sh <ملف>" >&2; exit 2; }
git ls-files --error-unmatch -- "$file" >/dev/null 2>&1 || { echo "git مش متابع الملف ده: $file" >&2; exit 1; }

tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
git log --follow --no-merges --date=short --format='%aN%x09%ad' -- "$file" > "$tmp/commits"
git blame -w --line-porcelain -- "$file" | sed -n 's/^author //p' > "$tmp/lines"

awk -F'\t' '
  FNR == NR { c[$1]++; if ($2 > last[$1]) last[$1] = $2; next }
  { l[$1]++; total++ }
  END { for (n in c) printf "%d\t%s\t%d\t%d%%\t%s\n", c[n], n, l[n], total ? l[n] * 100 / total : 0, last[n] }
' "$tmp/commits" "$tmp/lines" | sort -t "$(printf '\t')" -k1,1nr -k3,3nr -k5,5r |
awk -F'\t' 'BEGIN { print "commits  lines  share  last        name" }
  { printf "%7d  %5d  %5s  %s  %s\n", $1, $3, $4, $5, $2 }'
~~~

## الشرح

- **رقمين مش رقم واحد:** عدد الـ commits بيقول مين اشتغل كتير، و [[blame]] بيقول مين كاتب اللي **فاضل** دلوقتي. حد عمل ٢٠ commit زمان وكل سطوره اتغيّرت، مش هو اللي تسأله.
- **[[--follow]]:** من غيرها الملف ليه commit واحد لـ Sara (تغيير الاسم)، ومعاها ٣.
- **[[blame -w]]:** بيتجاهل تغيير المسافات. من غيرها الأرقام هنا هتبقى نفسها بالصدفة، لأن Ahmed هو اللي كتب السطور وهو اللي عمل الـ indent. في ريبو حقيقي اللي شغّل formatter مرة هيطلع «صاحب» كل الكود.
- **[[--line-porcelain]]:** شكل ثابت للسكربتات، وفيه سطر [[author ...]] لكل سطر في الملف.
- **[[FNR == NR]] في [[awk]]:** الشرط ده صح وهو بيقرا أول ملف بس. فأول ملف بيعدّ الـ commits، والتاني بيعدّ السطور.
- **[[ls-files --error-unmatch]]:** بيرجّع رقم خروج غير صفر لو الملف مش متابَع، فالرسالة تبقى بتاعتنا بدل [[fatal]] من نص السكربت.
- **[[trap ... EXIT]]:** الفولدر المؤقت بيتمسح حتى لو السكربت وقع.

~~~text sh who-knows.sh nope.js   (رقم الخروج 1)
git مش متابع الملف ده: nope.js
~~~` },
        { lvl: 'متوسط', t: R`[[branches.sh]]: حالة كل الـ branches قبل ما تدمج أو تمسح`, what: R`جدول فيه سطر لكل branch: قدام main بكام، ووراه بكام، وكام ملف اتغيّر، وآخر شغل إمتى ومين، وهل هيتدمج نضيف ولا فيه conflict. من غير ما يعمل merge ولا يغيّر branch. من درس «A..B و A...B».`, done: R`على المعمل بعد ما تزوّد branch بيلمس نفس السطر: واحد [[clean]]، وواحد [[CONFLICT]]، وواحد [[merged]]. و [[git status]] قبل وبعد زي بعض، و branch أساس مش موجود بيترفض.`, sol: R`## جهّز ٣ حالات

[[feature/gift]] موجود. زوّد واحد هيتعارض مع main، وواحد مدموج:

~~~bash
git switch -q -c fix/tax-zero origin/main
sed 's/return sum \* (1 + TAX)/return items.length ? sum * (1 + TAX) : 0/' src/price.js > t && cat t > src/price.js && rm t
git commit -qam "fix: empty cart is 0"
git branch old/search eec1806
git switch -q main
~~~

## شكله

~~~text sh branches.sh
branch             ahead behind  files  last       who    merge
fix/tax-zero           1      1      1  2026-11-25 Mona   CONFLICT
feature/gift           1      1      1  2026-11-22 Sara   clean
old/search             0      6      0  2026-11-10 Mona   merged
~~~

(عمود [[last]] عندك في [[fix/tax-zero]] هيبقى تاريخ النهارده، لأنك لسه عامله. هنا اتعمل بتاريخ واسم ثابتين.)

## الكود

~~~bash branches.sh
#!/bin/sh
# branches.sh [base]: حالة كل branch قبل ما تدمج أو تمسح
set -e
base=$__{1:-main}
git rev-parse --verify -q "$base^{commit}" >/dev/null || { echo "مفيش branch اسمه: $base" >&2; exit 2; }

printf '%-18s %5s %6s %6s  %-10s %-6s %s\n' branch ahead behind files last who merge
git for-each-ref --sort=-committerdate --format='%(refname:short)' refs/heads | while read -r b; do
  [ "$b" = "$base" ] && continue
  set -- $(git rev-list --left-right --count "$base...$b")
  behind=$1; ahead=$2
  files=$(git diff --name-only "$base...$b" | wc -l)
  if [ "$ahead" -eq 0 ]; then state="merged"
  elif git merge-tree --write-tree "$base" "$b" >/dev/null 2>&1; then state="clean"
  else state="CONFLICT"; fi
  printf '%-18s %5d %6d %6d  %-10s %-6s %s\n' "$b" "$ahead" "$behind" "$files" \
    "$(git log -1 --date=short --format=%ad "$b")" "$(git log -1 --format=%aN "$b")" "$state"
done
~~~

## الشرح

- **[[rev-list --left-right --count A...B]]:** رقمين مفصولين بـ tab: اللي في A بس، واللي في B بس. فالأول «ورا» والتاني «قدام».
- **[[set -- $(...)]]:** بيحط الرقمين في [[$1]] و [[$2]] من غير أداة تانية. من غير quotes عمدًا، عشان الـ shell يقسمهم.
- **[[diff A...B]] بتلات نقط:** الملفات اللي الـ branch نفسه غيّرها. بنقطتين كان هيعدّ ملفات main كمان، وده أشهر غلط في سكربتات مراجعة الـ PR.
- **[[merge-tree --write-tree]]:** بيعمل الدمج في الذاكرة ويرجّع رقم خروج ١ لو فيه conflict. مبيلمسش ملفاتك ولا الـ index. محتاج Git 2.38 أو أحدث.
- **الـ [[while]] على ناتج [[for-each-ref]]:** مش على [[git branch]]، لأن [[git branch]] معمول للعين وبيحط [[*]] قدام الحالي.

## الغلط الشائع

حد يكتب [[git merge $b && git merge --abort]] عشان يعرف فيه conflict ولا لأ. ده بيغيّر ملفاتك، ولو السكربت وقف في النص بيسيبك في نص merge.

~~~text sh branches.sh nope   (رقم الخروج 2)
مفيش branch اسمه: nope
~~~` },
        { lvl: 'متوسط', t: R`[[gone.sh]]: السطر ده راح فين؟`, what: R`بتديه نص، فيقولك دخل الريبو إمتى، ومين غيّره، وراح في أنهي commit، ولو مش موجود يديك أمر جاهز يفتح آخر نسخة كان فيها. حالة حقيقية: «كان فيه كود بيعمل كذا ودلوقتي مش لاقيه». من دروس «قصة سطر» و «git grep».`, done: R`الأربع حالات بيتفرّقوا: نص اتشال، ونص موجود، ونص في branch تاني، ونص عمره ما كان موجود (رقم خروج ١).`, sol: R`## شكله

~~~text sh gone.sh 'i.name.includes(text)'
دخل (0 -> 1)  cbf35ab 2026-11-08 Mona: feat: add search
راح (1 -> 0)  eec1806 2026-11-10 Mona: fix: search ignores case
الحالة: مش موجود. آخر نسخة فيها: git show eec1806^:src/search.js
~~~

انسخ الأمر اللي في آخر سطر وهتشوف الملف زي ما كان قبل ما السطر يتشال.

## الكود

~~~bash gone.sh
#!/bin/sh
# gone.sh "<نص>" [مسار]: النص ده دخل إمتى، وراح فين؟
[ -n "$1" ] || { echo 'الاستخدام: sh gone.sh "<نص>" [مسار]' >&2; exit 2; }
text=$1; path=$__{2:-.}

count() { git grep -hoF -e "$text" "$1" -- "$path" 2>/dev/null | wc -l; }

found=$(git log --all --no-merges --reverse --format=%H -S"$text" -- "$path")
[ -n "$found" ] || { echo "النص ده عمره ما كان في الريبو: $text" >&2; exit 1; }

for c in $found; do
  now=$(($(count "$c")))
  if git rev-parse -q --verify "$c^" >/dev/null; then before=$(($(count "$c^"))); else before=0; fi
  if [ "$before" -eq 0 ]; then word="دخل"; elif [ "$now" -eq 0 ]; then word="راح"; else word="اتغيّر عدده"; fi
  git show -s --date=short --format="$word ($before -> $now)  %h %ad %aN: %s" "$c"
done

if git grep -nF -e "$text" HEAD -- "$path"; then echo "الحالة: موجود دلوقتي"
else
  last=$(git log --no-merges -1 --format=%h -S"$text" -- "$path")
  [ -n "$last" ] || { echo "الحالة: في branch تاني، مش في اللي انت عليه"; exit 0; }
  file=$(git grep -lF -e "$text" "$last^" -- "$path" | head -n 1)
  echo "الحالة: مش موجود. آخر نسخة فيها: git show $__{last}^:$__{file#*:}"
fi
~~~

## الشرح

- **[[log -S"text"]]:** الـ commits اللي **عدد** مرات ظهور النص اتغيّر فيها. ده بالظبط «دخل» و «راح».
- **[[--all]]:** كل الـ refs. من غيرها نص موجود في branch تاني كان هيقول «عمره ما كان في الريبو»، وده غلط.
- **[[count]] قبل وبعد:** [[-S]] بيقول إن العدد اتغيّر، بس مبيقولش زاد ولا قل. فبنعدّ في [[$c^]] وفي [[$c]].
- **[[rev-parse --verify "$c^"]]:** أول commit في الريبو مالوش parent، ومن غير الفحص ده [[git grep]] كان هيقع عليه.
- **[[-F]]:** النص زي ما هو. من غيرها [[(]] و [[.]] بيتقروا كـ regex.
- **[[$__{file#*:}]]:** ناتج [[git grep]] في commit شكله [[hash:path]]، وده بيشيل لحد أول [[:]].

## الحالات التانية

~~~text sh gone.sh SAVE10
دخل (0 -> 1)  01e8f57 2026-11-05 Ahmed: feat: add coupon
اتغيّر عدده (1 -> 2)  e233c3b 2026-11-20 Mona: docs: explain coupons
HEAD:README.md:2:Coupons: SAVE10 gives 10% off.
HEAD:src/coupon.js:1:const CODES = { SAVE10: 0.10 }
الحالة: موجود دلوقتي
~~~

~~~text sh gone.sh gift.value
دخل (0 -> 1)  5d117a1 2026-11-22 Sara: feat: add gift cards
الحالة: في branch تاني، مش في اللي انت عليه
~~~

~~~text sh gone.sh 'hello world'   (رقم الخروج 1)
النص ده عمره ما كان في الريبو: hello world
~~~

وفيه حد معروف: [[--no-merges]] بيفوّت سطر اتشال **وقت حل conflict** جوه merge commit. لو النتيجة مش راكبة، جرّب [[git log -m -S"text" --first-parent]].` },
        { lvl: 'كبير', t: R`[[repo_report.py]]: صفحة HTML عن أي ريبو`, what: R`أداة Python من غير مكتبات: بتقرا تاريخ أي ريبو وتطلّع صفحة فيها شغل كل أسبوع، والناس، وأكتر الملفات اللي بتتغيّر، والملفات اللي شخص واحد بس لمسها (خطر لو مشي)، وآخر الـ commits. وفيها [[--since]] و [[--json]]، وتتبّع لتغيير أسامي الملفات، واختبارات. من كل دروس الوحدة.`, done: R`على المعمل بتطبع [[10 commits, 3 people, 1 one-person files]]، و [[src/price.js]] محسوب له ٦ commits مش ٢، والـ ٥ اختبارات بيعدّوا، وملف اسمه عربي بيظهر صح، ورسالة commit فيها [[<script>]] مبتتنفذش، وفولدر مش ريبو بيطلع رسالة مش traceback.`, ext: R`زوّد عمود «bus factor» لكل فولدر (كام شخص لازم يمشوا عشان ٨٠٪ من السطور يبقى ملهاش صاحب)، وشغّل الأداة في GitHub Actions كل أسبوع وارفع الصفحة كـ artifact (افتكر [[fetch-depth: 0]]).`, sol: R`~~~view 900 report.html على ريبو المعمل
<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>shop: repo report</title>
<style>body{font:16px/1.6 system-ui,sans-serif;max-width:46rem;margin:2rem auto;padding:0 1rem;color:#1c2230}
h1{font-size:1.5rem;margin:0}h2{font-size:1.05rem;margin:2rem 0 .5rem}p{margin:.2rem 0;color:#5b6475}
table{border-collapse:collapse;width:100%}td,th{padding:.35rem .5rem;border-bottom:1px solid #e3e6ec;text-align:left}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}code{font-size:.9em}
.bar{display:grid;grid-template-columns:6.5rem 1fr 2rem;gap:.6rem;align-items:center;margin:.25rem 0}
.bar i{height:.8rem;background:#d9480f;border-radius:2px;min-width:1px}</style>
<h1>shop</h1><p>10 commits by 3 people</p>
<h2>Commits per week</h2><div class="bar"><span>2026-10-26</span><i style="width:33%"></i><b>1</b></div><div class="bar"><span>2026-11-02</span><i style="width:100%"></i><b>3</b></div><div class="bar"><span>2026-11-09</span><i style="width:100%"></i><b>3</b></div><div class="bar"><span>2026-11-16</span><i style="width:66%"></i><b>2</b></div><div class="bar"><span>2026-11-23</span><i style="width:33%"></i><b>1</b></div>
<h2>People</h2><table><tr><th>Name</th><th class="n">Commits</th><th class="n">Added</th><th class="n">Deleted</th><th>Last</th></tr><tr><td>Ahmed</td><td class="n">4</td><td class="n">15</td><td class="n">4</td><td>2026-11-24</td></tr><tr><td>Mona</td><td class="n">3</td><td class="n">6</td><td class="n">1</td><td>2026-11-20</td></tr><tr><td>Sara</td><td class="n">3</td><td class="n">4</td><td class="n">2</td><td>2026-11-17</td></tr></table>
<h2>Most changed files</h2><table><tr><th>File</th><th class="n">Commits</th></tr><tr><td>src/price.js</td><td class="n">6</td></tr><tr><td>README.md</td><td class="n">2</td></tr><tr><td>src/search.js</td><td class="n">2</td></tr><tr><td>src/coupon.js</td><td class="n">1</td></tr></table>
<h2>Files only one person touched</h2><table><tr><th>File</th><th>Only author</th></tr><tr><td>src/search.js</td><td>Mona</td></tr></table>
<h2>Latest</h2><table><tr><th>Commit</th><th>Date</th><th>Who</th><th>Subject</th></tr><tr><td>1803a03</td><td>2026-11-24</td><td>Ahmed</td><td>fix: round total to 2 decimals</td></tr><tr><td>e233c3b</td><td>2026-11-20</td><td>Mona</td><td>docs: explain coupons</td></tr><tr><td>a340f3b</td><td>2026-11-17</td><td>Sara</td><td>refactor: rename cart.js to price.js</td></tr><tr><td>b83169d</td><td>2026-11-14</td><td>Ahmed</td><td>style: indent with 4 spaces</td></tr><tr><td>eec1806</td><td>2026-11-10</td><td>Mona</td><td>fix: search ignores case</td></tr><tr><td>f4a9317</td><td>2026-11-09</td><td>Sara</td><td>fix: tax rate is 14%</td></tr><tr><td>cbf35ab</td><td>2026-11-08</td><td>Mona</td><td>feat: add search</td></tr><tr><td>01e8f57</td><td>2026-11-05</td><td>Ahmed</td><td>feat: add coupon</td></tr></table>
</html>
~~~

## الملفات وترتيب البناء

~~~text
report/
  repo_report.py        الأداة
  test_repo_report.py   الاختبارات
~~~

1. [[git()]]: دالة واحدة بتشغّل git وتتعامل مع الغلط.
2. [[read_commits()]]: من ناتج [[git log]] لقايمة.
3. [[analyse()]]: الحسابات، من غير أي HTML.
4. [[page()]]: من الأرقام للصفحة.
5. [[main()]]: الـ arguments والرسايل.

## الكود

~~~python repo_report.py
"""repo_report.py: تقرير HTML عن أي ريبو git، من غير مكتبات.

python repo_report.py <فولدر الريبو> [-o report.html] [--since 2026-11-01] [--json]
"""
import argparse, html, json, subprocess, sys
from collections import Counter, defaultdict
from datetime import date, timedelta
from pathlib import Path

SEP = "\x1f"          # حرف مبيظهرش في رسايل الـ commits، فالتقطيع عليه آمن


def git(repo, *args):
    p = subprocess.run(["git", "-C", str(repo), "-c", "core.quotePath=false", *args], capture_output=True)
    if p.returncode:
        sys.exit(f"git {args[0]}: {p.stderr.decode('utf-8', 'replace').strip()}")
    return p.stdout.decode("utf-8", "replace")


def read_commits(repo, since):
    fmt = "%x1e" + SEP.join(["%h", "%aN", "%as", "%s"])     # %x1e: بداية كل commit
    args = ["log", "--no-merges", "-M", "--numstat", f"--format={fmt}", "HEAD"]
    if since:
        args.insert(1, f"--since={since}T00:00:00")
    commits, now = [], {}                                   # now: اسم قديم -> اسمه دلوقتي
    for block in git(repo, *args).split("\x1e")[1:]:
        head, *rows = block.strip("\n").split("\n")
        sha, who, day, subject = head.split(SEP, 3)
        files = []
        for row in filter(None, rows):
            added, deleted, path = row.split("\t", 2)
            old, new = names(path)
            current = now.get(new, new)
            if old != new:
                now[old] = current                          # الـ log من الأحدث للأقدم
            files.append((current, num(added), num(deleted)))
        commits.append(dict(sha=sha, who=who, day=day, subject=subject, files=files))
    return commits


def num(text):
    return 0 if text == "-" else int(text)                  # "-" = ملف binary


def names(path):
    """src/{cart.js => price.js} أو a.js => b.js: رجّع (القديم، الجديد)."""
    if " => " not in path:
        return path, path
    if "{" not in path:
        old, new = path.split(" => ")
        return old, new
    before, rest = path.split("{", 1)
    change, after = rest.split("}", 1)
    return tuple((before + part + after).replace("//", "/") for part in change.split(" => "))


def analyse(repo, commits):
    tracked = set(git(repo, "ls-files").splitlines())
    people, hot, owners, weeks = {}, Counter(), defaultdict(set), Counter()
    for c in commits:
        p = people.setdefault(c["who"], dict(commits=0, added=0, deleted=0, last=c["day"]))
        p["commits"] += 1
        p["last"] = max(p["last"], c["day"])
        d = date.fromisoformat(c["day"])
        weeks[(d - timedelta(days=d.weekday())).isoformat()] += 1
        for path, added, deleted in c["files"]:
            p["added"] += added
            p["deleted"] += deleted
            if path in tracked:
                hot[path] += 1
                owners[path].add(c["who"])
    if weeks:                                               # الأسابيع الفاضية تظهر بصفر
        d, end = date.fromisoformat(min(weeks)), date.fromisoformat(max(weeks))
        while d < end:
            weeks.setdefault(d.isoformat(), 0)
            d += timedelta(days=7)
    return dict(
        commits=len(commits),
        people=sorted(({"name": n, **p} for n, p in people.items()), key=lambda p: (-p["commits"], p["name"])),
        weeks=sorted(weeks.items()),
        hot=sorted(hot.items(), key=lambda x: (-x[1], x[0]))[:10],
        alone=sorted((f, *who) for f, who in owners.items() if len(who) == 1 and hot[f] > 1),
        recent=[{k: c[k] for k in ("sha", "who", "day", "subject")} for c in commits[:8]],
    )


CSS = """body{font:16px/1.6 system-ui,sans-serif;max-width:46rem;margin:2rem auto;padding:0 1rem;color:#1c2230}
h1{font-size:1.5rem;margin:0}h2{font-size:1.05rem;margin:2rem 0 .5rem}p{margin:.2rem 0;color:#5b6475}
table{border-collapse:collapse;width:100%}td,th{padding:.35rem .5rem;border-bottom:1px solid #e3e6ec;text-align:left}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}code{font-size:.9em}
.bar{display:grid;grid-template-columns:6.5rem 1fr 2rem;gap:.6rem;align-items:center;margin:.25rem 0}
.bar i{height:.8rem;background:#d9480f;border-radius:2px;min-width:1px}"""


def table(heads, rows):
    cls = lambda v: ' class="n"' if isinstance(v, int) else ""
    first = rows[0] if rows else [""] * len(heads)
    th = "".join(f"<th{cls(v)}>{h}</th>" for h, v in zip(heads, first))
    tr = "".join("<tr>" + "".join(f"<td{cls(v)}>{html.escape(str(v))}</td>" for v in r) + "</tr>" for r in rows)
    return f"<table><tr>{th}</tr>{tr}</table>"


def page(name, data, since):
    top = max((n for _, n in data["weeks"]), default=1)
    bars = "".join(f'<div class="bar"><span>{w}</span><i style="width:{n * 100 // top}%"></i><b>{n}</b></div>'
                   for w, n in data["weeks"])
    alone = table(["File", "Only author"], data["alone"]) if data["alone"] else "<p>None.</p>"
    return f"""<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(name)}: repo report</title>
<style>{CSS}</style>
<h1>{html.escape(name)}</h1><p>{data['commits']} commits by {len(data['people'])} people{f', since {since}' if since else ''}</p>
<h2>Commits per week</h2>{bars}
<h2>People</h2>{table(["Name", "Commits", "Added", "Deleted", "Last"],
    [(p["name"], p["commits"], p["added"], p["deleted"], p["last"]) for p in data["people"]])}
<h2>Most changed files</h2>{table(["File", "Commits"], data["hot"])}
<h2>Files only one person touched</h2>{alone}
<h2>Latest</h2>{table(["Commit", "Date", "Who", "Subject"],
    [(c["sha"], c["day"], c["who"], c["subject"]) for c in data["recent"]])}
</html>"""


def day(text):
    return date.fromisoformat(text).isoformat()             # تاريخ غلط = ValueError، و argparse بيطبعها


def main():
    ap = argparse.ArgumentParser(description="تقرير HTML عن ريبو git")
    ap.add_argument("repo", type=Path)
    ap.add_argument("-o", "--out", type=Path, default=Path("report.html"))
    ap.add_argument("--since", type=day, help="YYYY-MM-DD")
    ap.add_argument("--json", action="store_true", help="اطبع الأرقام JSON بدل ملف HTML")
    a = ap.parse_args()
    if not a.repo.is_dir():
        sys.exit(f"مفيش فولدر: {a.repo}")
    root = Path(git(a.repo, "rev-parse", "--show-toplevel").strip())
    commits = read_commits(root, a.since)
    if not commits:
        sys.exit("مفيش commits في الفترة دي")
    data = analyse(root, commits)
    if a.json:
        print(json.dumps(data, ensure_ascii=False, indent=1))
        return
    a.out.write_text(page(root.name, data, a.since), encoding="utf-8")
    print(f"{a.out}: {data['commits']} commits, {len(data['people'])} people, {len(data['alone'])} one-person files")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    main()
~~~

~~~python test_repo_report.py
import subprocess, sys, tempfile, unittest
from pathlib import Path
import repo_report as r


class Names(unittest.TestCase):
    def test_rename_forms(self):
        self.assertEqual(r.names("src/{cart.js => price.js}"), ("src/cart.js", "src/price.js"))
        self.assertEqual(r.names("{old => new}/a.js"), ("old/a.js", "new/a.js"))
        self.assertEqual(r.names("src/{ => api}/a.js"), ("src/a.js", "src/api/a.js"))
        self.assertEqual(r.names("a.js => b.js"), ("a.js", "b.js"))
        self.assertEqual(r.names("a.js"), ("a.js", "a.js"))

    def test_binary_counts_zero(self):
        self.assertEqual(r.num("-"), 0)


class Repo(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        self.dir = Path(self.tmp.name)
        self.git("init", "-q", "-b", "main")

    def tearDown(self):
        self.tmp.cleanup()

    def git(self, *args):
        subprocess.run(["git", "-c", "user.name=Ali", "-c", "user.email=ali@example.com", *args], cwd=self.dir, check=True)

    def test_html_is_escaped_and_arabic_path(self):
        (self.dir / "ملف.txt").write_text("1\n", encoding="utf-8")
        self.git("add", "."); self.git("commit", "-qm", "feat: <script>alert(1)</script>")
        (self.dir / "ملف.txt").write_text("2\n", encoding="utf-8")
        self.git("commit", "-qam", "fix: two")
        data = r.analyse(self.dir, r.read_commits(self.dir, None))
        self.assertEqual(data["commits"], 2)
        self.assertEqual(data["hot"], [("ملف.txt", 2)])
        self.assertNotIn("<script>", r.page("x", data, None))

    def test_history_follows_renames(self):
        for name in ("a.txt", "b.txt", "c.txt"):
            if name == "a.txt":
                (self.dir / name).write_text("1\n2\n3\n", encoding="utf-8")
                self.git("add", ".")
            else:
                self.git("mv", last, name)
            self.git("commit", "-qm", name)
            last = name
        data = r.analyse(self.dir, r.read_commits(self.dir, None))
        self.assertEqual(data["hot"], [("c.txt", 3)])

    def test_empty_repo_exits(self):
        with self.assertRaises(SystemExit):
            r.read_commits(self.dir, None)


if __name__ == "__main__":
    unittest.main()
~~~

## شغّله

~~~bash
python repo_report.py ~/lab/githistory/shop
python repo_report.py ~/lab/githistory/shop --since 2026-11-09 -o november.html
python test_repo_report.py
~~~

~~~text الناتج
report.html: 10 commits, 3 people, 1 one-person files
november.html: 6 commits, 3 people, 0 one-person files
.....
----------------------------------------------------------------------
Ran 5 tests in 1.952s

OK
~~~

على لينكس والماك اكتب [[python3]].

## الشرح

- **[[%x1f]] و [[%x1e]]:** حرفين مبيتكتبوش في رسالة commit. لو فصلت بـ [[,]] أو [[|]]، أول رسالة فيها الحرف ده هتبوّظ التقطيع.
- **[[--numstat]]:** أرقام بـ tabs. أما [[--stat]] فمعمول للعين: بيقص الأسامي الطويلة ويرسم [[+++]].
- **ملف binary** بيطلع [[-]] بدل الرقم، فـ [[num()]] بترجّع صفر بدل ما [[int("-")]] تقع.
- **تتبّع الاسم:** الـ log ماشي من الأحدث للأقدم. لما نقابل [[src/{cart.js => price.js}]] بنسجّل إن [[cart.js]] بقى اسمه [[price.js]]، فكل الـ commits الأقدم بتتحسب عليه.
- **[[html.escape]]:** رسايل الـ commits كلام ناس تانية. من غيرها رسالة فيها [[<script>]] بتتنفذ في متصفح اللي بيفتح التقرير.
- **[[sys.stdout.reconfigure]]:** على ويندوز الناتج لما يروح لملف أو pipe ممكن يبقى [[cp1252]]، والعربي بيقع بـ [[UnicodeEncodeError]].

## غلطتين حصلوا فعلًا وأنا ببنيها

1. **الملف العربي اختفى من التقرير.** التست كان مستني [[ملف.txt]] بعدد ٢ ولقى قايمة فاضية. السبب: git بيطبع الأسامي اللي مش إنجليزي كأرقام ([[\331\205...]]) إلا لو [[core.quotePath=false]]، وكنت حاطها في [[ls-files]] بس ومش في [[log]]، فالاسمين مطابقوش بعض. الحل إنها بقت في دالة [[git()]] نفسها، فكل الأوامر بتاخدها.
2. **[[price.js]] كان محسوب له commit ٢ بدل ٦.** الأربعة التانيين باسم [[cart.js]] القديم، والكود كان بيرميهم لأن الاسم مش موجود دلوقتي. الحل هو تتبّع الاسم اللي فوق، ومعاه تست بيغيّر الاسم مرتين ورا بعض.

## الأخطاء

~~~text
$ python repo_report.py nope
مفيش فولدر: nope
$ python repo_report.py .            (فولدر مش ريبو)
git rev-parse: fatal: not a git repository (or any of the parent directories): .git
$ python repo_report.py shop --since 9-11
repo_report.py: error: argument --since: invalid day value: '9-11'
~~~` },
        { lvl: 'فكرة', t: R`خريطة ريبو جديد في نص ساعة`, what: R`دخلت مشروع عمره سنين. اكتب [[MAP.md]] من صفحة واحدة تجاوب: المشروع بيعمل إيه، والشغل فين دلوقتي، والملفات اللي كله بيلمسها، ومين يتسأل عن إيه، وأكتر حاجة غريبة لقيتها وقصتها. وكل معلومة جنبها الأمر اللي طلّعها.`, done: R`زميل ماشافش المشروع قدر يعرف من الصفحة يبدأ منين ويسأل مين، وكل رقم فيها يقدر يتأكد منه بأمر مكتوب جنبه.`, ext: R`اعملها لمشروع open source بتستخدمه، وابعت أول PR صغير من اللي فهمته (درس «fork و upstream»).`, sol: R`## نسخة نموذجية على ريبو المعمل

~~~text MAP.md
# shop

حساب إجمالي السلة بالضريبة، وكوبونات، وبحث في المنتجات.

## الشغل فين دلوقتي
- أول commit 2026-11-01، وآخر إصدار v1.0.0 في 2026-11-05، وبعده 8 commits لسه مانزلوش.
- main عندي قدام الـ remote بـ 1 (تقريب الإجمالي)، لسه ماترفعش.
- feature/gift مفتوح (Sara، 2026-11-22)، بيتدمج من غير conflict.

## الملفات المهمة
- src/price.js: القلب، 6 commits من 10. كان اسمه cart.js لحد 2026-11-17.
- src/search.js: Mona بس اللي لمسته. لو مشيت محدش يعرفه.

## أسأل مين
- الأسعار: Ahmed (71% من السطور)، والضريبة تحديدًا Sara.
- البحث: Mona.

## أغرب حاجة
- TAX كانت 0.10 وبقت 0.14 يوم 2026-11-09: الفاتورة كانت بتطلع أقل من الكاشير (Closes #7).
~~~

## كل سطر جه منين

| المعلومة | الأمر |
|---|---|
| أول commit | [[git log --reverse --format='%h %as %s' \| head -n 1]] |
| الإصدارات | [[git tag --sort=-creatordate]] و [[git describe --tags]] |
| اللي لسه مانزلش | [[git rev-list --count v1.0.0..main]] |
| لسه ماترفعش | [[git log --oneline @{u}..]] |
| حالة الـ branches | [[branches.sh]] |
| أكتر ملفات بتتغيّر | [[repo_report.py]] |
| أسأل مين | [[who-knows.sh]] |
| قصة الضريبة | [[git log -L 1,1:src/price.js]] |

~~~text git log -L 1,1:src/price.js -s --format='%h %as %an: %s%n%b'
f4a9317 2026-11-09 Sara: fix: tax rate is 14%
الفاتورة كانت بتطلع أقل من الكاشير.

Closes #7

0aae5d8 2026-11-03 Sara: feat: add tax to total
~~~

## ليه بالشكل ده

- **صفحة واحدة:** خريطة من ١٠ صفحات محدش بيقراها، ومحدش بيحدّثها.
- **أمر جنب كل معلومة:** الأرقام بتقدم. اللي بيقرا بعد شهرين يعيد الأمر بدل ما يصدّق الصفحة.
- **«أغرب حاجة» مقصودة:** البحث ورا سطر واحد غريب بيعلّمك عن المشروع أكتر من قراية الـ README.
- **الغلط الشائع:** تكتب «فلان أكتر واحد عمل commits» كأنها مهارة. الرقم ده بيقول مين لمس الملف، مش مين أحسن.` },
      ],
      items: [
        {
          cmd: "HEAD~2 و @{u} و commit:file",
          title: "سمّي أي commit من غير ما تنسخ هاش: HEAD~2 و ^2 و @{u} و :/text و commit:file",
          learn: R`توصل لأي commit أو نسخة ملف بالاسم المناسب، وتعرف ليه نفس الاسم بيتكسر في cmd و PowerShell و Git Bash.`,
          out: R`[[git show -s --oneline HEAD~3]] بيطبع [[b83169d style: indent with 4 spaces]]، و [[git show v1.0.0:src/cart.js]] بيطبع الملف زي ما كان في الإصدار، مع إنه اتغيّر اسمه بعدها.`,
          desc: R`أي أمر git بياخد commit، بياخد **اسم** يوصّل له، مش لازم هاش. [[HEAD]] هو اللي انت واقف عليه، و [[HEAD~2]] قبله بخطوتين، و [[@{u}]] آخر حاجة تعرفها عن الـ branch ده على الـ remote، و [[:/coupon]] آخر commit رسالته فيها الكلمة دي. ولو حطيت بعد الاسم [[:]] ومسار، بتوصل لنسخة الملف في الـ commit ده.

الأسماء دي بتتكتب في [[log]] و [[show]] و [[diff]] و [[reset]] و [[rebase]] و [[restore]] بنفس الشكل، فتتعلمها مرة. والفخ إن [[^]] و [[{}]] ليهم معنى عند الـ shell نفسه، فنفس الأمر ممكن يدّي commit **غلط** في cmd أو PowerShell من غير أي رسالة.`,
          example: R`git show -s --oneline HEAD~3
git show -s --oneline "afe9ffb^2"
git log --oneline "@{u}.."
git rev-parse --abbrev-ref "@{-1}"
git show -s --oneline ":/^feat: add coupon"
git show v1.0.0:src/cart.js
git rev-parse --short "v1.0.0^{commit}"`,
          lines: [
            R`[[HEAD~3]]: من مكانك ارجع ٣ خطوات على الـ parent الأول. و [[show -s]] بيطبع بيانات الـ commit بس من غير الـ diff.`,
            R`[[^2]]: الـ parent **التاني** لـ merge commit، يعني آخر commit في الـ branch اللي اتدمج. الـ quotes عشان [[^]] ليها معنى في cmd.`,
            R`[[@{u}]] اختصار [[@{upstream}]]: الـ branch اللي انت مربوط بيه على الـ remote. و [[..]] بعدها معناها «من هناك لحد عندي»، يعني اللي لسه ماترفعش.`,
            R`[[@{-1}]]: الـ branch اللي كنت عليه قبل ده. هو نفسه [[-]] في [[git switch -]].`,
            R`[[:/text]]: أحدث commit رسالته بتطابق الـ regex ده، من أي branch. و [[^]] هنا بتاعة الـ regex: أول الرسالة.`,
            R`[[commit:path]]: محتوى الملف في الـ commit ده. مبيغيّرش أي حاجة عندك، بيطبع بس.`,
            R`[[^{commit}]]: لو الاسم tag عليه رسالة، وصّلني للـ commit اللي وراه. بيطلع [[01e8f57]].`,
          ],
          try: R`اعمل المعمل اللي تحت، واتأكد إن أول سطر في [[git log]] عندك [[1803a03]]. وبعدين وصل للـ commits دي من غير هاش: أول commit في الـ branch اللي اتدمج، وآخر commit رسالته فيها [[tax]]، و [[src/search.js]] قبل ما يتصلّح.`,
          sol: R`- أول commit في الـ branch اللي اتدمج: [["afe9ffb^2~1"]] بيطبع [[cbf35ab feat: add search]]. دخلنا على الـ parent التاني ([[^2]]) ورجعنا خطوة ([[~1]]).
- آخر commit فيه [[tax]]: [[git show -s --oneline ":/tax"]] بيطبع [[f4a9317 fix: tax rate is 14%]].
- الملف قبل التصليح: [[git show "eec1806^:src/search.js"]].

لو الهاش عندك مختلف، شوف [[git config --get commit.gpgsign]]: التوقيع بيدخل في حساب الهاش، فبيغيّره.`,
          teach: R`## المعمل: ريبو [[shop]] بهاشات ثابتة

كل دروس الوحدة دي على ريبو واحد. السكربت ده بيبنيه بأسامي وتواريخ محددة، والهاش بيتحسب من المحتوى والاسم والتاريخ، فالهاشات هتطلع عندك **هي هي** اللي في الدروس.

احفظه باسم [[make.sh]] في [[~/lab/githistory]]، وشغّله من Git Bash أو لينكس أو الماك:

~~~bash make.sh
#!/bin/sh
# ريبو shop بتواريخ ثابتة: الهاشات هتطلع عندك زي ما هي في الدروس
set -e
[ -e shop ] && { echo "shop موجود قبل كده: شغّله في فولدر جديد" >&2; exit 1; }
git init -q --bare -b main shop.git
git init -q -b main shop
cd shop
git config core.autocrlf false
git config user.name Ahmed
git config user.email ahmed@example.com
git remote add origin ../shop.git
mkdir src

who() { # who <الاسم> <الإيميل> <التاريخ>
  GIT_AUTHOR_NAME=$1 GIT_AUTHOR_EMAIL=$2 GIT_AUTHOR_DATE="$3T10:00:00+0200"
  GIT_COMMITTER_NAME=$1 GIT_COMMITTER_EMAIL=$2 GIT_COMMITTER_DATE="$3T10:00:00+0200"
  export GIT_AUTHOR_NAME GIT_AUTHOR_EMAIL GIT_AUTHOR_DATE GIT_COMMITTER_NAME GIT_COMMITTER_EMAIL GIT_COMMITTER_DATE
}

who Ahmed ahmed@example.com 2026-11-01
echo "# shop" > README.md
cat > src/cart.js <<'EOF'
export function total(items) {
  let sum = 0
  for (const i of items) sum += i.price * i.qty
  return sum
}
EOF
git add . && git commit -q -m "init shop"

who Sara sara@example.com 2026-11-03
cat > src/cart.js <<'EOF'
const TAX = 0.10

export function total(items) {
  let sum = 0
  for (const i of items) sum += i.price * i.qty
  return sum * (1 + TAX)
}
EOF
git commit -q -am "feat: add tax to total"

who Ahmed ahmed@example.com 2026-11-05
cat > src/coupon.js <<'EOF'
const CODES = { SAVE10: 0.10 }

export function applyCoupon(sum, code) {
  return sum * (1 - (CODES[code] || 0))
}
EOF
git add . && git commit -q -m "feat: add coupon"
git tag -a v1.0.0 -m "v1.0.0"

git switch -q -c feature/search
who Mona mona@example.com 2026-11-08
cat > src/search.js <<'EOF'
export function search(items, text) {
  return items.filter(i => i.name.includes(text))
}
EOF
git add . && git commit -q -m "feat: add search"
who Mona mona@example.com 2026-11-10
cat > src/search.js <<'EOF'
export function search(items, text) {
  const t = text.toLowerCase()
  return items.filter(i => i.name.toLowerCase().includes(t))
}
EOF
git commit -q -am "fix: search ignores case"

git switch -q main
who Sara sara@example.com 2026-11-09
sed 's/0\.10/0.14/' src/cart.js > tmp && cat tmp > src/cart.js && rm tmp
git commit -q -am "fix: tax rate is 14%" -m "الفاتورة كانت بتطلع أقل من الكاشير.

Closes #7"

who Ahmed ahmed@example.com 2026-11-12
git merge -q --no-ff -m "Merge branch 'feature/search'" feature/search
git branch -q -d feature/search

who Ahmed ahmed@example.com 2026-11-14
sed 's/^  /    /' src/cart.js > tmp && cat tmp > src/cart.js && rm tmp
git commit -q -am "style: indent with 4 spaces"

who Sara sara@example.com 2026-11-17
git mv src/cart.js src/price.js
git commit -q -m "refactor: rename cart.js to price.js"

who Mona mona@home.example 2026-11-20
echo "Coupons: SAVE10 gives 10% off." >> README.md
git commit -q -am "docs: explain coupons"
git push -q -u origin main

git switch -q -c feature/gift
who Sara sara@example.com 2026-11-22
cat > src/gift.js <<'EOF'
export function useGift(sum, gift) {
  return Math.max(0, sum - gift.value)
}
EOF
git add . && git commit -q -m "feat: add gift cards"

git switch -q main
who Ahmed ahmed@example.com 2026-11-24
sed 's/return sum \* (1 + TAX)/return Math.round(sum * (1 + TAX) * 100) \/ 100/' src/price.js > tmp && cat tmp > src/price.js && rm tmp
git commit -q -am "fix: round total to 2 decimals"
git log --oneline --graph --all
~~~

~~~text sh make.sh
* 1803a03 fix: round total to 2 decimals
| * 5d117a1 feat: add gift cards
|/  
* e233c3b docs: explain coupons
* a340f3b refactor: rename cart.js to price.js
* b83169d style: indent with 4 spaces
*   afe9ffb Merge branch 'feature/search'
|\  
| * eec1806 fix: search ignores case
| * cbf35ab feat: add search
* | f4a9317 fix: tax rate is 14%
|/  
* 01e8f57 feat: add coupon
* 0aae5d8 feat: add tax to total
* 6f54708 init shop
~~~

مش محتاج تفهم السكربت دلوقتي. اللي يهمك من الرسمة: ٣ أشخاص، و merge واحد ([[afe9ffb]])، وإصدار [[v1.0.0]] على [[01e8f57]]، و branch لسه ماتدمجش ([[feature/gift]])، و [[main]] عندك قدام الـ remote بواحد.

اتجرّب على Git Bash في ويندوز (Git 2.56) و PowerShell 7، وعلى [[ubuntu:24.04]] (Git 2.43): نفس الهاشات في الاتنين.

### ليه الهاش ثابت: [[GIT_AUTHOR_DATE]] و [[GIT_COMMITTER_DATE]]

دالة [[who]] في السكربت بتحط ٦ متغيّرات بيئة، و git بيقراها قبل الإعدادات:

| المتغيّر | بيحدد |
|---|---|
| [[GIT_AUTHOR_NAME]] و [[GIT_AUTHOR_EMAIL]] | مين كتب الشغل |
| [[GIT_AUTHOR_DATE]] | كتبه إمتى |
| [[GIT_COMMITTER_NAME]] و [[GIT_COMMITTER_EMAIL]] | مين عمل الـ commit نفسه |
| [[GIT_COMMITTER_DATE]] | عمله إمتى |

من غيرهم التاريخ بيبقى «دلوقتي»، والهاش بيختلف كل مرة. وده معناه كمان إن أي حد يقدر يكتب أي اسم وأي تاريخ: التاريخ في [[git log]] كلام صاحبه، مش إثبات. الإثبات بالتوقيع.

---

## ١. امشي لورا: [[~]] و [[^]]

~~~text git log --oneline -1 HEAD~1
e233c3b docs: explain coupons
~~~

~~~text git log --oneline -1 HEAD~3
b83169d style: indent with 4 spaces
~~~

- [[~3]]: ٣ خطوات لورا، وكل خطوة على الـ parent **الأول**.
- [[^]] لوحدها زي [[~1]] بالظبط.

الفرق بيظهر في الـ merge commit بس، لأن ليه parent اتنين:

~~~text
                      afe9ffb          (الـ merge)
                     /       \
   afe9ffb^  f4a9317         eec1806  afe9ffb^2
                             cbf35ab  afe9ffb^2~1
~~~

- [[^2]]: الـ parent رقم ٢، يعني «ادخل الناحية التانية».
- [[~2]]: خطوتين في نفس الناحية.

~~~text git log --oneline -1 afe9ffb^2~1
cbf35ab feat: add search
~~~

واللي ملوش parent تاني بيقع:

~~~text git log --oneline -1 HEAD^3
fatal: ambiguous argument 'HEAD^3': unknown revision or path not in the working tree.
Use '--' to separate paths from revisions, like this:
'git <command> [<revision>...] -- [<file>...]'
~~~

الرسالة دي **نفسها** بتطلع لأي اسم git مالقاهوش: غلطة في اسم branch، أو هاش مش موجود، أو ملف اتمسح. «ambiguous» معناها إنه مش عارف ده commit ولا ملف.

---

## ٢. الـ remote والـ branch اللي فات

| الاسم | بيشاور على | في المعمل |
|---|---|---|
| [[@]] | [[HEAD]] بالظبط | [[1803a03]] |
| [[@{u}]] أو [[@{upstream}]] | الـ branch المربوط على الـ remote | [[origin/main]] |
| [[@{push}]] | اللي [[git push]] هيكتب عليه (بيختلف لو شغّال من fork) | [[origin/main]] |
| [[@{-1}]] | الـ branch اللي كنت عليه قبل ده | [[feature/gift]] |
| [[main@{1}]] | [[main]] كان فين قبل آخر حركة | من الـ reflog |
| [[main@{2026-11-18}]] | [[main]] كان فين في التاريخ ده | [[a340f3b]] |

~~~text git rev-parse --abbrev-ref @{u}
origin/main
~~~

[[git rev-parse]] هو «المترجم»: بياخد أي اسم ويطلّع الهاش. ولو شاكك في اسم قبل ما تحطه في [[reset]]، ترجمه بيه الأول. و [[--abbrev-ref]] بيطلّع اسم الـ branch بدل الهاش، و [[--symbolic-full-name]] بيطلّعه كامل ([[refs/remotes/origin/main]]).

وخد بالك: [[main@{...}]] بيقرا من الـ **reflog**، وده سجل على جهازك انت. على جهاز تاني أو clone جديد مش هيلاقي حاجة.

---

## ٣. بالرسالة: [[:/text]] و [[^{/text}]]

~~~text git show -s --oneline ':/coupon'
e233c3b docs: explain coupons
~~~

جاب [[docs]] مش [[feat: add coupon]]، لأنه بياخد **الأحدث** اللي بيطابق. حدّد أكتر:

~~~text git show -s --oneline ':/^feat: add coupon'
01e8f57 feat: add coupon
~~~

- [[:/text]]: بيدوّر في كل الـ branches.
- [[HEAD^{/text}]]: نفس الفكرة بس من اللي انت واقف عليه ولورا، فمستحيل يجيبلك commit من branch تاني.

---

## ٤. نسخة ملف قديمة: [[commit:path]]

~~~text git show v1.0.0:src/cart.js
const TAX = 0.10

export function total(items) {
  let sum = 0
  for (const i of items) sum += i.price * i.qty
  return sum * (1 + TAX)
}
~~~

ده الملف يوم الإصدار. ودلوقتي اسمه اتغيّر، فنفس المسار مش موجود:

~~~text git show HEAD:src/cart.js
fatal: path 'src/cart.js' does not exist in 'HEAD'
~~~

- المسار دايمًا من **أول الريبو**، مش من الفولدر اللي انت فيه. ولو عايزه من مكانك اكتب [[./]]:

~~~text من جوه src: git show HEAD:price.js
fatal: path 'src/price.js' exists, but not 'price.js'
hint: Did you mean 'HEAD:src/price.js' aka 'HEAD:./price.js'?
~~~

- [[:src/price.js]] من غير commit قبل الـ [[:]] يعني النسخة اللي في الـ index (اللي عملتلها [[add]]).
- ولحفظها في ملف: [[git show v1.0.0:src/cart.js > old-cart.js]].

---

## ٥. الهاش المختصر والـ tag

- أقل هاش مختصر **٤ حروف**، ولازم يكون مميّز. [[e23]] بيطلّع [[Needed a single revision]].
- الـ tag اللي عليه رسالة (annotated) object لوحده، مش commit:

~~~text git cat-file -t v1.0.0
tag
~~~

أغلب الأوامر بتعدّي منه للـ commit لوحدها. بس لو محتاج هاش الـ commit نفسه في سكربت: [["v1.0.0^{commit}"]]. ومن غيرها [[git rev-parse v1.0.0]] بيطلّع هاش الـ tag، والمقارنة بهاش commit هتطلع «مختلفين» وهما نفس المكان.

---

## ٦. الـ shell بياكل الرموز

دي أخطر حتة في الدرس، لأن بعضها مبيطلعش غلط، بيدّيك commit **تاني**:

| اللي كتبته | فين | حصل إيه |
|---|---|---|
| [[HEAD^]] | cmd | بيطبع [[1803a03]]، يعني [[HEAD]] نفسه! [[^]] في cmd حرف هروب فبيتشال. |
| [[v1.0.0^{commit}]] | PowerShell | طبع [[0aae5d8]] (اللي **قبل** الإصدار)، وبعده سطر غريب فيه [[-encodedCommand]]. الـ [[{commit}]] اتحسبت script block. |
| [[@{u}..]] | PowerShell | [[Missing '=' operator after key in hash literal]]، لأن [[@{}]] عنده hashtable. |
| [[main@{u}]] | PowerShell | وصلت لـ git كأنها [[main@]] ووقع. |

القاعدة: **أي اسم فيه [[^]] أو [[{]] حطه في quotes.** وفي cmd استخدم [[HEAD~1]] بدل [[HEAD^]]. [[~]] مبيحصلهاش حاجة في أي shell.

تخيّل [[git reset --hard HEAD^]] من cmd: مش هيشيل الـ commit، وانت هتفتكر إنه اتشال.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| قبل ٣ commits | [[HEAD~3]] |
| الـ branch اللي اتدمج | [["<merge>^2"]] |
| آخر حاجة على الـ remote | [["@{u}"]] |
| الـ branch اللي فات | [["@{-1}"]] |
| بالرسالة | [[":/text"]] |
| ملف من إصدار | [[v1.0.0:src/cart.js]] |
| commit ورا tag | [["v1.0.0^{commit}"]] |
| تتأكد من أي اسم | [[git rev-parse --short "<name>"]] |`,
          deep: {
            why: R`نسخ الهاش من [[git log]] كل مرة بطيء، وبيخليك تشتغل على commit قديم من غير ما تاخد بالك. الاسم بيقول **قصدك** («اللي على الـ remote»، «قبل الأخير»)، وبيفضل صح لما التاريخ يتحرك. وده كمان اللي بيخلّي سكربت يشتغل على أي ريبو.`,
            how: R`git بيجرّب الاسم بالترتيب: ملف في [[.git/]] زي [[HEAD]]، وبعدين [[refs/tags/]]، وبعدين [[refs/heads/]]، وبعدين [[refs/remotes/]]، وبعدين هاش مختصر. وبعد ما يوصل لـ object بيطبّق اللي بعده من الشمال لليمين: [[~2]] بيمشي parents، و [[^2]] بيختار parent، و [[^{commit}]] بيفك tag، و [[:path]] بيدخل جوه الـ tree. عشان كده [[afe9ffb^2~1]] بيتقري خطوة خطوة.`,
            when: R`[[HEAD~n]] في [[reset]] و [[rebase -i]] و [[diff]]. و [[@{u}]] قبل كل push. و [[commit:file]] لما تحتاج نسخة قديمة تقارن بيها من غير ما تغيّر الـ branch. و [[:/]] لما تفتكر الرسالة ومش فاكر الهاش.`,
            mistakes: R`تخلط بين [[~2]] (خطوتين) و [[^2]] (الـ parent التاني). و [[HEAD^]] في cmd. وتنسى الـ quotes حوالين [[@{u}]] في PowerShell. وتستخدم [[:/text]] مع [[reset]] من غير ما تترجمه الأول، فيطلع commit من branch تاني. وتكتب المسار بعد [[:]] من الفولدر اللي انت فيه مش من أول الريبو.`,
          },
          ref: [
            { t: "git docs: gitrevisions", url: "https://git-scm.com/docs/gitrevisions" },
            { t: "Pro Git: Revision Selection", url: "https://git-scm.com/book/en/v2/Git-Tools-Revision-Selection" },
            { t: "git docs: git-rev-parse", url: "https://git-scm.com/docs/git-rev-parse" },
          ],
          pre: ["git/git log", { to: "git/git reflog", why: R`منه بييجي [[main@{1}]] و [[HEAD@{1}]]` }],
          practice: [
            { lvl: 'سريع', t: R`من غير ما تشغّل: على رسمة المعمل، إيه الـ commit اللي كل اسم بيوصّل له؟ [[HEAD~2]]، و [["HEAD~5"]]، و [["afe9ffb^"]]، و [["afe9ffb^2"]]، و [["HEAD~4^2~1"]].`, done: R`الخمسة طلعوا صح لما اتأكدت بـ [[git show -s --oneline]].`, sol: R`| الاسم | الـ commit | الطريق |
|---|---|---|
| [[HEAD~2]] | [[a340f3b]] | [[1803a03]] ثم [[e233c3b]] ثم [[a340f3b]] |
| [[HEAD~5]] | [[f4a9317]] | عدّينا على الـ merge ومشينا على الـ parent الأول |
| [[afe9ffb^]] | [[f4a9317]] | الأول = الـ branch اللي كنت عليه وقت الدمج (main) |
| [[afe9ffb^2]] | [[eec1806]] | التاني = الـ branch اللي اتدمج |
| [[HEAD~4^2~1]] | [[cbf35ab]] | [[HEAD~4]] هو الـ merge، وادخل التاني، وارجع خطوة |

الغلط الشائع: تفتكر إن [[HEAD~5]] ممكن يدخل على [[eec1806]]. [[~]] عمره ما بيدخل الناحية التانية.` },
            { lvl: 'تطبيق', t: R`زميلك فاتح cmd، وكتب [[git diff HEAD^ HEAD]] عشان يشوف آخر commit، وطلع فاضي. ليه؟ اديله أمرين صح: واحد يشتغل في cmd، وواحد يشتغل في كل الـ shells.`, done: R`شرحت السبب في سطر، والأمرين بيطلّعوا تعديل [[src/price.js]].`, sol: R`**السبب:** في cmd حرف [[^]] للهروب، فبيتشال والأمر بيوصل [[git diff HEAD HEAD]]، ومفيش فرق بين الـ commit ونفسه. مفيش رسالة غلط لأن الأمر صحيح، بس مش اللي انت عايزه.

~~~bash
git diff HEAD^^ HEAD      # cmd بس: ^^ بتوصل ^ واحدة
git diff HEAD~1 HEAD      # كل الـ shells
~~~

~~~text git diff HEAD~1 HEAD --stat
 src/price.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

اختار [[~1]] دايمًا. نفس الأمر ممكن يتنسخ لسكربت أو لزميل على shell تاني.` },
            { lvl: 'تطبيق', t: R`العميل بيقول «الحساب في الإصدار اللي فات كان أحسن». طلّع نسخة الملف من [[v1.0.0]] في [[old-cart.js]] من غير ما تغيّر الـ branch ولا تلمس ملفاتك، وقارنها بـ [[src/price.js]] الحالي.`, done: R`[[git status -s]] بيطبع [[?? old-cart.js]] بس، والمقارنة بتوري إن الضريبة بقت 0.14 وفيه تقريب.`, sol: R`~~~bash
git show v1.0.0:src/cart.js > old-cart.js
git diff --no-index old-cart.js src/price.js
~~~

~~~text git diff --no-index --stat
 old-cart.js => src/price.js | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
~~~

- [[git diff --no-index]]: قارن ملفين عاديين، حتى لو git مش متابعهم.
- وممكن من غير ملف أصلًا: [[git diff v1.0.0:src/cart.js HEAD:src/price.js]]. ده بيقارن نسختين من التاريخ مباشرة.

**الغلط الشائع:** [[git checkout v1.0.0]]. ده بينقل الريبو كله لورا وبيسيبك في [[detached HEAD]]، وانت محتاج ملف واحد.

وعلى PowerShell 5.1 الـ [[>]] بيكتب الملف UTF-16، والمقارنة بتقول إن كله اتغيّر. استخدم PowerShell 7 أو Git Bash.` },
            { lvl: 'تطبيق', t: R`دوّر بنفسك في [[git help revisions]]: الفرق بين [[<rev>^@]] و [[<rev>^!]] إيه؟ وجرّبهم على [[afe9ffb]].`, done: R`كتبت الفرق في سطرين، وناتج [[git log --oneline "afe9ffb^!"]] عندك سطر واحد.`, sol: R`- [[<rev>^@]]: **كل** الـ parents بتوع الـ commit، من غيره هو.
- [[<rev>^!]]: الـ commit ده **لوحده**، يعني هو ومن غير كل الـ parents.

~~~text git log --oneline afe9ffb^!
afe9ffb Merge branch 'feature/search'
~~~

مفيد مع [[diff]]: [[git diff "1803a03^!"]] بيوري اللي الـ commit ده عمله بس، من غير ما تكتب الهاش مرتين.` },
            { lvl: 'تحدي', t: R`ابني [[what.sh <name>]]: بياخد أي اسم ([[v1.0.0]] أو [[:/tax]] أو [[HEAD:src]] أو هاش مختصر) ويقول نوعه، ولو بيوصل لـ commit يطبع الهاش والتاريخ والشخص والرسالة. ولو الاسم مش موجود: رسالة ورقم خروج ١.`, done: R`[[v1.0.0]] بيطبع النوع [[tag]] والـ commit اللي وراه، و [[HEAD:src]] بيقول [[tree]] من غير ما يقع، و [[180]] (٣ حروف) بيترفض.`, sol: R`~~~bash what.sh
#!/bin/sh
# what.sh <اسم>: الاسم ده بيشاور على إيه؟
[ $# -eq 1 ] || { echo "الاستخدام: sh what.sh <اسم>" >&2; exit 2; }
hash=$(git rev-parse --verify -q "$1") || { echo "مفيش حاجة اسمها: $1" >&2; exit 1; }
echo "النوع: $(git cat-file -t "$hash")"
commit=$(git rev-parse --verify -q "$hash^{commit}" 2>/dev/null) || { echo "مش commit، فمالوش تاريخ"; exit 0; }
git show -s --date=short --format='commit: %h%n%ad %an: %s' "$commit"
~~~

~~~text sh what.sh v1.0.0
النوع: tag
commit: 01e8f57
2026-11-05 Ahmed: feat: add coupon
~~~

~~~text sh what.sh ':/tax'
النوع: commit
commit: f4a9317
2026-11-09 Sara: fix: tax rate is 14%
~~~

~~~text sh what.sh HEAD:src
النوع: tree
مش commit، فمالوش تاريخ
~~~

- [[rev-parse --verify -q]]: يا يطلّع هاش واحد، يا يرجّع ١ من غير رسالة. ده اللي تستخدمه في أي سكربت.
- **ليه نترجم الاسم لهاش الأول؟** أول نسخة كتبت [[git cat-file -t "$1"]] على طول، ووقعت على [[:/tax]] بـ [[Not a valid object name]]، مع إن [[rev-parse]] بيفهمه. فترجم مرة في الأول، وكل الأوامر بعدها تاخد الهاش.
- [[^{commit}]]: بيفشل مع tree أو blob، وده بالظبط الفحص اللي محتاجينه.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`set -e
[ -e shop ] && { echo "shop موجود قبل كده: شغّله في فولدر جديد" >&2; exit 1; }
git init -q --bare -b main shop.git
git init -q -b main shop
cd shop
git config core.autocrlf false
git config user.name Ahmed
git config user.email ahmed@example.com
git remote add origin ../shop.git
mkdir src

who() { # who <الاسم> <الإيميل> <التاريخ>
  GIT_AUTHOR_NAME=$1 GIT_AUTHOR_EMAIL=$2 GIT_AUTHOR_DATE="$3T10:00:00+0200"
  GIT_COMMITTER_NAME=$1 GIT_COMMITTER_EMAIL=$2 GIT_COMMITTER_DATE="$3T10:00:00+0200"
  export GIT_AUTHOR_NAME GIT_AUTHOR_EMAIL GIT_AUTHOR_DATE GIT_COMMITTER_NAME GIT_COMMITTER_EMAIL GIT_COMMITTER_DATE
}

who Ahmed ahmed@example.com 2026-11-01
echo "# shop" > README.md
cat > src/cart.js <<'EOF'
export function total(items) {
  let sum = 0
  for (const i of items) sum += i.price * i.qty
  return sum
}
EOF
git add . && git commit -q -m "init shop"

who Sara sara@example.com 2026-11-03
cat > src/cart.js <<'EOF'
const TAX = 0.10

export function total(items) {
  let sum = 0
  for (const i of items) sum += i.price * i.qty
  return sum * (1 + TAX)
}
EOF
git commit -q -am "feat: add tax to total"

who Ahmed ahmed@example.com 2026-11-05
cat > src/coupon.js <<'EOF'
const CODES = { SAVE10: 0.10 }

export function applyCoupon(sum, code) {
  return sum * (1 - (CODES[code] || 0))
}
EOF
git add . && git commit -q -m "feat: add coupon"
git tag -a v1.0.0 -m "v1.0.0"

git switch -q -c feature/search
who Mona mona@example.com 2026-11-08
cat > src/search.js <<'EOF'
export function search(items, text) {
  return items.filter(i => i.name.includes(text))
}
EOF
git add . && git commit -q -m "feat: add search"
who Mona mona@example.com 2026-11-10
cat > src/search.js <<'EOF'
export function search(items, text) {
  const t = text.toLowerCase()
  return items.filter(i => i.name.toLowerCase().includes(t))
}
EOF
git commit -q -am "fix: search ignores case"

git switch -q main
who Sara sara@example.com 2026-11-09
sed 's/0\.10/0.14/' src/cart.js > tmp && cat tmp > src/cart.js && rm tmp
git commit -q -am "fix: tax rate is 14%" -m "الفاتورة كانت بتطلع أقل من الكاشير.

Closes #7"

who Ahmed ahmed@example.com 2026-11-12
git merge -q --no-ff -m "Merge branch 'feature/search'" feature/search
git branch -q -d feature/search

who Ahmed ahmed@example.com 2026-11-14
sed 's/^  /    /' src/cart.js > tmp && cat tmp > src/cart.js && rm tmp
git commit -q -am "style: indent with 4 spaces"

who Sara sara@example.com 2026-11-17
git mv src/cart.js src/price.js
git commit -q -m "refactor: rename cart.js to price.js"

who Mona mona@home.example 2026-11-20
echo "Coupons: SAVE10 gives 10% off." >> README.md
git commit -q -am "docs: explain coupons"
git push -q -u origin main

git switch -q -c feature/gift
who Sara sara@example.com 2026-11-22
cat > src/gift.js <<'EOF'
export function useGift(sum, gift) {
  return Math.max(0, sum - gift.value)
}
EOF
git add . && git commit -q -m "feat: add gift cards"

git switch -q main
who Ahmed ahmed@example.com 2026-11-24
sed 's/return sum \* (1 + TAX)/return Math.round(sum * (1 + TAX) * 100) \/ 100/' src/price.js > tmp && cat tmp > src/price.js && rm tmp
git commit -q -am "fix: round total to 2 decimals"
git log --oneline --graph --all
git show -s --oneline HEAD~3
git show -s --oneline "afe9ffb^2~1"
git rev-parse --abbrev-ref "@{u}"
git show -s --oneline ":/^feat: add coupon"
git show v1.0.0:src/cart.js | head -n 1
git rev-parse --short "v1.0.0^{commit}"
git show HEAD:src/cart.js 2>&1 || true`, expect: [R`1803a03`, R`b83169d style: indent with 4 spaces`, R`cbf35ab feat: add search`, R`origin/main`, R`01e8f57 feat: add coupon`, R`const TAX = 0.10`, R`does not exist in 'HEAD'`] },
          ],
        },
        {
          cmd: "A..B و A...B و merge-base",
          title: "إيه اللي عندي ومش عندك؟ A..B و A...B و merge-base و branch --contains",
          learn: R`تعرف اللي هيطلع في الـ push، واللي الـ PR عمله فعلًا، والإصلاح ده نزل في أنهي إصدار، وأنهي branch ينفع يتمسح.`,
          out: R`[[git log --oneline main..feature/gift]] بيطبع commit واحد، و [[git merge-base --is-ancestor f4a9317 v1.0.0]] بيرجّع ١: الإصلاح مش في الإصدار.`,
          desc: R`[[A..B]] معناها «الـ commits اللي في B ومش في A». ودي إجابة أغلب أسئلة الشغل: [[@{u}..]] هو اللي لسه ماترفعش، و [[v1.0.0..main]] هو اللي هينزل في الإصدار الجاي، و [[main..feature/x]] هو شغل الـ branch.

[[A...B]] بتلات نقط معناها «اللي عند واحد فيهم بس». و [[git merge-base]] بيطلّع النقطة اللي اتفرّقوا منها. والفخ الكبير: **في [[git diff]] النقط معناها حاجة تانية خالص**، وده سبب سكربتات كتير بتطلع ملفات الـ PR غلط.`,
          example: R`git log --oneline main..feature/gift
git log --oneline --left-right main...feature/gift
git log --oneline --branches --not --remotes
git merge-base main feature/gift
git diff --stat main...feature/gift
git merge-base --is-ancestor f4a9317 v1.0.0
git branch --contains f4a9317
git branch --no-merged main`,
          lines: [
            R`اللي في [[feature/gift]] ومش في [[main]]: شغل الـ branch بس.`,
            R`الناحيتين: [[<]] قدام اللي في الشمال (main) بس، و [[>]] قدام اللي في اليمين بس.`,
            R`كل اللي على الـ branches عندك ومش على أي remote: لو الجهاز ضاع، دول اللي هيضيعوا.`,
            R`هاش آخر commit مشترك بين الاتنين: النقطة اللي اتفرّقوا منها.`,
            R`الملفات اللي الـ branch غيّرها **من ساعة ما اتفرّق**. ده اللي GitHub بيعرضه في PR.`,
            R`مبيطبعش حاجة، الإجابة في رقم الخروج: صفر = أيوه جواه، و ١ = لأ.`,
            R`أنهي branches فيها الـ commit ده. ومعاها [[-a]] كمان بتوع الـ remote، و [[git tag --contains]] للإصدارات.`,
            R`الـ branches اللي فيها شغل مش في main. و [[--merged]] عكسها: اللي ينفع تتمسح.`,
          ],
          try: R`على المعمل جاوب بأمر واحد لكل سؤال: إيه اللي هيترفع لو عملت push دلوقتي؟ وكام commit لسه مانزلوش في إصدار؟ و [[feature/gift]] غيّر أنهي ملفات؟`,
          sol: R`- اللي هيترفع: [[git log --oneline "@{u}.."]] بيطبع [[1803a03 fix: round total to 2 decimals]].
- لسه مانزلوش: [[git rev-list --count v1.0.0..main]] بيطبع [[8]].
- ملفات الـ branch: [[git diff --name-only main...feature/gift]] بيطبع [[src/gift.js]] بس.`,
          teach: R`## ١. [[A..B]]: في B ومش في A

كل commit بيشاور على اللي قبله. فـ [[main]] معناها «كل اللي توصله لو مشيت من main لورا». و [[A..B]] طرح: كل اللي توصله من B، ناقص كل اللي توصله من A.

~~~text git log --oneline main..feature/gift
5d117a1 feat: add gift cards
~~~

واعكسها، السؤال بيتعكس:

~~~text git log --oneline feature/gift..main
1803a03 fix: round total to 2 decimals
~~~

ناحية فاضية معناها [[HEAD]]: [["@{u}.."]] = من الـ remote لحد عندي (اللي هيترفع)، و [["..@{u}"]] = اللي عندهم ومش عندي.

### نفس الكلام بـ [[^]] و [[--not]]

~~~text git log --oneline feature/gift --not main
5d117a1 feat: add gift cards
~~~

[[^main]] و [[--not main]] معناهم «ناقص main». وميزتهم إنك تقدر تطرح أكتر من حاجة:

~~~text git log --oneline --branches --not --remotes
1803a03 fix: round total to 2 decimals
5d117a1 feat: add gift cards
~~~

كل الـ branches المحلية ناقص كل اللي على أي remote. شغّله قبل ما تمسح فولدر أو تفرمت جهاز: لو طبع حاجة، الشغل ده مش موجود في أي مكان تاني.

---

## ٢. [[A...B]]: عند واحد فيهم بس

~~~text git log --oneline --left-right main...feature/gift
< 1803a03 fix: round total to 2 decimals
> 5d117a1 feat: add gift cards
~~~

والعدد بس، وده اللي بيكتبه GitHub «1 commit ahead, 1 commit behind»:

~~~text git rev-list --left-right --count main...feature/gift
1	1
~~~

[[git rev-list]] هو [[git log]] للسكربتات: بيطبع هاشات أو أعداد من غير كلام.

---

## ٣. في [[git diff]] النقط معناها اتغيّر

[[log]] بيشتغل على **مجموعة commits**. و [[diff]] بيقارن **نقطتين**. فمعنى النقط مختلف:

| الأمر | بيقارن إيه |
|---|---|
| [[git diff A B]] أو [[git diff A..B]] | A دلوقتي بـ B دلوقتي |
| [[git diff A...B]] | نقطة التفرّق بـ B |

~~~text git diff --stat main feature/gift
 src/gift.js  | 3 +++
 src/price.js | 2 +-
 2 files changed, 4 insertions(+), 1 deletion(-)
~~~

~~~text git diff --stat main...feature/gift
 src/gift.js | 3 +++
 1 file changed, 3 insertions(+)
~~~

الـ branch ده **ملمسش** [[src/price.js]]. هو ظهر في الأولى لأن main اتحرك بعد التفرّق: كأن الـ branch «رجّع» تصليح التقريب. في مراجعة PR أو في سكربت CI استخدم التلات نقط.

نقطة التفرّق نفسها:

~~~text git log -1 --oneline $(git merge-base main feature/gift)
e233c3b docs: explain coupons
~~~

لو الـ branch عمل merge من main و main عمل merge منه، ممكن يبقى فيه أكتر من نقطة مشتركة بنفس القرب. [[git merge-base]] بيطبع واحدة بس، و [[git merge-base --all]] بيطبعهم كلهم.

---

## ٤. «التصليح ده نزل؟»

~~~text git merge-base --is-ancestor f4a9317 v1.0.0; echo "exit=$?"
exit=1
~~~

- [[0]]: أيوه، [[f4a9317]] جوه تاريخ [[v1.0.0]].
- [[1]]: لأ. (العميل اللي على [[v1.0.0]] لسه عنده الضريبة الغلط.)
- [[128]]: الاسم نفسه غلط. لازم تفرّق بينه وبين «لأ» في أي سكربت.

وبالعكس، من الـ commit للأماكن اللي فيها:

~~~text git branch -a --contains f4a9317
  feature/gift
* main
  remotes/origin/main
~~~

~~~text git tag --contains 0aae5d8
v1.0.0
~~~

---

## ٥. أنهي branch يتمسح؟

~~~text git branch --no-merged main
  feature/gift
~~~

[[git branch --merged main]] بيطبع اللي كل شغله في main، وده ينفع يتمسح بـ [[git branch -d]].

**الفخ:** لو الفريق بيعمل squash أو rebase merge، الشغل بيدخل main **بهاش جديد**. فـ [[--no-merged]] هيقول «ماتدمجش» وهو اتدمج. في الحالة دي [[git cherry]] بيقارن بالتعديل نفسه مش بالهاش:

~~~text git cherry -v main feature/gift
+ 5d117a1a2d0bf5d3a2aded105a640bf929961544 feat: add gift cards
~~~

[[+]] يعني التعديل ده مش في main، و [[-]] يعني فيه بهاش تاني. (بيمسك rebase و cherry-pick. أما squash لكذا commit في واحد فمش هيمسكه، لأن التعديل نفسه اتجمع.)

---

## ٦. الطريق من commit للنهارده: [[--ancestry-path]]

~~~text git log --oneline --ancestry-path f4a9317..main
1803a03 fix: round total to 2 decimals
e233c3b docs: explain coupons
a340f3b refactor: rename cart.js to price.js
b83169d style: indent with 4 spaces
afe9ffb Merge branch 'feature/search'
~~~

من غيرها كان هيظهر [[eec1806]] و [[cbf35ab]] كمان: في main ومش في [[f4a9317]]، بس **مش مبنيين عليه**. بتنفع في سؤال «التغيير ده دخل main عن طريق أنهي merge؟»: أول merge من تحت هو الإجابة ([[afe9ffb]]).

---

## الخلاصة

| السؤال | الأمر |
|---|---|
| هيترفع إيه؟ | [[git log --oneline "@{u}.."]] |
| عندهم إيه جديد؟ | [[git fetch]] ثم [[git log --oneline "..@{u}"]] |
| الـ PR غيّر إيه؟ | [[git diff main...feature/x]] |
| قدام ووراء بكام؟ | [[git rev-list --left-right --count A...B]] |
| نزل في الإصدار؟ | [[git merge-base --is-ancestor <commit> <tag>]] |
| في أنهي إصدارات؟ | [[git tag --contains <commit>]] |
| شغل مش مرفوع؟ | [[git log --branches --not --remotes]] |`,
          deep: {
            why: R`أغلب أسئلة الفريق مقارنة: عندك إيه ومش عندي، ونزل ولا لسه، والـ PR ده لمس إيه. من غير الصيغ دي الناس بتفتح صفحتين [[git log]] وتقارن بعينها، أو بتسأل في الجروب.`,
            how: R`git بيعلّم كل commit يوصله من الناحية المطروحة إنه «مش مطلوب» ([[^A]])، وبعدين يمشي من الناحية التانية ويطبع اللي مش متعلّم. و [[A...B]] بتتفك لـ [[A B --not $(git merge-base --all A B)]]. و [[merge-base]] بيدوّر على أحدث commit يتوصله من الاتنين. ولو فيه أكتر من واحد (بعد merges متبادلة) [[--all]] بيطبعهم كلهم.`,
            when: R`[["@{u}.."]] قبل كل push. و [[A...B]] في [[diff]] لأي مراجعة. و [[--is-ancestor]] في سكربتات الـ deploy والرد على «نزل ولا لسه». و [[--branches --not --remotes]] قبل ما تمسح أي clone.`,
            mistakes: R`[[git diff main feature]] عشان تشوف ملفات PR، فتظهر ملفات ملمسهاش. وتعكس الترتيب في [[..]] فيطلع فاضي وتفتكر إن مفيش حاجة. وتعتبر رقم خروج ١٢٨ «لأ». وتقارن بـ [[origin/main]] من غير [[git fetch]] الأول، فبتقارن بمعلومة قديمة. وتمسح branch بـ [[-D]] لأن [[--no-merged]] مبيفهمش الـ squash، من غير ما تتأكد.`,
          },
          ref: [
            { t: "git docs: gitrevisions (Specifying Ranges)", url: "https://git-scm.com/docs/gitrevisions#_specifying_ranges" },
            { t: "git docs: git-merge-base", url: "https://git-scm.com/docs/git-merge-base" },
            { t: "git docs: git-diff", url: "https://git-scm.com/docs/git-diff" },
            { t: "Pro Git: Commit Ranges", url: "https://git-scm.com/book/en/v2/Git-Tools-Revision-Selection" },
          ],
          pre: [{ to: "git/HEAD~2 و @{u} و commit:file", why: R`ريبو المعمل بيتبني هناك، و [[@{u}]] متشرح هناك` }, "git/ورا ولا قدام الـ remote؟"],
          practice: [
            { lvl: 'سريع', t: R`اختار الصيغة لكل سؤال: (١) commits الـ branch بتاعي بس. (٢) الملفات اللي الـ PR غيّرها. (٣) اللي عند زميلي ومش عندي بعد [[fetch]]. (٤) كل اللي نزل بين [[v1.0.0]] و [[main]].`, done: R`كتبت الأربعة من غير ما ترجع للدرس، وواحد بس فيهم بتلات نقط.`, sol: R`~~~bash
git log --oneline main..HEAD        # ١
git diff --name-only main...HEAD    # ٢ : الوحيد بتلات نقط، لأنه diff
git log --oneline "..@{u}"          # ٣
git log --oneline v1.0.0..main      # ٤
~~~

طريقة تفتكرها: مع [[log]] نقطتين، ومع [[diff]] بتاع PR تلاتة.` },
            { lvl: 'تطبيق', t: R`صلّح: سكربت CI بيشغّل اختبارات الأسعار بس لو الـ PR لمس [[src/price.js]]، بـ [[git diff --name-only main feature/gift | grep -q price]]. الاختبارات بتشتغل على [[feature/gift]] وهو ملمسش الملف. ليه؟`, done: R`بعد التصليح الأمر بيطبع [[src/gift.js]] بس، وعرفت السبب.`, sol: R`**السبب:** من غير نقط (أو بنقطتين) [[diff]] بيقارن آخر main بآخر الـ branch. main اتحرك بعد التفرّق وعدّل [[price.js]]، فالفرق ده بيتحسب على الـ branch.

~~~bash
git diff --name-only main...feature/gift | grep -q price
~~~

~~~text git diff --name-only main...feature/gift
src/gift.js
~~~

نفسها من غير النقط، لو الـ shell أو الأداة بتتلخبط فيها: [[git diff --name-only --merge-base main feature/gift]].

وفي GitHub Actions لازم [[fetch-depth: 0]]، وإلا مفيش نقطة تفرّق عندك أصلًا والأمر بيقع بـ [[no merge base]].` },
            { lvl: 'تطبيق', t: R`ابني [[in-release.sh <commit> <tag>]]: يقول الإصلاح ده جوه الإصدار ولا لأ. ويفرّق بين «لأ» (خروج ١) و«الاسم غلط» (خروج ٢).`, done: R`التلات حالات: [[f4a9317 v1.0.0]] لأ، و [[0aae5d8 v1.0.0]] أيوه، و [[nope v1.0.0]] اسم غلط، وكل واحدة برقم خروجها.`, sol: R`~~~bash in-release.sh
#!/bin/sh
# in-release.sh <commit> <tag>: الإصلاح ده نزل في الإصدار ده؟
[ $# -eq 2 ] || { echo "الاستخدام: sh in-release.sh <commit> <tag>" >&2; exit 2; }
git merge-base --is-ancestor "$1" "$2" 2>/dev/null
case $? in
  0) echo "أيوه: $1 جوه $2" ;;
  1) echo "لأ: $1 مش جوه $2"; exit 1 ;;
  *) echo "اسم غلط: $1 أو $2 مش موجود" >&2; exit 2 ;;
esac
~~~

~~~text sh in-release.sh f4a9317 v1.0.0
لأ: f4a9317 مش جوه v1.0.0
~~~

~~~text sh in-release.sh nope v1.0.0
اسم غلط: nope أو v1.0.0 مش موجود
~~~

- [[case $?]] لازم ييجي **على طول** بعد الأمر، لأن أي أمر في النص بيغيّر [[$?]].
- لو كتبتها [[if git merge-base ...; then ...; else ...; fi]]، هاش فيه غلطة كتابة كان هيقول «لأ، مانزلش»، وده رد غلط على العميل.` },
            { lvl: 'تطبيق', t: R`هتفرمت جهازك. طلّع أمر واحد يقول فيه شغل مش مرفوع ولا لأ في أي branch. وإيه تاني ممكن يضيع والأمر ده مش هيقوله؟`, done: R`الأمر بيطبع [[1803a03]] و [[5d117a1]] على المعمل، وكتبت ٣ حاجات تانية على الأقل.`, sol: R`~~~text git log --oneline --branches --not --remotes
1803a03 fix: round total to 2 decimals
5d117a1 feat: add gift cards
~~~

اللي الأمر ده مش هيقوله:

| ممكن يضيع | اتأكد بـ |
|---|---|
| تعديلات من غير commit | [[git status -s]] |
| حاجات متشالة على جنب | [[git stash list]] |
| ملفات متجاهَلة زي [[.env]] | [[git status -s --ignored]] |
| tags محلية | [[git push --tags --dry-run]] |

واعمل [[git fetch]] الأول: «مرفوع» هنا معناها اللي جهازك يعرفه عن الـ remote.` },
            { lvl: 'تحدي', t: R`ابني [[merged.sh]]: لكل branch يقول اتدمج، ولا تعديلاته دخلت main بهاش تاني (rebase أو cherry-pick)، ولا لسه فيه شغل. وجرّبه على التلات حالات.`, done: R`[[old/search]] اتدمج، و [[fix/label]] اللي عملتله [[cherry-pick]] «بهاشات تانية»، و [[feature/gift]] لسه فيه ١.`, sol: R`~~~bash جهّز الحالات
git branch old/search eec1806
git switch -q -c fix/label origin/main
echo label > src/label.js && git add . && git commit -qm "fix: label"
git switch -q main && git cherry-pick fix/label
~~~

~~~bash merged.sh
#!/bin/sh
# merged.sh [base]: كل branch خلص ولا لسه؟
base=$__{1:-main}
git for-each-ref --format='%(refname:short)' refs/heads | while read -r b; do
  [ "$b" = "$base" ] && continue
  n=$(git rev-list --count "$base..$b")
  left=$(git cherry "$base" "$b" | grep -c '^+')
  if [ "$n" -eq 0 ]; then echo "$b: اتدمج، امسحه بـ git branch -d $b"
  elif [ "$left" -eq 0 ]; then echo "$b: التعديلات في $base بهاشات تانية ($n commits)"
  else echo "$b: لسه فيه $left commits مش في $base"; fi
done
~~~

~~~text sh merged.sh
feature/gift: لسه فيه 1 commits مش في main
fix/label: التعديلات في main بهاشات تانية (1 commits)
old/search: اتدمج، امسحه بـ git branch -d old/search
~~~

و git نفسه مبيعرفش الحالة التانية:

~~~text git branch -d fix/label
error: the branch 'fix/label' is not fully merged
hint: If you are sure you want to delete it, run 'git branch -D fix/label'
hint: Disable this message with "git config set advice.forceDeleteBranch false"
~~~

- [[git cherry base branch]]: [[-]] قدام اللي تعديله موجود في base، و [[+]] قدام اللي لأ. فبنعدّ الـ [[+]] بس.
- السكربت **بيطبع** أوامر المسح ومبيمسحش. القرار بتاعك، خصوصًا إن squash لكذا commit هيظهر «لسه فيه شغل».
- لما تخلص رجّع المعمل: [[git reset --hard 1803a03]] و [[git branch -D fix/label old/search]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
git init -q -b main shop && cd shop
echo 1 > price.js; git add .; git commit -qm one; git tag v1
git switch -q -c feature/gift; echo g > gift.js; git add .; git commit -qm gift
git switch -q main; echo 2 > price.js; git commit -qam two
echo "ahead: $(git log --format=%s main..feature/gift)"
echo "counts: $(git rev-list --left-right --count main...feature/gift | tr '\t' ' ')"
echo "two dots: $(git diff --name-only main..feature/gift | tr '\n' ' ')"
echo "three dots: $(git diff --name-only main...feature/gift | tr '\n' ' ')"
git merge-base --is-ancestor main v1; echo "in v1: $?"
git merge-base --is-ancestor nope v1 2>/dev/null; echo "bad name: $?"
echo "no-merged:$(git branch --no-merged main)"`, expect: [R`ahead: gift`, R`counts: 1 1`, R`two dots: gift.js price.js`, R`three dots: gift.js`, R`in v1: 1`, R`bad name: 128`, R`no-merged:  feature/gift`] },
          ],
        },
        {
          cmd: "git log --since --author --grep",
          title: "فلتر التاريخ: بالتاريخ والشخص والرسالة والملف، وليه --since بيفوّت أول يوم",
          learn: R`تطلّع من آلاف الـ commits اللي يهمك بس، وتجمع كذا شرط مع بعض وانت عارف هل هما «و» ولا «أو»، وتتفادى فخ التواريخ.`,
          out: R`[[git log --oneline --author=Sara --grep='^fix']] بيطبع commit واحد: [[f4a9317 fix: tax rate is 14%]].`,
          desc: R`[[git log]] بيطبع كل حاجة. الفلاتر بتخليه يجاوب على سؤال: [[--since]] و [[--until]] للتاريخ، و [[--author]] للشخص، و [[--grep]] للرسالة، و [[-- path]] للملفات، و [[--merges]] و [[--no-merges]] و [[--first-parent]] لشكل التاريخ، و [[-n]] للعدد.

كل الشروط المختلفة بتتجمع بـ «و»، ماعدا تكرار نفس الشرط: اتنين [[--grep]] يعني «أو». وفيه فخين بيضيّعوا commits من غير أي رسالة: [[--since=2026-11-10]] بيبدأ من **ساعة تشغيل الأمر** مش من نص الليل، والتاريخ اللي git مش فاهمه بيعتبره «دلوقتي».`,
          example: R`git log --oneline -3
git log --oneline --since='2026-11-10 00:00' --until='2026-11-18 23:59'
git log --oneline --author=Sara --grep='^fix'
git log --oneline --grep=tax --grep=feat --all-match
git log --oneline --no-merges --first-parent
git log --oneline -- src ':!src/search.js'
git log --oneline --branches='feature/*' --not main
git log --oneline --reverse v1.0.0..main`,
          lines: [
            R`آخر ٣ بس. [[-3]] زي [[-n 3]] و [[--max-count=3]].`,
            R`فترة بالظبط، والساعة مكتوبة عمدًا. من غيرها أول يوم وآخر يوم بيطلعوا ناقصين.`,
            R`شرطين مختلفين = «و»: Sara هي اللي كاتباه، والرسالة أولها [[fix]]. القيمة regex، و [[^]] يعني أول السطر.`,
            R`[[--all-match]] بيخلّي الاتنين [[--grep]] «و» بدل «أو».`,
            R`[[--no-merges]] بيشيل commits الدمج، و [[--first-parent]] بيمشي على main بس ومبيدخلش جوه الـ branches اللي اتدمجت.`,
            R`بعد [[--]] مسارات: كل اللي لمس [[src]]، و [[:!]] بتستثني ملف.`,
            R`كل الـ branches اللي اسمها بيطابق النمط، ناقص اللي في main.`,
            R`من الأقدم للأحدث: الترتيب المناسب للقراية زي قصة أو لـ changelog.`,
          ],
          try: R`على المعمل: طلّع شغل Mona من غير الـ merges، وبعدين كل الـ commits اللي مش [[fix]]، وبعدين اللي حصل يوم 2026-11-14 بس.`,
          sol: R`~~~bash
git log --oneline --author=Mona --no-merges
git log --oneline --grep='^fix' --invert-grep --no-merges
git log --oneline --since='2026-11-14 00:00' --until='2026-11-14 23:59'
~~~

الأول ٣ commits، والتاني ٧ (من [[docs]] لحد [[init shop]])، والتالت سطر واحد: [[b83169d style: indent with 4 spaces]].

لو التالت طلع فاضي، يبقى كتبت اليوم من غير ساعة.`,
          teach: R`## ١. التاريخ، والفخ اللي فيه

عايز اللي حصل من ١٠ لـ ١٨ نوفمبر. الطبيعي تكتب:

~~~text git log --oneline --since=2026-11-10 --until=2026-11-18
a340f3b refactor: rename cart.js to price.js
b83169d style: indent with 4 spaces
afe9ffb Merge branch 'feature/search'
~~~

ناقص واحد: [[eec1806]] بتاع يوم ١٠ نفسه. ونفس الأمر بالساعة:

~~~text git log --oneline --since='2026-11-10 00:00' --until='2026-11-18 23:59'
a340f3b refactor: rename cart.js to price.js
b83169d style: indent with 4 spaces
afe9ffb Merge branch 'feature/search'
eec1806 fix: search ignores case
~~~

**ليه؟** لما تكتب يوم من غير ساعة، git بيكمّله بالساعة الحالية. الأمر الأول اتشغّل بالليل، فبقى «من ١٠ نوفمبر **بالليل**»، والـ commit كان الساعة ١٠ الصبح. يعني نفس الأمر بيدّي نتيجة الصبح ونتيجة تانية بالليل.

وأسوأ منها: تاريخ git مش فاهمه.

~~~text git log --oneline --since=yesterdy -1     (غلطة كتابة)

~~~

ولا سطر، ولا رسالة غلط، ورقم الخروج صفر. git بيعتبر اللي مفهمهوش «دلوقتي». فلو الناتج فاضي وانت متوقع شغل، أول حاجة تشك فيها التاريخ.

**القاعدة:** في أي سكربت اكتب [[YYYY-MM-DDTHH:MM:SS]] كاملة. وبإيدك الأشكال دي مفهومة: [[yesterday]]، و [['2 weeks ago']]، و [['last monday']].

وخد بالك كمان: [[--since]] بيقارن بتاريخ الـ **committer** (آخر مرة الـ commit اتعمل فيها)، مش الـ author. بعد [[rebase]] الـ commits القديمة بتبان جديدة. (الفرق بينهم في الدرس الجاي.)

---

## ٢. الشخص: [[--author]]

~~~text git log --oneline --author=Sara
a340f3b refactor: rename cart.js to price.js
f4a9317 fix: tax rate is 14%
0aae5d8 feat: add tax to total
~~~

- القيمة regex بتتطابق على [[Name <email>]]، فممكن تدوّر بالإيميل: [[--author=@example.com]].
- الحروف بتفرق: [[--author=SARA]] مبيجيبش حاجة، ومع [[-i]] بيجيب. ([[--author=sara]] بتشتغل هنا بالصدفة: لقت [[sara]] في الإيميل.)
- جزء من الاسم كفاية، فـ [[--author=ali]] هيجيب [[Khalid]] كمان. حدّد: [[--author='^Ali <']].
- أكتر من شخص: [[--author='Sara\|Mona']]، أو بـ [[-E]] من غير الـ backslash:

~~~text git log --oneline -E --author='Sara|Mona'
e233c3b docs: explain coupons
a340f3b refactor: rename cart.js to price.js
eec1806 fix: search ignores case
f4a9317 fix: tax rate is 14%
cbf35ab feat: add search
0aae5d8 feat: add tax to total
~~~

---

## ٣. الرسالة: [[--grep]]

~~~text git log --oneline --grep='^fix'
1803a03 fix: round total to 2 decimals
eec1806 fix: search ignores case
f4a9317 fix: tax rate is 14%
~~~

بيدوّر في الرسالة **كلها** مش أول سطر بس، فبيلاقي رقم التذكرة في آخرها:

~~~text git log --oneline --grep='Closes #7'
f4a9317 fix: tax rate is 14%
~~~

### «أو» ولا «و»؟

~~~text git log --oneline --grep=tax --grep=coupon
e233c3b docs: explain coupons
f4a9317 fix: tax rate is 14%
01e8f57 feat: add coupon
0aae5d8 feat: add tax to total
~~~

~~~text git log --oneline --grep=tax --grep=feat --all-match
0aae5d8 feat: add tax to total
~~~

| كتبت | المعنى |
|---|---|
| [[--grep=a --grep=b]] | a **أو** b |
| [[--grep=a --grep=b --all-match]] | a **و** b |
| [[--author=x --grep=a]] | x **و** a |
| [[--author=x --author=y]] | x **أو** y |
| [[--grep=a --invert-grep]] | اللي **مفيهوش** a |

و [[-i]] ([[--regexp-ignore-case]]) بيشيل الفرق بين كابيتال وسمول، و [[-E]] regex ممتد، و [[-F]] نص زي ما هو.

---

## ٤. الملفات: كله بعد [[--]]

~~~text git log --oneline src/cart.js
fatal: ambiguous argument 'src/cart.js': unknown revision or path not in the working tree.
Use '--' to separate paths from revisions, like this:
'git <command> [<revision>...] -- [<file>...]'
~~~

الملف اتغيّر اسمه ومش موجود دلوقتي، فـ git مش عارف ده اسم commit ولا ملف. [[--]] بتقول «اللي بعدي مسارات»:

~~~text git log --oneline -- src/cart.js
a340f3b refactor: rename cart.js to price.js
b83169d style: indent with 4 spaces
f4a9317 fix: tax rate is 14%
0aae5d8 feat: add tax to total
6f54708 init shop
~~~

اتعوّد تكتب [[--]] دايمًا. ومن بعدها ينفع:

- فولدر كامل: [[-- src]]
- نمط: [[-- '*.md']] (بالـ quotes، عشان git هو اللي يفكّه مش الـ shell)
- استثناء: [[-- src ':!src/search.js']]

---

## ٥. شكل التاريخ

~~~text git log --oneline --merges
afe9ffb Merge branch 'feature/search'
~~~

- [[--merges]]: الدمج بس. في فريق بيشتغل بـ PRs دي قايمة «إيه اللي دخل main».
- [[--no-merges]]: الشغل نفسه من غير الدمج.
- [[--first-parent]]: امشي على main من غير ما تدخل الـ branches. الفرق هنا إن [[eec1806]] و [[cbf35ab]] مش هيظهروا، وبدالهم الـ merge بتاعهم.

ومنين تبدأ:

- [[--branches]] كل المحلي، و [[--remotes]] كل اللي على الـ remote، و [[--tags]]، و [[--all]] كله.
- [[--branches='feature/*']] بنمط.
- [[-g]] (أو [[--walk-reflogs]]): بدل ما يمشي على الـ parents، يمشي على حركتك انت:

~~~text git log -g --oneline -3
1803a03 HEAD@{0}: checkout: moving from feature/gift to main
5d117a1 HEAD@{1}: checkout: moving from main to feature/gift
1803a03 HEAD@{2}: commit: fix: round total to 2 decimals
~~~

---

## ٦. العدد والترتيب

~~~text git log --oneline --reverse -2
e233c3b docs: explain coupons
1803a03 fix: round total to 2 decimals
~~~

مش أول ٢ في التاريخ! [[-2]] (أو [[--max-count=2]]) بيختار الأول (آخر اتنين)، وبعدين [[--reverse]] بيقلبهم. عايز أول commit في المشروع؟

~~~bash
git log --oneline --reverse | head -n 1
~~~

و [[--skip=2 -2]] بيعدّي اتنين وياخد اللي بعدهم (صفحات).

---

## على PowerShell

نفس الأوامر. القيم في single quotes زي [['^fix']] و [[':!src/search.js']]. وبدل [[head -n 1]]: [[| Select-Object -First 1]].

## الخلاصة

| عايز | الفلتر |
|---|---|
| فترة | [[--since='2026-11-10 00:00' --until='2026-11-18 23:59']] |
| شخص | [[--author='^Sara <']] |
| كلمة في الرسالة | [[--grep=... -i]] |
| الاتنين مع بعض | [[--all-match]] |
| من غير كلمة | [[--invert-grep]] |
| ملف ممكن يكون اتمسح | [[-- src/cart.js]] |
| اللي دخل main بس | [[--first-parent]] |`,
          deep: {
            why: R`ريبو عمره سنتين فيه آلاف الـ commits. السؤال الحقيقي عمره ما بيبقى «وريني التاريخ»، بيبقى «مين لمس الأسعار الأسبوع اللي فات». الفلاتر بتطلّع الإجابة في ثانية، وهي نفسها اللي بتتبني عليها تقارير الفريق والـ changelog.`,
            how: R`فيه نوعين. شروط على الـ commit نفسه ([[--since]] و [[--author]] و [[--grep]] و [[--no-merges]]): git ماشي على التاريخ وبيقرر يطبع ولا لأ. وشروط المسار: بيقارن كل commit بالـ parent بتاعه في المسار ده، واللي مغيّرهوش مبيتطبعش، وكمان بيبسّط التاريخ فممكن يخفي ناحية merge مالهاش تأثير ([[--full-history]] بيلغي التبسيط ده). وعشان كده فلتر المسار أبطأ من الباقي في ريبو كبير.`,
            when: R`قبل الاجتماع ([[--author]] و [[--since]])، وفي كتابة changelog ([[--grep]] و [[--reverse]])، ولما ملف يتكسر ([[-- path]] و [[--since]])، ولما تراجع إيه دخل main ([[--merges]] أو [[--first-parent]]).`,
            mistakes: R`يوم من غير ساعة في [[--since]]. وغلطة كتابة في التاريخ وتفتكر إن مفيش شغل. واتنين [[--grep]] وانت فاكرهم «و». و [[git log deleted.js]] من غير [[--]]. و [[--reverse -5]] وانت عايز أول ٥. و [[*.js]] من غير quotes فالـ shell يفكّها على ملفات الفولدر الحالي بس.`,
          },
          ref: [
            { t: "git docs: git-log (Commit Limiting)", url: "https://git-scm.com/docs/git-log#_commit_limiting" },
            { t: "Pro Git: Viewing the Commit History", url: "https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History" },
            { t: "git docs: pathspec", url: "https://git-scm.com/docs/gitglossary#Documentation/gitglossary.txt-aiddefpathspecapathspec" },
          ],
          pre: ["git/git log", { to: "git/HEAD~2 و @{u} و commit:file", why: R`ريبو المعمل` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) آخر ٥ من غير merges. (٢) كل اللي لمس [[README.md]]. (٣) اللي رسالته فيها [[search]] و Mona كاتباه. (٤) commits مش [[feat]] ولا [[fix]].`, done: R`الأربعة اشتغلوا، ورقم ٤ طلّع على المعمل ٤ commits.`, sol: R`~~~bash
git log --oneline --no-merges -5
git log --oneline -- README.md
git log --oneline --author=Mona --grep=search
git log --oneline --no-merges --invert-grep --grep='^feat' --grep='^fix'
~~~

~~~text الرابع
e233c3b docs: explain coupons
a340f3b refactor: rename cart.js to price.js
b83169d style: indent with 4 spaces
6f54708 init shop
~~~

[[--invert-grep]] بيقلب النتيجة كلها: «(feat أو fix)» بتبقى «لا feat ولا fix». عشان كده مش محتاج [[--all-match]].` },
            { lvl: 'تطبيق', t: R`توقّع قبل ما تشغّل: الساعة عندك ٩ الصبح. [[git log --oneline --since=2026-11-10 --until=2026-11-12]] هيجيب [[eec1806]] (يوم ١٠ الساعة ١٠ الصبح)؟ و [[afe9ffb]] (يوم ١٢ الساعة ١٠ الصبح)؟ ولو الساعة عندك ٣ العصر؟`, done: R`كتبت إجابتين مختلفين للحالتين، وجرّبت الأمر الصح بالساعات.`, sol: R`| ساعة التشغيل | [[eec1806]] (يوم ١٠، ١٠ص) | [[afe9ffb]] (يوم ١٢، ١٠ص) |
|---|---|---|
| ٩ الصبح | أيوه: ١٠ص بعد ٩ص | لأ: الحد «يوم ١٢ الساعة ٩ص» |
| ٣ العصر | لأ: الحد «يوم ١٠ الساعة ٣م» | أيوه |

نفس الأمر، نتيجتين عكس بعض. الصح في الحالتين:

~~~bash
git log --oneline --since='2026-11-10 00:00' --until='2026-11-12 23:59'
~~~

(لو الـ timezone عندك مش [[+02:00]]، الساعات بتتحسب بتوقيت جهازك.)` },
            { lvl: 'تطبيق', t: R`بيانات حقيقية: اكتب الـ release notes من [[v1.0.0]] لحد [[main]] في قسمين «جديد» و«تصليحات»، من الأقدم للأحدث، من غير merges.`, done: R`«جديد» فيه سطر و«تصليحات» فيه ٣، وكل سطر آخره الهاش.`, sol: R`~~~bash
range=v1.0.0..main
echo "## جديد";     git log "$range" --no-merges --reverse --grep='^feat' --format='- %s (%h)'
echo "## تصليحات"; git log "$range" --no-merges --reverse --grep='^fix'  --format='- %s (%h)'
~~~

~~~text الناتج
## جديد
- feat: add search (cbf35ab)
## تصليحات
- fix: tax rate is 14% (f4a9317)
- fix: search ignores case (eec1806)
- fix: round total to 2 decimals (1803a03)
~~~

[[^]] مهمة: من غيرها [[--grep=fix]] كان هيجيب أي commit كلمة fix في وسط كلامه. والنسخة الكاملة اللي بتحسب رقم الإصدار في درس «Conventional Commits».` },
            { lvl: 'تطبيق', t: R`صلّح التلات أوامر دي، كل واحد بيطلّع نتيجة غلط أو بيقع: [[git log --oneline src/cart.js]]، و [[git log --oneline --grep=tax --grep=feat]] (عايز الاتنين مع بعض)، و [[git log --oneline --reverse -1]] (عايز أول commit في المشروع).`, done: R`التلاتة بالترتيب: ٥ commits، و [[0aae5d8]]، و [[6f54708]].`, sol: R`~~~bash
git log --oneline -- src/cart.js
git log --oneline --grep=tax --grep=feat --all-match
git log --oneline --reverse | head -n 1
~~~

١. من غير [[--]] الملف اللي مش على الديسك بيتحسب اسم commit.
٢. [[--grep]] مرتين «أو».
٣. العدد بيتاخد قبل القلب. وبديل للتالت من غير pipe: [[git log --oneline --max-parents=0]]، يعني اللي مالوش parent.` },
            { lvl: 'تحدي', t: R`ابني [[standup.sh <since> <dir>...]]: يطبع اللي عملته **انت** من التاريخ ده في كذا ريبو، كل ريبو تحت اسمه. ياخد إيميلك من إعدادات كل ريبو، ويعدّي أي فولدر مش ريبو برسالة ويكمّل.`, done: R`على المعمل من [[2026-11-10T00:00]] بيطبع سطرين بتوع Ahmed، وفولدر مش ريبو بيطلع تحذير والسكربت بيكمّل.`, sol: R`~~~bash standup.sh
#!/bin/sh
# standup.sh <من> <فولدر>...: الـ commits بتاعتك من التاريخ ده في كل ريبو
since=$1; shift
for dir in "$@"; do
  git -C "$dir" rev-parse --git-dir >/dev/null 2>&1 || { echo "مش ريبو: $dir" >&2; continue; }
  me=$(git -C "$dir" config user.email)
  out=$(git -C "$dir" log --branches --no-merges --author="$me" --since="$since" --date=format:'%d/%m' --format='  %ad %s')
  [ -n "$out" ] && printf '%s\n%s\n' "$(basename "$dir")" "$out"
done
~~~

~~~text sh standup.sh 2026-11-10T00:00 . /tmp
.
  24/11 fix: round total to 2 decimals
  14/11 style: indent with 4 spaces
مش ريبو: /tmp
~~~

- [[git -C "$dir"]]: شغّل الأمر كأنك في الفولدر ده. أنضف من [[cd]] اللي بيسيبك في مكان تاني لو حاجة وقعت.
- الإيميل من [[git config user.email]] بتاع **كل ريبو**، لأن ريبو الشغل غالبًا بإيميل مختلف (درس «includeIf»).
- [[--branches]]: شغلك في branch لسه ماتدمجش لازم يظهر في الـ standup.
- التحذير رايح [[>&2]]، فلو حوّلت الناتج لملف مش هيدخل فيه.
- أول سطر طلع [[.]] لأن ده اللي اتكتب. اديله المسار كامل ([[~/lab/githistory/shop]]) يطبع [[shop]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main shop && cd shop
c() { echo "$3" >> "$4"; git add .; GIT_AUTHOR_NAME=$1 GIT_AUTHOR_EMAIL=$1@example.com GIT_COMMITTER_NAME=$1 GIT_COMMITTER_EMAIL=$1@example.com GIT_AUTHOR_DATE="$2T10:00:00" GIT_COMMITTER_DATE="$2T10:00:00" git commit -qm "$3"; }
c Ahmed 2026-11-01 "init shop" a.js
c Sara 2026-11-03 "feat: add tax" a.js
c Sara 2026-11-09 "fix: tax rate" a.js
c Mona 2026-11-10 "fix: search" b.js
git rm -q b.js && GIT_AUTHOR_NAME=Ahmed GIT_AUTHOR_EMAIL=a@example.com GIT_COMMITTER_NAME=Ahmed GIT_COMMITTER_EMAIL=a@example.com git commit -qm "chore: drop b"
echo "day: $(git log --format=%s --since='2026-11-10 00:00' --until='2026-11-10 23:59')"
echo "and: $(git log --format=%s --grep=tax --grep=feat --all-match)"
echo "or: $(git log --oneline --grep=tax --grep=search | wc -l | tr -d ' ')"
echo "sara fix: $(git log --format=%s --author=Sara --grep='^fix')"
echo "typo: [$(git log --oneline --since=yesterdy --until=2026-11-30)]"
git log --oneline b.js 2>&1 | head -n 1
echo "deleted file: $(git log --oneline -- b.js | wc -l | tr -d ' ')"`, expect: [R`day: fix: search`, R`and: feat: add tax`, R`or: 3`, R`sara fix: fix: tax rate`, R`typo: []`, R`ambiguous argument 'b.js'`, R`deleted file: 2`] },
          ],
        },
        {
          cmd: "git log --stat --name-status --format",
          title: "شكل الناتج: الملفات بـ --stat و --name-status، والسطر بالشكل اللي عايزه بـ --format",
          learn: R`تشوف أنهي ملفات اتغيّرت من غير ما تقرا الـ diff، وتطلّع التاريخ بأعمدة تختارها لتقرير أو سكربت، وتفهم ليه الـ merge بيبان فاضي.`,
          out: R`[[git log -3 --format='%h|%an|%ad|%s' --date=short]] بيطبع ٣ سطور زي [[1803a03|Ahmed|2026-11-24|fix: round total to 2 decimals]].`,
          desc: R`نفس الـ commits ممكن تطلع بأشكال كتير. لو عايز الملفات: [[--stat]] للعين، و [[--name-status]] لو فارق معاك اتضاف ولا اتمسح ولا اتغيّر اسمه، و [[--numstat]] لو هتجمع أرقام. ولو عايز سطر بشكلك: [[--format]] بحروف زي [[%h]] (الهاش) و [[%an]] (الاسم) و [[%s]] (أول سطر في الرسالة).

والقاعدة في أي سكربت: متقراش ناتج [[git log]] العادي وتقصّه بـ [[grep]]، ده معمول للبني آدم وبيتغيّر. اطلب اللي عايزه بالظبط بـ [[--format]].`,
          example: R`git log --oneline --stat -3
git log --oneline --name-status -5
git log -3 --format='%h|%an|%ad|%s' --date=short
git log -1 --format=fuller
git log --format= --name-only | sort | uniq -c | sort -rn
git show -s --format=%B f4a9317
git log -1 -m --stat --oneline afe9ffb
git config alias.lg "log --graph --format='%h %<(6)%an %s%d'"`,
          lines: [
            R`تحت كل commit: الملفات، وكام سطر اتغيّر، وإجمالي.`,
            R`حرف قدام كل ملف: [[M]] اتعدّل، و [[A]] اتضاف، و [[D]] اتمسح، و [[R100]] اتغيّر اسمه ومحتواه زي ما هو ١٠٠٪.`,
            R`سطر بأعمدتك: هاش، واسم، وتاريخ، ورسالة. و [[--date=short]] بيخلي [[%ad]] يوم بس.`,
            R`بيوري الاتنين: الـ author (مين كتب الشغل وإمتى) والـ committer (مين عمل الـ commit ده وإمتى).`,
            R`[[--format=]] فاضي: أسامي الملفات بس. والباقي بيعدّها: أكتر ملفات بتتغيّر في المشروع.`,
            R`الرسالة كاملة ([[%B]]) لـ commit واحد من غير أي حاجة تانية.`,
            R`[[-m]]: الـ merge يتقارن بكل parent لوحده. من غيرها بيبان فاضي.`,
            R`اختصار: بعدها [[git lg]] بيطبع الرسمة بالاسم والـ branches.`,
          ],
          try: R`طلّع على المعمل جدول TSV فيه الهاش والتاريخ والاسم والرسالة في [[log.tsv]]، وافتحه في Excel أو اعدّ منه كام commit لكل واحد.`,
          sol: R`~~~bash
git log --no-merges --date=short --format='%h%x09%ad%x09%an%x09%s' > log.tsv
cut -f3 log.tsv | sort | uniq -c
~~~

~~~text الناتج
      4 Ahmed
      3 Mona
      3 Sara
~~~

[[%x09]] هو الـ tab. اخترناه مش [[,]] لأن الرسايل فيها فواصل عادي، وكانت هتكسر الأعمدة.`,
          teach: R`## ١. أنهي ملفات اتغيّرت؟

نفس الـ ٣ commits بأربع أشكال. [[--stat]] للقراية:

~~~text git log --oneline --stat --no-merges -3
1803a03 fix: round total to 2 decimals
 src/price.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
e233c3b docs: explain coupons
 README.md | 1 +
 1 file changed, 1 insertion(+)
a340f3b refactor: rename cart.js to price.js
 src/{cart.js => price.js} | 0
 1 file changed, 0 insertions(+), 0 deletions(-)
~~~

- [[2 +-]]: سطرين اتلمسوا، واحد اتضاف وواحد اتشال (تعديل سطر بيتحسب الاتنين).
- [[$__{cart.js => price.js}]] و [[0]]: الاسم بس اتغيّر.

[[--name-status]] لما نوع التغيير يهمك:

~~~text git log --oneline --name-status -5
1803a03 fix: round total to 2 decimals
M	src/price.js
e233c3b docs: explain coupons
M	README.md
a340f3b refactor: rename cart.js to price.js
R100	src/cart.js	src/price.js
b83169d style: indent with 4 spaces
M	src/cart.js
afe9ffb Merge branch 'feature/search'
~~~

- [[R100]]: R = rename، و 100 = المحتوى نفسه بالظبط. git مبيسجلش «تغيير اسم» أصلًا، بيخمّنه من التشابه وقت العرض. و [[--no-renames]] بيوريك الحقيقة المتخزنة: ملف اتمسح [[D]] وملف اتضاف [[A]].
- الـ merge ملوش ملفات. ليه؟ في القسم ٥.

| الخيار | استخدمه في |
|---|---|
| [[--stat]] | نظرة سريعة قبل push أو وانت بتراجع شغل حد |
| [[--shortstat]] | سطر الإجمالي بس، لما أسامي الملفات متهمكش |
| [[--numstat]] | سكربت بيجمع أرقام (أعمدة بـ tabs) |
| [[--name-only]] | قايمة ملفات تديها لأمر تاني بـ pipe |
| [[--name-status]] | اتضاف ولا اتمسح ولا اتنقل |
| [[--summary]] | الملفات الجديدة والممسوحة وتغيير الأسامي بس |
| [[-p]] | الـ diff كامل تحت كل commit، سطر بسطر |

---

## ٢. [[--format]]: اكتب السطر بنفسك

~~~text git log -3 --format='%h|%an|%ad|%s' --date=short
1803a03|Ahmed|2026-11-24|fix: round total to 2 decimals
e233c3b|Mona|2026-11-20|docs: explain coupons
a340f3b|Sara|2026-11-17|refactor: rename cart.js to price.js
~~~

| الحرف | معناه |
|---|---|
| [[%h]] و [[%H]] | الهاش المختصر للعين، والكامل للسكربتات |
| [[%an]] و [[%ae]] | اسم الـ author وإيميله ([[%aN]] و [[%aE]] بعد [[.mailmap]]) |
| [[%cn]] و [[%cd]] | اسم الـ committer (اللي عمل الـ commit نفسه) وتاريخه |
| [[%ad]] | تاريخ الـ author بالشكل اللي في [[--date]] |
| [[%as]] و [[%aI]] و [[%ar]] | [[2026-11-24]]، و ISO كامل، و [[4 weeks ago]] |
| [[%s]] و [[%b]] و [[%B]] | أول سطر، والباقي، والرسالة كلها |
| [[%d]] و [[%D]] | الـ branches والـ tags بأقواس، ومن غير |
| [[%p]] و [[%P]] | هاش الـ parents: واحد في العادي، واتنين في الـ merge |
| [[%n]] و [[%x09]] | سطر جديد جوه الـ format، و tab يفصل الأعمدة |
| [[%<(12)]] و [[%<(30,trunc)]] | عمود بعرض ثابت، ومع قص |

بالأعمدة:

~~~text git log -3 --format='%<(12)%an%<(30,trunc)%s%>(12)%ad' --date=short
Ahmed       fix: round total to 2 decimals  2026-11-24
Mona        docs: explain coupons           2026-11-20
Sara        refactor: rename cart.js to ..  2026-11-17
~~~

[[%<]] بيساوي على الشمال و [[%>]] على اليمين، وبيأثر على الحرف اللي بعده بس.

وفيه أشكال جاهزة: [[oneline]] و [[short]] و [[medium]] (العادي) و [[full]] و [[fuller]] و [[raw]] و [[reference]]. و [[--oneline]] اختصار لـ [[--pretty=oneline --abbrev-commit]]. والأخير ([[reference]]) معمول عشان تشاور على commit في رسالة commit تاني:

~~~text git log -2 --format=reference
1803a03 (fix: round total to 2 decimals, 2026-11-24)
e233c3b (docs: explain coupons, 2026-11-20)
~~~

---

## ٣. التاريخ: مين كتب ومين عمل commit

~~~text git log -1 --format=fuller
commit 1803a037896007ce161d8a9f2dfe8a6af55c8b58
Author:     Ahmed <ahmed@example.com>
AuthorDate: Tue Nov 24 10:00:00 2026 +0200
Commit:     Ahmed <ahmed@example.com>
CommitDate: Tue Nov 24 10:00:00 2026 +0200

    fix: round total to 2 decimals
~~~

هنا الاتنين زي بعض. بيختلفوا بعد [[rebase]] أو [[cherry-pick]] أو [[--amend]]: الـ author بيفضل، والـ committer بيبقى اللي عمل العملية ووقتها. عشان كده commit «بتاع الشهر اللي فات» ممكن يظهر في [[--since=yesterday]].

وشكل التاريخ:

| [[--date=]] | الناتج |
|---|---|
| [[short]] | [[2026-11-24]] (اليوم بس، من غير ساعة) |
| [[iso]] | [[2026-11-24 10:00:00 +0200]] (بالساعة وفرق التوقيت) |
| [[iso-strict]] | [[2026-11-24T10:00:00+02:00]] (للبرامج) |
| [[iso-local]] | نفس اللحظة بتوقيت جهازك |
| [[relative]] | [[4 weeks ago]] (بيتغير كل يوم، فمتخزنوش) |
| [[unix]] | [[1795507200]] (ثواني من 1970، سهلة في الطرح والمقارنة) |
| [[format:'%d/%m/%Y %H:%M']] | [[24/11/2026 10:00]] (الشكل اللي ترسمه انت) |

فريق في كذا بلد؟ [[iso]] بيوريك ساعة كل واحد عنده، و [[-local]] بيوحّدهم على ساعتك.

---

## ٤. أسئلة بتتجاوب بسطر

أكتر ملفات بتتغيّر (غالبًا أكتر ملفات فيها مشاكل):

~~~text git log --format= --name-only --no-merges | sort | uniq -c | sort -rn
      4 src/cart.js
      2 src/search.js
      2 src/price.js
      2 README.md
      1 src/coupon.js
~~~

[[src/cart.js]] و [[src/price.js]] نفس الملف قبل وبعد تغيير الاسم، والعدّ ده مبيعرفش. (المشروع الكبير في الوحدة بيحلها.)

كام commit كل أسبوع:

~~~text git log --format='%ad' --date=format:%Y-W%V | sort | uniq -c
      1 2026-W44
      3 2026-W45
      4 2026-W46
      2 2026-W47
      1 2026-W48
~~~

---

## ٥. الـ merge اللي بيبان فاضي

~~~text git log -1 -p --oneline afe9ffb
afe9ffb Merge branch 'feature/search'
~~~

طلبنا الـ diff ومفيش. الـ merge ليه parent اتنين، فـ [[log]] مش عارف يقارن بمين، ومبيطبعش. اختار انت:

~~~text git log -1 -m --stat --oneline afe9ffb
afe9ffb (from f4a9317) Merge branch 'feature/search'
 src/search.js | 4 ++++
 1 file changed, 4 insertions(+)
afe9ffb (from eec1806) Merge branch 'feature/search'
 src/cart.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

- [[-m]]: مقارنة لكل parent. الأولى = اللي الـ branch جابه لـ main، والتانية = اللي main كان سابق بيه.
- [[--first-parent]]: الأولى بس، وده غالبًا اللي انت عايزه.
- [[--cc]] (العادي في [[git show]]): الحتت اللي النتيجة فيها **مختلفة عن الاتنين** بس، يعني اللي اتكتب بإيد وقت حل conflict. فاضي = الدمج كان نضيف.

لو بتدوّر على غلطة ومش لاقيها في أي commit، جرّب [[git show --cc <merge>]]: ممكن تكون اتعملت وقت حل الـ conflict.

---

## ٦. في السكربتات

| متعملش | اعمل | ليه |
|---|---|---|
| [[git log \| grep Author]] | [[--format=%an]] | رسالة فيها كلمة Author هتتحسب |
| [[,]] أو [[\|]] فاصل | [[%x09]] أو [[%x1f]] | الرسايل فيها فواصل |
| [[%h]] للتخزين | [[%H]] | المختصر ممكن يبقى مش مميّز لما الريبو يكبر |
| [[%ad]] العادي | [[%aI]] أو [[--date=iso-strict]] | شكل ثابت مش بيعتمد على الإعدادات |

وعلى PowerShell: الـ format في single quotes. من غيرها [[|]] بتتحسب pipe:

~~~text git log -1 --format=%h|%an     (PowerShell)
The term '%an' is not recognized as a name of a cmdlet, function, script file, or executable program.
~~~

## الخلاصة

- للعين: [[--oneline --stat]]، ولنوع التغيير: [[--name-status]].
- للسكربت: [[--format]] بفاصل [[%x09]]، و [[--numstat]] للأرقام.
- الـ merge فاضي؟ [[-m]] أو [[--first-parent]] أو [[--cc]].
- commit «قديم» ظاهر جديد؟ [[--format=fuller]].`,
          deep: {
            why: R`قراية diff كامل لـ ٥٠ commit مستحيلة، وقراية الرسايل بس مش كفاية. [[--stat]] و [[--name-status]] بيوروك مكان التغيير في ثواني. و [[--format]] بيحوّل التاريخ لبيانات: تقرير، أو Excel، أو مدخل لسكربت.`,
            how: R`الـ commit فيه tree كامل (صورة المشروع)، مش diff. كل الأشكال دي بتتحسب وقت العرض: git بيقارن tree الـ commit بـ tree الـ parent. عشان كده merge بـ parent اتنين محتاج قرار، وعشان كده rename تخمين: ملف اختفى وملف ظهر وبينهم تشابه ٥٠٪ أو أكتر ([[-M]] بيغيّر النسبة).`,
            when: R`[[--stat]] قبل كل push وفي كل مراجعة. و [[--name-status]] لما ملف يختفي. و [[fuller]] لما التواريخ متكونش منطقية. و [[--format]] بـ tabs في أي حاجة هيقراها برنامج.`,
            mistakes: R`سكربت بيقص ناتج [[git log]] العادي. وفاصل ممكن يظهر في الرسالة. وتقول «الـ merge مغيّرش حاجة» لأنه فاضي في [[log -p]]. وتجمع سطور [[--stat]] بدل [[--numstat]] فالأسامي الطويلة تتقص. وتعدّ سطور الكود كمقياس لشغل حد.`,
          },
          ref: [
            { t: "git docs: pretty-formats", url: "https://git-scm.com/docs/pretty-formats" },
            { t: "git docs: git-log (Diff Formatting)", url: "https://git-scm.com/docs/git-log#_diff_formatting" },
            { t: "git docs: git-show", url: "https://git-scm.com/docs/git-show" },
          ],
          pre: [{ to: "git/git log --since --author --grep", why: R`الفلاتر بتتركّب مع كل شكل هنا` }, "git/git alias"],
          practice: [
            { lvl: 'سريع', t: R`اختار: عايز (١) تعرف ملف اتمسح في أنهي commit، (٢) تجمع السطور المضافة في شهر، (٣) تدّي قايمة ملفات لأداة formatter، (٤) تشوف الرسالة كاملة لـ commit.`, done: R`كل واحد بخيار مختلف، وجرّبت الأول على [[a340f3b]].`, sol: R`| السؤال | الخيار |
|---|---|
| ملف اتمسح | [[git log --diff-filter=D --name-status]] |
| جمع سطور | [[--numstat]] |
| قايمة ملفات | [[--name-only]] |
| الرسالة | [[git show -s --format=%B]] |

~~~text git log --oneline --name-status --no-renames -1 a340f3b
a340f3b refactor: rename cart.js to price.js
D	src/cart.js
A	src/price.js
~~~

خد بالك: من غير [[--no-renames]]، [[--diff-filter=D]] على المعمل بيطلع **فاضي**، لأن git بيعتبر [[cart.js]] اتغيّر اسمه مش اتمسح.` },
            { lvl: 'تطبيق', t: R`اعمل alias اسمه [[lg]] يطبع الرسمة، والهاش، والاسم بعرض ثابت، والرسالة، والـ branches. محلي للريبو ده بس.`, done: R`[[git lg -4]] بيطبع ٤ سطور والأسامي تحت بعض.`, sol: R`~~~bash
git config alias.lg "log --graph --format='%h %<(6)%an %s%d'"
~~~

~~~text git lg -4
* 1803a03 Ahmed  fix: round total to 2 decimals (HEAD -> main)
* e233c3b Mona   docs: explain coupons (origin/main)
* a340f3b Sara   refactor: rename cart.js to price.js
* b83169d Ahmed  style: indent with 4 spaces
~~~

- الـ quotes اتنين جوه بعض: البرّانية للـ shell، والجوّانية بتتخزن في الإعدادات عشان git يقسّم بيها.
- عجبك؟ زوّد [[--global]]. وبالألوان: [[%C(yellow)%h%Creset]].` },
            { lvl: 'تطبيق', t: R`refactor: السكربت ده بيعدّ commits كل شخص: [[git log | grep "^Author:" | cut -d: -f2 | sort | uniq -c]]. اذكر عيبين فيه، واكتبه صح.`, done: R`نسختك بتطبع Mona مرة واحدة بـ ٣.`, sol: R`~~~text القديم
      5 Author: Ahmed <ahmed@example.com>
      2 Author: Mona <mona@example.com>
      1 Author: Mona <mona@home.example>
      3 Author: Sara <sara@example.com>
~~~

**العيوب:** Mona طلعت مرتين لأن ليها إيميلين. والـ merge محسوب شغل لـ Ahmed. وأي رسالة فيها سطر أوله [[Author:]] كانت هتتعدّ (مع [[grep]] من غير [[^]]).

~~~bash
git log --no-merges --format=%an | sort | uniq -c | sort -rn
~~~

~~~text الناتج
      4 Ahmed
      3 Sara
      3 Mona
~~~

وفي درس «مين عمل إيه» أمر جاهز للحكاية دي: [[git shortlog -sn]].` },
            { lvl: 'تطبيق', t: R`اشرحها: زميلك عمل [[git show afe9ffb]] وملقاش أي diff، وقال «الـ merge ده فاضي، ممكن نشيله». رد عليه في ٣ سطور، وبأمر يوريه اللي دخل.`, done: R`ردك فيه ليه فاضي، والأمر بيطبع [[src/search.js]].`, sol: R`«[[git show]] على merge بيعرض بس الحتت اللي اتكتبت بإيد وقت حل conflict. هنا مفيش conflict، فمفيش حاجة يعرضها. بس الـ merge هو اللي دخّل ميزة البحث كلها لـ main، ولو شلته هتشيلها.»

~~~text git log -1 --first-parent --stat --oneline afe9ffb
afe9ffb Merge branch 'feature/search'
 src/search.js | 4 ++++
 1 file changed, 4 insertions(+)
~~~` },
            { lvl: 'تحدي', t: R`طلّع قايمة «الملفات الساخنة» آخر فترة: لكل ملف كام commit لمسه وكام سطر اتغيّر فيه إجمالي، مترتبين. من غير merges، وبأمر واحد ([[git log]] و [[awk]]).`, done: R`على المعمل [[src/cart.js]] أول واحد بـ ٥ commits.`, sol: R`~~~bash
git log --no-merges --format= --numstat --no-renames |
  awk -F'\t' '{ n[$3]++; c[$3] += $1 + $2 } END { for (f in n) printf "%3d commits %4d lines  %s\n", n[f], c[f], f }' |
  sort -rn
~~~

~~~text الناتج
  5 commits   24 lines  src/cart.js
  2 commits    9 lines  src/price.js
  2 commits    6 lines  src/search.js
  2 commits    2 lines  README.md
  1 commits    5 lines  src/coupon.js
~~~

- [[-F'\t']]: الأعمدة بـ tabs، فاسم ملف فيه مسافة مش هيتقطّع.
- [[--no-renames]]: عشان اسم الملف يطلع اسم عادي مش [[{cart.js => price.js}]]. والتمن إن يوم تغيير الاسم بيتحسب مسح وإضافة كاملين.
- ملف فوق خالص في القايمة دي مرشح لاختبارات أكتر أو لتقسيم.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=mona GIT_COMMITTER_EMAIL=mona@example.com GIT_AUTHOR_DATE=2026-11-24T10:00:00+0200 GIT_COMMITTER_DATE=2026-11-25T10:00:00+0200
git init -q -b main shop && cd shop
printf '1\n2\n3\n' > cart.js; git add .; git commit -qm "init, shop"
git switch -q -c side; echo s > s.js; git add .; git commit -qm side; git switch -q main
git mv cart.js price.js; git commit -qm rename
git merge -q --no-ff -m merge side
git log --format='%an|%cn|%as|%s' --max-parents=0
git log -1 --format= --name-status main^
git log -1 --format= --name-status --no-renames main^ | tr '\t\n' '  '; echo
echo "merge -p: [$(git log -1 -p --format= main)]"
echo "first-parent: $(git log -1 --first-parent --name-only --format= main)"
git log -1 --date=format:'%d/%m/%Y' --format=%ad
git log -1 --format='[%<(6)%an]'`, expect: [R`ali|mona|2026-11-24|init, shop`, R`R100`, R`D cart.js A price.js`, R`merge -p: []`, R`first-parent: s.js`, R`24/11/2026`, R`[ali   ]`] },
          ],
        },
        {
          cmd: "git log -L و blame -w",
          title: "قصة سطر: git log -L و --follow و blame اللي بيتجاهل الـ formatting",
          learn: R`تعرف أي سطر اتكتب ليه ومين غيّره من أول مرة، حتى لو الملف اتغيّر اسمه أو الكود كله اتعمله format، وتجهّز الريبو عشان [[blame]] يبقى مفيد للكل.`,
          out: R`[[git log -L 1,1:src/price.js]] بيطبع قصة سطر الضريبة: اتضاف [[0.10]]، وبعدها بقى [[0.14]]، ومين وليه.`,
          desc: R`[[git blame]] بيقول مين **آخر واحد** لمس كل سطر. وده غالبًا مش اللي انت عايزه: آخر واحد ممكن يكون شغّل formatter بس. [[blame -w]] بيتجاهل المسافات، و [[--ignore-rev]] بيتجاهل commit كامل بعينه.

ولو عايز القصة كلها مش آخر فصل: [[git log -L]] بيطبع كل commit غيّر السطور دي أو الـ function دي، من النهارده لحد أول مرة اتكتبت. و [[--follow]] بيعمل كده لملف كامل لما اسمه يتغيّر.`,
          example: R`git blame src/price.js
git blame -w src/price.js
git blame -L 5,6 src/price.js
git log --oneline -L 1,1:src/price.js
git log --oneline -s -L :total:src/price.js
git log --oneline --follow -- src/price.js
git blame --ignore-rev b83169d src/price.js
git config blame.ignoreRevsFile .git-blame-ignore-revs`,
          lines: [
            R`لكل سطر: آخر commit غيّره، ومين، وإمتى، ورقم السطر.`,
            R`نفسه بس بيتجاهل تغيير المسافات، فاللي عمل indent مش بيتحسب صاحب السطر.`,
            R`السطور من ٥ لـ ٦ بس. [[-L 5,+2]] نفس المعنى: من ٥ وعدد ٢.`,
            R`تاريخ السطر الأول كامل ومعاه الـ diff بتاع كل مرة اتغيّر.`,
            R`نفس الحكاية لـ function اسمها [[total]]، و [[-s]] بيشيل الـ diff ويسيب سطر لكل commit.`,
            R`تاريخ الملف حتى قبل ما اسمه يتغيّر. من غيرها بيقف عند تغيير الاسم.`,
            R`كأن الـ commit ده محصلش: السطور بتتنسب للي قبله.`,
            R`نفس التجاهل لكل [[blame]] في الريبو ده، من ملف فيه هاشات متشارك مع الفريق.`,
          ],
          try: R`على المعمل: مين كتب سطر [[let sum = 0]] فعلًا؟ وسطر الـ [[return]] اتغيّر كام مرة بجد؟ وملف [[src/price.js]] ليه كام commit؟`,
          sol: R`- [[blame]] العادي بيقول [[b83169da]] (الـ indent)، و [[blame -w]] بيقول [[^6f54708]]: Ahmed يوم 2026-11-01. ([[^]] = أول commit في التاريخ.)
- الـ [[return]]: [[git log --oneline -s -L 6,6:src/price.js]] بيطبع ٤، واحد منهم الـ indent. فبجد ٣: اتكتب، ودخلت الضريبة، ودخل التقريب.
- الملف: [[--follow]] بيطبع ٦، ومن غيرها ٢.`,
          teach: R`## ١. [[blame]]: اقرا السطر

~~~text git blame src/price.js
f4a93178 src/cart.js  (Sara  2026-11-09 10:00:00 +0200 1) const TAX = 0.14
0aae5d8b src/cart.js  (Sara  2026-11-03 10:00:00 +0200 2) 
^6f54708 src/cart.js  (Ahmed 2026-11-01 10:00:00 +0200 3) export function total(items) {
b83169da src/cart.js  (Ahmed 2026-11-14 10:00:00 +0200 4)     let sum = 0
b83169da src/cart.js  (Ahmed 2026-11-14 10:00:00 +0200 5)     for (const i of items) sum += i.price * i.qty
1803a037 src/price.js (Ahmed 2026-11-24 10:00:00 +0200 6)     return Math.round(sum * (1 + TAX) * 100) / 100
^6f54708 src/cart.js  (Ahmed 2026-11-01 10:00:00 +0200 7) }
~~~

خد السطر السادس من الشمال:

- [[1803a037]]: آخر commit غيّره.
- [[src/price.js]]: اسم الملف وقتها. لاحظ إن الباقي مكتوب قدامه [[src/cart.js]]: [[blame]] بيتتبع تغيير الاسم لوحده.
- [[Ahmed 2026-11-24 ...]]: مين وإمتى. و [[6)]]: رقم السطر دلوقتي.
- [[^6f54708]]: الـ [[^]] معناها «أول commit في التاريخ»، يعني السطر ده متغيّرش من أول المشروع.

خيارات مفيدة: [[-s]] من غير الاسم والتاريخ، و [[-e]] الإيميل بدل الاسم، و [[--date=short]].

---

## ٢. الـ blame بيتهم الشخص الغلط

سطر ٤ و ٥ مكتوب قدامهم Ahmed يوم ١٤، بـ commit اسمه [[style: indent with 4 spaces]]. الـ commit ده غيّر المسافات بس.

~~~text git blame -w src/price.js
f4a93178 src/cart.js  (Sara  2026-11-09 10:00:00 +0200 1) const TAX = 0.14
0aae5d8b src/cart.js  (Sara  2026-11-03 10:00:00 +0200 2) 
^6f54708 src/cart.js  (Ahmed 2026-11-01 10:00:00 +0200 3) export function total(items) {
^6f54708 src/cart.js  (Ahmed 2026-11-01 10:00:00 +0200 4)     let sum = 0
^6f54708 src/cart.js  (Ahmed 2026-11-01 10:00:00 +0200 5)     for (const i of items) sum += i.price * i.qty
1803a037 src/price.js (Ahmed 2026-11-24 10:00:00 +0200 6)     return Math.round(sum * (1 + TAX) * 100) / 100
^6f54708 src/cart.js  (Ahmed 2026-11-01 10:00:00 +0200 7) }
~~~

رجعوا لـ [[6f54708]]. دي لازم تبقى عادتك: **[[blame]] دايمًا بـ [[-w]].**

وفيه كمان [[-M]] (سطور اتنقلت جوه نفس الملف) و [[-C]] (اتنقلت من ملف تاني في نفس الـ commit)، و [[-C -C -C]] بيدوّر في كل التاريخ وبيبقى بطيء.

---

## ٣. commit الـ formatter

[[-w]] بيحل المسافات بس. لو الفريق شغّل Prettier وغيّر الـ quotes وكسّر السطور، لازم تتجاهل الـ commit نفسه:

~~~text git blame -s --ignore-rev b83169d src/price.js
f4a93178 src/cart.js  1) const TAX = 0.14
0aae5d8b src/cart.js  2) 
^6f54708 src/cart.js  3) export function total(items) {
^6f54708 src/cart.js  4)     let sum = 0
^6f54708 src/cart.js  5)     for (const i of items) sum += i.price * i.qty
1803a037 src/price.js 6)     return Math.round(sum * (1 + TAX) * 100) / 100
^6f54708 src/cart.js  7) }
~~~

وللفريق كله، ملف في أول الريبو فيه الهاشات **كاملة**:

~~~bash
printf '# indent only\n%s\n' "$(git rev-parse b83169d)" > .git-blame-ignore-revs
git config blame.ignoreRevsFile .git-blame-ignore-revs
~~~

~~~text .git-blame-ignore-revs
# indent only
b83169dafcc230e680ef2b4e01420e6e57cce33d
~~~

وبعدها [[git blame]] العادي بيتجاهله لوحده. و GitHub بيقرا نفس اسم الملف ده في صفحة الـ blame بتاعته (من وثائق GitHub).

**فخ الإعداد ده:** الـ config محلي، ولو الملف مش موجود (رجعت لـ branch قديم مثلًا) الـ [[blame]] كله بيقف:

~~~text git blame src/price.js
fatal: could not open object name list: .git-blame-ignore-revs
~~~

عشان كده متحطوش [[--global]]: هيكسر [[blame]] في كل ريبو مفيهوش الملف.

ونصيحة: خلّي الـ formatting في commit **لوحده**. لو اتخلط مع تعديل حقيقي مش هتعرف تتجاهله.

---

## ٤. القصة كلها: [[git log -L]]

[[blame]] قال إن سطر الضريبة بتاع [[f4a9317]]. طب قبلها كانت كام؟

~~~text git log -L 1,1:src/price.js --oneline
f4a9317 fix: tax rate is 14%
diff --git a/src/cart.js b/src/cart.js
index 6bf1576..c870dad 100644
--- a/src/cart.js
+++ b/src/cart.js
@@ -1,1 +1,1 @@
-const TAX = 0.10
+const TAX = 0.14
0aae5d8 feat: add tax to total
diff --git a/src/cart.js b/src/cart.js
index 404759d..6bf1576 100644
--- a/src/cart.js
+++ b/src/cart.js
@@ -1,0 +1,1 @@
+const TAX = 0.10
~~~

- الشكل [[-L from,to:file]]، وأرقام السطور بتاعة **النسخة الحالية**. git بيحسب لوحده السطر كان رقمه كام في كل commit.
- كمّل مع تغيير الاسم من غير ما تقوله.

والسبب مكتوب في الرسالة:

~~~text git log -L 1,1:src/price.js -s --format='%h %as %an: %s%n%b'
f4a9317 2026-11-09 Sara: fix: tax rate is 14%
الفاتورة كانت بتطلع أقل من الكاشير.

Closes #7

0aae5d8 2026-11-03 Sara: feat: add tax to total
~~~

### بـ اسم function

~~~text git log -L :total:src/price.js --oneline -s
1803a03 fix: round total to 2 decimals
b83169d style: indent with 4 spaces
0aae5d8 feat: add tax to total
6f54708 init shop
~~~

[[:total:]] يعني من السطر اللي فيه [[total]] لحد الـ function اللي بعدها. git بيعرف بداية الـ function بقاعدة بسيطة (سطر أوله حرف من غير مسافة). في لغات زي Python و C# النتيجة أدق لو كتبت في [[.gitattributes]]: [[*.py diff=python]].

---

## ٥. ملف اتغيّر اسمه: [[--follow]]

~~~text git log --oneline -- src/price.js
1803a03 fix: round total to 2 decimals
a340f3b refactor: rename cart.js to price.js
~~~

~~~text git log --oneline --follow -- src/price.js
1803a03 fix: round total to 2 decimals
a340f3b refactor: rename cart.js to price.js
b83169d style: indent with 4 spaces
f4a9317 fix: tax rate is 14%
0aae5d8 feat: add tax to total
6f54708 init shop
~~~

من غيرها كنت هتفتكر إن الملف عمره أسبوع. وهي لملف **واحد** بس:

~~~text git log --oneline --follow -- src/price.js README.md
fatal: --follow requires exactly one pathspec
~~~

---

## ٦. سطر اتمسح

[[blame]] بيشوف الموجود بس. السطر اللي اتشال ملوش صاحب فيه. استخدم [[git log -S"text"]] (درس «git log -S / blame»)، أو مشروع [[gone.sh]] في الوحدة دي.

وبديل لو عارف إصدار كان السطر فيه: [[git blame --reverse v1.0.0..HEAD -- src/coupon.js]]. ده بيقولك لكل سطر **آخر** commit كان لسه موجود فيه، فاللي بعده هو اللي شاله.

---

## ٧. فخ Git Bash مع [[/regex/]]

بدل أرقام السطور ينفع تكتب regex: من أول سطر فيه [[return]] وعدد ١. على لينكس بيشتغل. على Git Bash:

~~~text git blame -L /return/,+1 src/price.js
usage: git blame [<options>] [<rev-opts>] [<rev>] [--] <file>
~~~

رسالة مالهاش علاقة بالمشكلة. اللي حصل: Git Bash بيحوّل أي حاجة أولها [[/]] لمسار ويندوز ([[C:/Program Files/Git/return/...]]) قبل ما git يشوفها. اقفل التحويل للأمر ده:

~~~text MSYS_NO_PATHCONV=1 git blame -L /return/,+1 src/price.js
1803a03 (Ahmed 2026-11-24 10:00:00 +0200 6)     return Math.round(sum * (1 + TAX) * 100) / 100
~~~

نفس الفخ بيظهر مع أي أمر بياخد حاجة أولها [[/]]، زي [[git sparse-checkout set --no-cone /file.txt]] و [[docker run -v]]. وعلى PowerShell مفيش تحويل، فالأمر بيشتغل من غيرها.

---

## الخلاصة

| السؤال | الأمر |
|---|---|
| مين كتب السطر ده بجد؟ | [[git blame -w -L 6,6 <file>]] |
| السطر ده كان إيه قبل كده؟ | [[git log -L 6,6:<file>]] |
| الـ function دي اتغيّرت إزاي؟ | [[git log -L :name:<file>]] |
| تاريخ ملف اتغيّر اسمه | [[git log --follow -- <file>]] |
| تجاهل الـ formatter | [[.git-blame-ignore-revs]] |
| سطر اتمسح | [[git log -S"text"]] |`,
          deep: {
            why: R`قبل ما تغيّر سطر شكله غريب، لازم تعرف ليه اتكتب كده. غالبًا فيه سبب: عميل اشتكى، أو حالة طرفية. من غير القصة هتشيله، والمشكلة القديمة ترجع. و [[-L]] بيجيب السبب من رسالة الـ commit في ثانية.`,
            how: R`[[blame]] بيبدأ بكل السطور منسوبة لآخر commit، وبيقارن الملف بالـ parent: السطور اللي موجودة زي ما هي بتتنقل مسؤوليتها للـ parent، واللي اتغيّرت بتفضل. ويكرر لحد ما كل سطر يلاقي صاحبه. و [[-w]] و [[--ignore-rev]] بيغيّروا معنى «زي ما هي». و [[-L]] في [[log]] بيعمل العكس: بيمسك مدى سطور ويحسب مكانه في كل نسخة أقدم من الـ hunks بتاعة الـ diff.`,
            when: R`[[blame -w]] لما تسأل «أسأل مين؟». و [[log -L]] لما تسأل «ليه؟». و [[--follow]] أول ما تلاقي تاريخ ملف قصير بشكل مريب. و [[.git-blame-ignore-revs]] في نفس الـ PR اللي بيدخّل formatter لأول مرة.`,
            mistakes: R`تصدّق [[blame]] من غير [[-w]]. وتروح تتخانق مع اللي اسمه طلع وهو شغّل formatter بس. وتقف عند أول commit بدل ما تكمّل لورا. وتحط [[blame.ignoreRevsFile]] global. وهاش مختصر في الملف (لازم كامل). وتعمل squash لـ commit الـ formatting فالهاش اللي في الملف يبقى مش موجود.`,
          },
          ref: [
            { t: "git docs: git-blame", url: "https://git-scm.com/docs/git-blame" },
            { t: "git docs: git-log -L", url: "https://git-scm.com/docs/git-log#Documentation/git-log.txt--Lltstartgtltendgtltfilegt" },
            { t: "Pro Git: Debugging with Git", url: "https://git-scm.com/book/en/v2/Git-Tools-Debugging-with-Git" },
            { t: "GitHub Docs: Ignore commits in the blame view", url: "https://docs.github.com/en/repositories/working-with-files/using-files/viewing-and-understanding-files#ignore-commits-in-the-blame-view" },
          ],
          pre: ["git/git log -S / blame", "git/git log --stat --name-status --format"],
          practice: [
            { lvl: 'سريع', t: R`من ناتج [[git blame src/price.js]] اللي فوق، من غير ما تشغّل: [[blame -w]] هيغيّر صاحب أنهي سطور؟ وليه السطر ٦ مش هيتغيّر مع إن الـ indent لمسه؟`, done: R`قلت ٤ و ٥، وشرحت السطر ٦.`, sol: R`السطر ٤ و ٥ بس: كل اللي حصل فيهم بعد [[6f54708]] مسافات.

السطر ٦ اتغيّر **محتواه** بعد الـ indent: [[1803a03]] دخّل [[Math.round]] يوم ٢٤. [[blame]] بيقف عند آخر تغيير حقيقي، وده حقيقي. يعني الـ indent تحته مش فوقه.` },
            { lvl: 'تطبيق', t: R`حالة حقيقية: العميل بيسأل «الضريبة كانت ١٠٪، بقت ١٤٪ من إمتى وليه؟». رد عليه بجملة، وكل كلمة فيها من الريبو.`, done: R`الجملة فيها التاريخ، والشخص، والسبب، ورقم التذكرة.`, sol: R`~~~text git log -L 1,1:src/price.js -s --format='%h %as %an: %s%n%b'
f4a9317 2026-11-09 Sara: fix: tax rate is 14%
الفاتورة كانت بتطلع أقل من الكاشير.

Closes #7

0aae5d8 2026-11-03 Sara: feat: add tax to total
~~~

الرد: «من يوم 2026-11-09. Sara عدّلتها في تذكرة رقم ٧ لأن الفاتورة كانت بتطلع أقل من الكاشير.»

لاحظ إن السبب موجود عشان حد كتب جسم للرسالة. [[fix: tax]] لوحدها مكانتش هتجاوب على «ليه».` },
            { lvl: 'تطبيق', t: R`صلّح: زميلك بيقول «ملف [[price.js]] اتعمل من الصفر يوم ١٧ نوفمبر، [[git log]] بيقول كده». وريله إنه غلط بطريقتين: واحدة بـ [[--follow]] وواحدة من غيرها.`, done: R`الطريقتين بيطبعوا ٦ commits أولهم [[6f54708 init shop]].`, sol: R`~~~bash
git log --oneline --follow -- src/price.js
git log --oneline -- src/price.js src/cart.js
~~~

~~~text الناتج (الاتنين زي بعض)
1803a03 fix: round total to 2 decimals
a340f3b refactor: rename cart.js to price.js
b83169d style: indent with 4 spaces
f4a9317 fix: tax rate is 14%
0aae5d8 feat: add tax to total
6f54708 init shop
~~~

التانية محتاجة تعرف الاسم القديم: [[git log --name-status --diff-filter=R]] بيطبعهولك. وميزتها إنها بتشتغل مع كذا ملف، و [[--follow]] لواحد بس.` },
            { lvl: 'تطبيق', t: R`جهّز الريبو للفريق: ملف [[.git-blame-ignore-revs]] فيه commit الـ indent بتعليق، والإعداد المحلي، واتأكد. وبعدين جرّب [[git blame]] بعد ما تشيل الملف، وارجع كل حاجة زي ما كانت.`, done: R`السطر ٤ بيطلع [[^6f54708]] من غير [[-w]]، وشفت رسالة [[could not open object name list]]، والريبو نضيف في الآخر.`, sol: R`~~~bash
printf '# indent only\n%s\n' "$(git rev-parse b83169d)" > .git-blame-ignore-revs
git config blame.ignoreRevsFile .git-blame-ignore-revs
git blame -s src/price.js

rm .git-blame-ignore-revs && git blame src/price.js
git config --unset blame.ignoreRevsFile
~~~

~~~text git blame -s src/price.js
f4a93178 src/cart.js  1) const TAX = 0.14
0aae5d8b src/cart.js  2) 
^6f54708 src/cart.js  3) export function total(items) {
^6f54708 src/cart.js  4)     let sum = 0
^6f54708 src/cart.js  5)     for (const i of items) sum += i.price * i.qty
1803a037 src/price.js 6)     return Math.round(sum * (1 + TAX) * 100) / 100
^6f54708 src/cart.js  7) }
~~~

- [[git rev-parse]] عشان الهاش يتكتب كامل. المختصر بيترفض.
- في مشروع حقيقي الملف بيتعمله commit، وسطر [[git config]] بيتكتب في الـ README، لأن الإعداد مبيتنقلش مع الـ clone.` },
            { lvl: 'تحدي', t: R`ابني [[lines.sh <path>]]: كل شخص كاتب كام سطر من اللي **موجودين دلوقتي**، مترتبين، من غير ما الـ formatting يتحسب. وبعدين اكتب في سطرين ليه الرقم ده مينفعش يتقاس بيه شغل حد.`, done: R`على [[src]] بيطبع Ahmed و Mona و Sara بالترتيب، والمجموع بيساوي عدد السطور كلها.`, sol: R`~~~bash lines.sh
#!/bin/sh
# lines.sh [مسار]: كل واحد كاتب كام سطر من اللي موجودين دلوقتي
git ls-files -- "$__{1:-.}" | while read -r f; do
  git blame -w --line-porcelain -- "$f" | sed -n 's/^author //p'
done | sort | uniq -c | sort -rn
~~~

~~~text sh lines.sh src
     10 Ahmed
      4 Mona
      2 Sara
~~~

- [[--line-porcelain]]: الشكل الثابت للسكربتات، وبيكرر [[author]] لكل سطر. [[--porcelain]] العادي بيكتبه أول مرة بس، فالعدّ هيطلع غلط.
- [[while read -r f]]: ملف ملف، عشان الأسامي اللي فيها مسافات.

**ليه مينفعش مقياس:** Mona صلّحت باج بسطر واحد بعد يومين بحث، و [[package-lock.json]] بيدّي حد ٨٠٠٠ سطر في ثانية. ده رقم بيقول «أسأل مين»، مش «مين أحسن».` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main shop && cd shop
git config core.autocrlf false
c() { git add -A; GIT_AUTHOR_NAME=$1 GIT_AUTHOR_EMAIL=$1@example.com GIT_COMMITTER_NAME=$1 GIT_COMMITTER_EMAIL=$1@example.com git commit -qm "$2"; }
printf 'const TAX = 0.10\nfunction f() {\n  return 1\n}\n' > cart.js; c Sara init
printf 'const TAX = 0.14\nfunction f() {\n  return 1\n}\n' > cart.js; c Mona "fix: tax"
printf 'const TAX = 0.14\nfunction f() {\n    return 1\n}\n' > cart.js; c Ahmed "style: indent"; style=$(git rev-parse HEAD)
git mv cart.js price.js; c Ahmed rename
who() { git blame "$@" --line-porcelain -L 3,3 price.js | sed -n 's/^author //p'; }
echo "plain: $(who)"; echo "w: $(who -w)"; echo "ignore: $(who --ignore-rev "$style")"
echo "line 1: $(git log -L 1,1:price.js -s --format=%s | tr '\n' ',')"
echo "follow: $(git log --oneline --follow -- price.js | wc -l | tr -d ' ') plain: $(git log --oneline -- price.js | wc -l | tr -d ' ')"
git config blame.ignoreRevsFile .git-blame-ignore-revs; git blame price.js 2>&1 | head -n 1
git config --unset blame.ignoreRevsFile
MSYS_NO_PATHCONV=1 git blame -s -L /return/,+1 price.js | sed 's/.*) */regex: /'`, expect: [R`plain: Ahmed`, R`w: Sara`, R`ignore: Sara`, R`line 1: fix: tax,init,`, R`follow: 4 plain: 1`, R`could not open object name list`, R`regex: return 1`] },
          ],
        },
        {
          cmd: "git grep",
          title: "دوّر في الكود وفي أي إصدار وفي كل الـ branches بـ git grep",
          learn: R`تلاقي أي حاجة في الكود بسرعة من غير [[node_modules]]، وتدوّر في إصدار قديم أو branch تاني من غير ما تنتقل له، وتعمل فحص بسيط يوقف الـ CI.`,
          out: R`[[git grep -n TAX v1.0.0]] بيطبع السطرين اللي فيهم [[TAX]] زي ما كانوا في الإصدار، وانت لسه على main.`,
          desc: R`[[git grep]] زي [[grep -r]] بس بيفهم الريبو: بيدوّر في الملفات اللي git متابعها بس، فمفيش [[node_modules]] ولا ملفات build ولا محتوى [[.git]]. ولو اديته اسم commit أو branch أو tag، بيدوّر في النسخة دي من غير ما يلمس ملفاتك.

وبيخرج بـ صفر لو لقى و ١ لو ملقاش، فبيتحط في [[if]] على طول. والفخ المشهور فيه هو نفس فخ [[grep]]: [[.]] و [[*]] و [[[]] ليهم معنى في الـ regex، فلو بتدوّر على كود زي ما هو استخدم [[-F]].`,
          example: R`git grep -n total
git grep -n -F 'i.price * i.qty'
git grep -n -p 'return' -- src
git grep --break --heading -n return
git grep -n -e TAX --and --not -e const
git grep -l --all-match -e TAX -e round
git grep -n TAX v1.0.0
git grep -n gift feature/gift`,
          lines: [
            R`كل سطر فيه الكلمة، ومعاه اسم الملف ورقم السطر ([[-n]]).`,
            R`[[-F]]: النص زي ما هو، من غير ما [[.]] و [[*]] يبقى ليهم معنى خاص.`,
            R`[[-p]] بيطبع كمان اسم الـ function اللي السطر جواها (بـ [[=]] بدل [[:]]). وبعد [[--]] المسار.`,
            R`شكل أسهل للعين: اسم الملف مرة واحدة، وتحته السطور، وسطر فاضي بين الملفات.`,
            R`شروط على **نفس السطر**: فيه [[TAX]] ومفيهوش [[const]]. كل نمط قدامه [[-e]].`,
            R`أسامي الملفات اللي فيها الاتنين، حتى لو في سطرين مختلفين.`,
            R`نفس البحث في إصدار قديم. اسم الإصدار بيتكتب قدام كل سطر.`,
            R`وفي branch تاني من غير [[switch]].`,
          ],
          try: R`على المعمل: في أنهي ملفات كلمة [[SAVE10]]؟ وكانت موجودة في [[v1.0.0]] في كام ملف؟ وكلمة [[gift]] موجودة فين؟`,
          sol: R`~~~bash
git grep -l SAVE10              # README.md و src/coupon.js
git grep -l SAVE10 v1.0.0       # v1.0.0:src/coupon.js بس
git grep -l gift                # ولا حاجة، ورقم الخروج 1
git grep -l gift feature/gift   # feature/gift:src/gift.js
~~~

[[gift]] مش في main أصلًا، فالبحث العادي فاضي. لو شاكك إن حاجة في branch تاني، اديله الـ branches كلها (القسم ٤).`,
          teach: R`## ١. الأساس

~~~text git grep -n total
src/price.js:3:export function total(items) {
~~~

الفرق عن [[grep -r]] بيبان لما يبقى فيه مكتبات. زوّدنا [[node_modules]] فيها ٣ ملفات:

~~~text grep -rn total . --include='*.js' | sort
./node_modules/lib/1.js:1:export function total() {}
./node_modules/lib/2.js:1:export function total() {}
./node_modules/lib/3.js:1:export function total() {}
./src/price.js:3:export function total(items) {
~~~

[[git grep]] طبع سطر واحد: الكود بتاعك بس. في مشروع حقيقي الفرق بين ٣ سطور و ٣٠ ألف.

| الخيار | بيعمل إيه |
|---|---|
| [[-n]] | رقم السطر |
| [[-i]] | من غير فرق كابيتال وسمول |
| [[-w]] | كلمة كاملة ([[sum]] مش [[summary]]) |
| [[-l]] و [[-L]] | أسامي الملفات اللي فيها، واللي **مفيهاش** |
| [[-c]] | عدد السطور في كل ملف |
| [[-o]] و [[-h]] | الجزء المطابق بس، ومن غير اسم الملف |
| [[-C 2]] | سطرين قبل وسطرين بعد |
| [[-q]] | متطبعش، رقم الخروج بس |

لو بتكتب [[-n]] كل مرة: [[git config --global grep.lineNumber true]].

---

## ٢. النص ولا الـ regex؟

~~~text git grep -n 'i.price * i.qty'
(فاضي، ورقم الخروج 1)
~~~

السطر موجود! بس [[ *]] في الـ regex معناها «مسافة، صفر مرة أو أكتر»، فالنجمة نفسها مبتتطابقش. وبـ [[-F]]:

~~~text git grep -F -n 'i.price * i.qty'
src/price.js:5:    for (const i of items) sum += i.price * i.qty
~~~

ومع [[[]] بيقع خالص:

~~~text git grep 'CODES['
fatal: command line, 'CODES[': Invalid regular expression
~~~

الأنواع: العادي (basic)، و [[-E]] (ممتد: [[+]] و [[|]] و [[()]] من غير backslash)، و [[-P]] (Perl: [[\d]] و [[\b]])، و [[-F]] نص.

~~~text git grep -E -n 'SAVE[0-9]+'
README.md:2:Coupons: SAVE10 gives 10% off.
src/coupon.js:1:const CODES = { SAVE10: 0.10 }
~~~

---

## ٣. السطر ده جوه إيه؟

~~~text git grep -n -p 'return' -- src/search.js src/price.js
src/price.js=3=export function total(items) {
src/price.js:6:    return Math.round(sum * (1 + TAX) * 100) / 100
src/search.js=1=export function search(items, text) {
src/search.js:3:  return items.filter(i => i.name.toLowerCase().includes(t))
~~~

[[-p]] ([[--show-function]]): السطر اللي فيه [[=]] هو بداية الـ function. و [[-W]] بيطبع الـ function كلها:

~~~text git grep -W -n 'CODES\['
src/coupon.js=3=export function applyCoupon(sum, code) {
src/coupon.js:4:  return sum * (1 - (CODES[code] || 0))
src/coupon.js-5-}
~~~

[[:]] السطر المطابق، و [[=]] عنوان الـ function، و [[-]] سياق.

### شروط مركّبة

~~~text git grep -n -e TAX --and --not -e const
src/price.js:6:    return Math.round(sum * (1 + TAX) * 100) / 100
~~~

- [[--and]] و [[--not]] و [[--or]] على **نفس السطر**.
- [[--all-match]] على **الملف**: كل الأنماط موجودة فيه في أي مكان. لازم معاه [[-l]] عشان يبقى مفهوم.

---

## ٤. في نسخة تانية

~~~text git grep -n TAX v1.0.0
v1.0.0:src/cart.js:1:const TAX = 0.10
v1.0.0:src/cart.js:6:  return sum * (1 + TAX)
~~~

ينفع أكتر من نسخة في نفس الأمر، وكل الـ branches:

~~~text git grep -n gift $(git for-each-ref --format='%(refname:short)' refs/heads)
feature/gift:src/gift.js:1:export function useGift(sum, gift) {
feature/gift:src/gift.js:2:  return Math.max(0, sum - gift.value)
~~~

وفي التاريخ كله: [[git grep -l gift $(git rev-list --all)]]. بس ده بطيء وبيكرر نفس الملف لكل commit. لو سؤالك «دخل إمتى وطلع إمتى» يبقى [[git log -S]] هو المناسب:

| السؤال | الأداة |
|---|---|
| موجود فين **دلوقتي**؟ | [[git grep]] |
| موجود في **الإصدار ده**؟ | [[git grep ... v1.0.0]] |
| **اتغيّر إمتى**؟ | [[git log -S]] أو [[-G]] |
| مين كتب **السطر ده**؟ | [[git blame -w]] |

---

## ٥. إيه اللي مش بيدوّر فيه

ملف لسه معملتلوش [[git add]] مش بيظهر:

~~~bash
echo 'TODO gift' > notes.txt
git grep -n TODO               # ولا حاجة
git grep --untracked -n TODO   # notes.txt:1:TODO gift
~~~

- [[--untracked]]: والجديد كمان، بس لسه بيحترم [[.gitignore]].
- [[--cached]]: النسخة اللي في الـ index بدل اللي على الديسك.
- [[--no-index]]: فولدر عادي مش ريبو.

ومن جوه فولدر فرعي بيدوّر فيه هو بس. للريبو كله من أي مكان: [[git grep -n SAVE10 -- :/]].

---

## ٦. في سكربت أو CI

رقم الخروج: صفر لقى، و ١ ملقاش، و ١٢٨ غلط في الأمر نفسه. فحص إن محدش ساب [[console.log]]:

~~~bash guard.sh
#!/bin/sh
# guard.sh: يوقف الـ CI لو فيه حاجة متتساب في الكود
bad=0
git grep -nF -e 'console.log(' -e 'debugger' -- src && { echo "↑ شيل أوامر الطباعة دي" >&2; bad=1; }
git grep -nw TODO -- src | grep -vE 'TODO\(#[0-9]+\)' && { echo "↑ كل TODO لازم رقم: TODO(#12)" >&2; bad=1; }
exit $bad
~~~

~~~text sh guard.sh   (بعد ما سبنا سطرين غلط)
src/price.js:8:  console.log(sum)
↑ شيل أوامر الطباعة دي
src/price.js:9:  // TODO fix later
↑ كل TODO لازم رقم: TODO(#12)
~~~

رقم الخروج ١، فالـ CI بيقف. وعلى الكود النضيف مبيطبعش حاجة ويخرج بصفر.

## الخلاصة

- كود زي ما هو: [[-F]]. وكلمة كاملة: [[-w]].
- للعين: [[--break --heading -n]]. ولأمر تاني: [[-l]].
- إصدار أو branch تاني: اكتب اسمه في الآخر، قبل [[--]].
- فاضي ومتأكد إنه موجود؟ يا إما regex، يا إما الملف untracked، يا إما انت في فولدر فرعي.`,
          deep: {
            why: R`بحث الـ editor بيدوّر في النسخة اللي قدامك بس. أول ما السؤال يبقى «كان مكتوب إزاي في الإصدار اللي عند العميل؟» محتاج أداة بتقرا من git نفسه. وكمان نفس الأمر بيشتغل على السيرفر وفي الـ CI من غير تسطيب.`,
            how: R`بياخد قايمة الملفات من الـ index بدل ما يمشي على الفولدرات، فبيتجنب كل المتجاهَل من غير ما يقرا [[.gitignore]]، وبيدوّر بكذا thread في نفس الوقت (العدد في [[grep.threads]]). وعشان كده ملف لسه معملتلوش [[add]] مش بيظهر: هو مش في القايمة أصلًا. ولما تديله commit بيقرا محتوى الملفات من الـ objects في الذاكرة، فمفيش حاجة بتتكتب على الديسك.`,
            when: R`قبل ما تغيّر اسم function (مين بيستخدمها؟)، وقبل ما تمسح متغيّر بيئة، ولما تشوف رسالة غلط وعايز مكانها في الكود، وفي فحوص CI البسيطة. ولو محتاج بحث في فولدر مش ريبو أو سرعة أعلى في ملايين الملفات: ripgrep ([[rg]]).`,
            mistakes: R`تدوّر على كود فيه [[(]] أو [[*]] من غير [[-F]]. وتقول «مش موجود» والملف untracked أو انت في فولدر فرعي. وتكتب الـ commit بعد [[--]] فيتحسب مسار. وفحص CI بـ [[git grep -q]] من غير ما تفرّق بين ١ و ١٢٨. وتدوّر بيه على سر اتمسح: هو في التاريخ لسه، ومحتاج [[git log -S]].`,
          },
          ref: [
            { t: "git docs: git-grep", url: "https://git-scm.com/docs/git-grep" },
            { t: "Pro Git: Searching", url: "https://git-scm.com/book/en/v2/Git-Tools-Searching" },
          ],
          pre: ["git/git log -S / blame", { to: "git/HEAD~2 و @{u} و commit:file", why: R`أي اسم commit من هناك ينفع هنا` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) أسامي الملفات اللي فيها [[return]]. (٢) الملفات اللي مفيهاش. (٣) [[sum]] ككلمة كاملة في [[src/coupon.js]] بأرقام السطور. (٤) كل أكواد الخصم (حروف كابيتال وبعدها أرقام) من غير أسامي ملفات.`, done: R`الرابع طبع [[SAVE10]] مرتين.`, sol: R`~~~bash
git grep -l return
git grep -L return
git grep -nw sum -- src/coupon.js
git grep -ohE '[A-Z]+[0-9]+'
~~~

~~~text الرابع ومعاه | sort | uniq -c
      2 SAVE10
~~~

[[-o]] الجزء المطابق بس، و [[-h]] من غير اسم الملف، و [[-E]] عشان [[+]] تشتغل.` },
            { lvl: 'تطبيق', t: R`صلّح: زميلك عايز يغيّر السطر [[(CODES[code] || 0)]] ودوّر بـ [[git grep '(CODES[code] || 0)']] وملقاش حاجة، فقال «مش موجود». إيه اللي حصل؟`, done: R`لقيته في [[src/coupon.js:4]]، وشرحت ليه الأمر الأول فاضي من غير غلط.`, sol: R`[[[code]]] في الـ regex معناها «حرف واحد من c أو o أو d أو e». فالأمر كان بيدوّر على [[CODESc]] مثلًا. مفيش رسالة غلط لأن الـ regex **صحيح**، بس معناه تاني.

~~~text git grep -nF '(CODES[code] || 0)'
src/coupon.js:4:  return sum * (1 - (CODES[code] || 0))
~~~

قارن بـ [['CODES[']]: القوس مفتوح ومتقفلش، فدي بتقع برسالة. الأخطر هي اللي مبتقعش.` },
            { lvl: 'تطبيق', t: R`قارن وقيس: اعمل [[node_modules]] فيها ٢٠٠٠ ملف صغير ومتجاهَلة، وقيس [[grep -rn total .]] و [[git grep -n total]] بـ [[time]]. عدد النتايج والوقت.`, done: R`عندك رقمين للوقت ورقمين للنتايج، والفرق في النتايج بالظبط ٢٠٠٠ أو أكتر.`, sol: R`~~~bash
mkdir -p node_modules/lib
for i in $(seq 2000); do echo 'export function total() {}' > node_modules/lib/$i.js; done
echo node_modules >> .git/info/exclude
time grep -rn total . --exclude-dir=.git | wc -l
time git grep -n total | wc -l
rm -rf node_modules
~~~

~~~text الناتج
grep -rn:  2001 0.350 ثانية 
git grep:  1 0.039 ثانية 
~~~

الوقت عندك هيختلف. المهم إن [[git grep]] مبيفتحش الملفات دي من الأساس.

[[.git/info/exclude]] زي [[.gitignore]] بس على جهازك انت ومش بيدخل الريبو. مناسب لتجربة.` },
            { lvl: 'تطبيق', t: R`حالة حقيقية: هتغيّر اسم [[applyCoupon]]. اجمع كل اللي لازم يتغيّر: الكود، والتوثيق، وأي branch مفتوح بيستخدمه. وغيّره في main بأمر واحد.`, done: R`[[git grep applyCoupon]] بعد التغيير فاضي، و [[git diff --stat]] فيه ملف واحد.`, sol: R`~~~bash
git grep -n applyCoupon                       # فين في main
git grep -ln applyCoupon feature/gift         # والـ branch المفتوح؟
git grep -lz applyCoupon | xargs -0 sed -i 's/\bapplyCoupon\b/useCoupon/g'
git diff --stat
~~~

~~~text git diff --stat
 src/coupon.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

- [[-l]] أسامي الملفات بس، و [[-z]] مع [[xargs -0]] عشان الأسامي اللي فيها مسافات.
- [[\b]] حدود الكلمة: من غيرها [[applyCouponCode]] كان هيتغيّر نصه.
- الـ branch المفتوح هيفضل بالاسم القديم: هو كمان فيه الملف. بلّغ صاحبه قبل ما تدمج، لأن git مش هيعتبره conflict لو استخدمه في ملف جديد.
- على الماك: [[sed -i '']] بدل [[sed -i]]، و [[\b]] مش مدعومة في [[sed]] بتاعه.
- رجّع المعمل: [[git restore src]].` },
            { lvl: 'تحدي', t: R`زوّد على [[guard.sh]]: يفحص كمان إن مفيش عنوان [[http://localhost]] في [[src]]، ويستثني ملفات الاختبار ([[*.test.js]])، ويفرّق بين «لقى مخالفة» (١) و«الفحص نفسه وقع» (٢).`, done: R`كود نضيف = ٠، ومخالفة = ١ بالسطر والملف، وتشغيله برة ريبو = ٢.`, sol: R`~~~bash guard2.sh
#!/bin/sh
# guard2.sh: 0 نضيف، 1 فيه مخالفة، 2 الفحص نفسه وقع
bad=0
check() { # check <رسالة> <أنماط git grep...>
  say=$1; shift
  git grep -n "$@" -- src ':!*.test.js'
  case $? in
    0) echo "↑ $say" >&2; bad=1 ;;
    1) ;;
    *) echo "الفحص نفسه وقع: $say" >&2; exit 2 ;;
  esac
}
check "شيل أوامر الطباعة" -F -e 'console.log(' -e 'debugger'
check "العنوان لازم ييجي من الإعدادات" -F -e 'http://localhost'
exit $bad
~~~

~~~text على كود فيه مخالفة في ملف عادي وملف اختبار
src/price.js:8:const API = 'http://localhost:3000'
↑ العنوان لازم ييجي من الإعدادات
exit=1
~~~

- [[":!*.test.js"]]: pathspec بيستثني. لازم quotes عشان [[!]] ليها معنى في bash التفاعلي.
- **ليه نفرّق بين ١ و ٢؟** لو كتبت [[if git grep ...; then]] بس، الفحص اللي بيقع (regex غلط مثلًا) بيرجّع ١٢٨، والـ [[if]] بتعتبرها «ملقاش»، فالـ CI أخضر والفحص مش شغال أصلًا.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
git init -q -b main shop && cd shop && mkdir src node_modules
echo node_modules > .gitignore
printf 'const TAX = 0.10\nexport function total(i) {\n  return i.price * i.qty * TAX\n}\n' > src/a.js
echo 'function total() {}' > node_modules/x.js
git add .; git commit -qm one; git tag v1
sed 's/0.10/0.14/' src/a.js > t && cat t > src/a.js && rm t; git commit -qam two
git grep -n total
git grep -n 'i.price * i.qty'; echo "regex exit=$?"
git grep -nF 'i.price * i.qty' | cut -d: -f1,2
git grep -h 'const TAX' v1
git grep -n -e TAX --and --not -e const | cut -d: -f2
echo TODO > new.txt; git grep -c TODO; echo "untracked exit=$?"; git grep --untracked -c TODO
git grep 'a[' 2>/dev/null; echo "bad regex exit=$?"`, expect: [R`src/a.js:2:export function total(i) {`, R`regex exit=1`, R`src/a.js:3`, R`const TAX = 0.10`, R`untracked exit=1`, R`new.txt:1`, R`bad regex exit=128`] },
          ],
        },
        {
          cmd: "git shortlog و .mailmap",
          title: "مين عمل إيه: git shortlog، وتوحيد الأسامي بـ .mailmap",
          learn: R`تطلّع المشاركين وشغل كل واحد في أي فترة، وتوحّد الشخص اللي ليه اسمين أو إيميلين من غير ما تعيد كتابة التاريخ.`,
          out: R`[[git shortlog -sne HEAD]] بيطبع Mona مرتين بإيميلين، وبعد [[.mailmap]] بيطبعها مرة واحدة بـ ٣.`,
          desc: R`[[git shortlog]] بيلم الـ commits تحت اسم كل شخص. [[-s]] للعدد بس، و [[-n]] بيرتّب بالأكتر، و [[-e]] بيوري الإيميل. ومعاه نطاق زي [[v1.0.0..HEAD]] بيبقى قسم «شكرًا لـ» في الـ release notes.

والمشكلة اللي هتقابلها على طول: نفس الشخص عمل commits من جهاز الشغل ومن البيت بإيميلين، فبيتحسب اتنين. ملف [[.mailmap]] في أول الريبو بيقول لـ git «الاتنين دول واحد»، من غير ما يلمس الـ commits القديمة.`,
          example: R`git shortlog -sn --no-merges HEAD
git shortlog -sne HEAD
git shortlog --no-merges --format='%h %s' v1.0.0..HEAD
printf 'Mona <mona@example.com> <mona@home.example>\n' > .mailmap
git check-mailmap 'Mona <mona@home.example>'
git log --format='%ae -> %aE' -1 e233c3b
git shortlog -sn HEAD -- src/search.js`,
          lines: [
            R`عدد commits كل شخص، من الأكتر للأقل، من غير الدمج.`,
            R`نفسه بالإيميل، فبيكشف الشخص المتكرر.`,
            R`شغل كل واحد من آخر إصدار، وكل سطر بالهاش والرسالة.`,
            R`سطر في [[.mailmap]]: الاسم والإيميل الصح، وبعدهم الإيميل اللي اتكتب في الـ commits.`,
            R`بيجرّب القاعدة: اديله هوية يقولك git هيعرضها إزاي.`,
            R`[[%ae]] المتخزن فعلًا، و [[%aE]] بعد [[.mailmap]]. الحرف الكابيتال هو اللي بيحترم الملف.`,
            R`مين اشتغل على ملف معين بس.`,
          ],
          try: R`على المعمل: اطبع المشاركين بالإيميلات، ولاقي المتكرر، واكتب [[.mailmap]]، واتأكد إن العدد بقى ٣ أشخاص. وبعدين امسح الملف عشان المعمل يفضل نضيف.`,
          sol: R`~~~bash
git shortlog -sne HEAD
printf 'Mona <mona@example.com> <mona@home.example>\n' > .mailmap
git shortlog -sne HEAD
rm .mailmap
~~~

قبل: ٤ سطور، Mona فيهم مرتين (٢ و ١). وبعد: ٣ سطور و Mona بـ ٣. الملف بيشتغل من أول ما يتحفظ، مش لازم commit.`,
          teach: R`## ١. [[shortlog]]

~~~text git shortlog --no-merges --format='%h %s' v1.0.0..HEAD
Ahmed (2):
      b83169d style: indent with 4 spaces
      1803a03 fix: round total to 2 decimals

Mona (3):
      cbf35ab feat: add search
      eec1806 fix: search ignores case
      e233c3b docs: explain coupons

Sara (2):
      f4a9317 fix: tax rate is 14%
      a340f3b refactor: rename cart.js to price.js
~~~

الأرقام بس:

~~~text git shortlog -sn --no-merges HEAD
     4	Ahmed
     3	Mona
     3	Sara
~~~

من غير [[--no-merges]] كان Ahmed هيبقى ٥، لأن اللي بيدوس «Merge» بيتحسب له commit.

كل فلاتر [[git log]] بتشتغل هنا: [[--since]]، و [[-- path]]، والنطاقات.

~~~text git shortlog -s -n HEAD -- src/search.js
     2	Mona
~~~

---

## ٢. فخ السكربتات: لازم [[HEAD]]

جوه سكربت أو CI:

~~~text git shortlog -sn | wc -l
0
~~~

فاضي، ومن غير أي غلط. لما مفيش ترمنال، [[shortlog]] بيستنى الـ log يجيله على الـ stdin ([[git log | git shortlog]] استخدام قديم ليه). كتابة [[HEAD]] بتحدد إنه يقرا من الريبو:

~~~text git shortlog -sn HEAD
     5	Ahmed
     3	Mona
     3	Sara
~~~

**اكتب [[HEAD]] دايمًا.** وممكن السكربت يعلّق بدل ما يطبع فاضي، لو الـ stdin مفتوح ومحدش بيكتب فيه.

---

## ٣. الشخص اللي بيطلع مرتين

~~~text git shortlog -s -n -e HEAD
     5	Ahmed <ahmed@example.com>
     3	Sara <sara@example.com>
     2	Mona <mona@example.com>
     1	Mona <mona@home.example>
~~~

الإيميل جزء من الـ commit، والـ commit مبيتغيّرش. فبدل إعادة كتابة التاريخ (هاشات جديدة لكل الفريق)، ملف [[.mailmap]] بيصلّح **العرض**:

~~~text .mailmap
Mona <mona@example.com> <mona@home.example>
~~~

| الشكل | معناه |
|---|---|
| [[Good Name <mail@x>]] | أي commit بالإيميل ده يظهر بالاسم ده |
| [[<good@x> <old@x>]] | غيّر الإيميل وسيب الاسم |
| [[Good Name <good@x> <old@x>]] | غيّر الاتنين |
| [[Good Name <good@x> Old Name <old@x>]] | بس لو الاسم والإيميل الاتنين متطابقين |

الشكل الأخير مفيد لما كذا شخص استخدموا نفس الجهاز والإيميل.

~~~text git shortlog -sne HEAD     (بعد .mailmap)
     5	Ahmed <ahmed@example.com>
     3	Mona <mona@example.com>
     3	Sara <sara@example.com>
~~~

### مين بيحترم الملف؟

- [[shortlog]] و [[blame]] و [[git log]] العادي و [[--author]]: أيوه.
- [[%an]] و [[%ae]]: لأ، دول المتخزن. و [[%aN]] و [[%aE]]: أيوه. فأي سكربت بيعدّ ناس لازم يستخدم الكابيتال.
- عايز قواعد ليك انت من غير ما تدخل الريبو؟ حطها في ملف عندك واكتب [[git config mailmap.file ~/.my-mailmap]]. بيتقري بعد ملف الريبو، فبيكسب لو فيه تعارض.
- والقواعد مش على الديسك؟ [[mailmap.blob]] بيقراها من جوه git: [[git config mailmap.blob HEAD:.mailmap]]. ده بينفع في الـ bare repo (سيرفر أو سكربت CI) لأنه مالوش شجرة عمل يلاقي فيها الملف. وهناك ده الافتراضي أصلًا: في المعمل [[git clone --bare]] طلّع Mona بسطر واحد من غير أي إعداد، ولما وقّفناه بـ [[git -c mailmap.blob= shortlog -sne HEAD]] رجعت سطرين. هتكتبه بإيدك لو الملف على فرع تاني أو باسم تاني: [[main:docs/team.map]].
- GitHub في صفحة Contributors: بيربط بالإيميلات اللي على الحساب، مش بالملف ده.

---

## ٤. الخصوصية

الملف ده بيتعمله commit وبيبقى ظاهر للكل. لو حد عايز يخفي إيميل قديم أو اسم قديم، سطر [[.mailmap]] بيحط القديم والجديد جنب بعض في مكان واحد. اسأل الشخص الأول.

ولو الإيميل القديم هو اللي المفروض يختفي، الحل من الأول [[noreply]] بتاع GitHub (درس «إيميل الـ commit غلط والنشر اتقفل»).

---

## الخلاصة

| عايز | الأمر |
|---|---|
| المشاركين في إصدار | [[git shortlog -sn --no-merges v1.0.0..HEAD]] |
| مين ليه كذا إيميل | [[git shortlog -sne HEAD]] |
| توحيدهم | سطر في [[.mailmap]] |
| تجرّب السطر | [[git check-mailmap 'Name <email>']] |
| في سكربت | [[HEAD]] مكتوبة، و [[%aN]] مش [[%an]] |`,
          deep: {
            why: R`في آخر كل إصدار حد بيسأل «مين شارك؟»، وفي أول يوم في مشروع السؤال «أسأل مين؟». والإجابة الغلط هنا محرجة: حد يتنسي من قايمة الشكر لأن شغله متوزع على اسمين.`,
            how: R`[[shortlog]] بيمشي على نفس الـ commits اللي [[git log]] كان هيمشي عليها، وبيجمّعها في جدول بالاسم (أو بالاسم والإيميل مع [[-e]])، وبيطبّق [[.mailmap]] على كل هوية قبل التجميع. والملف بيتقري من أول الـ working tree، أو من المكان اللي في [[mailmap.file]] لو عايز قواعد شخصية مش في الريبو.`,
            when: R`release notes، وقايمة المشاركين، وأول يوم في مشروع. و [[.mailmap]] أول ما تلاقي اسم متكرر، قبل ما تعمل أي تقرير.`,
            mistakes: R`سكربت من غير [[HEAD]] فيطلع فاضي أو يعلّق. و [[%an]] بدل [[%aN]]. وتقلب الترتيب في السطر (الصح **الأول**). وتعيد كتابة التاريخ عشان إيميل. وتستخدم العدد كترتيب لأحسن موظف: واحد بيعمل commit لكل سطر وواحد بيعمل commit لكل ميزة.`,
          },
          ref: [
            { t: "git docs: git-shortlog", url: "https://git-scm.com/docs/git-shortlog" },
            { t: "git docs: gitmailmap", url: "https://git-scm.com/docs/gitmailmap" },
            { t: "Pro Git: Maintaining a Project (The Shortlog)", url: "https://git-scm.com/book/en/v2/Distributed-Git-Maintaining-a-Project" },
          ],
          pre: ["git/git log --stat --name-status --format", "git/git config"],
          practice: [
            { lvl: 'سريع', t: R`من الذاكرة: [[-s]] و [[-n]] و [[-e]] بيعملوا إيه؟ وإيه اللي بيحصل لو نسيت [[HEAD]] في سكربت؟`, done: R`٤ إجابات صح من غير ما ترجع للدرس.`, sol: R`[[-s]] (summary) العدد بس، و [[-n]] (numbered) ترتيب بالعدد بدل الأبجدي، و [[-e]] (email) بيوري الإيميل وبيفصل بيه.

من غير [[HEAD]] ومن غير ترمنال: بيقرا من الـ stdin، فيا يطلع فاضي برقم خروج صفر، يا يعلّق مستني.` },
            { lvl: 'تطبيق', t: R`بيانات حقيقية: اكتب قسم «شكرًا لـ» في release notes: المشاركين من [[v1.0.0]]، كل واحد في سطر [[- Name (count)]]، من غير merges.`, done: R`٣ سطور، Mona أولهم بـ ٣.`, sol: R`~~~bash
git shortlog -sn --no-merges v1.0.0..HEAD | awk -F'\t' '{ printf "- %s (%d)\n", $2, $1 }'
~~~

~~~text الناتج
- Mona (3)
- Ahmed (2)
- Sara (2)
~~~

بين العدد والاسم tab، فـ [[-F'\t']] بيخلّي الاسم كله في [[$2]] حتى لو من كلمتين.` },
            { lvl: 'تطبيق', t: R`صلّح [[.mailmap]] ده: [[Mona <mona@home.example> <mona@example.com>]]. المفروض كل حاجة تطلع بإيميل الشغل [[mona@example.com]]، بس طالعة بالتاني. واتأكد بـ [[git check-mailmap]].`, done: R`[[git check-mailmap 'Mona <mona@home.example>']] بيطبع إيميل الشغل.`, sol: R`الترتيب معكوس: الإيميل **الأول** هو الصح اللي هيظهر، والتاني هو اللي في الـ commits.

~~~text .mailmap
Mona <mona@example.com> <mona@home.example>
~~~

~~~text git check-mailmap 'Mona <mona@home.example>'
Mona <mona@example.com>
~~~

تفتكرها كـ «الجديد ثم القديم». و [[check-mailmap]] بيجرّب القاعدة من غير ما تدوّر على commit يطابق.` },
            { lvl: 'تطبيق', t: R`اشرحها: زميل اقترح يعيد كتابة التاريخ كله عشان يصلّح إيميل Mona. قارن الاقتراح بـ [[.mailmap]] في جدول من ٣ سطور، وقول إمتى إعادة الكتابة تبقى هي الصح.`, done: R`الجدول فيه: الهاشات، والفريق، والإيميل القديم لسه ظاهر ولا لأ.`, sol: R`| | [[.mailmap]] | إعادة كتابة |
|---|---|---|
| الهاشات | زي ما هي | كل الهاشات من أول commit اتعدّل بتتغيّر |
| الفريق | [[git pull]] عادي | كل واحد لازم يعمل clone جديد أو reset، وكل PR مفتوح بيتكسر |
| الإيميل القديم | لسه في الـ commits | بيختفي من الريبو ده (مش من الـ forks) |

إعادة الكتابة تستاهل لما **وجود** المعلومة نفسه مشكلة (سر، أو بيانات شخص طلب إزالتها). لو المشكلة في العدّ بس، [[.mailmap]].` },
            { lvl: 'تحدي', t: R`ابني [[one-author.sh]]: الملفات اللي شخص **واحد** بس لمسها من أول المشروع (لو مشي محدش يعرفها). يتتبع تغيير الأسامي ويحترم [[.mailmap]].`, done: R`على المعمل بيطبع [[src/coupon.js]] و [[src/search.js]]، ومش بيطبع [[src/price.js]].`, sol: R`~~~bash one-author.sh
#!/bin/sh
# one-author.sh: الملفات اللي شخص واحد بس لمسها
git ls-files | while read -r f; do
  who=$(git log --no-merges --follow --format=%aN -- "$f" | sort -u)
  [ "$(printf '%s\n' "$who" | wc -l)" -eq 1 ] && echo "$f: $who"
done
~~~

~~~text sh one-author.sh
src/coupon.js: Ahmed
src/search.js: Mona
~~~

- [[--follow]] لازم: من غيرها [[src/price.js]] ليه commit لـ Ahmed و commit لـ Sara، وده صح بالصدفة. ملف اتغيّر اسمه امبارح كان هيظهر «شخص واحد».
- [[%aN]] عشان Mona بإيميلين متتحسبش اتنين لو اسمها كمان اختلف.
- بطيء على ريبو كبير: أمر [[git log]] لكل ملف. [[repo_report.py]] في مشاريع الوحدة بيعملها بقراية واحدة للتاريخ.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main shop && cd shop
c() { echo "$3" >> a.txt; git add .; GIT_AUTHOR_NAME=$1 GIT_AUTHOR_EMAIL=$2 GIT_COMMITTER_NAME=$1 GIT_COMMITTER_EMAIL=$2 git commit -qm "$3"; }
c Ahmed ahmed@example.com init; c Mona mona@example.com two; c Mona mona@home.example three
echo "before: $(git shortlog -sne HEAD | wc -l | tr -d ' ')"
echo "no HEAD: [$(git shortlog -sn < /dev/null)]"
printf 'Mona <mona@example.com> <mona@home.example>\n' > .mailmap
echo "after: $(git shortlog -sne HEAD | wc -l | tr -d ' ')"
git shortlog -sn HEAD | head -n 1 | tr '\t' ' '
git check-mailmap 'Mona <mona@home.example>'
git log -1 --format='%ae -> %aE'`, expect: [R`before: 3`, R`no HEAD: []`, R`after: 2`, R`2 Mona`, R`Mona <mona@example.com>`, R`mona@home.example -> mona@example.com`] },
          ],
        },
      ],
    },
]);
