// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "أوامر قوية للجهاز",
      l: 2,
      n: "تطفي أو تعمل ريستارت بميعاد، وتشغّل أمر مرة واحدة بعدين، وتتابع حاجة لحد ما تتغير، وتخلي الجهاز ينبّهك لما شغلانة طويلة تخلص",
      projects: [
        { lvl: 'صغير', t: R`مؤقّت`, what: R`فانكشن [[timer MIN "رسالة"]]: [[sleep]] بالدقايق، وبعدين [[notify-send]] و [[spd-say]] و [[printf '\a']]. ولو اتنادت من غير رقم صحيح تطبع طريقة الاستخدام. من درس «notify-send و spd-say».`, done: R`[[timer 1 test]] بعد دقيقة بيطلّع إشعار وصوت. [[timer abc]] بيطبع [[usage: timer MIN MSG]] ويخرج 1 من غير ما يستنى.`, sol: R`**هتشوف إيه:** [[timer abc]] بيرجع على طول بطريقة الاستخدام وكود 1، و [[timer 1 test]] بيقولك هينبّهك امتى، وبعد دقيقة بالظبط إشعار وجملة وصوت bell وسطر في الترمنال.

~~~bash timer.sh (حطه في ~/.bashrc أو source)
# timer MIN "رسالة": استنى MIN دقيقة وبعدين نبّهني
timer() {
  local min="$1"; shift
  if [[ ! "$min" =~ ^[0-9]+$ ]] || (( min == 0 )); then
    echo "usage: timer MIN MSG" >&2
    return 1
  fi
  local msg="$__{*:-الوقت خلص}"
  echo "هنبّهك الساعة $(date -d "+$min minutes" +%H:%M): $msg"
  sleep "$(( min * 60 ))"
  notify-send -u critical "⏰ timer" "$msg" 2>/dev/null
  spd-say "$msg" 2>/dev/null
  printf '\a'
  echo "⏰ $msg"
}
~~~

~~~text الناتج (اتجرّب في container من غير شاشة: الإشعار والصوت فشلوا بهدوء وفضل السطر)
$ source timer.sh
$ time timer abc; echo "rc=$?"
usage: timer MIN MSG

real	0m0.000s
rc=1
$ timer 0 x; echo "rc=$?"
usage: timer MIN MSG
rc=1
$ time timer 1 test
هنبّهك الساعة 10:47: test
⏰ test

real	1m0.005s
$ shellcheck -s bash timer.sh && echo shellcheck-clean
shellcheck-clean
~~~

**كل حتة:** [[shift]] بيشيل الرقم فـ [[$*]] بقى الرسالة كلها حتى لو فيها مسافات. الـ regex [[^[0-9]+$]] بيرفض [[abc]] و [[1.5]] و [[-3]]، و [[min == 0]] بيرفض الصفر. [[return]] مش [[exit]] لأنها فانكشن في الشيل بتاعك ([[exit]] كان هيقفل الترمنال). [[date -d "+1 minutes"]] بيحسب وقت التنبيه. كل أداة تنبيه عليها [[2>/dev/null]]: اللي متاح يشتغل واللي مش موجود ميطلّعش غلط.

**الغلطة الشائعة:** تشغّل [[timer 25 "استراحة"]] وتقفل الترمنال: الـ sleep بيموت معاه. لو عايزه يكمّل: [[timer 25 x &]] و [[disown]]، أو استخدم [[at]].` },
        { lvl: 'صغير', t: R`لوحة السيرفر في الترمنال`, what: R`[[dash.sh]] فيه [[uptime]] و [[free -h]] و [[df -h /]] وآخر ٥ سطور من [[ss -tln]]، وبيتشغّل بـ [[watch -n 2 -d ./dash.sh]]. من درس «watch».`, done: R`الشاشة بتتحدّث كل ثانيتين والأرقام اللي بتتغير عليها تظليل، وأي أقسام فاضية (أمر مش موجود) بتطبع «مش متاح» بدل ما الشاشة تتكسر.`, sol: R`**هتشوف إيه:** ٤ أقسام بعناوين، بتتحدّث كل ثانيتين والأرقام اللي اتغيرت (الوقت، الـ load) متظللة. وقسم أمره مش موجود بيكتب «مش متاح» والباقي بيكمّل.

~~~bash dash.sh
#!/usr/bin/env bash
# dash.sh: لوحة صغيرة للسيرفر؛ شغّلها بـ: watch -n 2 -d ./dash.sh
part() {                       # part "العنوان" أمر...
  echo "== $1"; shift
  if command -v "$1" >/dev/null 2>&1; then
    "$@" 2>&1
  else
    echo "مش متاح ($1 مش موجود)"
  fi
  echo
}
part "uptime"      uptime
part "الذاكرة"     free -h
part "الديسك"      df -h /
part "البورتات"    bash -c 'ss -tln | tail -5'
~~~

~~~text الناتج (اتجرّب: ./dash.sh لوحده)
== uptime
 10:47:56 up  1:22,  0 user,  load average: 0.04, 0.02, 0.00

== الذاكرة
               total        used        free      shared  buff/cache   available
Mem:            15Gi       1.0Gi        14Gi       3.8Mi       553Mi        14Gi
Swap:          4.0Gi          0B       4.0Gi

== الديسك
Filesystem      Size  Used Avail Use% Mounted on
overlay        1007G  8.7G  948G   1% /

== البورتات
State  Recv-Q Send-Q Local Address:Port Peer Address:PortProcess
LISTEN 0      5            0.0.0.0:8080      0.0.0.0:*
LISTEN 0      5            0.0.0.0:8090      0.0.0.0:*
~~~

~~~text قسم أمره مش متسطب (part "حرارة" sensors)
== حرارة
مش متاح (sensors مش موجود)
~~~

~~~text مع watch (اتسجّل بـ script لمدة ٥ ثواني)
$ watch -n 2 -d ./dash.sh      # أول سطر: Every 2.0s: ./dash.sh   ... وفيه 3 تظليلات اتسجلت
~~~

**كل حتة:** [[part]] بتاخد العنوان وبعده الأمر كـ arguments منفصلة، و [[command -v "$1"]] بيتأكد إن البرنامج موجود قبل ما يشغّله، فلو مش موجود القسم بيكتب «مش متاح» بدل [[command not found]] في نص الشاشة. [[2>&1]] عشان أخطاء الأمر تظهر جوه watch (watch بيعرض الـ stdout بس). [[bash -c '...']] للبورتات لأن فيها pipe، والـ pipe مينفعش يتبعت كـ arguments. و [[watch -d]] بيظلل الحروف اللي اتغيرت بين لفتين.

**الغلطة الشائعة:** تشغّل [[watch -n 2 dash.sh]] من غير [[./]]: watch بيشغّل الأمر بـ [[sh -c]]، والفولدر الحالي مش في PATH، فهيطلع [[not found]].` },
        { lvl: 'متوسط', t: R`فاحص الكود وانت بتكتب`, what: R`[[inotifywait -m -r -e close_write]] على [[src/]] (من غير [[node_modules]] و [[.git]])، ولكل ملف [[.js]] [[node --check]] ولكل [[.sh]] [[bash -n]]، والنتيجة إشعار بـ [[ding]]. من دروس «inotifywait» و «notify-send و spd-say».`, done: R`حفظ ملف فيه غلطة بيطلّع إشعار فيه اسم الملف وكود غير صفر في خلال ثانية ([[bash -n]] بيرجّع 2 و [[node --check]] بيرجّع 1). حفظ ملف سليم بيطلّع [[exit 0]]. وحفظ ملف جوه [[node_modules]] مبيعملش حاجة.`, sol: R`**هتشوف إيه:** سطر «براقب src» وبعدين مع كل حفظ لملف [[.sh]] أو [[.js]] تنبيه فيه اسمه والكود: السليم 0، اللي فيه غلطة 2 (bash) أو 1 (node) والغلط نفسه تحته. ملفات [[node_modules]] و [[.txt]] مبيحصلهاش حاجة.

~~~bash check-watch.sh
#!/usr/bin/env bash
# check-watch.sh [DIR]: كل ما ملف .js أو .sh يتحفظ جوه DIR (افتراضي src) افحصه
dir="$__{1:-src}"
[[ -d "$dir" ]] || { echo "مفيش فولدر: $dir" >&2; exit 1; }
# shellcheck source=/dev/null
source ~/.ding.sh                     # فيها فانكشن ding من درس notify-send

check() {                             # check FILE: بترجّع كود الفحص
  case "$1" in
    *.js) if command -v node >/dev/null; then node --check "$1"
          else echo "node مش متسطب، هتخطّى $1" >&2; return 0; fi ;;
    *.sh) bash -n "$1" ;;
    *)    return 0 ;;
  esac
}

echo "براقب $dir ... (Ctrl+C للخروج)"
inotifywait -q -m -r -e close_write,moved_to \
    --exclude '/(node_modules|\.git)/' --format '%w%f' "$dir" |
while read -r f; do
  case "$f" in *.js|*.sh) ;; *) continue ;; esac
  check "$f" 2>&1 | sed 's/^/  /'
  rc=$__{PIPESTATUS[0]}
  (exit "$rc"); ding "$__{f##*/}"        # مش $(basename): الـ $( ) كانت هتمسح $?
done
~~~

~~~text الناتج (اتجرّب: حفظت good.sh، lib/bad.sh ناقصه fi، node_modules/pkg/x.sh، notes.txt، app.js)
$ cat watch.log
براقب src ... (Ctrl+C للخروج)
[ding] good.sh: exit 0
  src/lib/bad.sh: line 3: syntax error: unexpected end of file
[ding] bad.sh: exit 2
  node مش متسطب، هتخطّى src/app.js
[ding] app.js: exit 0
$ ./check-watch.sh nosuch; echo "rc=$?"
مفيش فولدر: nosuch
rc=1
~~~

~~~text node --check لوحده (اتجرّب في node:22-alpine)
$ echo "let a = ;" > a.js; node --check a.js; echo "rc=$?"
/a.js:1
let a = ;
        ^

SyntaxError: Unexpected token ';'
rc=1
~~~

**كل حتة:** [[-r]] بيراقب الفولدرات اللي جوه كمان، و [[--exclude]] regex على المسار الكامل فـ [[/(node_modules|\.git)/]] بيشيلهم من البداية (inotify مبيحطش watch جواهم أصلًا، وده مهم لأن node_modules فيه آلاف الفولدرات). [[%w%f]] = الفولدر + الاسم = مسار كامل. [[bash -n]] و [[node --check]] بيقروا الملف ويتأكدوا من الصيغة من غير ما يشغّلوه. [[sed 's/^/  /']] بيزق الغلط لجوه عشان يبان تحت اسم الملف، بس كده الـ [[$?]] بقى بتاع sed، فـ [[$__{PIPESTATUS[0]}]] بيجيب كود [[check]]. و [[(exit "$rc")]] بيرجّع الكود ده لـ [[$?]] عشان ding تقراه.

**الغلطة اللي ظهرت في التجربة:** أول نسخة كانت [[ding "$(basename "$f")"]]، والملف الغلط طلع [[exit 0]]. بـ [[bash -x]] بان إن [[rc=2]] صح، بس جوه ding [[local rc=0]]: الـ [[$( )]] اتنفذت قبل ding ومسحت الكود. [[$__{f##*/}]] بيعمل نفس شغل basename من غير ما يشغّل أمر.

**الغلطة الشائعة:** تراقب [[modify]]: محرر واحد بيعمل كذا MODIFY في الحفظة الواحدة، فالفحص يجري ٣ مرات وأحيانًا على ملف نصه مكتوب.` },
        { lvl: 'متوسط', t: R`[[later]]: شغّل ده بعدين`, what: R`[[later.sh "TIME" command...]] بيجدول الأمر بـ [[at]] ويحوّل ناتجه وأخطاءه لـ [[~/logs/at.log]] بسطر فيه الوقت قبل كل تشغيل. و [[later.sh list]] بيطبع كل جوب من [[atq]] وجنبه الأمر بتاعه (من [[at -c]]). و [[later.sh cancel N]]. من درسي «at» و «shutdown».`, done: R`[[later.sh "now + 1 minute" df -h /]] وبعدين [[later.sh list]] بيطلّع الرقم وجنبه [[df -h /]]. بعد دقيقة [[~/logs/at.log]] فيه الوقت وناتج df. و [[cancel]] برقم مش موجود بيطبع غلط ويخرج 1.`, sol: R`**هتشوف إيه:** [[later.sh "TIME" cmd]] بيرد بـ [[job N at ...]]، و [[list]] بيطلّع كل جوب وجنبه أمرك (مش السكربت الطويل بتاع at)، و [[cancel]] برقم غلط بيقول وبيخرج 1، وبعد الميعاد [[~/logs/at.log]] فيه سطر [[---]] بالوقت والأمر وتحته الناتج.

~~~bash later.sh
#!/usr/bin/env bash
# later.sh "TIME" command...   جدول أمر بـ at وناتجه يروح ~/logs/at.log
# later.sh list                 الجوبز المستنية والأمر بتاع كل واحدة
# later.sh cancel N             الغي جوب
set -uo pipefail
log=~/logs/at.log

shq() {                 # تنصيص يفهمه /bin/sh (اللي at بيشغّل بيه): كل ' بتبقى '\''
  local out="" a
  for a in "$@"; do out+="'$__{a//\'/\'\\\'\'}' "; done
  printf '%s' "$__{out% }"
}
mkdir -p ~/logs

case "$__{1:-}" in
  ""|-h|--help)
    echo "usage: later.sh \"TIME\" command... | list | cancel N" >&2; exit 1 ;;
  list)
    atq | sort -n | while read -r n rest; do
      cmd=$(at -c "$n" | grep -F '# later:' | head -1 | cut -d' ' -f3-)
      printf '%-4s %s   %s\n' "$n" "$rest" "$__{cmd:-?}"
    done
    exit 0 ;;
  cancel)
    n="$__{2:?usage: later.sh cancel N}"
    if atq | cut -f1 | grep -qx -- "$n"; then
      atrm "$n" && echo "اتلغى $n"
    else
      echo "مفيش جوب رقم $n" >&2; exit 1
    fi ;;
  *)
    when="$1"; shift
    (( $# )) || { echo "ناقص الأمر بعد الوقت" >&2; exit 1; }
    cmd=$(shq "$@")                   # كل كلمة متنصّصة عشان المسافات والـ ' تفضل زي ما هي
    out=$({
      echo "# later: $*"
      echo "{ echo \"--- \$(date '+%F %T')\" $(shq "$*"); $cmd; } >> $(shq "$log") 2>&1"
    } | at "$when" 2>&1)
    if grep -q '^job ' <<<"$out"; then
      grep -o 'job [0-9]*.*' <<<"$out"
    else
      echo "at رفض الميعاد: $out" >&2; exit 1
    fi ;;
esac
~~~

~~~text الناتج (اتجرّب، من غير LANG زي السيرفرات)
$ ./later.sh "now + 1 minute" echo "it's  done، خلاص"
job 11 at Wed Dec 23 11:03:00 2026
$ ./later.sh "now + 1 minute" df -h /
job 12 at Wed Dec 23 11:03:00 2026
$ ./later.sh list
11   Wed Dec 23 11:03:00 2026 a ali   echo it's  done، خلاص
12   Wed Dec 23 11:03:00 2026 a ali   df -h /
$ at -c 11 | tail -3
# later: echo it's  done، خلاص
{ echo "--- $(date '+%F %T')" 'echo it'\''s  done، خلاص'; 'echo' 'it'\''s  done، خلاص'; } >> '/home/ali/logs/at.log' 2>&1

$ ./later.sh cancel 999; echo "rc=$?"
مفيش جوب رقم 999
rc=1
$ ./later.sh "bad time" ls; echo "rc=$?"
at رفض الميعاد: syntax error. Last token seen: b
Garbled time
rc=1
$ ./later.sh "now + 1 minute"; echo "rc=$?"
ناقص الأمر بعد الوقت
rc=1
$ cat ~/logs/at.log          # بعد الدقيقة
--- 2026-12-23 11:03:00 echo it's  done، خلاص
it's  done، خلاص
--- 2026-12-23 11:03:00 df -h /
Filesystem      Size  Used Avail Use% Mounted on
overlay        1007G  8.7G  948G   1% /
~~~

**كل حتة:** [[case]] على أول كلمة: [[list]] و [[cancel]] أوامر، وأي حاجة تانية ميعاد. سطر [[# later: ...]] تعليق بيتحط في أول الجوب، فـ sh بيتجاهله وقت التنفيذ، و [[list]] بيلاقيه بـ [[grep -F]] في [[at -c]] بدل ما يحاول يفهم السكربت كله. [[shq]] بيحط كل كلمة بين [[' ']] (نفس فكرة remind)، فالمسافتين في «two  spaces» والـ [[']] والعربي وصلوا زي ما هم. [[\$(date ...)]] متهرّبة عشان تتفك وقت التشغيل. و [[cancel]] بيتأكد من [[atq]] الأول لأن [[atrm]] برقم مش موجود بيطبع رسالة بس.

**الغلطة اللي ظهرت في التجربة:** أول نسخة كانت [[... | at "$when" 2>&1 | grep -o 'job ...']]، والميعاد الغلط خرج 1 **من غير أي رسالة**: الـ grep بلع غلط at. دلوقتي الناتج بيتحفظ في [[out]] وبيتطبع لو مفيهوش [[job]]. ونسخة تانية كانت بـ [[printf %q]] ووقعت في نفس فخ [[$'...']] اللي في درس at.

**الغلطة الشائعة:** جوبين في نفس الدقيقة بيكتبوا في نفس اللوج في نفس الوقت، فالسطور بتتلخبط (في تشغيلة من التجارب سطري [[---]] بتوع الجوبين جم ورا بعض والنواتج الاتنين بعدهم). لو ده مهم، خلّي كل جوب يكتب في ملف باسم رقمه، أو استخدم [[flock]].` },
        { lvl: 'كبير', t: R`منظّم فولدر Downloads`, what: R`[[organize.sh]] بـ [[set -euo pipefail]]: بيراقب [[~/Downloads]] بـ [[inotifywait -m -e close_write,moved_to]]، ويرتّب كل ملف حسب امتداده (صور، فيديو، PDF، أرشيف، تاني)، ويسيب [[.part]] و [[.crdownload]] لحد ما يكمّلوا، ولو الاسم موجود يزود رقم بدل ما يكتب فوقه. فيه [[--dry-run]] (يطبع من غير ما ينقل)، و [[--once]] (يرتّب الموجود ويخرج)، ولوج بالوقت لكل نقل، وبيتشغّل في الخلفية بـ [[nohup]] أو user service. من دروس «inotifywait» و «notify-send و spd-say» ودروس الوحدات اللي فاتت.`, done: R`[[a.pdf]] مرتين: بيبقوا [[PDF/a.pdf]] و [[PDF/a-1.pdf]] ومفيش حاجة اتكتب فوق حاجة. [[x.part]] بيفضل مكانه لحد ما تغيّر اسمه لـ [[x.zip]] فيتنقل. [[--once]] مرتين ورا بعض: التانية بتطبع «مفيش جديد». [[--dry-run]] مبيغيّرش [[ls]]. واللوج فيه سطر لكل نقل بالوقت ومنين لفين.`, ext: R`زوّد قواعد من ملف config (امتداد ← فولدر)، أو إشعار بملخص كل ساعة، أو مسح الملفات اللي في «تاني» بعد ٣٠ يوم بـ [[find -mtime +30]] مع [[--dry-run]] الأول.`, sol: R`**هتشوف إيه:** [[--dry-run]] بيطبع كل نقلة ومبيغيّرش حاجة. [[--once]] بيرتّب ويخرج، ومرة تانية «مفيش جديد». نفس الاسم بيبقى [[a-1.pdf]] و [[a-2.pdf]]. [[x.part]] بيفضل مكانه، ولما يتعمله rename لـ [[.zip]] بيتنقل في ساعتها. وكل نقلة في [[.organize.log]] بالوقت.

~~~bash organize.sh
#!/usr/bin/env bash
# organize.sh [--once] [--dry-run] [DIR]
#   من غير --once: بيرتّب الموجود وبعدين بيراقب DIR ويرتّب كل ملف جديد
#   --once: يرتّب الموجود ويخرج     --dry-run: يطبع اللي هيعمله من غير ما ينقل (ويخرج)
set -euo pipefail

once=0 dry=0
while (( $# )); do
  case "$1" in
    --once)    once=1 ;;
    --dry-run) dry=1 ;;
    -h|--help) echo "usage: organize.sh [--once] [--dry-run] [DIR]"; exit 0 ;;
    -*)        echo "خيار مش معروف: $1" >&2; exit 2 ;;
    *)         break ;;
  esac
  shift
done
dir="$__{1:-$HOME/Downloads}"
[[ -d "$dir" ]] || { echo "مفيش فولدر: $dir" >&2; exit 1; }
log="$dir/.organize.log"

folder_for() {                         # folder_for NAME: الفولدر حسب الامتداد
  local ext="$__{1##*.}"
  [[ "$1" == *.* ]] || ext=""
  case "$__{ext,,}" in                   # ,, = حروف صغيرة: JPG زي jpg
    jpg|jpeg|png|gif|webp|svg) echo "صور" ;;
    mp4|mkv|webm|mov|avi)      echo "فيديو" ;;
    pdf)                       echo "PDF" ;;
    zip|tar|gz|tgz|xz|7z|rar)  echo "أرشيف" ;;
    *)                         echo "تاني" ;;
  esac
}

free_name() {                          # free_name DEST_DIR NAME: اسم مش موجود
  local d="$1" name="$2" base ext n=1
  [[ -e "$d/$name" ]] || { echo "$name"; return; }
  if [[ "$name" == ?*.* ]]; then base="$__{name%.*}" ext=".$__{name##*.}"
  else base="$name" ext=""; fi
  while [[ -e "$d/$base-$n$ext" ]]; do (( n++ )); done
  echo "$base-$n$ext"
}

move_one() {                           # move_one NAME: بيرجع 0 لو نقل، 1 لو اتخطّى
  local name="$1" src="$dir/$1" sub dest
  [[ -f "$src" ]] || return 1          # اتمسح أو اتنقل قبل ما نوصله، أو فولدر
  case "$name" in
    .*|*.part|*.crdownload|*.tmp) return 1 ;;   # مخفي أو لسه بيتحمّل
  esac
  sub=$(folder_for "$name")
  dest=$(free_name "$dir/$sub" "$name")
  if (( dry )); then
    echo "[dry-run] $name -> $sub/$dest"
    return 0
  fi
  mkdir -p "$dir/$sub"
  mv -n -- "$src" "$dir/$sub/$dest"
  echo "$(date '+%F %T') $name -> $sub/$dest" | tee -a "$log"
}

sort_existing() {
  local f moved=0
  for f in "$dir"/*; do
    [[ -f "$f" ]] || continue
    if move_one "$__{f##*/}"; then (( ++moved )); fi
  done
  (( moved )) || echo "مفيش جديد"
}

sort_existing
(( once || dry )) && exit 0          # dry-run مالوش معنى في المراقبة: بيرتّب مرة ويخرج

command -v inotifywait >/dev/null || { echo "محتاج inotify-tools" >&2; exit 1; }
echo "براقب $dir ... (Ctrl+C للخروج)"
exec 3< <(inotifywait -q -m -e close_write,moved_to --format '%f' "$dir")
watcher=$!
trap 'kill "$watcher" 2>/dev/null' EXIT
while read -r name <&3; do
  move_one "$name" || true
done
~~~

~~~text الناتج (اتجرّب على فولدر dl فيه: a.pdf photo.JPG movie.mkv notes x.part "my file.zip" .hidden)
$ shellcheck organize.sh && echo shellcheck-clean
shellcheck-clean
$ ./organize.sh --dry-run dl
[dry-run] a.pdf -> PDF/a.pdf
[dry-run] movie.mkv -> فيديو/movie.mkv
[dry-run] my file.zip -> أرشيف/my file.zip
[dry-run] notes -> تاني/notes
[dry-run] photo.JPG -> صور/photo.JPG
$ ls -A dl
.hidden  a.pdf  movie.mkv  my file.zip  notes  photo.JPG  x.part
$ ./organize.sh --once dl
2026-12-23 10:55:13 a.pdf -> PDF/a.pdf
2026-12-23 10:55:13 movie.mkv -> فيديو/movie.mkv
2026-12-23 10:55:13 my file.zip -> أرشيف/my file.zip
2026-12-23 10:55:13 notes -> تاني/notes
2026-12-23 10:55:13 photo.JPG -> صور/photo.JPG
$ ./organize.sh --once dl
مفيش جديد
$ touch dl/a.pdf; ./organize.sh --once dl
2026-12-23 10:55:13 a.pdf -> PDF/a-1.pdf
~~~

~~~text وضع المراقبة (اتجرّب: ./organize.sh dl في الخلفية)
$ echo data > dl/a.pdf
$ echo part > dl/big.part; ls dl
PDF  big.part  x.part  أرشيف  تاني  صور  فيديو
$ mv dl/big.part dl/big.zip
$ printf 'x' > dl/song.mp4
$ cat run.log
مفيش جديد
براقب dl ... (Ctrl+C للخروج)
2026-12-23 10:55:14 a.pdf -> PDF/a-2.pdf
2026-12-23 10:55:15 big.zip -> أرشيف/big.zip
2026-12-23 10:55:15 song.mp4 -> فيديو/song.mp4
$ ls dl/PDF
a-1.pdf  a-2.pdf  a.pdf
$ kill -- -$W; pgrep -a inotifywait || echo "مفيش inotifywait فاضل"
مفيش inotifywait فاضل
$ ./organize.sh --bogus dl; echo "rc=$?"
خيار مش معروف: --bogus
rc=2
~~~

**كل حتة:**
- لوب الخيارات بـ [[while (( $# ))]] و [[shift]]: أي ترتيب ([[--once --dry-run dl]] أو العكس)، وأول حاجة مش خيار هي الفولدر.
- [[folder_for]]: [[$__{1##*.}]] الامتداد و [[$__{ext,,}]] حروف صغيرة، فـ [[photo.JPG]] راح «صور». ملف من غير نقطة ([[notes]]) امتداده فاضي فراح «تاني».
- [[free_name]] بيجرّب [[a-1.pdf]] و [[a-2.pdf]] لحد ما يلاقي اسم فاضي، و [[mv -n]] حماية تانية: لو حصل سباق ميكتبش فوق حاجة.
- [[move_one]] بيتخطّى المخفي (فاللوج نفسه [[.organize.log]] ميتنقلش) و [[.part]] و [[.crdownload]]. المتصفح لما يخلّص بيعمل rename، وده حدث [[moved_to]]، فالملف بيتنقل ساعتها.
- [[sort_existing]] بيعد النقلات، وصفر = «مفيش جديد».
- المراقبة بـ [[exec 3< <( )]] و [[trap]] زي درس inotifywait، عشان [[inotifywait]] ميفضلش شغال بعد ما السكربت يموت.

**الغلطات اللي ظهرت في التجربة:**
- أول نسخة [[--dry-run]] من غير [[--once]] دخلت وضع المراقبة وفضلت شغالة للأبد. دلوقتي [[dry-run]] بيرتّب مرة ويخرج.
- مع [[set -e]]، [[(( moved++ ))]] لما moved = 0 بترجّع 1 (قيمة التعبير قبل الزيادة = 0 = «false») والسكربت بيموت ساكت. اتجرّب: [[bash -ec 'm=0; (( m++ )); echo reached']] مطبعش حاجة وخرج 1، و [[(( ++m ))]] طبع [[reached 1]].

**تشغيله في الخلفية:** [[nohup ~/bin/organize.sh > /dev/null 2>&1 &]]، أو user service بـ [[ExecStart=%h/bin/organize.sh]] و [[systemctl --user enable --now organize]] (من وحدة systemctl).

**الغلطة الشائعة:** ترتّب على [[create]]: الملف بيتنقل وهو لسه بيتكتب، والبرنامج اللي بيكتبه يكمّل في مكان مالوش وجود أو يطلع غلط.` },
        { lvl: 'فكرة', t: R`الجهاز بيكلّمك`, what: R`سكربت واحد بيتابع كذا حاجة ويقولك لما حاجة تحصل: الديسك عدّى ٩٠٪، أو build طويل خلص، أو ملف وصل لفولدر، أو موقع وقع. كل حاجة بإشعار وجملة بـ [[spd-say]]، وبحد أدنى بين التنبيهات عشان ميزعجكش.`, done: R`كل حدث بيطلّع تنبيه واحد بس (مش كل ثانية)، وتقدر تقفل أو تفتح أي نوع تنبيه من غير ما تعدّل الكود.`, ext: R`ابعت التنبيهات لموبايلك (مثلًا [[curl]] لبوت تليجرام أو ntfy)، أو خلّيه يتشغّل مع الدخول كـ user service.`, sol: R`**هتشوف إيه:** سطر لكل حدث وقت ما يحصل: الديسك عدّى الحد، ملفات وصلت، الموقع وقع أو رجع. نفس الحدث مبيتكررش قبل فترة الـ cooldown، وتقفل أي نوع بسطر في ملف الإعدادات.

~~~bash alerts.sh
#!/usr/bin/env bash
# alerts.sh: بيتابع كذا حاجة وينبّهك مرة واحدة لكل حدث
#   الإعدادات في ~/.config/alerts.conf (سطر لكل نوع: disk=on / inbox=off / site=on)
set -uo pipefail
conf="$__{ALERTS_CONF:-$HOME/.config/alerts.conf}"
every="$__{ALERTS_EVERY:-30}"          # كل كام ثانية يفحص
cooldown="$__{ALERTS_COOLDOWN:-600}"   # أقل وقت بين تنبيهين من نفس النوع
disk_max="$__{DISK_MAX:-90}"
inbox="$__{INBOX:-$HOME/inbox}"
site="$__{SITE:-http://127.0.0.1:8000}"

declare -A last=()                   # آخر مرة نبّهنا فيها لكل نوع
declare -A state=()                  # آخر حالة شفناها (عشان ننبّه على التغيير بس)

enabled() {                          # enabled TYPE: مفتوح في الإعدادات؟ (الافتراضي on)
  local v
  v=$(grep -E "^$1=" "$conf" 2>/dev/null | tail -1 | cut -d= -f2)
  [[ "$__{v:-on}" == on ]]
}

say() {                              # say TYPE "رسالة": تنبيه واحد مع حد أدنى بين التنبيهات
  local type="$1" msg="$2" now=$SECONDS
  enabled "$type" || return 0
  if [[ -n "$__{last[$type]:-}" ]] && (( now - last[$type] < cooldown )); then
    return 0
  fi
  last[$type]=$now
  echo "$(date +%T) [$type] $msg"
  notify-send -u critical "$type" "$msg" 2>/dev/null || true
  spd-say "$msg" 2>/dev/null || true
}

check_disk() {
  local use
  use=$(df --output=pcent / | tail -1 | tr -dc '0-9')
  (( use >= disk_max )) && say disk "الديسك وصل $__{use}%"
}

check_inbox() {
  local n
  n=$(find "$inbox" -maxdepth 1 -type f 2>/dev/null | wc -l)
  if [[ -n "$__{state[inbox]:-}" ]] && (( n > state[inbox] )); then
    say inbox "وصل $(( n - state[inbox] )) ملف جديد في $inbox"
  fi
  state[inbox]=$n
}

check_site() {
  local now=down
  curl -sf -o /dev/null --max-time 3 "$site" && now=up
  if [[ -n "$__{state[site]:-}" && "$now" != "$__{state[site]}" ]]; then
    say site "الموقع بقى $now"
  fi
  state[site]=$now
}

while :; do
  check_disk; check_inbox; check_site
  sleep "$every"
done
~~~

~~~text الناتج (اتجرّب بأرقام صغيرة عشان كله يحصل في ١٠ ثواني: يفحص كل ثانية، cooldown ٤ ثواني، حد الديسك 1%)
$ ALERTS_CONF=$PWD/alerts.conf ALERTS_EVERY=1 ALERTS_COOLDOWN=4 DISK_MAX=1 ./alerts.sh &
# بعد ثانية ونص: touch ~/inbox/1.txt ~/inbox/2.txt
# بعدها: python3 -m http.server 8000 اشتغل، وبعد ٢ ثانية disk=off في alerts.conf، وبعد ٤ السيرفر اتقفل
10:55:36 [disk] الديسك وصل 1%
10:55:38 [inbox] وصل 2 ملف جديد في /home/ali/inbox
10:55:39 [site] الموقع بقى up
10:55:40 [disk] الديسك وصل 1%
10:55:45 [site] الموقع بقى down
~~~

**كل حتة:**
- [[declare -A]] = associative array (مفتاح نص): «last[disk]» وقت آخر تنبيه للديسك، «state[site]» آخر حالة للموقع.
- الديسك حالة مستمرة، فالـ cooldown هو اللي بيمنع التكرار: اتنبّه 36 وبعد ٤ ثواني 40، وبعدين سكت لما [[disk=off]] اتكتب في الملف (الملف بيتقري في كل تنبيه، فالتغيير بيشتغل من غير ريستارت).
- الـ inbox والموقع **أحداث**: بننبّه على التغيير بس (عدد زاد، up بقت down)، وأول لفة بتسجّل الحالة من غير تنبيه عشان التشغيل ميطلّعش إنذار كاذب.
- كل الإعدادات متغيرات بيئة ليها قيم افتراضية، فالتجربة بأرقام صغيرة من غير ما تعدّل الكود.

**التوسعة:** «build طويل خلص» ممكن يبقى نوع تاني بيراقب ملف علامة بيعمله الـ build في الآخر ([[make && touch ~/.build-done]]). وللموبايل: سطر [[curl -d "$msg" https://ntfy.sh/topic-name]] جوه [[say]].

**الغلطة الشائعة:** تنبّه في كل لفة على أي حالة سيئة من غير cooldown ومن غير «اتغيرت؟»: الديسك المليان هيطلّع إشعار كل ٣٠ ثانية طول الليل، فتقفل التنبيهات كلها وتفوّت الحاجة المهمة.` },
      ],
      items: [
        {
          cmd: "shutdown",
          title: "اطفي أو اعمل ريستارت بميعاد",
          desc: R`[[shutdown]] بيطفي الجهاز أو يعمل له ريستارت، دلوقتي أو في ميعاد تحدده، وبيبعت رسالة تحذير لكل اللي داخلين على الجهاز. محتاج [[sudo]]، وعلى سيرفر بعيد هيقطع الـ ssh بتاعك، ولو طفيته (مش ريستارت) مش هترجّعه غير من لوحة التحكم بتاعة الاستضافة.

الميعاد: [[now]] دلوقتي، و [[+30]] بعد ٣٠ دقيقة، و [[23:30]] الساعة ١١:٣٠ بالليل بتوقيت الجهاز (نظام ٢٤ ساعة). ومن غير ميعاد خالص بيعتبره [[+1]]، يعني بعد دقيقة. و [[-h]] بيطفي (الاسم جاي من halt، بس على أوبونتو بقت معناها power off)، و [[-r]] (reboot) ريستارت. وأي كلام بعد الميعاد هو الرسالة اللي هتتبعت للناس: [[sudo shutdown -r +10 "Restarting for kernel update"]].

ولما تجدول، بيطبع حاجة زي [[Shutdown scheduled for Fri 2026-10-02 23:30:00 EEST, use 'shutdown -c' to cancel.]]. و [[sudo shutdown -c]] بيلغيه، و [[shutdown --show]] بيقولك فيه حاجة متجدولة ولا لأ. وفي آخر ٥ دقايق قبل الميعاد النظام بيمنع أي login جديد.

و [[systemctl]] (درس systemctl) فيه أوامر بتتنفّذ على طول: [[systemctl poweroff]] يطفي، و [[systemctl reboot]] ريستارت، و [[systemctl suspend]] (sleep): الجهاز بيفضل شغال على الرام بأقل كهربا وبيصحى في ثواني بكل حاجة مفتوحة زي ما هي. و [[systemctl hibernate]] بيكتب الرام على الديسك ويطفي خالص، وده غالبًا مش شغال على أوبونتو من غير إعداد (محتاج swap قد الرام، وبيتقفل لو Secure Boot شغال). و [[sudo reboot]] و [[sudo poweroff]] اختصارات لنفس الحاجة.

وفي container أو WSL الكلام ده مبيطفيش جهازك الحقيقي. في container غالبًا الأمر مش موجود أصلًا، ولو موجود هيقولك [[System has not been booted with systemd as init system (PID 1). Can't operate.]]. وفي WSL اقفل من ويندوز: [[wsl --shutdown]] في PowerShell بيقفل كل التوزيعات والـ VM بتاعتها، و [[wsl -t Ubuntu]] (terminate) بيقفل توزيعة واحدة بالاسم اللي [[wsl -l -v]] بيطلّعه.`,
          example: R`# متجرّبش السطور دي على سيرفر عليه ناس شغالة
sudo shutdown -h 23:30
shutdown --show
sudo shutdown -c
sudo shutdown -r +10 "Restarting for kernel update, save your work"
sudo shutdown -h now
sudo systemctl reboot
systemctl suspend`,
          try: R`على جهازك (مش سيرفر): جدول إطفاء بعد ١٠ دقايق برسالة، واتأكد بـ [[shutdown --show]]، وبعدين الغيه واتأكد إنه اتلغى.`,
          ref: [
            { t: R`shutdown(8)`, url: "https://man7.org/linux/man-pages/man8/shutdown.8.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`على جهازك (مش سيرفر عليه ناس): جدول إطفاء بعد ٣٠ دقيقة برسالة ([[sudo shutdown -h +30 "test"]])، واتأكد بـ [[shutdown --show]]، والغيه بـ [[sudo shutdown -c]].`, done: R`[[shutdown --show]] بيطبع ميعاد بعد ٣٠ دقيقة من دلوقتي بالظبط. بعد [[-c]] نفس الأمر مبقاش بيطلّع ميعاد، والجهاز فضل شغال.`, sol: R`~~~bash
date +%T
sudo shutdown -h +30 "test"
shutdown --show
sudo shutdown -c
shutdown --show; echo $?
~~~

~~~text الناتج (container فيه systemd، اتجرّب)
10:39:54
Shutdown scheduled for Wed 2026-12-23 11:09:54 UTC, use 'shutdown -c' to cancel.
Shutdown scheduled for Wed 2026-12-23 11:09:54 UTC, use 'shutdown -c' to cancel.
No scheduled shutdown.
1
~~~

**ليه كده:** [[+30]] يعني بعد ٣٠ دقيقة من **اللحظة دي** (10:39:54 بقت 11:09:54 بالثانية)، و [[-h]] يعني halt/إطفاء. الرسالة بتتبعت لكل اللي فاتحين ترمنال على الجهاز. [[shutdown --show]] بيقرا الميعاد المتسجّل من غير ما يغيّر حاجة، ومبيحتاجش sudo. بعد [[-c]] بيقول [[No scheduled shutdown.]] ويخرج بـ 1، فتقدر تستخدمه في سكربت: [[shutdown --show >/dev/null 2>&1 && echo "فيه إطفاء متجدول"]].

**على Mac (من الدوكيومنتيشن):** [[sudo shutdown -h +30]] موجود، بس مفيش [[--show]]؛ الإلغاء بيبقى بـ [[sudo killall shutdown]].

**الغلطة الشائعة:** تجدول بالساعة ([[shutdown -h 23:30]]) على سيرفر ساعته UTC وانت في توقيت تاني: هيطفي في ميعاد غير اللي في دماغك. اتأكد بـ [[shutdown --show]] (بيكتب الـ timezone جنب الميعاد) أو استخدم [[+N]]. (على systemd اتجرّب: [[sudo shutdown -h 30]] من غير [[+]] اتفهم برضه «بعد ٣٠ دقيقة»؛ على أنظمة تانية الـ [[+]] لازم، من الدوكيومنتيشن، فاكتبها دايمًا.)` },
            { lvl: 'تطبيق', t: R`سكربت للسيرفر بيجدول ريستارت الساعة ٤ الفجر **بس لو** أوبونتو قال إنه محتاج، يعني لو الملف [[/var/run/reboot-required]] موجود (بيتعمل بعد تحديث الكيرنل أو مكتبات مهمة).`, done: R`على جهاز مفيهوش الملف السكربت بيطبع «مش محتاج ريستارت» ويخرج 0 من غير ما يجدول حاجة. ولو عملت الملف بإيدك للتجربة ([[sudo touch /var/run/reboot-required]]) [[shutdown --show]] بيطلّع ميعاد الساعة ٤:٠٠. وفي الآخر الغيه بـ [[shutdown -c]] وامسح الملف.`, sol: R`~~~bash reboot-if-needed.sh
#!/usr/bin/env bash
# reboot-if-needed.sh: يجدول ريستارت الساعة ٤ الفجر لو أوبونتو قال إنه محتاج
set -euo pipefail
flag=/var/run/reboot-required
if [ ! -f "$flag" ]; then
  echo "مش محتاج ريستارت"
  exit 0
fi
pkgs=$(tr '\n' ' ' 2>/dev/null < /var/run/reboot-required.pkgs || true)   # 2>/dev/null قبل < : الترتيب مهم
echo "محتاج ريستارت بسبب: $__{pkgs:-(مش مكتوب)}"
shutdown -r 04:00 "Scheduled reboot after updates"
~~~

~~~text الناتج (اتجرّب، والملفات اتعملت بإيدي للتجربة)
$ shellcheck reboot-if-needed.sh && echo shellcheck-clean
shellcheck-clean
$ sudo bash reboot-if-needed.sh; echo $?
مش محتاج ريستارت
0
$ sudo touch /var/run/reboot-required
$ printf "linux-image-6.8.0-51-generic\nlibc6\n" | sudo tee /var/run/reboot-required.pkgs >/dev/null
$ sudo bash reboot-if-needed.sh; echo $?
محتاج ريستارت بسبب: linux-image-6.8.0-51-generic libc6
Reboot scheduled for Thu 2026-12-24 04:00:00 UTC, use 'shutdown -c' to cancel.
0
$ shutdown --show
Reboot scheduled for Thu 2026-12-24 04:00:00 UTC, use 'shutdown -c' to cancel.
$ sudo shutdown -c
$ sudo rm /var/run/reboot-required /var/run/reboot-required.pkgs
$ sudo touch /var/run/reboot-required; bash reboot-if-needed.sh; echo $?
محتاج ريستارت بسبب: (مش مكتوب)
Failed to set wall message, ignoring: Access denied
Failed to schedule shutdown: Access denied
1
~~~

**ليه كده:** أوبونتو بيعمل [[/var/run/reboot-required]] بعد تحديث الكيرنل أو مكتبة زي libc، وجنبه [[reboot-required.pkgs]] فيه أسامي الباكدجات. [[04:00]] لو الساعة عدّتها النهارده بيتجدول بكرة (لاحظ Thu). [[set -e]] مع [[shutdown]] في الآخر بيخلّي كود السكربت هو كود الجدولة: من غير sudo طلع [[Access denied]] وخرج 1، فالـ cron أو اللي شغّله يعرف إنه فشل.

**الغلطة اللي ظهرت في التجربة:** أول نسخة كانت [[tr ... < file 2>/dev/null]]، ولما ملف الـ pkgs مكانش موجود طلع [[No such file or directory]] برغم الـ [[2>/dev/null]]. السبب: التحويلات بتتنفّذ من الشمال لليمين، فالـ [[<]] فشل قبل ما الـ stderr يتحوّل. الحل: [[2>/dev/null]] الأول. و [[|| true]] عشان [[set -e]] ميقفلش السكربت لما الملف مش موجود.

**الغلطة الشائعة:** تجدول [[shutdown -r now]] في cron على طول: لو التحديث نزل الساعة ١٢ الضهر السيرفر هيقع في عز الشغل. الميعاد الثابت بالليل + [[shutdown -c]] متاح لو حد محتاج يأجّل.` },
            { lvl: 'تحدي', t: R`«اطفي لما يخلص»: سكربت بياخد PID لشغلانة طويلة (تحميل أو باك أب)، يستنى بـ [[kill -0]] كل ١٠ ثواني لحد ما تخلص، وبعدين يجدول [[shutdown -h +5]] برسالة، عشان يبقى عندك ٥ دقايق تلغي لو غيّرت رأيك.`, done: R`جرّبه على [[sleep 30 &]]: طول ما الـ sleep شغال [[shutdown --show]] مفيهوش حاجة. بعد حوالي ٣٠ ثانية بيطلّع ميعاد بعد ٥ دقايق، و [[sudo shutdown -c]] بيلغيه. ورقم PID مش موجود بيطلّع رسالة غلط ويخرج 1 من غير ما يجدول.`, sol: R`~~~bash off-when-done.sh
#!/usr/bin/env bash
# off-when-done.sh PID: يستنى الشغلانة تخلص وبعدين يجدول إطفاء بعد ٥ دقايق
set -euo pipefail
pid="$__{1:?usage: off-when-done.sh PID}"
if ! kill -0 "$pid" 2>/dev/null; then
  echo "مفيش عملية بالرقم $pid" >&2
  exit 1
fi
while kill -0 "$pid" 2>/dev/null; do
  sleep 10
done
shutdown -h +5 "Job $pid finished, powering off in 5 minutes (shutdown -c to cancel)"
~~~

~~~text الناتج (اتجرّب)
$ sudo bash off-when-done.sh 999999; echo $?
مفيش عملية بالرقم 999999
1
$ sleep 30 & sudo bash off-when-done.sh $! > odw.out 2>&1 &
$ sleep 5; shutdown --show; echo $?
No scheduled shutdown.
1
$ wait; cat odw.out
Shutdown scheduled for Wed 2026-12-23 10:45:24 UTC, use 'shutdown -c' to cancel.
$ shutdown --show
Shutdown scheduled for Wed 2026-12-23 10:45:24 UTC, use 'shutdown -c' to cancel.
$ sudo shutdown -c
~~~

**ليه كده:** [[kill -0]] مبيبعتش إشارة حقيقية: بيسأل الكرنل «العملية دي موجودة وأقدر أكلّمها؟» ويرجّع 0 أو 1. أول فحص قبل اللوب هو اللي بيمسك الرقم الغلط ويخرج 1 من غير جدولة. اللوب بيصحى كل ١٠ ثواني (مش كل ثانية، عشان ميكلّش CPU على الفاضي). بعد ما الـ sleep خلص بحوالي ٣٠ ثانية اتجدول الإطفاء بعد ٥ دقايق، و [[shellcheck]] نضيف.

**الغلطة الشائعة (اتجرّبت):** تشغّل السكربت كيوزر عادي على عملية بتاعة root (باك أب شغال بـ sudo): [[kill -0]] بيفشل بـ [[Operation not permitted]] مش لأن العملية خلصت، فالسكربت طبع «مفيش عملية بالرقم 8672» وخرج 1 والعملية لسه شغالة. الرسالة كدابة. شغّله بـ sudo، أو افحص بـ [[ps -p "$pid" >/dev/null]] اللي بيشوف عمليات كل اليوزرز.` },
          ],
          flag: "danger",
          mac: ["diff", R`على الماك نفس [[sudo shutdown -h +30]] و [[sudo shutdown -r now]]، بس الساعة بتتكتب [[2330]] من غير [[:]]، ومفيش [[-c]] ولا [[systemctl]]: تلغي بـ [[sudo killall shutdown]]. و [[-s]] بيعمل sleep، و [[pmset sleepnow]] sleep على طول.`],
          deep: {
            why: R`على السيرفر بتحتاج ريستارت بعد تحديث الـ kernel، وأحسن وقت ليه آخر الليل وانت مش صاحي. وعلى جهازك ساعات بتسيب تحميل أو build طويل وعايز الجهاز يطفي لوحده بعدها. و [[shutdown]] بميعاد ورسالة بيدّي اللي شغالين على الجهاز فرصة يحفظوا شغلهم.`,
            how: R`على أوبونتو [[shutdown]] و [[reboot]] و [[poweroff]] مجرد اختصارات لـ [[systemctl]]، وكلهم بيكلّموا systemd (البرنامج رقم 1 اللي بيشغّل كل حاجة، درس systemctl). لما تدّي ميعاد، الطلب بيتسجّل عند خدمة اسمها systemd-logind، عشان كده [[shutdown]] بيخلص على طول ويرجعلك الترمنال، وتقدر تقفل الترمنال والميعاد لسه قائم.

ولما الميعاد ييجي، systemd بيبعت لكل الخدمات إشارة TERM (زي [[kill]] العادي) ويستناها تقفل بأدب، ولو واحدة اتأخرت (90 ثانية افتراضيًا) بيبعتلها KILL، وبعدين يفصل الديسكات ويطفي. وده الفرق بينه وبين إنك تشد الفيشة: الداتا اللي في الذاكرة بتتكتب على الديسك، وقواعد البيانات بتقفل نضيف.

و [[-h]] تاريخيًا كانت halt: النظام يقف بس الجهاز يفضل شغال. على systemd [[-h]] لوحدها بقت power off، و [[-H]] هي halt الحقيقية. والرسالة بتتبعت بـ [[wall]] (write all) لكل ترمنال مسجّل دخول على الجهاز، زي جلسات ssh.`,
            when: R`ريستارت مجدول للسيرفر بعد تحديث بـ [[+10]] ورسالة، عشان اللي داخلين يلحقوا يحفظوا. وإطفاء جهازك بعد تحميل كبير: [[sudo shutdown -h +120]] لو عارف هياخد قد إيه. ولو مش عارف، شغّل الاتنين كـ root: [[sudo sh -c 'apt full-upgrade -y; shutdown -h now']]، عشان sudo ميقفش يسألك على الباسورد بعد ساعة وانت مش موجود. ولو محتاج ريستارت في ميعاد يوم تاني، [[at]] (الدرس الجاي) أو cron.`,
            mistakes: R`[[shutdown -h now]] على السيرفر الغلط: بص على الـ prompt ([[\h]] في درس PS1) قبل أي أمر زي ده. و [[poweroff]] لـ VPS بدل [[reboot]]، فمش هيرجع غير من لوحة التحكم. وريستارت سيرفر من غير ما تتأكد إن خدماتك عليها [[enable]] (درس systemctl)، فيقوم والموقع واقع. ونسيان إن الريستارت بيقطع ssh: خليه آخر خطوة.`
          },
          teach: R`## الفكرة

[[shutdown]] بيطلب من systemd يطفي الجهاز أو يعمل ريستارت، دلوقتي أو في ميعاد. عشان ميطفيش جهاز حقيقي، اتجرب في container أوبونتو 24.04 شغال بـ systemd، و **اتجربت الجدولة والإلغاء بس**؛ السطور اللي بتطفي فعلًا (٥ و ٦ و ٧) شرحها من الـ man pages. والساعة في الـ container كانت 08:05 بتوقيت UTC.

### أول حاجة: shutdown ده إيه أصلًا؟

~~~text الناتج: ls -l /usr/sbin/shutdown /usr/sbin/reboot /usr/sbin/poweroff
lrwxrwxrwx 1 root root 16 Jul 28 15:04 /usr/sbin/poweroff -> ../bin/systemctl
lrwxrwxrwx 1 root root 16 Jul 28 15:04 /usr/sbin/reboot -> ../bin/systemctl
lrwxrwxrwx 1 root root 16 Jul 28 15:04 /usr/sbin/shutdown -> ../bin/systemctl
~~~

التلاتة **لينكات** لـ [[systemctl]] (الـ [[l]] في أول الصلاحيات و [[->]] بتشاور على الأصل). يعني كلهم برنامج واحد بيشوف اتنادى باسم إيه ويتصرف على حسبه.

---

## ١. [[sudo shutdown -h 23:30]]

| الحتة | معناها |
|---|---|
| [[sudo]] | الإطفاء محتاج root |
| [[-h]] | halt، وعلى systemd معناها power off (يطفي خالص) |
| [[23:30]] | الميعاد بنظام ٢٤ ساعة، بتوقيت الجهاز |

~~~text الناتج
Shutdown scheduled for Tue 2026-10-06 23:30:00 UTC, use 'shutdown -c' to cancel.
~~~

الأمر خلص على طول ورجّعلك الترمنال: الطلب اتسجّل عند systemd، فلو قفلت الترمنال الميعاد لسه قائم. والميعاد ممكن يبقى [[now]] أو [[+30]] (بعد ٣٠ دقيقة)، ومن غير ميعاد خالص بيبقى [[+1]].

## ٢. [[shutdown --show]]

بيقولك فيه حاجة متجدولة ولا لأ (من غير sudo):

~~~text الناتج
Shutdown scheduled for Tue 2026-10-06 23:30:00 UTC, use 'shutdown -c' to cancel.
~~~

## ٣. [[sudo shutdown -c]]

[[-c]] (cancel) يلغي. مبيطبعش حاجة، و [[shutdown --show]] بعدها:

~~~text الناتج
No scheduled shutdown.
~~~

---

## ٤. [[sudo shutdown -r +10 "Restarting for kernel update, save your work"]]

| الحتة | معناها |
|---|---|
| [[-r]] | reboot: ريستارت مش إطفاء |
| [[+10]] | بعد ١٠ دقايق من دلوقتي |
| [[" ... "]] | رسالة بتتبعت لكل حد داخل على الجهاز بترمنال (زي ssh) |

~~~text الناتج
Reboot scheduled for Tue 2026-10-06 08:15:51 UTC, use 'shutdown -c' to cancel.
~~~

[[Reboot]] بدل Shutdown، والوقت = 08:05:51 + ١٠ دقايق بالظبط. (وألغيته بـ [[-c]] برضه.) وفي آخر ٥ دقايق قبل الميعاد النظام بيمنع أي login جديد.

---

## ٥. [[sudo shutdown -h now]]

[[now]] يعني دلوقتي حالًا: systemd بيبعت TERM لكل الخدمات ويستناها تقفل بأدب، ولو واحدة اتأخرت (٩٠ ثانية افتراضيًا) KILL، وبعدين يطفي. على سيرفر بعيد ده معناه مش هترجّعه غير من لوحة تحكم الاستضافة.

## ٦. [[sudo systemctl reboot]]

نفس [[sudo reboot]]: ريستارت على طول من غير ميعاد ولا رسالة.

## ٧. [[systemctl suspend]]

sleep: الجهاز يفضل شغال على الرام بأقل كهربا ويصحى بكل حاجة مفتوحة. ومن غير sudo على جهاز desktop، لأن اليوزر القاعد قدام الجهاز مسموحله.

---

## في container أو WSL

في container عادي من غير systemd (اللي اتجرب عليه باقي الدروس):

~~~text الناتج: shutdown --show
System has not been booted with systemd as init system (PID 1). Can't operate.
Failed to connect to bus: Host is down
~~~

الأمر مالقاش systemd يكلّمه. الـ container بيتقفل بـ [[docker stop]]، و WSL من ويندوز بـ [[wsl --shutdown]].

---

## الخلاصة

| عايز | اكتب |
|---|---|
| اطفي في ميعاد | [[sudo shutdown -h 23:30]] أو [[+30]] |
| ريستارت بعد شوية برسالة | [[sudo shutdown -r +10 "رسالة"]] |
| فيه حاجة متجدولة؟ | [[shutdown --show]] |
| الغي | [[sudo shutdown -c]] |
| دلوقتي | [[sudo shutdown -h now]] / [[sudo reboot]] |

وعلى الماك [[sudo shutdown -h +30]] و [[-r]] موجودين، بس الساعة [[2330]] من غير [[:]]، ومفيش [[-c]] ولا [[--show]]: الإلغاء بـ [[sudo killall shutdown]] لأن shutdown هناك بيفضل عملية شغالة مستنية (من الـ man page بتاعة shutdown على الماك، مش متجرّب هنا).`,
          lines: [
            R`اطفي الجهاز الساعة ١١:٣٠ بالليل ([[-h]] يعني power off).`,
            R`[[--show]] بيطبع لو فيه إطفاء أو ريستارت متجدول ومعاده إمتى، ولو مفيش بيقولك كده. مش محتاج sudo لأنه بيقرا بس ومبيغيّرش حاجة.`,
            R`[[-c]] = cancel: بيلغي الإطفاء أو الريستارت اللي اتجدول قبل كده بـ [[shutdown]]. مفيد لو جدولت بالغلط أو لسه حد شغال على الجهاز.`,
            R`ريستارت بعد ١٠ دقايق ([[-r]] و [[+10]])، والكلام اللي بين علامات التنصيص بيتبعت لكل اللي داخلين على الجهاز.`,
            R`[[now]] بدل الوقت: اطفي فورًا من غير استنى. الجهاز بيقفل البرامج بالترتيب الأول، فده آمن أكتر من إنك تشد الكهربا، بس احفظ شغلك قبله.`,
            R`ريستارت على طول من systemd، زي [[sudo reboot]].`,
            R`sleep: الجهاز ينام على الرام ويصحى بنفس الحالة.`
          ],
          sol: R`[[sudo shutdown -h +10 "test, will cancel"]] بيطبع [[Shutdown scheduled for Fri 2026-10-02 23:40:00 EEST, use 'shutdown -c' to cancel.]] (بتاريخك ووقتك)، و [[shutdown --show]] بيطبع نفس السطر. وأي حد داخل الجهاز بـ ssh بيوصله تحذير فيه الرسالة. وبعد [[sudo shutdown -c]]، [[shutdown --show]] بيقول [[No scheduled shutdown.]].

لو جدولت بـ [[-r]] هتلاقي [[Reboot scheduled for ...]] بدل Shutdown. ولو انت في WSL أو container وطلعلك [[System has not been booted with systemd as init system (PID 1). Can't operate.]]، ده طبيعي: اقفل من ويندوز بـ [[wsl --shutdown]]، والـ container بـ [[docker stop]].`
        },
        {
          cmd: "at",
          title: "شغّل أمر مرة واحدة في ميعاد",
          desc: R`[[at]] بيشغّل أمر مرة واحدة في ميعاد تحدده: بعد ساعتين، أو الساعة ٣ الفجر، أو بكرة ٩ الصبح. يعني زي cron بس لمرة واحدة، ومن غير ما تفتكر تمسح السطر بعدها.

مش متسطب افتراضيًا: [[sudo apt install at]] بيسطّب الأوامر وخدمة اسمها [[atd]]، وهي اللي بتصحى في الميعاد وتشغّل المهمة؛ و [[systemctl status atd]] بيأكدلك إنها شغالة. والأوامر بتدخل لـ [[at]] من الـ stdin: [[echo "الأمر" | at الميعاد]]. ولو كتبت [[at 23:30]] لوحدها بيفتحلك [[at>]] تكتب فيه أوامر سطر سطر وتخلّص بـ Ctrl+D.

المواعيد: [[now + 10 minutes]] (أو [[hours]] أو [[days]])، و [[23:30]]، و [[9:00 tomorrow]]، و [[3pm]]، و [[midnight]] و [[noon]]. ولو الساعة اللي كتبتها عدّت النهارده، بيجدولها بكرة. والدقة بالدقيقة: [[now + 1 minute]] الساعة 10:12:05 بيشتغل 10:13:00. وكل مرة بتجدول بيطبع [[warning: commands will be executed using /bin/sh]] (طبيعي، معناها الأوامر بتتنفّذ بـ sh مش bash)، وبعدها رقم المهمة وميعادها: [[job 2 at Sat Oct  3 03:00:00 2026]].

[[atq]] (at queue) بيعرض المهام اللي مستنية: الرقم والميعاد، وبعدهم [[a]] (اسم الطابور) واسم اليوزر. و [[at -c 2]] بيطبع السكربت اللي هيتنفّذ فعلًا في المهمة 2، و [[atrm 2]] بيلغيها. وفي ناتج [[at -c]] هتلاقي إن at حافظ الفولدر اللي كنت فيه ومتغيرات البيئة بتاعتك، فالأمر بيشتغل كأنك كاتبه من نفس المكان، عكس cron.

والناتج؟ at بيحاول يبعته إيميل، وعلى أغلب الأجهزة مفيش إيميل فبيضيع. فوجّه الناتج لملف جوه الأمر نفسه بـ [[>> ملف 2>&1]]. وعشان تشغّل سكربت bash، ابعت مساره زي ما في المثال، مش [[at -f script.sh]]: [[-f]] بيقرا سطور السكربت ويشغّلها بـ sh، فالـ shebang بيتجاهل وأي حاجة bash بس (زي [[[[ ]]]]) بتفشل.

والمقارنة: cron (درس «cron للسكربت») للحاجة اللي بتتكرر. و [[sleep 3600 && ./deploy.sh &]] بيستنى ساعة في الخلفية، بس لو قفلت الترمنال أو الجهاز عمل ريستارت بيروح. at بيحفظ المهمة في ملف تحت [[/var/spool/cron/atjobs]]، فبتفضل بعد الريستارت، ولو الجهاز كان مطفي وقت الميعاد بتتنفّذ أول ما [[atd]] يقوم.`,
          example: R`sudo apt install at
systemctl status atd
echo "date > ~/lab/at-test.txt" | at now + 2 minutes
echo "$HOME/bin/backup.sh >> $HOME/logs/at.log 2>&1" | at 03:00
atq
at -c 2 | tail -3
atrm 2`,
          try: R`سطّبه، وجدول [[date > ~/lab/at-test.txt]] بعد دقيقتين، وبص على [[atq]]، واستنى وافتح الملف. وبعدين جدول حاجة لبكرة، واعرض محتواها بـ [[at -c]]، والغيها.`,
          ref: [
            { t: R`at(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/at.1.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`جدول [[echo hi > ~/lab/at1.txt]] بعد دقيقة ([[echo "..." | at now + 1 minute]])، وبص على [[atq]]، واستنى.`, done: R`[[at]] بيرد بـ [[job N at]] والميعاد، و [[atq]] بيطلّع سطر فيه نفس الرقم والميعاد. بعد الدقيقة [[cat ~/lab/at1.txt]] بيطبع hi، و [[atq]] بقى فاضي.`, sol: R`~~~bash
echo "echo hi > ~/lab/at1.txt" | at now + 1 minute
atq
# بعد دقيقة:
cat ~/lab/at1.txt
atq
~~~

~~~text الناتج (اتجرّب)
warning: commands will be executed using /bin/sh
job 1 at Wed Dec 23 10:41:00 2026
1	Wed Dec 23 10:41:00 2026 a ali
hi
~~~

**ليه كده:** [[at]] بياخد الأوامر من الـ stdin (فعشان كده [[echo ... |]])، ويرد برقم الجوب والميعاد. [[now + 1 minute]] بيتقرّب لأول الدقيقة الجاية (10:41:00 مش 10:41:37). سطر [[atq]]: الرقم، الميعاد، [[a]] اسم الطابور، واسم اليوزر. التحذير بتاع [[/bin/sh]] مش غلط: معناه إن الأوامر هتتشغّل بـ sh مش bash. بعد التنفيذ [[atq]] فضي.

**الغلطة الشائعة (اتجرّبت):** الخدمة [[atd]] واقفة: [[at]] بيقبل الجوب ويديك رقم، ومعاه سطر سهل يضيع وسط الناتج: [[Can't open /run/atd.pid to signal atd. No atd running?]]. بعد الدقيقة الملف متعملش و [[atq]] لسه فيه الجوب، ولما [[sudo systemctl start atd]] اشتغل الجوب على طول. اتأكد بـ [[systemctl is-active atd]] قبل ما تعتمد على at.` },
            { lvl: 'تطبيق', t: R`جدول باك أب لـ [[~/lab]] الساعة ٢ بالليل: [[echo "tar -czf /tmp/lab.tgz ~/lab >> ~/at.log 2>&1" | at 02:00]]. واعرض اللي هيتنفّذ بـ [[at -c N | tail -3]]، وبعدين الغيه.`, done: R`[[at -c N | tail -3]] بيطلّع أمر الـ tar بتاعك (قبله [[}]] وبعده سطر فاضي، لأن [[at -c]] بيطبع قبله كل متغيرات البيئة اللي هيشغّله بيها). بعد [[atrm N]]، [[atq]] مبقاش فيه الرقم ده.`, sol: R`~~~bash
echo "tar -czf /tmp/lab.tgz ~/lab >> ~/at.log 2>&1" | at 02:00
at -c 2 | tail -3
at -c 2 | wc -l
atrm 2
atq
~~~

~~~text الناتج (اتجرّب)
warning: commands will be executed using /bin/sh
job 2 at Thu Dec 24 02:00:00 2026
}
tar -czf /tmp/lab.tgz ~/lab >> ~/at.log 2>&1

17
~~~

**ليه كده:** الساعة كانت 10:41 الصبح فـ [[02:00]] اتجدولت بكرة الفجر. [[at -c N]] بيطبع السكربت الكامل اللي هيتشغّل: الأول بيحفظ متغيرات البيئة والفولدر اللي كنت فيه (عشان الأمر يشتغل في نفس الظروف)، وبعدين [[}]] قفلة فانكشن جواه، وبعدين أمرك، وسطر فاضي. [[atrm 2]] مبيطبعش حاجة لو نجح، و [[atq]] بعده فاضي.

**الغلطة الشائعة:** تنسى [[>> ~/at.log 2>&1]]. الناتج بتاع جوب [[at]] بيتبعت بالـ mail لليوزر، ولو الجهاز مفيهوش mail (أغلب الأجهزة) الناتج والأخطاء بيضيعوا ومش هتعرف الباك أب فشل ليه.` },
            { lvl: 'تحدي', t: R`فانكشن [[remind MIN "رسالة"]] بتجدول بـ [[at]] سطر بيتكتب في [[~/reminders.log]] فيه الوقت والرسالة، وبتطبع رقم الجوب. (الشغلانة اللي بتشتغل من at مالهاش شاشة، فـ [[notify-send]] جواها غالبًا مش هيظهر، عشان كده الأول نكتب في ملف.)`, done: R`[[remind 1 "اقفل الفرن"]] بيطبع رقم، و [[atq]] فيه الجوب. بعد دقيقة [[tail -1 ~/reminders.log]] فيه الوقت والرسالة. ورسالة فيها مسافات وعلامة تنصيص زي [[it's done]] بتوصل زي ما هي. (خلي بالك: [[at]] بيشغّل بـ [[/bin/sh]] مش bash، فالتنصيص لازم يبقى بالـ ' العادية، مش [[printf %q]] اللي ممكن يطلّع شكل [[$'...']] اللي sh مبيفهموش.)`, sol: R`~~~bash remind.sh
# remind MIN "رسالة": يكتب الرسالة في ~/reminders.log بعد MIN دقيقة
remind() {
  local min="$__{1:?usage: remind MIN MSG}"; shift
  local msg="$*" q
  [[ "$min" =~ ^[0-9]+$ ]] || { echo "usage: remind MIN MSG" >&2; return 1; }
  q="'$__{msg//\'/\'\\\'\'}'"          # تنصيص يفهمه /bin/sh: كل ' بتبقى '\''
  # shellcheck disable=SC2016  # الـ $( ) مقصود إنها متتفكّش هنا: at هو اللي هيفكّها وقت التشغيل
  printf 'echo "$(date +%%T) "%s >> ~/reminders.log\n' "$q" \
    | at now + "$min" minutes 2>&1 | grep -o 'job [0-9]*'
}
~~~

~~~text الناتج (اتجرّب)
$ source remind.sh
$ remind 1 "it's done, اقفل الفرن"
job 10
$ atq
10	Wed Dec 23 10:57:00 2026 a ali
$ at -c 10 | tail -2
echo "$(date +%T) "'it'\''s done, اقفل الفرن' >> ~/reminders.log

$ remind abc x; echo $?
usage: remind MIN MSG
1
$ tail -1 ~/reminders.log      # بعد دقيقة
10:57:00 it's done, اقفل الفرن
~~~

**ليه كده:** الرسالة بتتحط بين [[' ']]، وكل [[']] جواها بتتبدل بـ [[ '\'' ]] (اقفل التنصيص، ' متهرّبة، افتح تاني). ده الشكل الوحيد اللي أي sh بيفهمه. [[$(date +%T)]] جوه [[' ']] في الـ printf فمبتتفكّش دلوقتي: بتتكتب زي ما هي في الجوب وتتفك **وقت التشغيل**، فالوقت في اللوج هو وقت التنبيه مش وقت الجدولة. و [[%%T]] لأن [[%]] لوحدها في printf ليها معنى. و [[2>&1 | grep -o]] بيشيل التحذير ويسيب رقم الجوب بس.

**ليه مش printf %q (اتجرّب):** على جهاز الـ locale فيه [[LANG=]] فاضي (سيرفرات، cron، containers)، [[%q]] بيحوّل الحروف العربي لـ [[$'...\330\247...']]:

~~~text
$ printf '%q\n' "it's done, اقفل الفرن"
$'it\'s done, \330\247\331\202\331\201\331\204 \330\247\331\204\331\201\330\261\331\206'
$ printf 'echo %q\n' "it's done, اقفل الفرن" | sh; echo rc=$?
sh: 2: Syntax error: Unterminated quoted string
rc=2
~~~

الشكل [[$'...']] بتاع bash بس، و [[at]] بيشغّل بـ sh (على أوبونتو [[dash]])، فالجوب بيفشل ساكت وملف اللوج عمره ما بيتعمل. مع [[LANG=C.UTF-8]] نفس الأمر طلّع [[it\'s\ done\,\ اقفل\ الفرن]] واشتغل، يعني الغلطة بتظهر على جهاز وتختفي على التاني.

**الغلطة الشائعة:** [[notify-send]] جوه الجوب: [[at]] بيشغّل من غير شاشة ولا DBus session، فالإشعار مش هيظهر (الأمر بيقول [[Cannot autolaunch D-Bus without X11 $DISPLAY]]). الملف هو الطريقة المضمونة.` },
          ],
          mac: ["diff", R`[[at]] موجود على الماك، بس الخدمة اللي بتشغّل المهام (atrun) مقفولة افتراضيًا، فالمهام هتفضل في [[atq]] ومش هتتنفّذ إلا لو شغّلتها بـ [[sudo launchctl load -w /System/Library/LaunchDaemons/com.apple.atrun.plist]]. وفي الغالب launchd أنسب هناك (تاب zsh).`],
          deep: {
            why: R`ساعات محتاج حاجة تحصل مرة واحدة بس في وقت مش مناسبلك: ريستارت السيرفر الساعة ٣ الفجر بعد تحديث، أو migration بعد ما الزوار يقلّوا، أو باك أب كبير بالليل. cron مصمّم للتكرار وهتنسى تمسح السطر، و [[sleep]] في الخلفية بيموت مع الترمنال.`,
            how: R`[[at]] بيقرا الأوامر ويكتب ملف سكربت جديد في [[/var/spool/cron/atjobs]]: أوله [[#!/bin/sh]]، وبعدين [[umask]] بتاعك (الصلاحيات الافتراضية للملفات اللي هتتعمل)، وكل متغيرات البيئة اللي عليها [[export]]، و [[cd]] للفولدر اللي كنت فيه، وفي الآخر أوامرك.

و [[atd]] خدمة بتصحى كل شوية تبص على الملفات دي، وأي واحد ميعاده جه أو عدّى بتشغّله بـ [[/bin/sh]] بصلاحيات اليوزر اللي جدوله، وتمسحه بعد ما يخلص. عشان كده المهمة بتفضل بعد ريستارت: هي ملف على الديسك، مش عملية في الذاكرة زي [[sleep]].

ومين مسموحله يستخدم at؟ ملف [[/etc/at.deny]] فيه يوزرز ممنوعين (حسابات النظام)، ولو فيه [[/etc/at.allow]] بيبقى هو بس اللي مسموحلهم.

وفيه أخ صغير اسمه [[batch]]: بيشغّل الأوامر لما الجهاز يفضى (الـ load يقل عن 1.5 افتراضيًا)، مش في ميعاد.`,
            when: R`ريستارت بعد تحديث في وقت هادي: [[echo "systemctl reboot" | sudo at 03:00]]. شغلانة تقيلة بالليل مرة واحدة: import أو باك أب كبير. ولو عايز تفتكر إن فيه مهمة متجدولة، [[atq]] أول حاجة. وللحاجات اللي بتتكرر استخدم cron.`,
            mistakes: R`[[at -f script.sh]] لسكربت bash، فيتنفّذ بـ sh ويفشل في صمت. ونسيان توجيه الناتج، فمتعرفش نجح ولا فشل. وإن [[atd]] مش شغال (على سيرفر minimal أو container)، فالمهام تتراكم في [[atq]] ومحدش بيشغّلها. و [[at 3:00]] وانت فاكرها ٣ العصر: الساعة بنظام ٢٤، والعصر [[15:00]] أو [[3pm]]. و [[sudo]] جوه الأمر: المهمة مفيهاش ترمنال تكتب فيه باسورد، فجدول المهمة نفسها بـ [[sudo at]].`
          },
          teach: R`## الفكرة

[[at]] بياخد أوامر ويحفظها في ملف على الديسك بميعاد، وخدمة اسمها [[atd]] بتصحى في الميعاد وتشغّلها مرة واحدة وتمسح الملف. اتجرب في container أوبونتو 24.04 كيوزر ali من فولدر [[~/lab]]، والساعة كانت 08:03:35 بتوقيت UTC.

---

## ١. [[sudo apt install at]]

بيسطّب أوامر [[at]] و [[atq]] و [[atrm]] وخدمة [[atd]] (الـ d في الآخر = daemon، يعني برنامج شغال في الخلفية).

## ٢. [[systemctl status atd]]

~~~text الناتج (container فيه systemd)
● atd.service - Deferred execution scheduler
     Loaded: loaded (/usr/lib/systemd/system/atd.service; enabled; preset: enabled)
     Active: active (running) since Tue 2026-10-06 08:04:19 UTC; 1min 37s ago
~~~

[[enabled]] بتقوم مع الجهاز، و [[active (running)]] شغالة دلوقتي (درس systemctl). من غيرها المهام بتتجدول ومحدش بيشغّلها.

---

## ٣. [[echo "date > ~/lab/at-test.txt" | at now + 2 minutes]]

[[at]] بيقرا الأوامر من الـ stdin، فبنبعتهاله بـ [[echo]] و [[|]]. والأمر نفسه بين double quotes عشان [[>]] يبقى **جوه** المهمة، مش يتنفّذ دلوقتي.

~~~text الناتج
warning: commands will be executed using /bin/sh
job 1 at Tue Oct  6 08:05:00 2026
~~~

- السطر الأول تنبيه عادي: الأوامر هتتنفّذ بـ [[sh]] مش bash.
- [[job 1]] رقم المهمة، و [[08:05:00]] ميعادها.

ليه 08:05:00 مش 08:05:35؟ لأن at دقته بالدقيقة: [[now]] اتحسبت 08:03، وزائد دقيقتين. وبعد الميعاد:

~~~text الناتج: cat ~/lab/at-test.txt
Tue Oct  6 08:05:00 UTC 2026
~~~

اتنفّذت على أول الدقيقة بالظبط، واختفت من [[atq]].

---

## ٤. [[echo "$HOME/bin/backup.sh >> $HOME/logs/at.log 2>&1" | at 03:00]]

- [[$HOME]] جوه double quotes بيتفك **دلوقتي** لـ [[/home/ali]]، فالمهمة بتتحفظ بالمسار الكامل.
- [[>> ... 2>&1]] الناتج والأخطاء يتضافوا في لوج. من غيره at بيحاول يبعت الناتج إيميل، ومفيش إيميل، فبيضيع.
- [[03:00]] الساعة ٣ الفجر، ولأنها عدّت النهارده بيجدولها بكرة:

~~~text الناتج
warning: commands will be executed using /bin/sh
job 2 at Wed Oct  7 03:00:00 2026
~~~

---

## ٥. [[atq]]

at queue: المهام اللي مستنية:

~~~text الناتج
1	Tue Oct  6 08:05:00 2026 a ali
2	Wed Oct  7 03:00:00 2026 a ali
~~~

الرقم، والميعاد، و [[a]] اسم الطابور (الافتراضي)، واليوزر.

---

## ٦. [[at -c 2 | tail -3]]

[[-c]] (cat) اطبع السكربت اللي هيتنفّذ فعلًا في المهمة 2، و [[tail -3]] آخر ٣ سطور:

~~~text الناتج
}
/home/ali/bin/backup.sh >> /home/ali/logs/at.log 2>&1

~~~

السطر اللي في النص هو أمرك، و [[$HOME]] اتفكت زي ما قلنا. والسكربت كله طويل، وأوله:

~~~text الناتج: at -c 2 | head -5
#!/bin/sh
# atrun uid=1002 gid=1006
# mail ali 0
umask 2
PWD=/home/ali/lab; export PWD
~~~

at حفظ الـ umask بتاعك، وكل متغيرات البيئة، وفي السطر ١٤ [[cd /home/ali/lab || {]]: المهمة هتشتغل من نفس الفولدر اللي جدولتها منه. ده الفرق عن cron اللي بيبدأ من الـ home ومتغيرات قليلة.

---

## ٧. [[atrm 2]]

at remove: الغي المهمة 2. مبيطبعش حاجة، و [[atq]] بعدها فيه المهمة 1 بس.

### ميعاد غلط

~~~text الناتج: echo date | at 25:99
Problem in minutes specification. Last token seen: 25:99
Garbled time
~~~

---

## الخلاصة

| عايز | اكتب |
|---|---|
| أمر بعد شوية | [[echo "أمر" | at now + 10 minutes]] |
| أمر في ساعة معينة | [[echo "أمر >> لوج 2>&1" | at 03:00]] |
| بكرة | [[at 9:00 tomorrow]] |
| المستني | [[atq]] |
| أشوف هيعمل إيه | [[at -c رقم]] |
| ألغي | [[atrm رقم]] |

وعلى الماك [[at]] موجود، بس الخدمة اللي بتشغّل المهام (atrun) مقفولة افتراضيًا، فالمهام بتفضل في [[atq]] من غير ما تتنفّذ لحد ما تشغّلها بـ launchctl (من الـ man page بتاعة atrun، مش متجرّب هنا).`,
          lines: [
            R`بيسطّب أمر [[at]] ومعاه خدمة [[atd]] اللي شغالة في الخلفية. [[at]] بيسجّل المهمة بس، و [[atd]] هي اللي بتصحى في المعاد وتنفّذها، فمن غيرها المهام مش هتشتغل.`,
            R`بيوريك حالة خدمة [[atd]]: لازم تلاقي [[active (running)]]. الناتج بيتفتح في pager، فـ [[q]] بتخرجك منه.`,
            R`شغّل أمر بعد دقيقتين: [[at]] بياخد الأمر من الـ pipe.`,
            R`شغّل سكربت الباك أب الساعة ٣ الفجر (بكرة لو الساعة عدّت)، والناتج والأخطاء في لوج. [[$HOME]] بتتفك دلوقتي لأنها جوه double quotes.`,
            R`[[atq]] = at queue: بيطبع المهام اللي لسه مستنية، كل سطر فيه رقم المهمة ومعاد تنفيذها. الرقم ده هو اللي هتستخدمه مع [[at -c]] و [[atrm]].`,
            R`اعرض آخر سطور المهمة 2، وفيهم الأمر اللي هيتنفّذ.`,
            R`[[atrm]] = at remove: بيلغي المهمة رقم 2 (الرقم من [[atq]]) قبل ما تتنفذ. لو المهمة اتنفذت خلاص مش هتلاقيها في [[atq]] أصلًا.`
          ],
          sol: R`بعد [[echo "date > ~/lab/at-test.txt" | at now + 2 minutes]] هتشوف [[warning: commands will be executed using /bin/sh]] وتحتها حاجة زي [[job 1 at Fri Oct  2 10:14:00 2026]]، و [[atq]] بيطبع [[1 Fri Oct  2 10:14:00 2026 a ali]]. بعد الميعاد المهمة بتختفي من [[atq]]، و [[cat ~/lab/at-test.txt]] فيه وقت التشغيل بالظبط، على أول الدقيقة.

و [[at -c 2]] بيطبع سكربت طويل: [[#!/bin/sh]]، وسطور [[export]] لكل متغيرات البيئة بتاعتك، و [[cd /home/ali/lab || {]]، وفي الآخر الأمر بتاعك. و [[atrm 2]] مبيطبعش حاجة، والمهمة بتختفي من [[atq]].

لو المهمة فضلت في [[atq]] بعد ميعادها، يبقى [[atd]] مش شغال: [[sudo systemctl enable --now atd]]، وأول ما يقوم بيشغّل المتأخر. ولو اتنفّذت ومفيش أثر، الـ errors راحت إيميل مش موجود؛ زوّد [[>> ملف 2>&1]]. ولو [[at]] قال [[Garbled time]]، الميعاد مكتوب غلط (زي [[25:99]]).`
        },
        {
          cmd: "watch",
          title: "كرر أمر كل كام ثانية وتابع التغيير",
          desc: R`[[watch]] بيشغّل أمر كل ثانيتين (أو المدة اللي تحددها) ويعرض ناتجه مكان القديم في نفس الشاشة، فتتابع حاجة بتتغير من غير ما تكتب الأمر كل شوية: ديسك بيتملى، ملف بيتحمّل، container بيقوم. و Ctrl+C يخرج.

[[-n 5]] (interval) كل ٥ ثواني بدل ٢، وينفع كسور زي [[-n 0.5]]. و [[-d]] (differences) بيعلّم الحروف اللي اتغيرت من آخر مرة، فعينك تقع عليها على طول. و [[-t]] بيشيل سطر العنوان اللي فوق، اللي فيه [[Every 2.0s:]] والأمر واسم الجهاز والوقت. و [[-g]] بيخرج أول ما الناتج يتغير، فتحط بعده أمر بـ [[&&]]. و [[-e]] لو الأمر فشل بيوقف التحديث ويستناك تدوس زرار. و [[-c]] بيعرض الألوان لو الأمر بيطلّعها.

والأمر بيتحط بين single quotes لو فيه [[|]] أو [[&&]] أو [[$]]: [[watch 'ls -l | wc -l']] بيدّي السطر كله لـ watch، وهو بيشغّله بـ [[sh -c]]. من غير علامات التنصيص، الشيل بتاعك هيعمل الـ pipe على ناتج watch نفسه. وعشان watch بيشغّل [[sh]] جديد، الـ aliases بتاعتك (زي [[ll]]) مش موجودة جواه، فاكتب الأمر الأصلي.

وفي المثال [[free -h]] بيعرض الرام: المستخدم والفاضي والـ swap. و [[docker ps --format "{{.Names}}: {{.Status}}"]] اسم كل container وحالته بس (تاب Docker). و [[timeout --foreground 10 watch ...]] بيقفل watch لوحده بعد ١٠ ثواني، و [[--foreground]] لازم هنا: من غيره timeout بيشغّل watch في الخلفية، و watch محتاج يرسم على الشاشة فبيتجمّد ومبيخرجش.`,
          example: R`watch df -h
watch -n 5 -d 'df -h / && free -h'
watch -n 1 'ls -l ~/Downloads | tail -5'
watch -n 2 'docker ps --format "{{.Names}}: {{.Status}}"'
watch -g 'ls ~/Downloads' && echo "new file arrived"
timeout --foreground 10 watch -n 1 date`,
          try: R`افتح ترمنالين. في الأول [[watch -n 1 -d 'ls -l ~/lab']]، وفي التاني اعمل ملفات في [[~/lab]] وامسحها واتفرج. وبعدين جرّب [[watch -g -n 1 'ls ~/lab' && echo "new file arrived"]] واعمل ملف من الترمنال التاني.`,
          ref: [
            { t: R`watch(1)`, url: "https://man7.org/linux/man-pages/man1/watch.1.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`[[watch -n 1 -d date]] وبص على أول سطر وعلى الثواني، واخرج بـ Ctrl+C.`, done: R`أول سطر فيه [[Every 1.0s: date]] واسم الجهاز والوقت، والرقم اللي اتغيّر عليه تظليل كل ثانية، و Ctrl+C بيرجّعك للترمنال زي ما كان.`, sol: R`~~~bash
watch -n 1 -d date
# Ctrl+C للخروج
~~~

~~~text اللي ظهر على الشاشة (اتسجّل بـ script في ترمنال 70 عمود، اتجرّب)
Every 1.0s: date                         lab: Wed Dec 23 10:46:41 2026

Wed Dec 23 10:46:41 UTC 2026
~~~

**ليه كده:** أول سطر: الأمر اللي بيتكرر وكل قد إيه ([[Every 1.0s: date]])، وعلى اليمين اسم الجهاز ([[lab]]) ووقت آخر تحديث. تحته ناتج الأمر. لما فكّينا التسجيل لقينا إن [[watch]] كل ثانية مبيرسمش الشاشة كلها: بيكتب الرقم اللي اتغير بس (الثانية 2 وبعدين 3) ومعاه كود [[ESC[7m]] (ألوان معكوسة)، وده التظليل بتاع [[-d]]. Ctrl+C بيرجّع الترمنال زي ما كان لأن watch بيستخدم «شاشة بديلة» زي less.

**على Mac (من الدوكيومنتيشن):** [[watch]] مش موجود افتراضيًا: [[brew install watch]].

**الغلطة الشائعة:** [[watch ls | grep x]]: الـ pipe بيتطبّق على watch نفسه مش على الأمر. حط الأمر كله بين علامتين: [[watch 'ls | grep x']].` },
            { lvl: 'تطبيق', t: R`في ترمنال اعمل ملف كبير بـ [[dd if=/dev/zero of=big.bin bs=1M count=2000 status=none]]، وفي التاني تابعه وهو بيتكتب بـ [[watch -n 1 'ls -lh big.bin; df -h .']].`, done: R`الحجم في [[ls -lh]] بيكبر قدامك لحد [[2.0G]] ويثبت لما الـ dd يخلص، و Used في [[df]] زاد تقريبًا بنفس القدر. وفي الآخر امسح [[big.bin]].`, sol: R`~~~bash
# ترمنال ١:
dd if=/dev/zero of=big.bin bs=1M count=2000 status=none
# ترمنال ٢:
watch -n 1 'ls -lh big.bin; df -h .'
~~~

~~~text اللي اتشاف كل ثانية (اتجرّب: نفس الأمرين في لوب عشان الناتج يتسجّل)
1.1G big.bin
2.0G big.bin
2.0G big.bin
overlay        1007G   11G  946G   2% /     ← وهو موجود
overlay        1007G  8.7G  948G   1% /     ← بعد rm big.bin
~~~

**ليه كده:** [[dd]] بيكتب ٢٠٠٠ قطعة كل واحدة 1M من [[/dev/zero]] (أصفار)، و [[status=none]] بيسكّته. في أول ثانية كان كتب 1.1G، وبعدين وصل [[2.0G]] وثبت. الـ Used في [[df]] نزل حوالي 2.3G بعد المسح (الفرق عن 2.0 تقريب الأرقام في [[-h]] + الـ cache). الـ [[;]] جوه [[' ']] بتخلّي الأمرين يتنفّذوا في كل لفة.

**الغلطة الشائعة:** تمسح الملف وانت لسه فاتحه في برنامج (أو الـ dd لسه شغال): [[df]] مبينزلش، لأن المساحة مبتترجعش غير لما آخر برنامج يقفل الملف.` },
            { lvl: 'تحدي', t: R`استنى ملف [[done.flag]] يظهر في [[~/lab]] بحد أقصى دقيقة: [[timeout --foreground 60 watch -g -n 1 'ls ~/lab' && echo "وصل"]]. جرّبه مرة تعمل الملف من ترمنال تاني، ومرة تسيبه.`, done: R`لو عملت الملف، [[watch]] بيخرج لوحده ويطبع «وصل» و [[echo $?]] = 0. ولو مفيش حاجة اتغيّرت، بعد دقيقة بيقف ومبيطبعش «وصل»، و [[echo $?]] بيطبع 124 (كود [[timeout]] لما الوقت يخلص).`, sol: R`~~~bash
timeout --foreground 60 watch -g -n 1 'ls ~/lab' && echo "وصل"; echo $?
# من ترمنال تاني (المرة الأولى بس):
touch ~/lab/done.flag
~~~

~~~text الناتج (اتجرّب جوه ترمنال حقيقي pty، بحد أقصى 60 ومرة 4 ثواني عشان التجربة متطولش)
# المرة اللي الملف اتعمل فيها بعد ٣ ثواني:
وصل
0
# المرة اللي محصلش فيها حاجة:
124
~~~

**ليه كده:** [[-g]] (أو [[--chgexit]]) بيخلّي watch يخرج بـ 0 أول ما ناتج الأمر يتغير، فالـ [[&&]] بيطبع «وصل». [[timeout 60]] بيقتله لو عدّت دقيقة ويخرج بـ 124، فالـ [[&&]] مبيكمّلش. [[--foreground]] لازم: من غيره timeout بيشغّل watch في الخلفية بالنسبة للترمنال، و watch محتاج الترمنال عشان يرسم.

**الغلطة الشائعة:** تستنى ملف بـ [[watch -g]] وفي نفس الفولدر حاجة بتتغير لوحدها (لوج، ملف مؤقت): watch هيخرج على أول تغيير مش على ملفك. ضيّق الأمر: [[watch -g 'ls ~/lab/done.flag 2>/dev/null']]. ولو مش في ترمنال (cron)، watch مش هينفع خالص ([[Error opening terminal]])؛ استخدم [[inotifywait]] أو لوب [[until [ -e f ]; do sleep 1; done]].` },
          ],
          mac: ["diff", R`[[watch]] مش موجود على الماك: [[brew install watch]]، وبعدها نفس الكلام.`],
          deep: {
            why: R`فيه حاجات بتستناها تتغير: تحميل بيكبر، ديسك بيتملى، container لسه بيقوم، عدد ملفات في فولدر. إنك تكتب نفس الأمر كل شوية مملّ وبيملى الشاشة. [[watch]] بيخلي الشاشة لوحة متابعة بتتحدّث لوحدها.`,
            how: R`watch بيمسح الشاشة، ويشغّل الأمر بـ [[sh -c "الأمر"]]، ويعرض الناتج، وينام المدة اللي حددتها، ويعيد. والناتج اللي أطول من الشاشة بيتقص من تحت، فاختار أمر ناتجه قصير أو استخدم [[head]] و [[tail]].

و [[-d]] بيقارن الشاشة الجديدة بالقديمة حرف حرف ويعلّم اللي اختلف. و [[-g]] بيقارن الناتج كله، وأول ما يختلف بيخرج بـ 0، فتربطه بـ [[&&]] (درس «&& و || و ;»).

والمدة بتتحسب من بعد ما الأمر يخلص، فلو الأمر بياخد ٣ ثواني و [[-n 2]]، التحديث فعليًا كل ٥ تقريبًا ([[-p]] بيحاول يخليها مظبوطة). و watch مبيحتفظش بتاريخ: لو عايز تسجّل القيم، اعمل لوب [[while]] و [[sleep]] واكتب في ملف.`,
            when: R`متابعة تحميل أو نسخ كبير: [[watch -n 1 'ls -lh file.iso']]. مستني container يبقى healthy بعد [[docker compose up]]. بتراقب مساحة الديسك وانت بتمسح لوجات. بتجرّب cron وعايز تشوف الملف بيتكتب. ولو عايز تشغّل أمر لما ملف يتغير (مش تتفرج بس)، [[inotifywait]] في الدرس الجاي أنسب.`,
            mistakes: R`أمر فيه [[|]] من غير single quotes، فالـ pipe يشتغل على watch نفسه والشاشة تبوظ. واستخدام alias جوه watch. و [[-n 0.1]] على أمر تقيل زي [[du]] على فولدر كبير، فالجهاز يتعب. والاعتماد على [[watch -g ... && أمر]] في حاجة مهمة: Ctrl+C بيخرّج watch بـ 0 برضه، فالأمر اللي بعده هيتنفّذ. و [[timeout 10 watch ...]] من غير [[--foreground]]، فيعلّق.`
          },
          teach: R`## الفكرة

[[watch]] بيعيد أمر كل شوية ويرسم ناتجه مكان القديم، فالترمنال يبقى لوحة متابعة. اتجرب في container أوبونتو 24.04 ([[watch from procps-ng 4.0.4]])، والشاشة اتسجلت بـ [[script]] وشلت منها أكواد الرسم.

---

## ١. [[watch df -h]]

[[df -h]] مساحة الديسكات (درس df)، و watch بيعيده كل ثانيتين (الافتراضي) لحد ما تدوس Ctrl+C. الشاشة شكلها كده:

~~~text الشاشة
Every 2.0s: df -h                                  server: Tue Oct  6 08:15:30 2026

Filesystem      Size  Used Avail Use% Mounted on
overlay        1007G   15G  941G   2% /
tmpfs            64M     0   64M   0% /dev
shm              64M     0   64M   0% /dev/shm
/dev/sdd        1007G   15G  941G   2% /etc/hosts
~~~

السطر الأول هو العنوان: [[Every 2.0s:]] كل قد إيه، والأمر، وعلى اليمين اسم الجهاز ([[server]]) ووقت آخر تحديث. و [[-t]] بيشيله.

---

## ٢. [[watch -n 5 -d 'df -h / && free -h']]

| الحتة | معناها |
|---|---|
| [[-n 5]] | interval: كل ٥ ثواني (وينفع [[0.5]]) |
| [[-d]] | differences: علّم الحروف اللي اتغيرت من آخر مرة بخلفية معكوسة |
| [[' ... ']] | السطر كله أمر واحد لـ watch |
| [[df -h /]] | مساحة الديسك الأساسي بس |
| [[&& free -h]] | وبعده الرام |

### ليه الـ single quotes؟

watch بيشغّل اللي اديتهوله بـ [[sh -c]]. من غير quotes، الشيل بتاعك هو اللي هيشوف [[&&]] الأول: هيشغّل [[watch -n 5 -d df -h /]] لوحده، ولما يخلص (بـ Ctrl+C) يشغّل [[free -h]] مرة. بالـ quotes الاتنين جوه watch. وعشان watch بيشغّل [[sh]] جديد، الـ aliases بتاعتك (زي [[ll]]) مش موجودة جواه.

---

## ٣. [[watch -n 1 'ls -l ~/Downloads | tail -5']]

كل ثانية: [[ls -l]] الفولدر، و [[|]] ابعته لـ [[tail -5]] يسيب آخر ٥ سطور. watch بيقص الناتج اللي أطول من الشاشة، فـ [[tail]] بيخلي المهم يبان.

---

## ٤. [[watch -n 2 'docker ps --format "{{.Names}}: {{.Status}}"']]

[[--format]] بيقول لـ docker يطبع إيه بالظبط: [[{{.Names}}]] اسم الـ container، و [[{{.Status}}]] حالته. ولاحظ الـ quotes: single برّه لـ watch، و double جوه لـ docker. على الجهاز اللي جربت عليه (من غير watch):

~~~text الناتج
teach-bash02: Up 10 minutes
~~~

---

## ٥. [[watch -g 'ls ~/Downloads' && echo "new file arrived"]]

[[-g]] (chgexit) بيخرج أول ما الناتج يتغير، فالأمر اللي بعد [[&&]] يتنفّذ. جربتها بفولدر فاضي، وملف اتعمل فيه بعد ثانيتين:

~~~text الناتج
after 2s
movie.mp4
new file arrived
~~~

watch خرج بعد ثانيتين، أول ما [[movie.mp4]] ظهر. بس خلي بالك: Ctrl+C كمان بيخرّج watch بـ 0، فالرسالة هتتطبع برضه.

---

## ٦. [[timeout --foreground 10 watch -n 1 date]]

[[timeout 10]] بيقفل الأمر بعد ١٠ ثواني. و [[--foreground]] لازمة، وجربت من غيرها:

~~~text الناتج: ps -o pid,stat,cmd -C watch بعد ٥ ثواني
  PID STAT CMD
10240 T    watch -n 1 date
~~~

[[T]] يعني Stopped: من غير [[--foreground]]، timeout بيشغّل watch في مجموعة عمليات منفصلة عن الترمنال، و watch أول ما يحاول يرسم على الترمنال بيتجمّد ومبيخرجش أبدًا. مع [[--foreground]] خرج بعد الوقت عادي.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تابع أمر | [[watch أمر]] |
| كل كام ثانية | [[-n ثواني]] |
| علّم التغيير | [[-d]] |
| أمر فيه [[|]] أو [[&&]] | حطه كله بين [[' ']] |
| اخرج أول ما يتغير | [[watch -g 'أمر' && أمر_تاني]] |
| لوقت محدد | [[timeout --foreground ثواني watch ...]] |

وعلى الماك watch مش موجود أصلًا: [[brew install watch]]، وبعدها نفس الكلام.`,
          lines: [
            R`اعرض المساحة وحدّثها كل ثانيتين (الافتراضي). Ctrl+C للخروج.`,
            R`كل ٥ ثواني، وعلّم اللي اتغير ([[-d]])، ومساحة [[/]] والرام مع بعض. الـ single quotes عشان [[&&]] يبقى جوه watch.`,
            R`كل ثانية: آخر ٥ ملفات في Downloads، وانت مستني ملف يخلص تحميل.`,
            R`حالة الـ containers كل ثانيتين، وانت مستني واحد يقوم.`,
            R`استنى لحد ما محتوى Downloads يتغير، وبعدين اطبع رسالة.`,
            R`اعرض الساعة كل ثانية لمدة ١٠ ثواني بس، واخرج لوحدك.`
          ],
          sol: R`الشاشة بتتمسح، وأول سطر [[Every 1.0s: ls -l ~/lab]] وعلى يمينه اسم الجهاز والوقت، وتحته ناتج [[ls -l]]. أول ما تعمل [[touch ~/lab/new.txt]] في الترمنال التاني، خلال ثانية بيظهر سطر [[new.txt]]، و [[-d]] بيعلّم الحروف الجديدة بخلفية معكوسة، وكمان رقم [[total]] لو اتغير. و Ctrl+C بيخرجك والترمنال بيرجع زي ما كان.

ومع [[-g]]: watch بيفضل مستني، وأول ما تعمل ملف بيخرج لوحده وتتطبع [[new file arrived]]. بس خلي بالك: الخروج بـ Ctrl+C كمان بيرجّع 0، فالرسالة هتتطبع برضه حتى لو مفيش حاجة اتغيرت. ولو شفت [[sh: 1: ll: not found]]، يبقى استخدمت alias جوه watch؛ اكتب [[ls -l]].`
        },
        {
          cmd: "inotifywait",
          title: "نفّذ أمر أول ما ملف يتغير",
          desc: R`[[inotifywait]] بيستنى لحد ما حاجة تحصل لملف أو فولدر (اتعمل، أو اتحفظ، أو اتمسح) ويطبع اللي حصل. فتربطه بأمر يتنفّذ لوحده كل ما تحفظ: اختبارات، أو build، أو رفع الملف على السيرفر. والـ kernel نفسه هو اللي بيبلّغه بالتغيير لحظتها (خاصية اسمها inotify)، فمبيفحصش كل ثانية زي [[watch]].

جاي في باكدج [[inotify-tools]]: [[sudo apt install inotify-tools]]. من غير flags بيستنى أول حدث ويطبعه ويخرج. [[-m]] (monitor) يفضل شغال ويطبع كل حدث في سطر، و [[-r]] (recursive) يراقب الفولدر وكل اللي جواه، حتى الفولدرات اللي هتتعمل بعدين، و [[-q]] (quiet) من غير رسالة [[Setting up watches]]، و [[-e close_write,moved_to]] الأحداث دي بس، و [[--exclude 'regex']] يتجاهل أي مسار بيطابق الـ regex، و [[-t 60]] يخرج بعد ٦٠ ثانية لو محصلش حاجة.

أشهر الأحداث: [[create]] ملف اتعمل، و [[modify]] اتكتب فيه (وبيتكرر كذا مرة في الحفظة الواحدة)، و [[close_write]] اتقفل بعد كتابة، يعني الحفظ خلص، و [[moved_to]] ملف اتنقل للفولدر، و [[delete]] اتمسح. عشان كده [[close_write]] هو اللي معناه «اتحفظ»، و [[moved_to]] معاه عشان محررات كتير بتحفظ في ملف مؤقت وبعدين تغيّر اسمه للاسم الحقيقي.

و [[--format '%w%f']] بيخلي كل سطر هو مسار الملف بس: [[%w]] الفولدر و [[%f]] اسم الملف (و [[%e]] اسم الحدث لو عايزه). والسطور دي بتروح بـ pipe لـ [[while read -r f; do ... done]] (درس «while read»): كل سطر بيتقري في [[f]] وتتنفّذ اللي جوه اللوب، واللوب مبيخلصش طول ما inotifywait شغال. و [[case "$f" in *.js) ... ;; esac]] (درس case) بيخلي الأمر يتنفّذ لملفات .js بس. و [[node --check]] بيتأكد إن الملف مفيهوش syntax error من غير ما يشغّله.`,
          example: R`sudo apt install inotify-tools
# جرّب الأول: اطبع كل حدث في src لحد ما تدوس Ctrl+C
inotifywait -m -r src/
# كل ما ملف .js يتحفظ، اتأكد إن مفيهوش syntax error
inotifywait -q -m -r -e close_write,moved_to --exclude '(node_modules|\.git)' --format '%w%f' . |
while read -r f; do
  case "$f" in
    *.js) echo "$(date +%T) $f" && node --check "$f" && echo "OK" ;;
  esac
done`,
          try: R`في فولدر مشروع شغّل الأمر التاني، وافتح ترمنال تاني: احفظ ملف .js سليم، وبعدين ملف فيه غلطة ([[echo "const = ;" > src/bad.js]])، وبعدين ملف .txt، وراقب الترمنال الأول.`,
          ref: [
            { t: R`inotifywait(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/inotifywait.1.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`في ترمنال [[inotifywait -m ~/lab]]، وفي التاني [[echo x > ~/lab/a.txt]] وبعدين [[rm ~/lab/a.txt]].`, done: R`بعد [[Watches established.]] بيطبع سطر لكل حدث بالترتيب: [[CREATE a.txt]] و [[OPEN]] و [[MODIFY]] و [[CLOSE_WRITE,CLOSE]]، وفي الآخر [[DELETE a.txt]]، وكل سطر أوله مسار الفولدر.`, sol: R`~~~bash
# ترمنال ١:
inotifywait -m ~/lab
# ترمنال ٢:
echo x > ~/lab/a.txt
rm ~/lab/a.txt
~~~

~~~text الناتج (اتجرّب)
Setting up watches.
Watches established.
/home/ali/lab/i0/ CREATE a.txt
/home/ali/lab/i0/ OPEN a.txt
/home/ali/lab/i0/ MODIFY a.txt
/home/ali/lab/i0/ CLOSE_WRITE,CLOSE a.txt
/home/ali/lab/i0/ DELETE a.txt
~~~

**ليه كده:** [[>]] واحدة عملت أربع أحداث: [[CREATE]] (الملف اتعمل)، [[OPEN]] (اتفتح)، [[MODIFY]] (اتكتب فيه)، [[CLOSE_WRITE,CLOSE]] (اتقفل بعد كتابة). والـ [[rm]] عمل [[DELETE]]. [[-m]] = فضل شغال (من غيره بيخرج بعد أول حدث). أول كلمة في كل سطر هي الفولدر، وآخر كلمة اسم الملف.

**الغلطة اللي ظهرت في التجربة:** أول مرة حوّلت الناتج لـ [[ev.log]] **جوه نفس الفولدر اللي بيتراقب**. كل سطر بيتكتب في اللوج = حدث [[MODIFY ev.log]] جديد = سطر جديد... في ثانية ونص اتكتب ٢٣٩٢١٧ سطر (7 ميجا). اللوج دايمًا برا الفولدر المراقَب، أو استبعده بـ [[--exclude]].

**على Mac (من الدوكيومنتيشن):** inotify حاجة في كرنل لينكس بس؛ البديل [[fswatch]] ([[brew install fswatch]]).` },
            { lvl: 'تطبيق', t: R`استنى ملف معين يوصل وكمّل بعده: [[inotifywait -e close_write --include 'report\.csv$' ~/lab/inbox && echo "وصل التقرير"]]. من ترمنال تاني اكتب ملف تاني الأول، وبعدين [[report.csv]]. وجرّب كمان [[-t 5]] من غير ما تكتب حاجة.`, done: R`كتابة الملف التاني مبتخلّيهوش يخلص، وأول ما [[report.csv]] يتقفل بيطبع سطره و «وصل التقرير» و [[echo $?]] = 0. ومع [[-t 5]] ومفيش حاجة، بيخرج بعد ٥ ثواني و [[echo $?]] = 2.`, sol: R`~~~bash
mkdir -p ~/lab/inbox
inotifywait -e close_write --include 'report\.csv$' ~/lab/inbox && echo 'وصل التقرير'; echo $?
# من ترمنال تاني:  echo a > ~/lab/inbox/other.csv   وبعدين   echo b > ~/lab/inbox/report.csv
inotifywait -t 5 -e close_write ~/lab/inbox; echo $?
~~~

~~~text الناتج (اتجرّب)
Setting up watches.
Watches established.
/home/ali/lab/inbox/ CLOSE_WRITE,CLOSE report.csv
وصل التقرير
0
Setting up watches.
Watches established.
2
~~~

**ليه كده:** [[-e close_write]] = حدث واحد بس: «ملف اتقفل بعد ما اتكتب»، يعني الكتابة خلصت. [[--include]] بياخد regex على المسار، فـ [[other.csv]] اتجاهل والأمر فضل مستني. [[\.]] لأن [[.]] لوحدها في regex = أي حرف، و [[$]] = آخر الاسم. من غير [[-m]] بيخرج 0 بعد أول حدث مطابق. و [[-t 5]] = timeout: عدّت ٥ ثواني من غير حدث فخرج بـ 2 (وده كود مختلف عن الغلط اللي هو 1، فتقدر تفرّق في سكربت).

**الغلطة الشائعة:** تستنى [[create]] بدل [[close_write]]: [[CREATE]] بيحصل أول ما الملف يتعمل وهو لسه فاضي، فالسكربت يقرا ملف نصه مكتوب.` },
            { lvl: 'تحدي', t: R`باك أب تلقائي: كل ما ملف في [[~/notes]] يتحفظ، يتنسخ لـ [[~/notes-bak]] باسم فيه الوقت ([[$(date +%H%M%S)]])، من غير ملفات [[.swp]] والملفات اللي آخرها [[~]] (ملفات المحررات المؤقتة).`, done: R`تلات حفظات لنفس الملف بينهم ثانية = ٣ نسخ في [[~/notes-bak]] بأسماء مختلفة، و [[touch ~/notes/x.swp]] مبيعملش نسخة. وقفل اللوب بـ Ctrl+C مبيسيبش [[inotifywait]] شغال ([[pgrep inotifywait]] فاضي).`, sol: R`~~~bash notes-bak.sh
#!/usr/bin/env bash
# notes-bak.sh: كل حفظ في ~/notes يتنسخ لـ ~/notes-bak باسم فيه الوقت
mkdir -p ~/notes ~/notes-bak
exec 3< <(inotifywait -q -m -e close_write,moved_to --exclude '(\.swp|~)$' --format '%f' ~/notes)
watcher=$!
trap 'kill "$watcher" 2>/dev/null' EXIT
while read -r f <&3; do
  cp -- ~/notes/"$f" ~/notes-bak/"$__{f%.*}-$(date +%H%M%S).$__{f##*.}"
  echo "اتنسخ: $f"
done
~~~

~~~text الناتج (اتجرّب: ٣ حفظات بينهم ثانية، وبعدين x.swp و y.md~، وبعدين kill للسكربت)
$ cat bak.log
اتنسخ: todo.md
اتنسخ: todo.md
اتنسخ: todo.md
$ ls ~/notes-bak
todo-113403.md
todo-113404.md
todo-113405.md
$ kill $B; pgrep -a inotifywait || echo "مفيش inotifywait فاضل"
مفيش inotifywait فاضل
$ shellcheck notes-bak.sh && echo shellcheck-clean
shellcheck-clean
~~~

**ليه كده:** [[moved_to]] جنب [[close_write]] لأن محررات زي vim و VS Code بتحفظ في ملف مؤقت وبعدين تعمله rename فوق الأصلي. [[--exclude]] regex بيشيل [[.swp]] واللي آخره [[~]]. [[--format '%f']] اسم الملف بس. [[$__{f%.*}]] الاسم من غير الامتداد و [[$__{f##*.}]] الامتداد. التلات حفظات = ٣ نسخ، و [[x.swp]] و [[y.md~]] متنسخوش. لازم ثانية بين الحفظات وإلا الاسم يتكرر ويكتب فوق اللي قبله.

**ليه exec 3< <( ) مش pipe (اتجرّب):** النسخة البسيطة [[inotifywait ... | while ...]] اشتغلت، بس لما قفلت السكربت بـ [[kill]] (مش Ctrl+C) فضل [[inotifywait]] شغال لوحده ([[pgrep]] لقاه). Ctrl+C بيبعت للمجموعة كلها فبيقفلهم سوا، لكن [[kill PID]] بيقفل bash بس. هنا [[$!]] بيدّينا رقم [[inotifywait]] نفسه، و [[trap ... EXIT]] بيقفله مع خروج السكربت بأي طريقة.

**الغلطة الشائعة:** [[trap 'kill 0' EXIT]] كحل سريع: [[kill 0]] بيقتل **مجموعة العمليات كلها**، ولو السكربت اتشغّل من سكربت تاني (مش ترمنال تفاعلي) المجموعة دي فيها الأب كمان. في التجربة الأب اتقتل معاه ([[rc=143]]) ومكمّلش.` },
          ],
          flag: "script",
          mac: ["diff", R`مفيش inotify على الماك. البديل [[brew install fswatch]]: [[fswatch -o src | xargs -n1 -I{} npm test]] بيشغّل الاختبارات مرة مع كل دفعة تغييرات ([[-o]] سطر واحد لكل دفعة بدل سطر لكل ملف).`],
          deep: {
            why: R`كل مرة تحفظ ملف وتروح للترمنال تكتب نفس الأمر (اختبار، build، [[rsync]] للسيرفر) ده شغل ممكن يتعمل لوحده. أدوات زي [[nodemon]] و [[vite]] بتعمل ده جوه مشروع Node، لكن [[inotifywait]] بيخليك تربط أي أمر بأي فولدر، حتى لو ملوش علاقة بـ Node: ملفات Markdown تتحوّل HTML، أو صور تتصغّر أول ما تتحط في فولدر، أو إعدادات Nginx يتعملها test أول ما تتعدّل.`,
            how: R`inotify جزء من kernel لينكس: البرنامج بيقوله «بلّغني بأي تغيير في الفولدر ده»، والـ kernel بيبعتله حدث لحظة ما أي برنامج يكتب أو يمسح أو ينقل ملف هناك. مفيش فحص كل ثانية، فمبياكلش CPU وهو مستني.

كل فولدر بيتراقب محتاج watch واحد، و [[-r]] بيعمل watch لكل فولدر تحت اللي اديته. فولدر فيه node_modules ممكن يبقى جواه عشرات الآلاف من الفولدرات، وفيه حد أقصى للـ watches لكل يوزر ([[/proc/sys/fs/inotify/max_user_watches]]؛ في الأنظمة القديمة كان 8192، والـ kernel الجديد بيحسبه من حجم الرام). عشان كده [[--exclude]] مهم: الفولدرات المستبعدة مبتتراقبش أصلًا.

والـ pipe لـ [[while read]]: inotifywait بيطبع سطر لكل حدث وبيفضل شغال، فاللوب بيفضل مستني السطر الجاي. ولو الأمر اللي جوه اللوب طوّل، الأحداث الجديدة بتستنى في الـ pipe لحد ما يخلص. وعشان كده متشغّلش جوه اللوب حاجة مبتخلصش (زي سيرفر)؛ ده محتاج أداة بتعمل restart زي [[entr -r]] أو [[node --watch]].

ومبيشتغلش على فولدرات الشبكة (NFS و SMB)، ولا على تعديلات برامج ويندوز في [[/mnt/c]] من جوه WSL، لأن التعديل محصلش من خلال الـ kernel ده.`,
            when: R`تشغيل اختبارات أو lint أول ما تحفظ في مشروع مفيهوش watch mode. رفع ملف على السيرفر كل ما يتعدّل: [[rsync]] جوه اللوب. فولدر «inbox» على السيرفر: أول ما ملف يتحط فيه ([[close_write]] أو [[moved_to]]) سكربت يعالجه وينقله. ولو كل اللي عايزه إعادة تشغيل سيرفر Node، [[node --watch app.js]] أبسط.`,
            mistakes: R`مراقبة [[modify]] بدل [[close_write]]، فالأمر يشتغل كذا مرة في الحفظة الواحدة، وساعات على ملف لسه نصه مكتوب. ونسيان [[moved_to]]، فالمحررات اللي بتحفظ بملف مؤقت متتمسكش. و [[-r]] على مشروع فيه node_modules من غير [[--exclude]]. وإن الأمر جوه اللوب يكتب في نفس الفولدر اللي بتراقبه (build بيطلّع ملفات في src مثلًا)، فيعمل حدث جديد، واللوب يلف على نفسه للأبد. ونسيان [[-m]]، فيمسك أول حدث ويخرج.`
          },
          teach: R`## الفكرة

[[inotifywait]] بيطلب من الـ kernel «بلّغني بأي تغيير في الفولدر ده»، ويفضل نايم لحد ما حدث يحصل، فيطبعه في سطر. وانت بتربط السطور دي بأمر. اتجرب في container أوبونتو 24.04 على فولدر [[/proj]] فيه [[src]] و [[src/node_modules]] و [[.git]]، والتعديلات اتعملت من شيل تاني.

---

## ١. [[sudo apt install inotify-tools]]

الباكدج فيه [[inotifywait]] (يستنى أحداث) و [[inotifywatch]] (يعدّها).

---

## ٢. [[inotifywait -m -r src/]]

[[-m]] (monitor) متخرجش بعد أول حدث، و [[-r]] (recursive) راقب كل الفولدرات اللي جوه. وعملت من الشيل التاني: ملف [[a.txt]] ومسحته، وفولدر [[lib]] وجواه [[b.js]]:

~~~text الناتج
Setting up watches.  Beware: since -r was given, this may take a while!
Watches established.
src/ CREATE a.txt
src/ OPEN a.txt
src/ MODIFY a.txt
src/ CLOSE_WRITE,CLOSE a.txt
src/ DELETE a.txt
src/ CREATE,ISDIR lib
src/ OPEN,ISDIR lib
src/ ACCESS,ISDIR lib
src/ CLOSE_NOWRITE,CLOSE,ISDIR lib
src/lib/ CREATE b.js
src/lib/ OPEN b.js
src/lib/ MODIFY b.js
src/lib/ CLOSE_WRITE,CLOSE b.js
~~~

كل سطر ٣ حتت: الفولدر، والحدث، واسم الملف. وكتابة ملف واحد ([[echo hi > a.txt]]) عملت ٤ أحداث:

| الحدث | معناه |
|---|---|
| [[CREATE]] | ملف أو فولدر جديد اتعمل جوه الفولدر |
| [[OPEN]] | برنامج فتح الملف عشان يقرا أو يكتب |
| [[MODIFY]] | اتكتب فيه (ممكن يتكرر كذا مرة في الحفظة الواحدة) |
| [[CLOSE_WRITE]] | اتقفل بعد كتابة: **الحفظ خلص** |
| [[DELETE]] | الملف اتمسح من الفولدر |
| [[ISDIR]] | الحاجة دي فولدر |

ولاحظ: [[lib]] اتعمل **بعد** ما المراقبة بدأت، و [[b.js]] جواه اتمسك برضه: [[-r]] بيضيف الفولدرات الجديدة لوحده.

---

## ٣. السكربت: افحص كل ملف .js أول ما يتحفظ

~~~bash
inotifywait -q -m -r -e close_write,moved_to --exclude '(node_modules|\.git)' --format '%w%f' . |
while read -r f; do
  case "$f" in
    *.js) echo "$(date +%T) $f" && node --check "$f" && echo "OK" ;;
  esac
done
~~~

### الحتة الأولى: inotifywait

| الحتة | معناها |
|---|---|
| [[-q]] | quiet: من غير [[Setting up watches]] |
| [[-m -r]] | فضل شغال، وكل الفولدرات |
| [[-e close_write,moved_to]] | events: الحدثين دول بس. [[moved_to]] ملف اتنقل جوه الفولدر، لأن محررات كتير بتحفظ في ملف مؤقت وبعدين تغيّر اسمه |
| [[--exclude '(node_modules|\.git)']] | regex: أي مسار فيه node_modules أو .git ميتراقبش أصلًا. [[\.]] نقطة حقيقية، و [[|]] أو |
| [[--format '%w%f']] | شكل السطر: [[%w]] الفولدر و [[%f]] اسم الملف، يعني المسار بس |
| [[.]] | الفولدر اللي هنراقبه: الفولدر الحالي اللي انت واقف فيه |
| [[|]] في آخر السطر | pipe، والأمر مكمّل في السطر الجاي |

### الحتة التانية: اللوب

- [[while read -r f; do ... done]]: كل سطر بيوصل من الـ pipe يتحط في المتغير [[f]] ويتنفّذ اللي جوه. و [[-r]] متعاملش [[\]] كرمز خاص. اللوب مبيخلصش طول ما inotifywait شغال.
- [[case "$f" in *.js) ... ;; esac]]: لو المسار بيخلص بـ [[.js]] نفّذ اللي بعد [[)]] لحد [[;;]]، وغير كده ولا حاجة. و [[esac]] هي case بالمقلوب، بتقفلها.
- [[$(date +%T)]] الوقت ساعة:دقيقة:ثانية ([[%T]] = time).
- [[node --check "$f"]]: افحص الـ syntax من غير ما تشغّل الملف.
- [[&&]] بين الأوامر: [[OK]] تتطبع بس لو الفحص نجح.

### اللي حصل

عملت من الشيل التاني: [[app.js]] سليم، و [[bad.js]] فيه [[const = ;]]، و [[notes.txt]]، وملف جوه [[node_modules]]، وملف [[tmp.swp]] اتنقل لـ [[moved.js]]:

~~~text الناتج
08:04:26 ./src/app.js
OK
08:04:26 ./src/bad.js
/proj/src/bad.js:1
const = ;
      ^

SyntaxError: Unexpected token '='
    at internalCompileFunction (node:internal/vm:73:18)
    ...
Node.js v18.19.1
08:04:27 ./src/moved.js
OK
~~~

- [[app.js]]: الوقت والمسار و OK.
- [[bad.js]]: node طبع السطر الغلط و [[^]] تحت الغلطة، ومفيش OK لأن [[&&]] وقفت.
- [[notes.txt]]: مفيش حاجة، [[case]] تجاهله.
- اللي في [[node_modules]]: مفيش حاجة، [[--exclude]] منعه من الأول.
- [[moved.js]]: اتمسك بـ [[moved_to]].

والمسار بيبدأ بـ [[./]] لأننا راقبنا [[.]].

---

## حد الـ watches

كل فولدر بيتراقب بياخد «watch» من رصيد اليوزر:

~~~text الناتج: cat /proc/sys/fs/inotify/max_user_watches
1048576
~~~

الرقم ده على kernel حديث (6.6)؛ على الأنظمة القديمة كان 8192، وساعتها [[-r]] على مشروع فيه node_modules كان بيطلّع [[upper limit on inotify watches reached]]. وده سبب تاني لـ [[--exclude]].

---

## الخلاصة

| عايز | اكتب |
|---|---|
| أتفرج على الأحداث | [[inotifywait -m -r فولدر]] |
| الحفظ بس | [[-e close_write,moved_to]] |
| من غير فولدرات معينة | [[--exclude 'regex']] |
| المسار بس | [[--format '%w%f']] |
| أنفّذ أمر | [[... | while read -r f; do ... done]] |

وعلى الماك مفيش inotify أصلًا (ده جزء من kernel لينكس). البديل [[brew install fswatch]]، و [[fswatch -o src]] بيطبع سطر لكل دفعة تغييرات (من الـ README بتاع fswatch، مش متجرّب هنا).`,
          lines: [
            R`inotifywait مش متسطب افتراضيًا، وبييجي في باكدج اسمها [[inotify-tools]] (معاها كمان [[inotifywatch]] اللي بيعدّ الأحداث). لاحظ إن اسم الباكدج غير اسم الأمر.`,
            R`راقب src وكل اللي جواه ([[-r]])، واطبع كل حدث في سطر وفضل شغال ([[-m]]).`,
            R`راقب الفولدر الحالي من غير رسايل ([[-q]])، على الحفظ ونقل الملفات بس، ومن غير node_modules و .git، واطبع مسار الملف بس. والـ [[|]] في آخر السطر معناه إن الأمر مكمّل في السطر الجاي.`,
            R`[[read -r]] بيقرا سطر واحد (مسار ملف) من الـ pipe ويحطه في المتغير [[f]]، و [[-r]] بتخلي الـ backslash لو موجود في الاسم يتقري زي ما هو. اللوب بيلف مرة لكل ملف اتحفظ.`,
            R`[[case]] بيقارن المسار اللي في [[$f]] بأنماط زي [[*.js]]، عشان ننفّذ حاجة مختلفة حسب امتداد الملف. و [["$f"]] بين علامات تنصيص عشان المسار لو فيه مسافة ميتقسمش.`,
            R`لو .js: اطبع الوقت والمسار، وافحص الـ syntax بـ [[node --check]]، ولو سليم اطبع OK.`,
            R`[[esac]] (case بالمقلوب) بيقفل الـ [[case]]. أي ملف امتداده مش [[.js]] مش هيطابق ولا نمط، فمش هيحصل له حاجة.`,
            R`نهاية اللوب، اللي مبيخلصش طول ما inotifywait شغال.`
          ],
          sol: R`مع كل حفظة لملف .js سليم بيظهر سطر زي [[10:44:32 ./src/app.js]] وتحته [[OK]]. ومع [[bad.js]] بيظهر اسمه، وبعده رسالة node: السطر الغلط وتحته [[^]]، و [[SyntaxError: Unexpected token '=']]، ومفيش OK لأن [[&&]] وقفت. والـ .txt مبيطبعش حاجة لأن [[case]] بيتجاهله، وأي حاجة جوه [[node_modules]] أو [[.git]] مبتوصلش أصلًا. ولو ملف اتحفظ في ملف مؤقت واسمه اتغير بعدين (زي ما محررات كتير بتعمل)، [[moved_to]] بيمسكه.

ولو مفيش أي حاجة بتظهر وانت في WSL والملفات على [[/mnt/c]]، ده متوقع: inotify مبيشوفش تعديلات برامج ويندوز هناك؛ حط المشروع جوه لينكس ([[~/projects]]). ولو ظهر [[upper limit on inotify watches reached]]، شوف [[cat /proc/sys/fs/inotify/max_user_watches]] وزوّده، أو استبعد فولدرات زي node_modules بـ [[--exclude]].`
        },
        {
          cmd: "notify-send و spd-say",
          title: "خلّي الجهاز ينبّهك لما الأمر يخلص",
          desc: R`لو شغّلت حاجة بتاخد وقت (build، أو تسطيب، أو باك أب) وسبت الترمنال، [[notify-send]] بيطلّع إشعار على سطح المكتب، و [[spd-say]] بينطق جملة بصوت، و [[paplay]] بيشغّل صوت. فتعرف إنها خلصت من غير ما تفضل باصص. ده على لينكس بواجهة (desktop) بس، مش على سيرفر.

الفكرة كلها في [[;]]: [[npm run build; notify-send "Build" "finished"]] بيطلّع الإشعار بعد ما الأمر الأول يخلص، نجح أو فشل ([[&&]] بدلها لو عايزه لو نجح بس). و [[$?]] جوه الإشعار بيطبع exit code الأمر اللي قبله، 0 لو نجح (درس [[$?]]). و [[notify-send]] بياخد عنوان وبعده نص: [[-u critical]] (urgency) بيخلي الإشعار يفضل لحد ما تقفله، و [[-i dialog-error]] أيقونة، و [[-t 5000]] مدة الظهور بالمللي ثانية (GNOME غالبًا بيتجاهلها).

على أوبونتو Desktop الحاجات دي غالبًا متسطبة؛ ولو لأ: [[sudo apt install libnotify-bin speech-dispatcher pulseaudio-utils]] (الأولى فيها notify-send، والتانية spd-say، والتالتة paplay). والأصوات الجاهزة في [[/usr/share/sounds/freedesktop/stereo/]] زي [[complete.oga]] و [[bell.oga]]. ومن أوبونتو 22.10 الصوت ماشي على PipeWire، فـ [[pw-play]] بيشغّل نفس الملفات من غير pulseaudio-utils.

و [[~/.bashrc]] بتاع أوبونتو فيه [[alias alert=...]] جاهز: [[sleep 10; alert]] بيطلّع إشعار نصه الأمر نفسه ([[sleep 10]])، بأيقونة ترمنال لو نجح وأيقونة error لو فشل. هو بيقرا [[$?]] الأول، وبعدين بياخد آخر سطر في [[history]] ويشيل منه الرقم و [[; alert]] بـ [[sed]]. وفي المثال فانكشن [[ding]] بتعمل نفس الفكرة بشكل أوضح: [[local rc=$?]] لازم أول حاجة فيها عشان تمسك exit code الأمر اللي قبلها قبل ما أي أمر تاني يغيّره، و [[$*]] كل الكلام اللي اتبعتلها، و [[return $rc]] بترجّع نفس النتيجة. ومتسميهاش [[done]]: دي كلمة محجوزة في bash (بتقفل اللوب)، و [[done() {]] بيطلّع syntax error.

وعلى سيرفر بـ ssh، أو في WSL أو container، مفيش سطح مكتب، و [[notify-send]] هيقولك [[Cannot autolaunch D-Bus without X11 $DISPLAY]]. هناك أبسط حاجة [[printf '\a']]: حرف الجرس (bell)، بيوصل لترمنالك على جهازك حتى عبر ssh، والترمنال بيعمل صوت أو بيعلّم التاب حسب إعداداته.`,
          example: R`sudo apt install libnotify-bin speech-dispatcher pulseaudio-utils
sleep 5; notify-send "Done" "sleep 5 finished"
npm run build; notify-send -u critical "Build" "exit code: $?"
spd-say "build finished"
paplay /usr/share/sounds/freedesktop/stereo/complete.oga
sleep 3; alert
ding() { local rc=$?; notify-send "Finished (exit $rc)" "$*"; printf '\a'; return $rc; }
ls /nope; ding "ls"`,
          try: R`شغّل [[sleep 10; alert]] واعمل minimize للترمنال واستنى. وبعدين حط فانكشن [[ding]] في [[~/.bashrc]] وجرّبها مع أمر بيفشل: [[ls /nope; ding "ls"]]، وبعدها [[echo $?]].`,
          ref: [
            { t: R`notify-send(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/notify-send.1.html" },
            { t: R`spd-say(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/spd-say.1.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`على الديسكتوب: [[sleep 5; notify-send "خلص" "sleep 5"]]، واعمل minimize للترمنال على طول.`, done: R`بعد ٥ ثواني بيظهر إشعار من النظام عنوانه «خلص». (على سيرفر من غير شاشة مش هيظهر حاجة: الأمر ده للديسكتوب.)`, sol: R`~~~bash
sleep 5; notify-send "خلص" "sleep 5"
~~~

~~~text الناتج على جهاز من غير شاشة (اتجرّب في container)
Cannot autolaunch D-Bus without X11 $DISPLAY
~~~

**ليه كده:** [[notify-send]] مبيرسمش حاجة بنفسه: بيبعت رسالة على الـ DBus session لبرنامج الإشعارات بتاع سطح المكتب (GNOME أو KDE)، وهو اللي بيظهر الفقاعة. على سيرفر أو container مفيش DBus session ولا شاشة، فطلع الغلط ده وخرج بـ 1. على الديسكتوب (من الدوكيومنتيشن، ماتجرّبش هنا) بيظهر إشعار عنوانه «خلص» ونصه «sleep 5» بعد ٥ ثواني، حتى لو الترمنال minimized.

**على Mac (من الدوكيومنتيشن):** [[osascript -e 'display notification "sleep 5" with title "خلص"']].

**الغلطة الشائعة:** تستخدمه في cron أو systemd service أو ssh: نفس الغلط بالظبط، لأن مفيش [[DBUS_SESSION_BUS_ADDRESS]] في البيئة دي.` },
            { lvl: 'تطبيق', t: R`حط فانكشن [[ding]] من المثال في [[~/.bashrc]]، وجرّبها بعد أمر ناجح وبعد أمر فاشل: [[true; ding ok]] وبعدين [[false; ding x; echo $?]].`, done: R`الإشعار الأول فيه [[exit 0]] والتاني فيه [[exit 1]]، و [[echo $?]] بعد التاني لسه بيطبع 1، يعني [[ding]] مبتبلعش كود الأمر اللي قبلها، فتقدر تستخدمها في نص [[&&]].`, sol: R`~~~bash ~/.bashrc
ding() {
  local rc=$?
  notify-send "$__{1:-done}" "exit $rc" 2>/dev/null || echo "[ding] $__{1:-done}: exit $rc"
  return $rc
}
~~~

~~~text الناتج (اتجرّب من غير شاشة، فاشتغل الـ fallback)
$ true; ding ok
[ding] ok: exit 0
$ false; ding x; echo $?
[ding] x: exit 1
1
$ false; ding "$(date +%T)"
[ding] 10:48:53: exit 0
~~~

**ليه كده:** [[local rc=$?]] لازم يبقى **أول سطر**: أي أمر قبله كان هيغيّر [[$?]]. و [[return $rc]] بيرجّع نفس الكود، فـ [[false; ding x; echo $?]] لسه 1، وتقدر تكتب [[make; ding build && ./run]]. لو مفيش شاشة [[notify-send]] بيفشل فالـ [[||]] بيطبع في الترمنال بدل ما التنبيه يضيع.

**الغلطة اللي ظهرت في التجربة:** [[ding "$(date +%T)"]] قال [[exit 0]] بعد [[false]]. الـ [[$( )]] في الـ arguments بتتنفّذ **قبل** ما ding تبدأ، وهي اللي بتسيب [[$?]] = 0. استخدم توسيع متغيرات مش أوامر: [[ding "$__{PWD##*/}"]] طلع [[exit 1]] صح.` },
            { lvl: 'تحدي', t: R`سكربت [[wait-up.sh URL]] بيسأل كل ٣ ثواني بـ [[curl -sf]] لحد ما الموقع يرد، وساعتها يعمل [[notify-send -u critical]] و [[spd-say]] ويخرج 0، ولو عدّت ١٠ دقايق يخرج 1 برسالة.`, done: R`السيرفر [[python3 -m http.server 8000]] مقفول، شغّل [[./wait-up.sh http://127.0.0.1:8000]]، وبعدين شغّل السيرفر: في خلال ٣ ثواني بيظهر الإشعار وبتسمع الجملة والسكربت يخلص و [[echo $?]] = 0.`, sol: R`~~~bash wait-up.sh
#!/usr/bin/env bash
# wait-up.sh URL: استنى لحد ما الموقع يرد، بحد أقصى ١٠ دقايق
url="$__{1:?usage: wait-up.sh URL}"
limit="$__{WAIT_LIMIT:-600}"          # ثواني؛ تقدر تصغّره للتجربة
start=$SECONDS
until curl -sf -o /dev/null --max-time 2 "$url"; do
  if (( SECONDS - start >= limit )); then
    echo "الموقع مردّش بعد $limit ثانية: $url" >&2
    exit 1
  fi
  sleep 3
done
echo "الموقع رد بعد $(( SECONDS - start )) ثانية"
notify-send -u critical "الموقع رجع" "$url" 2>/dev/null || true
spd-say "server is up" 2>/dev/null || printf '\a'
~~~

~~~text الناتج (اتجرّب: السيرفر اشتغل بعد ٥ ثواني)
$ ( sleep 5; python3 -m http.server 8000 --bind 127.0.0.1 ) &
$ ./wait-up.sh http://127.0.0.1:8000; echo "rc=$?"
الموقع رد بعد 6 ثانية
rc=0
$ WAIT_LIMIT=6 ./wait-up.sh http://127.0.0.1:8000; echo "rc=$?"     # السيرفر مقفول
الموقع مردّش بعد 6 ثانية: http://127.0.0.1:8000
rc=1
$ ./wait-up.sh; echo "rc=$?"
./wait-up.sh: line 3: 1: usage: wait-up.sh URL
rc=1
~~~

**ليه كده:** [[curl -s]] ساكت، [[-f]] بيخلّي رد زي 404 أو 500 يتحسب فشل (من غيره أي رد = نجاح)، [[--max-time 2]] عشان سيرفر معلّق ميوقفش اللوب. [[until]] = كرر طول ما الأمر فاشل. [[SECONDS]] متغير في bash بيعد الثواني من ساعة ما السكربت بدأ، فمش محتاج [[date]]. الحد بمتغير بيئة [[WAIT_LIMIT]] عشان تجرّب الحالة الفاشلة في ٦ ثواني بدل ١٠ دقايق. الإشعار والصوت بـ [[|| true]] و [[|| printf '\a']] عشان السكربت ميفشلش على جهاز مفيهوش شاشة أو [[spd-say]] (هنا مكانش متسطب، فطلع الـ bell).

**الغلطة الشائعة:** [[sleep 3]] من غير حد أقصى: لو كتبت البورت غلط السكربت هيفضل يلف للأبد وانت فاكر السيرفر لسه بيقوم.` },
          ],
          mac: ["diff", R`مفيش notify-send على الماك. الإشعار: [[osascript -e 'display notification "Build finished" with title "Done"']]، والصوت: [[say "build finished"]] و [[afplay /System/Library/Sounds/Glass.aiff]]. و [[printf '\a']] شغال في كل حتة.`],
          deep: {
            why: R`الأوامر الطويلة بتسرق تركيزك: يا إما تفضل باصص على الترمنال، يا إما تروح تعمل حاجة وترجع بعد نص ساعة تلاقيه خلص من ٢٠ دقيقة، أو وقف من أول دقيقة على error. إشعار أو صوت لحظة ما يخلص بيحل الاتنين، وخصوصًا لو بيقولك نجح ولا فشل.`,
            how: R`[[notify-send]] مبيرسمش الإشعار بنفسه: بيبعت رسالة على D-Bus (قناة بتتكلم بيها برامج سطح المكتب مع بعض) لخدمة الإشعارات بتاعة الواجهة (GNOME Shell في أوبونتو)، وهي اللي بترسمه. عشان كده محتاج جلسة desktop شغالة، ومتغيرات زي [[DISPLAY]] و [[DBUS_SESSION_BUS_ADDRESS]]، ومن غيرهم بيطلّع error.

و [[spd-say]] بيبعت النص لـ speech-dispatcher، وده بيستخدم محرك نطق (غالبًا espeak-ng) ويطلّع الصوت. و [[paplay]] بيشغّل ملف صوت على سيرفر الصوت، و PipeWire بيفهم نفس الطلبات دي.

و [[printf '\a']] أقدم من كل ده: حرف رقمه 7 اسمه BEL، والترمنال لما يستقبله مبيطبعش حاجة وبيعمل تنبيه. ولأنه مجرد حرف في الناتج، بيعدّي في ssh و tmux لحد ترمنالك.

والـ alias [[alert]] فيه حيلة: [[$?]] جوه الـ alias بيتقري لحظة تنفيذه، و [[alert]] جاية بعد [[;]] على طول، فـ [[$?]] هو exit code الأمر اللي قبلها.`,
            when: R`أي حاجة بتاخد أكتر من دقيقة وانت على جهازك: [[docker compose build]]، و [[npm install]] في مشروع كبير، و [[apt upgrade]]، ونسخ ملفات كبيرة. ومع [[watch -g]] أو [[inotifywait]]: «نبّهني لما الملف ده يظهر». وعلى السيرفر جرس [[printf '\a']]، ولو محتاج إشعار حقيقي على الموبايل، طلب [[curl]] لخدمة زي Telegram bot أو ntfy.`,
            mistakes: R`[[أمر && notify-send]] وتستنى إشعار لو فشل، و [[&&]] مبتكمّلش لو فشل؛ استخدم [[;]]. و [[local rc=$?]] مش أول حاجة في الفانكشن، فتمسك exit code أمر جواها. وفانكشن اسمها [[done]]. و notify-send في cron: مفيش جلسة desktop هناك فبيفشل في صمت. وإنك تتعوّد على الإشعارات وتنسى إن السيرفر مفيهوش.`
          },
          teach: R`## الفكرة

الدرس كله قايم على حاجة واحدة: تحط أمر التنبيه **بعد** الأمر الطويل بـ [[;]]، فيتنفّذ أول ما الطويل يخلص. والتنبيه يا إما إشعار على الشاشة ([[notify-send]])، أو صوت بيتكلم ([[spd-say]])، أو صوت جاهز ([[paplay]])، أو جرس الترمنال ([[printf '\a']]).

> الإشعارات والأصوات محتاجة جلسة desktop، والتجربة هنا اتعملت في container أوبونتو 24.04 مفيهوش شاشة ولا صوت. فاللي اتجرب فعلًا: رسالة الـ error من غير desktop، والفانكشن [[ding]] وأرقام الـ exit code، والـ alias بتاع أوبونتو. وشكل الإشعار والصوت نفسه من الـ docs.

---

## ١. [[sudo apt install libnotify-bin speech-dispatcher pulseaudio-utils]]

٣ باكدجات: [[libnotify-bin]] فيه [[notify-send]]، و [[speech-dispatcher]] فيه [[spd-say]]، و [[pulseaudio-utils]] فيه [[paplay]]. على أوبونتو Desktop غالبًا متسطبين.

---

## ٢. [[sleep 5; notify-send "Done" "sleep 5 finished"]]

- [[sleep 5]] الأمر «الطويل» للتجربة.
- [[;]] نفّذ اللي بعدي لما اللي قبلي يخلص، نجح أو فشل.
- [[notify-send "عنوان" "نص"]]: أول كلام بين quotes العنوان (تقيل)، والتاني النص تحته.

على desktop الإشعار بيطلع فوق الشاشة. ومن غير desktop (زي الـ container، أو ssh، أو WSL):

~~~text الناتج
Cannot autolaunch D-Bus without X11 $DISPLAY
~~~

notify-send مبيرسمش الإشعار بنفسه: بيبعت رسالة على D-Bus (القناة اللي برامج الـ desktop بتتكلم بيها) لخدمة الإشعارات، ومفيش هنا لا D-Bus ولا شاشة ([[DISPLAY]] فاضي).

---

## ٣. [[npm run build; notify-send -u critical "Build" "exit code: $?"]]

- [[-u critical]] (urgency): الإشعار يفضل ظاهر لحد ما تقفله، بدل ما يختفي بعد ثواني.
- [[$?]] الـ exit code بتاع آخر أمر خلص، يعني الـ build: [[0]] نجح، وأي رقم تاني فشل. وبيتفك قبل ما notify-send يشتغل، فالرقم بيتكتب في النص.

---

## ٤. [[spd-say "build finished"]]

بيبعت الجملة لـ speech-dispatcher، وهو بينطقها بصوت (غالبًا بمحرك espeak-ng). من الـ docs، مش متجرّب هنا.

## ٥. [[paplay /usr/share/sounds/freedesktop/stereo/complete.oga]]

[[paplay]] (PulseAudio play) بيشغّل ملف صوت. والفولدر ده فيه أصوات النظام الجاهزة، و [[.oga]] صيغة صوت (Ogg). ومن أوبونتو 22.10 الصوت ماشي على PipeWire وبيفهم نفس الطلبات. من الـ docs، مش متجرّب هنا.

---

## ٦. [[sleep 3; alert]]

[[alert]] مش أمر: ده alias جاي جاهز في [[~/.bashrc]] بتاع أوبونتو (بيتنسخ من [[/etc/skel/.bashrc]]):

~~~text الناتج: grep 'alias alert' /etc/skel/.bashrc
alias alert='notify-send --urgency=low -i "$([ $? = 0 ] && echo terminal || echo error)" "$(history|tail -n1|sed -e '\''s/^\s*[0-9]\+\s*//;s/[;&|]\s*alert$//'\'')"'
~~~

شكله صعب، بس هو حتتين:

1. **الأيقونة**: [[$([ $? = 0 ] && echo terminal || echo error)]]. لو الأمر اللي قبل alert نجح ([[$?]] = 0) اطبع [[terminal]]، غير كده [[error]]، والكلمة دي اسم الأيقونة لـ [[-i]].
2. **النص**: [[history|tail -n1]] آخر سطر كتبته (اللي هو [[sleep 3; alert]] برقمه)، و [[sed]] بيشيل منه حاجتين: الرقم اللي في أوله ([[s/^\s*[0-9]\+\s*//]])، و [[; alert]] اللي في آخره ([[s/[;&|]\s*alert$//]]). فاللي فاضل [[sleep 3]].

و [[$?]] بتاعة alert صح لأنها أول حاجة بتتقري بعد [[;]] على طول.

---

## ٧. فانكشن [[ding]]

~~~bash
ding() { local rc=$?; notify-send "Finished (exit $rc)" "$*"; printf '\a'; return $rc; }
~~~

| الحتة | معناها |
|---|---|
| [[ding() { ... }]] | عرّف فانكشن اسمها ding، والـ [[;]] قبل [[}]] لازمة في سطر واحد |
| [[local rc=$?]] | امسك exit code الأمر اللي قبلها، **أول حاجة** قبل ما أي أمر جواها يغيّره. و [[local]] المتغير جوه الفانكشن بس |
| [[notify-send "Finished (exit $rc)" "$*"]] | الإشعار: الرقم في العنوان، و [[$*]] كل الكلام اللي اتبعت للفانكشن في النص |
| [[printf '\a']] | حرف الجرس (BEL، رقمه 7): الترمنال بيعمل صوت أو بيعلّم التاب، وبيعدّي حتى في ssh |
| [[return $rc]] | رجّع نفس الـ exit code، عشان اللي بعدها يعرف الأمر الأصلي نجح ولا لأ |

## ٨. [[ls /nope; ding "ls"]]

في الـ container استبدلت notify-send بفانكشن بتطبع اللي وصلها، عشان نشوف الرقم:

~~~text الناتج
ls: cannot access '/nope': No such file or directory
[notify-send] Finished (exit 2) ls
after ding: 2
~~~

- [[ls]] فشل بـ exit code [[2]] (الملف مش موجود).
- ding مسكت الـ 2 وحطته في العنوان، والنص [[ls]].
- و [[echo $?]] بعد ding طبع [[2]] مش [[0]]: ده شغل [[return $rc]].

وجرس [[printf '\a']] فعلًا حرف واحد:

~~~text الناتج: printf '\a' | od -c
0000000  \a
~~~

[[od -c]] (octal dump) بيعرض الحروف المخفية: حرف واحد اسمه [[\a]] (alert).

### متسميهاش [[done]]

~~~text الناتج: done() { echo hi; }
bash: -c: line 1: syntax error near unexpected token $__btdone'
~~~

[[done]] كلمة محجوزة في bash (بتقفل اللوب)، فمينفعش تبقى اسم فانكشن.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| إشعار بعد أمر | [[أمر; notify-send "عنوان" "نص"]] |
| إشعار يقولك نجح ولا فشل | [[أمر; alert]] أو [[أمر; ding "اسم"]] |
| صوت | [[spd-say "كلام"]] أو [[paplay ملف.oga]] |
| على سيرفر بـ ssh | [[أمر; printf '\a']] |

وعلى الماك مفيش notify-send: الإشعار [[osascript -e 'display notification "Build finished" with title "Done"']]، والصوت [[say "build finished"]] و [[afplay]]، والجرس [[printf '\a']] شغال زي ما هو (من الـ docs، مش متجرّب هنا).`,
          lines: [
            R`بيسطّب التلات أدوات: [[libnotify-bin]] فيها [[notify-send]]، و [[speech-dispatcher]] فيها [[spd-say]]، و [[pulseaudio-utils]] فيها [[paplay]]. أسامي الباكدجات غير أسامي الأوامر، وده اللي بيلخبط.`,
            R`استنى ٥ ثواني، وبعدين ([[;]]) إشعار بعنوان ونص.`,
            R`بعد الـ build، إشعار مهم بيفضل ظاهر، فيه exit code بتاع الـ build.`,
            R`[[spd-say]] بيقول الجملة بصوت عالي من السماعات. مفيد لو انت مش باصص على الشاشة وعايز تعرف إن حاجة طويلة خلصت.`,
            R`[[paplay]] بيشغّل ملف صوت قصير من أصوات النظام اللي جاية مع أوبونتو. أخف من الكلام، وتقدر تحطه بعد أي أمر طويل بـ [[;]].`,
            R`الـ alias الجاهز في أوبونتو: إشعار نصه [[sleep 3]].`,
            R`فانكشن بتاعتك: امسك exit code اللي فات، وإشعار فيه الرقم والكلام اللي اديته لها، وجرس، ورجّع نفس الـ exit code.`,
            R`أمر هيفشل، وبعده ding، فالإشعار هيقول exit 2.`
          ],
          sol: R`بعد ١٠ ثواني بيظهر إشعار فوق الشاشة نصه [[sleep 10]] بأيقونة ترمنال. ومع [[ls /nope; ding "ls"]]: الترمنال بيطبع [[ls: cannot access '/nope': No such file or directory]]، والإشعار عنوانه [[Finished (exit 2)]] ونصه [[ls]]، ومعاه صوت الجرس. و [[echo $?]] بعدها بيطبع [[2]] مش [[0]]، لأن [[ding]] رجّعت نفس الـ exit code بـ [[return $rc]]، فتقدر تكمّل بعدها بـ [[&&]] عادي.

لو مفيش إشعار والترمنال طبع [[Cannot autolaunch D-Bus without X11 $DISPLAY]]، انت في ssh أو WSL أو container، والجرس هو اللي هيوصلك. ولو [[alert]] قالك [[command not found]]، يبقى [[.bashrc]] بتاعك مفيهوش السطر ده (مش أوبونتو أو اتعدّل)، فاستخدم [[ding]]. ولو الإشعار ظهر واختفى وانت مش قاعد، زوّد [[-u critical]].`
        },
        {
          cmd: "fastfetch",
          title: "ملخص الجهاز ولوجو التوزيعة",
          desc: R`[[fastfetch]] بيطبع ملخص الجهاز في لحظة جنب لوجو التوزيعة: نسخة النظام والـ kernel، والمعالج والرام والديسك، والشيل والترمنال، والجهاز شغال بقاله قد إيه. مفيد أول ما تدخل سيرفر أو جهاز جديد، أو لما حد يسألك في issue على GitHub «انت شغال على إيه؟».

هتلاقي شروحات قديمة كتير بتستخدم [[neofetch]]، بس صاحبه أرشف المشروع على GitHub في أبريل 2024 ومبقاش بيتحدّث، وأوبونتو 26.04 شالته من الـ repo. و [[fastfetch]] هو البديل اللي معظم الناس راحتله: مكتوب بـ C فأسرع، وبيتحدّث باستمرار، وفيه [[-c neofetch]] بنفس شكل neofetch القديم.

التسطيب بيختلف حسب نسخة أوبونتو:
• 25.04 وأحدث (زي 26.04 LTS): [[sudo apt install fastfetch]] على طول.
• 24.04 و 22.04: مش في الـ repo الرسمي، فيا إما الـ PPA اللي صفحة المشروع بتقول عليه: [[sudo add-apt-repository ppa:zhangsongcui3371/fastfetch]] وبعدين [[sudo apt install fastfetch]]، يا إما ملف [[fastfetch-linux-amd64.deb]] من صفحة الـ releases على GitHub وتسطّبه بـ [[sudo apt install ./fastfetch-linux-amd64.deb]].
• الماك: [[brew install fastfetch]]، وويندوز: [[winget install fastfetch]].
والـ PPA (Personal Package Archive) repo على Launchpad بيعمله شخص أو فريق، و [[add-apt-repository]] بيضيفه لمصادر apt ويعمل [[apt update]] لوحده؛ يعني انت كده بتثق في صاحبه، فاستخدم بس اللي صفحة المشروع الرسمية بتشاور عليه.

[[--logo none]] من غير لوجو، و [[-l ubuntu_small]] لوجو أصغر ([[--list-logos]] يعرض الأسامي). و [[-s OS:Kernel:Uptime:Memory:Disk]] (structure) بيعرض الأجزاء دي بس وبالترتيب ده، و [[--list-modules]] يعرض كل الأجزاء الموجودة. و [[-c all]] كل حاجة يعرفها، و [[--pipe]] من غير ألوان لو هتحفظ الناتج في ملف.

وعشان متكتبش flags كل مرة: [[fastfetch --gen-config]] بيعمل [[~/.config/fastfetch/config.jsonc]]، وده JSON مسموح فيه تعليقات بـ [[//]]، وجواه لستة [[modules]] تمسح منها اللي مش عايزه. ولو عايزه يظهر مع كل ترمنال جديد، ضيف سطر [[fastfetch]] في آخر [[~/.bashrc]]: أول الملف ده في أوبونتو بيقفل لو الشيل مش تفاعلي، فمش هيبوّظ [[scp]] ولا [[rsync]]. بس خليه صغير، لأن كل ترمنال هيستناه.`,
          example: R`# أوبونتو 24.04 و 22.04 (على 25.04 وأحدث: sudo apt install fastfetch على طول)
sudo add-apt-repository ppa:zhangsongcui3371/fastfetch
sudo apt install fastfetch
fastfetch
fastfetch --logo none -s OS:Kernel:Uptime:CPU:Memory:Disk
fastfetch -l ubuntu_small
fastfetch --gen-config
echo 'fastfetch -l ubuntu_small -s OS:Uptime:Memory:Disk' >> ~/.bashrc`,
          try: R`سطّبه واعرض الملخص الكامل. وبعدين اعمل ملف إعدادات بلوجو صغير وفيه OS و Kernel و Uptime و Memory و Disk بس، وخلّي [[fastfetch]] يظهر مع كل ترمنال جديد.`,
          ref: [
            { t: R`fastfetch (GitHub)`, url: "https://github.com/fastfetch-cli/fastfetch" },
            { t: R`uname(1)`, url: "https://man7.org/linux/man-pages/man1/uname.1.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`اعرض ٣ معلومات بس من غير لوجو: [[fastfetch --logo none -s OS:Kernel:Uptime]].`, done: R`٣ سطور بس بالترتيب: [[OS:]] واسم التوزيعة ونسختها، و [[Kernel:]]، و [[Uptime:]] الجهاز شغال بقاله قد إيه.`, sol: R`~~~bash
fastfetch --logo none -s OS:Kernel:Uptime
~~~

~~~text الناتج (fastfetch 2.73.1، اتجرّب)
OS: Ubuntu 24.04.5 LTS (Noble Numbat) x86_64
Kernel: Linux 6.18.33.2-microsoft-standard-WSL2
Uptime: 1 hour, 20 mins
~~~

**ليه كده:** [[-s]] (أو [[--structure]]) بياخد أسامي الموديولز مفصولة بـ [[:]] وبيعرضهم **بنفس الترتيب**. [[--logo none]] بيشيل الرسمة. الكيرنل هنا كيرنل Docker Desktop على ويندوز (container بيستخدم كيرنل الجهاز اللي شغّاله)، على أوبونتو عادي هتشوف حاجة زي [[6.8.0-51-generic]].

**الغلطة الشائعة:** تكتب الأسامي بمسافات أو فواصل ([[-s OS,Kernel]]): الفاصل [[:]] بس.` },
            { lvl: 'تطبيق', t: R`اعمل ملف إعدادات بـ [[fastfetch --gen-config]]، وسيب في [[modules]] بس OS و Kernel و Uptime و Memory و Disk.`, done: R`الأمر بيطبع مسار الملف اللي عمله (عادةً [[~/.config/fastfetch/config.jsonc]])، و [[fastfetch]] من غير أي خيارات بقى بيعرض الخمس معلومات دول بس.`, sol: R`~~~bash
fastfetch --gen-config
nano ~/.config/fastfetch/config.jsonc      # وسيب modules كده:
~~~

~~~json ~/.config/fastfetch/config.jsonc
{
  "$schema": "https://github.com/fastfetch-cli/fastfetch/raw/master/doc/json_schema.json",
  "modules": [
    "os",
    "kernel",
    "uptime",
    "memory",
    "disk"
  ]
}
~~~

~~~text الناتج (اتجرّب)
$ fastfetch --gen-config
✓ Configuration file generated: $__bt/home/ali/.config/fastfetch/config.jsonc$__bt
* Tip: Use a JSON schema-aware editor for better editing experience
* Documentation: https://github.com/fastfetch-cli/fastfetch/wiki/Configuration
$ fastfetch --logo none
OS: Ubuntu 24.04.5 LTS (Noble Numbat) x86_64
Kernel: Linux 6.18.33.2-microsoft-standard-WSL2
Uptime: 1 hour, 20 mins
Memory: 1019.07 MiB / 15.33 GiB (6%)
Disk (/): 8.62 GiB / 1006.85 GiB (1%) - overlay
~~~

**ليه كده:** [[--gen-config]] بيكتب ملف فيه الإعدادات الافتراضية (34 سطر، فيه قايمة [[modules]] طويلة). القايمة دي هي اللي بتحدد إيه اللي يظهر وبأي ترتيب، فلما سبت خمسة بس، [[fastfetch]] من غير خيارات بقى يعرضهم بس. [[jsonc]] = JSON بيسمح بتعليقات [[//]]. موديول [[disk]] بيطلّع سطر لكل فولدر متركّب (في الـ container طلع سطور زيادة لـ [[/etc/resolv.conf]] ولفولدر متشارك، اتشالوا من الناتج فوق).

**الغلطة الشائعة:** فاصلة زيادة بعد آخر عنصر ([[ "disk", ]]) أو قوس ناقص: fastfetch بيطبع غلط في قراية الملف. لو حصل، امسح الملف واعمل [[--gen-config]] تاني.` },
            { lvl: 'تحدي', t: R`للسكربتات: [[fastfetch --format json -s OS:Memory]] بيطلّع JSON. حوّله بـ [[jq]] لسطر واحد [[RAM: USED / TOTAL GiB]] بأرقام برقم عشري واحد.`, done: R`بيطبع سطر واحد زي [[RAM: 1.8 / 15.3 GiB]]، والأرقام قريبة من [[free -h]]، لأن [[result.used]] و [[result.total]] في الـ JSON بالبايت وانت قسمتهم على 1073741824.`, sol: R`~~~bash
fastfetch --format json -s OS:Memory | jq -r '.[] | select(.type=="Memory") | .result | "\(.used) \(.total)"' \
  | awk '{printf "RAM: %.1f / %.1f GiB\n", $1/2^30, $2/2^30}'
free -h | head -2
~~~

~~~text الناتج (اتجرّب)
RAM: 1.0 / 15.3 GiB
               total        used        free      shared  buff/cache   available
Mem:            15Gi       1.0Gi        14Gi       3.8Mi       541Mi        14Gi
~~~

**ليه كده:** [[--format json]] بيطلّع array، كل عنصر فيه [[type]] (اسم الموديول) و [[result]]. [[select(.type=="Memory")]] بياخد عنصر الرام بس بدل ما تعتمد على ترتيبه. [[result.used]] و [[result.total]] بالبايت، و [[2^30]] = 1073741824 = GiB. و [[printf "%.1f"]] في awk بيثبّت رقم عشري واحد.

**الغلطة اللي ظهرت في التجربة:** أول محاولة كانت كلها في jq بـ [[(.used/1073741824*10|round)/10]]، وطلّعت [[RAM: 1 / 15.3 GiB]]: jq بيطبع 1.0 كـ [[1]] لأنه مبيفرّقش بين الصحيح والعشري. jq مفيهوش printf، فالتنسيق بيتساب لـ awk أو [[printf]] بتاع الشيل.` },
          ],
          mac: ["both", R`[[brew install fastfetch]]، وبيعرض لوجو آبل ونوع الشريحة (زي Apple M2) والـ GPU. والسطر هناك في [[~/.zshrc]].`],
          deep: {
            why: R`لما تدخل سيرفر جديد أو جهاز حد، أول أسئلة: أوبونتو نسخة كام؟ الرام قد إيه؟ الديسك فاضي فيه قد إيه؟ شغال بقاله قد إيه من آخر ريستارت؟ بدل ما تكتب [[lsb_release -a]] و [[free -h]] و [[df -h]] و [[uptime]] ورا بعض، fastfetch بيجاوب في شاشة واحدة. ولما تكتب bug report، الملخص ده هو اللي المطوّرين بيطلبوه.`,
            how: R`fastfetch بيقرا المعلومات من نفس الأماكن اللي الأوامر التانية بتقرا منها، بس مباشرة من غير ما يشغّلها: [[/etc/os-release]] للتوزيعة، و [[/proc/meminfo]] للرام، و [[/proc/cpuinfo]] للمعالج، وقاعدة بيانات dpkg لعدد الباكدجات، ومتغيرات البيئة للشيل والترمنال. عشان كده سريع، وده الفرق الأساسي عن neofetch اللي كان سكربت bash بيشغّل أوامر كتير.

كل سطر في الناتج «module»، و [[-s]] أو لستة [[modules]] في الـ config بتحدد أنهي يظهر وبأي ترتيب. واللوجو بيتختار من [[ID]] اللي في [[/etc/os-release]]، وتقدر تغيّره لأي لوجو من [[--list-logos]] أو ملف نص فيه رسمة بتاعتك.

وملف الـ config بيتقري من [[~/.config/fastfetch/config.jsonc]] لو موجود، والـ flags اللي بتكتبها في الأمر بتغلب اللي في الملف.`,
            when: R`أول ما تدخل VPS جديد، أو بتكتب issue أو بتسأل في جروب ومحتاج تقول جهازك فيه إيه، أو بتتأكد إن ترقية التوزيعة نجحت. وكتحية في أول الترمنال لو عاجبك، بشرط يكون صغير.`,
            mistakes: R`سطر [[neofetch]] من شرح قديم: على 26.04 مش موجود، وحتى لو موجود مبيتحدّثش. و [[add-apt-repository]] لأي PPA تلاقيه في شرح، من غير ما تتأكد إنه من صفحة المشروع الرسمية. و fastfetch كامل في [[.bashrc]] على سيرفر بتدخله بـ ssh كتير، فكل دخلة تستنى وتعدّي شاشة. وإنك تبعت الناتج كامل في مكان عام: فيه اسم اليوزر والجهاز و IP الداخلي ([[Local IP]]).`
          },
          teach: R`## الفكرة

[[fastfetch]] بيقرا معلومات الجهاز من ملفات النظام ([[/etc/os-release]] و [[/proc/meminfo]] وغيرهم) ويطبعها جنب لوجو التوزيعة. اتجرب في container أوبونتو 24.04 كيوزر ali، شغال على Docker فوق WSL، فالـ kernel والمعالج والرام بتوع الجهاز الحقيقي. والناتج تحت بـ [[--pipe]] (من غير ألوان) عشان يتنسخ.

---

## ١. [[sudo add-apt-repository ppa:zhangsongcui3371/fastfetch]]

fastfetch مش في الـ repo الرسمي لأوبونتو 24.04، فبنضيف الـ PPA اللي صفحة المشروع بتشاور عليه:

| الحتة | معناها |
|---|---|
| [[add-apt-repository]] | ضيف مصدر باكدجات لـ apt (في باكدج [[software-properties-common]]) |
| [[ppa:]] | Personal Package Archive: repo على Launchpad بيعمله شخص أو فريق |
| [[zhangsongcui3371/fastfetch]] | صاحب الـ PPA / اسمه |

~~~text الناتج (آخر سطور)
Description:
Fastfetch is a neofetch-like tool for fetching system information and displaying them in a pretty way.

https://github.com/fastfetch-cli/fastfetch
More info: https://launchpad.net/~zhangsongcui3371/+archive/ubuntu/fastfetch
Adding repository.
~~~

بيعرض وصف الـ PPA (من غير [[-y]] بيستناك تدوس Enter)، ويضيفه، ويعمل [[apt update]] لوحده.

## ٢. [[sudo apt install fastfetch]]

~~~text الناتج (آخر سطور)
Unpacking fastfetch (2.69.0~noble) ...
Setting up fastfetch (2.69.0~noble) ...
~~~

[[~noble]] يعني النسخة دي مبنية لأوبونتو 24.04 (اسمه Noble Numbat). وعلى 25.04 وأحدث الخطوة ١ مش محتاجاها.

---

## ٣. [[fastfetch]]

~~~text الناتج (من غير اللوجو)
ali@server
----------
OS: Ubuntu 24.04.5 LTS (Noble Numbat) x86_64
Kernel: Linux 6.6.87.2-microsoft-standard-WSL2
Uptime: 1 hour, 30 mins
Packages: 832 (dpkg)
Shell: bash 5.2.21
Terminal: xterm
CPU: AMD Ryzen 9 5900HX (16) @ 3.29 GHz
GPU 1: AMD Radeon(TM) Graphics (495.77 MiB) [Integrated]
GPU 2: NVIDIA GeForce RTX 3070 Laptop GPU (7.83 GiB) [Discrete]
Memory: 996.66 MiB / 15.33 GiB (6%)
Swap: 0 B / 4.00 GiB (0%)
Disk (/): 14.95 GiB / 1006.85 GiB (1%) - overlay
Local IP (eth0): 172.17.0.2/16
Locale: C.UTF-8
~~~

كل سطر اسمه **module**:

| السطر | معناه |
|---|---|
| [[ali@server]] | اليوزر @ اسم الجهاز |
| [[OS]] | التوزيعة ونسختها، و [[x86_64]] نوع المعالج (64-bit Intel/AMD) |
| [[Kernel]] | نسخة الـ kernel. [[microsoft-standard-WSL2]] لأنه شغال على WSL؛ على جهاز عادي بيخلص بـ [[generic]] |
| [[Packages]] | عدد الباكدجات المتسطبة ([[dpkg]] مدير باكدجات أوبونتو) |
| [[CPU ... (16)]] | المعالج، و 16 عدد الـ logical processors |
| [[Memory]] | المستخدم / الكلي، و [[MiB]] و [[GiB]] بالـ 1024 |
| [[Disk (/)]] | الديسك اللي عليه [[/]]: المستخدم / الكلي، ونوع الـ filesystem ([[overlay]] بتاع Docker) |
| [[Local IP]] | الـ IP الداخلي. خد بالك منه لو هتنشر الناتج |

---

## ٤. [[fastfetch --logo none -s OS:Kernel:Uptime:CPU:Memory:Disk]]

[[--logo none]] من غير لوجو، و [[-s]] (structure) الـ modules دي بس وبالترتيب ده، مفصولين بـ [[:]]:

~~~text الناتج
OS: Ubuntu 24.04.5 LTS (Noble Numbat) x86_64
Kernel: Linux 6.6.87.2-microsoft-standard-WSL2
Uptime: 1 hour, 30 mins
CPU: AMD Ryzen 9 5900HX (16) @ 3.29 GHz
Memory: 997.11 MiB / 15.33 GiB (6%)
Disk (/): 14.95 GiB / 1006.85 GiB (1%) - overlay
~~~

(وكان فيه سطر [[Disk]] تاني لملف [[/etc/resolv.conf]] اللي Docker بيركّبه في الـ container؛ على جهاز عادي مش هيظهر.)

---

## ٥. [[fastfetch -l ubuntu_small]]

[[-l]] (logo) لوجو باسمه، و [[--list-logos]] بيعرض الأسامي:

~~~text الناتج (مع -s OS:Uptime)
       ..;,; .,;,.        OS: Ubuntu 24.04.5 LTS (Noble Numbat) x86_64
    .,lool: .ooooo,       Uptime: 1 hour, 30 mins
   ;oo;:    .coool.
 ....         ''' ,l;
:oooo,            'oo.
looooc            :oo'
 '::'             ,oo:
   ,.,       .... co,
    lo:;.   :oooo; .
     ':ooo; cooooc
        '''  ''''
~~~

---

## ٦. [[fastfetch --gen-config]]

~~~text الناتج
✓ Configuration file generated: /home/ali/.config/fastfetch/config.jsonc
~~~

ملف JSONC (JSON بتعليقات [[//]]) فيه لستة [[modules]] بالترتيب الافتراضي، تمسح منها اللي مش عايزه. ولو الملف موجود بيرفض: [[Error: file ... exists. Please remove it before generating a new one]].

> لقيت في التجربة إن لو فولدر [[~/.config]] نفسه مش موجود (يوزر جديد على سيرفر)، fastfetch بيعمل الملف في [[~/fastfetch/config.jsonc]] بدل [[~/.config/fastfetch]]، وبعدين مبيقراهوش. اعمل [[mkdir -p ~/.config]] الأول.

---

## ٧. [[echo 'fastfetch -l ubuntu_small -s OS:Uptime:Memory:Disk' >> ~/.bashrc]]

[[>>]] يضيف السطر في آخر [[.bashrc]]، فيتنفّذ مع كل ترمنال تفاعلي جديد.

---

## الحل (solCode)

~~~bash
mkdir -p ~/.config/fastfetch
cat > ~/.config/fastfetch/config.jsonc <<'EOF'
{
  "$schema": "https://github.com/fastfetch-cli/fastfetch/raw/master/doc/json_schema.json",
  "logo": { "source": "ubuntu_small" },
  // الأجزاء اللي هتظهر، بالترتيب
  "modules": ["title", "separator", "os", "kernel", "uptime", "memory", "disk"]
}
EOF
fastfetch
~~~

- [[cat > ملف <<'EOF' ... EOF]] (heredoc): كل السطور لحد [[EOF]] تتكتب في الملف، والـ quotes حوالين [[EOF]] بتمنع الشيل يفك أي [[$]] جوه (زي [[$schema]]).
- [[$schema]] رابط وصف الملف، عشان المحرر يكمّلك ويصحّحك.
- [[logo.source]] اللوجو.
- [[// ...]] تعليق، مسموح لأن الملف JSONC مش JSON عادي.
- [[modules]] السطور بالترتيب: [[title]] هو [[ali@server]]، و [[separator]] الخط اللي تحته.

~~~text الناتج: fastfetch
       ..;,; .,;,.        ali@server
    .,lool: .ooooo,       ----------
   ;oo;:    .coool.       OS: Ubuntu 24.04.5 LTS (Noble Numbat) x86_64
 ....         ''' ,l;     Kernel: Linux 6.6.87.2-microsoft-standard-WSL2
:oooo,            'oo.    Uptime: 1 hour, 30 mins
looooc            :oo'    Memory: 998.30 MiB / 15.33 GiB (6%)
 '::'             ,oo:    Disk (/): 14.95 GiB / 1006.85 GiB (1%) - overlay
~~~

---

## [[uname]]: النظام والـ kernel في سطر

~~~text اتشغّل فعلًا: تشغيلة واحدة (container أوبونتو 24.04 فيه sshd و plocate و locale en_US.UTF-8، كيوزر ali)
ali@lab:~/x$ uname; uname -s -r -m
Linux
Linux 6.18.33.2-microsoft-standard-WSL2 x86_64
ali@lab:~/x$ uname -n; hostname
lab
lab
ali@lab:~/x$ uname -a
Linux lab 6.18.33.2-microsoft-standard-WSL2 #1 SMP PREEMPT_DYNAMIC Thu Jun 18 21:54:43 UTC 2026 x86_64 x86_64 x86_64 GNU/Linux
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[uname -s -r -m]] | اسم الـ kernel ([[Linux]]) ونسخته ورقم المعمارية ([[x86_64]]، أو [[aarch64]] على ARM). المعمارية أول حاجة تبص عليها قبل ما تنزّل binary |
| [[uname -n]] | اسم الجهاز، زي [[hostname]] |
| [[uname -a]] | كله مرة واحدة. لاحظ إن الـ kernel هنا بتاع جهاز الـ Docker نفسه ([[microsoft-standard-WSL2]]) مش أوبونتو: الـ container بيشارك الـ kernel مع الجهاز اللي شغّاله، فـ [[uname -r]] جوه container مش بيقولك نسخة التوزيعة. للتوزيعة: [[cat /etc/os-release]] |

## الخلاصة

| عايز | اكتب |
|---|---|
| تسطيب على 24.04 | الـ PPA ثم [[apt install fastfetch]] |
| الملخص كله | [[fastfetch]] |
| أجزاء معينة | [[-s OS:Kernel:Memory]] |
| من غير لوجو / لوجو صغير | [[--logo none]] / [[-l ubuntu_small]] |
| ملف إعدادات | [[fastfetch --gen-config]] |

وعلى الماك [[brew install fastfetch]] ونفس الـ flags، وبيعرض لوجو آبل ونوع الشريحة، والسطر بيتحط في [[~/.zshrc]] (من صفحة المشروع، مش متجرّب هنا).`,
          lines: [
            R`ضيف الـ PPA بتاع المشروع (وده بيعمل apt update لوحده).`,
            R`بعد ما الـ PPA اتضاف، apt بقى يعرف يجيب fastfetch منه فبيسطّب أحدث نسخة. من غير الخطوة اللي فاتت، النسخة اللي في مستودعات أوبونتو ممكن تبقى قديمة أو مش موجودة.`,
            R`من غير أي options بيطبع ملخص الجهاز كله: التوزيعة والـ kernel والمعالج والرام والديسك ومدة التشغيل وغيرهم، وجنبه لوجو التوزيعة بالألوان.`,
            R`من غير لوجو، والأجزاء دي بس بالترتيب ده.`,
            R`[[-l]] = logo: بيختار شكل اللوجو، و [[ubuntu_small]] نسخة صغيرة من لوجو أوبونتو، فالملخص ياخد سطور أقل وميملاش الشاشة.`,
            R`اعمل ملف إعدادات فيه كل الأجزاء الافتراضية تعدّل فيه.`,
            R`خلّي نسخة صغيرة منه تظهر مع كل ترمنال جديد.`
          ],
          sol: R`[[fastfetch]] بيطبع لوجو أوبونتو على الشمال، وعلى اليمين [[ali@laptop]] وتحته خط، وبعدين سطور زي دي (ده ناتج حقيقي من أوبونتو 24.04 شغال جوه Docker على WSL، والأرقام عندك هتختلف):
[[OS: Ubuntu 24.04.5 LTS (Noble Numbat) x86_64]]
[[Kernel: Linux 6.6.87.2-microsoft-standard-WSL2]]
[[Uptime: 20 mins]]
[[Packages: 404 (dpkg)]]
[[Shell: bash 5.2.21]]
[[CPU: AMD Ryzen 9 5900HX (16) @ 3.29 GHz]]
[[Memory: 930.13 MiB / 15.33 GiB (6%)]]
[[Disk (/): 14.29 GiB / 1006.85 GiB (1%) - overlay]]
وفي الآخر مربعات ألوان الترمنال. على جهاز عادي الـ Kernel بيخلص بـ [[generic]] والديسك [[ext4]]، وعلى Desktop هتلاقي كمان سطور للشاشة والواجهة (GNOME) والخط.

بالملف اللي تحت، [[fastfetch]] لوحده بيطبع اللوجو الصغير وجنبه [[ali@laptop]] والـ ٥ سطور دول بس (ولو ضفت سطر المثال في [[.bashrc]] قبل كده، امسحه عشان ميطبعش مرتين). ولو [[--gen-config]] قالك إن الملف [[exists]]، يبقى عملته قبل كده: عدّله أو امسحه الأول. ولو [[add-apt-repository]] مش موجود: [[sudo apt install software-properties-common]].`,
          solCode: R`mkdir -p ~/.config/fastfetch
cat > ~/.config/fastfetch/config.jsonc <<'EOF'
{
  "$schema": "https://github.com/fastfetch-cli/fastfetch/raw/master/doc/json_schema.json",
  "logo": { "source": "ubuntu_small" },
  // الأجزاء اللي هتظهر، بالترتيب
  "modules": ["title", "separator", "os", "kernel", "uptime", "memory", "disk"]
}
EOF
fastfetch
echo 'fastfetch' >> ~/.bashrc`
        }
      ]
    }
]);
