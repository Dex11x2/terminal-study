// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "المتغيرات والمدخلات",
      l: 3,
      projects: [
        { lvl: 'صغير', t: R`بطاقة الجهاز بـ printf`, what: R`سكربت بيطبع جدول بعمودين متظبطين بـ [[printf '%-15s %s\n']]: اسم الجهاز واليوزر والـ IP والمساحة الفاضية والرام، وكل قيمة جاية من [[$( )]] في متغير. من دروس «VAR=value» و «printf».`, done: R`العمود التاني كله بادئ من نفس الخانة مهما طول الاسم، ومفيش قيمة فاضية، و [[shellcheck]] مبيشتكيش من تنصيص.`, sol: R`~~~bash card.sh
#!/usr/bin/env bash
# card.sh: بطاقة الجهاز في عمودين
HOST=$(hostname)
ME=$(whoami)
IP=$(hostname -I | awk '{print $1}')
DISK_FREE=$(df -h / | awk 'NR==2 {print $4}')
RAM=$(free -h | awk '/^Mem:/ {print $7 " free of " $2}')
LABEL_W=15

printf "%-$__{LABEL_W}s %s\n" "Host" "$HOST"
printf "%-$__{LABEL_W}s %s\n" "User" "$ME"
printf "%-$__{LABEL_W}s %s\n" "IP" "$__{IP:-no network}"
printf "%-$__{LABEL_W}s %s\n" "Disk free (/)" "$DISK_FREE"
printf "%-$__{LABEL_W}s %s\n" "RAM" "$RAM"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04 على شبكة lab بـ IP من عندنا 10.0.0.31، والسطر الأخير نفس السكربت والـ IP متشال عشان نجرّب «من غير شبكة»)
$ bash card.sh
Host            lab
User            ali
IP              10.0.0.31
Disk free (/)   946G
RAM             14Gi free of 15Gi
$ shellcheck card.sh; echo "shellcheck exit=$?"
shellcheck exit=0
--- نفس السكربت على جهاز من غير شبكة (IP فاضي)
$ sed 's/hostname -I/true/' card.sh | bash | grep IP
IP              no network
~~~

**هتشوف إيه:** ٥ سطور، والعمود التاني كله بادئ من الخانة ١٧ مهما كان طول العنوان ([[Host]] أو [[Disk free (/)]])، و shellcheck نضيف (الكود 0)، ولما الـ IP فاضي بيكتب [[no network]] بدل سطر ناقص.

**كل جزء بيعمل إيه:**
- **كل قيمة في متغير من [[$( )]]:** الأوامر بتتجمّع فوق والطباعة تحت، فلو أمر طلع غلط بتشوفه في مكانه، ولو عايز تضيف سطر بتضيف متغير وسطر [[printf]].
- **[[hostname -I | awk '{print $1}']]:** [[hostname -I]] بيطبع كل الـ IPs (ممكن يبقوا أكتر من واحد مع Docker أو VPN)، و awk بياخد الأول.
- **[[df -h / | awk 'NR==2 {print $4}']]:** السطر التاني من [[df]] والعمود الرابع (Avail).
- **[[free -h]] العمود السابع ([[available]]):** ده الرام اللي البرامج تقدر تاخده فعلًا، مش [[free]] (العمود الرابع) اللي بيبان صغير لأن لينكس بيستخدم الفاضي cache.
- **[[LABEL_W=15]] و [[%-$__{LABEL_W}s]]:** العرض في متغير واحد. القالب بين double quotes عشان المتغير يتفك جوه، و [[$__{}]] لازمة عشان [[s]] اللي بعده مش جزء من الاسم.
- **[[$__{IP:-no network}]]:** لو المتغير فاضي ياخد الكلام ده (درس «$__{VAR:-default}»).

**الغلطة الشائعة:** تحط العناوين بالعربي ([[الجهاز]] و [[المساحة]]): [[printf]] بيعد bytes مش حروف، والحرف العربي ٢ bytes في UTF-8، فالعمود التاني بيبقى معووج. خلّي العناوين اللي محتاجة محاذاة English.

~~~text اتشغّل فعلًا (من نفس التشغيلة، نفس الـ container: عنوان English وعنوان عربي بنفس القالب)
$ printf '%-15s %s\n' 'Host' lab 'الجهاز' lab
Host            lab
الجهاز    lab
~~~` },
        { lvl: 'صغير', t: R`اعمل فولدر بسؤال`, what: R`سكربت بيسأل اسم الفولدر بـ [[read -r -p]]، ولو الإجابة فاضية ياخد [[$__{NAME:-new-folder}]]، ويعمله بـ [[mkdir -p "$NAME"]]. من دروس «read» و «$__{VAR:-default}».`, done: R`اسم فيه مسافة زي [[my notes]] بيعمل فولدر واحد بالمسافة ([[ls -d "my notes"]] بيلاقيه)، و Enter فاضي بيعمل [[new-folder]]، و [[echo name | bash mk.sh]] شغال من غير ما تكتب.`, sol: R`~~~bash mk.sh
#!/usr/bin/env bash
# mk.sh: بيسأل عن اسم الفولدر ويعمله
read -r -p "Folder name [new-folder]: " NAME
NAME="$__{NAME:-new-folder}"
mkdir -p -- "$NAME"
echo "created: $NAME"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04: أول جزء ترمنال bash واليوزر كتب «my notes» ومرة داس Enter بس، وبعده الفحص والتشغيل من pipe)
--- في ترمنال: مرة باسم فيه مسافة، ومرة Enter فاضي
$ cd /tmp/mkt
$ bash ~/lab/mk.sh
Folder name [new-folder]: my notes
created: my notes
$ bash ~/lab/mk.sh
Folder name [new-folder]: 
created: new-folder
$ ls -d "my notes" new-folder
my notes
new-folder
$ echo name | bash ~/lab/mk.sh; ls
created: name
my notes
name
new-folder
$ shellcheck ~/lab/mk.sh; echo "shellcheck exit=$?"
shellcheck exit=0
~~~

**هتشوف إيه:** فولدر واحد اسمه [[my notes]] بالمسافة، وفولدر [[new-folder]] من الإجابة الفاضية، و [[echo name |]] عمل [[name]] من غير ما يظهر سؤال، و shellcheck نضيف.

**كل جزء بيعمل إيه:**
- **[[read -r -p "Folder name [new-folder]: "]]:** السؤال فيه القيمة الافتراضية بين [[[ ]]] عشان اليوزر يعرف Enter هتعمل إيه. و [[-r]] عشان [[\]] متتاكلش.
- **[[NAME="$__{NAME:-new-folder}"]]:** لو الإجابة فاضية ياخد الافتراضي.
- **[[mkdir -p -- "$NAME"]]:** التنصيص بيخلّي [[my notes]] اسم واحد، و [[--]] عشان اسم بيبدأ بـ [[-]] ميبقاش option، و [[-p]] عشان مايشتكيش لو موجود.
- **التشغيل من pipe:** [[read]] بيقرا من stdin أيًا كان مصدره، فالسكربت ينفع يتجرّب ويتشغّل من سكربت تاني. والسؤال مظهرش لأن [[-p]] بيطبع بس لو الإدخال من ترمنال.

**الغلطة الشائعة:** [[mkdir $NAME]] من غير تنصيص: [[my notes]] بتعمل فولدرين [[my]] و [[notes]]، ولو اليوزر كتب [[*]] الشيل يفكها لأسامي الملفات اللي في الفولدر.

~~~text اتشغّل فعلًا (من نفس التشغيلة، فولدر فيه a.txt و b.txt)
$ NAME="my notes"; mkdir $NAME; NAME="*"; mkdir $NAME; ls
mkdir: cannot create directory ‘a.txt’: File exists
mkdir: cannot create directory ‘b.txt’: File exists
mkdir: cannot create directory ‘my’: File exists
mkdir: cannot create directory ‘notes’: File exists
a.txt
b.txt
my
notes
~~~` },
        { lvl: 'متوسط', t: R`mkproj.sh بالـ arguments`, what: R`[[mkproj.sh NAME [TYPE] ]] بيعمل مشروع: [[$1]] الاسم (لو مش موجود usage على stderr وكود 2)، و [[$__{2:-node}]] النوع، وبيكتب README بـ [[printf]] فيه الاسم والنوع والتاريخ. من دروس «$1 و $# و $@» و «printf» و «$__{VAR:-default}».`, done: R`[[bash mkproj.sh; echo $?]] بيطبع usage و 2، و [[bash mkproj.sh "my app"]] بيعمل فولدر واحد اسمه [[my app]] والنوع [[node]]، و [[bash mkproj.sh api python]] النوع [[python]].`, sol: R`~~~bash mkproj.sh
#!/usr/bin/env bash
# mkproj.sh NAME [TYPE]: بيعمل فولدر مشروع فيه README
if [ $# -lt 1 ]; then
  echo "usage: $0 NAME [TYPE]   (TYPE: node, python, ... default node)" >&2
  exit 2
fi
NAME="$1"
TYPE="$__{2:-node}"
TODAY=$(date +%F)

mkdir -p -- "$NAME"
printf '# %s\n\nType: %s\nCreated: %s\n' "$NAME" "$TYPE" "$TODAY" > "$NAME/README.md"
echo "created $NAME ($TYPE)"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali)
$ bash mkproj.sh; echo "exit=$?"
usage: mkproj.sh NAME [TYPE]   (TYPE: node, python, ... default node)
exit=2
$ bash mkproj.sh 2>/dev/null; echo "exit=$?"
exit=2
$ bash mkproj.sh "my app"; echo "exit=$?"
created my app (node)
exit=0
$ cat "my app/README.md"
# my app

Type: node
Created: 2026-12-23
$ bash mkproj.sh api python; cat api/README.md
created api (python)
# api

Type: python
Created: 2026-12-23
$ ls -d */
api/
my app/
$ shellcheck mkproj.sh; echo "shellcheck exit=$?"
shellcheck exit=0
~~~

**هتشوف إيه:** من غير arguments الـ usage والكود 2، وبـ [[2>/dev/null]] الرسالة اختفت والكود لسه 2 (يعني هي على stderr)، و [[my app]] فولدر واحد نوعه [[node]]، و [[api]] نوعه [[python]]، و README فيه الاسم والنوع والتاريخ.

**كل جزء بيعمل إيه:**
- **[[if [ $# -lt 1 ] ]]:** أقل من argument واحد = استخدام غلط. الرسالة بتقول الشكل الصح والأنواع، و [[>&2]] عشان متختلطش بالناتج، و [[exit 2]].
- **[[NAME="$1"]] و [[TYPE="$__{2:-node}"]]:** أسامي واضحة بدل [[$1]] و [[$2]] في باقي السكربت، والنوع ليه افتراضي.
- **[[printf '# %s\n\nType: %s\n...' ...]]:** كل [[%s]] بتاخد argument بالترتيب، و [[\n\n]] سطر فاضي بعد العنوان (شكل Markdown). [[printf]] أأمن من [[echo]] هنا لأن الاسم لو فيه [[\]] أو بيبدأ بـ [[-]] مش هيتفهم غلط.
- **[["$NAME/README.md"]]:** التنصيص حوالين المسار كله عشان [[my app/README.md]] تفضل مسار واحد.

**الغلطة الشائعة:** تكتب الـ usage بـ [[echo]] من غير [[>&2]] وتخرج بـ [[exit 1]]: السكربت اللي بينادي عليه وبيحفظ ناتجه في ملف هيلاقي الـ usage جوه الملف كأنه ناتج سليم.

~~~text اتشغّل فعلًا (من نفس التشغيلة، سكربت الـ usage فيه من غير >&2)
$ bash bad-usage.sh > list.txt; echo "exit=$?"; cat list.txt
exit=1
usage: bad-usage.sh NAME
~~~` },
        { lvl: 'متوسط', t: R`render-config.sh`, what: R`سكربت بيحمّل [[.env]] بـ [[set -a]]، ويتأكد إن المتغيرات المطلوبة موجودة بـ [[: "$__{VAR:?}"]]، ويملى template بـ [[envsubst]] بقايمة صريحة، ويفحص الناتج بـ [[grep]] إن مفيش [[$__{]] فاضل. من آخر ٣ دروس.`, done: R`لو [[.env]] ناقصه متغير مطلوب بيقف برسالة فيها اسمه وكود 1 قبل ما يكتب ملف، و [[$host]] بتاع Nginx بيفضل زي ما هو، ولو فيه متغير في الـ template مش في القايمة بيطبع اسمه ويخرج بكود غير صفر.`, sol: R`~~~bash render-config.sh
#!/usr/bin/env bash
# render-config.sh: يملى site.conf.tpl من .env ويرفض لو حاجة ناقصة
set -euo pipefail

command -v envsubst > /dev/null || { echo "envsubst missing: sudo apt install gettext-base" >&2; exit 1; }

set -a
# shellcheck source=/dev/null
. ./.env
set +a

: "$__{DOMAIN:?DOMAIN missing in .env}"
: "$__{APP_PORT:?APP_PORT missing in .env}"

# shellcheck disable=SC2016  # القايمة لازم توصل لـ envsubst زي ما هي
envsubst '$__{DOMAIN} $__{APP_PORT}' < site.conf.tpl > site.conf.new

LEFT=$(grep -oE '\$\{[A-Za-z_]+\}' site.conf.new | sort -u || true)
if [ -n "$LEFT" ]; then
  echo "not in the list: $LEFT" >&2
  rm -f site.conf.new
  exit 3
fi
mv site.conf.new site.conf
echo "site.conf ready"
~~~

~~~text site.conf.tpl
server {
    listen 80;
    server_name $__{DOMAIN};
    location / {
        proxy_pass http://127.0.0.1:$__{APP_PORT};
        proxy_set_header Host $host;
    }
}
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04 + gettext-base. الأول نسخة أولى من غير set -e والنهائية على جهاز مفيهوش envsubst (PATH فيه ٥ أوامر بس)، وبعدين النهائية على جهاز فيه envsubst: .env ناقص، كامل، متغير مش في القايمة، shellcheck)
--- النسخة الأولى (من غير set -e) على جهاز مفيهوش envsubst
$ PATH=~/nogt /usr/bin/bash render-config.v1.sh; echo "exit=$?"; cat site.conf | wc -c
render-config.v1.sh: line 7: envsubst: command not found
site.conf ready
exit=0
0
$ PATH=~/nogt /usr/bin/bash render-config.sh; echo "exit=$?"
envsubst missing: sudo apt install gettext-base
exit=1
--- النسخة النهائية على جهاز فيه envsubst
$ cat .env
DOMAIN=shop.example.com
$ bash render-config.sh; echo "exit=$?"; ls
render-config.sh: line 13: APP_PORT: APP_PORT missing in .env
exit=1
render-config.sh
render-config.v1.sh
site.conf.tpl
$ cat .env
DOMAIN=shop.example.com
APP_PORT=3000
$ bash render-config.sh; echo "exit=$?"
site.conf ready
exit=0
$ cat site.conf
server {
    listen 80;
    server_name shop.example.com;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
    }
}
$ sed -i 's/listen 80;/listen $__{LISTEN_PORT};/' site.conf.tpl; bash render-config.sh; echo "exit=$?"; ls
not in the list: $__{LISTEN_PORT}
exit=3
render-config.sh
render-config.v1.sh
site.conf
site.conf.tpl
$ shellcheck render-config.sh; echo "shellcheck exit=$?"
shellcheck exit=0
~~~

**هتشوف إيه:** النسخة الأولى قالت [[site.conf ready]] والكود 0 والملف فاضي (0 bytes)، والنهائية وقفت برسالة [[envsubst missing]]. وعلى الجهاز السليم: [[.env]] ناقصه [[APP_PORT]] فوقف بالاسم والكود 1 ومفيش [[site.conf]] اتعمل، ولما اكتمل اتعمل والـ [[$host]] فضل زي ما هو، ولما زودنا [[$__{LISTEN_PORT}]] في الـ template طبع اسمه وخرج بـ 3 ومكتبش حاجة.

**كل جزء بيعمل إيه:**
- **[[set -euo pipefail]]:** أي أمر يفشل يوقف السكربت. ده اللي كان ناقص في النسخة الأولى (تحت).
- **[[command -v envsubst]]:** بيتأكد إن الأداة موجودة قبل أي حاجة، ورسالته بتقول تتسطب إزاي (الأداة جاية من باكدج [[gettext-base]] على أوبونتو).
- **[[set -a]] و [[. ./.env]] و [[set +a]]:** كل اللي في الملف بيتعمله export عشان envsubst (برنامج تاني) يشوفه. وسطر [[# shellcheck source=/dev/null]] بيقول لـ shellcheck «متحاولش تقرا الملف ده»، لأنه مش جزء من الكود.
- **[[: "$__{VAR:?...}"]]:** فحص لكل متغير مطلوب قبل ما نكتب أي ملف.
- **[[envsubst '$__{DOMAIN} $__{APP_PORT}']]:** القايمة صريحة بـ single quotes، فـ [[$host]] متلمسش. و [[# shellcheck disable=SC2016]] لأن shellcheck بينبّه على [[$__{}]] جوه single quotes (بيفتكرها غلطة)، وهنا هي مقصودة.
- **[[grep -oE ... | sort -u || true]]:** بيطلّع أي [[$__{...}]] فاضل. [[|| true]] لازمة: لما مفيش ولا واحد (الحالة السليمة) grep بيخرج بـ 1، ومع [[pipefail]] و [[set -e]] السكربت كان هيقف في صمت.
- **الكتابة في [[site.conf.new]] وبعدين [[mv]]:** الملف الحقيقي مبيتلمسش غير لما الناتج يعدّي الفحص. ولو فشل بنمسح المؤقت.

**الغلطة اللي حصلت:** النسخة الأولى من غير [[set -e]]: على جهاز مفيهوش envsubst، الأمر فشل بـ [[command not found]]، بس [[> site.conf.new]] كان عمل الملف فاضي قبلها، والفحص مالقاش [[$__{]] في ملف فاضي، فـ [[mv]] حط ملف فاضي مكان الإعداد و [[site.conf ready]] والكود 0. نفس الحاجة كانت هتحصل لسيرفر حقيقي: إعداد Nginx فاضي وكل حاجة شكلها نجحت. اتصلحت بـ [[set -euo pipefail]] وفحص [[command -v]] في الأول، والتشغيل التاني في نفس الـ transcript بيثبت.

~~~text اللي shellcheck بيقوله من غير السطرين بتوع # shellcheck (من نفس التشغيلة)
$ grep -v '^# shellcheck' render-config.sh | shellcheck - | grep -E '^ *\^'
  ^----^ SC1091 (info): Not following: ./.env was not specified as input (see shellcheck -x).
         ^---------------------^ SC2016 (info): Expressions don't expand in single quotes, use double quotes for that.
~~~` },
        { lvl: 'كبير', t: R`deploy-config.sh: إعداد بيتحدث بأمان`, what: R`سكربت أوله [[set -euo pipefail]] بياخد اسم البيئة [[$1]] ([[dev]] أو [[prod]]، وغير كده usage وكود 2)، ويحمّل [[.env.$1]] بـ [[set -a]]، ويتأكد من المتغيرات بـ [[:?]]، ويملى كل ملف في [[templates/]] بـ [[envsubst]] لملف مؤقت، ويقارنه بالموجود بـ [[diff -u]] (درس «diff»). لو مفيش فرق يطبع «مفيش تغيير» ومايلمسش حاجة، ولو فيه فرق ياخد نسخة [[.bak]] بالتاريخ ويبدّل، ويكتب كل ده في [[deploy-config.log]] بالوقت بـ [[printf]].`, done: R`التشغيل التاني ورا الأول بيطبع «مفيش تغيير» ومفيش [[.bak]] جديدة. غيّر قيمة في الـ .env وشغّله: الـ diff بيظهر والنسخة القديمة في [[.bak]]. متغير ناقص بيقف قبل ما أي ملف يتغير، و [[shellcheck]] نضيف.`, ext: R`زوّد خيار [[--check]] يطبع الـ diff بس من غير ما يبدّل، وأمر رجوع لآخر [[.bak]]، وتشغيل [[nginx -t]] على الناتج قبل ما يعتمده.`, sol: R`~~~bash deploy-config.sh
#!/usr/bin/env bash
# deploy-config.sh dev|prod: يملى templates/*.tpl ويبدّل الملفات اللي اتغيرت بس
set -euo pipefail

LOG=deploy-config.log
log() { printf '%s %s\n' "$(date '+%F %T')" "$*" | tee -a "$LOG"; }

ENV_NAME="$__{1:-}"
case "$ENV_NAME" in
  dev|prod) ;;
  *) echo "usage: $0 dev|prod" >&2; exit 2 ;;
esac

set -a
# shellcheck source=/dev/null
. "./.env.$ENV_NAME"
set +a
: "$__{DOMAIN:?DOMAIN missing in .env.$ENV_NAME}"
: "$__{APP_PORT:?APP_PORT missing in .env.$ENV_NAME}"

mkdir -p out
changed=0
for tpl in templates/*.tpl; do
  name=$(basename "$tpl" .tpl)
  tmp=$(mktemp)
  # shellcheck disable=SC2016  # القايمة لازم توصل لـ envsubst زي ما هي
  envsubst '$__{DOMAIN} $__{APP_PORT}' < "$tpl" > "$tmp"
  if [ -f "out/$name" ] && diff -u "out/$name" "$tmp" > /dev/null; then
    rm -f "$tmp"
    continue
  fi
  if [ -f "out/$name" ]; then
    diff -u "out/$name" "$tmp" || true
    cp "out/$name" "out/$name.$(date +%Y%m%d-%H%M%S).bak"
  fi
  mv "$tmp" "out/$name"
  log "$ENV_NAME: updated out/$name"
  changed=1
done

if [ "$changed" -eq 0 ]; then
  log "$ENV_NAME: مفيش تغيير"
fi
~~~

~~~text templates/site.conf.tpl و templates/app.env.tpl و .env.dev و .env.prod
server_name $__{DOMAIN};
proxy_pass http://127.0.0.1:$__{APP_PORT};
proxy_set_header Host $host;
---
APP_URL=https://$__{DOMAIN}
PORT=$__{APP_PORT}
---
DOMAIN=dev.example.com
APP_PORT=3000
---
DOMAIN=shop.example.com
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04 + gettext-base، يوزر ali، ثانية بين التشغيلات عشان أسامي الـ .bak تختلف)
$ bash deploy-config.sh; echo "exit=$?"
usage: deploy-config.sh dev|prod
exit=2
$ bash deploy-config.sh staging; echo "exit=$?"
usage: deploy-config.sh dev|prod
exit=2
$ bash deploy-config.sh dev; echo "exit=$?"
2026-12-23 20:51:04 dev: updated out/app.env
2026-12-23 20:51:04 dev: updated out/site.conf
exit=0
$ cat out/site.conf
server_name dev.example.com;
proxy_pass http://127.0.0.1:3000;
proxy_set_header Host $host;
$ bash deploy-config.sh dev; echo "exit=$?"; ls out
2026-12-23 20:51:05 dev: مفيش تغيير
exit=0
app.env
site.conf
$ sed -i 's/APP_PORT=3000/APP_PORT=3001/' .env.dev; bash deploy-config.sh dev; echo "exit=$?"
--- out/app.env	2026-12-23 20:51:04.929674237 +0000
+++ /tmp/tmp.exFtjTy7Wd	2026-12-23 20:51:06.978418467 +0000
@@ -1,2 +1,2 @@
 APP_URL=https://dev.example.com
-PORT=3000
+PORT=3001
2026-12-23 20:51:06 dev: updated out/app.env
--- out/site.conf	2026-12-23 20:51:04.936863845 +0000
+++ /tmp/tmp.xmqhEMcMRQ	2026-12-23 20:51:06.990178167 +0000
@@ -1,3 +1,3 @@
 server_name dev.example.com;
-proxy_pass http://127.0.0.1:3000;
+proxy_pass http://127.0.0.1:3001;
 proxy_set_header Host $host;
2026-12-23 20:51:06 dev: updated out/site.conf
exit=0
$ ls out
app.env
app.env.20261223-205106.bak
site.conf
site.conf.20261223-205106.bak
$ bash deploy-config.sh prod; echo "exit=$?"; ls out
deploy-config.sh: line 19: APP_PORT: APP_PORT missing in .env.prod
exit=1
app.env
app.env.20261223-205106.bak
site.conf
site.conf.20261223-205106.bak
$ cat deploy-config.log
2026-12-23 20:51:04 dev: updated out/app.env
2026-12-23 20:51:04 dev: updated out/site.conf
2026-12-23 20:51:05 dev: مفيش تغيير
2026-12-23 20:51:06 dev: updated out/app.env
2026-12-23 20:51:06 dev: updated out/site.conf
$ shellcheck deploy-config.sh; echo "shellcheck exit=$?"
shellcheck exit=0
~~~

**هتشوف إيه:** من غير بيئة أو بـ [[staging]]: usage والكود 2. أول [[dev]]: الملفين اتعملوا. التاني: [[مفيش تغيير]] ومفيش [[.bak]]. بعد ما غيّرنا البورت لـ 3001: الـ diff بالسطر القديم [[-]] والجديد [[+]] لكل ملف اتغير، ونسخة [[.bak]] بالتاريخ للقديم. و [[prod]] ناقصه [[APP_PORT]] فوقف قبل ما يلمس أي ملف (نفس ملفات [[out]]). والـ log فيه كل تغيير بالوقت.

**كل جزء بيعمل إيه:**
- **[[set -euo pipefail]]:** يقف عند أول فشل، ويعتبر أي متغير مش متعرّف error.
- **[[log()]]:** فانكشن صغيرة بتكتب السطر بالتاريخ والوقت على الشاشة وفي [[deploy-config.log]] في نفس الوقت ([[tee -a]] بيزود في آخر الملف). الفانكشنز بالتفصيل في وحدة «اللوب والفانكشنز».
- **[[ENV_NAME="$__{1:-}"]]:** مع [[set -u]]، [[$1]] لو مش موجود يبقى error، فـ [[:-]] بقيمة فاضية بتخلّيه فاضي عادي والـ [[case]] يمسكه.
- **[[case "$ENV_NAME" in dev|prod) ;; *) ...]]:** قايمة البيئات المسموحة صريحة. أي حاجة تانية usage و 2 (الـ case بالتفصيل في وحدة «الشروط»).
- **[[. "./.env.$ENV_NAME"]] بعد الفحص:** مبنحمّلش ملف اسمه جاي من اليوزر غير بعد ما نتأكد إنه dev أو prod.
- **[[mktemp]] لكل template:** الناتج بيتكتب في ملف مؤقت الأول، و [[diff -u]] بيقارنه بالموجود. لو زي بعض نمسح المؤقت ونكمّل.
- **لو فيه فرق:** نطبع الـ diff ([[|| true]] لأن diff بيخرج بـ 1 لما فيه فرق، و [[set -e]] كان هيوقف)، وناخد [[.bak]] باسم فيه التاريخ والوقت، وبعدين [[mv]] المؤقت مكانه.
- **[[changed]]:** علامة بتقول هل حاجة اتغيرت، عشان نطبع [[مفيش تغيير]] مرة واحدة في الآخر.

**الغلطة الشائعة:** تكتب الناتج على الملف الحقيقي على طول ([[envsubst ... > out/site.conf]]) وبعدين تفحص: لو متغير ناقص أو الأمر فشل، الملف القديم اتمسح خلاص ومفيش حاجة ترجع لها. الملف المؤقت والـ [[.bak]] هما اللي بيخلّوا التحديث آمن.` },
        { lvl: 'فكرة', t: R`أداة بتسأل وتفتكر`, what: R`اعمل أداة لحاجة بتتكرر عندك وليها مدخلات: تجهيز فولدر لعميل، أو إعداد مشروع، أو ملف إعدادات لسيرفر. بتاخد الـ arguments لو موجودة، وتسأل بـ [[read]] عن الناقص، وتحفظ الإجابات في ملف [[.env]] عشان المرة الجاية متسألش تاني. انت اللي بتقرر الأسئلة.`, done: R`أول مرة بتسأل وتحفظ، والتانية بتشتغل من غير ولا سؤال، و [[--]] أو arguments بتغلب على المحفوظ، وأي سر (باسورد) بيتسأل بـ [[read -s]] ومبيظهرش على الشاشة.`, ext: R`زوّد [[--help]] و [[getopts]] لما توصل لوحدة «سكربت بيتكلم مع اليوزر»، وخلّي الملف المحفوظ صلاحياته 600 بـ [[chmod]].`, sol: R`~~~bash client-setup.sh
#!/usr/bin/env bash
# client-setup.sh [CLIENT] [EMAIL]: بيجهّز فولدر لعميل، بيسأل عن الناقص ويفتكر الإجابات
set -euo pipefail
SAVE=.client-setup.env

if [ -f "$SAVE" ]; then
  # shellcheck source=/dev/null
  . "./$SAVE"
fi

CLIENT="$__{1:-$__{CLIENT:-}}"
EMAIL="$__{2:-$__{EMAIL:-}}"

if [ -z "$CLIENT" ]; then read -r -p "Client name: " CLIENT; fi
if [ -z "$EMAIL" ]; then read -r -p "Client email: " EMAIL; fi
if [ -z "$__{FTP_PASS:-}" ]; then
  read -r -s -p "FTP password: " FTP_PASS
  echo
fi
: "$__{CLIENT:?client name is required}"

{
  printf 'CLIENT=%q\n' "$CLIENT"
  printf 'EMAIL=%q\n' "$EMAIL"
  printf 'FTP_PASS=%q\n' "$FTP_PASS"
} > "$SAVE"
chmod 600 "$SAVE"

mkdir -p -- "clients/$CLIENT"/{design,invoices,files}
echo "ready: clients/$CLIENT (email: $EMAIL, password: $__{#FTP_PASS} chars)"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04: أول مرة ترمنال bash واليوزر كتب الاسم والإيميل والباسورد، وبعدها من غير إدخال خالص)
--- أول مرة في ترمنال: بيسأل عن التلاتة، والباسورد مبيظهرش
$ cd ~/lab/ask
$ bash client-setup.sh
Client name: Nour Bakery
Client email: nour@example.com
FTP password: 
ready: clients/Nour Bakery (email: nour@example.com, password: 11 chars)
$ ls -l .client-setup.env | cut -d" " -f1; cat .client-setup.env
-rw-------
CLIENT=Nour\ Bakery
EMAIL=nour@example.com
FTP_PASS=S3cret\ pass
--- تاني مرة: ولا سؤال
$ bash client-setup.sh < /dev/null
ready: clients/Nour Bakery (email: nour@example.com, password: 11 chars)
--- arguments بتغلب على المحفوظ
$ bash client-setup.sh "Cafe 9" < /dev/null; ls clients
ready: clients/Cafe 9 (email: nour@example.com, password: 11 chars)
Cafe 9
Nour Bakery
$ shellcheck client-setup.sh; echo "shellcheck exit=$?"
shellcheck exit=0
~~~

**التصميم وليه:** الأداة دي بتجهّز فولدر لعميل جديد (تصميم وفواتير وملفات)، واللي بيتسأل: الاسم والإيميل وباسورد الـ FTP بتاعه.
- **الترتيب: argument، بعدين المحفوظ، بعدين السؤال:** [[CLIENT="$__{1:-$__{CLIENT:-}}"]] معناها «خد [[$1]]، ولو فاضي خد [[CLIENT]] اللي جه من الملف المحفوظ، ولو فاضي سيبه فاضي». وبعدها [[if [ -z "$CLIENT" ] ]] بيسأل بس لو لسه فاضي. فأول مرة سأل التلاتة، والمرة التانية مسألش ولا سؤال (حتى والإدخال [[/dev/null]])، و [["Cafe 9"]] كـ argument غلب على المحفوظ.
- **[[read -r -s -p]] للباسورد:** [[-s]] بيمنع إن اللي بيتكتب يظهر، فالسطر في الترمنال [[FTP password: ]] فاضي، و [[echo]] بعده عشان [[-s]] بياكل الـ Enter كمان والسطر اللي بعده كان هيلزق. والناتج بيطبع عدد الحروف بس [[$__{#FTP_PASS}]] مش الباسورد.
- **الحفظ بـ [[printf '%q']]:** [[%q]] بيكتب القيمة بشكل الشيل يقدر يقراه تاني صح، فـ [[Nour Bakery]] اتكتبت [[Nour\ Bakery]]. من غيرها [[. ./.client-setup.env]] كان هيقرا [[CLIENT=Nour]] وبعدين يحاول يشغّل أمر اسمه [[Bakery]].
- **[[chmod 600]]:** الملف فيه باسورد، فالقراية والكتابة لصاحبه بس ([[-rw-------]]).
- **[[mkdir -p -- "clients/$CLIENT"/{design,invoices,files}]]:** الـ brace expansion بيعمل التلات فولدرات، والتنصيص حوالين الجزء اللي فيه المتغير بس عشان الأقواس تفضل شغالة.

**الغلطة الشائعة:** تحفظ بـ [[echo "CLIENT=$CLIENT" > file]]: أول اسم فيه مسافة أو [[$]] أو علامة تنصيص هيبوظ الملف، والمرة الجاية السكربت يقع وهو بيقراه أو يشغّل كلام من جوه الباسورد كأوامر. [[%q]] بيحل ده. وبرده الملف المحفوظ متحطوش في git: زوّده في [[.gitignore]].

~~~text اتشغّل فعلًا (من نفس التشغيلة، الحفظ بـ echo)
$ CLIENT="Nour Bakery"; echo "CLIENT=$CLIENT" > saved.env; cat saved.env
CLIENT=Nour Bakery
--- المرة الجاية: سكربت جديد بيقرا الملف
$ bash -c '. ./saved.env; echo "[$CLIENT]"'
./saved.env: line 1: Bakery: command not found
[]
~~~` },
      ],
      n: "",
      items: [
        {
          cmd: "VAR=value",
          title: "المتغيرات وعلامات التنصيص",
          desc: "من غير مسافات حوالين [[=]]، وإلا bash هيفتكر اسم المتغير أمر. [[${NAME}]] بالأقواس لما يلزق في الاسم كلام تاني. Double quotes بتفك المتغيرات جواها و single quotes لأ. وحط أي متغير بين double quotes دايمًا عشان الأسامي اللي فيها مسافات.",
          example: R`NAME="Ali"
echo "Hello $NAME"
echo "$__{NAME}_backup"
echo 'Hello $NAME'
TODAY=$(date +%F)
echo "Today is $TODAY"
unset NAME`,
          try: "اكتب [[NAME = Ali]] بمسافات وشوف الـ error، وبعدين صححها.",
          practice: [
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** اكتب [[NAME = Ali]] وبعدها [[echo $?]]، وبعدين [[NAME=Ali]] و [[echo "Hi $NAME"]].`, done: R`الأولى بتطبع [[NAME: command not found]] والكود [[127]] (bash افتكر [[NAME]] أمر و [[=]] و [[Ali]] arguments ليه). والتانية بتطبع [[Hi Ali]].`, sol: R`~~~bash
NAME = Ali; echo $?
NAME=Ali; echo "Hi $NAME"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash، يوزر ali)
$ NAME = Ali; echo $?
bash: NAME: command not found
127
$ NAME=Ali; echo "Hi $NAME"
Hi Ali
~~~

**ليه كده:** bash بيقسم السطر على المسافات الأول. [[NAME = Ali]] بقت ٣ كلمات: أول كلمة [[NAME]] اتعاملت كاسم أمر، و [[=]] و [[Ali]] arguments ليه. مفيش أمر بالاسم ده، فالرسالة [[command not found]] والكود [[127]] (الكود المحجوز لـ «الأمر مش موجود»). من غير مسافات [[NAME=Ali]] كلمة واحدة فيها [[=]]، وده الشكل الوحيد اللي bash بيفهمه إسناد قيمة.

**الغلطة الشائعة:** تحط مسافة بعد [[=]] بس: [[NAME= Ali]]. دي مش error واضحة: bash بيفهمها «شغّل الأمر [[Ali]] والمتغير [[NAME]] فاضي ليه هو بس»، فتطلع [[Ali: command not found]] وتدوّر في المكان الغلط.

~~~text اتشغّل فعلًا (ترمنال bash)
$ NAME= Ali; echo $?
bash: Ali: command not found
127
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** [[F="my file.txt"; touch "$F"]]، وبعدين [[ls $F]] من غير علامات تنصيص و [[ls "$F"]] بيها.`, done: R`من غير تنصيص بيطلع سطرين error: [[cannot access 'my']] و [[cannot access 'file.txt']] والكود 2، لأن المسافة قسمت الاسم لاتنين. وبالتنصيص بيطبع [[my file.txt]].`, sol: R`~~~bash
F="my file.txt"; touch "$F"
ls $F; echo $?
ls "$F"; echo $?
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ F="my file.txt"; touch "$F"
$ ls $F; echo $?
ls: cannot access 'my': No such file or directory
ls: cannot access 'file.txt': No such file or directory
2
$ ls "$F"; echo $?
my file.txt
0
~~~

**ليه كده:** المتغير فيه الاسم كامل بالمسافة، بس [[$F]] من غير تنصيص بيعدّي على word splitting: bash بيفك القيمة ويقسمها على المسافات، فـ [[ls]] استلم argumentين [[my]] و [[file.txt]] ودوّر على الاتنين ومالقاش ولا واحد (الكود 2 = مشكلة في الـ arguments عند ls). [["$F"]] بيوصل argument واحد زي ما هو.

**الغلطة الشائعة:** تفتكر إن التنصيص لازم وقت ما تعمل المتغير بس ([[F="my file.txt"]]). لأ: اللي بيحمي هو التنصيص وقت ما تستخدمه. القاعدة: كل [[$VAR]] جوه [["..."]] إلا لو عايز التقسيم قصدًا.` },
            { lvl: 'تطبيق', t: R`**ابني:** أول السكربت: [[APP=shop]] و [[ENV=dev]] و [[LOG_DIR="/tmp/$APP-$ENV/logs"]] و [[mkdir -p "$LOG_DIR"]] و [[echo "logs -> $LOG_DIR"]]. شغّله، وبعدين غيّر [[ENV]] بس لـ [[prod]] وشغّله تاني.`, done: R`الأولى طبعت [[logs -> /tmp/shop-dev/logs]] والتانية [[logs -> /tmp/shop-prod/logs]]، والفولدرين موجودين. غيّرت حرف واحد فوق والمسار اتغيّر في كل مكان بيستخدمه: ده سبب إن الإعدادات بتتحط في متغيرات أول السكربت.`, sol: R`~~~bash logs.sh
#!/usr/bin/env bash
APP=shop
ENV=dev
LOG_DIR="/tmp/$APP-$ENV/logs"
mkdir -p "$LOG_DIR"
echo "logs -> $LOG_DIR"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، والتعديل بـ sed بدل المحرر)
$ cat logs.sh
#!/usr/bin/env bash
APP=shop
ENV=dev
LOG_DIR="/tmp/$APP-$ENV/logs"
mkdir -p "$LOG_DIR"
echo "logs -> $LOG_DIR"
$ bash logs.sh
logs -> /tmp/shop-dev/logs
$ sed -i 's/^ENV=dev/ENV=prod/' logs.sh
$ bash logs.sh
logs -> /tmp/shop-prod/logs
$ ls -d /tmp/shop-*/logs
/tmp/shop-dev/logs
/tmp/shop-prod/logs
~~~

**ليه كده:** [[LOG_DIR]] اتبنى من [[APP]] و [[ENV]]، و [[mkdir -p]] و [[echo]] بيستخدموا [[LOG_DIR]] مش المسار مكتوب بإيدك. فلما غيّرنا سطر [[ENV]] بس، المسار اتغيّر في كل حتة بعده. لاحظ إن [[-]] بعد [[$APP]] مش جزء من اسم المتغير (الشرطة مينفعش تبقى في اسم متغير)، فـ bash عرف إن الاسم خلص.

**الغلطة الشائعة:** تكتب المسار [[/tmp/shop-dev/logs]] صريح في ٣ أماكن في السكربت، وتغيّر واحد بس لما تنقل لـ prod: نص السكربت يكتب في dev ونصه في prod.` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** [[NAME=Ali; echo "[$NAME_backup] [$__{NAME}_backup]"]]. وبعدين اعمل سكربت أوله [[set -u]] وفيه [[echo "$NAME_backup"]] وبعده [[echo after]].`, done: R`الأولى بتطبع قوسين فاضيين وبعدهم [[Ali_backup]] بين قوسين: bash دوّر على متغير اسمه [[NAME_backup]] ملوش وجود، والأقواس [[{}]] هي اللي بتقول الاسم خلص فين. والسكربت بيقف بـ [[NAME_backup: unbound variable]] والكود 1، و [[after]] مبتتطبعش.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash، وبعده السكربت)
$ NAME=Ali; echo "[$NAME_backup] [$__{NAME}_backup]"
[] [Ali_backup]
$ cat u.sh
#!/usr/bin/env bash
set -u
NAME=Ali
echo "$NAME_backup"
echo after
$ bash u.sh; echo "exit=$?"
u.sh: line 4: NAME_backup: unbound variable
exit=1
~~~

**ليه كده:** اسم المتغير بيكمّل طول ما الحروف حروف أو أرقام أو [[_]]. فـ [[$NAME_backup]] معناها متغير اسمه [[NAME_backup]]، وده مش موجود، فـ bash حط مكانه ولا حاجة من غير ما يشتكي. [[$__{NAME}]] بتقفل الاسم عند [[}]]، فالباقي [[_backup]] كلام عادي. و [[set -u]] بتخلّي أي متغير مش موجود error بيوقف السكربت (الكود 1)، فـ [[after]] متطبعتش. ده اللي بيمسك غلطة كتابة اسم بدل ما تعدّي فاضية.

**الغلطة الشائعة:** [[cp "$FILE" "$FILE_old"]] عشان تاخد نسخة: من غير أقواس الاسم التاني [[FILE_old]] فاضي، فـ cp بيحاول يعمل ملف اسمه فاضي ويفشل بـ [[cannot create regular file '']]. الصح [[cp "$FILE" "$__{FILE}_old"]].

~~~text اتشغّل فعلًا (ترمنال bash)
$ FILE=notes.txt; echo hi > "$FILE"
$ cp "$FILE" "$FILE_old"; echo $?
cp: cannot create regular file '': No such file or directory
1
$ cp "$FILE" "$__{FILE}_old"; ls notes*
notes.txt  notes.txt_old
~~~` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[help readonly]] اعرف إزاي تعمل متغير ميتغيّرش، وجرّب سكربت من ٣ سطور: [[readonly X=1]] وبعده [[X=2; echo same-line]] وبعده [[echo next $X]].`, done: R`طبع [[ro.sh: line 2: X: readonly variable]] وبعده [[next 1]]: القيمة فضلت 1، والسطر اللي فيه الغلطة اتلغى كله ([[same-line]] مطلعتش)، بس السكربت كمّل للسطر اللي بعده والكود في الآخر 0. فـ [[readonly]] بيحمي القيمة بس مش بيوقف السكربت، و [[declare -p X]] بيطبع [[declare -r X="1"]].`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali: الـ help، وبعده ro.sh، وبعده ترمنال bash جديد)
$ help readonly | head -4
readonly: readonly [-aAf] [name[=value] ...] or readonly -p
    Mark shell variables as unchangeable.
    
    Mark each NAME as read-only; the values of these NAMEs may not be
$ cat ro.sh
readonly X=1
X=2; echo same-line
echo next $X
$ bash ro.sh; echo "exit=$?"
ro.sh: line 2: X: readonly variable
next 1
exit=0
$ readonly X=1; declare -p X
declare -r X="1"
$ X=5; echo "X=$X"
bash: X: readonly variable
~~~

**ليه كده:** [[readonly]] بتعلّم المتغير إنه ثابت. أي محاولة تغيّره بتطلع error، وbash بيلغي الأمر كله اللي في السطر ده ([[X=2; echo same-line]] اتلغت، حتى الـ [[echo]] اللي بعد [[;]])، بس السكربت مش بيقف: بيكمّل بالسطر اللي بعده، والكود في الآخر كود آخر أمر ([[echo next]] نجح، فـ 0). و [[declare -p]] بيوريك المتغير بخصايصه: [[-r]] يعني readonly. وفي الترمنال [[X=5]] اترفضت والقيمة فضلت 1.

**الغلطة الشائعة:** تعتمد على [[readonly]] إنه يوقف السكربت لو حد غيّر الإعداد. هو بيحمي القيمة بس. لو عايز السكربت يقف عند أي غلطة زي دي محتاج [[set -e]] (وحدة «سكربت بيتكلم مع اليوزر»)، ومتنساش إن [[readonly]] في ترمنال مفتوح مينفعش يتلغي ([[unset]] بيرفض) غير لما تقفل الترمنال.

~~~text اتشغّل فعلًا (ترمنال bash جديد)
$ readonly X=1
$ unset X
bash: unset: X: cannot unset: readonly variable
$ echo $X
1
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** السطر ده بيبعت الباسورد [[Lab$ecret1]] لسكربت الدخول، والدخول بيفشل كل مرة: [[APASS="Lab$ecret1" node login.mjs]]. اعرف وصل إيه للسكربت من غير ما تطبع الباسورد الحقيقي، وصلّحه بطريقتين، وبعدين خلّي الغلطة دي تطلع خطأ بدل ما تعدّي في صمت.`, done: R`عرفت إن اللي وصل ٣ حروف بس، والطريقتين بيطبعوا [[login ok]]، و [[bash -uc]] على السطر الغلط بيقف بـ [[unbound variable]].`, sol: R`~~~bash
# ١) اعرف وصل إيه: طول القيمة بس
APASS="Lab$ecret1" node -e 'console.log(process.env.APASS.length)'
# ٢) التصليح
APASS='Lab$ecret1' node login.mjs
APASS="Lab\$ecret1" node login.mjs
# ٣) خلّي المتغير المجهول خطأ
bash -uc 'APASS="Lab$ecret1" node login.mjs'
~~~

~~~text الناتج (Git Bash)
3
login ok
login ok
bash: line 1: ecret1: unbound variable
~~~

**ليه:** جوه [["..."]] الـ [[$ecret1]] اتقرت متغير فاضي، فاللي وصل [[Lab]] (٣ حروف). [['...']] حرفية خالص، و [[\$]] بيقول «الحرف ده عادي». و [[-u]] بيخلي أي متغير مش متعرّف يوقف الأمر بدل ما يبقى فاضي، وكان هيكشف المشكلة من أول مرة. ([[login.mjs]] من الشرح فوق.)

الغلطة الشائعة: تطبع الباسورد كله عشان تتأكد، فيفضل في الشاشة وفي اللوج. اطبع الطول، أو جرّب بباسورد تجربة.` },
          ],
          deep: {
            why: "السكربت محتاج يفتكر قيم: مسار المشروع، واسم الملف، وتاريخ النهارده، ونتيجة أمر. المتغيرات هي الأماكن اللي بتحفظ فيها.",
            how: R`[[NAME="Ali"]] بتحفظ القيمة. ومن غير أي مسافات حوالين [[=]]. لو كتبت [[NAME = Ali]]، bash هيفهم إن [[NAME]] اسم أمر عايز تشغّله، وإن [[=]] و [[Ali]] arguments ليه، فيطلع «command not found».

وعشان تستخدم القيمة، بتحط [[$]] قبل الاسم. bash بيبدّلها بالقيمة قبل ما ينفّذ السطر.

ولو الاسم لازق فيه كلام، bash مش هيعرف الاسم بيخلص فين: [[$NAME_backup]] هيدوّر على متغير اسمه [[NAME_backup]]. عشان كده بتحط الاسم بين أقواس معقوفة بعد الدولار، زي المثال.

وأهم فرق: double quotes [["..."]] بتسمح لـ bash يبدّل المتغيرات جواها، و single quotes [['...']] بتخلي كل حاجة جواها حرفية زي ما هي. عشان كده [[echo 'Hello $NAME']] بتطبع الدولار والكلمة زي ما هم.

والقاعدة الذهبية: أي متغير، حطه بين double quotes لما تستخدمه: [["$NAME"]]. ده بيمنع مشاكل المسافات اللي shellcheck بيحذّر منها.

وكل المتغيرات في bash نصوص، حتى الأرقام.`,
            when: "في كل سكربت: المسارات والأسامي في أوله كمتغيرات، فلو احتجت تغيّرها تغيّرها في مكان واحد.",
            mistakes: R`مسافات حوالين [[=]]. واستخدام متغير من غير علامات تنصيص. و single quotes وانت عايز القيمة. والعكس: double quotes حوالين باسورد أو توكن فيه [[$]] ([["Lab$ecret1"]])، فالجزء بعد [[$]] يختفي في صمت والدخول يفشل. السر المكتوب يتحط بين [['...']].`
          },
          teach: R`## الفكرة

المتغير اسم شايل قيمة. المثال بيعمل متغير، ويستخدمه ٣ مرات بـ ٣ أشكال تنصيص مختلفة، ويحفظ ناتج أمر في متغير، وبعدين يمسحه. اتجرب في container أوبونتو 24.04 (bash 5.2) كيوزر عادي.

---

## ١. [[NAME="Ali"]]

اسم، و [[=]]، والقيمة، **لازقين من غير مسافات**. ليه؟ bash بيقسم أي سطر على المسافات، وأول كلمة يعتبرها اسم أمر:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ bash -c 'NAME = Ali'; echo "exit=$?"
bash: line 1: NAME: command not found
exit=127
$ bash -c 'NAME= Ali'; echo "exit=$?"
bash: line 1: Ali: command not found
exit=127
~~~

في الأولى شاف أمر اسمه [[NAME]]. وفي التانية فهمها «شغّل أمر اسمه Ali، والمتغير NAME فاضي لحد ما يخلص». الاتنين رجّعوا exit code 127 (أمر مش موجود).

والأسامي حساسة للحروف: [[NAME]] و [[name]] متغيرين مختلفين.

---

## ٢. [[echo "Hello $NAME"]]

[[$]] قبل الاسم = «حط القيمة هنا». والـ double quotes بتسيب bash يعمل كده جواها:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ NAME="Ali"
$ echo "Hello $NAME"
Hello Ali
~~~

---

## ٣. [[echo "$__{NAME}_backup"]]

لو كتبت [[$NAME_backup]]، bash هيقرا الاسم لحد آخر حرف أو رقم أو [[_]]، فهيدوّر على متغير اسمه [[NAME_backup]]، ومش موجود فيطلع فاضي (جربناها تحت بين قوسين: طلعت فاضية). الأقواس المعقوفة [[{ }]] بتحدد فين الاسم بيخلص:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ echo "[$NAME_backup]"
[]
$ echo "$__{NAME}_backup"
Ali_backup
~~~

---

## ٤. [[echo 'Hello $NAME']]

single quotes: كل حاجة جواها حرفية، bash مبيلمسهاش:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ echo 'Hello $NAME'
Hello $NAME
~~~

---

## ٥ و ٦. [[TODAY=$(date +%F)]]

[[$( )]] بينفّذ الأمر ويحط ناتجه مكانه، فالمتغير بيشيل التاريخ نفسه:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ TODAY=$(date +%F)
$ echo "Today is $TODAY"
Today is 2026-12-24
~~~

والأمر بيتنفذ مرة واحدة ساعة التعريف: لو استخدمت [[$TODAY]] بعد ساعة هيفضل نفس القيمة.

---

## ٧. [[unset NAME]]

بيمسح المتغير خالص. وبعدها:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ unset NAME
$ echo "after unset: [$NAME]"
after unset: []
~~~

يعني فاضي. bash مبيشتكيش من متغير مش موجود، بيعتبره فاضي (إلا لو [[set -u]]، درس [[$__{VAR:-default}]]).

---

## حالة: باسورد فيه [[$]] والدخول بيفشل من غير ما حاجة تقول ليه

سكربت Node بيدخل على لوحة تحكم بباسورد من متغير بيئة. الباسورد [[Lab$ecret1]]. كتبناه بين double quotes:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob، node 18؛ login.mjs اللي تحت بيطبع الطول بس مش الباسورد)
$ node --version
v18.19.1
$ APASS="Lab$ecret1" node login.mjs; echo "exit=$?"
login failed (got 3 chars)
exit=1
~~~

مفيش ولا رسالة من الشيل. جوه double quotes bash شاف [[$ecret1]] متغير، ومفيش متغير بالاسم ده، فحط مكانه **فاضي**، والسكربت استلم [[Lab]] بس (٣ حروف). ومن بره شكلها «الباسورد غلط» أو «السيرفر رافض»، والسبب في الشيل.

### إزاي تكشفها

اطبع اللي وصل فعلًا بطريقة متكشفش السر: الطول، أو [[echo]] على باسورد تجربة مش الحقيقي:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ echo "double: [Lab$ecret1]"
double: [Lab]
$ echo 'single: [Lab$ecret1]'
single: [Lab$ecret1]
$ bash -uc 'echo "Lab$ecret1"'
bash: line 1: ecret1: unbound variable
~~~

و [[set -u]] (أو [[bash -u]]) بيحوّل الصمت لخطأ: «المتغير ده مش موجود».

### الحل

~~~bash
APASS='Lab$ecret1' node login.mjs        # single quotes: حرفي
APASS="Lab\$ecret1" node login.mjs       # أو \ قبل الـ $
read -rs APASS && export APASS && node login.mjs   # أو اكتبه من غير ما يظهر
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob، node 18؛ read متبعتله الباسورد من printf بدل الكيبورد، وآخر سطر من غير APASS خالص)
$ APASS='Lab$ecret1' node login.mjs
login ok
$ APASS="Lab\$ecret1" node login.mjs
login ok
$ printf '%s\n' 'Lab$ecret1' | { read -rs APASS && export APASS && node login.mjs; }
login ok
$ node login.mjs; echo "exit=$?"
APASS is not set
exit=2
~~~

- **single quotes** [['...']]: bash مبيلمسش أي حاجة جواها، فـ [[$]] و [[!]] و [[\]] بيوصلوا زي ما هم. ولو الباسورد نفسه فيه [[']]: اقفل وافتح حواليها [['Lab'\''x$1']] (اتجرّب: وصل [[Lab'x$1]]).
- **متغير بيئة للأمر بس** ([[APASS=... node ...]] على نفس السطر): السر مش بيتكتب في ملف في المشروع (ممكن يترفع على git بالغلط)، والسكربت بيقراه بـ [[process.env.APASS]]. وبيعيش للأمر ده بس.
- [[read -rs]]: [[-s]] من غير ما الحروف تظهر، و [[-r]] عشان [[\]] متتاكلش. وكده الباسورد مبيتسجّلش في [[history]] كمان، عكس السطر اللي فوق.

وحيلة الـ [[']] جوه single quotes:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ Q='Lab'\''x$1'; printf '%s\n' "$Q"
Lab'x$1
~~~

والسكربت نفسه يفرّق بين «مش موجود» و «غلط»، عشان الرسالة تقولك فين المشكلة:

~~~js login.mjs
const pass = process.env.APASS;
if (!pass) { console.error('APASS is not set'); process.exit(2); }
if (pass !== 'Lab$ecret1') { console.error($__btlogin failed (got $__{pass.length} chars)$__bt); process.exit(1); }
console.log('login ok');
~~~

(الباسورد مكتوب في الكود هنا عشان المعمل بس. السكربت الحقيقي بيبعته للسيرفر ومبيقارنهوش.) ونفس الفخ بالظبط في PowerShell جوه [["..."]]: درس «Get-Credential و الأسرار» في تاب PowerShell.

---

## ليه «حطه بين double quotes دايمًا»؟

لما المتغير من غير تنصيص، bash بيقسم قيمته على المسافات. جربناها بـ [[printf '[%s]\n']] اللي بيطبع كل argument بين قوسين:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ X="my notes.txt"
$ printf '[%s]\n' $X
[my]
[notes.txt]
$ printf '[%s]\n' "$X"
[my notes.txt]
~~~

من غير تنصيص الأمر استلم كلمتين، يعني لو كان [[rm $X]] كان هيحاول يمسح ملفين مش موجودين.

---

## [[readonly]] و [[eval]]

~~~text اتشغّل فعلًا: تشغيلة واحدة لجداول الوحدة دي (container أوبونتو 24.04، bash 5.2.21، كيوزر ali)
ali@lab:~/x$ readonly API=v2; API=v3; echo "same line"
/tmp/lab.sh: line 1: API: readonly variable
ali@lab:~/x$ echo "API=$API"
API=v2
ali@lab:~/x$ readonly -p | grep API
declare -r API="v2"
ali@lab:~/x$ unset API; echo "exit=$?"
/tmp/lab.sh: line 1: unset: API: cannot unset: readonly variable
exit=1
ali@lab:~/x$ f(){ local -r x=1; x=2; }; f; echo "exit=$?"
/tmp/lab.sh: line 1: x: readonly variable
ali@lab:~/x$ touch a b c; cmd="ls -1 | head -2"; $cmd; echo ---; eval "$cmd"
ls: invalid option -- '2'
Try 'ls --help' for more information.
---
a
b
ali@lab:~/x$ n=3; eval "echo {1..$n}"; echo {1..$n}
1 2 3
{1..3}
ali@lab:~/x$ user_input="x; echo HACKED"; eval "echo $user_input"
x
HACKED
ali@lab:~/x$ declare -n ref=APP_PORT 2>/dev/null; APP_PORT=8080; echo "$ref"
8080
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[readonly API=v2]] | متغير ماينفعش يتغير ولا يتمسح ([[declare -r]]). أي محاولة: [[readonly variable]]، **وباقي السطر مابيتنفذش** ([[same line]] ماطلعتش) بس السكربت بيكمّل من السطر اللي بعده. للثوابت زي مسار الإعدادات |
| [[readonly -p]] | يطبع كل المتغيرات الـ readonly |
| [[unset API]] | مرفوض ([[cannot unset]]) و exit 1 |
| [[local -r x=1]] | readonly جوه فانكشن بس. التعديل وقّف السطر كله ([[echo exit]] ماطلعش) |
| [[$cmd]] | أمر محفوظ في متغير **مش** بيتفسر تاني: الـ [[\|]] بقت argument عادي لـ [[ls]] فاشتكى من [[-2]] |
| [[eval "$cmd"]] | يقرا النص كأنه سطر جديد ويشغّله، فالـ pipe اشتغل |
| [[eval "echo {1..$n}"]] | الـ brace expansion بيحصل **قبل** المتغيرات، فـ [[{1..$n}]] فضلت زي ما هي؛ eval بيعمل لفة تانية. الأحسن [[seq 1 "$n"]] أو [[for ((...))]] |
| [[eval "echo $user_input"]] | الخطر: أي نص جاي من برا يبقى كود. [[x; echo HACKED]] اتنفذ. ماتحطش input يوزر أو ملف في eval أبدًا |
| [[declare -n ref=APP_PORT]] | nameref: بديل آمن لأشهر استخدام لـ eval (متغير اسمه جوه متغير). [[ref]] بقى اسم تاني لـ [[APP_PORT]] |

## ترتيب التوسيعات و quote removal

bash بيعمل على كل سطر خطوات بالترتيب ده: brace [[{ }]]، ثم [[~]]، ثم المتغيرات و [[$( )]] و [[$(( ))]]، ثم word splitting على المسافات، ثم الـ glob، وفي الآخر **quote removal** (بيشيل الـ quotes والـ [[\]] اللي استخدمها). الـ quotes بتوقف الخطوات اللي بعد المتغيرات:

~~~text اتشغّل فعلًا: تشغيلة واحدة (container أوبونتو 24.04 فيه sshd و plocate و locale en_US.UTF-8، كيوزر ali)
ali@lab:~/x$ f="my file.txt"; touch "$f"; ls -1 $f; echo "exit=$?"; ls -1 "$f"
ls: cannot access 'my': No such file or directory
ls: cannot access 'file.txt': No such file or directory
exit=2
my file.txt
ali@lab:~/x$ v="*.txt"; echo $v; echo "$v"
my file.txt n.txt
*.txt
ali@lab:~/x$ echo "a  b" '$HOME' \$HOME "\$HOME"
a  b $HOME $HOME $HOME
ali@lab:~/x$ x=~; y="~"; echo "$x" "$y"
/home/ali ~
ali@lab:~/x$ n=2; echo {1..3} "{1..$n}" $(( n+1 ))
1 2 3 {1..2} 3
ali@lab:~/x$ set -- "a b" c; printf "[%s]" $*; echo; printf "[%s]" "$@"; echo
[a][b][c]
[a b][c]
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[ls -1 $f]] | من غير quotes الـ word splitting قسم [[my file.txt]] لكلمتين. [[ls -1 "$f"]] كلمة واحدة |
| [[echo $v]] | القيمة [[*.txt]] عدّت على الـ glob فبقت أسامي ملفات، و [[echo "$v"]] فضلت نص |
| [[echo '$HOME' \$HOME]] | الـ single quotes والـ [[\]] بيمنعوا التوسيع، وبعدين quote removal بيشيلهم: البرنامج بيستلم [[$HOME]] من غير quotes |
| [[y="~"]] | [[~]] بيتوسّع بس لو مش بين quotes: [[x]] بقت [[/home/ali]] و [[y]] فضلت [[~]] |
| [[echo "{1..$n}"]] | الـ brace جوه quotes مبيتوسعش، ومن غير quotes بيحصل **قبل** المتغيرات أصلًا |
| [[printf "[%s]" "$@"]] | [[$*]] من غير quotes اتقسم لـ 3، و [["$@"]] حافظ على [[a b]] كلمة واحدة |

## الخلاصة

| الكتابة | الناتج |
|---|---|
| [[NAME="Ali"]] | تعريف (من غير مسافات) |
| [["Hello $NAME"]] | [[Hello Ali]]، الـ double quotes بتحط القيمة |
| [["$__{NAME}_backup"]] | [[Ali_backup]]، الأقواس فصلت الاسم عن [[_backup]] |
| [['Hello $NAME']] | [[Hello $NAME]] حرفيًا، الـ single quotes مبتفكش حاجة |
| [[$(أمر)]] | الأمر بيتنفذ والناتج بتاعه بيتحط مكانه |
| [[unset NAME]] | امسح المتغير، وبعدها [[$NAME]] تبقى فاضية |

وكل ده نفسه على الماك (bash و zsh).`,
          lines: [
            R`بيعمل متغير اسمه [[NAME]] وقيمته [[Ali]]. ممنوع مسافات حوالين [[=]]: لو كتبت [[NAME = "Ali"]] الشيل هيفتكر [[NAME]] اسم أمر وهيقول [[command not found]]. علامات التنصيص لازمة لو القيمة فيها مسافات، وعادة كويسة دايمًا. والأسامي حساسة للحروف: [[name]] غير [[NAME]].`,
            R`الـ [[$]] قبل الاسم معناها «حط قيمة المتغير هنا». وجوه الـ double quotes الشيل بيبدّل المتغير بقيمته، والكلام كله بيفضل argument واحد لـ [[echo]]، فيطبع [[Hello Ali]].`,
            R`الأقواس [[{}]] بتحدد فين اسم المتغير بيخلص. من غيرها [[$NAME_backup]] الشيل هيدوّر على متغير اسمه [[NAME_backup]] (لأن [[_]] والحروف والأرقام بتتحسب من الاسم)، ومش هيلاقيه فيطبع سطر فاضي. معاها بيطبع [[Ali_backup]].`,
            R`الـ single quotes بتخلي كل حاجة جواها حرفية: مفيش تبديل متغيرات، فبيطبع [[Hello $NAME]] زي ما هي. استخدمها لما تكون عايز الـ [[$]] توصل لبرنامج تاني زي [[awk]] أو تتكتب في ملف من غير ما الشيل يلمسها.`,
            R`[[$(date +%F)]] بيشغّل [[date]] ويحط الناتج (التاريخ زي [[2026-10-29]]) في [[TODAY]]. القيمة بتتحسب مرة واحدة دلوقتي، مش كل مرة تستخدم المتغير.`,
            R`بيستخدم القيمة المحفوظة: [[Today is 2026-10-29]]. الفايدة إنك تستخدم نفس المتغير في كذا مكان في السكربت (زي [[backup-$TODAY.tar.gz]] واسم اللوج)، فكلهم يبقوا نفس التاريخ حتى لو الساعة عدّت ١٢ بالليل والسكربت لسه شغال.`,
            R`[[unset]] بيمسح المتغير خالص، وبعدها [[$NAME]] بتبقى فاضية. اكتب الاسم من غير [[$]]: [[unset $NAME]] هتحاول تمسح متغير اسمه [[Ali]] (القيمة) مش [[NAME]].`
          ],
          sol: R`[[NAME = Ali]] بيطلّع [[NAME: command not found]] (والـ exit code 127)، لأن الشيل شاف [[NAME]] كأنها اسم برنامج، و [[=]] و [[Ali]] arguments ليه. الصح [[NAME=Ali]] لازقين من غير ولا مسافة، وبعدها [[echo "Hello $NAME"]] بيطبع [[Hello Ali]].

ولو كتبت [[NAME= Ali]] (مسافة بعد = بس)، الشيل هيفهمها «شغّل أمر اسمه Ali والمتغير NAME فاضي»، فيقولك [[Ali: command not found]]. ولو القيمة فيها مسافة لازم علامات تنصيص: [[NAME="Ali Hassan"]].`,
          ref: [
            { t: R`bash(1): PARAMETERS و Shell Variables و readonly و set -u`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: Shell Command Language (Parameters and Variables، Field Splitting)`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" },
          ],
          pre: [
            "bash/echo",
            "bash/أول سكربت",
            "bash/$( )",
          ],
        },
        {
          cmd: "printf",
          title: "اطبع بتنسيق: printf بدل echo",
          desc: R`[[printf]] بيطبع زي echo، بس بقالب (format) بتحدد فيه شكل الناتج بالظبط. أول argument القالب، وجواه أماكن فاضية بتتملي بالقيم اللي بعده بالترتيب: [[%s]] نص، و [[%d]] رقم صحيح، و [[%.2f]] رقم بكسر بعدد أرقام معين بعد العلامة.

وعلى عكس echo، printf مش بينزل سطر لوحده، فلازم تكتب [[\n]] في القالب، و [[\t]] مسافة Tab. والرقم بين [[%]] والحرف عرض الخانة: [[%5d]] الرقم ياخد ٥ خانات ومحاذي يمين، و [[%-10s]] النص ياخد ١٠ خانات ومحاذي شمال (الشرطة)، وده بيعمل أعمدة متساوية. و [[%03d]] بيملا بأصفار. ولو اديته قيم أكتر من الأماكن بيكرر القالب، و [[-v NUM]] بيحط الناتج في متغير بدل ما يطبعه.

ليه مش [[echo -e]]؟ لأن سلوك echo مع [[-e]] و [[\n]] بيختلف: [[sh]] على أوبونتو بيطبع [[-e]] نفسها كلام، و zsh على الماك بيفهم [[\n]] من غيرها. printf بيطلع نفس الناتج في كل شيل، عشان كده هو اللي تستخدمه في السكربتات.`,
          example: R`printf 'Hello %s\n' "Ali"
printf '%-10s %5s\n' "Name" "Size"
printf '%-10s %5d\n' "app.log" 120
printf '%.2f\n' 3.14159
printf '%s\n' a b c
printf -v NUM '%03d' 7
echo "img-$NUM.jpg"`,
          try: R`اطبع جدول من عمودين لـ ٣ ملفات وأحجامها بـ printf. وبعدين جرّب [[MSG="Disk 85% full"]] واطبعها مرة بـ [[printf "$MSG\n"]] ومرة بـ [[printf '%s\n' "$MSG"]].`,
          practice: [
            { lvl: 'سريع', t: R`[[printf '%-10s|%5s|\n' ab 12]]`, done: R`بيطبع [[ab]] وبعدها ٨ مسافات و [[|]]، وبعدين ٣ مسافات و [[12|]]: [[%-10s]] عشر خانات والكلام على الشمال، و [[%5s]] خمس خانات والكلام على اليمين.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، والسطر التاني نفس الناتج والمسافات بقت نقط عشان تتعد)
$ printf '%-10s|%5s|\n' ab 12
ab        |   12|
$ printf '%-10s|%5s|\n' ab 12 | tr ' ' '.'
ab........|...12|
~~~

**ليه كده:** الرقم بعد [[%]] عرض الخانة. [[%-10s]]: عشر خانات، و [[-]] معناها «الكلام على الشمال وكمّل بمسافات»، فـ [[ab]] + ٨ نقط. [[%5s]] من غير [[-]]: الكلام على اليمين، فـ ٣ نقط وبعدين [[12]]. الـ [[|]] جزء من القالب بيتطبع زي ما هو.

**الغلطة الشائعة:** تنسى [[\n]] في آخر القالب: [[printf]] مش زي [[echo]]، مبيزودش سطر جديد لوحده، فالـ prompt بتاعك يلزق في آخر الناتج، والأمر اللي بعده يتكتب جنبه.

~~~text اتشغّل فعلًا (ترمنال bash: السطر اللي بعده اتكتب جنب hi)
$ printf '%s' hi
hi$ echo next
next
~~~` },
            { lvl: 'تطبيق', t: R`اطبع جدول أسامي وأحجام في أمر واحد من غير لوب: [[printf '%-12s %6s\n' $(stat -c '%n %s' *.log)]] (درسين «file / stat» و «$( )»).`, done: R`كل ملف في سطر، الأسامي على الشمال والأحجام على اليمين في عمود واحد. [[printf]] بيعيد القالب لوحده لحد ما الـ arguments تخلص، فاتنين لكل سطر.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، فولدر فيه ٣ ملفات log بأحجام مختلفة)
$ printf '%-12s %6s\n' $(stat -c '%n %s' *.log)
access.log    73000
app.log         120
error.log      4096
$ stat -c '%n %s' *.log
access.log 73000
app.log 120
error.log 4096
~~~

**ليه كده:** [[stat -c '%n %s']] بيطبع الاسم والحجم لكل ملف (تحت). [[$(...)]] من غير تنصيص بيتقسم كلمات، فـ [[printf]] استلم ٦ arguments. القالب فيه خانتين، فـ [[printf]] بياخد اتنين اتنين ويعيد القالب لحد ما تخلص، فطلع ٣ سطور. [[%6s]] بيخلّي الأرقام على اليمين، فالآحاد تحت الآحاد.

**الغلطة الشائعة:** ملف اسمه فيه مسافة ([[my app.log]]) بيبوظ الجدول كله: التقسيم على المسافات بيخلّي [[my]] اسم و [[app.log]] حجم والباقي يتزحلق. هنا جايز لأن الأسامي من غير مسافات، وللأسامي العامة استخدم لوب [[while read]] (وحدة «اللوب والفانكشنز»).

~~~text اتشغّل فعلًا (نفس الفولدر وزودنا ملف اسمه my app.log)
$ printf '%-12s %6s\n' $(stat -c '%n %s' *.log)
access.log    73000
app.log         120
error.log      4096
my           app.log
50                 
~~~` },
            { lvl: 'تحدي', t: R`اعمل أسامي صور بأرقام بأصفار: [[printf 'img-%03d.jpg\n' 1 2 10 | xargs touch]] وبعدين [[ls]]. وجرّب [[printf '%d\n' abc; echo $?]].`, done: R`[[ls]] بيطبع [[img-001.jpg img-002.jpg img-010.jpg]] بالترتيب الصح (من غير الأصفار كانت [[img-10]] هتيجي قبل [[img-2]]). والتانية بتطبع [[printf: abc: invalid number]] و [[0]] والكود 1.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04: فولدر فاضي، والسطر الأخير في ترمنال bash)
$ printf 'img-%03d.jpg\n' 1 2 10 | xargs touch
$ ls
img-001.jpg
img-002.jpg
img-010.jpg
$ touch img-1.jpg img-2.jpg img-10.jpg; ls img-?.jpg img-??.jpg | sort
img-1.jpg
img-10.jpg
img-2.jpg
$ printf '%d\n' abc; echo $?
bash: printf: abc: invalid number
0
1
~~~

**ليه كده:** [[%03d]] رقم صحيح في ٣ خانات والفاضي أصفار، فـ 1 بقت [[001]]. و [[xargs touch]] أخد الأسامي التلاتة وعمل الملفات. [[ls]] بيرتّب حرف حرف، فـ [[img-001]] و [[img-002]] و [[img-010]] مترتّبين صح. من غير أصفار [[img-10]] جت قبل [[img-2]] لأن [[1]] أصغر من [[2]] في الخانة اللي بتفرق. و [[printf '%d' abc]] طبع [[0]] مكان الرقم ورسالة [[invalid number]]، والكود 1: يعني الغلطة بتتطبع بس الناتج مش بيقف، فلازم تبص على الكود.

**الغلطة الشائعة:** تستخدم [[ls -v]] أو [[sort -V]] كحل دايم للترتيب: بيرتّبهم صح عندك، بس [[ls]] العادي ومعاه برامج تانية كتير بيرتّبوا حرف حرف ويرجّعوا [[img-10]] قبل [[img-2]]. الأصفار بتحل المشكلة في كل مكان.

~~~text اتشغّل فعلًا (نفس الفولدر)
$ ls -v img-?.jpg img-??.jpg
img-1.jpg
img-2.jpg
img-10.jpg
~~~` },
          ],
          flag: "script",
          mac: ["both", "[[printf]] بيطلع نفس الناتج على الماك ولينكس، وده بالظبط سبب استخدامه في السكربتات."],
          deep: {
            why: R`echo كفاية لرسالة بسيطة. بس أول ما تحتاج جدول أعمدته محاذية، أو رقم بعدد كسور محدد، أو رقم بأصفار في الأول لاسم ملف ([[img-007.jpg]])، أو سكربت يطلع نفس الناتج على كل جهاز، echo بيتعبك.`,
            how: R`القالب نص فيه أماكن بتبدأ بـ [[%]]، و printf بياخد القيم اللي بعد القالب ويحط كل واحدة في مكانها بالترتيب.

[[%s]] أي نص. [[%d]] رقم صحيح، ولو اديته كلمة هيطلع error [[invalid number]]. [[%f]] رقم بكسر، و [[%.2f]] بيقرّبه لرقمين بعد العلامة. و [[%%]] علامة % نفسها.

العرض: [[%5d]] الرقم ياخد ٥ خانات على الأقل ويتحاذى يمين، و [[%-10s]] النص ياخد ١٠ خانات ويتحاذى شمال. و [[%03d]] بيملا الخانات الفاضية بأصفار، فـ 7 تبقى 007.

والقالب بيتكرر لو القيم أكتر من الأماكن: [[printf '%s\n' a b c]] بيطبع كل واحدة في سطر، وده أسهل طريقة تطبع array كل عنصر في سطر: [[printf '%s\n' "$__{ARR[@]}"]].

حط القالب بين single quotes عشان الشيل ميلمسش [[\n]] ولا [[%]]، والقيم بين double quotes كالعادة.`,
            when: "رسايل السكربتات (خصوصًا الملوّنة، زي درس «log() والألوان»)، وجداول وتقارير في الترمنال، وأسامي ملفات مترقّمة، وأي مكان كنت هتكتب فيه [[echo -e]].",
            mistakes: R`تحط المتغير جوه القالب نفسه: [[printf "$MSG\n"]]. لو الرسالة فيها [[%]] (زي «Disk 85% full») printf هيعتبرها مكان فاضي ويبوّظ الناتج؛ الصح [[printf '%s\n' "$MSG"]]. ونسيان [[\n]] فالناتج يلزق في الـ prompt. وإنك تدّي [[%d]] رقم بكسر أو كلمة.`
          },
          teach: R`## الفكرة

[[printf]] (print formatted) بياخد قالب (format) فيه أماكن فاضية بتبدأ بـ [[%]]، وبعده القيم اللي هتملاها بالترتيب. كل اللي تحت اتجرب في container أوبونتو 24.04 (الـ printf اللي جوه bash 5.2).

---

## ١. [[printf 'Hello %s\n' "Ali"]]

- [['Hello %s\n']] القالب، بين single quotes عشان الشيل ميلمسش [[%]] ولا [[\]].
- [[%s]] (string) مكان لنص.
- [[\n]] سطر جديد. printf مش بينزل سطر لوحده: [[printf 'x']] لزقت اللي بعدها جنبها (تاني أمر تحت).
- [["Ali"]] القيمة اللي تروح مكان [[%s]].

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ printf 'Hello %s\n' "Ali"
Hello Ali
$ printf 'x'; printf 'y\n'
xy
~~~

---

## ٢ و ٣. جدول: [[%-10s %5s]] و [[%-10s %5d]]

الرقم بين [[%]] والحرف هو **عرض الخانة**:

| الكتابة | المعنى |
|---|---|
| [[%5s]] | نص في ٥ خانات، محاذي يمين (المسافات قبله) |
| [[%-10s]] | نص في ١٠ خانات، و [[-]] تخليه محاذي شمال (المسافات بعده) |
| [[%5d]] | [[d]] (decimal) رقم صحيح في ٥ خانات |

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ { printf '%-10s %5s\n' "Name" "Size"; printf '%-10s %5d\n' "app.log" 120; } | cat -A
Name        Size$
app.log      120$
~~~

[[Name]] ٤ حروف + ٦ مسافات = ١٠، وبعدها مسافة القالب، وبعدها [[Size]] قدامه مسافة واحدة تكمّل ٥. ونفس العرض في السطر التاني، فالأعمدة جت تحت بعض.

مقارنة سريعة للرقم ٤٢ بتلات أشكال ([[%5d|%-5d|%05d]]):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ printf '%5d|%-5d|%05d\n' 42 42 42
   42|42   |00042
~~~

و [[%d]] مع حاجة مش رقم صحيح:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ bash -c "printf '%d\n' abc"; echo "exit=$?"
bash: line 1: printf: abc: invalid number
0
exit=1
$ bash -c "printf '%d\n' 3.5"; echo "exit=$?"
bash: line 1: printf: 3.5: invalid number
3
exit=1
~~~

والاتنين رجّعوا exit code 1.

---

## ٤. [[printf '%.2f\n' 3.14159]]

[[f]] (floating point) رقم بكسر، و [[.2]] رقمين بعد العلامة، وبيقرّب:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ printf '%.2f\n' 3.14159
3.14
~~~

---

## ٥. [[printf '%s\n' a b c]]

القالب فيه مكان واحد والقيم تلاتة، فـ printf بيعيد القالب لحد ما القيم تخلص:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ printf '%s\n' a b c
a
b
c
~~~

---

## ٦ و ٧. [[printf -v NUM '%03d' 7]]

- [[-v NUM]] (variable): متطبعش، حط الناتج في متغير اسمه NUM.
- [[%03d]]: رقم في ٣ خانات، والـ [[0]] تملا الفاضي أصفار بدل مسافات.

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ printf -v NUM '%03d' 7
$ echo "img-$NUM.jpg"
img-007.jpg
~~~

---

## الفخ: متغير جوه القالب

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ MSG="Disk 85% full"
$ printf "$MSG\n"
Disk 85 0.000000ull
$ printf '%s\n' "$MSG"
Disk 85% full
$ printf '100%%\n'
100%
~~~

في الأولى الرسالة بقت جزء من القالب، فـ printf قرا [[% f]] (من [[% full]]) كمكان لرقم بكسر، وحط صفر وأكل الـ f. في التانية الرسالة قيمة، فاتطبعت زي ما هي. ولو عايز [[%]] حرفية في القالب نفسه اكتبها [[%%]]: [[printf '100%%\n']] بتطبع [[100%]] (آخر سطر).

---

## وليه مش [[echo -e]]؟

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ bash -c 'echo -e "a\nb"'
a
b
$ sh -c 'echo -e "a\nb"'
-e a
b
$ ls -l /bin/sh
lrwxrwxrwx 1 root root 4 Mar 31  2024 /bin/sh -> dash
~~~

الـ [[sh]] على أوبونتو (dash) طبع [[-e]] نفسها كلام. printf بيطلع نفس الناتج في الاتنين، وعلى الماك كمان.

---

## الخلاصة

| المكان | معناه |
|---|---|
| [[%s]] | مكان نص (string) أي كلام |
| [[%d]] | مكان رقم صحيح من غير كسر |
| [[%.2f]] | رقم بكسر، رقمين بعد العلامة |
| [[%5d]] / [[%-10s]] | عرض الخانة، يمين / شمال |
| [[%03d]] | أصفار في الأول |
| [[%%]] | علامة % نفسها |
| [[\n]] و [[\t]] | سطر جديد و Tab |`,
          lines: [
            R`القالب بين single quotes، و [[%s]] مكان نص بيتملي بأول argument بعده ([[Ali]]). و [[\n]] سطر جديد؛ [[printf]] مش بيحطه لوحده زي [[echo]]، فمن غيره الـ prompt بتاع الترمنال هيلزق في آخر الكلام.`,
            R`عنوان جدول: [[%-10s]] نص في خانة عرضها ١٠ حروف ومحاذي شمال (الشرطة هي اللي بتخليه شمال)، والباقي مسافات. و [[%5s]] خانة ٥ حروف محاذي يمين، فـ [[Size]] بتطلع وقبلها مسافة.`,
            R`سطر في الجدول بنفس العروض بالظبط، فالأعمدة تيجي تحت بعض مهما كان طول الاسم. [[%d]] مكان رقم صحيح، ولو اديته كلام زي [[abc]] هيطلع error إنه مش رقم.`,
            R`[[f]] رقم بكسر، و [[.2]] رقمين بس بعد العلامة مع تقريب، فـ [[3.14159]] بتطلع [[3.14]]. مفيد للنسب والأحجام بدل رقم طويل.`,
            R`لو القيم أكتر من الأماكن في القالب، [[printf]] بيكرر القالب لحد ما القيم تخلص، فكل قيمة بتطلع في سطر. حيلة مشهورة عشان تطبع لستة أو عناصر array سطر سطر.`,
            R`[[-v NUM]] بيحط الناتج في المتغير [[NUM]] بدل ما يطبعه. و [[%03d]] رقم في ٣ خانات والخانات الفاضية أصفار، فـ 7 بتبقى [[007]]. ولو الرقم أطول من ٣ مش بيتقص.`,
            R`بيستخدم المتغير في اسم ملف: [[img-007.jpg]]. الأصفار بتخلي الملفات تترتب صح في [[ls]] ([[img-007]] قبل [[img-010]])؛ من غيرها [[img-10]] هتيجي قبل [[img-7]] لأن الترتيب بالحروف.`
          ],
          sol: R`مثال للجدول: [[printf '%-12s %6s\n' "File" "Size" "app.log" "120K" "db.sql" "4.2M" "notes.txt" "3K"]] بيطبع ٤ سطور، والأحجام محاذية يمين في عمود واحد، لأن القالب اتكرر لكل اتنين قيم.

و [[printf "$MSG\n"]] مع [[Disk 85% full]] بيطبع حاجة زي [[Disk 85 0.000000ull]]: printf قرا [[% f]] (من [[% full]]) كمكان لرقم بكسر، فحط صفر وأكل حرف f. أما [[printf '%s\n' "$MSG"]] بيطبع الرسالة زي ما هي، لأنها بقت قيمة مش جزء من القالب. القاعدة: القالب ثابت بين single quotes، وأي كلام متغير يبقى قيمة.`,
          ref: [
            { t: R`printf(1) (GNU coreutils، نفس فكرة الـ builtin)`, url: "https://man7.org/linux/man-pages/man1/printf.1.html" },
            { t: R`POSIX: printf`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/printf.html" },
            { t: R`bash(1): printf builtin و -v`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
          ],
          pre: [
            "bash/VAR=value",
            "bash/file / stat",
            "bash/xargs",
          ],
        },
        {
          cmd: "read",
          title: "خد مدخلات من اليوزر",
          desc: R`[[read]] بيوقّف السكربت ويستنى اليوزر يكتب حاجة ويدوس Enter، وبعدين يحفظ اللي اتكتب في متغير: [[read NAME]] وبعدها [[$NAME]] فيها الإجابة.

[[-p]] بيطبع رسالة (prompt) في نفس السطر قبل ما يستنى. [[-s]] (silent) بيخفي اللي بيتكتب، للباسوردات، وبعدها محتاج [[echo]] فاضي ينزّل سطر لأن Enter مش بيظهر. و [[-r]] بيخلي أي backslash يتقري زي ما هو، وحطها دايمًا. والدولار وبعده [[#]] قبل اسم المتغير بيجيب طول القيمة (عدد حروفها)، فالمثال بيطبع طول الباسورد من غير ما يطبعه.

[[read]] للسكربتات اللي انت بتشغّلها بإيدك بس. في cron أو CI مفيش حد يرد، فخد القيم كـ arguments (الدرس اللي بعده). ولسؤال «متأكد؟ y/N» أو قايمة اختيارات شوف درس [[select و confirm]].`,
          example: R`#!/usr/bin/env bash
read -r -p "Project name: " NAME
read -r -s -p "Password: " PASS
echo
echo "Creating $NAME (password length: $__{#PASS})"`,
          try: "اعمل سكربت بيسأل عن اسم فولدر ويعمله.",
          practice: [
            { lvl: 'سريع', t: R`[[read -r -p "Name: " N; echo "Hi $N"]]، واكتب اسمك.`, done: R`السؤال بيظهر على نفس السطر، وبعد Enter بيطبع [[Hi]] واسمك.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04: ترمنال bash واليوزر كتب Ali وداس Enter، وبعده نفس السطر والإدخال من pipe)
--- في ترمنال (اليوزر كتب Ali وداس Enter)
$ read -r -p "Name: " N; echo "Hi $N"
Name: Ali
Hi Ali
--- نفس السطر والإدخال جاي من pipe مش من ترمنال
$ echo Ali | bash -c 'read -r -p "Name: " N; echo "Hi $N"'
Hi Ali
~~~

**ليه كده:** [[-p]] بيطبع السؤال من غير سطر جديد، فالإجابة بتتكتب جنبه. [[-r]] بيخلّي [[\]] حرف عادي لو اليوزر كتبه. وبعد Enter السطر بيتحط في [[N]]. لاحظ الجزء التاني: لما الإدخال جاي من pipe مش من ترمنال، [[read -p]] مبيطبعش السؤال خالص (من [[help read]]: السؤال بيظهر «لو الإدخال جاي من ترمنال» بس). عشان كده السكربتات اللي بتجربها بـ [[echo x |]] بتطلع من غير الأسئلة.

**الغلطة الشائعة:** [[read N]] من غير [[-r]]: لو حد كتب مسار ويندوز [[C:\new]]، الـ [[\n]] هتتاكل وتبقى [[C:new]]. حط [[-r]] دايمًا.

~~~text اتشغّل فعلًا (الـ help، وبعده ترمنال bash: اليوزر كتب C:\new مرتين)
$ help read | grep -A1 -- '-p prompt'
read: read [-ers] [-a array] [-d delim] [-i text] [-n nchars] [-N nchars] [-p prompt] [-t timeout] [-u fd] [name ...]
    Read a line from the standard input and split it into fields.
--
      -p prompt	output the string PROMPT without a trailing newline before
    		attempting to read
$ read N
C:\new
$ echo "$N"
C:new
$ read -r N
C:\new
$ echo "$N"
C:\new
~~~` },
            { lvl: 'تطبيق', t: R`[[read -r A B <<< "ali 30 cairo"; echo "A=$A B=$B"]]. وبعدين [[echo hi | read V; echo "[$V]"]].`, done: R`الأولى بتطبع [[A=ali B=30 cairo]]: آخر متغير بياخد الباقي كله. والتانية بتطبع قوسين فاضيين، لأن [[read]] اللي بعد [[|]] اشتغل في subshell والمتغير مات معاه.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ read -r A B <<< "ali 30 cairo"; echo "A=$A B=$B"
A=ali B=30 cairo
$ echo hi | read V; echo "[$V]"
[]
~~~

**ليه كده:** [[read]] بيقسم السطر على المسافات ويوزّع الكلمات على المتغيرات بالترتيب، والمتغير الأخير بياخد كل اللي فاضل ([[30 cairo]]). وفي التاني كل جزء من pipe بيشتغل في subshell (نسخة من الشيل)، فـ [[read]] حط [[hi]] في [[V]] بتاع النسخة دي، والنسخة ماتت أول ما الـ pipe خلص. الشيل الأصلي عمره ما شاف [[V]].

**الغلطة الشائعة:** [[cat file | while read line; do COUNT=$((COUNT+1)); done; echo $COUNT]] بيطبع 0 للسبب نفسه. الحل [[while read ...; done < file]] (التحويل بدل الـ pipe) أو [[read V <<< "$(cmd)"]].

~~~text اتشغّل فعلًا (ملف فيه ٣ سطور)
$ COUNT=0; cat three.txt | while read -r line; do COUNT=$((COUNT+1)); done; echo "pipe: $COUNT"
pipe: 0
$ COUNT=0; while read -r line; do COUNT=$((COUNT+1)); done < three.txt; echo "redirect: $COUNT"
redirect: 3
~~~` },
            { lvl: 'تحدي', t: R`سكربت [[confirm.sh]] بيسأل [[Delete? [y/N] ]] بـ [[read -r -p]]، ويطبع [[yes]] لو الإجابة [[y]] بس وإلا [[cancelled]] (بـ [[ [ "$ANS" = y ] && ... || ...]] من درس «&& و || و ;»). جرّبه من غير ما تكتب بإيدك: [[echo y | bash confirm.sh]] و [[echo n | bash confirm.sh]] و [[bash confirm.sh < /dev/null]].`, done: R`التلاتة بالترتيب: [[yes]] و [[cancelled]] و [[cancelled]]. يعني أي حاجة غير [[y]] صريحة، حتى مفيش إدخال خالص، بتلغي، وده الصح لأي سؤال قبل حاجة خطيرة.`, sol: R`~~~bash confirm.sh
#!/usr/bin/env bash
read -r -p "Delete? [y/N] " ANS
[ "$ANS" = y ] && echo yes || echo cancelled
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، وزوّدت تجربة بـ Y كبيرة)
$ cat confirm.sh
#!/usr/bin/env bash
read -r -p "Delete? [y/N] " ANS
[ "$ANS" = y ] && echo yes || echo cancelled
$ echo y | bash confirm.sh
yes
$ echo n | bash confirm.sh
cancelled
$ bash confirm.sh < /dev/null
cancelled
$ echo Y | bash confirm.sh
cancelled
~~~

**ليه كده:** [[ [ "$ANS" = y ] ]] بينجح لما الإجابة [[y]] بالظبط بس، فـ [[&&]] يطبع [[yes]]. أي حاجة تانية الاختبار بيفشل و [[||]] يطبع [[cancelled]]. ومع [[/dev/null]] مفيش إدخال: [[read]] بيفشل و [[ANS]] بيفضل فاضي، فـ cancelled. وده معنى [[ [y/N] ]]: الحرف الكبير هو اللي بيحصل لو مكتبتش حاجة. لاحظ إن [[Y]] الكبيرة اترفضت كمان: لو عايز تقبلها استخدم [[case $ANS in y|Y) ...]] (وحدة «الشروط»).

**الغلطة الشائعة:** [[ [ $ANS = y ] ]] من غير تنصيص: لو الإجابة فاضية يبقى [[ [ = y ] ]] و [[ [ ]] يشتكي [[unary operator expected]]. و [[a && b || c]] مش if/else حقيقي: لو [[b]] نفسها فشلت [[c]] هتشتغل كمان، وده مقبول هنا لأن [[echo]] مبيفشلش.

~~~text اتشغّل فعلًا (نفس السكربت من غير تنصيص)
$ echo "" | bash confirm2.sh
confirm2.sh: line 3: [: =: unary operator expected
cancelled
~~~` },
          ],
          flag: "script",
          deep: {
            why: "عايز السكربت يسأل اللي بيشغّله: اسم المشروع إيه؟ متأكد إنك عايز تمسح؟ ويستنى الإجابة.",
            how: R`[[read NAME]] بيوقّف السكربت ويستنى اليوزر يكتب ويدوس Enter، وبعدين يحفظ اللي اتكتب في المتغير [[NAME]].

و [[-p]] بتطبع رسالة قبل ما يستنى، في نفس السطر. و [[-s]] (من silent) بتخفي اللي بيتكتب، للباسوردات. وبعدها محتاج [[echo]] فاضي، لأن Enter اليوزر مش بيطبع سطر جديد مع [[-s]]، فالسطر اللي بعده هيلزق.

و [[-r]] بتخلي أي backslash يتقري زي ما هو، ومن غيرها bash ممكن يفهمه غلط. shellcheck هيطلب منك تحطها دايمًا.

والدولار وبعده علامة [[#]] قبل اسم المتغير بيجيب «طول» القيمة (عدد حروفها)، عشان كده المثال بيطبع طول الباسورد من غير ما يطبعه.`,
            when: "تأكيد قبل عملية خطيرة: «هتمسح كل حاجة، اكتب yes». سكربتات بتجهّز مشروع وتسأل على الاسم.",
            mistakes: "استخدام [[read]] في سكربت هيشتغل من cron أو CI، مفيش حد هناك يرد، فالسكربت هيعلّق أو ياخد قيمة فاضية. السكربتات الأوتوماتيك تاخد القيم كـ arguments."
          },
          teach: R`## الفكرة

[[read]] بيوقف السكربت لحد ما اليوزر يكتب سطر ويدوس Enter، وبيحط اللي اتكتب في متغير. المثال بيسأل سؤالين، التاني مخفي. اتجرب في container أوبونتو 24.04، والإجابات اتكتبت جوه terminal حقيقي (عملناه بأمر [[script]] اللي بيفتح terminal وهمي) عشان الـ prompt يظهر.

---

## ١. [[read -r -p "Project name: " NAME]]

| الحتة | معناها |
|---|---|
| [[read]] | استنى سطر من الكيبورد |
| [[-r]] (raw) | أي backslash يفضل زي ما هو |
| [[-p "..."]] (prompt) | اطبع الرسالة دي في نفس السطر قبل ما تستنى |
| [[NAME]] | المتغير اللي الإجابة هتتحط فيه (من غير [[$]] هنا، لأنك بتكتب فيه مش بتقرا منه) |

ليه [[-r]]؟ جربنا سطر فيه [[a\b]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ printf 'a\\b\n' | { read X; echo "read X      ->  $X"; }
read X      ->  ab
$ printf 'a\\b\n' | { read -r X; echo "read -r X   ->  $X"; }
read -r X   ->  a\b
$ printf '  lead  \n' | { read -r X; echo "[$X]"; }
[lead]
~~~

من غيرها bash اعتبر [[\]] علامة هروب وشالها. وكمان [[read]] بيشيل المسافات اللي في أول وآخر السطر: سطر فيه مسافتين قبل كلمة lead ومسافتين بعدها اتقري [[lead]] بس.

---

## ٢. [[read -r -s -p "Password: " PASS]]

[[-s]] (silent): الحروف مبتظهرش وانت بتكتب، ولا حتى نجوم.

---

## ٣. [[echo]] لوحده

مع [[-s]] الـ Enter بتاعك مش بيتطبع، فالسطر الجاي هيلزق في «Password:». [[echo]] من غير حاجة بيطبع سطر فاضي بس.

---

## ٤. [[echo "Creating $NAME (password length: $__{#PASS})"]]

[[$__{#PASS}]]: الـ [[#]] قبل اسم المتغير جوه الأقواس = عدد حروف القيمة (درس [[$__{#VAR} و $__{VAR:0:3}]]). فبتطبع الطول من غير الباسورد نفسه. لما كتبنا [[shop]] و [[hunter22]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ ask.sh هو المثال، و script -qec عامل terminal، والإدخال متبعت سطر سطر)
$ { sleep 0.5; printf 'shop\n'; sleep 0.5; printf 'hunter22\n'; sleep 1; } | script -qec 'bash ask.sh' /dev/null | tr -d '\r'
Project name: shop
Password: 
Creating shop (password length: 8)
~~~

الباسورد ماظهرش، و [[hunter22]] ٨ حروف.

---

## من غير حد يرد

- لما بعتنا الإجابات بـ pipe بدل الكيبورد ([[printf 'shop\nhunter22\n' | bash ask.sh]])، السكربت قراها عادي بس الـ prompts **ماظهرتش**: bash بيطبع رسالة [[-p]] بس لو المدخلات جاية من terminal.
- ولما شغّلناه بـ [[< /dev/null]] (مدخلات فاضية، زي cron)، مااستناش ومااشتكاش: طبع [[Creating  (password length: 0)]] و exit code 0. عشان كده [[read]] مكانه السكربتات اللي بتشغّلها بإيدك.

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ السطر الفاضي هو الـ echo اللي بعد الباسورد)
$ printf 'shop\nhunter22\n' | bash ask.sh

Creating shop (password length: 8)
$ bash ask.sh < /dev/null; echo "exit=$?"

Creating  (password length: 0)
exit=0
~~~

---

## الحل: [[solCode]] سطر سطر

- [[read -r -p "Folder name: " DIR]]: نفس السؤال.
- [[-z "$DIR"]] جوه الأقواس المزدوجة بتاعة if: [[-z]] (zero length) صح لو النص فاضي.
- [[echo "No name given" >&2]]: [[>&2]] ابعت الرسالة لـ stderr (مكان الأخطاء) مش stdout.
- [[exit 1]] وقّف السكربت برقم فشل.
- [[mkdir -p -- "$DIR"]]: [[--]] معناها «مفيش options بعد كده»، فلو حد كتب اسم يبدأ بـ [[-]] ميتفهمش option. والتنصيص بيخلي [[my project]] فولدر واحد.

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ mkdir-ask.sh هو الحل، و script -qec عامل terminal، والإدخال متبعت سطر سطر)
$ { sleep 0.5; printf 'my project\n'; sleep 1; } | script -qec 'bash mkdir-ask.sh' /dev/null | tr -d '\r'
Folder name: my project
Created my project
$ ls
ask.sh
mkdir-ask.sh
my project
$ { sleep 0.5; printf '\n'; sleep 1; } | script -qec 'bash mkdir-ask.sh; echo "exit=$?"' /dev/null | tr -d '\r'
Folder name: 
No name given
exit=1
~~~

---

## الخلاصة

| الكتابة | ليه |
|---|---|
| [[read -r VAR]] | اقرا سطر، و [[-r]] دايمًا |
| [[-p "سؤال: "]] | الرسالة (بتظهر في terminal بس) |
| [[-s]] + [[echo]] بعدها | للباسورد: اخفي الكتابة وانزل سطر بعدها |
| [[-z "$VAR"]] | اتأكد إن الإجابة مش فاضية |`,
          lines: [
            R`[[-p]] بيطبع الرسالة ويستنى اليوزر يكتب ويدوس Enter، واللي اتكتب بيتحط في [[NAME]]. و [[-r]] بيخلي الـ backslash ([[\]]) يفضل زي ما هو بدل ما [[read]] يشيله؛ اكتبه دايمًا.`,
            R`نفس السؤال للباسورد، بس [[-s]] (silent) بيخلي الحروف متظهرش على الشاشة وهي بتتكتب، فمحدش واقف وراك يشوفها، والقيمة بتتحط في [[PASS]].`,
            R`[[echo]] من غير كلام بيطبع سطر جديد بس. لازم هنا لأن مع [[-s]] الـ Enter اللي اليوزر داسه مبيظهرش، فأي حاجة هتتطبع بعدها كانت هتلزق في سطر [[Password:]].`,
            R`بيطبع رسالة فيها الاسم، و [[$__{#PASS}]] عدد حروف الباسورد. كده تتأكد إن اليوزر كتب حاجة فعلًا من غير ما تطبع الباسورد نفسه على الشاشة أو في اللوج.`
          ],
          sol: R`لما تشغّله هيكتب [[Folder name: ]] ويستنى. اكتب [[my project]] و Enter، هيطبع [[Created my project]]، و [[ls]] هيوريك فولدر واحد اسمه [[my project]]. علامات التنصيص حوالين [[$DIR]] هي اللي خلته فولدر واحد؛ من غيرها [[mkdir -p $DIR]] هيعمل فولدرين [[my]] و [[project]].

ولو دوست Enter من غير ما تكتب حاجة، mkdir هيقولك [[mkdir: cannot create directory ‘’: No such file or directory]]. الأنضف إنك تتأكد إن الاسم مش فاضي قبلها، زي الكود تحت.`,
          solCode: R`#!/usr/bin/env bash
read -r -p "Folder name: " DIR
if [[ -z "$DIR" ]]; then
  echo "No name given" >&2
  exit 1
fi
mkdir -p -- "$DIR" && echo "Created $DIR"`,
          ref: [
            { t: R`bash(1): read builtin (-r و -p و -s)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: read`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/read.html" },
          ],
          pre: [
            "bash/VAR=value",
            "bash/&& و || و ;",
          ],
        },
        {
          cmd: "$1 و $# و $@",
          title: "الـ arguments",
          desc: R`أي كلمات بتكتبها بعد اسم السكربت اسمها arguments، و bash بيحطها في متغيرات مترقمة: [[$1]] أول واحدة، و [[$2]] التانية، وهكذا. و [[$0]] اسم السكربت نفسه، و [[$#]] عددهم، و [["$@"]] كلهم، وبعلامات التنصيص كل واحد بيفضل لوحده حتى لو فيه مسافة.

ده أحسن من [[read]] في الأتمتة: [[./deploy.sh staging]] بدل ما السكربت يسأل. والقيم الافتراضية: [[$__{1:-main}]] يعني «لو مفيش argument أول خد main»، و [[$__{1:?رسالة}]] يوقف السكربت ويطبع الرسالة لو ناقص (درس [[$__{VAR:-default}]] بيشرحهم بالتفصيل).

اكتب [["$@"]] دايمًا بعلامات التنصيص، وإلا أي argument فيه مسافة هيتقسم. ولما السكربت يبقى ليه options زي [[-v]] و [[--dry-run]]، شوف درس [[getopts]].`,
          example: R`#!/usr/bin/env bash
echo "Script: $0"
echo "First: $1"
echo "Count: $#"

for arg in "$@"; do
  echo "- $arg"
done

BRANCH="$__{1:-main}"
echo "Branch: $BRANCH"`,
          try: R`شغّله بـ [[./args.sh dev "my app" 3]] ولاحظ إن "my app" اتحسبت واحدة.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** شغّل [[args.sh]] بتاع الدرس بـ [[bash args.sh a "b c"]].`, done: R`[[Count: 2]]، والـ [[for]] بيطبع سطرين: [[- a]] و [[- b c]].`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، args.sh بتاع الدرس)
$ bash args.sh a "b c"
Script: args.sh
First: a
Count: 2
- a
- b c
Branch: a
~~~

**ليه كده:** الـ shell قسم السطر لـ ٣ كلمات: [[args.sh]] و [[a]] و [[b c]] (التنصيص خلّى المسافة جوه الكلمة). [[$0]] اسم السكربت زي ما كتبته، و [[$1]] أول argument، و [[$#]] عددهم (٢، مش بيعد [[$0]]). و [["$@"]] في الـ [[for]] بيدّي كل argument زي ما وصل، فـ [[b c]] سطر واحد. و [[Branch: a]] لأن [[$__{1:-main}]] بياخد [[main]] بس لو [[$1]] فاضي.

**الغلطة الشائعة:** تتوقع [[Count: 3]] لأنك شايف ٣ حروف. العدد عدد الـ arguments بعد ما الشيل يقسم ويشيل التنصيص، مش عدد الكلمات اللي شايفها.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** في نفس السكربت زوّد لوبين: واحد على [[$@]] من غير تنصيص وواحد على [["$*"]]، وشغّله بـ [[bash args.sh dev "my app" 3]].`, done: R`[["$@"]] بيطبع ٣ سطور ([[my app]] واحدة)، و [[$@]] من غير تنصيص بيطبع ٤ ([[my]] و [[app]] لوحدهم)، و [["$*"]] بيطبع سطر واحد فيه [[dev my app 3]].`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04: اللوبين الجداد في آخر args.sh، وبعدين التشغيل)
$ tail -9 args.sh

echo '--- $@ بدون تنصيص'
for arg in $@; do
  echo "- $arg"
done
echo '--- "$*"'
for arg in "$*"; do
  echo "- $arg"
done
$ bash args.sh dev "my app" 3
Script: args.sh
First: dev
Count: 3
- dev
- my app
- 3
Branch: dev
--- $@ بدون تنصيص
- dev
- my
- app
- 3
--- "$*"
- dev my app 3
~~~

**ليه كده:** [["$@"]] = كل argument كلمة لوحده زي ما وصل (٣). [[$@]] من غير تنصيص = الـ arguments بتتقسم تاني على المسافات، فـ [[my app]] بقت كلمتين (٤). [["$*"]] = كل الـ arguments ملزوقين في نص واحد بمسافة بينهم (١). في ٩٩٪ من السكربتات عايز [["$@"]].

**الغلطة الشائعة:** تمرر الـ arguments لبرنامج تاني بـ [[node app.js $@]]: أي اسم فيه مسافة بيوصل مقسوم. الصح [[node app.js "$@"]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[cpy.sh]] فيه [[cp $1 $2]]. شغّله بـ [[bash cpy.sh "my file.txt" new.txt]] والملف موجود. صلّحه.`, done: R`طلع [[cp: target 'new.txt': No such file or directory]] والكود 1 (على أوبونتو 24.04): [[$1]] من غير تنصيص بقى كلمتين، فـ cp شاف ٣ arguments وافتكر [[new.txt]] فولدر. بعد [[cp -- "$1" "$2"]] الكود 0 و [[new.txt]] اتعمل.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali: قبل وبعد التصليح)
$ cat cpy.sh; ls
#!/usr/bin/env bash
cp $1 $2
access.log
app.log
args.sh
confirm.sh
cpy.sh
error.log
logs.sh
my file.txt
p2
ro.sh
u.sh
$ bash cpy.sh "my file.txt" new.txt; echo "exit=$?"
cp: target 'new.txt': No such file or directory
exit=1
$ cat cpy.sh
#!/usr/bin/env bash
cp -- "$1" "$2"
$ bash cpy.sh "my file.txt" new.txt; echo "exit=$?"; cat new.txt
exit=0
data
~~~

**ليه كده:** [[cp $1 $2]] بعد التقسيم بقت [[cp my file.txt new.txt]]: ٣ arguments. لما cp بياخد أكتر من اتنين، آخر واحد لازم يبقى فولدر ينسخ فيه، و [[new.txt]] مش فولدر، فالرسالة [[target 'new.txt': No such file or directory]]. بالتنصيص بقوا اتنين بالظبط. و [[--]] بتقول لـ cp «اللي بعدي أسامي مش options»، عشان لو ملف اسمه بيبدأ بـ [[-]] زي [[-r.txt]] (تحت: من غيرها cp افتكره option).

**الغلطة الشائعة:** تصلّح بإنك تعمل rename للملف وتشيل المسافة. السكربت لازم يشتغل مع أي اسم، والأسامي اللي فيها مسافات هتيجي (ملفات ويندوز والموبايل كلها كده).

~~~text اتشغّل فعلًا (ملف اسمه -r.txt)
$ cp -r.txt copy.txt; echo "exit=$?"
cp: invalid option -- '.'
Try 'cp --help' for more information.
exit=1
$ cp -- -r.txt copy.txt; echo "exit=$?"; cat copy.txt
exit=0
x
~~~` },
            { lvl: 'تحدي', t: R`**ابني:** أول سطر بعد الـ shebang: [[ [ $# -ge 1 ] || { echo "usage: $0 name" >&2; exit 2; }]]. شغّله من غير arguments، ومرة بـ [[2>/dev/null]]، ومرة بـ [[x]].`, done: R`من غير arguments بيطبع [[usage: ...]] والكود 2، وبـ [[2>/dev/null]] الرسالة بتختفي والكود لسه 2 (يعني الرسالة على stderr صح)، وبـ [[x]] بيكمّل عادي والكود 0.`, sol: R`~~~bash need.sh
#!/usr/bin/env bash
[ $# -ge 1 ] || { echo "usage: $0 name" >&2; exit 2; }
echo "hello $1"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash need.sh; echo "exit=$?"
usage: need.sh name
exit=2
$ bash need.sh 2>/dev/null; echo "exit=$?"
exit=2
$ bash need.sh x; echo "exit=$?"
hello x
exit=0
~~~

**ليه كده:** [[ [ $# -ge 1 ] ]] بيسأل «عدد الـ arguments أكبر من أو يساوي 1؟». لو لأ، اللي بعد [[||]] بيشتغل: الرسالة على stderr ([[>&2]]) و [[exit 2]] (الكود المتعارف عليه لـ «استخدمت الأمر غلط»). الأقواس [[{ ...; }]] بتخلّي الأمرين يشتغلوا مع بعض بعد [[||]]. ولما حوّلنا stderr لـ [[/dev/null]] الرسالة اختفت والكود فضل 2، وده دليل إن الرسالة راحت stderr مش stdout، فلو حد عمل [[need.sh > out.txt]] الرسالة هتظهر له بدل ما تستخبى في الملف.

**الغلطة الشائعة:** [[( echo usage; exit 2 )]] بأقواس عادية بدل [[{ }]]: الأقواس العادية subshell، فـ [[exit]] بيخرج من الـ subshell بس والسكربت يكمّل بـ [[$1]] فاضي والكود 0 كأن مفيش مشكلة.

~~~text اتشغّل فعلًا (نفس السكربت بأقواس عادية)
$ bash need2.sh; echo "exit=$?"
usage: need2.sh name
hello []
exit=0
~~~` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** في [[man bash]] (قسم Special Parameters) اقرا الفرق بين [[$*]] و [[$@]] لما يبقوا بين تنصيص وفيه [[IFS]]، وجرّب: [[bash -c 'IFS=,; echo "$*"; echo "$@"' x a b c]].`, done: R`الأول طبع [[a,b,c]]: [["$*"]] بيلزق الـ arguments بأول حرف في [[IFS]]. والتاني طبع [[a b c]] (كل واحد argument لوحده و [[echo]] بيحط مسافة). و [[x]] مظهرش لأنه بقى [[$0]] في [[bash -c]].`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04)
$ bash -c 'IFS=,; echo "$*"; echo "$@"' x a b c
a,b,c
a b c
~~~

**ليه كده:** من [[man bash]] (Special Parameters): [["$*"]] بيلزق كل الـ arguments في كلمة واحدة، والفاصل أول حرف في [[IFS]]، وهنا [[IFS=,]] فبقت [[a,b,c]]. أما [["$@"]] فكل واحد كلمة لوحده، و [[echo]] بيحط بينهم مسافة. و [[bash -c '...' x a b c]]: أول argument بعد الكود بيبقى [[$0]] (اسم البرنامج)، فالـ arguments الحقيقية [[a b c]].

**الغلطة الشائعة:** تكتب [[bash -c '...' a b c]] وتستغرب إن [[a]] مختفية: هي راحت [[$0]]. عشان كده بنحط كلمة زيادة (أي حاجة، [[x]] أو [[_]]) قبل الـ arguments.` },
          ],
          flag: "script",
          deep: {
            why: "بدل ما السكربت يسأل، تدّيله القيم وانت بتشغّله: [[./deploy.sh staging]]. أسرع، وينفع في الأتمتة.",
            how: R`أي كلمات بتكتبها بعد اسم السكربت، bash بيحطها في متغيرات مترقمة: [[$1]] أول واحدة، و [[$2]] التانية، وهكذا. و [[$0]] اسم السكربت نفسه، مفيد في رسايل الاستخدام.

و [[$#]] عدد الـ arguments، مفيد تتأكد إن اليوزر كتب العدد الصح.

و [["$@"]] كل الـ arguments، وبعلامات التنصيص كل واحدة بتفضل لوحدها حتى لو فيها مسافة. عشان كده [["my app"]] في المثال بتتحسب واحدة. وده الشكل الصح دايمًا لما تعدّي عليهم بـ for.

والقيم الافتراضية: الدولار وأقواس معقوفة جواها [[1:-main]] معناها «لو مفيش argument أول، استخدم main». و [[1:?رسالة]] معناها «لو مفيش، وقّف السكربت واطبع الرسالة دي»، وده أنضف طريقة تجبر اليوزر يكتب قيمة مهمة.`,
            when: "كل سكربت محتاج قيمة: أنهي branch تتعمله deploy، وأنهي فولدر يتعمله باك أب.",
            mistakes: R`[[$@]] من غير علامات تنصيص، فأي argument فيه مسافة يتقسم. وإنك متتحققش إن الـ argument موجود، فالسكربت يكمّل بقيمة فاضية ويعمل حاجة غلط (زي [[rm -rf "$1/"]] مع [[$1]] فاضي تبقى [[rm -rf /]]).`
          },
          teach: R`## الفكرة

الكلمات اللي بتكتبها بعد اسم السكربت بتوصله في متغيرات جاهزة. المثال بيطبعها بأكتر من طريقة. اتجرب في container أوبونتو 24.04 جديد بالأمر ده، وده ناتجه كله:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root؛ args.sh هو المثال وعليه chmod +x)
$ ./args.sh dev "my app" 3
Script: ./args.sh
First: dev
Count: 3
- dev
- my app
- 3
Branch: dev
~~~

الشيل قسم السطر ده قبل ما السكربت يشوفه: [[dev]]، و [[my app]] (علامات التنصيص خلتها حتة واحدة، وهي نفسها مش بتوصل)، و [[3]].

---

## ١. [[echo "Script: $0"]]

[[$0]] اسم السكربت زي ما اتكتب: [[Script: ./args.sh]].

---

## ٢. [[echo "First: $1"]]

[[$1]] أول argument، و [[$2]] التاني لحد [[$9]]. من ١٠ ورايح لازم أقواس: [[$__{10}]] (جربناها بـ ١٠ قيم وطلعت صح، و [[$10]] من غير أقواس معناها [[$1]] وبعدها صفر). الناتج: [[First: dev]].

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ bash -c 'echo "$__{10} | $10"' _ a b c d e f g h i j
j | a0
~~~

---

## ٣. [[echo "Count: $#"]]

[[$#]] عدد الـ arguments: [[Count: 3]].

---

## ٤ و ٥ و ٦. اللوب على [["$@"]]

~~~bash
for arg in "$@"; do
  echo "- $arg"
done
~~~

- [[for arg in ...; do ... done]]: كرر اللي بين [[do]] و [[done]] مرة لكل قيمة، والقيمة الحالية في [[arg]] (درس for في القسم الجاي).
- [["$@"]] كل الـ arguments، وبالتنصيص كل واحد بيفضل لوحده زي ما وصل.

والناتج في التشغيلة اللي فوق: كل واحد في سطر، و [[my app]] سطر واحد.

ومن غير التنصيص ([[for a in $@]]) bash بيقسم تاني على المسافات:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root؛ args-noq.sh = نفس السكربت بـ $@ من غير تنصيص، و grep بيسيب سطور اللوب بس)
$ sed "s/\"\$@\"/\$@/" args.sh > args-noq.sh; grep "for arg" args-noq.sh
for arg in $@; do
$ bash args-noq.sh dev "my app" 3 | grep "^-"
- dev
- my
- app
- 3
~~~

---

## ٧ و ٨. [[BRANCH="$__{1:-main}"]]

[[$__{1:-main}]]: «قيمة [[$1]]، ولو فاضية أو مش موجودة خد main». هنا [[$1]] = dev فطبع [[Branch: dev]].

---

## بنفس السكربت بطرق تانية

| الأمر | Count | Branch |
|---|---|---|
| [[./args.sh dev "my app" 3]] | 3 | dev |
| [[./args.sh dev my app 3]] | 4 (my و app اتفصلوا) | dev |
| [[./args.sh]] | 0، و [[First:]] فاضية | main (القيمة الافتراضية) |

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ ./args.sh dev my app 3
Script: ./args.sh
First: dev
Count: 4
- dev
- my
- app
- 3
Branch: dev
$ ./args.sh
Script: ./args.sh
First: 
Count: 0
Branch: main
~~~

---

## الخلاصة

| المتغير | فيه إيه |
|---|---|
| [[$0]] | اسم السكربت زي ما اتكتب في التشغيل |
| [[$1]] .. [[$9]]، [[$__{10}]] | الـ arguments بالترتيب |
| [[$#]] | عدد الـ arguments اللي اتبعتت |
| [["$@"]] | كلهم، كل واحد لوحده (بالتنصيص دايمًا) |
| [[$__{1:-x}]] | الأول، ولو مش موجود x |`,
          lines: [
            R`[[$0]] اسم السكربت زي ما اتكتب في التشغيل، زي [[./args.sh]]. بيتستخدم في رسالة الاستخدام عشان تفضل صح حتى لو غيّرت اسم الملف.`,
            R`[[$1]] أول argument بعد اسم السكربت: [[./args.sh dev]] بيخليه [[dev]]. ولو اليوزر مبعتش حاجة، [[$1]] بتبقى فاضية من غير أي error، فلازم السكربت يتأكد بنفسه أو يحط قيمة افتراضية زي آخر سطرين.`,
            R`[[$#]] عدد الـ arguments اللي اتبعتت (من غير [[$0]]). بتستخدمه تتأكد إن اليوزر بعت العدد المطلوب قبل ما تكمّل، وتطبع رسالة الاستخدام لو لأ.`,
            R`[[for]] بتلف مرة لكل argument، و [["$@"]] كل الـ arguments كل واحد لوحده زي ما اتبعت بالظبط. علامات التنصيص حوالين [[$@]] هي اللي بتحافظ على [["my app"]] واحد؛ من غيرها هيتقسم [[my]] و [[app]]. و [[do]] بداية الكلام اللي بيتكرر.`,
            R`في كل لفة [[arg]] فيه argument واحد، والسطر بيطبعه وقبله شرطة. علامات التنصيص بتحافظ على المسافات اللي جواه.`,
            R`[[done]] بتقفل لوب الـ [[for]]، وبعدها السكربت بيكمّل السطور اللي تحت مرة واحدة.`,
            R`[[$__{1:-main}]] معناها: لو [[$1]] موجودة ومش فاضية خدها، ولو لأ خد [[main]]. كده الـ argument بقى اختياري وليه قيمة معقولة، و [[$1]] نفسها مبتتغيرش.`,
            R`بيطبع اللي اتاخد فعلًا: [[dev]] لو اتبعتت، و [[main]] لو السكربت اشتغل من غير arguments. ده اللي يثبتلك إن القيمة الافتراضية شغالة.`
          ],
          sol: R`[[./args.sh dev "my app" 3]] بيطبع: [[Script: ./args.sh]] و [[First: dev]] و [[Count: 3]]، وبعدين [[- dev]] و [[- my app]] و [[- 3]]، وفي الآخر [[Branch: dev]]. العدد 3 مش 4، لأن علامات التنصيص خلت الشيل يبعت [[my app]] كـ argument واحد، و [["$@"]] حافظ عليه واحد جوه اللوب.

جرّب من غير التنصيص [[./args.sh dev my app 3]] هيقول [[Count: 4]]. ومن غير أي arguments: [[First:]] فاضي و [[Count: 0]] و [[Branch: main]] من القيمة الافتراضية. ولو لقيت [[my]] و [[app]] منفصلين رغم التنصيص، يبقى كتبت [[$@]] من غير علامات تنصيص في اللوب.`,
          ref: [
            { t: R`bash(1): Positional Parameters و Special Parameters`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: Special Parameters`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" },
          ],
          pre: [
            "bash/VAR=value",
            "bash/&& و || و ;",
            "bash/أول سكربت",
          ],
        },
        {
          cmd: "$(( ))",
          title: "الحساب",
          desc: R`كل المتغيرات في bash نصوص، فـ [[echo $A+$B]] بتطبع [[10+3]] حرفيًا. [[$(( ))]] بتقول لـ bash «اللي جوه ده حساب»: [[$((A + B))]] بتطلع 13. جواها تكتب المتغيرات من غير [[$]]، والعمليات [[+]] و [[-]] و [[*]] و [[/]] و [[%]] (باقي القسمة).

bash بيحسب أعداد صحيحة بس: [[$((10 / 3))]] بتطلع 3 والكسر بيتشال. للكسور ابعت العملية لـ [[bc]] (آلة حاسبة في الترمنال)، و [[scale=2]] معناها رقمين بعد العلامة.

أشهر استخدام في السكربتات عدّاد: [[COUNT=$((COUNT + 1))]].`,
          example: R`A=10
B=3
echo $((A + B))
echo $((A / B))
echo $((A % B))
echo "scale=2; 10/3" | bc`,
          try: "احسب عدد الملفات في فولدر مضروب في 2.",
          practice: [
            { lvl: 'سريع', t: R`[[echo $((7 / 2)) $((7 % 2))]]`, done: R`بيطبع [[3 1]]: القسمة في bash أرقام صحيحة بس، والكسر بيتشال مش بيتقرّب. لو محتاج [[3.50]] استخدم [[bc]] زي الدرس.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04)
$ echo $((7 / 2)) $((7 % 2))
3 1
$ echo "scale=2; 7/2" | bc
3.50
~~~

**ليه كده:** [[$(( ))]] في bash أرقام صحيحة بس. [[7 / 2]] = 3 (الكسر بيتشال، حتى لو 3.9 كانت هتبقى 3)، و [[%]] الباقي = 1. و [[bc]] بـ [[scale=2]] بيحسب برقمين بعد العلامة.

**الغلطة الشائعة:** تحسب نسبة مئوية [[$((used / total * 100))]]: القسمة الأول بتدّي 0 لأي رقم أصغر من total، فالنتيجة 0. اضرب الأول: [[$((used * 100 / total))]].

~~~text اتشغّل فعلًا (37 من 50)
$ used=37; total=50; echo "$((used / total * 100))% vs $((used * 100 / total))%"
0% vs 74%
~~~` },
            { lvl: 'تطبيق', t: R`حوّل ثواني لساعات ودقايق وثواني: [[S=3725; printf '%02d:%02d:%02d\n' $((S/3600)) $((S%3600/60)) $((S%60))]] (درس «printf»).`, done: R`بيطبع [[01:02:05]]. جرّب [[S=59]] وتطلع [[00:00:59]]، و [[S=86399]] وتطلع [[23:59:59]].`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04)
$ S=3725; printf '%02d:%02d:%02d\n' $((S/3600)) $((S%3600/60)) $((S%60))
01:02:05
$ S=59; printf '%02d:%02d:%02d\n' $((S/3600)) $((S%3600/60)) $((S%60))
00:00:59
$ S=86399; printf '%02d:%02d:%02d\n' $((S/3600)) $((S%3600/60)) $((S%60))
23:59:59
~~~

**ليه كده:** [[S/3600]] عدد الساعات الكاملة (القسمة الصحيحة بتشيل الباقي). [[S%3600]] الثواني اللي فاضلة بعد الساعات، وقسمتها على 60 = الدقايق. و [[S%60]] الثواني. و [[%02d]] بيحط صفر قدام الرقم لو خانة واحدة، فـ [[01:02:05]] بدل [[1:2:5]].

**الغلطة الشائعة:** [[$((S/60%60))]] و [[$((S%3600/60))]] الاتنين صح، بس [[$((S%60/60))]] دايمًا 0. ترتيب العمليات من الشمال لليمين للضرب والقسمة والباقي، فجرّب على 3 أرقام معروفة زي هنا قبل ما تعتمد.` },
            { lvl: 'تحدي', t: R`الشهر من [[date +%m]] بيرجع بصفر قدامه: جرّب [[M=08; echo $((M + 1))]]، وبعدين صلّحه بـ [[echo $((10#$M + 1))]].`, done: R`الأولى بتطبع [[value too great for base (error token is "08")]]، لأن أي رقم بيبدأ بـ 0 bash بيقراه octal ومفيش 8 في octal. والتانية بتطبع [[9]]: [[10#]] بتقول «اقراه decimal».`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ M=08; echo $((M + 1)); echo "exit=$?"
bash: 08: value too great for base (error token is "08")
$ echo $((10#$M + 1))
9
~~~

**ليه كده:** جوه [[$(( ))]] أي رقم بيبدأ بـ [[0]] بيتقري octal (أساس 8، أرقامه من 0 لـ 7)، فـ [[08]] مش رقم أصلًا والحساب كله بيفشل (الـ [[echo]] اللي في نفس السطر اتلغى، فمفيش [[exit=]]). [[10#]] قبل المتغير بتقول «اقراه بأساس 10»، فـ [[08]] بقت 8 والنتيجة 9.

**الغلطة الشائعة:** السكربت بيشتغل كويس من يناير لـ يوليو ([[01]] لحد [[07]] أرقام octal صالحة وقيمتها نفس الـ decimal) ويقع فجأة في أغسطس وسبتمبر، وتاني يوم 08 و 09 من كل شهر. أي رقم جاي من [[date]] حطه في [[10#]].` },
          ],
          deep: {
            why: "السكربت محتاج يعد: عدد المحاولات، وحجم، ونسبة. وbash بيعتبر كل حاجة نصوص، فمحتاج طريقة تقوله «احسب».",
            how: R`[[$(( ))]] بتقول لـ bash «اللي جوه ده عملية حسابية». جواها تكتب المتغيرات من غير [[$]]، وتستخدم [[+]] و [[-]] و [[*]] و [[/]] و [[%]] (باقي القسمة).

وbash بيحسب أرقام صحيحة بس. [[10 / 3]] تطلع 3، والكسر بيتشال خالص (مش بيتقرّب). لو محتاج كسور، [[bc]]: آلة حاسبة في الترمنال، و [[scale=2]] معناها رقمين بعد العلامة.

و [[COUNT=$((COUNT + 1))]] ده «زوّد واحد»، هتستخدمه في أي لوب بيعد.`,
            when: "عدّاد في لوب. تحسب حاجة من قيم متغيرات. تشيك إن الرقم أكبر من حد معين.",
            mistakes: "إنك تكتب [[echo $A+$B]] من غير [[$(( ))]]، فيطلع النص [[10+3]] مش 13. ونسيان إن القسمة بتشيل الكسر."
          },
          teach: R`## الفكرة

bash بيشوف أي قيمة كنص. [[$(( ))]] بتقوله «احسب اللي جوه كأرقام وحط النتيجة هنا». اتجرب في container أوبونتو 24.04 جديد كـ root (عشان نقدر نسطّب bc).

---

## ١ و ٢. [[A=10]] و [[B=3]]

متغيرين عاديين، قيمتهم النص [[10]] والنص [[3]]. والدليل:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ A=10
$ B=3
$ echo $A+$B
10+3
~~~

bash لزق النصوص في بعض ومحسبش حاجة.

---

## ٣. [[echo $((A + B))]]

جوه [[$(( ))]] اكتب المتغيرات من غير [[$]] (مسموح بيها، بس مش لازمة)، والمسافات براحتك:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ echo $((A + B))
13
~~~

---

## ٤. [[echo $((A / B))]]

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ echo $((A / B))
3
$ echo $((-7 / 2))
-3
~~~

مش 3.33: bash بيحسب أعداد صحيحة بس، والكسر بيتشال (مش بيتقرّب). حتى السالب: [[$((-7 / 2))]] طلعت [[-3]] مش -4.

---

## ٥. [[echo $((A % B))]]

[[%]] باقي القسمة: 10 على 3 = 3 والباقي 1:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ echo $((A % B))
1
$ N=7; echo $((N % 2))
1
~~~

مفيد تعرف رقم زوجي ولا فردي ([[$((N % 2))]] = 0 يبقى زوجي).

---

## ٦. [[echo "scale=2; 10/3" | bc]]

- [[bc]] (basic calculator) آلة حاسبة بتقرا عملية من الـ stdin. في صورة Docker بتاعة أوبونتو 24.04 مكانش متسطب، فسطّبناه بـ [[apt install bc]].
- [[scale=2]] رقمين بعد العلامة، و [[;]] بتفصل بين أمرين لـ bc.
- [[|]] بتبعت النص لـ bc.

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ command -v bc || echo "bc: not installed"
bc: not installed
$ apt-get update -qq > /dev/null && apt-get install -y -qq bc > /dev/null 2>&1; command -v bc
/usr/bin/bc
$ echo "scale=2; 10/3" | bc
3.33
$ echo "10/3" | bc
3
~~~

ومن غير [[scale]]، [[echo "10/3" | bc]] طلعت [[3]]: الافتراضي صفر أرقام بعد العلامة.

---

## العمليات كلها

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ echo $((A * B)) $((A - B)) $((2**10))
30 7 1024
~~~

[[*]] ضرب، و [[-]] طرح، و [[**]] أُس (2 أُس 10). والعداد:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ COUNT=0
$ COUNT=$((COUNT + 1))
$ COUNT=$((COUNT + 1))
$ ((COUNT++))
$ echo "$COUNT"
3
~~~

[[(( ))]] من غير [[$]] بتحسب من غير ما ترجّع قيمة تتطبع، و [[++]] زوّد واحد.

---

## [[cond ? a : b]] و [[+=]] جوه [[(( ))]]

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ a=7; b=12; echo $(( a > b ? a : b ))
12
ali@lab:~/x$ n=5; (( n += 3 )); echo $n; (( n -= 1, n *= 2 )); echo $n
8
14
ali@lab:~/x$ i=0; (( i++ )); echo "i=$i exit=$?"; (( i++ )); echo "i=$i exit=$?"
i=1 exit=1
i=2 exit=0
ali@lab:~/x$ files=3; echo "$files file$(( files == 1 ? 0 : 1 ))" | sed "s/file1/files/; s/file0/file/"
3 files
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[$(( a > b ? a : b ))]] | ternary: لو الشرط صح خد الأولى وإلا التانية. هنا الأكبر من الاتنين |
| [[(( n += 3 ))]] | زوّد على المتغير نفسه. وفيه [[-=]] و [[*=]] و [[/=]] و [[%=]]، والفاصلة بتنفذ كذا عملية: [[(( n -= 1, n *= 2 ))]] |
| [[(( i++ ))]] | فخ: [[(( ))]] بيخرج بـ 1 لو الناتج 0. [[i++]] بيرجّع القيمة **القديمة** (0) فخرج بـ 1، و [[set -e]] يقفل السكربت. استخدم [[(( ++i ))]] أو [[i=$((i+1))]] |
| [[$(( files == 1 ? 0 : 1 ))]] | الشرط نفسه رقم: 1 لو صح و 0 لو غلط، فينفع تستخدمه لجمع/مفرد في رسالة |

## الخلاصة

| الكتابة | الناتج مع A=10 و B=3 |
|---|---|
| [[$A+$B]] | [[10+3]] نص عادي، مفيش حساب |
| [[$((A + B))]] | 13، اتحسبت فعلًا |
| [[$((A / B))]] | 3 (الكسر بيتشال) |
| [[$((A % B))]] | 1، باقي قسمة 10 على 3 |
| [[echo "scale=2; 10/3" | bc]] | 3.33 |

ونفس الكلام على الماك، و [[bc]] متسطب هناك افتراضيًا (من الـ docs).`,
          lines: [
            R`[[A]] بقى فيه [[10]]. المتغيرات في bash كلها نصوص، و [[$(( ))]] هي اللي بتتعامل معاها كأرقام وقت الحساب. ومن غير مسافات حوالين [[=]].`,
            R`[[B]] بقى فيه [[3]]، بنفس القاعدة. هنستخدم الاتنين في كل العمليات اللي جاية عشان تقارن النتايج.`,
            R`[[$(( ))]] بتحسب اللي جواها وتحط النتيجة مكانها، فيطبع [[13]]. جواها تكتب أسامي المتغيرات من غير [[$]] وبمسافات براحتك. قارن بـ [[echo $A+$B]] اللي بيطبع [[10+3]] كنص من غير حساب.`,
            R`القسمة في bash أرقام صحيحة بس: الكسر بيتشال (مش بيتقرّب)، فـ 10 على 3 بتطلع [[3]] مش [[3.33]]. ولو قسمت على صفر هيطلع error [[division by 0]] والسطر ده مش هيتنفذ.`,
            R`[[%]] باقي القسمة: 10 على 3 بتطلع 3 والباقي [[1]]. بيتستخدم كتير تعرف الرقم زوجي ولا فردي ([[n % 2]])، أو تعمل حاجة كل ١٠ لفات في لوب.`,
            R`bash مبيعرفش الكسور، فبنبعت العملية كنص في pipe لـ [[bc]] (آلة حاسبة في الترمنال). [[scale=2]] رقمين بعد العلامة، فيطبع [[3.33]]، وهو كمان بيقص الباقي مش بيقرّب. لو [[bc]] مش موجود: [[sudo apt install bc]].`
          ],
          sol: R`[[echo $(( $(ls | wc -l) * 2 ))]] بيطبع ضعف عدد الحاجات في الفولدر؛ لو فيه 5 يطبع [[10]]. الـ [[$( )]] اللي جوه بتتنفّذ الأول وترجّع الرقم، و [[$(( ))]] بتحسب.

الغلطة الشائعة [[echo $(ls | wc -l) * 2]] من غير الأقواس المزدوجة، وده بيطبع الرقم وبعده أسامي كل الملفات وبعدها 2، لأن [[*]] بقت wildcard. وخلي بالك إن bash بيحسب أعداد صحيحة بس: [[$((5 / 2))]] = 2؛ للكسور استخدم [[bc]] أو [[awk]].`,
          ref: [
            { t: R`bash(1): ARITHMETIC EVALUATION (والأرقام اللي بتبدأ بـ 0 و base#)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`bc(1)`, url: "https://man7.org/linux/man-pages/man1/bc.1p.html" },
          ],
          pre: [
            "bash/VAR=value",
            "bash/printf",
          ],
        },
        {
          cmd: "set -a و .env",
          title: "حمّل ملف .env في الشيل صح",
          desc: R`[[set -a]] بيخلي أي متغير يتعرّف بعدها يتعمله export لوحده، فـ [[. ./.env]] بيحمّل الملف كله والبرامج اللي بتشغّلها بعد كده تشوفه، و [[set +a]] بترجّع الوضع الطبيعي. ده البديل الصح لـ [[export $(cat .env | xargs)]] اللي بيبوظ مع أي قيمة فيها مسافة أو علامة تنصيص.

ولو محتاج قيمة واحدة بس من غير ما تحمّل الملف كله: [[grep '^KEY=' .env | cut -d= -f2-]].`,
          example: R`set -a; . ./.env; set +a
echo "$DATABASE_URL"
node scripts/migrate.js
DB_USER="$(grep -E '^POSTGRES_USER=' .env | cut -d= -f2-)"
echo "$DB_USER"`,
          try: R`اعمل .env فيه [[APP_NAME="My Shop"]]، وجرّب [[export $(cat .env | xargs)]] واطبع [[$APP_NAME]]، وبعدين افتح ترمنال جديد وجرّب [[set -a; . ./.env; set +a]] وقارن.`,
          practice: [
            { lvl: 'سريع', t: R`[[.env]] فيه [[APP_NAME="My Shop"]] و [[PORT=3000]]. حمّله بـ [[set -a; . ./.env; set +a]]، واسأل برنامج تاني عنه: [[bash -c 'echo "[$APP_NAME]"']].`, done: R`بيطبع [[My Shop]] كاملة بالمسافة بين القوسين، لأن المتغير اتعمله export والبرنامج التاني ورثه.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ cat .env
APP_NAME="My Shop"
PORT=3000
$ set -a; . ./.env; set +a; bash -c 'echo "[$APP_NAME] [$PORT]"'
[My Shop] [3000]
~~~

**ليه كده:** [[set -a]] بيقول للشيل «أي متغير يتعمله قيمة من دلوقتي اعمله export». [[.]] قرا الملف كأنه أوامر، فـ [[APP_NAME]] و [[PORT]] اتعملهم قيمة واتعملهم export، و [[set +a]] قفل الوضع ده. [[bash -c]] برنامج تاني خالص، ووارث الـ environment، فشايف القيمتين. والتنصيص اللي في الملف ([["My Shop"]]) هو اللي خلّى المسافة جزء من القيمة.

**الغلطة الشائعة:** [[.env]] فيه [[APP_NAME=My Shop]] من غير تنصيص (Docker Compose بيقبلها كده). الشيل هيقرا [[APP_NAME=My]] كمتغير لأمر اسمه [[Shop]]، فتطلع [[Shop: command not found]].

~~~text اتشغّل فعلًا (ملف فيه APP_NAME=My Shop من غير تنصيص)
$ set -a; . ./bad.env; set +a
./bad.env: line 1: Shop: command not found
~~~` },
            { lvl: 'تطبيق', t: R`في ترمنال جديد حمّل نفس الملف من غير [[set -a]]: [[. ./.env]]، واطبع [[echo "[$APP_NAME]"]] وبعدين [[bash -c 'echo "[$APP_NAME]"']].`, done: R`الأول بيطبع [[My Shop]] (الشيل بتاعك شايفه)، والتاني بيطبع قوسين فاضيين: المتغير مش متعمله export، فأي برنامج بتشغّله (node أو python) مش هيشوفه.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04: ترمنال bash جديد مفيهوش أي متغير قديم)
--- ترمنال جديد (bash جديد بـ environment نضيف)
$ cd ~/lab
$ . ./.env
$ echo "[$APP_NAME]"
[My Shop]
$ bash -c 'echo "[$APP_NAME]"'
[]
~~~

**ليه كده:** [[. ./.env]] من غير [[set -a]] بيعمل متغيرات shell عادية: الشيل اللي انت فيه شايفها، بس مبتتعملهاش export، فأي برنامج بيتشغّل منه (هنا [[bash -c]]، وفي الحقيقة node أو python أو docker) بيتولد من غيرها.

**الغلطة الشائعة:** تجرّب بـ [[echo $APP_NAME]] وتلاقيه شغال وتفتكر إن البرنامج هيشوفه. الاختبار الصح إنك تسأل برنامج تاني ([[bash -c]] أو [[printenv APP_NAME]]).` },
            { lvl: 'تحدي', t: R`[[.env]] جاي من ويندوز: [[printf 'PORT=3000\r\n' > w.env]]. حمّله واطبع [[echo "$PORT" | cat -A]]، وصلّحه بـ [[tr -d '\r']] (درس «tr») وحمّله تاني.`, done: R`قبل: [[3000^M$]]، يعني القيمة فيها [[\r]] مستخبية وأي برنامج هيفشل يفهم البورت. بعد: [[3000$]].`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ printf 'PORT=3000\r\n' > w.env
$ set -a; . ./w.env; set +a; echo "$PORT" | cat -A
3000^M$
$ tr -d '\r' < w.env > w2.env; set -a; . ./w2.env; set +a; echo "$PORT" | cat -A
3000$
~~~

**ليه كده:** ملفات ويندوز آخر كل سطر فيها [[\r\n]]. bash بيشيل [[\n]] بس، فـ [[\r]] بقت جزء من القيمة: [[3000\r]]. [[cat -A]] بيوري الحروف المستخبية: [[^M]] هي [[\r]] و [[$]] آخر السطر. [[tr -d '\r']] شال كل [[\r]] من الملف، فالقيمة بقت [[3000]] بس.

**الغلطة الشائعة:** تطبع [[echo "$PORT"]] وتلاقيها [[3000]] شكلها سليم: [[\r]] مبتبانش على الشاشة. لما برنامج يقول «port 3000 invalid» وهي شكلها صح، اطبعها بـ [[cat -A]] أو شوف الملف بـ [[file w.env]] (بيقول [[with CRLF line terminators]]).

~~~text اتشغّل فعلًا (نفس الملفين)
$ file w.env w2.env
w.env:  ASCII text, with CRLF line terminators
w2.env: ASCII text
~~~` },
          ],
          mac: ["both", "نفس الكلام في zsh على الماك: [[set -a]] و [[.]] شغالين زي bash."],
          deep: {
            why: "كل مشروع فيه .env فيه الإعدادات والأسرار، وسكربتات كتير (migrations، باك أب، build) محتاجة القيم دي في الشيل. وأشهر طريقة بتتنسخ من النت [[export $(cat .env | xargs)]]، وهي شغالة لحد أول قيمة فيها مسافة.",
            how: R`[[.]] (أو [[source]]) بينفّذ الملف جوه الشيل الحالي نفسه سطر سطر، فكل [[KEY=value]] بيبقى متغير. بس متغير شيل عادي مش متغير بيئة، فـ node أو psql اللي هتشغّلهم مش هيشوفوه (الفرق اللي في درس [[export و env]]).

[[set -a]] (من allexport) بتقول لـ bash: «أي متغير يتعرّف من هنا ورايح اعمله export». وبعد ما الملف يتحمّل، [[set +a]] بتقفلها عشان المتغيرات اللي السكربت هيعملها بعد كده متتسربش للبرامج.

وليه [[export $(cat .env | xargs)]] وحشة؟ [[$( )]] من غير علامات تنصيص بيتقسّم على المسافات. فـ [[APP_NAME="My Shop"]]: [[xargs]] بيشيل علامات التنصيص، والناتج يتقسّم لكلمتين [[APP_NAME=My]] و [[Shop]]، فالقيمة تبقى [[My]] بس من غير أي رسالة. وأي [[*]] في باسورد ممكن تتفك لأسامي ملفات، والكومنت اللي في آخر السطر بيتقسّم لكلمات و export يشتكي منها ([[not a valid identifier]]).

وبما إن [[.]] بينفّذ الملف كـ bash، القيم اللي فيها مسافات لازم تبقى بين علامات تنصيص في الملف نفسه، وده برضه اللي Docker Compose بيفهمه.

و [[cut -d= -f2-]] بـ [[-f2-]] (من العمود التاني للآخر) مش [[-f2]]، عشان لو القيمة نفسها فيها [[=]] (زي base64 أو connection string) متتقطعش.`,
            when: R`في أول أي سكربت محتاج إعدادات المشروع: migrations، باك أب، import. وبعدها على طول اتأكد إن المهم موجود بـ [[: "$__{VAR:?}"]] (الدرس اللي جاي).`,
            mistakes: R`في مشروع حقيقي، سكربتات الديبلوي والـ migrations كلها كانت بتحمّل الإعدادات بـ [[export $(cat .env | grep -v '^#' | xargs)]]، ودي بتبوظ من غير رسالة واضحة أول ما حد يحط قيمة فيها مسافة. وغلطة تانية: [[source .env]] من غير [[set -a]]، فالسكربت شايف القيم بس البرنامج اللي بيشغّله لأ. ومتعملش [[. ./.env]] لملف مش بتاعك، لأنه بيتنفذ كـ كود: أي [[$(...)]] جواه هيشتغل.`
          },
          teach: R`## الفكرة

ملف [[.env]] فيه سطور [[KEY=value]]. المثال بيحمّله في الشيل بطريقة تخلي البرامج اللي هتشغّلها تشوف القيم، وبعدين بيطلّع قيمة واحدة من غير تحميل. اتجرب في container أوبونتو 24.04 بملف ده:

~~~text .env
APP_NAME="My Shop"
# comment
DATABASE_URL=postgres://ali:pa=ss@db:5432/shop
POSTGRES_USER=ali
~~~

---

## ١. [[set -a; . ./.env; set +a]]

تلات أوامر في سطر واحد، و [[;]] بتفصل بينهم.

### [[set -a]]

[[-a]] (allexport): «أي متغير يتعرّف من هنا ورايح اعمله export لوحده». [[set -o]] بيوري الحالة: [[allexport on]].

### [[. ./.env]]

النقطة لوحدها أمر = [[source]]: نفّذ الملف ده جوه الشيل الحالي سطر سطر. والملف بيتقري كـ bash، فـ [[# comment]] تعليق، و [["My Shop"]] علامات التنصيص بتتفهم صح. و [[./.env]] المسار (الملف اللي هنا).

### [[set +a]]

اقفل allexport ([[allexport off]])، عشان متغيرات السكربت اللي بعد كده متتبعتش للبرامج.

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ cat .env
APP_NAME="My Shop"
# comment
DATABASE_URL=postgres://ali:pa=ss@db:5432/shop
POSTGRES_USER=ali
$ set -a; set -o | grep allexport
allexport      	on
$ . ./.env
$ set +a; set -o | grep allexport
allexport      	off
~~~

---

## ٢. [[echo "$DATABASE_URL"]]

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ echo "$DATABASE_URL"
postgres://ali:pa=ss@db:5432/shop
~~~

---

## ٣. [[node scripts/migrate.js]]

أي برنامج يتشغّل بعدها بيورث المتغيرات. وبدل Node جربنا بسكربت bash صغير بيطبع [[$APP_NAME]]، مرة من غير [[set -a]] ومرة بيها:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ كل تجربة في bash جديد)
$ cat child.sh
echo "child: [$APP_NAME]"
$ bash -c '. ./.env; echo "shell: $APP_NAME"; bash child.sh'
shell: My Shop
child: []
$ bash -c 'set -a; . ./.env; set +a; echo "shell: $APP_NAME"; bash child.sh'
shell: My Shop
child: [My Shop]
~~~

من غير [[set -a]] الشيل نفسه شايف القيمة، بس البرنامج اللي شغّله (child) شايفها فاضية. ده الفرق بين متغير شيل ومتغير بيئة (درس export و env).

---

## ٤ و ٥. قيمة واحدة: [[grep -E '^POSTGRES_USER=' .env | cut -d= -f2-]]

- [[grep -E '^POSTGRES_USER=']]: هات السطر اللي **بيبدأ** ([[^]]) بـ [[POSTGRES_USER=]]، فـ [[MY_POSTGRES_USER]] مثلًا متتمسكش.
- [[cut -d= -f2-]]: [[-d=]] (delimiter) قسّم على [[=]]، و [[-f2-]] (fields) خد من العمود التاني لحد الآخر.
- [[$( )]] حوالين الكل حطت الناتج في [[DB_USER]].

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ DB_USER="$(grep -E '^POSTGRES_USER=' .env | cut -d= -f2-)"
$ echo "$DB_USER"
ali
~~~

ليه [[-f2-]] مش [[-f2]]؟ على سطر الـ DATABASE_URL اللي الباسورد فيه [[=]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ grep '^DATABASE_URL=' .env | cut -d= -f2
postgres://ali:pa
$ grep '^DATABASE_URL=' .env | cut -d= -f2-
postgres://ali:pa=ss@db:5432/shop
~~~

---

## ليه مش [[export $(cat .env | xargs)]]؟

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ env -u بيضمن إن APP_NAME مش جاي من الشيل اللي فوق)
$ cat .env | xargs
APP_NAME=My Shop # comment DATABASE_URL=postgres://ali:pa=ss@db:5432/shop POSTGRES_USER=ali
$ env -u APP_NAME bash -c 'export $(cat .env | xargs); echo "APP_NAME=[$APP_NAME]"'
bash: line 1: export: $__bt#': not a valid identifier
APP_NAME=[My]
~~~

[[cat .env | xargs]] بيلم الملف كله في سطر واحد ويشيل علامات التنصيص: [[APP_NAME=My Shop # comment DATABASE_URL=...]]. و [[$( )]] من غير تنصيص بيتقسم على المسافات، فـ export استلم [[APP_NAME=My]] و [[Shop]] و [[#]] و [[comment]]: القيمة اتقطعت، والـ [[#]] مش اسم متغير ينفع.

وبما إن [[.]] بينفّذ الملف كـ كود، السطر لازم يبقى bash سليم. ملف فيه [[NAME=My Shop]] من غير تنصيص طلّع [[./bad.env: line 1: Shop: command not found]] و NAME فضل فاضي:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ printf 'NAME=My Shop\n' > bad.env
$ bash -c '. ./bad.env; echo "NAME=[$NAME]"'
./bad.env: line 1: Shop: command not found
NAME=[]
~~~

---

## الخلاصة

| الكتابة | ليه |
|---|---|
| [[set -a]] | أي متغير جديد يتعمله export |
| [[. ./.env]] | نفّذ الملف هنا (القيم بتتفهم بعلامات تنصيصها) |
| [[set +a]] | رجّع الوضع الطبيعي |
| [[grep '^KEY=' .env | cut -d= -f2-]] | قيمة واحدة من غير تحميل |

ونفس الكتابة في zsh على الماك.`,
          lines: [
            R`[[set -a]] (allexport) بيخلي أي متغير يتعرّف من هنا يتعمله export لوحده. و [[.]] (زي [[source]]) بينفّذ سطور [[.env]] جوه الشيل ده، فكل [[KEY=value]] يبقى متغير، و [[./]] بتأكد إنه الملف اللي في الفولدر ده. و [[set +a]] بيقفل الوضع ده عشان المتغيرات اللي بعد كده متتعملهاش export بالغلط. خلي بالك: الملف بيتنفذ كشيل، فقيمة فيها مسافات لازم تبقى بين علامات تنصيص.`,
            R`بيطبع القيمة عشان تتأكد إنها اتحمّلت. علامات التنصيص بتحافظ على أي رموز أو مسافات جواها. وخلي بالك إنك بتطبع سر، فمتعملهاش على شاشة حد شايفها أو في لوج.`,
            R`عشان المتغيرات اتعملها export، أي برنامج تشغّله بعدها بيشوفها في البيئة بتاعته ([[process.env.DATABASE_URL]] في Node). من غير [[set -a]] كانت هتبقى متغيرات للشيل بس، والبرنامج هيلاقيها [[undefined]].`,
            R`لما تحتاج قيمة واحدة من غير ما تنفّذ الملف كله (أأمن، لأن مفيش حاجة في [[.env]] بتتنفذ): [[grep -E '^POSTGRES_USER=']] بيجيب السطر اللي بيبدأ بالاسم ده بالظبط ([[^]] أول السطر، فمش هيمسك [[OLD_POSTGRES_USER]]). والـ pipe بيبعته لـ [[cut]]: [[-d=]] قطّع عند [[=]]، و [[-f2-]] من الحتة التانية للآخر، فالباسورد اللي فيه [[=]] يفضل كامل.`,
            R`بيطبع القيمة عشان تتأكد. لو طلعت فاضية، يبقى اسم المتغير في [[.env]] مختلف، أو قبله مسافات فـ [[^]] مش ماسكاه.`
          ],
          sol: R`[[export $(cat .env | xargs)]] وبعدين [[echo "$APP_NAME"]] بيطبع [[My]] بس. xargs شال علامات التنصيص، والشيل قسم الناتج على المسافة، فبقى الأمر [[export APP_NAME=My Shop]]: المتغير اتعمل بأول كلمة، و [[Shop]] بقت اسم متغير تاني فاضي. ولو في .env تعليق زي [[# comment]] هيطلعلك كمان [[export: $__bt#': not a valid identifier]].

في الترمنال الجديد [[set -a; . ./.env; set +a]] وبعدين [[echo "$APP_NAME"]] بيطبع [[My Shop]] كاملة، لأن الشيل نفسه قرا الملف كسكربت وفهم علامات التنصيص، و [[set -a]] خلّى كل متغير يتعمل له export فالبرامج اللي هتشغّلها بعد كده تشوفه. وخلي بالك إن ده بيشغّل الملف فعلًا: سطر زي [[NAME=My Shop]] من غير تنصيص هيطلّع [[Shop: command not found]].`,
          ref: [
            { t: R`bash(1): set -a (allexport) و . (source)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: set`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" },
          ],
          pre: [
            "bash/export و env",
            "bash/tr",
            "bash/VAR=value",
          ],
        },
        {
          cmd: R`$__{VAR:-default}`,
          title: "قيمة افتراضية، أو وقّف السكربت لو ناقص",
          desc: R`[[$__{PORT:-3000}]] لو المتغير فاضي أو مش متعرّف خد 3000. و [[$__{TOKEN:?رسالة}]] لو فاضي وقّف السكربت واطبع الرسالة. و [[: "$__{VAR:?}"]] في أول السكربت بيتأكد إن المتغيرات المهمة موجودة قبل ما يعمل أي حاجة.

ونفس الكتابة دي شغالة في [[docker-compose.yml]]، فـ [[$__{JWT_EXPIRE:-7d}]] هناك ليها نفس المعنى.`,
          example: R`PORT="$__{PORT:-3000}"
SSH_PORT="$__{SSH_PORT:-22}"
: "$__{DATABASE_URL:?DATABASE_URL missing in .env}"
: "$__{BACKUP_PASSPHRASE:?run: openssl rand -base64 32}"
echo "Starting on port $PORT"`,
          try: R`في سكربت فيه [[set -u]] اكتب [[echo "$MISSING"]] وشوف إنه وقف، وبعدين غيّرها لـ [[echo "$__{MISSING:-none}"]]، وبعدين لـ [[: "$__{MISSING:?حط MISSING}"]] وشوف الرسالة.`,
          practice: [
            { lvl: 'سريع', t: R`[[unset PORT; echo "$__{PORT:-3000}"; PORT=8080; echo "$__{PORT:-3000}"]]`, done: R`الأول [[3000]] والتاني [[8080]]: القيمة الافتراضية بتتاخد لما المتغير مش موجود بس.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04)
$ unset PORT; echo "$__{PORT:-3000}"; PORT=8080; echo "$__{PORT:-3000}"
3000
8080
~~~

**ليه كده:** [[$__{PORT:-3000}]] معناها «قيمة PORT، ولو مش موجود أو فاضي خد 3000». أول مرة اتعمله [[unset]] فطلع [[3000]]، وبعد [[PORT=8080]] طلع [[8080]]. والمتغير نفسه مبيتغيرش: [[:-]] بترجّع قيمة بس (لو عايز تحطها فيه استخدم [[:=]]).

**الغلطة الشائعة:** [[PORT=$__{PORT:-3000}]] جوه سكربت وتفتكر إن [[PORT=8080]] في الترمنال هتوصل له. متغير الترمنال لازم يتعمله export ([[export PORT=8080]] أو [[PORT=8080 bash run.sh]])، وإلا السكربت هيشتغل على 3000.

~~~text اتشغّل فعلًا (نفس الشيل)
$ unset PORT; PORT=8080; bash -c 'echo "$__{PORT:-3000}"'; export PORT; bash -c 'echo "$__{PORT:-3000}"'
3000
8080
~~~` },
            { lvl: 'تطبيق', t: R`الفرق بين [[:-]] و [[-]]: [[X=""; echo "[$__{X-def}] [$__{X:-def}]"]]، وبعدين [[unset X]] ونفس السطر.`, done: R`لما [[X]] فاضي: الأول قوسين فاضيين والتاني [[def]] (النقطتين معناها «فاضي كمان يعتبر ناقص»). وبعد [[unset]] الاتنين [[def]].`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04)
$ X=""; echo "[$__{X-def}] [$__{X:-def}]"
[] [def]
$ unset X; echo "[$__{X-def}] [$__{X:-def}]"
[def] [def]
~~~

**ليه كده:** [[-]] لوحدها بتسأل «المتغير موجود؟»، و [[X=""]] موجود (قيمته فاضية)، فـ [[$__{X-def}]] رجّع الفاضي. [[:-]] بتسأل «موجود ومش فاضي؟»، فرجّعت [[def]]. وبعد [[unset]] المتغير مش موجود خالص، فالاتنين [[def]].

**الغلطة الشائعة:** تستخدم [[-]] لقيمة جاية من [[.env]]: سطر [[PORT=]] (فاضي) بيخلّيه موجود، فالـ default مبيشتغلش والبرنامج ياخد بورت فاضي. في الإعدادات استخدم [[:-]] دايمًا.` },
            { lvl: 'تحدي', t: R`سكربت [[d.sh]] أوله [[: "$__{DB_URL:?DB_URL missing}"]] وتحته [[echo never]]. شغّله بـ [[bash d.sh; echo $?]]، وبعدين [[DB_URL=x bash d.sh]].`, done: R`الأولى بتطبع [[d.sh: line 1: DB_URL: DB_URL missing]] والكود 1، و [[never]] مبتظهرش. والتانية بتطبع [[never]] والكود 0.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ cat d.sh
: "$__{DB_URL:?DB_URL missing}"
echo never
$ bash d.sh; echo "exit=$?"
d.sh: line 1: DB_URL: DB_URL missing
exit=1
$ DB_URL=x bash d.sh; echo "exit=$?"
never
exit=0
~~~

**ليه كده:** [[:]] أمر مبيعملش حاجة، بس الشيل بيفك الـ arguments بتوعه الأول. [[$__{DB_URL:?msg}]] لو المتغير ناقص بتطبع الرسالة على stderr ومعاها اسم المتغير، وتوقف السكربت بالكود 1 (السكربت مش تفاعلي، فبيخرج). فـ [[never]] مطلعتش. لما اتبعت [[DB_URL=x]] الفحص عدّى.

**الغلطة الشائعة:** [[echo "$__{DB_URL:?missing}"]] جوه ترمنال تفاعلي: الرسالة بتطلع بس الترمنال مبيتقفلش (الشيل التفاعلي بيلغي الأمر بس). الفحص ده بيوقف التنفيذ في السكربتات، فحطه في أول السكربت قبل أي أمر بيغيّر حاجة.

~~~text اتشغّل فعلًا (ترمنال bash تفاعلي)
$ echo "$__{DB_URL:?missing}"
bash: DB_URL: missing
$ echo "still here: $?"
still here: 1
~~~` },
          ],
          mac: ["both", "نفس الكلام في zsh."],
          deep: {
            why: "السكربت بيعتمد على متغيرات جاية من بره: من .env، أو من الـ CI، أو من اللي شغّله. لو واحد منهم ناقص، bash بيعتبره فاضي ويكمّل، والنتيجة أوامر غريبة زي [[curl http://:/api]] أو باك أب من غير تشفير. محتاج حاجتين: قيمة معقولة لو الإعداد اختياري، ووقفة فورية برسالة واضحة لو الإعداد إجباري.",
            how: R`دي اسمها parameter expansion: كلام بتكتبه جوه الأقواس المعقوفة بعد اسم المتغير، و bash بينفّذه وهو بيفك القيمة.

[[:-]] معناها «لو فاضي أو مش متعرّف، استخدم القيمة دي». المتغير نفسه مش بيتغير، القيمة الافتراضية بتستخدم في المكان ده بس. ولو عايز تحفظها في المتغير كمان: [[:=]].

[[:?]] معناها «لو فاضي أو مش متعرّف، اطبع الرسالة على stderr واخرج بفشل». وده بيحصل حتى من غير [[set -e]].

والسطر اللي بيبدأ بـ [[:]] حيلة معروفة: [[:]] أمر فاضي مبيعملش حاجة غير إنه ينجح. بس قبل ما يتنفذ، bash لازم يفك الـ arguments بتاعته، وساعتها [[:?]] بتشتغل. فبتاخد التحقق من غير ما تطبع أو تغيّر حاجة.

والنقطتين فارقة: من غيرها ([[-]] بس) معناها «لو مش متعرّف خالص»، لكن لو [[VAR=]] فاضي هيسيبه فاضي. في أغلب السكربتات انت عايز النسخة اللي بالنقطتين، لأن سطر فاضي في .env زي ما يكون مش موجود.

و Docker Compose بيفهم نفس الشكل في الـ YAML ([[:-]] و [[:?]])، فتقدر تكتب [[$__{POSTGRES_PASSWORD:?set it in .env}]] في compose، ويرفض يشتغل لو الباسورد ناقص.`,
            when: "أول سطور في أي سكربت بعد تحميل .env: قيمة افتراضية لكل إعداد اختياري، و [[:?]] لكل سر أو رابط إجباري. وفي docker-compose.yml لنفس السبب.",
            mistakes: R`أخطر استخدام: قيمة افتراضية لسر، زي [[$__{JWT_SECRET:-changeme}]]. لو حد نسي يحط السر في .env الإنتاج، التطبيق هيشتغل عادي بسر معروف لأي حد قرا الريبو. الأسرار متاخدش قيمة افتراضية أبدًا، خليها [[:?]]. وغلطة تانية: [[$1]] لوحدها مع [[set -u]] بتوقف السكربت لو مفيش argument، فاكتبها [[$__{1:-}]] لو هي اختيارية.`
          },
          teach: R`## الفكرة

جوه الأقواس المعقوفة بعد اسم المتغير ممكن تكتب «لو المتغير فاضي اعمل كذا». المثال بيدّي قيمتين افتراضيتين، ويوقف السكربت لو قيمتين إجباريتين ناقصين. اتجرب في container أوبونتو 24.04 بالمثال محفوظ في [[d.sh]].

---

## ١. [[PORT="$__{PORT:-3000}"]]

اقراها من الشمال لليمين: هات [[PORT]]، و [[:-]] «لو فاضي أو مش متعرّف»، استخدم [[3000]]. والنتيجة بتتحفظ في PORT نفسه.

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ d.sh هو المثال، والقيمتين الإجباريين متبعتين عشان نوصل لسطر الطباعة)
$ DATABASE_URL=x BACKUP_PASSPHRASE=y bash d.sh
Starting on port 3000
$ DATABASE_URL=x BACKUP_PASSPHRASE=y PORT=8080 bash d.sh
Starting on port 8080
$ DATABASE_URL=x BACKUP_PASSPHRASE=y PORT= bash d.sh
Starting on port 3000
~~~

([[PORT=8080 bash d.sh]] يعني المتغير ده للأمر ده بس.)

---

## ٢. [[SSH_PORT="$__{SSH_PORT:-22}"]]

نفس الفكرة.

---

## ٣. [[: "$__{DATABASE_URL:?DATABASE_URL missing in .env}"]]

من جوه لبرة:

### [[$__{DATABASE_URL:?رسالة}]]

[[:?]] «لو فاضي أو مش متعرّف، اطبع الرسالة على stderr ووقف السكربت بـ exit code 1».

### الـ [[:]] اللي في أول السطر

[[:]] أمر بيعمل لا حاجة وبينجح. بس قبل ما أي أمر يتنفذ، bash بيفك الـ arguments بتاعته، وساعتها [[:?]] بتشتغل. فالسطر كله فحص بس من غير طباعة.

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ bash d.sh; echo "exit=$?"
d.sh: line 3: DATABASE_URL: DATABASE_URL missing in .env
exit=1
~~~

اسم الملف، ورقم السطر، واسم المتغير، ورسالتك. و [[echo $?]] = 1، و «Starting» مااتطبعتش.

---

## ٤. [[: "$__{BACKUP_PASSPHRASE:?run: openssl rand -base64 32}"]]

نفس الفحص، والرسالة بتقول لليوزر يعمل القيمة إزاي:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ DATABASE_URL=x bash d.sh; echo "exit=$?"
d.sh: line 4: BACKUP_PASSPHRASE: run: openssl rand -base64 32
exit=1
~~~

---

## ٥. [[echo "Starting on port $PORT"]]

بتوصل هنا بس لو الفحصين عدّوا: [[DATABASE_URL=x BACKUP_PASSPHRASE=y PORT=8080 bash d.sh]] طبعت [[Starting on port 8080]] و exit code 0:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ DATABASE_URL=x BACKUP_PASSPHRASE=y PORT=8080 bash d.sh; echo "exit=$?"
Starting on port 8080
exit=0
~~~

---

## النقطتين بتفرق

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ V=""; echo "[$__{V:-def}] [$__{V-def}]"
[def] []
$ unset V; echo "[$__{V:-def}] [$__{V-def}]"
[def] [def]
~~~

من غير [[:]] القيمة الافتراضية بتشتغل بس لو المتغير مش متعرّف خالص، والفاضي بيفضل فاضي. وعلى سيرة الإخوات:

| الكتابة | لو فاضي | المتغير نفسه |
|---|---|---|
| [[$__{V:-x}]] | استخدم x هنا | مبيتغيرش (جربناها: فضل فاضي) |
| [[$__{V:=x}]] | استخدم x واحفظها | بقى [[x]] |
| [[$__{V:?msg}]] | وقّف السكربت | — |
| [[$__{V:?}]] | وقّف برسالة جاهزة | [[V: parameter null or not set]] |

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob)
$ V=""; echo "[$__{V:-x}]"; echo "V=[$V]"
[x]
V=[]
$ V=""; echo "[$__{V:=x}]"; echo "V=[$V]"
[x]
V=[x]
$ bash -c 'V=""; : "$__{V:?}"'
bash: line 1: V: parameter null or not set
~~~

---

## الحل: مع [[set -u]]

[[set -u]] بيوقف السكربت لو استخدمت متغير مش متعرّف:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر bob؛ m.sh من غير قيمة افتراضية، و m2.sh هو الحل)
$ cat m.sh; bash m.sh; echo "exit=$?"
#!/usr/bin/env bash
set -u
echo "$MISSING"
echo "after"
m.sh: line 3: MISSING: unbound variable
exit=1
$ cat m2.sh; bash m2.sh; echo "exit=$?"
#!/usr/bin/env bash
set -u
echo "$__{MISSING:-none}"
: "$__{MISSING:?حط MISSING}"
echo "after"
none
m2.sh: line 4: MISSING: حط MISSING
exit=1
$ MISSING=x bash m2.sh
x
after
~~~

ومع [[MISSING=x bash m2.sh]] كله عدّى: [[x]] وبعدها [[after]].

---

## [[$__{VAR:+word}]] و [[$__{!prefix*}]]

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ debug=1; echo "args:$__{debug:+ --verbose}"; unset debug; echo "args:$__{debug:+ --verbose}"
args: --verbose
args:
ali@lab:~/x$ name=""; echo "[$__{name:+set}] [$__{name+set}]"
[] [set]
ali@lab:~/x$ APP_PORT=80; APP_HOST=lab; APP_ENV=prod; echo $__{!APP_*}
APP_ENV APP_HOST APP_PORT
ali@lab:~/x$ for v in $__{!APP_@}; do echo "$v=$__{!v}"; done
APP_ENV=prod
APP_HOST=lab
APP_PORT=80
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[$__{debug:+ --verbose}]] | عكس [[:-]]: لو المتغير **فيه قيمة** حط الكلمة دي، وإلا ولا حاجة. مثالي لـ flag اختياري: [[curl $__{TOKEN:+-H "Authorization: Bearer $TOKEN"}]] |
| [[$__{name+set}]] | من غير [[:]] بيسأل «متعرّف؟» بس، حتى لو فاضي: [[name=""]] نجح مع [[+]] وفشل مع [[:+]] |
| [[$__{!APP_*}]] | أسامي كل المتغيرات اللي بتبدأ بـ [[APP_]] (مترتبة). مفيد تطبع إعدادات تطبيق |
| [[$__{!APP_@}]] مع [[$__{!v}]] | نفس الحاجة كـ كلمات منفصلة في [[for]]، و [[$__{!v}]] = قيمة المتغير اللي اسمه جوه [[v]] |

## الخلاصة

~~~text
$__{V:-x}     إعداد اختياري: لو ناقص خد x
$__{V:?msg}   إعداد إجباري: لو ناقص وقّف واطبع msg
: "..."     سطر فحص بس
الأسرار     :? دايمًا، مفيش قيمة افتراضية لسر
~~~

ونفس الكتابة في zsh و docker-compose.yml.`,
          lines: [
            R`لو [[PORT]] مش متعرّف أو فاضي خد [[3000]]، ولو له قيمة سيبها. كده تقدر تغيّره من برّه من غير ما تعدّل السكربت: [[PORT=8080 ./start.sh]]. والـ [[:]] قبل الشرطة هي اللي بتخلي القيمة الفاضية تتعامل كأنها مش موجودة.`,
            R`نفس الفكرة لبورت SSH: الافتراضي 22، وسيرفر غيّر بورته يشغّل السكربت بـ [[SSH_PORT=2222]] قبله. القيم الافتراضية دي بتخلي السكربت يشتغل على طول في الحالة العادية.`,
            R`[[:]] أمر مبيعملش أي حاجة وبينجح دايمًا؛ شغلته هنا إنه يجبر bash يفك اللي بعده. و [[:?]] معناها لو [[DATABASE_URL]] فاضي أو مش موجود، اطبع الرسالة على stderr واقفل السكربت بكود 1، قبل ما أي أمر يشتغل بإعداد ناقص. علامات التنصيص بتمنع الشيل يقسّم القيمة لو فيها مسافات أو [[*]].`,
            R`نفس الفحص للباسورد، بس الرسالة بتقول لليوزر يعمله إزاي: [[openssl rand -base64 32]] بيطلّع ٣٢ بايت عشوائي كنص. رسالة error بتقول الحل بتوفّر وقت على اللي هيشغّل السكربت.`,
            R`لو السكربت وصل للسطر ده يبقى كل المتغيرات الإجبارية موجودة. بيطبع [[3000]] أو القيمة اللي اتبعتت.`
          ],
          sol: R`النسخة الأولى بتقف وتطبع [[line 3: MISSING: unbound variable]] ومش بتكمّل، و [[echo $?]] = 1. التانية [[echo "$__{MISSING:-none}"]] بتطبع [[none]] وتكمّل عادي، لأن القيمة الافتراضية بتمنع [[set -u]] يعترض. التالتة بتوقف برسالتك انت: [[line 4: MISSING: حط MISSING]] و exit 1.

جرّب بعدها [[MISSING=x bash script.sh]]: كله يعدّي والسطر التاني يطبع [[x]]. الفرق المهم: [[:-]] بيدّي قيمة لو المتغير ناقص ويكمّل، و [[:?]] بيوقف كل حاجة؛ استخدم التاني للحاجات اللي مينفعش السكربت يشتغل من غيرها، زي باسورد الداتابيز.`,
          solCode: R`#!/usr/bin/env bash
set -u
echo "$__{MISSING:-none}"
: "$__{MISSING:?حط MISSING}"
echo "after"`,
          ref: [
            { t: R`bash(1): Parameter Expansion (:- و - و :? و :=)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: Parameter Expansion`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" },
          ],
          pre: [
            "bash/VAR=value",
            "bash/set -a و .env",
          ],
        },
        {
          cmd: "envsubst",
          title: "املى template من متغيرات البيئة",
          desc: R`بيقرا ملف فيه [[$__{VAR}]] ويبدّلها بقيمها من البيئة. دايمًا اديله قايمة المتغيرات اللي يلمسها بس، وإلا هيبدّل أي [[$...]] في الملف، حتى لو جزء من كود JavaScript أو إعداد Nginx، ويحط مكانها فراغ.`,
          example: R`export APP_URL=http://app:8080 CHAT_ID=12345
envsubst '$__{APP_URL} $__{CHAT_ID}' < templates/flow.json > out/flow.json
grep -oE '\$\{[A-Z_]+\}' out/flow.json | sort -u
DOMAIN=example.com envsubst '$__{DOMAIN}' < nginx/site.conf.tpl > nginx/site.conf`,
          try: R`اعمل ملف فيه سطر [[Hello $__{NAME}]] وسطر [[const x = $__{y}]]، وجرّب [[NAME=Ali envsubst < f]] من غير قايمة، وبعدين [[NAME=Ali envsubst '$__{NAME}' < f]]، وقارن السطر التاني.`,
          practice: [
            { lvl: 'سريع', t: R`[[echo 'Hi $__{NAME}' | NAME=Ali envsubst]]`, done: R`بيطبع [[Hi Ali]]. لاحظ الـ single quotes: هي اللي منعت الشيل يفك [[$__{NAME}]] قبل ما envsubst يشوفه.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04 + gettext-base، والسطر التاني بـ double quotes للمقارنة)
$ echo 'Hi $__{NAME}' | NAME=Ali envsubst
Hi Ali
$ echo "Hi $__{NAME}" | NAME=Ali envsubst
Hi 
~~~

**ليه كده:** في السطر الأول الـ single quotes خلّت [[$__{NAME}]] يوصل لـ [[envsubst]] زي ما هو، و [[NAME=Ali]] قبل [[envsubst]] حطت المتغير في environment بتاعه هو، فبدّله. في التاني الـ double quotes خلّت الشيل نفسه يفك [[$__{NAME}]] قبل ما يبدأ أي حاجة، و [[NAME]] مش موجود في الشيل، فوصل [[Hi ]] بس، و envsubst مالقاش حاجة يبدّلها.

**الغلطة الشائعة:** تكتب الـ template بـ [[cat <<EOF]] (من غير تنصيص الـ EOF): الشيل بيفك كل [[$]] وقت الكتابة، فالملف بيتكتب فاضي من المتغيرات. للـ templates استخدم [[<<'EOF']].

~~~text اتشغّل فعلًا (نفس الشيل)
$ cat > t1.tpl <<EOF
Hi $__{NAME}
EOF
cat t1.tpl | cat -A
Hi $
~~~` },
            { lvl: 'تطبيق', t: R`template لـ Nginx: سطر [[server_name $__{DOMAIN};]] وسطر [[proxy_set_header Host $host;]]. شغّل [[DOMAIN=example.com envsubst < site.tpl]] مرة من غير قايمة، ومرة بـ [['$__{DOMAIN}']].`, done: R`من غير قايمة [[$host]] بيختفي والسطر يبقى [[proxy_set_header Host ;]] (إعداد بايظ). وبالقايمة [[$host]] بيفضل زي ما هو، و [[grep -c '\$host' site.conf]] بيطبع 1.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04 + gettext-base)
$ cat site.tpl
server {
    server_name $__{DOMAIN};
    location / {
        proxy_set_header Host $host;
    }
}
$ DOMAIN=example.com envsubst < site.tpl
server {
    server_name example.com;
    location / {
        proxy_set_header Host ;
    }
}
$ DOMAIN=example.com envsubst '$__{DOMAIN}' < site.tpl > site.conf; cat site.conf
server {
    server_name example.com;
    location / {
        proxy_set_header Host $host;
    }
}
$ grep -c '\$host' site.conf
1
~~~

**ليه كده:** [[envsubst]] من غير قايمة بيبدّل أي [[$كلمة]] في الملف، و [[$host]] بتاع Nginx (متغير بيحطه Nginx وقت كل request) مش موجود في الـ environment، فبقى فاضي: [[proxy_set_header Host ;]]، إعداد بايظ. القايمة [['$__{DOMAIN}']] بتقول «بدّل ده بس»، فـ [[$host]] فضل، و [[grep -c]] لقاه في سطر واحد.

**الغلطة الشائعة:** تكتب القايمة بـ double quotes [["$__{DOMAIN}"]]: الشيل هيفكها لـ [[example.com]] قبل ما envsubst يشوفها، فالقايمة مبقتش فيها اسم متغير، و envsubst مش هيبدّل حاجة.

~~~text اتشغّل فعلًا (نفس الملف)
$ DOMAIN=example.com; DOMAIN=example.com envsubst "$__{DOMAIN}" < site.tpl | grep server_name
    server_name $__{DOMAIN};
~~~` },
            { lvl: 'تحدي', t: R`املى template من [[.env]]: [[set -a; . ./.env; set +a]] (الدرس اللي فات)، وبعدين [[envsubst '$__{APP_URL} $__{PORT}' < app.tpl > app.conf]]، واتأكد مفيش متغير اتنسى: [[grep -cF '$__{' app.conf]] ([[-F]] = النص زي ما هو مش regex).`, done: R`لو فيه متغير في الـ template مش في القايمة بيفضل زي ما هو، و [[grep -cF]] بيطبع عدد السطور اللي فيها [[$__{]] (أكبر من 0) فتعرف إنك نسيته. ولما القايمة تبقى كاملة بيطبع [[0]] والكود 1 (مفيش تطابق).`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04 + gettext-base: القايمة ناقصة TOKEN، وبعدين كاملة)
$ cat app.env app.tpl
APP_URL=http://app:8080
PORT=3000
TOKEN=abc
url = $__{APP_URL}
port = $__{PORT}
token = $__{TOKEN}
$ set -a; . ./app.env; set +a; envsubst '$__{APP_URL} $__{PORT}' < app.tpl > app.conf; cat app.conf
url = http://app:8080
port = 3000
token = $__{TOKEN}
$ grep -c '\$\{' app.conf; echo "exit=$?"
grep: Unmatched \{
exit=2
$ grep -cF '$__{' app.conf; echo "exit=$?"
1
exit=0
$ envsubst '$__{APP_URL} $__{PORT} $__{TOKEN}' < app.tpl > app.conf; cat app.conf; grep -cF '$__{' app.conf; echo "exit=$?"
url = http://app:8080
port = 3000
token = abc
0
exit=1
~~~

**ليه كده:** [[set -a]] عمل export لكل اللي في [[app.env]]، و envsubst بدّل اللي في القايمة بس. [[TOKEN]] مش في القايمة ففضل [[$__{TOKEN}]] زي ما هو. و [[grep -cF '$__{']] عدّه: سطر واحد والكود 0 (لقى). لما زودناه في القايمة طبع 0 والكود 1: مفيش ولا [[$__{]] فاضل. السطر ده هو الفحص اللي يتحط في آخر أي سكربت بيملى template.

**الغلطة اللي حصلت:** الفحص كان مكتوب في التمرين الأول [[grep -c '\$\{' app.conf]]، وطلع [[grep: Unmatched \{]] والكود 2 في الحالتين، يعني الفحص عمره ما كان هيقول حاجة. السبب إن [[grep]] من غير [[-E]] بيستخدم basic regex، وفيه [[\{]] معناها «بداية عدد تكرار» زي [[a\{3\}]]، مش القوس نفسه. الحل [[-F]]: النص يتدوّر عليه زي ما هو من غير أي regex، فـ [[$__{]] حرفين عاديين. (في درس الـ envsubst [[grep -oE '\$\{[A-Z_]+\}']] سليم، لأن في الـ extended regex [[\{]] معناها القوس نفسه.)

**الغلطة الشائعة:** تعتمد على [[grep -c]] من غير ما تفهم الكود: 0 تطابق = كود 1. لو السكربت فيه [[set -e]] والعدد في متغير، السطر ده لوحده هيوقف السكربت في الحالة السليمة من غير أي رسالة (تحت: [[left:]] و [[done]] متطبعوش والكود 1). اكتبه [[if grep -qF '$__{' app.conf; then ... fi]] أو زوّد [[|| true]].

~~~text اتشغّل فعلًا (سكربت فيه set -e والقايمة كاملة)
$ cat chk.sh
#!/usr/bin/env bash
set -e
envsubst '$__{APP_URL} $__{PORT} $__{TOKEN}' < app.tpl > app.conf
N=$(grep -cF '$__{' app.conf)
echo "left: $N"
echo done
$ bash chk.sh; echo "exit=$?"
exit=1
~~~` },
          ],
          mac: ["diff", "مش موجود افتراضيًا: [[brew install gettext]]. وعلى أوبونتو لو ناقص: [[sudo apt install gettext-base]]."],
          deep: {
            why: "عندك ملف إعدادات أو workflow عايزه في git، بس فيه قيم بتختلف من سيرفر للتاني، أو أسرار متتحطش في git. الحل: template فيه أماكن فاضية زي [[$__{APP_URL}]]، وسكربت يملاها وقت الديبلوي من .env.",
            how: R`[[envsubst]] (من environment substitute) بيقرا من الـ stdin، وأي [[$VAR]] أو [[$__{VAR}]] يلاقيه بيبدّله بقيمته من متغيرات البيئة، ويطبع النتيجة. لو المتغير مش موجود بيحط مكانه فراغ، من غير أي تحذير.

وده الخطر: ملف JSON لـ workflow ممكن يكون جواه كود JavaScript فيه template strings، وإعداد Nginx مليان [[$host]] و [[$remote_addr]]. [[envsubst]] من غير قايمة هيمسحهم كلهم.

الـ argument الأول هو «القايمة البيضا»: [[envsubst]] مش هيلمس غير المتغيرات المكتوبة فيها. والـ single quotes حواليها مهمة، عشان الشيل ميفكش المتغيرات قبل ما توصل لـ envsubst.

وبما إنه بيقرا متغيرات البيئة بس، المتغير لازم يكون [[export]]، أو متحمّل بـ [[set -a]]، أو مكتوب قبل الأمر نفسه زي السطر الأخير في المثال.

وسطر الـ [[grep]] بعده فحص أمان: لو فيه placeholder في الـ template ومش في القايمة، هيفضل زي ما هو في الناتج، والـ grep بيطلّعهولك قبل ما ترفع ملف ناقص.`,
            when: "إعدادات Nginx أو workflows أو ملفات YAML بتتولد وقت الديبلوي من .env. وصورة nginx الرسمية بتعمل نفس الحكاية لوحدها مع أي ملف [[.template]] في [[/etc/nginx/templates]].",
            mistakes: R`[[envsubst]] من غير قايمة على إعداد Nginx، فتلاقي [[proxy_set_header Host ;]] فاضية و Nginx يرفض يقوم. والقايمة بين double quotes، فالشيل يفكها الأول وتوصل فاضية. و [[envsubst < a > a]] لنفس الملف بيفضّيه قبل ما يتقري. وفي مشروع حقيقي، الـ grep اللي بيدوّر على placeholders فاضلة كان بيطبع تحذير بس ويكمّل الاستيراد، الأحسن يوقف بـ [[exit 1]].`
          },
          teach: R`## الفكرة

[[envsubst]] بيقرا نص، ويبدّل أي [[$__{VAR}]] جواه بقيمته من متغيرات البيئة، ويطبع النتيجة. المثال بيملا template لـ JSON وواحد لـ Nginx. اتجرب في container أوبونتو 24.04 جديد كـ root؛ الأمر مكانش في الصورة فسطّبناه من باكدج [[gettext-base]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ command -v envsubst || echo "envsubst: not installed"
envsubst: not installed
$ apt-get update -qq > /dev/null && apt-get install -y -qq gettext-base > /dev/null 2>&1; command -v envsubst
/usr/bin/envsubst
~~~

ودي الملفات اللي جربنا عليها:

~~~text templates/flow.json
{"url": "$__{APP_URL}/hook", "chat": "$__{CHAT_ID}", "code": "const u = $__bt$__{user}$__bt", "token": "$__{BOT_TOKEN}"}
~~~

~~~text nginx/site.conf.tpl
server_name $__{DOMAIN};
proxy_set_header Host $host;
~~~

---

## ١. [[export APP_URL=http://app:8080 CHAT_ID=12345]]

[[export]] بيعمل متغيرين ويخليهم متغيرات بيئة. ليه لازم؟ envsubst برنامج منفصل، وبيشوف البيئة بس:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ LOCALV=1; echo 'v=$LOCALV' | envsubst
v=
~~~

---

## ٢. [[envsubst '$__{APP_URL} $__{CHAT_ID}' < templates/flow.json > out/flow.json]]

| الحتة | معناها |
|---|---|
| [['$__{APP_URL} $__{CHAT_ID}']] | القايمة: بدّل دول بس، بين single quotes |
| [[< templates/flow.json]] | خد المدخلات من الملف ده |
| [[> out/flow.json]] | اكتب الناتج في الملف ده |

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ export APP_URL=http://app:8080 CHAT_ID=12345
$ envsubst '$__{APP_URL} $__{CHAT_ID}' < templates/flow.json > out/flow.json
$ cat out/flow.json
{"url": "http://app:8080/hook", "chat": "12345", "code": "const u = $__bt$__{user}$__bt", "token": "$__{BOT_TOKEN}"}
$ envsubst --variables '$__{APP_URL} $__{CHAT_ID}'
APP_URL
CHAT_ID
~~~

الاتنين اللي في القايمة اتبدلوا، وكود الـ JavaScript و [[BOT_TOKEN]] فضلوا زي ما هم. و [[envsubst --variables '$__{APP_URL} $__{CHAT_ID}']] بيطبع الأسامي اللي هيفهمها من القايمة: [[APP_URL]] و [[CHAT_ID]].

### ليه single quotes حوالين القايمة؟

بـ double quotes الشيل بيفك [[$__{APP_URL}]] لـ [[http://app:8080]] قبل ما envsubst يشوفها، فالقايمة بتوصله من غير أي اسم متغير، ومبيبدّلش حاجة:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root؛ في نفس الشيل بعد الـ export)
$ echo 'a=$__{APP_URL} b=$__{CHAT_ID}' | envsubst "$__{APP_URL}"
a=$__{APP_URL} b=$__{CHAT_ID}
~~~

---

## ٣. [[grep -oE '\$\{[A-Z_]+\}' out/flow.json | sort -u]]

فحص: فيه placeholder لسه فاضل؟

- [[-E]] regex موسّع، و [[-o]] (only matching) اطبع الحتة اللي طابقت بس مش السطر كله.
- [[\$]] و [[\{]] و [[\}]] الرموز نفسها حرفيًا (الـ backslash بيلغي معناها الخاص في الـ regex)، و [[A-Z_]] جوه أقواس مربعة يعني حرف كابيتال أو [[_]]، و [[+]] بعدها مرة أو أكتر.
- [[sort -u]] رتّب وشيل المكرر.

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ grep -oE '\$\{[A-Z_]+\}' out/flow.json | sort -u
$__{BOT_TOKEN}
~~~

نسينا BOT_TOKEN، والـ grep مسكه. و [[$__{user}]] مااتمسكش لأنه سمول، وده المقصود.

---

## ٤. [[DOMAIN=example.com envsubst '$__{DOMAIN}' < nginx/site.conf.tpl > nginx/site.conf]]

[[DOMAIN=example.com]] قبل الأمر = متغير بيئة للأمر ده بس، من غير export.

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ DOMAIN=example.com envsubst '$__{DOMAIN}' < nginx/site.conf.tpl > nginx/site.conf
$ cat nginx/site.conf
server_name example.com;
proxy_set_header Host $host;
~~~

---

## من غير قايمة

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root؛ تاني أمر على الـ JSON من غير قايمة)
$ DOMAIN=example.com envsubst < nginx/site.conf.tpl
server_name example.com;
proxy_set_header Host ;
$ envsubst < templates/flow.json
{"url": "http://app:8080/hook", "chat": "12345", "code": "const u = $__bt$__bt", "token": ""}
~~~

[[$host]] متغير بتاع Nginx مش موجود في البيئة، فـ envsubst حط مكانه فراغ من غير أي تحذير. ونفس الحكاية في الـ JSON: [[const u = $__bt$__bt]] و [["token": ""]].

وكمان [[envsubst < g > g]] على نفس الملف: الشيل بيفضّي [[g]] قبل ما envsubst يبدأ، والنتيجة ملف 0 بايت:

~~~text اتشغّل فعلًا (ubuntu:24.04 جديد، bash 5.2.21، root)
$ cp nginx/site.conf.tpl g; wc -c g
52 g
$ envsubst < g > g; wc -c g
0 g
~~~

---

## الخلاصة

| الكتابة | ليه |
|---|---|
| [[export VAR=...]] أو [[VAR=... envsubst]] | envsubst بيشوف البيئة بس |
| [[envsubst '$__{A} $__{B}']] | القايمة، بين single quotes |
| [[< template > output]] | اقرا من ملف واكتب في ملف تاني، مش نفس الملف |
| [[grep -oE '\$\{[A-Z_]+\}' output]] | اتأكد مفيش حاجة نسيتها |

وعلى الماك [[brew install gettext]] وبعدها نفس الكلام.`,
          lines: [
            R`[[export]] بيخلي المتغيرين متغيرات بيئة يشوفها أي برنامج يتشغّل بعدها. [[envsubst]] برنامج منفصل مش جزء من الشيل، فبيشوف البيئة بس: لو كتبت [[APP_URL=...]] من غير export، القيمة هتتبدّل بفاضي. و [[export]] واحدة ينفع تعرّف بيها كذا متغير.`,
            R`[[envsubst]] بيقرا الـ template من [[<]] ويكتب الناتج في [[>]]، والقايمة [['$__{APP_URL} $__{CHAT_ID}']] بتحدد المتغيرات اللي تتبدّل بس، وأي [[$]] تانية في الملف تفضل. الـ single quotes عشان الشيل ميبدّلهاش هو قبل ما توصل لـ envsubst. واكتب في ملف تاني دايمًا: لو [[>]] على نفس الملف، الشيل هيفضّيه قبل ما يتقري.`,
            R`[[-o]] بيطبع الحتة اللي اتطابقت بس مش السطر كله، و [[-E]] regex موسّع: [[\$\{]] حرفيًا، وبعدها اسم من حروف كابيتال و [[_]] (حرف واحد أو أكتر)، و [[\}]] القفلة. يعني أي placeholder لسه فاضل (متغير نسيت تحطه في القايمة). والـ pipe لـ [[sort -u]] بيرتب ويشيل التكرار. لو مطلعش حاجة، كله اتبدّل.`,
            R`[[DOMAIN=example.com]] قبل الأمر على طول بيحط المتغير في بيئة الأمر ده بس، من غير export ومن غير ما يفضل في الشيل. والقايمة فيها [[$__{DOMAIN}]] بس، وده مهم مع Nginx لأن ملفه مليان [[$host]] و [[$uri]]؛ من غير القايمة envsubst هيبدّلهم بفاضي والإعداد يبوظ.`
          ],
          sol: R`من غير قايمة: [[Hello Ali]] و [[const x = ]]، يعني envsubst بدّل [[$__{y}]] بقيمة فاضية لأن y مش متعرّف، وبوّظ السطر التاني. مع القايمة [[envsubst '$__{NAME}']]: [[Hello Ali]] و [[const x = $__{y}]] زي ما هي، لأنه بقى بيبدّل NAME بس.

وده بالظبط سبب القايمة مع ملفات زي nginx.conf (فيها [[$host]] و [[$remote_addr]]) أو كود JS فيه template literals. ولاحظ إن القايمة بين علامات تنصيص مفردة، عشان الشيل نفسه ميبدّلش [[$__{NAME}]] قبل ما envsubst يشوفها. ولو [[envsubst: command not found]]: [[sudo apt install gettext-base]]، أو [[brew install gettext]] على الماك.`,
          ref: [
            { t: R`envsubst(1)`, url: "https://man7.org/linux/man-pages/man1/envsubst.1.html" },
            { t: R`Ubuntu: باكدج gettext-base (فيه envsubst)`, url: "https://packages.ubuntu.com/noble/gettext-base" },
          ],
          pre: [
            "bash/set -a و .env",
            "bash/${VAR:-default}",
            "bash/grep",
          ],
        }
      ]
    }
]);
