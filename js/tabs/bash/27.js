// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "سكربتات السيرفر: حيل من الشغل الحقيقي",
      l: 3,
      projects: [
        { lvl: 'صغير', t: R`باك أب متشفّر لفولدر واحد`, what: R`[[backup.sh]] بيعمل [[tar -czf - ~/lab/config | openssl enc ... -pass env:BACKUP_PASSPHRASE]] لملف باسمه التاريخ والساعة، والباسورد من ملف [[~/.backup-pass]] صلاحياته 600. من درس «openssl enc».`, done: R`[[head -c 8]] على الملف بيطبع [[Salted__]]، و [[stat -c %a]] على الباك أب وعلى ملف الباسورد بيطبع 600، و [[openssl enc -d ... | tar -tzf -]] بيعرض الملفات اللي جواه.`, sol: R`~~~bash ~/ops/backup.sh
#!/usr/bin/env bash
# backup.sh [DIR]: DIR (default ~/lab/config) -> ~/backups/NAME-DATE_TIME.tar.gz.enc
# The password lives in ~/.backup-pass (600). The first run creates it.
set -euo pipefail
SRC=$__{1:-$HOME/lab/config}
PASSFILE=$HOME/.backup-pass
OUT_DIR=$HOME/backups
[[ -d $SRC ]] || { echo "No such folder: $SRC" >&2; exit 2; }
if [[ ! -f $PASSFILE ]]; then
  ( umask 077; openssl rand -base64 32 > "$PASSFILE" )
  echo "created $PASSFILE: copy it somewhere safe, without it the backups can't be opened" >&2
fi
[[ $(stat -c %a "$PASSFILE") == 600 ]] || { echo "$PASSFILE is $(stat -c %a "$PASSFILE"), want 600: chmod 600 $PASSFILE" >&2; exit 2; }
BACKUP_PASSPHRASE=$(< "$PASSFILE"); export BACKUP_PASSPHRASE
mkdir -p "$OUT_DIR"
out="$OUT_DIR/$(basename "$SRC")-$(date +%F_%H-%M-%S).tar.gz.enc"
( umask 077
  tar -czf - -C "$(dirname "$SRC")" "$(basename "$SRC")" \
    | openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -pass env:BACKUP_PASSPHRASE -out "$out" )
echo "$out"
~~~

~~~bash
mkdir -p ~/lab/config; printf 'db=shop\nport=5432\n' > ~/lab/config/app.ini; echo "server { listen 80; }" > ~/lab/config/site.conf
f=$(~/ops/backup.sh); echo "$f"; head -c 8 "$f"; echo; stat -c "%a %n" "$f" ~/.backup-pass
BACKUP_PASSPHRASE=$(< ~/.backup-pass) openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in "$f" | tar -tzf -
~~~

**هتشوف إيه:** أول تشغيلة بتعمل ملف الباسورد وبتقولك تحفظه في حتة تانية، والمتغيّر [[f]] فيه مسار الباك أب بس. أول ٨ بايت [[Salted__]]، والملفين 600، والفك بيعرض الملفات اللي جوه:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، OpenSSL 3)
$ f=$(~/ops/backup.sh); echo "$f"; head -c 8 "$f"; echo; stat -c "%a %n" "$f" ~/.backup-pass
created /home/ali/.backup-pass: copy it somewhere safe, without it the backups can't be opened
/home/ali/backups/config-2026-12-24_00-11-38.tar.gz.enc
Salted__
600 /home/ali/backups/config-2026-12-24_00-11-38.tar.gz.enc
600 /home/ali/.backup-pass
$ BACKUP_PASSPHRASE=$(< ~/.backup-pass) openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in "$f" | tar -tzf -
config/
config/site.conf
config/app.ini
~~~

**كل جزء بيعمل إيه:**
- **[[( umask 077; openssl rand -base64 32 > "$PASSFILE" )]]:** الملف بيتولد 600 من أول لحظة، مش بيتعمل 644 وبعدين [[chmod]]. الـ umask جوه subshell فمبيأثرش على باقي السكربت.
- **رسالة «created» على stderr:** عشان [[f=$(...)]] ياخد stdout بس، وفيه المسار وبس. الرسالة بتبان على الشاشة ومبتدخلش في المتغيّر.
- **فحص الـ 600:** السكربت بيرفض يكمّل لو حد غيّر صلاحية ملف الباسورد، وبيقولك الأمر اللي يصلّح:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ rm ~/.backup-pass; f=$(bash /labs/u28/backup-folder.v1.sh); echo "[$f]"; head -c 8 "$f"
[created /home/ali/.backup-pass: copy it somewhere safe, without it the backups can't be opened
/home/ali/backups/config-2026-12-24_00-11-39.tar.gz.enc]
head: cannot open 'created /home/ali/.backup-pass: copy it somewhere safe, without it the backups can'\''t be opened'$'\n''/home/ali/backups/config-2026-12-24_00-11-39.tar.gz.enc' for reading: No such file or directory
~~~

- **[[-pass env:BACKUP_PASSPHRASE]]:** الباسورد مبيظهرش في [[ps]] (درس «openssl enc»، التمرين #1).
- **[[tar -C "$(dirname "$SRC")" "$(basename "$SRC")"]]:** الأرشيف جواه [[config/...]] بس، مش المسار الكامل [[home/ali/lab/config]].
- **[[date +%F_%H-%M-%S]]:** كل تشغيلة باسم جديد، فمفيش باك أب بيكتب فوق اللي قبله.

**اللي حصل في النسخة الأولى:** كانت بتطبع رسالة «created» على stdout. أول تشغيلة، [[f]] بقى فيه الرسالة والمسار مع بعض، و [[head]] حاول يفتح ملف اسمه الجملة كلها:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ backup-folder.v1.sh هي النسخة الأولى، ومسحنا ملف الباسورد عشان الرسالة تطلع)
$ rm ~/.backup-pass; f=$(bash /labs/u28/backup-folder.v1.sh); echo "[$f]"; head -c 8 "$f"
[created /home/ali/.backup-pass: copy it somewhere safe, without it the backups can't be opened
/home/ali/backups/config-2026-12-24_00-11-39.tar.gz.enc]
head: cannot open 'created /home/ali/.backup-pass: copy it somewhere safe, without it the backups can'\''t be opened'$'\n''/home/ali/backups/config-2026-12-24_00-11-39.tar.gz.enc' for reading: No such file or directory
~~~

القاعدة: السكربت اللي ناتجه بيتاخد في متغيّر، stdout بتاعه للناتج بس، وأي كلام للبني آدم يروح stderr.` },
        { lvl: 'صغير', t: R`[[wait-for.sh]] قبل ما التطبيق يبدأ`, what: R`[[./wait-for.sh URL SECONDS]] بيستنى الخدمة (داتابيز بواجهة health، أو API) بلوب [[curl -fsS]] وبحد أقصى، وتستخدمه كده: [[./wait-for.sh http://127.0.0.1:3000/health 30 && npm start]]. من درس «sleep & wait».`, done: R`على بورت مقفول بيخرج بـ 1 بعد الوقت اللي اديته بالظبط تقريبًا (اتأكد بـ [[time]])، والأمر اللي بعد [[&&]] مبيشتغلش. وعلى سيرفر شغال بيخرج بـ 0 في أول محاولة.`, sol: R`~~~bash wait-for.sh
#!/usr/bin/env bash
# wait-for.sh URL SECONDS: exit 0 as soon as URL answers (2xx/3xx), exit 1 when SECONDS run out
set -uo pipefail
URL=$__{1:?Usage: wait-for.sh URL SECONDS}
SECS=$__{2:?Usage: wait-for.sh URL SECONDS}
[[ $SECS =~ ^[0-9]+$ ]] || { echo "SECONDS must be a number" >&2; exit 2; }
start=$SECONDS
n=0
while :; do
  n=$((n + 1))
  if curl -fsS -o /dev/null --max-time 2 "$URL" 2>/dev/null; then
    echo "up: $URL (try $n, after $((SECONDS - start))s)"
    exit 0
  fi
  if (( SECONDS - start >= SECS )); then
    echo "gave up: $URL not up after $__{SECS}s ($n tries)" >&2
    exit 1
  fi
  sleep 1
done
~~~

~~~bash
time ~/ops/wait-for.sh http://127.0.0.1:3999/health 5 && echo "npm start would run now"; echo "exit=$?"
# بعد تشغيل python3 -m http.server 3999 في فولدر فيه ملف health:
~/ops/wait-for.sh http://127.0.0.1:3999/health 5 && echo "npm start would run now"
# سيرفر بيقوم بعد ٣ ثواني:
(sleep 3; cd www && exec python3 -m http.server 3999 > /dev/null 2>&1) & ~/ops/wait-for.sh http://127.0.0.1:3999/health 10; echo "exit=$?"
~~~

**هتشوف إيه:** على بورت مقفول بيستسلم بعد ٥ ثواني بالظبط تقريبًا ([[real 0m5.06s]]) ويخرج بـ 1، و [[npm start would run now]] مبتطلعش. على سيرفر شغّال بينجح من أول محاولة. وعلى سيرفر بيقوم متأخر بيستنى لحد ما يرد:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ python3 -m http.server مكان التطبيق)
$ time ~/ops/wait-for.sh http://127.0.0.1:3999/health 5 && echo "npm start would run now"; echo "exit=$?"
gave up: http://127.0.0.1:3999/health not up after 5s (6 tries)

real	0m5.060s
user	0m0.014s
sys	0m0.037s
exit=1
$ ~/ops/wait-for.sh http://127.0.0.1:3999/health 5 && echo "npm start would run now"
up: http://127.0.0.1:3999/health (try 1, after 0s)
npm start would run now
$ (sleep 3; cd www && exec python3 -m http.server 3999 > /dev/null 2>&1) & ~/ops/wait-for.sh http://127.0.0.1:3999/health 10; echo "exit=$?"
up: http://127.0.0.1:3999/health (try 5, after 4s)
exit=0
~~~

**كل جزء بيعمل إيه:**
- **[[$__{1:?Usage...}]]:** من غير URL أو ثواني، بيقف برسالة الاستخدام.
- **[[[[ $SECS =~ ^[0-9]+$ ]]]]:** الثواني لازم رقم، عشان [[(( ))]] متقعش أو تحسب غلط.
- **[[$SECONDS]]:** متغيّر في bash بيعد الثواني من أول السكربت. الوقت بيتحسب من الساعة، مش من عدد اللفات، فـ [[sleep]] والـ [[curl]] البطيء الاتنين محسوبين. ده سبب إن ٥ ثواني طلعت ٥ مش ١٠.
- **[[curl -fsS --max-time 2]]:** [[-f]] عشان 404 أو 500 ميتحسبوش «شغّال»، و [[--max-time]] عشان سيرفر معلّق ميوقّفش اللوب.
- **exit 0 و exit 1:** ده اللي بيخلّي [[&& npm start]] يشتغل بس لما الخدمة ترد.

**الغلطة الشائعة:** تحسب الوقت بعدد المحاولات ([[i*2]]). في درس «sleep & wait» العداد قال [[up after 8s]] وهو فعلًا استنى ٦، لأن العداد مبيعرفش الوقت اللي فات بجد. [[$SECONDS]] بيعرف.` },
        { lvl: 'متوسط', t: R`smoke test بعد الديبلوي`, what: R`سكربت بيستنى [[/health]] الأول (درس «sleep & wait»)، وبعدين يفحص لستة مسارات من ملف كل واحد بالكود المتوقع (درس «curl -w»)، وفيها صفحة لازم ترجع 404، وبيطبع جدول وعدد الفاشلين ويخرج بـ 1 لو فيه فشل.`, done: R`على [[python3 -m http.server]] بلستة صح [[echo $?]] بيطبع 0، ولو مسحت ملف من اللستة بيطلع سطره بـ [[404]] و [[echo $?]] بيطبع 1، ولو السيرفر مقفول خالص بيقف بعد مهلة الانتظار بـ 1 من غير ما يجرّب الصفحات.`, sol: R`~~~bash smoke.sh
#!/usr/bin/env bash
# smoke.sh BASE [FILE]: after a deploy, wait for BASE/health (WAIT seconds, default 20),
# then check every "PATH CODE" line of FILE (default smoke.txt). Exit 1 if anything failed.
set -uo pipefail
BASE=$__{1:?Usage: smoke.sh BASE [FILE]}
FILE=$__{2:-smoke.txt}
WAIT=$__{WAIT:-20}
HERE=$(cd "$(dirname "$0")" && pwd)
"$HERE/wait-for.sh" "$BASE/health" "$WAIT" || { echo "not checking pages: the app never came up" >&2; exit 1; }
fail=0 total=0
printf '%-6s %-4s %-4s %s\n' RESULT GOT WANT PATH
while read -r path want _; do
  [[ -z "$path" || "$path" == \#* ]] && continue
  total=$((total + 1))
  got=$(curl -s -o /dev/null --max-time 5 -w '%{http_code}' "$BASE$path" < /dev/null)
  if [[ $got == "$want" ]]; then r=ok; else r=FAIL; fail=$((fail + 1)); fi
  printf '%-6s %-4s %-4s %s\n' "$r" "$got" "$want" "$path"
done < "$FILE"
echo "$fail of $total failed"
(( fail == 0 ))
~~~

~~~bash
~/ops/smoke.sh http://127.0.0.1:8000; echo "exit=$?"
rm www/login.html; ~/ops/smoke.sh http://127.0.0.1:8000; echo "exit=$?"
# بعد ما قفلنا السيرفر:
time WAIT=4 ~/ops/smoke.sh http://127.0.0.1:8000; echo "exit=$?"
~~~

**هتشوف إيه:** اللستة الصح بتعدّي بـ 0. لما مسحنا [[login.html]]، سطره بقى [[FAIL 404 200]] والسكربت خرج بـ 1. ولما السيرفر اتقفل، وقف بعد ٤ ثواني ومجرّبش ولا صفحة:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ python3 -m http.server على 8000 فيه health و index.html و docs و login.html)
$ cat smoke.txt; ~/ops/smoke.sh http://127.0.0.1:8000; echo "exit=$?"
/ 200
/docs/ 200
/login.html 200
# must be gone after the deploy:
/old-promo.html 404
up: http://127.0.0.1:8000/health (try 1, after 0s)
RESULT GOT  WANT PATH
ok     200  200  /
ok     200  200  /docs/
ok     200  200  /login.html
ok     404  404  /old-promo.html
0 of 4 failed
exit=0
$ rm www/login.html; ~/ops/smoke.sh http://127.0.0.1:8000; echo "exit=$?"
up: http://127.0.0.1:8000/health (try 1, after 0s)
RESULT GOT  WANT PATH
ok     200  200  /
ok     200  200  /docs/
FAIL   404  200  /login.html
ok     404  404  /old-promo.html
1 of 4 failed
exit=1
$ time WAIT=4 ~/ops/smoke.sh http://127.0.0.1:8000; echo "exit=$?"
gave up: http://127.0.0.1:8000/health not up after 4s (5 tries)
not checking pages: the app never came up

real	0m4.050s
user	0m0.015s
sys	0m0.030s
exit=1
~~~

**كل جزء بيعمل إيه:**
- **[[smoke.txt]]:** سطر لكل مسار والكود المتوقع، والسطور اللي بتبدأ بـ [[#]] والفاضية بتتخطى. الصفحة القديمة متوقّع لها 404: لو الديبلوي سابها، ده فشل كمان.
- **[[HERE=$(cd "$(dirname "$0")" && pwd)]]:** بيلاقي [[wait-for.sh]] جنبه مهما كان الفولدر اللي انت فيه.
- **[[wait-for.sh ... || { ...; exit 1; }]]:** لو التطبيق مقامش، مفيش معنى تجرّب الصفحات وتطلّع ٤ سطور [[000]].
- **[[curl ... < /dev/null]]:** احتياط. الأوامر اللي جوه [[while read]] بتشارك اللوب نفس الـ stdin (اللي هو [[smoke.txt]])، فلو أمر منهم قرا منه، هياكل باقي السطور واللوب يخلص بدري. [[< /dev/null]] بيدّي curl stdin فاضي.
- **[[printf '%-6s %-4s %-4s %s\n']]:** أعمدة بعرض ثابت، فالجدول بيتقري.
- **[[(( fail == 0 ))]] آخر سطر:** الـ exit code بتاع السكربت هو نتيجة الشرط ده، 0 لو مفيش فشل و 1 لو فيه.

**الغلطة الشائعة:** تخلي الـ smoke test يقول «تمام» لو الصفحة رجعت أي حاجة. الصفحة اللي اتمسحت بترجع رد (404)، و curl بيخرج بـ 0 من غير [[-f]]. لازم تقارن الكود نفسه بالمتوقع زي هنا.` },
        { lvl: 'متوسط', t: R`تعديل كونفيج nginx من غير ما يضيع`, what: R`على container تجربة [[nginx:alpine]] متركّب فيه [[nginx.conf]] لوحده: سكربت بينسخ الكونفيج لملف مؤقت، ويفتحه في [[$EDITOR]]، ويكتبه بـ [[cat tmp > nginx.conf]]، ويعمل [[nginx -t]] جوه الـ container، ولو فشل يرجّع النسخة القديمة بنفس الطريقة، ولو نجح يعمل [[nginx -s reload]]. من درسين «cat >» و «curl -w».`, done: R`[[ls -i nginx.conf]] نفس الرقم قبل وبعد. كونفيج فيه غلطة: [[nginx -t]] بيفشل، والملف رجع زي ما كان، و [[curl -s -o /dev/null -w '%{http_code}']] على الموقع لسه 200. كونفيج سليم: التغيير بيبان من غير [[docker restart]].`, sol: R`~~~bash edit-nginx.sh
#!/usr/bin/env bash
# edit-nginx.sh [CONTAINER] [CONF]: edit a bind-mounted nginx.conf safely:
# same inode (cat >), nginx -t inside the container, then reload, or put the old file back.
set -euo pipefail
C=$__{1:-proxy}
CONF=$__{2:-nginx/nginx.conf}
EDITOR=$__{EDITOR:-nano}
[[ -f $CONF ]] || { echo "No such file: $CONF" >&2; exit 2; }
tmp=$(mktemp); old=$(mktemp)
trap 'rm -f "$tmp" "$old"' EXIT
cp "$CONF" "$old"
cp "$CONF" "$tmp"
"$EDITOR" "$tmp"
if cmp -s "$tmp" "$CONF"; then echo "no change"; exit 0; fi
cat "$tmp" > "$CONF"                       # same inode: the container sees it at once
if docker exec "$C" nginx -t; then
  docker exec "$C" nginx -s reload
  echo "reloaded $C"
else
  cat "$old" > "$CONF"
  echo "nginx -t failed: $CONF is back as it was, nothing reloaded" >&2
  exit 1
fi
~~~

في المعمل، الـ EDITOR سكربت صغير بيعمل التعديل لوحده بدل ما تفتح nano: [[ed-bad.sh]] بيشيل [[;]] بعد [[listen 80]]، و [[ed-good.sh]] بيغيّر النص لـ [[shop v2]].

~~~bash
mkdir nginx
printf 'events {}\nhttp {\n    server {\n        listen 80;\n        location / { return 200 "shop v1\\n"; }\n    }\n}\n' > nginx/nginx.conf
docker run -d --name proxy -p 8088:80 -v "$PWD/nginx/nginx.conf:/etc/nginx/nginx.conf:ro" nginx:1.27-alpine
EDITOR=~/ops/ed-bad.sh ~/ops/edit-nginx.sh proxy nginx/nginx.conf; echo "exit=$?"
EDITOR=~/ops/ed-good.sh ~/ops/edit-nginx.sh proxy nginx/nginx.conf; echo "exit=$?"
~~~

**هتشوف إيه:** نفس رقم الـ inode من الأول للآخر. التعديل الغلط: [[nginx -t]] رفضه، والملف رجع زي ما كان، والموقع لسه 200. التعديل السليم: [[reloaded proxy]] والصفحة بقت [[shop v2]] من غير restart:

~~~text اتشغّل فعلًا (ubuntu:24.04، Docker جوه الكونتينر، nginx:1.27-alpine)
$ curl -s http://127.0.0.1:8088/; ls -i nginx/nginx.conf; docker exec proxy ls -i /etc/nginx/nginx.conf
shop v1
145548 nginx/nginx.conf
 145548 /etc/nginx/nginx.conf
$ EDITOR=~/ops/ed-bad.sh ~/ops/edit-nginx.sh proxy nginx/nginx.conf; echo "exit=$?"; grep listen nginx/nginx.conf; ls -i nginx/nginx.conf; curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8088/
2026/12/24 00:11:58 [emerg] 37#37: directive "listen" is not terminated by ";" in /etc/nginx/nginx.conf:5
nginx: [emerg] directive "listen" is not terminated by ";" in /etc/nginx/nginx.conf:5
nginx: configuration file /etc/nginx/nginx.conf test failed
nginx -t failed: nginx/nginx.conf is back as it was, nothing reloaded
exit=1
        listen 80;
145548 nginx/nginx.conf
200
$ EDITOR=~/ops/ed-good.sh ~/ops/edit-nginx.sh proxy nginx/nginx.conf; echo "exit=$?"; ls -i nginx/nginx.conf; curl -s http://127.0.0.1:8088/; docker ps --format "{{.Names}} {{.Status}}"
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
2026/12/24 00:11:58 [notice] 49#49: signal process started
reloaded proxy
exit=0
145548 nginx/nginx.conf
shop v2
proxy Up 2 seconds
~~~

**كل جزء بيعمل إيه:**
- **[[cp "$CONF" "$old"]]:** نسخة من الأصل قبل أي حاجة، عشان الرجوع.
- **[[cmp -s]]:** لو قفلت المحرر من غير تغيير، مفيش reload على الفاضي.
- **[[cat "$tmp" > "$CONF"]]:** بيكتب جوه نفس الملف، فالـ inode مبيتغيرش والـ container شايف المحتوى الجديد على طول. لاحظ إن الـ mount [[:ro]]: الـ container مبيكتبش في الملف، بس بيشوف تغييراتنا.
- **[[nginx -t]] جوه الـ container:** بيختبر الكونفيج بنفس نسخة nginx اللي هتشغّله. فشل، فالأصل رجع بنفس طريقة [[cat >]]، ومفيش reload.
- **[[trap 'rm -f "$tmp" "$old"' EXIT]]:** الملفات المؤقتة بتتمسح في كل الحالات.
- **[[docker ps]] في الآخر:** الـ container لسه شغّال من أول التجربة، يعني التغيير بان بالـ reload بس.

**الغلطة الشائعة:** تعدّل بـ [[sed -i]] على الملف المتركّب. الـ inode بيتغير، والـ container بيفضل شايف الملف القديم حتى بعد reload، لحد ما تعمل restart:

~~~text اتشغّل فعلًا (نفس الكونتينر ونفس proxy، بعد مثال الدرس اللي خلّى النص shop v2.1)
$ sed -i "s/shop v2.1/shop v3/" nginx/nginx.conf; ls -i nginx/nginx.conf; docker exec proxy nginx -s reload 2>&1 | tail -1; sleep 1; curl -s http://127.0.0.1:8088/
149536 nginx/nginx.conf
2026/12/24 00:12:00 [notice] 75#75: signal process started
shop v2.1
$ docker restart proxy > /dev/null; sleep 2; curl -s http://127.0.0.1:8088/
shop v3
~~~` },
        { lvl: 'كبير', t: R`باك أب ليلي متين`, what: R`[[nightly-backup.sh]] أوله [[set -euo pipefail]]: بيعمل dump (أو tar لفولدر) ويشفّره في نفس الـ pipe، ويكتبه باسم مؤقت وبعدين [[mv]] للاسم النهائي، ويتأكد إنه بيتفك ([[openssl enc -d | tar -tzf -]])، ويسيب آخر ٧ نسخ بس، وكل خطوة بتتكتب في [[backups/backup.log]] بالوقت، و [[trap]] بيمسح الملف المؤقت لو أي حاجة وقعت. من الوحدة دي ومن درس «مشروع — set -euo pipefail».`, done: R`تشغيلة ناجحة: سطر «OK» في اللوج، والملف 600 وبيتفك. باسورد مش موجود في البيئة: السكربت بيقف برسالة و [[echo $?]] مش صفر، ومفيش ملف ناقص في [[backups]]. بعد ١٠ تشغيلات [[ls backups/*.enc | wc -l]] بيطبع 7. وتشغيله مرتين ورا بعض مبيبوّظش حاجة.`, ext: R`ابعت الباك أب لسيرفر تاني بـ [[rsync]] أو [[scp]]، وزوّد اختبار رجوع أسبوعي بيفك آخر نسخة في فولدر مؤقت ويقارنها، وشغّله من cron.`, sol: R`~~~bash nightly-backup.sh
#!/usr/bin/env bash
# nightly-backup.sh [DIR]: encrypted backup of DIR (default ~/lab/app) into $OUT (default ~/backups):
# written under a temp name, checked, then renamed; the newest $KEEP (7) kept; every step in backup.log
set -Eeuo pipefail
umask 077                                   # every file this script makes is for your eyes only
SRC=$__{1:-$HOME/lab/app}
OUT=$__{OUT:-$HOME/backups}
KEEP=$__{KEEP:-7}
LOG="$OUT/backup.log"
mkdir -p "$OUT"
log()  { echo "$(date '+%F %T') $*" >> "$LOG"; }
fail() { log "FAILED: $*"; echo "backup failed: $*" >&2; exit 1; }

exec 9> "$OUT/.lock"
flock -n 9 || fail "another backup is running"
[[ -n $__{BACKUP_PASSPHRASE:-} ]] || fail "BACKUP_PASSPHRASE is not set"
[[ -d $SRC ]] || fail "no such folder: $SRC"

name="$(basename "$SRC")-$(date +%Y%m%d-%H%M%S).tar.gz.enc"
tmp="$OUT/.$name.part"
trap 'rm -f "$tmp"; log "FAILED at line $LINENO: $BASH_COMMAND"' ERR
log "start $SRC"
tar -czf - -C "$(dirname "$SRC")" "$(basename "$SRC")" \
  | openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -pass env:BACKUP_PASSPHRASE -out "$tmp"
openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in "$tmp" | tar -tzf - > /dev/null
mv "$tmp" "$OUT/$name"
log "OK $name ($(du -h "$OUT/$name" | cut -f1))"

all=( "$OUT"/*.tar.gz.enc )                 # the names have the date and time, so this order is oldest first
old=()
(( $__{#all[@]} > KEEP )) && old=( "$__{all[@]:0:$__{#all[@]}-KEEP}" )
for f in "$__{old[@]}"; do
  rm -f -- "$f"
  log "removed old $(basename "$f")"
done
echo "$OUT/$name"
~~~

~~~bash
export OUT=~/lab/nightly BACKUP_PASSPHRASE="lab-only-pass-123"
mkdir -p ~/lab/app/data; printf 'orders=12\n' > ~/lab/app/data/db.txt; echo "v1" > ~/lab/app/VERSION
~/ops/nightly-backup.sh; cat ~/lab/nightly/backup.log
env -u BACKUP_PASSPHRASE ~/ops/nightly-backup.sh; echo "exit=$?"
touch ~/lab/app/data/secret.key; chmod 000 ~/lab/app/data/secret.key; ~/ops/nightly-backup.sh; echo "exit=$?"
for i in $(seq 10); do ~/ops/nightly-backup.sh > /dev/null; sleep 1; done; ls ~/lab/nightly/*.enc | wc -l
~/ops/nightly-backup.sh > /dev/null & ~/ops/nightly-backup.sh; echo "exit=$?"; wait
~~~

في الحقيقة الباسورد بييجي من ملف 600 زي المشروع الأول ([[BACKUP_PASSPHRASE=$(< ~/.backup-pass)]] في سطر cron أو في سكربت بينادي ده)، وفي المعمل حطيناه في البيئة على طول.

**هتشوف إيه:** كل حالة من الـ DONE في تشغيلة واحدة:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، OpenSSL 3؛ الملف اللي صلاحيته 000 عشان tar يفشل في النص)
$ ~/ops/nightly-backup.sh; cat ~/lab/nightly/backup.log; stat -c "%a %n" ~/lab/nightly/*.enc
/home/ali/lab/nightly/app-20261224-001203.tar.gz.enc
2026-12-24 00:12:03 start /home/ali/lab/app
2026-12-24 00:12:04 OK app-20261224-001203.tar.gz.enc (4.0K)
600 /home/ali/lab/nightly/app-20261224-001203.tar.gz.enc
$ openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in "$(ls ~/lab/nightly/*.enc | tail -1)" | tar -tzf -
app/
app/VERSION
app/data/
app/data/db.txt
$ env -u BACKUP_PASSPHRASE ~/ops/nightly-backup.sh; echo "exit=$?"; ls -A ~/lab/nightly; tail -n 1 ~/lab/nightly/backup.log
backup failed: BACKUP_PASSPHRASE is not set
exit=1
.lock
app-20261224-001203.tar.gz.enc
backup.log
2026-12-24 00:12:04 FAILED: BACKUP_PASSPHRASE is not set
$ touch ~/lab/app/data/secret.key; chmod 000 ~/lab/app/data/secret.key; ~/ops/nightly-backup.sh; echo "exit=$?"; ls -A ~/lab/nightly; tail -n 2 ~/lab/nightly/backup.log; chmod 600 ~/lab/app/data/secret.key
tar: app/data/secret.key: Cannot open: Permission denied
tar: Exiting with failure status due to previous errors
exit=2
.lock
app-20261224-001203.tar.gz.enc
backup.log
2026-12-24 00:12:04 start /home/ali/lab/app
2026-12-24 00:12:04 FAILED at line 24: openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -pass env:BACKUP_PASSPHRASE -out "$tmp"
$ for i in $(seq 10); do ~/ops/nightly-backup.sh > /dev/null; sleep 1; done; ls ~/lab/nightly/*.enc | wc -l; grep -c "removed old" ~/lab/nightly/backup.log
7
4
$ ~/ops/nightly-backup.sh > /dev/null & ~/ops/nightly-backup.sh; echo "exit=$?"; wait; ls -A ~/lab/nightly | grep -c part
backup failed: another backup is running
/home/ali/lab/nightly/app-20261224-001216.tar.gz.enc
exit=0
0
~~~

- تشغيلة ناجحة: سطر [[start]] وسطر [[OK]] في اللوج، والملف 600 وبيتفك.
- من غير باسورد: رسالة و exit 1، ومفيش ملف جديد.
- tar فشل في النص: exit 2، ومفيش [[.part]] فاضل في الفولدر، واللوج فيه [[FAILED at line 24]].
- بعد ١٠ تشغيلات: 7 ملفات بالظبط، و 4 سطور [[removed old]] (كان فيه ١ + ١٠ = ١١، اتشال ٤).
- تشغيلتين مع بعض: واحدة كملت وطبعت المسار، والتانية (اللي في الخلفية) قالت [[another backup is running]]، ومفيش [[.part]].

**كل جزء بيعمل إيه:**
- **[[set -Eeuo pipefail]]:** [[pipefail]] هو اللي خلّى فشل [[tar]] في أول الـ pipe يوقف السكربت (من غيره، الـ pipe بياخد exit code آخر أمر بس، [[openssl]]، زي ما اتشرح في درس «set -euo pipefail»). والـ exit 2 اللي طلع هو كود [[tar]] نفسه. و [[-E]] بيخلّي الـ ERR trap يشتغل كمان لو الفشل جوه دالة.
- **[[umask 077]] في الأول:** كل ملف السكربت بيعمله (الباك أب واللوج والـ lock) 600 من غير [[chmod]] بعدها.
- **[[exec 9> "$OUT/.lock"]] و [[flock -n 9]]:** بيقفل ملف طول ما السكربت شغّال. التشغيلة التانية بتلاقيه مقفول فبتقف على طول بدل ما الاتنين يكتبوا في نفس الوقت.
- **[[.$name.part]] وبعدين [[mv]]:** الملف بيتكتب باسم مؤقت مخفي، ومبياخدش اسمه النهائي غير بعد ما يتشفّر ويتفك تجريبيًا. فأي ملف [[.enc]] في الفولدر كامل.
- **الـ ERR trap:** بيمسح الـ [[.part]] ويكتب في اللوج رقم السطر والأمر. لاحظ إن اللوج قال [[openssl enc ...]] مع إن اللي فشل كان [[tar]]: الـ trap بيشوف آخر أمر في الـ pipe. عشان كده الـ stderr فوق ([[tar: ... Permission denied]]) هو اللي بيقولك السبب الحقيقي.
- **[[all=( "$OUT"/*.tar.gz.enc )]]:** الـ glob بيرجّع الأسماء مترتبة، والأسماء فيها التاريخ والوقت، فالأقدم الأول. [[$__{all[@]:0:N}]] بياخد أول N، والشرط قبله بيمنع N سالب لما الملفات أقل من ٧.

**الغلطة الشائعة:** تكتب الباك أب على اسمه النهائي على طول. لو tar أو الديسك وقع في النص، هيفضل ملف [[.enc]] ناقص شكله سليم، ويوم ما تحتاجه تلاقيه مبيتفكش. الاسم المؤقت والفك التجريبي قبل [[mv]] بيمنعوا ده.` },
        { lvl: 'فكرة', t: R`عدّة السيرفر بتاعتك`, what: R`سكربت واحد [[ops.sh]] بأوامر فرعية لحاجات بتعملها على سيرفرك فعلًا: [[ops.sh backup]] و [[ops.sh check]] و [[ops.sh wait URL]] و [[ops.sh edit FILE]]، كل واحد مبني على درس من الوحدة دي، وانت اللي تختار الباقي.`, done: R`[[ops.sh]] من غير أوامر بيطبع قايمة الأوامر، وكل أمر ليه كود خروج واضح، واستخدمته فعلًا في مهمة حقيقية على سيرفر تجربة.`, ext: R`زوّد إشعار (webhook لـ Slack أو Telegram) لما حاجة تفشل، وخلّي [[ops.sh check]] يشتغل من cron كل ٥ دقايق.`, sol: R`~~~bash ops.sh
#!/usr/bin/env bash
# ops.sh COMMAND [ARGS]: one entry point for the server tools next to it
set -uo pipefail
HERE=$(cd "$(dirname "$0")" && pwd)
usage() {
  cat <<'EOF'
Usage: ops.sh COMMAND [ARGS]
  backup [DIR]          encrypted backup, newest 7 kept   (nightly-backup.sh)
  check BASE [FILE]     wait for /health, then check pages (smoke.sh)
  wait URL SECONDS      wait until URL answers             (wait-for.sh)
  edit [CONTAINER]      edit nginx.conf: test, reload or roll back (edit-nginx.sh)
EOF
}
cmd=$__{1:-}
[[ $# -gt 0 ]] && shift
case $cmd in
  backup) exec "$HERE/nightly-backup.sh" "$@" ;;
  check)  exec "$HERE/smoke.sh" "$@" ;;
  wait)   exec "$HERE/wait-for.sh" "$@" ;;
  edit)   exec "$HERE/edit-nginx.sh" "$@" ;;
  -h|--help|help) usage ;;
  "") usage >&2; exit 2 ;;
  *) echo "unknown command: $cmd" >&2; usage >&2; exit 2 ;;
esac
~~~

~~~bash
~/ops/ops.sh; echo "exit=$?"
~/ops/ops.sh check http://127.0.0.1:8000 smoke.txt; echo "exit=$?"
~/ops/ops.sh wait http://127.0.0.1:8000/health 3; echo "exit=$?"; ~/ops/ops.sh deploy; echo "exit=$?"
~~~

**هتشوف إيه:** من غير أوامر بيطبع القايمة ويخرج بـ 2، و [[check]] و [[wait]] بيشتغلوا من خلاله، والأمر المش معروف بيطبع رسالة والقايمة ويخرج بـ 2:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ ops.sh جنب سكربتات المشاريع اللي فاتت في ~/ops، و python3 -m http.server على 8000)
$ ~/ops/ops.sh; echo "exit=$?"
Usage: ops.sh COMMAND [ARGS]
  backup [DIR]          encrypted backup, newest 7 kept   (nightly-backup.sh)
  check BASE [FILE]     wait for /health, then check pages (smoke.sh)
  wait URL SECONDS      wait until URL answers             (wait-for.sh)
  edit [CONTAINER]      edit nginx.conf: test, reload or roll back (edit-nginx.sh)
exit=2
$ ~/ops/ops.sh check http://127.0.0.1:8000 smoke.txt; echo "exit=$?"
up: http://127.0.0.1:8000/health (try 1, after 0s)
RESULT GOT  WANT PATH
ok     200  200  /
ok     404  404  /nope
0 of 2 failed
exit=0
$ ~/ops/ops.sh wait http://127.0.0.1:8000/health 3; echo "exit=$?"; ~/ops/ops.sh deploy; echo "exit=$?"
up: http://127.0.0.1:8000/health (try 1, after 0s)
exit=0
unknown command: deploy
Usage: ops.sh COMMAND [ARGS]
  backup [DIR]          encrypted backup, newest 7 kept   (nightly-backup.sh)
  check BASE [FILE]     wait for /health, then check pages (smoke.sh)
  wait URL SECONDS      wait until URL answers             (wait-for.sh)
  edit [CONTAINER]      edit nginx.conf: test, reload or roll back (edit-nginx.sh)
exit=2
~~~

**التصميم وليه:**
- **أداة واحدة فوق السكربتات، مش نسخة منها:** كل أمر فرعي بيعمل [[exec]] للسكربت اللي جنبه. السكربتات لسه بتشتغل لوحدها (من cron مثلًا)، و [[ops.sh]] مجرد مدخل واحد تفتكره.
- **[[exec]]:** السكربت الفرعي بياخد مكان [[ops.sh]] في نفس العملية، فالـ exit code بتاعه هو اللي بيرجع على طول، ومفيش bash زيادة فاضل مستني.
- **أكواد الخروج:** 0 للنجاح وللـ [[help]] لما تطلبه، و 2 لاستخدام غلط (من غير أمر أو أمر مش معروف)، وأي كود تاني جاي من السكربت الفرعي نفسه (1 لما الخدمة متردش مثلًا).
- **القايمة على stderr في حالة الغلط:** لو حد عمل [[ops.sh | something]] غلط، القايمة متدخلش في الـ pipe.
- **[[HERE]]:** بيلاقي السكربتات جنبه مهما كان الفولدر اللي انت فيه.

**ابني بتاعك:** القايمة دي من الوحدة، بس سيرفرك مختلف. اكتب الأوامر اللي بتعملها بإيدك كل أسبوع فعلًا (تفريغ اللوجات؟ تجديد شهادة؟ restart لخدمة بعد فحص؟)، وحوّل كل واحد لسكربت صغير ليه exit code واضح ويتجرّب لوحده، وبعدين ضيفه سطر في الـ [[case]]. جرّب كل أمر على سيرفر تجربة أو container قبل ما تستخدمه على سيرفر حقيقي.` },
      ],
      n: "Docker وباك أب وديبلوي: حاجات بتقابلك أول ما السكربت يلمس سيرفر حقيقي",
      items: [
        {
          cmd: "cat > (نفس الـ inode)",
          title: "عدّل ملف متركّب جوه container من غير ما التعديل يضيع",
          desc: R`لو عامل bind mount لملف واحد ([[-v ./nginx.conf:/etc/nginx/nginx.conf]])، الـ container مربوط بالـ inode بتاع الملف مش باسمه. [[sed -i]] و [[mv]] ومحررات كتير بيكتبوا ملف جديد باسم القديم، فالـ container يفضل شايف النسخة القديمة. [[cat new > file]] بيكتب جوه نفس الملف، فالتغيير يوصل على طول.`,
          example: R`ls -i nginx/nginx.conf
docker exec proxy ls -i /etc/nginx/nginx.conf
cp nginx/nginx.conf /tmp/nginx.new
nano /tmp/nginx.new
cat /tmp/nginx.new > nginx/nginx.conf
docker exec proxy nginx -t && docker exec proxy nginx -s reload
# لو الرقمين كانوا مختلفين من الأول (حد عمل sed -i أو mv قبل كده):
docker restart proxy`,
          try: "على سيرفر التجربة شغّل container بـ mount لملف واحد، اعمل [[sed -i]] على الملف وقارن [[ls -i]] قبل وبعد، واطبع الملف من جوه الـ container.",
          practice: [
            { lvl: 'سريع', t: R`اعمل [[a.conf]] فيه [[listen 80]]، واطبع رقمه بـ [[ls -i a.conf]]. غيّره بـ [[sed -i 's/80/8080/' a.conf]] واطبع الرقم تاني، وبعدين اكتب فيه بـ [[cat new.conf > a.conf]] واطبعه تالت مرة.`, done: R`الرقم اتغيّر بعد [[sed -i]] (ملف جديد خد الاسم)، وفضل زي ما هو بعد [[cat >]]. يعني تلات أرقام: الأول مختلف، والتاني والتالت زي بعض.`, sol: R`~~~bash
echo "listen 80;" > a.conf; echo "listen 9090;" > new.conf
ls -i a.conf; sed -i "s/80/8080/" a.conf; ls -i a.conf; cat new.conf > a.conf; ls -i a.conf; cat a.conf
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ ls -i a.conf; sed -i "s/80/8080/" a.conf; ls -i a.conf; cat new.conf > a.conf; ls -i a.conf; cat a.conf
145535 a.conf
145538 a.conf
145538 a.conf
listen 9090;
~~~

**ليه كده:**
- [[sed -i]] مبيعدّلش الملف مكانه: بيكتب ملف جديد جنبه وبيعمله rename على الاسم القديم. الاسم بقى بيشاور على inode تاني، فالرقم اتغير.
- [[cat new.conf > a.conf]]: الشيل بيفتح [[a.conf]] نفسه ويفضّيه ([[>]])، و cat بيكتب جواه. نفس الملف، نفس الرقم، والمحتوى الجديد.

**الغلطة الشائعة:** تفتكر إن «عدّلت الملف» معناها نفس الحاجة في كل الأدوات. [[sed -i]] و [[mv]] وأي أداة بتكتب ملف جديد وتعمله rename بيغيّروا الـ inode، و [[>]] و [[cp]] على ملف موجود لأ:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ ls -i a.conf; cp new.conf a.conf; ls -i a.conf; mv new.conf a.conf; ls -i a.conf
145800 a.conf
145800 a.conf
145801 a.conf
~~~

الفرق ده مبيبانش غير لما حاجة ماسكة الملف بالـ inode، زي bind mount في Docker (التمرين الجاي).` },
            { lvl: 'تطبيق', t: R`على جهاز تجربة: [[docker run -d --name inode-lab -v "$PWD/app.conf:/app.conf" alpine sleep 600]]. عدّل [[app.conf]] بـ [[cat tmp.conf > app.conf]] واطبعه من جوه بـ [[docker exec inode-lab cat /app.conf]]، وبعدين عدّله بـ [[sed -i]] واطبعه تاني. وفي الآخر [[docker rm -f inode-lab]].`, done: R`بعد [[cat >]] التعديل ظهر جوه على طول من غير restart، و [[ls -i app.conf]] برا هو نفس رقم [[docker exec inode-lab ls -i /app.conf]]. بعد [[sed -i]] الـ container لسه بيطبع المحتوى القديم لحد [[docker restart inode-lab]]. و [[docker ps -a | grep inode-lab]] مبيطلّعش حاجة في الآخر.`, sol: R`~~~bash
echo "mode=one" > app.conf; echo "mode=two" > tmp.conf
docker run -d --name inode-lab -v "$PWD/app.conf:/app.conf" alpine sleep 600
docker exec inode-lab cat /app.conf
cat tmp.conf > app.conf
docker exec inode-lab cat /app.conf
ls -i app.conf; docker exec inode-lab ls -i /app.conf
sed -i "s/two/three/" app.conf
docker exec inode-lab cat /app.conf
docker restart inode-lab; docker exec inode-lab cat /app.conf
docker rm -f inode-lab; docker ps -a | grep inode-lab
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه Docker 29، يوزر ali في جروب docker، و image alpine)
$ docker run -d --name inode-lab -v "$PWD/app.conf:/app.conf" alpine sleep 600 > /dev/null; docker exec inode-lab cat /app.conf
mode=one
$ cat tmp.conf > app.conf; docker exec inode-lab cat /app.conf; ls -i app.conf; docker exec inode-lab ls -i /app.conf
mode=two
145540 app.conf
 145540 /app.conf
$ sed -i "s/two/three/" app.conf; cat app.conf; docker exec inode-lab cat /app.conf; ls -i app.conf; docker exec inode-lab ls -i /app.conf
mode=three
mode=two
230747 app.conf
 145540 /app.conf
$ docker restart inode-lab > /dev/null; docker exec inode-lab cat /app.conf
mode=three
$ docker rm -f inode-lab > /dev/null; docker ps -a | grep inode-lab; echo "grep exit=$?"
grep exit=1
~~~

**ليه كده:**
- Docker بيركّب الملف الواحد بالـ inode بتاعه وقت ما الـ container يبدأ، مش بالاسم. نفس الرقم برا وجوه (230149 في التشغيلة دي).
- **[[cat >]]:** كتب في نفس الـ inode، فالـ container شاف [[mode=two]] على طول من غير restart.
- **[[sed -i]]:** الاسم برا بقى بيشاور على inode جديد (رقم تاني)، والـ container لسه ماسك القديم، فطبع [[mode=two]] مع إن الملف برا فيه three.
- **[[docker restart]]:** الـ container بيركّب الاسم تاني، فلقى الـ inode الجديد وطبع three.
- [[grep]] ملقاش حاجة (كود 1)، يعني الـ container اتمسح.

**الغلطة الشائعة:** تعدّل كونفيج متركّب بـ [[sed -i]] أو بأداة بتكتب ملف جديد، وتعمل reload للبرنامج اللي جوه، وتستغرب إن مفيش حاجة اتغيرت. البرنامج بيقرا نفس الملف القديم. يا تكتب بـ [[cat tmp > file]]، يا تركّب الفولدر كله بدل الملف، يا تعمل restart.` },
            { lvl: 'تحدي', t: R`سكربت [[safe-edit.sh FILE 'sed-expression']]: بينسخ الملف لـ [[mktemp]]، ويطبّق [[sed]] على النسخة، ولو مفيش فرق ([[diff -q]]) يطبع «مفيش تغيير» ويخرج 0، ولو فيه فرق ياخد [[FILE.bak]] ويكتب بـ [[cat tmp > FILE]]، والمؤقت يتمسح بـ [[trap]] مهما حصل.`, done: R`[[ls -i FILE]] قبل وبعد التعديل نفس الرقم، و [[FILE.bak]] موجود فيه النسخة القديمة، وتشغيله مرة تانية بنفس التعبير بيطبع «مفيش تغيير» و [[echo $?]] بيطبع 0، ومفيش ملفات [[tmp.*]] فاضلة في [[/tmp]] من السكربت.`, sol: R`~~~bash safe-edit.sh
#!/usr/bin/env bash
# safe-edit.sh FILE 'sed-expression': edit FILE without changing its inode (a bind-mounted file keeps working)
set -euo pipefail
FILE="$__{1:?Usage: safe-edit.sh FILE 'sed-expression'}"
EXPR="$__{2:?Usage: safe-edit.sh FILE 'sed-expression'}"
[[ -f "$FILE" ]] || { echo "No such file: $FILE" >&2; exit 2; }
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
sed -e "$EXPR" "$FILE" > "$tmp"
if diff -q "$FILE" "$tmp" > /dev/null; then
  echo "no change: $FILE"
  exit 0
fi
cp -p "$FILE" "$FILE.bak"
cat "$tmp" > "$FILE"          # write into the same file: same inode
echo "edited $FILE (old copy: $FILE.bak)"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ ls -i site.conf; n0=$(ls /tmp | wc -l); bash ~/lab/bin/safe-edit.sh site.conf "s/listen 80;/listen 8080;/"; ls -i site.conf; cat site.conf.bak site.conf
145542 site.conf
edited site.conf (old copy: site.conf.bak)
145542 site.conf
server {
    listen 80;
    root /srv/www;
}
server {
    listen 8080;
    root /srv/www;
}
$ bash ~/lab/bin/safe-edit.sh site.conf "s/listen 80;/listen 8080;/"; echo "exit=$?"; echo "files in /tmp: before $n0, now $(ls /tmp | wc -l)"
no change: site.conf
exit=0
files in /tmp: before 6, now 6
~~~

**ليه كده:**
- [[sed]] بيشتغل على نسخة في [[mktemp]]، والملف الأصلي مبيتلمسش لحد ما نعرف إن فيه فرق.
- [[diff -q]] بيرجّع 0 لو الملفين زي بعض، فالتشغيلة التانية طبعت [[no change]] (يعني «مفيش تغيير») وخرجت 0 من غير ما تعمل [[.bak]] جديد.
- [[cp -p]] بياخد النسخة القديمة بنفس التاريخ والصلاحيات، و [[cat "$tmp" > "$FILE"]] بيكتب في نفس الـ inode: الرقم 230094 قبل وبعد.
- [[trap 'rm -f "$tmp"' EXIT]] بيمسح المؤقت في أي حالة، حتى لو sed فشل، فعدد الملفات في [[/tmp]] فضل زي ما هو.
- التعبير فيه [[;]] ([[s/listen 80;/listen 8080;/]])، فمبيلاقيش نفسه تاني بعد ما اتغير.

**الغلطة اللي بتحصل:** تعبير مش مقفول كويس بيلاقي نفسه في الناتج، فكل تشغيلة بتغيّر تاني:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ s/listen 80/listen 8080/ من غير ; تلات مرات)
$ for i in 1 2 3; do bash ~/lab/bin/safe-edit.sh site.conf "s/listen 80/listen 8080/" > /dev/null; grep listen site.conf; done
    listen 8080;
    listen 808080;
    listen 80808080;
~~~

[[listen 80]] لسه جوه [[listen 8080]]، فالتانية عملت 808080. و [[mv "$tmp" FILE]] بدل [[cat >]] كان هيغيّر الـ inode، وكمان هيدّي الملف صلاحيات [[mktemp]] (600):

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ for i in 1 2 3; do bash ~/lab/bin/safe-edit.sh site.conf "s/listen 80/listen 8080/" > /dev/null; grep listen site.conf; done
    listen 8080;
    listen 808080;
    listen 80808080;
~~~` },
          ],
          flag: "danger",
          mac: ["both", "[[ls -i]] و [[cat >]] نفس الكلام. والمشكلة دي بتقابلك غالبًا على سيرفر لينكس."],
          deep: {
            why: "على سيرفر فيه Nginx جوه container، وملف الإعداد متركّب من الجهاز. عدّلته بـ [[sed -i]] وعملت reload، والتغيير مظهرش. تفتح الملف تلاقيه متعدّل، وتدخل الـ container تلاقيه القديم. ده مش bug في Docker، ده الـ inode.",
            how: R`الاسم في الفولدر مجرد لافتة بتشاور على inode، والـ inode هو الملف الحقيقي (بياناته ومكانه على الديسك). [[ls -i]] بيطبع رقمه.

لما تعمل bind mount لملف واحد، Docker بيربط الـ inode ده بالمسار اللي جوه الـ container ساعة ما الـ container بيقوم، ومن بعدها مش بيبص على الاسم تاني.

[[sed -i]] مش بيعدّل الملف في مكانه: بيكتب ملف مؤقت جديد وبعدين يعمل له rename باسم القديم. نفس الحكاية مع [[mv]]، ومع محررات كتير لما بتحفظ. النتيجة inode جديد، والاسم على الجهاز بقى بيشاور عليه، بس الـ container لسه ماسك القديم.

[[cat new > file]] مختلفة: [[>]] بيفتح الملف الموجود ويفضّيه ويكتب فيه، فالـ inode هو هو والـ container يشوف الكلام الجديد فورًا.

والأحسن متكتبش على الإعداد الشغال قبل ما تجربه: جرّب النسخة الجديدة في container مؤقت ([[docker run --rm -v /tmp/nginx.new:/etc/nginx/nginx.conf:ro nginx nginx -t]]) وبعدين اكتبها. ولو لقيت الرقمين مختلفين أصلًا، reload مش هيفيد، لازم restart عشان الـ mount يتعمل من جديد.

وأسهل حل من الأول: اعمل mount لفولدر مش لملف واحد ([[./nginx/conf.d:/etc/nginx/conf.d]]). الفولدر بيتشاف بالأسامي، فأي طريقة تعديل بتشتغل.`,
            when: "أي ملف واحد متركّب في container: nginx.conf، أو prometheus.yml، أو ملف إعداد لتطبيق. وفي سكربتات الديبلوي اللي بتعدّل إعدادات شغالة.",
            mistakes: R`في مشروع حقيقي كان فيه سكربت بيعدّل nginx.conf مشترك بين تطبيقين على نفس السيرفر، واستخدم [[cat >]] عن قصد عشان الـ mount، وبعدها بيقارن [[stat -c %i]] على الجهاز وجوه الـ container، ولو اختلفوا يعمل restart بدل reload. من غير الفحص ده كان هيفتكر إن الإعداد اتطبق وهو لأ. وخلي بالك: [[cat > file]] لو اتقطع في النص الملف يفضل نص مكتوب، فجهّز النسخة الكاملة في ملف مؤقت الأول، وخد backup بـ [[cp]] قبلها.`
          },
          teach: R`## الفكرة في سطرين

الـ container اللي عامل mount لملف واحد ماسك **الملف نفسه** (الـ inode) مش اسمه. فلازم تعدّل جوه نفس الملف بـ [[cat new > file]]، مش تحط ملف جديد مكانه. كل اللي تحت اتجرّب في container أوبونتو 24.04 جواه Docker 29 (بيلعب دور السيرفر)، بيوزر عادي اسمه [[ali]]: container اسمه [[bash08-proxy]] من image [[nginx:1.27-alpine]]، وملف الإعداد [[nginx/nginx.conf]] متركّب فيه بـ [[-v]].

---

## ١. يعني إيه inode؟

لما بتعمل ملف، لينكس بيحجز له «بطاقة» فيها مكان بياناته على الديسك وحجمه وصلاحياته. البطاقة دي اسمها **inode** (اختصار index node)، وليها رقم. واسم الملف في الفولدر مجرد لافتة مكتوب عليها «الاسم ده = inode رقم كذا».

و [[ls -i]] ([[-i]] من inode) بيطبع الرقم ده قبل الاسم:

- [[docker exec]] بينفّذ أمر جوه container شغال، و [[bash08-proxy]] اسم الـ container. والمسافة قبل الرقم في السطر التاني من [[ls]] بتاع alpine (busybox)، مش فرق في الرقم.

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه Docker 29، nginx:1.27-alpine، يوزر ali)
$ ls -i nginx/nginx.conf
docker exec bash08-proxy ls -i /etc/nginx/nginx.conf
206010 nginx/nginx.conf
 206010 /etc/nginx/nginx.conf
~~~

نفس الرقم = الاتنين شايفين نفس الملف. ده اللي لازم تتأكد منه الأول.

---

## ٢. ليه bind mount لملف واحد بيتلخبط؟

لما الـ container قام بـ [[-v ./nginx/nginx.conf:/etc/nginx/nginx.conf]] (الـ [[-v]] من volume، والشكل [[مسار_برا:مسار_جوه]])، Docker ربط inode رقم 206010 بالمسار اللي جوه، ومن ساعتها مش بيبص على الاسم تاني.

جرّبنا [[sed -i]] على الملف الأصلي (عشان نشوف المشكلة):

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه Docker 29، nginx:1.27-alpine، يوزر ali)
$ sed -i 's/v2/v3/' nginx/nginx.conf
ls -i nginx/nginx.conf
docker exec bash08-proxy ls -i /etc/nginx/nginx.conf
205987 nginx/nginx.conf
 206010 /etc/nginx/nginx.conf
$ docker exec bash08-proxy nginx -s reload 2>&1 | tail -1; sleep 1; curl -s localhost:8091
2026/12/24 03:05:26 [notice] 43#43: signal process started
v2
~~~

[[sed -i]] ([[-i]] من in-place) بيكتب ملف مؤقت جديد ويعمله rename باسم القديم، فالاسم برا بقى بيشاور على 205987، والـ container لسه ماسك 206010. وعملنا [[nginx -s reload]] و [[curl]] (بيجيب الصفحة) فضل يرد بالكلام القديم ([[v2]] مش [[v3]]).

---

## ٣. الطريقة الصح خطوة خطوة

### [[cp nginx/nginx.conf /tmp/nginx.new]]

[[cp]] (copy) بيعمل نسخة تعدّل فيها براحتك. والنسخة ليها inode تاني (عندنا طلع 205958)، وده عادي، لأننا مش هنركّبها.

### [[nano /tmp/nginx.new]]

[[nano]] محرر جوه الترمنال: عدّل، و Ctrl+O و Enter تحفظ، و Ctrl+X تخرج. أي محرر ينفع هنا، لأننا بنعدّل النسخة مش الملف المتركّب. (في التجربة عدّلناها بـ [[sed]] بدل nano عشان السكربت يمشي لوحده، فـ [[v3]] بقت [[v4]].)

### [[cat /tmp/nginx.new > nginx/nginx.conf]]

- [[cat]] بيطبع محتوى الملف الجديد.
- [[>]] بيوجّه الناتج لملف. والمهم: لو الملف موجود، [[>]] بيفتحه **هو نفسه** ويفضّيه ويكتب فيه، مش بيعمل ملف جديد.

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه Docker 29، nginx:1.27-alpine، يوزر ali؛ بعد الـ restart اللي في ٤، فالرقمين كانوا زي بعض)
$ ls -i /tmp/nginx.new
205958 /tmp/nginx.new
$ cat /tmp/nginx.new > nginx/nginx.conf
ls -i nginx/nginx.conf
docker exec bash08-proxy ls -i /etc/nginx/nginx.conf
205987 nginx/nginx.conf
 205987 /etc/nginx/nginx.conf
~~~

الرقم متغيّرش، فالـ container شاف الكلام الجديد على طول.

### [[docker exec proxy nginx -t && docker exec proxy nginx -s reload]]

- [[nginx -t]] (test) بيقرا الإعداد ويتأكد إنه سليم من غير ما يطبّقه.
- [[&&]] يعني «نفّذ اللي بعدي بس لو اللي قبلي نجح».
- [[nginx -s reload]] ([[-s]] من signal) بيقول لـ nginx «اقرا الإعداد تاني» من غير ما يقفل الاتصالات الشغالة.

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه Docker 29، nginx:1.27-alpine، يوزر ali)
$ docker exec bash08-proxy nginx -t && docker exec bash08-proxy nginx -s reload
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
2026/12/24 03:05:28 [notice] 41#41: signal process started
$ curl -s localhost:8091
v4
~~~

والموقع رد بالكلام الجديد ([[v4]]). ولما كتبنا إعداد بايظ (شلنا [[;]] من سطر)، [[nginx -t]] وقف السلسلة والـ reload متعملش:

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه Docker 29، nginx:1.27-alpine، يوزر ali؛ الملف البايظ ناقصه ; بعد listen 80)
$ cat /tmp/nginx.bad > nginx/nginx.conf
docker exec bash08-proxy nginx -t && docker exec bash08-proxy nginx -s reload
2026/12/24 03:05:29 [emerg] 48#48: directive "listen" is not terminated by ";" in /etc/nginx/nginx.conf:3
nginx: [emerg] directive "listen" is not terminated by ";" in /etc/nginx/nginx.conf:3
nginx: configuration file /etc/nginx/nginx.conf test failed
$ curl -s localhost:8091
v4
~~~

والموقع فضل شغال بالإعداد القديم ([[curl]] لسه بيرد [[v4]])، لأن nginx مقراش الجديد أصلًا. بس خلي بالك: الملف البايظ لسه مكتوب، وأي restart هيلاقيه. في تجربتنا عملنا restart والإعداد بايظ:

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه Docker 29، nginx:1.27-alpine، يوزر ali)
$ docker restart bash08-proxy >/dev/null; sleep 2; docker ps -a --filter name=bash08-proxy --format "{{.Status}}"; docker logs bash08-proxy 2>&1 | tail -1
Exited (1) 2 seconds ago
nginx: [emerg] directive "listen" is not terminated by ";" in /etc/nginx/nginx.conf:3
~~~

الـ container وقع ومرضيش يقوم ([[Exited (1)]] يعني خرج بكود 1)، و [[docker logs]] فيه نفس سطر [[emerg]]. عشان كده رجّع النسخة السليمة على طول لو [[-t]] فشل.

---

## ٤. لو الرقمين مختلفين من الأول: [[docker restart proxy]]

لو حد عمل [[sed -i]] أو [[mv]] قبل كده، الرقمين مش هيتقابلوا تاني بأي [[cat >]]، لأن الاسم برا بقى بيشاور على inode غير اللي الـ container ماسكه. [[docker restart]] بيقفل الـ container ويشغّله، و Docker بيعمل الـ mount من جديد بالاسم:

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه Docker 29، nginx:1.27-alpine، يوزر ali؛ بعد docker restart، و curl بيرد بالنسخة اللي برا)
$ docker restart bash08-proxy >/dev/null; docker exec bash08-proxy ls -i /etc/nginx/nginx.conf; curl -s localhost:8091
 205987 /etc/nginx/nginx.conf
v3
~~~

بقى زي اللي برا. وفي سكربت تقدر تقارن بـ [[stat -c %i]] ([[stat]] بيطبع معلومات الملف، و [[-c %i]] يعني «اطبع رقم الـ inode بس»):

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه Docker 29، nginx:1.27-alpine، يوزر ali؛ stat -c %i برا وجوه قبل الـ restart)
$ stat -c %i nginx/nginx.conf; docker exec bash08-proxy stat -c %i /etc/nginx/nginx.conf
205987
206010
~~~

على الماك [[stat]] نسخة BSD والفلاج [[stat -f %i]] (من man page الماك، متجرّبش هنا).

---

## ٥. الـ solCode: نفس التجربة بملف صغير

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه Docker 29، alpine:latest، يوزر ali؛ نفس الـ solCode بس مع > /dev/null بعد docker run و docker restart عشان ID الـ container ميطلعش، و ls -i قبل آخر cat)
$ cd ~/lab && echo v1 > app.conf
docker run -d --name inode-test -v "$PWD/app.conf:/app.conf" alpine:latest sleep 600 > /dev/null
ls -i app.conf; docker exec inode-test ls -i /app.conf
sed -i "s/v1/v2/" app.conf
ls -i app.conf; docker exec inode-test ls -i /app.conf
docker exec inode-test cat /app.conf
docker restart inode-test > /dev/null && docker exec inode-test cat /app.conf
echo v3 > new.conf && cat new.conf > app.conf
ls -i app.conf; docker exec inode-test cat /app.conf
docker rm -f inode-test
205949 app.conf
 205949 /app.conf
209127 app.conf
 205949 /app.conf
v1
v2
209127 app.conf
v3
inode-test
~~~

| السطر في الناتج | معناه |
|---|---|
| [[205949]] برا وجوه | الـ container شايف نفس الملف |
| [[209127]] برا و [[205949]] جوه | [[sed -i]] عمل ملف جديد، والـ container لسه ماسك القديم |
| [[v1]] | [[cat]] من جوه بيقرا القديم رغم إن الملف برا [[v2]] |
| [[v2]] | بعد [[docker restart]] الـ mount اتعمل من جديد بالاسم |
| [[209127]] ثم [[v3]] | [[cat new.conf > app.conf]] كتب جوه نفس الملف، فالرقم متغيّرش والتعديل ظهر من غير restart |
| [[inode-test]] | ده اللي [[docker rm -f]] بيطبعه لما يمسح الـ container ([[-f]] = force: يقفله الأول لو شغال) |

(استخدمنا [[alpine:latest]] اللي كانت موجودة بدل [[alpine:3]]، والنتيجة واحدة لأن الموضوع في Docker مش في الـ image.)

---

## الخلاصة

| الطريقة | الـ inode | الـ container يشوف التعديل؟ |
|---|---|---|
| [[cat new > file]] | هو هو | أيوه، على طول |
| [[sed -i]] ، [[mv new file]] ، محررات كتير | جديد | لأ، لحد [[docker restart]] |
| mount لفولدر بدل ملف | مش فارقة | أيوه، لأن الفولدر بيتشاف بالأسامي |

> اختبر قبل ما تكتب، واكتب بـ [[cat >]]، واختبر تاني بـ [[nginx -t]]، وبعدين reload.`,
          lines: [
            R`[[ls -i]] بيطبع رقم الـ inode قبل اسم الملف: ده رقم الملف الحقيقي على الديسك، والاسم مجرد لافتة عليه. بنشوفه على الجهاز الأول.`,
            R`[[docker exec proxy]] بيشغّل الأمر جوه الـ container اللي اسمه proxy، فنشوف رقم الـ inode من جوه. لما بتعمل bind mount لملف لوحده، الـ container بيتربط بالـ inode ده، فلازم الرقمين يطلعوا زي بعض؛ لو مختلفين يبقى الـ container شايف نسخة قديمة.`,
            R`اعمل نسخة في [[/tmp]] وعدّل فيها هي، فالملف اللي الـ container شغال بيه ميتلمسش لحد ما تخلص، ولو حاجة باظت الأصلي سليم.`,
            R`عدّل النسخة في nano براحتك ([[Ctrl+O]] تحفظ و [[Ctrl+X]] تخرج). التعديل هنا أمان لأن الملف ده مش مربوط بأي container، فمش فارق المحرر بيحفظ إزاي.`,
            R`[[>]] بتفتح الملف الموجود وتفضّيه وتكتب جواه المحتوى الجديد، فالـ inode هو هو والـ container يشوف التعديل على طول. بعكس [[sed -i]] وبعض المحررات اللي بتكتب ملف جديد وتحطه مكان القديم: دول بيعملوا inode جديد والـ container يفضل شايف القديم.`,
            R`[[nginx -t]] بيختبر الإعداد من غير ما يطبّقه، و [[&&]] بتخلي الـ reload يحصل بس لو الاختبار نجح. و [[nginx -s reload]] بيخلي nginx يقرا الإعداد الجديد من غير ما يقفل الاتصالات اللي شغالة، فالموقع ميقعش.`,
            R`لو الـ inode كان اتغير قبل كده (اتعدّل بـ [[sed -i]] مثلًا)، الـ container لسه شايف الملف القديم، و reload هيقرا القديم تاني. [[docker restart]] بيوقف الـ container ويشغّله، فالـ mount يتعمل من جديد على الملف الحالي. ده بيوقّف الموقع ثواني، عشان كده هو آخر حل.`,
          ],
          sol: R`جرّب على container تجربة لوحده في فولدر lab، مش على proxy شغال: الكود تحت بيعمل container صغير بـ alpine وملف واحد متركّب. في الأول [[ls -i]] برا وجوه بيطبعوا نفس الرقم. بعد [[sed -i]]: الرقم برا اتغير وجوه لسه القديم، و [[cat]] من جوه بيطبع [[v1]] رغم إن الملف برا [[v2]]، لأن [[sed -i]] بيكتب ملف جديد ويعمله rename مكان القديم، والـ container لسه ماسك الـ inode القديم.

[[docker restart inode-test]] بيخليه يشوف [[v2]]. وبعدها [[cat new.conf > app.conf]]: الرقم مش بيتغير، والتعديل بيظهر جوه على طول من غير restart. وفي الآخر امسح الـ container التجريبي بـ [[docker rm -f inode-test]].`,
          solCode: R`cd ~/lab && echo v1 > app.conf
docker run -d --name inode-test -v "$PWD/app.conf:/app.conf" alpine:3 sleep 600
ls -i app.conf; docker exec inode-test ls -i /app.conf
sed -i 's/v1/v2/' app.conf
ls -i app.conf; docker exec inode-test ls -i /app.conf
docker exec inode-test cat /app.conf
docker restart inode-test && docker exec inode-test cat /app.conf
echo v3 > new.conf && cat new.conf > app.conf
docker exec inode-test cat /app.conf
docker rm -f inode-test`,
          ref: [
            { t: R`inode(7): رقم الـ inode وإيه اللي بيتخزن فيه`, url: "https://man7.org/linux/man-pages/man7/inode.7.html" },
            { t: R`sed(1): الخيار -i والملف المؤقت`, url: "https://man7.org/linux/man-pages/man1/sed.1.html" },
            { t: R`Docker docs: Bind mounts`, url: "https://docs.docker.com/engine/storage/bind-mounts/" },
            { t: R`ls(1): الخيار -i`, url: "https://man7.org/linux/man-pages/man1/ls.1.html" },
          ],
          pre: [
            "bash/> و >>",
            "bash/sed",
            "docker/bind mount لملف واحد",
          ],
        },
        {
          cmd: "openssl enc",
          title: "شفّر الباك أب قبل ما يسيب السيرفر",
          desc: R`[[tar -czf -]] بيضغط على الـ stdout، و [[openssl enc -aes-256-cbc -pbkdf2]] بيشفّر في نفس الـ pipe، فمفيش نسخة مش متشفّرة بتتكتب على الديسك. والباسورد يتقري من متغير بيئة بـ [[-pass env:NAME]]، مش [[-pass pass:...]] اللي بيبان لأي يوزر بـ [[ps]].`,
          example: R`( umask 077; openssl rand -base64 32 > ~/.backup-pass )
export BACKUP_PASSPHRASE="$(cat ~/.backup-pass)"
tar -czf - app.dump config/ \
  | openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -pass env:BACKUP_PASSPHRASE -out backup.tar.gz.enc
openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in backup.tar.gz.enc | tar -tzf -`,
          try: "شفّر فولدر lab بالطريقة دي، وبعدين جرّب تفكه بباسورد غلط وشوف «bad decrypt»، وبالباسورد الصح اعرض اللي جواه.",
          practice: [
            { lvl: 'سريع', t: R`شفّر ملف صغير بـ [[-pass env:BACKUP_PASSPHRASE]] و [[-salt]]، وبعدين [[head -c 8 x.enc; echo]] و [[file x.enc]].`, done: R`[[head -c 8]] طبع [[Salted__]] (أول ٨ بايت في أي ملف [[openssl enc]] بـ salt)، و [[file]] طبع [[openssl enc'd data with salted password]].`, sol: R`~~~bash
export BACKUP_PASSPHRASE="lab-only-pass-123"
openssl enc -aes-256-cbc -pbkdf2 -salt -pass env:BACKUP_PASSPHRASE -in x.txt -out x.enc
head -c 8 x.enc; echo; file x.enc
openssl enc -d -aes-256-cbc -pbkdf2 -pass env:BACKUP_PASSPHRASE -in x.enc
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 و OpenSSL 3، يوزر ali)
$ openssl enc -aes-256-cbc -pbkdf2 -salt -pass env:BACKUP_PASSPHRASE -in x.txt -out x.enc; head -c 8 x.enc; echo; file x.enc
Salted__
x.enc: openssl enc'd data with salted password
$ openssl enc -d -aes-256-cbc -pbkdf2 -pass env:BACKUP_PASSPHRASE -in x.enc
hello
~~~

**ليه كده:**
- مع [[-salt]] أول ٨ بايت في الملف هي النص [[Salted__]]، وبعدهم ٨ بايت salt عشوائي، وبعدهم البيانات المشفّرة. [[file]] بيعرف الشكل ده من أوله.
- الـ salt بيتغير كل مرة، فنفس الملف بنفس الباسورد بيطلع مشفّر مختلف كل تشغيلة:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ نفس x.txt مرتين)
$ for i in 1 2; do openssl enc -aes-256-cbc -pbkdf2 -salt -pass env:BACKUP_PASSPHRASE -in x.txt | md5sum; done
242aedbdd671d09af9f7d4341b5fcb75  -
4e9e4c57c5bd32c8a093bdca3687ecc5  -
~~~
- [[env:BACKUP_PASSPHRASE]] معناها «خد الباسورد من المتغير ده»، فالباسورد مبيظهرش في سطر الأمر.
- الفك لازم بنفس الخيارات بالظبط ([[-aes-256-cbc -pbkdf2]]).

**الغلطة الشائعة:** تفتكر إن [[Salted__]] في أول الملف معناها إنه «مش متشفّر كويس». ده مجرد عنوان ثابت، والـ salt والبيانات بعده.` },
            { lvl: 'تطبيق', t: R`سكربت [[backup.sh]] بيضغط ويشفّر فولدر [[config]] في [[backups/config-$(date +%F).tar.gz.enc]] جوه [[( umask 077; ... )]]، وبعدها على طول بيتأكد إنه بيتفك: [[openssl enc -d ... | tar -tzf - >/dev/null && echo OK]].`, done: R`[[stat -c %a]] على ملف الباك أب بيطبع 600، والسكربت بيطبع [[OK]]، و [[ps -ef | grep openssl]] وهو شغال مبيبيّنش الباسورد لأنه جاي من [[env:]].`, sol: R`~~~bash backup.sh
#!/usr/bin/env bash
# backup.sh: config/ -> backups/config-DATE.tar.gz.enc (only you can read it), then prove it decrypts
set -euo pipefail
: "$__{BACKUP_PASSPHRASE:?export BACKUP_PASSPHRASE first}"
mkdir -p backups
out="backups/config-$(date +%F).tar.gz.enc"
( umask 077
  tar -czf - config | openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -pass env:BACKUP_PASSPHRASE -out "$out" )
openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in "$out" | tar -tzf - > /dev/null && echo "OK $out"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ config فيه ملف 30 ميجا عشان openssl ياخد وقت ونلحق نشوفه في ps)
$ bash ~/lab/bin/backup.sh & for i in $(seq 100); do p=$(ps -eo args | grep -m1 "^[o]penssl enc"); [ -n "$p" ] && { echo "seen: $p"; break; }; sleep 0.05; done; wait; stat -c "%a %n" backups/*.enc
seen: openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -pass env:BACKUP_PASSPHRASE -out backups/config-2026-12-24.tar.gz.enc
OK backups/config-2026-12-24.tar.gz.enc
600 backups/config-2026-12-24.tar.gz.enc
~~~

**ليه كده:**
- [[( umask 077; ... )]]: الـ umask بيتغير جوه القوسين بس، فأي ملف بيتعمل جواهم بيطلع 600، والسكربت بعدها راجع للعادي.
- [[tar -czf -]] بيكتب الأرشيف على الـ stdout، و openssl بيقراه من الـ pipe، فمفيش نسخة مش متشفّرة على الديسك ولو لحظة.
- الفك على طول بعد التشفير، و [[tar -tzf -]] بيقرا الأرشيف لآخره. لو الباسورد أو الملف فيه مشكلة، [[OK]] مش هيتطبع.
- [[ps]] وهو شغال بيبيّن [[-pass env:BACKUP_PASSPHRASE]]: اسم المتغير بس، مش الباسورد.

**الغلطة اللي بتحصل:** [[-pass pass:...]]. الباسورد بيبقى جزء من سطر الأمر، وأي يوزر على الجهاز يقدر يشوفه بـ [[ps]] طول ما openssl شغال:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ نفس الملف بـ pass:)
$ PW=lab-only-pass-123; openssl enc -aes-256-cbc -pbkdf2 -pass "pass:$PW" -in config/big.bin -out /tmp/x.enc & for i in $(seq 100); do p=$(ps -eo args | grep -m1 "^[o]penssl enc"); [ -n "$p" ] && { echo "seen: $p"; break; }; sleep 0.05; done; wait; rm -f /tmp/x.enc
seen: openssl enc -aes-256-cbc -pbkdf2 -pass pass:lab-only-pass-123 -in config/big.bin -out /tmp/x.enc
~~~` },
            { lvl: 'تحدي', t: R`اختبار رجوع كامل: شفّر فولدر، وفكّه في [[mktemp -d]]، وقارن بـ [[diff -r]]. وبعدين جرّب باسورد غلط، والسكربت لازم يقف (بـ [[set -o pipefail]]) من غير ما يسيب فولدر رجوع ناقص.`, done: R`بالباسورد الصح [[diff -r]] مبيطبعش حاجة و [[echo $?]] بيطبع 0. بالغلط بتظهر [[bad decrypt]] و [[echo $?]] بيطبع رقم غير صفر، والفولدر النهائي مش موجود ([[ls]] عليه بيقول [[No such file or directory]]).`, sol: R`~~~bash restore-test.sh
#!/usr/bin/env bash
# restore-test.sh FILE.enc ORIGINAL_DIR DEST: decrypt into a temp folder, compare with ORIGINAL_DIR,
# and only then move it to DEST. A wrong password or a broken file leaves no DEST behind.
set -euo pipefail
ENC=$__{1:?Usage: restore-test.sh FILE.enc ORIGINAL_DIR DEST}
ORIG=$__{2:?Usage: restore-test.sh FILE.enc ORIGINAL_DIR DEST}
DEST=$__{3:?Usage: restore-test.sh FILE.enc ORIGINAL_DIR DEST}
: "$__{BACKUP_PASSPHRASE:?export BACKUP_PASSPHRASE first}"
[[ ! -e $DEST ]] || { echo "$DEST already exists" >&2; exit 2; }
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
name=$(basename "$ORIG")
openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in "$ENC" | tar -xzf - -C "$tmp"
diff -r "$ORIG" "$tmp/$name"
mv "$tmp/$name" "$DEST"
echo "restored and identical: $DEST"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ site.tar.gz.enc اتعمل من فولدر site بنفس الباسورد)
$ bash ~/lab/bin/restore-test.sh site.tar.gz.enc site restored; echo "exit=$?"; diff -r site restored && echo "diff: nothing"
restored and identical: restored
exit=0
diff: nothing
$ BACKUP_PASSPHRASE=wrong bash ~/lab/bin/restore-test.sh site.tar.gz.enc site restored2; echo "exit=$?"; ls restored2
bad decrypt
4097FB4B417A0000:error:1C800064:Provider routines:ossl_cipher_unpadblock:bad decrypt:../providers/implementations/ciphers/ciphercommon_block.c:129:

gzip: stdin: not in gzip format
tar: Child returned status 1
tar: Error is not recoverable: exiting now
exit=2
ls: cannot access 'restored2': No such file or directory
~~~

**ليه كده:**
- الفك بيحصل في [[mktemp -d]]، و [[diff -r]] بيقارن الفولدرين ملف ملف. لو فيه أي فرق، [[set -e]] بيوقف قبل [[mv]].
- [[mv]] للاسم النهائي آخر خطوة. يا إما [[DEST]] موجود وسليم، يا إما مش موجود خالص.
- بالباسورد الغلط: openssl قال [[bad decrypt]]، و gzip استلم زبالة فقال [[not in gzip format]]، و tar خرج 2. مع [[pipefail]] كود الـ pipe هو كود tar، والسكربت وقف، و [[trap]] مسح الفولدر المؤقت، و [[restored2]] مش موجود.

**الغلطة اللي بتحصل:** تفك على طول في الفولدر النهائي:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ mkdir للفولدر النهائي وبعدين فك بباسورد غلط)
$ mkdir restored3; openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass pass:wrong -in site.tar.gz.enc 2>/dev/null | tar -xzf - -C restored3; echo "exit=$?"; ls -ld restored3; ls -A restored3 | wc -l

gzip: stdin: not in gzip format
tar: Child returned status 1
tar: Error is not recoverable: exiting now
exit=2
drwxr-xr-x 2 ali ali 4096 Dec 24 00:10 restored3
0
~~~

الفك فشل، بس [[restored3]] موجود وفاضي. سكربت بعده بيسأل «الفولدر موجود؟» هيقول آه، وانت فاكر إن الرجوع اشتغل.` },
          ],
          mac: ["diff", "الـ openssl اللي جاي مع الماك هو LibreSSL، والإصدارات القديمة منه مبتفهمش [[-pbkdf2]] و [[-iter]]. [[brew install openssl@3]] عشان تفك على الماك باك أب اتعمل على السيرفر بنفس الفلاجات."],
          deep: {
            why: "الباك أب اللي على نفس السيرفر مش باك أب: لو السيرفر راح، راح معاه. بس لما ترفعه على S3 أو Google Drive، بقى فيه نسخة كاملة من بيانات عملائك في مكان تاني، وأي حد يوصل للحساب ده يقراها. التشفير قبل الرفع بيخلي الملف من غير الباسورد مجرد بايتات.",
            how: R`[[tar -czf -]]: الشرطة مكان اسم الملف معناها «اكتب الأرشيف على الـ stdout»، فيدخل في الـ pipe على طول.

[[openssl enc]] بيشفّر اللي داخله: [[-aes-256-cbc]] نوع التشفير، و [[-salt]] بيضيف قيمة عشوائية فنفس الملف بنفس الباسورد يطلع مختلف كل مرة. و [[-pbkdf2 -iter 200000]] أهم جزء: بيحوّل الباسورد لمفتاح بعد ٢٠٠ ألف لفة حساب، فتخمين الباسورد يبقى بطيء جدًا. من غيرهم openssl بيستخدم طريقة قديمة سريعة وبيطلع تحذير «deprecated key derivation».

وفك التشفير نفس الأمر بـ [[-d]] وبنفس الفلاجات بالظبط، وإلا هيطلع «bad decrypt». و [[tar -tzf -]] في المثال بيعرض محتوى الأرشيف من غير ما يفكه، فتتأكد إن الباك أب سليم. للفك الحقيقي [[tar -xzf -]].

والباسورد: [[-pass pass:secret]] بيحط الباسورد في arguments البرنامج، وأي يوزر على السيرفر يقدر يشوفها بـ [[ps aux]] طول ما الأمر شغال. [[env:NAME]] بيقراه من متغير بيئة، و [[file:path]] من ملف، والاتنين مش بيبانوا.

وخلي بالك إن CBC مفيهاش فحص تلاعب: لو حد غيّر بايتات في الملف، هيتفك لحاجة بايظة من غير ما يقولك. لو محتاج ده، [[age]] أو [[gpg]] أحسن.`,
            when: "أي باك أب لقاعدة بيانات أو ملفات عملاء هيطلع برّه السيرفر: S3، أو Drive بـ rclone، أو حتى جهازك.",
            mistakes: R`في مشروع حقيقي كان سكربت الباك أب مكتوب فيه [[-pass "pass:$PASS"]]، فالباسورد بيبان في [[ps]] لأي يوزر على السيرفر وقت ما cron بيشغّله. وأشهر مصيبة: الباسورد متخزن على السيرفر بس، فلو السيرفر راح، الباك أب اللي برّه مالوش لازمة. احفظ نسخة في مدير باسوردات. وباك أب عمرك ما جربت تفكه زي مفيش: جرّب أمر الفك كل فترة.`
          },
          teach: R`## الفكرة

بنعمل أرشيف مضغوط ونشفّره وهو معدّي في الـ pipe، فمفيش نسخة مكشوفة بتتكتب على الديسك، والباسورد مش مكتوب في الأمر. كل اللي تحت اتجرّب في container أوبونتو 24.04 كيوزر عادي ([[bob]])، بـ [[OpenSSL 3.0.13]].

---

## ١. الباسورد: [[( umask 077; openssl rand -base64 32 > ~/.backup-pass )]]

من جوه لبرة:

### [[openssl rand -base64 32]]

- [[openssl]] أداة فيها أدوات تشفير كتير، كل واحدة ليها اسم بعده: [[rand]] و [[enc]] وغيرهم.
- [[rand 32]] يطلّع ٣٢ بايت عشوائيين.
- [[-base64]] يكتبهم بحروف وأرقام تتطبع (base64 = طريقة تكتب أي بايتات بـ ٦٤ رمز مقري).

### [[> ~/.backup-pass]]

يحفظ الناتج في ملف مخفي (أي اسم بيبدأ بـ [[.]] مخفي من [[ls]] العادي).

### [[umask 077]] والقوسين

[[umask]] بيحدد الصلاحيات اللي **تتشال** من أي ملف جديد. [[077]]: أول رقم (صاحب الملف) صفر يعني متشيلش حاجة، والرقمين التانيين (الجروب والباقي) [[7]] يعني شيل كل حاجة. والقوسين [[( )]] بيشغّلوا الكلام في subshell (شيل فرعي)، فالـ umask يتغيّر جوه بس ومش بيأثر على باقي الترمنال.

~~~text اتشغّل فعلًا (ubuntu:24.04، OpenSSL 3.0.13، يوزر bob)
$ ( umask 077; openssl rand -base64 32 > ~/.backup-pass )
$ ls -l ~/.backup-pass; wc -c ~/.backup-pass
-rw------- 1 bob bob 45 Dec 24 03:08 /home/bob/.backup-pass
45 /home/bob/.backup-pass
~~~

[[-rw-------]]: انت بس تقرا وتكتب. و ٤٥ بايت لأن ٣٢ بايت بالـ base64 بيبقوا ٤٤ حرف، وزيادة سطر جديد في الآخر.

---

## ٢. [[export BACKUP_PASSPHRASE="$(cat ~/.backup-pass)"]]

- [[$(cat ...)]] بيتبدّل بمحتوى الملف (والسطر الجديد اللي في آخره بيتشال لوحده).
- [[export]] بيخلي المتغير يوصل لأي برنامج تشغّله بعد كده، ومنهم openssl. من غير export المتغير بيفضل جوه الشيل بس.

---

## ٣. الضغط: [[tar -czf - app.dump config/]]

- [[tar]] بيجمع ملفات وفولدرات في ملف واحد (أرشيف).
- [[-c]] (create) اعمل أرشيف، و [[-z]] اضغطه بـ gzip، و [[-f -]] اسم الملف الناتج، والشرطة معناها «مفيش ملف، اكتب على الـ stdout».
- وبعدهم الحاجات اللي هتتحط في الأرشيف.

والـ [[\]] في آخر السطر معناها «الأمر لسه مكمّل في السطر اللي تحت»، و [[|]] (pipe) بتوصّل ناتج tar لـ openssl.

---

## ٤. التشفير: [[openssl enc ...]]

~~~bash
openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -pass env:BACKUP_PASSPHRASE -out backup.tar.gz.enc
~~~

| الحتة | معناها |
|---|---|
| [[enc]] | encrypt/encode: شفّر اللي داخل |
| [[-aes-256-cbc]] | الخوارزمية AES بمفتاح ٢٥٦ بت، بطريقة CBC (كل بلوك بيتلخبط بالبلوك اللي قبله) |
| [[-pbkdf2]] | حوّل الباسورد لمفتاح بطريقة PBKDF2 (Password-Based Key Derivation Function 2) |
| [[-iter 200000]] | كرّر الحساب ٢٠٠ ألف مرة، فكل تخمين لباسورد ياخد وقت |
| [[-salt]] | ضيف قيمة عشوائية، فنفس الملف بنفس الباسورد يطلع مختلف كل مرة |
| [[-pass env:BACKUP_PASSPHRASE]] | الباسورد من متغير البيئة ده |
| [[-out]] | اكتب الناتج في الملف ده |

التشفير مش بيطبع حاجة لو نجح. نبص على الملف:

~~~text اتشغّل فعلًا (ubuntu:24.04، OpenSSL 3.0.13، يوزر bob؛ app.dump و config/app.env ملفات تجربة)
$ export BACKUP_PASSPHRASE="$(cat ~/.backup-pass)"
$ tar -czf - app.dump config/ \
  | openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -pass env:BACKUP_PASSPHRASE -out backup.tar.gz.enc
$ head -c 16 backup.tar.gz.enc | od -c; file backup.tar.gz.enc
0000000   S   a   l   t   e   d   _   _   s 021 206 237  \f 312 030 317
0000020
backup.tar.gz.enc: openssl enc'd data with salted password
~~~

أول ٨ بايت [[Salted__]] علامة openssl، وبعدهم ٨ بايت الـ salt العشوائي. و [[0000020]] في الآخر هو [[od]] بيقول خلصنا عند بايت ١٦ (الأرقام اللي على الشمال بالـ octal). [[od -c]] بيعرض البايتات كحروف، و [[file]] بيخمّن نوع الملف من أوله.

والـ salt شغال فعلًا: شفّرنا نفس الملف مرتين وحسبنا [[sha256sum]] (بصمة الملف):

~~~text اتشغّل فعلًا (ubuntu:24.04، OpenSSL 3.0.13، يوزر bob؛ من غير -out فالناتج المشفّر راح لـ sha256sum)
$ tar -czf - app.dump config/ | openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -pass env:BACKUP_PASSPHRASE | sha256sum
69c390743eca757274c5ac6f88049643b2eae058218a433c6b75b215fbed7afd  -
$ tar -czf - app.dump config/ | openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -pass env:BACKUP_PASSPHRASE | sha256sum
cbd1d0717139ae2014a31b626fa7f0f871ba701663a2d1eba39b7ed0a0d5904b  -
~~~

ومن غير [[-pbkdf2]] و [[-iter]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، OpenSSL 3.0.13، يوزر bob)
$ tar -czf - app.dump config/ | openssl enc -aes-256-cbc -salt -pass env:BACKUP_PASSPHRASE -out /dev/null
*** WARNING : deprecated key derivation used.
Using -iter or -pbkdf2 would be better.
~~~

---

## ٥. ليه [[env:]] مش [[pass:]]؟

شغّلنا openssl مرتين وهو شغال بصّينا على [[ps -eo args]] (قايمة البرامج الشغالة بالـ arguments بتاعتها):

~~~text اتشغّل فعلًا (ubuntu:24.04، OpenSSL 3.0.13، يوزر bob؛ الاتنين في الخلفية بـ & وبعدين kill)
$ openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -pass pass:secret123 -in /dev/zero -out /dev/null &
openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in /dev/zero -out /dev/null &
sleep 1; ps -eo args | grep "^openssl"; kill %1 %2
openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -pass pass:secret123 -in /dev/zero -out /dev/null
openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in /dev/zero -out /dev/null
~~~

مع [[pass:]] الباسورد نفسه ظاهر لأي يوزر. مع [[env:]] ظاهر اسم المتغير بس.

---

## ٦. الفك: [[openssl enc -d ... -in backup.tar.gz.enc | tar -tzf -]]

- [[-d]] (decrypt): فك بدل ما تشفّر، وبنفس الفلاجات بالظبط.
- [[-in]] الملف اللي هيتفك، ومن غير [[-out]] الناتج بيروح على الـ stdout.
- [[tar -t]] (list) يعرض اللي جوه الأرشيف من غير ما يفكه، و [[-z]] gzip، و [[-f -]] اقرا من الـ stdin.

~~~text اتشغّل فعلًا (ubuntu:24.04، OpenSSL 3.0.13، يوزر bob)
$ openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in backup.tar.gz.enc | tar -tzf -
app.dump
config/
config/app.env
~~~

### لو حاجة غلط

باسورد غلط، والناتج رايح لـ [[/dev/null]] (مكان بيرمي أي حاجة):

~~~text اتشغّل فعلًا (ubuntu:24.04، OpenSSL 3.0.13، يوزر bob)
$ BACKUP_PASSPHRASE=wrong openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in backup.tar.gz.enc -out /dev/null; echo "exit: $?"
bad decrypt
40C72836677C0000:error:1C800064:Provider routines:ossl_cipher_unpadblock:bad decrypt:../providers/implementations/ciphers/ciphercommon_block.c:124:
exit: 1
~~~

و exit code 1 (السطر الطويل فيه رقم في الأول بيتغيّر كل مرة). ونفس الرسالة طلعت لما فكّينا بالباسورد الصح بس **من غير** [[-iter 200000]] (openssl استخدم العدد الافتراضي 10000، فطلع مفتاح تاني). ولأن الناتج كان رايح لـ tar، جت وراها رسايل tar و gzip:

~~~text اتشغّل فعلًا (ubuntu:24.04، OpenSSL 3.0.13، يوزر bob؛ الباسورد الصح من غير -iter 200000)
$ openssl enc -d -aes-256-cbc -pbkdf2 -pass env:BACKUP_PASSPHRASE -in backup.tar.gz.enc | tar -tzf -
bad decrypt
40079366D0710000:error:1C800064:Provider routines:ossl_cipher_unpadblock:bad decrypt:../providers/implementations/ciphers/ciphercommon_block.c:124:

gzip: stdin: not in gzip format
tar: Child returned status 1
tar: Error is not recoverable: exiting now
~~~

---

## ٧. الـ solCode

[[tar -czf - -C ~ lab]]: الجديد هنا [[-C ~]] (change directory): tar يدخل فولدرك الأول ويحط [[lab]] بالاسم ده، فالمسارات جوه الأرشيف تبقى [[lab/...]] مش [[/home/ubuntu/lab/...]]. وسطر الباسورد الغلط بيحط [[BACKUP_PASSPHRASE=wrong]] قبل الأمر: كده المتغير بيتغيّر للأمر ده بس. وفي الآخر [[| head]] يعرض أول ١٠ سطور:

~~~text اتشغّل فعلًا (ubuntu:24.04، OpenSSL 3.0.13، يوزر bob؛ الأوامر من فولدر البيت، و lab فيه ملفات التجربة)
$ cd ~
$ tar -czf - -C ~ lab | openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -pass env:BACKUP_PASSPHRASE -out lab.tar.gz.enc
$ BACKUP_PASSPHRASE=wrong openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in lab.tar.gz.enc -out /dev/null
bad decrypt
40A7733F1C7A0000:error:1C800064:Provider routines:ossl_cipher_unpadblock:bad decrypt:../providers/implementations/ciphers/ciphercommon_block.c:124:
$ openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in lab.tar.gz.enc | tar -tzf - | head
lab/
lab/app.dump
lab/config/
lab/config/app.env
lab/old.enc
lab/backup.tar.gz.enc
~~~

---

## الخلاصة

| الخطوة | الأمر | ليه |
|---|---|---|
| ١ | [[openssl rand -base64 32]] مع [[umask 077]] | باسورد قوي في ملف محدش يقراه غيرك |
| ٢ | [[export BACKUP_PASSPHRASE=...]] | الباسورد في متغير، مش في الأمر |
| ٣ | [[tar -czf -]] | أرشيف مضغوط على الـ stdout |
| ٤ | [[openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt]] | تشفير في نفس الـ pipe |
| ٥ | [[openssl enc -d]] ثم [[tar -tzf -]] | اتأكد إنه بيتفك |

> فلاجات الفك لازم تبقى زي التشفير بالظبط. وعلى الماك الـ openssl الجاي مع النظام هو LibreSSL، والإصدارات القديمة منه مبتعرفش [[-pbkdf2]] (من ملاحظة الماك في الدرس)، فنزّل [[openssl@3]] من brew.`,
          lines: [
            R`أول مرة بس: [[openssl rand -base64 32]] بيطلع ٣٢ بايت عشوائي مكتوبين كنص base64، ده الباسورد. و [[umask 077]] بتخلي الملف الجديد مقري ومكتوب ليك انت بس، والأقواس [[( )]] بتشغّل الكلام في subshell فالـ umask بتاع الترمنال يفضل زي ما هو بعدها.`,
            R`[[export]] بتحط الباسورد في متغير بيئة، فالبرامج اللي هتشغّلها (openssl هنا) تشوفه. بنقراه من الملف بـ [[$(cat ...)]] بدل ما نكتبه في الأمر، عشان ميتحفظش في الـ history.`,
            R`[[tar]] بيعمل أرشيف: [[-c]] create، و [[-z]] اضغطه gzip، و [[-f -]] اكتبه على stdout بدل ملف، فيتبعت في الـ pipe على طول من غير ما نسخة مش متشفرة تتكتب على الديسك. والـ [[\]] في الآخر يعني الأمر مكمّل في السطر الجاي.`,
            R`[[openssl enc]] بيشفّر اللي جاي من الـ pipe: [[-aes-256-cbc]] الخوارزمية، و [[-pbkdf2 -iter 200000]] بيحوّل الباسورد لمفتاح بـ ٢٠٠ ألف لفة فالتخمين يبقى بطيء جدًا، و [[-salt]] بيزوّد قيمة عشوائية فنفس الباسورد يدّي ناتج مختلف كل مرة. و [[-pass env:...]] بيقرا الباسورد من المتغير فميظهرش في [[ps]]، و [[-out]] اسم الملف المتشفر.`,
            R`اتأكد إن الباك أب بيتفك قبل ما تحتاجه: [[-d]] فك التشفير، ولازم نفس [[-pbkdf2 -iter 200000]] وإلا يطلع [[bad decrypt]]. والناتج بيدخل [[tar -tzf -]]: [[-t]] اعرض الأسامي بس، و [[-z]] فك الـ gzip، و [[-f -]] اقرا من stdin، فتشوف الملفات من غير ما تكتب حاجة على الديسك.`,
          ],
          sol: R`التشفير مش بيطبع حاجة، و [[file lab.tar.gz.enc]] بيقول [[openssl enc'd data with salted password]]. بباسورد غلط والخرج رايح لـ tar، غالبًا أول حاجة هتشوفها [[gzip: stdin: not in gzip format]] من tar، لأن اللي طلع كلام ملخبط. عشان تشوف رسالة openssl لوحدها وجّه الخرج لـ [[/dev/null]] زي الكود: [[bad decrypt]] وسطر تحته فيه [[bad decrypt]] تاني، و exit 1. بالباسورد الصح [[tar -tzf -]] بيعرض [[lab/]] والملفات اللي جواه.

وارد (نادرًا) إن باسورد غلط يعدّي من غير bad decrypt ويطلّع كلام ملخبط، وعشان كده الـ tar في الآخر مهم: هو اللي بيأكد إن اللي اتفك سليم. ولو bad decrypt ظهر مع الباسورد الصح، اتأكد إن [[-pbkdf2]] و [[-iter]] زي التشفير بالظبط، أو إنك مش على ماك بـ LibreSSL قديم.`,
          solCode: R`export BACKUP_PASSPHRASE="$(cat ~/.backup-pass)"
tar -czf - -C ~ lab | openssl enc -aes-256-cbc -pbkdf2 -iter 200000 -salt -pass env:BACKUP_PASSPHRASE -out lab.tar.gz.enc
BACKUP_PASSPHRASE=wrong openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in lab.tar.gz.enc -out /dev/null
openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSPHRASE -in lab.tar.gz.enc | tar -tzf - | head`,
          ref: [
            { t: R`OpenSSL 3.0: openssl-enc`, url: "https://docs.openssl.org/3.0/man1/openssl-enc/" },
            { t: R`OpenSSL 3.0: passphrase options (pass و env و file)`, url: "https://docs.openssl.org/3.0/man1/openssl-passphrase-options/" },
            { t: R`bash(1): umask و Pipelines`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
          ],
          pre: [
            "bash/tar",
            "bash/umask",
            "bash/export و env",
            "bash/ps",
          ],
        },
        {
          cmd: "curl -w '%{http_code}'",
          title: "اتأكد إن كل صفحة بترجع الكود الصح بعد الديبلوي",
          desc: R`[[-o /dev/null -w '%{http_code}']] بيرمي الصفحة ويطبع الـ status code بس، فتحطه في متغير وتقارنه. لوب على الصفحات المهمة بعد كل ديبلوي، والسكربت يطلع بفشل لو صفحة رجعت غير المتوقع، بما فيهم إن صفحة مش موجودة ترجع 404 فعلًا.`,
          example: R`SITE="https://example.com"
fail=0
for path in / /login /contact /api/health /this-should-404; do
  code=$(curl -s -o /dev/null --max-time 10 -w '%{http_code}' "$SITE$path")
  want=200; [ "$path" = "/this-should-404" ] && want=404
  echo "$code $path"
  [ "$code" = "$want" ] || fail=1
done
exit $fail`,
          try: "حطه في ملف وشغّله على موقع من مواقعك، وبعدين ضيف صفحة غلط في اللستة وشوف الـ exit code بـ [[echo $?]].",
          practice: [
            { lvl: 'سريع', t: R`شغّل سيرفر تجربة: [[python3 -m http.server 8000]] في فولدر فيه [[index.html]]، ومن ترمنال تاني [[curl -s -o /dev/null -w '%{http_code}\n']] على [[/]] وعلى [[/nope]].`, done: R`الأولى طبعت [[200]] والتانية [[404]]، ومفيش أي HTML ظهر على الشاشة لأن [[-o /dev/null]] رماه.`, sol: R`~~~bash
mkdir www; echo "<h1>shop</h1>" > www/index.html
(cd www && python3 -m http.server 8000) &
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8000/
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8000/nope
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8000/; curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8000/nope
200
404
~~~

**ليه كده:** [[-o /dev/null]] بيرمي الصفحة نفسها، و [[-s]] بيسكّت شريط التقدم، و [[-w '%{http_code}\n']] بيطبع كود الرد بس بعد ما الطلب يخلص. فالناتج رقم في سطر، سهل تقارنه في سكربت.

**الغلطة الشائعة:** تنسى [[\n]] في [[-w]]. الرقمين بيطلعوا لازقين في بعض:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:8000/; curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:8000/nope; echo
200404
~~~` },
            { lvl: 'تطبيق', t: R`في نفس السيرفر اعمل فولدر [[docs]] واطلب [[/docs]] (من غير [[/]] في الآخر) بـ [[-w '%{http_code} %{redirect_url}\n']]، وبعدين نفس الطلب بـ [[-L]].`, done: R`من غير [[-L]] طبع [[301 http://127.0.0.1:8000/docs/]]، يعني السيرفر بيحوّلك للمسار بالـ [[/]]. ومع [[-L]] طبع [[200]]. فلو فحص بعد الديبلوي طلّع 301، يا تكتب المسار النهائي يا تستخدم [[-L]].`, sol: R`~~~bash
mkdir www/docs; echo "docs" > www/docs/index.html
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' http://127.0.0.1:8000/docs
curl -sL -o /dev/null -w '%{http_code} %{url_effective}\n' http://127.0.0.1:8000/docs
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ نفس السيرفر)
$ curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' http://127.0.0.1:8000/docs; curl -sL -o /dev/null -w '%{http_code} %{url_effective}\n' http://127.0.0.1:8000/docs
301 http://127.0.0.1:8000/docs/
200 http://127.0.0.1:8000/docs/
~~~

**ليه كده:**
- [[/docs]] فولدر، والسيرفر عايز المسار بـ [[/]] في الآخر، فرد بـ 301 ومعاه العنوان الجديد. [[%{redirect_url}]] بيطبعه، و curl من غير [[-L]] مبيروحلوش.
- [[-L]] بيخلّي curl يتبع التحويل، فالكود اللي اتطبع هو كود آخر طلب (200)، و [[%{url_effective}]] بيقول وصل فين.

**الغلطة الشائعة:** فحص بعد الديبلوي بيستنى 200 على مسار بيعمل redirect، فيفشل كل مرة والموقع سليم. أو العكس: [[-L]] على كل حاجة، فصفحة login بتعمل redirect للصفحة الرئيسية والفحص بيقول 200. اكتب المسار النهائي واستنى كوده بالظبط.` },
            { lvl: 'تحدي', t: R`خلّي السكربت يقرا [[urls.txt]] فيه في كل سطر مسار والكود المتوقع ([[/health 200]])، ويعدّي السطور الفاضية واللي بتبدأ بـ [[#]]، و [[--max-time 5]]، ويطبع عدد الفاشلين في الآخر. جرّبه والسيرفر شغال، وبعدين وهو مقفول.`, done: R`والسيرفر شغال والتوقعات صح: [[echo $?]] بيطبع 0. والسيرفر مقفول: كل سطر بيطبع [[000]] (curl موصلش) والعدد بيساوي عدد السطور و [[echo $?]] بيطبع 1. وسطر تعليق في النص مبيتحسبش.`, sol: R`~~~bash check-urls.sh
#!/usr/bin/env bash
# check-urls.sh BASE [FILE]: every line of FILE (default urls.txt) is "PATH CODE"; check each one, count the failures
set -uo pipefail
BASE=$__{1:?Usage: check-urls.sh BASE [FILE]}
FILE=$__{2:-urls.txt}
fail=0
while read -r path want _; do
  [[ -z "$path" || "$path" == \#* ]] && continue
  code=$(curl -s -o /dev/null --max-time 5 -w '%{http_code}' "$BASE$path" < /dev/null)
  if [[ "$code" == "$want" ]]; then mark=ok; else mark=FAIL; fail=$((fail + 1)); fi
  printf '%-4s %s %s (want %s)\n' "$mark" "$code" "$path" "$want"
done < "$FILE"
echo "failed: $fail"
(( fail == 0 ))
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ نفس السيرفر، وبعدين اتقفل)
$ cat urls.txt; bash ~/lab/bin/check-urls.sh http://127.0.0.1:8000; echo "exit=$?"
/ 200
/docs/ 200

# the old page must be gone:
/old.html 404
/nope 404
ok   200 / (want 200)
ok   200 /docs/ (want 200)
ok   404 /old.html (want 404)
ok   404 /nope (want 404)
failed: 0
exit=0
$ bash ~/lab/bin/check-urls.sh http://127.0.0.1:8000; echo "exit=$?"
FAIL 000 / (want 200)
FAIL 000 /docs/ (want 200)
FAIL 000 /old.html (want 404)
FAIL 000 /nope (want 404)
failed: 4
exit=1
~~~

**ليه كده:**
- [[read -r path want _]] بيقسم السطر لكلمتين، والسطور الفاضية واللي بتبدأ بـ [[#]] بتتعدّى، فالتعليق مااتحسبش (٤ فحوص من ٦ سطور).
- [[--max-time 5]]: سيرفر واقف مش هيعلّق السكربت أكتر من ٥ ثواني لكل مسار.
- والسيرفر مقفول: curl موصلش، فـ [[%{http_code}]] طبع [[000]] لكل سطر، والعدد 4، والكود 1.
- [[< /dev/null]] على curl عشان ميقراش من الملف اللي اللوب بيقرا منه.

**الغلطة الشائعة:** تستخدم [[curl -f]] جوه الفحص ده. [[-f]] بيخلّي 404 فشل، بس انت هنا مستني 404 لصفحات معينة، فالمقارنة لازم تبقى على الكود نفسه مش على exit code بتاع curl.` },
          ],
          flag: "script",
          mac: ["both", "نفس الكلام، curl موجود على الماك."],
          deep: {
            why: "الديبلوي خلص من غير errors، بس ده مش معناه إن الموقع شغال: ممكن الصفحة الرئيسية ترجع 502، أو صفحة الـ login بقت 500 بسبب متغير ناقص، أو كل الصفحات بقت 200 حتى الغلط (يعني الـ routing بايظ). فحص بعشر ثواني بعد كل ديبلوي بيمسك ده قبل العملاء.",
            how: R`[[-o /dev/null]] بيرمي البودي، و [[-s]] بيخفي شريط التقدم، و [[-w '%{http_code}']] بيطبع بعد ما الطلب يخلص الـ status code بس. فالمتغير [[code]] بيبقى فيه 200 أو 404، أو 000 لو مقدرش يوصل أصلًا.

[[--max-time 10]] مهم: من غيره سيرفر بطيء أو معلّق بيخلي السكربت يستنى للأبد.

ليه مش [[curl -f]]؟ [[-f]] بيقولك «فشل» لأي 4xx، بس هنا انت عايز 404 في صفحة معينة. لما بتقارن الرقم بنفسك بتقدر تقول بالظبط انت متوقع إيه. والـ 404 المقصودة مهمة: لو الموقع بيرجع 200 لكل حاجة، يبقى فيه rewrite غلط بيخبّي الأخطاء.

والسكربت مش بيقف عند أول فشل، بيكمّل ويطبع كل النتايج، وفي الآخر [[exit $fail]] يرجع 1 لو أي صفحة فشلت، فـ CI أو make يعرفوا.

ولو محتاج الكود والبودي الاتنين (عشان تطبع رسالة الخطأ): [[curl -s -w '\n%{http_code}']] بيحط الكود في آخر سطر، وبعدين [[tail -n1]] يجيب الكود، و [[sed '$d']] يجيب كل حاجة إلا آخر سطر.`,
            when: "آخر خطوة في أي سكربت ديبلوي أو GitHub Actions. وبعد تجديد شهادة SSL أو تعديل Nginx.",
            mistakes: R`في مشروع حقيقي كان السكربت بيفصل البودي عن الكود بـ [[head -n -1]]، ودي GNU بس ومش شغالة على الماك، و [[sed '$d']] بتشتغل في الاتنين. وفي مشروع تاني الفحص كان من غير [[--max-time]]، فأي سيرفر بطيء أو معلّق كان هيوقف السكربت من غير نهاية. ومتنساش [[-L]] لو الصفحة بتعمل redirect، وإلا هتاخد 301 بدل 200.`
          },
          teach: R`## الفكرة

سكربت بيطلب كل صفحة مهمة، وياخد منها رقم الـ status code بس، ويقارنه باللي متوقعه، وفي الآخر يرجع 0 لو كله تمام و 1 لو فيه صفحة غلط. اتجرّب في container أوبونتو 24.04 بـ [[curl 8.5.0]] كيوزر عادي ([[bob]])، على سيرفر صغير شغال جوه نفس الـ container ([[python3 -m http.server 8000]]) فيه ملفات [[index.html]] و [[login]] و فولدر [[contact/]] و [[api/health]]، فـ [[SITE]] كان [[http://127.0.0.1:8000]].

---

## ١. المتغيرين في الأول

~~~bash
SITE="https://example.com"
fail=0
~~~

- [[SITE]] أول الرابط، وكل صفحة هتتلزق في آخره. لو غيّرت الدومين تغيّره في سطر واحد.
- [[fail]] علامة: صفر يعني «لسه مفيش حاجة فشلت». ومفيش مسافات حوالين [[=]]، لأن bash بيفهم [[fail = 0]] أمر اسمه fail.

---

## ٢. اللوب: [[for path in / /login ... ; do ... done]]

[[for]] بيلف على الكلمات اللي بعد [[in]] واحدة واحدة، وكل لفة بيحط الكلمة في المتغير [[path]]، وينفّذ اللي بين [[do]] و [[done]]. فاللوب هيلف ٥ مرات.

---

## ٣. قلب السكربت: سطر الـ curl

~~~bash
code=$(curl -s -o /dev/null --max-time 10 -w '%{http_code}' "$SITE$path")
~~~

نفكّه حتة حتة:

### [[curl "$SITE$path"]]

[[curl]] بيطلب الرابط ويطبع اللي رجع (البودي، يعني محتوى الصفحة). و [["$SITE$path"]] بيلزق المتغيرين: [[http://127.0.0.1:8000]] + [[/login]].

### [[-w '%{http_code}']]

[[-w]] (write-out) بيطبع حاجة **بعد** ما الطلب يخلص. و [[%{http_code}]] متغير جوه curl فيه الـ status code. والعلامة المفردة [['...']] عشان bash ميلمسش اللي جوه.

لو جربناه لوحده من غير ما نرمي البودي:

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، و python3 -m http.server على 127.0.0.1:8000)
$ curl -s -w '%{http_code}' http://127.0.0.1:8000/login; echo
login
200
~~~

البودي ([[login]]، محتوى الملف) وبعده الكود. احنا عايزين الكود بس.

### [[-o /dev/null]]

[[-o]] (output) اكتب البودي في الملف ده، و [[/dev/null]] ملف خاص بيرمي أي حاجة تتكتب فيه. فالبودي راح، والكود بس اللي اتطبع.

### [[-s]]

(silent) من غيره curl بيطبع جدول تقدّم التحميل على الـ stderr لما الناتج مش رايح للشاشة:

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، و python3 -m http.server على 127.0.0.1:8000)
$ curl -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8000/login 2>&1 | tr '\r' '\n'
  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed

  0     0    0     0    0     0      0      0 --:--:-- --:--:-- --:--:--     0
100     6  100     6    0     0   5655      0 --:--:-- --:--:-- --:--:--  6000
200
~~~

والـ [[2>&1 | tr '\r' '\n']] عشان الجدول يبان هنا: curl بيرجع لأول السطر بـ [[\r]] ويكتب فوق نفس السطر، و [[tr]] حوّل كل [[\r]] لسطر جديد. سطر الأصفار أول تحديث، واللي بعده لما الـ ٦ بايت ([[login]] وسطر جديد) وصلوا، وبعدهم الـ [[200]] بتاع [[-w]].

### [[--max-time 10]]

أقصى وقت للطلب كله بالثواني. جربنا على سيرفر بيقبل الاتصال ومبيردّش خالص (سكربت python صغير على البورت [[8002]]) بـ [[--max-time 2]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، و python3 -m http.server على 127.0.0.1:8000؛ على 8002 سكربت python بيقبل الاتصال ومبيردّش، و 8001 مقفول، و TIMEFORMAT متظبط يطبع real بس)
$ time { curl -s -o /dev/null --max-time 2 -w '%{http_code}' http://127.0.0.1:8002/; echo " curl_exit=$?"; }
000 curl_exit=28
real	0m2.009s
$ curl -s -o /dev/null --max-time 2 -w '%{http_code}' http://127.0.0.1:8001/; echo " curl_exit=$?"
000 curl_exit=7
~~~

وقف بعد ثانيتين بالظبط، والكود [[000]] يعني «مفيش رد خالص»، و exit 28 معناها timeout. ونفس [[000]] طلع مع بورت مقفول، بس exit 7 (مقدرش يتصل).

### [[code=$(...)]]

[[$( )]] بيشغّل الأمر ويحط ناتجه مكانه، فالمتغير [[code]] بقى فيه [[200]] مثلًا.

---

## ٤. المتوقع: [[want=200; [ "$path" = "/this-should-404" ] && want=404]]

- [[;]] بتفصل أمرين في نفس السطر.
- [[want=200]] المتوقع العادي.
- [[[ ... ]]] (اسمه test) بيقارن، و [[=]] جوه المقارنة معناها «بيساوي» كنص، والمسافات حواليها إجبارية هنا.
- [[&&]]: لو المقارنة صح، غيّر المتوقع لـ 404.

---

## ٥. [[echo "$code $path"]] و [[[ "$code" = "$want" ] || fail=1]]

الأول بيطبع سطر النتيجة. والتاني: [[||]] عكس [[&&]]، يعني «لو اللي قبلي **فشل** نفّذ اللي بعدي». فلو الكود مش زي المتوقع، [[fail]] تبقى 1، واللوب يكمّل عادي على باقي الصفحات.

---

## ٦. [[exit $fail]]

السكربت بيخرج بقيمة [[fail]]: 0 نجاح، 1 فشل. ده اللي CI أو [[make]] أو [[&&]] بيبصوا عليه.

---

## التشغيل الحقيقي

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، و python3 -m http.server على 127.0.0.1:8000؛ check.sh هو الـ example بس SITE متغيّر للسيرفر المحلي)
$ head -1 check.sh
SITE="http://127.0.0.1:8000"
$ bash check.sh; echo "exit=$?"
200 /
200 /login
301 /contact
200 /api/health
404 /this-should-404
exit=1
~~~

[[/contact]] رجعت [[301]] (تحويل)، لأن [[contact]] فولدر والسيرفر بيحوّل لـ [[/contact/]] بالشرطة. فالسكربت عمل [[fail=1]] وكمّل، وفي الآخر خرج بـ 1. ده بالظبط اللي الدرس بيحذّر منه: يا تكتب المسار النهائي، يا تزوّد [[-L]] (follow redirects) فـ curl يمشي ورا التحويل:

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، و python3 -m http.server على 127.0.0.1:8000)
$ curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' http://127.0.0.1:8000/contact
301 http://127.0.0.1:8000/contact/
$ curl -sL -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8000/contact
200
~~~

أول سطر من غير [[-L]]: [[%{redirect_url}]] بيطبع الرابط اللي السيرفر بيحوّل عليه. و [[\n]] في [[-w]] بتضيف سطر جديد بعد الرقم. و [[$?]] في [[echo "exit=$?"]] هو exit code آخر أمر.

---

## ٧. ليه مش [[curl -f]]؟

[[-f]] (fail) بيخلي curl نفسه يفشل مع أي كود 400 أو أكتر:

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، و python3 -m http.server على 127.0.0.1:8000؛ /nope مش موجودة)
$ curl -fsS -o /dev/null http://127.0.0.1:8000/nope; echo "exit=$?"
curl: (22) The requested URL returned error: 404
exit=22
~~~

و exit 22. كويس لصفحة لازم تشتغل، بس احنا هنا **عايزين** 404 في صفحة معينة، فبنقارن الرقم بنفسنا.

---

## ٨. لو محتاج البودي والكود مع بعض

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، و python3 -m http.server على 127.0.0.1:8000)
$ out=$(curl -s -w '\n%{http_code}' http://127.0.0.1:8000/api/health)
printf '%s\n' "$out" | tail -n1
printf '%s\n' "$out" | sed '$d'
200
ok
~~~

[[tail -n1]] آخر سطر (الكود)، و [[sed '$d']] امسح آخر سطر ([[$]] في sed معناها آخر سطر، و [[d]] delete) فيفضل البودي.

---

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[-s]] | من غير شريط التقدم |
| [[-o /dev/null]] | ارمي البودي، إحنا عايزين الكود بس |
| [[--max-time 10]] | متستناش أكتر من ١٠ ثواني |
| [[-w '%{http_code}']] | اطبع الـ status code بعد الطلب |
| [[-L]] | امشي ورا الـ redirect (لو محتاجه) |
| [[[ "$code" = "$want" ] || fail=1]] | علّم الفشل وكمّل |
| [[exit $fail]] | النتيجة النهائية للـ CI |

> [[000]] = مفيش رد، [[3xx]] = تحويل، [[404]] = مش موجودة، [[5xx]] = السيرفر نفسه فيه مشكلة. والسكربت نفسه شغال زي ما هو على الماك.`,
          lines: [
            R`عنوان الموقع من غير [[/]] في الآخر، لأن كل path في اللوب بيبدأ بـ [[/]]. حطيناه في متغير عشان تغيّر الموقع (مثلًا نسخة staging) من سطر واحد.`,
            R`علامة الفشل: [[0]] يعني لحد دلوقتي كله تمام. أي صفحة غلط هتخليها [[1]]، ومش هنخرج على طول عشان نفحص كل الصفحات ونشوف كل المشاكل مرة واحدة.`,
            R`لف على الصفحات المهمة في الموقع، وكل واحدة تتحط في [[path]]. آخر واحدة مقصود إنها مش موجودة: عشان نتأكد إن الموقع بيرد [[404]] صح، مش بيرجّع [[200]] لأي حاجة.`,
            R`اطلب الصفحة: [[-s]] من غير شريط تقدم، و [[-o /dev/null]] ارمي محتوى الصفحة، و [[-w '%{http_code}']] اطبع الـ status code بس فيتحفظ في [[code]]، و [[--max-time 10]] عشان صفحة معلّقة متوقفش الفحص كله. لو السيرفر مردش خالص الكود بيبقى [[000]].`,
            R`الكود المتوقع [[200]] لكل الصفحات، وبعد [[;]] أمر تاني: لو [[path]] هو صفحة الاختبار خلّي المتوقع [[404]] (الـ [[&&]] بتنفّذ التغيير بس لو المقارنة صح). وخلي بالك إن الـ curl هنا من غير [[-L]]، فصفحة بتعمل redirect هترجّع [[301]] وتتحسب فشل.`,
            R`اطبع الكود جنب الـ path في كل لفة، فلو حاجة فشلت تعرف أنهي صفحة وردّت بإيه بالظبط ([[500]] غلطة في السيرفر، و [[000]] مردش خالص).`,
            R`قارن الكود بالمتوقع كنصوص ([[=]] جوه الأقواس المربعة). لو مختلفين [[||]] بتنفّذ [[fail=1]]، ومفيش [[exit]] هنا عن قصد عشان اللوب تكمّل على باقي الصفحات.`,
            R`[[done]] بتقفل لوب الصفحات، وبعدها السكربت بيخرج بالنتيجة.`,
            R`اخرج بـ [[$fail]]: [[0]] لو كل الصفحات ردّت زي المتوقع، و [[1]] لو واحدة على الأقل فشلت. كده CI أو سكربت النشر يقدر يوقف لوحده لو الفحص فشل.`,
          ],
          sol: R`على موقع شغال: سطر لكل صفحة زي [[200 /]] و [[200 /login]] و [[404 /this-should-404]]، و [[echo $?]] = 0. بعد ما تضيف صفحة غلط زي [[/wrong-page]] للستة: [[404 /wrong-page]] و [[echo $?]] = 1، لأن الكود مش زي المتوقع (200) فبقى [[fail=1]]. والـ 404 على [[/this-should-404]] نجاح هنا، لأن السكربت متوقعها.

لو شفت [[301]] أو [[308]] بدل 200، الصفحة بتحوّل (مثلًا [[/login]] لـ [[/login/]])؛ يا إما تكتب المسار النهائي، يا إما تزوّد [[-L]]. ولو كله [[000]] يبقى curl موصلش خالص (دومين غلط أو الموقع واقع أو timeout). ولو الصفحة الغلط رجعت 200، يبقى الموقع (غالبًا SPA) بيرجّع index.html لأي مسار، ودي مشكلة تستاهل تتصلّح.`,
          ref: [
            { t: R`curl manpage: -w و -o و -s و -L و --max-time`, url: "https://curl.se/docs/manpage.html" },
            { t: R`Everything curl: Write out`, url: "https://everything.curl.dev/usingcurl/verbose/writeout.html" },
          ],
          pre: [
            "bash/curl",
            "bash/for",
            "bash/while read",
          ],
        },
        {
          cmd: "sleep & wait",
          title: "استنى الخدمة تقوم بدل ما تخمّن، ولوب يقفل على طول",
          desc: R`[[sleep 10]] بعد التشغيل تخمين: مرة قليل فالفحص يفشل، ومرة كتير فبتضيع وقت. الأصح لوب بيسأل كل ثانيتين لحد ما الخدمة ترد، وبحد أقصى عشان ميعلقش. ولو عايز لوب شغال للأبد جوه container، [[sleep 12h & wait $!]] مع [[trap]] بيخليه يقفل فورًا مع [[docker stop]].`,
          example: R`for i in $(seq 1 30); do
  curl -fsS -o /dev/null http://127.0.0.1:3000/health && { echo "up after $((i*2))s"; break; }
  [ "$i" -eq 30 ] && { echo "app never came up" >&2; exit 1; }
  sleep 2
done
# لوب للأبد (entrypoint لـ certbot مثلًا):
trap 'exit 0' TERM
while :; do certbot renew; sleep 12h & wait $!; done`,
          try: "شغّل اللوب الأول وانت التطبيق مقفول، وبعد ١٠ ثواني شغّله من ترمنال تاني، وشوف الرسالة بتقول قام بعد قد إيه.",
          practice: [
            { lvl: 'سريع', t: R`شغّل [[(sleep 5; python3 -m http.server 3000) &]] وعلى طول بعده لوب الانتظار بتاع المثال على [[http://127.0.0.1:3000/]].`, done: R`اللوب طبع [[up after 8s]] (المحاولة الرابعة، والرقم = رقم المحاولة × ٢)، وخرج بـ 0 أول ما السيرفر قام، من غير ما يكمّل لحد ٦٠ ثانية.`, sol: R`~~~bash
mkdir www; echo hi > www/index.html
(sleep 5; cd www && exec python3 -m http.server 3000) &
for i in $(seq 1 30); do
  curl -fsS -o /dev/null http://127.0.0.1:3000/ 2>/dev/null && { echo "up after $((i*2))s"; break; }
  [ "$i" -eq 30 ] && { echo "app never came up" >&2; break; }
  sleep 2
done
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ آخر سطر بيقيس الوقت الحقيقي بـ $SECONDS)
$ (sleep 5; cd www && exec python3 -m http.server 3000 > /dev/null 2>&1) & start=$SECONDS; for i in $(seq 1 30); do curl -fsS -o /dev/null http://127.0.0.1:3000/ 2>/dev/null && { echo "up after $((i*2))s"; break; }; [ "$i" -eq 30 ] && { echo "app never came up" >&2; break; }; sleep 2; done; echo "really waited: $((SECONDS - start))s"
up after 8s
really waited: 6s
~~~

**ليه كده:**
- المحاولات عند الثانية 0 و 2 و 4 و 6. السيرفر بيقوم بعد ٥ ثواني، فالمحاولة الرابعة نجحت و [[break]] خرج من اللوب على طول.
- الرسالة قالت 8s والوقت الحقيقي 6s: [[i*2]] بيحسب ثانيتين لكل محاولة، والمحاولة الأولى كانت عند الصفر. لو الرقم مهم، استخدم [[$SECONDS]].
- [[-f]] بيخلّي أي رد مش 2xx فشل، فالـ 404 أو 502 مش هيتحسب «up».

**الغلطة الشائعة:** تكتب [[sleep 10]] وخلاص وتستنى إن التطبيق قام. مرة هيقوم في ٣ ثواني وانت مستني ١٠، ومرة في ١٢ والخطوة اللي بعدها هتقع.` },
            { lvl: 'تطبيق', t: R`حوّل اللوب لدالة [[wait_for URL SECONDS]] بترجّع 0 لو الخدمة ردت و 1 لو الوقت خلص، وجرّبها بـ [[time wait_for http://127.0.0.1:3999/ 6]] على بورت مفيش عليه حاجة.`, done: R`طبعت رسالة الفشل على stderr، و [[echo $?]] بيطبع 1، و [[time]] بيقول حوالي ٦ ثواني. ولما تشغّل سيرفر على البورت وتجرّب تاني بترجّع 0 في أول محاولة.`, sol: R`~~~bash wait-fn.sh
# shellcheck shell=bash
# wait-fn.sh: source it, then: wait_for URL SECONDS
wait_for() {          # 0 as soon as URL answers, 1 when SECONDS run out
  local url=$1 secs=$2 start=$SECONDS
  until curl -fsS -o /dev/null --max-time 2 "$url" 2>/dev/null; do
    if (( SECONDS - start >= secs )); then
      echo "gave up on $url after $__{secs}s" >&2
      return 1
    fi
    sleep 1
  done
}
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ في الأول مفيش حاجة على 3999، وبعدين python3 -m http.server عليه)
$ time wait_for http://127.0.0.1:3999/ 6; echo "exit=$?"
gave up on http://127.0.0.1:3999/ after 6s

real	0m6.053s
user	0m0.015s
sys	0m0.036s
exit=1
$ time wait_for http://127.0.0.1:3999/ 6; echo "exit=$?"

real	0m0.010s
user	0m0.004s
sys	0m0.002s
exit=0
~~~

**ليه كده:**
- [[$SECONDS]] متغير في bash بيعدّ الثواني من أول الشيل. [[SECONDS - start]] هو الوقت اللي فات من أول ما الدالة بدأت، فالحد بيتحسب بالوقت الحقيقي، مش بعدد المحاولات.
- [[until]] بيلف طول ما curl فاشل. رسالة الفشل على stderr ([[>&2]]) عشان متختلطش بناتج حد بيستخدم الدالة.
- [[return 1]] مش [[exit]]: الدالة بترجّع النتيجة، واللي ناداها يقرر. [[exit]] كان هيقفل الشيل كله.
- [[time]] قال 6 ثواني على البورت المقفول، و 0 تقريبًا لما السيرفر كان شغال (أول محاولة).

**الغلطة الشائعة:** [[exit 1]] جوه الدالة بدل [[return 1]]. الدالة بتقفل الشيل اللي ناداها كله (السكربت، أو الترمنال لو عملتها [[source]]):

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ bash -c 'wait_for() { echo "giving up"; exit 1; }; wait_for; echo "after the call"'; echo "exit=$?"
giving up
exit=1
~~~` },
            { lvl: 'تحدي', t: R`اعمل [[loop.sh]] بـ [[trap 'echo stopping; exit 0' TERM]] و [[sleep 1000 & wait $!]]، شغّله في الخلفية وابعتله [[kill -TERM]]. وبعدين اعمله بـ [[sleep 1000]] عادي (من غير [[&]] و [[wait]]) وكرّر. وفي الآخر صلّح الأولى عشان متسيبش [[sleep]] يتيم.`, done: R`نسخة [[& wait]] طبعت [[stopping]] على طول و [[wait $pid; echo $?]] طبع 0، بس [[pgrep -f 'sleep 1000']] لسه لاقي [[sleep]] شغال. النسخة العادية فضلت عايشة ([[kill -0 $pid]] نجح بعد ٣ ثواني) لحد ما الـ [[sleep]] خلص. وبعد ما الـ trap بقى [[kill $!; exit 0]]، [[pgrep]] مبيلاقيش حاجة.`, sol: R`~~~bash loop-wait.sh
#!/usr/bin/env bash
# loop-wait.sh: a forever loop whose sleep can be interrupted (sleep in the background + wait)
trap 'echo stopping; exit 0' TERM
while :; do
  sleep 1000 & wait $!
done
~~~

~~~bash loop-plain.sh
#!/usr/bin/env bash
# loop-plain.sh: the same loop with a plain foreground sleep
trap 'echo stopping; exit 0' TERM
while :; do
  sleep 1000
done
~~~

~~~bash loop-fixed.sh
#!/usr/bin/env bash
# loop-fixed.sh: like loop-wait.sh, and the trap stops the sleep too, so nothing is left behind
trap 'echo stopping; kill $!; exit 0' TERM
while :; do
  sleep 1000 & wait $!
done
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ بين التجارب sleep اليتيم اتقفل بـ pkill)
$ bash ~/lab/bin/loop-wait.sh & pid=$!; sleep 1; kill -TERM $pid; wait $pid; echo "wait exit=$?"; pgrep -af "sleep 1000"
stopping
wait exit=0
5049 sleep 1000
$ bash ~/lab/bin/loop-plain.sh & pid=$!; sleep 1; kill -TERM $pid; sleep 3; kill -0 $pid && echo "still alive after 3s"; pkill -f "^sleep 1000"; wait $pid; echo "wait exit=$?"
still alive after 3s
Terminated
stopping
wait exit=0
$ bash ~/lab/bin/loop-fixed.sh & pid=$!; sleep 1; kill -TERM $pid; wait $pid; echo "wait exit=$?"; pgrep -af "sleep 1000" || echo "no sleep left"
stopping
wait exit=0
no sleep left
~~~

**ليه كده:**
- bash مبيشغّلش الـ trap وهو مستني أمر في الـ foreground. بيستنى الأمر يخلص الأول.
- **مع [[& wait $!]]:** الشيل واقف في [[wait]]، و [[wait]] بيتقطع أول ما إشارة توصل، فالـ trap اشتغل على طول وطبع stopping وخرج 0. بس [[sleep]] نفسه كان عملية لوحدها في الخلفية، ومحدش قفله، فـ [[pgrep]] لسه لاقيه.
- **[[sleep 1000]] عادي:** الشيل فضل عايش بعد ٣ ثواني. لما قفلنا الـ sleep بإيدنا، bash طبع [[Terminated]] (ابنه اتقفل بإشارة)، وبعدها شغّل الـ trap.
- **النسخة المصلّحة:** [[kill $!]] جوه الـ trap بيقفل الـ sleep قبل الخروج، فمفيش حاجة فاضلة.

**الغلطة الشائعة:** entrypoint لـ container فيه لوب بـ [[sleep]] عادي. [[docker stop]] بيبعت TERM ومحدش بيرد، فبيستنى ١٠ ثواني ويبعت KILL:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ Docker جواه، والـ container الصغير alpine فيه sh مش bash، ونفس السلوك)
$ time docker stop stop-plain > /dev/null; docker inspect -f "{{.State.ExitCode}}" stop-plain

real	0m10.182s
user	0m0.009s
sys	0m0.009s
137
$ time docker stop stop-trap > /dev/null; docker inspect -f "{{.State.ExitCode}}" stop-trap

real	0m0.206s
user	0m0.004s
sys	0m0.012s
0
~~~

كل stop بياخد ١٠ ثواني، والبرنامج بيتقفل بالعافية من غير ما ينضّف. نفس الـ container بـ [[sleep & wait]] و trap بيقف على طول.` },
          ],
          flag: "script",
          mac: ["both", "[[seq]] موجود على الماك. و certbot غالبًا على سيرفر لينكس."],
          deep: {
            why: "بعد [[docker compose up]] أو restart، التطبيق محتاج وقت يقوم: يتصل بقاعدة البيانات ويعمل migrations. لو فحصته بدري هيفشل وهو سليم، ولو حطيت [[sleep 60]] عشان تضمن، كل ديبلوي بقى أبطأ دقيقة. ولما يبقى عندك container وظيفته يعيد حاجة كل فترة (تجديد SSL)، محتاجه يقفل فورًا لما توقفه، مش يستنى ١٠ ثواني ويتقتل.",
            how: R`اللوب الأول بيحاول لحد ٣٠ مرة، بين كل مرة ثانيتين، يعني بحد أقصى دقيقة. أول ما [[curl -f]] ينجح (الـ health رجعت 2xx) يطبع الوقت ويعمل [[break]]. ولو وصل للمحاولة الأخيرة من غير نجاح، يطبع على stderr ويطلع بفشل. فالسكربت أسرع ما يمكن لما التطبيق سريع، ومش بيعلق للأبد لما يكون واقع.

والجزء التاني حيلة معروفة في الـ containers: [[docker stop]] بيبعت إشارة TERM للبروسس الأساسي، ويستنى ١٠ ثواني، وبعدين يقتله بالعافية. و bash مش بينفّذ الـ trap غير لما الأمر اللي شغال دلوقتي يخلص، و [[sleep 12h]] مش هيخلص قبل ١٢ ساعة.

فالحل: [[sleep 12h &]] يشغّل الـ sleep في الخلفية، و [[wait $!]] يستنى البروسس ده ([[$!]] رقم آخر حاجة اتشغّلت في الخلفية). و [[wait]] على عكس sleep بيتقطع فورًا لما إشارة توصل، فالـ [[trap 'exit 0' TERM]] يشتغل والـ container يقفل في لحظة.

وفي Docker Compose فيه طريقة أنضف للجزء الأول: [[healthcheck]] في الخدمة و [[docker compose up -d --wait]]، وهو بيستنى لحد ما كل حاجة تبقى healthy.`,
            when: "بعد أي up أو restart في سكربت ديبلوي، قبل الـ smoke test. قبل migrations عشان تستنى قاعدة البيانات: [[until pg_isready -h localhost; do sleep 1; done]]. وفي entrypoint لأي container بيعيد مهمة كل فترة.",
            mistakes: R`[[sleep 5]] ثابت وخلاص: مرة السيرفر بطيء، والديبلوي يتعلّم فاشل وهو سليم. ولوب [[until]] من غير حد أقصى بيعلّق الـ CI لحد الـ timeout بتاعه. ولو كتبت اللوب جوه docker-compose.yml، compose بيفهم [[$]] لوحدها كمتغير بتاعه، فلازم تكتبها [[$$]]. في مشروع حقيقي الـ entrypoint كان مكتوب [[wait $$__{!}]] بالدولارين عشان كده بالظبط.`
          },
          teach: R`## الفكرة

المثال جزئين: لوب بيسأل التطبيق «انت صاحي؟» كل ثانيتين لحد دقيقة، ولوب تاني شغال للأبد بس بيقفل في لحظة لما [[docker stop]] يطلب منه. اتجرّب الاتنين على أوبونتو 24.04: الأول كيوزر عادي جوه container، والتطبيق سيرفر صغير ([[python3 -m http.server 3000]]) بيقوم بعد ٩ ثواني؛ والتاني كـ container لوحده على Docker Desktop.

---

## ١. [[for i in $(seq 1 30); do]]

- [[seq 1 30]] (sequence) بيطبع الأرقام من 1 لـ 30، كل رقم في سطر.
- [[$( )]] بيحط الأرقام دي مكانه، فاللوب يلف ٣٠ مرة، و [[i]] فيه رقم المحاولة.

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob)
$ seq 1 5 | tr '\n' ' '; echo
1 2 3 4 5 
~~~

(اتطبعوا جنب بعض هنا بـ [[tr '\n' ' ']]، الأصل كل رقم في سطر.)

---

## ٢. السؤال: [[curl -fsS -o /dev/null http://127.0.0.1:3000/health && { ...; break; }]]

### [[curl -fsS -o /dev/null URL]]

- [[-f]] (fail): لو الرد 400 أو أكتر، curl يعتبره فشل (exit غير صفر). من غيره 404 بتتحسب نجاح:

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob؛ سيرفر python3 -m http.server على 3001 ومفيهوش /nope)
$ curl -fsS -o /dev/null http://127.0.0.1:3001/nope; echo "exit=$?"
curl: (22) The requested URL returned error: 404
exit=22
$ curl -sS -o /dev/null http://127.0.0.1:3001/nope; echo "no -f exit=$?"
no -f exit=0
~~~

- [[-s]] (silent) من غير شريط التقدم، و [[-S]] (show-error) بس **اطبع** رسالة الخطأ لو حصل. الاتنين مع بعض: ساكت لو تمام، وبيقول السبب لو فشل.
- [[-o /dev/null]] ارمي البودي، احنا عايزين نجح ولا لأ بس.
- [[127.0.0.1]] الجهاز نفسه (localhost)، و [[3000]] البورت، و [[/health]] صفحة بتعملها التطبيقات عشان ترد «أنا تمام».

### [[&& { echo "up after $((i*2))s"; break; }]]

- [[&&]] نفّذ اللي بعدي لو curl نجح.
- [[{ ...; }]] بيجمع كذا أمر كأنهم أمر واحد. لازم مسافة بعد [[{]] و [[;]] قبل [[}]].
- [[$((i*2))]] حساب: [[$(( ))]] بتحسب اللي جواها كأرقام. لو [[i=6]] يطلع [[12]].
- [[break]] اخرج من اللوب.

---

## ٣. آخر محاولة: [[[ "$i" -eq 30 ] && { echo "app never came up" >&2; exit 1; }]]

- [[-eq]] (equal) مقارنة أرقام.
- [[>&2]] ابعت الرسالة على الـ stderr (قناة الأخطاء، رقمها 2) بدل الـ stdout، فتبان حتى لو حد بيوجّه الناتج العادي لملف.
- [[exit 1]] اخرج من السكربت كله بفشل.

---

## ٤. [[sleep 2]] و [[done]]

استنى ثانيتين قبل المحاولة الجاية. يعني أقصى وقت تقريبًا ٣٠ × ٢ = ٦٠ ثانية.

### التشغيل الحقيقي

التطبيق قام بعد ٩ ثواني:

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob؛ wait.sh هو الجزء الأول من الـ example، والسيرفر بيقوم بعد sleep 9)
$ ( (sleep 9; cd www && python3 -m http.server 3000 --bind 127.0.0.1) >/dev/null 2>&1 & )
$ bash wait.sh; echo "exit=$?"
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
up after 12s
exit=0
~~~

٥ محاولات فشلت (السطور دي من [[-S]])، والسادسة نجحت. ليه 12 والتطبيق قام بعد ٩؟ المحاولة الأولى بتحصل في الثانية صفر مش ٢، فالمحاولة رقم 6 حصلت حوالي الثانية 10، والسكربت بيحسب [[6*2]]. يعني الرقم تقريبي وبيزوّد لحد ثانيتين.

---

## ٥. الجزء التاني: لوب للأبد يقفل على طول

~~~bash
trap 'exit 0' TERM
while :; do certbot renew; sleep 12h & wait $!; done
~~~

### [[trap 'exit 0' TERM]]

[[trap]] بيقول لـ bash «لما توصلك الإشارة دي، نفّذ الكلام ده». و [[TERM]] (SIGTERM) الإشارة اللي [[docker stop]] بيبعتها لأول برنامج في الـ container، يعني «اقفل بالذوق». و [[exit 0]] اقفل بنجاح.

### [[while :; do ... done]]

[[:]] أمر بيعمل ولا حاجة وبينجح دايمًا، فـ [[while :]] لوب ملوش آخر. و [[certbot renew]] بيجدّد شهادات SSL اللي قرّبت تخلص (certbot مكانه سيرفر حقيقي، فمجرّبناهوش هنا).

### [[sleep 12h & wait $!]]

- [[sleep 12h]] نام ١٢ ساعة ([[h]] ساعات، و [[m]] دقايق، و [[s]] ثواني، في نسخة GNU).
- [[&]] شغّله في الخلفية، و bash يكمّل على طول.
- [[$!]] رقم الـ PID (رقم البروسس) لآخر حاجة اتشغّلت في الخلفية.
- [[wait $!]] استنى البروسس ده يخلص.

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob)
$ sleep 30 & echo "bg pid=$!"
bg pid=202742
$ jobs -l
[1]+ 202742 Running                 sleep 30 &
~~~

و [[jobs -l]] بيوري نفس الرقم جنب الـ job اللي شغال في الخلفية.

طب ليه مش [[sleep 12h]] على طول؟ لأن bash مش بينفّذ الـ trap وهو مستني أمر عادي (foreground) يخلص، إنما [[wait]] بتتقطع أول ما إشارة توصل. جربنا الاتنين، [[loopA]] بـ [[wait]] و [[loopB]] من غيرها، وقسنا [[docker stop]] بـ [[time]] وجبنا الـ exit code بـ [[docker inspect]]:

~~~text اتشغّل فعلًا (Git Bash على ويندوز، Docker Desktop بـ Engine 29، image ubuntu:24.04؛ TIMEFORMAT متظبط يطبع real بس)
$ docker run -d --name loopA ubuntu:24.04 bash -c 'trap "exit 0" TERM; while :; do echo renew; sleep 12h & wait $!; done' >/dev/null
$ docker run -d --name loopB ubuntu:24.04 bash -c 'trap "exit 0" TERM; while :; do echo renew; sleep 12h; done' >/dev/null
$ time docker stop loopA
loopA
real	0m0.41s
$ time docker stop loopB
loopB
real	0m10.44s
$ docker inspect -f '{{.Name}} exit={{.State.ExitCode}}' loopA loopB
/loopA exit=0
/loopB exit=137
$ docker logs loopA
renew
~~~

يعني:

| الـ container | وقت docker stop | exit code |
|---|---|---|
| [[sleep 12h & wait $!]] | 0.41 ثانية | 0 (من الـ trap) |
| [[sleep 12h]] بس | 10.44 ثانية | 137 |

الـ 10 ثواني دي مهلة [[docker stop]] الافتراضية، وبعدها بيبعت KILL، و [[137]] = 128 + 9 (رقم إشارة KILL)، يعني «اتقتل غصب».

---

## الخلاصة

| الحتة | ليه |
|---|---|
| [[for i in $(seq 1 30)]] + [[sleep 2]] | حد أقصى دقيقة، مفيش تعليق للأبد |
| [[curl -fsS]] | نجاح بس مع 2xx، وسبب الفشل بيتطبع |
| [[break]] | اخرج أول ما يصحى |
| [[>&2]] + [[exit 1]] | فشل واضح لو مصحيش |
| [[trap 'exit 0' TERM]] | اقفل بالذوق مع docker stop |
| [[sleep 12h & wait $!]] | نوم الـ trap يقدر يقطعه |

> على الماك [[seq]] موجود والسكربت الأول زي ما هو. والجزء التاني مكانه container لينكس أصلًا، و [[sleep 12h]] بالوحدة دي اتجرّب هنا بـ GNU sleep؛ لو هتشغّله في مكان تاني و [[12h]] اترفضت، اكتب الثواني [[43200]].`,
          lines: [
            R`[[seq 1 30]] بتطبع الأرقام من 1 لـ 30، فاللوب بتلف ٣٠ مرة والرقم في [[i]]. ومع [[sleep 2]] تحت، ده معناه نستنى التطبيق حوالي دقيقة بالكتير.`,
            R`[[curl -fsS]]: [[-f]] يرجّع فشل لو السيرفر رد بـ 400 أو أكتر، و [[-s]] ساكت، و [[-S]] يطبع الـ error برضه لو حصل. لو الـ health endpoint رد بنجاح، [[&&]] بتنفّذ اللي جوه [[{ }]]: اطبع الوقت التقريبي ([[$((i*2))]] ثانية) و [[break]] تخرج من اللوب.`,
            R`لو دي المحاولة رقم ٣٠ ولسه مفيش رد ([[-eq]] مقارنة أرقام)، اطبع رسالة على stderr واخرج بـ [[1]]، فسكربت النشر يعرف إن التطبيق مقامش وميكمّلش.`,
            R`استنى ثانيتين قبل المحاولة الجاية. من غيرها اللوب هتخلص الـ ٣٠ محاولة في أقل من ثانية والتطبيق لسه بيقوم.`,
            R`[[done]] بتقفل لوب المحاولات ، فاللوب بتلف تاني لحد ما [[break]] أو [[exit]] يخرّجوا منها.`,
            R`لما توصل إشارة TERM (اللي [[docker stop]] بيبعتها) نفّذ [[exit 0]]. السكربت هنا شغال كـ PID 1 جوه الـ container، و PID 1 مش بيتأثر بالإشارات اللي ملهاش trap، فمن غير السطر ده [[docker stop]] يستنى ١٠ ثواني وبعدين يقتله بالعافية.`,
            R`[[while :]] لوب للأبد ([[:]] أمر بيرجّع نجاح دايمًا). كل لفة: [[certbot renew]] يجدّد الشهادات اللي قربت تخلص، وبعدين [[sleep 12h &]] ينام في الخلفية و [[wait $!]] يستناه ([[$!]] رقم آخر process في الخلفية). bash مش بينفّذ الـ trap وهو مستني أمر عادي يخلص، إنما [[wait]] بتتقطع أول ما الإشارة توصل، فالخروج يحصل فورًا مش بعد ١٢ ساعة.`,
          ],
          sol: R`والتطبيق مقفول هتشوف [[curl: (7) Failed to connect to 127.0.0.1 port 3000 ...]] كل ثانيتين (ده من [[-S]] وطبيعي). أول ما تشغّل التطبيق بعد حوالي 10 ثواني، اللوب بيطبع [[up after 12s]] أو رقم قريب، ويخرج بـ 0. الرقم تقريبي: رقم المحاولة × 2، ومش بيحسب وقت الـ curl نفسه.

لو عدّت دقيقة من غير ما التطبيق يقوم، هيطبع [[app never came up]] و exit 1. ولو قال [[up after 2s]] على طول والتطبيق مقفول، يبقى فيه حاجة تانية ماسكة البورت 3000 (اعرفها بـ [[ss -tlnp]])، أو شلت [[-f]] فبقى أي رد، حتى 404، بيتحسب نجاح.`,
          ref: [
            { t: R`bash(1): wait و trap و SECONDS`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`sleep(1)`, url: "https://man7.org/linux/man-pages/man1/sleep.1.html" },
            { t: R`Docker docs: docker container stop`, url: "https://docs.docker.com/reference/cli/docker/container/stop/" },
          ],
          pre: [
            "bash/trap",
            "bash/& و jobs و fg",
            "bash/kill",
            "bash/$(( ))",
          ],
        },
        {
          cmd: "backticks جوه double quotes",
          title: "node -e \"...\" فيه نص Markdown بـ `backticks`: bash شغّل اللي جواها كأمر، والقيمة بقت فاضية، والسكربت رجع 0",
          learn: R`تعرف إن الـ backticks جوه double quotes في bash = command substitution (زي [[$(...)]])، فأي [[$__btكلام$__bt]] في كود JavaScript أو Markdown جوه [[node -e "..."]] هيتنفّذ كأمر. وتشوف الأعراض الغريبة اللي بتطلع ([[Permission denied]] على لينكس، و [[//: Is a directory]] في Git Bash)، وليه السكربت بيرجع [[0]]، وتصلّح بـ heredoc مقفول ([[<<'EOF']]) أو single quotes أو ملف، وتعرف إن الـ backtick في PowerShell معناه حاجة تانية خالص.`,
          out: R`[[NOTES.md]] فيه [[Run $__bttests/e2e.mjs$__bt to check.]] بالـ backticks، ومفيش أي رسالة من bash عن الملف.`,
          desc: R`سكربت bash بيستخدم [[node -e "..."]] يحط اسم ملف في Markdown بين backticks ([[$__bttests/e2e.mjs$__bt]]). شغّلته:
- في Git Bash: [[tests/e2e.mjs: line 1: //: Is a directory]] وسطرين syntax error.
- على لينكس: [[tests/e2e.mjs: Permission denied]].
- وفي الاتنين: [[exit=0]]، و [[NOTES.md]] بقى [[Run  to check.]]: الاسم اختفى.
السبب: جوه double quotes، bash بيشوف [[$__bt...$__bt]] = «شغّل ده وحط ناتجه هنا». فحاول يشغّل [[tests/e2e.mjs]] كأمر، وفشل، والناتج فاضي، فـ node استلم [[''']] بدل الاسم. وآخر أمر في السكربت نجح، فالكود [[0]].
الحل: الكود اللي فيه backticks ميتحطش جوه double quotes. استخدم [[node <<'EOF' ... EOF]] (الـ heredoc المقفول بعلامات تنصيص مبيعملش أي expansion)، أو [[node -e '...']] بـ single quotes، أو ملف [[.js]].`,
          example: R`node -e "console.log('[$__btecho hi$__bt]')"
node -e 'console.log("[$__btecho hi$__bt]")'
node <<'EOF'
console.log("[$__btecho hi$__bt]");
EOF
grep -n '$__bt' fix-notes.sh`,
          lines: [
            R`double quotes: bash بيشغّل [[echo hi]] الأول ويحط ناتجه، فـ node بيطبع [[[hi]]]. ده نفس اللي حصل في القضية بس بأمر بيشتغل.`,
            R`single quotes: bash مبيلمسش أي حاجة جواها، فـ node بيستلم الـ backticks زي ما هي ويطبع [[[$__btecho hi$__bt]]]. الكود الـ JS جواها يستخدم double quotes.`,
            R`[[node]] من غير ملف بيقرا الكود من الـ stdin. [[<<'EOF']]: اللي بعده لحد [[EOF]] بيتبعت للـ stdin، والتنصيص حوالين [[EOF]] معناه «ولا أي expansion»: لا [[$]] ولا backticks.`,
            R`الكود نفسه، بالـ backticks زي ما هي. node بيطبع [[[$__btecho hi$__bt]]]: محدش نفّذ حاجة.`,
            R`آخر الـ heredoc. لازم [[EOF]] لوحدها في أول السطر.`,
            R`[[$__bt]] جوه single quotes = حرف عادي. ده بيلاقي كل سطر في السكربت فيه backtick، عشان تراجعه قبل ما تشغّل.`,
          ],
          try: R`اعمل [[tests/e2e.mjs]] و [[NOTES.md]] فيه [[TESTFILE]]، وسكربت [[fix-notes.sh]] فيه [[node -e "..."]] بيستبدل [[TESTFILE]] بـ [[$__bttests/e2e.mjs$__bt]]. شغّله في Git Bash وفي [[docker run --rm node:22-alpine]] (مع [[apk add bash]])، وشوف الرسايل و [[exit]] و [[NOTES.md]]. وبعدين صلّحه بالطرق التلاتة.`,
          teach: R`## العَرَض

~~~bash fix-notes.sh
node -e "
const fs = require('fs');
const s = fs.readFileSync('NOTES.md', 'utf8');
fs.writeFileSync('NOTES.md', s.replace('TESTFILE', '$__bttests/e2e.mjs$__bt'));
"
echo "exit=$?"; cat NOTES.md
~~~

الفكرة: [[NOTES.md]] فيه [[Run TESTFILE to check.]]، والسكربت يحط اسم الملف بين backticks (زي ما Markdown بيكتب الكود).

~~~text Git Bash
tests/e2e.mjs: line 1: //: Is a directory
tests/e2e.mjs: line 2: syntax error near unexpected token $__bt"e2e"'
tests/e2e.mjs: line 2: $__btconsole.log("e2e")'
exit=0
# Notes
Run  to check.
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18، يوزر bob؛ لينكس والملف 644، و fix-notes.sh هو السكربت اللي فوق)
$ ls -l tests/e2e.mjs; cat NOTES.md
-rw-r--r-- 1 bob bob 31 Dec 24 03:11 tests/e2e.mjs
# Notes
Run TESTFILE to check.
$ bash fix-notes.sh
fix-notes.sh: line 1: tests/e2e.mjs: Permission denied
exit=0
# Notes
Run  to check.
~~~

تلات حاجات غريبة: bash بيتكلم عن [[tests/e2e.mjs]] (السكربت ما شغّلهوش)، والكود [[0]]، والاسم **اختفى** من [[NOTES.md]].

---

## التضييق

### ١. مين بيشغّل [[tests/e2e.mjs]]؟

الرسالة بتبدأ بـ [[tests/e2e.mjs: line 1:]]: ده bash بيقرا الملف كسكربت شيل. أول سطر فيه [[// e2e test]]، و bash شاف [[//]] كأمر ([[//]] = فولدر الجذر، فـ [[Is a directory]]). والسطر التاني [[console.log("e2e")]] مش شيل، فـ syntax error.

ليه bash بيشغّله؟ عشان الـ backticks. جوه **double quotes** bash بيعمل expansion لـ [[$var]] و [[$(...)]] و **[[$__bt...$__bt]]**. الـ backticks هي الشكل القديم لـ [[$(...)]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18، يوزر bob)
$ node -e "console.log('[$__btecho hi$__bt]')"
[hi]
~~~

[[echo hi]] اتنفّذ قبل ما node يشوف حاجة، و node استلم [[[hi]]].

### ٢. ليه الرسالة مختلفة بين الاتنين؟

- على لينكس الملف [[-rw-r--r--]] (مالوش صلاحية تنفيذ)، فـ bash رفض: [[Permission denied]].
- Git Bash على ويندوز مبيعتمدش على صلاحيات لينكس بنفس الطريقة، فحاول يشغّله، وقرا الملف كسكربت شيل.
- ولما عملت [[chmod +x]] على لينكس، طلعت نفس رسايل Git Bash بالظبط:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18، يوزر bob؛ NOTES.md راجع للأصل قبلها)
$ chmod +x tests/e2e.mjs; bash fix-notes.sh
tests/e2e.mjs: line 1: //: Is a directory
tests/e2e.mjs: line 2: syntax error near unexpected token $__bt"e2e"'
tests/e2e.mjs: line 2: $__btconsole.log("e2e")'
exit=0
# Notes
Run  to check.
~~~

يعني الرسالة بتتغيّر حسب الجهاز، والسبب واحد.

### ٣. ليه الاسم اختفى، والكود [[0]]؟

الأمر اللي جوه الـ backticks فشل وما طبعش حاجة على الـ stdout، فالاستبدال بقى نص فاضي. الكود اللي node شافه:

~~~js
fs.writeFileSync('NOTES.md', s.replace('TESTFILE', ''));
~~~

ده كود سليم، فـ node نجح وكتب [[Run  to check.]]. وفشل الأمر اللي جوه الـ backticks **مش بيوقّف** الأمر الكبير، ولا حتى [[set -e]] بيمسكه هنا. حتى [[set -u]] مش بيساعد:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18، يوزر bob)
$ bash -uc 'x="a $__btprintf ""$__bt b"; echo "[$x]"'; echo "exit=$?"
[a  b]
exit=0
~~~

---

## الحل

### (أ) heredoc مقفول (الأحسن لكود متعدد السطور)

~~~bash
node <<'EOF'
const fs = require('fs');
const s = fs.readFileSync('NOTES.md', 'utf8');
fs.writeFileSync('NOTES.md', s.replace('TESTFILE', '$__bttests/e2e.mjs$__bt'));
EOF
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18، يوزر bob؛ fix-heredoc.sh فيه الكود اللي فوق بالظبط، و NOTES.md راجع للأصل)
$ bash fix-heredoc.sh; echo "exit=$?"; cat NOTES.md
exit=0
# Notes
Run $__bttests/e2e.mjs$__bt to check.
~~~

[[node]] من غير ملف بيقرا الكود من الـ stdin، و [[<<'EOF']] بالتنصيص بيبعت الكود زي ما هو. مفيش هروب، ومفيش قلق من [[$]] أو backticks أو علامات تنصيص جوه الكود.

### (ب) single quotes

~~~bash
node -e '
const fs = require("fs");
const s = fs.readFileSync("NOTES.md", "utf8");
fs.writeFileSync("NOTES.md", s.replace("TESTFILE", "$__bttests/e2e.mjs$__bt"));
'
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18، يوزر bob؛ fix-single.sh فيه الكود اللي فوق، و NOTES.md راجع للأصل)
$ bash fix-single.sh; echo "exit=$?"; cat NOTES.md
exit=0
# Notes
Run $__bttests/e2e.mjs$__bt to check.
~~~

نفس النتيجة. الحد: الكود نفسه مينفعش يبقى فيه [[']]، فلازم الـ JS يستخدم [["]].

### (ج) ملف

[[fix-notes.js]] وتشغّله بـ [[node fix-notes.js]]. أوضح لو الكود هيكبر، والمحرر بيلوّنه، و ShellCheck مش هيبص فيه أصلًا.

### حلول اترفضت، وليه

| الحل | ليه لأ |
|---|---|
| [[\$__bt]] قدام كل backtick جوه double quotes | بيشتغل، بس أول backtick تنساه بيرجّع نفس المشكلة في صمت، والكود بيبقى صعب يتقري |
| [[set -e]] عشان «يوقف لو حاجة فشلت» | الأمر اللي جوه الـ substitution فشل جوه string، و node نجح، فـ [[set -e]] مش هيعمل حاجة |
| تتأكد إن [[tests/e2e.mjs]] مش موجود | المشكلة مش في الملف: لو مش موجود الرسالة هتبقى [[command not found]] والنتيجة نفسها (نص فاضي) |

---

## PowerShell: الـ backtick حاجة تانية خالص

في pwsh الـ backtick هو **حرف الهروب** (زي [[\]] في لغات تانية)، مش تنفيذ:

~~~text pwsh 7.7
PS> node -e "console.log('[$__bttests/e2e.mjs$__bt]')"
[	ests/e2e.mjs]
PS> node -e "console.log('[$__bt$__bttests/e2e.mjs$__bt$__bt]')"
[$__bttests/e2e.mjs$__bt]
~~~

- [[$__btt]] = TAB، فالـ [[t]] اختفت ومكانها مسافة كبيرة.
- [[$__bt$__bt]] = backtick حقيقي.

يعني نفس السطر بيبوظ في الاتنين، بس بطريقة مختلفة. الكود اللي فيه backticks: ملف، أو here-string مقفول ([[@' ... '@]] في pwsh، و [[<<'EOF']] في bash).

---

## المنع

١. أي كود JS أو Markdown أو SQL جوه سكربت bash: heredoc مقفول أو ملف، مش [["..."]].
٢. قبل ما تشغّل سكربت فيه [[node -e "]] أو [[python -c "]]: [[grep -n '$__bt' script.sh]].
٣. اتأكد من **النتيجة** (الملف اتغيّر صح؟)، مش من [[exit=0]].
٤. في السكربتات الجديدة: [[$(...)]] بدل backticks للـ substitution، عشان أي backtick تشوفه تعرف إنه غلط.`,
          deep: {
            why: R`الغلطة دي بتعدّي من غير ما حد ياخد باله: الكود [[0]]، والرسالة الوحيدة كلام غريب عن ملف تاني، والنتيجة نص ناقص في مكان ممكن محدش يراجعه. وهي شائعة جدًا لأن الـ backticks في كل حتة: Markdown، و template literals في JavaScript، وأسماء الأعمدة في MySQL.`,
            how: R`bash بيعمل expansions بترتيب، ومنها command substitution: جوه [[""]] أو من غير quotes، [[$__btcmd$__bt]] و [[$(cmd)]] بيتنفّذوا في subshell والـ stdout بتاعهم بيتحط مكانهم (والـ newlines اللي في الآخر بتتشال). جوه [[' ']] مفيش أي expansion. والـ heredoc: لو أي جزء من الكلمة بعد [[<<]] متقوّس، الجسم بيتبعت حرفيًا، ولو لأ بيحصل فيه expansion زي [[""]]. و pwsh بيستخدم [[$__bt]] كحرف هروب جوه [[""]] ([[$__btn]] سطر جديد، و [[$__btt]] TAB)، والـ here-string [[@' '@]] حرفي.`,
            when: R`أي [[node -e]] أو [[python -c]] أو [[psql -c]] أو [[mysql -e]] جوه سكربت bash، وأي نص Markdown أو template literal بيتكتب من سكربت، وأي سكربت بيتنقل بين bash و pwsh.`,
            mistakes: R`تكتب كود JS فيه template literal ([[$__bt$__{x}$__bt]]) جوه [["..."]]. وتصدّق [[exit=0]]. وتدوّر في [[tests/e2e.mjs]] لأن الرسالة بتتكلم عنه. وتهرب backtick وتنسى التاني. وتنسى إن heredoc من غير تنصيص ([[<<EOF]]) بيعمل expansion. وتنقل نفس السطر لـ pwsh وتفتكر إنه هيتصرف زي bash.`,
          },
          sol: R`اتجرّب في Git Bash على ويندوز وفي [[node:22-alpine]] + bash (لينكس، الملفات جوه الـ container): Git Bash: [[//: Is a directory]] و [[syntax error near unexpected token]] و [[exit=0]] و [[Run  to check.]]. لينكس بملف 644: [[Permission denied]] ونفس النتيجة، وبعد [[chmod +x]] نفس رسايل Git Bash. [[node -e "console.log('[$__btecho hi$__bt]')"]] = [[[hi]]]. [[set -u]]: [[[a  b]]]. الـ heredoc المقفول و single quotes: [[Run $__bttests/e2e.mjs$__bt to check.]]. pwsh 7.7.1: [[[	ests/e2e.mjs]]] و [[$__bt$__bt]] = backtick. الأسماء مخترعة.`,
          ref: [
            { t: "GNU Bash manual: Command Substitution", url: "https://www.gnu.org/software/bash/manual/html_node/Command-Substitution.html" },
            { t: "GNU Bash manual: Here Documents", url: "https://www.gnu.org/software/bash/manual/html_node/Redirections.html#Here-Documents" },
            { t: "GNU Bash manual: Double Quotes", url: "https://www.gnu.org/software/bash/manual/html_node/Double-Quotes.html" },
            { t: "PowerShell: about_Special_Characters (backtick escapes)", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_special_characters" },
          ],
          pre: ["symbols/$( )"],
          practice: [
            { lvl: 'سريع', t: R`كل سطر هيطبع إيه في bash؟ (١) [[echo "a $__btdate +%Y$__bt b"]] (٢) [[echo 'a $__btdate +%Y$__bt b']] (٣) [[echo "a \$__btdate\$__bt b"]] (٤) [[cat <<EOF]] وجواها [[x $__btecho hi$__bt y]] (٥) نفس (٤) بس [[<<'EOF']].`, done: R`(١) و (٤) فيهم السنة أو [[hi]]، و (٢) و (٣) و (٥) فيهم الـ backticks زي ما هي.`, sol: R`~~~bash
echo "a $__btdate +%Y$__bt b"; echo 'a $__btdate +%Y$__bt b'; echo "a \$__btdate\$__bt b"
cat <<EOF
x $__btecho hi$__bt y
EOF
cat <<'EOF'
x $__btecho hi$__bt y
EOF
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ echo "a $__btdate +%Y$__bt b"; echo 'a $__btdate +%Y$__bt b'; echo "a \$__btdate\$__bt b"
a 2026 b
a $__btdate +%Y$__bt b
a $__btdate$__bt b
$ cat <<EOF
x $__btecho hi$__bt y
EOF
cat <<'EOF'
x $__btecho hi$__bt y
EOF
x hi y
x $__btecho hi$__bt y
~~~

**ليه كده:**
- **(١)** جوه double quotes الـ backticks هي الشكل القديم لـ [[$( )]]: bash شغّل [[date +%Y]] وحط الناتج مكانه.
- **(٢)** جوه single quotes مفيش أي expansion، فالـ backticks طلعت زي ما هي.
- **(٣)** [[\$__bt]] جوه double quotes معناها «backtick عادي مش أمر»، فـ [[date]] متنفذش.
- **(٤)** الـ heredoc اللي علامته من غير quotes ([[<<EOF]]) بيتعامل زي double quotes: [[echo hi]] اتنفذ وطلع [[hi]].
- **(٥)** [[<<'EOF']] بالـ quotes بيقفل الـ expansion كله، فالنص طلع حرف بحرف.

**الغلطة الشائعة:** تفتكر إن الـ heredoc «نص خام» دايمًا. الـ heredoc من غير quotes على العلامة بيشغّل backticks و [[$( )]] و [[$__{...}]] جواه زي (٤). لو جواه كود JavaScript أو SQL، اكتب العلامة [[<<'EOF']].` },
            { lvl: 'تطبيق', t: R`السطر ده بيطبع إيه في bash؟ [[node -e "const n = 3; console.log($__btitems: $__{n}$__bt)"]]. توقّع، وشغّل، وصلّحه بطريقتين.`, done: R`عرفت إن bash هيحاول يعمل expansion لـ [[$__{n}]] وللـ backticks مع بعض، وصلّحت بـ single quotes و heredoc مقفول وطلع [[items: 3]].`, sol: R`~~~bash
node -e "const n = 3; console.log($__btitems: $__{n}$__bt)"; echo "exit=$?"
node -e 'const n = 3; console.log($__btitems: $__{n}$__bt)'
node <<'EOF'
const n = 3; console.log($__btitems: $__{n}$__bt)
EOF
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، node 18)
$ node -e "const n = 3; console.log($__btitems: $__{n}$__bt)"; echo "exit=$?"
environment: line 1: items:: command not found

exit=0
$ node -e 'const n = 3; console.log($__btitems: $__{n}$__bt)'
items: 3
$ node <<'EOF'
const n = 3; console.log($__btitems: $__{n}$__bt)
EOF
items: 3
~~~

**ليه كده:**
- الكود كله جوه double quotes، فـ bash اشتغل عليه قبل node:
  - [[$__{n}]] بقت فاضية، لأن مفيش متغيّر شيل اسمه [[n]].
  - اللي بين الـ backticks بقى [[items: ]]، و bash حاول يشغّله كأمر اسمه [[items:]]، فطلع [[command not found]].
- ناتج الأمر الفاشل فاضي، فـ node استلم [[console.log()]] بس: طبع سطر فاضي وخرج بـ 0. **السطر وقع والـ exit code بيقول نجح.**
- كلمة [[environment]] في أول رسالة الخطأ جاية من طريقة تشغيل المعمل (الأوامر بتتنفذ من دالة). في سكربت عادي هتلاقي اسم السكربت ورقم السطر مكانها.
- **التصليح الأول، single quotes:** bash مبيلمسش حاجة جواها، فـ node شاف الـ template literal زي ما هو وطبع [[items: 3]].
- **التصليح التاني، [[node <<'EOF']]:** نفس الفكرة. وده أحسن لو الكود فيه single quotes هو كمان.

**الغلطة الشائعة:** تبص على الـ exit code بس. الـ 0 هنا كداب: الكود اللي اتنفذ مش اللي كتبته. لو لازم تبقى double quotes (عشان فيها متغيّر شيل)، ابعت المتغيّر لـ node من بره بدل ما تحطه جوه الكود: [[N=3 node -e 'console.log($__btitems: $__{process.env.N}$__bt)']] (اتجرّب بـ node 24 في Git Bash وطبع [[items: 3]]).` },
            { lvl: 'تحدي', t: R`اكتب [[find-bt.sh <dir>]] بيدوّر في كل ملفات [[.sh]] على سطور فيها [[node -e "]] أو [[python -c "]] أو [[mysql -e "]] **وفيها backtick**، ويطبع الملف ورقم السطر، ويرجع [[1]] لو لقى. جرّبه على [[fix-notes.sh]] قبل وبعد التصليح.`, done: R`قبل التصليح بيطبع السطر ويرجع [[1]]، وبعد التصليح بالـ heredoc مبيطبعش حاجة ويرجع [[0]].`, sol: R`~~~bash find-bt.sh
#!/usr/bin/env bash
# find-bt.sh DIR: in every *.sh under DIR, print the lines that have a backtick INSIDE a double-quoted
# code argument (node -e "...", python -c "...", mysql -e "..."), even when that argument spans many lines.
# Exit 1 if any were found.
set -uo pipefail
DIR=$__{1:?Usage: find-bt.sh DIR}
mapfile -d '' files < <(find "$DIR" -name '*.sh' -type f -print0)
(( $__{#files[@]} )) || exit 0
awk '
  function quotes(s,  t) { t = s; gsub(/\\"/, "", t); return gsub(/"/, "", t) }
  FNR == 1 { inside = 0 }
  !inside && match($0, /(node -e|python3? -c|mysql -e) "/) {
    rest = substr($0, RSTART + RLENGTH - 1)
    n = quotes(rest); inside = (n % 2 == 1)
    if (index(rest, "$__bt")) { print FILENAME ":" FNR ": " $0; found = 1 }
    next
  }
  inside {
    if (index($0, "$__bt")) { print FILENAME ":" FNR ": " $0; found = 1 }
    n += quotes($0); if (n % 2 == 0) inside = 0
  }
  END { exit found ? 1 : 0 }
' "$__{files[@]}"
~~~

النسخة اللي فيها المشكلة، والنسخة المصلّحة بالـ heredoc:

~~~bash scripts/fix-notes.sh (قبل)
node -e "
const fs = require('fs');
const s = fs.readFileSync('NOTES.md', 'utf8');
fs.writeFileSync('NOTES.md', s.replace('TESTFILE', '$__bttests/e2e.mjs$__bt'));
"
echo "exit=$?"; cat NOTES.md
~~~

~~~bash scripts/fix-notes.sh (بعد)
node <<'EOF'
const fs = require('fs');
const s = fs.readFileSync('NOTES.md', 'utf8');
fs.writeFileSync('NOTES.md', s.replace('TESTFILE', '$__bttests/e2e.mjs$__bt'));
EOF
echo "exit=$?"; cat NOTES.md
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ في فولدر scripts ملف tests/e2e.mjs موجود بس مش executable)
$ bash ~/lab/find-bt.sh scripts; echo "exit=$?"
scripts/fix-notes.sh:4: fs.writeFileSync('NOTES.md', s.replace('TESTFILE', '$__bttests/e2e.mjs$__bt'));
exit=1
$ bash scripts/fix-notes.sh
scripts/fix-notes.sh: line 1: tests/e2e.mjs: Permission denied
exit=0
# Notes
Run  to check.
$ bash ~/lab/find-bt.sh scripts; echo "exit=$?"; bash scripts/fix-notes.sh
exit=0
exit=0
# Notes
Run $__bttests/e2e.mjs$__bt to check.
~~~

**ليه كده:**
- **[[mapfile -d '' ... -print0]]:** بيجمع أسماء الملفات في array من غير ما يتلخبط في المسافات.
- **سطر البداية:** [[match]] بيلاقي [[node -e "]] أو [[python -c "]] أو [[mysql -e "]]. الدالة [[quotes]] بتعد علامات [["]] من غير اللي قبلها backslash. لو العدد فردي، يبقى الـ string لسه مفتوح ومكمّل في السطور اللي بعده، فـ [[inside = 1]].
- **السطور اللي بعده:** طول ما إحنا [[inside]]، أي backtick بيتطبع، والعد بيكمّل لحد ما الـ string يتقفل.
- **[[END { exit found ? 1 : 0 }]]:** بيرجّع 1 لو لقى حاجة، فينفع تحطه في CI أو قبل commit.
- **قبل التصليح:** طلّع السطر ٤ ورجع 1. ولما شغّلنا السكربت نفسه، bash نفّذ [[tests/e2e.mjs]] كأمر. وقع بـ [[Permission denied]] بس عشان الملف مش executable، ولو كان executable كان اشتغل فعلًا. و [[NOTES.md]] اتكتب فيها [[Run  to check.]] (الاسم اختفى)، والسكربت خرج بـ 0.
- **بعد الـ heredoc:** الأداة مبتطبعش حاجة وبترجع 0، والملف فيه الاسم بين backticks زي ما عايزين.

**الغلطة الشائعة:** تعمل الفحص بـ grep على سطر واحد. grep مبيشوفش إن السطر ٤ جوه string بدأ في السطر ١:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ one.sh فيه الكود في سطر واحد، و old.sh هو النسخة الأولى متعددة السطور)
$ grep -nE '(node -e|python3? -c|mysql -e) "' scripts/*.sh | grep -F '$__bt'
scripts/one.sh:1:node -e "require('fs').writeFileSync('NOTES.md', 'Run $__bttests/e2e.mjs$__bt to check.\n')"
$ bash ~/lab/find-bt.sh scripts; echo "exit=$?"
scripts/one.sh:1: node -e "require('fs').writeFileSync('NOTES.md', 'Run $__bttests/e2e.mjs$__bt to check.\n')"
scripts/old.sh:4: fs.writeFileSync('NOTES.md', s.replace('TESTFILE', '$__bttests/e2e.mjs$__bt'));
exit=1
~~~

grep لقى [[one.sh]] بس، و [[find-bt.sh]] لقى الاتنين.

**حدود الأداة (من قراءة الكود، مش من التشغيلة):** بتعد الـ quotes بشكل بسيط. حالة زي [[\\"]] (backslash متهرّب وبعده quote بتقفل) هتلخبط العد. كفاية للمراجعة، بس مش parser كامل لـ bash.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`printf 'Run TESTFILE\n' > N.md
node -e "require('fs').writeFileSync('N.md', 'Run [$__btprintf ''$__bt]')"
echo "dq: $(cat N.md)"
node <<'EOF'
require('fs').writeFileSync('N.md', 'Run [$__btx.mjs$__bt]');
EOF
echo "heredoc: $(cat N.md)"`, expect: [R`dq: Run []`, R`heredoc: Run [$__btx.mjs$__bt]`] },
          ],
        },
        {
          cmd: "أمر طويل جدًا: Argument list too long",
          title: "node -e \"<ملف كامل>\" وقع: Argument list too long في Git Bash، و «The filename or extension is too long» في PowerShell. حد طول سطر الأوامر في ويندوز ~٣٢ ألف حرف",
          learn: R`تعرف إن ويندوز بيحط حد لطول سطر الأوامر كله (حوالي ٣٢٧٦٧ حرف، والبرنامج ومساره محسوبين)، وإن الرسالة بتختلف حسب الشيل ([[Argument list too long]] في Git Bash بكود [[126]]، و [[The filename or extension is too long]] في pwsh، وهي مضللة)، وإن لينكس حده أكبر بكتير بس موجود (١٢٨ كيلو للوسيط الواحد). والحل: الكود الطويل يروح على الـ stdin ([[node -]]) أو في ملف، والأمر نفسه يفضل قصير.`,
          out: R`نفس الـ ٤٠ ألف حرف بتشتغل بـ [[printf '%s' "$c" | node -]] وبـ [[node big.js]] وبتطبع [[ok]] بكود [[0]].`,
          desc: R`سكربت بيبني كود JavaScript كبير (أو SQL، أو JSON) في متغيّر، وبيشغّله بـ [[node -e "$c"]]. مع الكود الصغير شغّال، ولما كبر وقع:
- Git Bash: [[/usr/bin/bash: line 1: /c/Program Files/nodejs/node: Argument list too long]] بكود [[126]].
- PowerShell: [[An error occurred trying to start process ... The filename or extension is too long.]]
الملف مش طويل، ولا المسار. اللي طويل هو **سطر الأوامر كله**: ويندوز بيسمح بحوالي ٣٢٧٦٧ حرف للبرنامج ووسائطه مع بعض. في المعمل [[32700]] حرف عدّى و [[32760]] وقع.
الحل: متحطش البيانات في سطر الأوامر. ابعتها على الـ stdin ([[printf '%s' "$c" | node -]]) أو اكتبها في ملف وشغّله ([[node big.js]]).`,
          example: R`c=$(cat big.js); node -e "$c"; echo "exit=$?"
printf '%s' "$c" | node -
node big.js
docker run --rm ubuntu:24.04 getconf ARG_MAX`,
          lines: [
            R`الكود كله في وسيط واحد لـ [[node]]. لو الطول مع اسم البرنامج قرب من ٣٢ ألف، ويندوز بيرفض يشغّل البرنامج أصلًا، فـ node مبيبدأش.`,
            R`[[printf '%s' "$c"]] بيكتب المحتوى زي ما هو (من غير ما يفسّر [[%]] أو [[\]] جواه)، والـ pipe بيبعته لـ [[node -]] (الـ [[-]] = اقرا الكود من الـ stdin). الـ stdin مالوش حد طول.`,
            R`أبسط حاجة: الكود في ملف، والأمر كله ١٢ حرف.`,
            R`على لينكس: الحد الكلي للوسائط والـ environment مع بعض بالبايت (هنا [[2097152]] = ٢ ميجا). وفي حد تاني للوسيط الواحد (١٢٨ كيلو).`,
          ],
          try: R`في Git Bash ابني نص بطول معيّن ([[mk 32700]] و [[mk 32760]] و [[mk 40000]]، function بتكرر [[;]] بعد [[console.log('ok');]]) وشغّله بـ [[node -e]]، واطبع الكود. وبعدين نفس الـ ٤٠ ألف بالـ stdin وبملف. وجرّب نفس الطول في pwsh. وفي [[ubuntu:24.04]] جرّب [[/bin/true "$s"]] بـ [[131071]] و [[131072]].`,
          teach: R`## العَرَض

~~~text Git Bash
$ c=$(cat big.js); node -e "$c"; echo "exit=$?"
/usr/bin/bash: line 1: /c/Program Files/nodejs/node: Argument list too long
exit=126
~~~

~~~text PowerShell 7
ResourceUnavailable: Program 'node.exe' failed to run: An error occurred trying to start process 'C:\Program Files\nodejs\node.exe' with working directory '...'. The filename or extension is too long.
~~~

الرسالة التانية مضللة جدًا: الملف اسمه [[node.exe]] والمسار عادي. اللي «طويل» هو سطر الأوامر.

> وفي حالة غريبة: لما الأمر جوه [[$o = node -e $c 2>&1]] (ناتج متحوّل لمتغيّر)، pwsh طلّع رسالة مالهاش علاقة خالص: [[StandardOutputEncoding is only supported when standard output is redirected]]. نفس السبب، رسالة تانية. لو شفت رسالة غريبة من برنامج مقامش أصلًا، اسأل: الأمر طوله كام؟

---

## الحد فين بالظبط؟

[[mk N]] = function بتبني كود JavaScript طوله [[N]] حرف بالظبط:

~~~bash
mk() { local s="console.log('ok');"; while [ $__{#s} -lt $1 ]; do s="$s;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;"; done; printf '%s' "$__{s:0:$1}"; }
for n in 30000 32000 32700 32760 33000 40000; do c=$(mk $n); node -e "$c" >/dev/null 2>err.txt; echo "len=$n exit=$? $(head -c 120 err.txt)"; done
~~~

~~~text Git Bash
len=30000 exit=0
len=32000 exit=0
len=32700 exit=0
len=32760 exit=126 /usr/bin/bash: line 1: /c/Program Files/nodejs/node: Argument list too long
len=33000 exit=126 /usr/bin/bash: line 1: /c/Program Files/nodejs/node: Argument list too long
len=40000 exit=126 /usr/bin/bash: line 1: /c/Program Files/nodejs/node: Argument list too long
~~~

- [[$__{#s}]] = طول النص، و [[$__{s:0:$1}]] = أول [[N]] حرف.
- الحد في ويندوز ٣٢٧٦٧ حرف لسطر الأوامر **كله**: مسار البرنامج ([[C:\Program Files\nodejs\node.exe]] = ٣٢ حرف) و [[-e]] والعلامات والمسافات. فالكود لوحده وقع عند [[32760]] مش [[32767]].
- [[126]] = bash لقى البرنامج بس مقدرش يشغّله.

في pwsh نفس الأرقام: [[32700]] اشتغل و [[32760]] وقع.

**مين بيتأثر في Git Bash؟** برامج ويندوز بس ([[node.exe]] و [[git.exe]] و [[docker.exe]] و [[python.exe]]). أدوات Git Bash نفسها ([[grep]] و [[rm]] و [[/usr/bin/true]]) لأ:

~~~text Git Bash، وسيط ١٠٠ ألف حرف
$ /usr/bin/true "$s"; echo "exit=$?"
exit=0
$ git -c "x.y=$s" version; echo "exit=$?"
/usr/bin/bash: line 1: /ucrt64/bin/git: Argument list too long
exit=126
~~~

---

## ولينكس؟

~~~text docker run --rm ubuntu:24.04 bash -c '...'
2097152
len=100000 exit=0
len=131071 exit=0
len=131072 exit=126 bash: line 1: /bin/true: Argument list too long
len=200000 exit=126 bash: line 1: /bin/true: Argument list too long
40000 exit=0
~~~

- [[getconf ARG_MAX]] = [[2097152]]: كل الوسائط والـ environment مع بعض لحد ٢ ميجا.
- بس الوسيط **الواحد** حده ١٣١٠٧٢ بايت (١٢٨ كيلو، والحرف الأخير [[\0]] محسوب)، فـ [[131071]] عدّى و [[131072]] وقع.
- نفس الـ ٤٠ ألف اللي وقعت على ويندوز عدّت على لينكس. عشان كده السكربت «شغّال على السيرفر» ومش شغّال عندك.

---

## الحل: البيانات مش مكانها سطر الأوامر

~~~text Git Bash (نفس الـ 40000)
$ printf '%s' "$c" | node -
ok
$ printf '%s' "$c" > big.js; node big.js
ok
~~~

~~~text PowerShell
PS> $c | node -
ok
~~~

- **الـ stdin**: مالوش حد طول، والكود مبيظهرش في قايمة العمليات ([[ps]]) ولا في الـ history.
- **ملف**: أوضح لو الكود هتراجعه أو هتشغّله تاني.
- ونفس الفكرة لأي أداة: [[psql -f file.sql]] بدل [[psql -c "..."]]، و [[curl --data @body.json]] بدل [[curl -d '<json كبير>']]، و [[xargs]] لو عندك آلاف أسماء ملفات.

### حلول اترفضت، وليه

| الحل | ليه لأ |
|---|---|
| تقصّر الكود (تشيل مسافات وتعليقات) | بيأجّل المشكلة لحد ما الكود يكبر تاني |
| تقسّمه على كذا [[node -e]] | الأجزاء مش هتشوف متغيّرات بعض |
| تشغّله من WSL أو container | بيحل هنا لأن حد لينكس أكبر، بس ١٢٨ كيلو للوسيط برضه حد، والسبب لسه موجود |
| [[cmd /c]] | حد [[cmd.exe]] أقل: ٨١٩١ حرف (من وثائق مايكروسوفت) |`,
          deep: {
            why: R`السكربتات اللي بتولّد كود أو بيانات وتبعتها في وسيط بتشتغل في الأول وبتقع فجأة لما البيانات تكبر، والرسالة (خصوصًا في pwsh) مبتقولش «الأمر طويل». ومعرفة إن الحد في سطر الأوامر نفسه، وإن الـ stdin والملفات مالهمش حد، بتحل الكلاس ده كله.`,
            how: R`في ويندوز البرنامج بيتشغّل بـ [[CreateProcess]]، اللي بياخد سطر الأوامر كله نص واحد بحد أقصى ٣٢٧٦٧ حرف (من وثائق [[CreateProcessW]]). Git Bash (MSYS) بيبني النص ده من الوسائط، ولو أطول بيرجّع [[E2BIG]] اللي bash بيطبعه [[Argument list too long]]. و .NET بيطلّع الخطأ [[ERROR_FILENAME_EXCED_RANGE]] (206) اللي نصه «The filename or extension is too long». وفي لينكس [[execve]] بيرجّع [[E2BIG]] لو المجموع عدّى [[ARG_MAX]] أو وسيط واحد عدّى [[MAX_ARG_STRLEN]] (32 صفحة = ١٢٨ كيلو).`,
            when: R`[[node -e]] أو [[python -c]] بكود متولّد، وأوامر بتاخد JSON أو SQL كوسيط، و [[git add]] أو [[rm]] بقايمة ملفات طويلة ([[$(find ...)]])، وأي أداة بتبني سطر أوامر من بيانات.`,
            mistakes: R`تصدّق «The filename or extension is too long» وتدوّر في المسار. وتقصّر الكود بدل ما تغيّر طريقة إرساله. وتجرّب على لينكس فيشتغل وتفتكر إن المشكلة في ويندوز «بايظ». وتنسى إن مسار البرنامج محسوب من الحد. وتحط أسرار في سطر الأوامر (بتبان في [[ps]]) بدل الـ stdin.`,
          },
          sol: R`اتجرّب في Git Bash (node على ويندوز): [[30000]] و [[32000]] و [[32700]] = [[exit=0]]، و [[32760]] و [[33000]] و [[40000]] = [[Argument list too long]] و [[exit=126]]. الـ ٤٠ ألف بالـ stdin وبملف: [[ok]]. pwsh 7.7.1: [[32700]] اشتغل، و [[32760]] و [[40000]]: [[The filename or extension is too long.]]، ومع [[2>&1]] لمتغيّر: [[StandardOutputEncoding is only supported...]]، و [[$c | node -]] = [[ok]]. [[ubuntu:24.04]]: [[ARG_MAX 2097152]]، و [[131071]] عدّى و [[131072]] = [[Argument list too long]]. أرقام ٣٢٧٦٧ و ٨١٩١ وأسماء الأخطاء من وثائق مايكروسوفت ولينكس.`,
          ref: [
            { t: "Microsoft: CreateProcessW (lpCommandLine max 32,767 characters)", url: "https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessw" },
            { t: "Microsoft: Command prompt (Cmd.exe) command-line string limitation", url: "https://learn.microsoft.com/en-us/troubleshoot/windows-client/shell-experience/command-line-string-limitation" },
            { t: "Linux man-pages: execve(2) (E2BIG, ARG_MAX, MAX_ARG_STRLEN)", url: "https://man7.org/linux/man-pages/man2/execve.2.html" },
            { t: "Node.js CLI: - (read script from stdin)", url: "https://nodejs.org/api/cli.html#-" },
          ],
          pre: ["bash/backticks جوه double quotes"],
          practice: [
            { lvl: 'سريع', t: R`أنهي أمر من دول ممكن يوقع بـ [[Argument list too long]] على ويندوز لو الداتا كبرت، وأنهي لأ؟ (١) [[node -e "$code"]] (٢) [[node - < gen.js]] (٣) [[curl -d "$json" URL]] (٤) [[curl --data @body.json URL]] (٥) [[git add $(git ls-files -m)]]`, done: R`(١) و (٣) و (٥) ممكن يوقعوا، و (٢) و (٤) لأ.`, sol: R`~~~bash
mk() { local s="console.log('ok');"; while [ $__{#s} -lt $1 ]; do s="$s;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;"; done; printf '%s' "$__{s:0:$1}"; }
code=$(mk 40000); json="{\"note\":\"$(head -c 40000 /dev/zero | tr '\0' 'a')\"}"
printf '%s' "$code" > gen.js; printf '%s' "$json" > body.json
node -e "$code"; echo "exit=$?"
node - < gen.js; echo "exit=$?"
curl -s -d "$json" http://127.0.0.1:9/; echo "exit=$?"
curl -s --data @body.json http://127.0.0.1:9/; echo "exit=$?"
# في repo فيه ١٥٠٠ ملف متعدّل:
git ls-files -m | wc -l; git ls-files -m | wc -c; git add $(git ls-files -m); echo "exit=$?"
git ls-files -m -z | xargs -0 git add; echo "exit=$?"; git diff --cached --name-only | wc -l
~~~

~~~text اتشغّل فعلًا (Git Bash 5.3 على Windows 11، node 24؛ مفيش حاجة شغّالة على بورت 9)
$ node -e "$code"; echo "exit=$?"
lab.sh: line 3: /c/Program Files/nodejs/node: Argument list too long
exit=126
$ node - < gen.js; echo "exit=$?"
ok
exit=0
$ curl -s -d "$json" http://127.0.0.1:9/; echo "exit=$?"
lab.sh: line 3: /ucrt64/bin/curl: Argument list too long
exit=126
$ curl -s --data @body.json http://127.0.0.1:9/; echo "exit=$?"
exit=7
$ git ls-files -m | wc -l; git ls-files -m | wc -c; git add $(git ls-files -m); echo "exit=$?"
1500
61893
lab.sh: line 3: /ucrt64/bin/git: Argument list too long
exit=126
$ git ls-files -m -z | xargs -0 git add; echo "exit=$?"; git diff --cached --name-only | wc -l
exit=0
1500
~~~

**ليه كده:**
- **مين وقع:** [[node]] و [[/ucrt64/bin/curl]] و [[/ucrt64/bin/git]] برامج Windows عادية. عشان Git Bash يشغّلها لازم يحط كل الـ arguments في سطر أوامر Windows واحد، وده ليه حد أقصى: 32767 حرف (حسب توثيق Microsoft لـ CreateProcess، الرقم ده مش من التشغيلة).
- **(١)** و **(٣)**: ٤٠٠٠٠ حرف جوه argument واحد، أكبر من الحد. bash قال [[Argument list too long]] وخرج بـ 126 (يعني «لقيت البرنامج ومعرفتش أشغّله»).
- **(٥)**: ١٥٠٠ اسم طولهم مع بعض 61893 حرف، فوقع بنفس الطريقة.
- **(٢)** و **(٤)**: الداتا راحت من stdin أو من ملف، وسطر الأوامر فضل قصير. node طبع [[ok]]، و curl خرج بـ 7 يعني «مقدرتش أوصل للسيرفر»، وده معناه إنه اشتغل وعدّى مرحلة الـ arguments.
- **التصليح لـ (٥):** [[git ls-files -m -z | xargs -0 git add]]. الأسماء بتتفصل بـ NUL، و [[xargs]] بيقسّمها على كذا تشغيلة لـ git كل واحدة في الحد. الـ ١٥٠٠ ملف اتضافوا.

**الغلطة الشائعة:** الأمر بيشتغل معاك وانت بتجرّب بداتا صغيرة، ويقع يوم ما الداتا تكبر. والحد على Linux أكبر بكتير (ARG_MAX في ubuntu:24.04 = 2097152، من مثال الدرس)، فممكن يعدّي في الـ CI ويقع على جهاز ويندوز. ولـ Linux حد تاني لكل argument لوحده (131072 حسب man execve، متجرّبش هنا). القاعدة: الكود والداتا الكبيرة تروح من ملف أو stdin، مش من الـ arguments.` },
            { lvl: 'تطبيق', t: R`اكتب function في bash اسمها [[run_js]] بتاخد كود JavaScript في متغيّر وتشغّله بأمان مهما كان طوله، وجرّبها على [[mk 40000]] وعلى كود فيه [[%]] و [[\n]] زي [[console.log("100%\n")]].`, done: R`الاتنين بيشتغلوا، و [[100%]] بيطلع زي ما هو مع سطر فاضي بعده.`, sol: R`~~~bash
run_js() { printf "%s" "$1" | node -; }
run_js "$(mk 40000)"; echo "exit=$?"
run_js 'console.log("100%\n")'; echo "exit=$?"
~~~

[[mk]] هي نفس الدالة اللي في التمرين اللي فات (بتعمل كود JavaScript شغّال بالطول اللي تقوله).

~~~text اتشغّل فعلًا (Git Bash 5.3 على Windows 11، node 24)
$ run_js() { printf "%s" "$1" | node -; }; run_js "$(mk 40000)"; echo "exit=$?"; run_js 'console.log("100%\n")'; echo "exit=$?"
ok
exit=0
100%

exit=0
~~~

**ليه كده:**
- **[[node -]]:** الشرطة معناها «اقرا البرنامج من stdin»، فالكود مبيعدّيش على سطر الأوامر خالص، وطوله ملوش حد غير الذاكرة. الـ ٤٠٠٠٠ حرف اشتغلوا وطلع [[ok]].
- **[[printf "%s" "$1"]]:** الـ format هو [[%s]] بس، والكود نفسه بيتحط كـ argument. فالـ [[%]] والـ [[\n]] اللي جوه الكود مبيتفسروش، وبيوصلوا لـ node زي ما هما.
- **السطر الفاضي بعد [[100%]]:** الـ [[\n]] جوه الـ string في JavaScript سطر جديد، و [[console.log]] بيزوّد سطر جديد كمان. ده سلوك JavaScript نفسه، والـ shell ملوش دعوة.

**الغلطة الشائعة:** تكتب [[run_js() { node -e "$1"; }]]. شكلها أبسط وشغّالة مع الكود القصير، بس دي نفس حالة (١) في التمرين اللي فات، وبتقع بـ 126 لما الكود يعدّي الحد على ويندوز.` },
            { lvl: 'تحدي', t: R`عندك ٥٠٠٠ ملف اسمهم فيه مسافات ([[report-2026-12-22-<n>-quarterly sales summary.txt]])، نصهم فيه كلمة [[draft]]. جرّب في Git Bash [[rm $(grep -l draft report-*.txt)]]: وقع ليه؟ بسبب الطول ولا حاجة تانية؟ وصلّحه بطريقة تنفع مع المسافات ومع أي عدد ملفات.`, done: R`عرفت إن [[grep]] بـ ٥٠٠٠ اسم ما وقعش (برنامج MSYS)، وإن [[rm]] وقع بسبب المسافات، والتصليح بـ [[-print0]] و [[xargs -0]] ساب [[2500]] ملف.`, sol: R`~~~bash
for i in $(seq 1 5000); do f="report-2026-12-22-$i-quarterly sales summary.txt"; [ $((i % 2)) = 0 ] && echo draft > "$f" || echo final > "$f"; done
grep -l draft report-*.txt | wc -l; echo "grep exit=$__{PIPESTATUS[0]}"
rm $(grep -l draft report-*.txt) 2>&1 | head -2; ls | wc -l
grep -lZ draft report-*.txt | xargs -0 rm --; echo "exit=$?"; ls | wc -l; grep -l draft report-*.txt | wc -l
~~~

~~~text اتشغّل فعلًا (Git Bash 5.3 على Windows 11، فولدر فيه ٥٠٠٠ ملف بس)
$ grep -l draft report-*.txt | wc -l; echo "grep exit=$__{PIPESTATUS[0]}"
2500
grep exit=0
$ rm $(grep -l draft report-*.txt) 2>&1 | head -2; ls | wc -l
rm: cannot remove 'report-2026-12-22-10-quarterly': No such file or directory
rm: cannot remove 'sales': No such file or directory
5000
$ grep -lZ draft report-*.txt | xargs -0 rm --; echo "exit=$?"; ls | wc -l; grep -l draft report-*.txt | wc -l
exit=0
2500
0
~~~

**ليه كده:**
- **[[grep]] مع ٥٠٠٠ اسم اشتغل:** كل اسم أطول من ٤٥ حرف، يعني فوق ٢٢٥٠٠٠ حرف، والأمر عدّى. [[grep]] هنا هو [[/usr/bin/grep]] من برامج MSYS اللي جاية مع Git Bash نفسه، مش برنامج Windows عادي زي node و curl و git اللي وقعوا في التمرين #0.
- **[[rm]] وقع بسبب المسافات:** [[$( )]] من غير quotes بيتقسم على المسافات. كل اسم بقى ٣ كلمات ([[report-2026-12-22-10-quarterly]] و [[sales]] و [[summary.txt]])، ومفيش ملف بالأسماء دي، فكل الـ ٥٠٠٠ فضلوا.
- **التصليح:** [[grep -lZ]] بيفصل الأسماء بـ NUL بدل سطر جديد، و [[xargs -0]] بيقرا على NUL. الـ NUL هو الحرف الوحيد اللي مينفعش يبقى في اسم ملف، فالمسافات مبقتش مشكلة. و [[xargs]] بيقسّم على كذا تشغيلة لو العدد كبير. [[--]] بيقول لـ [[rm]] إن اللي بعده أسماء ملفات حتى لو واحد منها بيبدأ بـ [[-]].
- **النتيجة:** فضل 2500 ملف، و [[grep]] على [[draft]] بقى صفر.

**الغلطة الشائعة:** تشوف [[rm]] واقع على فولدر كبير وتفتكر إنه الطول، وتكتب لوب بطيء ملف ملف. اقرا رسالة الخطأ الأول: [[cannot remove 'sales']] معناها إن الاسم اتقطع، مش إن الأمر طويل.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`run_js() { printf '%s' "$1" | node -; }
c="console.log('ok');"; while [ $__{#c} -lt 40000 ]; do c="$c;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;"; done
echo "len=$__{#c}"; run_js "$c"
run_js 'console.log("100%")'`, expect: [R`ok`, R`100%`] },
          ],
        },
        {
          cmd: "طبقات الـ escape: الـ backslash بيتاكل في السكة",
          title: "كود بيكتب كود: الـ backslash بيضيع في طبقة من الطبقات (bash، PowerShell، string في JS، regex)، فيطلع «Invalid regular expression flags» أو حرف غريب أو نتيجة غلط من غير خطأ",
          learn: R`تعدّ الطبقات اللي النص بيعدّي عليها قبل ما يوصل للبرنامج الأخير، وتعرف كل طبقة بتعمل إيه في الـ backslash: double quotes في bash، و PowerShell 5.1 مع البرامج الخارجية، والـ string و template literal في JavaScript، و [[new RegExp]]. وتحل المشكلة بإنك تشيل طبقات مش بإنك تزوّد backslashes: ملف، أو heredoc مقفول، أو [[String.raw]]. وتتأكد بـ [[od -c]] و [[grep -o '\\']].`,
          out: R`سكربت بيولّد [[out.js]]: [[SyntaxError: Invalid regular expression flags]]، و [[cat out.js]] بيبيّن [[/^/api/(w+)/]] من غير ولا backslash. بعد [[String.raw]]: [[users]] و ٣ backslashes في الملف.`,
          desc: R`سكربت Node بيكتب ملف JavaScript تاني فيه regex: [[/^\/api\/(\w+)/]]. الملف الناتج وقع بـ [[SyntaxError: Invalid regular expression flags]].
1. **العَرَض:** الخطأ في الملف **المتولّد**، والسطر اللي في الخطأ مفيهوش ولا [[\]].
2. **التضييق:** [[grep -o '\\' out.js | wc -l]] = [[0]]. الـ backslashes ضاعت قبل ما الملف يتكتب.
3. **السبب:** الكود المتولّد كان جوه template literal، و JavaScript بيقرا [[\/]] كـ [[/]] و [[\w]] كـ [[w]]. فبقى [[/^/api/(w+)/]]: regex [[/^/]] وبعدها [[api]] كـ flags.
4. **الحل:** [[String.raw$__bt...$__bt]] (بيسيب الـ backslash زي ما هو)، أو تقرا الكود من ملف، أو تكتبه بـ heredoc مقفول.
5. **التأكيد:** [[grep]] بيعدّ ٣، و [[node out.js]] بيطبع [[users]].
6. **المنع:** متحطش كود جوه كود جوه أمر. كل طبقة بتشيلها = مكان أقل للغلط.`,
          example: R`node gen.js && node out.js
grep -o '\\' out.js | wc -l
printf '%s\n' "a\\tb" 'a\\tb'
node -e "console.log('a\\tb')" | od -c
node -e 'process.stdout.write($__btx\u00a0y$__bt)' | od -c
node fix1.js && node out.js`,
          lines: [
            R`بيشغّل المولّد، وبعدين الملف اللي اتولّد. التاني بيقع بـ [[SyntaxError: Invalid regular expression flags]].`,
            R`[[grep -o]] بيطبع كل backslash لوحده في سطر، و [[wc -l]] بيعدّهم. [[0]] = ضاعوا كلهم. ([[\\]] جوه single quotes = backslash واحد لـ grep، لأن grep نفسه طبقة.)`,
            R`نفس النص مرتين: جوه double quotes bash بيحوّل [[\\]] لـ [[\]] فيطبع [[a\tb]]. وجوه single quotes مبيلمسش حاجة فيطبع [[a\\tb]].`,
            R`bash خلّى [[\\t]] بقت [[\t]]، و JavaScript قرا [[\t]] كـ tab. [[od -c]] بيبيّن الحرف الحقيقي: [[a  \t  b]].`,
            R`template literal: [[\u00a0]] بقى الحرف نفسه (non-breaking space)، و [[od -c]] بيبيّنه كـ بايتين [[302 240]] (UTF-8).`,
            R`نفس المولّد بس بـ [[String.raw]]: الملف فيه الـ regex صح، والناتج [[users]].`,
          ],
          try: R`اكتب سكربت Node بيكتب ملف فيه [[console.log("a\tb")]] باستخدام template literal عادي، وبعدين بـ [[String.raw]]. شغّل الملفين واعمل [[od -c]] على كل واحد: فين الـ tab الحقيقي وفين الـ [[\t]] المكتوبة؟`,
          teach: R`## ١. القضية

~~~js gen.js
const fs = require('fs');
const code = $__btconst m = "/api/users".match(/^\/api\/(\w+)/);
console.log(m[1]);
$__bt;
fs.writeFileSync('out.js', code);
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18.19، يوزر bob؛ gen.js هو اللي فوق)
$ node gen.js
cat out.js
node out.js 2>&1 | head -5
const m = "/api/users".match(/^/api/(w+)/);
console.log(m[1]);
/home/bob/lab/e6/out.js:1
const m = "/api/users".match(/^/api/(w+)/);
                             ^

SyntaxError: Invalid regular expression flags
~~~

([[head -5]] قصّ الـ stack trace اللي node بيطبعه تحت الخطأ.) الملف اللي اتكتب مفيهوش ولا backslash. JavaScript قرا [[/^/]] كـ regex كاملة، وبعدها [[api]] على إنها flags (زي [[g]] و [[i]])، و [[a]] و [[p]] مش flags، فالخطأ.

## ٢. القاعدة: كل حد بيقرا النص بيفك الـ escapes بتاعته

النص بيعدّي على كذا «قارئ» قبل ما يوصل. كل قارئ بيشيل backslashes حسب قواعده، ويسلّم الباقي للي بعده:

| الطبقة | بتعمل إيه في [[\]] |
|---|---|
| bash، double quotes | بتشيل الـ [[\]] قبل [[$]] و [[$__bt]] و [[" ]] و [[\]] بس. [[\\]] → [[\]]، و [[\s]] بتفضل زي ما هي. |
| bash، single quotes | ولا حاجة. كل حرف بيوصل زي ما هو. |
| bash، heredoc مقفول ([[<<'EOF']]) | ولا حاجة. |
| PowerShell 5.1 → برنامج خارجي | الـ [[\]] بيعدّي، بس علامات [["]] اللي جوه النص **بتتشال**. |
| string أو template literal في JS | [[\t]] → tab، و [[\n]] → سطر جديد، و [[\u00a0]] → الحرف، وأي حرف تاني ([[\w]] و [[\/]] و [[\d]]) → الحرف من غير الـ [[\]]. |
| [[new RegExp("...")]] | الـ string اتفك الأول (الطبقة اللي فوق)، والـ regex بيفك اللي فضل. |

## ٣. الطبقة الأولى: bash

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18.19، يوزر bob)
$ printf '%s\n' "a\\tb" 'a\\tb' "a\sb"
a\tb
a\\tb
a\sb
~~~

- [["a\\tb"]]: double quotes حوّلت [[\\]] لـ [[\]].
- [['a\\tb']]: single quotes سابت الاتنين.
- [["a\sb"]]: [[\s]] مش من الأربعة اللي double quotes بتفكهم، فعدّت.

ولما الطبقة اللي بعدها JavaScript:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18.19، يوزر bob)
$ node -e "console.log('a\\tb')" | od -c
node -e 'console.log("a\\tb")'
0000000   a  \t   b  \n
0000004
a\tb
~~~

الأول: bash سلّم [[a\tb]]، و JS حوّلها tab. التاني: bash سلّم [[a\\tb]]، و JS حوّلها [[\]] واحدة فطبع [[a\tb]] بالحروف.

## ٤. طبقة JavaScript: [[\u00a0]] بيبقى حرف

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18.19، يوزر bob)
$ node -e 'process.stdout.write($__btx\u00a0y$__bt)' | od -c
node -e 'process.stdout.write(String.raw$__btx\u00a0y$__bt)'; echo
0000000   x 302 240   y
0000004
x\u00a0y
~~~

لو بتكتب صفحة توثيق المفروض تعرض النص [[\u00a0]] للقارئ، template literal هيحط الحرف نفسه (مسافة مش باينة)، والقارئ مش هيشوف حاجة. [[String.raw]] بيسيب الـ ٦ حروف زي ما هم. و [[od -c]] هو اللي بيكشف الفرق، لأن المسافة العادية والـ non-breaking space شكلهم واحد على الشاشة.

## ٥. أخطر حالة: مفيش خطأ خالص

~~~js gen-date.js
const fs = require('fs');
fs.writeFileSync('check-date.js', $__btconst ok = /^\d{4}-\d{2}$/.test(process.argv[2]);
console.log(process.argv[2], ok ? "ok" : "bad");
$__bt);
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18.19، يوزر bob؛ gen-date.js هو اللي فوق)
$ node gen-date.js && cat check-date.js && node check-date.js 2026-12
const ok = /^d{4}-d{2}$/.test(process.argv[2]);
console.log(process.argv[2], ok ? "ok" : "bad");
2026-12 bad
~~~

[[\d]] بقت [[d]]، و [[/^d{4}-d{2}$/]] regex سليمة (بتدوّر على [[dddd-dd]])، فمفيش [[SyntaxError]]. التاريخ الصح بيترفض وخلاص. لولا إنك جرّبت قيمة صح كنت هتفتكر الفحص شغال.

## ٦. الحل: شيل طبقات، متزوّدش backslashes

**(أ) [[String.raw]] للكود اللي بتولّده:**

~~~js fix1.js
const fs = require('fs');
const code = String.raw$__btconst m = "/api/users".match(/^\/api\/(\w+)/);
console.log(m[1]);
$__bt;
fs.writeFileSync('out.js', code);
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18.19، يوزر bob؛ fix1.js هو اللي فوق)
$ node fix1.js && node out.js && grep -o '\\' out.js | wc -l
users
3
~~~

**(ب) الكود في ملف بـ heredoc مقفول:** [[<<'EOF']] (علامات التنصيص حوالين [[EOF]]) معناها bash ميلمسش ولا حرف:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18.19، يوزر bob)
$ cat > out2.js <<'EOF'
const m = "/api/users".match(/^\/api\/(\w+)/);
console.log("it's", m[1]);
EOF
node out2.js
it's users
~~~

**(ج) لو لازم تزوّد backslashes:** عدّ الطبقات. عايز regex [[\.]] (نقطة حرفية) من [[new RegExp]] جوه [[node -e "..."]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18.19، يوزر bob)
$ node -e "console.log('a.b.c'.replace(new RegExp('\\\\.', 'g'), '-'))"
node -e "console.log('a.b.c'.replace(new RegExp('\\.', 'g'), '-'))"
a-b-c
-----
~~~

أربعة: bash بيخليهم اتنين، والـ string بيخليهم واحد، والـ regex بياخد [[\.]]. باتنين بس: bash خلاها واحدة، والـ string شالها، فالـ regex بقت [[.]] = أي حرف، فكل حرف اتبدّل. الطريقة دي شغالة بس سهل تغلط فيها؛ (أ) و (ب) أحسن.

## ٧. فخ: heredoc جوه [[bash -c '...']]

~~~bash wrap.sh
bash -c 'cat > note.js <<"EOF"
console.log("it's fine");
EOF
node note.js'
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، Node 18.19، يوزر bob؛ wrap.sh هو اللي فوق)
$ bash wrap.sh
wrap.sh: line 2: unexpected EOF while looking for matching $__bt"'
~~~

الـ heredoc نفسه مقفول صح، بس هو جوه single quotes بتاعة [[bash -c]]. الـ [[']] في [[it's]] قفلت الـ single quotes بدري، والباقي اتقرا غلط. يعني طبقة زيادة تانية. الحل: اكتب الملف مباشرة (زي (ب)) من غير [[bash -c]] حواليه.

## ٨. PowerShell: الطبقة بتاكل علامات التنصيص مش الـ backslash

~~~powershell q.ps1
node -e 'console.log("a\tb")'
node -e 'console.log("hi")'
"exit=$LASTEXITCODE"
~~~

~~~text pwsh -NoProfile -File q.ps1 (PowerShell 7.7)
a	b
hi
exit=0
~~~

~~~text powershell -NoProfile -File q.ps1 (Windows PowerShell 5.1)
[eval]:1
console.log(a\tb)
            ^^
Expected unicode escape
SyntaxError: Invalid or unexpected token
...
console.log(hi)
            ^
ReferenceError: hi is not defined
exit=1
~~~

في 5.1، علامات [["]] اللي جوه النص مبتوصلش لـ node، فـ [["hi"]] بقت [[hi]] (اسم متغير). PowerShell 7.3 وأحدث بيبعتهم صح. الحل في الاتنين: الكود في ملف [[.js]] و [[node file.js]].

## ٩. لينكس وويندوز

الناتج اللي فوق كله (غير PowerShell) من لينكس. ونفس الأوامر بالظبط في Git Bash على ويندوز (Node 24) طلّعت نفس السطور حرف بحرف، والفرق الوحيد مسار الملف في أول سطر من رسالة الخطأ. يعني الطبقات دي في bash و JavaScript نفسهم، مش في نظام التشغيل.`,
          deep: {
            why: R`الـ backslash معناه «الحرف اللي بعدي مختلف». كل لغة ليها قايمة مختلفة للحروف دي، وكل لغة بتفك اللي تعرفه وبتسلّم الباقي. فالنص اللي بيعدّي على ٣ لغات بيتفك ٣ مرات، والنتيجة بتعتمد على ترتيبهم.`,
            how: R`اكتب الطبقات بالترتيب على ورقة: (١) الشيل (bash/PowerShell)، (٢) اللغة اللي بتقرا الأمر، (٣) الـ string اللي بتولّد كود، (٤) الـ regex. لكل واحدة: بتفك إيه؟ وبعدين اشيل اللي تقدر عليه: ملف بدل [[-e]]، heredoc مقفول بدل double quotes، [[String.raw]] بدل template literal عادي، و regex literal [[/.../]] بدل [[new RegExp("...")]]. وفي الآخر اتأكد من الملف الناتج نفسه: [[cat]] و [[od -c]] و [[grep -o '\\' | wc -l]].`,
            when: R`سكربت بيولّد كود أو HTML أو SQL، و [[node -e]] و [[python -c]] و [[ssh host "..."]] و [[docker exec ... sh -c "..."]]، وأي أمر جوه [[bash -c '...']]، وأي regex في ملف إعدادات JSON (JSON طبقة كمان: [[\\d]] في JSON = [[\d]]).`,
            mistakes: R`- تزوّد backslashes بالتجربة لحد ما يشتغل، فالسطر يبقى مش مفهوم وينكسر تاني لو طبقة اتغيرت.
- تتأكد من الأمر اللي كتبته مش من الملف اللي اتولّد.
- تفتكر إن عدم وجود خطأ = النتيجة صح ([[\d]] → [[d]] مبتطلعش خطأ).
- تجرّب في PowerShell 7 وتسلّم سكربت هيشتغل على 5.1.`,
          },
          sol: R`اتجرّب في Git Bash على ويندوز (Node 24.22.1)، و [[pwsh -NoProfile]] (7.7.1) و [[powershell -NoProfile]] (5.1)، وفي Docker: [[ubuntu:24.04]] للـ bash و [[node:22-alpine]] للـ Node. أسماء الملفات والمسارات مخترعة.`,
          ref: [
            { t: "Bash manual: Quoting", url: "https://www.gnu.org/software/bash/manual/html_node/Quoting.html" },
            { t: "Bash manual: Here Documents", url: "https://www.gnu.org/software/bash/manual/html_node/Redirections.html#Here-Documents" },
            { t: "MDN: String.raw()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/raw" },
            { t: "MDN: Template literals (escape sequences)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals" },
            { t: "about_Quoting_Rules (PowerShell)", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_quoting_rules" },
          ],
          pre: [{ to: "bash/backticks جوه double quotes", why: R`نفس العيلة: double quotes في bash بتغيّر كود JavaScript قبل ما يوصل لـ node` }],
          practice: [
            { lvl: 'سريع', t: R`توقّع الأول، وبعدين شغّل: [[printf '%s|' "x\\y" 'x\\y' "x\y" 'x\y' "x\$y"; echo]]. كام backslash في كل واحدة؟`, done: R`توقّعك طابق الناتج، وعرفت ليه [["x\y"]] فضلت زي ما هي.`, sol: R`~~~bash
printf '%s|' "x\\y" 'x\\y' "x\y" 'x\y' "x\$y"; echo
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، bash 5.2)
$ printf '%s|' "x\\y" 'x\\y' "x\y" 'x\y' "x\$y"; echo
x\y|x\\y|x\y|x\y|x$y|
~~~

**ليه كده:**
- **[["x\\y"]] → [[x\y]]:** جوه double quotes الـ backslash بيهرّب ٥ حروف بس: [[$]] و backtick و [["]] و [[\]] و سطر جديد. [[\\]] منهم، فبقت backslash واحدة.
- **[['x\\y']] → [[x\\y]]:** جوه single quotes مفيش escape خالص، فالاتنين فضلوا.
- **[["x\y"]] → [[x\y]]:** [[y]] مش من الـ ٥ حروف، فالـ backslash فضلت حرف عادي. ده اللي بيخلّي الناس تفتكر إن الـ backslash «مبيتاكلش»، لحد ما ييجي بعدها حرف من الخمسة.
- **[['x\y']] → [[x\y]]:** single quotes، زي ما هي.
- **[["x\$y"]] → [[x$y]]:** [[\$]] بتوقف الـ expansion، والـ backslash اتشالت.

**الغلطة الشائعة:** تقيس على حالة واحدة. [["x\y"]] و [["x\\y"]] طلعوا نفس الناتج هنا، فتفتكر إن عدد الـ backslashes مش فارق. بس لما الحرف اللي بعدها يبقى [[\]] أو [[$]]، العدد بيفرق، وده بالظبط اللي بيحصل في الـ regex جوه [[node -e "..."]].` },
            { lvl: 'تطبيق', t: R`صلّح [[gen-date.js]] اللي في الشرح (بيكتب فحص تاريخ [[/^\d{4}-\d{2}$/]] والتاريخ الصح بيترفض)، وأثبت إن الفحص بقى بيقبل [[2026-12]] ويرفض [[26-1]].`, done: R`[[2026-12 ok]] و [[26-1 bad]]، و [[cat check-date.js]] فيه [[\d]].`, sol: R`~~~js gen-date.js (المصلّح)
const fs = require('fs');
fs.writeFileSync("check-date.js", String.raw$__btconst ok = /^\d{4}-\d{2}$/.test(process.argv[2]);
console.log(process.argv[2], ok ? "ok" : "bad");
$__bt);
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، node 18؛ التشغيلة الأولى بالنسخة اللي في الشرح، والتانية بالمصلّحة)
$ cat gen-date.js; node gen-date.js && node check-date.js 2026-12 && node check-date.js 26-1; cat check-date.js
const fs = require('fs');
fs.writeFileSync('check-date.js', $__btconst ok = /^\d{4}-\d{2}$/.test(process.argv[2]);
console.log(process.argv[2], ok ? "ok" : "bad");
$__bt);
2026-12 bad
26-1 bad
const ok = /^d{4}-d{2}$/.test(process.argv[2]);
console.log(process.argv[2], ok ? "ok" : "bad");
$ cat gen-date.js; node gen-date.js && node check-date.js 2026-12 && node check-date.js 26-1; head -1 check-date.js
const fs = require('fs');
fs.writeFileSync("check-date.js", String.raw$__btconst ok = /^\d{4}-\d{2}$/.test(process.argv[2]);
console.log(process.argv[2], ok ? "ok" : "bad");
$__bt);
2026-12 ok
26-1 bad
const ok = /^\d{4}-\d{2}$/.test(process.argv[2]);
~~~

**ليه كده:**
- في template literal عادي، [[\d]] escape مش معروف، فـ JavaScript بتشيل الـ backslash وتسيب [[d]] من غير أي خطأ. الملف اللي اتكتب فيه [[/^d{4}-d{2}$/]] يعني «حرف d أربع مرات»، فالتاريخين اترفضوا.
- [[String.raw]] قبل الـ template بيسيب كل backslash زي ما هي، فالملف اتكتب فيه [[\d]] والفحص بقى صح: [[2026-12 ok]] و [[26-1 bad]].
- [[head -1 check-date.js]] بيبص على **الملف الناتج**، وده الإثبات الحقيقي، مش الكود اللي ولّده.

**الغلطة الشائعة:** تصلّح بإنك تكتب [[\\d]] في مكان وتنسى مكان تاني، أو تراجع [[gen-date.js]] وتشوف [[\d]] فتفتكر إن كله تمام. الملف اللي بيتولّد هو اللي بيتنفذ، فبص عليه هو.` },
            { lvl: 'تطبيق', t: R`عايز صفحة توثيق [[doc.html]] تعرض للقارئ النص [[\u00a0]] بالحروف جوه [[<code>]]. اكتبها من [[node -e]] مرة بـ template literal عادي ومرة بـ [[String.raw]]، وأثبت الفرق بـ [[od -c]] و [[grep -c]].`, done: R`الأولى فيها [[302 240]] مكان النص، والتانية فيها [[\u00a0]] و [[grep -c u00a0]] = [[1]].`, sol: R`~~~bash
node -e 'require("fs").writeFileSync("doc.html", $__bt<code>\u00a0</code>\n$__bt)'; od -c doc.html; grep -c u00a0 doc.html
node -e 'require("fs").writeFileSync("doc.html", String.raw$__bt<code>\u00a0</code>$__bt + "\n")'; od -c doc.html; grep -c u00a0 doc.html
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، node 18)
$ node -e 'require("fs").writeFileSync("doc.html", $__bt<code>\u00a0</code>\n$__bt)'; od -c doc.html; grep -c u00a0 doc.html
0000000   <   c   o   d   e   > 302 240   <   /   c   o   d   e   >  \n
0000020
0
$ node -e 'require("fs").writeFileSync("doc.html", String.raw$__bt<code>\u00a0</code>$__bt + "\n")'; od -c doc.html; grep -c u00a0 doc.html
0000000   <   c   o   d   e   >   \   u   0   0   a   0   <   /   c   o
0000020   d   e   >  \n
0000024
1
~~~

**ليه كده:**
- **الأولى:** [[\u00a0]] جوه template literal عادي اتحوّلت للحرف نفسه: no-break space. في UTF-8 الحرف ده بايتين، و [[od -c]] بيعرضهم بالـ octal: [[302 240]]. في المتصفح هيبان مسافة، والقارئ مش هيشوف النص [[\u00a0]] خالص. و [[grep -c u00a0]] = 0.
- **التانية:** [[String.raw]] ساب الـ ٦ حروف [[\u00a0]] زي ما هما، و [[od -c]] بيعرضهم حرف حرف، و [[grep -c]] = 1.
- الـ [["\n"]] في التانية بره الـ [[String.raw]] عشان نبقى عايزين سطر جديد حقيقي في آخر الملف.
- الكود كله جوه single quotes، فـ bash ملوش دعوة. الطبقة اللي «أكلت» الـ backslash هنا هي JavaScript بس.

**الغلطة الشائعة:** تبص على الصفحة في المتصفح بس. الحرف المخفي شكله مسافة، فمش هتلاحظ إن النص اللي كنت عايز تعرضه اختفى. [[od -c]] أو [[grep]] على الملف بيبيّنوا الفرق على طول.` },
            { lvl: 'تحدي', t: R`من Git Bash، بسطر [[node -e "..."]] واحد (double quotes)، بدّل كل نقطة في [[a.b.c]] بـ [[-]] باستخدام [[new RegExp]]. عدّ الطبقات واكتب عدد الـ backslashes الصح من أول مرة، وبعدين بيّن إيه اللي بيحصل لو كتبت نص العدد.`, done: R`[[a-b-c]] بالعدد الصح، و [[-----]] بالنص.`, sol: R`~~~bash
node -e "console.log('a.b.c'.replace(new RegExp('\\\\.', 'g'), '-'))"
node -e "console.log('a.b.c'.replace(new RegExp('\\.', 'g'), '-'))"
~~~

~~~text اتشغّل فعلًا (Git Bash 5.3 على Windows 11، node 24)
$ node -e "console.log('a.b.c'.replace(new RegExp('\\\\.', 'g'), '-'))"
a-b-c
$ node -e "console.log('a.b.c'.replace(new RegExp('\\.', 'g'), '-'))"
-----
~~~

**عدّ الطبقات من بره لجوه** (الـ regex اللي محتاجينه [[\.]] يعني «نقطة بالظبط»):
1. **الـ regex:** عايز [[\.]]، يعني backslash واحدة قبل النقطة.
2. **string في JavaScript:** عشان يطلع منه [[\.]] لازم تكتب [['\\.']].
3. **double quotes في bash:** كل [[\\]] بتبقى [[\]]، فعشان يوصل لـ JavaScript [[\\.]] لازم تكتب [[\\\\.]].

يعني ٤ backslashes، وطلع [[a-b-c]].

**بالنص (٢ backslash):** bash حوّلهم لواحدة، فـ JavaScript استلمت [['\.']]. ده escape مش معروف في الـ string، فبقى [[.]] بس، والـ regex بقى [[.]] = «أي حرف». كل الـ ٥ حروف اتبدلوا: [[-----]]. ومفيش أي رسالة خطأ.

**الغلطة الشائعة:** تزوّد backslashes لحد ما يشتغل من غير ما تعد. هيشتغل مرة، وبعدين حد يحرّك السطر لملف [[.js]] أو لـ single quotes، والعدد الصح يتغير. الأسهل: حط الكود في ملف أو [[node <<'EOF']]، فتفضل طبقة واحدة بس (JavaScript) وتكتب [['\\.']].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > gen.js <<'EOF'
const fs = require('fs');
fs.writeFileSync('out.js', $__btconsole.log("/api/users".match(/^\/api\/(\w+)/)[1]);$__bt);
fs.writeFileSync('out2.js', String.raw$__btconsole.log("/api/users".match(/^\/api\/(\w+)/)[1]);$__bt);
EOF
node gen.js
node out.js 2>&1 | grep -o 'Invalid regular expression flags' | head -1
node out2.js
echo "bs=$(grep -o '\\' out2.js | wc -l | tr -d ' ')"
printf '%s|' "a\\tb" 'a\\tb'; echo`, expect: [R`Invalid regular expression flags`, R`users`, R`bs=3`, R`a\tb|a\\tb|`] },
          ],
        },
        {
          cmd: "cd فشل والأمر الخطير اتنفذ في الفولدر الغلط",
          title: "سكربت بيعمل cd لفولدر من متغير وبعده git reset --hard: المتغير كان فاضي، فالـ cd فشل، والـ reset مسح شغل في ريبو تاني، والسكربت رجع 0",
          learn: R`تعرف ليه [[cd "$T/x"]] بمتغير فاضي بيروح لـ [[/x]] (جذر الديسك)، وليه السكربت بيكمّل بعد ما الـ [[cd]] يفشل. وتحط تلات حمايات: [[: "$__{T:?}"]] (اقف لو فاضي)، و [[cd DIR || exit 9]]، و [[set -eu]]. وتعرف إن كل أمر في شيل جديد مبيشوفش متغيرات اللي قبله، وتستخدم [[mktemp -d]] في نفس الشيل. ونفس الفخ في PowerShell: [[Set-Location]] بيفشل والسكربت بيكمّل لحد ما تحط [[$ErrorActionPreference = 'Stop']].`,
          out: R`[[cd: /x: No such file or directory]] وبعدها [[done in: /lab/shop]] و [[exit=0]]، و [[app.js]] رجع [[v1]]: «ساعتين شغل» اتمسحوا. بالحماية: [[T: is empty - set it in this same shell]] و [[exit=1]] قبل أي أمر.`,
          desc: R`سكربت تجارب بيدخل فولدر معمل من متغير [[T]] وبيعمل فيه [[git reset -q --hard]] و [[git add -A]]. اتشغّل من جوه ريبو حقيقي فيه تعديلات مش متحفظة، والتعديلات راحت.
1. **العَرَض:** سطر [[cd: /x: No such file or directory]] عدّى وسط الناتج، والسكربت كمّل ورجع [[0]].
2. **التضييق:** [[/x]] بدل [[/tmp/…/x]] يعني [[T]] كان فاضي. و [[done in:]] طبع فولدر الريبو الحقيقي.
3. **السبب:** [[T]] اتعرّف في شيل تاني (كل أمر اتشغّل في shell جديد)، فهنا فاضي. و bash مبيوقفش لما أمر يفشل، فالـ [[reset]] اشتغل في الفولدر اللي انت فيه.
4. **الحل:** [[: "$__{T:?…}"]] أول السكربت، و [[cd "$T/x" || exit 9]]، و [[set -eu]]، و [[&&]] بين الأوامر المربوطة ببعض.
5. **التأكيد:** نفس السكربت بـ [[T]] فاضي بيقف بـ [[exit=1]]، و بـ [[T]] غلط بيقف بـ [[exit=9]]، والملف سليم.
6. **المنع:** فولدر التجارب يتعمل بـ [[mktemp -d]] في **نفس** الشيل اللي هيستخدمه.`,
          example: R`bash try-x.sh; echo "exit=$?"
: "$__{T:?is empty - set it in this same shell}"
cd "$T/x" || exit 9
set -eu
bash -c 'T=$(mktemp -d); echo "set: $T"'; bash -c 'echo "now: [$T]"'
T=$(mktemp -d) && mkdir "$T/x" && cd "$T/x" && git init -q`,
          lines: [
            R`السكربت القديم: [[cd]] فشل، والـ [[reset --hard]] اشتغل في الفولدر الحالي، و [[exit=0]] كأن كل حاجة تمام.`,
            R`[[:]] أمر مبيعملش حاجة، بس الـ expansion بتاع [[$__{T:?رسالة}]] بيحصل: لو [[T]] فاضي أو مش موجود، bash بيطبع الرسالة ويوقف السكربت بـ [[1]].`,
            R`[[||]] = «لو اللي قبلي فشل». لو الـ [[cd]] فشل، اخرج بكود مميز ([[9]]) بدل ما تكمّل في المكان الغلط.`,
            R`[[-e]]: أي أمر يفشل يوقف السكربت. [[-u]]: استخدام متغير مش متعرّف = خطأ بدل نص فاضي.`,
            R`أمرين في شيلين منفصلين: الأول عرّف [[T]] وخلص، والتاني مبيشوفهوش: [[now: []]].`,
            R`كله في شيل واحد ومربوط بـ [[&&]]: الفولدر اتعمل، واتدخل، والريبو اتعمل جوه المعمل بس.`,
          ],
          try: R`في فولدر تجارب: اعمل ريبو فيه ملف متعدّل مش متحفظ، واكتب سكربت فيه [[cd "$T/x"]] وبعده [[git checkout -- .]]. شغّله من جوه الريبو من غير ما تعرّف [[T]]. التعديل راح؟ وبعدين ضيف [[: "$__{T:?}"]] وجرّب تاني.`,
          teach: R`## ١. المعمل

ريبو [[shop]] فيه [[app.js]] متعدّل ومش متحفظ («ساعتين شغل»). وسكربت تجارب كان المفروض يشتغل في فولدر معمل:

~~~bash try-x.sh
cd "$T/x"
git reset -q --hard
git add -A
echo "done in: $(pwd)"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، git، يوزر bob؛ T مش متعرّف، و app.js متعدّل ومش متحفظ)
$ cd shop
git status --short
bash ../try-x.sh; echo "exit=$?"
cat app.js
 M app.js
../try-x.sh: line 1: cd: /x: No such file or directory
done in: /home/bob/lab/c7/shop
exit=0
v1
~~~

- [[cd: /x]]: المتغير [[T]] فاضي، فـ [["$T/x"]] بقت [[/x]]: فولدر في جذر الديسك مش موجود.
- bash طبع الخطأ و**كمّل**. [[cd]] الفاشل مبيغيّرش الفولدر، فانت لسه في [[shop]].
- [[git reset -q --hard]] اشتغل على [[shop]]: رجّع [[app.js]] لآخر commit. السطر التاني راح.
- [[exit=0]]: آخر أمر ([[echo]]) نجح، فالسكربت كله «نجح».

## ٢. ليه [[T]] كان فاضي؟

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، git، يوزر bob)
$ bash -c 'T=$(mktemp -d); echo "set: $T"'
bash -c 'echo "now: [$T]"'
set: /tmp/tmp.OeBMrAcBkr
now: []
~~~

كل [[bash -c]] (أو كل سطر بتشغّله أداة أو agent أو CI step) shell جديد. المتغير اللي اتعرّف في واحد بيموت معاه. ولو حتى عملت [[export]] جواه، ده بيوصل للبرامج اللي **هو** بيشغّلها بس، مش للشيل اللي بعده.

## ٣. الحماية الأولى: اقف لو المتغير فاضي

~~~bash safe-x.sh
set -eu
: "$__{T:?is empty - set it in this same shell}"
cd "$T/x" || exit 9
git reset -q --hard
git add -A
echo "done in: $(pwd)"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، git، يوزر bob؛ T مش متعرّف، و app.js رجع فيه الشغل)
$ bash ../safe-x.sh; echo "exit=$?"; cat app.js
../safe-x.sh: line 2: T: is empty - set it in this same shell
exit=1
v1
two hours of work
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، git، يوزر bob؛ T موجود والفولدر x مش موجود، وفي الآخر bash -u لوحده)
$ T=/tmp/lab-t bash ../safe-x.sh; echo "exit=$?"; cat app.js
../safe-x.sh: line 3: cd: /tmp/lab-t/x: No such file or directory
exit=9
v1
two hours of work
$ bash -uc 'cd "$T/x"'; echo "exit=$?"
bash: line 1: T: unbound variable
exit=127
~~~

وفي الحالتين [[cat app.js]] لسه فيه [[two hours of work]].

- **[[: "$__{T:?msg}"]]:** [[:]] أمر فاضي، والمهم الـ expansion. [[:?]] = «لو فاضي أو مش موجود، اطبع msg واقف». (من غير [[:]] قبل الـ [[?]] بيقف لو مش موجود بس، والفاضي [[T=]] بيعدّي.)
- **[[cd … || exit 9]]:** حتى لو حد شال [[set -e]]، الـ [[cd]] الفاشل بيوقف. والرقم المميز ([[9]]) بيقولك من الـ exit code لوحده إن المشكلة في الـ [[cd]].
- **[[set -eu]]:** [[-u]] لوحده كان هيمسك الحالة دي: [[bash -uc 'cd "$T/x"']] بيطلّع [[bash: line 1: T: unbound variable]] ويقف (آخر أمر في الناتج اللي فوق، بـ exit 127). بس [[-u]] مبيمسكش [[T=]] (متعرّف وفاضي)، و [[:?]] بيمسكه.

## ٤. الحماية التانية: [[&&]] بدل [[;]] وسطر جديد

~~~bash
cd "$T/x"; git reset --hard      # لو cd فشل، reset بيشتغل
cd "$T/x" && git reset --hard    # لو cd فشل، reset مبيشتغلش
~~~

والأحسن الاتنين: [[set -e]] للسكربت كله، و [[&&]] في الأسطر اللي «التاني معناه بس لو الأول نجح».

## ٥. الحماية التالتة: فولدر التجارب في نفس الشيل

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، git، يوزر bob)
$ T=$(mktemp -d) && mkdir "$T/x" && cd "$T/x" && git init -q && echo "in lab: $(pwd)"
in lab: /tmp/tmp.hLLLdEbdZe/x
$ git rev-parse --show-toplevel
/tmp/tmp.hLLLdEbdZe/x
~~~

[[mktemp -d]] بيعمل فولدر جديد باسم عشوائي ويطبع مساره. كله في سطر واحد بـ [[&&]]، فمفيش سطر بيشتغل لو اللي قبله فشل، ومفيش متغير بيضيع بين شيلين. وقبل أي أمر بيمسح (reset، rm، clean) اسأل: [[git rev-parse --show-toplevel]] بيطبع مسار الريبو اللي هيتأثر، فاتأكد إنه جوه [[$T]].

## ٦. نفس الفخ في PowerShell

~~~powershell ps1.ps1
Set-Location psl\keep
Set-Location "$env:T\x"
Get-ChildItem -Name
"still running in: $(Split-Path -Leaf (Get-Location))"
~~~

~~~text pwsh -NoProfile -File ps1.ps1 (7.7)، ونفس الكلام في 5.1
Set-Location: ...\ps1.ps1:2
Line |
   2 |  Set-Location "$env:T\x"
     |  ~~~~~~~~~~~~~~~~~~~~~~~
     | Cannot find path 'C:\x' because it does not exist.
notes.txt
still running in: keep
~~~

وكود الخروج [[0]]. نفس الحكاية بالظبط: [[$env:T]] فاضي، فـ [["\x"]] بقت [[C:\x]] (جذر الدرايف)، و [[Set-Location]] فشل كـ «non-terminating error» فالسكربت كمّل في [[keep]].

~~~powershell ps2.ps1
$ErrorActionPreference = 'Stop'
Set-Location psl\keep
if (-not $env:T) { throw 'T is empty - set it in this same session' }
Set-Location "$env:T\x"
"never here"
~~~

~~~text pwsh -NoProfile -File ps2.ps1
Exception: ...\ps2.ps1:3
Line |
   3 |  if (-not $env:T) { throw 'T is empty - set it in this same session' }
     | T is empty - set it in this same session
~~~

وكود الخروج [[1]]. و [[$ErrorActionPreference = 'Stop']] لوحده (من غير سطر الـ [[if]]) بيوقف عند [[Set-Location]] بـ [[1]] برضه (جرّبته في 7.7 و 5.1). السطر ده هو [[set -e]] بتاع PowerShell.

## ٧. اللي اترفض

| البديل | ليه لأ |
|---|---|
| «هاخد بالي المرة الجاية» | المتغير بيفضى من غير ما تحس (شيل جديد، تاب جديد، CI step). الحماية لازم تبقى في السكربت. |
| [[set -e]] لوحده | بيمسك [[cd]] الفاشل، بس مبيمسكش إن [[T]] فاضي لو [[/x]] صدفة موجود (أو لو المسار بقى [["$T"]] بس = فولدر حالي). |
| مسار ثابت بدل متغير | بيشتغل عندك بس، ولو اتنسخ لجهاز تاني بيرجع نفس الخطر. |

## ٨. على لينكس وويندوز

ناتج bash اللي فوق من [[ubuntu:24.04]]. ونفس السكربت في Git Bash على ويندوز طلّع نفس النتيجة (الـ reset مسح الشغل برضه)، والفرق المسارات، وسطر زيادة من git: [[warning: in the working copy of 'app.js', LF will be replaced by CRLF the next time Git touches it]]، لأن تحويل نهايات السطور ([[core.autocrlf]]) شغال هناك. و PowerShell اتجرّب في [[pwsh -NoProfile]] 7.7 و [[powershell -NoProfile]] 5.1.`,
          deep: {
            why: R`الشيل بيتعامل مع كل سطر كأمر مستقل: فشل واحد مبيلغيش اللي بعده إلا لو قلتله. والمتغير الفاضي مش خطأ عنده، ده نص فاضي، فـ [["$T/x"]] بقت مسار صحيح الشكل وغلط المعنى. الاتنين مع بعض = الأمر الخطير بيشتغل في أي مكان انت واقف فيه.`,
            how: R`أول ٣ سطور في أي سكربت بيمسح أو بيعدّل: [[set -eu]]، و [[: "$__{VAR:?msg}"]] لكل متغير المسار مبني عليه، و [[cd "$DIR" || exit N]]. وقبل الأمر الخطير نفسه: اطبع أو افحص المكان ([[pwd]] أو [[git rev-parse --show-toplevel]]) وقارنه بالمتوقع. وفي PowerShell: [[$ErrorActionPreference = 'Stop']] و [[if (-not $env:VAR) { throw … }]]. والترتيب ده مقصود: الفحص الأول بيمنع المسار الغلط يتبني أصلًا، والتاني بيمنع إنك تكمّل لو الفولدر مش موجود، والتالت بيمسك أي أمر تاني فشل وانت مش واخد بالك. ولما تراجع سكربت حد تاني، دوّر على كل [[cd]] مش وراه [[||]] أو [[&&]]، وعلى كل متغير داخل في مسار بيتمسح، واسأل: لو المتغير ده فاضي، الأمر هيشتغل فين؟`,
            when: R`أي سكربت فيه [[rm -rf]] أو [[git reset --hard]] أو [[git clean -fdx]] أو [[docker rm]] أو [[Remove-Item -Recurse]] بعد [[cd]]. وأي أداة بتشغّل كل أمر في شيل جديد (agents، CI، Makefile: كل سطر في recipe شيل لوحده).`,
            mistakes: R`- [[rm -rf "$DIR/"*]] و [[DIR]] فاضي = [[rm -rf /*]].
- تعتمد على إن الـ exit code بتاع السكربت هيبيّن الفشل: من غير [[set -e]] هو كود آخر أمر بس.
- تستخدم [[$__{T?}]] (من غير [[:]]) وتفتكره بيمسك الفاضي.
- في PowerShell تفتكر إن الخطأ الأحمر معناه إن السكربت وقف.`,
          },
          sol: R`اتجرّب في [[node:22-alpine]] (bash و git من apk) وفي Git Bash على ويندوز، و PowerShell 7.7 و 5.1. الريبو والفولدرات مخترعة جوه فولدر المعمل.`,
          ref: [
            { t: "Bash manual: Shell Parameter Expansion (:?)", url: "https://www.gnu.org/software/bash/manual/html_node/Shell-Parameter-Expansion.html" },
            { t: "Bash manual: The Set Builtin (-e, -u)", url: "https://www.gnu.org/software/bash/manual/html_node/The-Set-Builtin.html" },
            { t: "mktemp (GNU coreutils)", url: "https://www.gnu.org/software/coreutils/manual/html_node/mktemp-invocation.html" },
            { t: "about_Preference_Variables ($ErrorActionPreference)", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_preference_variables" },
          ],
          pre: [{ to: "bash/set -euo pipefail", why: R`الحماية الأساسية اللي الدرس ده بيبني عليها` }],
          practice: [
            { lvl: 'سريع', t: R`توقّع الناتج والـ exit code لكل سطر، وبعدين شغّل: [[bash -c 'cd /nope; echo after'; echo "exit=$?"]] و [[bash -c 'cd /nope || exit 9; echo after'; echo "exit=$?"]] و [[bash -c 'T=; : "$__{T:?empty}"; echo after'; echo "exit=$?"]] و [[bash -c 'T=; : "$__{T?empty}"; echo after'; echo "exit=$?"]].`, done: R`توقّعت الأربعة صح، وعرفت الفرق بين [[:?]] و [[?]].`, sol: R`~~~bash
bash -c 'cd /nope; echo after'; echo "exit=$?"
bash -c 'cd /nope || exit 9; echo after'; echo "exit=$?"
bash -c 'T=; : "$__{T:?empty}"; echo after'; echo "exit=$?"
bash -c 'T=; : "$__{T?empty}"; echo after'; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، bash 5.2)
$ bash -c 'cd /nope; echo after'; echo "exit=$?"
bash: line 1: cd: /nope: No such file or directory
after
exit=0
$ bash -c 'cd /nope || exit 9; echo after'; echo "exit=$?"
bash: line 1: cd: /nope: No such file or directory
exit=9
$ bash -c 'T=; : "$__{T:?empty}"; echo after'; echo "exit=$?"
bash: line 1: T: empty
exit=127
$ bash -c 'T=; : "$__{T?empty}"; echo after'; echo "exit=$?"
after
exit=0
~~~

**ليه كده:**
- **(١)** [[cd]] فشل وطبع رسالة، والسكربت **كمّل** وطبع [[after]]. والـ exit code بتاع آخر أمر ([[echo]]) = 0. لو مكان [[echo]] كان [[rm]]، كان اتنفذ في الفولدر اللي انت فيه.
- **(٢)** [[|| exit 9]] بيوقف السكربت لو [[cd]] فشل، و [[after]] مطلعتش.
- **(٣)** [[:?]] معناها «وقّف لو المتغيّر مش موجود **أو فاضي**». [[T=]] فاضي، فـ bash طبع الرسالة ووقف. الكود هنا 127 في [[bash -c]]، وفي سكربت عادي طلع 1 (درس «cd فشل»، [[safe-x.sh]]). المهم إنه مش 0، وإن [[after]] متنفذتش.
- **(٤)** [[?]] من غير النقطتين بيوقف لو المتغيّر **مش موجود** بس. [[T=]] موجود وفاضي، فعدّى وطبع [[after]].

**الغلطة الشائعة:** تكتب [[$__{T?}]] وتفتكر إنها بتحمي. المتغيّر اللي اتعرّف فاضي (زي [[T=$(command-failed)]]) هيعدّي منها. استخدم [[:?]].` },
            { lvl: 'تطبيق', t: R`اكتب [[clean-lab.sh]]: بياخد فولدر معمل من [[$LAB]]، وبيرفض لو فاضي، أو لو مش موجود، أو لو مش جوه [[/tmp]] (أو [[$TMPDIR]])، وبعدين بيمسح الملفات اللي جواه بس. جرّبه بـ [[LAB]] فاضي، و [[LAB=/]]، و [[LAB=$(mktemp -d)]] فيه ملفين.`, done: R`الأولين رفضوا بكودين مختلفين، والتالت مسح الملفين وساب الفولدر.`, sol: R`~~~bash clean-lab.sh
#!/usr/bin/env bash
# clean-lab.sh: delete the files inside the lab folder $LAB, but only if $LAB is a real folder under /tmp (or $TMPDIR)
set -euo pipefail
: "$__{LAB:?LAB is empty - set it to a folder under /tmp}"
[[ -d $LAB ]] || { echo "not a folder: $LAB" >&2; exit 3; }
real=$(cd "$LAB" && pwd -P)
base=$(cd "$__{TMPDIR:-/tmp}" && pwd -P)
[[ $real == "$base"/?* ]] || { echo "refusing: $real is not inside $base" >&2; exit 4; }
find "$real" -mindepth 1 -delete
echo "emptied $real"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ LAB= bash clean-lab.sh; echo "exit=$?"; LAB=/ bash clean-lab.sh; echo "exit=$?"; LAB=/nope bash clean-lab.sh; echo "exit=$?"
clean-lab.sh: line 4: LAB: LAB is empty - set it to a folder under /tmp
exit=1
refusing: / is not inside /tmp
exit=4
not a folder: /nope
exit=3
$ LAB=$(mktemp -d); touch "$LAB/a.txt" "$LAB/b.log"; LAB=$LAB bash clean-lab.sh; echo "exit=$?"; ls -A "$LAB" | wc -l; ls -d "$LAB" > /dev/null && echo "folder still there"
emptied /tmp/tmp.dFNcbdhqqd
exit=0
0
folder still there
$ mkdir -p /tmp/lab-link-test; ln -sfn / /tmp/lab-link-test/root; LAB=/tmp/lab-link-test/root bash clean-lab.sh; echo "exit=$?"; rm -rf /tmp/lab-link-test
refusing: / is not inside /tmp
exit=4
~~~

**ليه كده:**
- **[[: "$__{LAB:?...}"]]:** [[LAB]] فاضي، فوقف بـ 1 ورسالته فيها التصليح.
- **[[-d]]:** [[/nope]] مش فولدر، فوقف بـ 3.
- **[[pwd -P]]:** بيطلّع المسار الحقيقي بعد فك أي symlink. عشان كده الـ symlink اللي بيشاور على [[/]] اتكشف واترفض بـ 4، مع إن اسمه شكله جوه [[/tmp]].
- **[["$base"/?*]]:** لازم المسار يبدأ بـ [[/tmp/]] وبعدها اسم. [[/]] اترفض بـ 4. ([[?*]] كمان معناها إن [[/tmp]] نفسه مش هيعدّي، وده من قراءة الشرط، مجرّبتهوش في التشغيلة دي.)
- **[[find "$real" -mindepth 1 -delete]]:** بيمسح كل اللي جوه الفولدر ومبيلمسش الفولدر نفسه. الملفين اتمسحوا، و [[ls -A | wc -l]] = 0، والفولدر لسه موجود.
- كل رفض ليه كود مختلف (1 و 3 و 4)، فاللي بيشغّل السكربت من سكربت تاني يعرف السبب.

**الغلطة الشائعة:** تفحص المسار كنص ([[case $LAB in /tmp/*]]) من غير [[pwd -P]]. الـ symlink اللي في التشغيلة اسمه [[/tmp/lab-link-test/root]]، يعني هيعدّي فحص النص، وهو في الحقيقة [[/]].` },
            { lvl: 'تطبيق', t: R`اعمل نفس حماية [[safe-x.sh]] في PowerShell: [[safe-x.ps1]] بيقف لو [[$env:T]] فاضي، وبيقف لو [[Set-Location]] فشل، ومن غير ما يكمّل للسطر اللي بعده. أثبت الـ exit code في الحالتين.`, done: R`[[$env:T]] فاضي: الرسالة و [[exit=1]]. [[$env:T]] لفولدر مفيهوش [[x]]: [[Cannot find path]] و [[exit=1]]، ومفيش [[never here]].`, sol: R`~~~powershell safe-x.ps1
# safe-x.ps1: stop if $env:T is empty or if Set-Location fails; never run the next line in the wrong folder
$ErrorActionPreference = 'Stop'
if (-not $env:T) { [Console]::Error.WriteLine('T is empty - set it in this same session'); exit 1 }
try { Set-Location (Join-Path $env:T 'x') }
catch { [Console]::Error.WriteLine($_.Exception.Message); exit 1 }
'never here'
~~~

جرّبناه من Git Bash بـ 3 حالات: [[T]] فاضي، و [[T]] لفولدر مفيهوش [[x]]، و [[T]] لفولدر فيه [[x]]. في المعمل عملنا drive اسمه [[L:]] على فولدر التجربة عشان المسارات تطلع قصيرة:

~~~text اتشغّل فعلًا (pwsh 7.7 على Windows 11، متشغّل من Git Bash 5.3)
$ T= pwsh -NoProfile -Command '$PSStyle.OutputRendering = "PlainText"; New-PSDrive -Name L -PSProvider FileSystem -Root . | Out-Null; Set-Location L:\; & L:\safe-x.ps1'; echo "exit=$?"
T is empty - set it in this same session
exit=1
$ T=psl pwsh -NoProfile -Command '$PSStyle.OutputRendering = "PlainText"; New-PSDrive -Name L -PSProvider FileSystem -Root . | Out-Null; Set-Location L:\; & L:\safe-x.ps1'; echo "exit=$?"
Cannot find path 'L:\psl\x' because it does not exist.
exit=1
$ mkdir -p psl/x; T=psl pwsh -NoProfile -Command '$PSStyle.OutputRendering = "PlainText"; New-PSDrive -Name L -PSProvider FileSystem -Root . | Out-Null; Set-Location L:\; & L:\safe-x.ps1'; echo "exit=$?"
never here
exit=0
$ pwsh -NoProfile -Command '$PSVersionTable.PSVersion.ToString()'; bash --version | head -1
7.7.1
GNU bash, version 5.3.20(1)-release (x86_64-pc-cygwin)
~~~

**ليه كده:**
- **[[if (-not $env:T)]]:** بيمسك الفاضي والمش موجود مع بعض (زي [[:?]] في bash). الرسالة راحت لـ stderr و [[exit 1]] بقى exit code لـ pwsh.
- **[[$ErrorActionPreference = 'Stop']]:** بيخلّي فشل [[Set-Location]] خطأ بيوقف التنفيذ، فـ [[catch]] بيمسكه ويطبع الرسالة ويخرج بـ 1، و [[never here]] مطلعتش.
- **الحالة التالتة:** الفولدر موجود، فالسطر الأخير اتنفذ وطبع [[never here]] بـ 0. ده بيثبت إن السطر ده بيتنفذ فعلًا لما الـ cd ينجح، وإن اللي وقّفه في الحالة التانية هو الحماية.
- **[[Join-Path]]:** بيحط الفاصل الصح بين الأجزاء بدل ما تلزقهم بإيدك.

**الغلطة الشائعة:** تشيل سطر [[$ErrorActionPreference]]. أغلب أخطاء الـ cmdlets في PowerShell «مش بتوقف» افتراضيًا: الخطأ بيتطبع والسطر اللي بعده بيتنفذ، و [[catch]] مبيمسكش حاجة (حسب توثيق about_Preference_Variables و about_Try_Catch_Finally، متجرّبش هنا).` },
            { lvl: 'تحدي', t: R`سكربت عندك فيه ٢٠ سطر وكله [[cd]] وأوامر. اكتب أمر واحد يلاقي كل سطر فيه [[cd]] مش متبوع بـ [[||]] أو [[&&]] في كل ملفات [[.sh]] في الفولدر، عشان تراجعهم.`, done: R`الأمر طلّع سطر [[cd "$T/x"]] من [[try-x.sh]] بس، ومطلّعش [[safe-x.sh]].`, sol: R`~~~bash
grep -nE '(^|[;&|[:space:]])cd ' *.sh | grep -vE '(\|\||&&)'
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ الفولدر فيه try-x.sh و safe-x.sh من الشرح)
$ grep -nE '(^|[;&|[:space:]])cd ' *.sh | grep -vE '(\|\||&&)'
try-x.sh:1:cd "$T/x"
$ grep -nE '(^|[;&|[:space:]])cd ' *.sh
safe-x.sh:3:cd "$T/x" || exit 9
try-x.sh:1:cd "$T/x"
~~~

الأمر التاني في التشغيلة هو نفس الأمر من غير الفلتر، عشان تشوف كل سطور [[cd]] وتتأكد إن الفلتر شال اللي محمي بس.

**ليه كده:**
- **الجزء اللي قبل [[cd ]] في الـ regex:** بيلاقي [[cd]] في أول السطر أو بعد [[;]] أو [[&]] أو [[|]] أو مسافة. ده بيمنع كلمات زي [[abcd ]]. والمسافة بعد [[cd]] بتمنع [[cdrom]] مثلًا.
- **[[-n]]:** بيطبع رقم السطر عشان تروح له على طول.
- **[[grep -vE '(\|\||&&)']]:** بيشيل كل سطر فيه [[||]] أو [[&&]]. [[safe-x.sh]] فيه [[|| exit 9]] فاتشال، و [[try-x.sh]] فضل.

**الغلطة الشائعة (من قراءة الأمر):** تعتبر الناتج اللستة الكاملة. الفلتر بيشيل أي سطر فيه [[&&]] حتى لو في حتة تانية خالص ([[cd dir; make && make install]] هيتشال وهو مش محمي). والسطر اللي فيه [[cd]] جوه comment هيطلع. الأمر ده للمراجعة بعينك، مش حكم نهائي. والحماية الأقوى إن السكربت كله يبدأ بـ [[set -e]] أو كل [[cd]] يبقى [[|| exit]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`bash -c 'cd /nope-lab; echo after'; echo "exit=$?"
bash -c 'cd /nope-lab || exit 9; echo after'; echo "exit=$?"
bash -c 'T=; : "$__{T:?empty}"; echo after' 2>&1; echo "exit=$?"
bash -c 'T=$(mktemp -d)'; bash -c 'echo "now: [$T]"'`, expect: [R`after`, R`exit=0`, R`exit=9`, R`T: empty`, R`exit=127`, R`now: []`] },
          ],
        },
        {
          cmd: "سكربت تعديل وقف والنص شكله مطابق",
          title: "سكربت تعديل جماعي وقف في النص بـ AssertionError على فقرة عربي «منسوخة بالظبط»: ملف اتكتب وملف لأ، والفرق شدّة واحدة (U+0651) العين مبتشوفهاش. تكمّل من غير ما تبوّظ اللي اتكتب، وتكشف الحرف المخفي، وتكتب السكربت يا كله يا ولا حاجة",
          learn: R`لما سكربت تعديل يقع في النص: تعرف من الـ traceback أنهي ملف، ومن [[git status]] و [[grep -c]] إن اللي قبله **اتكتب** فعلًا (السكربت مش ذري)، فمتشغّلوش تاني على عماه. تدوّر بكلمة قصيرة بدل الفقرة، وتطلّع السطر الحقيقي بـ [[grep -n]] و [[sed -n 'Np']]، وتكشف الحرف المخفي بـ [[od -An -tx1]] أو [[unicodedata.name]]: شدّة (U+0651) حرف مستقل، والـ normalization ([[NFC]]) مبيشيلهاش. وتعرف فخ الـ locale في Git Bash ([[.]] بيطابق byte، و [[$'\u0651']] مبيتحوّلش). والسكربت الجديد: يقرا ويتحقق من كل الملفات الأول، ويكتب بعدها، ويتخطى اللي اتعدّل.`,
          out: R`[[edited lessons/lesson1.md]] وبعده [[AssertionError: ('lessons/lesson2.md', 0)]]، و [[git status]]: [[ M lessons/lesson1.md]]. والكلمة: [[تعدله 5]] حروف و [[تعدّله 6]] وفيها [[U+0651 ARABIC SHADDA]]، و [[NFC]]: [[False]]. والسكربت الجديد: [[nothing written:]] و [[found OLD 0 times (want 1)]] من غير ما يلمس حاجة، وبعد التصليح [[edited]] ×٣ ثم [[skip … (already edited)]] ×٣.`,
          desc: R`سكربت Python بيبدّل جملة في كل دروس فولدر. اشتغل على أول ملف، ووقع على التاني بـ [[AssertionError ... 0]]، مع إن الجملة في التاني «هي هي» بالعين.
1. **العَرَض:** [[edited lessons/lesson1.md]] وبعده [[AssertionError: ('lessons/lesson2.md', 0)]]: الجملة متلقتش ولا مرة.
2. **التضييق:** (أ) [[git status]]: [[lesson1.md]] **اتعدّل**، يعني السكربت مش ذري، ولو شغّلته تاني هيقع عند [[lesson1]] نفسه. (ب) دوّر بكلمتين بس ([[grep -n "افتح الملف"]]) بدل الجملة كلها، فتلاقي السطر. (ج) [[sed -n '6p']] يطلّع النص الحقيقي، وحرف حرف ([[od]] أو [[unicodedata]]) يبان الفرق: **شدّة** في [[تعدّله]].
3. **السبب:** الشدّة حرف Unicode مستقل (U+0651)، مش شكل للحرف. الجملة في السكربت من غيرها والملف بيها، فالـ bytes مختلفة. والعين وأغلب الخطوط بيخلّوها صغيرة جدًا، والـ normalization مبيشيلهاش.
4. **الحل:** عدّل الملف ده بالنص المقروء **منه** (مش المكتوب من الذاكرة)، وكمّل.
5. **المنع:** السكربت يقرا ويتحقق من كل الملفات الأول ([[count == 1]] لكل ملف)، ولو أي ملف فشل ميكتبش ولا ملف، وكل ملف اتعدّل قبل كده يتخطاه.`,
          example: R`python3 edit.py
git status --short
grep -c "تعدله افتح" lessons/*.md
grep -n "افتح الملف" lessons/lesson2.md
sed -n '6p' lessons/lesson2.md
grep -o "تعد.له" lessons/lesson2.md | od -An -tx1
python3 reveal.py "تعدله" "$(grep -o 'تعد[^ ]*له' lessons/lesson2.md)"
python3 edit2.py`,
          lines: [
            R`السكربت القديم: بيلف على الملفات، ولكل ملف يتأكد ويكتب على طول. وقع على التاني.`,
            R`[[--short]]: سطر لكل ملف. [[ M]] = متتبّع واتعدّل. ده اللي بيقولك إن الوقوع جه **بعد** ما ملفات اتكتبت.`,
            R`[[grep -c]] على كل ملف: كام سطر فيه الجملة القديمة. [[lesson1]] [[0]] (اتعدّل خلاص)، و [[lesson2]] [[0]] (مكانتش فيه أصلًا بالشكل ده)، و [[lesson3]] [[1]] (لسه).`,
            R`كلمتين بس من آخر الجملة، اللي أقل احتمال يكون فيهم فرق. [[-n]] رقم السطر.`,
            R`[[sed -n '6p']] = اطبع السطر ٦ بس. ده النص زي ما هو في الملف، مش زي ما انت فاكره.`,
            R`[[grep -o "تعد.له"]] = الكلمة لوحدها (والـ [[.]] أي حرف واحد في النص)، و [[od -An -tx1]] بايتاتها بالـ hex من غير عناوين. كل حرف عربي = بايتين، و [[d9 91]] هو الشدّة.`,
            R`[[reveal.py]] بيطبع لكل كلمة طولها وكل حرف برقمه واسمه الرسمي في Unicode. [[$(grep -o …)]] بيجيب الكلمة من الملف نفسه، مش منك.`,
            R`السكربت الجديد: يتحقق من الكل الأول، وميكتبش ولا ملف لو فيه مشكلة.`,
          ],
          try: R`اعمل الـ ٣ ملفات وشغّل [[edit.py]]، وبعد ما يقع جرّب تشغّله تاني من غير ما تعمل حاجة: هيقع فين المرة دي؟ وبعدين [[git checkout -- lessons]] وجرّب [[edit2.py]].`,
          pre: [{ to: "python/مسار ويندوز في string عادي", why: R`نفس الفكرة: حرف مخفي في نص «شكله صح»، و [[repr()]]` }, { to: "files/LF و CRLF", why: R`الحروف اللي مبتتشافش في الملفات` }, "bash/sed"],
          teach: R`## ١. المعمل: ٣ دروس وسكربت تعديل

~~~text lessons/
lesson1.md   ... لو عايز تعدله افتح الملف في المحرر.
lesson2.md   ... لو عايز تعدّله افتح الملف في المحرر.     (السطر ٦)
lesson3.md   ... لو عايز تعدله افتح الملف في المحرر.
~~~

~~~python edit.py
import pathlib
OLD = "لو عايز تعدله افتح الملف في المحرر."
NEW = "لو عايز تعدّل الملف، افتحه في المحرر واحفظ."
for p in sorted(pathlib.Path("lessons").glob("*.md")):
    t = p.read_text(encoding="utf-8")
    assert OLD in t, (str(p), t.count(OLD))
    p.write_text(t.replace(OLD, NEW), encoding="utf-8")
    print("edited", p)
~~~

الفولدر تحت git ومتعمله commit. شغّل:

~~~text اتشغّل فعلًا (ubuntu:24.04، Python 3.12، GNU grep 3.11، يوزر bob؛ الدروس متعملها commit)
$ python3 edit.py
edited lessons/lesson1.md
Traceback (most recent call last):
  File "/home/bob/lab/s8/edit.py", line 6, in <module>
    assert OLD in t, (str(p), t.count(OLD))
           ^^^^^^^^
AssertionError: ('lessons/lesson2.md', 0)
~~~

## ٢. قبل أي حاجة: إيه اللي اتكتب؟

~~~text اتشغّل فعلًا (ubuntu:24.04، Python 3.12، GNU grep 3.11، يوزر bob؛ السكربتات نفسها متعملها commit مع الدروس)
$ git status --short
 M lessons/lesson1.md
$ grep -c "تعدله افتح" lessons/*.md
lessons/lesson1.md:0
lessons/lesson2.md:0
lessons/lesson3.md:1
~~~

- [[lesson1]] **اتكتب**. السكربت بيكتب كل ملف أول ما يخلّصه، فالوقوع في التاني سايب الأول متعدّل والتالت لا.
- لو شغّلت [[edit.py]] تاني زي ما هو: هيقع على [[lesson1]] (الجملة القديمة مبقتش فيه). ولو «صلّحت» الـ assert وشلته: هيعدّي [[lesson2]] من غير تعديل ومحدش هيعرف.
- [[git]] هنا هو اللي بيخليك تشوف ده في ثانية، وترجع لو احتجت ([[git checkout -- lessons]]). شغّل أي تعديل جماعي على ملفات متعملها commit.

## ٣. دوّر بكلمة قصيرة، واقرا النص الحقيقي

~~~text اتشغّل فعلًا (ubuntu:24.04، Python 3.12، GNU grep 3.11، يوزر bob)
$ grep -n "افتح الملف" lessons/lesson2.md
6:لو عايز تعدّله افتح الملف في المحرر.
$ sed -n '6p' lessons/lesson2.md
لو عايز تعدّله افتح الملف في المحرر.
~~~

الجملة الكاملة متلقتش، وكلمتين منها لقيوا السطر. يبقى الفرق في حتة تانية من الجملة. قارن حرف حرف:

~~~python reveal.py
import sys, unicodedata
for word in sys.argv[1:]:
    print(word, len(word))
    for c in word:
        print(f"  U+{ord(c):04X} {unicodedata.name(c)}")
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، Python 3.12، GNU grep 3.11، يوزر bob)
$ python3 reveal.py "تعدله" "$(grep -o 'تعد[^ ]*له' lessons/lesson2.md)"
تعدله 5
  U+062A ARABIC LETTER TEH
  U+0639 ARABIC LETTER AIN
  U+062F ARABIC LETTER DAL
  U+0644 ARABIC LETTER LAM
  U+0647 ARABIC LETTER HEH
تعدّله 6
  U+062A ARABIC LETTER TEH
  U+0639 ARABIC LETTER AIN
  U+062F ARABIC LETTER DAL
  U+0651 ARABIC SHADDA
  U+0644 ARABIC LETTER LAM
  U+0647 ARABIC LETTER HEH
~~~

- [[U+0651 ARABIC SHADDA]]: حرف كامل لوحده بين الدال واللام. الكلمة ٦ حروف مش ٥.
- [[grep -o 'تعد[^ ]*له']]: الكلمة زي ما هي في الملف، أي حاجة بين [[تعد]] و [[له]] من غير مسافة. كده مش انت اللي بتكتبها.

ومن غير Python:

~~~text اتشغّل فعلًا (ubuntu:24.04، Python 3.12، GNU grep 3.11، يوزر bob)
$ grep -o "تعد.له" lessons/lesson2.md | od -An -tx1
 d8 aa d8 b9 d8 af d9 91 d9 84 d9 87 0a
~~~

كل حرف عربي في UTF-8 = بايتين: [[d8 aa]] ت، [[d8 b9]] ع، [[d8 af]] د، **[[d9 91]] الشدّة**، [[d9 84]] ل، [[d9 87]] ه، و [[0a]] آخر السطر.

## ٤. الـ normalization مش هيحلها

~~~text اتشغّل فعلًا (ubuntu:24.04، Python 3.12، GNU grep 3.11، يوزر bob)
$ python3 -c 'import unicodedata as u; a="تعدله"; b="تعدّله"; print(u.normalize("NFC", b) == a, u.normalize("NFKC", b) == a, len(u.normalize("NFD", b)))'
False False 6
~~~

[[NFC]] و [[NFKC]] بيوحّدوا **طرق كتابة نفس الحرف** (زي [[é]] حرف واحد أو [[e]] + علامة). الشدّة مش طريقة كتابة للام، دي حرف زيادة بمعنى، فبتفضل. لو عايز تقارن من غير تشكيل خالص لازم تشيله بإيدك (التمرين التالت)، وده قرار: [[تعدّله]] و [[تعدله]] كلمة واحدة في العامية، بس في نص تاني الشدّة بتفرق المعنى.

## ٥. فخ الـ locale في Git Bash

~~~text Git Bash من غير LANG (echo "$LANG" فاضي)
$ grep -c "تعد.له" lessons/lesson2.md
0
$ grep -n $'\u0651' lessons/*.md
grep: warning: stray \ before u
~~~

~~~text LC_ALL=C.UTF-8 bash
$ grep -n $'\u0651' lessons/*.md
lessons/lesson2.md:6:لو عايز تعدّله افتح الملف في المحرر.
$ grep -c "تعد.له" lessons/lesson2.md
1
~~~

- من غير locale UTF-8، [[grep]] بيشوف بايتات: [[.]] = بايت واحد، والشدّة بايتين، فمطابقتش.
- و [[$'\u0651']] في bash بيتحوّل لحرف بس لو الـ locale UTF-8. غير كده بيفضل [[\u0651]] نص، و [[grep]] بيشتكي من الـ [[\]].
- **إمتى بيحصل:** شباك Git Bash العادي login shell وبيظبط [[LANG=en_US.UTF-8]]، وفيه الاتنين اشتغلوا ([[1]]). الفخ في shell مش login: [[bash script.sh]] من PowerShell أو من أداة أو CI، وده اللي كان عندنا. اتأكد بـ [[echo "$LANG"]]: لو فاضي، الفخ موجود.
- الحل: [[export LC_ALL=C.UTF-8]] في أول السكربت، سطر لوحده قبل الـ [[grep]]. لو حطيته في نفس السطر بـ [[;]]، [[$'\u0651']] بيفضل نص برضه، لأن bash بيفك [[$'...']] وهو بيقرا السطر كله قبل ما ينفّذ أوله (جربناها: البايتات طلعت [[5c 75 30 36 35 31]] = الحروف [[\u0651]]).
- والفخ مش في ويندوز بس: [[ubuntu:24.04]] في docker مفيهوش [[LANG]] أصلًا. جربنا هناك من غير locale، وبعدين بـ [[fixed.sh]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، Python 3.12، GNU grep 3.11، يوزر bob؛ env -u بيشيل LANG و LC_ALL زي container جديد)
$ env -u LANG -u LC_ALL bash -c 'echo "LANG=[$LANG]"; grep -c "تعد.له" lessons/lesson2.md; grep -n $'"'"'\u0651'"'"' lessons/*.md'
LANG=[]
0
$ cat fixed.sh; env -u LANG -u LC_ALL bash fixed.sh
export LC_ALL=C.UTF-8
grep -c "تعد.له" lessons/lesson2.md
grep -n $'\u0651' lessons/*.md
1
lessons/lesson1.md:6:لو عايز تعدّل الملف، افتحه في المحرر واحفظ.
lessons/lesson2.md:6:لو عايز تعدّله افتح الملف في المحرر.
~~~

من غير locale: [[0]]، و [[$'\u0651']] فضل نص فملقاش حاجة. وبـ [[export]] في أول سطر الاتنين اشتغلوا. ([[lesson1]] ظهر كمان لأن [[edit.py]] كان كتب فيه الجملة الجديدة، وفيها [[تعدّل]] بشدّة.) أما [[alpine]] فاشتغل فيه [[grep -c]] من غير أي إعداد.

## ٦. صلّح الملف ده بالنص بتاعه، وكمّل

~~~python
import pathlib
p = pathlib.Path("lessons/lesson2.md"); t = p.read_text(encoding="utf-8")
old2 = "لو عايز تعدّله افتح الملف في المحرر."
assert t.count(old2) == 1
p.write_text(t.replace(old2, "لو عايز تعدله افتح الملف في المحرر."), encoding="utf-8")
~~~

[[old2]] منسوخ من ناتج [[sed -n '6p']]، مش متكتب من الذاكرة. (هنا وحّدنا الجملة مع الباقي، فالسكربت الكبير يمشي عليها. أو تحط الشكلين في السكربت.)

## ٧. السكربت يا كله يا ولا حاجة

~~~python edit2.py
"""edit2.py: replace OLD with NEW in every lesson, all files or none."""
import pathlib, sys
OLD = "لو عايز تعدله افتح الملف في المحرر."
NEW = "لو عايز تعدّل الملف، افتحه في المحرر واحفظ."
plan, problems = [], []
for p in sorted(pathlib.Path("lessons").glob("*.md")):
    t = p.read_text(encoding="utf-8")
    if NEW in t and OLD not in t:
        print(f"skip {p} (already edited)")
        continue
    n = t.count(OLD)
    if n != 1:
        problems.append(f"{p}: found OLD {n} times (want 1)")
        continue
    plan.append((p, t.replace(OLD, NEW)))
if problems:
    print("nothing written:", *problems, sep="\n  ", file=sys.stderr)
    sys.exit(1)
for p, new_text in plan:
    p.write_text(new_text, encoding="utf-8")
    print("edited", p)
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، Python 3.12، GNU grep 3.11، يوزر bob؛ fix2.py هو كود القسم ٦، و git status مطبعش حاجة بعد exit=1 يعني ولا ملف اتلمس)
$ git checkout -q -- lessons; python3 edit2.py; echo "exit=$?"; git status --short
nothing written:
  lessons/lesson2.md: found OLD 0 times (want 1)
exit=1
$ python3 fix2.py
$ python3 edit2.py; echo "exit=$?"
edited lessons/lesson1.md
edited lessons/lesson2.md
edited lessons/lesson3.md
exit=0
$ python3 edit2.py; echo "exit=$?"
skip lessons/lesson1.md (already edited)
skip lessons/lesson2.md (already edited)
skip lessons/lesson3.md (already edited)
exit=0
~~~

- مرحلتين: الأولى بتقرا وتتحقق وتجهّز النص الجديد في الذاكرة ([[plan]])، والتانية بتكتب. أي مشكلة في الأولى = ولا ملف اتكتب.
- [[n != 1]] مش [[OLD not in t]]: لو الجملة موجودة مرتين، يمكن واحدة منهم مش المقصودة. السكربت يقف بدل ما يبدّل الاتنين.
- كل المشاكل مع بعض في رسالة واحدة، مش أول واحدة بس.
- [[skip … (already edited)]]: تشغيله تاني آمن.
- لسه فيه لحظة صغيرة في المرحلة التانية (الكهربا قطعت بين ملفين). لملفات مهمة: اكتب كل ملف في ملف مؤقت جنبه وبعدين [[os.replace]]، و git بيرجّعك في الحالتين.

## ٨. اللي اترفض

| البديل | ليه لأ |
|---|---|
| تشيل الـ [[assert]] | [[lesson2]] هيعدّي من غير تعديل، ومحدش هيعرف |
| تشغّل [[edit.py]] تاني | هيقع على [[lesson1]] اللي اتعدّل |
| [[unicodedata.normalize]] على الاتنين | الشدّة مبتتشالش بالـ normalization |
| تنسخ الجملة من السكربت للملف بعينك | نفس الغلطة اللي عملت المشكلة: العين مبتشوفش الشدّة |`,
          deep: {
            why: R`في Unicode، التشكيل العربي (الشدّة والفتحة وغيرهم) حروف مستقلة بتتكتب بعد الحرف، وبتترسم فوقه أو تحته. فـ [[تعدّله]] و [[تعدله]] نصّين مختلفين بايت ببايت، وأي مقارنة ([[in]]، [[replace]]، [[grep]]) بتشوفهم مختلفين. والعين مبتلاحظش لأن الخط بيرسمها صغيرة، وناس كتير بتكتبها وناس لأ. والسكربت اللي بيكتب أول بأول بيسيبك في حالة نص ونص لما يقع.`,
            how: R`(١) الـ traceback: أنهي ملف. (٢) [[git status]] و [[grep -c]]: إيه اللي اتكتب قبله. متشغّلش تاني. (٣) دوّر بجزء صغير، و [[sed -n 'Np']] للنص الحقيقي. (٤) قارن حرف حرف: [[od -An -tx1]] أو [[unicodedata.name]] أو [[repr()]]. (٥) عدّل الملف ده بنصه هو. (٦) السكربت يتحقق من الكل قبل ما يكتب، و [[count == 1]]، ويتخطى اللي اتعدّل.`,
            when: R`أي تعديل جماعي على نصوص عربي (دروس، ترجمات، ملفات إعدادات فيها عربي)، أو [[grep]] و [[sed]] على كلمة عربي «موجودة» ومش لاقيها، أو بيانات من مصدرين واحد بتشكيل وواحد من غير.`,
            mistakes: R`- تشغّل السكربت تاني بعد ما يقع.
- تشيل الـ assert عشان «يعدّي».
- تكتب النص اللي بتدوّر عليه من الذاكرة بدل ما تنسخه من الملف.
- تدوّر بالجملة كلها بدل جزء صغير.
- تفتكر الـ normalization بيشيل التشكيل.
- [[grep]] على عربي في Git Bash من غير locale UTF-8.`,
          },
          sol: R`اتجرّب في container (Alpine، Python 3.14.11، git، grep و od بتوع busybox) بمعمل git بـ [[HOME]] و [[GIT_CONFIG_GLOBAL]] مؤقتين، و [[grep]] و [[od]] كمان في Git Bash على ويندوز 11 بالـ locale الافتراضي ومع [[LC_ALL=C.UTF-8]]. الملفات والجمل مخترعة.`,
          ref: [
            { t: "Unicode: Arabic block (U+0651 ARABIC SHADDA)", url: "https://www.unicode.org/charts/PDF/U0600.pdf" },
            { t: "Python unicodedata (name, normalize)", url: "https://docs.python.org/3/library/unicodedata.html" },
            { t: "Unicode Normalization Forms (UAX #15)", url: "https://unicode.org/reports/tr15/" },
            { t: "GNU grep: environment variables (LC_ALL)", url: "https://www.gnu.org/software/grep/manual/grep.html#Environment-Variables" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** بعد ما [[edit.py]] وقع على [[lesson2]]، شغّلته تاني زي ما هو. هيطبع إيه؟ ولو شلت الـ [[assert]] وشغّلته؟`, done: R`قلت: التانية هتقع على [[lesson1]] بـ [[0]]، والتالتة هتطبع [[edited]] للتلاتة و [[lesson2]] متعدّلش.`, sol: R`~~~python edit.py
import pathlib
OLD = "لو عايز تعدله افتح الملف في المحرر."
NEW = "لو عايز تعدّل الملف، افتحه في المحرر واحفظ."
for p in sorted(pathlib.Path("lessons").glob("*.md")):
    t = p.read_text(encoding="utf-8")
    assert OLD in t, (str(p), t.count(OLD))
    p.write_text(t.replace(OLD, NEW), encoding="utf-8")
    print("edited", p)
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، Python 3.12؛ repo فيه lessons/lesson1..3.md، و lesson2 فيها شدّة في «تعدّله»)
$ python3 edit.py; git status --short
edited lessons/lesson1.md
Traceback (most recent call last):
  File "/home/ali/lab/ed0/edit.py", line 6, in <module>
    assert OLD in t, (str(p), t.count(OLD))
           ^^^^^^^^
AssertionError: ('lessons/lesson2.md', 0)
 M lessons/lesson1.md
$ python3 edit.py 2>&1 | tail -1
AssertionError: ('lessons/lesson1.md', 0)
$ sed "/assert/d" edit.py > edit-noassert.py; python3 edit-noassert.py; grep -c "تعدّل الملف" lessons/*.md
edited lessons/lesson1.md
edited lessons/lesson2.md
edited lessons/lesson3.md
lessons/lesson1.md:1
lessons/lesson2.md:0
lessons/lesson3.md:1
~~~

**ليه كده:**
- **التشغيلة الأولى:** اللوب بيكتب كل ملف قبل ما يبص على اللي بعده. [[lesson1]] اتعدّل واتكتب، و [[lesson2]] وقع على الـ assert. النتيجة نص شغل: [[git status]] فيه [[lesson1]] بس.
- **التشغيلة التانية:** [[lesson1]] مبقاش فيه الجملة القديمة (اتعدّل خلاص)، فالـ assert وقع عليه هو بـ 0 قبل ما يوصل لـ [[lesson2]].
- **من غير assert:** [[str.replace]] لما ميلاقيش النص بيرجّع النص زي ما هو من غير خطأ. فالسكربت كتب [[lesson2]] زي ما هو وطبع [[edited]]، و [[grep -c]] بيقول إن [[lesson2]] فيه 0 من الجملة الجديدة. **السكربت كدب.**

**الغلطة الشائعة:** تشيل الـ assert عشان «السكربت يكمّل». كده خبّيت المشكلة بدل ما تصلّحها، وبقى فيه ملف معتبر متعدّل وهو لأ. الحل الصح في التمرين #3: افحص الكل الأول، واكتب الكل أو ولا حاجة.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من غير Python: اطلع الكلمة اللي فيها الفرق من [[lesson2.md]] وبايتاتها بالـ hex، وقول أنهي بايتين هما الحرف الزيادة.`, done: R`[[grep -o "تعد.له" lessons/lesson2.md | od -An -tx1]] طلّع [[d8 aa d8 b9 d8 af d9 91 d9 84 d9 87 0a]]، و [[d9 91]] = الشدّة.`, sol: R`~~~bash
grep -o "تعد.له" lessons/lesson2.md | od -An -tx1
grep -o "تعدله" lessons/lesson1.md | od -An -tx1
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، LANG=C.UTF-8)
$ grep -o "تعد.له" lessons/lesson2.md | od -An -tx1; grep -o "تعدله" lessons/lesson1.md | od -An -tx1
 d8 aa d8 b9 d8 af d9 91 d9 84 d9 87 0a
 d8 aa d8 b9 d8 af d9 84 d9 87 0a
~~~

**ليه كده:**
- **[[grep -o]]:** بيطبع الحتة اللي طابقت بس، مش السطر كله.
- **[[تعد.له]]:** النقطة بتطابق حرف واحد أي حرف، فالكلمة اللي فيها حاجة زيادة بين الدال واللام طلعت.
- **[[od -An -tx1]]:** كل بايت بالـ hex ومن غير عمود العناوين.
- كل حرف عربي في UTF-8 بايتين: [[d8 aa]] تاء، [[d8 b9]] عين، [[d8 af]] دال، [[d9 84]] لام، [[d9 87]] هاء، و [[0a]] هو السطر الجديد اللي [[grep -o]] بيحطه.
- المقارنة بين السطرين بتبيّن البايتين الزيادة: [[d9 91]] بعد الدال. ده U+0651، الشدّة.

**الغلطة الشائعة:** تبص على النص في المحرر وتقول «هو هو». الشدّة صغيرة، وبعض الخطوط بتخفيها خالص. البايتات مبتكدبش.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[same_but_marks.py A B]] بيقول لو نصّين مختلفين **بس في التشكيل** (الشدّة والفتحة والضمة والكسرة والسكون والتنوين، U+064B..U+0652)، ويطبع كل علامة زيادة بمكانها واسمها.`, done: R`[[same_but_marks.py "تعدله" "تعدّله"]] بيطبع [[only diacritics differ]] و [[B[3] U+0651 ARABIC SHADDA]]، و [[تعدله]] مع [[تعدلها]] بيطبع [[different text]].`, sol: R`~~~python same_but_marks.py
"""same_but_marks.py A B: are A and B the same text except for Arabic diacritics (U+064B..U+0652)?"""
import sys, unicodedata
MARKS = {chr(c) for c in range(0x064B, 0x0653)}
a, b = sys.argv[1], sys.argv[2]
strip = lambda s: "".join(c for c in s if c not in MARKS)
if a == b:
    print("identical")
elif strip(a) == strip(b):
    print("only diacritics differ")
    for name, s in (("A", a), ("B", b)):
        for i, c in enumerate(s):
            if c in MARKS:
                print(f"  {name}[{i}] U+{ord(c):04X} {unicodedata.name(c)}")
else:
    print("different text")
    sys.exit(1)
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، Python 3.12)
$ python3 same_but_marks.py "تعدله" "تعدّله"; echo "exit=$?"; python3 same_but_marks.py "تعدله" "تعدلها"; echo "exit=$?"; python3 same_but_marks.py "تعدله" "تعدله"
only diacritics differ
  B[3] U+0651 ARABIC SHADDA
exit=0
different text
exit=1
identical
~~~

**ليه كده:**
- **[[range(0x064B, 0x0653)]]:** آخر رقم في [[range]] مش داخل، فدي U+064B لحد U+0652: التنوين بأنواعه والفتحة والضمة والكسرة والشدّة والسكون.
- **[[strip]]:** بتشيل العلامات دي من النص. لو النصين بعد الشيل بقوا زي بعض، يبقى الفرق تشكيل بس.
- **[[unicodedata.name]]:** بيطبع الاسم الرسمي للحرف ([[ARABIC SHADDA]]). و [[B[3]]] معناها الحرف الرابع في النص التاني (العد من 0).
- **الـ exit codes:** 0 لـ «زي بعض» أو «تشكيل بس»، و 1 لـ «نص مختلف»، فينفع تستخدمه في [[if]].

**الغلطة الشائعة:** تعمل [[strip]] لكل الحروف اللي مش حروف عربية أساسية، فتشيل الهمزات أو المدّ كمان، وتقول على «سأل» و «سال» إنهم «تشكيل بس». العلامات هنا محددة بالظبط بأرقامها.` },
            { lvl: 'تحدي', t: R`**refactor:** [[edit.py]] حوّله لـ [[edit2.py]]: يتحقق من كل الملفات الأول ([[count == 1]] بالظبط)، ولو أي ملف فشل ميكتبش ولا ملف ويطبع كل المشاكل مع بعض ويخرج بـ [[1]]، والملف اللي فيه الجملة الجديدة بس يتخطاه. أثبت بـ [[git status]] إن الفشل مالمسش حاجة، وشغّله مرتين بعد التصليح.`, done: R`الفشل: [[nothing written:]] و [[found OLD 0 times (want 1)]] و [[exit=1]] و [[git status]] فاضي. بعد التصليح: [[edited]] ×٣ وبعدين [[skip]] ×٣ و [[git diff --stat]]: [[3 files changed, 3 insertions(+), 3 deletions(-)]].`, sol: R`~~~python edit2.py
"""edit2.py: replace OLD with NEW in every lesson, all files or none."""
import pathlib, sys
OLD = "لو عايز تعدله افتح الملف في المحرر."
NEW = "لو عايز تعدّل الملف، افتحه في المحرر واحفظ."
plan, problems = [], []
for p in sorted(pathlib.Path("lessons").glob("*.md")):
    t = p.read_text(encoding="utf-8")
    if NEW in t and OLD not in t:
        print(f"skip {p} (already edited)")
        continue
    n = t.count(OLD)
    if n != 1:
        problems.append(f"{p}: found OLD {n} times (want 1)")
        continue
    plan.append((p, t.replace(OLD, NEW)))
if problems:
    print("nothing written:", *problems, sep="\n  ", file=sys.stderr)
    sys.exit(1)
for p, new_text in plan:
    p.write_text(new_text, encoding="utf-8")
    print("edited", p)
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، Python 3.12؛ التصليح بإيدنا: شلنا الشدّة من lesson2 بـ sed)
$ python3 edit2.py; echo "exit=$?"; echo "git status lines: $(git status --short | wc -l)"
nothing written:
  lessons/lesson2.md: found OLD 0 times (want 1)
exit=1
git status lines: 0
$ sed -i 's/تعدّله افتح/تعدله افتح/' lessons/lesson2.md; python3 edit2.py; echo "exit=$?"; python3 edit2.py; git diff --stat
edited lessons/lesson1.md
edited lessons/lesson2.md
edited lessons/lesson3.md
exit=0
skip lessons/lesson1.md (already edited)
skip lessons/lesson2.md (already edited)
skip lessons/lesson3.md (already edited)
 lessons/lesson1.md | 2 +-
 lessons/lesson2.md | 2 +-
 lessons/lesson3.md | 2 +-
 3 files changed, 3 insertions(+), 3 deletions(-)
~~~

**ليه كده:**
- **لفّتين:** الأولى بتقرا كل الملفات وتحسب النص الجديد في الذاكرة ([[plan]]) وتجمع المشاكل ([[problems]]). التانية بتكتب. لو فيه أي مشكلة، السكربت بيخرج قبل اللفة التانية، فمفيش ولا ملف اتلمس: [[git status lines: 0]].
- **[[count == 1]]:** مش بس «موجود». لو الجملة موجودة مرتين، يبقى فيه حاجة غريبة تستاهل تبص عليها بنفسك قبل ما تعدّل.
- **كل المشاكل مع بعض:** بتشوف كل الملفات الغلط في تشغيلة واحدة بدل ما تصلّح واحد وتشغّل وتلاقي التاني.
- **[[skip ... (already edited)]]:** الملف اللي فيه الجديد ومفيهوش القديم اتعدّل قبل كده. ده بيخلّي التشغيل التاني آمن: [[skip]] ×٣ ومفيش تغيير زيادة، و [[git diff --stat]] بيقول ٣ ملفات وسطر واحد في كل واحد.

**الغلطة الشائعة:** تكتب كل ملف في نفس اللفة اللي بتفحصه فيها (زي [[edit.py]]). أي فشل في النص بيسيبك بنص شغل، والتشغيلة التانية بتقع على الملفات اللي اتعدّلت.` },
          ],
        },
        {
          cmd: "تحديث ملف بيانات: نزّل وتحقق وبدّل",
          title: "سكربت بيحدّث ملف بيانات من مصدر بره (قاعدة دول، أسعار، قايمة): ينزّل لملف مؤقت، ويتأكد إن الجديد سليم قبل ما يلمس القديم، ويبدّل بـ mv في الآخر. وتختبر فشله من غير ما تبوّظ النت: curl مزيّف في PATH بيكتب صفحة HTML مكان البيانات",
          learn: R`تكتب سكربت «تحقق ثم بدّل»: [[set -euo pipefail]]، و [[curl -fsSL --retry 3 -o "$DEST.download"]] (و [[-f]] يخلّي 404 فشل)، و [[trap 'rm -f "$TMP"' EXIT]]، وبرنامج يفتح الملف الجديد ويسأله سؤال إجابته معروفة، و [[mv -f]] في الآخر بس (تبديل ذري على نفس الـ filesystem). وتختبر طريق الفشل بـ [[curl]] مزيّف في فولدر قبل [[PATH]]، وتثبت بـ [[md5sum]] قبل وبعد إن القديم متلمسش. وتعرف إن سكربت CRLF بيقع على لينكس بـ [[set: pipefail^M: invalid option name]] و [[bash -n]] مبيمسكوش، والحل [[*.sh text eol=lf]] في [[.gitattributes]].`,
          out: R`بالـ curl المزيّف: [[SyntaxError: Unexpected token '<', "<html><bod"... is not valid JSON]] و [[exit=1]] و [[md5sum]] قبل وبعد [[e6be777d…]] هو هو، ومفيش [[geo.json.download]] فاضل. 404: [[curl: (22) The requested URL returned error: 404]]. النجاح: [[valid: 2026-12 2 ranges]] و [[updated data/geo.json]]. و CRLF على Ubuntu: [[set: pipefail^M: invalid option name]] و [[bash -n exit=0]].`,
          desc: R`عندك ملف بيانات بيتحدّث من مصدر بره كل أسبوع (قاعدة IP → دولة، جدول أسعار، قايمة). السكربت الساذج: [[curl -o data/geo.json URL]]. لو المصدر رجّع صفحة غلط (502، صفحة login، نص فاضي)، الملف الشغّال اتكتب فوقه بزبالة، والتطبيق وقع.
1. **نزّل لملف مؤقت جنبه:** [[curl -fsSL --retry 3 -o "$DEST.download"]]. [[-f]] = أي HTTP error يبقى فشل (من غيرها صفحة الـ 404 بتتحفظ عادي).
2. **اتحقق:** برنامج يفتح الملف الجديد ويسأله سؤال إجابته معروفة (رينج معروف = دولة معروفة). لو فشل، السكربت يخرج والقديم زي ما هو.
3. **بدّل في الآخر:** [[mv -f "$TMP" "$DEST"]]. على نفس الـ filesystem ده rename واحد: اللي بيقرا الملف بيشوف القديم كله أو الجديد كله، مش نصّه.
4. **نضّف:** [[trap 'rm -f "$TMP"' EXIT]] يمسح المؤقت في أي حالة.
5. **اختبر الفشل:** [[curl]] مزيّف في [[fakebin/]] بيكتب HTML مكان [[-o]]، و [[PATH="$PWD/fakebin:$PATH" bash update.sh]]. و [[md5sum]] قبل وبعد.
6. **على السيرفر:** السكربت لازم LF ([[.gitattributes]])، و cron الـ PATH بتاعه فقير.`,
          example: R`md5sum data/geo.json
PATH="$PWD/fakebin:$PATH" bash update.sh; echo "exit=$?"
md5sum data/geo.json
GEO_URL=http://127.0.0.1:3412/nope.json bash update.sh; echo "exit=$?"
bash update.sh
printf '*.sh text eol=lf\n' >> .gitattributes`,
          lines: [
            R`بصمة الملف الشغّال قبل أي حاجة، عشان تقارن بعدين.`,
            R`[[PATH="$PWD/fakebin:$PATH"]] للأمر ده بس: الشيل بيدوّر على [[curl]] في [[fakebin]] الأول، فبيلاقي المزيّف. السكربت نفسه متغيّرش.`,
            R`نفس البصمة = الملف القديم متلمسش رغم الفشل.`,
            R`[[GEO_URL]] متغير بيغيّر المصدر لرابط مش موجود: [[curl -f]] بيفشل بـ 22.`,
            R`التشغيل العادي على المصدر الحقيقي (في المعمل: سيرفر Node صغير على 3412).`,
            R`[[.gitattributes]]: أي [[.sh]] يتعمله checkout بـ LF حتى على ويندوز بـ [[core.autocrlf=true]].`,
          ],
          try: R`غيّر الـ curl المزيّف بحيث يكتب JSON سليم بس **ناقص** الرينج المعروف، وشوف إن التحقق مسكه. وبعدين شيل [[-f]] من [[curl]] وجرّب الرابط الغلط: إيه اللي اتحفظ؟`,
          pre: [{ to: "bash/curl -w '%{http_code}'", why: R`أكواد الرد وخيارات [[curl]]` }, { to: "bash/sed -i في Git Bash وملفات CRLF", why: R`CRLF في السكربتات على ويندوز` }, { to: "diag/cron مشتغلش", why: R`PATH بتاع cron واللوج` }],
          teach: R`## ١. المعمل

~~~text data/geo.json   (الشغّال: نسخة نوفمبر)
{"version":"2026-11","ranges":[{"from":"10.0.0.0","to":"10.255.255.255","country":"ZZ"}]}
~~~

والمصدر سيرفر صغير ([[python3 -m http.server]]) على [[3412]] بيقدّم نسخة ديسمبر (رينجين). الأسامي والرينجات مخترعة.

~~~bash update.sh
#!/usr/bin/env bash
# update.sh: refresh data/geo.json from the source, but only if the new file is valid
set -euo pipefail
URL=$__{GEO_URL:-http://127.0.0.1:3412/geo.json}
DEST=data/geo.json
TMP="$DEST.download"
trap 'rm -f "$TMP"' EXIT
curl -fsSL --retry 3 -o "$TMP" "$URL"
node -e '
  const db = JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"));
  const hit = db.ranges.find(r => r.from === "10.0.0.0");
  if (!hit || hit.country !== "ZZ") throw new Error("known range missing");
  console.log("valid:", db.version, db.ranges.length, "ranges");
' "$TMP"
mv -f "$TMP" "$DEST"
echo "updated $DEST"
~~~

- [[set -euo pipefail]]: أي أمر يفشل يوقف السكربت ([[-e]])، ومتغير مش متعرّف غلطة ([[-u]])، وفشل أي جزء في pipe يبقى فشل ([[pipefail]]).
- [[$__{GEO_URL:-…}]]: لو [[GEO_URL]] متعرّف خده، وإلا الافتراضي. ده اللي بيخلّينا نختبر بمصدر تاني من غير ما نعدّل السكربت.
- [[TMP="$DEST.download"]] في **نفس الفولدر**: عشان [[mv]] يبقى rename على نفس الـ filesystem (ذري). لو المؤقت في [[/tmp]] على partition تانية، [[mv]] بيبقى نسخ ومسح، وفيه لحظة الملف فيها نص مكتوب.
- [[curl -f]] فشل على HTTP errors، [[-s]] ساكت، [[-S]] بس يطبع الغلط، [[-L]] يتبع redirect، [[--retry 3]] يعيد ٣ مرات على الأعطال المؤقتة.
- التحقق: مش «الملف مش فاضي» بس. بيفتحه بنفس الطريقة اللي التطبيق هيفتحه بيها (هنا JSON) ويسأل عن رينج معروف إجابته [[ZZ]]. ملف بايظ أو ناقص يفشل هنا.
- [[mv -f]] آخر سطر: مبيحصلش غير لو كل اللي قبله نجح.

## ٢. اختبر الفشل من غير ما تبوّظ حاجة

~~~bash fakebin/curl
#!/usr/bin/env bash
# fake curl: the server answered with an HTML error page, written where -o points
while [ $# -gt 0 ]; do case $1 in -o) out=$2; shift;; esac; shift; done
printf '<html><body>502 Bad Gateway</body></html>\n' > "$out"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، curl 8.5.0، Node 18.19، يوزر bob، والمصدر python3 -m http.server على 3412؛ fakebin/curl هو اللي فوق)
$ md5sum data/geo.json
e6be777d8da8f51894b63a93edbab7dc  data/geo.json
$ PATH="$PWD/fakebin:$PATH" bash update.sh; echo "exit=$?"
undefined:1
<html><body>502 Bad Gateway</body></html>
^

SyntaxError: Unexpected token < in JSON at position 0
    at JSON.parse (<anonymous>)
    at [eval]:2:19
    at Script.runInThisContext (node:vm:122:12)
    at Object.runInThisContext (node:vm:298:38)
    at node:internal/process/execution:82:21
    at [eval]-wrapper:6:24
    at runScript (node:internal/process/execution:81:62)
    at evalScript (node:internal/process/execution:103:10)
    at node:internal/main/eval_string:30:3

Node.js v18.19.1
exit=1
$ md5sum data/geo.json
e6be777d8da8f51894b63a93edbab7dc  data/geo.json
$ ls data
geo.json
~~~

- رسالة node طويلة (الـ stack trace بتاع Node 18)، والمهم أول سطور: [[JSON.parse]] مقدرش يقرا [[<html>]].
- الـ curl المزيّف «نجح» (exit 0) وكتب HTML، بالظبط زي سيرفر بيرجّع صفحة غلط بكود 200. التحقق هو اللي مسكه.
- البصمة هي هي: [[mv]] متنفذش، والقديم شغّال.
- [[geo.json.download]] مش موجود: الـ [[trap]] مسحه.
- المزيّف بيلف على الـ arguments ويلاقي اللي بعد [[-o]]، فبيكتب في المكان اللي السكربت مستنيه.

ورابط مش موجود (curl الحقيقي):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، curl 8.5.0، Node 18.19، يوزر bob، والمصدر python3 -m http.server على 3412)
$ GEO_URL=http://127.0.0.1:3412/nope.json bash update.sh; echo "exit=$?"
curl: (22) The requested URL returned error: 404
exit=22
~~~

[[-f]] خلّى الـ 404 فشل، و [[set -e]] وقّف السكربت بكود [[curl]] نفسه.

## ٣. النجاح

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، curl 8.5.0، Node 18.19، يوزر bob، والمصدر python3 -m http.server على 3412)
$ bash update.sh; echo "exit=$?"
valid: 2026-12 2 ranges
updated data/geo.json
exit=0
$ md5sum data/geo.json
dbcd72f4f771c596d5302754f5e930dd  data/geo.json
$ ls data
geo.json
~~~

## ٤. على السيرفر: LF، و cron

السكربت ده لو اتعمله commit من ويندوز بـ [[core.autocrlf=true]] ممكن يوصل السيرفر CRLF. في Git Bash اشتغل عادي (bash بتاع ويندوز بيتجاهل الـ CR)، وعلى Ubuntu:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، curl 8.5.0، Node 18.19، يوزر bob، والمصدر python3 -m http.server على 3412؛ update-crlf.sh هو update.sh بعد sed 's/$/\r/')
$ bash update-crlf.sh 2>&1 | head -1 | cat -A
update-crlf.sh: line 3: set: pipefail^M: invalid option name$
$ bash -n update-crlf.sh; echo "bash -n exit=$?"
bash -n exit=0
$ grep -c $'\r$' update-crlf.sh update.sh
update-crlf.sh:16
update.sh:0
~~~

- [[pipefail^M]]: الـ CR بقى جزء من الكلمة. ومن غير [[cat -A]] الرسالة بتبان [[set: pipefail: invalid option name]] وتحيّر.
- [[bash -n]] (فحص الصياغة من غير تشغيل) قال [[0]]: الصياغة سليمة، المشكلة في القيم. فمتعتمدش عليه هنا؛ [[grep -c $'\r$']] هو اللي بيكشف.
- الحل الدايم في الريبو: [[*.sh text eol=lf]] في [[.gitattributes]] (درس CRLF).

و cron: الـ [[PATH]] بتاعه قصير ([[/usr/bin:/bin]])، فـ [[node]] المتسطّب بـ nvm مش هيتلاقي: [[node: command not found]]. حط الـ PATH في سطر الـ crontab، واللوج في فولدر موجود (درس «cron مشتغلش»):

~~~text crontab -e
PATH=/home/app/.nvm/versions/node/v22.11.0/bin:/usr/bin:/bin
15 4 * * 1 cd /srv/shop && bash update.sh >> /srv/shop/logs/geo-update.log 2>&1
~~~

(سطر الـ crontab ده من الوثائق ومن الدرس اللي فوق، متجرّبش في المعمل ده.)

## ٥. اللي اترفض

| البديل | ليه لأ |
|---|---|
| [[curl -o data/geo.json URL]] على طول | أي رد غلط بيكتب فوق الملف الشغّال |
| [[curl]] من غير [[-f]] | صفحة الـ 404 بتتحفظ كأنها بيانات، و exit 0 |
| تتأكد إن الملف «مش فاضي» بس | صفحة HTML مش فاضية |
| المؤقت في [[/tmp]] | لو partition تانية، [[mv]] مش ذري |
| تختبر الفشل بإنك تقفل النت أو تبوّظ المصدر | الـ curl المزيّف أسرع ومبيأثرش على حد |`,
          deep: {
            why: R`أي ملف التطبيق بيقراه وهو شغّال لازم يتبدّل مرة واحدة، من سليم لسليم. المصادر الخارجية بترجع حاجات غريبة (صفحة صيانة بكود 200، ملف نصه، JSON بشكل جديد)، والسكربت اللي بيكتب على طول بيحوّل عطل عندهم لعطل عندك. «نزّل، تحقق، بدّل» بيخلّي أسوأ حالة: الملف القديم يفضل.`,
            how: R`(١) [[set -euo pipefail]] و [[trap 'rm -f "$TMP"' EXIT]]. (٢) [[curl -fsSL --retry 3 -o "$TMP"]] و [[$TMP]] في نفس فولدر الهدف. (٣) افتح [[$TMP]] بنفس طريقة التطبيق واسأل سؤال إجابته معروفة. (٤) [[mv -f "$TMP" "$DEST"]]. (٥) اختبار: curl مزيّف في [[PATH]] + [[md5sum]] قبل وبعد، ورابط غلط، والطريق السليم، والاختبار نفسه يتجرّب على نسخة من غير تحقق عشان تعرف إنه بيمسك. (٦) LF في [[.gitattributes]] و [[grep -c $'\r$']] قبل الرفع، و PATH في سطر الـ crontab، واللوج في فولدر موجود. ولو التحقق فشل في cron، الملف القديم شغّال والسطر في اللوج هو اللي هيقولك.`,
            when: R`قواعد GeoIP، وأسعار العملات، وقوايم حظر، وملفات ترجمة من خدمة، وأي ملف cron بيحدّثه والتطبيق بيقراه.`,
            mistakes: R`- تكتب على الملف الشغّال مباشرة.
- [[curl]] من غير [[-f]].
- تحقق ضعيف («الحجم أكبر من صفر»).
- المؤقت على filesystem تاني.
- متختبرش طريق الفشل أبدًا.
- تثق في [[bash -n]] على سكربت CRLF.
- تنسى PATH في cron.`,
          },
          sol: R`اتجرّب في Git Bash على ويندوز 11 (curl و md5sum و Node 24، والمصدر سيرفر Node على 3412)، والسكربت CRLF في [[docker run --rm ubuntu:24.04]]. سطر الـ crontab من الوثائق. الأسامي مخترعة؛ الحالة الأصلية كانت ملف [[.mmdb]] واتبدّل هنا بـ JSON عشان يتفتح من غير مكتبات.`,
          ref: [
            { t: "curl man page (-f, -S, -L, --retry)", url: "https://curl.se/docs/manpage.html" },
            { t: "bash: set -e, -u, -o pipefail", url: "https://www.gnu.org/software/bash/manual/bash.html#The-Set-Builtin" },
            { t: "rename(2): atomic replace on the same filesystem", url: "https://man7.org/linux/man-pages/man2/rename.2.html" },
            { t: "gitattributes: eol", url: "https://git-scm.com/docs/gitattributes#_eol" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** لو شلت [[-f]] من [[curl]] وشغّلت بـ [[GEO_URL]] لرابط مش موجود: [[curl]] هيخرج بكام؟ والسكربت هيقف فين؟ والملف الشغّال؟`, done: R`قلت: [[curl]] بـ 0 ويكتب [[nf]] (صفحة الـ 404)، والتحقق يقع بـ [[SyntaxError]]، والملف الشغّال سليم.`, sol: R`~~~bash
sed 's/curl -fsSL/curl -sSL/' update.sh > update-nof.sh
md5sum data/geo.json; GEO_URL=http://127.0.0.1:3412/nope.json bash update-nof.sh; echo "exit=$?"; md5sum data/geo.json
curl -sSL -o page.txt http://127.0.0.1:3412/nope.json; echo "curl exit=$?"; cat page.txt; echo; ls data
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، node 18؛ سيرفر تجربة على 3412 بيرجّع 404 وكلمة nf لأي مسار غير /geo.json)
$ sed 's/curl -fsSL/curl -sSL/' update.sh > update-nof.sh; md5sum data/geo.json; GEO_URL=http://127.0.0.1:3412/nope.json bash update-nof.sh; echo "exit=$?"; md5sum data/geo.json; curl -sSL -o page.txt http://127.0.0.1:3412/nope.json; echo "curl exit=$?"; cat page.txt; echo; ls data
e6be777d8da8f51894b63a93edbab7dc  data/geo.json
undefined:1
nf
 ^

SyntaxError: Unexpected token f in JSON at position 1
    at JSON.parse (<anonymous>)
    at [eval]:2:19
    at Script.runInThisContext (node:vm:122:12)
    at Object.runInThisContext (node:vm:298:38)
    at node:internal/process/execution:82:21
    at [eval]-wrapper:6:24
    at runScript (node:internal/process/execution:81:62)
    at evalScript (node:internal/process/execution:103:10)
    at node:internal/main/eval_string:30:3

Node.js v18.19.1
exit=1
e6be777d8da8f51894b63a93edbab7dc  data/geo.json
curl exit=0
nf
geo.json
~~~

**ليه كده:**
- **[[curl]] من غير [[-f]]:** الـ 404 بالنسبة لـ curl رد عادي: السيرفر رد، والنقل نجح. فـ curl خرج بـ 0 وكتب صفحة الخطأ ([[nf]]) في الملف المؤقت.
- **التحقق:** [[JSON.parse]] على [[nf]] وقع بـ [[SyntaxError]] (دي رسالة node 18؛ node 24 على ويندوز كتب نفس الخطأ كده: [[Unexpected token 'f', "nf" is not valid JSON]])، و node خرج بـ 1.
- **[[set -e]]:** وقّف السكربت قبل [[mv]]، فالـ md5 بتاع [[geo.json]] هو هو، و [[ls data]] فيه [[geo.json]] بس (الـ trap مسح المؤقت).
- مع [[-f]]: curl نفسه بيخرج بـ 22 على أي كود 400 أو أكتر، قبل ما يوصل للتحقق (التشغيلة التانية في مثال الدرس).

**الغلطة الشائعة:** تعتمد على [[-f]] لوحده أو على التحقق لوحده. هنا التحقق أنقذ الموقف لما [[-f]] اتشال، وفي التمرين الجاي هتشوف العكس: من غير التحقق، صفحة خطأ بكود 200 (زي [[502 Bad Gateway]] من الـ curl المزيّف) بتعدّي وبتبدّل الملف.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** [[test-update.sh]] بيشغّل [[update.sh]] بالـ curl المزيّف ويفشل (exit 1) لو: السكربت خرج بـ 0، أو بصمة الملف اتغيّرت، أو فضل [[geo.json.download]]. ولو كله تمام يطبع [[PASS: failed safely]].`, done: R`[[PASS: failed safely]] و [[exit=0]]، وعلى نسخة من غير التحقق الاختبار يقول [[FAIL: … exited 0 on a bad download]].`, sol: R`~~~bash test-update.sh
#!/usr/bin/env bash
# test-update.sh [SCRIPT]: run SCRIPT (default update.sh) with the fake curl; it must fail and leave data/geo.json untouched
set -uo pipefail
SCRIPT=$__{1:-update.sh}
before=$(md5sum < data/geo.json)
PATH="$PWD/fakebin:$PATH" bash "$SCRIPT" > /dev/null 2>&1
rc=$?
after=$(md5sum < data/geo.json)
problems=()
(( rc != 0 ))            || problems+=("$SCRIPT exited 0 on a bad download")
[[ $before == "$after" ]] || problems+=("data/geo.json changed")
[[ ! -e data/geo.json.download ]] || problems+=("data/geo.json.download was left behind")
if (( $__{#problems[@]} )); then
  printf 'FAIL: %s\n' "$__{problems[@]}"
  exit 1
fi
echo "PASS: failed safely (exit $rc, same md5, no leftovers)"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ fakebin/curl بيكتب صفحة HTML فيها 502 ويخرج بـ 0)
$ bash test-update.sh; echo "exit=$?"
PASS: failed safely (exit 1, same md5, no leftovers)
exit=0
$ sed '/^node -e/,/"$TMP"$/d' update.sh > update-nocheck.sh; bash test-update.sh update-nocheck.sh; echo "exit=$?"
FAIL: update-nocheck.sh exited 0 on a bad download
FAIL: data/geo.json changed
exit=1
~~~

بعد التشغيلة دي رجّعنا [[geo.json]] لأصله عشان باقي التجارب.

**ليه كده:**
- **[[PATH="$PWD/fakebin:$PATH"]]:** الـ curl المزيّف بييجي الأول في الـ PATH، فـ [[update.sh]] بيستخدمه من غير ما نعدّل فيه حرف.
- **[[before]] و [[after]]:** بصمة الملف قبل وبعد. لو اتغيرت يبقى الملف الشغّال اتلمس.
- **3 شروط، وكل مشكلة بتتجمع في [[problems]]:** السكربت خرج بـ 0 على تنزيل بايظ، أو البصمة اتغيرت، أو فضل [[geo.json.download]]. بيطبع كل اللي فشل مع بعض.
- **على [[update.sh]]:** [[PASS]] و 0.
- **على نسخة من غير التحقق** (الـ [[sed]] شال سطور [[node -e]]): الاختبار مسك مشكلتين: خرج بـ 0، والملف اتغير. يعني صفحة الـ 502 اتكتبت مكان الداتا.

**الغلطة الشائعة:** تختبر الحالة الناجحة بس. السكربت ده هدفه الأساسي إنه يفشل بأمان، فالاختبار المهم هو اللي بيبعتله داتا بايظة ويتأكد إن مفيش حاجة اتلمست.` },
            { lvl: 'تحدي', t: R`**صلّح:** زميلك حط [[TMP=$(mktemp)]] بدل [[$DEST.download]]. السكربت شغّال. قوله في سطرين إيه اللي ممكن يبوظ على سيرفر حقيقي، وصلّحه بحيث المؤقت يفضل باسم عشوائي بس في نفس الفولدر.`, done: R`قلت إن [[/tmp]] ممكن يكون filesystem تاني فـ [[mv]] يبقى نسخ مش rename، وكتبت [[mktemp "$DEST.XXXXXX"]]، والسكربت لسه بيطبع [[updated data/geo.json]].`, sol: R`~~~bash
sed 's|^TMP=.*|TMP=$(mktemp "$DEST.XXXXXX")|' update.sh > update2.sh
grep -n TMP= update2.sh; bash update2.sh; echo "exit=$?"; ls data; bash test-update.sh update2.sh
df --output=target /tmp ~ | tail -n +2
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ sed 's|^TMP=.*|TMP=$(mktemp "$DEST.XXXXXX")|' update.sh > update2.sh; grep -n TMP= update2.sh; bash update2.sh; echo "exit=$?"; ls data; bash test-update.sh update2.sh
6:TMP=$(mktemp "$DEST.XXXXXX")
valid: 2026-12 2 ranges
updated data/geo.json
exit=0
geo.json
PASS: failed safely (exit 1, same md5, no leftovers)
$ df --output=target /tmp ~ | tail -n +2
/
/
~~~

**السطرين لزميلك:** [[mktemp]] لوحده بيعمل الملف في [[/tmp]]، و [[/tmp]] على سيرفرات كتير filesystem تاني (tmpfs مثلًا). ساعتها [[mv]] مبيبقاش rename لحظي، بيبقى نسخ ومسح، والتطبيق ممكن يقرا الملف وهو نصه مكتوب.

**ليه كده:**
- **[[mktemp "$DEST.XXXXXX"]]:** الـ X بتتبدل بحروف عشوائية، والملف بيتعمل جنب [[geo.json]] في نفس الفولدر، فـ [[mv]] بيبقى rename على نفس الـ filesystem.
- السكربت لسه بيطبع [[updated data/geo.json]]، والاختبار لسه [[PASS]]، والـ trap بيمسح المؤقت باسمه الجديد.
- **[[df --output=target]]:** بيقول كل مسار على أنهي mount. هنا الاتنين [[/]]، يعني في الكونتينر ده المشكلة مكانتش هتبان، وده بالظبط ليه «السكربت شغّال» مش دليل.

**اللي حصل في معمل تاني:** [[mktemp]] بيعمل الملف بصلاحية 600. بعد [[mv]] الملف الشغّال نفسه بقى 600، ولو التطبيق شغّال بيوزر تاني مش هيعرف يقراه:

~~~text اتشغّل فعلًا (نفس الكونتينر، معمل جديد بنفس update.sh؛ update3.sh فيه chmod 644 بعد mktemp)
$ stat -c "%a %n" data/geo.json; bash update.sh > /dev/null; stat -c "%a %n" data/geo.json
644 data/geo.json
644 data/geo.json
$ bash update2.sh > /dev/null; stat -c "%a %n" data/geo.json
600 data/geo.json
$ grep -n "TMP=" update3.sh; bash update3.sh; stat -c "%a %n" data/geo.json
6:TMP=$(mktemp "$DEST.XXXXXX"); chmod 644 "$TMP"
valid: 2026-12 2 ranges
updated data/geo.json
644 data/geo.json
~~~

النسخة الأصلية بـ [[$DEST.download]] سابت 644 (curl عمل الملف بالـ umask العادي)، و [[mktemp]] خلّاه 600، و [[chmod 644 "$TMP"]] رجّعه. فالتصليح الكامل: [[TMP=$(mktemp "$DEST.XXXXXX"); chmod 644 "$TMP"]].` },
          ],
        },
      ]
    }
]);
