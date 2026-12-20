// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "submodules بعمق، والمخزن من جوه، وسيرفر git بتاعك",
      l: 3,
      time: R`حوالي ١٢ ساعة (١١ درس: ٣ على submodules، و ٣ على الـ objects والملفات الكبيرة، وواحد على الريبوهات الضخمة، و ٢ على متغيرات البيئة، و ٢ على السيرفر والـ hooks، و ٦ مشاريع بحلولها)`,
      n: R`تشتغل في مشروع فيه submodules من غير ما ترجّع مكتبة لورا، وتعمل commit بإيدك من غير [[git commit]]، وتعرف المساحة راحت فين وتشيل ملف كبير من التاريخ، وتتحكم في git بمتغيرات البيئة، وتشغّل سيرفر git بنفسك وتحط عليه قواعد`,
      goal: [
        R`تسحب وترفع في مشروع فيه submodules من غير ما تكسر زمايلك، وتقرا [[git submodule status]] من أول حرف.`,
        R`تنقذ commit اتعمل جوه submodule على detached HEAD، وتحل conflict على المؤشر.`,
        R`تنقل submodule لرابط جديد، وتشيله بالكامل، وترجّعه ملفات عادية.`,
        R`تعمل commit كامل بالأوامر اللي تحت [[git commit]]، وتنشر مجلد على فرع تاني من غير ما تسيب فرعك.`,
        R`تقرا [[git count-objects -v]] و [[git verify-pack -v]] وتقول المساحة رايحة فين.`,
        R`تلاقي أكبر ملف في التاريخ، وتشيله من عندك ومن السيرفر ومن نسخ زمايلك.`,
        R`تختار نوع الـ clone الصح لريبو ضخم، وتخلّي [[git maintenance]] يلمّه لوحده.`,
        R`تستخدم [[GIT_DIR]] و [[GIT_INDEX_FILE]] في سكربتاتك، وتتبع أي أمر بـ [[GIT_TRACE]].`,
        R`تشغّل سيرفر git على ssh أو HTTP، وتكتب [[update]] hook بيرفض الغلط قبل ما يدخل.`,
      ],
      use: {
        work: R`«ليه التصميم رجع لشكله القديم بعد الـ merge؟» (submodule رجع لورا)، و «الـ clone بياخد ربع ساعة» (ملف كبير في التاريخ)، و «الـ CI بيستخدم مفتاح ssh غلط» ([[GIT_TRACE]] و [[GIT_SSH_COMMAND]]): دي أعطال بتقف عندها الفرق بالساعات، وكل واحدة ليها أمر بيكشفها.`,
        cs: R`git من جوه قاعدة بيانات بسيطة جدًا: كل حاجة اسمها هو الـ hash بتاع محتواها (content-addressed storage). منها هتفهم الـ deduplication، والـ delta compression، والـ garbage collection بالوصول (reachability)، والـ compare-and-swap في تحديث الـ refs. نفس الأفكار دي في قواعد البيانات و Docker.`,
        prog: R`هتكتب أداة بتطلّع أكبر ملفات التاريخ، وفحص submodules للـ CI، ومدير dotfiles، وقواعد سيرفر بـ ١١ اختبار، و git صغير بيكتب ملفات git الحقيقي بيقراها، وسيرفر HTTP بتوكنات.`,
      },
      lab: R`mkdir -p ~/lab/gitdeep && cd ~/lab/gitdeep
export GIT_ALLOW_PROTOCOL=file:http:https:ssh:git   # يسمح بـ submodule من فولدر على الجهاز، للمعمل بس
# كل درس ليه سكربت بيعمل المعمل بتاعه: subs.sh أو heavy.sh أو mono.sh. احفظه وشغّله في فولدر جديد
mkdir s1 && cd s1 && sh ../subs.sh`,
      pre: [
        { to: "git/submodule و lfs", why: R`إزاي submodule بيتضاف، ومعنى الصف [[160000]]` },
        { to: "git/جوه .git/: objects و refs و HEAD", why: R`الـ blob والـ tree والـ commit قبل ما نبنيهم بإيدينا` },
        { to: "git/git hooks", why: R`الـ hooks اللي على جهازك قبل اللي على السيرفر` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[big-files.sh]]: أكبر الملفات في تاريخ الريبو`, what: R`سكربت بيطبع أكبر الـ blobs في التاريخ كله: الحجم، ولسه موجود ولا اتمسح، وأنهي commit دخّله وإمتى. بياخد عدد السطور وأقل حجم. من درسين «git gc» و «ملف كبير في التاريخ».`, done: R`على معمل [[heavy]] أول سطر فيه هو الفيديو اللي اتمسح، ومكتوب قدامه [[history]]. وعلى نسخة shallow بيقولك إن التاريخ ناقص.`, sol: R`## شكله

~~~text sh big-files.sh 4
       KB  STATE   COMMIT   DATE       PATH
     7934  history 761ad7f  2026-12-06 media/intro.mp4
      198  HEAD    e8be8fd  2026-12-05 prices.csv
      198  history a167d52  2026-12-04 prices.csv
      198  history 694cbbc  2026-12-03 prices.csv
8 blob, 8.7 MB
~~~

الفيديو [[history]]: مش موجود في المشروع دلوقتي، بس كل clone بينزّله.

## الكود

~~~bash big-files.sh
#!/bin/sh
# big-files.sh [عدد=10] [أقل حجم بالـ KB=0]: أكبر الملفات في تاريخ المخزن كله، ومين دخّلها، ولسه موجودة ولا اتمسحت
set -eu
top=$__{1:-10}; min=$(( $__{2:-0} * 1024 ))
git rev-parse --git-dir > /dev/null
[ "$(git rev-parse --is-shallow-repository)" = false ] ||
  echo "تحذير: النسخة دي shallow، فالتاريخ ناقص. هات الباقي: git fetch --unshallow" >&2

tab=$(printf '\t')
here=$(mktemp); all=$(mktemp); trap 'rm -f "$here" "$all"' EXIT
git ls-tree -r HEAD | awk '{ print $3 }' > "$here"                # الـ blobs اللي في آخر commit

# كل object في التاريخ، بحجمه واسمه ← الـ blobs بس ← الأكبر فوق
git rev-list --objects --all |
  git cat-file --batch-check="%(objecttype)$tab%(objectsize)$tab%(objectname)$tab%(rest)" |
  awk -F "$tab" -v OFS="$tab" -v min="$min" '$1 == "blob" && $2 >= min { print $2, $3, $4 }' |
  sort -rn > "$all"

printf '%9s  %-7s %-8s %-10s %s\n' KB STATE COMMIT DATE PATH
head -n "$top" "$all" | while IFS="$tab" read -r size hash path; do
  if grep -q "$hash" "$here"; then state=HEAD; else state=history; fi
  first=$(git log --all --find-object="$hash" --diff-filter=AM --reverse --format='%h %ad' --date=short | head -n 1)
  printf '%9s  %-7s %-8s %-10s %s\n' "$((size / 1024))" "$state" "$__{first% *}" "$__{first#* }" "$path"
done
awk -F "$tab" '{ s += $1 } END { printf "%d blob, %.1f MB\n", NR, s / 1048576 }' "$all"
~~~

## الشرح

- **السلسلة الأساسية:** [[rev-list --objects --all]] بيطبع كل object ومساره، و [[cat-file --batch-check]] بيضيف النوع والحجم. أمر واحد لكل الـ objects، مش أمر لكل object، وده الفرق بين ثانية وربع ساعة.
- **الـ tab فاصل مش المسافة:** اسم زي [[my dump.sql]] فيه مسافة، و [[awk]] العادي كان هيقصه.
- **[[%(objectsize)]] حجم الملف نفسه**، مش اللي واخده على الديسك. لو عايز اللي على الديسك: [[%(objectsize:disk)]]، بس ملف متخزن delta هيطلع صغير ويخدعك.
- **[[--find-object]]:** الـ commit اللي الملف ظهر أو اختفى فيه. ومع [[--diff-filter=AM]] بياخد اللي ضافه أو عدّله بس، و [[--reverse]] عشان الأول يبقى فوق.
- **[[grep -q]] على قايمة [[ls-tree]]:** نفس الـ hash موجود في آخر commit؟ يبقى الملف لسه معانا.

~~~text حد أدنى للحجم، وبعدها الإجمالي
       KB  STATE   COMMIT   DATE       PATH
     7934  history 761ad7f  2026-12-06 media/intro.mp4
1 blob, 7.7 MB
8 blob, 8.7 MB
~~~

~~~text على نسخة --depth 1
تحذير: النسخة دي shallow، فالتاريخ ناقص. هات الباقي: git fetch --unshallow
       KB  STATE   COMMIT   DATE       PATH
      198  HEAD    0df5743  2026-12-08 prices.csv
        0  HEAD    0df5743  2026-12-08 NOTES.md
3 blob, 0.2 MB
~~~

من غير التحذير ده كنت هتقول «الريبو نضيف»، وانت شايف آخر commit بس. ولو عايز تزوّد: اطبع كام مرة الملف اتغيّر، لأن ملف 2MB بيتغيّر كل يوم أخطر من ملف 20MB اتحط مرة.` },
        { lvl: 'صغير', t: R`[[submodule-check.sh]]: الـ CI يرفض مؤشر بايظ`, what: R`سكربت بيتشغّل في الـ CI على كل PR: كل submodule لازم يشاور على commit موجود على سيرفر المكتبة، وداخل في الفرع المتفق عليه. من دروس submodules الثلاثة.`, done: R`بيعدّي في الحالة السليمة ويقول المؤشر متأخر بكام، وبيخرج بـ 1 مع سبب واضح في ٣ حالات: commit متعملوش push، و commit على فرع لسه ما اتدمجش، ورابط غلط.`, sol: R`## الكود

~~~bash submodule-check.sh
#!/bin/sh
# submodule-check.sh: كل مؤشر submodule لازم يكون commit موجود على سيرفر المكتبة، وعلى الـ branch المتفق عليه
set -u
bad=0; tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
cd "$(git rev-parse --show-toplevel)" || exit 2
[ -f .gitmodules ] || { echo "مفيش submodules"; exit 0; }
git submodule --quiet init                                   # بيحوّل الروابط النسبية لكاملة في .git/config

for key in $(git config -f .gitmodules --name-only --get-regexp '\.path$'); do
  name=$__{key#submodule.}; name=$__{name%.path}
  path=$(git config -f .gitmodules "$key")
  url=$(git config "submodule.$name.url")
  branch=$(git config -f .gitmodules "submodule.$name.branch" || echo main)
  sha=$(git ls-files -s -- "$path" | awk '$1 == 160000 { print $2 }')
  short=$(echo "$sha" | cut -c1-7)
  if [ -z "$sha" ]; then echo "✗ $path: مكتوب في .gitmodules ومفيش مؤشر (gitlink) في المشروع"; bad=1; continue; fi

  git init -q --bare "$tmp/$name.git"
  lib() { git --git-dir="$tmp/$name.git" "$@"; }           # من مكانا، عشان رابط نسبي زي ../ui.git يفضل صح
  if ! lib fetch -q "$url" '+refs/heads/*:refs/heads/*' 2> "$tmp/err"; then
    echo "✗ $path: مش عارف أوصل لـ $url"; sed 's/^/    /' "$tmp/err"; bad=1; continue
  fi
  if ! lib cat-file -e "$sha^{commit}" 2> /dev/null; then
    echo "✗ $path: الـ commit $short مش على السيرفر. ادخل المكتبة واعمل push"; bad=1
  elif ! lib merge-base --is-ancestor "$sha" "$branch" 2> /dev/null; then
    echo "✗ $path: الـ commit $short مش جوه $branch (لسه ما اتدمجش؟)"; bad=1
  else
    behind=$(lib rev-list --count "$sha..$branch")
    echo "✓ $path: $short على $branch (وراه $behind commit)"
  fi
done
exit $bad
~~~

## التجربة

~~~text المؤشر سليم
✓ libs/ui: ca019cf على main (وراه 2 commit)
exit=0
~~~

~~~text commit جوه المكتبة من غير push
✗ libs/ui: الـ commit dfc035d مش على السيرفر. ادخل المكتبة واعمل push
exit=1
~~~

~~~text اترفع على فرع feat/modal بس
✗ libs/ui: الـ commit dfc035d مش جوه main (لسه ما اتدمجش؟)
exit=1
~~~

~~~text بعد ما اندمج في main
✓ libs/ui: ead2d5d على main (وراه 0 commit)
exit=0
~~~

~~~text رابط غلط في .gitmodules
✗ libs/ui: مش عارف أوصل لـ ../nope.git
    fatal: '../nope.git' does not appear to be a git repository
    fatal: Could not read from remote repository.
    
    Please make sure you have the correct access rights
    and the repository exists.
exit=1
~~~

## الشرح

- **ليه الفرع كمان مش الوجود بس؟** commit على فرع شخصي موجود النهارده، وبعد ما الفرع يتمسح والسيرفر يعمل gc بيختفي، و clone المشروع بيقع بعد شهرين.
- **[[git ls-files -s]] مش [[git submodule status]]:** الفحص بيشتغل على المؤشر المتسجّل، حتى لو الـ submodule متنزّلش في الـ CI.
- **[[git submodule init]]:** بيحوّل الرابط النسبي ([[../ui.git]]) لرابط كامل، ومش بينزّل حاجة.
- **[[--git-dir]] مش [[-C]]:** أول نسخة كانت بـ [[git -C "$tmp/..." fetch]]، وقالت على مؤشر سليم إنه «مش على السيرفر». [[-C]] بيغيّر المكان الأول، فالرابط النسبي اتحسب من الفولدر المؤقت وراح لمكان تاني. [[--git-dir]] بيغيّر المخزن ويسيبك مكانك.
- **مخزن مؤقت bare:** مش بنلمس فولدر الـ submodule نفسه، فتقدر تشغّله على جهازك وانت شغال.

في GitHub Actions: خطوة [[actions/checkout]] العادية وبعدها [[run: sh submodule-check.sh]]. لو المكتبة private الـ CI محتاج مفتاح بيقرا الريبو التاني، لأن [[GITHUB_TOKEN]] بتاع المشروع بيشوف المشروع بس.` },
        { lvl: 'متوسط', t: R`[[dot.sh]]: إعداداتك (dotfiles) على أي جهاز`, what: R`أداة بتحفظ [[.bashrc]] و [[.config/…]] وغيرهم في ريبو، والملفات مكانها في البيت، والبيت نفسه مش ريبو. فيها init و add و save و clone على جهاز جديد بنسخة احتياطية. من درس «GIT_DIR و GIT_WORK_TREE».`, done: R`تحفظ إعدادات من «جهاز»، وتنزّلها على «جهاز» تاني فيه [[.bashrc]] قديم فيتحفظ في [[.dotfiles-backup]]. و [[git status]] في البيت بيقول مش ريبو. ومفتاح ssh السري مرفوض.`, sol: R`## الكود

~~~bash dot.sh
#!/bin/sh
# dot.sh: ملفات إعداداتك (dotfiles) في مخزن git، من غير ما مجلد البيت يبقى مخزن
#   dot init | clone <url> | add <file…> | save [رسالة] | <أي أمر git>
set -eu
export GIT_DIR="$__{DOT_DIR:-$HOME/.dotfiles}" GIT_WORK_TREE="$HOME"
cmd=$__{1:-status}; [ $# -gt 0 ] && shift

setup() { git config status.showUntrackedFiles no; }          # وإلا status هيعرض البيت كله

case $cmd in
  init)
    [ -e "$GIT_DIR" ] && { echo "موجود قبل كده: $GIT_DIR" >&2; exit 1; }
    git init -q; setup; echo "اتعمل في $GIT_DIR" ;;
  clone)
    [ -e "$GIT_DIR" ] && { echo "موجود قبل كده: $GIT_DIR" >&2; exit 1; }
    (dir=$GIT_DIR; unset GIT_DIR GIT_WORK_TREE; git clone -q --bare "$1" "$dir")
    git config core.bare false; setup
    backup="$HOME/.dotfiles-backup"
    git ls-tree -r -z --name-only HEAD | tr '\0' '\n' | while IFS= read -r f; do
      [ -e "$HOME/$f" ] || continue
      [ "$(git hash-object "$HOME/$f")" = "$(git rev-parse "HEAD:$f")" ] && continue
      mkdir -p "$backup/$(dirname "$f")"; mv "$HOME/$f" "$backup/$f"; echo "نسخة احتياطية: $f"
    done
    git checkout -q -f; echo "اتنقلت $(git ls-tree -r --name-only HEAD | wc -l | tr -d ' ') ملف" ;;
  add)
    for f in "$@"; do
      case $f in
        *.pub) ;;
        *.ssh/id_* | *.pem | *.key | *.env | *credentials | *.netrc)
          echo "رفضت $f: شكله سر، ومكانه مش git" >&2; exit 1 ;;
      esac
    done
    git add -- "$@" ;;
  save)
    git add -u "$HOME"                                          # اللي متابعينه بس، مش البيت كله
    if git diff --cached --quiet; then echo "مفيش جديد"; else git commit -q -m "$__{1:-dotfiles: $(date +%F)}"; git log -1 --oneline --stat; fi ;;
  *) git "$cmd" "$@" ;;
esac
~~~

## التجربة

جرّبه في بيت وهمي الأول: [[HOME]] متغير عادي، فتقدر تغيّره لفولدر في المعمل.

~~~bash
mkdir -p ali laptop && export HOME=$PWD/ali && cd ali
dot() { sh ../dot.sh "$@"; }
~~~

~~~text dot add .bashrc .config/app/settings.ini .ssh/id_ed25519.pub ثم dot save 'my settings'
d602ad6 my settings
 .bashrc                  | 1 +
 .config/app/settings.ini | 1 +
 .ssh/id_ed25519.pub      | 1 +
 3 files changed, 3 insertions(+)
~~~

~~~text dot add .ssh/id_ed25519
رفضت .ssh/id_ed25519: شكله سر، ومكانه مش git
exit=1
~~~

~~~text عدّلت .bashrc: dot status -s ثم dot diff --stat ثم dot save مرتين
 M .bashrc
 .bashrc | 1 +
 1 file changed, 1 insertion(+)
5f0cb7d dotfiles: 2026-12-20
 .bashrc | 1 +
 1 file changed, 1 insertion(+)
مفيش جديد
~~~

~~~text git status في البيت بعد dot push
fatal: not a git repository (or any of the parent directories): .git
~~~

دي الفكرة كلها: [[git]] العادي مش شايف ريبو، و [[dot]] شايفه. لو عملت [[git init]] في البيت بدل كده، أي فولدر مش ريبو جوه البيت كان هيبقى تبع ريبو البيت، و [[git add .]] بالغلط هيلم كل حاجة.

~~~text على الجهاز التاني: dot clone URL ثم ls -A
نسخة احتياطية: .bashrc
اتنقلت 3 ملف
.bashrc
.config
.dotfiles
.dotfiles-backup
.ssh
old laptop
## main
~~~

## الشرح

- **[[GIT_DIR]] و [[GIT_WORK_TREE]]** في أول السكربت: كل أمر git بعدهم بيستخدم المخزن ده والملفات دي، حتى الأوامر اللي بتعدّي من آخر سطر ([[dot log]] و [[dot push]]).
- **[[status.showUntrackedFiles no]]:** من غيره [[dot status]] بيعرض آلاف الملفات بتاعة البيت.
- **[[git add -u]] مش [[-A]]:** بياخد اللي متابعينه بس. [[-A]] هنا يعني البيت كله في الريبو.
- **[[unset]] قبل الـ clone:** [[git clone]] و [[GIT_WORK_TREE]] متظبط بيحط الملفات هناك على طول. شلناهم عشان ننزّل المخزن بس، ونعمل النسخة الاحتياطية قبل ما ملف يتكتب.
- **النسخة الاحتياطية:** بنقارن [[git hash-object]] للملف اللي على الجهاز بالـ hash اللي في الريبو. مختلف؟ بيتنقل الأول.
- **رفض الأسرار** بالاسم: مش حماية كاملة، بس بيمسك الغلطة المشهورة. خلّي الريبو private برضه.

**رفضنا** الـ symlinks (زي [[stow]]): شغالة على لينكس والماك، وعلى ويندوز محتاجة صلاحيات. و [[alias dot='git --git-dir=… --work-tree=…']] سطر واحد وكفاية لو مش عايز الـ clone الآمن ورفض الأسرار.` },
        { lvl: 'متوسط', t: R`قواعد على السيرفر: [[update]] hook باختباراته`, what: R`hook بيتحط على السيرفر ويرفض: force push أو مسح للفروع المحمية، وتغيير tag منشور، ورسالة commit مش على الاتفاق، وملف أكبر من حد. وسكربت بيجرب كل قاعدة على سيرفر وهمي. من درس «update و post-receive».`, done: R`[[sh rules/test.sh]] بيطبع ١١ [[ok]]. ولو عطّلت قاعدة واحدة، الاختبار بتاعها بس هو اللي بيفشل.`, sol: R`## الـ hook

~~~bash rules/update
#!/bin/sh
# hooks/update على السيرفر: بيتنده مرة لكل ref بـ: اسم الـ ref والـ hash القديم والجديد. exit 1 = الـ ref ده مرفوض
ref=$1 old=$2 new=$3
zero=$(git hash-object --stdin < /dev/null | tr '0-9a-f' 0)
get() { git config "rules.$1" || echo "$2"; }
protected=$(get protected "main")
max=$(get maxFileSize 1048576)                                        # 1MB
pattern=$(get message '^(feat|fix|docs|refactor|test|chore|ci|perf|build|style|revert)(\([a-z0-9-]+\))?!?: .+')
bad=0; no() { echo "✗ $*"; bad=1; }

case $ref in
  refs/tags/*)
    [ "$old" = "$zero" ] || no "الـ tag $__{ref#refs/tags/} متنشر قبل كده، ومبيتغيّرش ولا بيتمسح. اعمل رقم جديد"
    exit $bad ;;
  refs/heads/*) branch=$__{ref#refs/heads/} ;;
  *) exit 0 ;;
esac
locked=0; for b in $protected; do [ "$b" = "$branch" ] && locked=1; done

if [ "$new" = "$zero" ]; then                                          # مسح branch
  [ $locked = 1 ] && no "$branch محمي ومبيتمسحش"
  exit $bad
fi
if [ "$old" != "$zero" ] && [ $locked = 1 ] && ! git merge-base --is-ancestor "$old" "$new"; then
  no "force push على $branch ممنوع. هات الجديد: git pull --rebase"
fi

# الجديد على السيرفر بس: اللي مش موجود في أي ref تاني (شغال مع الـ branch الجديد كمان)
for c in $(git rev-list --no-merges "$new" --not --all); do
  subject=$(git log -1 --format=%s "$c")
  printf '%s\n' "$subject" | grep -qE "$pattern" || no "$(git rev-parse --short "$c") رسالته مش على الاتفاق: $subject"
done
big=$(git rev-list --objects "$new" --not --all |
  git cat-file --batch-check='%(objecttype) %(objectsize) %(rest)' |
  awk -v max="$max" '$1 == "blob" && $2 > max { kb = int($2 / 1024); sub(/^[^ ]+ [^ ]+ /, ""); print kb " KB  " $0 }')
[ -n "$big" ] && no "ملفات أكبر من $((max / 1024)) KB: $big"
exit $bad
~~~

## الاختبارات

~~~bash rules/test.sh
#!/bin/sh
# test.sh: بيعمل سيرفر وهمي ويجرب كل قاعدة. بيطبع ok / not ok ويخرج بعدد الفشل
hook=$(cd "$(dirname "$0")" && pwd)/update
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT; cd "$tmp" || exit 1
git init -q --bare server.git; cp "$hook" server.git/hooks/update; chmod +x server.git/hooks/update
git -C server.git config rules.maxFileSize 102400
git init -q -b main work; cd work || exit 1
git config user.name Test; git config user.email test@example.com; git config core.autocrlf false
git remote add origin ../server.git
n=0 fail=0
commit() { echo "$1" >> log.txt; git add -A; git commit -q -m "$1"; }
t() { # t <pass|reject> <الوصف> <أمر…>
  want=$1 name=$2; shift 2; n=$((n + 1)); got=pass; out=$("$@" 2>&1) || got=reject
  if [ $want = $got ]; then echo "ok $n - $name"
  else echo "not ok $n - $name"; echo "$out" | sed 's/^/    /'; fail=$((fail + 1)); fi
}
commit "feat: init"
t pass   "أول push على main"              git push origin main
commit "update stuff"
t reject "رسالة مش على الاتفاق"            git push origin main
git commit -q --amend -m "fix(cart): update stuff"
t pass   "بعد تصليح الرسالة"               git push origin main
git commit -q --amend -m "fix(cart): rewritten"
t reject "force على main"                  git push -f origin main
git reset -q --hard origin/main
git switch -q -c feat/x; commit "feat: x"
t pass   "branch جديد"                     git push origin feat/x
git commit -q --amend -m "feat: x2"
t pass   "force على branch شخصي"           git push -f origin feat/x
t pass   "مسح branch شخصي"                 git push origin :feat/x
t reject "مسح main"                        git push origin :main
git switch -q -c feat/big
awk 'BEGIN { for (i = 0; i < 30000; i++) print i }' > "big file.csv"; commit "feat: big"
git rm -q "big file.csv"; commit "chore: remove big"
t reject "ملف كبير حتى لو اتمسح بعدها"     git push origin feat/big
git switch -q main; git tag v1.0.0
t pass   "tag جديد"                        git push origin v1.0.0
git tag -f v1.0.0 HEAD~1 > /dev/null
t reject "نقل tag متنشر"                   git push -f origin v1.0.0
echo "$((n - fail))/$n نجحوا"; exit $fail
~~~

~~~text sh rules/test.sh
ok 1 - أول push على main
ok 2 - رسالة مش على الاتفاق
ok 3 - بعد تصليح الرسالة
ok 4 - force على main
ok 5 - branch جديد
ok 6 - force على branch شخصي
ok 7 - مسح branch شخصي
ok 8 - مسح main
ok 9 - ملف كبير حتى لو اتمسح بعدها
ok 10 - tag جديد
ok 11 - نقل tag متنشر
11/11 نجحوا
exit=0
~~~

اختبار عمره ما فشل متعرفش إن كان بيختبر حاجة. عطّلنا قاعدة الـ force (حطينا [[:]] مكان [[no]])، وشغّلناه تاني:

~~~text sh rules/test.sh بعد تعطيل قاعدة الـ force
ok 1 - أول push على main
ok 2 - رسالة مش على الاتفاق
ok 3 - بعد تصليح الرسالة
not ok 4 - force على main
    To ../server.git
     + b10b804...37e5880 main -> main (forced update)
~~~

## اللي المبرمج بيشوفه

~~~text git push origin main
remote: ✗ 1aecffd رسالته مش على الاتفاق: stuff        
remote: ✗ 1346513 رسالته مش على الاتفاق: WIP        
remote: ✗ ملفات أكبر من 1024 KB: 1600 KB  data.csv        
remote: error: hook declined to update refs/heads/main        
To ../srv.git
 ! [remote rejected] main -> main (hook declined)
error: failed to push some refs to '../srv.git'
~~~

كل المشاكل مرة واحدة، مش أول مشكلة بس، عشان ميعملش push ثلاث مرات.

## الشرح

- **[[update]] مش [[pre-receive]]:** بيتنده لكل ref لوحده، فلو رفعت ٣ فروع وواحد غلط، الاتنين التانيين بيدخلوا.
- **[[--not --all]]:** «اللي جديد على السيرفر بس». ولما الفرع جديد و [[old]] كله أصفار، [[old..new]] مبتنفعش، ودي بتنفع في الحالتين.
- **الملف الكبير اللي اتمسح في commit بعده:** بنفحص الـ objects الداخلة، مش آخر شكل للملفات. ده الاختبار رقم ٩.
- **[[git config rules.maxFileSize]]:** كل ريبو على السيرفر بحدوده، من غير ما تعدّل السكربت.
- **التركيب:** [[cp rules/update SERVER.git/hooks/update && chmod +x]]. على لينكس من غير [[chmod]] الـ hook بيتجاهل، والـ push بيعدّي ومعاه [[hint]].

على GitHub مفيش server hooks: نفس القواعد بتعملها من rulesets و branch protection، والرسايل والحجم من GitHub Actions.` },
        { lvl: 'كبير', t: R`[[minigit]]: اكتب git بنفسك، و git الحقيقي يقراه`, what: R`أداة Node من غير مكتبات بتعمل init و add و commit و log و status و cat-file و hash-object و ls-files و write-tree، وبتكتب objects و index و refs بنفس صيغة git بالظبط. من درسين «git hash-object» و «git gc».`, done: R`٨ اختبارات بتقارن كل حاجة بـ git الحقيقي: نفس الـ hashes، و [[git fsck --strict]] ساكت، و [[git status]] نضيف على commit انت اللي كاتبه، والاتنين يكمّلوا بعد بعض على نفس الريبو.`, sol: R`## الخطوات

ابنيها بالترتيب ده، وبعد كل خطوة اسأل git:

| الخطوة | اتأكد بـ |
|---|---|
| ١. الـ hash: [[blob SIZE\0]] قبل المحتوى، وبعدين sha1 | [[git hash-object FILE]] بيطلّع نفس الرقم |
| ٢. اكتب الـ object مضغوط zlib في [[.git/objects/ab/cdef…]] | [[git cat-file -p HASH]] بيقراه |
| ٣. الـ index الثنائي | [[git ls-files -s]] بيطبع ملفاتك |
| ٤. الـ trees من الـ index، وكل مجلد tree | [[git write-tree]] نفس الـ hash |
| ٥. الـ commit والـ branch | [[git log]] و [[git fsck --strict]] |

## الكود

~~~js minigit.mjs
#!/usr/bin/env node
// minigit: git صغير بيكتب نفس الملفات اللي git بيكتبها (objects و index و refs)
import { createHash } from 'node:crypto';
import { deflateSync, inflateSync } from 'node:zlib';
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';

const die = (msg) => { throw Object.assign(new Error(msg), { user: true }); };
function findRoot(dir = process.cwd()) {                             // اطلع لفوق لحد .git
  for (;;) {
    if (existsSync(join(dir, '.git'))) return dir;
    const up = dirname(dir); if (up === dir) die('not a git repository'); dir = up;
  }
}
const git = (root, ...p) => join(root, '.git', ...p);
const write = (file, data) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, data); };
const posix = (root, file) => relative(root, file).split(sep).join('/');

// ---------- objects ----------
function hashObject(type, body) {
  const full = Buffer.concat([Buffer.from($__bt$__{type} $__{body.length}\0$__bt), body]);
  return { hash: createHash('sha1').update(full).digest('hex'), full };
}
function writeObject(root, type, body) {
  const { hash, full } = hashObject(type, body), file = git(root, 'objects', hash.slice(0, 2), hash.slice(2));
  if (!existsSync(file)) write(file, deflateSync(full));             // نفس المحتوى = نفس الملف، فمبيتكتبش مرتين
  return hash;
}
function readObject(root, hash) {
  const file = git(root, 'objects', hash.slice(0, 2), hash.slice(2));
  if (!existsSync(file)) die($__btobject $__{hash} not found (packed?)$__bt);
  const full = inflateSync(readFileSync(file)), nul = full.indexOf(0);
  const [type, size] = full.subarray(0, nul).toString().split(' '), body = full.subarray(nul + 1);
  if (body.length !== Number(size)) die($__btobject $__{hash} is corrupt$__bt);
  return { type, body };
}
function parseTree(body) {
  const out = [];
  for (let i = 0; i < body.length;) {
    const sp = body.indexOf(32, i), nul = body.indexOf(0, sp);
    out.push({ mode: body.toString('utf8', i, sp), name: body.toString('utf8', sp + 1, nul), hash: body.toString('hex', nul + 1, nul + 21) });
    i = nul + 21;                                                    // 20 بايت hash خام، مش نص
  }
  return out;
}

// ---------- index (النسخة 2) ----------
const rowSize = (nameLength) => Math.ceil((62 + nameLength + 1) / 8) * 8;  // كل سطر متكمّل لمضاعفات 8
function readIndex(root) {
  const file = git(root, 'index'); if (!existsSync(file)) return [];
  const b = readFileSync(file), out = [];
  if (b.toString('latin1', 0, 4) !== 'DIRC' || b.readUInt32BE(4) !== 2) die('unsupported index');
  for (let n = b.readUInt32BE(8), at = 12; n > 0; n--) {
    const len = b.readUInt16BE(at + 60) & 0xfff;
    out.push({ mode: b.readUInt32BE(at + 24), size: b.readUInt32BE(at + 36), hash: b.toString('hex', at + 40, at + 60), path: b.toString('utf8', at + 62, at + 62 + len) });
    at += rowSize(len);
  }
  return out;
}
function writeIndex(root, entries) {
  entries.sort((a, b) => Buffer.compare(Buffer.from(a.path), Buffer.from(b.path)));
  const head = Buffer.alloc(12); head.write('DIRC'); head.writeUInt32BE(2, 4); head.writeUInt32BE(entries.length, 8);
  const rows = entries.map((e) => {
    const name = Buffer.from(e.path), row = Buffer.alloc(rowSize(name.length));
    row.writeUInt32BE(e.mode, 24); row.writeUInt32BE(e.size, 36); row.write(e.hash, 40, 'hex');
    row.writeUInt16BE(Math.min(name.length, 0xfff), 60); name.copy(row, 62);
    return row;                                                      // أوقات الملف صفر: git هيقارن المحتوى بنفسه
  });
  const body = Buffer.concat([head, ...rows]);
  write(git(root, 'index'), Buffer.concat([body, createHash('sha1').update(body).digest()]));
}

// ---------- refs و commits و trees ----------
const HASH = /^[0-9a-f]{40}$/;
const headRef = (root) => readFileSync(git(root, 'HEAD'), 'utf8').trim().replace(/^ref: /, '');
function head(root) {
  const ref = headRef(root); if (HASH.test(ref)) return ref;         // detached HEAD
  return existsSync(git(root, ref)) ? readFileSync(git(root, ref), 'utf8').trim() : null;
}
function writeTree(root, entries, prefix = '') {
  const rows = [], dirs = new Map();
  for (const e of entries) {
    const rest = e.path.slice(prefix.length), i = rest.indexOf('/');
    if (i < 0) rows.push({ key: rest, name: rest, mode: e.mode.toString(8), hash: e.hash });
    else dirs.set(rest.slice(0, i), [...(dirs.get(rest.slice(0, i)) ?? []), e]);
  }
  for (const [name, list] of dirs) rows.push({ key: name + '/', name, mode: '40000', hash: writeTree(root, list, $__bt$__{prefix}$__{name}/$__bt) });
  rows.sort((a, b) => Buffer.compare(Buffer.from(a.key), Buffer.from(b.key)));   // المجلد بيترتّب كأن اسمه آخره /
  return writeObject(root, 'tree', Buffer.concat(rows.flatMap((r) => [Buffer.from($__bt$__{r.mode} $__{r.name}\0$__bt), Buffer.from(r.hash, 'hex')])));
}
function flatTree(root, hash, prefix = '', out = new Map()) {
  for (const e of parseTree(readObject(root, hash).body))
    if (e.mode === '40000') flatTree(root, e.hash, $__bt$__{prefix}$__{e.name}/$__bt, out); else out.set(prefix + e.name, e.hash);
  return out;
}
function readCommit(root, hash) {
  const text = readObject(root, hash).body.toString(), cut = text.indexOf('\n\n');
  const meta = text.slice(0, cut).split('\n');
  const get = (key) => meta.filter((l) => l.startsWith(key + ' ')).map((l) => l.slice(key.length + 1));
  return { tree: get('tree')[0], parents: get('parent'), message: text.slice(cut + 2).trimEnd() };
}

// ---------- الأوامر ----------
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).filter((d) => d.name !== '.git')
  .flatMap((d) => (d.isDirectory() ? walk(join(dir, d.name)) : d.isFile() ? [join(dir, d.name)] : []));
const me = () => $__bt$__{process.env.GIT_AUTHOR_NAME ?? 'Mini Git'} <$__{process.env.GIT_AUTHOR_EMAIL ?? 'mini@example.com'}> $__{process.env.MINIGIT_TIME ?? Math.floor(Date.now() / 1000)} +0000$__bt;

const commands = {
  init() {
    const root = process.cwd(); if (existsSync(git(root))) die('already a repository');
    for (const d of ['objects', 'refs/heads', 'refs/tags']) mkdirSync(git(root, d), { recursive: true });
    write(git(root, 'HEAD'), 'ref: refs/heads/main\n');
    write(git(root, 'config'), '[core]\n\trepositoryformatversion = 0\n\tbare = false\n\tautocrlf = false\n');
    return 'initialized';
  },
  'hash-object'(...a) {
    const save = a[0] === '-w'; if (save) a.shift();
    const body = readFileSync(a[0]);
    return save ? writeObject(findRoot(), 'blob', body) : hashObject('blob', body).hash;
  },
  'cat-file'(flag, hash) {
    const { type, body } = readObject(findRoot(), hash);
    if (flag === '-t') return type;
    if (flag === '-s') return String(body.length);
    if (type !== 'tree') return body.toString().trimEnd();
    return parseTree(body).map((e) => $__bt$__{e.mode.padStart(6, '0')} $__{e.mode === '40000' ? 'tree' : 'blob'} $__{e.hash}\t$__{e.name}$__bt).join('\n');
  },
  add(...paths) {
    if (!paths.length) die('nothing specified');
    const root = findRoot(), map = new Map(readIndex(root).map((e) => [e.path, e]));
    for (const p of paths) {
      const full = resolve(p), rel = posix(root, full), inside = (k) => rel === '' || k === rel || k.startsWith(rel + '/');
      if (rel.startsWith('..')) die($__bt$__{p} is outside repository$__bt);
      let known = false;
      for (const k of [...map.keys()].filter(inside)) { known = true; if (!existsSync(join(root, k))) map.delete(k); } // اتمسح
      if (!existsSync(full)) { if (!known) die($__bt$__{p} did not match any files$__bt); continue; }
      for (const f of lstatSync(full).isDirectory() ? walk(full) : [full]) {
        const s = lstatSync(f), path = posix(root, f), exec = process.platform !== 'win32' && s.mode & 0o100;
        map.set(path, { path, size: s.size, mode: exec ? 0o100755 : 0o100644, hash: writeObject(root, 'blob', readFileSync(f)) });
      }
    }
    writeIndex(root, [...map.values()]);
  },
  'ls-files': () => readIndex(findRoot()).map((e) => $__bt$__{e.mode.toString(8)} $__{e.hash} 0\t$__{e.path}$__bt).join('\n'),
  'write-tree': () => writeTree(findRoot(), readIndex(findRoot())),
  commit(flag, message) {
    if (flag !== '-m' || !message) die('usage: commit -m <message>');
    const root = findRoot(), parent = head(root), index = readIndex(root), tree = writeTree(root, index);
    if (parent ? readCommit(root, parent).tree === tree : !index.length) die('nothing to commit');
    const lines = [$__bttree $__{tree}$__bt, ...(parent ? [$__btparent $__{parent}$__bt] : []), $__btauthor $__{me()}$__bt, $__btcommitter $__{me()}$__bt, '', message, ''];
    const hash = writeObject(root, 'commit', Buffer.from(lines.join('\n'))), ref = headRef(root);
    write(git(root, HASH.test(ref) ? 'HEAD' : ref), hash + '\n');    // تحريك الـ branch = كتابة 41 حرف
    return $__bt[$__{ref.replace('refs/heads/', '')} $__{hash.slice(0, 7)}] $__{message}$__bt;
  },
  log() {
    const root = findRoot(), out = []; let at = head(root); if (!at) die('no commits yet');
    while (at) { const c = readCommit(root, at); out.push($__bt$__{at.slice(0, 7)} $__{c.message.split('\n')[0]}$__bt); at = c.parents[0]; }
    return out.join('\n');
  },
  status() {
    const root = findRoot(), tip = head(root);
    const old = tip ? flatTree(root, readCommit(root, tip).tree) : new Map();                         // آخر commit
    const index = new Map(readIndex(root).map((e) => [e.path, e.hash]));                              // الـ index
    const disk = new Map(walk(root).map((f) => [posix(root, f), hashObject('blob', readFileSync(f)).hash])); // الملفات
    const rows = [], untracked = [];
    for (const p of [...new Set([...old.keys(), ...index.keys(), ...disk.keys()])].sort()) {
      const x = !index.has(p) ? (old.has(p) ? 'D' : ' ') : !old.has(p) ? 'A' : old.get(p) !== index.get(p) ? 'M' : ' ';
      const y = !index.has(p) ? ' ' : !disk.has(p) ? 'D' : index.get(p) !== disk.get(p) ? 'M' : ' ';
      if (x + y !== '  ') rows.push($__bt$__{x}$__{y} $__{p}$__bt);
      if (!index.has(p) && disk.has(p)) untracked.push($__bt?? $__{p}$__bt);
    }
    return [...rows, ...untracked].join('\n');
  },
};

const [name, ...args] = process.argv.slice(2);
try {
  if (!Object.hasOwn(commands, name ?? '')) die($__btcommands: $__{Object.keys(commands).join(' ')}$__bt);
  const out = commands[name](...args); if (out) console.log(out);
} catch (e) { if (!e.user) throw e; console.error($__btminigit: $__{e.message}$__bt); process.exit(1); }
~~~

~~~js minigit.test.mjs
// node --test : كل اختبار بيسأل git الحقيقي إن كان موافق على اللي minigit كتبه
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const tool = join(dirname(fileURLToPath(import.meta.url)), 'minigit.mjs');
const env = { ...process.env, GIT_AUTHOR_NAME: 'Mona', GIT_AUTHOR_EMAIL: 'mona@example.com', MINIGIT_TIME: '1796112000' };
function repo(t) {
  const dir = mkdtempSync(join(tmpdir(), 'mini-')); t.after(() => rmSync(dir, { recursive: true, force: true, maxRetries: 5 }));
  const run = (cmd, args) => execFileSync(cmd, args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).replace(/\n$/, '');
  const file = (p, text) => { mkdirSync(dirname(join(dir, p)), { recursive: true }); writeFileSync(join(dir, p), text); };
  return { dir, file, mini: (...a) => run(process.execPath, [tool, ...a]), git: (...a) => run('git', ['-c', 'core.quotePath=false', ...a]) };
}
function filled(t) {
  const r = repo(t); r.mini('init');
  r.file('README.md', '# shop\n'); r.file('src/cart.js', 'cart\n'); r.file('src/api/user.js', 'user\n'); r.file('صور/لوجو.svg', '<svg/>\n');
  r.mini('add', '.'); return r;
}

test('الـ hash زي git بالظبط', (t) => {
  const r = repo(t); r.mini('init'); r.file('a.txt', 'hello\n');
  assert.equal(r.mini('hash-object', '-w', 'a.txt'), 'ce013625030ba8dba906f756967f9e9ca394464a');
  assert.equal(r.git('hash-object', 'a.txt'), 'ce013625030ba8dba906f756967f9e9ca394464a');
  assert.equal(r.git('cat-file', '-p', 'ce013625'), 'hello');
});
test('git بيقرا الـ index بتاعنا، والـ tree واحد', (t) => {
  const r = filled(t);
  assert.equal(r.mini('ls-files'), r.git('ls-files', '-s'));
  assert.equal(r.mini('write-tree'), r.git('write-tree'));
});
test('المجلد بيترتّب كأن اسمه آخره /', (t) => {
  const r = repo(t); r.mini('init'); r.file('foo/x', '1'); r.file('foo.txt', '2'); r.file('foo-bar', '3'); r.mini('add', '.');
  assert.equal(r.mini('write-tree'), r.git('write-tree'));
});
test('commits: fsck ساكت والحالة نضيفة', (t) => {
  const r = filled(t); r.mini('commit', '-m', 'feat: init');
  r.file('src/cart.js', 'cart v2\n'); r.mini('add', 'src'); r.mini('commit', '-m', 'fix: cart');
  assert.equal(r.git('fsck', '--strict'), '');
  assert.equal(r.git('status', '--porcelain'), '');
  assert.equal(r.mini('log'), r.git('log', '--format=%h %s', '--abbrev=7'));
  assert.equal(r.git('log', '-1', '--format=%an %ae %at'), 'Mona mona@example.com 1796112000');
});
test('status نفس git status --porcelain', (t) => {
  const r = filled(t); r.mini('commit', '-m', 'feat: init');
  r.file('README.md', 'changed\n'); r.file('new.txt', 'n\n'); r.file('src/cart.js', 'x\n'); r.mini('add', 'src');
  r.file('src/cart.js', 'y\n'); rmSync(join(r.dir, 'src/api/user.js'));
  assert.equal(r.mini('status'), r.git('status', '--porcelain'));
  assert.equal(r.mini('status'), ' M README.md\n D src/api/user.js\nMM src/cart.js\n?? new.txt');
});
test('ملف اتمسح بيوصل للـ commit', (t) => {
  const r = filled(t); r.mini('commit', '-m', 'feat: init');
  rmSync(join(r.dir, 'README.md')); r.mini('add', '.'); r.mini('commit', '-m', 'chore: no readme');
  assert.equal(r.git('show', '--name-status', '--format=', 'HEAD'), 'D\tREADME.md');
});
test('git يكمّل بعدنا، وإحنا نكمّل بعده', (t) => {
  const r = filled(t); r.mini('commit', '-m', 'feat: init');
  r.file('b.txt', 'b\n'); r.git('add', 'b.txt'); r.git('commit', '-q', '-m', 'feat: from git');
  r.file('c.txt', 'c\n'); r.mini('add', 'c.txt'); r.mini('commit', '-m', 'feat: from mini');
  assert.match(r.mini('log'), /^\w{7} feat: from mini\n\w{7} feat: from git\n\w{7} feat: init$/);
  assert.equal(r.git('fsck', '--strict'), '');
});
test('الأخطاء: رسالة و exit 1', (t) => {
  const empty = repo(t); assert.throws(() => empty.mini('log'), /not a git repository/);
  const r = filled(t); r.mini('commit', '-m', 'x');
  assert.throws(() => r.mini('commit', '-m', 'y'), /nothing to commit/);
  assert.throws(() => r.mini('cat-file', '-p', '0'.repeat(40)), /not found/);
  assert.throws(() => r.mini('add', 'nope.txt'), /did not match/);
});
~~~

~~~text node --test
✔ الـ hash زي git بالظبط
✔ git بيقرا الـ index بتاعنا، والـ tree واحد
✔ المجلد بيترتّب كأن اسمه آخره /
✔ commits: fsck ساكت والحالة نضيفة
✔ status نفس git status --porcelain
✔ ملف اتمسح بيوصل للـ commit
✔ git يكمّل بعدنا، وإحنا نكمّل بعده
✔ الأخطاء: رسالة و exit 1
ℹ tests 8
ℹ pass 8
ℹ fail 0
~~~

## شكله وهو شغال

~~~text mini init ثم mini add . ثم mini status ثم mini commit ثم mini log
initialized
A  README.md
A  src/cart.js
[main 0a4096c] feat: init
0a4096c feat: init
~~~

ونفس الفولدر، بس بـ git الحقيقي:

~~~text git log --stat ثم git fsck --strict ثم git status
commit 0a4096c9575e6d792d856cb28c941aaabc9e9874
Author: Mona <mona@example.com>
Date:   Tue Dec 1 08:00:00 2026 +0000

    feat: init

 README.md   | 1 +
 src/cart.js | 1 +
 2 files changed, 2 insertions(+)
On branch main
nothing to commit, working tree clean
~~~

## الحتت اللي بتوقّع

- **الـ hash في الـ tree ٢٠ بايت خام** مش ٤٠ حرف. لو كتبته نص، [[git fsck]] بيقول الـ tree تالف.
- **ترتيب المجلدات:** git بيرتّب المجلد كأن اسمه آخره [[/]]. مع [[foo-bar]] و [[foo.txt]] ومجلد [[foo]] الترتيب العادي بيطلّع hash مختلف. فيه اختبار لوحده للحالة دي.
- **سطر الـ index متكمّل لمضاعفات ٨،** وفيه صفر واحد على الأقل بعد الاسم. وفي آخر الملف sha1 للملف كله.
- **أوقات الملفات في الـ index صفر:** git بيستخدمها عشان ميقراش الملف لو وقته متغيّرش. لما بتبقى صفر بيقرا ويقارن بنفسه، فالنتيجة صح، أبطأ أول مرة بس.
- **[[walk]] مش بيفهم [[.gitignore]]**، والـ packs مش بتتقرا: بعد [[git gc]] هتلاقي [[not found (packed?)]]. دول أحسن حاجتين تزوّدهم. الـ packs أصعب: محتاج تقرا [[.idx]] وتفك الـ deltas، والصيغة في [[git help format-pack]].

اتجرّب على Node 24 في ويندوز و Node 18 في Ubuntu: ٨ من ٨ في الاتنين.` },
        { lvl: 'فكرة', t: R`سيرفر git على HTTP بتوكنات وصلاحيات`, what: R`سيرفر Node صغير قدام [[git http-backend]]: كل مستخدم ليه توكن، وصلاحية قراءة أو كتابة على كل ريبو. ينفع لشركة صغيرة أو معمل تدريس مش عايز GitLab كامل.`, done: R`اللي معاه كتابة بيرفع، واللي معاه قراءة بيرفضه بـ 403، والغريب بياخد 401، وريبو مالكش فيه بيقول «مش موجود» مش «ممنوع». و push حجمه 5MB بيوصل سليم.`, sol: R`## الكود

~~~js git-server.mjs
// git-server.mjs: سيرفر git على HTTP بتوكنات: قراءة وكتابة لكل مستخدم على كل مخزن
//   node git-server.mjs <مجلد المخازن> [port=8080]
//   node git-server.mjs --hash <token>      الـ hash اللي بيتكتب في users.json
// users.json جوه المجلد: { "mona": { "token": "<sha256>", "write": ["shop"], "read": ["*"] } }
import http from 'node:http';
import { spawn } from 'node:child_process';
import { createHash, timingSafeEqual } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const sha = (text) => createHash('sha256').update(text).digest();
if (process.argv[2] === '--hash') { console.log(sha(process.argv[3]).toString('hex')); process.exit(); }

const root = resolve(process.argv[2] ?? '.'), port = Number(process.argv[3] ?? 8080);
const ROUTE = /^\/([\w-]+)\.git\/(info\/refs|git-upload-pack|git-receive-pack)$/; // الطريق الوحيد المسموح، فمفيش ../

function whoIs(req) {
  const [type, value = ''] = (req.headers.authorization ?? '').split(' ');
  if (type !== 'Basic') return null;
  const [name, token = ''] = Buffer.from(value, 'base64').toString().split(/:(.*)/s);
  const all = JSON.parse(readFileSync(join(root, 'users.json'), 'utf8'));           // كل مرة: التعديل من غير restart
  const user = Object.hasOwn(all, name) ? all[name] : null;
  const expected = user ? Buffer.from(user.token, 'hex') : Buffer.alloc(32);
  const same = expected.length === 32 && timingSafeEqual(sha(token), expected);      // مقارنة وقتها ثابت
  return same && user ? { name, ...user } : null;
}
const has = (list = [], repo) => list.includes('*') || list.includes(repo);

http.createServer((req, res) => {
  const { pathname, searchParams, search } = new URL(req.url, 'http://x');
  const started = Date.now();
  const end = (code, text, headers = {}) => { res.writeHead(code, headers); res.end(text + '\n'); };
  let user = null;
  res.on('finish', () => console.log(user?.name ?? '-', req.method, pathname, res.statusCode, $__bt$__{Date.now() - started}ms$__bt));

  const route = ROUTE.exec(pathname);
  if (!route) return end(404, 'not found');
  const [, repo, action] = route;
  const service = action === 'info/refs' ? searchParams.get('service') : action;
  if (!['git-upload-pack', 'git-receive-pack'].includes(service)) return end(403, 'smart http only');

  user = whoIs(req);
  if (!user) return end(401, 'token required', { 'WWW-Authenticate': 'Basic realm="git"' });  // git بيسأل ويعيد لوحده
  const write = service === 'git-receive-pack';
  const canRead = has(user.read, repo) || has(user.write, repo);
  if (!canRead || !existsSync(join(root, $__bt$__{repo}.git$__bt, 'HEAD'))) return end(404, 'not found'); // متقولش «موجود بس ممنوع»
  if (write && !has(user.write, repo)) return end(403, 'read only');

  const cgi = spawn('git', ['http-backend'], {
    env: {
      ...process.env,
      GIT_PROJECT_ROOT: root, GIT_HTTP_EXPORT_ALL: '1',
      REMOTE_USER: user.name,                                  // وجوده بيفتح الـ push، وبيوصل للـ hooks
      REMOTE_ADDR: req.socket.remoteAddress,
      REQUEST_METHOD: req.method, PATH_INFO: pathname, QUERY_STRING: search.slice(1),
      CONTENT_TYPE: req.headers['content-type'] ?? '',
      HTTP_CONTENT_ENCODING: req.headers['content-encoding'] ?? '',
      GIT_PROTOCOL: req.headers['git-protocol'] ?? '',
    },
  });
  cgi.on('error', () => end(500, 'git is not installed'));
  req.pipe(cgi.stdin); cgi.stdin.on('error', () => {});
  cgi.stderr.on('data', (d) => process.stderr.write(d));
  let head = Buffer.alloc(0), open = false;
  cgi.stdout.on('data', (chunk) => {
    if (open) {
      if (!res.write(chunk)) { cgi.stdout.pause(); res.once('drain', () => cgi.stdout.resume()); } // الزائر بطيء: استنى
      return;
    }
    head = Buffer.concat([head, chunk]);
    const at = head.indexOf('\r\n\r\n'); if (at < 0) return;
    const headers = head.subarray(0, at).toString().split('\r\n').map((line) => line.split(/: (.*)/s));
    const status = parseInt(headers.find(([k]) => k === 'Status')?.[1] ?? '200');
    res.writeHead(status, Object.fromEntries(headers.filter(([k]) => k !== 'Status').map(([k, v]) => [k, v])));
    open = true; res.write(head.subarray(at + 4));
  });
  cgi.on('close', () => { if (open) res.end(); else if (!res.headersSent) end(500, 'backend failed'); });
  res.on('close', () => cgi.kill());                           // الزائر قفل: متسيبش process شغال
}).listen(port, '127.0.0.1', () => console.log($__btgit server: http://127.0.0.1:$__{port}/<repo>.git$__bt));
~~~

## التجربة

~~~text node git-server.mjs --hash mona-token-1
1c6a2dac21488e2d7337b22d865fbef705eed61a1b28f8c55b956469eb6ac7e8
~~~

~~~json repos/users.json
{
  "mona": { "token": "1c6a2dac21488e2d7337b22d865fbef705eed61a1b28f8c55b956469eb6ac7e8", "write": ["shop"], "read": ["*"] },
  "ali": { "token": "0899fc979a9c725b5fd9968d7a51ff7c381c4ebc52e35ef945cd1a1f83ceaf98", "read": ["shop"] }
}
~~~

~~~bash
mkdir repos && git init --bare repos/shop.git && git init --bare repos/secret.git
node git-server.mjs repos 8090
~~~

~~~text git push بحساب منى (كتابة)
To http://127.0.0.1:8090/shop.git
 * [new branch]      main -> main
~~~

~~~text git push بحساب علي (قراءة بس)
fatal: unable to access 'http://127.0.0.1:8090/shop.git/': The requested URL returned error: 403
~~~

~~~text علي على ريبو مالوش فيه
fatal: repository 'http://127.0.0.1:8090/secret.git/' not found
~~~

~~~text توكن غلط
fatal: Authentication failed for 'http://127.0.0.1:8090/shop.git/'
~~~

~~~text محاولة قراية users.json، و dumb HTTP
404
404
403
~~~

~~~text ملف 5MB، والـ hook عارف مين اللي رفع
remote: أهلا يا mona        
To http://127.0.0.1:8090/shop.git
   cde8951..47c92fc  main -> main
~~~

## الشرح

- **[[git http-backend]]** هو اللي بيتكلم بروتوكول git. شغلك انت: مين ده، ومسموحله بإيه، ووصّل البايتات.
- **[[REMOTE_USER]]:** وجوده بيخلّي [[http-backend]] يفتح الـ push، وبيوصل للـ hooks، فـ [[post-receive]] قال «أهلا يا mona».
- **الـ regex للمسار:** بيسمح بـ ٣ أشكال بس. أي [[../]] أو ملف تاني في الفولدر بيقع في 404 من غير ما نفكّر فيه.
- **التوكن متخزن hash:** لو حد سرق [[users.json]] مش معاه التوكنات. وللتوكن العشوائي الطويل sha256 كفاية. لكن باسوردات الناس محتاجة scrypt أو argon2.
- **404 مش 403 على ريبو مالكش فيه:** 403 معناها «موجود»، ودي معلومة لوحدها. GitHub بيعمل كده برضه.
- **[[pause]] و [[drain]]:** clone بيطلّع جيجا لزائر نته بطيء. من غيرهم السيرفر بيشيل كل ده في الرام.

قبل ما تطلّعه بره جهازك: HTTPS من nginx أو Caddy قدامه، لأن Basic auth من غير تشفير بيبعت التوكن مكشوف. وفي الأمثلة التوكن في الرابط للتجربة بس: الحقيقي مكانه credential helper، لأن الرابط بيتكتب في [[.git/config]].

اتجرّب على Ubuntu 24.04 (Git 2.43 و Node 18).` },
      ],
      items: [
        {
          cmd: "git submodule update و foreach و status",
          title: "مشروع فيه submodules كل يوم: تنزّل وتسحب وتقرا الحالة من غير ما ترجّع مكتبة لورا",
          learn: R`تنزّل مشروع بالـ submodules بتاعته، وتقرا [[git submodule status]] و [[git diff --submodule]]، وتعرف ليه [[git pull]] لوحده مش كفاية، وتشغّل أمر على كل الـ submodules.`,
          out: R`نسخة من المشروع المكتبة فيها على الـ commit الصح بعد كل pull، و hook بيرفض أي commit بيرجّع مكتبة لورا.`,
          desc: R`المشروع مش بيحفظ ملفات الـ submodule، بيحفظ **رقم commit** منه. فعندك حاجتين لازم يبقوا زي بعض: الرقم المتسجّل في المشروع، والـ commit اللي فولدر المكتبة واقف عليه فعلًا.

كل مشاكل الشغل اليومي مع submodules هي إن الاتنين دول مختلفين وانت مش واخد بالك. [[git submodule status]] بيقارنهم، و [[git submodule update]] بيخلّي الفولدر زي المتسجّل.`,
          example: R`git clone app.git site && cd site
git submodule update --init --recursive
git submodule status
git pull --recurse-submodules
git diff --submodule
git submodule foreach 'git log -1 --oneline'
git ls-files --recurse-submodules`,
          lines: [
            R`clone عادي: المشروع نزل، وفولدر المكتبة موجود بس **فاضي**.`,
            R`[[--init]] بيسجّل الرابط عندك في [[.git/config]]، و [[update]] بينزّل المكتبة ويقف على الـ commit المتسجّل. [[--recursive]] لو المكتبة نفسها جواها submodules.`,
            R`سطر لكل submodule. أول حرف هو الحالة: مسافة تمام، و [[-]] لسه متنزّلش، و [[+]] واقف على commit غير المتسجّل.`,
            R`اسحب المشروع، وحدّث المكتبات للأرقام الجديدة في نفس الأمر.`,
            R`بدل رقمين hash، اعرض أسامي الـ commits اللي بينهم.`,
            R`نفّذ الأمر ده جوه كل submodule.`,
            R`ملفات المشروع ومعاها ملفات المكتبات بمساراتها الكاملة.`,
          ],
          try: R`في المعمل: اعمل clone لـ [[app.git]] من غير recurse، ونزّل المكتبة. وبعدين خلّي زميل ينقل المؤشر، واعمل [[git pull]] عادي، وشوف [[git submodule status]] بيقول إيه قبل وبعد [[git submodule update]].`,
          sol: R`~~~bash
git clone app.git site && cd site
git submodule update --init
git submodule status            # مسافة في الأول: تمام

# زميلك (فولدر app): ينقل المؤشر للجديد ويرفع
( cd ../app && git submodule update --remote && git commit -am "ui: take cards" && git push )

git pull                        # المؤشر بس اللي اتغيّر
git submodule status            # + في الأول: المكتبة لسه على القديم
git submodule update            # دلوقتي بقوا زي بعض
~~~

[[git pull --recurse-submodules]] بيعمل الاتنين. ومع [[git config submodule.recurse true]] بيبقى ده العادي.`,
          teach: R`## المعمل: مكتبة وموقع بيستخدمها

سارة بتكتب مكتبة شكل ([[ui]])، وأحمد عنده موقع ([[app]]) بيستخدمها كـ submodule في [[libs/ui]]. احفظ السكربت ده في [[~/lab/gitdeep]]:

~~~bash subs.sh
#!/bin/sh
# بيعمل ui.git (مكتبة شكل) و app.git (موقع بيستخدمها كـ submodule)، بهاشات ثابتة
set -e
[ -e app.git ] && { echo "المعمل موجود قبل كده: شغّله في فولدر جديد" >&2; exit 1; }
export GIT_ALLOW_PROTOCOL=file GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.autocrlf GIT_CONFIG_VALUE_0=false
who() { # who <الاسم> <الإيميل> <التاريخ>
  export GIT_AUTHOR_NAME="$1" GIT_AUTHOR_EMAIL="$2" GIT_AUTHOR_DATE="$3T10:00:00+0200"
  export GIT_COMMITTER_NAME="$1" GIT_COMMITTER_EMAIL="$2" GIT_COMMITTER_DATE="$3T10:00:00+0200"; }
save() { git add . && git commit -q -m "$1"; }
git init -q --bare -b main ui.git
git init -q --bare -b main app.git

git init -q -b main ui && cd ui && git remote add origin ../ui.git
who Sara sara@example.com 2026-11-01
echo ".btn { padding: 8px }" > button.css
save "feat: button" && git tag -a v1.0.0 -m "v1.0.0"
git push -q -u origin main v1.0.0 && cd ..

git init -q -b main app && cd app && git remote add origin ../app.git
who Ahmed ahmed@example.com 2026-11-02
echo '<link rel="stylesheet" href="libs/ui/button.css">' > index.html
save "init app"
who Ahmed ahmed@example.com 2026-11-03
git submodule --quiet add ../ui.git libs/ui
save "add ui library as submodule"
git push -q -u origin main && cd ..

cd ui
who Sara sara@example.com 2026-11-10
echo ".btn { padding: 12px; border-radius: 8px }" > button.css
save "fix: bigger button"
who Sara sara@example.com 2026-11-12
echo ".card { border: 1px solid #ddd }" > card.css
save "feat: card"
git push -q && cd ..
~~~

~~~bash
export GIT_ALLOW_PROTOCOL=file:http:https:ssh:git
mkdir s1 && cd s1 && sh ../subs.sh
~~~

- السطر الأول للمعمل بس. من غيره git بيقول [[transport 'file' not allowed]]، لأن submodule من مسار على الجهاز كان باب لثغرة أمنية. مع روابط GitHub مش محتاجه.
- [[ui.git]] و [[app.git]] دول «السيرفر»، و [[ui]] و [[app]] نسخ الشغل. التواريخ ثابتة، فالـ hashes هتطلع عندك زي اللي هنا.

~~~text git -C app log --oneline ثم git -C ui log --oneline
45acbc6 add ui library as submodule
3b5ff69 init app
dc53aee feat: card
8fb7321 fix: bigger button
ca019cf feat: button
~~~

المكتبة فيها ٣ commits، والموقع واقف على أولهم ([[v1.0.0]]).

---

## ١. clone والفولدر فاضي

~~~text git submodule status بعد git clone app.git site
-ca019cf793a812c377dac002784156ccdcb4124c libs/ui
~~~

[[ls -A libs/ui]] مطبعش حاجة. والـ [[-]] في أول السطر معناها «لسه متنزّلش». وده اللي متسجّل في المشروع:

~~~text cat .gitmodules ثم git ls-tree HEAD libs/
[submodule "libs/ui"]
	path = libs/ui
	url = ../ui.git
160000 commit ca019cf793a812c377dac002784156ccdcb4124c	libs/ui
~~~

[[160000 commit]]: الصف ده اسمه **gitlink**، رقم commit في ريبو تاني. ملف [[.gitmodules]] فيه المكان والرابط، والرقم نفسه في الـ tree. دول كل حاجة المشروع يعرفها عن المكتبة.

التنزيل خطوتين، وغالبًا بتعملهم في أمر واحد:

~~~text git submodule init ثم git config --get-regexp submodule
Submodule 'libs/ui' (C:/lab/ui.git) registered for path 'libs/ui'
submodule.libs/ui.active true
submodule.libs/ui.url C:/lab/ui.git
~~~

~~~text git submodule update
Cloning into 'C:/lab/site/libs/ui'...
done.
Submodule path 'libs/ui': checked out 'ca019cf793a812c377dac002784156ccdcb4124c'
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[git submodule init]] | ينسخ الرابط من [[.gitmodules]] لـ [[.git/config]] عندك. هنا تقدر تغيّره لنفسك قبل التنزيل |
| [[git submodule update]] | ينزّل، ويقف على الـ commit المتسجّل بالظبط |
| [[git submodule update --init --recursive]] | الاتنين مع بعض، ولحد آخر مستوى. ده اللي تحفظه |
| [[git clone --recurse-submodules]] | clone ومعاه كل ده من الأول |
| [[git clone --recurse-submodules=PATH]] | المكتبات اللي مسارها ماشي مع النمط بس، زي [['libs/*']] |
| [[git submodule update --jobs]] | كام submodule ينزل في نفس الوقت، زي [[--jobs 4]] |

### بص جوه الفولدر

~~~text cat libs/ui/.git ثم ls .git/modules/libs/ui
gitdir: ../../.git/modules/libs/ui
HEAD
config
description
hooks
index
info
...
~~~

[[.git]] بتاع المكتبة **ملف** مش فولدر، بيشاور على المخزن الحقيقي جوه [[.git/modules]] بتاع المشروع. كده تقدر تمسح [[libs/ui]] وترجّعه من غير نت.

~~~text git -C libs/ui status
HEAD detached at ca019cf
nothing to commit, working tree clean
~~~

> [[HEAD detached]] هنا طبيعي: المشروع عايز commit معيّن، مش فرع. بس لو هتعدّل جوه المكتبة لازم تقف على فرع الأول، وده موضوع الدرس الجاي.

---

## ٢. اقرا الحالة

~~~text git submodule status
 ca019cf793a812c377dac002784156ccdcb4124c libs/ui (v1.0.0)
~~~

| أول حرف | معناه | تعمل إيه |
|---|---|---|
| مسافة | الفولدر على نفس الـ commit المتسجّل | ولا حاجة |
| [[-]] | لسه متعملوش init | [[git submodule update --init]] |
| [[+]] | الفولدر على commit **غير** المتسجّل | انت اللي نقلته؟ commit. زميلك؟ [[git submodule update]] |
| [[U]] | conflict على المؤشر | الدرس الجاي |

واللي بين القوسين اسم بيوصف الـ commit من أقرب tag: [[v1.0.0-2-gdc53aee]] يعني بعد [[v1.0.0]] باتنين.

---

## ٣. الفخ: [[git pull]] مش بيحدّث المكتبة

أحمد نقل المؤشر لآخر نسخة من المكتبة ورفع. انت بتسحب عادي:

~~~text git pull
From C:/lab/app
   45acbc6..5ba6e31  main       -> origin/main
Updating 45acbc6..5ba6e31
Fast-forward
 libs/ui | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

[[libs/ui]] اتغيّر فيه سطر واحد: الرقم. طب الملفات؟

~~~text git status
On branch main
Your branch is up to date with 'origin/main'.

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   libs/ui (new commits)

no changes added to commit (use "git add" and/or "git commit -a")
~~~

~~~text git submodule status
+ca019cf793a812c377dac002784156ccdcb4124c libs/ui (v1.0.0)
~~~

[[+]]: المشروع بقى مسجّل [[dc53aee]]، والفولدر لسه على [[ca019cf]]. و git عارض ده كأنه **تعديل انت عملته**. [[git diff]] العادي مش بيوضّح الاتجاه:

~~~text git diff
diff --git a/libs/ui b/libs/ui
index dc53aee..ca019cf 160000
--- a/libs/ui
+++ b/libs/ui
@@ -1 +1 @@
-Subproject commit dc53aee3fa73dba6851d9d2549519cf2b3af30e0
+Subproject commit ca019cf793a812c377dac002784156ccdcb4124c
~~~

[[--submodule]] بيوضّحه:

~~~text git diff --submodule
Submodule libs/ui dc53aee..ca019cf (rewind):
  < feat: card
  < fix: bigger button
~~~

[[(rewind)]] و [[<]] معناهم: **لو عملت commit دلوقتي، هتشيل الـ commits دي من المشروع.** وده بالظبط اللي بيحصل لما حد يكتب [[git add .]] وهو مش واخد باله:

~~~text عدّلت index.html وعملت git add . : git status -s
M  index.html
M  libs/ui
~~~

~~~text git diff --cached --submodule
Submodule libs/ui dc53aee..ca019cf (rewind):
  < feat: card
  < fix: bigger button
~~~

لو طبع [[(commits not present)]] بدل أسامي الـ commits: نسختك من المكتبة لسه معندهاش الـ commit الجديد، غالبًا عشان عملت [[git pull --no-recurse-submodules]]. [[git -C libs/ui fetch]] وبعدها نفس الأمر.

الـ commit بيدخل باسم «feat: title»، والأزرار في الموقع بترجع لشكلها القديم. محدش هيربط الاتنين ببعض.

### الحل

~~~text git submodule update
Submodule path 'libs/ui': checked out 'dc53aee3fa73dba6851d9d2549519cf2b3af30e0'
~~~

~~~text git submodule status ثم git status -s (فاضي)
 dc53aee3fa73dba6851d9d2549519cf2b3af30e0 libs/ui (v1.0.0-2-gdc53aee)
~~~

أو اسحب صح من الأول:

~~~text git pull --recurse-submodules
Fetching submodule libs/ui
Updating 45acbc6..5ba6e31
Fast-forward
 libs/ui | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
Submodule path 'libs/ui': checked out 'dc53aee3fa73dba6851d9d2549519cf2b3af30e0'
~~~

وعشان متفتكرهاش كل مرة:

| الإعداد | بيعمل إيه |
|---|---|
| [[submodule.recurse]] | [[true]] يخلّي [[pull]] و [[switch]] و [[checkout]] و [[restore]] و [[grep]] يشملوا المكتبات من غير خيار. مبيشملش [[clone]] |
| [[fetch.recurseSubmodules]] | [[on-demand]] (العادي): نزّل جديد المكتبة لو المؤشر اتغيّر بس |
| [[submodule.fetchJobs]] | كام مكتبة تنزل مع بعض |

> [[git config --global submodule.recurse true]] أول حاجة تعملها لو شغلك فيه submodules. باقي الفريق محتاج يعملها هو كمان: الإعداد ده مش بيتنقل مع الريبو.

---

## ٤. اعرض الفرق بأسامي الـ commits

| الأمر | بيوري إيه |
|---|---|
| [[git diff --submodule]] أو [[git diff --submodule=log]] | أسامي الـ commits بين الرقمين |
| [[git diff --submodule=diff]] | الكود نفسه اللي اتغيّر جوه المكتبة |
| [[git diff --submodule=short]] | العادي: رقمين hash |
| [[git log -p --submodule]] | نفس الحاجة لتاريخ المشروع |
| [[git submodule summary]] | ملخص الفرق بين المتسجّل والفولدر |

~~~text git log -1 -p --submodule --format='%h %s'
5ba6e31 ui: take cards

Submodule libs/ui ca019cf..dc53aee:
  > feat: card
  > fix: bigger button
~~~

ده اللي المفروض تشوفه في المراجعة: «ui: take cards» جابت commitين، أسماءهم كذا.

| الإعداد | بيعمل إيه |
|---|---|
| [[diff.submodule]] | [[log]] يخلّي [[git diff]] و [[git log -p]] يعرضوا الأسامي من غير خيار |
| [[status.submoduleSummary]] | [[true]] يضيف نفس الملخص في آخر [[git status]] |

~~~text git status بعد git config status.submoduleSummary true
Submodules changed but not updated:

* libs/ui dc53aee...ca019cf (2):
  < feat: card
  < fix: bigger button
~~~

---

## ٥. أمر على كل المكتبات: [[git submodule foreach]]

~~~text git submodule foreach 'git log -1 --oneline'
Entering 'libs/ui'
dc53aee feat: card
~~~

الأمر بيتنفّذ **جوه** فولدر كل submodule، ومعاه متغيرات جاهزة:

| المتغير | فيه إيه |
|---|---|
| [[$name]] | اسم الـ submodule في [[.gitmodules]] |
| [[$sm_path]] | مساره في المشروع |
| [[$sha1]] | الـ commit المتسجّل في المشروع |
| [[$toplevel]] | المسار الكامل للمشروع الكبير |

> حط الأمر بين [['...']] مش [["..."]]. مع الـ double quotes الـ shell بتاعك بيفسّر [[$name]] قبل ما يوصل لـ git، فبيوصل فاضي.

ولو الأمر خرج برقم غير صفر، الـ foreach بيقف:

~~~text git submodule foreach 'grep -l card *.html'
Entering 'libs/ui'
grep: *.html: No such file or directory
fatal: run_command returned non-zero status for libs/ui
.
~~~

[[grep]] خرج بـ 1 عشان ملقاش، مش عشان فيه مشكلة. [[|| true]] في آخر الأمر بتكمّل للي بعده. و [[--quiet]] بيشيل سطر [[Entering]]، و [[--recursive]] بيدخل لكل المستويات.

---

## ٦. ملفات المكتبة مع ملفات المشروع

~~~text git ls-files ثم git ls-files --recurse-submodules
.gitmodules
index.html
libs/ui
--
.gitmodules
index.html
libs/ui/button.css
libs/ui/card.css
~~~

من غير الخيار المكتبة سطر واحد. نفس الفكرة في البحث:

~~~text git grep -n padding (مفيش) ثم git grep -n --recurse-submodules padding
libs/ui/button.css:1:.btn { padding: 12px; border-radius: 8px }
~~~

لو بتدوّر على class ومش لاقيه في المشروع، يمكن مكانه في المكتبة.

---

## ٧. المكتبة «متوسخة» من غير ما تعمل حاجة

أداة build كتبت ملف جوه [[libs/ui]]، وعدّلت واحد:

~~~text git status -s
 m libs/ui
~~~

[[m]] صغيرة: فيه تعديلات **جوه** المكتبة مش متعملها commit هناك. و [[git add libs/ui]] مش هيعمل حاجة، لأن المؤشر متغيّرش:

~~~text git add libs/ui ثم git status -s
 m libs/ui
~~~

| الأمر | بيتجاهل إيه |
|---|---|
| [[git status --ignore-submodules=untracked]] | الملفات الجديدة بس |
| [[git status --ignore-submodules=dirty]] | كل اللي جوه، وبيعرض تغيير المؤشر بس |
| [[git status --ignore-submodules]] أو [[=all]] | كل حاجة، حتى المؤشر لو اتغيّر |

استخدم [[dirty]] لو الـ build بيوسّخها. [[all]] بيخبّي الـ [[+]] كمان، فبترجع لفخ القسم ٣. ولو عايز ترجّع المكتبة نضيفة:

~~~text git submodule update --force ثم git -C libs/ui status -s
Submodule path 'libs/ui': checked out 'dc53aee3fa73dba6851d9d2549519cf2b3af30e0'
?? junk.txt
~~~

[[--force]] رجّع الملف المتعدّل، وساب الجديد ([[??]]). من غير [[--force]]، لو الفولدر أصلًا على الـ commit الصح، [[update]] مبيلمسش تعديلاتك.

## الخلاصة

- بعد أي pull: [[git submodule status]] أول حرف فيه مسافة. غير كده فيه شغل.
- [[+]] بعد pull يعني [[git submodule update]]، مش [[git add]].
- [[submodule.recurse true]] و [[diff.submodule log]] بيشيلوا أغلب المشاكل.
- الـ CI لازم ينزّل المكتبات: [[submodules: recursive]] في [[actions/checkout]].`,
          deep: {
            why: R`الموقع بيشتغل بنسخة معيّنة من المكتبة، مش «آخر حاجة». لو سارة كسرت حاجة النهارده، موقع أحمد مش هيتأثر لحد ما هو يقرر ينقل المؤشر. الثمن إن فيه رقم لازم يتنقل ويتحدّث عند كل واحد.`,
            how: R`كل submodule ريبو كامل بمخزن في [[.git/modules/NAME]]، والمشروع حاطط في الـ tree صف نوعه [[160000]] فيه hash الـ commit. [[submodule update]] بيقرا الرقم من الـ **index** بتاع المشروع، ويعمل [[fetch]] لو مش موجود، وبعدين [[checkout]] ليه. عشان كده بيطلع detached: ده رقم مش فرع، ومفيش اسم يتحرك لما تعمل commit هناك.`,
            when: R`الأوامر دي كل يوم لأي حد في مشروع فيه submodules، حتى لو عمره ما هيعدّل المكتبة. [[foreach]] لما يبقوا أكتر من اتنين. ولو انت بتختار من الأول، قارن بالبدائل في آخر درس submodules.`,
            mistakes: R`**[[git add .]] بعد pull من غير update:** بيرجّع المكتبة لورا في صمت.

**تمسح الفولدر بإيدك [[rm -rf libs/ui]] عشان «يبقى نضيف»:** git بيشوفه submodule اتمسح. [[git submodule update]] بيرجّعه.

**الـ CI بيقع بـ [[file not found]] على ملف في المكتبة** وعندك شغال: الـ clone هناك من غير submodules.

**تشغّل [[npm install]] جوه المكتبة** فبيتغيّر [[package-lock.json]] وتلاقي [[ m ]] في كل status. استخدم [[npm ci]].`,
          },
          ref: [
            { t: "git-submodule", url: "https://git-scm.com/docs/git-submodule" },
            { t: "Pro Git 7.11: Submodules", url: "https://git-scm.com/book/en/v2/Git-Tools-Submodules" },
            { t: "gitsubmodules", url: "https://git-scm.com/docs/gitsubmodules" },
          ],
          pre: ["git/submodule و lfs"],
          practice: [
            { lvl: 'سريع', t: R`زميلك نزّل المشروع وفتحه، والصفحة من غير أي تنسيق. [[ls libs/ui]] مطبعش حاجة. إيه اللي حصل، وإيه الأمر، وإزاي متتكررش مع اللي بعده؟`, done: R`[[git submodule status]] يبدأ بمسافة، و [[libs/ui/button.css]] موجود.`, sol: R`clone من غير submodules: الفولدر موجود وفاضي.

~~~text git submodule status قبل
-ca019cf793a812c377dac002784156ccdcb4124c libs/ui
~~~

~~~bash
git submodule update --init --recursive
~~~

~~~text git submodule status بعد
 ca019cf793a812c377dac002784156ccdcb4124c libs/ui (v1.0.0)
~~~

عشان متتكررش: اكتب في الـ README سطر الـ clone كامل ([[git clone --recurse-submodules URL]])، ومعاه سطر [[git submodule update --init --recursive]] للي نزّله خلاص. واللي بينزّل [[Download ZIP]] من GitHub مش هتنفع معاه خالص: الـ ZIP مفيهوش submodules ولا [[.git]].` },
            { lvl: 'سريع', t: R`من غير ما تجرّب: [[git submodule status]] طبع ٣ سطور، الأول بدايته [[-]] والتاني [[+]] والتالت [[U]]. قول على كل واحد حصل إيه والأمر اللي بعده.`, done: R`٣ أسباب و ٣ أوامر، وفي حالة [[+]] فيه سؤال لازم تسأله قبل الأمر.`, sol: R`- [[-]]: متنزّلش. [[git submodule update --init PATH]].
- [[+]]: الفولدر على commit غير المتسجّل. **اسأل: أنا اللي نقلته؟** لو أيوه (حدّثت المكتبة)، [[git add PATH]] و commit. لو لأ (جاي من pull)، [[git submodule update PATH]]. الأمر الغلط هنا بيضيّع شغل أو بيرجّع المكتبة لورا.
- [[U]]: merge لقى رقمين مختلفين. ده شكله الحقيقي:

~~~text git submodule status في نص merge
U0000000000000000000000000000000000000000 libs/ui
~~~

الأصفار مكان الرقم لأن مفيش رقم واحد متسجّل لسه. [[git ls-files -u]] بيوريك الثلاثة: الأصل وبتاعك وبتاعهم. حله في الدرس الجاي.` },
            { lvl: 'تطبيق', t: R`اطبع جدول فيه سطر لكل submodule: اسمه، ووصف نسخته ([[git describe]])، وعدد الملفات المتغيّرة جواه.`, done: R`سطر زي [[libs/ui  v1.0.0-2-gdc53aee  0 dirty]]، ومن غير سطور [[Entering]].`, sol: R`~~~bash
git submodule foreach --quiet \
  'printf "%s  %s  %s dirty\n" "$name" "$(git describe --tags --always)" "$(git status -s | wc -l | tr -d " ")"'
~~~

~~~text الناتج
libs/ui  v1.0.0-2-gdc53aee  0 dirty
~~~

- الأمر كله بين [['...']]، فـ [[$name]] و [[$(...)]] بيتنفّذوا **جوه** كل submodule.
- [[--always]]: لو المكتبة مفيهاش ولا tag، [[describe]] بيطبع الـ hash القصير بدل ما يفشل ويوقف الـ foreach.
- [[tr -d " "]]: [[wc -l]] على الماك بيحط مسافات قبل الرقم.

ضيف [[--recursive]] لو فيه submodules جوه submodules.` },
            { lvl: 'تطبيق', t: R`صلّح: commit «feat: title» دخل على main من يومين، والأزرار رجعت لشكلها القديم. اثبت إنه السبب، ورجّع المكتبة لمكانها من غير ما تلغي باقي الـ commit.`, done: R`[[git diff --submodule]] بين ما قبل الغلطة ودلوقتي على [[libs/ui]] فاضي، وتعديل [[index.html]] لسه موجود.`, sol: R`**الإثبات:**

~~~text git log --oneline -2 ثم git diff --submodule HEAD~1 HEAD -- libs/ui
94072a8 feat: title
dfe444c ui: take cards
Submodule libs/ui dc53aee..ca019cf (rewind):
  < feat: card
  < fix: bigger button
~~~

[[(rewind)]] في commit اسمه «title»: دي مش نية، دي [[git add .]] بعد pull ناقص.

**الإصلاح:**

~~~bash
git restore --source=HEAD~1 --staged libs/ui   # المؤشر القديم الصح، في الـ index بس
git submodule update                           # الفولدر يمشي وراه
git commit -m 'fix: put ui back on cards'
~~~

~~~text الناتج، وبعده git diff --submodule HEAD~2 HEAD -- libs/ui (فاضي) و git submodule status
Submodule path 'libs/ui': checked out 'dc53aee3fa73dba6851d9d2549519cf2b3af30e0'
M  libs/ui
 dc53aee3fa73dba6851d9d2549519cf2b3af30e0 libs/ui (v1.0.0-2-gdc53aee)
~~~

[[submodule update]] بيقرا الرقم من الـ **index**، عشان كده غيّرنا الـ index الأول.

**رفضنا:** [[git revert]] للـ commit كله، كان هيشيل العنوان الجديد معاه. و [[git submodule update --remote]] كان هيجيب **آخر** نسخة من المكتبة، مش اللي كنا عليها، وده تغيير تاني محدش راجعه.

**متتكررش:** [[submodule.recurse true]] عند الفريق، والتمرين اللي بعده.` },
            { lvl: 'تحدي', t: R`اكتب [[pre-commit]] hook يرفض أي commit بيرجّع submodule لورا، ويقول أنهي واحد وإزاي تصلّحه، ويعدّي أي commit عادي.`, done: R`بيرفض لما تنقل المكتبة لـ [[v1.0.0]]، وبيعدّي commit في [[index.html]] بس، وبيعدّي لو نقلت المكتبة لقدام.`, sol: R`~~~bash .git/hooks/pre-commit
#!/bin/sh
# يمنع commit بيرجّع أي submodule لورا
bad=$(git diff --cached --submodule=log | grep '(rewind)') || exit 0
echo "الـ commit ده بيرجّع مكتبة لورا:" >&2
echo "$bad" >&2
echo "لو مقصود: git commit --no-verify. لو لأ: git submodule update" >&2
exit 1
~~~

~~~text git -C libs/ui checkout v1.0.0 ثم git add libs/ui ثم git commit
الـ commit ده بيرجّع مكتبة لورا:
Submodule libs/ui dc53aee..ca019cf (rewind):
لو مقصود: git commit --no-verify. لو لأ: git submodule update
exit=1
~~~

~~~text رجّعناها، وعملنا commit عادي
Submodule path 'libs/ui': checked out 'dc53aee3fa73dba6851d9d2549519cf2b3af30e0'
exit=0
~~~

- **[[(rewind)]]:** git بنفسه اللي بيقول إن الجديد ورا القديم في نفس الخط. محسبناش حاجة بإيدينا.
- **[[|| exit 0]]:** [[grep]] بيخرج بـ 1 لما ميلاقيش، يعني مفيش مشكلة.
- **لو الفرعين اتفرّعوا** (لا قدام ولا ورا)، git بيكتب [[...]] بين الرقمين من غير [[(rewind)]]، والـ hook بيعدّيه. لو عايز تمنعه كمان، زوّد [[grep -E '\(rewind\)|\.\.\.']].
- **الرجوع لورا ساعات مقصود** (نسخة جديدة كسرت حاجة). عشان كده الرسالة فيها [[--no-verify]].

الـ hook ده على جهازك بس. عشان الفريق كله: [[core.hooksPath]] من درس «git hooks»، أو الفحص اللي في المشروع التاني بتاع الوحدة في الـ CI.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_ALLOW_PROTOCOL=file GIT_CONFIG_COUNT=3 GIT_CONFIG_KEY_0=user.name GIT_CONFIG_VALUE_0=ali GIT_CONFIG_KEY_1=user.email GIT_CONFIG_VALUE_1=ali@example.com GIT_CONFIG_KEY_2=core.autocrlf GIT_CONFIG_VALUE_2=false
git init -q --bare -b main ui.git; git init -q --bare -b main app.git
git init -q -b main ui; cd ui; echo 1 > b.css; git add .; git commit -qm "feat: one"; git push -q ../ui.git main; cd ..
git init -q -b main app; cd app; git remote add origin ../app.git; git submodule --quiet add ../ui.git libs/ui; git commit -qm init; git push -q -u origin main; cd ..
git clone -q app.git site; git -C site submodule status | cut -c1
git -C site submodule --quiet update --init; git -C site submodule status | cut -c1 | sed 's/ /SPACE/'
cd ui; echo 2 > c.css; git add .; git commit -qm "feat: two"; git push -q ../ui.git main; cd ../app
git submodule --quiet update --remote; git commit -qam bump; git push -q; cd ../site
git pull -q; git submodule status | cut -c1
git diff --submodule | grep -c rewind; git diff --submodule | tail -1
git submodule --quiet update; git status -s | wc -l | tr -d ' '
git ls-files --recurse-submodules | tr '\n' ' '; echo
git submodule foreach --quiet 'echo "$name"; false' > out.txt 2>/dev/null; echo "foreach=$?"`, expect: [R`-`, R`SPACE`, R`+`, R`1`, R`  < feat: two`, R`0`, R`.gitmodules libs/ui/b.css libs/ui/c.css`, R`foreach=128`] },
          ],
        },
        {
          cmd: "git submodule update --remote و push --recurse-submodules",
          title: "تطوّر المكتبة من جوه المشروع: فرع، و commit، ورفع الاتنين بالترتيب",
          learn: R`تنقل المكتبة لآخر نسخة، وتعدّل فيها من جوه المشروع من غير ما شغلك يضيع، وترفع المكتبة والمشروع مع بعض، وتحل conflict على المؤشر.`,
          out: R`تعديل في المكتبة وصل لسيرفرها، والمشروع بيشاور عليه، وزميلك سحب الاتنين بأمر واحد من غير [[not our ref]].`,
          desc: R`فولدر الـ submodule ريبو كامل، فتقدر تعدّل وتعمل commit جواه. بس فيه قاعدتين: **قف على فرع الأول**، و **ارفع المكتبة قبل المشروع**.

لو نسيت الأولى، شغلك ممكن يختفي مع أول [[git submodule update]]. لو نسيت التانية، زمايلك مش هيعرفوا يسحبوا المشروع.`,
          example: R`git submodule update --remote
git -C libs/ui switch main
git submodule update --remote --rebase
git commit -am 'ui: navy button'
git push --recurse-submodules=on-demand
git config push.recurseSubmodules check`,
          lines: [
            R`هات آخر commit من سيرفر المكتبة، وقف عليه. المؤشر في المشروع اتغيّر ولسه محتاج commit.`,
            R`قف على فرع جوه المكتبة قبل ما تعدّل فيها.`,
            R`هات الجديد من المكتبة، وحط الـ commits بتاعتك فوقه بدل ما تسيبها.`,
            R`المشروع يسجّل الـ commit الجديد.`,
            R`ارفع المكتبة الأول لو فيها commits مترفعتش، وبعدها المشروع.`,
            R`من دلوقتي [[git push]] العادي يرفض لو المكتبة فيها commit محدش يقدر ينزّله.`,
          ],
          try: R`في المعمل: عدّل [[button.css]] جوه [[app/libs/ui]] على فرع، واعمل commit فيها وفي المشروع، وجرّب [[git push --recurse-submodules=check]] وبعدين [[on-demand]].`,
          sol: R`~~~bash
cd app
git submodule update --remote
git -C libs/ui switch main && git -C libs/ui merge --ff-only origin/main
echo ".btn { color: navy }" >> libs/ui/button.css
git -C libs/ui commit -am "feat: navy button"
git commit -am "ui: navy button"
git push --recurse-submodules=check        # يرفض: المكتبة مترفعتش
git push --recurse-submodules=on-demand    # يرفع الاتنين
~~~

لو عملت [[git push]] عادي الأول، [[on-demand]] بعدها هيقول [[Everything up-to-date]] ومش هيرفع المكتبة. ساعتها: [[git -C libs/ui push]].`,
          teach: R`## المعمل

نفس [[subs.sh]] من الدرس اللي فات، في فولدر جديد:

~~~bash
export GIT_ALLOW_PROTOCOL=file:http:https:ssh:git
cd ~/lab/gitdeep && mkdir s2 && cd s2 && sh ../subs.sh && cd app
~~~

## ١. هات آخر نسخة من المكتبة

[[git submodule update]] بيمشي ورا **المتسجّل في المشروع**. [[--remote]] بيمشي ورا **سيرفر المكتبة**:

~~~text git submodule update --remote
Submodule path 'libs/ui': checked out 'dc53aee3fa73dba6851d9d2549519cf2b3af30e0'
~~~

~~~text git status -s ثم git diff --submodule
 M libs/ui
Submodule libs/ui ca019cf..dc53aee:
  > feat: card
  > fix: bigger button
~~~

[[>]] يعني commits بتزيد، عكس الـ rewind. دلوقتي جرّب الموقع بالنسخة الجديدة، ولو تمام سجّلها:

~~~text git commit -am 'ui: button fix and cards'
[main de0534f] ui: button fix and cards
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

### من أنهي فرع؟

العادي: الفرع الأساسي على سيرفر المكتبة. لو عايز فرع معيّن، اكتبه في [[.gitmodules]] عشان الفريق كله يمشي عليه:

~~~text git submodule set-branch -b next libs/ui ثم cat .gitmodules
[submodule "libs/ui"]
	path = libs/ui
	url = ../ui.git
	branch = next
~~~

~~~text git submodule update --remote والفرع مش موجود هناك
fatal: Unable to find refs/remotes/origin/next revision in submodule path 'libs/ui'
~~~

> [[branch]] هنا بيأثر على [[--remote]] بس. المشروع لسه بيسجّل رقم commit، مش «آخر main».

---

## ٢. الفخ: commit على detached HEAD

بعد أي update المكتبة على detached. عدّلت فيها وعملت commit على طول:

~~~text git status -s ثم git submodule status
 M libs/ui
+73e8b480c3419f0d09eed18575b7636ac20ea059 libs/ui (v1.0.0-3-g73e8b48)
~~~

تمام لحد هنا. وبعدها انت أو سكربت أو الـ IDE عمل [[git submodule update]]:

~~~text git submodule update
Submodule path 'libs/ui': checked out 'dc53aee3fa73dba6851d9d2549519cf2b3af30e0'
~~~

~~~text git -C libs/ui log --oneline --all
dc53aee feat: card
8fb7321 fix: bigger button
ca019cf feat: button
~~~

الـ commit اختفى **من غير أي تحذير**: مكانش عليه فرع، والـ update نقل الـ HEAD. [[git checkout]] العادي كان هيحذّرك، لكن submodule update لأ.

### الإنقاذ: الـ reflog بتاع المكتبة

المكتبة ليها reflog لوحدها، غير بتاع المشروع:

~~~text git -C libs/ui log --oneline -2 ثم git -C libs/ui reflog -4
dc53aee feat: card
8fb7321 fix: bigger button
dc53aee HEAD@{0}: checkout: moving from 73e8b480c3419f0d09eed18575b7636ac20ea059 to dc53aee3fa73dba6851d9d2549519cf2b3af30e0
73e8b48 HEAD@{1}: commit: feat: navy button
dc53aee HEAD@{2}: checkout: moving from ca019cf793a812c377dac002784156ccdcb4124c to dc53aee3fa73dba6851d9d2549519cf2b3af30e0
ca019cf HEAD@{3}: checkout: moving from main to ca019cf793a812c377dac002784156ccdcb4124c
~~~

[[73e8b48]] هو. رجّعه على فرع المرة دي:

~~~text git -C libs/ui switch main ثم git -C libs/ui cherry-pick HEAD@{2}
Switched to branch 'main'
Your branch is up to date with 'origin/main'.
[main 73e8b48] feat: navy button
 Date: Fri Nov 20 10:00:00 2026 +0200
 1 file changed, 1 insertion(+)
~~~

([[HEAD@{2}]] مش [[{1}]]، لأن [[switch]] نفسه زوّد سطر في الـ reflog.)

---

## ٣. ادمج الجديد مع شغلك: [[--merge]] و [[--rebase]]

سارة رفعت «feat: tag» وانت عندك «feat: navy button» على [[main]]:

| الأمر | بيعمل إيه في الـ commits بتاعتك |
|---|---|
| [[git submodule update --remote]] | يسيبها ويقف على بتاع السيرفر (detached) |
| [[git submodule update --remote --merge]] | يدمج بتاع السيرفر جوه فرعك |
| [[git submodule update --remote --rebase]] | يحط بتوعك فوق بتاع السيرفر |

~~~text git submodule update --remote --merge ثم git -C libs/ui log --oneline --graph -5
*   2e4e9ab Merge commit '04582453f381fc347f210597795599c54f04fd19'
|\  
| * 0458245 feat: tag
* | 73e8b48 feat: navy button
|/  
* dc53aee feat: card
* 8fb7321 fix: bigger button
~~~

~~~text git submodule update --remote --rebase ثم نفس الـ log
* 7ffb6a8 feat: navy button
* 0458245 feat: tag
* dc53aee feat: card
* 8fb7321 fix: bigger button
* ca019cf feat: button
~~~

الاتنين لازم تبقى واقف على فرع جوه المكتبة. على detached هيشتغلوا، والنتيجة هتبقى من غير فرع تاني.

عشان متكتبش الخيار كل مرة، سجّله في [[.gitmodules]]: [[git config -f .gitmodules submodule.libs/ui.update rebase]].

---

## ٤. الرفع: المكتبة الأول

عندك commit في المكتبة وcommit في المشروع. لو رفعت المشروع بس:

~~~text git push
To C:/lab/app.git
   45acbc6..2ec1087  main -> main
~~~

ولا كلمة. وبعدها زميلك بيسحب:

~~~text git pull عند الزميل
From C:/lab/app
   45acbc6..2ec1087  main       -> origin/main
Fetching submodule libs/ui
fatal: git upload-pack: not our ref 73e8b480c3419f0d09eed18575b7636ac20ea059
fatal: remote error: upload-pack: not our ref 73e8b480c3419f0d09eed18575b7636ac20ea059
Errors during submodule fetch:
	libs/ui
~~~

[[not our ref]]: سيرفر المكتبة بيقول «الـ commit ده مش عندي». والـ pull كله وقف:

~~~text git log --oneline -1 ثم git status -sb
45acbc6 add ui library as submodule
## main...origin/main [behind 1]
~~~

**التشخيص بالترتيب:** ١) الرسالة فيها اسم الـ submodule، فالمشكلة في المكتبة مش المشروع. ٢) الـ hash اللي في الرسالة موجود على سيرفر المكتبة؟ لأ. ٣) مين آخر واحد غيّر المؤشر؟ [[git log -1 -- libs/ui]]. هو اللي عنده الـ commit.

**الحل عند صاحب الـ commit:**

~~~text git -C libs/ui push
To C:/lab/ui.git
   dc53aee..73e8b48  main -> main
~~~

وبعدها [[git pull --recurse-submodules]] عند الزميل بيعدّي.

### خلّي git يفتكر بدالك

~~~text git push --recurse-submodules=check
The following submodule paths contain changes that can
not be found on any remote:
  libs/ui

Please try

	git push --recurse-submodules=on-demand

or cd to the path and use

	git push

to push them to a remote.

fatal: Aborting.
fatal: the remote end hung up unexpectedly
~~~

~~~text git push --recurse-submodules=on-demand
Pushing submodule 'libs/ui'
To C:/lab/ui.git
   dc53aee..73e8b48  main -> main
To C:/lab/app.git
   45acbc6..2ec1087  main -> main
~~~

| القيمة | بيعمل إيه |
|---|---|
| [[git push --recurse-submodules=check]] | يرفض الرفع لو المؤشر على commit مش على سيرفر المكتبة |
| [[git push --recurse-submodules=on-demand]] | يرفع المكتبة الأول، ولو نجحت يرفع المشروع |
| [[git push --recurse-submodules=only]] | يرفع المكتبات بس |
| [[git push --no-recurse-submodules]] | تجاهل الإعداد المرة دي |

| الإعداد | القيمة اللي ننصح بيها |
|---|---|
| [[push.recurseSubmodules]] | [[check]] للفريق كله. [[on-demand]] لو انت صاحب المكتبة كمان |

> **on-demand مش علاج بأثر رجعي.** لو المشروع اترفع خلاص، هو بيبص على الـ commits اللي لسه هترفعها، وميلاقيش حاجة: [[Everything up-to-date]]. والمكتبة لسه مترفعتش. ارفعها بنفسك.

ليه [[check]] أحسن للفريق؟ لأن المكتبة غالبًا محتاجة PR ومراجعة، ومش كل واحد مسموحله يرفع على main بتاعها.

---

## ٥. conflict على المؤشر

فرعين كل واحد نقل المكتبة لـ commit مختلف:

~~~text git merge app-red
Failed to merge submodule libs/ui
CONFLICT (submodule): Merge conflict in libs/ui
Automatic merge failed; fix conflicts and then commit the result.
~~~

قبل السطور دي git بيطبع شرح طويل للحل. والحالة:

~~~text git status -s ثم git ls-files -u
UU libs/ui
160000 d85cd6a383194fc0d15be373e00af02699f353e7 1	libs/ui
160000 cd507f6ce6c2a82e8a4822b33adcb2e88b8de0ca 2	libs/ui
160000 92ac8d5c0cfce8951906b3a86ea0144cabb7511b 3	libs/ui
~~~

مفيش علامات [[<<<<]] تعدّلها: فيه رقمين، ولازم **commit واحد في المكتبة جواه الاتنين**. فالحل بيحصل جوه المكتبة:

~~~bash
git -C libs/ui merge origin/red     # انت واقف على بتاعك، ادمج بتاعهم
git add libs/ui                     # ده الرقم الجديد
git commit
git -C libs/ui push                 # والـ merge commit ده لازم يترفع
~~~

~~~text git add libs/ui && git commit -m 'merge red and big ui' && git submodule status
[app-big d1797ad] merge red and big ui
 e726d7981504222594075f465c942111cc827949 libs/ui (v1.0.0-8-ge726d79)
~~~

لو واحد من الاتنين قدام التاني في نفس الخط، git بيختار الأحدث لوحده من غير conflict. ولو حد دمجهم قبلك، بيقترح عليك الـ commit:

~~~text git merge app-red والدمج موجود خلاص
Failed to merge submodule libs/ui, but a possible merge resolution exists:     e726d79 merge red

CONFLICT (submodule): Merge conflict in libs/ui
Automatic merge failed; fix conflicts and then commit the result.
~~~

[[git -C libs/ui checkout e726d79]] وبعدها [[git add libs/ui]]، وخلصت.

الشرح في Git 2.43 نفسه، بس من غير كلمة [[hint:]] في أول السطور.

## الخلاصة

- [[update]] يمشي ورا المشروع، و [[update --remote]] يمشي ورا المكتبة.
- [[switch]] لفرع قبل أول تعديل جوه submodule.
- المكتبة تترفع قبل المشروع، و [[push.recurseSubmodules check]] بيضمنها.
- conflict على مؤشر بيتحل بـ merge جوه المكتبة، مش بتعديل ملف.`,
          deep: {
            why: R`ساعات أسرع طريقة تصلّح المكتبة إنك تعدّلها وانت شايف الموقع قدامك. submodule بيسمحلك بكده من غير ما تنشر package وتستنى، بشرط ترفع الاتنين بالترتيب.`,
            how: R`[[push --recurse-submodules]] بيبص على الـ commits اللي هترفعها من المشروع، ويطلّع كل المؤشرات اللي فيها، ويسأل كل مكتبة: الـ commit ده موجود في أي [[refs/remotes/*]] عندك؟ لو لأ يبقى مترفعش. عشان كده لو المشروع مرفوع خلاص، القايمة فاضية ومفيش حاجة تتفحص. والفحص بيعتمد على آخر [[fetch]] جوه المكتبة، مش بيسأل سيرفرها.`,
            when: R`لما تبقى انت أو فريقك أصحاب المكتبة. لو المكتبة بتاعة حد تاني: [[--remote]] بس، وأي تعديل تعمله fork.`,
            mistakes: R`**commit على detached HEAD** وبعده [[submodule update]]: الشغل مبيظهرش. reflog المكتبة، بسرعة.

**تعمل [[on-demand]] بعد ما رفعت المشروع** وتفتكر إنها اتصلّحت.

**تنقل المؤشر في نفس الـ commit مع تغيير تاني:** لو النسخة الجديدة كسرت حاجة، مش هتعرف ترجّعها لوحدها. commit لوحده لكل نقلة.

**[[git submodule update --remote]] في الـ CI:** كل build بنسخة مختلفة من المكتبة، ومحدش يعرف أنهي واحدة اتنشرت.`,
          },
          ref: [
            { t: "git-submodule (update)", url: "https://git-scm.com/docs/git-submodule#Documentation/git-submodule.txt-update--init--remote-N--no-fetch--no-recommend-shallow-f--force--checkout--rebase--merge--referencerepository--ref-formatformat--depthdepth--recursive--jobsn--no-single-branch--filterfilter-spec--path" },
            { t: "git-push (--recurse-submodules)", url: "https://git-scm.com/docs/git-push#Documentation/git-push.txt---recurse-submodulescheckon-demandonlyno" },
            { t: "Pro Git: Working on a Submodule", url: "https://git-scm.com/book/en/v2/Git-Tools-Submodules" },
          ],
          pre: ["git/git submodule update و foreach و status", "git/git reflog"],
          practice: [
            { lvl: 'سريع', t: R`انقل المكتبة في [[app]] لآخر نسخة، وبص على اللي داخل قبل ما تعمل commit، وسجّلها في commit لوحدها.`, done: R`[[git diff --submodule]] عرض الـ commits الجديدة بـ [[>]]، والمؤشر اتنقل في commit مفيهوش ملف تاني.`, sol: R`~~~bash
git submodule update --remote libs/ui
git diff --submodule
git commit -m 'ui: button fix and cards' -- libs/ui
~~~

~~~text git status -s ثم git diff --submodule
 M libs/ui
Submodule libs/ui ca019cf..dc53aee:
  > feat: card
  > fix: bigger button
~~~

[[-- libs/ui]] في الـ commit: حتى لو عندك ملفات تانية في الـ index، مش هتدخل معاه. ولو النسخة الجديدة كسرت حاجة: [[git revert]] للـ commit ده لوحده، وبعده [[git submodule update]].` },
            { lvl: 'سريع', t: R`عملت commit جوه [[libs/ui]] وانت detached، وبعدها [[git submodule update]] وشغلك مش ظاهر. رجّعه على [[main]] بتاع المكتبة.`, done: R`[[git -C libs/ui log --oneline -3]] أول سطر فيه الـ commit بتاعك.`, sol: R`~~~bash
git -C libs/ui reflog -4                       # لقّط الـ hash بعد كلمة commit:
git -C libs/ui switch main
git -C libs/ui cherry-pick 73e8b48
~~~

~~~text git -C libs/ui log --oneline -3
73e8b48 feat: navy button
dc53aee feat: card
8fb7321 fix: bigger button
~~~

لو [[main]] عندك واقف على نفس الأب، الـ hash بيفضل زي ما هو في بعض الحالات (نفس الأب والتاريخ)، وإلا بيتغيّر عادي.

بديل أسرع لو مش عايز تنقله دلوقتي: [[git -C libs/ui branch rescue 73e8b48]]. الفرع بيحميه من الـ gc لحد ما تفضى.` },
            { lvl: 'تطبيق', t: R`اعمل conflict على المؤشر: فرعين في المشروع، كل واحد مسجّل commit مختلف من المكتبة. ادمجهم وحلّه، واثبت إن النتيجة فيها شغل الاتنين.`, done: R`[[git submodule status]] بدايته مسافة، و log المكتبة فيه الـ commitين تحت merge commit واحد.`, sol: R`التجهيز: في المكتبة فرعين [[big]] و [[red]] مرفوعين، وفي المشروع [[app-big]] و [[app-red]] كل واحد مسجّل واحد.

~~~text git switch app-big ثم git merge app-red
Failed to merge submodule libs/ui
CONFLICT (submodule): Merge conflict in libs/ui
Automatic merge failed; fix conflicts and then commit the result.
~~~

~~~text git -C libs/ui merge origin/red -m 'merge red'
Merge made by the 'ort' strategy.
 button.css | 1 +
 1 file changed, 1 insertion(+)
~~~

~~~text git add و git commit ثم git submodule status
[app-big d1797ad] merge red and big ui
 e726d7981504222594075f465c942111cc827949 libs/ui (v1.0.0-8-ge726d79)
~~~

الإثبات: [[git -C libs/ui log --oneline --graph -4]] فيه الفرعين.

لو الـ merge جوه المكتبة نفسه عمل conflict، بتحله هناك عادي بملفات و [[<<<<]]، وبعدين ترجع للمشروع. ومتنساش [[git -C libs/ui push]]: الـ merge commit ده عندك انت بس.

**الغلط المشهور:** [[git checkout --ours libs/ui]] أو [[git add libs/ui]] على طول. الـ conflict بيختفي، والمشروع بيبقى بشغل واحد منهم بس.` },
            { lvl: 'تطبيق', t: R`صلّح: بتعمل [[git pull]] والرد [[fatal: remote error: upload-pack: not our ref 73e8b48…]]. المدير محتاج التحديث دلوقتي، والزميل اللي عمل المؤشر مش بيرد. اعمل إيه؟`, done: R`كود المشروع الجديد عندك، والمكتبة على نسخة شغالة، وعارف مين يرفع إيه.`, sol: R`~~~bash
git pull --no-recurse-submodules     # كود المشروع بس
git log -1 --format='%an %ar %s' -- libs/ui     # مين نقل المؤشر
~~~

~~~text git pull --no-recurse-submodules
Updating 45acbc6..2ec1087
Fast-forward
 libs/ui | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

المكتبة مش هتتحدّث مهما عملت، لأن الـ commit مش موجود غير على جهازه:

~~~text git submodule update
fatal: git upload-pack: not our ref 73e8b480c3419f0d09eed18575b7636ac20ea059
fatal: remote error: upload-pack: not our ref 73e8b480c3419f0d09eed18575b7636ac20ea059
fatal: Fetched in submodule path 'libs/ui', but it did not contain 73e8b480c3419f0d09eed18575b7636ac20ea059. Direct fetching of that commit failed.
~~~

فخليها على آخر نسخة كانت شغالة (هي واقفة عليها أصلًا)، واشتغل. ومتعملش [[git add .]]، لأن [[libs/ui]] هيظهر متعدّل ولو دخل هيرجّع المؤشر.

لو لازم المشروع يتنشر دلوقتي: انقل المؤشر لـ commit موجود على السيرفر ([[git submodule update --remote]])، جرّب، واعمل commit صريح اسمه كده.

الحل الأصلي عنده: [[git -C libs/ui push]]. وبعدها حط [[push.recurseSubmodules check]] عند الفريق، والفحص في الـ CI (مشروع [[submodule-check.sh]]).` },
            { lvl: 'تحدي', t: R`اكتب [[bump.sh PATH]]: ينقل submodule لآخر **إصدار** (tag) مش آخر commit، ويعمل commit رسالته فيها أسامي اللي دخل. يرفض لو المكتبة فيها شغل، ولو أصلًا على آخر إصدار يقول كده.`, done: R`في المكتبة [[v1.1.0]] وبعده commit «wip». السكربت بيقف على [[v1.1.0]]، والرسالة فيها «feat: nav» ومفيهاش «wip».`, sol: R`~~~bash bump.sh
#!/bin/sh
# bump.sh <مسار الـ submodule>: انقله لآخر إصدار (tag)، واعمل commit فيه الجديد كله
set -eu
sub=$1
[ -z "$(git -C "$sub" status --porcelain)" ] || { echo "$sub فيه شغل متحفظش" >&2; exit 1; }
git -C "$sub" fetch -q --tags origin
new=$(git -C "$sub" tag -l 'v*' --sort=-v:refname | head -n 1)
old=$(git rev-parse "HEAD:$sub")                          # اللي المشروع مسجّله دلوقتي
[ "$(git -C "$sub" rev-parse "$new^{commit}")" != "$old" ] || { echo "$sub على آخر إصدار: $new"; exit 0; }
git -C "$sub" merge-base --is-ancestor "$old" "$new" || { echo "$new مش قدام الحالي، راجعه بإيدك" >&2; exit 1; }
git -C "$sub" checkout -q "$new"
git commit -q -m "chore: $sub $new" -m "$(git -C "$sub" log --format='- %s' "$old..$new")" -- "$sub"
git log -1 --oneline
~~~

~~~text sh bump.sh libs/ui ثم git log -1 --format=%B ثم git submodule status
fe875c2 chore: libs/ui v1.1.0
chore: libs/ui v1.1.0

- feat: nav

 35b08d8a8f924fea1293e985a5ef408ed3a0ab84 libs/ui (v1.1.0)
~~~

~~~text تاني مرة
libs/ui على آخر إصدار: v1.1.0
~~~

- **[[--sort=-v:refname]]:** ترتيب إصدارات، فـ [[v1.10.0]] بعد [[v1.9.0]]. الترتيب الأبجدي كان هيعكسهم.
- **[[HEAD:libs/ui]]:** الـ commit المتسجّل في المشروع، مش اللي الفولدر واقف عليه.
- **[[merge-base --is-ancestor]]:** لو المشروع على فرع خاص من المكتبة، آخر إصدار ممكن يشيل شغل. بيقف ويقولك.
- **tags مش آخر commit:** الـ tag معناه إن صاحب المكتبة قال «دي تتاخد». آخر main ممكن يكون في نص شغل.

Dependabot بيعمل نفس الفكرة لوحده على GitHub ([[package-ecosystem: gitsubmodule]])، بس بياخد آخر commit في الفرع.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_ALLOW_PROTOCOL=file GIT_CONFIG_COUNT=3 GIT_CONFIG_KEY_0=user.name GIT_CONFIG_VALUE_0=ali GIT_CONFIG_KEY_1=user.email GIT_CONFIG_VALUE_1=ali@example.com GIT_CONFIG_KEY_2=core.autocrlf GIT_CONFIG_VALUE_2=false
git init -q --bare -b main ui.git; git init -q --bare -b main app.git
git init -q -b main ui; cd ui; echo 1 > b.css; git add .; git commit -qm one; git push -q ../ui.git main; cd ..
git init -q -b main app; cd app; git remote add origin ../app.git; git submodule --quiet add ../ui.git ui; git commit -qm init; git push -q -u origin main; cd ..
git clone -q --recurse-submodules app.git mate 2>/dev/null; cd app
git -C ui switch -q main; echo 2 >> ui/b.css; git -C ui commit -qam two; git commit -qam bump
git push -q --recurse-submodules=check > /dev/null 2>&1; echo "check=$?"
git push -q --no-recurse-submodules; echo "push=$?"
git -C ../mate pull -q > /dev/null 2>&1; echo "mate=$?"
git push --recurse-submodules=on-demand 2>&1 | tail -1
git -C ui push -q; git -C ../mate pull -q --recurse-submodules > /dev/null 2>&1; echo "mate2=$?"; cat ../mate/ui/b.css | tail -1
git -C ../mate/ui commit -q --allow-empty -m lost; git -C ../mate submodule --quiet update; git -C ../mate/ui log --all --oneline | grep -c lost
git -C ../mate/ui reflog | grep -c 'commit: lost'`, expect: [R`check=128`, R`push=0`, R`mate=1`, R`Everything up-to-date`, R`mate2=0`, R`2`, R`0`, R`1`] },
          ],
        },
        {
          cmd: "git submodule sync و deinit و إعدادات .gitmodules",
          title: "لما الـ submodule يتنقل أو يتشال: الرابط، والفروع، والمسح الكامل، والرجوع لملفات عادية",
          learn: R`تغيّر رابط submodule عند الفريق كله، وتشيله من غير بواقي، وتتنقّل بين فرع فيه submodule وفرع من غيره، وتعرف كل إعداد في [[.gitmodules]]، وتقرر submodule ولا package.`,
          out: R`submodule اتنقل لرابط جديد وزميلك لحقه بـ [[git submodule sync]]، وواحد اتشال من المشروع ومن [[.git/modules]] ومن [[.git/config]].`,
          desc: R`معلومات الـ submodule متوزعة على ٤ أماكن: [[.gitmodules]] (للفريق)، و [[.git/config]] (عندك)، و [[.git/modules/NAME]] (المخزن)، والـ gitlink في الـ tree (الرقم). أغلب المشاكل الغريبة سببها إن واحد من الأربعة قديم.

[[sync]] بينقل الرابط من الأول للتاني، و [[deinit]] بيمسح التاني والملفات، و [[git rm]] بيمسح الأول والرابع. والمخزن بيفضل لحد ما تمسحه بنفسك.`,
          example: R`git submodule set-url libs/ui ../design.git
git submodule sync --recursive
git submodule deinit libs/ui
git rm libs/ui
rm -rf .git/modules/libs/ui
git config --remove-section submodule.libs/ui
git config submodule.recurse true`,
          lines: [
            R`غيّر الرابط في [[.gitmodules]] وعندك في خطوة. اللي بعده: commit للملف.`,
            R`عند الزميل بعد ما يسحب: انقل الرابط الجديد من [[.gitmodules]] للإعدادات بتاعته.`,
            R`فضّي الفولدر وشيل التسجيل عندك انت بس. المشروع نفسه متغيّرش.`,
            R`شيله من المشروع: الـ gitlink والقسم بتاعه في [[.gitmodules]]. محتاج commit.`,
            R`امسح المخزن اللي اتساب، عشان لو ضفته تاني ميشتكيش.`,
            R`وامسح القسم بتاعه من [[.git/config]]. لو عملت [[deinit]] الأول هيبقى اتمسح خلاص.`,
            R`خلّي [[switch]] و [[checkout]] يمشوا المكتبات مع الفرع.`,
          ],
          try: R`انقل [[ui.git]] لاسم [[design.git]]، وغيّر الرابط في مشروعك وارفعه، وعند نسخة تانية اسحب وشوف [[git submodule update --remote]] بيقع ليه، وصلّحه.`,
          sol: R`~~~bash
mv ui.git design.git
cd app && git submodule set-url libs/ui ../design.git
git commit -am "ui: new address" && git push

cd ../mona && git pull                  # .gitmodules الجديد وصل
git submodule update --remote           # يقع: لسه بيسأل القديم
git submodule sync
git submodule update --remote
~~~

الـ update بيستخدم [[.git/config]] مش [[.gitmodules]]. ده مقصود: عشان تقدر تحط رابط خاص بيك من غير ما تغيّره للفريق.`,
          teach: R`## ١. الرابط اتغيّر

المكتبة اتنقلت من [[ui.git]] لـ [[design.git]]. أول حد هيحدّث:

~~~text git submodule update --remote
fatal: 'C:/lab/ui.git' does not appear to be a git repository
fatal: Could not read from remote repository.

Please make sure you have the correct access rights
and the repository exists.
fatal: Unable to fetch in submodule path 'libs/ui'
~~~

عند اللي هيغيّر الرابط للكل:

~~~text git submodule set-url libs/ui ../design.git ثم cat .gitmodules
Synchronizing submodule url for 'libs/ui'
[submodule "libs/ui"]
	path = libs/ui
	url = ../design.git
~~~

commit و push. عند باقي الفريق [[git pull]] بيجيب [[.gitmodules]] الجديد، **وبرضه نفس الـ error**، لأن git بيقرا الرابط من [[.git/config]] اللي اتكتب وقت الـ [[init]]. ينقله:

~~~text git submodule sync
Synchronizing submodule url for 'libs/ui'
~~~

~~~text git submodule update --remote
Submodule path 'libs/ui': checked out 'dc53aee3fa73dba6851d9d2549519cf2b3af30e0'
~~~

### الرابط النسبي

[[../ui.git]] معناه «جنب المشروع على نفس السيرفر». اللي نازل بـ ssh بيجيب المكتبة بـ ssh، واللي بـ https بـ https، والـ fork بيدوّر على fork المكتبة. ميزة لو الاتنين في نفس المنظمة، وعيب لو حد عمل fork للمشروع من غير المكتبة.

### رابط خاص بيك

عايز تشتغل بـ fork بتاعك من المكتبة من غير ما تغيّر للفريق: [[git config submodule.libs/ui.url URL]] وبعدها [[git submodule update]]. وخلّي بالك:

~~~text بعد git submodule sync رابطك الخاص راح
C:/lab/design.git
~~~

---

## ٢. تنقّل بين الفروع

فرع [[before]] قبل ما المكتبة تتضاف. [[git switch before]] عادي:

~~~text ls -A ثم git status -s بعد git switch before
.git
index.html
libs
?? libs/
~~~

الفولدر فضل مكانه كملفات مش متتبّعة، ومعاه [[warning: unable to rmdir 'libs/ui': Directory not empty]]. مع الخيار:

~~~text git checkout --recurse-submodules before ثم ls -A
Switched to branch 'before'
.git
index.html
~~~

[[git checkout --recurse-submodules]] و [[git switch --recurse-submodules]] نفس الحاجة، و [[submodule.recurse true]] بيخليها العادي. وفي الرجوع بيرجّع المكتبة على الـ commit الصح.

### فولدر كان عادي وبقى submodule

[[icons/]] كان ملفات في المشروع، ونقلته لريبو لوحده. أول محاولة:

~~~text git submodule add ../icons.git icons
fatal: 'icons' already exists in the index
~~~

git مش هيحط submodule فوق ملفات متتبّعة. شيلها من الـ index والديسك الأول:

~~~text git rm -rq icons && git submodule add ../icons.git icons ثم git status -s
Cloning into 'C:/lab/k3/icons'...
done.
A  .gitmodules
A  icons
D  icons/a.svg
~~~

والمشكلة الحقيقية بعدها: الفروع القديمة لسه فيها [[icons/a.svg]] ملف عادي:

~~~text git switch old
error: The following untracked working tree files would be overwritten by checkout:
	icons/a.svg
Please move or remove them before you switch branches.
Aborting
~~~

و [[--recurse-submodules]] مش بيحلها (جرّبناه: نفس الرسالة). فضّي الـ submodule الأول:

~~~text git submodule deinit -f icons ثم git switch old ثم ls icons
Cleared directory 'icons'
Submodule 'icons' (../icons.git) unregistered for path 'icons'
Switched to branch 'old'
a.svg
~~~

~~~text والرجوع: git switch main ثم git submodule update --init
Submodule path 'icons': checked out '01538db428fbe5138330f8b4183256370ca09dec'
 01538db428fbe5138330f8b4183256370ca09dec icons (heads/main)
~~~

عشان كده حوّل الفولدر في وقت مفيش فيه فروع كتير مفتوحة، وخلّي الفروع المفتوحة تعمل rebase بعدها.

---

## ٣. وقّفه عندك، أو شيله من المشروع

**عندك بس** (مشروع فيه ١٠ مكتبات وانت محتاج ٢):

~~~text git submodule deinit libs/ui
Cleared directory 'libs/ui'
Submodule 'libs/ui' (../design.git) unregistered for path 'libs/ui'
~~~

الفولدر فضي والمخزن موجود، فـ [[git submodule update --init libs/ui]] بيرجّعه من غير نت. لو جوه شغل مش محفوظ بيرفض:

~~~text git submodule deinit libs/ui وفيه تعديلات
error: the following file has local modifications:
    libs/ui
(use --cached to keep the file, or -f to force removal)
fatal: Submodule work tree 'libs/ui' contains local modifications; use '-f' to discard them
~~~

[[-f]] بيمسح التعديلات دي، و [[--all]] لكل المكتبات.

**من المشروع كله:**

~~~text git rm libs/ui ثم git status -s ثم ls .git/modules/libs
rm 'libs/ui'
M  .gitmodules
D  libs/ui
ui
~~~

[[git rm]] شال الـ gitlink وقسم [[.gitmodules]]. بس [[ui]] لسه في [[.git/modules]]. لو ضفتها تاني بعد شهر:

~~~text git submodule add ../design.git libs/ui
fatal: A git directory for 'libs/ui' is found locally with remote(s):
  origin	C:/lab/mona/../design.git
If you want to reuse this local git directory instead of cloning again from
  C:/lab/mona/../design.git
use the '--force' option. If the local git directory is not the correct repo
or you are unsure what this means choose another name with the '--name' option.
~~~

المسح الكامل:

~~~bash
git submodule deinit -f libs/ui
git rm libs/ui
rm -rf .git/modules/libs/ui
git commit -m "remove ui submodule"
~~~

> [[rm -rf .git/modules/NAME]] بيمسح تاريخ المكتبة اللي عندك، ومعاه أي commit جواها مترفعش. اتأكد الأول بـ [[git -C libs/ui log --branches --not --remotes]]: لو طبع حاجة، ارفعها.

---

## ٤. ريبو جوه ريبو بالغلط

عملت [[git clone]] جوه مشروعك، وبعدها [[git add .]]:

~~~text git add nested
warning: adding embedded git repository: nested
hint: You've added another git repository inside your current repository.
hint: Clones of the outer repository will not contain the contents of
hint: the embedded repository and will not know how to obtain it.
hint: If you meant to add a submodule, use:
hint:
hint: 	git submodule add <url> nested
hint:
~~~

اتضاف gitlink من غير سطر في [[.gitmodules]]. عند أي حد هينزّل المشروع: فولدر فاضي، و [[git submodule update]] مبيعرفش يجيبه منين. الحل واحد من اتنين:

- كنت عايز submodule: [[git rm --cached nested]] وبعدها [[git submodule add URL nested]].
- كنت عايز الملفات بس: [[git rm --cached nested]]، وامسح [[nested/.git]]، وبعدها [[git add nested]].

---

## ٥. كل إعدادات submodule

| الإعداد | فين | بيعمل إيه |
|---|---|---|
| [[submodule.<name>.path]] | [[.gitmodules]] | مكانه في المشروع |
| [[submodule.<name>.url]] | الاتنين | الرابط. اللي في [[.git/config]] هو اللي بيتنفّذ |
| [[submodule.<name>.branch]] | [[.gitmodules]] | الفرع اللي [[--remote]] بيمشي وراه. [[.]] يعني نفس اسم فرع المشروع |
| [[submodule.<name>.update]] | الاتنين | [[checkout]] (العادي) أو [[rebase]] أو [[merge]] أو [[none]] (متلمسهوش) |
| [[submodule.<name>.ignore]] | الاتنين | [[none]] أو [[untracked]] أو [[dirty]] أو [[all]]: إيه اللي ميظهرش في status |
| [[submodule.<name>.fetchRecurseSubmodules]] | الاتنين | [[false]]: متنزّلش جديده مع كل fetch |
| [[submodule.<name>.shallow]] | [[.gitmodules]] | [[true]]: آخر commit بس من غير تاريخ |
| [[submodule.<name>.active]] | [[.git/config]] | [[false]]: كأنه مش موجود عندك |
| [[submodule.active]] | [[.git/config]] | نمط مسارات: اللي ماشي معاه بس يشتغل |
| [[submodule.recurse]] | [[.git/config]] | الأوامر تشمل المكتبات من غير خيار |
| [[submodule.fetchJobs]] | [[.git/config]] | كام واحدة تنزل مع بعض |

تكتب في ملف الفريق بـ [[git config -f .gitmodules submodule.icons.ignore dirty]].

مشروع فيه ٢٠ مكتبة وانت محتاج فولدر [[libs]] بس:

~~~text git config submodule.active 'libs/*' ثم git submodule update --init ثم git submodule status
-01538db428fbe5138330f8b4183256370ca09dec icons
~~~

[[icons]] اتساب ([[-]]) حتى مع [[--init]]، لأن النمط مش شامله.

---

## ٦. submodule ولا حاجة تانية؟

| الحل | ينفع لما | الثمن |
|---|---|---|
| package ([[npm]] و [[pip]]…) | اللغة ليها package manager، والمكتبة بتتنشر بإصدارات | خطوة نشر. التعديل والتجربة أبطأ |
| monorepo (workspaces) | نفس الفريق، والتغيير بيلمس الاتنين مع بعض | الريبو بيكبر، والـ CI لازم يبقى ذكي |
| submodule | كود من ريبو تاني لازم يتثبّت على commit، ومفيش package (C، themes، ملفات اختبار، مواصفات مشتركة) | كل واحد في الفريق لازم يفهم الدروس دي |
| subtree | عايز الملفات عندك عادي، وتسحب التحديثات كل فترة | التاريخ بيكبر، والرفع للأصل أصعب. شرحه في «git read-tree --prefix» |
| نسخ الملفات (vendor) | نسخة واحدة عمرها ما هتتحدّث | محدش هيعرف جت منين، إلا لو كتبت |

في مشاريع Node و React الإجابة غالبًا package أو workspaces. لو لقيت نفسك بتعدّل المكتبة والمشروع مع بعض كل يوم، يبقى هما ريبو واحد.

## الخلاصة

- الرابط اتغيّر: [[set-url]] عند واحد، و [[sync]] عند الباقي.
- [[deinit]] عندك، و [[git rm]] للكل، و [[.git/modules]] بإيدك.
- [[fatal: A git directory for ... is found locally]] يعني بواقي submodule قديم.`,
          deep: {
            why: R`الـ submodules بتعيش سنين، وفي السنين دي الروابط بتتغيّر والمكتبات بتتشال. الأوامر دي بتستخدمها مرتين في السنة، وكل مرة حد بيمسح الريبو كله وينزّله تاني عشان مش عارفها.`,
            how: R`[[init]] بيعمل نسخة من [[url]] و [[update]] في [[.git/config]]، ومن ساعتها [[.gitmodules]] مش بيتقرا للرابط. السبب أمني وعملي مع بعض: لو كل pull يقدر يغيّر انت بتنزّل منين من غير علمك، commit واحد خبيث كان هيحوّلك لسيرفر تاني. [[sync]] هو موافقتك إنك تنقل الرابط الجديد عندك، بعد ما تبص عليه.`,
            when: R`[[sync]] لما الرابط يتغيّر، و [[deinit]] لما متكونش محتاج مكتبة عندك أو قبل ما ترجع لفرع قديم كان الفولدر فيه ملفات، والمسح الكامل لما المشروع يستغنى عنها.`,
            mistakes: R`**تعدّل [[.gitmodules]] بإيدك وتستنى إن حاجة تحصل:** لازم [[sync]].

**تمسح الفولدر و [[.gitmodules]] وتنسى [[git rm]]:** الـ gitlink لسه في الـ tree، و [[git submodule]] بيقول [[no submodule mapping found in .gitmodules]].

**رابط [[https]] فيه توكن في [[.gitmodules]]:** الملف ده بيتعمله commit، فالتوكن اتنشر. الرابط من غير توكن، والتوكن في الـ credential helper.

**تنقله بـ [[mv]]:** استخدم [[git mv]]، بيعدّل [[.gitmodules]] والروابط الداخلية معاه.`,
          },
          ref: [
            { t: "git-submodule (sync, deinit, set-url)", url: "https://git-scm.com/docs/git-submodule" },
            { t: "gitmodules: كل الخانات", url: "https://git-scm.com/docs/gitmodules" },
            { t: "Pro Git: Issues with Submodules", url: "https://git-scm.com/book/en/v2/Git-Tools-Submodules" },
          ],
          pre: ["git/git submodule update و foreach و status"],
          practice: [
            { lvl: 'سريع', t: R`سحبت المشروع، و [[git submodule update --remote]] بيقول [[does not appear to be a git repository]] على رابط قديم. [[cat .gitmodules]] فيه الرابط الجديد صح. إيه الأمر؟`, done: R`[[git config submodule.libs/ui.url]] بيطبع الرابط الجديد، والـ update بيعدّي.`, sol: R`~~~bash
git submodule sync --recursive
git submodule update --remote
~~~

~~~text git submodule sync
Synchronizing submodule url for 'libs/ui'
~~~

[[.gitmodules]] للفريق، و [[.git/config]] ليك انت وهو اللي بيتنفّذ. [[sync]] بينسخ من الأول للتاني. لو كنت حاطط رابط خاص بيك (fork)، هيتمسح، فاحفظه قبلها.` },
            { lvl: 'سريع', t: R`اعمل الغلطة: [[git init nested]] جوه مشروعك فيه commit، و [[git add nested]]. وبعدها صلّحها بحيث ملفات [[nested]] تبقى ملفات عادية في المشروع.`, done: R`[[git ls-files nested]] بيطبع ملفات، مش سطر واحد اسمه [[nested]].`, sol: R`~~~bash
git rm -q --cached nested       # شيل الـ gitlink من الـ index، الملفات مكانها
rm -rf nested/.git              # كده مبقاش ريبو
git add nested
git ls-files nested
~~~

مسح [[nested/.git]] بيمسح تاريخه كله. لو التاريخ مهم: سيبه، واعمله submodule، أو ادمجه بـ subtree.

لو نسيت خطوة [[rm -rf nested/.git]]، الـ [[git add]] التانية هترجّع نفس التحذير. ولو محدش عمل commit لسه، [[git reset nested]] زي [[git rm --cached]].` },
            { lvl: 'تطبيق', t: R`انقل مكتبة من [[libs/ui]] لـ [[vendor-ui]] من غير ما تتنزّل تاني، وبعدها قرر إن الفريق زهق: حوّلها لملفات عادية في المشروع بنفس محتواها الحالي.`, done: R`في الأول [[.gitmodules]] فيه المسار الجديد، وفي الآخر [[git submodule status]] فاضي و [[git ls-files vendor-ui]] فيه الملفات.`, sol: R`**النقل:**

~~~text git mv libs/ui vendor-ui ثم cat .gitmodules ثم git status -s ثم cat vendor-ui/.git
[submodule "libs/ui"]
	path = vendor-ui
	url = ../ui.git
M  .gitmodules
R  libs/ui -> vendor-ui
gitdir: ../.git/modules/libs/ui
 35b08d8a8f924fea1293e985a5ef408ed3a0ab84 vendor-ui (v1.1.0)
~~~

الاسم فضل [[libs/ui]] والمسار بس اتغيّر. الاسم مفتاح داخلي، سيبه.

**ملفات عادية:**

~~~bash
git rm -q --cached vendor-ui                              # شيل المؤشر
git config -f .gitmodules --remove-section submodule.libs/ui
rm vendor-ui/.git                                         # ملف بيشاور على المخزن
rm -rf .git/modules/libs/ui
git config --remove-section submodule.libs/ui
git add .gitmodules vendor-ui
git rm -q -f .gitmodules                                  # بقى فاضي
git commit -m 'chore: vendor ui as plain files'
~~~

~~~text git submodule status (فاضي) ثم git ls-files
index.html
vendor-ui/button.css
vendor-ui/card.css
vendor-ui/nav.css
~~~

اكتب في رسالة الـ commit الرابط والـ hash اللي جت منه، لأن بعد سنة حد هيسأل «دي أنهي نسخة؟». ولو هترجع تسحب تحديثات، subtree أحسن من النسخ.` },
            { lvl: 'تطبيق', t: R`صلّح: حوّلت [[icons/]] لـ submodule على main، ودلوقتي [[git switch old]] (فرع قديم) بيقول [[untracked working tree files would be overwritten]]. روح للفرع القديم وارجع، من غير [[rm -rf]] بالتخمين ومن غير [[-f]] على الـ switch.`, done: R`على [[old]]: [[icons/a.svg]] موجود و status نضيف. وبعد الرجوع: [[git submodule status]] بدايته مسافة.`, sol: R`**السبب:** الفرع القديم عايز يكتب [[icons/a.svg]]، والمكان ده فيه ملف بنفس الاسم تبع المكتبة، والمشروع مش متتبّعه.

~~~text git switch old
error: The following untracked working tree files would be overwritten by checkout:
	icons/a.svg
Please move or remove them before you switch branches.
Aborting
~~~

**الحل:** فضّي الـ submodule الأول. التاريخ محفوظ في [[.git/modules]]:

~~~text git submodule deinit -f icons ثم git switch old ثم ls icons
Cleared directory 'icons'
Submodule 'icons' (../icons.git) unregistered for path 'icons'
Switched to branch 'old'
a.svg
~~~

~~~bash
git switch main
git submodule update --init       # يرجّعه من المخزن المحلي
~~~

[[-f]] بتاعة [[deinit]] بتمسح تعديلات جوه المكتبة. شيلها الأول، ولو اشتكى يبقى فيه شغل يستاهل يتحفظ.

**رفضنا** [[git switch -f old]]: بتكتب فوق الملفات، وبتسيب [[.git]] بتاع المكتبة جوه فولدر المشروع بيتتبّع ملفاته، فالحالة بعدها بتبقى ملخبطة.` },
            { lvl: 'تحدي', t: R`مشروع C فيه ١٢ submodule. اكتب القرار: [[.gitmodules]] مظبوط لـ ٣ حالات: مكتبة ضخمة محدش محتاج تاريخها، ومكتبة الـ build بيوسّخها كل مرة، ومكتبة اختيارية محدش ينزّلها غير اللي محتاجها. وبعدها اعمل خطوة CI تنزّل اللي تحت [[libs/]] بس.`, done: R`[[.gitmodules]] فيه ٣ إعدادات مختلفة، وبعد خطوة الـ CI المكتبة الاختيارية أول حرف في سطرها [[-]].`, sol: R`~~~bash
git config -f .gitmodules submodule.libs/engine.shallow true
git config -f .gitmodules submodule.libs/codegen.ignore dirty
git config -f .gitmodules submodule.extra/samples.update none
git add .gitmodules && git commit -m "submodules: shallow engine, quiet codegen, optional samples"
~~~

- **[[shallow true]]:** اللي هينزّل هياخد commit واحد. بيشتغل على روابط [[https]] و [[ssh]]، ومع مسار على الجهاز بيتجاهل ويقول [[--depth is ignored in local clones]].
- **[[ignore dirty]]:** [[git status]] مبيزعجش حد، ولسه بيوري تغيير المؤشر. مش [[all]].
- **[[update none]]:** [[git submodule update --init]] بيعدّي عليها ومينزّلهاش. اللي محتاجها: [[git submodule update --init --checkout extra/samples]].

الـ CI:

~~~bash
git config submodule.active 'libs/*'
git submodule update --init --jobs 4
git submodule status
~~~

نفس الفكرة على المعمل، والـ submodule خارج النمط:

~~~text git submodule status
-01538db428fbe5138330f8b4183256370ca09dec icons
~~~

ليه مش [[actions/checkout]] بـ [[submodules: true]]؟ بينزّل كل اللي [[.gitmodules]] بيقول عليه. لو الفرق دقيقة في كل build، الثلاث سطور دول يستاهلوا.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_ALLOW_PROTOCOL=file GIT_CONFIG_COUNT=3 GIT_CONFIG_KEY_0=user.name GIT_CONFIG_VALUE_0=ali GIT_CONFIG_KEY_1=user.email GIT_CONFIG_VALUE_1=ali@example.com GIT_CONFIG_KEY_2=core.autocrlf GIT_CONFIG_VALUE_2=false
git init -q --bare -b main ui.git; git init -q -b main w; cd w; echo 1 > a; git add .; git commit -qm one; git push -q ../ui.git main; cd ..
git init -q -b main app; cd app; git commit -q --allow-empty -m zero; git branch before; git submodule --quiet add "$(cd .. && pwd)/ui.git" libs/ui; git commit -qm sub
mv ../ui.git ../design.git; git submodule update --remote > /dev/null 2>&1; echo "moved=$?"
git config -f .gitmodules submodule.libs/ui.url "$(cd .. && pwd)/design.git"; git submodule --quiet sync; git submodule --quiet update --remote; echo "sync=$?"; git commit -qam url
git switch -q --recurse-submodules before; LC_ALL=C ls -A | tr '\n' ' '; echo; git switch -q --recurse-submodules main; LC_ALL=C ls libs/ui
git submodule --quiet deinit libs/ui; LC_ALL=C ls -A libs/ui | wc -l | tr -d ' '; git submodule status | cut -c1
git rm -q libs/ui; git commit -qm gone; LC_ALL=C ls .git/modules/libs
git submodule add "$(cd .. && pwd)/design.git" libs/ui 2>&1 | grep -c "is found locally"
rm -rf .git/modules/libs/ui; git submodule --quiet add "$(cd .. && pwd)/design.git" libs/ui; echo "readd=$?"`, expect: [R`moved=128`, R`sync=0`, R`.git`, R`a`, R`0`, R`-`, R`ui`, R`1`, R`readd=0`] },
          ],
        },
        {
          cmd: "git hash-object و write-tree و commit-tree",
          title: "commit كامل بإيدك: blob و index و tree و commit و ref، من غير git add ولا git commit",
          learn: R`تبني commit بالأوامر الداخلية (plumbing) خطوة خطوة، وتقرا أي object بـ [[cat-file]]، وتحرّك فرع بـ [[update-ref]] من غير ما تدوس على شغل حد، وتستخدم ده في سكربت حقيقي.`,
          out: R`commit عملته من غير [[git commit]] وشايفه في [[git log]]، وسكربت بينشر مجلد [[dist]] على فرع [[gh-pages]] وانت لسه على [[main]].`,
          desc: R`[[git add]] و [[git commit]] أوامر مريحة (porcelain) فوق أوامر أصغر (plumbing)، وكل أمر صغير بيعمل حاجة واحدة: خزّن محتوى، سجّله في الـ index، حوّل الـ index لـ tree، لفّه في commit، حرّك الاسم.

لما تشغّلهم بإيدك مرة، كلام زي «detached» و «unreachable» بيبقى واضح. وكمان بيفتحلك حاجات [[git commit]] مبيعرفش يعملها، زي commit على فرع انت مش واقف عليه.`,
          example: R`printf 'hello\n' | git hash-object -w --stdin
git update-index --add --cacheinfo 100644,ce013625030ba8dba906f756967f9e9ca394464a,hello.txt
git write-tree
git commit-tree fe774e6 -m 'first by hand'
git update-ref refs/heads/main 830e08c
git cat-file -p HEAD
git ls-tree -r HEAD`,
          lines: [
            R`احسب اسم المحتوى ده (الـ hash)، و [[-w]] يخزّنه في [[.git/objects]] كـ blob.`,
            R`سجّل في الـ index: الملف [[hello.txt]] صلاحياته [[100644]] ومحتواه الـ blob ده. الملف مش لازم يكون موجود على الديسك.`,
            R`حوّل الـ index الحالي لـ tree واطبع الـ hash بتاعه.`,
            R`اعمل commit بيشاور على الـ tree ده. مفيش فرع اتحرّك لسه.`,
            R`خلّي [[main]] يشاور على الـ commit. دي اللحظة اللي الـ commit «ظهر» فيها.`,
            R`اطبع محتوى الـ object: [[-p]] يعني اعرضه حسب نوعه.`,
            R`كل ملفات الـ commit بصلاحياتها والـ blobs بتاعتها.`,
          ],
          try: R`في ريبو فاضي، اعمل commit فيه ملفين من غير [[git add]] ولا [[git commit]]. وبعدها اعمل commit تاني فوقه بـ [[-p]]، واتأكد بـ [[git log]] و [[git fsck]].`,
          sol: R`~~~bash
git init -q hand && cd hand
a=$(echo one | git hash-object -w --stdin)
b=$(echo two | git hash-object -w --stdin)
git update-index --add --cacheinfo 100644,$a,a.txt
git update-index --add --cacheinfo 100644,$b,docs/b.txt
first=$(git commit-tree $(git write-tree) -m "first")
git update-ref refs/heads/main $first

c=$(echo three | git hash-object -w --stdin)
git update-index --cacheinfo 100644,$c,a.txt
second=$(git commit-tree $(git write-tree) -p $first -m "second")
git update-ref refs/heads/main $second $first
git log --oneline --stat && git fsck
git restore .                      # الملفات تظهر على الديسك
~~~

[[docs/b.txt]] عمل مجلد لوحده: الـ index قايمة مسارات، و [[write-tree]] هو اللي بيبني الـ trees.`,
          teach: R`## الخريطة

| الخطوة | الأمر الداخلي | اللي بيعمله في اليوم العادي |
|---|---|---|
| خزّن محتوى الملف كـ blob | [[git hash-object -w]] | [[git add]] |
| سجّل الـ blob ده في الـ index باسمه | [[git update-index]] | [[git add]] |
| حوّل الـ index كله لـ tree | [[git write-tree]] | [[git commit]] |
| tree + رسالة + أب = commit | [[git commit-tree]] | [[git commit]] |
| حرّك الفرع للـ commit الجديد | [[git update-ref]] | [[git commit]] و [[reset]] و [[merge]] |

درس «جوه .git/» عمل ده على السريع. هنا هنعمله بكل تفاصيله، وهنستخدمه في حاجة مفيدة.

~~~bash
git init hand && cd hand
~~~

---

## ١. المحتوى: [[hash-object]] و [[cat-file]]

~~~text printf 'hello\n' | git hash-object --stdin
ce013625030ba8dba906f756967f9e9ca394464a
~~~

أي حد في الدنيا يكتب [[hello]] وسطر جديد هيطلعله نفس الرقم. من غير [[-w]] ده حساب بس، ومفيش حاجة اتخزنت:

~~~text printf 'hello\n' | git hash-object -w --stdin ثم find .git/objects -type f
.git/objects/ce/013625030ba8dba906f756967f9e9ca394464a
~~~

أول حرفين اسم المجلد، والباقي اسم الملف.

~~~text git cat-file -t ce01362 ثم -s ثم -p
blob
6
hello
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[git hash-object --stdin]] | يقرا المحتوى من الأمر اللي قبله بدل ملف |
| [[git hash-object -w]] | يكتب الـ object كمان، مش يحسب بس |
| [[git hash-object --stdin-paths]] | ياخد قايمة ملفات من stdin: أسرع بكتير من أمر لكل ملف |
| [[git hash-object --no-filters]] | متطبّقش تحويل السطور ولا filters |
| [[git cat-file -t]] | نوع الـ object: blob أو tree أو commit أو tag |
| [[git cat-file -s]] | حجمه بالبايت قبل الضغط |
| [[git cat-file -p]] | محتواه بشكل يتقرا |
| [[git cat-file -e]] | موجود ولا لأ: رقم الخروج بس، من غير طباعة |

### الـ hash بعد التحويل

~~~text ملف فيه CRLF: git hash-object عادي، وبعدها مع autocrlf=input، وبعدها --no-filters
ef0493b275aa2080237f676d2ef6559246f56636
ce013625030ba8dba906f756967f9e9ca394464a
ef0493b275aa2080237f676d2ef6559246f56636
~~~

التاني طلع [[ce01362]]، نفس بتاع [[hello]] بـ LF: git حوّل السطور قبل الحساب. ده بيفسّر ليه نفس الملف ممكن يطلع hash مختلف على جهازين.

---

## ٢. الـ index: [[update-index]]

~~~text git update-index --add --cacheinfo 100644,ce01…,hello.txt ثم git status -s
AD hello.txt
~~~

[[A]] في الـ index، و [[D]] على الديسك: الملف متسجّل ومش موجود عندك. الـ index والديسك حاجتين منفصلتين فعلًا.

| الأمر | بيعمل إيه |
|---|---|
| [[git update-index --add]] | اقبل ملف لسه مش في الـ index. من غيرها بيرفض الجديد |
| [[git update-index --cacheinfo MODE,HASH,PATH]] | سجّل blob بالـ hash من غير ملف على الديسك |
| [[git update-index --chmod=+x]] | خلّي الملف قابل للتشغيل. ده حل [[Permission denied]] من ويندوز |
| [[git update-index --remove]] | شيله من الـ index لو اتمسح من الديسك |
| [[git ls-files -s]] | اطبع الـ index: الصلاحيات والـ hash والمسار |

~~~text ضفنا run.sh بـ --chmod=+x: git ls-files -s
100644 ce013625030ba8dba906f756967f9e9ca394464a 0	hello.txt
100755 f5bdd214e01603ecd6c83be9f66d88579c588ec6 0	run.sh
~~~

الصلاحيات أنواع قليلة: [[100644]] ملف، و [[100755]] ملف بيتشغّل، و [[120000]] symlink، و [[160000]] submodule، و [[040000]] مجلد (في الـ tree بس). git مش بيحفظ غير كده، فـ [[chmod 600]] مش هيتنقل لحد.

---

## ٣. الـ tree والـ commit

~~~text git write-tree ثم git cat-file -p عليه
100644 blob ce013625030ba8dba906f756967f9e9ca394464a	hello.txt
100755 blob f5bdd214e01603ecd6c83be9f66d88579c588ec6	run.sh
~~~

[[write-tree]] بيطبع hash واحد: [[fe774e6…]]. ده شكل المشروع كله في اللحظة دي.

~~~text git commit-tree fe774e6 -m 'first by hand'
830e08ce96929fa678805899dc3d550c35c7742e
~~~

الـ commit اتخزن. طب [[git log]]؟

~~~text git log --oneline
fatal: your current branch 'main' does not have any commits yet
~~~

مفيش اسم بيشاور عليه، فهو **unreachable**: موجود في المخزن ومحدش شايفه. زي أي commit ضاع بـ [[reset --hard]] بالظبط. بس بالـ hash بيتقرا:

~~~text git cat-file -p 830e08c
tree fe774e6da48bafa3781b35ca45726c0cc17e50a9
author Ahmed <ahmed@example.com> 1796112000 +0200
committer Ahmed <ahmed@example.com> 1796112000 +0200

first by hand
~~~

ده الـ commit كله. سطور نص: الـ tree، والأب لو فيه، والكاتب، واللي عمله، وسطر فاضي، والرسالة. الـ hash متحسوب من النص ده، فتغيير ثانية في الوقت بيغيّره. (الهاشات هنا بتاريخ ثابت، عندك هتطلع مختلفة من أول الـ commit.)

| الأمر | بيعمل إيه |
|---|---|
| [[git commit-tree -p]] | الأب. كررها مرتين لـ merge commit، ومن غيرها commit من غير أب |
| [[git commit-tree -m]] | الرسالة. من غيرها بيقراها من stdin |

---

## ٤. الاسم: [[update-ref]] و [[symbolic-ref]]

~~~text git update-ref refs/heads/main 830e08c… ثم git log --oneline
830e08c first by hand
~~~

الـ commit التاني بنفس الطريقة، ومعاه الأب. وهنا [[update-ref]] بياخد **القيمة القديمة** كمان:

~~~text git update-ref -m 'by hand' refs/heads/main NEW OLD ثم git log --graph ثم git reflog show main
* 00a6cc5 second by hand
* 830e08c first by hand
00a6cc5 main@{0}: by hand
830e08c main@{1}: 
~~~

القيمة القديمة معناها: «حرّكه بس لو لسه واقف هنا». لو حد حرّكه في النص:

~~~text git update-ref refs/heads/main NEW OLD والـ OLD مبقاش صح
fatal: update_ref failed for ref 'refs/heads/main': cannot lock ref 'refs/heads/main': is at 00a6cc56cba4d36b86d6fde2eddfd12c1a203765 but expected 830e08ce96929fa678805899dc3d550c35c7742e
~~~

الفكرة دي اسمها **compare-and-swap**، وهي نفسها اللي [[git push]] و [[--force-with-lease]] بيعتمدوا عليها. أي سكربت بيستخدم [[update-ref]] من غير القديمة ممكن يمسح شغل حد.

| الأمر | بيعمل إيه |
|---|---|
| [[git update-ref REF NEW OLD]] | يحرّك الـ ref لو قيمته القديمة هي OLD |
| [[git update-ref -d]] | يمسح الـ ref نفسه. الـ commits بتفضل لحد الـ [[gc]] |
| [[git update-ref --stdin]] | كذا تغيير مرة واحدة: كلهم ينجحوا أو ولا واحد |
| [[git symbolic-ref HEAD]] | HEAD بيشاور على أنهي فرع |
| [[git symbolic-ref HEAD refs/heads/NAME]] | غيّر ده، من غير ما تلمس ملف |
| [[git symbolic-ref --short]] | الاسم القصير: [[main]] بدل [[refs/heads/main]] |

~~~text git symbolic-ref HEAD refs/heads/empty ثم git status ثم git log
On branch empty

No commits yet
fatal: your current branch 'empty' does not have any commits yet
~~~

ده اللي [[git switch --orphan]] بيعمله من جوه. ولو HEAD واقف على commit مش فرع:

~~~text git checkout --detach ثم git symbolic-ref HEAD ثم symbolic-ref -q وطباعة رقم الخروج
fatal: ref HEAD is not a symbolic ref
rc=1
~~~

[[-q]] ورقم الخروج: دي الطريقة الصح لسكربت يعرف هو detached ولا لأ.

> متكتبش في [[.git/refs/heads/main]] بإيدك بـ [[echo]]. الـ ref ممكن يكون في [[packed-refs]]، أو الريبو بيستخدم reftable ومفيش ملف أصلًا. [[update-ref]] بيعرف.

---

## ٥. اقرا من المخزن من غير checkout

~~~text git ls-tree -r -l HEAD ثم git ls-tree --name-only HEAD
100644 blob 13ab7f7412573d479aa8b41ce1e29a9f9f2a62d5      12	hello.txt
100755 blob f5bdd214e01603ecd6c83be9f66d88579c588ec6       4	run.sh
hello.txt
run.sh
~~~

| الأمر | بيطبع إيه |
|---|---|
| [[git ls-tree -r]] | ادخل المجلدات كلها |
| [[git ls-tree --name-only]] | المسارات بس، سطر لكل ملف، من غير الصلاحيات والـ hash |
| [[git ls-tree -l]] | يزوّد عمود الحجم بالبايت لكل ملف |
| [[git show-ref]] | كل الـ refs والـ hash بتاع كل واحد |
| [[git rev-list --all]] | hash كل commit يوصله أي ref |
| [[git rev-list --reverse]] | من القديم للجديد |
| [[git rev-list --pretty='%h %s']] | زي [[git log]]، بس بسطر [[commit HASH]] قبل كل واحد |
| [[git rev-list --objects]] | الـ commits ومعاهم كل tree و blob باسمه |
| [[git diff-tree --stdin]] | ياخد قايمة commits ويطلّع الملفات اللي كل واحد غيّرها |
| [[git diff-tree -r --name-status]] | ملفات commit واحد، ونوع التغيير |

~~~text git log --format=%H | git diff-tree --stdin --name-only -r --root
00a6cc56cba4d36b86d6fde2eddfd12c1a203765
hello.txt
830e08ce96929fa678805899dc3d550c35c7742e
hello.txt
run.sh
~~~

سطر الـ hash وتحته ملفاته. ده أسرع من [[git show]] في loop على ألف commit. ومع [[git log]] نفسه، [[git log --no-patch]] أو [[-s]] بتشيل الـ diff لو فيه خيار بيطبعه:

~~~text git log -1 -s --format=%s ثم git log -1 --no-patch --format=%h
second by hand
00a6cc5
~~~

### دفعة واحدة: [[--batch]]

~~~text git cat-file --batch-all-objects --batch-check
00a6cc56cba4d36b86d6fde2eddfd12c1a203765 commit 213
13ab7f7412573d479aa8b41ce1e29a9f9f2a62d5 blob 12
2dd9482a192dc26890f7bdeceb33a2e98f397df6 tree 71
830e08ce96929fa678805899dc3d550c35c7742e commit 164
ce013625030ba8dba906f756967f9e9ca394464a blob 6
f5bdd214e01603ecd6c83be9f66d88579c588ec6 blob 4
fb01ac410928f32e83c585519f400a646acf72ab tree 38
fe774e6da48bafa3781b35ca45726c0cc17e50a9 tree 71
~~~

كل object في الريبو ونوعه وحجمه، حتى اللي مش ظاهر في أي فرع. الدرس الجاي بيعتمد عليه.

## الخلاصة

- blob محتوى، و tree أسامي وصلاحيات، و commit لحظة وأب، و ref اسم. كل أوامر git فوق الأربعة دول.
- الـ index قايمة، والديسك حاجة تانية، وممكن تغيّر واحد من غير التاني.
- [[update-ref]] بقيمة قديمة دايمًا في السكربتات.`,
          deep: {
            why: R`أوامر [[git add]] و [[commit]] شكلها ورسايلها بتتغيّر بين الإصدارات، ومعمولة لبني آدم. الأوامر الداخلية ناتجها ثابت، فالسكربتات والـ CI وأدوات زي [[gh-pages]] و husky بتتبني عليها.`,
            how: R`الـ object بيتخزن كده: [[blob 6]] وبايت صفر وبعده المحتوى، والـ hash هو sha1 للكل، والملف مضغوط zlib. ولأن الاسم هو الـ hash، نفس المحتوى بيتخزن مرة واحدة مهما اتكرر، وأي بايت يتغيّر في الديسك بيتكشف. والـ commit نفسه object زيهم: نص فيه hash الـ tree وhash الأب والاسم والتاريخ، فأي تغيير فيه بيطلّع hash تاني.`,
            when: R`في سكربت: نشر على فرع تاني، أو snapshot من غير commit ظاهر، أو قراية ملف من إصدار قديم، أو فحص في hook. في شغلك اليومي استخدم الأوامر العادية.`,
            mistakes: R`**[[echo HASH > .git/refs/heads/main]]:** بيشتغل لحد ما الـ ref يبقى packed، ومبيسيبش reflog.

**تحسب الـ hash بـ [[echo]] وتلاقيه مختلف:** [[echo]] بيضيف سطر جديد، و [[printf]] لأ.

**[[commit-tree]] وتنسى [[update-ref]]:** الـ commit unreachable، وبعد أسبوعين الـ gc بيمسحه.

**[[$(git write-tree)]] والـ index فيه conflict:** بيرفض بـ [[error building trees]]. ده صح.`,
          },
          ref: [
            { t: "git-hash-object", url: "https://git-scm.com/docs/git-hash-object" },
            { t: "git-update-index", url: "https://git-scm.com/docs/git-update-index" },
            { t: "git-commit-tree", url: "https://git-scm.com/docs/git-commit-tree" },
            { t: "git-update-ref", url: "https://git-scm.com/docs/git-update-ref" },
            { t: "Pro Git 10.2: Git Objects", url: "https://git-scm.com/book/en/v2/Git-Internals-Git-Objects" },
          ],
          pre: ["git/جوه .git/: objects و refs و HEAD"],
          practice: [
            { lvl: 'سريع', t: R`احسب الـ hash بتاع ملف فيه [[hello]] وسطر جديد من غير git خالص، واثبت إنه نفس اللي git بيطلّعه.`, done: R`الأمرين بيطبعوا [[ce013625030ba8dba906f756967f9e9ca394464a]].`, sol: R`~~~text printf 'blob 6\0hello\n' | sha1sum ثم git hash-object a.txt
ce013625030ba8dba906f756967f9e9ca394464a
ce013625030ba8dba906f756967f9e9ca394464a
~~~

[[6]] عدد البايتات: ٥ حروف وسطر جديد. و [[\0]] بايت صفر بيفصل الرأس عن المحتوى. على الماك الأمر [[shasum]].

عشان كده [[sha1sum a.txt]] العادي بيطلّع رقم تاني: من غير الرأس. وعشان الرأس فيه الحجم والنوع، blob و tree بنفس البايتات مبياخدوش نفس الاسم.` },
            { lvl: 'سريع', t: R`سيرفر bare اتعمل وHEAD بتاعه على [[main]]، بس الفريق رفع فرع اسمه [[trunk]] بس. [[git clone]] بيقول [[remote HEAD refers to nonexistent ref]] والفولدر فاضي. صلّح السيرفر بأمر واحد.`, done: R`[[git clone]] جديد بينزّل الملفات ويقف على [[trunk]].`, sol: R`~~~text قبل: git clone srv.git cl
Cloning into '../cl'...
done.
warning: remote HEAD refers to nonexistent ref, unable to checkout
refs/heads/main
~~~

~~~text git -C srv.git symbolic-ref HEAD refs/heads/trunk ثم clone من جديد
Cloning into '../cl'...
done.
trunk
~~~

HEAD على السيرفر هو «الفرع الأساسي». على GitHub نفس الحاجة اسمها Default branch في الإعدادات، وهناك مفيش وصول للـ [[symbolic-ref]].` },
            { lvl: 'تطبيق', t: R`حدّث [[etc/conf.ini]] على فرع [[gh-pages]] وانت واقف على [[main]] وعندك شغل مش محفوظ. من غير switch ولا stash ولا worktree.`, done: R`الـ commit ظهر على [[gh-pages]]، و [[git status]] عندك زي ما كان بالظبط.`, sol: R`~~~bash put.sh
#!/bin/sh
# put.sh <الفرع> <ملف عندك> <المسار هناك> <الرسالة>: ملف واحد على فرع تاني، من غير ما تسيب فرعك
set -eu
ref=refs/heads/$1 file=$2 path=$3 msg=$4
old=$(git rev-parse --verify "$ref")
export GIT_INDEX_FILE="$(git rev-parse --absolute-git-dir)/put.index"
trap 'rm -f "$GIT_INDEX_FILE"' EXIT
git read-tree "$old"                                      # index مؤقت فيه ملفات الفرع التاني
blob=$(git hash-object -w "$file")
git update-index --add --cacheinfo "100644,$blob,$path"
new=$(git commit-tree "$(git write-tree)" -p "$old" -m "$msg")
git update-ref -m "put: $path" "$ref" "$new" "$old"
~~~

~~~text sh put.sh gh-pages conf.ini etc/conf.ini 'chore: conf' ثم ls-tree و log و status
a.css
etc/conf.ini
index.html
9514d3a chore: conf
?? conf.ini
~~~

- **[[GIT_INDEX_FILE]]:** index تاني مؤقت. الـ index بتاعك مبيتلمسش، وده اللي بيخلّي الشغل اللي مش محفوظ في أمان.
- **[[git read-tree]]:** يملا الـ index المؤقت بملفات الفرع التاني. من غيره الـ commit كان هيبقى فيه ملف واحد ويمسح الباقي.
- **[[$old]] في آخر [[update-ref]]:** لو حد نشر في نفس اللحظة، بيقف بدل ما يدوس عليه.` },
            { lvl: 'تطبيق', t: R`صلّح: السكربت ده المفروض ينشر [[dist]] على فرع، وبيقول [[Unable to create '…/dist/.git/pages.index.lock': No such file or directory]]. السطر: [[GIT_INDEX_FILE=.git/pages.index git --work-tree=dist add -A .]]`, done: R`تفسير ليه git بيدوّر جوه [[dist]]، ونسخة شغالة بتطبع hash من [[write-tree]].`, sol: R`~~~text الخطأ
fatal: Unable to create 'C:/lab/hand/dist/.git/pages.index.lock': No such file or directory
~~~

المسار **نسبي**، و git بيتنقل لجذر الـ work tree قبل ما يشتغل. لما قلنا [[--work-tree=dist]]، الجذر بقى [[dist]]، فـ [[.git/pages.index]] بقى [[dist/.git/pages.index]].

الحل مسار كامل:

~~~bash
export GIT_INDEX_FILE="$(git rev-parse --absolute-git-dir)/pages.index"
git --work-tree=dist add -A .
git write-tree
unset GIT_INDEX_FILE
~~~

[[--absolute-git-dir]] أحسن من [[$PWD/.git]]: شغال لو شغّلت السكربت من فولدر جوه المشروع، ولو ده worktree و [[.git]] فيه ملف مش فولدر.

ومتنساش الـ [[unset]]. لو نسيته، كل أوامر git في نفس الترمنال هتشتغل على الـ index الغلط، و [[git status]] هيقول كلام غريب.` },
            { lvl: 'تحدي', t: R`اكتب [[pages.sh dist]]: ينشر محتوى المجلد كـ commit على [[gh-pages]] من غير ما تسيب [[main]]. ميعملش commit لو مفيش جديد، وينفع حتى لو [[dist/]] في [[.gitignore]]، وأول مرة الفرع مش موجود.`, done: R`أول تشغيل بيعمل الفرع، والتاني بيقول مفيش جديد، وبعد تعديل بيعمل commit فوق الأول. و [[git status]] فاضي طول الوقت.`, sol: R`~~~bash pages.sh
#!/bin/sh
# pages.sh <المجلد المبني> [الفرع=gh-pages]: ينشر المجلد كـ commit على فرع لوحده، من غير switch
set -eu
src=$(cd "$1" && pwd) ref=refs/heads/$__{2:-gh-pages}
export GIT_INDEX_FILE="$(git rev-parse --absolute-git-dir)/pages.index"   # index مؤقت، ومسار كامل
trap 'rm -f "$GIT_INDEX_FILE"' EXIT
rm -f "$GIT_INDEX_FILE"
git --work-tree="$src" add -A -f .
tree=$(git write-tree)
parent=$(git rev-parse -q --verify "$ref" || true)
if [ -n "$parent" ] && [ "$(git rev-parse "$parent^{tree}")" = "$tree" ]; then echo "مفيش جديد يتنشر"; exit 0; fi
commit=$(git commit-tree "$tree" $__{parent:+-p "$parent"} -m "deploy $(git rev-parse --short HEAD)")
git update-ref "$ref" "$commit" "$parent"                 # لو حد حرّك الفرع في النص، يرفض
echo "اتنشر $(git rev-parse --short "$commit") على $__{ref#refs/heads/}"
~~~

~~~text أول مرة
اتنشر 26c86e0 على gh-pages
26c86e0 deploy e8f952a
a.css
index.html
  gh-pages
* main
~~~

~~~text تاني مرة من غير تغيير، وبعدها بتغيير
مفيش جديد يتنشر
اتنشر 5f4b53d على gh-pages
5f4b53d deploy e8f952a
26c86e0 deploy e8f952a
~~~

- **[[add -A -f]]:** [[-f]] عشان [[dist/]] في [[.gitignore]].
- **مقارنة الـ tree مش الملفات:** نفس الـ tree يعني نفس المحتوى بالظبط. سطر واحد بدل diff.
- **[[$__{parent:+-p "$parent"}]]:** لو مفيش أب (أول مرة)، الخيار كله بيختفي.
- **[[update-ref "$ref" "$commit" "$parent"]]:** لو [[$parent]] فاضي، معناها «لازم الفرع ميكونش موجود».

بعدها [[git push origin gh-pages]]. ده اللي حزمة [[gh-pages]] على npm بتعمله، من غير clone في فولدر مؤقت. ولو بتنشر من GitHub Actions، [[actions/deploy-pages]] مش محتاج فرع أصلًا.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
printf 'hello\n' | git hash-object --stdin
git cat-file -e ce013625030ba8dba906f756967f9e9ca394464a 2> /dev/null; echo "e=$?"
h=$(printf 'hello\n' | git hash-object -w --stdin); git cat-file -s $h
git update-index --add --cacheinfo 100644,$h,hello.txt; git status -s
t=$(git write-tree); echo $t; c=$(git commit-tree $t -m one)
git log > /dev/null 2>&1; echo "log=$?"; git update-ref refs/heads/main $c; git log --format=%s
c2=$(git commit-tree $t -p $c -m two); git update-ref refs/heads/main $c2 $c
git update-ref refs/heads/main $c $c 2> /dev/null; echo "cas=$?"
git rev-list --reverse --pretty=%s HEAD | grep -v ^commit | tr '\n' ' '; echo; git symbolic-ref --short HEAD
git fsck 2>/dev/null; echo "fsck=$?"`, expect: [R`ce013625030ba8dba906f756967f9e9ca394464a`, R`e=1`, R`6`, R`AD hello.txt`, R`aaa96ced2d9a1c8e72c56b253a0e2fe78393feb7`, R`log=128`, R`one`, R`cas=128`, R`one two`, R`main`, R`fsck=0`] },
          ],
        },
        {
          cmd: "git gc و repack و verify-pack",
          title: "المساحة بتروح فين: loose objects و packfiles و delta و prune و pack-refs",
          learn: R`تقرا [[git count-objects -v]] و [[git verify-pack -v]]، وتفهم ليه ١٠٠ نسخة من ملف مش بتاخد ١٠٠ ضعف، وتعرف [[gc]] بيمسح إيه وإمتى، وتحل رسالة [[too many unreachable loose objects]].`,
          out: R`جدول بحجم كل object جوه الـ pack وأنهي نسخة متخزنة كفرق من التانية، وريبو نزل من 4.78 MiB لـ 4.09 بأمر واحد، وانت عارف الباقي رايح فين.`,
          desc: R`كل [[git add]] بيكتب الملف كامل مضغوط لوحده (loose object). وكل فترة git بيلمّهم في ملف واحد اسمه packfile، وبيخزّن النسخ المتشابهة كفرق (delta) من بعض.

[[git gc]] هو اللي بيلم، ومعاه بيمسح الحاجات القديمة اللي مفيش اسم بيوصلها. بيشتغل لوحده، بس لازم تعرف تقراه لما الريبو يكبر أو رسالة تظهر.`,
          example: R`git count-objects -vH
git gc
git verify-pack -v .git/objects/pack/*.idx
git repack -a -d -f
git prune --dry-run
git gc --prune=now
git pack-refs --all`,
          lines: [
            R`كام object لوحده، وكام جوه packs، وحجم كل نوع. [[-v]] تفاصيل و [[-H]] بوحدات تتقرا.`,
            R`لمّ كله في pack، ولمّ الـ refs، ونضّف الـ reflog القديم. آمن في أي وقت.`,
            R`اطبع كل اللي جوه الـ pack: النوع والحجم والحجم المضغوط، وأنهي object هو فرق من مين.`,
            R`ابني pack واحد من جديد ([[-a]])، وامسح القديم ([[-d]])، واحسب الفروق من الأول ([[-f]]).`,
            R`اعرض الـ objects اللي مالهاش أي اسم يوصلها، من غير ما تمسح.`,
            R`gc ومعاه مسح اللي مالوش اسم **دلوقتي**، من غير مهلة الأسبوعين. مفيش رجوع.`,
            R`لمّ كل الفروع والـ tags في ملف واحد بدل ملف لكل اسم.`,
          ],
          try: R`على معمل [[heavy]]: اكتب حجم الريبو قبل [[git gc]] وبعده، وطلّع من [[verify-pack]] كام نسخة من [[prices.csv]] متخزنة كـ delta وحجم كل واحدة.`,
          sol: R`~~~bash
git count-objects -vH                 # size: 4.78 MiB, packs: 0
git gc
git count-objects -vH                 # size: 0, size-pack: 4.09 MiB
git verify-pack -v .git/objects/pack/*.idx | grep -A99 blob
~~~

[[prices.csv]] ليه ٥ نسخ: واحدة كاملة حوالي 105KB مضغوطة، و ٤ فروق كل واحد ٢٧ بايت تقريبًا. والباقي كله ملف واحد: [[media/intro.mp4]].`,
          teach: R`## المعمل: ريبو فيه ملف نصي كبير وفيديو بالغلط

~~~bash heavy.sh
#!/bin/sh
# ريبو heavy: ملف نصي كبير بيتعدّل سطر كل مرة، وملف فيديو 8MB اترفع بالغلط واتمسح
set -e
[ -e heavy ] && { echo "heavy موجود قبل كده" >&2; exit 1; }
git init -q -b main heavy && cd heavy
git config user.name Ahmed && git config user.email ahmed@example.com && git config core.autocrlf false
git config gc.auto 0                                     # ميلمّش لوحده وانت بتجرّب
at() { export GIT_AUTHOR_DATE="$1T10:00:00+0200" GIT_COMMITTER_DATE="$1T10:00:00+0200"; }
# بيانات شكلها عشوائي ومش بتنضغط، بس ثابتة عند الكل
noise() { awk -v n="$1" -v s="$2" 'BEGIN { srand(s); x = s; for (i = 0; i < n; i++) { x = (x * 1103515245 + 12345) % 2147483648; printf "%08x%s", x, (i % 8 == 7) ? "\n" : "" } }'; }
at 2026-12-01
noise 25000 7 > prices.csv
git add . && git commit -q -m "prices: first import"
for d in 2 3 4 5; do
  at "2026-12-0$d"; echo "item-$d,$((d * 100))" >> prices.csv
  git commit -q -am "prices: day $d"
done
at 2026-12-06
mkdir media && noise 1000000 99 > media/intro.mp4
git add . && git commit -q -m "feat: intro page"
at 2026-12-07
git rm -q media/intro.mp4 && echo "see the video on the site" > NOTES.md
git add . && git commit -q -m "remove video, too big"
at 2026-12-08
echo "# heavy" > README.md
git add . && git commit -q -m "docs: readme"
git tag v1.0.0 HEAD~2
~~~

~~~bash
cd ~/lab/gitdeep && mkdir s5 && cd s5 && sh ../heavy.sh && cd heavy
~~~

~~~text git log --oneline --decorate
4779126 (HEAD -> main) docs: readme
3924dbf remove video, too big
7011f8a (tag: v1.0.0) feat: intro page
532369a prices: day 5
de1ea39 prices: day 4
bf21d4a prices: day 3
6725138 prices: day 2
3d67c9d prices: first import
~~~

[[prices.csv]] حجمه 200KB، وكل يوم سطر واحد بيزيد. والفيديو 8MB اتحط في commit، واتمسح في اللي بعده.

---

## ١. loose: كل حاجة لوحدها

~~~text git count-objects -vH
count: 25
size: 4.78 MiB
in-pack: 0
packs: 0
size-pack: 0 bytes
prune-packable: 0
garbage: 0
size-garbage: 0 bytes
~~~

| السطر | معناه |
|---|---|
| [[count]] | كام loose object: ملف لكل واحد |
| [[size]] | حجمهم على الديسك |
| [[in-pack]] | كام object جوه packfiles |
| [[packs]] | كام ملف pack. أكتر من ٢٠ بيبطّأ |
| [[size-pack]] | حجم الـ packs: ده تقريبًا اللي الـ clone بينزّله |
| [[prune-packable]] | متكرر: loose وموجود في pack كمان |
| [[garbage]] | ملفات غريبة في [[.git/objects]]، غالبًا من عملية اتقطعت |

[[git count-objects]] من غير حاجة بيطبع سطر واحد. [[git count-objects --verbose]] هو [[-v]]، و [[--human-readable]] هو [[-H]].

هنا ٢٥ object، 4.78 MiB. كل نسخة من [[prices.csv]] متخزنة كاملة، مع إن الفرق سطر.

---

## ٢. [[git gc]]: لمّ

~~~text git gc ثم git count-objects -vH
count: 0
size: 0 bytes
in-pack: 25
packs: 1
size-pack: 4.09 MiB
prune-packable: 0
garbage: 0
size-garbage: 0 bytes
~~~

~~~text find .git/objects -type f
.git/objects/info/commit-graph
.git/objects/info/packs
.git/objects/pack/pack-HASH.idx
.git/objects/pack/pack-HASH.pack
.git/objects/pack/pack-HASH.rev
~~~

الـ ٢٥ ملف بقوا ملف [[.pack]]، وجنبه [[.idx]]: فهرس بيقول كل object مكانه فين جوه الـ pack.

### بص جوه الـ pack: [[git verify-pack]]

~~~text git verify-pack -v .git/objects/pack/*.idx (من أول الـ blobs)
565fcf73628ac1bff2feee940da41e5dfdc4feb0 blob   26 32 1746
5e8762933fe5c3d5d07b232c838c3fc2ce7bc206 blob   8 17 1778
f615aba91b55e19a892ff6570f0cf16e32bcc66b blob   203169 105174 1795
e462e3c6f4d5be8de8baf7a91f8c2145b1df336d blob   15 27 106969 1 f615aba91b55e19a892ff6570f0cf16e32bcc66b
adb5fbd2e6139c197db5514c0dca78226091ca4d blob   15 27 106996 1 f615aba91b55e19a892ff6570f0cf16e32bcc66b
e2456fe226748e7bcef022a49fa4a48eb34a86bb blob   15 26 107023 1 f615aba91b55e19a892ff6570f0cf16e32bcc66b
9d1e9e7be3e9cc6a892a8d0f0f7b01246b974db0 blob   15 27 107049 1 f615aba91b55e19a892ff6570f0cf16e32bcc66b
ac447d80da32c87fe1e6c9db15da910fd65c0e74 blob   8125000 4184925 107076
non delta: 21 objects
chain length = 1: 4 objects
.git/objects/pack/pack-69d98c2cd925eced48829d0d6fb70b3a134ee409.pack: ok
~~~

الأعمدة: الـ hash، والنوع، والحجم، والحجم جوه الـ pack، ومكانه. ولو السطر فيه رقمين زيادة: **طول السلسلة**، والـ object اللي الفرق متحسوب منه.

- [[f615aba]] آخر نسخة من [[prices.csv]]، كاملة: 203KB بقت 105KB.
- النسخ الأربعة التانية: حوالي ٢٧ بايت لكل واحدة. كل واحدة «خد [[f615aba]] وقف عند كذا».
- لاحظ إن **الأحدث** هي الكاملة، والقديمة هي الفروق: انت بتفتح الجديد أكتر.
- الفيديو: 8MB بقى 4MB، ومفيش حاجة شبهه يتخزن فرق منها.

[[chain length = 1: 4 objects]] الملخص. و [[git verify-pack --verbose]] هو [[-v]]، ومن غيره بيتأكد إن الـ pack سليم وبيسكت.

> الـ delta بين أي objects متشابهة، مش بين نسخة والي قبلها. عشان كده نقل ملف أو نسخه في مكان تاني مبيكلّفش.

---

## ٣. [[repack]]: الأداة اللي تحت gc

| الأمر | بيعمل إيه |
|---|---|
| [[git repack]] | لمّ الـ loose بس في pack جديد، والقديم زي ما هو |
| [[git repack -a -d]] | كله في pack واحد، وامسح القدام |
| [[git repack -a -d -f]] | ومتستخدمش الفروق القديمة، احسبها من الأول |
| [[git repack --depth=50 --window=250]] | دوّر على شبيه في عدد أكبر ([[window]])، وسلاسل لحد كذا ([[depth]]) |
| [[git repack --geometric=2]] | لمّ الصغيرين بس، وسيب الـ pack الكبير: للريبوهات الضخمة |

~~~text git repack ثم count-objects -v
count: 7
size: 0
in-pack: 32
packs: 2
~~~

[[count: 7]] لسه موجودين مع إنهم اتلموا: من غير [[-d]] الـ loose القديم مبيتمسحش.

~~~text git repack -a -d
1
count: 0
size: 0
in-pack: 32
packs: 1
~~~

كنا زمان بنكتب [[git gc --aggressive]] للريبو البطيء. هو [[repack -f]] بـ window كبيرة: بياخد دقايق أو ساعات، ونادرًا بيفرق. مرة واحدة بعد استيراد مشروع من SVN معقولة، وغير كده لأ.

### ملفات كبيرة من غير delta

| الإعداد | بيعمل إيه |
|---|---|
| [[core.bigFileThreshold]] | أي ملف أكبر منه ([[512m]] العادي) بيتخزن كامل من غير محاولة delta |

حساب الـ delta لملف 2GB بيحتاج الملف في الرام. شوف الفرق لما ننزّل الحد عن حجم [[big.csv]] (٩ نسخ):

~~~text git config core.bigFileThreshold 50k ثم git repack -adfq
size-pack: 589.67 KiB
0
~~~

من 69 KiB لـ 589. الإعداد ده تنزّله لو السيرفر بيقع بـ [[out of memory]] مع ملفات كبيرة مضغوطة أصلًا، مش عشان توفّر مساحة.

---

## ٤. اللي مالوش اسم: [[prune]]

عملت [[git add]] لملف وغيّرت رأيك، أو [[reset --hard]]، أو مسحت فرع. الـ object لسه في المخزن، ومفيش طريق ليه من أي ref أو reflog أو index:

~~~text git count-objects ثم git prune --dry-run
1 objects, 0 kilobytes
a50bcb6003fee24cd0dcb7d7da23c9150cd95457 blob
a50bcb6003fee24cd0dcb7d7da23c9150cd95457 blob
~~~

~~~text git prune --expire 2.weeks.ago -v ثم git count-objects
1 objects, 0 kilobytes
~~~

عمره دقيقة، فاتساب. مع [[now]]:

~~~text git prune --expire now -v ثم git count-objects
a50bcb6003fee24cd0dcb7d7da23c9150cd95457 blob
0 objects, 0 kilobytes
~~~

| الأمر أو الإعداد | بيعمل إيه |
|---|---|
| [[git prune --expire]] | امسح اللي أقدم من كذا بس |
| [[git gc --prune=now]] | gc من غير مهلة |
| [[gc.pruneExpire]] | المهلة: أسبوعين العادي |
| [[gc.reflogExpire]] | سطور الـ reflog بتعيش ٩٠ يوم، و ٣٠ للي مالوش فرع ([[gc.reflogExpireUnreachable]]) |

المهلة دي مش بس عشان ترجع في كلامك. لو git تاني بيكتب objects **دلوقتي** ولسه معملش الـ ref، [[--prune=now]] ممكن يمسحهم من تحته. فمتستخدمهاش على سيرفر شغال.

> كل اللي اتعلمته في إنقاذ الشغل بالـ reflog معتمد على المهلة دي. [[git gc --prune=now]] بعد [[git reflog expire --expire=now --all]] بيقفل الباب. متعملهمش غير وانت بتشيل ملف عن قصد (الدرس الجاي).

---

## ٥. [[git gc --auto]]: بيشتغل لوحده

بعد [[commit]] و [[merge]] و [[fetch]] وغيرهم git بيسأل: محتاج لمّ؟

| الإعداد | القيمة العادية | معناه |
|---|---|---|
| [[gc.auto]] | [[6700]] | أكتر من كده loose يبقى محتاج. [[0]] يقفله |
| [[gc.autoPackLimit]] | [[50]] | أكتر من كده packs، لمّهم في واحد |
| [[gc.autoDetach]] | [[true]] | اشتغل في الخلفية |

git مش بيعد الملفات كلها، ده بطيء. بيعد مجلد واحد، [[.git/objects/17]]، ويضرب في ٢٥٦، لأن الـ hash بيوزّع بالتساوي.

### الرسالة المشهورة

~~~text git gc --auto
Auto packing the repository for optimum performance.
See "git help gc" for manual housekeeping.
Nothing new to pack.
warning: There are too many unreachable loose objects; run 'git prune' to remove them.
~~~

**يعني إيه:** آلاف objects مالهاش اسم، ولسه في المهلة. [[gc --auto]] مبيمسحهاش (صح)، ومبتتلمش (مالهاش اسم)، فكل commit بيلاقي العدد لسه كبير ويحاول تاني ويبطّأك.

**منين بتيجي؟** rebase كتير، أو أداة بتعمل [[git add]] لفولدر build وترجع فيه، أو فرع ضخم اتمسح.

**الحل:** استنى أسبوعين، أو لو متأكد إن مفيش شغل ضايع عايزه:

~~~text git -c gc.pruneExpire=now gc --auto
0 objects, 0 kilobytes
~~~

اتأكد الأول بـ [[git fsck --lost-found]] من درس الـ reflog. ومتكتبش [[gc.auto 0]] كحل: الرسالة هتختفي، والريبو هيبطّأ كل أسبوع.

---

## ٦. الـ refs: ملف لكل اسم، أو ملف واحد

~~~text find .git/refs -type f بعد ما عملنا ٣ فروع
.git/refs/heads/f1
.git/refs/heads/f2
.git/refs/heads/f3
~~~

فين [[main]]؟ الـ gc لمّه قبل كده في [[.git/packed-refs]]. نفس الحاجة بأمر لوحده:

~~~text git pack-refs --all ثم cat .git/packed-refs
# pack-refs with: peeled fully-peeled sorted 
4779126673e5e18a5cca7223f2d22e850c9c40c6 refs/heads/f1
4779126673e5e18a5cca7223f2d22e850c9c40c6 refs/heads/f2
4779126673e5e18a5cca7223f2d22e850c9c40c6 refs/heads/f3
4779126673e5e18a5cca7223f2d22e850c9c40c6 refs/heads/main
7011f8a9d30294aa08698a2f876fd19913caffd4 refs/tags/v1.0.0
~~~

~~~text commit جديد، وبعدها الاتنين
.git/refs/heads/main
ab9271c89423143da577d96ac8d20668bed79996
4779126673e5e18a5cca7223f2d22e850c9c40c6 refs/heads/main
~~~

الفرع اللي اتحرّك خد ملف تاني، والقديم لسه في [[packed-refs]]. **الملف بيكسب.** ده السبب إن أي سكربت بيقرا [[cat .git/refs/heads/main]] بيقع يوم وآه يوم لأ.

| الأمر | بيعمل إيه |
|---|---|
| [[git pack-refs --all]] | لمّ الفروع والـ tags. [[git gc]] بيعملها لوحده |
| [[git refs list]] | اطبع كل الـ refs. مش موجود في Git 2.43، وموجود في 2.56 |
| [[git refs exists]] | الاسم ده موجود؟ رقم خروج [[2]] يعني لأ |
| [[git refs verify]] | افحص إن ملفات الـ refs سليمة |
| [[git refs migrate]] | غيّر طريقة التخزين نفسها |

### reftable: التخزين الجديد

ريبو فيه ٥٠ ألف ref بيعاني من ملف لكل اسم، وويندوز والماك عندهم مشكلة [[fix/UI]] و [[fix/ui]]. الحل ملف ثنائي مرتّب:

~~~text git refs migrate --ref-format=reftable ثم git rev-parse --show-ref-format ثم cat .git/HEAD ثم git branch
reftable
COMMIT_EDITMSG
HEAD
config
description
hooks
index
info
objects
ref_migration.XTrlPW
refs
reftable
ref: refs/heads/.invalid
2
  f1
  f2
  f3
* main
~~~

[[HEAD]] بقى [[refs/heads/.invalid]] عن قصد: أي أداة بتقرا الملفات بإيدها هتفشل بوضوح بدل ما تقرا غلط. متحوّلش غير لو كل أدواتك بتدعمه. Git 2.43 اللي في Ubuntu 24.04 مبيعرفوش ([[git refs]] نفسه مش موجود هناك).

## الخلاصة

- [[size-pack]] حجم الـ clone تقريبًا. [[count]] الشغل اللي لسه متلمش.
- التكرار رخيص، والملفات المضغوطة (فيديو وصور و zip) غالية: كل نسخة بحجمها.
- [[gc]] آمن. اللي بيمسح بجد هو [[--prune=now]] ومعاه مسح الـ reflog.
- اقرا الـ refs بـ [[git rev-parse]]، مش بـ [[cat]].`,
          deep: {
            why: R`لو git كان بيلمّ مع كل commit، الـ commit كان هياخد ثواني. فبيكتب بسرعة دلوقتي، ويرتّب بعدين. انت بتحتاج تفهم ده لما الـ clone يبقى بطيء، أو الديسك يتملي، أو السيرفر يقع وهو بيعمل gc.`,
            how: R`[[pack-objects]] بيرتّب الـ objects بالنوع والاسم والحجم، ويمشي عليهم بنافذة (window = 10)، ويجرب كل واحد كفرق من اللي حواليه. اللي بيوفّر بيتخزن delta: تعليمات «انسخ من كذا لكذا» و «زوّد النص ده». فتح object في آخر سلسلة طولها ٥٠ بيحتاج ٥٠ خطوة، فالـ depth له حد.`,
            when: R`[[count-objects -vH]] أول أمر في أي شكوى «الريبو تقيل». [[verify-pack]] لما تعرف إن [[size-pack]] كبير وعايز السبب. [[gc]] بإيدك نادرًا: بعد استيراد، أو بعد ما تشيل ملف كبير.`,
            mistakes: R`**[[rm -rf .git/objects/pack/tmp_*]] وعملية شغالة:** ممكن تمسح pack بيتكتب. [[git gc]] بيشيل المؤقت القديم لوحده.

**تستنى إن [[git rm]] يصغّر الريبو:** الملف في التاريخ لسه.

**[[gc --aggressive]] في cron كل ليلة:** بياكل CPU ويعيد كتابة كل الـ packs، فالـ backup كل يوم بيشوف ملفات جديدة كاملة.

**تحط [[.git]] في Dropbox أو OneDrive:** المزامنة وgc بيكتبوا ويمسحوا مع بعض. ده أشهر سبب لـ [[garbage]] و objects ناقصة.`,
          },
          ref: [
            { t: "git-gc", url: "https://git-scm.com/docs/git-gc" },
            { t: "git-repack", url: "https://git-scm.com/docs/git-repack" },
            { t: "git-count-objects", url: "https://git-scm.com/docs/git-count-objects" },
            { t: "git-refs", url: "https://git-scm.com/docs/git-refs" },
            { t: "Pro Git 10.4: Packfiles", url: "https://git-scm.com/book/en/v2/Git-Internals-Packfiles" },
            { t: "Pro Git 10.7: Maintenance and Data Recovery", url: "https://git-scm.com/book/en/v2/Git-Internals-Maintenance-and-Data-Recovery" },
          ],
          pre: ["git/git hash-object و write-tree و commit-tree", "git/git reflog show و expire و fsck --lost-found"],
          practice: [
            { lvl: 'سريع', t: R`زميلك نسخ [[big.csv]] (حجمه 135KB) مرتين في مجلدات تانية، وقال «الريبو زاد ربع ميجا». قيس الحقيقة قبل الـ commit وبعده.`, done: R`الزيادة حوالي كيلوبايت واحد، وتقدر توري السبب في [[git ls-tree -r]].`, sol: R`~~~text git count-objects قبل، وبعد commit فيه نسختين، ثم git ls-tree -r HEAD
3 objects, 68 kilobytes
5 objects, 69 kilobytes
100644 blob 3f5e93095b0edddde64fcf4d107e0a71bf061fbf	big.csv
100644 blob 3f5e93095b0edddde64fcf4d107e0a71bf061fbf	copy.csv
100644 blob 3f5e93095b0edddde64fcf4d107e0a71bf061fbf	old/big.csv
~~~

object اتنين بس زادوا: tree و commit (وtree المجلد طلع نفس محتوى tree قديم، فمتخزنش تاني). الثلاث ملفات نفس الـ blob، لأن اسمه هو محتواه.

المساحة اللي زادت في فولدر الشغل عنده، مش في التاريخ. لكن لو عدّل حرف في كل نسخة، هيبقوا ٣ blobs، وبعد الـ gc فروق صغيرة.` },
            { lvl: 'سريع', t: R`سكربت نشر فيه [[HASH=$(cat .git/refs/heads/main)]]، وكان شغال شهور وفجأة: [[No such file or directory]]. ليه، وإيه السطر الصح؟`, done: R`السطر الصح شغال قبل [[git pack-refs --all]] وبعده.`, sol: R`الـ gc لمّ الـ refs في [[.git/packed-refs]] ومسح الملف:

~~~text cat .git/refs/heads/main ثم git rev-parse refs/heads/main
cat: .git/refs/heads/main: No such file or directory
1fd1a7e9e20ca2107e7ae3de45b790a6bf6bb2ea
~~~

~~~bash
HASH=$(git rev-parse --verify refs/heads/main)
~~~

[[--verify]] بيخلّي الأمر يفشل لو الاسم مش موجود، بدل ما يطبع الاسم زي ما هو. و [[refs/heads/]] كاملة عشان لو فيه tag اسمه [[main]].

نفس الغلطة في سكربتات كتير بتقرا [[.git/HEAD]]: استخدم [[git branch --show-current]].` },
            { lvl: 'تطبيق', t: R`في ريبو فيه ملف نصي كبير عليه ١٠ commits، طلّع: الحجم قبل الـ gc، وبعده، وكام نسخة متخزنة كفرق، وأطول سلسلة.`, done: R`أربع أرقام من أوامر، مش تقدير.`, sol: R`~~~text السلسلة كاملة
size: 620.37 KiB
size-pack: 69.44 KiB
chain length = 1: 1 object
chain length = 2: 7 objects
~~~

620 KiB بقت 69: النسخ التسعة واخدة حجم نسخة واحدة. و ٨ objects فروق (١ بطول ١، و ٧ بطول ٢).

عشان تشوف مين فرق من مين: [[git verify-pack -v .git/objects/pack/*.idx | awk 'NF == 7']]، لأن سطور الفروق بس هي اللي فيها ٧ أعمدة.

جرّب نفس التجربة بملف [[.zip]]: كل نسخة بحجمها كامل، لأن تغيير بسيط جوه ملف مضغوط بيغيّر أغلب البايتات.` },
            { lvl: 'تطبيق', t: R`صلّح: كل commit بقى بياخد ٥ ثواني وبيطبع [[There are too many unreachable loose objects; run 'git prune' to remove them]]. اعمل الحالة، وحلها من غير ما تضيّع شغل ممكن يتحتاج.`, done: R`الرسالة اختفت، وانت شفت إيه اللي هيتمسح **قبل** ما يتمسح.`, sol: R`**الحالة:** ١٢٠٠ object من غير اسم و [[gc.auto]] صغير.

~~~bash
git config gc.auto 200 && git config gc.autoDetach false
mkdir ../many && for i in $(seq 1 1200); do echo "file $i" > ../many/$i; echo "../many/$i"; done \
  | git hash-object -w --stdin-paths > /dev/null
~~~

~~~text git gc --auto ثم git count-objects
Auto packing the repository for optimum performance.
See "git help gc" for manual housekeeping.
Nothing new to pack.
warning: There are too many unreachable loose objects; run 'git prune' to remove them.
1200 objects, 28 kilobytes
~~~

**الترتيب:**

1. [[git fsck --unreachable --no-reflogs | grep commit]]: فيه commits ضايعة تهمك؟ لو أيوه: [[git branch rescue HASH]].
2. [[git prune --dry-run | wc -l]]: العدد اللي هيتمسح.
3. [[git -c gc.pruneExpire=now gc]].

~~~text بعد الحل
Auto packing the repository for optimum performance.
See "git help gc" for manual housekeeping.
Nothing new to pack.
0 objects, 0 kilobytes
~~~

**امنع السبب:** لو أداة بتعمل [[git add]] لمجلد build وترجع، حط المجلد في [[.gitignore]].

**رفضنا** [[gc.auto 0]]: بيسكّت الرسالة ويسيب السبب. و [[rm -rf .git/objects/??]] بيمسح objects ليها أسامي ولسه متلمتش، يعني ريبو تالف.` },
            { lvl: 'تحدي', t: R`اكتب [[repo-size.sh]]: يطبع حجم الريبو الحالي، وكام منه loose، وكام منه مالوش اسم، وأكبر ٣ objects في الـ packs بأساميهم، ونصيحة واحدة في الآخر.`, done: R`على [[heavy]] قبل الـ gc بينصح بـ [[git gc]]، وبعده بيوريك الفيديو ويقول إن اللي كبير تاريخ مش فوضى.`, sol: R`~~~bash repo-size.sh
#!/bin/sh
# repo-size.sh: حجم الريبو رايح فين، ونصيحة واحدة
set -eu
val() { git count-objects -v | awk -v k="$1:" '$1 == k { print $2 }'; }
loose=$(val size); packed=$(val size-pack); total=$((loose + packed))
orphans=$(git prune -n | wc -l | tr -d ' ')
echo "الإجمالي: $total KB (packs: $packed، loose: $loose في $(val count) ملف)"
echo "من غير اسم: $orphans object"

top=$(git rev-list --objects --all |
  git cat-file --batch-check='%(objectsize:disk) %(objecttype) %(rest)' | sort -rn | head -n 3)
echo "الأكبر على الديسك:"
echo "$top" | awk '{ kb = int($1 / 1024); $1 = ""; printf "  %6d KB %s\n", kb, $0 }'

first=$(( $(echo "$top" | head -n 1 | cut -d ' ' -f 1) / 1024 ))
if [ $((loose * 4)) -gt "$total" ]; then echo "النصيحة: git gc (لسه متلمش)"
elif [ $((first * 2)) -gt "$total" ]; then echo "النصيحة: object واحد أغلب الحجم. دي مشكلة تاريخ، و gc مش هيحلها"
else echo "النصيحة: الحجم موزّع، مفيش حاجة شاذة"; fi
~~~

~~~text على heavy قبل git gc
الإجمالي: 4896 KB (packs: 0، loose: 4896 في 25 ملف)
من غير اسم: 0 object
الأكبر على الديسك:
    4349 KB  blob media/intro.mp4
     109 KB  blob prices.csv
     109 KB  blob prices.csv
النصيحة: git gc (لسه متلمش)
~~~

~~~text بعد git gc
الإجمالي: 4193 KB (packs: 4193، loose: 0 في 0 ملف)
من غير اسم: 0 object
الأكبر على الديسك:
    4086 KB  blob media/intro.mp4
     102 KB  blob prices.csv
       0 KB  commit
النصيحة: object واحد أغلب الحجم. دي مشكلة تاريخ، و gc مش هيحلها
~~~

- **[[%(objectsize:disk)]]:** الحجم الحقيقي جوه الـ pack بعد الضغط والـ delta، وهو اللي بيفرق في الـ clone.
- **[[git prune -n]]:** بيطبع اللي هيتمسح ومبيمسحش. بيعد اللي مالوش اسم خالص، مش اللي في الـ reflog.
- **النصيحة من الأرقام:** لو الـ loose أكتر من ربع الإجمالي، المشكلة ترتيب و [[gc]] بيحلها. لو أكبر object هو أغلب الحجم، دي مشكلة تاريخ، وحلها الدرس الجاي.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false && git config gc.auto 0
awk 'BEGIN{x=7;for(i=0;i<20000;i++){x=(x*1103515245+12345)%2147483648;printf "%08x\n",x}}' > big.csv; git add .; git commit -qm one
git count-objects -v | sed -n 1p; cp big.csv copy.csv; git add .; git commit -qm two; git count-objects -v | sed -n 1p
for i in 1 2 3 4; do echo $i >> big.csv; git commit -qam $i; done
git gc -q; git count-objects -v | grep -E '^(count|packs)'
git verify-pack -v .git/objects/pack/*.idx | awk 'NF==7' | wc -l | tr -d ' '
test -e .git/refs/heads/main; echo "file=$?"; git rev-parse -q --verify refs/heads/main > /dev/null; echo "rev=$?"
echo lost | git hash-object -w --stdin > /dev/null; git prune --expire=2.weeks.ago; git count-objects | cut -d' ' -f1
git prune --dry-run --expire=now | cut -d' ' -f2; git prune --expire=now; git count-objects | cut -d' ' -f1`, expect: [R`count: 3`, R`count: 5`, R`count: 0`, R`packs: 1`, R`4`, R`file=1`, R`rev=0`, R`1`, R`blob`, R`0`] },
          ],
        },
        {
          cmd: "ملف كبير في التاريخ: تلاقيه وتشيله",
          title: "الـ clone بقى جيجا: لاقي الملف الكبير، وشيله من عندك ومن السيرفر ومن نسخ زمايلك",
          learn: R`تلاقي أكبر ملف في تاريخ الريبو كله، وتعرف هو وصل السيرفر ولا لأ، وتشيله بالطريقة اللي تناسب الحالة، وتتأكد إن المساحة رجعت فعلًا، وتمنع تكراره.`,
          out: R`ريبو السيرفر نزل من 4.09 MiB لـ 106 KiB، والفريق كمّل شغله عليه، و hook بيرفض أي ملف أكبر من 1MB.`,
          desc: R`[[git rm]] بيشيل الملف من آخر نسخة بس. كل commit قديم لسه بيشاور عليه، فكل clone هينزّله للأبد. عشان يروح لازم الـ commits دي تتكتب من جديد، يعني hashes جديدة، يعني كل الفريق لازم يتنقل.

عشان كده أهم سؤال الأول: **اترفع ولا لسه عندك؟** لو لسه، دي دقيقة. لو اترفع، دي عملية ليها ترتيب.`,
          example: R`git count-objects -vH
git rev-list --objects --all | git cat-file --batch-check='%(objecttype) %(objectname) %(objectsize) %(rest)' | sort -k3 -n -r | head -3
git log --oneline --all -- media/intro.mp4
git clone https://github.com/USER/REPO.git clean
git filter-repo --path media/intro.mp4 --invert-paths
git push --force --all origin
git push --force --tags origin`,
          lines: [
            R`[[size-pack]] هو اللي كل واحد بينزّله.`,
            R`كل object في التاريخ بحجمه ومساره، الأكبر فوق.`,
            R`الـ commits اللي ضافت الملف ده أو مسحته، في أي فرع.`,
            R`نسخة جديدة نضيفة للعملية دي بالذات. النسخة اللي بتشتغل عليها متلمسهاش.`,
            R`اكتب التاريخ كله من جديد من غير المسار ده.`,
            R`ارفع كل الفروع غصب. بلّغ الفريق قبل السطر ده.`,
            R`والـ tags: لو نسيتها، الملف لسه على السيرفر من خلالها.`,
          ],
          try: R`على معمل [[heavy]]: اعمل منه سيرفر bare، ونسخة شغل، ولاقي الفيديو وشيله من الاتنين. القياس: [[git count-objects -vH]] على السيرفر قبل وبعد.`,
          sol: R`~~~bash
git -C heavy gc -q && git clone --bare heavy server.git && git clone server.git work && cd work
git filter-branch --index-filter 'git rm -q --cached --ignore-unmatch media/intro.mp4' \
  --tag-name-filter cat -- --branches --tags
git push --force-with-lease origin main
git push --force origin v1.0.0
git -C ../server.git gc --prune=now
git -C ../server.git count-objects -vH       # size-pack: 106.11 KiB
~~~

[[filter-branch]] موجود مع git في كل مكان، فاستخدمناه في التجربة. على مشروع حقيقي [[git filter-repo]] أسرع بكتير ومن غير فخاخه.`,
          teach: R`## المعمل

[[heavy.sh]] من الدرس اللي فات، ومنه سيرفر ونسختين:

~~~bash
cd ~/lab/gitdeep && mkdir s6 && cd s6 && sh ../heavy.sh && git -C heavy gc -q
git clone -q --bare heavy server.git
git clone -q server.git work && git clone -q server.git mona && cd work
~~~

---

## ١. لاقيه

~~~text git count-objects -vH | grep size-pack
size-pack: 4.09 MiB
~~~

المشروع شكله: CSV وملفين نص. منين 4MB؟

~~~text أكبر ٣ blobs في التاريخ
blob ac447d80da32c87fe1e6c9db15da910fd65c0e74 8125000 media/intro.mp4
blob f615aba91b55e19a892ff6570f0cf16e32bcc66b 203169 prices.csv
blob e462e3c6f4d5be8de8baf7a91f8c2145b1df336d 203158 prices.csv
~~~

| الحتة | بتعمل إيه |
|---|---|
| [[git rev-list --objects --all]] | كل commit و tree و blob يوصله أي اسم، ومعاه المسار |
| [[git cat-file --batch-check]] | لكل hash داخل: نوعه وحجمه. و [[%(rest)]] بيرجّع المسار زي ما دخل |
| [[sort -k3 -n -r]] | رتّب بالعمود التالت (الحجم) كرقم، من الكبير |

### مين ضافه، وفين لسه؟

~~~text git log --oneline --all -- media/intro.mp4
3924dbf remove video, too big
7011f8a feat: intro page
~~~

~~~text git branch -a --contains 7011f8a ثم git tag --contains 7011f8a
* main
  remotes/origin/HEAD -> origin/main
  remotes/origin/main
v1.0.0
~~~

الملف اتمسح في [[3924dbf]]، وبرضه موجود في main وفي [[origin/main]] وفي tag. كل اسم في القايمة دي لازم يتنقل.

| خيار مع [[git log]] | بيجاوب على |
|---|---|
| [[git log --diff-filter=A]] | أنهي commit **ضاف** الملف؟ |
| [[git log --all --find-object=HASH]] | معايا hash بس: ظهر واختفى فين؟ |
| [[git log --find-copies]] | الملف الجديد ده منسوخ من ملف تاني؟ |

الأخير بيفرق قبل ما تشيل حاجة: ملف «جديد» ممكن يكون نسخة، والنسخة المتطابقة مبتاخدش مساحة لأنها نفس الـ blob.

~~~text git log -1 --stat العادي، ثم بـ --find-copies، ثم بـ --name-status
archive prices

 prices-2025.csv | 200 ++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 prices.csv      |   1 +
 2 files changed, 201 insertions(+)
archive prices

 prices.csv => prices-2025.csv | 0
 prices.csv                    | 1 +
 2 files changed, 1 insertion(+)
archive prices

C100	prices.csv	prices-2025.csv
M	prices.csv
~~~

[[C100]]: نسخة متطابقة ١٠٠٪. بيقارن بالملفات اللي اتعدّلت في نفس الـ commit بس. عشان يقارن بكل الملفات: [[--find-copies-harder]]، وده بطيء.

---

## ٢. الحالة السهلة: لسه مترفعش

[[git branch -r --contains HASH]] فاضي؟ يبقى ليك انت بس.

**في آخر commit:**

~~~text git rm --cached dump.sql ثم .gitignore ثم git commit --amend ثم git show --stat
feat: note

 .gitignore | 1 +
 note       | 1 +
 2 files changed, 2 insertions(+)
~~~

**في commit أقدم، أو ضفته في واحد ومسحته في التاني:** الـ push لسه هيرفعه، لأن الـ commit الوسطاني رايح معاهم:

~~~text اللي هيترفع فعلًا: rev-list --objects origin/main..HEAD
d7b64d4 oops remove dump
255c225 feat: b
c1202f8 feat: report
46b3fcf init
blob 2 b
blob 2688890 dump.sql
~~~

ارجع لآخر نقطة مرفوعة والشغل زي ما هو، واعمل commit واحد نضيف:

~~~text git reset --soft origin/main ثم git commit، ونفس الفحص
A  b
blob 2 b
~~~

عايز تحافظ على الـ commits منفصلة؟ [[git rebase -i]] وعدّل اللي فيه الملف ([[edit]]).

> ده اللي تعمله لما GitHub يقول [[GH001: Large files detected]]. الـ push اترفض، يعني الملف **موصلش**، يعني انت في الحالة السهلة. عمل commit جديد «remove big file» وإعادة الـ push هيترفض تاني.

---

## ٣. اترفع: التاريخ يتكتب من جديد

### قبل ما تبدأ

1. **هو سر ولا حجم؟** لو مفتاح أو باسورد: غيّره **الأول**. مسح التاريخ مبيرجّعش سر اتنشر.
2. بلّغ الفريق بميعاد: كله يرفع شغله قبله.
3. اقفل الحماية على main مؤقتًا، لأن الـ force مرفوض.
4. خد نسخة: [[git clone --mirror URL backup.git]].

### بـ [[git filter-repo]] (المنصوح بيه)

مش جاي مع git. على Ubuntu [[sudo apt install git-filter-repo]]، وعلى الماك [[brew install git-filter-repo]]، وعلى ويندوز [[pip install git-filter-repo]]. اشتغل على clone جديد، وإلا بيرفض:

~~~text git filter-repo في ريبو مش clone جديد
Aborting: Refusing to destructively overwrite repo history since
this does not look like a fresh clone.
  (expected one remote, origin)
Please operate on a fresh clone instead.  If you want to proceed
anyway, use --force.
~~~

~~~text git filter-repo --analyze ثم head path-all-sizes.txt
=== All paths by reverse accumulated size ===
Format: unpacked size, packed size, date deleted, path name
     8125000    4184925 2026-12-07 media/intro.mp4
     1015735     105281 <present>  prices.csv
          26         32 <present>  NOTES.md
           8         17 <present>  README.md
~~~

تقرير جاهز بأكبر المسارات والمجلدات والامتدادات، ومتعدّلش حاجة. وبعدها:

~~~text git filter-repo --path media/intro.mp4 --invert-paths
Parsed 8 commitsHEAD is now at dba3efc docs: readme

New history written in 0.04 seconds; now repacking/cleaning...
Repacking your repo and cleaning out old unneeded objects
Completely finished after 0.09 seconds.
~~~

~~~text git log --oneline --decorate -4 ثم git remote -v ثم size-pack ثم commit-map
dba3efc (HEAD -> main) docs: readme
56890e7 remove video, too big
532369a (tag: v1.0.0) prices: day 5
de1ea39 prices: day 4
size-pack: 105.94 KiB
old                                      new
7011f8a9d30294aa08698a2f876fd19913caffd4 0000000000000000000000000000000000000000
3d67c9d6c247b2bb7ce90b40ea10237125124104 3d67c9d6c247b2bb7ce90b40ea10237125124104
67251380e7ac6c4344615363ac7b0d4342cbe50a 67251380e7ac6c4344615363ac7b0d4342cbe50a
bf21d4a4bbcfa138dc6f3362c16818df622c7122 bf21d4a4bbcfa138dc6f3362c16818df622c7122
de1ea397a4f7ed7e85d0ec5f8ff0306e28434602 de1ea397a4f7ed7e85d0ec5f8ff0306e28434602
532369af64c9252d2a6fa99e5abe0e29b42cdb93 532369af64c9252d2a6fa99e5abe0e29b42cdb93
3924dbf06b1ca49a5d67148cece62cf7854c28d5 56890e7bef62a492680f7af1366a454dae1e1453
4779126673e5e18a5cca7223f2d22e850c9c40c6 dba3efc13dae4205edfe02569f1d30e9feb5bcb3
~~~

تلات حاجات تاخد بالك منهم:

- الـ commits اللي قبل الملف ([[3d67c9d]] لحد [[532369a]]) **متغيّرتش**. اللي بعده بس خد hash جديد.
- «feat: intro page» مكانش فيه غير الفيديو، فبقى فاضي واتشال. والـ tag [[v1.0.0]] اتنقل للي قبله.
- [[git remote -v]] فاضي: شال [[origin]] عن قصد، عشان الـ force push يبقى قرار بتكتبه بإيدك.

| الخيار | بيعمل إيه |
|---|---|
| [[--path X --invert-paths]] | شيل المسار ده. من غير [[--invert-paths]]: سيبه هو بس |
| [[--path-glob '*.mp4']] | بالنمط |
| [[--strip-blobs-bigger-than 10M]] | أي ملف أكبر من كده في أي مكان |
| [[--replace-text FILE]] | بدّل نصوص (أسرار) جوه الملفات بـ [[***REMOVED***]] |
| [[--analyze]] | تقارير الأحجام، من غير تعديل |

### بـ [[git filter-branch]] (لو مفيش غيره)

~~~text git filter-branch --index-filter '…' --tag-name-filter cat -- --branches --tags
WARNING: git-filter-branch has a glut of gotchas generating mangled history
	 rewrites.  Hit Ctrl-C before proceeding to abort, then use an
	 alternative filtering tool such as 'git filter-repo'
	 (https://github.com/newren/git-filter-repo/) instead.  See the
	 filter-branch manual page for more details; to squelch this warning,
	 set FILTER_BRANCH_SQUELCH_WARNING=1.
Proceeding with filter-branch...
...
~~~

git نفسه بيقولك متستخدمهوش: بطيء (بيشغّل الأمر لكل commit)، وفخاخه كتير. لو هتستخدمه:

- [[--index-filter]] مش [[--tree-filter]]: مبيعملش checkout لكل commit.
- [[--ignore-unmatch]]: وإلا بيقف عند أول commit مفيهوش الملف.
- [[--tag-name-filter cat]]: الـ tags تتنقل بنفس الاسم.
- [[-- --branches --tags]] مش [[-- --all]]. مع [[--all]] بيعيد كتابة [[origin/main]] **عندك** كمان، وبعدها [[--force-with-lease]] بيقارن بحاجة غلط ويرفض:

~~~text git push --force-with-lease بعد filter-branch -- --all
 ! [rejected]        main -> main (stale info)
~~~

---

## ٤. ارفع، وبعدها اتأكد إنه راح

~~~text git push --force-with-lease origin main ثم git push --force origin v1.0.0
To C:/lab/server.git
 + 4779126...9981f1c main -> main (forced update)
To C:/lab/server.git
 + 7011f8a...b2d782b v1.0.0 -> v1.0.0 (forced update)
~~~

السيرفر بعد الـ push على طول:

~~~text git -C server.git count-objects -vH | grep size
size: 474 bytes
size-pack: 4.09 MiB
size-garbage: 0 bytes
~~~

**لسه 4MB.** الـ objects القديمة مبقاش ليها اسم، بس موجودة لحد ما الـ gc ينضّف:

~~~text git -C server.git gc --prune=now ثم count-objects
size: 0 bytes
size-pack: 106.11 KiB
size-garbage: 0 bytes
~~~

على GitHub مش إيدك: الـ gc بتاعهم بميعاده، والـ commits القديمة بتفضل مفتوحة من رابطها ومن الـ PRs. لو سر: ابعت للـ support يمسحهم. ولو فيه forks، الملف عندهم.

### عندك

~~~text reflog expire و gc، والملف لسه موجود
size-pack: 4.10 MiB
ac447d80da32c87fe1e6c9db15da910fd65c0e74 media/intro.mp4
~~~

عملناهم **قبل** الـ push، ففضل: [[origin/main]] عندك كان لسه بيشاور على القديم. أي اسم واحد بيحميه: فرع، أو tag، أو [[refs/original]] (نسخة filter-branch الاحتياطية)، أو stash، أو reflog. فالترتيب: push، وبعدها امسح الأسامي، وبعدها gc:

~~~bash
git push --force-with-lease origin main && git push --force origin v1.0.0
git for-each-ref --format='delete %(refname)' refs/original | git update-ref --stdin
git reflog expire --expire=now --all
git gc --prune=now
git rev-list --objects --all | grep mp4        # لازم يطلع فاضي
~~~

~~~text git count-objects -vH | grep size-pack
size-pack: 106.11 KiB
~~~

---

## ٥. نسخ الزمايل: أخطر خطوة

منى عندها النسخة القديمة و commit مترفعش، وعملت [[git pull]] عادي:

~~~text git pull ثم git log --oneline | head -4 ثم grep mp4
316cba6 Merge branch 'main' of C:/lab/server
051b7bc mona: new file
9981f1c docs: readme
4779126 docs: readme
ac447d80da32c87fe1e6c9db15da910fd65c0e74 media/intro.mp4
~~~

«docs: readme» مرتين: التاريخين اتدمجوا، القديم والجديد. لو رفعت دلوقتي، **الفيديو بيرجع للسيرفر** والشغل كله ضاع.

الصح: إما تمسح وتعمل clone جديد، أو لو عندها شغل، تنقله هو بس على التاريخ الجديد:

~~~text git fetch ثم git rebase --onto origin/main 4779126 main
Successfully rebased and updated refs/heads/main.
624983d mona: new file
9981f1c docs: readme
5033234 remove video, too big
~~~

[[4779126]] آخر commit قديم مشترك: «خد اللي بعده بس». والـ tags عندها قديمة برضه ومش هتتحدّث لوحدها:

~~~text git fetch --tags ثم git fetch --tags --force
From C:/lab/server
 ! [rejected] v1.0.0     -> v1.0.0  (would clobber existing tag)
From C:/lab/server
 t [tag update]      v1.0.0     -> v1.0.0
~~~

ابعت للفريق الأمرين مكتوبين، بالـ hash القديم. و [[pull.ff only]] كان هيحميها من الأول: الـ pull كان هيرفض بدل ما يدمج.

---

## ٦. متتكررش

| المكان | الحل |
|---|---|
| قبل الـ commit | hook بيرفض أكبر من حد (التمرين الأخير) |
| الأنواع المعروفة | [[.gitignore]] لـ [[*.mp4]] و [[*.sql]] و [[dist/]] |
| لازم ملف كبير | [[git lfs track "*.psd"]]، أو storage زي R2 و S3 والرابط في الكود |
| سيرفرك | [[receive.maxInputSize]]، أو الـ hook اللي في مشاريع الوحدة |
| GitHub | بيرفض أكبر من 100MB لوحده، وبيحذّر من 50MB |

~~~text git push والسيرفر عليه receive.maxInputSize 1m
remote: fatal: pack exceeds maximum allowed size        
fatal: sha1 file '<stdout>' write error: Broken pipe
error: remote unpack failed: unpack-objects abnormal exit
To C:/lab/server.git
 ! [remote rejected] main -> main (unpacker error)
error: failed to push some refs to 'C:/lab/server.git'
~~~

## الخلاصة

- [[git rm]] بيشيل من النهارده، مش من التاريخ.
- مترفعش؟ [[amend]] أو [[reset --soft]]. اترفع؟ [[filter-repo]] وخطة مع الفريق.
- التأكيد: [[rev-list --objects --all]] فاضي، و [[size-pack]] على السيرفر نزل.
- أي نسخة قديمة ممكن ترجّع الملف. دي خطوة ناس، مش خطوة أوامر.`,
          deep: {
            why: R`الـ clone بيتعمل في كل build في الـ CI وعند كل مبرمج جديد. 800MB زيادة × ٥٠ build في اليوم فلوس ووقت. والمشكلة مبتظهرش يوم ما الملف اتحط، بتظهر بعد شهور.`,
            how: R`الـ commit فيه hash الـ tree وhash الأب. تشيل ملف من commit قديم يعني tree جديد، يعني commit جديد، يعني كل اللي بعده أبوه اتغيّر. عشان كده مينفعش «تشيل ملف من commit» من غير ما السلسلة كلها تتغيّر من عنده.`,
            when: R`لو الملف كبير فعلًا (أكتر من ربع حجم الريبو) أو سر. ملف 5MB في ريبو 300MB متستاهلش تكسر hashes الفريق والـ PRs المفتوحة. ساعتها [[git clone --filter=blob:none]] في الـ CI بيحل ٩٠٪ من الوجع من غير ما تلمس التاريخ.`,
            mistakes: R`**تمسحه بـ commit جديد وتعمل push:** بيفضل في التاريخ.

**تنسى الـ tags:** [[git tag --contains]] قبل ما تقول خلصت.

**تشتغل على نسختك الأساسية:** [[filter-repo]] بيعمل [[reset --hard]]، فأي شغل مش محفوظ بيروح. clone جديد دايمًا.

**تقول للفريق «اعملوا pull»:** ده اللي بيرجّع الملف. قولهم clone جديد، أو [[rebase --onto]] بالأمر كامل.

**سر اتنشر وتكتفي بمسحه:** غيّر السر الأول.`,
          },
          ref: [
            { t: "Pro Git 10.7: Removing Objects", url: "https://git-scm.com/book/en/v2/Git-Internals-Maintenance-and-Data-Recovery" },
            { t: "git-filter-repo: الدليل", url: "https://github.com/newren/git-filter-repo/blob/main/Documentation/git-filter-repo.txt" },
            { t: "git-filter-branch (وتحذيره)", url: "https://git-scm.com/docs/git-filter-branch" },
            { t: "GitHub: About large files", url: "https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github" },
            { t: "GitHub: Removing sensitive data", url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository" },
          ],
          pre: ["git/git gc و repack و verify-pack", "git/git rebase --onto"],
          practice: [
            { lvl: 'سريع', t: R`في ريبو [[heavy]]، من غير ما تفتح ملف: قول أكبر ملف في التاريخ، ومين ضافه وإمتى، وهل هو موجود في آخر نسخة.`, done: R`اسم الملف، و commit بتاريخه، و [[git ls-files]] بيثبت إنه مش موجود دلوقتي.`, sol: R`~~~text أكبر blobs
blob ac447d80da32c87fe1e6c9db15da910fd65c0e74 8125000 media/intro.mp4
blob f615aba91b55e19a892ff6570f0cf16e32bcc66b 203169 prices.csv
blob e462e3c6f4d5be8de8baf7a91f8c2145b1df336d 203158 prices.csv
~~~

~~~text git log --diff-filter=A --format='%h %an %ad %s' --date=short -- media/intro.mp4
7011f8a Ahmed 2026-12-06 feat: intro page
~~~

[[--diff-filter=A]]: الـ commits اللي **ضافت** الملف بس. و [[git ls-files media]] فاضي، يعني اتمسح وفضل في التاريخ.

معاك الـ hash ومش عارف المسار؟ [[git log --all --find-object=HASH --oneline]] بيرجّع الـ commits.` },
            { lvl: 'سريع', t: R`عملت ٣ commits محلية: الأول فيه [[dump.sql]] بالغلط، والأخير مسحه. الـ push بياخد وقت طويل. وري إن الملف رايح مع الـ push، وصلّحها في أمرين.`, done: R`[[rev-list --objects origin/main..HEAD]] مفيهوش [[dump.sql]]، وشغلك التاني زي ما هو.`, sol: R`~~~text قبل
d7b64d4 oops remove dump
255c225 feat: b
c1202f8 feat: report
46b3fcf init
blob 2 b
blob 2688890 dump.sql
~~~

~~~bash
git reset --soft origin/main
git commit -m 'feat: b'
~~~

~~~text بعد
A  b
blob 2 b
~~~

[[--soft]] مبيلمسش الملفات ولا الـ index: المحصلة النهائية كانت من غير الملف، فهي اللي اتعملها commit.

والملف لسه في مخزنك المحلي (مالوش اسم غير الـ reflog)، والـ gc هيشيله بعدين. الـ push مش هياخده.` },
            { lvl: 'تطبيق', t: R`نفّذ العملية كاملة على [[server.git]] و [[work]]: شيل الفيديو، وارفع، وقيس السيرفر بعد الـ push على طول وبعد الـ gc. اشرح الفرق بين القياسين.`, done: R`السيرفر: 4.09 MiB، وبعدها 106.11 KiB. والـ tag [[v1.0.0]] موجود ومفيهوش الفيديو.`, sol: R`~~~text بعد الـ push: السيرفر
size: 474 bytes
size-pack: 4.09 MiB
size-garbage: 0 bytes
~~~

~~~text بعد gc --prune=now على السيرفر
size: 0 bytes
size-pack: 106.11 KiB
size-garbage: 0 bytes
~~~

الـ push بيضيف objects وينقل أسامي. مبيمسحش. المسح شغل الـ gc، وبيمسح اللي مالوش اسم وعدّى المهلة.

التأكيد على السيرفر نفسه، مش عندك:

~~~bash
git clone -q server.git check
git -C check rev-list --objects --all | grep -c mp4      # 0
git -C check show --stat v1.0.0
~~~

لو مالكش وصول للسيرفر (GitHub): الـ clone الجديد بينزّل صغير على طول، لأن الـ clone بياخد اللي ليه اسم بس. الملف لسه عندهم، بس محدش بينزّله.` },
            { lvl: 'تطبيق', t: R`صلّح: بعد ما شلت الفيديو من أسبوع، الـ clone رجع كبير. [[git log --oneline]] فيه كل commit مرتين. لاقي مين عملها، ورجّع السيرفر، وخلّي شغلها موجود.`, done: R`تاريخ من غير تكرار، و commit منى موجود فوقه، والـ mp4 مش في [[rev-list --objects --all]].`, sol: R`**التشخيص:**

~~~text نسخة منى بعد git pull
316cba6 Merge branch 'main' of C:/lab/server
051b7bc mona: new file
9981f1c docs: readme
4779126 docs: readme
ac447d80da32c87fe1e6c9db15da910fd65c0e74 media/intro.mp4
~~~

فيه [[Merge branch 'main']] جمع التاريخين. [[git log --merges -1 --format='%h %an %ar']] بيقول مين وإمتى. ولازم الأب التاني هو التاريخ القديم: [[git log --oneline MERGE^1 -2]] و [[MERGE^2 -2]].

**الإصلاح:** التاريخ الجديد النضيف هو [[9981f1c]]، وعايزين commits منى بس فوقه:

~~~bash
git fetch
git switch -c fixed
git rebase --onto 9981f1c 4779126 051b7bc      # من بعد آخر قديم، لحد commit منى
git push --force-with-lease origin HEAD:main
~~~

([[051b7bc]] هو «mona: new file» **قبل** الـ merge.) وبعدها نسخة منى: [[git fetch && git reset --hard origin/main]]، والـ gc على السيرفر تاني.

**امنعها:** [[git config --global pull.ff only]] عند الكل، والفحص ده في الـ CI يوم التغيير: [[git merge-base --is-ancestor 4779126 HEAD && exit 1]]. لو آخر commit قديم ظهر في أي فرع، الـ build يقع.` },
            { lvl: 'تحدي', t: R`اكتب [[pre-commit]] hook بيرفض أي ملف أكبر من حد (1MB العادي، ويتغيّر بـ git config)، وشغال مع أسامي فيها مسافات، وبيقيس اللي **داخل الـ commit** مش اللي على الديسك.`, done: R`بيرفض [[my dump.sql]] ويقول حجمه، وبيعدّي ملف صغير، وبيعدّي الكبير لو رفعت الحد.`, sol: R`~~~bash .git/hooks/pre-commit
#!/bin/sh
# .git/hooks/pre-commit: يمنع ملف أكبر من الحد قبل ما يدخل التاريخ
max=$(git config hooks.maxKB || echo 1024)                # git config hooks.maxKB 5000 لو عايز تغيّره
bad=$(git diff --cached --name-only --diff-filter=AM | while IFS= read -r f; do
  kb=$(( $(git cat-file -s ":$f") / 1024 ))
  [ "$kb" -gt "$max" ] && echo "  $kb KB  $f"
done)
[ -z "$bad" ] && exit 0
echo "ملفات أكبر من $max KB:" >&2; echo "$bad" >&2
echo "شيلها بـ git restore --staged، أو حطها في .gitignore، أو git lfs" >&2
exit 1
~~~

~~~text git add . ثم git commit وفيه my dump.sql
ملفات أكبر من 1024 KB:
  2625 KB  my dump.sql
شيلها بـ git restore --staged، أو حطها في .gitignore، أو git lfs
exit=1
~~~

~~~text من غيره، وبعدها بحد أعلى: git -c hooks.maxKB=5000 commit
exit=0
exit=0
~~~

- **[[git cat-file -s ":$f"]]:** حجم النسخة اللي في الـ index. لو عملت add لملف كبير وبعدها صغّرته على الديسك، [[du]] هيقول صغير والـ commit هياخد الكبير.
- **[[--diff-filter=AM]]:** جديد أو متعدّل. الممسوح مالوش حجم.
- **[[while IFS= read -r]]:** سطر لكل اسم، فالمسافة عادية. [[for f in $(...)]] كان هيقسم الاسم نصين.
- أسامي عربي بتطلع من [[--name-only]] بين علامات وبأرقام. لو عندك منها، زوّد [[git -c core.quotePath=false diff]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export FILTER_BRANCH_SQUELCH_WARNING=1
git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo a > a; git add .; git commit -qm one
awk 'BEGIN{x=9;for(i=0;i<60000;i++){x=(x*1103515245+12345)%2147483648;printf "%08x",x}}' > v.mp4; git add .; git commit -qm video; git tag v1; git rm -q v.mp4; git commit -qm rm
git rev-list --objects --all | git cat-file --batch-check='%(objecttype) %(objectsize) %(rest)' | awk '$1=="blob"' | LC_ALL=C sort -k2 -n -r | head -1
git clone -q --bare . ../s.git; git remote add origin ../s.git; git fetch -q
git filter-branch --index-filter 'git rm -q --cached --ignore-unmatch v.mp4' --tag-name-filter cat -- --branches --tags > /dev/null 2>&1; echo "fb=$?"
git push -q --force-with-lease origin main; git push -q --force origin v1; echo "push=$?"
git -C ../s.git gc -q --prune=now; git -C ../s.git rev-list --objects --all | grep -c mp4
git for-each-ref --format='delete %(refname)' refs/original | git update-ref --stdin; git reflog expire --expire=now --all; git gc -q --prune=now
git cat-file --batch-all-objects --batch-check='%(objectsize)' | LC_ALL=C sort -n | tail -1 | awk '{print ($1 < 1000) ? "small" : "big"}'
git log --format=%s | tr '\n' ' '`, expect: [R`blob 480000 v.mp4`, R`fb=0`, R`push=0`, R`0`, R`small`, R`rm video one`] },
          ],
        },
        {
          cmd: "git maintenance و backfill و sparse-checkout add",
          title: "ريبو ضخم: نزّل اللي محتاجه بس، وخلّي git ينضّف نفسه في الخلفية",
          learn: R`تختار نوع الـ clone بالقياس، وتشتغل على جزء من monorepo وتزوّده وتقلّله، وتكمّل الناقص قبل ما تسافر بـ [[backfill]]، وتشغّل [[git maintenance]] بجدول، وتسرّع [[git status]].`,
          out: R`نسخة من [[mono]] فيها فولدرين بس من ٧، وجدول بحجم ٧ أنواع clone لنفس الريبو، وصيانة كل ساعة ويوم وأسبوع.`,
          desc: R`درس «shallow clone و sparse-checkout» بيوري الأساس. هنا القرار: أنهي نوع لأنهي شغل، وإيه اللي بيتكسر مع كل واحد.

والنص التاني عن الريبو نفسه: [[git gc]] بيشتغل وانت شغال ويعطّلك. [[git maintenance]] بيقسمه لمهام صغيرة ويعملها في الخلفية بميعاد، ومنها إنه ينزّل جديد السيرفر قبل ما تطلبه.`,
          example: R`git clone --filter=blob:none --sparse https://github.com/ORG/mono.git
git sparse-checkout set services/api
git sparse-checkout add libs/ui
git sparse-checkout reapply
git backfill --sparse
git maintenance run --task=prefetch
git maintenance start`,
          lines: [
            R`كل التاريخ من غير محتوى الملفات، وعلى الديسك ملفات الجذر بس.`,
            R`اعرض المجلد ده (وملفات الجذر). **بيستبدل** اللي كان متحدد.`,
            R`زوّد مجلد على الموجودين، من غير ما تكتبهم تاني.`,
            R`طبّق القواعد من جديد: ملفات فضلت بسبب تعديل أو merge بتختفي لو نضيفة.`,
            R`نزّل محتوى التاريخ الناقص للمجلدات اللي محددها، دفعة واحدة. (Git 2.49 وأحدث)`,
            R`نزّل جديد السيرفر دلوقتي في مكان جانبي، من غير ما يتغيّر [[origin/main]].`,
            R`سجّل الريبو في جدول الجهاز: مهام كل ساعة وكل يوم وكل أسبوع.`,
          ],
          try: R`على معمل [[mono]]: نزّله بـ ٣ طرق (كامل، و [[--depth 1]]، و [[--filter=blob:none]])، وقارن [[size-pack]]، وشوف [[git log -- README.md]] بيقول إيه في كل واحد.`,
          sol: R`~~~bash
U="file://$(pwd)/mono.git"
git clone -q "$U" full
git clone -q --depth 1 "$U" depth
git clone -q --filter=blob:none "$U" blobless
for d in full depth blobless; do
  echo "$d $(git -C $d count-objects -vH | grep size-pack)"
  git -C $d log --oneline -- README.md
done
~~~

[[depth]] هيقول إن README اتكتب في آخر commit، وده **غلط**: هو شايف commit واحد بس، فكل الملفات شكلها «جديدة» فيه. [[full]] و [[blobless]] بيقولوا الصح.`,
          teach: R`## المعمل: monorepo لكذا فريق

~~~bash mono.sh
#!/bin/sh
# مخزن كبير لكذا فريق (mono.git): services/{api,web,billing} و libs/{ui,auth} و docs و assets
set -e
[ -e mono ] && { echo "mono موجود قبل كده" >&2; exit 1; }
git init -q -b main mono && cd mono
git config user.name Ahmed && git config user.email ahmed@example.com && git config core.autocrlf false
at() { export GIT_AUTHOR_DATE="$1T10:00:00+0200" GIT_COMMITTER_DATE="$1T10:00:00+0200"; }
noise() { awk -v n="$1" -v s="$2" 'BEGIN { x = s; for (i = 0; i < n; i++) { x = (x * 1103515245 + 12345) % 2147483648; printf "%08x%s", x, (i % 8 == 7) ? "\n" : "" } }'; }
at 2026-12-01
for d in services/api services/web services/billing libs/ui libs/auth docs; do
  mkdir -p $d/src
  for n in 1 2 3 4 5; do echo "$d file $n" > $d/src/f$n.txt; done
  echo "# $d" > $d/README.md
done
echo "# mono" > README.md && echo '{ "workspaces": ["services/*", "libs/*"] }' > package.json
git add . && git commit -q -m "init mono"
mkdir assets
for d in 2 3 4 5 6 7 8 9; do
  at "2026-12-0$d"; noise 60000 "$d" > assets/hero.png          # صورة بتتغيّر كل يوم
  echo "day $d" >> services/api/src/f1.txt
  git add . && git commit -q -m "day $d: new hero, api tweak"
done
git branch feat/search && git branch old/spike main~5 && git tag v1.0.0 main~3
cd .. && git clone -q --bare mono mono.git
git -C mono.git config uploadpack.allowFilter true               # السيرفر يقبل --filter
git -C mono.git config uploadpack.allowAnySHA1InWant true
~~~

~~~bash
cd ~/lab/gitdeep && mkdir s7 && cd s7 && sh ../mono.sh
U="file://$(pwd)/mono.git"        # file:// عشان يتصرف زي سيرفر
~~~

٣ خدمات ومكتبتين و docs، وصورة [[assets/hero.png]] بتتغيّر كل يوم، وده اللي بيكبّر التاريخ.

---

## ١. أنهي clone؟

| الأمر | objects | الحجم | ناقصه إيه |
|---|---|---|---|
| [[git clone]] | 118 | 409 KiB | ولا حاجة |
| [[git clone --single-branch]] | 118 | 409 KiB | باقي الفروع (هنا مالهاش commits لوحدها) |
| [[git clone --filter=blob:none]] | 103 | 16.7 KiB | محتوى الملفات القديمة، بينزل لما تطلبه |
| [[git clone --filter=blob:limit=100k]] | 111 | 17.2 KiB | الملفات الأكبر من الحد بس |
| [[git clone --filter=tree:0]] | 64 | 13.4 KiB | الـ trees القديمة كمان، فـ [[git log -- FILE]] بطيء |
| [[git clone --filter=blob:none --sparse]] | 66 | 10.5 KiB | وملفات المجلدات اللي لسه محددتهاش |
| [[git clone --depth 1]] | 56 | 9.8 KiB | التاريخ كله والفروع |

الأرقام من المعمل. على ريبو حقيقي النسب بتكبر.

وكمان:

| الخيار | بيعمل إيه |
|---|---|
| [[git clone --branch]] أو [[-b]] | قف على الفرع ده. ومع tag بتطلع detached HEAD |
| [[git clone --origin]] أو [[-o]] | سمّي الـ remote اسم غير [[origin]] |
| [[git clone --sparse]] | ابدأ بملفات الجذر بس |
| [[git clone --quiet]] أو [[-q]] | من غير شريط التقدم، للسكربتات |
| [[git clone --no-checkout]] أو [[-n]] | نزّل من غير ما تطلّع ملفات |

### القرار

| الحالة | استخدم | ليه |
|---|---|---|
| CI بيعمل build ويترمي | [[--depth 1]] | أصغر، والتاريخ مش محتاجه |
| CI محتاج tags أو [[git describe]] أو مقارنة بـ main | [[--filter=blob:none]] | التاريخ موجود والحجم صغير |
| مبرمج هيشتغل شهور | [[--filter=blob:none]]، أو كامل لو الحجم معقول | [[blame]] و [[log]] بيقولوا الحقيقة |
| جزء من monorepo | [[--filter=blob:none --sparse]] | مجلدك بس على الديسك |
| نت ضعيف ومسافر | كامل، أو blobless وبعده [[git backfill]] | من غير نت الناقص مبيجيش |

### الـ shallow بيكدب

~~~text نفس السؤال على depth وبعدها على full: git log --oneline -- README.md
a72fbaf day 9: new hero, api tweak
98c7931 init mono
~~~

السطر الأول غلط. أول commit في الـ shallow بيبان كأنه ضاف كل الملفات. نفس الكلام في [[git blame]]: كل السطور لآخر واحد عمل commit. والـ [[^]] قدام الـ hash بتقولك «وقفت هنا». وعشان سكربت يسأل: [[git rev-parse --is-shallow-repository]] بيطبع [[true]] أو [[false]].


~~~text git blame -s services/api/src/f1.txt | tail -2
^a72fbaf 8) day 8
^a72fbaf 9) day 9
~~~

### الـ blobless محتاج نت

الملف القديم بينزل أول ما تطلبه. من غير نت:

~~~text git log --oneline -3 -- assets ثم git show HEAD~4:assets/hero.png والسيرفر واقع
a72fbaf day 9: new hero, api tweak
b8bd6e3 day 8: new hero, api tweak
40dac5c day 7: new hero, api tweak
fatal: 'C:/lab/mono.git' does not appear to be a git repository
fatal: Could not read from remote repository.

Please make sure you have the correct access rights
and the repository exists.
fatal: could not fetch dd76aaefa65ad149892791ff1c0a837ec20ef5b9 from promisor remote
~~~

[[log]] اشتغل، و [[show]] لأ. [[promisor remote]] يعني السيرفر اللي وعد إنه هيديك الباقي.

---

## ٢. [[git backfill]]: كمّل الناقص دفعة واحدة

لو شغّلت [[git blame]] على blobless، بينزّل نسخة نسخة، وكل واحدة طلب لوحدها. [[backfill]] بيجيبهم مع بعض، مرتبين بالمسار، فالسيرفر بيضغطهم كويس.

عدد الناقص قبل وبعد، في نسخة sparse على [[services/api]]:

~~~text rev-list --missing=print | grep -c '^?' ثم git backfill --sparse ثم نفس العد
46
38
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[git backfill]] | هات كل المحتوى الناقص في تاريخ الفرع الحالي |
| [[git backfill --sparse]] | المجلدات اللي محددها بس. لو sparse شغال، ده العادي |
| [[git backfill --min-batch-size]] | كام object في الطلب الواحد على الأقل ([[50000]]) |

موجود من Git 2.49. على 2.43 (Ubuntu 24.04) بيقول [[git: 'backfill' is not a git command]].

---

## ٣. [[sparse-checkout]]: زوّد وقلّل

~~~text git sparse-checkout set services/api ثم ls ثم ls services
README.md
package.json
services
api
~~~

~~~text git sparse-checkout add libs/ui ثم list ثم ls services libs
libs/ui
services/api
libs:
ui

services:
api
~~~

~~~text git status
On branch main
Your branch is up to date with 'origin/main'.

You are in a sparse checkout with 36% of tracked files present.
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[git sparse-checkout set]] | القايمة دي بس، وشيل الباقي |
| [[git sparse-checkout add]] | زوّد على القايمة |
| [[git sparse-checkout list]] | اللي محدد دلوقتي |
| [[git sparse-checkout reapply]] | طبّق القواعد تاني بعد تعديل أو merge |
| [[git sparse-checkout disable]] | رجّع كل الملفات |
| [[git sparse-checkout check-rules]] | ياخد مسارات من stdin ويطبع اللي هيظهر منها |
| [[git sparse-checkout clean --dry-run]] | إيه المجلدات اللي بره القايمة وفيها بواقي (نسخ حديثة) |

الملفات المخفية لسه في الـ index وفي كل commit بتعمله. اللي ناقص الديسك بس:

~~~text git ls-files | wc -l ثم عدّهم بالحالة (H ظاهر، S مخفي)
39
     14 H
     25 S
~~~

### ملف بره القايمة

~~~text git add docs/src/f9.txt
The following paths and/or pathspecs matched paths that exist
outside of your sparse-checkout definition, so will not be
updated in the index:
docs/src/f9.txt
hint: If you intend to update such entries, try one of the following:
hint: * Use the --sparse option.
hint: * Disable or modify the sparsity rules.
hint: Disable this message with "git config set advice.updateSparsePath false"
~~~

[[git add --sparse]] بتسمح بيها. الأحسن [[git sparse-checkout add docs]]، عشان متعدّلش في حاجة مش شايف جيرانها.

### قللت القايمة والمجلد مراحش

~~~text git sparse-checkout set services/api وفيه تعديل في libs/ui
warning: The following paths are not up to date and were left despite sparse patterns:
	libs/ui/README.md

After fixing the above paths, you may want to run $__btgit sparse-checkout reapply$__bt.
~~~

git مبيمسحش ملف فيه تعديل. اعمل commit أو restore، وبعدها [[git sparse-checkout reapply]].

### البحث

[[git grep]] بيدوّر في اللي على الديسك. [[git grep --cached]] في كل الملفات حتى المخفية:

~~~text git grep -l 'file 1' ثم git grep -l --cached 'file 1'
libs/ui/src/f1.txt
services/api/src/f1.txt
--
docs/src/f1.txt
libs/auth/src/f1.txt
libs/ui/src/f1.txt
services/api/src/f1.txt
services/billing/src/f1.txt
services/web/src/f1.txt
~~~

> في نسخة blobless، [[--cached]] محتاج ينزّل محتوى كل الملفات دي.

---

## ٤. [[git maintenance]]

| الأمر | بيعمل إيه |
|---|---|
| [[git maintenance run]] | اعمل الصيانة دلوقتي |
| [[git maintenance run --task]] | مهمة واحدة بالاسم |
| [[git maintenance run --auto]] | لو محتاج بس. ده اللي [[git commit]] بيشغّله بعده |
| [[git maintenance start]] | سجّل الريبو، وشغّل جدول الجهاز |
| [[git maintenance stop]] | وقّف الجدول. الريبو بيفضل متسجّل |
| [[git maintenance register]] | سجّله من غير ما تشغّل الجدول |
| [[git maintenance unregister]] | شيله من القايمة |

| المهمة | بتعمل إيه | كل |
|---|---|---|
| [[prefetch]] | تنزّل objects جديدة في [[refs/prefetch/]]، من غير ما تغيّر [[origin/*]] | ساعة |
| [[commit-graph]] | فهرس للـ commits بيسرّع [[log --graph]] و [[merge-base]] | ساعة |
| [[loose-objects]] | تلم الملفات المتفرقة في pack | يوم |
| [[incremental-repack]] | تدمج الـ packs الصغيرة على مهل | يوم |
| [[pack-refs]] | تلم الأسامي في ملف | أسبوع |
| [[gc]] | اللمّ الكامل. مقفول مع الجدول لأنه تقيل | لأ |

~~~text git maintenance run --task=prefetch ثم for-each-ref refs/prefetch
refs/prefetch/remotes/origin/feat/search
refs/prefetch/remotes/origin/main
refs/prefetch/remotes/origin/old/spike
~~~

لما تعمل [[git fetch]] بعدها بيلاقي أغلب الحاجة عنده، فبيخلص في لحظة. و [[origin/main]] مبيتحركش من ورا ضهرك.

### الجدول

~~~text git maintenance start ثم crontab -l على Ubuntu
# BEGIN GIT MAINTENANCE SCHEDULE
# The following schedule was created by Git
# Any edits made in this region might be
# replaced in the future by a Git command.

50 1-23 * * * "/usr/lib/git-core/git" --exec-path="/usr/lib/git-core" for-each-repo --config=maintenance.repo maintenance run --schedule=hourly
50 0 * * 1-6 "/usr/lib/git-core/git" --exec-path="/usr/lib/git-core" for-each-repo --config=maintenance.repo maintenance run --schedule=daily
50 0 * * 0 "/usr/lib/git-core/git" --exec-path="/usr/lib/git-core" for-each-repo --config=maintenance.repo maintenance run --schedule=weekly

# END GIT MAINTENANCE SCHEDULE
~~~

~~~text اللي اتكتب: آخر ~/.gitconfig ثم git config --local
[maintenance]
	repo = ~/shop
maintenance.auto false
maintenance.strategy incremental
~~~

الجدول واحد للجهاز كله، والقايمة في [[maintenance.repo]]. و [[maintenance.auto false]] بيقفل الـ gc اللي كان بيشتغل بعد الـ commit، لأن الجدول بقى مسئول.

| النظام | بيستخدم إيه |
|---|---|
| Linux | systemd timers، ولو مفيش: cron |
| Mac | launchctl |
| Windows | Task Scheduler، بأسامي [[Git Maintenance (hourly)]] و daily و weekly |

~~~text git maintenance start في container مفيهوش cron ولا systemd
fatal: neither systemd timers nor crontab are available
rc=128
~~~

جرّبنا [[start]] و [[stop]] على Ubuntu بـ cron. جدول ويندوز والماك من الوثائق الرسمية.

النسخ مختلفة شوية: [[git maintenance run]] من غير مهمة في 2.43 بيعمل [[git gc]]، وفي 2.56 بيعمل repack هندسي ([[--geometric=2]]) أخف. و [[git maintenance is-needed]] مش في القديم.

---

## ٥. سرّع [[git status]]

في ريبو فيه ٢٠٠ ألف ملف، [[status]] بيسأل الديسك على كل واحد.

| الإعداد | بيعمل إيه |
|---|---|
| [[core.fsmonitor]] | [[true]]: برنامج صغير بيراقب الفولدر ويقول لـ git اللي اتغيّر بس |
| [[core.untrackedCache]] | [[true]]: افتكر المجلدات اللي مفيهاش جديد |
| [[feature.manyFiles]] | يشغّل مجموعة إعدادات للريبوهات الكبيرة مرة واحدة |
| [[index.sparse]] | مع sparse-checkout: المجلد المخفي سطر واحد في الـ index |

~~~text git config core.fsmonitor true ثم git status ثم git fsmonitor--daemon status (ويندوز)
fsmonitor-daemon is watching 'C:/lab/full'
~~~

[[fsmonitor]] الجاهز على ويندوز والماك. على لينكس 2.43 بيقول [[not supported on this platform]].

مع [[--sparse-index]] الـ index نفسه بيصغر:

~~~text git sparse-checkout set --cone --sparse-index services/api ثم git ls-files --sparse
README.md
assets/
docs/
libs/
package.json
services/api/README.md
services/api/src/f1.txt
services/api/src/f2.txt
services/api/src/f3.txt
services/api/src/f4.txt
services/api/src/f5.txt
services/billing/
services/web/
~~~

[[assets/]] و [[docs/]] سطر لكل واحد بدل كل ملفاتهم.

> [[scalar clone URL]] أمر جاي مع git بيعمل كل ده مع بعض: blobless و sparse و fsmonitor و maintenance. لو الريبو ضخم ابدأ بيه.

## الخلاصة

- [[--depth 1]] للـ CI اللي بيترمي، و [[--filter=blob:none]] للبني آدمين.
- [[sparse-checkout add]] بيزوّد، و [[set]] بيستبدل.
- [[maintenance start]] مرة على كل ريبو كبير، وانساه.
- قيس الأول: [[count-objects -vH]] و [[GIT_TRACE_PERFORMANCE=1 git status]].`,
          deep: {
            why: R`git اتعمل على أساس إن كل واحد عنده كل حاجة. ده ممتاز لحد ما الريبو يوصل جيجات. Microsoft و Google ضافوا الحاجات دي عشان ريبو Windows و Android يفضلوا git عادي، وانت بتستفيد منها في أي monorepo.`,
            how: R`partial clone: العميل بيبعت فلتر، والسيرفر بيبعت pack ناقص، وgit بيعلّم الـ remote إنه promisor. أي object ناقص بيتطلب منه وقتها. sparse-checkout: بيعلّم صفوف في الـ index بـ [[skip-worktree]]، فالأوامر بتعرف إن غياب الملف مقصود مش مسح. الاتنين منفصلين: واحد على المخزن، وواحد على الديسك.`,
            when: R`لما الـ clone ياخد دقايق، أو [[git status]] أكتر من ثانية، أو انت شغال على فولدر واحد من ٣٠. ريبو 50MB مش محتاج أي حاجة من دي.`,
            mistakes: R`**[[--depth 1]] وبعدها [[git rebase main]] أو [[git describe]]:** نتايج غلط أو [[no merge base]].

**[[sparse-checkout set]] وانت قاصد تزوّد:** المجلد القديم بيختفي من الديسك. مراحش، [[add]] بترجّعه.

**[[--filter]] على سيرفر مبيدعمهوش:** [[filtering not recognized by server, ignoring]]، وبينزّل كله. على سيرفرك: [[uploadpack.allowFilter true]].

**[[maintenance start]] على ريبو على فلاشة أو network drive:** الجدول بيفشل كل ساعة في صمت. [[unregister]] لما تنقل الريبو.`,
          },
          ref: [
            { t: "git-maintenance", url: "https://git-scm.com/docs/git-maintenance" },
            { t: "git-backfill", url: "https://git-scm.com/docs/git-backfill" },
            { t: "git-sparse-checkout", url: "https://git-scm.com/docs/git-sparse-checkout" },
            { t: "partial clone", url: "https://git-scm.com/docs/partial-clone" },
            { t: "git-clone", url: "https://git-scm.com/docs/git-clone" },
            { t: "scalar", url: "https://git-scm.com/docs/scalar" },
          ],
          pre: ["git/shallow clone و sparse-checkout", "git/git gc و repack و verify-pack"],
          practice: [
            { lvl: 'سريع', t: R`اختار الـ clone لكل واحد، وقول ليه: (أ) CI بيشغّل اختبارات على كل push. (ب) CI بيعمل رقم إصدار بـ [[git describe]]. (ج) مصمم عايز فولدر [[assets]] بس. (د) انت، هتشتغل سنة، والريبو 6GB.`, done: R`٤ أوامر، ومعاهم سبب مرتبط باللي ناقص في كل نوع.`, sol: R`- **(أ)** [[git clone --depth 1 URL]]. بيترمي، ومفيش حد هيسأل عن التاريخ.
- **(ب)** [[git clone --filter=blob:none URL]]. [[describe]] محتاج كل الـ commits والـ tags. مع [[--depth 1]] بيقول [[fatal: No names found, cannot describe anything]].
- **(ج)** [[git clone --filter=blob:none --sparse URL && git sparse-checkout set assets]].
- **(د)** [[git clone --filter=blob:none URL]] وبعدها [[git maintenance start]]. [[log]] و [[blame]] صح، والمحتوى القديم بينزل لما تحتاجه.

في GitHub Actions: [[actions/checkout]] بـ [[fetch-depth: 1]] هو (أ) وهو العادي، و [[filter: blob:none]] و [[fetch-depth: 0]] هما (ب).` },
            { lvl: 'سريع', t: R`زميلك بيقول: «[[git log -- README.md]] بيقول إن الملف اتعمل امبارح، وانا متأكد إنه من سنة». إيه السؤال اللي تسأله، وإيه الأمر اللي يثبت، والحل؟`, done: R`[[git rev-parse --is-shallow-repository]] طبع [[true]]، وبعد الحل الـ log بقى صح.`, sol: R`«نزّلته إزاي؟» غالبًا [[--depth]].

~~~text git log --oneline ثم --is-shallow-repository ثم cat .git/shallow
a72fbaf day 9: new hero, api tweak
true
a72fbaf8846bbc439ec2288d99ff1533ed8e140f
~~~

~~~text git fetch --unshallow
9
  origin/HEAD -> origin/main
  origin/main
~~~

٩ commits بقوا موجودين. بس لاحظ: [[feat/search]] لسه مش ظاهر، لأن [[--depth]] معاه [[--single-branch]]. كمّلها:

~~~text git switch feat/search قبل وبعد
fatal: invalid reference: feat/search
Switched to a new branch 'feat/search'
branch 'feat/search' set up to track 'origin/feat/search'.
~~~

لو الحجم هو السبب إنه استخدم [[--depth]]، ادّيله [[--filter=blob:none]].` },
            { lvl: 'تطبيق', t: R`انت في فريق [[api]]، ومحتاج [[libs/auth]] معاه. نزّل المجلدين بس، وبعدها خلّص مهمة في [[docs]] من غير ما تنزّل الباقي، وارجع زي الأول.`, done: R`في الآخر [[git sparse-checkout list]] فيه المجلدين، و commit الـ docs موجود.`, sol: R`~~~bash
git clone -q --filter=blob:none --sparse "$U" api && cd api
git sparse-checkout set services/api libs/auth
git status | tail -1                       # كام في المية موجود

git switch -c docs/fix
git sparse-checkout add docs
echo "more" >> docs/README.md
git commit -am "docs: more"
git switch main
git sparse-checkout set services/api libs/auth
git sparse-checkout list
~~~

محتاج تقرا ملف واحد بس من مجلد مخفي؟ من غير ما تضيفه:

~~~text cat docs/README.md ثم git show HEAD:docs/README.md ثم git grep في HEAD
cat: docs/README.md: No such file or directory
# docs
HEAD:docs/README.md:1:# docs
HEAD:docs/src/f1.txt:1:docs file 1
~~~

القايمة للـ worktree كله مش للفرع: تغيير الفرع مبيغيّرهاش. لو بتتنقل كتير بين شكلين، اعمل worktree لكل واحد: كل worktree ليه قايمته.` },
            { lvl: 'تطبيق', t: R`صلّح: على ويندوز من Git Bash، كتبت [[git sparse-checkout set --no-cone '/*' '!/assets/']] عشان تخفي [[assets]]، ولسه موجود، ومن ساعتها كل أمر بيطبع [[unrecognized pattern]].`, done: R`[[git sparse-checkout list]] فيه [[!/assets/]] بالظبط، والمجلد اختفى.`, sol: R`~~~text git sparse-checkout list
/*
!C:/Program Files/Git/assets/
~~~

Git Bash شاف [[/assets/]] وافتكره مسار لينكس، فحوّله لمسار ويندوز **قبل** ما يوصل لـ git. بيحصل مع أي معامل بيبدأ بـ [[/]].

~~~text MSYS_NO_PATHCONV=1 git sparse-checkout set --no-cone '/*' '!/assets/'
/*
!/assets/
README.md
docs
libs
package.json
services
~~~

من PowerShell المشكلة مش موجودة. وبديل من غير المتغير: اكتب القواعد في ملف، [[git sparse-checkout set --no-cone --stdin < rules.txt]].

نفس الفخ بيقابلك في [[docker run -v /app]] و [[docker exec … ls /srv]].

و [[--no-cone]] آخر حل: أبطأ، وقواعده زي [[.gitignore]] فبتتلخبط. لو تقدر توصف اللي عايزه بمجلدات، استخدم العادي (cone).` },
            { lvl: 'تحدي', t: R`اكتب [[clone-cost.sh URL]]: ينزّل الريبو بـ ٤ طرق في فولدر مؤقت، ويطبع جدول: الوقت، والحجم، وعدد الـ commits، وهل [[git describe]] شغال. وبعدها ينضّف.`, done: R`٤ صفوف، والفولدر المؤقت مش موجود بعدها، حتى لو وقفته بـ Ctrl+C.`, sol: R`~~~bash clone-cost.sh
#!/bin/sh
# clone-cost.sh <URL>: نفس الريبو بأربع طرق clone: الوقت والحجم واللي بيشتغل بعدها
url=$__{1:?اكتب رابط الريبو}
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT INT TERM
printf '%-28s %4s %10s %8s  %s\n' MODE SEC SIZE_KB COMMITS DESCRIBE
for mode in "" "--depth 1" "--filter=blob:none" "--filter=tree:0"; do
  dir="$tmp/r"; rm -rf "$dir"; start=$(date +%s)
  git clone -q $mode "$url" "$dir" 2> "$tmp/err" || { cat "$tmp/err" >&2; exit 1; }   # $mode من غير quotes عن قصد
  sec=$(( $(date +%s) - start ))
  size=$(git -C "$dir" count-objects -v | awk '/^size(-pack)?:/ { s += $2 } END { print s }')
  if git -C "$dir" describe --tags > /dev/null 2>&1; then d=yes; else d=no; fi
  printf '%-28s %4s %10s %8s  %s\n' "$__{mode:-(كامل)}" "$sec" "$size" "$(git -C "$dir" rev-list --count HEAD)" "$d"
done
~~~

~~~text sh clone-cost.sh file:///.../mono.git
MODE                          SEC    SIZE_KB  COMMITS  DESCRIBE
(كامل)                      1        409        9  yes
--depth 1                       1          9        1  no
--filter=blob:none              1         16        9  yes
--filter=tree:0                 1         13        9  yes
~~~

- الأوقات هنا صغيرة لأن السيرفر على نفس الجهاز. جرّبه على ريبو من GitHub: [[https://github.com/expressjs/express]].
- **[[trap … EXIT INT TERM]]:** التنضيف بيحصل في كل الحالات. من غيره بتلاقي جيجات في [[/tmp]].
- **[[describe]]** بيفرّق بين [[--depth 1]] والباقي: ده اللي بيوقّع build بيحسب رقم الإصدار.
- **[[date +%s]]** ثواني كاملة، عشان الماك مفيهوش [[%N]].

شغّله قبل ما تغيّر إعداد الـ CI، وحط الجدول في الـ PR. ده أحسن من «حاسس إنه أسرع».` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main m && cd m && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
mkdir api web docs; echo 1 > api/a; echo 1 > web/w; echo 1 > docs/d; echo r > README.md; git add .; git commit -qm one; for i in 2 3; do echo $i > web/w; git commit -qam $i; done
git tag -a v1 -m v1 HEAD~2; cd ..; git clone -q --bare m m.git; git -C m.git config uploadpack.allowFilter true; U="file://$(pwd)/m.git"
git clone -q --depth 1 "$U" d; git -C d log --format=%s -- README.md; git -C d describe > /dev/null 2>&1; echo "describe=$?"
git clone -q --filter=blob:none --sparse "$U" s; cd s; git log --format=%s -- README.md; git describe | cut -d- -f1
LC_ALL=C ls | tr '\n' ' '; echo; git sparse-checkout set api; git sparse-checkout add docs; git sparse-checkout list | tr '\n' ' '; echo; LC_ALL=C ls | tr '\n' ' '; echo
mkdir web; echo x > web/n; git add web/n 2> /dev/null; echo "add=$?"; rm -rf web
git rev-list --objects --all --missing=print | grep -c '^?'
git maintenance run --task=prefetch; git for-each-ref --format='%(refname)' refs/prefetch
git sparse-checkout disable; LC_ALL=C ls | tr '\n' ' '`, expect: [R`3`, R`describe=128`, R`one`, R`v1`, R`README.md`, R`api docs`, R`README.md api docs`, R`add=1`, R`refs/prefetch/remotes/origin/main`, R`README.md api docs web`] },
          ],
        },
        {
          cmd: "GIT_DIR و GIT_WORK_TREE و GIT_INDEX_FILE",
          title: "متغيّرات البيئة (١): المخزن فين، والملفات فين، ومين بيعمل الـ commit، من غير ما تلمس أي إعداد",
          learn: R`تشغّل git على ريبو من أي مكان، وتاخد نسخة من شغلك من غير ما تلمس الـ index، وتخلّي الـ CI يعمل commit بهوية مؤقتة، وتحل hook بيقرا الريبو الغلط.`,
          out: R`سكربت [[snap.sh]] بيحفظ كل اللي قدامك في commit جانبي ومحدش بيحس، و diff لملفات JSON بالمفاتيح بدل السطور.`,
          desc: R`أي أمر git قبل ما يشتغل بيسأل: المخزن فين؟ الملفات فين؟ الـ index فين؟ مين المستخدم؟ الإجابة العادية بيلاقيها لوحده، ومتغيّر البيئة بيغيّرها **للأمر ده بس**.

ده مش للاستخدام اليومي. ده للسكربتات والـ hooks والـ CI، وللحظة اللي git يتصرف فيها بغرابة والسبب متغيّر حد سابه.`,
          example: R`GIT_DIR=/srv/git/shop.git git log --oneline -3
GIT_DIR=~/shop/.git GIT_WORK_TREE=~/shop git status -s
GIT_INDEX_FILE=/tmp/idx git add -A
GIT_AUTHOR_NAME=Mona GIT_AUTHOR_EMAIL=mona@example.com git commit -m "fix: total"
GIT_PAGER=cat git log -5
git --no-pager diff
env | grep ^GIT_`,
          lines: [
            R`شغّل الأمر على المخزن ده، مهما كنت واقف فين.`,
            R`المخزن هنا، والملفات هنا. الاتنين مع بعض، وإلا git هيفتكر الفولدر الحالي هو المشروع.`,
            R`جهّز commit في index تاني مؤقت. الـ index بتاعك متلمسش.`,
            R`اكتب الـ commit ده باسم منى. اللي عمله فعلًا (committer) لسه انت.`,
            R`اطبع على طول من غير [[less]]. للسكربتات.`,
            R`نفس الفكرة بخيار بدل متغيّر.`,
            R`أول أمر لما git يتصرف غلط من غير سبب: فيه متغيّر متساب؟`,
          ],
          try: R`من بره فولدر المشروع، وبدون [[cd]]: اطبع الحالة القصيرة لريبو [[shop]] بتلات طرق مختلفة. وبعدها جرّب [[GIT_DIR]] لوحده وشوف هيقول إيه.`,
          sol: R`~~~text التلات طرق
 M src/a.js
 M src/a.js
 M src/a.js
~~~

~~~text GIT_DIR لوحده
 D docs/README.md
 D src/A2.JS
 D src/[x].js
 D src/a.js
?? shop/
~~~

كل الملفات [[ D]]: لما بتحدد المخزن بس، git بيعتبر الفولدر **الحالي** هو المشروع، ومش لاقي فيه ولا ملف. لو عملت [[git add -A]] هنا و commit، هتمسح المشروع كله في commit. [[git -C]] هو الأبسط، واستخدمه دايمًا إلا لو المخزن والملفات في مكانين مختلفين فعلًا.`,
          teach: R`## المعمل

~~~bash
cd ~/lab/gitdeep && mkdir s8 && cd s8
git init -q shop && cd shop && mkdir src docs
echo one > src/a.js; echo "# docs" > docs/README.md; echo '*' > 'src/[x].js'; echo A > src/A2.JS
git add . && git commit -qm init && echo two >> src/a.js
~~~

متغيّر قبل الأمر ([[X=1 git …]]) بيعيش للأمر ده بس. في PowerShell: [[$env:GIT_PAGER='cat'; git log; Remove-Item Env:GIT_PAGER]]، وخد بالك إنه بيفضل لحد ما تشيله.

---

## ١. أماكن الريبو

| المتغيّر | بيحدد إيه | زي |
|---|---|---|
| [[GIT_DIR]] | المخزن (مجلد [[.git]]) | [[git --git-dir]] |
| [[GIT_WORK_TREE]] | جذر الملفات | [[git --work-tree]] أو [[core.worktree]] |
| [[GIT_INDEX_FILE]] | ملف الـ index | مفيش خيار |
| [[GIT_OBJECT_DIRECTORY]] | الـ objects الجديدة تتكتب فين | مفيش خيار |
| [[GIT_ALTERNATE_OBJECT_DIRECTORIES]] | مخازن تانية يقرا منها | [[objects/info/alternates]] |
| [[GIT_CEILING_DIRECTORIES]] | متطلعش تدوّر فوق الفولدر ده | مفيش خيار |
| [[GIT_NAMESPACE]] | أسامي معزولة جوه نفس المخزن | [[git --namespace]] |

### إزاي git بيلاقي المخزن

بيطلع فولدر فولدر لحد ما يلاقي [[.git]]. عشان كده شغال من جوه [[src/]]:

~~~text cd shop/src ثم git rev-parse --git-dir --show-toplevel --show-prefix --is-inside-work-tree
C:/lab/shop/.git
C:/lab/shop
src/
true
~~~

وده ساعات مشكلة: فولدر مؤقت جوه المشروع، وسكربت فيه بيشغّل git، فبيشتغل على **مشروعك**. السقف بيوقفه:

~~~text GIT_CEILING_DIRECTORIES=.../shop/tmp git rev-parse --show-toplevel من shop/tmp/job
fatal: not a git repository (or any of the parent directories): .git
~~~

السقف لازم يبقى مسار كامل، ومبيتحسبش هو نفسه ولا اللي فوقه.

### المخزن في مكان والملفات في مكان

ده اللي بيعمله deploy من سيرفر bare، وأداة الـ dotfiles في مشاريع الوحدة:

~~~text git --git-dir=shop/.git --work-tree=build checkout -f main ثم ls build
Already on 'main'
src
top.js
~~~

الثابت منه يتكتب في الـ config: [[git config core.worktree PATH]] (نسبي لمجلد [[.git]]). وعند الـ init: [[git init --separate-git-dir=store/app.git app]] بيحط المخزن بره، ويسيب ملف [[.git]] فيه سطر:

~~~text cat app/.git
gitdir: C:/lab/store/app.git
~~~

---

## ٢. [[GIT_INDEX_FILE]]: index تاني

الـ commit بيتبني من الـ index. اديله index مؤقت، وتقدر تعمل commit كامل من غير ما المستخدم يحس:

~~~bash snap.sh
#!/bin/sh
# snap.sh: صورة كاملة للشغل الحالي كـ commit على ref خاص، من غير ما يلمس الـ index ولا الـ branch
set -e
idx=$(mktemp); trap 'rm -f "$idx"' EXIT
cp "$(git rev-parse --git-path index)" "$idx"
export GIT_INDEX_FILE="$idx"
git add -A
tree=$(git write-tree)
commit=$(git commit-tree "$tree" -p HEAD -m "snap $(date +%F)")
git update-ref refs/snaps/last "$commit"
echo "snap: $(git rev-parse --short "$commit")"
~~~

~~~text git status -s ثم sh snap.sh ثم نفس الفحص، وبعدها محتوى الصورة
 M src/a.js
?? new.js
snap: ef66083
 M src/a.js
?? new.js
d2c4d54 init
snap 2026-12-20

 new.js   | 1 +
 src/a.js | 1 +
 2 files changed, 2 insertions(+)
~~~

الحالة زي ما هي، والـ log زي ما هو، والملف الجديد اللي مكانش متضاف موجود في الصورة. الأدوات اللي بتعمل «checkpoint» تلقائي شغالة كده.

> المسار النسبي في [[GIT_INDEX_FILE]] بيتحسب من **جذر المشروع**، حتى لو انت واقف في [[src/]]. ولازم الملف يكون index سليم أو مش موجود خالص. ملف فاضي من [[mktemp]] بيطلّع [[index file smaller than expected]]، فانسخ عليه الـ index الأول زي السكربت.

---

## ٣. مخازن بتشارك objects

~~~text GIT_OBJECT_DIRECTORY=../scratch-objects git hash-object -w --stdin ثم تدوّر عليه في المخزن العادي
9c595a6fb7692405a5c4a10e1caf93d7a5bd9c37
fatal: git cat-file: could not get object info
~~~

~~~text ونفس السؤال مع GIT_ALTERNATE_OBJECT_DIRECTORIES
blob
~~~

السيرفر بيعمل كده مع كل push: الـ objects بتنزل في مجلد جانبي، والـ hooks بتفحصها، ولو اترفضت المجلد بيترمي.

والنسخة الدايمة منها: [[git clone --shared]] و [[git clone --reference]]. الـ clone مبينسخش حاجة، وبيكتب مسار المخزن التاني:

~~~text git clone --shared shop shared ثم cat shared/.git/objects/info/alternates
C:/lab/shop/.git/objects
alternate: C:/lab/shop/.git/objects
~~~

**الخطر:** المخزن الأصلي ميعرفش إن حد معتمد عليه. امسح فيه فرع وشغّل [[gc --prune=now]]:

~~~text في النسخة المشاركة، بعد gc في الأصل
482392c big
d327718 a
Deleted branch tmp (was 482392c).
fatal: bad object HEAD
fatal: bad object HEAD
~~~

الريبو مات. عشان تفصل نسخة قبل ما ده يحصل:

~~~text git repack -a -d ثم امسح alternates ثم git fsck
d327718 a
~~~

أو من الأول: [[git clone --reference PATH --dissociate URL]]، بياخد الموجود محليًا وبعدها ينفصل لوحده.

---

## ٤. إزاي المسارات بتتقرا

| المتغيّر | بيعمل إيه | زي |
|---|---|---|
| [[GIT_LITERAL_PATHSPECS]] | [[*]] و [[ [ ]] حروف عادية | [[git --literal-pathspecs]] |
| [[GIT_GLOB_PATHSPECS]] | [[*]] متعدّيش [[/]]، و [[**]] تعدّي | [[git --glob-pathspecs]] |
| [[GIT_NOGLOB_PATHSPECS]] | من غير أنماط، إلا لو كتبت [[:(glob)]] | [[git --noglob-pathspecs]] |
| [[GIT_ICASE_PATHSPECS]] | من غير تفرقة كبير وصغير | [[git --icase-pathspecs]] |

~~~text git ls-files '*.md' ثم بـ GIT_GLOB_PATHSPECS=1 ثم '**/*.md'
docs/README.md
--
--
docs/README.md
~~~

~~~text git ls-files '*.js' ثم بـ GIT_ICASE_PATHSPECS=1
src/[x].js
src/a.js
--
src/A2.JS
src/[x].js
src/a.js
~~~

في سكربت بياخد اسم ملف من مستخدم، شغّله بـ [[GIT_LITERAL_PATHSPECS=1]]. من غيره، ملف اسمه [[*]] يبقى «كل الملفات».

---

## ٥. مين وإمتى، وبأنهي إعدادات

| المتغيّر | بيعمل إيه |
|---|---|
| [[GIT_AUTHOR_NAME]] و [[GIT_AUTHOR_EMAIL]] و [[GIT_AUTHOR_DATE]] | مين كتب التعديل وإمتى |
| [[GIT_COMMITTER_NAME]] و [[GIT_COMMITTER_EMAIL]] و [[GIT_COMMITTER_DATE]] | مين عمل الـ commit نفسه |
| [[GIT_CONFIG_GLOBAL]] | ملف إعدادات بدل [[~/.gitconfig]] |
| [[GIT_CONFIG_SYSTEM]] | ملف بدل إعدادات الجهاز |
| [[GIT_CONFIG_NOSYSTEM]] | تجاهل إعدادات الجهاز خالص |
| [[GIT_CONFIG_COUNT]] مع [[GIT_CONFIG_KEY_0]] و [[GIT_CONFIG_VALUE_0]] | إعدادات من البيئة، زي [[git -c]] |

~~~text commit بهوية من البيئة بس
Mona <mona@example.com> 2026-12-01 10:00:00 +0200
CI <ci@example.com>
~~~

~~~text GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=user.name GIT_CONFIG_VALUE_0=CI-Bot git var GIT_AUTHOR_IDENT
CI-Bot <ahmed@example.com> 1797731446 +0200
~~~

متغيّر فاضي مش زي مش موجود، وده بيحصل في الـ CI لما secret اسمه اتغيّر:

~~~text GIT_AUTHOR_NAME= git commit --allow-empty -m x
fatal: empty ident name (for <ahmed@example.com>) not allowed
~~~

عايز تتأكد إن اختباراتك مش معتمدة على إعدادات جهازك: [[GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1 npm test]].

---

## ٦. محرر و pager و diff

| المتغيّر | بيعمل إيه |
|---|---|
| [[GIT_EDITOR]] | المحرر للرسايل. قبل [[core.editor]] و [[VISUAL]] و [[EDITOR]] |
| [[GIT_SEQUENCE_EDITOR]] | محرر قايمة [[rebase -i]] بس |
| [[GIT_PAGER]] | برنامج عرض الطويل. قبل [[core.pager]] و [[PAGER]] |
| [[GIT_EXTERNAL_DIFF]] | برنامج يعمل الـ diff بدل git. زي [[diff.external]] |
| [[GIT_DIFF_OPTS]] | عدد سطور السياق: [[-u5]] أو [[--unified=5]] |
| [[GIT_DIFF_PATH_COUNTER]] | جاي لبرنامجك: رقم الملف الحالي |
| [[GIT_DIFF_PATH_TOTAL]] | جاي لبرنامجك: عدد الملفات |
| [[GIT_MERGE_VERBOSITY]] | الكلام مع الـ merge من 0 لـ 5 |

~~~text مين بيكسب؟ git var GIT_PAGER بأربع أشكال
head -2
cat
more
most
~~~

[[GIT_PAGER]] فاضي يعني [[cat]]: اطبع على طول. زي [[git --no-pager]] أو [[-P]]. والعكس [[git -p]]: شغّل الـ pager حتى للي مبيستخدمهوش، زي [[git -p status]].

في سكربت بيعمل commit، لو git فتح محرر هيعلّق للأبد. [[GIT_EDITOR=true]] بيوافق على الرسالة الجاهزة. [[GIT_EDITOR=false]] بيوقّع بدل ما يعلّق:

~~~text GIT_EDITOR='echo msg-from-editor >' git commit ثم GIT_EDITOR=false git commit
msg-from-editor
error: there was a problem with the editor 'false'
Please supply the message using either -m or -F option.
~~~

### diff ببرنامجك

git بينده البرنامج مرة لكل ملف، بـ ٧ معاملات: المسار، والملف القديم و hash و mode، والجديد و hash و mode.

~~~bash extdiff.sh
#!/bin/sh
echo "[$GIT_DIFF_PATH_COUNTER/$GIT_DIFF_PATH_TOTAL] $1 ($4 -> $7)"
echo "    كان $(wc -l < "$2" | tr -d ' ') سطر وبقى $(wc -l < "$5" | tr -d ' ')"
~~~

~~~text GIT_EXTERNAL_DIFF=../extdiff.sh git diff
[1/2] docs/README.md (100644 -> 100644)
    كان 1 سطر وبقى 2
[2/2] src/a.js (100644 -> 100644)
    كان 2 سطر وبقى 3
~~~

بيشتغل مع [[git diff]] بس. [[git log -p]] و [[git show]] محتاجين [[--ext-diff]]. و [[git diff --no-ext-diff]] بيرجّع العادي، وحطها في أي سكربت بيقرا ناتج [[git diff]]، لأن المستخدم ممكن يكون مركّب أداة.

---

## ٧. git نفسه، وشوية متفرقات

| المتغيّر | بيعمل إيه |
|---|---|
| [[GIT_EXEC_PATH]] | فين برامج git الداخلية. اعرضه بـ [[git --exec-path]] |
| [[GIT_TEMPLATE_DIR]] | قالب [[git init]]. فاضي: من غير hooks نموذجية |
| [[GIT_DEFAULT_HASH]] | [[sha256]]: الريبوهات الجديدة بالنوع ده |
| [[GIT_REFLOG_ACTION]] | الكلام اللي بيتكتب في الـ reflog |
| [[GIT_FLUSH]] | [[1]]: اطبع كل سطر أول ما يجهز. لبرنامج بيكلّم [[cat-file --batch]] |
| [[GIT_OPTIONAL_LOCKS]] | [[0]]: متقفلش الـ index. لبرنامج بيعمل [[git status]] كل ثانية |
| [[GIT_TERMINAL_PROMPT]] | [[0]]: متسألش عن باسورد، اقع. للـ CI |

~~~text GIT_REFLOG_ACTION=deploy-bot git reset --soft HEAD ثم git reflog -2
4d31dc1 HEAD@{0}: deploy-bot: updating HEAD
4d31dc1 HEAD@{1}: commit: msg-from-editor
~~~

سكربت بيعمل reset أو rebase؟ حط اسمه هنا، واللي هيدوّر في الـ reflog بعد أسبوع هيعرف مين عملها.

[[GIT_DEFAULT_HASH=sha256]] (أو [[git init --object-format=sha256]]) بيعمل ريبو hashes بتاعته ٦٤ حرف. مبيتكلمش مع ريبو sha1، و GitHub مبيقبلوش، فمتستخدمهوش في مشروع عادي.

ولو GIT_EXEC_PATH غلط (بيحصل لما نسختين git يتلخبطوا)، جزء من الأوامر بيشتغل وجزء لأ:

~~~text GIT_EXEC_PATH=/nope git status -s ثم git submodule status
git: 'submodule' is not a git command. See 'git --help'.
~~~

### أمر git بتاعك

أي برنامج اسمه [[git-NAME]] في الـ PATH بقى أمر [[git NAME]]:

~~~text برنامج git-hi في مجلد على الـ PATH، ثم git hi ali
hi from git-hi ali
~~~

---

## ٨. الفخ: الـ hook بيقرا الريبو الغلط

git بيحط المتغيّرات دي للـ hooks اللي بيشغّلها. [[pre-commit]] بيقرا نسخة مكتبة جنبه:

~~~bash .git/hooks/pre-commit
#!/bin/sh
echo "lib: $(git -C ../libx log -1 --format=%s)"
~~~

~~~text نفس الـ hook: commit من المشروع، وبعدها من worktree جنبه
lib: v2.1
lib: init
~~~

المكتبة آخر commit فيها [[v2.1]]. في الـ worktree طبع [[init]]، وده من **مشروعك**. السبب: هناك git بيصدّر [[GIT_DIR]] بمسار كامل، والمتغيّر أقوى من [[-C]].

git عنده قايمة بالمتغيّرات اللي تخص ريبو واحد:

~~~text git rev-parse --local-env-vars
GIT_ALTERNATE_OBJECT_DIRECTORIES
GIT_CONFIG
GIT_CONFIG_PARAMETERS
GIT_CONFIG_COUNT
GIT_OBJECT_DIRECTORY
GIT_DIR
GIT_WORK_TREE
GIT_IMPLICIT_WORK_TREE
GIT_GRAFT_FILE
GIT_INDEX_FILE
GIT_NO_REPLACE_OBJECTS
GIT_REPLACE_REF_BASE
GIT_PREFIX
GIT_SHALLOW_FILE
GIT_COMMON_DIR
~~~

فالحل: شيلها قبل أي ريبو تاني.

~~~text الـ hook بعد التصليح، من الـ worktree
#!/bin/sh
clean() { (unset $(git rev-parse --local-env-vars); exec "$@"); }
echo "lib: $(clean git -C ../libx log -1 --format=%s)"
lib: v2.1
~~~

ده سبب اختبارات بتنجح من الترمنال وتقع لما تتشغّل من hook: الاختبار بيعمل [[git init]] في فولدر مؤقت، والمتغيّر بيوديه لمشروعك.

## الخلاصة

- [[git -C DIR]] الأول. [[GIT_DIR]] من غير [[GIT_WORK_TREE]] فخ.
- [[GIT_INDEX_FILE]] يعمل commit من غير ما يلمس شغلك.
- CI: هوية من [[GIT_AUTHOR_*]] و [[GIT_COMMITTER_*]]، و [[GIT_TERMINAL_PROMPT=0]].
- hook بيكلّم ريبو تاني: [[unset $(git rev-parse --local-env-vars)]].
- حاجة غريبة؟ [[env | grep ^GIT_]].`,
          deep: {
            why: R`git كان في الأول مجموعة برامج صغيرة بتنده بعضها، والمتغيّرات هي اللي بتوصّل الحالة من برنامج للتاني. لسه كده لحد النهارده مع الـ hooks وأوامر الـ alias، فلازم تعرف إنها بتورث.`,
            how: R`الترتيب: خيار على السطر ([[--git-dir]])، وبعده المتغيّر، وبعده الـ config، وبعده البحث أو القيمة الأصلية. والـ process الابن بياخد نسخة من متغيّرات الأب. عشان كده [[export GIT_DIR]] في ترمنال بيأثر على كل أمر git بعدها، في أي فولدر، وعلى كل سكربت بتشغّله من نفس الترمنال.`,
            when: R`سكربت أو hook أو CI أو سيرفر. لو لقيت نفسك بتكتب [[GIT_DIR]] بإيدك كل يوم، انت عايز [[git worktree]] أو [[alias]].`,
            mistakes: R`**[[export GIT_DIR=...]] في [[.bashrc]]:** كل ريبو على الجهاز بقى نفس الريبو.

**[[GIT_DIR]] لوحده ومعاه [[add -A]]:** commit بيمسح كل حاجة.

**[[git clone --shared]] كطريقة توفير مساحة دايمة:** أول gc في الأصل ممكن يقتل النسخ.

**تفتكر إن [[-C]] بيكسب المتغيّر:** لأ. العكس.

**سكربت بيقرا [[git diff]] من غير [[--no-ext-diff]]:** بيقع عند اللي عنده أداة diff.`,
          },
          ref: [
            { t: "Pro Git 10.8: Environment Variables", url: "https://git-scm.com/book/en/v2/Git-Internals-Environment-Variables" },
            { t: "git: ENVIRONMENT VARIABLES", url: "https://git-scm.com/docs/git#_environment_variables" },
            { t: "git-rev-parse", url: "https://git-scm.com/docs/git-rev-parse" },
            { t: "gitglossary: pathspec", url: "https://git-scm.com/docs/gitglossary#Documentation/gitglossary.txt-aiddefpathspecapathspec" },
          ],
          pre: ["git/git hash-object و write-tree و commit-tree"],
          practice: [
            { lvl: 'سريع', t: R`سيرفر الـ build عنده المخزن bare بس في [[shop.git]]. طلّع ملفات main في فولدر [[build]] من غير clone ومن غير ما فولدر [[.git]] يظهر هناك. بطريقتين.`, done: R`[[ls -a build]] فيه الملفات ومفيهوش [[.git]].`, sol: R`~~~text الأولى: checkout بـ work-tree
Already on 'main'
src
top.js
~~~

~~~text التانية: git archive
src/
src/a.js
top.js
~~~

[[git archive main | tar -x -C build]] بيفكها. الفرق:

- [[checkout]] بيكتب في index المخزن، فالمرة الجاية بيعدّل المتغيّر بس، **وبيمسح** اللي اتمسح. أنسب لـ deploy متكرر.
- [[archive]] مبيلمسش حاجة في المخزن، ومبيمسحش القديم من [[build]]. أنسب لنسخة نضيفة كل مرة في فولدر جديد.` },
            { lvl: 'سريع', t: R`سكربت في الـ CI بيعمل commit لملف متولّد، وبيقع بـ [[Please tell me who you are]]. خلّيه يعمل الـ commit باسم [[ci-bot]] من غير [[git config --global]].`, done: R`[[git log -1 --format='%an / %cn']] بيطبع [[ci-bot / ci-bot]]، و [[git config user.name]] زي ما كان.`, sol: R`~~~bash
export GIT_AUTHOR_NAME=ci-bot GIT_AUTHOR_EMAIL=ci@example.com
export GIT_COMMITTER_NAME=ci-bot GIT_COMMITTER_EMAIL=ci@example.com
git commit -m "chore: update api types"
~~~

أو لأمر واحد: [[git -c user.name=ci-bot -c user.email=ci@example.com commit -m "…"]]، وده بيحط الاتنين مع بعض.

لو حطيت الـ author بس، الـ committer لسه ناقص، ونفس الخطأ.

ليه مش [[--global]]؟ على runner بيتمسح مش فارقة. على جهاز ثابت بيشغّل كذا مشروع، انت غيّرت هوية الكل.` },
            { lvl: 'تطبيق', t: R`شغّل [[snap.sh]]، وبعدها ارمي كل شغلك ([[git restore .]] وامسح الملف الجديد)، ورجّعه من الصورة. وقول: الصورة دي هتترفع مع [[git push]]؟ وهتتمسح إمتى؟`, done: R`[[git status -s]] بعد الرجوع زي قبل الرمي بالظبط.`, sol: R`~~~text الرمي، وبعده git restore -s refs/snaps/last -- .
 M src/a.js
?? new.js
~~~

الفحص الأول بعد الرمي طلع فاضي (الشغل راح)، فاللي باين هو الفحص التاني بعد الرجوع: التعديل والملف الجديد.

**بتترفع؟** لأ. [[git push]] بيرفع [[refs/heads]] و tags بس. عشان كده مش في [[git branch]] كمان.

**بتتمسح إمتى؟** مش هتتمسح: ليها ref، والـ gc مبيمسحش حاجة ليها اسم. بس كل تشغيلة بتكتب فوق [[refs/snaps/last]]، والقديمة بتبقى من غير اسم. عايز تاريخ؟ [[refs/snaps/$(date +%s)]]، وامسح القديم بـ [[git for-each-ref refs/snaps]].

ليه مش [[git stash]]؟ الـ stash بيرجّع الملفات لآخر commit، يعني محرّرك والسيرفر اللي شغال هيحسوا. هنا مفيش ملف اتغيّر.` },
            { lvl: 'تطبيق', t: R`صلّح: اختبارات المشروع بتعمل [[git init]] في فولدر مؤقت وبتنجح. حطيتها في [[pre-commit]]، ومن ساعتها بتلاقي commits اسمها [[test commit]] في مشروعك نفسه، لما تشتغل من worktree.`, done: R`نفس الـ hook من الـ worktree ميغيّرش [[git log]] بتاع المشروع.`, sol: R`**التشخيص:** سطر في أول الـ hook: [[env | grep ^GIT_ >&2]]. هتلاقي [[GIT_DIR]] و [[GIT_INDEX_FILE]] متصدّرين.

الاختبار بيعمل [[git init /tmp/x && cd /tmp/x && git commit]]. [[GIT_DIR]] موجود، فالـ commit راح لمشروعك، مهما كان الـ [[cd]].

~~~bash .git/hooks/pre-commit
#!/bin/sh
unset $(git rev-parse --local-env-vars)
npm test
~~~

المعمل على نفس الفكرة، بريبو مكتبة:

~~~text قبل: السطر التاني من المشروع نفسه، مش المكتبة
lib: v2.1
lib: init
~~~

~~~text بعد
#!/bin/sh
clean() { (unset $(git rev-parse --local-env-vars); exec "$@"); }
echo "lib: $(clean git -C ../libx log -1 --format=%s)"
lib: v2.1
~~~

- الـ [[unset]] جوه قوسين ([[( … )]]) لما تحتاج المتغيّرات بعدها في نفس الـ hook، زي [[git diff --cached]] اللي لازم يقرا [[GIT_INDEX_FILE]] مع [[commit -a]].
- وفي الاختبار نفسه كمان، عشان ينفع من أي مكان: امسح المتغيّرات في أوله.
- الـ commits الغلط اللي دخلت: [[git reflog]] و [[reset]].` },
            { lvl: 'تحدي', t: R`حد رتّب مفاتيح [[config.json]] وعمل format، وغيّر قيمتين. [[git diff]] بيقول الملف كله اتغيّر. اكتب برنامج diff بيقول القيم اللي اتغيّرت بس، وخلّيه يشتغل لوحده على [[*.json]].`, done: R`سطر لكل مفتاح اتغيّر، والملفات التانية بالـ diff العادي.`, sol: R`~~~text git diff العادي
 a.txt       | 2 +-
 config.json | 7 ++++++-
 2 files changed, 7 insertions(+), 2 deletions(-)
diff --git a/config.json b/config.json
index 3a714d5..d2274ce 100644
--- a/config.json
+++ b/config.json
@@ -1 +1,6 @@
-{"name":"shop","port":3000,"db":{"host":"localhost","pool":5}}
+{
+  "db": { "host": "db.internal", "pool": 5 },
+  "port": 3000,
+  "name": "shop",
+  "debug": true
+}
~~~

~~~js jsondiff.mjs
// jsondiff.mjs: diff لملفات JSON بالمفاتيح، مش بالسطور. git بينده بـ: path old old-hex old-mode new new-hex new-mode
import { readFileSync } from 'node:fs';
const [path, oldFile, , , newFile] = process.argv.slice(2);
const read = (f) => (f === '/dev/null' || f === 'nul' ? '' : readFileSync(f, 'utf8'));
const flat = (v, key = '', out = new Map()) => {
  if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) flat(x, key ? $__bt$__{key}.$__{k}$__bt : k, out);
  else out.set(key, JSON.stringify(v));
  return out;
};
const { GIT_DIFF_PATH_COUNTER: n, GIT_DIFF_PATH_TOTAL: total } = process.env;
console.log($__bt[$__{n}/$__{total}] $__{path}$__bt);
if (path.endsWith('.json')) {
  const a = flat(JSON.parse(read(oldFile) || '{}')), b = flat(JSON.parse(read(newFile) || '{}'));
  for (const key of new Set([...a.keys(), ...b.keys()]))
    if (a.get(key) !== b.get(key)) console.log($__bt  $__{key}: $__{a.get(key) ?? '(مش موجود)'} -> $__{b.get(key) ?? '(اتمسح)'}$__bt);
} else console.log('  (مش JSON)');
~~~

~~~text GIT_EXTERNAL_DIFF='node ../jsondiff.mjs' git diff
[1/2] a.txt
  (مش JSON)
[2/2] config.json
  db.host: "localhost" -> "db.internal"
  debug: (مش موجود) -> true
~~~

السيرفر اتغيّر و [[debug]] اتفتح. دول اللي كانوا هيعدّوا في الـ review.

**لـ JSON بس:** المتغيّر بيمسك كل الملفات. الأدق driver بالاسم:

~~~text .gitattributes فيه *.json diff=json، و git config diff.json.command
diff --git a/a.txt b/a.txt
index 587be6b..975fbec 100644
--- a/a.txt
+++ b/a.txt
@@ -1 +1 @@
-x
+y
[1/2] config.json
  db.host: "localhost" -> "db.internal"
  debug: (مش موجود) -> true
~~~

[[.gitattributes]] بيتعمله commit، و [[diff.json.command]] لأ: كل واحد بيشغّلها عنده، لأنها أمر بيتنفّذ.

وخد بالك: ناتج البرنامج ده مش patch. [[git diff > fix.patch]] هيطلع كلام ميتطبّقش. استخدم [[--no-ext-diff]] للـ patches.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/gc"; printf '[user]\n\tname = ali\n\temail = ali@example.com\n[init]\n\tdefaultBranch = main\n[core]\n\tautocrlf = false\n' > gc
git init -q shop; cd shop; mkdir src; echo 1 > src/a.js; echo 1 > B.JS; git add .; git commit -qm init; echo 2 >> src/a.js; echo n > new.js; cd ..
GIT_DIR=shop/.git git status -s | grep -c '^ D'
GIT_DIR=shop/.git GIT_WORK_TREE=shop git status -s | tr '\n' ' '; echo; cd shop
idx="$(git rev-parse --git-dir)/tmp-idx"; cp .git/index "$idx"; export GIT_INDEX_FILE="$PWD/$idx"; git add -A; t=$(git write-tree); unset GIT_INDEX_FILE
git update-ref refs/snaps/last $(git commit-tree $t -p HEAD -m snap); git ls-tree -r --name-only refs/snaps/last | tr '\n' ' '; echo; git diff --cached --quiet; echo "index=$?"
GIT_ICASE_PATHSPECS=1 git ls-files '*.js' | tr '\n' ' '; echo
GIT_AUTHOR_NAME=mona GIT_AUTHOR_EMAIL=m@example.com git commit -q --allow-empty -m x; git log -1 --format='%an / %cn'
GIT_PAGER= git -c core.pager=more var GIT_PAGER
printf '#!/bin/sh\necho "ext $GIT_DIFF_PATH_COUNTER/$GIT_DIFF_PATH_TOTAL $1"\n' > ../x.sh; chmod +x ../x.sh; GIT_EXTERNAL_DIFF=../x.sh git diff
git init -q ../lib; git -C ../lib commit -q --allow-empty -m libmsg; git worktree add -q ../wt -b wt; cd ../wt
GIT_DIR=$(git rev-parse --absolute-git-dir) git -C ../lib log -1 --format=%s
(export GIT_DIR=$(git rev-parse --absolute-git-dir); unset $(git rev-parse --local-env-vars); git -C ../lib log -1 --format=%s)`, expect: [R`2`, R`M src/a.js ?? new.js`, R`B.JS new.js src/a.js`, R`index=0`, R`B.JS src/a.js`, R`mona / ali`, R`cat`, R`ext 1/1 src/a.js`, R`x`, R`libmsg`] },
          ],
        },
        {
          cmd: "GIT_TRACE و GIT_SSH_COMMAND",
          title: "متغيّرات البيئة (٢): شوف git بيعمل إيه فعلًا، واتحكم في الـ ssh والـ http",
          learn: R`تعرف ليه أمر git بطيء أو بيعلّق أو بيستخدم مفتاح غلط، بدل ما تخمّن: المتغيّر المناسب لكل سؤال، وإزاي تقرا ناتجه.`,
          out: R`جدول بكل أوامر git اللي اشتغلت من ورا alias واحد، مرتبة بالوقت، وسطر الـ ssh الحقيقي اللي git نفّذه.`,
          desc: R`[[git push]] واحد بيشغّل ٥ أو ٦ برامج وراه: ssh و [[pack-objects]] و hooks و credential helper. لما حاجة تقف، الرسالة بتكون عامة: [[Could not read from remote repository]].

[[GIT_TRACE=1]] بيطبع كل برنامج اشتغل وبأنهي معاملات. ومعاه عيلة: واحد للأداء، وواحد للبروتوكول، وواحد للـ HTTP. ومتغيّرات الشبكة بتخلّيك تجرّب مفتاح أو مهلة لأمر واحد، من غير ما تلمس الإعدادات.`,
          example: R`GIT_TRACE=1 git push
GIT_TRACE_PERFORMANCE=1 git status
GIT_TRACE_PACKET=1 git ls-remote origin
GIT_TRACE_CURL=1 git fetch
GIT_TRACE="$PWD/trace.log" git pull
GIT_SSH_COMMAND="ssh -i ~/.ssh/work -o IdentitiesOnly=yes" git fetch
GIT_HTTP_LOW_SPEED_LIMIT=1000 GIT_HTTP_LOW_SPEED_TIME=20 git fetch`,
          lines: [
            R`كل برنامج git شغّله، و alias اتفك لإيه.`,
            R`كل مرحلة خدت كام ثانية.`,
            R`الكلام بين git والسيرفر، سطر سطر.`,
            R`طلبات وردود الـ HTTP: الروابط والـ headers والحالة.`,
            R`اكتب في ملف بدل الشاشة. لازم مسار كامل.`,
            R`استخدم المفتاح ده بس، للأمر ده بس.`,
            R`أقل من 1000 بايت في الثانية لمدة ٢٠ ثانية؟ اقع بدل ما تعلّق.`,
          ],
          try: R`اعمل alias اسمه [[st]] لـ [[status -s]]، واستخدم [[GIT_TRACE]] عشان تثبت هو بينفّذ إيه. وبعدها اكتب نفس التتبّع في ملف.`,
          sol: R`~~~text GIT_TRACE=$PWD/../trace.log git st ثم cat ../trace.log، وبعدها بمسار نسبي
?? b
exec-cmd.c:266          trace: resolved executable dir: C:/Program Files/Git/ucrt64/bin
git.c:816               trace: exec: git-st
run-command.c:681       trace: run_command: git-st
run-command.c:963       trace: start_command: git-st
git.c:451               trace: alias expansion: st => status -s
git.c:889               trace: exec: git status -s
run-command.c:681       trace: run_command: git status -s
run-command.c:963       trace: start_command: git status -s
exec-cmd.c:266          trace: resolved executable dir: C:/Program Files/Git/ucrt64/libexec/git-core
git.c:506               trace: built-in: git status -s
warning: unknown trace value for 'GIT_TRACE': trace.log
         If you want to trace into a file, then please set GIT_TRACE
         to an absolute pathname (starting with /)
warning: unknown trace value for 'GIT_TRACE': trace.log
         If you want to trace into a file, then please set GIT_TRACE
         to an absolute pathname (starting with /)
?? b
~~~

السطر [[alias expansion: st => status -s]] هو الإجابة. ومع المسار النسبي git بيحذّر ومبيكتبش. (شلنا الوقت من أول السطور.)`,
          teach: R`## ١. أنهي متغيّر لأنهي سؤال

| المتغيّر | بيجاوب على |
|---|---|
| [[GIT_TRACE]] | إيه البرامج اللي اشتغلت؟ الـ alias بيعمل إيه؟ |
| [[GIT_TRACE_PERFORMANCE]] | الوقت راح في أنهي مرحلة؟ |
| [[GIT_TRACE_SETUP]] | git شغال على أنهي ريبو وأنهي فولدر؟ |
| [[GIT_TRACE_PACKET]] | السيرفر قال إيه بالظبط؟ |
| [[GIT_TRACE_CURL]] أو [[GIT_CURL_VERBOSE]] | إيه طلبات الـ HTTP والـ headers؟ |
| [[GIT_TRACE_PACK_ACCESS]] | بيقرا من أنهي pack وعند أنهي بايت؟ |
| [[GIT_TRACE2_EVENT]] | نفس الكلام كـ JSON، لبرنامج يحلله |

القيم: [[1]] للشاشة (stderr)، أو مسار **كامل** لملف بيتزوّد عليه.

---

## ٢. [[GIT_TRACE]]: مين شغّل مين

~~~text GIT_TRACE=1 git chekout: أمر مكتوب غلط
exec-cmd.c:266          trace: resolved executable dir: C:/Program Files/Git/ucrt64/bin
git.c:816               trace: exec: git-chekout
run-command.c:681       trace: run_command: git-chekout
run-command.c:963       trace: start_command: git-chekout
git: 'chekout' is not a git command. See 'git --help'.
~~~

ملقاش أمر جواه، فدوّر على برنامج اسمه [[git-chekout]]. نفس الآلية اللي بتشغّل أوامرك الخاصة.

سطور تستاهل تدوّر عليها بـ grep:

| السطر | معناه |
|---|---|
| [[alias expansion]] | الـ alias اتفك لإيه |
| [[run_command]] | برنامج اتشغّل: ssh أو hook أو pager أو helper |
| [[built-in]] | أمر من جوه git نفسه |
| [[unset GIT_PREFIX]] | متغيّرات اتشالت قبل التشغيل |

الأمر علّق؟ آخر [[run_command]] مطبوع هو اللي معلّق.

---

## ٣. بطيء ليه؟

~~~text GIT_TRACE_PERFORMANCE=1 git st
read-cache.c:2393       performance: 0.000182000 s:  read cache .git/index
read-cache.c:1640       performance: 0.000180900 s:  refresh index
diff-lib.c:296          performance: 0.000017600 s:  diff-files
unpack-trees.c:2018     performance: 0.000015700 s:    traverse_trees
unpack-trees.c:444      performance: 0.000003900 s:    check_updates
unpack-trees.c:2115     performance: 0.000739500 s:   unpack_trees
diff-lib.c:667          performance: 0.001580700 s:  diff-index
name-hash.c:619         performance: 0.000011200 s:  initialize name hash
?? b
trace.c:416             performance: 0.012307500 s: git command: git status -s
trace.c:416             performance: 0.043726100 s: git command: 'C:\Program Files\Git\ucrt64\bin\git.exe' st
~~~

اقراه من تحت: المجموع، وفوقه المراحل. [[refresh index]] كبير: الديسك بطيء أو الملفات كتير، والحل [[core.fsmonitor]]. لو المجموع كبير والمراحل صغيرة، الوقت بره git: hook أو antivirus أو تشغيل البرنامج نفسه.

~~~text GIT_TRACE_SETUP=1 git st
trace.c:316             setup: git_dir: .git
trace.c:317             setup: git_common_dir: .git
trace.c:318             setup: worktree: C:/lab/shop
trace.c:319             setup: cwd: C:/lab/shop
trace.c:320             setup: prefix: (null)
chdir-notify.c:56       setup: chdir from 'C:/lab/shop' to 'C:/lab/shop'
?? b
~~~

[[worktree]] غير اللي متوقعه؟ فيه [[.git]] فوق، أو [[GIT_DIR]] متساب.

### [[GIT_TRACE2]]: الجيل الجديد

| المتغيّر | الشكل |
|---|---|
| [[GIT_TRACE2]] | سطور عادية |
| [[GIT_TRACE2_PERF]] | أعمدة بالوقت والعمق |
| [[GIT_TRACE2_EVENT]] | JSON، سطر لكل حدث |

الـ JSON هو المفيد: تسيبه شغال يوم كامل ([[git config --global trace2.eventTarget PATH]])، وتحلله ببرنامج. التمرين الأخير بيعملها.

---

## ٤. البروتوكول: [[GIT_TRACE_PACKET]]

~~~text GIT_TRACE_PACKET=1 git ls-remote origin (أول السطور)
pkt-line.c:85           packet:  upload-pack> version 2
pkt-line.c:85           packet:  upload-pack> agent=git/2.56.1.windows.2-Windows
pkt-line.c:85           packet:    ls-remote< version 2
pkt-line.c:85           packet:    ls-remote< agent=git/2.56.1.windows.2-Windows
pkt-line.c:85           packet:  upload-pack> ls-refs=unborn
pkt-line.c:85           packet:    ls-remote< ls-refs=unborn
pkt-line.c:85           packet:  upload-pack> fetch=shallow wait-for-done
pkt-line.c:85           packet:  upload-pack> server-option
pkt-line.c:85           packet:    ls-remote< fetch=shallow wait-for-done
pkt-line.c:85           packet:  upload-pack> object-format=sha1
pkt-line.c:85           packet:    ls-remote< server-option
pkt-line.c:85           packet:    ls-remote< object-format=sha1
pkt-line.c:85           packet:  upload-pack> 0000
pkt-line.c:85           packet:    ls-remote< 0000
pkt-line.c:85           packet:    ls-remote> command=ls-refs
pkt-line.c:85           packet:    ls-remote> agent=git/2.56.1.windows.2-Windows
pkt-line.c:85           packet:    ls-remote> object-format=sha1
pkt-line.c:85           packet:  upload-pack< command=ls-refs
pkt-line.c:85           packet:    ls-remote> 0001
pkt-line.c:85           packet:    ls-remote> peel
~~~

[[>]] بيبعت، و [[<]] بيستقبل. السيرفر محلي هنا، فبنشوف الطرفين: [[upload-pack]] هو السيرفر و [[ls-remote]] هو انت.

| العلامة | معناها |
|---|---|
| [[version 2]] | البروتوكول المتفق عليه |
| [[ls-refs]] و [[fetch]] | اللي السيرفر يعرف يعمله |
| [[0001]] | فاصل بين أجزاء الطلب |
| [[0000]] | خلصت |

مفيد لما [[--filter]] أو push option ميشتغلوش: هل السيرفر أعلنهم أصلًا؟

~~~text GIT_TRACE_PACK_ACCESS=1 git log -1
packfile.c:1491         .git/objects/pack/pack-HASH.pack 12
5191b19 init
~~~

كل قراية: أنهي pack وعند أنهي بايت. نادر تحتاجه.

---

## ٥. SSH: أنهي مفتاح بيتبعت؟

عملنا برنامج بديل اسمه [[fakessh]] بيطبع معاملاته ويقع، عشان نشوف git بينده ssh إزاي:

~~~text GIT_SSH_COMMAND='…' git ls-remote git@git.example.com:team/shop.git
ssh args: -i /root/.ssh/deploy -o IdentitiesOnly=yes git@git.example.com git-upload-pack 'team/shop.git'
fatal: Could not read from remote repository.

Please make sure you have the correct access rights
and the repository exists.
~~~

يعني كل اللي git بيعمله: [[ssh HOST "git-upload-pack 'PATH'"]]. لو الـ ssh ده شغال من إيدك، git شغال.

| المتغيّر | بيعمل إيه |
|---|---|
| [[GIT_SSH_COMMAND]] | أمر كامل بمعاملاته. بيكسب الباقي |
| [[core.sshCommand]] | نفسه، متسجّل في الريبو |
| [[GIT_SSH]] | **اسم برنامج** بس، من غير معاملات |
| [[GIT_SSH_VARIANT]] | نوع البرنامج: [[ssh]] أو [[plink]] أو [[simple]] |

الفرق بين أول اتنين بيوقّع ناس كتير:

~~~text GIT_SSH='../fakessh -v': معاملات في GIT_SSH
error: cannot spawn ../fakessh -v: No such file or directory
error: cannot spawn ../fakessh -v: No such file or directory
fatal: unable to fork
~~~

دوّر على برنامج اسمه «[[fakessh -v]]» بالمسافة. ولو برنامجك مش ssh معروف، git بيعتبره [[simple]] ومبيبعتلهوش port:

~~~text GIT_SSH=../fakessh مع port، ثم بـ GIT_SSH_VARIANT=ssh
fatal: ssh variant 'simple' does not support setting port
ssh args: -o SendEnv=GIT_PROTOCOL -p 2222 git@git.example.com git-upload-pack '/team/shop.git'
~~~

### الاستخدام الحقيقي

| عايز | اكتب |
|---|---|
| تشوف ليه المفتاح مرفوض | [[GIT_SSH_COMMAND="ssh -v" git fetch]] |
| مفتاح للريبو ده على طول | [[git config core.sshCommand "ssh -i ~/.ssh/work -o IdentitiesOnly=yes"]] |
| CI ميعلّقش على سؤال | [[GIT_SSH_COMMAND="ssh -o BatchMode=yes"]] |

[[IdentitiesOnly=yes]] مهم: من غيره ssh بيجرّب كل المفاتيح اللي في الـ agent الأول، فبتدخل GitHub بحسابك الشخصي وبيقولك [[Repository not found]].

---

## ٦. HTTP

السيرفر هنا [[mini-http.mjs]] على Ubuntu (بنبنيه في الدرس الجاي).

~~~text GIT_TRACE_CURL=1 git ls-remote http://127.0.0.1:8082/shop.git (السطور المهمة)
== Info: Connected to 127.0.0.1 (127.0.0.1) port 8082
=> Send header: GET /shop.git/info/refs?service=git-upload-pack HTTP/1.1
=> Send header: User-Agent: git/2.43.0
=> Send header: Git-Protocol: version=2
<= Recv header: HTTP/1.1 200 OK
<= Recv header: Content-Type: application/x-git-upload-pack-advertisement
=> Send header: POST /shop.git/git-upload-pack HTTP/1.1
=> Send header: User-Agent: git/2.43.0
=> Send header: Content-Type: application/x-git-upload-pack-request
=> Send header: Git-Protocol: version=2
<= Recv header: HTTP/1.1 200 OK
<= Recv header: Content-Type: application/x-git-upload-pack-result
~~~

[[GIT_CURL_VERBOSE=1]] القديم، ونفس الناتج تقريبًا. و [[GIT_TRACE_CURL_NO_DATA=1]] بيشيل محتوى الـ packs.

**السر في الـ trace:** git بيخبّي [[Authorization]] لوحده:

~~~text Authorization في الـ trace: العادي، ثم بـ GIT_TRACE_REDACT=0
Authorization: Bearer <redacted>
Authorization: Bearer s3cr3t
~~~

بس متعتمدش عليه في كل حاجة: [[GIT_TRACE=1]] بيطبع الأمر زي ما انت كاتبه، فتوكن في الرابط أو في [[-c]] بيظهر. راجع قبل ما تلزق trace في issue.

| المتغيّر | الإعداد المقابل | بيعمل إيه |
|---|---|---|
| [[GIT_HTTP_LOW_SPEED_LIMIT]] | [[http.lowSpeedLimit]] | أقل سرعة مقبولة، بايت في الثانية |
| [[GIT_HTTP_LOW_SPEED_TIME]] | [[http.lowSpeedTime]] | لمدة كام ثانية قبل ما يقع |
| [[GIT_HTTP_USER_AGENT]] | [[http.userAgent]] | الاسم اللي السيرفر بيشوفه في الـ log |
| [[GIT_SSL_NO_VERIFY]] | [[http.sslVerify]] بـ [[false]] | متفحصش الشهادة. خطر |
| [[GIT_SSL_CAINFO]] | [[http.sslCAInfo]] | ملف شهادات تثق فيه |
| [[http_proxy]] و [[https_proxy]] و [[no_proxy]] | [[http.proxy]] | عدّي على proxy |

### بيعلّق ومبيقعش

سيرفر بيفتح الاتصال ومبيبعتش:

~~~text time GIT_HTTP_LOW_SPEED_LIMIT=1000 GIT_HTTP_LOW_SPEED_TIME=3 git ls-remote …
fatal: unable to access 'http://127.0.0.1:8083/shop.git/': Operation too slow. Less than 1000 bytes/sec transferred the last 3 seconds

real	0m3.016s
~~~

من غيرهم بيستنى للأبد. في سكربت أو CI لازم الاتنين مع بعض: واحد لوحده ملوش أثر.

### شهادة الشركة

~~~text git ls-remote https://localhost:8443/shop.git بشهادة محدش يعرفها
fatal: unable to access 'https://localhost:8443/shop.git/': server certificate verification failed. CAfile: none CRLfile: none
~~~

[[GIT_SSL_NO_VERIFY=1]] بيعدّيها، وبيعدّي أي حد واقف في النص كمان، وهياخد الباسورد. الصح تعرّف git على الشهادة، للسيرفر ده بس:

~~~bash
GIT_SSL_CAINFO=$PWD/company-ca.pem git ls-remote https://git.example.com/shop.git      # تجربة
git config --global http.https://git.example.com/.sslCAInfo ~/certs/company-ca.pem      # ثابت
~~~

على ويندوز بديل أسهل: [[git config --global http.sslBackend schannel]]، فبيقرا شهادات الجهاز اللي الشركة مركّباها. (من الوثائق.)

### proxy

~~~text git -c http.proxy=http://127.0.0.1:9 ls-remote …، ثم بإلغائه لسيرفر واحد
fatal: unable to access 'http://127.0.0.1:8082/shop.git/': Failed to connect to 127.0.0.1 port 9 after 0 ms: Couldn't connect to server
fe6f57468c461064e2b7be3d924d4af8ec0537f7	HEAD
fe6f57468c461064e2b7be3d924d4af8ec0537f7	refs/heads/main
~~~

أي إعداد [[http.*]] ينفع يتحدد لرابط: [[http.<url>.proxy]]. فاضي يعني «من غير proxy هنا».

### push كبير بيقع

[[http.postBuffer]] العادي 1MB. push أكبر بيتبعت حتت ([[Transfer-Encoding: chunked]])، وproxies قديمة بترفضها بـ [[HTTP 411]] أو [[RPC failed]]. لما تكبّره، بيتبعت طلب واحد بطوله:

~~~text push بـ 3MB: العادي، وبعده http.postBuffer=20m
=> Send header: Transfer-Encoding: chunked
=> Send header: Content-Length: 3001344
~~~

ده مش «علاج عام» زي ما منتشر: بياخد ذاكرة بحجمه، ومبيسرّعش حاجة. جرّبه بس لو فيه proxy في النص.

---

## ٧. [[GIT_NAMESPACE]]

مخزن واحد، وكل واحد شايف أسامي لوحده:

~~~text GIT_NAMESPACE=mona git push ثم الأسامي الحقيقية ثم اللي منى شايفاه
5191b19f4c8a3a6297f3d62f4d4409dc3f6bbf49 commit	refs/heads/main
5191b19f4c8a3a6297f3d62f4d4409dc3f6bbf49 commit	refs/namespaces/mona/refs/heads/main
5191b19f4c8a3a6297f3d62f4d4409dc3f6bbf49	refs/heads/main
~~~

مواقع الاستضافة بتستخدم فكرة زيها للـ forks: الـ objects مشتركة والأسامي لأ. ومش حماية: اللي معاه hash يقدر يطلبه.

## الخلاصة

- مش فاهم؟ [[GIT_TRACE=1]]. بطيء؟ [[GIT_TRACE_PERFORMANCE=1]]. HTTP؟ [[GIT_TRACE_CURL=1]]. ssh؟ [[GIT_SSH_COMMAND="ssh -v"]].
- الملف لازم مسار كامل.
- [[GIT_SSH_COMMAND]] مش [[GIT_SSH]].
- [[GIT_SSL_NO_VERIFY]] للتشخيص دقيقة، مش حل.`,
          deep: {
            why: R`أغلب مشاكل git مع الشبكة بتتحل بالتجربة العشوائية: امسح المفتاح، اعمل غيره، غيّر الرابط. سطر trace واحد بيقول المفتاح اللي اتبعت أو الـ header اللي رجع، فبتصلّح حاجة واحدة.`,
            how: R`git بيقرا المتغيّرات دي في أول كل process، والبرامج اللي بيشغّلها بتورثها. عشان كده [[GIT_TRACE=1 git push]] بيطلّع سطور من [[pack-objects]] كمان، ولو السيرفر محلي، من السيرفر نفسه وقدامها [[remote:]]. وكل الناتج على stderr، عشان برنامج بيقرا stdout بتاع git ميتأثرش. والـ [[TRACE2]] زيه، بس كل process ليه رقم فيه رقم أبوه، فتقدر ترسم الشجرة.`,
            when: R`أول خطوة في أي مشكلة شبكة أو بطء أو hook غامض، قبل ما تغيّر أي إعداد. ومتسيبهاش [[export]]: برامج بتقرا ناتج git بتتلخبط من السطور الزيادة.`,
            mistakes: R`**[[GIT_TRACE=trace.log]]:** مسار نسبي، ومفيش ملف بيتكتب.

**[[GIT_SSH="ssh -i key"]]:** [[cannot spawn]]. استخدم [[GIT_SSH_COMMAND]].

**[[git config --global http.sslVerify false]] من أول رد على Stack Overflow:** قفلت الحماية لكل المواقع للأبد.

**تلزق الـ trace كامل في issue عام:** فيه أسامي مستخدمين ومسارات، وممكن توكن.`,
          },
          ref: [
            { t: "Pro Git 10.8: Environment Variables (Debugging و Networking)", url: "https://git-scm.com/book/en/v2/Git-Internals-Environment-Variables" },
            { t: "git: Git Diagnostics", url: "https://git-scm.com/docs/git#_git_diagnostics" },
            { t: "git-config: http.*", url: "https://git-scm.com/docs/git-config#Documentation/git-config.txt-httpproxy" },
            { t: "Trace2 API", url: "https://git-scm.com/docs/api-trace2" },
            { t: "gitnamespaces", url: "https://git-scm.com/docs/gitnamespaces" },
          ],
          pre: ["git/GIT_DIR و GIT_WORK_TREE و GIT_INDEX_FILE"],
          practice: [
            { lvl: 'سريع', t: R`زميلك عنده alias اسمه [[up]]، وبيقول «بيعمل push لوحده ساعات». من غير ما تفتح ملف الإعدادات، وري كل أوامر git اللي [[git up]] بيشغّلها بالترتيب.`, done: R`قايمة بالأوامر من ناتج الـ trace.`, sol: R`~~~text GIT_TRACE=1 git up 2>&1 | grep -E 'alias|built-in'
git.c:506               trace: built-in: git add -A
git.c:506               trace: built-in: git commit -m wip
~~~

مفيش [[push]] المرة دي: مكانش فيه جديد، فالـ [[commit]] وقع، و [[&&]] وقفت. لما يكون فيه جديد، هتشوف السطر التالت. ده معنى «ساعات».

[[2>&1]] ضرورية: الـ trace بيطلع على stderr، والـ [[|]] بياخد stdout بس.` },
            { lvl: 'سريع', t: R`ريبو الشغل بيقول [[Repository not found]] وانت متأكد إن ليك صلاحية. اعرف git بيبعت أنهي مفتاح، وجرّب مفتاح تاني لأمر واحد، من غير ما تغيّر إعداد.`, done: R`سطرين: المفتاح المتسجّل، والمفتاح اللي جرّبته.`, sol: R`~~~text بالإعداد، ثم بـ GIT_SSH_COMMAND
ssh args: -i keys/work -o IdentitiesOnly=yes git@git.example.com git-upload-pack 'team/shop.git'
ssh args: -i keys/home git@git.example.com git-upload-pack 'team/shop.git'
~~~

المتغيّر كسب [[core.sshCommand]]. على جهازك الحقيقي، بدل [[fakessh]]:

~~~bash
GIT_SSH_COMMAND="ssh -v" git fetch 2>&1 | grep -E "Offering|Authenticated|identity file"
GIT_SSH_COMMAND="ssh -i ~/.ssh/work -o IdentitiesOnly=yes" git fetch
~~~

[[Offering public key: …]] هو المفتاح اللي اتعرض، وأول واحد يتقبل هو هويتك. التاني اشتغل؟ ثبّته: [[git config core.sshCommand "…"]] في الريبو ده.` },
            { lvl: 'تطبيق', t: R`صلّح: سكربت بيعمل [[GIT_TRACE=trace.log git fetch]] كل ساعة عشان يسجّل المشاكل، وبقاله شهر ومفيش [[trace.log]]. وكمان أول ما النت يبقى بطيء، النسخ بتتراكم: ٣٠ [[git fetch]] معلّقين.`, done: R`الملف بيتكتب، و fetch معلّق بيقع لوحده بعد مدة محددة.`, sol: R`~~~text السبب: الرسالة كانت بتروح في stderr اللي محدش بيقراه
warning: unknown trace value for 'GIT_TRACE': trace.log
a
~~~

~~~bash fetch-hourly.sh
#!/bin/sh
cd "$HOME/apps/shop" || exit 1
export GIT_TRACE="$HOME/logs/git-trace.log"
export GIT_HTTP_LOW_SPEED_LIMIT=1000 GIT_HTTP_LOW_SPEED_TIME=30     # http
export GIT_SSH_COMMAND="ssh -o BatchMode=yes -o ConnectTimeout=10 -o ServerAliveInterval=15 -o ServerAliveCountMax=2"
export GIT_TERMINAL_PROMPT=0                                        # متسألش عن باسورد
git fetch -q || echo "$(date '+%F %T') fetch فشل: $?" >> "$HOME/logs/git-errors.log"
~~~

- **LOW_SPEED** لـ http بس. الـ ssh ليه [[ConnectTimeout]] (وهو بيوصل) و [[ServerAlive…]] (بعد ما وصل).
- **[[BatchMode=yes]]** و **[[GIT_TERMINAL_PROMPT=0]]**: أكتر سبب للتعليق سؤال مستني إجابة من حد مش موجود.
- **التراكم:** [[flock -n]] على Linux يمنع نسخة تانية تبدأ والأولى شغالة.` },
            { lvl: 'تطبيق', t: R`[[git ls-remote https://…]] بيقول [[server certificate verification failed]] على سيرفر الشركة. اعمل الحل الصح، واثبت إن باقي المواقع لسه بتتفحص، واشرح ليه [[GIT_SSL_NO_VERIFY]] مش حل.`, done: R`السيرفر شغال، و [[git config --get http.sslVerify]] مش [[false]].`, sol: R`**١. هات الشهادة** من مسئول السيرفر. لو من الشبكة: [[openssl s_client -connect git.example.com:443 -showcerts]]، واتأكد من بصمتها معاه بالتليفون، لأنك لسه مش واثق في الاتصال.

**٢. جرّب، وبعدها ثبّت للرابط ده:**

~~~text GIT_SSL_CAINFO، وبعدها http.<url>.sslCAInfo
fe6f57468c461064e2b7be3d924d4af8ec0537f7	HEAD
fe6f57468c461064e2b7be3d924d4af8ec0537f7	HEAD
~~~

**٣. الباقي لسه محمي:** [[git config --get-urlmatch http.sslCAInfo https://github.com]] بيرجع فاضي.

**ليه مش NO_VERIFY؟** الشهادة هي اللي بتثبت إنك بتكلّم السيرفر ده. من غيرها، أي حد على نفس الـ wifi يرد مكانه، ياخد التوكن بتاعك، ويديلك كود متعدّل. مقبول في معمل على [[localhost]] بس.

[[GIT_SSL_CAINFO]] **بيستبدل** ملف الشهادات العادي مش بيزوّد عليه. لو حطيته [[export]]، مواقع تانية زي GitHub ممكن تقع. عشان كده حدد الرابط.` },
            { lvl: 'تحدي', t: R`«[[git up]] بياخد وقت». اكتب برنامج بيقرا ملف [[GIT_TRACE2_EVENT]] ويطبع كل أمر git اشتغل، ووقته، وخرج بإيه، الأبطأ فوق، والأوامر الداخلية متزحزحة حسب مين شغّلها.`, done: R`جدول تقدر تقول منه في ثانية مين السبب.`, sol: R`~~~js slow.mjs
// slow.mjs <ملف GIT_TRACE2_EVENT>: كل أمر git اشتغل، وقته، وخرج بإيه. الأبطأ فوق
import { readFileSync } from 'node:fs';
const runs = new Map();
for (const line of readFileSync(process.argv[2], 'utf8').split('\n').filter(Boolean)) {
  const e = JSON.parse(line);                             // كل سطر حدث لوحده: start و exit و child_start…
  if (e.event === 'start') runs.set(e.sid, { cmd: e.argv.slice(1).join(' '), depth: e.sid.split('/').length - 1 });
  if (e.event === 'exit' && runs.has(e.sid)) Object.assign(runs.get(e.sid), { ms: e.t_abs * 1000, code: e.code });
}
for (const r of [...runs.values()].sort((a, b) => b.ms - a.ms))
  console.log($__bt$__{r.ms?.toFixed(1)} ms  exit $__{r.code}  $__{'  '.repeat(r.depth)}git $__{r.cmd}$__bt);
~~~

~~~text GIT_TRACE2_EVENT=…/ev.log git up ثم git gc، وبعدها node slow.mjs ev.log
611.1 ms  exit 0  git gc -q
501.1 ms  exit 0  git up
310.7 ms  exit 0    git fetch -q .
221.5 ms  exit 0    git repack -d -l -q --cruft --cruft-expiration=2.weeks.ago
64.7 ms  exit 0    git status -s
55.0 ms  exit 0    git prune --expire 2.weeks.ago --no-progress
54.0 ms  exit 0      git maintenance run --auto --quiet --detach
53.8 ms  exit 0    git pack-refs --all --prune
~~~

(شلنا السطور الأصغر.) [[up]] بياخد 501، منهم 310 في الـ [[fetch]]. [[status]] بريء.

- **[[sid]]:** رقم كل process. الابن رقمه بيبدأ برقم أبوه وبعده [[/]]، فعدد الـ [[/]] هو العمق.
- **[[t_abs]]:** ثواني من أول البرنامج ما بدأ، بتيجي مع حدث [[exit]].
- **[[undefined ms]]:** أمر بدأ ومخرجش. ده المعلّق.

سجّل يوم كامل: [[git config --global trace2.eventTarget "$HOME/git-ev.log"]]، وبعدها [[--unset]]. الملف بيكبر، وفيه كل أوامرك.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main shop; cd shop; git config user.name ali; git config user.email ali@example.com; git config core.autocrlf false; echo a > a; git add .; git commit -qm init; git config alias.st 'status -s'; echo b > b
GIT_TRACE=1 git st 2>&1 | grep -o 'alias expansion: st => status -s'
GIT_TRACE=1 git st > /dev/null 2> ../t.log; grep -c 'built-in: git status -s' ../t.log
GIT_TRACE=rel.log git st 2>&1 | grep -o -m1 'unknown trace value'; LC_ALL=C ls
GIT_TRACE_PERFORMANCE=1 git st 2>&1 | grep -c 'git command: git status -s'
printf '#!/bin/sh\necho "ssh args: $*" >&2\nexit 1\n' > ../fakessh; chmod +x ../fakessh
GIT_SSH_COMMAND='../fakessh -i k' git ls-remote git@git.example.com:team/shop.git 2>&1 | head -1
GIT_SSH=../fakessh git ls-remote ssh://git@git.example.com:2222/x.git 2>&1 | head -1
GIT_SSH_VARIANT=ssh GIT_SSH_COMMAND='../fakessh' git ls-remote ssh://git@git.example.com:2222/x.git 2>&1 | grep -o -- '-p 2222'
git init -q --bare ../s.git; GIT_NAMESPACE=mona git push -q ../s.git main; git -C ../s.git for-each-ref --format='%(refname)'
GIT_TRACE_PACKET=1 git ls-remote ../s.git 2>&1 | grep -c 'upload-pack> version 2'`, expect: [R`alias expansion: st => status -s`, R`1`, R`unknown trace value`, R`a`, R`1`, R`ssh args: -i k git@git.example.com git-upload-pack 'team/shop.git'`, R`fatal: ssh variant 'simple' does not support setting port`, R`-p 2222`, R`refs/namespaces/mona/refs/heads/main`, R`1`] },
          ],
        },
        {
          cmd: "git init --bare --shared و git daemon",
          title: "سيرفر git بتاعك: فولدر مشترك، و ssh، و git://، و HTTP القديم والجديد",
          learn: R`تعمل مخزن يتعمله push من غير GitHub، وتختار البروتوكول المناسب، وتفهم الرسايل: [[refusing to update checked out branch]] و [[dubious ownership]] و [[repository not exported]]، وتعرف إيه اللي بيحصل على الشبكة مع كل clone.`,
          out: R`مخزن واحد اتوصل له بخمس طرق، وسيرفر HTTP في ٤٥ سطر Node بيعمل clone و push.`,
          desc: R`«سيرفر git» مش برنامج كبير. هو مخزن من غير ملفات شغل (bare) على جهاز تقدر توصله. لو عندك ssh على سيرفر، عندك سيرفر git دلوقتي، في أمرين.

كل الباقي (GitHub و GitLab) هو صفحات وصلاحيات فوق نفس الكلام ده. والدرس بيوريك الأربع طرق اللي git بيتكلم بيها، والفرق الحقيقي بينهم.`,
          example: R`git clone --bare shop shop.git
git init --bare --shared=group /srv/git/shop.git
git remote add origin ssh://git@git.example.com:2222/srv/git/shop.git
git remote add origin git@git.example.com:shop.git
git clone file:///srv/git/shop.git
git daemon --base-path=/srv/git --export-all
git update-server-info`,
          lines: [
            R`اعمل من مشروعك مخزن bare: محتويات [[.git]] من غير الملفات.`,
            R`مخزن فاضي، وكل المجموعة (group) تقدر تكتب فيه.`,
            R`ssh بالرابط الكامل: ينفع تحدد port، والمسار كامل.`,
            R`نفس الكلام بشكل scp المختصر. المسار من بيت المستخدم [[git]]، ومفيش مكان للـ port.`,
            R`clone من فولدر، بس كأنه سيرفر: كل حاجة بتتنقل ومفيش ملفات مشتركة.`,
            R`سيرفر [[git://]]: قراية سريعة لأي حد، من غير تسجيل دخول ولا تشفير.`,
            R`اكتب ملفين فهرس، عشان سيرفر ملفات عادي يقدر يقدّم المخزن.`,
          ],
          try: R`على جهازك من غير أي سيرفر: اعمل من مشروعك مخزن bare في [[~/lab/remotes/shop.git]]، وخلّيه [[origin]]، وارفع عليه، واعمل منه clone في فولدر تاني.`,
          sol: R`~~~bash
cd ~/lab/shop
mkdir -p ../remotes && git clone --bare . ../remotes/shop.git
git remote add origin ../remotes/shop.git
git push -u origin main
git clone ../remotes/shop.git ../shop2
~~~

ده سيرفر كامل للتجارب: push و fetch و hooks و force، من غير ما تلمس GitHub. كل معامل الكورس مبنية كده.`,
          teach: R`> كل السيرفرات هنا اتشغّلت واتجرّبت على Ubuntu 24.04 (Git 2.43)، لأن ده مكانها. الـ clients نفس الأوامر على أي نظام.

## ١. ليه bare؟

المخزن العادي فيه فرع مفتوح قدام حد. لو push غيّر الفرع ده، الملفات اللي على الديسك بتبقى قديمة، وأول commit هناك بيمسح شغلك. فـ git بيرفض:

~~~text git push لريبو عادي فيه main مفتوح (أول سطور الرد وآخره)
remote: error: refusing to update checked out branch: refs/heads/main        
remote: error: By default, updating the current branch in a non-bare repository        
remote: is denied, because it will make the index and work tree inconsistent        
remote: with what you pushed, and will require 'git reset --hard' to match        
remote: the work tree to HEAD.        
...
To ../wc2
 ! [remote rejected] main -> main (branch is currently checked out)
error: failed to push some refs to '../wc2'
~~~

الـ bare مفيهوش فرع مفتوح:

~~~text git clone --bare . shop.git ثم ls ثم cat config
HEAD
branches
config
description
hooks
info
objects
packed-refs
refs
[core]
	repositoryformatversion = 0
	filemode = true
	bare = true
~~~

~~~text git status جواه
fatal: this operation must be run in a work tree
true
~~~

| الخيار | بيعمل إيه |
|---|---|
| [[git init --bare]] | مخزن فاضي من غير ملفات شغل |
| [[git init --shared]] | صلاحيات للمجموعة ([[group]])، أو [[all]]، أو رقم زي [[0660]] |
| [[git init --initial-branch]] أو [[-b]] | اسم الفرع الأول |
| [[git init --quiet]] أو [[-q]] | من غير كلام |
| [[git clone --bare]] | bare من ريبو موجود |
| [[git clone --mirror]] | زيها، وكل الـ refs بتتحدّث مع كل fetch. للنسخ الاحتياطي |

الاسم بيخلص بـ [[.git]] بالاتفاق. وانت بتعمل clone تقدر تسيبها.

---

## ٢. Local: فولدر على نفس الجهاز

الفولدر على ديسك مشترك أو جهازك. شكلين، وبينهم فرق:

~~~text git clone /srv/git/shop.git، ونسخة بـ --no-hardlinks: عدد الروابط لكل ملف
      6 1 ../c3/.git/
      6 2 ../c1/.git/
~~~

العمود التاني: ٢ يعني الملف نفسه مشترك مع المخزن (hardlink)، فالـ clone فوري ومن غير مساحة.

| الرابط | بيحصل إيه |
|---|---|
| [[/srv/git/shop.git]] | hardlinks، سريع. بيتجاهل [[--depth]] |
| [[file:///srv/git/shop.git]] | كأنه شبكة: pack بيتبني ويتنقل |
| [[--no-hardlinks]] | نسخ حقيقي. لنسخة احتياطية على نفس الديسك |

### كذا مستخدم على نفس المخزن

علي عمل مخزنين، واحد عادي وواحد [[--shared]]:

~~~text ls -ld للاتنين
drwxr-sr-x 7 ali devs 4096 Dec 20 01:53 /srv/git/team/plain.git
drwxr-sr-x 4 ali devs 4096 Dec 20 01:53 /srv/git/team/plain.git/objects
Initialized empty shared Git repository in /srv/git/team/shop.git/
drwxrwsr-x 7 ali devs 4096 Dec 20 01:53 /srv/git/team/shop.git
drwxrwsr-x 4 ali devs 4096 Dec 20 01:53 /srv/git/team/shop.git/objects
[core]
	repositoryformatversion = 0
	filemode = true
	bare = true
	sharedrepository = 1
[receive]
	denyNonFastforwards = true
~~~

[[rws]]: المجموعة بتكتب، والـ [[s]] بيخلّي كل فولدر جديد تبع نفس المجموعة. وزيادة عليها [[denyNonFastforwards]]: ممنوع force push.

منى في نفس المجموعة، وبتعمل push للعادي:

~~~text git push من منى على plain.git
error: remote unpack failed: unable to create temporary object directory
To /srv/git/team/plain.git
 ! [remote rejected] main -> main (unpacker error)
error: failed to push some refs to '/srv/git/team/plain.git'
~~~

~~~bash
# تصليح مخزن اتعمل من غير --shared
cd /srv/git/team/plain.git
git config core.sharedRepository group
chgrp -R devs . && chmod -R g+rwX .
find . -type d -exec chmod g+s {} +
~~~

الأربعة مع بعض: الإعداد للملفات الجاية، و [[chmod]] للموجودة، و [[g+s]] عشان المجموعة تتورث.

### [[dubious ownership]]

أول مرة منى تفتح مخزن صاحبه علي:

~~~text git clone /srv/git/team/shop.git من منى
Cloning into 'shop'...
fatal: detected dubious ownership in repository at '/srv/git/team/shop.git'
To add an exception for this directory, call:

	git config --global --add safe.directory /srv/git/team/shop.git
fatal: Could not read from remote repository.

~~~

حماية: مخزن حد تاني ممكن يكون فيه hooks و config بتشغّل أوامر باسمك. لو واثق، نفّذ السطر اللي git كاتبه، للمسار ده. [[safe.directory '*']] بتقفل الحماية كلها، ومقبولة جوه container بس.

---

## ٣. SSH: اللي هتستخدمه فعلًا

على السيرفر مرة واحدة:

~~~bash
sudo adduser git                                   # مستخدم واحد لكل الفريق
sudo -u git mkdir -m 700 /home/git/.ssh
cat mona.pub | sudo -u git tee -a /home/git/.ssh/authorized_keys      # سطر لكل شخص
sudo chmod 600 /home/git/.ssh/authorized_keys
sudo -u git git init --bare /home/git/shop.git
~~~

ومن عندك:

~~~text git remote set-url origin ssh://git@localhost:2222/home/git/shop.git ثم git push
To ssh://localhost:2222/home/git/shop.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
~~~

### شكلين للرابط

| الشكل | المسار | port |
|---|---|---|
| [[ssh://git@host:2222/home/git/shop.git]] | كامل من [[/]] | ينفع |
| [[ssh://git@host/~/shop.git]] | من بيت المستخدم | ينفع |
| [[git@host:shop.git]] | من بيت المستخدم | لأ: اللي بعد [[:]] مسار |

الأنضف: اسم في [[~/.ssh/config]]، وكل التفاصيل هناك:

~~~text ~/.ssh/config
Host shopserver
  HostName git.example.com
  Port 2222
  User git
~~~

وبعدها [[git clone shopserver:shop.git]].

### اقفل الـ shell

كل اللي مفتاحه في القايمة يقدر يدخل السيرفر ويعمل أي حاجة باسم [[git]]. [[git-shell]] بيسمح بأوامر git بس:

~~~bash
which git-shell | sudo tee -a /etc/shells
sudo chsh -s "$(which git-shell)" git
~~~

~~~text بعدها: ssh shopserver، و ssh shopserver ls، و git fetch
fatal: Interactive git shell is not enabled.
hint: ~/git-shell-commands should exist and have read and execute access.
fatal: unrecognized command 'ls'
fetch ok
~~~

عايز تسمح بأمر زي «اعرض المخازن»؟ سكربت في [[/home/git/git-shell-commands/list]]، وبعدها [[ssh shopserver list]].

### لما يقع

| الرسالة | السبب |
|---|---|
| [[Host key verification failed]] | أول مرة تكلّم السيرفر، ومفيش حد يقول yes (CI): [[ssh-keyscan]] |
| [[does not appear to be a git repository]] | المسار غلط. جرّب كامل بـ [[ssh://]] |
| [[Connection refused]] | port غلط أو sshd واقف |
| [[Permission denied (publickey)]] | المفتاح مش في القايمة، أو صلاحيات [[.ssh]] واسعة |

---

## ٤. [[git daemon]]: سريع ومفتوح

برنامج جاي مع git، port [[9418]]، قراية لأي حد:

~~~bash
git daemon --base-path=/srv/git --reuseaddr --verbose
~~~

~~~text git ls-remote git://localhost/shop.git
fatal: remote error: access denied or repository not exported: /shop.git
~~~

المخزن لازم فيه ملف [[git-daemon-export-ok]] فاضي، أو تشغّل بـ [[--export-all]]:

~~~text touch git-daemon-export-ok ثم git ls-remote
7fff850231c76424361aaecb4b020df6172175e0	HEAD
7fff850231c76424361aaecb4b020df6172175e0	refs/heads/main
~~~

| الخيار | بيعمل إيه |
|---|---|
| [[--base-path]] | الرابط بيبدأ من هنا، عشان متكشفش مسارات السيرفر |
| [[--export-all]] | كل المخازن، من غير الملف |
| [[--listen]] و [[--port]] | أنهي عنوان |
| [[--enable=receive-pack]] | اسمح بالـ push **لأي حد**. متعملهاش |

مفيش تشفير ولا تأكيد إنك بتكلّم السيرفر الصح. ينفع جوه شبكة مقفولة، أو مشاركة ريبو مع زميل على نفس الـ wifi خمس دقايق.

---

## ٥. HTTP القديم (dumb): سيرفر ملفات

أي سيرفر ملفات يعرف يقدّم مخزن. ده [[python3 -m http.server]] على فولدر فيه [[shop.git]]:

~~~text git clone http://127.0.0.1:8081/shop.git
Cloning into 'h1'...
fatal: repository 'http://127.0.0.1:8081/shop.git/' not found
~~~

~~~text سجل السيرفر
code 404, message File not found
"GET /shop.git/info/refs?service=git-upload-pack HTTP/1.1" 404 -
~~~

git طلب فهرس بالأسامي، والسيرفر ده مبيعرفش يولّده. [[git update-server-info]] بيكتبه كملفين:

~~~text git update-server-info ثم cat info/refs objects/info/packs
9bba530c5345e7bd6c3cf4ba41c8eaa5b97ce800	refs/heads/main
P pack-HASH.pack
~~~

~~~text وبعدها clone ناجح، وسجل السيرفر
"GET /shop.git/info/refs?service=git-upload-pack HTTP/1.1" 200 -
"GET /shop.git/HEAD HTTP/1.1" 200 -
code 404, message File not found
"GET /shop.git/objects/9b/HASH HTTP/1.1" 404 -
code 404, message File not found
"GET /shop.git/objects/info/http-alternates HTTP/1.1" 404 -
code 404, message File not found
"GET /shop.git/objects/info/alternates HTTP/1.1" 404 -
"GET /shop.git/objects/info/packs HTTP/1.1" 200 -
"GET /shop.git/objects/pack/pack-HASH.idx HTTP/1.1" 200 -
"GET /shop.git/objects/pack/pack-HASH.pack HTTP/1.1" 200 -
~~~

اقرا القصة: هات الأسامي، هات HEAD، هات الـ commit كملف لوحده (404: هو جوه pack)، هات قايمة الـ packs، هات الـ pack **كله**. الـ client هو اللي بيفكّر، والسيرفر بيناول ملفات.

النتيجة: مفيش push، ومفيش [[--depth]]:

~~~text git clone --depth 1 من سيرفر dumb
Cloning into 'h2'...
fatal: dumb http transport does not support shallow capabilities
~~~

ولازم الفهرس يتحدّث بعد كل push. فيه hook جاهز لده: [[mv hooks/post-update.sample hooks/post-update]].

---

## ٦. HTTP الحالي (smart)

ده اللي GitHub بيستخدمه مع [[https://]]. السيرفر بيشغّل git عنده، وبيتفقوا على الناقص. git جاي معاه [[git http-backend]]، ومحتاج حد يوصّله بالشبكة: nginx أو Apache، أو ده:

~~~js mini-http.mjs
// mini-http.mjs: أصغر سيرفر smart HTTP: بيشغّل git http-backend ويوصّله بالشبكة
// node mini-http.mjs <مجلد المخازن> [port]
import http from 'node:http';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';

const [root = '.', port = 8080] = process.argv.slice(2);

http.createServer((req, res) => {
  const { pathname, search } = new URL(req.url, 'http://x');
  const cgi = spawn('git', ['http-backend'], {
    env: {
      ...process.env,
      GIT_PROJECT_ROOT: resolve(root),          // فين المخازن
      GIT_HTTP_EXPORT_ALL: '1',                 // من غير ملف git-daemon-export-ok
      REQUEST_METHOD: req.method,
      PATH_INFO: decodeURIComponent(pathname),  // ‎/shop.git/info/refs
      QUERY_STRING: search.slice(1),            // service=git-upload-pack
      CONTENT_TYPE: req.headers['content-type'] ?? '',
      HTTP_CONTENT_ENCODING: req.headers['content-encoding'] ?? '',
      GIT_PROTOCOL: req.headers['git-protocol'] ?? '',
    },
  });
  req.pipe(cgi.stdin);                          // جسم الطلب → git
  cgi.stdin.on('error', () => {});
  let head = Buffer.alloc(0), started = false;
  cgi.stdout.on('data', (chunk) => {            // رد git: headers وبعدها سطر فاضي وبعده الجسم
    if (started) return res.write(chunk);
    head = Buffer.concat([head, chunk]);
    const end = head.indexOf('\r\n\r\n');
    if (end < 0) return;
    started = true;
    let status = 200;
    for (const line of head.subarray(0, end).toString().split('\r\n')) {
      const i = line.indexOf(': ');
      if (line.startsWith('Status')) status = parseInt(line.slice(i + 2));
      else res.setHeader(line.slice(0, i), line.slice(i + 2));
    }
    res.writeHead(status);
    res.write(head.subarray(end + 4));
  });
  cgi.on('close', () => { if (!started) res.writeHead(500); res.end(); });
  res.on('finish', () => console.log(req.method, req.url, res.statusCode));
}).listen(Number(port), '127.0.0.1', () => console.log($__bthttp://127.0.0.1:$__{port}/$__bt));
~~~

~~~text node mini-http.mjs www 8082 ثم git clone، وسجل السيرفر
http://127.0.0.1:8082/
GET /shop.git/info/refs?service=git-upload-pack 200
POST /shop.git/git-upload-pack 200
POST /shop.git/git-upload-pack 200
~~~

**الطلب الأول:** إيه اللي عندك وبتعرف تعمل إيه؟

~~~text curl …/info/refs?service=git-upload-pack (البروتوكول القديم v0)
001e# service=git-upload-pack
0000010b74e50defbbceeb798ce0a568a5c7e49ef4ce454b HEAD@multi_ack thin-pack side-band side-band-64k ofs-delta shallow deepen-since deepen-not deepen-relative no-progress include-tag multi_ack_detailed no-done symref=HEAD:refs/heads/main object-format=sha1 agent=git/2.43.0
003d74e50defbbceeb798ce0a568a5c7e49ef4ce454b refs/heads/main
0000
~~~

كل سطر قدامه طوله بـ ٤ خانات hex (pkt-line): [[001e]] يعني ٣٠ بايت. و [[0000]] النهاية. والأسامي كلها جاية من أول رد.

~~~text ومع Git-Protocol: version=2
000eversion 2
0015agent=git/2.43.0
0013ls-refs=unborn
0020fetch=shallow wait-for-done
0012server-option
0017object-format=sha1
0010object-info
0000
~~~

v2 بيقول القدرات بس، والـ client بيطلب الأسامي اللي عايزها. في ريبو فيه ٥٠ ألف فرع الفرق كبير.

**الطلبات اللي بعده:** [[POST git-upload-pack]]: «عايز كده وعندي كده»، والسيرفر بيبني pack بالناقص بس.

### الـ push

~~~text git push على السيرفر ده
fatal: unable to access 'http://127.0.0.1:8082/shop.git/': The requested URL returned error: 403
~~~

[[http-backend]] بيرفض الكتابة من غير مستخدم متعرّف عليه. في معمل [[git config http.receivepack true]] على المخزن. في الحقيقة: الـ web server يتأكد من المستخدم، ويبعت [[REMOTE_USER]]. مشروع «سيرفر git على HTTP بتوكنات» في الوحدة بيعمله.

---

## ٧. تختار إيه؟

| البروتوكول | كتابة | تشفير | تسجيل دخول | استخدمه لـ |
|---|---|---|---|---|
| Local | صلاحيات الفولدر | مفيش شبكة | نظام التشغيل | معامل، نسخة احتياطية، ديسك مشترك |
| SSH | آه | آه | مفاتيح | سيرفرك وفريقك. الاختيار الأول |
| [[git://]] | لأ عمليًا | لأ | لأ | شبكة داخلية، قراية |
| HTTP dumb | لأ | مع https | لأ | استضافة ملفات ثابتة |
| HTTP smart | آه | مع https | توكن أو باسورد | قراية لأي حد وكتابة للأعضاء |

فريق صغير وسيرفر: SSH وخلاص. عايز صفحات و issues على سيرفرك: Gitea أو GitLab، ومتبنيش حاجة بإيدك.

## الخلاصة

- سيرفر = bare + طريقة توصيل. [[ssh]] موجود عندك أصلًا.
- كذا مستخدم نظام: [[--shared]] من الأول.
- [[git-shell]] بيقفل الباب التاني.
- السيرفر هو اللي لازم تاخد منه backup، حتى لو كل الفريق عنده clone: الـ hooks والـ config مش في الـ clone.`,
          deep: {
            why: R`GitHub بيقع، أو الشركة مش عايزة الكود بره، أو عايز deploy بـ push. وأهم من ده: كل خطأ remote بتقابله هو خطأ من طبقة من دول، ولما تعرفها بتعرف تدوّر فين.`,
            how: R`في كل الطرق (ما عدا dumb) نفس البرنامجين: [[upload-pack]] على السيرفر بيدّي، و [[receive-pack]] بياخد. ssh بيشغّلهم بأمر، و daemon بـ port، و http-backend بـ CGI. الكلام نفسه واحد: أسامي، وبعدها «عايز كده وعندي كده»، وبعدها pack بالفرق بس. في dumb مفيش برنامج على السيرفر، فالـ client بينزّل ملفات المخزن زي ما هي.`,
            when: R`سيرفر خاص لفريق صغير، أو مخزن deploy على نفس السيرفر، أو معمل تجرّب فيه force و hooks من غير خوف، أو نسخة احتياطية بـ [[clone --mirror]].`,
            mistakes: R`**تعمل [[git init]] من غير [[--bare]] على السيرفر:** كل push هيترفض. حوّله: [[git clone --bare old new.git]].

**[[receive.denyCurrentBranch ignore]]:** الـ push بيعدّي والملفات هناك قديمة، وأول commit بيرجّع الشغل لورا.

**تشغّل أوامر git على المخزن بـ [[sudo]]:** ملفات بقت بتاعة root، وأول push بعدها [[insufficient permission for adding an object]].

**Dropbox أو Google Drive على مخزن bare:** المزامنة مش فاهمة القفل بتاع git، وبتعمل نسخ متعارضة من الـ refs.`,
          },
          ref: [
            { t: "Pro Git 4.1: The Protocols", url: "https://git-scm.com/book/en/v2/Git-on-the-Server-The-Protocols" },
            { t: "Pro Git 4.2: Getting Git on a Server", url: "https://git-scm.com/book/en/v2/Git-on-the-Server-Getting-Git-on-a-Server" },
            { t: "Pro Git 10.6: Transfer Protocols", url: "https://git-scm.com/book/en/v2/Git-Internals-Transfer-Protocols" },
            { t: "git-init", url: "https://git-scm.com/docs/git-init" },
            { t: "git-daemon", url: "https://git-scm.com/docs/git-daemon" },
            { t: "git-http-backend", url: "https://git-scm.com/docs/git-http-backend" },
            { t: "git-shell", url: "https://git-scm.com/docs/git-shell" },
          ],
          pre: ["git/GIT_TRACE و GIT_SSH_COMMAND"],
          practice: [
            { lvl: 'سريع', t: R`اكتب الرابط لكل حالة: (أ) مخزن في [[/srv/git/api.git]] على [[git.example.com]] بـ ssh على port 2222. (ب) مخزن في بيت المستخدم [[git]] بالشكل المختصر. (ج) مخزن على فلاشة، وعايز [[--depth 1]] يشتغل.`, done: R`٣ روابط، وتعرف تقول ليه (أ) مينفعش بالشكل المختصر.`, sol: R`- **(أ)** [[ssh://git@git.example.com:2222/srv/git/api.git]]
- **(ب)** [[git@git.example.com:api.git]]
- **(ج)** [[git clone --depth 1 file:///media/usb/api.git]]

**(أ) بالمختصر:** [[git@git.example.com:2222/srv/git/api.git]] معناها المسار [[2222/srv/git/api.git]] جوه بيت المستخدم، على port 22. الخطأ هيبقى [[does not appear to be a git repository]]، ومفيهوش سيرة الـ port. الحل لو عايز المختصر: [[Port 2222]] في [[~/.ssh/config]].

**(ج) من غير [[file://]]:** git بيحذّر [[--depth is ignored in local clones; use file:// instead]].` },
            { lvl: 'سريع', t: R`زميلك على نفس الـ wifi، ومفيش نت، وعايز الريبو بتاعك دلوقتي. ادّيهوله للقراية لمدة دقيقتين من غير ما تنسخ على فلاشة.`, done: R`هو عمل clone، وانت قفلت السيرفر بعدها.`, sol: R`~~~bash
cd ~/lab
git daemon --base-path=. --export-all --reuseaddr --verbose shop    # shop بس، مش كل الفولدر
~~~

من عنده: [[git clone git://192.0.2.10/shop]] (عنوان جهازك: [[ip addr]] أو [[ipconfig]]).

سجل السيرفر بيوريك مين دخل وخد إيه:

~~~text سجل git daemon --verbose: مرة اترفض ومرة اتقبل
Ready to rumble
Connection from 127.0.0.1:PORT
Extended attribute "host": localhost
Extended attribute "protocol": version=2
Request upload-pack for '/shop.git'
'/srv/git/shop.git': repository not exported.
[9426] Disconnected (with error)
~~~

(ده من غير [[--export-all]]، فأول مرة قال [[repository not exported]].)

[[Ctrl+C]] يقفله. اسم الفولدر في آخر الأمر قايمة سماح: من غيره كل ريبو تحت [[--base-path]] بقى مفتوح لكل اللي على الشبكة. ومتعملهاش على wifi كافيه.

على ويندوز الأمر موجود، والـ firewall هيسأل أول مرة. اتجرّب على Linux بس.` },
            { lvl: 'تطبيق', t: R`عايز [[git push live main]] يحدّث ملفات فولدر [[live]] على طول، من غير hook ومن غير bare. جهّزه، وبعدها عدّل ملف جوه [[live]] بإيدك وشوف الـ push هيعمل إيه.`, done: R`الملفات بتتحدّث مع الـ push، والـ push بيترفض لو [[live]] فيه تعديل.`, sol: R`~~~bash
git init -q live && git -C live config receive.denyCurrentBranch updateInstead
git remote add live ../live
~~~

~~~text git push -q live main ثم cat ../live/index.html
v1
~~~

~~~text حد عدّل على live مباشرة، وبعدها push
To ../live
 ! [remote rejected] main -> main (Working directory has unstaged changes)
error: failed to push some refs to '../live'
~~~

ده أحسن ما فيها: تعديل «سخن» على السيرفر مبيضيعش في صمت. نضّف وارفع:

~~~text git -C ../live checkout . ثم git push
v2
~~~

**الفرق عن الـ hook اللي بيعمل [[checkout -f]]** (الدرس الجاي): ده بيرفض التعديلات اليدوية، والتاني بيدوس عليها. وهنا فولدر [[.git]] موجود جوه الموقع، فلازم الـ web server يمنع [[/.git]].` },
            { lvl: 'تطبيق', t: R`صلّح: مخزن الفريق شغال من شهور. النهارده منى بتاخد [[unable to create temporary object directory]]، وعلي شغال عادي. لاقي السبب في أمرين، وصلّحه، وامنع إنه يرجع.`, done: R`push منى نجح، و [[find]] مبيلاقيش فولدر من غير صلاحية المجموعة.`, sol: R`**التشخيص:**

~~~bash
ls -ld objects                                              # مين صاحبه، والمجموعة بتكتب؟
find . \( ! -group devs -o -type d ! -perm -g+ws \) | head   # كل حاجة بره القاعدة
git config core.sharedRepository
~~~

~~~text المخزن اللي فيه المشكلة، والمخزن السليم
drwxr-sr-x 7 ali devs 4096 Dec 20 01:53 /srv/git/team/plain.git
drwxr-sr-x 4 ali devs 4096 Dec 20 01:53 /srv/git/team/plain.git/objects
drwxrwsr-x 4 ali devs 4096 Dec 20 01:53 /srv/git/team/shop.git/objects
~~~

[[r-x]] للمجموعة: مفيش كتابة. علي صاحب الفولدر فشغال.

~~~bash
git config core.sharedRepository group
chgrp -R devs . && chmod -R g+rwX . && find . -type d -exec chmod g+s {} +
~~~

~~~text git push من منى
To /srv/git/team/plain.git
   9b75628..ac31610  main -> main
~~~

**رجعت ليه بعد شهور؟** غالبًا حد شغّل [[git gc]] أو clone بـ [[sudo]]، أو المخزن اتنقل بـ [[cp]] من غير [[-a]]. [[core.sharedRepository]] بيخلّي git نفسه يظبط كل ملف جديد، فلو هو متظبط والمشكلة رجعت، السبب أمر من بره git.

الأنضف على المدى الطويل: مستخدم [[git]] واحد بـ ssh، ومفيش مجموعات أصلًا.` },
            { lvl: 'تحدي', t: R`شغّل [[mini-http.mjs]]، واعمل منه clone و push، وبعدها بـ [[curl]] بس (من غير git) هات أسامي الفروع و hash كل فرع. وقول: الطلب ده يكفي يعرف الـ CI إن فيه جديد؟`, done: R`قايمة «hash اسم» من [[curl]] زي ناتج [[git ls-remote]].`, sol: R`~~~bash
node mini-http.mjs www 8082 &
curl -s "http://127.0.0.1:8082/shop.git/info/refs?service=git-upload-pack" \
  | tr '\0' '\n' | sed -n 's/^.*\([0-9a-f]\{40\}\) \(refs\/.*\)$/\1 \2/p'
~~~

~~~text الناتج، وتحته git ls-remote للمقارنة
50409e844b62be683b87d6cc3a3c445feb6b14b2 refs/heads/feat/a
50409e844b62be683b87d6cc3a3c445feb6b14b2 refs/heads/main
50409e844b62be683b87d6cc3a3c445feb6b14b2 refs/tags/v1.0.0
50409e844b62be683b87d6cc3a3c445feb6b14b2	HEAD
50409e844b62be683b87d6cc3a3c445feb6b14b2	refs/heads/feat/a
50409e844b62be683b87d6cc3a3c445feb6b14b2	refs/heads/main
50409e844b62be683b87d6cc3a3c445feb6b14b2	refs/tags/v1.0.0
~~~

- أول سطر فيه بعد الاسم بايت [[\0]] وبعده قايمة القدرات. [[tr]] بيقسمه، وإلا [[sed]] بيلخبط.
- الـ ٤ خانات قبل كل hash هي الطول. الـ [[sed]] بياخد آخر ٤٠ خانة قبل الاسم، فبيسيبها.
- **الـ push** محتاج [[git -C www/shop.git config http.receivepack true]]، للمعمل بس.

**يكفي الـ CI؟** آه، وده اللي [[git ls-remote]] بيعمله: طلب صغير، من غير objects. قارن الـ hash باللي عندك، ولو اتغيّر اعمل fetch. بس webhook أحسن من إنك تسأل كل دقيقة.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/gc"; printf '[user]\n\tname = ali\n\temail = ali@example.com\n[init]\n\tdefaultBranch = main\n[core]\n\tautocrlf = false\n' > gc
git init -q shop; cd shop; echo a > index.html; git add .; git commit -qm init; git clone -q --bare . ../shop.git
git -C ../shop.git rev-parse --is-bare-repository; git -C ../shop.git status 2>&1
git init -q --bare --shared=group ../team.git; git -C ../team.git config core.sharedRepository; git -C ../team.git config receive.denyNonFastforwards
git init -q ../wc; git -C ../wc commit -q --allow-empty -m x; git push --force ../wc main 2>&1 | grep -o 'branch is currently checked out'
git -C ../wc config receive.denyCurrentBranch updateInstead; git push -q --force ../wc main 2> /dev/null; cat ../wc/index.html
echo b >> index.html; git commit -qam b; echo hot >> ../wc/index.html; git push ../wc main 2>&1 | grep -o 'Working directory has unstaged changes'
git clone -q --depth 1 ../shop.git ../d1 2>&1 | grep -o 'depth is ignored in local clones'
git -C ../shop.git update-server-info; cut -f2 ../shop.git/info/refs
git push -q ../shop.git main; git ls-remote ../shop.git main | cut -f2`, expect: [R`true`, R`fatal: this operation must be run in a work tree`, R`1`, R`true`, R`branch is currently checked out`, R`a`, R`Working directory has unstaged changes`, R`depth is ignored in local clones`, R`refs/heads/main`, R`refs/heads/main`] },
          ],
        },
        {
          cmd: "update و post-receive و push --push-option",
          title: "الـ hooks على السيرفر: ارفض، وانشر، وخد أوامر مع الـ push",
          learn: R`تحط قاعدة محدش يقدر يتخطاها، وتعمل deploy بـ [[git push]]، وتبعت تعليمات مع الـ push ([[-o skip-deploy]])، وتعرف كل hook بيشتغل إمتى وبياخد إيه ولو وقع بيحصل إيه.`,
          out: R`سيرفر بيرفض فرع باسم غلط ويقبل الباقي، وبينزّل main في فولدر الموقع لوحده، وبيبني الخدمات اللي اتغيّرت بس.`,
          desc: R`الـ hook اللي على جهازك ([[pre-commit]]) تذكير: [[--no-verify]] بيتخطاه. اللي على السيرفر قاعدة: الـ push نفسه بيترفض.

وعلى السيرفر أربعة: [[pre-receive]] و [[update]] بيقولوا آه أو لأ، و [[post-receive]] و [[post-update]] بيشتغلوا بعد ما كله خلص. والدرس فيه كمان اتنين محليين قليل حد يعرفهم: [[post-rewrite]] و [[pre-auto-gc]].`,
          example: R`chmod +x /srv/git/shop.git/hooks/update
git push origin main feat/a
git push --atomic origin main v1.2.0
git config receive.advertisePushOptions true
git push -o skip-deploy origin main
git push -o env=staging -o notify=mona
git config push.pushOption env=preview`,
          lines: [
            R`الـ hook ملف في مجلد [[hooks]] في المخزن، بالاسم ده بالظبط، وقابل للتشغيل.`,
            R`[[pre-receive]] بيشتغل مرة للاتنين، و [[update]] مرة لكل واحد.`,
            R`كله أو ولا حاجة: لو واحد اترفض، التاني كمان ميتقبلش.`,
            R`على السيرفر: اسمح للناس تبعت خيارات مع الـ push.`,
            R`ابعت نص مع الـ push. الـ hook هو اللي بيقرر معناه.`,
            R`كذا خيار في نفس الـ push. الـ hook بياخدهم بنفس الترتيب.`,
            R`خيار بيتبعت لوحده مع كل push من الريبو ده.`,
          ],
          try: R`اعمل سيرفر bare، وحط فيه الأربع hooks، كل واحد بيطبع اسمه بس. ارفع فرعين، وبعدها امسح واحد، واكتب الترتيب.`,
          sol: R`~~~bash
for h in pre-receive update post-receive post-update; do
  printf '#!/bin/sh\necho "%s $*"\n' $h > server.git/hooks/$h
  chmod +x server.git/hooks/$h
done
git push origin main feat/a
git push origin :feat/a
~~~

[[pre-receive]] مرة، وبعده [[update]] مرة لكل فرع، وبعده [[post-receive]] و [[post-update]] مرة. والمسح بيعدّي على نفس الأربعة: الـ hash الجديد أصفار.`,
          teach: R`## المعمل

~~~bash
cd ~/lab/gitdeep && mkdir s11 && cd s11
git init -q --bare server.git && git init -q shop && cd shop
echo a > a && git add . && git commit -qm "feat: init"
git remote add origin ../server.git && git push -q -u origin main
~~~

---

## ١. الأربعة وترتيبهم

| الـ hook | بيشتغل | بياخد | لو رجع غير 0 |
|---|---|---|---|
| [[pre-receive]] | مرة، قبل أي حاجة | stdin: سطر [[old new ref]] لكل فرع | الـ push **كله** مرفوض |
| [[update]] | مرة لكل ref | 3 معاملات: [[ref old new]] | الـ ref ده بس مرفوض |
| [[post-receive]] | مرة، بعد ما اتقبل | stdin زي الأول، باللي اتقبل بس | ولا حاجة |
| [[post-update]] | مرة، في الآخر | أسامي الـ refs كمعاملات | ولا حاجة |

~~~bash hooks/update
#!/bin/sh
echo "update: $1 $(echo $2 | cut -c1-7) $(echo $3 | cut -c1-7)"
case $1 in refs/heads/no-*) echo "  الاسم ده ممنوع"; exit 1;; esac
~~~

~~~text git push origin main feat/a no-way
remote: pre-receive: server.git  GIT_DIR=.        
remote:   8e038e8 -> 886150c  refs/heads/main        
remote:   0000000 -> 8e038e8  refs/heads/feat/a        
remote:   0000000 -> 8e038e8  refs/heads/no-way        
remote: update: refs/heads/main 8e038e8 886150c        
remote: update: refs/heads/feat/a 0000000 8e038e8        
remote: update: refs/heads/no-way 0000000 8e038e8        
remote:   الاسم ده ممنوع        
remote: error: hook declined to update refs/heads/no-way        
remote: post-receive: refs/heads/main        
remote: post-receive: refs/heads/feat/a        
remote: post-update: refs/heads/main refs/heads/feat/a        
To ../server.git
   8e038e8..886150c  main -> main
 * [new branch]      feat/a -> feat/a
 ! [remote rejected] no-way -> no-way (hook declined)
error: failed to push some refs to '../server.git'
~~~

- كل اللي الـ hook بيطبعه بيوصل للمستخدم وقدامه [[remote:]]. اكتب رسالة تقوله يعمل إيه، مش «مرفوض».
- [[0000000]] قديم: فرع جديد. [[0000000]] جديد: مسح. لازم تتعامل مع الاتنين قبل أي [[git log old..new]].
- [[no-way]] اترفض لوحده، والباقي دخل. و [[post-receive]] مشافهوش.

عايزها كله أو ولا حاجة، من ناحية المستخدم:

~~~text git push --atomic origin main~0:refs/heads/ok1 no-way
remote: error: hook declined to update refs/heads/no-way        
To ../server.git
 ! [remote rejected] main~0 -> ok1 (atomic push failure)
 ! [remote rejected] no-way -> no-way (hook declined)
error: failed to push some refs to '../server.git'
~~~

### [[update]] ولا [[pre-receive]]؟

قاعدة على فرع لوحده: [[update]]، والباقي ميتأثرش. قاعدة على الـ push كله (صيانة، حجم كلي، main و tag لازم مع بعض): [[pre-receive]].

مشروع «قواعد على السيرفر» في الوحدة فيه [[update]] كامل باختباراته.

### قواعد من غير hook

| الإعداد على السيرفر | بيمنع |
|---|---|
| [[receive.denyNonFastForwards]] | الـ force push |
| [[receive.denyDeletes]] | مسح الفروع والـ tags |
| [[receive.fsckObjects]] | objects بايظة |
| [[receive.maxInputSize]] | push أكبر من حد |

~~~text push --force، ومسح فرع، والاتنين ممنوعين
remote: error: denying non-fast-forward refs/heads/main (you should pull first)        
To ../server.git
 ! [remote rejected] main -> main (non-fast-forward)
error: failed to push some refs to '../server.git'
remote: error: denying ref deletion for refs/heads/feat/a        
To ../server.git
 ! [remote rejected] feat/a (deletion prohibited)
error: failed to push some refs to '../server.git'
~~~

دول على كل الفروع. «main بس» محتاج hook.

### وانت جوه الـ hook

الـ objects الجديدة لسه في مجلد جانبي (quarantine)، ومش في المخزن:

~~~text pre-receive بيطبع المجلدات ويرفض، وبعدها ندوّر على الـ commit على السيرفر
remote: objects في: ./objects/tmp_objdir-incoming-XXXX        
remote: البديل: ./objects        
To ../server.git
 ! [remote rejected] main -> main (pre-receive hook declined)
error: failed to push some refs to '../server.git'
fatal: git cat-file: could not get object info
0
~~~

اترفض؟ المجلد اتمسح، والملف الـ 500MB مخدش مساحة. ولنفس السبب ممنوع تغيّر refs من [[pre-receive]]:

~~~text git update-ref جوه pre-receive
remote: fatal: update_ref failed for ref 'refs/audit/last': ref updates forbidden inside quarantine environment        
remote: rc=128        
~~~

---

## ٢. [[post-receive]]: الـ push بينشر

~~~bash hooks/post-receive
#!/bin/sh
# hooks/post-receive: كل push على main ينزل في ../www
site=$(cd .. && pwd)/www                                  # الـ hook بيشتغل جوه srv.git
while read -r old new ref; do
  [ "$ref" = refs/heads/main ] || { echo "سبت $__{ref#refs/heads/}"; continue; }
  GIT_WORK_TREE="$site" git checkout -q -f main && echo "نزل $(git rev-parse --short "$new") في www"
done
~~~

~~~text git push origin main ثم cat www/index.html
remote: نزل 85d8f02 في www        
To ../srv.git
 * [new branch]      main -> main
v1
~~~

~~~text فرع تاني
remote: سبت feat/a        
To ../srv.git
 * [new branch]      feat/a -> feat/a
index.html
~~~

- [[GIT_WORK_TREE]]: الملفات تنزل في [[www]]، والمخزن مكانه. مفيش [[.git]] جوه الموقع.
- [[checkout -f]]: بيدوس على أي تعديل يدوي، و**بيمسح** الملفات اللي اتمسحت في git.
- [[exit]] بغلط هنا مبيرفضش حاجة: الـ push خلص. لو الـ build وقع، الموقع القديم لازم يفضل شغال، فابني في فولدر جديد وبعدها بدّل symlink.

الـ push بيستنى الـ hook يخلص. شغل طويل (build خمس دقايق)؟ سجّل الطلب في queue، أو شغّله في الخلفية **وافصل الناتج**: [[nohup ./build.sh > build.log 2>&1 &]]. من غير الفصل، المستخدم بيفضل معلّق.

### إيه اللي اتغيّر؟

~~~bash hooks/post-receive
#!/bin/sh
# hooks/post-receive: إيه اللي اتغيّر في الـ push ده؟ وكل خدمة تتبني لوحدها
zero=$(git hash-object --stdin < /dev/null | tr '0-9a-f' 0)
while read -r old new ref; do
  [ "$ref" = refs/heads/main ] || continue
  [ "$new" = "$zero" ] && continue
  if [ "$old" = "$zero" ]; then files=$(git ls-tree -r --name-only "$new")          # أول push
  else files=$(git diff-tree -r --name-only "$old" "$new"); fi
  printf '%s\n' "$files" | sed -n 's#^services/\([^/]*\)/.*#\1#p' | sort -u |
    while read -r svc; do echo "build: $svc"; done
done
~~~

~~~text push فيه commit-ين: واحد في web وواحد في docs
remote: build: web        
To ../srv.git
   c3a32f5..79aa5e1  main -> main
~~~

[[git diff-tree -r --name-only OLD NEW]] بيقارن طرفين الـ push، مهما كان فيه commits في النص. ولو عايز كل commit لوحده:

~~~text git rev-list --reverse HEAD | git diff-tree --stdin -r --name-only --root
c3a32f59a60930990a8dcc1d5e69f1a459c7a700
docs/d
services/api/a
services/web/w
f12f1d7da139be5eb52a279a4c5f13ef2f12b6da
services/web/w
79aa5e1266c592b2fc14cc12790c1951b36371f5
docs/d
~~~

[[--stdin]] بياخد قايمة commits في process واحد، وده أسرع بكتير من لفة بتشغّل git لكل واحد.

---

## ٣. [[--push-option]]: كلّم الـ hook

~~~text git push --push-option=skip-deploy والسيرفر مش مفعّلها
fatal: the receiving end does not support push options
fatal: the remote end hung up unexpectedly
~~~

على السيرفر [[git config receive.advertisePushOptions true]]، والـ hook بيلاقيهم مترقّمين:

~~~bash hooks/post-receive
#!/bin/sh
i=0
while [ $i -lt "$__{GIT_PUSH_OPTION_COUNT:-0}" ]; do
  eval "opt=\$GIT_PUSH_OPTION_$i"
  case $opt in
    skip-deploy) skip=1 ;;
    env=*) target=$__{opt#env=} ;;
    *) echo "مش عارف الخيار: $opt" ;;
  esac
  i=$((i + 1))
done
[ "$skip" ] && { echo "من غير deploy"; exit 0; }
echo "deploy على $__{target:-staging}"
~~~

~~~text git push -o skip-deploy
remote: من غير deploy        
To ../server.git
 * [new branch]      feat/a -> feat/a
~~~

~~~text git push -o env=production -o color=red
remote: مش عارف الخيار: color=red        
remote: deploy على production        
To ../server.git
 * [new branch]      feat/b -> feat/b
~~~

| المكان | بيعمل إيه |
|---|---|
| [[git push --push-option]] أو [[-o]] | ابعت نص. تتكرر |
| [[push.pushOption]] | ابعته لوحده مع كل push |
| [[receive.advertisePushOptions]] | على السيرفر: اقبلهم |
| [[GIT_PUSH_OPTION_COUNT]] | في الـ hook: العدد |
| [[GIT_PUSH_OPTION_0]] | في الـ hook: أول واحد |

الخيار نص جاي من بره. متحطهوش في أمر من غير فحص: [[case]] بقيم معروفة، زي فوق.

GitLab بيستخدمها: [[git push -o ci.skip]] و [[git push -o merge_request.create]]. و GitHub مبيعملش بيها حاجة عامة، وبديله [[[skip ci]]] في رسالة الـ commit.

---

## ٤. محلي: [[post-rewrite]]

بيشتغل بعد [[commit --amend]] و [[rebase]]، وبياخد قايمة «القديم بقى مين»:

~~~text hook بيطبع اللي بيوصله: git commit --amend ثم git rebase -f HEAD~2
post-rewrite: amend
  059e9d5 -> 43c89f2
post-rewrite: rebase
  60ada98 -> 94ba601
  43c89f2 -> c1f10ab
~~~

الاستخدام المفيد: ينبهك إنك عدّلت حاجة مترفعة.

~~~bash .git/hooks/post-rewrite
#!/bin/sh
while read -r old new extra; do
  git branch -r --contains "$old" 2> /dev/null | grep -q . &&
    echo "تنبيه: $(git rev-parse --short "$old") كان مترفع، وبقى $(git rev-parse --short "$new")"
done
exit 0
~~~

~~~text git commit --amend بعد push
تنبيه: 5254c6f كان مترفع، وبقى 39cc9c3
~~~

ولو بتستخدم [[git notes]]، مفيش داعي لـ hook: [[git config notes.rewriteRef refs/notes/commits]] بينقلها لوحده.

## ٥. محلي: [[pre-auto-gc]]

قبل الـ gc التلقائي. [[exit 1]] بيأجّله:

~~~text git gc --auto والـ hook بيرفض
pre-auto-gc: البطارية شغالة، هأجّل
rc=0
1218 objects, 30 kilobytes
~~~

مش بيمنع [[git gc]] اللي بتكتبه بإيدك. وعلى 2.56 لقينا إن [[git maintenance run --auto]] (اللي بيشتغل بعد الـ commit) مندهش الـ hook في تجربتنا، وعلى 2.43 ندهه. فلو عايز تقفل التلقائي فعلًا: [[git config gc.auto 0]].

---

## ٦. الـ hook مش شغال؟

1. **الاسم بالظبط:** [[update]] مش [[update.sh]]، ومن غير [[.sample]].
2. **[[chmod +x]]:** على Linux والماك git بيتجاهله، وبيقول hint. على ويندوز بيشتغل من غيرها، فـ hook متجرّب على ويندوز بيسكت على السيرفر.
3. **أول سطر** [[#!/bin/sh]]، ونهايات السطور LF. مع CRLF: [[cannot exec 'hooks/update': No such file or directory]]، وهو موجود قدامك.
4. **المكان الصح:** [[server.git/hooks/]] على السيرفر، مش في نسختك. والـ hooks مش بتتنقل مع clone ولا push.
5. **الـ PATH على السيرفر أقصر:** [[node]] من nvm مش هيتلاقى. اكتب المسار كامل.
6. **جرّبه بإيدك:** [[cd server.git && echo "$OLD $NEW refs/heads/main" | hooks/post-receive]].

على GitHub مش هتقدر تحط hook سيرفر. البديل: branch protection و rulesets للمنع، و Actions للنشر.

## الخلاصة

- منع: [[update]] (لكل فرع) أو [[pre-receive]] (للكل). تنفيذ: [[post-receive]].
- أصفار في الـ hash: جديد أو مسح. عالجهم الأول.
- [[-o]] بيبعت تعليمات، والسيرفر لازم يفعّلها.
- الشغل الطويل بره الـ hook.`,
          deep: {
            why: R`أي قاعدة على جهاز المبرمج بتتنسي أو بتتخطى. السيرفر هو النقطة الوحيدة اللي كل حاجة بتعدّي منها. ومنصات زي Heroku بنت فكرة «[[git push]] = deploy» على [[post-receive]] بس.`,
            how: R`[[receive-pack]] بيستقبل الـ pack في مجلد quarantine، ويشغّل [[pre-receive]]. لو 0 بينقل الـ objects للمخزن. بعدها لكل ref: [[update]]، ويغيّر الـ ref. وفي الآخر [[post-receive]] و [[post-update]]. وأي حاجة الـ hooks تطبعها بترجع للمستخدم على قناة جانبية (sideband) مع الـ push نفسه، وده أصل كلمة [[remote:]] قدام السطور.`,
            when: R`سيرفر بتاعك أو مخزن deploy. ولو على GitHub أو GitLab.com، استخدم أدواتهم، والدرس ده بيفهّمك هي بتعمل إيه.`,
            mistakes: R`**[[git log old..new]] من غير فحص الأصفار:** [[bad object 0000…]] مع أول فرع جديد.

**قاعدة في [[post-receive]]:** متأخر. الـ push اتقبل خلاص.

**[[git pull]] جوه hook:** [[GIT_DIR]] متصدّر، فبيشتغل على المخزن الغلط. [[unset GIT_DIR]] الأول، أو [[GIT_WORK_TREE … checkout -f]].

**build طويل جوه الـ hook:** كل المبرمجين مستنيين، و Ctrl+C عندهم ممكن يوقف الـ deploy في النص.`,
          },
          ref: [
            { t: "githooks", url: "https://git-scm.com/docs/githooks" },
            { t: "git-receive-pack (quarantine)", url: "https://git-scm.com/docs/git-receive-pack" },
            { t: "git-push: --push-option", url: "https://git-scm.com/docs/git-push#Documentation/git-push.txt--ooption" },
            { t: "Pro Git 8.4: An Example Git-Enforced Policy", url: "https://git-scm.com/book/en/v2/Customizing-Git-An-Example-Git-Enforced-Policy" },
            { t: "GitLab: Push options", url: "https://docs.gitlab.com/topics/git/commit/#push-options" },
          ],
          pre: ["git/git init --bare --shared و git daemon", "git/GIT_DIR و GIT_WORK_TREE و GIT_INDEX_FILE"],
          practice: [
            { lvl: 'سريع', t: R`السيرفر هيتقفل للصيانة ساعة. امنع كل push على المخزن برسالة واضحة، من غير ما توقف الـ fetch ولا تغيّر صلاحيات.`, done: R`[[git push]] مرفوض برسالتك، و [[git fetch]] شغال.`, sol: R`~~~bash server.git/hooks/pre-receive
#!/bin/sh
echo "مقفول للصيانة"; exit 1
~~~

~~~text git push origin feat/b feat/a
remote: مقفول للصيانة        
To ../server.git
 ! [remote rejected] feat/b -> feat/b (pre-receive hook declined)
 ! [remote rejected] feat/a -> feat/a (pre-receive hook declined)
error: failed to push some refs to '../server.git'
~~~

[[pre-receive]] مش [[update]]: قرار واحد على الكل. والـ fetch بيعدّي على [[upload-pack]]، والـ hook ده مالوش دعوة بيه.

خلّي الرسالة تنفع: «لحد 3 العصر. شغلك محفوظ عندك، جرّب تاني بعدها». وعشان متنساهوش مقفول: الـ hook يفحص ملف [[[ -f maintenance ] || exit 0]]، وتفتح وتقفل بـ [[touch]] و [[rm]].` },
            { lvl: 'سريع', t: R`السيرفر مفعّل push options، والـ hook بيفهم [[env=…]]. خلّي كل push من نسختك يروح على [[preview]] من غير ما تكتبها، وبعدها ابعت push واحد على [[production]]. إيه اللي بيوصل للـ hook؟`, done: R`تعرف تقول الخيارات اللي على السطر بتزوّد ولا بتستبدل، وإزاي تتأكد.`, sol: R`~~~text push.pushOption=env=preview
remote: deploy على preview        
To ../server.git
   60ada98..059e9d5  main -> main
~~~

عشان تعرف إيه اللي بيوصل: hook فيه [[env | grep PUSH_OPTION]] بس.

~~~text git push -o env=production ونفس الإعداد موجود
remote: GIT_PUSH_OPTION_0=env=production        
remote: GIT_PUSH_OPTION_COUNT=1        
To ../s.git
 * [new branch]      main -> b
~~~

واحد بس: [[-o]] على السطر **بيلغي** الإعداد، مش بيزوّد عليه.

الإعداد نفسه ينفع يتكرر بـ [[git config --add]]. عشان تصفّر اللي جاي من [[--global]]، حط قيمة فاضية الأول.` },
            { lvl: 'تطبيق', t: R`اعمل deploy بـ push لموقع ثابت: كل push على main ينزل في [[www]]، والفروع التانية لأ. اثبت إن ملف اتمسح في git بيتمسح من [[www]].`, done: R`[[www]] زي main بالظبط بعد كل push، ومفيهوش [[.git]].`, sol: R`~~~bash srv.git/hooks/post-receive
#!/bin/sh
# hooks/post-receive: كل push على main ينزل في ../www
site=$(cd .. && pwd)/www                                  # الـ hook بيشتغل جوه srv.git
while read -r old new ref; do
  [ "$ref" = refs/heads/main ] || { echo "سبت $__{ref#refs/heads/}"; continue; }
  GIT_WORK_TREE="$site" git checkout -q -f main && echo "نزل $(git rev-parse --short "$new") في www"
done
~~~

~~~text v2 ومعاه s.css، وبعدها push بيمسح s.css
remote: نزل 6b08a91 في www        
To ../srv.git
   85d8f02..6b08a91  main -> main
index.html
s.css
remote: نزل 4cf089a في www        
index.html
~~~

- المسح شغال لأن المخزن بيحتفظ بـ index بتاع آخر checkout، فـ git عارف إيه اللي كان محطوط. [[git archive | tar -x]] مبيعرفش، فالملفات القديمة بتتراكم.
- ملف اتحط في [[www]] بإيد حد ومش في git: بيفضل. [[git clean]] بـ [[GIT_WORK_TREE]] بيشيله، وخد بالك من مجلد [[uploads]].
- الرجوع لنسخة قديمة: على السيرفر [[GIT_WORK_TREE=../www git checkout -f v1.2.0 -- .]]، أو [[git revert]] و push، وده أحسن لأنه مكتوب في التاريخ.` },
            { lvl: 'تطبيق', t: R`صلّح: [[pre-receive]] بيمنع push، اتجرّب على ويندوز وشغال. اتنقل على سيرفر Ubuntu، وكل الـ pushes بتعدّي. لاقي السبب من رسالة الـ push نفسها.`, done: R`الـ push بيترفض على Ubuntu، وتعرف تمنع المشكلة من الريبو.`, sol: R`~~~text على Ubuntu، والـ hook من غير chmod +x
hint: The 'hooks/pre-receive' hook was ignored because it's not set as executable.
hint: You can disable this warning with $__btgit config advice.ignoredHook false$__bt.
remote: نزل 816cfbd في www        
To ../srv.git
   4cf089a..816cfbd  main -> main
~~~

الـ hint موجود من الأول، بس محدش بيقرا سطور push نجح. على ويندوز مفيش executable bit، فـ git بيشغّل أي ملف أوله [[#!]].

~~~bash
chmod +x srv.git/hooks/pre-receive
~~~

**متتكررش:** الـ hooks في ريبو، ومعاهم الصلاحية متسجّلة في git نفسه:

~~~bash
git update-index --chmod=+x server-hooks/pre-receive       # شغالة من ويندوز كمان
git ls-files -s server-hooks                               # 100755
install -m 755 server-hooks/pre-receive /srv/git/shop.git/hooks/
~~~

واختبار بعد كل نشر: push لازم يترفض. قاعدة محدش جرّب إنها بترفض، متعرفش إنها شغالة.` },
            { lvl: 'تحدي', t: R`monorepo فيه [[services/api]] و [[services/web]] و [[docs]]. اكتب [[post-receive]] بيطبع [[build: X]] للخدمات اللي اتغيّرت في الـ push ده بس. لازم يتعامل مع: أول push، و push فيه كذا commit، وتعديل في docs بس، ومسح main.`, done: R`أول push: الاتنين. تعديل web وبعده docs: web بس. docs بس: ولا حاجة.`, sol: R`~~~bash hooks/post-receive
#!/bin/sh
# hooks/post-receive: إيه اللي اتغيّر في الـ push ده؟ وكل خدمة تتبني لوحدها
zero=$(git hash-object --stdin < /dev/null | tr '0-9a-f' 0)
while read -r old new ref; do
  [ "$ref" = refs/heads/main ] || continue
  [ "$new" = "$zero" ] && continue
  if [ "$old" = "$zero" ]; then files=$(git ls-tree -r --name-only "$new")          # أول push
  else files=$(git diff-tree -r --name-only "$old" "$new"); fi
  printf '%s\n' "$files" | sed -n 's#^services/\([^/]*\)/.*#\1#p' | sort -u |
    while read -r svc; do echo "build: $svc"; done
done
~~~

~~~text أول push
remote: build: api        
remote: build: web        
To ../srv.git
 * [new branch]      main -> main
~~~

~~~text commit في web و commit في docs
remote: build: web        
To ../srv.git
   c3a32f5..79aa5e1  main -> main
~~~

~~~text docs بس: مفيش build
To ../srv.git
   79aa5e1..5254c6f  main -> main
~~~

- **أول push:** [[old]] أصفار ومفيش حاجة تقارن بيها، فكل الخدمات بتتبني.
- **طرفين الـ push مش آخر commit:** لو كتبت [[git diff-tree HEAD]]، كان شاف docs بس، و web مكانتش هتتبني. ده غلط مشهور في سكربتات CI.
- **[[zero]] محسوب مش مكتوب:** ٤٠ صفر في sha1 و ٦٤ في sha256.
- **ناقص إيه؟** تعديل في مكتبة مشتركة ([[libs/ui]]) لازم يبني كل اللي بيستخدمها. جدول اعتمادات في ملف، أو أداة زي Nx و Turborepo.

نفس الفكرة في GitHub Actions: [[paths:]]، أو [[git diff --name-only $__{{ github.event.before }} $__{{ github.sha }}]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/gc"; printf '[user]\n\tname = ali\n\temail = ali@example.com\n[init]\n\tdefaultBranch = main\n[core]\n\tautocrlf = false\n' > gc
git init -q --bare s.git; git init -q r; cd r; echo a > a; git add .; git commit -qm init; git remote add origin ../s.git; H=../s.git/hooks
hook() { cat > "$1"; chmod +x "$1"; }
hook $H/update <<'X'
#!/bin/sh
case $1 in refs/heads/no-*) echo "name refused"; exit 1;; esac
X
hook $H/post-receive <<'X'
#!/bin/sh
while read old new ref; do echo "got $ref opts=$GIT_PUSH_OPTION_COUNT $GIT_PUSH_OPTION_0"; done
X
git branch no-way; git push origin main no-way > ../o 2>&1; echo "rc=$?"; grep -o 'name refused' ../o; grep -o 'got refs.*opts=' ../o
git push --atomic origin main:ok no-way 2>&1 | grep -o 'atomic push failure'
git push -o x origin main:b1 2>&1 | grep -o 'does not support push options'
git -C ../s.git config receive.advertisePushOptions true; git push -o env=dev origin main:b1 2>&1 | grep -o 'got refs/heads/b1 opts=1 env=dev'
git -C ../s.git config receive.denyDeletes true; git push origin :b1 2>&1 | grep -o 'deletion prohibited'
hook .git/hooks/post-rewrite <<'X'
#!/bin/sh
echo "rewrite $1 $(wc -l | tr -d ' ')"
X
git commit -q --amend -m init2 2>&1
git rev-list HEAD | git diff-tree --stdin -r --root --name-only | tail -1`, expect: [R`rc=1`, R`name refused`, R`got refs/heads/main opts=`, R`atomic push failure`, R`does not support push options`, R`got refs/heads/b1 opts=1 env=dev`, R`deletion prohibited`, R`rewrite amend 1`, R`a`] },
          ],
        },
      ],
    },
]);
