// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "السكربت: بيتعمل وبيشتغل إزاي",
      l: 3,
      projects: [
        { lvl: 'صغير', t: R`سكربت صباح الخير`, what: R`[[morning.sh]] بيطبع التاريخ، والطقس أو أي سطر من [[curl -s]] لو حابب، والمساحة الفاضية على [[/]]، وآخر ٣ أوامر في الـ history مش مهم. المهم إنه بـ shebang و [[chmod +x]] وبيتشغّل باسمه من [[~/bin]]. من دروس الوحدة الأولى والتالت.`, done: R`[[morning]] بيشتغل من أي فولدر، و [[type morning]] بيطبع مساره في [[~/bin]]، و [[shellcheck]] عليه مبيطبعش حاجة.`, sol: R`~~~bash ~/bin/morning
#!/usr/bin/env bash
# morning: صباح الخير: التاريخ، والمساحة الفاضية على /، وآخر ٣ أوامر في الـ history
echo "صباح الخير يا $USER، النهارده $(date '+%A %F')"
echo "فاضي على /: $(df -h --output=avail / | tail -1 | tr -d ' ')"
echo "آخر ٣ أوامر:"
tail -n 3 "$__{HISTFILE:-$HOME/.bash_history}" 2>/dev/null | sed 's/^/  /'
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، ~/bin في الـ PATH من ~/.bashrc، و ~/.bash_history فيه ٣ أوامر للتجربة؛ الترمنال الجديد bash تفاعلي جوه script)
$ shellcheck ~/bin/morning && echo clean
clean
$ script -qec "bash -ic 'cd /tmp; type morning; morning'" /dev/null | tr -d '\r'
morning is /home/ali/bin/morning
صباح الخير يا ali، النهارده Wednesday 2026-12-23
فاضي على /: 947G
آخر ٣ أوامر:
  ls -la
  git status
  df -h
~~~

**هتشوف إيه:** shellcheck نضيف، و [[type morning]] بيقول [[/home/ali/bin/morning]] من [[/tmp]]، والسكربت طبع التاريخ باسم اليوم والمساحة الفاضية وآخر ٣ أوامر.

**كل جزء بيعمل إيه:**
- **من غير [[.sh]]:** اسمه [[morning]] بس عشان تكتبه زي أي أمر؛ الـ shebang هو اللي بيحدد إنه bash.
- **[[df -h --output=avail /]]:** عمود المساحة الفاضية بس، و [[tail -1]] بيشيل العنوان، و [[tr -d ' ']] المسافات.
- **[[tail -n 3 "$__{HISTFILE:-$HOME/.bash_history}"]]:** السكربت شيل غير تفاعلي ومعندوش history بتاعه، فبيقرا ملف الـ history نفسه. [[2>/dev/null]] لو الملف مش موجود.

**الغلطة الشائعة:** تكتب [[history 3]] جوه السكربت: مش هيطبع حاجة، لأن الـ history شغال في الشيل التفاعلي بس. والسطور بتتكتب في الملف لما الترمنال يتقفل، فآخر أوامر الجلسة الحالية مش هتبان.` },
        { lvl: 'صغير', t: R`[[~/bin]] بتاعك`, what: R`انقل ٣ أوامر طويلة بتكتبها كتير (زي أمر «أكتر ١٠ IPs»، أو فحص البورتات، أو باك أب فولدر بـ tar) لـ ٣ سكربتات في [[~/bin]] بأسامي قصيرة. درس «chmod +x و ./».`, done: R`التلاتة بيشتغلوا بأسمائهم بعد ما تفتح ترمنال جديد (يعني الـ PATH في [[~/.bashrc]] مش في الجلسة بس)، وكل واحد [[ls -l]] بيوريه [[-rwxr-xr-x]].`, sol: R`~~~bash ~/bin/topips
#!/usr/bin/env bash
# topips [LOG]: أكتر ١٠ IPs في لوج nginx (أول عمود)
awk '{print $1}' "$__{1:-/var/log/nginx/access.log}" | sort | uniq -c | sort -rn | head -10
~~~

~~~bash ~/bin/ports
#!/usr/bin/env bash
# ports: البورتات اللي فيها حد سامع (TCP)، من غير عناوين
ss -tlnH | awk '{print $4}' | sort -u
~~~

~~~bash ~/bin/bk
#!/usr/bin/env bash
# bk DIR: باك أب لفولدر في tar.gz باسمه والتاريخ، جنبه
d=$__{1:?استخدام: bk DIR}
tar -czf "$__{d%/}-$(date +%F).tar.gz" "$d" && ls -l "$__{d%/}-$(date +%F).tar.gz"
~~~

~~~text اتشغّل فعلًا: نفس التشغيلة (access.log فيه ٣ سطور تجربة، و python سامع على 8000، وفولدر site فيه ملف؛ sed بيستبدل التاريخ في ناتج ls بكلمة DATE)
$ ls -l ~/bin | awk "NR>1 {print \$1, \$NF}"
-rwxr-xr-x bk
-rwxr-xr-x morning
-rwxr-xr-x ports
-rwxr-xr-x topips
$ tail -1 ~/.bashrc
export PATH="$HOME/bin:$PATH"
$ script -qec "bash -ic 'cd ~/lab; topips access.log; ports; bk site'" /dev/null | tr -d '\r' | sed 's/ [A-Z][a-z][a-z] [0-9 ]* [0-9:]* / DATE /'
      2 198.51.100.7
      1 203.0.113.9
0.0.0.0:8000
-rw-r--r-- 1 ali ali 157 DATE site-2026-12-23.tar.gz
~~~

**هتشوف إيه:** التلاتة [[-rwxr-xr-x]]، وسطر الـ PATH آخر [[.bashrc]]، وفي ترمنال جديد التلاتة اشتغلوا بأسمائهم: أكتر IP، والبورت 8000، وملف الباك أب.

**كل جزء بيعمل إيه:**
- **[[$__{1:-/var/log/nginx/access.log}]]:** المسار الافتراضي لو مدتهوش حاجة، وتقدر تدّيله لوج تاني.
- **[[ss -tlnH]]:** [[-H]] من غير سطر العناوين، فـ awk مش محتاج [[NR>1]].
- **[[$__{d%/}]] في [[bk]]:** بيشيل [[/]] من الآخر لو كتبت [[bk site/]]، عشان الاسم ميبقاش [[site/-2026...]].
- **الـ PATH في [[.bashrc]] مش [[export]] في الجلسة:** عشان يفضل في كل ترمنال جديد، وده اللي اتجرّب بـ bash تفاعلي جديد.

**الغلطة الشائعة:** تسمّي سكربت باسم أمر موجود (زي [[test]] أو [[ports]] لو فيه برنامج بالاسم ده): لأن [[~/bin]] في **أول** الـ PATH، بتاعك هيكسب، وسكربتات تانية بتستخدم الأمر الأصلي هتتلخبط. [[type -a اسم]] قبل ما تختار.` },
        { lvl: 'متوسط', t: R`sysinfo.sh كامل`, what: R`طوّر سكربت تمرين «أول سكربت» لتقرير صغير: اسم الجهاز، والـ uptime، والـ IP المحلي، والـ gateway، والديسكات اللي فوق 80% بـ [[awk]]، والبورتات المكشوفة بـ [[ss]]. وكل جزء عنوانه في سطر. من وحدات «معالجة النصوص» و «الشبكات: المفاهيم» والوحدة دي.`, done: R`[[shellcheck sysinfo.sh]] نضيف، و [[bash -x]] بيوري كل أمر اتنفّذ، ولو مفيش ديسك فوق 80% بيكتب «تمام» بدل سطر فاضي.`, sol: R`~~~bash sysinfo.sh
#!/usr/bin/env bash
# sysinfo.sh: تقرير صغير عن الجهاز، كل جزء بعنوان
section() { printf '\n== %s\n' "$1"; }

section "الجهاز"
echo "الاسم: $(hostname)"
echo "شغال من: $(uptime -p)"

section "الشبكة"
ip_local=$(ip -4 -br addr | awk '$1 != "lo" {sub(/\/.*/, "", $3); print $1 " " $3}')
echo "$__{ip_local:-مفيش IPv4}"
echo "الـ gateway: $(ip route | awk '/^default/ {print $3; exit}')"

section "ديسكات فوق 80%"
full=$(df -h --output=pcent,target -x tmpfs -x devtmpfs | awk 'NR > 1 && $1 + 0 > 80')
echo "$__{full:-تمام، مفيش}"

section "بورتات مكشوفة (مش على 127.0.0.1)"
open=$(ss -tlnH | awk '$4 !~ /^(127\.|\[::1\])/ {print $4}' | sort -u)
echo "$__{open:-مفيش}"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة في container ubuntu:24.04 (--privileged عشان نركّب ديسك تجربة: ملف 20M متهيّأ ext4 على /data واتملا لفوق 80%)
$ shellcheck sysinfo.sh && echo clean
clean
$ ./sysinfo.sh

== الجهاز
الاسم: lab
شغال من: up 1 hour, 34 minutes

== الشبكة
eth0@if62 172.17.0.4
الـ gateway: 172.17.0.1

== ديسكات فوق 80%
تمام، مفيش

== بورتات مكشوفة (مش على 127.0.0.1)
مفيش
$ head -c 12500k /dev/zero > /data/fill; df -h --output=pcent,fstype,target /data
Use% Type Mounted on
 92% ext4 /data
$ ./sysinfo.sh | sed -n "/ديسكات/,/^\$/p"
== ديسكات فوق 80%
 92% /data

$ bash -x sysinfo.sh 2>&1 >/dev/null | head -8
+ section الجهاز
+ printf '\n== %s\n' الجهاز
++ hostname
+ echo 'الاسم: lab'
++ uptime -p
+ echo 'شغال من: up 1 hour, 34 minutes'
+ section الشبكة
+ printf '\n== %s\n' الشبكة
~~~

**هتشوف إيه:** shellcheck نضيف، والتقرير ٤ أجزاء بعناوين، وأول مرة «تمام، مفيش» في الديسكات بدل سطر فاضي، وبعد ما ملينا ديسك التجربة ظهر [[92% /data]]. و [[bash -x]] بيوري كل أمر اتنفّذ بقيمه.

**كل جزء بيعمل إيه:**
- **[[section()]]:** فانكشن صغيرة للعنوان، فكل الأجزاء شكلها واحد.
- **[[$__{full:-تمام، مفيش}]]:** لو المتغير فاضي اطبع البديل، وده اللي بيمنع السطر الفاضي.
- **[[$1 + 0 > 80]] في awk:** [[92%]] نص، و [[+ 0]] بيحوّله رقم (awk بياخد الأرقام اللي في الأول ويسيب [[%]]).
- **[[-x tmpfs -x devtmpfs]]:** بيستبعد الديسكات اللي في الذاكرة، عشان متطلعش إنذارات على حاجات زي [[/dev/shm]]. ولهذا ديسك التجربة كان لازم ext4 حقيقي: أول تجربة بـ tmpfs متعلّمتش عليه.
- **[[$4 !~ /^(127\.|\[::1\])/]]:** البورتات اللي مش على العنوان المحلي بس.
- **[[bash -x sysinfo.sh 2>&1 >/dev/null]]:** الترتيب مهم: [[2>&1]] الأول بيوجّه stderr للشاشة، وبعدين [[>/dev/null]] بيرمي stdout بس، فيفضل الـ trace لوحده.

**الغلطة اللي حصلت:** أول تشغيلة كانت في container متركّب فيه فولدر من ويندوز، والتقرير طلّع نسبة ديسك ويندوز نفسه ([[/labs]]). اتعادت من غير الفولدر ده، وبديسك تجربة متهيّأ بإيدنا.` },
        { lvl: 'متوسط', t: R`صلّح سكربت حد تاني`, what: R`خد سكربت قديم بتاعك أو من repo على GitHub، واعمل منه نسخة، وشغّل عليه [[shellcheck]] و [[bash -n]]، وصلّح كل حاجة، واستخدم [[set -x]] و [[PS4]] تتأكد إن السلوك ما اتغيرش. لو جاي من ويندوز صلّح الـ CRLF بـ [[tr]].`, done: R`[[shellcheck]] على النسخة الجديدة كوده 0، و [[diff]] بين ناتج القديم والجديد على نفس المدخلات مفيهوش فرق، وكاتب في تعليق فوق كل تصليح الكود بتاعه (زي [[SC2086]]).`, sol: R`~~~bash clean-logs.sh (القديم: جاي من ويندوز، CRLF)
#!/bin/bash
# clean-logs.sh DIR DAYS: بيعدّ ويمسح اللوجات الأقدم من DAYS يوم
DIR=$1
DAYS=$2
cd $DIR
count=$__btfind . -name "*.log" -mtime +$DAYS | wc -l$__bt
if [ $count == 0 ]; then
  echo "nothing to clean in $DIR"
  exit 0
fi
echo "cleaning $count files"
find . -name "*.log" -mtime +$DAYS -delete
~~~

~~~bash new.sh (بعد التصليح)
#!/usr/bin/env bash
# clean-logs.sh DIR DAYS: بيعدّ ويمسح اللوجات الأقدم من DAYS يوم
DIR=$1
DAYS=$2
# SC2164: لو cd فشل، find كان هيمسح في الفولدر اللي انت فيه
# SC2086: quotes عشان فولدر اسمه فيه مسافة
cd "$DIR" || exit 1
# SC2006: $( ) بدل backticks؛ SC2086: quotes حوالين $DAYS
count=$(find . -name "*.log" -mtime +"$DAYS" | wc -l)
# SC2086: "$count" (لو طلع فاضي الشرط كان هيبوظ)
if [ "$count" == 0 ]; then
  echo "nothing to clean in $DIR"
  exit 0
fi
echo "cleaning $count files"
# SC2086
find . -name "*.log" -mtime +"$DAYS" -delete
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (logs فيه a.log و b.log عمرهم ٤٠ يوم و new.log جديد)
$ file clean-logs.sh
clean-logs.sh: Bourne-Again shell script, Unicode text, UTF-8 text executable, with CRLF line terminators
$ ./clean-logs.sh logs 30; echo "exit=$?"
environment: line 1: ./clean-logs.sh: cannot execute: required file not found
exit=127
$ bash -n clean-logs.sh; echo "exit=$?"
clean-logs.sh: line 13: syntax error: unexpected end of file
exit=2
$ shellcheck -f gcc clean-logs.sh | cut -c1-150
clean-logs.sh:1:12: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
clean-logs.sh:2:65: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
clean-logs.sh:3:7: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
clean-logs.sh:4:8: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
clean-logs.sh:5:1: warning: Use 'cd ... || exit' or 'cd ... || return' in case cd fails. [SC2164]
clean-logs.sh:5:4: note: Double quote to prevent globbing and word splitting. [SC2086]
clean-logs.sh:5:8: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
clean-logs.sh:6:7: note: Use $(...) notation instead of legacy backticks $__bt...$__bt. [SC2006]
clean-logs.sh:6:37: note: Double quote to prevent globbing and word splitting. [SC2086]
clean-logs.sh:6:51: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
clean-logs.sh:7:6: note: Double quote to prevent globbing and word splitting. [SC2086]
clean-logs.sh:7:25: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
clean-logs.sh:8:34: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
clean-logs.sh:9:9: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
clean-logs.sh:10:3: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
clean-logs.sh:11:29: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
clean-logs.sh:12:30: note: Double quote to prevent globbing and word splitting. [SC2086]
clean-logs.sh:12:43: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
$ tr -d '\r' < clean-logs.sh > old.sh; chmod +x old.sh; shellcheck -f gcc old.sh
old.sh:5:1: warning: Use 'cd ... || exit' or 'cd ... || return' in case cd fails. [SC2164]
old.sh:5:4: note: Double quote to prevent globbing and word splitting. [SC2086]
old.sh:6:7: note: Use $(...) notation instead of legacy backticks $__bt...$__bt. [SC2006]
old.sh:6:37: note: Double quote to prevent globbing and word splitting. [SC2086]
old.sh:7:6: note: Double quote to prevent globbing and word splitting. [SC2086]
old.sh:12:30: note: Double quote to prevent globbing and word splitting. [SC2086]
$ shellcheck new.sh; echo "exit=$?"
exit=0
$ diff old.sh new.sh | grep "^[<>] [^#]"
< cd $DIR
< count=$__btfind . -name "*.log" -mtime +$DAYS | wc -l$__bt
< if [ $count == 0 ]; then
> cd "$DIR" || exit 1
> count=$(find . -name "*.log" -mtime +"$DAYS" | wc -l)
> if [ "$count" == 0 ]; then
< find . -name "*.log" -mtime +$DAYS -delete
> find . -name "*.log" -mtime +"$DAYS" -delete
--- نفس المدخلات للاتنين: نسختين من نفس الفولدر
$ ./old.sh logs1 30 > out-old.txt; ./new.sh logs2 30 > out-new.txt; diff <(sed s/logs1/X/ out-old.txt) <(sed s/logs2/X/ out-new.txt) && echo "نفس الناتج"; cat out-new.txt
نفس الناتج
cleaning 2 files
$ diff <(ls logs1) <(ls logs2) && echo "نفس الملفات فضلت"; ls logs2
نفس الملفات فضلت
new.log
$ ./old.sh logs1 30; ./new.sh logs2 30
nothing to clean in logs1
nothing to clean in logs2
--- الفرق اللي shellcheck كان بيحذّر منه: فولدر مش موجود
$ cd ~/lab/logs; touch -d "40 days ago" keep-me.log; ../new.sh /nope 30; echo "exit=$?"; ls
../new.sh: line 7: cd: /nope: No such file or directory
exit=1
a.log
b.log
keep-me.log
new.log
$ ../old.sh /nope 30; echo "exit=$?"; ls
../old.sh: line 5: cd: /nope: No such file or directory
cleaning 3 files
exit=0
new.log
~~~

**هتشوف إيه:** القديم مش راضي يشتغل أصلًا ([[required file not found]] لأن الـ shebang آخره [[\r]])، و [[bash -n]] كمان بيشتكي من نفس الـ CR. بعد [[tr -d '\r']] shellcheck لقى ٦ ملاحظات، والجديد كوده 0. وعلى نفس المدخلات (نسختين من نفس الفولدر) الناتج والملفات اللي فضلت نفس الحاجة. والفرق الحقيقي ظهر في فولدر مش موجود: الجديد وقف بكود 1 ومامسحش حاجة، والقديم كمّل في الفولدر اللي كنا فيه ومسح ٣ لوجات منه وقال كود 0.

**كل جزء بيعمل إيه:**
- **[[file]] الأول:** قبل أي حاجة اعرف هو CRLF ولا لأ، لأن الـ CR بيطلّع أخطاء غريبة في كل سطر.
- **تعليق فوق كل تصليح بكوده:** اللي بعدك يعرف ليه السطر اتغيّر، ويقدر يدوّر على الكود في wiki بتاع shellcheck.
- **نسختين من نفس الفولدر:** عشان السكربت بيمسح، فمينفعش تشغّل الاتنين على نفس الفولدر وتقارن.
- **[[diff <(sed s/logs1/X/ out-old.txt) <(...)]]:** process substitution: كل [[<(...)]] بيتحوّل لملف مؤقت فيه ناتج الأمر، و sed بيوحّد اسم الفولدر عشان ميطلعش فرق وهمي.

**الغلطة اللي حصلت:** مفيش في التشغيل، بس شوف آخر سطرين: نفس السكربت القديم اللي «شغال من سنين» كان هيمسح لوجات فولدر تاني لو حد كتب اسم الفولدر غلط مرة. ده بالظبط [[SC2164]].` },
        { lvl: 'كبير', t: R`new-project.sh`, what: R`سكربت بيعمل مشروع جديد من الصفر: أوله shebang و [[set -euo pipefail]] (هتشرحه وحدة «سكربت محترم»)، وبيعمل فولدرات [[src]] و [[tests]] و [[docs]] و README فيه اسم المشروع والتاريخ و [[.gitignore]]، ويكتب كل خطوة في [[~/new-project.log]] بالوقت. ولو الفولدر موجود ومليان يرفض بكود 1 ورسالة على stderr بدل ما يكتب فوقه. والـ trace بتاع [[set -x]] بيروح لملف بـ [[BASH_XTRACEFD]] لما تشغّله بـ [[DEBUG=1]].`, done: R`أول تشغيل بيعمل الشجرة كلها وكوده 0، والتاني على نفس الاسم بيطبع الرسالة وكوده 1 والملفات ما اتلمستش، و [[shellcheck]] نضيف، و [[DEBUG=1]] بيعمل ملف trace والشاشة نضيفة.`, ext: R`زوّد قوالب لأنواع مشاريع (node و python و static)، و [[git init]] وأول commit، وخيار [[--dry-run]] يطبع اللي هيعمله من غير ما يعمله.`, sol: R`~~~bash new-project.sh
#!/usr/bin/env bash
# new-project.sh NAME: مشروع جديد بفولدرات و README و .gitignore، وكل خطوة في ~/new-project.log
set -euo pipefail
LOG=$__{NEW_PROJECT_LOG:-$HOME/new-project.log}
if [[ $__{DEBUG:-0} == 1 ]]; then
  exec 5>> "new-project.trace"     # الـ trace في ملف والشاشة تفضل نضيفة
  BASH_XTRACEFD=5
  set -x
fi
log() { printf '%s %s\n' "$(date '+%F %T')" "$*" >> "$LOG"; }

name=$__{1:?استخدام: new-project.sh NAME}
if [[ -d $name && -n $(ls -A -- "$name") ]]; then
  echo "new-project: الفولدر $name موجود وفيه حاجات، مش هكتب فوقه" >&2
  log "رفض: $name مش فاضي"
  exit 1
fi

mkdir -p -- "$name"/{src,tests,docs}
log "فولدرات: $name/{src,tests,docs}"
printf '# %s\n\nاتعمل %s.\n' "$name" "$(date +%F)" > "$name/README.md"
log "README.md"
printf '%s\n' 'node_modules/' '.env' '*.log' 'dist/' > "$name/.gitignore"
log ".gitignore"
echo "اتعمل $name"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (~/new-project.log فاضي في الأول)
$ shellcheck new-project.sh && echo clean
clean
$ ./new-project.sh shop; echo "exit=$?"
اتعمل shop
exit=0
$ find shop | sort; cat shop/README.md
shop
shop/.gitignore
shop/README.md
shop/docs
shop/src
shop/tests
# shop

اتعمل 2026-12-23.
$ echo "custom" > shop/README.md; ./new-project.sh shop; echo "exit=$?"; cat shop/README.md
new-project: الفولدر shop موجود وفيه حاجات، مش هكتب فوقه
exit=1
custom
$ cut -c21- ~/new-project.log
فولدرات: shop/{src,tests,docs}
README.md
.gitignore
رفض: shop مش فاضي
$ DEBUG=1 ./new-project.sh blog; echo "exit=$?"
اتعمل blog
exit=0
$ head -4 new-project.trace; wc -l < new-project.trace
+ name=blog
+ [[ -d blog ]]
+ mkdir -p -- blog/src blog/tests blog/docs
+ log 'فولدرات: blog/{src,tests,docs}'
16
~~~

**هتشوف إيه:** أول مرة الشجرة كلها والكود 0. التانية على نفس الاسم الرسالة على stderr والكود 1 والـ README زي ما هو ([[custom]]). اللوج فيه كل خطوة ومعاها الرفض. و [[DEBUG=1]] الشاشة عليها سطر واحد والـ trace في [[new-project.trace]] (١٦ سطر).

**كل جزء بيعمل إيه:**
- **[[set -euo pipefail]]:** أي أمر يفشل يوقف السكربت، والمتغير اللي مش متعرّف غلط، والـ pipe بيفشل لو أي جزء فيه فشل (وحدة «سكربت محترم»).
- **[[-d $name && -n $(ls -A -- "$name")]]:** موجود **و** فيه حاجة (حتى ملفات مخفية بـ [[-A]]). فولدر فاضي موجود مقبول.
- **[[mkdir -p -- "$name"/{src,tests,docs}]]:** الـ braces بتتوسّع لـ ٣ مسارات، و [[--]] عشان اسم يبدأ بـ [[-]] ميتفهمش خيار.
- **[[exec 5>> new-project.trace]] و [[BASH_XTRACEFD=5]]:** نفس تمرين «set -x و PS4»: الـ trace لملف والشاشة نضيفة. و [[>>]] عشان التشغيلات تتجمع.
- **[[log()]]:** التاريخ والوقت قدام كل سطر، والـ [[cut -c21-]] في التجربة شاله عشان القراية.

**الغلطة الشائعة:** تتشيك على [[-d]] بس وترفض: كده فولدر فاضي عملته بإيدك هيترفض من غير سبب. والعكس، من غير الفحص خالص [[printf ... > README.md]] كان هيكتب فوق شغلك.` },
        { lvl: 'فكرة', t: R`أوامرك انت`, what: R`بص في [[history]] بتاعك (درس «history») وطلّع أكتر ٥ حاجات بتكتبها بإيدك كل يوم بـ [[awk]] و [[sort]] و [[uniq -c]]، وحوّل اللي يستاهل منهم لسكربتات. انت اللي بتقرر تستاهل ولا لأ.`, done: R`فيه ٢ على الأقل اتحوّلوا لسكربتات في [[~/bin]] بتستخدمهم فعلًا الأسبوع ده، وكل واحد فيه سطر تعليق تحت الـ shebang بيقول بيعمل إيه.`, ext: R`حط [[~/bin]] في repo على GitHub مع README، وزوّد [[shellcheck]] في GitHub Actions عشان أي سكربت جديد يتفحص لوحده.`, sol: R`~~~bash ~/bin/dlogs
#!/usr/bin/env bash
# dlogs [SERVICE]: آخر ٥٠ سطر من لوج خدمة في docker compose وبيكمّل (الافتراضي api)
exec docker compose logs -f --tail 50 "$__{1:-api}"
~~~

~~~bash ~/bin/sa
#!/usr/bin/env bash
# sa: ادخل فولدر shop-api واطبع git status (اعمله source عشان الـ cd يفضل: . sa)
cd ~/projects/shop-api && git status -sb
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (~/.bash_history فيه ٢٠ أمر مخترعين بنفس شكل يوم شغل)
$ sort ~/.bash_history | uniq -c | sort -rn | head -5
      5 git status
      4 docker compose logs -f --tail 50 api
      3 cd ~/projects/shop-api
      2 ls -la
      2 docker compose ps
$ awk '{print $1, $2}' ~/.bash_history | sort | uniq -c | sort -rn | head -5
      7 docker compose
      5 git status
      3 cd ~/projects/shop-api
      2 ls -la
      1 ssh deploy@203.0.113.10
$ head -2 ~/bin/dlogs ~/bin/sa; shellcheck ~/bin/dlogs ~/bin/sa && echo clean
==> /home/ali/bin/dlogs <==
#!/usr/bin/env bash
# dlogs [SERVICE]: آخر ٥٠ سطر من لوج خدمة في docker compose وبيكمّل (الافتراضي api)

==> /home/ali/bin/sa <==
#!/usr/bin/env bash
# sa: ادخل فولدر shop-api واطبع git status (اعمله source عشان الـ cd يفضل: . sa)
clean
~~~

**التصميم وليه:** أول عدّ على السطر كله: [[git status]] ٥ مرات بس ده أمر قصير أصلًا، ومفيش داعي سكربت. اللي يستاهل الطويل اللي بيتكرر: [[docker compose logs -f --tail 50 api]] ٤ مرات (٣٨ حرف كل مرة)، فبقى [[dlogs]]. والعدّ التاني على أول كلمتين بيوري الصورة الأكبر: [[docker compose]] ٧ مرات بأشكال مختلفة. و [[cd ~/projects/shop-api]] وبعده [[git status]] كتير، فبقوا [[sa]].

**كل جزء بيعمل إيه:**
- **[[exec]] في [[dlogs]]:** السكربت بيتبدّل بـ docker نفسه بدل ما يفضل process زيادة مستنيه، و Ctrl+C بيوصل لـ docker على طول.
- **[[sa]] لازم [[. sa]]:** الـ [[cd]] في سكربت بيحصل في شيل ابن (تمرين «chmod +x و ./» التاني)، فعشان يفضل لازم source. لو هتستخدمه كتير اعمله function في [[.bashrc]] أحسن.
- **سطر التعليق تحت الـ shebang:** بعد شهر مش هتفتكر [[sa]] بتعمل إيه؛ [[head -2 ~/bin/*]] بيطبع الوصف لكل سكربتاتك.

**ملحوظة:** السكربتات اتفحصت بـ shellcheck بس؛ مفيش docker ولا repo في الـ container ده فمتشغّلوش هنا.` },
      ],
      n: "السكربت ملف فيه أوامر bash عادية ورا بعض، ومعاها لغة كاملة: متغيرات وشروط ولوب وفانكشنز",
      items: [
        {
          cmd: "أول سكربت",
          title: "أول سكربت من الصفر، خطوة خطوة",
          desc: R`السكربت ملف نصي فيه أوامر bash عادية ورا بعض، بدل ما تكتبها بإيدك كل مرة. أي أوامر بتكررها (تجهيز مشروع، باك أب، تنضيف) مكانها سكربت.

الخطوات: (١) اعمل فولدر لسكربتاتك وادخله: [[mkdir -p ~/scripts && cd ~/scripts]]. (٢) افتح ملف جديد بـ [[nano hello.sh]] واكتب المثال، والـ [[.sh]] في الاسم للتوضيح بس. (٣) احفظ بـ Ctrl+O و Enter، واخرج بـ Ctrl+X. (٤) اديله صلاحية التشغيل مرة واحدة: [[chmod +x hello.sh]]. (٥) شغّله: [[./hello.sh]]، والـ [[./]] معناها «الملف اللي في الفولدر ده». (٦) عدّل بـ [[nano hello.sh]] واحفظ وشغّل تاني، من غير chmod تاني.

السطر الأول [[#!/usr/bin/env bash]] بيقول للنظام يشغّل الملف بـ bash، وأي سطر تاني بيبدأ بـ [[#]] تعليق مش بيتنفذ. وكل حاجة هنا ليها درس لوحدها تحت: الـ shebang، وطرق التشغيل، والمتغيرات.

سكربتات المشروع حطها في فولدر [[scripts/]] جوه المشروع نفسه عشان تتحفظ في git. وسكربتاتك الشخصية اللي بتستخدمها في كل حتة حطها في [[~/bin]]: على أوبونتو الفولدر ده بيتضاف للـ PATH لوحده لو موجود (بعد logout و login)، فتشغّلها باسمها من أي مكان.`,
          example: R`#!/usr/bin/env bash
# hello.sh: أول سكربت. بيسلّم عليك ويقولك التاريخ وانت فين
echo "Hello, $USER!"
echo "Today is $(date +%F)"
echo "You are in: $PWD"
echo "Files here: $(ls | wc -l)"`,
          try: R`نفّذ الخطوات الست، وجرّب [[./hello.sh]] قبل [[chmod +x]] وبعده. وبعدين ضيف سطر [[echo "Bye!"]] في الآخر وشغّله تاني.`,
          practice: [
            { lvl: 'سريع', t: R`شغّل [[hello.sh]] بتاع الدرس، وبعده على طول [[echo $?]].`, done: R`بيطبع الأربع سطور (اسمك والتاريخ والفولدر وعدد الملفات)، و [[$?]] بـ [[0]]: السكربت بيرجّع كود آخر أمر اتنفّذ فيه.`, sol: R`~~~bash hello.sh
#!/usr/bin/env bash
# hello.sh: أول سكربت. بيسلّم عليك ويقولك التاريخ وانت فين
echo "Hello, $USER!"
echo "Today is $(date +%F)"
echo "You are in: $PWD"
echo "Files here: $(ls | wc -l)"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، والفولدر فيه hello.sh بس)
$ cat hello.sh
#!/usr/bin/env bash
# hello.sh: أول سكربت. بيسلّم عليك ويقولك التاريخ وانت فين
echo "Hello, $USER!"
echo "Today is $(date +%F)"
echo "You are in: $PWD"
echo "Files here: $(ls | wc -l)"
$ ./hello.sh; echo $?
Hello, ali!
Today is 2026-12-23
You are in: /home/ali/lab
Files here: 1
0
~~~

**ليه كده:** كل سطر [[echo]] بيطبع سطر. [[$USER]] و [[$PWD]] متغيرات البيئة بتاعة الشيل (اسمك والفولدر اللي انت فيه)، و [[$(...)]] بيشغّل الأمر اللي جواه ويحط ناتجه مكانه: [[date +%F]] التاريخ و [[ls | wc -l]] عدد الملفات (ملف واحد: السكربت نفسه). و [[$?]] بعد السكربت 0، لأن كود السكربت هو كود آخر أمر اتنفّذ فيه، وآخر [[echo]] نجح.

**الغلطة الشائعة:** تكتب [[echo 'Today is $(date +%F)']] بـ single quotes: هيطبع الكلام زي ما هو بالـ [[$(...)]]، لأن الـ single quotes بتمنع أي توسيع. الـ double quotes هي اللي بتسيب [[$]] تشتغل.

~~~text اتشغّل فعلًا (نفس الـ container)
$ echo 'Today is $(date +%F)'
Today is $(date +%F)
~~~` },
            { lvl: 'تطبيق', t: R`اعمل [[sysinfo.sh]] بيطبع ٤ سطور عن جهازك: [[hostname]]، و [[uptime -p]]، وسطر [[/]] من [[df -h /]]، وسطر [[Mem:]] من [[free -h]] (درسين «df / du» و «free -h»).`, done: R`[[bash sysinfo.sh]] بيطبع الأربع حاجات، وكل رقم فيهم هو هو اللي بتطلعه الأوامر لو كتبتها بإيدك واحدة واحدة.`, sol: R`~~~bash sysinfo.sh
#!/usr/bin/env bash
# sysinfo.sh: ٤ سطور عن الجهاز
echo "Host:   $(hostname)"
echo "Up:     $(uptime -p)"
echo "Disk /: $(df -h / | awk 'NR==2 {print $3 " used of " $2 " (" $5 ")"}')"
echo "Memory: $(free -h | awk '/^Mem:/ {print $3 " used of " $2}')"
~~~

~~~text اتشغّل فعلًا (نفس الـ container: السكربت، وبعده نفس الأوامر بإيدك للمقارنة)
$ bash sysinfo.sh
Host:   lab
Up:     up 1 hour, 32 minutes
Disk /: 9.5G used of 1007G (1%)
Memory: 1.1Gi used of 15Gi
$ hostname; uptime -p; df -h / | tail -1; free -h | grep Mem:
lab
up 1 hour, 32 minutes
overlay        1007G  9.5G  947G   1% /
Mem:            15Gi       1.1Gi        13Gi       3.9Mi       538Mi        14Gi
~~~

**ليه كده:** كل سطر بيشغّل أمر جوه [[$(...)]] ويحط ناتجه في جملة. [[df -h /]] فيه سطرين (العناوين والديسك)، فـ [[awk 'NR==2']] بياخد التاني ويرتّب الأعمدة: [[$3]] المستخدم و [[$2]] الحجم و [[$5]] النسبة. و [[free -h]] بنمسك سطر [[Mem:]] بـ [[/^Mem:/]]. الأرقام هي هي اللي طلعت لما كتبنا الأوامر بإيدنا تحت (الديسك هنا ديسك الـ container، فكبير ونسبته قليلة).

**الغلطة الشائعة:** [[df -h | grep /]] بدل [[df -h /]]: هيمسك كل سطر فيه [[/]] (يعني كلهم تقريبًا)، فتطلع سطور كتير بدل ديسك الـ root.` },
            { lvl: 'تحدي', t: R`اعمل [[skeleton.sh]] بيجهز فولدر مشروع: [[mkdir -p demo/src demo/tests]] و [[touch demo/README.md]]، وشغّله مرتين ورا بعض.`, done: R`المرتين [[echo $?]] بـ [[0]] ومفيش ولا error، و [[tree demo]] (أو [[ls -R demo]]) بيوري الفولدرين والملف. [[-p]] و [[touch]] الاتنين مبيشتكوش لو الحاجة موجودة، وده اللي بيخلي السكربت ينفع يتشغّل تاني.`, sol: R`~~~bash skeleton.sh
#!/usr/bin/env bash
mkdir -p demo/src demo/tests
touch demo/README.md
~~~

~~~text اتشغّل فعلًا (نفس الـ container)
$ bash skeleton.sh; echo $?
0
$ bash skeleton.sh; echo $?
0
$ tree demo
demo
├── README.md
├── src
└── tests

3 directories, 1 file
~~~

**ليه كده:** [[mkdir -p]] بيعمل الفولدر واللي قبله لو ناقص، ولو موجود بيعدّي ساكت. و [[touch]] على ملف موجود بيحدّث وقته بس. فالسكربت «idempotent»: تشغيله مرة ولا عشرة نفس النتيجة ومن غير errors، وده اللي يخليك تعيد تشغيله من غير خوف.

**الغلطة الشائعة:** [[mkdir demo/src]] من غير [[-p]]: أول مرة بيقع لأن [[demo]] مش موجود، والمرة التانية بيقع بـ [[File exists]].` },
          ],
          flag: "script",
          mac: ["both", R`نفس الخطوات. بس الماك مش بيضيف [[~/bin]] للـ PATH لوحده: ضيفه في [[~/.zshrc]] زي درس «chmod +x و ./».`],
          deep: {
            why: "كل مرة بتكتب نفس الخمس أوامر بإيدك، فيه فرصة تنسى واحد أو تغلط في واحد. السكربت بيكتبهم مرة واحدة صح، وبعد كده أمر واحد بيعملهم كلهم بنفس الترتيب كل مرة. وأول سكربت هو أصعب واحد، مش عشان الكود، عشان الخطوات اللي حواليه: أحطه فين، وأشغّله إزاي، وليه بيقول Permission denied.",
            how: R`لما تكتب [[./hello.sh]]، النظام بيفتح الملف، يلاقي أول سطر [[#!/usr/bin/env bash]]، فيشغّل bash ويديله الملف. و bash بيقرا السطور من فوق لتحت وينفّذ كل سطر كأنك كاتبه في الترمنال.

وكل سطر في المثال حاجة اتعلمتها: [[echo]] بيطبع، و [[$USER]] و [[$PWD]] متغيرات جاهزة فيها اسمك والفولدر اللي انت فيه، و [[$( )]] بينفّذ أمر ويحط ناتجه مكانه.

ليه Permission denied أول مرة؟ لأن أي ملف جديد بيتعمل من غير صلاحية تشغيل [[x]]، وده عن قصد عشان مفيش ملف يتشغّل بالغلط. [[chmod +x]] بيضيفها، والصلاحية بتفضل مع الملف حتى لو عدّلته ألف مرة.

وليه [[./]]؟ لأن الشيل مبيدوّرش على الأوامر في الفولدر اللي انت فيه، بيدوّر في فولدرات الـ PATH بس. عشان كده [[hello.sh]] لوحدها بتقول command not found، إلا لو السكربت في فولدر من فولدرات الـ PATH زي [[~/bin]].`,
            when: "أول ما تلاقي نفسك كتبت نفس الأوامر مرتين. وكل سكربت جديد هتمشي فيه بنفس الخطوات: ملف، و shebang، و chmod مرة واحدة، وبعدين تشغيل وتعديل.",
            mistakes: R`إنك تكتب السكربت في محرر على ويندوز بيحط نهايات سطور ويندوز (CRLF)، فيطلع [[/usr/bin/env: ‘bash\r’: No such file or directory]]. اكتبه في nano، ولو في VS Code على ويندوز غيّر CRLF لـ LF من الشريط اللي تحت على اليمين. ونسيان الحفظ في nano قبل ما تشغّل، فتشغّل النسخة القديمة. وإنك تعمل [[chmod +x]] بعد كل تعديل، مش محتاج. وإنك تسمّي السكربت باسم أمر موجود زي [[test]]، فتشغّل حاجة تانية وانت فاكره سكربتك.`
          },
          teach: R`## الفكرة

السكربت مجرد ملف نصي فيه أوامر انت عارفها، و bash بيقراها من فوق لتحت وينفّذ كل سطر كأنك كاتبه بإيدك. المثال ٦ سطور: سطر بيقول «شغّلني بـ bash»، وتعليق، و ٤ أوامر [[echo]]. كل اللي تحت اتجرب في container أوبونتو 24.04 (bash 5.2) كيوزر عادي اسمه ali.

---

## ١. الفولدر والملف

~~~bash
mkdir -p ~/scripts && cd ~/scripts
nano hello.sh
~~~

- [[~]] اختصار فولدرك الشخصي ([[/home/ali]] هنا).
- [[mkdir -p]]: اعمل الفولدر، و [[-p]] (parents) معناها «لو موجود متشتكيش».
- [[&&]] يعني «لو اللي قبلي نجح، نفّذ اللي بعدي»، فـ [[cd]] مش هتشتغل لو الفولدر متعملش.
- [[nano]] محرر نصوص جوه الترمنال. اكتب المثال، وبعدين Ctrl+O (احفظ) و Enter (على نفس الاسم) و Ctrl+X (اخرج).

والـ [[.sh]] في الاسم للتوضيح بس. لينكس مبيبصّش على الامتداد خالص، اللي بيحدد مين يشغّل الملف هو أول سطر.

---

## ٢. أول سطرين: [[#!/usr/bin/env bash]] والتعليق

السطر الأول اسمه shebang: بيقول للنظام «الملف ده يتقري بـ bash» (ليه درس لوحده بعد ده). والسطر التاني بيبدأ بـ [[#]]، فده تعليق: bash بيتجاهله، وهو لك انت عشان تفتكر السكربت بيعمل إيه.

---

## ٣. [[echo "Hello, $USER!"]]

- [[echo]] بيطبع اللي بعده.
- علامات التنصيص المزدوجة [["..."]] بتخلي bash يبدّل المتغيرات اللي جواها بقيمها.
- [[$USER]] متغير جاهز النظام بيحط فيه اسم اليوزر. الـ [[$]] قبل الاسم معناها «هات القيمة».

---

## ٤. [[echo "Today is $(date +%F)"]]

[[$( )]] اسمها command substitution: bash بينفّذ الأمر اللي جوه الأول، ويحط الناتج مكانه في السطر. و [[date +%F]] بيطبع التاريخ بشكل سنة-شهر-يوم (درس «date +%F» آخر القسم ده). فالسطر بيتحوّل قبل التنفيذ لـ [[echo "Today is 2026-12-24"]].

---

## ٥. [[echo "You are in: $PWD"]]

[[$PWD]] (print working directory) متغير جاهز فيه الفولدر اللي انت واقف فيه **وقت التشغيل**، مش الفولدر اللي فيه السكربت.

---

## ٦. [[echo "Files here: $(ls | wc -l)"]]

من جوه لبرة: [[ls]] بيطبع أسامي الحاجات اللي في الفولدر، كل واحدة في سطر لما ناتجه رايح لبرنامج تاني. و [[|]] (pipe) بتوصّل ناتجه لـ [[wc -l]]، و [[wc]] (word count) مع [[-l]] (lines) بيعدّ السطور. والرقم بيتحط مكان [[$( )]].

---

## ٧. التشغيل: قبل وبعد [[chmod +x]]

الملف لسه معمول، وصلاحياته:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ hello.sh اتنسخ من ملف جاهز بدل nano، نفس المحتوى)
$ mkdir -p ~/scripts && cd ~/scripts
$ ls -l hello.sh
-rw-r--r-- 1 ali ali 223 Dec 24 04:10 hello.sh
~~~

مفيش [[x]] (execute) في أي خانة، فالتشغيل بيترفض، و [[$?]] بعده:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh، فرسايل bash بتبدأ باسمه)
$ ./hello.sh
/home/ali/body.sh: line 1: ./hello.sh: Permission denied
$ echo $?
126
~~~

[[$?]] رقم نجاح أو فشل آخر أمر (درس «$?»)، و 126 معناه «لقيت الملف بس مينفعش يتشغّل». نضيف الصلاحية مرة واحدة ونشغّل:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali)
$ chmod +x hello.sh
$ ./hello.sh
Hello, ali!
Today is 2026-12-24
You are in: /home/ali/scripts
Files here: 1
$ ls -l hello.sh
-rwxr-xr-x 1 ali ali 223 Dec 24 04:10 hello.sh
~~~

[[ls -l]] بقى بيقول [[-rwxr-xr-x]]: الـ [[x]] اتضافت. و «Files here: 1» لأن الحاجة الوحيدة في الفولدر هي [[hello.sh]] نفسه.

ومن غير [[./]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh، فرسايل bash بتبدأ باسمه)
$ hello.sh
/home/ali/body.sh: line 1: hello.sh: command not found
~~~

لأن bash بيدوّر على الأوامر في فولدرات الـ PATH بس، مش في الفولدر اللي انت فيه (التفاصيل في درس «chmod +x و ./»).

---

## ٨. لو كتبته على ويندوز

محررات ويندوز ممكن تحفظ آخر كل سطر حرفين (CRLF، يعني [[\r\n]]) بدل حرف واحد ([[\n]]). جرّبناها بملف معمول كده:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh، فرسايل bash بتبدأ باسمه)
$ printf '#!/usr/bin/env bash\r\necho hi\r\n' > crlf.sh; chmod +x crlf.sh
$ ./crlf.sh
/usr/bin/env: ‘bash\r’: No such file or directory
/usr/bin/env: use -[v]S to pass options in shebang lines
$ cat -A crlf.sh
#!/usr/bin/env bash^M$
echo hi^M$
$ sed -i 's/\r$//' crlf.sh; ./crlf.sh
hi
~~~

النظام قرا اسم البرنامج [[bash\r]] بالحرف الزيادة، ومفيش برنامج بالاسم ده. و [[cat -A]] بيكشفه: آخر السطر بيظهر [[^M$]] بدل [[$]] لوحدها. الحل [[sed -i 's/\r$//' crlf.sh]].

---

## الخلاصة

| الخطوة | الأمر | ليه |
|---|---|---|
| ١ | [[mkdir -p ~/scripts && cd ~/scripts]] | مكان لسكربتاتك |
| ٢ | [[nano hello.sh]] | اكتب واحفظ (Ctrl+O, Enter, Ctrl+X) |
| ٣ | [[chmod +x hello.sh]] | صلاحية التشغيل، مرة واحدة بس |
| ٤ | [[./hello.sh]] | شغّل الملف اللي هنا |
| ٥ | [[nano]] تاني وشغّل | التعديل مش محتاج chmod |

على الماك نفس الخطوات بالظبط، والفرق بس إن [[~/bin]] مش بيدخل الـ PATH لوحده (من ملاحظة الماك في الدرس).`,
          lines: [
            R`[[$USER]] متغير جاهز النظام بيحط فيه اسم اليوزر بتاعك قبل ما السكربت يشتغل، فالسطر يطبع [[Hello, ali!]] مثلًا من غير ما تكتب اسمك. علامات التنصيص الـ double هي اللي بتخلي الشيل يحط قيمة المتغير؛ لو كانت single ([[']]) كان هيطبع [[$USER]] زي ما هي.`,
            R`[[$(...)]] اسمها command substitution: الشيل بيشغّل الأمر اللي جوه الأول، ويحط الناتج بتاعه مكانه في الكلام. و [[date +%F]] بيطبع التاريخ بشكل سنة-شهر-يوم، فالسطر يطلع [[Today is 2026-10-29]] مثلًا.`,
            R`[[$PWD]] متغير جاهز فيه الفولدر اللي الشيل واقف فيه. خلي بالك إنه الفولدر اللي انت شغّلت منه السكربت، مش الفولدر اللي ملف السكربت متحفظ فيه: لو شغّلته من [[/]] هيطبع [[/]].`,
            R`[[ls]] بيطلّع أسامي الحاجات في الفولدر، والـ pipe بيبعتها لـ [[wc -l]] اللي بيعد السطور، ولما ناتج [[ls]] رايح لـ pipe بيكتب اسم في كل سطر، فالعدد = عدد الملفات والفولدرات. والكل جوه [[$(...)]] فالرقم بيتحط في الجملة. الملفات المخفية (اللي بتبدأ بـ [[.]]) مش بتتعد لأن [[ls]] مبيعرضهاش.`
          ],
          sol: R`قبل chmod: [[./hello.sh]] بيرد [[bash: ./hello.sh: Permission denied]]. بعد [[chmod +x hello.sh]] بيطبع: [[Hello, ali!]] و [[Today is 2026-10-01]] و [[You are in: /home/ali/scripts]] و [[Files here: 1]]. وبعد ما تضيف [[echo "Bye!"]] وتحفظ، [[./hello.sh]] بيطبع نفس الأربع سطور وتحتهم [[Bye!]]، من غير chmod تاني.

لو [[hello.sh]] من غير [[./]] قالك [[command not found]] ده متوقع، لأن الفولدر مش في الـ PATH. ولو [[./hello.sh]] طلّعلك [[/usr/bin/env: ‘bash\r’: No such file or directory]]، أو [[bash hello.sh]] طلّعلك [[$'\r': command not found]] عند أي سطر فاضي، الملف اتكتب بنهايات سطور ويندوز؛ صلّحه بـ [[sed -i 's/\r$//' hello.sh]]. ولو السطر طلع [[Hello, !]] من غير اسمك، غالبًا كتبت المتغير بحروف سمول ([[$user]])، والأسامي حساسة للحروف.`,
          ref: [
            { t: R`bash(1): Command Substitution و Special Parameters ($?)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: Shell Command Language (Command Substitution)`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" },
          ],
          pre: [
            "bash/echo",
            "bash/nano",
          ],
        },
        {
          cmd: "#!/usr/bin/env bash",
          title: "الـ shebang (أو hashbang)",
          desc: "أول سطر في أي سكربت. علامة [[#]] اسمها hash و [[!]] اسمها bang، وعشان كده اسمه hashbang أو shebang. بيقول للنظام مين يفسّر الملف. [[#!/usr/bin/env bash]] بيدوّر على bash في الـ PATH، وده أضمن من [[#!/bin/bash]] لو هتشغّل نفس السكربت على الماك. وأي سطر تاني بيبدأ بـ [[#]] يبقى تعليق مش بيتنفذ.",
          example: R`#!/usr/bin/env bash
# ده تعليق
echo "Hello from $0"
echo "Running as $USER in $PWD"`,
          try: "اعمل ملف hello.sh فيه الأربع سطور دول، وكمّل في الأمر اللي بعده عشان تشغّله.",
          practice: [
            { lvl: 'سريع', t: R`اعمل ملف اسمه [[p]] أوله [[#!/usr/bin/env python3]] وتحته [[print("from python")]]، و [[chmod +x p]]، وشغّله بـ [[./p]].`, done: R`بيطبع [[from python]]: الـ shebang هو اللي بيختار المفسّر، مش امتداد الملف (مفيش [[.py]] أصلًا).`, sol: R`~~~bash
printf '%s\n' '#!/usr/bin/env python3' 'print("from python")' > p
chmod +x p
./p
head -c 2 p | od -c | head -1
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه python3)
$ chmod +x p; ./p
from python
$ head -c 2 p | od -c | head -1
0000000   #   !
~~~

**ليه كده:** لما تشغّل ملف بـ [[./p]]، الـ kernel بيبص على أول حرفين: لو [[#!]] (اللي [[od -c]] وراهم) بياخد باقي السطر كبرنامج ويدّيله الملف. [[/usr/bin/env python3]] بيدوّر على [[python3]] في الـ PATH ويشغّله، فـ Python قرا الملف وطبع. مفيش امتداد خالص، فالامتداد ملوش دعوة.

**الغلطة الشائعة:** تسمّي الملف [[.sh]] وتفتكر إن ده اللي بيخليه bash. لو الـ shebang [[#!/bin/sh]] هيشتغل بـ dash على أوبونتو، وأي حاجة خاصة بـ bash (زي الأقواس المزدوجة في الشروط) هتقع.

~~~text اتشغّل فعلًا (s.sh أوله #!/bin/sh وفيه if بأقواس مزدوجة)
$ ./s.sh; echo "exit=$?"
./s.sh: 2: [[: not found
exit=0
~~~

ولاحظ الكود 0: الشرط نفسه فشل فالـ [[if]] اتعدّى من غير ما حد يقولك، والسكربت كمّل كأن مفيش حاجة.` },
            { lvl: 'تطبيق', t: R`غلّط في الـ shebang عن قصد: [[#!/bin/bsh]]، وشغّل [[./bad.sh]] وبعدين [[bash bad.sh]].`, done: R`[[./bad.sh]] بيقول [[cannot execute: required file not found]] والكود 127، و [[bash bad.sh]] بيشتغل عادي، لأن لما بتكتب [[bash]] بنفسك الـ shebang بيتقري كتعليق وخلاص.`, sol: R`~~~bash
printf '%s\n' '#!/bin/bsh' 'echo "it ran"' > bad.sh; chmod +x bad.sh
./bad.sh; echo "exit=$?"
bash bad.sh; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (نفس الـ container)
$ ./bad.sh; echo "exit=$?"
environment: line 1: ./bad.sh: cannot execute: required file not found
exit=127
$ bash bad.sh; echo "exit=$?"
it ran
exit=0
~~~

**ليه كده:** [[./bad.sh]] الـ kernel دوّر على [[/bin/bsh]] وملقاهوش، فطلع [[cannot execute: required file not found]] بكود 127 (الكود اللي معناه «البرنامج مش موجود»). الرسالة بتقول «required file» من غير ما تسمّي الملف، والمقصود المفسّر اللي في الـ shebang مش السكربت. و [[bash bad.sh]] انت اللي اخترت المفسّر، فالسطر الأول بقى تعليق عادي واتنفّذ. ([[environment: line 1:]] في أول الرسالة جاية من إن الأمر اتشغّل جوه [[eval]] في المعمل؛ في الترمنال هتلاقي [[bash:]].)

**الغلطة الشائعة:** تشوف «file not found» وتدوّر على السكربت نفسه وهو قدامك. لما الملف موجود والرسالة دي طالعة، بص على أول سطر.` },
            { lvl: 'تحدي', t: R`سكربت محفوظ بنهايات سطور ويندوز: [[printf '#!/usr/bin/env bash\r\necho hi\r\n' > crlf.sh; chmod +x crlf.sh; ./crlf.sh]]. صلّحه بـ [[tr]] (درس «tr») وشغّله تاني.`, done: R`قبل التصليح بيطلع [[/usr/bin/env: 'bash\r': No such file or directory]] (الـ [[\r]] بقت جزء من اسم البرنامج). بعد [[tr -d '\r' < crlf.sh > fixed.sh]] و [[chmod +x]] بيطبع [[hi]].`, sol: R`~~~bash
printf '#!/usr/bin/env bash\r\necho hi\r\n' > crlf.sh; chmod +x crlf.sh; ./crlf.sh
file crlf.sh
tr -d '\r' < crlf.sh > fixed.sh; chmod +x fixed.sh; ./fixed.sh
~~~

~~~text اتشغّل فعلًا (نفس الـ container)
$ printf '#!/usr/bin/env bash\r\necho hi\r\n' > crlf.sh; chmod +x crlf.sh; ./crlf.sh; echo "exit=$?"
/usr/bin/env: ‘bash\r’: No such file or directory
/usr/bin/env: use -[v]S to pass options in shebang lines
exit=127
$ file crlf.sh
crlf.sh: Bourne-Again shell script, ASCII text executable, with CRLF line terminators
$ tr -d '\r' < crlf.sh > fixed.sh; chmod +x fixed.sh; ./fixed.sh; file fixed.sh
hi
fixed.sh: Bourne-Again shell script, ASCII text executable
~~~

**ليه كده:** ويندوز بيخلّص كل سطر بـ [[\r\n]] ولينكس بـ [[\n]] بس. فأول سطر بقى [[#!/usr/bin/env bash\r]]، و [[env]] دوّر على برنامج اسمه [[bash\r]] (بالـ \r) وملقاهوش. السطر التاني من الرسالة اقتراح من env لحاجة تانية خالص (خيار [[-S]])، متتلخبطش بيه. [[file]] بيقولك على طول [[with CRLF line terminators]]. و [[tr -d '\r']] بيشيل كل [[\r]]، فـ [[file]] مبقاش يقول CRLF والسكربت طبع [[hi]].

**الغلطة الشائعة:** تصلّح بـ [[tr -d '\r' < crlf.sh > crlf.sh]]: الشيل بيفضّي الملف قبل ما tr يقرا، فبتخسره (نفس فخ درس «tr»). ملف تاني وبعدين [[mv]]. وعشان متتكررش: في VS Code غيّر [[CRLF]] لـ [[LF]] من الشريط اللي تحت، أو [[git config core.autocrlf input]].` },
          ],
          flag: "script",
          mac: [
            "diff",
            "bash على الماك نسخة 3.2 قديمة، وكل سكربتات القسم ده شغالة عليها. لو احتجت أحدث: [[brew install bash]]، والـ shebang ده هيستخدمها لوحده."
          ],
          deep: {
            why: "السكربت ملف نصي عادي. لما تقول للجهاز «شغّله»، الجهاز محتاج يعرف: الكلام ده مكتوب بأنهي لغة؟ bash؟ Python؟ Node؟ السطر الأول هو اللي بيجاوب.",
            how: R`لما تشغّل ملف بـ [[./script.sh]]، النظام بيقرا أول حرفين. لو لقاهم [[#!]]، بيفهم إن باقي السطر ده اسم البرنامج اللي هيقرا الملف. فبيشغّل البرنامج ده ويديله الملف.

عشان كده نفس الفكرة بتشتغل مع أي لغة: [[#!/usr/bin/env python3]] لسكربت Python، و [[#!/usr/bin/env node]] لسكربت JavaScript.

طب ليه [[/usr/bin/env bash]] مش [[/bin/bash]] على طول؟ [[env]] برنامج بيدوّر على bash في الـ PATH ويشغّله. فلو bash متسطب في مكان مختلف (زي الماك مع Homebrew)، السكربت هيلاقيه برضه.

وأي سطر تاني بيبدأ بـ [[#]] تعليق، bash بيتجاهله تمامًا. استخدم التعليقات تشرح «ليه» عملت حاجة، مش «إيه» (الكود بيقول إيه).`,
            when: "أول سطر في كل سكربت، من غير استثناء.",
            mistakes: "نسيانه، فالسكربت ممكن يتشغّل بشيل تاني (زي sh) ويطلع errors غريبة في حاجات خاصة بـ bash. ومسافة أو سطر فاضي قبله، لازم يبقى أول حرفين في الملف."
          },
          teach: R`## الفكرة

النظام لما يتطلب منه يشغّل ملف، بيبص على أول حرفين فيه. لو لقاهم [[#!]]، يقرا باقي السطر كاسم البرنامج اللي هيشغّل الملف. اتجرب في container أوبونتو 24.04 كيوزر ali، والأول حرفين في الملف فعلًا:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali)
$ head -c 2 hello.sh | od -c
0000000   #   !
0000002
~~~

[[od -c]] بيطبع كل حرف (character) لوحده، فشايفين إن أول حرفين [[#]] و [[!]] من غير أي حاجة قبلهم.

---

## ١. [[#!/usr/bin/env bash]] حتة حتة

| الحتة | معناها |
|---|---|
| [[#!]] | hash و bang: «اللي بعدي اسم برنامج» |
| [[/usr/bin/env]] | المسار الكامل لبرنامج اسمه env |
| [[bash]] | argument لـ env: «دوّر على bash في الـ PATH وشغّله» |

يعني لما تكتب [[./hello.sh]]، النظام بيشغّل في الحقيقة [[/usr/bin/env bash ./hello.sh]].

فين bash و env على أوبونتو؟

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali)
$ command -v env bash
/usr/bin/env
/usr/bin/bash
$ ls -ld /bin
lrwxrwxrwx 1 root root 7 Apr 22  2024 /bin -> usr/bin
~~~

[[command -v]] بيقولك الأمر ده هيتشغّل منين. وعلى أوبونتو 24.04 [[/bin]] نفسه اختصار (symlink) لـ [[/usr/bin]] ([[ls -ld /bin]] بيطبع [[/bin -> usr/bin]])، فـ [[#!/bin/bash]] شغال هنا برضه. الفرق بيبان على الماك: [[/bin/bash]] هناك نسخة 3.2 قديمة، و bash الجديد من Homebrew في مكان تاني، و [[env]] بيلاقيه لو مكانه في الـ PATH قبل [[/bin]] (من docs بتاعة Homebrew، مش متجرّب).

ونفس الفكرة لأي لغة: [[#!/usr/bin/env python3]]. وده بيوريك إن env بيدوّر فعلًا: في الـ container مكانش فيه Python، فالتشغيل طلّع:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali)
$ cat p.sh; chmod +x p.sh; ./p.sh
#!/usr/bin/env python3
print("hi")
/usr/bin/env: ‘python3’: No such file or directory
~~~

---

## ٢. [[# ده تعليق]]

أي سطر بيبدأ بـ [[#]] (غير الأول) تعليق: bash بيتخطاه. والسطر الأول نفسه بالنسبة لـ bash تعليق برضه، النظام بس هو اللي بيقراه.

---

## ٣. [[echo "Hello from $0"]]

[[$0]] اسم السكربت زي ما اتكتب ساعة التشغيل، فبيتغير حسب الطريقة:

| التشغيل | الناتج |
|---|---|
| [[bash hello.sh]] | [[Hello from hello.sh]]، اسم الملف زي ما كتبته بعد bash |
| [[./hello.sh]] (بعد chmod) | [[Hello from ./hello.sh]]، ومعاه الـ [[./]] اللي كتبتها |
| [[source hello.sh]] | [[Hello from bash]]، اسم الشيل مش اسم الملف |

مع [[source]] الملف بيتنفذ جوه الشيل الحالي، فـ [[$0]] بيبقى اسم الشيل نفسه.

---

## ٤. [[echo "Running as $USER in $PWD"]]

متغيرين جاهزين: اسم اليوزر، والفولدر اللي انت واقف فيه:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ hello.sh هو المثال، والسطر الأخير source من bash تفاعلي جوه script)
$ ls -l hello.sh
-rw-r--r-- 1 ali ali 91 Dec 24 04:10 hello.sh
$ bash hello.sh
Hello from hello.sh
Running as ali in /home/ali/lab
$ chmod +x hello.sh; ls -l hello.sh
-rwxr-xr-x 1 ali ali 91 Dec 24 04:10 hello.sh
$ ./hello.sh
Hello from ./hello.sh
Running as ali in /home/ali/lab
$ script -qec "bash -ic 'cd ~/lab && source hello.sh'" /dev/null < /dev/null | tr -d '\r'
Hello from bash
Running as ali in /home/ali/lab
~~~

---

## ليه لازم يبقى أول حرفين بالظبط؟

عملنا ملف أوله مسافة: [[ #!/usr/bin/env bash]]، وفيه سطر بيستخدم ميزة في bash بس (الأقواس المزدوجة في الشرط). النتيجة اختلفت حسب مين شغّله:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ s.sh أوله مسافة، و s2.sh نفسه من غير المسافة)
$ cat -A s.sh; chmod +x s.sh s2.sh
 #!/usr/bin/env bash$
[[ 1 -eq 1 ]] && echo "bash feature ok"$
$ ./s.sh
bash feature ok
$ sh -c ./s.sh
./s.sh: 2: [[: not found
$ ./s2.sh; sh -c ./s2.sh
bash feature ok
bash feature ok
~~~

النظام مالقاش [[#!]] في الأول فرفض يشغّله، وساعتها الشيل اللي طلب التشغيل بيقراه بنفسه. bash قراه بـ bash فاشتغل بالصدفة، و [[sh]] (اللي على أوبونتو هو dash، شيل أبسط) قراه بنفسه ومفهمش الأقواس المزدوجة. ونفس الملف من غير المسافة اشتغل صح في الحالتين. فالـ shebang الصح هو اللي بيضمن إن bash هو اللي هيقرا الملف أيًا كان مين شغّله.

---

## الخلاصة

~~~text
#!                 أول حرفين في الملف، من غير مسافة ولا سطر فاضي قبلهم
/usr/bin/env bash  دوّر على bash في الـ PATH (أضمن على الماك)
# أي حاجة          تعليق، bash بيتجاهله
$0                 اسم السكربت زي ما اتشغّل
~~~`,
          lines: [
            R`[[$0]] فيه اسم السكربت زي ما اتكتب ساعة التشغيل: [[bash hello.sh]] يطبع [[hello.sh]]، و [[./hello.sh]] يطبع [[./hello.sh]]. بيتستخدم كتير في رسالة الاستخدام ([[Usage: $0 FILE]]) عشان تفضل صح حتى لو غيّرت اسم الملف.`,
            R`[[$USER]] اسم اليوزر اللي شغّل السكربت، و [[$PWD]] الفولدر اللي اتشغّل منه. مفيدين تتأكد السكربت شغال بمين وفين: مع [[sudo]] مثلًا [[$USER]] بيبقى [[root]]، وده بيفرق لو السكربت بيكتب ملفات.`
          ],
          sol: R`الملف لازم يبقى الأربع سطور بالظبط، والسطر الأول [[#!/usr/bin/env bash]] من غير أي مسافة أو سطر فاضي قبله، لأن النظام بيبص على أول حرفين في الملف بس. اتأكد بـ [[head -1 hello.sh]]، وبـ [[cat -A hello.sh | head -1]] إن آخر السطر [[$]] مش [[^M$]] (يعني الملف مش متكتب بنهايات سطور ويندوز).

لسه مش هيشتغل بـ [[./hello.sh]]، هيقولك Permission denied، وده متوقع لحد ما تعمل chmod في الدرس الجاي. تقدر تجرّبه دلوقتي بـ [[bash hello.sh]]، هيطبع [[Hello from hello.sh]] و [[Running as ali in /home/ali/lab]].`,
          solCode: R`cat > hello.sh <<'EOF'
#!/usr/bin/env bash
# ده تعليق
echo "Hello from $0"
echo "Running as $USER in $PWD"
EOF
bash hello.sh`,
          ref: [
            { t: R`execve(2): Interpreter scripts (سطر #!)`, url: "https://man7.org/linux/man-pages/man2/execve.2.html" },
            { t: R`env(1)`, url: "https://man7.org/linux/man-pages/man1/env.1.html" },
          ],
          pre: [
            "bash/أول سكربت",
            "bash/tr",
          ],
        },
        {
          cmd: "chmod +x و ./",
          title: "3 طرق تشغّل بيها السكربت",
          desc: "[[./hello.sh]] محتاجة صلاحية تنفيذ، والـ shebang اللي في أول سطر هو اللي بيحدد مين يشغّله. [[bash hello.sh]] مش محتاجة صلاحية ولا shebang. [[source hello.sh]] بتنفذه جوه الشيل الحالي، فأي متغير بيعمله بيفضل موجود بعده، ودي اللي بتستخدمها مع ملفات الإعدادات. ولو حطيته في [[~/bin]] وضفته للـ PATH هتشغّله باسمه من أي مكان.",
          example: R`nano hello.sh
chmod +x hello.sh
./hello.sh
bash hello.sh
mkdir -p ~/bin && cp hello.sh ~/bin/hello
echo 'export PATH="$HOME/bin:$PATH"' >> ~/.bashrc && source ~/.bashrc
hello`,
          try: "شغّله بالتلات طرق، وبعدين من فولدر تاني باسمه بس.",
          practice: [
            { lvl: 'سريع', t: R`اعمل [[hello.sh]] جديد واقرا صلاحياته بـ [[ls -l hello.sh]]، وبعدين [[chmod +x hello.sh]] واقراها تاني.`, done: R`قبل: [[-rw-r--r--]]، وبعد: [[-rwxr-xr-x]] (مع umask [[0022]] الافتراضي). الـ [[x]] اتزوّدت للتلاتة: انت والجروب والباقي.`, sol: R`~~~bash
printf '#!/usr/bin/env bash\necho hello\n' > hello2.sh
umask; ls -l hello2.sh | cut -d" " -f1
chmod +x hello2.sh; ls -l hello2.sh | cut -d" " -f1
~~~

~~~text اتشغّل فعلًا (نفس الـ container)
$ umask; ls -l hello2.sh | cut -d" " -f1
0022
-rw-r--r--
$ chmod +x hello2.sh; ls -l hello2.sh | cut -d" " -f1
-rwxr-xr-x
~~~

**ليه كده:** الملف الجديد بيتعمل بـ [[666]] (قراية وكتابة للكل) ناقص الـ umask [[022]] = [[644]] يعني [[rw-r--r--]]: مفيش [[x]] لحد، عشان لينكس مبيخليش أي ملف جديد قابل للتشغيل لوحده. [[chmod +x]] من غير ما تحدد مين ([[u]] أو [[g]] أو [[o]]) بيزوّد [[x]] للتلاتة على قد ما الـ umask يسمح، فبقى [[rwxr-xr-x]].

**الغلطة الشائعة:** [[chmod 777 script.sh]] عشان «يشتغل»: كده أي يوزر على الجهاز يقدر يعدّله، وسكربت بيتشغّل بـ sudo أو cron يبقى باب مفتوح. [[+x]] أو [[755]] كفاية.` },
            { lvl: 'تطبيق', t: R`اعمل [[set.sh]] فيه سطر واحد [[X=5]]. شغّل [[bash set.sh; echo "[$X]"]]، وبعدين [[source set.sh; echo "[$X]"]].`, done: R`الأولى بتطبع قوسين فاضيين، والتانية بتطبع 5 بين القوسين: [[bash]] شغّله في شيل تاني اتقفل ومعاه المتغير، و [[source]] شغّله في الشيل بتاعك.`, sol: R`~~~bash
echo 'X=5' > set.sh
bash set.sh; echo "[$X]"
source set.sh; echo "[$X]"
~~~

~~~text اتشغّل فعلًا (نفس الـ container)
$ bash set.sh; echo "[$X]"
[]
$ source set.sh; echo "[$X]"
[5]
~~~

**ليه كده:** [[bash set.sh]] بيفتح شيل جديد (process ابن)، يعرّف [[X]] جواه، ويقفل، والمتغير بيموت معاه، فالشيل بتاعك لسه مفيهوش [[X]]. [[source]] (أو [[.]]) بيقرا الملف وينفّذه **جوه** الشيل الحالي، فالمتغير فضل. عشان كده [[.bashrc]] و [[.env]] بيتعملوا [[source]] مش بيتشغّلوا.

**الغلطة الشائعة:** سكربت فيه [[cd ~/projects/app]] وتشغّله بـ [[./go.sh]] وتستغرب إنك لسه في نفس الفولدر. الـ [[cd]] حصل في الشيل الابن. يا تعمله [[source]]، يا function في [[.bashrc]].` },
            { lvl: 'تحدي', t: R`من فولدر السكربت اكتب [[hello.sh]] من غير [[./]]، وبعدين حطه في [[~/bin]] باسم [[hello]] وزوّد [[~/bin]] للـ PATH، واكتب [[type hello]] من أي فولدر.`, done: R`من غير [[./]] بيطلع [[hello.sh: command not found]] حتى وانت جنبه (bash مبيدوّرش في الفولدر الحالي). وبعد الـ PATH [[type hello]] بيطبع [[hello is /home/اسمك/bin/hello]] و [[hello]] بيشتغل من أي مكان.`, sol: R`~~~bash
hello.sh                                   # من غير ./
mkdir -p ~/bin && cp hello.sh ~/bin/hello
echo 'export PATH="$HOME/bin:$PATH"' >> ~/.bashrc
# ترمنال جديد:
cd /tmp; type hello; hello
~~~

~~~text اتشغّل فعلًا (نفس الـ container؛ «الترمنال الجديد» bash تفاعلي جوه script)
$ hello.sh
environment: line 1: hello.sh: command not found
$ mkdir -p ~/bin && cp hello.sh ~/bin/hello
$ echo 'export PATH="$HOME/bin:$PATH"' >> ~/.bashrc
--- ترمنال جديد (bash تفاعلي، فبيقرا ~/.bashrc)
$ script -qec "bash -ic 'cd /tmp; type hello; hello | head -1'" /dev/null | tr -d '\r'
hello is /home/ali/bin/hello
Hello, ali!
~~~

**ليه كده:** bash بيدوّر على الأوامر في فولدرات [[$PATH]] بس، والفولدر الحالي مش منهم، فـ [[hello.sh]] طلع [[command not found]] وهو جنبك. [[./]] بيقول «المسار ده بالظبط». ولما زوّدنا [[~/bin]] في أول الـ PATH من [[.bashrc]]، أي ترمنال جديد بيقراه، و [[type hello]] قال مكانه، واشتغل من [[/tmp]]. (على أوبونتو [[~/.profile]] كمان بيزوّد [[~/bin]] لو موجود وقت الـ login.)

**الغلطة الشائعة:** تعمل [[source ~/.bashrc]] **جوه سكربت** وتستنى الـ PATH يتغيّر: أول سطور [[.bashrc]] بتاع أوبونتو بتخرج على طول لو الشيل مش تفاعلي، فمفيش حاجة بتحصل. أول تجربة في المعمل كانت كده بالظبط: [[type hello]] طلع [[not found]]، لحد ما فتحنا bash تفاعلي.` },
          ],
          mac: ["diff", "على الماك الملف [[~/.zshrc]] بدل [[~/.bashrc]]."],
          deep: {
            why: "كتبت السكربت، عايز تشغّله. ليه مش بتكتب اسمه وخلاص زي [[ls]]؟ وليه فيه ٣ طرق؟",
            how: R`أولًا: لما تكتب [[hello.sh]] بس، الشيل بيدوّر عليه في فولدرات الـ PATH، مش في الفولدر اللي انت فيه (ده عن قصد، للأمان، عشان حد ميحطش برنامج خبيث باسم [[ls]] في فولدر وانت تشغّله بالغلط). عشان كده [[./]]: النقطة «هنا»، يعني «شغّل الملف اللي في الفولدر ده».

وتانيًا: الملف لازم يبقى معاه صلاحية تشغيل [[x]]، ودي بتضيفها بـ [[chmod +x]] مرة واحدة.

والتلات طرق بيفرقوا في حاجة مهمة: [[./hello.sh]] و [[bash hello.sh]] الاتنين بيشغّلوا شيل جديد، ينفّذ السكربت، ويقفل. فأي متغير أو [[cd]] جوه السكربت بيضيع لما يخلص. الفرق بينهم إن [[bash hello.sh]] مش محتاج [[chmod +x]] ولا الـ shebang.

أما [[source hello.sh]] (أو [[. hello.sh]]) بينفّذ السكربت جوه الشيل الحالي نفسه، فأي متغير أو [[cd]] بيفضل. ودي اللي بتستخدمها مع [[.bashrc]] أو ملف فيه exports.

ولو عملت فولدر [[~/bin]] وضفته للـ PATH، أي سكربت تحطه فيه هيشتغل باسمه من أي مكان.`,
            when: "[[./]] للسكربتات العادية. [[source]] لملفات الإعدادات والمتغيرات. و [[~/bin]] للسكربتات اللي بتستخدمها كتير.",
            mistakes: "«Permission denied» يعني نسيت [[chmod +x]]. و «command not found» وانت كاتب اسم السكربت يعني نسيت [[./]]. وإنك تستغرب إن [[cd]] أو export جوه سكربت مأثرش على الترمنال بعده."
          },
          teach: R`## الفكرة

المثال بيشغّل نفس السكربت ([[hello.sh]] من الدرس اللي فات) بتلات طرق، وبعدين بيحطه في مكان يخليه يشتغل باسمه من أي فولدر. اتجرب في container أوبونتو 24.04 كيوزر ali.

---

## ١. [[nano hello.sh]] و [[chmod +x hello.sh]]

[[chmod]] (change mode) بيغيّر صلاحيات الملف، و [[+x]] معناها «ضيف صلاحية التنفيذ (execute)» لكل الناس. قبلها [[ls -l]] بيقول [[-rw-r--r--]]، وبعدها [[-rwxr-xr-x]] (باين في التشغيلة تحت). والصلاحية بتفضل مع الملف مهما عدّلته.

---

## ٢. [[./hello.sh]]

النقطة [[.]] يعني «الفولدر اللي أنا فيه»، و [[/]] فاصل. فـ [[./hello.sh]] مسار كامل للملف، و bash مش محتاج يدوّر عليه. النظام بيقرا الـ shebang ويشغّل bash:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ hello.sh بتاع الدرس اللي فات)
$ ls -l hello.sh
-rw-r--r-- 1 ali ali 91 Dec 24 04:10 hello.sh
$ bash hello.sh
Hello from hello.sh
Running as ali in /home/ali/lab
$ chmod +x hello.sh; ls -l hello.sh
-rwxr-xr-x 1 ali ali 91 Dec 24 04:10 hello.sh
$ ./hello.sh
Hello from ./hello.sh
Running as ali in /home/ali/lab
$ script -qec "bash -ic 'cd ~/lab && source hello.sh'" /dev/null < /dev/null | tr -d '\r'
Hello from bash
Running as ali in /home/ali/lab
~~~

---

## ٣. [[bash hello.sh]]

هنا انت اللي شغّلت bash وإديته الملف كـ argument، فمش محتاج [[x]] ولا shebang: bash بيفتح الملف ويقراه وخلاص. ده تاني أمر في التشغيلة اللي فوق، واشتغل قبل [[chmod]].

لاحظ [[$0]] اتغيرت لـ [[hello.sh]] من غير [[./]]، لأنها بتطبع الاسم زي ما اتكتب.

---

## ٤. [[mkdir -p ~/bin && cp hello.sh ~/bin/hello]]

[[~/bin]] فولدر للسكربتات الشخصية، و [[cp]] بينسخ السكربت هناك باسم [[hello]] من غير [[.sh]] عشان يتكتب زي أي أمر. والنسخة بتاخد صلاحيات الأصل، يعني [[x]] معاها.

---

## ٥. [[echo 'export PATH="$HOME/bin:$PATH"' >> ~/.bashrc && source ~/.bashrc]]

السطر ده ٣ حاجات:

### الحتة اللي هتتكتب: [[export PATH="$HOME/bin:$PATH"]]

[[PATH]] متغير فيه قايمة فولدرات بينهم [[:]]، و bash بيدوّر على أي أمر فيهم بالترتيب. السطر بيقول: الـ PATH الجديد = [[$HOME/bin]] وبعدين القديم كله. و [[export]] بيخليه يوصل لأي برنامج يتشغّل من الشيل.

### [[echo '...' >> ~/.bashrc]]

الـ single quotes بتمنع bash يفك [[$HOME]] و [[$PATH]] دلوقتي، فبيتكتبوا في الملف زي ما هم ويتفكّوا كل مرة يفتح ترمنال. و [[>>]] بتضيف في **آخر** الملف ([[>]] لوحدها كانت هتمسحه وتكتب فوقه). و [[~/.bashrc]] ملف bash بيقراه مع كل ترمنال تفتحه.

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ آخر أمر من جوه سكربت: الـ source هنا مضافش حاجة، والسبب في الملحوظة تحت)
$ mkdir -p ~/bin && cp hello.sh ~/bin/hello
$ echo 'export PATH="$HOME/bin:$PATH"' >> ~/.bashrc && source ~/.bashrc
$ tail -1 ~/.bashrc
export PATH="$HOME/bin:$PATH"
$ command -v hello || echo "hello: not in PATH here"
hello: not in PATH here
~~~

### [[source ~/.bashrc]]

بيقرا الملف دلوقتي في الترمنال ده، بدل ما تقفل وتفتح.

---

## ٦. [[hello]] من أي مكان

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ bash -ic تفاعلي فبيقرا .bashrc، و script عامل terminal)
$ script -qec "bash -ic 'cd /tmp && hello'" /dev/null < /dev/null | tr -d '\r'
Hello from /home/ali/bin/hello
Running as ali in /tmp
$ script -qec "bash -ic 'echo \$PATH'" /dev/null < /dev/null | tr -d '\r' | tr ':' '\n' | head -2
/home/ali/bin
/usr/local/sbin
~~~

bash لقاه في أول فولدر في الـ PATH، و [[$0]] بقت المسار الكامل اللي لقاه فيه. و [[echo "$PATH" | tr ':' '\n']] (كل [[:]] تبقى سطر جديد) بيوري [[/home/ali/bin]] في الأول.

> ملحوظتين اتجربوا: [[source ~/.bashrc]] من جوه سكربت مش هيضيف حاجة، لأن [[.bashrc]] بتاع أوبونتو أول سطوره بتخرج لو الشيل مش تفاعلي. وأوبونتو أصلًا عنده سطور في [[~/.profile]] بتضيف [[~/bin]] للـ PATH لو الفولدر موجود، بس دي بتشتغل مع الـ login بس.

---

## الفرق المهم: [[source]] مقابل التشغيل

عملنا سكربت فيه سطرين: [[cd /tmp]] و [[X=1]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali)
$ cat cdt.sh
cd /tmp
X=1
$ bash cdt.sh; echo "pwd=$PWD  X=$X"
pwd=/home/ali/lab  X=
$ source cdt.sh; echo "pwd=$PWD  X=$X"
pwd=/tmp  X=1
~~~

[[bash]] و [[./]] بيشغّلوا شيل جديد ويقفلوه، فالـ [[cd]] والمتغير بيضيعوا معاه. [[source]] (أو [[.]]) بينفّذ جوه نفس الشيل فبيفضلوا.

---

## الخلاصة

| الطريقة | محتاجة x؟ | محتاجة shebang؟ | المتغيرات والـ cd بتفضل؟ |
|---|---|---|---|
| [[./hello.sh]] | آه | آه | لأ |
| [[bash hello.sh]] | لأ | لأ | لأ |
| [[source hello.sh]] | لأ | لأ | آه |
| [[hello]] من [[~/bin]] | آه | آه | لأ |

وعلى الماك نفس الكلام، بس الملف [[~/.zshrc]] بدل [[~/.bashrc]].`,
          lines: [
            R`بيفتح محرر [[nano]] على ملف [[hello.sh]] عشان تكتب فيه السكربت (ولو الملف مش موجود بيتعمل لما تحفظ). Ctrl+O بيحفظ و Ctrl+X بيخرج.`,
            R`[[chmod]] بيغيّر الصلاحيات، و [[+x]] بيضيف صلاحية التشغيل (execute). بتعملها مرة واحدة للملف، ومن غيرها [[./hello.sh]] هيقول [[Permission denied]] حتى لو الكلام اللي جوه سليم.`,
            R`[[./]] معناها «الملف ده في الفولدر اللي أنا فيه». لازمة لأن الشيل بيدوّر على الأوامر في فولدرات الـ PATH بس، والفولدر الحالي مش منهم عشان الأمان، فـ [[hello.sh]] لوحدها هتقول [[command not found]]. والسيستم بيقرا أول سطر ([[#!]]) عشان يعرف يشغّله بـ bash.`,
            R`هنا انت اللي بتدّي الملف لـ bash كـ argument، و bash بيقراه وينفذه. عشان كده مش محتاج صلاحية [[x]] ولا [[./]]، وسطر [[#!]] بيتعامل معاه كتعليق. مفيد لو الملف جالك من غير صلاحية أو على فلاشة.`,
            R`[[~/bin]] فولدر جوه فولدرك لسكربتاتك الشخصية، و [[-p]] مايعملش error لو موجود، و [[&&]] بيخلي النسخ يحصل بس لو [[mkdir]] نجح. اتنسخ باسم [[hello]] من غير [[.sh]] عشان تكتبه زي أي أمر، و [[cp]] بيحافظ على صلاحية التشغيل.`,
            R`[[PATH]] لستة فولدرات بينها [[:]] الشيل بيدوّر فيها على الأوامر، والسطر ده بيحط [[$HOME/bin]] في أولها. [[>>]] بيضيف في آخر [[.bashrc]] (لو كتبت [[>]] واحدة هتمسح الملف كله). الـ single quotes بتخلي [[$HOME]] و [[$PATH]] يتكتبوا في الملف زي ما هما ويتحسبوا كل مرة الشيل يفتح. و [[source ~/.bashrc]] بينفّذ الملف في الشيل الحالي فالتغيير يشتغل دلوقتي من غير ما تفتح ترمنال جديد.`,
            R`الشيل بيدوّر على [[hello]] في فولدرات الـ PATH بالترتيب، فيلاقيه في [[~/bin]] ويشغّله، من أي فولدر انت فيه ومن غير [[./]]. ولو عايز تعرف لقاه فين: [[type hello]].`
          ],
          sol: R`[[./hello.sh]] بيطبع [[Hello from ./hello.sh]]، و [[bash hello.sh]] بيطبع [[Hello from hello.sh]]، ومن فولدر تاني (مثلًا بعد [[cd /tmp]]) [[hello]] بيطبع [[Hello from /home/ali/bin/hello]] و [[Running as ali in /tmp]]. لاحظ إن [[$0]] بيتغير حسب طريقة التشغيل، و [[$PWD]] هو المكان اللي انت واقف فيه مش مكان السكربت.

لو [[hello]] قال [[command not found]]: [[echo $PATH | tr ':' '\n']] واتأكد إن [[/home/ali/bin]] موجود؛ لو مش موجود يبقى الـ export متحطش في الملف الصح أو محتاج ترمنال جديد. ولو قال [[Permission denied]]، يبقى النسخة اللي في [[~/bin]] اتنسخت قبل chmod؛ اعمل [[chmod +x ~/bin/hello]]. وعلى الماك [[~/.zshrc]] بدل [[.bashrc]].`,
          ref: [
            { t: R`chmod(1)`, url: "https://man7.org/linux/man-pages/man1/chmod.1.html" },
            { t: R`bash(1): COMMAND EXECUTION (البحث في PATH) و source`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
          ],
          pre: [
            "bash/chmod",
            "bash/export و env",
          ],
        },
        {
          cmd: "shellcheck",
          title: "اكتشف الأخطاء قبل ما تشغّل",
          desc: "أهم أداة عشان سكربتاتك متبقاش فيها أخطاء: بتقولك على المتغيرات اللي من غير علامات تنصيص، والـ syntax الغلط، وليه غلط وإزاي تصلحه. ليها extension في VS Code بتعلّم على الغلط وانت بتكتب. [[bash -n]] بيختبر الـ syntax من غير تنفيذ، و [[bash -x]] بيطبع كل سطر قبل ما ينفذه، ودي أسهل طريقة تعرف بيها السكربت وقف فين.",
          example: R`sudo apt install -y shellcheck
shellcheck hello.sh
bash -n hello.sh
bash -x hello.sh`,
          try: "اكتب [[rm -rf $DIR/]] في سكربت تجربة (من غير ما تشغّله!) وشوف shellcheck هيحذرك من إيه.",
          practice: [
            { lvl: 'سريع', t: R`سكربت فيه سطر [[echo $1]] بس (بعد الـ shebang)، وشغّل عليه [[shellcheck]].`, done: R`بيطلع تحذير [[SC2086]] ومعاه «Double quote to prevent globbing and word splitting»، وبيقترح [[echo "$1"]]. و [[echo $?]] بعد shellcheck بيبقى 1 طول ما فيه تحذير.`, sol: R`~~~bash
printf '%s\n' '#!/usr/bin/env bash' 'echo $1' > sc0.sh
shellcheck sc0.sh; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (shellcheck 0.9.0)
$ shellcheck sc0.sh; echo "exit=$?"

In sc0.sh line 2:
echo $1
     ^-- SC2086 (info): Double quote to prevent globbing and word splitting.

Did you mean: 
echo "$1"

For more information:
  https://www.shellcheck.net/wiki/SC2086 -- Double quote to prevent globbing ...
exit=1
~~~

**ليه كده:** shellcheck بيقرا السكربت من غير ما يشغّله ويدوّر على أنماط معروف إنها بتعمل مشاكل. [[$1]] من غير quotes: لو الـ argument فيه مسافة هيتقسم كلمتين، ولو فيه [[*]] هيتوسّع لأسماء ملفات. كل ملاحظة ليها كود ([[SC2086]]) ودرجة ([[info]] هنا)، و [[Did you mean]] بالتصليح، واللينك فيه الشرح. وكوده 1 طول ما فيه ملاحظة، حتى لو info.

**الغلطة الشائعة:** تتجاهل الـ [[info]] لأنها «مش غلط». [[SC2086]] هي أكتر سبب لسكربت شغال على جهازك وبيقع عند حد اسم فولدره فيه مسافة.` },
            { lvl: 'تطبيق', t: R`زوّد سطر [[cd $DIR]] وسطر [[rm -rf $DIR/]] (من غير ما تشغّل السكربت!) وشغّل shellcheck تاني، وصلّح كل تحذير.`, done: R`بيطلع [[SC2164]] على الـ cd (استخدم [[cd ... || exit]]) و [[SC2115]] على الـ rm (لو [[DIR]] فاضي هيبقى [[rm -rf /]]). وبعد التصليح ([[cd "$DIR" || exit]] و [[rm -rf "$__{DIR:?}/"]]) shellcheck مبيطبعش حاجة والكود 0.`, sol: R`~~~bash sc1.sh (قبل)
#!/usr/bin/env bash
DIR=$1
cd $DIR
rm -rf $DIR/
~~~

~~~text اتشغّل فعلًا (من غير ما نشغّل السكربت نفسه: shellcheck على النسخة القديمة، وبعدين على المصلّحة)
$ shellcheck sc1.sh; echo "exit=$?"

In sc1.sh line 3:
cd $DIR
^-----^ SC2164 (warning): Use 'cd ... || exit' or 'cd ... || return' in case cd fails.
   ^--^ SC2086 (info): Double quote to prevent globbing and word splitting.

Did you mean: 
cd "$DIR" || exit


In sc1.sh line 4:
rm -rf $DIR/
       ^---^ SC2115 (warning): Use "$__{var:?}" to ensure this never expands to / .
       ^--^ SC2086 (info): Double quote to prevent globbing and word splitting.

Did you mean: 
rm -rf "$DIR"/

For more information:
  https://www.shellcheck.net/wiki/SC2115 -- Use "$__{var:?}" to ensure this nev...
  https://www.shellcheck.net/wiki/SC2164 -- Use 'cd ... || exit' or 'cd ... |...
  https://www.shellcheck.net/wiki/SC2086 -- Double quote to prevent globbing ...
exit=1
$ cat sc1.sh; shellcheck sc1.sh; echo "exit=$?"
#!/usr/bin/env bash
DIR=$1
cd "$DIR" || exit
rm -rf "$__{DIR:?}/"
exit=0
~~~

**ليه كده:** [[SC2164]]: لو [[cd]] فشل (الفولدر مش موجود) السكربت بيكمّل في الفولدر اللي انت فيه، والـ [[rm]] اللي بعده هيمسح هناك. [[|| exit]] بيوقفه. [[SC2115]]: لو [[DIR]] فاضي، [[$DIR/]] بتبقى [[/]] و [[rm -rf /]] يمسح الجهاز. [[$__{DIR:?}]] بيوقف السكربت برسالة لو المتغير فاضي أو مش متعرّف. وبعد التصليح الكود 0 ومفيش ولا سطر.

**الغلطة الشائعة:** تصلّح الـ quotes بس ([[rm -rf "$DIR"/]] زي ما shellcheck اقترح في [[Did you mean]]) وتسيب [[:?]]: الـ quotes مش بتحمي من المتغير الفاضي، [[""/]] لسه [[/]].` },
            { lvl: 'تحدي', t: R`امسح [[fi]] من سكربت فيه if وشغّل [[bash -n]] عليه، وبعدين شغّل [[shellcheck *.sh]] على كل سكربتاتك في الفولدر وصلّحها لحد ما الكود يبقى 0.`, done: R`[[bash -n]] بيطبع [[syntax error: unexpected end of file]] والكود 2 من غير ما ينفّذ ولا سطر. وفي الآخر [[shellcheck *.sh; echo $?]] بيطبع [[0]] بس.`, sol: R`~~~bash
printf '%s\n' '#!/usr/bin/env bash' 'if [ -f /etc/hostname ]; then' '  echo yes' > nofi.sh
bash -n nofi.sh; echo "exit=$?"
echo fi >> nofi.sh
bash -n nofi.sh; echo "exit=$?"
shellcheck -f gcc *.sh; echo "exit=$?"
# التصليحات، وبعدين:
shellcheck *.sh; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (نفس الفولدر بسكربتات التمارين اللي فاتت)
$ bash -n nofi.sh; echo "exit=$?"
nofi.sh: line 4: syntax error: unexpected end of file
exit=2
$ echo fi >> nofi.sh
$ bash -n nofi.sh; echo "exit=$?"
exit=0
$ shellcheck -f gcc *.sh; echo "exit=$?"
bad.sh:1:1: error: This shebang was unrecognized. ShellCheck only supports sh/bash/dash/ksh. Add a 'shell' directive to specify. [SC1008]
crlf.sh:1:20: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
crlf.sh:2:8: error: Literal carriage return. Run script through tr -d '\r' . [SC1017]
hello.sh:6:21: note: Use find instead of ls to better handle non-alphanumeric filenames. [SC2012]
sc0.sh:2:6: note: Double quote to prevent globbing and word splitting. [SC2086]
set.sh:1:1: error: Tips depend on target shell and yours is unknown. Add a shebang or a 'shell' directive. [SC2148]
set.sh:1:1: warning: X appears unused. Verify use (or export if used externally). [SC2034]
exit=1
$ rm bad.sh set.sh; mv fixed.sh crlf.sh
$ sed -i 's/echo $1/echo "$1"/' sc0.sh
$ sed -i 's/^echo "Files here: .*/files=(*); echo "Files here: $__{#files[@]}"/' hello.sh; tail -1 hello.sh
files=(*); echo "Files here: $__{#files[@]}"
$ shellcheck *.sh; echo "exit=$?"
exit=0
~~~

**ليه كده:** [[bash -n]] (noexec) بيقرا السكربت ويفحص الـ syntax من غير ما ينفّذ ولا أمر: الـ [[if]] من غير [[fi]] وصّله لآخر الملف وهو مستني، فـ [[unexpected end of file]] بكود 2. [[-f gcc]] بيطبع كل ملاحظة في سطر واحد (ملف:سطر:عمود)، أسهل تقراه لما الملفات كتير. والتصليحات: [[bad.sh]] و [[set.sh]] كانوا أمثلة للغلط في تمارين فاتت فاتمسحوا، و [[crlf.sh]] أخدت مكانها النسخة المصلّحة، و [[sc0.sh]] اتحطله quotes، و [[hello.sh]] بقى يعد الملفات بـ array ([[files=(*)]] و [[$__{#files[@]}]]) بدل [[ls | wc -l]] اللي [[SC2012]] بيحذّر منه (أسامي فيها سطر جديد بتتعد غلط). وفي الآخر الكود 0.

**الغلطة الشائعة:** تحط [[# shellcheck disable=...]] على كل حاجة عشان الرقم يبقى 0. استخدمه بس لما تكون فاهم ومتأكد إن الحالة دي مقصودة، وحط جنبه السبب.` },
          ],
          mac: ["diff", "[[brew install shellcheck]]."],
          deep: {
            why: "bash لغة بتسامح في حاجات كتير لحد ما تضربك في وقت غلط. سكربت شغال تمام على ملفاتك، وأول ما يقابل ملف اسمه فيه مسافة يمسح حاجة غلط. shellcheck بيلاقي المشاكل دي قبل ما تحصل.",
            how: R`[[shellcheck]] بيقرا السكربت من غير ما يشغّله، وبيدوّر على أنماط معروفة إنها بتعمل مشاكل. وكل تحذير ليه رقم زي [[SC2086]]، ولو بحثت عنه هتلاقي صفحة بتشرح المشكلة وحلها.

أشهر تحذير هتشوفه: «Double quote to prevent globbing and word splitting». معناه إنك كتبت [[$VAR]] من غير علامات تنصيص. ولو القيمة فيها مسافة، bash هيقسمها لكلمتين. تخيّل [[rm $FILE]] والملف اسمه [[my notes.txt]]: هيحاول يمسح [[my]] و [[notes.txt]].

و [[bash -n]] بيقرا السكربت ويتأكد إن الكتابة سليمة (قوس مقفول، if ليها fi) من غير ما ينفّذ.

و [[bash -x]] بينفّذ، بس قبل كل سطر بيطبعه بعد ما يحط قيم المتغيرات، وقدامه [[+]]. فتشوف بالظبط إيه اللي اتنفذ وبأنهي قيم، وفين وقف. أحسن طريقة تديبج بيها سكربت.`,
            when: "على كل سكربت قبل ما يروح السيرفر. وسطّب extension بتاع ShellCheck في VS Code، فيعلّم على الأخطاء وانت بتكتب.",
            mistakes: "إنك تتجاهل التحذيرات «عشان السكربت شغال». هو شغال مع ملفاتك دلوقتي، والتحذيرات عن الحالات اللي هتيجي بعدين."
          },
          teach: R`## الفكرة

٣ أدوات بتفحص السكربت، كل واحدة بتمسك نوع غلط: [[shellcheck]] بيقرا الكود ويدوّر على أنماط خطيرة، و [[bash -n]] بيتأكد إن الكتابة سليمة، و [[bash -x]] بيشغّل ويوريك كل سطر. اتجرب في container أوبونتو 24.04 (shellcheck 0.9.0).

---

## ١. [[sudo apt install -y shellcheck]]

[[sudo]] تشغيل كـ admin (التسطيب محتاجه)، و [[apt install]] سطّب، و [[-y]] رد «yes» على سؤال «متأكد؟». وعلى الماك [[brew install shellcheck]]. وفي الـ container كان متسطب قبل كده، فده بس بيأكد النسخة:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، shellcheck 0.9.0، يوزر ali)
$ shellcheck --version | head -2
ShellCheck - shell script analysis tool
version: 0.9.0
~~~

---

## ٢. [[shellcheck hello.sh]]

على [[hello.sh]] (السكربت السليم من الدروس اللي فاتت) مطبعش حاجة خالص، و [[echo $?]] = 0. السكوت هنا معناه «مفيش مشاكل»:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، shellcheck 0.9.0، يوزر ali؛ hello.sh بتاع درس الـ shebang)
$ shellcheck hello.sh; echo "exit=$?"
exit=0
~~~

أما على سكربت فيه السطر الخطير [[rm -rf $DIR/]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، shellcheck 0.9.0، يوزر ali)
$ cat bad.sh
#!/usr/bin/env bash
rm -rf $DIR/
$ shellcheck bad.sh; echo "exit=$?"

In bad.sh line 2:
rm -rf $DIR/
       ^---^ SC2115 (warning): Use "$__{var:?}" to ensure this never expands to / .
       ^--^ SC2086 (info): Double quote to prevent globbing and word splitting.

Did you mean: 
rm -rf "$DIR"/

For more information:
  https://www.shellcheck.net/wiki/SC2115 -- Use "$__{var:?}" to ensure this nev...
  https://www.shellcheck.net/wiki/SC2086 -- Double quote to prevent globbing ...
exit=1
~~~

نقراه:

| الحتة | معناها |
|---|---|
| [[In bad.sh line 2]] | الملف ورقم السطر |
| [[^---^]] | العلامة تحت الحتة اللي فيها المشكلة بالظبط |
| [[SC2115]] | رقم التحذير، وليه صفحة على shellcheck.net/wiki |
| [[(warning)]] و [[(info)]] | درجة الخطورة: error أخطر، وبعدها warning، وبعدها info و style |
| [[Did you mean]] | الشكل المقترح للسطر بعد التصليح |

SC2115 هو الخطير: لو [[DIR]] فاضي، السطر يبقى [[rm -rf /]]. و SC2086 بيقول حط المتغير بين علامات تنصيص عشان المسافات. والأمر رجّع exit code 1، فينفع تحطه في CI يوقف أي سكربت فيه تحذيرات. وبعد التصليح ([[rm -rf "$__{DIR:?}/"]]) رجع ساكت و 0:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، shellcheck 0.9.0، يوزر ali)
$ cat bad-fixed.sh
#!/usr/bin/env bash
rm -rf "$__{DIR:?}/"
$ shellcheck bad-fixed.sh; echo "exit=$?"
exit=0
~~~

---

## ٣. [[bash -n hello.sh]]

[[-n]] (noexec) يعني «اقرا بس متنفّذش». على السكربت السليم مطبعش حاجة و 0. على سكربت فيه [[if]] من غير [[fi]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، shellcheck 0.9.0، يوزر ali)
$ bash -n hello.sh; echo "exit=$?"
exit=0
$ cat nofi.sh
#!/usr/bin/env bash
if [[ -f x ]]; then
  echo yes
$ bash -n nofi.sh; echo "exit=$?"
nofi.sh: line 4: syntax error: unexpected end of file
exit=2
~~~

والـ exit code 2. «unexpected end of file» يعني bash وصل لآخر الملف وهو لسه مستني [[fi]]، والسطر 4 هو آخر الملف مش مكان الغلط.

---

## ٤. [[bash -x hello.sh]]

[[-x]] (xtrace) شغّل، وقبل كل أمر اطبعه بعد ما المتغيرات اتفكت، وقدامه [[+]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، shellcheck 0.9.0، يوزر ali)
$ bash -x hello.sh
+ echo 'Hello from hello.sh'
Hello from hello.sh
+ echo 'Running as ali in /home/ali/lab/u20'
Running as ali in /home/ali/lab/u20
~~~

كل سطر [[+]] جه فوق ناتجه، لأن الـ trace بيتطبع قبل ما الأمر يتنفذ. والـ trace بيطلع على stderr والناتج على stdout، فلو وجّهت واحد منهم لمكان تاني هيتفصلوا. ولاحظ [[$0]] و [[$USER]] اتبدّلوا بقيمهم: ده اللي اتنفذ بالظبط.

---

## الخلاصة

| الأداة | بتشغّل السكربت؟ | بتمسك إيه |
|---|---|---|
| [[shellcheck]] | لأ | متغيرات من غير تنصيص، و [[rm]] خطير، وأخطاء شائعة |
| [[bash -n]] | لأ | كتابة غلط: [[fi]] أو قوس ناقص |
| [[bash -x]] | آه | بيوريك اللي اتنفذ فعلًا بالقيم |`,
          lines: [
            R`[[shellcheck]] مش متسطب افتراضيًا. [[-y]] بيوافق على التسطيب من غير ما يسألك.`,
            R`بيقرا السكربت من غير ما يشغّله، ويطبع كل مشكلة برقم السطر وكود زي [[SC2086]] (متغير من غير علامات تنصيص مثلًا) واقتراح تصليح. لو فيه تحذيرات بيرجّع exit code 1، ولو سليم بيسكت ويرجّع 0، فينفع تحطه في CI.`,
            R`[[-n]] (noexec) بيخلي bash يقرا الملف كله ويحلّل الكتابة من غير ما ينفذ ولا أمر. لو ناقص [[fi]] أو [[done]] أو علامة تنصيص هيقولك السطر، ولو سليم مش هيطبع حاجة. بس مبيمسكش أوامر غلط في المعنى ولا اسم أمر مكتوب غلط.`,
            R`[[-x]] (xtrace) بيشغّل السكربت فعلًا وبيطبع كل أمر قبل تنفيذه وقدامه [[+]]، بعد ما المتغيرات اتحطت مكانها، فتشوف القيم الحقيقية اللي اتنفذت. خلي بالك إنه تشغيل حقيقي مش تجربة: لو السكربت بيمسح حاجة، هيمسحها.`
          ],
          sol: R`shellcheck هيطلّع تحذيرين على نفس السطر: [[SC2115 (warning): Use "$__{var:?}" to ensure this never expands to / .]] و [[SC2086 (info): Double quote to prevent globbing and word splitting.]] والـ exit code 1. الأول هو المهم: لو [[DIR]] فاضي أو مش متعرّف، السطر بيبقى [[rm -rf /]]، يعني امسح الجهاز كله.

الحل زي الكود تحت: [[$__{DIR:?}]] بيوقف السكربت برسالة لو المتغير فاضي، وعلامات التنصيص بتمنع المسافات تقسم المسار. شغّل shellcheck على النسخة المصلّحة، مش هيطبع حاجة والـ exit code 0. ومتشغّلش النسخة الأولانية أبدًا، حتى للتجربة.`,
          solCode: R`#!/usr/bin/env bash
DIR="$HOME/lab/tmp"
rm -rf "$__{DIR:?}/"`,
          ref: [
            { t: R`ShellCheck على GitHub (الاستخدام والـ directives)`, url: "https://github.com/koalaman/shellcheck" },
            { t: R`ShellCheck wiki: SC2086`, url: "https://www.shellcheck.net/wiki/SC2086" },
            { t: R`ShellCheck wiki: SC2164`, url: "https://www.shellcheck.net/wiki/SC2164" },
          ],
          pre: [
            "bash/أول سكربت",
          ],
        },
        {
          cmd: "set -x و PS4",
          title: "دوّر على الغلط: السكربت بيعمل إيه بالظبط",
          desc: R`لما السكربت يعمل حاجة غير المتوقعة، أسرع طريقة تفهم إنك تخليه يطبع كل سطر قبل ما ينفّذه بالقيم الحقيقية. [[bash -x script.sh]] بيعمل ده للسكربت كله، وكل سطر بيظهر وقدامه [[+]].

ولو السكربت طويل والمشكلة في حتة معينة: [[set -x]] جوه السكربت بيشغّل الطباعة من السطر ده، و [[set +x]] بيقفلها. و [[PS4]] متغير فيه اللي بيتطبع قبل كل سطر (افتراضيًا [[+ ]])، فلو حطيت فيه [[$LINENO]] هتعرف كل سطر رقمه كام في الملف.

و [[bash -n script.sh]] بيقرا السكربت ويتأكد إن الكتابة سليمة (كل if ليها fi وكل قوس مقفول) من غير ما ينفّذ ولا سطر. والطباعة دي بتطلع على stderr وبتطبع قيم المتغيرات، فلو فيه باسوردات اقفلها حوالين السطور دي.`,
          example: R`#!/usr/bin/env bash
PS4='+ line $LINENO: '
NAME="world"
set -x
GREETING="Hello $NAME"
echo "$GREETING" | tr a-z A-Z
set +x
echo "done"`,
          try: R`احفظ المثال وشغّله عادي، وبعدين بـ [[bash -x]] وقارن. وبعدين امسح [[fi]] من أي سكربت عندك فيه if وجرّب [[bash -n]] عليه.`,
          practice: [
            { lvl: 'سريع', t: R`سكربت فيه [[NAME="ali"]] و [[echo "Hello, $NAME!"]]، وشغّله بـ [[bash -x]].`, done: R`قبل كل أمر سطر بيبدأ بـ [[+]] والقيمة الحقيقية: [[+ NAME=ali]] و [[+ echo 'Hello, ali!']]، وبعدها الناتج العادي.`, sol: R`~~~bash x0.sh
#!/usr/bin/env bash
NAME="ali"
echo "Hello, $NAME!"
~~~

~~~text اتشغّل فعلًا (نفس الـ container)
$ bash -x x0.sh
+ NAME=ali
+ echo 'Hello, ali!'
Hello, ali!
~~~

**ليه كده:** [[-x]] (xtrace) بيطبع كل أمر **بعد** التوسيع وقبل ما يتنفّذ، على stderr، وقدامه [[+]] (قيمة [[PS4]] الافتراضية). فشفت [[$NAME]] اتحوّلت لـ [[ali]]، والـ quotes اللي bash حطها حوالين الكلام عشان يوريك إنه argument واحد. وبعدها الناتج نفسه.

**الغلطة الشائعة:** تدوّر في الـ trace على [[$NAME]] بتاعتك ومتلاقيهاش. الـ trace بيوريك القيمة الحقيقية مش المكتوب، وده بالظبط فايدته: لو المتغير فاضي هتشوف [[echo 'Hello, !']].` },
            { lvl: 'تطبيق', t: R`في أول السكربت حط [[PS4='+ $BASH_SOURCE:$LINENO: ']] وبعده [[set -x]]، وشغّله عادي من غير [[-x]].`, done: R`كل سطر trace فيه اسم الملف ورقم السطر، زي [[+ ps4.sh:5: echo 1]]، فتعرف الأمر ده جاي من أنهي سطر بالظبط.`, sol: R`~~~bash ps4.sh
#!/usr/bin/env bash
PS4='+ $BASH_SOURCE:$LINENO: '
set -x
n=3
echo "$n"
echo 1
~~~

~~~text اتشغّل فعلًا (نفس الـ container)
$ cat -n ps4.sh
     1	#!/usr/bin/env bash
     2	PS4='+ $BASH_SOURCE:$LINENO: '
     3	set -x
     4	n=3
     5	echo "$n"
     6	echo 1
$ bash ps4.sh
+ ps4.sh:4: n=3
+ ps4.sh:5: echo 3
3
+ ps4.sh:6: echo 1
1
~~~

**ليه كده:** [[PS4]] هو اللي بيتطبع قبل كل سطر trace، و bash بيوسّعه كل مرة، فـ [[$BASH_SOURCE]] اسم الملف و [[$LINENO]] رقم السطر **وقت التنفيذ**. لازم single quotes عشان التوسيع يحصل مع كل سطر مش مرة واحدة وقت التعريف. [[set -x]] جوه السكربت بيشغّل الـ trace من السطر ده.

**الغلطة الشائعة:** [[PS4="+ $LINENO: "]] بـ double quotes: [[$LINENO]] بيتفك مرة واحدة وقت التعريف، فكل سطور الـ trace هتقول نفس الرقم (رقم سطر الـ PS4 نفسه).

~~~text اتشغّل فعلًا (dq.sh فيه السطر ده بـ double quotes في السطر 2)
$ bash dq.sh
+ 2: a=1
+ 2: b=2
~~~` },
            { lvl: 'تحدي', t: R`خلّي الـ trace يروح لملف والشاشة تفضل نضيفة: في أول السكربت [[exec 5> trace.log]] وبعده [[BASH_XTRACEFD=5]] وبعده [[set -x]].`, done: R`الشاشة عليها الناتج العادي بس من غير ولا [[+]]، و [[cat trace.log]] فيه كل سطر بـ [[+]]. ده اللي بتعمله في سكربت cron: تحقق بعدين من غير ما تبوّظ الناتج.`, sol: R`~~~bash tr.sh
#!/usr/bin/env bash
exec 5> trace.log
BASH_XTRACEFD=5
set -x
name=ali
echo "Hello, $name"
date +%Y > /dev/null
~~~

~~~text اتشغّل فعلًا (نفس الـ container)
$ bash tr.sh
Hello, ali
$ cat trace.log
+ name=ali
+ echo 'Hello, ali'
+ date +%Y
~~~

**ليه كده:** [[exec 5> trace.log]] بيفتح الملف على رقم 5 (file descriptor) للسكربت كله. [[BASH_XTRACEFD=5]] بيقول لـ bash «ابعت الـ trace على 5 بدل stderr». فالشاشة عليها [[Hello, ali]] بس، والـ trace كله في الملف. ولاحظ إن سطر [[exec]] نفسه والتعريف مش في الـ trace لأنهم قبل [[set -x]].

**الغلطة الشائعة:** تعمل [[bash -x script.sh 2> trace.log]]: كده رسايل الغلط الحقيقية بتاعة السكربت راحت هي كمان في نفس الملف وسط الـ trace، والشاشة مبقتش بتوريك لو حاجة فشلت.` },
          ],
          flag: "script",
          mac: ["both", "شغال في bash 3.2 بتاع الماك زي ما هو."],
          deep: {
            why: R`السكربت بيطبع «done» بس الملف ماتعملش، أو [[rm]] مسح حاجة غير اللي انت متخيلها. القراية بعينك مش هتوريك قيمة المتغير ساعة التنفيذ، ولا الشرط دخل أنهي فرع. التتبّع (trace) بيوريك ده سطر سطر.`,
            how: R`مع [[set -x]]، bash بيطبع كل أمر بعد ما فك المتغيرات والـ wildcards، يعني بالظبط اللي اتنفذ. فلو [[rm -rf "$DIR/"]] اتطبعت [[+ rm -rf /]] تعرف إن DIR فاضي.

[[PS4]] بيتحسب من جديد قبل كل سطر بيتطبع، عشان كده بيتكتب بين single quotes: لو كتبته بـ double، [[$LINENO]] هيتفك مرة واحدة ساعة التعريف ويفضل نفس الرقم. وتقدر تزوّد اسم الملف: [[PS4='+ $__{BASH_SOURCE}:$__{LINENO}: ']]، مفيد لما السكربت بيعمل source لملف تاني.

والـ pipe كل أمر فيه بيتطبع لوحده، وترتيبهم ممكن يختلف لأنهم بيشتغلوا في نفس الوقت.

و [[bash -n]] بيفحص الكتابة بس: مش هيمسك اسم متغير غلط ولا أمر مش موجود. لده shellcheck (الدرس اللي فات).`,
            when: "أي سكربت بيتصرف غريب. وفي CI لما سكربت بيفشل ومش عارف فين: شغّله بـ [[bash -x]] مرة. و [[bash -n]] قبل ما ترفع أي سكربت على السيرفر.",
            mistakes: R`تنسى [[set -x]] في السكربت وترفعه، فاللوجات تتملي وممكن باسورد يتطبع فيها. وتعمل [[sh -x]] بدل [[bash -x]]، فالسكربت يتشغّل بشيل تاني ويطلّع errors مالهاش علاقة بمشكلتك. وتفتكر إن [[bash -n]] من غير errors معناه السكربت سليم: ده بيقول إن الكتابة مقبولة بس.`
          },
          teach: R`## الفكرة

المثال سكربت صغير بيشغّل الطباعة (trace) في النص بس، ويخلي كل سطر مطبوع معاه رقمه في الملف. اتجرب في container أوبونتو 24.04 (bash 5.2).

---

## ١. [[PS4='+ line $LINENO: ']]

[[PS4]] متغير خاص: bash بيطبع قيمته قبل كل سطر في الـ trace، والافتراضي [[+ ]]. و [[$LINENO]] متغير جاهز فيه رقم السطر اللي بيتنفذ دلوقتي.

الـ single quotes هنا هي المهمة: بتخلي [[$LINENO]] يتحفظ في PS4 كنص، فيتحسب من جديد قبل كل سطر بيتطبع. جرّبنا بـ double quotes في سكربت PS4 فيه في السطر 2:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali)
$ cat dq.sh; bash dq.sh
#!/usr/bin/env bash
PS4="+ line $LINENO: "
set -x
a=1
b=2
+ line 2: a=1
+ line 2: b=2
~~~

الرقم اتفك مرة واحدة ساعة التعريف (2) وفضل ثابت.

---

## ٢. [[NAME="world"]]

متغير عادي. الطباعة لسه مقفولة، فمش هيظهر في الـ trace.

---

## ٣. [[set -x]]

[[set]] بيغيّر إعدادات الشيل وهو شغال، و [[-x]] هو نفس [[bash -x]]: من هنا ورايح اطبع كل أمر قبل تنفيذه.

---

## ٤. [[GREETING="Hello $NAME"]] و الـ pipe

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ trace.sh هو المثال)
$ bash trace.sh
+ line 5: GREETING='Hello world'
+ line 6: echo 'Hello world'
+ line 6: tr a-z A-Z
HELLO WORLD
+ line 7: set +x
done
~~~

- السطر 5 اتطبع بعد ما [[$NAME]] اتبدلت بـ world: ده اللي اتحفظ فعلًا.
- السطر 6 فيه pipe: كل أمر فيه اتطبع لوحده بنفس الرقم. وترتيب الاتنين ممكن يتعكس، لأنهم بيشتغلوا في نفس الوقت.
- [[tr a-z A-Z]] (translate) بيحوّل كل حرف من a لـ z للحرف المقابل من A لـ Z، فطلع [[HELLO WORLD]]: ده الناتج الحقيقي، من غير [[+]].

---

## ٥. [[set +x]] و [[echo "done"]]

[[+x]] بتقفل اللي [[-x]] فتحته. والسطر نفسه بيتطبع ([[+ line 7: set +x]]) لأن الطباعة كانت لسه شغالة لحظة ما اتقري. وبعده [[done]] بتتطبع عادي.

---

## stdout و stderr

الـ trace بيطلع على stderr. لما شغّلنا [[bash trace.sh 2>/dev/null]] ([[2>]] وجّه stderr، و [[/dev/null]] ملف بيبلع أي حاجة):

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali)
$ bash trace.sh 2>/dev/null
HELLO WORLD
done
~~~

سطور [[+]] كلها اختفت والناتج الحقيقي فضل. فلو الـ trace مش ظاهر، دوّر على [[2>/dev/null]].

---

## [[bash -x trace.sh]]

بيشغّل الـ trace من أول سطر، فبيظهر كمان اللي قبل [[set -x]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali)
$ bash -x trace.sh 2>&1 | head -3
+ PS4='+ line $LINENO: '
+ line 3: NAME=world
+ line 4: set -x
~~~

أول سطر بـ [[+]] بس، لأن PS4 لسه كان القيمة الافتراضية.

---

## الخلاصة

| الكتابة | بتعمل إيه |
|---|---|
| [[bash -x script.sh]] | trace للسكربت كله |
| [[set -x]] / [[set +x]] | trace لحتة معينة بس |
| [[PS4='+ line $LINENO: ']] | رقم السطر قبل كل سطر (single quotes) |
| [[bash -n script.sh]] | فحص الكتابة من غير تشغيل |

والماك نفس الكلام في bash 3.2.`,
          lines: [
            R`[[PS4]] الكلام اللي bash بيكتبه قبل كل سطر في التتبّع (الافتراضي [[+]] بس)، و [[$LINENO]] رقم السطر في الملف. الـ single quotes مهمة: بتأجّل حساب [[$LINENO]] لحد لحظة الطباعة، ولو كانت double كان الرقم هيتحسب دلوقتي ويفضل 2 في كل السطور.`,
            R`متغير عادي قبل [[set -x]]، فالتتبّع لسه مقفول ومش هيظهر في الناتج. ده الفرق عن [[bash -x]]: هنا بتختار انت الجزء اللي يتتبّع.`,
            R`[[set -x]] بيشغّل التتبّع من السطر ده لحد [[set +x]]: كل أمر هيتطبع بقيمه قبل ما يتنفذ. مفيد لما السكربت طويل والمشكلة في حتة واحدة، فمتغرقش في سطور كتير.`,
            R`هيطبع [[+ line 5: GREETING='Hello world']]: رقم السطر من [[PS4]]، والقيمة بعد ما [[$NAME]] اتحطت مكانها. الـ single quotes اللي في الناتج bash بيحطها عشان يوريك فين القيمة بتبدأ وتخلص.`,
            R`كل ناحية في الـ pipe بتتطبع في سطر لوحدها ([[echo 'Hello world']] و [[tr a-z A-Z]])، وممكن ترتيبهم يتبدّل لأنهم بيشتغلوا مع بعض. [[tr a-z A-Z]] بيحوّل الحروف السمول لكابيتال، فالناتج [[HELLO WORLD]]. والتتبّع بيروح على stderr، فمبيدخلش في الـ pipe ومبيبوّظش الناتج.`,
            R`[[set +x]] بيقفل التتبّع. السطر ده نفسه بيتطبع ([[+ line 7: set +x]]) لأن التتبّع كان لسه شغال لحظة ما اتنفذ.`,
            R`بيطبع [[done]] عادي من غير سطر [[+]] قبله، دليل إن التتبّع اتقفل.`
          ],
          sol: R`التشغيل العادي بيطبع (لأن [[set -x]] جوه الملف): [[+ line 5: GREETING='Hello world']]، وبعدين [[+ line 6: tr a-z A-Z]] و [[+ line 6: echo 'Hello world']] (ممكن ييجوا بالعكس)، وبعدين [[HELLO WORLD]]، و [[+ line 7: set +x]]، وفي الآخر [[done]] من غير [[+]]. و [[bash -x]] بيزوّد السطور اللي قبل [[set -x]] كمان: [[+ PS4='+ line $LINENO: ']] و [[+ line 3: NAME=world]] و [[+ line 4: set -x]].

و [[bash -n]] على سكربت ناقصه [[fi]] بيطبع [[syntax error: unexpected end of file]] والـ exit code 2، من غير ما ينفّذ أي سطر. ولو سطور الـ trace مظهرتش، اتأكد إنك مش موجّه stderr لـ [[/dev/null]]؛ الطباعة دي على stderr مش stdout.`,
          ref: [
            { t: R`bash(1): set -x و PS4 و BASH_XTRACEFD`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
          ],
          pre: [
            "bash/أول سكربت",
            "bash/2>&1",
          ],
        }
      ]
    }
]);
