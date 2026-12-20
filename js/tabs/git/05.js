// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "rebase مع فريق: التعارضات وتحديث الـ PR",
      l: 3,
      n: "rebase وقف في النص، و ours و theirs المقلوبين، و pull --rebase، وتحديث PR قديم من main",
      time: R`حوالي ٦ ساعات (٥ دروس على ريبوهات تجربة فيها سيرفر وزميلة، و ٦ مشاريع بحلولها)`,
      goal: [
        R`تقرا [[git status]] وانت في نص rebase، وتقول انت عند أنهي commit وفاضل كام.`,
        R`تختار بين [[--continue]] و [[--skip]] و [[--abort]] وانت عارف كل واحد هيعمل إيه في شغلك.`,
        R`تعرف [[ours]] و [[theirs]] بتوع مين في أي عملية، من قاعدة واحدة مش من الحفظ.`,
        R`تجيب شغل الفريق بـ rebase من غير merge commits زيادة، ومن غير ما تعديلاتك اللي مش محفوظة تقف في طريقك.`,
        R`تحدّث PR قديم بالطريقة المناسبة ليه، وترفع غصب من غير ما تمسح commit زميلك.`,
        R`تحل كل conflict مرة واحدة بس، وتراجع الحل قبل ما يتكرر لوحده.`,
      ],
      use: {
        work: R`«الـ PR بتاعك out-of-date» جملة بتتقال كل يوم. اللي بيعرف يحدّثه في دقيقتين من غير ما يبوّظ فرع حد، ومن غير ما يضيّع سطر، بيوفّر على الفريق كله ساعات.`,
        cs: R`الـ rebase إعادة تطبيق: خد قايمة تغييرات، وطبّقها بالترتيب فوق أساس جديد. ونفس الفكرة في الـ database migrations وفي تعديل ملف من اتنين في نفس الوقت: الترتيب، ومين الأساس، وإيه اللي يحصل لما تغيير ميركبش.`,
        prog: R`هتكتب سكربت بيفهم [[mine]] و [[main]] بدل [[ours]] و [[theirs]]، وواحد بيحدّث كل ريبوهاتك، وواحد بيقولك الـ rebase هيقف كام مرة قبل ما تبدأ، وأداة Node بـ ٨ اختبارات بتحدّث كل الـ PRs بتاعتك، ورادار بيقول مين هيتخانق مع مين.`,
      },
      lab: R`# سيرفر على جهازك، و clone ليك، و clone لزميلتك منى
mkdir -p ~/lab/rebase && cd ~/lab/rebase
git init --bare -b main origin.git
git clone origin.git me && git clone origin.git mona
git -C mona config user.name Mona && git -C mona config user.email mona@example.com
cd me && git switch -C main
echo 'color = blue' > app.txt && git add . && git commit -m init && git push -u origin main
git -C ../mona pull origin main
# الفولدر ده كله تجربة: امسحه وابدأ من الأول في أي وقت`,
      pre: [
        { to: "git/git rebase", why: R`يعني إيه rebase أصلًا وإمتى` },
        { to: "git/الـ conflicts", why: R`العلامات [[<<<<<<<]] وتصليحها` },
        { to: "git/git remote / push / pull", why: R`origin و push و pull` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[keep.sh]]: قول «نسختي» أو «نسخة main»، وهو يحسبها`, what: R`سكربت بياخد [[mine]] أو [[main]] وأسامي ملفات، ويعرف لوحده انت في merge ولا rebase، ويكتب النسخة الصح ويعمل add. من درس «ours و theirs في rebase».`, done: R`نفس الأمر [[sh keep.sh mine app.txt]] بيدّيك شغلك في merge وفي rebase، وبيتصرف صح لو الملف ممسوح من ناحية، وبيرفض يشتغل لو مفيش حاجة واقفة.`, sol: R`## شكله

rebase واقف، و main مسحت [[price.js]]:

~~~text git status -s
UU app.txt
UU lock.json
DU price.js
~~~

~~~text sh keep.sh main lock.json price.js
✓ lock.json: نسخة main (rebase)
✓ price.js: اتمسح، لأن نسخة main مفيهاش الملف ده
فاضل 1: app.txt
~~~

~~~text sh keep.sh mine app.txt
✓ app.txt: نسخة mine (rebase)
خلصوا. راجع: git diff --staged، وبعدين: git rebase --continue
~~~

~~~text ونفس الأمر في merge
✓ app.txt: نسخة mine (merge)
فاضل 2: lock.json price.js
~~~

## الكود

~~~bash keep.sh
#!/bin/sh
# sh keep.sh mine|main FILE...: خد نسخة كاملة من ملف واقف، من غير ما تحسب مين ours ومين theirs
set -eu
usage() { echo "الاستخدام: sh keep.sh mine|main FILE..." >&2; exit 2; }
[ $# -ge 2 ] || usage
side=$1; shift
dir=$(git rev-parse --git-dir)

# رقم ٢ = ours = مكان HEAD، ورقم ٣ = theirs = اللي بيتطبّق
if [ -d "$dir/rebase-merge" ] || [ -d "$dir/rebase-apply" ]; then op=rebase mine=3 main=2
elif [ -f "$dir/MERGE_HEAD" ]; then op=merge mine=2 main=3
else echo "✗ مفيش rebase ولا merge واقف" >&2; exit 2; fi
case $side in mine) n=$mine ;; main) n=$main ;; *) usage ;; esac

bad=0
for f; do
  stages=$(git ls-files -u -- "$f" | awk '{ print $3 }' | tr -d '\n')
  case $stages in
    '') echo "✗ $f: مفيهوش تعارض"; bad=1 ;;
    *[!123]*) echo "✗ $f: اكتب ملف واحد مش فولدر"; bad=1 ;;
    *$n*)
      if [ "$n" = 2 ]; then git checkout -q --ours -- "$f"; else git checkout -q --theirs -- "$f"; fi
      git add -- "$f"; echo "✓ $f: نسخة $side ($op)" ;;
    *) git rm -q -- "$f"; echo "✓ $f: اتمسح، لأن نسخة $side مفيهاش الملف ده" ;;
  esac
done

left=$(git diff --name-only --diff-filter=U | wc -l | tr -d ' ')
if [ "$left" -gt 0 ]; then echo "فاضل $left: $(git diff --name-only --diff-filter=U | tr '\n' ' ')"
else echo "خلصوا. راجع: git diff --staged، وبعدين: git $op --continue"; fi
exit $bad
~~~

## الشرح

- **بيعرف العملية منين؟** Git بيسيب أثر في [[.git]]: فولدر [[rebase-merge]] وقت الـ rebase، وملف [[MERGE_HEAD]] وقت الـ merge. و [[git rev-parse --git-dir]] بيجيب مكانه حتى لو انت في فولدر جوه المشروع.
- **الأرقام ٢ و ٣:** Git وقت التعارض مخزّن تلات نسخ من الملف، و [[git ls-files -u]] بيعرضهم. ٢ هي ours و ٣ هي theirs. السكربت بيحوّل «mine» لرقم مرة واحدة فوق، وباقي الكود مبيفكرش تاني.
- **الرقم مش موجود في [[stages]]؟** يبقى الناحية دي مسحت الملف، فالاختيار الصح [[git rm]] مش [[checkout]].
- **[[awk '{ print $3 }']]:** سطر [[ls-files -u]] فيه: الصلاحيات، والهاش، والرقم، والاسم. عايزين التالت.
- **[[*[!123]*)]]:** لو كتبت اسم فولدر فيه ٣ ملفات واقفين هيطلع أرقام ملزوقة زي [[123123]] ودي عادي، بس أي حاجة غير الأرقام دي معناها إن القراية غلط. **متمسحش حاجة وانت مش متأكد.**

## غلطة وقعنا فيها

أول نسخة كانت بتقص الرقم بمكانه في السطر ([[cut -c50]])، وكانت بتقص حرف غلط، فالسكربت افتكر إن مفيش ولا ناحية عندها الملف و**مسح الملفات التلاتة**. اللي كشفها إننا شغّلناه على ريبو تجربة وبصّينا على [[ls]] بعده، مش على رسالة ✓.

**حدوده:** اكتب ملفات مش فولدرات. و cherry-pick و stash مش متغطيين: فيهم «نسختي» دايمًا [[--ours]].` },
        { lvl: 'صغير', t: R`[[pull-all.sh]]: حدّث كل ريبوهاتك الصبح`, what: R`سكربت بيلف على كل ريبو جوه فولدر، ويعمل pull بـ rebase و autostash، ولو واحد فيه تعارض يلغي الـ rebase ويقولك، من غير ما يسيب أي ريبو واقف في النص. من درس «git pull --rebase».`, done: R`خمس ريبوهات بخمس حالات: محدّث، وعليه جديد، وعندك تعديل مش محفوظ، وفيه تعارض، وفرع من غير نسخة على السيرفر. ولا واحد فيهم فضل في نص rebase.`, sol: R`## شكله

~~~text sh pull-all.sh ~/code
✓ api          main: نزل 2 commits
✓ blog         main محدّث
- docs         draft مالوش نسخة على السيرفر
✓ shop         main: نزل 2 commits
✗ site         تعارض في: a ورجّعته زي ما كان
~~~

[[shop]] كان فيه ملف متعدّل وملف جديد، ولسه موجودين زي ما هم. و [[site]] رجع زي ما كان قبل المحاولة.

## الكود

~~~bash pull-all.sh
#!/bin/sh
# sh pull-all.sh [FOLDER]: حدّث كل ريبو جوه الفولدر بـ rebase، من غير ما أي واحد يفضل واقف في النص
cd "$__{1:-.}" || exit 2
bad=0 seen=0
say() { printf '%s %-12s %s\n' "$1" "$2" "$3"; }

for d in */; do
  name=$__{d%/}
  [ -e "$name/.git" ] || continue
  seen=$((seen + 1))
  g() { git -C "$name" "$@"; }
  dir=$(g rev-parse --absolute-git-dir)
  if [ -d "$dir/rebase-merge" ] || [ -f "$dir/MERGE_HEAD" ]; then
    say ✗ "$name" "فيه rebase أو merge واقف من قبل كده، ملمستوش"; bad=1; continue; fi
  branch=$(g symbolic-ref -q --short HEAD) || { say - "$name" "HEAD مش على فرع"; continue; }
  g rev-parse -q --verify '@{u}' > /dev/null 2>&1 || { say - "$name" "$branch مالوش نسخة على السيرفر"; continue; }

  old=$(g rev-parse HEAD)
  if ! g fetch -q 2> /dev/null; then say ✗ "$name" "السيرفر مردّش"; bad=1; continue; fi
  new=$(g rev-list --count 'HEAD..@{u}')
  if [ "$new" = 0 ]; then say ✓ "$name" "$branch محدّث"; continue; fi
  if g pull -q --rebase --autostash > "$dir/pull-all.log" 2>&1; then
    if g diff --name-only --diff-filter=U | grep -q .; then
      say ✗ "$name" "نزل $new، بس تعديلك اللي مش محفوظ عمل تعارض (نسخته في git stash)"; bad=1
    else say ✓ "$name" "$branch: نزل $new commits"; fi
  else
    files=$(g diff --name-only --diff-filter=U | tr '\n' ' ')
    g rebase --abort 2> /dev/null
    if [ "$(g rev-parse HEAD)" = "$old" ]; then say ✗ "$name" "تعارض في: $__{files}ورجّعته زي ما كان"
    else say ✗ "$name" "بص على $dir/pull-all.log"; fi
    bad=1
  fi
done
[ $seen -gt 0 ] || { echo "مفيش ريبوهات هنا" >&2; exit 2; }
exit $bad
~~~

## الشرح

- **[[-e "$name/.git"]] مش [[-d]]:** في worktree أو submodule، [[.git]] ملف مش فولدر.
- **[[g()]]:** اختصار جوه السكربت بيشغّل git في الريبو الحالي بـ [[-C]]، فمفيش [[cd]] ورجوع.
- **[[--absolute-git-dir]]:** عشان مسار اللوج يفضل صح مهما كنا واقفين فين.
- **fetch لوحده الأول:** كده بنفرّق بين «السيرفر مردّش» و «فيه تعارض». ولو مفيش جديد مبنلمسش حاجة.
- **[[old]] قبل، والمقارنة بعد:** [[rebase --abort]] بيرجّع كل حاجة، وسطر المقارنة بيتأكد بدل ما يفترض.
- **[[--autostash]] وتعارضه:** الـ pull ممكن ينجح وتعديلك اللي مش محفوظ هو اللي يقف. ساعتها رقم الخروج صفر، فلازم نسأل [[--diff-filter=U]] بنفسنا.
- **رقم الخروج ١** لو أي ريبو محتاجك، فينفع تربطه بتنبيه.

**الغلطة الشائعة:** سكربت زي ده من غير [[--abort]]. تاني يوم تفتح [[site]] وتعمل commit، وانت مش واخد بالك إنك في نص rebase من امبارح.

**خليه بتاعك:** في [[~/.bashrc]]: [[alias morning='sh ~/bin/pull-all.sh ~/code']].` },
        { lvl: 'متوسط', t: R`[[rebase-preview.sh]]: هيقف كام مرة؟`, what: R`قبل ما تبدأ rebase على فرع فيه commits كتير، سكربت بيجرّبه كله في الذاكرة: كل commit هيعدّي ولا هيقف، وفي أنهي ملف، ولو merge كان هيبقى أسهل يقولك. من دروس «rebase --continue» و «تحديث PR قديم».`, done: R`العدد اللي قاله هو نفس عدد الوقفات في الـ rebase الحقيقي، ومفيش ملف ولا فرع عندك اتغيّر.`, sol: R`## شكله

~~~text sh rebase-preview.sh
origin/main قدامك بـ 2، وعندك 4 commits
  ✓ 3e60162 add cart
  ✗ 5b75864 price 120  ← price.txt
  ✗ c8b8039 price 150  ← price.txt
  ✓ 1a553de add test

وقفات الـ rebase: 2 على الأكتر. ملفات فيها تعارض لو merge: 1
النصيحة: لمّ الـ commits اللي على نفس السطور الأول (rebase -i على مكان التفرّع)، أو اعمل merge.
~~~

~~~text وعلى فرع نضيف
origin/main قدامك بـ 2، وعندك 1 commits
  ✓ 0870e47 add x

وقفات الـ rebase: 0 على الأكتر. ملفات فيها تعارض لو merge: 0
النصيحة: git rebase origin/main
~~~

وعملنا الـ rebase الحقيقي بعدها: وقف مرتين، عند نفس الاتنين.

## الكود

~~~bash rebase-preview.sh
#!/bin/sh
# sh rebase-preview.sh [BASE]: الـ rebase ده هيقف كام مرة؟ من غير ما يلمس ملفاتك ولا فرعك
set -eu
base=$__{1:-origin/main}
git rev-parse -q --verify "$base^{commit}" > /dev/null || { echo "مفيش حاجة اسمها $base" >&2; exit 2; }
tmp=$(mktemp); trap 'rm -f "$tmp"' EXIT

behind=$(git rev-list --count "HEAD..$base"); ahead=$(git rev-list --count --no-merges "$base..HEAD")
echo "$base قدامك بـ $behind، وعندك $ahead commits"
[ "$behind" -gt 0 ] || { echo "مش محتاج تحديث."; exit 0; }

cur=$(git rev-parse "$base"); stops=0
for c in $(git rev-list --reverse --topo-order --no-merges "$base..HEAD"); do
  line=$(git log -1 --format='%h %s' "$c")
  # نفس اللي الـ rebase بيعمله لكل commit: طبّق الفرق بينه وبين أبوه فوق المكان الحالي
  if git merge-tree --write-tree --name-only --no-messages --merge-base="$c^" "$cur" "$c" > "$tmp"
  then echo "  ✓ $line"
  else stops=$((stops + 1)); echo "  ✗ $line  ← $(sed 1d "$tmp" | sort -u | tr '\n' ' ')"; fi
  cur=$(git commit-tree "$(sed -n 1p "$tmp")" -p "$cur" -m preview)
done

if git merge-tree --write-tree --name-only --no-messages "$base" HEAD > "$tmp"; then m=0; else m=$(sed 1d "$tmp" | sort -u | grep -c .); fi
echo
echo "وقفات الـ rebase: $stops على الأكتر. ملفات فيها تعارض لو merge: $m"
if [ "$stops" = 0 ]; then echo "النصيحة: git rebase $base"
elif [ "$stops" -le 1 ]; then echo "النصيحة: rebase عادي، وقفة واحدة."
elif [ "$m" -gt 0 ]; then echo "النصيحة: لمّ الـ commits اللي على نفس السطور الأول (rebase -i على مكان التفرّع)، أو اعمل merge."
else echo "النصيحة: git merge $base (الـ commits بتتخانق في النص، والنتيجة الأخيرة لأ)."; fi
exit $((stops > 0))
~~~

## الشرح

- **الفكرة:** الـ rebase = «خد الفرق بين كل commit وأبوه، وطبّقه فوق المكان الحالي». و [[git merge-tree --write-tree --merge-base="$c^" "$cur" "$c"]] بيعمل ده بالظبط، من غير ما يلمس فولدرك: الأساس هو الأب، والناحيتين هما المكان الحالي والـ commit. ([[--merge-base]] محتاج Git 2.40 أو أحدث.)
- **[[commit-tree]]:** بيحوّل النتيجة لـ commit من غير فرع، عشان الـ commit اللي بعده يتبني عليه. محدش بيشاور على الـ commits دي، فـ [[git gc]] هيشيلها لوحده بعدين.
- **«على الأكتر»:** لما commit يقف، بنكمّل بالنتيجة وفيها العلامات، لأننا منعرفش هتحلّها إزاي. لو حلّك طلع زي الـ commit الجاي بالظبط ممكن وقفة تختفي.
- **الترتيب:** [[rev-list]] بيبدأ بالأحدث، فـ [[--reverse]] لازمة. و [[--no-merges]] عشان الـ rebase العادي بيتخطاهم.
- **رقم الخروج ١** لو هيقف.

**الغلطة الشائعة:** تقارن [[main]] بالفرع مرة واحدة وتقول «فيه تعارض واحد». ده عدد تعارضات الـ **merge**. الـ rebase بيعدّي على كل commit، فممكن يقف ٦ مرات على نفس السطر.` },
        { lvl: 'متوسط', t: R`[[learn-merges.sh]]: علّم rerere من تاريخ المشروع`, what: R`فعّلت rerere النهارده، بس الفريق حل عشرات التعارضات قبل كده. سكربت بيعيد كل merge قديم في فولدر مؤقت، ولو طلع تعارض يسجّل الحل اللي صاحبه اختاره. من درس «git rerere».`, done: R`بعده، تعارض قديم رجع في rebase واتحل لوحده بـ [[using previous resolution]]، وفولدر شغلك متلمسش.`, sol: R`## شكله

~~~text sh learn-merges.sh
✓ a798d1f Ali: Merge f1  (app.txt)
فحصت 2 merge، والحلول المسجّلة بقت 1 بعد ما كانت 0
فاضل تشغّله: git config --global rerere.enabled true
~~~

الإثبات: عملنا rebase للفرع القديم [[f1]] على main، ونفس التعارض رجع:

~~~text git rebase ثم cat app.txt
CONFLICT (content): Merge conflict in app.txt
Resolved 'app.txt' using previous resolution.
a
color = "teal"
b
c
size = 1
~~~

[[teal]] اللي اختاره صاحب الـ merge وقتها، من غير ما نكتبه.

## الكود

~~~bash learn-merges.sh
#!/bin/sh
# sh learn-merges.sh [RANGE]: علّم rerere من الـ merges القديمة، كأنك انت اللي حليتها
set -eu
range=$__{1:-HEAD}
top=$(git rev-parse --show-toplevel)
wt=$(mktemp -d)/learn
count() { ls "$(git rev-parse --git-path rr-cache)" 2> /dev/null | wc -l | tr -d ' '; }
before=$(count)
git worktree add -q --detach "$wt" HEAD
trap 'cd "$top" && git worktree remove --force "$wt"; rmdir "$(dirname "$wt")"' EXIT
cd "$wt"

# الإعداد ده للسكربت بس: التسجيل شغال، ومن غير ما يطبّق ويعمل add لوحده
g() { git -c rerere.enabled=true -c rerere.autoUpdate=false "$@"; }
seen=0
for m in $(git rev-list --merges --reverse "$range"); do
  [ "$(git rev-list --parents -1 "$m" | wc -w)" -eq 3 ] || continue     # merge من فرعين بس
  seen=$((seen + 1))
  git checkout -q --detach "$m^1"
  if ! g merge --no-ff --no-commit "$m^2" > /dev/null 2>&1; then
    files=$(git diff --name-only --diff-filter=U)
    if [ -n "$(g rerere remaining)" ]; then
      git checkout -q "$m" -- . && g rerere > /dev/null 2>&1             # الحل اللي صاحبه اختاره
      git log -1 --format="✓ %h %an: %s  ($(echo $files))" "$m"
    fi
  fi
  git reset -q --hard
done
echo "فحصت $seen merge، والحلول المسجّلة بقت $(count) بعد ما كانت $before"
[ "$(git config rerere.enabled || echo false)" = true ] || echo "فاضل تشغّله: git config --global rerere.enabled true"
~~~

## الشرح

- **[[git worktree add --detach]]:** فولدر تاني لنفس الريبو، فشغلك المفتوح مبيتلمسش. و [[rr-cache]] مشترك بين كل الـ worktrees، فاللي بيتسجّل هناك بيبقى عندك.
- **[[trap ... EXIT]]:** الفولدر المؤقت بيتشال حتى لو السكربت وقف في النص.
- **[[$m^1]] و [[$m^2]]:** الأبوين: main وقتها، والفرع وقتها. نعيد دمجهم فيطلع نفس التعارض.
- **[[git checkout "$m" -- .]]:** هات الملفات زي ما هي في الـ merge الحقيقي، يعني **بعد** الحل. وبعدها [[git rerere]] بيقارن ويسجّل، من غير commit.
- **[[-c rerere.enabled=true]]:** الإعداد للسكربت بس. لو مش مفعّله عندك، آخر سطر بيفكّرك.
- **تشغيل مرتين:** آمن. التعارض اللي ليه حل متسجّل مش بيظهر في [[rerere remaining]]، فبيتخطاه.

Git نفسه عنده سكربت بنفس الفكرة اسمه [[rerere-train.sh]] في فولدر [[contrib]] بتاع الكود.

**الغلطة الشائعة:** تصدّق كل اللي اتعلّمه. لو حد زمان حل تعارض غلط، الغلط اتسجّل كمان. راجع بـ [[git diff --staged]] زي ما الدرس قال.` },
        { lvl: 'كبير', t: R`[[pr-refresh.mjs]]: حدّث كل الـ PRs بتاعتك بأمر واحد`, what: R`عندك ٤ PRs مفتوحين و main اتقدمت. أداة Node من غير مكتبات: لكل فرع بتختار merge ولا rebase (حسب حد تاني شغال عليه ولا لأ)، وتعمله في فولدر مؤقت، وتشغّل الاختبارات، وترفع بـ lease. ومن غير [[--push]] بتوريك بس.`, done: R`الاختبارات الـ ٨ ناجحة، والفرع اللي فيه تعارض أو اختباره واقع مبيتغيّرش على السيرفر، وفولدر شغلك متلمسش في أي حالة.`, ext: R`زوّد [[--all]] لفروع الفريق كله، ومعاه تعليق على الـ PR بـ [[gh pr comment]] لما يبقى فيه تعارض. أو شغّلها كل صباح وابعت الناتج لنفسك.`, sol: R`## شكلها

منى ليها commit على [[feature/gift]]، و [[feature/invoice]] معدّل نفس سطر main:

~~~text node pr-refresh.mjs
~ feature/login      rebase فوق 2 commits. جاهز للرفع
✗ feature/invoice    rebase محتاجك: تعارض في app.txt
~ feature/gift       merge فوق 2 commits. جاهز للرفع

دي معاينة. للتنفيذ زوّد --push
~~~

~~~text node pr-refresh.mjs --push
✓ feature/login      rebase فوق 2 commits، واترفع
✗ feature/invoice    rebase محتاجك: تعارض في app.txt
✓ feature/gift       merge فوق 2 commits، واترفع
~~~

~~~text الفرعين بعدها: gift فيه merge، و login خط واحد
*   Ali: Merge main into feature/gift
|\
| * Mona: main 2
| * Mona: main 1
* | Mona: mona: gift
* | Ali: add gift
|/
* Ali: init

* Ali: add login
* Mona: main 2
* Mona: main 1
* Ali: init
~~~

~~~text node --test pr-refresh.test.mjs
✔ من غير --push السيرفر مبيتغيّرش (2486.4756ms)
✔ فرعك لوحدك: rebase ويترفع، والفرع اللي عندك يلحقه (2685.3952ms)
✔ منى ليها commit على الفرع: merge، والـ commits القديمة بأرقامها (3216.5434ms)
✔ تعارض: يقول الملف، ومفيش حاجة بتتغيّر (2301.9473ms)
✔ الاختبار وقع بعد التحديث: ميترفعش (2204.9267ms)
✔ عندك commit مترفعش: يسيبه ويقولك (2073.2897ms)
✔ محدّث أصلًا، وفرع مش موجود (1533.5253ms)
✔ مفيش فولدرات مؤقتة بتفضل وراه (2381.2965ms)
ℹ tests 8
ℹ pass 8
ℹ fail 0
~~~

(شغّلناها على ويندوز بـ Git 2.56، وعلى أوبونتو 24.04 بـ Git 2.43 و Node 18: نفس النتيجة.)

## ليه بالشكل ده؟

| القرار | البديل | ليه ده |
|---|---|---|
| worktree مؤقت لكل فرع | [[git switch]] في فولدرك | عندك شغل مفتوح، ولو حصل تعارض مش هتلاقي نفسك في نص rebase |
| المعاينة هي العادي، و [[--push]] للتنفيذ | العكس | أداة بترفع غصب لازم تطلب منها ده صراحة |
| [[--force-with-lease=BRANCH:HASH]] | [[--force-with-lease]] بس | الرقم هو اللي شفناه أول الأداة، فأي fetch بيحصل في النص مبيخدعهاش |
| merge لو حد تاني ليه commits | rebase دايمًا | الـ rebase كان هيغيّر أرقام commits زميلك وهو شغال |

## الكود

~~~js pr-refresh.mjs
#!/usr/bin/env node
// node pr-refresh.mjs [--base main] [--test "CMD"] [--push] [--merge|--rebase] [BRANCH...]
// بيحدّث فروع الـ PRs بتاعتك من الأساسي، كل فرع في فولدر مؤقت. من غير --push بيقول بس هيعمل إيه
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

const { values: opt, positionals } = parseArgs({ allowPositionals: true, options: {
  base: { type: 'string', default: 'main' }, test: { type: 'string' }, remote: { type: 'string', default: 'origin' },
  push: { type: 'boolean', default: false }, merge: { type: 'boolean', default: false }, rebase: { type: 'boolean', default: false } } });

const env = { ...process.env, GIT_EDITOR: 'true' };
function run(args, cwd = process.cwd()) {
  const r = spawnSync('git', args, { cwd, env, encoding: 'utf8' });
  return { ok: r.status === 0, out: (r.stdout || '').trim(), err: (r.stderr || '').trim() };
}
function git(args, cwd) {
  const r = run(args, cwd);
  if (!r.ok) throw new Error($__btgit $__{args.join(' ')}: $__{r.err || r.out}$__bt);
  return r.out;
}
const lines = s => s.split('\n').filter(Boolean);

// merge لو حد تاني ليه commits على الفرع، غير كده rebase
function choose(range, me) {
  if (opt.merge) return 'merge';
  if (opt.rebase) return 'rebase';
  const others = lines(git(['log', '--no-merges', '--format=%ae', range])).filter(e => e !== me);
  return others.length ? 'merge' : 'rebase';
}

function refresh(branch, base, me) {
  const remote = $__bt$__{opt.remote}/$__{branch}$__bt;
  const seen = git(['rev-parse', remote]);                     // اللي شفناه على السيرفر: ده شرط الرفع بعدين
  const behind = Number(git(['rev-list', '--count', $__bt$__{remote}..$__{base}$__bt]));
  if (!behind) return { mark: '✓', say: 'محدّث أصلًا' };
  const local = run(['rev-parse', '-q', '--verify', $__btrefs/heads/$__{branch}$__bt]).out;
  if (local && local !== seen) return { mark: '-', say: 'اللي عندك غير اللي على السيرفر. ارفع أو اسحب الأول' };

  const how = choose($__bt$__{base}..$__{remote}$__bt, me);
  const dir = join(mkdtempSync(join(tmpdir(), 'pr-refresh-')), 'wt');
  git(['worktree', 'add', '-q', '--detach', dir, remote]);
  try {
    const step = how === 'merge'
      ? run(['merge', '--no-edit', '-m', $__btMerge $__{opt.base} into $__{branch}$__bt, base], dir)
      : run(['rebase', base], dir);
    if (!step.ok) {
      const files = lines(git(['diff', '--name-only', '--diff-filter=U'], dir));
      return { mark: '✗', say: files.length ? $__bt$__{how} محتاجك: تعارض في $__{files.join(' و ')}$__bt : step.err.split('\n')[0] };
    }
    if (opt.test) {
      const t = spawnSync(opt.test, { cwd: dir, shell: true, encoding: 'utf8' });
      if (t.status !== 0) return { mark: '✗', say: $__bt$__{how} عدّى، بس الاختبار وقع. مترفعش$__bt };
    }
    const done = $__bt$__{how} فوق $__{behind} commits$__{opt.test ? ' والاختبار عدّى' : ''}$__bt;
    if (!opt.push) return { mark: '~', say: $__bt$__{done}. جاهز للرفع$__bt };
    const target = $__btHEAD:refs/heads/$__{branch}$__bt;
    const p = how === 'merge' ? run(['push', opt.remote, target], dir)
      : run(['push', $__bt--force-with-lease=$__{branch}:$__{seen}$__bt, opt.remote, target], dir);
    if (!p.ok) return { mark: '✗', say: 'السيرفر رفض: حد رفع حاجة دلوقتي. شغّلني تاني' };
    return { mark: '✓', say: $__bt$__{done}، واترفع$__{syncLocal(branch, local, git(['rev-parse', 'HEAD'], dir))}$__bt };
  } finally {
    run(['worktree', 'remove', '--force', dir]);
    rmSync(join(dir, '..'), { recursive: true, force: true });
  }
}

// الفرع اللي عندك لازم يلحق اللي اترفع، وإلا أول push بعدها هيترفض
function syncLocal(branch, local, now) {
  if (!local) return '';
  const open = lines(git(['worktree', 'list', '--porcelain'])).includes($__btbranch refs/heads/$__{branch}$__bt);
  if (!open) { git(['update-ref', $__btrefs/heads/$__{branch}$__bt, now, local]); return ''; }
  return $__bt. انت واقف عليه: git reset --keep $__{opt.remote}/$__{branch}$__bt;
}

try {
  git(['fetch', '-q', '--prune', opt.remote]);
  const base = $__bt$__{opt.remote}/$__{opt.base}$__bt, me = git(['config', 'user.email']);
  git(['rev-parse', '--verify', '-q', base]);
  const all = lines(git(['for-each-ref', '--format=%(refname:lstrip=3)', $__btrefs/remotes/$__{opt.remote}$__bt]))
    .filter(b => b !== 'HEAD' && b !== opt.base);
  // من غير أسامي: الفروع اللي آخر commit فيها بتاعك، ولسه ماندمجتش
  const mine = positionals.length ? positionals : all.filter(b =>
    git(['log', '-1', '--format=%ae', $__bt$__{opt.remote}/$__{b}$__bt]) === me && !run(['merge-base', '--is-ancestor', $__bt$__{opt.remote}/$__{b}$__bt, base]).ok);
  if (!mine.length) console.log('مفيش فروع بتاعتك مفتوحة.');
  let bad = 0;
  for (const b of mine) {
    const r = all.includes(b) ? refresh(b, base, me) : { mark: '✗', say: $__btمش موجود على $__{opt.remote}$__bt };
    if (r.mark === '✗') bad = 1;
    console.log($__bt$__{r.mark} $__{b.padEnd(18)} $__{r.say}$__bt);
  }
  if (!opt.push && mine.length) console.log('\nدي معاينة. للتنفيذ زوّد --push');
  process.exitCode = bad;
} catch (e) { console.error('✗ ' + e.message); process.exitCode = 2; }
~~~

~~~js pr-refresh.test.mjs
// node --test : كل اختبار بيعمل سيرفر و clone ليك و clone لمنى في فولدر مؤقت
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const tool = fileURLToPath(new URL('./pr-refresh.mjs', import.meta.url));
function lab() {
  const root = mkdtempSync(join(tmpdir(), 'pr-lab-'));
  const git = (who, ...a) => execFileSync('git', a, { cwd: join(root, who), encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  execFileSync('git', ['init', '-q', '--bare', '-b', 'main', join(root, 'origin.git')]);
  for (const who of ['ali', 'mona']) {
    execFileSync('git', ['clone', '-q', join(root, 'origin.git'), join(root, who)], { stdio: 'ignore' });
    git(who, 'config', 'user.name', who); git(who, 'config', 'user.email', who + '@example.com'); git(who, 'config', 'core.autocrlf', 'false');
    git(who, 'switch', '-q', '-C', 'main');
  }
  const commit = (who, file, text) => { writeFileSync(join(root, who, file), text); git(who, 'add', '.'); git(who, 'commit', '-qm', $__bt$__{who}: $__{file}$__bt); };
  commit('ali', 'app.txt', 'v1\n'); git('ali', 'push', '-q', '-u', 'origin', 'main'); git('mona', 'pull', '-q', 'origin', 'main');
  const branch = (name, file, text) => { git('ali', 'switch', '-q', '-c', name, 'main'); commit('ali', file, text); git('ali', 'push', '-q', '-u', 'origin', name); git('ali', 'switch', '-q', 'main'); };
  const mainMoves = (file = 'docs.txt', text = 'x\n') => { commit('mona', file, text); git('mona', 'push', '-q', 'origin', 'main'); };
  const run = (...a) => { const r = spawnSync(process.execPath, [tool, ...a], { cwd: join(root, 'ali'), encoding: 'utf8' }); return { code: r.status, out: r.stdout + r.stderr }; };
  return { root, git, commit, branch, mainMoves, run, server: b => execFileSync('git', ['--git-dir', join(root, 'origin.git'), 'rev-parse', b], { encoding: 'utf8' }).trim() };
}

test('من غير --push السيرفر مبيتغيّرش', () => {
  const t = lab(); t.branch('feature/a', 'a.txt', 'a\n'); t.mainMoves(); const old = t.server('feature/a');
  const r = t.run(); assert.match(r.out, /~ feature\/a +rebase فوق 1 commits/); assert.equal(r.code, 0); assert.equal(t.server('feature/a'), old);
});
test('فرعك لوحدك: rebase ويترفع، والفرع اللي عندك يلحقه', () => {
  const t = lab(); t.branch('feature/a', 'a.txt', 'a\n'); t.mainMoves(); t.run('--push');
  assert.equal(t.git('mona', 'ls-remote', 'origin', 'feature/a').split('\t')[0], t.git('ali', 'rev-parse', 'feature/a'));
  assert.equal(t.git('ali', 'rev-list', '--count', '--merges', 'feature/a'), '0');
  assert.equal(t.git('ali', 'rev-list', '--count', 'feature/a..origin/main'), '0');
});
test('منى ليها commit على الفرع: merge، والـ commits القديمة بأرقامها', () => {
  const t = lab(); t.branch('feature/a', 'a.txt', 'a\n'); t.git('mona', 'fetch', '-q'); t.git('mona', 'switch', '-q', 'feature/a'); t.commit('mona', 'b.txt', 'b\n'); t.git('mona', 'push', '-q');
  t.git('mona', 'switch', '-q', 'main'); t.mainMoves(); const old = t.server('feature/a'); t.git('ali', 'fetch', '-q'); t.git('ali', 'branch', '-f', 'feature/a', 'origin/feature/a');
  const r = t.run('--push', 'feature/a'); assert.match(r.out, /merge فوق 1/); assert.equal(t.server('feature/a^1'), old);
});
test('تعارض: يقول الملف، ومفيش حاجة بتتغيّر', () => {
  const t = lab(); t.branch('feature/a', 'app.txt', 'ali\n'); t.mainMoves('app.txt', 'mona\n'); const old = t.server('feature/a');
  const r = t.run('--push'); assert.match(r.out, /تعارض في app\.txt/); assert.equal(r.code, 1); assert.equal(t.server('feature/a'), old); assert.equal(t.git('ali', 'status', '--porcelain'), '');
});
test('الاختبار وقع بعد التحديث: ميترفعش', () => {
  const t = lab(); t.branch('feature/a', 'a.txt', 'a\n'); t.mainMoves(); const old = t.server('feature/a');
  const r = t.run('--push', '--test', 'node -e "process.exit(1)"'); assert.match(r.out, /الاختبار وقع/); assert.equal(t.server('feature/a'), old);
});
test('عندك commit مترفعش: يسيبه ويقولك', () => {
  const t = lab(); t.branch('feature/a', 'a.txt', 'a\n'); t.git('ali', 'switch', '-q', 'feature/a'); t.commit('ali', 'c.txt', 'c\n'); t.git('ali', 'switch', '-q', 'main'); t.mainMoves();
  assert.match(t.run('--push').out, /- feature\/a +اللي عندك غير/);
});
test('محدّث أصلًا، وفرع مش موجود', () => {
  const t = lab(); t.branch('feature/a', 'a.txt', 'a\n'); const r = t.run('feature/a', 'nope'); assert.match(r.out, /✓ feature\/a +محدّث/); assert.match(r.out, /✗ nope/); assert.equal(r.code, 1);
});
test('مفيش فولدرات مؤقتة بتفضل وراه', () => {
  const t = lab(); t.branch('feature/a', 'app.txt', 'ali\n'); t.mainMoves('app.txt', 'mona\n'); t.run();
  assert.equal(t.git('ali', 'worktree', 'list').split('\n').length, 1); assert.ok(!existsSync(join(t.root, 'ali', '.git', 'worktrees', 'wt')));
});
~~~

## الشرح

- **[[run]] و [[git]]:** واحدة بترجّع نجح ولا لأ (لما الفشل متوقع زي التعارض)، والتانية بترمي خطأ (لما الفشل معناه إن فيه حاجة غلط). كده مفيش فشل بيعدّي ساكت.
- **[[seen]]:** رقم الفرع على السيرفر قبل ما نبدأ. هو شرط الرفع في الآخر: لو حد رفع في النص، السيرفر بيرفض والأداة بتقول «شغّلني تاني».
- **[[choose]]:** بتقرا إيميلات أصحاب الـ commits اللي على الفرع ومش في main. غيرك موجود؟ merge.
- **[[local !== seen]]:** عندك commit مترفعش؟ الأداة مبتلمسش الفرع. لو كملت كانت هترفع نسخة ناقصة شغلك.
- **[[finally]]:** الـ worktree بيتشال في النجاح والفشل. آخر اختبار بيتأكد من ده.
- **[[syncLocal]]:** بعد الـ rebase أرقام السيرفر جديدة، فالفرع اللي عندك لازم يلحقها. ولو انت واقف عليه، الأداة مبتغيّرش فولدرك من وراك: بتقولك الأمر. و [[reset --keep]] بيرفض لو هيمسح تعديل مش محفوظ.
- **[[--test]]:** بيشتغل **بعد** الدمج. ده اللي بيمسك «مفيش تعارض بس الكود وقع».

## الاختبارات

كل اختبار بيعمل سيرفر كامل و clone لاتنين في فولدر مؤقت، وبيسأل **السيرفر** عن النتيجة، مش بيصدّق الرسالة. أهم واحد: «الاختبار وقع بعد التحديث: ميترفعش».

**الغلطة الشائعة:** تختبر الأداة على فروعك الحقيقية أول مرة. عندك ريبو تجربة في [[lab]] الوحدة.

**استخدامها في الشغل:** [[node pr-refresh.mjs --test "npm test" --push]]. في مشروع بـ [[node_modules]] الفولدر المؤقت بيبدأ فاضي، فخلّي الاختبار [[npm ci && npm test]].` },
        { lvl: 'فكرة', t: R`[[conflict-radar.sh]]: مين هيتخانق مع مين؟`, what: R`٥ فروع مفتوحة في الفريق. أنهي اتنين معدّلين نفس السطور؟ لو عرفت النهارده، الاتنين يتكلموا قبل ما واحد فيهم يندمج والتاني يتفاجئ. فكّر: إزاي تقارن كل فرع بكل فرع من غير ما تعمل merge واحد؟`, done: R`السكربت بيطلّع الفروع اللي واقفة مع main، والأزواج اللي هتقف مع بعض بأسامي أصحابها والملف.`, ext: R`شغّله كل يوم من GitHub Actions بـ [[schedule]]، ولو طلع زوج جديد يكتب Issue أو رسالة. أو اعرضه كجدول HTML بألوان.`, sol: R`## شكله

~~~text sh conflict-radar.sh
== مع origin/main
✓ feature/gift
✗ feature/invoice (Ali): app.txt
✓ feature/login
✗ feature/vat (Ali): app.txt
✓ fix/title
== مع بعض (اللي فوق بـ ✓ بس)
✗ feature/login (Ali) مع fix/title (Mona): login.txt
~~~

## الكود

~~~bash conflict-radar.sh
#!/bin/sh
# sh conflict-radar.sh [BASE]: أنهي فروع مفتوحة هتتخانق مع بعض، قبل ما حد يدمج
set -eu
base=$__{1:-origin/main}
git rev-parse -q --verify "$base^{commit}" > /dev/null || { echo "مفيش حاجة اسمها $base" >&2; exit 2; }
git fetch -q --prune 2> /dev/null || echo "تنبيه: السيرفر مردّش، والحالة من آخر fetch" >&2
list=$(git for-each-ref --no-merged "$base" --format='%(refname:short)' refs/remotes/origin | grep -vx -e origin -e origin/HEAD -e "$base" || true)
[ -n "$list" ] || { echo "مفيش فروع مفتوحة."; exit 0; }
short() { echo "$__{1#origin/}"; }
clash() { git merge-tree --write-tree --name-only --no-messages "$1" "$2" | sed 1d | sort -u | tr '\n' ' '; }

found=0 clean=
echo "== مع $base"
for b in $list; do
  f=$(clash "$base" "$b")
  if [ -n "$f" ]; then echo "✗ $(short "$b") ($(git log -1 --format=%an "$b")): $f"; found=1
  else echo "✓ $(short "$b")"; clean="$clean $b"; fi
done
echo "== مع بعض (اللي فوق بـ ✓ بس)"
pairs=0
set -- $clean
while [ $# -gt 1 ]; do
  a=$1; shift
  for b; do
    f=$(clash "$a" "$b")
    [ -z "$f" ] || { echo "✗ $(short "$a") ($(git log -1 --format=%an "$a")) مع $(short "$b") ($(git log -1 --format=%an "$b")): $f"; pairs=$((pairs + 1)); }
  done
done
[ $pairs -gt 0 ] || echo "✓ مفيش خناقات"
[ $found = 0 ] && [ $pairs = 0 ]
~~~

## الشرح

- **[[git merge-tree --write-tree A B]]** بيدمج في الذاكرة ويقول الملفات اللي وقفت. مفيش checkout ولا worktree، فعشر فروع بتاخد ثواني.
- **[[--no-merged]]:** فروع اندمجت خلاص مالهاش لازمة.
- **الأزواج:** [[shift]] بيشيل أول فرع، وبعدين نقارنه بالباقي. كل زوج بيتقارن مرة واحدة، مش مرتين.
- **ليه اللي واقف مع main مستبعد من الأزواج؟** أول نسخة كانت بتقارن الكل، وفرع واحد قديم كان بيطلع متخانق مع **كل** الفروع اللي اتحدّثت من main، لأن الخناقة الحقيقية مع main. التقرير اللي فيه ٧ سطور منهم ٦ نفس السبب محدش بيقراه.
- **[[-e origin]]:** [[refs/remotes/origin/HEAD]] اسمه القصير [[origin]] بس، فبيتشال.

**استخدمه إزاي؟** طلع زوج؟ اتفقوا مين يندمج الأول. التاني يحدّث بعده على طول، والتعارض لسه صغير وصاحبه فاكره.

**الغلطة الشائعة:** تفتكر ✓ معناها «الفرعين شغالين مع بعض». معناها مفيش سطور متعارضة بس. (راجع آخر تمرين في درس «تحديث PR قديم».)` },
      ],
      items: [
        {
          cmd: "rebase --continue / --abort",
          title: "الـ rebase وقف في النص بـ conflict",
          desc: R`في الـ merge الـ conflict بيحصل مرة واحدة. في الـ rebase ممكن يحصل مع كل commit من بتوعك، لأن Git بيعيد تطبيقهم واحد واحد فوق main.

فبيوقف عند الـ commit اللي فيه تعارض. بتصلّح الملف، و [[git add]]، وبعدين [[git rebase --continue]] (مش [[git commit]]). و [[--skip]] بيرمي الـ commit ده خالص، و [[--abort]] بيرجّعك لقبل الـ rebase بالظبط.`,
          example: R`git switch feature/header
git rebase main
git status
code app.txt
git add app.txt
git rebase --continue
# لو الـ commit ده ملوش لازمة خلاص (نفس التعديل دخل main بشكل تاني):
git rebase --skip
# أو ارجع لقبل الـ rebase كله:
git rebase --abort`,
          try: R`في repo التجربة: غيّر نفس السطر في main وفي أول commit من ٢ على feature، واعمل [[git rebase main]]. صلّح، وكمّل بـ [[--continue]]، واتأكد إن الـ commit التاني اتطبّق لوحده. وبعدين كرر التجربة وجرّب [[--abort]].`,
          flag: "danger",
          deep: {
            why: "على فريق بيعمل rebase قبل الـ PR، ده بيحصل كل أسبوع. واللي ميعرفش هو فين بالظبط بيعمل commit وسط الـ rebase، أو يعمل merge بدل ما يكمّل، والتاريخ يتلخبط. لو فهمت إن الـ rebase مجرد «طابور commits» بيتطبّق واحد واحد، كل الأوامر دي هتبقى منطقية.",
            how: R`[[git rebase main]] بيعمل قايمة بالـ commits بتاعتك اللي مش في main (الـ todo)، ويقف على آخر main (HEAD بيبقى detached)، ويبدأ يطبّقهم بالترتيب. كل واحد بينجح بيبقى commit جديد.

لو واحد فيهم عارض تعديل في main، Git بيوقف ويطبع [[could not apply a1b2c3d... header red]]. [[git status]] بيقولك «interactive rebase in progress» وانت في commit رقم كام من كام، وأنهي ملفات فيها تعارض.

بتصلّح زي أي conflict، و [[git add]] للملف. و [[git rebase --continue]] بيعمل الـ commit نفسه برسالته الأصلية (ممكن يفتح المحرر تأكدها)، ويكمّل على اللي بعده، وممكن يوقف تاني.

[[--skip]] بيرمي الـ commit الحالي من الطابور، وتعديلاته مش هتبقى في الـ branch. استخدمه لما التعديل ده دخل main خلاص بشكل تاني (حد عمله squash و merge مثلًا). ولو الـ commit مطابق بالظبط لحاجة في main، Git بيشيله لوحده ويقولك «skipped previously applied commit».

[[--abort]] بيرجّع الـ branch لمكانها قبل الـ rebase، كأن مفيش حاجة حصلت. ولو فات الأوان وكمّلت، الـ reflog لسه فيه المكان القديم ([[ORIG_HEAD]] كمان بيشاور عليه بعد الـ rebase على طول).`,
            when: "كل مرة rebase يوقف. قاعدة: لو الـ conflicts كتير ومش فاهم الكود التاني، [[--abort]] واعمل merge بدل rebase، أو اسأل صاحب التعديل.",
            mistakes: R`[[git commit -am]] والعلامات لسه في الملف: Git بيقبلها، و [[<<<<<<<]] تدخل التاريخ. و [[git commit -m "fix conflict"]] بدل [[--continue]]: الـ commit بيتعمل، بس رسالته الأصلية بتضيع والـ rebase لسه مستني. و [[--skip]] وانت فاكره «عدّي التعارض»، فتعديلاتك في الـ commit ده تضيع (ارجعلها من reflog). وتنسى إنك في نص rebase وتكمّل شغل عادي على detached HEAD، فالـ prompt أو [[git status]] بيقولك. وفي الانترفيو: «إيه الفرق بين conflict في merge و rebase؟» في merge مرة واحدة على النتيجة النهائية، في rebase ممكن مرة لكل commit، بس كل واحد أصغر وأوضح.`
          },
          teach: R`## الأول: الـ rebase طابور

[[git rebase main]] بيعمل قايمة (اسمها todo) بالـ commits بتاعتك اللي مش في main، ويقف على آخر main، ويطبّقهم واحد واحد. لو واحد فيهم عارض حاجة في main، الطابور **بيقف** عند الـ commit ده بس، ومستنيك تقول له تعمل إيه: تكمّل، ولا ترمي الـ commit ده، ولا تلغي كله.

اتشغّل في Git Bash على ويندوز (Git 2.56) بنفس خطوات الـ solCode. [[app.txt]] فيه سطر [[color = "blue"]]، و main غيّرته لـ [[green]]، والـ branch بتاعتنا غيّرته لـ [[red]] في commit، وبعده commit تاني ضاف [[f.txt]]:

~~~text git log --oneline --graph --all
* f5e45a3 add footer
* d95a8b2 header red
| * 79fa7a5 main green
|/
* a336f62 init
~~~

---

## ١. [[git switch feature/header]]

روح للـ branch اللي عايز تحرّكها. rebase بيشتغل على الـ branch الحالية.

## ٢. [[git rebase main]]

~~~text الناتج
Auto-merging app.txt
CONFLICT (content): Merge conflict in app.txt
error: could not apply d95a8b2... header red
hint: Resolve all conflicts manually, mark them as resolved with
hint: "git add/rm <conflicted_files>", then run "git rebase --continue".
hint: You can instead skip this commit: run "git rebase --skip".
hint: To abort and get back to the state before "git rebase", run "git rebase --abort".
hint: Disable this message with "git config set advice.mergeConflict false"
Could not apply d95a8b2... # header red
~~~

- [[CONFLICT (content)]]: تعارض في **محتوى** الملف (مش حذف أو إعادة تسمية).
- [[could not apply d95a8b2... header red]]: وقف عند أول commit في الطابور.
- والـ [[hint]] بيقولك التلات أوامر اللي في الدرس.

## ٣. [[git status]]

~~~text الناتج
interactive rebase in progress; onto 79fa7a5
Last command done (1 command done):
   pick d95a8b2 # header red
Next command to do (1 remaining command):
   pick f5e45a3 # add footer
You are currently rebasing branch 'feature/header' on '79fa7a5'.

Unmerged paths:
	both modified:   app.txt
~~~

(شيلنا سطور النصايح اللي بين أقواس، زي [[(use "git rebase --skip" to skip this patch)]].)

| السطر | معناه |
|---|---|
| [[onto 79fa7a5]] | بيحط commits بتاعتك فوق ده (آخر main) |
| [[Last command done]] | الـ commit اللي واقف عنده |
| [[Next command to do]] | اللي لسه في الطابور |
| [[both modified: app.txt]] | الطرفين عدّلوا الملف ده |

## ٤. [[code app.txt]]

[[code]] بيفتح الملف في VS Code (أي محرر ينفع). جوه الملف:

~~~text app.txt
title = "Shop"
<<<<<<< HEAD
color = "green"
=======
color = "red"
>>>>>>> d95a8b2 (header red)
~~~

فوق [[=======]] نسخة main، وتحتها نسخة الـ commit بتاعك (في rebase الـ HEAD هو main، والدرس اللي جاي بيشرح ليه). بتكتب الشكل النهائي وتمسح العلامات التلاتة. احنا اخترنا [[red]]:

~~~text app.txt بعد التصليح
title = "Shop"
color = "red"
~~~

## ٥. [[git add app.txt]]

[[add]] هنا معناها «الملف ده اتحل». مش بيطبع حاجة.

## ٦. [[git rebase --continue]]

~~~text الناتج
[detached HEAD 151d4c4] header red
 1 file changed, 1 insertion(+), 1 deletion(-)
Successfully rebased and updated refs/heads/feature/header.
~~~

عمل الـ commit برسالته الأصلية ([[detached HEAD]] لأن الـ rebase شغال على HEAD من غير branch لحد ما يخلص)، وكمّل على [[add footer]] فعدّى من غير تعارض، وخلص:

~~~text git log --oneline --graph --all
* ee6a2d5 add footer
* 151d4c4 header red
* 79fa7a5 main green
* a336f62 init
~~~

خط واحد، والأرقام جديدة. وممكن [[--continue]] يفتح المحرر تأكد الرسالة؛ في التجربة شغّلناه بـ [[GIT_EDITOR=true]] عشان يقبل الرسالة زي ما هي من غير محرر.

## ٧. [[git rebase --skip]]

رجعنا للحالة القديمة وعملنا rebase تاني، ووقت التعارض جرّبنا [[--skip]]:

~~~text الناتج
Successfully rebased and updated refs/heads/feature/header.
~~~

~~~text git log --oneline --graph --all و cat app.txt
* 3468026 add footer
* 79fa7a5 main green
* a336f62 init
title = "Shop"
color = "green"
~~~

[[header red]] **اختفى** من الـ branch، والملف فيه [[green]] بتاع main. [[--skip]] مش «عدّي التعارض»، هو «ارمي الـ commit ده». (ولو احتجته: [[git reflog]].)

## ٨. [[git rebase --abort]]

~~~text git status و git log --oneline -2
On branch feature/header
nothing to commit, working tree clean
f5e45a3 add footer
d95a8b2 header red
~~~

نفس الأرقام القديمة بالظبط: كأن الـ rebase محصلش.

---

## الغلطة المشهورة: [[git commit]] بدل [[--continue]]

جرّبناها: صلّحنا و add وكتبنا [[git commit -m "fix conflict"]]، و [[git status]] لسه بيقول [[interactive rebase in progress]]، لأن الطابور لسه فيه commits. مفيش commit زيادة: اللي عملته **حل محل** [[header red]]، و [[--continue]] بيكمّل على اللي بعده. اللي ضاع هو الرسالة الأصلية، فبقى عندك commit اسمه [[fix conflict]] محدش هيفهم فيه إيه. عايز رسالتك؟ [[--continue]] بيحافظ عليها لوحده.

الخطر الحقيقي في [[git commit -am]]: الـ [[-a]] بتعمل add لكل حاجة، حتى الملف اللي لسه فيه [[<<<<<<<]]، و Git مبيعترضش. (التمرين التالت تحت بيوريك الاتنين.)

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[git rebase --continue]] | الـ commit ده اتحل، اعمله وكمّل |
| [[git rebase --skip]] | ارمي الـ commit ده وكمّل |
| [[git rebase --abort]] | الغي كله وارجع زي الأول |

الأوامر نفسها في كل الشيلات. الـ solCode فيه [[sed -i]] و [[printf]] و [[GIT_EDITOR=true]]، ودول شغالين في Git Bash ولينكس (على الماك [[sed -i '']] بدل [[sed -i]]). في PowerShell عدّل الملف من المحرر، واكتب [[git -c core.editor=true rebase --continue]] بدل [[GIT_EDITOR=true]]: [[-c]] بيغيّر إعداد للأمر ده بس، و [[true]] برنامج بيخلص على طول فيقبل الرسالة. جرّبناها في PowerShell 7 وكمّلت عادي.`,
          lines: [
            "روح للـ branch بتاعتك.",
            "حط commits بتاعتك فوق آخر main، ويوقف عند أول تعارض.",
            "انت في commit رقم كام من كام، وأنهي ملف فيه تعارض.",
            "افتح الملف وصلّحه وامسح العلامات.",
            "قول لـ Git إنك صلّحته.",
            "اعمل الـ commit ده وكمّل على اللي بعده.",
            "أو ارمي الـ commit الحالي من الطابور وكمّل.",
            "أو الغي الـ rebase كله وارجع الـ branch زي ما كانت."
          ],
          sol: R`[[git rebase main]] بيطبع [[CONFLICT (content): Merge conflict in app.txt]] و [[could not apply ... header red]]، ومعاه تلميحات بالتلات أوامر.

[[git status]] بيقول [[interactive rebase in progress]]، و [[Last command done (1 command done)]]، و [[Next command to do (1 remaining command)]] والـ commit التاني، و [[Unmerged paths]] فيها app.txt.

بعد [[git add app.txt]] و [[git rebase --continue]]: [[Successfully rebased and updated refs/heads/feature/header]]، و [[git log --oneline]] بيوري commitين بتوعك فوق commit الـ main، بأرقام جديدة غير الأصلية.

ومع [[--abort]]، [[git log --oneline]] بيرجع زي ما كان بالظبط، بنفس الأرقام القديمة.

الغلط الشائع: تكتب [[git commit]] بدل [[--continue]]، فرسالة الـ commit الأصلية تضيع، و [[git status]] لسه بيقول rebase in progress لحد ما تكتب [[--continue]].`,
          solCode: R`mkdir -p ~/lab/rb && cd ~/lab/rb && git init -b main
printf 'title = "Shop"\ncolor = "blue"\n' > app.txt
git add . && git commit -m init
git switch -c feature/header
sed -i 's/blue/red/' app.txt && git commit -am "header red"
echo footer > f.txt && git add f.txt && git commit -m "add footer"
git switch main
sed -i 's/blue/green/' app.txt && git commit -am "main green"
git switch feature/header
git rebase main
git status
printf 'title = "Shop"\ncolor = "red"\n' > app.txt
git add app.txt
GIT_EDITOR=true git rebase --continue
git log --oneline`,
          ref: [
            { t: "git docs: git-rebase", url: "https://git-scm.com/docs/git-rebase" },
            { t: "Pro Git: Rebasing", url: "https://git-scm.com/book/en/v2/Git-Branching-Rebasing" },
            { t: "GitHub Docs: Resolving merge conflicts after a Git rebase", url: "https://docs.github.com/en/get-started/using-git/resolving-merge-conflicts-after-a-git-rebase" },
          ],
          pre: ["git/git rebase", "git/الـ conflicts", { to: "git/git reflog", why: R`منه هترجّع commit رميته بـ [[--skip]]` }],
          practice: [
            { lvl: 'سريع', t: R`زميلك بعتلك الشاشة دي وبيقول «git واقف». من غير ما تشغّل حاجة، جاوب: (١) كام commit في الطابور كله؟ (٢) واقف عند أنهي واحد؟ (٣) كام واحد لسه؟ (٤) الملف اللي محتاج تصليح؟ (٥) يكتب إيه بعد ما يصلّحه؟

~~~text git status
interactive rebase in progress; onto 8e00334
Last commands done (3 commands done):
   pick 0fb2b1c # add menu
   pick f997777 # header red
  (see more in file .git/rebase-merge/done)
Next commands to do (2 remaining commands):
   pick 26bb000 # add footer
   pick 93aa6c2 # add links
  (use "git rebase --edit-todo" to view and edit)
You are currently rebasing branch 'feature/header' on '8e00334'.
  (fix conflicts and then run "git rebase --continue")
  (use "git rebase --skip" to skip this patch)
  (use "git rebase --abort" to check out the original branch)
...
Unmerged paths:
  (use "git restore --staged <file>..." to unstage)
  (use "git add <file>..." to mark resolution)
	both modified:   app.txt
~~~`, done: R`جاوبت الخمسة، وعرفت إن أول سطر تحت [[Last commands done]] مش هو اللي واقف.`, sol: R`1. **خمسة:** [[3 commands done]] و [[2 remaining]].
2. **[[f997777 header red]]:** آخر سطر في قسم [[Last commands done]]. القسم ده بيعرض آخر اتنين بس، و [[(see more in file ...)]] معناها إن فيه قبلهم.
3. **اتنين:** [[add footer]] و [[add links]].
4. **[[app.txt]]:** الوحيد تحت [[Unmerged paths]]. و [[both modified]] يعني main والـ commit بتاعه الاتنين عدّلوه.
5. بالترتيب:

~~~bash
git add app.txt
git rebase --continue
~~~

الغلطة الشائعة: يقرا [[add menu]] (أول سطر) ويفتكره هو اللي واقف، فيدوّر في ملفات مالهاش علاقة.` },
            { lvl: 'تطبيق', t: R`اعمل الحالة دي: ملف [[price.txt]] فيه [[price = 100]]. على فرعك ٣ commits غيّروا السطر ده: ١٢٠ ثم ١٥٠ ثم ١٨٠. و main خلّته [[price = 100 EGP]]. اعمل [[git rebase main]] وعدّ هيقف كام مرة. وبعدين ارجع، وخليه يقف **مرة واحدة** بس.`, done: R`أول محاولة وقفت ٣ مرات، والتانية مرة، وآخر سطر في الملف في الاتنين [[price = 180 EGP]].`, sol: R`~~~bash
mkdir price && cd price && git init -b main
echo 'price = 100' > price.txt && git add . && git commit -m init
git switch -c feature/price
for p in 120 150 180; do echo "price = $p" > price.txt; git commit -am "price $p"; done
git switch main && echo 'price = 100 EGP' > price.txt && git commit -am "main: currency"
git switch feature/price && git tag before
git rebase main
~~~

كل مرة تكتب السعر بتاع الـ commit ده ومعاه [[EGP]]، وبعدها [[git add]] و [[--continue]]:

~~~text الوقفات التلاتة
CONFLICT (content): Merge conflict in price.txt
Could not apply fe5918a... # price 120
CONFLICT (content): Merge conflict in price.txt
Could not apply 1f8e135... # price 150
CONFLICT (content): Merge conflict in price.txt
Could not apply 908e8b8... # price 180
Successfully rebased and updated refs/heads/feature/price.
~~~

**ليه ٣؟** الـ rebase بيعيد كل commit لوحده، والتلاتة على نفس السطر. وكل حل بتكتبه بيخلّي السطر مختلف عن اللي الـ commit الجاي متوقعه.

**مرة واحدة:** لمّ التلاتة في commit واحد **قبل** الـ rebase:

~~~bash
git reset --hard before
git reset --soft "$(git merge-base main HEAD)"
git commit -m "price 180"
git rebase main
~~~

[[git merge-base main HEAD]] هو المكان اللي اتفرّعت منه. و [[reset --soft]] بيرجّع الفرع له ويسيب كل شغلك متجهز، فتعمله commit واحد.

~~~text بعد الحل و --continue
[detached HEAD 6178c7a] price 180
 1 file changed, 1 insertion(+), 1 deletion(-)
Successfully rebased and updated refs/heads/feature/price.
6178c7a price 180
adf436c main: currency
0d71973 init
~~~

الغلطة الشائعة: تعمل [[reset --soft main]] بدل مكان التفرّع، ففي الـ commit بتاعك يبان إنك لغيت تعديل main.` },
            { lvl: 'تطبيق', t: R`صلّح: فرع فيه [[header red]] و [[add footer]]، والـ rebase وقف عند الأول. زميلك كتب [[git commit -am "fix conflict"]] على طول، وبعدين [[git rebase --continue]]، وقال «خلص تمام». اعمل نفس اللي عمله، ولاقي **غلطتين**، ورجّع الفرع صح.`, done: R`في الآخر [[git log]] فيه [[header red]] باسمه الأصلي، و [[grep '<<<<' app.txt]] مش لاقي حاجة.`, sol: R`~~~text الناتج بعد اللي زميلك عمله، ومعاه cat app.txt
Successfully rebased and updated refs/heads/feature/header.
<<<<<<< HEAD
color = "green"
=======
color = "red"
>>>>>>> 7e1f3f6 (header red)
~~~

**الغلطة الأولى (الخطيرة):** [[-a]] عملت add للملف وهو لسه فيه العلامات، فدخلت التاريخ. Git مبيبصش جوه الملف: [[add]] عنده معناها «انا حلّيته».

**الغلطة التانية:** الرسالة الأصلية راحت. حتى لو كان صلّح الملف، الـ commit بقى اسمه [[fix conflict]]:

~~~text git log --oneline
f794396 add footer
2077efc fix conflict
955802c main green
2e820d6 init
~~~

(مش commit زيادة زي ما ناس كتير فاكرة. هو حل محل [[header red]].)

**الحل:** [[ORIG_HEAD]] بيشاور على الفرع قبل الـ rebase، فارجع له وعيدها صح:

~~~bash
git reset --hard ORIG_HEAD
git rebase main
printf 'color = "red"\n' > app.txt      # أو من المحرر: امسح العلامات التلاتة
git add app.txt
git rebase --continue
~~~

~~~text git log --oneline
7a8d4de add footer
00a3d9f header red
955802c main green
2e820d6 init
~~~

**عشان متتكررش:** [[git diff --check]] قبل أي commit بيطلّع أي علامة متنسية، وينفع تحطه في hook.` },
            { lvl: 'تطبيق', t: R`حالة: وقفت في conflict، وكتبت [[git rebase --skip]] فاكرها «عدّي التعارض ده». الـ rebase خلص، وبعد شوية لقيت اللون رجع زي main. لاقي الـ commit الضايع بالاسم ورجّعه، **من غير** ما تعيد الـ rebase من الأول.`, done: R`طلّعت الـ commit اللي ناقص بأمر واحد (مش بالعين)، وبعد ما رجّعته [[cat app.txt]] بيقول [[red]].`, sol: R`~~~text اللي عندك دلوقتي
fa2d70a add footer
955802c main green
2e820d6 init
color = "green"
~~~

**لاقيه:** [[ORIG_HEAD]] هو فرعك القديم. و [[git cherry]] بيقارن commits بالمحتوى مش بالرقم:

~~~text git cherry -v HEAD ORIG_HEAD
+ 7e1f3f6869973b481b1e873b439da12bd62ef276 header red
- 99d15f252efc5e754fedce90f14d1526cc8260d0 add footer
~~~

- [[-]]: التعديل ده موجود عندك (برقم تاني). عادي بعد أي rebase.
- [[+]]: التعديل ده **مش** موجود. هو ده اللي رميته.

**رجّعه:**

~~~bash
git cherry-pick 7e1f3f6         # الرقم اللي جنب +
# هيقف بنفس التعارض، لأن السبب لسه موجود. صلّحه المرة دي:
git add app.txt
git cherry-pick --continue
~~~

~~~text git log --oneline و cat app.txt
9be78a6 header red
fa2d70a add footer
955802c main green
2e820d6 init
~~~

الـ commit رجع بس مكانه بقى في الآخر. لو الترتيب يهمك: [[git rebase -i main]] وحرّك السطر.

لو [[ORIG_HEAD]] اتغيّر (عملت reset أو merge بعدها): دوّر في [[git reflog]] على السطر اللي تحت [[rebase (start)]] على طول، ده فرعك قبل الـ rebase.` },
            { lvl: 'تحدي', t: R`دوّر بنفسك: الدرس فيه ٣ خيارات ([[--continue]] و [[--skip]] و [[--abort]]). من [[git rebase -h]] طلّع التلاتة التانيين اللي بيشتغلوا وانت واقف في النص، وجرّب كل واحد، واكتب جملة لكل واحد: بيعمل إيه وإمتى تحتاجه. وبالذات: فرق اللي اسمه quit عن [[--abort]].`, done: R`جرّبت التلاتة، وعارف ليه بعد [[--quit]] فرعك مكانه القديم وانت واقف في حتة تانية.`, sol: R`~~~text git rebase -h | grep -E 'continue|skip|abort|quit|edit-todo|show-current'
    --continue            continue
    --skip                skip current patch and continue
    --abort               abort and check out the original branch
    --quit                abort but keep HEAD where it is
    --edit-todo           edit the todo list during an interactive rebase
    --show-current-patch  show the patch file being applied or merged
~~~

**[[--show-current-patch]]:** يعرض الـ commit اللي واقف عنده زي ما كان أصلًا. مفيد لما العلامات كتير ونسيت انت كنت بتغيّر إيه:

~~~text آخر الناتج
diff --git a/app.txt b/app.txt
index 534227c..1e672ab 100644
--- a/app.txt
+++ b/app.txt
@@ -1,2 +1,2 @@
 title = "Shop"
-color = "blue"
+color = "red"
~~~

**[[--edit-todo]]:** يفتح باقي الطابور في المحرر. تقدر تشيل commit لسه جاي، أو تغيّر ترتيبه، من غير ما تلغي اللي اتحل:

~~~text اللي بيتفتح
pick 26bb000 # add footer
pick 93aa6c2 # add links
~~~

**[[--quit]]:** ينسى إن فيه rebase، **ويسيبك مكانك**. [[--abort]] بيرجّعك لفرعك زي ما كان، و [[--quit]] لأ:

~~~text git rebase --quit ثم git status و git log --oneline -3
HEAD detached from refs/heads/feature/header
...
977cb8b add menu
dea6db4 add logo
8e00334 main green
~~~

انت detached فوق main ومعاك commitين بس، والفرع نفسه ([[git log feature/header]]) لسه عند رقمه القديم [[93aa6c2]]. مفيد لو عايز تحتفظ باللي اتطبّق لحد هنا: [[git switch -c half-done]].

القاعدة: ٩٩٪ من الوقت عايز [[--abort]]. لو كتبت [[--quit]] بالغلط: [[git reset --hard]] وبعدين [[git switch feature/header]]، وفرعك سليم.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
export GIT_EDITOR=true
echo blue > app; git add .; git commit -qm init; git switch -q -c f; echo red > app; git commit -qam "header red"; echo x > x; git add .; git commit -qm footer
git switch -q main; echo green > app; git commit -qam "main green"; git switch -q f; git tag before
git rebase main > /dev/null 2>&1; git status | grep -o 'interactive rebase in progress'
echo red > app; git add app; git commit -qm "fix conflict"; git rebase --continue > /dev/null 2>&1
echo "replaced: $(git rev-list --count main..HEAD) $(git log --format=%s | grep -c 'header red')"
git reset -q --hard before; git rebase main > /dev/null 2>&1; git rebase --skip > /dev/null 2>&1
echo "skip: $(cat app)"; git cherry -v HEAD before | grep '^+' | cut -d' ' -f3-
git reset -q --hard before; git rebase main > /dev/null 2>&1; git rebase --abort; echo "abort: $(cat app) $(git rev-parse --abbrev-ref HEAD)"`, expect: [R`interactive rebase in progress`, R`replaced: 2 0`, R`skip: green`, R`header red`, R`abort: red f`] },
          ],
        },
        {
          cmd: "ours و theirs في rebase",
          title: "ليه ours بقت main وقت الـ rebase",
          desc: R`في merge: [[--ours]] نسختك (الـ branch اللي انت واقف عليها)، و [[--theirs]] الـ branch اللي بتدمجها.

في rebase بيتقلبوا: [[--ours]] بقت main (أو اللي بتعمل rebase عليه)، و [[--theirs]] بقت الـ commit بتاعك. ونفس الكلام في علامات الملف: الجزء تحت [[<<<<<<< HEAD]] هو main.`,
          example: R`git rebase main
git diff --name-only --diff-filter=U
git checkout --ours package-lock.json
git checkout --theirs src/cart.js
git add package-lock.json src/cart.js
git rebase --continue
# وفي merge العادي العكس:
git merge main
git checkout --ours src/cart.js`,
          try: R`اعمل conflict في rebase، وجرّب [[git checkout --ours]] واعرض الملف، وبعدين [[--theirs]] واعرضه. قول لنفسك قبل ما تشغّل كل واحد: هيطلّع نسخة مين؟`,
          flag: "danger",
          deep: {
            why: "ده من أكتر الحاجات اللي بتخلي حد «يختار نسختي» في rebase، فيطلع شايل تعديلاته هو وسايب نسخة main. ومحدش بياخد باله غير لما الميزة تختفي بعد الدمج.",
            how: R`القاعدة ثابتة في الاتنين: ours هي HEAD، يعني المكان اللي انت واقف عليه، و theirs هي اللي بيتطبّق عليه.

في [[git merge main]] وانت على feature: HEAD هو feature، وبتجيب main عليه. فـ ours هي feature (بتاعتك) و theirs هي main.

في [[git rebase main]]: Git بيقف على main الأول (HEAD بقى main)، ويطبّق commits بتاعتك عليه واحد واحد، كأنه بيعمل cherry-pick لكل واحد. فـ ours هي main (واللي اتطبّق عليه لحد دلوقتي)، و theirs هي الـ commit بتاعك.

فعلامة [[<<<<<<< HEAD]] في rebase فوقها كود main، و [[>>>>>>> a1b2c3d (header red)]] تحتها كود الـ commit بتاعك باسمه. ونفس الكلام لأزرار VS Code: «Current» في rebase هو main، و «Incoming» هو بتاعك.

[[git diff --name-only --diff-filter=U]] بيطبع أسماء الملفات اللي لسه فيها تعارض بس ([[U]] من unmerged)، مفيد لو كتير. و [[checkout --ours/--theirs]] بيكتب نسخة كاملة للملف مكان التعارض، مفيد لملفات زي [[package-lock.json]] اللي ملهاش معنى تصلّحها سطر سطر. الأحسن فيها: خد نسخة main، وبعدين [[npm install]] يضيف اللي ناقص من الـ package.json بتاعك.`,
            when: "أي conflict في rebase هتحلّه بنسخة كاملة، أو بأزرار المحرر. و [[-X ours]] أو [[-X theirs]] مع merge أو rebase نفسه بيتقلبوا بنفس القاعدة.",
            mistakes: R`تعمل [[git checkout --ours]] في rebase وانت فاكرها نسختك، فتمسح شغلك من الـ commit ده. اعرض الملف بعد الأمر قبل الـ add دايمًا. و [[--theirs]] على package-lock.json بتاعك، فتضيع أي dependency حد ضافها في main. وفي الانترفيو: «في rebase، ours بتشاور على إيه؟» على الـ upstream (main)، لأن الـ rebase بيبدأ منها ويطبّق commits بتاعتك عليها.`
          },
          teach: R`## الأول: ours دايمًا HEAD، والسؤال HEAD مين؟

القاعدة واحدة في merge و rebase: [[--ours]] = النسخة اللي في [[HEAD]] (المكان اللي Git واقف عليه وقت التعارض)، و [[--theirs]] = اللي بيتطبّق عليه. الفرق إن HEAD بيتغير:

| العملية وانت على feature | HEAD وقت التعارض | ours | theirs |
|---|---|---|---|
| [[git merge main]] | feature | **بتاعتك** | main |
| [[git rebase main]] | main (والـ commits اللي اتطبّقت لحد دلوقتي) | **main** | الـ commit بتاعك |

ليه في rebase HEAD هو main؟ لأن rebase بيقف على آخر main **الأول**، وبعدين يطبّق commits بتاعتك عليه واحد واحد.

اتشغّل في Git Bash على ويندوز (Git 2.56) على نفس repo الدرس اللي فات: main خلّى اللون [[green]]، والـ commit بتاعك [[header red]] خلّاه [[red]].

---

## ١. [[git rebase main]]

بيوقف بـ [[CONFLICT (content): Merge conflict in app.txt]] زي الدرس اللي فات.

## ٢. [[git diff --name-only --diff-filter=U]]

| الحتة | معناها |
|---|---|
| [[git diff]] | قارن |
| [[--name-only]] | أسامي الملفات بس، من غير التعديلات |
| [[--diff-filter=U]] | الملفات اللي حالتها [[U]] بس، من unmerged (لسه فيها تعارض) |

~~~text الناتج
app.txt
~~~

مفيد لما يبقى فيه ٣٠ ملف متعدّل و ٢ بس فيهم تعارض. و [[git status -s]] بيعرضهم كـ [[UU app.txt]] (الطرفين عدّلوا).

## ٣. [[git checkout --ours package-lock.json]]

في تجربتنا الملف [[app.txt]]:

~~~bash
git checkout --ours app.txt
cat app.txt
~~~

~~~text الناتج
Updated 1 path from the index
title = "Shop"
color = "green"
~~~

[[green]]، يعني **main**، مش تعديلك. [[checkout --ours]] بيكتب نسخة الطرف ده كاملة فوق الملف ويشيل العلامات. و [[from the index]] لأن Git وقت التعارض شايل النسختين في منطقة التحضير.

ده مناسب لـ [[package-lock.json]] في المثال: خد نسخة main كاملة، وبعدين [[npm install]] يضيف اللي ناقص من الـ [[package.json]] بتاعك، بدل ما تصلّح ملف متولّد سطر سطر.

## ٤. [[git checkout --theirs src/cart.js]]

~~~bash
git checkout --theirs app.txt
cat app.txt
~~~

~~~text الناتج
Updated 1 path from the index
title = "Shop"
color = "red"
~~~

[[red]]: ده تعديلك. في rebase، [[--theirs]] هو اللي بيحافظ على شغلك.

## ٥. [[git add package-lock.json src/cart.js]]

[[checkout --ours/--theirs]] بيكتب الملف بس، والتعارض لسه مفتوح:

~~~text git status -s قبل وبعد add
UU app.txt
M  app.txt
~~~

[[UU]] بقت [[M ]] (متعدّل ومتجهز): كده اتحل.

## ٦. [[git rebase --continue]]

~~~text الناتج
[detached HEAD 3aa125d] header red
 1 file changed, 1 insertion(+), 1 deletion(-)
Successfully rebased and updated refs/heads/feature/header.
~~~

## ٧ و ٨. نفس الحالة في merge

رجعنا الـ branch لقبل الـ rebase وعملنا [[git merge main]] بدله:

~~~text app.txt وقت الـ merge
title = "Shop"
<<<<<<< HEAD
color = "red"
=======
color = "green"
>>>>>>> main
~~~

قارن بالـ rebase: هناك [[green]] كانت تحت [[HEAD]]، وهنا [[red]]. و [[git checkout --ours app.txt]] طلّع [[color = "red"]]، و [[--theirs]] طلّع [[green]]. عكس الـ rebase بالظبط.

---

## نفس القاعدة في VS Code

أزرار الـ conflict في VS Code: «Accept Current Change» = HEAD = ours، و «Accept Incoming Change» = theirs. يعني في rebase «Current» هو main.

## الخلاصة

| | merge | rebase |
|---|---|---|
| [[--ours]] / Current / تحت [[<<<<<<< HEAD]] | نسختك | main |
| [[--theirs]] / Incoming | main | نسختك |

- بعد أي [[checkout --ours]] أو [[--theirs]] اعمل [[cat]] للملف قبل الـ add.
- الأوامر نفسها في كل الشيلات (في PowerShell استخدم [[Get-Content app.txt]] أو [[cat]] اللي هو alias ليه).`,
          lines: [
            "ابدأ الـ rebase، ويوقف عند تعارض.",
            "اعرض الملفات اللي لسه فيها تعارض بس.",
            "في rebase: [[--ours]] نسخة main، مناسبة لملف lock تعيد توليده.",
            "و [[--theirs]] نسخة الـ commit بتاعك.",
            "علّم الملفين إنهم اتحلّوا.",
            "سجّل الـ commit ده بالنسخ اللي اخترتها، وطبّق اللي بعده في الطابور.",
            "في merge وانت على feature:",
            "هنا [[--ours]] نسختك انت (feature)."
          ],
          sol: R`وقت الـ rebase، الملف فيه:

[[<<<<<<< HEAD]] وتحتها [[color = "green"]] (main)، و [[=======]]، و [[color = "red"]] وبعدها [[>>>>>>> a1b2c3d (header red)]] (الـ commit بتاعك).

[[git checkout --ours app.txt]] وبعدين [[cat app.txt]]: [[color = "green"]]، يعني main. و [[--theirs]]: [[color = "red"]]، يعني تعديلك.

لو كنت متوقع العكس، ده بالظبط الفخ اللي الدرس بيتكلم عنه. وفي merge من نفس الحالة (وانت على feature و [[git merge main]])، [[--ours]] بيطلّع red.`,
          ref: [
            { t: "git docs: git-checkout (--ours / --theirs)", url: "https://git-scm.com/docs/git-checkout" },
            { t: "git docs: git-rebase (strategy options)", url: "https://git-scm.com/docs/git-rebase" },
            { t: "Pro Git: Advanced Merging", url: "https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging" },
          ],
          pre: ["git/rebase --continue / --abort", "git/الـ conflicts", { to: "git/git show :1: و zdiff3 و log --merge", why: R`التلات نسخ المتخزنين وقت التعارض، وأرقامهم ١ و ٢ و ٣` }],
          practice: [
            { lvl: 'سريع', t: R`انت على [[feature]]. املا خانة [[--ours]] لكل عملية من غير ما تجرّب: [[git merge main]]، و [[git rebase main]]، و [[git cherry-pick main]]، و [[git stash pop]]، و [[git revert HEAD~1]]. وبعدين اعمل ملف [[f]] فيه كلمة واحدة مختلفة في كل ناحية، وتأكد.`, done: R`الخمسة صح، وطلّعت القاعدة اللي بتجاوب من غير حفظ.`, sol: R`~~~text الناتج: كل سطر هو الملف بعد checkout --ours وبعد --theirs
merge main             ours=mine     theirs=main
rebase main            ours=main     theirs=mine
cherry-pick main       ours=mine     theirs=main
stash pop              ours=mine     theirs=stashed
revert HEAD~1          ours=mine2    theirs=base
~~~

([[mine]] = فرعك، و [[main]] = main.)

**القاعدة:** [[ours]] = الـ commit اللي HEAD واقف عليه لحظة التعارض. اسأل «HEAD فين؟» وبس:

- merge و cherry-pick و stash pop و revert: HEAD على فرعك، ف ours بتاعتك.
- rebase **الوحيد** اللي بينقل HEAD الأول (على main)، فهو الوحيد المقلوب.

و [[git pull --rebase]] rebase برضه: ours هي اللي نزل من السيرفر.

في الـ revert، [[theirs=base]] لأن اللي «بيتطبّق» هو حالة الملف قبل الـ commit اللي بتلغيه.` },
            { lvl: 'تطبيق', t: R`توقّع: الملف [[f]] فيه [[base]]، وفرعك خلّاه [[mine]]، و main خلّته [[main]]. [[f]] هيبقى فيه إيه بعد كل أمر (كل واحد من نفس البداية)؟

1. [[git merge -X ours main]]
2. [[git rebase -X ours main]]
3. [[git rebase -X theirs main]]

وفي واحد منهم الـ commit بتاعك هيختفي خالص. أنهي وليه؟`, done: R`كتبت توقعك الأول، والتلاتة طلعوا زيه، وشرحت ليه commit اختفى.`, sol: R`| الأمر | [[f]] |
|---|---|
| [[git merge -X ours main]] | [[mine]] |
| [[git rebase -X ours main]] | [[main]] |
| [[git rebase -X theirs main]] | [[mine]] |

ونفس القلبة: في rebase لو عايز شغلك يكسب اكتب [[-X theirs]].

اللي بيختفي هو التاني:

~~~text git rebase -X ours main ثم cat f ثم git log --oneline -2
dropping 66329f7a9906f8597cfc756312decd69a585fb33 mine -- patch contents already upstream
main
4072b6c main
823ed0e init
~~~

الـ commit بتاعك اتطبّق، وكل تعارض فيه اتحل لصالح main، فمبقاش فيه أي فرق. Git لقاه فاضي فشاله ([[dropping]]). والأمر نجح ورجّع صفر: مفيش أي تحذير غير السطر ده.

الغلطة الشائعة: تستخدم [[-X]] على ريبو كامل «عشان نخلص». هو بيحل **كل** تعارض لناحية واحدة من غير ما يوريك. استخدمه لما تكون عارف إن الناحية التانية مالهاش قيمة في أي ملف.` },
            { lvl: 'تطبيق', t: R`صلّح: فرعك زوّد مكتبة [[dates]]، و main زوّدت [[money]]. الـ rebase وقف في [[package.json]] و [[package-lock.json]]. زميلك كتب [[git checkout --theirs package.json package-lock.json]] وكمّل، وبعدها المشروع وقع بـ [[Cannot find package 'money']]. قول ليه، وحلّها صح بحيث المكتبتين موجودين في الملفين.`, done: R`[[npm ls --package-lock-only]] بيطلّع المكتبتين، و [[package-lock.json]] متعدّلتش فيه سطر بإيدك.`, sol: R`**ليه:** في rebase، [[--theirs]] هي الـ commit بتاعك. فأخد [[package.json]] فيه [[dates]] بس، ومكتبة main راحت:

~~~text package.json بعد --theirs
  "dependencies": {
    "dates": "file:libs/dates"
  }
}
~~~

**الصح:** [[package-lock.json]] ملف متولّد، فمتصلّحوش بإيدك. خد نسخة main من الاتنين، وزوّد مكتبتك، وسيب npm يكتب الباقي:

~~~bash
git checkout --ours package.json package-lock.json
npm pkg set "dependencies.dates=file:libs/dates"   # أو من المحرر
npm install --package-lock-only
git add package.json package-lock.json
git rebase --continue
~~~

~~~text package.json بعدها
{
  "name": "shop",
  "version": "1.0.0",
  "dependencies": {
    "dates": "file:libs/dates",
    "money": "file:libs/money"
  }
}
~~~

~~~text npm ls --package-lock-only
├── dates@1.0.0 -> .\libs\dates
└── money@1.0.0 -> .\libs\money
~~~

- [[npm pkg set]] بيكتب في [[package.json]] من غير ما يفتحه. في مشروع حقيقي القيمة رقم النسخة زي [[^4.1.0]]. هنا المكتبتين فولدرين جوه المشروع ([[file:]]) عشان التجربة تشتغل من غير نت.
- [[--package-lock-only]]: حدّث الـ lock بس، من غير ما تنزّل [[node_modules]].

لو عندك تعديلات كتير في [[package.json]]، صلّحه بإيدك زي أي conflict، والـ lock بس هو اللي تاخده كامل من main.` },
            { lvl: 'تطبيق', t: R`main نقلت السعر من [[price.js]] لـ [[cart.js]] ومسحت [[price.js]]. وانت على فرعك كنت صلّحت السعر جوه [[price.js]]. اعمل الحالة دي و [[git rebase main]]. هيطلع نوع تعارض من غير علامات: جرّب [[--ours]] و [[--theirs]] واقرا الرد، وخلّي تصليحك يوصل للمكان الجديد.`, done: R`[[price.js]] مش موجود، و [[cart.js]] فيه السعر الجديد، والـ commit لسه اسمه [[fix price]].`, sol: R`~~~text git rebase main ثم git status -s
CONFLICT (modify/delete): price.js deleted in HEAD and modified in 3c81d81 (fix price).  Version 3c81d81 (fix price) of price.js left in tree.
DU price.js
~~~

[[DU]]: deleted by us (main)، و updated by them (الـ commit بتاعك). ومفيش علامات جوه الملف لأن الخلاف مش على سطر، الخلاف «الملف يعيش ولا لأ».

~~~text git checkout --ours price.js ثم --theirs
error: path 'price.js' does not have our version
Updated 1 path from the index
new price
~~~

[[--ours]] مش قادر: main معندهاش نسخة من الملف أصلًا. و [[--theirs]] بيرجّع ملف main قررت تمسحه، فهيبقى عندك السعر في مكانين.

**الحل:** انقل التصليح بإيدك للمكان الجديد، وامسح القديم:

~~~bash
git show REBASE_HEAD                 # كنت مغيّر إيه بالظبط؟
echo 'new price' > cart.js           # نفس التصليح في المكان الجديد
git rm price.js
git add cart.js
git rebase --continue
~~~

~~~text git show --stat
fix price

 cart.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

[[REBASE_HEAD]] اسم بيشاور على الـ commit اللي الـ rebase واقف عنده.

الغلطة الشائعة: [[git rm price.js]] وخلاص. الـ rebase هيكمّل من غير أي شكوى، وتصليحك اختفى.` },
            { lvl: 'تحدي', t: R`الـ rebase خلص من نص ساعة، وشاكك إنك كتبت [[--ours]] في ملف وانت فاكرها نسختك. فرعك كان فيه [[ship 60]] و [[other 2]]. اكتب أمر واحد يقولك **إيه اللي اختلف** بين فرعك قبل وبعد، وأمر تاني يقولك **أنهي commit** ضاع. وبعدين رجّع الضايع بس.`, done: R`[[git diff ORIG_HEAD HEAD]] مبقاش فيه غير الحاجات اللي جاية من main، من غير ما تعيد الـ rebase.`, sol: R`~~~bash
git diff ORIG_HEAD HEAD
git range-diff main ORIG_HEAD HEAD
~~~

~~~text الأول: إيه اللي اختلف في الملفات
@@ -1,2 +1,2 @@
 tax = 14
-ship = 60
+ship = 50
~~~

~~~text التاني: commit قصاد commit
1:  a1638fe < -:  ------- ship 60
2:  ba55c3f = 1:  a8c4bc4 other 2
~~~

- [[<]]: كان عندك ومبقاش موجود: [[ship 60]].
- [[=]]: زي ما هو برقم جديد.
- (ولو شفت [[!]]: موجود بس محتواه اتغيّر.)

ليه اختفى خالص؟ لما أخدت نسخة main كاملة، الـ commit بتاعك بقى فاضي، والـ rebase بيشيل الفاضي.

**رجّعه:**

~~~bash
git restore --source=ORIG_HEAD conf
git commit -am "ship 60"
~~~

~~~text git log --oneline
ab4a744 ship 60
a8c4bc4 other 2
a20130d main: ship 50
5673de7 init
~~~

[[restore --source]] بيجيب الملف **كامل** من الفرع القديم. لو main عدّلت سطور تانية في نفس الملف هتمسحها، وساعتها الأأمن [[git cherry-pick]] للـ commit الضايع وتحل التعارض صح.

**العادة اللي تستاهل:** بعد أي rebase فيه conflicts، وقبل الـ push: [[git range-diff main ORIG_HEAD HEAD]]. عشر ثواني.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo base > f; git add .; git commit -qm init; git switch -q -c feature; echo mine > f; git commit -qam mine; git switch -q main; echo main > f; git commit -qam main; git switch -q feature
git merge main > /dev/null 2>&1; git checkout -q --ours f; echo "merge ours: $(cat f)"; git merge --abort
git rebase main > /dev/null 2>&1; git diff --name-only --diff-filter=U; git checkout -q --ours f; echo "rebase ours: $(cat f)"; git checkout -q --theirs f; echo "rebase theirs: $(cat f)"; git rebase --abort
git tag before; git rebase -q -X theirs main > /dev/null 2>&1; echo "X theirs: $(cat f)"
git reset -q --hard before; git rebase -q -X ours main > /dev/null 2>&1; echo "X ours: $(cat f), commits: $(git rev-list --count main..HEAD)"`, expect: [R`merge ours: mine`, R`rebase ours: main`, R`rebase theirs: mine`, R`X theirs: mine`, R`X ours: main, commits: 0`] },
          ],
        },
        {
          cmd: "git pull --rebase",
          title: "هات شغل الفريق من غير merge commits",
          desc: R`الـ push اترفض لأن حد رفع قبلك. [[git pull]] العادي بيعمل merge commit «Merge branch main of github.com/...» كل مرة، والتاريخ يتملي بيهم. [[git pull --rebase]] بيحط commits بتاعتك فوق اللي نزل، والتاريخ يفضل خط واحد.

[[pull.rebase true]] بيخليه الافتراضي. والدرس الأول في التاب ظبط [[pull.rebase false]] (merge)، والاتنين صح: اختار واحد، والفريق كله يمشي عليه.`,
          example: R`git push
# ! [rejected]  main -> main (fetch first)
git pull --rebase
git push
git config --global pull.rebase true
git config --global rebase.autoStash true
git pull`,
          try: R`اعمل clone تاني لـ repo التجربة في فولدر تاني. اعمل commit في كل واحد، وارفع من الأول، وبعدين [[git pull --rebase]] في التاني وارفع. قارن [[git log --graph --oneline]] بنفس التجربة مع [[pull]] العادي.`,
          deep: {
            why: "انت وزميلك على نفس الـ branch، وكل واحد عمل commit. العادي إنك تعمل pull فيعمل merge commit مالوش أي معنى غير «اتنين اشتغلوا في نفس الوقت». بعد شهر التاريخ نصه merge commits، و [[git log]] و [[bisect]] بيبقوا أصعب.",
            how: R`[[git pull]] = [[git fetch]] وبعده حاجة تجمع شغلك مع اللي نزل. العادي merge. و [[--rebase]] بيخليها [[git rebase origin/main]]: يشيل commits بتاعتك اللي لسه مترفعتش، ويحط اللي نزل، ويعيد تطبيق بتوعك فوقه.

ده آمن رغم إن rebase «بيعيد كتابة التاريخ»، لأنه بيعيد كتابة commits لسه مترفعتش، يعني محدش عنده نسخة منها.

ولو فيه conflict، هو rebase عادي: تصلّح و [[git add]] و [[git rebase --continue]]، أو [[--abort]].

[[rebase.autoStash true]]: من غيره، pull بـ rebase بيرفض لو عندك تعديلات مش محفوظة ([[cannot pull with rebase: You have unstaged changes]]). معاه بيعمل stash قبل وبيرجّعه بعد لوحده ([[Applied autostash]]).

Git من 2.27 بيطبع تحذير، ومن 2.33 تقريبًا بيوقف بـ «divergent branches» لو مظبطش pull.rebase ولا pull.ff والفرعين اتفرّعوا. عشان كده لازم تختار: [[false]] يدمج، و [[true]] يعمل rebase، و [[pull.ff only]] يرفض أي حاجة غير fast-forward ويسيبك تختار كل مرة.`,
            when: "على أي branch بيشتغل عليها أكتر من حد، والـ commits بتاعتك لسه مترفعتش. كتير من الفرق بتظبط pull.rebase true على الكل.",
            mistakes: R`تعمل [[git pull --rebase]] على branch فيها merge commit عملته بإيدك ومترفعش: rebase بيفرده (بيشيل الـ merge commit). لو محتاجه: [[--rebase=merges]]. والفريق نصه merge ونصه rebase، فالتاريخ خليط. و [[git push --force]] بدل pull لما الـ push يترفض، ودي بتمسح شغل زميلك.`
          },
          teach: R`## الأول: pull = fetch وبعده «اجمع»

[[git pull]] بيعمل حاجتين ورا بعض: [[git fetch]] (نزّل الـ commits الجديدة من الـ remote) وبعدين يجمع شغلك مع اللي نزل. السؤال كله: يجمعهم إزاي؟

- [[merge]]: يعمل commit زيادة اسمه [[Merge branch 'main' of ...]] فيه الطرفين.
- [[rebase]]: يشيل commits بتاعتك اللي لسه مترفعتش، ويحط اللي نزل، ويعيد تطبيق بتوعك فوقه. والتاريخ يفضل خط واحد.

اتشغّل في Git Bash على ويندوز (Git 2.56) بنفس خطوات الـ solCode: remote تجريبي (bare repo على نفس الجهاز، مكان GitHub) وعليه clone اسمه [[a]] (زميلك) و clone اسمه [[b]] (انت). كل واحد عمل commit، و [[a]] رفع الأول.

---

## ١. [[git push]]

~~~text الناتج
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '.../origin.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
~~~

- [[! [rejected]]]: الـ push اترفض.
- [[(fetch first)]]: الـ remote عليه commit ([[a: two]]) مش عندك، فلازم تنزّله الأول.

ده نفس سطر التعليق اللي في المثال. ومتعملش [[--force]] هنا أبدًا: هيمسح commit زميلك من الـ remote.

## ٢. [[git pull --rebase]]

~~~text الناتج
From .../origin
   979bc7d..8311dc4  main       -> origin/main
Successfully rebased and updated refs/heads/main.
~~~

- السطرين الأولانيين من الـ fetch: [[origin/main]] اتحرّك من [[979bc7d]] لـ [[8311dc4]] (commit زميلك).
- وانت مستني بيظهر لحظة [[Rebasing (1/1)]]، يعني بيعيد تطبيق commit بتاعك الأول من واحد، وبعدين السطر ده بيتكتب فوقه [[Successfully rebased]].

~~~bash
git log --graph --oneline
~~~

~~~text الناتج
* 730b34b b: add y
* 8311dc4 a: two
* 979bc7d one
~~~

خط واحد: commit زميلك، وفوقه بتاعك برقم **جديد** (كان رقم تاني قبل الـ rebase). ومفيش merge commit.

ولو فيه conflict، ده rebase عادي: صلّح، و [[git add]]، و [[git rebase --continue]]، أو [[git rebase --abort]] يرجّعك.

### نفس التجربة بـ [[git pull]] العادي

~~~text git log --graph --oneline
*   eba220c Merge branch 'main' of .../origin
|\
| * 93dfa9e a: two
* | 0f7f533 b: add y
|/
* 979e1fa one
~~~

الخط اتفرع ورجع اتجمّع، وفوقه merge commit مالوش معنى غير «اتنين اشتغلوا في نفس الوقت». تخيّل ده بعد كل pull لمدة شهر.

## ٣. [[git push]]

~~~text الناتج
   8311dc4..730b34b  main -> main
~~~

عدّى من غير force، لأن تاريخك دلوقتي فيه كل اللي على الـ remote وزيادة commit. والـ rebase هنا آمن لأنه غيّر رقم commit لسه محدش شافه.

---

## ٤. [[git config --global pull.rebase true]]

بيكتب في [[~/.gitconfig]] بتاعك إن [[git pull]] يعمل rebase دايمًا، فمتحتاجش تكتب [[--rebase]]. احنا مغيّرناش إعدادات الجهاز، فجرّبنا نفس الإعداد لأمر واحد بـ [[-c]] (اختصار config):

~~~bash
git -c pull.rebase=true pull
~~~

~~~text الناتج
Successfully rebased and updated refs/heads/main.
~~~

### ليه لازم تختار أصلًا؟

على Git for Windows، [[git pull]] العادي عمل merge من غير ما يسأل. السبب:

~~~bash
git config --show-origin pull.rebase
~~~

~~~text الناتج
file:C:/Program Files/Git/etc/gitconfig	false
~~~

[[--show-origin]] بيقولك الإعداد جاي منين: من ملف الإعدادات بتاع البرنامج نفسه (system)، لأن برنامج التثبيت بيسألك «pull يعمل إيه؟» وبيكتب الإجابة هنا. ولما شغّلنا نفس التجربة من غير الملف ده (زي لينكس والماك اللي مفيهمش الإعداد ده)، Git رفض:

~~~text الناتج
hint: You have divergent branches and need to specify how to reconcile them.
hint:   git config pull.rebase false  # merge
hint:   git config pull.rebase true   # rebase
hint:   git config pull.ff only       # fast-forward only
fatal: Need to specify how to reconcile divergent branches.
~~~

(قصّرنا الـ hint.) [[divergent]] يعني الطرفين اتفرّعوا: كل واحد عنده commit مش عند التاني. واللي بتكتبه في [[~/.gitconfig]] بيغلب ملف الـ system.

| القيمة | [[git pull]] بيعمل إيه لما الطرفين يتفرّعوا |
|---|---|
| [[pull.rebase false]] | merge commit |
| [[pull.rebase true]] | rebase |
| [[pull.ff only]] | يرفض، وانت تختار كل مرة |

## ٥. [[git config --global rebase.autoStash true]]

جرّبنا pull بـ rebase وفي ملف متعدّل ومش متحفظ:

~~~text الناتج
error: cannot pull with rebase: You have unstaged changes.
error: Please commit or stash them.
~~~

rebase محتاج ملفاتك نضيفة. ومع الإعداد ده (جرّبناه بـ [[git -c rebase.autoStash=true pull --rebase]]):

~~~text الناتج
Created autostash: b586c79
Applied autostash.
Successfully rebased and updated refs/heads/main.
~~~

[[Created autostash]]: عمل [[git stash]] لتعديلك لوحده. [[Applied autostash]]: رجّعه بعد الـ rebase. و [[git status -s]] بعدها لسه بيوري [[ M y]]: تعديلك زي ما هو.

## ٦. [[git pull]]

بعد الإعدادين دول، [[git pull]] من غير أي حاجة بقى يعمل rebase ويشيل تعديلاتك ويرجّعها.

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[git pull --rebase]] | نزّل، وحط commits بتاعتك فوق اللي نزل |
| [[git config --global pull.rebase true]] | خلّي ده الافتراضي |
| [[git config --global rebase.autoStash true]] | stash قبل الـ rebase ورجّعه بعده لوحده |

- الـ push اترفض بـ [[fetch first]]؟ pull (بـ rebase أو merge)، مش force.
- الأوامر نفسها في PowerShell و CMD والماك. والـ solCode فيه [[&&]] اللي بتشتغل في bash و zsh و CMD و PowerShell 7، بس مش في Windows PowerShell 5.1.`,
          lines: [
            "ارفع، وهيترفض لأن GitHub عليه commits مش عندك.",
            "نزّل اللي فاتك، وحط commits بتاعتك فوقه بدل merge commit.",
            "ارفع تاني: دلوقتي تاريخك فيه كل اللي على السيرفر وفوقه بتوعك، فهيقبل من غير force.",
            "خلي pull يعمل rebase دايمًا من غير ما تكتب [[--rebase]].",
            "ولو عندك تعديلات مش محفوظة، اعمل لها stash قبل وارجّعها بعد لوحدك.",
            "من هنا ورايح: pull بقى rebase."
          ],
          sol: R`مع [[pull]] العادي (merge)، [[git log --graph --oneline]] بيرسم فرع ويرجع يتجمّع، وفوقهم [[Merge branch 'main' of ...]].

مع [[git pull --rebase]]: [[Successfully rebased and updated refs/heads/main]]، والـ graph خط واحد: commit زميلك، وفوقه commit بتاعك برقم جديد. و [[git push]] بعدها بيعدّي من غير force، لأن الـ branch بقت قدام GitHub مش متفرّعة عنه.

ولو عندك ملف متعدّل ومش محفوظ ومفيش autoStash: [[error: cannot pull with rebase: You have unstaged changes.]]. مع [[rebase.autoStash true]] بيطبع [[Applied autostash.]] والتعديل بيفضل زي ما هو.`,
          solCode: R`mkdir -p ~/lab/pr && cd ~/lab/pr
git init --bare -b main origin.git
git clone origin.git a && git clone origin.git b
cd a && echo 1 > x && git add x && git commit -m one && git push origin main && cd ..
cd b && git pull && echo y > y && git add y && git commit -m "b: add y" && cd ..
cd a && echo 2 >> x && git commit -am "a: two" && git push && cd ..
cd b
git push
git pull --rebase
git log --graph --oneline
git push`,
          ref: [
            { t: "git docs: git-pull", url: "https://git-scm.com/docs/git-pull" },
            { t: "git docs: git-config (pull.rebase, rebase.autoStash, branch.<name>.rebase)", url: "https://git-scm.com/docs/git-config" },
            { t: "Pro Git: Rebase When You Rebase", url: "https://git-scm.com/book/en/v2/Git-Branching-Rebasing" },
          ],
          pre: ["git/git remote / push / pull", "git/git rebase", { to: "git/git stash", why: R`[[autoStash]] هو stash و pop لوحدهم` }],
          practice: [
            { lvl: 'سريع', t: R`كل سطر من دول طلع بعد [[git push]] أو [[git pull]]. قول معناه وتكتب إيه بعده:

1. [[! [rejected] main -> main (fetch first)]]
2. [[error: cannot pull with rebase: You have unstaged changes.]]
3. [[fatal: Need to specify how to reconcile divergent branches.]]
4. [[Applied autostash.]]`, done: R`الأربعة من غير ما تفتح الدرس، ومفيش فيهم ولا إجابة فيها [[--force]].`, sol: R`| السطر | معناه | تعمل إيه |
|---|---|---|
| ١ | السيرفر عليه commits مش عندك | [[git pull --rebase]] وبعدين [[git push]] |
| ٢ | عندك ملفات متعدّلة ومش محفوظة، والـ rebase محتاج مكان نضيف | commit، أو [[git pull --rebase --autostash]] |
| ٣ | الطرفين اتفرّعوا، ومش قايل لـ Git يدمج ولا يعمل rebase | [[git config --global pull.rebase true]] (أو [[false]]) |
| ٤ | تعديلاتك اللي كانت متشالة رجعت مكانها | ولا حاجة، ده نجاح |

الغلطة الشائعة في الأول: [[git push --force]]. بيعدّي، وبيمسح commits زميلك من السيرفر.` },
            { lvl: 'تطبيق', t: R`قيس الفرق برقم: اكتب سكربت [[rounds.sh]] بياخد [[merge]] أو [[rebase]]، ويمثّل ٣ أيام انت ومنى بتشتغلوا فيهم على main: كل يوم كل واحد يعمل commit، هي ترفع الأول، وانت تعمل pull بالطريقة اللي اتبعتت وترفع. وفي الآخر يطبع الـ graph وعدد الـ commits وكام merge فيهم.`, done: R`نفس الشغل بالظبط طلع ١٠ commits في طريقة و ٧ في التانية.`, sol: R`~~~bash rounds.sh
# sh rounds.sh merge|rebase : تلات أيام، وكل يوم انت ومنى كل واحد commit
how=$1; rm -rf "lab-$how"; mkdir "lab-$how"; cd "lab-$how"
git init -q --bare -b main origin.git
git clone -q origin.git me 2> /dev/null; git clone -q origin.git mona 2> /dev/null
(cd me; echo 0 > me.txt; git add .; git commit -qm init; git push -q origin main); git -C mona pull -q
for day in 1 2 3; do
  (cd mona; git pull -q; echo $day > mona.txt; git add .; git commit -qm "mona $day"; git push -q)
  (cd me; echo $day > me.txt; git commit -qam "me $day"
   if [ $how = rebase ]; then git pull -q --rebase; else git pull -q --no-rebase --no-edit; fi; git push -q)
done
cd me; git log --graph --oneline --format=%s
echo "commits: $(git rev-list --count HEAD)، منهم merge: $(git rev-list --count --merges HEAD)"
~~~

~~~text sh rounds.sh merge (آخره)
*   Merge branch 'main' of ~/lab/lab-merge/origin
|\
| * mona 1
* | me 1
|/
* init
commits: 10، منهم merge: 3
~~~

~~~text sh rounds.sh rebase
* me 3
* mona 3
* me 2
* mona 2
* me 1
* mona 1
* init
commits: 7، منهم merge: 0
~~~

٣ merge commits مفيش في ولا واحد فيهم شغل. في فريق من ٥ بيعملوا pull كل كام ساعة، الرقم ده بيبقى بالعشرات في الأسبوع.

- الأقواس [[( ... )]] بتفتح shell فرعي، فالـ [[cd]] جواها مبيأثرش على اللي بعدها.
- [[rev-list --count --merges]]: عدّ الـ commits اللي ليها أبوين بس.
- **خدعة القياس:** كل واحد بيعدّل في ملف بتاعه، فمفيش تعارض. لو الاتنين على نفس السطر، الطريقتين هيقفوا نفس العدد.` },
            { lvl: 'تطبيق', t: R`حالة: [[conf]] عندك فيه تعديل على الـ port مش محفوظ، ومنى رفعت تعديل على **نفس السطر**. شغّل [[git pull --rebase --autostash]]. هيقولك رسالة طويلة: شغلك ضاع ولا لأ؟ كمّل لحد ما [[git status -s]] يبقى [[ M conf]] بس، و [[git stash list]] فاضي.`, done: R`الملف فيه الـ port بتاعك، ومفيش stash متنسي، وعارف إن اللي وقف مش الـ pull.`, sol: R`~~~text git pull --rebase --autostash (آخره)
Your local changes are stashed, however applying them
resulted in conflicts.  You can either resolve the conflicts
and then discard the stash with "git stash drop", or, if you
do not want to resolve them now, run "git reset --hard" and
apply the local changes later by running "git stash pop".
~~~

~~~text git status -s ثم git stash list ثم cat conf
UU conf
stash@{0}: autostash
<<<<<<< Updated upstream
port = 4000
=======
port = 9999
>>>>>>> Stashed changes
name = shop
~~~

(في Git أقدم زي 2.43 الكلام أقصر: [[Applying autostash resulted in conflicts. Your changes are safe in the stash.]]، ونفس المعنى.)

شغلك **مضاعش**: الـ pull نجح، واللي وقف هو إرجاع التعديل بعده. ونسخته لسه في الـ stash.

هنا [[Updated upstream]] هي اللي نزل، و [[Stashed changes]] بتاعك. صلّح الملف، وبعدين:

~~~bash
git restore --staged conf     # ده مش commit، فرجّعه متعدّل عادي
git stash drop                # النسخة الاحتياطية مبقاش ليها لازمة
~~~

~~~text git status -s بعدها
 M conf
~~~

الغلطة الشائعة: تنسى [[git stash drop]]. بعد شهر تلاقي ١٠ autostash ومش عارف أنهي مهم. والأسوأ: [[git stash pop]] تاني، فيرجع نفس التعارض.` },
            { lvl: 'تطبيق', t: R`دمجت [[feature/cart]] في main بـ [[--no-ff]] (عشان الـ merge commit يفضل شاهد على الميزة)، ولسه مرفعتش. منى رفعت commit. جرّب [[git pull --rebase]] وبص على الـ graph، وارجع، ولاقي الشكل اللي يحافظ على الـ merge commit.`, done: R`عندك الـ graph قبل، وبعد الطريقة الغلط، وبعد الصح، وبتقول في جملة إيه اللي اختفى.`, sol: R`~~~text قبل الـ pull
*   Merge feature/cart
|\
| * add cart test
| * add cart
|/
* init
~~~

~~~text بعد git pull --rebase
* add cart test
* add cart
* mona: docs
* init
~~~

الـ commits موجودة، بس [[Merge feature/cart]] راح: rebase العادي بياخد الـ commits اللي ليها أب واحد ويرصّهم في خط.

~~~text بعد git pull --rebase=merges
*   Merge feature/cart
|\
| * add cart test
| * add cart
|/
* mona: docs
* init
~~~

[[--rebase=merges]] بيعيد بناء شكل التفرّع نفسه فوق اللي نزل. وينفع إعداد دايم: [[git config pull.rebase merges]].

ارجع لأي نقطة قبل التجربة بـ tag مؤقت: [[git tag before]] الأول، وبعدها [[git reset --hard before]].

**في الشغل** المشكلة دي بتيجي من الدمج على جهازك. لو الدمج بيحصل من زرار الـ PR، مش هتقابلها.` },
            { lvl: 'تحدي', t: R`حالة: زميلتك حاطة [[pull.rebase true]] و [[git config pull.rebase]] بيقول [[true]]، ومع ذلك [[git pull]] على main بيعمل merge commit كل مرة. على فروع تانية بيشتغل صح. اعمل المشكلة (الإعداد اللي بيغلب اسمه [[branch.main.rebase]])، واكتب **ترتيب الفحص** اللي يوصّل للسبب من غير تخمين.`, done: R`أمر واحد طلّع السطر المسؤول والملف اللي فيه، وبعد ما شلته [[git pull]] عمل rebase.`, sol: R`**اعمل المشكلة** (على clone تجربة):

~~~bash
git config --global pull.rebase true
git config branch.main.rebase false
~~~

**ترتيب الفحص:**

1. الإعداد اللي الكل فاكره: [[git config pull.rebase]] طلع [[true]]. يبقى مش هو، أو فيه حاجة **أقوى** منه.
2. المشكلة على فرع واحد بس؟ يبقى دوّر على إعداد خاص بالفرع، مش بالجهاز.
3. بدل ما تخمّن اسمه، اطبع كل إعداد في اسمه [[rebase]] ومكانه:

~~~text git config --show-origin --show-scope --get-regexp rebase
global	file:~/.gitconfig	pull.rebase true
local	file:.git/config	branch.main.rebase false
~~~

السبب في السطر التاني: إعداد [[local]] للفرع [[main]]. و [[branch.NAME.rebase]] بيغلب [[pull.rebase]] حسب الـ docs، لأنه أخصّ منه. (بيتكتب ساعات لوحده من [[branch.autoSetupRebase]] أو من برنامج بواجهة.)

**الحل:**

~~~bash
git config --unset branch.main.rebase
git pull
~~~

~~~text الناتج، وبعده git log --graph
Successfully rebased and updated refs/heads/main.
* ali: a
* mona: docs
* init
~~~

**حل رفضته:** تكتب [[git pull --rebase]] بإيدك كل مرة. بيشتغل (الخيار في السطر بيغلب كله)، بس السبب لسه موجود وهيقع فيه أول مرة تنسى.

رجّع جهازك: [[git config --global --unset pull.rebase]] لو مش عايز الإعداد يفضل.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com GIT_EDITOR=true
git init -q --bare -b main origin.git; git clone -q origin.git a 2> /dev/null; (cd a; git switch -q -c main 2> /dev/null; echo 1 > x; git add .; git commit -qm one; git push -q -u origin main)
git clone -q origin.git b; (cd a; echo 2 > x; git commit -qam "a: two"; git push -q)
cd b; echo y > y; git add .; git commit -qm "b: add y"
git push 2>&1 | grep -o 'fetch first'
echo edit >> y; git -c rebase.autoStash=false pull --rebase 2>&1 | grep -o 'You have unstaged changes'
git pull -q --rebase --autostash; echo "merges: $(git rev-list --count --merges HEAD), dirty: $(git status --porcelain | wc -l | tr -d ' ')"
git push -q && echo pushed
git config branch.main.rebase false; git -c pull.rebase=true config --get-regexp 'rebase$'`, expect: [R`fetch first`, R`You have unstaged changes`, R`merges: 0, dirty: 1`, R`pushed`, R`branch.main.rebase false`] },
          ],
        },
        {
          cmd: "تحديث PR قديم",
          title: "الـ PR بقاله أسبوعين و main اتقدمت",
          desc: R`GitHub بيقولك «This branch is out-of-date» أو «has conflicts». عندك طريقتين:

[[git merge origin/main]] جوه الـ branch: آمن، مفيش force push، والمراجع مش بيتلخبط. بس بيضيف merge commit.

[[git rebase origin/main]]: تاريخ نضيف، بس الـ commits بتتغير أرقامها فلازم [[--force-with-lease]]، وأي حد نزّل الـ branch دي هيتلخبط. لو الـ PR هيتعمله squash في الآخر، merge كفاية.`,
          example: R`git fetch origin
# الطريقة ١: merge (آمنة، من غير force)
git switch feature/login
git merge origin/main
git push
# الطريقة ٢: rebase (تاريخ نضيف، وبعده force)
git rebase origin/main
git push --force-with-lease`,
          try: "اعمل PR على repo التجربة، وبعدين اعمل commit على main يلمس نفس الملف، وحدّث الـ PR مرة بـ merge. وبعدين افتح PR تاني وحدّثه بـ rebase، وقارن صفحة الـ commits في الاتنين.",
          flag: "danger",
          deep: {
            why: "الـ PR مش هيتدمج وهو out-of-date أو فيه conflicts (لو الـ repo عامل قاعدة «Require branches to be up to date»). و الـ CI لازم يتشغّل على الكود مع آخر main، مش مع main من أسبوعين، عشان تتأكد إن الاتنين شغالين مع بعض.",
            how: R`[[git fetch origin]] الأول، والمقارنة بـ [[origin/main]] مش بـ main بتاعك (اللي ممكن يكون قديم). كده مش محتاج تروح main وتعمل pull وترجع.

merge: بيعمل commit واحد فيه تعديلات main، والـ commits بتاعتك زي ما هي بنفس أرقامها. تعليقات المراجعة على الـ commits بتفضل في مكانها، و push عادي. ولو الـ PR هيتعمله squash merge، الـ merge commit ده هيختفي في الآخر أصلًا.

rebase: كل commit بتاعك بيتعاد فوق آخر main، فالتاريخ خط مستقيم. بس GitHub عنده النسخة القديمة، و push عادي هيترفض. [[--force-with-lease]] بيرفع غصب بشرط إن origin لسه زي آخر مرة شفته، فلو زميلك رفع حاجة على الـ branch في النص، هيرفض بدل ما يمسحها.

وفي GitHub زرار «Update branch» على صفحة الـ PR بيعمل الـ merge ده من الموقع، وبعض الـ repos بتظهر معاه اختيار rebase. بعدها لازم [[git pull]] على جهازك قبل ما تكمّل.

قاعدة عملية: الـ branch بتاعتك لوحدك ومحدش راجعها لسه: rebase براحتك. حد تاني شغال عليها أو المراجعة شغالة: merge.`,
            when: "كل ما GitHub يقول out-of-date أو conflicts، وقبل ما تطلب مراجعة تانية. وكل ما تحدّث بدري، الـ conflicts تبقى أصغر.",
            mistakes: R`[[git rebase main]] بدل [[origin/main]] وانت عمرك ما عملت pull على main، فتعمل rebase على نسخة قديمة وتستغرب إن GitHub لسه بيقول out-of-date. و [[--force]] بدل [[--force-with-lease]]. و rebase على branch زميلك نزّلها، فيعمل pull ويلاقي نفس الـ commits مرتين بأرقام مختلفة. وفي الانترفيو: «merge ولا rebase؟» الإجابة الكويسة مش واحد منهم، هي القاعدة: rebase للي محدش شافه، و merge لأي حاجة متشاركة، ووضّح إن التمن في rebase هو force push.`
          },
          teach: R`## الأول: الـ PR هو الـ branch بتاعتك على GitHub

الـ PR مش حاجة منفصلة: هو صفحة بتعرض الفرق بين branch بتاعتك (هنا [[feature/login]]) و main. فـ «تحديث الـ PR» معناه إنك تجيب آخر main جوه الـ branch بتاعتك، وترفع الـ branch تاني. والدرس فيه طريقتين لنفس الهدف.

اتشغّل في Git Bash على ويندوز (Git 2.56) مع remote تجريبي (bare repo على نفس الجهاز) مكان GitHub، و clone اسمه [[team]] (زميلك) و clone اسمه [[me]] (انت). انت رفعت [[feature/login]] فيها commit [[add login]]، وبعدها زميلك رفع على main commit اسمه [[main: update app]]. صفحة الـ PR على GitHub نفسها متجرّبتش هنا، والكلام عنها من GitHub Docs.

---

## ١. [[git fetch origin]]

[[fetch]] بينزّل الـ commits الجديدة من [[origin]] (اسم الـ remote) **من غير ما يلمس ملفاتك ولا الـ branches بتاعتك**. هو بيحدّث بس النسخ اللي اسمها [[origin/...]]:

~~~text الناتج
From .../origin
   b6f3d8f..3be021a  main       -> origin/main
~~~

[[origin/main]] اتحرّك من [[b6f3d8f]] لـ [[3be021a]]. و [[main]] بتاعك على جهازك لسه قديم، وده ليه الدرس بيستخدم [[origin/main]] في كل حاجة بعد كده: هو آخر حاجة على GitHub، من غير ما تروح main وتعمل pull وترجع.

---

## الطريقة ١: merge

### ٢. [[git switch feature/login]]

~~~text الناتج
Already on 'feature/login'
Your branch is up to date with 'origin/feature/login'.
~~~

احنا كنا عليها أصلًا. [[up to date with 'origin/feature/login']] يعني اللي على جهازك هو نفس اللي على الـ PR.

### ٣. [[git merge origin/main]]

~~~text الناتج
Merge made by the 'ort' strategy.
 app.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

- [[Merge made]]: اتعمل merge commit.
- [['ort' strategy]]: اسم الطريقة اللي Git بيدمج بيها (الافتراضية في Git الجديد)، مش محتاج تعمل فيها حاجة.
- [[app.txt | 2 +-]]: الملف اللي جه من main، سطر اتشال وسطر اتضاف.

ممكن يفتح المحرر برسالة جاهزة، احفظ واقفل. ولو main لمست نفس سطورك هيطلع conflict عادي: صلّح، و [[git add]]، و [[git commit]].

### ٤. [[git push]]

~~~text الناتج
   8e15289..caa9551  feature/login -> feature/login
~~~

push عادي، من غير force:

~~~text git log --oneline --graph
*   caa9551 Merge remote-tracking branch 'origin/main' into feature/login
|\
| * 3be021a main: update app
* | 8e15289 add login
|/
* b6f3d8f init
~~~

[[add login]] بنفس رقمه القديم [[8e15289]]، وفوقه merge commit. ده اللي هيظهر في صفحة الـ PR كـ commit جديد، وتعليقات المراجعة على commits بتاعتك بتفضل في مكانها.

---

## الطريقة ٢: rebase

جهّزنا نفس الحالة من الأول.

### ٥. [[git rebase origin/main]]

~~~text الناتج
Successfully rebased and updated refs/heads/feature/login.
~~~

~~~text git log --oneline --graph
* 5c7f6f6 add login
* 4a9d1ce main: update app
* 2297cab init
~~~

خط مستقيم، ومفيش merge commit، بس [[add login]] بقى رقمه **جديد** ([[5c7f6f6]] بدل [[6c1cb48]]). فالـ remote عنده نسخة انت مبقتش عندك.

### push العادي بيترفض

~~~text git push
 ! [rejected]        feature/login -> feature/login (non-fast-forward)
hint: Updates were rejected because the tip of your current branch is behind
hint: its remote counterpart.
~~~

[[non-fast-forward]]: الـ remote فيه commit ([[6c1cb48]]) مش في تاريخك، فـ Git مش هيكتب فوقه من غير ما تقول صراحة.

### ٦. [[git push --force-with-lease]]

~~~text الناتج
 + 6c1cb48...5c7f6f6 feature/login -> feature/login (forced update)
~~~

[[+]] و [[forced update]]: اتكتب فوق اللي على الـ remote. وصفحة الـ PR بتكتب سطر زي «force-pushed the feature/login branch from 6c1cb48 to 5c7f6f6».

### الـ lease بيحميك إزاي؟

[[--force-with-lease]] بيقول: «اكتب فوق الـ remote **بشرط** إنه لسه عند آخر رقم شفته في [[origin/feature/login]]». جرّبنا: بعد آخر fetch بتاعنا، زميلنا رفع commit اسمه [[teammate fix]] على نفس الـ branch، وبعدين احنا عملنا rebase و force-with-lease:

~~~text الناتج
 ! [rejected]        feature/login -> feature/login (stale info)
~~~

[[stale info]] يعني «معلوماتك قديمة»: الـ remote اتغير من ساعة ما شفته. لو كنا كتبنا [[--force]] كان [[teammate fix]] اتمسح من غير ما حد ياخد باله. الحل: [[git fetch]]، وبص على اللي نزل، وبعدين قرر.

---

## زرار «Update branch» على GitHub

من GitHub Docs: لو الـ repo مفعّل الخاصية دي، صفحة الـ PR بتعرض زرار «Update branch» لما الـ branch تبقى out-of-date. بيعمل نفس الطريقة ١ (merge) على السيرفر، وفي سهم جنبه ممكن يكون فيه «Update with rebase». بعدها الـ branch على GitHub بقت قدام اللي عندك، فاعمل [[git pull]] قبل ما تكمّل شغل.

---

## الخلاصة

| | merge | rebase |
|---|---|---|
| الأمر | [[git merge origin/main]] | [[git rebase origin/main]] |
| أرقام commits بتاعتك | زي ما هي | جديدة |
| merge commit | آه | لأ |
| الـ push | عادي | [[--force-with-lease]] |
| مناسب لـ | branch حد تاني شغال عليها أو المراجعة شغالة | branch لوحدك |

- دايمًا [[git fetch origin]] الأول، وقارن بـ [[origin/main]] مش [[main]].
- الأوامر نفسها في PowerShell و CMD والماك.`,
          lines: [
            "نزّل آخر حاجة من GitHub من غير ما تلمس ملفاتك.",
            "روح للـ branch بتاعة الـ PR.",
            "ادمج آخر main اللي على GitHub جواها.",
            "ارفع عادي، والـ PR يتحدّث.",
            "أو بدل الـ merge: حط commits بتاعتك فوق آخر main.",
            "ارفع غصب، بس لو محدش رفع حاجة على الـ branch في النص."
          ],
          sol: R`بعد الـ merge: صفحة الـ PR بتعرض commit جديد اسمه [[Merge remote-tracking branch 'origin/main' into feature/login]]، والـ commits القديمة بنفس أرقامها، وتعليقات المراجعة في مكانها، والتحذير out-of-date اختفى.

بعد الـ rebase: [[git push]] العادي بيترفض بـ [[! [rejected] ... (non-fast-forward)]]، و [[--force-with-lease]] بيعدّي. صفحة الـ PR بتقول «force-pushed the feature/login branch from a1b2c3d to e4f5a6b»، والـ commits بأرقام جديدة، ومفيش merge commit.

لو [[--force-with-lease]] رفض بـ [[stale info]]: حد رفع على الـ branch بعد آخر fetch. اعمل [[git fetch]] وبص على اللي نزل قبل ما تقرر.`,
          ref: [
            { t: "GitHub Docs: Keeping your pull request in sync with the base branch", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/keeping-your-pull-request-in-sync-with-the-base-branch" },
            { t: "git docs: git-push (--force-with-lease)", url: "https://git-scm.com/docs/git-push" },
            { t: "Pro Git: The Perils of Rebasing", url: "https://git-scm.com/book/en/v2/Git-Branching-Rebasing" },
          ],
          pre: ["git/git merge", "git/git rebase", "git/gh pr", { to: "git/git push --delete و src:dst و push.default", why: R`[[--force-with-lease]] بالتفصيل` }],
          practice: [
            { lvl: 'سريع', t: R`merge ولا rebase؟ وليه في كلمتين:

1. فرعك من امبارح، ومحدش فتحه غيرك.
2. منى عملت commit على نفس الفرع الصبح.
3. المراجع كاتب ١٢ تعليق على سطور في الـ PR.
4. الفريق بيدمج كل PR بـ squash.
5. فرعك فيه ٦ commits على نفس السطر، والتحديث هيقف في تعارض.`, done: R`جاوبت الخمسة، وسبب كل واحدة مش «عشان التاريخ أنضف» بس.`, sol: R`1. **rebase:** محدش عنده نسخة من الـ commits، فتغيير أرقامها مش هيأذي حد.
2. **merge:** لو عملت rebase و force، الفرع عند منى هيبقى مختلف عن السيرفر، وهتلاقي commits مكررة.
3. **merge:** الـ commits بتفضل بأرقامها، فالمراجع يشوف «اللي اتغيّر من آخر مراجعة» صح.
4. **merge:** الـ merge commit هيختفي مع الـ squash أصلًا، فمفيش مكسب من rebase يستاهل force.
5. **merge** (وقفة واحدة على النتيجة الأخيرة)، أو لمّ الـ ٦ في واحد الأول وبعدين rebase.

السؤال الصح مش «أنهي أنضف؟»، السؤال «حد غيري شاف الـ commits دي؟».` },
            { lvl: 'تطبيق', t: R`قبل ما تحدّث، اعرف الموقف من غير ما تلمس ملفاتك: (١) الـ PR ورا main بكام، وقدامها بكام؟ (٢) التحديث هيعمل تعارض؟ وفي أنهي ملفات؟ جرّبها على فرع نضيف، وعلى فرع عدّل نفس سطر main.`, done: R`رقمين من أمر واحد، وإجابة «فيه تعارض» من رقم الخروج، و [[git status -s]] فاضي طول الوقت.`, sol: R`~~~bash
git fetch
git rev-list --left-right --count origin/main...HEAD
git merge-tree --write-tree --name-only origin/main HEAD; echo "exit=$?"
~~~

~~~text الأول: ورا بـ 2، وقدام بـ 2
2	2
~~~

الشمال ([[origin/main]]) اللي ناقصك، واليمين ([[HEAD]]) شغلك. النقط **تلاتة**: اللي عند كل واحد ومش عند التاني.

~~~text merge-tree على فرع نضيف
58c15643f97826b54db6b93eb346881d2657d9ce
exit=0
~~~

~~~text وبعد ما الفرع عدّل نفس سطر app.js
bbacf66eb8731845c62a76e3c34194d5033fe323
app.js

Auto-merging app.js
CONFLICT (content): Merge conflict in app.js
exit=1
~~~

[[merge-tree --write-tree]] بيعمل الدمج في الذاكرة (محتاج Git 2.38 أو أحدث): أول سطر رقم النتيجة، وبعده الملفات اللي فيها تعارض. ورقم الخروج [[0]] نضيف و [[1]] تعارض، فينفع في سكربت.

الغلطة الشائعة: تنسى [[git fetch]]. كل الأرقام دي عن [[origin/main]] اللي عندك، لو قديمة الإجابة قديمة.` },
            { lvl: 'تطبيق', t: R`صلّح: زميلك عمل [[git rebase main]] وطلعله [[Current branch feature/login is up to date]]، ومع ذلك GitHub بيقول [[This branch is out-of-date]]. اعمل الموقف، واثبت السبب بأمر، وحلّه من غير ما تروح main.`, done: R`[[git rev-list --left-right --count origin/main...HEAD]] كان [[2 2]] وبقى [[0 2]].`, sol: R`~~~text git rebase main ثم العدّ ثم آخر commit في main وفي origin/main
Current branch feature/login is up to date.
2	2
10b1311 init
58b4b73 app v2
~~~

السبب في آخر سطرين: [[main]] بتاعه واقفة عند [[init]]، و [[origin/main]] سبقتها. هو عمل rebase على نسخة قديمة، فـ Git قاله بصدق «مفيش جديد».

~~~bash
git fetch
git rebase origin/main
~~~

~~~text الناتج، وبعده العدّ
Successfully rebased and updated refs/heads/feature/login.
0	2
~~~

**عشان متتكررش:** على فروع الشغل اكتب [[origin/main]] دايمًا. [[main]] المحلية مجرد نسخة بتتحرك لما تعملها pull.` },
            { lvl: 'تطبيق', t: R`عملت rebase لفرع الـ PR، و [[git push --force-with-lease]] رفض بـ [[stale info]]: منى رفعت [[fix login]] على الفرع. وصّل للنتيجة دي: شغلك فوق آخر main، و commit منى فوقه وباسمها، والسيرفر محدّث.`, done: R`[[git log --format='%an: %s']] على الفرع فيه commit منى باسمها، ومفيش commit متكرر.`, sol: R`**١. هات الجديد وبص عليه:**

~~~text git fetch ثم git log HEAD..origin/feature/login ثم git cherry -v HEAD origin/feature/login
5bd7e12 Mona mona: fix login
04f0881 Ali test login
7ae22a2 Ali add login
- 7ae22a2e8f78eb5f9d5dbdeb216ea9bee40c92cb add login
- 04f088111e2caf55940041ba3abd2ce8f66448b8 test login
+ 5bd7e12695d695ad98dd1aed044a9205eb861929 mona: fix login
~~~

الـ log بيقول ٣، بس اتنين منهم بتوعك القدام قبل الـ rebase. [[git cherry]] بيفرّق: [[-]] عندك خلاص، و [[+]] الجديد فعلًا. commit واحد بس.

**٢. خده وارفع:**

~~~bash
git cherry-pick origin/feature/login     # آخر commit على الفرع = بتاع منى
git push --force-with-lease
~~~

~~~text git log --format='%an: %s'
Mona: mona: fix login
Ali: test login
Ali: add login
Mona: app v2
~~~

[[cherry-pick]] بيحافظ على اسم منى كصاحبة الـ commit.

**حلول مرفوضة:** [[--force]] كان هيمسح شغلها. و [[git pull]] كان هيعمل merge بين فرعك الجديد والقديم، فكل commit ليك يظهر مرتين.

وبعدها قول لمنى تعمل: [[git fetch && git reset --hard origin/feature/login]] (لو معندهاش حاجة مترفعتش).` },
            { lvl: 'تحدي', t: R`main غيّرت اسم الدالة [[total]] لـ [[cartTotal]] في كل الملفات. الـ PR بتاعك فيه ملف **جديد** [[invoice.js]] بيستورد [[total]]. اعمل المشروع باختباراته ([[node --test]])، وحدّث الـ PR بـ merge. هيعدّي من غير تعارض. اثبت إن «مفيش تعارض» مش معناها «شغال»، وصلّح.`, done: R`الاختبارات كانت ٢ ناجحين قبل التحديث، ووقعت بعده، ورجعت ٢ ناجحين بعد commit تصليح في الـ PR.`, sol: R`~~~bash
mkdir sem && cd sem && git init -b main
echo '{ "name": "shop", "type": "module" }' > package.json
echo 'export const total = items => items.reduce((s, i) => s + i.price, 0);' > cart.js
cat > cart.test.js <<'EOF'
import { test } from 'node:test'; import assert from 'node:assert'; import { total } from './cart.js';
test('total', () => assert.equal(total([{ price: 5 }]), 5));
EOF
git add . && git commit -m init

git switch -c feature/invoice
cat > invoice.js <<'EOF'
import { total } from './cart.js';
export const invoice = items => 'Total: ' + total(items);
EOF
cat > invoice.test.js <<'EOF'
import { test } from 'node:test'; import assert from 'node:assert'; import { invoice } from './invoice.js';
test('invoice', () => assert.equal(invoice([{ price: 5 }]), 'Total: 5'));
EOF
git add . && git commit -m "add invoice"

git switch main                # هنا غيّر total لـ cartTotal في cart.js و cart.test.js من المحرر
git commit -am "rename total to cartTotal"
git switch feature/invoice && git merge main && node --test
~~~

~~~text الـ merge
Merge made by the 'ort' strategy.
 cart.js      | 2 +-
 cart.test.js | 4 ++--
 2 files changed, 3 insertions(+), 3 deletions(-)
~~~

~~~text node --test بعده
SyntaxError: The requested module './cart.js' does not provide an export named 'total'
ℹ fail 1
ℹ pass 1
~~~

Git بيقارن **سطور**، ومفيش سطر الاتنين لمسوه: main عدّلت ملفات قديمة، وانت زوّدت ملف. التعارض في المعنى، ومحدش بيشوفه غير اللي بيشغّل الكود.

**التصليح:** commit في الـ PR نفسه:

~~~bash
# في invoice.js: cartTotal بدل total في السطرين
git commit -am "use cartTotal after the rename"
node --test
~~~

~~~text الناتج
ℹ pass 2
ℹ fail 0
~~~

ده السبب الحقيقي لقاعدة «Require branches to be up to date» على GitHub: الـ CI بتاع الـ PR كان أخضر على main القديمة، ولو اندمج كده main نفسها كانت هتقع.

**العادة:** بعد أي تحديث شغّل الاختبارات قبل الـ push، حتى لو Git مقالش كلمة.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com GIT_EDITOR=true
git init -q --bare -b main origin.git; git clone -q origin.git me 2> /dev/null; (cd me; git switch -q -c main 2> /dev/null; echo 1 > app; git add .; git commit -qm init; git push -q -u origin main)
git clone -q origin.git mona; cd me; git switch -q -c feature/login; echo l > login; git add .; git commit -qm "add login"; git push -q -u origin feature/login
(cd ../mona; echo 2 > app; git commit -qam "app v2"; git push -q)
git fetch -q; git rebase main 2>&1 | grep -o 'is up to date'; echo "behind: $(git rev-list --count HEAD..origin/main)"
git rebase -q origin/main; echo "behind: $(git rev-list --count HEAD..origin/main)"
git push 2>&1 | grep -o 'non-fast-forward'
(cd ../mona; git fetch -q; git switch -q feature/login; echo fix > login; git commit -qam "mona: fix"; git push -q)
git push --force-with-lease 2>&1 | grep -o 'stale info'
git fetch -q; git cherry -v HEAD origin/feature/login | grep '^+' | cut -d' ' -f3-
git cherry-pick origin/feature/login > /dev/null; git push -q --force-with-lease && echo pushed`, expect: [R`is up to date`, R`behind: 1`, R`behind: 0`, R`non-fast-forward`, R`stale info`, R`mona: fix`, R`pushed`] },
          ],
        },
        {
          cmd: "git rerere",
          title: "حل الـ conflict مرة واحدة بس",
          desc: R`rerere يعني reuse recorded resolution. لما تفعّله، Git بيسجّل كل conflict وحليته. ولو نفس الـ conflict رجع تاني (rebase بعد merge، أو rebase على main كل يوم لـ branch طويلة)، بيطبّق نفس الحل لوحده.

[[rerere.autoUpdate true]] بيعمل add للملف كمان، فانت بتراجع بس وتعمل [[--continue]].`,
          example: R`git config --global rerere.enabled true
git config --global rerere.autoUpdate true
git merge main
git add app.txt
git commit
git reset --hard HEAD~1
git rebase main
git diff --staged
git rebase --continue
git rerere forget app.txt`,
          try: "فعّل rerere، واعمل conflict وحلّه في merge، وبعدين الغي الـ merge واعمل rebase على نفس الحاجة، وشوف Git حلّه لوحده.",
          deep: {
            why: R`branch طويلة بتعمل عليها rebase على main كل يومين، ونفس الـ conflict بيرجع كل مرة لأن كل rebase بيعيد تطبيق نفس الـ commits. أو جرّبت merge عشان تشوف الـ conflicts، وقررت تعمل rebase بدله، فتحل كل حاجة من الأول.`,
            how: R`لما conflict يحصل و rerere مفعّل، Git بيحفظ شكل التعارض (preimage) في [[.git/rr-cache]]، ويطبع [[Recorded preimage]]. ولما تحلّه وتعمل commit، بيحفظ الحل ويطبع [[Recorded resolution]].

المرة الجاية اللي نفس التعارض بالظبط يظهر، بيطبع [[Resolved 'app.txt' using previous resolution]] ويكتب الحل في الملف. من غير autoUpdate الملف لسه unmerged في status لحد ما تعمل add. ومع autoUpdate بيطبع [[Staged 'app.txt' using previous resolution]].

الـ rebase أو الـ merge لسه بيوقف، مش بيكمّل لوحده. دي فرصتك تراجع بـ [[git diff --staged]] إن الحل القديم لسه صح.

ولو سجّلت حل غلط، [[git rerere forget file]] وانت في نص الـ conflict بيمسحه، وترجع تحل من جديد. والتسجيلات على جهازك بس، وبتتمسح لوحدها بعد فترة.`,
            when: "مفيش سبب ميبقاش مفعّل على جهازك. بيفرق جدًا في branches طويلة، و «اختبر merge وارجع».",
            mistakes: R`تعتمد عليه من غير ما تراجع: التعارض ممكن يبقى نفس الشكل، بس الكود حواليه اتغير والحل القديم مبقاش صح. و [[--continue]] على طول بعد «Staged using previous resolution» من غير تست. وتفتكره بيحل conflicts جديدة: هو بيكرر حل انت عملته قبل كده بس.`
          },
          teach: R`## الأول: rerere بيفتكر الحل

[[rerere]] اختصار **re**use **re**corded **re**solution، يعني «استخدم الحل اللي اتسجّل قبل كده». لما يكون مفعّل، كل conflict بتحلّه Git بيحفظ حاجتين: شكل التعارض، والشكل اللي انت حليته بيه. ولو نفس التعارض ظهر تاني، بيكتب الحل لوحده.

اتشغّل في Git Bash على ويندوز (Git 2.56) بنفس خطوات الـ solCode: [[app.txt]] فيه [[color = "blue"]]، و branch اسمها [[feature]] غيّرته لـ [[red]]، و main غيّرته لـ [[green]]. وبدل [[--global]] فعّلنا الإعدادين على الـ repo التجريبي بس ([[git config]] من غير [[--global]])، عشان منغيّرش إعدادات الجهاز.

---

## ١. [[git config --global rerere.enabled true]]

[[rerere.enabled]] بيشغّل التسجيل. والأمر مش بيطبع حاجة. تتأكد بـ:

~~~bash
git config rerere.enabled
~~~

~~~text الناتج
true
~~~

## ٢. [[git config --global rerere.autoUpdate true]]

من غيره، rerere بيكتب الحل في الملف بس، والملف بيفضل «فيه تعارض» لحد ما تعمل [[git add]]. معاه بيعمل الـ add كمان.

## ٣. [[git merge main]] (وانت على feature)

~~~text الناتج
Auto-merging app.txt
CONFLICT (content): Merge conflict in app.txt
Recorded preimage for 'app.txt'
Automatic merge failed; fix conflicts and then commit the result.
~~~

conflict عادي، بس فيه سطر جديد: [[Recorded preimage]]. الـ **preimage** (الصورة اللي قبل) هي شكل التعارض نفسه:

~~~text app.txt
<<<<<<< HEAD
color = "red"
=======
color = "green"
>>>>>>> main
~~~

## ٤. [[git add app.txt]]

حلّينا التعارض بلون تالت، [[teal]]، ومسحنا العلامات:

~~~bash
echo 'color = "teal"' > app.txt
git add app.txt
~~~

## ٥. [[git commit]]

~~~text الناتج
Recorded resolution for 'app.txt'.
[feature b6d12b1] merge main
~~~

[[Recorded resolution]]: الحل اتسجّل (اسمه **postimage**، الصورة اللي بعد). والتسجيل بيحصل وقت الـ commit، مش وقت الـ add. والاتنين متخزنين في فولدر جوه [[.git]]:

~~~bash
ls .git/rr-cache/*
~~~

~~~text الناتج
postimage
preimage
~~~

فولدر لكل تعارض، واسمه رقم طويل محسوب من شكل التعارض، وجواه الملفين.

## ٦. [[git reset --hard HEAD~1]]

غيّرنا رأينا وعايزين rebase بدل merge، فشلنا الـ merge commit:

~~~text الناتج
HEAD is now at acecc22 red
~~~

## ٧. [[git rebase main]]

نفس التعارض بالظبط هيرجع، لأن commit [[red]] هيتطبّق على [[green]]:

~~~text الناتج
CONFLICT (content): Merge conflict in app.txt
error: could not apply acecc22... red
hint: ...
Staged 'app.txt' using previous resolution.
Could not apply acecc22... # red
~~~

(قصّرنا سطور الـ hint.) السطر المهم: [[Staged 'app.txt' using previous resolution]]. rerere لقى نفس التعارض، فكتب الحل القديم **وعمل add** (بسبب autoUpdate). جرّبنا من غير autoUpdate: طبع [[Resolved 'app.txt' using previous resolution]]، والحل اتكتب في الملف، بس [[git status -s]] لسه بيقول [[UU app.txt]] لحد ما تعمل [[git add]] بنفسك.

~~~bash
cat app.txt
git status -s
~~~

~~~text الناتج
color = "teal"
M  app.txt
~~~

مفيش علامات، والملف متجهز ([[M]] في العمود الأول).

> لاحظ إن في الـ merge كان [[red]] فوق، وفي الـ rebase [[green]] هو اللي فوق (درس ours و theirs). rerere بيتعرّف على التعارض حتى لو الطرفين اتبدّلوا.

## ٨. [[git diff --staged]]

[[--staged]] يعني قارن منطقة التحضير بالـ HEAD، يعني «إيه اللي هيدخل في الـ commit؟»:

~~~text الناتج
@@ -1 +1 @@
-color = "green"
+color = "teal"
~~~

HEAD هنا main ([[green]])، والحل [[teal]]. ده وقتك تتأكد إن الحل القديم لسه صح مع الكود الجديد. **الـ rebase وقف ومكمّلش لوحده**، وده مقصود.

## ٩. [[git rebase --continue]]

~~~text الناتج
[detached HEAD 029194e] red
 1 file changed, 1 insertion(+), 1 deletion(-)
Successfully rebased and updated refs/heads/feature.
~~~

## ١٠. [[git rerere forget app.txt]]

لو الحل المسجّل غلط. بتكتبه **وانت في نص الـ conflict** (قبل [[--continue]]):

~~~text الناتج
Updated preimage for 'app.txt'
Forgot resolution for 'app.txt'
~~~

ده بيمسح الحل المتسجّل بس، والملف لسه فيه [[teal]] ومتجهز. عشان ترجّع العلامات وتحل من جديد:

~~~bash
git checkout -m app.txt
~~~

~~~text الناتج
Recreated 1 merge conflict
~~~

[[-m]] من merge: «رجّع الملف لشكل التعارض». وبعد ما تحل وتكمّل، الحل الجديد هو اللي هيتسجّل.

## ١١. [[git rerere status]] و [[git rerere diff]]: وانت واقف في النص

الأمرين دول للمتابعة بس، مبيغيّروش حاجة. بيشتغلوا وقت الـ conflict، من أول ما يحصل لحد الـ commit.

| الأمر | بيجاوب على | بيطبع إيه |
|---|---|---|
| [[git rerere status]] | أنهي ملفات rerere هيسجّل حلها؟ | اسم كل ملف في سطر |
| [[git rerere diff]] | لو سجّلت دلوقتي، الحل هيبقى إيه؟ | الفرق بين شكل التعارض واللي في الملف حاليًا |
| [[git rerere remaining]] | أنهي ملفات لسه محتاجاني؟ | الملفات اللي لسه ماتعملهاش add |

بعد ما كتبنا [[teal]] في الملف، وقبل الـ add:

~~~text git rerere status
app.txt
~~~

~~~text git rerere diff
--- a/app.txt
+++ b/app.txt
@@ -1,6 +1,2 @@
 title = "Shop"
-<<<<<<<
-color = "green"
-=======
-color = "red"
->>>>>>>
+color = "teal"
~~~

سطور [[-]] هي التعارض، وسطر [[+]] هو الحل اللي هيتسجّل. لو شفت في [[+]] حاجة كتبتها بالغلط، ده وقت تصلّحها، قبل ما تتسجّل وتتكرر لوحدها. لاحظ إن العلامات من غير أسامي فروع، وترتيب اللونين ثابت: عشان كده rerere بيعرف التعارض نفسه من merge أو من rebase.

وبعد الـ commit الأمرين بيطبعوا ولا حاجة: مفيش حاجة واقفة.

---

## الخلاصة

| السطر اللي هتشوفه | معناه |
|---|---|
| [[Recorded preimage]] | اتسجّل شكل تعارض جديد |
| [[Recorded resolution]] | اتسجّل الحل (مع الـ commit) |
| [[Resolved ... using previous resolution]] | الحل القديم اتكتب في الملف |
| [[Staged ... using previous resolution]] | واتعمله add كمان (autoUpdate) |

- rerere بيكرر حل انت عملته، مش بيحل تعارض جديد.
- دايمًا راجع بـ [[git diff --staged]] قبل [[--continue]].
- الأوامر نفسها في كل الشيلات. والـ solCode فيه [[sed -i]] و [[GIT_EDITOR=true]] بتوع bash: في PowerShell عدّل الملف من المحرر، واكتب [[git -c core.editor=true rebase --continue]].`,
          lines: [
            "من دلوقتي Git يسجّل كل conflict وحليته، في كل ريبوهات الجهاز.",
            "ولما يطبّق حل قديم، يعمله add كمان.",
            "merge يعمل conflict، و rerere يسجّل شكله.",
            "بعد ما تحلّه: add.",
            "commit، و rerere يسجّل الحل.",
            "غيّرت رأيك: الغي الـ merge.",
            "rebase على نفس الحاجة: نفس الـ conflict، و rerere يحلّه لوحده.",
            "راجع الحل اللي اتطبّق.",
            "الحل لسه صح؟ سجّل الـ commit وكمّل على اللي بعده في الطابور.",
            "ولو الحل المسجّل غلط: امسحه (وانت في نص الـ conflict)."
          ],
          sol: R`في الـ merge الأول: [[Recorded preimage for 'app.txt']]، وبعد الـ commit: [[Recorded resolution for 'app.txt']].

في الـ rebase: [[CONFLICT (content): Merge conflict in app.txt]] زي العادي، وبعده على طول [[Staged 'app.txt' using previous resolution.]] (أو [[Resolved ...]] من غير autoUpdate). [[cat app.txt]] بيوري نفس الحل اللي كتبته في الـ merge من غير علامات، و [[git status -s]] بيطلّع [[M  app.txt]] متجهز.

لو ظهرت العلامات عادي ومفيش سطر rerere: اتأكد بـ [[git config rerere.enabled]] إنه true في نفس الـ repo، وإنك عملت commit للحل في المرة الأولى (الحل بيتسجّل مع الـ commit).`,
          solCode: R`mkdir -p ~/lab/rr && cd ~/lab/rr && git init -b main
git config rerere.enabled true && git config rerere.autoUpdate true
echo 'color = "blue"' > app.txt && git add . && git commit -m init
git switch -c feature && sed -i 's/blue/red/' app.txt && git commit -am red
git switch main && sed -i 's/blue/green/' app.txt && git commit -am green
git switch feature
git merge main
echo 'color = "teal"' > app.txt && git add app.txt && git commit -m "merge main"
git reset --hard HEAD~1
git rebase main
cat app.txt && git status -s
GIT_EDITOR=true git rebase --continue`,
          ref: [
            { t: "git docs: git-rerere", url: "https://git-scm.com/docs/git-rerere" },
            { t: "Pro Git: Rerere", url: "https://git-scm.com/book/en/v2/Git-Tools-Rerere" },
          ],
          pre: ["git/rebase --continue / --abort", "git/ours و theirs في rebase", { to: "git/git reset", why: R`هنلغي merge تجربة بـ [[reset --hard]]` }],
          practice: [
            { lvl: 'سريع', t: R`رتّب الأربع رسايل حسب الوقت اللي هتشوفهم فيه، وقول مع كل واحدة: الملف لسه محتاجك ولا لأ؟

- [[Recorded resolution for 'app.txt'.]]
- [[Staged 'app.txt' using previous resolution.]]
- [[Recorded preimage for 'app.txt']]
- [[Resolved 'app.txt' using previous resolution.]]`, done: R`الترتيب صح، وعارف إن آخر اتنين مبيظهروش مع بعض لنفس الملف.`, sol: R`1. [[Recorded preimage]]: تعارض جديد أول مرة يشوفه. **محتاجك** تحلّه.
2. [[Recorded resolution]]: عملت commit، والحل اتحفظ. خلاص.
3. بعدها نفس التعارض رجع، وواحدة من الاتنين:
   - [[Resolved ... using previous resolution]]: الحل اتكتب في الملف. **محتاجك** تراجع وتعمل [[git add]].
   - [[Staged ... using previous resolution]]: اتكتب واتعمله add (عشان [[rerere.autoUpdate]]). **محتاجك تراجع** بس.

في الحالتين الـ merge أو الـ rebase لسه واقف مستنيك: rerere بيحل الملف، مبيكمّلش العملية.` },
            { lvl: 'تطبيق', t: R`افتح conflict و rerere مفعّل، وشغّل [[git rerere status]] و [[git rerere remaining]] و [[git rerere diff]] في ٣ أوقات: (١) أول ما يقف. (٢) بعد ما تكتب الحل وقبل الـ add. (٣) بعد الـ add. اعمل جدول. وبعدين قول: أنهي واحد فيهم تراجع بيه الحل **قبل** ما يتسجّل؟`, done: R`جدول ٣ في ٣ من تجربتك، وعارف إمتى [[remaining]] بيفضى و [[status]] لأ.`, sol: R`| الوقت | [[status]] | [[remaining]] | [[diff]] |
|---|---|---|---|
| أول ما يقف | [[app.txt]] | [[app.txt]] | العلامات بس: لسه مفيش حل |
| كتبت الحل | [[app.txt]] | [[app.txt]] | التعارض بـ [[-]] والحل بـ [[+]] |
| بعد [[git add]] | [[app.txt]] | فاضي | زي اللي فوق |
| بعد الـ commit | فاضي | فاضي | فاضي |

~~~text git rerere diff بعد ما كتبت الحل
--- a/app.txt
+++ b/app.txt
@@ -1,6 +1,2 @@
 title = "Shop"
-<<<<<<<
-color = "green"
-=======
-color = "red"
->>>>>>>
+color = "teal"
~~~

- **[[diff]]** هو اللي تراجع بيه: سطور [[+]] هي اللي هتتكرر لوحدها بعد كده.
- [[status]] = «هسجّل دول»، و [[remaining]] = «لسه مستني منك دول». الفرق بيبان لما ملف يتمسح من ناحية ويتعدّل من التانية: ده مالوش «حل» يتسجّل، فبيظهر في [[remaining]] بس. والملف الـ binary مبيظهرش في ولا واحد، فاعتمد على [[git status]] في الآخر.

الغلطة الشائعة: تشغّلهم بره أي conflict وتستغرب إنهم مبيطبعوش حاجة.` },
            { lvl: 'تطبيق', t: R`صلّح: حلّيت التعارض بـ [[teal]] وسجّلته، واكتشفت إن الصح [[navy]]. ودلوقتي كل merge بيرجّعلك [[teal]] لوحده. غيّر الحل المسجّل، واثبت إن المرة الجاية هيطلع [[navy]].`, done: R`بعد ما لغيت الـ merge وعملته تاني، [[cat app.txt]] طلّع [[navy]] من غير ما تكتبه.`, sol: R`~~~text git merge main (الحل الغلط رجع)
Resolved 'app.txt' using previous resolution.
Automatic merge failed; fix conflicts and then commit the result.
title = "Shop"
color = "teal"
UU app.txt
~~~

لو صلّحت الملف وعملت commit بس، هيتسجّل الجديد؟ لأ: rerere شايف إن عنده حل للتعارض ده خلاص. لازم ينساه الأول **وانت في نص الـ conflict**:

~~~bash
git rerere forget app.txt
git checkout -m app.txt         # رجّع العلامات
# اكتب navy من المحرر
git commit -am "merge main"
~~~

~~~text forget و checkout -m، وبعدهم cat app.txt
Updated preimage for 'app.txt'
Forgot resolution for 'app.txt'
Recreated 1 merge conflict
title = "Shop"
<<<<<<< ours
color = "red"
=======
color = "green"
>>>>>>> theirs
~~~

**الإثبات:** [[git reset --hard HEAD~1]] وبعدين [[git merge main]]:

~~~text الناتج، ومعاه cat app.txt
CONFLICT (content): Merge conflict in app.txt
Resolved 'app.txt' using previous resolution.
Automatic merge failed; fix conflicts and then commit the result.
title = "Shop"
color = "navy"
~~~

الغلطة الشائعة: [[git rerere forget]] بعد ما الـ merge خلص. مبيقولش أي حاجة، ومبيمسحش أي حاجة. وقتها الحل التاني إنك تعمل الـ merge تاني، أو تمسح الفولدر المعني من [[.git/rr-cache]].` },
            { lvl: 'تطبيق', t: R`قيس: فرع عمره أسبوع، وعايز تتأكد كل يوم إنه لسه بيندمج مع main. كل يوم main بتتقدم، وبتعمل merge تجربة، وتحل، وتشوف، وترميه بـ [[reset --hard HEAD~1]]. اكتب سكربت [[days.sh]] يعدّ حلّيت كام مرة بإيدك في ٥ أيام، ومرة مع rerere ومرة من غيره.`, done: R`٥ من غيره، و ١ معاه، والسكربت بيتأكد إن النتيجة صح كل يوم.`, sol: R`~~~bash days.sh
# sh days.sh true|false : فرع طويل، وكل يوم merge تجربة وترميه
rm -rf days; git init -q -b main days; cd days; git config rerere.enabled "$1"; git config rerere.autoUpdate true
seq 1 30 > app.txt; git add .; git commit -qm init
git switch -q -c feature; seq 1 30 | sed 's/^15$/15 feature/' > app.txt; git commit -qam "feature"
git switch -q main; seq 1 30 | sed 's/^15$/15 main/' > app.txt; git commit -qam "main"
by_hand=0
for day in 1 2 3 4 5; do
  git switch -q main; sed "$((day * 2))s/\$/ day $day/" app.txt > t; mv t app.txt; git commit -qam "main day $day"
  git switch -q feature; git merge main > /dev/null 2>&1
  if [ -n "$(git diff --name-only --diff-filter=U)" ]; then
    by_hand=$((by_hand + 1))
    git show main:app.txt | sed 's/^15 main$/15 feature + main/' > app.txt; git add app.txt
  fi
  git commit -qm "test merge" 2> /dev/null; grep -q '15 feature + main' app.txt || echo "day $day: غلط"
  git reset -q --hard HEAD~1                       # كانت تجربة
done
echo "rerere=$1: حلّيت بإيدي $by_hand من 5"
~~~

~~~text الناتج
rerere=false: حلّيت بإيدي 5 من 5
rerere=true: حلّيت بإيدي 1 من 5
~~~

- main بتتغيّر كل يوم في سطر **تاني**، ومع ذلك rerere بيعرف التعارض: هو بيقارن منطقة التعارض نفسها، مش الملف كله.
- سطر [[grep]] مهم: «اتحل لوحده» مش معناها «اتحل صح»، فالسكربت بيتأكد من النتيجة.
- [[git merge]] بيرجّع رقم غير صفر حتى لو rerere حل كل حاجة، فمتعتمدش على رقم الخروج. السؤال الصح: فيه ملفات unmerged؟ ([[--diff-filter=U]])

ده أشهر استخدام لـ rerere، ومكتوب في Pro Git: جرّب الدمج كل يوم وارميه، ويوم الدمج الحقيقي كل التعارضات محلولة.` },
            { lvl: 'تحدي', t: R`حلّيت تعارضات كتير على جهاز الشغل، وعايز نفس الحلول على اللابتوب (أو عند زميلتك). [[git push]] مبيبعتهاش. انقلها واثبت إنها اشتغلت. وبعدين: الحلول بتعيش قد إيه، وإزاي تطوّل المدة؟`, done: R`على الجهاز التاني نفس الـ merge طلّع [[Recorded preimage]] قبل النقل، و [[Resolved ... using previous resolution]] بعده.`, sol: R`الحلول ملفات عادية في [[.git/rr-cache]]، ومش جزء من الـ commits، فعمرها ما بتتنقل لوحدها.

~~~text على اللابتوب قبل النقل
CONFLICT (content): Merge conflict in app.txt
Recorded preimage for 'app.txt'
Automatic merge failed; fix conflicts and then commit the result.
~~~

~~~bash
# على جهاز الشغل
tar czf rr.tgz -C .git rr-cache
# على اللابتوب، جوه نفس المشروع
git config rerere.enabled true
tar xzf rr.tgz -C .git
git merge main
~~~

~~~text بعد النقل، ومعاه cat app.txt
CONFLICT (content): Merge conflict in app.txt
Resolved 'app.txt' using previous resolution.
Automatic merge failed; fix conflicts and then commit the result.
title = "Shop"
color = "navy"
~~~

مفيش أي إعداد تاني: اسم كل فولدر محسوب من شكل التعارض نفسه، فهو هو على أي جهاز. (في التجربة «الجهازين» كانوا فولدرين، و clone لكل واحد.)

**خد بالك:** الملفات دي جواها سطور من الكود. متبعتهاش لحد بره المشروع.

**العمر:** [[git gc]] بيمسح الحل اللي ماتستخدمش من ٦٠ يوم، والتعارض اللي ماتحلش من ١٥ يوم (حسب docs). لو فرعك بيعيش أطول:

~~~bash
git config gc.rerereResolved 365
git config gc.rerereUnresolved 30
git rerere gc        # نضّف دلوقتي بالقواعد دي
~~~` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false && git config rerere.enabled true
export GIT_EDITOR=true
echo blue > app; git add .; git commit -qm init; git switch -q -c feature; echo red > app; git commit -qam red; git switch -q main; echo green > app; git commit -qam green; git switch -q feature
git merge main 2>&1 | grep -o 'Recorded preimage'
echo "status: $(git rerere status)"; echo teal > app; git rerere diff | grep '^+teal'; git add app; echo "remaining: [$(git rerere remaining)]"
git commit -qm m 2>&1 | grep -o 'Recorded resolution'
git reset -q --hard HEAD~1; git rebase main 2>&1 | grep -o 'using previous resolution' | head -n 1; echo "now: $(cat app)"
git rerere forget app 2>&1 | grep -o 'Forgot resolution'; git checkout -q -m app; grep -c '^<<<<<<<' app; git rebase --abort
echo "after: [$(git rerere status)]"`, expect: [R`Recorded preimage`, R`status: app`, R`+teal`, R`remaining: []`, R`Recorded resolution`, R`using previous resolution`, R`now: teal`, R`Forgot resolution`, R`after: []`] },
          ],
        }
      ]
    }
]);
