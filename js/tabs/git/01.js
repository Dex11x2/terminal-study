// كل درس هنا في مكان واحد:
//   cmd      اسم الأمر (ولازم يبقى فريد جوه التاب، لأن التقدم محفوظ بيه)
//   title    العنوان القصير، ودا اللي بيظهر كسؤال في «اختبرني»
//   desc     الشرح. الفقرات مفصولة بسطر فاضي، و [[كلام]] بيتعرض كـ code
//   example  المثال. كل سطر أمر، والسطور اللي بتبدأ بـ # تعليق
//   try      التجربة اللي تعملها بإيدك
//   flag     اختياري: "danger" أو "script" (من غير prompt) أو "keys" أو "term" أو "console"
//   mac      اختياري (bash بس): ["both"|"diff"|"linux", ملاحظة الماك]
//   deep     اختياري: why / how / when / mistakes
//   teach    اختياري: «الشرح خطوة بخطوة»: markdown صغير (## و ### و ~~~lang عنوان ... ~~~ و جداول | و - و 1. و > و ---). القواعد في README
//   lines    اختياري: شرح لكل سطر في المثال بالترتيب، من غير السطور الفاضية والتعليقات
//   sol      اختياري: حل التجربة والناتج المتوقع (بيظهر مقفول تحت «جرّب»)
//   solCode  اختياري: كود الحل، بيتعرض كـ مثال تحت الـ sol
//   check    اختياري: تمرين بيتصحح لوحده في الصفحة
//            JS:  { lang: "js", starter, tests: R`test("..", () => expect(x).toBe(y))`, solution }
//            SQL: { lang: "sql", setup: R`CREATE TABLE ...; INSERT ...`, starter, expect: [[...صفوف]] أو expectSql: R`استعلام مرجعي`, solution, ordered }
//            solution حل مرجعي مش بيظهر، و npm run check بيتأكد إنه بيعدّي الاختبارات. المتاح في tests: test و expect(x).toBe/toEqual/toThrow/toBeTruthy/toBeFalsy
// ولو محتاج تكتب ${ جوه R`...` اكتبها $__{ والصفحة بترجّعها.

TAB("git", {
  label: "git",
  prompt: "~/myapp (main)$ ",
  lab: R`mkdir -p ~/lab/gitlab && cd ~/lab/gitlab
git init`,
  labText: "Git بيشتغل بنفس الأوامر في bash و PowerShell و CMD. اعمل repo تجربة جوه lab وجرّب فيه كل حاجة، حتى الأوامر اللي بتمسح التاريخ، قبل ما تستخدمها على مشروع حقيقي.",
  levels: {
    "1": ["البداية", "تحفظ شغلك نقط وتشوف تاريخه والفرق بين كل نقطة"],
    "2": ["المتوسط", "تشتغل في branches وترفع على GitHub وتحل التعارضات"],
    "3": ["المتقدم", "تصلّح أي غلطة، وترجّع اللي اتمسح، وتنضّف التاريخ"]
  },
  categories: [
    {
      t: "أول مرة وأساس الشغل",
      l: 1,
      n: "Git بيشتغل بنفس الأوامر بالظبط في bash و PowerShell و CMD و zsh",
      time: R`حوالي ٩ ساعات (٨ دروس، وتمارينهم، و ٦ مشاريع بحلولها)`,
      goal: [
        R`تحوّل أي فولدر لـ repo، وتحفظ شغلك نقطة نقطة برسايل تتفهم بعد سنة.`,
        R`تقرا [[git status -s]] من غير ما تقف عند أي حرف، وتعرف بالظبط إيه اللي هيدخل الـ commit الجاي.`,
        R`تلاقي أي commit قديم، وتشوف إيه اللي اتغيّر فيه، وتجيب ملف بالشكل اللي كان عليه.`,
        R`تمنع [[.env]] و [[node_modules]] من الدخول، وتخرّجهم لو دخلوا بالغلط.`,
        R`تقرا رسايل Git المشهورة وتعرف المطلوب، بدل ما تمسح الفولدر وتبدأ من الأول.`,
      ],
      use: {
        work: R`كل يوم: [[status]]، و [[diff]]، و [[add]]، و [[commit]]. وأول سؤال في أي مشكلة («إيه اللي اتغيّر؟») إجابته هنا.`,
        cs: R`فكرة الـ snapshot: بدل ما تخزّن «الحالة دلوقتي»، تخزّن سلسلة حالات، كل واحدة ليها بصمة محسوبة من محتواها. نفس الفكرة في النسخ الاحتياطي وقواعد البيانات و Docker images.`,
        prog: R`هتكتب ٥ سكربتات صغيرة فوق Git: يوميات، وبداية مشروع نضيفة، وحفظ لإعدادات جهازك، وكل نسخ ملف واحد، وبرنامج نسخ لفولدر ورق فيه ١٣ فحص.`,
      },
      lab: R`mkdir -p ~/lab/git1 && cd ~/lab/git1
# كل تمرين في فولدر لوحده جوه هنا، عشان متجرّبش على مشروع حقيقي
mkdir try1 && cd try1 && git init
# السكربتات بتشتغل في bash: Git Bash على ويندوز، والترمنال على لينكس والماك
# الـ hashes اللي هتطلعلك غير اللي في الحلول: بتتحسب من اسمك والوقت كمان`,
      pre: [
        { to: "bash/cd", why: R`تدخل فولدر وتعرف انت فين` },
        { to: "bash/mkdir", why: R`تعمل فولدرات التجارب` },
        { to: "bash/echo", why: R`[[echo x > file]] بتستخدم في كل تمرين عشان تعمل ملف` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[day.sh]]: يومياتك في commits`, what: R`أمر واحد بيكتب سطر «عملت إيه» في ملف الشهر وبيحفظه. آخر اليوم تكتبه من غير كلام يعرضلك اللي عملته، وآخر الشهر معاك ملف جاهز للتقرير. من دروس «git add / commit» و «git log».`, done: R`سطرين اتسجلوا بأمرين، و [[bash day.sh]] من غير كلام بيعرضهم، و [[git log --oneline]] في فولدر اليوميات فيه ٢ commits.`, sol: R`## الشكل النهائي

~~~text
$ bash day.sh 'Read the git log lesson'
saved: Read the git log lesson
$ bash day.sh 'Fixed the cart total, 2 hours'
saved: Fixed the cart total, 2 hours
$ bash day.sh
02:49  Read the git log lesson
02:49  Fixed the cart total, 2 hours
~~~

وملف الشهر:

~~~text cat ~/diary/2026-12.md
# 2026-12
- 20 02:49 Read the git log lesson
- 20 02:49 Fixed the cart total, 2 hours
~~~

## الكود

~~~bash day.sh
#!/usr/bin/env bash
# day.sh "what I did": add a line to my diary and commit it. Without text: show today
dir=$__{DIARY:-$HOME/diary}
[ -d "$dir/.git" ] || git init -q "$dir"
cd "$dir" || exit 1

if [ $# -eq 0 ]; then
  git log --since=midnight --reverse --format='%ad  %s' --date=format:%H:%M
  exit
fi

file=$(date +%Y-%m).md
[ -f "$file" ] || echo "# $(date +%Y-%m)" > "$file"
echo "- $(date '+%d %H:%M') $*" >> "$file"
git add "$file" && git commit -qm "$*" && echo "saved: $*"
~~~

## الشرح

- **[[$__{DIARY:-$HOME/diary}]]:** لو فيه متغيّر اسمه [[DIARY]] استخدمه، وإلا [[diary]] في الـ home. كده تجرّب في فولدر تاني من غير ما تعدّل السكربت: [[DIARY=/tmp/d bash day.sh 'test']].
- **[[[ -d "$dir/.git" ] || git init]]:** الفولدر مش repo؟ اعمله. repo خلاص؟ متعملش حاجة. عشان كده أول مرة زي المرة المية.
- **[[$#]]:** عدد الكلمات اللي اتكتبت بعد السكربت. صفر يبقى انت عايز تتفرج مش تكتب.
- **[[$*]]:** كل الكلام في سطر واحد، حتى لو كتبته من غير علامات تنصيص.
- **[[git add "$file"]] مش [[git add .]]:** السكربت بيحفظ الملف اللي كتبه هو بس. لو عندك ملف تاني في الفولدر مش هيدخل في سكات.
- **[[--since=midnight]]:** من أول النهارده. و [[--reverse]] بيخلي الأقدم فوق، زي ما بتتقرا اليوميات.

**الغلط الشائع:** تحط اليوميات جوه repo الشغل. دي حاجة شخصية، ومكانها repo لوحدها على جهازك.` },
        { lvl: 'صغير', t: R`[[start-project.sh]]: مشروع جديد يبدأ نضيف`, what: R`كل مشروع جديد محتاج نفس الخمس حاجات: فولدر، و README، و [[.gitignore]]، و [[git init]]، وأول commit. سكربت بيعملهم في ثانية، وبيرفض لو الاسم غلط أو الفولدر موجود أو انت واقف جوه repo تاني.`, done: R`[[bash start-project.sh menu]] بيطلّع فولدر فيه commit واحد بملفين، وتشغيله تاني بيرفض من غير ما يلمس حاجة.`, sol: R`## الشكل النهائي

~~~text bash start-project.sh menu 'Menu page for a small cafe'
ready: cd menu
094ba9c Start menu
 .gitignore | 14 ++++++++++++++
 README.md  |  7 +++++++
 2 files changed, 21 insertions(+)
~~~

~~~text التلات رفضات
$ bash start-project.sh menu
menu is already here, nothing was touched
$ bash start-project.sh 'My Shop'
usage: start-project.sh NAME   (small letters, numbers and -)
$ cd menu; bash ../start-project.sh x
you are inside another repo: /home/ahmed/lab/menu
~~~

## الكود

~~~bash start-project.sh
#!/usr/bin/env bash
# start-project.sh NAME ["one line about it"]: a new folder that starts clean, with its first commit
name=$1 about=$__{2:-"TODO: one line about this project"}
case $name in
  "" | *[!a-z0-9-]*) echo "usage: start-project.sh NAME   (small letters, numbers and -)"; exit 1 ;;
esac
[ -e "$name" ] && { echo "$name is already here, nothing was touched"; exit 1; }
git rev-parse --show-toplevel > /dev/null 2>&1 && { echo "you are inside another repo: $(git rev-parse --show-toplevel)"; exit 1; }

mkdir "$name" && cd "$name" || exit 1
printf '# %s\n\n%s\n\n## Run\n\nTODO\n' "$name" "$about" > README.md
printf '%s\n' '# secrets' '.env' '.env.*' '!.env.example' '' '# can be rebuilt' 'node_modules/' 'dist/' 'coverage/' '' '# noise' '*.log' '.DS_Store' 'Thumbs.db' > .gitignore
git init -q && git add . && git commit -qm "Start $name" || { echo "no commit: check git config user.name and user.email"; exit 1; }
echo "ready: cd $name"
git log --oneline --stat
~~~

## الشرح

- **الاسم:** [[*[!a-z0-9-]*]] معناها «فيه أي حرف غير الصغير والأرقام والشرطة». مسافة أو حرف كبير في اسم فولدر بيعمل مشاكل بعدين في الروابط وعلى لينكس.
- **[[[ -e "$name" ] ]] قبل أي حاجة:** كل الفحوصات فوق [[mkdir]]. لو فيه رفض، مفيش نص فولدر اتعمل.
- **[[git rev-parse --show-toplevel]]:** بيطبع الفولدر الأساسي للـ repo اللي انت جواه، وبيفشل لو انت برا. هنا الفشل هو المطلوب.
- **[[.env.*]] وبعدها [[!.env.example]]:** امنع كل ملفات الأسرار، واسمح بالنموذج الفاضي اللي بيوري زميلك المتغيّرات المطلوبة.
- **ليه [[.gitignore]] في أول commit؟** لأنه مبيأثرش على ملف دخل خلاص. أرخص وقت تكتبه قبل أول [[git add .]].

**الغلط الشائع:** تنسخ [[.gitignore]] من النت فيه ٢٠٠ سطر لكل لغات الدنيا. ١٠ سطور فاهمهم أحسن، وبتزوّد لما تحتاج.` },
        { lvl: 'متوسط', t: R`[[save-dots.sh]]: إعدادات جهازك في repo`, what: R`[[.bashrc]] و [[.gitconfig]] وإعدادات VS Code: بتتعب فيهم شهور وبيضيعوا مع أول فورمات. سكربت بينسخهم من لستة لـ repo، وبيوريك اللي اتغيّر من آخر مرة، وبيرفض ينسخ ملف فيه token.`, done: R`أول تشغيلة بتحفظ، والتانية بتقول [[nothing changed]]، ولما تعدّل سطر في [[.bashrc]] التالتة بتوري السطر ده بس. والملف اللي فيه [[API_TOKEN=]] مدخلش.`, sol: R`## الشكل النهائي

~~~text أول مرة
skip   .vimrc (not on this machine)
REFUSE .profile (there is a secret in it)
 files.txt                      |  6 ++++++
 home/.bashrc                   |  1 +
 home/.config/app/settings.json |  1 +
 home/.gitconfig                |  2 ++
 save-dots.sh                   | 18 ++++++++++++++++++
 5 files changed, 28 insertions(+)
saved
~~~

~~~text تاني مرة، من غير تعديل
skip   .vimrc (not on this machine)
REFUSE .profile (there is a secret in it)
nothing changed
~~~

وبعد ما زوّدنا alias في [[.bashrc]] وشغّلناه تالت مرة:

~~~text git show --format=%s
Settings from laptop, 2026-12-20

diff --git a/home/.bashrc b/home/.bashrc
index 7cc1bf6..127ce24 100644
--- a/home/.bashrc
+++ b/home/.bashrc
@@ -1 +1,2 @@
 alias ll='ls -la'
+alias gs='git status -s'
~~~

## الملفات

~~~text
dots/
  save-dots.sh
  files.txt          اللي هيتنسخ، سطر لكل ملف
  home/              السكربت بيعمله: النسخ بنفس الترتيب
~~~

~~~text files.txt
# paths from the home folder
.bashrc
.gitconfig
.config/app/settings.json
.vimrc
.profile
~~~

~~~bash save-dots.sh
#!/usr/bin/env bash
# save-dots.sh: copy my settings files into this repo, show what changed, and commit
# files.txt: one path per line, starting from the home folder
cd "$(dirname "$0")" || exit 1
[ -d .git ] || git init -q

while read -r path; do
  case $path in "" | "#"*) continue ;; esac
  if [ ! -f "$HOME/$path" ]; then echo "skip   $path (not on this machine)"; continue; fi
  if grep -qE 'PRIVATE KEY|(TOKEN|PASSWORD|SECRET)[A-Z_]*=.' "$HOME/$path"; then echo "REFUSE $path (there is a secret in it)"; continue; fi
  mkdir -p "home/$(dirname "$path")"
  cp "$HOME/$path" "home/$path"
done < files.txt

git add .
if git diff --staged --quiet; then echo "nothing changed"; exit; fi
git diff --staged --stat
git commit -qm "Settings from $(hostname), $(date +%F)" && echo "saved"
~~~

## الشرح

- **اللستة في ملف لوحدها:** عشان تزوّد ملف من غير ما تلمس الكود. و [[case $path in "" | "#"*)]] بيعدّي السطر الفاضي والتعليق.
- **الفحص قبل النسخ:** [[grep -q]] بيدوّر وميطبعش، بيرد بنجح أو فشل بس. لاحظ إنه بيقول **اسم** الملف ومبيطبعش السطر اللي فيه السر.
- **[[git diff --staged --quiet]]:** بيرد «فيه فرق ولا لأ» من غير كلام. من غيره، [[git commit]] هيقع كل مرة مفيش فيها جديد.
- **[[git add .]] مرة واحدة في الآخر:** Git هو اللي بيعرف إيه اتغيّر. السكربت بينسخ كل حاجة كل مرة ومبيقارنش بنفسه.
- **الرجوع على جهاز جديد:** [[cp home/.bashrc ~/]]. مقصود يفضل بإيدك: سكربت بيكتب فوق إعدادات جهاز شغال محتاج حذر أكتر.

جرّبه الأول بفولدر home وهمي زي اللي فوق: [[HOME=$PWD/home bash dots/save-dots.sh]] بتغيّر الـ home للأمر ده بس.

**الغلط الشائع:** تضيف [[.ssh]] كله للستة. المفتاح الخاص ميتحطش في repo، حتى لو private. السكربت بيرفضه ([[PRIVATE KEY]])، بس متعتمدش على السكربت لوحده.` },
        { lvl: 'متوسط', t: R`[[all-versions.sh]]: كل نسخ ملف واحد، لحد ميعرفش Git`, what: R`العميل أو المدير بيقول «ابعتلي كل نسخ العرض ده». هو معندوش Git ومش هيفتح [[git log]]. سكربت بيطلّع كل نسخة ملف عادي، مترقّم، وفي اسمه التاريخ والرسالة.`, done: R`ملف اتعدّل ٣ مرات واتمسح مرة بيطلع ٣ ملفات وسطر بيقول اتمسح إمتى، وكل ملف محتواه نسخته بالظبط.`, sol: R`## الشكل النهائي

~~~text bash ../all-versions.sh offer.txt
01-2026-12-20-First-offer.txt
02-2026-12-20-Discount-after-the-call.txt
03-2026-12-20: deleted here (Offer is closed)
04-2026-12-20-Offer-is-open-again.txt
~~~

~~~text cat versions/02*
Price: 900
~~~

## الكود

~~~bash all-versions.sh
#!/usr/bin/env bash
# all-versions.sh FILE: every version of one file, as normal files anybody can open
file=$1
[ -n "$(git log --oneline -- "$file" 2> /dev/null)" ] || { echo "no history for: $file"; exit 1; }
mkdir -p versions
ext=$__{file##*.}
n=0
git log --reverse --format='%h %ad %s' --date=short -- "$file" | while read -r hash day message; do
  n=$((n + 1)); number=$(printf %02d "$n")
  if ! git cat-file -e "$hash:./$file" 2> /dev/null; then echo "$number-$day: deleted here ($message)"; continue; fi
  name="$number-$day-$(echo "$message" | tr ' /:' '---' | cut -c1-30).$ext"
  git show "$hash:./$file" > "versions/$name" && echo "$name"
done
~~~

## الشرح

- **[[git log -- FILE]]:** الـ commits اللي لمست الملف ده بس. الـ commit بتاع [[other.txt]] مظهرش. و [[--]] بتفصل الخيارات عن أسامي الملفات، فاسم غريب للملف ميتفهمش غلط.
- **[[git show HASH:./FILE]]:** محتوى الملف زي ما كان في الـ commit ده. النقطتين بين الـ hash والمسار. و [[./]] معناها «من الفولدر اللي أنا فيه»، من غيرها المسار بيتحسب من أول الـ repo.
- **[[git cat-file -e]]:** «موجود؟» من غير ما يطبع. الـ commit اللي مسح الملف بيظهر في التاريخ، بس الملف مش جواه، ومن غير الفحص ده هيطلعلك ملف فاضي اسمه نسخة.
- **[[read -r hash day message]]:** أول كلمة، تاني كلمة، والباقي كله في آخر متغيّر. عشان كده الرسالة في آخر الـ [[--format]].
- **[[tr ' /:' '---']]:** المسافة والـ [[/]] والـ [[:]] مينفعوش في اسم ملف على ويندوز.

**الغلط الشائع:** تنسى إن فولدر [[versions]] نفسه ممكن يتعمله commit. زوّده في [[.gitignore]].` },
        { lvl: 'كبير', t: R`[[snap.sh]]: نسخ لفولدر الورق، لحد مش مبرمج`, what: R`حد من العيلة أو المكتب عنده فولدر عروض وعقود وبيحفظ [[final]] و [[final2]]. اعمله برنامج بأربع أوامر بس: احفظ نسخة، وإيه اللي اتغيّر، وهات اللستة، ورجّعلي الملف زي ما كان في نسخة رقم كذا. تحته Git، وهو ميشوفوش.`, done: R`[[bash test.sh]] بيقول [[13 passed, 0 failed]]، و [[get]] بيجيب النسخة القديمة جنب الحالية من غير ما يلمسها، وملفات Word المؤقتة ([[~$]]) مبتتحفظش.`, ext: R`زوّد [[snap.sh diff N FILE]] للملفات النصية، وبعد ما تخلص مستوى الـ remote خليه يرفع نسخة على فلاشة.`, sol: R`## الشكل النهائي

~~~text يوم شغل عادي
$ bash ../snap.sh save 'first offer'
version 1 saved (2 files)
$ bash ../snap.sh changed
changed offer.txt
new     notes.txt
$ bash ../snap.sh save
version 2 saved (2 files)
$ bash ../snap.sh list
1  2026-12-20 02:49  first offer
2  2026-12-20 02:49  notes.txt, offer.txt
3  2026-12-20 02:49  remove notes
$ bash ../snap.sh get 1 offer.txt; cat 'offer (v1).txt'
offer (v1).txt
price 100
~~~

~~~text bash test.sh
13 passed, 0 failed
~~~

## ترتيب البناء

1. [[save]] لوحده: [[git init]] لو أول مرة، و [[add]]، و [[commit]]. جرّبه.
2. [[list]]: الترقيم من الأقدم، عشان «نسخة ٢» تفضل نسخة ٢ للأبد.
3. [[get]]: يكتب ملف **جديد** جنب الحالي. مفيش أمر هنا بيكتب فوق شغل.
4. الرفض: home كله، أو جوه repo تاني، أو ملف فوق ٥٠ ميجا.
5. [[test.sh]] بعد كل خطوة.

~~~text
tools/
  snap.sh
  test.sh
~~~

~~~bash snap.sh
#!/usr/bin/env bash
# snap.sh: versions of a normal folder (offers, contracts, reports), with git underneath
#   snap.sh save ["what changed"]    keep a version
#   snap.sh changed                  what is different since the last version
#   snap.sh list [FILE]              all versions, or the versions that touched FILE
#   snap.sh get N FILE               bring FILE as it was in version N, next to the current one
g() { git -c core.quotePath=false "$@"; }
stop() { echo "snap: $1" >&2; exit 1; }
versions() { g log --reverse --format=%h; }

start() {                                  # first time here: make the repo
  [ "$PWD" != "$HOME" ] || stop "this is your whole home folder. Go into the folder you want to keep"
  git init -q || stop "git init failed"
  printf '%s\n' '~$*' '*.tmp' '.DS_Store' 'Thumbs.db' 'desktop.ini' > .gitignore
}

case $1 in save | changed | list | get) ;; *) sed -n '2,6s/^# \{0,1\}//p' "$0"; exit 1 ;; esac
if git rev-parse --show-prefix > /dev/null 2>&1; then
  [ -z "$(git rev-parse --show-prefix)" ] || stop "this folder is inside another repo: $(git rev-parse --show-toplevel)"
elif [ "$1" = save ]; then start
else stop "no versions here yet. Start with: snap.sh save"; fi

case $1 in
  save)
    big=$(find . -path ./.git -prune -o -type f -size +50M -print)
    [ -z "$big" ] || stop "too big to keep every version of: $big"
    g add -A
    count=$(g diff --staged --name-only | wc -l)
    [ "$count" -gt 0 ] || { echo "nothing changed"; exit 0; }
    g commit -qm "$__{2:-$(g diff --staged --name-only | head -3 | paste -sd, - | sed 's/,/, /g')}" || stop "not saved: run git config --global user.name and user.email first"
    echo "version $(($(versions | wc -l))) saved ($((count)) files)" ;;
  changed)
    g status -s | sed -e 's/^??/new    /' -e 's/^ M/changed/' -e 's/^ D/deleted/' ;;
  list)
    n=0
    touched=" $(g log --format=%h -- $__{2:+"$2"} | paste -sd' ' -) "
    versions | while read -r hash; do
      n=$((n + 1))
      case $touched in *" $hash "*) echo "$n  $(g log -1 --format='%ad  %s' --date=format:'%Y-%m-%d %H:%M' "$hash")" ;; esac
    done ;;
  get)
    hash=$(versions | sed -n "$__{2}p" 2> /dev/null)
    [ -n "$hash" ] && [ -n "$3" ] || stop "usage: snap.sh get N FILE   (N from snap.sh list)"
    g cat-file -e "$hash:$3" 2> /dev/null || stop "$3 was not there in version $2"
    copy="$__{3%.*} (v$2).$__{3##*.}"
    [ ! -e "$copy" ] || stop "$copy is already here"
    g show "$hash:$3" > "$copy" && echo "$copy" ;;
esac
~~~

~~~bash test.sh
#!/usr/bin/env bash
# test.sh: tries snap.sh in an empty temporary folder
snap="$(cd "$(dirname "$0")" && pwd)/snap.sh"
work=$(mktemp -d) && cd "$work" || exit 1
pass=0 fail=0
check() {                                  # check "name" "what we got" "what we want in it"
  case $2 in *"$3"*) pass=$((pass + 1)) ;; *) fail=$((fail + 1)); echo "FAIL $1: got [$2]" ;; esac
}

check "list before save"    "$(bash "$snap" list 2>&1)"                "no versions here yet"
echo "price 100" > offer.txt; echo lock > '~$offer.docx'
check "first save"          "$(bash "$snap" save 'first offer')"       "version 1 saved (2 files)"
check "nothing changed"     "$(bash "$snap" save)"                     "nothing changed"
echo "price 90" > offer.txt; echo notes > "ملاحظات العميل.txt"
check "changed"             "$(bash "$snap" changed)"                  "changed offer.txt"
check "arabic name"         "$(bash "$snap" changed)"                  "ملاحظات العميل.txt"
check "second save"         "$(bash "$snap" save)"                     "version 2 saved"
check "list one file"       "$(bash "$snap" list offer.txt | wc -l)"   "2"
bash "$snap" get 1 offer.txt > /dev/null
check "old version"         "$(cat 'offer (v1).txt')"                  "price 100"
check "current is the same" "$(cat offer.txt)"                         "price 90"
check "no overwrite"        "$(bash "$snap" get 1 offer.txt 2>&1)"     "already here"
check "file not there"      "$(bash "$snap" get 1 'ملاحظات العميل.txt' 2>&1)" "was not there in version 1"
check "bad number"          "$(bash "$snap" get 9 offer.txt 2>&1)"     "usage"
case $(git ls-files) in *'~$'*) fail=$((fail + 1)); echo "FAIL the lock file was saved" ;; *) pass=$((pass + 1)) ;; esac
echo "$pass passed, $fail failed   (folder: $work)"
[ "$fail" -eq 0 ]
~~~

## الشرح

- **[[g()]]:** كل أوامر git بتعدّي من هنا عشان [[core.quotePath=false]]. من غيرها اسم ملف عربي بيطلع [[\331\205...]].
- **[[versions | sed -n "$__{2}p"]]:** قايمة الـ hashes من الأقدم، وخد السطر رقم N. كده الشخص بيقول «٢» ومش محتاج يعرف يعني إيه hash.
- **[[git rev-parse --show-prefix]]:** مسارك من أول الـ repo. فاضي يعني انت في أوله، وده المطلوب. مش فاضي يعني الفولدر ده جزء من repo أكبر، ولو كمّلنا هنحفظ حاجات مش بتاعتنا.
- **[[git add -A]]:** الجديد والمتعدّل والمتمسح. برنامج نسخ لازم يسجّل المسح كمان.
- **الرسالة التلقائية:** مكتبش حاجة؟ أول ٣ أسامي ملفات. أحسن من [[update]].
- **[['~$*']]:** ملف القفل اللي Word بيعمله وهو مفتوح. بين علامتين مفردتين عشان الشل ميلمسش [[$*]].
- **الاختبار في [[mktemp -d]]:** فولدر مؤقت جديد كل مرة، فعمره ما يلمس شغلك. وبيطبع مكانه عشان تبص فيه لو حاجة وقعت.

## خلي بالك وانت بتبني

- **اسم الأمر بيتفحص الأول.** أول نسخة كانت بتفحص الـ repo قبله، فـ [[snap.sh]] من غير أمر في فولدر جديد كان هيقول «no versions here yet» بدل ما يعرض الاستخدام.
- **[[paste -sd, -]]:** الـ [[-]] في الآخر معناها «اقرا من الـ pipe». على لينكس ممكن تنساها، وعلى الماك لازمة.
- **اختبار «ميكتبش فوق ملف» اتنين مش واحد:** الرسالة طلعت، والملف الحالي محتواه زي ما هو. الرسالة لوحدها مش دليل.

**حدوده:** Git بيخزّن نسخة كاملة تقريبًا من كل ملف Word أو صورة في كل حفظ، فهو مناسب لورق ومستندات، مش لفيديوهات. وده نسخ على **نفس الجهاز**: الهارد يبوظ، كله يروح. نسخة على فلاشة أو سيرفر آخر تمرين في درس «git remote / push / pull».` },
        { lvl: 'فكرة', t: R`الـ CV بتاعك بتاريخه`, what: R`كل شركة بتبعتلها نسخة متعدّلة من الـ CV، وبعد شهر بيكلموك ومش فاكر بعتلهم أنهي واحدة. اكتبه Markdown في repo، وخلي كل تقديم متسجّل معاه الـ hash. انت اللي تقرر الشكل والملفات.`, done: R`تقدر ترد على «أنا بعت إيه للشركة دي؟» و «إيه اللي اتغيّر من ساعتها؟» بأمرين.`, ext: R`طلّعه PDF بـ [[pandoc]] أو من المتصفح، واكتب الـ hash بخط صغير في آخر الصفحة.`, sol: R`## نسخة نموذجية

ملفين: [[cv.md]] فيه الـ CV، و [[sent.md]] سطر لكل تقديم.

~~~text كل كلمة اتغيّرت عشان شركة معيّنة: git diff --word-diff cv.md
diff --git a/cv.md b/cv.md
index 73dc558..24df57a 100644
--- a/cv.md
+++ b/cv.md
@@ -1,7 +1,7 @@
# Ahmed Ali

[-Frontend-]{+React+} developer, 2 years.

## Skills

[-HTML, CSS, JavaScript-]{+React, JavaScript, Git+}
~~~

~~~bash لما تقدّم على شركة
git commit -am 'CV for Nour Cafe: React first'
echo "2026-12-20 | Nour Cafe | $(git rev-parse --short HEAD)" >> sent.md
git add sent.md && git commit -m 'Sent to Nour Cafe'
~~~

~~~text sent.md
2026-12-20 | Nour Cafe | 3798c6c
~~~

بعد شهر اتصلوا، وانت عدّلت الـ CV تاني:

~~~text أنا بعت إيه؟ git show 3798c6c:cv.md
# Ahmed Ali

React developer, 2 years.

## Skills

React, JavaScript, Git
~~~

~~~text وإيه اللي اتغيّر من ساعتها؟ git diff --word-diff 3798c6c HEAD -- cv.md
React developer, [-2-]{+3+} years.

## Skills

React, [-JavaScript,-]{+TypeScript,+} Git
~~~

## ليه التصميم ده؟

- **ملف واحد بيتغيّر، مش فولدر لكل شركة:** نسخة لكل شركة معناها إن تصليح رقم التليفون محتاج يتعمل ١٠ مرات. التاريخ هو اللي شايل النسخ.
- **الـ hash في ملف، مش في دماغك:** الـ commit بتاع الـ CV الأول، وبعده السطر اللي بيشاور عليه. مينفعش العكس: الـ hash مبيتعرفش قبل الـ commit.
- **[[--word-diff]]:** الـ diff العادي بيوريك السطر كله مرتين. هنا الكلمة نفسها: [[[-old-] ]] و [[{+new+}]].
- **Markdown مش Word:** [[git diff]] على docx بيقول [[Binary files differ]].

لو رفعته على GitHub خليه private: فيه تليفونك وعنوانك.` },
      ],
      items: [
        {
          cmd: "مقدمة Git و GitHub",
          title: "Git بيعمل إيه، وإيه الفرق بينه وبين GitHub؟",
          desc: R`من غير Git، الواحد بيحفظ نسخ مشروعه كده: [[project_final]] وبعدين [[project_final_v2]] وبعدين [[project_final_really]]. ولو عايز يرجع لكود الأسبوع اللي فات مش عارف أنهي نسخة، ولو شغال مع حد بيبعتوا zip لبعض والتعديلات بتضيع.

[[Git]] برنامج على جهازك اسمه version control: كل ما توصل لنقطة كويسة، بتاخد «لقطة» من المشروع اسمها [[commit]]، معاها رسالة بتقول عملت إيه. وبعدين تقدر ترجع لأي commit، أو تقارن بين اتنين، أو تعرف مين غيّر سطر معين وإمتى.

[[GitHub]] حاجة تانية: موقع بيستضيف نسخة من الـ repository بتاعك على النت، عشان تشاركه مع فريقك، أو تعمل Pull Request، أو تعرضه في الـ portfolio. Git شغال على جهازك من غير نت خالص، و GitHub (أو GitLab أو Bitbucket) مجرد مكان بترفع عليه.

الملف بيعدّي بـ ٣ أماكن قبل ما يتحفظ:
• الـ working directory: الملفات اللي بتعدّلها في VS Code.
• الـ staging area: بتختار فيها اللي هيدخل في الـ commit الجاي، بـ [[git add]].
• الـ repository: الـ commits اللي اتسجلت فعلًا، بـ [[git commit]].

الدرس ده جولة سريعة. كل أمر ليه درس لوحده في القسم ده بالترتيب: «git config» (تعرّف نفسك)، و «git init / clone»، و «git status»، و «git add / commit»، و «git log»، و «git diff» (الفرق قبل الحفظ)، و «.gitignore» (ملفات Git ميشوفهاش). والـ branches والرفع على GitHub بـ push و pull في المستوى اللي بعده.`,
          example: R`# اتأكد إن Git متسطّب
git --version

# هات نسخة من repo صغير على GitHub وادخل الفولدر بتاعه
git clone https://github.com/octocat/Hello-World
cd Hello-World

# الحالة دلوقتي، وآخر ٣ commits
git status
git log --oneline -n 3`,
          try: R`افتح الترمنال في أي فولدر مش مشروع (زي Desktop) واكتب [[git status]] الأول، واقرا الرسالة. بعدين نفّذ أوامر المثال بالترتيب. وفي الآخر افتح [[https://github.com/octocat/Hello-World/commits]] في المتصفح وقارن الـ commits اللي هناك باللي طلعلك في الترمنال.`,
          deep: {
            why: R`تقريبًا كل شركة برمجة بتستخدم Git. كل feature بتتعمل في branch، والكود بيتراجع في Pull Request قبل ما يدخل، ولو حصل bug بعد نزول نسخة بترجع للـ commit اللي قبله. ولوحدك كمان: Git هو اللي بيخليك تجرّب بجرأة، لأنك دايمًا تقدر ترجع.`,
            how: R`أول ما تعمل [[git init]] أو [[git clone]]، Git بيعمل فولدر مخفي اسمه [[.git]] جوه المشروع. ده فيه كل التاريخ: كل commit محفوظ بمحتوى الملفات وقتها، واسمه hash (زي [[7fd1a60]]، ودي أول ٧ حروف من الاسم الكامل). لو مسحت [[.git]]، الملفات بتفضل بس التاريخ كله بيروح.

عشان كده [[git status]] برا أي repo بيقولك [[not a git repository]]: Git بيدوّر على [[.git]] في الفولدر الحالي واللي فوقه، ومش لاقيه.

الملف بيبقى في حالة من دول: [[untracked]] (جديد و Git مش متابعه)، أو [[modified]] (اتعدل بعد آخر commit)، أو [[staged]] (اتعمله add ومستني الـ commit)، أو متحفظ في commit ومتغيرش.`,
            when: "من أول يوم في أي مشروع، حتى لو لوحدك. اعمل commit مع كل خطوة صغيرة خلصت (صفحة اشتغلت، bug اتصلح)، مش مرة واحدة في آخر الأسبوع.",
            mistakes: R`تفتكر Git و GitHub حاجة واحدة، فتفتكر إنك محتاج نت عشان تعمل commit. تكتب أوامر Git في فولدر غير فولدر المشروع فيطلعلك [[not a git repository]]. وتعمل commit واحد كبير فيه ٢٠٠ ملف ورسالته [[updates]]: بعدين مش هتعرف ترجع لحاجة بعينها.`
          },
          teach: R`## الأول: المثال بيعمل إيه؟

المثال ٤ خطوات: نتأكد إن Git متسطّب، وننزّل repo صغير حقيقي من GitHub، وندخل فولدره، ونسأل Git عن حالته وتاريخه. الأوامر دي نفسها بالحرف في bash و PowerShell و CMD، لأن [[git]] برنامج واحد بيتنادى من أي ترمنال. كل الناتج تحت اتشغّل فعلًا على ويندوز 11 (Git 2.56)، والأرقام على لينكس من أوبونتو 24.04 جوه Docker.

---

## ١. [[git --version]]

[[--version]] فلاج موجود في أغلب البرامج: «قولي نسختك». لو طبع رقم، يبقى Git متسطّب والترمنال لاقيه.

~~~bash
git --version
~~~

~~~text الناتج على ويندوز
git version 2.56.0.windows.1
~~~

~~~text الناتج على أوبونتو 24.04
git version 2.43.0
~~~

[[windows.1]] معناها إنها نسخة Git for Windows (Git متجهز لويندوز ومعاه Git Bash). ولو طلعلك [[command not found]] أو [[is not recognized]] يبقى Git مش متسطّب، أو متسطّب والترمنال اتفتح قبل التسطيب: اقفله وافتحه تاني.

---

## ٢. قبل ما ندخل أي repo: [[git status]] برا

ده مش في المثال بس هو أول حاجة في «جرّب»، ومهم تشوفه:

~~~text الناتج في فولدر عادي
fatal: not a git repository (or any of the parent directories): .git
~~~

- [[fatal]] يعني Git وقف ومعملش حاجة.
- [[not a git repository]] يعني الفولدر ده مش مشروع Git.
- [[(or any of the parent directories): .git]] يعني Git دوّر على فولدر اسمه [[.git]] هنا، وفي اللي فوقه، واللي فوقه، لحد أول الديسك، وملقاش.

يعني «repo» = فولدر جواه (أو فوقه) فولدر مخفي اسمه [[.git]]. ده كل السر.

---

## ٣. [[git clone https://github.com/octocat/Hello-World]]

### الحتت

| الحتة | معناها |
|---|---|
| [[git clone]] | انسخ repo موجود بكل تاريخه لجهازي |
| [[https://github.com/]] | الموقع اللي عليه الـ repo |
| [[octocat]] | اسم الحساب (ده حساب GitHub الرسمي للتجارب) |
| [[Hello-World]] | اسم الـ repo، وبيبقى اسم الفولدر اللي هيتعمل |

~~~text الناتج
Cloning into 'Hello-World'...
~~~

ولو بصّيت جوه الفولدر بـ [[ls -a]] (الـ [[-a]] بتوري الملفات المخفية اللي بتبدأ بنقطة):

~~~text الناتج
.
..
.git
README
~~~

[[README]] ده ملف المشروع الوحيد. و [[.git]] فيه التاريخ كله: كل الـ commits، والـ branches، ومنين اتنزّل. الـ repo ده عام، فمش محتاج تسجيل دخول.

---

## ٤. [[cd Hello-World]]

[[cd]] (change directory) بتدخلك الفولدر. لازم، لأن أوامر Git بتشتغل على الـ repo اللي انت واقف جواه.

---

## ٥. [[git status]] جوه الـ repo

~~~text الناتج
On branch master
Your branch is up to date with 'origin/master'.

nothing to commit, working tree clean
~~~

| السطر | معناه |
|---|---|
| [[On branch master]] | انت على الـ branch اللي اسمها master (repo قديم، الجديدة غالبًا main) |
| [[up to date with 'origin/master']] | نسختك زي آخر نسخة نزلت من GitHub. [[origin]] اسم المكان اللي نزلت منه |
| [[nothing to commit]] | مفيش حاجة جديدة تتحفظ |
| [[working tree clean]] | ولا ملف اتغير عن آخر commit |

[[working tree]] (أو working directory) هي الملفات اللي انت شايفها وبتعدّلها.

---

## ٦. [[git log --oneline -n 3]]

- [[git log]]: اعرض التاريخ، الأحدث فوق.
- [[--oneline]]: كل commit في سطر واحد بدل ٥ سطور.
- [[-n 3]]: آخر ٣ بس.

~~~text الناتج
7fd1a60 Merge pull request #6 from Spaceghost/patch-1
7629413 New line at end of file. --Signed off by Spaceghost
553c207 first commit
~~~

أول كلمة في كل سطر هي الـ **hash**: بصمة الـ commit. الكامل ٤٠ حرف (أرقام وحروف من a لـ f)، و Git بيعرض أول ٧ بس لأنهم كفاية يميّزوه. وبعده رسالة الـ commit اللي صاحبها كتبها. افتح صفحة الـ commits على GitHub هتلاقي نفس الـ hashes بالظبط، لأنها نفس الـ commits.

---

## ٧. Git مش GitHub

| | Git | GitHub |
|---|---|---|
| هو إيه | برنامج على جهازك | موقع على النت |
| محتاج نت؟ | لأ، commit و log و diff كلهم أوفلاين | آه |
| بيعمل إيه | بيحفظ التاريخ في [[.git]] | بيستضيف نسخة من الـ repo، و Pull Requests و Issues |
| بدايل | مفيش، هو المعيار | GitLab و Bitbucket |

والملف بيعدّي على ٣ أماكن قبل ما يتحفظ:

| المكان | إزاي يوصله |
|---|---|
| working directory | بتعدّل الملف في المحرر |
| staging area | [[git add]] |
| repository (جوه [[.git]]) | [[git commit]] |

---

## الخلاصة

~~~text
git --version   Git متسطّب؟
git clone URL   نزّل repo بتاريخه في فولدر جديد
cd FOLDER       ادخل الـ repo قبل أي أمر Git
git status      انت فين، وإيه اللي اتغير
git log         التاريخ، والـ hash بصمة كل commit
.git            ده الـ repo نفسه، امسحه يضيع التاريخ
~~~`,
          lines: [
            R`بيطبع نسخة Git. لو طلعلك [[command not found]] يبقى Git مش متسطّب.`,
            R`بينزّل الـ repo كله بتاريخه في فولدر جديد اسمه [[Hello-World]] (تفاصيله في درس «git init / clone»).`,
            R`تدخل الفولدر، لأن أوامر Git بتشتغل على الـ repo اللي انت واقف فيه.`,
            R`انت على أنهي branch، وفيه ملفات اتغيرت ولا لأ.`,
            R`آخر ٣ commits، كل واحد في سطر: الـ hash المختصر والرسالة.`
          ],
          sol: R`[[git status]] برا أي repo بيطبع:
[[fatal: not a git repository (or any of the parent directories): .git]]

وبعدين أوامر المثال:
[[git version 2.43.0]] (رقمك ممكن يختلف)
[[git status]] جوه Hello-World:
[[On branch master]]
[[Your branch is up to date with 'origin/master'.]]
[[nothing to commit, working tree clean]]

الـ branch هنا اسمه [[master]] لأن الـ repo ده قديم. المشاريع الجديدة غالبًا [[main]]. و [[working tree clean]] معناها مفيش ولا ملف متغير عن آخر commit.

[[git log --oneline -n 3]]:
[[7fd1a60 Merge pull request #6 from Spaceghost/patch-1]]
[[7629413 New line at end of file. --Signed off by Spaceghost]]
[[553c207 first commit]]
الأحدث فوق. ونفس الـ hashes دي هتلاقيها على صفحة الـ commits في GitHub، لأنها نفس الـ commits بالظبط.`,
          ref: [
            { t: "Pro Git: What is Git?", url: "https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F" },
            { t: "git-scm: gitglossary", url: "https://git-scm.com/docs/gitglossary" },
            { t: "GitHub Docs: About GitHub and Git", url: "https://docs.github.com/en/get-started/start-your-journey/about-github-and-git" },
          ],
          practice: [
            { lvl: 'سريع', t: R`صح ولا غلط، وليه: (١) من غير نت مينفعش أعمل commit. (٢) مسحت فولدر [[.git]]، فملفات المشروع راحت. (٣) [[git clone]] بينزّل آخر نسخة بس. (٤) عملت commit، فلو اللابتوب اتسرق شغلي في أمان.`, done: R`أربع إجابات كلها «غلط»، وكل واحدة جنبها السبب في سطر.`, sol: R`1. **غلط.** الـ commit بيتكتب في [[.git]] على جهازك. النت محتاجينه للرفع والتنزيل بس.
2. **غلط.** الملفات بتفضل، التاريخ هو اللي بيروح:

~~~text ls -a بعد مسح .git، وبعدها git log
.
..
README
fatal: not a git repository (or any of the parent directories): .git
~~~

3. **غلط.** بينزّل التاريخ كله. عشان كده [[git log]] بيشتغل بعده من غير نت.
4. **غلط، ودي أغلى واحدة.** الـ commit على نفس الهارد. النسخة اللي بتنقذك هي اللي اترفعت على GitHub أو على أي جهاز تاني.` },
            { lvl: 'سريع', t: R`اعمل repo فيه [[README.md]]، وبعد كل خطوة من الأربعة قول الملف في أنهي مكان (working directory ولا staging ولا repository) **قبل** ما تكتب [[git status -s]]: عملته، [[git add]]، [[git commit]]، عدّلت فيه سطر.`, done: R`توقعاتك الأربعة طلعت زي اللي [[git status -s]] قاله.`, sol: R`~~~text
$ echo hi > README.md
?? README.md
$ git add README.md
A  README.md
$ git commit -m 'first'
$ echo more >> README.md
 M README.md
~~~

| بعد | مكانه |
|---|---|
| عملته | working directory بس، و Git ميعرفوش ([[??]]) |
| [[git add]] | نسخة منه في الـ staging ([[A]] في العمود الأول) |
| [[git commit]] | في الـ repository، و [[git status -s]] مبيطبعش حاجة |
| عدّلت | النسخة القديمة محفوظة، والجديدة في الـ working directory ([[M]] في العمود التاني) |

السكوت بعد الـ commit هو الإجابة الصح: مفيش فرق بين التلات أماكن.` },
            { lvl: 'تطبيق', t: R`نزّل [[https://github.com/octocat/Hello-World]] وجاوب من الترمنال بس: كام commit؟ وأول commit رسالته إيه؟ وآخر واحد مين عمله وإمتى؟ والمشروع نازل منين؟`, done: R`أربع إجابات، وفتحت صفحة الـ commits على GitHub ولقيت نفس الكلام.`, sol: R`~~~text
$ git log --oneline | wc -l
3
$ git log --oneline | tail -1
553c207 first commit
$ git log -1 --format='%an, %ad' --date=short
The Octocat, 2012-03-06
$ git remote -v
origin	https://github.com/octocat/Hello-World (fetch)
origin	https://github.com/octocat/Hello-World (push)
~~~

- [[wc -l]] بيعد السطور، و [[--oneline]] بيخلي كل commit سطر.
- الأحدث فوق، فالأقدم في آخر سطر: [[tail -1]].
- [[%an]] اسم الكاتب، و [[%ad]] التاريخ.
- في PowerShell: [[(git log --oneline).Count]] و [[git log --oneline | Select-Object -Last 1]].

الأربعة اشتغلوا من غير نت، ماعدا الـ clone نفسه.` },
            { lvl: 'تطبيق', t: R`حالتين، شخّصهم: (أ) زميلك نزّل المشروع من زرار «Download ZIP» وبيقول [[git status]] مبيشتغلش. (ب) انت في فولدر [[shop]] وكاتب [[git status -s]] فطالعلك أغاني من [[../../Music]]. قلّدهم في معمل، وقول السبب والحل لكل واحدة.`, done: R`عرفت بأمر واحد أنهي فولدر هو الـ repo في كل حالة، والحل مكتوب من غير مسح أي ملف شغل.`, sol: R`السؤال واحد في الحالتين: «الـ repo فين؟».

~~~text (أ) git rev-parse --show-toplevel جوه فولدر الـ ZIP
fatal: not a git repository (or any of the parent directories): .git
~~~

الـ ZIP فيه الملفات من غير [[.git]]، فمفيش تاريخ. الحل: [[git clone]] في فولدر جديد، ولو عدّل في نسخة الـ ZIP ينقل ملفاته المعدّلة جواه ويبص على [[git diff]].

~~~text (ب) git rev-parse --show-toplevel جوه shop
/home/ahmed/lab/outer
~~~

~~~text git status -s
?? ../../Music/
?? ../
~~~

حد عمل [[git init]] في فولدر كبير فوق [[shop]]، و Git بيمشي لفوق لحد أول [[.git]]. الحل في درس «git init / clone»: تتأكد إن الـ repo الكبير ده مفيهوش commits مهمة، وتشيل [[.git]] بتاعه هو، وبعدين [[git init]] جوه [[shop]].

**الغلط الشائع:** تعمل [[git init]] في (أ) وتكمّل. هيشتغل، بس هيبقى مشروع من غير تاريخ ومالوش علاقة باللي على GitHub.` },
            { lvl: 'تحدي', t: R`لابتوب اتسرق، والشغل كان في تلات حالات: commit اتعمله push، و commit لسه على الجهاز، وسطر مكتوب من غير commit. قلّدها في معمل من غير GitHub خالص (repo فاضي بـ [[git init --bare]] هيمثّل السيرفر)، واكتب توقعك الأول: إيه اللي هيرجع؟`, done: R`عرفت من [[git status -sb]] **قبل** ما تمسح الفولدر إيه بالظبط اللي هيضيع.`, sol: R`~~~bash
git init -q --bare github.git            # ده اللي بيمثّل السيرفر
git clone -q github.git laptop
cd laptop
echo "# shop" > README.md; git add .; git commit -qm "docs: readme"
git push -q origin HEAD                  # ١. ده وصل السيرفر
echo "line 2" >> README.md; git commit -qam "docs: line 2"   # ٢. على الجهاز بس
echo "line 3" >> README.md               # ٣. ولا commit حتى
~~~

~~~text git status -sb; git log --oneline --decorate
## main...origin/main [ahead 1]
 M README.md
6e314e0 (HEAD -> main) docs: line 2
661b0d6 (origin/main) docs: readme
~~~

الناتج ده لوحده بيجاوب: [[ahead 1]] يعني commit واحد عندك والسيرفر ميعرفوش. و [[M README.md]] يعني فيه تعديل مش في أي commit. و [[origin/main]] واقف عند آخر حاجة وصلت السيرفر، وكل اللي فوقه هيضيع.

دلوقتي «اسرق» اللابتوب ونزّل من جديد:

~~~text cd ..; rm -rf laptop; git clone -q github.git laptop2; cat laptop2/README.md; git -C laptop2 log --oneline
# shop
661b0d6 docs: readme
~~~

سطر واحد من تلاتة. الهاشات عندك هتختلف، بس النتيجة واحدة.

| الحالة | محمي من إيه | رجع؟ |
|---|---|---|
| من غير commit | ولا حاجة | لأ |
| commit من غير push | غلطاتك انت (مسحت ملف، بوّظت سطر) | لأ: الفولدر راح و [[.git]] جواه |
| commit واتعمله push | غلطاتك، والجهاز كمان | أيوه |

**تعمل إيه كل يوم؟** قبل ما تقفل الجهاز: [[git status -sb]]. لو شفت [[ahead]]، ارفع. شغلك لسه ناقص؟ ارفعه على branch باسمك، مش لازم يكون خلصان عشان يبقى في أمان.` },
          ],
        },
        {
          cmd: "git config",
          title: "عرّف نفسك مرة واحدة",
          desc: "الاسم والإيميل بيتكتبوا على كل commit، فخليهم نفس إيميل GitHub. [[init.defaultBranch main]] يخلي أي repo جديد يبدأ بـ main. و [[pull.rebase false]] بيقول لـ pull يدمج لو شغلك وشغل GitHub اتفرّعوا، ومن غيره Git الجديد بيقف ويطلب منك تختار.",
          example: R`git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
git config --global pull.rebase false
git config --list`,
          try: "اظبط الإعدادات دي واعرضها.",
          deep: {
            why: "كل commit بتعمله بيتسجّل عليه اسم وإيميل، عشان في أي مشروع تعرف مين عمل إيه. وده لازم يتظبط مرة واحدة قبل أول commit.",
            how: R`Git بيقرا الإعدادات من ٣ أماكن بالترتيب: إعدادات المشروع نفسه (جوه فولدر [[.git]])، وبعدين إعداداتك انت لكل المشاريع (ملف [[~/.gitconfig]])، وبعدين إعدادات الجهاز كله. والأقرب بيكسب.

[[--global]] معناها «اكتب في ملفك انت»، فتنطبق على كل مشاريعك. من غيرها، الإعداد بيتكتب للمشروع الحالي بس. ده مفيد لو عندك مشروع شغل عايزه بإيميل الشركة، وباقي مشاريعك بإيميلك الشخصي.

و [[git config --list]] بيعرض كل الإعدادات اللي Git شايفها دلوقتي من الأماكن كلها.

والإيميل ده مهم: GitHub بيربط الـ commit بحسابك عن طريقه. لو كتبته غلط، الـ commits هتظهر من غير صورتك وكأن حد تاني عملها.`,
            when: "أول مرة على أي جهاز جديد أو سيرفر جديد. ولو بتشتغل على مشاريع شغل وشخصية بإيميلات مختلفة.",
            mistakes: "إيميل مختلف عن إيميل GitHub، فالـ commits متتربطش بحسابك. ونسيان الإعداد على السيرفر، فتعمل commit هناك يتسجّل باسم غريب زي root."
          },
          teach: R`## الأول: [[git config]] بيعمل إيه؟

[[git config]] بيكتب أو بيقرا إعدادات Git. كل سطر في المثال شكله واحد: [[git config --global اسم.المفتاح "القيمة"]]. والمفتاح اسمه جزئين بينهم نقطة: القسم ([[user]] أو [[init]] أو [[core]] أو [[pull]]) واسم الإعداد جواه. الأوامر نفسها في bash و PowerShell و CMD.

> جرّبت المثال كله على ويندوز (Git 2.56) بملف global تجريبي بدل ملفي الحقيقي، فالمسارات اللي في الناتج هتختلف عندك بس الشكل هو هو.

---

## ١. يعني إيه [[--global]]؟

Git بيقرا الإعدادات من ٣ ملفات، والأقرب للمشروع بيكسب:

| المستوى | الفلاج | الملف على ويندوز | على لينكس والماك |
|---|---|---|---|
| الجهاز كله | [[--system]] | [[C:/Program Files/Git/etc/gitconfig]] | [[/etc/gitconfig]] |
| انت (كل مشاريعك) | [[--global]] | [[C:\Users\اسمك\.gitconfig]] | [[~/.gitconfig]] |
| المشروع ده بس | [[--local]] (الافتراضي) | [[.git/config]] جوه المشروع | نفسه |

يعني [[--global]] = «اكتبه في ملفي انت، يتطبّق على كل مشاريعي».

---

## ٢. السطور واحد واحد

### [[user.name]] و [[user.email]]

~~~bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
~~~

مبيطبعوش حاجة لو نجحوا. الاسم والإيميل بيتكتبوا على كل commit. والعلامات [[" "]] لازمة لأن الاسم فيه مسافة؛ من غيرها الترمنال هيعتبر [[Name]] كلمة تانية منفصلة. وعلى جهاز جديد من غيرهم، أول commit بيقع كده (أوبونتو 24.04):

~~~text الناتج من غير user.name و user.email
Author identity unknown

*** Please tell me who you are.

Run

  git config --global user.email "you@example.com"
  git config --global user.name "Your Name"
...
fatal: unable to auto-detect email address (got 'root@10e4e773b807.(none)')
~~~

والإيميل ده لازم يكون المربوط بحسابك على GitHub. لو اتكتب commits بإيميل غلط (أو git خمّن واحد من اسم جهازك)، منصات النشر ممكن ترفضها: التشخيص والتصليح في درس «إيميل الـ commit غلط والنشر اتقفل».

### [[init.defaultBranch main]]

اسم أول branch في أي [[git init]] جديد. من غيره، Git بيستخدم [[master]]. على أوبونتو بيطبع رسالة [[hint: Using 'master' as the name for the initial branch]] طويلة، وعلى ويندوز Git for Windows حاطط [[init.defaultbranch=master]] في إعدادات الجهاز فمبيقولش حاجة.

### [[core.editor "code --wait"]]

لما Git يحتاج يكتب كلام طويل (رسالة merge مثلًا) بيفتح محرر. [[code]] هو VS Code، و [[--wait]] معناها «الترمنال يستنى لحد ما تقفل التاب». من غير [[--wait]]، VS Code بيفتح والترمنال بيكمّل على طول، فـ Git يلاقي الرسالة فاضية ويلغي.

### [[pull.rebase false]]

لما شغلك وشغل GitHub يتفرّعوا، [[git pull]] يعمل merge. من غيره، Git 2.43 على أوبونتو بيقف كده:

~~~text الناتج من غير pull.rebase
hint: You have divergent branches and need to specify how to reconcile them.
...
fatal: Need to specify how to reconcile divergent branches.
~~~

(Git for Windows بيحطه لوحده في إعدادات الجهاز وقت التسطيب، عشان كده على ويندوز ممكن متشوفش الرسالة دي.)

---

## ٣. [[git config --list]]

بيعرض كل الإعدادات من التلات ملفات ورا بعض. ده آخره على ويندوز:

~~~text الناتج (آخر السطور)
credential.helper=manager
credential.https://dev.azure.com.usehttppath=true
init.defaultbranch=master
user.name=Your Name
user.email=you@example.com
init.defaultbranch=main
core.editor=code --wait
pull.rebase=false
~~~

لاحظ [[init.defaultbranch]] ظاهر **مرتين**: [[master]] من إعدادات الجهاز، و [[main]] من ملفك. الاتنين موجودين، والأخير (الأقرب) هو اللي بيكسب. ولاحظ [[defaultBranch]] بقى [[defaultbranch]]: أسماء المفاتيح مش حساسة لحالة الحروف.

ولو عايز تعرف كل سطر جاي منين، [[--show-origin]]:

~~~text git config --list --show-origin (جزء)
file:C:/Program Files/Git/etc/gitconfig   init.defaultbranch=master
file:C:/Users/.../.gitconfig              user.name=Your Name
file:C:/Users/.../.gitconfig              init.defaultbranch=main
~~~

وده شكل ملفك نفسه بعد الأوامر:

~~~text .gitconfig
[user]
	name = Your Name
	email = you@example.com
[init]
	defaultBranch = main
[core]
	editor = code --wait
[pull]
	rebase = false
~~~

يعني [[user.name]] = قسم [[[user]]] وجواه [[name]]. تقدر تفتح الملف وتعدّله بإيدك، بس الأمر أأمن.

---

## ٤. تقرا قيمة واحدة، وإعداد لمشروع واحد

[[git config user.name]] من غير قيمة بيقرا بس:

~~~text الناتج
Your Name
~~~

ولو جوه repo كتبت من غير [[--global]]:

~~~bash
git config user.email work@company.com
git config user.email
~~~

~~~text الناتج
work@company.com
~~~

الإيميل ده اتكتب في [[.git/config]] بتاع المشروع ده بس، وكسب على الـ global جواه. وباقي مشاريعك لسه بإيميلك الشخصي.

والغلط المشهور: تنسى [[--global]] وانت برا أي repo:

~~~text الناتج
fatal: not in a git directory
~~~

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[git config --global KEY "VALUE"]] | يكتب في ملفك لكل المشاريع |
| [[git config KEY "VALUE"]] | يكتب للمشروع الحالي بس (لازم تبقى جوه repo) |
| [[git config KEY]] | يقرا القيمة اللي Git شايفها |
| [[git config --list --show-origin]] | كل الإعدادات وكل واحد جاي منين |

الأقرب بيكسب: المشروع، وبعده انت، وبعده الجهاز.`,
          lines: [
            "سجّل اسمك، وهيتكتب على كل commit. [[--global]] لكل مشاريعك.",
            "سجّل إيميلك (نفس بتاع GitHub).",
            "أي مشروع جديد يبدأ بـ branch اسمه main.",
            "لما Git يحتاج يفتح محرر، يفتح VS Code ويستنى تقفله.",
            "لو الفرعين اتفرّعوا، pull يعمل merge بدل ما يقف بـ «divergent branches».",
            R`اعرض كل الإعدادات اللي Git شايفها من التلات ملفات. لو إعداد ظهر مرتين، الأخير هو اللي ماشي.`
          ],
          sol: R`[[git config --list]] المفروض يطلّع سطورك انت وسط غيرها، بالشكل ده بالظبط: [[user.name=Your Name]] و [[user.email=you@example.com]] و [[init.defaultbranch=main]] و [[pull.rebase=false]] و [[core.editor=code --wait]]. لاحظ إن [[defaultBranch]] بيظهر [[defaultbranch]] بحروف صغيرة، وده طبيعي لأن أسماء المفاتيح مش حساسة لحالة الحروف.

ممكن تلاقي سطور زيادة من إعدادات الجهاز (زي [[credential.helper]])، وده عادي. ولو عايز تشوف كل سطر جاي منين: [[git config --list --show-origin]].

الغلط الشائع: تنسى [[--global]] وانت بره أي repo، فيطلعلك [[fatal: not in a git directory]]. أو الاسم يظهر مرتين بقيمتين مختلفتين: يبقى فيه قيمة في المشروع وقيمة global، والأقرب (بتاعة المشروع) هي اللي بتكسب.`,
          solCode: R`git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global pull.rebase false
git config --list --show-origin`,
          ref: [
            { t: "git-scm: git-config", url: "https://git-scm.com/docs/git-config" },
            { t: "Pro Git: First-Time Git Setup", url: "https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup" },
            { t: "GitHub Docs: Setting your commit email address", url: "https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address" },
          ],
          pre: ["git/مقدمة Git و GitHub"],
          practice: [
            { lvl: 'سريع', t: R`إيميلك الـ global هو [[ahmed@example.com]]. دخلت مشروع الشغل وكتبت [[git config user.email ahmed@company.example]] من غير [[--global]]. توقّع: [[git config user.email]] هيطبع إيه جوه المشروع؟ وبرّاه؟ وليه؟`, done: R`كتبت توقعك، وجرّبته في معمل، وعرفت كل قيمة متكتوبة في أنهي ملف.`, sol: R`~~~text git config user.email; cd ..; git config user.email
ahmed@company.example
ahmed@example.com
~~~

من غير [[--global]] القيمة بتتكتب في [[.git/config]] بتاع المشروع ده، والأقرب بيكسب. مين جاي منين:

~~~text git config --list --show-origin | grep user
file:/home/ahmed/gitconfig	user.name=Ahmed
file:/home/ahmed/gitconfig	user.email=ahmed@example.com
file:.git/config	user.email=ahmed@company.example
~~~

الإيميل ظاهر مرتين، والأخير هو اللي ماشي. [[user.name]] مرة واحدة، فبييجي من ملفك العام.` },
            { lvl: 'تطبيق', t: R`جهّز مشروع شغل بإيميل الشركة وباقي مشاريعك بالشخصي، واعمل commit، واتأكد من الـ commit نفسه مش من الإعدادات.`, done: R`[[git log -1 --format='%an <%ae>']] في المشروع فيه إيميل الشركة، وفي أي مشروع تاني الشخصي.`, sol: R`~~~bash
cd ~/work/shop
git config user.email ahmed@company.example
git commit -m 'first'
git log -1 --format='%an <%ae>'
~~~

~~~text الناتج
Ahmed <ahmed@company.example>
~~~

- [[%an]] الاسم و [[%ae]] الإيميل **المحفوظين جوه الـ commit**. دي الحقيقة اللي GitHub هيشوفها.
- الإعداد الجديد بيمشي على اللي جاي بس. commit قديم بإيميل غلط مبيتغيّرش لما تغيّر الإعداد.

عندك عشر مشاريع شغل في فولدر واحد؟ سطر واحد بيعملهم كلهم: درس «includeIf».` },
            { lvl: 'تطبيق', t: R`صلّح: حد كتب الأمرين دول وبيقول «أنا معرّف الإيميل و Git لسه بيقولي who are you». لاقي السبب بأمر، وصلّحه.

~~~bash
git config --global user.name 'Ahmed'
git config --global user.emial ahmed@example.com
~~~`, done: R`لقيت السطر الغلط في ناتج أمر مش بعينك في الكلام، وشلته، والـ commit اشتغل.`, sol: R`~~~text git config --global --list
init.defaultbranch=main
user.name=Ahmed
user.emial=ahmed@example.com
~~~

[[emial]] بدل [[email]]. Git قبلها من غير ولا كلمة، لأنه بيسمح بأي اسم (برامج تانية بتخزّن إعداداتها هنا). وساعة الـ commit:

~~~text git commit -m first (Ubuntu، آخر سطر)
fatal: unable to auto-detect email address (got 'root@7f2b694c3359.(none)')
~~~

~~~bash
git config --global --unset user.emial
git config --global user.email ahmed@example.com
git config --global --list
~~~

~~~text الناتج
init.defaultbranch=main
user.name=Ahmed
user.email=ahmed@example.com
~~~

**القاعدة:** إعداد كتبته ومأثّرش؟ أول حاجة [[--list]] واقرا **الاسم** حرف حرف. السكوت من Git معناه «كتبته»، مش «فهمته».` },
            { lvl: 'تطبيق', t: R`حالة: كتبت [[git commit]] فطلعلك الخطأ اللي تحت. الـ commit اتعمل ولا لأ؟ اعمله دلوقتي من غير ما تصلّح المحرر، وبعدين صلّح المحرر.

~~~text
cod --wait: 1: cod: not found
error: There was a problem with the editor 'cod --wait'.
Please supply the message using either -m or -F option.
~~~`, done: R`أثبتّ إن مفيش commit اتعمل، وعملته بـ [[-m]]، و [[core.editor]] بقى اسم برنامج موجود.`, sol: R`~~~text git log --oneline
fatal: your current branch 'main' does not have any commits yet
~~~

متعملش. Git محتاج رسالة، وملقاش محرر اسمه [[cod]] (ناقص حرف). شغلك لسه في الـ staging زي ما هو.

~~~bash
git commit -m 'first'                            # الرسالة في السطر، مش محتاج محرر
git config --global core.editor 'code --wait'    # VS Code
git config --global core.editor nano             # أو محرر جوه الترمنال
~~~

[[code]] نفسه مش شغال؟ جرّب [[code --version]]. لو [[command not found]]، من VS Code: Ctrl+Shift+P ثم «Shell Command: Install 'code' command» (الماك)، أو سطّبه تاني وعلّم على «Add to PATH» (ويندوز).

ومن غير [[--wait]] هتشوف حاجة تانية: المحرر بيفتح، والترمنال يقول [[Aborting commit due to empty commit message]]، لأن Git مستناش تكتب.` },
            { lvl: 'تحدي', t: R`اكتب [[git-setup.sh]] لأي جهاز جديد: ياخد الاسم والإيميل، ويظبط الخمس إعدادات بتوع الدرس، **ومن غير ما يغيّر حاجة متظبطة قبل كده**، ويرفض إيميل شكله غلط.`, done: R`أول تشغيلة كلها [[set]]، والتانية كلها [[keep]]، و [[git-setup.sh Ahmed ahmed]] بيرفض.`, sol: R`~~~bash git-setup.sh
#!/usr/bin/env bash
# git-setup.sh "NAME" EMAIL: settings for a new machine. Never overwrites what is already there
name=$1 email=$2
case $email in *@*.*) ;; *) echo "not an email: $email"; exit 1 ;; esac

set_once() {                       # set_once KEY VALUE
  old=$(git config --global "$1")
  if [ -n "$old" ]; then echo "keep  $1 = $old"
  else git config --global "$1" "$2" && echo "set   $1 = $2"; fi
}

set_once user.name "$name"
set_once user.email "$email"
set_once init.defaultBranch main
set_once pull.rebase false
set_once core.editor "code --wait"
~~~

~~~text أول مرة
set   user.name = Ahmed
set   user.email = ahmed@example.com
set   init.defaultBranch = main
set   pull.rebase = false
set   core.editor = code --wait
~~~

~~~text تاني مرة
keep  user.name = Ahmed
keep  user.email = ahmed@example.com
keep  init.defaultBranch = main
keep  pull.rebase = false
keep  core.editor = code --wait
~~~

- **[[set_once]]:** اقرا الأول، واكتب لو فاضي بس. سكربت إعدادات بيكتب فوق اختيارات الناس محدش هيشغّله مرتين.
- **[[*@*.*]]:** فيه [[@]] وبعدها نقطة. فحص بسيط بيمسك أشهر غلطة: كتبت اليوزر بدل الإيميل.
- **جرّبه من غير ما تلمس إعداداتك:** [[GIT_CONFIG_GLOBAL=/tmp/test bash git-setup.sh Ahmed ahmed@example.com]]. المتغيّر ده بيخلي Git يستخدم ملف تاني مكان [[~/.gitconfig]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g" GIT_CONFIG_NOSYSTEM=1
cat > s.sh <<'X'
#!/usr/bin/env bash
# git-setup.sh "NAME" EMAIL: settings for a new machine. Never overwrites what is already there
name=$1 email=$2
case $email in *@*.*) ;; *) echo "not an email: $email"; exit 1 ;; esac

set_once() {                       # set_once KEY VALUE
  old=$(git config --global "$1")
  if [ -n "$old" ]; then echo "keep  $1 = $old"
  else git config --global "$1" "$2" && echo "set   $1 = $2"; fi
}

set_once user.name "$name"
set_once user.email "$email"
set_once init.defaultBranch main
set_once pull.rebase false
set_once core.editor "code --wait"
X
bash s.sh Ahmed ahmed@example.com | head -2; bash s.sh Ahmed other@example.com | sed -n 2p; bash s.sh Ahmed ahmed
git init -q shop; cd shop; git config user.email ahmed@company.example; git config user.email; cd ..; git config user.email
git config --global user.emial x; git config --global --list | grep -c emial`, expect: [R`set   user.name = Ahmed`, R`keep  user.email = ahmed@example.com`, R`not an email: ahmed`, R`ahmed@company.example
ahmed@example.com
1`] },
          ],
        },
        {
          cmd: "git init / clone",
          title: "ابدأ repo",
          desc: R`الـ repo (اختصار repository) هو مشروع Git متابعه. فيه طريقتين تبدأ بيهم: [[git init]] بيحوّل الفولدر اللي انت واقف فيه لـ repo جديد فاضي، وده بيعمل جواه فولدر مخفي اسمه [[.git]] هيتحفظ فيه التاريخ كله، ومش بيلمس ملفاتك. [[git clone]] وبعده رابط بينزّل repo موجود على GitHub بكل تاريخه في فولدر جديد بنفس اسمه، ويربطه بالمكان اللي نزل منه تحت اسم [[origin]].

في المثال [[&&]] معناها «نفّذ التاني بس لو الأول نجح». الرابط اللي بيبدأ بـ [[https://]] بيطلب تسجيل دخول لو الـ repo خاص، واللي بيبدأ بـ [[git@github.com:]] بيستخدم مفتاح SSH. [[USER/REPO]] اسم الحساب واسم المشروع، والرابط كله بتنسخه من زرار Code الأخضر في صفحة الـ repo.

متعملش clone جوه repo تاني، ومتعملش init في الـ home كله. اتأكد انت فين بـ [[pwd]] الأول.`,
          example: R`mkdir myapp && cd myapp
git init
# أو بدل init: نزّل repo موجود (من بره أي repo، مش جوه myapp)
git clone https://github.com/USER/REPO.git
git clone git@github.com:USER/REPO.git`,
          try: "اعمل فولدر جديد جوه lab واعمله init.",
          deep: {
            why: "عشان Git يبدأ يتابع مشروع، محتاج «repo». إما تحوّل فولدر عندك لـ repo جديد، أو تنزّل repo موجود من GitHub.",
            how: R`[[git init]] بيعمل فولدر مخفي اسمه [[.git]] جوه مشروعك، وده الـ repo نفسه. كل الـ commits، والتاريخ كله، والـ branches، والإعدادات، متخزنين جوه الفولدر ده. باقي الملفات اللي انت شايفها اسمها «working directory»، وهي مجرد النسخة الحالية اللي انت شغال عليها.

عشان كده لو مسحت فولدر [[.git]]، المشروع هيفضل موجود، بس التاريخ كله هيضيع ويبقى فولدر عادي.

[[git clone]] بيعمل ٣ حاجات مرة واحدة: بينزّل الـ repo كله بكل تاريخه (مش آخر نسخة بس)، ويعمل الملفات، ويربط المشروع بالمكان اللي نزّله منه تحت اسم [[origin]]، عشان تعمل pull و push بعد كده.

والفرق بين الرابطين: [[https://]] بيطلب منك تسجيل دخول (توكن)، و [[git@github.com:]] بيستخدم مفتاح SSH ومش هيسألك.`,
            when: "[[init]] وانت بتبدأ مشروع جديد من الصفر. [[clone]] لما تنزّل مشروعك على جهاز جديد أو على السيرفر، أو تنزّل مشروع حد تاني.",
            mistakes: "[[git init]] في الفولدر الغلط، زي فولدرك الرئيسي كله، فكل ملفاتك تبقى جزء من repo. لو حصل، امسح [[.git]] من المكان الغلط. و [[clone]] جوه مشروع تاني، فيبقى repo جوه repo."
          },
          teach: R`## الأول: طريقتين تبدأ بيهم

[[git init]] بيبدأ repo جديد فاضي في فولدر عندك، و [[git clone]] بينزّل repo موجود. الاتنين آخرهم واحد: فولدر جواه [[.git]]. الناتج تحت من ويندوز (Git 2.56) وأوبونتو 24.04 (Git 2.43).

---

## ١. [[mkdir myapp && cd myapp]]

| الحتة | معناها |
|---|---|
| [[mkdir myapp]] | اعمل فولدر اسمه myapp (make directory) |
| [[&&]] | لو اللي قبلي نجح، نفّذ اللي بعدي |
| [[cd myapp]] | ادخل الفولدر |

ليه [[&&]] مش [[;]]؟ لو [[mkdir]] فشل (الفولدر موجود مثلًا)، مش عايز تكمّل وانت في مكان غلط. [[&&]] شغالة في bash و zsh و CMD و PowerShell 7. أما Windows PowerShell 5.1 مبيفهمهاش، فاكتبهم سطرين:

~~~powershell
mkdir myapp
cd myapp
~~~

---

## ٢. [[git init]]

~~~text الناتج
Initialized empty Git repository in D:/.../myapp/.git/
~~~

[[Initialized empty]] يعني اتعمل repo فاضي، ومكانه بالظبط [[myapp/.git/]]. ملفاتك (لو فيه) متلمستش. وجوه [[.git]]:

~~~text ls .git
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
| [[objects]] | محتوى كل الملفات والـ commits (مضغوط) |
| [[refs]] | أسامي الـ branches وكل واحدة بتشاور على أنهي commit |
| [[HEAD]] | انت واقف على أنهي branch دلوقتي |
| [[config]] | إعدادات المشروع ده بس (درس git config) |
| [[hooks]] | سكربتات بتشتغل لوحدها قبل وبعد commit مثلًا |

مش محتاج تلمس حاجة هنا، بس دلوقتي عارف إن «التاريخ» ملفات عادية في الفولدر ده.

### [[git status]] بعدها

~~~text الناتج
On branch main

No commits yet

nothing to commit (create/copy files and use "git add" to track)
~~~

[[No commits yet]] طبيعي: الـ repo لسه فاضي. واسم الـ branch [[main]] لأن [[init.defaultBranch]] متظبط. لو مش متظبط، على أوبونتو بيطبع:

~~~text الناتج على أوبونتو من غير init.defaultBranch
hint: Using 'master' as the name for the initial branch. This default branch name
hint: is subject to change. To configure the initial branch name to use in all
hint: of your new repositories, which will suppress this warning, call:
hint: 
hint: 	git config --global init.defaultBranch <name>
...
Initialized empty Git repository in /tmp/a/.git/
~~~

ولو لقيت نفسك على master وعايز main: [[git branch -m main]] ([[-m]] move، يعني غيّر الاسم).

---

## ٣. [[git clone URL]]

السطر اللي في المثال بيتكتب **برا** myapp (مش جواه)، لأن clone بيعمل فولدر جديد لوحده. والرابط ليه شكلين:

| الشكل | مثال | بيتعرف عليك إزاي |
|---|---|---|
| HTTPS | [[https://github.com/USER/REPO.git]] | بيسأل على يوزر وتوكن لو الـ repo خاص (Git for Windows بيفتح نافذة تسجيل دخول) |
| SSH | [[git@github.com:USER/REPO.git]] | بمفتاح SSH (درس «ssh key لـ GitHub») |

[[USER/REPO]] مكانهم اسم الحساب واسم المشروع، و [[.git]] في آخر الرابط اختياري. جرّبته على repo عام حقيقي:

~~~text git clone https://github.com/octocat/Hello-World
Cloning into 'Hello-World'...
~~~

والرابط ممكن يبقى فولدر على جهازك كمان. clone لـ myapp الفاضي:

~~~text git clone myapp myapp-copy
Cloning into 'myapp-copy'...
warning: You appear to have cloned an empty repository.
done.
~~~

الاسم التاني ([[myapp-copy]]) اختياري: اسم الفولدر الجديد بدل اسم الـ repo.

بعد أي clone، المكان اللي نزلت منه بيتسجّل باسم [[origin]]، وتشوفه بـ [[git remote -v]]:

~~~text الناتج جوه Hello-World
origin	https://github.com/octocat/Hello-World (fetch)
origin	https://github.com/octocat/Hello-World (push)
~~~

وسطر SSH مقدرتش أجرّبه بحساب حقيقي هنا. من غير مفتاح متضاف لحسابك هيطلع [[Permission denied (publickey)]] (اتجرّبت بمفتاح مش متسجّل).

---

## ٤. الـ solCode

~~~bash
mkdir -p ~/lab/myapp && cd ~/lab/myapp
git init
ls -a
git status
~~~

[[-p]] (parents) بتعمل [[lab]] و [[myapp]] الاتنين لو مش موجودين، ومبتشتكيش لو موجودين. و [[~]] فولدرك الرئيسي. و [[ls -a]] بيوري [[.git]] المخفي. في PowerShell: [[mkdir ~/lab/myapp]] بيعمل الفولدرات اللي في النص لوحده، و [[ls -Force]] بيوري المخفي.

---

## الخلاصة

| | [[git init]] | [[git clone URL]] |
|---|---|---|
| بيشتغل فين | جوه الفولدر اللي عايزه repo | برا، وبيعمل فولدر جديد |
| التاريخ | فاضي | كامل من أول commit |
| [[origin]] | مفيش لحد ما تضيفه | متسجّل لوحده |

> قبل أي init: [[pwd]]. متعملش init في فولدرك الرئيسي، ومتعملش clone جوه repo تاني.`,
          lines: [
            "اعمل فولدر وادخله. [[&&]] يعني «لو الأول نجح، اعمل التاني».",
            "حوّل الفولدر لمشروع Git.",
            "نزّل مشروع موجود من GitHub بكل تاريخه (بـ HTTPS).",
            "نفسه بس بـ SSH، وده من غير باسورد لو عامل مفتاح."
          ],
          sol: R`[[git init]] بيطبع [[Initialized empty Git repository in .../myapp/.git/]]. و [[ls -a]] بيوري فولدر [[.git]]، و [[git status]] بيقول [[On branch main]] و [[No commits yet]].

لو طلعلك [[On branch master]] يبقى [[init.defaultBranch]] مش متظبط (ارجع لدرس git config)، أو غيّر الفرع دلوقتي بـ [[git branch -m main]].

الغلط الشائع: تعمل init جوه فولدر هو أصلًا جوه repo تاني (أو في الـ home كله)، فكل ملفاتك تبان untracked. [[git rev-parse --show-toplevel]] بيقولك الـ repo اللي انت فيه جذره فين، ولو مش الفولدر اللي انت قاصده امسح الـ [[.git]] الغلط.`,
          solCode: R`mkdir -p ~/lab/myapp && cd ~/lab/myapp
git init
ls -a
git status`,
          ref: [
            { t: "git-scm: git-init", url: "https://git-scm.com/docs/git-init" },
            { t: "git-scm: git-clone", url: "https://git-scm.com/docs/git-clone" },
            { t: "Pro Git: Getting a Git Repository", url: "https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository" },
            { t: "GitHub Docs: Cloning a repository", url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository" },
          ],
          pre: ["git/git config", { to: "bash/pwd", why: R`تتأكد انت فين قبل [[git init]]` }],
          practice: [
            { lvl: 'سريع', t: R`توقّع: عندك repo فيه commits، وكتبت [[git init]] فيه تاني بالغلط. التاريخ هيروح؟ وإيه الكلمة اللي هتفرق في الرسالة؟`, done: R`توقّعت صح، و [[git log --oneline]] بعدها لسه فيه الـ commit.`, sol: R`~~~text git init; git log --oneline
Reinitialized existing Git repository in /home/ahmed/lab/.git/
bfdd677 first
~~~

[[Reinitialized existing]] بدل [[Initialized empty]]: لقى repo موجود، ومسحش ولا غيّر حاجة.

الكلمة دي مفيدة كمان بالعكس: لو انت فاكر إنك بتبدأ مشروع جديد وطلعلك [[Reinitialized]]، يبقى الفولدر ده كان repo أصلًا. بص على [[git log]] قبل ما تكمّل.` },
            { lvl: 'تطبيق', t: R`عندك فولدر ملاحظات من شهور فيه ملفات ومش repo. حوّله لـ repo وخلي كل اللي فيه أول نقطة في التاريخ.`, done: R`[[git log --oneline]] فيه commit واحد، و [[git status]] بيقول [[working tree clean]]، والملفات مكانها.`, sol: R`~~~text git init; git status
Initialized empty Git repository in /home/ahmed/lab/notes/.git/
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	one.md
	two.md

nothing added to commit but untracked files present (use "git add" to track)
~~~

~~~text git add .; git commit -m 'Add my old notes'
[main (root-commit) 8e6fa3b] Add my old notes
 2 files changed, 2 insertions(+)
 create mode 100644 one.md
 create mode 100644 two.md
~~~

- [[No commits yet]] طبيعية: [[git init]] عمل [[.git]] بس، ومحفظش ملفاتك. دول خطوتين.
- [[root-commit]]: أول commit خالص، مفيش حاجة قبله.
- **قبل [[git add .]] بص على لستة الـ Untracked.** فيها حاجة كبيرة أو سرية؟ [[.gitignore]] الأول. دي أرخص لحظة تعمل ده.` },
            { lvl: 'تطبيق', t: R`حالة: كتبت [[git init]] وانت واقف على الـ Desktop كله. كل فولدراتك بقت [[??]]. الغي ده من غير ما يتمسح أي ملف من شغلك، وقول إيه أمر التأكد اللي لازم ييجي **قبل** المسح وليه.`, done: R`[[git status]] على الـ Desktop بيقول [[not a git repository]]، و [[ls]] لسه فيه كل حاجتك.`, sol: R`~~~text git status -s
?? notes.txt
?? photos/
?? shop/
~~~

التأكد الأول، سؤالين:

~~~text git rev-parse --show-toplevel : أنهي فولدر هو الـ repo؟
/home/ahmed/lab/Desktop
~~~

~~~text git log --oneline : فيه تاريخ هيضيع؟
fatal: your current branch 'main' does not have any commits yet
~~~

مفيش ولا commit، والمكان هو الـ Desktop. يبقى [[.git]] ده فاضي وينفع يتشال:

~~~text ls -d .git; rm -r .git; git status; ls
.git
fatal: not a git repository (or any of the parent directories): .git
notes.txt
photos
shop
~~~

لو كان [[git log]] طبع commits، **متمسحش**: ده repo حقيقي عملته قبل كده.

[[rm -r .git]] بالاسم بالظبط، من غير [[*]] ومن غير [[-f]]. لو على ويندوز وسأل عن ملفات read-only، وافق، أو امسح الفولدر من File Explorer (فعّل Show hidden items).` },
            { lvl: 'تطبيق', t: R`من repo محلي فيه ٤ commits: اعمل نسخة كاملة باسم [[shop-test]]، ونسخة فيها آخر commit بس. قارن عدد الـ commits، وجرّب clone تاني لنفس الاسم واقرا الرسالة.`, done: R`نسخة بـ ٤ ونسخة بـ ١، وعرفت معنى [[already exists and is not an empty directory]].`, sol: R`~~~text git clone shop shop-test; git -C shop-test log --oneline
Cloning into 'shop-test'...
done.
04d3334 step 4
9aa60ef step 3
086d206 step 2
177754c step 1
~~~

~~~bash
git clone --depth 1 "file://$PWD/shop" shop-last
git -C shop-last log --oneline
~~~

~~~text الناتج
04d3334 step 4
~~~

- **الكلمة اللي بعد الرابط = اسم الفولدر.** من غيرها بياخد اسم الـ repo.
- **[[--depth 1]]:** آخر حالة بس. ممتاز لمشروع ضخم عايز تشغّله، ووحش لو هتشتغل عليه، لأن [[git log]] مفيهوش قصة.
- **[[file://]]:** مع مسار عادي على نفس الجهاز Git بيتجاهل [[--depth]] وبيطبع تحذير.
- **[[git -C FOLDER]]:** شغّل الأمر كأنك جوه الفولدر ده، من غير [[cd]].

~~~text git clone shop shop-test تاني
fatal: destination path 'shop-test' already exists and is not an empty directory.
~~~

Git مش هيكتب فوق فولدر فيه حاجة. لو عندك المشروع خلاص، اللي انت عايزه [[git pull]] مش [[clone]].` },
            { lvl: 'تحدي', t: R`حالة: جوه repo [[shop]] حد عمل [[git init]] في فولدر [[api]] كمان. [[git add .]] طبع تحذير، وعلى GitHub الفولدر [[api]] بان فاضي. قلّدها، واعرف Git خزّن إيه مكان الفولدر، وصلّحها.`, done: R`[[git status -s]] بيقول [[A  api/app.js]] (الملف نفسه) مش [[A  api]].`, sol: R`~~~text git add . (أول سطرين)
warning: adding embedded git repository: api
hint: You've added another git repository inside your current repository.
~~~

~~~text git diff --staged : اللي اتخزّن فعلًا
diff --git a/api b/api
new file mode 160000
index 0000000..cf7202f
--- /dev/null
+++ b/api
@@ -0,0 +1 @@
+Subproject commit cf7202ff32d2cf0dbac21d09ce7fae61604e9abf
~~~

مش ملفات: سطر واحد فيه hash. Git شاف [[.git]] جوه [[api]] فاعتبره مشروع تاني، وحفظ «المشروع ده كان عند الـ commit الفلاني» وبس. عشان كده اللي يعمل clone بياخد فولدر فاضي.

لو [[api]] المفروض جزء عادي من المشروع:

~~~bash
cd api && git log --oneline && cd ..   # فيه تاريخ يهمك؟ لو آه، انقل الـ repo ده كله لمكان تاني الأول
git rm --cached -f api                 # شيل السطر الغلط من الـ staging
mv api/.git ../api-old-history         # الفولدر بقى عادي، والتاريخ القديم مرمي على جنب مش ممسوح
git add . && git status -s
~~~

~~~text الناتج
A  api/app.js
~~~

ولو مقصود إنهم مشروعين، ده اسمه submodule وليه درس لوحده.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g" GIT_CONFIG_NOSYSTEM=1 LC_ALL=C; git config --global user.name ali; git config --global user.email ali@example.com; git config --global init.defaultBranch main
git init -q shop; cd shop; for i in 1 2 3; do echo $i >> a; git add a; git commit -qm "step $i"; done; git init | cut -d' ' -f1
cd ..; git clone -q shop copy; git clone -q --depth 1 "file://$PWD/shop" last; echo "$(git -C copy log --oneline | wc -l) and $(git -C last log --oneline | wc -l)" | tr -s ' '
git clone shop copy 2>&1 | grep -o 'already exists and is not an empty directory'
cd shop; mkdir api; (cd api; git init -q; echo 1 > app.js; git add .; git commit -qm api); git add . 2>&1 | head -1; git status -s
git rm -q -f --cached api; mv api/.git ../old; git add .; git status -s`, expect: [R`Reinitialized`, R`3 and 1`, R`already exists and is not an empty directory`, R`adding embedded git repository: api`, R`A  api
A  api/app.js`] },
          ],
        },
        {
          cmd: "git status",
          title: "إيه اللي اتغير",
          desc: "أكتر أمر هتكتبه. بيقسم الملفات لتلات حاجات: untracked (جديد و Git مش متابعه)، و modified (اتعدل ولسه مش متجهز)، و staged (متجهز للـ commit). [[-s]] نسخة مختصرة.",
          example: R`git status
git status -s`,
          try: "اعمل ملف جديد وعدّل ملف قديم، وشوف كل واحد ظاهر فين.",
          deep: {
            why: "قبل أي commit محتاج تعرف: إيه اللي اتغير؟ وإيه اللي هيدخل في الـ commit وإيه اللي لأ؟ [[git status]] أكتر أمر هتكتبه في Git.",
            how: R`عشان تفهم [[status]] لازم تفهم إن Git فيه ٣ «أماكن» للملفات:

الأول الـ working directory: الملفات زي ما هي على جهازك دلوقتي، وانت بتعدّل فيها.

التاني اسمه staging area (أو index): منطقة تحضير. لما تعمل [[git add]]، الملف بينتقل هنا، ومعناه «ده هيدخل في الـ commit الجاي».

التالت الـ repo: الـ commits المحفوظة.

و [[git status]] بيقارن التلاتة ويقولك: «Changes to be committed» يعني ملفات في منطقة التحضير وهتدخل الـ commit. و «Changes not staged» يعني ملفات اتعدّلت بس لسه معملتلهاش add. و «Untracked files» يعني ملفات جديدة Git عمره ما شافها قبل كده.

وكمان بيقولك انت على أنهي branch، وفرقك عن GitHub كام commit.`,
            when: "قبل كل [[add]] وقبل كل [[commit]]، عشان تتأكد إنك مش هتحفظ حاجة مش عايزها. وبعد أي أمر Git مش متأكد عمل إيه.",
            mistakes: "إنك متبصش عليه قبل الـ commit، فتحفظ ملف .env أو ملفات مؤقتة بالغلط. عوّد نفسك: [[status]] الأول دايمًا."
          },
          teach: R`## الأول: [[git status]] بيقارن ٣ نسخ

[[git status]] مبيغيّرش حاجة، بيسأل بس. بيقارن ملفاتك (working directory) بمنطقة التحضير (staging area) بآخر commit، ويقولك كل ملف فين. عشان نشوفه بجد، عملت repo فيه ملف [[old.txt]] متعمله commit، وبعدين عدّلته وعملت ملف جديد [[new.txt]]. الناتج من ويندوز (Git 2.56)، ونفس الكلام في أي ترمنال وعلى لينكس.

---

## ١. [[git status]] الكامل

~~~text الناتج
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   old.txt

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	new.txt

no changes added to commit (use "git add" and/or "git commit -a")
~~~

### نقراه حتة حتة

| الجزء | معناه |
|---|---|
| [[On branch main]] | انت على branch اسمها main |
| [[Changes not staged for commit]] | ملفات Git متابعها واتعدّلت، بس لسه معملتلهاش add |
| [[modified:   old.txt]] | الملف ده بالذات اتعدّل |
| [[Untracked files]] | ملفات جديدة Git عمره ما حفظها |
| [[no changes added to commit]] | منطقة التحضير فاضية، فلو عملت commit دلوقتي مش هيتحفظ حاجة |

والسطور اللي بين قوسين [[(use "git add <file>...")]] نصايح: Git بيقولك الأمر اللي بعده. [[<file>]] يعني «حط اسم الملف هنا».

---

## ٢. بعد [[git add old.txt]]

الملف بيتنقل لقسم جديد:

~~~text الناتج (جزء)
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   old.txt
~~~

[[Changes to be committed]] = ده اللي هيدخل الـ commit الجاي. والنصيحة اتغيرت: لو عايز ترجّعه من التحضير، [[git restore --staged]].

---

## ٣. [[git status -s]]

[[-s]] اختصار [[--short]]: سطر لكل ملف، وقبله حرفين.

~~~text الناتج قبل الـ add
 M old.txt
?? new.txt
~~~

الحرفين دول عمودين، ولازم تقراهم كده:

~~~text
عمود ١ = منطقة التحضير (staged)    عمود ٢ = ملفاتك (لسه مش staged)
 M old.txt     → عمود ١ فاضي، عمود ٢ M: اتعدّل ولسه مجهزتوش
?? new.txt     → ملف جديد Git مش متابعه
~~~

وبعد [[git add old.txt]]:

~~~text الناتج
M  old.txt
?? new.txt
~~~

الـ M نقلت للعمود الأول: متجهز. ولو عدّلت [[old.txt]] تاني بعد الـ add:

~~~text الناتج
MM old.txt
?? new.txt
~~~

[[MM]] يعني جزء متجهز (اللي عملتله add) وجزء جديد لسه لأ. لو عملت commit دلوقتي، الجزء الأول بس اللي هيدخل.

| الحرفين | معناهم |
|---|---|
| [[??]] | جديد، Git مش متابعه |
| [[ M]] | اتعدّل، مش متجهز |
| [[M ]] | اتعدّل ومتجهز |
| [[MM]] | متجهز واتعدّل تاني بعدها |
| [[A ]] | ملف جديد اتعمله add (Added) |
| [[D ]] أو [[ D]] | اتمسح (Deleted)، متجهز أو لأ |

---

## ٤. السطر الغريب ده على ويندوز

لو بتعمل الملفات من Git Bash على ويندوز هتشوف ساعات:

~~~text الناتج
warning: in the working copy of 'old.txt', LF will be replaced by CRLF the next time Git touches it
~~~

ده مش خطأ. ويندوز ولينكس بيختموا السطر بشكل مختلف، و Git for Windows متظبط إنه يحوّل. تفاصيلها في درس «.gitattributes».

---

## الخلاصة

~~~text
git status      الشرح الكامل، ومعاه الأمر اللي بعده
git status -s   سطر لكل ملف: عمود التحضير ثم عمود ملفاتك
??              جديد       M في العمود الأول   متجهز للـ commit
~~~

اكتبه قبل كل [[add]] وقبل كل [[commit]].`,
          lines: [
            "إيه اللي اتغير من آخر commit؟ وإيه اللي متجهز؟",
            "نفسه بشكل مختصر ([[-s]] short)، حرفين قبل كل ملف."
          ],
          sol: R`الملف الجديد بيظهر تحت [[Untracked files]]، والقديم اللي عدّلته تحت [[Changes not staged for commit]] جنبه [[modified:]]. وفي [[git status -s]] الشكل:

[[ M old.txt]] (الـ M في العمود التاني: اتعدّل ولسه مش staged) و [[?? new.txt]] (جديد و Git مش متابعه).

بعد [[git add old.txt]] الـ M بتنقل للعمود الأول: [[M  old.txt]]، ومعناها staged. لو ملف ظهر [[MM]] يبقى عملت add وبعدين عدّلت تاني، فجزء متجهز وجزء لأ. ولو الملف الجديد مش ظاهر خالص، غالبًا متسمّي في [[.gitignore]].`,
          ref: [
            { t: "git-scm: git-status", url: "https://git-scm.com/docs/git-status" },
            { t: "Pro Git: Recording Changes to the Repository", url: "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository" },
          ],
          pre: ["git/git init / clone"],
          practice: [
            { lvl: 'سريع', t: R`ترجم الست سطور دول لكلام، وقول أنهي ملفات هتدخل لو كتبت [[git commit]] دلوقتي:

~~~text git status -s
MM both.txt
 M edited.txt
 D gone.txt
A  new-staged.txt
M  ready.txt
?? new.txt
~~~`, done: R`ست جمل، وأربع أسامي في الـ commit، وواحد منهم هيدخل نصه بس.`, sol: R`| السطر | معناه | هيدخل؟ |
|---|---|---|
| [[MM both.txt]] | جزء متجهز، وعدّلت تاني بعد الـ add | الجزء الأول بس |
| [[ M edited.txt]] | اتعدّل ومتجهزش | لأ |
| [[ D gone.txt]] | اتمسح من الفولدر، والمسح متجهزش | لأ |
| [[A  new-staged.txt]] | ملف جديد اتجهز | آه |
| [[M  ready.txt]] | اتعدّل واتجهز | آه |
| [[?? new.txt]] | جديد و Git ميعرفوش | لأ |

يعني تلات أسامي: [[both.txt]] (نصه)، و [[new-staged.txt]]، و [[ready.txt]]. لو قلت أربعة، غالبًا عدّيت [[gone.txt]]: العمود الأول عنده فاضي.

~~~text بعد git commit
 M both.txt
 M edited.txt
 D gone.txt
?? new.txt
~~~

القاعدة: **العمود الأول هو الـ commit الجاي.** فاضي أو [[?]] يبقى مش داخل.` },
            { lvl: 'تطبيق', t: R`اعمل في معمل واحد الست حالات: [[ M]] و [[M ]] و [[MM]] و [[ D]] و [[A ]] و [[??]]. كل حالة في ملف اسمه بيقول هو إيه.`, done: R`[[git status -s]] بيطبع ٦ سطور، كل حالة مرة واحدة.`, sol: R`~~~bash
echo 1 > edited.txt; echo 1 > ready.txt; echo 1 > both.txt; echo 1 > gone.txt
git add . && git commit -m 'first'

echo 2 >> edited.txt                                              # ' M'
echo 2 >> ready.txt; git add ready.txt                            # 'M '
echo 2 >> both.txt;  git add both.txt; echo 3 >> both.txt         # 'MM'
rm gone.txt                                                       # ' D'
echo n > new-staged.txt; git add new-staged.txt                   # 'A '
echo n > new.txt                                                  # '??'
git status -s
~~~

~~~text الناتج
MM both.txt
 M edited.txt
 D gone.txt
A  new-staged.txt
M  ready.txt
?? new.txt
~~~

أول سطرين مهمين: لازم الملف يبقى متحفظ قبل كده عشان Git يقول «اتعدّل». ملف جديد عدّلته عشر مرات لسه [[??]].` },
            { lvl: 'تطبيق', t: R`فهم: في [[shop.js]] السعر المحفوظ 10. غيّرته 12 وعملت [[git add]]، وبعدين غيّرته 99 وعملت [[git commit]] من غير add تاني. السعر كام في الـ commit؟ وكام في الملف؟ وإزاي كنت تعرف قبل ما تعمل commit؟`, done: R`جاوبت 12 و 99 قبل ما تجرّب، وعرفت الأمر اللي بيوري اللي داخل.`, sol: R`~~~text قبل الـ commit: git status -s
MM shop.js
~~~

~~~text git diff --staged : اللي داخل بالظبط
diff --git a/shop.js b/shop.js
index b4a49e7..08da475 100644
--- a/shop.js
+++ b/shop.js
@@ -1 +1 @@
-price = 10
+price = 12
~~~

~~~text git commit -m 'New price' وبعدها git show HEAD:shop.js; cat shop.js
price = 12
price = 99
~~~

[[git add]] بياخد **نسخة من المحتوى لحظتها**، مش بيعلّم على اسم الملف. أي تعديل بعده محتاج add تاني.

[[MM]] هي الإنذار. شفتها قبل commit؟ يا إما [[git add]] تاني، يا إما انت قاصد تقسمهم.` },
            { lvl: 'تطبيق', t: R`صلّح: عملت [[app.log]] وفولدر فاضي [[uploads]]، و [[git status -s]] مبيوريش ولا واحد. اعرف سبب كل واحد، وخلي فولدر [[uploads]] يدخل الـ repo.`, done: R`عرفت السطر اللي مخبّي [[app.log]]، و [[uploads/]] ظهر في الـ status.`, sol: R`~~~text git check-ignore -v app.log
.gitignore:1:*.log	app.log
~~~

الأول متخبي بقاعدة: الملف [[.gitignore]]، السطر 1، القاعدة [[*.log]]. وده غالبًا مقصود.

~~~text git status -s --ignored
?? .gitignore
!! app.log
~~~

[[!!]] = متخبي. و [[uploads]] مش ظاهر حتى هنا، لأن سببه مختلف: **Git بيحفظ ملفات، مش فولدرات.** فولدر فاضي مالوش وجود عنده.

~~~text touch uploads/.gitkeep; git status -s
?? .gitignore
?? uploads/
~~~

[[.gitkeep]] مجرد اسم الناس متفقة عليه لملف فاضي. أي اسم هينفع.

وفيه سبب تالت مبيبانش في أي أمر: الملف اتحفظ في فولدر تاني، أو لسه متحفظش في المحرر (النقطة جنب اسمه في VS Code).` },
            { lvl: 'تحدي', t: R`آخر اليوم وعندك ١٠ مشاريع جوه [[~/projects]]. اكتب [[all-status.sh]] يقولك أنهي واحد فيه شغل متحفظش، وكام ملف.`, done: R`سطر لكل repo، والفولدرات اللي مش repo مبتظهرش، والأرقام زي [[git status -s]] جوه كل واحد.`, sol: R`~~~bash all-status.sh
#!/usr/bin/env bash
# all-status.sh FOLDER: which of my projects still have work that is not committed?
cd "$__{1:-.}" || exit 1
for dir in */; do
  [ -d "$dir/.git" ] || continue
  changes=$(git -C "$dir" status -s | wc -l)
  if [ "$changes" -eq 0 ]; then echo "ok       $dir"
  else echo "$changes to save $dir"; fi
done
~~~

~~~text bash all-status.sh .
ok       blog/
ok       empty/
ok       notes/
2 to save shop/
~~~

- **[[*/]]:** الفولدرات بس، مش الملفات.
- **[[[ -d "$dir/.git" ] || continue]]:** مش repo؟ عدّي. من غيرها [[git -C photos status]] ممكن يطلع لفوق ويلاقي repo تاني ويكدب عليك.
- **[[git status -s | wc -l]]:** سطر لكل ملف، فعدد السطور هو عدد الملفات. عشان كده الشكل المختصر أنفع في السكربتات.

حدوده: «ok» معناها كل حاجة اتعملها commit، مش إنها اترفعت. دي تتزوّد لما توصل لدرس «git remote / push / pull».` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g" GIT_CONFIG_NOSYSTEM=1; git config --global user.name ali; git config --global user.email ali@example.com
git init -q shop; cd shop; for f in edited ready both gone; do echo 1 > $f; done; git add .; git commit -qm first
echo 2 >> edited; echo 2 >> ready; git add ready; echo 2 >> both; git add both; echo 3 >> both; rm gone; echo n > news; git add news; echo n > new; mkdir empty
git status -s
git commit -qm second; git show HEAD:both | tail -1; echo '*.log' > .gitignore; echo x > a.log; git status -s --ignored | grep '!!'`, expect: [R`MM both
 M edited
 D gone
A  news
M  ready
?? new
2
!! a.log`] },
          ],
        },
        {
          cmd: "git add / commit",
          title: "احفظ نقطة في التاريخ",
          desc: "[[add]] بيجهز التعديلات، و [[commit]] بيحفظها برسالة. اكتب الرسالة بتوصف عملت إيه، زي «add login validation» مش «update». و [[add -p]] بيعرض عليك كل تعديل لوحده تختار تضيفه ولا لأ، وده بيخلي كل commit فيه حاجة واحدة بس.",
          example: R`git add index.js
git add .
git add -p
git commit -m "add login validation"`,
          try: "اعمل تلات commits، كل واحد فيه تعديل واحد بس.",
          deep: {
            why: "ده قلب Git: إنك تحفظ «نقطة» في تاريخ المشروع ترجعلها في أي وقت، ومعاها رسالة بتقول عملت إيه.",
            how: R`الحفظ في Git خطوتين، مش خطوة واحدة، وده عن قصد.

[[git add]] بينقل التعديلات لمنطقة التحضير. تشبيه: بتحط حاجات في شنطة. تقدر تحط ملف ملف، وتختار إيه يدخل وإيه ميدخلش.

[[git commit]] بياخد كل اللي في الشنطة ويحفظه كنقطة واحدة في التاريخ. والنقطة دي بتاخد رقم فريد اسمه hash (زي [[a1b2c3d]])، وفيها: صورة كاملة من المشروع، والرسالة، ومين عملها، وإمتى، وأنهي commit قبلها.

ليه خطوتين؟ عشان لو عدّلت ٥ ملفات في حاجتين مختلفتين (إصلاح bug وميزة جديدة)، تقدر تعمل commit للإصلاح لوحده، وبعدين commit للميزة لوحدها. كده التاريخ بيبقى واضح، ولو الميزة عملت مشكلة ترجع فيها من غير ما تلمس الإصلاح.

و [[add -p]] بيروح أبعد: بيوريك كل تعديل جوه الملف لوحده ويسألك تضيفه ولا لأ.`,
            when: "كل ما تخلّص حاجة صغيرة شغالة: ميزة، أو إصلاح، أو تعديل. commits صغيرة كتير أحسن من commit واحد ضخم في آخر اليوم.",
            mistakes: "رسايل زي «update» أو «fix» أو «asdf». بعد شهر مش هتعرف ده كان إيه. اكتب إيه اللي اتغير: «fix login redirect after logout». ولو عايز صيغة ثابتة للفريق كله، شوف Conventional Commits و commitlint في تاب فحص الكود. و [[git add .]] من غير ما تبص على [[status]]، فتضيف حاجات مش عايزها."
          },
          teach: R`## الأول: الحفظ خطوتين

[[git add]] بيحط التعديل في منطقة التحضير (الشنطة)، و [[git commit]] بيقفل الشنطة ويحفظها نقطة في التاريخ. كل الناتج تحت من repo تجربة على ويندوز (Git 2.56)، والأوامر نفسها في أي ترمنال.

---

## ١. [[git add index.js]]

ضيف الملف ده بس. مبيطبعش حاجة لو نجح، وتتأكد بـ [[git status -s]] (الحرف في العمود الأول). وتقدر تكتب أكتر من ملف: [[git add a.js b.js]].

## ٢. [[git add .]]

النقطة [[.]] معناها «الفولدر الحالي وكل اللي جواه». فبيضيف كل تعديل وكل ملف جديد تحت مكانك، ما عدا اللي في [[.gitignore]]. وفيه [[git add -A]] (all): كل الـ repo حتى لو انت واقف في فولدر جوه. والاتنين بيضيفوا كمان الملفات اللي اتمسحت.

> قبل [[git add .]] بص على [[git status]]، وإلا هتضيف ملفات مش قاصدها. ولو الشجرة فيها حاجات مش بتاعتك ([[.env]] متعدّل، أو سكرين شوت)، اختار بالاسم أو بالاستبعاد [[git add -A -- . ':!shot.png']]: درس «commit لملفاتك بس». وقبل أول commit لمشروع، افحص الأسرار وملفات الـ build: درس «فحص أسرار قبل الـ commit».

---

## ٣. [[git add -p]]

[[-p]] اختصار [[--patch]]. بدل ما يضيف الملف كله، بيقسمه «حتت» (hunks)، كل حتة تعديل في مكان، ويسألك على كل واحدة. جربته على ملف فيه تعديلين بعاد عن بعض، الأول إصلاح bug والتاني ميزة:

~~~text الناتج
@@ -1,4 +1,4 @@
-l1
+L1 fix bug
 l2
 l3
 l4
(1/2) Stage this hunk [y,n,q,a,d,k,K,j,J,g,/,e,p,P,?]? y
@@ -7,4 +7,4 @@ l6
 l7
 l8
 l9
-l10
+L10 new feature
(2/2) Stage this hunk [y,n,q,a,d,K,J,g,/,e,p,P,?]? n
~~~

[[(1/2)]] يعني الحتة الأولى من اتنين. و [[-]] السطر القديم و [[+]] الجديد (التفاصيل في درس git diff). أهم الحروف:

| الحرف | معناه |
|---|---|
| [[y]] | yes، ضيف الحتة دي |
| [[n]] | no، سيبها في ملفك ومتدخلهاش الـ commit الجاي |
| [[q]] | quit، اخرج وسيب الباقي |
| [[a]] | ضيف دي وكل اللي بعدها في الملف |
| [[s]] | split، قسّم الحتة لأصغر (بيظهر لما ينفع) |
| [[?]] | اطبعلي معنى كل حرف من دول وكمّل السؤال |

بعدها [[git status -s]] بيقول [[MM p.txt]]: الإصلاح متجهز والميزة لأ. كده تعمل commit للإصلاح لوحده.

---

## ٤. [[git commit -m "add login validation"]]

[[-m]] (message) والرسالة بين علامات تنصيص. من غير [[-m]]، Git بيفتح المحرر (اللي في [[core.editor]]) تكتب فيه الرسالة. وده ناتج أول ٣ commits في الـ repo:

~~~text الناتج
[main (root-commit) 67c4ee3] add a
 1 file changed, 1 insertion(+)
 create mode 100644 a.txt
[main 38e486c] add b
 1 file changed, 1 insertion(+)
 create mode 100644 b.txt
[main 0bf4c4e] update a
 1 file changed, 1 insertion(+)
~~~

| الحتة | معناها |
|---|---|
| [[main]] | الـ branch اللي اتحفظ عليها |
| [[(root-commit)]] | ده أول commit في الـ repo (ملوش أب) |
| [[67c4ee3]] | الـ hash المختصر بتاع الـ commit الجديد |
| [[add a]] | رسالتك |
| [[1 file changed, 1 insertion(+)]] | ملف واحد اتغير، وسطر واحد اتضاف |
| [[create mode 100644 a.txt]] | الملف جديد في الـ repo، و [[100644]] معناها ملف عادي (السكربت القابل للتشغيل [[100755]]) |

---

## ٥. لما تنسى الـ add

~~~text git commit -m "x" بعد تعديل ملف قديم من غير add
Changes not staged for commit:
...
	modified:   a.txt

no changes added to commit (use "git add" and/or "git commit -a")
~~~

~~~text git commit -m "x" وفيه ملف جديد بس
Untracked files:
...
	n.txt

nothing added to commit but untracked files present (use "git add" to track)
~~~

الاتنين بيرجعوا exit code [[1]] ومبيحفظوش حاجة. [[git commit -a]] اللي في النصيحة بيعمل add لكل ملف Git **متابعه أصلًا** وبعدين commit، بس مش بياخد الملفات الجديدة.

---

## ٦. الـ solCode

~~~bash
echo a > a.txt && git add a.txt && git commit -m "add a"
echo b > b.txt && git add b.txt && git commit -m "add b"
echo a2 >> a.txt && git add a.txt && git commit -m "update a"
git log --oneline
~~~

[[echo a > a.txt]] بيكتب [[a]] في ملف جديد (لو موجود بيمسح اللي فيه)، و [[>>]] بيضيف في الآخر من غير ما يمسح. و [[&&]] بتوقف السلسلة لو خطوة فشلت. الناتج الأخير:

~~~text الناتج
0bf4c4e update a
38e486c add b
67c4ee3 add a
~~~

### في PowerShell

| | PowerShell 7 | Windows PowerShell 5.1 |
|---|---|---|
| [[&&]] | شغالة | مش موجودة، افصل بـ [[;]] أو سطور |
| [[echo a > a.txt]] | ملف نصي عادي | ملف UTF-16، و Git بيشوفه binary |

جرّبت السطور دي في 5.1 وبعدين [[git diff --stat]]:

~~~text الناتج في PowerShell 5.1
 a.txt | Bin 8 -> 16 bytes
 1 file changed, 0 insertions(+), 0 deletions(-)
~~~

[[Bin]] يعني Git مش قادر يوريك السطور. في 5.1 اكتب الملفات بـ [[Set-Content a.txt a]] و [[Add-Content a.txt a2]] بدل [[>]] و [[>>]]، أو استخدم PowerShell 7.

---

## الخلاصة

| الأمر | بيضيف إيه |
|---|---|
| [[git add FILE]] | الملف ده لوحده، بالشكل اللي هو عليه دلوقتي |
| [[git add .]] | كل حاجة تحت الفولدر الحالي |
| [[git add -A]] | كل حاجة في الـ repo كله، حتى لو انت واقف في فولدر جواه |
| [[git add -p]] | حتت بتختارها انت |
| [[git commit -m "..."]] | يحفظ اللي في التحضير بس |

commit = حاجة واحدة ورسالة بتقول عملت إيه.`,
          lines: [
            "جهّز ملف واحد للحفظ.",
            "جهّز كل التعديلات في الفولدر.",
            "[[-p]] patch: اعرض كل تعديل لوحده واسألني أضيفه ولا لأ (y أو n).",
            "احفظ نقطة برسالة بتوصف التعديل."
          ],
          sol: R`كل commit بيطبع سطر زي [[[main 8a61323] edit old]] وتحته [[1 file changed, 1 insertion(+)]]. وفي الآخر [[git log --oneline]] المفروض يوري تلات سطور، كل سطر رسالة واضحة بتوصف تعديل واحد، الأحدث فوق.

المقصود من التمرين إن كل commit يبقى فيه حاجة واحدة، فلو حبيت ترجّع واحد منهم بعدين ترجّعه لوحده. استخدم [[git add ملف]] أو [[git add -p]] عشان تختار، مش [[git add .]] على كل حاجة.

الغلط الشائع: تنسى الـ add. لو كنت عدّلت ملف git متابعه أصلًا، [[git commit -m "..."]] هيطبع [[no changes added to commit (use "git add" and/or "git commit -a")]]. ولو الملف جديد خالص، هيطبع [[nothing added to commit but untracked files present (use "git add" to track)]]. الاتنين معناهم: اعمل [[git add]] الأول. ولو [[git log]] وراك commit فيه ٣ ملفات مالهمش علاقة ببعض، يبقى عملت add لكله مرة واحدة.`,
          solCode: R`echo a > a.txt && git add a.txt && git commit -m "add a"
echo b > b.txt && git add b.txt && git commit -m "add b"
echo a2 >> a.txt && git add a.txt && git commit -m "update a"
git log --oneline`,
          ref: [
            { t: "git-scm: git-add", url: "https://git-scm.com/docs/git-add" },
            { t: "git-scm: git-commit", url: "https://git-scm.com/docs/git-commit" },
            { t: "Pro Git: Recording Changes to the Repository", url: "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository" },
            { t: "Pro Git: Commit Guidelines", url: "https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project#_commit_guidelines" },
          ],
          pre: ["git/git status", "git/git config"],
          practice: [
            { lvl: 'سريع', t: R`توقّع: [[app.js]] قديم وعدّلته، و [[login.js]] ملف جديد. كتبت [[git commit -am 'Add login']]. إيه اللي دخل؟`, done: R`جاوبت «[[app.js]] بس»، وشفت [[?? login.js]] لسه موجود.`, sol: R`~~~text git commit -am 'Add login'
[main 44256a7] Add login
 1 file changed, 1 insertion(+)
~~~

~~~text git status -s
?? login.js
~~~

[[-a]] بتجهّز الملفات اللي **Git متابعها أصلًا**. الجديد مش منهم. النتيجة commit اسمه «Add login» ومفيهوش login: اللي هينزّله عنده هيقع.

[[-am]] مريح لتعديل في ملفات موجودة. أول ما يبقى فيه ملف جديد: [[git status]]، وبعدين [[git add]] بالاسم.` },
            { lvl: 'تطبيق', t: R`عدّلت في نفس القعدة تلات حاجات مالهاش علاقة ببعض: فحص الباسورد في [[login.js]]، وحساب السلة في [[cart.js]]، وشرح في [[README.md]]. احفظهم تلات commits برسايل تتفهم.`, done: R`[[git log --oneline --stat]] فيه تلات commits، كل واحد ملف واحد.`, sol: R`~~~bash
git status -s
git add login.js  && git commit -m 'Check the password before login'
git add cart.js   && git commit -m 'Fix the cart total'
git add README.md && git commit -m 'README: how to run the shop'
git log --oneline --stat
~~~

~~~text الناتج
3a76fd3 README: how to run the shop
 README.md | 2 ++
 1 file changed, 2 insertions(+)
961d9d0 Fix the cart total
 cart.js | 1 +
 1 file changed, 1 insertion(+)
7e45b4b Check the password before login
 login.js | 1 +
 1 file changed, 1 insertion(+)
7a56cc5 first version
 README.md | 1 +
 cart.js   | 1 +
 login.js  | 1 +
 3 files changed, 3 insertions(+)
~~~

ليه التعب ده؟ بكرة حساب السلة يطلع غلط، وعايز ترجّعه لوحده. لو التلاتة في commit واحد اسمه [[updates]]، هترجّع فحص الباسورد معاه.

التعديلين في **نفس الملف**؟ [[git add -p]] بيسألك على كل حتة لوحدها (في الشرح فوق).` },
            { lvl: 'تطبيق', t: R`صلّح: مشروع جديد، كتبت [[git add .]] و [[.env]] دخل الـ staging. [[git restore --staged .env]] طلّع خطأ. ليه؟ شيله من غير ما يتمسح من جهازك، وامنعه يرجع.`, done: R`[[.env]] لسه على جهازك، و [[git status -s]] فيه [[.gitignore]] و [[app.js]] بس.`, sol: R`~~~text git restore --staged .env
fatal: could not resolve HEAD
~~~

[[restore --staged]] معناها «رجّع الـ staging زي آخر commit»، ولسه مفيش ولا commit ([[HEAD]] اسمه آخر commit). في الحالة دي:

~~~text git rm --cached .env; git status -s
rm '.env'
A  app.js
?? .env
~~~

~~~text echo .env > .gitignore; git add .; git status -s
A  .gitignore
A  app.js
~~~

**[[--cached]] أهم كلمة هنا:** شيله من الـ staging بس. من غيرها [[git rm]] عايز يمسح الملف نفسه.

وبعد أول commit، [[git restore --staged]] بيشتغل عادي:

~~~text git add .; git restore --staged notes.txt; git status -s
M  app.js
?? notes.txt
~~~` },
            { lvl: 'تطبيق', t: R`أربع رسايل من Git، اعملهم بإيدك واكتب سبب كل واحدة وحلها: [[nothing added to commit but untracked files present]]، و [[nothing to commit, working tree clean]]، و [[pathspec 'aap.js' did not match any files]]، و [[pathspec 'login' did not match any file(s) known to git]].`, done: R`الأربع رسايل طلعولك بالقصد، وكل واحدة جنبها الأمر الصح.`, sol: R`~~~text ١. git commit -m 'first' والملف جديد (آخر سطر)
nothing added to commit but untracked files present (use "git add" to track)
~~~

نسيت [[git add]]. الحل مكتوب بين القوسين في الرسالة نفسها.

~~~text ٢. git commit تاني على طول
On branch main
nothing to commit, working tree clean
~~~

مش خطأ: كل حاجة محفوظة. لو متأكد إنك عدّلت، الملف متحفظش في المحرر، أو انت في فولدر تاني.

~~~text ٣. git add aap.js
fatal: pathspec 'aap.js' did not match any files
~~~

غلطة في اسم الملف، أو انت في فولدر تاني. اكتب أول حرفين و Tab والترمنال يكمّل.

~~~text ٤. git commit -m Add login page
error: pathspec 'login' did not match any file(s) known to git
error: pathspec 'page' did not match any file(s) known to git
~~~

نسيت علامات التنصيص. [[-m]] خدت [[Add]] بس، و [[login]] و [[page]] اتفهموا أسامي ملفات. الصح: [[git commit -m "Add login page"]].` },
            { lvl: 'تحدي', t: R`رسالة تتفهم بعد سنة. (١) صلّح الخمس رسايل: [[fix]]، و [[updates]]، و [[asdf]]، و [[fixed the bug in the cart that mona told me about yesterday]]، و [[changed cart.js]]. (٢) غيّرت الضريبة من 14% لـ 15%: اكتب commit بعنوان وشرح للسبب، من غير ما تفتح محرر.`, done: R`كل عنوان تحت ٥٠ حرف وبيقول النتيجة مش اسم الملف، و [[git log -1]] فيه عنوان وفقرة.`, sol: R`| قبل | بعد |
|---|---|
| [[fix]] | [[Fix cart total when the coupon is empty]] |
| [[updates]] | تتقسم: [[Add the search page]] و [[Update the phone number]] |
| [[asdf]] | [[Show an error when login fails]] |
| [[fixed the bug ... mona told me about]] | [[Keep the cart after a page refresh]]، وكلام منى في الشرح |
| [[changed cart.js]] | [[Round prices to two digits]] |

اسم الملف والتاريخ واسمك مسجّلين لوحدهم. الرسالة للحاجة اللي Git ميعرفهاش: **ليه**.

~~~bash
git add cart.js
git diff --staged --stat                 # آخر بصّة
git commit -m 'Raise the tax to 15%' -m 'The new rate starts in January. Old invoices keep the tax saved inside them.'
~~~

~~~text git log -1
commit c27e8c557e98fc8724d9a81f298c9eafd3ac4b20
Author: Ahmed <ahmed@example.com>
Date:   Sun Dec 20 09:02:00 2026 +0200

    Raise the tax to 15%

    The new rate starts in January. Old invoices keep the tax saved inside them.
~~~

كل [[-m]] فقرة. الأولى العنوان، وهو اللي بيظهر في [[--oneline]] وعلى GitHub. اختبار سريع للعنوان: كمّل جملة «لو طبّقت الـ commit ده هو هـ…».` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g" GIT_CONFIG_NOSYSTEM=1 LC_ALL=C; git config --global user.name ali; git config --global user.email ali@example.com
git init -q shop; cd shop; echo 1 > app.js; echo P=1 > .env; git add .; git restore --staged .env 2>&1 | grep -o 'could not resolve .*HEAD'; git rm -q --cached .env; git status -s; ls -A | grep env
echo .env > .gitignore; git add .; git commit -qm first; echo 2 >> app.js; echo n > login.js; git commit -qam 'Add login'; git status -s
git commit -m Add login page 2>&1 | head -1; git commit -m x 2>&1 | tail -1
git add .; git commit -qm 'Title' -m 'Body text.'; git log -1 --format='%s|%b'`, expect: [R`could not resolve`, R`A  app.js
?? .env
.env`, R`?? login.js`, R`error: pathspec 'login' did not match`, R`nothing added to commit but untracked files present`, R`Title|Body text.`] },
          ],
        },
        {
          cmd: "git log",
          title: "التاريخ",
          desc: R`[[--oneline]] سطر لكل commit، و [[--graph --all]] بيرسم الـ branches. الرقم اللي في أول كل سطر هو الـ hash، ودي البصمة اللي بتستخدمها عشان تشاور على commit معين.

وأهم سؤال بعد أي [[git pull]]: **إيه اللي نزل؟** [[git log A..HEAD]] معناها «الـ commits اللي في HEAD ومش في A»، فلو A هو المكان اللي كنت فيه قبل الـ pull ([[ORIG_HEAD]]، أو الرقم الأول في سطر [[Updating 3a872d4..1bfa2a2]])، يطلعلك اللي نزل بالظبط، و [[git rev-list --count A..HEAD]] عددهم. وقبل الـ pull أصلًا: [[git fetch]] وبعدين [[git status -sb]] بيقولك [[## main...origin/main [behind 3] ]]، و [[git log HEAD..origin/main]] بيوريك التلاتة دول قبل ما ينزلوا.`,
          example: R`git log
git log --oneline
git log --oneline --graph --all
git log -p index.js
git show a1b2c3d
git log --format="%h %ad %s" --date=short ORIG_HEAD..HEAD
git rev-list --count ORIG_HEAD..HEAD
git status -sb`,
          try: "اعرض التاريخ بالشكل المختصر، وافتح commit منهم بـ [[git show]].",
          deep: {
            why: "عشان تشوف تاريخ المشروع: مين عمل إيه، وإمتى، وليه. ولما حاجة تبوظ، تعرف آخر مرة كانت شغالة فيها.",
            how: R`كل commit بيشاور على الـ commit اللي قبله، فبيعملوا سلسلة. [[git log]] بيبدأ من آخر commit ويمشي لورا في السلسلة ويعرضهم.

كل commit ليه رقم طويل اسمه hash، زي [[a1b2c3d4e5...]]. الرقم ده بيتحسب من محتوى الـ commit كله، فمستحيل اتنين يبقوا بنفس الرقم، ولو حد غيّر حاجة في commit قديم، رقمه هيتغير. وعادةً أول ٧ حروف كفاية عشان تشاور عليه.

[[--oneline]] بيعرض كل commit في سطر (الرقم المختصر والرسالة). و [[--graph --all]] بيرسم الـ branches بخطوط، فتشوف فين اتفرعت وفين اتدمجت. و [[-p file]] بيوريك التعديلات نفسها اللي حصلت في ملف معين عبر الزمن. و [[git show hash]] بيفتح commit واحد بكل تفاصيله.

وهو بيفتح جوه [[less]]، فـ q للخروج.`,
            when: "عايز تعرف امتى اتغيرت حاجة. تجيب رقم commit عشان ترجعله أو تشوفه. تراجع شغلك قبل ما ترفعه.",
            mistakes: "إنك متعرفش تخرج منه: q. ورسايل commits مش واضحة بتخلي [[log]] ملوش أي فايدة."
          },
          teach: R`## الأول: [[git log]] بيمشي لورا

كل commit فيه رقم الـ commit اللي قبله، فبيعملوا سلسلة. [[git log]] بيبدأ من آخر commit ويمشي لورا. الناتج تحت من repo تجربة على ويندوز (Git 2.56) فيه ٤ commits على main و branch اسمها [[feature/login]]، ونفس الشكل على لينكس.

---

## ١. [[git log]]

~~~text git log -n 1
commit c4f142a073a3ff9a302e1041dd306033245aa2f0
Author: Your Name <you@example.com>
Date:   Tue Oct 6 13:33:41 2026 +0300

    p
~~~

| السطر | معناه |
|---|---|
| [[commit c4f142a0...]] | الـ hash الكامل: ٤٠ حرف بيتحسبوا من محتوى الـ commit كله |
| [[Author:]] | الاسم والإيميل اللي في [[git config]] |
| [[Date:]] | الوقت، و [[+0300]] فرق التوقيت عن جرينتش |
| السطر المزاح لجوه | رسالة الـ commit |

لما الـ log أطول من الشاشة بيفتح في برنامج اسمه [[less]] (الـ pager): بتنزل بالأسهم أو المسافة، و [[q]] للخروج. ده نفس الكلام في Git Bash و PowerShell.

---

## ٢. [[git log --oneline]]

سطر لكل commit: الـ hash المختصر (أول ٧ حروف) والرسالة.

~~~text الناتج
ac7013e fix a
c4f142a p
0bf4c4e update a
38e486c add b
67c4ee3 add a
~~~

في الترمنال بتشوف كمان [[(HEAD -> main)]] جنب آخر commit: ده معناه انت واقف هنا وعلى main. (لما توجّه الناتج لملف أو pipe، Git بيشيل الزينة دي.)

---

## ٣. [[git log --oneline --graph --all]]

- [[--graph]]: ارسم خطوط تبين مين اتفرّع من مين.
- [[--all]]: كل الـ branches، مش اللي انت عليها بس.

~~~text الناتج
* 4707e05 add login page
| * ac7013e fix a
|/  
* c4f142a p
* 0bf4c4e update a
* 38e486c add b
* 67c4ee3 add a
~~~

اقراه من تحت لفوق: ٤ commits في خط واحد لحد [[c4f142a]]. هنا الخط اتفرّع ([[|/]]): فرع فيه [[fix a]] (ده main)، وفرع فيه [[add login page]] (ده feature/login). كل [[*]] commit، والخطوط [[|]] و [[/]] بتوصّلهم بأبهاتهم.

---

## ٤. [[git log -p index.js]]

[[-p]] (patch) بيوري التعديل نفسه تحت كل commit، واسم الملف بعدها بيقصر التاريخ على الملف ده بس. جربته على [[a.txt]] مع [[--oneline]]:

~~~text git log --oneline -p a.txt (جزء)
ac7013e fix a
diff --git a/a.txt b/a.txt
...
@@ -1,2 +1,3 @@
 a
 a2
+c
0bf4c4e update a
...
 a
+a2
67c4ee3 add a
...
+a
~~~

يعني الملف ده اتغيّر في ٣ commits بس، وكل واحد ضاف سطر. كده بتعرف سطر معين دخل إمتى.

---

## ٥. [[git show a1b2c3d]]

بيفتح commit واحد: نفس رأس [[git log]] وتحته الـ diff بتاعه. [[a1b2c3d]] في المثال مثال، حط hash من عندك:

~~~text git show 0bf4c4e
commit 0bf4c4e4e89ae31afe7d9b7012ef0457e8574fd9
Author: Your Name <you@example.com>
Date:   Tue Oct 6 13:33:40 2026 +0300

    update a

diff --git a/a.txt b/a.txt
index 7898192..9ad2ebb 100644
--- a/a.txt
+++ b/a.txt
@@ -1 +1,2 @@
 a
+a2
~~~

كتبت ٧ حروف بس، و Git كمّل الـ hash لوحده. وتقدر تشاور بالمكان بدل الرقم: [[git show HEAD]] آخر commit، و [[HEAD~1]] اللي قبله. ولو عايز ملخص من غير الـ diff: [[git show --stat HEAD]].

---

## ٦. إيه اللي نزل في الـ pull؟ [[A..HEAD]]

السؤال اللي بييجي بعد كل [[git pull]]: «إيه الجديد؟». المعمل: ريبو bare اسمه [[origin.git]] (بدل GitHub)، وزميلتك [[sara]] رفعت ٣ commits، وانت ([[ali]]) لسه منزّلتهمش. اتجرّب على Git Bash في ويندوز (Git 2.56).

### قبل الـ pull: [[git fetch]] و [[git status -sb]]

~~~text git status -sb (قبل fetch)
## main...origin/main
~~~

مكتوب إنك متساوي مع [[origin/main]]! بس [[origin/main]] ده نسخة **عندك** من آخر مرة كلّمت فيها السيرفر. [[git fetch]] بيحدّثها من غير ما يلمس ملفاتك:

~~~text git fetch && git status -sb
## main...origin/main [behind 3]
~~~

- [[-s]] short، و [[-b]] اطبع سطر الـ branch.
- [[main...origin/main]]: الـ branch بتاعك، والـ branch اللي بيتابعه على السيرفر.
- [[[behind 3] ]]: السيرفر فيه ٣ commits انت معندكش. ولو عندك commits مارفعتهاش هيقول [[[ahead 1] ]]، ولو الاتنين [[[ahead 1, behind 1] ]] (اتجرّبوا التلاتة).

وتشوف التلاتة دول قبل ما ينزلوا:

~~~text git log --oneline HEAD..origin/main
1bfa2a2 README: how to run
924ce9e Fix cart total
10098d5 Add login page
~~~

### الـ [[..]] معناها إيه بالظبط؟

[[A..B]] = «الـ commits اللي توصلها من [[B]] ومتوصلهاش من [[A]]». يعني اللي في B زيادة عن A. فـ [[HEAD..origin/main]] = اللي على السيرفر ومش عندك، و [[origin/main..HEAD]] = اللي عندك ومش على السيرفر (اللي مارفعتهوش). والترتيب بيفرق:

~~~text لما يبقى عندك commit وسارة عندها commit
git log --oneline HEAD..origin/main     →  ad2bebe Sara: tax fix
git log --oneline origin/main..HEAD     →  45f4587 My local work
~~~

وبتلات نقط [[A...B]] = اللي في واحد فيهم بس، من الناحيتين، و [[--left-right]] بيعلّم كل واحد جاي منين:

~~~text git log --oneline --left-right HEAD...origin/main
< 45f4587 My local work
> ad2bebe Sara: tax fix
~~~

### بعد الـ pull: [[ORIG_HEAD..HEAD]]

~~~text git pull --ff-only
Updating 3a872d4..1bfa2a2
Fast-forward
 README.md | 1 +
 app.js    | 2 +-
 login.js  | 1 +
 3 files changed, 3 insertions(+), 1 deletion(-)
~~~

أول سطر هو الإجابة: [[Updating 3a872d4..1bfa2a2]] = كنت فين، وبقيت فين. خد الرقم الأول:

~~~bash
git log --format="%h %ad %s" --date=short 3a872d4..HEAD
git rev-list --count 3a872d4..HEAD
~~~

~~~text الناتج
1bfa2a2 2026-10-19 README: how to run
924ce9e 2026-10-18 Fix cart total
10098d5 2026-10-14 Add login page
3
~~~

| الحتة | معناها |
|---|---|
| [[--format="%h %ad %s"]] | شكل السطر: [[%h]] الهاش المختصر، و [[%ad]] تاريخ الـ author، و [[%s]] أول سطر في الرسالة |
| [[--date=short]] | التاريخ [[2026-10-19]] بس، من غير الساعة والمنطقة |
| [[3a872d4..HEAD]] | اللي في HEAD دلوقتي ومكانش في [[3a872d4]]: اللي نزل |
| [[git rev-list --count]] | [[rev-list]] بيطبع الهاشات (أمر للسكربتات)، و [[--count]] بيطبع عددهم بس |

ولو مش حافظ الرقم؟ git بيحفظه لك:

- [[ORIG_HEAD]]: الـ [[pull]] و [[merge]] و [[reset]] و [[rebase]] بيكتبوا فيه مكانك قبلهم. فـ [[git log --oneline ORIG_HEAD..HEAD]] نفس التلات سطور.
- [[HEAD@{1}]]: مكان HEAD قبل آخر حركة، من الـ reflog (درس «git reflog»). [[git log --oneline HEAD@{1}..HEAD]] برضه نفس النتيجة.
- [[git diff --stat ORIG_HEAD HEAD]]: الملفات اللي اتغيرت بالأرقام، زي ملخص الـ pull بالظبط.

⚠️ [[ORIG_HEAD]] بيتكتب فوقه مع أي [[reset]] أو [[merge]] بعدها، فلو هتسأل بعدين خزّن الرقم: [[before=$(git rev-parse HEAD)]] قبل الـ pull.

### الأخطاء اللي هتقابلها

~~~text git log --oneline A..HEAD
fatal: ambiguous argument 'A..HEAD': unknown revision or path not in the working tree.
~~~

[[A]] هنا اسم مكانه (placeholder)، ولازم تحط هاش أو branch أو tag حقيقي. و [[unknown revision]] معناها git ملقاش حاجة بالاسم ده. و [[git rev-list --count]] من غير نطاق بيطبع صفحة الاستخدام ويخرج بـ [[129]].

---

## الخلاصة

| الأمر | بيوري |
|---|---|
| [[git log]] | كل commit بالتفصيل (q للخروج) |
| [[git log --oneline]] | سطر لكل commit |
| [[git log --oneline --graph --all]] | الـ branches مرسومة |
| [[git log -p FILE]] | تاريخ ملف واحد بالتعديلات |
| [[git show HASH]] | commit واحد بالـ diff بتاعه |
| [[git fetch]] ثم [[git status -sb]] | [[behind]] و [[ahead]] قبل ما تعمل pull |
| [[git log HEAD..origin/main]] | اللي هينزل لو عملت pull |
| [[git log ORIG_HEAD..HEAD]] | اللي نزل في آخر pull |
| [[git rev-list --count A..B]] | عدد الـ commits بس |`,
          lines: [
            "اعرض كل الـ commits بالتفاصيل. q للخروج.",
            "كل commit في سطر: الرقم (hash) والرسالة.",
            "ارسم الـ branches بخطوط ([[--graph]]) لكل الـ branches ([[--all]]).",
            "تاريخ ملف واحد، والتعديلات نفسها ([[-p]]).",
            "اعرض commit واحد برقمه: مين عمله وإمتى وغيّر إيه.",
            R`بعد [[git pull]]: الـ commits اللي نزلت. [[ORIG_HEAD]] مكانك قبل الـ pull، و [[..HEAD]] «لحد دلوقتي»، و [[%h %ad %s]] الهاش والتاريخ والرسالة، و [[--date=short]] التاريخ من غير ساعة.`,
            R`نفس النطاق بس عددهم: [[rev-list]] بيطبع الهاشات و [[--count]] بيعدّها بدل ما يطبعها.`,
            R`[[-s]] مختصر و [[-b]] سطر الـ branch: [[## main...origin/main]] ومعاه [[behind]] أو [[ahead]] لو فيه فرق. اعمل [[git fetch]] الأول عشان الرقم يبقى من السيرفر دلوقتي.`
          ],
          sol: R`[[git log --oneline]] بيطلّع سطر لكل commit: أول ٧ حروف من الرقم والرسالة، والأحدث فوق، والأحدث جنبه [[(HEAD -> main)]].

[[git show 8a61323]] (أو أي رقم نسخته) بيعرض [[commit]] والرقم كامل، و [[Author:]] و [[Date:]] والرسالة، وتحتهم الـ diff بتاع الـ commit ده بس: السطور اللي اتضافت بـ [[+]] واللي اتشالت بـ [[-]].

لو [[git log]] فتح شاشة ومش راضي يخلص، ده الـ pager: اضغط [[q]]. ولو [[git show]] قال [[unknown revision]] يبقى الرقم متنسخ غلط أو من repo تاني.

وبعد أي [[git pull]]: [[git log --oneline ORIG_HEAD..HEAD]] بيطلّع اللي نزل بس (نفس الرقمين اللي في سطر [[Updating]])، و [[git rev-list --count ORIG_HEAD..HEAD]] عددهم.`,
          practice: [
            { lvl: 'سريع', t: R`في أي ريبو عندك: اطبع آخر ٥ commits بالشكل [[hash تاريخ رسالة]] في سطر لكل واحد من غير ما تفتح الـ pager. وبعدين نفس الحاجة بس للـ commits اللي عملتها انت بس ([[--author]]).`, done: R`أمرين بيطبعوا ٥ سطور بالظبط بالشكل [[1bfa2a2 2026-10-19 README: how to run]]، والتاني فيه اسمك بس.`, sol: R`~~~text git --no-pager log -5 --format='%h %ad %s' --date=short
841ae7b 2026-12-20 Fix the helper
52159eb 2026-12-20 Add a helper
c2a26e2 2026-12-20 README: how to run
22de4ad 2026-12-20 Fix cart total
dde1d43 2026-12-20 Add login page
~~~

~~~text git --no-pager log -5 --author=Ahmed --format='%h %ad %s' --date=short
841ae7b 2026-12-20 Fix the helper
52159eb 2026-12-20 Add a helper
~~~

- **[[--no-pager]]** قبل [[log]] مش بعدها: ده خيار بتاع [[git]] نفسه. من غيره ممكن يفتحلك [[less]] وتخرج بـ [[q]].
- [[%h]] الـ hash المختصر، و [[%ad]] التاريخ، و [[%s]] أول سطر في الرسالة. و [[--date=short]] بيخلي التاريخ [[2026-12-20]] بس.
- التاني طبع سطرين مع إنه مكتوب [[-5]]: الفلتر بيتطبّق الأول وبعدين العد، وأحمد عنده commits اتنين بس هنا.
- [[--author]] بيدوّر بجزء من الاسم أو الإيميل، وبيفرق معاه الحرف الكبير. كتبت [[ahmed]] وطلع فاضي؟ زوّد [[-i]].` },
            { lvl: 'سريع', t: R`اقرا وتوقّع: [[git status -sb]] طبع [[## main...origin/main [ahead 2, behind 3] ]]. كام commit هيطلع في [[git log --oneline origin/main..HEAD]]؟ وفي [[HEAD..origin/main]]؟ وفي [[HEAD...origin/main]]؟ وليه [[git pull --ff-only]] هيرفض هنا؟`, done: R`كتبت ٢ و ٣ و ٥، وإن [[--ff-only]] بيرفض لأن الفرعين اتفرّعوا (فيه commits عندك مش على السيرفر)، وجرّبتها في معمل واتطابقت.`, sol: R`~~~text git status -sb
## main...origin/main [ahead 2, behind 3]
~~~

| الأمر | معناه | العدد |
|---|---|---|
| [[origin/main..HEAD]] | اللي عندي ومش على السيرفر (ahead) | ٢ |
| [[HEAD..origin/main]] | اللي على السيرفر ومش عندي (behind) | ٣ |
| [[HEAD...origin/main]] | اللي عند واحد منهم بس | ٥ |

~~~text git log --oneline HEAD...origin/main
4dec76a mine 2
8923d18 mine 1
c2a26e2 README: how to run
22de4ad Fix cart total
dde1d43 Add login page
~~~

اقراها: [[A..B]] = «B من غير A». ولو نسيت أنهي ناحية، جرّب الاتنين: واحدة فيها رسايلك انت.

~~~text git pull --ff-only (أول سطر وآخر سطر)
hint: Diverging branches can't be fast-forwarded, you need to either:
fatal: Not possible to fast-forward, aborting.
~~~

fast-forward معناها «حرّك main لقدام على نفس الخط». هنا فيه خطين: ٢ عندك و ٣ عندهم، فلازم دمج، و [[--ff-only]] وعدك إنه مش هيعمل دمج من غير ما يسألك. الحل: [[git pull]] عادي، أو [[git pull --rebase]] (درس «git pull --rebase»).` },
            { lvl: 'تطبيق', t: R`ابني معمل الدرس (ريبو bare و clone لـ [[sara]] و clone ليك). سارة ترفع ٣ commits. قبل الـ pull اطبع اللي هينزل، وبعده اطبعه تاني بطريقتين مختلفتين ([[ORIG_HEAD]] و [[HEAD@{1}]]) واتأكد إن الـ ٣ طرق نفس السطور.`, done: R`التلات أوامر بيطلّعوا نفس الـ ٣ سطور بنفس الترتيب، و [[git rev-list --count]] بيطبع [[3]].`, sol: R`~~~bash
git init -q --bare origin.git                 # السيرفر
git clone -q origin.git sara && cd sara
git config user.name Sara && git config user.email sara@example.com
echo v1 > app.js && git add . && git commit -qm 'first version' && git push -q origin main
cd .. && git clone -q origin.git ali && cd sara
echo x > login.js  && git add . && git commit -qm 'Add login page'
echo x > cart.js   && git add . && git commit -qm 'Fix cart total'
echo x > README.md && git add . && git commit -qm 'README: how to run'
git push -q origin main && cd ../ali
~~~

~~~text قبل الـ pull: git fetch -q; git log --oneline HEAD..origin/main
c2a26e2 README: how to run
22de4ad Fix cart total
dde1d43 Add login page
~~~

~~~text بعده: git pull -q; git log --oneline ORIG_HEAD..HEAD
c2a26e2 README: how to run
22de4ad Fix cart total
dde1d43 Add login page
~~~

~~~text git log --oneline 'HEAD@{1}..HEAD' ثم git rev-list --count ORIG_HEAD..HEAD
c2a26e2 README: how to run
22de4ad Fix cart total
dde1d43 Add login page
3
~~~

- **[[HEAD..origin/main]] قبل:** محتاج [[fetch]] الأول، لأن [[origin/main]] نسخة على جهازك.
- **[[ORIG_HEAD]] بعد:** Git كتب فيه مكانك قبل الـ pull.
- **[[HEAD@{1}]]:** «HEAD كان فين قبل آخر حركة». العلامات حواليه لازمة في PowerShell، لأن [[{}]] ليها معنى عنده.

الفرق بين آخر اتنين في التمرين الجاي.` },
            { lvl: 'تطبيق', t: R`صلّح الغلط: حد عمل [[git pull]] وبعدين [[git reset --soft HEAD~1]] (عشان يعدّل آخر commit)، وبعدين سأل [[git log ORIG_HEAD..HEAD]] عشان يعرف اللي نزل، وطلعله فاضي. جرّبها في المعمل، وقول ليه، وإيه اللي كان المفروض يعمله قبل الـ pull.`, done: R`شفت الناتج الفاضي، وعرفت إن الـ [[reset]] كتب فوق [[ORIG_HEAD]] (بقى الـ commit اللي قبل الـ reset)، والحل تخزّن [[before=$(git rev-parse HEAD)]] قبل الـ pull، أو تلاقي المكان القديم في [[git reflog]].`, sol: R`~~~text git rev-parse --short HEAD; git pull -q; git reset --soft HEAD~1; git log --oneline ORIG_HEAD..HEAD
7329aa2
~~~

طلع الـ hash القديم بس، واللستة فاضية. [[ORIG_HEAD]] مكان واحد، وكل أمر بيحرّك HEAD حركة كبيرة ([[pull]] و [[merge]] و [[reset]]) بيكتب فوقه. بعد الـ reset بقى هو آخر commit نزل، و [[HEAD]] وراه بواحد، فمفيش حاجة في HEAD مش في ORIG_HEAD.

الحركات كلها لسه متسجّلة:

~~~text git reflog
22de4ad HEAD@{0}: reset: moving to HEAD~1
c2a26e2 HEAD@{1}: pull -q: Fast-forward
7329aa2 HEAD@{2}: clone: from /home/ahmed/lab/origin.git
~~~

اقراها من تحت: كنت عند [[7329aa2]]، الـ pull ودّاك [[c2a26e2]]، والـ reset رجّعك واحد. يبقى اللي نزل هو من الخطوة ٢ للخطوة ١:

~~~text git log --oneline 'HEAD@{2}..HEAD@{1}'
c2a26e2 README: how to run
22de4ad Fix cart total
dde1d43 Add login page
~~~

والأضمن في سكربت: خزّن المكان بنفسك.

~~~bash
before=$(git rev-parse HEAD)
git pull -q
git log --oneline "$before..HEAD"      # مهما حصل بعد كده، $before ثابت
~~~` },
            { lvl: 'تحدي', t: R`ابني [[whatsnew.sh]]: بيعمل [[git fetch]]، ولو مفيش جديد يطبع [[up to date]] ويخرج. ولو فيه، يطبع عدد الـ commits واللستة بالتاريخ والكاتب ([[%an]])، وعدد الملفات اللي هتتغير ([[git diff --stat HEAD origin/main]])، ويسأل «أعمل pull؟». ولو الفرعين متفرّعين يقول كده بدل ما يحاول.`, done: R`على المعمل بيطبع [[3 new commits]] واللستة و [[3 files changed]]، وبعد الـ pull تشغيله تاني بيطبع [[up to date]]، ولو عملت commit محلي وسارة عملت commit بيطبع إنهم متفرّعين ومبيعملش pull.`, sol: R`~~~bash whatsnew.sh
#!/usr/bin/env bash
# whatsnew.sh: what would "git pull" bring? Looks first, then asks
git fetch -q || { echo "cannot reach the server"; exit 1; }
mine=$(git rev-list --count origin/main..HEAD)
theirs=$(git rev-list --count HEAD..origin/main)

if [ "$theirs" -eq 0 ]; then echo "up to date"; exit 0; fi
if [ "$mine" -gt 0 ]; then
  echo "split: $mine commits only here, $theirs only on the server"
  git log --oneline --graph HEAD origin/main -n 10
  exit 2
fi

echo "$theirs new commits:"
git log --format='  %h %ad %an: %s' --date=short HEAD..origin/main
git diff --stat HEAD origin/main | tail -1
read -r -p "pull now? [y/N] " answer
[ "$answer" = y ] && git pull -q --ff-only && echo "done"
~~~

~~~text فيه جديد، ورديت y
3 new commits:
  c2a26e2 2026-12-20 Sara: README: how to run
  22de4ad 2026-12-20 Sara: Fix cart total
  dde1d43 2026-12-20 Sara: Add login page
 3 files changed, 3 insertions(+)
done
~~~

~~~text تاني مرة
up to date
~~~

~~~text سارة رفعت، وانت عندك commit (رقم الخروج 2)
split: 1 commits only here, 1 only on the server
* 48d29b7 mine
| * 2939437 Add z
|/
* c2a26e2 README: how to run
* 22de4ad Fix cart total
* dde1d43 Add login page
* 7329aa2 first version
~~~

- **رقمين بيقولوا كل حاجة:** [[mine]] و [[theirs]]. [[theirs]] صفر = مفيش جديد. الاتنين فوق الصفر = اتفرّعتوا.
- **[[git diff --stat HEAD origin/main]] قبل الـ pull:** بيوريك أنهي ملفات هتتغيّر عندك وانت لسه ملمستش حاجة.
- **[[--ff-only]] مع إننا متأكدين:** لو حد رفع حاجة في الثانية اللي بين السؤال والإجابة، أسوأ حاجة هتحصل إنه يرفض.
- **أرقام خروج مختلفة:** 0 تمام، و 1 السيرفر مش واصل، و 2 متفرّعين. كده سكربت تاني يقدر يبني عليه.

**الغلط الشائع:** تنسى [[git fetch]] في الأول. السكربت هيقول [[up to date]] دايمًا، بثقة.` },
            { lvl: 'تحدي', t: R`اشرحها لزميل في ٣ سطور: ليه [[git status -sb]] قال [[## main...origin/main]] (من غير behind) مع إن فيه ٣ commits على السيرفر، وإيه اللي خلّاه يقول [[[behind 3] ]] بعدها.`, done: R`الشرح فيه إن [[origin/main]] نسخة محلية بتتحدّث بس مع [[fetch]] أو [[pull]]، و [[status]] مبيكلّمش السيرفر، فالرقم «من آخر مرة سألت».`, sol: R`إجابة نموذجية:

> «[[origin/main]] مش السيرفر، دي ورقة على جهازك مكتوب فيها آخر مرة شفت السيرفر كان فين. [[git status]] بيقارن بالورقة ومبيكلّمش النت خالص، فقال «زي بعض» وهو صادق من ناحيته. [[git fetch]] راح سأل وحدّث الورقة، فنفس الأمر قال [[[behind 3] ]].»

~~~text قبل الـ fetch
## main...origin/main
~~~

~~~text بعده
## main...origin/main [behind 3]
~~~

الشرح يبقى ناقص لو مقلتش **مين بيحدّث الورقة**: [[fetch]] و [[pull]] و [[push]]. وعشان كده [[up to date]] في [[git status]] معناها «من آخر مرة سألت»، ممكن تكون من أسبوع.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=ali GIT_AUTHOR_EMAIL=ali@example.com GIT_COMMITTER_NAME=ali GIT_COMMITTER_EMAIL=ali@example.com
git init -q --bare -b main origin.git
git clone -q origin.git sara 2>/dev/null && cd sara
echo v1 > app.js && git add . && git commit -qm "first version" && git push -q origin main
cd .. && git clone -q origin.git ali && cd sara
echo login > login.js && git add . && git commit -qm "Add login page"
echo v2 > app.js && git commit -qam "Fix cart total"
git push -q origin main && cd ../ali
git fetch -q && git status -sb
git log --oneline HEAD..origin/main | wc -l
git pull -q --ff-only
git log --format="%s" ORIG_HEAD..HEAD
echo "count=$(git rev-list --count ORIG_HEAD..HEAD)"
git status -sb`, expect: [R`## main...origin/main [behind 2]`, R`Fix cart total`, R`Add login page`, R`count=2`] },
          ],
          ref: [
            { t: "git-scm: git-log", url: "https://git-scm.com/docs/git-log" },
            { t: "git-scm: git-show", url: "https://git-scm.com/docs/git-show" },
            { t: "Pro Git: Viewing the Commit History", url: "https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History" },
            { t: "Pro Git: Revision Selection", url: "https://git-scm.com/book/en/v2/Git-Tools-Revision-Selection" },
          ],
          pre: ["git/git add / commit"],
        },
        {
          cmd: "git diff",
          title: "الفرق بالظبط",
          desc: R`[[git diff]] بيوريك الفرق سطر بسطر: السطور اللي قدامها [[+]] اتضافت، واللي قدامها [[-]] اتشالت، والسطور اللي حواليهم من غير علامة عشان تعرف المكان. السطر اللي شكله [[@@ -4,3 +4,4 @@]] فوق كل حتة بيقولك أرقام السطور دي في النسخة القديمة والجديدة.

من غير حاجة بعده، بيقارن ملفاتك بمنطقة التحضير، يعني التعديلات اللي لسه معملتلهاش [[add]]. [[--staged]] بيقارن منطقة التحضير بآخر commit، يعني بالظبط اللي هيدخل الـ commit لو عملته دلوقتي. عشان كده بعد [[git add]] الأمر العادي بيطلع فاضي، والتعديل بيبان في [[--staged]]. ولو كتبت اسمين branches بعده، بيقارن بينهم.

عوّد نفسك على [[git diff --staged]] قبل كل commit وتقرا كل سطر: هتمسك console.log نسيته، أو باسورد في ملف. ولو الناتج طويل بيفتح في less، و q للخروج.`,
          example: R`git diff
git diff --staged
git diff main feature/login`,
          try: "عدّل ملف، شوف diff، اعمل add، وشوف [[diff]] و [[diff --staged]] تاني.",
          deep: {
            why: "عشان تشوف بالظبط إيه اللي اتغير، سطر سطر، قبل ما تحفظه. دي أهم عادة تمنعك من إنك تعمل commit لحاجة غلط.",
            how: R`[[diff]] بيقارن نسختين من الملفات، ويعرض الفرق: السطور اللي عليها [[+]] (خضرا غالبًا) اتضافت، واللي عليها [[-]] (حمرا) اتشالت. وسطور حوالين التعديل من غير علامة عشان تفهم مكانه.

والمهم تعرف أنهي نسختين بيقارنهم، وده مربوط بالتلات أماكن اللي في [[status]]:

[[git diff]] لوحده بيقارن ملفاتك دلوقتي بمنطقة التحضير، يعني التعديلات اللي لسه معملتلهاش add.

[[git diff --staged]] بيقارن منطقة التحضير بآخر commit، يعني بالظبط اللي هيدخل الـ commit لو عملته دلوقتي.

وعشان كده لو عملت add لكل حاجة، [[git diff]] لوحده هيطلع فاضي، وده بيلخبط ناس كتير.

و [[git diff branch1 branch2]] بيقارن branchين ببعض.`,
            when: "قبل كل commit: [[git diff --staged]] وتقرا كل سطر. هتلاقي console.log نسيته، أو تعديل مكانش مقصود.",
            mistakes: "إنك تشغّل [[git diff]] بعد ما عملت add، فتلاقيه فاضي وتفتكر مفيش تعديلات. استخدم [[--staged]]."
          },
          teach: R`## الأول: [[diff]] بيقارن نسختين

السؤال دايمًا: **بين أنهي نسختين؟** الأوامر التلاتة في المثال بيقارنوا حاجات مختلفة. الناتج تحت من repo تجربة على ويندوز (Git 2.56): ضفت سطر [[d]] في آخر [[b.txt]].

---

## ١. [[git diff]]: ملفاتك ضد منطقة التحضير

~~~text الناتج
diff --git a/b.txt b/b.txt
index 6178079..c3219eb 100644
--- a/b.txt
+++ b/b.txt
@@ -1 +1,2 @@
 b
+d
~~~

### نقراه سطر سطر

| السطر | معناه |
|---|---|
| [[diff --git a/b.txt b/b.txt]] | بنقارن [[a/]] (القديم) بـ [[b/]] (الجديد) لنفس الملف |
| [[index 6178079..c3219eb 100644]] | بصمة محتوى الملف قبل وبعد، و [[100644]] ملف عادي |
| [[--- a/b.txt]] و [[+++ b/b.txt]] | السطور اللي عليها [[-]] من القديم، واللي عليها [[+]] من الجديد |
| [[@@ -1 +1,2 @@]] | القديم: من سطر 1 وطوله سطر واحد. الجديد: من سطر 1 وطوله سطرين |
| [[ b]] (بمسافة) | سطر متغيرش، موجود عشان تعرف المكان |
| [[+d]] | سطر اتضاف |

لما الطول ١ Git بيكتب الرقم لوحده: [[-1]] يعني [[-1,1]]. وفي الترمنال [[+]] بيبقى أخضر و [[-]] أحمر.

---

## ٢. [[git diff --staged]]: التحضير ضد آخر commit

ده بالظبط اللي هيدخل الـ commit لو عملته دلوقتي. ([[--cached]] اسم تاني لنفس الحاجة.) شوف التسلسل:

| الخطوة | [[git diff]] | [[git diff --staged]] |
|---|---|---|
| بعد التعديل، قبل add | بيوري [[+d]] | فاضي |
| بعد [[git add b.txt]] | فاضي | بيوري [[+d]] |
| بعد [[git commit]] | فاضي | فاضي |

التعديل مختفاش بعد الـ add، هو نقل من خانة لخانة. لو [[git diff]] طلع فاضي واتخضّيت، جرّب [[--staged]].

---

## ٣. [[git diff main feature/login]]: branch ضد branch

بيقارن آخر commit في الاتنين. عندي feature/login فيها [[login.js]]، و main اتضاف عليها حاجات بعد التفرّع:

~~~text git diff main feature/login --stat
 a.txt    | 1 -
 b.txt    | 1 -
 login.js | 1 +
 3 files changed, 1 insertion(+), 2 deletions(-)
~~~

[[--stat]] ملخص: كل ملف وكام سطر اتضاف ([[+]]) واتشال ([[-]]). بس استنى: feature/login مشالتش حاجة من a.txt! اللي حصل إن main **ضافت** سطور بعد التفرّع، فالمقارنة المباشرة بتبينها كأن الـ feature شالتها.

لو عايز «الـ branch دي عملت إيه من ساعة ما اتفرّعت» استخدم ٣ نقط:

~~~text git diff main...feature/login --stat
 login.js | 1 +
 1 file changed, 1 insertion(+)
~~~

[[...]] بيقارن بنقطة التفرّع، وده نفس اللي GitHub بيوريه في الـ Pull Request.

---

## ٤. ملف واحد بس

أي [[diff]] تقدر تقصره على ملف: [[git diff main feature/login -- login.js]]. الـ [[--]] بتفصل أسامي الـ branches عن أسامي الملفات.

---

## الخلاصة

~~~text
git diff                    ملفاتك      ضد  التحضير       (اللي لسه معملتلوش add)
git diff --staged           التحضير     ضد  آخر commit    (اللي هيدخل الـ commit)
git diff A B                آخر A       ضد  آخر B
git diff A...B              نقطة التفرّع ضد  آخر B         (شغل B بس)
~~~

عادة كويسة: [[git diff --staged]] قبل كل commit، واقرا كل [[+]].`,
          lines: [
            "الفرق في التعديلات اللي لسه متجهزتش.",
            "الفرق في التعديلات اللي جهزتها بـ add.",
            R`إيه اللي في [[feature/login]] ومختلف عن [[main]]. السطور [[+]] من الـ branch التاني.`
          ],
          sol: R`بعد التعديل: [[git diff]] بيوري السطر الجديد بـ [[+]] (زي [[+c]])، و [[git diff --staged]] فاضي.

بعد [[git add]] بتتقلب: [[git diff]] بقى فاضي (مفيش حاجة مش متجهزة)، و [[git diff --staged]] هو اللي بيوري نفس الـ [[+c]]. يعني [[diff]] = الشغل اللي لسه مجهزتوش، و [[--staged]] = اللي هيدخل الـ commit الجاي.

الغلط الشائع إنك تعمل add وبعدين [[git diff]] يطلع فاضي فتفتكر التعديل ضاع. هو موجود في الـ staging، شوفه بـ [[--staged]].`,
          ref: [
            { t: "git-scm: git-diff", url: "https://git-scm.com/docs/git-diff" },
            { t: "Pro Git: Viewing Your Staged and Unstaged Changes", url: "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository#_git_diff_staged" },
          ],
          pre: ["git/git add / commit"],
          practice: [
            { lvl: 'سريع', t: R`[[a.txt]] متحفظ فيه سطر [[one]]. زوّدت [[two]] وعملت [[git add]]، وزوّدت [[three]] ومعملتش. توقّع السطور اللي هتطلع بـ [[+]] في: [[git diff]]، و [[git diff --staged]]، و [[git diff HEAD]].`, done: R`تلات إجابات اتطابقوا مع الترمنال.`, sol: R`~~~text
$ git diff
+three
$ git diff --staged
+two
$ git diff HEAD
+two
+three
~~~

| الأمر | بيقارن |
|---|---|
| [[git diff]] | الـ staging بملفاتك: اللي **لسه متجهزش** |
| [[git diff --staged]] | آخر commit بالـ staging: اللي **داخل** |
| [[git diff HEAD]] | آخر commit بملفاتك: كل اللي عملته |

قبل أي commit، الأمر اللي يهمك هو التاني.` },
            { lvl: 'تطبيق', t: R`اقرا الـ diff ده وجاوب: الملف بقى أطول ولا أقصر، وبكام سطر؟ إيه التعديلين في الحساب؟ وفيه bug دخل معاهم: إيه هو؟

~~~text git diff cart.js
diff --git a/cart.js b/cart.js
index 307c87d..7b4740a 100644
--- a/cart.js
+++ b/cart.js
@@ -1,11 +1,10 @@
-const tax = 0.14

 function total(items) {
   let sum = 0
   for (const item of items) {
-    sum += item.price
+    sum += item.price * item.qty
   }
-  return sum
+  return sum * (1 + tax)
 }

 module.exports = { total }
~~~`, done: R`لقيت الـ bug من الـ diff لوحده، من غير ما تشغّل الكود.`, sol: R`- **[[@@ -1,11 +1,10 @@]]:** القديم ١١ سطر من أول سطر ١، والجديد ١٠. أقصر بواحد.
- **تعديلين:** السعر بقى مضروب في الكمية، والمجموع بيتضرب في [[(1 + tax)]].
- **الـ bug:** السطر [[-const tax = 0.14]] اتمسح، والكود الجديد بيستخدم [[tax]]. أول تشغيل: [[ReferenceError: tax is not defined]].

السطور اللي من غير علامة هي السياق، اتحطت عشان تعرف انت فين. سطر متعدّل بيظهر مرتين: [[-]] القديم وبعده [[+]] الجديد.

عادة تنفع: اقرا السطور [[-]] لوحدها الأول، واسأل على كل واحد «مين كان بيستخدم ده؟». المسح بيستخبى، الإضافة لأ.` },
            { lvl: 'تطبيق', t: R`صلّح: زميلك بيقول «[[git diff]] فاضي وانا معدّل ملف وعامل ملف جديد». اعمل الحالة، وقول ليه كل ملف مش باين، واعرضهم الاتنين.`, done: R`عرفت سبب لكل ملف، وشفت محتوى الاتنين في diff.`, sol: R`~~~text git status -s : دايمًا ابدأ بيه
M  old.js
?? new.js
~~~

- [[old.js]]: العمود الأول فيه [[M]]، يعني اتعمله add. [[git diff]] بيعرض اللي **لسه متجهزش** بس. الأمر: [[git diff --staged]].
- [[new.js]]: [[??]]، ومفيش نسخة قديمة يقارن بيها.

~~~text git diff --staged --stat
 old.js | 1 +
 1 file changed, 1 insertion(+)
~~~

~~~text git add -N new.js; git diff
diff --git a/new.js b/new.js
new file mode 100644
index 0000000..8ba3a16
--- /dev/null
+++ b/new.js
@@ -0,0 +1 @@
+n
~~~

[[-N]] (intent to add): «خلي بالك من الملف ده» من غير ما تجهّز محتواه. بعدها بيظهر في [[git diff]] زي أي ملف. أو ببساطة اعمله [[git add]] وشوفه بـ [[--staged]].

سبب تالت: الملف متحفظش في المحرر. Git بيقرا من الديسك، مش من VS Code.` },
            { lvl: 'تطبيق', t: R`تلات commits. بين الأول والأخير: أنهي ملفات اتغيّرت؟ وإيه اللي اتغيّر في [[README.md]] بالكلمة مش بالسطر؟ وإيه اللي بيحصل لو قلبت الترتيب؟`, done: R`تلات أوامر، وعرفت تقرا [[[-9-]{+10+} ]]، وقلت ليه القلب بيبدّل العلامات.`, sol: R`~~~text git diff --stat HEAD~2 HEAD
 README.md | 2 +-
 app.js    | 1 +
 2 files changed, 2 insertions(+), 1 deletion(-)
~~~

[[HEAD~2]] = «الـ commit اللي قبل الأخير بواحد كمان». القديم الأول وبعده الجديد.

~~~text git diff --word-diff HEAD~2 HEAD -- README.md (آخر سطر)
Open from [-9-]{+10+} to [-5.-]{+6, every day.+}
~~~

[[[-old-] ]] اتشالت و [[{+new+}]] اتحطت، كلمة كلمة. أحسن حاجة للنصوص والـ README. و [[--]] قبل اسم الملف بتقول «اللي جاي ملفات».

~~~text مقلوب: git diff HEAD HEAD~2 -- README.md
-Open from 10 to 6, every day.
+Open from 9 to 5.
~~~

[[git diff A B]] بيجاوب على «أعمل إيه عشان أوصل من A لـ B؟». قلبتهم، فالإجابة بقت خطوات الرجوع. لو شفت diff بيقول إنك مسحت شغلك كله، غالبًا الترتيب مقلوب.` },
            { lvl: 'تحدي', t: R`قبل كل commit: لاقي في اللي داخل بس (مش المشروع كله) أي [[console.log]] أو [[TODO]] زوّدته انت، وأي مسافة زيادة في آخر سطر. بأمرين.`, done: R`طلعوا تلات سطور وتحذير مسافة، ولو الـ [[console.log]] قديم ومتلمسش مبيطلعش.`, sol: R`~~~text git diff --staged | grep -nE '^\+.*(console\.log|TODO)'
8:+console.log('here', a)
9:+// TODO remove
16:+console.log('started')
~~~

~~~text git diff --staged --check   (رقم الخروج 2)
app.js:1: trailing whitespace.
+const a = 2
~~~

- **[[^\+]]:** السطور اللي بتبدأ بـ [[+]]، يعني اللي زوّدته. من غيرها هتلاقي السطور القديمة والممسوحة كمان.
- **[[\.]]:** نقطة حقيقية. في [[grep -E]] النقطة لوحدها معناها «أي حرف».
- **[[--check]]:** جاهز في Git: مسافات في آخر السطر، وعلامات conflict منسية. ومن غير أي كلام لو نضيف.

الرقم في أول كل سطر رقمه **في الـ diff** مش في الملف. وعايزه يحصل لوحده كل مرة؟ ده اسمه pre-commit hook، ومشروع [[no-debug.sh]] في وحدة «الـ commit بالحتة».` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g" GIT_CONFIG_NOSYSTEM=1 GIT_PAGER=cat; git config --global user.name ali; git config --global user.email ali@example.com
git init -q shop; cd shop; echo one > a.txt; git add .; git commit -qm first; echo two >> a.txt; git add .; echo three >> a.txt
p() { grep '^+[^+]' | tr '\n' ' '; echo; }; git diff | p; git diff --staged | p; git diff HEAD | p
git commit -qam second; printf 'one 5\n' > a.txt; git commit -qam third; git diff --stat HEAD~2 HEAD | head -1
printf "console.log(1)\nx = 2  \n" > b.js; git diff; git add -N b.js; git diff | grep -c '^+[^+]'; git add .; git diff --staged | grep -cE '^\+.*console\.log'; git diff --staged --check | head -1`, expect: [R`+two +three`, R`a.txt | 2 +-`, R`2
1
b.js:2: trailing whitespace.`] },
          ],
        },
        {
          cmd: ".gitignore",
          title: "ملفات Git ميشوفهاش",
          desc: "أي ملف أو فولدر مكتوب فيه Git بيتجاهله. node_modules و .env لازم يبقوا فيه من أول يوم. لو .env اتعمله commit بالغلط، [[rm --cached]] بيشيله من Git ويسيبه على جهازك. بس خد بالك: هو لسه موجود في التاريخ القديم، فغيّر أي باسورد أو key كان فيه.",
          example: R`printf "node_modules/\n.env\ndist/\n*.log\n" > .gitignore
git status
git rm --cached .env
git commit -m "stop tracking .env"`,
          try: "اعمل .env وملف log وتأكد إن [[git status]] مش شايفهم.",
          deep: {
            why: "فيه ملفات مينفعش تدخل Git أبدًا: [[node_modules]] (ضخم وبيترجع بـ npm install)، و [[.env]] (فيه باسوردات)، وملفات الـ build واللوجات. [[.gitignore]] بيقول لـ Git «متشوفش دول خالص».",
            how: R`[[.gitignore]] ملف نصي عادي في أول المشروع، وكل سطر فيه pattern. [[node_modules/]] أي فولدر بالاسم ده، و [[*.log]] أي ملف بينتهي بـ .log، و [[.env]] الملف ده بالظبط.

الملفات دي Git مش هيعرضها في [[status]]، و [[git add .]] مش هيضيفها.

بس فيه نقطة لازم تفهمها كويس: [[.gitignore]] بيأثر بس على الملفات اللي Git «مش متابعها». لو ملف دخل commit قبل كده، Git بيفضل يتابعه حتى لو ضفته في [[.gitignore]] بعدين. عشان كده فيه [[git rm --cached]]: بيقول لـ Git «بطّل تتابع الملف ده»، والملف نفسه بيفضل على جهازك.

وحتى بعد كده، الملف لسه موجود في الـ commits القديمة. فلو كان فيه باسوردات واترفعوا على GitHub، اعتبرهم اتسربوا وغيّرهم.`,
            when: "أول حاجة في أي مشروع جديد، قبل أول commit. وفيه قوالب جاهزة لكل لغة (ابحث عن «gitignore node» على GitHub).",
            mistakes: "إنك تعمل الـ [[.gitignore]] بعد ما [[.env]] أو [[node_modules]] اترفعوا، وتفتكر إن ده كفاية. ومفاتيح اتسربت في تاريخ Git ومتغيرتش. و [[!]] في أول السطر بترجّع ملف اتجاهل: [[.env.*]] وبعده [[!.env.example]] يتجاهل كل ملفات البيئة ما عدا القالب. لو كتبتها بالـ backslash قبل علامة التعجب، بقت اسم ملف حرفي بيبدأ بعلامة تعجب، والقالب يفضل متجاهَل."
          },
          teach: R`## الأول: [[.gitignore]] ملف نصي فيه أسامي

كل سطر فيه اسم أو نمط (pattern)، و Git بيتصرف كأن الملفات اللي بتطابقه مش موجودة: مش بتظهر في [[status]]، و [[git add .]] مبياخدهاش. الناتج تحت من repo تجربة على ويندوز (Git 2.56) فيه [[.env]] و [[app.log]] و [[node_modules/]] و [[index.js]].

---

## ١. قبل الـ .gitignore

~~~text git status -s
?? .env
?? app.log
?? index.js
?? node_modules/
~~~

كله ظاهر، و [[git add .]] هياخد الباسوردات والـ node_modules كلها.

---

## ٢. [[printf "node_modules/\n.env\ndist/\n*.log\n" > .gitignore]]

| الحتة | معناها |
|---|---|
| [[printf]] | اطبع الكلام ده بالظبط (أدق من [[echo]] في التعامل مع [[\n]]) |
| [[\n]] | سطر جديد |
| [[>]] | بدل ما تطبعه على الشاشة، اكتبه في ملف (ويمسح اللي كان فيه) |
| [[.gitignore]] | اسم الملف، لازم كده بالظبط وفي أول المشروع |

~~~text cat .gitignore
node_modules/
.env
dist/
*.log
~~~

| السطر | بيطابق إيه |
|---|---|
| [[node_modules/]] | أي فولدر بالاسم ده في أي مكان. الـ [[/]] في الآخر يعني فولدر بس |
| [[.env]] | أي ملف اسمه [[.env]] بالظبط |
| [[dist/]] | فولدر الـ build |
| [[*.log]] | النجمة [[*]] يعني «أي حاجة»، فأي ملف آخره [[.log]] |

---

## ٣. [[git status]] بعدها

~~~text git status -s
?? .gitignore
?? index.js
~~~

الملفات اختفت. ولو عايز تعرف مين خبّى إيه، [[git check-ignore -v]] ([[-v]] verbose):

~~~text git check-ignore -v .env app.log node_modules/m.js
.gitignore:2:.env	.env
.gitignore:4:*.log	app.log
.gitignore:1:node_modules/	node_modules/m.js
~~~

اقرا كل سطر: الملف اللي فيه القاعدة، ورقم السطر، والقاعدة، وبعدها الملف اللي اتخبّى. مثلًا [[app.log]] اتخبّى بسطر 4 ([[*.log]]).

---

## ٤. [[git rm --cached .env]]: لو [[.env]] دخل commit قبل كده

[[.gitignore]] بيأثر على الملفات اللي Git **مش متابعها** بس. عملت commit لـ [[.env]] بالغلط، وبعدين ضفت الـ [[.gitignore]] وعدّلت [[.env]]:

~~~text git status -s
 M .env
?? .gitignore
~~~

لسه ظاهر [[M]]، لأن Git متابعه. الحل:

| الحتة | معناها |
|---|---|
| [[git rm]] | شيل الملف من Git |
| [[--cached]] | من منطقة التحضير بس، وسيب الملف على الديسك |

~~~text الناتج
rm '.env'
~~~

~~~text git status -s
D  .env
?? .gitignore
~~~

[[D]] في العمود الأول: الملف «اتمسح» من Git ومتجهز للـ commit، بس [[ls .env]] لسه بيلاقيه على جهازك. وبعدين الـ commit:

~~~text git commit -m "stop tracking .env"
[main 3045657] stop tracking .env
 1 file changed, 1 deletion(-)
 delete mode 100644 .env
~~~

بس التاريخ القديم لسه فيه الملف:

~~~text git log --oneline --stat -- .env
3045657 stop tracking .env
 .env | 1 -
 1 file changed, 1 deletion(-)
0b2c2d3 oops
 .env | 1 +
 1 file changed, 1 insertion(+)
~~~

أي حد عنده الـ repo يقدر يعمل [[git show 0b2c2d3]] ويشوف الباسورد. فلو اترفع، غيّر الباسورد.

---

## ٥. على ويندوز: [[printf]] مش في PowerShell

[[printf]] موجود في bash و Git Bash بس. وفي PowerShell خد بالك من [[>]]:

~~~powershell
Set-Content .gitignore 'node_modules/', '.env', 'dist/', '*.log'
~~~

[[Set-Content]] بيكتب كل نص في سطر، وده شغال في 5.1 و 7. أما [[>]] في Windows PowerShell 5.1 بيكتب الملف UTF-16، و Git مبيفهموش. جرّبت [['node_modules/','.env' > .gitignore]] في 5.1:

~~~text git status -s بعدها
?? .env
?? .gitignore
?? app.log
~~~

الـ [[.env]] رجع ظاهر، يعني الـ .gitignore مش شغال. وفي PowerShell 7 الـ [[>]] بيكتب UTF-8 فشغال عادي.

---

## الخلاصة

| عايز | اعمل |
|---|---|
| Git ميشوفش ملف جديد | اكتب اسمه في [[.gitignore]] |
| تعرف مين خبّى ملف | [[git check-ignore -v FILE]] |
| ملف كان متابَع وعايز توقفه | [[git rm --cached FILE]] وبعدين commit |
| سر اترفع قبل كده | غيّره، التاريخ لسه فيه |`,
          lines: [
            R`اعمل ملف .gitignore فيه ٤ سطور. [[\n]] معناها سطر جديد.`,
            "اتأكد إن Git مبقاش شايف الملفات دي.",
            "لو .env اتضاف قبل كده بالغلط: شيله من Git ([[--cached]]) وسيبه على جهازك.",
            R`احفظ في commit إن الملف بطّل يتتابع. النسخ القديمة منه لسه في التاريخ.`
          ],
          sol: R`[[git status -s]] المفروض يوري [[?? .gitignore]] بس، ومايظهرش [[.env]] ولا [[app.log]].

للتأكيد: [[git check-ignore -v .env app.log]] بيقولك مين القاعدة اللي خبّتهم: [[.gitignore:2:.env .env]] و [[.gitignore:4:*.log app.log]].

الغلط الشائع: [[.env]] لسه ظاهر كـ [[M .env]] مش [[??]]. ده معناه إنه اتعمله commit قبل كده، و [[.gitignore]] مش بيأثر على ملف Git متابعه أصلًا. الحل [[git rm --cached .env]] وبعدين commit. وافتكر إنه لسه موجود في التاريخ القديم، فلو فيه أسرار غيّرها.`,
          solCode: R`printf "node_modules/\n.env\ndist/\n*.log\n" > .gitignore
echo SECRET=1 > .env && echo x > app.log
git status -s
git check-ignore -v .env app.log`,
          ref: [
            { t: "git-scm: gitignore", url: "https://git-scm.com/docs/gitignore" },
            { t: "git-scm: git-check-ignore", url: "https://git-scm.com/docs/git-check-ignore" },
            { t: "GitHub Docs: Ignoring files", url: "https://docs.github.com/en/get-started/git-basics/ignoring-files" },
            { t: "GitHub Docs: Removing sensitive data from a repository", url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository" },
          ],
          pre: ["git/git add / commit", "git/git status"],
          practice: [
            { lvl: 'سريع', t: R`[[.gitignore]] فيه الخمس سطور دول بالترتيب: [[node_modules/]]، و [[*.log]]، و [[/build]]، و [[!keep.log]]، و [[secret.txt]]. مين من دول Git هيشوفه؟ [[api/node_modules/i.js]]، و [[logs/app.log]]، و [[keep.log]]، و [[build/a.js]]، و [[api/build/a.js]]، و [[docs/secret.txt]]، و [[secret.txt.bak]].`, done: R`تلات أسامي بس، واتأكدت بـ [[git status -s -uall]].`, sol: R`~~~text git status -s -uall
?? .gitignore
?? api/build/a.js
?? keep.log
?? secret.txt.bak
~~~

~~~text والمتخبيين، وكل واحد بسبب إيه: git check-ignore -v ...
.gitignore:1:node_modules/	api/node_modules/i.js
.gitignore:2:*.log	logs/app.log
.gitignore:5:secret.txt	docs/secret.txt
.gitignore:3:/build	build/a.js
~~~

| القاعدة | معناها |
|---|---|
| [[node_modules/]] | أي فولدر بالاسم ده، في أي مكان |
| [[*.log]] | أي ملف آخره [[.log]]، في أي مكان |
| [[/build]] | اللي في أول الـ repo بس، فـ [[api/build]] ظاهر |
| [[!keep.log]] | استثناء، ولازم ييجي **بعد** القاعدة اللي خبّته |
| [[secret.txt]] | الاسم بالظبط، في أي مكان. [[secret.txt.bak]] اسم تاني |

[[-uall]] بتعرض الملفات جوه الفولدرات الجديدة بدل اسم الفولدر بس.` },
            { lvl: 'تطبيق', t: R`مشروع Node فيه: [[node_modules]]، و [[dist]]، و [[.env]] (فيه مفتاح)، و [[.env.example]] (فاضي، للفريق)، و [[npm-debug.log]]، و [[src/app.js]]. اكتب [[.gitignore]] يدخّل اللي لازم يدخل بس.`, done: R`بعد [[git add .]] الـ staging فيه تلات ملفات بالظبط.`, sol: R`~~~text .gitignore
.env
.env.*
!.env.example
node_modules/
dist/
*.log
~~~

~~~text git add .; git status -s
A  .env.example
A  .gitignore
A  src/app.js
~~~

إزاي تقرر لأي ملف؟ تلات أسئلة:

1. **فيه سر؟** برا، دايمًا.
2. **ينفع يتعمل تاني بأمر؟** ([[npm install]] أو [[npm run build]]) برا.
3. **بتاع جهازي أنا؟** (لوج، أو [[.DS_Store]]) برا.

أي حاجة غير كده جوه. و [[package-lock.json]] جوه: بيتعمل بأمر، بس هو اللي بيضمن إن الكل عنده نفس النسخ.` },
            { lvl: 'تطبيق', t: R`صلّح: عايز فولدر [[logs]] يبقى موجود في الـ repo فاضي، والملفات اللي جواه متدخلش. كتبت كده ومشتغلش، [[.gitkeep]] مش ظاهر:

~~~text .gitignore
logs/
!logs/.gitkeep
~~~`, done: R`[[git status -s -uall]] فيه [[logs/.gitkeep]] ومفيهوش [[logs/app.log]].`, sol: R`~~~text git check-ignore -v logs/.gitkeep
.gitignore:1:logs/	logs/.gitkeep
~~~

السطر الأول هو اللي كسب، مش الاستثناء. [[logs/]] قالت «الفولدر كله مش موجود»، فـ Git مدخلوش أصلًا عشان يشوف فيه استثناء. مكتوبة كده في الوثائق: مينفعش ترجّع ملف فولدره الأب متخبي.

~~~text الحل: logs/* بدل logs/
?? .gitignore
?? logs/.gitkeep
~~~

[[logs/*]] = «كل اللي **جوه** الفولدر». الفولدر نفسه لسه متشاف، فالاستثناء بيشتغل.` },
            { lvl: 'تطبيق', t: R`حالة: [[.env]] فيه باسورد حقيقي دخل commit من أسبوع واترفع على GitHub. رتّب اللي هتعمله بالأهم، ونفّذ الجزء اللي على جهازك، واثبت إن الباسورد **لسه** متشاف بعدها.`, done: R`أول خطوة عندك مش أمر Git، وعرفت تطلّع الباسورد من التاريخ بأمر.`, sol: R`**١. غيّر الباسورد من المكان بتاعه (قاعدة البيانات أو الخدمة). دلوقتي، قبل أي أمر Git.** اعتبره اتسرق: فيه برامج بتلف على GitHub بتدوّر على الأسرار طول الوقت.

**٢. وقّف متابعة الملف:**

~~~text git rm --cached .env; echo .env >> .gitignore; git add .gitignore; git commit -m 'Stop tracking .env'
rm '.env'
~~~

**٣. اثبت إن ده مش كفاية:**

~~~text git log --oneline -- .env
f2cbd42 Stop tracking .env
0041332 first
~~~

~~~text git show HEAD~1:.env
PASS=abc123
~~~

أي حد معاه نسخة من الـ repo يقدر يكتب الأمر ده. الـ commit الجديد بيقول «اتشال»، والقديم لسه زي ما هو.

**٤.** لو لازم يختفي من التاريخ (repo عام مثلًا): فيه أداة لكده ([[git filter-repo]])، وبتغيّر كل الـ hashes وبتحتاج الفريق كله يعيد الـ clone. بس بعد الخطوة ١ الباسورد القديم بقى ملوش قيمة.

**الغلط الشائع:** تبدأ بالخطوة ٤ وتنسى الأولى.` },
            { lvl: 'تحدي', t: R`مشروع قديم اتعمله [[.gitignore]] متأخر: [[dist]] و [[node_modules]] و [[my notes.log]] لسه بيظهروا في كل commit. لاقي كل الملفات اللي المفروض متخبية ولسه متتابعة بأمر واحد، ووقّف متابعتهم كلهم من غير ما يتمسحوا من جهازك.`, done: R`[[git ls-files -ci --exclude-standard]] مبيطبعش حاجة، و [[ls]] لسه فيه الفولدرات.`, sol: R`~~~text git ls-files -ci --exclude-standard
dist/a.js
my notes.log
node_modules/x/i.js
~~~

[[-c]] المتتابعة، و [[-i]] اللي تنطبق عليها قاعدة، و [[--exclude-standard]] = «استخدم الـ [[.gitignore]] العادي».

~~~text git rm -r -q --cached . ثم git add . ثم git status -s
D  dist/a.js
D  "my notes.log"
D  node_modules/x/i.js
~~~

الفكرة: فضّي الـ staging كله، وزوّده من الأول، والمرة دي الـ [[.gitignore]] موجود. اللي فضل [[D]] هو اللي اتشال من المتابعة.

~~~text بعد الـ commit: git ls-files ثم ls
.gitignore
app.js
app.js
dist
my notes.log
node_modules
~~~

[[app.js]] مرتين لأن الأول من [[git ls-files]] والتاني من [[ls]]: الملفات كلها لسه عندك.

> **قبل ما تشغّلها:** [[git status]] لازم يبقى نضيف، عشان ميدخلش تعديل تاني معاها. وبلّغ الفريق: الـ commit ده لما ينزل عندهم بـ [[git pull]]، Git **هيمسح** الملفات دي من أجهزتهم، لأنها عندهم كانت متتابعة. [[node_modules]] و [[dist]] بيرجعوا بأمر. ملف إعدادات محلي لأ.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g" GIT_CONFIG_NOSYSTEM=1; git config --global user.name ali; git config --global user.email ali@example.com
git init -q shop; cd shop; printf 'node_modules/\n*.log\n/build\n!keep.log\n' > .gitignore; mkdir -p api/node_modules build api/build; for f in api/node_modules/i.js a.log keep.log build/a.js api/build/a.js; do echo 1 > $f; done; git status -s -uall
printf 'logs/\n!logs/.gitkeep\n' > .gitignore; mkdir logs; touch logs/.gitkeep logs/a.log; git status -s -uall logs; echo --; printf 'logs/*\n!logs/.gitkeep\n' > .gitignore; git status -s -uall logs
git add -f logs/a.log .; git commit -qm first; git ls-files -ci --exclude-standard; git rm -r -q --cached .; git add .; git status -s; ls logs`, expect: [R`?? .gitignore
?? api/build/a.js
?? keep.log`, R`--
?? logs/.gitkeep
logs/a.log
D  logs/a.log
a.log`] },
          ],
        }
      ]
    }
  ]
});
