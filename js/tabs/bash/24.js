// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "سكربت بيتكلم مع اليوزر",
      l: 3,
      n: "options زي أي أمر حقيقي، و --help، وسؤال «متأكد؟»، ورسايل ملوّنة واضحة",
      projects: [
        { lvl: 'صغير', t: R`--help لسكربت قديم`, what: R`خد أي سكربت كتبته قبل كده وزوّده [[usage()]] بـ heredoc، و [[-h|--help]] بيخرج 0، وأي option مش معروفة بتطبع الـ usage على stderr وتخرج 2 (درسين ١ و ٢).`, done: R`[[./old.sh --help; echo $?]] بيطبع الاستخدام و 0، و [[./old.sh --wat; echo $?]] بيطبع [[Unknown option: --wat]] و 2، و [[./old.sh --help | head -1]] بيبدأ بـ [[Usage:]].`, sol: R`مثال على سكربت قديم: [[old.sh DIR]] بيطبع مساحة الفولدر وأكبر ٣ حاجات فيه. اتزوّد عليه usage و options.

~~~bash old.sh
#!/usr/bin/env bash
# old.sh [-q] DIR: how much space DIR takes and its 3 biggest entries (an old script, now with --help)
usage() {
  cat <<EOF
Usage: $(basename "$0") [-q] DIR
Show how much space DIR takes and its 3 biggest entries.
  -q, --quiet   print the total only
  -h, --help    show this help
Exit codes: 0 ok, 2 bad usage
EOF
}
QUIET=0
while [[ $# -gt 0 ]]; do
  case "$1" in
    -q|--quiet) QUIET=1 ;;
    -h|--help) usage; exit 0 ;;
    --) shift; break ;;
    -*) echo "Unknown option: $1" >&2; usage >&2; exit 2 ;;
    *) break ;;
  esac
  shift
done
DIR="$__{1:-}"
[[ -d $DIR ]] || { usage >&2; exit 2; }
du -sh "$DIR" | cut -f1
(( QUIET )) || du -sh "$DIR"/* 2>/dev/null | sort -rh | head -3
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، old.sh بـ chmod +x؛ proj فيه a/big بـ 300 كيلو و notes بـ 50 كيلو و b/small بـ 1 كيلو)
$ ./old.sh --help; echo "exit=$?"
Usage: old.sh [-q] DIR
Show how much space DIR takes and its 3 biggest entries.
  -q, --quiet   print the total only
  -h, --help    show this help
Exit codes: 0 ok, 2 bad usage
exit=0
$ ./old.sh --wat; echo "exit=$?"
Unknown option: --wat
Usage: old.sh [-q] DIR
Show how much space DIR takes and its 3 biggest entries.
  -q, --quiet   print the total only
  -h, --help    show this help
Exit codes: 0 ok, 2 bad usage
exit=2
$ ./old.sh --help | head -1
Usage: old.sh [-q] DIR
$ ./old.sh proj
364K
300K	proj/a
52K	proj/notes
8.0K	proj/b
$ ./old.sh -q proj
364K
~~~

**هتشوف إيه:** [[--help]] بيطبع الاستخدام على stdout و exit 0. [[--wat]] بيطبع [[Unknown option: --wat]] والاستخدام كله على stderr و exit 2. [[| head -1]] بيوصله سطر [[Usage:]] لأن الـ help على stdout. والسكربت لسه بيعمل شغله القديم، و [[-q]] بيطبع الإجمالي بس.

**كل جزء بيعمل إيه:**
- **[[usage()]] بـ heredoc:** النص زي ما هيظهر بالظبط، و [[$(basename "$0")]] عشان الاسم يطلع [[old.sh]] مش [[./old.sh]]. وفيه سطر Exit codes عشان اللي هيستخدمه في سكربت يعرف يفرّق.
- **لوب [[while]] و [[case]] و [[shift]]:** [[-h|--help]] بيطبع على stdout ويخرج 0 (اليوزر طلبه). [[-*)]] أي option تانية: الرسالة والـ usage على stderr و 2 (استخدام غلط). [[*)]] أول كلمة عادية بتوقف اللوب.
- **[[[[ -d $DIR ]]]] أو usage و 2:** من غير فولدر صحيح مفيش حاجة تتعمل.
- **[[(( QUIET )) || ...]]:** لو QUIET 1، السطر التاني مبيشتغلش.

**الغلطة الشائعة:** تطبع الـ help على stderr في الحالتين. ساعتها [[old.sh --help | less]] أو [[| head -1]] مبيوصلهمش حاجة، لأن الـ pipe بياخد stdout بس. القاعدة: لما اليوزر يطلب الـ help تطلع على stdout، ولما تطلع بسبب غلط تطلع على stderr. (ده من قواعد الـ pipe في الوحدات اللي فاتت، متجرّبش في المشروع ده.)` },
        { lvl: 'صغير', t: R`قايمة أدوات السيرفر`, what: R`[[menu.sh]] بـ select (درس ٣): مساحة الديسك ([[df -h]])، وأكتر ٥ عمليات بتاكل رامات، والبورتات المفتوحة ([[ss -ltn]])، وآخر ٢٠ سطر من لوج، و quit. ورسايل ملوّنة بـ info و warn (درس ٤).`, done: R`كل اختيار بيطبع ناتجه ويرجع للقايمة، و 9 بيطبع Invalid، و quit بيخرج 0، و [[bash menu.sh < /dev/null]] بيخرج من غير ما يعلّق.`, sol: R`~~~bash menu.sh
#!/usr/bin/env bash
# menu.sh: a small menu of server checks
GREEN="" YELLOW="" RESET=""
if [[ -t 2 ]]; then GREEN=$'\e[32m' YELLOW=$'\e[33m' RESET=$'\e[0m'; fi
info() { printf '%s[INFO]%s %s\n' "$GREEN" "$RESET" "$*" >&2; }
warn() { printf '%s[WARN]%s %s\n' "$YELLOW" "$RESET" "$*" >&2; }
LOG=$__{LOG:-/var/log/dpkg.log}

PS3="Choose (1-5): "
select item in "disk space" "top 5 memory" "open ports" "last 20 log lines" quit; do
  case "$item" in
    "disk space")        info "df -h"; df -h / ;;
    "top 5 memory")      info "ps by memory"; ps -eo pid,%mem,comm --sort=-%mem | head -6 ;;
    "open ports")        info "ss -ltn"; ss -ltnH | awk '{print "listening:", $4}' ;;
    "last 20 log lines") info "tail $LOG"; tail -n 20 "$LOG" ;;
    quit)                info "bye"; exit 0 ;;
    *)                   warn "Invalid choice: $REPLY" ;;
  esac
done
info "input ended"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، ترمنال حقيقي، سيرفر python شغال على 8080، و LOG=/etc/os-release عشان مفيش لوج حقيقي في الكونتينر؛ و ^[ هو حرف ESC بتاع الألوان)
$ LOG=/etc/os-release bash menu.sh
1) disk space	      3) open ports	    5) quit
2) top 5 memory	      4) last 20 log lines
Choose (1-5): 1
^[[32m[INFO]^[[0m df -h
Filesystem      Size  Used Avail Use% Mounted on
overlay        1007G   11G  946G   2% /
Choose (1-5): 2
^[[32m[INFO]^[[0m ps by memory
    PID %MEM COMMAND
    230  0.1 python3
    243  0.0 ps
    239  0.0 bash
      1  0.0 bash
    236  0.0 sed
Choose (1-5): 3
^[[32m[INFO]^[[0m ss -ltn
listening: 0.0.0.0:8080
Choose (1-5): 4
^[[32m[INFO]^[[0m tail /etc/os-release
PRETTY_NAME="Ubuntu 24.04.5 LTS"
NAME="Ubuntu"
VERSION_ID="24.04"
VERSION="24.04.5 LTS (Noble Numbat)"
VERSION_CODENAME=noble
ID=ubuntu
ID_LIKE=debian
HOME_URL="https://www.ubuntu.com/"
SUPPORT_URL="https://help.ubuntu.com/"
BUG_REPORT_URL="https://bugs.launchpad.net/ubuntu/"
PRIVACY_POLICY_URL="https://www.ubuntu.com/legal/terms-and-policies/privacy-policy"
UBUNTU_CODENAME=noble
LOGO=ubuntu-logo
Choose (1-5): 9
^[[33m[WARN]^[[0m Invalid choice: 9
Choose (1-5): 5
^[[32m[INFO]^[[0m bye
$ bash menu.sh < /dev/null; echo "exit=$?"
1) disk space	      3) open ports	    5) quit
2) top 5 memory	      4) last 20 log lines
Choose (1-5): 
[INFO] input ended
exit=0
~~~

**هتشوف إيه:** كل رقم بيطبع سطر INFO أخضر بالأمر وبعده الناتج، ويرجع يسأل [[Choose (1-5):]]. [[9]] بيطبع WARN أصفر فيه الرقم اللي اتكتب. [[5]] بيقول bye ويخرج. ومع [[< /dev/null]] القايمة بتظهر مرة، والـ input بيخلص، فبيطبع [[input ended]] ويخرج 0 من غير ما يعلّق.

**كل جزء بيعمل إيه:**
- **[[select item in ...]]:** الاختيارات اللي فيها مسافات متنصّصة، فكل واحدة بتتعرض كرقم. و [[PS3]] هو السؤال.
- **[[case "$item"]]:** بنقارن بالاسم مش بالرقم، فلو غيرت ترتيب القايمة الكود بيفضل صح. الاختيار الغلط بيخلّي [[item]] فاضي، فيروح لـ [[*)]] اللي بيطبع [[$REPLY]] (اللي اتكتب فعلًا).
- **[[ps -eo pid,%mem,comm --sort=-%mem | head -6]]:** العناوين وأكتر ٥.
- **[[ss -ltnH]] و awk:** [[-l]] اللي بيسمع، و [[-t]] TCP، و [[-n]] أرقام مش أسامي، و [[-H]] من غير سطر العناوين. awk بياخد العمود الرابع (العنوان والبورت) بس، عشان العرض الكامل بيبقى بعرض الترمنال كله.
- **الألوان على [[-t 2]]:** الرسايل على stderr، فبنسأل عنه هو. في التشغيلة بـ [[< /dev/null]] الـ stderr مش ترمنال، فسطر [[input ended]] طلع من غير ألوان.
- **[[LOG=$__{LOG:-/var/log/dpkg.log}]]:** مسار افتراضي، وتقدر تغيّره من بره من غير ما تعدّل السكربت.

**الغلطة الشائعة:** تنسى إن select بيخرج لوحده لما الـ input يخلص (Ctrl+D أو pipe خلص). لو حطيت شغل مهم بعد [[done]] على أساس إنه «بعد quit»، هيتنفّذ كمان لما الـ input يخلص. هنا quit بيعمل [[exit 0]] بنفسه، فاللي بعد [[done]] حالة «الـ input خلص» بس.` },
        { lvl: 'متوسط', t: R`أداة تنضيف بـ options`, what: R`[[clean.sh [options] DIR]]: [[-n|--dry-run]] و [[-k|--keep DAYS]] و [[-p|--pattern GLOB]] و [[-y|--yes]] (درس ٢)، و confirm قبل المسح إلا مع [[--yes]] (درس ٣)، ورفض لو stdin مش ترمنال ومفيش [[--yes]]، وألوان بس لو [[-t 2]] (درس ٤).`, done: R`[[clean.sh -n -k 7 logs]] بيطبع اللستة ومبيمسحش. من غير [[-n]] بيسأل، و n بيلغي و exit 1. و [[clean.sh -k 7 logs < /dev/null]] بيرفض، و [[--yes]] بيمسح. و [[clean.sh -k 7 logs 2>err.txt]] و [[cat -v err.txt]] مفيهوش ألوان.`, sol: R`~~~bash clean.sh
#!/usr/bin/env bash
# clean-pro.sh [options] DIR: delete files in DIR older than KEEP days
usage() {
  cat <<EOF
Usage: $(basename "$0") [options] DIR
Delete files in DIR (not below it) older than KEEP days.
  -n, --dry-run        list what would be deleted, delete nothing
  -k, --keep DAYS      keep files newer than DAYS days (default 7)
  -p, --pattern GLOB   only names matching GLOB (default *)
  -y, --yes            don't ask (needed when stdin is not a terminal)
  -h, --help           show this help
EOF
}
RED="" GREEN="" YELLOW="" RESET=""
if [[ -t 2 && -z "$__{NO_COLOR:-}" ]]; then
  RED=$'\e[31m' GREEN=$'\e[32m' YELLOW=$'\e[33m' RESET=$'\e[0m'
fi
info() { printf '%s[INFO]%s %s\n' "$GREEN" "$RESET" "$*" >&2; }
warn() { printf '%s[WARN]%s %s\n' "$YELLOW" "$RESET" "$*" >&2; }
die()  { printf '%s[ERROR]%s %s\n' "$RED" "$RESET" "$1" >&2; exit "$__{2:-1}"; }
confirm() {
  local answer
  read -r -p "$1 [y/N] " answer
  [[ $answer == [yY] || $answer == [yY][eE][sS] ]]
}

DRY=0 KEEP=7 PATTERN='*' YES=0
while [[ $# -gt 0 ]]; do
  case "$1" in
    -n|--dry-run) DRY=1 ;;
    -k|--keep)    [[ -n $__{2:-} ]] || die "--keep needs a number" 2; KEEP=$2; shift ;;
    -p|--pattern) [[ -n $__{2:-} ]] || die "--pattern needs a glob" 2; PATTERN=$2; shift ;;
    -y|--yes)     YES=1 ;;
    -h|--help)    usage; exit 0 ;;
    --) shift; break ;;
    -*) echo "Unknown option: $1" >&2; usage >&2; exit 2 ;;
    *) break ;;
  esac
  shift
done
DIR=$__{1:-}
[[ -d $DIR ]] || { usage >&2; exit 2; }
[[ $KEEP =~ ^[0-9]+$ ]] || die "--keep must be a number, got: $KEEP" 2

mapfile -d '' files < <(find "$DIR" -maxdepth 1 -type f -name "$PATTERN" -mtime +"$KEEP" -print0)
if [[ $__{#files[@]} -eq 0 ]]; then
  info "nothing older than $KEEP days in $DIR"
  exit 0
fi
printf '  %s\n' "$__{files[@]}"
if (( DRY )); then
  info "dry run: $__{#files[@]} file(s) would be deleted"
  exit 0
fi
if (( ! YES )); then
  [[ -t 0 ]] || die "stdin is not a terminal and no --yes: not deleting" 1
  confirm "Delete these $__{#files[@]} file(s)?" || { warn "cancelled"; exit 1; }
fi
rm -f -- "$__{files[@]}"
info "deleted $__{#files[@]} file(s)"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ logs فيه 3 لوجات عمرها 3 و 10 و 20 يوم و keep.txt عمره 15 يوم، والأوامر اللي فيها سؤال اتشغلت في ترمنال حقيقي)
$ ls -l --time-style=+%F logs
total 0
-rw-r--r-- 1 ali ali 0 2026-12-13 app-10.log
-rw-r--r-- 1 ali ali 0 2026-12-03 app-20.log
-rw-r--r-- 1 ali ali 0 2026-12-20 app-3.log
-rw-r--r-- 1 ali ali 0 2026-12-08 keep.txt
$ bash clean-pro.sh -n -k 7 -p "*.log" logs
  logs/app-10.log
  logs/app-20.log
[INFO] dry run: 2 file(s) would be deleted
$ bash clean-pro.sh -k 7 -p "*.log" logs; echo "exit=$?"
  logs/app-10.log
  logs/app-20.log
Delete these 2 file(s)? [y/N] n
^[[33m[WARN]^[[0m cancelled
exit=1
$ bash clean-pro.sh -k 7 -p "*.log" logs < /dev/null; echo "exit=$?"
  logs/app-10.log
  logs/app-20.log
[ERROR] stdin is not a terminal and no --yes: not deleting
exit=1
$ bash clean-pro.sh -k 7 -p "*.log" logs 2>err.txt; echo "exit=$?"; cat -v err.txt
  logs/app-10.log
  logs/app-20.log
exit=1
[ERROR] stdin is not a terminal and no --yes: not deleting
$ bash clean-pro.sh -k 7 -p "*.log" --yes logs
  logs/app-10.log
  logs/app-20.log
^[[32m[INFO]^[[0m deleted 2 file(s)
$ ls logs
app-3.log
keep.txt
$ bash clean-pro.sh -k abc logs; echo "exit=$?"
[ERROR] --keep must be a number, got: abc
exit=2
~~~

**هتشوف إيه:**
- [[-n]] طبع اللوجين اللي أقدم من ٧ أيام بس ([[app-3.log]] جديد، و [[keep.txt]] مش [[*.log]]) ومسحش حاجة.
- من غير [[-n]] في الترمنال سأل، و n لغى و exit 1.
- [[< /dev/null]] رفض من غير ما يسأل و exit 1.
- مع [[2>err.txt]] الـ stderr ملف، فالرسالة اتكتبت من غير ألوان ([[cat -v]] مبيبينش ولا [[^[]]). وبرضه رفض، لأن stdin في التشغيلة دي مش ترمنال.
- [[--yes]] مسح الاتنين، و [[ls]] بعدها فيه [[app-3.log]] و [[keep.txt]] بس.
- [[-k abc]] بيخرج 2.

**كل جزء بيعمل إيه:**
- **[[die "MSG" CODE]]:** بتطبع [[$1]] بس، وبتخرج بـ [[$__{2:-1}]]، يعني 1 لو الكود مش موجود.
- **[[-k]] و [[-p]] بيفحصوا إن القيمة موجودة بـ die و 2:** بدل [[$__{2:?}]] اللي بيخرج 1 (التمرين التاني في «shift و --help»).
- **[[find "$DIR" -maxdepth 1 -type f -name "$PATTERN" -mtime +"$KEEP" -print0]]:** ملفات الفولدر نفسه بس، والـ pattern متنصّص عشان find هو اللي يفكه مش bash. و [[-mtime +7]] أقدم من ٧ أيام كاملة.
- **[[mapfile -d '' files]]:** كل اسم كامل حتى لو فيه مسافة أو سطر جديد، و [[< <(...)]] عشان الـ array يفضل في نفس الشيل.
- **الترتيب:** اللستة الأول، وبعدين dry-run، وبعدين فحص stdin، وبعدين السؤال، وفي الآخر [[rm -f --]]. أي حالة من دول بتخرج قبل المسح.

**الغلطة اللي حصلت:** أول نسخة كان فيها [[die]] بـ [[$*]]، فرقم الـ exit code اتطبع في آخر الرسالة (الـ 2 بعد abc). [[$*]] بيلزق كل الـ arguments، ومنها الكود. التصليح [[$1]]:

~~~text اتشغّل فعلًا (نفس الكونتينر: النسخة القديمة وبعدها المصلّحة)
$ grep -n "^die()" old-clean.sh
20:die()  { printf '%s[ERROR]%s %s\n' "$RED" "$RESET" "$*" >&2; exit "$__{2:-1}"; }
$ bash old-clean.sh -k abc logs; echo "exit=$?"
[ERROR] --keep must be a number, got: abc 2
exit=2
$ grep -n "^die()" clean-pro.sh
20:die()  { printf '%s[ERROR]%s %s\n' "$RED" "$RESET" "$1" >&2; exit "$__{2:-1}"; }
$ bash clean-pro.sh -k abc logs; echo "exit=$?"
[ERROR] --keep must be a number, got: abc
exit=2
~~~` },
        { lvl: 'متوسط', t: R`مولّد مشروع: تفاعلي وفي CI`, what: R`[[make-app.sh]] بيسأل عن الاسم (ويعيد لو فيه مسافة) والنوع بـ select و «متأكد؟» (درس ٣)، وكمان بيشتغل من غير أسئلة بـ [[-n NAME -t TYPE -y]] (درس ١) عشان CI. الاتنين بينادوا نفس الفانكشن اللي بتعمل الفولدر.`, done: R`[[make-app.sh -n api -t node -y]] و [[printf 'api\n1\ny\n' | make-app.sh]] بيعملوا نفس الفولدر بالظبط ([[diff -r]] بين نسختين مبيطبعش حاجة). ونوع غلط بـ [[-t]] exit 2.`, sol: R`~~~bash make-app.sh
#!/usr/bin/env bash
# make-app.sh [-n NAME -t TYPE -y]: make a project folder. Asks for what's missing.
TYPES=(node python static)

create_app() {                 # create_app NAME TYPE: the only place that writes files
  local name=$1 type=$2
  mkdir -p "$name"
  printf '# %s\n\nA %s project.\n' "$name" "$type" > "$name/README.md"
  case $type in
    node)   printf '{\n  "name": "%s",\n  "version": "0.1.0"\n}\n' "$name" > "$name/package.json" ;;
    python) printf 'print("hello from %s")\n' "$name" > "$name/main.py" ;;
    static) printf '<h1>%s</h1>\n' "$name" > "$name/index.html" ;;
  esac
  echo "created $name/ ($type)"
}

NAME="" TYPE="" YES=0
while getopts ":n:t:yh" opt; do
  case $opt in
    n) NAME=$OPTARG ;;
    t) TYPE=$OPTARG ;;
    y) YES=1 ;;
    h) (IFS='|'; echo "Usage: $0 [-n NAME] [-t $__{TYPES[*]}] [-y]"); exit 0 ;;
    :) echo "-$OPTARG needs a value" >&2; exit 2 ;;
    *) echo "Unknown option: -$OPTARG" >&2; exit 2 ;;
  esac
done

valid=0
for t in "$__{TYPES[@]}"; do [[ $t == "$TYPE" ]] && valid=1; done
if [[ -n $TYPE ]] && (( ! valid )); then
  echo "unknown type: $TYPE (have: $__{TYPES[*]})" >&2
  exit 2
fi
while [[ -z $NAME || $NAME == *" "* ]]; do
  [[ -n $NAME ]] && echo "no spaces in the name, try again" >&2
  read -r -p "Project name: " NAME || exit 1
done
if [[ -z $TYPE ]]; then
  PS3="Type: "
  select TYPE in "$__{TYPES[@]}"; do
    [[ -n $TYPE ]] && break
    echo "Invalid choice: $REPLY" >&2
  done
  [[ -n $TYPE ]] || exit 1
fi
if (( ! YES )); then
  read -r -p "Create $NAME ($TYPE)? [y/N] " ok || exit 1
  [[ $ok == [yY] ]] || { echo "cancelled"; exit 1; }
fi
create_app "$NAME" "$TYPE"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، فولدرين فاضيين a و b؛ التشغيلة التفاعلية في ترمنال حقيقي)
$ cd a && bash ../make-app.sh -n api -t node -y; cd ..
created api/ (node)
$ cd b && printf 'api\n1\ny\n' | bash ../make-app.sh; cd ..
1) node
2) python
3) static
Type: created api/ (node)
$ diff -r a b && echo "same"; cat a/api/package.json
same
{
  "name": "api",
  "version": "0.1.0"
}
$ bash make-app.sh
Project name: my app
no spaces in the name, try again
Project name: web
1) node
2) python
3) static
Type: 9
Invalid choice: 9
Type: 3
Create web (static)? [y/N] y
created web/ (static)
$ bash make-app.sh -h
Usage: make-app.sh [-n NAME] [-t node|python|static] [-y]
$ bash make-app.sh -n x -t rust -y; echo "exit=$?"
unknown type: rust (have: node python static)
exit=2
$ ls -R web
web:
README.md
index.html
~~~

**هتشوف إيه:**
- طريقة CI ([[-n api -t node -y]]) والطريقة التفاعلية ([[printf ... | make-app.sh]]) عملوا نفس الفولدر، و [[diff -r a b]] مطبعش حاجة غير [[same]].
- في التشغيلة بالـ pipe، سؤال [[Project name:]] وسؤال «متأكد؟» مظهروش، بس الإجابات اتقرت. السبب إن [[read -p]] مبيطبعش السؤال غير لو الـ input جاي من ترمنال (man bash، read). القايمة و [[Type:]] ظهروا لأن select بيطبعهم على stderr دايمًا.
- في الترمنال: اسم فيه مسافة اترفض واتسأل تاني، و 9 Invalid، و 3 static، و y عمل [[web/]] فيه [[README.md]] و [[index.html]].
- [[-t rust]] بيخرج 2 ويقول الأنواع الموجودة.

**كل جزء بيعمل إيه:**
- **[[create_app]] هي المكان الوحيد اللي بيكتب ملفات:** الطريقتين بيوصلوا لنفس الفانكشن بنفس الاتنين NAME و TYPE، فمستحيل يطلعوا مختلفين. ده اللي الـ diff أثبته.
- **[[getopts ":n:t:yh"]]:** اللي اتبعت بيتحط، واللي ناقص بيتسأل عنه بعدين.
- **فحص النوع بلوب و [[valid]]:** قبل أي سؤال، عشان [[-t rust]] يقع على طول بـ 2.
- **[[while [[ -z $NAME || $NAME == *" "* ]]]]:** بيسأل لحد ما ييجي اسم مش فاضي ومن غير مسافات. و [[read ... || exit 1]] عشان لو الـ input خلص ميلفش للأبد.
- **[[select TYPE]]:** بيتسأل بس لو [[-t]] مش موجودة.
- **[[-y]] بيعدّي «متأكد؟»:** ده اللي بيخلّيه يشتغل في CI من غير ما يستنى حد.
- **[[(IFS='|'; echo "... $__{TYPES[*]} ...")]]:** [[$__{TYPES[*]}]] بيلزق العناصر بأول حرف في IFS، فطلعت [[node|python|static]]. والقوسين عشان التغيير في IFS ميأثرش على باقي السكربت.

**الغلطة الشائعة:** تكتب كود الإنشاء مرتين، مرة للتفاعلي ومرة للـ flags. بعد شوية واحدة منهم بتتعدّل والتانية لأ، والـ CI يعمل مشروع مختلف عن اللي بتعمله بإيدك. دي تجربة من التصميم مش من تشغيلة.` },
        { lvl: 'كبير', t: R`bk: أداة باك أب بأوامر فرعية`, what: R`[[bk create|list|restore|prune]] بـ case على أول argument، ولكل أمر options بتاعته بـ getopts أو shift (دروس ١ و ٢): [[create -s SRC]]، و [[restore -f FILE -t DIR]]، و [[prune --keep N]]. restore و prune بيسألوا قبل ما يكتبوا أو يمسحوا إلا مع [[-y]] (درس ٣). رسايل info/warn/error ملوّنة في الترمنال وعادية في [[~/logs/bk.log]] بالتاريخ (درس ٤). exit codes: 0 تمام، 1 فشل، 2 استخدام غلط. وزوّد [[set -euo pipefail]] و trap لما توصل للوحدة الجاية.`, done: R`[[bk --help]] و [[bk create --help]] كل واحد بيطبع الـ usage بتاعه. [[bk create -s ~/lab/app]] مرتين بيعمل أرشيفين باسمين مختلفين. [[bk list]] بيطبعهم بالأحدث الأول. [[bk restore -f ... -t /tmp/r -y]] و [[diff -r ~/lab/app /tmp/r/app]] مبيطبعش حاجة. [[bk prune --keep 1 < /dev/null]] بيرفض من غير [[-y]]. و [[bk wat; echo $?]] بيطبع 2.`, ext: R`زوّد [[bk verify]] بيعمل [[gzip -t]] على كل أرشيف، و tab completion بسيط بـ [[complete -W]]، و [[--json]] لـ list.`, sol: R`~~~bash ~/bin/bk
#!/usr/bin/env bash
# bk: a small backup tool.  bk create|list|restore|prune [options]   (bk COMMAND --help for each)
BK_DIR=$__{BK_DIR:-$HOME/backups}
LOG=$HOME/logs/bk.log
mkdir -p "$BK_DIR" "$(dirname "$LOG")"

RED="" GREEN="" YELLOW="" RESET=""
if [[ -t 2 && -z "$__{NO_COLOR:-}" ]]; then
  RED=$'\e[31m' GREEN=$'\e[32m' YELLOW=$'\e[33m' RESET=$'\e[0m'
fi
_log()  { printf '%s %s %s\n' "$(date '+%F %T')" "$1" "$2" >> "$LOG"; }
info()  { printf '%s[INFO]%s %s\n'  "$GREEN"  "$RESET" "$*" >&2; _log INFO "$*"; }
warn()  { printf '%s[WARN]%s %s\n'  "$YELLOW" "$RESET" "$*" >&2; _log WARN "$*"; }
error() { printf '%s[ERROR]%s %s\n' "$RED"    "$RESET" "$*" >&2; _log ERROR "$*"; }
confirm() {
  local answer
  [[ -t 0 ]] || { error "stdin is not a terminal: use -y"; return 1; }
  read -r -p "$1 [y/N] " answer
  [[ $answer == [yY] ]]
}

usage_main() {
  cat <<EOF
Usage: bk COMMAND [options]
  create  -s SRC          archive SRC into $BK_DIR
  list                    archives, newest first
  restore -f FILE -t DIR [-y]
  prune   --keep N [-y]   keep the newest N archives
Exit codes: 0 ok, 1 failed, 2 bad usage
EOF
}

cmd_create() {
  local src="" out
  while [[ $# -gt 0 ]]; do
    case $1 in
      -s|--source) src=$__{2:-}; shift ;;
      -h|--help) echo "Usage: bk create -s SRC"; return 0 ;;
      *) error "create: unknown option $1"; return 2 ;;
    esac
    shift
  done
  [[ -d $src ]] || { error "create: -s needs a folder"; return 2; }
  src=$(cd "$src" && pwd)
  out="$BK_DIR/$(basename "$src")_$(date +%Y%m%d-%H%M%S).tar.gz"
  if [[ -e $out ]]; then error "create: $out exists (wait a second)"; return 1; fi
  tar -czf "$out" -C "$(dirname "$src")" "$(basename "$src")" || { error "create: tar failed"; return 1; }
  info "created $out"
}

cmd_list() {
  [[ $__{1:-} == -h || $__{1:-} == --help ]] && { echo "Usage: bk list"; return 0; }
  local files=("$BK_DIR"/*.tar.gz)
  [[ -e $__{files[0]} ]] || { info "no archives in $BK_DIR"; return 0; }
  ls -1t -- "$__{files[@]}"
}

cmd_restore() {
  local file="" to="" yes=0
  while [[ $# -gt 0 ]]; do
    case $1 in
      -f) file=$__{2:-}; shift ;;
      -t) to=$__{2:-}; shift ;;
      -y) yes=1 ;;
      -h|--help) echo "Usage: bk restore -f FILE -t DIR [-y]"; return 0 ;;
      *) error "restore: unknown option $1"; return 2 ;;
    esac
    shift
  done
  [[ -f $file && -n $to ]] || { error "restore: needs -f FILE and -t DIR"; return 2; }
  if (( ! yes )); then confirm "Restore $(basename "$file") into $to?" || { warn "restore cancelled"; return 1; }; fi
  mkdir -p "$to"
  tar -xzf "$file" -C "$to" || { error "restore: tar failed"; return 1; }
  info "restored $(basename "$file") into $to"
}

cmd_prune() {
  local keep="" yes=0 all old
  while [[ $# -gt 0 ]]; do
    case $1 in
      --keep) keep=$__{2:-}; shift ;;
      -y) yes=1 ;;
      -h|--help) echo "Usage: bk prune --keep N [-y]"; return 0 ;;
      *) error "prune: unknown option $1"; return 2 ;;
    esac
    shift
  done
  [[ $keep =~ ^[0-9]+$ ]] || { error "prune: --keep needs a number"; return 2; }
  mapfile -t all < <(cmd_list 2>/dev/null)
  old=("$__{all[@]:keep}")
  [[ $__{#old[@]} -gt 0 ]] || { info "nothing to prune"; return 0; }
  printf '  %s\n' "$__{old[@]}"
  if (( ! yes )); then confirm "Delete these $__{#old[@]} archive(s)?" || { warn "prune cancelled"; return 1; }; fi
  rm -f -- "$__{old[@]}"
  info "pruned $__{#old[@]} archive(s), kept $keep"
}

sub=$__{1:-}
shift || true
case $sub in
  create)  cmd_create "$@" ;;
  list)    cmd_list "$@" ;;
  restore) cmd_restore "$@" ;;
  prune)   cmd_prune "$@" ;;
  -h|--help) usage_main ;;
  "") usage_main >&2; exit 2 ;;
  *) error "unknown command: $sub"; usage_main >&2; exit 2 ;;
esac
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، bk في ~/bin اللي في PATH؛ app فيه src/index.js و "READ ME.md"؛ prune التاني في ترمنال حقيقي)
$ bk --help | head -3
Usage: bk COMMAND [options]
  create  -s SRC          archive SRC into /home/ali/backups
  list                    archives, newest first
$ bk create --help
Usage: bk create -s SRC
$ bk create -s ~/lab/p4/app; sleep 1; bk create -s ~/lab/p4/app
[INFO] created /home/ali/backups/app_20261223-222945.tar.gz
[INFO] created /home/ali/backups/app_20261223-222946.tar.gz
$ bk list
/home/ali/backups/app_20261223-222946.tar.gz
/home/ali/backups/app_20261223-222945.tar.gz
$ bk restore -f "$(bk list | head -1)" -t /tmp/r -y
[INFO] restored app_20261223-222946.tar.gz into /tmp/r
$ diff -r ~/lab/p4/app /tmp/r/app && echo "same"
same
$ bk prune --keep 1 < /dev/null; echo "exit=$?"
  /home/ali/backups/app_20261223-222945.tar.gz
[ERROR] stdin is not a terminal: use -y
[WARN] prune cancelled
exit=1
$ bk prune --keep 1
  /home/ali/backups/app_20261223-222945.tar.gz
Delete these 1 archive(s)? [y/N] y
^[[32m[INFO]^[[0m pruned 1 archive(s), kept 1
$ bk list; bk wat; echo "exit=$?"
/home/ali/backups/app_20261223-222946.tar.gz
[ERROR] unknown command: wat
Usage: bk COMMAND [options]
  create  -s SRC          archive SRC into /home/ali/backups
  list                    archives, newest first
  restore -f FILE -t DIR [-y]
  prune   --keep N [-y]   keep the newest N archives
Exit codes: 0 ok, 1 failed, 2 bad usage
exit=2
$ cat ~/logs/bk.log
2026-12-23 22:29:45 INFO created /home/ali/backups/app_20261223-222945.tar.gz
2026-12-23 22:29:46 INFO created /home/ali/backups/app_20261223-222946.tar.gz
2026-12-23 22:29:46 INFO restored app_20261223-222946.tar.gz into /tmp/r
2026-12-23 22:29:46 ERROR stdin is not a terminal: use -y
2026-12-23 22:29:46 WARN prune cancelled
2026-12-23 22:29:47 INFO pruned 1 archive(s), kept 1
2026-12-23 22:29:48 ERROR unknown command: wat
~~~

**هتشوف إيه:** كل أمر ليه help بتاعه. أرشيفين باسمين مختلفين بفرق ثانية. list الأحدث الأول. restore وبعده [[diff -r]] طبع [[same]] (حتى الملف اللي في اسمه مسافة). prune من غير ترمنال رفض و exit 1، وفي الترمنال سأل ومسح القديم. [[bk wat]] رسالة و usage و exit 2. واللوج فيه كل ده بالتاريخ ومن غير ألوان.

**التصميم وليه:**
- **[[case $sub]] على أول كلمة، وكل أمر فانكشن [[cmd_*]]:** كل أمر بيقرا الـ options بتاعته بس بلوب [[while]] و [[shift]]، وبيرجّع بـ [[return]] مش exit، فالـ exit code بتاع السكربت هو بتاع آخر فانكشن.
- **[[shift || true]]:** لو اتشغّل من غير ولا كلمة، shift بيفشل، والسطر ده بيمنعه يبقى مشكلة (لما تزوّد [[set -e]] بعدين).
- **[[info]] و [[warn]] و [[error]] بيكتبوا في الترمنال وفي [[_log]]:** الملف بـ printf منفصلة من غير ألوان (التمرين التاني في «log() والألوان»).
- **[[confirm]] بترفض لوحدها لو stdin مش ترمنال:** فأي أمر خطير مبيعديش في cron غير بـ [[-y]].
- **اسم الأرشيف بالتاريخ لحد الثانية، و [[-e $out]] قبل tar:** مبيكتبش فوق أرشيف موجود. و [[tar -C "$(dirname "$src")" "$(basename "$src")"]] عشان الأرشيف يبقى جواه [[app/...]] مش المسار الكامل.
- **[[ls -1t]] للترتيب، و [[old=("$__{all[@]:keep}")]]:** كل اللي بعد أول N هو القديم.
- **exit codes:** 0 تمام، و 1 فشل أو اتلغى، و 2 استخدام غلط، ومكتوبين في الـ usage.

**الغلطة الشائعة:** تخلّي restore يكتب من غير سؤال. لو [[-t]] بالغلط فولدر شغلك، tar بيكتب فوق الملفات اللي ليها نفس الاسم (حسب دوكيومنتيشن GNU tar، متجرّبش هنا). السؤال، أو [[-y]] الصريحة، بيمنع ده. وفي الوحدة الجاية زوّد [[set -euo pipefail]] و trap زي ما المشروع طالب.` },
        { lvl: 'فكرة', t: R`واجهة لشغلك اليومي`, what: R`فيه أوامر بتكتبها كل يوم بـ flags بتنساها (docker compose بملف معين، ssh لسيرفر، تشغيل تستات لجزء من المشروع). اعملها أداة واحدة بـ subcommands و options و --help، تسأل لما يكون فيه حاجة خطيرة، وتتكلم بألوان مفهومة.`, done: R`زميلك يقدر يستخدمها من [[--help]] بس من غير ما يسألك، وأي أمر خطير بيسأل قبله، وفيه طريقة تشغيل من غير أسئلة.`, ext: R`خلّيها تقرا إعداداتها من [[~/.config/<الاسم>/config]] بـ source، وزوّد [[--version]] و [[NO_COLOR]].`, sol: R`مثال واحد للفكرة: [[site]] بيجمّع أوامر يومية لموقع static في [[./public]]: تشغيل سيرفر، ووقفه، وحالته، ومسح الـ build.

~~~bash ~/bin/site
#!/usr/bin/env bash
# site: my daily commands for a static site in ./public, in one tool
VERSION=1.0
PORT=$__{PORT:-8000}
PIDFILE=.site.pid
GREEN="" YELLOW="" RED="" RESET=""
if [[ -t 2 && -z "$__{NO_COLOR:-}" ]]; then
  GREEN=$'\e[32m' YELLOW=$'\e[33m' RED=$'\e[31m' RESET=$'\e[0m'
fi
info() { printf '%s[INFO]%s %s\n'  "$GREEN"  "$RESET" "$*" >&2; }
warn() { printf '%s[WARN]%s %s\n'  "$YELLOW" "$RESET" "$*" >&2; }
die()  { printf '%s[ERROR]%s %s\n' "$RED"    "$RESET" "$1" >&2; exit "$__{2:-1}"; }
running() { [[ -f $PIDFILE ]] && kill -0 "$(cat "$PIDFILE")" 2>/dev/null; }

usage() {
  cat <<EOF
Usage: site COMMAND [-y]
  serve     start a web server for ./public on port $PORT (PORT=... to change)
  stop      stop it
  status    is it running? (exit 0 yes, 1 no)
  clean     delete ./public/build (asks first, -y to skip)
  --version, --help
EOF
}

case $__{1:-} in
  serve)
    running && { info "already running (pid $(cat "$PIDFILE"))"; exit 0; }
    [[ -d public ]] || die "no ./public folder here"
    python3 -m http.server "$PORT" -d public > /dev/null 2>&1 &
    echo $! > "$PIDFILE"
    info "serving ./public on http://localhost:$PORT (pid $!)" ;;
  stop)
    running || { warn "not running"; rm -f "$PIDFILE"; exit 0; }
    kill "$(cat "$PIDFILE")"; rm -f "$PIDFILE"; info "stopped" ;;
  status)
    if running; then info "running (pid $(cat "$PIDFILE"))"; else info "not running"; exit 1; fi ;;
  clean)
    [[ -d public/build ]] || { info "nothing to clean"; exit 0; }
    if [[ $__{2:-} != -y ]]; then
      [[ -t 0 ]] || die "stdin is not a terminal: use 'site clean -y'"
      read -r -p "Delete public/build ($(du -sh public/build | cut -f1))? [y/N] " a
      [[ $a == [yY] ]] || { warn "cancelled"; exit 1; }
    fi
    rm -rf public/build; info "deleted public/build" ;;
  --version) echo "site $VERSION" ;;
  -h|--help) usage ;;
  "") usage >&2; exit 2 ;;
  *) die "unknown command: $1 (see site --help)" 2 ;;
esac
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، site في ~/bin اللي في PATH؛ public فيه index.html و build بـ 20 كيلو؛ clean التاني في ترمنال حقيقي)
$ site --help
Usage: site COMMAND [-y]
  serve     start a web server for ./public on port 8000 (PORT=... to change)
  stop      stop it
  status    is it running? (exit 0 yes, 1 no)
  clean     delete ./public/build (asks first, -y to skip)
  --version, --help
$ site serve; sleep 1; curl -s localhost:8000/ ; site status; echo "exit=$?"
[INFO] serving ./public on http://localhost:8000 (pid 445)
<h1>hi</h1>
[INFO] running (pid 445)
exit=0
$ site stop; site status; echo "exit=$?"
[INFO] stopped
[INFO] not running
exit=1
$ site clean < /dev/null; echo "exit=$?"
[ERROR] stdin is not a terminal: use 'site clean -y'
exit=1
$ site clean
Delete public/build (24K)? [y/N] y
^[[32m[INFO]^[[0m deleted public/build
$ NO_COLOR=1 site wat; echo "exit=$?"; site --version
[ERROR] unknown command: wat (see site --help)
exit=2
site 1.0
~~~

**هتشوف إيه:** [[--help]] كفاية عشان أي حد يستخدمها. serve شغّل السيرفر في الخلفية، و curl جاب الصفحة، و status رجّع 0. بعد stop، status قال [[not running]] ورجّع 1. clean من غير ترمنال رفض، وفي الترمنال سأل بالحجم ومسح. أمر غلط exit 2، و [[NO_COLOR=1]] شال الألوان، و [[--version]] طبع [[site 1.0]].

**التصميم وليه:**
- **[[PIDFILE]] و [[kill -0]]:** serve بيكتب الـ pid في ملف، و [[running]] بيسأل «العملية دي لسه عايشة؟» من غير ما يبعتلها إشارة حقيقية. فـ status و stop و serve التاني بيعرفوا الحالة الحقيقية.
- **status بيرجّع 0 أو 1:** تقدر تستخدمها في سكربت تاني: [[site status || site serve]].
- **الحاجة الخطيرة الوحيدة (clean) هي اللي بتسأل، وبتوري الحجم في السؤال:** و [[-y]] للتشغيل من غير أسئلة.
- **[[NO_COLOR]]:** عرف متفق عليه (no-color.org): لو المتغير موجود، مفيش ألوان، حتى في الترمنال.
- **[[PORT=$__{PORT:-8000}]]:** إعداد بيتغيّر من بره من غير ما تعدّل السكربت.

**ابني بتاعك:** بدّل أوامر site باللي بتكتبه كل يوم، وزوّد ملف إعدادات بيتقري بـ [[source ~/.config/<الاسم>/config]] لو موجود، قبل سطور القيم الافتراضية.` },
      ],
      items: [
        {
          cmd: "getopts",
          title: "options قصيرة زي -v و -n NAME",
          desc: R`لما السكربت يكبر بيحتاج options زي أي أمر: [[-v]] لتفاصيل أكتر، و [[-n NAME]] لقيمة. [[getopts]] بيقرا الـ options دي واحدة واحدة جوه لوب [[while]]، وكل لفة بيحط حرف الـ option في متغير ([[opt]] هنا)، وانت بتختار تعمل إيه بـ [[case]].

القالب [[":vn:h"]] فيه الحروف المسموحة: [[v]] و [[h]] من غير قيمة، و [[n:]] بنقطتين بعدها يعني محتاجة قيمة، والقيمة بتيجي في [[$OPTARG]]. والنقطتين في أول القالب بتخلي getopts ميطبعش أخطاءه بنفسه: بيديك [[:]] لو option ناقصها قيمة، و [[?]] لو حرف مش معروف، فتطبع انت رسالتك.

بعد اللوب، [[shift $((OPTIND - 1))]] بيشيل الـ options اللي اتقرت، فيفضل في [["$@"]] الملفات أو الـ arguments العادية بس. و getopts بيفهم [[-vn Ali]] زي [[-v -n Ali]]، بس مبيفهمش الـ options الطويلة زي [[--name]]؛ دي في الدرس اللي بعده.`,
          example: R`#!/usr/bin/env bash
usage() { echo "Usage: $0 [-v] [-n NAME] FILE..."; }

VERBOSE=0
NAME="world"
while getopts ":vn:h" opt; do
  case "$opt" in
    v) VERBOSE=1 ;;
    n) NAME="$OPTARG" ;;
    h) usage; exit 0 ;;
    :) echo "-$OPTARG needs a value" >&2; exit 2 ;;
    *) echo "Unknown option: -$OPTARG" >&2; usage >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))

if [[ $# -eq 0 ]]; then usage >&2; exit 2; fi
echo "verbose=$VERBOSE name=$NAME"
for f in "$@"; do echo "file: $f"; done`,
          try: R`احفظه باسم opts.sh وشغّله بـ [[-v -n Ali a.txt "my file.txt"]]، وبـ [[-n]] من غير قيمة، وبـ [[-x a]]، وبـ [[a.txt -v]] (الـ option بعد الملف)، واطبع [[echo $?]] كل مرة.`,
          practice: [
            { lvl: 'سريع', t: R`شغّل opts.sh بـ [[-vn Ali a.txt]] (الـ options لازقين في بعض).`, done: R`بيطبع [[verbose=1 name=Ali]] و [[file: a.txt]]: getopts فك [[-vn Ali]] لوحده لـ [[-v]] و [[-n Ali]].`, sol: R`~~~bash
bash opts.sh -vn Ali a.txt
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، opts.sh هو سكربت الدرس)
$ bash opts.sh -vn Ali a.txt
verbose=1 name=Ali
file: a.txt
~~~

**ليه كده:** [[getopts]] بيقرا الكلمة [[-vn]] حرف حرف. [[v]] في الـ optstring [[":vn:h"]] من غير [[:]] بعدها، يبقى option لوحدها، فـ VERBOSE بقت 1. [[n]] بعدها [[:]]، يبقى محتاجة قيمة، ومفيش حروف تانية في نفس الكلمة، فـ getopts خد الكلمة اللي بعدها [[Ali]] في [[OPTARG]]. بعد اللوب [[shift $((OPTIND - 1))]] شال الـ options، فاللي فاضل [[a.txt]] لوحده.

**الغلطة الشائعة:** تحط الملف الأول وبعده الـ options. getopts بيقف عند أول كلمة مش option، فكل اللي بعدها بيتحسب ملفات. شوف [[-v]] اتعاملت كاسم ملف و verbose فضلت 0:

~~~text اتشغّل فعلًا (نفس الكونتينر، النسخة اللي بتعد -v من التمرين الجاي)
$ bash opts2.sh a.txt -v
verbose=0 name=world
file: a.txt
file: -v
~~~` },
            { lvl: 'تطبيق', t: R`خلّي [[-v]] تتعد: [[-vvv]] يبقى verbose=3 ([[VERBOSE=$((VERBOSE + 1))]])، وجرّب [[-- -v]] و [[-n]] لوحدها.`, done: R`[[bash opts.sh -vvv a.txt]] بيطبع [[verbose=3 name=world]]، و [[bash opts.sh -- -v]] بيطبع [[file: -v]] (بعد [[--]] مفيش options)، و [[bash opts.sh -n; echo $?]] بيطبع [[-n needs a value]] و [[2]].`, sol: R`~~~bash opts.sh (التغيير بس)
    v) VERBOSE=$((VERBOSE + 1)) ;;
~~~

~~~bash
bash opts.sh -vvv a.txt
bash opts.sh -- -v
bash opts.sh -n; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash opts2.sh -vvv a.txt
verbose=3 name=world
file: a.txt
$ bash opts2.sh -- -v
verbose=0 name=world
file: -v
$ bash opts2.sh -n; echo "exit=$?"
-n needs a value
exit=2
~~~

**ليه كده:**
- **[[-vvv]]:** getopts بيرجّع [[v]] تلات مرات، مرة لكل حرف، وكل مرة [[$((VERBOSE + 1))]] بتزوّد واحد، فطلعت 3. ده نفس اللي [[ssh -vvv]] بيعمله.
- **[[-- -v]]:** [[--]] معناها «خلصت الـ options». getopts بيشيلها ويقف، فـ [[-v]] اللي بعدها بقت ملف.
- **[[-n]] لوحدها:** لأن الـ optstring بيبدأ بـ [[:]] (الوضع الساكت)، getopts مبيطبعش رسالته، وبيرجّع [[:]] وبيحط اسم الـ option في OPTARG، فالفرع [[:)]] طبع رسالتنا وخرج 2.

**الغلطة الشائعة:** تشيل [[:]] من أول الـ optstring. ساعتها getopts بيطبع رسالته هو، وبيرجّع [[?]] بدل [[:]]، ومبيحطش حاجة في OPTARG، فرسالتنا بتطلع ناقصة ([[Unknown option: -]]) وفرع [[:)]] عمره ما بيتنفّذ:

~~~text اتشغّل فعلًا (نفس الكونتينر، opts-nocolon.sh = نفس السكربت بـ "vn:h")
$ grep -n getopts opts-nocolon.sh
6:while getopts "vn:h" opt; do
$ bash opts-nocolon.sh -n; echo "exit=$?"
opts-nocolon.sh: option requires an argument -- n
Unknown option: -
Usage: opts-nocolon.sh [-v] [-n NAME] FILE...
exit=2
$ bash opts-nocolon.sh -x a.txt; echo "exit=$?"
opts-nocolon.sh: illegal option -- x
Unknown option: -
Usage: opts-nocolon.sh [-v] [-n NAME] FILE...
exit=2
~~~` },
            { lvl: 'تحدي', t: R`[[big-files.sh -d DIR -s SIZE -q]] بيطبع الملفات اللي أكبر من SIZE ميجا في DIR ([[find "$DIR" -type f -size +"$SIZE"M]]). الافتراضي [[.]] و 10، و SIZE لازم رقم (=~)، و [[-q]] بيطبع العدد بس.`, done: R`[[-s abc]] بيخرج 2 برسالة، و [[-d]] من غير قيمة بيقول [[-d needs a value]] و 2. وبعد [[head -c 3000000 /dev/zero > big.bin]]، [[bash big-files.sh -s 2 -q]] بيطبع [[1]].`, sol: R`~~~bash big-files.sh
#!/usr/bin/env bash
# big-files.sh [-d DIR] [-s MB] [-q]: files bigger than MB megabytes in DIR (default . and 10)
usage() { echo "Usage: $0 [-d DIR] [-s MB] [-q]"; }
DIR=.
SIZE=10
QUIET=0
while getopts ":d:s:qh" opt; do
  case "$opt" in
    d) DIR="$OPTARG" ;;
    s) SIZE="$OPTARG" ;;
    q) QUIET=1 ;;
    h) usage; exit 0 ;;
    :) echo "-$OPTARG needs a value" >&2; exit 2 ;;
    *) echo "Unknown option: -$OPTARG" >&2; usage >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))
if [[ ! $SIZE =~ ^[0-9]+$ ]]; then
  echo "-s must be a whole number of MB, got: $SIZE" >&2
  exit 2
fi
if [[ ! -d $DIR ]]; then
  echo "no such folder: $DIR" >&2
  exit 2
fi
if (( QUIET )); then
  find "$DIR" -type f -size +"$SIZE"M | wc -l
else
  find "$DIR" -type f -size +"$SIZE"M
fi
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، فولدر فاضي في الأول)
$ bash big-files.sh -s abc; echo "exit=$?"
-s must be a whole number of MB, got: abc
exit=2
$ bash big-files.sh -d; echo "exit=$?"
-d needs a value
exit=2
$ head -c 3000000 /dev/zero > big.bin; head -c 500000 /dev/zero > small.bin
$ bash big-files.sh -s 2 -q
1
$ bash big-files.sh -s 2
./big.bin
$ bash big-files.sh -s 1 -d .
./big.bin
~~~

**ليه كده:**
- **[[":d:s:qh"]]:** [[d]] و [[s]] بياخدوا قيمة، و [[q]] و [[h]] لأ. والقيم الافتراضية متحطوطة قبل اللوب، فلو الـ option متكتبتش القيمة بتفضل زي ما هي.
- **[[$SIZE =~ ^[0-9]+$]]:** أرقام بس من أول الكلام لآخره. [[abc]] مش رقم، فخرجنا بـ 2 قبل ما find يشتغل أصلًا.
- **[[-size +"$SIZE"M]]:** [[+]] يعني «أكبر من»، و [[M]] وحدات ميبيبايت. big.bin (3,000,000 بايت) أكبر من 2 ميجا، و small.bin لأ.
- **[[-q]]:** نفس find بس متوصّل بـ [[wc -l]]، فبيطبع العدد بس.

**ليه mid.bin اتعد مع [[-s 1]]:** find بيقرّب الحجم لفوق لعدد صحيح من الميجا قبل ما يقارن. 1,500,000 بايت = 1.43 ميجا بتتقرب لـ 2، و 2 أكبر من 1:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ head -c 1500000 /dev/zero > mid.bin; ls -l mid.bin; bash big-files.sh -s 1
-rw-r--r-- 1 ali ali 1500000 Dec 23 22:29 mid.bin
./big.bin
./mid.bin
~~~

**الغلطة الشائعة:** نفس التقريب ده بيبوّظ «أصغر من». [[-size -1M]] معناها «أقل من 1 بعد التقريب»، يعني صفر بس، فملف 500 كيلو مبيطلعش. لو عايز الملفات الصغيرة استخدم وحدة أصغر زي [[k]]:

~~~text اتشغّل فعلًا (فولدر فيه small.bin بس)
$ ls -l small.bin
-rw-r--r-- 1 ali ali 500000 Dec 23 22:29 small.bin
$ find . -type f -size -1M | wc -l
0
$ find . -type f -size -1000k
./small.bin
~~~` },
          ],
          flag: "script",
          mac: ["both", R`[[getopts]] جزء من bash فشغال زي ما هو. متتلخبطش مع [[getopt]] (من غير s): ده برنامج منفصل، ونسخة الماك منه قديمة ومختلفة.`],
          deep: {
            why: R`[[$1]] و [[$2]] كفاية لسكربت بياخد قيمة أو اتنين بترتيب ثابت. بس أول ما يبقى فيه اختيارات (أحيانًا موجودة وأحيانًا لأ، وبأي ترتيب)، الترتيب الثابت بيبوظ. getopts هو الطريقة الرسمية في bash لده، ومن غير ما تسطّب حاجة.`,
            how: R`كل مرة [[getopts]] بيتنادى بيقرا option واحدة، ويحط حرفها في [[opt]]، ويرجع نجاح. ولما يوصل لأول حاجة مش option (مش بتبدأ بشرطة)، أو لـ [[--]]، بيرجع فشل فاللوب يقف.

[[OPTIND]] رقم الـ argument الجاي اللي getopts هيقراه. وبعد اللوب، [[shift N]] بيشيل أول N arguments ويزحزح الباقي: اللي كان [[$3]] يبقى [[$1]]. فـ [[shift $((OPTIND - 1))]] بيشيل كل الـ options اللي اتقرت بالظبط.

فرع [[:)]] في الـ case بيتنفذ لو option محتاجة قيمة وجت في الآخر من غير قيمة، و [[*)]] بيمسك [[?]] (حرف مش معروف)، وفي الحالتين [[$OPTARG]] فيه الحرف. والخروج بـ 2 عشان ده استخدام غلط (درس [[exit 0 و 1 و 2]]).

و [[-h]] بتطبع الاستخدام على stdout وتخرج بـ 0، لأن اليوزر طلبها. أما في حالة الغلط فبتتطبع على stderr ([[usage >&2]]) والخروج 2.

وزي أغلب أوامر لينكس، أي حاجة بعد [[--]] بتتعامل كـ argument عادي حتى لو بتبدأ بشرطة.`,
            when: R`سكربت بيستخدمه أكتر من حد أو هيتشغّل بأكتر من شكل: [[-n]] للتجربة، و [[-v]] للتفاصيل، و [[-o DIR]] لمكان الناتج.`,
            mistakes: R`نسيان [[shift $((OPTIND - 1))]]، فـ [[$1]] بعد اللوب يفضل أول option مش أول ملف. ونسيان [[:]] بعد حرف محتاج قيمة، فـ [[$OPTARG]] يبقى فاضي والقيمة تتحسب ملف. وتتوقع getopts يقرا options بعد اسم ملف: في [[a.txt -v]] الـ [[-v]] بتبقى ملف.`
          },
          teach: R`## الفكرة

السكربت بياخد options قصيرة ([[-v]] و [[-n NAME]] و [[-h]]) وبعدها أسامي ملفات. [[getopts]] بيقرا الـ options واحدة كل لفة، والـ [[case]] بيقرر يعمل إيه مع كل واحدة، وفي الآخر بنشيلهم عشان يفضل الملفات بس. اتجرب في container أوبونتو 24.04 (bash 5.2) كيوزر عادي، والسكربت محفوظ [[opts.sh]] وعليه [[chmod +x]].

---

## ١. [[usage()]] والقيم الافتراضية

~~~bash
usage() { echo "Usage: $0 [-v] [-n NAME] FILE..."; }
VERBOSE=0
NAME="world"
~~~

[[$0]] اسم السكربت زي ما اتشغّل ([[./opts.sh]]). والأقواس المربعة في الرسالة اتفاق: «اختياري»، و [[FILE...]] «ملف أو أكتر». والقيم الافتراضية بتتكتب قبل اللوب، والـ options بتغيّرها.

---

## ٢. [[while getopts ":vn:h" opt; do]]

### القالب [[":vn:h"]]

| الحرف | معناه |
|---|---|
| [[:]] في الأول | سيبلي الأخطاء: متطبعش رسايلك |
| [[v]] | [[-v]] من غير قيمة |
| [[n:]] | [[-n]] **ومحتاجة قيمة** (النقطتين بعد الحرف) |
| [[h]] | [[-h]] من غير قيمة |

### كل لفة بيحصل إيه؟

حطينا [[echo]] جوه اللوب وشغّلناه بـ [[-v -n Ali a.txt "my file.txt"]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ dbg.sh = اللوب بالقالب ":vn:h" وجواه echo بس)
$ bash dbg.sh -v -n Ali a.txt "my file.txt"
opt=[v] OPTARG=[] OPTIND=2
opt=[n] OPTARG=[Ali] OPTIND=4
after loop: OPTIND=4  $1=[-v]
~~~

- [[opt]]: اسم المتغير اللي getopts بيحط فيه الحرف.
- [[OPTARG]]: القيمة لو الـ option محتاجة قيمة ([[Ali]]).
- [[OPTIND]] (option index): رقم الـ argument الجاي اللي هيتقري. بعد [[-v]] بقى 2، وبعد [[-n Ali]] (اتنين) بقى 4.
- عند [[a.txt]] (مش بيبدأ بشرطة) getopts رجع فشل فاللوب وقف. و [[$1]] لسه [[-v]]: getopts مبيشيلش حاجة.

---

## ٣. الـ [[case]]

~~~bash
case "$opt" in
  v) VERBOSE=1 ;;
  n) NAME="$OPTARG" ;;
  h) usage; exit 0 ;;
  :) echo "-$OPTARG needs a value" >&2; exit 2 ;;
  *) echo "Unknown option: -$OPTARG" >&2; usage >&2; exit 2 ;;
esac
~~~

[[case]] بيقارن [[$opt]] بكل نمط، وأول واحد يطابق بينفّذ لحد [[;;]]، و [[esac]] نهايته ([[case]] بالمقلوب).

### الفرعين بتوع الغلط

بسبب النقطتين في أول القالب، getopts في الغلط بيحط حاجة خاصة في [[opt]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ dbg.sh بـ -x -n)
$ bash dbg.sh -x -n
opt=[?] OPTARG=[x] OPTIND=2
opt=[:] OPTARG=[n] OPTIND=3
after loop: OPTIND=3  $1=[-x]
~~~

- حرف مش معروف: [[opt]] = [[?]] و [[OPTARG]] = الحرف. ده بيقع في [[*)]].
- option ناقصها قيمة: [[opt]] = [[:]] و [[OPTARG]] = الحرف.

ومن غير النقطتين في الأول، getopts بيطبع رسالته هو، و [[opt]] بيبقى [[?]] في الحالتين و [[OPTARG]] فاضي:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ noc.sh = نفس لوب dbg.sh بالقالب "vn:h")
$ bash noc.sh -x -n
noc.sh: illegal option -- x
opt=[?] OPTARG=[] OPTIND=2
noc.sh: option requires an argument -- n
opt=[?] OPTARG=[] OPTIND=3
after loop: OPTIND=3  $1=[-x]
~~~

### [[>&2]] و [[exit 2]]

رسايل الغلط على stderr، و 2 = «استخدمت السكربت غلط». إنما [[-h]] طلب عادي، فالـ usage على stdout و [[exit 0]].

---

## ٤. [[shift $((OPTIND - 1))]]

[[shift N]] بيشيل أول N arguments ويزحزح الباقي. و [[OPTIND]] = 4، فـ [[4 - 1]] = 3: [[-v]] و [[-n]] و [[Ali]].

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ shift.sh = نفس اللوب وبعده shift و echo)
$ bash shift.sh -v -n Ali a.txt "my file.txt"
after shift: $#=2  $@=[a.txt my file.txt]
~~~

[[$#]] عدد اللي فاضل، و [["$@"]] هما نفسهم كل واحد لوحده.

---

## ٥. آخر ٣ سطور

~~~bash
if [[ $# -eq 0 ]]; then usage >&2; exit 2; fi
echo "verbose=$VERBOSE name=$NAME"
for f in "$@"; do echo "file: $f"; done
~~~

لو مفيش ولا ملف: الـ usage على stderr و 2. غير كده اطبع الإعدادات ولف على الملفات.

---

## ٦. التشغيل

| الأمر | الناتج | exit |
|---|---|---|
| [[./opts.sh -v -n Ali a.txt "my file.txt"]] | [[verbose=1 name=Ali]] و [[file: a.txt]] و [[file: my file.txt]] | 0 |
| [[./opts.sh -vn Sara x]] | [[verbose=1 name=Sara]] و [[file: x]] | 0 |
| [[./opts.sh -n]] | [[-n needs a value]] | 2 |
| [[./opts.sh -x a]] | [[Unknown option: -x]] وسطر الـ Usage | 2 |
| [[./opts.sh -h]] | [[Usage: ./opts.sh [-v] [-n NAME] FILE...]] | 0 |
| [[./opts.sh]] | سطر الـ Usage | 2 |
| [[./opts.sh a.txt -v]] | [[verbose=0 name=world]] و [[file: a.txt]] و [[file: -v]] | 0 |
| [[./opts.sh --name x]] | [[Unknown option: --]] والـ Usage | 2 |
| [[./opts.sh -v -- -weird.txt]] | [[verbose=1 name=world]] و [[file: -weird.txt]] | 0 |

- [[-vn Sara]]: getopts بيفك الحروف اللازقة.
- [[a.txt -v]]: وقف عند [[a.txt]]، فـ [[-v]] بقت ملف.
- [[--name]]: getopts مبيعرفش الأسامي الطويلة (الدرس الجاي).
- [[--]]: «خلصت الـ options»، فـ [[-weird.txt]] اتعامل كاسم ملف.

التشغيلات دي كلها من تشغيلة واحدة:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ opts.sh عليه chmod +x)
$ ./opts.sh -v -n Ali a.txt "my file.txt"; echo "exit=$?"
verbose=1 name=Ali
file: a.txt
file: my file.txt
exit=0
$ ./opts.sh -vn Sara x; echo "exit=$?"
verbose=1 name=Sara
file: x
exit=0
$ ./opts.sh -n; echo "exit=$?"
-n needs a value
exit=2
$ ./opts.sh -x a; echo "exit=$?"
Unknown option: -x
Usage: ./opts.sh [-v] [-n NAME] FILE...
exit=2
$ ./opts.sh -h; echo "exit=$?"
Usage: ./opts.sh [-v] [-n NAME] FILE...
exit=0
$ ./opts.sh; echo "exit=$?"
Usage: ./opts.sh [-v] [-n NAME] FILE...
exit=2
$ ./opts.sh a.txt -v; echo "exit=$?"
verbose=0 name=world
file: a.txt
file: -v
exit=0
$ ./opts.sh --name x; echo "exit=$?"
Unknown option: --
Usage: ./opts.sh [-v] [-n NAME] FILE...
exit=2
$ ./opts.sh -v -- -weird.txt; echo "exit=$?"
verbose=1 name=world
file: -weird.txt
exit=0
~~~

---

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[getopts ":vn:h" opt]] | option واحدة كل لفة في [[opt]] |
| [[n:]] | محتاجة قيمة، وبتيجي في [[$OPTARG]] |
| [[:]] في الأول | الأخطاء بتيجي [[?]] و [[:]] بدل رسايل getopts |
| [[OPTIND]] | رقم الـ argument الجاي |
| [[shift $((OPTIND - 1))]] | شيل الـ options، يفضل الملفات |

و [[getopts]] جزء من bash، فبيشتغل زي ما هو على الماك (bash 3.2). أما [[getopt]] من غير s فبرنامج منفصل، ونسخته على الماك (BSD) مختلفة (من الـ man pages، مش متجرّب هنا).`,
          lines: [
            "فانكشن صغيرة بتطبع طريقة الاستخدام. [[$0]] اسم السكربت زي ما اتشغّل، والأقواس المربعة في الرسالة عُرف معناه «اختياري»، و [[FILE...]] معناها ملف أو أكتر. حطيناها في فانكشن لأننا بنطبعها من أكتر من مكان تحت.",
            "القيمة الافتراضية قبل قراية الـ options: التفاصيل مقفولة ([[0]])، ولو اليوزر كتب [[-v]] تبقى [[1]]. بتتحط قبل اللوب عشان المتغير يبقى له قيمة حتى لو [[-v]] متكتبتش.",
            "الاسم الافتراضي لو اليوزر مبعتش [[-n]]. كده السكربت يشتغل من غير أي options خالص، واليوزر يغيّر اللي محتاجه بس.",
            "كل لفة [[getopts]] بيقرا option واحدة ويحط حرفها في [[opt]]، ولما الـ options تخلص بيرجع فشل فاللوب يقف. النص [[\":vn:h\"]] هو اللستة: [[v]] و [[h]] من غير قيمة، و [[n:]] النقطتين بعدها يعني محتاجة قيمة، و [[:]] في الأول (silent mode) يعني متطبعش رسايل الأخطاء الجاهزة بتاعة getopts، إحنا هنتعامل معاها في الـ case. وبيفهم [[-vn Bob]] متجمعين كمان.",
            "قارن الحرف اللي في [[$opt]] بالأنماط اللي تحت بالترتيب، وأول نمط يطابق أمره بيتنفذ. [[case]] أوضح من سلسلة [[if]] طويلة لما المقارنات كتير.",
            "لو الحرف [[v]] (اليوزر كتب [[-v]]): شغّل التفاصيل. و [[;;]] معناها «خلصت الحالة دي»، ولو نسيتها bash بيطلع syntax error.",
            "[[-n]]: getopts بيحط الكلمة اللي بعدها في [[$OPTARG]]، فـ [[-n Ali]] تخلي [[NAME]] تبقى [[Ali]]. والتنصيص عشان قيمة فيها مسافة زي [[-n \"Ali Hassan\"]] توصل كاملة.",
            "[[-h]]: اطبع طريقة الاستخدام واخرج بـ [[0]]، لأن اليوزر طلب المساعدة بنفسه فده مش خطأ. والرسالة هنا على stdout عادي، فيقدر يعمل عليها [[| less]].",
            "الحرف [[:]] بيتحط في [[opt]] (بسبب الـ [[:]] في أول اللستة) لما option محتاجة قيمة ومجاتش، زي [[-n]] لوحدها، و [[$OPTARG]] فيه اسم الـ option. اطبع الرسالة على stderr ([[>&2]]) واخرج بـ [[2]]، وده الرقم المتعارف عليه لـ «استخدام غلط».",
            "أي حاجة تانية، وعمليًا ده الحرف [[?]] اللي getopts بيحطه لما يلاقي option مش في اللستة، و [[$OPTARG]] فيه الحرف الغلط. اطبع الرسالة وطريقة الاستخدام على stderr واخرج بـ [[2]]. ولازم تبقى آخر حالة لأن [[*]] بتطابق أي حاجة.",
            "[[esac]] بتقفل الـ [[case]] (هي [[case]] بالمقلوب).",
            "قفلة لوب [[getopts]]: بيقف لما يوصل لأول argument مش بيبدأ بشرطة (اسم ملف مثلًا) أو لما الـ arguments تخلص.",
            "[[OPTIND]] رقم الـ argument الجاي اللي getopts كان هيقراه. [[shift]] بالرقم ده ناقص واحد بتشيل كل الـ options وقيمها من الأول، فـ [[$1]] يبقى أول ملف و [[$@]] الملفات بس. مثلًا [[-v -n Ali a.txt]]: OPTIND بقى 4، فبنشيل 3.",
            "[[$#]] عدد الـ arguments اللي فاضلة بعد الـ shift. لو صفر يبقى اليوزر مبعتش ولا ملف: اطبع طريقة الاستخدام على stderr واخرج بـ [[2]]، كل ده في سطر واحد بـ [[;]] بين الأوامر.",
            "اطبع القيم اللي السكربت هيشتغل بيها، زي [[verbose=1 name=Ali]]، عشان تتأكد إن الـ options اتقرت صح.",
            "لف على الملفات اللي فاضلة. [[\"$@\"]] بالتنصيص بتطلع كل argument كلمة لوحده، فملف اسمه [[my file.txt]] يفضل اسم واحد. واللوب كله في سطر واحد، و [[;]] بتفصل بين حتته."
          ],
          sol: R`[[-v -n Ali a.txt "my file.txt"]]: [[verbose=1 name=Ali]] و [[file: a.txt]] و [[file: my file.txt]] و exit 0. و [[-n]] لوحدها: [[-n needs a value]] و 2. و [[-x a]]: [[Unknown option: -x]] وتحتها سطر الـ Usage و 2. و [[-vn Sara x]] بتشتغل زي [[-v -n Sara x]].

و [[a.txt -v]]: [[verbose=0 name=world]] و [[file: a.txt]] و [[file: -v]]، لأن getopts وقف عند أول حاجة مش option، فـ [[-v]] اتعاملت كاسم ملف. ولو كتبت [[--name x]] هيقولك [[Unknown option: --]]، لأن getopts مبيفهمش الـ options الطويلة خالص.`,
          ref: [
            { t: R`bash(1): getopts و OPTIND و OPTARG (Shell Builtin Commands)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: getopts`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/getopts.html" },
            { t: R`find(1): -size والتقريب لفوق`, url: "https://man7.org/linux/man-pages/man1/find.1.html" },
          ],
          pre: [
            "bash/$1 و $# و $@",
            "bash/case",
            "bash/while read",
          ],
        },
        {
          cmd: "shift و --help",
          title: "options طويلة زي --dry-run، و --help محترم",
          desc: R`[[getopts]] مبيفهمش [[--dry-run]] و [[--keep 3]]. الطريقة المعروفة إنك تلف بنفسك: لوب [[while]] طول ما [[$#]] (عدد الـ arguments الفاضلة) أكبر من صفر، و [[case "$1"]] بيختار حسب أول واحد، وفي آخر كل لفة [[shift]] بيشيله فاللي بعده يبقى [[$1]].

الـ option اللي محتاجة قيمة بتاخدها من [[$2]] وتعمل [[shift]] زيادة جوه الفرع بتاعها. و [[--keep=*]] بيمسك الشكل اللي فيه [[=]]، و [[$__{1#*=}]] بياخد اللي بعد [[=]] (درس [[$__{VAR%.*} و $__{VAR##*.}]]). و [[--]] معناها «خلصت الـ options»، و [[-*)]] أي option مش معروفة، و [[*)]] أول argument عادي فاللوب يقف.

و [[usage]] بتطبع شرح كامل بـ heredoc (درسه في «سكربت محترم»): كل option وشرحها والقيمة الافتراضية. اطبعه على stdout واخرج بـ 0 لو اليوزر طلب [[--help]]، وعلى stderr مع exit 2 لو استخدم السكربت غلط.`,
          example: R`#!/usr/bin/env bash
usage() {
  cat <<EOF
Usage: $(basename "$0") [options] SOURCE
  -n, --dry-run      show what would happen, change nothing
  -k, --keep DAYS    keep the last DAYS days (default 7)
  -h, --help         show this help
EOF
}

DRY_RUN=0
KEEP=7
while [[ $# -gt 0 ]]; do
  case "$1" in
    -n|--dry-run) DRY_RUN=1 ;;
    -k|--keep) KEEP="$__{2:?--keep needs a number}"; shift ;;
    --keep=*) KEEP="$__{1#*=}" ;;
    -h|--help) usage; exit 0 ;;
    --) shift; break ;;
    -*) echo "Unknown option: $1" >&2; usage >&2; exit 2 ;;
    *) break ;;
  esac
  shift
done

SOURCE="$__{1:-}"
[[ -n "$SOURCE" ]] || { usage >&2; exit 2; }
echo "source=$SOURCE keep=$KEEP dry_run=$DRY_RUN"`,
          try: R`احفظه باسم clean.sh وشغّله بـ [[--dry-run -k 3 logs/]] و [[--keep=14 logs]] و [[--help]] و [[-k]] لوحدها و [[--wat x]]. وبعدين ضيف option جديدة [[-v|--verbose]].`,
          practice: [
            { lvl: 'سريع', t: R`ضيف [[--version]] بيطبع [[clean.sh 1.0]] ويخرج 0، وسطر له في الـ usage.`, done: R`[[bash clean.sh --version; echo $?]] بيطبع النسخة و [[0]]، و [[bash clean.sh --help | grep -c version]] بيطبع [[1]].`, sol: R`~~~bash clean.sh (التغيير بس)
  -V, --version      print the version          # سطر جديد في الـ heredoc بتاع usage
    -V|--version) echo "clean.sh 1.0"; exit 0 ;;   # في الـ case، قبل -*)
~~~

~~~bash
bash clean.sh --version; echo "exit=$?"
bash clean.sh --help | grep -c version
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash clean.sh --version; echo "exit=$?"
clean.sh 1.0
exit=0
$ bash clean.sh --help | grep -c version
1
~~~

**ليه كده:** [[--version]] زي [[--help]] بالظبط: بيطبع ويخرج 0 على طول من جوه اللوب، فمش مهم باقي الـ arguments. و [[grep -c]] بيعد السطور اللي فيها الكلمة: سطر واحد في الـ usage.

**الغلطة الشائعة:** تحط السطر الجديد في آخر الـ case بعد [[-*)]]. الـ case بيختار أول pattern ينطبق، و [[-*]] بينطبق على أي حاجة بتبدأ بشرطة، فسطرك عمره ما بيوصله:

~~~text اتشغّل فعلًا (نفس الكونتينر، السطر بعد -*)
$ grep -n -e "-\*)" -e "--version)" clean.sh
21:    -*) echo "Unknown option: $1" >&2; usage >&2; exit 2 ;;
22:    -V|--version) echo "clean.sh 1.0"; exit 0 ;;
$ bash clean.sh --version; echo "exit=$?"
Unknown option: --version
Usage: clean.sh [options] SOURCE
  -n, --dry-run      show what would happen, change nothing
  -k, --keep DAYS    keep the last DAYS days (default 7)
  -h, --help         show this help
  -V, --version      print the version
exit=2
~~~` },
            { lvl: 'تطبيق', t: R`[[--keep]] لازم يبقى رقم: بعد اللوب افحصه بـ =~ واخرج 2 لو مش رقم. وجرّب [[-k]] لوحدها.`, done: R`[[bash clean.sh --keep=abc logs; echo $?]] بيطبع [[--keep must be a number]] و [[2]]، و [[--keep 14 logs]] بيطبع [[keep=14]]. و [[-k]] لوحدها بتطبع [[--keep needs a number]] بس exit code بتاعها [[1]] مش 2 (ده [[$__{2:?}]] في سكربت)، فلو عايزه 2 افحصها بإيدك.`, sol: R`~~~bash clean.sh (بعد لوب الـ while)
if [[ ! $KEEP =~ ^[0-9]+$ ]]; then
  echo "--keep must be a number, got: $KEEP" >&2
  exit 2
fi
~~~

~~~bash
bash clean.sh --keep=abc logs; echo "exit=$?"
bash clean.sh --keep 14 logs
bash clean.sh -k; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash clean.sh --keep=abc logs; echo "exit=$?"
--keep must be a number, got: abc
exit=2
$ bash clean.sh --keep 14 logs
source=logs keep=14 dry_run=0
$ bash clean.sh -k; echo "exit=$?"
clean.sh: line 17: 2: --keep needs a number
exit=1
~~~

**ليه كده:** الفحص بعد اللوب، مش جواه، عشان يغطي الشكلين: [[--keep abc]] و [[--keep=abc]] (اللي بيتفك بـ [[$__{1#*=}]]). الرسالة على stderr و exit 2 لأن ده استخدام غلط.

**الغلطة اللي حصلت:** [[-k]] لوحدها بتخرج بـ 1 مش 2. السبب [[$__{2:?--keep needs a number}]]: لو القيمة فاضية، bash بيطبع الرسالة بالشكل [[clean.sh: line 17: 2: ...]] وبيخرج من السكربت بـ 1. لو عايز 2، افحصها بإيدك قبل ما تاخدها، زي ما المشروع التالت عامل:

~~~bash
    -k|--keep) [[ -n $__{2:-} ]] || die "--keep needs a number" 2; KEEP=$2; shift ;;
~~~` },
            { lvl: 'تحدي', t: R`options في أي مكان: بدل [[break]] عند أول argument عادي، جمّعه في [[ARGS+=("$1")]] وكمّل اللوب، وخلّي [[--]] يحط الباقي كله في ARGS ويقف.`, done: R`[[bash clean.sh logs -n --keep 3]] و [[bash clean.sh -n -k 3 logs]] بيطبعوا نفس السطر [[source=logs keep=3 dry_run=1]]، و [[bash clean.sh -- -weird]] بيطبع [[source=-weird]].`, sol: R`~~~bash clean.sh (الأجزاء اللي اتغيرت)
ARGS=()
while [[ $# -gt 0 ]]; do
  case "$1" in
    ...
    --) shift; ARGS+=("$@"); break ;;
    -*) echo "Unknown option: $1" >&2; usage >&2; exit 2 ;;
    *) ARGS+=("$1") ;;
  esac
  shift
done
SOURCE="$__{ARGS[0]:-}"
~~~

~~~bash
bash clean.sh logs -n --keep 3
bash clean.sh -n -k 3 logs
bash clean.sh -- -weird
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash clean.sh logs -n --keep 3
source=logs keep=3 dry_run=1
$ bash clean.sh -n -k 3 logs
source=logs keep=3 dry_run=1
$ bash clean.sh -- -weird
source=-weird keep=7 dry_run=0
~~~

**ليه كده:** أي كلمة مش option بتتحط في [[ARGS]] واللوب بيكمّل، فالترتيب مبقاش فارق. [[--]] بتحط الباقي كله في ARGS زي ما هو وتقف، فـ [[-weird]] بقى اسم مصدر مش option. وفي الآخر [[$__{ARGS[0]}]] هو المصدر.

**الغلطة اللي كانت قبل التعديل:** النسخة القديمة بتعمل [[break]] عند أول كلمة عادية، فـ [[-n --keep 3]] اللي بعد [[logs]] اتجاهلوا من غير أي رسالة (keep فضلت 7 و dry_run فضلت 0). ده أخطر من رسالة غلط، لأن [[-n]] كانت المفروض تمنع المسح:

~~~text اتشغّل فعلًا (نفس الكونتينر، old-clean.sh = نسخة التمرين اللي فات)
$ bash old-clean.sh logs -n --keep 3
source=logs keep=7 dry_run=0
~~~` },
          ],
          flag: "script",
          mac: ["both", "شغال في bash 3.2 بتاع الماك زي ما هو."],
          deep: {
            why: "الناس متعودة على [[--help]] و [[--dry-run]] من كل الأدوات، والأسامي الطويلة بتشرح نفسها في سكربت هتقراه بعد ٦ شهور. و --help بيخلي أي حد (وانت نفسك) يعرف السكربت بيعمل إيه من غير ما يفتح الكود.",
            how: R`اللوب شرطه إن [[$#]] أكبر من صفر. كل لفة [[case]] بيبص على [[$1]]، وفي آخرها [[shift]] بيشيل أول argument ويزحزح الباقي، فاللوب بيمشي عليهم واحد واحد لحد ما يخلصوا.

[[-k|--keep]] بـ [[|]] يعني الشكلين بيعملوا نفس الحاجة. والقيمة في [[$2]]، و [[$__{2:?...}]] بيوقف السكربت برسالة لو مفيش قيمة. وبعدها [[shift]] جوه الفرع عشان القيمة نفسها متتقريش كـ argument، والـ shift اللي في آخر اللفة بيشيل [[-k]].

[[--)]] بيشيل [[--]] ويوقف اللوب بـ [[break]]، فأي حاجة بعدها حتى لو بتبدأ بشرطة بتتعامل كاسم. و [[*)]] (أول حاجة مش option) بيوقف اللوب من غير shift، فتفضل هي [[$1]] بعده.

و [[$(basename "$0")]] في الـ usage بيطبع اسم السكربت من غير المسار. والـ heredoc علامته من غير تنصيص عشان [[$( )]] تتفك جواه.`,
            when: R`أي سكربت فيه أكتر من option، أو هيستخدمه حد غيرك. وأي سكربت بيمسح أو بيعدّل حاجات: خليه يدعم [[--dry-run]].`,
            mistakes: R`نسيان [[shift]] في آخر اللوب، فاللوب يلف للأبد على نفس الـ argument. ونسيان الـ shift الزيادة مع الـ option اللي ليها قيمة، فالقيمة تتقري كـ argument. وترتيب الفروع: لو [[-*)]] جه قبل [[--keep=*)]] هيمسكها الأول ويقول unknown. ونسيان [[--]]، فملف اسمه بيبدأ بشرطة مينفعش يتبعت.`
          },
          teach: R`## الفكرة

هنا مفيش getopts: إحنا اللي بنلف على الـ arguments واحد واحد. كل لفة نبص على [[$1]]، ونقرر، وبعدين [[shift]] يشيله عشان اللي بعده يبقى [[$1]]. وده بيدّينا options طويلة زي [[--dry-run]]. اتجرب في container أوبونتو 24.04 (bash 5.2) كيوزر عادي، والسكربت محفوظ [[clean.sh]].

---

## ١. [[shift]] لوحده

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ set -- --dry-run -k 3 logs/
echo "start: \$#=$# [$*]"; shift; echo "shift: \$#=$# [$*]"; shift 2; echo "shift 2: \$#=$# [$*]"
start: $#=4 [--dry-run -k 3 logs/]
shift: $#=3 [-k 3 logs/]
shift 2: $#=1 [logs/]
~~~

[[set --]] بيحط arguments في الشيل الحالي عشان نجرب، و [[\$]] بتطبع علامة الدولار نفسها. كل [[shift]] شال واحد من الأول، و [[shift 2]] شال اتنين، و [[$#]] (العدد) نزل معاهم.

---

## ٢. [[usage]] بـ heredoc

~~~bash
usage() {
  cat <<EOF
Usage: $(basename "$0") [options] SOURCE
  -n, --dry-run      show what would happen, change nothing
  ...
EOF
}
~~~

- [[cat <<EOF]] ... [[EOF]]: heredoc، يعني «اطبع كل السطور اللي جاية لحد سطر فيه [[EOF]] لوحده». والكلمة [[EOF]] اتفاق، أي كلمة تنفع.
- [[$(basename "$0")]]: [[basename]] بيشيل المسار ويسيب الاسم، فـ [[./clean.sh]] تبقى [[clean.sh]]. وبيتفك لأن [[EOF]] من غير تنصيص.

---

## ٣. اللوب

~~~bash
while [[ $# -gt 0 ]]; do
  case "$1" in
    ...
  esac
  shift
done
~~~

[[-gt]] (greater than): طول ما فيه arguments. والـ [[shift]] اللي بعد [[esac]] بيشيل الـ argument اللي اتقرا في كل لفة. لو نسيته اللوب هيلف للأبد على نفس [[$1]].

---

## ٤. الفروع واحد واحد

### [[-n|--dry-run) DRY_RUN=1 ;;]]

[[|]] جوه الـ case = «أو»: الشكلين بيعملوا نفس الحاجة.

### [[-k|--keep) KEEP="$__{2:?--keep needs a number}"; shift ;;]]

- القيمة هي اللي بعد [[-k]]، يعني [[$2]].
- [[$__{2:?رسالة}]]: لو [[$2]] فاضي أو مش موجود، اطبع الرسالة واقفل السكربت.
- [[shift]] جوه الفرع بيشيل القيمة، والـ [[shift]] اللي في آخر اللفة بيشيل [[-k]]. اتنين.

### [[--keep=*) KEEP="$__{1#*=}" ;;]]

[[--keep=*]] نمط: [[--keep=]] وبعدها أي حاجة. و [[$__{1#*=}]] بيشيل من أول [[$1]] أقصر حتة بتخلص بـ [[=]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ x="--keep=14"; echo "$__{x#*=}"
14
~~~

### [[-h|--help) usage; exit 0 ;;]]

الشرح على stdout وخروج بـ 0، لأن اليوزر طلبه.

### [[--) shift; break ;;]]

[[--]] معناها «خلصت الـ options». نشيلها ونخرج من اللوب بـ [[break]]، فاللي بعدها بيتعامل كاسم حتى لو بيبدأ بشرطة.

### [[-*) ...; exit 2 ;;]]

أي حاجة تانية بتبدأ بشرطة: مش معروفة. رسالة والشرح على stderr وخروج بـ 2. ولازم الفرع ده **بعد** الفروع المعروفة، لأن case بياخد أول نمط يطابق.

### [[*) break ;;]]

أول argument عادي: اخرج من اللوب **من غير shift**، فيفضل هو [[$1]].

---

## ٥. بعد اللوب

~~~bash
SOURCE="$__{1:-}"
[[ -n "$SOURCE" ]] || { usage >&2; exit 2; }
echo "source=$SOURCE keep=$KEEP dry_run=$DRY_RUN"
~~~

- [[$__{1:-}]]: [[$1]] ولو مش موجود نص فاضي، من غير error حتى مع [[set -u]].
- [[-n]] (non-empty) يعني «مش فاضي؟». لو فاضي: الشرح على stderr و 2.

---

## ٦. التشغيل

| الأمر | الناتج | exit |
|---|---|---|
| [[./clean.sh --dry-run -k 3 logs/]] | [[source=logs/ keep=3 dry_run=1]] | 0 |
| [[./clean.sh --keep=14 logs]] | [[source=logs keep=14 dry_run=0]] | 0 |
| [[./clean.sh --help]] | الشرح بالـ ٤ سطور | 0 |
| [[./clean.sh -k]] | [[./clean.sh: line 16: 2: --keep needs a number]] | 1 |
| [[./clean.sh --wat x]] | [[Unknown option: --wat]] والشرح | 2 |
| [[./clean.sh]] | الشرح | 2 |
| [[./clean.sh -- -odd]] | [[source=-odd keep=7 dry_run=0]] | 0 |
| [[./clean.sh logs extra]] | [[source=logs keep=7 dry_run=0]] | 0 |

والتشغيلات نفسها من تشغيلة واحدة:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ clean.sh عليه chmod +x)
$ ./clean.sh --dry-run -k 3 logs/; echo "exit=$?"
source=logs/ keep=3 dry_run=1
exit=0
$ ./clean.sh --keep=14 logs; echo "exit=$?"
source=logs keep=14 dry_run=0
exit=0
$ ./clean.sh --help; echo "exit=$?"
Usage: clean.sh [options] SOURCE
  -n, --dry-run      show what would happen, change nothing
  -k, --keep DAYS    keep the last DAYS days (default 7)
  -h, --help         show this help
exit=0
$ ./clean.sh -k; echo "exit=$?"
./clean.sh: line 16: 2: --keep needs a number
exit=1
$ ./clean.sh --wat x; echo "exit=$?"
Unknown option: --wat
Usage: clean.sh [options] SOURCE
  -n, --dry-run      show what would happen, change nothing
  -k, --keep DAYS    keep the last DAYS days (default 7)
  -h, --help         show this help
exit=2
$ ./clean.sh; echo "exit=$?"
Usage: clean.sh [options] SOURCE
  -n, --dry-run      show what would happen, change nothing
  -k, --keep DAYS    keep the last DAYS days (default 7)
  -h, --help         show this help
exit=2
$ ./clean.sh -- -odd; echo "exit=$?"
source=-odd keep=7 dry_run=0
exit=0
$ ./clean.sh logs extra; echo "exit=$?"
source=logs keep=7 dry_run=0
exit=0
~~~

[[-k]] لوحدها خرجت بـ 1 مش 2، لأن [[:?]] هي اللي قفلت السكربت مش [[exit 2]] بتاعتنا، ورسالتها فيها رقم السطر واسم المتغير ([[2]]). و [[extra]] اتجاهل لأن السكربت بيستخدم [[$1]] بس.

---

## الخلاصة

| الحتة | ليه |
|---|---|
| [[while]] و [[$# -gt 0]] | طول ما فيه arguments |
| [[case "$1"]] | قرر حسب أول واحد |
| [[shift]] في آخر اللفة | شيل اللي اتقرا |
| [[shift]] زيادة في فرع ليه قيمة | شيل القيمة كمان |
| [[$__{1#*=}]] | اللي بعد [[=]] |
| [[--)]] | خلصت الـ options |
| [[-*)]] قبل [[*)]] وبعد المعروفين | الـ options الغلط |

وكله شغال في bash 3.2 بتاع الماك زي ما هو.`,
          lines: [
            "فانكشن [[usage]] بتطبع رسالة المساعدة. حطيناها في فانكشن لأننا بنطبعها في ٣ أماكن: مع [[--help]]، ومع option غلط، ولما المصدر ميتبعتش.",
            "[[cat]] بيطبع كل السطور اللي جاية لحد سطر [[EOF]] (ده اسمه heredoc)، وده أسهل من [[echo]] لكل سطر. ولأن [[EOF]] من غير علامات تنصيص، الـ [[$( )]] اللي جوه بتتنفذ.",
            "سطر الاستخدام: [[$(basename \"$0\")]] بيطبع اسم السكربت من غير المسار (زي [[clean.sh]] بدل [[./scripts/clean.sh]])، و options بين أقواس مربعة معناها اختيارية، و [[SOURCE]] بحروف كبيرة مكان القيمة اللي اليوزر يكتبها.",
            "سطر شرح لـ option: الشكل القصير [[-n]] والطويل [[--dry-run]] جنب بعض عشان اليوزر يعرف إنهم نفس الحاجة، وبعدهم بتعمل إيه: توريك اللي هيحصل من غير ما تغيّر حاجة.",
            "[[-k]] أو [[--keep]] محتاجة قيمة، و [[DAYS]] بحروف كبيرة هي مكان الرقم اللي اليوزر يكتبه. وبنكتب القيمة الافتراضية [[(default 7)]] في الشرح عشان اليوزر يعرف هيحصل إيه لو مكتبهاش.",
            "سطر [[-h]] و [[--help]] نفسها. العُرف في أدوات لينكس إن الاتنين يطبعوا المساعدة، فاليوزر بيجربهم من غير ما يفكر.",
            "[[EOF]] بتقفل الـ heredoc. لازم تبقى لوحدها في السطر ومن غير مسافات قبلها، وإلا bash مش هيعرفها وهيكمّل يقرا لآخر الملف.",
            "قفلة فانكشن [[usage]].",
            "القيمة الافتراضية: [[0]] يعني التغييرات حقيقية، ولو اليوزر كتب [[-n]] تبقى [[1]]. بنحطها قبل اللوب عشان المتغير يبقى له قيمة حتى لو الـ option متكتبتش.",
            "عدد الأيام الافتراضي، نفس الرقم المكتوب في [[(default 7)]] في رسالة المساعدة. لو غيّرته هنا افتكر تغيّره هناك كمان.",
            "[[$#]] عدد الـ arguments اللي لسه متقرتش، و [[-gt 0]] يعني أكبر من صفر. فاللوب يلف طول ما فيه حاجة، وكل لفة الـ [[shift]] اللي في آخرها بيشيل واحد فالعدد بيقل لحد ما يخلص.",
            "قارن أول argument دلوقتي ([[$1]]) بالأنماط اللي تحت. بعد كل [[shift]] اللي كان تاني بيبقى [[$1]]، فإحنا دايمًا بنبص على أول واحد بس.",
            "[[|]] جوه نمط الـ case معناها «أو»: لو [[-n]] أو [[--dry-run]]، خلي [[DRY_RUN=1]] عشان السكربت يطبع اللي هيعمله من غير ما ينفذه.",
            "[[-k]] أو [[--keep]] والرقم في الـ argument اللي بعدها، يعني [[$2]]. و [[:?]] بتوقف السكربت برسالة [[--keep needs a number]] لو [[$2]] مش موجود أو فاضي. والـ [[shift]] الزيادة هنا بتشيل الرقم، والـ [[shift]] اللي في آخر اللوب هيشيل [[-k]] نفسها.",
            "شكل تاني لنفس الـ option: [[--keep=14]] في كلمة واحدة. [[${1#*=}]] بتشيل من أول النص لحد أول [[=]] فيفضل [[14]]. ومفيش [[shift]] زيادة هنا لأن القيمة جوه نفس الكلمة.",
            "[[-h]] أو [[--help]]: اطبع المساعدة على stdout واخرج بـ [[0]]، لأن طلب المساعدة مش غلطة، واليوزر يقدر يعمل عليها [[| less]].",
            "[[--]] عُرف معناه «خلصت الـ options، اللي بعدي قيم عادية حتى لو بتبدأ بشرطة». [[shift]] بتشيل الـ [[--]] نفسها و [[break]] بتخرج من اللوب فورًا، فملف اسمه [[-old.txt]] ينفع يتبعت كده.",
            "أي argument تاني بيبدأ بشرطة ومش من اللي فوق: اطبع إنه مش معروف ومعاه المساعدة على stderr، واخرج بـ [[2]]. ولازم ييجي بعد كل الـ options المعروفة، لأن [[case]] بينفذ أول نمط يطابق.",
            "أول argument مش بيبدأ بشرطة يبقى المصدر نفسه: اخرج من اللوب من غير [[shift]] عشان يفضل في [[$1]] ونقراه تحت.",
            "قفلة الـ [[case]]، وبعدها الـ [[shift]] اللي تحت بيتنفذ في كل لفة ما عدا لو [[break]] أو [[exit]] حصل.",
            "شيل الـ argument اللي اتقرا في اللفة دي، فاللي بعده يبقى [[$1]] واللوب يكمّل. من غيره اللوب هيقرا نفس الـ argument للأبد ومش هيخلص.",
            "قفلة اللوب: بنوصل هنا لما الـ arguments تخلص أو لما [[break]] يخرجنا.",
            "خد اللي فاضل في [[$1]] كمصدر. [[:-]] من غير قيمة بعدها معناها «لو مش موجود حط نص فاضي»، عشان السطر ميقعش لو السكربت فيه [[set -u]] واليوزر مبعتش مصدر.",
            "[[-n]] بيسأل «النص ده مش فاضي؟». لو فاضي، [[||]] بتنفذ اللي بين القوسين المعقوفين: المساعدة على stderr وخروج بـ [[2]]. الأقواس بتجمع الأمرين عشان الاتنين يتنفذوا بس لو الشرط فشل.",
            "اطبع القيم النهائية، زي [[source=logs keep=14 dry_run=1]]، عشان تتأكد إن كل option اتقرت صح قبل ما تكتب الشغل الحقيقي."
          ],
          sol: R`[[--dry-run -k 3 logs/]]: [[source=logs/ keep=3 dry_run=1]]. و [[--keep=14 logs]]: [[source=logs keep=14 dry_run=0]]. و [[--help]] بيطبع الشرح بالأربع سطور و exit 0. و [[-k]] لوحدها: [[./clean.sh: line 16: 2: --keep needs a number]] و exit 1 (رسالة [[:?]] فيها رقم السطر واسم المتغير 2). و [[--wat x]]: [[Unknown option: --wat]] والشرح و exit 2.

و [[-v|--verbose]]: سطر [[VERBOSE=0]] مع القيم الافتراضية، وفرع [[-v|--verbose) VERBOSE=1 ;;]] قبل [[-*)]]، وسطر في الـ usage. لو حطيت الفرع بعد [[-*)]] هيقولك Unknown option، لأن case بياخد أول فرع يطابق.`,
          ref: [
            { t: R`bash(1): shift و Parameter Expansion (:? لما القيمة ناقصة)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: Utility Syntax Guidelines (-- ونهاية الـ options)`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap12.html" },
          ],
          pre: [
            "bash/getopts",
            "bash/heredoc و tee",
            "bash/exit 0 و 1 و 2",
          ],
        },
        {
          cmd: "select و confirm",
          title: "اسأل «متأكد؟» واعرض قايمة اختيارات",
          desc: R`سكربت بيمسح أو بيعمل deploy لازم يسأل «متأكد؟» قبل ما يعمل حاجة مالهاش رجوع. فانكشن [[confirm]] بتسأل بـ [[read -r -p]] وترجع نجاح لو الرد y أو yes بأي حجم حروف، وأي حاجة تانية (حتى Enter فاضي) تبقى «لأ». و [[ [y/N] ]] في السؤال اتفاق: الحرف الكابيتال هو اللي بيحصل لو اليوزر داس Enter.

و [[select]] بيعمل قايمة مترقمة لوحده من لستة: بيطبع كل اختيار برقم، ويستنى اليوزر يكتب رقم، ويحط الاختيار في المتغير ([[env]] هنا) واللي اتكتب بالظبط في [[$REPLY]]. ولو الرقم غلط المتغير بيبقى فاضي. و [[PS3]] الرسالة اللي بتظهر قبل الإدخال، واللوب بيكرر لحد ما تعمل [[break]].

الاتنين بيستنوا حد قاعد قدام الترمنال. في cron أو CI ادّي السكربت option زي [[--yes]] تتخطى السؤال، وإلا هيعلّق أو ياخد «لأ». ولسؤال الباسورد من غير ما يبان استخدم [[read -s]] (درس read).`,
          example: R`#!/usr/bin/env bash
confirm() {
  local answer
  read -r -p "$1 [y/N] " answer
  case "$answer" in
    [yY]|[yY][eE][sS]) return 0 ;;
    *) return 1 ;;
  esac
}

if confirm "Delete old logs?"; then
  echo "Deleting..."
else
  echo "Cancelled"
fi

PS3="Pick an environment: "
select env in dev staging prod quit; do
  case "$env" in
    dev|staging|prod) echo "Deploying to $env"; break ;;
    quit) exit 0 ;;
    *) echo "Invalid choice: $REPLY" ;;
  esac
done`,
          try: R`شغّله ورد على السؤال بـ yes، وفي القايمة اكتب 9 وبعدين 2. وبعدين شغّله تاني ودوس Enter بس على السؤال.`,
          practice: [
            { lvl: 'سريع', t: R`اعمل نسخة من confirm الافتراضي فيها «أيوه» ([[Y/n]]): Enter لوحده موافقة، و n أو no بس هما الرفض.`, done: R`[[echo | bash c.sh]] بيطبع Deleting، و [[echo n | bash c.sh]] بيطبع Cancelled.`, sol: R`~~~bash c.sh (confirm بس)
confirm() {
  local answer
  read -r -p "$1 [Y/n] " answer
  case "$answer" in
    [nN]|[nN][oO]) return 1 ;;
    *) return 0 ;;            # Enter alone (or anything else) = yes
  esac
}
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ آخر أمر في ترمنال حقيقي واتداس Enter لوحده)
$ echo | bash c.sh
Deleting...
$ echo n | bash c.sh
Cancelled
$ echo no | bash c.sh
Cancelled
$ bash c.sh
Delete old logs? [Y/n] 
Deleting...
~~~

**ليه كده:** الحرف الكبير في Y/n بيقول لليوزر إن ده الافتراضي. الرفض بقى هو اللي ليه pattern محدد، وأي حاجة تانية (ومنها السطر الفاضي من Enter) بتروح لـ [[*)]] اللي بيرجّع 0 = موافقة.

**الغلطة الشائعة:** تكتب pattern الـ n لوحده وتنسى [[no]]. اللي بيكتب الكلمة كاملة بيلاقي السكربت مسح:

~~~text اتشغّل فعلًا (نفس الكونتينر، النسخة اللي فيها nN بس)
$ grep -n "return 1" c.sh
6:    [nN]) return 1 ;;
$ echo no | bash c.sh
Deleting...
~~~` },
            { lvl: 'تطبيق', t: R`شوف خطر الافتراضي «أيوه» لما محدش بيرد (cron مثلًا): [[bash c.sh < /dev/null]]. وبعدين خلّي السكربت يرفض يكمّل لو stdin مش ترمنال ([[test -t 0]]) إلا لو اتبعتله [[--yes]].`, done: R`قبل التصليح [[bash c.sh < /dev/null]] بيطبع Deleting: نهاية الـ input اتحسبت موافقة! بعد التصليح بيطبع رسالة ويخرج [[1]]، و [[bash c.sh --yes < /dev/null]] بيكمّل.`, sol: R`~~~bash c.sh (الجزء الجديد قبل السؤال)
YES=0
[[ $__{1:-} == --yes ]] && YES=1
if (( ! YES )) && [[ ! -t 0 ]]; then
  echo "stdin is not a terminal: refusing to guess, use --yes" >&2
  exit 1
fi

if (( YES )) || confirm "Delete old logs?"; then
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ أول سطر بالنسخة القديمة، والباقي بعد التصليح، وآخر أمر في ترمنال حقيقي)
$ bash c.sh < /dev/null
Deleting...
$ bash c.sh < /dev/null; echo "exit=$?"
stdin is not a terminal: refusing to guess, use --yes
exit=1
$ bash c.sh --yes < /dev/null; echo "exit=$?"
Deleting...
exit=0
$ bash c.sh
Delete old logs? [Y/n] n
Cancelled
~~~

**ليه كده:**
- **قبل التصليح:** [[< /dev/null]] معناه إن مفيش input. [[read]] رجّع فشل و [[answer]] فاضي، والفاضي في النسخة دي معناه «أيوه»، فاتطبع Deleting من غير ما حد يرد. ده بالظبط اللي بيحصل في cron.
- **[[test -t 0]]:** بيسأل «الـ fd 0 (stdin) ترمنال؟». مع [[< /dev/null]] أو pipe الإجابة لأ، فالسكربت بيرفض ويخرج 1.
- **[[--yes]]:** الطريقة الصريحة للتشغيل من غير أسئلة. اللي بيحطها في cron عارف هو بيعمل إيه.
- في الترمنال الحقيقي السؤال لسه بيظهر و n بتلغي.

**الغلطة الشائعة:** تفحص [[-t 1]] (stdout) بدل [[-t 0]]. السؤال عن مين بيرد، والرد جاي من stdin. ده من man bash (test -t fd)، متجرّبش هنا.` },
            { lvl: 'تحدي', t: R`[[pick.sh]]: [[select f in *.log]] (مع nullglob)، واللي يختاره يطبع آخر ٥ سطور منه، ولو مفيش لوجات يقول كده ويخرج 0، ولو الـ input خلص من غير اختيار يخرج 1.`, done: R`[[printf '9\n2\n' | bash pick.sh]] بيطبع رسالة Invalid مرة، وبعدين آخر ٥ سطور من تاني لوج. و [[bash pick.sh < /dev/null; echo $?]] بيطبع [[1]]: select خلص و [[$f]] فاضي.`, sol: R`~~~bash pick.sh
#!/usr/bin/env bash
# pick.sh: choose a *.log here from a menu and see its last 5 lines
shopt -s nullglob
logs=(*.log)
if [[ $__{#logs[@]} -eq 0 ]]; then
  echo "no .log files here"
  exit 0
fi
PS3="Which log? "
select f in "$__{logs[@]}"; do
  if [[ -n $f ]]; then
    tail -n 5 -- "$f"
    exit 0
  fi
  echo "Invalid choice: $REPLY" >&2
done
echo "no choice made" >&2
exit 1
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ فولدر فاضي في الأول، وبعدين app.log و web.log كل واحد فيه 20 سطر، وآخر أمر في ترمنال حقيقي)
$ bash pick.sh; echo "exit=$?"
no .log files here
exit=0
$ printf '9\n2\n' | bash pick.sh
1) app.log
2) web.log
Which log? Invalid choice: 9
Which log? web line 16
web line 17
web line 18
web line 19
web line 20
$ bash pick.sh < /dev/null; echo "exit=$?"
1) app.log
2) web.log
Which log? 
no choice made
exit=1
$ bash pick.sh
1) app.log
2) web.log
Which log? 1
app line 16
app line 17
app line 18
app line 19
app line 20
~~~

**ليه كده:**
- **[[shopt -s nullglob]]:** لو مفيش [[*.log]]، الـ glob بيتفك لولا حاجة، فالـ array فاضي ([[$__{#logs[@]}]] = 0) ونقول كده ونخرج 0.
- **[[select f in "$__{logs[@]}"]]:** بيرقّم الأسامي ويسأل بـ [[PS3]]. رقم غلط بيخلّي [[f]] فاضي و [[REPLY]] فيه اللي اتكتب، فطبعنا Invalid ورجعنا للسؤال.
- **[[tail -n 5 -- "$f"]]:** آخر ٥ سطور، و [[--]] عشان ملف اسمه بيبدأ بشرطة ميتقريش option.
- **لما الـ input يخلص:** select بيخرج من اللوب لوحده. الكود اللي بعد [[done]] مبيتنفّذش غير في الحالة دي (لأن الاختيار الصح بيعمل [[exit 0]])، فخرجنا 1.

**الغلطة الشائعة:** تنسى [[nullglob]]. في فولدر مفيهوش لوجات، [[*.log]] بيفضل زي ما هو كلمة، فالـ array فيه عنصر واحد والقايمة بتعرض [[*.log]] كأنه ملف:

~~~text اتشغّل فعلًا (فولدر فيه pick.sh بس، النسخة من غير nullglob)
$ ls; bash pick.sh < /dev/null; echo "exit=$?"
pick.sh
1) *.log
Which log? 
no choice made
exit=1
~~~` },
          ],
          flag: "script",
          mac: ["both", "[[select]] و [[read -p]] شغالين في bash 3.2 بتاع الماك."],
          deep: {
            why: "فيه لحظات في السكربت محتاج فيها إنسان: تأكيد قبل مسح، أو اختيار بيئة قبل deploy. والسؤال بيحميك من نفسك: سكربت بيقول «هتمسح ٣٤٠ ملف، متأكد؟» بيديك فرصة تشوف الرقم الغريب قبل ما يحصل.",
            how: R`[[confirm]] بترجع exit code مش نص: [[return 0]] يعني أيوه و [[return 1]] لأ، فتستخدمها مباشرة في [[if confirm "..."]] (درس function). و [[local]] بيخلي answer جوه الفانكشن بس. والـ case بنمط [[ [yY] ]] (حرف من الاتنين) ونمط [[ [yY][eE][sS] ]] بيقبل y و Y و yes و YES و Yes.

[[select name in list; do ... done]] لوب: بيطبع القايمة (على stderr)، ويقرا سطر، ولو الرقم في القايمة يحط العنصر في name، ولو لأ يسيبه فاضي. و [[$REPLY]] دايمًا فيه اللي اتكتب بالظبط. ومن غير [[break]] هيفضل يسأل تاني، ولو اليوزر داس Ctrl+D (نهاية الإدخال) اللوب بيخلص لوحده.

ولو المدخل جاي من pipe مش من ترمنال، [[read -p]] مش بيطبع السؤال أصلًا. وتقدر تعرف السكربت شغال قدام إنسان ولا لأ بـ [[-t 0]] جوه الشرط: صح لو الـ stdin ترمنال.`,
            when: "قبل أي حاجة مالهاش رجوع (مسح، deploy على الإنتاج، migration)، وفي سكربتات أدوات بتشغّلها بإيدك وفيها كذا اختيار.",
            mistakes: R`افتراضي «أيوه» على حاجة خطيرة، فـ Enter بالغلط يمسح؛ خلي الافتراضي لأ. وسؤال في سكربت هيتشغّل من cron، فيعلّق مستني رد. ونسيان [[break]] في select، فالقايمة تفضل تتطبع. والمقارنة بـ [[$REPLY]] بدل المتغير، فتتعامل مع رقم بدل الاسم.`
          },
          teach: R`## الفكرة

جزئين: فانكشن [[confirm]] بتسأل سؤال أيوه/لأ وترجع نجح أو فشل، و [[select]] بيعرض قايمة مترقمة ويستنى رقم. الاتنين محتاجين حد بيكتب. اتجرب في container أوبونتو 24.04 (bash 5.2) كيوزر عادي، والإجابات اتبعتت من خلال [[script]] (برنامج بيعمل ترمنال وهمي)، عشان السكربت يحس إنه قدام إنسان.

---

## ١. [[confirm]]

~~~bash
confirm() {
  local answer
  read -r -p "$1 [y/N] " answer
  case "$answer" in
    [yY]|[yY][eE][sS]) return 0 ;;
    *) return 1 ;;
  esac
}
~~~

### [[local answer]]

متغير جوه الفانكشن بس (درس function).

### [[read -r -p "$1 [y/N] " answer]]

| الحتة | معناها |
|---|---|
| [[read]] | استنى سطر من الكيبورد |
| [[-r]] | الـ backslash زي ما هو |
| [[-p "..."]] | prompt: اطبع ده الأول على نفس السطر |
| [[$1]] | السؤال اللي اتبعت للفانكشن |
| [[[y/N] ]] | اتفاق: الحرف الكابيتال هو اللي بيحصل لو داس Enter |
| [[answer]] | المتغير اللي الإجابة هتتحط فيه |

### الـ [[case]]

- [[[yY] ]]: حرف واحد، y أو Y. الأقواس المربعة في الـ patterns = «حرف من دول».
- [[[yY][eE][sS] ]]: ٣ حروف، كل واحد بأي حجم.
- [[|]] = «أو».
- [[*)]]: أي حاجة تانية، حتى Enter فاضي.

جربنا كذا إجابة:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ confirm-test.sh = نفس الفانكشن، وكل إجابة متبعتة لها بـ printf في pipe)
$ bash confirm-test.sh
[y] -> 0
[Y] -> 0
[yes] -> 0
[Yes] -> 0
[YES] -> 0
[yeah] -> 1
[n] -> 1
[] -> 1
~~~

[[yeah]] اترفضت: النمط لازم يطابق الكلمة كلها.

### [[return 0]] و [[return 1]]

الفانكشن مش بتطبع حاجة، بترجع exit code بس. فـ [[if confirm "..."]] بيقرا الـ exit code مباشرة: 0 يدخل في [[then]]، و 1 في [[else]].

---

## ٢. النداء

~~~bash
if confirm "Delete old logs?"; then
  echo "Deleting..."
else
  echo "Cancelled"
fi
~~~

---

## ٣. [[select]]

~~~bash
PS3="Pick an environment: "
select env in dev staging prod quit; do
  case "$env" in
    dev|staging|prod) echo "Deploying to $env"; break ;;
    quit) exit 0 ;;
    *) echo "Invalid choice: $REPLY" ;;
  esac
done
~~~

- [[PS3]]: متغير خاص، هو الرسالة اللي select بيطبعها قبل ما يستنى. (PS = prompt string، و PS1 هو بتاع الترمنال نفسه.)
- [[select env in ...]]: بنفس شكل [[for]]. بيطبع الاختيارات بأرقام، ويقرا رقم، ويحط **الكلمة** في [[env]].
- [[$REPLY]]: اللي اليوزر كتبه بالظبط.
- لو الرقم مش في القايمة، [[env]] بيبقى فاضي فيقع في [[*)]].
- [[select]] لوب: بيسأل تاني لحد [[break]] (اخرج من اللوب) أو [[exit]] (اخرج من السكربت).

---

## ٤. التشغيل

### المرة الأولى: yes، وبعدين 9، وبعدين 2

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ script -qec مع tr -d '\r'، والإدخال متبعت سطر سطر)
$ { sleep 0.5; printf 'yes\n'; sleep 0.5; printf '9\n'; sleep 0.5; printf '2\n'; sleep 1; } | script -qec 'bash menu.sh; echo "exit=$?"' /dev/null | tr -d '\r'
Delete old logs? [y/N] yes
Deleting...
1) dev
2) staging
3) prod
4) quit
Pick an environment: 9
Invalid choice: 9
Pick an environment: 2
Deploying to staging
exit=0
~~~

و exit 0. ٩ مش في القايمة فاتطبع اللي اتكتب وسأل تاني، و ٢ هي [[staging]] فـ [[break]].

### المرة التانية: Enter، وبعدين 4

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ script -qec مع tr -d '\r'، والإدخال متبعت سطر سطر)
$ { sleep 0.5; printf '\n'; sleep 0.5; printf '4\n'; sleep 1; } | script -qec 'bash menu.sh; echo "exit=$?"' /dev/null | tr -d '\r'
Delete old logs? [y/N] 
Cancelled
1) dev
2) staging
3) prod
4) quit
Pick an environment: 4
exit=0
~~~

Enter فاضي = لأ. و ٤ = [[quit]] فـ [[exit 0]].

### Ctrl+D في القايمة

بعد [[YES]] بعتنا Ctrl+D (الحرف [[\004]]، نهاية الإدخال):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ script -qec مع tr -d '\r')
$ { sleep 0.5; printf 'YES\n'; sleep 0.5; printf '\004'; sleep 1; } | script -qec 'bash menu.sh; echo "exit=$?"' /dev/null | tr -d '\r'
Delete old logs? [y/N] YES
Deleting...
1) dev
2) staging
3) prod
4) quit
Pick an environment: 
exit=1
~~~

select خلص من غير اختيار ونزل سطر، ومفيش حاجة بعده في السكربت، فالسكربت خلص بالـ exit code بتاع select: 1.

### من pipe

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ من غير script، والسطر التاني تجربة -t 0)
$ printf 'yes\n2\n' | bash menu.sh; echo "exit=$?"
Deleting...
1) dev
2) staging
3) prod
4) quit
Pick an environment: Deploying to staging
exit=0
$ echo | { [ -t 0 ] && echo 'stdin is a terminal' || echo 'stdin is not a terminal'; }
stdin is not a terminal
~~~

السؤال [[Delete old logs?]] مظهرش خالص: [[read -p]] مش بيطبع الـ prompt لما الـ stdin مش ترمنال. والقايمة و [[PS3]] اتطبعوا لأن select بيكتبهم على stderr دايمًا. و [[Deploying to staging]] لزقت في سطر [[PS3]]: الـ prompt مفيهوش newline، والـ 2 اللي اتقرت مبتتعرضش لأن مفيش ترمنال بيعرض اللي بيتكتب. والسكربت يقدر يعرف هو في pipe ولا لأ بـ [[-t 0]] جوه الشرط، وفي السطر التاني رجع لأ.

---

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[read -r -p "سؤال " var]] | اسأل واستنى سطر |
| [[[yY] ]] أو [[[yY][eE][sS] ]] | y أو yes بأي حجم حروف |
| [[return 0/1]] | أيوه/لأ للـ if |
| [[PS3]] | الرسالة اللي select بيطبعها قبل ما يستنى الرقم |
| [[select x in a b c]] | قايمة مترقمة، الكلمة في [[x]] والمكتوب في [[$REPLY]] |
| [[break]] | اخرج من القايمة |

والاتنين شغالين في bash 3.2 بتاع الماك (من الـ bash man page، مش متجرّب هنا).`,
          lines: [
            "فانكشن بتسأل اليوزر سؤال أيوه/لأ، والسؤال نفسه بيتبعتلها في [[$1]]. بترجع نجاح أو فشل، فتتحط على طول جوه [[if]].",
            "عرّف [[answer]] كمتغير محلي جوه الفانكشن بس، عشان لو فيه متغير بنفس الاسم في السكربت ميتمسحش.",
            "[[-p]] بيطبع السؤال وجنبه [y/N] قبل ما يستنى، و [[-r]] بيسيب الـ backslash زي ما هو، والإجابة تتحط في [[answer]]. والـ N الكبيرة عُرف معناه إن الإجابة الافتراضية «لأ» لو داس Enter بس.",
            "قارن الإجابة بالأنماط اللي تحت بالترتيب، وأول نمط يطابق أمره بيتنفذ.",
            "النمط [yY] بين أقواس مربعة معناه «حرف واحد من دول»، و [[|]] معناها «أو»، فالنمط بيطابق [[y]] و [[Y]] و [[yes]] و [[YES]] و [[Yes]]. لو طابق: [[return 0]] يعني نجاح، و [[if]] هيعتبرها «أيوه».",
            "أي إجابة تانية، حتى Enter فاضي أو [[n]] أو كلام غلط: [[return 1]] يعني فشل = «لأ». كده الحالة الآمنة هي الافتراضية، ومفيش حاجة تتمسح بالغلط.",
            "قفلة الـ [[case]] بتاعة الإجابة. عمليًا التنفيذ مبيوصلش لهنا، لأن كل حالة فيها [[return]] بتطلع من الفانكشن على طول.",
            "قفلة فانكشن [[confirm]]، وقيمة رجوعها هي اللي [[return]] رجّعها.",
            "نادي [[confirm]] بالسؤال، و [[if]] بيشوف قيمة رجوعها مش نص: [[0]] يبقى الشرط صح ونكمّل للـ [[then]]، وأي حاجة تانية تروح للـ [[else]].",
            "ده الفرع اللي بيتنفذ لما اليوزر يوافق. هنا تحط الأمر الخطير الحقيقي، زي [[find logs -mtime +30 -delete]]، والسؤال قبله بيحميك من إنه يتنفذ بالغلط.",
            "[[else]]: اليوزر رفض أو داس Enter بس.",
            "قول لليوزر إن مفيش حاجة اتعملت، عشان ميفتكرش إن السكربت اتعطل أو عمل الحاجة من غير ما يقول.",
            "قفلة الـ [[if]]، والسكربت يكمّل للقايمة سواء اليوزر وافق أو رفض.",
            "[[PS3]] متغير خاص بـ [[select]]: النص اللي بيظهر قبل ما اليوزر يكتب رقم الاختيار. لو مغيرتهوش بيظهر [[#?]] بس، واليوزر مش هيفهم مطلوب منه إيه.",
            "[[select]] بيطبع الكلمات دي كقايمة مترقمة ([[1) dev]] و [[2) staging]] ...) ويستنى رقم، والكلمة اللي رقمها اتكتب تتحط في [[env]]، وبعدين ينفذ اللي بين [[do]] و [[done]]. وبيفضل يسأل تاني لحد ما [[break]] أو [[exit]] يوقفه.",
            "قارن الكلمة اللي اتختارت. لو اليوزر كتب رقم مش في القايمة، [[env]] بتبقى فاضية، ودي حالة لازم نتعامل معاها تحت.",
            "لو اختار بيئة حقيقية: اطبع [[Deploying to staging]] مثلًا، و [[break]] تخرج من [[select]] عشان القايمة متتعرضش تاني. من غير [[break]] هيرجع يسألك بعد كل اختيار.",
            "لو اختار quit: اقفل السكربت كله بـ [[0]]، لأن اليوزر قرر يمشي ودي مش غلطة.",
            "رقم مش في القايمة (زي 9) أو كلام: [[env]] فاضية، فاطبع اللي اتكتب فعلًا من [[$REPLY]] ([[select]] بيحط فيه الكتابة زي ما هي)، واللوب يسأل تاني. ولو داس Enter بس، [[select]] بيعيد طباعة القايمة.",
            "قفلة الـ [[case]] بتاعة الاختيار، وبعدها [[select]] يرجع يسأل لو مفيش [[break]].",
            "قفلة [[select]]: اللوب بيخلص بـ [[break]] أو [[exit]]، أو لو اليوزر داس Ctrl+D."
          ],
          sol: R`[[Delete old logs? [y/N] yes]] وبعدها [[Deleting...]]، وبعدين القايمة [[1) dev]] و [[2) staging]] و [[3) prod]] و [[4) quit]] وتحتها [[Pick an environment:]]. بـ 9: [[Invalid choice: 9]] والسؤال يتكرر، وبـ 2: [[Deploying to staging]] والسكربت يخلص. والمرة التانية Enter بس: [[Cancelled]].

لو دوست Ctrl+D وانت في القايمة، select بيخلص من غير اختيار والسكربت يكمّل بعده. ولو بعت الإجابات من pipe ([[printf 'yes\n2\n' | bash menu.sh]])، السؤال نفسه مش هيظهر لأن [[read -p]] مش بيطبعه لما المدخل مش ترمنال، بس الإجابات بتتقري عادي.`,
          ref: [
            { t: R`bash(1): select و PS3 و REPLY`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`bash(1): read -p (السؤال بيظهر بس لو الـ input من ترمنال)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: test (-t)`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/test.html" },
          ],
          pre: [
            "bash/read",
            "bash/case",
            "bash/function",
          ],
        },
        {
          cmd: "log() والألوان",
          title: "رسايل info و warn و error ملوّنة",
          desc: R`سكربت محترم بيقولك هو بيعمل إيه، وبيفرق بين المعلومة والتحذير والخطأ. أسهل طريقة ٣ فانكشنز صغيرين: [[info]] و [[warn]] و [[die]]، كل واحدة بتطبع بادئة بلون، و [[die]] كمان بتقفل السكربت بـ [[exit 1]].

الألوان أكواد خاصة الترمنال بيفهمها: [[$'\e[31m']] أحمر، و [[32m]] أخضر، و [[33m]] أصفر، و [[$'\e[0m']] يرجّع اللون العادي. والكتابة [[$'...']] بتخلي bash يحوّل [[\e]] لحرف Escape الحقيقي. والرسايل كلها بتروح لـ stderr بـ [[>&2]]، عشان ناتج السكربت الحقيقي (لو حد عمله pipe) ميتلخبطش بيها، وبتتطبع بـ printf (درس printf) عشان أي [[%]] في الرسالة متبوّظهاش.

الألوان بتتفعّل بس لو stderr ترمنال ([[-t 2]] جوه الشرط) ومفيش متغير [[NO_COLOR]]. لو الرسايل رايحة لملف لوج أو CI، الأكواد هتبان رموز غريبة قبل كل سطر، فبنسيب متغيرات الألوان فاضية.`,
          example: R`#!/usr/bin/env bash
RED="" GREEN="" YELLOW="" RESET=""
if [[ -t 2 && -z "$__{NO_COLOR:-}" ]]; then
  RED=$'\e[31m' GREEN=$'\e[32m' YELLOW=$'\e[33m' RESET=$'\e[0m'
fi
info() { printf '%s[INFO]%s %s\n' "$GREEN" "$RESET" "$*" >&2; }
warn() { printf '%s[WARN]%s %s\n' "$YELLOW" "$RESET" "$*" >&2; }
die()  { printf '%s[ERROR]%s %s\n' "$RED" "$RESET" "$*" >&2; exit 1; }

info "Starting backup"
warn "Disk is 85% full"
[[ -d /var/www ]] || die "/var/www not found"
info "Found /var/www"`,
          try: R`احفظه باسم colors.sh وشغّله في الترمنال وشوف الألوان، وبعدين [[bash colors.sh 2> out.txt]] و [[cat -v out.txt]]، وبعدين [[NO_COLOR=1 bash colors.sh]].`,
          practice: [
            { lvl: 'سريع', t: R`ضيف [[debug()]] بنفس الشكل، بتطبع بس لو [[DEBUG=1]].`, done: R`[[DEBUG=1 bash colors.sh]] فيه سطور DEBUG، و [[bash colors.sh 2>&1 | grep -c DEBUG]] بيطبع [[0]].`, sol: R`~~~bash colors.sh
#!/usr/bin/env bash
RED="" GREEN="" YELLOW="" BLUE="" RESET=""
if [[ -t 2 && -z "$__{NO_COLOR:-}" ]]; then
  RED=$'\e[31m' GREEN=$'\e[32m' YELLOW=$'\e[33m' BLUE=$'\e[34m' RESET=$'\e[0m'
fi
info()  { printf '%s[INFO]%s %s\n'  "$GREEN"  "$RESET" "$*" >&2; }
warn()  { printf '%s[WARN]%s %s\n'  "$YELLOW" "$RESET" "$*" >&2; }
debug() { [[ $__{DEBUG:-0} == 1 ]] || return 0; printf '%s[DEBUG]%s %s\n' "$BLUE" "$RESET" "$*" >&2; }
die()   { printf '%s[ERROR]%s %s\n' "$RED"    "$RESET" "$*" >&2; exit 1; }

info "Starting backup"
debug "source=/var/www dest=/backup"
warn "Disk is 85% full"
[[ -d /var/www ]] || die "/var/www not found"
info "Found /var/www"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ آخر أمر في ترمنال حقيقي، و ^[ هو حرف ESC)
$ DEBUG=1 bash colors.sh
[INFO] Starting backup
[DEBUG] source=/var/www dest=/backup
[WARN] Disk is 85% full
[ERROR] /var/www not found
$ bash colors.sh 2>&1 | grep -c DEBUG
0
$ DEBUG=1 bash colors.sh
^[[32m[INFO]^[[0m Starting backup
^[[34m[DEBUG]^[[0m source=/var/www dest=/backup
^[[33m[WARN]^[[0m Disk is 85% full
^[[31m[ERROR]^[[0m /var/www not found
~~~

**ليه كده:** [[debug]] زي info بالظبط بلون تاني (أزرق [[\e[34m]])، بس أول سطر فيها بيرجع من غير ما يطبع لو [[$__{DEBUG:-0}]] مش 1. و [[:-0]] عشان المتغير لو مش معرّف ميعملش مشكلة مع [[set -u]]. في أول تشغيلة الـ stderr مش ترمنال، فمفيش ألوان. في الترمنال الحقيقي ظهرت أكواد الألوان. و [[grep -c DEBUG]] بيطبع 0 من غير DEBUG.

**الغلطة الشائعة:** تكتبها في سطر واحد بـ [[&&]]: الشرط بيفشل لما DEBUG مش 1، والفانكشن بترجّع آخر exit code = 1. سكربت آخر سطر فيه debug بيخرج 1، ومع [[set -e]] السكربت بيقف عند أول debug:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ bash -c 'debug() { [[ $__{DEBUG:-0} == 1 ]] && echo "[DEBUG] $*"; }; debug hi; echo "exit=$?"'
exit=1
$ bash -ec 'debug() { [[ $__{DEBUG:-0} == 1 ]] && echo "[DEBUG] $*"; }; debug hi; echo "after debug"'; echo "exit=$?"
exit=1
$ bash -ec 'debug() { [[ $__{DEBUG:-0} == 1 ]] || return 0; echo "[DEBUG] $*"; }; debug hi; echo "after debug"'; echo "exit=$?"
after debug
exit=0
~~~` },
            { lvl: 'تطبيق', t: R`خلّي [[info]] و [[warn]] يكتبوا كمان في [[app.log]] سطر بالتاريخ والوقت، من غير ألوان.`, done: R`الترمنال ملوّن، و [[cat -v app.log]] مفيهوش أي escape code (اللي cat -v بيبينه كـ ^[ وبعده رقم)، وكل سطر فيه [[date '+%F %T']].`, sol: R`~~~bash colors.sh
#!/usr/bin/env bash
RED="" GREEN="" YELLOW="" RESET=""
if [[ -t 2 && -z "$__{NO_COLOR:-}" ]]; then
  RED=$'\e[31m' GREEN=$'\e[32m' YELLOW=$'\e[33m' RESET=$'\e[0m'
fi
LOG_FILE=app.log
to_file() { printf '%s [%s] %s\n' "$(date '+%F %T')" "$1" "$2" >> "$LOG_FILE"; }
info() { printf '%s[INFO]%s %s\n' "$GREEN" "$RESET" "$*" >&2; to_file INFO "$*"; }
warn() { printf '%s[WARN]%s %s\n' "$YELLOW" "$RESET" "$*" >&2; to_file WARN "$*"; }
die()  { printf '%s[ERROR]%s %s\n' "$RED" "$RESET" "$*" >&2; exit 1; }

info "Starting backup"
warn "Disk is 85% full"
[[ -d /var/www ]] || die "/var/www not found"
info "Found /var/www"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ أول أمر في ترمنال حقيقي)
$ bash colors.sh
^[[32m[INFO]^[[0m Starting backup
^[[33m[WARN]^[[0m Disk is 85% full
^[[31m[ERROR]^[[0m /var/www not found
$ cat -v app.log
2026-12-23 22:29:32 [INFO] Starting backup
2026-12-23 22:29:32 [WARN] Disk is 85% full
~~~

**ليه كده:** [[to_file]] بتكتب في الملف بـ [[printf]] منفصلة، من غير متغيرات الألوان خالص، فالملف نضيف مهما كان الترمنال. [[date '+%F %T']] بيطلع [[2026-12-23 22:27:48]] (تاريخ ووقت). و [[>>]] بيزوّد على الملف ومبيمسحوش. die مبتكتبش في الملف هنا، فسطر ERROR في الترمنال بس.

**الغلطة الشائعة:** تعمل [[>> app.log]] على نفس سطر printf الملوّن. الألوان بتتكتب في الملف كـ escape codes، و grep على «[INFO] saved» بيرجع 0 لأن الكلمة مفصولة بالكود:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ bash bad-log.sh; cat -v colored.log; grep -c "\[INFO\] saved" colored.log
^[[32m[INFO]^[[0m saved
0
~~~` },
            { lvl: 'تحدي', t: R`[[LOG_LEVEL]]: [[LOG_LEVEL=warn]] يخفي info، و [[LOG_LEVEL=error]] يخفي warn كمان، والافتراضي info. والـ die تطلع دايمًا.`, done: R`[[LOG_LEVEL=warn bash colors.sh 2>&1 | grep -c INFO]] بيطبع [[0]] وسطر WARN لسه موجود. و die لسه بتخرج بـ 1 لو [[/var/www]] مش موجود. و [[bash colors.sh 2>/dev/null]] مبيطبعش ولا رسالة، لأنهم كلهم على stderr.`, sol: R`~~~bash colors.sh
#!/usr/bin/env bash
RED="" GREEN="" YELLOW="" RESET=""
if [[ -t 2 && -z "$__{NO_COLOR:-}" ]]; then
  RED=$'\e[31m' GREEN=$'\e[32m' YELLOW=$'\e[33m' RESET=$'\e[0m'
fi
LOG_LEVEL=$__{LOG_LEVEL:-info}
case $LOG_LEVEL in
  info)  LEVEL=1 ;;
  warn)  LEVEL=2 ;;
  error) LEVEL=3 ;;
  *) echo "LOG_LEVEL must be info, warn or error" >&2; exit 2 ;;
esac
info() { (( LEVEL <= 1 )) || return 0;  printf '%s[INFO]%s %s\n' "$GREEN" "$RESET" "$*" >&2; }
warn() { (( LEVEL <= 2 )) || return 0;  printf '%s[WARN]%s %s\n' "$YELLOW" "$RESET" "$*" >&2; }
die()  { printf '%s[ERROR]%s %s\n' "$RED" "$RESET" "$*" >&2; exit 1; }

info "Starting backup"
warn "Disk is 85% full"
[[ -d /var/www ]] || die "/var/www not found"
info "Found /var/www"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، مفيش /var/www)
$ LOG_LEVEL=warn bash colors.sh 2>&1 | grep -c INFO
0
$ LOG_LEVEL=warn bash colors.sh; echo "exit=$?"
[WARN] Disk is 85% full
[ERROR] /var/www not found
exit=1
$ LOG_LEVEL=error bash colors.sh; echo "exit=$?"
[ERROR] /var/www not found
exit=1
$ bash colors.sh 2>/dev/null; echo "exit=$?"
exit=1
$ LOG_LEVEL=loud bash colors.sh; echo "exit=$?"
LOG_LEVEL must be info, warn or error
exit=2
~~~

**ليه كده:**
- **المستويات أرقام:** [[case]] بيحوّل الاسم لرقم مرة واحدة في الأول (info=1 و warn=2 و error=3)، وكل فانكشن بتقارن بـ [[(( LEVEL <= N ))]]. مقارنة الأرقام أسهل من مقارنة الكلام.
- **die من غير شرط:** بتطبع وتخرج 1 مهما كان المستوى.
- **[[2>/dev/null]]:** كل الرسايل على stderr، فلما رميناه مفضلش غير exit code.
- **[[LOG_LEVEL=loud]]:** قيمة غلط بتخرج 2 في الأول بدل ما تتجاهل في صمت.

**الغلطة الشائعة:** تكتب الشرط بـ [[&&]] بدل [[|| return 0]]، فـ info المخفية ترجّع 1، ودي نفس مشكلة debug اللي اتشغلت في أول تمرين في الدرس ده.` },
          ],
          flag: "script",
          mac: ["both", R`[[$'\e[31m']] والفانكشنز شغالين في bash 3.2 وفي ترمنال الماك.`],
          deep: {
            why: "سكربت طويل بيطبع ٥٠ سطر، وفي النص تحذير مهم ضايع وسطهم. الألوان والبادئات بتخلي عينك تقع على الأحمر والأصفر على طول. وفانكشن [[die]] بتخلي كل حالة فشل سطر واحد واضح: الشرط، و [[|| die]] ورسالة.",
            how: R`[[printf '%s[INFO]%s %s\n']]: أول [[%s]] بيتملي بكود اللون، والتاني بكود الـ reset، والتالت بالرسالة. و [[$*]] كل الـ arguments اللي اتبعتت للفانكشن كنص واحد.

[[RED="" GREEN="" ...]] في سطر واحد بيعرّف كذا متغير فاضي. وجوه الـ if، لو الشروط اتحققت، بيتملوا بالأكواد. فلو مفيش ترمنال، printf بيحط نص فاضي مكان اللون والرسالة تطلع نضيفة.

[[-t 2]] معناها «قناة 2 (stderr) متوصلة بترمنال؟». و [[-z "$__{NO_COLOR:-}"]] «المتغير ده فاضي أو مش موجود؟»، و [[:-]] عشان السكربت ميقعش لو فيه [[set -u]]. و NO_COLOR اتفاق عام بين أدوات كتير: لو موجود الألوان تتقفل.

[[die]] فيها [[exit 1]] جوه فانكشن، ودي بتقفل السكربت كله، وده المقصود: كل شرط لازم يتحقق يبقى سطر واحد، الشرط وبعده [[|| die]] والرسالة.

والأحسن تحط الفانكشنز دي في ملف مكتبة وكل سكربتاتك تعمله source (درس [[source lib.sh]]).`,
            when: "أي سكربت فيه أكتر من خطوة أو هيشغّله حد غيرك. واستخدم [[die]] مع كل شرط لازم يتحقق: ملف موجود، برنامج متسطب، متغير مش فاضي.",
            mistakes: R`كود لون من غير reset في الآخر، فالترمنال كله يفضل أحمر بعد السكربت (اكتب [[reset]] لو حصل). وألوان دايمًا حتى لما الناتج رايح لملف، فاللوج يتملي رموز. والرسايل على stdout، فتدخل في ناتج السكربت. و [[echo -e "\e[31m..."]] بدل printf، وده بيختلف من شيل لشيل.`
          },
          teach: R`## الفكرة

السكربت بيعرّف ٣ فانكشنز للرسايل: [[info]] أخضر، و [[warn]] أصفر، و [[die]] أحمر وبتقفل السكربت. والألوان بتتفعل بس لو الرسايل رايحة لترمنال. اتجرب في container أوبونتو 24.04 جديد (bash 5.2) كـ root عشان نقدر نعمل [[/var/www]]، والترمنال اتعمل بـ [[script]]، والأكواد اتعرضت بـ [[cat -v]] عشان تبان كرموز.

---

## ١. أكواد الألوان

الترمنال بيفهم تسلسل خاص: حرف Escape، وبعده [[[]]، ورقم، و [[m]]:

| الكود | معناه |
|---|---|
| [[\e[31m]] | أحمر، بنستخدمه لرسايل الأخطاء في [[die]] |
| [[\e[32m]] | أخضر، بنستخدمه للرسايل العادية في [[info]] |
| [[\e[33m]] | أصفر، بنستخدمه للتحذيرات في [[warn]] |
| [[\e[0m]] | رجّع العادي (reset) |

### [[$'...']]

الكتابة دي بتخلي bash يحوّل [[\e]] لحرف Escape الحقيقي (رقمه 27، أو 033 بالـ octal):

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ printf '%s' $'\e[31m' | od -c
0000000 033   [   3   1   m
0000005
~~~

خمس بايتات: Escape و [[[31m]]. و [[cat -v]] بيعرض Escape على شكل [[^[]].

---

## ٢. المتغيرات فاضية، وبتتملي بشرط

~~~bash
RED="" GREEN="" YELLOW="" RESET=""
if [[ -t 2 && -z "$__{NO_COLOR:-}" ]]; then
  RED=$'\e[31m' GREEN=$'\e[32m' YELLOW=$'\e[33m' RESET=$'\e[0m'
fi
~~~

- السطر الأول: ٤ متغيرات فاضية في سطر واحد.
- [[-t 2]]: «القناة 2 (stderr) متوصلة بترمنال؟».
- [[&&]] جوه الشرط: و.
- [[-z]] (zero length): «فاضي؟». و [[$__{NO_COLOR:-}]] قيمة المتغير، ولو مش موجود نص فاضي من غير error مع [[set -u]].
- [[NO_COLOR]]: اتفاق بين أدوات كتير: لو المتغير موجود، متلوّنش.

لو الشرطين صح المتغيرات بتتملي بالأكواد، ولو لأ بتفضل فاضية.

---

## ٣. الفانكشنز

~~~bash
info() { printf '%s[INFO]%s %s\n' "$GREEN" "$RESET" "$*" >&2; }
~~~

القالب فيه ٣ خانات [[%s]] بالترتيب:

| الخانة | بتتملي بـ |
|---|---|
| الأولى | [["$GREEN"]]: كود الأخضر أو فاضي |
| بعدها [[[INFO]]] | نص ثابت بيتطبع زي ما هو، وبيقول نوع الرسالة |
| التانية | [["$RESET"]]: رجّع اللون |
| التالتة | [["$*"]]: الرسالة |

و [[>&2]] كله على stderr. و [[warn]] نفس الشكل بالأصفر، و [[die]] بالأحمر وبعدها [[exit 1]]، و [[exit]] جوه فانكشن بيقفل السكربت كله.

### ليه printf بالـ [[%s]] مش الرسالة نفسها؟

الرسالة فيها [[%]]. جربنا نحطها كقالب:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ msg="Disk is 85% full"; printf "$msg\n"; printf '%s\n' "$msg"
Disk is 85 0.000000ull
Disk is 85% full
~~~

في الأول printf قرا [[% f]] كأمر طباعة رقم. في التاني الرسالة قيمة، فاتطبعت زي ما هي.

---

## ٤. السطور اللي بتشتغل

~~~bash
info "Starting backup"
warn "Disk is 85% full"
[[ -d /var/www ]] || die "/var/www not found"
info "Found /var/www"
~~~

السطر التالت: [[-d]] فولدر موجود؟ ولو لأ ([[||]]) [[die]].

### في ترمنال، وأوبونتو مفيهوش [[/var/www]]

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root؛ script -qec عامل ترمنال، و tr -d '\r' و cat -v عشان الأكواد تبان)
$ ls -d /var/www; script -qec 'bash colors.sh; echo "exit=$?"' /dev/null < /dev/null | tr -d '\r' | cat -v
ls: cannot access '/var/www': No such file or directory
^[[32m[INFO]^[[0m Starting backup
^[[33m[WARN]^[[0m Disk is 85% full
^[[31m[ERROR]^[[0m /var/www not found
exit=1
$ mkdir /var/www; script -qec 'bash colors.sh; echo "exit=$?"' /dev/null < /dev/null | tr -d '\r' | cat -v
^[[32m[INFO]^[[0m Starting backup
^[[33m[WARN]^[[0m Disk is 85% full
^[[32m[INFO]^[[0m Found /var/www
exit=0
~~~

أول مرة exit 1 والسطر الأخير متنفذش. وبعد [[mkdir /var/www]] السطر التالت بقى [[INFO]] أخضر [[Found /var/www]] و exit 0. في الترمنال الحقيقي الأكواد مش بتبان، بتبان ألوان.

### لملف: [[bash colors.sh 2> out.txt]]

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root؛ بعد mkdir /var/www)
$ bash colors.sh 2> out.txt; echo "exit=$?"; cat -v out.txt
exit=0
[INFO] Starting backup
[WARN] Disk is 85% full
[INFO] Found /var/www
~~~

stderr بقى ملف مش ترمنال، فـ [[-t 2]] رجع لأ والمتغيرات فضلت فاضية: سطور نضيفة. ولما شلنا [[-t 2]] من الشرط وعملنا نفس الحكاية، الملف اتملى أكواد:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root؛ colors-always.sh = نفس السكربت من غير -t 2)
$ grep -n "if \[\[" colors-always.sh; bash colors-always.sh 2> out2.txt; cat -v out2.txt
3:if [[ -z "$__{NO_COLOR:-}" ]]; then
^[[32m[INFO]^[[0m Starting backup
^[[33m[WARN]^[[0m Disk is 85% full
^[[32m[INFO]^[[0m Found /var/www
~~~

### [[NO_COLOR=1 bash colors.sh]]

في ترمنال: نفس الرسايل من غير أي أكواد. [[NO_COLOR=1]] قبل الأمر بيحط المتغير للأمر ده بس.

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root؛ script -qec عامل ترمنال)
$ script -qec 'NO_COLOR=1 bash colors.sh' /dev/null < /dev/null | tr -d '\r' | cat -v
[INFO] Starting backup
[WARN] Disk is 85% full
[INFO] Found /var/www
~~~

### stdout فاضي

[[bash colors.sh 2>/dev/null]] مطبعش حاجة: كل الرسايل على stderr، فلو السكربت ليه ناتج حقيقي على stdout مش هيتلخبط بيها.

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ bash colors.sh 2>/dev/null; echo "exit=$?"
exit=0
~~~

---

## الخلاصة

| الحتة | ليه |
|---|---|
| [[$'\e[31m']] ... [[$'\e[0m']] | لون وبعده reset دايمًا |
| [[-t 2]] | لوّن بس لو stderr ترمنال |
| [[NO_COLOR]] | اليوزر يقفل الألوان |
| [[printf '%s...' "$*"]] | الرسالة قيمة، فـ [[%]] جواها آمنة |
| [[>&2]] | الرسايل بعيد عن الناتج |
| [[|| die "..."]] | شرط لازم يتحقق في سطر واحد |

والأكواد والفانكشنز شغالين بنفس الشكل في bash 3.2 وترمنال الماك (من الـ bash man page، مش متجرّب هنا).`,
          lines: [
            "عرّف الـ ٤ متغيرات فاضيين في سطر واحد (كذا تعريف ينفع يتكتبوا جنب بعض بمسافة). لو الألوان متشغّلتش، الرسايل هتتطبع بالمتغيرات الفاضية دي فتطلع نص عادي من غير أكواد غريبة.",
            "[[-t 2]] بيسأل «stderr (رقم 2) متوصّل بترمنال؟»، فلو الرسايل رايحة لملف أو pipe الألوان متتحطش وملف اللوج ميتملاش أكواد. و [[-z]] بيسأل «فاضي؟» على [[NO_COLOR]]، وده عُرف: اليوزر اللي مش عايز ألوان يعمل [[NO_COLOR=1]]. و [[:-]] عشان المتغير لو مش متعرّف ميوقعش السكربت لو فيه [[set -u]].",
            "[[$'...']] بتحوّل [[\\e]] لحرف ESC الحقيقي، وبعده كود زي [31m أمر للترمنال: [[31]] أحمر و [[32]] أخضر و [[33]] أصفر، و [[0]] بيرجّع اللون العادي. الترمنال بيفهم الأكواد دي ومبيطبعهاش.",
            "قفلة الـ [[if]]: من هنا ورايح المتغيرات يا فيها أكواد ألوان يا فاضية، والفانكشنز تحت مش محتاجة تعرف الفرق.",
            "[[printf]] بيملا الـ [[%s]] التلاتة بالترتيب: كود الأخضر، وبعد [INFO] كود الـ reset عشان الرسالة نفسها تطلع باللون العادي، وبعدين الرسالة ([[$*]]). و [[>&2]] بيبعتها لـ stderr عشان متختلطش بناتج السكربت الحقيقي.",
            "نفس فكرة [[info]] بالظبط بس بكود الأصفر وكلمة [WARN]، للحاجات اللي مش غلطة بس تستاهل انتباه، وبرضه على stderr.",
            "رسالة [ERROR] بالأحمر على stderr، وبعدين [[exit 1]] تقفل السكربت كله. [[exit]] جوه الفانكشن بتقفل السكربت مش الفانكشن بس، فـ [[die]] بتستخدمها لما مينفعش تكمّل.",
            "أول استخدام: يطبع [INFO] بالأخضر وبعده [[Starting backup]]، أو من غير لون لو stderr مش ترمنال. الرسايل العادية دي بتعرّف اليوزر السكربت واصل لفين.",
            "تحذير بالأصفر. الـ [[%]] في [[85%]] آمنة لأن الرسالة داخلة لـ [[printf]] كقيمة لـ [[%s]] مش كقالب؛ لو كانت في القالب نفسه printf كان هيفهم [[% f]] كأمر تنسيق ويطبع [[85 0.000000ull]].",
            "[[-d]] بيسأل الفولدر موجود؟ ولو مش موجود [[||]] تنادي [[die]] فتطبع الخطأ بالأحمر والسكربت يقف هنا. سطر واحد بيعمل «اتأكد أو اقف».",
            "السطر ده بيتنفذ بس لو الفولدر موجود، لأن [[die]] كانت هتقفل السكربت قبله. في container مفيهوش [[/var/www]] هتشوف [ERROR] ومش هتشوف السطر ده."
          ],
          sol: R`في الترمنال: [[[INFO] Starting backup]] بالأخضر و [[[WARN] Disk is 85% full]] بالأصفر، وعلى جهازك غالبًا [[[ERROR] /var/www not found]] بالأحمر والسكربت يقف بـ exit 1 من غير السطر الأخير. على سيرفر فيه /var/www هتلاقي [[[INFO] Found /var/www]] بدل الخطأ.

مع [[2> out.txt]]، [[cat -v out.txt]] بيوريك السطور نضيفة من غير أي أكواد، لأن stderr بقى ملف مش ترمنال. ولو شلت شرط [[-t 2]] وعملت نفس الحكاية، هتلاقي قبل [[[INFO]]] في الملف رمز [[^[]] وبعده [[ [32m]]، وبعدها [[^[]] و [[ [0m]]: ده كود اللون اللي [[cat -v]] بيعرضه. و [[NO_COLOR=1]] بيطلّع نفس الرسايل من غير ألوان حتى في الترمنال.`,
          ref: [
            { t: R`console_codes(4): ألوان ANSI (ESC [ ... m)`, url: "https://man7.org/linux/man-pages/man4/console_codes.4.html" },
            { t: R`NO_COLOR`, url: "https://no-color.org/" },
            { t: R`bash(1): ANSI-C Quoting`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
          ],
          pre: [
            "bash/printf",
            "bash/2>&1",
            "bash/function",
          ],
        }
      ]
    }
]);
