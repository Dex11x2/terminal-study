// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "الشروط",
      l: 3,
      n: "",
      projects: [
        { lvl: 'صغير', t: R`أدواتي موجودة؟`, what: R`[[check-tools.sh]] فيه لستة أدوات بتحتاجها (git و curl و tar و ssh مثلًا)، ولكل واحدة [[command -v]] وبعدها [[$?]] (درس ١)، ويطبع ok أو missing جنب الاسم، ويخرج 1 لو فيه ناقص (درس ٥).`, done: R`لو زوّدت [[nosuchtool]] للستة بيطبع سطر missing واحد و [[echo $?]] بيطبع 1، ولو شلته 0. و [[bash check-tools.sh && echo ready]] بيطبع ready بس لما كله موجود.`, sol: R`~~~bash check-tools.sh
#!/usr/bin/env bash
# check-tools.sh: are the tools I need installed? exit 0 = all there, 1 = something missing
TOOLS="git curl tar ssh"
missing=0
for t in $TOOLS; do
  command -v "$t" > /dev/null
  if [ $? -eq 0 ]; then
    printf '%-10s ok\n' "$t"
  else
    printf '%-10s missing\n' "$t"
    missing=1
  fi
done
exit $missing
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04 فيه git و curl و tar و ssh، يوزر ali)
$ bash check-tools.sh; echo $?
git        ok
curl       ok
tar        ok
ssh        ok
0
$ sed -i 's/^TOOLS="git curl tar ssh"/TOOLS="git curl tar ssh nosuchtool"/' check-tools.sh
$ bash check-tools.sh; echo $?
git        ok
curl       ok
tar        ok
ssh        ok
nosuchtool missing
1
$ bash check-tools.sh && echo ready
git        ok
curl       ok
tar        ok
ssh        ok
nosuchtool missing
$ sed -i 's/ nosuchtool//' check-tools.sh
$ bash check-tools.sh && echo ready
git        ok
curl       ok
tar        ok
ssh        ok
ready
~~~

**هتشوف إيه:** الأربع أدوات قدام كل واحدة ok و exit 0. لما زوّدنا [[nosuchtool]] للستة طلع سطر missing واحد والكود 1، و [[&& echo ready]] مطبعش ready. ولما شلناه رجعت ready.

**كل جزء بيعمل إيه:**
- **[[TOOLS="git curl tar ssh"]]:** اللستة في مكان واحد فوق، فتزوّد أو تشيل من غير ما تلمس باقي السكربت.
- **[[for t in $TOOLS]]:** بيلف على الكلمات واحدة واحدة ([[$TOOLS]] من غير تنصيص هنا مقصود عشان تتقسم على المسافات؛ هتشوف اللوب بالتفصيل في وحدة «اللوب والفانكشنز»).
- **[[command -v "$t" > /dev/null]]:** بيدوّر على الأمر في الـ PATH (والـ builtins)، ويخرج 0 لو لقاه و 1 لو لأ. رمينا الناتج (المسار) لأن اللي يهمنا الكود بس.
- **[[if [ $? -eq 0 ]]]:** على طول بعد command -v، قبل أي أمر تاني (درس [[$?]]).
- **[[printf '%-10s ok\n']]:** الاسم في عمود عرضه 10، فالـ ok والـ missing تحت بعض.
- **[[missing=1]] و [[exit $missing]]:** السكربت بيكمّل يفحص كل الأدوات (عشان تشوف كل الناقص مرة واحدة)، وفي الآخر بيخرج 1 لو فيه حاجة ناقصة.

**الغلطة اللي حصلت:** حطينا [[echo "checking $t..."]] بين command -v و [[$?]] عشان نشوف السكربت ماشي فين. [[$?]] بقى بتاع echo (نجح دايمًا)، فـ [[nosuchtool]] طلع ok:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ cat bad-check.sh
#!/usr/bin/env bash
for t in git nosuchtool; do
  command -v "$t" > /dev/null
  echo "checking $t..."
  if [ $? -eq 0 ]; then echo "$t ok"; else echo "$t missing"; fi
done
$ bash bad-check.sh
checking git...
git ok
checking nosuchtool...
nosuchtool ok
~~~

لو محتاج الـ echo حطه **قبل** command -v، أو اكتبها [[if command -v "$t" > /dev/null; then]] من غير [[$?]] خالص.` },
        { lvl: 'صغير', t: R`النسخة كفاية؟`, what: R`[[need-bash.sh MIN]]: بياخد نسخة زي [[4.0]] ويطلّع major و minor من [[$BASH_VERSION]] بـ =~ و BASH_REMATCH (درس ٣)، ويقارن بـ [[-gt]] و [[-eq]] (درس ٢). ده اللي بتحتاجه قبل ما تستخدم [[declare -A]].`, done: R`على أوبونتو 24.04 (bash 5.2) [[bash need-bash.sh 4.0; echo $?]] بيطبع 0، و [[9.0]] بيطبع رسالة فيها النسختين و 1، و [[abc]] بيطبع Usage و 2. وعلى bash 3.2 بتاع الماك [[4.0]] بيطلع 1.`, sol: R`~~~bash need-bash.sh
#!/usr/bin/env bash
# need-bash.sh MIN: 0 = this bash is MIN (like 4.0) or newer, 1 = older, 2 = bad usage
if [[ ! $1 =~ ^([0-9]+)\.([0-9]+)$ ]]; then
  echo "Usage: need-bash.sh MAJOR.MINOR (like 4.0)" >&2
  exit 2
fi
want_major=$__{BASH_REMATCH[1]}
want_minor=$__{BASH_REMATCH[2]}

[[ $BASH_VERSION =~ ^([0-9]+)\.([0-9]+) ]]
have_major=$__{BASH_REMATCH[1]}
have_minor=$__{BASH_REMATCH[2]}

if [ "$have_major" -gt "$want_major" ]; then
  exit 0
elif [ "$have_major" -eq "$want_major" ] && [ "$have_minor" -ge "$want_minor" ]; then
  exit 0
fi
echo "need bash $1 or newer, this is $BASH_VERSION" >&2
exit 1
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، bash 5.2، يوزر ali)
$ echo $BASH_VERSION
5.2.21(1)-release
$ bash need-bash.sh 4.0; echo $?
0
$ bash need-bash.sh 5.2; echo $?
0
$ bash need-bash.sh 9.0; echo $?
need bash 9.0 or newer, this is 5.2.21(1)-release
1
$ bash need-bash.sh abc; echo $?
Usage: need-bash.sh MAJOR.MINOR (like 4.0)
2
~~~

ونفس السكربت على bash 3.2 (نفس النسخة اللي على الماك) في image الرسمية [[bash:3.2]]، ومعاه ليه [[4.0]] بالذات: [[declare -A]] مش موجودة هناك:

~~~text اتشغّل فعلًا (docker run bash:3.2، نفس التشغيلة)
$ echo $BASH_VERSION
3.2.57(1)-release
$ bash need-bash.sh 4.0; echo $?
need bash 4.0 or newer, this is 3.2.57(1)-release
1
$ bash need-bash.sh 3.2; echo $?
0
$ cat assoc.sh; bash assoc.sh; echo $?
declare -A seen
assoc.sh: line 1: declare: -A: invalid option
declare: usage: declare [-afFirtx] [-p] [name[=value] ...]
2
~~~

**هتشوف إيه:** على 5.2: [[4.0]] و [[5.2]] بيدوا 0، و [[9.0]] رسالة فيها النسختين و 1، و [[abc]] Usage و 2. على 3.2: [[4.0]] بيدي 1 و [[3.2]] بيدي 0.

**كل جزء بيعمل إيه:**
- **[[^([0-9]+)\.([0-9]+)$]]:** النسخة المطلوبة لازم تبقى رقم نقطة رقم بالظبط، والقوسين بيطلّعوا الاتنين في [[BASH_REMATCH]]. لو مطابقتش: Usage و 2.
- **نحفظ في [[want_major]] و [[want_minor]] على طول:** لأن الـ [[=~]] اللي بعده هيكتب على [[BASH_REMATCH]].
- **[[$BASH_VERSION =~ ^([0-9]+)\.([0-9]+)]]:** النسخة شكلها [[5.2.21(1)-release]]، والـ regex من غير [[$]] في الآخر بياخد أول رقمين بس.
- **المقارنة على مرحلتين:** major أكبر يبقى تمام على طول. major زي بعض: ساعتها بس نقارن minor بـ [[-ge]]. كل ده بـ [[-gt]] و [[-eq]] (أرقام) مش [[>]].

**الغلطة الشائعة:** تقارن النسخ كنص كامل بـ [[[[ $v > 4.0 ]]]]. المقارنة الأبجدية بتقرا حرف حرف، فـ [[4.10]] طلعت أقدم من [[4.9]] و [[5.2]] أحدث من [[10.0]]:

~~~text اتشغّل فعلًا (نفس الكونتينر، ترمنال bash)
$ [[ 4.10 > 4.9 ]] && echo newer || echo older
older
$ [[ 5.2 > 10.0 ]] && echo newer || echo older
newer
~~~

عشان كده كل جزء من النسخة بيتقارن كرقم لوحده.` },
        { lvl: 'متوسط', t: R`فاحص ملف .env`, what: R`[[env-check.sh FILE KEY...]]: لكل KEY يتأكد إنه موجود وقيمته مش فاضية ([[grep -qE "^$KEY=.+"]])، وبـ case على اسم الـ key يفحص الشكل: [[PORT]] رقم من 1 لـ 65535، و [[*_URL]] بيبدأ بـ http أو https، و [[*_EMAIL]] فيه [[@]] (دروس ٢ و ٣ و ٤). والـ exit codes بمعنى (درس ٥).`, done: R`ملف فيه [[PORT=abc]] بيطبع [[bad PORT: abc]]، و key ناقص بيطبع [[missing: KEY]]، وفي الحالتين exit 1. ملف سليم exit 0 من غير ولا سطر، ومن غير arguments Usage و 2. والسكربت عمره ما بيطبع قيمة سر.`, sol: R`~~~bash env-check.sh
#!/usr/bin/env bash
# env-check.sh FILE KEY...: 0 = every KEY is set and looks right, 1 = missing or bad, 2 = bad usage
if [[ $# -lt 2 ]]; then
  echo "Usage: env-check.sh FILE KEY..." >&2
  exit 2
fi
FILE=$1
shift
if [[ ! -r $FILE ]]; then
  echo "cannot read $FILE" >&2
  exit 2
fi
bad=0
for KEY in "$@"; do
  if ! grep -qE "^$KEY=.+" "$FILE"; then
    echo "missing: $KEY"
    bad=1
    continue
  fi
  val=$(grep -E "^$KEY=" "$FILE" | tail -n 1 | cut -d= -f2-)
  val=$__{val%\"}; val=$__{val#\"}        # PORT="8080" -> 8080
  case $KEY in
    PORT)
      if [[ ! $val =~ ^[0-9]+$ ]] || (( 10#$val < 1 || 10#$val > 65535 )); then
        echo "bad PORT: $val"
        bad=1
      fi
      ;;
    *_URL)
      if [[ ! $val =~ ^https?:// ]]; then
        echo "bad $KEY: must start with http:// or https://"
        bad=1
      fi
      ;;
    *_EMAIL)
      if [[ $val != *@* ]]; then
        echo "bad $KEY: no @"
        bad=1
      fi
      ;;
  esac
done
exit $bad
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ bad.env فيه PORT=abc و API_URL بـ ftp و ADMIN_EMAIL من غير @، و good.env سليم، والاتنين فيهم DB_PASSWORD=s3cr3t-Lab)
$ bash env-check.sh bad.env PORT API_URL ADMIN_EMAIL DB_PASSWORD SECRET_KEY; echo $?
bad PORT: abc
bad API_URL: must start with http:// or https://
bad ADMIN_EMAIL: no @
missing: SECRET_KEY
1
$ bash env-check.sh good.env PORT API_URL ADMIN_EMAIL DB_PASSWORD; echo $?
0
$ bash env-check.sh; echo $?
Usage: env-check.sh FILE KEY...
2
$ bash env-check.sh nope.env PORT; echo $?
cannot read nope.env
2
$ bash env-check.sh bad.env PORT API_URL ADMIN_EMAIL DB_PASSWORD SECRET_KEY | grep -c s3cr3t
0
~~~

**هتشوف إيه:** الملف البايظ: سطر لكل مشكلة و exit 1. السليم: ولا سطر و 0. من غير arguments: Usage و 2، وملف مش موجود 2. وآخر سطر بيعدّ كلمة [[s3cr3t]] في الناتج: 0، يعني ولا قيمة سر اتطبعت.

**كل جزء بيعمل إيه:**
- **[[FILE=$1; shift]]:** بعد [[shift]] الـ [[$@]] فيها الـ keys بس.
- **[[grep -qE "^$KEY=.+"]]:** السطر لازم يبدأ بالاسم بالظبط ([[^]]، فـ [[MY_PORT]] متتحسبش [[PORT]]) وبعد [[=]] حرف واحد على الأقل ([[.+]])، فـ [[KEY=]] الفاضي = missing.
- **[[tail -n 1 | cut -d= -f2-]]:** لو الـ key متكرر بناخد آخر واحد (زي ما أغلب الأدوات بتعمل)، و [[-f2-]] = كل اللي بعد أول [[=]]، عشان قيمة فيها [[=]] (زي base64) متتقطعش.
- **[[val=$__{val%\"}; val=$__{val#\"}]]:** بيشيل علامة تنصيص من الآخر ومن الأول لو موجودة ([[PORT="8080"]]).
- **[[case $KEY in]]:** الفحص حسب **اسم** الـ key: [[PORT)]] بالظبط، و [[*_URL)]] أي اسم بيخلص بـ [[_URL]]، و [[*_EMAIL)]]. والـ keys التانية (زي [[DB_PASSWORD]]) بيتفحص وجودها بس.
- **PORT:** [[=~ ^[0-9]+$]] الأول، وبعدها بس [[(( ))]] للرينج (لو مش رقم الـ [[||]] بيقف قبل الحساب).
- **مبيطبعش قيم الأسرار:** رسالة الـ URL بتقول القاعدة مش القيمة، لأن URL ممكن يبقى فيه باسورد ([[https://user:pass@...]]). البورت بس بيتطبع لأنه مش سر.

**الغلطة اللي حصلت:** النسخة الأولى مكانش فيها سطر شيل التنصيص، وملفات .env كتير مكتوبة [[PORT="8080"]]. الـ regex شاف [["8080"]] بالعلامات فقال bad مع إن البورت سليم:

~~~text اتشغّل فعلًا (نفس الكونتينر: env-check.v1.sh هي النسخة من غير السطر)
$ cat quoted.env
PORT="8080"
$ bash env-check.v1.sh quoted.env PORT; echo $?
bad PORT: "8080"
1
$ bash env-check.sh quoted.env PORT; echo $?
0
~~~` },
        { lvl: 'متوسط', t: R`حارس قبل الـ commit`, what: R`[[.git/hooks/pre-commit]] (و [[chmod +x]]): لكل ملف في [[git diff --cached --name-only]] بـ case على الاسم يرفض [[.env]] و [[*.pem]] و [[id_rsa*]]، وبـ if يرفض أي ملف أكبر من 1M، ويطبع السبب ويخرج 1 عشان git يوقف الـ commit (دروس ٢ و ٤ و ٥).`, done: R`[[git add .env && git commit -m test]] بيطبع السبب والـ commit مبيتعملش ([[git log]] زي ما هو). ملف عادي بيعدّي. و [[git commit --no-verify]] بيعدّي الحارس (عشان تعرف إنه حماية مش قفل).`, sol: R`~~~bash .git/hooks/pre-commit
#!/usr/bin/env bash
# pre-commit: refuse secrets and big files before they enter the history
bad=0
while IFS= read -r f; do
  case $__{f##*/} in
    .env.example) ;;                      # the template is meant to be committed
    .env|.env.*|*.pem|id_rsa*)
      echo "pre-commit: refusing $f (looks like a secret)" >&2
      bad=1
      continue
      ;;
  esac
  size=$(git cat-file -s ":$f")          # the staged copy, not the file on disk
  if (( size > 1048576 )); then
    echo "pre-commit: refusing $f ($size bytes, over 1M)" >&2
    bad=1
  fi
done < <(git diff --cached --name-only --diff-filter=ACMR)   # added/copied/modified/renamed only
if (( bad )); then
  echo "pre-commit: commit stopped (git commit --no-verify skips this check)" >&2
fi
exit $bad
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، git 2.43، repo تجربة اسمه shop، يوزر ali)
$ git init -q shop && cd shop
$ chmod +x .git/hooks/pre-commit
$ echo "print(1)" > app.py; git add app.py; git commit -qm "app"; git log --oneline
7ddaa09 app
$ echo "DB_PASSWORD=s3cr3t-Lab" > .env; git add .env; git commit -m test; echo "exit=$?"
pre-commit: refusing .env (looks like a secret)
pre-commit: commit stopped (git commit --no-verify skips this check)
exit=1
$ git log --oneline
7ddaa09 app
$ git restore --staged .env
$ head -c 3000000 /dev/zero > dump.sql; git add dump.sql; git commit -m dump; echo "exit=$?"
pre-commit: refusing dump.sql (3000000 bytes, over 1M)
pre-commit: commit stopped (git commit --no-verify skips this check)
exit=1
$ git restore --staged dump.sql
$ echo "DB_PASSWORD=" > .env.example; echo "print(2)" >> app.py; git add .env.example app.py; git commit -qm "settings template"; git log --oneline
59ada78 settings template
7ddaa09 app
$ git add .env; git commit -qm "oops" --no-verify; git log --oneline
a13ac8a oops
59ada78 settings template
7ddaa09 app
~~~

**هتشوف إيه:** [[.env]] اترفض والـ commit متعملش ([[git log]] فيه commit واحد زي ما هو). ملف 3MB اترفض بحجمه. [[.env.example]] وملف كود عادي عدّوا. و [[--no-verify]] عدّى الحارس و [[.env]] دخل فعلًا: الحارس بيحميك من السهو، مش قفل على حد عايز يعدّيه.

**كل جزء بيعمل إيه:**
- **[[.git/hooks/pre-commit]] و [[chmod +x]]:** git بيشغّل الملف ده قبل كل commit، ولو خرج بغير 0 بيوقف الـ commit. من غير x git بيتجاهله.
- **[[git diff --cached --name-only --diff-filter=ACMR]]:** أسامي الملفات اللي في الـ staging، بس اللي اتضافت أو اتعدّلت أو اتنسخت أو اتغير اسمها (مش اللي اتمسحت).
- **[[while IFS= read -r f]] و [[< <(...)]]:** بيقرا الأسامي سطر سطر، واسم فيه مسافة بيفضل سليم.
- **[[case $__{f##*/} in]]:** [[$__{f##*/}]] اسم الملف من غير الفولدرات ([[config/.env]] → [[.env]]). [[.env.example)]] الأول وفاضية عشان القالب مسموح، وبعدها [[.env|.env.*|*.pem|id_rsa*]] مرفوضين.
- **[[git cat-file -s ":$f"]]:** حجم النسخة اللي في الـ staging (اللي هتدخل الـ commit فعلًا)، مش الملف على الديسك اللي ممكن يكون اتغير بعد [[git add]].
- **[[exit $bad]]:** 0 يعدّي و 1 يوقف، والرسايل على stderr فبتظهر في الترمنال.

**الغلطة اللي حصلت:** النسخة الأولى كانت بتاخد كل الأسامي ([[--name-only]] بس) وبتقيس بـ [[stat]] على الديسك. لما حاولنا نصلّح غلطة [[--no-verify]] ونشيل [[.env]] من الـ repo بـ [[git rm --cached]] (والملف لسه على الديسك)، الحارس شاف الاسم ورفض الـ commit اللي **بيشيل** السر. بعد [[--diff-filter=ACMR]] نفس الـ commit عدّى:

~~~text اتشغّل فعلًا (نفس الـ repo: النسخة القديمة من الحارس الأول، وبعدها الجديدة)
$ git show --stat HEAD | tail -2
 .env | 1 +
 1 file changed, 1 insertion(+)
$ git rm -q --cached .env; git commit -qm "untrack .env"; echo "exit=$?"
pre-commit: refusing .env (looks like a secret)
pre-commit: commit stopped (git commit --no-verify skips this check)
exit=1
$ git commit -qm "untrack .env"; echo "exit=$?"; git log --oneline | head -2
exit=0
f4a3dd8 untrack .env
a13ac8a oops
$ echo .env >> .gitignore; git status --short
?? .gitignore
?? dump.sql
~~~

خلي بالك: [[git rm --cached]] بيشيل الملف من الـ commits الجاية بس، والـ commit القديم لسه فيه السر. لو السر اتعمله push اعتبره اتسرّب وغيّره.` },
        { lvl: 'كبير', t: R`فحص صحة السيرفر`, what: R`[[health-check.sh]] بيجمّع فحوصات حقيقية: نسبة الديسك من [[df -P /]]، والـ load من [[/proc/loadavg]] قصاد [[nproc]]، وكل اسم في لستة خدمات شغال بـ [[pgrep -x]]، و URL بيرد بـ [[curl -s -o /dev/null -w '%{http_code}']]. كل فحص بيطلّع OK أو WARN أو FAIL، وكل تشغيلة بتكتب سطر بالتاريخ في [[~/logs/health.log]]، والـ exit code بيلخّص أسوأ نتيجة: 0 تمام، 1 تحذير، 2 فيه حاجة واقعة (case على النتايج). لما توصل لدرس [[set -euo pipefail]] (وحدة «سكربت محترم») ارجع زوّده.`, done: R`وقّف [[python3 -m http.server]] اللي بتفحصه: [[echo $?]] بيطبع 2 وسطر FAIL في اللوج. حد ديسك 1٪ بيطلّع WARN و 1. وكله تمام 0. و [[health-check.sh && echo ok]] شغال في cron. والتشغيل عشر مرات بيزوّد عشر سطور في اللوج بس ومبيغيّرش أي حاجة تانية.`, ext: R`زوّد فحص شهادة SSL فاضلها كام يوم، وخلّي الحدود (الديسك و الـ load) تتغير من متغيرات env، واطبع ملخص ملوّن في الترمنال وعادي في اللوج.`, sol: R`~~~bash health-check.sh
#!/usr/bin/env bash
# health-check.sh: disk, load, services, URL -> exit 0 = all OK, 1 = a WARN, 2 = a FAIL
# Limits come from env:  DISK_LIMIT=80  SERVICES="python3"  URL=http://localhost:8000/
DISK_LIMIT=$__{DISK_LIMIT:-80}
SERVICES=$__{SERVICES:-python3}
URL=$__{URL:-http://localhost:8000/}
LOG=~/logs/health.log
mkdir -p ~/logs
all=""

# 1) disk: the "Use%" column of / without the % sign
use=$(df -P / | awk 'NR == 2 { sub("%", "", $5); print $5 }')
if (( use >= DISK_LIMIT )); then st=WARN; else st=OK; fi
echo "$st disk $__{use}% (limit $__{DISK_LIMIT}%)"
all+=" $st"

# 2) load: 1-minute load vs CPU cores (awk compares decimals, bash can't)
read -r load1 _ < /proc/loadavg
cores=$(nproc)
if awk -v l="$load1" -v c="$cores" 'BEGIN { exit !(l > c) }'; then st=WARN; else st=OK; fi
echo "$st load $load1 (cores $cores)"
all+=" $st"

# 3) every service name is a running process
for s in $SERVICES; do
  if pgrep -x "$s" > /dev/null; then st=OK; else st=FAIL; fi
  echo "$st service $s"
  all+=" $st"
done

# 4) the URL answers 2xx or 3xx
code=$(curl -s -o /dev/null -m 5 -w '%{http_code}' "$URL")
case $code in
  2??|3??) st=OK ;;
  *)       st=FAIL ;;
esac
echo "$st url $URL -> $code"
all+=" $st"

# the worst result decides the exit code
case $all in
  *FAIL*) rc=2 ;;
  *WARN*) rc=1 ;;
  *)      rc=0 ;;
esac
echo "$(date '+%F %T') rc=$rc$all" >> "$LOG"
exit $rc
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، python3 -m http.server 8000 شغال في الخلفية في الأول وبعدين وقفناه)
$ bash health-check.sh; echo "exit=$?"
OK disk 2% (limit 80%)
OK load 0.01 (cores 16)
OK service python3
OK url http://localhost:8000/ -> 200
exit=0
$ DISK_LIMIT=1 bash health-check.sh; echo "exit=$?"
WARN disk 2% (limit 1%)
OK load 0.01 (cores 16)
OK service python3
OK url http://localhost:8000/ -> 200
exit=1
$ bash health-check.sh; echo "exit=$?"
OK disk 2% (limit 80%)
OK load 0.01 (cores 16)
FAIL service python3
FAIL url http://localhost:8000/ -> 000
exit=2
$ cat ~/logs/health.log
2026-12-23 21:38:31 rc=0 OK OK OK OK
2026-12-23 21:38:32 rc=1 WARN OK OK OK
2026-12-23 21:38:32 rc=2 OK OK FAIL FAIL
$ for i in $(seq 10); do bash health-check.sh > /dev/null; done; wc -l < ~/logs/health.log
13
$ bash health-check.sh && echo ok
OK disk 2% (limit 80%)
OK load 0.01 (cores 16)
FAIL service python3
FAIL url http://localhost:8000/ -> 000
~~~

**هتشوف إيه:** والسيرفر شغال: ٤ OK و 0. بحد ديسك 1٪: WARN و 1. بعد ما وقفنا السيرفر: الخدمة والـ URL FAIL والكود 2. اللوج فيه سطر لكل تشغيلة بالتاريخ والنتايج، والعشر تشغيلات زوّدوا عشر سطور (من 3 لـ 13) ومفيش حاجة تانية اتغيرت. و [[&& echo ok]] مطبعش ok لأن فيه FAIL.

**كل جزء بيعمل إيه:**
- **[[DISK_LIMIT=$__{DISK_LIMIT:-80}]]:** الحدود من env لو موجودة، ولو لأ القيمة الافتراضية، فتغيّرها من برا: [[DISK_LIMIT=1 bash health-check.sh]].
- **الديسك:** [[df -P]] بيطبع كل filesystem في سطر واحد (من غير ما يكسر السطر الطويل)، و awk بياخد السطر التاني والعمود الخامس ([[Use%]]) ويشيل [[%]].
- **الـ load:** [[read -r load1 _ < /proc/loadavg]] بياخد أول رقم (متوسط آخر دقيقة) ويرمي الباقي في [[_]]. load أكبر من عدد الـ cores معناه فيه شغل مستني دوره.
- **الخدمات:** [[pgrep -x]] بيدوّر على بروسس اسمها **بالظبط** كده (من غير [[-x]] [[python3]] كانت هتطابق [[python3.12]] كمان).
- **الـ URL:** [[-o /dev/null]] يرمي الصفحة، و [[-w '%{http_code}']] يطبع الكود بس، و [[-m 5]] عشان سيرفر معلّق ميوقفش الفحص للأبد. الـ case: [[2??|3??]] = أي كود بيبدأ بـ 2 أو 3، و [[000]] (موصلش) أو 4xx/5xx = FAIL.
- **[[all+=" $st"]] وفي الآخر [[case $all in *FAIL*) ... *WARN*) ...]]:** كل النتايج في نص واحد، والـ case بيدوّر على الأسوأ الأول، فـ FAIL واحدة تكفي لـ 2 حتى لو الباقي OK.
- **اللوج:** سطر واحد بـ [[>>]] (يزوّد مش يمسح) فيه التاريخ والكود وكل النتايج.

في cron بيتكتب سطر زي [[*/5 * * * * /home/ali/bin/health-check.sh > /dev/null || <تنبيه>]] (درس «cron للسكربت»؛ cron نفسه مكانش شغال في الكونتينر ده فالسطر متجرّبش هنا).

**الغلطة الشائعة:** تقارن الـ load بـ [[(( ))]]. bash بيعرف أرقام صحيحة بس، و الـ load فيه كسور:

~~~text اتشغّل فعلًا (نفس الكونتينر، ترمنال bash)
$ load=0.85; cores=1; (( load > cores )) && echo high
bash: ((: 0.85: syntax error: invalid arithmetic operator (error token is ".85")
$ awk -v l=0.85 -v c=1 'BEGIN { exit !(l > c) }' && echo high || echo fine
fine
~~~

عشان كده المقارنة في awk: [[exit !(l > c)]] بيخرج 0 لو الشرط صح، فـ if بتاع bash يقراه زي أي أمر.` },
        { lvl: 'فكرة', t: R`سكربت بيقرر بدالك`, what: R`فكّر في قرار بتاخده بعينك كل يوم: «الـ VPN شغال؟»، «فيه تحديثات؟»، «أنا على أنهي branch وفيه حاجة مش متعملها commit؟»، «البورت ده فاضي؟». حوّله لسكربت بيسأل الأسئلة دي بـ if و case و =~ ويرد بجملة واضحة و exit code ليه معنى، عشان تقدر تكتب [[./ready.sh && ./start-work.sh]].`, done: R`السكربت بيجاوب في أقل من ثانية، وكل exit code متوثّق في [[--help]] أو تعليق فوق، وفيه حالة واحدة على الأقل بتطلع غير صفر وجرّبتها بإيدك.`, ext: R`خلّيه يشتغل لوحده أول ما تفتح الترمنال (من [[~/.bashrc]]) بس يطبع لما فيه مشكلة بس.`, sol: R`مثال واحد للفكرة: [[ready.sh]] بيسأل ٣ أسئلة قبل ما تبدأ شغل في repo: «انت على main؟»، «فيه حاجة مش متعملها commit؟»، «البورت بتاع السيرفر فاضي؟».

~~~bash ready.sh
#!/usr/bin/env bash
# ready.sh: am I ready to start work in this folder? Prints only problems.
#   exit 0 = ready
#   exit 1 = something needs attention (printed)
#   exit 2 = not inside a git repo
PORT=$__{PORT:-8000}
case $1 in
  -h|--help) sed -n '2,5p' "$0"; exit 0 ;;
esac

if ! git rev-parse --is-inside-work-tree > /dev/null 2>&1; then
  echo "not a git repo: $PWD" >&2
  exit 2
fi
rc=0
branch=$(git branch --show-current)
if [[ $branch == main || $branch == master ]]; then
  echo "you are on $branch: make a branch first (git switch -c ...)"
  rc=1
fi
changed=$(git status --porcelain | wc -l)
if (( changed > 0 )); then
  echo "uncommitted: $changed file(s) (git status)"
  rc=1
fi
if (exec 3<> "/dev/tcp/127.0.0.1/$PORT") 2> /dev/null; then
  echo "port $PORT is busy (something is listening)"
  rc=1
fi
exit $rc
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، git 2.43، يوزر ali)
$ bash ready.sh --help
# ready.sh: am I ready to start work in this folder? Prints only problems.
#   exit 0 = ready
#   exit 1 = something needs attention (printed)
#   exit 2 = not inside a git repo
$ bash ready.sh; echo "exit=$?"
not a git repo: /home/ali/lab/p5
exit=2
$ git init -q site && cd site && git commit -q --allow-empty -m start
$ bash ../ready.sh; echo "exit=$?"
you are on main: make a branch first (git switch -c ...)
exit=1
$ git switch -qc fix-footer; bash ../ready.sh; echo "exit=$?"
exit=0
$ echo "<footer>" > index.html; bash ../ready.sh; echo "exit=$?"
uncommitted: 1 file(s) (git status)
exit=1
$ git add index.html; git commit -qm footer; bash ../ready.sh && echo "start work"
start work
$ bash ../ready.sh; echo "exit=$?"
port 8000 is busy (something is listening)
exit=1
$ time bash ../ready.sh

real	0m0.016s
user	0m0.002s
sys	0m0.007s
~~~

**هتشوف إيه:** [[--help]] بيطبع الأكواد من التعليق اللي فوق. برا أي repo: 2. على main: سطر و 1. على branch ونضيف: ولا سطر و 0. ملف جديد مش متعمله commit: 1. بعد الـ commit [[&& echo "start work"]] اشتغل. ولما شغّلنا سيرفر على 8000: «port 8000 is busy» و 1. والتشغيلة كلها 0.013 ثانية.

**التصميم وليه:**
- **بيطبع المشاكل بس:** لما كله تمام مبيقولش حاجة، فينفع يشتغل في [[~/.bashrc]] من غير ما يملا الترمنال كلام.
- **الأكواد في تعليق فوق، و [[--help]] بيطبعه بـ [[sed -n '2,5p' "$0"]]:** التوثيق والكود في مكان واحد فمبيختلفوش.
- **[[git rev-parse --is-inside-work-tree]]:** الطريقة الرسمية تسأل «أنا جوه repo؟» (خرج 0 أو غيره). مش repo = 2 (حاجة مختلفة عن «فيه حاجة محتاجة انتباه»).
- **[[git status --porcelain | wc -l]]:** [[--porcelain]] شكل ثابت معمول للسكربتات (سطر لكل ملف)، مش الكلام اللي بيتغير مع اللغة والنسخة.
- **[[(exec 3<> "/dev/tcp/127.0.0.1/$PORT")]]:** ميزة في bash: فتح المسار ده بيحاول يعمل اتصال TCP. نجح = فيه حاجة سامعة على البورت. جوه [[( )]] عشان الاتصال يتقفل لوحده لما الـ subshell يخلص، و [[2> /dev/null]] يرمي رسالة «Connection refused».
- **[[rc=1]] من غير خروج بدري:** بيكمّل يفحص كل حاجة عشان تشوف كل المشاكل مرة واحدة.

**ابني بتاعك:** بدّل الأسئلة باللي بتبص عليه انت كل يوم (VPN، تحديثات، مساحة)، وخلّي كل سؤال [[if]] بيطبع جملة ويعمل [[rc=1]]. وجرّب كل حالة بتطلّع غير صفر بإيدك زي ما عملنا فوق.` },
      ],
      items: [
        {
          cmd: "$?",
          title: "كل أمر بيرجع رقم (exit code)",
          desc: R`كل أمر لما يخلص بيرجع رقم مش بيتطبع اسمه exit code: [[0]] يعني نجح، وأي رقم تاني (من 1 لـ 255) يعني فشل، والرقم ممكن يقول نوع الفشل. [[$?]] متغير فيه رقم آخر أمر اتنفذ، فـ [[echo $?]] بعد أي أمر بيوريك نجح ولا لأ.

[[&&]] و [[||]] و [[if]] بيشتغلوا على الرقم ده، مش على الكلام اللي بيتطبع. و [[grep -q]] (quiet) بيدوّر من غير ما يطبع ويرجع 0 لو لقى، فمعمول مخصوص للشروط: [[grep -q root /etc/passwd && echo found]].

[[$?]] بيتغير بعد كل أمر حتى echo، فلو محتاجه احفظه في متغير على طول: [[rc=$?]]. وإزاي تختار الأرقام اللي سكربتك يرجّعها في درس [[exit 0 و 1 و 2]].`,
          example: R`ls /tmp
echo $?
ls /nope
echo $?
grep -q root /etc/passwd && echo "found"`,
          try: "اعرف exit code بتاع [[curl https://nope.invalid]].",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** شغّل ورا بعض [[ls /tmp]] و [[ls /nope]] و [[false]]، واطبع [[echo $?]] بعد كل واحد.`, done: R`الأرقام بالترتيب [[0]] و [[2]] و [[1]]. يعني ls بيستخدم 2 لـ «الملف مش موجود» مش 1، فمتفترضش إن الفشل دايمًا 1.`, sol: R`~~~bash
ls /tmp
echo $?
ls /nope
echo $?
false
echo $?
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash، يوزر ali)
$ ls /tmp
$ echo $?
0
$ ls /nope
ls: cannot access '/nope': No such file or directory
$ echo $?
2
$ false
$ echo $?
1
~~~

**ليه كده:** [[$?]] فيه رقم الخروج بتاع **آخر** أمر خلص. [[ls /tmp]] نجح (الفولدر فاضي فمطبعش حاجة، بس ده مش فشل) فـ 0. [[ls /nope]] فشل والـ manual بتاعه بيقول 2 لـ «مشكلة خطيرة» زي ملف مش موجود. و [[false]] أمر وظيفته الوحيدة إنه يخرج بـ 1. كل برنامج بيختار أرقام الفشل بتاعته، والثابت الوحيد إن 0 نجاح وأي حاجة غيره فشل.

**الغلطة الشائعة:** تكتب [[if [ $? -eq 1 ]]] عشان تمسك الفشل. أوامر كتير بتفشل بـ 2 (ls و grep لما الملف نفسه مش موجود)، فالشرط ده بيعدّيها كأنها نجحت. اكتب [[-ne 0]]. وشوف grep: 1 معناها «ملقتش» و 2 معناها «مقدرتش أدوّر أصلًا»، وده فرق مهم:

~~~text اتشغّل فعلًا (نفس الترمنال)
$ ls /nope; echo $?
ls: cannot access '/nope': No such file or directory
2
$ grep -q ghost /etc/passwd; echo $?
1
$ grep -q ghost /nope; echo $?
grep: /nope: No such file or directory
2
~~~` },
            { lvl: 'تطبيق', t: R`**مسألة:** اعرف يوزر موجود على الجهاز ولا لأ من غير ما تقرا [[/etc/passwd]] بعينك: [[id nobody > /dev/null 2>&1 && echo yes || echo no]]، وبعدين نفس السطر بيوزر مش موجود زي [[ghost]].`, done: R`الأول بيطبع [[yes]] والتاني [[no]]، و [[id ghost; echo $?]] بيطبع [[id: ‘ghost’: no such user]] وبعده [[1]].`, sol: R`~~~bash
id nobody > /dev/null 2>&1 && echo yes || echo no
id ghost > /dev/null 2>&1 && echo yes || echo no
id ghost; echo $?
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ id nobody > /dev/null 2>&1 && echo yes || echo no
yes
$ id ghost > /dev/null 2>&1 && echo yes || echo no
no
$ id ghost; echo $?
id: ‘ghost’: no such user
1
~~~

**ليه كده:** [[id]] بيخرج 0 لو اليوزر موجود و 1 لو لأ. [[> /dev/null 2>&1]] بيرمي الناتج والرسالة، فاللي فاضل هو الـ exit code بس، و [[&&]] بيشغّل [[echo yes]] لما يبقى 0، و [[||]] بيشغّل [[echo no]] لما اللي قبله يفشل. في السطر التالت سبنا الرسالة تظهر: [[id: ‘ghost’: no such user]] (الأقواس المايلة دي من الـ locale بتاع UTF-8) وبعدها 1.

**الغلطة الشائعة:** تفتكر [[A && B || C]] هي if/else. هي مش كده: [[C]] بيشتغل لو [[A]] فشل **أو** لو [[B]] نفسه فشل. لو [[B]] أمر ممكن يفشل (مش echo) استخدم if:

~~~text اتشغّل فعلًا (نفس الترمنال)
$ true && false || echo "no (but the first part passed)"
no (but the first part passed)
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[ls /nope; echo "checking..."; if [ $? -ne 0 ]; then echo failed; fi]]. ليه [[failed]] مبتطلعش؟ صلّحه.`, done: R`[[$?]] بقى بتاع [[echo "checking..."]] اللي نجح (0). احفظه على طول: [[ls /nope; rc=$?; echo "checking..."; if [ $rc -ne 0 ]; then echo "failed (rc=$rc)"; fi]] طبع [[failed (rc=2)]].`, sol: R`~~~bash
ls /nope; echo "checking..."; if [ $? -ne 0 ]; then echo failed; fi
ls /nope; rc=$?; echo "checking..."; if [ $rc -ne 0 ]; then echo "failed (rc=$rc)"; fi
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ ls /nope; echo "checking..."; if [ $? -ne 0 ]; then echo failed; fi
ls: cannot access '/nope': No such file or directory
checking...
$ ls /nope; rc=$?; echo "checking..."; if [ $rc -ne 0 ]; then echo "failed (rc=$rc)"; fi
ls: cannot access '/nope': No such file or directory
checking...
failed (rc=2)
~~~

**ليه كده:** [[$?]] بيتكتب عليه بعد كل أمر. في السطر الأول [[echo "checking..."]] اشتغل بين ls والشرط ونجح، فلما if قرا [[$?]] لقاه 0 و [[failed]] مطلعتش. في السطر التاني [[rc=$?]] جه **على طول** بعد ls فحفظ 2 في متغير، وبعد كده مهما شغّلت أوامر [[$rc]] ثابت.

**الغلطة الشائعة:** تحط [[echo]] للـ debug بين الأمر والشرط وانت بتدوّر على مشكلة، فالسكربت يغيّر سلوكه وانت بتبص عليه. القاعدة: لو هتستخدم الكود أكتر من مرة أو بعد سطر، احفظه في [[rc=$?]] في نفس اللحظة.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** في السطر [[grep -c ghost /etc/passwd | tee count.txt]] اطبع exit code بتاع grep نفسه مش بتاع tee. دوّر على [[PIPESTATUS]] في [[man bash]].`, done: R`[[echo $?]] بعد الـ pipe بيطبع [[0]] (ده بتاع tee). و [[echo "$__{PIPESTATUS[@]}"]] على طول بعد الـ pipe بيطبع [[1 0]]: grep ملقاش (1) و tee نجح (0). و [[cat count.txt]] فيه [[0]]. ولو كتبت أي أمر قبل ما تقرا PIPESTATUS بيتمسح.`, sol: R`~~~bash
grep -c ghost /etc/passwd | tee count.txt
echo $?
grep -c ghost /etc/passwd | tee count.txt
echo "$__{PIPESTATUS[@]}"
cat count.txt
grep -c ghost /etc/passwd | tee count.txt
echo "$__{PIPESTATUS[0]}"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ grep -c ghost /etc/passwd | tee count.txt
0
$ echo $?
0
$ grep -c ghost /etc/passwd | tee count.txt
0
$ echo "$__{PIPESTATUS[@]}"
1 0
$ cat count.txt
0
$ grep -c ghost /etc/passwd | tee count.txt
0
$ echo "$__{PIPESTATUS[0]}"
1
~~~

**ليه كده:** الـ exit code بتاع pipe هو بتاع **آخر** أمر فيه، و tee كتب الملف ونجح فـ [[$?]] بقى 0 مع إن grep ملقاش. bash بيحفظ أكواد كل أوامر الـ pipe في array اسمها [[PIPESTATUS]]: [[$__{PIPESTATUS[@]}]] كلهم ([[1 0]])، و [[$__{PIPESTATUS[0]}]] بتاع أول أمر بس. و [[grep -c]] طبع [[0]] (العدد) وخرج بـ 1 (ملقاش)، والاتنين حاجتين مختلفين.

**الغلطة الشائعة:** تقرا [[PIPESTATUS]] بعد أي أمر تاني. هي زي [[$?]] بتتكتب بعد كل أمر، فبعد [[echo hi]] بقت [[0]] بس. ولو عايز السكربت كله يعتبر الـ pipe فاشل لو أي جزء فيه فشل: [[set -o pipefail]] (هتشوفه في «سكربت محترم»):

~~~text اتشغّل فعلًا (نفس الترمنال)
$ grep -c ghost /etc/passwd | tee count.txt
0
$ echo hi
hi
$ echo "$__{PIPESTATUS[@]}"
0
$ set -o pipefail
$ grep -c ghost /etc/passwd | tee count.txt
0
$ echo $?
1
~~~` },
            { lvl: 'تحدي', t: R`**اشرحها:** اعمل جدول من ٤ صفوف: الكود، ومعناه، وأمر شغّلته وطلّعه: 126 و 127 و 130 و 141.`, done: R`126 من [[./ne.sh]] على ملف من غير x ([[Permission denied]])، و 127 من أمر مش موجود ([[command not found]])، و 130 من [[sleep 30]] وقفته بـ Ctrl+C (128 + 2)، و 141 من [[seq 100000000 | head -1]] في [[PIPESTATUS]] (128 + 13). كل واحد اتجرب قدامك وتقدر تقول رقمه جه منين.`, sol: R`~~~bash
printf 'echo hi\n' > ne.sh     # ملف من غير صلاحية x
ls -l ne.sh
./ne.sh
echo $?
nosuchcmd
echo $?
sleep 30                       # واضغط Ctrl+C
echo $?
seq 100000000 | head -1
echo "$__{PIPESTATUS[@]}"
kill -l 2 13
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash تفاعلي، و ^C هي Ctrl+C اتبعتت للترمنال)
$ ls -l ne.sh
-rw-r--r-- 1 ali ali 8 Dec 23 22:16 ne.sh
$ ./ne.sh
bash: ./ne.sh: Permission denied
$ echo $?
126
$ nosuchcmd
bash: nosuchcmd: command not found
$ echo $?
127
$ sleep 30
^C
$ echo $?
130
$ seq 100000000 | head -1
1
$ echo "$__{PIPESTATUS[@]}"
141 0
$ kill -l 2 13
INT
PIPE
~~~

| الكود | معناه | الأمر اللي طلّعه |
|---|---|---|
| 126 | الأمر موجود بس مينفعش يتشغّل (مفيش x مثلًا) | [[./ne.sh]] → [[Permission denied]] |
| 127 | الأمر مش موجود خالص | [[nosuchcmd]] → [[command not found]] |
| 130 | اتقفل بـ signal رقم 2 (SIGINT = Ctrl+C) | [[sleep 30]] + Ctrl+C |
| 141 | اتقفل بـ signal رقم 13 (SIGPIPE) | [[seq]] لما [[head]] قفل الـ pipe |

**ليه كده:** أي برنامج يموت بـ signal، bash بيديله كود 128 + رقم الـ signal. [[kill -l 2 13]] بيترجم الأرقام لأسامي: INT و PIPE. [[head -1]] خد سطر وخرج، فـ seq لما حاول يكتب السطر التاني في pipe مقفول جاله SIGPIPE ومات (141)، وده طبيعي ومش مشكلة.

**الغلطة الشائعة:** تشوف 141 في سكربت فيه [[set -o pipefail]] وتفتكر حاجة باظت، والحقيقة إن [[head]] بس خد اللي محتاجه:

~~~text اتشغّل فعلًا (ترمنال bash)
$ set -o pipefail
$ seq 100000000 | head -1; echo $?
1
141
~~~

ونفس المنطق: 127 في cron غالبًا معناها إن الـ PATH هناك أقصر (cron بيشغّل بـ PATH صغير، حسب man 5 crontab) والأمر مش لاقيه، مش إن الأمر نفسه بايظ.` },
          ],
          deep: {
            why: "السكربت محتاج يعرف: الأمر اللي فات نجح ولا فشل؟ عشان يكمّل ولا يوقف ولا يجرّب حاجة تانية.",
            how: R`كل أمر لما بيخلص بيرجع رقم من 0 لـ 255 اسمه exit code. مش بيتطبع، بس الشيل بيحفظه في [[$?]].

والقاعدة: 0 يعني نجح، وأي رقم تاني يعني فشل. والأرقام المختلفة ممكن تقول نوع الفشل. مثلًا [[grep]] بيرجع 1 لو ملقاش، و 2 لو حصل error.

وده عكس اللي متعود عليه في البرمجة، حيث 0 معناه false. هنا 0 نجاح، لأن فيه طريقة واحدة تنجح، وطرق كتير تفشل.

و [[$?]] بيتغير بعد كل أمر، حتى [[echo]]. فلو محتاجه، احفظه في متغير على طول.

وكل حاجة في bash مبنية على الرقم ده: [[&&]] و [[||]] و [[if]]. وسكربتك نفسه بيرجع رقم بـ [[exit 1]]، فأي حاجة شغّلته (زي CI أو cron) تعرف إنه فشل.

و [[grep -q]] (من quiet) مبيطبعش حاجة، وبيرجع الرقم بس. معمول مخصوص للشروط.`,
            when: "في أي شرط. وفي آخر أي سكربت: [[exit 1]] لو حصلت مشكلة، عشان اللي شغّله يعرف.",
            mistakes: "إنك تطبع أي حاجة بين الأمر وبين [[$?]]، فتقرا رقم الطباعة مش الأمر."
          },
          teach: R`## الفكرة

كل أمر لما يخلص بيسيب رقم مخفي (exit code)، و [[$?]] بيقراه. المثال بيشغّل أمر ينجح وأمر يفشل ويطبع الرقم بعد كل واحد. اتجرب في container أوبونتو 24.04 جديد (متسطب فيه curl بس) كيوزر ali. الأوامر اتشغّلت من سكربت اسمه [[body.sh]]، فرسايل bash نفسه بتبدأ باسمه.

---

## ١ و ٢. [[ls /tmp]] وبعده [[echo $?]]

[[/tmp]] موجود، فـ [[ls]] نجح (طبع محتواه، وكان فاضي في الـ container)، و:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ ls /tmp
$ echo $?
0
~~~

**0 = نجاح**. ده عكس البرمجة العادية اللي 0 فيها false: هنا فيه طريقة واحدة تنجح، وطرق كتير تفشل، فكل رقم غير الصفر ممكن يقول نوع فشل.

---

## ٣ و ٤. [[ls /nope]] وبعده [[echo $?]]

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ ls /nope
ls: cannot access '/nope': No such file or directory
$ echo $?
2
~~~

الرسالة للإنسان، والرقم للسكربتات. و 2 عند [[ls]] معناها «مشكلة خطيرة» زي إن الحاجة مش موجودة (من [[man ls]]: 1 مشكلة بسيطة، 2 خطيرة).

---

## ٥. [[grep -q root /etc/passwd && echo "found"]]

- [[grep]] بيدوّر على كلمة في ملف، و [[-q]] (quiet) متطبعش السطور، رجّع الرقم بس.
- [[/etc/passwd]] ملف فيه اليوزرات، و [[root]] أكيد فيه.
- [[&&]] بتشغّل اللي بعدها بس لو الرقم 0.

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ grep -q root /etc/passwd && echo "found"
found
~~~

و [[grep]] ليه ٣ أرقام، جربناهم:

| الحالة | الرقم |
|---|---|
| لقى | 0 |
| ملقاش ([[nobodyxyz]]) | 1، يعني اشتغل صح بس ملقاش الكلمة |
| حصل error (ملف مش موجود) | 2 |

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ grep -q root /etc/passwd; echo $?
0
$ grep -q nobodyxyz /etc/passwd; echo $?
1
$ grep -q root /nope; echo $?
grep: /nope: No such file or directory
2
~~~

---

## [[$?]] بيتغير بعد كل أمر

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ false; echo $?; echo $?
1
0
~~~

[[false]] أمر وظيفته يفشل (1). و [[echo]] الأولى طبعته ونجحت، فـ [[$?]] بقى 0 للتانية. عشان كده لو محتاجه بعدين احفظه على طول: [[rc=$?]].

---

## أرقام هتشوفها كتير

| الرقم | جه منين في التجربة |
|---|---|
| 0 | أي أمر نجح |
| 1 | فشل عام ([[false]]، grep ملقاش) |
| 2 | [[ls]] على حاجة مش موجودة |
| 6 | [[curl https://nope.invalid]]: Could not resolve host |
| 127 | أمر مش موجود: [[nosuchcmd: command not found]] |

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ curl -s https://nope.invalid; echo $?
6
$ nosuchcmd; echo $?
/home/ali/body.sh: line 1: nosuchcmd: command not found
127
~~~

---

## [[true]] و [[false]] و [[:]]

~~~text اتشغّل فعلًا: تشغيلة واحدة لجداول الوحدة دي (container أوبونتو 24.04، bash 5.2.21، كيوزر ali ومعاه sudo)
ali@lab:~/x$ true; echo $?; false; echo $?
0
1
ali@lab:~/x$ while true; do echo once; break; done
once
ali@lab:~/x$ grep -q x /etc/hostname || true; echo "exit=$?"
exit=0
ali@lab:~/x$ : > empty.log; ls -l empty.log | cut -c1-30
-rw-rw-r-- 1 ali ali 0 Dec 24
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[true]] | مبيعملش حاجة وبيخرج بـ 0 (نجاح) |
| [[false]] | مبيعملش حاجة وبيخرج بـ 1 (فشل). مفيد تجرّب بيه فرع الفشل في سكربتك |
| [[while true]] | لوب لا نهائي، بتخرج منه بـ [[break]] أو [[exit]] |
| [[cmd \|\| true]] | «لو فشل عادي»: [[grep -q]] مالقاش (1) بس السطر كله خرج بـ 0، فـ [[set -e]] مش هيقفل السكربت |
| [[: > empty.log]] | [[:]] زي [[true]] بالظبط بس builtin قديم. [[: > file]] بيفضّي ملف أو يعمله فاضي |

## الخلاصة

~~~text
0         نجح
غير 0     فشل، والرقم بيقول النوع (شوف man الأمر)
$?        رقم آخر أمر بس، واحفظه على طول
&& و ||   بيشتغلوا على الرقم ده، مش على اللي اتطبع
~~~`,
          lines: [
            R`أمر هينجح لأن [[/tmp]] موجود دايمًا. أي أمر لما يخلص بيسيب رقم اسمه exit code، والسطر اللي بعده هيقراه.`,
            R`[[$?]] فيه الـ exit code بتاع آخر أمر اتنفذ بس، و [[0]] يعني نجح. الرقم بيتكتب فوقه بعد كل أمر (حتى [[echo]] نفسها)، فاقراه على طول أو احفظه في متغير زي [[rc=$?]] لو هتحتاجه بعدين.`,
            R`الفولدر ده مش موجود، فـ [[ls]] هيطبع [[No such file or directory]] على stderr ويفشل. ده اللي عايزين نشوف رقمه.`,
            R`هيطبع [[2]]: أي رقم غير 0 معناه فشل، والرقم نفسه بيختلف من برنامج للتاني ([[ls]] بيستخدم 2 للمشاكل الكبيرة زي ملف مش موجود). معنى كل رقم موجود في الـ man بتاع الأمر.`,
            R`[[-q]] (quiet) بيخلي [[grep]] ميطبعش ولا سطر، بس يسيب الـ exit code: 0 لقى، 1 ملقاش، 2 حصل error. و [[&&]] بتشغّل اللي بعدها بس لو اللي قبلها رجّع 0، فيطبع [[found]]. وده بالظبط اللي [[if]] بيعمله من جوه: بيبص على الـ exit code.`
          ],
          sol: R`[[curl https://nope.invalid]] وبعده [[echo $?]] بيطبع [[6]]، ومعاه رسالة [[curl: (6) Could not resolve host: nope.invalid]]. الرقم 6 عند curl معناه «مقدرتش أحوّل الاسم لـ IP»، والدومين [[.invalid]] محجوز رسميًا إنه ميبقاش موجود أبدًا.

لو طلعلك [[0]] يبقى فيه أمر تاني اتنفّذ بين curl و echo؛ حتى [[echo]] نفسها بتغيّر [[$?]]، جرّب [[echo $?]] مرتين ورا بعض: التانية 0. ولو طلع رقم تاني زي [[5]] أو [[56]]، غالبًا انت ورا proxy، ودي أرقام curl لمشاكل الـ proxy. وجدول الأرقام كلها في [[man curl]] تحت EXIT CODES.`,
          ref: [
            { t: R`bash(1): Special Parameters (? و PIPESTATUS) و EXIT STATUS (126 و 127 و 128+n)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: Shell Command Language (Exit Status for Commands)`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" },
            { t: R`signal(7): أرقام الـ signals (SIGINT 2 و SIGPIPE 13)`, url: "https://man7.org/linux/man-pages/man7/signal.7.html" },
          ],
          pre: [
            "bash/&& و || و ;",
            "bash/|",
            "bash/chmod +x و ./",
          ],
        },
        {
          cmd: "if",
          title: "الشرط",
          desc: "استخدم الأقواس المزدوجة في bash لأنها أأمن من المفردة، وسيب مسافة جوه الأقواس دايمًا. للملفات: [[-f]] ملف، [[-d]] فولدر، [[-e]] أي حاجة موجودة. للنصوص: [[==]] و [[!=]] و [[-z]] فاضي و [[-n]] مش فاضي. للأرقام: [[-eq]] [[-ne]] [[-gt]] [[-lt]]. والربط [[&&]] و [[||]] والنفي [[!]]. و [[command -v]] بتعرف برنامج متسطب ولا لأ.",
          example: R`#!/usr/bin/env bash
FILE=".env"

if [[ -f "$FILE" ]]; then
  echo "$FILE exists"
elif [[ -d "$FILE" ]]; then
  echo "$FILE is a folder"
else
  echo "$FILE missing"
fi

COUNT=$(find . -maxdepth 1 -type f | wc -l)
if [[ $COUNT -gt 10 && "$USER" != "root" ]]; then
  echo "More than 10 files"
fi

if ! command -v docker > /dev/null; then
  echo "Docker not installed"
fi`,
          try: "اعمل سكربت بيشوف لو في package.json، ولو node_modules مش موجود يعمل npm install.",
          practice: [
            { lvl: 'سريع', t: R`**ابني:** اعمل [[check.sh]] زي المثال بس الملف جاي من أول argument ([[FILE="$1"]])، وجرّبه على [[/etc/passwd]] و [[/tmp]] و [[nope]].`, done: R`بيطبع بالترتيب [[/etc/passwd exists]] و [[/tmp is a folder]] و [[nope missing]].`, sol: R`~~~bash check.sh
#!/usr/bin/env bash
FILE="$1"

if [[ -f "$FILE" ]]; then
  echo "$FILE exists"
elif [[ -d "$FILE" ]]; then
  echo "$FILE is a folder"
else
  echo "$FILE missing"
fi
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash check.sh /etc/passwd
/etc/passwd exists
$ bash check.sh /tmp
/tmp is a folder
$ bash check.sh nope
nope missing
~~~

**ليه كده:** [[-f]] صح لو المسار ملف عادي، و [[-d]] لو فولدر، و [[elif]] بيتفحص بس لو اللي قبله طلع غلط، و [[else]] لأي حاجة تانية (مش موجود، أو حاجة غريبة زي device). [[FILE="$1"]] بالتنصيص عشان اسم فيه مسافة يفضل argument واحد.

**الغلطة الشائعة:** تنسى تفحص إن فيه argument أصلًا. من غيره [[$FILE]] فاضي فطبع [[" missing"]] بمسافة في الأول وخرج 0 كأن كله تمام:

~~~text اتشغّل فعلًا (ترمنال bash، نفس الفولدر)
$ bash check.sh
 missing
$ echo $?
0
~~~

الحل: فحص بـ [[-z "$FILE"]] في أول السكربت يطبع Usage على stderr ويخرج 2، زي [[n.sh]] في التمرين الجاي (اتشغّل هناك).` },
            { lvl: 'تطبيق', t: R`**محاكاة:** [[fix-perms.sh DIR]] زي اللي بتعمله لـ [[~/.ssh]]: لو الفولدر مش موجود اعمله، ولو صلاحياته (من [[stat -c %a "$DIR"]]) مش [[700]] صلّحها واطبع fixed، ولو تمام اطبع ok. جرّبه على [[~/lab/ssh-test]] مش على [[~/.ssh]] الحقيقي.`, done: R`بعد [[chmod 755 ~/lab/ssh-test]] التشغيلة الأولى بتطبع fixed و [[stat -c %a ~/lab/ssh-test]] بيطبع [[700]]، والتشغيلة التانية بتطبع ok بس.`, sol: R`~~~bash fix-perms.sh
#!/usr/bin/env bash
# fix-perms.sh DIR: the folder must exist with mode 700 (like ~/.ssh)
DIR="$1"
if [[ -z "$DIR" ]]; then
  echo "Usage: fix-perms.sh DIR" >&2
  exit 2
fi
if [[ ! -d "$DIR" ]]; then
  mkdir -p "$DIR"
  echo "created $DIR"
fi
mode=$(stat -c %a "$DIR")
if [[ "$mode" != "700" ]]; then
  chmod 700 "$DIR"
  echo "fixed $DIR ($mode -> 700)"
else
  echo "ok $DIR"
fi
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، الـ umask 022)
$ bash fix-perms.sh ~/lab/ssh-test
created /home/ali/lab/ssh-test
fixed /home/ali/lab/ssh-test (755 -> 700)
$ chmod 755 ~/lab/ssh-test
$ bash fix-perms.sh ~/lab/ssh-test
fixed /home/ali/lab/ssh-test (755 -> 700)
$ stat -c %a ~/lab/ssh-test
700
$ bash fix-perms.sh ~/lab/ssh-test
ok /home/ali/lab/ssh-test
~~~

**ليه كده:** أول تشغيلة الفولدر مكانش موجود: [[mkdir -p]] عمله بـ 755 (من الـ umask)، وبعدها الشرط التاني لقى [[755]] مش [[700]] فصلّحه. بعد [[chmod 755]] بالإيد التشغيلة صلّحته تاني، والتالتة لقته تمام فطبعت ok بس. ده اسمه سكربت idempotent: تشغّله مرة ولا عشرة النتيجة واحدة، ومبيعملش حاجة لو مفيش حاجة تتعمل. وقارنّا بـ [[!=]] كنص لأن [[stat -c %a]] بيطبع الصلاحيات كنص زي [[700]].

**الغلطة الشائعة:** تكتب المسار بين علامات تنصيص بـ [[~]]: [["~/lab/ssh-test2"]]. الـ [[~]] مبتتفكّش جوه التنصيص، فالسكربت عمل فولدر اسمه حرفيًا [[~]] جوه الفولدر الحالي:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ bash fix-perms.sh "~/lab/ssh-test2"
created ~/lab/ssh-test2
fixed ~/lab/ssh-test2 (755 -> 700)
$ ls -d ~/lab/ssh-test2; ls -d ./~/lab/ssh-test2
ls: cannot access '/home/ali/lab/ssh-test2': No such file or directory
./~/lab/ssh-test2
~~~

اكتب [[~/lab/ssh-test2]] من غير تنصيص أو [["$HOME/lab/ssh-test2"]]. ولما تمسح فولدر اسمه [[~]] بالغلط اكتب [[rm -r ./~]] بالـ [[./]]، عشان [[rm -r ~]] لوحدها هتمسح الـ home بتاعك.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[n.sh]] فيه [[N=$1]] و [[if [ $N -gt 5 ]; then echo big; else echo small; fi]]. شغّله من غير argument، وبعدين بـ 9. صلّحه.`, done: R`من غير argument طبع [[n.sh: line 2: [: -gt: unary operator expected]] وبعدها [[small]] والكود 0: الشرط فشل بـ error مش بـ «لأ» والسكربت كمّل. وبـ 9 طبع big. الصح [[[ "$N" -gt 5 ]]] مع فحص إن [[$N]] مش فاضي قبله، أو [[$__{1:?محتاج رقم}]].`, sol: R`~~~bash n.sh
#!/usr/bin/env bash
N="$1"
if [[ -z "$N" || "$N" == *[!0-9]* ]]; then
  echo "Usage: n.sh NUMBER (digits only)" >&2
  exit 2
fi
if [ "$N" -gt 5 ]; then echo big; else echo small; fi
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali: النسخة البايظة الأول وبعدها المتصلّحة)
$ cat n.sh
N=$1
if [ $N -gt 5 ]; then echo big; else echo small; fi
$ bash n.sh; echo "exit=$?"
n.sh: line 2: [: -gt: unary operator expected
small
exit=0
$ bash n.sh 9
big
$ cat n.sh
#!/usr/bin/env bash
N="$1"
if [[ -z "$N" || "$N" == *[!0-9]* ]]; then
  echo "Usage: n.sh NUMBER (digits only)" >&2
  exit 2
fi
if [ "$N" -gt 5 ]; then echo big; else echo small; fi
$ bash n.sh; echo "exit=$?"
Usage: n.sh NUMBER (digits only)
exit=2
$ bash n.sh 9; bash n.sh 3
big
small
$ bash n.sh abc; echo "exit=$?"
Usage: n.sh NUMBER (digits only)
exit=2
~~~

**ليه كده:** في النسخة البايظة [[$N]] من غير تنصيص وفاضي، فبعد ما bash فكّه السطر بقى [[[ -gt 5 ]]]: الأمر [[[]] شاف [[-gt]] في أول مكان فاتلخبط وطبع [[unary operator expected]] وخرج بـ 2. الـ if بيعتبر أي حاجة غير 0 «لأ»، فراح على [[else]] وطبع small، والسكربت كمّل وخرج 0. يعني الغلط اتحوّل لإجابة غلط بهدوء. في النسخة المتصلّحة:
- [[[[ -z "$N" || "$N" == *[!0-9]* ]]]]: فاضي، أو فيه أي حرف مش رقم ([[*[!0-9]*]] نمط معناه «أي حاجة، وبعدين حرف مش من 0 لـ 9، وبعدين أي حاجة»). ساعتها Usage و exit 2.
- [[[ "$N" -gt 5 ]]] بالتنصيص: حتى لو حاجة عدّت، [[[]] هيشوف argument فاضي في مكانه بدل ما يختفي.

**الغلطة الشائعة:** تكتفي بالتنصيص. [["$N"]] بيصلّح «فاضي» بس، لكن [[abc]] لسه بيطلّع [[integer expression expected]] ويروح على small برضه. عشان كده الفحص اللي فوق بيرفض أي حاجة مش أرقام قبل المقارنة.` },
            { lvl: 'تحدي', t: R`**مسألة:** [[big-logs.sh DIR]]: لو الفولدر مش موجود اخرج بـ 2، ولو فيه ملفات [[.log]] أكبر من 1M (حط ناتج [[find "$DIR" -name '*.log' -size +1M]] في متغير وافحصه بـ [[-n]]) اطبعهم واخرج بـ 1، ولو مفيش اطبع OK واخرج بـ 0.`, done: R`بعد [[mkdir lg && head -c 2000000 /dev/zero > lg/big.log]]، [[bash big-logs.sh lg; echo $?]] بيطبع [[lg/big.log]] و [[1]]. بعد ما تمسحه بيطبع OK و [[0]]. و [[bash big-logs.sh nope; echo $?]] بيطبع [[2]].`, sol: R`~~~bash big-logs.sh
#!/usr/bin/env bash
# big-logs.sh DIR: 0 = no .log over 1M, 1 = found some (printed), 2 = no such folder
DIR="$1"
if [[ ! -d "$DIR" ]]; then
  echo "no such folder: $DIR" >&2
  exit 2
fi
big=$(find "$DIR" -name '*.log' -size +1M)
if [[ -n "$big" ]]; then
  echo "$big"
  exit 1
fi
echo OK
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ mkdir lg && head -c 2000000 /dev/zero > lg/big.log && head -c 500 /dev/zero > lg/small.log
$ bash big-logs.sh lg; echo $?
lg/big.log
1
$ rm lg/big.log; bash big-logs.sh lg; echo $?
OK
0
$ bash big-logs.sh nope; echo $?
no such folder: nope
2
~~~

**ليه كده:** [[find]] بيطبع أسامي الملفات اللي أكبر من 1M ومبيطبعش حاجة لو مفيش، و [[$(...)]] بيحط الناتج ده في [[big]]. [[-n "$big"]] صح لو النص مش فاضي. وده الصح هنا لأن find بيخرج 0 في الحالتين (لقى أو ملقاش)، فـ [[$?]] مينفعش. والـ exit codes التلاتة بتفرّق بين «تمام» و «فيه حاجة» و «انت بعتّلي فولدر غلط».

**الغلطة الشائعة:** تعكس الفكرة وتدوّر على الملفات الصغيرة بـ [[-size -1M]]. find بيقرّب الحجم لفوق بالوحدة اللي كتبتها، فأي ملف فيه بايت واحد بقى «1M» ومبقاش «أقل من 1M»، فطلع الملف الفاضي بس. بالـ k الحساب أدق:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ head -c 600000 /dev/zero > lg/half.log; : > lg/empty.log; ls -l lg
total 592
-rw-r--r-- 1 ali ali      0 Dec 23 22:17 empty.log
-rw-r--r-- 1 ali ali 600000 Dec 23 22:17 half.log
-rw-r--r-- 1 ali ali    500 Dec 23 22:17 small.log
$ find lg -type f -size -1M
lg/empty.log
$ find lg -type f -size -1024k
lg/small.log
lg/half.log
lg/empty.log
~~~` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** توقّع قبل ما تشغّل: [[if]] بالشرط [[[[ 10 < 9 ]]]] وجواها [[echo yes]]، وبعدين [[[ 10 > 9 ] && echo ok; ls 9]].`, done: R`الأول طبع [[yes]]: [[<]] جوه [[[[ ]]]] مقارنة نصوص، و [["1"]] قبل [["9"]] في الحروف. للأرقام [[-lt]] أو [[(( 10 < 9 ))]]. والتاني طبع [[ok]] و [[ls 9]] لقى ملف اسمه [[9]]: [[>]] جوه [[[ ]]] بقى تحويل ناتج لملف. امسحه بـ [[rm 9]].`, sol: R`~~~bash
if [[ 10 < 9 ]]; then echo yes; fi
if (( 10 < 9 )); then echo yes; else echo no; fi
[ 10 > 9 ] && echo ok; ls 9
cat 9; rm 9
[ 10 -gt 9 ] && echo ok; ls
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash في فولدر فاضي)
$ if [[ 10 < 9 ]]; then echo yes; fi
yes
$ if (( 10 < 9 )); then echo yes; else echo no; fi
no
$ [ 10 > 9 ] && echo ok; ls 9
ok
9
$ cat 9; rm 9
$ [ 10 -gt 9 ] && echo ok; ls
ok
~~~

**ليه كده:**
- [[<]] جوه [[[[ ]]]] بيقارن **نصوص** بالترتيب الأبجدي، و [["1"]] قبل [["9"]] فـ [["10"]] «أصغر» وطبع yes. للأرقام [[(( ))]] (أو [[-lt]]) وطبع no.
- جوه [[[ ]]] (أمر عادي اسمه [[[]]) الـ [[>]] مش مقارنة خالص: ده تحويل ناتج. bash شاله من السطر وفتح ملف اسمه [[9]]، والأمر اللي فضل [[[ 10 ]]] (نص مش فاضي) فطلع صح وطبع ok. والملف [[9]] فاضي ([[cat]] مطبعش حاجة).
- [[-gt]] هو المقارنة الصح للأرقام في [[[ ]]]، ومبيعملش ملفات.

**الغلطة الشائعة:** تكتب [[[ $size > 1000 ]]] في سكربت باك أب. الشرط دايمًا صح، وكل تشغيلة بتسيب ملف اسمه [[1000]] في الفولدر اللي انت فيه. لو لقيت ملف بالاسم الغريب ده، دوّر على [[>]] جوه [[[ ]]].` },
          ],
          flag: "script",
          deep: {
            why: "السكربت محتاج ياخد قرارات: لو الملف موجود اعمل كذا، لو مش موجود اعمل حاجة تانية.",
            how: R`[[if]] في bash بتنفّذ أمر، وتبص على الـ exit code بتاعه: 0 يبقى الشرط صح. عشان كده ينفع تكتب [[if grep -q root file]] مباشرة، أي أمر ينفع يبقى شرط.

والأقواس المزدوجة اللي بتكتب جواها الاختبار دي نفسها «أمر» بيختبر حاجة ويرجع 0 أو 1. ولازم مسافة بعد القوس الأولاني وقبل الأخير، لأن bash بيعتبرهم كلمات منفصلة، ومن غير مسافة مش هيعرفهم.

والشكل: [[if]] شرط [[; then]] أوامر، و [[elif]] شرط تاني، و [[else]]، وتقفل بـ [[fi]] (if بالمقلوب).

والاختبارات على الملفات: [[-f]] ملف موجود، و [[-d]] فولدر، و [[-e]] أي حاجة موجودة، و [[-x]] قابل للتشغيل. وعلى النصوص: [[==]] و [[!=]]، و [[-z]] فاضي، و [[-n]] مش فاضي. وعلى الأرقام حروف مش رموز: [[-eq]] يساوي، و [[-ne]] مش يساوي، و [[-gt]] أكبر، و [[-lt]] أصغر، و [[-ge]] و [[-le]]. ليه مش [[>]]؟ جوه الأقواس المزدوجة [[>]] بتقارن كنصوص حرف حرف، فـ 5 تطلع أكبر من 10 (الحرف 5 بعد الحرف 1)، وجوه القوس المفرد [[>]] معناها «حوّل لملف».

و [[command -v docker]] بيرجع 0 لو البرنامج متسطب، فبتستخدمه تتأكد قبل ما تشغّل حاجة.`,
            when: "تتأكد الملف موجود قبل ما تستخدمه. تتأكد إن البرنامج متسطب. تتأكد إن الـ argument اتكتب. تختار سلوك حسب البيئة.",
            mistakes: "نسيان المسافات جوه الأقواس. واستخدام [[>]] للأرقام بدل [[-gt]]. ونسيان [[fi]] في الآخر، و [[bash -n]] بيمسكها."
          },
          teach: R`## الفكرة

المثال ٣ شروط: نوع حاجة على الديسك، ورقم مع نص، وبرنامج متسطب ولا لأ. اتجرب في container أوبونتو 24.04 كيوزر ali، بأكتر من حالة.

---

## ١. [[FILE=".env"]]

اسم الملف في متغير، عشان لو اتغير تغيّره في مكان واحد.

---

## ٢ لـ ٨. if و elif و else

~~~bash
if [[ -f "$FILE" ]]; then
  echo "$FILE exists"
elif [[ -d "$FILE" ]]; then
  echo "$FILE is a folder"
else
  echo "$FILE missing"
fi
~~~

### الأقواس المزدوجة

دي أمر اختبار: بتفحص اللي جواها وترجّع 0 (صح) أو 1 (غلط)، و [[if]] بتبص على الرقم ده بس (درس [[$?]]). جربناها لوحدها: على ملف موجود 0، وعلى ملف مش موجود 1.

والمسافة بعد القوسين اللي في الأول وقبل اللي في الآخر إجبارية، لأنهم كلمة لوحدهم. من غير المسافة:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh؛ nospace.sh و nofi.sh ملفات صغيرة فيها الغلطة بس)
$ cat nospace.sh; bash nospace.sh; echo "exit=$?"
[[-f .env]] && echo yes
nospace.sh: line 1: [[-f: command not found
exit=127
$ [[ -f /etc/passwd ]]; echo $?
0
$ [[ -f /nope ]]; echo $?
1
$ cat nofi.sh; bash nofi.sh
if [[ -f .env ]]; then
  echo yes
nofi.sh: line 3: syntax error: unexpected end of file
~~~

### [[-f]] و [[-d]]

[[-f]] (file) ملف عادي موجود، و [[-d]] (directory) فولدر موجود. و [["$FILE"]] بالتنصيص كالعادة.

### [[; then]] و [[elif]] و [[else]] و [[fi]]

[[;]] بتفصل الشرط عن [[then]] لو في نفس السطر. [[elif]] (else if) شرط تاني لو الأول غلط، و [[else]] لو كله غلط، و [[fi]] (if بالمقلوب) القفلة. ولو نسيت [[fi]]: [[syntax error: unexpected end of file]].

ونتيجته في ٣ حالات:

| الحالة | الناتج |
|---|---|
| مفيش .env | [[.env missing]] |
| [[touch .env]] (ملف فاضي) | [[.env exists]]، حتى لو فاضي لأن [[-f]] بتسأل عن وجوده بس |
| [[mkdir .env]] (فولدر) | [[.env is a folder]]، لأن [[-f]] فشلت و [[-d]] نجحت |

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh؛ if.sh هو المثال، والتشغيلة الأخيرة بعد ١١ ملف للجزء الجاي)
$ echo "USER=$USER"
USER=ali
$ bash if.sh
.env missing
Docker not installed
$ touch .env; bash if.sh
.env exists
Docker not installed
$ rm .env; mkdir .env; bash if.sh
.env is a folder
Docker not installed
$ touch f{1..11}; bash if.sh
.env is a folder
More than 10 files
Docker not installed
~~~

---

## ٩ لـ ١٢. رقم ونص مع بعض

~~~bash
COUNT=$(find . -maxdepth 1 -type f | wc -l)
if [[ $COUNT -gt 10 && "$USER" != "root" ]]; then
  echo "More than 10 files"
fi
~~~

### [[find . -maxdepth 1 -type f | wc -l]]

[[find .]] دوّر من هنا، و [[-maxdepth 1]] متدخلش جوه فولدرات، و [[-type f]] ملفات بس (من غير الفولدرات)، وبيطبع كل واحد في سطر، و [[wc -l]] يعدّ السطور.

### [[$COUNT -gt 10]]

[[-gt]] (greater than) أكبر من، كأرقام. وإخواتها: [[-eq]] يساوي، [[-ne]] مش يساوي، [[-lt]] أصغر، [[-ge]] أكبر أو يساوي، [[-le]] أصغر أو يساوي.

ليه مش [[>]]؟ جوه الأقواس المزدوجة [[>]] بتقارن **كنصوص** حرف حرف. جربنا [[5 > 10]] وطلعت **صح**، لأن الحرف 5 بعد الحرف 1. وجوه القوس المفرد القديم [[>]] بقت تحويل لملف: عملت ملف اسمه [[10]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh؛ فولدر فاضي)
$ [[ 5 > 10 ]] && echo "5 > 10 is true (as text)"
5 > 10 is true (as text)
$ [ 5 > 10 ]; ls
10
~~~

### [[&&]] و [[!=]]

[[&&]] جوه الشرط «و»: الاتنين لازم يبقوا صح. و [[!=]] النص مش بيساوي. فبعد ما عملنا ١١ ملف وكان اليوزر ali: [[More than 10 files]].

---

## ١٣ لـ ١٥. [[if ! command -v docker > /dev/null; then]]

- [[command -v docker]] بيطبع مكان البرنامج ويرجّع 0 لو موجود: [[command -v bash]] طبعت [[/usr/bin/bash]] و 0، و docker مطبعتش حاجة و 1.
- [[> /dev/null]] ارمي المسار المطبوع، احنا عايزين الرقم بس.
- [[!]] اعكس الرقم: «لو مش موجود».
- ومفيش أقواس خالص: [[if]] ينفع تديها أي أمر.

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ command -v bash; echo $?
/usr/bin/bash
0
$ command -v docker; echo $?
1
~~~

---

## كل اختبارات [[[[ ]]]]: ملفات ونصوص وأرقام

[[[[ ]]]] بتاع bash هو اللي تستخدمه: مبيقسمش المتغيرات على المسافات، وفيه patterns و [[=~]]. [[[ ]]] (أو [[test]]) القديم موجود في sh كمان. الاختبارات نفسها واحدة.

### الملفات

ملفات التجربة: [[roots.txt]] صاحبه root، و [[link]] symlink لـ [[mine.txt]]، و [[fifo]] named pipe:

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ echo hi > mine.txt; : > empty.txt; ln -s mine.txt link; mkfifo fifo; sudo touch roots.txt; sudo chmod 644 roots.txt
ali@lab:~/x$ stat -c "%A %U %s %N" *
-rw-rw-r-- ali 0 'empty.log'
-rw-rw-r-- ali 0 'empty.txt'
prw-rw-r-- ali 0 'fifo'
lrwxrwxrwx ali 8 'link' -> 'mine.txt'
-rw-rw-r-- ali 3 'mine.txt'
-rw-r--r-- root 0 'roots.txt'
ali@lab:~/x$ [[ -s mine.txt ]] && echo "has data"; [[ -s empty.txt ]] || echo "empty"
has data
empty
ali@lab:~/x$ [[ -r roots.txt ]] && echo readable; [[ -w roots.txt ]] || echo "not writable"
readable
not writable
ali@lab:~/x$ [[ -O mine.txt ]] && echo "mine"; [[ -O roots.txt ]] || echo "not mine"
mine
not mine
ali@lab:~/x$ [[ -x /bin/ls ]] && echo "can run ls"
can run ls
ali@lab:~/x$ [[ -h link ]] && echo "symlink"; [[ -L link ]] && echo "symlink too"; [[ -f link ]] && echo "and -f follows it"
symlink
symlink too
and -f follows it
ali@lab:~/x$ [[ -p fifo ]] && echo "named pipe"; [[ -S /dev/log ]] || echo "no /dev/log socket here"
named pipe
no /dev/log socket here
ali@lab:~/x$ [[ -t 1 ]] && echo "terminal" || echo "stdout is not a terminal"
stdout is not a terminal
ali@lab:~/x$ touch -d "2026-01-01" old.txt; [[ mine.txt -nt old.txt ]] && echo "mine is newer"; [[ old.txt -ot mine.txt ]] && echo "old is older"
mine is newer
old is older
ali@lab:~/x$ [[ link -ef mine.txt ]] && echo "same file"; cp mine.txt copy.txt; [[ copy.txt -ef mine.txt ]] || echo "copy is another file"
same file
copy is another file
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[[[ -s mine.txt ]]]] | موجود **وفيه بيانات** (حجمه أكبر من 0). [[-e]] موجود وبس، فملف لوج فاضي ينجح في [[-e]] ويفشل في [[-s]] |
| [[[[ -r roots.txt ]]]] | اليوزر الحالي يقدر يقرأه |
| [[[[ -w roots.txt ]]]] | يقدر يكتب فيه: لأ، لأنه بتاع root و [[644]]. اختبره قبل ما سكربت يكتب لوج بدل ما يقع في النص |
| [[[[ -O mine.txt ]]]] | Owner: الملف ملكك إنت |
| [[[[ -x /bin/ls ]]]] | تقدر تشغّله |
| [[[[ -h link ]]]] و [[[[ -L link ]]]] | الاتنين نفس الحاجة: symlink. و [[-f]] بيعدّي للملف اللي الـ link بيشاور عليه فنجح كمان |
| [[[[ -p fifo ]]]] | named pipe (اتعمل بـ [[mkfifo]]) |
| [[[[ -S /dev/log ]]]] | socket. مافيش في الـ container، وعلى سيرفر عادي ده الـ socket اللي برامج اللوج بتكتب فيه |
| [[[[ -t 1 ]]]] | الـ fd ده ترمنال؟ هنا لأ لأن الخرج رايح لملف. سكربتات كتير بتلوّن الكلام بس لما [[-t 1]] ينجح عشان ماتحطش أكواد ألوان في ملف |
| [[[[ mine.txt -nt old.txt ]]]] | newer than: أحدث في التعديل. أساس «ابني تاني لو السورس اتغير» |
| [[[[ old.txt -ot mine.txt ]]]] | older than: العكس |
| [[[[ link -ef mine.txt ]]]] | equal file: نفس الملف على الديسك (نفس inode). الـ link نجح، والنسخة لأ حتى لو المحتوى واحد |

### النصوص

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ v=""; [[ -z $v ]] && echo "empty"; [[ -n $v ]] || echo "not -n"
empty
not -n
ali@lab:~/x$ a=apple; [[ $a == apple ]] && echo eq; [[ $a != pear ]] && echo ne; [[ $a == app* ]] && echo "pattern"
eq
ne
pattern
ali@lab:~/x$ [[ apple < banana ]] && echo "apple first"; [[ b > A ]] && echo "b after A"
apple first
b after A
ali@lab:~/x$ [ apple < banana ] && echo hmm
/tmp/lab.sh: line 1: banana: No such file or directory
ali@lab:~/x$ [ apple \< banana ] && echo "escaped works"
escaped works
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[[[ -z $v ]]]] | zero length: فاضي (أو مش متعرّف). و [[-n]] العكس: فيه حاجة |
| [[[[ $a == apple ]]]] | يساوي. وجوه [[[[ ]]]] الناحية اليمين pattern لو مش بين quotes: [[$a == app*]] نجح |
| [[[[ $a != pear ]]]] | مش بيساوي |
| [[[[ apple < banana ]]]] | ترتيب أبجدي (حسب الـ locale): [[apple]] قبل [[banana]] |
| [[[[ b > A ]]]] | بعده في الترتيب. ده مقارنة نص مش أرقام، وجوه [[[[ ]]]] مش توجيه |
| [[[ apple < banana ]]] | فخ: جوه [[[ ]]] الـ [[<]] توجيه، فالشيل دوّر على ملف اسمه [[banana]] يقرا منه. لازم [[\<]] أو استخدم [[[[ ]]]] |

### الأرقام

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ n=7; [[ $n -eq 7 ]] && echo eq; [[ $n -ne 3 ]] && echo ne; [[ $n -lt 10 ]] && echo lt; [[ $n -le 7 ]] && echo le; [[ $n -gt 5 ]] && echo gt; [[ $n -ge 8 ]] || echo "not ge 8"
eq
ne
lt
le
gt
not ge 8
ali@lab:~/x$ [[ 10 -lt 9 ]] || echo "numeric: 10 is not less"; [[ 10 < 9 ]] && echo "text: 10 < 9"
numeric: 10 is not less
text: 10 < 9
ali@lab:~/x$ [ "" -lt 5 ]; echo "exit=$?"
/tmp/lab.sh: line 1: [: : integer expression expected
exit=2
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[[[ $n -eq 7 ]]]] | equal: يساوي كرقم. [[07 -eq 7]] صح، لكن [[07 == 7]] غلط لأنها مقارنة نصوص |
| [[[[ $n -ne 3 ]]]] | not equal: مش بيساوي |
| [[[[ $n -lt 10 ]]]] | less than: أصغر من |
| [[[[ $n -le 7 ]]]] | less or equal: أصغر من أو بيساوي (7 نجحت مع 7) |
| [[[[ $n -gt 5 ]]]] | greater than: أكبر من |
| [[[[ $n -ge 8 ]]]] | greater or equal: أكبر من أو بيساوي. 7 مش ≥ 8 ففشل وطبع [[not ge 8]] |
| [[[[ 10 < 9 ]]]] | نجح! لأن [[<]] بيقارن **نصوص** ([[1]] قبل [[9]]). للأرقام [[-lt]] أو [[(( 10 < 9 ))]] |
| [[[ "" -lt 5 ]]] | قيمة فاضية في اختبار أرقام = [[integer expression expected]] و exit 2. اديله default: [[$__{n:-0}]] |

## الخلاصة

| الاختبار | صح لو |
|---|---|
| [[-f F]] / [[-d F]] / [[-e F]] | ملف / فولدر / أي حاجة موجودة |
| [[-z S]] / [[-n S]] | النص فاضي / مش فاضي |
| [[==]] / [[!=]] | نصين زي بعض / مختلفين |
| [[-eq -ne -gt -lt -ge -le]] | مقارنة أرقام: يساوي، مش يساوي، أكبر، أصغر، أكبر أو يساوي، أصغر أو يساوي |
| [[&&]] / [[||]] / [[!]] | و / أو / عكس |
| [[if أمر; then]] | الأمر رجع 0 |`,
          lines: [
            R`بنحفظ اسم الملف مرة واحدة فوق، فلو حبيت تفحص ملف تاني تغيّره في مكان واحد بس بدل ما تدوّر عليه في كل السطور.`,
            R`[[if]] بيشغّل الاختبار اللي بين الأقواس المربعة المزدوجة ويبص على نتيجته. [[-f]] بتنجح لو فيه ملف عادي بالاسم ده، وعلامات التنصيص حوالين [[$FILE]] بتحمي الأسامي اللي فيها مسافات. لازم مسافة بعد فتحة الأقواس وقبل قفلتها، و [[;]] بتسمح إن [[then]] تيجي على نفس السطر، و [[then]] معناها «يبقى نفّذ اللي تحت».`,
            R`بيتنفذ بس لو [[-f]] نجحت. المسافات في أول السطر للقراية بس، و bash مش محتاجها.`,
            R`[[elif]] يعني else if: بيتفحص بس لو الشرط اللي فوقه فشل. [[-d]] بتنجح لو فيه فولدر بالاسم ده. وتقدر تحط [[elif]] كتير ورا بعض.`,
            R`بيتنفذ لو [[.env]] طلع فولدر. بيحصل فعلًا: Docker لو عملت mount لملف مش موجود بيعمل مكانه فولدر بنفس الاسم، والسكربت هنا بيكشف ده بدل ما يتلخبط.`,
            R`[[else]] بتتنفذ لو كل الشروط اللي فوقها فشلت، ومن غير شرط ولا [[then]] بعدها.`,
            R`بيطبع إن الملف مش موجود. في سكربت حقيقي هنا تنسخ [[.env.example]] أو تقف بـ [[exit 1]] برسالة واضحة.`,
            R`[[fi]] (if بالمقلوب) بتقفل الـ if كلها بالـ elif والـ else. لو نسيتها bash هيقول [[syntax error: unexpected end of file]].`,
            R`[[find .]] بيدوّر في الفولدر الحالي، و [[-maxdepth 1]] ميدخلش جوه الفولدرات اللي فيه، و [[-type f]] ملفات بس من غير فولدرات. بيطبع مسار في كل سطر، والـ pipe بيبعتهم لـ [[wc -l]] يعدّهم، والرقم بيتحط في [[COUNT]]. وعلى عكس [[ls]] بيعد الملفات المخفية كمان.`,
            R`[[-gt]] (greater than) مقارنة أرقام: أكبر من ١٠. متستخدمش [[>]] هنا لأنها جوه الأقواس دي بتقارن كنصوص بالترتيب الأبجدي. و [[&&]] جوه الاختبار معناها «و»: الشرطين لازم ينجحوا، و [[!=]] النصين مختلفين، يعني اليوزر مش [[root]].`,
            R`بيتنفذ بس لو الشرطين نجحوا مع بعض: الملفات أكتر من ١٠ واليوزر مش root.`,
            R`بتقفل الـ if التانية، وبعدها السكربت بيكمّل عادي.`,
            R`[[if]] بتاخد أي أمر مش الأقواس بس، وبتبص على الـ exit code بتاعه. [[command -v docker]] بيطبع مسار docker ويرجّع 0 لو موجود، و 1 لو مش موجود. [[> /dev/null]] بيرمي المسار اللي اتطبع عشان ميظهرش، و [[!]] بتعكس النتيجة، فالكلام اللي تحت يتنفذ لما docker يكون مش موجود.`,
            R`بيقول لليوزر إن Docker مش متسطب. في سكربت حقيقي حط بعده [[exit 1]]، عشان السكربت ميكمّلش ويقع بعدين بـ error ملخبط.`,
            R`بتقفل الـ if التالتة، وده آخر السكربت.`
          ],
          sol: R`في فولدر مفيهوش package.json بيطبع [[No package.json here]] و exit 1. في فولدر فيه package.json ومفيش node_modules بيطبع [[Installing...]] وبعده خرج npm. ولو node_modules موجود: [[node_modules already there]] ومش بيشغّل npm خالص.

مفاجأة ممكن تقابلك: لو package.json ملوش أي dependencies، [[npm install]] مش بيعمل node_modules أصلًا، فالسكربت هيقول Installing كل مرة، وده مش غلط في السكربت. وخلي بالك من المسافات جوه الأقواس المربعة وبعد [[!]]: لو لزقت القوسين في اللي بعدهم، bash هيفتكرهم اسم أمر ويطلّع [[command not found]]، ولو لزقت [[!]] في [[-f]] هيطلّع [[syntax error]].`,
          solCode: R`#!/usr/bin/env bash
if [[ ! -f package.json ]]; then
  echo "No package.json here"
  exit 1
fi

if [[ ! -d node_modules ]]; then
  echo "Installing..."
  npm install
else
  echo "node_modules already there"
fi`,
          ref: [
            { t: R`bash(1): Compound Commands (if، والاختبار بالأقواس المزدوجة) و CONDITIONAL EXPRESSIONS`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: test ([ ])`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/test.html" },
            { t: R`find(1): -size و التقريب لفوق`, url: "https://man7.org/linux/man-pages/man1/find.1.html" },
          ],
          pre: [
            "bash/$?",
            "bash/$1 و $# و $@",
            "bash/chmod",
          ],
        },
        {
          cmd: "=~ و BASH_REMATCH",
          title: "regex وأنماط جوه الشرط",
          desc: R`جوه الأقواس المزدوجة بتاعة [[if]] فيه طريقتين تقارن نص بنمط. [[==]] مع نمط زي الـ wildcards: [[$FILE == *.pdf]] معناها «بينتهي بـ .pdf»، والنمط لازم يبقى من غير علامات تنصيص عشان يتفهم نمط. و [[=~]] مع regex كامل: [[^]] أول النص، و [[$]] آخره، و [[ [0-9]+ ]] رقم أو أكتر، و [[\.]] نقطة حرفية.

ولو الـ regex فيه أقواس عادية [[( )]]، كل جزء بيطابق جواها بيتحفظ في array اسمها [[BASH_REMATCH]]: [[$__{BASH_REMATCH[1]}]] أول قوس، و [[$__{BASH_REMATCH[2]}]] التاني، و [[$__{BASH_REMATCH[0]}]] الحتة اللي طابقت كلها. فبتتحقق من الشكل وتطلّع الأجزاء في خطوة واحدة.

أهم قاعدة: الـ regex على يمين [[=~]] من غير علامات تنصيص، لأن التنصيص بيخليه نص حرفي. ولو الـ regex طويل أو فيه مسافات، حطه في متغير الأول واكتب [[=~ $EMAIL_RE]]، زي سطر الإيميل في المثال. ولو رموز الـ regex نفسها غريبة عليك، شوفها في تاب «الرموز».`,
          example: R`#!/usr/bin/env bash
VERSION="v2.14.3"
if [[ $VERSION =~ ^v([0-9]+)\.([0-9]+)\.([0-9]+)$ ]]; then
  echo "major=$__{BASH_REMATCH[1]} minor=$__{BASH_REMATCH[2]} patch=$__{BASH_REMATCH[3]}"
else
  echo "not a version: $VERSION"
fi

EMAIL_RE='^[^@ ]+@[^@ ]+\.[a-z]{2,}$'
[[ "ali@example.com" =~ $EMAIL_RE ]] && echo "looks like an email"

FILE="report.PDF"
if [[ $FILE == *.pdf || $FILE == *.PDF ]]; then
  echo "PDF file"
fi`,
          try: R`غيّر VERSION لـ [[2.14]] وبعدين [[v10.0.1-beta]] وشوف النتيجة، وبعدين حط الـ regex بتاع النسخة بين علامات تنصيص وشغّله تاني على [[v2.14.3]].`,
          practice: [
            { lvl: 'سريع', t: R`[[isnum.sh]] بيخرج بـ 0 لو أول argument رقم صحيح موجب، و 1 لو لأ، بشرط =~ و regex [[^[0-9]+$]].`, done: R`[[bash isnum.sh 42; echo $?]] بيطبع [[0]]، و [[bash isnum.sh 4a2]] و [[bash isnum.sh ""]] (فاضي) بيطبعوا [[1]].`, sol: R`~~~bash isnum.sh
#!/usr/bin/env bash
# isnum.sh X: exit 0 if X is a whole number (digits only), 1 if not
[[ $1 =~ ^[0-9]+$ ]]
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ cat isnum.sh
#!/usr/bin/env bash
# isnum.sh X: exit 0 if X is a whole number (digits only), 1 if not
[[ $1 =~ ^[0-9]+$ ]]
$ bash isnum.sh 42; echo $?
0
$ bash isnum.sh 4a2; echo $?
1
$ bash isnum.sh ""; echo $?
1
$ bash isnum.sh -5; echo $?
1
~~~

**ليه كده:** السكربت سطر واحد، والـ exit code بتاع سكربت هو بتاع آخر أمر فيه، فنتيجة [[[[ =~ ]]]] (0 أو 1) هي نتيجة السكربت. [[^]] أول النص و [[$]] آخره، فلازم النص **كله** أرقام: [[4a2]] فيه حرف، و [[""]] مفيهوش ولا رقم ([[+]] معناها مرة أو أكتر)، و [[-5]] فيه [[-]]. ([[007]] و [[0]] بيعدّوا، لو عايز تمنعهم الـ regex يبقى [[^[1-9][0-9]*$]].)

**الغلطة الشائعة:** تحط الـ regex بين علامات تنصيص. جوه [[[[ ]]]] أي جزء متنصّص على يمين [[=~]] بيتقارن كنص حرفي، فبقى بيدوّر على الكلام [[^[0-9]+$]] نفسه. الطريقة المضمونة: حط الـ regex في متغير واكتبه من غير تنصيص:

~~~text اتشغّل فعلًا (ترمنال bash)
$ [[ 42 =~ "^[0-9]+$" ]]; echo $?
1
$ r="^[0-9]+$"; [[ 42 =~ $r ]]; echo $?
0
~~~` },
            { lvl: 'تطبيق', t: R`سطر لوج زي [[2026-10-29 14:03:11 ERROR db timeout]]: طلّع منه التاريخ والمستوى والرسالة بـ regex في متغير فيه ٤ أقواس: [[re='^([0-9-]+) ([0-9:]+) ([A-Z]+) (.*)$']].`, done: R`[[echo "level=$__{BASH_REMATCH[3]} msg=$__{BASH_REMATCH[4]}"]] بيطبع [[level=ERROR msg=db timeout]]، والرسالة كاملة بالمسافة اللي جواها.`, sol: R`~~~bash
line='2026-10-29 14:03:11 ERROR db timeout'
re='^([0-9-]+) ([0-9:]+) ([A-Z]+) (.*)$'
[[ $line =~ $re ]] && echo "date=$__{BASH_REMATCH[1]} time=$__{BASH_REMATCH[2]}"
echo "level=$__{BASH_REMATCH[3]} msg=$__{BASH_REMATCH[4]}"
echo "whole=$__{BASH_REMATCH[0]}"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ line='2026-10-29 14:03:11 ERROR db timeout'
$ re='^([0-9-]+) ([0-9:]+) ([A-Z]+) (.*)$'
$ [[ $line =~ $re ]] && echo "date=$__{BASH_REMATCH[1]} time=$__{BASH_REMATCH[2]}"
date=2026-10-29 time=14:03:11
$ echo "level=$__{BASH_REMATCH[3]} msg=$__{BASH_REMATCH[4]}"
level=ERROR msg=db timeout
$ echo "whole=$__{BASH_REMATCH[0]}"
whole=2026-10-29 14:03:11 ERROR db timeout
~~~

**ليه كده:** كل قوسين في الـ regex بيمسكوا جزء، و bash بيحطه في [[BASH_REMATCH]] بالترتيب: [[[1]]] أول قوسين (أرقام و [[-]] = التاريخ)، و [[[2]]] (أرقام و [[:]] = الوقت)، و [[[3]]] (حروف كابيتال = المستوى)، و [[[4]]] [[(.*)]] أي حاجة لآخر السطر، فالرسالة جت كاملة بالمسافة اللي فيها. و [[[0]]] الجزء اللي طابق كله.

**الغلطة الشائعة:** تستخدم [[\d]] زي Python أو JavaScript. bash بيستخدم ERE بتاع POSIX اللي مفيهوش [[\d]]، فاكتب [[[0-9]]] (أو [[[[:digit:]]]]). وكمان [[BASH_REMATCH]] بتتمسح مع أي [[=~]] جديد، فاحفظ اللي محتاجه في متغيرات قبل ما تعمل match تاني:

~~~text اتشغّل فعلًا (ترمنال bash)
$ [[ 42 =~ ^\d+$ ]]; echo $?
1
$ [[ 42 =~ ^[0-9]+$ ]]; echo $?
0
$ line="2026-10-29 ERROR db"; [[ $line =~ ^([0-9-]+)\ ([A-Z]+) ]]; d=$__{BASH_REMATCH[1]}
$ [[ v2 =~ ^v([0-9]+) ]]; echo "BASH_REMATCH[1]=$__{BASH_REMATCH[1]} saved d=$d"
BASH_REMATCH[1]=2 saved d=2026-10-29
~~~` },
            { lvl: 'تحدي', t: R`[[bump.sh VERSION patch|minor|major]]: بياخد [[v2.14.3]] ويطبع النسخة الجاية. الأرقام من BASH_REMATCH والحساب بـ [[$(( ))]]، والنسخة الغلط رسالة على stderr و exit 2.`, done: R`[[bash bump.sh v2.14.3 minor]] بيطبع [[v2.15.0]]، و [[major]] بيطبع [[v3.0.0]]، و [[patch]] بيطبع [[v2.14.4]]. و [[bash bump.sh 2.14 patch; echo $?]] بيطبع الرسالة و [[2]].`, sol: R`~~~bash bump.sh
#!/usr/bin/env bash
# bump.sh vX.Y.Z patch|minor|major: prints the next version
re='^v([0-9]+)\.([0-9]+)\.([0-9]+)$'
if [[ ! $1 =~ $re ]]; then
  echo "bump.sh: not a version: '$1' (want vX.Y.Z)" >&2
  exit 2
fi
major=$__{BASH_REMATCH[1]}
minor=$__{BASH_REMATCH[2]}
patch=$__{BASH_REMATCH[3]}
if [[ $2 == major ]]; then
  echo "v$(( 10#$major + 1 )).0.0"
elif [[ $2 == minor ]]; then
  echo "v$major.$(( 10#$minor + 1 )).0"
elif [[ $2 == patch ]]; then
  echo "v$major.$minor.$(( 10#$patch + 1 ))"
else
  echo "Usage: bump.sh vX.Y.Z patch|minor|major" >&2
  exit 2
fi
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash bump.sh v2.14.3 minor
v2.15.0
$ bash bump.sh v2.14.3 major
v3.0.0
$ bash bump.sh v2.14.3 patch
v2.14.4
$ bash bump.sh 2.14 patch; echo $?
bump.sh: not a version: '2.14' (want vX.Y.Z)
2
$ bash bump.sh v2.08.1 minor
v2.9.0
~~~

**ليه كده:**
- الـ regex في متغير [[re]] ومن غير تنصيص على يمين [[=~]] (التمرين الأول)، والتلات أقواس بيطلّعوا major و minor و patch.
- [[[[ ! ... ]]]]: لو النسخة مش بالشكل ده، الرسالة على stderr ([[>&2]]) و exit 2 (استخدام غلط).
- الحساب جوه [[$(( ))]]، والـ [[10#]] قبل الرقم معناها «ده رقم عشري». ومع major بنصفّر الاتنين اللي بعده، ومع minor بنصفّر patch بس، زي ما semver بيقول.

**الغلطة الشائعة:** تنسى [[10#]]. أي رقم بيبدأ بـ 0 الـ [[$(( ))]] بيعتبره octal (نظام التمانية)، و [[08]] مش رقم octal صحيح، فالسكربت كان هيقع على [[v2.08.1 minor]]:

~~~text اتشغّل فعلًا (ترمنال bash)
$ m=08; echo $(( m + 1 ))
bash: 08: value too great for base (error token is "08")
$ echo $(( 10#$m + 1 ))
9
~~~` },
          ],
          flag: "script",
          mac: ["both", "[[=~]] و [[BASH_REMATCH]] شغالين في bash 3.2 بتاع الماك زي ما هم."],
          deep: {
            why: "السكربت بياخد مدخلات من بره: رقم نسخة، أو إيميل، أو اسم branch، أو اسم ملف. قبل ما تستخدمها لازم تتأكد إن شكلها صح، وساعات محتاج تطلّع جزء منها (الـ major من v2.14.3، أو التاريخ من اسم ملف). من غير =~ هتعمل ده بـ grep و cut و sed في كذا سطر.",
            how: R`[[==]] جوه الأقواس المزدوجة بيقارن بنمط زي الـ wildcards اللي في المستوى ١: [[*]] أي حاجة، و [[?]] حرف واحد. ده أسهل لأسئلة زي «بينتهي بـ .pdf؟» أو «بيبدأ بـ feature/؟». و [[||]] جوه الأقواس معناها «أو».

[[=~]] بيستخدم regex من نوع ERE، نفس اللي [[grep -E]] بيفهمه. والـ regex بيطابق أي جزء من النص إلا لو حطيت [[^]] و [[$]]: من غيرهم «abc» فيها «b» فتعدّي. وبيرجع 0 لو طابق، و 1 لو لأ، و 2 لو الـ regex نفسه مكتوب غلط.

[[BASH_REMATCH]] بتتملي من جديد بعد كل مقارنة ناجحة، فانسخ اللي محتاجه في متغيرات على طول قبل أي [[=~]] تاني.

وليه المتغير في سطر الإيميل؟ لأن الـ regex فيه مسافة جوه الأقواس المربعة، ولو كتبته مباشرة بعد [[=~]] bash هيقسمه عند المسافة ويطلّع syntax error. في المتغير بيتكتب بين single quotes مرة واحدة وخلاص. وده regex تقريبي للإيميل يكفي تمسك بيه الغلط الواضح، مش فحص كامل.`,
            when: "تتحقق من argument قبل ما تستخدمه (رقم، تاريخ، نسخة). تطلّع أجزاء من اسم ملف أو branch. تختار تصرف حسب الامتداد.",
            mistakes: R`الـ regex بين علامات تنصيص، فيبقى نص حرفي ومش هيطابق أبدًا. ونسيان [[^]] و [[$]]، فـ «12abc» تعدّي على إنها رقم لأن فيها رقم. وكتابة [[\d]] زي JavaScript: مش مدعومة هنا وبتطابق حرف d، اكتب [[ [0-9] ]]. وإنك تكتب نمط [[==]] بين علامات تنصيص، فبيدوّر على نجمة حرفية في الاسم.`
          },
          teach: R`## الفكرة

المثال ٣ أسئلة على نصوص: رقم النسخة شكله صح؟ (ونطلّع أجزاءه)، الإيميل شكله إيميل؟، الملف PDF؟. اتجرب في container أوبونتو 24.04 (bash 5.2)، والسكربت بياخد النسخة من [[$1]] عشان نجرّب كذا قيمة.

---

## ١ لـ ٣. regex بأجزاء

~~~bash
if [[ $VERSION =~ ^v([0-9]+)\.([0-9]+)\.([0-9]+)$ ]]; then
~~~

### [[=~]]

«النص اللي على الشمال بيطابق الـ regex اللي على اليمين؟». يرجّع 0 لو طابق، و 1 لو لأ، و 2 لو الـ regex نفسه غلط (جربنا [[(]] لوحدها في متغير: 2).

### الـ regex حتة حتة

| الحتة | معناها |
|---|---|
| [[^]] | لازم المطابقة تبدأ من أول النص |
| [[v]] | حرف v نفسه |
| [[([0-9]+)]] | رقم أو أكتر ([[+]])، والقوسين بيحفظوه |
| [[\.]] | نقطة حرفية (النقطة لوحدها = أي حرف) |
| [[$]] | لازم المطابقة توصل لآخر النص من غير زيادة |

### [[BASH_REMATCH]]

array بيتملي بعد المطابقة: [[0]] الحتة اللي طابقت كلها، و [[1]] و [[2]] و [[3]] اللي جوه كل قوس بالترتيب. جربنا [[$__{BASH_REMATCH[0]}]] فطلعت [[v2.14.3]]، وعدد العناصر 4:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ V=v2.14.3; [[ $V =~ ^v([0-9]+)\.([0-9]+)\.([0-9]+)$ ]]; echo "[0]=$__{BASH_REMATCH[0]} count=$__{#BASH_REMATCH[@]}"
[0]=v2.14.3 count=4
$ re="("; [[ abc =~ $re ]]; echo $?
2
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh؛ re.sh هو المثال بس VERSION="$1"، فكل تشغيلة بتطبع سطر الإيميل والـ PDF كمان)
$ bash re.sh v2.14.3; bash re.sh 2.14; bash re.sh v10.0.1-beta
major=2 minor=14 patch=3
looks like an email
PDF file
not a version: 2.14
looks like an email
PDF file
not a version: v10.0.1-beta
looks like an email
PDF file
~~~

التانية مفيهاش v ولا جزء تالت، والتالتة فيها [[-beta]] بعد آخر رقم و [[$]] بتشترط النص يخلص هناك.

---

## ٧ و ٨. regex في متغير

~~~bash
EMAIL_RE='^[^@ ]+@[^@ ]+\.[a-z]{2,}$'
[[ "ali@example.com" =~ $EMAIL_RE ]] && echo "looks like an email"
~~~

- [[^@ ]] بين قوسين مربعين وبعدها [[+]]: الأقواس المربعة مجموعة حروف، و [[^]] **جواها** معناها «أي حرف ما عدا»، يعني حرف أو أكتر مش [[@]] ولا مسافة.
- [[a-z]] بين قوسين مربعين وبعدها [[{2,}]]: حرفين سمول أو أكتر (من ٢ لأي عدد).

ليه في متغير؟ الـ regex فيه مسافة. كتبناه مباشرة بعد [[=~]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh؛ email-direct.sh فيه السطر ده بس)
$ cat email-direct.sh; bash email-direct.sh; echo "exit=$?"
[[ "ali@example.com" =~ ^[^@ ]+@[^@ ]+\.[a-z]{2,}$ ]] && echo "looks like an email"
email-direct.sh: line 1: syntax error in conditional expression
email-direct.sh: line 1: syntax error near $__bt]+@[^@'
email-direct.sh: line 1: $__bt[[ "ali@example.com" =~ ^[^@ ]+@[^@ ]+\.[a-z]{2,}$ ]] && echo "looks like an email"'
exit=2
~~~

bash قسمه عند المسافة. في المتغير بيتكتب مرة بين single quotes، ويتحط بعد [[=~]] **من غير** تنصيص. والناتج: [[looks like an email]].

---

## ١٠. [[==]] مع wildcards

~~~bash
if [[ $FILE == *.pdf || $FILE == *.PDF ]]; then
~~~

[[==]] جوه الأقواس المزدوجة بيقارن بنمط wildcards مش regex: [[*]] أي حاجة. و [[||]] «أو». [[report.PDF]] طابقت التاني: [[PDF file]].

---

## علامات التنصيص بتلغي النمط

| الكتابة | النتيجة |
|---|---|
| regex النسخة بين علامات تنصيص | [[quoted: no match]] حتى على v2.14.3 |
| [["*.pdf"]] بعد [[==]] | بيدوّر على نجمة حرفية، فمطابقش |
| [[\d]] بدل [[0-9]] بين قوسين مربعين | مطابقش 5، وطابق حرف d (مش مدعوم هنا) |

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ [[ v2.14.3 =~ "^v([0-9]+)\.([0-9]+)\.([0-9]+)$" ]] || echo "quoted: no match"
quoted: no match
$ F=report.pdf; [[ $F == "*.pdf" ]] || echo "quoted *.pdf: no match"
quoted *.pdf: no match
$ [[ 5 =~ [\d] ]] || echo "5: no match"; [[ d =~ [\d] ]] && echo "d: match"
5: no match
d: match
~~~

---

## الخلاصة

~~~text
==  نمط wildcards (* و ?)، من غير تنصيص
=~  regex (ERE زي grep -E)، من غير تنصيص، والطويل في متغير
^ و $          أول وآخر النص، عشان المطابقة تبقى للنص كله
BASH_REMATCH   [0] المطابقة كلها، [1] و [2] ... الأقواس
~~~

وعلى الماك شغالين في bash 3.2 زي ما هم، حتى قاعدة «التنصيص بيلغي الـ regex». جربناهم في الـ image الرسمية [[bash:3.2]] (نفس نسخة الماك بس على لينكس):

~~~text اتشغّل فعلًا (docker image bash:3.2، bash 3.2.57؛ re.sh نفس الملف و q.sh سطر التنصيص)
$ bash --version | head -1
GNU bash, version 3.2.57(1)-release (x86_64-pc-linux-musl)
$ bash re.sh v2.14.3; bash re.sh v10.0.1-beta
major=2 minor=14 patch=3
looks like an email
PDF file
not a version: v10.0.1-beta
looks like an email
PDF file
$ cat q.sh; bash q.sh
[[ v2.14.3 =~ "^v([0-9]+)\.([0-9]+)\.([0-9]+)$" ]] || echo "quoted: no match"
quoted: no match
~~~`,
          lines: [
            R`نص بشكل رقم إصدار زي tags بتاعة git. هنتأكد إن شكله صح، ونطلّع منه الأرقام التلاتة.`,
            R`[[=~]] بتقارن بـ regex، وبتشتغل جوه الأقواس المربعة المزدوجة بس. [[^]] لازم يبدأ من أول النص، و [[v]] حرف v نفسه، وكل رقم أو أكتر محطوط بين قوسين عادية عشان يتحفظ لوحده، و [[\.]] نقطة حرفية (النقطة لوحدها يعني أي حرف)، و [[$]] لازم يخلص هنا. والـ regex مكتوب من غير علامات تنصيص؛ لو حطيتها bash هيدوّر على الكلام ده حرفيًا.`,
            R`بعد ما [[=~]] تنجح، bash بيملا array اسمها [[BASH_REMATCH]]: العنصر 0 النص كله اللي اتطابق، و 1 و 2 و 3 اللي جوه القوسين بالترتيب. فيطبع [[major=2 minor=14 patch=3]].`,
            R`[[else]] بتتنفذ لو النص مش بالشكل ده، زي [[v2.14]] أو [[2.14.3]] من غير [[v]].`,
            R`بيطبع القيمة الغلط نفسها، عشان اللي شغّل السكربت يشوف إيه اللي مكتوب غلط بدل رسالة عامة.`,
            R`[[fi]] بتقفل الـ if بتاعة رقم الإصدار.`,
            R`بنحط الـ regex في متغير بين single quotes، عشان المسافة والرموز اللي جواه متحتاجش escape لو اتكتبت مباشرة في الاختبار. معناه: حرف أو أكتر مش [[@]] ولا مسافة، وبعدين [[@]]، ودومين، و [[\.]] نقطة، وامتداد حرفين أو أكتر ([[{2,}]]). ده فحص بسيط للشكل، مش تأكيد إن الإيميل موجود.`,
            R`[[$EMAIL_RE]] على يمين [[=~]] من غير علامات تنصيص عشان تتعامل كـ regex؛ لو حطيتها في علامات تنصيص هتتقارن كنص حرفي وتفشل. ولو طابق، [[&&]] بتطبع الرسالة.`,
            R`اسم ملف بامتداد كابيتال، زي اللي بيجي من الكاميرات وويندوز. ومقارنة [[==]] بتفرّق بين الكابيتال والسمول.`,
            R`[[==]] مع نمط على اليمين من غير تنصيص بيبقى wildcards مش regex: [[*.pdf]] يعني أي حاجة بتخلص بـ [[.pdf]]. و [[||]] معناها «أو»: يكفي واحد ينجح. لو حطيت النمط في علامات تنصيص هيتقارن حرفيًا. وامتداد زي [[.Pdf]] مش هيتمسك؛ للحالة دي حوّل الاسم لسمول الأول بـ [[$__{FILE,,}]].`,
            R`بيتنفذ هنا لأن النمط التاني [[*.PDF]] طابق الاسم.`,
            R`[[fi]] بتقفل الـ if بتاعة الامتداد، وده آخر السكربت.`
          ],
          sol: R`مع [[v2.14.3]]: [[major=2 minor=14 patch=3]] و [[looks like an email]] و [[PDF file]]. مع [[2.14]]: [[not a version: 2.14]]، لأن مفيش v ومفيش جزء تالت. ومع [[v10.0.1-beta]]: [[not a version]] برضه، لأن [[$]] بتشترط إن النص يخلص بعد آخر رقم و [[-beta]] زيادة.

ولما تحط الـ regex بين علامات تنصيص، حتى [[v2.14.3]] بيطلع [[not a version]]: bash بقى بيدوّر على النص الحرفي «^v([0-9]+)...» جوه النسخة، ومش لاقيه. ولو عايز النوعين (v وبدونها)، خلي الـ v اختيارية: [[^v?([0-9]+)]].`,
          ref: [
            { t: R`bash(1): الاختبار بـ =~ و BASH_REMATCH`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`regex(7): الـ Extended Regular Expressions اللي =~ بيستخدمها`, url: "https://man7.org/linux/man-pages/man7/regex.7.html" },
            { t: R`Semantic Versioning 2.0.0`, url: "https://semver.org/" },
          ],
          pre: [
            "bash/if",
            "bash/grep",
            "bash/$(( ))",
          ],
        },
        {
          cmd: "case",
          title: "اختيارات كتير",
          desc: R`[[case]] بيقارن قيمة واحدة بكذا احتمال، وينفّذ أوامر الاحتمال اللي طابق. أنضف بكتير من [[if]] و [[elif]] ورا بعض، وأشهر استخدام سكربت بأوامر فرعية: [[./ctl.sh start]] و [[./ctl.sh stop]].

الشكل: [[case "$1" in]]، وبعدين كل احتمال وبعده [[)]] وبعده الأوامر، وبيخلص بـ [[;;]] (معناها «خلصت، اخرج من الـ case»). والاحتمالات ممكن تبقى أنماط زي الـ wildcards: [[*.log)]]، أو أكتر من كلمة بـ [[|]]: [[start|up)]]. و [[*)]] لوحدها «أي حاجة تانية»، ودايمًا آخر واحد وفيه رسالة الاستخدام و [[exit 1]]. وفي الآخر [[esac]] (case بالمقلوب).

و [[$0]] في الرسالة اسم السكربت. ومتنساش [[;;]]، ومتحطش أي احتمال بعد [[*)]] لأنه مش هيوصله أبدًا.`,
          example: R`#!/usr/bin/env bash
case "$1" in
  start) docker compose up -d ;;
  stop)  docker compose down ;;
  logs)  docker compose logs -f ;;
  *)     echo "Usage: $0 {start|stop|logs}"; exit 1 ;;
esac`,
          try: "اعمل السكربت ده وشغّله بـ [[./ctl.sh start]] و [[./ctl.sh xyz]]، وبعدين ضيف اختيار restart بيعمل down وبعده up.",
          practice: [
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[type.sh]] بيطبع image لـ [[*.jpg|*.png]]، و text لـ [[*.txt|*.md]]، و other لأي حاجة تانية. جرّبه على [[a.png]] و [[a.txt]] و [[a.PNG]].`, done: R`[[a.PNG]] بيطلع other، لأن أنماط case حساسة للحروف الكابيتال. صلّحها بـ [[case "$__{1,,}" in]] لحد ما [[a.PNG]] يطلع image.`, sol: R`~~~bash type.sh
#!/usr/bin/env bash
case "$__{1,,}" in
  *.jpg|*.png) echo image ;;
  *.txt|*.md)  echo text ;;
  *)           echo other ;;
esac
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali: النسخة القديمة بـ "$1" الأول، وبعدها "$__{1,,}")
$ cat type.sh
#!/usr/bin/env bash
case "$1" in
  *.jpg|*.png) echo image ;;
  *.txt|*.md)  echo text ;;
  *)           echo other ;;
esac
$ for f in a.png a.txt a.PNG; do echo "$f: $(bash type.sh $f)"; done
a.png: image
a.txt: text
a.PNG: other
$ head -2 type.sh
#!/usr/bin/env bash
case "$__{1,,}" in
$ for f in a.png a.txt a.PNG; do echo "$f: $(bash type.sh $f)"; done
a.png: image
a.txt: text
a.PNG: image
~~~

**ليه كده:** أنماط case بتفرّق بين الحروف الكبيرة والصغيرة، فـ [[a.PNG]] مطابقش [[*.png]] ووقع في [[*)]]. [[$__{1,,}]] (bash 4 وبعده) بتطلّع نسخة small من [[$1]] **للمقارنة بس**، والمتغير نفسه زي ما هو. و [[|]] جوه النمط معناها «أو».

**الغلطة الشائعة:** تزوّد [[*.PNG|*.Png|*.pNg]] بإيدك وتنسى واحدة. أو تحط [[shopt -s nocasematch]] في نص السكربت وتنساها شغالة، فكل مقارنة و case بعدها بقت مبتفرّقش بين الحروف من غير ما تاخد بالك:

~~~text اتشغّل فعلًا (ترمنال bash)
$ shopt -s nocasematch
$ [[ ABC == abc ]] && echo "same?!"
same?!
$ case PNG in png) echo "matched png";; esac
matched png
~~~

[[$__{1,,}]] تأثيرها في السطر ده بس.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[arch.sh]] زي أي installer حقيقي: حوّل ناتج [[uname -m]] لاسم المعمارية اللي في اسم الملف اللي هتنزّله. [[x86_64]] تبقى amd64، و [[aarch64|arm64]] تبقى arm64، وأي حاجة تانية unsupported و exit 1. خلّي الـ argument اختياري عشان تجرّب: [[ARCH="$__{1:-$(uname -m)}"]].`, done: R`على جهاز Intel أو AMD عادي [[bash arch.sh]] بيطبع amd64، و [[bash arch.sh arm64]] بيطبع arm64، و [[bash arch.sh armv7l; echo $?]] بيطبع unsupported و [[1]].`, sol: R`~~~bash arch.sh
#!/usr/bin/env bash
# arch.sh [ARCH]: the name installers put in the file name (amd64 / arm64)
ARCH="$__{1:-$(uname -m)}"
case "$ARCH" in
  x86_64)        echo amd64 ;;
  aarch64|arm64) echo arm64 ;;
  *)             echo "unsupported: $ARCH" >&2; exit 1 ;;
esac
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 على جهاز x86_64، يوزر ali)
$ uname -m
x86_64
$ bash arch.sh
amd64
$ bash arch.sh arm64
arm64
$ bash arch.sh armv7l; echo $?
unsupported: armv7l
1
~~~

**ليه كده:** [[uname -m]] بيطبع اسم المعمارية بلغة الكيرنل ([[x86_64]] أو [[aarch64]])، لكن ملفات التنزيل بتتسمى بأسامي Debian و Go ([[amd64]] و [[arm64]]). الـ case بيترجم. والماك بيقول [[arm64]] مش [[aarch64]]، عشان كده [[aarch64|arm64]] في نفس الحالة. و [[$__{1:-$(uname -m)}]] بياخد الـ argument لو موجود، ولو لأ بيسأل الجهاز (درس [[$__{VAR:-default}]])، فتقدر تجرّب كل الحالات على جهاز واحد.

**الغلطة الشائعة:** تنسى [[*)]] في الآخر. ساعتها على جهاز [[armv7l]] (Raspberry Pi قديم) الـ case مبيعملش حاجة، فالـ installer يكمّل ويبني URL ناقص ويخرج 0 كأن كله تمام، والتنزيل بعدها هو اللي يقع بعيد عن السبب:

~~~text اتشغّل فعلًا (arch.v1.sh: نفس الـ case من غير *)، وبيبني URL التنزيل)
$ bash arch.v1.sh armv7l; echo "exit=$?"
https://example.com/dl/app-linux-.tar.gz
exit=0
~~~

اقفل أي case بحالة [[*)]] بتخرج برسالة.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** توقّع: [[f=a.txt; case "$f" in *) echo any;; *.txt) echo text;; esac]].`, done: R`طبع [[any]]: case بيقف عند أول نمط يطابق، و [[*]] بيطابق أي حاجة. عشان كده [[*)]] دايمًا آخر حالة. بعد ما بدّلت الترتيب طبع [[text]].`, sol: R`~~~bash
f=a.txt; case "$f" in *) echo any;; *.txt) echo text;; esac
f=a.txt; case "$f" in *.txt) echo text;; *) echo any;; esac
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ f=a.txt; case "$f" in *) echo any;; *.txt) echo text;; esac
any
$ f=a.txt; case "$f" in *.txt) echo text;; *) echo any;; esac
text
~~~

**ليه كده:** case بيجرّب الأنماط من فوق لتحت وبيقف عند **أول** واحد يطابق. [[*]] بيطابق أي حاجة، فلما جه الأول [[*.txt]] عمره ما اتجرّب. بعد التبديل [[*.txt]] اتجرّب الأول وطابق.

**الغلطة الشائعة:** تزوّد حالة جديدة في آخر case قديم (تحت [[*)]]) وتستغرب إنها مبتشتغلش. الحالة الجديدة مكانها **قبل** [[*)]] دايمًا، والأنماط المحددة قبل العامة ([[*.tar.gz]] قبل [[*.gz]]).` },
            { lvl: 'تحدي', t: R`**محاكاة:** [[ctl.sh start|stop|status|restart]] لسيرفر تجربة [[python3 -m http.server 8000]]: start بيشغّله في الخلفية ويكتب [[$!]] في [[app.pid]]، و stop بيعمل kill ويمسح الملف، و status بيخرج 0 لو شغال و 1 لو لأ (بـ [[kill -0]])، ومن غير argument يطبع Usage ويخرج 2.`, done: R`بعد [[./ctl.sh start]]، [[curl -s -o /dev/null -w '%{http_code}' localhost:8000]] بيطبع [[200]] و [[./ctl.sh status; echo $?]] بيطبع running و [[0]]. بعد stop، status بيطبع [[1]] والـ curl بيطبع [[000]] (موصلش للسيرفر خالص). و restart بيشتغل حتى لو السيرفر كان واقف.`, sol: R`~~~bash ctl.sh
#!/usr/bin/env bash
# ctl.sh start|stop|status|restart: a test web server on port 8000
PIDFILE=app.pid
case "$1" in
  start)
    if [[ -f $PIDFILE ]] && kill -0 "$(cat "$PIDFILE")" 2>/dev/null; then
      echo "already running (pid $(cat "$PIDFILE"))"
    else
      python3 -m http.server 8000 > server.log 2>&1 &
      echo $! > "$PIDFILE"
      echo "started (pid $!)"
    fi
    ;;
  stop)
    if [[ -f $PIDFILE ]]; then
      kill "$(cat "$PIDFILE")" 2>/dev/null
      rm -f "$PIDFILE"
      echo stopped
    else
      echo "not running"
    fi
    ;;
  status)
    if [[ -f $PIDFILE ]] && kill -0 "$(cat "$PIDFILE")" 2>/dev/null; then
      echo "running (pid $(cat "$PIDFILE"))"
      exit 0
    fi
    echo stopped
    exit 1
    ;;
  restart)
    "$0" stop
    "$0" start
    ;;
  *)
    echo "Usage: $0 {start|stop|status|restart}" >&2
    exit 2
    ;;
esac
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، تشغيلة واحدة)
$ ./ctl.sh; echo $?
Usage: ./ctl.sh {start|stop|status|restart}
2
$ ./ctl.sh start
started (pid 383)
$ curl -s -o /dev/null -w '%{http_code}\n' localhost:8000
200
$ ./ctl.sh status; echo $?
running (pid 383)
0
$ ./ctl.sh start
already running (pid 383)
$ ./ctl.sh restart
stopped
started (pid 402)
$ ./ctl.sh stop
stopped
$ ./ctl.sh status; echo $?
stopped
1
$ curl -s -o /dev/null -w '%{http_code}\n' localhost:8000
000
$ ./ctl.sh restart
not running
started (pid 416)
$ ./ctl.sh status; echo $?
running (pid 416)
0
~~~

**ليه كده:**
- **start:** [[&]] بيشغّل السيرفر في الخلفية، و [[$!]] فيه الـ PID بتاع آخر حاجة اتشغّلت في الخلفية، فبنكتبه في [[app.pid]]. ولو شغال أصلًا مبنشغّلش نسخة تانية (كانت هتقع لأن البورت مشغول).
- **[[kill -0 PID]]:** مبيبعتش signal حقيقي، بيسأل بس «البروسس دي موجودة وأقدر أكلّمها؟» ويخرج 0 أو 1.
- **status:** بيخرج 0 أو 1 فينفع [[./ctl.sh status || ./ctl.sh start]].
- **restart:** [[$0]] اسم السكربت نفسه، فبيكلّم نفسه بـ stop وبعدين start، وشغال حتى لو السيرفر كان واقف (طبع [[not running]] وبعدها [[started]]).
- **[[000]] من curl:** معناها إنه موصلش لأي سيرفر يرد، مش كود HTTP.

**الغلطة الشائعة:** تعتمد على وجود [[app.pid]] بس. لو السيرفر وقع لوحده (أو اتقتل بـ [[kill -9]]) الملف بيفضل موجود والسكربت يفضل يقول running والسيرفر ميت. عشان كده الفحص [[-f]] **و** [[kill -0]] مع بعض:

~~~text اتشغّل فعلًا (نفس الفولدر، بعد التشغيلة اللي فوق)
$ kill -9 "$(cat app.pid)"; sleep 0.5
$ [[ -f app.pid ]] && echo "pid file says: running"
pid file says: running
$ curl -s -o /dev/null -w '%{http_code}\n' localhost:8000
000
$ ./ctl.sh status; echo $?
stopped
1
$ ./ctl.sh start
started (pid 434)
$ ./ctl.sh stop
stopped
~~~` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** في [[man bash]] (دوّر بـ [[/;;&]]) اعرف الفرق بين [[;;]] و [[;&]] و [[;;&]]، وجرّب: [[case 5 in [0-9]) echo digit ;;& 5) echo five ;; esac]].`, done: R`طبع [[digit]] وبعده [[five]]: [[;;&]] بيكمّل يجرب الأنماط اللي بعده بدل ما يقف، و [[;&]] بينفّذ الحالة اللي بعده من غير ما يجربها. ([[;&]] و [[;;&]] في bash 4 وبعده، والماك عليه bash 3.2 القديم.)`, sol: R`~~~bash
case 5 in [0-9]) echo digit ;;& 5) echo five ;; esac
case 5 in [0-9]) echo digit ;; 5) echo five ;; esac
case 5 in 5) echo five ;& 9) echo nine ;; esac
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2، ترمنال)
$ case 5 in [0-9]) echo digit ;;& 5) echo five ;; esac
digit
five
$ case 5 in [0-9]) echo digit ;; 5) echo five ;; esac
digit
$ case 5 in 5) echo five ;& 9) echo nine ;; esac
five
nine
~~~

**ليه كده:**
- [[;;]] (العادي): نفّذ الحالة دي واخرج من case.
- [[;;&]]: نفّذ وكمّل **جرّب** الأنماط اللي بعدها، فـ [[5)]] اتجرّب وطابق وطبع five.
- [[;&]]: نفّذ الحالة اللي بعدها **من غير ما تجرّبها**، فـ [[9)]] مع إن 5 مش 9 طبع nine.

**الغلطة الشائعة:** تكتب [[;;&]] في سكربت هيشتغل على ماك. الماك عليه bash 3.2، و [[;&]] و [[;;&]] جم في bash 4، فالسكربت كله بيقع بـ syntax error قبل ما يشغّل أي سطر. جرّبناها في image الرسمية [[bash:3.2]] (نفس النسخة اللي على الماك، بس على Linux):

~~~text اتشغّل فعلًا (docker run bash:3.2)
$ cat fall.sh; bash fall.sh; echo $?
case 5 in [0-9]) echo digit ;;& 5) echo five ;; esac
fall.sh: line 1: syntax error near unexpected token $__bt&'
fall.sh: line 1: $__btcase 5 in [0-9]) echo digit ;;& 5) echo five ;; esac'
2
~~~

لو السكربت لازم يشتغل على الماك: إما [[;;]] بس، أو [[#!/usr/bin/env bash]] مع bash جديد من Homebrew، أو افحص النسخة في الأول (المشروع «النسخة كفاية؟» في الوحدة دي).` },
          ],
          flag: "script",
          deep: {
            why: "لما عندك قيمة واحدة وعايز تعمل حاجة مختلفة لكل احتمال (start و stop و logs)، سلسلة [[if/elif]] بتبقى طويلة ومزحومة. [[case]] أنضف.",
            how: R`[[case "$1" in]] بيقول «قارن القيمة دي بالاحتمالات اللي جاية». كل احتمال بيخلص بقوس [[)]]، وبعده الأوامر، وبعدين [[;;]] ومعناها «خلصت، اخرج من الـ case». والآخر [[esac]] (case بالمقلوب).

والاحتمالات ممكن تبقى patterns: [[*.log)]] أي حاجة بتنتهي بـ .log، و [[start|begin)]] أي واحدة من الاتنين. و [[*)]] لوحدها معناها «أي حاجة تانية»، ودايمًا بتبقى الأخيرة، وفيها رسالة الاستخدام.

و [[$0]] في رسالة الاستخدام بيطبع اسم السكربت، فالرسالة تفضل صح حتى لو غيّرت اسمه.`,
            when: "سكربت إدارة واحد بأوامر فرعية: [[./app.sh start]]، و [[./app.sh logs]]. وقوائم اختيارات.",
            mistakes: "نسيان [[;;]]. ونسيان [[*)]]، فلو اليوزر كتب حاجة غلط السكربت ميعملش حاجة ومش هيقول ليه."
          },
          teach: R`## الفكرة

[[case]] بياخد قيمة واحدة ويقارنها بقايمة أنماط من فوق لتحت، وأول واحد يطابق ينفّذ أوامره ويخرج. اتجرب في container أوبونتو 24.04؛ مفيش Docker جوه الـ container فبدّلنا أوامر [[docker compose]] بـ [[echo]] بتطبع الأمر، والفكرة نفسها.

---

## ١. [[case "$1" in]]

[[case]] وبعده القيمة ([["$1"]]، أول argument بتنصيص)، و [[in]] «قارنها بـ:».

---

## ٢ لـ ٤. [[start) docker compose up -d ;;]]

| الحتة | معناها |
|---|---|
| [[start)]] | النمط، والقوس بيقفله |
| [[docker compose up -d]] | الأوامر لو طابق |
| [[;;]] | خلصت، اخرج من الـ case كله |

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh؛ ctl.sh هو المثال بـ echo بدل docker compose)
$ ./ctl.sh start
would run: docker compose up -d
~~~

ولو نسيت [[;;]] في فرع:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh؛ nosemi.sh فيه case صغير ناقصه ;; في الفرع الأول)
$ cat nosemi.sh; bash nosemi.sh a; echo "exit=$?"
case "$1" in
  a) echo A
  b) echo B ;;
esac
nosemi.sh: line 3: syntax error near unexpected token $__bt)'
nosemi.sh: line 3: $__bt  b) echo B ;;'
exit=2
~~~

bash فضل فاكر الفرع الأول مكمّل، ولما شاف [[b)]] مفهمهوش. والـ exit code 2.

---

## ٥. [[*) echo "Usage: $0 {start|stop|logs}"; exit 1 ;;]]

[[*]] بتطابق أي حاجة، فبتمسك أي قيمة ملهاش فرع، وحتى القيمة الفاضية. فيها رسالة استخدام ([[$0]] اسم السكربت، والأقواس المعقوفة هنا كلام عادي بيقول «واحدة من دول») و [[exit 1]] فشل.

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh؛ ctl.sh هو المثال بـ echo بدل docker compose)
$ ./ctl.sh xyz; echo "exit=$?"
Usage: ./ctl.sh {start|stop|logs}
exit=1
$ ./ctl.sh; echo "exit=$?"
Usage: ./ctl.sh {start|stop|logs}
exit=1
~~~

وبما إن الأنماط بتتقري بالترتيب، أي فرع بعد [[*)]] عمره ما هيتوصل.

---

## ٦. [[esac]]

case بالمقلوب: نهاية الـ case.

---

## الأنماط أكتر من كلمة

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ case "a.log" in *.log) echo log ;; esac
log
$ case up in start|up) echo started ;; esac
started
$ case Start in start) echo started ;; *) echo "no match: case sensitive" ;; esac
no match: case sensitive
~~~

[[*.log)]] نمط wildcards، و [[|]] «أو» بين نمطين، والمقارنة بتفرق بين الكابيتال والسمول.

---

## [[;&]] و [[;;&]]: كمّل بعد أول تطابق

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ f(){ case $1 in start) echo "starting";& restart) echo "restart path";; stop) echo stop;; esac; }; f start; echo ---; f restart
starting
restart path
---
restart path
ali@lab:~/x$ g(){ case $1 in *.tar.gz) echo "tarball";;& *.gz) echo "gzip";;& *) echo "file";; esac; }; g a.tar.gz; echo ---; g b.gz
tarball
gzip
file
---
gzip
file
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[;;]] | العادي: نفّذ الفرع ده واخرج من الـ case |
| [[;&]] | نفّذ الفرع **اللي بعده** كمان من غير ما تختبره: [[start]] عمل [[starting]] وبعدين [[restart path]]. مفيد لما خطوة بتتعمل قبل خطوات حالة تانية |
| [[;;&]] | كمّل **اختبر** باقي الفروع: [[a.tar.gz]] طابق [[*.tar.gz]] و [[*.gz]] و [[*]] فطبع التلاتة، و [[b.gz]] طابق آخر اتنين بس |

## الخلاصة

~~~text
case "$1" in        قارن القيمة دي
  نمط)  أوامر ;;    أول نمط يطابق، و ;; اخرج
  a|b)  أوامر ;;    أكتر من اختيار
  *)    أوامر ;;    أي حاجة تانية (آخر واحد دايمًا)
esac                النهاية
~~~`,
          lines: [
            R`[[case]] بيقارن قيمة [[$1]] (أول argument) بالاحتمالات اللي تحت من فوق لتحت، وأول واحد يطابق بس اللي بيتنفذ. علامات التنصيص عشان لو الـ argument فاضي أو فيه مسافات ميبوظش، و [[in]] بداية اللستة.`,
            R`[[start)]] الاحتمال، والأمر بعد القوس بيتنفذ لو [[$1]] كانت [[start]]: [[docker compose up -d]] بيشغّل المشروع في الخلفية ([[-d]] detached). و [[;;]] بتقفل الاحتمال ده وتنط لبعد [[esac]]، فمفيش احتمال تاني بيتنفذ.`,
            R`لو [[$1]] كانت [[stop]]: [[docker compose down]] بيوقف الـ containers ويمسحها هي والشبكة بتاعتها، والـ volumes بتفضل إلا لو ضفت [[-v]].`,
            R`لو [[logs]]: [[-f]] (follow) بيعرض اللوجات ويفضل يطبع الجديد أول بأول لحد Ctrl+C.`,
            R`[[*]] بتطابق أي حاجة، حتى لو مفيش argument خالص، ولازم تبقى آخر احتمال لأن [[case]] بيقف عند أول تطابق. بتطبع طريقة الاستخدام بـ [[$0]] (اسم السكربت)، و [[exit 1]] بيقفل بكود فشل عشان اللي ناداه يعرف. والـ [[|]] جوه الرسالة كلام عادي، أما في الاحتمالات نفسها فمعناها «أو» (زي [[start|up)]]).`,
            R`[[esac]] (case بالمقلوب) بتقفل الـ [[case]].`
          ],
          sol: R`[[./ctl.sh start]] بيشغّل [[docker compose up -d]] (ولو مفيش ملف compose في الفولدر هيقولك [[no configuration file provided: not found]]، فشغّله جنب ملف compose). و [[./ctl.sh xyz]] بيقع في [[*)]] فيطبع [[Usage: ./ctl.sh {start|stop|restart|logs}]] و exit 1، ونفس الكلام لو شغّلته من غير argument.

الـ restart زي الكود: [[down && up -d]]، و [[&&]] بتضمن إن up مش هيشتغل لو down فشل. أشهر غلطتين: تنسى [[;;]] في آخر الفرع (bash هيطلّع syntax error)، أو تحط [[restart)]] بعد [[*)]] فمش هيوصله أبدًا، لأن [[*]] بتمسك أي حاجة.`,
          solCode: R`#!/usr/bin/env bash
case "$1" in
  start)   docker compose up -d ;;
  stop)    docker compose down ;;
  restart) docker compose down && docker compose up -d ;;
  logs)    docker compose logs -f ;;
  *)       echo "Usage: $0 {start|stop|restart|logs}"; exit 1 ;;
esac`,
          ref: [
            { t: R`bash(1): case و ;; و ;& و ;;& و Pattern Matching`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: Shell Command Language (case Conditional Construct)`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" },
            { t: R`uname(1)`, url: "https://man7.org/linux/man-pages/man1/uname.1.html" },
          ],
          pre: [
            "bash/if",
            "bash/& و jobs و fg",
            "bash/kill",
          ],
        },
        {
          cmd: "exit 0 و 1 و 2",
          title: "صمّم الـ exit codes بتاعة سكربتك",
          desc: R`السكربت زي أي أمر بيرجع رقم لما يخلص، واللي شغّله (انت، أو cron، أو CI، أو سكربت تاني بـ [[&&]]) بيعرف منه نجح ولا لأ. [[exit 0]] نجح، وأي رقم من 1 لـ 255 فشل، و [[exit]] بيوقف السكربت فورًا من أي مكان فيه.

الاتفاق الشائع: [[0]] كله تمام، و [[1]] فشل وهو شغال (ملف مش موجود، سيرفر مردش)، و [[2]] الاستخدام غلط (arguments ناقصة أو غلط) ومعاه رسالة Usage. والأرقام اللي bash نفسه بيستخدمها متاخدهاش: [[126]] الملف مش قابل للتشغيل، و [[127]] أمر مش موجود، و [[130]] اتوقف بـ Ctrl+C.

رسايل الأخطاء تروح على stderr بـ [[>&2]] عشان متختلطش بناتج السكربت. و [[-r]] جوه الشرط معناها «الملف موجود وينفع يتقري». ولو مكتبتش [[exit]] خالص، السكربت بيرجع رقم آخر أمر اتنفذ فيه، وده ممكن يبقى فشل مش مقصود أو نجاح كداب.`,
          example: R`#!/usr/bin/env bash
# count.sh FILE: عدد سطور ملف. 0 تمام، 1 الملف مش متقري، 2 استخدام غلط
if [[ $# -ne 1 ]]; then
  echo "Usage: $0 FILE" >&2
  exit 2
fi
if [[ ! -r "$1" ]]; then
  echo "Cannot read $1" >&2
  exit 1
fi
wc -l < "$1"`,
          try: R`شغّله من غير arguments، وبملف مش موجود، وبملف موجود، واطبع [[echo $?]] بعد كل مرة. وبعدين جرّب [[./count.sh notes.txt && echo OK]] بملف موجود ومش موجود.`,
          practice: [
            { lvl: 'سريع', t: R`**ابني:** [[port-ok.sh N]]: بيخرج 0 لو N رقم من 1 لـ 65535، و 1 لو رقم برا الرينج، و 2 لو مش رقم أو مفيش argument، والرسالة على stderr.`, done: R`[[80]] بيدي [[0]]، و [[70000]] بيدي [[1]]، و [[abc]] ومن غير argument بيدوا [[2]]. و [[bash port-ok.sh abc 2>/dev/null]] مبيطبعش حاجة خالص.`, sol: R`~~~bash port-ok.sh
#!/usr/bin/env bash
# port-ok.sh N: 0 = a valid port (1-65535), 1 = a number out of range, 2 = not a number / no argument
if [[ $# -ne 1 || ! $1 =~ ^[0-9]+$ ]]; then
  echo "Usage: port-ok.sh PORT (a number)" >&2
  exit 2
fi
if (( 10#$1 >= 1 && 10#$1 <= 65535 )); then
  exit 0
fi
echo "port out of range: $1" >&2
exit 1
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash port-ok.sh 80; echo $?
0
$ bash port-ok.sh 70000; echo $?
port out of range: 70000
1
$ bash port-ok.sh abc; echo $?
Usage: port-ok.sh PORT (a number)
2
$ bash port-ok.sh; echo $?
Usage: port-ok.sh PORT (a number)
2
$ bash port-ok.sh abc 2>/dev/null; echo $?
2
~~~

**ليه كده:** أول شرط بيمسك الاستخدام الغلط مرة واحدة: عدد arguments مش 1 **أو** مش أرقام، وده 2. بعدها نعرف إنه رقم، فـ [[(( ))]] بيقارن الرينج بأمان، و [[10#]] عشان [[08080]] ميتعاملش octal. الرسايل على stderr بـ [[>&2]]، فلما رمينا stderr بـ [[2>/dev/null]] مفضلش غير الكود: ده اللي عايزه سكربت تاني بيستخدم [[port-ok.sh]] في if.

**الغلطة الشائعة:** تشيل فحص الـ regex وتسيب [[(( ))]] لوحدها. جوه [[(( ))]] أي كلمة بتتقري اسم متغير، و [[abc]] متغير مش موجود قيمته 0، فـ [[abc]] بيطلع «برا الرينج» (1) بدل «مش رقم» (2)، والسكربت اللي بيستخدمه هيفهم غلط:

~~~text اتشغّل فعلًا (ترمنال bash)
$ x=abc; (( x >= 1 && x <= 65535 )); echo $?
1
~~~` },
            { lvl: 'تطبيق', t: R`**محاكاة:** [[fresh.sh FILE MINUTES]] لـ cron: بيخرج 0 لو الملف اتعدّل في آخر MINUTES دقيقة (يعني الباك أب اتعمل)، و 1 لو أقدم أو مش موجود، و 2 لو الاستخدام غلط. استخدم [[find "$1" -mmin -"$2"]]: بيطبع الاسم لو الملف جديد ومبيطبعش حاجة لو قديم.`, done: R`بعد [[touch -d "2 hours ago" b.tar.gz]]، [[bash fresh.sh b.tar.gz 60; echo $?]] بيطبع [[1]]، وبعد [[touch b.tar.gz]] بيطبع [[0]]، ومن غير arguments [[2]]. والفخ: find بيرجع 0 حتى لو الملف قديم، فالشرط على الناتج اللي طبعه مش على [[$?]].`, sol: R`~~~bash fresh.sh
#!/usr/bin/env bash
# fresh.sh FILE MINUTES: 0 = FILE changed in the last MINUTES, 1 = older or missing, 2 = bad usage
if [[ $# -ne 2 || ! $2 =~ ^[0-9]+$ ]]; then
  echo "Usage: fresh.sh FILE MINUTES" >&2
  exit 2
fi
if [[ -n $(find "$1" -maxdepth 0 -mmin -"$2" 2>/dev/null) ]]; then
  exit 0
fi
exit 1
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ touch -d "2 hours ago" b.tar.gz; bash fresh.sh b.tar.gz 60; echo $?
1
$ touch b.tar.gz; bash fresh.sh b.tar.gz 60; echo $?
0
$ bash fresh.sh nope.tar.gz 60; echo $?
1
$ bash fresh.sh; echo $?
Usage: fresh.sh FILE MINUTES
2
~~~

**ليه كده:** [[find FILE -maxdepth 0 -mmin -N]] بيفحص الملف نفسه بس ([[-maxdepth 0]] = متدخلش جوه لو كان فولدر)، و [[-mmin -60]] = «اتعدّل من أقل من 60 دقيقة». لو جديد بيطبع اسمه، ولو قديم مبيطبعش حاجة، فالشرط [[-n "$(...)"]] على الناتج. الملف المش موجود: find بيطبع رسالة (رميناها بـ [[2>/dev/null]]) ومفيش اسم، فـ 1 برضه، وده المطلوب: «الباك أب مش موجود» زي «الباك أب قديم». و [[touch -d "2 hours ago"]] بيرجّع تاريخ الملف عشان تجرّب من غير ما تستنى ساعتين.

**الغلطة الشائعة:** تعمل الشرط على [[$?]] بتاع find. find بيخرج 0 لو اشتغل من غير مشاكل حتى لو ملقاش حاجة:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ touch -d "2 hours ago" b.tar.gz; find b.tar.gz -mmin -60; echo "find exit=$?"
find exit=0
~~~` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** توقّع الأكواد: [[bash -c 'exit 256'; echo $?]] و [[bash -c 'exit 300'; echo $?]] و [[bash -c 'exit -1'; echo $?]].`, done: R`طبعوا 0 و 44 و 255: الكود byte واحد (0 لـ 255) وبياخد باقي القسمة على 256، فـ 256 بقى 0 (يعني «نجح»!) و 300 بقى 44 و -1 بقى 255. عشان كده متخترعش أكواد فوق 125 (126 لحد 255 ليها معاني محجوزة).`, sol: R`~~~bash
bash -c 'exit 256'; echo $?
bash -c 'exit 300'; echo $?
bash -c 'exit -1'; echo $?
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ bash -c 'exit 256'; echo $?
0
$ bash -c 'exit 300'; echo $?
44
$ bash -c 'exit -1'; echo $?
255
~~~

**ليه كده:** الـ exit code بايت واحد (من 0 لـ 255)، فالكيرنل بيحتفظ بباقي القسمة على 256: [[256 % 256 = 0]] و [[300 % 256 = 44]]، و [[-1]] بتلف لآخر الرينج فبقت 255.

**الغلطة الشائعة:** تخرج بعدد حاجات، زي [[exit $errors]]. لو الأخطاء بقت 256 بالظبط السكربت هيخرج 0 و cron يفتكر كله تمام. اخرج بـ 1 لما يبقى فيه أخطاء واطبع العدد. وفضّل الأكواد من 0 لـ 125: من 126 لفوق ليها معاني محجوزة (التمرين الأخير في درس [[$?]]).` },
            { lvl: 'تحدي', t: R`**مسألة:** [[has-word.sh WORD FILE]] بيطبع found أو «not found» أو error حسب exit code بتاع [[grep -qs]] (0 و 1 و 2)، بـ case على [[$?]]، ويخرج بنفس الرقم.`, done: R`كلمة موجودة: found و [[0]]. مش موجودة: «not found» و [[1]]. ملف مش موجود: error و [[2]]. وكده اللي بيستخدم السكربت يقدر يفرق بين «ملقتش» و «حصلت مشكلة».`, sol: R`~~~bash has-word.sh
#!/usr/bin/env bash
# has-word.sh WORD FILE: found (0), not found (1), error (2)
grep -qs -- "$1" "$2"
rc=$?
case $rc in
  0) echo found ;;
  1) echo "not found" ;;
  *) echo "error: cannot read $2" >&2 ;;
esac
exit $rc
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، app.conf فيه host=db1 و port=5432)
$ bash has-word.sh port app.conf; echo $?
found
0
$ bash has-word.sh user app.conf; echo $?
not found
1
$ bash has-word.sh port nope.conf; echo $?
error: cannot read nope.conf
2
~~~

**ليه كده:** [[grep -q]] مبيطبعش حاجة وبيرجع الكود بس، و [[-s]] بيسكّت رسالة «الملف مش موجود». [[rc=$?]] على طول بعد grep (درس [[$?]]) وبعدين case على الرقم، و [[*)]] بتمسك 2 وأي حاجة أغرب. و [[exit $rc]] بيرجّع نفس رقم grep، فاللي بيستخدم السكربت يقدر يفرّق بين «ملقتش» و «مقدرتش أقرا». و [[--]] قبل [["$1"]] عشان كلمة بتبدأ بـ [[-]] متتقريش option.

**الغلطة الشائعة:** تكتب [[if grep -qs ...; then found; else not found; fi]]. الـ else بيمسك 1 و 2 مع بعض، فملف مش موجود بيطلع «not found» وكأن الملف موجود والكلمة مش فيه:

~~~text اتشغّل فعلًا (نفس الفولدر، nope.conf مش موجود)
$ if grep -qs port nope.conf; then echo found; else echo "not found"; fi
not found
~~~

لو الفرق مهم (وفي الفحوصات بيبقى مهم) لازم الـ case.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** لـ [[port-ok.sh]] بتاع أول تمرين: اكتب [[test-port.sh]] فيه جدول حالات ([[80 0]] و [[8080 0]] و [[70000 1]] و [[abc 2]] ومن غير argument 2)، يشغّل السكربت على كل حالة ويقارن [[$?]] ويطبع PASS أو FAIL، ويخرج 1 لو فيه FAIL.`, done: R`[[bash test-port.sh; echo $?]] طبع ٥ سطور PASS و 0. ولما غيّرت الحد في [[port-ok.sh]] من 65535 لـ 1000 بالغلط، طبع [[FAIL 8080: want 0 got 1]] والكود 1: الاختبار مسك الغلطة قبل ما تروح لـ cron.`, sol: R`~~~bash test-port.sh
#!/usr/bin/env bash
# test-port.sh: runs port-ok.sh on a table of cases and compares the exit codes
fail=0
while read -r arg want; do
  if [[ $arg == "-" ]]; then
    bash port-ok.sh 2>/dev/null
    got=$?
    arg="(none)"
  else
    bash port-ok.sh "$arg" 2>/dev/null
    got=$?
  fi
  if [[ $got -eq $want ]]; then
    echo "PASS $arg: $got"
  else
    echo "FAIL $arg: want $want got $got"
    fail=1
  fi
done <<'CASES'
80 0
8080 0
70000 1
abc 2
- 2
CASES
exit $fail
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، port-ok.sh بتاع أول تمرين في نفس الفولدر)
$ bash test-port.sh; echo $?
PASS 80: 0
PASS 8080: 0
PASS 70000: 1
PASS abc: 2
PASS (none): 2
0
$ sed -i 's/65535/1000/' port-ok.sh
$ bash test-port.sh; echo $?
PASS 80: 0
FAIL 8080: want 0 got 1
PASS 70000: 1
PASS abc: 2
PASS (none): 2
1
$ sed -i 's/1000/65535/' port-ok.sh
~~~

**ليه كده:**
- الحالات جدول بعد [[<<'CASES']] (heredoc): كل سطر argument والكود المتوقع، و [[-]] معناها «من غير argument».
- [[while read -r arg want]] بيقرا سطر سطر ويقسمه على المسافة لمتغيرين (هتشوف اللوب بالتفصيل في وحدة «اللوب والفانكشنز»).
- [[got=$?]] على طول بعد التشغيل، و [[fail=1]] أول ما حالة تفشل، و [[exit $fail]] في الآخر عشان الاختبار نفسه يتستخدم في if أو CI.
- لما غيّرنا الحد لـ 1000 بالغلط، الاختبار مسك [[8080]] وخرج 1 قبل ما الغلطة توصل لأي حد.

**الغلطة الشائعة:** الاختبار يشغّل [[./port-ok.sh]] والملف مفيهوش x. كل الحالات بتطلع 126 (درس [[$?]]) فالكل FAIL، وتفتكر السكربت بايظ وهو سليم. [[bash port-ok.sh]] مبيحتاجش x:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ chmod -x port-ok.sh; ls -l port-ok.sh
-rw-r--r-- 1 ali ali 321 Dec 23 22:17 port-ok.sh
$ sed -i 's/bash port-ok.sh/.\/port-ok.sh/' test-port.sh; grep -n port-ok test-port.sh
2:# test-port.sh: runs port-ok.sh on a table of cases and compares the exit codes
6:    ./port-ok.sh 2>/dev/null
10:    ./port-ok.sh "$arg" 2>/dev/null
$ bash test-port.sh; echo $?
FAIL 80: want 0 got 126
FAIL 8080: want 0 got 126
FAIL 70000: want 1 got 126
FAIL abc: want 2 got 126
FAIL (none): want 2 got 126
1
~~~` },
          ],
          flag: "script",
          mac: ["both", "نفس الأرقام والكلام على الماك."],
          deep: {
            why: R`سكربت بيطبع «Error!» بس بيخرج بـ 0 كأنه نجح بيكدب على أي حاجة بتشغّله: cron مش هيعرف، و GitHub Actions هيعلّم الخطوة أخضر، و [[./build.sh && ./deploy.sh]] هيعمل deploy لحاجة متبنتش. الرقم هو اللغة اللي السكربتات بتكلّم بيها بعض، مش الكلام اللي بيتطبع.`,
            how: R`[[exit N]] بيوقف السكربت كله فورًا ويرجّع N. وجوه فانكشن، [[exit]] برضه بيقفل السكربت كله، أما [[return]] بيخرج من الفانكشن بس (درس function).

الرقم بيتخزن في بايت واحد، فـ [[exit 256]] بيرجع 0، و [[exit -1]] بيرجع 255. خليك بين 0 و 125.

ومن غير [[exit]]، السكربت بيرجع رقم آخر أمر. وده فخ: لو آخر سطر شرط مع [[&&]] والشرط طلع غلط، السكربت كله هيرجع 1 وهو مفيهوش أي غلطة. وفي المثال آخر سطر [[wc]]، فلو نجح السكربت بيرجع 0.

و [[set -e]] (درس set -euo pipefail) بيخرج لوحده برقم الأمر اللي فشل.

اللي شغّل السكربت بيقرا الرقم بـ [[$?]]، أو [[if ./count.sh f; then]]، أو [[&&]] و [[||]]. وفي cron و systemd و CI أي رقم غير 0 بيتسجّل فشل.

و 126 و 127 بيطلعوا قبل ما السكربت يبدأ أصلًا: 126 لو نسيت [[chmod +x]]، و 127 لو الاسم غلط أو مش في الـ PATH. و 130 = 128 + رقم إشارة Ctrl+C (2).`,
            when: "كل سكربت هيتشغّل من حاجة تانية غيرك: cron، و CI، و Makefile، وسكربت ديبلوي بينادي سكربتات أصغر. واكتب الأرقام ومعناها في تعليق أول السكربت زي المثال.",
            mistakes: R`[[exit]] من غير رقم بعد رسالة error: بيرجع رقم آخر أمر، وهو [[echo]] اللي نجح، يعني 0. ورسايل الأخطاء على stdout، فتدخل في ناتج السكربت لو حد عمله pipe. و [[exit 1]] لكل حاجة مقبول، بس [[2]] للاستخدام الغلط بيخلي اللي بيشغّلك يعرف إن العيب في طريقة الاستدعاء مش في الشغل.`
          },
          teach: R`## الفكرة

[[exit N]] بيوقف السكربت ويرجّع الرقم N لأي حد شغّله. المثال سكربت بيعد سطور ملف، وبيرجّع رقم مختلف لكل نوع مشكلة. اتجرب في container أوبونتو 24.04 كيوزر ali، وملف [[notes.txt]] فيه سطرين.

---

## ١ و ٢. السطرين الأولانيين

الـ shebang، وتعليق بيقول السكربت بيعمل إيه ومعنى كل رقم. اللي هيستخدم سكربتك هيقرا ده.

---

## ٣ لـ ٦. استخدام غلط = 2

~~~bash
if [[ $# -ne 1 ]]; then
  echo "Usage: $0 FILE" >&2
  exit 2
fi
~~~

- [[$#]] عدد الـ arguments، و [[-ne]] (not equal) مش بيساوي: «لو مش واحد بالظبط».
- [[>&2]]: ابعت الرسالة لـ stderr (القناة رقم 2، للأخطاء) بدل stdout (رقم 1، للناتج).
- [[exit 2]]: وقّف هنا، والسطور اللي تحت متتنفذش.

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh؛ count.sh هو المثال، وأول تشغيلة قبل chmod +x)
$ printf 'one\ntwo\n' > notes.txt
$ ./count.sh; echo $?
/home/ali/body.sh: line 1: ./count.sh: Permission denied
126
$ chmod +x count.sh
$ ./count.sh; echo $?
Usage: ./count.sh FILE
2
~~~

---

## ٧ لـ ١٠. فشل في الشغل = 1

[[-r]] (readable) الملف موجود واليوزر يقدر يقراه، و [[!]] قبلها اعكس. فالشرط: «مش متقري».

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh؛ locked.txt صلاحياته 000)
$ ./count.sh nope.txt; echo $?
Cannot read nope.txt
1
$ touch locked.txt; chmod 000 locked.txt; ./count.sh locked.txt; echo $?
Cannot read locked.txt
1
~~~

وجربنا ملف موجود بس صلاحياته [[000]] (مفيش قراية لحد): نفس الرسالة و 1.

---

## ١١. [[wc -l < "$1"]]

[[<]] بتدّي الملف لـ [[wc]] كمدخلات بدل اسم، فبيطبع الرقم لوحده. قارن:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ wc -l notes.txt
2 notes.txt
$ wc -l < notes.txt
2
$ ./count.sh notes.txt; echo $?
2
0
~~~

ومفيش [[exit]] في الآخر، فالسكربت بيرجّع رقم آخر أمر (wc نجح، يعني 0).

---

## الرقم هو اللي بيتكلم

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ ./count.sh notes.txt && echo OK
2
OK
$ ./count.sh nope.txt && echo OK
Cannot read nope.txt
$ ./count.sh 2>/dev/null; echo $?
2
~~~

---

## أرقام bash نفسه

| الرقم | جه منين في التجربة |
|---|---|
| 126 | [[./count.sh]] قبل [[chmod +x]]: Permission denied |
| 127 | أمر مش موجود |
| 130 | [[sleep]] اتوقف بإشارة Ctrl+C (INT): 128 + 2 |

الـ 126 باين في أول تشغيلة فوق، والـ 127 في درس [[$?]]. والـ 130 من غير كيبورد: [[timeout]] بعت نفس إشارة Ctrl+C لـ sleep بعد ثانية، و [[--preserve-status]] بيخليه يرجّع رقم sleep نفسه:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ timeout --preserve-status -s INT 1 sleep 5; echo $?
130
~~~

والرقم بايت واحد (0 لـ 255)، فبيلف:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، يوزر ali؛ الأوامر من سكربت body.sh)
$ bash -c 'exit 256'; echo $?
0
$ bash -c 'exit 300'; echo $?
44
$ bash -c 'exit -1'; echo $?
255
$ bash -c 'echo hi; exit'; echo $?
hi
0
~~~

و [[exit]] من غير رقم بعد [[echo]] رجّعت 0، لأنها بترجّع رقم آخر أمر، و echo نجح.

---

## الخلاصة

| الرقم | المعنى في سكربتك |
|---|---|
| [[exit 0]] | كله تمام والسكربت عمل شغله |
| [[exit 1]] | اتشغّلت صح بس حاولت وفشلت |
| [[exit 2]] | اتشغّلت غلط (ومعاها Usage) |
| 126 و 127 و 130 | محجوزين لـ bash، متستخدمهمش |

ونفس الأرقام على الماك.`,
          lines: [
            R`[[$#]] عدد الـ arguments، و [[-ne]] (not equal) مش بيساوي. يعني الشرط ده بينجح لو اليوزر مبعتش ملف خالص، أو بعت أكتر من واحد.`,
            R`بيطبع طريقة الاستخدام، و [[>&2]] بيبعتها على stderr (رقم 2) بدل stdout. كده رسايل الـ error متختلطش بالناتج الحقيقي لو حد عمل [[./count.sh x > out.txt]] أو حط السكربت في pipe.`,
            R`[[exit 2]] بيقفل السكربت فورًا بكود 2، وده المتعارف عليه في أدوات كتير لـ «اتشغّلت غلط». كده اللي نادى السكربت يقدر يفرّق بين استخدام غلط وفشل حقيقي.`,
            R`[[fi]] بتقفل أول if. لو وصلنا هنا يبقى اتبعت ملف واحد بالظبط.`,
            R`[[-r]] بتنجح لو الملف موجود وانت تقدر تقراه، و [[!]] بتعكسها: الشرط ينجح لو الملف مش موجود أو مش مسموحلك تقراه. و [[$1]] بين علامات تنصيص عشان أسامي الملفات اللي فيها مسافات.`,
            R`بيقول أنهي ملف بالظبط مش متقري، وبرضه على stderr بـ [[>&2]].`,
            R`[[exit 1]] الفشل العام: اتشغّلت صح بس الشغل نفسه مقدرش يتعمل.`,
            R`[[fi]] بتقفل التانية. لو وصلنا هنا، الملف موجود ومتقري.`,
            R`[[<]] بيدّي الملف لـ [[wc -l]] على الـ stdin، فيطبع الرقم لوحده من غير اسم الملف جنبه (اللي كان هيطلع مع [[wc -l "$1"]]). والسكربت لما يخلص من غير [[exit]] بيرجع الـ exit code بتاع آخر أمر، وهنا 0، فمش محتاج [[exit 0]].`
          ],
          sol: R`من غير arguments: [[Usage: ./count.sh FILE]] و [[echo $?]] = 2. بملف مش موجود: [[Cannot read nope.txt]] و 1. بملف فيه سطرين: [[2]] و 0. و [[./count.sh notes.txt && echo OK]] بيطبع العدد وتحته [[OK]]، وبملف مش موجود بيطبع رسالة الخطأ بس من غير OK، لأن [[&&]] شاف رقم غير 0.

وجرّب [[./count.sh 2>/dev/null]]: مش هتشوف حاجة خالص، بس [[echo $?]] لسه 2. الرسالة راحت لأنها على stderr، والرقم هو اللي بيقول الحقيقة. ولو نسيت [[chmod +x]] هتاخد [[Permission denied]] والرقم 126 قبل ما ولا سطر يتنفذ.`,
          ref: [
            { t: R`bash(1): exit و EXIT STATUS`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: exit (special built-in)`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" },
            { t: R`grep(1): EXIT STATUS (0 و 1 و 2)`, url: "https://man7.org/linux/man-pages/man1/grep.1.html" },
            { t: R`githooks(5): pre-commit`, url: "https://git-scm.com/docs/githooks" },
          ],
          pre: [
            "bash/$?",
            "bash/case",
            "bash/=~ و BASH_REMATCH",
          ],
        }
      ]
    }
]);
