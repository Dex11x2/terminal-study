// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "حالات حقيقية: فولدر وريبو بيتصرفوا بغرابة",
      l: 3,
      time: R`حوالي ساعتين ونص`,
      goal: [
        R`تحوّل فولدر نازل ZIP لريبو git متوصّل بالـ remote، **من غير ما تخسر ولا تعديل** عملته فيه.`,
        R`تعرف فولدر من غير تاريخ بيطابق أنهي commit، بمقارنة الفولدر بكل commit.`,
        R`تفهم ليه [[git status]] ممكن يقول [[M]] والـ diff فاضي، وتثبت السبب بالأرقام قبل ما تصلّح.`,
        R`تعمل نسخة تجربة من المشروع فيها الملفات المتتبّعة بس، بأسامي فيها مسافات وعربي، من غير ما تلمس الأصل.`,
        R`تمشي في أي مشكلة بنفس الترتيب: العَرَض، وفحوصات بترتيب، والسبب، والحل، والبدايل اللي اترفضت، والتأكيد، والوقاية.`,
      ],
      use: {
        prog: R`كل حالة هنا حصلت فعلًا في شغل حقيقي (اتعادت في معمل بأسامي مخترعة). ونفس طريقة التفكير بتنفع مع أي أداة: متصلّحش قبل ما تثبت السبب.`,
        cs: R`git بيخزّن الملفات كـ blobs بهاش، والـ index فيه «كاش» لحجم ووقت كل ملف عشان ميقراش المشروع كله كل مرة. نص الحالات دي بتيجي من الكاش ده لما يبقى مش مطابق للديسك.`,
        work: R`«نزّلته ZIP واشتغلت عليه، ودلوقتي عايز آخر تحديثات» و «git بيقول الملف اتغيّر وأنا ملمستوش» من أكتر الأسئلة اللي بتيجي لأي حد بيعرف git في الفريق.`,
      },
      lab: R`mkdir -p ~/lab/gitcases && cd ~/lab/gitcases`,
      projects: [
        { lvl: 'صغير', t: R`سكربت «فولدري أنهي commit؟»`, what: R`[[which-commit.sh <clone> <folder>]]: بيلف على [[git rev-list]] ويطبع لكل commit عدد الملفات المختلفة، وفي الآخر سطر [[best: <hash>]] بأقل رقم. من درس «فولدر ZIP لريبو git».`, done: R`على معمل الدرس بيطبع [[best: 170fc98]] (أو الهاش اللي عندك لـ «server v2»)، ولو الفولدر مطابق لآخر commit بيطبعه هو.`, sol: R`## الكود

~~~bash which-commit.sh
#!/usr/bin/env bash
# which-commit.sh CLONE FOLDER: which commit does this folder look like?
set -euo pipefail
clone=$__{1:?clone} folder=$__{2:?folder}
[ -d "$clone/.git" ] && [ -d "$folder" ] || { echo "usage: which-commit.sh CLONE FOLDER" >&2; exit 2; }

best='' least=''
while read -r hash subject; do
  n=$(git --git-dir="$clone/.git" --work-tree="$folder" diff --name-only "$hash" 2>/dev/null | wc -l)
  printf '%3d  %s  %s\n' "$n" "$hash" "$subject"
  if [ -z "$best" ] || [ "$n" -lt "$least" ]; then best=$hash least=$n; fi
done < <(git -C "$clone" log --format='%h %s' main)

if [ "$least" -eq 0 ]; then echo "exact match: $best"
else echo "best: $best ($((least)) files)"; fi
~~~

## شغّله

~~~text bash which-commit.sh fresh shop-api-main
  4  d421a66  server v3
  3  c10a4ea  orders route
  2  64b8703  README: how to run
  1  170fc98  server v2
  2  bda0211  first version
best: 170fc98 (1 files)
~~~

~~~text bash which-commit.sh fresh fresh
  0  d421a66  server v3
  1  c10a4ea  orders route
  2  64b8703  README: how to run
  3  170fc98  server v2
  3  bda0211  first version
exact match: d421a66
~~~

الأرقام شكلها زي حرف V: بتقل لحد نسختك وبتزيد بعدها. لو مفيش نقطة واضحة (كل الأرقام كبيرة)، غالبًا ده مش الريبو الصح.

## الشرح

- **مبيغيّرش أي حاجة:** لا في الـ clone ولا في الفولدر. [[git diff]] بيقرا بس، فتقدر تشغّله على سيرفر شغّال.
- **أول سطور الفحص:** لو الفولدر مش موجود، [[git diff]] كان هيطلّع أرقام غلط شكلها طبيعي. رقم الخروج ٢ معناه «استخدمته غلط».
- **[[best]] و [[least]] اتنين متغيّرات:** الهاش والرقم بتاعه. وأول لفة بتدخل بسبب [[-z "$best"]] (لسه فاضي).

## كمّل عليه

ريبو فيه ١٠ آلاف commit؟ كل لفة بتشغّل [[git diff]]، فهياخد دقايق. ضيف [[-n 200]] لـ [[git log]]، أو ابدأ من تاريخ الـ ZIP: [[--before=2026-10-06]].` },
        { lvl: 'صغير', t: R`[[snapshot.sh]]: نسخة تجربة بأمر واحد`, what: R`بياخد اسم فولدر، ويعمله لو مش موجود، وينسخ فيه الملفات المتتبّعة بس بـ [[git ls-files -z]]، ويرفض لو الفولدر جوه الريبو نفسه. من درس «انسخ الملفات المتتبّعة بس».`, done: R`[[find <copy> -type f | wc -l]] بيساوي [[git ls-files | wc -l]]، ومفيش [[.git]] ولا [[node_modules]] في النسخة، وتشغيله مرتين ميعملش نسخة جوه نسخة.`, sol: R`## الكود

~~~bash snapshot.sh
#!/usr/bin/env bash
# snapshot.sh DIR: copy only the tracked files of this repo into DIR
set -euo pipefail
target=$__{1:?usage: snapshot.sh DIR}
top=$(git rev-parse --show-toplevel)

parent=$(cd "$(dirname "$target")" 2>/dev/null && pwd) || { echo "no such folder: $(dirname "$target")" >&2; exit 1; }
target=$parent/$(basename "$target")                  # مسار كامل: هننقل على جذر الريبو بعد شوية
if [ "$(git -C "$parent" rev-parse --show-toplevel 2>/dev/null || true)" = "$top" ]; then
  echo "refused: $1 is inside the repo" >&2; exit 1
fi
[ -z "$(ls -A "$target" 2>/dev/null)" ] || { echo "refused: $1 is not empty" >&2; exit 1; }

cd "$top"; mkdir -p "$target"
if cp --version 2>/dev/null | grep -q GNU; then
  git ls-files -z | xargs -0 cp --parents -t "$target"
else
  echo "no GNU cp: copying the last commit, without your uncommitted changes" >&2
  git archive HEAD | tar -x -C "$target"
fi
echo "copied $(find "$target" -type f | wc -l | tr -d ' ') of $(git ls-files | wc -l | tr -d ' ') tracked files to $1"
~~~

## شغّله

~~~text
$ bash snapshot.sh ../snap
copied 5 of 5 tracked files to ../snap

$ find ../snap -type f | sort
../snap/.gitignore
../snap/config.env
../snap/docs/user guide.md
../snap/docs/ملاحظات.md
../snap/src/server.js
~~~

لا [[.git]] ولا [[node_modules]] ولا [[.env]]. والاسم اللي فيه مسافة والاسم العربي وصلوا سليم. وتشغيله تاني بيقول [[refused: ../snap is not empty]].

## الشرح

- **النسخة بتاخد تعديلاتك اللي لسه متسجّلتش:** [[ls-files]] بيدّي الأسامي، و [[cp]] بياخد المحتوى من الديسك. وده الفرق عن [[git archive]] اللي بياخد من آخر commit.
- **[[set -euo pipefail]]:** [[pipefail]] مهم هنا: لو [[git ls-files]] فشل، الـ pipe كله يتحسب فاشل، بدل ما يطلع فولدر فاضي ورسالة نجاح.
- **الرفض لو مش فاضي:** ملف قديم من نسخة امبارح هيفضل جنب الجديد، وتجرّب على خليط مش موجود في أي commit.

## الاستخدام

قبل تجربة بتكتب ملفات كتير (codemod، أو ترقية مكتبة): خد نسخة، وجرّب فيها، وقارنها بعدها بمشروعك بـ [[folders.sh]] بتاع المشروع الرابع.` },
        { lvl: 'متوسط', t: R`كاشف الـ M الوهمي`, what: R`سكربت بيلف على الملفات اللي [[git status --porcelain -z]] بيقول عليها [[M]]، ويقسمها لتلات: «محتوى زي HEAD» (هاش واحد)، و «فرق نهايات سطور بس» ([[git diff --ignore-cr-at-eol --quiet]])، و «تعديل حقيقي». ومبيغيّرش حاجة إلا لو اديته [[--fix]]. من درس «M والـ diff فاضي».`, done: R`على المعمل بيطبع [[package.json: same as HEAD]] و [[config.env: real change]]، و [[--fix]] بيخلّي [[git status --short]] فيه [[config.env]] بس.`, sol: R`## الكود

~~~bash phantom.sh
#!/usr/bin/env bash
# phantom.sh [--fix]: which "modified" files are really modified?
set -euo pipefail
fix=$__{1:-}
cd "$(git rev-parse --show-toplevel)"
real=0

while IFS= read -r -d '' entry; do
  state=$__{entry:0:2} file=$__{entry:3}
  case $state in R*|C*) IFS= read -r -d '' _ ;; esac       # rename: الاسم القديم بييجي لوحده بعده
  [ "$state" = ' M' ] || continue
  if [ "$(git hash-object -- "$file" 2>/dev/null)" = "$(git rev-parse "HEAD:$file")" ]; then
    echo "$file: same as HEAD"
    [ "$fix" != --fix ] || { git checkout -q -- "$file"; echo "  fixed"; }
  elif git diff --ignore-cr-at-eol --quiet -- "$file" 2>/dev/null; then
    echo "$file: line endings only"
  else
    echo "$file: real change"; real=$((real + 1))
  fi
done < <(git status --porcelain -z)
echo "real changes: $real"
~~~

## شغّله على المعمل

~~~text bash phantom.sh --fix
config.env: real change
my notes.md: real change
package.json: same as HEAD
  fixed
real changes: 2
~~~

~~~text git status --short (بعده)
 M config.env
 M "my notes.md"
?? notes.txt
~~~

والحالة التالتة (بعد ما كتبنا [[server.js]] بـ CRLF وقفلنا [[autocrlf]]):

~~~text bash phantom.sh
config.env: real change
my notes.md: real change
package.json: real change
server.js: line endings only
real changes: 3
~~~

[[package.json]] المرة دي [[real change]] مع إنه CRLF كمان، لأن رقم الإصدار جواه اتغيّر. الأداة قالت الصح: فيه تغيير حقيقي وسط تغيير نهايات السطور.

## الشرح

- **الترتيب من الأكيد للأضعف:** الهاش الأول (نفس الهاش = نفس المحتوى قطعًا)، وبعده [[--ignore-cr-at-eol --quiet]] (رقم خروج ٠ = مفيش فرق غير [[\r]])، وأي حاجة غيرهم تتعامل على إنها حقيقية.
- **[[--fix]] بيلمس النوع الأول بس.** «نهايات سطور بس» تغيير فعلي في الملف، ومش شغل الأداة تقرر ترميه.
- **[[case $state in R*|C*]]:** مع [[-z]]، الملف اللي اتغيّر اسمه بياخد خانتين: الجديد والقديم. لو مقريتش التاني ورميته، كل اللي بعده هيتقري غلط.
- **من غير [[--fix]] مبيغيّرش حاجة:** أي أداة بتصلّح، خلّي الافتراضي فيها إنها تعرض.` },
        { lvl: 'متوسط', t: R`جدول «إيه اللي اختلف» بين فولدرين`, what: R`سكربت بياخد فولدرين ويطبع جدول: ملف موجود هنا بس، وموجود هناك بس، ومختلف، ومختلف في نهايات السطور بس. استخدم [[diff -rq -x .git]] و [[cmp]] و [[tr -d '\r']]. من درس «فولدر ZIP لريبو git».`, done: R`على [[shop-api-main]] و [[fresh]] بيطلّع [[notes.txt]] «هنا بس» و [[routes/orders.js]] «هناك بس» وباقي الملفات في الخانة الصح، ولو اديته نفس الفولدر مرتين بيطلّع «مفيش فرق» ورقم الخروج ٠.`, sol: R`## الكود

~~~bash folders.sh
#!/usr/bin/env bash
# folders.sh A B: what is different between two folders (.git is ignored)
set -euo pipefail
a=$__{1:?folder A} b=$__{2:?folder B}
[ -d "$a" ] && [ -d "$b" ] || { echo "usage: folders.sh A B" >&2; exit 2; }
list() { (cd "$1" && find . -name .git -prune -o -type f -print | sed 's|^\./||' | LC_ALL=C sort); }
row() { printf '%-18s %s\n' "$1" "$2"; found=1; }
found=0

while IFS= read -r f; do
  if   [ ! -e "$b/$f" ]; then row "only in A" "$f"
  elif [ ! -e "$a/$f" ]; then row "only in B" "$f"
  elif cmp -s "$a/$f" "$b/$f"; then :
  elif cmp -s <(tr -d '\r' < "$a/$f") <(tr -d '\r' < "$b/$f"); then row "line endings only" "$f"
  else row "different" "$f"; fi
done < <({ list "$a"; list "$b"; } | LC_ALL=C sort -u)

[ "$found" = 1 ] || echo "no difference"
exit "$found"
~~~

## شغّله

~~~text bash folders.sh shop-api-main fresh
different          README.md
different          config.env
only in A          notes.txt
line endings only  package.json
only in B          routes/orders.js
different          server.js
~~~

~~~text bash folders.sh fresh fresh
no difference
~~~

ورقم الخروج ١ في الأولى و ٠ في التانية، زي [[diff]] و [[cmp]]. فينفع تكتب [[folders.sh a b && echo same]].

## الشرح

- **[[list]]:** كل ملفات الفولدر بمسارها من جواه. [[-name .git -prune]] بيخلّي [[find]] ميدخلش [[.git]] خالص، وده أسرع من إنك تدخله وترمي الناتج. والأقواس [[( … )]] بتعمل shell فرعي، فـ [[cd]] مش بيأثر على باقي السكربت.
- **[[sort -u]] على القايمتين سوا:** كل اسم مرة واحدة، سواء هنا أو هناك أو في الاتنين.
- **[[LC_ALL=C]]:** الترتيب بيختلف من جهاز لجهاز حسب اللغة (الماك بالذات). دي بتثبّته، فالناتج ينفع يتقارن.
- **[[cmp -s <(tr -d '\r' < …) …]]:** بيقارن النسختين بعد ما يشيل [[\r]] من الاتنين. [[<( )]] بيدّي الناتج كأنه ملف، فمفيش ملفات مؤقتة.
- **الترتيب جوه الـ [[if]]:** «مش موجود» الأول، وبعده «متطابق»، وبعده «نهايات سطور»، والباقي «مختلف». لو قدّمت الأخيرة، كل الملفات هتقع فيها.

## ليه مش [[diff -rq]] وخلاص

[[diff -rq -x .git a b]] كويسة وسريعة لأول نظرة، بس كل الفروق عندها [[differ]]. مش بتفرّق بين ملف اتغيّر وملف اتحفظ CRLF، ودي بالظبط المعلومة اللي ناقصاك في الحالة دي.` },
        { lvl: 'كبير', t: R`[[adopt-zip.sh]]: حوّل أي فولدر ZIP لريبو بأمان`, what: R`أداة كاملة: بتاخد رابط الريبو والفولدر. (١) ترفض لو الفولدر فيه [[.git]] أصلًا. (٢) تعمل clone في فولدر مؤقت بـ [[mktemp -d]]. (٣) تلاقي أقرب commit. (٤) تعمل نسخة احتياطي من الفولدر قبل أي تغيير. (٥) تنقل [[.git]] و [[git reset]] على الـ commit ده. (٦) تصلّح الـ M الوهمي بس للملفات اللي الهاش بتاعها زي HEAD. (٧) تجرّب [[git merge --ff-only]] ولو فشل تقول ليه وتسيب كل حاجة زي ما هي. وكل خطوة بتتكتب في لوج، و [[--dry-run]] بيعرض الخطة من غير ما ينفّذ.`, done: R`على معمل الدرس: [[git status -sb]] في الآخر [[## main...origin/main]] ومفيش غير [[config.env]] و [[notes.txt]]، والاحتياطي موجود، وتشغيلها تاني بترفض بـ «already a git repo». ولو عدّلت [[server.js]] في الفولدر قبل التشغيل (والفريق عدّله هو كمان)، بتقف عند الـ merge وتطبع اسم الملف ومبتخسرش التعديل.`, ext: R`خليها تشتغل من PowerShell كمان، أو تدعم branch غير main (من اسم فولدر الـ ZIP: [[shop-api-dev]] يبقى [[dev]])، أو تقترح [[git stash]] بدل ما تقف.`, sol: R`## شكله وهو شغّال

الخطة الأول، من غير أي تغيير:

~~~text bash adopt-zip.sh --dry-run origin/shop-api.git shop-api-main
closest commit: 170fc98 server v2 (1 files differ)
plan: copy the folder to shop-api-main.backup-20261220-024913, add .git, reset to 170fc98, merge origin/main
~~~

والتنفيذ:

~~~text bash adopt-zip.sh origin/shop-api.git shop-api-main
closest commit: 170fc98 server v2 (1 files differ)
backup: shop-api-main.backup-20261220-024914
history added
not really changed: package.json
up to date with origin/main
## main...origin/main
 M config.env
?? notes.txt
~~~

## الكود

~~~bash adopt-zip.sh
#!/usr/bin/env bash
# adopt-zip.sh [--dry-run] URL FOLDER: turn a downloaded ZIP folder into a clone, and keep every local change
set -euo pipefail
dry=0; [ "$__{1:-}" != --dry-run ] || { dry=1; shift; }
url=$__{1:?usage: adopt-zip.sh [--dry-run] URL FOLDER} folder=$__{2:?folder}
branch=$__{BRANCH:-main}
[ -d "$folder" ] || { echo "no such folder: $folder" >&2; exit 2; }
folder=$(cd "$folder" && pwd -P)
log=$folder.adopt.log
say()  { if [ "$dry" = 1 ]; then echo "$*"; else echo "$*" | tee -a "$log"; fi; }
stop() { say "STOP: $*"; exit 1; }
g()    { git -C "$folder" "$@"; }

# ١) ارفض لو ريبو أصلًا
[ ! -e "$folder/.git" ] || { echo "STOP: already a git repo: $folder" >&2; exit 1; }

# ٢) نسخة مؤقتة نضيفة بره الفولدر
tmp=$(mktemp -d); trap 'rm -rf -- "$tmp"' EXIT
git clone -q --branch "$branch" "$url" "$tmp/fresh" 2>/dev/null || stop "cannot clone $url ($branch)"

# ٣) أقرب commit
best='' least=''
while read -r hash; do
  n=$(git --git-dir="$tmp/fresh/.git" --work-tree="$folder" diff --name-only "$hash" 2>/dev/null | wc -l)
  if [ -z "$best" ] || [ "$n" -lt "$least" ]; then best=$hash least=$n; fi
done < <(git -C "$tmp/fresh" rev-list "$branch")
say "closest commit: $(git -C "$tmp/fresh" log -1 --format='%h %s' "$best") ($((least)) files differ)"
all=$(git -C "$tmp/fresh" ls-tree -r --name-only "$best" | wc -l)
[ $((least * 2)) -le "$all" ] || stop "more than half of the files differ: is this the right repo?"

backup=$folder.backup-$(date +%Y%m%d-%H%M%S)
if [ "$dry" = 1 ]; then
  say "plan: copy the folder to $(basename "$backup"), add .git, reset to $(git -C "$tmp/fresh" rev-parse --short "$best"), merge origin/$branch"
  exit 0
fi

# ٤) احتياطي، و ٥) التاريخ
cp -rp -- "$folder" "$backup"; say "backup: $(basename "$backup")"
mv -- "$tmp/fresh/.git" "$folder/.git"
g reset -q "$best" 2>/dev/null || true
say "history added"

# ٦) M وهمي: بس اللي الهاش بتاعه زي HEAD
g ls-files -z -m | while IFS= read -r -d '' f; do
  [ -f "$folder/$f" ] || continue
  if [ "$(cd "$folder" && git hash-object -- "$f" 2>/dev/null)" = "$(g rev-parse "HEAD:$f")" ]; then g add -- "$f" 2>/dev/null; say "not really changed: $f"; fi
done

# ٧) الجديد، لو من غير ما يلمس شغلك
if out=$(g merge --ff-only "origin/$branch" 2>&1); then say "up to date with origin/$branch"
else
  say "$out"
  say "your changes are safe, and nothing was merged. Next: git stash; git merge --ff-only origin/$branch; git stash pop"
  exit 3
fi
g status -sb 2>/dev/null | tee -a "$log"
~~~

## الحالات اللي لازم ترفض فيها

~~~text تشغيل تاني على نفس الفولدر
STOP: already a git repo: /home/ali/lab/shop-api-main
~~~

~~~text رابط غلط
STOP: cannot clone origin/nope.git (main)
~~~

~~~text فولدر مشروع تاني خالص
closest commit: 64b8703 README: how to run (4 files differ)
STOP: more than half of the files differ: is this the right repo?
~~~

ولو انت والفريق عدّلتوا نفس الملف ([[server.js]] هنا)، رقم الخروج ٣:

~~~text
closest commit: 170fc98 server v2 (2 files differ)
backup: shop-api-main.backup-20261220-065020
history added
not really changed: package.json
error: Your local changes to the following files would be overwritten by merge:
	server.js
Please commit your changes or stash them before you merge.
Aborting
Updating 170fc98..d421a66
your changes are safe, and nothing was merged. Next: git stash; git merge --ff-only origin/main; git stash pop
~~~

الفولدر بقى ريبو واقف على نسختك، و [[git status -sb]] بيقول [[behind 3]]، وتعديلك مكانه. فاضلك قرار واحد تاخده انت.

## الشرح

- **الترتيب هو الأمان:** كل اللي ممكن يفشل (الرابط، والريبو الغلط) بيحصل **قبل** أول تغيير في الفولدر. وأول تغيير بعده الاحتياطي على طول.
- **[[trap 'rm -rf -- "$tmp"' EXIT]]:** الـ clone المؤقت بيتمسح في كل الطرق، حتى مع الرفض.
- **شرط «أكتر من النص مختلف»:** أقرب commit موجود دايمًا، حتى لو الفولدر ملوش علاقة بالريبو. «الأقرب» مش معناها «قريب»، فلازم حد أقصى.
- **[[if out=$(g merge … 2>&1)]]:** بياخد الرسالة ورقم الخروج في سطر واحد، و [[set -e]] مش بيوقف السكربت لأن الأمر جوه [[if]].
- **[[git add]] بدل [[checkout]] للـ M الوهمي:** بيحدّث أرقام الـ index بس، وملف الديسك ميتلمسش خالص.

## غلطة وقعنا فيها وإحنا بنكتبها

أول نسخة كانت بتعمل [[git clone --no-checkout]] عشان توفّر وقت. وكل الـ commits طلعت «كل الملفات مختلفة». السبب: من غير checkout الـ index فاضي، و [[git diff <commit>]] بيعدّي على ملفات الـ index والـ commit، فاعتبر كل الملفات ممسوحة.

اللي وقّف الضرر كان شرط «أكتر من النص»: السكربت رفض، بدل ما يختار commit عشوائي ويكمّل. **الفحص اللي حطيته عشان غلطة المستخدم مسك غلطتنا إحنا.**` },
        { lvl: 'فكرة', t: R`دليل «مشاكل git الغريبة» بتاعك`, what: R`كل ما تقابل حاجة غريبة في git، اعملها في معمل بأسامي مخترعة واكتبها بنفس شكل الدروس دي: العَرَض بنص الرسالة، والفحوصات بالترتيب، والسبب، والحل، والبدايل اللي رفضتها وليه، وأمر التأكيد. انت اللي بتختار الشكل (ملف markdown، أو صفحة، أو repo).`, done: R`فيه ٣ حالات على الأقل، وكل واحدة فيها سكربت معمل بيعيد المشكلة من الصفر، وزميل قدر يمشي على واحدة منهم لوحده ويوصل لنفس الحل.`, ext: R`حوّل كل حالة لاختبار: سكربت المعمل + سكربت الحل + سطر [[test]] بيتأكد إن المشكلة اتحلّت، وشغّلهم في GitHub Actions.`, sol: R`## حالة جاهزة تبدأ بيها

ده شكل حالة كاملة، وبعدها السكربت اللي بيعيدها. غيّر فيهم براحتك:

~~~markdown phantom-m.md
# git بيقول M والـ diff فاضي

**العَرَض:** $__btgit status$__bt فيه $__bt M package.json$__bt، و $__btgit diff package.json$__bt مبيطبعش حاجة.

**الفحوصات بالترتيب**
1. $__btgit hash-object package.json$__bt و $__btgit rev-parse HEAD:package.json$__bt: نفس الهاش، يبقى المحتوى واحد.
2. $__btgit ls-files --debug package.json$__bt: الـ size 51، و $__btwc -c$__bt بيقول 47.

**السبب:** الـ index فيه حجم نسخة CRLF، والملف على الديسك LF.

**الحل:** $__btgit checkout -- package.json$__bt (بعد مطابقة الهاش بس).

**اللي رفضته:** $__btgit reset --hard$__bt، لأنه بيمسح باقي التعديلات.

**التأكيد:** $__btbash test-phantom.sh$__bt بيطبع PASS.

**الوقاية:** $__bt.gitattributes$__bt فيه $__bt* text=auto eol=lf$__bt.
~~~

~~~bash test-phantom.sh
#!/usr/bin/env bash
# test-phantom.sh [--no-fix]: build the case, check the phantom M shows up, fix it, check only real changes are left
set -euo pipefail
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1 GIT_AUTHOR_NAME=t GIT_AUTHOR_EMAIL=t@example.com GIT_COMMITTER_NAME=t GIT_COMMITTER_EMAIL=t@example.com
lab=$(mktemp -d); trap 'rm -rf -- "$lab"' EXIT; cd "$lab"
fail() { echo "FAIL: $1"; exit 1; }

git init -q -b main team && cd team
printf '{\n  "name": "shop-api"\n}\n' > package.json; echo PORT=3000 > config.env; echo v1 > server.js
git add . && git commit -qm one; echo v2 > server.js; git commit -qam two; git tag zip-day; echo v3 > server.js; git commit -qam three
cd .. && mkdir shop && git -C team archive zip-day | tar -x -C shop
echo PORT=8080 > shop/config.env; echo mine > shop/notes.txt

git clone -q -c core.autocrlf=true team fresh
mv fresh/.git shop/ && cd shop && git reset -q "$(git rev-parse zip-day)" 2>/dev/null
git status --porcelain 2>/dev/null | grep -q '^ M package.json$' || fail "the phantom M did not show up, so this test proves nothing"

if [ "$__{1:-}" != --no-fix ]; then
  for f in package.json; do [ "$(git hash-object "$f")" = "$(git rev-parse "HEAD:$f")" ] && git checkout -q -- "$f"; done
fi
got=$(git status --porcelain 2>/dev/null)
[ "$got" = $' M config.env\n?? notes.txt' ] || fail "left over: $(echo $got)"
echo PASS
~~~

## إيه اللي بيخلّي الحالة مفيدة بعد ٦ شهور

- **العَرَض بنص الرسالة**، لأنك هتدوّر بيه. «git بيخرّف» مش هتلاقيها تاني.
- **اللي رفضته وليه:** دي أكتر حتة بتوفّر وقت. من غيرها هتجرّب [[reset --hard]] تاني بعد سنة.
- **سكربت بيعيد المشكلة من الصفر:** لو مقدرتش تعيدها، يبقى لسه معرفتش السبب.
- **أسامي مخترعة:** عشان تقدر تبعتها لأي حد أو تنشرها.

## كل حالة اختبار على GitHub Actions

~~~yaml .github/workflows/cases.yml
name: cases
on: [push]
jobs:
  test:
    strategy:
      matrix: { os: [ubuntu-latest, windows-latest] }
    runs-on: $__{{ matrix.os }}
    defaults: { run: { shell: bash } }
    steps:
      - uses: actions/checkout@v7
      - run: for t in cases/test-*.sh; do echo "== $t"; bash "$t" || exit 1; done
~~~

السكربت نفسه اتجرّب على ويندوز وUbuntu. ملف الـ workflow مكتوب من توثيق GitHub Actions.` },
      ],
      n: R`حالات حصلت فعلًا واتعادت في معمل بأسامي مخترعة: فولدر نازل ZIP عايز يبقى ريبو من غير ما يخسر تعديل، وملف git بيقول إنه اتغيّر وهو مااتغيّرش، ونسخة تجربة فيها ملفات الريبو بس. كل حالة: العَرَض، والفحوصات بالترتيب، والسبب، والحل، والبدايل اللي اترفضت، والتأكيد، والوقاية`,
      items: [
        {
          cmd: "فولدر ZIP لريبو git",
          title: "نزّلت المشروع ZIP واشتغلت عليه: إزاي يبقى ريبو من غير ما تخسر حاجة؟",
          learn: R`تربط فولدر من غير تاريخ بالـ remote، وتعرف هو أنهي commit، وتحدّثه لآخر نسخة وتعديلاتك سليمة.`,
          out: R`[[git status -sb]] بيقول [[## main...origin/main]] وتعديلاتك بس هي اللي ظاهرة.`,
          desc: R`لما تنزّل مشروع من GitHub بزرار «Download ZIP» بتاخد الملفات بس، من غير فولدر [[.git]] (يعني من غير تاريخ ولا remote). فلو اشتغلت عليه وبعدين عايز آخر تحديثات، [[git pull]] هيقولك [[fatal: not a git repository]]. والحل: تجيب التاريخ من clone جديد، وتعرف فولدرك بيطابق أنهي commit، وتركّب التاريخ عليه **من غير ما يتلمس ولا ملف**، وبعدين تحدّث.

الخطوات بالترتيب:
1. [[git clone]] في فولدر مؤقت جنب فولدرك (أو [[gh repo clone]]).
2. قارن فولدرك بكل commit بـ [[git --git-dir=fresh/.git --work-tree=<فولدرك> diff --shortstat <commit>]]: أقل فرق = نسختك.
3. انقل [[.git]] لفولدرك، و [[git reset <commit>]] من غير [[--hard]]: بيحرّك الـ HEAD والـ index بس، والملفات مبتتلمسش.
4. [[git merge --ff-only origin/main]]: هات اللي نزل بعد كده.

وأخطر غلطة هنا [[git reset --hard]]: بيرجّع كل الملفات لنسخة الـ commit، فتعديلاتك بتتمسح من غير سؤال. هنشوفها بعينينا في المعمل.`,
          example: R`# ١) نسخة نضيفة في فولدر مؤقت جنب فولدرك
git clone https://github.com/ali/shop-api.git fresh
# ٢) فولدرك بيطابق أنهي commit؟ أقل فرق هو نسختك
for c in $(git -C fresh rev-list main); do echo "$(git -C fresh log -1 --format='%h %s' $c) => $(git --git-dir=fresh/.git --work-tree=shop-api-main diff --shortstat $c)"; done
# ٣) انقل التاريخ لفولدرك، وقف على الـ commit ده من غير ما تلمس ملف
mv fresh/.git shop-api-main/
rm -rf fresh
cd shop-api-main
git reset 170fc98
git status --short
# ٤) هات اللي نزل بعد نسختك
git merge --ff-only origin/main
git status -sb`,
          lines: [
            R`[[git clone]] بينزّل الريبو كله بتاريخه في فولدر اسمه [[fresh]]. ده فولدر مؤقت هناخد منه [[.git]] بس. ولو الريبو private ومعاك [[gh]]: [[gh repo clone ali/shop-api fresh]] نفس الحاجة.`,
            R`[[git -C fresh rev-list main]] بيطبع هاش كل commit على main من الأحدث للأقدم. ولكل واحد بنقارنه بفولدرك: [[--git-dir]] بيقول لـ git «التاريخ هنا»، و [[--work-tree]] بيقول «والملفات هنا»، و [[diff --shortstat $c]] بيقارن الـ commit ده بالملفات ويطبع سطر واحد بالعدد.`,
            R`بنقل فولدر التاريخ ([[.git]]) جوه فولدرك. من اللحظة دي فولدرك بقى ريبو.`,
            R`[[fresh]] فاضل فيه نسخة ملفات مالهاش لازمة (التاريخ اتنقل)، فبنمسحه.`,
            R`ندخل فولدرنا عشان باقي الأوامر تشتغل عليه.`,
            R`[[git reset <commit>]] من غير [[--hard]] (اسمه mixed): بيخلّي main والـ index يشاوروا على الـ commit اللي فولدرك بيطابقه، **والملفات على الديسك مبتتغيرش**.`,
            R`دلوقتي [[git status]] بيوري تعديلاتك انت بس: اللي غيّرته من ساعة ما نزّلت الـ ZIP.`,
            R`[[--ff-only]]: قدّم main لآخر commit في [[origin/main]] لو ده ممكن من غير merge commit، وإلا ارفض ومتغيّرش حاجة.`,
            R`[[-sb]] (short + branch): سطر أول فيه [[## main...origin/main]]، ولو مفيش [[behind]] ولا [[ahead]] يبقى انت على آخر نسخة.`,
          ],
          try: R`ابني المعمل اللي في الشرح (السكربت تحت «المعمل») في [[~/lab/gitcases]]، وامشي على الخطوات بالترتيب. قبل خطوة ٣ اكتب: هتقف على أنهي commit وليه؟ وبعد خطوة ٤ اتأكد إن [[config.env]] لسه فيه [[PORT=8080]].`,
          teach: R`## العَرَض

عندك فولدر [[shop-api-main]] نزل من GitHub بزرار «Download ZIP» من أسبوعين، وعدّلت فيه ([[config.env]] بقى [[PORT=8080]]، وعملت [[notes.txt]]). ودلوقتي الفريق رفع تحديثات وعايزها:

~~~text git pull
fatal: not a git repository (or any of the parent directories): .git
~~~

نقرا الرسالة: git بيدوّر على فولدر [[.git]] في الفولدر الحالي، ولو ملقاش بيطلع للي فوقه، لحد أول الديسك. ملقاش خالص، فالفولدر ده «مش ريبو». والـ ZIP اللي GitHub بيعمله هو بالظبط ناتج [[git archive]]: صورة الملفات في commit واحد، من غير [[.git]].

---

## المعمل: نعيد الحالة بأسامي مخترعة

اتجرّب على Git Bash في ويندوز (Git 2.56) وعلى [[ubuntu:24.04]] في Docker (Git 2.43). الـ [[origin]] هنا ريبو bare على الجهاز بدل GitHub، والسلوك هو هو:

~~~bash
mkdir -p ~/lab/gitcases && cd ~/lab/gitcases
git init -q --bare -b main origin/shop-api.git          # ده «GitHub»
git clone -q origin/shop-api.git team && cd team        # زميلك
printf 'PORT=3000\nDB_HOST=localhost\n' > config.env
printf 'console.log("shop-api v1");\n' > server.js
printf '# shop-api\n' > README.md
printf '{\n  "name": "shop-api",\n  "version": "1.0.0"\n}\n' > package.json
git add . && git commit -qm "first version"
printf 'console.log("shop-api v2");\n' > server.js && git commit -qam "server v2"
git tag zip-day                                         # يوم ما نزّلت الـ ZIP
printf '# shop-api\nRun: node server.js\n' > README.md && git commit -qam "README: how to run"
mkdir routes && printf 'module.exports = [];\n' > routes/orders.js && git add . && git commit -qm "orders route"
printf 'console.log("shop-api v3");\n' > server.js && git commit -qam "server v3"
git push -q origin main && cd ..
git -C team archive --format=zip --prefix=shop-api-main/ zip-day > shop.zip && unzip -q shop.zip
printf 'PORT=8080\nDB_HOST=localhost\n' > shop-api-main/config.env     # تعديلك
printf 'my notes\n' > shop-api-main/notes.txt                         # ملف جديد بتاعك
~~~

- [[git init --bare]]: ريبو من غير ملفات شغل، بس تاريخ. ده شكل الريبو اللي على GitHub من جوه.
- [[git archive --format=zip --prefix=shop-api-main/ zip-day]]: بيعمل ZIP لملفات الـ commit اللي عليه tag [[zip-day]]، وكل ملف جوه فولدر [[shop-api-main/]]. ده نفس اللي GitHub بيعمله لما تدوس «Download ZIP».

الهاشات عندك هتختلف (الهاش فيه الوقت واسمك)، فاقرا الهاشات من الناتج بتاعك.

---

## ٠. قبل أي حاجة: مين أنا، وأنهي ريبو؟

اسم الفولدر بيقول نص الحكاية: [[shop-api-main]] = ريبو [[shop-api]] من branch [[main]] (GitHub بيسمّي الـ ZIP كده). ولو الريبو private لازم تعرف حسابك ليه صلاحية عليه. بـ [[gh]] (من الوثائق الرسمية لـ GitHub CLI، الأوامر دي محتاجة حساب فمش في المعمل):

~~~bash
gh api user --jq .login          # انت داخل بأنهي حساب
gh repo list ali --limit 50      # ريبوهات الحساب ده
~~~

[[gh api user]] بيكلّم GitHub API ويرجّع JSON عن حسابك، و [[--jq .login]] بيطلّع منه حقل [[login]] بس (اسم المستخدم). و [[gh repo list]] بيطبع اسم كل ريبو ووصفه و public/private.

---

## ١. نسخة نضيفة في فولدر مؤقت

~~~bash
git clone -q origin/shop-api.git fresh
git -C fresh log --format='%h %ad %s' --date=short
~~~

~~~text الناتج
d421a66 2026-10-19 server v3
c10a4ea 2026-10-18 orders route
64b8703 2026-10-13 README: how to run
170fc98 2026-10-04 server v2
bda0211 2026-10-04 first version
~~~

ليه فولدر **جنب** فولدرك ومش جواه؟ عشان أي حاجة تحصل هنا متلمسش ملفاتك. و [[-C fresh]] معناها «اشتغل كأنك واقف جوه [[fresh]]» من غير [[cd]].

---

## ٢. إيه اللي مختلف؟ وأول فخ: [[git diff --no-index]]

[[git diff --no-index A B]] بيقارن أي فولدرين حتى لو مش ريبو. جرّبناه:

~~~text git diff --no-index --stat shop-api-main fresh (آخر السطور)
 /dev/null => fresh/.git/refs/remotes/origin/HEAD   |   1 +
 {shop-api-main => fresh}/README.md                 |   1 +
 {shop-api-main => fresh}/config.env                |   2 +-
 shop-api-main/notes.txt => /dev/null               |   1 -
 /dev/null => fresh/routes/orders.js                |   1 +
 {shop-api-main => fresh}/server.js                 |   2 +-
 48 files changed, 946 insertions(+), 3 deletions(-)
~~~

[[48 files]]؟ عندنا ٥ ملفات! بص فوق: [[fresh/.git/...]]. الـ [[--no-index]] مبيعرفش إن [[.git]] حاجة خاصة، فقارن كل ملفات التاريخ كمان. والبديل اللي بيتجاهله ([[diff]] بتاع GNU، موجود في Git Bash ولينكس):

~~~bash
diff -rq -x .git shop-api-main fresh
~~~

~~~text الناتج
Files shop-api-main/README.md and fresh/README.md differ
Files shop-api-main/config.env and fresh/config.env differ
Only in shop-api-main: notes.txt
Only in fresh: routes
Files shop-api-main/server.js and fresh/server.js differ
~~~

[[-r]] جوه الفولدرات، و [[-q]] قول «مختلف» من غير التفاصيل، و [[-x .git]] استبعد أي حاجة اسمها [[.git]]. بس ده بيقارن بـ**آخر** نسخة. ٣ ملفات مختلفة: مين فيهم انت غيّرته، ومين الفريق غيّره بعد ما نزّلت؟ مش باين. محتاجين نقارن بكل commit.

---

## ٣. فولدرك بيطابق أنهي commit؟

~~~bash
for c in $(git -C fresh rev-list main); do
  echo "$(git -C fresh log -1 --format='%h %s' $c) => $(git --git-dir=fresh/.git --work-tree=shop-api-main diff --shortstat $c)"
done
~~~

نفكّه من جوه لبرة:

| الحتة | معناها |
|---|---|
| [[git -C fresh rev-list main]] | هاش كل commit على main، سطر لكل واحد، الأحدث الأول. ده أمر plumbing ناتجه ثابت للسكربتات |
| [[for c in $(...); do ... done]] | لف على الهاشات، وفي كل لفة الهاش في [[$c]] |
| [[git -C fresh log -1 --format='%h %s' $c]] | الهاش المختصر ورسالة الـ commit ده بس ([[-1]] = واحد) |
| [[--git-dir=fresh/.git]] | التاريخ والـ objects من هنا |
| [[--work-tree=shop-api-main]] | والملفات اللي هنقارن بيها من هنا: فولدرك |
| [[diff --shortstat $c]] | قارن الـ commit ده بالملفات، واطبع سطر ملخص واحد |

~~~text الناتج
d421a66 server v3 =>  4 files changed, 2 insertions(+), 4 deletions(-)
c10a4ea orders route =>  3 files changed, 1 insertion(+), 3 deletions(-)
64b8703 README: how to run =>  2 files changed, 1 insertion(+), 2 deletions(-)
170fc98 server v2 =>  1 file changed, 1 insertion(+), 1 deletion(-)
bda0211 first version =>  2 files changed, 2 insertions(+), 2 deletions(-)
~~~

### إزاي عرفنا إنه [[170fc98]]؟

اقرا الرقم: كل ما تبعد عن نسختك الفرق بيكبر في الاتجاهين. [[170fc98]] فيه **ملف واحد** مختلف، وده [[config.env]] اللي انت عدّلته (سطر اتشال وسطر اتحط: [[PORT]]). ومطابق للـ tag [[zip-day]]. و [[notes.txt]] مش محسوب لأن [[diff]] بيقارن الملفات اللي git يعرفها بس، والملفات الجديدة (untracked) هتظهر بعدين في [[git status]].

ولو لقيت commit فرقه **صفر**، يبقى فولدرك نسخة منه بالظبط ومعملتش فيه أي تعديل.

> الأوامر اللي بتطبع على stderr (زي تحذير [[LF will be replaced by CRLF]] على ويندوز) مش بتأثر على الناتج. لو زحمت الشاشة ضيف [[2>/dev/null]] للـ [[diff]].

---

## ٤. ركّب التاريخ: [[mv]] وبعدين [[git reset <commit>]]

~~~bash
test -d shop-api-main/.git && echo "already a repo, stop"
mv fresh/.git shop-api-main/
rm -rf fresh
cd shop-api-main
git reset 170fc98
git status --short
~~~

~~~text الناتج
Unstaged changes after reset:
M	config.env
 M config.env
 M package.json
?? notes.txt
~~~

- [[test -d ... && echo]]: لو فولدرك فيه [[.git]] أصلًا اقف، متكتبش فوقه.
- [[git reset 170fc98]] من غير [[--hard]] بيعمل حاجتين بس: main بقى بيشاور على [[170fc98]]، والـ index بقى نسخة منه. **ولا ملف على الديسك اتغيّر.**
- [[ M config.env]] تعديلك، و [[?? notes.txt]] ملفك الجديد. ده بالظبط اللي عملته.
- و [[ M package.json]]؟ انت ملمستوش. ده M وهمي على ويندوز بس، وليه درس لوحده: «M والـ diff فاضي». على Ubuntu مظهرش خالص.

### ليه منعملش [[git status]] على طول بعد [[mv]]؟

جرّبناها: [[.git]] اللي جاي من الـ clone واقف على آخر commit، فـ git بيقارن ملفاتك القديمة بآخر نسخة:

~~~text git status (بعد mv ومن غير reset)
On branch main
Your branch is up to date with 'origin/main'.
 M README.md
 M config.env
 M package.json
 D routes/orders.js
 M server.js
?? notes.txt
~~~

[[up to date]] وكأن كل حاجة تمام! بس لو عملت [[git commit -a]] هنا هتعمل commit بيرجّع [[server.js]] لـ v2 ويمسح [[routes/orders.js]]: يعني بتلغي شغل الفريق من غير ما تحس. عشان كده لازم الـ reset على الـ commit الصح الأول.

---

## ٥. هات الجديد: [[git merge --ff-only origin/main]]

~~~text git merge --ff-only origin/main
Updating 170fc98..d421a66
Fast-forward
 README.md        | 1 +
 routes/orders.js | 1 +
 server.js        | 2 +-
 3 files changed, 3 insertions(+), 1 deletion(-)
 create mode 100644 routes/orders.js
~~~

~~~text git status -sb
## main...origin/main
 M config.env
?? notes.txt
~~~

- [[Updating 170fc98..d421a66]]: من نسختك لآخر نسخة. احفظ الرقمين دول: [[git log 170fc98..HEAD]] بيوريك اللي نزل (درس «git log»).
- [[Fast-forward]]: main اتقدّم لقدام بس، من غير merge commit.
- و [[config.env]] لسه [[PORT=8080]]: الـ merge مالمسوش لأن ولا commit جديد غيّره.

### ولو الفريق غيّر ملف انت كمان غيّرته؟

عدّلنا [[README.md]] في الفولدر وجرّبنا:

~~~text الناتج
error: Your local changes to the following files would be overwritten by merge:
	README.md
Please commit your changes or stash them before you merge.
Aborting
~~~

ده git بيحميك: رفض ومغيّرش ولا حاجة. الحل: [[git stash]] وبعدين [[git merge --ff-only origin/main]] وبعدين [[git stash pop]]، أو [[git commit]] لتعديلاتك الأول. ولو التعديلين في نفس السطور هيطلع conflict عادي ([[CONFLICT (content): Merge conflict in README.md]])، ويتحل زي درس «الـ conflicts»، و [[git stash pop]] بيسيب الـ stash موجود ([[The stash entry is kept]]) لحد ما تخلّص.

---

## ٦. الطرق اللي اترفضت، وليه (كلها اتجرّبت في المعمل)

| الطريقة | اللي حصل فعلًا | الحكم |
|---|---|---|
| [[mv]] وبعدين [[git reset --hard origin/main]] | [[HEAD is now at d421a66 server v3]]، و [[config.env]] رجع [[PORT=3000]]. تعديلك راح، و [[notes.txt]] بس اللي فضل لأنه untracked | ❌ بيمسح شغلك من غير سؤال |
| انسخ ملفاتك فوق الـ clone ([[cp -r shop-api-main/. fresh/]]) | [[git status]] في [[fresh]]: [[M README.md]] و [[M server.js]]، و [[git diff server.js]] بيقول [[-v3]] و [[+v2]] | ❌ بيرجّع شغل الفريق لورا بهدوء |
| [[mv]] و [[git commit -a]] على طول | commit بيلغي ٣ commits بتوع الفريق ويمسح [[routes/orders.js]] | ❌ نفس المشكلة بس اتسجلت في التاريخ |
| [[git init]] جديد و [[git push --force]] | التاريخ اللي على GitHub يتمسح ويتحط مكانه commit واحد | ❌ أسوأ واحدة: بتأذي الفريق كله |
| clone جديد وتنقل تعديلاتك بإيدك | بيشتغل، بس لازم تفتكر كل ملف عدّلته، وسهل تنسى واحد | ⚠️ ينفع لو عدّلت ملف أو اتنين |
| [[git reset <commit>]] (mixed) و [[--ff-only]] | تعديلاتك بس هي اللي ظاهرة، والجديد نزل | ✅ |

---

## ٧. اتأكد إنها اتحلّت

~~~bash
git status -sb                    # أول سطر: ## main...origin/main من غير behind
git log --oneline -1              # نفس آخر commit على GitHub
git diff --stat                   # الملفات اللي انت عدّلتها بس
git remote -v                     # origin رايح للريبو الصح
~~~

---

## ٨. متتكررش

- لما تحتاج مشروع هتشتغل عليه: [[git clone]] مش ZIP. ولو المساحة مشكلة: [[git clone --depth 1]] بينزّل آخر commit بس، وتقدر تجيب الباقي بعدين بـ [[git fetch --unshallow]].
- لو لازم ZIP (مثلًا من جهاز مفيهوش git): نزّله من صفحة commit معين، الاسم بيبقى [[shop-api-<hash>]]، فتعرف هو أنهي commit من غير مقارنة.

---

## على PowerShell

نفس أوامر git، بس اللوب والنقل بشكل PowerShell (اتجرّب في 7.6 و 5.1 على نفس المعمل، ونفس الأرقام):

~~~powershell
foreach ($c in git -C fresh rev-list main) {
  "$($c.Substring(0,7)) => $(git --git-dir=fresh/.git --work-tree=shop-api-main diff --shortstat $c 2>$null)"
}
Move-Item fresh\.git shop-api-main\
Remove-Item -Recurse -Force fresh
~~~

وخد بالك: لو حطيت [[| Select-Object -Last 3]] بعد قفلة الـ [[foreach]] هيطلعلك [[An empty pipe element is not allowed]]. ده فخ ليه شرح في تاب PowerShell (درس «foreach / for / while»).

---

## الخلاصة

| الخطوة | الأمر | ليه |
|---|---|---|
| تاريخ نضيف | [[git clone ... fresh]] | جنب فولدرك، مش جواه |
| أنهي commit | لوب [[--git-dir]] و [[--work-tree]] و [[diff --shortstat]] | أقل فرق = نسختك |
| ركّب | [[mv fresh/.git]] و [[git reset <commit>]] | mixed: الملفات متتلمسش |
| حدّث | [[git merge --ff-only origin/main]] | بيرفض بدل ما يخلط |
| اتأكد | [[git status -sb]] | [[## main...origin/main]] |

> [[reset --hard]] عمره ما يكون أول خطوة في فولدر فيه شغل مش متسجّل.`,
          ref: [
            { t: R`git-reset`, url: "https://git-scm.com/docs/git-reset" },
            { t: R`git: --git-dir و --work-tree`, url: "https://git-scm.com/docs/git#Documentation/git.txt---work-treeltpathgt" },
            { t: R`git-merge: --ff-only`, url: "https://git-scm.com/docs/git-merge" },
            { t: R`GitHub Docs: Downloading source code archives`, url: "https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives" },
          ],
          pre: [{ to: "git/git reset", why: R`الفرق بين [[--soft]] والعادي و [[--hard]] هو قلب الحل` }, "git/git remote / push / pull", "git/git diff"],
          deep: {
            why: R`الـ ZIP بيديك الملفات من غير تاريخ، والتاريخ هو اللي بيخلّي git يعرف إيه اللي انت غيّرته وإيه اللي الفريق غيّره. من غيره أي «تحديث» هو تخمين، وأغلب التخمينات بتمسح حاجة: يا شغلك ([[reset --hard]]) يا شغل الفريق (نسخ فوق الـ clone).`,
            how: R`git بيفصل تلات حاجات: الـ objects (التاريخ في [[.git]])، والـ index (اللقطة الجاية)، والـ working tree (الملفات). [[--git-dir]] و [[--work-tree]] بيخلّوك تركّب أي تاريخ على أي فولدر ملفات. و [[git reset]] ليه ٣ درجات: [[--soft]] بيحرّك الـ HEAD بس، و [[--mixed]] (الافتراضي) الـ HEAD والـ index، و [[--hard]] التلاتة ومنهم ملفاتك. إحنا محتاجين الـ HEAD والـ index يقفوا على نسختك، والملفات زي ما هي، فـ mixed بالظبط.`,
            when: R`أي فولدر مشروع مفيهوش [[.git]] وفيه شغل: ZIP من GitHub، أو نسخة اتبعتت على فلاشة، أو فولدر اتنسخ من سيرفر. ونفس اللوب ينفع تعرف بيه سيرفر شغّال على أنهي commit لو حد رفع الملفات بإيده.`,
            mistakes: R`[[reset --hard]] كأول خطوة. و [[git status]] بعد [[mv]] على طول وتصدّق [[up to date]]. و [[git diff --no-index]] على فولدر فيه [[.git]] فتغرق في ملفات التاريخ. وتعمل الـ clone **جوه** فولدرك فيبقى ريبو جوه ريبو. وتنسى إن الملفات الجديدة (untracked) مش بتظهر في [[diff]]، فتفتكر مفيش تعديلات وهي موجودة في [[git status]].`
          },
          sol: R`الـ commit اللي فرقه [[1 file changed]] (عندنا [[170fc98 server v2]]) هو نسختك، والملف الواحد ده [[config.env]] اللي عدّلته.

بعد [[git reset 170fc98]]: [[git status --short]] فيه [[ M config.env]] و [[?? notes.txt]] (وعلى ويندوز [[ M package.json]] كمان، وده الـ M الوهمي اللي ليه درس لوحده).

بعد [[git merge --ff-only origin/main]]: [[Fast-forward]]، و [[git status -sb]] أول سطر [[## main...origin/main]]، و [[cat config.env]] لسه [[PORT=8080]]، و [[ls routes]] فيه [[orders.js]] اللي نزل جديد.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تشغّل: [[git reset --soft]] و [[git reset]] و [[git reset --hard]]، كل واحد بيغيّر أنهي من التلاتة (HEAD، والـ index، والملفات)؟ وأنهي فيهم ينفع في الحالة دي وليه؟ وبعدين اتأكد من [[git reset -h]].`, done: R`كتبت جدول ٣×٣ صح ([[--soft]] HEAD بس، والعادي HEAD والـ index، و [[--hard]] التلاتة)، واخترت العادي لأنه الوحيد اللي بيوقّف الـ index على نسختك من غير ما يلمس الملفات.`, sol: R`## الجدول

| الأمر | HEAD (وانت واقف على أنهي commit) | الـ index (اللقطة الجاية) | الملفات على الديسك |
|---|---|---|---|
| [[git reset --soft <commit>]] | بيتنقل | زي ما هو | زي ما هي |
| [[git reset <commit>]] (اسمه الكامل [[--mixed]]) | بيتنقل | بيبقى زي الـ commit | زي ما هي |
| [[git reset --hard <commit>]] | بيتنقل | بيبقى زي الـ commit | **بتتكتب من جديد، وتعديلاتك بتضيع** |

والتأكيد من git نفسه:

~~~text git reset -h
    --mixed               reset HEAD and index
    --soft                reset only HEAD
    --hard                reset HEAD, index and working tree
~~~

## ليه العادي هو الصح هنا

بعد [[mv]] الـ HEAD والـ index واقفين على **آخر** نسخة، وملفاتك من نسخة **أقدم**. إحنا عايزين الاتنين يرجعوا لنسختك، من غير ما حد يلمس الملفات.

- **[[--soft]] ميكفيش:** الـ HEAD هيرجع، بس الـ index لسه فيه آخر نسخة. فهتلاقي شغل الفريق كله ظاهر كأنه تعديلات انت جهّزتها للـ commit.
- **[[--hard]] بيمسح:** بيكتب ملفات الـ commit فوق ملفاتك، و [[PORT=8080]] بيرجع [[PORT=3000]]. وملف متعدّل عمره ما دخل commit ولا [[add]] مفيش حاجة في git بترجّعه.
- **العادي:** الاتنين بيرجعوا، والملفات متتلمسش. فالفرق اللي بيظهر بعده هو تعديلاتك انت وبس.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: في المعمل، لو عملت [[mv]] و [[git reset c10a4ea]] (commit «orders route») بدل [[170fc98]]، [[git status --short]] هيطلّع إيه؟ اكتب توقعك سطر سطر، وبعدين ابني المعمل تاني وجرّب.`, done: R`توقعت إن [[README.md]] هيظهر [[M]] و [[routes/orders.js]] [[D]] (لأن الـ commit ده فيه حاجات فولدرك مفيهاش) جنب [[config.env]]، و [[server.js]] **مش** هيظهر (لسه v2 في الـ commit ده)، وعلى ويندوز [[package.json]] الوهمي، والناتج طابق، وتقدر تقول ليه الـ commit ده غلط من غير ما تبص على اللوب.`, sol: R`## الناتج

~~~text git status --short
 M README.md
 M config.env
 M package.json
 D routes/orders.js
?? notes.txt
~~~

(سطر [[package.json]] على ويندوز بس، وده الـ M الوهمي بتاع الدرس اللي بعد ده.)

## سطر سطر

- **[[ M README.md]]:** الـ commit ده فيه سطر [[Run: node server.js]]، وفولدرك أقدم منه ومفيهوش السطر. git شايفها إنك **شلت** السطر.
- **[[ D routes/orders.js]]:** الملف اتضاف في الـ commit ده، وفولدرك عمره ما كان فيه. git شايفها إنك **مسحته**.
- **[[ M config.env]]:** تعديلك الحقيقي.
- **[[?? notes.txt]]:** ملفك الجديد.
- **[[server.js]] مش موجود في القايمة:** الـ commit ده لسه فيه v2، وده اللي عندك. v3 جه في الـ commit اللي بعده.

## تعرف منين إن الـ commit غلط

السؤال اللي بيكشفها: **«أنا عملت التعديلات دي؟»** انت ممسحتش [[routes/orders.js]]، ولا تعرف بيه أصلًا. أي سطر [[D]] على ملف عمرك ما شفته معناه إنك واقف على commit أحدث من نسختك.

والخطر لو كمّلت: [[git commit -a]] هيسجّل إنك مسحت شغل زميلك.` },
            { lvl: 'تطبيق', t: R`صلّح السكربت البايظ ده: بيعمل clone **جوه** الفولدر، وبيعمل [[reset --hard]]: [[cd shop-api-main && git clone ../origin/shop-api.git . 2>/dev/null; git init && git remote add origin ../origin/shop-api.git && git fetch && git reset --hard origin/main]]. اكتب نسخة آمنة بنفس فكرة الدرس.`, done: R`النسخة بتاعتك بتعمل الـ clone في فولدر جنب الفولدر، وبتلاقي الـ commit باللوب، وبتعمل reset من غير [[--hard]]. وعلى معمل جديد [[cat config.env]] في الآخر بيطبع [[PORT=8080]]، والسكربت القديم بيطبع [[PORT=3000]].`, sol: R`## القديم بيعمل إيه

~~~text cat config.env (بعد السكربت القديم)
PORT=3000
DB_HOST=localhost
~~~

[[PORT=8080]] راح. والمشكلة حصلت على خطوتين:

- **[[git clone … .]] جوه فولدر فيه ملفات:** بيرفض، والرفض مستخبي ورا [[2>/dev/null]]. وبعده [[;]] مش [[&&]]، فالسكربت كمّل كأن مفيش حاجة.
- **[[git init]] بعده [[reset --hard origin/main]]:** كتب آخر نسخة فوق كل ملفاتك.

## النسخة الآمنة

~~~bash safe.sh
set -e
git clone -q origin/shop-api.git fresh                    # جنب الفولدر، مش جواه
best=$(for c in $(git -C fresh rev-list main); do
  echo "$(git --git-dir=fresh/.git --work-tree=shop-api-main diff --name-only "$c" 2>/dev/null | wc -l) $c"
done | sort -n | head -1 | cut -d' ' -f2)                # أقل فرق
mv fresh/.git shop-api-main/ && rm -rf ./fresh
cd shop-api-main
git reset "$best"                                         # من غير --hard
git merge --ff-only origin/main
~~~

الناتج على معمل جديد:

~~~text bash safe.sh
Unstaged changes after reset:
M	config.env
M	package.json
Updating 170fc98..d421a66
Fast-forward
 README.md        | 1 +
 routes/orders.js | 1 +
 server.js        | 2 +-
 3 files changed, 3 insertions(+), 1 deletion(-)
 create mode 100644 routes/orders.js
~~~

و [[cat shop-api-main/config.env]] بيطبع [[PORT=8080]].

## الشرح

- **[[set -e]]:** أول أمر يفشل يوقف السكربت. ده اللي كان ناقص في القديم.
- **اللوب:** بيطبع سطر لكل commit: عدد الملفات المختلفة وبعده الهاش. [[sort -n]] بيرتّب بالرقم، و [[head -1]] بياخد الأقل، و [[cut -d' ' -f2]] بياخد الهاش من السطر.
- **[[git reset "$best"]]** من غير [[--hard]]: بيحرّك الـ HEAD والـ index بس.
- **[[merge --ff-only]]:** لو فيه ملف انت عدّلته والفريق عدّله، بيرفض وبيسيب كل حاجة مكانها.

**الغلط المشهور:** [[2>/dev/null]] على أمر ممكن يفشل. بتخفي الرسالة الوحيدة اللي كانت هتقولك إن فيه مشكلة. استخدمها بس لما تكون عارف بالظبط إيه اللي بتخفيه.` },
            { lvl: 'تطبيق', t: R`حالة «الفريق عدّل نفس الملف»: في المعمل، قبل خطوة ٥ عدّل [[README.md]] في فولدرك. شغّل [[git merge --ff-only origin/main]] واقرا الرسالة، وبعدين وصّل لآخر نسخة **وتعديلك موجود** بـ [[git stash]].`, done: R`شفت [[would be overwritten by merge]] بنص الرسالة، وبعد [[stash]] و [[merge]] و [[stash pop]] حليت الـ conflict في [[README.md]] وفيه السطرين، و [[git stash list]] فاضي بعد ما عملت [[git stash drop]].`, sol: R`## الرفض

~~~text git merge --ff-only origin/main
error: Your local changes to the following files would be overwritten by merge:
	README.md
Please commit your changes or stash them before you merge.
Aborting
Updating 170fc98..d421a66
~~~

git بيقول اسم الملف بالظبط، و [[Aborting]] معناها إن مفيش أي ملف اتغيّر. ده سلوك مفيد مش عطل: الفريق غيّر [[README.md]] وانت غيّرته، ولو كمّل كان هيكتب فوق تعديلك.

## الوصول لآخر نسخة وتعديلك موجود

~~~bash
git stash                           # شيل تعديلاتك على جنب
git merge --ff-only origin/main     # دلوقتي مفيش حاجة تتعارض
git stash pop                       # رجّع تعديلاتك فوق الجديد
~~~

الأخير قال:

~~~text
Auto-merging README.md
CONFLICT (content): Merge conflict in README.md
…
The stash entry is kept in case you need it again.
~~~

و [[README.md]] بقى فيه النسختين:

~~~text README.md
# shop-api
<<<<<<< Updated upstream
Run: node server.js
=======
Ask Ali for the password.
>>>>>>> Stashed changes
~~~

[[Updated upstream]] هي نسخة الفريق، و [[Stashed changes]] هي بتاعتك. الاتنين مطلوبين، فامسح سطور العلامات التلاتة وسيب السطرين، وبعدها:

~~~bash
git restore --staged README.md      # الـ conflict اتحل
git stash drop                      # النسخة اللي git سابها احتياطي
git stash list                      # مش بيطبع حاجة
~~~

~~~text
Dropped refs/stash@{0} (2c22d25f82c7641b0d05f17243fd051a83f44e5c)
 M README.md
M  config.env
?? notes.txt
~~~

## حاجتين تاخد بالك منهم

- **[[stash pop]] مسحش الـ stash المرة دي.** لما يحصل conflict، git بيسيب النسخة احتياطي. عشان كده بتعمل [[drop]] بإيدك، بس **بعد** ما تتأكد إن الملف مظبوط.
- **[[M ]] قدام [[config.env]]** (الحرف في العمود الأول) معناها متجهّز للـ commit. ده من [[pop]] لما بيحصل conflict. لو مش عايزه كده: [[git restore --staged config.env]].` },
            { lvl: 'تحدي', t: R`ابني [[which-commit.sh <clone> <folder>]]: بيطبع لكل commit عدد الملفات المختلفة (من [[--shortstat]] أو [[--name-only | wc -l]])، وفي الآخر [[best: <hash> (<n> files)]] بأقل رقم. ولو فيه commit فرقه صفر يطبع [[exact match]].`, done: R`على المعمل بيطبع [[best: 170fc98 (1 files)]] (بالهاش بتاعك)، ولو رجّعت [[config.env]] لـ [[PORT=3000]] بيطبع [[exact match]] على نفس الـ commit.`, sol: R`## الكود

~~~bash which-commit.sh
#!/usr/bin/env bash
# which-commit.sh CLONE FOLDER: which commit does this folder look like?
set -euo pipefail
clone=$__{1:?clone} folder=$__{2:?folder}
[ -d "$clone/.git" ] && [ -d "$folder" ] || { echo "usage: which-commit.sh CLONE FOLDER" >&2; exit 2; }

best='' least=''
while read -r hash subject; do
  n=$(git --git-dir="$clone/.git" --work-tree="$folder" diff --name-only "$hash" 2>/dev/null | wc -l)
  printf '%3d  %s  %s\n' "$n" "$hash" "$subject"
  if [ -z "$best" ] || [ "$n" -lt "$least" ]; then best=$hash least=$n; fi
done < <(git -C "$clone" log --format='%h %s' main)

if [ "$least" -eq 0 ]; then echo "exact match: $best"
else echo "best: $best ($((least)) files)"; fi
~~~

## الناتج

~~~text bash which-commit.sh fresh shop-api-main
  4  d421a66  server v3
  3  c10a4ea  orders route
  2  64b8703  README: how to run
  1  170fc98  server v2
  2  bda0211  first version
best: 170fc98 (1 files)
~~~

ولو رجّعت [[config.env]] لـ [[PORT=3000]]، كل الأرقام بتقل واحد، والسطر الأخير [[exact match: 170fc98]].

## الشرح

- **[[--git-dir]] و [[--work-tree]]:** التاريخ من الـ clone، والملفات من فولدرك. فبتقارن الاتنين من غير ما تنقل حاجة.
- **[[done < <(git log …)]]** مش [[git log … | while]]: مع الـ pipe، اللوب بيشتغل في shell لوحده، و [[best]] و [[least]] بيضيعوا أول ما يخلص.
- **[[$((least))]]:** [[wc -l]] على الماك بيطبع الرقم بمسافات قبله، والعملية الحسابية بتشيلها.
- **[[-lt]] مش [[-le]]:** لو اتنين commits ليهم نفس الفرق، بياخد أول واحد قابله، يعني الأحدث.

## جرّبها غلط

الملفات الجديدة (untracked) زي [[notes.txt]] مش محسوبة، لأن [[git diff]] مش بيشوفها. وده المطلوب: هي ملفاتك انت، وموجودة قدام كل commit بنفس الشكل، فمش هتفرّق بين واحد والتاني.` },
            { lvl: 'تحدي', t: R`اشرحها لزميل في ٥ سطور: ليه [[git status]] بعد [[mv]] على طول قال [[Your branch is up to date]] مع إن الفولدر قديم ٣ commits؟ وإيه اللي كان هيحصل لو عمل [[git commit -a && git push]]؟`, done: R`الشرح فيه: [[.git]] جاي من clone واقف على آخر commit، فـ «up to date» بتقارن الـ branch بالـ remote مش الملفات بالـ branch؛ والملفات القديمة ظاهرة كتعديلات بترجّع الكود لورا؛ والـ push كان هيعمل commit بيلغي شغل الفريق ويمسح [[routes/orders.js]].`, sol: R`## الخمس سطور

1. [[.git]] اللي نقلته جاي من clone لسه نازل، يعني الـ branch بتاعه واقف على آخر commit.
2. «up to date with origin/main» بتقارن حاجتين جوه [[.git]]: [[main]] و [[origin/main]]. ملفاتك مش داخلة في المقارنة دي خالص.
3. الفرق الحقيقي ظاهر تحتها: الملفات القديمة مكتوبة كأنها تعديلات منك.
4. [[git commit -a]] كان هيسجّل الفرق ده، يعني commit بيرجّع الكود لورا.
5. و [[git push]] كان هيعدّي من غير أي رفض، لأن الـ commit جديد فوق آخر واحد. والفريق يصحى يلاقي شغله اتشال.

## الدليل من المعمل

بعد [[mv]] على طول، من غير reset:

~~~text git status -sb
## main...origin/main
 M README.md
 M config.env
 M package.json
 D routes/orders.js
 M server.js
?? notes.txt
~~~

ولو عملت [[git commit -am 'my change']]:

~~~text git show --stat HEAD
my change

 README.md        | 1 -
 config.env       | 2 +-
 routes/orders.js | 1 -
 server.js        | 2 +-
 4 files changed, 2 insertions(+), 4 deletions(-)
~~~

انت غيّرت سطر واحد في [[config.env]]، والـ commit بيمسح ملف ويرجّع اتنين لورا. **العادة اللي بتحميك:** [[git show --stat]] قبل أي push، وتسأل على كل سطر «أنا عملت ده؟».` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
git init -q --bare -b main origin.git
git clone -q origin.git team 2>/dev/null && cd team
printf 'PORT=3000\n' > config.env && printf 'v1\n' > server.js
git add . && git commit -qm "first version"
printf 'v2\n' > server.js && git commit -qam "server v2" && git tag zip-day
printf 'v3\n' > server.js && git commit -qam "server v3"
git push -q origin main && cd ..
mkdir shop && git -C team archive zip-day | tar -x -C shop
printf 'PORT=8080\n' > shop/config.env
git clone -q origin.git fresh
for c in $(git -C fresh rev-list main); do echo "$(git -C fresh log -1 --format='%s' $c) => $(git --git-dir=fresh/.git --work-tree=shop diff --shortstat $c 2>/dev/null)"; done
mv fresh/.git shop/ && rm -rf fresh && cd shop
git reset -q "$(git log --format=%h -1 --grep='server v2')"
git merge -q --ff-only origin/main
git status -sb
cat config.env server.js`, expect: [R`server v2 =>  1 file changed`, R`## main...origin/main`, R`PORT=8080`, R`v3`] },
          ],
        },
        {
          cmd: "M والـ diff فاضي",
          title: "git status بيقول M على ملف، و git diff مش بيطلّع ولا سطر",
          learn: R`تثبت إن ملف «متغيّر» هو هو زي HEAD بالهاش، وتعرف السبب من حجم الملف في الـ index، وتصلّحه من غير ما تخسر تعديل حقيقي.`,
          out: R`[[git status]] فيه تعديلاتك الحقيقية بس.`,
          desc: R`أحيانًا [[git status]] يقولك [[M package.json]] وانت ملمستوش، و [[git diff package.json]] ميطلّعش حاجة خالص. ده مش ملف اتغيّر: ده الـ index (اللي فيه «كاش» لحجم ووقت كل ملف) مش مطابق للديسك. أشهر سبب على ويندوز: [[core.autocrlf=true]] (الافتراضي في Git for Windows) والملفات على الديسك LF، والـ index متسجّل فيه حجم نسخة CRLF.

التشخيص بالترتيب، من الأرخص للأدق:
1. [[git diff --stat]] و [[git diff --ignore-cr-at-eol --stat]]: الملف مش ظاهر في الاتنين؟ يبقى المحتوى مااتغيّرش حتى في نهايات السطور.
2. [[git hash-object <ملف>]] قصاد [[git rev-parse HEAD:<ملف>]]: نفس الهاش = نفس المحتوى بالظبط زي ما git هيخزّنه.
3. [[git ls-files --eol <ملف>]]: نهايات السطور في الـ index وعلى الديسك.
4. [[git ls-files --debug <ملف>]] و [[wc -c <ملف>]]: الحجم المتسجّل قصاد الحجم الحقيقي. هنا السبب.

والحل الآمن: [[git checkout -- <ملف>]] (أو [[git add <ملف>]]) **بس للملفات اللي الهاش بتاعها زي HEAD**، عشان ميتمسحش تعديل حقيقي.`,
          example: R`git status --short
git diff --stat
git diff --ignore-cr-at-eol --stat
git hash-object package.json
git rev-parse HEAD:package.json
git ls-files --eol package.json
git ls-files --debug package.json
wc -c package.json
git checkout -- package.json
git status --short`,
          lines: [
            R`الملخص: [[ M]] (مسافة وبعدها M) يعني الملف على الديسك مختلف عن الـ index.`,
            R`الفرق بالأرقام لكل ملف. لو الملف مش هنا وهو في [[status]]، يبقى فيه حاجة غريبة.`,
            R`نفس الكلام بس متعدّش فرق [[\r]] في آخر السطر. لو الملف ظهر هنا ومظهرش فوق، أو العكس، تعرف هل الفرق في نهايات السطور بس.`,
            R`[[hash-object]] بيحسب الهاش اللي git كان هيديه للملف ده لو عملته add (بعد تحويل نهايات السطور حسب الإعدادات).`,
            R`[[HEAD:package.json]] معناها «الملف ده جوه آخر commit»، و [[rev-parse]] بيطبع الهاش بتاعه. لو الرقمين زي بعض، المحتوى واحد.`,
            R`[[--eol]] بيوري نهايات السطور: [[i/]] جوه الـ index و [[w/]] على الديسك و [[attr/]] قواعد [[.gitattributes]].`,
            R`[[--debug]] بيطبع اللي git متسجّل للملف في الـ index، ومنه [[size]]: الحجم بالبايت وقت آخر مرة git كتبه أو بصّ عليه.`,
            R`[[wc -c]] بيعدّ بايتات الملف الحقيقي على الديسك. قارنه بالـ [[size]] اللي فوق.`,
            R`[[git checkout -- <ملف>]] بيكتب الملف من الـ index من جديد ويسجّل حجمه ووقته الصح. آمن هنا بس عشان اتأكدنا إن الهاش واحد.`,
            R`اتأكد: الملف اختفى من القايمة، والتعديلات الحقيقية لسه موجودة.`,
          ],
          try: R`ابني معمل درس «فولدر ZIP لريبو git» على Git Bash في ويندوز، وبعد [[git reset]] هتلاقي [[package.json]] ظاهر [[M]]. امشي على الفحوصات الأربعة بالترتيب واكتب ناتج كل واحد قبل ما تصلّح. وبعدين جرّب نفس المعمل في Ubuntu: هل الملف ظهر؟`,
          teach: R`## العَرَض

بعد ما ركّبنا [[.git]] على فولدر ZIP (درس «فولدر ZIP لريبو git») و [[git reset 170fc98]]:

~~~text git status --short
 M config.env
 M package.json
?? notes.txt
~~~

[[config.env]] انت عدّلته. بس [[package.json]] محدش لمسه من أول commit. نسأل git: إيه اللي اتغيّر؟

~~~text git diff --stat
 config.env | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

~~~text git diff package.json
(ولا سطر)
~~~

[[status]] بيقول متغيّر، و [[diff]] بيقول مفيش فرق. واحد منهم غلط؟ لأ، الاتنين بيسألوا سؤال مختلف. يلا نضيّقها.

اتجرّب على Git Bash في ويندوز (Git 2.56). على [[ubuntu:24.04]] (Git 2.43) [[package.json]] **مظهرش خالص**، وده نفسه دليل هنستخدمه تحت.

---

## الترتيب: من الأرخص للأدق

كل فحص بيستبعد سبب، وبنبدأ بالأسهل اللي مبيغيّرش حاجة:

| # | السؤال | الأمر |
|---|---|---|
| ١ | فيه فرق في المحتوى؟ ولو في نهايات السطور بس؟ | [[git diff --stat]] و [[--ignore-cr-at-eol]] |
| ٢ | المحتوى زي اللي في HEAD بالبايت؟ | [[git hash-object]] قصاد [[git rev-parse HEAD:]] |
| ٣ | نهايات السطور فين LF وفين CRLF؟ | [[git ls-files --eol]] |
| ٤ | git متسجّل إيه عن الملف في الـ index؟ | [[git ls-files --debug]] و [[wc -c]] |

---

## ١. [[git diff --ignore-cr-at-eol --stat]]

~~~text الناتج
 config.env | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

[[--ignore-cr-at-eol]] بيقول لـ diff: «لو الفرق الوحيد في سطر إن آخره [[\r]]، اعتبرهم زي بعض». لو كان الملف ظهر في [[git diff --stat]] واختفى هنا، كان الفرق نهايات سطور بس. بس هو مش ظاهر في الاتنين: المحتوى مااتغيّرش خالص.

## ٢. الهاش: [[git hash-object]] قصاد [[git rev-parse HEAD:]]

~~~bash
git hash-object package.json
git rev-parse HEAD:package.json
~~~

~~~text الناتج
11a9f98804c679ef28a3a627d046d622bd037def
11a9f98804c679ef28a3a627d046d622bd037def
~~~

- [[git hash-object package.json]]: «لو عملت add للملف ده دلوقتي، هيبقى blob بالهاش ده». بيطبّق نفس تحويل نهايات السطور اللي [[add]] بيطبّقه. ولو عايز هاش البايتات الخام من غير تحويل: [[--no-filters]].
- [[HEAD:package.json]]: صيغة معناها «الملف ده جوه commit [[HEAD]]»، و [[rev-parse]] بيحوّل أي اسم لهاش.

نفس الـ ٤٠ حرف = نفس المحتوى بالظبط. الملف **مااتغيّرش**. فـ [[M]] جاية من مكان تاني.

## ٣. [[git ls-files --eol]]

~~~text git ls-files --eol package.json config.env
i/lf    w/lf    attr/                 	config.env
i/lf    w/lf    attr/                 	package.json
~~~

[[i/lf]] جوه الـ index LF، و [[w/lf]] على الديسك LF (ملفات الـ ZIP جاية LF زي ما هي متخزنة)، و [[attr/]] فاضي: مفيش [[.gitattributes]]. يعني مفيش اختلاف نهايات سطور. لسه مفيش سبب.

## ٤. الـ index متسجّل فيه إيه؟ [[git ls-files --debug]]

~~~text git ls-files --debug package.json
package.json
  ctime: 1793692140:40186000
  mtime: 1793692140:40186000
  dev: 0	ino: 0
  uid: 0	gid: 0
  size: 51	flags: 0
~~~

~~~text wc -c package.json
47 package.json
~~~

**ده السبب.** الـ index متسجّل فيه إن الملف ٥١ بايت، والملف على الديسك ٤٧.

### الـ ٥١ جت منين؟

[[package.json]] ٤ سطور. نسخة LF = ٤٧ بايت. نسخة CRLF = ٤٧ + ٤ (حرف [[\r]] زيادة في آخر كل سطر) = **٥١**. يعني الـ index متسجّل فيه حجم نسخة CRLF.

~~~text git config --show-origin core.autocrlf
file:C:/Program Files/Git/etc/gitconfig	true
~~~

Git for Windows بييجي بـ [[core.autocrlf=true]]: وانت بتعمل clone بيكتب الملفات على الديسك CRLF، ويسجّل حجمها (٥١) في الـ index. وإحنا أخدنا [[.git]] من الـ clone ده (ومعاه الـ index)، وحطيناه على ملفات الـ ZIP اللي LF (٤٧).

وليه [[package.json]] بس ومش [[server.js]]؟ [[git reset 170fc98]] بيعمل entry جديد في الـ index للملفات اللي مختلفة بين [[HEAD]] القديم والـ commit الجديد (من غير حجم متسجّل، فـ git بيقرا المحتوى ويقارن). أما الملفات اللي **هي هي** في الاتنين، زي [[package.json]] اللي مااتغيّرش من أول commit، فالـ entry القديم بحجمه القديم بيفضل.

### وليه [[status]] و [[diff]] مختلفين؟

- [[git status]]: لما الحجم المتسجّل (ومش صفر) مختلف عن حجم الملف، بيعتبره متغيّر **من غير ما يقرا المحتوى** (ده أسرع بكتير في مشروع فيه آلاف الملفات).
- [[git diff]]: بيقرا المحتوى فعلًا ويقارن، فلقى إنه هو هو ومطبعش حاجة. (إعداد [[diff.autoRefreshIndex]] بيخلّي diff يتجاهل الفرق اللي في الـ stat بس.)

وعلى Ubuntu؟ الـ clone هناك بيكتب LF (مفيش autocrlf)، فالحجم المتسجّل ٤٧ زي الملف، ومفيش M وهمي:

~~~text ubuntu:24.04: git ls-files --debug package.json | grep size ; wc -c package.json
  size: 47	flags: 0
47 package.json
~~~

---

## الحل، والبدايل اللي اترفضت

اتجرّبوا كلهم على نفس المعمل:

| الطريقة | اللي حصل | الحكم |
|---|---|---|
| [[git update-index -q --refresh]] | [[package.json]] لسه [[M]]: الـ refresh بيستخدم نفس فحص الحجم | ❌ |
| [[git -c core.autocrlf=false status]] | لسه [[M]]: الحجم المتسجّل هو هو | ❌ |
| [[git reset --hard]] | [[package.json]] اتصلّح، و [[config.env]] رجع [[PORT=3000]] | ❌ مسح تعديلك |
| [[git add package.json]] | اختفى من [[status]]، والملف فضل [[w/lf]]. الـ blob هو هو فمفيش حاجة staged فعلًا | ✅ لو اتأكدت من الهاش |
| [[git checkout -- package.json]] | اختفى، والملف اتكتب تاني [[w/crlf]] و ٥١ بايت | ✅ لو اتأكدت من الهاش |

الاتنين الصح خطرين لو الملف فيه تعديل حقيقي: [[checkout]] هيمسحه، و [[add]] هيعمله stage. عشان كده بيتعملوا **بعد** فحص الهاش، ولكل ملف لوحده:

~~~bash
for f in $(git status --short | awk '$1=="M"{print $2}'); do
  if [ "$(git hash-object "$f")" = "$(git rev-parse HEAD:"$f")" ]; then
    echo "same content: $f"; git checkout -- "$f"
  else
    echo "real change, keep: $f"
  fi
done
git status --short
~~~

~~~text الناتج
real change, keep: config.env
same content: package.json
 M config.env
?? notes.txt
~~~

- [[git status --short | awk '$1=="M"{print $2}']]: [[awk]] بيقسم كل سطر لكلمات، ولو أول كلمة [[M]] يطبع التانية (اسم الملف).
- [[if [ "$(...)" = "$(...)" ]; then]]: لو الهاشين زي بعض. و [[" "]] حوالين [[$f]] عشان الأسامي اللي فيها مسافات.
- ⚠️ اللوب ده بيقسم على المسافات، فملف اسمه [[my file.js]] هيتقسم اتنين. في سكربت حقيقي استخدم [[git status --porcelain -z]] (مشروع «كاشف الـ M الوهمي»).

---

## اتأكد

~~~bash
git status --short                              # تعديلاتك الحقيقية بس
git ls-files --debug package.json | grep size   # الحجم المتسجّل
wc -c package.json                              # = الحجم الحقيقي
~~~

## متتكررش

- [[.gitattributes]] فيه [[* text=auto eol=lf]] (درس «.gitattributes»): الـ clone بيكتب LF على كل الأنظمة، فالحجم في الـ index بيطابق ملفات الـ ZIP. جرّبناها: نفس المعمل بالسطر ده، و [[package.json]] مظهرش.
- متركّبش [[.git]] من clone على فولدر ملفاته جاية من مكان تاني إلا لو هتمشي على الفحوصات دي.
- والعكس: لو الملف **فعلًا** اتغيّر في نهايات سطوره بس (سكربت أو [[sed -i]] قلبه)، [[git diff]] مش هيبقى فاضي، هيطلّع الملف كله. ده ليه درس لوحده: «الـ diff بيقول الملف كله اتغيّر»، وإزاي تكتب السكربت من غير ما يقلبها: «سكربت Python يعدّل ملف CRLF».

---

## الخلاصة

| الفحص | لو طلع كده | يبقى |
|---|---|---|
| [[git diff --stat]] فاضي للملف | المحتوى (بعد التحويل) مااتغيّرش | M وهمي غالبًا |
| ظاهر في [[diff]] ومختفي في [[--ignore-cr-at-eol]] | الفرق [[\r]] بس | نهايات سطور، شوف [[.gitattributes]] |
| [[hash-object]] = [[rev-parse HEAD:]] | نفس المحتوى بالبايت | آمن تعمل [[checkout --]] أو [[add]] |
| [[size]] في [[--debug]] ≠ [[wc -c]] | الـ index متسجّل فيه حجم قديم | ده سبب الـ M |

> متصلّحش «ملف متغيّر» قبل ما تعرف هو متغيّر فعلًا ولا لأ. الهاش هو الحكم.`,
          ref: [
            { t: R`git-hash-object`, url: "https://git-scm.com/docs/git-hash-object" },
            { t: R`git-ls-files: --eol و --debug`, url: "https://git-scm.com/docs/git-ls-files" },
            { t: R`git-update-index: --refresh`, url: "https://git-scm.com/docs/git-update-index" },
            { t: R`gitattributes: text و eol`, url: "https://git-scm.com/docs/gitattributes" },
            { t: R`git racy: الـ index ووقت الملفات`, url: "https://git-scm.com/docs/racy-git" },
          ],
          pre: ["git/git status", { to: "git/.gitattributes", why: R`منه تعرف يعني إيه [[text=auto]] و [[eol=lf]]` }, { to: "git/فولدر ZIP لريبو git", why: R`المعمل هنا بيكمّل على معمله` }],
          deep: {
            why: R`عشان git يبقى سريع في مشروع فيه عشرات الآلاف من الملفات، مبيقراش كل ملف مع كل [[status]]. بيسجّل في الـ index حجم كل ملف ووقت تعديله، ولو الاتنين زي ما هما يعتبر الملف مااتغيّرش. والكاش ده ممكن يبقى غلط في الاتجاهين، وده اللي بيعمل M وهمي.`,
            how: R`لكل ملف في الـ index: الهاش (اللي بيحدد المحتوى)، والـ stat (الحجم ووقت التعديل). [[status]] بيقارن الـ stat الأول: لو الحجم مختلف ومش صفر بيقول «اتغيّر» على طول. لو الوقت بس مختلف بيقرا المحتوى ويقارن بالهاش. و [[diff]] بيقرا المحتوى دايمًا قبل ما يطبع، فلو مفيش فرق ميطبعش حاجة. و [[core.autocrlf=true]] بيخلّي الملف على الديسك CRLF وجوه git LF، فنفس المحتوى ليه حجمين.`,
            when: R`بعد ما تنقل [[.git]] من مكان لمكان، أو تفك ZIP فوق ريبو، أو تفتح نفس الريبو من ويندوز و WSL، أو بعد ما أداة غيّرت نهايات السطور (محرر أو formatter)، أو لما فريق فيه ويندوز ولينكس ومفيش [[.gitattributes]].`,
            mistakes: R`تعمل [[git reset --hard]] عشان «تنضّف» فتمسح تعديلات حقيقية جنب الوهمية. أو [[git add .]] على كل الملفات من غير فحص فتعمل stage لتعديلات مش قاصدها. أو تغيّر [[core.autocrlf]] global وتفتكر إنه حل: مش بيغيّر الحجم المتسجّل، وبيغيّر سلوك كل ريبوهاتك. أو تقارن [[git hash-object --no-filters]] بـ HEAD على ملف CRLF فتلاقيهم مختلفين وتفتكر فيه تعديل: [[--no-filters]] بيحسب البايتات الخام قبل التحويل.`
          },
          sol: R`الفحوصات بالترتيب على Git Bash:
[[git diff --stat]] و [[--ignore-cr-at-eol]]: [[config.env]] بس، و [[package.json]] مش موجود.
[[git hash-object package.json]] و [[git rev-parse HEAD:package.json]]: نفس الهاش.
[[git ls-files --eol]]: [[i/lf    w/lf]].
[[git ls-files --debug]]: [[size: 51]]، و [[wc -c]]: [[47]]. الـ ٤ بايت فرق = ٤ حروف [[\r]] لأربع سطور.

بعد [[git checkout -- package.json]]: [[git status --short]] فيه [[ M config.env]] و [[?? notes.txt]] بس، و [[wc -c package.json]] بقى [[51]] (اتكتب CRLF).

على Ubuntu [[package.json]] مظهرش أصلًا: [[size: 47]] زي الملف.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تشغّل: ملف فيه ١٠ سطور، حجمه LF ٢٠٠ بايت. لو اتكتب CRLF هيبقى كام؟ ولو [[git ls-files --debug]] قال [[size: 210]] و [[wc -c]] قال [[200]]، تتوقع [[git status]] يقول إيه؟`, done: R`كتبت ٢١٠ (سطر = [[\r]] زيادة)، وتوقعت [[M]] رغم إن المحتوى واحد، وتقدر تقول ليه [[git diff]] مش هيطبع حاجة.`, sol: R`## الإجابة

**٢١٠ بايت.** كل سطر في CRLF نهايته حرفين ([[\r\n]]) بدل حرف ([[\n]])، يعني بايت زيادة لكل سطر: ٢٠٠ + ١٠.

**[[git status]] هيقول [[M]]**، والمحتوى واحد.

## ليه

git مش بيقرا كل ملفات المشروع في كل [[status]]. بيقارن الأول حجم الملف ووقته بالأرقام المتسجّلة في الـ index:

- الـ index فيه ٢١٠، لأنه اتسجّل وقت ما الملف كان CRLF.
- الديسك فيه ٢٠٠، لأن نسختك LF.
- الحجم مختلف، فـ [[status]] بيعتبره متغيّر.

أما [[git diff]] فبيقرا المحتوى نفسه، وبيحوّل نهايات السطور زي ما هتتخزّن، ويلاقي الاتنين نفس الحاجة. فمفيش سطر يطبعه.

القاعدة: **[[M]] = «شكله اتغيّر»، و [[diff]] = «ده اللي اتغيّر».** ولما يختلفوا، الحكم للهاش: [[git hash-object]] قصاد [[git rev-parse HEAD:<ملف>]].` },
            { lvl: 'سريع', t: R`دوّر بنفسك: من [[git diff -h]] أو [[git help diff]] لاقي الفرق بين [[--ignore-cr-at-eol]] و [[--ignore-space-at-eol]] و [[-w]]. وأنهي فيهم ممكن يخبّي تعديل حقيقي؟`, done: R`كتبت سطر لكل خيار بمثال، وعرفت إن [[-w]] بيتجاهل كل المسافات فممكن يخبّي تعديل في Python أو YAML المسافات فيه ليها معنى.`, sol: R`## التلاتة بمثال

الملف الأصلي فيه سطرين Python: [[if ok:]] وتحته [[run()]] بأربع مسافات. وغيّرناه ٣ مرات، كل مرة بطريقة:

| التغيير | [[git diff]] | [[--ignore-cr-at-eol]] | [[--ignore-space-at-eol]] | [[-w]] |
|---|---|---|---|---|
| نهايات السطور بقت CRLF | ظاهر | مختفي | مختفي | مختفي |
| ٣ مسافات في **آخر** السطر | ظاهر | ظاهر | مختفي | مختفي |
| مسح المسافات اللي في **أول** [[run()]] | ظاهر | ظاهر | ظاهر | **مختفي** |

## كل واحد بيتجاهل إيه

- **[[--ignore-cr-at-eol]]:** حرف [[\r]] اللي في آخر السطر بس. أضيق واحد، وهو المناسب لسؤال «الفرق ده نهايات سطور؟».
- **[[--ignore-space-at-eol]]:** أي مسافات في آخر السطر، و [[\r]] منهم.
- **[[-w]]** (الاسم الكامل [[--ignore-all-space]]): كل المسافات في أي مكان في السطر.

## الخطير فيهم

[[-w]]. آخر صف في الجدول كود Python **بايظ**: [[run()]] خرجت بره الـ [[if]] والبرنامج مش هيشتغل أصلًا، و [[git diff -w]] بيقول مفيش فرق. ونفس الكلام في YAML، لأن المسافات هناك هي اللي بتحدد مين جوه مين.

استخدم [[-w]] عشان **تقرا** diff كبير فيه تظبيط مسافات، ومتستخدمهاش عشان **تقرر** إن الملف مااتغيّرش.` },
            { lvl: 'تطبيق', t: R`في المعمل، جرّب البدايل الخمسة اللي في جدول الدرس واحدة واحدة (كل مرة على معمل جديد)، وسجّل لكل واحدة: [[package.json]] لسه [[M]]؟ و [[config.env]] لسه فيه [[PORT=8080]]؟`, done: R`جدولك مطابق لجدول الدرس: [[update-index --refresh]] و [[-c core.autocrlf=false]] مصلّحوش، و [[reset --hard]] مسح [[PORT=8080]]، و [[add]] و [[checkout --]] صلّحوا من غير ما يلمسوا [[config.env]].`, sol: R`## الجدول

| اللي جرّبته | [[package.json]] لسه [[M]]؟ | [[config.env]] | حجم [[package.json]] |
|---|---|---|---|
| [[git update-index -q --refresh]] | **أيوه** | [[PORT=8080]] | ٤٧ |
| [[git -c core.autocrlf=false status]] | **أيوه** | [[PORT=8080]] | ٤٧ |
| [[git reset --hard]] | لأ | **[[PORT=3000]]** | ٥١ |
| [[git add package.json]] | لأ | [[PORT=8080]] | ٤٧ |
| [[git checkout -- package.json]] | لأ | [[PORT=8080]] | ٥١ |

## القراية

- **أول اتنين مصلّحوش:** [[--refresh]] بيحدّث أرقام الملفات اللي git شايفها زي اللي عنده، والملف ده حجمه نفسه مختلف. وتغيير [[autocrlf]] لأمر واحد مش بيغيّر الرقم المتسجّل في الـ index.
- **[[reset --hard]] صلّح وخرّب:** الـ M اختفى، ومعاه شغلك. لو كنت بتبص على [[status]] بس كنت هتفتكره نجح. عشان كده في الجدول عمود لـ [[config.env]].
- **[[add]]:** كتب أرقام الملف الحالي في الـ index، والملف نفسه فضل ٤٧ بايت (LF).
- **[[checkout --]]:** كتب الملف من جديد، فبقى ٥١ بايت (٤ سطور، ٤ بايت [[\r]] زيادة) وطابق الـ index.

الاتنين الأخرانيين آمنين هنا **لأنك أثبتّ بالهاش** إن الملف زي HEAD. من غير الإثبات ده، [[checkout --]] بيمسح تعديلات حقيقية من غير ما يسأل.` },
            { lvl: 'تطبيق', t: R`صلّح اللوب البايظ ده: [[for f in $(git status --short | cut -c4-); do git checkout -- $f; done]]. فيه مشكلتين: بيمسح تعديلات حقيقية، وبيقع مع اسم فيه مسافة. اعمل في المعمل ملف متتبّع اسمه [[my notes.md]] وعدّله، وتأكد إن نسختك مبتلمسهوش.`, done: R`نسختك بتفحص الهاش قبل [[checkout]]، وبتقرا الأسامي صح (بـ [[git status --porcelain -z]] و [[while IFS= read -r -d '']])، وبعد ما تشغّلها [[my notes.md]] و [[config.env]] لسه متعدّلين و [[package.json]] اختفى.`, sol: R`## القديم بيعمل إيه

~~~text اللوب القديم
error: pathspec '"my' did not match any file(s) known to git
error: pathspec 'notes.md"' did not match any file(s) known to git
error: pathspec 'notes.txt' did not match any file(s) known to git
 M "my notes.md"
?? notes.txt
~~~

- **[[config.env]] اختفى من القايمة:** يعني [[PORT=8080]] اتمسح. اللوب بيرجّع أي ملف من غير ما يسأل اتغيّر فعلًا ولا لأ.
- **[[my notes.md]] اتقسم نصين** عند المسافة، وعلامات التنصيص بقت جزء من الاسم. نجا بالصدفة.

## الصح

~~~bash
git status --porcelain -z | while IFS= read -r -d '' entry; do
  state=$__{entry:0:2} file=$__{entry:3}                    # أول حرفين الحالة، ومن الحرف الرابع الاسم
  [ "$state" = ' M' ] || continue                       # المتعدّل على الديسك بس
  if [ "$(git hash-object -- "$file" 2>/dev/null)" = "$(git rev-parse "HEAD:$file")" ]; then
    git checkout -q -- "$file"; echo "fixed: $file"     # المحتوى زي HEAD: مفيش حاجة تضيع
  fi
done
~~~

بعد التشغيل:

~~~text git status --short
 M config.env
 M "my notes.md"
?? notes.txt
~~~

## الشرح

- **[[--porcelain -z]]:** ناتج شكله ثابت ومعمول للسكربتات، وكل ملف بينتهي بـ NUL بدل سطر جديد، والأسامي مكتوبة خام من غير علامات تنصيص.
- **[[read -r -d '']]:** بيقرا لحد الـ NUL. و [[IFS=]] بيحافظ على المسافة اللي في أول [[ M]]، ومن غيرها الحالة تتقري غلط.
- **مقارنة الهاش قبل [[checkout]]:** دي اللي بتفرّق بين الوهمي والحقيقي. و [[git hash-object]] بيطبّق نفس تحويل نهايات السطور اللي [[git add]] بيطبّقه.
- **[[--]]:** أي حاجة بعدها اسم ملف، حتى لو بيبدأ بشرطة.

النسخة الكاملة بـ [[--fix]] وبتفصيل «نهايات سطور بس» في مشروع «كاشف الـ M الوهمي».` },
            { lvl: 'تحدي', t: R`اكتب اختبار: سكربت [[test-phantom.sh]] بيبني المعمل من الصفر، ويتأكد إن الـ M الوهمي ظهر (على ويندوز)، ويشغّل الحل، ويتأكد إن [[git status --porcelain]] فيه [[config.env]] و [[notes.txt]] بس، ويطبع [[PASS]] أو [[FAIL]] برقم خروج ٠ أو ١. وعشان يشتغل على Ubuntu كمان: اعمل الـ clone بـ [[git clone -c core.autocrlf=true]].`, done: R`بيطبع [[PASS]] ورقم الخروج [[0]] على Git Bash وعلى [[ubuntu:24.04]] في Docker، ولو شلت خطوة الحل بيطبع [[FAIL]] و [[1]].`, sol: R`## الكود

~~~bash test-phantom.sh
#!/usr/bin/env bash
# test-phantom.sh [--no-fix]: build the case, check the phantom M shows up, fix it, check only real changes are left
set -euo pipefail
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1 GIT_AUTHOR_NAME=t GIT_AUTHOR_EMAIL=t@example.com GIT_COMMITTER_NAME=t GIT_COMMITTER_EMAIL=t@example.com
lab=$(mktemp -d); trap 'rm -rf -- "$lab"' EXIT; cd "$lab"
fail() { echo "FAIL: $1"; exit 1; }

git init -q -b main team && cd team
printf '{\n  "name": "shop-api"\n}\n' > package.json; echo PORT=3000 > config.env; echo v1 > server.js
git add . && git commit -qm one; echo v2 > server.js; git commit -qam two; git tag zip-day; echo v3 > server.js; git commit -qam three
cd .. && mkdir shop && git -C team archive zip-day | tar -x -C shop
echo PORT=8080 > shop/config.env; echo mine > shop/notes.txt

git clone -q -c core.autocrlf=true team fresh
mv fresh/.git shop/ && cd shop && git reset -q "$(git rev-parse zip-day)" 2>/dev/null
git status --porcelain 2>/dev/null | grep -q '^ M package.json$' || fail "the phantom M did not show up, so this test proves nothing"

if [ "$__{1:-}" != --no-fix ]; then
  for f in package.json; do [ "$(git hash-object "$f")" = "$(git rev-parse "HEAD:$f")" ] && git checkout -q -- "$f"; done
fi
got=$(git status --porcelain 2>/dev/null)
[ "$got" = $' M config.env\n?? notes.txt' ] || fail "left over: $(echo $got)"
echo PASS
~~~

## الناتج

~~~text
$ bash test-phantom.sh; echo $?
PASS
0
$ bash test-phantom.sh --no-fix; echo $?
FAIL: left over: M config.env M package.json ?? notes.txt
1
~~~

نفس الناتج على Git Bash وعلى Ubuntu 24.04.

## الشرح

- **[[mktemp -d]] و [[trap … EXIT]]:** فولدر جديد كل مرة، وبيتمسح في كل الحالات، حتى لو السكربت وقع في النص.
- **[[GIT_CONFIG_GLOBAL=/dev/null]]:** الاختبار مش بيقرا إعداداتك. من غيرها ممكن ينجح عندك ويفشل عند زميلك عشان [[autocrlf]] مختلف.
- **[[git clone -c core.autocrlf=true]]:** بيكتب الإعداد جوه الـ clone نفسه، فالمشكلة بتظهر على Ubuntu زي ويندوز.
- **أول [[fail]] هو أهم سطر:** بيتأكد إن المشكلة **ظهرت** قبل الحل. من غيره، لو الـ M مظهرش أصلًا، الاختبار هيقول [[PASS]] وهو مأثبتش حاجة.
- **[[--no-fix]]:** بيتأكد إن الاختبار نفسه بيعرف يقول لأ. اختبار عمرك ما شفته بيفشل مش اختبار.
- **[[$' M config.env\n?? notes.txt']]:** الشكل [[$'…']] بيحوّل [[\n]] لسطر جديد حقيقي.` },
            { lvl: 'تحدي', t: R`قارن وقيس: الوقاية بـ [[.gitattributes]]. ابني المعمل مرتين: مرة عادي، ومرة الفريق عامل commit لـ [[.gitattributes]] فيه [[* text=auto eol=lf]] في أول commit. قارن [[git ls-files --eol]] في الـ clone، وعدد ملفات الـ M الوهمي في الحالتين.`, done: R`من غير الملف: [[w/crlf]] في الـ clone و [[package.json]] ظاهر [[M]]. بالملف: [[w/lf]] و [[attr/text=auto eol=lf]]، و [[git status --short]] فيه [[config.env]] و [[notes.txt]] بس.`, sol: R`## من غير [[.gitattributes]]

~~~text git ls-files --eol (في الـ clone)
i/lf    w/crlf  attr/                 	README.md
i/lf    w/crlf  attr/                 	config.env
i/lf    w/crlf  attr/                 	package.json
i/lf    w/crlf  attr/                 	routes/orders.js
i/lf    w/crlf  attr/                 	server.js
~~~

~~~text git status --short (بعد ما ركّبته على الفولدر)
 M config.env
 M package.json
?? notes.txt
~~~

## بـ [[* text=auto eol=lf]] من أول commit

~~~text git ls-files --eol
i/lf    w/lf    attr/text=auto eol=lf 	.gitattributes
i/lf    w/lf    attr/text=auto eol=lf 	README.md
i/lf    w/lf    attr/text=auto eol=lf 	config.env
i/lf    w/lf    attr/text=auto eol=lf 	package.json
…
~~~

~~~text git status --short
 M config.env
?? notes.txt
~~~

## القراية

- **[[i/]]** = اللي متخزّن في الـ index، و **[[w/]]** = اللي على الديسك، و **[[attr/]]** = القاعدة اللي اتطبّقت على الملف.
- في الحالتين المتخزّن LF. الفرق في الديسك: من غير الملف، [[autocrlf=true]] بتاع جهازك كتب CRLF، وبالملف، القاعدة [[eol=lf]] كسبت إعداد جهازك.
- ملفات الـ ZIP نفسها LF. فلما الـ clone كمان LF، الأحجام اتطابقت والـ M الوهمي مظهرش من الأساس: **صفر بدل واحد**.

[[.gitattributes]] بيتسجّل في الريبو، فكل الفريق بياخد نفس النتيجة من غير ما حد يظبط جهازه. وده الفرق بين إنك تصلّح الحالة وإنك تمنعها.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
git init -q --bare -b main origin.git
git clone -q origin.git team 2>/dev/null && cd team && git config core.autocrlf false
printf '{\n  "name": "shop-api",\n  "version": "1.0.0"\n}\n' > package.json
printf 'PORT=3000\n' > config.env && printf 'v1\n' > server.js
git add . && git commit -qm "first version"
printf 'v2\n' > server.js && git commit -qam "server v2" && git tag zip-day
printf 'v3\n' > server.js && git commit -qam "server v3"
git push -q origin main && cd ..
mkdir shop && git -C team archive zip-day | tar -x -C shop
printf 'PORT=8080\n' > shop/config.env
git clone -q -c core.autocrlf=true origin.git fresh
mv fresh/.git shop/ && rm -rf fresh && cd shop
git reset -q "$(git log --format=%h -1 --grep='server v2')" 2>/dev/null
git status --short 2>/dev/null
git ls-files --debug package.json | grep size
wc -c < package.json
[ "$(git hash-object package.json)" = "$(git rev-parse HEAD:package.json)" ] && echo SAME-HASH && git checkout -- package.json
echo "after:"; git status --short 2>/dev/null`, expect: [R` M package.json`, R`size: 51`, R`SAME-HASH`, R`after:
 M config.env`] },
          ],
        },
        {
          cmd: "انسخ الملفات المتتبّعة بس",
          title: "نسخة تجربة من المشروع فيها ملفات الريبو بس: git ls-files -z و cp --parents",
          learn: R`تعمل نسخة من المشروع من غير [[.git]] و [[node_modules]] و [[.env]]، بنفس شكل الفولدرات، وتعدّل فيها براحتك.`,
          out: R`فولدر تجربة فيه بالظبط اللي git متابعه، والأصل [[git status]] بتاعه نضيف.`,
          desc: R`عايز تجرّب إعداد مختلف (بورت تاني، أو قاعدة بيانات تانية) من غير ما تلمس المشروع الأصلي، ومن غير ما تنسخ [[node_modules]] (آلاف الملفات) ولا [[.git]] ولا [[.env]] اللي فيه أسرار. git عارف بالظبط أنهي ملفات تبع المشروع: [[git ls-files]].

[[git ls-files -z | xargs -0 cp --parents -t ../scratch]]:
• [[git ls-files]]: الملفات المتتبّعة (اللي في الـ index)، مسار لكل واحد من أول الريبو.
• [[-z]] و [[-0]]: افصل الأسامي بحرف NUL بدل سطر جديد، عشان الأسامي اللي فيها مسافات أو عربي توصل سليمة.
• [[cp --parents]]: انسخ الملف **بمساره**، فـ [[src/server.js]] يروح [[../scratch/src/server.js]] مش [[../scratch/server.js]].
• [[-t ../scratch]]: الفولدر الهدف الأول، فـ [[xargs]] يحط كل الملفات في أمر [[cp]] واحد (أسرع بكتير من ملف ملف).

وبعدين [[sed -i 's/^PORT=3000$/PORT=4000/' ../scratch/config.env]] يعدّل النسخة بس. [[cp --parents]] في GNU (لينكس و Git Bash). على الماك مش موجود، والبديل [[git archive HEAD | tar -x -C ../scratch]].`,
          example: R`mkdir -p ../scratch
git ls-files -z | xargs -0 cp --parents -t ../scratch
find ../scratch -type f | sort
sed -i 's/^PORT=3000$/PORT=4000/' ../scratch/config.env
grep PORT config.env ../scratch/config.env
git status --short`,
          lines: [
            R`اعمل فولدر التجربة **بره** الريبو ([[..]] = الفولدر اللي فوق). لو عملته جوه، git هيشوفه ملفات جديدة، والمرة الجاية هتنسخ النسخة جوه النسخة.`,
            R`[[git ls-files -z]] بيطبع الملفات المتتبّعة مفصولة بـ NUL، و [[xargs -0]] بيقراهم بنفس الفاصل ويحطهم كلهم في آخر أمر [[cp --parents -t ../scratch]]. النتيجة: نفس شجرة الفولدرات جوه [[../scratch]].`,
            R`اتأكد: كل ملف اتنسخ، ومفيش [[.env]] ولا [[node_modules]].`,
            R`[[sed -i]] بيعدّل الملف في مكانه. [[^PORT=3000$]] معناها سطر كامل بالظبط كده ([[^]] أول السطر و [[$]] آخره)، فمش هيلمس [[PORT=30001]] مثلًا.`,
            R`قارن الملفين: الأصل لسه 3000 والنسخة 4000.`,
            R`[[git status]] في الأصل فاضي: ملمسناش ولا ملف في الريبو.`,
          ],
          try: R`في أي ريبو عندك فيه [[node_modules]] أو [[.env]]، اعمل نسخة تجربة بالأمر، وقارن [[find ../scratch -type f | wc -l]] بـ [[git ls-files | wc -l]]. وبعدين غيّر إعداد في النسخة وشغّلها، والأصل شغّال جنبها.`,
          teach: R`## الموقف

عندك [[shop-api]] شغّال على [[PORT=3000]]، وعايز تجرّب نسخة تانية على 4000 جنبه، أو تجرّب سكربت ممكن يبوّظ ملفات. تنسخ الفولدر كله؟ هتاخد [[node_modules]] (ممكن ٢٠٠ ميجا)، و [[.git]] (فالنسخة تبقى ريبو تاني ممكن تعمل منه push بالغلط)، و [[.env]] بأسرارك. اللي محتاجه: **الملفات اللي git متابعها، بنفس شكل الفولدرات**.

---

## المعمل

اتجرّب على Git Bash في ويندوز (coreutils 8.32) وعلى [[ubuntu:24.04]]:

~~~bash
mkdir -p ~/lab/gitcases && cd ~/lab/gitcases
git init -q -b main shop-api && cd shop-api
mkdir -p src docs node_modules/express
printf 'PORT=3000\n' > config.env
printf 'console.log(1)\n' > src/server.js
printf 'guide\n' > "docs/user guide.md"          # اسم فيه مسافة
printf 'عربي\n' > "docs/ملاحظات.md"              # اسم عربي
printf 'node_modules/\n.env\n' > .gitignore
printf 'SECRET=abc\n' > .env                      # سر، متجاهَل
printf 'x\n' > node_modules/express/index.js      # مكتبة، متجاهلة
git add . && git commit -qm init
~~~

---

## ١. git متابع إيه؟ [[git ls-files]]

~~~text git ls-files
.gitignore
config.env
docs/user guide.md
"docs/\331\205\331\204\330\247\330\255\330\270\330\247\330\252.md"
src/server.js
~~~

- مفيش [[.env]] ولا [[node_modules]]: دول في [[.gitignore]]، و git مش متابعهم.
- كل مسار من أول الريبو، بـ [[/]] حتى على ويندوز.
- والاسم العربي؟ اتكتب أرقام بين [[" "]]! دي البايتات بتاعة UTF-8 مكتوبة octal ([[\331\205]] = حرف م). git بيعمل كده افتراضيًا (إعداد [[core.quotePath]]) عشان الترمنال القديم ميتلخبطش. [[git -c core.quotePath=false ls-files]] بيطبعه عربي عادي.

## ٢. الفخ: الطريقة اللي «شكلها صح»

~~~bash
git ls-files | xargs cp --parents -t ../try1/
~~~

~~~text الناتج
cp: cannot stat 'docs/user': No such file or directory
cp: cannot stat 'guide.md': No such file or directory
cp: cannot stat 'docs/\331\205\331\204\330\247\330\255\330\270\330\247\330\252.md': No such file or directory
~~~

مشكلتين، والاتنين اتطبعوا بنصهم في Git Bash و Ubuntu:

- [[xargs]] بيقسم على المسافات، فـ [[docs/user guide.md]] بقى ملفين: [[docs/user]] و [[guide.md]].
- الاسم العربي وصل لـ [[cp]] بالأرقام والـ [[" "]]، ومفيش ملف بالاسم ده.

ورقم الخروج [[123]]: ده [[xargs]] بيقول «أمر من اللي شغّلتهم فشل».

## ٣. الصح: [[-z]] و [[-0]]

~~~bash
mkdir -p ../scratch
git ls-files -z | xargs -0 cp --parents -t ../scratch
find ../scratch -type f | sort
~~~

~~~text الناتج
../scratch/.gitignore
../scratch/config.env
../scratch/docs/user guide.md
../scratch/docs/ملاحظات.md
../scratch/src/server.js
~~~

| الحتة | معناها |
|---|---|
| [[git ls-files -z]] | افصل الأسامي بحرف NUL (البايت صفر) بدل سطر جديد، **ومن غير تشفير** الأسامي العربي |
| [[\|]] | ابعت الناتج للأمر اللي بعده |
| [[xargs -0]] | اقرا الأسامي مفصولة بـ NUL. الحرف ده مستحيل يبقى جوه اسم ملف، فمفيش اسم هيتقسم |
| [[cp --parents]] | انسخ كل ملف بالمسار بتاعه: [[docs/user guide.md]] يتعمل جوه [[../scratch/docs/]] |
| [[-t ../scratch]] | target: الفولدر الهدف، مكتوب قبل الملفات، فـ [[xargs]] يحط كل الأسامي في آخر الأمر |

٥ ملفات = عدد [[git ls-files]] بالظبط. ومفيش [[.git]] ولا [[.env]] ولا [[node_modules]]:

~~~text ls -A ../scratch
.gitignore
config.env
docs
src
~~~

### ليه [[-t]] ومش [[-I{}]]؟

الشكل التاني اللي هتلاقيه كتير: [[xargs -0 -I{} cp --parents "{}" ../scratch/]]. بيشتغل، بس [[-I{}]] بيشغّل [[cp]] **مرة لكل ملف**. قسناه على ريبو فيه ١٠٠٠ ملف:

| | Git Bash على ويندوز | ubuntu:24.04 |
|---|---|---|
| [[-I{}]] (cp لكل ملف) | ١٩.٤ ثانية | ١.٥ ثانية |
| [[-t]] (cp واحد للكل) | ١.٤ ثانية | ٠.٠٨ ثانية |

على ويندوز تشغيل برنامج جديد غالي، فالفرق ١٤ مرة. و [[xargs]] بيقسم لوحده لو الأسامي أكتر من اللي سطر أوامر واحد يشيله، فـ [[-t]] آمن مع أي عدد.

---

## ٤. عدّل النسخة بس: [[sed -i]]

~~~bash
sed -i 's/^PORT=3000$/PORT=4000/' ../scratch/config.env
grep PORT config.env ../scratch/config.env
git status --short
~~~

~~~text الناتج
config.env:PORT=3000
../scratch/config.env:PORT=4000
~~~

و [[git status --short]] مطبعش حاجة: الأصل نضيف.

- [[sed -i]]: عدّل الملف في مكانه (in-place). [[s/قديم/جديد/]] استبدال.
- [[^PORT=3000$]]: السطر كله بالظبط. من غير [[^]] و [[$]] كان هيلمس [[OLD_PORT=30001]] كمان.
- [[grep PORT ملف ملف]]: لما تديله أكتر من ملف بيكتب اسم الملف قبل كل سطر.

---

## ٥. حالات تانية اتجرّبت

**ملف متتبّع اتمسح من الديسك:** [[git ls-files]] لسه بيذكره (الـ index فاكره)، فـ [[cp]] بيقع:

~~~text الناتج
cp: cannot stat 'src/server.js': No such file or directory
~~~

باقي الملفات بتتنسخ عادي، بس رقم الخروج [[123]]. لو ده مقصود، [[git ls-files -z --deleted]] بيطلّع اللي اتمسحوا عشان تستبعدهم.

**عايز النسخة اللي في آخر commit، مش اللي على الديسك؟** [[cp]] بينسخ الملفات زي ما هي دلوقتي، بتعديلاتك اللي لسه معملتلهاش commit. لو عايز نسخة الـ commit:

~~~bash
mkdir -p ../s4 && git archive HEAD | tar -x -C ../s4
~~~

[[git archive HEAD]] بيطلّع ملفات الـ commit كـ tar على الـ stdout، و [[tar -x -C ../s4]] بيفكّها جوه [[../s4]]. نفس الـ ٥ ملفات، وده بيشتغل على الماك كمان.

| الطريقة | بتنسخ | ماك | ملاحظات |
|---|---|---|---|
| [[git ls-files -z \| xargs -0 cp --parents -t]] | الملفات على الديسك (بتعديلاتك) | ❌ مفيش [[--parents]] | GNU بس |
| [[git archive HEAD \| tar -x -C]] | آخر commit | ✅ | تعديلاتك مش هتيجي |
| [[git worktree add ../try main]] | branch كامل في فولدر تاني، **وريبو** | ✅ | درس «git worktree»: لما عايز تعمل commits من النسخة |
| [[cp -r . ../scratch]] | كل حاجة | ✅ | بـ [[.git]] و [[node_modules]] و [[.env]]: ده اللي بنهرب منه |

وفي PowerShell مفيش [[--parents]]: [[git archive HEAD -o ..\snap.zip]] وبعدين [[Expand-Archive ..\snap.zip ..\scratch]] (الـ zip بيتعمل من الـ commit).

---

## الخلاصة

- [[git ls-files]] = اللي git متابعه. من غير [[.gitignore]]-d.
- **دايمًا [[-z]] مع [[-0]]** لما الأسامي داخلة على [[xargs]]: مسافات وعربي.
- [[cp --parents -t]] = نفس الشجرة وأمر واحد.
- فولدر التجربة **بره** الريبو، و [[git status]] في الأصل فاضي بعدها.`,
          ref: [
            { t: R`git-ls-files`, url: "https://git-scm.com/docs/git-ls-files" },
            { t: R`git-config: core.quotePath`, url: "https://git-scm.com/docs/git-config" },
            { t: R`git-archive`, url: "https://git-scm.com/docs/git-archive" },
            { t: R`cp(1): --parents و -t`, url: "https://man7.org/linux/man-pages/man1/cp.1.html" },
            { t: R`xargs(1): -0 و -I`, url: "https://man7.org/linux/man-pages/man1/xargs.1.html" },
          ],
          pre: ["git/.gitignore", "git/git add / commit"],
          deep: {
            why: R`نسخ الفولدر كله بيجيب معاه أسرار ([[.env]])، وتاريخ ممكن تعمل منه push بالغلط، ومكتبات بالميجات. و git عنده بالفعل لستة دقيقة بملفات المشروع، فبنستخدمها بدل ما نكتب لستة استبعاد بإيدنا.`,
            how: R`[[git ls-files]] بيقرا الـ index ويطبع المسارات. الـ shell بيبعت الناتج لـ [[xargs]] اللي بيبني منه أوامر. والفاصل هو أصل المشكلة: السطر الجديد والمسافة ممكن يبقوا جوه اسم ملف، أما NUL مستحيل. فـ [[-z]] في الناحيتين بيخلّي كل اسم يوصل زي ما هو. و [[cp --parents]] بيعمل الفولدرات اللي في المسار جوه الهدف.`,
            when: R`تجرّب إعداد أو سكربت ممكن يبوّظ ملفات، تبعت نسخة من الكود لحد من غير التاريخ والأسرار، تبني Docker image من الملفات المتتبّعة بس، أو تعمل نسخة تقارن بيها قبل وبعد تعديل كبير.`,
            mistakes: R`تنسى [[-z]] فتقع الأسامي اللي فيها مسافات. تعمل فولدر التجربة جوه الريبو فيظهر في [[git status]] وتنسخه جوه نفسه المرة الجاية. تستخدم [[-I{}]] على آلاف الملفات فتستنى. تكتب [[sed -i 's/3000/4000/']] من غير [[^]] و [[$]] فيتغيّر كل 3000 في الملف. تفتكر إن [[git ls-files]] فيه الملفات الجديدة اللي لسه معملتلهاش add: لأ، [[--others --exclude-standard]] للدول.`
          },
          sol: R`[[find ../scratch -type f | sort]] بيطلّع ٥ ملفات، منهم [[docs/user guide.md]] و [[docs/ملاحظات.md]] بأساميهم السليمة، ومفيش [[.env]] ولا [[node_modules]].

[[grep PORT]]: [[config.env:PORT=3000]] و [[../scratch/config.env:PORT=4000]]، و [[git status --short]] في الأصل مطبعش حاجة.

لو شلت [[-z]] و [[-0]]: [[cp: cannot stat 'docs/user': No such file or directory]] ونفسها لـ [[guide.md]] وللاسم العربي بالأرقام.`,
          practice: [
            { lvl: 'سريع', t: R`توقّع قبل ما تشغّل: في المعمل، [[git ls-files | wc -l]] و [[git ls-files -z | tr '\0' '\n' | wc -l]] و [[find . -type f -not -path './.git/*' | wc -l]]، كل واحد هيطلّع كام؟ وليه التالت مختلف؟`, done: R`توقعت ٥ و ٥ و ٧ (التالت فيه [[.env]] و [[node_modules/express/index.js]])، والناتج طابق.`, sol: R`## الناتج

~~~text
5
5
7
~~~

- **الأول والتاني ٥:** الملفات المتتبّعة: [[.gitignore]] و [[config.env]] و [[docs/user guide.md]] و [[docs/ملاحظات.md]] و [[src/server.js]].
- **التالت ٧:** [[find]] ميعرفش git ولا [[.gitignore]]. بيعدّ كل ملف على الديسك، فزاد عليهم [[.env]] و [[node_modules/express/index.js]].

## ليه الأول والتاني زي بعض، وواحد فيهم بـ [[-z]]

الأول بيعدّ السطور، والتاني بيحوّل كل NUL لسطر جديد ويعدّ. طول ما مفيش اسم ملف فيه سطر جديد **جواه** (مسموح على لينكس)، الرقمين واحد.

الفرق بين ٥ و ٧ هو بالظبط اللي بيخلّي [[cp -r]] فكرة وحشة لنسخة تبعتها لحد: الزيادة فيها كلمة السر.` },
            { lvl: 'تطبيق', t: R`صلّح الأمر البايظ: [[git ls-files | xargs -I{} cp {} ../scratch/]]. فيه ٣ مشاكل: المسافات، والعربي، وإن كل الملفات بتتحط في فولدر واحد من غير مساراتها (وملفين بنفس الاسم في فولدرين هيكتبوا فوق بعض). جرّبه الأول على المعمل بعد ما تضيف [[src/README.md]] و [[docs/README.md]].`, done: R`القديم طلّع [[cannot stat]] وفي [[../scratch]] [[README.md]] واحد بس. نسختك فيها [[-z]] و [[-0]] و [[--parents]] و [[-t]]، و [[find ../scratch -name README.md]] بيطلّع الاتنين في مكانهم.`, sol: R`## القديم

~~~text git ls-files | xargs -I{} cp {} ../scratch/
cp: cannot stat 'docs/\331\205\331\204\330\247\330\255\330\270\330\247\330\252.md': No such file or directory
~~~

~~~text find ../scratch -name README.md
../scratch/README.md
~~~

ملفين اسمهم [[README.md]] (واحد في [[src]] وواحد في [[docs]])، ووصل واحد بس: التاني اتكتب فوق الأول من غير أي رسالة. ودي أخطر من الخطأ اللي فوق، لأن الخطأ بيتشاف.

## الصح

~~~bash
mkdir ../scratch2
git ls-files -z | xargs -0 cp --parents -t ../scratch2
find ../scratch2 -name README.md
~~~

~~~text
../scratch2/docs/README.md
../scratch2/src/README.md
~~~

## كل جزء بيصلّح إيه

| الجزء | المشكلة اللي بيحلّها |
|---|---|
| [[ls-files -z]] | الاسم العربي بيطلع بحروفه، مش أرقام زي [[\331\205]] |
| [[xargs -0]] | بيفصل عند NUL، فالمسافة اللي جوه الاسم عادية |
| [[cp --parents]] | بيعمل الفولدرات ([[docs/]] و [[src/]]) وبيحط كل ملف في مكانه |
| [[cp -t <فولدر>]] | المكان بيتكتب الأول، فـ [[xargs]] يحط كل الأسامي ورا بعض في أمر واحد |

**على الماك:** [[cp]] هناك مفيهوش [[--parents]] ولا [[-t]]. البديل [[git archive HEAD | tar -x -C ../scratch2]]، وده بياخد آخر commit من غير تعديلاتك اللي متسجّلتش.` },
            { lvl: 'تطبيق', t: R`بيانات حقيقية: في أي ريبو عندك فيه [[node_modules]]، قيس حجم النسخة بالطريقتين: [[du -sh]] لنسخة [[cp -r]] كاملة، ولنسخة [[git ls-files]]. وعدد الملفات في الاتنين بـ [[find -type f | wc -l]].`, done: R`عندك ٤ أرقام مكتوبين (حجمين وعددين)، والفرق ظاهر (عادةً آلاف الملفات ومئات الميجات في [[node_modules]]).`, sol: R`## الأوامر

~~~bash
cd ~/code/my-app
cp -r . /tmp/full                                        # الطريقة الأولى: كل حاجة
mkdir /tmp/tracked
git ls-files -z | xargs -0 cp --parents -t /tmp/tracked  # التانية: المتتبّع بس

du -sh /tmp/full /tmp/tracked
find /tmp/full -type f | wc -l
find /tmp/tracked -type f | wc -l
~~~

## تقرا الأرقام إزاي

الأرقام بتاعتك هتختلف عن أي حد، والمهم تعرف كل فرق جه منين:

- **[[node_modules]]** هو أغلب الفرق في **العدد**: آلاف الملفات الصغيرة.
- **[[.git]]** جزء من الفرق في **الحجم**: تاريخ المشروع كله. شوفه لوحده بـ [[du -sh .git]].
- **فولدرات الـ build** زي [[dist]] و [[.next]]: بتطلع تاني بأمر، فمفيش داعي تتنقل.

ولو الرقمين قريبين من بعض، دي معلومة مهمة: يا المشروع مفيهوش مكتبات، يا [[node_modules]] متتبّع في git بالغلط. اتأكد بـ [[git ls-files node_modules | wc -l]]: لازم يطبع [[0]].

امسح النسختين لما تخلص، والنسخة الكاملة بالذات، لأن فيها [[.env]].` },
            { lvl: 'تطبيق', t: R`قارن وقيس: اعمل ريبو فيه ١٠٠٠ ملف ([[for i in $(seq 1 1000); do echo $i > a/f$i.txt; done]]) وقيس بـ [[time]] الطريقتين: [[xargs -0 -I{} cp --parents "{}"]] و [[xargs -0 cp --parents -t]].`, done: R`عندك رقمين، و [[-t]] أسرع بكتير (في المعمل ١٤ مرة على ويندوز و ١٩ مرة على Ubuntu)، وتقدر تقول ليه في جملة: عدد مرات تشغيل [[cp]].`, sol: R`## القياس

~~~bash
mkdir ../one ../all
time git ls-files -z | xargs -0 -I{} cp --parents "{}" ../one/
time git ls-files -z | xargs -0 cp --parents -t ../all
~~~

| | [[-I{}]] (أمر لكل ملف) | [[-t]] (أمر لكل المجموعة) | الفرق |
|---|---|---|---|
| Windows (Git Bash) | ٢٤٫٩ ثانية | ١٫٨ ثانية | ١٤ مرة |
| Ubuntu 24.04 | ٢٫٤ ثانية | ٠٫٠٦ ثانية | حوالي ٤٠ مرة |

الرقم بيتغيّر مع كل تشغيل ومع كل جهاز (في مرات تانية طلع ١٩ و ٢٢ مرة على Ubuntu)، والترتيب ثابت.

## السبب في جملة

[[-I{}]] بيشغّل برنامج [[cp]] **١٠٠٠ مرة**، و [[-t]] بيشغّله مرة واحدة ويديله الألف اسم.

نسخ ملف فيه رقم مش بياخد وقت. اللي بياخد هو إن نظام التشغيل يفتح برنامج جديد ويقفله. وعلى ويندوز العملية دي أغلى بكتير، عشان كده الرقم هناك ٢٤ ثانية.

دي قاعدة هتقابلها في كل السكربتات: **شغّل الأمر مرة على مجموعة، مش مرة لكل عنصر.** [[find -exec … +]] بدل [[find -exec … \;]] نفس الفكرة بالظبط.` },
            { lvl: 'تحدي', t: R`ابني [[snapshot.sh <dir>]]: بيرفض لو [[<dir>]] جوه الريبو (قارن [[realpath]] بـ [[git rev-parse --show-toplevel]])، وبيرفض لو موجود ومش فاضي، وبينسخ بـ [[-z]] و [[--parents -t]]، ولو على الماك (مفيش [[cp --parents]]) يستخدم [[git archive HEAD | tar -x]] ويقول إن التعديلات اللي مش متسجّلة مش هتيجي.`, done: R`[[./snapshot.sh ./inside]] بيرفض برسالة، و [[./snapshot.sh ../snap]] بيعمل نسخة عدد ملفاتها = [[git ls-files | wc -l]]، وتشغيله تاني على نفس الفولدر بيرفض بدل ما يخلط.`, sol: R`## الكود

~~~bash snapshot.sh
#!/usr/bin/env bash
# snapshot.sh DIR: copy only the tracked files of this repo into DIR
set -euo pipefail
target=$__{1:?usage: snapshot.sh DIR}
top=$(git rev-parse --show-toplevel)

parent=$(cd "$(dirname "$target")" 2>/dev/null && pwd) || { echo "no such folder: $(dirname "$target")" >&2; exit 1; }
target=$parent/$(basename "$target")                  # مسار كامل: هننقل على جذر الريبو بعد شوية
if [ "$(git -C "$parent" rev-parse --show-toplevel 2>/dev/null || true)" = "$top" ]; then
  echo "refused: $1 is inside the repo" >&2; exit 1
fi
[ -z "$(ls -A "$target" 2>/dev/null)" ] || { echo "refused: $1 is not empty" >&2; exit 1; }

cd "$top"; mkdir -p "$target"
if cp --version 2>/dev/null | grep -q GNU; then
  git ls-files -z | xargs -0 cp --parents -t "$target"
else
  echo "no GNU cp: copying the last commit, without your uncommitted changes" >&2
  git archive HEAD | tar -x -C "$target"
fi
echo "copied $(find "$target" -type f | wc -l | tr -d ' ') of $(git ls-files | wc -l | tr -d ' ') tracked files to $1"
~~~

## الناتج

~~~text
$ bash snapshot.sh ./inside
refused: ./inside is inside the repo
$ bash snapshot.sh ../snap
copied 5 of 5 tracked files to ../snap
$ bash snapshot.sh ../snap
refused: ../snap is not empty
~~~

وعلى جهاز مفيهوش GNU [[cp]]:

~~~text
no GNU cp: copying the last commit, without your uncommitted changes
copied 5 of 5 tracked files to ../mac
~~~

## الشرح

- **الرفض الأول:** بيسأل git نفسه «الفولدر اللي هتحط فيه ده تبع أنهي ريبو؟» ([[git -C "$parent" rev-parse --show-toplevel]]). لو نفس الريبو، يرفض.
- **ليه مش مقارنة المسارات بـ [[realpath]]؟** جرّبناها الأول، واشتغلت على Ubuntu **ومرفضتش على ويندوز**: git بيكتب المسار [[C:/Users/…]]، و Git Bash بيكتبه [[/c/Users/…]]. نفس الفولدر بنصّين مختلفين، فالمقارنة قالت «مش هو». لما git يجاوب على السؤالين، الشكل واحد.
- **[[target]] بيتحوّل لمسار كامل قبل [[cd "$top"]]:** من غير كده، [[../snap]] من جوه فولدر فرعي هتشاور على مكان تاني بعد النقل.
- **[[cp --version | grep GNU]]:** بيسأل عن القدرة نفسها، مش عن اسم النظام. فلو حد على الماك مسطّب GNU coreutils، هياخد الطريق الكامل.
- **آخر سطر بيطبع العددين:** لو مش متساويين، تعرف في ساعتها.` },
            { lvl: 'تحدي', t: R`اشرحها لزميل في ٤ سطور: ليه [[git ls-files]] كتب [[docs/ملاحظات.md]] أرقام بين علامات تنصيص، وليه [[-z]] صلّحها، وليه NUL بالذات هو الفاصل الآمن.`, done: R`الشرح فيه: [[core.quotePath]] بيكتب البايتات اللي فوق ١٢٧ octal بين [[" "]] في الناتج العادي؛ و [[-z]] بيطبع الأسامي خام من غير تنصيص؛ و NUL الحرف الوحيد (مع [[/]]) اللي مستحيل يبقى في اسم ملف على لينكس.`, sol: R`## الأربع سطور

1. git بيطبع أسامي الملفات افتراضيًا بشكل آمن لأي ترمنال: أي بايت فوق ١٢٧ بيتكتب رقم octal، والاسم كله بين علامتين تنصيص. الإعداد ده اسمه [[core.quotePath]].
2. الحروف العربي في UTF-8 كلها فوق ١٢٧ (كل حرف بايتين)، فـ [[م]] بقت [[\331\205]]. الملف على الديسك اسمه سليم، اللي اتغيّر هو الطباعة.
3. [[-z]] بيقول لـ git «اللي هيقرا ده برنامج»، فبيطبع الأسامي خام زي ما هي، وبيحط بعد كل اسم NUL بدل سطر جديد.
4. NUL فاصل آمن لأن اسم الملف مينفعش يبقى فيه NUL ولا [[/]]، وأي حرف تاني مسموح، حتى المسافة والسطر الجديد.

## جرّبها

~~~bash
git ls-files docs                              # "docs/\331\205\331\204…"
git -c core.quotePath=false ls-files docs      # docs/ملاحظات.md
~~~

[[core.quotePath=false]] كويس عشان **انت** تقرا. وفي السكربتات استخدم [[-z]]، لأن الاسم اللي فيه مسافة أو سطر جديد لسه بيكسر أي فاصل تاني.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`bash`, run: R`git init -q -b main shop-api && cd shop-api
mkdir -p src docs node_modules/x
printf 'PORT=3000\n' > config.env && printf 'x\n' > src/server.js
printf 'g\n' > "docs/user guide.md" && printf 'node_modules/\n.env\n' > .gitignore
printf 'SECRET=1\n' > .env && printf 'x\n' > node_modules/x/i.js
git add . && git -c user.name=ali -c user.email=ali@example.com commit -qm init
git ls-files | xargs cp --parents -t .. 2>&1 | head -1
mkdir -p ../scratch && git ls-files -z | xargs -0 cp --parents -t ../scratch
find ../scratch -type f | sort
sed -i 's/^PORT=3000$/PORT=4000/' ../scratch/config.env
grep PORT config.env ../scratch/config.env
echo "status:[$(git status --short)]"`, expect: [R`cannot stat 'docs/user'`, R`../scratch/docs/user guide.md`, R`../scratch/config.env:PORT=4000`, R`config.env:PORT=3000`, R`status:[]`] },
            { os: [R`macos`, R`ubuntu`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && mkdir -p src && printf 'x\n' > "src/a b.js" && printf 'S=1\n' > .env && printf '.env\n' > .gitignore
git add . && git -c user.name=ali -c user.email=ali@example.com commit -qm init
mkdir -p ../s4 && git archive HEAD | tar -x -C ../s4
find ../s4 -type f | sort`, expect: [R`../s4/src/a b.js`, R`../s4/.gitignore`] },
          ],
        },
        {
          cmd: "الـ ZIP قديم والشغل على فرع تاني",
          title: "نزّلت المشروع ZIP من GitHub: كل الملفات بتاريخ قديم، والـ login «بيقبل أي حاجة». الـ ZIP اتعمل من الفرع الافتراضي، والشغل الحقيقي على فرع تاني",
          learn: R`تعرف الـ ZIP ده اتعمل من أنهي commit ([[unzip -z]] بيطبع الـ SHA اللي GitHub و [[git archive]] بيحطوه في تعليق الملف)، وإن التواريخ جواه تاريخ الـ commit مش تاريخ التحميل ([[unzip -l]])، وتعرف الفرع الافتراضي ([[git ls-remote --symref]]) وكل الفروع وآخر commit في كل واحد ([[ls-remote --heads]] و [[for-each-ref --sort=-committerdate]])، وتجيب الفرع الصح بس بـ [[git clone --branch --depth]]، وتقرا رسايل الـ commits عشان تفهم إيه اللي مش عندك.`,
          out: R`[[git -C rx log --oneline]] بيطلّع آخر commit في [[release-x]] بتاريخ ديسمبر، و [[lib/login.dart]] فيه نداء الـ API، و [[git merge-base --is-ancestor <sha الـ ZIP> origin/release-x]] بيقول إن الفرع الجديد مبني على نفس الـ commit اللي في الـ ZIP.`,
          desc: R`استلمت مشروع (تطبيق موبايل مثلًا) كـ ZIP من صفحة الريبو على GitHub. فتحته: كل الملفات بتاريخ واحد من ٨ شهور، وشاشة الدخول بتقبل أي إيميل وباسورد، ومفيش أي نداء لـ API. هل المشروع ده فعلًا كده؟
لأ. زرار «Download ZIP» بيعمل الـ ZIP من **الفرع الافتراضي** بس، والشغل الحقيقي كان على فرع تاني.
الترتيب:
1. [[unzip -z file.zip]]: GitHub بيحط SHA الـ commit في تعليق الـ ZIP. ده الـ commit اللي معاك.
2. [[unzip -l file.zip]]: التواريخ = تاريخ الـ commit ده، مش تاريخ التحميل.
3. [[git ls-remote --symref URL HEAD]] و [[git ls-remote --heads URL]]: الفرع الافتراضي، وكل الفروع.
4. [[git clone]] و [[git for-each-ref --sort=-committerdate refs/remotes]]: أحدث فرع.
5. [[git clone --branch <الفرع> --depth 60 URL dir]]، و [[git log --format='%h %ad %an %s' --date=short]].`,
          example: R`unzip -z fieldapp-main.zip
unzip -l fieldapp-main.zip
git ls-remote --symref fieldapp.git HEAD
git ls-remote --heads fieldapp.git
git -C full for-each-ref --sort=-committerdate refs/remotes --format='%(committerdate:short) %(refname:short)'
git clone -q --branch release-x --depth 60 file:///tmp/fieldapp.git rx`,
          lines: [
            R`[[-z]] = اطبع تعليق الـ ZIP بس. GitHub (و [[git archive]]) بيكتبوا فيه الـ SHA الكامل للـ commit اللي الملف اتعمل منه.`,
            R`[[-l]] = اعرض الملفات من غير ما تفك. عمود [[Date]] هنا = تاريخ الـ commit، لأن الأرشيف بيدّي كل الملفات وقت الـ commit.`,
            R`[[--symref ... HEAD]] = الـ HEAD بتاع الريبو البعيد بيشاور على أنهي فرع ([[ref: refs/heads/main]]). ده الفرع الافتراضي، واللي زرار الـ ZIP بياخد منه.`,
            R`[[--heads]] = كل الفروع وآخر commit في كل واحد، من غير clone. لو SHA فرع غير اللي في الـ ZIP، يبقى فيه شغل مش عندك.`,
            R`بعد clone عادي: كل الفروع البعيدة مترتبة من الأحدث للأقدم بتاريخ آخر commit. [[%(committerdate:short)]] = التاريخ من غير ساعة، و [[%(refname:short)]] = الاسم.`,
            R`[[--branch]] = الفرع ده بس يبقى الحالي، و [[--depth 60]] = آخر ٦٠ commit بس، فالتحميل أسرع بكتير لريبو فيه صور وفيديوهات. [[file://]] = اعتبره ريبو بعيد (من غيرها git بيتجاهل [[--depth]] للمسارات المحلية).`,
          ],
          try: R`في [[docker run --rm alpine:3.20]] (مع [[apk add git unzip]]): اعمل ريبو bare [[fieldapp.git]] فيه [[main]] بـ commit من أبريل ([[GIT_COMMITTER_DATE]])، و [[release-x]] فيه commitين في نوفمبر وديسمبر. اعمل [[git archive --format=zip --prefix=fieldapp-main/ main > fieldapp-main.zip]] (زي زرار GitHub)، وامشي على الخطوات الخمسة.`,
          teach: R`## العَرَض

الـ ZIP:

~~~text unzip -l fieldapp-main.zip
Archive:  fieldapp-main.zip
e4c1c9cb394eaaf8680abc84d6304d113c86b1fa
  Length      Date    Time    Name
---------  ---------- -----   ----
        0  04-10-2026 10:00   fieldapp-main/
        0  04-10-2026 10:00   fieldapp-main/lib/
       43  04-10-2026 10:00   fieldapp-main/lib/login.dart
---------                     -------
       43                     3 files
~~~

كل الملفات [[04-10-2026 10:00]]: نفس الدقيقة بالظبط. والكود:

~~~dart lib/login.dart (من الـ ZIP)
bool login(u, p) => true; // TODO real API
~~~

الـ login بيرجّع [[true]] لأي حاجة.

> المعمل: [[alpine:3.20]] فيه [[git]] و [[unzip]]، وريبو bare محلي [[fieldapp.git]] مكان GitHub، و [[git archive]] مكان زرار «Download ZIP» (GitHub نفسه بيعمل الـ ZIP بنفس الطريقة، ومن هنا اسم الفولدر [[fieldapp-main/]] = اسم الريبو والفرع).

---

## ١. الـ ZIP ده من أنهي commit؟

~~~text unzip -z fieldapp-main.zip
Archive:  fieldapp-main.zip
e4c1c9cb394eaaf8680abc84d6304d113c86b1fa
~~~

السطر التاني = تعليق الـ ZIP = SHA الـ commit. ده أهم معلومة في الملف: من غيرها مش هتعرف الـ ZIP ده يطابق أنهي نقطة في التاريخ.

## ٢. التواريخ دي تاريخ إيه؟

نفس الدقيقة لكل الملفات = مش تاريخ تعديل كل ملف، ده **تاريخ الـ commit** ([[First UI screens]] في ١٠ أبريل). يعني الـ ZIP ده صورة من المشروع في أبريل، حتى لو نزّلته النهارده.

---

## ٣. الريبو فيه إيه تاني؟

الفرع الافتراضي:

~~~text git ls-remote --symref fieldapp.git HEAD
ref: refs/heads/main	HEAD
e4c1c9cb394eaaf8680abc84d6304d113c86b1fa	HEAD
~~~

[[main]]، وآخر commit فيه هو نفسه اللي في الـ ZIP. كل الفروع:

~~~text git ls-remote --heads fieldapp.git
e4c1c9cb394eaaf8680abc84d6304d113c86b1fa	refs/heads/main
5d05703d2c0107147f6dfd4d2aec4638e285962d	refs/heads/release-x
~~~

في فرع تاني بـ SHA مختلف.

## ٤. أنهي فرع أحدث؟

[[ls-remote]] مبيقولش تواريخ. بعد [[git clone]]:

~~~text git -C full for-each-ref --sort=-committerdate refs/remotes --format='%(committerdate:short) %(refname:short)'
2026-12-15 origin/release-x
2026-04-10 origin
2026-04-10 origin/main
~~~

[[release-x]] آخر commit فيه من ٧ أيام. [[main]] من ٨ شهور. (السطر [[origin]] لوحده = [[origin/HEAD]]، اللي بيشاور على [[origin/main]].)

> **على GitHub نفسه** (من وثائق [[gh api]]، مش متجرّب هنا لأن الريبو مخترع): [[gh api repos/OWNER/REPO --jq '{default_branch,pushed_at}']] بيدّيك الفرع الافتراضي وآخر push على **أي** فرع. لو [[pushed_at]] أحدث بكتير من تاريخ الـ ZIP، في شغل على فرع تاني. و [[gh api repos/OWNER/REPO/branches --jq '.[].name']] بيطلّع أسامي الفروع من غير clone.

---

## ٥. هات الفرع الصح بس

~~~bash
git clone -q --branch release-x --depth 60 file:///tmp/fieldapp.git rx
git -C rx log --format='%h %ad %an %s' --date=short
~~~

~~~text
5d05703 2026-12-15 dev Remove broad media permissions to comply with store policy
b3b8303 2026-11-02 dev Connect login to the API
e4c1c9c 2026-04-10 dev First UI screens
~~~

- [[%h]] الـ hash القصير، و [[%ad]] تاريخ الكاتب، و [[%an]] اسمه، و [[%s]] أول سطر من الرسالة. [[--date=short]] = [[YYYY-MM-DD]].
- **اقرا الرسايل:** [[Connect login to the API]] = ده اللي ناقص الـ ZIP. و [[Remove broad media permissions to comply with store policy]] = في سبب خارجي (سياسة متجر التطبيقات) ورا تغيير في الصلاحيات. معلومة زي دي مش هتلاقيها في الكود.

~~~text cat rx/lib/login.dart
Future<bool> login(u, p) => api.post("/auth/login", {u, p});
~~~

### إيه بالظبط اللي مش في الـ ZIP؟

~~~text git -C full log --oneline origin/main..origin/release-x
5d05703 Remove broad media permissions to comply with store policy
b3b8303 Connect login to the API
~~~

~~~text git -C full diff --stat origin/main origin/release-x
 lib/login.dart | 2 +-
 perms.yaml     | 1 +
 2 files changed, 2 insertions(+), 1 deletion(-)
~~~

[[A..B]] = الـ commits اللي في [[B]] ومش في [[A]].

### الفرع الجديد مبني على الـ ZIP؟

~~~bash
c=$(unzip -z fieldapp-main.zip | tail -1)
git -C full merge-base --is-ancestor $c origin/release-x && echo "yes: release-x starts from the zip commit"
~~~

~~~text
yes: release-x starts from the zip commit
~~~

[[merge-base --is-ancestor A B]] بيرجّع [[0]] لو [[A]] موجود في تاريخ [[B]]. يعني [[release-x]] = الـ ZIP + commitين. لو كنت اشتغلت على الـ ZIP، شغلك ممكن يتحط فوق [[release-x]] (درس «فولدر ZIP لريبو git»).

---

## حلول اترفضت، وليه

| الحل | ليه لأ |
|---|---|
| تكمّل على الـ ZIP وتكتب الـ API بنفسك | الشغل ده موجود فعلًا على [[release-x]]. هتعيده وتعمل conflict معاه |
| تختار الـ fork الأحدث على GitHub على طول | الأحدث مش معناه الصح. قارن الفروع والـ forks بالـ SHA والرسايل، وأسأل صاحب المشروع |
| [[git clone]] كامل لريبو فيه صور وفيديوهات تقيلة | ممكن يبقى جيجات. [[--branch --depth]] بياخد اللي محتاجه |
| تحكم من تاريخ الملفات في الـ ZIP | ده تاريخ commit واحد، ومبيقولش حاجة عن الفروع التانية |

---

## المنع

١. أول ما تستلم ZIP: [[unzip -z]] واكتب الـ SHA.
٢. لو عندك الرابط: [[git ls-remote --heads]] قبل ما تبدأ، وشوف كام فرع.
٣. اسأل «إنهي فرع شغّال عليه؟» قبل أي سطر كود.
٤. اشتغل من [[git clone]] مش من ZIP، عشان التاريخ والفروع يبقوا معاك.`,
          deep: {
            why: R`الـ ZIP بيشيل التاريخ والفروع، فبيبان كأنه «المشروع». ولو الفرع الافتراضي متساب من شهور والشغل على فرع تاني (حاجة شائعة جدًا: [[develop]] أو [[release]] أو فرع باسم المطور)، هتبني على نسخة قديمة وتعيد شغل موجود. خمس أوامر بيقولولك الحقيقة في دقيقة.`,
            how: R`[[git archive]] بيكتب الـ SHA في تعليق الـ ZIP (الـ comment field في نهاية الملف) لما الأرشيف يتعمل من commit، و GitHub بيستخدم نفس الآلية لـ [[/archive/refs/heads/<branch>.zip]]، وبيدّي كل الملفات وقت الـ commit. [[ls-remote]] بيسأل السيرفر عن الـ refs من غير ما ينزّل objects. و [[--symref]] بيطبع لو [[HEAD]] بيشاور على ref تاني. و [[clone --depth]] بيعمل shallow clone (ملف [[.git/shallow]] بيحدد آخر commit عنده)، و [[--branch]] بيخلّي الفرع ده هو الـ HEAD المحلي.`,
            when: R`أي مشروع وصلك كـ ZIP، أو ريبو مش عارف تاريخه، أو لما الكود «ناقص» حاجة الناس بتقول إنها موجودة، أو قبل ما تعمل fork وتبدأ عليه.`,
            mistakes: R`تحكم على المشروع من الفرع الافتراضي. وتفتكر تاريخ الملفات في الـ ZIP تاريخ آخر تعديل. وتعمل clone كامل لريبو تقيل وإنت محتاج فرع واحد. وتختار أحدث fork من غير ما تقارن. وتنسى [[file://]] مع [[--depth]] لريبو محلي فيتعمل clone كامل. وتبدأ تكتب كود قبل ما تسأل الشغل على أنهي فرع.`,
          },
          sol: R`المعمل في [[alpine:3.20]] بـ git و unzip، وريبو bare محلي بفرعين بتواريخ ثابتة ([[GIT_AUTHOR_DATE]] و [[GIT_COMMITTER_DATE]]): [[unzip -z]] طبع [[e4c1c9c...]]، و [[unzip -l]] كل الملفات [[04-10-2026 10:00]]. [[ls-remote --symref]] = [[ref: refs/heads/main]]، و [[--heads]] فرعين. [[for-each-ref]]: [[2026-12-15 origin/release-x]] الأول. [[clone --branch --depth 60]] و [[git log]]: ٣ commits بالرسايل. [[main..release-x]] = commitين، و [[diff --stat]] = [[login.dart]] و [[perms.yaml]]. [[merge-base --is-ancestor]] = [[yes]]. أوامر [[gh api]] من وثائق GitHub CLI و REST API، مش متجرّبة لأن الريبو مخترع. الأسماء والتواريخ مخترعة.`,
          ref: [
            { t: "Git docs: git-archive (commit ID in the ZIP comment)", url: "https://git-scm.com/docs/git-archive" },
            { t: "Git docs: git-ls-remote (--heads, --symref)", url: "https://git-scm.com/docs/git-ls-remote" },
            { t: "Git docs: git-for-each-ref (--sort, --format)", url: "https://git-scm.com/docs/git-for-each-ref" },
            { t: "Git docs: git-clone (--branch, --depth)", url: "https://git-scm.com/docs/git-clone" },
            { t: "GitHub REST API: Get a repository (default_branch, pushed_at)", url: "https://docs.github.com/en/rest/repos/repos#get-a-repository" },
          ],
          pre: ["git/فولدر ZIP لريبو git", { to: "git/git archive و export-ignore و export-subst", why: R`لو عايز تفهم [[git archive]] بيعمل الـ ZIP إزاي` }],
          practice: [
            { lvl: 'سريع', t: R`زميلك بعتلك [[shop-api-develop.zip]]. من الاسم بس: الـ ZIP ده اتعمل من أنهي فرع غالبًا؟ وإيه الأمر اللي يأكد ده ويقولك الـ commit؟ ولو [[unzip -l]] كل التواريخ فيه من ٣ أيام، ده معناه إيه؟`, done: R`فرع [[develop]]، و [[unzip -z]] للـ SHA، والتواريخ = تاريخ الـ commit (آخر commit على الفرع ده من ٣ أيام).`, sol: R`- **الاسم:** GitHub بيسمّي الـ ZIP والفولدر اللي جواه [[<الريبو>-<الفرع>]]، فـ [[shop-api-develop]] = ريبو [[shop-api]] فرع [[develop]] (في المعمل [[fieldapp-main/]] = ريبو [[fieldapp]] فرع [[main]]). بس الاسم ممكن يتغيّر بإيد اللي بعته، فمتعتمدش عليه.
- **التأكيد:** [[unzip -z shop-api-develop.zip]] بيطبع الـ SHA، وبعدين [[git ls-remote --heads <URL>]] وشوف الـ SHA ده آخر commit في أنهي فرع (أو [[git branch -r --contains <sha>]] بعد clone).
- **التواريخ:** كلها نفس الوقت = تاريخ الـ commit اللي الـ ZIP اتعمل منه. من ٣ أيام = الـ ZIP ده حديث. بس ده مش معناه إن مفيش فروع أحدث.

في المعمل: [[unzip -z]] طلّع [[e4c1c9c...]]، و [[ls-remote --heads]] بيّن إن ده [[refs/heads/main]] بالظبط.` },
            { lvl: 'تطبيق', t: R`ابني المعمل، وبعدين اعمل clone لـ [[release-x]] مرة بـ [[file://]] و [[--depth 1]] ومرة بمسار عادي و [[--depth 1]]. عدّ الـ commits في كل واحد بـ [[git rev-list --count HEAD]]. ليه مختلفين؟`, done: R`بـ [[file://]] الرقم [[1]]، ومن غيره [[3]] مع تحذير إن [[--depth]] اتجاهل.`, sol: R`~~~bash
git clone -q --branch release-x --depth 1 file:///tmp/fieldapp.git a
git -C a rev-list --count HEAD
git clone -q --branch release-x --depth 1 /tmp/fieldapp.git b
git -C b rev-list --count HEAD
~~~

~~~text
1
warning: --depth is ignored in local clones; use file:// instead.
3
~~~

- مع مسار محلي عادي، git بيعمل clone «محلي» سريع (بينسخ أو يعمل hardlinks للـ objects)، فبيتجاهل [[--depth]] وبيقولك.
- [[file://]] بيخليه يستخدم البروتوكول العادي زي أي ريبو بعيد، فـ [[--depth]] بيشتغل.
- على GitHub ([[https://]]) المشكلة دي مش موجودة: [[--depth]] دايمًا بيشتغل.` },
            { lvl: 'تحدي', t: R`اكتب [[zip-vs-branches.sh <zip> <repo-url>]]: بيطلّع الـ SHA من الـ ZIP، ويقول هو آخر commit في أنهي فرع (أو «مش آخر commit في أي فرع»)، ويطبع كل الفروع مترتبة بالتاريخ، وكام commit في كل فرع مش موجود في الـ ZIP.`, done: R`على المعمل: [[zip = main (e4c1c9c)]]، وتحتها [[release-x: 2 commits not in zip]] و [[main: 0 commits not in zip]].`, sol: R`~~~bash zip-vs-branches.sh
#!/bin/sh
# zip-vs-branches.sh <zip> <repo-url>: الـ ZIP ده من أنهي فرع، والفروع التانية فيها إيه زيادة
zip=$1; url=$2
sha=$(unzip -z "$zip" | tail -1)
match=$(git ls-remote --heads "$url" | awk -v s="$sha" '$1==s {sub("refs/heads/","",$2); print $2}')
echo "zip = $__{match:-not the tip of any branch} ($(echo "$sha" | cut -c1-7))"
tmp=$(mktemp -d); git clone -q --bare "$url" "$tmp/r.git"
git -C "$tmp/r.git" for-each-ref --sort=-committerdate refs/heads --format='%(committerdate:short) %(refname:short)' |
while read -r d b; do
  n=$(git -C "$tmp/r.git" rev-list --count "$sha..$b")
  echo "$d $b: $n commits not in zip"
done
rm -rf "$tmp"
~~~

~~~text sh zip-vs-branches.sh fieldapp-main.zip /tmp/fieldapp.git
zip = main (e4c1c9c)
2026-12-15 release-x: 2 commits not in zip
2026-04-10 main: 0 commits not in zip
~~~

- [[awk -v s="$sha" '$1==s ...']] = السطر اللي الـ hash فيه = SHA الـ ZIP، وشيل [[refs/heads/]] من الاسم.
- [[git clone --bare]] = من غير ملفات شغل، الفروع بتبقى [[refs/heads]] على طول (مش [[refs/remotes]]).
- [[rev-list --count A..B]] = عدد الـ commits اللي في [[B]] ومش في [[A]].
- [[mktemp -d]] و [[rm -rf "$tmp"]] = فولدر مؤقت يتمسح في الآخر.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q --bare -b main app.git && git init -q -b main w && cd w && git config user.email me@example.test && git config user.name me
echo v1 > f.txt && git add f.txt && git commit -qm one && git push -q ../app.git main
git switch -qc release-x && echo v2 > f.txt && git commit -qam two && git push -q ../app.git release-x
cd .. && git ls-remote --symref app.git HEAD | head -1
git -C app.git archive --format=tar main | tar -tf -
git -C app.git rev-list --count main..release-x`, expect: [R`ref: refs/heads/main`, R`f.txt`, R`1`] },
          ],
        },
        {
          cmd: "clone --no-checkout و git diff: كل الملفات ممسوحة",
          title: "بعد git clone --no-checkout، الأمر git diff <commit> بيقول كل الملفات ممسوحة: الـ index فاضي، و git read-tree HEAD بيرجّع المقارنة صح",
          learn: R`تفهم إن [[git diff <commit>]] بيقارن الـ commit بالملفات **اللي git متابعها** (اللي في الـ index) بس، فلما الـ index يبقى فاضي بعد [[git clone --no-checkout]] كل ملف بيبان ممسوح حتى لو موجود على الديسك. تكشفها بـ [[git ls-files | wc -l]]، وتصلّحها بـ [[git read-tree HEAD]] أو [[git reset -q]] من غير ما تلمس ملفاتك، وتحط فحص في سكربتك يرفض لما «أكتر من النص مختلف».`,
          out: R`[[git ls-files | wc -l]] بيقول [[0]]، و [[git diff HEAD --stat]] بيقول [[4 files changed, 5 deletions(-)]]. بعد [[git read-tree HEAD]] الرقم [[4]]، والـ diff بيبيّن تعديلك الحقيقي بس: [[style.css | 1 +]].`,
          desc: R`عندك فولدر من ZIP (من غير [[.git]])، وعايز تعرف هو أقرب لأنهي commit. عشان توفّر وقت عملت [[git clone --no-checkout]] ونقلت الـ [[.git]] جوه الفولدر. أي [[git diff]] بيقول **كل** الملفات ممسوحة، مع إن الملفات قدامك.
1. **العَرَض:** [[git diff HEAD --stat]] = كل الملفات [[deletions]]، و [[git status --short]] بيطلّع كل ملف مرتين: [[D]] و [[??]].
2. **التضييق:** [[git ls-files | wc -l]] = [[0]]. git مش متابع ولا ملف.
3. **السبب:** [[--no-checkout]] مبيملاش الـ index. و [[git diff <commit>]] بيقارن الـ commit بالملفات اللي في الـ index، فالملفات اللي مش فيه «مش موجودة» بالنسباله.
4. **الحل:** [[git read-tree HEAD]] (أو [[git reset -q]]): بيملا الـ index من الـ commit ومبيلمسش الديسك.
5. **التأكيد:** [[git ls-files | wc -l]] = عدد ملفات الـ commit، والـ diff فيه تعديلك بس.
6. **المنع:** سكربت المقارنة يرفض لو أكتر من نص الملفات مختلف.`,
          example: R`git clone -q --no-checkout shop tmp && mv tmp/.git zipdir/ && rmdir tmp
cd zipdir
git ls-files | wc -l
git diff HEAD --stat
git read-tree HEAD
git ls-files | wc -l
git diff HEAD --stat`,
          lines: [
            R`بينزّل تاريخ الريبو [[shop]] من غير ما يطلّع ملفات ([[--no-checkout]])، وبينقل الـ [[.git]] جوه فولدر الـ ZIP، وبيمسح الفولدر المؤقت الفاضي.`,
            R`بيدخل فولدر الـ ZIP، اللي بقى ريبو.`,
            R`بيعدّ الملفات اللي في الـ index (اللي git متابعها): [[0]].`,
            R`بيقارن الـ commit بالفولدر: كل الملفات [[deletions]]، لأن الـ index فاضي.`,
            R`بيملا الـ index من الـ commit اللي عليه [[HEAD]]، من غير ما يكتب أي ملف على الديسك.`,
            R`بيعدّ تاني: [[4]]، زي عدد ملفات الـ commit.`,
            R`المقارنة دلوقتي حقيقية: [[style.css]] بس، وهو الملف اللي عدّلته.`,
          ],
          try: R`اعمل ريبو فيه ٤ ملفات و commit، وانسخ ملفاته لفولدر تاني وعدّل ملف واحد. اعمل [[git clone --no-checkout]] وانقل الـ [[.git]] للفولدر. شغّل [[git status --short]]: ليه كل ملف طالع مرتين؟ وبعد [[git read-tree HEAD]]؟`,
          teach: R`## ١. المعمل

ريبو [[shop]] فيه ٤ ملفات و commitين ([[v2]] زوّد سطر في [[app.js]]). وفولدر [[zipdir]] فيه نفس ملفات [[v2]]، وزيادة سطر في [[style.css]] (ده «تعديلك»).

~~~bash
git clone -q --no-checkout shop tmp && mv tmp/.git zipdir/ && rmdir tmp
cd zipdir
git diff HEAD --stat
git status --short
~~~

~~~text Git Bash
 README.md  | 1 -
 app.js     | 2 --
 index.html | 1 -
 style.css  | 1 -
 4 files changed, 5 deletions(-)
D  README.md
D  app.js
D  index.html
D  style.css
?? README.md
?? app.js
?? index.html
?? style.css
~~~

**كل ملف طالع مرتين:** [[D]] في العمود الأول (الـ index فاضي، فبالنسبة للـ commit الملف «اتشال من الـ staging»)، و [[??]] (الملف على الديسك بس git مش متابعه). ده التوقيع بتاع المشكلة.

## ٢. التضييق: سؤال واحد

~~~bash
git ls-files | wc -l
~~~

~~~text
0
~~~

[[git ls-files]] بيطبع الملفات اللي في الـ index. [[0]] يعني git مش متابع حاجة.

## ٣. السبب

git بيشتغل على تلات حاجات: **الـ commit** (التاريخ)، و**الـ index** (قايمة الملفات المتابعة بأرقامها)، و**الفولدر** (الملفات على الديسك).

- [[git clone]] العادي بينزّل التاريخ، **وبيملا الـ index**، وبيكتب الملفات.
- [[git clone --no-checkout]] (أو [[-n]]) بينزّل التاريخ بس. الـ index فاضي.
- [[git diff <commit>]] بيقارن الـ commit بالفولدر، **لكن بس للملفات اللي في الـ index**. الملف اللي مش في الـ index مش بيتقرا، فبالنسبة للمقارنة هو مش موجود.

## ٤. الحل

~~~bash
git read-tree HEAD
git ls-files | wc -l
git diff HEAD --stat
git status --short
~~~

~~~text Git Bash
4
 style.css | 1 +
 1 file changed, 1 insertion(+)
 M style.css
~~~

- **[[git read-tree HEAD]]:** بيقرا شجرة الملفات بتاعة الـ commit ويحطها في الـ index. مبيكتبش على الديسك.
- **[[git reset -q]]** (من غير [[--hard]]) بيعمل نفس النتيجة هنا: رجّع الـ index لـ [[HEAD]] وسيب الملفات. جرّبته وطلّع [[ M style.css]] بالظبط.

ودلوقتي أي مقارنة حقيقية:

~~~bash
git diff HEAD~1 --stat
~~~

~~~text
 app.js    | 1 +
 style.css | 1 +
 2 files changed, 2 insertions(+)
~~~

الفولدر أقرب لـ [[HEAD]] (ملف واحد مختلف) منه لـ [[HEAD~1]] (ملفين).

## ٥. البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| [[git checkout main]] | رفض: [[error: The following untracked working tree files would be overwritten by checkout]]. ولو عدّى (بـ [[-f]]) هيكتب فوق تعديلك. |
| [[git reset --hard]] | بيكتب نسخة الـ commit فوق الملفات، فتعديلك في [[style.css]] يضيع. |
| [[git add -A]] | بيملا الـ index من **الديسك**، فالـ diff بين الـ commit والـ index هيبقى صح، بس انت كده عملت staging لحاجات مكنتش ناوي عليها. |
| clone عادي | صح وآمن، بس بيكتب نسخة تانية من الملفات. [[read-tree]] أسرع لما الفولدر موجود أصلًا. |

## ٦. المنع: فحص «أكتر من النص»

أي سكربت بيقارن فولدر بـ commits يرفض لو الفرق كبير بشكل مش منطقي:

~~~bash guard-diff.sh
c=$__{1:-HEAD}
total=$(git ls-tree -r --name-only "$c" | wc -l)
changed=$(git diff --name-only "$c" | wc -l)
echo "$changed of $total differ from $c"
if [ $((changed * 2)) -gt "$total" ]; then echo "refusing: more than half differ, check the index first (git ls-files | wc -l)"; exit 1; fi
echo ok
~~~

~~~text قبل read-tree، وبعده
4 of 4 differ from HEAD~1
refusing: more than half differ, check the index first (git ls-files | wc -l)
exit=1
2 of 4 differ from HEAD~1
ok
exit=0
~~~

الفحص ده كان معمول عشان غلطة تانية (فولدر ملوش علاقة بالريبو)، ومسك الغلطة دي كمان.

## ٧. على لينكس

نفس المعمل في Docker (git 2.45.4): [[files in index: 0]] و [[4 files changed, 5 deletions(-)]]، وبعد [[read-tree]] [[files in index: 4]] و [[style.css | 1 +]].`,
          deep: {
            why: R`git بيقارن اللي **متابعه**. الـ index هو القايمة دي. أي حاجة بتفضّي الـ index ([[--no-checkout]]، أو [[git rm --cached -r .]]، أو إنك تنقل [[.git]] من مكان لمكان) بتخلّي الملفات اللي على الديسك «غريبة» عن git.`,
            how: R`أول سؤال: [[git ls-files | wc -l]] (الملفات اللي git متابعها في الـ index)، وقارنه بـ [[git ls-tree -r --name-only HEAD | wc -l]] (الملفات اللي في الـ commit نفسه). لو الأول [[0]] والتاني أكبر، الـ index فاضي: املاه بـ [[git read-tree HEAD]]، اللي بيقرا شجرة الـ commit ويكتبها في الـ index من غير ما يلمس أي ملف على الديسك، وبعدين اعمل المقارنة تاني.`,
            when: R`كل ما تركّب [[.git]] على فولدر موجود: ZIP، أو نسخة من سيرفر، أو backup. وكل ما الـ diff يطلع كله [[D]] أو كل ملف يطلع [[D]] و [[??]] مع بعض.`,
            mistakes: R`- تصدّق الـ diff وتقول «الفولدر ملوش علاقة بالريبو».
- تعمل [[git checkout -f]] أو [[reset --hard]] عشان «تظبط» وتمسح تعديلك.
- تفتكر [[--no-checkout]] بيوفّر وقت في كل حالة: هو بيوفّر كتابة الملفات، بس محتاج [[read-tree]] بعده لو هتقارن.`,
          },
          sol: R`اتجرّب في Git Bash على ويندوز (مع [[core.autocrlf=false]] عشان رسايل CRLF متدخلش في الناتج)، وفي Docker على لينكس بـ git 2.45.4: نفس الأرقام. الريبو والملفات مخترعة.`,
          ref: [
            { t: "git clone (--no-checkout)", url: "https://git-scm.com/docs/git-clone" },
            { t: "git diff", url: "https://git-scm.com/docs/git-diff" },
            { t: "git read-tree", url: "https://git-scm.com/docs/git-read-tree" },
            { t: "git ls-files", url: "https://git-scm.com/docs/git-ls-files" },
          ],
          pre: [{ to: "git/فولدر ZIP لريبو git", why: R`نفس المعمل: فولدر من غير .git وعايز تعرف هو أنهي نسخة` }],
          practice: [
            { lvl: 'سريع', t: R`اعمل [[git clone --no-checkout]] لأي ريبو صغير عندك، وادخله، وشغّل [[ls -A]] و [[git ls-files | wc -l]] و [[git status --short | head -4]]. فسّر اللي ظهر.`, done: R`شفت إن الفولدر فيه [[.git]] بس، والـ index [[0]]، وكل ملف [[D]].`, sol: R`~~~bash
git clone -q --no-checkout shop copy && cd copy
ls -A
git ls-files | wc -l
git status --short | head -4
~~~

~~~text Git Bash
.git
0
D  README.md
D  app.js
D  index.html
D  style.css
~~~

- الفولدر فاضي غير [[.git]]: [[--no-checkout]] ما كتبش ملفات.
- الـ index [[0]]، فـ git شايف إن كل ملف في الـ commit «اتشال».
- مفيش [[??]] هنا، لأن الديسك فاضي فعلًا. في فولدر الـ ZIP كان فيه [[??]] كمان لكل ملف.` },
            { lvl: 'تطبيق', t: R`في فولدر الـ ZIP بعد ما نقلت فيه [[.git]] من clone بـ [[--no-checkout]]: صلّح المقارنة بطريقتين مختلفتين ([[read-tree]] و [[reset -q]]) على نسختين من الفولدر، وأثبت إن الاتنين طلّعوا نفس الناتج، وإن تعديلك فضل على الديسك.`, done: R`الاتنين طلّعوا [[ M style.css]]، و [[tail -1 style.css]] لسه فيه سطرك.`, sol: R`~~~bash
cd zipdir && git read-tree HEAD && git status --short && tail -1 style.css && cd ..
cd z2 && git reset -q && git status --short && tail -1 style.css
~~~

~~~text Git Bash
 M style.css
my change
 M style.css
my change
~~~

- [[read-tree HEAD]]: بيكتب الـ index من شجرة الـ commit.
- [[reset -q]] من غير [[--hard]] = [[--mixed]]: بيرجّع الـ index لـ [[HEAD]] ومبيلمسش الفولدر. [[-q]] بيسكّت قايمة «Unstaged changes».
- [[ M]] (مسافة قبل الـ M) = الملف متغير على الديسك ومش متعمله staging. ده الصح.
- ولو جرّبت [[git checkout main]] قبل التصليح: [[error: The following untracked working tree files would be overwritten by checkout]] و [[exit=1]]. git نفسه رفض يكتب فوق ملفاتك.` },
            { lvl: 'تحدي', t: R`اكتب [[guard-diff.sh <commit>]]: بيعدّ ملفات الـ commit والملفات المختلفة عنه، ويرفض بـ [[exit 1]] لو أكتر من النص مختلف، ويقول للمستخدم يشيك على إيه. جرّبه قبل [[read-tree]] وبعده.`, done: R`قبل: [[4 of 4]] و [[refusing]] و [[exit=1]]. بعد: [[2 of 4]] و [[ok]] و [[exit=0]].`, sol: R`~~~bash guard-diff.sh
c=$__{1:-HEAD}
total=$(git ls-tree -r --name-only "$c" | wc -l)
changed=$(git diff --name-only "$c" | wc -l)
echo "$changed of $total differ from $c"
if [ $((changed * 2)) -gt "$total" ]; then echo "refusing: more than half differ, check the index first (git ls-files | wc -l)"; exit 1; fi
echo ok
~~~

~~~text bash guard-diff.sh HEAD~1; echo "exit=$?" (قبل read-tree ثم بعده)
4 of 4 differ from HEAD~1
refusing: more than half differ, check the index first (git ls-files | wc -l)
exit=1
2 of 4 differ from HEAD~1
ok
exit=0
~~~

- [[$__{1:-HEAD}]]: أول وسيط، ولو مفيش يبقى [[HEAD]].
- [[git ls-tree -r --name-only]]: ملفات الـ commit نفسه (مش الـ index)، فالعدد صح حتى لو الـ index فاضي.
- [[git diff --name-only "$c"]]: اسم كل ملف مختلف، و [[wc -l]] بيعدّهم.
- [[changed * 2 > total]] بدل القسمة: الحساب في bash أرقام صحيحة بس.
- رسالة الرفض بتقول **الخطوة الجاية** ([[git ls-files | wc -l]])، مش «فيه مشكلة» وخلاص.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`g() { git -c user.name=me -c user.email=me@lab.test -c core.autocrlf=false -c init.defaultBranch=main "$@"; }
g init -q shop && for f in a.txt b.txt; do echo "v1 $f" > shop/$f; done && g -C shop add . && g -C shop commit -qm v1
mkdir zipdir && cp shop/*.txt zipdir/ && echo more >> zipdir/b.txt
g clone -q --no-checkout shop tmp && mv tmp/.git zipdir/ && rmdir tmp && cd zipdir
echo "index=$(git ls-files | wc -l | tr -d ' ')"
echo "before=$(git diff --name-only HEAD | wc -l | tr -d ' ')"
git read-tree HEAD
echo "index=$(git ls-files | wc -l | tr -d ' ')"
echo "after=$(git diff --name-only HEAD | tr -d '\n')"`, expect: [R`index=0`, R`before=2`, R`index=2`, R`after=b.txt`] },
          ],
        },
        {
          cmd: "تعارض في ملفات متولّدة بس، وبعده git branch -d رافض",
          title: "دمج فرع فيه تعارض في ملفات بيكتبها سكربت بس: متحلّوش بإيدك، ولّده من جديد. وبعده git branch -d بيقول «not fully merged» عشان بيقارن بالفرع اللي انت واقف عليه",
          learn: R`تعرف تفرّق بين الملفات المتعارضة فعلًا والملفات اللي اندمجت لوحدها بـ [[git diff --name-only --diff-filter=U]]، وتحل تعارض الملفات المتولّدة بإنك تشغّل السكربت اللي بيكتبها مش بإنك تختار سطور. وتفهم إن [[git branch -d]] بيقارن بـ [[HEAD]]، فتتأكد بنفسك بـ [[git log main..BRANCH]] قبل [[-D]].`,
          out: R`[[CONFLICT (content): Merge conflict in meta.js]] و [[search-index.js]]، و [[git status --short]] بيطلّع [[UU]] قدامهم. بعد [[node build.js]] و [[git add]]: [[count: 3]] و [[M  meta.js]]. ومن فرع تالت: [[error: the branch 'lessons-b' is not fully merged]]، مع إن [[git log --oneline main..lessons-b | wc -l]] = [[0]].`,
          desc: R`فرع دروس [[lessons-b]] اتعمل من نقطة قديمة، والـ [[main]] اتقدّم بدرس تاني. الاتنين شغّلوا سكربت بيكتب ملفين من الدروس ([[meta.js]] و [[search-index.js]]). الدمج وقف بتعارض في الملفين دول بس.
1. **العَرَض:** [[CONFLICT (content)]] في ملفين، و [[Auto-merging]] لباقي الملفات.
2. **التضييق:** [[git diff --name-only --diff-filter=U]]: المتعارض = الملفين المتولّدين بس.
3. **السبب:** كل فرع ولّد الملفين من دروسه هو، فالسطرين اتغيروا في الناحيتين.
4. **الحل:** خد أي نسخة ([[--theirs]] أو [[--ours]])، وشغّل السكربت فيكتبهم من الدروس المدموجة، و [[git add]].
5. **التأكيد:** الملف المتولّد فيه الدروس كلها ([[count: 3]])، و [[PLAN.md]] فيه سطور الفرعين.
6. **الفخ التاني:** [[git branch -d]] من فرع تالت بيرفض. اتأكد بـ [[git log main..lessons-b]] وبعدين امسح.`,
          example: R`git merge --no-ff --no-commit lessons-b
git diff --name-only --diff-filter=U
git checkout --theirs meta.js search-index.js
node build.js
git add meta.js search-index.js && git commit -qm "Merge lessons-b"
git log --oneline main..lessons-b | wc -l
git branch -d lessons-b`,
          lines: [
            R`بيبدأ الدمج ويقف قبل الـ commit ([[--no-commit]])، ومن غير fast-forward ([[--no-ff]]) عشان يبقى فيه merge commit. وقف بـ [[CONFLICT]] في ملفين.`,
            R`بيطبع أسماء الملفات اللي لسه متعارضة بس ([[U]] = Unmerged). هنا [[meta.js]] و [[search-index.js]].`,
            R`بيكتب نسخة الفرع اللي بتدمجه ([[--theirs]]) في الملفين، فتختفي علامات [[<<<<<<<]]. النسخة نفسها لسه غلط، بس دلوقتي ملف سليم يتقري.`,
            R`بيشغّل السكربت اللي بيولّد الملفين من فولدر [[lessons/]]، اللي فيه دلوقتي دروس الفرعين.`,
            R`[[git add]] هو اللي بيقول لـ git «التعارض اتحل» (الـ [[UU]] بيبقى [[M]])، وبعدين الـ merge commit.`,
            R`بيعدّ الـ commits اللي في [[lessons-b]] ومش في [[main]]: [[0]] يعني الفرع كله جوه [[main]].`,
            R`بيمسح الفرع لو git شايفه مدموج **في الفرع اللي انت واقف عليه**. من [[main]] ينجح، ومن فرع تاني ممكن يرفض.`,
          ],
          try: R`ابني المعمل اللي تحت (ريبو فيه [[build.js]] بيكتب [[meta.js]] من فولدر [[lessons]]، وفرعين كل واحد زوّد درس). ادمج، وبص على [[meta.js]] قبل ما تحل: السطر [[count]] فيه كام؟ وليه مفيش تعارض عليه؟`,
          teach: R`## ١. المعمل

ريبو [[site]] فيه فولدر [[lessons/]] وسكربت [[build.js]] بيكتب منه ملفين: [[meta.js]] (عدد الدروس وأساميهم) و [[search-index.js]] (نصوصهم). الملفين دول **متولّدين**: محدش بيكتبهم بإيده، والسكربت بيكتبهم من الأول كل مرة.

~~~js build.js
const fs=require('fs');const f=fs.readdirSync('lessons').sort();
fs.writeFileSync('meta.js','const META = {\n  count: '+f.length+',\n  files: '+JSON.stringify(f)+'\n};\n');
fs.writeFileSync('search-index.js','const IDX = '+JSON.stringify(f.map(x=>fs.readFileSync('lessons/'+x,'utf8').trim()))+';\n');
~~~

- فرع [[lessons-b]] اتعمل من أول commit، وزوّد [[lessons/02.txt]] وسطر في [[PLAN.md]]، وشغّل [[node build.js]].
- وفي الوقت ده [[main]] زوّد [[lessons/03.txt]] وسطر في أول [[PLAN.md]]، وشغّل [[node build.js]] برضه.

## ٢. الدمج والعَرَض

~~~bash
git merge --no-ff --no-commit lessons-b
~~~

~~~text Git Bash
Auto-merging PLAN.md
Auto-merging meta.js
CONFLICT (content): Merge conflict in meta.js
Auto-merging search-index.js
CONFLICT (content): Merge conflict in search-index.js
Automatic merge failed; fix conflicts and then commit the result.
~~~

[[Auto-merging]] معناها git **حاول** يدمج الملف. لو بعدها مفيش [[CONFLICT]] يبقى نجح لوحده ([[PLAN.md]] هنا: كل فرع عدّل مكان مختلف). الـ exit code بتاع الأمر [[1]].

## ٣. التضييق: مين المتعارض فعلًا؟

~~~bash
git status --short
git diff --name-only --diff-filter=U
~~~

~~~text
M  PLAN.md
A  lessons/02.txt
UU meta.js
UU search-index.js
meta.js
search-index.js
~~~

- [[UU]]: الملف اتغيّر في الناحيتين ولسه متعارض (Unmerged، Updated في الاتنين).
- [[M ]] و [[A ]] في العمود الأول: اندمجوا لوحدهم وجاهزين للـ commit.
- [[--diff-filter=U]] بيطبع المتعارض بس، فتعرف تقرر بسرعة: **كل** الملفات دي متولّدة؟ يبقى الحل تحت.

## ٤. ليه متحلّش التعارض بإيدك

~~~text meta.js وقت التعارض
const META = {
  count: 2,
<<<<<<< HEAD
  files: ["01.txt","03.txt"]
=======
  files: ["01.txt","02.txt"]
>>>>>>> lessons-b
};
~~~

بص على [[count: 2]]: **مفيش** تعارض عليه، لأن الفرعين غيّروه لنفس القيمة ([[1]] → [[2]]). بس الصح [[3]] (عندنا ٣ دروس بعد الدمج). يعني حتى الجزء اللي git دمجه «بنجاح» غلط. لو اخترت سطر [[files]] من الناحيتين بإيدك هتنسى الـ [[count]]، وفي [[search-index.js]] (سطر واحد طويل) هتغلط أكتر.

الملف المتولّد نتيجة لمصدر. المصدر (فولدر [[lessons/]]) اندمج صح، فولّد النتيجة منه تاني.

## ٥. الحل

~~~bash
git checkout --theirs meta.js search-index.js
node build.js
cat meta.js
git add meta.js search-index.js
git status --short
~~~

~~~text Git Bash
Updated 2 paths from the index
const META = {
  count: 3,
  files: ["01.txt","02.txt","03.txt"]
};
M  PLAN.md
A  lessons/02.txt
M  meta.js
M  search-index.js
~~~

- **[[git checkout --theirs]]** بيكتب نسخة الفرع اللي بتدمجه من الـ index ([[--ours]] = نسخة فرعك). أي واحدة تنفع هنا، لأننا هنكتب فوقها. الفايدة إن الملف يبقى من غير علامات [[<<<<<<<]] لو السكربت بيقراه.
- **[[node build.js]]** بيكتب الملفين من الدروس التلاتة. في مشروع حقيقي ده [[npm run build]] أو [[npm run check]] أو أي أمر بيولّدهم.
- **قبل [[git add]] الملف لسه [[UU]]** حتى لو محتواه بقى صح: git مبيعرفش إنك حليت غير لما تعمل [[add]].

وبعدين اتأكد إن الملفات اللي اندمجت لوحدها سليمة: [[cat PLAN.md]] (السطرين موجودين)، ولو فيه JSON: [[node -e "JSON.parse(require('fs').readFileSync('data.json','utf8'))"]] (لو اتكسر بيطبع زي [[SyntaxError: Expected double-quoted property name in JSON at position 7]]).

~~~bash
git commit -qm "Merge lessons-b"
git log --oneline --graph
~~~

~~~text
*   97844ea Merge lessons-b
|\
| * da4c2f1 lesson: loops
* | 4270069 lesson: files
|/
* 3e4b284 start
~~~

## ٦. الفخ التاني: [[git branch -d]] بيرفض فرع مدموج

بعد الدمج، الريبو كان واقف على فرع تالت ([[design]]، معمول من قبل الدمج):

~~~bash
git branch -d lessons-b
~~~

~~~text
error: the branch 'lessons-b' is not fully merged
hint: If you are sure you want to delete it, run 'git branch -D lessons-b'
hint: Disable this message with "git config set advice.forceDeleteBranch false"
~~~

**السبب:** [[-d]] بيسأل «الفرع ده جوه **الفرع اللي أنا واقف عليه**؟» (أو جوه الـ upstream بتاعه لو ليه). [[lessons-b]] جوه [[main]]، بس مش جوه [[design]]. git مش بيعرف إنت قصدك [[main]].

**اسأل السؤال الصح بنفسك:**

~~~bash
git log --oneline main..lessons-b | wc -l
git branch --merged main
git log --oneline design..lessons-b
~~~

~~~text
0
* design
  lessons-b
  main
da4c2f1 lesson: loops
~~~

- [[main..lessons-b]] = الـ commits اللي في [[lessons-b]] ومش في [[main]]. [[0]] = مدموج كله.
- [[git branch --merged main]] = كل فرع آخره جوه [[main]]. ([[design]] طالع لأنه معمول من commit قديم في [[main]].)
- [[design..lessons-b]] فيه commit، وده بالظبط اللي خلّى [[-d]] يرفض.

**المسح:** يا إما [[git switch main]] وبعدين [[git branch -d lessons-b]] (ينجح: [[Deleted branch lessons-b (was da4c2f1).]])، يا إما بعد التأكيد اللي فوق [[git branch -D lessons-b]] من أي مكان.

## ٧. البديل المرفوض: [[-D]] على طول

[[-D]] بيمسح من غير ما يسأل. لو الفرع فيه commit مش مدموج، بيضيع من غير تحذير. الأمل الوحيد ساعتها الرقم اللي اتطبع:

~~~bash
git branch -D lessons-c
git branch lessons-c d50fded
git branch --no-merged main
~~~

~~~text
Deleted branch lessons-c (was d50fded).
  lessons-c
~~~

[[(was d50fded)]] هو آخر commit في الفرع، و [[git branch NAME SHA]] بيرجّعه. لو الرسالة ضاعت: [[git reflog]] (لو كنت عملت checkout للفرع ده قبل كده). يعني [[-D]] من غير [[git log main..BRANCH]] قبلها = رهان.

## ٨. [[git worktree remove]] كمان بيحميك

لو الفرع كان في worktree لوحده:

~~~bash
git worktree remove ../wt-c
~~~

~~~text
fatal: '../wt-c' contains modified or untracked files, use --force to delete it
~~~

رفض لأن فيه ملف جديد مش متحفظ ([[?? lessons/04.txt]]). اعمل commit (أو انقل الملف)، وبعدها [[git worktree remove ../wt-c]] بينجح. وحتى بعد ما الـ worktree يتشال، [[git branch -d lessons-c]] لسه بيقول [[not fully merged]] لأن الـ commit اللي اتعمل هناك مش في [[main]]. الحمايتين مستقلين.

## ٩. على لينكس

نفس المعمل في [[node:22-alpine]] بـ git 2.56.1: نفس الـ [[CONFLICT]] في الملفين، و [[Updated 2 paths from the index]]، و [[error: the branch 'lessons-b' is not fully merged]] من [[design]].`,
          deep: {
            why: R`git بيدمج نصوص سطر بسطر، ومبيعرفش إن الملف ده «نتيجة» لملفات تانية. فالتعارض في ملف متولّد مش سؤال «أنهي سطر صح»، ده علامة إن المصدر اتغيّر في الناحيتين. والمصدر غالبًا اندمج لوحده صح، فالنتيجة الصح = إنك تولّدها منه.`,
            how: R`(١) [[git diff --name-only --diff-filter=U]]. (٢) لو كلها متولّدة: [[git checkout --theirs -- FILES]] ← أمر التوليد ← [[git add FILES]]. (٣) لو فيه ملف مصدر متعارض كمان: حلّه هو الأول بإيدك، وبعدين ولّد. (٤) قبل [[branch -d]]: [[git log --oneline BASE..BRANCH]]؛ لو الناتج فاضي امسح بـ [[-D]] من أي فرع، أو اعمل [[git switch BASE]] الأول و [[-d]] هيوافق لوحده. (٥) ومن جوه: [[-d]] بيحسب «هل آخر commit في الفرع ancestor لـ [[HEAD]] أو للـ upstream بتاعه»، و [[git merge-base --is-ancestor lessons-b main && echo merged]] بيسأل نفس السؤال على فرع تختاره انت.`,
            when: R`[[package-lock.json]] و [[yarn.lock]] (ولّدهم بـ [[npm install]])، وملفات الـ build والفهارس، و [[schema.prisma]] المتولّد، والـ snapshots. وأي فرع شغل طويل اتعمل من نقطة قديمة.`,
            mistakes: R`- تحل التعارض بإيدك في ملف متولّد وتسيب سطر زي [[count]] غلط لأنه مكانش متعارض.
- تنسى [[git add]] بعد التوليد، فـ [[git commit]] يقول [[error: Committing is not possible because you have unmerged files.]].
- تصدّق [[not fully merged]] وتفتكر الدمج ماحصلش، أو العكس: تعمل [[-D]] على طول.
- تفتكر [[--ours]] في merge زي [[--ours]] في rebase: في الـ rebase بيتعكسوا (اتشرح في درس الـ rebase مع فريق).`,
          },
          sol: R`اتجرّب في Git Bash على ويندوز (git 2.56.1) وفي [[node:22-alpine]] على لينكس (git 2.56.1)، بإعدادات git معزولة ([[GIT_CONFIG_GLOBAL]] و [[HOME]] في فولدر المعمل). الريبو والفروع والملفات مخترعة.`,
          ref: [
            { t: "git merge (HOW CONFLICTS ARE PRESENTED)", url: "https://git-scm.com/docs/git-merge" },
            { t: "git diff (--diff-filter)", url: "https://git-scm.com/docs/git-diff" },
            { t: "git checkout (--ours / --theirs)", url: "https://git-scm.com/docs/git-checkout" },
            { t: "git branch (-d / -D / --merged)", url: "https://git-scm.com/docs/git-branch" },
            { t: "git worktree (remove)", url: "https://git-scm.com/docs/git-worktree" },
          ],
          practice: [
            { lvl: 'سريع', t: R`في المعمل وقت التعارض: اطبع الملفات المتعارضة بس، وبعدين اشرح إيه معنى [[UU]] و [[M ]] و [[A ]] في [[git status --short]].`, done: R`طلعلك [[meta.js]] و [[search-index.js]] بس، وعرفت إن [[PLAN.md]] اندمج لوحده.`, sol: R`~~~bash
git diff --name-only --diff-filter=U
git status --short
~~~

~~~text
meta.js
search-index.js
M  PLAN.md
A  lessons/02.txt
UU meta.js
UU search-index.js
~~~

- [[--diff-filter=U]]: فلتر على الحالة Unmerged بس.
- [[UU]]: الناحيتين غيّروا الملف، ولسه متعارض.
- [[M ]] (الحرف في العمود الأول): اتعدّل واندمج وجاهز في الـ index. [[A ]]: ملف جديد جاي من الفرع.
- الغلطة الشائعة: تقرا [[Auto-merging PLAN.md]] وتفتكره متعارض. [[Auto-merging]] = محاولة، و [[CONFLICT]] بس هو الفشل.` },
            { lvl: 'تطبيق', t: R`أثبت إن [[--theirs]] لوحده مش كفاية: بعد [[git checkout --theirs meta.js]] اطبع السطر [[count]] وعدد ملفات [[lessons/]]. وبعدين ولّد وقارن.`, done: R`قبل التوليد [[count: 2]] والملفات [[3]]، وبعده [[count: 3]].`, sol: R`~~~bash
git checkout --theirs meta.js search-index.js
grep count meta.js; ls lessons | wc -l
node build.js
grep count meta.js
~~~

~~~text
Updated 2 paths from the index
  count: 2,
3
  count: 3,
~~~

- [[--theirs]] جاب نسخة [[lessons-b]] كاملة: فيها درسها هي بس، فالعدد [[2]].
- [[--ours]] كان هيجيب [[2]] برضه (درس [[main]] بس).
- السكربت قرا الفولدر بعد الدمج (٣ ملفات) فكتب [[3]]. ده الفرق بين «اختار نسخة» و «ولّد».` },
            { lvl: 'تحدي', t: R`اكتب [[safe-del.sh BRANCH BASE]] (والـ BASE اختياري): بيرفض بـ [[exit 1]] ويطبع الـ commits لو الفرع فيه حاجة مش في [[BASE]] (الافتراضي [[main]])، وإلا بيمسحه بـ [[-D]]. جرّبه من فرع تالت على فرع مدموج وفرع مش مدموج، ومن غير وسيط.`, done: R`المدموج اتمسح من فرع تالت، والتاني اترفض وطبع الـ commit، ومن غير وسيط طلعت رسالة الاستخدام.`, sol: R`~~~bash safe-del.sh
b=$__{1:?usage: safe-del.sh BRANCH [BASE]}
base=$__{2:-main}
left=$(git log --oneline "$base..$b") || exit 2
if [ -n "$left" ]; then
  echo "refusing: $b has commits not in $base:"; echo "$left"; exit 1
fi
git branch -D "$b"
~~~

~~~text bash safe-del.sh … (من فرع design)
refusing: lessons-c has commits not in main:
d50fded lesson 04
exit=1
Deleted branch lessons-d (was 97844ea).
exit=0
../safe-del.sh: line 1: 1: usage: safe-del.sh BRANCH [BASE]
exit=1
fatal: ambiguous argument 'main..nope': unknown revision or path not in the working tree.
exit=2
~~~

- [[$__{1:?…}]]: لو مفيش وسيط، bash بيطبع الرسالة ويوقف السكربت.
- [[git log "$base..$b"]] بيقارن بالفرع اللي **انت** اخترته، مش بـ [[HEAD]]، فشغال من أي فرع.
- [[|| exit 2]]: فرع مش موجود = خطأ مختلف عن «فيه commits». متخليش الاتنين نفس الرقم.
- [[-D]] هنا آمن لأننا اتأكدنا بنفسنا قبله، والرقم في [[(was …)]] بيفضل في الشاشة لو احتجته.` },
            { lvl: 'تطبيق', t: R`اعمل worktree لفرع جديد، وحط فيه ملف من غير commit، وحاول [[git worktree remove]]. توقّع الرسالة الأول. وبعدين اعمل commit واشيله، وحاول [[git branch -d]] للفرع: هينجح؟`, done: R`الـ remove رفض والتاني نجح بعد الـ commit، و [[branch -d]] رفض لأن الـ commit مش في [[main]].`, sol: R`~~~bash
git worktree add -q ../wt-c -b lessons-c
echo x > ../wt-c/lessons/04.txt
git worktree remove ../wt-c; echo "exit=$?"
git -C ../wt-c add -A && git -C ../wt-c commit -qm "lesson 04"
git worktree remove ../wt-c; echo "exit=$?"
git branch -d lessons-c; echo "exit=$?"
~~~

~~~text
fatal: '../wt-c' contains modified or untracked files, use --force to delete it
exit=128
exit=0
error: the branch 'lessons-c' is not fully merged
hint: If you are sure you want to delete it, run 'git branch -D lessons-c'
exit=1
~~~

- [[worktree remove]] بيحمي **الملفات** اللي مش متحفظة. [[--force]] بيتجاهلها، فمتستخدمهوش غير وانت متأكد.
- [[branch -d]] بيحمي **الـ commits** اللي مش مدموجة. الحمايتين منفصلين: الـ worktree اتشال والفرع لسه فيه شغل.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`g() { git -c user.name=me -c user.email=me@lab.test -c core.autocrlf=false -c init.defaultBranch=main "$@"; }
g init -q site && cd site && mkdir lessons
printf '%s\n' "const fs=require('fs');const f=fs.readdirSync('lessons').sort();" "fs.writeFileSync('meta.js','count: '+f.length+'\nfiles: '+f.join(',')+'\n');" > build.js
echo a > lessons/01.txt && node build.js && g add -A && g commit -qm start
g switch -qc lessons-b && echo b > lessons/02.txt && node build.js && g add -A && g commit -qm b
g switch -q main && echo c > lessons/03.txt && node build.js && g add -A && g commit -qm c
g merge --no-ff --no-commit lessons-b >/dev/null 2>&1 || true
echo "U=$(git diff --name-only --diff-filter=U)"
g checkout --theirs meta.js && node build.js && g add meta.js && g commit -qm m && grep count meta.js
g switch -qc design HEAD~1
g branch -d lessons-b 2>&1 | head -1
echo "left=$(git log --oneline main..lessons-b | wc -l | tr -d ' ')"`, expect: [R`U=meta.js`, R`count: 3`, R`not fully merged`, R`left=0`] },
          ],
        },
        {
          cmd: "git clone بيقع في النص: RPC failed; curl 18",
          title: "git clone لريبو كبير بيقع بـ «RPC failed; curl 18 transfer closed with outstanding read data remaining»: الاتصال اتقطع وسط الـ pack، و git مبيكمّلش من النص. حلقة إعادة محاولة بتنضّف، و --depth و --filter=blob:none",
          learn: R`تفهم إن [[RPC failed; curl 18]] معناه إن الرد اتقطع قبل ما يخلص (مش صلاحيات ولا ريبو غلط)، وإن git مبيكمّلش clone من النص. تكتب حلقة إعادة محاولة بتمسح الفولدر الفاشل، وتصغّر التحميل بـ [[--depth 1]] أو [[--filter=blob:none]]، وتكبّر الـ shallow بالتدريج بـ [[--deepen]]، وتتأكد من النسخة بـ [[git fsck]].`,
          out: R`[[error: RPC failed; curl 18 transfer closed with outstanding read data remaining]] و [[exit=128]] ومفيش فولدر. الحلقة: [[try 1]] و [[try 2]] فشلوا، و [[try 3]] نجح، و [[fsck ok]]. و [[--depth 1]] نزل [[4.9M]] بدل [[29M]] ونجح على نفس الاتصال البايظ.`,
          desc: R`ريبو كبير، والتحميل بيوصل لحد معين ويقع. نفس الأمر مرة تانية ممكن ينجح أو يقع تاني.
1. **العَرَض:** [[error: RPC failed; curl 18 transfer closed with outstanding read data remaining]] وبعدها [[fatal: early EOF]].
2. **التضييق:** الريبو اتفتح والتحميل بدأ (يعني الرابط والصلاحيات تمام)، والوقوع في النص. ده نقل، مش git.
3. **السبب:** الـ pack (كل الـ objects في ملف واحد) بيتبعت في رد HTTP واحد طويل. لو الاتصال اتقطع، الرد ناقص، و git بيرمي الـ clone كله.
4. **الحل:** حلقة إعادة محاولة بتمسح الفولدر بين كل محاولة، أو تحميل أصغر: [[--depth 1]] (آخر commit بس) أو [[--filter=blob:none]] (التاريخ من غير محتوى الملفات القديمة).
5. **التأكيد:** [[git -C DIR fsck]] و [[git -C DIR log --oneline | wc -l]].
6. **اللي اترفض:** تكمّل جوه فولدر clone اتقطع غصب: حالته بايظة ([[fatal: your current branch appears to be broken]]).`,
          example: R`git clone http://127.0.0.1:8780/big.git copy
for i in 1 2 3; do git clone -q "$URL" copy && break; rm -rf copy; sleep 2; done
git -C copy fsck --no-progress && echo "fsck ok"
git clone -q --depth 1 "$URL" d1
git clone -q --filter=blob:none "$URL" bn
git -C d1 fetch -q --deepen=1`,
          lines: [
            R`clone عادي من سيرفر المعمل اللي بيقطع الاتصال بعد ٨ ميجا: [[RPC failed; curl 18]] و [[exit=128]].`,
            R`تلات محاولات: لو [[git clone]] نجح، [[break]] بتخرج من الحلقة. لو فشل، [[rm -rf copy]] بيمسح أي بقايا، و [[sleep 2]] قبل المحاولة الجاية.`,
            R`[[fsck]] بيقرا كل object ويتأكد إن الـ hash بتاعه صح وإن مفيش حاجة ناقصة. [[--no-progress]] بيسكّت عدّاد التقدم.`,
            R`[[--depth 1]]: آخر commit بس من غير تاريخ. هنا [[4.9M]] بدل [[29M]]، فعدّى قبل ما الاتصال يتقطع.`,
            R`[[--filter=blob:none]]: كل الـ commits والشجر، والملفات نفسها بتتجاب لما تحتاجها (الـ checkout بيجيب نسخة دلوقتي بس). محتاج السيرفر يسمح بيه.`,
            R`بيزوّد commit واحد للتاريخ الـ shallow في كل مرة: تحميلات صغيرة بدل واحد كبير.`,
          ],
          try: R`ابني المعمل اللي تحت (ريبو كل commit فيه بيكتب ملف ٥ ميجا جديد، وسيرفر Node بيقطع بعد ٨ ميجا). جرّب [[git clone]] عادي، وبعدين [[--depth 1]]، وقارن [[du -sh .git]] في الاتنين.`,
          teach: R`## ١. المعمل: سيرفر git بيقطع الاتصال

عشان تشوف الخطأ الحقيقي من غير نت بايظ، اعمل ريبو كبير وسيرفر HTTP محلي بيقطع بعد عدد بايتات:

~~~bash mk.sh
git init -q src
for i in 1 2 3 4 5 6; do head -c 5000000 /dev/urandom > src/asset.bin; git -C src add .; git -C src commit -qm "asset $i"; done
git clone -q --bare src big.git
git -C big.git config uploadpack.allowFilter true
du -sh big.git
~~~

~~~text
29M	big.git
~~~

كل commit كتب ملف عشوائي ٥ ميجا جديد مكان القديم: التاريخ كله [[29M]]، وآخر نسخة [[5M]] بس. [[uploadpack.allowFilter]] عشان السيرفر يقبل [[--filter]] (هنرجعله).

السيرفر بيشغّل [[git http-backend]] (البرنامج اللي git بيستخدمه عشان يخدم ريبو على HTTP، زي GitHub بالظبط من بره)، وبيقطع الاتصال لو الرد عدّى [[CUT]] بايت:

~~~js srv.js
// lab git server: smart HTTP through "git http-backend"
// CUT=bytes: cut the connection after that many bytes; FAILS=n: only the first n times
const http = require('http'), { spawn } = require('child_process'), path = require('path');
const root = path.resolve(process.argv[2] || '.'), port = +process.argv[3] || 8777;
const cut = +(process.env.CUT || 0); let fails = +(process.env.FAILS || 1e9);
http.createServer((req, res) => {
  console.log(req.method, req.url);
  const [p, q = ''] = req.url.split('?');
  const cgi = spawn('git', ['http-backend'], { env: { ...process.env,
    GIT_PROJECT_ROOT: root, GIT_HTTP_EXPORT_ALL: '1', PATH_INFO: p, QUERY_STRING: q,
    REQUEST_METHOD: req.method, CONTENT_TYPE: req.headers['content-type'] || '',
    GIT_PROTOCOL: req.headers['git-protocol'] || '' } });
  req.pipe(cgi.stdin);
  let head = Buffer.alloc(0), sent = 0, done = false;
  cgi.stdout.on('data', d => {
    if (done) return;
    if (!res.headersSent && head !== null) {           // CGI headers first, then the body
      head = Buffer.concat([head, d]); const i = head.indexOf('\r\n\r\n'); if (i < 0) return;
      for (const line of head.slice(0, i).toString().split('\r\n')) {
        const [k, v] = [line.slice(0, line.indexOf(': ')), line.slice(line.indexOf(': ') + 2)];
        if (k === 'Status') res.statusCode = parseInt(v); else res.setHeader(k, v);
      }
      d = head.slice(i + 4); head = null;
    }
    sent += d.length; res.write(d);
    if (cut && fails > 0 && sent > cut) {
      fails--; done = true; console.log('cut after', sent, 'bytes');
      cgi.kill(); req.socket.destroy();
    }
  });
  cgi.stdout.on('end', () => { if (!done) res.end(); });
}).listen(port, () => console.log('listening on', port));
~~~

- [[spawn('git', ['http-backend'])]]: الـ CGI بياخد الطلب من متغيرات البيئة ([[PATH_INFO]] و [[QUERY_STRING]] و [[REQUEST_METHOD]]) وجسم الطلب من stdin، ويطبع headers وبعدين سطر فاضي وبعدين الرد.
- الحلقة على [[data]] بتفصل الـ headers ([[\r\n\r\n]]) وتحطهم في الرد، وبعدين بتبعت الجسم وتعدّ.
- [[req.socket.destroy()]]: بيقفل الـ TCP فجأة، زي واي فاي فصل.
- [[GIT_PROTOCOL]]: بيعدّي نسخة البروتوكول اللي العميل طلبها (v2)، من غيرها [[--filter]] مش هيشتغل صح.

~~~bash
CUT=8000000 node srv.js . 8780 &
~~~

## ٢. العَرَض

~~~bash
git clone http://127.0.0.1:8780/big.git copy; echo "exit=$?"
ls -d copy
~~~

~~~text Git Bash (git 2.56.1)
Cloning into 'copy'...
error: RPC failed; curl 18 transfer closed with outstanding read data remaining
fatal: early EOF
fatal: fetch-pack: invalid index-pack output
exit=128
ls: cannot access 'copy': No such file or directory
~~~

~~~text لوج السيرفر
GET /big.git/info/refs?service=git-upload-pack
POST /big.git/git-upload-pack
POST /big.git/git-upload-pack
cut after 8058972 bytes
~~~

اقرا السطور بالترتيب:

- [[RPC failed]]: طلب HTTP من git للسيرفر (Remote Procedure Call) فشل.
- [[curl 18]]: git بيستخدم مكتبة curl، وكود ١٨ عندها = «الرد اتقفل قبل ما يخلص» ([[transfer closed with outstanding read data remaining]]: لسه فيه بيانات كان المفروض توصل).
- [[early EOF]] و [[invalid index-pack output]]: نتيجة الأولى. البرنامج اللي بيفك الـ pack ([[index-pack]]) استلم ملف ناقص.
- لوج السيرفر: [[GET info/refs]] (أسامي الفروع) نجح، والـ [[POST]] التاني (الـ pack نفسه) اتقطع. يعني الصلاحيات تمام والمشكلة في النقل.

و git **مسح الفولدر** لوحده لأن الـ clone فشل. (لو الفولدر كان موجود فاضي قبلها، بيسيبه فاضي.)

## ٣. الفولدر النص-متحمّل: لما الـ clone يتقتل غصب

لو قفلت الترمنال أو الجهاز فصل وسط الـ clone، git مالحقش ينضّف:

~~~bash
(git clone -q http://127.0.0.1:8782/big.git k & p=$!; sleep 0.4; kill -9 $p)
ls -A k
git -C k log --oneline
git -C k status
~~~

~~~text
.git
fatal: your current branch appears to be broken
No commits yet
~~~

فيه [[.git]] بس، والـ [[HEAD]] بايظ. متحاولش «تكمّل» فيه بـ [[git fetch]]: امسحه وابدأ من الأول. ده بالظبط اللي الحلقة الجاية بتعمله.

## ٤. الحل الأول: حلقة إعادة محاولة بتنضّف وراها

~~~bash retry.sh
url=$1 dir=$2
for i in 1 2 3; do
  echo "try $i"
  git clone -q "$url" "$dir" && break
  rm -rf "$dir"
  [ "$i" = 3 ] && { echo "gave up"; exit 1; }
  sleep 2
done
git -C "$dir" fsck --no-progress && echo "fsck ok"
git -C "$dir" log --oneline | wc -l
~~~

~~~text CUT=8000000 FAILS=3 (السيرفر بيقطع أول ٣ مرات بس، زي نت بيقطع ساعات)
try 1
error: RPC failed; curl 18 transfer closed with outstanding read data remaining
fatal: early EOF
fatal: fetch-pack: invalid index-pack output
try 2
error: RPC failed; curl 18 transfer closed with outstanding read data remaining
fatal: early EOF
fatal: fetch-pack: invalid index-pack output
try 3
fsck ok
6
~~~

- [[&& break]]: نجح = اخرج. فشل = كمّل للسطر اللي بعده.
- [[rm -rf "$dir"]]: لو المحاولة اتقتلت وسابت بقايا، المحاولة الجاية هتقول [[fatal: destination path 'copy' already exists and is not an empty directory.]] من غير المسح ده.
- سطر الـ [[exit 1]]: بعد آخر محاولة اخرج بخطأ، متكمّلش بـ [[fsck]] على فولدر مش موجود.
- [[fsck ok]] و [[6]]: النسخة كاملة والتاريخ كله موجود.

## ٥. الحل التاني: نزّل أقل

السيرفر دلوقتي بيقطع **كل** رد أكبر من ٨ ميجا (نت بايظ على طول):

~~~bash
git clone -q "$URL" full 2>&1 | head -1
git clone -q --depth 1 "$URL" d1; echo "exit=$?"; git -C d1 log --oneline | wc -l; du -sh d1/.git
git clone -q --filter=blob:none "$URL" bn; echo "exit=$?"; git -C bn log --oneline | wc -l; du -sh bn/.git
~~~

~~~text
error: RPC failed; curl 18 transfer closed with outstanding read data remaining
exit=0
1
4.9M	d1/.git
exit=0
6
4.9M	bn/.git
~~~

| الطريقة | بتنزّل إيه | تنفع إمتى |
|---|---|---|
| [[--depth 1]] | آخر commit بس (shallow) | build، أو تبص على الكود، أو CI |
| [[--filter=blob:none]] | كل الـ commits والشجر، ومحتوى الملفات بيتجاب لما تحتاجه | شغل عادي محتاج [[git log]] كامل |
| clone كامل | كل حاجة | شغل offline، أو أرشيف |

[[--filter=blob:none]] محتاج السيرفر يسمح ([[uploadpack.allowFilter]]). GitHub و GitLab بيسمحوا. من غيرها git بيقول [[warning: filtering not recognized by server, ignoring]] وينزّل كله (جرّبتها على السيرفر قبل الإعداد).

## ٦. تكبير الـ shallow: بالحتة مش مرة واحدة

~~~bash
git -C d1 fetch -q --unshallow; echo "exit=$?"
for i in 1 2 3 4 5; do git -C d1 fetch -q --deepen=1 && echo "commits: $(git -C d1 log --oneline | wc -l)"; done
git -C d1 rev-parse --is-shallow-repository
~~~

~~~text
error: RPC failed; curl 18 transfer closed with outstanding read data remaining
fatal: early EOF
fatal: unpack-objects failed
exit=128
commits: 2
commits: 3
commits: 4
commits: 5
commits: 6
false
~~~

[[--unshallow]] = «هات الباقي كله» = تحميل كبير، فوقع. [[--deepen=1]] = commit زيادة كل مرة، وكل واحد عدّى. [[false]] = الريبو بقى كامل.

## ٧. اللي اترفض

| البديل | ليه لأ |
|---|---|
| [[git fetch]] جوه فولدر الـ clone اللي اتقتل | الـ [[HEAD]] بايظ ومفيش remote ref صح. امسح وابدأ. |
| [[git config http.postBuffer 524288000]] | بيكبّر الـ buffer بتاع **الرفع** ([[push]])، مش التحميل. نصيحة منتشرة لمشكلة تانية. |
| تعيد بإيدك لحد ما ينجح | الحلقة بتعمل نفس الحاجة، ومعاها التنضيف والـ [[fsck]] والحد الأقصى. |

## ٨. المنع

- لو مش محتاج التاريخ: [[--depth 1]] من الأول.
- التحميل الكبير يشتغل في الخلفية ([[git clone … > clone.log 2>&1 &]]) وانت بتكمّل.
- أي سكربت بيعمل clone: الحلقة اللي فوق، مش سطر واحد.

## ٩. على لينكس

نفس المعمل في [[node:22-alpine]] (git 2.56.1، [[apk add git git-daemon]] عشان [[git http-backend]]): نفس [[error: RPC failed; curl 18 transfer closed with outstanding read data remaining]]، وبعدها سطر زيادة [[error: 28944 bytes of body are still expected]]، والحلقة نجحت و [[fsck ok]].`,
          deep: {
            why: R`git بيبعت كل الـ objects المطلوبة في pack واحد جوه رد HTTP واحد. الرد ده مالوش «كمّل من عند بايت كذا» (زي تحميل ملف عادي بـ [[curl -C -]])، لأن الـ pack بيتعمل مخصوص لطلبك. فأي قطع = البداية من الأول. والحل إنك تخلي كل رد صغير (shallow، filter، deepen) أو تعيد بأمان.`,
            how: R`(١) اقرا أول سطر: [[curl 18]] = قطع في النص، [[curl 56]] = فشل في استلام البيانات، غالبًا الاتصال اتعمله reset (المعنى من جدول أكواد libcurl)، [[HTTP 403/404]] = صلاحيات أو رابط. (٢) جرّب [[--depth 1]]: لو نجح يبقى المشكلة حجم × اتصال. (٣) سكربت: حلقة بـ [[rm -rf]] و [[fsck]]. (٤) محتاج التاريخ: [[--filter=blob:none]] أو [[--deepen]] بالتدريج.`,
            when: R`ريبو فيه ملفات كبيرة (صور، فيديو، موديلات)، أو تاريخ طويل، على واي فاي ضعيف أو VPN أو بروكسي بيقفل الاتصالات الطويلة، أو CI بيعمل clone في كل تشغيلة.`,
            mistakes: R`- تكمّل في فولدر نص-متحمّل.
- تحط [[http.postBuffer]] عشان قريت إنه «بيحل RPC failed»: ده للـ push.
- حلقة retry من غير [[rm -rf]]، فالمحاولة التانية تقع بـ [[already exists and is not an empty directory]].
- حلقة من غير حد أقصى: بتلف للأبد على رابط غلط.
- [[--unshallow]] على نفس النت البايظ: نفس التحميل الكبير.`,
          },
          sol: R`اتجرّب في Git Bash على ويندوز (git 2.56.1، Node 24) بسيرفر المعمل اللي فوق، وفي [[node:22-alpine]] بـ git 2.56.1. الريبو عشوائي ومخترع، والسيرفر على [[127.0.0.1]]. جملة [[http.postBuffer]] للرفع من وثائق [[git config]].`,
          ref: [
            { t: "git clone (--depth, --filter)", url: "https://git-scm.com/docs/git-clone" },
            { t: "git fetch (--deepen, --unshallow)", url: "https://git-scm.com/docs/git-fetch" },
            { t: "git http-backend", url: "https://git-scm.com/docs/git-http-backend" },
            { t: "git config (http.postBuffer, uploadpack.allowFilter)", url: "https://git-scm.com/docs/git-config" },
            { t: "libcurl error codes (CURLE_PARTIAL_FILE = 18)", url: "https://curl.se/libcurl/c/libcurl-errors.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`من الرسالة دي بس، قول المشكلة في إيه ومش في إيه: [[error: RPC failed; curl 18 transfer closed with outstanding read data remaining]] وقبلها [[Cloning into 'copy'...]] وفي لوج السيرفر [[GET /big.git/info/refs]] نجح.`, done: R`قلت: الاتصال اتقطع وسط الرد، والرابط والصلاحيات سليمين.`, sol: R`**الإجابة:**

- **مش** صلاحيات: لو كانت، كان [[GET info/refs]] رجّع [[401]] أو [[403]] و git كان قال [[Authentication failed]] أو [[The requested URL returned error: 403]] قبل أي تحميل.
- **مش** رابط غلط: كان هيبقى [[repository '…' not found]] أو [[404]].
- **هو** قطع في النقل: [[curl 18]] = الرد اتقفل وفيه بيانات لسه مستنيّة ([[outstanding read data]]). والطلب اللي اتقطع هو الـ [[POST git-upload-pack]] اللي بيجيب الـ pack.
- الخطوة الجاية: [[--depth 1]] أو حلقة retry، مش تغيير كلمة السر.` },
            { lvl: 'تطبيق', t: R`شغّل سيرفر المعمل بـ [[CUT=8000000 FAILS=3]] واكتب [[retry.sh URL DIR]] بتلات محاولات بتنضّف، وبيرفض بـ [[exit 1]] بعد التالتة، وبيعمل [[fsck]] لو نجح. وبعدين شغّله على بورت مفيهوش سيرفر: لازم يقول [[gave up]].`, done: R`مع السيرفر: [[try 3]] و [[fsck ok]] و [[6]]. من غير سيرفر: [[gave up]] و [[exit=1]].`, sol: R`~~~bash retry.sh
url=$1 dir=$2
for i in 1 2 3; do
  echo "try $i"
  git clone -q "$url" "$dir" && break
  rm -rf "$dir"
  [ "$i" = 3 ] && { echo "gave up"; exit 1; }
  sleep 2
done
git -C "$dir" fsck --no-progress && echo "fsck ok"
git -C "$dir" log --oneline | wc -l
~~~

~~~text bash retry.sh http://127.0.0.1:9999/big.git x; echo "exit=$?" (مفيش سيرفر)
try 1
fatal: unable to access 'http://127.0.0.1:9999/big.git/': Failed to connect to 127.0.0.1:9999 after 1 ms: Could not connect to server
try 2
fatal: unable to access 'http://127.0.0.1:9999/big.git/': Failed to connect to 127.0.0.1:9999 after 1 ms: Could not connect to server
try 3
fatal: unable to access 'http://127.0.0.1:9999/big.git/': Failed to connect to 127.0.0.1:9999 after 1 ms: Could not connect to server
gave up
exit=1
~~~

- ناتج الحالة الأولى في الشرح (القسم ٤).
- الحد الأقصى مهم: الرابط الغلط هيفشل كل مرة، ومن غير [[exit 1]] الحلقة كانت هتكمّل للـ [[fsck]] على فولدر مش موجود.
- لاحظ إن الخطأ هنا [[Failed to connect]] (مفيش حد بيرد خالص)، مش [[RPC failed]] (فيه حد رد واتقطع). الحلقة بتعيد في الاتنين، بس الرسالة بتقولك تدوّر فين.` },
            { lvl: 'تحدي', t: R`السيرفر بيقطع أي رد فوق ٨ ميجا على طول. هات الريبو كامل بتاريخه (٦ commits) من غير ما تغيّر السيرفر، وأثبت إن النسخة كاملة.`, done: R`[[git rev-parse --is-shallow-repository]] = [[false]]، و [[log]] = [[6]]، و [[fsck ok]].`, sol: R`~~~bash
git clone -q --depth 1 "$URL" d1
until [ "$(git -C d1 rev-parse --is-shallow-repository)" = false ]; do
  git -C d1 fetch -q --deepen=1 || { echo "deepen failed"; exit 1; }
  echo "commits: $(git -C d1 log --oneline | wc -l)"
done
git -C d1 fsck --no-progress && echo "fsck ok"
~~~

~~~text
commits: 2
commits: 3
commits: 4
commits: 5
commits: 6
commits: 6
fsck ok
~~~

- [[--depth 1]] نزّل [[4.9M]] (تحت الحد)، وكل [[--deepen=1]] بيجيب commit واحد (~٥ ميجا، تحت الحد برضه).
- الحلقة بتسأل git نفسه «لسه shallow؟» بدل ما تعدّ لحد رقم ثابت، فشغالة مع أي عدد commits. آخر لفة جابت [[6]] تاني لأن git لسه مكانش عارف إن مفيش أقدم، وبعدها [[false]].
- [[--unshallow]] مرة واحدة كان هيقع (جرّبته: [[RPC failed; curl 18]]) لأنه طلب كل الباقي في رد واحد.
- حل تاني صحيح: [[git clone --filter=blob:none]] (نجح بـ [[4.9M]] و ٦ commits)، لو السيرفر بيسمح بالـ filter.` },
          ],
        },
        {
          cmd: "git push | tail -1 قال Everything up-to-date والـ push فشل",
          title: "git push 2>&1 | tail -1 طبع «Everything up-to-date» والـ push فشل: آخر سطر مش النتيجة، ورقم خروج الـ pipe بتاع tail مش git. تتأكد من الرفع بـ git status -sb و rev-parse",
          learn: R`تفهم ليه [[git push]] الفاشل بيطبع [[Everything up-to-date]] في الآخر، وليه [[| tail -1]] بيخبّي الفشل ورقمه، وتعرف رقم خروج git نفسه بـ [[PIPESTATUS]] و [[pipefail]]، وتتأكد إن الرفع وصل فعلًا بـ [[git status -sb]] و [[git rev-parse]]، وتكتب حلقة إعادة محاولة لما السبب النت.`,
          out: R`الـ push الفاشل: [[error: RPC failed; HTTP 408]] وآخره [[Everything up-to-date]] و [[exit=1]]. ومع [[| tail -1]]: السطر الأخير بس و [[exit=0]]. والكشف: [[## main...origin/main [ahead 3]]] و [[PIPESTATUS=1 0]].`,
          desc: R`النت بطيء، ورفعت بـ [[git push origin main 2>&1 | tail -1]] عشان الناتج يبقى سطر واحد. السطر قال [[Everything up-to-date]]، فكمّلت. بعد شوية لقيت السيرفر لسه على الـ commit القديم.
1. **العَرَض:** [[Everything up-to-date]] و [[$?]] = 0، والتعديلات مش فوق.
2. **التضييق:** [[git fetch]] ثم [[git status -sb]] قال [[[ahead 3]]]: تلات commits عندك ومش عند السيرفر.
3. **السبب:** الـ push الكامل طلّع [[error: RPC failed; HTTP 408]] وتلات سطور خطأ، وبعدهم [[Everything up-to-date]] لأن git مالحقش يحدّث ولا ref. و [[tail -1]] خد آخر سطر بس، ورقم خروج الـ pipe هو رقم [[tail]] (0) مش [[git]] (1).
4. **الحل:** متقصّش ناتج أمر مهم، أو اعرف رقم git بـ [[PIPESTATUS[0]]] أو [[set -o pipefail]]، واتأكد بعد كل push.
5. **التأكيد:** [[git rev-parse HEAD]] = [[git rev-parse origin/main]] بعد [[git fetch]].`,
          example: R`git push origin main 2>&1 | tail -1; echo "exit=$?"
git push origin main 2>&1 | tail -1; echo "PIPESTATUS=$__{PIPESTATUS[*]}"
set -o pipefail; git push origin main 2>&1 | tail -1; echo "exit=$?"
git fetch -q && git status -sb | head -1
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] && echo pushed || echo "NOT pushed"
for i in 1 2 3; do git push -q origin main && break; sleep 5; done`,
          lines: [
            R`آخر سطر بس من الـ push، ورقم الخروج اللي بيطبعه [[$?]] هنا بتاع [[tail]]: [[Everything up-to-date]] و [[exit=0]] والـ push فاشل.`,
            R`[[PIPESTATUS]] مصفوفة فيها رقم خروج كل أمر في آخر pipe بالترتيب: [[1 0]] = git فشل و tail نجح. لازم تقراها في السطر اللي بعد الـ pipe على طول، لأن أي أمر تاني بيكتب فوقها.`,
            R`[[pipefail]] بيخلّي رقم الـ pipe = آخر أمر فشل فيه (من الشمال لليمين)، فبقى [[exit=1]]. بيفضل شغال لحد آخر السكربت أو لحد [[set +o pipefail]].`,
            R`[[fetch]] بيحدّث [[origin/main]] من السيرفر، و [[status -sb]] أول سطره بيقارن فرعك بيه: [[[ahead 3]]] = تلات commits لسه ماترفعتش.`,
            R`المقارنة الأوضح: الهاش اللي انت عليه = الهاش اللي السيرفر عليه؟ ده بيشتغل في سكربت من غير ما تقرا كلام.`,
            R`إعادة محاولة لما السبب النت: [[&& break]] بيخرج أول ما ينجح. [[-q]] بيسكّت التقدم، والأخطاء بتفضل ظاهرة.`,
          ],
          try: R`ابني المعمل اللي تحت (ريبو bare ورا سيرفر Node بيرد 408 على الرفع)، واعمل ٣ commits، وجرّب [[git push]] كامل، وبعدين بـ [[| tail -1]]، وقارن [[$?]] في الاتنين، وبعدين اكشف إن الرفع موصلش بـ [[git status -sb]].`,
          pre: [{ to: "git/git clone بيقع في النص: RPC failed; curl 18", why: R`نفس فكرة السيرفر اللي بيقطع، بس للتحميل` }, { to: "bash/|", why: R`[[PIPESTATUS]] و [[pipefail]] أول مرة` }, "git/git remote / push / pull"],
          teach: R`## ١. المعمل: سيرفر بيرفض الرفع

نفس فكرة سيرفر درس «RPC failed; curl 18»: [[git http-backend]] ورا سيرفر Node صغير، بس المرة دي الطلب اللي بيرفع ([[POST git-receive-pack]]) هو اللي بيفشل، زي نت بطيء أو بروكسي قفل الطلب قبل ما يخلص:

~~~js srvp.js
// lab git server for push: git http-backend, but a POST to git-receive-pack can fail
// FAIL=408: answer "408 Request Timeout" ; FAIL=cut: drop the connection mid-upload
// FAILS=n: only the first n pushes fail
const http = require('http'), { spawn } = require('child_process'), path = require('path');
const root = path.resolve(process.argv[2] || '.'), port = +process.argv[3] || 8790;
const mode = process.env.FAIL || ''; let fails = +(process.env.FAILS || 1e9);
http.createServer((req, res) => {
  console.log(req.method, req.url);
  const [p, q = ''] = req.url.split('?');
  if (mode && fails > 0 && req.method === 'POST' && p.endsWith('/git-receive-pack')) {
    fails--;
    if (mode === '408') { req.resume(); req.on('end', () => { res.writeHead(408); res.end('timeout\n'); }); console.log('-> 408'); return; }
    let got = 0; req.on('data', d => { got += d.length; if (got > 20000) { console.log('-> cut after', got); req.socket.destroy(); } });
    return;
  }
  const cgi = spawn('git', ['http-backend'], { env: { ...process.env,
    GIT_PROJECT_ROOT: root, GIT_HTTP_EXPORT_ALL: '1', PATH_INFO: p, QUERY_STRING: q,
    REQUEST_METHOD: req.method, CONTENT_TYPE: req.headers['content-type'] || '',
    GIT_PROTOCOL: req.headers['git-protocol'] || '', REMOTE_USER: 'lab' } });
  req.pipe(cgi.stdin);
  let head = Buffer.alloc(0);
  cgi.stdout.on('data', d => {
    if (head !== null) {
      head = Buffer.concat([head, d]); const i = head.indexOf('\r\n\r\n'); if (i < 0) return;
      for (const line of head.slice(0, i).toString().split('\r\n')) {
        const k = line.slice(0, line.indexOf(': ')), v = line.slice(line.indexOf(': ') + 2);
        if (k === 'Status') res.statusCode = parseInt(v); else res.setHeader(k, v);
      }
      d = head.slice(i + 4); head = null;
    }
    res.write(d);
  });
  cgi.stdout.on('end', () => res.end());
}).listen(port, () => console.log('listening on', port));
~~~

- [[p.endsWith('/git-receive-pack')]] مع [[POST]]: ده الطلب اللي فيه الـ commits نفسها. الطلب اللي قبله ([[GET info/refs?service=git-receive-pack]]) بيسأل عن الفروع، وبنسيبه ينجح عشان الفشل يبقى في النص زي الحقيقة.
- [[FAIL=408]]: بيقرا الطلب كله وبعدين يرد [[408 Request Timeout]]، زي سيرفر أو بروكسي زهق من رفع بطيء.
- [[FAIL=cut]]: بيقفل الاتصال بعد ٢٠ ألف بايت من الرفع ([[req.socket.destroy()]])، زي واي فاي فصل.
- [[REMOTE_USER: 'lab']]: [[git http-backend]] بيرفض الرفع من غير مستخدم متعرّف (عشان الأمان). في المعمل بنقوله إن فيه مستخدم.
- [[FAILS=n]]: أول [[n]] رفعات بس اللي بتفشل، عشان نجرّب إعادة المحاولة.

~~~bash mk.sh
git init -q --bare shop.git && git -C shop.git config http.receivepack true
git clone -q shop.git work && cd work
echo hi > a.txt && git add . && git commit -qm first && git push -q origin main
for i in 1 2 3; do head -c 200000 /dev/urandom > b$i.bin; git add .; git commit -qm "asset $i"; done
cd .. && FAIL=408 node srvp.js . 8790 &
git -C work remote set-url origin http://127.0.0.1:8790/shop.git
~~~

[[http.receivepack true]]: من غيرها [[http-backend]] بيقبل التحميل بس. وأول push بيروح للفولدر مباشرة (من غير السيرفر) عشان يبقى فيه نقطة بداية، وبعدين ٣ commits جداد والـ remote بقى السيرفر اللي بيرفض.

## ٢. الـ push الكامل: اقرا كل السطور

~~~bash
git push origin main; echo "exit=$?"
~~~

~~~text Git Bash (git 2.56.1)
error: RPC failed; HTTP 408 curl 22 The requested URL returned error: 408
send-pack: unexpected disconnect while reading sideband packet
fatal: the remote end hung up unexpectedly
Everything up-to-date
exit=1
~~~

- [[RPC failed; HTTP 408 curl 22]]: طلب الرفع رجع بكود HTTP 408 (السيرفر زهق يستنى)، و [[curl 22]] هو كود مكتبة curl لـ «الرد كان خطأ HTTP».
- [[send-pack: unexpected disconnect]] و [[the remote end hung up]]: نتيجة الأولى. البرنامج اللي بيبعت الـ commits ([[send-pack]]) لقى الاتصال اتقفل.
- [[Everything up-to-date]]: هنا السطر اللي بيضحك عليك. git بيطبعه لما ميحدّثش ولا ref على السيرفر. ومحدّثش فعلًا، بس عشان فشل، مش عشان مفيش جديد.
- [[exit=1]]: رقم خروج git صح. الكارثة بتحصل في السطر الجاي.

ونفس الشكل مع قطع الاتصال ([[FAIL=cut]] على بورت تاني):

~~~text
error: RPC failed; curl 56 Recv failure: Connection was reset
send-pack: unexpected disconnect while reading sideband packet
fatal: the remote end hung up unexpectedly
Everything up-to-date
exit=1
~~~

[[curl 56]] = الاستلام فشل (الاتصال اتعمله reset). السبب مختلف، والسطر الأخير هو هو.

## ٣. نفس الـ push بـ | tail -1

~~~bash
git push origin main 2>&1 | tail -1; echo "exit=$?"
~~~

~~~text
Everything up-to-date
exit=0
~~~

غلطتين في سطر واحد:

1. **آخر سطر مش النتيجة.** git بيكتب الأخطاء الأول وبعدين ملخص. [[tail -1]] شال الأخطاء وساب الملخص المضلّل.
2. **رقم الـ pipe بتاع آخر أمر فيه.** في bash، [[$?]] بعد [[a | b]] هو رقم [[b]]. و [[tail]] نجح (قرا وطبع سطر)، فـ 0. يعني حتى [[git push … | tail -1 && deploy]] كان هينشر.

## ٤. تعرف رقم git: PIPESTATUS و pipefail

~~~bash
git push origin main 2>&1 | tail -1; echo "PIPESTATUS=$__{PIPESTATUS[*]}"
set -o pipefail; git push origin main 2>&1 | tail -1; echo "exit=$?"; set +o pipefail
~~~

~~~text
Everything up-to-date
PIPESTATUS=1 0
Everything up-to-date
exit=1
~~~

| الطريقة | بتعمل إيه | خد بالك |
|---|---|---|
| [[$__{PIPESTATUS[0]}]] | رقم أول أمر في آخر pipe | اقراها فورًا: [[echo]] نفسه بيكتب فوقها. خزّنها: [[s=("$__{PIPESTATUS[@]}")]] |
| [[set -o pipefail]] | رقم الـ pipe = آخر أمر فشل فيه | bash و zsh و ksh و sh بتاع alpine (busybox). وفي [[sh]] بتاع Ubuntu (dash): [[sh: 1: set: Illegal option -o pipefail]]، فسكربت [[#!/bin/sh]] ميعتمدش عليه |
| من غير pipe خالص | [[git push > push.log 2>&1]] ورقمه في [[$?]] | الأوضح: الناتج كله في ملف تقراه لو فشل |

ولو انت في PowerShell، الوضع مختلف: [[$LASTEXITCODE]] بيفضل بتاع git حتى بعد الـ pipe:

~~~text pwsh 7.7 و Windows PowerShell 5.1 (نفس الناتج)
PS> git push origin main 2>&1 | Select-Object -Last 1; "LASTEXITCODE=$LASTEXITCODE ?=$?"
Everything up-to-date
LASTEXITCODE=1 ?=False
~~~

يعني PowerShell مبيخبّيش الرقم، بس السطر الأخير لسه مضلّل لو قريته بعينك.

## ٥. التأكيد: الرفع وصل ولا لأ؟

أي push مهم (قبل deploy، قبل ما تقفل الجهاز، قبل ما تقول لحد «رفعت») يتبعه سؤال للسيرفر نفسه:

~~~bash
git fetch -q && git status -sb | head -1
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] && echo pushed || echo "NOT pushed: $(git rev-list --count origin/main..HEAD) commits"
git ls-remote origin main
~~~

~~~text
## main...origin/main [ahead 3]
NOT pushed: 3 commits
05fce683cf3e377c4043aef42daeab56ce63081f	refs/heads/main
~~~

- [[[ahead 3]]]: عندك ٣ commits مش فوق. بعد push ناجح السطر بيبقى [[## main...origin/main]] من غير أقواس.
- [[rev-list --count origin/main..HEAD]]: عدد الـ commits اللي في [[HEAD]] ومش في [[origin/main]].
- [[ls-remote]]: بيسأل السيرفر مباشرة (من غير ما يحدّث حاجة عندك) هو على أنهي هاش. [[05fce68]] = الـ commit الأول، والـ HEAD عندك [[d381f86]].

**ليه [[fetch]] الأول؟** [[origin/main]] نسخة محلية من آخر مرة كلّمت فيها السيرفر. من غير fetch، [[status]] بيقارن بمعلومة قديمة. (الـ push الناجح بيحدّثها لوحده، والفاشل لأ.)

## ٦. إعادة المحاولة لما السبب النت

السيرفر دلوقتي بيرفض أول رفعتين بس ([[FAILS=2]]، زي نت بيقطع ساعات):

~~~bash push-retry.sh
for i in 1 2 3; do
  git push -q origin main && break
  [ "$i" = 3 ] && { echo "push failed 3 times" >&2; exit 1; }
  echo "try $i failed, waiting" >&2; sleep 5
done
git fetch -q origin
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] && echo "pushed $(git rev-parse --short HEAD)"
~~~

~~~text
error: RPC failed; HTTP 408 curl 22 The requested URL returned error: 408
send-pack: unexpected disconnect while reading sideband packet
fatal: the remote end hung up unexpectedly
try 1 failed, waiting
error: RPC failed; HTTP 408 curl 22 The requested URL returned error: 408
send-pack: unexpected disconnect while reading sideband packet
fatal: the remote end hung up unexpectedly
try 2 failed, waiting
pushed d381f86
~~~

- [[-q]]: مع النجاح مفيش ولا سطر، ومع الفشل الأخطاء بتطلع (وملاحظة: [[Everything up-to-date]] مبتطلعش مع [[-q]]).
- إعادة الـ push آمنة: السيرفر مبيحدّثش الفرع إلا لما الـ pack يوصل كامل، فالرفعة الناقصة كأنها محصلتش، والمحاولة الجاية بتبدأ من نفس النقطة.
- الحلقة دي للنت بس. [[rejected (non-fast-forward)]] أو [[Permission denied]] هيفشلوا التلات مرات بنفس الرسالة: اقرا الخطأ.

## ٧. اللي اترفض

| البديل | ليه لأ |
|---|---|
| [[git config http.postBuffer 524288000]] | بيكبّر الـ buffer اللي git بيجهّز فيه الرفع قبل ما يبعته، لمشكلة سيرفر مبيقبلش الرفع المقسّم. هنا الطلب وصل والسيرفر رد 408. جرّبته: نفس [[RPC failed; HTTP 408]] بالظبط |
| تقرا [[Everything up-to-date]] وتكمّل | ده بيتطبع مع الفشل كمان |
| [[| tail -1]] عشان «الناتج طويل» | استخدم [[-q]] أو ملف لوج، مش قص |

## ٨. المنع

- أي سكربت فيه pipe: [[set -euo pipefail]] في أوله (درس «سكربت محترم» في bash).
- بعد أي push مهم: [[git status -sb]] (من غير [[ahead]]) أو مقارنة [[rev-parse]].
- الناتج الطويل يروح لملف ([[> push.log 2>&1]])، وتطبع آخره لو فشل بس.`,
          deep: {
            why: R`الـ pipe بيوصّل stdout أمر بـ stdin أمر تاني، و bash بيرجّع رقم آخر أمر لأن ده اللي بيطلع ناتجه على الشاشة. ده منطقي لـ [[grep … | wc -l]]، بس معناه إن فشل أول أمر بيضيع بصمت. و git مصمّم يطبع ملخص في الآخر، والملخص بيوصف اللي اتعمل (ولا ref اتحدّث)، مش هل نجح.`,
            how: R`(١) متقراش آخر سطر وتحكم، اقرا أول [[error:]] أو [[fatal:]]. (٢) في السكربت: [[set -o pipefail]] أو [[PIPESTATUS]] أو من غير pipe. (٣) تأكيد مستقل: [[git fetch]] ثم [[status -sb]] أو [[rev-parse]] أو [[ls-remote]]. (٤) لو السبب نت (408، أو curl 56، أو hung up): حلقة إعادة بحد أقصى ٣ مرات وانتظار بينهم. لو السبب [[rejected]] أو [[Permission denied]]: الإعادة مش هتفيد، صلّح السبب الأول.`,
            when: R`نت بطيء أو بروكسي شركة أو VPN، ورفع فيه ملفات كبيرة، وسكربتات deploy بتعمل push وبعدين تنشر، و CI بيعمل push لـ tag أو branch.`,
            mistakes: R`- تصدّق [[Everything up-to-date]] بعد سطور [[error:]].
- [[git push … | tail -1 && deploy.sh]]: هينشر كود ماترفعش.
- تقرا [[$__{PIPESTATUS[0]}]] بعد [[echo]] تاني: بقت بتاعة [[echo]].
- [[git status]] من غير [[fetch]]: بيقارن بمعلومة قديمة.
- ترفع [[http.postBuffer]] على أي [[RPC failed]].`,
          },
          sol: R`اتجرّب في Git Bash على ويندوز (git 2.56.1، Node 24) بالسيرفر اللي فوق على [[127.0.0.1]]، و [[$LASTEXITCODE]] في pwsh 7.7.1 و Windows PowerShell 5.1. الريبو وأسماءه مخترعة. معنى [[http.postBuffer]] من وثائق [[git config]].`,
          ref: [
            { t: "git push", url: "https://git-scm.com/docs/git-push" },
            { t: "git status (-s, -b)", url: "https://git-scm.com/docs/git-status" },
            { t: "git http-backend (http.receivepack)", url: "https://git-scm.com/docs/git-http-backend" },
            { t: "Bash manual: Pipelines (pipefail)", url: "https://www.gnu.org/software/bash/manual/html_node/Pipelines.html" },
            { t: "Bash manual: PIPESTATUS", url: "https://www.gnu.org/software/bash/manual/html_node/Bash-Variables.html" },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
git init -q --bare -b main shop.git
printf '#!/bin/sh\necho "server busy" >&2\nexit 1\n' > shop.git/hooks/pre-receive && chmod +x shop.git/hooks/pre-receive
git init -q -b main work && cd work && git commit -q --allow-empty -m one
git remote add origin ../shop.git
git push origin main 2>&1 | tail -1
s=("$__{PIPESTATUS[@]}"); echo "status=$__{s[*]}"
set -o pipefail
git push origin main 2>&1 | tail -1; echo "pipefail=$?"
git fetch -q origin
git rev-parse -q --verify origin/main >/dev/null && echo "on server" || echo "not on server"`, expect: [R`status=1 0`, R`pipefail=1`, R`not on server`] },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** سكربت فيه السطر ده، والـ push فشل بـ [[RPC failed; HTTP 408]]. هيطبع إيه، وهل [[deploying...]] هتظهر؟ [[git push origin main 2>&1 | tail -1 && echo "deploying..."]]`, done: R`توقعت السطرين وعرفت ليه، وبعدين شغّلته على سيرفر المعمل وطلع زي ما قلت.`, sol: R`~~~bash ship-bad.sh
git push origin main 2>&1 | tail -1 && echo "deploying..."
~~~

~~~text bash ship-bad.sh; echo "exit=$?"
Everything up-to-date
deploying...
exit=0
~~~

- [[tail -1]] طبع آخر سطر من ناتج git، وهو [[Everything up-to-date]] (git بيطبعه لأنه محدّثش ولا ref).
- [[&&]] بيبص على رقم الـ pipe، ورقم الـ pipe بتاع [[tail]] = 0، فـ [[deploying...]] اشتغلت.
- السكربت كله رجع 0. لو ده جوه CI كان هيبقى أخضر وهو نشر كود مش على السيرفر.` },
            { lvl: 'تطبيق', t: R`**صلّح:** اكتب [[ship.sh]] بدل السطر اللي فوق: لو الـ push فشل، يطبع آخر ٤ سطور من الخطأ على stderr ويخرج بـ 1. ولو نجح، يتأكد إن السيرفر على نفس الهاش قبل ما يطبع [[deploying <hash>...]]. جرّبه على سيرفر بيرفض، وعلى سيرفر بيقبل.`, done: R`مع الرفض: [[push failed:]] والأخطاء و [[exit=1]]. مع القبول: [[deploying <hash>...]] و [[exit=0]].`, sol: R`~~~bash ship.sh
if ! git push origin main > push.log 2>&1; then
  echo "push failed:" >&2; tail -n 4 push.log >&2; exit 1
fi
git fetch -q origin
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || { echo "server is not at HEAD" >&2; exit 1; }
echo "deploying $(git rev-parse --short HEAD)..."
~~~

~~~text السيرفر بيرد 408
push failed:
error: RPC failed; HTTP 408 curl 22 The requested URL returned error: 408
send-pack: unexpected disconnect while reading sideband packet
fatal: the remote end hung up unexpectedly
Everything up-to-date
exit=1
~~~

~~~text السيرفر بيقبل
deploying 14e23b5...
exit=0
~~~

- [[if ! git push … > push.log 2>&1]]: مفيش pipe، فالـ [[if]] شايف رقم git نفسه. والناتج كله محفوظ في ملف.
- [[tail -n 4 push.log]] بيتطبع **بعد** ما عرفنا إنه فشل. هنا [[tail]] بيعرض، مش بيحكم.
- سطر [[rev-parse]] تأكيد تاني مستقل: حتى لو git رجع 0 لسبب غريب، منشرش إلا لما السيرفر يكون على نفس الهاش.
- الغلطة الشائعة: تحط [[set -o pipefail]] وتسيب [[| tail -1]]. الرقم بقى صح، بس لما يفشل مش هتشوف ليه.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك + قارن:** من [[git help status]] اعرف إيه اللي بيظهر في أول سطر بتاع [[git status -sb]] لما فرعك **وراء** السيرفر، ولما يكون **قدامه ووراه** في نفس الوقت. وبعدين اعمل الحالتين في المعمل (من غير السيرفر: [[git clone]] تاني من [[shop.git]] وارفع منه).`, done: R`شفت [[[behind N]]] و [[[ahead N, behind M]]] بنفسك، وعرفت أنهي واحدة محتاجة [[pull]] وأنهي محتاجة [[pull --rebase]] أو merge.`, sol: R`~~~bash
# من فولدر المعمل، والـ remote بتاع work هو shop.git نفسه: git -C work remote set-url origin "$PWD/shop.git"
git clone -q shop.git mate && cd mate
echo "mate" > m.txt && git add . && git commit -qm "from mate" && git push -q origin main && cd ..
cd work && git fetch -q && git status -sb | head -1
echo "mine" > w.txt && git add . && git commit -qm "mine" && git status -sb | head -1
git push origin main 2>&1 | grep rejected
~~~

~~~text
## main...origin/main [behind 1]
## main...origin/main [ahead 1, behind 1]
 ! [rejected]        main -> main (non-fast-forward)
~~~

- من [[git help status]]: الـ [[-b]] بيضيف سطر الفرع، وفيه [[ahead N]] و/أو [[behind M]] بالنسبة للـ upstream.
- [[[behind 1]]]: السيرفر فيه commit انت معندكش. [[git pull --ff-only]] بيجيبه من غير merge.
- [[[ahead 1, behind 1]]]: اتفرّعتوا. [[git push]] اترفض بـ [[(non-fast-forward)]]، والحل [[git pull --rebase]] (أو merge) وبعدين push. ولاحظ إن الرفض ده هيفشل في حلقة إعادة المحاولة التلات مرات بنفس الرسالة: مش نت.
- وده ليه السكربت بيقارن [[rev-parse]] بالتساوي، مش بيدوّر على كلمة [[ahead]] بس: [[behind]] برضه معناه إن السيرفر مش على HEAD بتاعك.` },
          ],
        },
        {
          cmd: "قارن إجابات النسخة القديمة بالجديدة قبل الـ push",
          title: "عدّلت أداة بتجاوب (قاموس، قواعد، تصنيف) والتغطية زي ما هي، بس إجابات كانت صح اتبدلت من غير ما حد ياخد باله: git show HEAD:file يطلّع النسخة القديمة من غير ما يلمس شغلك، وسكربت يشغّل الاتنين على نفس المدخلات ويطبع اللي اتغيّر بس. ومعاها: رقم الملف مكان في لستة مش هوية (--dry-run و --manifest)، و switch -c و cherry-pick -x لكوميت واحد يروح main",
          learn: R`تطلّع أي نسخة قديمة من ملف لملف جنبه بـ [[git show HEAD:path > old.js]] (أو [[HEAD~1:]] أو [[<hash>:]] أو [[HEAD:./file]] من فولدر فرعي) من غير ما الشغل يتلمس، وتعرف رسايل الغلط بتاعته. تكتب سكربت node بيحمّل النسختين في [[vm]] منفصلين ويشغّلهم على نفس المدخلات ويطبع [[كلمة: قديم -> جديد]] بالعدد. وتفهم ليه رقم التغطية مبيبيّنش ده. وفخ [[>]] في powershell 5.1 اللي بيكتب UTF-16. وتعرف إن [[0003.mp3]] رقم في لستة معيّنة، فأي أداة بتستورد بالأرقام محتاجة [[--dry-run]] يطبع كل ملف رايح فين و [[--manifest]] يقول الأرقام من أنهي لستة. وتنقل كوميت واحد لـ main بـ [[git cherry-pick -x]] وتتأكد بـ [[git cherry -v]].`,
          out: R`[[compare.js]] على النسخة الجديدة: [[3 Das: articles -> general: sentence start]] و [[2 Der: …]] و [[1 Laden: der Laden (shop) -> laden (to invite)]] و [[1 laden: der Laden (shop) -> laden (to invite)]] و [[7 words changed answer (19 words)]]، والتغطية [[12/19]] في النسختين. بعد التصليح: [[1 laden: …]] بس. والاستيراد: [[0001.mp3 -> audio\a1f3.mp3 "Guten Morgen!" !! OVERWRITES an existing file]] من غير [[--manifest]]. و [[git cherry -v]]: [[- f62ae28 import: …]] و [[+ 4234adb audio: …]].`,
          desc: R`أداة بتربط كل كلمة بكارت شرح. زوّدت سطور جديدة، والتغطية فضلت ٩٩٪، فقلت «تمام». بس ٢٤٧ «Das» و ١٩٣ «Der» في أول الجملة كانوا بيروحوا لكارت الأدوات (بلينك الدرس) وبقوا بيروحوا لسطر عام، لأن السطر الجديد بالحرف الكبير اتفحص قبل خطوة «صغّر أول حرف».
1. **الأداة:** [[git show HEAD:js/lookup.js > old.js]]: نسخة آخر commit في ملف جنبك، والشغل زي ما هو.
2. **المقارنة:** سكربت بيشغّل القديم والجديد على نفس الكلمات ويطبع اللي إجابته اتغيرت بس، بالعدد.
3. **التصليح:** شيل السطور الجديدة، وخلّي «صغّر الحرف الكبير» آخر محاولة. وأعد المقارنة: يفضل التغيير اللي انت قاصده بس. (والمقارنة كشفت كمان حالة كانت غلط من الأول: [[laden]] في «wir laden … ein» كان بيروح لكارت [[der Laden]] = المحل.)
4. **وفي نفس الشغل:** أداة بتستورد تسجيلات اسمها [[0001.mp3]]… كانت بتفهم الرقم من القايمة الكاملة، والقايمة الجزئية بتبدأ من ١ تاني، فكانت هتكتب فوق صوت تاني. اتكشف بـ [[--dry-run]] بعد ما خليته يطبع كل ملف رايح على إيه.`,
          example: R`git show HEAD:js/lookup.js > old.js
node compare.js old.js js/lookup.js words.txt
git show HEAD:./lookup.js
node import.js incoming --dry-run --manifest missing.json
git switch -c audio-batch-2
git cherry-pick -x f62ae28
git cherry -v main audio-batch-2
# Windows (PowerShell 5.1):
git show HEAD:js/lookup.js | Set-Content -Encoding UTF8 old.js`,
          lines: [
            R`محتوى الملف زي ما كان في آخر commit، رايح لملف جديد. الشغل اللي في [[js/lookup.js]] متلمسش ([[git status]] بيقول [[M js/lookup.js]] زي ما كان، و [[?? old.js]] جديد).`,
            R`القديم والجديد على نفس الكلمات: يطبع كل تغيير وعدده، والإجمالي.`,
            R`من جوه فولدر [[js]]: [[./]] يعني «نسبةً للفولدر اللي أنا فيه». من غيرها git بيدوّر من أول الريبو ويقع.`,
            R`بيطبع كل ملف رايح على أنهي عنصر من غير ما ينسخ، والأرقام بتتحسب من [[missing.json]] مش من القايمة الكاملة.`,
            R`فرع جديد للشغل اللي مستني حاجة من برّه (تسجيل، موافقة)، عشان main يفضل جاهز.`,
            R`انسخ كوميت واحد بس لـ main. [[-x]] بيكتب في الرسالة [[(cherry picked from commit …)]].`,
            R`أنهي كوميتات الفرع وصلت main بالفعل ([[-]]) وأنهي لسه ([[+]])، حتى لو الـ hash اتغيّر بالـ cherry-pick.`,
            R`في powershell 5.1، [[>]] بيكتب UTF-16 وnode مبيقراهوش. [[Set-Content -Encoding UTF8]] بيكتب UTF-8.`,
          ],
          try: R`في ريبو تجربة، غيّر سطر في ملف بيرجّع إجابات، وقبل ما تعمل commit: [[git show HEAD:<file> > old.js]] وقارن القديم بالجديد على ١٠ مدخلات. التغيير اللي ظهر هو اللي كنت قاصده بس؟`,
          pre: ["git/git cherry-pick -x و -n و A..B", "git/git tag / cherry-pick", "git/git log -S / blame"],
          teach: R`## ١. المعمل: أداة بتختار كارت لكل كلمة

ريبو فيه [[js/lookup.js]] (سكربت متصفح بيعرّف متغير عام [[LOOKUP]]) و [[words.txt]] (جمل تجربة).

~~~js js/lookup.js (النسخة الأولى، في آخر commit)
// js/lookup.js: which card explains a word? (browser script: defines a global)
var LOOKUP = (function () {
  const cards = { 'der laden': 'der Laden (shop)', 'das': 'articles', 'der': 'articles', 'haus': 'das Haus', 'ist': 'sein (to be)' };
  function lookup(word) {
    if (cards[word]) return cards[word];
    if (cards[word.toLowerCase()]) return cards[word.toLowerCase()];   // "Das" at sentence start -> "das"
    if (cards['der ' + word.toLowerCase()]) return cards['der ' + word.toLowerCase()];   // guess: a noun
    return 'none';
  }
  return { lookup };
})();
~~~

~~~text words.txt
Das Haus ist hier
Der Laden ist zu
Das ist gut
wir laden euch ein
Der Mann
Das Haus
~~~

التعديل الجديد زوّد كارت للفعل [[laden]] (يعزم)، وسطرين بالحرف الكبير:

~~~js السطور اللي اتضافت
const cards = { …, 'laden': 'laden (to invite)', …,
                'Das': 'general: sentence start', 'Der': 'general: sentence start' };   // new lines
~~~

## ٢. النسخة القديمة من غير ما تلمس شغلك: [[git show REV:path]]

~~~text
$ git status --short
 M js/lookup.js
$ git show HEAD:js/lookup.js > old.js
$ git status --short
 M js/lookup.js
?? old.js
~~~

- [[HEAD:js/lookup.js]] = «الملف ده زي ما كان في [[HEAD]]». [[REV]] ممكن يكون أي حاجة: [[HEAD~1]]، أو [[main]]، أو hash زي [[b809ad5]].
- مفيش [[checkout]] ولا [[stash]]: الشغل اللي متعملوش commit زي ما هو.
- المسار من **أول الريبو**، مش من الفولدر اللي انت فيه:

~~~text
$ git show HEAD:lookup.js; echo "exit=$?"
fatal: path 'lookup.js' does not exist in 'HEAD'
exit=128
$ cd js && git show HEAD:lookup.js
fatal: path 'js/lookup.js' exists, but not 'lookup.js'
hint: Did you mean 'HEAD:js/lookup.js' aka 'HEAD:./lookup.js'?
$ git show HEAD:./lookup.js | head -2
// js/lookup.js: which card explains a word? (browser script: defines a global)
var LOOKUP = (function () {
~~~

- [[./]] بعد النقطتين = نسبةً للفولدر الحالي.
- [[git log --oneline -- js/lookup.js]] بيوريك كل commit لمس الملف، فتختار أي واحد تقارن بيه.

## ٣. السكربت: نفس المدخلات للنسختين، واطبع الفرق بس

~~~js compare.js
// compare.js OLD NEW WORDS: run both versions on the same words, print only the answers that changed
const fs = require('fs'), vm = require('vm');
const [oldFile, newFile, wordsFile] = process.argv.slice(2);
function load(file) { const ctx = {}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file }); return vm.runInContext('LOOKUP', ctx); }
const A = load(oldFile), B = load(newFile);
const changes = new Map();
let total = 0;
for (const line of fs.readFileSync(wordsFile, 'utf8').split(/\r?\n/).filter(Boolean)) {
  for (const w of line.split(/\s+/)) {
    total++;
    const a = A.lookup(w), b = B.lookup(w);
    if (a !== b) { const k = $__bt$__{w}: $__{a} -> $__{b}$__bt; changes.set(k, (changes.get(k) || 0) + 1); }
  }
}
for (const [k, n] of [...changes].sort((x, y) => y[1] - x[1])) console.log(String(n).padStart(4), k);
console.log(changes.size ? $__bt$__{[...changes.values()].reduce((s, n) => s + n, 0)} words changed answer$__bt : 'no answer changed', '(' + total + ' words)');
~~~

- [[vm.createContext]] لكل نسخة: كل واحدة في عالم لوحدها، فالـ [[var LOOKUP]] بتاع القديم مبيتكتبش فوق الجديد. (الملف سكربت متصفح مش module، فـ [[require]] مش هيرجّع منه حاجة.)
- [[Map]] بالمفتاح [[كلمة: قديم -> جديد]] والعدد: ٢٤٧ «Das» تبقى سطر واحد مش ٢٤٧.
- بيطبع **التغييرات بس**: لو مفيش، [[no answer changed]].

~~~text
$ node compare.js old.js js/lookup.js words.txt
   3 Das: articles -> general: sentence start
   2 Der: articles -> general: sentence start
   1 Laden: der Laden (shop) -> laden (to invite)
   1 laden: der Laden (shop) -> laden (to invite)
7 words changed answer (19 words)
~~~

أربع أنواع تغيير، ٣ منهم غلط:
- [[Das]] و [[Der]]: السطور الجديدة بالحرف الكبير بقت بتتلقط قبل خطوة «صغّر»، فالأدوات راحت لسطر عام. ده العيب الأصلي.
- [[Laden]] في «Der Laden» (المحل): بقى بيروح للفعل، لأن خطوة «صغّر» بقت بتلاقي [[laden]] قبل خطوة «اسم».
- [[laden]] في «wir laden euch ein»: كان بيروح لـ «المحل» **من الأول** (غلط قديم)، ودلوقتي صح. المقارنة كشفت غلط قديم كمان.

## ٤. ليه رقم التغطية مكشفش حاجة

~~~js coverage.js
// coverage.js FILE WORDS: how many words get any card at all
const fs = require('fs'), vm = require('vm');
const [file, wordsFile] = process.argv.slice(2);
const ctx = {}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(file, 'utf8'), ctx);
const L = vm.runInContext('LOOKUP', ctx);
const ws = fs.readFileSync(wordsFile, 'utf8').split(/\s+/).filter(Boolean);
const hit = ws.filter(w => L.lookup(w) !== 'none').length;
console.log(file + ': ' + hit + '/' + ws.length + ' words have a card (' + Math.round(100 * hit / ws.length) + '%)');
~~~

~~~text
$ node coverage.js old.js words.txt; node coverage.js js/lookup.js words.txt
old.js: 12/19 words have a card (63%)
js/lookup.js: 12/19 words have a card (63%)
~~~

[[coverage.js]] بيعدّ الكلمات اللي ليها **أي** كارت. نفس العدد بالظبط، و ٧ إجابات اتغيرت. التغطية بتقول «فيه إجابة»، مبتقولش «الإجابة هي هي». في الحالة الأصلية: ٩٩٪ قبل وبعد، و ٤٤٠ كلمة اتبدلت.

## ٥. التصليح، والمقارنة تاني

~~~js js/lookup.js (المصلّحة)
  const cards = { 'der laden': 'der Laden (shop)', 'laden': 'laden (to invite)', 'das': 'articles', 'der': 'articles', 'haus': 'das Haus', 'ist': 'sein (to be)' };
  function lookup(word) {
    if (cards[word]) return cards[word];
    if (cards['der ' + word.toLowerCase()]) return cards['der ' + word.toLowerCase()];   // guess: a noun
    if (cards[word.toLowerCase()]) return cards[word.toLowerCase()];   // last try: "Das" at sentence start -> "das"
    return 'none';
  }
~~~

~~~text
$ node compare.js old.js js/lookup.js words.txt
   1 laden: der Laden (shop) -> laden (to invite)
1 words changed answer (19 words)
$ git add js/lookup.js && git commit -m "lookup: laden is a verb card; capital letter falls back to lowercase last" && rm old.js
~~~

التغيير الوحيد هو اللي كنت قاصده. ده معيار «خلصت»: المقارنة بتطلّع بالظبط اللي انت ناوي عليه، ولا حاجة زيادة.

وتقدر تقارن بأي نسخة أقدم: [[git show b809ad5:js/lookup.js > v1.js]].

## ٦. فخ ويندوز: [[>]] في powershell 5.1

~~~text powershell 5.1
PS> git show HEAD:js/lookup.js > old51.js
PS> node compare.js old51.js js/lookup.js words.txt
old51.js:1
��/ /   j s / l o o k u p . j s :   w h i c h   c a r d   e x p l a i n s ...
SyntaxError: Invalid or unexpected token
PS> (Get-Content old51.js -Encoding Byte -TotalCount 4) -join " "
255 254 47 0
~~~

[[>]] في powershell 5.1 = [[Out-File]] بترميز UTF-16 LE ([[255 254]] في الأول، وبعد كل حرف [[0]]). node قراه UTF-8 فشاف زبالة. في pwsh 7 نفس الأمر بيكتب UTF-8 ([[47 47 32 106]] = [[// j]]) والمقارنة اشتغلت. في 5.1:

~~~text powershell 5.1
PS> git show HEAD:js/lookup.js | Set-Content -Encoding UTF8 old51b.js
PS> node compare.js old51b.js js/lookup.js words.txt
no answer changed (19 words)
~~~

(و [[git show --output=old.js HEAD:file]] مش حل: [[--output]] للـ diff بس؛ على ملف طبع المحتوى على الشاشة وساب الملف فاضي، فالمقارنة وقعت بـ [[ReferenceError: LOOKUP is not defined]].)

## ٧. نفس الفكرة في الاستيراد: الرقم مكان في لستة مش هوية

القايمة الكاملة [[all.json]] فيها ٥ جمل، ٣ منهم ليهم صوت. [[export --missing]] طلّع لستة بالناقص بس، والمتكلم سجّلهم بأسامي [[0001.mp3]] و [[0002.mp3]]:

~~~text
0001.mp3 should be: Gruess deine Eltern von mir!
0002.mp3 should be: Bis morgen.
~~~

~~~js import.js
// import.js DIR [--dry-run] [--manifest LIST]: copy NNNN.mp3 from DIR to audio/<id>.mp3
const fs = require('fs'), path = require('path');
const args = process.argv.slice(2), dir = args[0], dry = args.includes('--dry-run');
const mi = args.indexOf('--manifest');
const list = JSON.parse(fs.readFileSync(mi > -1 ? args[mi + 1] : 'all.json', 'utf8'));   // the numbers count in THIS list
for (const f of fs.readdirSync(dir).filter(f => /^\d{4}\.mp3$/.test(f)).sort()) {
  const e = list[parseInt(f, 10) - 1];
  if (!e) { console.log($__bt$__{f} -> NO ENTRY (list has $__{list.length})$__bt); continue; }
  const dest = path.join('audio', e.id + '.mp3'), exists = fs.existsSync(dest);
  console.log($__bt$__{f} -> $__{dest}  "$__{e.text}"$__{exists ? '  !! OVERWRITES an existing file' : ''}$__bt);
  if (!dry) fs.copyFileSync(path.join(dir, f), dest);
}
if (dry) console.log('dry run: nothing copied');
~~~

~~~text
$ node import.js incoming --dry-run
0001.mp3 -> audio\a1f3.mp3  "Guten Morgen!"  !! OVERWRITES an existing file
0002.mp3 -> audio\b7c2.mp3  "Ich wohne in Kairo."  !! OVERWRITES an existing file
dry run: nothing copied
$ node import.js incoming --dry-run --manifest missing.json
0001.mp3 -> audio\c9d4.mp3  "Gruess deine Eltern von mir!"
0002.mp3 -> audio\e5f1.mp3  "Bis morgen."
dry run: nothing copied
~~~

- من غير [[--manifest]]: «0001» اتفهم من القايمة الكاملة، فالتسجيل كان هيروح على «Guten Morgen!» ويكتب فوق صوت سليم.
- [[--dry-run]] **بيطبع النص** جنب كل ملف، مش «2 files would be copied». ده اللي كشف الغلط في الحالة الأصلية.
- [[!! OVERWRITES]]: أي كتابة فوق ملف موجود لازم تتقال بصوت عالي.
- الأحسن من الأرقام خالص: سمّي الملف باسم العنصر ([[c9d4.mp3]]) أو hash النص، فمفيش لستة تتلخبط.

## ٨. فرع للشغل المستني، وكوميت واحد يروح main

التسجيلات محتاجة مراجعة من المتكلم (ممكن يعيد واحد). بس تصليح [[import.js]] لازم يروح main دلوقتي.

~~~text
$ git switch -c audio-batch-2
Switched to a new branch 'audio-batch-2'
$ git add .gitignore import.js all.json && git commit -qm "import: --dry-run and --manifest (numbers count in the list they came from)"
$ node import.js incoming --manifest missing.json && git add audio && git commit -qm "audio: batch 2 (waiting for the speaker to re-record c9d4)"
$ git switch main
$ git cherry-pick -x f62ae28
[main 167a65a] import: --dry-run and --manifest (numbers count in the list they came from)
 3 files changed, 22 insertions(+)
$ git log --oneline --graph --all
* 4234adb audio: batch 2 (waiting for the speaker to re-record c9d4)
* f62ae28 import: --dry-run and --manifest (numbers count in the list they came from)
| * 167a65a import: --dry-run and --manifest (numbers count in the list they came from)
|/
* dc97b2d lookup: laden is a verb card; capital letter falls back to lowercase last
$ git log -1 --format=%B
import: --dry-run and --manifest (numbers count in the list they came from)

(cherry picked from commit f62ae28dd24bad185a9c6994976486346d797568)
$ git cherry -v main audio-batch-2
- f62ae28dd24bad185a9c6994976486346d797568 import: --dry-run and --manifest (numbers count in the list they came from)
+ 4234adbef0baf30652e19426f2d2ae3686fa1bf0 audio: batch 2 (waiting for the speaker to re-record c9d4)
~~~

- [[cherry-pick]] عمل commit **جديد** ([[167a65a]]) بنفس التغيير. الأصلي ([[f62ae28]]) لسه في الفرع.
- [[-x]]: السطر [[(cherry picked from …)]] بيقول لأي حد بعدين جه منين.
- [[git branch --contains f62ae28]] هيقول [[audio-batch-2]] بس، لأن main فيه نسخة بـ hash تاني. [[git cherry -v]] بيقارن **التغيير نفسه** (patch-id): [[-]] = موجود في main خلاص، [[+]] = لسه.
- لما الفرع يتدمج بعدين، git هيعرف إن التغيير ده موجود ومش هيعمل تعارض عليه.

## ٩. اللي اترفض

| البديل | ليه لأ |
|---|---|
| تبص على رقم التغطية | نفس الرقم و ٧ إجابات اتغيرت |
| تجرّب ٣ كلمات بإيدك | الـ ٤٤٠ اللي اتبدلوا في الحالة الأصلية كانوا في أول الجملة بس، وسهل متجربهاش |
| [[git stash]] وتشغّل القديم وترجع | بطيء، وسهل تنسى الـ stash، ومش بيدّيك الاتنين جنب بعض |
| [[git diff]] على الكود | بيقولك السطور اللي اتغيرت، مش الإجابات اللي اتغيرت بسببها |
| تكمّل الأرقام [[0001]] من آخر رقم في القايمة الكاملة | بيشتغل لحد أول مرة حد يصدّر لستة تانية؛ اسم العنصر في الملف أضمن |`,
          deep: {
            why: R`أي أداة بترجع إجابات (قاموس، قواعد تصنيف، regex، أسعار) ممكن تعديل صغير فيها يغيّر إجابات كتير من غير ما يكسر حاجة باينة. الاختبارات بتغطي الحالات اللي افتكرتها، والتغطية بتعدّ «فيه إجابة». الفرق بين النسختين على مدخلات حقيقية هو الوحيد اللي بيقول «إيه اللي اتغيّر فعلًا».`,
            how: R`(١) [[git show HEAD:path > old.ext]] (في powershell 5.1: [[| Set-Content -Encoding UTF8]]). (٢) سكربت بيحمّل الاتنين منفصلين ويشغّلهم على نفس المدخلات (كل الداتا الحقيقية لو تقدر). (٣) يطبع التغييرات بس مجمّعة بالعدد. (٤) كل سطر: مقصود ولا لأ؟ (٥) صلّح وأعد لحد ما يفضل المقصود بس. (٦) امسح [[old.ext]].`,
            when: R`قبل أي push لتعديل في قواعد أو قاموس أو ترتيب خطوات، وبعد ترقية مكتبة بتحلل نص أو تواريخ، وقبل ما تستورد ملفات متسمّية بأرقام، أو لما تعديل جاهز لـ main وباقي الفرع لسه مستني.`,
            mistakes: R`- تحكم من نسبة التغطية.
- [[git show HEAD:lookup.js]] من غير مسار الفولدر.
- [[>]] في powershell 5.1 فالملف يبقى UTF-16.
- تحمّل النسختين في نفس الـ context فواحدة تكتب فوق التانية.
- تطبع كل الإجابات بدل التغييرات بس، فتضيع في آلاف السطور.
- [[--dry-run]] بيقول «هينسخ ٢ ملف» من غير ما يقول رايحين فين.
- رقم ملف من غير ما تقول من أنهي لستة.
- [[cherry-pick]] من غير [[-x]]، وبعدين [[branch --contains]] يقولك إن main معندوش التغيير.`,
          },
          sol: R`اتجرّب على ويندوز 11: Git Bash بـ git 2.56.1 و Node 24، بريبو تجربة معزول ([[HOME]] و [[GIT_CONFIG_GLOBAL]] لفولدر المعمل و [[GIT_CONFIG_NOSYSTEM=1]])، و powershell 5.1 و pwsh 7.7.1 لفخ الترميز. الأرقام ٢٤٧ و ١٩٣ و ٩٩٪ و ٤٤٠ من الحالة الأصلية (قاموس كروت لكورس لغة)؛ المعمل أصغر.`,
          ref: [
            { t: "git show (REV:path)", url: "https://git-scm.com/docs/git-show" },
            { t: "gitrevisions: <rev>:<path> and :./path", url: "https://git-scm.com/docs/gitrevisions" },
            { t: "git cherry-pick (-x)", url: "https://git-scm.com/docs/git-cherry-pick" },
            { t: "git cherry", url: "https://git-scm.com/docs/git-cherry" },
            { t: "Node.js vm.createContext / runInContext", url: "https://nodejs.org/api/vm.html" },
            { t: "about_Redirection (PowerShell 5.1 encoding)", url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.core/about/about_redirection?view=powershell-5.1" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**جاوب:** انت في فولدر [[js]] جوه الريبو. اكتب ٣ أوامر: (أ) [[lookup.js]] زي ما كان في آخر commit، (ب) زي ما كان من ٣ commits، (ج) زي ما هو في فرع [[main]] وانت على فرع تاني. وإيه اللي هيحصل لو كتبت [[HEAD:lookup.js]]؟`, done: R`كتبت [[git show HEAD:./lookup.js]] و [[git show HEAD~3:./lookup.js]] و [[git show main:js/lookup.js]]، وعرفت إن [[HEAD:lookup.js]] بيقع بـ [[exists, but not 'lookup.js']] ومعاه hint.`, sol: R`~~~bash
git show HEAD:./lookup.js
git show HEAD~3:./lookup.js
git show main:js/lookup.js
~~~

~~~text اللي بيحصل من غير ./ (من المعمل)
fatal: path 'js/lookup.js' exists, but not 'lookup.js'
hint: Did you mean 'HEAD:js/lookup.js' aka 'HEAD:./lookup.js'?
~~~

- اللي بعد [[:]] مسار من أول الريبو، إلا لو بدأ بـ [[./]] أو [[../]].
- [[HEAD~3]] لازم يكون فيه ٣ commits قبل. في المعمل [[HEAD~9]] وقع بـ [[fatal: invalid object name 'HEAD~9'.]]
- [[main:]] بيقرا من الفرع من غير ما تعمل switch.` },
            { lvl: 'تطبيق', t: R`**ابني:** في المعمل، غيّر [[lookup.js]] بحيث [[ist]] يرجّع [[sein]] بس (من غير [[(to be)]])، وشغّل [[compare.js]]. إيه اللي هيطلع؟ وبعدين رجّعه.`, done: R`[[3 ist: sein (to be) -> sein]] و [[3 words changed answer (19 words)]]، وبعد الرجوع [[no answer changed]].`, sol: R`~~~bash
git show HEAD:js/lookup.js > old.js
sed -i "s/'sein (to be)'/'sein'/" js/lookup.js
node compare.js old.js js/lookup.js words.txt
git restore js/lookup.js
node compare.js old.js js/lookup.js words.txt
rm old.js
~~~

~~~text الناتج
   3 ist: sein (to be) -> sein
3 words changed answer (19 words)
no answer changed (19 words)
~~~

- [[ist]] موجودة في ٣ جمل في [[words.txt]]، فالعدد [[3]].
- [[git restore]] بيرجّع الملف لنسخة الـ index، و [[old.js]] فاضل زي ما هو للمقارنة.
- لاحظ إن [[old.js]] مش في [[.gitignore]]: امسحه أو ضيفه عشان ميدخلش commit بالغلط.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[import.js]] من غير [[--manifest]]، والفولدر فيه [[0001.mp3]] و [[0002.mp3]] و [[0007.mp3]]، والقايمة الكاملة ٥ عناصر. إيه اللي هيطبعه [[--dry-run]] للتلاتة؟`, done: R`قلت: الأولين على [[a1f3]] و [[b7c2]] مع [[!! OVERWRITES]]، والتالت [[NO ENTRY (list has 5)]]، وجرّبت.`, sol: R`~~~bash
echo x > incoming/0007.mp3
node import.js incoming --dry-run
~~~

~~~text الناتج (في حالة المعمل بتاعة القسم ٧، قبل الفرع)
0001.mp3 -> audio\a1f3.mp3  "Guten Morgen!"  !! OVERWRITES an existing file
0002.mp3 -> audio\b7c2.mp3  "Ich wohne in Kairo."  !! OVERWRITES an existing file
0007.mp3 -> NO ENTRY (list has 5)
dry run: nothing copied
~~~

- [[list[6]]] مش موجود فـ [[e]] = [[undefined]]، والسكربت بيقولها بدل ما يقع أو يتجاهل.
- على لينكس وماك المسار بيطلع [[audio/a1f3.mp3]] ([[path.join]] بيستخدم فاصل النظام).
- الغلطة اللي اتصلحت: من غير [[--manifest]] الأرقام بتتحسب من [[all.json]]، والتسجيلات معمولة على [[missing.json]].` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** [[import.js]] اتعدّل يسمّي بالـ id بدل الرقم: الملفات بقت [[c9d4.mp3]]. اكتب نسخة بتقبل الاتنين: لو الاسم id موجود في [[all.json]] تنسخه على طول، ولو رقم تطلب [[--manifest]] إجباري وتقف من غيره.`, done: R`[[c9d4.mp3 -> audio\c9d4.mp3]] من غير manifest، و [[0001.mp3]] من غير manifest يقف بـ [[numbered files need --manifest]] و exit [[1]].`, sol: R`~~~js import2.js
// import2.js DIR [--dry-run] [--manifest LIST]: id-named files go straight in; numbered files need a manifest
const fs = require('fs'), path = require('path');
const args = process.argv.slice(2), dir = args[0], dry = args.includes('--dry-run');
const mi = args.indexOf('--manifest');
const all = JSON.parse(fs.readFileSync('all.json', 'utf8')), ids = new Set(all.map(e => e.id));
const files = fs.readdirSync(dir).filter(f => f.endsWith('.mp3')).sort();
if (files.some(f => /^\d{4}\.mp3$/.test(f)) && mi < 0) { console.error('numbered files need --manifest (which list do the numbers count in?)'); process.exit(1); }
const list = mi > -1 ? JSON.parse(fs.readFileSync(args[mi + 1], 'utf8')) : [];
for (const f of files) {
  const base = f.slice(0, -4);
  const id = ids.has(base) ? base : /^\d{4}$/.test(base) ? (list[parseInt(base, 10) - 1] || {}).id : undefined;
  if (!id) { console.log(f + ' -> ?? skipped'); continue; }
  const dest = path.join('audio', id + '.mp3');
  console.log(f + ' -> ' + dest + (fs.existsSync(dest) ? '  !! OVERWRITES an existing file' : ''));
  if (!dry) fs.copyFileSync(path.join(dir, f), dest);
}
~~~

~~~text الناتج
$ mkdir by-id && echo x > by-id/c9d4.mp3 && node import2.js by-id --dry-run
c9d4.mp3 -> audio\c9d4.mp3
$ node import2.js incoming --dry-run; echo "exit=$?"
numbered files need --manifest (which list do the numbers count in?)
exit=1
$ node import2.js incoming --dry-run --manifest missing.json
0001.mp3 -> audio\c9d4.mp3
0002.mp3 -> audio\e5f1.mp3
~~~

- الاسم بالـ id مبيحتاجش لستة: هو نفسه الهوية.
- الرقم من غير لستة مرفوض بصوت عالي، بدل ما يتحسب من قايمة افتراضية.
- (المعمل ده في نسخة جديدة فيها الصوتيات التلاتة القديمة بس، فمفيش [[OVERWRITES]] على [[c9d4]] و [[e5f1]].)` },
            { lvl: 'تحدي', t: R`**اقرا التاريخ:** بعد الـ cherry-pick، زميل شغّل [[git branch --contains f62ae28]] ولقى [[audio-batch-2]] بس، وقال «التصليح موصلش main». صح ولا غلط؟ وإزاي تثبت؟`, done: R`قلت غلط: main فيه نسخة بـ hash تاني، وأثبتّ بـ [[git cherry -v main audio-batch-2]] ([[-]] قدام التصليح) وبسطر [[cherry picked from]] في [[git log main]].`, sol: R`~~~bash
git branch --contains f62ae28
git cherry -v main audio-batch-2
git log main --grep="cherry picked from commit f62ae28" --oneline
~~~

~~~text الناتج
  audio-batch-2
- f62ae28dd24bad185a9c6994976486346d797568 import: --dry-run and --manifest (numbers count in the list they came from)
+ 4234adbef0baf30652e19426f2d2ae3686fa1bf0 audio: batch 2 (waiting for the speaker to re-record c9d4)
167a65a import: --dry-run and --manifest (numbers count in the list they came from)
~~~

- [[--contains]] بيدوّر على **الـ commit نفسه** (نفس الـ hash). الـ cherry-pick عمل commit جديد، فـ main مش «فيه» [[f62ae28]].
- [[git cherry]] بيقارن **التغيير** (patch-id): [[-]] = نفس التغيير موجود في main.
- [[--grep]] على سطر [[-x]]: ده ليه بنستخدم [[-x]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export HOME=$PWD GIT_CONFIG_GLOBAL=$PWD/.gc GIT_CONFIG_NOSYSTEM=1
git config --global user.name lab; git config --global user.email lab@example.test
git init -q r && cd r && mkdir js && echo 'var V = 1;' > js/a.js && git add . && git commit -qm one
echo 'var V = 2;' > js/a.js
git show HEAD:js/a.js > old.js; cat old.js; git status --short | tr '\n' ' '; echo
git show HEAD:a.js 2>&1 | head -1
cd js && git show HEAD:./a.js`, expect: [R`var V = 1;`, R` M js/a.js ?? old.js`, R`fatal: path 'a.js' does not exist in 'HEAD'`] },
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export HOME=$PWD GIT_CONFIG_GLOBAL=$PWD/.gc GIT_CONFIG_NOSYSTEM=1
git config --global user.name lab; git config --global user.email lab@example.test; git config --global init.defaultBranch main
git init -q r && cd r && echo a > f && git add f && git commit -qm base
git switch -qc side && echo fix > fix.txt && git add fix.txt && git commit -qm "the fix" && echo wip > wip.txt && git add wip.txt && git commit -qm "waiting work"
FIX=$(git log --format=%h -1 --grep="the fix")
git switch -q main && git cherry-pick -x $FIX >/dev/null
git log -1 --format=%B | grep -c "cherry picked from commit"
git cherry main side | cut -c1 | tr '\n' ' '`, expect: [R`1`, R`- + `] },
          ],
        },
{
          cmd: "«اتغيّر بعد المراجعة»: لاقي النسخة اللي اتراجعت",
          title: "٢٧ عنصر اتغيّروا بعد ما اتجرّبوا. تعيد تجربتهم كلهم؟ لاقي في git النسخة اللي بصمتها هي المتسجلة، واطبع الفرق حقل بحقل: ٢٣ منهم كلام بس، و ٣ سلوكهم اتغيّر",
          pre: [{ to: "git/git log", why: R`هنمشي على الـ commits بتاعة ملف واحد` }, { to: "git/قارن إجابات النسخة القديمة بالجديدة قبل الـ push", why: R`[[git show <commit>:<file>]]: نسخة قديمة من غير ما تلمس شغلك` }],
          learn: R`تعمل سجل «اتجرّب إمتى» ببصمة لكل عنصر، ولما البصمات تختلف تعرف بالظبط إيه اللي اتغيّر من ساعة التجربة، وتفصل بين تغيير كلام وتغيير سلوك، وتعمل ده بقراية واحدة لكل commit بدل بروسيس لكل عنصر.`,
          out: R`[[301 cards, 27 changed since verified, 1 never verified]]، وبعدها [[wording only: 23 behaviour: 3 verified version not in git: 1]]، ولستة قصيرة باللي يتجرّب تاني. في ٠.٣ ثانية، والطريقة البطيئة خدت ٢٥.`,
          desc: R`عندك ملف فيه مئات الخطوات (أوامر تشغيل، أسئلة، وصفات)، وجنبه سجل بيقول كل واحدة اتجرّبت إمتى، ومعاها بصمة (hash) من محتواها ساعتها. الفحص بيقول: ٢٧ بصمتهم مبقتش مطابقة. يعني اتعدّلوا بعد التجربة.
1. **الإجابتين السهلين غلط:** تعيد تجربة الـ ٢٧ (ساعات)، أو تعلّم «تمام» على الكل (السجل بقى بيكدب).
2. **السؤال الصح:** إيه اللي اتغيّر من ساعة التجربة **بالظبط**؟
3. **الإجابة في git:** لف على الـ commits من الأجدد، واحسب البصمة في كل نسخة، لحد ما تلاقي النسخة اللي بصمتها هي المتسجلة. دي اللي اتجرّبت.
4. **قارن حقل بحقل:** لو اللي اتغيّر عنوان أو ملحوظة، التجربة لسه صالحة. لو الأمر أو الناتج المتوقع، جرّب تاني.
5. **فخ الأداء:** بروسيس لكل عنصر كل مرة بيقرا الملف كله: ٢٥ ثانية بدل ٠.٣.`,
          example: R`node make.mjs
git log --format=%H -- cards.json
git show HEAD~4:cards.json
node drift.mjs
printf '%s\n' "HEAD:cards.json" "HEAD~1:cards.json" | git cat-file --batch-check`,
          lines: [
            R`بيعمل ريبو التدريب: ٣٠٠ كارت، و ٥ commits، وسجل [[verified.json]].`,
            R`هاش كل commit لمس الملف ده، الأجدد الأول. [[--]] بتفصل بين الخيارات واسم الملف.`,
            R`محتوى الملف زي ما كان من ٤ commits، على الشاشة. مفيش حاجة على الديسك بتتغيّر.`,
            R`الأداة نفسها: بتلاقي النسخة المتجرّبة لكل كارت وتطبع الفرق.`,
            R`[[git cat-file --batch-check]] بيقرا أسامي من الـ stdin ويرد بالهاش والنوع والحجم لكل واحد، في بروسيس واحد. و [[--batch]] بيزوّد المحتوى.`,
          ],
          try: R`في فولدر فاضي اعمل [[cards.mjs]] و [[make.mjs]] و [[drift.mjs]]، وشغّل الاتنين الأخرانيين. قبل ما تبص على الناتج، خمّن من رسايل [[git log --oneline]] أنهي كروت محتاجة تتجرّب تاني.`,
          teach: R`## ١. البصمة

كل كارت ليه ٤ حقول بتهمنا. البصمة = أول ١٢ حرف من SHA-256 بتاعهم:

~~~js cards.mjs
import crypto from "node:crypto";
export const FIELDS = ["title", "command", "expect", "note"];
// one short fingerprint per card. Fixed field order, so moving a key in the file changes nothing
export const hashCard = c => crypto.createHash("sha256").update(JSON.stringify(FIELDS.map(f => c[f] ?? ""))).digest("hex").slice(0, 12);
~~~

- [[FIELDS.map(...)]]: القيم بترتيب ثابت إحنا اخترناه. لو عملت [[JSON.stringify(c)]] على طول، مجرد نقل حقل مكان حقل يغيّر البصمة (التمرين الأول).
- [[?? ""]]: حقل ناقص زي حقل فاضي.

والسجل [[verified.json]] سطر لكل كارت: [[{"hash": "…", "date": "2026-05-02"}]]. لما تجرّب كارت فعلًا، بتكتب بصمته ساعتها.

## ٢. ريبو التدريب

~~~js make.mjs
// make.mjs: builds the practice repo (5 commits). Run it in an empty folder.
import fs from "node:fs"; import { execFileSync } from "node:child_process"; import { hashCard } from "./cards.mjs";
const git = (...a) => execFileSync("git", ["-c", "user.name=Lab", "-c", "user.email=lab@example.test", "-c", "core.autocrlf=false", ...a]);
const save = (file, x) => fs.writeFileSync(file, JSON.stringify(x, null, 1) + "\n");
const commit = msg => { save("cards.json", cards); git("add", "cards.json", "verified.json"); git("commit", "-qm", msg); };
const cards = Array.from({ length: 300 }, (_, i) => ({ id: $__btcard-$__{i + 1}$__bt, title: $__btCheck disk $__{i + 1}$__bt, command: $__btdf -h /srv/$__{i + 1}$__bt, expect: "Use%", note: "ask Karim on host lab-1" }));
git("init", "-q", "-b", "main");
save("verified.json", Object.fromEntries(cards.map(c => [c.id, { hash: hashCard(c), date: "2026-05-02" }])));
commit("cards: first version, all verified");
for (const c of cards.slice(0, 24)) c.note = "ask the on-call person";
commit("notes: no personal names");
cards[4].title = "Disk 5: how full is it?"; cards[30].title = "Disk 31: how full is it?";
commit("titles: clearer questions");
cards[6].command = "df -h --output=pcent /srv/7"; cards[40].expect = "Avail";
commit("cards 7 and 41: new command and output");
cards[9].command = "df -i /srv/10"; cards.push({ id: "card-301", title: "Check memory", command: "free -m", expect: "Mem:", note: "" });
const v = JSON.parse(fs.readFileSync("verified.json", "utf8")); v["card-50"].hash = "0123456789ab"; save("verified.json", v);
commit("card 10: inodes, card 301: new");
~~~

~~~bash
node make.mjs
git log --oneline
~~~

~~~text الناتج (الهاشات عندك هتبقى مختلفة)
6c65f75 card 10: inodes, card 301: new
ccf7ce5 cards 7 and 41: new command and output
9776c4f titles: clearer questions
335d5cf notes: no personal names
05e30f9 cards: first version, all verified
~~~

من ساعة التجربة حصل: ٢٤ ملحوظة اتنضفت من أسامي ناس، وعنوانين اتوضّحوا، و ٣ كروت سلوكهم اتغيّر، وكارت جديد. ومعاهم كارت ٥٠ بصمته في السجل مش بتاعة أي نسخة (حد سجّلها وهو عنده تعديل عمره ما اتعمله commit).

## ٣. الأداة

~~~js drift.mjs
// drift.mjs: for every card changed since it was verified, find the verified version in git and show what changed
import fs from "node:fs"; import { execFileSync } from "node:child_process"; import { FIELDS, hashCard } from "./cards.mjs";
const FILE = "cards.json", BEHAVIOUR = new Set(["command", "expect"]);
const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 1 << 28 });
const byId = text => new Map(JSON.parse(text).map(c => [c.id, c]));

const now = byId(fs.readFileSync(FILE, "utf8"));
const verified = JSON.parse(fs.readFileSync("verified.json", "utf8"));
const todo = new Map(), out = { never: [], lost: [], wording: [], behaviour: [] };
for (const [id, card] of now) {
  if (!verified[id]) out.never.push(id);
  else if (verified[id].hash !== hashCard(card)) todo.set(id, verified[id].hash);
}
const changed = todo.size;

for (const commit of git("log", "--format=%H", "--", FILE).trim().split("\n")) {   // newest first
  if (!todo.size) break;
  const old = byId(git("show", $__bt$__{commit}:$__{FILE}$__bt));                              // one read per commit, for all cards
  for (const [id, hash] of todo) {
    const card = old.get(id);
    if (!card || hashCard(card) !== hash) continue;
    const diff = FIELDS.filter(f => (card[f] ?? "") !== (now.get(id)[f] ?? ""));
    const kind = diff.some(f => BEHAVIOUR.has(f)) ? "behaviour" : "wording";
    out[kind].push({ id, commit: commit.slice(0, 7), diff: diff.map(f => ({ f, old: card[f], now: now.get(id)[f] })) });
    todo.delete(id);
  }
}
out.lost = [...todo.keys()];

console.log($__bt$__{now.size} cards, $__{changed} changed since verified, $__{out.never.length} never verified$__bt);
console.log($__btwording only: $__{out.wording.length}   behaviour: $__{out.behaviour.length}   verified version not in git: $__{out.lost.length}\n$__bt);
for (const c of out.behaviour) for (const d of c.diff) console.log($__bt$__{c.id} (verified at $__{c.commit}) $__{d.f}\n  - $__{d.old}\n  + $__{d.now}$__bt);
const groups = {};
for (const c of out.wording) for (const d of c.diff) (groups[$__bt$__{d.f}: "$__{d.old}" -> "$__{d.now}"$__bt] ??= []).push(c.id);
console.log("\nwording changes, grouped:");
for (const [g, ids] of Object.entries(groups).sort((a, b) => b[1].length - a[1].length)) console.log($__bt$__{String(ids.length).padStart(4)}  $__{g}$__bt);
console.log("\nrun again:", [...out.behaviour.map(c => c.id), ...out.lost, ...out.never].join(" "));
~~~

اقراها من فوق لتحت:

1. **[[todo]]:** الكروت اللي بصمتها دلوقتي غير المتسجلة. واللي ملوش سطر في السجل خالص = [[never]].
2. **الحلقة على الـ commits:** [[git log --format=%H -- cards.json]]، الأجدد الأول. لكل commit قراية واحدة للملف كله، وبعدها كل الكروت الباقية بتتفحص عليها في الذاكرة.
3. **لقيت بصمة مطابقة:** دي النسخة اللي اتجرّبت (أو نسخة زيها بالحرف، ونفس الكلام). قارن الحقول واشطبه من [[todo]].
4. **[[if (!todo.size) break]]:** أول ما كله يتلاقى، وقّف. في ريبو فيه آلاف الـ commits ده بيفرق.
5. **[[BEHAVIOUR]]:** قرار منك إنت: أنهي حقول لو اتغيّرت التجربة القديمة مبقتش دليل. هنا الأمر والناتج المتوقع.
6. **اللي فضل في [[todo]]** بعد آخر commit: النسخة اللي اتجرّبت مش في تاريخ الفرع ده. قبل ما تقول «ضاعت»: ممكن تكون اتجرّبت على فرع تاني. زوّد [["--all", "--full-history"]] بعد [["log"]] في سطر الحلقة وشغّل تاني. جرّبناها: كارت اتجرّب على فرع اتدمج من غير تعديله كان [[not in git]]، وبعدها اتلاقى.

~~~text node drift.mjs
301 cards, 27 changed since verified, 1 never verified
wording only: 23   behaviour: 3   verified version not in git: 1

card-41 (verified at 9776c4f) expect
  - Use%
  + Avail
card-7 (verified at 05e30f9) command
  - df -h /srv/7
  + df -h --output=pcent /srv/7
card-7 (verified at 05e30f9) note
  - ask Karim on host lab-1
  + ask the on-call person
card-10 (verified at 05e30f9) command
  - df -h /srv/10
  + df -i /srv/10
card-10 (verified at 05e30f9) note
  - ask Karim on host lab-1
  + ask the on-call person

wording changes, grouped:
  22  note: "ask Karim on host lab-1" -> "ask the on-call person"
   1  title: "Check disk 31" -> "Disk 31: how full is it?"
   1  title: "Check disk 5" -> "Disk 5: how full is it?"

run again: card-41 card-7 card-10 card-50 card-301
~~~

التجميع في الآخر هو اللي بيخلّي المراجعة ممكنة: ٢٢ كارت نفس الجملة اتبدلت بنفس الجملة، فبتقراهم مرة واحدة. والخلاصة: ٥ كروت تتجرّب بدل ٢٨.

| الحالة | معناها | تعمل إيه |
|---|---|---|
| wording | الكلام بس اتغيّر | اقرا المجموعات، وحدّث البصمة وسيب تاريخ التجربة القديم |
| behaviour | أمر أو ناتج اتغيّر | جرّب تاني، وساعتها بس تاريخ جديد |
| not in git | النسخة المتجرّبة ضاعت (بعد ما دوّرت بـ [[--all]]) | مفيش حاجة تقارن بيها، فجرّب تاني |
| never | جديد | جرّب |

## ٤. ليه مش [[git diff]] من تاريخ التجربة وخلاص؟

~~~bash
git diff --stat HEAD~4 -- cards.json
~~~

ده بيقول «الملف اتغيّر من أول commit». بس كل كارت اتجرّب في وقت مختلف، والكارت ممكن يكون اتجرّب تاني بعد نص التعديلات (كارت ٤١ هنا نسخته المتجرّبة أحدث من كارت ٧). التاريخ لوحده كمان مش كفاية: ممكن تكون جرّبت الساعة ٣ وعملت commit الساعة ٥. البصمة بتقول **المحتوى** اللي اتجرّب، والباقي استنتاج.

## ٥. فخ الأداء: بروسيس لكل عنصر

أول محاولة طبيعية: فيه أصلًا سكربت بيفحص كارت واحد، فلف عليه:

~~~js one.mjs
// one.mjs <id>: the slow way, one process per card
import fs from "node:fs"; import { hashCard } from "./cards.mjs";
const card = JSON.parse(fs.readFileSync("cards.json", "utf8")).find(c => c.id === process.argv[2]);
const v = JSON.parse(fs.readFileSync("verified.json", "utf8"))[process.argv[2]];
console.log(process.argv[2], !v ? "never" : v.hash === hashCard(card) ? "ok" : "changed");
~~~

~~~bash
time (for i in $(seq 1 300); do node one.mjs card-$i; done > /dev/null)
time node drift.mjs > /dev/null
~~~

| | الوقت على ويندوز | بيعمل إيه |
|---|---|---|
| [[one.mjs]] × ٣٠٠ من Git Bash | ٢٥ ثانية | ٣٠٠ مرة: شغّل Node، واقرا الملفين كلهم، وارمي ٢٩٩ كارت |
| نفس الحلقة من PowerShell 7 | ٢٠ ثانية | نفس الكلام |
| [[drift.mjs]] | ٠.٣ ثانية | مرة واحدة لكل الكروت، وفوقها قراية ٥ نسخ من git |

(على PowerShell: [[Measure-Command { 1..300 | % { node one.mjs "card-$_" } }]].)

مفيش سطر «بطيء» تصلّحه جوه [[one.mjs]]: هو ٠.٠٨ ثانية وده كويس. البطء في إن التحميل بيتكرر. ومشروع بيحمّل نص ثانية بدل ٠.٠٨ كانت الـ ٢٥ ثانية تبقى دقيقتين ونص. **القاعدة:** لو هتلف على أداة، شوف الأول بتاخد لستة ولا لأ. ولو لأ، خلّي الحلقة جوه البروسيس.

ونفس الفخ مع git نفسه لو التاريخ طويل: [[git show]] بروسيس لكل commit. التمرين الرابع فيه القياس والبديل.`,
          deep: {
            why: R`أي سجل «اتراجع» بيتقادم. من غير بصمة، مبيبانش إنه قدم. وبالبصمة لوحدها بيبان بزيادة: تغيير فاصلة بيعلّم الكارت «اتغيّر» زي تغيير الأمر بالظبط، فالناس بتزهق وتعلّم الكل «تمام». الفرق بين الاتنين هو اللي بيخلّي السجل يفضل صادق.`,
            how: R`بصمة من الحقول المهمة بترتيب ثابت، وسجل [[id → hash + date]]، وحلقة على [[git log -- file]] بـ [[git show commit:file]] لحد ما كل بصمة تتلاقى، وفرق حقل بحقل متجمّع. والحقول متقسمة من الأول: كلام وسلوك.`,
            when: R`أي حاجة اتأكدت بإيد والتأكيد غالي: runbook، وأسئلة امتحان، وترجمات راجعها حد، و snapshots، وموافقة قانونية على نص صفحة. ونفس الفكرة في الـ CI: تشغّل الاختبارات اللي مدخلاتها اتغيّرت بس.`,
            mistakes: R`- تحدّث البصمة والتاريخ مع بعض على تغيير كلام، فيبان إنك جرّبت النهارده.
- البصمة على نص الملف كله: كارت واحد بيبوّظ الـ ٣٠٠.
- البصمة على [[JSON.stringify]] مباشرة، فإعادة ترتيب الحقول تبان تغيير.
- تعتبر [[expect]] «كلام». الناتج المتوقع سلوك.
- تجرّب وتسجّل قبل ما تعمل commit، فالنسخة المتجرّبة تضيع.
- الملف اتنقل من مكانه و [[git log -- <path>]] وقف عند النقل (التمرين التاني).`,
          },
          sol: R`اتجرّب بـ Node 24 و git على ويندوز 11، من Git Bash ومن PowerShell 7، في ريبو معمول بـ [[make.mjs]] والبيانات كلها مخترعة. الأوقات متقاسة على نفس الجهاز، والنسبة بينهم هي المهمة مش الرقم.`,
          ref: [
            { t: "git show", url: "https://git-scm.com/docs/git-show" },
            { t: "git log (--follow, --name-only, --format)", url: "https://git-scm.com/docs/git-log" },
            { t: "git cat-file (--batch, --batch-check)", url: "https://git-scm.com/docs/git-cat-file" },
            { t: "gitrevisions: <rev>:<path>", url: "https://git-scm.com/docs/gitrevisions" },
            { t: "Node.js: crypto.createHash", url: "https://nodejs.org/api/crypto.html#cryptocreatehashalgorithm-options" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** كارت اتنقلت حقوله (نفس القيم بترتيب تاني)، وكارت زاد فيه حقل جديد [[tag]]. البصمة هتتغيّر في أنهي حالة لو بتحسبها من [[JSON.stringify(c)]]؟ ولو من [[hashCard]]؟ اكتب توقعك لأربع إجابات وجرّب.`, done: R`طبعت الأربعة: الخام [[false false]]، و [[hashCard]] [[true true]] (true = نفس البصمة).`, sol: R`~~~js shape.mjs
import crypto from "node:crypto"; import { hashCard } from "./cards.mjs";
const raw = c => crypto.createHash("sha256").update(JSON.stringify(c)).digest("hex").slice(0, 12);
const a = { id: "card-7", title: "Check disk 7", command: "df -h /srv/7", expect: "Use%", note: "" };
const b = { id: "card-7", note: "", expect: "Use%", command: "df -h /srv/7", title: "Check disk 7" };   // same content, other order
const c = { ...a, tag: "disk" };                                                                        // a new field nobody hashes
console.log("raw JSON :", raw(a) === raw(b), raw(a) === raw(c));
console.log("hashCard :", hashCard(a) === hashCard(b), hashCard(a) === hashCard(c));
~~~

~~~text node shape.mjs
raw JSON : false false
hashCard : true true
~~~

[[JSON.stringify]] بيمشي على الحقول بترتيب كتابتها، فنفس المحتوى بترتيب تاني = نص تاني = بصمة تانية. و [[hashCard]] بياخد ٤ حقول بالاسم بترتيبه هو.

الإجابة التانية ليها وش تاني: [[tag]] الجديد مش محسوب، فلو [[tag]] بيغيّر سلوك، مش هتعرف. لما تزوّد حقل، اسأل: ده لازم يدخل البصمة؟ ولو دخل، **كل** البصمات هتتغيّر مرة واحدة، فشغّل [[drift.mjs]] قبل التعديل وبعده.` },
            { lvl: 'تطبيق', t: R`**صلّح الأداة:** الملف اتنقل لـ [[data/cards.json]] بـ [[git mv]]. عدّل [[FILE]] وشغّل: كله بقى [[verified version not in git]]. ليه؟ وصلّح.`, done: R`رجع [[wording only: 23 behaviour: 3 verified version not in git: 1]].`, sol: R`~~~bash
mkdir data && git mv cards.json data/cards.json && git commit -qm "move cards"
sed -i 's|FILE = "cards.json"|FILE = "data/cards.json"|' drift.mjs
node drift.mjs | sed -n 1,2p
~~~

~~~text الناتج
301 cards, 27 changed since verified, 1 never verified
wording only: 0   behaviour: 0   verified version not in git: 27
~~~

[[git log -- data/cards.json]] شايف commit واحد: بتاع النقل. قبله المسار ده ماكانش موجود. [[--follow]] بيكمّل ورا إعادة التسمية، و [[--name-only]] بيقولك اسم الملف في كل commit، لأن [[git show 05e30f9:data/cards.json]] هيفشل (الاسم ساعتها كان [[cards.json]]):

~~~js بدل سطر for (const commit of …)
// --follow walks through renames; --name-only prints the path the file had in that commit
const history = git("log", "--follow", "--name-only", "--format=%H", "--", FILE).trim().split(/\n+/);
for (let i = 0; i < history.length; i += 2) {
  const [commit, file] = [history[i], history[i + 1]];
~~~

وفي [[git("show", …)]]: [[$__{commit}:$__{file}]] بدل [[$__{commit}:$__{FILE}]].

~~~text الناتج بعد التعديل
301 cards, 27 changed since verified, 1 never verified
wording only: 23   behaviour: 3   verified version not in git: 1
~~~

الغلطة الشائعة إنك تصدّق «النسخة مش في git» وتعيد تجربة الـ ٢٧. لما رقم يقفز من ١ لـ ٢٧ بعد ما نقلت ملف، الشك الأول في السؤال مش في الداتا. و [[--follow]] بيشتغل على ملف واحد بس في المرة.` },
            { lvl: 'تطبيق', t: R`**ابني:** زوّد [[--accept-wording]]: يحدّث بصمة الكروت اللي كلامها بس اتغيّر، **من غير** ما يلمس تاريخ التجربة، ويسيب أثر يقول اتقبلت ليه.`, done: R`بعدها [[4 changed since verified]]، وكارت ٥ تاريخه لسه [[2026-05-02]] وفيه [[note]].`, sol: R`~~~js في آخر drift.mjs
if (process.argv.includes("--accept-wording")) {
  for (const c of out.wording) verified[c.id] = { ...verified[c.id], hash: hashCard(now.get(c.id)), note: $__btonly $__{c.diff.map(d => d.f).join("+")} changed since $__{c.commit}$__bt };
  fs.writeFileSync("verified.json", JSON.stringify(verified, null, 1) + "\n");
  console.log($__btaccepted $__{out.wording.length} wording changes, dates kept$__bt);
}
~~~

~~~text الناتج
$ node drift.mjs --accept-wording | tail -1
accepted 23 wording changes, dates kept
$ node drift.mjs | sed -n 1,2p
301 cards, 4 changed since verified, 1 never verified
wording only: 0   behaviour: 3   verified version not in git: 1
$ node -p 'JSON.stringify(require("./verified.json")["card-5"])'
{"hash":"6cb0e7b4beb3","date":"2026-05-02","note":"only title+note changed since 05e30f9"}
~~~

[[...verified[c.id]]] قبل [[hash]] بيسيب التاريخ زي ما هو. لو كتبت تاريخ النهارده، السجل هيقول «اتجرّب امبارح» عن حاجة آخر مرة اشتغلت في مايو. ومشغّلهاش قبل ما تقرا المجموعات: ملحوظة زي «شغّله بـ sudo» في حقل [[note]] كلام في الشكل وسلوك في الحقيقة.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** زوّد ١٥٠ commit على [[cards.json]] (كل واحد يغيّر ملحوظة كارت ٣٠٠). قيس قراية كل النسخ بـ [[git show]] لكل commit، وبـ [[git cat-file --batch]] مرة واحدة. واثبت إن المحتوى واحد.`, done: R`رقمين بالمللي ثانية و [[same content: true]]، والتاني أسرع بأكتر من ١٠ مرات.`, sol: R`~~~js read.mjs
import { execFileSync, spawnSync } from "node:child_process";
const opt = { encoding: "utf8", maxBuffer: 1 << 30 };
const commits = execFileSync("git", ["log", "--format=%H", "--", "cards.json"], opt).trim().split("\n");
console.log(commits.length, "commits");
let t = performance.now();
const a = commits.map(c => execFileSync("git", ["show", $__bt$__{c}:cards.json$__bt], opt));
console.log("git show, one process per commit:", Math.round(performance.now() - t), "ms");

t = performance.now();
const raw = spawnSync("git", ["cat-file", "--batch"], { input: commits.map(c => $__bt$__{c}:cards.json\n$__bt).join(""), maxBuffer: 1 << 30 }).stdout;
const b = [];
for (let at = 0; at < raw.length;) {
  const nl = raw.indexOf(10, at), size = +raw.subarray(at, nl).toString().split(" ")[2];   // "<hash> blob <size>"
  b.push(raw.subarray(nl + 1, nl + 1 + size).toString()); at = nl + 1 + size + 1;
}
console.log("git cat-file --batch, one process:", Math.round(performance.now() - t), "ms");
console.log("same content:", a.length === b.length && a.every((x, i) => x === b[i]));
~~~

~~~text node read.mjs
155 commits
git show, one process per commit: 5851 ms
git cat-file --batch, one process: 112 ms
same content: true
~~~

- رد [[--batch]] لكل اسم: سطر [[<hash> blob <size>]]، وبعده [[size]] بايت، وبعدهم سطر جديد. عشان كده بنقرا بالحجم مش بنقسم على السطور (المحتوى نفسه مليان سطور).
- [[raw]] لازم يفضل Buffer: [[size]] بالبايت، ولو حوّلته نص الأول، أي حرف عربي (٢ بايت) هيزحلق كل اللي بعده.
- [[same content]] قبل ما تفرح بالسرعة: كود أسرع بيرجّع حاجة تانية مش تحسين.
- يستاهل إمتى؟ لـ ٥ commits لأ. مع مئات، الـ ٦ ثواني دي بتتدفع كل مرة تشغّل فيها الأداة. (لو اسم مش موجود، الرد [[<name> missing]] من غير محتوى، فلازم تتعامل معاه لو الملف كان متمسح في نص التاريخ.)` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/gc" GIT_CONFIG_NOSYSTEM=1
git config --global user.name Lab; git config --global user.email lab@example.test; git config --global init.defaultBranch main; git config --global core.autocrlf false
git init -q r && cd r
for v in one two three; do echo "$v" > card.txt; git add card.txt; git commit -qm "$v"; done
want=$(git show HEAD~1:card.txt | git hash-object --stdin)
for c in $(git log --format=%H -- card.txt); do
  [ "$(git show "$c:card.txt" | git hash-object --stdin)" = "$want" ] && { echo "verified version: $(git log -1 --format=%s "$c")"; break; }
done
printf 'HEAD:card.txt\nHEAD:nope.txt\n' | git cat-file --batch-check | cut -d' ' -f2-`, expect: [R`verified version: two`, R`blob 6`, R`missing`] },
          ],
        }
      ]
    }
]);
