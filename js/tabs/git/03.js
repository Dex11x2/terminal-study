// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "Git في السكربتات والإعدادات",
      l: 2,
      n: "سكربت يسأل Git «فيه تغييرات؟»، ومشاكل الملكية ونهايات السطور بين ويندوز ولينكس",
      time: R`حوالي ٥ ساعات (٣ دروس، و ٦ مشاريع بحلولها، منها أداة بتشتغل على سيرفر)`,
      goal: [
        R`تسأل Git «فيه تغيير؟» من سكربت، وتفرّق بين «لأ» و «السؤال نفسه فشل».`,
        R`تكتب سكربت بيتشغّل كل ساعة من غير ما يقع لما ميبقاش فيه جديد.`,
        R`تفهم رسالة [[dubious ownership]]، وتختار بين [[chown]] و [[safe.directory]] حسب السبب.`,
        R`تدخّل [[.gitattributes]] لمشروع قديم في commit لوحده، من غير ما تخسر [[git blame]].`,
        R`تعرف ليه سكربت شغال على ويندوز بيقع على لينكس بـ [[required file not found]].`,
      ],
      use: {
        work: R`كل سيرفر عليه سكربتات بتنادي Git وهي لوحدها بالليل. اللي بيفرق بين سكربت بتنساه وسكربت بيصحّيك: رقم خروج متقري صح، ومالك الملفات مظبوط، ونهايات سطور ثابتة.`,
        cs: R`رقم الخروج (exit code) هو العقد بين البرامج: [[0]] نجاح، وأي حاجة تانية ليها معنى. والوحدة كمان عن فكرة إن نفس الكلام ممكن يبقى بايتات مختلفة، وإن البرنامج بيشتغل بصلاحيات اللي شغّله مش اللي كتبه.`,
        prog: R`هتكتب سكربت بيشغّل الاختبارات بس لو ملفاتها اتغيّرت، وفاحص للملفات المتولّدة في الـ CI، ومحوّل نهايات سطور بيثبت إنه مغيّرش حرف، ومخزن لتاريخ إعدادات السيرفر بـ ١٢ اختبار.`,
      },
      lab: R`mkdir -p ~/lab/scripts && cd ~/lab/scripts && git init -b main
git config core.autocrlf false        # عشان تشوف نهايات السطور زي ما هي
echo 1 > a.txt && git add . && git commit -m init
# درس safe.directory محتاج لينكس وأكتر من يوزر. من غير سيرفر:
# docker run --rm -it ubuntu:24.04 bash
# وجواه: apt update && apt install -y git sudo && useradd -m deploy`,
      pre: [
        { to: "git/git diff", why: R`الفرق بين التعديل والمتجهز وآخر commit` },
        { to: "git/git config", why: R`[[--global]] و [[--local]]` },
        { to: "bash", why: R`السكربتات هنا bash: متغيرات و [[if]] و [[||]]` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[only-if-changed.sh]]: متشغّلش الاختبارات على الفاضي`, what: R`ريبو فيه [[api]] و [[web]]، واختبارات الـ api بتاخد ٥ دقايق. سكربت بيفتكر آخر commit نجحت عليه، ولو ملفاتها متغيّرتش من ساعتها بيتخطاها. من درس «git diff --quiet».`, done: R`تعديل في [[web]] مبيشغّلش اختبارات [[api]]، والفشل مبيتسجّلش كنجاح، وملف جديد لسه من غير add بيتحسب تغيير.`, sol: R`## شكله

~~~text أول مرة، وتاني مرة
▶ api: sh -c echo running api tests
running api tests
✓ api: نجح، واتسجّل على 89aae69
- api: مفيش تغيير من 89aae69، فمش محتاج يشتغل
~~~

~~~text بعد commit في web بس
- api: مفيش تغيير من 89aae69، فمش محتاج يشتغل
~~~

~~~text الأمر فشل (رقم الخروج 3 زي الأمر)
▶ api: sh -c echo broken; exit 3
broken
✗ api: الأمر فشل (3)، ومش هسجّل نجاح
~~~

## الكود

~~~bash only-if-changed.sh
#!/bin/sh
# sh only-if-changed.sh NAME "PATH PATH..." COMMAND...
# شغّل الأمر بس لو الملفات دي اتغيّرت من آخر مرة نجح فيها
[ $# -ge 3 ] || { echo 'الاستخدام: sh only-if-changed.sh NAME "PATHS" COMMAND...' >&2; exit 2; }
ref=refs/passed/$1 name=$1 paths=$2; shift 2
set -f                                             # $paths من غير quotes تحت عشان تتقسم، ومن غير فك نجوم
git check-ref-format "$ref" || { echo "الاسم ده مينفعش: $name" >&2; exit 2; }
new_files() { git ls-files --others --exclude-standard -- $paths; }

if git rev-parse -q --verify "$ref" > /dev/null; then
  git diff --quiet "$ref" -- $paths
  case $? in
    0) if [ -z "$(new_files)" ]; then
         echo "- $name: مفيش تغيير من $(git rev-parse --short "$ref")، فمش محتاج يشتغل"; exit 0; fi ;;
    1) ;;
    *) echo "✗ $name: git diff فشل، فهشغّل الأمر احتياطي" >&2 ;;
  esac
fi

echo "▶ $name: $*"
"$@" || { code=$?; echo "✗ $name: الأمر فشل ($code)، ومش هسجّل نجاح" >&2; exit $code; }

# النجاح بيتسجّل على commit، فلازم اللي اتجرّب يبقى هو نفسه اللي في الـ commit
if git diff --quiet HEAD -- $paths && [ -z "$(new_files)" ]; then
  git update-ref "$ref" HEAD; echo "✓ $name: نجح، واتسجّل على $(git rev-parse --short HEAD)"
else echo "✓ $name: نجح، بس عندك تعديلات من غير commit فمتسجّلش"; fi
~~~

~~~bash الاستخدام
sh only-if-changed.sh api "api package.json" npm test --prefix api
~~~

## الشرح

- **فين الذاكرة؟** في ref اسمه [[refs/passed/api]]. الـ ref مجرد اسم بيشاور على commit، زي الفرع، بس بره [[refs/heads]] فمش هيبان في [[git branch]] ولا هيترفع مع [[git push]].
- **[[git diff --quiet "$ref" -- $paths]]:** قارن الملفات دي دلوقتي بالـ commit اللي نجح. من غير [[--]] ممكن Git يفتكر اسم الفولدر فرع.
- **[[case $?]] بتلات حالات:** ٠ مفيش فرق، و ١ فيه، وأي رقم تاني خطأ. في الخطأ بنشغّل الأمر: الاختيار الآمن لما متكونش عارف هو إنك تختبر.
- **[[new_files]]:** [[git diff]] مبيشوفش الملفات اللي Git مش متابعها، فبنسأل عنها لوحدها.
- **آخر جزء:** لو اختبرت وعندك تعديل من غير commit، اللي نجح مش هو اللي في الـ commit، فمبنسجّلش.
- **[[package.json]] في المسارات:** تحديث مكتبة بيكسر الـ api من غير ما ملف جواها يتغيّر. اكتب كل حاجة الاختبار بيعتمد عليها.

**الغلطة الشائعة:** تسجّل النجاح قبل ما تشغّل الأمر. أول فشل هيتخطى للأبد.

**حدوده:** مسارات فيها مسافات مش مدعومة (بتتقسم). و [[git gc]] مبيمسحش الـ commit ده طول ما الـ ref موجود.` },
        { lvl: 'صغير', t: R`[[safe-dirs.sh]]: نضّف قايمة اللي واثق فيهم`, what: R`بعد سنة على السيرفر القايمة بقى فيها مشاريع اتمسحت، وفولدرات بقت بتاعتك خلاص، و [[*]] حد حطها وهو مستعجل. سكربت بيراجعها ويقول على كل سطر: لازم ولا لأ، وبـ [[--clean]] ينضّف. من درس «safe.directory».`, done: R`الخمس حالات بتطلع صح، و [[--clean]] بيسيب المحتاج بس ويحفظ القايمة القديمة، وتشغيله تاني مبيعملش حاجة.`, sol: R`## شكله

على أوبونتو 24.04، كـ root:

~~~text sh safe-dirs.sh
لازم    /srv/lab2/theirs  (صاحبه deploy)
بتاعك   /srv/lab2/mine  ← مش محتاج استثناء
مش موجود /srv/old-api
خطر    *  ← بيثق في أي فولدر على الجهاز
تكرار   /srv/lab2/theirs
---
5 في القايمة، والمحتاجين فعلًا: 1
للتنضيف: sh safe-dirs.sh --clean
~~~

~~~text وبعد --clean
لازم    /srv/lab2/theirs  (صاحبه deploy)
---
1 في القايمة، والمحتاجين فعلًا: 1
~~~

## الكود

~~~bash safe-dirs.sh
#!/bin/sh
# sh safe-dirs.sh [--clean]: راجع قايمة safe.directory: مين لسه لازم، ومين خطر، ومين مالوش لازمة
clean=; [ "$__{1:-}" = --clean ] && clean=yes
all=$(git config --global --get-all safe.directory) || { echo "القايمة فاضية. تمام."; exit 0; }
tmp=$(mktemp); trap 'rm -f "$tmp"' EXIT

keep() { printf '%s\n' "$1" >> "$tmp"; }
echo "$all" | while IFS= read -r dir; do
  if grep -qxF -- "$dir" "$tmp"; then echo "تكرار   $dir"
  elif [ "$dir" = '*' ]; then echo "خطر    *  ← بيثق في أي فولدر على الجهاز"
  else case $dir in
    *'/*') echo "واسع    $dir  ← كل اللي جوه الفولدر ده"; keep "$dir" ;;
    *) if [ ! -d "$dir" ]; then echo "مش موجود $dir"
       elif [ -O "$dir" ] && { [ ! -e "$dir/.git" ] || [ -O "$dir/.git" ]; }; then echo "بتاعك   $dir  ← مش محتاج استثناء"
       else echo "لازم    $dir  (صاحبه $(stat -c %U "$dir" 2> /dev/null || echo '؟'))"; keep "$dir"; fi ;;
  esac; fi
done

n=$(echo "$all" | wc -l | tr -d ' '); k=$(wc -l < "$tmp" | tr -d ' ')
echo "---"
echo "$n في القايمة، والمحتاجين فعلًا: $k"
[ "$n" != "$k" ] || exit 0
[ -n "$clean" ] || { echo "للتنضيف: sh safe-dirs.sh --clean"; exit 1; }
git config --global --get-all safe.directory > "$HOME/safe-directory.bak"
git config --global --unset-all safe.directory
while IFS= read -r dir; do git config --global --add safe.directory "$dir"; done < "$tmp"
echo "اتنضفت. القايمة القديمة في ~/safe-directory.bak"
~~~

## الشرح

- **[[--get-all]]:** الإعداد ده ليه كذا قيمة. [[git config safe.directory]] العادي بيرجّع آخر واحدة بس.
- **[[-O FILE]]:** في [[test]] معناها «الملف ده بتاعي؟». لو الفولدر و [[.git]] بتوعك، Git مش هيعترض أصلًا، فالاستثناء مالوش لازمة.
- **الملف المؤقت [[$tmp]]:** الـ [[while]] بعد [[|]] بيشتغل في shell فرعي، فأي متغير بيتغيّر جواه بيضيع بعده. الملف بيعيش. وده كمان مكان بنعرف منه التكرار.
- **[[grep -qxF --]]:** [[-x]] السطر كله، و [[-F]] نص عادي مش pattern (المسار فيه نقط، و [[*]] ليها معنى في الـ regex).
- **التنضيف:** بنمسح الكل ونضيف المحتاج، بعد ما نحفظ نسخة. أبسط من مسح سطر سطر: [[--unset]] بياخد regex، و [[*]] لوحدها بتطلّع [[invalid pattern]].

**الغلطة الشائعة:** تشغّله بـ [[sudo]] وتفتكر إنك نضّفت قايمتك. كل يوزر ليه [[~/.gitconfig]]، فشغّله باليوزر اللي المشكلة عنده.` },
        { lvl: 'متوسط', t: R`[[gen-check.sh]]: حد نسي يولّد الملفات؟`, what: R`في المشروع ملفات بيكتبها أمر: توثيق من الكود، أو types من الـ API. حد بيعدّل المصدر وينسى يشغّل الأمر، فالملف يبقى قديم. سكربت للـ CI بيشغّل الأمر على نسخة نضيفة ويقارن، ويكتب أنهي ملف وإزاي يتصلّح. من درس «git diff --quiet».`, done: R`بيمسك القديم والناقص، وبيفرّق بين «نسيت» و «الأمر فشل» (٢)، وبيكشف الأمر اللي ناتجه بيتغيّر لوحده، وفولدرك متلمسش.`, sol: R`## شكله

~~~text sh gen-check.sh "sh gen.sh" (رقم الخروج 1)
✗ ملفات متولّدة قديمة:
  docs/commands.md (قديم)

-- deploy: ships the build
+- deploy: ships the build and restarts

الحل: sh gen.sh && git add -A && git commit
~~~

~~~text أمر فيه تاريخ أو رقم عشوائي
✗ الأمر بيطلّع ناتج مختلف كل مرة (تاريخ؟ ترتيب عشوائي؟):
 docs/stamp.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

~~~text الأمر نفسه واقع (رقم الخروج 2)
✗ الأمر نفسه فشل:
sh: nope.sh: No such file or directory
~~~

## الكود

~~~bash gen-check.sh
#!/bin/sh
# sh gen-check.sh "COMMAND": الملفات المتولّدة اللي في الريبو لسه زي اللي الأمر بيطلّعه؟
# بيشتغل على نسخة نضيفة من آخر commit، فمبيلمسش فولدرك ومبيتخدعش بيه
set -eu
[ $# -eq 1 ] || { echo 'الاستخدام: sh gen-check.sh "COMMAND"' >&2; exit 2; }
top=$(git rev-parse --show-toplevel)
box=$(mktemp -d); wt=$box/wt
git worktree add -q --detach "$wt" HEAD
trap 'cd "$top"; git worktree remove --force "$wt"; rm -rf -- "$box"' EXIT
cd "$wt"

gen() { sh -c "$1" > "$box/log" 2>&1 || { echo "✗ الأمر نفسه فشل:" >&2; tail -n 20 "$box/log" >&2; exit 2; }; }
gen "$1"
git add -A
if git diff --cached --quiet; then echo "✓ كل الملفات المتولّدة محدّثة"; exit 0; fi

# اشتغل تاني: لو الناتج اتغيّر لوحده، المشكلة في الأمر مش في اللي نسي
gen "$1"
if ! git diff --quiet; then
  echo "✗ الأمر بيطلّع ناتج مختلف كل مرة (تاريخ؟ ترتيب عشوائي؟):"
  git diff --stat; exit 1
fi

echo "✗ ملفات متولّدة قديمة:"
git diff --cached --name-status | while read -r state file; do
  case $state in A) say="ناقص من الريبو" ;; D) say="مبقاش بيتولّد" ;; *) say="قديم" ;; esac
  echo "  $file ($say)"
  [ -z "$__{GITHUB_ACTIONS:-}" ] || echo "::error file=$file::الملف المتولّد ده $say. شغّل: $1"
done
echo
git diff --cached -U0 | grep '^[-+]' | grep -v -e '^--- ' -e '^+++ ' | head -n 10
echo
echo "الحل: $1 && git add -A && git commit"
exit 1
~~~

~~~yaml في .github/workflows/ci.yml
- run: sh gen-check.sh "npm run docs"
~~~

## الشرح

- **worktree مؤقت:** في التجربة كان عندنا تعديل بالغلط في الملف المتولّد على الديسك. لو الفحص اشتغل في فولدرنا كان هيمسحه ويقول «تمام». هو بيفحص **الـ commit**، مش فولدرك.
- **[[git add -A]] ثم [[diff --cached]]:** عشان الملفات الجديدة تتحسب. [[git diff]] لوحده مبيشوفش ملف متولّد محدش عمله add، وده أشهر ثغرة في الفحص ده.
- **التشغيل التاني:** لو نفس الأمر طلّع ناتج تاني، الفحص هيفشل كل مرة عند كل الناس. بنقول ده صراحة بدل ما حد يقعد يولّد ويرفع.
- **[[::error file=...::]]:** صيغة GitHub Actions، بتكتب الخطأ على الملف نفسه في صفحة الـ PR. بتتطبع بس لو [[GITHUB_ACTIONS]] موجود.
- **[[-U0]]:** من غير سطور سياق، فبنعرض اللي اتغيّر بس.

**الغلطة الشائعة:** تسيب الملف المتولّد بره الريبو وفي [[.gitignore]]، وتفحصه بـ [[git diff]]. مش هيقول حاجة أبدًا.

**مشروع Node؟** الفولدر المؤقت مفيهوش [[node_modules]]، فالأمر يبقى [["npm ci && npm run docs"]].` },
        { lvl: 'متوسط', t: R`[[fix-eol.sh]]: وحّد نهايات السطور، واثبت إنك مغيّرتش حرف`, what: R`مشروع قديم نصه CRLF. سكربت بيكتب [[.gitattributes]] مناسب للملفات اللي فيه، ويوحّد كل حاجة في commit لوحده، ويتأكد إن مفيش أي فرق غير نهايات السطور، ويخلّي [[git blame]] يتخطاه. من درس «.gitattributes».`, done: R`[[git ls-files --eol]] مفيهوش [[i/crlf]]، و [[git blame]] لسه بيقول أصحاب السطور الأصليين، ولو شغّلته تاني بيقول مفيش حاجة.`, sol: R`## شكله

~~~text sh fix-eol.sh
ملفات متخزنة بـ CRLF: 3 من 5
كتبت .gitattributes:
  * text=auto eol=lf
  *.bat text eol=crlf
  *.png binary
✓ 3 ملفات اتوحّدت في commit لوحده. متخزن بـ CRLF دلوقتي: 0
الفريق: git pull، وكل واحد يكتب مرة: git config blame.ignoreRevsFile .git-blame-ignore-revs
~~~

~~~text git ls-files --eol ثم git log --format=%s
i/lf    w/lf    attr/text=auto eol=lf 	.git-blame-ignore-revs
i/lf    w/lf    attr/text=auto eol=lf 	.gitattributes
i/lf    w/lf    attr/text=auto eol=lf 	app.js
i/lf    w/lf    attr/text=auto eol=lf 	lib.js
i/-text w/-text attr/-text            	logo.png
i/lf    w/lf    attr/text=auto eol=lf 	my notes.txt
i/lf    w/crlf  attr/text eol=crlf    	run.bat
Ignore the line endings commit in git blame
Normalize line endings
init
~~~

## الكود

~~~bash fix-eol.sh
#!/bin/sh
# sh fix-eol.sh: دخّل .gitattributes لمشروع قديم، ووحّد نهايات السطور في commit لوحده
set -eu
cd "$(git rev-parse --show-toplevel)"
stop() { echo "✗ $1" >&2; exit 1; }
[ -z "$(git status --porcelain)" ] || stop "عندك تعديلات. اعملها commit أو stash الأول"
crlf() { git ls-files --eol | grep -cE '^i/(crlf|mixed)' || true; }
echo "ملفات متخزنة بـ CRLF: $(crlf) من $(git ls-files | wc -l | tr -d ' ')"

if [ -e .gitattributes ] && git check-attr text -- some-file | grep -qE 'auto|: set'; then
  echo "فيه قاعدة عامة في .gitattributes، هستخدمها زي ما هي"
else
  { [ ! -e .gitattributes ] || cat .gitattributes
    echo '* text=auto eol=lf'
    # سكربتات CMD بس لو موجودة، وكل امتداد git شايفه binary في المشروع ده
    git ls-files '*.bat' '*.cmd' | sed 's/.*\./*./; s/$/ text eol=crlf/' | LC_ALL=C sort -u
    git ls-files --eol | grep '^i/-text' | cut -f2 | grep '\.[A-Za-z0-9]*$' | sed 's/.*\./*./; s/$/ binary/' | LC_ALL=C sort -u
  } > .gitattributes.new
  mv .gitattributes.new .gitattributes
  echo "كتبت .gitattributes:"; sed 's/^/  /' .gitattributes
fi

git add .gitattributes
git add --renormalize .
git diff --cached --quiet && { echo "مفيش حاجة محتاجة تتوحّد."; exit 0; }

# الدليل: لو شلنا الـ CR من الحساب، مفيش أي سطر اتغيّر
if ! git diff --cached --ignore-cr-at-eol --quiet -- . ':!.gitattributes'; then
  git diff --cached --ignore-cr-at-eol --stat -- . ':!.gitattributes'
  git reset -q --hard
  stop "فيه تغيير غير نهايات السطور، فلغيت كل حاجة"
fi
n=$(git diff --cached --name-only -- . ':!.gitattributes' | wc -l | tr -d ' ')
git commit -q -m "Normalize line endings" -m "No content changes: git show --ignore-cr-at-eol is empty for the files."

# git blame يتخطى الـ commit ده
git rev-parse HEAD >> .git-blame-ignore-revs
git add .git-blame-ignore-revs
git commit -q -m "Ignore the line endings commit in git blame"
git config blame.ignoreRevsFile .git-blame-ignore-revs

# الملفات على الديسك تطلع من جديد بالقواعد الجديدة (الشجرة نضيفة، فمفيش حاجة تضيع)
git rm -q -r --cached . && git reset -q --hard
echo "✓ $n ملفات اتوحّدت في commit لوحده. متخزن بـ CRLF دلوقتي: $(crlf)"
echo "الفريق: git pull، وكل واحد يكتب مرة: git config blame.ignoreRevsFile .git-blame-ignore-revs"
~~~

## الشرح

- **بيقرا المشروع الأول:** [[i/-text]] في [[ls-files --eol]] معناها Git شايف الملف binary. من دول بنطلّع الامتدادات ونكتب لكل واحد سطر [[binary]]. وسطور bat بتتكتب بس لو فيه ملفات bat.
- **الترتيب:** القاعدة العامة الأول، وبعدها الاستثناءات، لأن آخر سطر مطابق هو اللي بيكسب.
- **الدليل:** [[--ignore-cr-at-eol]] بيتجاهل الـ CR في آخر السطر. لو [[--quiet]] رجّع صفر، الكلام هو هو. لو لأ، السكربت بيلغي كل حاجة ويوريك الملف.
- **commitين:** التاني محتاج رقم الأول، فمينفعش يبقوا واحد.
- **[[.git-blame-ignore-revs]]:** GitHub بيقراه لوحده من الاسم ده، أما على جهازك محتاج الإعداد [[blame.ignoreRevsFile]] مرة.
- **آخر خطوة:** [[git rm --cached]] ثم [[reset --hard]] بيطلّعوا الملفات على الديسك من جديد. [[run.bat]] بقى [[w/crlf]] على الجهاز و [[i/lf]] جوه الريبو. ده آمن هنا **لأننا اتأكدنا فوق** إن مفيش تعديلات.

**قبل ما تشغّله على مشروع فريق:** اتفقوا على يوم. أي فرع مفتوح هيلاقي تعارض في كل ملف اتوحّد. اللي عنده فرع يحدّثه بـ [[git merge -X renormalize origin/main]].

**الغلطة الشائعة:** تحط التوحيد مع تعديل حقيقي في commit واحد. المراجع هيشوف المشروع كله متغيّر ومش هيلاقي تعديلك.` },
        { lvl: 'كبير', t: R`[[conf-keeper]]: مين غيّر إعدادات السيرفر، وإمتى، ورجّعها`, what: R`الموقع وقع، وحد عدّل ملف nginx امبارح ومحدش فاكر كان إيه. أداة للسيرفر: تقولها تابع [[/etc/nginx]]، وكل ١٠ دقايق تسجّل لو فيه تغيير، وتوريك الفرق، وترجّع أي نسخة بصلاحياتها. من الدروس التلاتة.`, done: R`الـ ١٢ اختبار ناجحين من غير root وبـ root، و save من غير تغيير مبيعملش commit، و restore بيوريك الفرق ومبيغيّرش غير بـ [[--yes]].`, ext: R`زوّد أمر فحص بعد الرجوع ([[nginx -t]]) ولو فشل يرجّع الملف القديم لوحده. أو ابعت تنبيه لما save يسجّل تغيير محدش كتبله رسالة.`, sol: R`## شكله

على أوبونتو 24.04 كـ root، بملفات مشروع اسمه shop:

~~~text المتابعة، وأول نسخة، ونسخة من غير تغيير
+ /etc/shop
✓ 896d6ab before the redesign
- مفيش تغيير
~~~

~~~text حد غيّر البورت وصلاحيات ملف الأسرار: conf-keeper status
== /etc/shop/sites/shop.conf
-  listen 80;
+  listen 8080;
== الصلاحيات
-640 root:deploy /etc/shop/shop.env
+644 root:deploy /etc/shop/shop.env
~~~

~~~text conf-keeper save ثم conf-keeper log
✓ f07f7d1 auto: /etc/shop/sites/shop.conf (files: 1)
f07f7d1  2026-12-20 11:40  root  auto: /etc/shop/sites/shop.conf (files: 1)
896d6ab  2026-12-20 11:40  root  before the redesign
~~~

~~~text conf-keeper restore /etc/shop/sites/shop.conf HEAD~1
@@ -1,4 +1,4 @@
 server {
-  listen 8080;
+  listen 80;
   root /srv/shop;
 }
ده اللي هيتغيّر. للتنفيذ: conf-keeper restore /etc/shop/sites/shop.conf HEAD~1 --yes
~~~

~~~text ونفس الأمر بـ --yes (آخره)
✓ /etc/shop/sites/shop.conf رجع لنسخة 896d6ab. القديم في /etc/shop/sites/shop.conf.before-restore
~~~

~~~text sh test-conf-keeper.sh
نجح 12، وفشل 0
~~~

## الأجزاء

| الملف | شغلته |
|---|---|
| [[paths]] | الملفات اللي بنتابعها، سطر لكل واحد |
| [[files/]] | صورة من الملفات الحقيقية بنفس مساراتها |
| [[owners]] | الصلاحيات والمالك لكل ملف |
| [[.git]] | التاريخ: كل نسخة اتسجّلت ومين سجّلها |

كله في [[/var/lib/conf-keeper]].

## ليه نسخة، ومش [[git init]] جوه [[/etc]]؟

- [[.git]] جوه فولدر إعدادات ممكن خدمة تقراه أو تنشره.
- كنا هنلاقي نفسنا قدام [[dubious ownership]]: [[/etc]] بتاع root، وأي يوزر هيجرّب [[git status]] هيترفض.
- Git بيحفظ من الصلاحيات «قابل للتشغيل» بس. [[640]] و [[644]] عنده واحد، وده فرق كبير في ملف أسرار. عشان كده [[owners]].

فيه أداة جاهزة بنفس الفكرة لـ [[/etc]] كله اسمها [[etckeeper]]. الفرق إن دي بتتابع اللي تختاره بس، ومفهومة سطر سطر.

## الكود

~~~bash conf-keeper.sh
#!/bin/sh
# conf-keeper: تاريخ لملفات الإعدادات على السيرفر (زي /etc/nginx)، بـ git
#   conf-keeper add PATH...      تابع ملف أو فولدر
#   conf-keeper save [MESSAGE]   سجّل لو فيه تغيير (ده اللي الـ timer بيشغّله)
#   conf-keeper status           إيه اللي اتغيّر من آخر save
#   conf-keeper log [PATH]       التاريخ
#   conf-keeper restore PATH [VERSION] [--yes]   رجّع نسخة قديمة، بعد ما توريك الفرق
set -eu
umask 077                                          # الإعدادات فيها أسرار: المخزن لصاحبه بس
store=$__{CONF_STORE:-/var/lib/conf-keeper}
die() { echo "✗ $1" >&2; exit "$__{2:-1}"; }
g() { git -C "$store" -c user.name="$__{SUDO_USER:-$(id -un)}" -c user.email="$(id -un)@$(hostname)" -c core.autocrlf=false -c commit.gpgSign=false "$@"; }

open_store() {
  [ -d "$store/.git" ] || { mkdir -p "$store/files"; git init -q "$store"; : > "$store/paths"; : > "$store/owners"; }
  # الـ timer و save بإيدك ممكن ييجوا مع بعض
  mkdir "$store/.git/keeper.lock" 2> /dev/null || die "save تاني شغال (لو متأكد إنه لأ: rmdir $store/.git/keeper.lock)" 3
  trap 'rmdir "$store/.git/keeper.lock"' EXIT
}

# صورة من الملفات الحقيقية جوه المخزن، ومعاها الصلاحيات والمالك لأن git مبيحفظهمش
snapshot() {
  rm -rf -- "$__{store:?}/files"; mkdir "$store/files"
  while IFS= read -r p; do
    [ -e "$p" ] || { echo "! $p مبقاش موجود" >&2; continue; }
    mkdir -p "$store/files$(dirname "$p")"; cp -a -- "$p" "$store/files$p"
  done < "$store/paths"
  (cd "$store/files" && find . -mindepth 1 -printf '%m %u:%g /%P\n' | LC_ALL=C sort -k3) > "$store/owners"
  g add -A -f
}

full() { case $1 in /*) printf '%s\n' "$__{1%/}" ;; *) printf '%s/%s\n' "$(pwd)" "$__{1%/}" ;; esac; }

cmd=$__{1:-help}; [ $# -eq 0 ] || shift
case $cmd in
add)
  [ $# -gt 0 ] || die "اكتب الملف أو الفولدر" 2
  open_store
  for a; do p=$(full "$a"); [ -e "$p" ] || die "مش موجود: $p"
    grep -qxF -- "$p" "$store/paths" || { echo "$p" >> "$store/paths"; echo "+ $p"; }; done ;;
save)
  open_store; snapshot
  if g diff --cached --quiet; then echo "- مفيش تغيير"; exit 0; fi
  n=$(g diff --cached --name-only -- files | wc -l | tr -d ' ')
  first=$(g diff --cached --name-only -- files | head -n 1)
  g commit -q -m "$__{*:-auto: $__{first#files} (files: $n)}"
  echo "✓ $(g log -1 --format='%h %s')" ;;
status)
  open_store; snapshot
  if g diff --cached --quiet; then echo "زي آخر save"; else g diff --cached -- files owners | grep -E '^(\+\+\+|[-+][^-+])' | sed 's|^+++ b/files|== |; s|^+++ b/owners|== الصلاحيات|'; exit 1; fi ;;
log)
  [ -d "$store/.git" ] || die "لسه مفيش تاريخ"
  if [ $# -gt 0 ]; then g log --format='%h  %ad  %an  %s' --date=format:'%Y-%m-%d %H:%M' -- "files$(full "$1")"
  else g log --format='%h  %ad  %an  %s' --date=format:'%Y-%m-%d %H:%M'; fi ;;
restore)
  yes=; path=; rev=HEAD
  for a; do case $a in --yes) yes=1 ;; *) if [ -z "$path" ]; then path=$(full "$a"); else rev=$a; fi ;; esac; done
  [ -n "$path" ] || die "اكتب الملف" 2
  g cat-file -e "$rev:files$path" 2> /dev/null || die "مفيش $path في النسخة $rev"
  [ "$(g cat-file -t "$rev:files$path")" = blob ] || die "رجّع ملف ملف، مش فولدر"
  new=$(mktemp); trap 'rm -f "$new"' EXIT; g show "$rev:files$path" > "$new"
  meta=$(g show "$rev:owners" | awk -v p="$path" '{ q = substr($0, index($0, "/")) } q == p { print $1, $2 }')
  now=$(stat -c '%a %U:%G' "$path" 2> /dev/null || true)
  if [ -e "$path" ] && cmp -s "$path" "$new" && [ "$now" = "$meta" ]; then echo "- $path هو هو"; exit 0; fi
  [ "$now" = "$meta" ] || echo "الصلاحيات: $__{now:-مفيش ملف} ← $meta"
  diff -u "$path" "$new" 2> /dev/null | sed 1,2d || true
  [ -n "$yes" ] || { echo "ده اللي هيتغيّر. للتنفيذ: conf-keeper restore $path $rev --yes"; exit 0; }
  [ ! -e "$path" ] || cp -a -- "$path" "$path.before-restore"
  mkdir -p "$(dirname "$path")"; cat "$new" > "$path"
  chmod "$__{meta% *}" "$path"; chown "$__{meta#* }" "$path" 2> /dev/null || echo "! المالك $__{meta#* } محتاج root" >&2
  echo "✓ $path رجع لنسخة $(g rev-parse --short "$rev"). القديم في $path.before-restore" ;;
*) sed -n '2,7s/^# \{0,1\}//p' "$0"; [ "$cmd" = help ] || exit 2 ;;
esac
~~~

~~~bash test-conf-keeper.sh
#!/bin/sh
# sh test-conf-keeper.sh: كله في فولدر مؤقت، ومن غير root
keeper="sh $(cd "$(dirname "$0")" && pwd)/conf-keeper.sh"
t=$(mktemp -d); trap 'rm -rf -- "$t"' EXIT
CONF_STORE=$t/store; export CONF_STORE
mkdir -p "$t/etc/app"; echo 'port = 3000' > "$t/etc/app/app.conf"; echo 'secret' > "$t/etc/app/key file"; chmod 600 "$t/etc/app/key file"
pass=0 fail=0
ok() { if eval "$2"; then pass=$((pass + 1)); else fail=$((fail + 1)); echo "✗ $1"; fi; }
conf=$t/etc/app/app.conf

$keeper add "$t/etc/app" > /dev/null; $keeper save first > /dev/null
ok "أول save بيعمل commit واحد"        '[ "$($keeper log | wc -l)" -eq 1 ]'
ok "save من غير تغيير مبيعملش commit"  '$keeper save | grep -q "مفيش تغيير" && [ "$($keeper log | wc -l)" -eq 1 ]'
echo 'port = 4000' > "$conf"
ok "status بيوري السطر ويرجّع ١"       '! $keeper status > "$t/out" && grep -q "+port = 4000" "$t/out"'
$keeper save > /dev/null
ok "الرسالة فيها اسم الملف"            '$keeper log | head -n 1 | grep -q "app.conf"'
chmod 640 "$conf"
ok "تغيير الصلاحيات لوحده بيتسجّل"     '$keeper save perms | grep -q perms'
ok "restore من غير --yes مبيغيّرش"      '$keeper restore "$conf" HEAD~2 | grep -q "+port = 3000" && grep -q 4000 "$conf"'
$keeper restore "$conf" HEAD~2 --yes > /dev/null
ok "restore رجّع المحتوى والصلاحيات"   'grep -q 3000 "$conf" && [ "$(stat -c %a "$conf")" = "$(git -C "$CONF_STORE" show HEAD~2:owners | grep app.conf | cut -d" " -f1)" ]'
ok "ونسخة من اللي كان موجود"           'grep -q 4000 "$conf.before-restore"'
ok "ملف في اسمه مسافة"                 'rm "$t/etc/app/key file"; $keeper restore "$t/etc/app/key file" HEAD --yes > /dev/null 2>&1; [ "$(stat -c %a "$t/etc/app/key file")" = 600 ]'
ok "المخزن مقفول على صاحبه"            '[ "$(stat -c %a "$CONF_STORE")" = 700 ]'
mkdir "$CONF_STORE/.git/keeper.lock"
ok "save تاني في نفس الوقت بيرفض"      '$keeper save 2> /dev/null; [ $? -eq 3 ]'
rmdir "$CONF_STORE/.git/keeper.lock"
ok "نسخة مش موجودة"                    '! $keeper restore "$conf" nope > /dev/null 2>&1'
echo "نجح $pass، وفشل $fail"; [ $fail -eq 0 ]
~~~

~~~bash التركيب على السيرفر
sudo install -m 755 conf-keeper.sh /usr/local/bin/conf-keeper
sudo conf-keeper add /etc/nginx
sudo conf-keeper save "before we start"
# كل ١٠ دقايق. سطر في /etc/cron.d/conf-keeper (من وثائق cron، متجرّبش هنا):
# */10 * * * * root /usr/local/bin/conf-keeper save > /dev/null
~~~

## الشرح

- **[[umask 077]]:** أول سطر شغل. كل ملف السكربت بيعمله لصاحبه بس. المخزن فيه نسخ من الأسرار، وجرّبنا يوزر [[deploy]] يفتحه: [[Permission denied]].
- **[[g()]]:** اسم الـ commit من [[SUDO_USER]]، يعني اللي كتب [[sudo]]. من غيره كل السطور هتقول root ومش هتعرف مين. و [[commit.gpgSign=false]] عشان الـ timer ميقفش يستنى كلمة سر.
- **القفل بـ [[mkdir]]:** عمل فولدر إما ينجح أو يفشل، مفيش نص. لو جه اتنين في نفس اللحظة واحد بس بيعدّي. ملف عادي بـ [[if]] فيه لحظة بين السؤال والكتابة.
- **[[git diff --cached --quiet]]:** قلب الأداة: متغيّرش حاجة؟ متعملش commit.
- **[[cat "$new" > "$path"]] مش [[mv]]:** بيكتب جوه نفس الملف، فلو عليه symlink ميتكسرش. وبعدها [[chmod]] و [[chown]] من [[owners]] **بتاعة النسخة اللي بترجعها**.
- **[[.before-restore]]:** نسخة من اللي كان موجود، لأن ممكن الرجوع هو الغلطة.
- **الاختبارات:** [[CONF_STORE]] بيتغيّر لفولدر مؤقت، فبتشتغل من غير ما تلمس السيرفر ومن غير root.

**الغلطة الشائعة:** ترفع المخزن ده على GitHub «كنسخة احتياطية». فيه كلمات سر، وحتى لو مسحتها من آخر نسخة هتفضل في التاريخ. عايز نسخة بره؟ شفّرها الأول، وفي مكان خاص.

**حدوده:** بيشتغل على لينكس بس ([[find -printf]] و [[stat -c]])، وبيرجّع ملف ملف. ولازم بعد الرجوع تعمل reload للخدمة بنفسك.` },
        { lvl: 'فكرة', t: R`[[publish-dist.sh]]: انشر الناتج على فرع لوحده`, what: R`ناتج البناء ([[dist]]) مش في main ومينفعش يبقى فيها، بس الاستضافة بتقرا من فرع اسمه [[pages]]. فكّر: إزاي تحط محتوى فولدر على فرع تاني من غير ما تعمل [[git switch]]، ومن غير commit جديد لو الناتج متغيّرش؟`, done: R`تشغيله مرتين بيعمل commit واحد، وفرعك ومنطقة التحضير بتاعتك متلمسوش، والفرع التاني فيه الناتج بس.`, ext: R`زوّد [[--rollback]] يرجّع الفرع لمحتوى الـ commit اللي قبل الأخير ويرفعه. أو شغّله من GitHub Actions بعد كل push على main.`, sol: R`## شكله

~~~text أول مرة، ومرة تانية من غير تغيير
✓ اتنشر ca2bff9 على pages (7ed7eb5)
- الناتج زي المنشور (Publish ca2bff9). مفيش حاجة تتنشر
~~~

~~~text بعد بناء جديد
 a.css      | 1 +
 index.html | 2 +-
 2 files changed, 2 insertions(+), 1 deletion(-)
✓ اتنشر 07294fa على pages (9cb4a3d)
~~~

~~~text git log --oneline origin/pages ثم الملفات اللي فيه
9cb4a3d Publish 07294fa
7ed7eb5 Publish ca2bff9
a.css
index.html
~~~

## الكود

~~~bash publish-dist.sh
#!/bin/sh
# sh publish-dist.sh FOLDER [BRANCH]: انشر ناتج البناء على فرع لوحده، بس لو اتغيّر، ومن غير ما تسيب فرعك
set -eu
dir=$__{1:-}; branch=$__{2:-pages}; remote=$__{REMOTE:-origin}
[ -n "$dir" ] && [ -d "$dir" ] || { echo "الاستخدام: sh publish-dist.sh FOLDER [BRANCH]" >&2; exit 2; }
[ -n "$(ls -A "$dir")" ] || { echo "✗ $dir فاضي. البناء اشتغل؟" >&2; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "✗ عندك تعديلات من غير commit، فالناتج مش بتاع أي نسخة" >&2; exit 1; }
src=$(git rev-parse --short HEAD)

# index مؤقت: منطقة تحضير تانية خالص، وبتاعتك متتلمسش
index=$(mktemp); rm -f "$index"; trap 'rm -f "$index"' EXIT
git_dir=$(git rev-parse --absolute-git-dir)
g() { GIT_DIR=$git_dir GIT_WORK_TREE=$dir GIT_INDEX_FILE=$index git -c core.autocrlf=false "$@"; }
g add -A -f .
tree=$(g write-tree)

old=
if git fetch -q "$remote" "refs/heads/$branch" 2> /dev/null; then old=$(git rev-parse FETCH_HEAD); fi
if [ -n "$old" ] && git diff --quiet "$old" "$tree"; then
  echo "- الناتج زي المنشور ($(git log -1 --format=%s "$old")). مفيش حاجة تتنشر"; exit 0; fi

[ -z "$old" ] || git diff --stat "$old" "$tree"
new=$(git commit-tree "$tree" $__{old:+-p "$old"} -m "Publish $src")
git push -q "$remote" "$new:refs/heads/$branch"
echo "✓ اتنشر $src على $branch ($(git rev-parse --short "$new"))"
~~~

## الشرح

- **[[GIT_INDEX_FILE]]:** منطقة التحضير مجرد ملف. لو شاورنا على ملف مؤقت، [[git add]] بيحضّر فيه هو، ومنطقتك زي ما هي.
- **[[GIT_WORK_TREE=$dir]]:** بنقول لـ Git «فولدر المشروع هو dist»، فالملفات بتتحط في أول الفرع مش جوه [[dist/]].
- **[[add -f]]:** عشان [[dist]] في [[.gitignore]].
- **[[write-tree]] و [[commit-tree]]:** بيعملوا commit من غير فرع ومن غير checkout. و [[-p "$old"]] بيربطه باللي قبله، وأول مرة مفيش أب.
- **[[git diff --quiet "$old" "$tree"]]:** قارن آخر منشور بالناتج الجديد. زي بعض؟ مفيش نشر.
- **[[$__{old:+-p "$old"}]]:** «لو old فيها قيمة حط ده، ولو فاضية متحطش حاجة».
- **رفض التعديلات:** الرسالة بتقول [[Publish ca2bff9]]. لو عندك تعديل من غير commit، الناتج مش بتاع الرقم ده، والرسالة بقت كذبة.

**الغلطة الشائعة:** [[git switch pages]]، وتمسح كل الملفات، وتنسخ [[dist]]. بيشتغل لحد اليوم اللي السكربت يقف فيه في النص وانت واقف على الفرع الغلط.` },
      ],
      items: [
        {
          cmd: "git diff --quiet",
          title: "اعرف فيه تغييرات ولا لأ من سكربت",
          desc: R`[[--quiet]] بيخلي [[git diff]] ميطبعش حاجة ويرجع exit code بس: 0 لو مفيش فرق، و 1 لو فيه.

فالسكربت يقدر يسأل «فيه حاجة أعملها commit؟» قبل ما يعمل commit، بدل ما Git يطلع «nothing to commit» والسكربت يقع.`,
          example: R`git add -A
git diff --cached --quiet
echo $?
git diff --cached --quiet || git commit -m "backup $(date +%F)"
git diff --quiet || echo "فيه تعديلات لسه متجهزتش"
test -z "$(git status --porcelain)" && echo "clean"`,
          try: "اعمل سكربت باك أب صغير بالسطر الرابع، وشغّله مرتين ورا بعض: المرة التانية المفروض متعملش commit.",
          deep: {
            why: "سكربت باك أب أو deploy بيعمل [[git add -A]] و [[git commit]] كل ساعة. لو مفيش تغييرات، [[git commit]] بيرجع 1 ويطبع «nothing to commit»، والسكربت يفتكر إن حاجة فشلت ويقف، أو يبعتلك تنبيه على الفاضي.",
            how: R`[[git diff --cached]] (نفس [[--staged]]) بيقارن منطقة التحضير بآخر commit، يعني «إيه اللي هيدخل الـ commit». و [[--quiet]] بيقفل الطباعة ويشغّل [[--exit-code]]: 0 معناها مفيش فرق، و 1 معناها فيه.

وده عكس اللي ممكن تتوقعه: 0 (نجاح) يعني «مفيش تغييرات». فـ [[git diff --cached --quiet || git commit]] معناها: لو مفيش تغييرات (نجح) خلاص، لو فيه (فشل) اعمل commit.

[[git diff --quiet]] من غير [[--cached]] بيسأل عن التعديلات اللي لسه معملتلهاش add. والاتنين مبيشوفوش الملفات الجديدة اللي Git مش متابعها، عشان كده [[git add -A]] الأول. أو استخدم [[git status --porcelain]]: بيطبع سطر لكل تغيير من أي نوع، بشكل ثابت مبيتغيرش بين النسخ واللغات، فلو فاضي يبقى الـ repo نضيف.

في ملف bat على ويندوز: بعد الأمر [[if %errorlevel%==0 (echo no changes & exit /b 0)]]. وفي PowerShell: [[if ($LASTEXITCODE -eq 0) { exit 0 }]].`,
            when: "أي سكربت بيعمل commit لوحده: باك أب، أو تحديث ملف متولّد، أو bot. و [[--exit-code]] في CI عشان تتأكد إن ملف متولّد متحدّث (في تاب فحص الكود).",
            mistakes: R`تقرا الـ exit code بالعكس، فالسكربت يعمل commit لما مفيش تغييرات ويسكت لما فيه. وتنسى [[git add -A]] قبل [[--cached]]، فتلاقيه دايمًا 0 حتى والملفات متغيرة. وتقارن نص [[git status]] العادي في سكربت، والنص ده بيتغير مع اللغة ونسخة Git، فاستخدم [[--porcelain]].`
          },
          teach: R`## الأول: سكربت مبيقراش كلام، بيقرا أرقام

لما انت تشغّل Git بتقرا الرسالة. السكربت مبيقراش، بيبص على رقم بيرجع بعد كل أمر اسمه **exit code**: [[0]] يعني الأمر نجح، وأي رقم تاني يعني حاجة مش تمام. والدرس كله عن أمر بيستخدم الرقم ده كإجابة على سؤال «فيه تغييرات؟». المثال bash (Git Bash على ويندوز، أو لينكس، أو الماك)، والناتج من Git Bash على ويندوز (Git 2.56) في repo تجربة. نسخة PowerShell في الآخر.

### المشكلة اللي بنحلها

~~~text git commit -m x على repo نضيف
On branch main
nothing to commit, working tree clean
~~~

و الـ exit code [[1]]. يعني سكربت باك أب بيعمل commit كل ساعة هيفتكر إنه فشل في كل ساعة مفيهاش تعديل.

---

## ١. [[git add -A]]

[[-A]] (all): جهّز **كل** التغييرات في الـ repo: المتعدّل، والجديد، والممسوح. لازم الأول، عشان السؤال الجاي بيبص على منطقة التحضير بس.

## ٢. [[git diff --cached --quiet]]

| الحتة | معناها |
|---|---|
| [[git diff]] | قارن نسختين |
| [[--cached]] | منطقة التحضير ضد آخر commit (نفس [[--staged]]) |
| [[--quiet]] | متطبعش أي حاجة، ورجّع الإجابة في الـ exit code |

## ٣. [[echo $?]]

[[$?]] متغير في bash فيه exit code آخر أمر اتنفّذ. جرّبته مرتين:

~~~text repo نضيف
0
~~~

~~~text بعد تعديل ملف وملف جديد و git add -A
1
~~~

> خد بالك من القلبة: [[0]] (نجاح) معناها **مفيش** فرق، و [[1]] معناها **فيه**. [[diff]] بيعتبر «لقيت فرق» زي «فيه حاجة».

---

## ٤. [[git diff --cached --quiet || git commit -m "backup $(date +%F)"]]

نفكّه من جوه لبرة:

### [[date +%F]]

[[date]] بيطبع التاريخ، و [[+%F]] شكله: [[%F]] اختصار سنة-شهر-يوم:

~~~text الناتج
2026-10-06
~~~

### [[$(...)]]

اسمها command substitution: نفّذ اللي جوه الأقواس وحط ناتجه مكانه. فالرسالة بتبقى [["backup 2026-10-06"]]. وعلامات التنصيص [[" "]] (مش [[' ']]) لازمة عشان bash ينفّذ اللي جواها.

### [[||]]

«لو اللي قبلي **فشل** (رجع غير 0)، نفّذ اللي بعدي». فالسطر بيقول: لو مفيش تغييرات ([[0]]) خلاص، لو فيه ([[1]]) اعمل commit.

شغّلته مرتين ورا بعض:

~~~text أول مرة (فيه تعديلات)
[main 5462613] backup 2026-10-06
 2 files changed, 2 insertions(+)
 create mode 100644 notes.txt
~~~

المرة التانية مطبعتش حاجة خالص، والـ exit code بتاع السطر كله [[0]]، فالسكربت كمّل عادي.

---

## ٥. [[git diff --quiet || echo "..."]]

من غير [[--cached]]: ملفاتك ضد منطقة التحضير، يعني «فيه تعديلات لسه معملتلهاش add؟». بعد ما عدّلت [[a.txt]] من غير add:

~~~text الناتج
فيه تعديلات لسه متجهزتش
~~~

ولو جرّبته **بعد** [[git add -A]] بيرجع [[0]] دايمًا، لأن مبقاش فيه حاجة برا التحضير. ده أشهر غلط في الدرس.

---

## ٦. [[test -z "$(git status --porcelain)" && echo "clean"]]

### [[git status --porcelain]]

نسخة من [[status -s]] متصممة للسكربتات: شكلها ثابت مهما اتغيرت نسخة Git أو لغتها. وبتشمل الملفات الجديدة كمان، اللي [[diff]] مش بيشوفها:

~~~text الناتج بعد تعديل وملف جديد
 M a.txt
?? notes.txt
~~~

وعلى repo نضيف بتطبع **ولا حاجة**.

### [[test -z "..."]]

[[test]] بيسأل سؤال ويرجع [[0]] لو الإجابة آه. و [[-z]] (zero length) يعني «النص ده فاضي؟». و [[&&]] «لو نجح نفّذ اللي بعدي». فالسطر: لو [[--porcelain]] مطبعش حاجة، اطبع [[clean]]:

~~~text الناتج على repo نضيف
clean
~~~

---

## ٧. نفس الفكرة في PowerShell

PowerShell بيحط exit code آخر برنامج في [[$LASTEXITCODE]] بدل [[$?]]، و [[date +%F]] مش موجود، بداله [[Get-Date -Format yyyy-MM-dd]]:

~~~powershell
git add -A
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) { git commit -m "backup $(Get-Date -Format yyyy-MM-dd)" }
if (-not (git status --porcelain)) { "clean" }
~~~

[[-ne 0]] يعني «مش بيساوي صفر». ده اتشغّل في Windows PowerShell 5.1 و PowerShell 7 الاتنين وطلع نفس النتيجة. و PowerShell 7 بيقبل كمان [[||]] زي bash بالظبط، أما 5.1 بيرفض السطر كله:

~~~text الناتج في Windows PowerShell 5.1
The token '||' is not a valid statement separator in this version.
~~~

---

## الخلاصة

| السؤال | الأمر | [[0]] معناها |
|---|---|---|
| فيه حاجة متجهزة؟ | [[git diff --cached --quiet]] | لأ |
| فيه تعديل مش متجهز؟ | [[git diff --quiet]] | لأ |
| الـ repo نضيف خالص؟ | [[test -z "$(git status --porcelain)"]] | آه، نضيف |

والسطر اللي هتنسخه في أي سكربت باك أب:

~~~bash
git add -A
git diff --cached --quiet || git commit -m "backup $(date +%F)"
~~~`,
          lines: [
            "جهّز كل التغييرات، حتى الملفات الجديدة والممسوحة.",
            "فيه حاجة متجهزة؟ مبيطبعش، بيرجع exit code بس.",
            "اطبع الـ exit code: 0 يعني مفيش تغييرات، و 1 يعني فيه.",
            "اعمل commit بس لو فيه تغييرات، ومن غير ما السكربت يقع لو مفيش.",
            "نفس السؤال على التعديلات اللي لسه متجهزتش.",
            "الـ repo نضيف خالص؟ [[--porcelain]] بيشمل الملفات الجديدة وشكله ثابت للسكربتات."
          ],
          sol: R`أول تشغيل: فيه تغييرات، فـ [[git diff --cached --quiet]] بيرجع 1، و [[||]] بيشغّل الـ commit ويطبع [[[main bc27540] backup 2026-09-30]]. تاني تشغيل: مفيش حاجة جديدة، فـ [[--quiet]] بيرجع 0، والـ commit مش بيتشغل والسكربت بيخلص ساكت. و [[git log --oneline]] بيوري commit باك أب واحد بس.

ولو شغلت [[echo $?]] بعد [[git diff --cached --quiet]] على repo نضيف هيطبع 0، وبعد تعديل متعمله add هيطبع 1.

الغلط الشائع: تستخدم [[git diff --quiet]] من غير [[--cached]] بعد [[git add -A]]، فيرجع 0 دايمًا لأن كل حاجة بقت staged، والباك أب عمره ما يتعمل.`,
          solCode: R`cat > backup.sh <<'EOF2'
git add -A
git diff --cached --quiet || git commit -m "backup $(date +%F)"
EOF2
echo data > notes.txt
bash backup.sh
bash backup.sh
git log --oneline -2`,
          ref: [
            { t: "git docs: git-diff (--quiet, --exit-code)", url: "https://git-scm.com/docs/git-diff" },
            { t: "git docs: git-status (Porcelain Format)", url: "https://git-scm.com/docs/git-status" },
          ],
          pre: ["git/git diff", "git/git add / commit", { to: "bash", why: R`[[$?]] و [[if]] و [[||]]` }],
          practice: [
            { lvl: 'سريع', t: R`توقّع جدول: ست حالات (نضيف، عدّلت ملف، وعملتله add، وعدّلته تاني، ملف جديد بس، وعملتله add) قدام أربع أسئلة: [[git diff --quiet]]، و [[git diff --cached --quiet]]، و [[git diff --quiet HEAD]]، وعدد سطور [[git status --porcelain]]. اكتب توقعك الأول، وبعدين اعمل سكربت يطبعهم.`, done: R`الـ ٢٤ خانة عندك، وتعرف تقول أنهي حالة التلات أوامر الأولى كلها بتقول عليها «نضيف» غلط.`, sol: R`~~~bash ask.sh
# sh ask.sh "اسم الحالة": نفس الأربع أسئلة، ورقم الخروج لكل واحد
git diff --quiet; a=$?
git diff --cached --quiet; b=$?
git diff --quiet HEAD; c=$?
d=$(git status --porcelain | wc -l | tr -d ' ')
echo "diff=$a  --cached=$b  HEAD=$c  porcelain=$d  ← $1"
~~~

~~~text الناتج
diff=0  --cached=0  HEAD=0  porcelain=0  ← نضيف
diff=1  --cached=0  HEAD=1  porcelain=1  ← عدّلت ملف
diff=0  --cached=1  HEAD=1  porcelain=1  ← وعملت add
diff=1  --cached=1  HEAD=1  porcelain=1  ← وعدّلته تاني
diff=0  --cached=0  HEAD=0  porcelain=1  ← ملف جديد بس
diff=0  --cached=1  HEAD=1  porcelain=1  ← وعملتله add
~~~

- [[git diff]]: الديسك قصاد المتجهز.
- [[--cached]]: المتجهز قصاد آخر commit.
- [[HEAD]]: الديسك قصاد آخر commit، يعني الاتنين مع بعض.
- **السطر الخامس هو الفخ:** ملف جديد بس، والتلات أوامر بيقولوا صفر. [[--porcelain]] وحده شافه.

القاعدة: عايز تعرف «هيدخل حاجة في الـ commit؟» استخدم [[--cached]] بعد [[add]]. عايز تعرف «الفولدر ده هو الـ commit بالظبط؟» استخدم [[--porcelain]].` },
            { lvl: 'تطبيق', t: R`اكتب [[gate.sh]]: بياخد أي أمر ويشغّله بس لو مفيش **أي** حاجة بره آخر commit، حتى ملف جديد. ولو فيه، يطبع القايمة ويرجّع ١. جرّبه قدام أمر نشر وهمي.`, done: R`[[sh gate.sh echo publish]] بيطبع على ريبو نضيف، وبيرفض لو فيه [[.env.local]] جديد، و [[echo $?]] بعده ١.`, sol: R`~~~bash gate.sh
#!/bin/sh
# sh gate.sh COMMAND...: شغّل الأمر بس لو مفيش أي حاجة مش متحفوظة في commit
left=$(git status --porcelain) || exit 2
if [ -n "$left" ]; then
  echo "✗ وقفت: فيه حاجات مش في أي commit" >&2
  echo "$left" >&2
  exit 1
fi
"$@"
~~~

~~~text وفيه تعديل وملف جديد
✗ وقفت: فيه حاجات مش في أي commit
 M a.txt
?? .env.local
~~~

- **[[|| exit 2]]:** لو [[git status]] نفسه فشل (مش ريبو مثلًا) الناتج هيبقى فاضي، والسكربت كان هيفتكرها «نضيف» وينشر. فاضي مش دليل لوحده.
- **[[>&2]]:** الأخطاء على قناة الأخطاء، فلو حد بياخد ناتج السكربت في متغير متدخلش فيه.
- **[["$@"]]** بعلامات التنصيص: بيشغّل الأمر بمعاملاته زي ما كتبتها، حتى اللي فيها مسافات.

الغلطة الشائعة: [[git diff --quiet || exit 1]] كحارس. بيعدّي الملف الجديد والمتجهز.` },
            { lvl: 'تطبيق', t: R`صلّح: السكربت ده بيشتغل من cron كل ساعة، وبيبعت إيميل خطأ في كل ساعة مفيهاش جديد:

~~~bash backup.sh
set -e
git add -A
git diff --quiet
git commit -q -m "backup"
echo "backup done"
~~~

شغّله على ريبو نضيف واقرا الناتج، وقول **سطر كام** غلط وليه مبيعملش اللي صاحبه فاكره، وصلّحه.`, done: R`على ريبو نضيف بيرجّع ٠ ومن غير commit، وبعد تعديل بيعمل commit واحد.`, sol: R`~~~text على ريبو نضيف (رقم الخروج 1)
On branch main
nothing to commit, working tree clean
~~~

**السطر التالت.** صاحبه فاكره «اقف لو مفيش تغيير»، وفيه غلطتين فوق بعض:

1. بعد [[git add -A]] كل حاجة بقت متجهزة، فـ [[git diff]] من غير [[--cached]] بيرجّع ٠ **دايمًا**. السطر مالوش أي تأثير.
2. وحتى لو كان صح، المعنى مقلوب: [[set -e]] بيوقف على أي رقم غير صفر، و [[--quiet]] بيرجّع ١ لما **فيه** تغيير. يعني كان هيقف بالظبط لما المفروض يشتغل.

واللي بيوقّع السكربت فعلًا هو [[git commit]] اللي ملقاش حاجة.

~~~bash backup.sh بعد التصليح
set -e
git add -A
if git diff --cached --quiet; then echo "مفيش جديد"; exit 0; fi
git commit -q -m "backup"
echo "backup done"
~~~

~~~text على ريبو نضيف، وبعد تعديل
مفيش جديد
backup done
~~~

[[if]] بتستثني الأمر من [[set -e]]، فالرقم ١ بقى «إجابة» مش «فشل».

حل بيتكتب كتير ومرفوض: [[git commit -m backup || true]]. بيسكّت «مفيش جديد»، وبيسكّت معاه القرص المليان والـ hook اللي رفض.` },
            { lvl: 'تطبيق', t: R`في الريبو ملف [[docs/commands.md]] بيتكتب من سكربت [[gen.sh]] (بياخد سطر الوصف من كل ملف في [[bin/]]). اعمل الاتنين، وبعدين اكتب السطرين اللي الـ CI يشغّلهم عشان يفشل لو حد عدّل [[bin]] ونسي يولّد. وبعدها جرّب: لو الملف المتولّد نفسه مش في الريبو أصلًا، الفحص هيمسكه؟`, done: R`الفحص بيطبع السطر القديم والجديد ويرجّع ١، وعرفت ليه بيرجّع ٠ في الحالة التانية وصلّحتها بأمر.`, sol: R`~~~bash gen.sh
#!/bin/sh
# يكتب docs/commands.md من سطر الوصف في كل سكربت
{ echo "# Commands"; echo; LC_ALL=C; export LC_ALL; for f in bin/*; do sed -n '2s/^# /- /p' "$f"; done; } > docs/commands.md
~~~

~~~bash في الـ CI
sh gen.sh
git diff --exit-code docs/
~~~

~~~text الناتج بعد ما حد عدّل bin/deploy (رقم الخروج 1)
diff --git a/docs/commands.md b/docs/commands.md
index 11be080..16640f6 100644
--- a/docs/commands.md
+++ b/docs/commands.md
@@ -1,4 +1,4 @@
 # Commands

 - backup: copies the database
-- deploy: ships the build
+- deploy: ships the build and restarts
~~~

[[--exit-code]] نفس رقم [[--quiet]]، بس **بيطبع الفرق**. في CI ده أحسن: اللي هيفتح اللوج يشوف إيه الناقص.

لو الملف مش متتابع:

~~~text git diff --exit-code docs/ ، وبعد git add -N docs/
diff=0
 docs/commands.md | 4 ++++
 1 file changed, 4 insertions(+)
after -N=1
~~~

[[git diff]] مبيشوفش اللي Git مش متابعه، فرجّع صفر والـ CI أخضر. [[git add -N]] (intent to add) بيقول لـ Git «اعتبر الملف ده موجود وفاضي»، فكل محتواه بيبان كفرق.

[[LC_ALL=C]] في السكربت عشان ترتيب [[bin/*]] يبقى واحد على كل الأجهزة. من غيره الملف ممكن يطلع بترتيب تاني على جهاز تاني، والـ CI يفشل من غير سبب.` },
            { lvl: 'تحدي', t: R`[[git diff --quiet]] بيرجّع ٠ و ١. وبيرجّع إيه لو انت بره أي ريبو؟ ولو كتبت اسم فرع مش موجود؟ ولو غلطت في اسم الخيار؟ جرّب التلاتة، وبعدين اكتب function اسمها [[changed]] بتفرّق بين «فيه تغيير» و «مفيش» و «السؤال فشل»، وبتشوف الملفات الجديدة كمان.`, done: R`التلات أرقام عندك، و [[changed]] بره أي ريبو مبتقولش «فيه تغيير».`, sol: R`~~~text الأرقام
بره أي ريبو: 129
فرع مش موجود: 128
غلطة إملائية: 129
~~~

وده خطر حقيقي: [[git diff --quiet || deploy]] في فولدر غلط هيشغّل [[deploy]]، لأن ١٢٩ برضه «مش صفر».

~~~bash changed.sh
#!/bin/sh
# changed [PATH...]: ٠ = فيه تغيير، ١ = مفيش، ٢ = السؤال نفسه فشل
changed() {
  git diff --quiet HEAD -- "$@" 2> /dev/null
  case $? in
    1) return 0 ;;
    0) [ -n "$(git ls-files --others --exclude-standard -- "$@")" ]; return ;;
    *) return 2 ;;
  esac
}
changed "$@"
case $? in 0) echo "فيه تغيير" ;; 1) echo "مفيش" ;; *) echo "خطأ: ده مش ريبو؟" >&2; exit 2 ;; esac
~~~

~~~text نضيف، ثم ملف جديد، ثم a.txt بس، ثم بره الريبو
مفيش
فيه تغيير
مفيش
خطأ: ده مش ريبو؟
~~~

- **[[case $?]]** لازم تبقى على طول بعد الأمر. أي سطر بينهم، حتى [[echo]]، بيغيّر [[$?]].
- الـ function بترجّع ٠ لـ «فيه تغيير»، فـ [[if changed src]] بتتقري زي الكلام. عكس Git، وده مقصود ومكتوب في التعليق.
- [[return]] من غير رقم بترجّع رقم آخر أمر ([[-n]]).
- [[ls-files --others --exclude-standard]]: الملفات الجديدة اللي مش في [[.gitignore]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo 1 > a; git add .; git commit -qm init
ask() { git diff --quiet; a=$?; git diff --cached --quiet; b=$?; git diff --quiet HEAD; echo "$1 $a $b $?"; }
ask clean; echo 2 > a; ask edit; git add .; ask staged; git reset -q --hard; echo n > new; ask new; git status --porcelain
git add -A; git diff --cached --quiet || git commit -qm backup; git diff --cached --quiet || git commit -qm backup; echo "commits: $(git rev-list --count HEAD)"
git diff --quiet nope 2> /dev/null; echo "missing: $?"; git diff --quite > /dev/null 2>&1; echo "typo: $?"`, expect: [R`clean 0 0 0`, R`edit 1 0 1`, R`staged 0 1 1`, R`new 0 0 0`, R`?? new`, R`commits: 2`, R`missing: 128`, R`typo: 129`] },
          ],
        },
        {
          cmd: "safe.directory",
          title: "لما Git يقول dubious ownership",
          desc: R`من Git 2.35.2، Git بيرفض يشتغل في repo فولدره مملوك ليوزر غيرك، ويطلّع «detected dubious ownership». بيحصل لما تنقل هارد من جهاز تاني، أو تنسخ مشروع من ويندوز قديم، أو repo على سيرفر مملوك لـ root وانت شغال بيوزر تاني.

[[safe.directory]] بيقول لـ Git «الفولدر ده أنا واثق فيه».`,
          example: R`# fatal: detected dubious ownership in repository at 'D:/projects/myapp'
git config --global --add safe.directory D:/projects/myapp
git config --global --get-all safe.directory
git -c safe.directory='*' -C D:/projects/myapp status
sudo chown -R deploy:deploy /opt/myapp`,
          try: R`على سيرفر التجربة: [[sudo git clone]] لـ repo في /opt/test، وبعدين [[git status]] جواه كيوزر عادي وشوف الخطأ، وصلّحه بـ chown.`,
          deep: {
            why: "repo جوه فولدر مملوك لحد تاني ممكن يكون فيه [[.git/config]] أو hooks حطها اليوزر التاني، وأول ما تكتب [[git status]] جواه، Git ممكن يشغّل أوامره بصلاحياتك انت. عشان كده Git بقى يرفض لحد ما تقول صراحة إنك واثق.",
            how: R`Git بيقارن صاحب فولدر الـ repo باليوزر اللي مشغّل الأمر. لو مختلفين، يقف ويطبع المسار والأمر اللي يحل المشكلة.

[[--add safe.directory PATH]] بيضيف المسار لقايمة في [[~/.gitconfig]]. و [[--add]] مهمة لأن الإعداد ده بيقبل أكتر من قيمة، ومن غيرها بتكتب فوق اللي قبله. و [[--get-all]] بيعرض القايمة كلها.

على ويندوز اكتب المسار بـ / مش backslash، وزي ما Git طبعه في الرسالة بالظبط.

[[-c safe.directory='*']] بيدّي الإعداد للأمر ده بس من غير ما يتحفظ، و [[-C path]] بيشغّل Git كأنك جوه الفولدر ده. مفيد في سكربت فحص بيعدّي على repos كتير.

وعلى لينكس الحل الأنضف غالبًا مش safe.directory: الـ repo اتعمله clone بـ sudo فبقى ملك root. [[chown]] للمستخدم اللي بيشتغل عليه وخلاص.`,
            when: "أول ما تشوف الرسالة. وعلى سيرفر: قبل ما تضيف safe.directory، اعرف ليه الملكية غلط.",
            mistakes: R`[[safe.directory '*']] بـ [[--global]] عشان تخلص من الرسالة للأبد، فالحماية تتقفل لكل الفولدرات. استخدمه بس في حاويات أو CI كل حاجة فيها بتاعتك. وفي مشروع حقيقي الخطأ ظهر على repo اتنقل من جهاز تاني (الفولدر ملك يوزر ويندوز قديم): الحل safe.directory للفولدر ده بس، أو تاخد ملكية الفولدر من Properties ثم Security. ونسيان [[--add]]، فالمسار الجديد يمسح اللي قبله.`
          },
          teach: R`## الأول: Git بيسأل «الفولدر ده بتاع مين؟»

قبل أي أمر جوه repo، Git بيقارن **صاحب** فولدر الـ repo باليوزر اللي بيشغّل الأمر. لو مختلفين بيرفض، لأن [[.git/config]] و [[.git/hooks]] ممكن يبقى فيهم أوامر حطها صاحب الفولدر، و Git هيشغّلها بصلاحياتك انت. عشان أشوف الرسالة بجد، عملت repo في [[/opt/myapp]] بيوزر [[root]]، وشغّلت Git جواه بيوزر عادي اسمه [[deploy]]، على أوبونتو 24.04 جوه Docker (Git 2.43). على ويندوز نفس الرسالة بالظبط، بس المسار شكله [[D:/projects/myapp]] زي المثال، وده مقدرتش أعمله هنا من غير ما أغيّر ملكية فولدرات على الجهاز.

~~~text ls -ld /opt/myapp
drwxr-xr-x 3 root root 4096 Oct  6 11:26 /opt/myapp
~~~

[[root root]] يعني صاحب الفولدر root والجروب root.

---

## ١. الرسالة (أول سطر في المثال تعليق بيوريها)

~~~text git status كيوزر deploy
fatal: detected dubious ownership in repository at '/opt/myapp'
To add an exception for this directory, call:

	git config --global --add safe.directory /opt/myapp
~~~

| الجزء | معناه |
|---|---|
| [[dubious ownership]] | ملكية مشكوك فيها: الفولدر مش بتاعك |
| [[at '/opt/myapp']] | المسار بالظبط زي ما Git شايفه، انسخه زي ما هو |
| السطر الأخير | الأمر اللي يحلها، Git كاتبهولك جاهز |

والـ exit code [[128]]، وده رقم Git لأي [[fatal]].

---

## ٢. [[git config --global --add safe.directory D:/projects/myapp]]

| الحتة | معناها |
|---|---|
| [[--global]] | في ملفك انت ([[~/.gitconfig]])، لكل الـ repos |
| [[--add]] | **ضيف** قيمة جديدة، متمسحش اللي موجود |
| [[safe.directory]] | قايمة الفولدرات اللي انت واثق فيها رغم إنها مش بتاعتك |
| [[D:/projects/myapp]] | المسار. على ويندوز بـ [[/]] مش backslash، زي ما الرسالة كتبته |

الإعداد ده بيقبل **أكتر من قيمة**، عشان كده [[--add]]. ضفت فولدرين، وده الملف بعدها:

~~~text ~/.gitconfig
[safe]
	directory = /opt/myapp
	directory = /srv/other
~~~

ولو نسيت [[--add]]: لو فيه قيمة واحدة بتتكتب فوقها وتضيع، ولو فيه أكتر من قيمة Git بيرفض:

~~~text git config --global safe.directory /srv/third
warning: safe.directory has multiple values
error: cannot overwrite multiple values with a single value
       Use a regexp, --add or --replace-all to change safe.directory.
~~~

وبعد الإضافة، نفس [[git status]] بقى شغال: [[On branch main]].

## ٣. [[git config --global --get-all safe.directory]]

[[--get-all]]: اعرض **كل** قيم الإعداد ده، مش آخر واحدة بس:

~~~text الناتج
/opt/myapp
/srv/other
~~~

---

## ٤. [[git -c safe.directory='*' -C D:/projects/myapp status]]

| الحتة | معناها |
|---|---|
| [[-c safe.directory='*']] | إعداد مؤقت للأمر ده بس، ومش بيتكتب في أي ملف |
| [[*]] | ثق في أي فولدر، مهما كان صاحبه |
| [[-C D:/projects/myapp]] | شغّل Git كأنك واقف في الفولدر ده (من غير [[cd]]) |
| [[status]] | الأمر اللي عايز تشغّله هناك |

~~~text الناتج كيوزر deploy
On branch main

No commits yet
...
~~~

اشتغل، ومفيش حاجة اتحفظت. ده مفيد في سكربت بيلف على repos كتير مرة واحدة، أو تشوف حاجة بسرعة.

> [[-c]] الصغيرة = config، و [[-C]] الكابيتال = directory. حرف واحد والفرق كبير.

---

## ٥. [[sudo chown -R deploy:deploy /opt/myapp]] (لينكس)

الحل الأنضف: بدل ما تقول لـ Git «اسكت»، خلّي الفولدر بتاع اليوزر اللي بيشتغل عليه.

| الحتة | معناها |
|---|---|
| [[sudo]] | بصلاحيات الأدمن، لأن تغيير الملكية محتاجها |
| [[chown]] | change owner: غيّر صاحب الملف |
| [[-R]] | recursive: الفولدر وكل اللي جواه |
| [[deploy:deploy]] | اليوزر الجديد، وبعد النقطتين الجروب الجديد |

~~~text ls -ld /opt/myapp بعدها
drwxr-xr-x 3 deploy deploy 4096 Oct  6 11:26 /opt/myapp
~~~

و [[git status]] بقى يقول [[On branch main]] من غير أي safe.directory. (في التجربة كنت root فمحتجتش [[sudo]].) وعلى ويندوز المقابل إنك تاخد ملكية الفولدر من Properties ثم Security، أو safe.directory للفولدر ده بس.

---

## الخلاصة

| الحل | بيعمل إيه | إمتى |
|---|---|---|
| [[chown -R USER:USER DIR]] | يصلّح السبب: الفولدر يبقى بتاعك | لينكس، والفولدر المفروض يبقى بتاعك |
| [[--add safe.directory DIR]] | يثق في فولدر واحد للأبد | فولدر مش هتغيّر ملكيته (هارد خارجي، repo قديم) |
| [[-c safe.directory='*']] | يثق مرة واحدة للأمر ده | سكربت أو container |

ومتعملش [[--global safe.directory '*']]: كده قفلت الحماية على الجهاز كله.`,
          lines: [
            "سجّل الفولدر ده إنه آمن، في إعداداتك انت ([[--global]]).",
            "اعرض كل الفولدرات اللي سجّلتها.",
            "للأمر ده بس من غير ما تحفظ حاجة: [[-c]] إعداد مؤقت، و [[-C]] الفولدر.",
            "على لينكس: الحل الأصلي، رجّع ملكية الفولدر لليوزر اللي بيشتغل عليه."
          ],
          sol: R`[[git status]] كيوزر عادي على repo صاحبه root بيطبع:

[[fatal: detected dubious ownership in repository at '/opt/test']] وتحته [[git config --global --add safe.directory /opt/test]].

بعد [[sudo chown -R $USER:$USER /opt/test]]، نفس الأمر بيشتغل ويقول [[On branch main]]. الـ chown أحسن من safe.directory لأنه بيصلّح السبب: اليوزر اللي بيشغّل Git هو صاحب الملفات، فمفيش حد يقدر يحط [[.git/config]] فيه أوامر تتنفذ باسمك.

الغلط الشائع: [[safe.directory '*']] في الإعدادات الـ global عشان الرسالة تختفي، وده بيقفل الحماية على كل الجهاز. ولو استخدمت [[sudo git]] جوه الـ repo بعد كده، الملفات هترجع ملك root وتتكرر المشكلة.`,
          ref: [
            { t: "git docs: git-config (safe.directory)", url: "https://git-scm.com/docs/git-config#Documentation/git-config.txt-safedirectory" },
            { t: "git docs: git (Security)", url: "https://git-scm.com/docs/git#_security" },
          ],
          pre: ["git/git config", { to: "bash", why: R`المالك والصلاحيات و [[chown]] و [[sudo]]` }],
          practice: [
            { lvl: 'سريع', t: R`نفس الرسالة ([[dubious ownership]]) في خمس مواقف. اختار لكل واحد: [[chown]]، ولا [[--add safe.directory]]، ولا [[-c]]، ولا «متثقش»:

1. عملت [[sudo git clone]] في [[/opt/app]] وبتشتغل بيوزرك.
2. هارد خارجي فيه مشاريعك من جهاز قديم بويندوز تاني.
3. خطوة في CI جوه container، والكود متوصّل من بره.
4. فولدر [[/tmp/cool-project]] عمله يوزر تاني على السيرفر وقالك «بص عليه».
5. سكربت بيعدّ الـ commits في ٣٠ ريبو مرة واحدة كل شهر.`, done: R`الخمسة بسبب لكل واحد، ورقم ٤ مش «ضيفه وخلاص».`, sol: R`1. **[[sudo chown -R $USER: /opt/app]]:** الملكية هي الغلط، فصلّحها.
2. **[[--add safe.directory]]** للفولدر ده بالاسم: الملفات بتاعتك، بس رقم اليوزر القديم مختلف. (أو خد الملكية لو ويندوز القديم خلاص راح.)
3. **[[git config --global --add safe.directory "$GITHUB_WORKSPACE"]]** جوه الـ container: بيتمسح بعد الخطوة، فمفيش أثر.
4. **متثقش.** دي بالظبط الحالة اللي الحماية اتعملت عشانها. اقرا [[.git/config]] بـ [[cat]] الأول، أو انسخ الملفات من غير [[.git]].
5. **[[git -c safe.directory='*' -C DIR ...]]:** للأمر ده بس، ومفيش حاجة بتتحفظ. وده لريبوهات انت عارف أصحابها.

السؤال اللي بيفصل: «الفولدر **المفروض** يبقى بتاع مين؟». بتاعي: chown. بتاع حد واثق فيه: استثناء بالاسم. مش عارف: لأ.` },
            { lvl: 'تطبيق', t: R`حالة من السيرفر: الموقع في [[/srv/lab/shop]] بتاع يوزر [[deploy]]، و [[git pull]] كان شغال من شهور. النهارده وقف بـ [[cannot open '.git/FETCH_HEAD': Permission denied]]. مفيش [[dubious ownership]] خالص. اعمل الحالة في container (تلميح: حد كتب [[sudo git pull]] مرة)، وشخّصها بأوامر، وصلّحها.`, done: R`أمر [[find]] طلّع كل ملف مالكه غلط، وبعد التصليح نفس الأمر بيطلّع صفر، و [[git pull]] شغال **من غير** sudo.`, sol: R`**الترتيب:** الرسالة بتقول ملف بعينه، فابدأ بيه وبعدين وسّع.

~~~text ls -ld ثم find . ! -user deploy (أول ٨) ثم عددهم
drwxr-xr-x 3 deploy deploy 4096 Dec 20 11:31 .
drwxr-xr-x 8 deploy deploy 4096 Dec 20 11:31 .git
./app.js
./.git/logs/refs/remotes/origin/main
./.git/ORIG_HEAD
./.git/objects/8c
./.git/objects/8c/1384d825dbbe41309b7dc18ee7991a9085c46e
./.git/objects/de
./.git/objects/de/7a9b7152b2c350a9c9c6eb55f7b13dec84f995
./.git/objects/eb
12
~~~

الفولدر نفسه بتاع [[deploy]]، فـ Git مش بيشتكي من الملكية. بس جواه ١٢ ملف وفولدر بتوع root: اللي اتكتبوا في المرة الوحيدة اللي حد استخدم فيها [[sudo git pull]].

**السبب:** [[sudo]] بيشغّل Git كـ root، فأي ملف جديد بيكتبه بيبقى بتاع root. وقتها الأمر نجح، والمشكلة ظهرت بعدين لما [[deploy]] احتاج يكتب فوقهم.

~~~bash
sudo chown -R deploy:deploy .
git pull
cat app.js
find . ! -user deploy | wc -l
~~~

~~~text الناتج
From /srv/origin
   de7a9b7..ac46f99  main       -> origin/main
Updating de7a9b7..ac46f99
Fast-forward
 app.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
v3
0
~~~

**حل مرفوض:** [[sudo git pull]] تاني. هينجح، وهيزوّد ملفات root أكتر، وبعدها كل أمر هيحتاج sudo.

**عشان متتكررش:** السكربت اللي بينشر يبدأ بالسطر ده:

~~~bash
test "$(id -un)" = deploy || { echo "شغّلني باليوزر deploy" >&2; exit 1; }
~~~` },
            { lvl: 'تطبيق', t: R`خدمة على السيرفر بتشتغل كـ root، وعايزة تعمل [[git pull]] في [[/srv/lab/shop]] بتاع [[deploy]]. طلعت [[dubious ownership]] مع إن root يقدر يقرا أي حاجة. حد اقترح [[safe.directory]] عند root. ليه ده حل وحش هنا؟ واكتب السطر الصح. وبعدين فسّر: ليه [[sudo git status]] من يوزر [[deploy]] بيشتغل عادي؟`, done: R`بعد السطر بتاعك، الملف الجديد مالكه [[deploy]]، ومفيش حاجة اتضافت في إعدادات root.`, sol: R`~~~text git pull كـ root
fatal: detected dubious ownership in repository at '/srv/lab/shop'
To add an exception for this directory, call:

	git config --global --add safe.directory /srv/lab/shop
~~~

لو ضفت الاستثناء الرسالة هتختفي، و root هيكتب ملفات بتاعته جوه الريبو، فترجع لمشكلة التمرين اللي فات. **شغّل Git باليوزر صاحب الفولدر:**

~~~bash
runuser -u deploy -- git -C /srv/lab/shop pull
# أو: sudo -u deploy git -C /srv/lab/shop pull
~~~

~~~text مالك الملف الجديد: stat -c '%U %n'
deploy /srv/lab/shop/app.js
~~~

في systemd السطر [[User=deploy]] في ملف الخدمة بيعمل نفس الحاجة.

**و [[sudo git status]] ليه شغال؟**

~~~text sudo git status ثم sudo env | grep SUDO_UID ثم id -u
On branch main
SUDO_UID=1001
1001
~~~

[[sudo]] بيسيب متغير [[SUDO_UID]] فيه رقم اليوزر الأصلي. و Git لما يشتغل كـ root بيبص عليه كمان، وبيقبل الريبو لو بتاع اللي كتب [[sudo]]. (مكتوب في docs بتاعة [[safe.directory]].) خدمة systemd مفيهاش [[sudo]]، فمفيش المتغير.` },
            { lvl: 'تطبيق', t: R`في [[~/.gitconfig]] على سيرفر القايمة دي: [[/srv/lab/shop]] و [[/srv/old]] و [[*]] و [[/srv/other]]. سيب الأول بس، بأوامر [[git config]] من غير ما تفتح الملف. [[*]] هتتعبك: اقرا الخطأ وافهمه.`, done: R`[[git config --global --get-all safe.directory]] بيطبع سطر واحد.`, sol: R`~~~bash
git config --global --unset safe.directory /srv/old
~~~

عدّت. بس:

~~~text git config --global --unset safe.directory '*' (رقم الخروج 6)
error: invalid pattern: *
~~~

القيمة اللي بعد الاسم مش نص، هي **regex**. و [[*]] لوحدها regex مش صحيح («كرر اللي قبلك»، ومفيش قبلها حاجة). و [[/srv/old]] عدّت بالصدفة لأنها بتطابق نفسها.

~~~bash
git config --global --fixed-value --unset safe.directory '*'      # نص زي ما هو
git config --global --unset-all safe.directory '^/srv/o'          # أو regex بقصد
~~~

~~~text git config --global --get-all safe.directory
/srv/lab/shop
~~~

- [[--fixed-value]] موجود من Git 2.30.
- [[--unset]] بيرفض لو النمط طابق أكتر من قيمة، و [[--unset-all]] بيمسحهم كلهم.
- الغلطة الخطيرة: [[--unset-all safe.directory]] من غير نمط بيمسح القايمة كلها.` },
            { lvl: 'تحدي', t: R`اثبت لنفسك ليه Git بيرفض. في container: كـ root اعمل ريبو في [[/srv/lab/gift]]، وحط في [[.git/config]] بتاعه إعداد [[core.fsmonitor]] بيشغّل سكربت صغير يكتب في ملف مين اللي شغّله ([[id -un]]). وبعدين كـ [[deploy]] شغّل [[git status]] مرة عادي، ومرة بـ [[-c safe.directory='*']]. وجرّب كمان: لو الريبو نفسه كاتب [[safe.directory = *]] في إعداداته، ده هينفع؟`, done: R`في الأولى ملف الإثبات مش موجود، وفي التانية فيه [[ran as: deploy]]، وعرفت تشرح الفرق في جملة.`, sol: R`~~~bash كـ root
mkdir -p /srv/lab/gift && cd /srv/lab/gift && git init && echo hi > README && git add . && git commit -m hi
cat > .git/watch.sh <<'EOF'
#!/bin/sh
echo "ran as: $(id -un)" >> /tmp/proof.txt
EOF
chmod 755 .git/watch.sh
git config core.fsmonitor .git/watch.sh
~~~

~~~text كـ deploy: git status ثم ls /tmp/proof.txt
fatal: detected dubious ownership in repository at '/srv/lab/gift'
To add an exception for this directory, call:

	git config --global --add safe.directory /srv/lab/gift
ls: cannot access '/tmp/proof.txt': No such file or directory
~~~

~~~text كـ deploy: git -c safe.directory='*' status -s ثم cat /tmp/proof.txt
warning: Empty last update token.
ran as: deploy
~~~

(سطر [[warning]] لأن السكربت بتاعنا مرجّعش رد بالشكل اللي Git مستنيه. المهم إنه اشتغل.)

[[git status]]، أمر «قراية بس»، شغّل برنامج كتبه root **بصلاحيات deploy**. [[core.fsmonitor]] إعداد طبيعي معمول عشان السرعة، ومعاه كام إعداد تاني بيشغّلوا أوامر (و الـ hooks). الملكية هي خط الدفاع قبل ما أي واحد فيهم يتقري.

**ولو الريبو قال على نفسه إنه آمن؟**

~~~text git config safe.directory '*' جوه gift، وبعدين git status كـ deploy
fatal: detected dubious ownership in repository at '/srv/lab/gift'
~~~

لسه مرفوض. Git بيقرا [[safe.directory]] من إعدادات الجهاز وإعداداتك وسطر الأمر بس، ومش من الريبو. غير كده أي حد كان هيكتب لنفسه تصريح.

**تبص على ريبو مش واثق فيه إزاي؟** من غير ما تشغّل Git:

~~~bash
cat /srv/lab/gift/.git/config
ls /srv/lab/gift/.git/hooks | grep -v sample
~~~

وفي النسخ الأحدث (من 2.46) تقدر تكتب [[/srv/lab/*]]، يعني كل اللي جوه الفولدر ده، حسب الـ docs. جرّبناها على 2.43 ولسه بيرفض.` },
          ],
        },
        {
          cmd: ".gitattributes",
          title: "نهايات السطور بقاعدة واحدة للمشروع",
          desc: R`ملف في جذر المشروع بيقول لـ Git يعمل إيه مع كل نوع ملف: يحوّل نهايات السطور ولا لأ، وأنهي ملفات binary ميلمسهاش.

وبيغلب إعداد [[core.autocrlf]] اللي على جهاز كل واحد، فالمشروع يبقى بنفس الشكل عند الكل.`,
          example: R`# .gitattributes
* text=auto eol=lf
*.bat text eol=crlf
*.cmd text eol=crlf
*.png binary
*.jpg binary`,
          try: R`ضيف الملف لـ repo التجربة، واعمل [[git add --renormalize .]] وبعدين [[git status]]: الملفات اللي كانت CRLF هتظهر متغيرة.`,
          flag: "script",
          deep: {
            why: "سكربت bash اتعمله commit من ويندوز بـ CRLF، ونزل على السيرفر فوقع بـ [[cannot execute: required file not found]] (ده نص bash على أوبونتو 24.04، والنسخ الأقدم بتقول [[bad interpreter: /bin/bash^M]]). أو كل ملفات المشروع بتظهر modified من غير ما حد يلمسها، لأن اتنين في الفريق autocrlf بتاعهم مختلف. الملف ده بيحط القاعدة في المشروع نفسه بدل إعداد كل جهاز.",
            how: R`كل سطر: pattern وبعده attributes. وآخر سطر بيطابق الملف هو اللي بيكسب، فالعام في الأول والاستثناءات بعده.

[[text=auto]]: Git يحدد لوحده الملف نص ولا binary، والنص بيتخزّن جوه الـ repo بـ LF دايمًا. و [[eol=lf]] معناها «ولما تطلّعه على الجهاز، خليه LF برضه»، حتى على ويندوز. و [[eol=crlf]] للملفات اللي لازم CRLF، زي سكربتات bat و cmd.

[[binary]] معناها متحوّلش ومتعملش diff نصي، للصور والخطوط والـ zip.

والبديل [[* -text]]: «متلمسش نهايات السطور خالص»، فكل ملف يتخزّن بالبايتات اللي اتكتب بيها بالظبط. في مشروع حقيقي كان مستخدم عشان الملفات في الريبو تفضل نفس البايتات اللي على السيرفر. ده بيشتغل لو كل الفريق بيكتب بنفس الشكل، بس مش بيحميك من ملف اتكتب CRLF بالغلط.

الملف بيأثر على اللي هيتعمله add من دلوقتي. الملفات الموجودة محتاجة [[git add --renormalize .]] مرة واحدة، في commit لوحده. (وإعدادات Git جوه WSL في تاب WSL.)`,
            when: "أول يوم في أي مشروع بيتشغّل على ويندوز ولينكس مع بعض، أو فيه سكربتات shell هتتنفّذ على سيرفر.",
            mistakes: R`تضيف الملف ومتعملش renormalize، فالملفات القديمة تفضل CRLF جوه الـ repo. وتعمل renormalize في نفس الـ commit مع تعديل حقيقي، فالـ diff يبقى المشروع كله. و [[eol=lf]] على ملفات bat، فتشتغل غلط في CMD.`
          },
          teach: R`## الأول: المشكلة اسمها CRLF و LF

كل سطر في ملف نصي بيخلص بحرف مخفي. لينكس والماك بيستخدموا حرف واحد اسمه **LF** (line feed، بيتكتب [[\n]]). ويندوز بيستخدم اتنين: **CRLF** (carriage return + line feed، [[\r\n]]). الكلام نفسه واحد، بس البايتات مختلفة. والمثال مش أوامر، ده **محتوى ملف** اسمه [[.gitattributes]] بتحطه في أول المشروع (السطر الأول [[# .gitattributes]] تعليق بيقول اسم الملف).

### ليه ده يفرق؟

سكربت bash مكتوب بـ CRLF، اتشغّل على أوبونتو 24.04 جوه Docker:

~~~text ./deploy.sh
bash: line 1: ./deploy.sh: cannot execute: required file not found
~~~

الملف موجود! بس أول سطر بقى [[#!/bin/bash\r]]، فلينكس بيدوّر على برنامج اسمه [[bash\r]] بحرف مخفي في آخره، ومش لاقيه. (bash القديم بيكتبها [[bad interpreter: /bin/bash^M]]، و [[^M]] هو الـ [[\r]].)

---

## ١. شكل الملف: pattern وبعده attributes

كل سطر: نمط ملفات (زي [[.gitignore]])، وبعده مسافة، وبعدها الخصائص. ولو أكتر من سطر طابق نفس الملف، **اللي تحت بيكسب**، فالقاعدة العامة فوق والاستثناءات تحتها.

## ٢. [[* text=auto eol=lf]]

| الحتة | معناها |
|---|---|
| [[*]] | كل الملفات |
| [[text=auto]] | Git يقرر لوحده: الملف نص ولا binary. والنص بيتخزّن **جوه الـ repo** بـ LF دايمًا |
| [[eol=lf]] | end of line: ولما Git يطلّع الملف على جهازك، يطلّعه LF برضه، حتى على ويندوز |

## ٣. [[*.bat text eol=crlf]] و [[*.cmd text eol=crlf]]

ملفات CMD لازم CRLF على جهازك. [[text]] من غير [[=auto]] معناها «ده نص أكيد، متخمّنش»، و [[eol=crlf]] يطلّعها CRLF. وجوه الـ repo برضه LF، التحويل بيحصل وقت ما الملف يطلع على الديسك.

## ٤. [[*.png binary]] و [[*.jpg binary]]

[[binary]] اختصار لتلات حاجات: متحوّلش نهايات سطور ([[-text]])، ومتعرضش diff نصي ([[-diff]])، ومتحاولش تدمج السطور ([[-merge]]). عشان صورة لو Git عدّل فيها بايت واحد بتبوظ.

---

## ٥. اتأكد Git فاهم إيه: [[git check-attr]]

ده مش في المثال بس مفيد. [[-a]] (all) بيوري كل الخصائص اللي اتطبّقت على كل ملف. الناتج من Git Bash على ويندوز (Git 2.56):

~~~text git check-attr -a deploy.sh run.bat logo.png
deploy.sh: text: auto
deploy.sh: eol: lf
run.bat: text: set
run.bat: eol: crlf
logo.png: binary: set
logo.png: diff: unset
logo.png: merge: unset
logo.png: text: unset
logo.png: eol: lf
~~~

لاحظ [[run.bat]] خد [[eol: crlf]] من سطره، مش [[lf]] من سطر [[*]]: اللي تحت كسب. و [[logo.png]] [[binary]] فكّت لـ [[diff: unset]] و [[merge: unset]] و [[text: unset]]. (الـ [[eol: lf]] جاية من سطر [[*]] بس ملهاش تأثير لأن [[text]] مقفولة.)

---

## ٦. الملفات اللي اتعملها commit قبل الملف

[[.gitattributes]] بيأثر على اللي هيتعمله add من دلوقتي. عشان أوريك، عملت repo فيه ملفات CRLF اتعملها commit من غير تحويل ([[core.autocrlf false]])، وده الـ solCode تقريبًا. [[git ls-files --eol]] بيوري نهايات السطور لكل ملف:

~~~text git ls-files --eol (قبل)
i/lf    w/lf    attr/                 	deploy.sh
i/crlf  w/crlf  attr/                 	run.bat
i/crlf  w/crlf  attr/                 	win.txt
~~~

| العمود | معناه |
|---|---|
| [[i/]] | index: الملف جوه الـ repo |
| [[w/]] | working tree: الملف على جهازك |
| [[attr/]] | الخصائص من [[.gitattributes]] (لسه فاضية) |

[[i/crlf]] هي المشكلة: الملف متخزّن CRLF جوه الـ repo، وأي حد على لينكس هيستلمه كده.

### [[git add --renormalize .]]

[[--renormalize]] يعني «طبّق قواعد [[.gitattributes]] من جديد على كل الملفات المتابعة، وجهّز اللي اتغير»:

~~~text git status -s
M  run.bat
M  win.txt
?? .gitattributes
~~~

~~~text git diff --cached --stat
 run.bat | 4 ++--
 win.txt | 4 ++--
 2 files changed, 4 insertions(+), 4 deletions(-)
~~~

كل ملف فيه سطرين، والسطرين «اتغيروا» مع إن الكلام هو هو: اللي اتغير الـ [[\r]] بس. عشان كده الـ commit ده لوحده، من غير أي تعديل حقيقي معاه. وبعد [[git commit]] و إعادة طلوع الملفات من الـ repo:

~~~text git ls-files --eol (بعد)
i/lf    w/lf    attr/text=auto eol=lf 	.gitattributes
i/lf    w/lf    attr/text=auto eol=lf 	deploy.sh
i/lf    w/crlf  attr/text eol=crlf    	run.bat
i/lf    w/lf    attr/text=auto eol=lf 	win.txt
~~~

كله [[i/lf]] جوه الـ repo، و [[run.bat]] لوحده [[w/crlf]] على الجهاز، بالظبط زي ما الملف طلب.

---

## الخلاصة

| السطر | جوه الـ repo | على جهازك |
|---|---|---|
| [[* text=auto eol=lf]] | LF | LF |
| [[*.bat text eol=crlf]] | LF | CRLF |
| [[*.png binary]] | زي ما هو | زي ما هو |

ولما تضيف الملف لمشروع قديم: [[git add --renormalize .]] مرة واحدة، و [[git ls-files --eol]] تتأكد إن مفيش [[i/crlf]].`,
          lines: [
            "كل الملفات: Git يفرّق النص من الـ binary، والنص LF في الـ repo وعلى الجهاز.",
            "سكربتات bat لازم CRLF، فاستثنيها.",
            "و cmd نفس نوع bat بامتداد تاني، فمحتاج CRLF هو كمان.",
            "الصور binary: متحوّلش ومتعملش diff.",
            "كل امتداد صور ليه سطر لوحده: الأقواس زي [[*.{png,jpg}]] مش شغالة هنا."
          ],
          sol: R`لو الـ repo فيه ملف متعمله commit بـ CRLF، بعد [[git add --renormalize .]] [[git status -s]] بيوري [[M  win.txt]] (staged)، و [[git diff --cached --stat]] بيقول إن كل سطوره اتغيرت ([[2 insertions(+), 2 deletions(-)]] لملف سطرين) مع إن الكلام نفسه مااتغيرش، التغيير في نهاية السطر بس. و [[.gitattributes]] نفسه ظاهر [[??]] لحد ما تعمله add.

اعمل commit للاتنين مع بعض برسالة زي [[normalize line endings]]، عشان الـ commit ده ميتخلطش بتعديلات حقيقية.

لو مفيش ولا ملف ظهر، ده معناه إن الـ repo كان نضيف أصلًا (كله LF). وده مش غلط. تقدر تتأكد بـ [[git ls-files --eol]]: العمود [[i/crlf]] هو اللي كان هيتغير.`,
          solCode: R`git init crlf && cd crlf
git config core.autocrlf false
printf 'a\r\nb\r\n' > win.txt && git add . && git commit -m crlf
printf '* text=auto eol=lf\n' > .gitattributes
git add --renormalize .
git status -s
git add .gitattributes && git commit -m "normalize line endings"`,
          ref: [
            { t: "git docs: gitattributes", url: "https://git-scm.com/docs/gitattributes" },
            { t: "GitHub Docs: Configuring Git to handle line endings", url: "https://docs.github.com/en/get-started/git-basics/configuring-git-to-handle-line-endings" },
            { t: "git docs: git-add (--renormalize)", url: "https://git-scm.com/docs/git-add" },
          ],
          pre: ["git/.gitignore", "git/git config", { to: "git/core.autocrlf و fileMode و ignoreCase و longPaths", why: R`إعداد الجهاز اللي الملف ده بيغلبه` }],
          practice: [
            { lvl: 'سريع', t: R`من الملف ده، قول لكل ملف [[text]] و [[eol]] بكام، وبعدين اتأكد بـ [[git check-attr text eol -- FILE...]]:

~~~text .gitattributes
* text=auto eol=lf
*.bat text eol=crlf
docs/** -text
*.png binary
*.svg text
~~~

الملفات: [[run.bat]]، [[docs/run.bat]]، [[docs/a.md]]، [[logo.png]]، [[icon.svg]]، [[README]].`, done: R`الستة صح، وعارف ليه [[docs/run.bat]] مش زي [[run.bat]].`, sol: R`~~~text check-attr (مترتب في جدول)
run.bat       text=set    eol=crlf
docs/run.bat  text=unset  eol=crlf
docs/a.md     text=unset  eol=lf
logo.png      text=unset  eol=lf
icon.svg      text=set    eol=lf
README        text=auto   eol=lf
~~~

- **كل attribute لوحده:** آخر سطر طابق وفيه [[text]] هو اللي بيحدد [[text]]، وآخر سطر فيه [[eol]] هو اللي بيحدد [[eol]]. عشان كده [[docs/run.bat]] خد [[-text]] من السطر التالت، و [[eol=crlf]] من التاني.
- [[text=unset]] (من [[-text]] أو [[binary]]) معناها «متلمسش»، فالـ [[eol]] اللي جنبها مالوش أي تأثير.
- [[README]] من غير امتداد لسه بيطابق [[*]].
- [[svg]] نص (XML)، فالـ diff بتاعه بيبان ومفيد.

~~~bash
git check-attr text eol -- run.bat docs/run.bat docs/a.md logo.png icon.svg README
~~~` },
            { lvl: 'تطبيق', t: R`سكربت [[deploy.sh]] اتعمله commit من ويندوز بـ CRLF. على السيرفر: [[cannot execute: required file not found]] والملف قدامك. اثبت السبب بأمر بيبص على **اللي جوه الريبو** مش على الديسك، وصلّحه بحيث أي [[.sh]] بعد كده ميحصلش فيه كده، مهما كان جهاز اللي كتبه.`, done: R`[[git ls-files --eol]] بيقول [[i/lf w/lf]]، والسكربت بيشتغل على لينكس.`, sol: R`~~~bash
printf '#!/bin/bash\r\necho "deploying"\r\n' > deploy.sh     # زي ما ويندوز كتبه
git add . && git update-index --chmod=+x deploy.sh && git commit -m "deploy script"
~~~

~~~text git ls-files --eol ثم أول سطر من النسخة اللي في الريبو بـ od -c
i/crlf  w/crlf  attr/                 	deploy.sh
0000000   #   !   /   b   i   n   /   b   a   s   h  \r  \n
0000015
~~~

[[\r]] قبل [[\n]]: لينكس بيدوّر على برنامج اسمه [[/bin/bash\r]].

~~~text ./deploy.sh على أوبونتو 24.04
bash: line 1: ./deploy.sh: cannot execute: required file not found
~~~

في Git Bash على ويندوز نفس الملف اشتغل وطبع [[deploying]]. ده اللي بيخليها «شغالة عندي».

~~~bash
echo "*.sh text eol=lf" > .gitattributes
git add --renormalize . && git add .gitattributes
git commit -m "shell scripts are always LF"
rm deploy.sh && git checkout deploy.sh          # هات النسخة الجديدة على الديسك
~~~

~~~text git ls-files --eol ثم ./deploy.sh على لينكس
i/lf    w/lf    attr/                 	.gitattributes
i/lf    w/lf    attr/text eol=lf      	deploy.sh
deploying
~~~

**حل ناقص:** [[sed -i 's/\r$//' deploy.sh]] على السيرفر. بيشغّله النهارده، وأول [[git pull]] يرجّعه أو يقولك عندك تعديل.

و [[git update-index --chmod=+x]] عشان ويندوز مبيعرفش صلاحية التشغيل، فلازم تقولها لـ Git بنفسك.` },
            { lvl: 'تطبيق', t: R`صلّح: الفريق كتب الملف ده، و [[run.bat]] لسه بيطلع LF والصور لسه بيتعمل عليها diff. فيه **تلات** غلطات:

~~~text .gitattributes
*.bat text eol=crlf   # scripts for CMD
*.{png,jpg} binary
* text=auto eol=lf
~~~`, done: R`[[git check-attr -a run.bat logo.png]] من غير أي تحذير، و [[run.bat]] عليه [[crlf]]، و [[logo.png]] عليه [[binary]].`, sol: R`~~~text git check-attr -a run.bat logo.png
# is not a valid attribute name: .gitattributes:1
run.bat: text: auto
run.bat: eol: lf
logo.png: text: auto
logo.png: eol: lf
~~~

1. **الترتيب:** السطر العام في الآخر، فغلب [[*.bat]]. العام فوق دايمًا.
2. **الأقواس [[{png,jpg}]]:** دي ميزة في bash، مش في أنماط Git. السطر ده مبيطابقش أي ملف، ومن غير تحذير. سطر لكل امتداد.
3. **التعليق في نفس السطر:** [[#]] بتبقى تعليق في **أول** السطر بس. هنا Git افتكر كل كلمة attribute، وده التحذير الوحيد اللي طلع.

~~~text .gitattributes
# scripts for CMD need CRLF
* text=auto eol=lf
*.bat text eol=crlf
*.png binary
*.jpg binary
~~~

~~~text git check-attr -a run.bat logo.png
run.bat: text: set
run.bat: eol: crlf
logo.png: binary: set
logo.png: diff: unset
logo.png: merge: unset
logo.png: text: unset
logo.png: eol: lf
~~~

لاحظ إن غلطتين من التلاتة كانوا **ساكتين**. عشان كده [[check-attr]] بعد أي تعديل في الملف ده.` },
            { lvl: 'تطبيق', t: R`وحّدت نهايات السطور في مشروع قديم، وبعدها [[git blame]] بقى بيقول إن **انت** صاحب كل سطر في المشروع. سارة هي اللي كتبت الكود. رجّع الحق لأصحابه من غير ما تلغي التوحيد، وبحيث يشتغل عند الفريق كله.`, done: R`[[git blame app.js]] بيقول Sara على التلات سطور، والملف اللي بيعمل كده متسجّل في الريبو.`, sol: R`~~~text git blame app.js (الهاش والاسم بس)
69560f5 (Ali  1) one
69560f5 (Ali  2) two
69560f5 (Ali  3) three
~~~

حل سريع لمرة واحدة: [[git blame -w]] بيتجاهل المسافات، والـ CR منها:

~~~text git blame -w app.js
^ae38bf7 (Sara  1) one
^ae38bf7 (Sara  2) two
^ae38bf7 (Sara  3) three
~~~

الحل الدايم: قايمة بالـ commits اللي blame يتخطاها.

~~~bash
git rev-parse HEAD > .git-blame-ignore-revs          # رقم commit التوحيد كامل
git config blame.ignoreRevsFile .git-blame-ignore-revs
git add .git-blame-ignore-revs && git commit -m "ignore the line endings commit in blame"
~~~

~~~text git blame app.js
^ae38bf7 (Sara  1) one
^ae38bf7 (Sara  2) two
^ae38bf7 (Sara  3) three
~~~

- الإعداد [[blame.ignoreRevsFile]] محلي، فكل واحد في الفريق يكتبه مرة. و GitHub بيقرا الملف لوحده لو اسمه كده بالظبط (من الـ docs بتاعته).
- ده بينفع بس لأن التوحيد كان **commit لوحده**. لو كان معاه تعديل حقيقي، التخطي كان هيخبّيه.
- نفس الفكرة بعد أول تشغيل لـ Prettier أو أي formatter.

الغلطة الشائعة: تكتب الرقم المختصر. الملف محتاج الهاش كامل.` },
            { lvl: 'تحدي', t: R`اختبار في المشروع بيقرا [[test/fixtures/orders.csv]]، وهو ملف CRLF **بقصد** عشان نتأكد إن البرنامج بيقرا ملفات Excel. على جهازك الاختبار ناجح، وفي الـ CI بيقع. في [[.gitattributes]] سطر واحد: [[* text=auto eol=lf]]. اثبت السبب بعدد البايتات، وصلّحه من غير ما تشيل القاعدة العامة.`, done: R`[[cmp]] بين الملف الأصلي والملف في clone جديد بيقول مفيش فرق، وباقي المشروع لسه LF.`, sol: R`~~~text wc -c للأصلي وللي في clone جديد، ثم git ls-files --eol
16 ../orig.csv
14 ../fx2/test/fixtures/orders.csv
i/lf    w/lf    attr/text=auto eol=lf 	.gitattributes
i/lf    w/lf    attr/text=auto eol=lf 	app.py
i/lf    w/lf    attr/text=auto eol=lf 	test/fixtures/orders.csv
~~~

سطرين، وبايتين ناقصين: اتشال [[\r]] من كل سطر وقت الـ [[add]]. على جهازك النسخة القديمة لسه على الديسك، فالاختبار ناجح. والـ CI بياخد من الريبو.

(وقت الـ add طلع تحذير: [[CRLF will be replaced by LF the next time Git touches it]]. ده كان الإنذار.)

~~~bash
echo 'test/fixtures/** -text' >> .gitattributes
cp ../orig.csv test/fixtures/orders.csv      # رجّع الأصلي
git add --renormalize . && git add .gitattributes
git commit -m "fixtures keep their bytes"
~~~

~~~text في clone جديد
بايت ببايت
i/lf    w/lf    attr/text=auto eol=lf 	.gitattributes
i/lf    w/lf    attr/text=auto eol=lf 	app.py
i/crlf  w/crlf  attr/-text            	test/fixtures/orders.csv
~~~

[[i/crlf]] هنا **صح**، لأنها مقصودة ومكتوبة: [[attr/-text]].

**[[-text]] ولا [[binary]]؟** [[-text]] بيسيب البايتات والـ diff لسه بيبان. [[binary]] بيشيل الـ diff كمان. لملف CSV عايز تشوف اتغيّر فيه إيه: [[-text]].

نفس الحل لـ snapshots الاختبارات، وملفات موقّعة أو ليها checksum، وأي ملف البرنامج بيقارنه بايت ببايت.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
printf '#!/bin/sh\r\necho hi\r\n' > deploy.sh; printf 'a\r\nb\r\n' > fix.csv; printf 'x\r\n' > run.bat; git add .; git commit -qm init
printf '* text=auto eol=lf\n*.bat text eol=crlf\n*.csv -text\n' > .gitattributes
git check-attr eol -- run.bat; git add --renormalize .; git add .gitattributes; git diff --cached --ignore-cr-at-eol --quiet -- deploy.sh run.bat && echo "only line endings"
git commit -qm "normalize line endings"; git clone -q . ../r2; cd ../r2
for f in deploy.sh fix.csv run.bat; do echo "$f $(git ls-files --eol $f | cut -c1-14 | tr -s ' ')"; done; sh deploy.sh; echo "bytes: $(wc -c < fix.csv | tr -d ' ')"
printf '*.{png,jpg} binary\n' > .gitattributes; git check-attr binary -- a.png`, expect: [R`run.bat: eol: crlf`, R`only line endings`, R`deploy.sh i/lf w/lf`, R`fix.csv i/crlf w/crlf`, R`run.bat i/lf w/crlf`, R`hi`, R`bytes: 6`, R`a.png: binary: unspecified`] },
          ],
        }
      ]
    },
    {
      t: "المساهمة في مشاريع مفتوحة",
      l: 2,
      n: "fork و upstream، و Issues بتتقفل لوحدها من الـ PR، و submodule و lfs باختصار",
      time: R`حوالي ٦ ساعات (٣ دروس، و ٦ مشاريع بحلولها)`,
      goal: [
        R`تبعت PR لمشروع مش بتاعك، وفرعك مبني على آخر نسخة ومفيهوش غير تعديلك.`,
        R`تنقل commits اتعملت على main بالغلط لفرع، وترجّع main زي الأصلي.`,
        R`تنزّل PR حد تاني على جهازك وتجرّبه قبل ما تقول رأيك.`,
        R`تربط الشغل بالـ Issues بحيث اللي خلص يتقفل، واللي لسه يفضل مفتوح.`,
        R`تحدّث submodule وتقرا حالته، وتطلّع ملفات كبيرة من التاريخ لـ LFS.`,
      ],
      use: {
        work: R`في شركات كتير الـ fork هو الطريقة العادية للمتعاقدين والفرق البعيدة. وربط الـ PR بالـ Issue هو اللي بيطلّع تقرير «عملنا إيه الأسبوع ده» من غير ما حد يكتبه.`,
        cs: R`الـ submodule مثال على «مؤشر» بدل نسخة: مشروعك حافظ رقم، مش ملفات. و LFS نفس الفكرة: بصمة sha256 مكان المحتوى، والمحتوى بيتجاب لما تحتاجه (content addressing).`,
        prog: R`هتكتب أداة بتزامن الـ fork وتنقذ الشغل اللي في المكان الغلط، وفاحص للـ PR قبل ما المشرف يشوفه، وhook بيمنع الملفات الكبيرة، وقارئ لكلمات القفل بـ ١١ اختبار.`,
      },
      lab: R`mkdir -p ~/lab/oss && cd ~/lab/oss
# upstream = المشروع الأصلي، و fork = نسختك على "GitHub"، و me = جهازك
git init --bare -b main upstream.git
git clone upstream.git owner && cd owner
echo "# cart" > README.md && git add . && git commit -m init && git push -u origin main && cd ..
git clone --bare upstream.git fork.git
git clone fork.git me && cd me && git remote add upstream ../upstream.git && git fetch upstream
git lfs version        # لدرس LFS. على لينكس: sudo apt install git-lfs`,
      pre: [
        { to: "git/git remote / push / pull", why: R`يعني إيه origin، والرفع والجلب والمتابعة` },
        { to: "git/gh pr", why: R`فتح الـ PR ودمجه من الترمنال` },
        { to: "git/git rebase", why: R`نقل commits على قاعدة جديدة` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[fork-sync.sh]]: الـ fork زي الأصلي، من غير ما يضيع شغل`, what: R`كل مرة قبل ما تبدأ مساهمة: جيب من الأصلي، وحرّك main، وارفعها على الـ fork، وشوف أنهي فروع اتدمجت. ولو اشتغلت على main بالغلط، السكربت يقولك الأول، وبـ [[--rescue]] ينقل شغلك لفرع. من درس «fork و upstream».`, done: R`بيشتغل وانت واقف على فرع تاني، ومبيلمسش main لو عليها شغلك إلا بإذنك، وبيقول على كل فرع: اتدمج ولا ورا بكام.`, sol: R`## شكله

~~~text sh fork-sync.sh
✓ main عندك وعلى الـ fork زي الأصلي (+2)
  feat/icon: ورا بـ 2، حدّثه: git rebase main feat/icon
  fix/typo: دخل الأصلي، امسحه: git branch -d fix/typo
~~~

~~~text اشتغلت على main بالغلط (رقم الخروج 1)
على main بتاعتك 1 commits مش في الأصلي:
  7487c38 feat: coupons
✗ انقلهم لفرع لوحدهم: sh fork-sync.sh --rescue
~~~

~~~text sh fork-sync.sh --rescue
على main بتاعتك 1 commits مش في الأصلي:
  7487c38 feat: coupons
✓ اتنقلوا لفرع rescue/20261110-081300
✓ main عندك وعلى الـ fork زي الأصلي (+1)
  feat/icon: ورا بـ 3، حدّثه: git rebase main feat/icon
  fix/typo: دخل الأصلي، امسحه: git branch -d fix/typo
  rescue/20261110-081300: ورا بـ 1، حدّثه: git rebase main rescue/20261110-081300
~~~

## الكود

~~~bash fork-sync.sh
#!/bin/sh
# sh fork-sync.sh [--rescue]: خلّي main بتاعتك (عندك وعلى الـ fork) زي المشروع الأصلي، من غير ما تضيّع شغل
set -eu
main=$__{MAIN:-main}
stop() { echo "✗ $1" >&2; exit 1; }
git remote get-url upstream > /dev/null 2>&1 || stop "مفيش remote اسمه upstream. ضيفه: git remote add upstream URL"
git fetch -q upstream "$main" && git fetch -q origin
new=$(git rev-list --count "$main..upstream/$main"); mine=$(git rev-list --count "upstream/$main..$main")
cur=$(git symbolic-ref -q --short HEAD || echo -)

if [ "$mine" -gt 0 ]; then
  echo "على $main بتاعتك $mine commits مش في الأصلي:"
  git log --format='  %h %s' "upstream/$main..$main"
  [ "$__{1:-}" = --rescue ] || stop "انقلهم لفرع لوحدهم: sh fork-sync.sh --rescue"
  [ -z "$(git status --porcelain --untracked-files=no)" ] || stop "عندك تعديلات من غير commit"
  keep=rescue/$(git log -1 --format=%cd --date=format:%Y%m%d-%H%M%S "$main")
  git branch "$keep" "$main"
  if [ "$cur" = "$main" ]; then git reset -q --hard "upstream/$main"; else git branch -q -f "$main" "upstream/$main"; fi
  echo "✓ اتنقلوا لفرع $keep"
elif [ "$new" -gt 0 ]; then
  if [ "$cur" = "$main" ]; then git merge -q --ff-only "upstream/$main"
  else git fetch -q . "upstream/$main:$main"; fi          # يحرّك main وانت واقف على فرع تاني
fi

if [ "$(git rev-parse "$main")" = "$(git rev-parse "origin/$main" 2> /dev/null || echo -)" ]; then echo "✓ الـ fork محدّث"
else git push -q --force-with-lease origin "$main"; echo "✓ $main عندك وعلى الـ fork زي الأصلي (+$new)"; fi

git for-each-ref --format='%(refname:short)' refs/heads | while read -r b; do
  [ "$b" != "$main" ] || continue
  if git merge-base --is-ancestor "$b" "$main"; then echo "  $b: دخل الأصلي، امسحه: git branch -d $b"
  else behind=$(git rev-list --count "$b..$main"); [ "$behind" = 0 ] || echo "  $b: ورا بـ $behind، حدّثه: git rebase $main $b"; fi
done
~~~

## الشرح

- **رقمين بيحكوا القصة:** [[main..upstream/main]] الجديد عندهم، و [[upstream/main..main]] اللي عندك ومش عندهم. التاني المفروض صفر دايمًا.
- **[[git fetch . upstream/main:main]]:** fetch من نفس الريبو ([[.]]). بيحرّك main لقدام وانت واقف على فرع تاني، من غير ما يغيّر ملف على الديسك، وبيرفض لو مش fast-forward.
- **[[--rescue]] بيعمل الفرع قبل الـ reset:** لو أي حاجة وقفت في النص، الشغل ليه اسم.
- **[[--force-with-lease]]:** محتاجينه بس بعد الإنقاذ لو كنت رفعت الـ commits الغلط على الـ fork. ده fork بتاعك لوحدك، فإعادة الكتابة هنا مقبولة.
- **[[merge-base --is-ancestor]]:** بيسأل «هل كل اللي في الفرع ده بقى جوه main؟».

**حدوده:** لو المشروع بيدمج بـ squash، الفرع المدموج هيبان «ورا» مش «دخل الأصلي»، لأن الـ commit اللي دخل رقمه مختلف.

**الغلطة الشائعة:** زرار Sync fork على الموقع بيعرض «Discard commits» لو main مختلفة. بيمسح الشغل من الـ fork، من غير فرع إنقاذ.` },
        { lvl: 'صغير', t: R`رقم الـ Issue في كل رسالة لوحده`, what: R`فروعك اسمها زي [[12-cart-total]] (وده اللي [[gh issue develop]] بيعمله). hook ياخد الرقم من اسم الفرع ويزوّد [[Refs: #12]] في آخر الرسالة، إلا لو انت كاتبه بإيدك. من درس «Closes #12».`, done: R`أربع حالات: رسالة عادية بتاخد السطر، ورسالة فيها [[closes #12]] لأ، و [[#123]] مبيتحسبش [[#12]]، وفرع من غير رقم مبيتغيّرش.`, sol: R`## شكله

~~~text تلات رسايل على فرع 12-cart-total، وعدد سطور Refs بعد --amend، ورسالة على فرع experiment
fix: coupon total

Refs: #12
---
fix: rounding (closes #12)
---
fix: like #123

Refs: #12
---
1
try something
---
~~~

~~~text git log --oneline --grep='#12$'
e68525a fix: like #123
4f931d4 fix: coupon total
~~~

## الكود

~~~bash .githooks/prepare-commit-msg
#!/bin/sh
# .githooks/prepare-commit-msg: رقم الـ Issue من اسم الفرع، في آخر كل رسالة
# 12-cart-total أو fix/12-cart-total  ←  Refs: #12
file=$1 from=$__{2:-}
case $from in merge | squash) exit 0 ;; esac               # الرسالة دي git اللي كاتبها

branch=$(git symbolic-ref -q --short HEAD) || exit 0       # في نص rebase مفيش فرع
issue=$(printf '%s\n' "$__{branch##*/}" | sed -n 's/^\([0-9][0-9]*\)-.*/\1/p')
[ -n "$issue" ] || exit 0

# الرقم مكتوب بإيدك (Closes #12)؟ سيبه. و #123 مش #12
grep -v '^#' "$file" | grep -qE "#$issue([^0-9]|\$)" && exit 0

git interpret-trailers --in-place --if-exists addIfDifferent --trailer "Refs: #$issue" "$file"
~~~

~~~bash التشغيل، مرة في كل clone
chmod +x .githooks/prepare-commit-msg
git config core.hooksPath .githooks
~~~

## الشرح

- **[[prepare-commit-msg]]** بيشتغل بعد ما Git يجهّز الرسالة وقبل ما المحرر يفتح، فبتشوف السطر وتقدر تمسحه. بياخد اسم ملف الرسالة، ومصدرها ([[message]] و [[merge]] و [[squash]] و [[commit]]).
- **[[Refs:]] مش [[Closes:]]:** مش كل commit بيخلّص الـ Issue. القفل قرار بتكتبه انت في الـ PR.
- **[[interpret-trailers]]:** أداة Git لسطور [[Key: value]] في آخر الرسالة. بتحط السطر الفاضي لوحدها، و [[addIfDifferent]] بتخلّي [[--amend]] ميكررش (الرقم 1 في الناتج).
- **[[$__{branch##*/}]]:** بيشيل كل حاجة لحد آخر [[/]]، فـ [[fix/12-cart]] بتبقى [[12-cart]].

**الغلطة الشائعة:** تحط السطر في **أول** الرسالة زي [[#12 fix total]]. لو المحرر اتفتح، السطر اللي أوله [[#]] بيتمسح كتعليق.` },
        { lvl: 'متوسط', t: R`[[pr-ready.sh]]: إيه اللي المشرف هيرجّعه بسببه؟`, what: R`أغلب أول PRs بترجع لأسباب مالهاش دعوة بالكود: رسالة [[wip]]، و merge commits، وملف [[.env]]، ومسافات، ومشروع طالب [[Signed-off-by]]. سكربت يراجع الفرع قبل ما تفتح الـ PR. من درس «fork و upstream».`, done: R`بيمسك كل اللي فوق ومع كل واحد أمر التصليح، وبعد ما تصلّح بيقول جاهز ويرجّع صفر.`, sol: R`## شكله

~~~text sh pr-ready.sh (رقم الخروج 1)
✓ فرع لوحده: feat/coupon
✓ مبني على آخر upstream/main
✗ 1 merge commits في النص
    ← git rebase upstream/main
✗ رسايل مؤقتة
    ← git rebase -i upstream/main
      3330fc1 wip
✗ مسافات زيادة أو علامات conflict
      coupon.js:1: trailing whitespace.
✓ الحجم: 2 سطر في 2 ملفات
✗ ملفات من جهازك، مش من المشروع
      .env
! اقرا CONTRIBUTING.md قبل ما تفتح الـ PR
✗ 3 commits من غير Signed-off-by، والمشروع طالبه
    ← git rebase --signoff upstream/main

صلّح الـ ✗ الأول.
~~~

~~~text بعد التصليح
✓ فرع لوحده: feat/coupon
✓ مبني على آخر upstream/main
✓ 1 commits، من غير merge commits
✓ رسايل الـ commits مفهومة
✓ مفيش مسافات زيادة ولا علامات conflict
✓ الحجم: 1 سطر في 1 ملفات
! اقرا CONTRIBUTING.md قبل ما تفتح الـ PR
✓ كل commit عليه Signed-off-by

جاهز: gh pr create --fill
~~~

## الكود

~~~bash pr-ready.sh
#!/bin/sh
# sh pr-ready.sh [BASE]: قبل ما تفتح PR على مشروع ناس تانية: إيه اللي المشرف هيرجّعه بسببه؟
set -u
base=$__{1:-upstream/main}; max=$__{MAX_LINES:-400}
git rev-parse -q --verify "$base^{commit}" > /dev/null || { echo "مفيش حاجة اسمها $base (git fetch upstream؟)" >&2; exit 2; }
git fetch -q "$__{base%%/*}" 2> /dev/null || echo "تنبيه: مقدرتش أعمل fetch، فالكلام على آخر نسخة عندك" >&2
bad=0
ok() { echo "✓ $1"; }; warn() { echo "! $1"; }; no() { echo "✗ $1"; [ -z "$__{2:-}" ] || echo "    ← $2"; bad=1; }
list() { sed 's/^/      /' | head -n 5; }
range=$base..HEAD

branch=$(git symbolic-ref -q --short HEAD || echo HEAD)
[ "$branch" = "$__{base##*/}" ] && no "انت على $branch" "git switch -c fix/NAME" || ok "فرع لوحده: $branch"
n=$(git rev-list --count "$range")
[ "$n" -gt 0 ] || { no "مفيش ولا commit زيادة عن $base"; exit 1; }

behind=$(git rev-list --count "HEAD..$base")
if [ "$behind" = 0 ]; then ok "مبني على آخر $base"
elif git merge-tree --write-tree "$base" HEAD > /dev/null 2>&1; then warn "ورا $base بـ $behind، ومن غير تعارض"
else no "فيه تعارض مع $base" "git rebase $base"; fi

m=$(git rev-list --count --merges "$range")
[ "$m" = 0 ] && ok "$n commits، من غير merge commits" || no "$m merge commits في النص" "git rebase $base"
tmp=$(git log --format='%h %s' "$range" | grep -iE '^[0-9a-f]+ (fixup!|squash!|wip|tmp|test commit|\.+$)')
[ -z "$tmp" ] && ok "رسايل الـ commits مفهومة" || { no "رسايل مؤقتة" "git rebase -i $base"; echo "$tmp" | list; }

ws=$(git diff --check "$base...HEAD")
[ -z "$ws" ] && ok "مفيش مسافات زيادة ولا علامات conflict" || { no "مسافات زيادة أو علامات conflict"; echo "$ws" | grep -v '^[+]' | list; }
lines=$(git diff --numstat "$base...HEAD" | awk '$1 != "-" { s += $1 + $2 } END { print s + 0 }')
files=$(git diff --name-only "$base...HEAD" | wc -l | tr -d ' ')
[ "$lines" -le "$max" ] && ok "الحجم: $lines سطر في $files ملفات" || warn "الحجم: $lines سطر في $files ملفات. فكّر تقسمه"
odd=$(git diff --name-only --diff-filter=A "$base...HEAD" | grep -E '(^|/)(\.env|\.DS_Store|Thumbs\.db|node_modules/|\.vscode/|\.idea/|[^/]*\.log$)')
[ -z "$odd" ] || { no "ملفات من جهازك، مش من المشروع"; echo "$odd" | list; }

mail=$(git log --format=%ae "$range" | sort -u)
case $mail in *.local | *localhost* | *"(none)"*) no "إيميل الـ commits مش حقيقي: $mail" "git config user.email" ;; esac

# المشروع طالب إيه؟
guide=$(git ls-tree -r --name-only "$base" | grep -iE '^(\.github/|docs/)?CONTRIBUTING(\.[a-z]+)?$' | head -n 1)
if [ -n "$guide" ]; then
  warn "اقرا $guide قبل ما تفتح الـ PR"
  if git show "$base:$guide" | grep -qiE 'signed-off-by|sign off|DCO'; then
    s=$(git log --format='%h %(trailers:key=Signed-off-by,valueonly,separator=%x2C)' "$range" | grep -c '^[0-9a-f]* *$')
    [ "$s" = 0 ] && ok "كل commit عليه Signed-off-by" || no "$s commits من غير Signed-off-by، والمشروع طالبه" "git rebase --signoff $base"
  fi
fi
for t in .github/pull_request_template.md .github/PULL_REQUEST_TEMPLATE.md; do
  git cat-file -e "$base:$t" 2> /dev/null && warn "للـ PR قالب: $t" && break; done
echo; [ $bad = 0 ] && echo "جاهز: gh pr create --fill" || echo "صلّح الـ ✗ الأول."
exit $bad
~~~

## الشرح

- **نقطتين ولا تلاتة؟** [[base..HEAD]] مع [[log]]: الـ commits بتاعتك. و [[base...HEAD]] مع [[diff]]: الفرق من نقطة ما اتفرّعت، وده اللي GitHub بيعرضه. لو كتبت اتنين مع [[diff]]، شغل الناس التانية هيبان كأنك مسحته.
- **[[git merge-tree --write-tree]]:** بيجرّب الدمج في الذاكرة ويرجّع رقم: فيه تعارض ولا لأ. مبيلمسش ملفاتك (من Git 2.38).
- **[[git diff --check]]:** المسافات في آخر السطر، وعلامات conflict منسية.
- **[[git show "$base:$guide"]]:** بنقرا [[CONTRIBUTING.md]] من المشروع الأصلي، مش من فرعك.
- **[[%(trailers:key=Signed-off-by,valueonly)]]:** بيطلّع قيمة السطر ده بس من الرسالة.
- **[[!]] و [[✗]]:** الأولى «خد بالك» ومبتوقّفش، والتانية لازم تتصلّح.

[[Signed-off-by]] معناه إنك بتقر إن الكود من حقك تقدّمه (اسمها DCO). بتتكتب بـ [[git commit -s]]، وللي فات [[git rebase --signoff upstream/main]].

**الغلطة الشائعة:** تصلّح [[.env]] بـ commit جديد بيمسحه. الملف لسه في تاريخ الفرع، وأي حد يفتح الـ PR يقدر يقراه. شيله من الـ commit نفسه بـ [[rebase -i]]، ولو كان مرفوع غيّر كلمة السر.` },
        { lvl: 'متوسط', t: R`الملف الكبير ميدخلش التاريخ`, what: R`حد عمل commit لتصميم ٧ ميجا، ومسحه بعدها بدقيقة، والريبو فضل تقيل للأبد. hook يرفض أي ملف فوق حد معين قبل الـ commit، ويقول الحل: LFS ولا [[.gitignore]]. ويفهم حالة «القاعدة موجودة بس الملف اتعمله add قبلها». من درس «submodule و lfs».`, done: R`بيرفض ٧ ميجا، وبيعدّي نفس الملف بعد ما بقى LFS، وبيشتغل مع اسم فيه مسافة، والحد بيتغيّر من [[git config]].`, sol: R`## شكله

~~~text git commit (رقم الخروج 1)
✗ logo final.psd: 7MB (الحد 5MB)
  محتاجه في الريبو؟ git lfs track "*.psd" && git add .gitattributes && git add --renormalize "logo final.psd"
  مش محتاجه؟ git rm --cached "logo final.psd" وحطه في .gitignore
~~~

~~~text عملت track، ونسيت أعيد الـ add
Tracking "*.psd"
✗ logo final.psd: 7MB (الحد 5MB)
  القاعدة موجودة، بس الملف اتعمله add قبلها. عيد: git add --renormalize "logo final.psd"
~~~

~~~text بعد git add --renormalize: git lfs ls-files -s ثم حجم اللي اتخزن في الريبو
975f8e03ed * logo final.psd (7.3 MB)
132
~~~

١٣٢ بايت بدل ٧ ميجا.

## الكود

~~~bash .githooks/pre-commit
#!/bin/sh
# .githooks/pre-commit: ملف كبير ميدخلش التاريخ إلا عن طريق LFS
max_mb=$(git config --type=int --default 5 hooks.maxFileMB)
bad=0
# :file = النسخة اللي في منطقة التحضير، مش اللي على الديسك
git -c core.quotePath=false diff --cached --name-only --diff-filter=ACM > "$(git rev-parse --git-path size-check)"
while IFS= read -r f; do
  size=$(git cat-file -s ":$f" 2> /dev/null) || continue   # submodule
  [ "$size" -gt $((max_mb * 1024 * 1024)) ] || continue
  bad=1
  echo "✗ $f: $((size / 1024 / 1024))MB (الحد $__{max_mb}MB)" >&2
  if [ "$(git check-attr filter -- "$f" | sed 's/.*: //')" = lfs ]; then
    echo "  القاعدة موجودة، بس الملف اتعمله add قبلها. عيد: git add --renormalize \"$f\"" >&2
  else case $f in
    *.*) echo "  محتاجه في الريبو؟ git lfs track \"*.$__{f##*.}\" && git add .gitattributes && git add --renormalize \"$f\"" >&2 ;;
    *) echo "  محتاجه في الريبو؟ git lfs track \"$f\" && git add .gitattributes && git add --renormalize \"$f\"" >&2 ;; esac
    echo "  مش محتاجه؟ git rm --cached \"$f\" وحطه في .gitignore" >&2
  fi
done < "$(git rev-parse --git-path size-check)"
exit $bad
~~~

~~~bash التشغيل
chmod +x .githooks/pre-commit
git config core.hooksPath .githooks
git lfs install --local --force            # مهم بعد hooksPath، اقرا تحت
git config hooks.maxFileMB 10              # اختياري: غيّر الحد
~~~

## الشرح

- **[[git cat-file -s ":$f"]]:** النقطتين يعني «النسخة المتجهزة». الملف اللي LFS ماسكه نسخته المتجهزة مؤشر ١٣٢ بايت، فبيعدّي لوحده من غير أي استثناء. لو قسنا الملف اللي على الديسك كنا هنرفضه.
- **[[core.quotePath=false]] و [[IFS= read -r]]:** عشان أسامي بمسافات أو عربي.
- **[[while]] بتقرا من ملف مش من pipe:** عشان [[bad=1]] متضيعش في shell فرعي.
- **[[check-attr filter]]:** بيفرّق بين «مفيش قاعدة» و «القاعدة جت بعد الـ add»، وكل واحدة ليها حل.

**الفخ اللي محدش بيقوله:** LFS نفسه محتاج hook اسمه [[pre-push]] عشان يرفع الملفات. لما تغيّر [[core.hooksPath]]، Git بيبطّل يبص في [[.git/hooks]]، فالملفات الكبيرة متترفعش والمؤشرات تترفع لوحدها. عشان كده [[git lfs install]] بعدها:

~~~text git lfs install --local --force ثم ls .githooks
Updated Git hooks.
Git LFS initialized.
post-checkout
post-commit
post-merge
pre-commit
pre-push
~~~

**الحد ده مش حماية كاملة:** أي حد يقدر يكتب [[--no-verify]]. الحماية الحقيقية على السيرفر، و GitHub بيرفض فوق ١٠٠ ميجا.` },
        { lvl: 'كبير', t: R`[[closed-by.mjs]]: النسخة دي قفلت أنهي Issues؟`, what: R`قبل كل إصدار حد بيسأل: إيه اللي اتحل؟ أداة Node من غير مكتبات بتقرا رسايل الـ commits بين نسختين، وتفهم كلمات القفل زي GitHub، وتطلّع تقرير Markdown: اتقفل، واتذكر بس، واللي من غير Issue. ومعاها [[--check]] للـ CI. من درس «Closes #12».`, done: R`الـ ١١ اختبار ناجحين، و [[Closes #12, #15]] بيقفل الأولى بس، و [[prefix #12]] مش قفل، واللي جوه كود متجاهل، ونطاق غلط بيرجّع ٢.`, ext: R`زوّد [[--prs]] يقرا وصف الـ PRs بـ [[gh pr list --state merged --json body]]، لأن في مشاريع كتير كلمة القفل هناك مش في الـ commit.`, sol: R`## شكله

~~~text node closed-by.mjs
## v1.0.0..HEAD

### اتقفل: 3

- #7 (411a79a)
- #12 (b4f0fb2)
- sara/theme#3 (411a79a)

### اتذكر من غير كلمة قفل: 1

- #15 (53539f0)

### من غير Issue: 1

- c2635b3 chore: bump node
~~~

~~~text node closed-by.mjs --check (السطر الأخير، ورقم الخروج 1)
✗ 1 commits من غير Issue
~~~

~~~text node --test
✔ الكلمات التسعة كلها (5.0774ms)
✔ حروف كبيرة ونقطتين (0.5095ms)
✔ كلمة مش في القايمة أو من غير # (0.4397ms)
✔ الكلمة لازم قبل كل رقم (0.4439ms)
✔ ريبو تاني، ورابط كامل (0.406ms)
✔ رابط لنفس الريبو بيتكتب قصير (0.2945ms)
✔ prefix مش كلمة (0.3476ms)
✔ اللي جوه كود متجاهل (0.2983ms)
✔ لون CSS مش Issue (0.4246ms)
✔ اتذكر في commit واتقفل في تاني (0.8548ms)
✔ التقرير الفاضي (0.6147ms)
ℹ tests 11
ℹ pass 11
ℹ fail 0
~~~

## الملفات

| الملف | شغلته |
|---|---|
| [[closed-by.mjs]] | القراءة والتجميع والتقرير، و [[main]] بتشتغل بس لو شغّلته مباشرة |
| [[closed-by.test.mjs]] | اختبارات على نصوص، من غير Git ولا نت |

## الكود

~~~js closed-by.mjs
#!/usr/bin/env node
// node closed-by.mjs [FROM..TO] [--repo OWNER/REPO] [--titles] [--json] [--check]
// أنهي Issues اتقفلت في النسخة دي؟ بيقرا رسايل الـ commits بنفس كلمات GitHub
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const REF = String.raw$__bt(?:https://github\.com/([\w.-]+/[\w.-]+)/(?:issues|pull)/(\d+)|([\w.-]+/[\w.-]+)?#(\d+))(?!\w)$__bt;
const CLOSE = new RegExp(String.raw$__bt(?<![\w-])(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?):?\s+$__bt + REF, 'gi');
const ANY = new RegExp(String.raw$__bt(?<![\w/&])$__bt + REF, 'gi');

// بيرجّع { closes: ['#12', 'other/repo#3'], mentions: ['#7'] }
export function refs(text, repo = '') {
  const clean = text.replace(/$__bt$__bt$__bt[\s\S]*?$__bt$__bt$__bt/g, '').replace(/$__bt[^$__bt\n]*$__bt/g, '');   // اللي جوه كود مثال، مش طلب
  const name = m => { const r = m[1] || m[3] || '', n = m[2] || m[4]; return (r && r.toLowerCase() !== repo.toLowerCase() ? r : '') + '#' + n; };
  const closes = [...new Set([...clean.matchAll(CLOSE)].map(name))];
  const mentions = [...new Set([...clean.matchAll(ANY)].map(name))].filter(x => !closes.includes(x));
  return { closes, mentions };
}

// commits = [{ hash, subject, body }]
export function collect(commits, repo) {
  const closed = new Map(), mentioned = new Map(), none = [];
  const put = (map, key, c) => map.set(key, [...(map.get(key) || []), c.hash]);
  for (const c of commits) {
    const r = refs(c.subject + '\n' + c.body, repo);
    r.closes.forEach(k => put(closed, k, c)); r.mentions.forEach(k => put(mentioned, k, c));
    if (!r.closes.length && !r.mentions.length) none.push(c);
  }
  for (const k of closed.keys()) mentioned.delete(k);
  const num = k => Number(k.split('#')[1]), sort = m => [...m].sort(([a], [b]) => a.includes('/') - b.includes('/') || num(a) - num(b));
  return { closed: sort(closed), mentioned: sort(mentioned), none };
}

export function markdown(range, r, title = () => '') {
  const row = ([k, hashes]) => $__bt- $__{k}$__{title(k) ? ' ' + title(k) : ''} ($__{hashes.join(', ')})$__bt;
  const out = [$__bt## $__{range}$__bt, ''];
  out.push($__bt### اتقفل: $__{r.closed.length}$__bt, '', ...(r.closed.length ? r.closed.map(row) : ['مفيش.']), '');
  if (r.mentioned.length) out.push($__bt### اتذكر من غير كلمة قفل: $__{r.mentioned.length}$__bt, '', ...r.mentioned.map(row), '');
  if (r.none.length) out.push($__bt### من غير Issue: $__{r.none.length}$__bt, '', ...r.none.map(c => $__bt- $__{c.hash} $__{c.subject}$__bt), '');
  return out.join('\n');
}

const git = (...a) => execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 26 }).trim();
function main() {
  const { values: o, positionals } = parseArgs({ allowPositionals: true, options: { repo: { type: 'string', default: '' }, titles: { type: 'boolean' }, json: { type: 'boolean' }, check: { type: 'boolean' } } });
  let range = positionals[0];
  if (!range) { try { range = git('describe', '--tags', '--abbrev=0') + '..HEAD'; } catch { range = 'HEAD'; } }
  const raw = git('log', '--no-merges', '--format=%h%x1f%s%x1f%b%x1e', range, '--');
  const commits = raw.split('\x1e').map(s => s.trim()).filter(Boolean).map(s => { const [hash, subject, body = ''] = s.split('\x1f'); return { hash, subject, body }; });
  const r = collect(commits, o.repo), titles = new Map();
  if (o.titles) for (const [k] of [...r.closed, ...r.mentioned]) {
    const [repo, n] = k.split('#');
    try { titles.set(k, execFileSync('gh', ['issue', 'view', n, ...(repo || o.repo ? ['-R', repo || o.repo] : []), '--json', 'title', '--jq', '.title'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()); }
    catch { /* من غير عنوان أحسن من إن التقرير يقع */ }
  }
  console.log(o.json ? JSON.stringify(r, null, 2) : markdown(range, r, k => titles.get(k) || ''));
  if (o.check && r.none.length) { console.error($__bt✗ $__{r.none.length} commits من غير Issue$__bt); process.exitCode = 1; }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(); } catch (e) { console.error('✗ ' + (e.stderr?.toString().trim().split('\n')[0] || e.message)); process.exitCode = 2; }
}
~~~

~~~js closed-by.test.mjs
// node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { refs, collect, markdown } from './closed-by.mjs';

const closes = (t, repo) => refs(t, repo).closes, mentions = t => refs(t).mentions;
test('الكلمات التسعة كلها', () => {
  for (const w of ['close', 'closes', 'closed', 'fix', 'fixes', 'fixed', 'resolve', 'resolves', 'resolved']) assert.deepEqual(closes($__bt$__{w} #12$__bt), ['#12'], w);
});
test('حروف كبيرة ونقطتين', () => { assert.deepEqual(closes('Fixes: #12'), ['#12']); assert.deepEqual(closes('CLOSES #12'), ['#12']); });
test('كلمة مش في القايمة أو من غير #', () => { assert.deepEqual(closes('Solves #12'), []); assert.deepEqual(closes('Closes 12'), []); assert.deepEqual(mentions('Solves #12'), ['#12']); });
test('الكلمة لازم قبل كل رقم', () => { assert.deepEqual(refs('Closes #12, #15'), { closes: ['#12'], mentions: ['#15'] }); assert.deepEqual(closes('Closes #12, closes #15'), ['#12', '#15']); });
test('ريبو تاني، ورابط كامل', () => { assert.deepEqual(closes('fixes sara/theme#3'), ['sara/theme#3']); assert.deepEqual(closes('Closes https://github.com/sara/theme/issues/3'), ['sara/theme#3']); });
test('رابط لنفس الريبو بيتكتب قصير', () => assert.deepEqual(closes('fixes Ali/Shop#3', 'ali/shop'), ['#3']));
test('prefix مش كلمة', () => { assert.deepEqual(closes('hotfix #12'), []); assert.deepEqual(closes('bug-fix #12'), []); });
test('اللي جوه كود متجاهل', () => assert.deepEqual(refs('write $__btCloses #12$__bt in the body'), { closes: [], mentions: [] }));
test('لون CSS مش Issue', () => assert.deepEqual(refs('color: #123abc'), { closes: [], mentions: [] }));
test('اتذكر في commit واتقفل في تاني', () => {
  const r = collect([{ hash: 'a1', subject: 'part of #9', body: '' }, { hash: 'b2', subject: 'done', body: 'Closes #9' }, { hash: 'c3', subject: 'typo', body: '' }]);
  assert.deepEqual(r.closed, [['#9', ['b2']]]); assert.deepEqual(r.mentioned, []); assert.equal(r.none.length, 1);
});
test('التقرير الفاضي', () => assert.match(markdown('v1..v2', collect([])), /اتقفل: 0\n\nمفيش/));
~~~

~~~bash الاستخدام
node closed-by.mjs                          # من آخر tag لحد دلوقتي
node closed-by.mjs v1.0.0..v1.1.0 --repo ahmed/shop
node closed-by.mjs --titles                 # يجيب العناوين بـ gh
node closed-by.mjs --check                  # للـ CI: يفشل لو commit من غير Issue
~~~

## الشرح

- **[[(?<![\w-])]] قبل الكلمة:** «مش قبلها حرف». من غيرها [[prefix #12]] فيها [[fix #12]] وكانت هتتحسب قفل.
- **[[(?!\w)]] بعد الرقم:** عشان لون زي [[#12ab34]] ميبقاش Issue 12.
- **بنشيل الكود الأول:** رسالة بتشرح «اكتب Closes #12» جوه علامات كود مش طلب قفل.
- **[[Map]] مش object:** بيحافظ على ترتيب الإضافة والمفتاح نص زي ما هو، ولكل Issue قايمة commits.
- **لو اتذكر في commit واتقفل في تاني:** بيتعد «اتقفل» بس.
- **[[%x1f]] و [[%x1e]]:** حرفين مخفيين فاصلين بين الخانات وبين الـ commits. رسايل الناس فيها سطور و [[|]] وأي حاجة، لكن مش دول.
- **[[execFileSync('git', [...])]]:** معاملات في array من غير shell، فاسم فرع غريب ميتنفذش كأمر.
- **[[--titles]] بتفشل بهدوء:** العنوان تحسين. لو [[gh]] مش متسجّل، التقرير يطلع من غيره.
- **٠ و ١ و ٢:** تمام، والفحص فشل، والأداة نفسها معرفتش تشتغل.

[[--titles]] اتكتبت حسب docs بتاعة [[gh issue view --json]]، وباقي الأداة اتشغّل على ويندوز وأوبونتو.

**الغلطة الشائعة:** تعتبر التقرير ده هو الحقيقة. هو بيقول إيه اللي **مكتوب** في الرسايل. لو الـ PR اتدمج في فرع غير الـ default، الـ Issue لسه مفتوح على الموقع.` },
        { lvl: 'فكرة', t: R`[[theme-bump.sh]]: حدّث الـ submodule لآخر نسخة، ومعاه السبب`, what: R`تحديث submodule بيبان في الـ PR سطرين فيهم هاش، ومحدش عارف إيه اللي اتغيّر. فكّر في سكربت: يلاقي آخر tag نهائي، ويعمل فرع، ويشغّل الاختبار، ويكتب رسالة فيها قايمة التغييرات. إزاي تقارن [[v1.9.0]] بـ [[v1.10.0]]؟ ويعمل إيه لو الاختبار وقع؟`, done: R`بيختار [[v1.10.0]] مش [[v1.9.0]] ولا نسخة beta، ولو الاختبار وقع بيرجّع كل حاجة زي ما كانت، وتشغيله مرتين مبيعملش فرعين.`, ext: R`شغّله من GitHub Actions كل أسبوع على كل الـ submodules، وافتح PR لكل واحد. (Dependabot بيدعم [[gitsubmodule]]، قارن بينهم.)`, sol: R`## شكله

~~~text sh theme-bump.sh themes/theme COMMAND
Bump theme from v1.9.0 to v1.10.0

- feat: dark colors
- fix: button contrast

✓ على الفرع bump/theme-v1.10.0. ارفعه: git push -u origin bump/theme-v1.10.0 && gh pr create --fill --head bump/theme-v1.10.0
~~~

~~~text git status -sb ، ثم آخر ٣ commits، ثم git submodule status: فرعك زي ما هو
## main...origin/main [ahead 1]
601e44e Bump theme from v1.9.0 to v1.10.0
9902589 add theme
493734d init
 724b8bc7da33a895ae2aa643ff10314352ecec55 themes/theme (v1.9.0)
~~~

~~~text الاختبار وقع، وكل حاجة رجعت
✗ الاختبار وقع مع v1.10.0: grep -q old themes/theme/theme.css
## main...origin/main [ahead 1]
* main
~~~

## الكود

~~~bash theme-bump.sh
#!/bin/sh
# sh theme-bump.sh SUBMODULE [TEST COMMAND...]: حدّث submodule لآخر tag، على فرع لوحده، ومعاه التغييرات
set -eu
[ $# -ge 1 ] || { echo "الاستخدام: sh theme-bump.sh SUBMODULE [TEST COMMAND...]" >&2; exit 2; }
sub=$__{1%/}; shift
cd "$(git rev-parse --show-toplevel)"
[ "$(git ls-tree HEAD -- "$sub" | cut -c1-6)" = 160000 ] || { echo "✗ $sub مش submodule" >&2; exit 2; }
[ -z "$(git status --porcelain)" ] || { echo "✗ عندك تعديلات من غير commit" >&2; exit 1; }
git submodule --quiet update --init "$sub"
git -C "$sub" fetch -q --tags

old=$(git rev-parse "HEAD:$sub"); from=$(git -C "$sub" describe --tags --always "$old")
# نسخ نهائية بس: v2.0-beta متتاخدش
to=$(git -C "$sub" tag --sort=-v:refname | grep -E '^v?[0-9]+(\.[0-9]+)*$' | head -n 1)
[ -n "$to" ] || { echo "✗ مفيش tags في $sub" >&2; exit 1; }
new=$(git -C "$sub" rev-parse "$to^{commit}")
if git -C "$sub" merge-base --is-ancestor "$new" "$old"; then echo "- $sub على $from، ومفيش أحدث"; exit 0; fi

name=$(basename "$sub"); branch=bump/$name-$to; start=$(git symbolic-ref --short HEAD)
git rev-parse -q --verify "refs/heads/$branch" > /dev/null && { echo "- الفرع $branch موجود من قبل"; exit 0; }
back() { git switch -q "$start"; git submodule --quiet update "$sub"; }
git switch -q -c "$branch"
git -C "$sub" checkout -q "$to"
if [ $# -gt 0 ] && ! "$@" > /dev/null 2>&1; then
  echo "✗ الاختبار وقع مع $to: $*" >&2
  git -C "$sub" checkout -q "$old"; back; git branch -q -D "$branch"; exit 1
fi
git add "$sub"
git commit -q -m "Bump $name from $from to $to" -m "$(git -C "$sub" log --no-merges --format='- %s' "$old..$new")"
git log -1 --format='%s%n%n%b'
back
echo "✓ على الفرع $branch. ارفعه: git push -u origin $branch && gh pr create --fill --head $branch"
~~~

## الشرح

- **[[--sort=-v:refname]]:** ترتيب أرقام نسخ. الترتيب الأبجدي بيقول [[v1.9.0]] أكبر من [[v1.10.0]] لأن ٩ أكبر من ١.
- **[[grep -E '^v?[0-9]+(\.[0-9]+)*$']]:** نسخ نهائية بس، فـ [[v2.0.0-beta]] بره.
- **[[160000]]:** النوع اللي Git بيكتبه للـ submodule في [[ls-tree]]. بنتأكد إن المسار submodule فعلًا.
- **[[log "$old..$new"]] جوه الـ submodule:** دي قايمة التغييرات، وبتبقى جسم الرسالة، فاللي بيراجع يعرف بيوافق على إيه.
- **[[back]]:** بترجّع الفرع **والـ submodule**. [[git switch]] لوحده بيسيب فولدر الـ submodule على النسخة الجديدة، وده السبب رقم واحد للـ commits الغلط هنا.

**الغلطة الشائعة:** [[git submodule update --remote]]. بيروح لآخر commit على الفرع، مش آخر نسخة معلنة، ممكن يبقى شغل نص مخلّص.` },
      ],
      items: [
        {
          cmd: "fork و upstream",
          title: "اعمل PR لمشروع مش بتاعك",
          desc: R`مش هتقدر تعمل push على repo مش بتاعك. فبتعمل fork: نسخة من الـ repo على حسابك، تعمل فيها push براحتك، وتفتح منها PR للمشروع الأصلي.

عندك remote اتنين: [[origin]] الـ fork بتاعك (بتعمل push عليه)، و [[upstream]] المشروع الأصلي (بتعمل منه fetch بس). وكل مساهمة بتبدأ branch جديدة من [[upstream/main]] مش من main بتاعك.`,
          example: R`gh repo fork OWNER/REPO --clone
cd REPO
git remote -v
# لو عملت clone للـ fork بإيدك من غير gh:
git remote add upstream https://github.com/OWNER/REPO.git
git fetch upstream
git switch -c fix/typo-readme upstream/main
git commit -am "docs: fix typo in README"
git push -u origin fix/typo-readme
gh pr create --repo OWNER/REPO --fill
git switch main
git merge --ff-only upstream/main
git push origin main`,
          try: R`اعمل fork لأي repo مفتوح صغير (أو repo تجربة من حساب تاني)، وضيف upstream، واعمل branch من [[upstream/main]] وارفعها على الـ fork. متفتحش PR لو التعديل مش حقيقي.`,
          deep: {
            why: "المساهمة في مشاريع مفتوحة من أحسن حاجات الـ portfolio: كود بتاعك اتراجع واتقبل في مشروع ناس بتستخدمه، وده بيتشاف على GitHub. والطريقة الوحيدة تبعت كود لمشروع مش بتاعك هي fork و PR.",
            how: R`[[gh repo fork --clone]] بيعمل الـ fork على حسابك وينزّله، ويظبط الـ remotes لوحده: [[origin]] للـ fork و [[upstream]] للأصلي. ولو عملت clone للـ fork بإيدك، هتلاقي origin بس، وتضيف upstream بـ [[git remote add]].

الـ fork نسخة اتاخدت في لحظة، ومش بتتحدّث لوحدها. المشروع الأصلي بيتقدم كل يوم، فقبل أي شغل: [[git fetch upstream]]، وتعمل الـ branch من [[upstream/main]] مباشرة. كده الـ PR بيبدأ من آخر نسخة، حتى لو main بتاعك قديم.

تحديث main بتاع الـ fork: [[git merge --ff-only upstream/main]] وبعدين push لـ origin. [[--ff-only]] بيرفض لو main بتاعك فيه commits مش في الأصلي، ودي علامة إنك اشتغلت على main بالغلط. وفيه زرار «Sync fork» على صفحة الـ fork في GitHub، و [[gh repo sync]] بيعمل نفس الحاجة من الترمنال.

[[gh pr create --repo OWNER/REPO]] بيفتح الـ PR على المشروع الأصلي. ولما المشرف يطلب تعديلات، تعمل commit و push على نفس الـ branch، والـ PR بيتحدّث لوحده.`,
            when: R`أي مساهمة في مشروع مش بتاعك. قبلها اقرا [[CONTRIBUTING.md]] لو موجود، ودوّر على Issues عليها label زي «good first issue»، واكتب تعليق إنك هتشتغل عليها قبل ما تبدأ.`,
            mistakes: R`تشتغل على main بتاع الـ fork، فكل PR جديد ياخد commits الـ PR اللي قبله، ومتعرفش تحدّث main من غير conflicts. branch لكل PR، ومن [[upstream/main]]. وتفتح PR ضخم من غير ما تسأل الأول في Issue، فيترفض لأن المشروع مش عايز الميزة دي أصلًا. وفي الانترفيو: «فرق fork عن branch؟» الـ branch جوه نفس الـ repo ومحتاج صلاحية push عليه، والـ fork repo كامل على حسابك مش محتاج أي صلاحية على الأصلي.`
          },
          teach: R`## الأول: ٣ نسخ من نفس المشروع

| النسخة | فين | اسمها عندك | تقدر تعمل push؟ |
|---|---|---|---|
| المشروع الأصلي | GitHub، حساب [[OWNER]] | [[upstream]] | لأ |
| الـ fork | GitHub، حسابك انت | [[origin]] | آه |
| النسخة اللي بتشتغل فيها | جهازك | — | — |

الكود بيمشي في دايرة: تجيب من [[upstream]]، وتشتغل عندك، وترفع على [[origin]]، وتفتح PR من الـ fork للأصلي. [[upstream]] و [[origin]] مجرد أسامي متعارف عليها للـ remotes، زي ما شفت في درس git remote.

> سطور [[git]] اتشغّلت فعلًا على ويندوز (Git 2.56) بـ ٣ repos على الجهاز: [[upstream.git]] يلعب دور المشروع الأصلي، و [[fork.git]] نسخة منه تلعب دور الـ fork، ويوزر تاني بيرفع على الأصلي عشان يتقدم عن الـ fork. سطور [[gh]] محتاجة حساب GitHub، فكلامها من docs بتوع [[gh]] ([[gh repo fork --help]]).

---

## ١. [[gh repo fork OWNER/REPO --clone]] و [[cd REPO]]

[[repo fork]] بيعمل الـ fork على حسابك في GitHub، و [[--clone]] بينزّله على جهازك كمان. وحسب الـ docs بيظبط الـ remotes لوحده: الـ fork بتاعك اسمه [[origin]]، والأصلي اسمه [[upstream]]. وبعدين [[cd REPO]] تدخل الفولدر.

## ٢. [[git remote -v]]

دي أهم خطوة تتأكد منها. لو عملت clone للـ fork بإيدك (من غير [[gh]])، هتلاقي origin بس:

~~~text git remote -v بعد clone عادي للـ fork
origin	.../fork.git (fetch)
origin	.../fork.git (push)
~~~

## ٣. [[git remote add upstream https://github.com/OWNER/REPO.git]]

سجّل الأصلي باسم [[upstream]]. وبعدها:

~~~text git remote -v
origin	.../fork.git (fetch)
origin	.../fork.git (push)
upstream	../upstream.git (fetch)
upstream	../upstream.git (push)
~~~

٤ سطور: كل remote ليه عنوان جلب ورفع. وده نفس الشكل اللي [[gh repo fork --clone]] بيسيبه.

---

## ٤. [[git fetch upstream]]

الـ fork صورة اتاخدت في لحظة. الأصلي اتقدم بعدها بـ commit ([[owner: more docs]]). [[fetch]] بيجيب الجديد من غير ما يلمس ملفاتك:

~~~text الناتج
From ../upstream
 * [new branch]      main       -> upstream/main
~~~

[[upstream/main]] نسخة Git من main بتاعة الأصلي. ودلوقتي main بتاعك (من الـ fork) لسه قديم، و [[upstream/main]] أحدث منه بـ commit.

## ٥. [[git switch -c fix/typo-readme upstream/main]]

| الحتة | معناها |
|---|---|
| [[-c fix/typo-readme]] | اعمل branch جديدة بالاسم ده |
| [[upstream/main]] | وابدأها من **هنا**، مش من مكانك الحالي |

~~~text الناتج
Switched to a new branch 'fix/typo-readme'
branch 'fix/typo-readme' set up to track 'upstream/main'.
~~~

[[git branch -vv]] ([[-vv]] = تفاصيل أكتر، ومعاها الـ branch المتابَعة) بيوري الفرق:

~~~text git branch -vv
* fix/typo-readme 6dae08b [upstream/main] owner: more docs
  main            4db8f9d [origin/main] init
~~~

الـ branch الجديدة بدأت من [[6dae08b]] (آخر الأصلي)، مش من [[4db8f9d]] (main القديم بتاعك). كده الـ PR هيبدأ من آخر نسخة.

## ٦. [[git commit -am "docs: fix typo in README"]]

صلّحت الكلمة في [[README]]. [[-a]] بيعمل add للملفات المتابعة اللي اتعدّلت، و [[-m]] الرسالة. و [[docs:]] في أول الرسالة عادة متعارف عليها (Conventional Commits): نوع التعديل وبعدين وصفه.

~~~text الناتج
[fix/typo-readme c98536d] docs: fix typo in README
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

## ٧. [[git push -u origin fix/typo-readme]]

ارفع على **الـ fork** ([[origin]])، لأنك مش مسموحلك ترفع على الأصلي:

~~~text الناتج
To .../fork.git
 * [new branch]      fix/typo-readme -> fix/typo-readme
branch 'fix/typo-readme' set up to track 'origin/fix/typo-readme'.
~~~

[[-u]] غيّر المتابعة من [[upstream/main]] لـ [[origin/fix/typo-readme]]، فـ [[git push]] الجاية تروح للـ fork.

## ٨. [[gh pr create --repo OWNER/REPO --fill]]

[[--repo OWNER/REPO]] (أو [[-R]]) يعني «افتح الـ PR على المشروع ده»، يعني الأصلي. والـ branch اللي هتتطلب هي اللي انت عليها. [[--fill]] العنوان والوصف من الـ commits.

---

## ٩. تحديث main بتاع الـ fork (السطور الأخيرة)

### [[git switch main]] و [[git merge --ff-only upstream/main]]

[[--ff-only]]: اعمل الدمج **بس** لو هو fast-forward (main يتحرك لقدام من غير merge commit):

~~~text الناتج
Updating 4db8f9d..6dae08b
Fast-forward
 README | 1 +
 1 file changed, 1 insertion(+)
~~~

### [[git push origin main]]

~~~text الناتج
To .../fork.git
   4db8f9d..6dae08b  main -> main
~~~

كده الـ fork على GitHub بقى زي الأصلي.

### ليه [[--ff-only]]؟

جرّبت أعمل commit على main بالغلط، والأصلي اتقدم هو كمان:

~~~text git merge --ff-only upstream/main
hint: Diverging branches can't be fast-forwarded, you need to either:
...
fatal: Not possible to fast-forward, aborting.
~~~

Git رفض ومعملش حاجة. ده إنذار: انت اشتغلت على main، والمفروض الشغل يبقى في branch لوحدها. من غير [[--ff-only]] كان هيعمل merge commit ساكت ويلخبط main بتاعك.

---

## الخلاصة

| عايز | الأمر |
|---|---|
| fork وتنزيل | [[gh repo fork OWNER/REPO --clone]] |
| تضيف الأصلي | [[git remote add upstream URL]] |
| تجيب آخر الأصلي | [[git fetch upstream]] |
| branch لكل PR | [[git switch -c NAME upstream/main]] |
| ترفع | [[git push -u origin NAME]] |
| تفتح PR على الأصلي | [[gh pr create --repo OWNER/REPO --fill]] |
| تحدّث main بتاع الـ fork | [[git merge --ff-only upstream/main]] ثم [[git push origin main]] |`,
          lines: [
            "اعمل fork على حسابك ونزّله، و gh يظبط origin و upstream لوحده.",
            "ادخل الفولدر اللي الـ clone عمله، لأن كل اللي جاي بيشتغل من جوه الريبو.",
            "اتأكد: origin هو الـ fork بتاعك، و upstream هو الأصلي.",
            "لو مفيش upstream: ضيف المشروع الأصلي باسم upstream.",
            "نزّل آخر حاجة في المشروع الأصلي.",
            "اعمل branch للتعديل من آخر نسخة في الأصلي مش من main بتاعك.",
            "سجّل التعديل في commit واحد برسالة واضحة. [[-a]] بياخد الملفات المتابعة بس، مش الجديدة.",
            "ارفع الـ branch على الـ fork بتاعك (origin).",
            "افتح PR على المشروع الأصلي.",
            "بعدين، عشان تحدّث main بتاع الـ fork: ارجع لـ main.",
            "خده لقدام لآخر upstream، ويرفض لو main بتاعك فيه شغل مش في الأصلي.",
            "وارفعه على الـ fork."
          ],
          sol: R`[[git remote -v]] المفروض يطلّع ٤ سطور: [[origin]] بعنوان الـ fork بتاعك (fetch و push)، و [[upstream]] بعنوان المشروع الأصلي.

وبعد [[git switch -c fix/typo-readme upstream/main]]، [[git branch -vv]] بيوري الـ branch بتتبع [[upstream/main]]. ده طبيعي، و [[git push -u origin fix/typo-readme]] بيغيّر التتبع للـ fork.

وبعد الـ push، GitHub بيطبع رابط «Create a pull request» وصفحة الـ fork بتعرض زرار «Compare & pull request» بيشاور على الـ repo الأصلي.

الغلط الشائع: الـ push يترفض بـ 403. يبقى origin لسه بيشاور على الأصلي (عملت clone للأصلي مش للـ fork). صلّحه بـ [[git remote set-url origin]] بعنوان الـ fork.`,
          ref: [
            { t: "GitHub Docs: Fork a repository", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo" },
            { t: "GitHub Docs: Syncing a fork", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork" },
            { t: "GitHub CLI: gh repo fork", url: "https://cli.github.com/manual/gh_repo_fork" },
            { t: "git docs: git-remote (set-url --push)", url: "https://git-scm.com/docs/git-remote" },
          ],
          pre: ["git/git remote / push / pull", "git/gh pr"],
          practice: [
            { lvl: 'سريع', t: R`عندك [[origin]] (الـ fork) و [[upstream]] (الأصلي). قول كل واحدة من دول بتروح لأنهي remote، واكتب الأمر:

1. تجيب آخر شغل المشروع.
2. ترفع فرعك.
3. ترفع تعديل المشرف طلبه في الـ PR.
4. تحدّث main على الـ fork.
5. تبدأ فرع جديد.
6. تمسح فرع اتدمج خلاص.`, done: R`الست أوامر، ولقيت إن [[upstream]] مبتاخدش منك push ولا مرة.`, sol: R`1. [[git fetch upstream]]
2. [[git push -u origin fix/typo]]
3. [[git push]]، على نفس الفرع. الـ PR بيتحدّث لوحده.
4. [[git push origin main]] بعد [[git merge --ff-only upstream/main]].
5. [[git switch -c feat/icon upstream/main]]
6. [[git push origin --delete fix/typo]] ثم [[git branch -d fix/typo]].

**القاعدة:** القراية من [[upstream]]، والكتابة على [[origin]]. الحتة الوحيدة اللي شغلك بيوصل بيها للأصلي هي الـ PR، والمشرف هو اللي بيدمج.

الغلطة الشائعة في رقم ٥: [[git switch -c feat/icon]] من غير [[upstream/main]]. الفرع هيبدأ من المكان اللي انت واقف فيه، وممكن يكون فرع مساهمة تانية.` },
            { lvl: 'تطبيق', t: R`في لاب الوحدة، اعمل الدورة كاملة: خلّي المشروع الأصلي يتقدم commit من [[owner]]، وصلّح كلمة غلط من [[me]] على فرع مبني على آخر الأصلي، وارفعه على الـ fork. وقبلها اقفل الباب: اعمل حاجة تخلّي [[git push upstream]] يفشل **على جهازك** حتى لو عندك صلاحية.`, done: R`الأصلي مرفوض في سطر الـ push، والـ fork فيه الفرع، و [[git log upstream/main..HEAD]] بيطبع commit واحد بالظبط.`, sol: R`~~~bash
git remote set-url --push upstream no_push
git remote -v
~~~

~~~text الناتج
origin	~/lab/fork.git (fetch)
origin	~/lab/fork.git (push)
upstream	../upstream.git (fetch)
upstream	no_push (push)
~~~

كل remote ليه عنوانين: جلب ورفع. غيّرنا الرفع بس لكلمة مالهاش معنى.

~~~text git fetch upstream ثم git switch -c fix/typo upstream/main ثم git log --oneline -2
Switched to a new branch 'fix/typo'
branch 'fix/typo' set up to track 'upstream/main'.
c2e0038 docs: usage
8da9160 init
~~~

~~~text git commit ثم git push -u origin fix/typo ثم git push upstream fix/typo
To ~/lab/fork.git
 * [new branch]      fix/typo -> fix/typo
branch 'fix/typo' set up to track 'origin/fix/typo'.
fatal: 'no_push' does not appear to be a git repository
fatal: Could not read from remote repository.

Please make sure you have the correct access rights
and the repository exists.
~~~

~~~text اللي هيبان في الـ PR: git log --oneline upstream/main..HEAD ثم git diff --stat upstream/main...HEAD
30892a5 docs: fix typo in README
 README.md | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

**ليه تقفل الباب؟** في فريقك الخاص ممكن يكون عندك صلاحية على الأصلي، و [[git push upstream]] بالغلط هينجح ويدخل main من غير مراجعة.

على GitHub الحقيقي [[gh]] بيعمل أول نص لوحده. ده من [[gh]] 2.103 على سيرفر تدريب بيقلّد GitHub:

~~~text gh repo fork ahmed/shop --clone
http://github.localhost/sara/shop
Cloning into 'shop'...
From http://github.localhost/ahmed/shop
 * [new branch]      main       -> upstream/main
~~~

~~~text git remote -v
origin	http://github.localhost/sara/shop.git (fetch)
origin	http://github.localhost/sara/shop.git (push)
upstream	http://github.localhost/ahmed/shop.git (fetch)
upstream	http://github.localhost/ahmed/shop.git (push)
~~~` },
            { lvl: 'تطبيق', t: R`اعمل المصيبة وصلّحها: اعمل commitين على [[main]] بتاعتك مباشرة، وبعدين خلّي الأصلي يتقدم. [[git merge --ff-only upstream/main]] هيرفض. انقل شغلك لفرع [[feat/coupons]] مبني على آخر الأصلي، ورجّع main زي الأصلي، من غير cherry-pick ومن غير ما تكتب حاجة تاني.`, done: R`[[git log --oneline upstream/main..main]] فاضي، والـ commitين على [[feat/coupons]] فوق آخر الأصلي.`, sol: R`~~~text الرفض، واللي على main ومش في الأصلي
fatal: Not possible to fast-forward, aborting.
01345a3 feat: coupon tests
bf62e2a feat: coupons
~~~

~~~bash
git switch -c feat/coupons          # اسم تاني لنفس المكان: الشغل بقى في أمان
git rebase upstream/main            # انقله فوق آخر الأصلي
git branch -f main upstream/main    # حرّك main، وانت مش واقف عليها
~~~

~~~text والشكل بعدها: git log --oneline --graph --all
branch 'main' set up to track 'upstream/main'.
* 35cbb54 feat: coupon tests
* 17d2296 feat: coupons
| * 30892a5 docs: fix typo in README
|/
* c2e0038 docs: usage
* 8da9160 init
~~~

- **الفرع مجرد اسم بيشاور على commit.** عشان كده «نقل» الشغل هو إنك تسمّي مكانه، وبعدين تحرّك الاسم القديم.
- **الترتيب مهم:** الفرع الأول. لو بدأت بـ [[git reset --hard upstream/main]]، الـ commitين يبقوا من غير اسم، وترجّعهم من [[git reflog]].
- [[git branch -f]] بيرفض لو واقف على نفس الفرع، وده أمان.
- لو كنت رفعت main الغلط على الـ fork: [[git push --force-with-lease origin main]]. مقبول لأن الـ fork بتاعك.` },
            { lvl: 'تطبيق', t: R`بعد [[fix/typo]] كملت على طول وعملت [[fix/icon]] منه. الـ PR التاني فيه commitين وملفين، وواحد منهم مالوش دعوة. شوف ده بعينك بأمرين، وبعدين خلّي [[fix/icon]] فيه تعديله بس، بأمر واحد.`, done: R`[[git log --oneline upstream/main..HEAD]] كان بيطبع سطرين، وبقى بيطبع [[fix: icon]] بس.`, sol: R`~~~text git log --oneline upstream/main..HEAD ثم git diff --stat upstream/main...HEAD
332f88d fix: icon
30892a5 docs: fix typo in README
 README.md | 2 +-
 icon.svg  | 1 +
 2 files changed, 2 insertions(+), 1 deletion(-)
~~~

~~~bash
git rebase --onto upstream/main fix/typo fix/icon
~~~

~~~text وبعدها git log --oneline upstream/main..HEAD
Successfully rebased and updated refs/heads/fix/icon.
b30550d fix: icon
~~~

اقراها كده: خد اللي في [[fix/icon]] **ومش** في [[fix/typo]]، وحطه فوق [[upstream/main]].

| المكان | معناه |
|---|---|
| [[--onto upstream/main]] | القاعدة الجديدة |
| [[fix/typo]] | اقطع من هنا (ده نفسه مش داخل) |
| [[fix/icon]] | الفرع اللي هيتنقل |

لو كان مرفوع: [[git push --force-with-lease]]، والـ PR بينضف لوحده.

**ولو التعديل التاني محتاج الأول فعلًا؟** سيبه مبني عليه، واكتب في وصف الـ PR «مبني على #7، راجعوه الأول». وبعد ما الأول يتدمج، نفس الأمر.` },
            { lvl: 'تحدي', t: R`انت المشرف دلوقتي. حد فتح PR رقم ٧ من fork بتاعه، وعايز تشغّله على جهازك من غير ما تضيف الـ fork بتاعه remote. GitHub بيحط كل PR في الريبو بتاعك في مكان مخفي: [[refs/pull/N/head]]. لاقيه، ونزّله، وشوف تغييراته. وبعدين خلّي كل [[git fetch]] يجيب كل الـ PRs. (في اللاب اعمل المكان ده بإيدك: [[git push ../upstream.git HEAD:refs/pull/7/head]].)`, done: R`فرع [[pr-7]] عندك فيه commit صاحبه الأصلي، و [[git branch -r]] فيه [[origin/pr/7]].`, sol: R`~~~text git ls-remote origin
c2e00380b8e8ebf9ec72f2298b5da0d5d15cdda8	HEAD
c2e00380b8e8ebf9ec72f2298b5da0d5d15cdda8	refs/heads/main
30892a5816d5dd0bde1617b06800ba9587cdf987	refs/pull/7/head
~~~

[[git clone]] بيجيب [[refs/heads]] والـ tags بس، فالـ PRs موجودة ومستخبية.

~~~text git fetch origin pull/7/head:pr-7 ثم git diff main...pr-7
From ~/lab/upstream
 * [new ref]         refs/pull/7/head -> pr-7
30892a5 Ali: docs: fix typo in README
diff --git a/README.md b/README.md
index a6e5ce9..a657f72 100644
--- a/README.md
+++ b/README.md
@@ -1,2 +1,2 @@
 # cart
-Calcualte the total.
+Calculate the total.
~~~

[[pull/7/head:pr-7]]: الشمال من عندهم، واليمين الاسم عندي. وبعدها [[git switch pr-7]] وشغّل الاختبارات.

~~~bash كل الـ PRs مع كل fetch
git config --add remote.origin.fetch '+refs/pull/*/head:refs/remotes/origin/pr/*'
git fetch
~~~

~~~text الناتج، ومعاه git branch -r
From ~/lab/upstream
 * [new ref]         refs/pull/7/head -> origin/pr/7
  origin/HEAD -> origin/main
  origin/main
  origin/pr/7
~~~

- [[--add]] مهمة: من غيرها بتبدّل السطر الأصلي، وفروع الريبو تبطّل تتحدّث.
- المكان ده للقراية بس على GitHub. عايز تعدّل على فرع صاحب الـ PR؟ [[gh pr checkout 7]] بيظبط الرفع على الـ fork لو هو سامح (من الـ docs).
- **أمان:** ده كود من حد متعرفوش. اقرا الـ diff **قبل** [[npm install]] أو الاختبارات، لأن الاتنين بيشغّلوا أوامر من جواه.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`id() { git config user.name ali; git config user.email ali@example.com; }
git init -q --bare -b main up.git; git init -q -b main owner; cd owner; id; echo 1 > README; git add .; git commit -qm init; git remote add origin ../up.git; git push -q -u origin main; cd ..
git clone -q --bare up.git fork.git; git clone -q fork.git me; (cd owner; echo 2 > docs; git add .; git commit -qm docs; git push -q)
cd me; id; git remote add upstream ../up.git; git remote set-url --push upstream no_push; git fetch -q upstream
echo a > coupons; git add .; git commit -qm coupons; git merge --ff-only upstream/main > /dev/null 2>&1; echo "ff-only: $?"
git switch -q -c feat/coupons; git rebase -q upstream/main; git branch -q -f main upstream/main; echo "main: $(git rev-list --count upstream/main..main) feat: $(git rev-list --count main..feat/coupons)"
git switch -q -c feat/icon; echo i > icon; git add .; git commit -qm icon; git rebase -q --onto upstream/main feat/coupons feat/icon; echo "icon: $(git diff --name-only upstream/main...HEAD)"
git push -q origin feat/icon && echo "fork ok"; git push -q upstream feat/icon 2> /dev/null; echo "upstream: $?"
git push -q ../up.git HEAD:refs/pull/7/head; cd ../owner; git fetch -q origin pull/7/head:pr-7; git log -1 --format="pr: %s" pr-7`, expect: [R`ff-only: 128`, R`main: 0 feat: 1`, R`icon: icon`, R`fork ok`, R`upstream: 128`, R`pr: icon`] },
          ],
        },
        {
          cmd: "Closes #12",
          title: "اربط الـ PR بالـ Issue",
          desc: R`الـ Issue هو المكان اللي بتتكتب فيه المشكلة أو الميزة قبل الكود: وصف، وخطوات تكرار الـ bug، والنقاش. والـ PR هو الحل.

لو كتبت [[Closes #12]] في وصف الـ PR (أو [[Fixes #12]] أو [[Resolves #12]])، GitHub بيربطهم، ولما الـ PR يتدمج في الـ default branch، Issue رقم 12 بيتقفل لوحده.`,
          example: R`gh issue create --title "Cart total ignores coupon" --body "Steps: add item, apply SAVE10, total unchanged"
gh issue list --label bug
gh issue develop 12 --checkout
git commit -m "fix: apply coupon to cart total (closes #12)"
gh pr create --fill --body "Closes #12"
gh issue view 12`,
          try: "على repo التجربة: افتح Issue، واعمل branch و PR في وصفه Closes ورقم الـ Issue، وادمجه، واتأكد إن الـ Issue اتقفل لوحده.",
          deep: {
            why: "في فريق أو مشروع مفتوح، الشغل بيتتبع في Issues: إيه المطلوب، ومين شغال على إيه، وإيه اتحل. الربط بيخلي أي حد يفتح الـ Issue يلاقي الكود اللي حله، ويفتح الـ PR يعرف ليه اتعمل، من غير ما حد يقفل حاجة بإيده وينسى.",
            how: R`الكلمات اللي GitHub بيفهمها: close و closes و closed، و fix و fixes و fixed، و resolve و resolves و resolved، وبعدها رقم الـ Issue. ولـ Issue في repo تاني: [[Closes OWNER/REPO#12]]. ولكذا Issue كرر الكلمة: [[Closes #12, closes #15]].

بتشتغل في وصف الـ PR، أو في رسالة commit، بس القفل بيحصل لما الـ PR يتدمج في الـ default branch (غالبًا main). PR داخل branch تانية (زي develop) مش هيقفل حاجة.

[[#12]] من غير الكلمة بيعمل رابط بس، والـ Issue بيفضل مفتوح. وده مفيد لما الـ PR جزء من الحل مش كله: [[Part of #12]].

[[gh issue develop 12 --checkout]] بيعمل branch مربوطة بالـ Issue من صفحته، ويروح لها. وفي صفحة الـ PR، قسم «Development» في الجنب بيوريك الـ Issues اللي هتتقفل.`,
            when: "كل PR بيحل Issue. وفي مشروع مفتوح: متبدأش شغل من غير Issue، واكتب فيه الأول إنك هتاخده.",
            mistakes: R`تكتب [[Closes #12]] في PR داخل branch مش الـ default، وتستغرب إن الـ Issue مقفلش. وتكتب [[Closes 12]] من غير [[#]] أو كلمة مش في القايمة زي [[Solves #12]]، فالربط ميحصلش (النقطتين والحروف الكبيرة عادي: [[Fixes: #12]] و [[CLOSES #12]] شغالين). وتكتب Closes في PR بيحل جزء بس، فالـ Issue يتقفل والمشكلة لسه موجودة.`
          },
          teach: R`## الأول: Issue = المشكلة، و PR = الحل

الـ Issue صفحة على GitHub بتتكتب فيها مشكلة أو طلب، وبتاخد رقم: أول Issue في الـ repo [[#1]]، وبعدها [[#2]]، وهكذا (والـ PRs بتشارك نفس العدّاد). الدرس عن ربط الاتنين: تكتب في الـ PR كلمة زي [[Closes]] وبعدها [[#12]]، فلما الـ PR يتدمج، GitHub يقفل Issue 12 لوحده.

> سطور [[gh]] بتكلّم موقع GitHub بحساب حقيقي، فمتشغّلتش هنا، وكلامها من docs بتوع [[gh]] و GitHub. سطر [[git commit]] اتشغّل على ويندوز (Git 2.56) في repo تجربة. ومن غير تسجيل دخول، أي أمر [[gh]] بيطبع [[To get started with GitHub CLI, please run:  gh auth login]] (درس gh pr).

---

## ١. [[gh issue create --title "..." --body "..."]]

| الحتة | معناها |
|---|---|
| [[issue create]] | افتح Issue جديد في الـ repo اللي انت واقف فيه |
| [[--title]] | العنوان: المشكلة في سطر |
| [[--body]] | التفاصيل. للـ bug: الخطوات اللي بتكرره، وإيه المتوقع، وإيه اللي حصل |

بيطبع رابط الـ Issue الجديد، وآخره الرقم، زي [[.../issues/12]].

## ٢. [[gh issue list --label bug]]

الـ Issues المفتوحة، و [[--label bug]] (أو [[-l]]) يفلتر على اللي عليها label اسمه bug. الـ label وسم ملوّن بيتحط على الـ Issue عشان التصنيف (bug، enhancement، good first issue).

## ٣. [[gh issue develop 12 --checkout]]

| الحتة | معناها |
|---|---|
| [[issue develop 12]] | اعمل branch على GitHub مربوطة بـ Issue 12 |
| [[--checkout]] | (أو [[-c]]) ونزّلها واعمل لها switch على جهازك |

الـ branch بتبان في صفحة الـ Issue تحت «Development». واسمها الافتراضي (حسب docs GitHub) رقم الـ Issue وبعده العنوان، زي [[12-cart-total-ignores-coupon]]، ولو عايز اسم تاني [[--name]].

---

## ٤. [[git commit -m "fix: apply coupon to cart total (closes #12)"]]

~~~text الناتج
[12-cart-total-ignores-coupon 4cee59c] fix: apply coupon to cart total (closes #12)
 1 file changed, 1 insertion(+)
~~~

- [[fix:]] نوع التعديل (Conventional Commits).
- [[(closes #12)]] ربط بالـ Issue. GitHub بيقرا الكلمات دي في رسايل الـ commits كمان، مش في وصف الـ PR بس.

### خد بالك من [[#]] في الترمنال

في bash و PowerShell، [[#]] في أول كلمة من غير علامات تنصيص معناها «من هنا تعليق». جرّبت:

~~~text echo closes #12
closes
~~~

الـ [[#12]] اختفى. عشان كده الرسالة كلها بين [[" "]].

---

## ٥. [[gh pr create --fill --body "Closes #12"]]

[[--fill]] بياخد العنوان من الـ commits، و [[--body]] بيحدد الوصف بإيدك. المهم إن الوصف فيه [[Closes #12]].

### الكلمات اللي GitHub بيفهمها

| الكلمة | أشكالها |
|---|---|
| close | [[close]] و [[closes]] و [[closed]] |
| fix | [[fix]] و [[fixes]] و [[fixed]] |
| resolve | [[resolve]] و [[resolves]] و [[resolved]] |

وبعدها [[#]] والرقم. والحروف الكبيرة والنقطتين عادي ([[Fixes: #12]]). لـ Issue في repo تاني: [[Closes OWNER/REPO#12]].

| اللي كتبته | النتيجة |
|---|---|
| [[Closes #12]] | رابط، ويتقفل مع الدمج في الـ default branch |
| [[#12]] أو [[Part of #12]] | رابط بس، ويفضل مفتوح |
| [[Closes 12]] أو [[Solves #12]] | ولا حاجة: مفيش [[#]]، أو كلمة مش في القايمة |

---

## ٦. [[gh issue view 12]]

بيعرض الـ Issue: العنوان، والحالة، والوصف، والتعليقات. بعد الدمج الحالة بتبقى Closed، وفي صفحة الـ Issue على الموقع سطر إنه اتقفل بالـ PR ورقمه.

> القفل بيحصل لما الـ PR يتدمج في الـ **default branch** (غالبًا main). PR داخل develop مثلًا مش هيقفل حاجة لحد ما الكود يوصل main.

---

## الخلاصة

1. [[gh issue create]]: اكتب المشكلة، وخد رقمها.
2. [[gh issue develop N --checkout]]: branch مربوطة بيها.
3. [[git commit -m "... (closes #N)"]]: والرسالة بين علامات تنصيص.
4. [[gh pr create --fill --body "Closes #N"]].
5. بعد الدمج في main: [[gh issue view N]] يقول Closed.`,
          lines: [
            "افتح Issue بعنوان ووصف فيه خطوات تكرار الـ bug.",
            "اعرض الـ Issues اللي عليها label bug.",
            "اعمل branch مربوطة بـ Issue رقم 12 وروح لها.",
            "رسالة commit فيها رقم الـ Issue.",
            "افتح PR، والوصف فيه Closes #12 عشان يتقفل مع الدمج.",
            "بعد الدمج: اتأكد إن حالته بقت CLOSED."
          ],
          sol: R`قبل الدمج، صفحة الـ PR بتوري الـ Issue تحت «Development»، وصفحة الـ Issue فيها سطر «linked a pull request that will close this issue».

بعد [[gh pr merge]]، [[gh issue view 12]] بيوري الحالة Closed، وفي تايملاين الـ Issue على GitHub سطر إنه اتقفل بالـ PR ورقمه.

لو فضل مفتوح: اتأكد إن الـ PR اتدمج في الـ default branch، وإن الصيغة زي [[Closes #12]]: كلمة من القايمة وبعدها [[#]] والرقم.`,
          ref: [
            { t: "GitHub Docs: Linking a pull request to an issue", url: "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue" },
            { t: "GitHub CLI: gh issue develop", url: "https://cli.github.com/manual/gh_issue_develop" },
            { t: "git docs: git-commit (--cleanup)", url: "https://git-scm.com/docs/git-commit" },
          ],
          pre: ["git/gh pr", { to: "git/fork و upstream", why: R`مين بيقدر يقفل Issue في مشروع مش بتاعه` }],
          practice: [
            { lvl: 'سريع', t: R`أنهي واحدة من دول هتقفل Issue لما الـ PR يتدمج في main، وأنهي هتعمل رابط بس، وأنهي ولا حاجة؟

1. [[Closes #12]]
2. [[fixes: #12]]
3. [[RESOLVED #12]]
4. [[Part of #12]]
5. [[Solves #12]]
6. [[Closes 12]]
7. [[Closes #12, #15]]
8. [[Closes #12, closes #15]]
9. [[Closes ahmed/theme#3]]
10. [[prefix #12]]`, done: R`العشرة، وعرفت الفرق بين ٧ و ٨.`, sol: R`القواعد من docs بتاعة GitHub، والجدول طلع من أداة [[closed-by.mjs]] (مشروع الوحدة) اللي بتطبّقها:

~~~text closes = هيتقفل، و link = رابط بس
Closes #12               | closes: #12 | link: -
fixes: #12               | closes: #12 | link: -
RESOLVED #12             | closes: #12 | link: -
Part of #12              | closes: - | link: #12
Solves #12               | closes: - | link: #12
Closes 12                | closes: - | link: -
Closes #12, #15          | closes: #12 | link: #15
Closes #12, closes #15   | closes: #12 #15 | link: -
Closes ahmed/theme#3     | closes: ahmed/theme#3 | link: -
prefix #12               | closes: - | link: #12
~~~

- **رقم ٧ هو الفخ:** الكلمة لازم تتكرر قبل كل رقم. [[#15]] هتبقى رابط وتفضل مفتوحة.
- **رقم ٦:** من غير [[#]] GitHub شايفه رقم عادي.
- **رقم ٩:** بيقفل في ريبو تاني لو عندك صلاحية هناك.
- حتى لو الصيغة صح: PR داخل فرع غير الـ default مبيقفلش حاجة.` },
            { lvl: 'تطبيق', t: R`كتبت رسالة الـ commit في المحرر، وأول سطر فيها [[#12 cart total ignores the coupon]]. بعد الحفظ العنوان اختفى. كررها (جرّب [[git commit --cleanup=strip -F msg.txt]]، وده اللي بيحصل بعد المحرر)، وفسّر، وهات حلين: واحد للرسالة دي، وواحد للمشروع كله.`, done: R`[[git log -1 --format=%B]] بيبدأ بـ [[#12]]، وعرفت ليه [[git commit -m "#12 ..."]] مكانش فيه مشكلة.`, sol: R`~~~text git commit --cleanup=strip -F msg.txt ثم git log -1 --format=%B
Add the missing step.
~~~

Git بيكتب تعليقاته في المحرر بسطور أولها [[#]]، وبعد ما تقفل بيمسح أي سطر أوله كده. سطرك اتمسح معاهم من غير تحذير. ولو الرسالة كلها السطر ده:

~~~text الناتج (رقم الخروج 1)
Aborting commit due to empty commit message.
~~~

[[-m]] و [[-F]] من غير محرر مبيمسحوش التعليقات، فمكانش فيه مشكلة.

**للرسالة دي:** [[git commit --amend -F msg.txt]]، أو اكتب الرقم في آخر السطر: [[fix: cart total (#12)]]. وده الأحسن، لأن العنوان بيبدأ بالكلام مش بالرقم.

**للمشروع:**

~~~bash
git config core.commentChar ';'
~~~

~~~text نفس الأمر الأول بعدها
#12 cart total ignores the coupon

Add the missing step.
~~~

الإعداد محلي، فكل واحد في الفريق محتاج يكتبه. ده سبب كمان إن «الرقم في الآخر» أحسن من «غيّروا إعداداتكم».` },
            { lvl: 'تطبيق', t: R`حد سأل: «إيه الـ commits بتاعة Issue 12؟». [[git log --grep='#12']] طلّع واحد زيادة. ليه؟ اكتب بحث دقيق، وبعدين بحث بيطلّع اللي **قفل** الـ Issue بس. وآخر حاجة: اطبع كل كلمات القفل اللي في آخر ٥ commits.`, done: R`[[#123]] مش في النتيجة، والبحث التاني طلّع commit واحد.`, sol: R`~~~text git log --oneline --grep='#12'
6d174ac docs: usage (#123)
4b2c926 refactor cart, part of #12
989e6d6 fix: coupon (closes #12)
b96a454 #12 cart total ignores the coupon
e6174c2 #12 cart total ignores the coupon
~~~

[[#12]] موجودة جوه [[#123]].

~~~text git log --oneline -E --grep='#12([^0-9]|$)'
4b2c926 refactor cart, part of #12
989e6d6 fix: coupon (closes #12)
b96a454 #12 cart total ignores the coupon
e6174c2 #12 cart total ignores the coupon
~~~

[[-E]] بيشغّل الـ regex الموسّع، و [[([^0-9]|$)]]: بعدها حاجة مش رقم، أو آخر السطر.

~~~text git log --oneline -E -i --grep='(close[sd]?|fix(e[sd])?|resolve[sd]?):? +#12([^0-9]|$)'
989e6d6 fix: coupon (closes #12)
~~~

~~~text git log --format=%B HEAD~5.. | grep -oiE '\b(close[sd]?|fix(e[sd])?|resolve[sd]?):? +#[0-9]+'
Fixes #7
closes #12
~~~

- [[--grep]] بيدوّر في الرسالة كلها، مش في العنوان بس.
- [[grep -o]] بيطبع الحتة اللي طابقت مش السطر كله.
- متخلطش: [[git log --grep]] بيدوّر في **الرسايل**، و [[git log -S]] في **الكود**.` },
            { lvl: 'تطبيق', t: R`على ريبو تجربة على GitHub: افتح Issue واحد، وحلّه على PRين. الأول جدول الأكواد بس، والتاني بيطبّقه. اكتب في كل PR الكلمة الصح، واتأكد من حالة الـ Issue **بعد كل دمج** بـ [[gh issue view 1 --json state,title]].`, done: R`بعد الأول [[OPEN]]، وبعد التاني [[CLOSED]]، ومن غير ما تقفله بإيدك.`, sol: R`الناتج ده من [[gh]] 2.103 الحقيقي على سيرفر تدريب بيقلّد GitHub، فالروابط عندك هتبقى [[github.com]].

~~~text gh issue view 1
Cart total ignores coupon ahmed/shop#1
Open • sara (Sara) opened about 5 days ago • 0 comments
Labels: bug


  Steps: add an item, apply SAVE10, total does not change.
~~~

~~~text gh issue develop 1 --name 1-coupon --checkout
github.localhost/ahmed/shop/tree/1-coupon
From http://github.localhost/ahmed/shop
 * [new branch]      1-coupon   -> origin/1-coupon
~~~

~~~bash أول PR: جزء من الحل
git add src/coupons.js && git commit -m "feat: coupon table"
git push
gh pr create --title "Coupon table" --body "Part of #1"
gh pr merge --squash --delete-branch
gh issue view 1 --json state,title
~~~

~~~text آخر سطر
{"state":"OPEN","title":"Cart total ignores coupon"}
~~~

~~~bash التاني: كمّل الحل
git switch -c 1-coupon-total
git add src/cart.js && git commit -m "fix: apply the coupon"
git push -u origin 1-coupon-total
gh pr create --title "Apply the coupon" --body "Closes #1"
gh pr merge 5 --squash --delete-branch
gh issue view 1 --json state,title
~~~

~~~text آخر سطر
{"state":"CLOSED","title":"Cart total ignores coupon"}
~~~

لو كنت كتبت [[Closes #1]] في الأول، الـ Issue كان هيتقفل والكوبون لسه مش شغال، وصاحب المشكلة هيوصله إيميل إنها اتحلّت.

**اتقفل بالغلط؟** [[gh issue reopen 1]].

الـ PR رقمه 4 و 5 والـ Issue رقمه 1: العدّاد واحد للاتنين في الريبو.` },
            { lvl: 'تحدي', t: R`الفريق بيكتب [[closes 12]] و [[solves #12]] و [[closes #12, #15]]، وبيكتشف بعد الدمج إن الـ Issues مفتوحة. اعمل hook اسمه [[commit-msg]] يرفض التلات أشكال ويقول الصح، ومن غير ما يزعج رسالة زي [[fix 3 typos]].`, done: R`التلاتة الغلط مرفوضين برسالة مفهومة، و [[closes #12, closes #15]] و [[fix 3 typos]] و [[part of #12]] بيعدّوا.`, sol: R`~~~bash .githooks/commit-msg
#!/bin/sh
# .githooks/commit-msg: كلمة قفل مكتوبة بشكل GitHub مش هيفهمه؟ قول دلوقتي، مش بعد الدمج
text=$(grep -v '^#' "$1"); bad=0
has() { printf '%s\n' "$text" | grep -qiE "(^|[^a-z-])$1"; }
say() { echo "✗ $1" >&2; bad=1; }
word='(close[sd]?|fix(e[sd])?|resolve[sd]?)'

has '(closes|fixes|resolves) +[0-9]+ *[).]?$'    && say 'الرقم من غير #. اكتب: Closes #12'
has '(solve[sd]?|finish(es|ed)?|complete[sd]?) +#[0-9]' && say 'الكلمة دي GitHub مبيعرفهاش. اكتب: Closes #12'
has "$word:? +#[0-9]+ *(,|and|&) *#[0-9]"        && say 'الرقم التاني مش هيتقفل. كرر الكلمة: Closes #12, closes #15'
exit $bad
~~~

~~~bash التشغيل
chmod +x .githooks/commit-msg
git config core.hooksPath .githooks
~~~

~~~text ست رسايل، كل واحدة بـ git commit --allow-empty -m
== fix: total (closes 12)
✗ الرقم من غير #. اكتب: Closes #12
== fix: total (solves #12)
✗ الكلمة دي GitHub مبيعرفهاش. اكتب: Closes #12
== fix: total (closes #12, #15)
✗ الرقم التاني مش هيتقفل. كرر الكلمة: Closes #12, closes #15
== fix: total (closes #12, closes #15)
✓
== fix 3 typos
✓
== refactor, part of #12
✓
~~~

- **[[commit-msg]]** بياخد ملف الرسالة في [[$1]]، ولو رجّع غير صفر الـ commit بيتلغي. ([[prepare-commit-msg]] بيشتغل قبل المحرر، وده بعده.)
- **[[fix 3 typos]]:** القاعدة الأولى بتطلب [[closes]] أو [[fixes]] أو [[resolves]] والرقم في **آخر** السطر. كل ما القاعدة تبقى أوسع، كل ما ترفض رسايل سليمة، وبعد أسبوع الكل هيكتب [[--no-verify]].
- **[[(^|[^a-z-])]]:** عشان [[prefix #12, #15]] متتحسبش.
- **[[%s]] في [[printf]]:** رسالة فيها [[%]] كانت هتبوظ الطباعة لو حطيناها مكان الـ format.

الـ hook ده بيشوف رسايل الـ commits بس. وصف الـ PR مبيعدّيش عليه، فده محتاج فحص في الـ CI.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com
printf '#12 cart total\n\nBody here.\n' > ../m; git commit -q --allow-empty --cleanup=strip -F ../m; git log -1 --format="strip: %s"
git config core.commentChar ';'; git commit -q --allow-empty --cleanup=strip -F ../m; git log -1 --format="semicolon: %s"
git commit -q --allow-empty -m 'docs (#123)'; git commit -q --allow-empty -m 'fix: coupon (closes #12)'
echo "naive: $(git log --oneline --grep='#12' | wc -l | tr -d ' ')"; echo "exact: $(git log --oneline -E --grep='#12([^0-9]|$)' | wc -l | tr -d ' ')"
git log -E -i --grep='(close[sd]?|fix(e[sd])?|resolve[sd]?):? +#12([^0-9]|$)' --format='closed by: %s'`, expect: [R`strip: Body here.`, R`semicolon: #12 cart total`, R`naive: 3`, R`exact: 2`, R`closed by: fix: coupon (closes #12)`] },
          ],
        },
        {
          cmd: "submodule و lfs",
          title: "repo جوه repo، وملفات ضخمة",
          desc: R`[[submodule]] بيحط repo تاني جوه مشروعك في فولدر، ومشروعك بيحفظ رقم commit معين منه بس. و [[git lfs]] بيخلّي الملفات الضخمة (فيديو وتصميمات و datasets) تتخزن بره التاريخ، والـ repo يحفظ مؤشر صغير لها.

الاتنين بيتقابلوا في مشاريع قديمة أو مفتوحة أكتر ما تحتاجهم في مشروعك.`,
          example: R`git submodule add https://github.com/OWNER/theme.git themes/theme
git commit -m "add theme as submodule"
git clone --recurse-submodules https://github.com/USER/REPO.git
git submodule update --init --recursive
git lfs install
git lfs track "*.psd"
git add .gitattributes design.psd
git lfs ls-files`,
          try: "اعمل repo صغير، وضيفه كـ submodule في repo تاني، واعمل clone للتاني من غير recurse وشوف الفولدر فاضي، وبعدين update --init.",
          deep: {
            why: R`submodule: مكتبة أو theme مشتركة بين كذا مشروع، وعايز كل مشروع يثبّت نسخة معينة منها. lfs: GitHub بيرفض أي ملف أكبر من 100MB، والملفات الـ binary الكبيرة بتتقل الـ repo للأبد لأن كل نسخة منها بتفضل في التاريخ.`,
            how: R`[[submodule add]] بيعمل clone للـ repo التاني جوه الفولدر، ويكتب ملف [[.gitmodules]] فيه المسار والرابط. ومشروعك مش بيحفظ ملفات الـ submodule، بيحفظ رقم commit واحد بس منه. فلو الـ repo التاني اتقدم، مشروعك مش هيتأثر لحد ما تدخل الفولدر وتعمل pull، وترجع تعمل commit للرقم الجديد.

[[git clone]] العادي بيسيب فولدر الـ submodule فاضي. [[--recurse-submodules]] وقت الـ clone، أو [[git submodule update --init --recursive]] بعده، بينزّل كل واحد على الـ commit المحفوظ.

[[git lfs install]] مرة على الجهاز. و [[git lfs track "*.psd"]] بيكتب سطر في [[.gitattributes]]، ومن ساعتها أي psd بيتخزن على سيرفر LFS، والـ repo فيه ملف نصي صغير بيشاور عليه. ولازم [[.gitattributes]] نفسه يدخل commit، وإلا باقي الفريق يرفعوا الملفات عادي. و [[git lfs ls-files]] بيعرض الملفات اللي LFS ماسكها.`,
            when: R`submodule: كود مشترك بين repos ومش عايزه package على npm. في مشروع Node غالبًا package أو monorepo (workspaces) أسهل. lfs: assets كبيرة لازم تبقى جنب الكود، وإلا خليها في S3 أو R2 بره Git خالص.`,
            mistakes: R`تعدّل كود جوه فولدر submodule وتنسى تعمل commit و push جوه الـ submodule نفسه، فمشروعك يشاور على commit محدش عنده، والباقيين يطلعلهم خطأ في update. وتنسى [[--recurse-submodules]] في CI أو على السيرفر، فالبيلد يقع لأن الفولدر فاضي. و [[lfs track]] بعد ما الملفات اتعملها commit عادي: الملفات القديمة بتفضل في التاريخ بحجمها. وحصص LFS على GitHub ليها حد تخزين ونقل.`
          },
          teach: R`## الأول: موضوعين مختلفين في درس واحد

- **submodule**: repo كامل جوه فولدر في مشروعك، ومشروعك بيحفظ «أنهي commit منه» بس.
- **LFS** (Large File Storage): الملفات الضخمة بتتشال في مكان تاني، والـ repo بيحفظ ورقة صغيرة بتشاور عليها.

الاتنين اتجرّبوا على ويندوز (Git 2.56، و git-lfs 3.8 اللي جاي مع Git for Windows) بـ repos على الجهاز بدل GitHub، وده بالظبط الـ solCode. الأوامر نفسها على لينكس والماك، بس هناك [[git lfs]] بيتسطّب لوحده ([[sudo apt install git-lfs]] أو [[brew install git-lfs]]).

---

## الجزء الأول: submodule

## ١. [[git submodule add URL themes/theme]]

| الحتة | معناها |
|---|---|
| [[submodule add]] | ضيف repo تاني كـ submodule |
| [[URL]] | عنوان الـ repo التاني. في التجربة [[../lib]] (فولدر جنبه) |
| [[themes/theme]] | الفولدر اللي هيتحط فيه جوه مشروعك |

لما العنوان فولدر على الجهاز، Git الحديث بيرفض لأسباب أمان:

~~~text git submodule add ../lib vendor/lib
Cloning into '.../app/vendor/lib'...
fatal: transport 'file' not allowed
~~~

فللتجربة بس بنسمح بيه للأمر ده بـ [[-c protocol.file.allow=always]]. مع رابط GitHub عادي مش محتاج ده:

~~~text git -c protocol.file.allow=always submodule add ../lib vendor/lib
Cloning into '.../app/vendor/lib'...
done.
~~~

### اللي حصل في مشروعك

~~~text cat .gitmodules
[submodule "vendor/lib"]
	path = vendor/lib
	url = ../lib
~~~

[[.gitmodules]] ملف عادي بيتعمله commit، فيه لكل submodule: مكانه ([[path]]) وجاي منين ([[url]]).

~~~text git status -s
A  .gitmodules
A  vendor/lib
~~~

[[vendor/lib]] ظاهر **سطر واحد** مش ملفاته. ليه؟

## ٢. [[git commit -m "add theme as submodule"]]

بعد الـ commit، بص على اللي اتحفظ فعلًا:

~~~text git ls-tree HEAD vendor/lib
160000 commit e4e581f4fb855ecf0bee3d1092fc858aebe9b33a	vendor/lib
~~~

[[160000 commit]] نوع خاص: مشروعك حافظ **رقم commit واحد** من الـ repo التاني، مش ملفات. لو الـ repo التاني اتقدم، مشروعك فاضل على الرقم ده لحد ما تغيّره بنفسك.

---

## ٣. [[git clone --recurse-submodules URL]]

clone عادي لمشروع فيه submodule بيسيب فولدره **فاضي**. جرّبت [[git clone app app2]] وبعدين [[ls -A app2/vendor/lib]]: مطبعش ولا حاجة. و [[git submodule status]] بيقول:

~~~text الناتج
-e4e581f4fb855ecf0bee3d1092fc858aebe9b33a vendor/lib
~~~

الـ [[-]] في الأول يعني «متسجّل بس لسه متنزلش». [[--recurse-submodules]] وقت الـ clone بينزّل الـ submodules كمان مرة واحدة.

## ٤. [[git submodule update --init --recursive]]

ولو عملت clone عادي ونسيت:

| الحتة | معناها |
|---|---|
| [[update]] | خلّي كل submodule على الـ commit اللي مشروعك حافظه |
| [[--init]] | سجّل الـ submodules اللي في [[.gitmodules]] الأول |
| [[--recursive]] | ولو جوه submodule فيه submodules، نزّلهم كمان |

~~~text الناتج
Submodule 'vendor/lib' (.../sm/lib) registered for path 'vendor/lib'
Cloning into '.../app2/vendor/lib'...
done.
Submodule path 'vendor/lib': checked out 'e4e581f4fb855ecf0bee3d1092fc858aebe9b33a'
~~~

[[checked out]] بنفس الرقم المحفوظ بالظبط. وبعدها [[git submodule status]] من غير [[-]]:

~~~text الناتج
 e4e581f4fb855ecf0bee3d1092fc858aebe9b33a vendor/lib (heads/main)
~~~

---

## الجزء التاني: Git LFS

## ٥. [[git lfs install]]

مرة واحدة على الجهاز. بيضيف في ملف إعداداتك الـ global فلتر اسمه [[lfs]]:

~~~text الناتج
Updated Git hooks.
Git LFS initialized.
~~~

~~~text اللي اتضاف في ~/.gitconfig
[filter "lfs"]
	required = true
	clean = git-lfs clean -- %f
	smudge = git-lfs smudge -- %f
	process = git-lfs filter-process
~~~

الفلتر ده بيشتغل في اتجاهين: [[clean]] وانت بتعمل add (الملف الكبير يتشال ويتحط مكانه مؤشر)، و [[smudge]] وانت بتطلّع الملف (المؤشر يتبدّل بالملف الحقيقي). و [[Updated Git hooks]] لأني كنت جوه repo، فحط hooks بترفع الملفات الكبيرة مع [[git push]].

## ٦. [[git lfs track "*.psd"]]

~~~text الناتج
Tracking "*.psd"
~~~

~~~text cat .gitattributes
*.psd filter=lfs diff=lfs merge=lfs -text
~~~

يعني الأمر مجرد سطر في [[.gitattributes]] (درس .gitattributes): أي psd يعدّي على فلتر lfs، ومتعملش diff أو merge نصي، ومتلمسش نهايات سطوره. وعلامات التنصيص حوالين [["*.psd"]] عشان الترمنال ميفكّش النجمة لأسامي ملفات موجودة.

## ٧. [[git add .gitattributes design.psd]]

لازم الاتنين: لو [[.gitattributes]] ماتعملوش commit، باقي الفريق مش هيعرفوا إن psd رايحة LFS.

## ٨. [[git lfs ls-files]]

~~~text الناتج
3f0997dda6 * design.psd
~~~

[[3f0997dda6]] أول البصمة (sha256) بتاعة الملف، و [[*]] يعني الملف الحقيقي موجود على جهازك. وده اللي اتحفظ فعلًا جوه Git بعد الـ commit:

~~~text git show HEAD:design.psd
version https://git-lfs.github.com/spec/v1
oid sha256:3f0997dda692d16d4c78c3699be0fa5b2fe8e217432a91a2a8b109ac6faef140
size 2000
~~~

٣ سطور نصية بس: نسخة الصيغة، وبصمة الملف، وحجمه بالبايت. والملف الحقيقي (2000 بايت هنا، أو 2GB في الحقيقة) بيترفع لسيرفر LFS مع الـ push.

---

## الخلاصة

| عايز | الأمر |
|---|---|
| تضيف repo جوه مشروعك | [[git submodule add URL PATH]] |
| clone ومعاه الـ submodules | [[git clone --recurse-submodules URL]] |
| نسيت، نزّلهم دلوقتي | [[git submodule update --init --recursive]] |
| تشوف حالتهم | [[git submodule status]] ([[-]] = مش متنزّل) |
| تفعّل LFS على الجهاز | [[git lfs install]] |
| نوع ملفات يروح LFS | [[git lfs track "*.ext"]] ثم commit لـ [[.gitattributes]] |
| تشوف اللي LFS ماسكه | [[git lfs ls-files]] |`,
          lines: [
            "ضيف repo تاني كـ submodule في فولدر themes/theme.",
            "احفظ .gitmodules ورقم الـ commit في مشروعك.",
            "نزّل مشروع ومعاه كل الـ submodules مرة واحدة.",
            "أو بعد clone عادي: نزّل الـ submodules (والمتداخلة جواها).",
            "فعّل LFS على جهازك (مرة واحدة).",
            "أي ملف psd يتخزن في LFS (بيكتب في .gitattributes).",
            "احفظ .gitattributes مع الملف نفسه.",
            "اعرض الملفات اللي LFS ماسكها."
          ],
          sol: R`[[git submodule add]] بيعمل [[.gitmodules]] فيه قسم [[submodule "vendor/lib"]] و [[path]] و [[url]]، و [[git status -s]] بيطلّع سطرين: [[A .gitmodules]] و [[A vendor/lib]]. الفولدر ظاهر كحاجة واحدة مش ملفات، لأن مشروعك حافظ رقم commit بس.

بعد clone عادي للمشروع التاني، [[ls vendor/lib]] فاضي. و [[git submodule update --init --recursive]] بيطبع [[Submodule path 'vendor/lib': checked out 'رقم']]، والملفات بتظهر.

لو الـ repo التاني على جهازك (مسار زي [[../lib]] مش رابط)، Git الجديد بيرفض بـ [[transport 'file' not allowed]]. للتجربة بس: [[git -c protocol.file.allow=always submodule add ../lib vendor/lib]] وبنفس الـ [[-c]] مع update.`,
          solCode: R`mkdir -p ~/lab/sub && cd ~/lab/sub
git init -b main lib && cd lib && echo x > l && git add l && git commit -m lib && cd ..
git init -b main app && cd app
git -c protocol.file.allow=always submodule add ../lib vendor/lib
cat .gitmodules && git status -s
git commit -m "add lib" && cd ..
git clone app app2 && ls app2/vendor/lib
cd app2 && git -c protocol.file.allow=always submodule update --init --recursive
ls vendor/lib && git submodule status`,
          ref: [
            { t: "git docs: git-submodule", url: "https://git-scm.com/docs/git-submodule" },
            { t: "Pro Git: Submodules", url: "https://git-scm.com/book/en/v2/Git-Tools-Submodules" },
            { t: "Git LFS: git-lfs-migrate", url: "https://github.com/git-lfs/git-lfs/blob/main/docs/man/git-lfs-migrate.adoc" },
            { t: "GitHub Docs: About Git Large File Storage", url: "https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-git-large-file-storage" },
          ],
          pre: ["git/git remote / push / pull", { to: "git/.gitattributes", why: R`LFS بيشتغل من سطر في الملف ده` }],
          practice: [
            { lvl: 'سريع', t: R`[[git submodule status]] بيطبع أول كل سطر علامة: [[-]]، أو مسافة، أو [[+]]. اعمل التلات حالات على مشروع فيه submodule عليه tags [[v1.0]] و [[v1.1]]، واكتب كل علامة معناها إيه وتعمل إيه بعدها.`, done: R`شفت التلاتة، وعرفت إن [[+]] ليها تصليحين عكس بعض.`, sol: R`~~~text clone جديد، ثم عندك، ثم بعد checkout لـ v1.1 جواه، ثم git status -s
-6e127ab2e824278f78058e040eb74ed4880c5a15 themes/theme
 6e127ab2e824278f78058e040eb74ed4880c5a15 themes/theme (v1.0)
+8422f43a6b5ccd9c472fe11c703508dce60f10c6 themes/theme (v1.1)
 M themes/theme
~~~

| العلامة | معناها | تعمل إيه |
|---|---|---|
| [[-]] | متسجّل، ولسه متنزّلش | [[git submodule update --init]] |
| مسافة | اللي في الفولدر هو المحفوظ بالظبط | ولا حاجة |
| [[+]] | الفولدر على commit غير المحفوظ | حسب قصدك |

**[[+]] ليها معنيين:**

- انت حدّثته بقصد: [[git add themes/theme]] ثم commit.
- غيرك حدّث الرقم وانت عملت [[git pull]] بس: [[git submodule update]].

لو اتلخبطت وعملت [[git add]] في الحالة التانية، بترجّع المشروع للنسخة القديمة من غير ما تاخد بالك. [[git diff]] قبلها بيوريك الاتجاه.` },
            { lvl: 'تطبيق', t: R`الـ theme نزّل [[v1.1]]. حدّث مشروعك ليه، وقبل الـ commit شوف إيه اللي هيتسجّل بشكلين: الهاشات، والرسايل. وبعد الـ commit اثبت إن الرقم المحفوظ في المشروع هو نفسه اللي الفولدر واقف عليه.`, done: R`الـ commit فيه سطر واحد متغيّر، والهاش في [[git ls-tree]] زي اللي جوه الفولدر.`, sol: R`~~~bash
git -C themes/theme fetch --tags
git -C themes/theme checkout v1.1
~~~

~~~text git diff ثم git diff --submodule=log
diff --git a/themes/theme b/themes/theme
index 6e127ab..8422f43 160000
--- a/themes/theme
+++ b/themes/theme
@@ -1 +1 @@
-Subproject commit 6e127ab2e824278f78058e040eb74ed4880c5a15
+Subproject commit 8422f43a6b5ccd9c472fe11c703508dce60f10c6
Submodule themes/theme 6e127ab..8422f43:
  > v2
~~~

الشكل التاني هو اللي بيفهمه بني آدم: [[> v2]] رسالة commit داخلة. خلّيه الافتراضي بـ [[git config diff.submodule log]].

~~~bash
git add themes/theme
git commit -m "theme: v1.0 -> v1.1"
~~~

~~~text الـ commit، ثم git ls-tree HEAD themes/theme ، ثم HEAD جوه الفولدر
[main 725081b] theme: v1.0 -> v1.1
 1 file changed, 1 insertion(+), 1 deletion(-)
160000 commit 8422f43a6b5ccd9c472fe11c703508dce60f10c6	themes/theme
8422f43a6b5ccd9c472fe11c703508dce60f10c6
~~~

- **الرقم في الرسالة:** من غيره الـ PR سطرين هاشات ومحدش هيعرف يراجعه.
- **لو عدّلت جوه الفولدر بنفسك:** ارفع الـ commit من جواه **الأول**، وبعدين ارفع مشروعك. [[git push --recurse-submodules=check]] بيرفض لو نسيت.` },
            { lvl: 'تطبيق', t: R`الـ CI وقع بـ [[themes/theme/theme.css: No such file or directory]]، وعلى جهازك شغال. كررها في clone جديد، وصلّحها. وبعدين حالة تانية: زميلك رجّع الـ theme لنسخة أقدم، وانت عملت [[git pull]] ولسه بتبني بالقديمة عندك. شخّصها، وخلّيها متحصلش تاني بإعداد واحد.`, done: R`البناء اشتغل في الحالتين، وبعد الإعداد [[git pull]] لوحده بيحرّك الفولدر.`, sol: R`~~~text sh build.sh في clone جديد، ثم git submodule status
cat: themes/theme/theme.css: No such file or directory
exit=1
-8422f43a6b5ccd9c472fe11c703508dce60f10c6 themes/theme
~~~

~~~text git submodule update --init ثم sh build.sh
Submodule 'themes/theme' (~/lab/site/../hub/theme.git) registered for path 'themes/theme'
Cloning into '~/lab/ci/themes/theme'...
done.
Submodule path 'themes/theme': checked out '8422f43a6b5ccd9c472fe11c703508dce60f10c6'
built 4 bytes
~~~

في GitHub Actions ده سطر في خطوة الـ checkout (من docs بتاعتها):

~~~yaml
- uses: actions/checkout@v7
  with:
    submodules: true
~~~

**الحالة التانية:**

~~~text git pull ثم git status -s ثم git submodule status
 M themes/theme
+8422f43a6b5ccd9c472fe11c703508dce60f10c6 themes/theme (v1.1)
~~~

[[git pull]] جاب **الرقم** الجديد، وملمسش **الفولدر**. و [[+]] بتقول إنهم مختلفين. الخطر إن [[git commit -a]] دلوقتي هيلغي شغل زميلك في سكوت.

~~~bash
git config submodule.recurse true
git submodule update
~~~

~~~text الناتج، ومعاه sh build.sh
Submodule path 'themes/theme': checked out '6e127ab2e824278f78058e040eb74ed4880c5a15'
built 4 bytes
~~~

~~~text والمرة الجاية: git pull بس، ثم git submodule status
 8422f43a6b5ccd9c472fe11c703508dce60f10c6 themes/theme (v1.1)
~~~

[[submodule.recurse]] بيخلّي [[pull]] و [[switch]] و [[checkout]] يحرّكوا الفولدر معاهم. ومبيشملش [[clone]]، فده لسه محتاج [[--recurse-submodules]].` },
            { lvl: 'تطبيق', t: R`ريبو فيه [[logo.psd]] حجمه ٢ ميجا واتغيّر ٥ مرات من غير LFS. حد كتب [[git lfs track "*.psd"]] وعمل commit وقال «خلاص اتحلّت». اثبت إنها متحلّتش، وجرّب [[git add --renormalize .]] واثبت إنها برضه ناقصة، وبعدين حلّها فعلًا.`, done: R`أكبر ملف في التاريخ كان ٢ ميجا، وبقى أقل من ٢٠٠ بايت.`, sol: R`~~~text بعد track و commit: git lfs ls-files (فاضي) ثم git status -s
Tracking "*.psd"
 M logo.psd
~~~

LFS مش ماسك ولا ملف، و Git بيقول الملف «متعدّل» من غير ما تلمسه: القاعدة الجديدة عايزاه مؤشر، والمحفوظ ملف كامل.

~~~bash
git add --renormalize . && git commit -m "psd to lfs"
git lfs ls-files
git rev-list --objects --all | git cat-file --batch-check="%(objectsize) %(rest)" | sort -rn | head -n 5
~~~

~~~text الناتج: LFS، ثم أكبر ٥ حاجات في التاريخ
f22d812e83 * logo.psd
2097152 logo.psd
2097152 logo.psd
2097152 logo.psd
2097152 logo.psd
2097152 logo.psd
~~~

النسخة الجديدة بقت LFS، والخمسة القدام لسه جوه الريبو، وكل clone بينزّلهم. **الحل الحقيقي إعادة كتابة التاريخ.** من نسخة قبل المحاولتين:

~~~text git lfs migrate info --include='*.psd' --everything
*.psd	10 MB	5/5 files	100%
~~~

~~~bash
git lfs migrate import --include='*.psd' --everything
~~~

~~~text أرقام آخر commitين قبل وبعد، ثم عدد نسخ LFS، ثم أكبر ٥ أحجام في التاريخ
af3a499 logo v5
f83546d logo v4
3df5c3d logo v5
3616a2e logo v4
5
198
198
198
198
150
~~~

**أرقام الـ commits كلها اتغيّرت**، يعني ده [[push --force]] لكل الفروع، وكل الفريق يعمل clone من جديد. اتفقوا على يوم، وخد نسخة قبلها بـ [[git clone --mirror]].

~~~text بعد تنضيف القديم: ميجا في .git/objects ثم في .git/lfs
1
10
~~~

الـ ١٠ ميجا لسه عندك لأنك صاحب الملفات. اللي بيعمل clone هو اللي بيوفّر: بياخد النسخة الحالية بس.` },
            { lvl: 'تحدي', t: R`قيس الفرق بنفسك: سكربت بيعمل ريبو فيه ملف ٢ ميجا بيتغيّر ٥ مرات، ويعمل منه clone، ويطبع حجم [[.git]]. مرة عادي ومرة LFS. وبعدين: الـ CI مش محتاج الصور أصلًا. اعمل clone من غير ما تنزّلها، وشوف مكانها إيه، وهاتها بعدين.`, done: R`رقمين جنب بعض، وشفت [[logo.psd]] مرة ١٣٢ بايت ومرة ٢ ميجا في نفس الفولدر.`, sol: R`~~~bash size.sh
# sh size.sh plain|lfs : ملف ٢ ميجا بيتغيّر ٥ مرات، وحجم clone جديد بعدها
kind=$1
git init -q --bare "$kind.git"; git init -q "$kind"; cd "$kind"; git remote add origin "../$kind.git"
if [ $kind = lfs ]; then git lfs track "*.psd" > /dev/null; git add .gitattributes; fi
for v in 1 2 3 4 5; do
  head -c 2097152 /dev/urandom > logo.psd      # بايتات عشوائية: زي الصور، مبتتضغطش
  git add .; git commit -qm "logo v$v"
done
git push -q origin main > /dev/null 2>&1; cd ..
git clone -q "$kind.git" "$kind-clone" 2> /dev/null
echo "$kind: .git في الـ clone = $(du -sm "$kind-clone/.git" | cut -f1)MB، و logo.psd = $(wc -c < "$kind-clone/logo.psd" | tr -d ' ') بايت"
~~~

~~~text sh size.sh plain ثم sh size.sh lfs
plain: .git في الـ clone = 11MB، و logo.psd = 2097152 بايت
lfs: .git في الـ clone = 3MB، و logo.psd = 2097152 بايت
~~~

العادي بينزّل الخمس نسخ. LFS بينزّل الأخيرة بس (٢ ميجا وشوية). الفرق بيكبر مع كل تعديل.

~~~bash
GIT_LFS_SKIP_SMUDGE=1 git clone lfs.git lfs2
wc -c < lfs2/logo.psd && cat lfs2/logo.psd
cd lfs2 && git lfs pull && wc -c < logo.psd
~~~

~~~text الناتج
132
version https://git-lfs.github.com/spec/v1
oid sha256:267f2348766d2f8037b2ee93703fc549fdcf24382fcddc00f85bae29f21b5b7b
size 2097152
2097152
~~~

- [[smudge]] هو اللي بيبدّل المؤشر بالملف. المتغير ده بيقوله «سيبه».
- [[git lfs pull --include="images/*"]] بيجيب فولدر واحد بس.
- **نفس المنظر من غير قصد:** لو فتحت صورة ولقيتها «تالفة»، افتحها كنص. لو أول سطر [[version https://git-lfs]]، يبقى LFS مش متسطّب على الجهاز ده: [[git lfs install && git lfs pull]].

**LFS ولا تخزين بره؟** لو الملف لازم يبقى على نسخة الكود (تصميم، أو بيانات اختبار): LFS. لو المستخدمين هم اللي بيرفعوه: تخزين زي S3، ومكانه مش في Git خالص.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`id() { git config user.name ali; git config user.email ali@example.com; }; ok="-c protocol.file.allow=always"
git init -q -b main theme; cd theme; id; echo old > t.css; git add .; git commit -qm v1; git tag v1.0; echo new > t.css; git commit -qam v2; git tag v1.1; cd ..
git init -q -b main site; cd site; id; git $ok submodule --quiet add ../theme themes/theme; git -C themes/theme checkout -q v1.0; git add .; git commit -qm theme; cd ..
git clone -q site ci; cd ci; echo "before: $(git submodule status | cut -c1)"; git $ok submodule --quiet update --init; echo "after: [$(git submodule status | cut -c1)] $(cat themes/theme/t.css)"
git -C themes/theme checkout -q v1.1; echo "moved: $(git submodule status | cut -c1)"; git diff --submodule=log | tail -n 1; git ls-tree HEAD themes/theme | cut -c1-13`, expect: [R`before: -`, R`after: [ ] old`, R`moved: +`, R`> v2`, R`160000 commit`] },
          ],
        }
      ]
    }
]);
