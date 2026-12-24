// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "اللوب والفانكشنز",
      l: 3,
      n: "",
      projects: [
        { lvl: 'صغير', t: R`عدّاد الامتدادات`, what: R`[[ext-count.sh DIR]]: [[find "$DIR" -type f -print0]] و [[while read -d '']] (درس ٤)، والامتداد بـ [[$__{f##*.}]]، والعد في [[declare -A]] (درس ٨)، والطباعة مترتبة من الأكتر.`, done: R`رقم [[js]] اللي طلع نفس [[find DIR -type f -name '*.js' | wc -l]]، وملف اسمه فيه مسافة اتعد صح، وملف من غير امتداد بيتعد تحت اسم واضح زي [[(none)]] مش باسم الملف كله.`, sol: R`~~~bash ext-count.sh
#!/usr/bin/env bash
# ext-count.sh DIR: how many files of each extension, most first
if [[ ! -d $__{1:-} ]]; then
  echo "Usage: ext-count.sh DIR" >&2
  exit 2
fi
declare -A n
while IFS= read -r -d '' f; do
  b=$__{f##*/}                                  # the name only: a dot in a folder name doesn't count
  if [[ $__{b#.} == *.* ]]; then ext=$__{b##*.}; else ext="(none)"; fi
  n[$ext]=$(( $__{n[$ext]:-0} + 1 ))
done < <(find "$1" -type f -print0)
for e in "$__{!n[@]}"; do
  printf '%6d %s\n' "$__{n[$e]}" "$e"
done | sort -rn
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ proj فيه 4 ملفات js منهم "my app/main file.js"، و Makefile و LICENSE و .git/config و docs/v1.2/notes)
$ bash ext-count.sh proj
     4 js
     4 (none)
     2 md
     1 css
$ find proj -type f -name '*.js' | wc -l
4
$ bash ext-count.sh; echo "exit=$?"
Usage: ext-count.sh DIR
exit=2
~~~

**هتشوف إيه:** [[js]] 4 زي find + wc بالظبط (ومنهم [[main file.js]] اللي في فولدر فيه مسافة)، و [[(none)]] 4: [[Makefile]] و [[LICENSE]] و [[config]] و [[notes]]، مترتبين من الأكتر. ومن غير فولدر: Usage و 2.

**كل جزء بيعمل إيه:**
- **[[find "$1" -type f -print0]] و [[read -r -d '']]:** كل اسم كامل مهما كان فيه (درس «find -print0 | while read»)، و [[< <(...)]] عشان الـ array يفضل في نفس الشيل.
- **[[b=$__{f##*/}]] الأول:** الامتداد من اسم الملف بس.
- **[[$__{b#.} == *.*]]:** فيه نقطة بعد ما نشيل نقطة البداية؟ يبقى فيه امتداد. [[.gitignore]] كده مالوش امتداد.
- **[[n[$ext]=$(( $__{n[$ext]:-0} + 1 ))]]:** العدّ في [[declare -A]].
- **[[printf '%6d %s\n' ... | sort -rn]]:** العدد الأول بعرض ثابت، و sort يرتب بالرقم من الأكبر.

**الغلطة الشائعة:** تاخد الامتداد من المسار الكامل. فولدر فيه نقطة ([[v1.2]]) يخلّي ملف من غير امتداد يتعد تحت امتداد غريب:

~~~text اتشغّل فعلًا (ترمنال bash)
$ f="proj/docs/v1.2/notes"; echo "$__{f##*.}"
2/notes
$ b=$__{f##*/}; echo "$b"
notes
~~~` },
        { lvl: 'صغير', t: R`مكتبة log و die`, what: R`[[~/bin/lib/common.sh]] فيه [[log]] و [[warn]] و [[die]] و [[need]] (دروس ٥ و ٦)، وسكربتين بيعملوله source بـ [[SCRIPT_DIR]]، والمكتبة بترفض تتشغّل لوحدها.`, done: R`[[cd /tmp && ~/bin/a.sh]] شغال، و [[bash ~/bin/lib/common.sh; echo $?]] بيطبع رسالة و 1، و [[need nosuchtool]] جوه السكربت بيوقفه برسالة [[missing: nosuchtool]].`, sol: R`~~~bash ~/bin/lib/common.sh
# lib/common.sh: shared helpers. Use it with:  source "$SCRIPT_DIR/lib/common.sh"
if [[ $__{BASH_SOURCE[0]} == "$0" ]]; then
  echo "source me, don't run me: source $__{BASH_SOURCE[0]}" >&2
  exit 1
fi
[[ -n $__{_COMMON_LOADED:-} ]] && return 0
_COMMON_LOADED=1
echo "common.sh loaded" >&2

log()  { printf '[%s] %s\n' "$(date +%T)" "$*" >&2; }
warn() { log "WARN: $*"; }
die()  { log "ERROR: $*"; exit 1; }
need() { command -v "$1" > /dev/null || die "missing: $1"; }
~~~

~~~bash ~/bin/a.sh
#!/usr/bin/env bash
SCRIPT_DIR="$(cd "$(dirname "$__{BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/lib/common.sh"
log "a.sh: working in $PWD"
warn "disk at 91%"
~~~

~~~bash ~/bin/b.sh
#!/usr/bin/env bash
SCRIPT_DIR="$(cd "$(dirname "$__{BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/lib/common.sh"
need tar
need nosuchtool
log "b.sh: never printed"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، السكربتين بـ chmod +x)
$ cd /tmp && ~/bin/a.sh; echo "exit=$?"
common.sh loaded
[22:12:05] a.sh: working in /tmp
[22:12:05] WARN: disk at 91%
exit=0
$ bash ~/bin/lib/common.sh; echo "exit=$?"
source me, don't run me: source /home/ali/bin/lib/common.sh
exit=1
$ ~/bin/b.sh; echo "exit=$?"
common.sh loaded
[22:12:05] ERROR: missing: nosuchtool
exit=1
~~~

**هتشوف إيه:** [[a.sh]] من [[/tmp]] لقى المكتبة وطبع log و warn بالوقت. تشغيل المكتبة لوحدها: رسالة و 1. و [[b.sh]] عدّى [[need tar]] ووقف عند [[nosuchtool]] برسالة ERROR و 1، والسطر الأخير مطبعش.

**كل جزء بيعمل إيه:**
- **[[SCRIPT_DIR]] من [[$__{BASH_SOURCE[0]}]]:** فولدر السكربت الحقيقي، فـ [[source "$SCRIPT_DIR/lib/common.sh"]] بيشتغل من أي مكان.
- **الحماية في أول المكتبة:** [[$__{BASH_SOURCE[0]} == "$0"]] = اتشغّلت لوحدها، فـ exit 1. و [[_COMMON_LOADED]] عشان source مرتين ميكررش.
- **[[log]]:** [[printf '[%s] %s\n' "$(date +%T)" "$*" >&2]]: الوقت والرسالة على stderr، فناتج السكربتات الحقيقي على stdout يفضل نضيف.
- **[[warn]] و [[die]]:** بيبنوا على log. die بيعمل [[exit 1]]، ولأن المكتبة متعملها source فالـ exit بيوقف السكربت اللي نادى die، وده المطلوب.
- **[[need]]:** [[command -v "$1" > /dev/null || die "missing: $1"]].

**الغلطة الشائعة:** تحط [[set -euo pipefail]] جوه المكتبة. أي سكربت يعملها source هيتغير سلوكه من غير ما يعرف. المكتبة بتعرّف فانكشنز بس، وكل سكربت يختار الـ options بتاعته في أوله.` },
        { lvl: 'متوسط', t: R`users.csv لسكربت حسابات`, what: R`[[csv-to-users.sh users.csv]]: بيقرا [[name,email,group]] بـ [[while IFS=, read -r]] (درس ٣)، ويعدّي الـ header والسطور الفاضية وآخر سطر من غير newline، ويفحص الإيميل بـ =~، ويكتب في [[create-users.sh]] سطر [[useradd]] لكل سطر سليم بـ [[printf '%q']] (مش بيشغّلهم)، والسطور الغلط في stderr برقم السطر. اللستة في array (درس ٧).`, done: R`ملف فيه ٥ سطور منهم ٢ إيميلهم غلط: [[create-users.sh]] فيه ٣ سطور، و stderr فيه رقمين السطور الغلط، و [[bash -n create-users.sh]] مبيطبعش أخطاء، واسم فيه مسافة متحاط بين علامات تنصيص صح.`, sol: R`~~~bash csv-to-users.sh
#!/usr/bin/env bash
# csv-to-users.sh FILE: name,email,group lines -> create-users.sh with one useradd per good line.
# It only writes the file; read it, then run it yourself with sudo.
if [[ ! -r $__{1:-} ]]; then
  echo "Usage: csv-to-users.sh users.csv" >&2
  exit 2
fi
email_re='^[^@ ]+@[^@ ]+\.[a-z]{2,}$'
cmds=()
bad=0
n=0
while IFS=, read -r name email group || [[ -n $name ]]; do
  n=$((n + 1))
  [[ $n -eq 1 || -z $name ]] && continue      # the header and empty lines
  if [[ ! $email =~ $email_re ]]; then
    echo "line $n: bad email: $email" >&2
    bad=$((bad + 1))
    continue
  fi
  user=$__{email%@*}
  cmds+=("$(printf 'useradd -m -c %q -G %q %q' "$name" "$group" "$user")")
done < "$1"
{
  echo '#!/usr/bin/env bash'
  echo "# made by csv-to-users.sh from $1 on $(date +%F)"
  printf '%s\n' "$__{cmds[@]}"
} > create-users.sh
echo "create-users.sh: $__{#cmds[@]} user(s), $bad bad line(s)"
[[ $bad -eq 0 ]]
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ users.csv فيه ٥ يوزرز: اتنين إيميلهم غلط، وسطر فاضي، وآخر سطر من غير newline)
$ cat -n users.csv; echo
     1	name,email,group
     2	Ali Hassan,ali@example.com,dev
     3	Mona Adel,mona.example.com,dev
     4	
     5	Omar O'Neil,omar@example.com,ops
     6	Hany,hany@,ops
     7	Laila,laila@example.org,dev
$ bash csv-to-users.sh users.csv; echo "exit=$?"
line 3: bad email: mona.example.com
line 6: bad email: hany@
create-users.sh: 3 user(s), 2 bad line(s)
exit=1
$ cat create-users.sh
#!/usr/bin/env bash
# made by csv-to-users.sh from users.csv on 2026-12-23
useradd -m -c Ali\ Hassan -G dev ali
useradd -m -c Omar\ O\'Neil -G ops omar
useradd -m -c Laila -G dev laila
$ bash -n create-users.sh && echo "syntax ok"
syntax ok
$ bash -c 'useradd() { printf "[%s] " "$@"; echo; }; source create-users.sh'
[-m] [-c] [Ali Hassan] [-G] [dev] [ali] 
[-m] [-c] [Omar O'Neil] [-G] [ops] [omar] 
[-m] [-c] [Laila] [-G] [dev] [laila] 
~~~

**هتشوف إيه:** stderr فيه رقمين السطور الغلط (3 و 6). [[create-users.sh]] فيه 3 سطور useradd، والأسامي اللي فيها مسافة أو [[']] متأمّنة بـ [[\]]. [[bash -n]] قال الملف سليم. وآخر سطر: شغّلنا الملف و [[useradd]] متبدّلة بفانكشن بتطبع كل argument بين قوسين، فـ [[Ali Hassan]] و [[Omar O'Neil]] وصلوا argument واحد كامل.

**كل جزء بيعمل إيه:**
- **[[while IFS=, read -r name email group || [[ -n $name ]]]]:** تلات خانات، وآخر سطر من غير newline بيتقري.
- **[[n]] و [[continue]]:** الـ header والسطور الفاضية.
- **[[email_re]] و [[=~]]:** حاجة قبل [[@]] من غير مسافات، وحاجة بعده، ونقطة وحرفين على الأقل. الغلط رسالة برقم السطر على stderr ومبيوقفش الباقي.
- **[[user=$__{email%@*}]]:** اسم اليوزر = اللي قبل [[@]].
- **[[printf 'useradd -m -c %q -G %q %q']]:** [[%q]] بيكتب القيمة بالشكل اللي bash يقراها بيه زي ما هي، مهما كان فيها مسافات أو علامات.
- **[[cmds+=(...)]] وبعدين [[printf '%s\n' "$__{cmds[@]}"]]:** نجمع الأوامر في array ونكتب الملف مرة واحدة في الآخر.
- **[[[[ $bad -eq 0 ]]]] آخر سطر:** الـ exit code 1 لو فيه سطور غلط، عشان اللي بيشغّله يعرف.

**الغلطة الشائعة:** تكتب القيم بـ [[printf '... "%s"']] (علامات تنصيص بإيدك). اسم جاي من ملف ممكن يبقى فيه [[$(...)]]، وجوه علامات تنصيص مزدوجة bash بينفّذه لما تشغّل الملف. جرّبناها بأمر بريء ([[touch /tmp/pwned]]):

~~~text اتشغّل فعلًا (نفس الفولدر)
$ x='$(touch /tmp/pwned)'; printf 'echo "%s"\n' "$x" > naive2.sh; cat naive2.sh; bash naive2.sh; ls /tmp/pwned
echo "$(touch /tmp/pwned)"

/tmp/pwned
$ rm -f /tmp/pwned; printf 'echo %q\n' "$x" > safe2.sh; cat safe2.sh; bash safe2.sh; ls /tmp/pwned
echo \$\(touch\ /tmp/pwned\)
$(touch /tmp/pwned)
ls: cannot access '/tmp/pwned': No such file or directory
~~~

بالـ [[%q]] نفس القيمة اتطبعت كنص ومتنفّذتش. وده السبب إن السكربت بيكتب الأوامر في ملف تقراه الأول ومبيشغّلهاش هو.` },
        { lvl: 'متوسط', t: R`لقّي الملفات المتكررة`, what: R`[[dupes.sh DIR]]: [[find -print0]] و [[md5sum]] لكل ملف (درس ٤)، و [[declare -A]] من الـ hash للأسامي (درس ٨)، ويطبع كل مجموعة ملفات نفس المحتوى، والحجم اللي هيتوفّر لو مسحت النسخ.`, done: R`ملفين نفس المحتوى بأسامي مختلفة (واحد فيه مسافة) بيطلعوا في مجموعة واحدة، والملفات اللي مالهاش نسخة مبتتطبعش، وعدد المجموعات نفس [[find DIR -type f -exec md5sum {} + | sort | uniq -w32 -d | wc -l]].`, sol: R`~~~bash dupes.sh
#!/usr/bin/env bash
# dupes.sh DIR: groups of files with the same content, and the bytes you'd free by keeping one of each
if [[ ! -d $__{1:-} ]]; then
  echo "Usage: dupes.sh DIR" >&2
  exit 2
fi
declare -A names count size
while IFS= read -r -d '' f; do
  sum=$(md5sum < "$f")
  sum=$__{sum%% *}
  names[$sum]+="$f"$'\n'
  count[$sum]=$(( $__{count[$sum]:-0} + 1 ))
  size[$sum]=$(stat -c %s -- "$f")
done < <(find "$1" -type f -print0)
groups=0
saved=0
for sum in "$__{!count[@]}"; do
  (( count[$sum] > 1 )) || continue
  groups=$((groups + 1))
  saved=$(( saved + size[$sum] * (count[$sum] - 1) ))
  echo "== $__{count[$sum]} copies, $__{size[$sum]} bytes each:"
  printf '%s' "$__{names[$sum]}" | sort | sed 's/^/   /'
done
echo "groups: $groups, you would free $saved bytes"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ pics فيه صورة بـ 3 نسخ منهم "copy of a.jpg"، وصورة بنسختين، وصورة مالهاش نسخة)
$ bash dupes.sh pics
== 2 copies, 16 bytes each:
   pics/2025/b.jpg
   pics/backup/b.jpg
== 3 copies, 9 bytes each:
   pics/2025/a.jpg
   pics/a-again.jpg
   pics/backup/copy of a.jpg
groups: 2, you would free 34 bytes
$ find pics -type f -exec md5sum {} + | sort | uniq -w32 -d | wc -l
2
~~~

**هتشوف إيه:** مجموعتين: 3 نسخ (منهم اللي اسمه فيه مسافة) و 2 نسخ، و [[c.jpg]] مطلعتش لأنها مالهاش نسخة. اللي هيتوفّر 34 بايت = 9×2 + 16×1. وعدد المجموعات 2 زي أمر find + uniq.

**كل جزء بيعمل إيه:**
- **[[md5sum < "$f"]]:** من stdin عشان الناتج يبقى الـ hash بس (من غير اسم الملف)، و [[$__{sum%% *}]] بيشيل أي حاجة بعد أول مسافة.
- **تلات arrays بنفس المفتاح (الـ hash):** [[names]] الأسامي بـ newline بينهم ([[+=]] بيزوّد على النص)، و [[count]] العدد، و [[size]] الحجم.
- **[[(( count[$sum] > 1 )) || continue]]:** المجموعات اللي فيها نسخة بس.
- **[[saved += size × (count - 1)]]:** بتسيب واحدة من كل مجموعة.
- **[[printf '%s' ... | sort | sed 's/^/   /']]:** الأسامي مترتبة ومزحزحة تحت عنوان المجموعة.

**الغلطة الشائعة:** تقارن بالحجم أو بالاسم بس. ملفين بنفس الحجم ممكن يبقوا مختلفين، والصور المتكررة غالبًا بأسامي مختلفة ([[copy of a.jpg]]). الـ hash بيقارن المحتوى. و md5 كفاية هنا (مش تأمين)، ولو هتمسح على أساسه اعمل [[cmp]] على الملفين الأول.` },
        { lvl: 'كبير', t: R`فاحص سيرفرات من ملف إعدادات`, what: R`[[servers.conf]] كل سطر فيه [[name host port]] وفيه تعليقات بـ [[#]] وسطور فاضية. [[check-servers.sh]] بيقراه بـ while read، ولكل سيرفر فانكشن [[check_tcp]] بتجرّب البورت بـ [[timeout 3 bash -c "echo > /dev/tcp/$host/$port"]] وترجع 0 أو 1، والنتايج في [[declare -A]]، وفي الآخر جدول مترتب وعدد الواقعين. log و die من المكتبة اللي عملتها ([[source]]). وبيكتب سطر لكل تشغيلة في [[~/logs/servers.log]]، و exit code = عدد الواقعين (بحد أقصى 100). وزوّد [[set -euo pipefail]] لما توصل للدرس بتاعه، وخد بالك من [[((n++))]].`, done: R`٥ سيرفرات منهم واحد بورته مقفول وواحد مبيردش خالص (زي [[192.0.2.1]]، عنوان محجوز للأمثلة): الجدول فيه DOWN اتنين و [[echo $?]] بيطبع 2. البورت المقفول على localhost بيطلع DOWN على طول، والـ host اللي مبيردش بيطلع DOWN بعد ٣ ثواني ومبيعلّقش السكربت. سطر تعليق أو سطر فاضي في الملف مبيتفحصش. وسطر ناقص البورت بيطلع تحذير برقم السطر ومبيوقّفش الباقي.`, ext: R`خلّيه يفحص بالتوازي ([[&]] و [[wait]])، ويقبل [[-f FILE]]، ويبعت تنبيه بس لما الحالة تتغير (زي site-check).`, sol: R`~~~bash check-servers.sh
#!/usr/bin/env bash
# check-servers.sh [CONF]: "name host port" lines -> UP/DOWN table; exit code = how many are DOWN (max 100)
SCRIPT_DIR="$(cd "$(dirname "$__{BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/lib/common.sh"
CONF=$__{1:-servers.conf}
[[ -r $CONF ]] || die "cannot read $CONF"
need timeout

check_tcp() {
  local host=$1 port=$2
  timeout 3 bash -c "echo > /dev/tcp/$host/$port" 2> /dev/null
}

declare -A state
names=()
n=0
while read -r name host port _; do
  n=$((n + 1))
  [[ -z $name || $name == \#* ]] && continue          # empty line or comment
  if [[ -z $port ]]; then
    warn "$CONF line $n: no port for '$name', skipped"
    continue
  fi
  names+=("$name")
  if check_tcp "$host" "$port"; then
    state[$name]="UP   $host:$port"
  else
    state[$name]="DOWN $host:$port"
  fi
done < "$CONF"

for name in "$__{names[@]}"; do
  printf '%-8s %s\n' "$name" "$__{state[$name]}"
done | sort                                  # the table, sorted by name
down=0
for name in "$__{names[@]}"; do
  [[ $__{state[$name]} == DOWN* ]] && down=$((down + 1))
done
mkdir -p ~/logs
echo "$(date '+%F %T') checked $__{#names[@]}, down $down" >> ~/logs/servers.log
log "checked $__{#names[@]}, down $down"
exit $(( down > 100 ? 100 : down ))
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04 على شبكة تجربة معزولة، يوزر ali؛ 3 سيرفرات python على 8001-8003، و 8009 مقفول، و 192.0.2.1 جهاز «مبيردش»: قاعدة iptables في الكونتينر بترمي أي حاجة رايحاله)
$ cat servers.conf
# name   host          port
web     127.0.0.1     8001
api     127.0.0.1     8002

admin   127.0.0.1     8003
# the old box, still listed:
legacy  127.0.0.1     8009
backup  192.0.2.1  80
cache   127.0.0.1
$ time bash check-servers.sh; echo "exit=$?"
common.sh loaded
[22:12:09] WARN: servers.conf line 9: no port for 'cache', skipped
admin    UP   127.0.0.1:8003
api      UP   127.0.0.1:8002
backup   DOWN 192.0.2.1:80
legacy   DOWN 127.0.0.1:8009
web      UP   127.0.0.1:8001
[22:12:09] checked 5, down 2

real	0m3.028s
user	0m0.014s
sys	0m0.009s
exit=2
$ cat ~/logs/servers.log
2026-12-23 22:12:09 checked 5, down 2
~~~

**هتشوف إيه:** تحذير برقم السطر لـ [[cache]] (مفيهوش بورت) والباقي كمّل. الجدول مترتب: 3 UP، و [[legacy]] DOWN على طول (البورت مقفول = الجهاز رد بـ «لأ»)، و [[backup]] DOWN بعد 3 ثواني بالظبط (الـ time الكلي 3.03 ثانية) والسكربت معلّقش. التعليقات والسطر الفاضي متفحصوش. الـ exit code 2 = عدد الواقعين، وسطر في [[servers.log]].

**كل جزء بيعمل إيه:**
- **[[check_tcp]]:** [[/dev/tcp/HOST/PORT]] ميزة في bash بتفتح اتصال TCP، جوه [[bash -c]] عشان [[timeout 3]] يقدر يقتله لو علّق. بترجع 0 لو الاتصال نجح.
- **[[while read -r name host port _]]:** الخانات على المسافات (أي عدد مسافات)، و [[_]] بياخد أي كلام زيادة في السطر.
- **فحص [[-z $name]] أو [[$name == \#*]] وبعده [[&& continue]]:** سطر فاضي أو بيبدأ بـ [[#]]. الـ [[\#]] عشان [[#]] متتقريش تعليق.
- **[[-z $port]]:** warn برقم السطر و continue، مش die، عشان سطر واحد بايظ ميوقفش فحص الباقي.
- **[[names+=()]] و [[state[$name]]]:** الترتيب الأصلي في array، والنتيجة في [[declare -A]].
- **الجدول بـ [[| sort]]، والعدّ في لوب تاني من غير pipe:** لو عدّينا جوه اللوب اللي داخل [[| sort]] العدّاد هيموت في الـ shell الفرعي (التمرين التالت في «while read»).
- **[[exit $(( down > 100 ? 100 : down ))]]:** الـ exit code بايت، فبنحطله سقف قبل ما يلف.

**الغلطة الشائعة:** تفحص من غير timeout. جهاز بيرمي الـ packets (firewall) مبيردش بـ «لأ»، فالـ kernel بيعيد المحاولة ([[tcp_syn_retries]] = 6، وده حوالي دقيقتين حسب man tcp) والسكربت يقف عند السيرفر ده:

~~~text اتشغّل فعلًا (نفس الكونتينر: timeout 3 قطع المحاولة وخرج 124)
$ time timeout 3 bash -c "echo > /dev/tcp/192.0.2.1/80"; echo "exit=$?"

real	0m3.002s
user	0m0.003s
sys	0m0.000s
exit=124
$ cat /proc/sys/net/ipv4/tcp_syn_retries
6
~~~

وفي الوحدة الجاية لما تتعلم [[set -euo pipefail]] زوّده، وخد بالك إن العدّ هنا بـ [[$((down + 1))]] مش [[((down++))]].` },
        { lvl: 'فكرة', t: R`أتمت حاجة بتعملها على كل ملف`, what: R`فكّر في حاجة بتعملها على ملفات كتير بإيدك: تغيير أسامي، تصغير، نقل، تحويل، عدّ، مقارنة. اكتبها كفانكشنز في مكتبة، ولوب آمن بـ find -print0، ولستات بدل متغيرات متكررة.`, done: R`السكربت شغال على فولدر فيه أسامي بمسافات وفولدرات جوه فولدرات من غير ما يبوّظ حاجة، وفيه وضع تجربة بيطبع بس.`, ext: R`زوّد ملخص في الآخر (كام ملف اتعمل واتعدّى وفشل) بـ declare -A، و exit code غير صفر لو فيه فشل.`, sol: R`مثال واحد للفكرة: [[tidy-names.sh]] بيخلّي كل الأسامي جوه فولدر سمول وبـ [[-]] بدل المسافات، بفانكشنز ومكتبة ولوب آمن ووضع تجربة.

~~~bash tidy-names.sh
#!/usr/bin/env bash
# tidy-names.sh [-n] DIR: lower case and - instead of spaces in every name under DIR.
#   -n  dry run: print what would change, change nothing
SCRIPT_DIR="$(cd "$(dirname "$__{BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/lib/common.sh"
DRY=0
if [[ $__{1:-} == -n ]]; then DRY=1; shift; fi
[[ -d $__{1:-} ]] || die "Usage: tidy-names.sh [-n] DIR"

declare -A sum=([renamed]=0 [same]=0 [failed]=0)

tidy() {                       # "My Photo.JPG" -> "my-photo.jpg"
  local s=$__{1,,}
  s=$__{s// /-}
  printf '%s' "$s"
}

rename_one() {                 # rename_one PATH -> renamed / same / failed
  local p=$1 dir=$__{1%/*} base=$__{1##*/} new
  new=$(tidy "$base")
  if [[ $new == "$base" ]]; then
    sum[same]=$(( sum[same] + 1 ))
    return 0
  fi
  if [[ -e $dir/$new ]]; then
    warn "exists, not touched: $dir/$new"
    sum[failed]=$(( sum[failed] + 1 ))
    return 1
  fi
  if (( DRY )); then
    echo "would rename: $p -> $dir/$new"
  else
    mv -- "$p" "$dir/$new" && echo "renamed: $p -> $dir/$new"
  fi
  sum[renamed]=$(( sum[renamed] + 1 ))
}

while IFS= read -r -d '' p; do
  rename_one "$p"
done < <(find "$1" -mindepth 1 -depth -print0)

log "renamed $__{sum[renamed]}, unchanged $__{sum[same]}, failed $__{sum[failed]}$( (( DRY )) && echo ' (dry run)')"
(( sum[failed] == 0 ))
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، lib/common.sh جنبه؛ Photos فيه فولدر "Summer Trip" بصورتين، و "Read Me.TXT" و read-me.txt موجود قبل كده)
$ find Photos | sort
Photos
Photos/Read Me.TXT
Photos/Summer Trip
Photos/Summer Trip/Beach Day.png
Photos/Summer Trip/IMG 001.JPG
Photos/old
Photos/old/notes.txt
Photos/read-me.txt
$ bash tidy-names.sh -n Photos; echo "exit=$?"
common.sh loaded
[22:12:12] WARN: exists, not touched: Photos/read-me.txt
would rename: Photos/Summer Trip/IMG 001.JPG -> Photos/Summer Trip/img-001.jpg
would rename: Photos/Summer Trip/Beach Day.png -> Photos/Summer Trip/beach-day.png
would rename: Photos/Summer Trip -> Photos/summer-trip
[22:12:12] renamed 3, unchanged 3, failed 1 (dry run)
exit=1
$ find Photos | sort
Photos
Photos/Read Me.TXT
Photos/Summer Trip
Photos/Summer Trip/Beach Day.png
Photos/Summer Trip/IMG 001.JPG
Photos/old
Photos/old/notes.txt
Photos/read-me.txt
$ bash tidy-names.sh Photos; echo "exit=$?"
common.sh loaded
[22:12:12] WARN: exists, not touched: Photos/read-me.txt
renamed: Photos/Summer Trip/IMG 001.JPG -> Photos/Summer Trip/img-001.jpg
renamed: Photos/Summer Trip/Beach Day.png -> Photos/Summer Trip/beach-day.png
renamed: Photos/Summer Trip -> Photos/summer-trip
[22:12:12] renamed 3, unchanged 3, failed 1
exit=1
$ find Photos | sort
Photos
Photos/Read Me.TXT
Photos/old
Photos/old/notes.txt
Photos/read-me.txt
Photos/summer-trip
Photos/summer-trip/beach-day.png
Photos/summer-trip/img-001.jpg
~~~

**هتشوف إيه:** [[-n]] طبع اللي هيتعمل ومغيّرش ولا اسم ([[find]] بعدها زي ما هو). التشغيلة الحقيقية غيّرت الصورتين وبعدين الفولدر (الأعمق الأول). و [[Read Me.TXT]] متلمسش لأن [[read-me.txt]] موجود، فطلع تحذير و [[failed 1]] والـ exit code 1.

**التصميم وليه:**
- **[[find -mindepth 1 -depth -print0]]:** كل حاجة جوه الفولدر (مش الفولدر نفسه)، والأعمق الأول عشان المسارات متبوظش (التمرين الأخير في «find -print0 | while read»).
- **[[tidy]] فانكشن صغيرة بتطبع الاسم الجديد بس:** سهل تختبرها لوحدها وتغيّر القاعدة في مكان واحد.
- **[[rename_one]] بترجع 0 أو 1، وبتعدّ في [[sum]]:** [[declare -A sum]] فيه renamed و same و failed، وملخص في الآخر بـ log.
- **مبيكتبش فوق حاجة:** لو الاسم الجديد موجود warn ويعدّي، ويتعد failed.
- **[[DRY]]:** نفس المسار بالظبط، بس بدل [[mv]] بيطبع [[would rename]]. فاللي شفته في التجربة هو اللي هيحصل.
- **exit code:** [[(( sum[failed] == 0 ))]] آخر سطر، فـ 1 لو فيه حاجة متعملتش.

**ابني بتاعك:** بدّل [[tidy]] باللي بتعمله بإيدك (تصغير صور، تحويل، نقل حسب التاريخ)، وخلّي الوضع التجريبي أول حاجة تشغّلها على أي فولدر حقيقي.` },
      ],
      items: [
        {
          cmd: "for",
          title: "لوب",
          desc: R`[[for]] بيكرر نفس الأوامر على كل عنصر في لستة: [[for X in لستة; do أوامر; done]]. كل لفة [[X]] بياخد العنصر اللي عليه الدور، والأوامر اللي بين [[do]] و [[done]] بتتنفذ.

اللستة ممكن تكون أرقام [[{1..5}]] (الشيل بيفكها لـ 1 2 3 4 5)، أو ملفات [[*.log]]، أو كلمات مكتوبة [[web1 web2 db]]. و [[continue]] بيعدّي للعنصر اللي بعده، و [[break]] بيخرج من اللوب خالص.

ولو مفيش ولا ملف log، bash بيسيب [[*.log]] زي ما هي كنص، فاللوب بيلف مرة على اسم مش موجود. عشان كده السطر اللي فيه [[-e]] بيتأكد إن الملف موجود فعلًا، وإلا continue (والحل الأنضف في درس [[shopt -s nullglob]]). وحط [["$f"]] بين علامات تنصيص دايمًا عشان الأسامي اللي فيها مسافات.`,
          example: R`for i in {1..5}; do
  echo "Number $i"
done

for f in *.log; do
  [[ -e "$f" ]] || continue
  gzip "$f"
done

for server in web1 web2 db; do
  echo "Checking $server"
done`,
          try: "اعمل لوب بيعمل 5 فولدرات day1 لـ day5.",
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** لوب على [[/etc/*.conf]] بيطبع اسم كل ملف وعدد سطوره ([[wc -l < "$f"]]).`, done: R`سطر لكل ملف فيه رقم، وعدد السطور اللي اتطبعت هو نفس [[ls /etc/*.conf | wc -l]].`, sol: R`~~~bash
for f in /etc/*.conf; do echo "$f $(wc -l < "$f")"; done
for f in /etc/*.conf; do echo "$f $(wc -l < "$f")"; done | wc -l
ls /etc/*.conf | wc -l
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ for f in /etc/*.conf; do echo "$f $(wc -l < "$f")"; done
/etc/adduser.conf 109
/etc/ca-certificates.conf 123
/etc/debconf.conf 83
/etc/deluser.conf 41
/etc/e2scrub.conf 25
/etc/gai.conf 65
/etc/host.conf 3
/etc/ld.so.conf 2
/etc/libaudit.conf 7
/etc/mke2fs.conf 43
/etc/nsswitch.conf 20
/etc/pam.conf 15
/etc/resolv.conf 8
/etc/sudo.conf 131
/etc/sudo_logsrvd.conf 251
/etc/sysctl.conf 64
/etc/ucf.conf 39
/etc/xattr.conf 22
$ for f in /etc/*.conf; do echo "$f $(wc -l < "$f")"; done | wc -l
18
$ ls /etc/*.conf | wc -l
18
~~~

**ليه كده:** [[/etc/*.conf]] بيتفك لأسامي الملفات قبل ما اللوب يبدأ، و [[f]] بياخد اسم في كل لفة. [[wc -l < "$f"]] بالتحويل عشان wc يطبع الرقم بس من غير اسم الملف. والعدّين 18: سطر لكل ملف.

**الغلطة الشائعة:** تكتب [[wc -l "$f"]] من غير [[<]]، فالاسم يطلع مرتين:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ f=/etc/host.conf; echo "$f $(wc -l "$f")"
/etc/host.conf 3 /etc/host.conf
~~~

 وكمان [[$f]] من غير تنصيص بيقسم أي اسم فيه مسافة لكلمتين.` },
            { lvl: 'تطبيق', t: R`**ابني:** من template واحد اعمل config لكل بيئة: [[app.conf.tpl]] فيه [[env=__ENV__]]، ولوب على [[dev staging prod]] بـ [[sed "s/__ENV__/$env/" app.conf.tpl > "app.$env.conf"]].`, done: R`٣ ملفات، و [[grep -l prod app.*.conf]] بيطبع [[app.prod.conf]] بس.`, sol: R`~~~bash
for env in dev staging prod; do sed "s/__ENV__/$env/" app.conf.tpl > "app.$env.conf"; done
ls app.*.conf; grep -l prod app.*.conf
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، app.conf.tpl فيه env=__ENV__ و port=8080)
$ cat app.conf.tpl
env=__ENV__
port=8080
$ for env in dev staging prod; do sed "s/__ENV__/$env/" app.conf.tpl > "app.$env.conf"; done
$ ls app.*.conf; grep -l prod app.*.conf
app.dev.conf
app.prod.conf
app.staging.conf
app.prod.conf
~~~

**ليه كده:** اللوب بيلف على ٣ كلمات، وفي كل لفة sed بيبدّل [[__ENV__]] بقيمة [[$env]] ويكتب ملف جديد. التنصيص المزدوج حوالين أمر sed هو اللي بيخلّي bash يحط قيمة المتغير قبل ما sed يشوفه. و [[grep -l]] بيطبع أسامي الملفات اللي فيها الكلمة بس.

**الغلطة الشائعة:** تحط أمر sed بين علامات تنصيص مفردة زي العادة. جوه المفردة [[$env]] مبيتفكش، فـ sed حط الكلام [[$env]] نفسه في الملفات التلاتة:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ for env in dev staging prod; do sed 's/__ENV__/$env/' app.conf.tpl > "app.$env.conf"; done; cat app.prod.conf
env=$env
port=8080
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** اطبع هرم نجوم ٤ سطور بلوب [[for]] و [[printf]]: كل سطر فيه مسافات على الشمال وبعدها 1 و 3 و 5 و 7 نجوم.`, done: R`[[for i in {1..4}; do printf '%*s' $((4-i)) ''; printf '*%.0s' $(seq $((2*i-1))); echo; done]] طبع الهرم: [[   *]] و [[  ***]] و [[ *****]] و [[*******]]. [[%*s]] بياخد العرض من رقم، و [[*%.0s]] بيطبع نجمة لكل argument.`, sol: R`~~~bash
for i in {1..4}; do printf '%*s' $((4-i)) ''; printf '*%.0s' $(seq $((2*i-1))); echo; done
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ for i in {1..4}; do printf '%*s' $((4-i)) ''; printf '*%.0s' $(seq $((2*i-1))); echo; done
   *
  ***
 *****
*******
~~~

**ليه كده:**
- [[printf '%*s' N '']]: الـ [[*]] بتاخد العرض من أول argument، فبيطبع نص فاضي بعرض N = مسافات. السطر الأول 3 مسافات والأخير 0.
- [[printf '*%.0s' $(seq K)]]: printf بيكرر الـ format لكل argument. [[%.0s]] بيطبع 0 حروف من الـ argument، فاللي بيظهر النجمة بس، K مرة (1 و 3 و 5 و 7).
- [[echo]] لوحده سطر جديد في آخر كل لفة.

**الغلطة الشائعة:** تنسى [[echo]] في الآخر، فالنجوم كلها تطلع في سطر واحد طويل، لأن printf مبيزوّدش سطر جديد لوحده زي echo:

~~~text اتشغّل فعلًا (سكربت، نفس الكونتينر)
$ for i in {1..4}; do printf '%*s' $((4-i)) ''; printf '*%.0s' $(seq $((2*i-1))); done
   *  *** ************
~~~` },
            { lvl: 'تحدي', t: R`**محاكاة:** استنى لحد ما حاجة تجهز بحد أقصى: [[for i in {1..10}]] بيبص كل ثانية لو [[ready.flag]] موجود ويعمل break، ولو العشر مرات خلصوا يطبع timeout ويخرج 1. جرّبه بعد [[(sleep 3; touch ready.flag) &]]، وامسح الـ flag بين التجارب.`, done: R`مع الـ flag بيخلص في حوالي ٣ ثواني (قيس بـ [[time]]) ويخرج 0، ومن غيره بيخلص بعد ١٠ ثواني ويطبع timeout و [[echo $?]] بيطبع [[1]]. وده نفس شكل «استنى الداتابيز تقوم» في سكربتات الديبلوي.`, sol: R`~~~bash wait-flag.sh
#!/usr/bin/env bash
# wait-flag.sh: wait for ready.flag, checking once a second, 10 checks at most
for i in {1..10}; do
  if [[ -e ready.flag ]]; then
    echo "ready (check $i)"
    exit 0
  fi
  sleep 1
done
echo "timeout: no ready.flag after 10 checks" >&2
exit 1
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ (sleep 3; touch ready.flag) & time bash wait-flag.sh; echo "exit=$?"
ready (check 4)

real	0m3.011s
user	0m0.005s
sys	0m0.008s
exit=0
$ rm -f ready.flag; time bash wait-flag.sh; echo "exit=$?"
timeout: no ready.flag after 10 checks

real	0m10.033s
user	0m0.010s
sys	0m0.019s
exit=1
~~~

**ليه كده:** اللوب بيبص ١٠ مرات بينهم ثانية. أول ما الملف يظهر [[exit 0]] بيخرج من السكربت كله (مش من اللوب بس)، فـ [[time]] قال 3 ثواني. من غير الملف اللوب خلص لوحده بعد ١٠ لفات، فوصلنا للسطرين اللي بعده: الرسالة على stderr و exit 1. و [[(sleep 3; touch ready.flag) &]] بيمثّل «حاجة بتقوم في الخلفية» زي داتابيز.

**الغلطة الشائعة:** تكتب [[until [ -e ready.flag ]; do sleep 1; done]] من غير حد أقصى. لو الحاجة مقامتش خالص السكربت هيستنى للأبد، و cron يشغّل نسخة تانية فوقه كل مرة. أي انتظار لازم يبقى ليه عدد مرات أو وقت.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** [[N=5; for i in {1..$N}; do echo "$i"; done]]: كنت عايز 1 لـ 5. شوف طبع إيه وصلّحه.`, done: R`طبع سطر واحد [[{1..5}]]: الأقواس بتتفك قبل المتغيرات، فـ [[{1..$N}]] ملهاش معنى ساعتها. الصح [[for ((i=1; i<=N; i++))]] أو [[for i in $(seq "$N")]]، وطبعوا 1 لـ 5.`, sol: R`~~~bash
N=5; for i in {1..$N}; do echo "$i"; done
for ((i=1; i<=N; i++)); do echo "$i"; done
for i in $(seq "$N"); do printf "%s " "$i"; done; echo
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ N=5; for i in {1..$N}; do echo "$i"; done
{1..5}
$ for ((i=1; i<=N; i++)); do echo "$i"; done
1
2
3
4
5
$ for i in $(seq "$N"); do printf "%s " "$i"; done; echo
1 2 3 4 5 
~~~

**ليه كده:** bash بيفك الأقواس [[{1..5}]] **قبل** ما يحط قيم المتغيرات. ساعة فك الأقواس كان النص [[{1..$N}]] والـ [[$N]] لسه مش رقم، فمبقاش نمط أقواس صحيح وفضل زي ما هو، وبعدين اتحط 5 مكان [[$N]] فطلع [[{1..5}]] كنص. الحلين: [[for ((...))]] الحسابي (بيقرا [[N]] كرقم وقت التشغيل)، أو [[seq]] اللي بيطبع الأرقام وتلف عليها.

**الغلطة الشائعة:** تحاول [[eval "for i in {1..$N}"]] عشان «تصلّحها». eval بيشغّل أي نص كأمر، ولو [[N]] جاي من مدخلات اليوزر يبقى ثغرة. [[for ((...))]] أوضح وأأمن.` },
          ],
          flag: "script",
          deep: {
            why: "عايز تعمل نفس الحاجة على حاجات كتير: على كل ملف log، أو لكل سيرفر، أو ١٠ مرات.",
            how: R`[[for X in لستة; do ... done]] بيحط أول عنصر في [[X]] وينفّذ اللي بين [[do]] و [[done]]، وبعدين تاني عنصر، وهكذا.

واللستة ممكن تيجي من كذا مكان: كلمات بتكتبها ([[web1 web2 db]])، أو [[{1..5}]] (الشيل بيفكها لـ 1 2 3 4 5)، أو [[*.log]] (الشيل بيفكها لأسامي الملفات)، أو ناتج أمر.

وفيه فخ في حالة الملفات: لو مفيش ولا ملف log، bash مش بيدّي لستة فاضية. بيسيب [[*.log]] زي ما هي كنص، فاللوب هيلف مرة واحدة و [[$f]] قيمتها [[*.log]] حرفيًا، و [[gzip]] هيقولك «مش لاقي ملف اسمه *.log». عشان كده السطر اللي بيتأكد إن الملف موجود فعلًا، وإلا [[continue]] (عدّي للي بعده).

و [[break]] بيخرج من اللوب خالص.

ومتعملش لوب على ناتج [[ls]] ([[for f in $(ls)]]): أي اسم فيه مسافة هيتقسم. استخدم [[*]] مباشرة.`,
            when: "عمليات على مجموعة ملفات. deploy على كذا سيرفر. تجرّب حاجة كذا مرة.",
            mistakes: "اللوب على [[$(ls)]]. ونسيان حالة «مفيش ملفات». ونسيان علامات التنصيص حوالين [[$f]] جوه اللوب."
          },
          teach: R`## الفكرة

[[for]] بيقول للشيل: «خد اللستة دي، وحط كل عنصر فيها في متغير، ونفّذ نفس الأوامر مع كل واحد». المثال فيه ٣ لوبات، كل واحد اللستة بتاعته جاية من مكان مختلف: أرقام، وملفات، وكلمات. كله اتجرب في container أوبونتو 24.04 (bash 5.2) كيوزر عادي.

---

## ١. اللوب على أرقام

~~~bash
for i in {1..5}; do
  echo "Number $i"
done
~~~

### الحتت واحدة واحدة

| الحتة | معناها |
|---|---|
| [[for]] | الكلمة اللي بتبدأ اللوب، بتقول للشيل «كرر اللي جاي مع كل عنصر» |
| [[i]] | اسم المتغير اللي هيشيل العنصر كل لفة. أي اسم ينفع، و [[i]] عادة للأرقام |
| [[in]] | «من اللستة دي» |
| [[{1..5}]] | اللستة اللي هنلف عليها، والشيل بيفكها لـ [[1 2 3 4 5]] قبل اللوب |
| [[;]] | فاصل بين أمرين في نفس السطر. من غيره لازم [[do]] تنزل سطر لوحدها |
| [[do]] | بداية الأوامر اللي هتتكرر |
| [[done]] | نهاية الأوامر المتكررة، واللي بعدها بيتنفذ مرة واحدة بعد اللوب |

### [[{1..5}]] بتتفك قبل اللوب

دي اسمها brace expansion: الشيل بيحوّلها لكلمات قبل ما [[for]] يشوفها. جرّبها لوحدها:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ echo {1..5}
1 2 3 4 5
$ echo {a..c} {01..03}
a b c 01 02 03
~~~

يعني [[for]] فعليًا شايف [[for i in 1 2 3 4 5]]. والناتج:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ for i in {1..5}; do echo "Number $i"; done
Number 1
Number 2
Number 3
Number 4
Number 5
~~~

و [[$i]] جوه الـ double quotes بتتبدّل بقيمته كل لفة.

> الرينج ده لازم أرقام مكتوبة. [[N=3; echo {1..$N}]] طبعت [[{1..3}]] حرفيًا، لأن الـ braces بتتفك **قبل** المتغيرات. للرقم المتغير استخدم [[$(seq 1 "$N")]]، وطبعت [[1 2 3]].

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ N=3; echo {1..$N}; echo $(seq 1 "$N")
{1..3}
1 2 3
~~~

---

## ٢. اللوب على ملفات

~~~bash
for f in *.log; do
  [[ -e "$f" ]] || continue
  gzip "$f"
done
~~~

### [[*.log]]

النجمة (glob) معناها «أي حاجة»، فـ [[*.log]] الشيل بيبدّلها بأسامي الملفات اللي بتخلص بـ [[.log]] في الفولدر الحالي، كل اسم عنصر لوحده حتى لو فيه مسافة.

### الفخ: فولدر مفيهوش ولا log

في فولدر فاضي حطينا [[echo "f=[$f]"]] كأول سطر في اللوب:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ فولدر فاضي)
$ ls -A | wc -l
0
$ for f in *.log; do echo "f=[$f]"; done
f=[*.log]
~~~

اللوب لف مرة، و [[f]] قيمته النص [[*.log]] نفسه. ده سلوك bash الافتراضي: النمط اللي مطابقش حاجة بيفضل زي ما هو. ومن غير السطر اللي بيحمي:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ نفس الفولدر الفاضي)
$ for f in *.log; do gzip "$f"; done
gzip: *.log: No such file or directory
~~~

### السطر اللي بيحمي

~~~bash
[[ -e "$f" ]] || continue
~~~

- القوسين المربعين المزدوجين شرط في bash، و [[-e]] (exists) يعني «الملف ده موجود؟».
- [[||]] يعني «لو اللي قبلي فشل، نفّذ اللي بعدي».
- [[continue]] يعني «سيب باقي اللفة دي وروح للعنصر الجاي».

فلو الاسم مش ملف حقيقي، اللوب بيعدّيه. ولما عملنا [[my app.log]] و [[b.log]] واتشغّل اللوب:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ touch "my app.log" b.log
$ for f in *.log; do [[ -e "$f" ]] || continue; gzip "$f"; done
$ ls
b.log.gz
my app.log.gz
~~~

### ليه [["$f"]] بعلامات تنصيص؟

جربنا [[gzip $f]] من غير تنصيص على ملف اسمه [[c d.log]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ فولدر فيه c d.log بس)
$ touch "c d.log"
$ for f in *.log; do gzip $f; done
gzip: c: No such file or directory
gzip: d.log: No such file or directory
$ ls
c d.log
~~~

الشيل قسم الاسم على المسافة لكلمتين، و gzip دوّر على ملفين مش موجودين، والملف الحقيقي فضل زي ما هو. بالتنصيص الاسم بيوصل كلمة واحدة.

---

## ٣. اللوب على كلمات مكتوبة

~~~bash
for server in web1 web2 db; do
  echo "Checking $server"
done
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ for server in web1 web2 db; do echo "Checking $server"; done
Checking web1
Checking web2
Checking db
~~~

اللستة هنا كلمات بمسافات بينها، والمتغير اسمه [[server]] عشان الكود يتقري لوحده.

---

## [[break]] و [[continue]]

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ for i in {1..5}; do [[ $i -eq 3 ]] && break; echo $i; done; echo ---
1
2
---
$ for i in {1..5}; do [[ $i -eq 3 ]] && continue; echo $i; done
1
2
4
5
~~~

[[break]] وقف اللوب كله عند ٣، و [[continue]] عدّى ٣ بس وكمّل. و [[-eq]] (equal) مقارنة أرقام.

---

## ليه مش [[for f in $(ls)]]؟

جربناها على [[b.log.gz]] و [[my app.log.gz]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ نفس فولدر الملفين بعد gzip)
$ for f in $(ls); do echo "[$f]"; done
[b.log.gz]
[my]
[app.log.gz]
~~~

ناتج [[ls]] نص، والشيل بيقسمه على المسافات، فاسم واحد بقى اتنين. النجمة مباشرة مفيهاش المشكلة دي.

---

## [[until]] و [[for (( ; ; ))]]

~~~text اتشغّل فعلًا: تشغيلة واحدة (container أوبونتو 24.04، bash 5.2.21، كيوزر ali)
ali@lab:~/x$ n=0; until (( n >= 3 )); do echo "try $n"; (( n++ )); done
try 0
try 1
try 2
ali@lab:~/x$ until ping -c1 -W1 db.invalid >/dev/null 2>&1 || (( ++tries > 2 )); do sleep 0.2; done; echo "gave up after $tries"
gave up after 3
ali@lab:~/x$ for (( i=0; i<6; i+=2 )); do echo -n "$i "; done; echo
0 2 4
ali@lab:~/x$ for (( i=3; i>0; i-- )); do echo -n "$i "; done; echo go
3 2 1 go
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[until (( n >= 3 ))]] | عكس [[while]]: يلف **طول ما الشرط فاشل** ويقف أول ما ينجح |
| [[until ping ... \|\| (( ++tries > 2 ))]] | الاستخدام الحقيقي: «استنى لحد ما الخدمة ترد»، ومعاه حد أقصى للمحاولات عشان مايلفش للأبد لو الخدمة مش هتقوم. [[db.invalid]] اسم مش موجود عمدًا فوقف بعد 3 |
| [[for (( i=0; i<6; i+=2 ))]] | العدّاد بطريقة C: بداية؛ شرط؛ خطوة. هنا بخطوة 2 |
| [[for (( i=3; i>0; i-- ))]] | عدّ تنازلي. ميزته عن [[{1..10}]] إن الحدود ينفع تبقى متغيرات |

## الخلاصة

| الشكل | اللستة جاية منين |
|---|---|
| [[for i in {1..5}]] | أرقام، الشيل بيفكها قبل اللوب |
| [[for f in *.log]] | أسامي ملفات، ولو مفيش بيفضل النص [[*.log]] |
| [[for s in web1 web2 db]] | كلمات انت كاتبها بإيدك، والمسافة بتفصل بينها |

وجوه اللوب: [["$f"]] بتنصيص دايمًا، و [[continue]] للعنصر الجاي، و [[break]] للخروج. والماك (bash 3.2) فيه [[for]] و [[{1..5}]] بنفس الشكل، بس الأرقام بأصفار زي [[{01..03}]] محتاجة bash 4 (من الـ bash changelog، مش متجرّب هنا).`,
          lines: [
            "ابدأ لوب: الشيل بيفك [[{1..5}]] لـ [[1 2 3 4 5]] قبل ما اللوب يبدأ، وكل لفة [[i]] بياخد رقم منهم بالدور. و [[;]] بتفصل عشان [[do]] تيجي في نفس السطر، و [[do]] معناها «من هنا تبدأ الأوامر اللي هتتكرر».",
            "الأمر اللي بيتكرر: بيطبع [[Number 1]] في أول لفة و [[Number 2]] في التانية لحد ٥. و [[$i]] جوه الـ double quotes بتتبدّل بقيمة اللفة دي؛ لو كتبتها بـ single quotes كانت هتتطبع [[$i]] حرفيًا كل مرة.",
            "[[done]] بتقفل اللوب الأول: أي أمر بين [[do]] وبينها بيتكرر مع كل رقم، واللي بعدها بيتنفذ مرة واحدة بس بعد ما اللفات تخلص.",
            "لوب على الملفات: الشيل بيبدّل [[*.log]] بأسامي كل الملفات اللي آخرها [[.log]] في الفولدر الحالي، وكل اسم بيبقى عنصر لوحده حتى لو فيه مسافة. ولو مفيش ولا ملف، بيسيب النص [[*.log]] نفسه، وده سبب السطر الجاي.",
            "الشرط بيسأل: الاسم اللي في [[$f]] ملف موجود فعلًا؟ ([[-e]] = exists). و [[||]] معناها «لو اللي قبلي فشل نفّذ اللي بعدي»، فلو مش موجود (مفيش ولا log والقيمة هي النص [[*.log]]) [[continue]] بتسيب اللفة دي وتروح للي بعدها. من غيره [[gzip]] كان هيطلع [[No such file or directory]].",
            "اضغط الملف: [[gzip]] بيعمل [[app.log.gz]] ويمسح الأصلي [[app.log]]، ده سلوكه الافتراضي. و [[\"$f\"]] بين علامات تنصيص عشان ملف زي [[my app.log]] يوصل اسم واحد مش كلمتين.",
            "قفلة لوب الملفات: بعدها كل ملف log كان في الفولدر بقى [[.gz]].",
            "لوب على كلمات انت كاتبها بإيدك: [[server]] بياخد [[web1]] وبعدين [[web2]] وبعدين [[db]]، والمسافة هي اللي بتفصل العناصر. اسم المتغير اختيارك، و [[server]] أوضح من [[x]] لما حد يقرا الكود.",
            "بيطبع [[Checking web1]] ثم [[Checking web2]] ثم [[Checking db]]. في سكربت حقيقي هنا تحط الأمر الفعلي اللي عايزه يتعمل على كل سيرفر.",
            "قفلة اللوب التالت، وبعدها السكربت بيكمّل عادي بعد ما لف على الـ ٣ أسامي."
          ],
          sol: R`[[ls -d day*]] بيطبع [[day1 day2 day3 day4 day5]]. الشيل بيفرد [[{1..5}]] لـ [[1 2 3 4 5]] قبل اللوب، و [[-p]] بيخلي اللوب ينفع يتعاد من غير errors لو الفولدرات موجودة.

وفي الحالة دي بالذات مش محتاج لوب أصلًا: [[mkdir day{1..5}]] بتعمل نفس الحاجة في أمر واحد. ولو لقيت فولدر واحد اسمه [[day{1..5}]]، يبقى حطيت متغير جوه الرينج (زي [[{1..$N}]]، ودي مش بتشتغل)؛ استخدم [[$(seq 1 "$N")]] بدلها.`,
          solCode: R`for i in {1..5}; do
  mkdir -p "day$i"
done
ls -d day*`,
          ref: [
            { t: R`bash(1): Compound Commands (for و for (( )) و break و continue) و Brace Expansion`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: Shell Command Language (The for Loop)`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" },
            { t: R`printf(1): العرض من argument (%*s)`, url: "https://man7.org/linux/man-pages/man1/printf.1.html" },
          ],
          pre: [
            "bash/if",
            "bash/$( )",
            "bash/sed",
          ],
        },
        {
          cmd: "shopt -s nullglob",
          title: "لوب على ملفات من غير مفاجآت",
          desc: R`[[for f in *.jpg]] بتلف على كل ملف jpg، وده آمن حتى لو الأسامي فيها مسافات، بشرط تكتب [["$f"]] بعلامات تنصيص جوه اللوب. المشكلة لما مفيش ولا ملف: bash بيسيب [[*.jpg]] زي ما هي، فاللوب بيلف مرة واحدة على اسم مش موجود.

[[shopt -s]] بيشغّل اختيار في bash ([[shopt -u]] بيقفله). [[nullglob]] بيخلي النمط اللي مطابقش حاجة يختفي خالص، فاللوب ميلفّش ولا مرة، والـ array تبقى فاضية. و [[nocaseglob]] بيخلي [[*.jpg]] تمسك [[photo.JPG]] كمان.

في المثال بنحط الملفات في array الأول: [[photos=(*.jpg *.png)]]، فنعرف عددها ونقول «مفيش» لو صفر. وخلي بالك: الاختيارات دي للسكربت بس؛ متشغّلش nullglob في الترمنال، لأن [[ls *.gif]] لو مفيش gif هتبقى [[ls]] لوحدها وتعرض كل حاجة.`,
          example: R`#!/usr/bin/env bash
shopt -s nullglob nocaseglob
photos=(*.jpg *.png)
if [[ $__{#photos[@]} -eq 0 ]]; then
  echo "No photos here"
  exit 0
fi
for f in "$__{photos[@]}"; do
  echo "Found: $f"
done
echo "Total: $__{#photos[@]}"`,
          try: R`شغّله في فولدر فاضي، وبعدين اعمل [[touch "a b.JPG" c.png notes.txt]] وشغّله تاني. وبعدين امسح سطر shopt وشغّله في فولدر فاضي.`,
          practice: [
            { lvl: 'سريع', t: R`في فولدر فاضي: [[for f in *.xyz; do echo "got: $f"; done]] مرة عادي ومرة بعد [[shopt -s nullglob]].`, done: R`الأولى بتطبع [[got: *.xyz]] (النمط نفسه كأنه اسم ملف)، والتانية مبتطبعش حاجة.`, sol: R`~~~bash
for f in *.xyz; do echo "got: $f"; done
shopt -s nullglob
for f in *.xyz; do echo "got: $f"; done
echo "done"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash، فولدر فاضي)
$ for f in *.xyz; do echo "got: $f"; done
got: *.xyz
$ shopt -s nullglob
$ for f in *.xyz; do echo "got: $f"; done
$ echo "done"
done
~~~

**ليه كده:** لما glob ميلاقيش ولا ملف، bash بيسيب النمط زي ما هو كنص، فاللوب لف مرة على [[*.xyz]] كأنه اسم ملف. بعد [[shopt -s nullglob]] النمط اللي مبيطابقش بيختفي خالص، فاللوب لف صفر مرة.

**الغلطة الشائعة:** تسيب [[nullglob]] شغال وتستخدم glob مع أمر زي [[ls]]. النمط اختفى، فـ ls اشتغل من غير arguments وعرض محتوى الفولدر كله (هنا فاضي فمطبعش حاجة)، و [[rm -f *.tmp]] بقت [[rm -f]] لوحدها:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ shopt -s nullglob
$ ls *.xyz
~~~

عشان كده بنستخدمه مع arrays ونفحص العدد (التمرين الجاي)، أو بنقفله بعد اللوب بـ [[shopt -u nullglob]].` },
            { lvl: 'تطبيق', t: R`[[archive-logs.sh]]: لو فيه [[*.log]] في الفولدر حطهم في [[logs.tar.gz]] بـ array زي المثال، ولو مفيش اطبع «nothing to archive» واخرج 0 من غير ما تعمل أرشيف فاضي.`, done: R`في فولدر فاضي بيطبع nothing to archive و [[ls logs.tar.gz]] بيقول No such file. ومع لوجين [[tar -tzf logs.tar.gz]] بيطبع الاتنين.`, sol: R`~~~bash archive-logs.sh
#!/usr/bin/env bash
# archive-logs.sh: put every *.log here in logs.tar.gz, or say there is nothing to do
shopt -s nullglob
logs=(*.log)
if [[ $__{#logs[@]} -eq 0 ]]; then
  echo "nothing to archive"
  exit 0
fi
tar -czf logs.tar.gz "$__{logs[@]}"
echo "archived $__{#logs[@]} file(s): $__{logs[*]}"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، فولدر فاضي في الأول)
$ bash archive-logs.sh; echo "exit=$?"; ls logs.tar.gz
nothing to archive
exit=0
ls: cannot access 'logs.tar.gz': No such file or directory
$ echo "a" > app.log; echo "b" > "web server.log"; bash archive-logs.sh
archived 2 file(s): app.log web server.log
$ tar -tzf logs.tar.gz
app.log
web server.log
~~~

**ليه كده:** [[logs=(*.log)]] بيحط الأسامي في array، ومع [[nullglob]] مفيش ملفات = array فاضي و [[$__{#logs[@]}]] = 0، فبنخرج قبل ما tar يعمل أرشيف فاضي. و [["$__{logs[@]}"]] بالتنصيص بيوصّل كل اسم كعنصر، فـ [[web server.log]] دخل الأرشيف بالمسافة.

**الغلطة الشائعة:** تستخدم [[$__{logs[*]}]] من غير تنصيص في أمر tar. العناصر بتتلزق بمسافات وبعدين تتقسم تاني، فـ [[web server.log]] رجع كلمتين:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ shopt -s nullglob; logs=(*.log); tar -czf bad.tar.gz $__{logs[*]}; echo "exit=$?"
tar: web: Cannot stat: No such file or directory
tar: server.log: Cannot stat: No such file or directory
tar: Exiting with failure status due to previous errors
exit=2
~~~

 [[*]] كويسة للطباعة بس (زي سطر archived)، و [["$__{logs[@]}"]] بالتنصيص للأوامر.` },
            { lvl: 'تحدي', t: R`عدّ ملفات [[.md]] في كل الفولدرات اللي جوه بـ [[shopt -s globstar nullglob]] و [[**/*.md]]، وقارن بـ [[find . -name '*.md' | wc -l]]. اعمل فولدر مخفي فيه ملف [[.md]] كمان.`, done: R`الرقمين مختلفين بملف الفولدر المخفي: [[**]] مبيدخلش الفولدرات اللي اسمها بيبدأ بنقطة و find بيدخلها. بعد [[shopt -s dotglob]] الرقمين بيبقوا زي بعض. و [[globstar]] محتاج bash 4، فعلى الماك [[brew install bash]].`, sol: R`~~~bash
shopt -s globstar nullglob
md=(**/*.md); echo "$__{#md[@]}"
find . -name '*.md' | wc -l
shopt -s dotglob
md=(**/*.md); echo "$__{#md[@]}"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2؛ الفولدر فيه README.md و docs/a.md و docs/api/b.md و notes/c.md و .notes/secret.md)
$ shopt -s globstar nullglob
$ md=(**/*.md); echo "$__{#md[@]}"
4
$ find . -name '*.md' | wc -l
5
$ shopt -s dotglob
$ md=(**/*.md); echo "$__{#md[@]}"
5
~~~

**ليه كده:** [[globstar]] بيخلّي [[**]] يدخل كل الفولدرات اللي جوه، بس الـ glob عمومًا بيتجاهل الأسامي اللي بتبدأ بنقطة، فـ [[.notes/secret.md]] مدخلش (4). find مبيفرّقش (5). [[dotglob]] بيخلّي الـ glob يشوف المخفي، فبقوا 5.

**الغلطة الشائعة:** تعتمد على [[**]] في سكربت باك أب وتفتكر إنه جاب كل حاجة، والفولدرات المخفية (زي [[.config]] و [[.ssh]]) مدخلتش. لو محتاج كل حاجة: find، أو [[dotglob]] وانت عارف. و [[globstar]] جه في bash 4، فعلى الماك (3.2) [[**]] بيتصرف زي [[*]] (حسب الدوكيومنتيشن؛ متجرّبش على ماك).` },
          ],
          flag: "script",
          mac: ["both", R`[[nullglob]] و [[nocaseglob]] شغالين في bash 3.2 بتاع الماك. أما [[globstar]] (اللي بيخلي [[**]] تدخل جوه الفولدرات) محتاج bash 4.`],
          deep: {
            why: "أغلب سكربتات الأتمتة لوب على ملفات: صور تتحوّل، ولوجات تتضغط، وملفات تتنقل. وأغلب الأخطاء فيها من حالتين: أسامي فيها مسافات، وفولدر مفيهوش ولا ملف. والحالتين ليهم حل ثابت.",
            how: R`النمط [[*.jpg]] الشيل بيفكه لأسامي الملفات، وكل اسم بيبقى عنصر لوحده حتى لو فيه مسافة، لأن الفك بيحصل بعد تقسيم الكلام. عشان كده [[for f in *.jpg]] أأمن من [[for f in $(ls *.jpg)]]، اللي بيقسم الأسامي على المسافات.

من غير nullglob، النمط اللي مطابقش بيفضل نص. الحل القديم سطر بيتأكد إن الملف موجود ([[-e]]) وإلا [[continue]] (في درس for)، و nullglob أنضف: النمط بيختفي من أساسه.

[[nocaseglob]] بيخلي المطابقة متفرقش بين كابيتال وسمول. و [[dotglob]] بيخلي [[*]] تمسك الملفات المخفية كمان. و [[globstar]] بيخلي [[**/*.jpg]] تدوّر في كل الفولدرات اللي جوه (bash 4 وأحدث). ولو محتاج تدوّر جوه فولدرات في سكربت، [[find]] أضمن (الدرس بعد الجاي).

و [[$__{#photos[@]}]] عدد العناصر، و [["$__{photos[@]}"]] كل عنصر لوحده (درس arrays).`,
            when: "أي سكربت بيلف على ملفات بنمط في فولدر واحد: تحويل صور، وضغط لوجات، وإعادة تسمية.",
            mistakes: R`[[$f]] من غير علامات تنصيص جوه اللوب، فاسم زي [[a b.JPG]] يبقى ملفين. و [[for f in $(ls)]]. وتشغيل nullglob في سكربت وبعدين أمر زي [[ls *.gif]] أو [[cat *.log]]: لو مفيش ملفات النمط بيختفي والأمر يشتغل من غير أسامي، فـ ls يعرض كل حاجة و cat يقعد مستني من الكيبورد.`
          },
          teach: R`## الفكرة

السكربت ده بيجمع الصور اللي في الفولدر في array، ولو مفيش يقول كده ويخرج، ولو فيه يلف عليهم. السطر المهم هو [[shopt]]: بيغيّر طريقة فك النجمة عشان حالة «مفيش ملفات» متطلعش صور وهمية. اتجرب في container أوبونتو 24.04 (bash 5.2) كيوزر عادي.

---

## ١. [[#!/usr/bin/env bash]]

الـ shebang: أول سطر بيقول للنظام يشغّل الملف بـ bash. و [[env]] بيدوّر على [[bash]] في الـ PATH، فيشتغل حتى لو bash متسطب في مكان تاني (زي الماك مع Homebrew).

---

## ٢. [[shopt -s nullglob nocaseglob]]

- [[shopt]] = shell options: اختيارات bash الداخلية.
- [[-s]] = set: شغّل. وعكسها [[-u]] = unset: اقفل.
- بعدها اسم اختيار أو أكتر.

الاتنين مقفولين افتراضيًا، و [[shopt]] من غير [[-s]] بيوريك الحالة:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ shopt nullglob nocaseglob
nullglob       	off
nocaseglob     	off
~~~

### [[nullglob]]: النمط اللي مطابقش يختفي

في فولدر فاضي، [[declare -p]] بيوريك الـ array اتعمل إزاي:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ فولدر فاضي)
$ a=(*.jpg *.png); declare -p a
declare -a a=([0]="*.jpg" [1]="*.png")
$ shopt -s nullglob
$ a=(*.jpg *.png); declare -p a
declare -a a=()
$ shopt -u nullglob
~~~

من غيره: عنصرين نصّهم نجمة. معاه: array فاضي.

### [[nocaseglob]]: من غير فرق بين كابيتال وسمول

بعد [[touch "a b.JPG" c.png notes.txt]] ومن غير nocaseglob (بس مع nullglob مقفول):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ touch "a b.JPG" c.png notes.txt
$ b=(*.jpg *.png); declare -p b
declare -a b=([0]="*.jpg" [1]="c.png")
~~~

[[*.jpg]] مامسكتش [[a b.JPG]] لأن النمط حساس للحروف. nocaseglob بيحل ده.

---

## ٣. [[photos=(*.jpg *.png)]]

- [[photos=( )]] بيعمل array، والأقواس العادية هي اللي بتقول «لستة».
- جواها نمطين، وكل واحد بيتفك لأسامي الملفات اللي تطابقه، وكل اسم عنصر لوحده حتى لو فيه مسافة.

---

## ٤. الشرط: العدد صفر؟

~~~bash
if [[ $__{#photos[@]} -eq 0 ]]; then
  echo "No photos here"
  exit 0
fi
~~~

### من جوه لبرة

| الحتة | معناها |
|---|---|
| [[photos[@] ]] | كل عناصر الـ array |
| [[#]] قبل الاسم | بيرجّع عدد العناصر بدل العناصر نفسها: «كام عنصر؟» |
| [[$__{ }]] | هات القيمة، والأقواس المعقوفة لازمة مع الـ arrays |
| [[-eq 0]] | يساوي صفر؟ ([[-eq]] = equal للأرقام) |
| [[then]] ... [[fi]] | الأوامر اللي بتتنفذ لو الشرط صح، و [[fi]] هي [[if]] بالمقلوب: نهايتها |

### جوه الـ if

[[echo "No photos here"]] وبعدها [[exit 0]]. صفر يعني نجاح، لأن فولدر مفيهوش صور مش غلطة. في الفولدر الفاضي:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ photos.sh هو المثال، فولدر فاضي)
$ bash photos.sh; echo "exit=$?"
No photos here
exit=0
~~~

و exit code صفر.

---

## ٥. اللوب

~~~bash
for f in "$__{photos[@]}"; do
  echo "Found: $f"
done
echo "Total: $__{#photos[@]}"
~~~

[["$__{photos[@]}"]] بعلامات التنصيص بيطلّع كل عنصر كلمة لوحده، فـ [[a b.JPG]] بيفضل اسم واحد. بعد الـ touch:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ photos.sh هو المثال)
$ touch "a b.JPG" c.png notes.txt
$ bash photos.sh
Found: a b.JPG
Found: c.png
Total: 2
~~~

[[notes.txt]] مش ظاهر لأنه مش jpg ولا png.

---

## ٦. من غير سطر shopt

مسحنا السطر وشغّلناه في فولدر مفيهوش صور:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ فولدر مفيهوش صور)
$ cat p2.sh
#!/usr/bin/env bash
photos=(*.jpg *.png)
if [[ $__{#photos[@]} -eq 0 ]]; then
  echo "No photos here"
  exit 0
fi
for f in "$__{photos[@]}"; do
  echo "Found: $f"
done
echo "Total: $__{#photos[@]}"
$ bash p2.sh
Found: *.jpg
Found: *.png
Total: 2
~~~

العدد طلع ٢ مش صفر، فالـ if اتعدّى واللوب لف على اسمين مش موجودين. ده بالظبط اللي nullglob بيمنعه.

---

## ليه nullglob للسكربت بس؟

في نفس الشيل بعد [[shopt -s nullglob]]، كتبنا [[ls *.gif]] في فولدر مفيهوش gif:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ فولدر فيه p2.sh بس)
$ shopt -s nullglob; ls *.gif
p2.sh
$ shopt -u nullglob; ls *.gif
ls: cannot access '*.gif': No such file or directory
~~~

النمط اختفى، فالأمر بقى [[ls]] لوحدها وعرض كل الملفات. ولما قفلناه، نفس الأمر اشتكى إن [[*.gif]] مش موجود. في السكربت الاختيار بيموت مع السكربت، إنما في الترمنال بيفضل شغال لحد ما تقفله بـ [[shopt -u nullglob]].

---

## باقي خيارات الـ glob: [[dotglob]] و [[globstar]] و [[extglob]] و [[failglob]]

فولدر [[g]] فيه [[x.txt]] و [[.hidden.txt]] و [[IMG.JPG]] و [[pic.jpg]]، وجواه [[a/y.txt]] و [[a/b/z.txt]] و [[a/b/z.log]]:

~~~text اتشغّل فعلًا (نفس تشغيلة الجدول اللي فوق)
ali@lab:~/x$ mkdir -p g/a/b; touch g/x.txt g/a/y.txt g/a/b/z.txt g/a/b/z.log g/.hidden.txt g/IMG.JPG g/pic.jpg
ali@lab:~/x$ cd g; echo *.txt; shopt -s dotglob; echo *.txt; shopt -u dotglob
x.txt
.hidden.txt x.txt
ali@lab:~/x$ shopt -s globstar; echo **/*.txt; shopt -u globstar; echo **/*.txt
a/b/z.txt a/y.txt x.txt
a/y.txt
ali@lab:~/x$ shopt -s extglob; echo !(*.txt); echo *.@(jpg|JPG); echo a/b/z.+(txt|log)
/tmp/lab.sh: eval: line 1: syntax error near unexpected token $__bt('
/tmp/lab.sh: eval: line 1: $__btshopt -s extglob; echo !(*.txt); echo *.@(jpg|JPG); echo a/b/z.+(txt|log)'
ali@lab:~/x$ shopt -s extglob
ali@lab:~/x$ echo !(*.txt)
IMG.JPG a pic.jpg
ali@lab:~/x$ echo *.@(jpg|JPG); echo a/b/z.+(txt|log)
IMG.JPG pic.jpg
a/b/z.log a/b/z.txt
ali@lab:~/x$ echo ?(x).txt; echo *(a)
x.txt
a
ali@lab:~/x$ shopt -s nocaseglob; echo *.jpg; shopt -u nocaseglob
IMG.JPG pic.jpg
ali@lab:~/x$ echo *.pdf; shopt -s failglob; echo *.pdf; echo "same line"
*.pdf
/tmp/lab.sh: line 1: no match: *.pdf
ali@lab:~/x$ shopt -u failglob; echo *.pdf
*.pdf
ali@lab:~/x$ shopt -s nocasematch; [[ YES == yes ]] && echo match; shopt -u nocasematch
match
ali@lab:~/x$ cd ..
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[shopt -s dotglob]] | [[*]] يمسك الملفات المخفية (اللي بتبدأ بـ [[.]]) كمان: [[.hidden.txt]] ظهر |
| [[shopt -s globstar]] | [[**/]] = أي عدد فولدرات جوه بعض: [[**/*.txt]] لقى الـ 3. من غيره [[**]] زي [[*]] فلقى [[a/y.txt]] بس. بديل بسيط لـ [[find -name]] |
| [[shopt -s extglob]] | patterns زيادة. لازم يتفعّل في **سطر قبل** السطر اللي بيستخدمها: نفس السطر = [[syntax error]] لأن bash بيقرا السطر كله الأول |
| [[!(*.txt)]] | كل حاجة **ماعدا** اللي بيطابق |
| [[*.@(jpg\|JPG)]] | واحد بالظبط من الاختيارات |
| [[+(txt\|log)]] | مرة أو أكتر |
| [[?(x).txt]] | صفر أو مرة: [[x.txt]] (أو [[.txt]] لو موجود) |
| [[*(a)]] | صفر أو أكتر من [[a]] |
| [[shopt -s nocaseglob]] | الـ glob مبيفرقش بين كابيتال وسمول: [[*.jpg]] مسك [[IMG.JPG]] |
| [[shopt -s failglob]] | لو الـ glob مالقاش حاجة = خطأ ([[no match]]) وباقي السطر مابيتنفذش. العادي إنه يسيب [[*.pdf]] نص زي ما هو، فأمر زي [[rm *.pdf]] بيدوّر على ملف اسمه حرفيًا [[*.pdf]] ويطلع خطأ محيّر بدل ما يقولك «مفيش ملفات» |
| [[shopt -s nocasematch]] | [[[[ == ]]]] و [[case]] مبيفرقوش بين كابيتال وسمول: [[YES == yes]] نجح |

## الخلاصة

| الاختيار | بيعمل إيه |
|---|---|
| [[shopt -s nullglob]] | النمط اللي مطابقش يختفي بدل ما يفضل نص |
| [[shopt -s nocaseglob]] | النمط ميفرّقش بين الحروف الكبيرة والصغيرة، فـ [[*.jpg]] تمسك [[.JPG]] كمان |
| [[shopt -u ...]] | u يعني unset: يقفل الاختيار ويرجّع سلوك bash العادي |
| [[$__{#arr[@]}]] | عدد العناصر اللي في الـ array، ويبقى صفر لو مفيش ملفات |
| [["$__{arr[@]}"]] | كل عنصر لوحده |

والماك: [[nullglob]] و [[nocaseglob]] موجودين في bash 3.2، و [[globstar]] لأ (من الـ bash man page، مش متجرّب هنا).`,
          lines: [
            "[[shopt -s]] بيشغّل (set) اختيارين في bash: [[nullglob]] يخلي أي نمط مطابقش ولا ملف يختفي خالص بدل ما يفضل نص زي [[*.jpg]]، و [[nocaseglob]] يخلي [[*.jpg]] تمسك [[photo.JPG]] كمان. الاختيارات دي بتأثر على السكربت ده بس، مش على الترمنال بتاعك.",
            "الأقواس بتعمل array: الشيل بيفك [[*.jpg]] و [[*.png]] لأسامي الملفات، وكل اسم بيبقى عنصر لوحده حتى لو فيه مسافة. ولأن nullglob شغال، لو مفيش صور الـ array بيبقى فاضي فعلًا (صفر عناصر)، مش فيه النص [[*.jpg]].",
            "[[${#photos[@]}]] معناها «كام عنصر في الـ array؟» ([[#]] قبل الاسم = العدد)، و [[-eq 0]] بتقارنه بصفر كرقم. يعني السؤال: مفيش ولا صورة؟ لو العدد صفر، الأوامر اللي بعد [[then]] هي اللي بتتنفذ.",
            "رسالة واضحة لليوزر إن الفولدر مفيهوش صور، بدل ما السكربت يسكت ومحدش يعرف حصل إيه.",
            "اقفل السكربت هنا بكود [[0]] (نجاح)، لأن فولدر مفيهوش صور حالة عادية مش غلطة، وأي سكربت تاني أو cron بيشغّله مش هيفتكر إن فيه مشكلة. من غير [[exit]] كان هيكمّل ويطبع [[Total: 0]].",
            "[[fi]] بتقفل الـ [[if]] (هي [[if]] بالمقلوب). لو فيه صور، الشيل بيعدّي الشرط ويكمّل من هنا.",
            "لف على كل عناصر الـ array واحد واحد في [[f]]. [[\"${photos[@]}\"]] بعلامات التنصيص بتطلع كل عنصر كلمة لوحده، فصورة اسمها [[my cat.jpg]] تفضل اسم واحد؛ من غير التنصيص كانت هتتقسم لـ [[my]] و [[cat.jpg]].",
            "اطبع اسم كل صورة لقيتها، زي [[Found: b.jpg]]. ده مكان الشغل الحقيقي: هنا تحط أمر تصغير الصورة أو نقلها.",
            "قفلة اللوب: بعد ما يلف على كل الصور يكمّل للسطر الأخير.",
            "اطبع عدد الصور كلها بنفس [[${#photos[@]}]] اللي استخدمناها في الشرط. الـ array فاكر عناصره، فمش محتاج عدّاد تزوّده جوه اللوب."
          ],
          sol: R`في الفولدر الفاضي: [[No photos here]]. بعد الـ touch: [[Found: a b.JPG]] و [[Found: c.png]] و [[Total: 2]]. الـ JPG الكابيتال اتمسكت بسبب nocaseglob، و [[a b.JPG]] فضلت اسم واحد بسبب علامات التنصيص، و notes.txt مش صورة.

ومن غير سطر shopt في فولدر فاضي: [[Found: *.jpg]] و [[Found: *.png]] و [[Total: 2]]. السكربت افتكر إن فيه صورتين اسمهم نجمة، ولو كان بيعمل حاجة عليهم كان هيطلّع errors غريبة. ده بالظبط اللي nullglob بيمنعه.`,
          ref: [
            { t: R`bash(1): The Shopt Builtin (nullglob و globstar و dotglob و nocaseglob) و Pathname Expansion`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`glob(7)`, url: "https://man7.org/linux/man-pages/man7/glob.7.html" },
          ],
          pre: [
            "bash/for",
            "bash/tar",
          ],
        },
        {
          cmd: "while read",
          title: "اقرا ملف سطر سطر",
          desc: R`[[while read]] بيقرا ملف سطر سطر، وينفّذ اللي جوه اللوب لكل سطر، ولما الملف يخلص اللوب يقف لوحده. مفيد لما عندك لستة في ملف: دومينات، أو سيرفرات، أو يوزرز.

[[< servers.txt]] بعد [[done]] بيخلي الملف هو مدخل اللوب كله. و [[IFS=]] (فاضي) قبل [[read]] بيمنعه يشيل المسافات من أول وآخر السطر، و [[-r]] بيخلي الـ backslash زي ما هو، فالسطر يتقري بالظبط. و [[host]] اسم المتغير اللي فيه السطر في كل لفة.

متستخدمش [[for line in $(cat file)]]: ده بيقسم على المسافات مش السطور. وفي المثال [[ping -c 1 -W 2]] يعني مرة واحدة واستنى ثانيتين بس، و [[> /dev/null]] يرمي ناتج ping عشان نطبع إحنا up أو DOWN.`,
          example: R`while IFS= read -r host; do
  if ping -c 1 -W 2 "$host" > /dev/null; then
    echo "$host up"
  else
    echo "$host DOWN"
  fi
done < servers.txt`,
          try: "اكتب 3 دومينات في servers.txt (منهم واحد غلط) وشغّله.",
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** اطبع اليوزرز اللي الـ shell بتاعهم [[/bin/bash]] من [[/etc/passwd]] بـ [[while IFS=: read -r u _ _ _ _ _ sh]].`, done: R`فيه سطر [[root /bin/bash]]، وعدد السطور نفس [[grep -c ':/bin/bash$' /etc/passwd]].`, sol: R`~~~bash
while IFS=: read -r u _ _ _ _ _ sh; do [[ $sh == /bin/bash ]] && echo "$u $sh"; done < /etc/passwd
grep -c ':/bin/bash$' /etc/passwd
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ while IFS=: read -r u _ _ _ _ _ sh; do [[ $sh == /bin/bash ]] && echo "$u $sh"; done < /etc/passwd
root /bin/bash
ubuntu /bin/bash
ali /bin/bash
$ grep -c ':/bin/bash$' /etc/passwd
3
~~~

**ليه كده:** [[/etc/passwd]] سبع خانات مفصولة بـ [[:]]. [[IFS=:]] بيخلي read يقسم عليها، و [[u]] الأولى، والخمسة [[_]] بنرميهم، و [[sh]] السابعة. [[-r]] عشان أي [[\]] في السطر متتقريش escape. والعدد 3 زي grep.

**الغلطة الشائعة:** تكتب متغيرات أقل من الخانات: [[read -r u sh]]. read بيحط **كل الباقي** في آخر متغير، والشرط عمره ما هيبقى صح:

~~~text اتشغّل فعلًا (ترمنال bash، أول سطر في passwd)
$ IFS=: read -r u sh < /etc/passwd; echo "u=$u sh=$sh"
u=root sh=x:0:0:root:/root:/bin/bash
~~~

 عدد المتغيرات لازم يغطي لحد الخانة اللي عايزها.` },
            { lvl: 'تطبيق', t: R`**مسألة:** [[users.csv]] أول سطر فيه [[name,email]]، وفي النص سطر فاضي، وآخر سطر من غير newline (اعمله بـ [[printf]]). اطبع [[Ali <ali@example.com>]] لكل يوزر.`, done: R`الـ header والسطر الفاضي مبيتطبعوش، وآخر يوزر بيتطبع. ولو شلت [[|| [ -n "$name" ] ]] بعد read، آخر سطر بيضيع من غير أي error.`, sol: R`~~~bash csv-names.sh
#!/usr/bin/env bash
# csv-names.sh FILE: "name,email" lines -> "Name <email>", skipping the header and empty lines
n=0
while IFS=, read -r name email || [ -n "$name" ]; do
  n=$((n + 1))
  [[ $n -eq 1 || -z $name ]] && continue
  echo "$name <$email>"
done < "$1"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ users.csv فيه header وسطر فاضي وآخر سطر من غير newline: cat -A بيبين $ آخر كل سطر إلا الأخير)
$ cat -A users.csv; echo
name,email$
Ali,ali@example.com$
$
Mona,mona@example.com$
Sara,sara@example.com
$ bash csv-names.sh users.csv
Ali <ali@example.com>
Mona <mona@example.com>
Sara <sara@example.com>
~~~

**ليه كده:**
- [[IFS=, read -r name email]] بيقسم على الفاصلة.
- [[n=$((n + 1))]] عدّاد السطور، والشرط [[$n -eq 1 || -z $name]] مع [[&& continue]] بيعدّي الـ header والسطر الفاضي.
- [[|| [ -n "$name" ] ]]: read بيقرا آخر سطر عادي، بس لأنه ملقاش newline بيرجع 1، فاللوب كان هيقف قبل ما يطبعه. الشرط ده بيقول «كمّل لو read قرا حاجة حتى لو رجّع 1».

**الغلطة اللي حصلت:** من غير الشرط، Sara اختفت من غير أي رسالة:

~~~text اتشغّل فعلًا (نفس الفولدر، csv-names.v1.sh)
$ diff csv-names.v1.sh csv-names.sh
4c4
< while IFS=, read -r name email; do
---
> while IFS=, read -r name email || [ -n "$name" ]; do
$ bash csv-names.v1.sh users.csv
Ali <ali@example.com>
Mona <mona@example.com>
~~~

الملفات اللي بتتعمل من Excel أو بإيد في محرر ويندوز كتير بتيجي كده.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[seq 5 > l.txt]]. توقّع كل [[echo]] هيطبع كام: [[c=0; cat l.txt | while read -r x; do c=$((c+1)); done; echo $c]]، وبعدين نفس اللوب بـ [[done < l.txt]].`, done: R`الأولى طبعت 0 والتانية 5: اللوب اللي بعد [[|]] بيشتغل في shell فرعي، فـ [[c]] اتغيّر هناك ومات معاه. [[done < ملف]] بيشغّل اللوب في نفس الشيل. (و [[shopt -s lastpipe]] في سكربت بيخلّي النسخة الأولى تشتغل كمان.)`, sol: R`~~~bash
seq 5 > l.txt
c=0; cat l.txt | while read -r x; do c=$((c+1)); done; echo $c
c=0; while read -r x; do c=$((c+1)); done < l.txt; echo $c
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash، وبعدين سكربت فيه shopt -s lastpipe)
$ seq 5 > l.txt
$ c=0; cat l.txt | while read -r x; do c=$((c+1)); done; echo $c
0
$ c=0; while read -r x; do c=$((c+1)); done < l.txt; echo $c
5
$ cat lp.sh; bash lp.sh
shopt -s lastpipe
c=0; cat l.txt | while read -r x; do c=$((c+1)); done; echo $c
5
~~~

**ليه كده:** كل جزء في pipe بيشتغل في shell فرعي. اللوب اللي بعد [[|]] زوّد [[c]] بتاعه لحد 5، وأول ما خلص الـ shell الفرعي مات بنسخته، و [[echo]] في الشيل الأصلي لقى 0. مع [[done < l.txt]] مفيش pipe، فاللوب في نفس الشيل. و [[shopt -s lastpipe]] بيخلّي آخر جزء في الـ pipe يشتغل في الشيل الأصلي (شغال لما job control مقفول، يعني في سكربت؛ حسب man bash).

**الغلطة الشائعة:** تكتب [[find ... | while read f; do count=...; done]] وتطبع [[count]] بعد اللوب فتلاقيه صفر. الحل اللي هتشوفه في درس «find -print0 | while read»: [[done < <(find ...)]].` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** لستة ٥ سطور، وجوه اللوب أمر بيقرا من stdin (زي [[wc -l > /dev/null]]، أو [[ssh]] في الحقيقة). عدّ اللوب لف كام مرة، وبعدين صلّحه.`, done: R`من غير تصليح بيطبع أول سطر بس، لأن الأمر اللي جوه أكل باقي اللستة من stdin. بعد [[< /dev/null]] على الأمر اللي جوه (أو [[ssh -n]]) بيطبع الخمسة.`, sol: R`~~~bash
printf "%s\n" one two three four five > list.txt
n=0; while read -r x; do n=$((n+1)); echo "item: $x"; wc -l > /dev/null; done < list.txt; echo "loops: $n"
n=0; while read -r x; do n=$((n+1)); echo "item: $x"; wc -l < /dev/null > /dev/null; done < list.txt; echo "loops: $n"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ printf "%s\n" one two three four five > list.txt
$ n=0; while read -r x; do n=$((n+1)); echo "item: $x"; wc -l > /dev/null; done < list.txt; echo "loops: $n"
item: one
loops: 1
$ n=0; while read -r x; do n=$((n+1)); echo "item: $x"; wc -l < /dev/null > /dev/null; done < list.txt; echo "loops: $n"
item: one
item: two
item: three
item: four
item: five
loops: 5
~~~

**ليه كده:** [[< list.txt]] بيخلّي stdin بتاع اللوب كله هو الملف. read قرا [[one]]، وبعدين [[wc -l]] (اللي بيقرا من stdin لما ميتديلوش ملف) ورث نفس الـ stdin وقرا الأربع سطور الباقيين، فـ read ملقاش حاجة واللوب وقف بعد لفة واحدة. [[< /dev/null]] على الأمر اللي جوه بيديله stdin فاضي خاص بيه، فاللستة فضلت لـ read.

**الغلطة الشائعة:** [[ssh]] جوه لوب على لستة سيرفرات: ssh بيقرا stdin عشان يبعته للسيرفر، فبيبلع باقي اللستة ويتعمل على أول سيرفر بس. الحل [[ssh -n]] (زي [[< /dev/null]]، من man ssh) أو تقرا اللستة من file descriptor تاني (رقم 3) فـ stdin يفضل للأوامر اللي جوه. هنا stdin جاي من pipe و [[cat]] جوه اللوب بيقراه فعلًا:

~~~text اتشغّل فعلًا (نفس الفولدر، list.txt فيه ٥ سطور)
$ printf "x\ny\n" | { n=0; while read -r x; do n=$((n+1)); cat > /dev/null; done < list.txt; echo "loops: $n"; }
loops: 1
$ printf "x\ny\n" | { n=0; while read -r x <&3; do n=$((n+1)); cat > /dev/null; done 3< list.txt; echo "loops: $n"; }
loops: 5
~~~` },
            { lvl: 'تحدي', t: R`**محاكاة:** طابور شغل: [[queue.txt]] فيه [[a]] و [[b]] و [[c]]. اللوب بيقرا كل شغلانة، ولو موجودة في [[done.log]] ([[grep -qx]]) يطبع [[skip]]، ولو لأ يطبع [[processing]] ويكتبها في [[done.log]]. شغّله مرتين.`, done: R`أول مرة: [[processing a]] و [[processing b]] و [[processing c]]. تاني مرة: [[skip a]] و [[skip b]] و [[skip c]] ومفيش حاجة اتعملت تاني. ولو وقفته في النص وشغّلته تاني بيكمّل من اللي فاضل: ده نفس شكل سكربتات الـ migration والاستيراد.`, sol: R`~~~bash queue.sh
#!/usr/bin/env bash
# queue.sh: run every job in queue.txt once; jobs already in done.log are skipped
touch done.log
while IFS= read -r job; do
  if grep -qx -- "$job" done.log; then
    echo "skip $job"
  else
    echo "processing $job"
    sleep 0.3                    # the real work would be here
    echo "$job" >> done.log
  fi
done < queue.txt
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ queue.txt فيه a و b و c، وكل شغلانة بتاخد 0.3 ثانية)
$ bash queue.sh
processing a
processing b
processing c
$ bash queue.sh
skip a
skip b
skip c
$ rm done.log; timeout 0.5 bash queue.sh; echo "exit=$?"; cat done.log
processing a
processing b
exit=124
a
$ bash queue.sh
skip a
processing b
processing c
~~~

**ليه كده:**
- [[grep -qx -- "$job" done.log]]: [[-x]] السطر كله لازم يطابق، فـ [[a]] متتلخبطش مع [[ab]]. و [[-q]] من غير طباعة.
- الشغلانة بتتكتب في [[done.log]] **بعد** ما تخلص، مش قبل.
- التشغيلة التالتة وقفناها بـ [[timeout 0.5]] في النص (exit 124): [[a]] خلصت واتكتبت، و [[b]] كانت شغالة ومتكتبتش. التشغيلة الرابعة عدّت [[a]] وعملت [[b]] من الأول و [[c]]. ده بالظبط شكل سكربتات الـ migration: اللي خلص مبيتعادش، واللي اتقطع بيتعاد كامل.

**الغلطة الشائعة:** تكتب الشغلانة في [[done.log]] قبل ما تعملها (عشان «متتعملش مرتين»). لو السكربت وقع في النص الشغلانة متسجلة إنها خلصت وهي متعملتش، ومش هتتعمل تاني أبدًا.` },
          ],
          flag: "script",
          mac: [
            "diff",
            "على الماك [[-W]] في ping بالمللي ثانية مش بالثانية، فاكتب [[-W 2000]]، وإلا كل الدومينات هتطلع DOWN."
          ],
          deep: {
            why: "عندك ملف فيه لستة (دومينات، أو سيرفرات، أو يوزرز) وعايز تعمل حاجة لكل سطر.",
            how: R`[[while]] بيكرر طول ما الشرط بيرجع 0. و [[read]] بيقرا سطر واحد ويرجع 0، ولما الملف يخلص ميلاقيش سطور فيرجع 1، فاللوب يقف. يعني [[while read line]] معناها «طول ما فيه سطور، اقرا واحد».

و [[< servers.txt]] في آخر [[done]] بيخلي الملف كله هو مدخل اللوب.

و [[IFS=]] (فاضي) قبل [[read]] بيمنعه يشيل المسافات من أول وآخر السطر. و [[-r]] بيخلي أي backslash يتقري زي ما هو. الاتنين مع بعض بيخلوا السطر يتقري «زي ما هو بالظبط»، وده الشكل المتعارف عليه.

والفرق بينه وبين [[for]]: [[for]] بيقسم على المسافات، فسطر فيه كذا كلمة هيتقسم. [[while read]] بياخد السطر كامل.

وفي المثال [[ping -W 2]] بيستنى ثانيتين بس لكل دومين، عشان لو واحد واقع اللوب ميعلّقش.`,
            when: "تعدّي على لستة من ملف. تقرا ناتج أمر سطر سطر: [[docker ps --format '{{.Names}}' | while read name; do ...]].",
            mistakes: "[[for line in $(cat file)]]، فكل كلمة تبقى لفة لوحدها مش كل سطر. والملف لو آخر سطر مفيهوش سطر جديد في آخره، ممكن [[read]] ميقراهوش."
          },
          teach: R`## الفكرة

اللوب ده بياخد ملف [[servers.txt]] فيه دومين في كل سطر، ولكل سطر يعمل ping ويطبع up أو DOWN. هنفكه من برة لجوه: الأول الملف بيوصل للوب إزاي، وبعدين [[read]] بيقرا إزاي، وبعدين اللي جوه. اتجرب في container أوبونتو 24.04 متسطب فيه ping بـ [[apt install iputils-ping]] (الـ image الأساسية مفيهاش ping)، كيوزر عادي.

الملف اللي استخدمناه:

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه iputils-ping، bash 5.2.21، يوزر bob)
$ printf 'example.com\ngoogle.com\nnope.invalid\n' > servers.txt
$ cat servers.txt
example.com
google.com
nope.invalid
~~~

[[printf]] بيكتب النص، و [[\n]] سطر جديد، و [[>]] بيحط الناتج في الملف. يعني ٣ سطور، وآخرها سطر جديد.

---

## ١. [[done < servers.txt]]

[[<]] بتوجّه الملف لمدخل (stdin) حاجة. ولما تيجي بعد [[done]]، اللوب **كله** بيقرا من الملف. فكل مرة [[read]] بيتنادى بياخد السطر اللي عليه الدور.

---

## ٢. [[while IFS= read -r host]]

### [[while]]

بيكرر طول ما الأمر اللي بعده نجح (رجع 0). والأمر هنا [[read]].

### [[read host]]

بيقرا سطر واحد ويحطه في المتغير [[host]]. لما يلاقي سطر يرجع 0، ولما الملف يخلص يرجع 1، فاللوب يقف لوحده. جربناه على مدخل فيه سطر واحد:

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه iputils-ping، bash 5.2.21، يوزر bob)
$ printf 'a\n' | { read -r x; echo "r1=$? x=$x"; read -r x; echo "r2=$? x=[$x]"; }
r1=0 x=a
r2=1 x=[]
~~~

و [[$?]] هو exit code آخر أمر.

### [[-r]] و [[IFS=]]

عملنا ملف فيه سطر بمسافات في أوله و backslashes:

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه iputils-ping، bash 5.2.21، يوزر bob)
$ printf '   two  spaces C:\\new\\dir\n' > l.txt
$ cat l.txt
   two  spaces C:\new\dir
~~~

وقريناه بالـ ٣ أشكال:

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه iputils-ping، bash 5.2.21، يوزر bob)
$ read line < l.txt; echo "read line         [$line]"
read line         [two  spaces C:newdir]
$ read -r line < l.txt; echo "read -r line      [$line]"
read -r line      [two  spaces C:\new\dir]
$ IFS= read -r line < l.txt; echo "IFS= read -r      [$line]"
IFS= read -r      [   two  spaces C:\new\dir]
~~~

- من غير [[-r]] (raw)، [[read]] بيعتبر [[\]] حرف هروب ويشيله.
- [[IFS]] (Internal Field Separator) الحروف اللي read بيقسم بيها، وافتراضيًا مسافة و tab وسطر جديد، فبيشيل المسافات من أول وآخر السطر. [[IFS=]] من غير قيمة قبل الأمر معناها «فاضي، للأمر ده بس».

الاتنين مع بعض = السطر بيتقري زي ما هو بالظبط.

---

## ٣. [[if ping -c 1 -W 2 "$host" > /dev/null; then]]

| الحتة | معناها |
|---|---|
| [[ping]] | ابعت رسالة للجهاز ده واستنى رد |
| [[-c 1]] | count: رسالة واحدة بس، من غيرها ping بيفضل شغال |
| [[-W 2]] | wait: استنى الرد ثانيتين بالكتير |
| [["$host"]] | الدومين اللي اتقرا |
| [[> /dev/null]] | ارمي ناتج ping العادي. [[/dev/null]] «زبالة» بتبلع أي حاجة |

و [[if]] بيبص على exit code بتاع ping: 0 يعني رد فيبقى up، وأي رقم تاني DOWN. ناتج ping لوحده على الدومين الغلط:

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه iputils-ping، bash 5.2.21، يوزر bob)
$ ping -c 1 -W 2 nope.invalid; echo "exit=$?"
ping: nope.invalid: Temporary failure in name resolution
exit=2
~~~

و exit code بتاعه 2. ونص الرسالة بيختلف حسب الـ DNS اللي الجهاز بيسأله، إنما الـ exit code هو اللي الـ if بيبص عليه.

---

## ٤. التشغيل

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه iputils-ping، bash 5.2.21، يوزر bob؛ ping-loop.sh هو المثال)
$ bash ping-loop.sh
example.com up
google.com up
ping: nope.invalid: Temporary failure in name resolution
nope.invalid DOWN
~~~

سطر [[ping:]] ظهر رغم [[> /dev/null]] لأن الرسالة دي error، والـ errors بتروح لـ stderr، و [[>]] بتسكّت stdout بس. لو عايزها تختفي: [[> /dev/null 2>&1]].

---

## ليه مش [[for line in $(cat file)]]؟

على ملف فيه [[my server]] و [[web1]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه iputils-ping، bash 5.2.21، يوزر bob؛ printf بيطبع كل كلمة بين أقواس)
$ printf 'my server\nweb1\n' > s2.txt
$ printf "for:         "; for line in $(cat s2.txt); do printf " [%s]" "$line"; done; echo
for:          [my] [server] [web1]
$ printf "while read:  "; while IFS= read -r line; do printf " [%s]" "$line"; done < s2.txt; echo
while read:   [my server] [web1]
~~~

[[for]] بيقسم على المسافات، و [[while read]] بياخد السطر كامل.

---

## آخر سطر من غير newline

ملف اتكتب بـ [[printf 'a\nb']] (من غير [[\n]] في الآخر):

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه iputils-ping، bash 5.2.21، يوزر bob)
$ printf 'a\nb' > nt.txt
$ while IFS= read -r l; do echo "[$l]"; done < nt.txt
[a]
~~~

[[b]] ضاع، لأن read قراه بس رجع 1 (ملقاش آخر السطر)، فاللوب وقف قبل ما ينفذ. الحل المعروف:

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه iputils-ping، bash 5.2.21، يوزر bob)
$ while IFS= read -r l || [[ -n $l ]]; do echo "[$l]"; done < nt.txt
[a]
[b]
~~~

[[-n]] يعني «المتغير مش فاضي؟»، فلو read فشل بس جاب حاجة، اللفة بتكمل.

---

## الخلاصة

| الحتة | ليه |
|---|---|
| [[while ... done < file]] | اللوب كله بيقرا من الملف |
| [[read -r host]] | سطر في المتغير، والـ backslash زي ما هو |
| [[IFS=]] | المسافات اللي على الأطراف تفضل |
| [[ping -c 1 -W 2]] | محاولة واحدة، وثانيتين بالكتير |
| [[> /dev/null]] | يسكّت stdout بس |

وعلى الماك [[-W]] في ping بالمللي ثانية، فاكتب [[-W 2000]] (من الـ man page بتاعة ping على الماك، مش متجرّب هنا). و [[while read]] نفسه زي ما هو.`,
          lines: [
            "[[read]] بيقرا سطر واحد ويحطه في [[host]]، و [[while]] بتكرر طول ما [[read]] نجح، ولما الملف يخلص بيفشل فاللوب يقف. [[IFS=]] فاضية عشان المسافات اللي في أول وآخر السطر متتشالش، و [[-r]] عشان الـ backslash يفضل حرف عادي ومايتفهمش escape. وخلي بالك: لو آخر سطر في الملف مالوش newline، [[read]] بيفشل عليه فبيتعدّى.",
            "[[if]] هنا بيختبر نجاح الأمر نفسه مش مقارنة: [[ping]] بيبعت رسالة واحدة بس ([[-c 1]]) ويستنى الرد ثانيتين بالكتير ([[-W 2]])، ولو رد بيرجع 0 فالشرط يبقى صح. و [[> /dev/null]] بيرمي ناتج ping الطويل، والأخطاء (زي دومين غلط) لسه بتظهر لأنها على stderr.",
            "الجهاز رد: اطبع اسمه وجنبه [[up]]، زي [[google.com up]].",
            "[[else]] هي الفرع التاني: الأوامر اللي بعدها بتتنفذ لو ping فشل، يعني مفيش رد في الثانيتين أو الاسم مش موجود أصلًا.",
            "اطبع إن الجهاز ده واقع. [[DOWN]] بحروف كبيرة عشان عينك تمسكها بسرعة وسط لستة طويلة، ولو عايز الواقعين بس اعمل [[grep DOWN]] على الناتج.",
            "[[fi]] بتقفل الـ [[if]]، وبعدها اللوب بيرجع يقرا السطر اللي بعده.",
            "[[done]] بتقفل اللوب، و [[< servers.txt]] بتوصّل الملف للوب كله كـ stdin، فكل مرة [[read]] بيشتغل بياخد السطر اللي عليه الدور. الملف بيتفتح مرة واحدة للوب كله، مش مرة في كل لفة."
          ],
          sol: R`مع [[example.com]] و [[google.com]] و [[nope.invalid]] هتشوف [[example.com up]] و [[google.com up]]، وبعدين سطر من ping نفسه [[ping: nope.invalid: Name or service not known]] وتحته [[nope.invalid DOWN]]. رسالة ping ظهرت لأن [[> /dev/null]] بيسكّت stdout بس؛ لو عايزها تختفي زوّد [[2>&1]].

لو كل حاجة طلعت DOWN: يا إما الشبكة بتمنع ping (ICMP)، يا إما انت على الماك و [[-W 2]] هناك بالمللي ثانية، فاكتب [[-W 2000]]. ولو آخر دومين ماتفحصش خالص، يبقى الملف مفيهوش سطر جديد في آخره، و [[read]] بيفشل على آخر سطر ناقص؛ nano بيحط السطر ده لوحده، أو ضيفه بـ Enter في آخر الملف.`,
          solCode: R`printf 'example.com\ngoogle.com\nnope.invalid\n' > servers.txt
while IFS= read -r host; do
  if ping -c 1 -W 2 "$host" > /dev/null; then
    echo "$host up"
  else
    echo "$host DOWN"
  fi
done < servers.txt`,
          ref: [
            { t: R`bash(1): while و read (-r و IFS و -d) و lastpipe`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: read`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/read.html" },
            { t: R`ssh(1): -n`, url: "https://man7.org/linux/man-pages/man1/ssh.1.html" },
          ],
          pre: [
            "bash/read",
            "bash/for",
            "bash/|",
          ],
        },
        {
          cmd: "find -print0 | while read",
          title: "لوب على ملفات جوه كل الفولدرات بأمان",
          desc: R`لما الملفات جوه فولدرات جوه فولدرات، اللوب على [[*]] مش كفاية ومحتاج [[find]]. والطريقة الآمنة إنك تخلي find يفصل الأسامي بحرف خاص اسمه NUL بدل السطر الجديد، وتقرا بنفس الحرف، فأي اسم فيه مسافة أو حتى سطر جديد يوصل صح.

[[-print0]] في find بيطبع كل اسم وبعده NUL. و [[read -d '']] بيقرا لحد NUL بدل آخر السطر، و [[IFS=]] و [[-r]] بيخلوا الاسم يوصل بالظبط (زي درس while read). و [[< <(find ...)]] بيدّي ناتج find للوب: [[<( )]] بيخلي ناتج الأمر يبان كأنه ملف، و [[<]] بتقرا منه.

ليه مش [[find ... | while read]]؟ لأن الـ pipe بيشغّل اللوب في shell تاني (subshell)، فأي متغير بتغيّره جواه، زي العدّاد، بيضيع بعد اللوب. ولو مش محتاج متغيرات، [[find ... -exec أمر {} +]] أبسط.`,
          example: R`#!/usr/bin/env bash
count=0
while IFS= read -r -d '' f; do
  echo "Large file: $f ($(du -h "$f" | cut -f1))"
  count=$((count + 1))
done < <(find . -type f -size +1M -print0)
echo "Total: $count"`,
          try: R`في فولدر تجربة اعمل [[mkdir "sub dir"]] و [[head -c 2000000 /dev/zero > "sub dir/big file.bin"]] وشغّل السكربت. وبعدين غيّر آخر سطرين في اللوب لـ [[find ... | while ...]] وشوف الـ Total.`,
          practice: [
            { lvl: 'سريع', t: R`عدّ ملفات [[.log]] في فولدر فيه فولدرات فرعية بأسامي فيها مسافات بالطريقة دي، وقارن بـ [[find . -name '*.log' | wc -l]].`, done: R`الـ Total بتاعك نفس رقم wc بالظبط، حتى في الفولدر اللي اسمه فيه مسافة.`, sol: R`~~~bash count-logs.sh
#!/usr/bin/env bash
# count-logs.sh: count *.log files under the current folder, safe for any file name
count=0
while IFS= read -r -d '' f; do
  count=$((count + 1))
done < <(find . -name '*.log' -print0)
echo "Total: $count"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ فولدر "app logs" فيه فولدر old، وملف اسمه "my notes.log")
$ bash count-logs.sh
Total: 4
$ find . -name '*.log' | wc -l
4
~~~

**ليه كده:** [[-print0]] بيفصل الأسامي بالبايت صفر (الحرف الوحيد اللي مينفعش يبقى في اسم ملف)، و [[read -d '']] بيقرا لحد البايت ده، و [[IFS=]] مبيشيلش مسافات من الأول والآخر، و [[-r]] مبيلمسش [[\]]. و [[< <(find ...)]] (process substitution) بدل pipe عشان [[count]] يفضل في نفس الشيل (التمرين التالت في «while read»).

**الغلطة الشائعة:** تفتكر [[wc -l]] بيعد ملفات. هو بيعد سطور، واسم ملف فيه newline (مسموح على Linux) بيتعد مرتين:

~~~text اتشغّل فعلًا (نفس الفولدر بعد ملف اسمه فيه سطر جديد)
$ bash count-logs.sh; find . -name '*.log' | wc -l
Total: 5
6
~~~` },
            { lvl: 'تطبيق', t: R`صلّح صلاحيات موقع: كل ملف جوه [[site/]] صلاحياته مش 644 ([[find site -type f ! -perm 644 -print0]]) خلّيه 644 واطبع اسمه.`, done: R`الملفات اللي اتغيرت بس هي اللي اتطبعت، و [[find site -type f ! -perm 644 | wc -l]] بعدها بيطبع [[0]]، والتشغيلة التانية مبتطبعش حاجة.`, sol: R`~~~bash fix-site-perms.sh
#!/usr/bin/env bash
# fix-site-perms.sh: every file under site/ gets mode 644; prints only what it changed
while IFS= read -r -d '' f; do
  chmod 644 -- "$f"
  echo "fixed: $f"
done < <(find site -type f ! -perm 644 -print0)
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ site فيه ملف 755 وملف 600 والباقي 644)
$ ls -l site/about.html site/css/site.css
-rwxr-xr-x 1 ali ali 0 Dec 23 22:18 site/about.html
-rw------- 1 ali ali 0 Dec 23 22:18 site/css/site.css
$ bash fix-site-perms.sh
fixed: site/about.html
fixed: site/css/site.css
$ find site -type f ! -perm 644 | wc -l
0
$ bash fix-site-perms.sh; echo "(second run done)"
(second run done)
~~~

**ليه كده:** [[! -perm 644]] بيطلّع الملفات اللي صلاحياتها **مش** 644 بالظبط بس، فاللوب بيلمس اللي محتاج بس وبيطبع اسمه. التشغيلة التانية find مطلّعش حاجة فاللوب ملفّش. و [[--]] قبل [["$f"]] عشان ملف اسمه بيبدأ بـ [[-]].

**الغلطة الشائعة:** تعمل [[chmod -R 644 site]]. ده بيشيل x من **الفولدرات** كمان، والفولدر من غير x محدش يقدر يدخله. chmod شال x من [[site]] نفسه الأول، فمقدرش يدخل جواه يكمّل، والموقع كله بقى مقفول (اللي بيقدّم الموقع هيرد بـ 403):

~~~text اتشغّل فعلًا (نفس الفولدر، وبعدين الإصلاح)
$ chmod -R 644 site; ls -ld site/css; cat site/css/site.css; echo "exit=$?"
chmod: cannot access 'site/about.html': Permission denied
chmod: cannot access 'site/img': Permission denied
chmod: cannot access 'site/css': Permission denied
chmod: cannot access 'site/index.html': Permission denied
ls: cannot access 'site/css': Permission denied
cat: site/css/site.css: Permission denied
exit=1
$ chmod 755 site; ls -ld site site/css; cat site/css/site.css; echo "exit=$?"
drwxr-xr-x 4 ali ali 4096 Dec 23 22:18 site
drwxr-xr-x 2 ali ali 4096 Dec 23 22:18 site/css
exit=0
~~~

عشان كده [[-type f]] للملفات بس، والفولدرات لوحدها 755 بـ [[-type d]].` },
            { lvl: 'تحدي', t: R`غيّر كل مسافة لـ [[-]] في أسامي الملفات والفولدرات جوه [[r/]] في كل المستويات، بـ [[find r -depth -name '* *' -print0]]، والتغيير على الجزء الأخير من المسار بس ([[$__{p##*/}]] و [[$__{p%/*}]] من الوحدة اللي فاتت).`, done: R`[[find r -name '* *']] مبيطبعش حاجة، وعدد الملفات قبل وبعد زي ما هو. ومن غير [[-depth]] الفولدر بيتغير اسمه قبل اللي جواه، و mv بيقول [[cannot stat]] على المسار القديم.`, sol: R`~~~bash despace.sh
#!/usr/bin/env bash
# despace.sh DIR: spaces -> - in every file and folder name under DIR (deepest first)
while IFS= read -r -d '' p; do
  dir=$__{p%/*}
  base=$__{p##*/}
  mv -n -- "$p" "$dir/$__{base// /-}"
done < <(find "$1" -depth -name '* *' -print0)
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali: النسخة من غير -depth الأول على r، وبعدين r من جديد بالنسخة الصح)
$ find r | sort; find r -type f | wc -l
r
r/My Docs
r/My Docs/Old Files
r/My Docs/Old Files/c d.txt
r/My Docs/a b.txt
r/ok.txt
3
$ bash despace.v1.sh r
mv: cannot stat 'r/My Docs/a b.txt': No such file or directory
mv: cannot stat 'r/My Docs/Old Files': No such file or directory
mv: cannot stat 'r/My Docs/Old Files/c d.txt': No such file or directory
$ find r | sort
r
r/My-Docs
r/My-Docs/Old Files
r/My-Docs/Old Files/c d.txt
r/My-Docs/a b.txt
r/ok.txt
$ bash despace.sh r
$ find r | sort; find r -name '* *'; find r -type f | wc -l
r
r/My-Docs
r/My-Docs/Old-Files
r/My-Docs/Old-Files/c-d.txt
r/My-Docs/a-b.txt
r/ok.txt
3
~~~

**ليه كده:**
- [[-depth]] بيخلّي find يطبع اللي جوه الفولدر **قبل** الفولدر نفسه، فبنغيّر [[c d.txt]] الأول وبعدين [[Old Files]] وبعدين [[My Docs]]، والمسارات اللي معانا لسه صح.
- [[dir=$__{p%/*}]] و [[base=$__{p##*/}]]: بنغيّر الجزء الأخير بس. لو غيّرنا المسار كله كنا هنحاول ننقل لفولدر مش موجود لسه.
- [[mv -n]] عشان لو [[a-b.txt]] موجود قبل كده منكتبش فوقه.

في النسخة البايظة find طبع [[r/My Docs]] الأول، فاتغير اسمه، وكل المسارات اللي بعده ([[r/My Docs/...]]) بقت مش موجودة: ٣ [[cannot stat]] وملفات فضلت بمسافات. بعد النسخة الصح [[find r -name '* *']] مطبعش حاجة والعدد 3 زي ما هو.

**الغلطة الشائعة:** تجرّب سكربت بيغيّر أسامي على فولدرك الحقيقي على طول. اعمل نسخة ([[cp -a]]) أو زوّد وضع تجربة بيطبع [[mv]] من غير ما ينفّذ (المشروع الأخير في الوحدة).` },
          ],
          flag: "script",
          mac: ["both", R`[[-print0]] و [[read -d '']] شغالين على الماك. بس [[find]] هناك لازم تديله فولدر البداية صريح ([[find .]] مش [[find]] لوحدها).`],
          deep: {
            why: "سكربتات كتير بتشتغل على شجرة فولدرات كاملة: كل الصور في مشروع، أو كل اللوجات في كل التطبيقات. وأسامي الملفات ممكن يبقى فيها أي حرف إلا [[/]] و NUL، فالطريقة الوحيدة اللي متتكسرش أبدًا هي NUL كفاصل.",
            how: R`[[find]] (درسه في المستوى ٢) بيمشي في كل الفولدرات. افتراضيًا بيطبع كل اسم في سطر، ودي مشكلة لو اسم فيه سطر جديد. [[-print0]] بيحط NUL بعد كل اسم، وده الحرف الوحيد اللي مستحيل يبقى جوه اسم ملف.

[[read -d '']] معناها «الفاصل حرف فاضي»، و bash بيفهمها NUL. و [[read]] بيرجع فشل لما مفيش حاجة تتقري، فاللوب بيقف لوحده.

و [[< <(...)]] اسمها process substitution: [[<(find ...)]] bash بيشغّل find ويدّيك مسار زي [[/dev/fd/63]] بيقرا من ناتجه، و [[<]] اللي قبلها بتوجّهه لـ done زي [[< file]]. والميزة إن اللوب بيفضل في الشيل الأصلي، فـ count بعده فيه العدد الصح.

مع الـ pipe، كل جزء بيشتغل في عملية لوحده، واللوب بيعدّ في نسخة من count بتموت لما اللوب يخلص.

والبدايل: [[find . -name "*.log" -exec gzip {} +]] لو كل اللي محتاجه أمر واحد على كل الملفات، و [[find ... -print0 | xargs -0 ...]] (درس xargs).`,
            when: "معالجة ملفات في شجرة فولدرات: ضغط، أو تحويل، أو فحص، أو إعادة تسمية، أو تقرير بالأحجام.",
            mistakes: R`[[for f in $(find ...)]]: بيقسم على المسافات وبيبوّظ أي اسم فيه مسافة. و [[find | while read]] وبعدين تستغرب العدّاد صفر. ونسيان [[-d '']] مع [[-print0]]: read بيدوّر على سطر جديد مش موجود، فبيقرا كل الأسامي لازقة في بعض ويرجع فشل، واللوب ميلفّش ولا مرة. ولو جوه اللوب أمر بيقرا من الـ stdin (زي ssh أو ffmpeg)، هياكل باقي الأسامي؛ ادّيله [[< /dev/null]].`
          },
          teach: R`## الفكرة

السكربت بيدوّر في الفولدر الحالي وكل اللي جواه على ملفات أكبر من 1M، ويطبع كل واحد وحجمه، وفي الآخر العدد. هنفكه بترتيب التنفيذ: [[find]] الأول، وبعدين إزاي ناتجه بيوصل للوب، وبعدين اللوب. اتجرب في container أوبونتو 24.04 كيوزر عادي، على فولدر فيه:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ mkdir "sub dir"
$ head -c 2000000 /dev/zero > "sub dir/big file.bin"
$ head -c 3000000 /dev/zero > top.bin
$ head -c 500000 /dev/zero > small.bin
~~~

[[head -c N /dev/zero]] بياخد أول N بايت من [[/dev/zero]] (ملف خاص كله أصفار)، فبيعمل ملف بالحجم ده.

---

## ١. [[find . -type f -size +1M -print0]]

| الحتة | معناها |
|---|---|
| [[find]] | دوّر على ملفات |
| [[.]] | ابدأ من الفولدر الحالي وانزل في كل اللي جواه |
| [[-type f]] | file: ملفات عادية بس، مش فولدرات |
| [[-size +1M]] | الحجم أكبر من ميجا. [[+]] أكبر، و [[-]] أصغر |
| [[-print0]] | اطبع كل اسم وبعده حرف NUL بدل السطر الجديد |

### من غير [[-print0]]

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ find . -type f -size +1M
./sub dir/big file.bin
./top.bin
~~~

اسم في كل سطر. ده كويس لعينك، بس اسم ملف ممكن يبقى فيه سطر جديد، فيتقري اسمين.

### مع [[-print0]]

الحرف NUL مش بيبان، فبنشوفه بـ [[od -c]] (octal dump، [[-c]] اعرض الحروف):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ find . -type f -size +1M -print0 | od -c
0000000   .   /   s   u   b       d   i   r   /   b   i   g       f   i
0000020   l   e   .   b   i   n  \0   .   /   t   o   p   .   b   i   n
0000040  \0
0000041
~~~

[[\0]] هو NUL: البايت اللي قيمته صفر، والحرف الوحيد (مع [[/]]) اللي مستحيل يبقى جوه اسم ملف. فهو فاصل مستحيل يتلخبط.

### [[-size +1M]] بيقرّب لفوق

[[find]] بيحسب الحجم بوحدات ميجا كاملة مقرّبة لفوق. ملف ١٬٠٤٨٬٥٧٧ بايت (ميجا وبايت) اتحسب ٢ فطلع، وملف ١٬٠٤٨٬٥٧٦ بالظبط اتحسب ١ فمطلعش:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ head -c 1048577 /dev/zero > r.bin; head -c 1048576 /dev/zero > s.bin
$ find . -type f -name "[rs].bin" -size +1M
./r.bin
~~~

---

## ٢. [[< <(find ...)]]

حتتين:

- [[<(find ...)]] اسمها process substitution: bash بيشغّل find، ويديك مكانه **مسار** بيقرا من ناتجه. [[echo <(true)]] طبع [[/dev/fd/63]]، و [[ls -l]] عليه وراه إنه [[pipe]].
- [[<]] اللي قبلها هي نفس [[< file]] بتاعة درس while read: اللوب يقرا من المسار ده.

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ echo <(true)
/dev/fd/63
$ ls -l <(true)
lr-x------ 1 bob bob 64 Dec 24 03:48 /dev/fd/63 -> pipe:[2024000]
~~~

لازم مسافة بين الـ [[<]] الاتنين: [[<<]] لازقين معناها حاجة تانية خالص (heredoc).

---

## ٣. [[while IFS= read -r -d '' f]]

[[IFS=]] و [[-r]] زي درس while read: الاسم يتقري بالظبط. والجديد [[-d '']]:

- [[-d]] = delimiter: اقرا لحد الحرف ده بدل السطر الجديد.
- [['']] نص فاضي، و bash بيفهمه NUL.

فكل [[read]] بياخد اسم واحد لحد NUL.

### لو نسيت [[-d '']]

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ بعد ما اتعمل r.bin بتاع تجربة الحجم)
$ while IFS= read -r f; do echo "[$f]"; done < <(find . -type f -size +1M -print0)
$ echo "after loop f=[$f]"
after loop f=[./sub dir/big file.bin./r.bin./top.bin]
~~~

اللوب ملفّش ولا مرة: read فضل يدوّر على سطر جديد ملقاهوش، فقرا كل الأسامي لازقة في بعض ورجع فشل.

---

## ٤. جسم اللوب

~~~bash
echo "Large file: $f ($(du -h "$f" | cut -f1))"
count=$((count + 1))
~~~

### من جوه لبرة

1. [[du -h "$f"]]: (disk usage) حجم الملف، و [[-h]] بالـ K و M. طبع [[2.0M	sub dir/big file.bin]]: الحجم وبعده tab والاسم.
2. [[| cut -f1]]: [[cut]] بيقطع الأعمدة، و [[-f1]] الحقل الأول، والفاصل الافتراضي tab. فبيفضل [[2.0M]].
3. [[$( )]]: نفّذ وحط الناتج مكانه جوه الجملة.

و [[$((count + 1))]] حساب أرقام، والناتج بيرجع في [[count]]. وده [[du]] و [[cut]] لوحدهم:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ du -h "sub dir/big file.bin"
2.0M	sub dir/big file.bin
$ du -h "sub dir/big file.bin" | cut -f1
2.0M
~~~

> ليه [[2.0M]] والملف ٢ مليون بايت؟ لأن [[du -h]] بيقسم على ١٠٢٤×١٠٢٤، فـ ٢٬٠٠٠٬٠٠٠ بايت = ١.٩١ ميجا، وبيقرّبها لفوق. و [[top.bin]] (٣ مليون) طلع [[2.9M]].

---

## ٥. التشغيل

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ big.sh هو المثال، متشغّل من جوه الفولدر)
$ bash ../big.sh
Large file: ./sub dir/big file.bin (2.0M)
Large file: ./top.bin (2.9M)
Total: 2
~~~

الاسم اللي فيه مسافتين وصل كامل، و [[small.bin]] مطلعش لأنه أصغر من ميجا.

---

## ٦. نفس الحكاية بـ pipe

~~~bash
find . -type f -size +1M -print0 | while IFS= read -r -d '' f; do
  ...
done
echo "Total: $count"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ big-pipe.sh = نفس السكربت بالـ pipe بدل < <( ))
$ bash ../big-pipe.sh
Large file: ./sub dir/big file.bin (2.0M)
Large file: ./top.bin (2.9M)
Total: 0
~~~

الأسامي اتطبعت، بس العدد صفر. الـ pipe [[|]] بيشغّل كل جزء في عملية لوحده (subshell)، فاللوب كان بيزوّد نسخة من [[count]] ماتت معاه. ومع [[< <( )]] اللوب في الشيل الأصلي، فالعدد بيفضل.

---

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[find . -type f -size +1M]] | ملفات أكبر من ميجا في كل الفولدرات |
| [[-print0]] | NUL بعد كل اسم |
| [[read -d '']] | اقرا لحد NUL |
| [[IFS=]] و [[-r]] | الاسم بالظبط |
| [[< <(...)]] | اللوب يقرا من ناتج الأمر وهو في نفس الشيل |
| [[du -h]] وبعده [[cut -f1]] | الحجم بس |

ولو مش محتاج متغيرات بعد اللوب، [[find . -type f -size +1M -exec du -h {} +]] أبسط، وطبع نفس الأحجام في سطر لكل ملف:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ find . -type f -size +1M -exec du -h {} +
2.0M	./sub dir/big file.bin
2.9M	./top.bin
~~~

وعلى الماك نفس الكلام، بس [[find]] هناك لازم فولدر البداية مكتوب ([[find .]]) (من الـ man page بتاعة find على الماك، مش متجرّب هنا).`,
          lines: [
            "عدّاد بيبدأ من صفر، وهنزوّده واحد مع كل ملف كبير نلاقيه عشان نطبع الإجمالي في الآخر.",
            "[[read]] عادة بيقرا لحد آخر السطر، لكن [[-d '']] بتخليه يقرا لحد حرف NUL، وده الحرف الوحيد اللي مينفعش يكون جوه مسار ملف، فأي اسم فيه مسافة أو حتى سطر جديد يوصل سليم. و [[IFS=]] و [[-r]] عشان المسافات اللي على الأطراف والـ backslash يفضلوا زي ما هم، والاسم يتحط في [[f]].",
            "اطبع الاسم وجنبه حجمه: [[du -h]] بيطبع الحجم بوحدة مقروءة زي [[2.1M]] وبعده tab والاسم، و [[cut -f1]] بياخد أول خانة قبل الـ tab (الحجم بس). و [[$( )]] بتحط ناتج الأمر ده جوه الرسالة.",
            "زوّد العدّاد واحد: [[$(( ))]] بتحسب، والناتج يتحط في [[count]] تاني. الشكل ده أأمن من [[((count++))]] لو السكربت فيه [[set -e]]، لأن الأخيرة بترجع فشل لما القيمة القديمة صفر فتوقف السكربت.",
            "[[find]] بيدوّر من الفولدر الحالي ([[.]]) في كل اللي جواه على ملفات عادية بس ([[-type f]]) حجمها أكبر من ميجا ([[-size +1M]])، و [[-print0]] بيحط NUL بعد كل اسم بدل السطر الجديد. و [[< <( )]] بيدّي ناتجه للوب كأنه ملف فاللوب يفضل في نفس الشيل؛ لو استخدمت [[find ... | while]] اللوب كان هيتعمل في subshell و [[count]] يرجع صفر بعده.",
            "اطبع عدد الملفات الكبيرة. الرقم صح هنا لأن اللوب اتنفذ في نفس الشيل، فالزيادات اللي حصلت جواه لسه موجودة."
          ],
          sol: R`بيطبع [[Large file: ./sub dir/big file.bin (2.0M)]] و [[Total: 1]]: الاسم وصل كامل بالمسافتين. ولو حطيت ملفات تانية أكبر من 1M هتظهر كلها، من أي فولدر جوه.

وبعد التغيير لـ [[find . -type f -size +1M -print0 | while IFS= read -r -d '' f; do ... done]] هتلاقي سطر [[Large file]] زي ما هو، بس [[Total: 0]]: اللوب عدّ صح جوه الـ subshell، والعدّاد اللي بيتطبع بعده هو نسخة الشيل الأصلي اللي ماتغيرتش. ولو مطلعش ولا ملف، اتأكد إن الملف فعلًا أكبر من 1M ([[ls -lh]])، لأن [[-size +1M]] بيقرّب الحجم لميجا كاملة.`,
          ref: [
            { t: R`find(1): -print0 و -depth و -perm`, url: "https://man7.org/linux/man-pages/man1/find.1.html" },
            { t: R`bash(1): Process Substitution و read -d`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
          ],
          pre: [
            "bash/while read",
            "bash/find",
            "bash/chmod",
          ],
        },
        {
          cmd: "function",
          title: "فانكشنز",
          desc: R`الفانكشن مجموعة أوامر ليها اسم، تعرّفها مرة وتناديها كتير: [[log() { ...; }]] وبعدها [[log "Started"]] زي أي أمر. ولازم تتعرّف قبل ما تتنادى، لأن bash بيقرا من فوق لتحت.

الكلام اللي بعد اسمها بيوصلها في [[$1]] و [[$2]] و [[$*]] (كلهم)، ودول بتوعها هي مش بتوع السكربت. و [[local]] بيخلي المتغير جوه الفانكشن بس؛ من غيرها أي متغير بتعمله بيبقى عام وممكن يكتب فوق متغير في السكربت.

الفانكشن ملهاش return value زي JavaScript. [[return]] بترجع exit code بس (0 نجاح، وأي رقم تاني فشل)، فتستخدمها في [[if]] أو [[||]]. ولو عايز ترجع قيمة اطبعها بـ [[echo]] وخدها بـ [[$( )]]، زي [[SIZE=$(folder_size /var/www)]] في المثال. ولما الفانكشنز تتكرر بين كذا سكربت، شوف درس [[source lib.sh]].`,
          example: R`#!/usr/bin/env bash
log() {
  echo "[$(date '+%H:%M:%S')] $*"
}

folder_size() {
  local dir="$1"
  du -sh "$dir" | cut -f1
}

check_dir() {
  if [[ ! -d "$1" ]]; then
    log "Missing: $1"
    return 1
  fi
}

check_dir /var/www || exit 1
SIZE=$(folder_size /var/www)
log "Size is $SIZE"`,
          try: "اعمل فانكشن بتاخد اسم برنامج وتقولك متسطب ولا لأ.",
          practice: [
            { lvl: 'سريع', t: R`**ابني:** حط [[mkcd() { mkdir -p "$1" && cd "$1"; }]] في [[~/.bashrc]]، وافتح ترمنال جديد.`, done: R`[[mkcd /tmp/x/y && pwd]] بيطبع [[/tmp/x/y]]، و [[type mkcd]] أول سطره [[mkcd is a function]]. ولو كان سكربت عادي، الـ cd مكانش هيفضل بعد ما يخلص، وعشان كده فانكشن.`, sol: R`~~~bash ~/.bashrc
mkcd() { mkdir -p "$1" && cd "$1"; }
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال جديد بيقرا ~/.bashrc، يوزر ali)
ali@lab:~/lab/fn0$ mkcd /tmp/x/y && pwd
/tmp/x/y
ali@lab:/tmp/x/y$ type mkcd | head -1
mkcd is a function
~~~

**ليه كده:** الفانكشن بتشتغل جوه الشيل اللي انت فيه، فالـ [[cd]] غيّر فولدر الترمنال نفسه (البرومبت بقى [[/tmp/x/y]]). [[&&]] عشان لو mkdir فشل منعملش cd. و [[type]] بيقول إن [[mkcd]] function مش برنامج.

**الغلطة الشائعة:** تعمل نفس الحاجة كسكربت. السكربت بيشتغل في bash تاني، والـ cd بيحصل هناك ويموت معاه، فرجعت لنفس الفولدر:

~~~text اتشغّل فعلًا (نفس الترمنال، mkcd.sh سكربت فيه نفس السطرين)
ali@lab:~/lab/fn0$ cd ~/lab/fn0; bash mkcd.sh /tmp/x/z; pwd
/home/ali/lab/fn0
~~~` },
            { lvl: 'تطبيق', t: R`**مسألة:** [[require_cmd]] بتاخد أسامي برامج كتير، وتطبع [[missing: NAME]] لكل واحد ناقص (مش أول واحد بس)، وترجع 1 لو فيه ناقص.`, done: R`[[require_cmd bash tar nosuchtool; echo $?]] بيطبع [[missing: nosuchtool]] و [[1]]، و [[require_cmd bash tar]] مبيطبعش حاجة و [[0]].`, sol: R`~~~bash require.sh
#!/usr/bin/env bash
require_cmd() {
  local missing=0 c
  for c in "$@"; do
    if ! command -v "$c" > /dev/null; then
      echo "missing: $c" >&2
      missing=1
    fi
  done
  return "$missing"
}
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ source require.sh
$ require_cmd bash tar nosuchtool nosuchtool2; echo $?
missing: nosuchtool
missing: nosuchtool2
1
$ require_cmd bash tar; echo $?
0
~~~

**ليه كده:** [[for c in "$@"]] بيلف على كل الأسامي. أول ما واحد يبقى ناقص بنطبع ونحط [[missing=1]] **ونكمّل**، فطلع الاتنين الناقصين مرة واحدة. [[local]] عشان [[missing]] و [[c]] ميبوّظوش متغيرات بنفس الاسم برا. و [[return "$missing"]] هو الـ exit code بتاع الفانكشن.

**الغلطة الشائعة:** تكتب [[command -v "$c" || return 1]] جوه اللوب. ده بيقف عند أول ناقص، فاليوزر يسطّب واحد ويشغّل تاني يلاقي التاني، وهكذا. اطبع الكل مرة واحدة.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[name=main; set_name() { name="$1"; }; set_name temp; echo $name]]، وبعدين [[f() { return "text"; }; f; echo $?]]. صلّح الاتنين.`, done: R`الأول طبع [[temp]]: الدالة غيّرت المتغير بتاع السكربت كله. بـ [[local name="$1"]] جوه الدالة بيطبع [[main]]. والتاني طبع [[return: text: numeric argument required]] والكود 2: [[return]] بياخد رقم بس، والنص يتطبع بـ [[echo]] وتاخده بـ [[$( )]].`, sol: R`~~~bash
name=main; set_name() { name="$1"; }; set_name temp; echo $name
name=main; set_name() { local name="$1"; }; set_name temp; echo $name
f() { return "text"; }; f; echo $?
f() { echo "text"; }; out=$(f); echo "$out"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ name=main; set_name() { name="$1"; }; set_name temp; echo $name
temp
$ name=main; set_name() { local name="$1"; }; set_name temp; echo $name
main
$ f() { return "text"; }; f; echo $?
bash: return: text: numeric argument required
2
$ f() { echo "text"; }; out=$(f); echo "$out"
text
~~~

**ليه كده:** المتغيرات في bash global افتراضيًا، فالفانكشن غيّرت [[name]] بتاع السكربت كله. [[local]] بيعمل نسخة جوه الفانكشن بس. و [[return]] بياخد رقم من 0 لـ 255 (exit code)، فـ [[text]] طلّعت error والكود 2. الطريقة اللي «بترجّع» نص: الفانكشن تطبعه، وانت تاخده بـ [[$( )]].

**الغلطة الشائعة:** تنسى [[local]] في فانكشن فيها لوب [[for i]]، وتناديها من جوه لوب تاني بيستخدم [[i]] برضه. الفانكشن بتغيّر [[i]] بتاع اللوب الخارجي:

~~~text اتشغّل فعلًا (ترمنال bash)
$ f() { for i in 1 2; do :; done; }
$ for i in a b c; do f; echo "outer i=$i"; done
outer i=2
outer i=2
outer i=2
~~~

خلّي كل متغيرات الفانكشن [[local]].` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** شوف [[local]] بيبلع exit code: [[f() { local out=$(false); echo $?; }]] ونسخة تانية فيها [[local out; out=$(false)]].`, done: R`الأولى بتطبع [[0]] والتانية [[1]]، لأن [[$?]] في الأولى بتاع [[local]] نفسه. ومع [[set -e]] النسخة الأولى بتكمّل عادي لو الأمر فشل، فاكتب [[local]] في سطر لوحده.`, sol: R`~~~bash
f() { local out=$(false); echo $?; }; f
g() { local out; out=$(false); echo $?; }; g
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash، وبعدين سكربت فيه set -e)
$ f() { local out=$(false); echo $?; }; f
0
$ g() { local out; out=$(false); echo $?; }; g
1
$ cat le.sh; bash le.sh; echo "exit=$?"
set -e
f() { local out=$(false); echo "still running"; }
f
g() { local out; out=$(false); echo "never printed"; }
g
echo end
still running
exit=1
~~~

**ليه كده:** في [[local out=$(false)]] فيه أمرين: [[false]] جوه [[$( )]]، وبعدين [[local]] نفسه. [[$?]] بتاع آخر أمر = [[local]] اللي نجح (0). لما فصلناهم، [[out=$(false)]] إسناد عادي، و [[$?]] بتاعه هو بتاع الأمر اللي جوه (1). ومع [[set -e]]: f كمّلت عادي وطبعت still running، و g وقفت السكربت (exit 1) قبل never printed.

**الغلطة الشائعة:** نفس الحكاية مع [[export VAR=$(cmd)]] و [[declare VAR=$(cmd)]] و [[readonly]]: كلهم أوامر بتنجح وبتخبّي فشل الأمر. shellcheck بيمسكها (SC2155):

~~~text اتشغّل فعلًا (shellcheck على le.sh)
$ shellcheck le.sh

In le.sh line 1:
set -e
^-- SC2148 (error): Tips depend on target shell and yours is unknown. Add a shebang or a 'shell' directive.


In le.sh line 2:
f() { local out=$(false); echo "still running"; }
            ^-^ SC2155 (warning): Declare and assign separately to avoid masking return values.


In le.sh line 4:
g() { local out; out=$(false); echo "never printed"; }
                 ^-^ SC2034 (warning): out appears unused. Verify use (or export if used externally).

For more information:
  https://www.shellcheck.net/wiki/SC2148 -- Tips depend on target shell and y...
  https://www.shellcheck.net/wiki/SC2034 -- out appears unused. Verify use (o...
  https://www.shellcheck.net/wiki/SC2155 -- Declare and assign separately to ...
~~~

اكتب التعريف في سطر والإسناد في سطر.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[slugify() { echo "$1" | tr 'A-Z ' 'a-z-'; }]]. اكتب [[assert_eq() { [ "$1" = "$2" ] && echo PASS || { echo "FAIL: '$1' != '$2'"; return 1; }; }]] واختبر [["Hello World"]] و [["My  App"]] (مسافتين).`, done: R`الأولى PASS ([[hello-world]])، والتانية [[FAIL: 'my--app' != 'my-app']]: الاختبار لقى باج في حالة طرفية. بعد ما زوّدت [[| tr -s '-']] الاتنين PASS.`, sol: R`~~~bash slug-test.sh
#!/usr/bin/env bash
slugify() { echo "$1" | tr 'A-Z ' 'a-z-' | tr -s '-'; }
assert_eq() { [ "$1" = "$2" ] && echo PASS || { echo "FAIL: '$1' != '$2'"; return 1; }; }

fail=0
assert_eq "$(slugify "Hello World")" "hello-world" || fail=1
assert_eq "$(slugify "My  App")" "my-app" || fail=1
exit $fail
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali: النسخة من غير tr -s الأول، وبعدها المتصلّحة)
$ bash slug-test.v1.sh; echo "exit=$?"
PASS
FAIL: 'my--app' != 'my-app'
exit=1
$ bash slug-test.sh; echo "exit=$?"
PASS
PASS
exit=0
~~~

**ليه كده:**
- [[assert_eq]] بتقارن الناتج بالمتوقع، وتطبع PASS أو FAIL بالقيمتين، وترجع 1 لو فشلت.
- [[|| fail=1]] بعد كل اختبار، و [[exit $fail]] في الآخر: الاختبارات كلها بتتشغّل حتى لو واحد فشل، والملف كله بيقول نجح ولا لأ.
- [[tr 'A-Z ' 'a-z-']] بيحوّل الحروف والمسافة، و [[tr -s '-']] بيضغط أي [[-]] متكررة لواحدة (الـ [[-s]] = squeeze). من غيره [["My  App"]] (مسافتين) بقت [[my--app]] والاختبار مسكها.

**الغلطة الشائعة:** تختبر الحالة السهلة بس ([["Hello World"]]) وتقول «شغال». الباجات بتستخبى في الحالات الطرفية: مسافتين، مسافة في الأول، اسم فاضي، حروف عربي. اكتب اختبار لكل حالة لقيت فيها باج، عشان ميرجعش.` },
          ],
          flag: "script",
          deep: {
            why: "لو فيه كود بيتكرر في السكربت (زي طباعة رسالة بالوقت، أو التأكد من فولدر)، تكتبه مرة واحدة كفانكشن وتناديه باسمه. السكربت يبقى أقصر وأوضح.",
            how: R`[[log() { ... }]] بتعرّف فانكشن اسمها log. ولازم تعرّفها قبل ما تناديها، لأن bash بيقرا من فوق لتحت.

وبتناديها زي أي أمر: [[log "Started"]]. والكلام اللي بعد اسمها بيروح لها في [[$1]] و [[$2]] و [[$*]]، زي السكربت بالظبط، بس دول الـ arguments بتاعة الفانكشن مش بتاعة السكربت.

وأهم حاجة: المتغيرات في bash «عامة» افتراضيًا، أي متغير تعمله جوه الفانكشن بيبقى موجود بره، وممكن يكتب فوق متغير بنفس الاسم. [[local]] بيخلي المتغير جوه الفانكشن بس. استخدمه دايمًا.

والفانكشن ملهاش «return value» زي JavaScript. [[return]] بترجع exit code بس (رقم من 0 لـ 255)، زي أي أمر، فتستخدمها في [[if]] أو [[||]]. ولو عايز ترجع قيمة، بتطبعها بـ [[echo]]، واللي بينادي بياخدها بـ [[$( )]]، زي [[folder_size]] في المثال.`,
            when: "أي كود بيتكرر أكتر من مرتين. فانكشن [[log]] في كل سكربت محترم. فانكشن تشيك على حاجة وترجع نجح أو فشل.",
            mistakes: R`نسيان [[local]]، فتكتب فوق متغير في السكربت. واستخدام [[return "value"]] وتتوقع ترجع نص. وإنك تطبع رسايل جوه فانكشن بترجع قيمة بـ echo، فالرسايل تدخل في القيمة.`
          },
          teach: R`## الفكرة

السكربت فيه ٣ فانكشنز، وتحتهم ٣ سطور بس هما اللي بيشغّلوا حاجة. كل فانكشن بتورّي فكرة: [[log]] بتاخد كلام، و [[folder_size]] بترجع قيمة، و [[check_dir]] بترجع نجح ولا فشل. اتجرب في container أوبونتو 24.04 جديد كـ root (عشان نقدر نعمل [[/var/www]] في الآخر).

---

## ١. التعريف: [[log() { ... }]]

~~~bash
log() {
  echo "[$(date '+%H:%M:%S')] $*"
}
~~~

| الحتة | معناها |
|---|---|
| [[log]] | اسم الفانكشن، وبعد كده بتناديها زي أي أمر |
| [[()]] | علامة إن ده تعريف فانكشن. فاضية دايمًا، الـ arguments مش بتتكتب هنا |
| [[{ ... }]] | جسم الفانكشن |

التعريف نفسه مش بينفّذ حاجة، بيحفظها بس. ولازم ييجي قبل أول نداء: [[bash -c 'hello; hello() { echo hi; }']] طبع [[hello: command not found]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ bash -c 'hello; hello() { echo hi; }'
bash: line 1: hello: command not found
~~~

### جوه log

- [[date '+%H:%M:%S']]: الوقت ساعة:دقيقة:ثانية، و [[$( )]] بتحطه جوه الجملة.
- [[$*]]: كل الكلام اللي اتبعت للفانكشن كنص واحد.

---

## ٢. الـ arguments جوه الفانكشن

جربنا فانكشن بتطبعهم:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ f() { echo "1=[$1] 2=[$2] *=[$*] #=$#"; }
$ f hello "big world" x
1=[hello] 2=[big world] *=[hello big world x] #=3
~~~

[[$1]] أول واحد، و [[$2]] التاني (والتنصيص خلّى [[big world]] واحد)، و [[$#]] العدد. ودول بتوع الفانكشن، مش بتوع السكربت.

---

## ٣. [[folder_size]] و [[local]]

~~~bash
folder_size() {
  local dir="$1"
  du -sh "$dir" | cut -f1
}
~~~

### [[local dir="$1"]]

بيعمل متغير [[dir]] جوه الفانكشن بس. الفرق:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ dir=/home; g() { dir="$1"; }; g /tmp; echo "dir=$dir"
dir=/tmp
$ dir=/home; h() { local dir="$1"; }; h /tmp; echo "dir=$dir"
dir=/home
~~~

من غير [[local]] الفانكشن كتبت فوق متغير السكربت.

### [[du -sh "$dir" | cut -f1]]

[[du]] (disk usage) حجم، و [[-s]] (summary) رقم واحد للفولدر كله بدل كل فولدر جواه، و [[-h]] بالـ K و M. و [[cut -f1]] بياخد الحجم من غير الاسم:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ du -sh /usr/share/doc
2.3M	/usr/share/doc
$ du -sh /usr/share/doc | cut -f1
2.3M
~~~

### إزاي «بترجع» قيمة؟

مش بـ [[return]]. الفانكشن **بتطبع** الحجم، واللي بيناديها بياخد المطبوع بـ [[$( )]]. وعشان كده متطبعش أي حاجة تانية فيها:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ fs() { echo "computing..."; echo 42; }; X=$(fs); echo "X=[$X]"
X=[computing...
42]
~~~

الرسالة دخلت في القيمة.

---

## ٤. [[check_dir]] و [[return 1]]

~~~bash
check_dir() {
  if [[ ! -d "$1" ]]; then
    log "Missing: $1"
    return 1
  fi
}
~~~

- [[-d]] يعني «فولدر موجود؟»، و [[!]] بتعكسه: «مش موجود؟».
- [[log "Missing: $1"]]: فانكشن بتنادي فانكشن.
- [[return 1]]: اخرج من الفانكشن بـ exit code 1 (فشل). ولو الفولدر موجود الفانكشن بتخلص عادي، وبترجع exit code آخر أمر اتنفذ، وهنا نجاح.

[[return]] بياخد رقم من 0 لـ 255 بس. [[return "not installed"]] طلّعت [[return: not installed: numeric argument required]] و [[$?]] بقى 2، و [[return 256]] رجعت 0 (الرقم بيلف):

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ cat ret.sh
r() { return "not installed"; }; r; echo "exit=$?"
r2() { return 256; }; r2; echo "exit=$?"
$ bash ret.sh
ret.sh: line 1: return: not installed: numeric argument required
exit=2
exit=0
~~~

---

## ٥. السطور اللي بتشتغل

~~~bash
check_dir /var/www || exit 1
SIZE=$(folder_size /var/www)
log "Size is $SIZE"
~~~

1. [[check_dir /var/www]]، و [[||]] يعني لو فشلت نفّذ [[exit 1]] ويقف السكربت كله.
2. [[SIZE=$(folder_size /var/www)]]: اللي الفانكشن طبعته يتحط في [[SIZE]].
3. [[log]] تطبعه بالوقت.

في الـ container، أوبونتو مفيهوش [[/var/www]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root؛ fn.sh هو المثال)
$ ls -d /var/www
ls: cannot access '/var/www': No such file or directory
$ bash fn.sh; echo "exit=$?"
[03:49:28] Missing: /var/www
exit=1
~~~

و exit code 1. وبعد ما عملنا الفولدر (كـ root جوه الـ container) وحطينا فيه ملف ٣٠٠ ألف بايت:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root؛ fn.sh هو المثال)
$ mkdir /var/www; head -c 300000 /dev/zero > /var/www/data.bin
$ bash fn.sh; echo "exit=$?"
[03:49:28] Size is 300K
exit=0
~~~

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تعرّف فانكشن | [[name() { ... }]] قبل أول نداء |
| تاخد arguments | [[$1]] و [[$2]] و [[$*]] و [[$#]] جواها |
| متغير جواها بس | [[local]] |
| ترجع نص أو رقم | [[echo]] جواها و [[$( )]] بره |
| ترجع نجح أو فشل | [[return 0]] أو [[return 1]]، وتستخدمها في [[if]] أو [[||]] |

ونفس الكلام في bash 3.2 بتاع الماك.`,
          lines: [
            "عرّف فانكشن اسمها [[log]]: الاسم وبعده [[()]] فاضية دايمًا، والجسم بين [[{]] و [[}]]. التعريف نفسه مش بينفذ حاجة؛ الكود اللي جواه بيشتغل لما تكتب [[log]] زي أي أمر.",
            "اطبع الوقت دلوقتي بين قوسين مربعين وبعده الرسالة. [[$(date '+%H:%M:%S')]] بتحط ناتج date (ساعة:دقيقة:ثانية) جوه النص، و [[$*]] هي كل الـ arguments اللي اتبعتت للفانكشن متجمعة في نص واحد بمسافة بينها.",
            "قفلة فانكشن [[log]].",
            "فانكشن تانية بتحسب حجم فولدر. الفانكشن في bash مبترجعش قيمة زي باقي اللغات؛ «الناتج» بتاعها هو اللي بتطبعه، واللي بيناديها بياخده بـ [[$( )]].",
            "[[$1]] هو أول argument اتبعت للفانكشن (مش للسكربت)، وبنحطه في متغير اسمه [[dir]] عشان الكود يتقري. و [[local]] بتخلي [[dir]] موجود جوه الفانكشن بس، فلو فيه متغير [[dir]] بره مش هيتأثر.",
            "[[du -sh]] بيحسب الحجم الكلي للفولدر ([[-s]] رقم واحد للكل بدل سطر لكل فولدر جواه، و [[-h]] بوحدة زي [[4.0K]] أو [[1.2G]])، وبيطبع الحجم وبعده tab والمسار. و [[cut -f1]] بياخد الخانة الأولى بس، فالفانكشن تطبع الحجم لوحده.",
            "قفلة [[folder_size]].",
            "فانكشن تالتة بتتأكد إن الفولدر اللي اتبعتلها موجود، وبترجع نجاح أو فشل عشان اللي بيناديها يقرر يكمّل ولا لأ.",
            "[[-d]] بيسأل «ده فولدر موجود؟»، و [[!]] بتعكس الإجابة، فالشرط يبقى صح لو الفولدر **مش** موجود. و [[\"$1\"]] بتنصيص عشان مسار فيه مسافة يوصل كله.",
            "نادي فانكشن [[log]] من جوه فانكشن تانية عشان الرسالة تطلع بنفس الشكل والوقت، زي [[Missing: /var/www]]. وده شغال لأن [[log]] اتعرّفت فوق قبل ما السطر ده يتنفذ.",
            "اخرج من الفانكشن بكود [[1]] (فشل). [[return]] بتطلع من الفانكشن بس والسكربت بيكمّل، عكس [[exit]] اللي بتقفل السكربت كله.",
            "قفلة الـ [[if]]. لو الفولدر موجود الشرط مبيتنفذش والـ [[if]] بترجع 0، فالفانكشن بتخلص بنجاح من غير ما نكتب [[return 0]].",
            "قفلة [[check_dir]].",
            "نادي [[check_dir]] على [[/var/www]]. لو رجعت فشل، [[||]] بتنفذ [[exit 1]] فالسكربت يقف هنا بدل ما يكمّل ويحسب حجم فولدر مش موجود.",
            "نادي [[folder_size]] جوه [[$( )]]: اللي الفانكشن طبعته (الحجم، زي [[4.0K]]) بيتحط في [[SIZE]] بدل ما يظهر على الشاشة. ده الأسلوب العادي عشان «ترجّع» قيمة من فانكشن في bash.",
            "اطبع النتيجة بفانكشن [[log]]، فيطلع الوقت بين قوسين وبعده [[Size is 4.0K]]، بنفس شكل باقي الرسايل."
          ],
          sol: R`زي الكود تحت. الناتج: [[git: installed (/usr/bin/git)]] و [[node: installed (...)]]، و [[nothing-here: NOT installed]] وبعدها [[exit code was 1]]. الفانكشن بتطبع للإنسان، و [[return 1]] بترجع للسكربت نفسه، فتقدر تستخدمها في شرط زي [[is_installed docker || exit 1]].

استخدمنا [[command -v]] مش [[which]]، لأنها جزء من الشيل وبتلاقي كمان الـ builtins والفانكشنز. وأشهر غلطة إنك تكتب [[return "not installed"]]: return بياخد رقم من 0 لـ 255 بس، و bash هيطلّع [[numeric argument required]].`,
          solCode: R`#!/usr/bin/env bash
is_installed() {
  local prog="$1"
  if command -v "$prog" > /dev/null 2>&1; then
    echo "$prog: installed ($(command -v "$prog"))"
  else
    echo "$prog: NOT installed"
    return 1
  fi
}

is_installed git
is_installed node
is_installed nothing-here || echo "exit code was $?"`,
          ref: [
            { t: R`bash(1): Shell Function Definitions و local و return`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`ShellCheck SC2155: Declare and assign separately`, url: "https://www.shellcheck.net/wiki/SC2155" },
          ],
          pre: [
            "bash/$?",
            "bash/for",
            "bash/alias و .bashrc",
          ],
        },
        {
          cmd: "source lib.sh",
          title: "مكتبة فانكشنز مشتركة بين سكربتاتك",
          desc: R`لما يبقى عندك كذا سكربت وكلهم فيهم نفس الفانكشنز ([[log]] و [[need]] مثلًا)، حطهم في ملف واحد، وكل سكربت يعمله [[source]]. [[source file]] (أو [[. file]]) بينفّذ الملف جوه الشيل الحالي، فكل فانكشن ومتغير فيه بيبقى متاح بعدها كأنك كاتبه في السكربت.

المهم المسار: [[source lib/common.sh]] بيدوّر بالنسبة للفولدر اللي انت واقف فيه، مش فولدر السكربت، فيفشل لو شغّلت السكربت من مكان تاني. الحل: [[$__{BASH_SOURCE[0]}]] فيه مسار السكربت نفسه، و [[dirname]] بيجيب الفولدر بتاعه، و [[cd ... && pwd]] بيحوّله لمسار كامل، فـ [[SCRIPT_DIR]] يبقى فولدر السكربت دايمًا.

ملف المكتبة مش محتاج shebang ولا [[chmod +x]]، لأنه مش بيتشغّل لوحده. ويبقى فيه تعريفات بس (فانكشنز ومتغيرات)، من غير أوامر بتعمل حاجة ومن غير [[exit]] بره الفانكشنز، لأن أي سطر فيه بيتنفذ جوه السكربت اللي عمله source.`,
          example: R`# الملف الأول: lib/common.sh
log()  { printf '[%s] %s\n' "$(date +%T)" "$*" >&2; }
need() { command -v "$1" > /dev/null || { log "missing: $1"; exit 1; }; }

# الملف التاني: backup.sh (جنب فولدر lib)
#!/usr/bin/env bash
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "$__{BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/lib/common.sh"
need tar
log "Starting backup"`,
          try: R`اعمل الملفين وشغّل backup.sh من فولدر تاني خالص (مثلًا [[cd /tmp]] وبعدين المسار الكامل للسكربت). وبعدين بدّل سطر source بـ [[source lib/common.sh]] وشغّله تاني من /tmp.`,
          practice: [
            { lvl: 'سريع', t: R`حط [[log()]] في [[lib/common.sh]]، واعمل سكربتين بيعملوله source بـ [[SCRIPT_DIR]] زي المثال.`, done: R`الاتنين بيطبعوا السطر بالوقت من أي فولدر تشغّلهم منه، و [[bash a.sh 2>/dev/null]] مبيطبعش حاجة (لأن log بتكتب على stderr).`, sol: R`~~~bash lib/common.sh
# lib/common.sh: shared helpers. Use it with:  source "$SCRIPT_DIR/lib/common.sh"
if [[ $__{BASH_SOURCE[0]} == "$0" ]]; then
  echo "source me, don't run me: source $__{BASH_SOURCE[0]}" >&2
  exit 1
fi
[[ -n $__{_COMMON_LOADED:-} ]] && return 0
_COMMON_LOADED=1
echo "common.sh loaded" >&2

log()  { printf '[%s] %s\n' "$(date +%T)" "$*" >&2; }
warn() { log "WARN: $*"; }
die()  { log "ERROR: $*"; exit 1; }
need() { command -v "$1" > /dev/null || die "missing: $1"; }
~~~

~~~bash a.sh
#!/usr/bin/env bash
SCRIPT_DIR="$(cd "$(dirname "$__{BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/lib/common.sh"
log "a.sh running from $PWD"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ a.sh و c.sh (نفس a.sh بسطر log مختلف) و lib/ في ~/lab/src0)
$ cd /tmp && bash ~/lab/src0/a.sh; bash ~/lab/src0/c.sh; cd ~/lab/src0
common.sh loaded
[22:19:01] a.sh running from /tmp
common.sh loaded
[22:19:01] c.sh running from /tmp
$ cd / && bash ~/lab/src0/a.sh; cd ~/lab/src0
common.sh loaded
[22:19:01] a.sh running from /
$ bash a.sh 2>/dev/null; echo "(nothing on stdout)"
(nothing on stdout)
~~~

**ليه كده:** السكربتين لقوا المكتبة من [[/tmp]]. [[$__{BASH_SOURCE[0]}]] مسار السكربت نفسه زي ما اتشغّل، و [[dirname]] فولدره، و [[cd ... && pwd]] بيحوّله لمسار كامل. فـ [[$SCRIPT_DIR/lib/common.sh]] صح مهما كان الفولدر الحالي ([[/tmp]] أو [[/]]). و [[log]] بتكتب على stderr، فـ [[2>/dev/null]] خلّى stdout فاضي: ده اللي تعوزه لما ناتج السكربت داخل pipe.

**الغلطة الشائعة:** [[source lib/common.sh]] بمسار نسبي. ده نسبي للفولدر **اللي انت فيه** مش لمكان السكربت، فمن [[/tmp]] مالقاش الملف وبعدها كل استدعاء لـ log بقى [[command not found]]:

~~~text اتشغّل فعلًا (نفس الفولدر، rel.sh بيعمل source بمسار نسبي)
$ cd /tmp && bash ~/lab/src0/rel.sh; echo "exit=$?"; cd ~/lab/src0
/home/ali/lab/src0/rel.sh: line 2: lib/common.sh: No such file or directory
/home/ali/lab/src0/rel.sh: line 3: log: command not found
exit=127
~~~` },
            { lvl: 'تطبيق', t: R`إعدادات من ملف: [[config.env]] فيه [[KEEP_DAYS=7]]، والسكربت بيعمل source لو الملف موجود، وبعدها [[: "$__{KEEP_DAYS:=14}"]] كقيمة افتراضية.`, done: R`بالملف بيطبع 7، ولو غيّرت اسم الملف بيطبع 14، و [[KEEP_DAYS=3 bash x.sh]] من غير الملف بيطبع 3.`, sol: R`~~~bash keep.sh
#!/usr/bin/env bash
# keep.sh: KEEP_DAYS from env, else from config.env, else 14
if [[ -f config.env ]]; then
  source config.env
fi
: "$__{KEEP_DAYS:=14}"
echo "KEEP_DAYS=$KEEP_DAYS"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ config.env فيه KEEP_DAYS=7)
$ bash keep.sh
KEEP_DAYS=7
$ mv config.env config.env.off; bash keep.sh
KEEP_DAYS=14
$ KEEP_DAYS=3 bash keep.sh
KEEP_DAYS=3
~~~

**ليه كده:** [[source config.env]] بيشغّل سطور الملف في نفس الشيل، فـ [[KEEP_DAYS=7]] بقى متغير. [[: "$__{KEEP_DAYS:=14}"]]: [[:=]] بيحط 14 لو المتغير فاضي أو مش موجود، و [[:]] أمر مبيعملش حاجة، موجود بس عشان الـ expansion يتنفّذ. والترتيب: env من برا ([[KEEP_DAYS=3 bash keep.sh]]) موجود قبل السكربت ما يبدأ، فلو مفيش ملف بيكسب، ولو فيه ملف الملف بيكتب فوقه (عشان الـ source جه بعده).

**الغلطة الشائعة:** تعمل [[source]] لملف إعدادات حد تاني يقدر يكتب فيه. source بيشغّل أي سطر في الملف كأمر (جرّبناها بسطر echo بريء بدل حاجة مؤذية):

~~~text اتشغّل فعلًا (نفس الفولدر)
$ cat config.env; bash keep.sh
KEEP_DAYS=7
echo "this line from config.env just ran as a command"
this line from config.env just ran as a command
KEEP_DAYS=7
~~~

 ملف الإعدادات لازم يكون بتاعك وصلاحياته محدش غيرك يكتب فيه، أو اقراه بـ [[while IFS== read -r k v]] من غير ما تنفّذه.` },
            { lvl: 'تحدي', t: R`خلّي [[lib/common.sh]] يرفض يتشغّل لوحده: لو [[$__{BASH_SOURCE[0]}]] هو نفسه [[$0]] اطبع «source me, don't run me» واخرج 1. وخلّيه ميتحمّلش مرتين (متغير زي [[_COMMON_LOADED]] و [[return 0]]).`, done: R`[[bash lib/common.sh; echo $?]] بيطبع الرسالة و [[1]]. و [[source lib/common.sh]] مرتين ورا بعض بيطبع «loaded» مرة واحدة بس.`, sol: R`~~~bash lib/common.sh
# lib/common.sh: shared helpers. Use it with:  source "$SCRIPT_DIR/lib/common.sh"
if [[ $__{BASH_SOURCE[0]} == "$0" ]]; then
  echo "source me, don't run me: source $__{BASH_SOURCE[0]}" >&2
  exit 1
fi
[[ -n $__{_COMMON_LOADED:-} ]] && return 0
_COMMON_LOADED=1
echo "common.sh loaded" >&2

log()  { printf '[%s] %s\n' "$(date +%T)" "$*" >&2; }
warn() { log "WARN: $*"; }
die()  { log "ERROR: $*"; exit 1; }
need() { command -v "$1" > /dev/null || die "missing: $1"; }
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash lib/common.sh; echo "exit=$?"
source me, don't run me: source lib/common.sh
exit=1
$ source lib/common.sh
common.sh loaded
$ source lib/common.sh
$ log "ready"
[22:19:03] ready
~~~

**ليه كده:**
- لما الملف يتشغّل بـ [[bash lib/common.sh]]، [[$__{BASH_SOURCE[0]}]] و [[$0]] الاتنين اسمه، فبنطبع الرسالة و exit 1. لما يتعمله source، [[$0]] اسم السكربت (أو الشيل) اللي عمل source، فبيختلفوا.
- [[_COMMON_LOADED]]: أول مرة فاضي فبنكمّل ونحطه 1. تاني source بيلاقيه فـ [[return 0]] بيخرج من الملف (مش من الشيل)، فـ «loaded» طلعت مرة واحدة.
- [[$__{_COMMON_LOADED:-}]] بالـ [[:-]] عشان لو السكربت فيه [[set -u]] ميقعش على متغير مش موجود.

**الغلطة الشائعة:** تكتب [[exit 0]] بدل [[return 0]] في الحماية من التحميل مرتين. exit في ملف متعمله source بيقفل السكربت اللي عمل source، ولو من الترمنال بيقفل الترمنال نفسه: تاني source قفل الشيل، والسطر التالت مالقاش حد يشغّله:

~~~text اتشغّل فعلًا (ترمنال bash، lib/bad.sh فيه exit 0 بدل return 0)
$ source lib/bad.sh
lib loaded
$ source lib/bad.sh
~~~` },
          ],
          flag: "script",
          mac: ["both", R`[[BASH_SOURCE]] شغال في bash 3.2 بتاع الماك. وفي zsh الطريقة مختلفة، بس السكربت ده bash فشغّله بـ bash.`],
          deep: {
            why: "تالت سكربت بتكتبه هتلاقي نفسك نسخت فانكشن log من التاني، ورابع سكربت نسخت need. ولما تصلّح غلطة في واحدة، لازم تصلحها في كل النسخ. ملف مشترك بيخليها نسخة واحدة.",
            how: R`[[./script.sh]] بيشغّل شيل جديد، إنما [[source]] بينفّذ الملف جوه الشيل اللي انت فيه (نفس فكرة [[source ~/.bashrc]] في درس alias). عشان كده الفانكشنز اللي اتعرّفت في المكتبة بتفضل موجودة بعد السطر ده.

[[$0]] مش أمان لمسار السكربت: بيتغير حسب طريقة التشغيل، وجوه ملف اتعمله source بيبقى اسم السكربت اللي ناداه. [[$__{BASH_SOURCE[0]}]] دايمًا الملف اللي فيه السطر ده نفسه.

و [[cd "$(dirname ...)" && pwd]] بيحوّل مسار زي [[./scripts]] لمسار كامل زي [[/home/ali/proj/scripts]]، وده بيحصل جوه [[$( )]] فمش بيغيّر الفولدر بتاعك.

وفي المكتبة: [[need]] بتستخدم [[exit 1]] جوه فانكشن، ودي بتقفل السكربت كله اللي عمل source، وده المقصود هنا. بس متحطش [[set -e]] أو [[exit]] على مستوى الملف نفسه، لأنها هتأثر على أي حد يعمله source، حتى الترمنال بتاعك لو عملته source فيه.

وحيلة شائعة لملف ينفع يتشغّل وينفع يتعمله source: حط الأوامر في فانكشن [[main]]، وفي الآخر شغّلها بس لو [[$__{BASH_SOURCE[0]}]] بيساوي [[$0]]، يعني الملف بيتشغّل مباشرة.`,
            when: "أول ما يبقى عندك ٣ سكربتات أو أكتر في نفس المشروع. حط المكتبة في [[scripts/lib/]] جنبهم.",
            mistakes: R`[[source lib/common.sh]] بمسار نسبي، فيشتغل من فولدر المشروع بس. و [[exit]] أو [[set -e]] على مستوى ملف المكتبة. وأسامي فانكشنز عامة زي [[log]] ممكن تتخانق مع أمر موجود؛ بعض الناس بيبدأوا أسامي المكتبة ببادئة زي [[lib_log]].`
          },
          teach: R`## الفكرة

المثال ملفين: مكتبة فيها فانكشنين، وسكربت بيحمّلها ويستخدمهم. أصعب سطر هو اللي بيحسب فولدر السكربت، فهنفكه حتة حتة. اتجرب في container أوبونتو 24.04 كيوزر عادي اسمه ali، والملفات في [[~/proj]]:

~~~text الشكل
~/proj/
  backup.sh
  lib/
    common.sh
~~~

---

## ١. المكتبة: [[lib/common.sh]]

~~~bash
log()  { printf '[%s] %s\n' "$(date +%T)" "$*" >&2; }
need() { command -v "$1" > /dev/null || { log "missing: $1"; exit 1; }; }
~~~

### [[log]]

- [[printf '[%s] %s\n']]: قالب فيه خانتين [[%s]] (string). الأولى بتتملي بالوقت، والتانية بالرسالة.
- [[date +%T]]: الوقت [[09:05:52]] ([[%T]] = [[%H:%M:%S]]).
- [[>&2]]: ابعت الناتج لـ stderr (قناة 2) مش stdout. فالرسايل متدخلش في ناتج السكربت. [[bash ~/proj/backup.sh 2>/dev/null]] مطبعش أي حاجة.

### [[need]]

- [[command -v "$1"]]: لو البرنامج موجود بيطبع مساره ويرجع 0، ولو لأ يرجع 1. و [[> /dev/null]] بيرمي المسار، إحنا عايزين النجاح بس.
- [[||]]: لو فشل، نفّذ اللي بعده.
- [[{ log "..."; exit 1; }]]: مجموعة أوامر بتتنفذ مع بعض. القوسين المعقوفين محتاجين مسافة بعد [[{]] و [[;]] قبل [[}]].
- [[exit 1]] جوه فانكشن بيقفل **السكربت كله**، وده المقصود.

والملف مفيهوش shebang ولا محتاج [[chmod +x]]: مش بيتشغّل لوحده.

---

## ٢. [[set -euo pipefail]]

الوضع الصارم: [[-e]] وقّف عند أول أمر يفشل، و [[-u]] متغير مش متعرّف يبقى error، و [[-o pipefail]] الـ pipe يفشل لو أي جزء فيه فشل. (درسه في «سكربت محترم».)

---

## ٣. [[SCRIPT_DIR=...]] من جوه لبرة

~~~bash
SCRIPT_DIR="$(cd "$(dirname "$__{BASH_SOURCE[0]}")" && pwd)"
~~~

حطينا ملف [[where.sh]] بيطبع كل خطوة، وشغلناه ٣ مرات من أماكن مختلفة:

| التشغيل | [[BASH_SOURCE[0] ]] | [[dirname]] | [[SCRIPT_DIR]] |
|---|---|---|---|
| [[bash ~/proj/where.sh]] | [[/home/ali/proj/where.sh]] | [[/home/ali/proj]] | [[/home/ali/proj]] |
| من [[~]]: [[bash proj/where.sh]] | [[proj/where.sh]] | [[proj]] | [[/home/ali/proj]] |
| من [[~/proj]]: [[bash ./where.sh]] | [[./where.sh]] | [[.]] | [[/home/ali/proj]] |

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali؛ where.sh بيطبع $0 كمان، وده للجزء اللي تحت)
$ cat ~/proj/where.sh
echo "BASH_SOURCE[0]=$__{BASH_SOURCE[0]}"
echo "dirname=$(dirname "$__{BASH_SOURCE[0]}")"
echo "SCRIPT_DIR=$(cd "$(dirname "$__{BASH_SOURCE[0]}")" && pwd)"
echo "\$0=$0"
$ bash ~/proj/where.sh
BASH_SOURCE[0]=/home/ali/proj/where.sh
dirname=/home/ali/proj
SCRIPT_DIR=/home/ali/proj
$0=/home/ali/proj/where.sh
$ cd ~ && bash proj/where.sh
BASH_SOURCE[0]=proj/where.sh
dirname=proj
SCRIPT_DIR=/home/ali/proj
$0=proj/where.sh
$ cd ~/proj && bash ./where.sh
BASH_SOURCE[0]=./where.sh
dirname=.
SCRIPT_DIR=/home/ali/proj
$0=./where.sh
~~~

### الخطوة ١: [[$__{BASH_SOURCE[0]}]]

متغير bash فيه مسار الملف اللي فيه السطر ده، **زي ما اتكتب** في أمر التشغيل. ممكن يبقى كامل أو نسبي.

### الخطوة ٢: [[dirname]]

بيشيل آخر حتة من المسار ويسيب الفولدر: [[proj/where.sh]] تبقى [[proj]]، و [[./where.sh]] تبقى [[.]].

### الخطوة ٣: [[cd ... && pwd]]

[[cd]] للفولدر ده، و [[&&]] لو نجح نفّذ [[pwd]] (print working directory) اللي بيطبع المسار الكامل. فأي شكل يبقى [[/home/ali/proj]].

### الخطوة ٤: [[$( )]] برة

بتشغّل الكلام ده في subshell وتحط اللي اتطبع في [[SCRIPT_DIR]]. والـ [[cd]] حصل جوه الـ subshell، فالفولدر بتاعك ماتغيرش. بعد [[source]] للملف من [[/tmp]] طبعنا [[pwd]] ولقيناه لسه [[/tmp]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ cd /tmp && source ~/proj/where.sh && pwd
BASH_SOURCE[0]=/home/ali/proj/where.sh
dirname=/home/ali/proj
SCRIPT_DIR=/home/ali/proj
$0=bash
/tmp
~~~

### ليه مش [[$0]]؟

لما عملنا [[source ~/proj/where.sh]] من سكربت تاني، [[BASH_SOURCE[0] ]] فضل [[/home/ali/proj/where.sh]]، إنما [[$0]] طلع اسم السكربت اللي نادى ([[/home/ali/lab/u24e/caller.sh]]). يعني [[$0]] بيكدب جوه ملف اتعمله source:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ cat ~/lab/u24e/caller.sh
source ~/proj/where.sh
$ bash ~/lab/u24e/caller.sh
BASH_SOURCE[0]=/home/ali/proj/where.sh
dirname=/home/ali/proj
SCRIPT_DIR=/home/ali/proj
$0=/home/ali/lab/u24e/caller.sh
~~~

---

## ٤. [[source "$SCRIPT_DIR/lib/common.sh"]]

[[source]] (أو نقطة [[.]]) بينفّذ الملف **جوه الشيل الحالي**. الفرق:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ cat s4.sh
echo 'X=5; f(){ echo f-here; }' > v.sh
bash v.sh;   echo "X=[$__{X:-}]"; type f
source v.sh; echo "X=[$X]"; f
$ bash s4.sh
X=[]
s4.sh: line 2: type: f: not found
X=[5]
f-here
~~~

[[bash v.sh]] شغّله في شيل جديد مات بعده. [[source]] خلّى [[X]] و [[f]] موجودين.

---

## ٥. الاستخدام والتشغيل

[[need tar]] ([[tar]] متسطب في أوبونتو) وبعدين [[log "Starting backup"]]. من [[/tmp]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ cd /tmp && bash ~/proj/backup.sh; echo "exit=$?"
[03:50:21] Starting backup
exit=0
$ bash ~/proj/backup.sh 2>/dev/null; echo "exit=$?"
exit=0
~~~

و exit 0. وبعد ما بدّلنا [[need tar]] بـ [[need nothing-here]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali؛ b2.sh = backup.sh بس بـ need nothing-here)
$ grep need ~/proj/b2.sh
need nothing-here
$ bash ~/proj/b2.sh; echo "exit=$?"
[03:50:21] missing: nothing-here
exit=1
~~~

و exit 1، والسطر اللي بعده متنفذش.

### بالمسار النسبي [[source lib/common.sh]]

من [[/tmp]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali؛ b3.sh = backup.sh بس بـ source lib/common.sh)
$ grep source ~/proj/b3.sh
source lib/common.sh
$ cd /tmp && bash ~/proj/b3.sh; echo "exit=$?"
/home/ali/proj/b3.sh: line 3: lib/common.sh: No such file or directory
exit=1
$ cd ~/proj && bash b3.sh; echo "exit=$?"
[03:50:21] Starting backup
exit=0
~~~

و exit 1 (بسبب [[set -e]]). ومن جوه [[~/proj]] اشتغل عادي. المسار النسبي بيتحسب من مكانك انت، مش مكان السكربت.

---

## الخلاصة

| الحتة | ليه |
|---|---|
| [[lib/common.sh]] | فانكشنز بس، من غير shebang ولا أوامر بتعمل حاجة |
| [[>&2]] في log | الرسايل على stderr |
| [[$__{BASH_SOURCE[0]}]] | مسار الملف ده، حتى جوه source |
| [[cd "$(dirname ...)" && pwd]] | يحوّله لمسار كامل للفولدر |
| [[source "$SCRIPT_DIR/..."]] | يحمّل المكتبة مهما كنت واقف فين |

و [[BASH_SOURCE]] و [[source]] شغالين في bash 3.2 بتاع الماك (من الـ bash man page).`,
          lines: [
            "فانكشن [[log]] في ملف المكتبة: [[printf]] بيملا أول [[%s]] بالوقت ([[date +%T]] = ساعة:دقيقة:ثانية) والتاني بالرسالة ([[$*]]). و [[>&2]] بيبعتها لـ stderr، عشان لو حد خد ناتج السكربت بـ [[$( )]] الرسايل متختلطش بيه.",
            "فانكشن [[need]] بتاخد اسم برنامج: [[command -v \"$1\"]] بينجح لو البرنامج موجود في الـ PATH، و [[> /dev/null]] بيخفي مساره. لو مش موجود، [[||]] بتنفذ اللي بين القوسين المعقوفين: سجّل [[missing: tar]] مثلًا و [[exit 1]]. و [[exit]] هنا بتقفل السكربت كله مش الفانكشن بس، لأن الفانكشن بتشتغل في نفس الشيل.",
            "الوضع الصارم: [[-e]] يوقف السكربت عند أول أمر يفشل، و [[-u]] يوقفه لو استخدمت متغير مش متعرّف (غالبًا غلطة في الاسم)، و [[-o pipefail]] يخلي الـ pipe يفشل لو أي أمر في نصه فشل، مش آخر واحد بس.",
            "بيحسب فولدر السكربت كمسار كامل: [[${BASH_SOURCE[0]}]] هو مسار ملف السكربت ده، و [[dirname]] بيشيل اسم الملف ويسيب الفولدر، و [[cd ... && pwd]] بيحوّله لمسار كامل. الـ [[cd]] ده جوه [[$( )]] فبيحصل في subshell، يعني الفولدر اللي انت واقف فيه مش بيتغير.",
            "[[source]] بينفّذ ملف المكتبة جوه الشيل ده نفسه مش في عملية جديدة، فالفانكشنز اللي اتعرّفت فيه تفضل موجودة بعده. واستخدمنا [[$SCRIPT_DIR]] بدل [[lib/common.sh]] بس، عشان لو شغّلت السكربت من فولدر تاني المسار النسبي مش هيلاقي الملف.",
            "أول استخدام لفانكشن من المكتبة: اتأكد إن [[tar]] متسطب قبل ما نبدأ. لو مش موجود السكربت يقف دلوقتي برسالة واضحة، بدل ما يقع في النص بـ [[command not found]].",
            "تاني فانكشن من المكتبة: بيطبع الوقت والرسالة على stderr. السكربت نفسه معرّفش [[log]]، هي جت من [[source]]، وده الهدف: تكتبها مرة وكل سكربتاتك تستخدمها."
          ],
          sol: R`من [[/tmp]]: [[bash ~/proj/backup.sh]] بيطبع [[[16:27:48] Starting backup]] (بوقتك انت) و exit 0، لأن SCRIPT_DIR بيشاور على فولدر السكربت مهما كنت فين. ولو بدّلت need tar بـ [[need nothing-here]]: [[[16:27:48] missing: nothing-here]] و exit 1، والسطر اللي بعده مش بيتنفذ.

وبالمسار النسبي من /tmp: [[/home/ali/proj/backup.sh: line 4: lib/common.sh: No such file or directory]] و exit 1، لأن source دوّر على lib جوه /tmp. ولو شغّلته من فولدر المشروع هيشتغل، وده اللي بيخلي الغلطة دي تستخبى لحد ما cron يشغّله من فولدر تاني.`,
          ref: [
            { t: R`bash(1): . (source) و BASH_SOURCE`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: dot (.)`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" },
          ],
          pre: [
            "bash/function",
            "bash/set -a و .env",
            "bash/${VAR:-default}",
          ],
        },
        {
          cmd: "arrays",
          title: "لستات",
          desc: R`الـ array متغير واحد شايل لستة: [[SERVERS=("web1" "web2" "db")]] بأقواس عادية، والعناصر بمسافات بينها مش فواصل. والعد بيبدأ من صفر.

[[$__{SERVERS[0]}]] أول عنصر، و [[$__{#SERVERS[@]}]] عددهم ([[#]] قبل الاسم معناها «كام»)، و [[SERVERS+=("cache")]] يضيف عنصر في الآخر. و [["$__{SERVERS[@]}"]] كل العناصر، وبعلامات التنصيص كل عنصر بيفضل لوحده حتى لو فيه مسافة، وده الشكل الصح دايمًا في اللوب.

[[$SERVERS]] لوحدها من غير الأقواس المعقوفة بترجع أول عنصر بس. ولو محتاج لستة بأسامي بدل أرقام (اسم الخدمة وجنبه البورت) شوف درس [[declare -A]].`,
          example: R`SERVERS=("web1" "web2" "db")
echo "$__{SERVERS[0]}"
echo "Count: $__{#SERVERS[@]}"
SERVERS+=("cache")

for s in "$__{SERVERS[@]}"; do
  echo "Deploy to $s"
done`,
          try: "اعمل array بأسامي 3 فولدرات واعملهم في لوب.",
          practice: [
            { lvl: 'سريع', t: R`[[SERVERS=(web1 web2 db)]]: اطبع العدد وآخر واحد بـ [[$__{SERVERS[-1]}]].`, done: R`[[3]] و [[db]].`, sol: R`~~~bash
SERVERS=(web1 web2 db)
echo "$__{#SERVERS[@]} $__{SERVERS[-1]}"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ SERVERS=(web1 web2 db)
$ echo "$__{#SERVERS[@]} $__{SERVERS[-1]}"
3 db
~~~

**ليه كده:** [[$__{#SERVERS[@]}]] عدد العناصر، و [[-1]] آخر عنصر، و [[-2]] اللي قبله. الـ index السالب مش موجود في bash 3.2 بتاع الماك (جرّبناه في image الرسمية [[bash:3.2]])، وهناك اكتب [[$__{SERVERS[$__{#SERVERS[@]}-1]}]]:

~~~text اتشغّل فعلًا (docker run bash:3.2)
$ cat last.sh; bash last.sh; echo "exit=$?"
a=(web1 web2 db)
echo "$__{a[-1]}"
last.sh: line 2: a: bad array subscript

exit=0
$ cat tv.sh; bash tv.sh
a=(web1 web2 db)
test -v "a[0]"; echo "test -v exit=$?"
tv.sh: line 2: test: -v: unary operator expected
test -v exit=2
~~~

**الغلطة الشائعة:** تكتب [[$SERVERS]] من غير index. ده بيرجّع أول عنصر بس، فاللوب لف مرة واحدة:

~~~text اتشغّل فعلًا (ترمنال bash)
$ SERVERS=(web1 web2 db)
$ echo "$SERVERS"
web1
$ for s in $SERVERS; do echo "deploy $s"; done
deploy web1
~~~

للكل: [["$__{SERVERS[@]}"]].` },
            { lvl: 'تطبيق', t: R`ابني arguments أمر في array: [[ARGS=(-czf backup.tar.gz)]]، ولو [[EXCLUDE]] مش فاضي زوّد [[ARGS+=(--exclude="$EXCLUDE")]]، وبعدين [[tar "$__{ARGS[@]}" proj]] على فولدر فيه [[my notes.txt]] و [[node_modules]].`, done: R`[[tar -tzf backup.tar.gz]] فيه [[proj/my notes.txt]] كامل بالمسافة، ومفيهوش node_modules خالص.`, sol: R`~~~bash backup.sh
#!/usr/bin/env bash
EXCLUDE=node_modules
ARGS=(-czf backup.tar.gz)
if [[ -n $EXCLUDE ]]; then
  ARGS+=(--exclude="$EXCLUDE")
fi
tar "$__{ARGS[@]}" proj
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ proj فيه "my notes.txt" و node_modules/pkg)
$ cat backup.sh; bash backup.sh; tar -tzf backup.tar.gz
#!/usr/bin/env bash
EXCLUDE=node_modules
ARGS=(-czf backup.tar.gz)
if [[ -n $EXCLUDE ]]; then
  ARGS+=(--exclude="$EXCLUDE")
fi
tar "$__{ARGS[@]}" proj
proj/
proj/my notes.txt
~~~

**ليه كده:** كل عنصر في الـ array argument واحد بالظبط، و [[+=]] بيزوّد في الآخر، فبنبني الأمر خطوة خطوة حسب الشروط. [["$__{ARGS[@]}"]] بيفرد العناصر كما هي. و [[--exclude=node_modules]] شال الفولدر كله، و [[my notes.txt]] دخل كامل.

**الغلطة الشائعة:** تبني الأمر في نص عادي وتسيبه من غير تنصيص عشان «يتقسم». بيتقسم على **كل** مسافة، حتى اللي جوه اسم الملف:

~~~text اتشغّل فعلًا (نفس الفولدر، str.sh)
$ cat str.sh; bash str.sh; echo "exit=$?"
#!/usr/bin/env bash
ARGS="-czf backup2.tar.gz proj/my notes.txt"
tar $ARGS
tar: proj/my: Cannot stat: No such file or directory
tar: notes.txt: Cannot stat: No such file or directory
tar: Exiting with failure status due to previous errors
exit=2
~~~` },
            { lvl: 'تحدي', t: R`[[mapfile -t lines < file.txt]] واطبعهم مترقمين من 1 باستخدام [[$__{!lines[@]}]]، وبعدين [[unset 'lines[1]']] واطبع العدد والـ indexes.`, done: R`بعد unset العدد [[2]] بس الـ indexes [[0 2]] مش [[0 1]]: الـ array في bash ممكن يبقى فيه فراغات، فاللف بـ [[$__{!lines[@]}]] أأمن من عدّاد من صفر لـ العدد.`, sol: R`~~~bash
mapfile -t lines < file.txt
for i in "$__{!lines[@]}"; do echo "$((i+1)) $__{lines[$i]}"; done
unset 'lines[1]'
echo "count=$__{#lines[@]} indexes=$__{!lines[*]}"
for ((i=0; i<$__{#lines[@]}; i++)); do echo "[$i] $__{lines[$i]}"; done
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash؛ file.txt فيه alpha و beta و gamma)
$ mapfile -t lines < file.txt
$ for i in "$__{!lines[@]}"; do echo "$((i+1)) $__{lines[$i]}"; done
1 alpha
2 beta
3 gamma
$ unset 'lines[1]'
$ echo "count=$__{#lines[@]} indexes=$__{!lines[*]}"
count=2 indexes=0 2
$ for ((i=0; i<$__{#lines[@]}; i++)); do echo "[$i] $__{lines[$i]}"; done
[0] alpha
[1] 
~~~

**ليه كده:** [[mapfile -t]] بيحط كل سطر في عنصر ويشيل الـ newline ([[-t]]). [[$__{!lines[@]}]] الـ indexes نفسها، فبنطبع [[i+1]] عشان الترقيم يبدأ من 1. [[unset 'lines[1]']] (بالتنصيص عشان [[[1]]] متتقريش glob) شال العنصر **ومخلّاش اللي بعده يتزحزح**: فضل [[0 2]].

**الغلطة الشائعة:** آخر سطر: لوب بعدّاد من 0 لـ العدد (2) لف على [[0]] و [[1]]: طبع [[1]] فاضي، و [[gamma]] (اللي في 2) مطلعتش خالص. لف على [[$__{!lines[@]}]] أو [["$__{lines[@]}"]] دايمًا.` },
          ],
          flag: "script",
          deep: {
            why: "محتاج تحفظ لستة في متغير واحد: أسامي سيرفرات، أو فولدرات تتعملها باك أب.",
            how: R`[[SERVERS=("web1" "web2" "db")]] بيعمل array بأقواس عادية، والعناصر بمسافات بينها (مش فواصل).

والوصول بيحتاج أقواس معقوفة بعد الدولار: عنصر برقمه ([[SERVERS[0] ]]، والعد من صفر)، أو كل العناصر ([[SERVERS[@] ]])، أو العدد (بعلامة [[#]] قبل الاسم).

وفي اللوب: الدولار والأقواس المعقوفة وجواها [[SERVERS[@] ]]، وكله بين double quotes. ده بيخلي كل عنصر لوحده حتى لو فيه مسافة، نفس فكرة [["$@"]].

و [[+=]] بيضيف عنصر في الآخر.

الـ arrays في bash محدودة مقارنة بأي لغة برمجة. لو لقيت نفسك محتاج arrays جوه arrays أو عمليات معقدة، ده علامة إن السكربت محتاج يتكتب بـ Python أو Node.`,
            when: "لستة سيرفرات أو فولدرات ثابتة في أول السكربت، وتعدّي عليها بلوب.",
            mistakes: R`فواصل بين العناصر [[("a","b")]]، فتبقى عنصر واحد. ونسيان الأقواس المعقوفة، فـ [[$SERVERS]] لوحدها بترجع أول عنصر بس.`
          },
          teach: R`## الفكرة

الـ array متغير واحد جواه لستة، وكل عنصر ليه رقم بيبدأ من صفر. المثال بيعمل لستة، ويقرا منها، ويضيف عليها، ويلف عليها. اتجرب في container أوبونتو 24.04 (bash 5.2) كيوزر عادي.

---

## ١. [[SERVERS=("web1" "web2" "db")]]

- [[( )]] بعد [[=]] على طول (من غير مسافات) معناها array.
- العناصر بينها **مسافات**. الفاصلة مش فاصل في bash: [[B=("a","b")]] عملت عنصر واحد قيمته [[a,b]].

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ B=("a","b"); declare -p B
declare -a B=([0]="a,b")
~~~

[[declare -p]] بيوريك المتغير زي ما bash شايله:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ SERVERS=("web1" "web2" "db"); declare -p SERVERS
declare -a SERVERS=([0]="web1" [1]="web2" [2]="db")
~~~

[[-a]] = array بأرقام، وكل عنصر جنبه رقمه.

---

## ٢. [[echo "$__{SERVERS[0]}"]]

[[SERVERS[0] ]] العنصر رقم 0، و [[$__{ }]] تجيب قيمته. الأقواس المعقوفة لازمة:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ echo "[$__{SERVERS[0]}]"
[web1]
$ echo "[$__{SERVERS[1]}]"
[web2]
$ echo "[$SERVERS]"
[web1]
$ echo "[$SERVERS[1]]"
[web1[1]]
$ echo "[$__{SERVERS[9]}]"
[]
~~~

من غير الأقواس، bash بياخد [[$SERVERS]] لوحده (وده أول عنصر) ويلزق جنبه [[[1] ]] كنص. ورقم مش موجود بيرجع فاضي من غير error.

---

## ٣. [[echo "Count: $__{#SERVERS[@]}"]]

- [[SERVERS[@] ]]: كل العناصر.
- [[#]] قبل الاسم: «كام؟».

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ echo "Count: $__{#SERVERS[@]}"
Count: 3
~~~

---

## ٤. [[SERVERS+=("cache")]]

[[+=]] بيضيف في الآخر. ولازم الأقواس: [[SERVERS+="cache"]] من غيرها بتلزق النص في آخر العنصر الأول. جربناها على [[S=(web1 web2)]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ S=(web1 web2); S+="cache"; declare -p S
declare -a S=([0]="web1cache" [1]="web2")
$ S=(web1 web2); S+=("cache"); declare -p S
declare -a S=([0]="web1" [1]="web2" [2]="cache")
~~~

---

## ٥. اللوب

~~~bash
for s in "$__{SERVERS[@]}"; do
  echo "Deploy to $s"
done
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ arr.sh هو المثال كله، فأول سطرين من الـ echo اللي قبل اللوب)
$ bash arr.sh
web1
Count: 3
Deploy to web1
Deploy to web2
Deploy to db
Deploy to cache
~~~

[["$__{SERVERS[@]}"]] بالـ double quotes معناها «كل عنصر كلمة لوحده، زي ما هو». الفرق بيبان مع عنصر فيه مسافة، زي [[DIRS=("src" "public" "my logs")]] بتاعة الحل:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ printf بيطبع كل كلمة وصلته بين أقواس)
$ DIRS=("src" "public" "my logs")
$ printf "[%s] " "$__{DIRS[@]}"; echo
[src] [public] [my logs] 
$ printf "[%s] " $__{DIRS[@]}; echo
[src] [public] [my] [logs] 
$ printf "[%s] " "$__{DIRS[*]}"; echo
[src public my logs] 
~~~

من غير تنصيص [[my logs]] اتقسمت، و [[*]] بدل [[@]] لزقت الكل في نص واحد. فالشكل الأول هو الصح في اللوب.

---

## الخلاصة

| الكتابة | الناتج |
|---|---|
| [[arr=("a" "b")]] | array، العناصر بمسافات |
| [[$__{arr[0]}]] | أول عنصر |
| [[$__{#arr[@]}]] | العدد |
| [[arr+=("c")]] | ضيف في الآخر |
| [["$__{arr[@]}"]] | كل عنصر لوحده (للوب) |
| [[$arr]] | أول عنصر بس، غالبًا غلطة |

وكل ده موجود في bash 3.2 بتاع الماك. أما [[$__{arr[-1]}]] (آخر عنصر، طبع [[cache]] هنا) فمحتاجة bash 4.3 أو أحدث (من الـ bash changelog، مش متجرّب على ماك).

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ SERVERS+=("cache"); echo "$__{SERVERS[-1]}"
cache
~~~`,
          lines: [
            "اعمل array اسمه [[SERVERS]] فيه ٣ عناصر. الأقواس هي اللي بتخليه array، والمسافة بتفصل العناصر، ومينفعش مسافات حوالين [[=]] زي أي متغير في bash.",
            "اطبع أول عنصر: [[web1]]، لأن العد بيبدأ من صفر. والأقواس المعقوفة لازمة: من غيرها bash بياخد [[$SERVERS]] لوحده (أول عنصر) ويلزق جنبه النص [0]، فيطبع web1 وبعدها [0].",
            "[[${#SERVERS[@]}]] بترجّع عدد العناصر: [[@]] معناها «كل العناصر» و [[#]] قبل الاسم معناها «عدّهم»، فيطبع [[Count: 3]]. مفيدة لو عايز تتأكد إن اللستة مش فاضية قبل ما تلف عليها.",
            "ضيف عنصر جديد في الآخر فيبقى العدد ٤. الأقواس مهمة: [[SERVERS+=\"cache\"]] من غيرها بتلزق الكلمة في أول عنصر فيبقى [[web1cache]] بدل ما تضيف عنصر.",
            "لف على كل العناصر واحد واحد في [[s]]. [[\"${SERVERS[@]}\"]] بالتنصيص بتطلع كل عنصر كلمة لوحده حتى لو فيه مسافة؛ من غير التنصيص عنصر زي [[my server]] كان هيتقسم لاتنين.",
            "اطبع [[Deploy to web1]] وبعدها web2 و db و cache بنفس ترتيب الإضافة. في سكربت حقيقي هنا تحط أمر الديبلوي الفعلي على السيرفر ده.",
            "قفلة اللوب، بعد ما لف على الـ ٤ عناصر."
          ],
          sol: R`الناتج [[made src]] و [[made public]] و [[made my logs]] و [[Count: 3]]، و [[ls]] بيوريك 3 فولدرات بس، منهم [[my logs]] فولدر واحد بمسافة.

السر في [["$__{DIRS[@]}"]] بعلامات التنصيص: كل عنصر بيطلع زي ما هو. لو كتبتها من غير تنصيص، [[my logs]] هتتقسم لـ [[my]] و [[logs]] وهيطلعلك 4 فولدرات. وخلي بالك من [[DIRS=("a", "b")]] بفاصلة: الفاصلة بتبقى جزء من الاسم ([[a,]])، والعناصر بتتفصل بمسافات بس.`,
          solCode: R`#!/usr/bin/env bash
DIRS=("src" "public" "my logs")
for d in "$__{DIRS[@]}"; do
  mkdir -p "$d"
  echo "made $d"
done
echo "Count: $__{#DIRS[@]}"`,
          ref: [
            { t: R`bash(1): Arrays و mapfile`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
          ],
          pre: [
            "bash/for",
            "bash/tar",
          ],
        },
        {
          cmd: "declare -A",
          title: "لستة بأسامي بدل الأرقام (associative array)",
          desc: R`الـ array العادي عناصره بأرقام (0 و 1 و 2). [[declare -A]] بيعمل array بأسامي (keys) بدل الأرقام، زي object في JavaScript: [[PORTS[api]=3000]]. ولازم [[declare -A]] قبل ما تستخدمه، وإلا bash هيعامله array عادي ويبوّظ القيم من غير ما يقولك.

[[$__{PORTS[api]}]] القيمة بتاعة api. و [[$__{!PORTS[@]}]] بـ [[!]] قبل الاسم بيجيب كل الأسامي (keys)، و [[$__{PORTS[@]}]] كل القيم، و [[$__{#PORTS[@]}]] العدد. فاللوب على [["$__{!PORTS[@]}"]] بيلف على الأسامي، وجواه بتجيب قيمة كل واحد. و [[-v]] جوه الشرط بيسأل «الاسم ده موجود؟».

الترتيب مش مضمون: الأسامي ممكن تطلع بأي ترتيب، فلو محتاجها مترتبة اعملها sort. ومحتاج bash 4 أو أحدث، فمش شغال على bash الماك القديم.`,
          example: R`#!/usr/bin/env bash
declare -A PORTS=([web]=80 [api]=3000 [db]=5432)
PORTS[redis]=6379
echo "API port: $__{PORTS[api]}"
echo "Services: $__{#PORTS[@]}"
for name in "$__{!PORTS[@]}"; do
  echo "$name -> $__{PORTS[$name]}"
done
[[ -v PORTS[cache] ]] || echo "no cache service"`,
          try: "اعدّ كل كلمة اتكررت كام مرة في لستة كلمات باستخدام declare -A، واطبع النتيجة مترتبة بالعدد من الأكبر.",
          practice: [
            { lvl: 'سريع', t: R`[[declare -A URLS=([prod]=https://example.com [dev]=http://localhost:3000)]]، وسكربت بيطبع URL البيئة اللي في أول argument، ويخرج 2 لو مش موجودة ([[test -v "URLS[$1]"]]).`, done: R`[[bash url.sh prod]] بيطبع [[https://example.com]]، و [[bash url.sh qa; echo $?]] بيطبع [[2]]. على الماك محتاج bash من brew زي ما الملاحظة بتقول.`, sol: R`~~~bash url.sh
#!/usr/bin/env bash
# url.sh ENV: prints the URL of an environment; exit 2 if there is no such environment
declare -A URLS=([prod]=https://example.com [dev]=http://localhost:3000)
if ! test -v "URLS[$1]"; then
  echo "url.sh: unknown environment '$1' (have: $__{!URLS[*]})" >&2
  exit 2
fi
echo "$__{URLS[$1]}"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2، يوزر ali)
$ bash url.sh prod
https://example.com
$ bash url.sh qa; echo "exit=$?"
url.sh: unknown environment 'qa' (have: prod dev)
exit=2
~~~

**ليه كده:** [[declare -A]] بيعمل array بمفاتيح نصوص. [[test -v "URLS[$1]"]] بيسأل «المفتاح ده موجود؟» من غير ما يفرّق إذا كانت القيمة فاضية ولا لأ ([[test -v]] مش موجود في bash 3.2، وده متشاف في أول تمرين في درس arrays، و [[declare -A]] نفسها مش موجودة هناك). و [[$__{!URLS[*]}]] المفاتيح، استخدمناها في الرسالة عشان اليوزر يعرف المتاح.

**الغلطة الشائعة:** تنسى [[declare -A]]. bash بيعمل array عادي بأرقام، وأي مفتاح نص بيتحسب كرقم (متغير مش موجود = 0)، فكل المفاتيح بقت [[0]] وآخر قيمة كتبت فوق الكل:

~~~text اتشغّل فعلًا (ترمنال bash)
$ x=(); x[web]=80; x[db]=5432; echo "$__{#x[@]} $__{x[web]}"
1 5432
$ declare -p x
declare -a x=([0]="5432")
~~~` },
            { lvl: 'تطبيق', t: R`عدّ status codes من لوج كل سطر فيه زي [[GET /a 200]]: [[while read -r _ _ code]] و [[count[$code]=$(( $__{count[$code]:-0} + 1 ))]]، واطبع كل كود وعدده مترتب.`, done: R`لملف فيه ٣ مرات 200 ومرتين 404 ومرة 500 بيطبع [[200 3]] و [[404 2]] و [[500 1]].`, sol: R`~~~bash codes.sh
#!/usr/bin/env bash
# codes.sh LOG: how many times each status code appears ("GET /a 200" lines)
declare -A count
while read -r _ _ code; do
  count[$code]=$(( $__{count[$code]:-0} + 1 ))
done < "$1"
for c in "$__{!count[@]}"; do
  echo "$c $__{count[$c]}"
done | sort -n
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ access.log فيه 200 تلات مرات و 404 مرتين و 500 مرة)
$ bash codes.sh access.log
200 3
404 2
500 1
~~~

**ليه كده:** [[read -r _ _ code]] بياخد الخانة التالتة. [[$__{count[$code]:-0}]] صفر لو الكود جديد، و [[+ 1]]. في الآخر بنلف على المفاتيح ونطبع، و [[| sort -n]] بيرتّب.

**الغلطة الشائعة:** تشيل [[sort]] وتتوقع الترتيب. الـ associative array مالوش ترتيب، bash بيطلّع المفاتيح بترتيب داخلي:

~~~text اتشغّل فعلًا (ترمنال bash)
$ declare -A n=([500]=1 [200]=3 [404]=2 [301]=1)
$ echo "$__{!n[@]}"
404 200 301 500
~~~` },
            { lvl: 'تحدي', t: R`جمّع حجم الملفات حسب الامتداد في فولدر كامل (find -print0 من الدرس اللي فات، و [[stat -c %s]])، واطبع الامتدادات مترتبة من الأكبر. ولو السكربت فيه [[set -e]] استخدم [[x=$(( x + 1 ))]] مش [[((x++))]].`, done: R`مجموع [[.log]] بتاعك نفس [[find . -name '*.log' -printf '%s\n' | awk '{s+=$1} END {print s}']]. و [[bash -c 'set -e; n=0; ((n++)); echo ok']] مبيطبعش ok وبيخرج 1: [[((n++))]] وهي صفر بيرجع فشل و set -e بيوقف.`, sol: R`~~~bash size-by-ext.sh
#!/usr/bin/env bash
# size-by-ext.sh [DIR]: total bytes per extension, biggest first
set -e
declare -A size
while IFS= read -r -d '' f; do
  b=$__{f##*/}
  if [[ $__{b#.} == *.* ]]; then ext=$__{b##*.}; else ext="(none)"; fi
  size[$ext]=$(( $__{size[$ext]:-0} + $(stat -c %s -- "$f") ))
done < <(find "$__{1:-.}" -type f -print0)
for e in "$__{!size[@]}"; do
  printf '%s %s\n' "$__{size[$e]}" "$e"
done | sort -rn
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ logs فيه a.log 3000 بايت و old/b.log 1500، و notes.txt و Makefile، والسكربت نفسه)
$ bash size-by-ext.sh
4500 log
800 txt
402 sh
200 (none)
$ find . -name '*.log' -printf '%s\n' | awk '{s+=$1} END {print s}'
4500
$ bash -c 'set -e; n=0; ((n++)); echo ok'; echo "exit=$?"
exit=1
$ bash -c 'set -e; n=0; n=$((n + 1)); echo ok n=$n'
ok n=1
~~~

**ليه كده:**
- الامتداد من **اسم الملف** بس ([[$__{f##*/}]] الأول)، عشان نقطة في اسم فولدر متتحسبش، و [[(none)]] للملفات اللي مالهاش امتداد (زي [[Makefile]]).
- [[stat -c %s]] الحجم بالبايت، و [[size[$ext]=$(( ... + ... ))]] بيجمع.
- [[printf '%s %s\n' الحجم الامتداد | sort -rn]]: الرقم الأول عشان sort يرتب عليه من الأكبر.
- المجموع 4500 زي find + awk.

والسكربت فيه [[set -e]]، فالعدّ بـ [[x=$(( x + 1 ))]] مش [[((x++))]]: [[((n++))]] بيرجّع القيمة **القديمة** (0)، و [[(( 0 ))]] = فشل، فـ set -e وقف السكربت قبل ok.

**الغلطة الشائعة:** نفس الفخ يحصل لما أول ملف يتعد في لوب. السكربت بيقف بعد أول لفة من غير رسالة ويبان كأنه خلص. لو لازم [[((...))]] اكتب [[((++n))]] (بيرجّع القيمة الجديدة، 1 = نجاح):

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ bash -c 'set -e; n=0; ((++n)); echo ok n=$n'
ok n=1
~~~` },
          ],
          flag: "script",
          mac: ["diff", R`مش موجود في bash 3.2 بتاع الماك: [[declare: -A: invalid option]]. سطّب [[brew install bash]]، والـ shebang [[#!/usr/bin/env bash]] هيستخدم الجديد لوحده.`],
          deep: {
            why: "ساعات اللستة بتاعتك أزواج: خدمة وبورتها، وسيرفر وعنوانه، وامتداد وفولدره، أو كلمة وعدد مراتها. بـ array عادي هتعمل اتنين وتفضل تظبط الأرقام بينهم. الـ associative array بيخلي كل قيمة باسمها.",
            how: R`[[declare -A PORTS=([web]=80 ...)]] بيعرّف ويملا مرة واحدة، وكل عنصر شكله المفتاح بين أقواس مربعة وبعده [[=]] والقيمة. وتقدر تضيف بعدها [[PORTS[redis]=6379]] أو تغيّر قيمة بنفس الطريقة، وتمسح بـ [[unset 'PORTS[db]']].

[[$__{!PORTS[@]}]] الأسامي، وبعلامات التنصيص كل اسم لوحده حتى لو فيه مسافة. وجوه اللوب [[$__{PORTS[$name]}]] القيمة.

و [[-v]] مع اسم العنصر بيرجع صح لو المفتاح موجود حتى لو قيمته فاضية، وده أدق من إنك تسأل القيمة فاضية ولا لأ.

وللعد: [[$__{count[$w]:-0}]] بيرجع 0 أول مرة الكلمة تظهر (القيمة الافتراضية من درس [[$__{VAR:-default}]])، و [[$(( ))]] بيزوّد واحد.

ليه لازم declare؟ لأن من غيرها bash بيفتكره array عادي، والمفتاح [[api]] بيتحسب كرقم (متغير اسمه api مش موجود = 0)، فكل الأسامي بتبقى العنصر رقم 0، وكل قيمة بتكتب فوق اللي قبلها.`,
            when: "إعدادات أزواج في أول السكربت (خدمات وبورتات، بيئات وسيرفرات)، وعدّ تكرار حاجات (IPs في لوج، امتدادات في فولدر)، وجدول تحويل (امتداد وفولدره).",
            mistakes: R`نسيان [[declare -A]]، فكل القيم تتكتب فوق بعض في عنصر واحد من غير error. والاعتماد على ترتيب الأسامي. واللوب على [[$__{PORTS[@]}]] (القيم) وانت عايز الأسامي، والفرق [[!]] بس. واستخدامه في سكربت هيشتغل على bash 3.2.`
          },
          teach: R`## الفكرة

نفس الـ array، بس كل قيمة ليها اسم (key) بدل رقم: [[web]] قيمتها 80، و [[api]] قيمتها 3000. المثال بيعرّف لستة خدمات وبورتاتها، ويقرا منها، ويلف عليها، ويسأل عن اسم مش موجود. اتجرب في container أوبونتو 24.04 (bash 5.2).

---

## ١. [[declare -A PORTS=([web]=80 [api]=3000 [db]=5432)]]

| الحتة | معناها |
|---|---|
| [[declare]] | عرّف متغير بنوع معين |
| [[-A]] | Associative: مفاتيحه أسامي. ([[-a]] الصغيرة = بأرقام) |
| [[[web]=80]] | المفتاح بين أقواس مربعة، و [[=]]، والقيمة |

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ declare -A PORTS=([web]=80 [api]=3000 [db]=5432)
$ PORTS[redis]=6379
$ declare -p PORTS
declare -A PORTS=([db]="5432" [api]="3000" [web]="80" [redis]="6379" )
~~~

(ده بعد سطر redis.) لاحظ الترتيب: مش زي ما كتبناه. الـ associative array مش بيحفظ ترتيب.

### [[declare]] جوه فانكشن

[[declare]] جوه فانكشن بيعمل المتغير local زي [[local]] بالظبط، فبيختفي لما الفانكشن تخلص. ولو عايز تعرّف الـ array جوه فانكشن ويفضل بعدها: [[declare -gA]] ([[-g]] = global):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ cat func.sh; bash func.sh
setup() { declare -A M=([a]=1); }
setup; declare -p M
setup2() { declare -gA M=([a]=1); }
setup2; declare -p M
func.sh: line 2: declare: M: not found
declare -A M=([a]="1" )
~~~

---

## ٢. [[PORTS[redis]=6379]]

مفتاح جديد بيتضاف، ومفتاح موجود قيمته بتتغير. بنفس الشكل.

---

## ٣. القراية

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ echo "API port: $__{PORTS[api]}"
API port: 3000
$ echo "Services: $__{#PORTS[@]}"
Services: 4
~~~

[[$__{PORTS[api]}]] قيمة المفتاح، و [[#]] قبل الاسم العدد، زي الـ array العادي.

---

## ٤. اللوب على الأسامي

~~~bash
for name in "$__{!PORTS[@]}"; do
  echo "$name -> $__{PORTS[$name]}"
done
~~~

[[!]] قبل الاسم معناها «هات المفاتيح مش القيم». طبعنا [[echo "values: $__{PORTS[@]}"]] و [[echo "keys: $__{!PORTS[@]}"]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ echo "values: $__{PORTS[@]}"
values: 5432 3000 80 6379
$ echo "keys: $__{!PORTS[@]}"
keys: db api web redis
~~~

فـ [[name]] بياخد [[db]] ثم [[api]]... وجوه اللوب [[$__{PORTS[$name]}]] بيجيب قيمته:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ for name in "$__{!PORTS[@]}"; do echo "$name -> $__{PORTS[$name]}"; done
db -> 5432
api -> 3000
web -> 80
redis -> 6379
~~~

والترتيب تاني مش زي الكتابة. لو محتاجه مترتب: [[... done | sort]].

---

## ٥. [[-v]]: المفتاح موجود؟

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ [[ -v PORTS[cache] ]] || echo "no cache service"
no cache service
~~~

[[-v]] بيسأل «المتغير (أو العنصر) ده متعرّف؟». جربنا مفتاح قيمته فاضية [[PORTS[empty]=""]]: [[-v]] قال موجود، والمقارنة بـ [[-n]] قالت فاضي. يعني [[-v]] بيفرق بين «مش موجود» و «موجود وفاضي».

والمسح: [[unset 'PORTS[db]']]، وبعدها المفاتيح بقت [[api web empty redis]]. والتنصيص حوالين [['PORTS[db]']] عشان الشيل ميفتكرش [[[db] ]] نمط ملفات:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ PORTS[empty]=""
$ [[ -v PORTS[empty] ]] && echo "-v: exists"
-v: exists
$ [[ -n $__{PORTS[empty]} ]] || echo "-n: empty"
-n: empty
$ unset 'PORTS[db]'; echo "keys: $__{!PORTS[@]}"
keys: api web empty redis
~~~

---

## ٦. من غير [[declare -A]]

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ X=([web]=80 [api]=3000 [db]=5432); declare -p X
declare -a X=([0]="5432")
~~~

من غير ولا error: bash عمله array بأرقام، وحسب [[web]] و [[api]] و [[db]] كأرقام (متغيرات مش موجودة = 0)، فالتلاتة اتكتبوا في الخانة 0 وفضل آخر واحد.

---

## ٧. الحل: عدّ الكلمات

~~~bash
declare -A count
for w in apple pear apple fig apple pear; do
  count[$w]=$(( $__{count[$w]:-0} + 1 ))
done
~~~

من جوه لبرة:

1. [[$__{count[$w]:-0}]]: قيمة الكلمة، ولو مش موجودة لسه [[0]].
2. [[$(( ... + 1 ))]]: زوّد واحد.
3. [[count[$w]=]]: احفظها تاني.

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ count-nodecl.sh = count.sh من غير أول سطر)
$ cat count.sh
declare -A count
for w in apple pear apple fig apple pear; do
  count[$w]=$(( $__{count[$w]:-0} + 1 ))
done
for w in "$__{!count[@]}"; do echo "$__{count[$w]} $w"; done | sort -rn
$ bash count.sh
3 apple
2 pear
1 fig
$ bash count-nodecl.sh
6 0
~~~

[[sort -rn]]: [[-n]] رتّب كأرقام، و [[-r]] من الأكبر. ومن غير سطر [[declare -A count]] طلع سطر واحد: [[6 0]].

---

## الخلاصة

| الكتابة | المعنى |
|---|---|
| [[declare -A M]] | لازم الأول قبل أي استخدام، وإلا المفاتيح تتفهم أرقام |
| [[M[key]=value]] | ضيف أو غيّر |
| [[$__{M[key]}]] | قيمة المفتاح ده، وبترجع فاضية لو مش موجود |
| [[$__{!M[@]}]] | كل المفاتيح، من غير ترتيب مضمون |
| [[$__{M[@]}]] | كل القيم من غير المفاتيح |
| [[$__{#M[@]}]] | عدد العناصر، يعني أزواج المفتاح والقيمة |
| [[-v M[key] ]] جوه الشرط | صح لو المفتاح موجود، حتى لو قيمته فاضية |

وعلى الماك: bash 3.2 مفيهوش [[-A]] ولا [[-v]] (اتضاف في bash 4.2). جربناهم في الـ image الرسمية [[bash:3.2]]، نفس نسخة bash اللي على الماك بس على لينكس:

~~~text اتشغّل فعلًا (docker image bash:3.2، bash 3.2.57)
$ bash --version | head -1
GNU bash, version 3.2.57(1)-release (x86_64-pc-linux-musl)
$ cat m1.sh; bash m1.sh
declare -A M
echo "exit=$?"
m1.sh: line 1: declare: -A: invalid option
declare: usage: declare [-afFirtx] [-p] [name[=value] ...]
exit=2
$ cat m2.sh; bash m2.sh; echo "exit=$?"
X=1
[[ -v X ]] && echo set
m2.sh: line 2: conditional binary operator expected
m2.sh: line 2: syntax error near $__btX'
m2.sh: line 2: $__bt[[ -v X ]] && echo set'
exit=2
~~~

الحل على الماك: سطّب bash جديد بـ [[brew install bash]] (من Homebrew، مش متجرّب هنا).`,
          lines: [
            "[[declare -A]] بيعرّف associative array: مفاتيحه أسامي بدل أرقام، وكل عنصر مكتوب [[[web]=80]] يعني المفتاح بين أقواس مربعة وبعده القيمة. لازم [[declare -A]] الأول: من غيرها bash بيعامل [[web]] و [[api]] كأرقام قيمتها صفر، فكلهم يدوسوا على نفس الخانة ويفضل عنصر واحد.",
            "ضيف مفتاح جديد [[redis]] بقيمة [[6379]]. نفس الكتابة بتغيّر القيمة لو المفتاح موجود قبل كده، يعني [[PORTS[web]=8080]] كانت هتبدّل الـ 80.",
            "هات قيمة مفتاح واحد بالاسم، فيطبع [[API port: 3000]]. والأقواس المعقوفة لازمة زي أي array. ولو المفتاح مش موجود بيرجع نص فاضي، فمتعتمدش على ده عشان تعرف المفتاح موجود ولا لأ (ده شغل السطر الأخير).",
            "[[#]] قبل الاسم و [[@]] جوه الأقواس يعني عدد العناصر: ٣ من التعريف وواحد ضفناه، فيطبع [[Services: 4]].",
            "[[!]] قبل الاسم بتطلع المفاتيح ([[web]] و [[api]] ...) بدل القيم، واللوب بيحط كل مفتاح في [[name]]. الترتيب مش مضمون: في التجربة طلع [[db]] الأول، فمتعتمدش إنها هتيجي بترتيب الكتابة.",
            "اطبع المفتاح وقيمته زي [[web -> 80]]. [[${PORTS[$name]}]] بتجيب القيمة بمفتاح جاي من متغير، وده اللي بيخلي اللوب على المفاتيح مفيد.",
            "قفلة اللوب بعد ما يطبع الـ ٤ خدمات.",
            "[[-v]] جوه الشرط بتسأل «المفتاح [[cache]] موجود في PORTS؟» (حتى لو قيمته فاضية بيعتبره موجود). هو مش موجود، فالشرط يفشل و [[||]] تنفذ الـ echo وتطبع [[no cache service]]. ده أدق من إنك تشوف القيمة فاضية ولا لأ."
          ],
          sol: R`الكود تحت بيطبع [[3 apple]] و [[2 pear]] و [[1 fig]]. أول مرة كلمة تظهر [[$__{count[$w]:-0}]] بترجع 0، فالعدد يبقى 1، وبعدين بيزيد. واللوب التاني بيطبع العدد قبل الكلمة، و [[sort -rn]] يرتب بالعدد من الأكبر، لأن ترتيب المفاتيح نفسه مش مضمون.

ولو نسيت سطر [[declare -A count]]، هيطلع سطر واحد بس: [[6 0]]. كل الكلمات اتحسبت كمفتاح رقم 0، فالعدّاد عدّ الست كلمات في خانة واحدة. و [[declare -p count]] بيوريك المتغير اتعمل إزاي: [[declare -a count=([0]="6")]]؛ الـ [[-a]] الصغيرة يعني array بأرقام، و [[-A]] الكبيرة يعني بأسامي.`,
          solCode: R`declare -A count
for w in apple pear apple fig apple pear; do
  count[$w]=$(( $__{count[$w]:-0} + 1 ))
done
for w in "$__{!count[@]}"; do
  echo "$__{count[$w]} $w"
done | sort -rn`,
          ref: [
            { t: R`bash(1): Arrays (declare -A) و test -v`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`stat(1): -c %s`, url: "https://man7.org/linux/man-pages/man1/stat.1.html" },
          ],
          pre: [
            "bash/arrays",
            "bash/while read",
            "bash/find -print0 | while read",
          ],
        }
      ]
    }
]);
