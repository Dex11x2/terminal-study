// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "العمليات والخدمات",
      l: 2,
      n: "إيه اللي شغال، وازاي توقفه",
      projects: [
        { lvl: 'صغير', t: R`مين بياكل الجهاز؟`, what: R`سكربت [[hogs.sh]] بيطبع ٣ أقسام بعناوين: [[uptime]] (الـ load)، وأكبر ٥ عمليات CPU، وأكبر ٥ رام، بـ [[ps -eo pid,user,%cpu,%mem,cmd --sort=...]]. من درسي «ps» و «top / htop».`, done: R`[[./hogs.sh]] بيطبع ٣ عناوين وتحت كل جدول ٥ سطور مترتبين. ولو شغّلت [[sh -c 'while :; do :; done' &]] قبله، أول سطر في قسم الـ CPU هو [[sh]]. و [[bash -n hogs.sh]] مبيطلّعش أخطاء.`, sol: R`**هتشوف إيه:** ٣ عناوين، وتحت الـ CPU أول سطر هو اللوب اللي شغّلته.

~~~bash hogs.sh
#!/usr/bin/env bash
# hogs.sh: مين بياكل الجهاز
echo "== الحمل"
uptime
echo "== أكبر ٥ CPU"
ps -eo pid,user,%cpu,%mem,cmd --sort=-%cpu | head -6
echo "== أكبر ٥ رام"
ps -eo pid,user,%cpu,%mem,cmd --sort=-%mem | head -6
~~~

~~~text الناتج (مع sh -c 'while :; do :; done' & شغال قبله)
$ bash -n hogs.sh; echo $?
0
$ ./hogs.sh
== الحمل
 10:31:56 up  1:06,  0 user,  load average: 0.20, 0.12, 0.04
== أكبر ٥ CPU
    PID USER     %CPU %MEM CMD
    553 ali      99.0  0.0 sh -c while :; do :; done
    541 ali       0.4  0.0 bash -c mkdir -p ~/lab; ...
      1 root      0.2  0.0 /sbin/init
    538 ali       0.2  0.1 /usr/bin/python3 -m http.server 8080
     23 root      0.0  0.0 /usr/lib/systemd/systemd-journald
== أكبر ٥ رام
    PID USER     %CPU %MEM CMD
    538 ali       0.2  0.1 /usr/bin/python3 -m http.server 8080
     23 root      0.0  0.0 /usr/lib/systemd/systemd-journald
      1 root      0.2  0.0 /sbin/init
     76 root      0.0  0.0 /usr/lib/systemd/systemd-logind
     74 message+  0.0  0.0 @dbus-daemon --system ...
~~~

**كل حتة:** [[bash -n]] بيقرا السكربت ويتأكد من الصيغة من غير ما يشغّله. [[--sort=-%cpu]] و [[--sort=-%mem]] نفس الأعمدة بترتيبين. و [[head -6]] = سطر العناوين + ٥. (السطر التاني في الـ CPU هو الشيل اللي مشغّل التجربة، اتقصّر هنا.)

**الغلطة الشائعة:** [[%CPU]] في [[ps]] متوسط من ساعة ما العملية بدأت مش اللحظة دي، فبرنامج كان تقيل الصبح ممكن يفضل فوق. لقطة اللحظة من [[top -b -n 1]].` },
        { lvl: 'صغير', t: R`اقفل بالأدب`, what: R`فانكشن [[softkill NAME]] في [[~/.bashrc]]: تعرض المطابقين بـ [[pgrep -a]]، وتسألك بـ [[read -p]] «أقفلهم؟»، وتبعت TERM، وبعد ٥ ثواني اللي لسه عايش تبعتله KILL. من درس «kill».`, done: R`مع اتنين [[sleep 600 &]] شغالين، [[softkill sleep]] بيعرضهم، ولما توافق [[pgrep sleep]] بيرجع فاضي و [[echo $?]] = 1. ولو رديت بلأ مفيش حاجة بتتقفل. واسم مش موجود بيطبع «مفيش حاجة شغالة بالاسم ده».`, sol: R`**هتشوف إيه:** بيعرض الأرقام ويسأل؛ بلأ مفيش حاجة بتتقفل، وبأيوه بيقفلهم، واسم مش موجود بيقول كده.

~~~bash softkill (في ~/.bashrc)
# softkill NAME: يعرض، يسأل، TERM، وبعد ٥ ثواني KILL للي لسه عايش
softkill() {
  local name="$__{1:?usage: softkill NAME}" ans
  if ! pgrep -a -x "$name"; then
    echo "مفيش حاجة شغالة بالاسم ده"
    return 1
  fi
  read -r -p "أقفلهم؟ [y/N] " ans
  [ "$ans" = "y" ] || { echo "ولا حاجة اتقفلت"; return 0; }
  pkill -TERM -x "$name"
  for _ in 1 2 3 4 5; do
    pgrep -x "$name" > /dev/null || { echo "اتقفلوا بـ TERM"; return 0; }
    sleep 1
  done
  pkill -KILL -x "$name"
  echo "اللي فضل اتقفل بـ KILL"
}
~~~

~~~text الناتج (الرد اتبعت بـ echo عشان التجربة تتكرر)
$ sleep 600 & sleep 600 &
$ echo n | softkill sleep
563 sleep 600
564 sleep 600
ولا حاجة اتقفلت
$ pgrep -c sleep
2
$ echo y | softkill sleep
563 sleep 600
564 sleep 600
اتقفلوا بـ TERM
$ pgrep sleep; echo $?
1
$ softkill nosuchprog; echo $?
مفيش حاجة شغالة بالاسم ده
1
$ sh -c 'trap "" TERM; exec sleep 600' &
$ echo y | softkill sleep
581 sleep 600
اللي فضل اتقفل بـ KILL
~~~

**كل حتة:** [[local]] عشان [[name]] و [[ans]] ميبوّظوش متغيرات الشيل بتاعك. [[pgrep -a -x]] بيعرض وبيرجّع 1 لو مفيش، فالشرط بيقفل بدري. [[read -r -p]] بيسأل في نفس السطر (والـ prompt مبيظهرش لما الـ stdin مش ترمنال، زي التجربة). الافتراضي «لأ»: أي رد غير [[y]] مبيقفلش حاجة. و [[return]] مش [[exit]]: [[exit]] جوه function في [[.bashrc]] بيقفل الترمنال نفسه.

**الغلطة الشائعة:** [[pkill sleep]] من غير [[-x]]: بيقفل [[sleeper]] و [[sleep-daemon]] وأي اسم فيه sleep.` },
        { lvl: 'متوسط', t: R`مدير خدمة بملف PID`, what: R`[[svc.sh start|stop|status|restart]] لأي أمر طويل (مثلًا [[python3 -m http.server 8000]]): [[start]] بـ [[nohup]] ولوج في [[app.log]] ورقم في [[app.pid]]، و [[status]] بـ [[kill -0]]، و [[stop]] بـ TERM وبعدين KILL لو مردّش في ٥ ثواني. من دروس «nohup» و «kill» و «& و jobs و fg».`, done: R`[[status]] بيطبع «شغال» والرقم ويخرج 0، أو «واقف» ويخرج 3 (زي [[systemctl status]]). [[restart]] بيغيّر الرقم اللي في [[app.pid]]. [[start]] مرتين مبيعملش نسختين ([[pgrep -fc http.server]] = 1). و [[app.log]] فيه طلبات [[curl]] اللي عملتها.`, sol: R`**هتشوف إيه:** [[status]] بيقول واقف بكود 3 أو شغال بكود 0، و [[start]] مرتين مبيعملش نسختين، و [[restart]] بيغيّر الرقم، والطلبات في [[app.log]].

~~~bash svc.sh
#!/usr/bin/env bash
# svc.sh start|stop|status|restart: مدير خدمة صغير بملف PID
cmd=(python3 -m http.server 8000)
pidfile=app.pid
log=app.log

running() { [ -f "$pidfile" ] && kill -0 "$(cat "$pidfile")" 2>/dev/null; }

start() {
  if running; then echo "شغال بالفعل: $(cat "$pidfile")"; return 0; fi
  nohup "$__{cmd[@]}" >> "$log" 2>&1 &
  echo $! > "$pidfile"
  echo "اشتغل: $!"
}

stop() {
  running || { echo "واقف"; rm -f "$pidfile"; return 0; }
  local pid; pid=$(cat "$pidfile")
  kill -TERM "$pid"
  for _ in 1 2 3 4 5; do
    kill -0 "$pid" 2>/dev/null || { rm -f "$pidfile"; echo "وقف"; return 0; }
    sleep 1
  done
  kill -KILL "$pid"; rm -f "$pidfile"; echo "وقف بـ KILL"
}

case "$__{1:-}" in
  start) start ;;
  stop) stop ;;
  restart) stop; start ;;
  status)
    if running; then echo "شغال: $(cat "$pidfile")"; exit 0
    else echo "واقف"; exit 3; fi ;;
  *) echo "usage: svc.sh start|stop|status|restart" >&2; exit 2 ;;
esac
~~~

~~~text الناتج
$ bash svc.sh status; echo $?
واقف
3
$ bash svc.sh start
اشتغل: 605
$ bash svc.sh start
شغال بالفعل: 605
$ pgrep -fc "http.server 8000"
1
$ bash svc.sh status; echo $?
شغال: 605
0
$ curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8000/
200
$ bash svc.sh restart
وقف
اشتغل: 628
$ cat app.pid
628
$ curl -s -o /dev/null http://127.0.0.1:8000/index.html; grep -c "GET" app.log
2
$ tail -n 2 app.log
127.0.0.1 - - [23/Dec/2026 10:32:02] "GET / HTTP/1.1" 200 -
127.0.0.1 - - [23/Dec/2026 10:32:03] "GET /index.html HTTP/1.1" 200 -
$ bash svc.sh stop
وقف
$ bash svc.sh status; echo $?
واقف
3
$ bash svc.sh; echo $?
usage: svc.sh start|stop|status|restart
2
~~~

و [[shellcheck svc.sh]] مطلّعش ملاحظات.

**كل حتة بتعمل إيه:**
- [[cmd=(...)]]: الأمر array، و [["$__{cmd[@]}"]] بيحطه كل كلمة argument لوحدها من غير مشاكل المسافات.
- [[running()]]: شرط واحد بيتستخدم في كل حتة: الملف موجود والرقم عايش.
- [[>> "$log"]]: [[>>]] عشان [[restart]] ميمسحش اللوج القديم.
- [[exit 3]] في status: نفس الكود اللي [[systemctl status]] بيرجّعه لخدمة واقفة، فأي أداة مراقبة متعودة عليه تفهمه.

**اتلقى في التجربة:** [[pgrep -fc http.server]] طلّع 3 مش 1: خدمة [[lab-http]] من درس systemctl وخدمة [[app]] من المشروع الكبير كانوا شغالين بـ [[python3 -m http.server]] على بورتات تانية في نفس الجهاز. عشان كده العدّ بالبورت [[pgrep -fc "http.server 8000"]].

**الغلطة الشائعة:** [[stop]] بيمسح [[app.pid]] قبل ما يتأكد إن العملية ماتت: لو مماتتش، [[start]] هيشغّل نسخة تانية والبورت مشغول.` },
        { lvl: 'متوسط', t: R`watchdog بسيط`, what: R`لوب كل ٥ ثواني بيسأل بـ [[kill -0]] على الرقم اللي في [[app.pid]] هل البرنامج عايش، ولو مات يشغّله تاني بـ [[nohup]] ويكتب سطر في [[watchdog.log]] فيه الوقت والرقم الجديد. والـ watchdog نفسه يتشغّل بـ [[nohup]]. من دروس «nohup» و «kill» و «ps».`, done: R`بعد [[kill -9 $(cat app.pid)]]، في خلال ٥ ثواني [[cat app.pid]] فيه رقم جديد و [[curl]] بيرد تاني، و [[tail -1 watchdog.log]] فيه الوقت والرقم. ولو قفلت الترمنال الـ watchdog لسه شغال ([[pgrep -af watchdog]]).`, sol: R`**هتشوف إيه:** بعد [[kill -9]] للسيرفر، في خلال ٥ ثواني رقم جديد في [[app.pid]] وسطر في [[watchdog.log]] والسيرفر بيرد.

~~~bash watchdog.sh
#!/usr/bin/env bash
# watchdog.sh: كل ٥ ثواني، لو البرنامج اللي رقمه في app.pid مات يشغّله تاني
cd "$(dirname "$0")" || exit 1
while :; do
  if ! kill -0 "$(cat app.pid 2>/dev/null)" 2>/dev/null; then
    nohup python3 -m http.server 8000 >> app.log 2>&1 &
    echo $! > app.pid
    echo "$(date '+%F %T') restarted pid=$!" >> watchdog.log
  fi
  sleep 5
done
~~~

~~~text الناتج
$ nohup bash watchdog.sh > /dev/null 2>&1 &
$ exit
$ cat app.pid; cat watchdog.log           # من شيل جديد
657
2026-12-23 10:32:06 restarted pid=657
$ curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8000/
200
$ kill -9 $(cat app.pid)
$ sleep 6; cat app.pid
672
$ tail -1 watchdog.log
2026-12-23 10:32:11 restarted pid=672
$ curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8000/
200
$ pgrep -af watchdog
653 bash watchdog.sh
~~~

**كل حتة:** [[cd "$(dirname "$0")"]] عشان الملفات تتعمل جنب السكربت مهما كان مكانك، و [[|| exit 1]] لأن [[shellcheck]] نبّه (SC2164) إن [[cd]] لو فشل السكربت هيكمّل في مكان غلط. [[cat app.pid 2>/dev/null]] لأن أول مرة الملف مش موجود. أول لفة شغّلت السيرفر لوحدها (مفيش pid)، وبعد [[kill -9]] اللفة اللي بعدها لقت الرقم ميت.

**الغلطة الشائعة:** لو السيرفر بيقع على طول عند التشغيل (مثلًا البورت مشغول)، الـ watchdog هيعيد تشغيله كل ٥ ثواني للأبد واللوج يتملي. systemd عنده حد للمحاولات ([[StartLimitBurst]]) لنفس السبب.` },
        { lvl: 'كبير', t: R`خدمة systemd حقيقية لتطبيقك`, what: R`[[install-service.sh]] بـ [[set -euo pipefail]]: بيكتب unit file لتطبيق (Node أو [[python3 -m http.server]]) فيه [[User=]] و [[WorkingDirectory=]] و [[Environment=]] و [[Restart=on-failure]] في ملف مؤقت، ويقارنه بالموجود بـ [[cmp -s]]، ومبيعملش [[daemon-reload]] ولا restart إلا لو اتغيّر. بعدين [[enable --now]]، وفحص صحة بـ [[curl]] كذا مرة، وكل خطوة بوقتها في لوج. من دروس «systemctl» و «kill» و «ps» و «nohup».`, done: R`أول تشغيل: [[systemctl is-enabled app]] = enabled، و [[is-active]] = active، و [[curl]] بيرد 200. تاني تشغيل من غير تغيير بيطبع «مفيش تغيير» والـ MainPID ثابت (مفيش restart). [[kill -9]] للـ MainPID والخدمة بترجع لوحدها. ولو كسرت التطبيق (بورت غلط) الـ health check بيفشل، والسكربت بيطبع آخر ٢٠ سطر من [[journalctl]] ويخرج بغير صفر.`, ext: R`زوّد [[uninstall]] بيقفل ويمسح الـ unit ويعمل [[daemon-reload]]، أو حوّله لـ user service في [[~/.config/systemd/user]] من غير sudo، أو خليه يقبل أكتر من تطبيق باسم كل واحد.`, sol: R`**هتشوف إيه:** أول تشغيل بيكتب الـ unit ويشغّله والـ health بيعدّي. التاني «مفيش تغيير» ونفس الـ MainPID. [[kill -9]] والخدمة بترجع. وبورت غلط: الخدمة «active» بس الـ health بيفشل والسكربت يطبع اللوج ويخرج بـ 1.

~~~bash install-service.sh
#!/usr/bin/env bash
# install-service.sh [PORT]: يركّب خدمة app لسيرفر static، ومبيعملش restart إلا لو الـ unit اتغيّر
set -euo pipefail
port="$__{1:-8090}"
name=app
unit="/etc/systemd/system/$name.service"
dir=/srv/app
log=/var/log/install-service.log

say() { echo "$(date '+%F %T') $*" | tee -a "$log"; }

[ "$(id -u)" -eq 0 ] || { echo "شغّله بـ sudo" >&2; exit 1; }

tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
cat > "$tmp" <<EOF
[Unit]
Description=Static app on port $port
After=network.target

[Service]
User=www-data
WorkingDirectory=$dir
Environment=PORT=$port
ExecStart=/usr/bin/python3 -m http.server \$__{PORT}
Restart=on-failure
RestartSec=2

[Install]
WantedBy=multi-user.target
EOF

if [ -f "$unit" ] && cmp -s "$tmp" "$unit"; then
  say "مفيش تغيير"
else
  install -m 644 "$tmp" "$unit"
  systemctl daemon-reload
  say "الـ unit اتكتب"
  if systemctl is-active --quiet "$name"; then
    systemctl restart "$name"
    say "restart"
  fi
fi

systemctl enable --now "$name" 2>/dev/null
say "enabled=$(systemctl is-enabled "$name") active=$(systemctl is-active "$name") pid=$(systemctl show -p MainPID --value "$name")"

for i in 1 2 3 4 5; do
  if curl -fs -o /dev/null "http://127.0.0.1:$port/"; then
    say "health ok (محاولة $i)"
    exit 0
  fi
  sleep 1
done
say "health فشل"
journalctl -u "$name" -n 20 --no-pager
exit 1
~~~

~~~text الناتج (container بـ systemd، و /srv/app فيه index.html)
$ bash install-service.sh; echo $?
شغّله بـ sudo
1
$ sudo bash install-service.sh; echo $?
2026-12-23 10:32:49 الـ unit اتكتب
2026-12-23 10:32:49 enabled=enabled active=active pid=1063
2026-12-23 10:32:50 health ok (محاولة 2)
0
$ curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8090/
200
$ sudo bash install-service.sh; echo $?
2026-12-23 10:32:50 مفيش تغيير
2026-12-23 10:32:50 enabled=enabled active=active pid=1063
2026-12-23 10:32:50 health ok (محاولة 1)
0
$ sudo kill -9 1063; sleep 3
$ systemctl show -p MainPID --value app; systemctl is-active app
1133
active
$ sudo bash install-service.sh 99999; echo $?
2026-12-23 10:32:54 الـ unit اتكتب
2026-12-23 10:32:54 restart
2026-12-23 10:32:54 enabled=enabled active=active pid=1169
2026-12-23 10:32:59 health فشل
...
Dec 23 10:32:54 lab systemd[1]: Stopped app.service - Static app on port 99999.
Dec 23 10:32:54 lab systemd[1]: Started app.service - Static app on port 99999.
1
$ sudo ss -ltnp | grep python3
LISTEN 0      5            0.0.0.0:34463      0.0.0.0:*    users:(("python3",pid=1337,fd=3))
$ sudo bash install-service.sh; echo $?
2026-12-23 10:32:59 الـ unit اتكتب
2026-12-23 10:32:59 restart
2026-12-23 10:32:59 enabled=enabled active=active pid=1244
2026-12-23 10:32:59 health ok (محاولة 1)
0
~~~

و [[shellcheck install-service.sh]] مطلّعش ملاحظات.

**كل حتة بتعمل إيه:**
- [[mktemp]] + [[trap ... EXIT]]: الملف المؤقت بيتمسح مهما السكربت خرج إزاي.
- [[\$__{PORT}]] جوه الـ heredoc: الـ [[\]] بتخلي الشيل يسيبها زي ما هي، فـ systemd هو اللي يفكها من [[Environment=PORT=]].
- [[cmp -s]]: صامت، 0 لو الملفين متطابقين. لو متطابقين مفيش [[daemon-reload]] ولا restart، والـ MainPID فضل 1063.
- [[install -m 644]]: ينسخ بالصلاحيات في خطوة.
- [[enable --now]] كل مرة: آمن لو already enabled.
- الـ health: لحد ٥ محاولات بثانية بينهم، لأن السيرفر بياخد لحظة يفتح البورت (أول تشغيل عدّى في المحاولة التانية).

**فخ اتلقى في التجربة (اتجرّب):** البورت 99999 مش موجود (أكبر بورت 65535)، بس الخدمة طلعت [[active]] ومفيش error في اللوج: python فتح البورت [[34463]] (99999 − 65536) من غير ما يشتكي، زي ما [[ss -ltnp]] بيوري. فـ systemd شايفها شغالة والـ health check على 99999 فشل. «active» مش معناها «شغالة صح»: الـ health check الحقيقي هو اللي كشفها.

**الغلطة الشائعة:** [[systemctl restart]] في كل تشغيل «احتياطي»: كل deploy بيقطع الطلبات اللي شغالة حتى لو مفيش تغيير.` },
        { lvl: 'فكرة', t: R`لوحة عملياتك`, what: R`أداة ترمنال صغيرة للحاجات اللي انت شغّلتها بس: تقرا ملفات PID من [[~/.run]]، وتعرض كل برنامج شغال ولا لأ وبياكل قد إيه CPU ورام، وتقفل أو تعيد تشغيل أي واحد برقمه في اللستة.`, done: R`من شاشة واحدة تعرف كل حاجة شغّلتها في الخلفية وحالتها، وتقفل واحدة من غير ما تدوّر على PID بإيدك.`, ext: R`خليها تقرا [[systemctl --user]] كمان، أو تبعت إشعار لما حاجة تقع، أو تحفظ الاستهلاك كل دقيقة في CSV وتطبع أعلى قيمة في اليوم.`, sol: R`**نسخة نموذجية:**

~~~bash ps-board.sh
#!/usr/bin/env bash
# ps-board.sh [stop N | restart N]: لوحة للحاجات اللي في ~/.run/*.pid
dir="$HOME/.run"
mapfile -t files < <(ls "$dir"/*.pid 2>/dev/null)
i=0
for f in "$__{files[@]}"; do
  i=$((i + 1))
  pid=$(cat "$f"); name=$(basename "$f" .pid)
  if kill -0 "$pid" 2>/dev/null; then
    printf '%2d) %-10s شغال  %s\n' "$i" "$name" "$(ps -o pid=,%cpu=,%mem= -p "$pid")"
  else
    printf '%2d) %-10s واقف\n' "$i" "$name"
  fi
done
if [ "$__{1:-}" = stop ] && [ -n "$__{2:-}" ]; then
  f="$__{files[$2-1]}"; kill "$(cat "$f")" && echo "اتقفل: $(basename "$f" .pid)"
fi
~~~

~~~text الناتج (اتنين sleep في الخلفية، رقم كل واحد في ~/.run)
$ bash ps-board.sh
 1) api        شغال     1515  0.0  0.0
 2) worker     شغال     1516  0.0  0.0
$ bash ps-board.sh stop 2
 1) api        شغال     1515  0.0  0.0
 2) worker     شغال     1516  0.0  0.0
اتقفل: worker
$ bash ps-board.sh
 1) api        شغال     1515  0.0  0.0
 2) worker     واقف
~~~

**ليه كده:** كل برنامج بتشغّله بتحط رقمه في [[~/.run/NAME.pid]] (زي [[svc.sh]])، واللوحة بتلف عليهم: [[kill -0]] للحالة و [[ps -o ...=]] للاستهلاك من غير عناوين، و [[mapfile]] بيحط الملفات في array عشان الرقم في اللستة يشاور على نفس الملف.

**الغلطة الشائعة:** تعتمد على ترتيب [[ls]] بين التشغيلتين وفي النص ملف اتضاف: الرقم 2 ممكن يبقى برنامج تاني. اعرض اللستة الأول دايمًا.` },
      ],
      items: [
        {
          cmd: "ps",
          title: "العمليات الشغالة",
          desc: R`[[ps]] (من process status) بيعرض البرامج الشغالة على الجهاز. كل برنامج شغال اسمه process، وليه رقم فريد اسمه PID، وده الرقم اللي هتحتاجه عشان توقفه بـ [[kill]].

[[aux]] تلات اختيارات متجمّعة (من غير شرطة، طريقة قديمة): [[a]] عمليات كل اليوزرز، و [[u]] بالتفاصيل (مين مشغّلها، و %CPU و %MEM)، و [[x]] حتى اللي مش مربوطة بترمنال زي الخدمات. والـ PID هو العمود التاني.

وعشان الناتج مئات السطور، دايمًا بتعمله pipe لـ [[grep]]. هتلاقي سطر زيادة هو [[grep node]] نفسه، فمتتلخبطش؛ [[pgrep -af node]] بيدوّر من غير ما يظهر نفسه.`,
          example: R`ps aux
ps aux | grep node`,
          try: R`شغّل [[node -e "setInterval(()=>{},1000)"]] في ترمنال، ومن ترمنال تاني لاقي الـ PID بتاعه.`,
          ref: [
            { t: R`ps(1)`, url: "https://man7.org/linux/man-pages/man1/ps.1.html" },
            { t: R`pgrep(1)`, url: "https://man7.org/linux/man-pages/man1/pgrep.1.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** شغّل [[sleep 600 &]] واطبع رقمه بـ [[echo $!]]، وبعدين دوّر عليه مرة بـ [[ps aux | grep sleep]] ومرة بـ [[pgrep -a sleep]].`, done: R`[[ps aux | grep sleep]] بيطلّع سطرين: الـ sleep، وسطر [[grep sleep]] نفسه. و [[pgrep -a sleep]] بيطلّع سطر واحد بس: نفس الرقم اللي طبعه [[echo $!]] وجنبه [[sleep 600]].`, sol: R`~~~bash
sleep 600 &
echo $!
ps aux | grep sleep
pgrep -a sleep
~~~

~~~text الناتج
114
ali          114  0.0  0.0   2704  1612 ?        S    10:29   0:00 sleep 600
ali          118  0.0  0.0   3536  1820 ?        S    10:29   0:00 grep sleep
pgrep -a sleep
114 sleep 600
~~~

**ليه كده:** [[$!]] = رقم آخر حاجة اشتغلت في الخلفية. [[ps aux]] بيطبع كل العمليات، و [[grep sleep]] نفسه عملية شغالة في نفس اللحظة وسطر أوامره فيه كلمة sleep، فبيلاقي نفسه. [[pgrep]] بيدوّر في أسامي العمليات ومبيحسبش نفسه، و [[-a]] بيطبع سطر الأوامر جنب الرقم.

**الغلطة الشائعة:** سكربت بيعمل [[ps aux | grep myapp | wc -l]] عشان يعرف التطبيق شغال: الرقم دايمًا 1 على الأقل (سطر grep)، فبيقول «شغال» والتطبيق واقف. استخدم [[pgrep]].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** السيرفر تقيل وعايز تعرف مين بياكل الرام. اطبع أكبر ٥ عمليات بالأعمدة اللي انت عايزها بس: [[ps -eo pid,user,%mem,rss,cmd --sort=-%mem | head -6]].`, done: R`أول سطر عناوين ([[PID]] و [[USER]] و [[%MEM]] و [[RSS]] و [[CMD]])، وتحته ٥ سطور عمود [[%MEM]] فيهم نازل من الأكبر للأصغر، وتقدر تقول اسم البرنامج اللي في أول سطر.`, sol: R`~~~bash
ps -eo pid,user,%mem,rss,cmd --sort=-%mem | head -6
~~~

~~~text الناتج (container فيه systemd)
    PID USER     %MEM   RSS CMD
     23 root      0.0 12300 /usr/lib/systemd/systemd-journald
      1 root      0.0 12256 /sbin/init
     76 root      0.0  7892 /usr/lib/systemd/systemd-logind
     74 message+  0.0  4520 @dbus-daemon --system --address=systemd: --nofork --nopidfile --systemd-activation --syslog-only
    123 ali       0.0  4168 ps -eo pid,user,%mem,rss,cmd --sort=-%mem
~~~

**ليه كده:** [[-e]] كل العمليات، و [[-o]] الأعمدة اللي انت عايزها بالترتيب. [[RSS]] الرام المستخدمة فعلًا بالـ KB (journald حوالي 12 ميجا)، و [[%MEM]] نسبتها من الرام كلها (0.0 هنا لأن الجهاز 15 جيجا والعمليات صغيرة). [[--sort=-%mem]] الشرطة = من الأكبر. و [[head -6]] = العناوين + ٥.

**الغلطة الشائعة:** ترتب بـ [[VSZ]] (الذاكرة «المحجوزة»): برامج زي Node و Java بتحجز أرقام ضخمة مش مستخدمة. اللي بيهم هو [[RSS]].` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[man ps]] (قسم STANDARD FORMAT SPECIFIERS) لاقي العمود اللي بيطبع رقم الأب، والعمود اللي بيطبع العملية شغالة بقالها كام ثانية. جرّبهم: [[sleep 600 & ps -o pid,ppid,etimes,stat,cmd -p $!]] و [[echo $$]].`, done: R`[[ppid]] و [[etimes]]. الـ PPID في الناتج هو نفس رقم [[echo $$]] (الشيل بتاعك هو الأب)، و [[ELAPSED]] بيبدأ من 0 ويزيد، و [[STAT]] [[S]] (نايم). في Git Bash [[ps]] نسخة تانية خالص ومفيهاش [[-o]] ولا [[pgrep]].`, sol: R`~~~bash
sleep 600 &
ps -o pid,ppid,etimes,stat,cmd -p $!
echo $$
sleep 2
ps -o pid,ppid,etimes,stat,cmd -p $!
~~~

~~~text الناتج
    PID    PPID ELAPSED STAT CMD
    126     106       0 S    sleep 600
106
    PID    PPID ELAPSED STAT CMD
    126     106       2 S    sleep 600
~~~

**ليه كده:** [[ppid]] رقم الأب، وهو 106 = [[$$]] (رقم الشيل اللي انت فيه). [[etimes]] ثواني من ساعة ما اشتغلت (زادت لـ 2 بعد [[sleep 2]]). [[S]] = نايم مستني حاجة (هنا الوقت). [[-p]] عملية واحدة برقمها.

**في Git Bash (اتجرّب):** [[ps -o pid]] قال [[ps: unknown option -- o]] (ده [[ps (cygwin) 3.6.12]] مش procps)، و [[pgrep]] مش موجود. على ويندوز استخدم [[tasklist]] أو [[Get-Process]] في PowerShell.

**الغلطة الشائعة:** تخلط [[etime]] (شكل [[MM:SS]]) بـ [[etimes]] (ثواني). في السكربتات [[etimes]] لأنه رقم تقدر تقارنه.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** سكربت [[is-running.sh NAME]] بيطبع الـ PIDs بتاعة البرنامج ده ويخرج بـ 0 لو شغال و 1 لو لأ. اكتبه الأول بـ [[pgrep -f "$1"]] وجرّبه وفيه [[sleep 600 &]] شغال، وبعدين صلّح المشكلة اللي هتشوفها.`, done: R`النسخة الأولى بتطبع **رقمين**: الـ sleep، و PID السكربت نفسه (لأن سطر أوامره [[bash is-running.sh sleep]] فيه كلمة sleep). النسخة المصلّحة ([[pgrep -x "$1"]] على اسم البرنامج بالظبط) بتطبع رقم واحد و [[echo $?]] بعدها 0، ومن غير sleep شغال مبتطبعش حاجة و [[echo $?]] = 1.`, sol: R`~~~bash
printf 'pgrep -f "$1"\n' > is-running.sh
sleep 600 &
bash is-running.sh sleep; echo $?
printf 'pgrep -x "$1"\n' > is-running.sh
bash is-running.sh sleep; echo $?
kill %1
bash is-running.sh sleep; echo $?
~~~

~~~text الناتج
134
136
0
134
0
1
~~~

**ليه حصل كده:** [[-f]] بيدوّر في سطر الأوامر **كله**، وسطر أوامر السكربت نفسه [[bash is-running.sh sleep]] فيه كلمة sleep، فطلع رقمه (136) جنب الـ sleep الحقيقي (134). [[-x]] بيطابق **اسم البرنامج** بالظبط ([[sleep]])، واسم السكربت [[bash]]، فبقى رقم واحد. ولما الـ sleep مات، [[pgrep]] ملقاش ورجّع 1.

**الغلطة الشائعة:** [[pgrep -f]] في سكربت مراقبة اسمه فيه اسم البرنامج (زي [[check-nginx.sh nginx]]): دايمًا «شغال» حتى لو nginx واقع.` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** [[P=$(bash -c 'sleep 300 > /dev/null 2>&1 & echo $!')]]: الشيل اللي شغّل sleep خلص على طول. توقّع مين أبوه دلوقتي، وبعدين [[ps -o ppid= -p $P]]، و [[kill $P]] في الآخر.`, done: R`في Docker طبع [[1]]: لما الأب بيموت، العملية بتتبنّى. على جهاز فيه systemd ممكن يطلع رقم تاني (عملية [[systemd --user]] اللي بتشتغل subreaper)، فاتأكد بـ [[ps -p الرقم -o cmd]]. وده اللي بيحصل للحاجات اللي بتشغّلها بـ nohup وتقفل الترمنال.`, sol: R`~~~bash
P=$(bash -c 'sleep 300 > /dev/null 2>&1 & echo $!')
ps -o ppid= -p $P
ps -p $(ps -o ppid= -p $P) -o pid,cmd
kill $P
~~~

~~~text الناتج (container فيه systemd)
      1
    PID CMD
      1 /sbin/init
~~~

**ليه كده:** [[bash -c]] شغّل sleep في الخلفية وطبع رقمه وخرج. العملية مينفعش تفضل من غير أب، فالكرنل بيدّيها لعملية رقم 1 (هنا systemd، اللي بيظهر كـ [[/sbin/init]]). ده اسمه «تبنّي». و [[ppid=]] بالـ [[=]] بيشيل العنوان فبيطلع الرقم لوحده. والتحويل لـ [[/dev/null]] مهم: من غيره [[$( )]] كان هيفضل مستني الـ sleep يقفل الـ stdout.

**الغلطة الشائعة:** تفتكر إن قفل الشيل بيقفل كل اللي شغّله. اللي اتبنّى بيكمّل، وده ممكن يبقى مفيد (nohup) أو مشكلة (عمليات منسية بتاكل الجهاز).` },
          ],
          deep: {
            why: "عشان تعرف إيه اللي شغال على الجهاز: هل تطبيقك شغال؟ فيه كذا نسخة منه شغالة؟ إيه رقمه عشان توقفه؟",
            how: R`أي برنامج شغال اسمه «process» (عملية)، وكل واحدة ليها رقم فريد اسمه PID. الكيرنل (قلب النظام) بيحتفظ بمعلومات كل عملية، و [[ps]] بيقراها ويعرضها.

[[aux]] دي ٣ اختيارات مجمّعة: [[a]] عمليات كل اليوزرز، و [[u]] بالتفاصيل، و [[x]] حتى اللي مش مربوطة بترمنال (زي الخدمات). والأعمدة المهمة: USER مين مشغّلها، و PID رقمها، و %CPU و %MEM بتاكل قد إيه، و COMMAND الأمر اللي شغّلها.

وعشان [[ps aux]] بيطلع مئات السطور، دايمًا بتعمله pipe لـ [[grep]].`,
            when: "تتأكد إن تطبيقك شغال: [[ps aux | grep node]]. تعرف الـ PID عشان توقف عملية معلّقة. تعرف مين بياكل الرام.",
            mistakes: "لما تعمل [[ps aux | grep node]]، هتلاقي سطر زيادة هو [[grep node]] نفسه، لأنه شغال في نفس اللحظة. فمتفتكرش إن node شغال لو ده السطر الوحيد. الأسهل: [[pgrep -a node]]، وده بيدوّر ومش بيظهر نفسه."
          },
          teach: R`## الفكرة

[[ps]] (process status) بياخد «صورة» للبرامج الشغالة في اللحظة دي ويطبعها جدول. للتجربة شغّلت في container أوبونتو 24.04 عملية node فاضية بتفضل شغالة، كيوزر ali:

~~~bash
node -e "setInterval(()=>{},1000)"
~~~

[[node -e]] (eval) شغّل الكود ده، و [[setInterval(()=>{},1000)]] دالة فاضية كل ثانية، فالبرنامج مبيخلصش.

---

## ١. [[ps aux]]

[[aux]] تلات حروف متجمّعة من غير شرطة (طريقة BSD القديمة، و ps على لينكس فاهمها):

| الحرف | معناه |
|---|---|
| [[a]] | all: عمليات كل اليوزرز مش انت بس |
| [[u]] | user format: الأعمدة المفصّلة (مين، و CPU، و RAM) |
| [[x]] | حتى العمليات اللي ملهاش ترمنال (الخدمات) |

~~~text الناتج (أول سطور)
USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
root         1  0.0  0.0   2700  1152 ?        Ss   07:53   0:00 sleep infinity
ali       3189  7.9  0.2 606572 47552 ?        Sl   07:56   0:00 node -e setInterval(()=>{},1000)
root      3200  0.0  0.0   7896  3968 ?        R    07:56   0:00 ps aux
~~~

### نقرا الأعمدة

| العمود | معناه |
|---|---|
| [[USER]] | مين مشغّلها |
| [[PID]] | Process ID: رقمها، وده اللي [[kill]] محتاجه |
| [[%CPU]] | نسبة المعالج في المتوسط من ساعة ما بدأت |
| [[%MEM]] | نسبة الـ RAM |
| [[VSZ]] | الذاكرة اللي «حجزتها» بالكيلوبايت (أغلبها مش مستخدم فعلًا) |
| [[RSS]] | الذاكرة اللي في الـ RAM فعلًا بالكيلوبايت: 47552 تقريبًا 46 ميجا |
| [[TTY]] | الترمنال اللي هي مربوطة بيه، و [[?]] يعني ملهاش |
| [[STAT]] | الحالة: [[S]] نايمة مستنية، و [[R]] شغالة دلوقتي، و [[Z]] zombie (خلصت ولسه أبوها مقراش نتيجتها)، و [[l]] فيها threads، و [[s]] قايدة جلسة |
| [[START]] و [[TIME]] | بدأت إمتى، وأكلت قد إيه وقت معالج |
| [[COMMAND]] | الأمر اللي شغّلها |

ولاحظ إن [[ps aux]] نفسه ظاهر في اللستة: كان شغال لحظة ما اتصوّرت. وفي الـ container العملية رقم 1 هي [[sleep infinity]]؛ على جهاز حقيقي رقم 1 هي systemd.

---

## ٢. [[ps aux | grep node]]

[[|]] (pipe) ابعت ناتج ps لـ [[grep]]، و grep يسيب السطور اللي فيها [[node]] بس:

~~~text الناتج
ali       3189  1.5  0.2 606572 47552 ?        Sl   07:56   0:00 node -e setInterval(()=>{},1000)
root      3215  0.0  0.0   3532  1664 ?        S    07:56   0:00 grep node
~~~

السطر التاني مش node: ده [[grep node]] نفسه. الاتنين شغالين في نفس اللحظة، و ps صوّر grep وكلمة node في أمره. فلو ده السطر الوحيد اللي طلع، يبقى node **مش** شغال.

### من غير السطر الزيادة

~~~text الناتج: pgrep -af node
3189 node -e setInterval(()=>{},1000)
~~~

[[pgrep]] بيدوّر في العمليات ومبيظهرش نفسه، و [[-a]] اطبع الأمر كامل مع الـ PID، و [[-f]] دوّر في الأمر كله مش الاسم بس. والحيلة التانية [[grep [n]ode]]: الـ regex ده بيطابق «node»، بس أمر grep نفسه مكتوب فيه «[n]ode» فمش بيطابق نفسه.

---

## flags تانية

في الـ container شغّلنا 3 حاجات في الخلفية: [[sleep 300]]، وسكربت [[worker.sh]] فيه لوب بيعمل [[sleep 1]]، و [[xz -T3]] بيضغط على 3 threads:

~~~text اتشغّل فعلًا: تشغيلة واحدة لجداول الـ flags في الوحدة دي (container أوبونتو 24.04، procps-ng 4.0.4 و psmisc، كيوزر ali)
ali@lab:~/x$ sleep 300 & ./worker.sh & xz -T3 -c /dev/zero > /dev/null & sleep 0.5
ali@lab:~/x$ ps -A | wc -l; ps -e | wc -l
10
10
ali@lab:~/x$ ps -C sleep
    PID TTY          TIME CMD
     18 ?        00:00:00 sleep
     23 ?        00:00:00 sleep
ali@lab:~/x$ ps -q $! -o pid,comm
    PID COMMAND
     20 xz
ali@lab:~/x$ ps -u ali -o pid,euser,ruser,comm | head -4; ps -U ali | wc -l
    PID EUSER    RUSER    COMMAND
     13 ali      ali      bash
     18 ali      ali      sleep
     19 ali      ali      worker.sh
8
ali@lab:~/x$ ps -f -C sleep
UID          PID    PPID  C STIME TTY          TIME CMD
ali           18      13  0 09:03 ?        00:00:00 sleep 300
ali           23      19  0 09:03 ?        00:00:00 sleep 1
ali@lab:~/x$ ps -F -C sleep
UID          PID    PPID  C    SZ   RSS PSR STIME TTY          TIME CMD
ali           18      13  0   783  1992   8 09:03 ?        00:00:00 sleep 300
ali           23      19  0   783  1940   0 09:03 ?        00:00:00 sleep 1
ali@lab:~/x$ ps -j -C sleep
    PID    PGID     SID TTY          TIME CMD
     18      18      13 ?        00:00:00 sleep
     23      19      13 ?        00:00:00 sleep
ali@lab:~/x$ ps -l -C sleep
F S   UID     PID    PPID  C PRI  NI ADDR SZ WCHAN  TTY          TIME CMD
4 S  1001      18      13  0  80   0 -   783 hrtime ?        00:00:00 sleep
0 S  1001      23      19  0  80   0 -   783 hrtime ?        00:00:00 sleep
ali@lab:~/x$ ps -ly -C sleep
S   UID     PID    PPID  C PRI  NI   RSS    SZ WCHAN  TTY          TIME CMD
S  1001      18      13  0  80   0  1992   783 hrtime ?        00:00:00 sleep
S  1001      23      19  0  80   0  1940   783 hrtime ?        00:00:00 sleep
ali@lab:~/x$ ps -M -C sleep
LABEL                               PID TTY          TIME CMD
kernel                               18 ?        00:00:00 sleep
kernel                               23 ?        00:00:00 sleep
ali@lab:~/x$ ps --forest -u ali -o pid,ppid,cmd
    PID    PPID CMD
     13      12 bash /tmp/lab.sh
     18      13  \_ sleep 300
     19      13  \_ /bin/bash ./worker.sh
     23      19  |   \_ sleep 1
     20      13  \_ xz -T3 -c /dev/zero
     53      13  \_ ps --forest -u ali -o pid,ppid,cmd
ali@lab:~/x$ ps -H -u ali -o pid,cmd
    PID CMD
     13 bash /tmp/lab.sh
     18   sleep 300
     19   /bin/bash ./worker.sh
     23     sleep 1
     20   xz -T3 -c /dev/zero
     55   ps -H -u ali -o pid,cmd
ali@lab:~/x$ ps -L -C xz -o pid,lwp,nlwp,comm
    PID     LWP NLWP COMMAND
     20      20    4 xz
     20      22    4 xz
     20      24    4 xz
     20      25    4 xz
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[-A]] | كل البروسيسز على الجهاز، نفس [[-e]] بالظبط (الرقم واحد) |
| [[-C sleep]] | بالاسم: كل اللي اسمه [[sleep]]. أدق من [[ps aux \| grep sleep]] لأن مفيش سطر grep نفسه |
| [[-q 20]] | quick pid: بروسيس واحد بالرقم، وأسرع من [[-p]] لأنه مبيقراش باقي الجدول |
| [[-u ali]] | effective user: البروسيسز اللي شغالة **بصلاحيات** ali |
| [[-U ali]] | real user: اللي **شغّلها** ali. بيفرقوا مع [[sudo]] أو برامج setuid: [[passwd]] مثلًا real ali و effective root |
| [[-f]] | full: يزوّد [[UID]] و [[PPID]] (مين أبوه) و [[STIME]] (بدأ إمتى) والأمر بالـ arguments ([[sleep 300]] مش [[sleep]] بس) |
| [[-F]] | أكتر من [[-f]]: [[RSS]] الذاكرة الحقيقية بالكيلوبايت، و [[SZ]] الحجم الافتراضي، و [[PSR]] رقم الـ CPU اللي شغال عليه |
| [[-j]] | jobs: [[PGID]] (الجروب: [[sleep 1]] في جروب worker رقم 19) و [[SID]] (الـ session). [[kill -- -19]] يقتل الجروب كله |
| [[-l]] | long: [[S]] الحالة ([[S]] نايم، [[R]] شغال، [[Z]] zombie)، و [[PRI]]/[[NI]] الأولوية، و [[WCHAN]] مستني إيه في الـ kernel ([[hrtime]] = مستني timer، يعني sleep) |
| [[-y]] | مع [[-l]] بس: يشيل [[F]] و [[ADDR]] اللي ملهمش لازمة ويحط [[RSS]] |
| [[-M]] | الـ label الأمني (SELinux أو AppArmor). هنا [[kernel]]؛ بيفرق لما سيرفر عليه SELinux بيمنع برنامج وعايز تعرف البروسيس واخد أنهي context |
| [[--forest]] | شجرة بالخطوط: باين إن [[sleep 1]] ابن [[worker.sh]] اللي ابن الشيل. ده اللي يوريك مين شغّل مين |
| [[-H]] | نفس الشجرة بالمسافات بس |
| [[-L]] | threads: كل thread سطر. [[xz]] بروسيس واحد (PID 20) وجواه 4 threads: [[NLWP]] = عددهم، و [[LWP]] رقم كل thread |

## الخلاصة

| عايز | اكتب |
|---|---|
| كل العمليات | [[ps aux]] |
| عملية معينة | [[ps aux | grep اسم]] أو [[pgrep -af اسم]] |
| الأكتر أكلًا للرام | [[ps aux --sort=-%mem | head -5]] |
| الرقم بس | العمود التاني (PID) |

وعلى الماك [[ps aux]] و [[pgrep]] موجودين بنفس المعنى، بس [[ps]] بتاع الماك (BSD) مفيهوش [[--sort]]؛ استخدم [[ps aux -m]] للترتيب بالرام و [[-r]] بالـ CPU (من الـ man page، مش متجرّب هنا).`,
          lines: [
            "process status: اعرض كل البرامج الشغالة. [[aux]] يعني كل البرامج بكل التفاصيل.",
            "نفسه، بس سيب بس اللي فيها node."
          ],
          sol: R`في الترمنال التاني [[ps aux | grep setInterval]] بيطلع سطرين: سطر عمليتك [[ali  8715 ... node -e setInterval(()=>{},1000)]] والـ PID هو العمود التاني (8715 هنا)، وسطر تاني لـ [[grep setInterval]] نفسه. السطر ده مش عمليتك، ده grep لقى نفسه لأن الكلمة في الأمر بتاعه.

عشان تتجنبه: [[pgrep -af setInterval]] (بيطبع الـ PID والأمر بس)، أو الحيلة المشهورة [[ps aux | grep [s]etInterval]]. واحفظ الـ PID، هتحتاجه في درس kill.`
        },
        {
          cmd: "top / htop",
          title: "مراقبة لايف للـ CPU والرام",
          desc: R`[[top]] و [[htop]] بيعرضوا البرامج الشغالة لايف: بيتحدّثوا كل ثانية ومترتبين بالأكتر استهلاكًا للمعالج، فتعرف مين بيبطّأ الجهاز. [[htop]] أوضح وبالألوان: [[sudo apt install htop]]. جواه F6 تختار الترتيب (بالرام مثلًا)، و F9 توقف عملية، و q تخرج.

[[free -h]] بيطبع الرام بسرعة ([[-h]] بالـ G و M). الرقم اللي يهمك عمود available مش free، لأن لينكس بيستخدم الرام الفاضية كـ cache وده طبيعي.

[[uptime]] بيقولك السيرفر شغال بقاله قد إيه، و load average: ٣ أرقام لمتوسط الضغط في آخر دقيقة و٥ و١٥. قارنهم بعدد الأنوية ([[nproc]])؛ لو أكبر منه بكتير السيرفر محمّل.`,
          example: R`htop
free -h
uptime`,
          try: "افتح htop ورتب بالرام، واعرف أكتر عملية بتاكل ميموري.",
          ref: [
            { t: R`top(1)`, url: "https://man7.org/linux/man-pages/man1/top.1.html" },
            { t: R`htop(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/htop.1.html" },
          ],
          pre: [
            { to: "bash/ps", why: R`top هو ps بيتحدّث كل ثانية` },
          ],
          practice: [
            { lvl: 'سريع', t: R`خد لقطة واحدة من top من غير الشاشة التفاعلية: [[top -b -n 1 | head -12]]. ده اللي بتحطه في سكربت أو بتبعته لحد.`, done: R`أول ٥ سطور فيهم [[load average]] و [[Tasks:]] و [[%Cpu(s):]] و [[MiB Mem]] و [[MiB Swap]]، وبعد سطر فاضي جدول عناوينه بتبدأ بـ [[PID USER PR NI]]، والأمر خلص لوحده من غير ما تدوس q.`, sol: R`~~~bash
top -b -n 1 | head -12
~~~

~~~text الناتج
top - 10:29:18 up  1:03,  0 user,  load average: 0.23, 0.11, 0.04
Tasks:   9 total,   1 running,   8 sleeping,   0 stopped,   0 zombie
%Cpu(s):  0.0 us,  0.5 sy,  0.0 ni, 99.5 id,  0.0 wa,  0.0 hi,  0.0 si,  0.0 st
MiB Mem :  15697.6 total,  14404.9 free,   1109.4 used,    392.2 buff/cache
MiB Swap:   4096.0 total,   4096.0 free,      0.0 used.  14588.2 avail Mem

    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND
      1 root      20   0   20848  12256   9600 S   0.0   0.1   0:00.30 systemd
     23 root      19  -1   33912  12300  11336 S   0.0   0.1   0:00.12 systemd+
     73 root      20   0    4244   2752   2504 S   0.0   0.0   0:00.01 cron
     74 message+  20   0    8160   4524   4028 S   0.0   0.0   0:00.01 dbus-da+
     76 root      20   0   17532   7896   6952 S   0.0   0.0   0:00.04 systemd+
~~~

**ليه كده:** [[-b]] (batch) من غير شاشة تفاعلية، و [[-n 1]] لقطة واحدة وخلاص. [[load average]] متوسط العمليات المستنية CPU في آخر ١ و ٥ و ١٥ دقيقة. [[id]] في سطر الـ CPU = نسبة الفراغ (99.5% = فاضي). و [[avail Mem]] هو اللي يهمك مش [[free]]، لأن الـ buff/cache بيتساب لو حد احتاجه. الأسامي اللي آخرها [[+]] متقصوصة لأن العمود ضيق.

**الغلطة الشائعة:** تشوف [[free]] صغير فتقول «الرام خلصت». لينكس بيستخدم الفاضي cache، والمهم [[avail Mem]].` },
            { lvl: 'تطبيق', t: R`اعمل حمل على المعالج بـ [[sh -c 'while :; do :; done' &]]، ولاقيه في htop (رتّب بالـ CPU من F6) أو في top (دوس P). وبعدين اقفله بـ [[kill $!]].`, done: R`[[top -b -n 1 -o %CPU | sed -n 8p]] (أول عملية في الجدول) فيه [[sh]] و %CPU قريب من 100. وبعد [[kill $!]] نفس الأمر مبقاش فيه [[sh]].`, sol: R`~~~bash
sh -c 'while :; do :; done' &
top -b -n 1 -o %CPU | sed -n 8p
kill $!
top -b -n 1 -o %CPU | sed -n 8p
~~~

~~~text الناتج
    162 ali       20   0    2808   1940   1844 R 100.0   0.0   0:02.20 sh
      1 root      20   0   20848  12256   9600 S   0.0   0.1   0:00.30 systemd
~~~

**ليه كده:** اللوب الفاضي [[while :; do :; done]] بياكل core كامل (100%). [[-o %CPU]] بيرتب بالـ CPU، والسطر الثامن هو أول عملية في الجدول (٧ سطور قبله: ٥ ملخص وسطر فاضي والعناوين). [[R]] = شغالة دلوقتي. بعد [[kill]] أول واحد بقى systemd بـ 0.0. (في htop التفاعلي F6 ثم PERCENT_CPU، وفي top دوس [[P]]؛ ده بيتعمل بإيد.)

**الغلطة الشائعة:** على جهاز فيه ٤ cores، عملية بـ 100% في top معناها core واحد بس من ٤، مش إن الجهاز كله واقف. والـ load average بيتقارن بعدد الـ cores ([[nproc]]).` },
            { lvl: 'تحدي', t: R`سجّل ٣ لقطات من top كل ٥ ثواني مترتبة بالرام في ملف: [[top -b -d 5 -n 3 -o %MEM > top.log]]. وبعدين طلّع من الملف سطور الـ load بس، وأول عملية في كل لقطة (السطر اللي بعد عناوين الجدول).`, done: R`[[grep -c '^top -' top.log]] بيطبع 3، و [[grep 'load average' top.log]] بيطلّع ٣ سطور الساعة في أولهم بتزيد ٥ ثواني كل مرة، وعندك ٣ أسماء عمليات (واحد من كل لقطة) طالعين من [[grep -A1 '^ *PID' top.log]].`, sol: R`~~~bash
top -b -d 5 -n 3 -o %MEM > top.log
grep -c '^top -' top.log
grep 'load average' top.log
grep -A1 '^ *PID' top.log | grep -v -e '^ *PID' -e '^--'
~~~

~~~text الناتج
3
top - 10:29:21 up  1:03,  0 user,  load average: 0.29, 0.13, 0.04
top - 10:29:26 up  1:03,  0 user,  load average: 0.26, 0.12, 0.04
top - 10:29:31 up  1:03,  0 user,  load average: 0.24, 0.12, 0.04
     23 root      19  -1   33912  12300  11336 S   0.0   0.1   0:00.12 systemd+
     23 root      19  -1   33912  12300  11336 S   0.0   0.1   0:00.12 systemd+
     23 root      19  -1   33912  12300  11336 S   0.0   0.1   0:00.12 systemd+
~~~

**ليه كده:** [[-d 5]] كل ٥ ثواني، و [[-n 3]] ٣ مرات، فالأمر خد ١٠ ثواني والساعة زادت ٥ كل مرة. كل لقطة بتبدأ بسطر [[top -]]. و [[grep -A1 '^ *PID']] السطر اللي بعد العناوين = أول عملية (هنا journald في التلاتة لأنه الأكبر رام)، والـ [[grep -v]] بيشيل سطور العناوين و [[--]] اللي grep بيحطه بين المجموعات.

**الغلطة الشائعة:** [[top -n 3 > top.log]] من غير [[-b]]: الملف هيتملي أكواد ألوان وحركة شاشة.` },
          ],
          mac: ["diff", "مفيش [[free]] على الماك، استخدم [[top -o mem]]، و htop بـ [[brew install htop]]."],
          deep: {
            why: "السيرفر بطيء. ليه؟ مين بياكل المعالج؟ الرام خلصت؟ [[ps]] بياخد صورة للحظة واحدة، إنما [[top]] و [[htop]] بيعرضوا لايف ويتحدّثوا كل ثانية.",
            how: R`بيعرضوا نفس معلومات [[ps]] بس بيتحدّثوا باستمرار، ومترتبين بالأكتر استهلاكًا.

فوق هتلاقي load average، وده ٣ أرقام: متوسط الضغط في آخر دقيقة، وآخر ٥، وآخر ١٥. الرقم معناه كام عملية بتشتغل أو مستنية دورها. قارنه بعدد أنوية المعالج ([[nproc]]): لو عندك ٢ أنوية والـ load 2، المعالج مشغول بالكامل. لو 6، فيه عمليات كتير مستنية، والسيرفر هيبقى بطيء.

وأهم حاجة تفهمها في الرام: لينكس بيستخدم الرام الفاضية كـ cache للملفات عشان يسرّع الجهاز. فهتلاقي «free» قليلة جدًا، وده طبيعي. الرقم اللي يهمك هو «available»، وده اللي تقدر تستخدمه فعلًا لو احتجت.`,
            when: "السيرفر أو الموقع بطيء. build وقع بـ out of memory. عايز تعرف تطبيقك بياكل قد إيه.",
            mistakes: "الخوف لما تشوف الرام الفاضية قليلة. بص على available. وإنك مش عارف تخرج: q."
          },
          teach: R`## الفكرة

٣ أوامر بيجاوبوا على «الجهاز تقيل ليه؟»: [[htop]] شاشة لايف بالعمليات، و [[free -h]] الرام، و [[uptime]] الضغط على المعالج. الناتج تحت من container أوبونتو 24.04 على جهاز فيه ١٦ logical processor و ١٦ جيجا رام (Docker على WSL، فالأرقام بتاعة الجهاز كله).

---

## ١. [[htop]]

شاشة بتتحدّث كل ثانية، مترتبة بالأكتر أكلًا للـ CPU. فوق: عداد لكل معالج و Mem و Swap و Load average، وتحت: جدول العمليات بنفس أعمدة [[ps]] تقريبًا. الأزرار المهمة:

| الزرار | بيعمل |
|---|---|
| F6 (أو Shift+M) | رتّب بالرام |
| F9 | ابعت إشارة لعملية (زي [[kill]]) |
| H | خبّي الـ threads |
| q أو F10 | اخرج |

ولأن الشاشة دي تفاعلية مينفعش ألزق ناتجها، بس [[top]] (الجاي مع أي لينكس) عنده وضع بيطبع مرة واحدة: [[top -bn1]] ([[-b]] batch مش تفاعلي، و [[-n1]] مرة واحدة):

~~~text الناتج: top -bn1 | head -8
top - 07:56:40 up  1:21,  0 user,  load average: 0.23, 0.17, 0.07
Tasks:   6 total,   1 running,   4 sleeping,   0 stopped,   1 zombie
%Cpu(s):  0.0 us,  0.0 sy,  0.0 ni,100.0 id,  0.0 wa,  0.0 hi,  0.0 si,  0.0 st
MiB Mem :  15698.2 total,  14372.8 free,    903.0 used,    644.5 buff/cache
MiB Swap:   4096.0 total,   4096.0 free,      0.0 used.  14795.2 avail Mem

  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND
 3189 ali       20   0  608876  45980  35328 S   0.0   0.3   0:00.09 node
~~~

في سطر [[%Cpu(s)]]: [[us]] برامج اليوزرز، و [[sy]] الـ kernel، و [[id]] (idle) فاضي، و [[wa]] (wait) مستني الديسك. و [[RES]] هي [[RSS]] اللي في ps: الرام الحقيقية.

---

## ٢. [[free -h]]

[[-h]] (human) بالوحدات المقروءة: [[Gi]] جيجا و [[Mi]] ميجا (بالـ 1024):

~~~text الناتج
               total        used        free      shared  buff/cache   available
Mem:            15Gi       902Mi        14Gi        16Mi       644Mi        14Gi
Swap:          4.0Gi          0B       4.0Gi
~~~

| العمود | معناه |
|---|---|
| [[total]] | الرام كلها |
| [[used]] | اللي البرامج واكلاه |
| [[free]] | اللي مش مستخدم في أي حاجة خالص |
| [[buff/cache]] | لينكس شايل فيه ملفات قريتها قبل كده عشان يسرّع |
| [[available]] | اللي تقدر تستخدمه فعلًا: free + الـ cache اللي ينفع يتفضى |
| [[Swap]] | مساحة على الديسك بيستلفها لما الرام تخلص (أبطأ بكتير) |

على جهاز شغال بقاله أيام هتلاقي [[free]] صغير و [[buff/cache]] كبير، وده طبيعي. اللي يقلقك [[available]] لو قرّب من الصفر و [[used]] في سطر الـ Swap بيزيد.

---

## ٣. [[uptime]]

~~~text الناتج
 07:56:40 up  1:21,  0 user,  load average: 0.23, 0.17, 0.07
~~~

| الحتة | معناها |
|---|---|
| [[07:56:40]] | الساعة دلوقتي |
| [[up 1:21]] | شغال بقاله ساعة و ٢١ دقيقة من آخر تشغيل |
| [[0 user]] | كام حد داخل بترمنال (في الـ container محدش) |
| [[load average]] | ٣ أرقام: متوسط الضغط في آخر ١ و ٥ و ١٥ دقيقة |

### الـ load ده كتير ولا قليل؟

الرقم تقريبًا «كام عملية شغالة أو مستنية دورها على المعالج». قارنه بعدد المعالجات:

~~~text الناتج: nproc
16
~~~

[[0.23]] على ١٦ معالج يعني الجهاز فاضي تقريبًا. لو الرقم قرّب من [[16]] يبقى كل المعالجات مشغولة، ولو عدّاه بكتير يبقى فيه عمليات مستنية والجهاز هيبطأ. ولو الرقم الأول أكبر من التالت، الضغط بيزيد دلوقتي؛ ولو أصغر، بيقل.

---

## الخلاصة

| السؤال | الأمر | تبص على |
|---|---|---|
| مين واكل المعالج أو الرام؟ | [[htop]] (أو [[top]]) | أول سطور الجدول |
| الرام فاضل فيها قد إيه؟ | [[free -h]] | [[available]] |
| الجهاز مضغوط؟ | [[uptime]] و [[nproc]] | load average قصاد عدد المعالجات |

وعلى الماك مفيش [[free]] ولا [[nproc]]: [[top -o mem]] للترتيب بالرام، و [[sysctl -n hw.ncpu]] لعدد المعالجات، و htop بـ [[brew install htop]]. و [[top]] بتاع الماك (BSD) flags بتاعته مختلفة، فـ [[top -bn1]] مش شغال هناك؛ المكافئ [[top -l 1]] (من الـ man page، مش متجرّب هنا).`,
          lines: [
            "شاشة لايف بالبرامج وقد إيه بتاكل من المعالج والرام. q للخروج.",
            "الرام: قد إيه مستخدم وقد إيه فاضي. [[-h]] human.",
            "السيرفر شغال بقاله قد إيه، ومتوسط الضغط عليه."
          ],
          sol: R`جوه htop دوس F6 واختار [[PERCENT_MEM]] و Enter (أو اختصار Shift+M)، فعمود [[MEM%]] يبقى هو اللي بيرتب، وأول سطر هو أكتر عملية بتاكل رام. على جهاز مطور غالبًا هتلاقي المتصفح أو VS Code أو [[node]]، وعلى السيرفر [[postgres]] أو [[java]] أو [[node]]. و [[q]] أو F10 للخروج.

لو لقيت نفس البرنامج في سطور كتير (خصوصًا المتصفح)، دي threads أو عمليات فرعية؛ دوس [[H]] يخفي الـ threads. ومن غير htop: [[ps aux --sort=-%mem | head -5]]. وعلى الماك مفيش [[--sort]] ولا [[free]]: استخدم [[top -o mem]]، و htop بـ [[brew install htop]].`
        },
        {
          cmd: "kill",
          title: "وقّف عملية",
          desc: R`[[kill]] بيوقف برنامج برقمه (الـ PID اللي جبته من [[ps]]). الاسم مضلل: هو بيبعت «إشارة» للبرنامج. [[kill 1234]] بيبعت إشارة TERM ومعناها «اقفل بأدب»، فالبرنامج يحفظ اللي محتاجه ويقفل اتصالاته ويخرج.

[[kill -9]] بيبعت إشارة KILL، ودي النظام بيوقف بيها البرنامج فورًا من غير ما يحفظ ولا ينضّف، زي ما تشد الفيشة. استخدمها بس لو [[kill]] العادي مجابش نتيجة بعد كام ثانية.

[[pkill]] بيوقف بالاسم بدل الرقم، و [[-f]] بيدوّر في سطر الأمر كله، فـ [[pkill -f "node server.js"]] يقفل السيرفر ده بالذات. اتفرج الأول بـ [[pgrep -af الكلمة]]، لأن كلمة عامة زي node ممكن تقفل حاجات تانية كتير.`,
          example: R`kill 1234
kill -9 1234
pkill -f "node server.js"`,
          try: "اقتل عملية node اللي شغلتها في تجربة ps بالـ PID بتاعها.",
          ref: [
            { t: R`kill(1)`, url: "https://man7.org/linux/man-pages/man1/kill.1.html" },
            { t: R`signal(7)`, url: "https://man7.org/linux/man-pages/man7/signal.7.html" },
            { t: R`killall(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/killall.1.html" },
          ],
          pre: [
            { to: "bash/ps", why: R`بنجيب رقم البروسيس من ps` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[sleep 600 &]]، وبعدين [[kill $!]]، وبعدين [[wait $!; echo $?]] عشان تعرف العملية ماتت بإيه. وكرر نفس الكلام بـ [[kill -9]].`, done: R`مع [[kill]] العادي [[echo $?]] بيطبع 143، يعني 128 + 15 (رقم إشارة TERM). ومع [[kill -9]] بيطبع 137، يعني 128 + 9 (KILL).`, sol: R`~~~bash
sleep 600 &
kill $!
wait $!; echo $?
sleep 600 &
kill -9 $!
wait $!; echo $?
~~~

~~~text الناتج
143
bash: line 1:   185 Killed                  sleep 600
137
~~~

**ليه كده:** العملية اللي ماتت بإشارة كودها 128 + رقم الإشارة. [[kill]] من غير رقم = TERM (15) → 143، و [[-9]] = KILL → 137. [[wait]] بيستنى العملية ويرجّع كودها. والشيل طبع [[Killed]] للـ KILL بس، لأن TERM اعتبره «طلب قفل عادي».

**الغلطة الشائعة:** تشوف 137 في لوج Docker أو Kubernetes وتفتكره bug في الكود. ده غالبًا الـ OOM killer أو حد عمل kill -9 (والـ 143 = اتقفل بـ TERM، زي [[docker stop]]).` },
            { lvl: 'تطبيق', t: R`**محاكاة:** برنامج بينضّف قبل ما يقفل: [[bash -c 'trap "echo cleanup; exit 0" TERM; while :; do sleep 1; done' &]]. اقفله بـ [[kill]] العادي، وبعدين شغّله تاني واقفله بـ [[kill -9]]، وقارن.`, done: R`مع [[kill]] بيطبع cleanup في خلال ثانية، و [[wait $!; echo $?]] بيطبع 0. ومع [[kill -9]] مفيش cleanup خالص والكود 137. ده ليه [[-9]] آخر حل مش أول حل: البرنامج مبياخدش فرصة يقفل ملفاته.`, sol: R`~~~bash
bash -c 'trap "echo cleanup; exit 0" TERM; while :; do sleep 1; done' &
kill $!
wait $!; echo $?
bash -c 'trap "echo cleanup; exit 0" TERM; while :; do sleep 1; done' &
kill -9 $!
wait $!; echo $?
~~~

~~~text الناتج
cleanup
0
bash: line 1:   194 Killed                  bash -c 'trap "echo cleanup; exit 0" TERM; while :; do sleep 1; done'
137
~~~

**ليه كده:** [[trap "..." TERM]] بيخلي البرنامج يشغّل كود لما TERM توصل (هنا يطبع ويخرج بـ 0). KILL مبتوصلش للبرنامج أصلًا: الكرنل بيشيله على طول، فمفيش trap ولا تنضيف.

**الغلطة الشائعة:** [[kill -9]] أول حاجة على قاعدة بيانات أو برنامج بيكتب ملفات: ممكن يسيب ملف lock أو ملف نص مكتوب. TERM الأول، واستنى، وبعدين KILL.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[kill -l]] اعرف أرقام HUP و INT و TERM و KILL، وبعدين اسأل [[kill -l 15]] و [[kill -l TERM]].`, done: R`[[kill -l]] طبع جدول أوله [[1) SIGHUP 2) SIGINT ...]] و [[9) SIGKILL]] و [[15) SIGTERM]]. و [[kill -l 15]] طبع [[TERM]] و [[kill -l TERM]] طبع [[15]]: كده تفهم أي [[$?]] فوق 128 (اطرح 128 واسأل [[kill -l]]).`, sol: R`~~~bash
kill -l
kill -l 15
kill -l TERM
~~~

~~~text الناتج
 1) SIGHUP	 2) SIGINT	 3) SIGQUIT	 4) SIGILL	 5) SIGTRAP
 6) SIGABRT	 7) SIGBUS	 8) SIGFPE	 9) SIGKILL	10) SIGUSR1
11) SIGSEGV	12) SIGUSR2	13) SIGPIPE	14) SIGALRM	15) SIGTERM
...
TERM
15
~~~

**ليه كده:** HUP = 1 (الترمنال اتقفل، وكتير من السيرفرات بتفهمه «اقرا الإعدادات تاني»)، و INT = 2 (Ctrl+C)، و KILL = 9، و TERM = 15. [[kill -l]] بيحوّل في الاتجاهين. فكود 130 = 128 + 2 = حد داس Ctrl+C، و 141 = 128 + 13 = PIPE (اللي شفناه مع [[| head]]).

**الغلطة الشائعة:** تحفظ الأرقام من الإنترنت لسيستم تاني: أرقام زي USR1 بتختلف بين لينكس والماك. الأسماء ([[kill -TERM]]) أضمن.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت [[stop.sh PID]] بيعمل زي systemd: يبعت TERM، ويستنى لحد ٥ ثواني وهو بيسأل كل ثانية بـ [[kill -0]]، ولو العملية لسه عايشة يبعت KILL ويقول كده.`, done: R`على [[sleep 600 &]] بيقول «وقف بـ TERM» في أقل من ثانيتين. وعلى عملية بتتجاهل TERM ([[sh -c 'trap "" TERM; while :; do sleep 1; done' &]]) بيقول إنه استخدم KILL، و [[time ./stop.sh PID]] بيقول حوالي ٥ ثواني. وبعدها [[kill -0 PID]] بيرد [[No such process]].`, sol: R`~~~bash stop.sh
#!/usr/bin/env bash
# stop.sh PID: TERM، وبعد ٥ ثواني KILL لو لسه عايش
pid="$__{1:?usage: stop.sh PID}"
kill -TERM "$pid" 2>/dev/null || { echo "مفيش عملية $pid"; exit 1; }
for _ in 1 2 3 4 5; do
  sleep 1
  if ! kill -0 "$pid" 2>/dev/null; then
    echo "وقف بـ TERM"
    exit 0
  fi
done
kill -KILL "$pid"
echo "متجاوبش مع TERM، اتقفل بـ KILL"
~~~

~~~text الناتج
$ sleep 600 &
$ time ./stop.sh 206
وقف بـ TERM
real	0m1.008s
$ sh -c 'trap "" TERM; while :; do sleep 1; done' &
$ time ./stop.sh 210
متجاوبش مع TERM، اتقفل بـ KILL
real	0m5.047s
$ kill -0 210
bash: kill: (210) - No such process
~~~

**ليه كده:** [[kill -0]] مبيبعتش إشارة، بيسأل بس «العملية دي موجودة وأقدر أبعتلها؟» (0 أيوه، غير كده لأ). اللوب بيسأل كل ثانية لحد ٥، وده بالظبط اللي [[systemctl stop]] بيعمله (بمهلة افتراضية 90 ثانية حسب وثائق systemd، [[TimeoutStopSec]]). و [[trap "" TERM]] = تجاهل TERM، فاحتاجنا KILL.

**الغلطة الشائعة (اتجرّبت):** [[kill -0]] لـ sleep شغال كـ www-data رجّع 1 و [[Operation not permitted]] رغم إنها عايشة، فلو السكربت شغال كيوزر عادي هيفتكرها ماتت. شغّله بنفس اليوزر أو بـ sudo.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** شغّال [[sleep 600 &]] و [[sleep 6000 &]] وعايز تقفل الأول بس: [[pkill -f "sleep 600"]] وبعدين [[pgrep -a sleep]]. صلّحه.`, done: R`الاتنين اتقفلوا: [[-f]] بيدوّر على النص في أي حتة من سطر الأوامر، و [[sleep 6000]] فيه [[sleep 600]]. بعد [[pkill -fx "sleep 600"]] ([[-x]] السطر كله بالظبط) [[pgrep -a sleep]] لسه فيه [[sleep 6000]].`, sol: R`~~~bash
sleep 600 & sleep 6000 &
pkill -f "sleep 600"
pgrep -a sleep; echo $?
sleep 600 & sleep 6000 &
pkill -fx "sleep 600"
pgrep -a sleep
~~~

~~~text الناتج
224 sleep 1
0
224 sleep 1
236 sleep 6000
~~~

**ليه حصل كده:** في الأول [[sleep 6000]] اختفى هو كمان: [[-f]] بيدوّر على النص كجزء من سطر الأوامر، و [[sleep 6000]] فيه [[sleep 600]]. مع [[-x]] لازم السطر **كله** يطابق، فـ [[sleep 6000]] فضل. (سطر [[sleep 1]] ده sleep يتيم من التمرين اللي فات: اللوب اتقتل بـ KILL والـ sleep الابن بتاعه كمّل لحد ما ثانيته خلصت، وده درس لوحده: KILL مبيقتلش الأولاد.)

**الغلطة الشائعة:** [[pkill node]] على سيرفر فيه كذا تطبيق Node: كلهم بيقعوا. استخدم PID من ملف، أو [[pkill -fx]] بالسطر كامل، أو الأحسن systemd.` },
          ],
          flag: "danger",
          deep: {
            why: "عشان توقف برنامج: معلّق، أو ماسك بورت، أو شغال بالغلط.",
            how: R`الاسم مضلل. [[kill]] مش بيقتل حاجة بشكل مباشر، هو بيبعت «إشارة» (signal) للبرنامج، والبرنامج يتصرف.

الإشارة الافتراضية اسمها TERM، ومعناها «لو سمحت اقفل». البرنامج بيستلمها ويقفل بأدب: يحفظ اللي محتاج يتحفظ، ويقفل اتصالات قاعدة البيانات، ويخلص الطلبات اللي في إيده. وده اللي انت عايزه في الغالب.

[[kill -9]] بيبعت إشارة اسمها KILL، ودي البرنامج مش بيستلمها أصلًا. النظام نفسه بيوقفه فورًا في نص أي حاجة، من غير ما يحفظ ولا ينضّف. زي ما تشد فيشة الكمبيوتر بدل ما تقفله.

و Ctrl+C اللي بتستخدمها في الترمنال بتبعت إشارة تالتة اسمها INT، ومعناها برضه «اقفل».

و [[pkill]] بيبعت الإشارة بالاسم بدل الرقم، و [[-f]] بيدوّر في الأمر كله مش في اسم البرنامج بس.`,
            when: "تطبيق معلّق. بورت مشغول بتطبيق قديم نسيته شغال (EADDRINUSE).",
            mistakes: "إنك تروح لـ [[kill -9]] على طول. جرّب [[kill]] العادي الأول وادّيله ثواني، ولو مسمعش الكلام ساعتها [[-9]]، لأن [[-9]] ممكن يسيب ملفات أو داتا متبوّظة. و [[pkill node]] هيقفل كل عمليات node على الجهاز، مش بتاعتك بس."
          },
          teach: R`## الفكرة

[[kill]] بيبعت **إشارة** (signal) لعملية برقمها. الإشارة رسالة صغيرة ليها اسم ورقم، والبرنامج بيتصرف على حسبها. اتجرب في container أوبونتو 24.04 على عمليات أنا مشغّلها للتجربة.

### الإشارات اللي هتقابلها

~~~text الناتج: kill -l 15 9 2 1
TERM
KILL
INT
HUP
~~~

[[-l]] (list) بيحوّل الرقم لاسم:

| الرقم | الاسم | معناها | مين بيبعتها |
|---|---|---|---|
| 15 | TERM | terminate: «اقفل لو سمحت» | [[kill]] من غير رقم |
| 9 | KILL | الـ kernel يوقفها فورًا | [[kill -9]] |
| 2 | INT | interrupt | Ctrl+C |
| 1 | HUP | hang up: الترمنال اتقفل | درس nohup |

---

## ١. [[kill 1234]]

شغّلت [[node -e "setInterval(()=>{},1000)"]] في الخلفية وطلع رقمه 3272، وبعدين:

~~~bash
kill 3272
ps -p 3272
kill 3272
~~~

~~~text الناتج
  PID TTY          TIME CMD
bash: line 5: kill: (3272) - No such process
~~~

- [[kill 3272]] مبيطبعش حاجة لو نجح (exit code 0).
- [[ps -p 3272]] ([[-p]] = PID ده بس) طبع سطر العناوين بس: العملية مش موجودة، والـ exit code بتاعه 1.
- [[kill]] تاني على نفس الرقم: [[No such process]].

TERM هي الإشارة الافتراضية، والبرنامج يقدر «يمسكها» ويعمل حاجة الأول (يحفظ، يقفل الاتصالات) قبل ما يخرج.

---

## ٢. [[kill -9 1234]]

البرنامج يقدر كمان **يتجاهل** TERM. عملت عملية bash بتمسك TERM وتطنّشها:

~~~bash
bash -c 'trap "echo got TERM, ignoring" TERM; while :; do sleep 0.2; done' &
~~~

[[trap "..." TERM]] معناها «لما توصلك TERM نفّذ ده بدل ما تقفل»، و [[while :; do ...; done]] لوب مبيخلصش ([[:]] أمر بيرجع نجاح دايمًا). رقمها طلع 3239:

~~~text الناتج: kill 3239
got TERM, ignoring
  PID STAT CMD
 3239 S    bash -c trap "echo got TERM, ignoring" TERM; while :; do sleep 0.2; done
~~~

لسه شغالة. هنا بس [[-9]]:

~~~text الناتج: kill -9 3239
bash: line 8:  3239 Killed                  bash -c 'trap "echo got TERM, ignoring" TERM; while :; do sleep 0.2; done'
gone after -9
~~~

KILL مبتوصلش للبرنامج أصلًا: الـ kernel بيشيله من غير ما يسأله، فمحدش يقدر يتجاهلها، ومفيش فرصة يحفظ أي حاجة.

### الـ exit code بيقولك اتقفلت بإيه

~~~text الناتج
exit status of -9 victim: 137
exit status of TERM victim: 143
~~~

لما عملية تموت بإشارة، الشيل بيدّيها exit code = 128 + رقم الإشارة: 128+9 = 137، و 128+15 = 143. ولو شفت 137 في لوج Docker، غالبًا حد (أو نفاد الرام) عمل KILL.

---

## ٣. [[pkill -f "node server.js"]]

[[pkill]] بيبعت الإشارة بالاسم بدل الرقم، و [[-f]] (full) يدوّر في سطر الأمر كله، مش اسم البرنامج بس (اللي هو [[node]] لوحده). الأحسن تتفرج الأول بـ [[pgrep]] بنفس الكلام:

~~~text الناتج
3250 node server.js
pkill rc=0
pgrep rc=1
pkill none rc=1
~~~

1. [[pgrep -af "node server.js"]] وراني مين اللي هيتقفل.
2. [[pkill -f "node server.js"]] قفله، و exit code 0 = لقى حاجة وبعتلها.
3. [[pgrep]] بعدها مالقاش حاجة: exit code 1.
4. [[pkill]] تاني مالقاش حاجة يقفلها: exit code 1، ومن غير أي رسالة.

---

## [[pgrep]] و [[pkill]] و [[killall]]: بالاسم بدل الرقم

نفس الـ container: [[sleep 300]] و [[worker.sh]] (اللي جواه [[sleep 1]] بيتجدد كل ثانية) و [[xz]]:

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ pgrep sleep; pgrep -l sleep
18
23
18 sleep
23 sleep
ali@lab:~/x$ pgrep -a -f worker
19 /bin/bash ./worker.sh
ali@lab:~/x$ pgrep worker.sh; pgrep -f worker.sh
19
19
ali@lab:~/x$ pgrep -c -u ali .
5
ali@lab:~/x$ sleep 400 & pgrep -n sleep; echo "last=$!"
69
last=69
ali@lab:~/x$ pgrep nosuchthing; echo "exit=$?"
exit=1
ali@lab:~/x$ killall -s TERM sleep; echo "exit=$?"; pgrep -l sleep
Terminated
[1]   Terminated              sleep 300
[4]+  Terminated              sleep 400
exit=0
75 sleep
ali@lab:~/x$ killall nosuchthing; echo "exit=$?"
nosuchthing: no process found
exit=1
ali@lab:~/x$ killall -w worker.sh; echo "exit=$?"; pgrep -f worker.sh || echo "worker gone"
[2]-  Terminated              ./worker.sh
exit=0
worker gone
ali@lab:~/x$ pkill xz; wait; pgrep xz || echo "xz gone"
[3]+  Terminated              xz -T3 -c /dev/zero > /dev/null
xz gone
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[pgrep sleep]] | أرقام البروسيسز اللي اسمها فيه [[sleep]]. [[-l]] يزوّد الاسم جنب الرقم |
| [[pgrep -a -f worker]] | [[-f]] يدوّر في الأمر كله مش الاسم بس، و [[-a]] يطبع الأمر كامل. مع السكربتات مهم لأن الاسم ممكن يبقى [[bash]] |
| [[pgrep -c -u ali .]] | [[-u]] بروسيسز يوزر معيّن، و [[-c]] العدد بدل الأرقام. [[.]] = أي اسم |
| [[pgrep -n sleep]] | newest: الأحدث بس (طابق [[$!]]). و [[-o]] الأقدم |
| [[pgrep nosuchthing]] | مالقاش = exit 1 من غير ولا كلمة، فينفع [[if pgrep -x nginx >/dev/null]] |
| [[killall -s TERM sleep]] | يبعت signal لكل اللي اسمه كده بالظبط. لاحظ إنه قتل كمان [[sleep 1]] اللي جوه worker (هو اللي طبع [[Terminated]] لوحدها) وworker عمل واحد جديد (75). بالاسم = ممكن تضرب حاجات مش قصدك |
| [[killall nosuchthing]] | مالقاش = رسالة و exit 1 |
| [[killall -w worker.sh]] | wait: يستنى لحد ما البروسيس يموت فعلًا قبل ما يرجع. مفيد في سكربت قبل ما تشغّل نسخة جديدة على نفس البورت |
| [[pkill xz]] | زي [[pgrep]] بس بيبعت signal (TERM افتراضي). نفس الـ flags: [[-f]] و [[-u]] و [[-x]] |

## الخلاصة

| عايز | اكتب |
|---|---|
| اقفل بأدب | [[kill PID]] |
| مسمعش الكلام بعد ثواني | [[kill -9 PID]] |
| بالاسم (اتفرج الأول) | [[pgrep -af كلام]] ثم [[pkill -f كلام]] |
| اتأكد إنها راحت | [[ps -p PID]] |

والماك نفس [[kill]] و [[pkill]] و [[pgrep]] ونفس أرقام الإشارات دي.`,
          lines: [
            "اطلب من البرنامج رقم 1234 يقفل بهدوء.",
            "[[-9]] اقفله غصب فورًا (لو الأول ماسمعش الكلام).",
            "اقفل أي برنامج في أمره «node server.js»، بالاسم بدل الرقم."
          ],
          sol: R`اقتل العملية اللي انت شغلتها بس، بالـ PID اللي لقيته في درس ps: [[kill 8715]]. مش هيطبع حاجة، والـ node في الترمنال الأول هيقف ويرجعلك الـ prompt (وممكن bash يكتب [[Terminated]]). اتأكد بـ [[ps -p 8715]]: هيطبع سطر العناوين بس، و [[echo $?]] = 1 يعني العملية مش موجودة.

متستخدمش [[-9]] غير لو [[kill]] العادي مجابش نتيجة بعد كام ثانية. وخلي بالك من [[pkill -f]]: بيدوّر في سطر الأمر كله، ولو كلمة البحث عامة زي [[node]] ممكن يقتل حاجات كتير تانية (VS Code نفسه بيشغّل node). اتفرج الأول بـ [[pgrep -af الكلمة]] قبل أي [[pkill]].`
        },
        {
          cmd: "& و jobs و fg",
          title: "شغّل حاجة في الخلفية",
          desc: R`أي أمر عادي بيمسك الترمنال لحد ما يخلص. [[&]] في آخر الأمر بيشغّله في الخلفية والترمنال يرجعلك على طول، و [[jobs]] بيوريك اللي شغال في الخلفية من الترمنال ده، كل واحد برقم بين أقواس مربعة.

[[fg]] (foreground) بيرجّع أمر من الخلفية قدامك، و [[fg %1]] الأمر رقم 1 بالظبط. ولو أمر شغال قدامك وعايز الترمنال: Ctrl+Z بيوقفه مؤقتًا (مش بيقفله)، وبعدين [[bg]] يكمّله في الخلفية. و Ctrl+C بيقفل الأمر اللي قدامك خالص.

و [[sleep 300]] في المثال أمر بيستنى ٣٠٠ ثانية ومبيعملش حاجة، مثالي للتجربة. وخلي بالك: اللي في الخلفية بيقفل لما تقفل الترمنال؛ عشان يفضل شغال شوف [[nohup]].`,
          example: R`sleep 300 &
jobs
fg %1`,
          try: "شغّل [[sleep 300]]، اضغط Ctrl+Z، اكتب [[bg]] ثم [[jobs]] ثم [[fg]] ثم Ctrl+C.",
          ref: [
            { t: R`Bash manual: Job Control Basics`, url: "https://www.gnu.org/software/bash/manual/bash.html#Job-Control-Basics" },
            { t: R`Bash manual: Bourne Shell Builtins (ulimit)`, url: "https://www.gnu.org/software/bash/manual/bash.html#Bash-Builtins" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** شغّل [[sleep 600 &]] و [[sleep 601 &]]، واعرضهم بـ [[jobs -l]]، واقفل التاني بـ [[kill %2]]، واكتب [[jobs]] مرتين.`, done: R`[[jobs -l]] بيطلّع سطرين [1] و [2] وجنب كل واحد PID وكلمة Running. بعد [[kill %2]] الـ [2] بيختفي من [[jobs]] ومبيفضلش غير [1] (وفي الترمنال bash بيقولك مرة واحدة إن [2] بقى Terminated).`, sol: R`~~~bash
sleep 600 &
sleep 601 &
jobs -l
kill %2
jobs
jobs
~~~

~~~text الناتج (shell تفاعلي)
[1] 266
[2] 267
[1]-   266 Running                 sleep 600 &
[2]+   267 Running                 sleep 601 &
[1]-  Running                 sleep 600 &
[2]+  Terminated              sleep 601
[1]+  Running                 sleep 600 &
~~~

**ليه كده:** [[%2]] = الشغلانة رقم 2 في الشيل ده (غير الـ PID). [[+]] الحالية (اللي [[fg]] لوحده هيرجّعها) و [[-]] اللي قبلها. أول [[jobs]] بعد الـ kill بيبلّغك مرة واحدة إن [2] بقت Terminated، والتاني مبقاش فيه غير [1] وبقت هي الـ [[+]].

**الغلطة الشائعة:** [[kill %1]] في سكربت: الـ job control مقفول في السكربتات افتراضيًا، فاستخدم [[$!]].` },
            { lvl: 'تطبيق', t: R`**محاكاة:** انت جوه [[less /etc/services]] (أو [[nano notes.txt]]) ومحتاج أمر سريع من غير ما تقفل: دوس Ctrl+Z، شغّل [[ls]] و [[jobs]]، وارجع بـ [[fg]].`, done: R`بعد Ctrl+Z [[jobs]] بيطلّع [1]+ وكلمة Stopped واسم البرنامج. [[fg]] بيرجّعك لنفس المكان اللي كنت فيه في الملف، ولما تخرج منه [[jobs]] بيطلع فاضي.`, sol: R`~~~bash
less /etc/services
# جوه less: /http ثم Ctrl+Z
ls /
jobs
fg
# جوه less تاني: q
jobs
~~~

~~~text الناتج (shell تفاعلي في pseudo-terminal، الضغطات اتبعتت من سكربت)
[1]+  Stopped                 less /etc/services
bin   etc   lib  ...
[1]+  Stopped                 less /etc/services
less /etc/services
...
(نفس الشاشة اللي كنت فيها)
$ jobs
$
~~~

**ليه كده:** Ctrl+Z بيبعت TSTP: البرنامج بيتجمّد في مكانه والشيل بيرجعلك. [[fg]] بيبعتله CONT ويرجّعه قدامك بنفس الحالة (نفس الصفحة في less). ولما خرجت بـ [[q]]، [[jobs]] بقى فاضي.

**الغلطة الشائعة:** تدوس Ctrl+Z وتفتكرها قفلت البرنامج، وتفتح نسخة تانية. البرنامج لسه موجود Stopped، وفي nano هيقولك الملف مفتوح في مكان تاني لما تفتحه. [[jobs]] قبل ما تقفل الترمنال.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[help disown]] اعرف إزاي تفصل شغلانة عن الشيل عشان قفل الترمنال ميقتلهاش من غير ما تكون شغّلتها بـ nohup. جرّب: [[sleep 600 & disown]] وبعدين [[jobs]] و [[pgrep -a sleep]].`, done: R`[[jobs]] مطبعش حاجة (الشيل نسيها)، و [[pgrep -a sleep]] لسه فيه [[sleep 600]]. و [[disown -h]] بيسيبها في [[jobs]] بس مش بيبعتلها HUP. اقفلها بـ [[pkill -x sleep]] أو [[kill]] برقمها.`, sol: R`~~~bash
help disown | head -12
sleep 600 & disown
jobs
pgrep -a sleep
sleep 700 &
disown -h %1
jobs
pkill -x sleep
~~~

~~~text الناتج (shell تفاعلي)
disown: disown [-h] [-ar] [jobspec ... | pid ...]
    Remove jobs from current shell.
...
      -h	mark each JOBSPEC so that SIGHUP is not sent to the job if the
    		shell receives a SIGHUP
...
[1] 276
276 sleep 600
[1] 278
[1]+  Running                 sleep 700 &
[1]+  Terminated              sleep 700
~~~

**ليه كده:** لما الترمنال يتقفل، الشيل بيبعت HUP لكل الشغلانات اللي في الـ table بتاعه. [[disown]] بيشيلها من الـ table خالص ([[jobs]] فاضي، بس [[pgrep]] لسه لاقيها)، و [[disown -h]] بيسيبها في الـ table بس بيعلّمها «متبعتلهاش HUP».

**الغلطة الشائعة:** [[disown]] على برنامج بيكتب على الشاشة: بعد ما الترمنال يتقفل الكتابة بتفشل وممكن البرنامج يقع. حوّل الناتج لملف، أو استخدم [[nohup]] اللي بيعمل ده لوحده.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** شغّل ٣ شغلانات بالتوازي: [[(sleep 1; exit 3) &]] و [[(sleep 2) &]] و [[(sleep 3; exit 1) &]]. احفظ الـ PID بتاع كل واحدة من [[$!]] في متغير، واستنى كل واحدة بـ [[wait PID]] واطبع كودها، والكلام كله جوه [[time { ...; }]].`, done: R`الأكواد بتطلع 3 وبعدين 0 وبعدين 1، و [[time]] بيقول حوالي ٣ ثواني (قد أطول واحدة) مش ٦ (مجموعهم). ده نفس اللي بتعمله لما تشغّل كذا تست أو تحميل مع بعض وعايز تعرف مين فشل.`, sol: R`~~~bash
time {
  (sleep 1; exit 3) & p1=$!
  (sleep 2) & p2=$!
  (sleep 3; exit 1) & p3=$!
  wait $p1; echo "p1=$?"
  wait $p2; echo "p2=$?"
  wait $p3; echo "p3=$?"
}
~~~

~~~text الناتج
p1=3
p2=0
p3=1
real	0m3.002s
~~~

**ليه كده:** التلاتة بدأوا في نفس اللحظة، فالوقت = أطولهم (٣) مش مجموعهم (٦). [[wait PID]] بيستنى واحدة بعينها ويرجّع كودها، وحفظ [[$!]] بعد كل واحدة على طول ضروري لأن [[$!]] بيتغيّر مع كل [[&]].

**الغلطة الشائعة:** [[wait]] من غير أرقام في الآخر: بيستنى الكل بس بيرجّع 0 (حتى لو واحدة فشلت)، فمش هتعرف مين وقع.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** [[for h in a b c; do (sleep 1; echo "$h done") & done; echo "all done"]]: كنت عايز «all done» تطلع في الآخر. شغّله جوه [[time ( ... )]]، وصلّحه.`, done: R`[[all done]] طلعت الأول وبعدها [[b done]] و [[a done]] و [[c done]] (بترتيب مش ثابت)، و [[time]] قال حوالي 0 لأن السطر مستناش حد. بعد [[wait]] قبل [[echo "all done"]]: التلاتة الأول و [[all done]] في الآخر، والوقت حوالي ثانية واحدة (مش ٣: اشتغلوا مع بعض).`, sol: R`~~~bash
time ( for h in a b c; do (sleep 1; echo "$h done") & done; echo "all done" )
time ( for h in a b c; do (sleep 1; echo "$h done") & done; wait; echo "all done" )
~~~

~~~text الناتج
all done
real	0m0.001s
a done
b done
c done
a done
b done
c done
real	0m1.003s
all done
~~~

**ليه حصل كده:** اللوب بيشغّل التلاتة في الخلفية ويكمّل على طول، فـ [[echo "all done"]] اتنفذ في نفس اللحظة و [[time]] قال صفر، والتلاتة خلصوا بعدها. [[wait]] من غير arguments بيستنى كل الأولاد، فبقى الترتيب صح والوقت ثانية واحدة (اشتغلوا مع بعض). ترتيب [[a b c]] نفسه مش مضمون.

**الغلطة الشائعة:** سكربت deploy بيشغّل builds بالتوازي وبعدين ينسخ النتيجة من غير [[wait]]: بينسخ نص ملفات.` },
          ],
          deep: {
            why: "لو شغّلت أمر بياخد وقت، الترمنال بيفضل مشغول لحد ما يخلص. ساعات عايز تشغّل حاجة وتكمّل شغلك في نفس الترمنال.",
            how: R`الأمر العادي بيشتغل في «المقدمة» (foreground): ماسك الترمنال، وانت مستنيه.

[[&]] في آخر الأمر بتشغّله في «الخلفية» (background): الأمر بيشتغل، والترمنال بيرجعلك على طول. و [[jobs]] بيوريك اللي شغال في الخلفية، كل واحد برقم.

و Ctrl+Z بتعمل حاجة الناس بتتلخبط فيها: مش بتقفل الأمر ولا بتوديه الخلفية. بتوقفه مؤقتًا (pause)، يعني البرنامج متجمّد مش شغال. بعدها [[bg]] يكمّله في الخلفية، أو [[fg]] يرجّعه قدامك.

وحاجة مهمة: البرامج اللي في الخلفية لسه مربوطة بالترمنال ده. لو قفلت الترمنال (أو ssh اتقطع)، هتقفل معاه. عشان كده فيه [[nohup]] و tmux.`,
            when: "حاجة بسيطة وسريعة عايز تشغّلها وتكمّل. ولما تشغّل حاجة وتفتكر إنك محتاج الترمنال: Ctrl+Z وبعدين [[bg]].",
            mistakes: "إنك تعمل Ctrl+Z وتفتكر البرنامج قفل. هو لسه موجود ومتجمّد وماسك البورت بتاعه، فلما تشغّله تاني يقولك البورت مشغول. شوف [[jobs]]. وإنك تفتكر إن [[&]] كفاية عشان حاجة تفضل شغالة على السيرفر."
          },
          teach: R`## الفكرة

الشيل بيشغّل الأمر ويستناه يخلص قبل ما يرجعلك الـ prompt، ده اسمه foreground (المقدمة). [[&]] بيقوله «متستناش»: الأمر يشتغل في الـ background (الخلفية) والـ prompt يرجع على طول. الناتج تحت من bash تفاعلي جوه container أوبونتو 24.04، والـ prompt فيه [[$]].

---

## ١. [[sleep 300 &]]

[[sleep 300]] بيستنى ٣٠٠ ثانية ومبيعملش حاجة، و [[&]] في الآخر يوديه الخلفية:

~~~text الناتج
$ sleep 300 &
[1] 3310
$
~~~

- **[1]** رقم الـ **job**: رقم صغير خاص بالترمنال ده بس، بيبدأ من 1.
- [[3310]] الـ **PID**: رقم العملية على الجهاز كله (درس ps)، اللي [[kill]] العادي بيستخدمه.
- والـ prompt رجع على طول.

---

## ٢. [[jobs]]

~~~text الناتج
[1]+  Running                 sleep 300 &
~~~

| الحتة | معناها |
|---|---|
| **[1]** | رقم الـ job |
| [[+]] | الـ job «الحالي»: اللي [[fg]] و [[bg]] هيشتغلوا عليه لو مكتبتش رقم. ([[-]] اللي قبله) |
| [[Running]] | شغال. ([[Stopped]] يعني متجمّد) |
| [[sleep 300 &]] | الأمر |

و [[jobs -l]] بيزوّد الـ PID جنب الرقم.

---

## ٣. [[fg %1]]

[[fg]] (foreground) يرجّع الـ job قدامك، و [[%1]] معناها «job رقم 1» (الـ [[%]] بتفرّق رقم الـ job عن الـ PID):

~~~text الناتج
$ fg %1
sleep 300
^C
$ echo "rc=$?"
rc=130
~~~

[[fg]] طبع الأمر، والترمنال بقى مشغول بيه تاني. Ctrl+C (اللي ظاهرة [[^C]]) قفلته، والـ exit code [[130]] = 128 + 2 (إشارة INT، درس kill).

---

## Ctrl+Z و [[bg]]: نسيت تكتب [[&]]

شغّلت [[sleep 300]] من غير [[&]]، وبعدين Ctrl+Z:

~~~text الناتج
$ sleep 300
^Z
[1]+  Stopped                 sleep 300
$ bg
[1]+ sleep 300 &
$ jobs
[1]+  Running                 sleep 300 &
$ kill %1
$ jobs
[1]+  Terminated              sleep 300
~~~

1. Ctrl+Z **مش** بيقفل ولا بيودّي الخلفية: بيجمّد العملية ([[Stopped]]). موجودة وماسكة الرام والبورت، بس مش بتشتغل.
2. [[bg]] (background) بيصحّيها في الخلفية، والـ [[&]] ظهرت جنبها.
3. [[kill %1]]: [[kill]] بيفهم [[%1]] كمان، فمش محتاج تدوّر على الـ PID.
4. [[jobs]] بعدها قالك [[Terminated]] مرة أخيرة، وبعدين بيختفي.

---

## [[disown]] و [[ulimit]]

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ sleep 500 & sleep 501 & jobs
[1]-  Running                 sleep 500 &
[2]+  Running                 sleep 501 &
ali@lab:~/x$ disown %1; jobs; ps -o pid,cmd -C sleep
[2]+  Running                 sleep 501 &
    PID CMD
     86 sleep 500
     87 sleep 501
ali@lab:~/x$ disown -h %2; jobs
[2]+  Running                 sleep 501 &
ali@lab:~/x$ ulimit -n; ulimit -u; ulimit -a | head -5
1024
unlimited
real-time non-blocking time  (microseconds, -R) unlimited
core file size              (blocks, -c) 0
data seg size               (kbytes, -d) unlimited
scheduling priority                 (-e) 0
file size                   (blocks, -f) unlimited
ali@lab:~/x$ ulimit -S -n; ulimit -H -n
1024
1048576
ali@lab:~/x$ ulimit -S -n 64; ( for i in $(seq 70); do exec {fd}</dev/null || { echo "fail at $i"; break; }; done )
/tmp/lab.sh: redirection error: cannot duplicate fd: Too many open files
/tmp/lab.sh: line 1: /dev/null: Too many open files
fail at 55
ali@lab:~/x$ ulimit -S -n 1024; ulimit -S -n
1024
ali@lab:~/x$ ulimit -n 512; ulimit -S -n; ulimit -H -n; ulimit -n 1024; echo "exit=$?"
512
512
/tmp/lab.sh: line 1: ulimit: open files: cannot modify limit: Operation not permitted
exit=1
ali@lab:~/x$ ulimit -v 200000; xz -9 -c /dev/zero | head -c 10 > /dev/null; echo "exit=$__{PIPESTATUS[0]}"
xz: /dev/zero: Cannot allocate memory
exit=1
ali@lab:~/x$ kill %2 2>/dev/null; pkill sleep; jobs
[2]+  Terminated              sleep 501
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[disown %1]] | يشيل الـ job من جدول الشيل: اختفى من [[jobs]] بس لسه شغال ([[ps]] لسه شايف [[sleep 500]]). لما تقفل الترمنال الشيل مش هيبعتله SIGHUP. حل لما تنسى [[nohup]] وإنت مشغّل حاجة خلاص |
| [[disown -h %2]] | يفضل في [[jobs]] (تقدر تعمله [[fg]]) بس مش هياخد SIGHUP لما الشيل يقفل |
| [[ulimit -n]] | أقصى عدد ملفات مفتوحة للبروسيس (1024 هنا). كل اتصال شبكة كمان بيتحسب ملف، فسيرفر عليه زوار كتير بيقع بـ [[Too many open files]] |
| [[ulimit -a]] | كل الحدود مرة واحدة، وجنب كل واحد الـ flag بتاعه ([[-c]] و [[-f]]...) |
| [[ulimit -S -n]] و [[ulimit -H -n]] | soft = الحد الشغال دلوقتي، و hard = السقف. اليوزر العادي يقدر يحرك الـ soft لحد الـ hard |
| [[ulimit -S -n 64]] | قلّلنا الـ soft: اللوب فشل عند 55 لأن [[{fd}]] بيبدأ من 10، و 10 لحد 63 = 54 ملف، والـ 55 كان هيبقى رقم 64 |
| [[ulimit -n 512]] | من غير [[-S]] أو [[-H]] بيغيّر الاتنين. بعدها رجوع لـ 1024 = [[Operation not permitted]]: اليوزر العادي يقدر **ينزّل** الـ hard بس مايقدرش يرفعه. الرفع بيبقى من root أو [[LimitNOFILE=]] في systemd |
| [[ulimit -v 200000]] | أقصى ذاكرة (بالكيلوبايت). [[xz -9]] محتاج أكتر فطلع [[Cannot allocate memory]]. طريقة تجرّب بيها برنامجك لما الذاكرة تخلص |

الحدود دي على الشيل ده واللي يتشغّل منه بس، وبتروح لما تقفله.

## الخلاصة

| عايز | اعمل |
|---|---|
| شغّل في الخلفية | [[أمر &]] |
| شوف اللي في الخلفية | [[jobs]] |
| رجّعه قدامك | [[fg]] أو [[fg %رقم]] |
| جمّد اللي قدامك | Ctrl+Z |
| كمّل المتجمّد في الخلفية | [[bg]] |
| اقفل اللي قدامك | Ctrl+C |
| اقفل job | [[kill %رقم]] |

الـ jobs خاصة بالترمنال اللي هي فيه: ترمنال تاني [[jobs]] فيه فاضي، ولو قفلت الترمنال، اللي في الخلفية بيتقفل معاه (درس nohup). وعلى الماك نفس الكلام بالظبط في bash و zsh.`,
          lines: [
            "[[&]] في الآخر: شغّل الأمر في الخلفية وارجعلي الترمنال فاضي.",
            "اعرض البرامج اللي في الخلفية.",
            "foreground: هات البرنامج رقم ١ قدامي تاني."
          ],
          sol: R`Ctrl+Z بيطبع [[[1]+  Stopped                 sleep 300]]. [[bg]] بيطبع [[[1]+ sleep 300 &]] ويكمّله في الخلفية. [[jobs]] بيطبع [[[1]+  Running                 sleep 300 &]]. [[fg]] بيطبع [[sleep 300]] ويرجّعه قدامك، و Ctrl+C يوقفه ([[echo $?]] بعدها = 130).

الفرق المهم: بعد Ctrl+Z العملية واقفة مش شغالة (Stopped)، و [[bg]] هو اللي بيخليها تكمّل. ولو [[jobs]] مطبعش حاجة يبقى انت في ترمنال تاني، لأن الـ jobs خاصة بكل شيل لوحده.`
        },
        {
          cmd: "nohup",
          title: "خلّي الأمر شغال بعد ما تقفل",
          desc: R`لما تقفل الترمنال أو جلسة ssh تتقطع، كل البرامج اللي شغّلتها منه بتقفل معاه. [[nohup]] (من no hang up) بيشغّل البرنامج بحيث يتجاهل إشارة القفل دي، فيفضل شغال.

في المثال: [[> out.log 2>&1]] الناتج والأخطاء يروحوا لملف بدل الشاشة (لو محددتش، nohup بيكتب في [[nohup.out]])، و [[&]] في الآخر بيشغّله في الخلفية عشان الترمنال يرجعلك.

بس nohup مش بيرجّع التطبيق لو وقع ولا لو السيرفر عمل restart. للتطبيقات الحقيقية استخدم [[pm2]] لتطبيقات Node: [[pm2 start server.js --name api]] بيشغّله باسم ويرجّعه لو وقع، و [[pm2 logs api]] بيعرض لوجاته. أو systemd أو Docker.`,
          example: R`nohup node server.js > out.log 2>&1 &
pm2 start server.js --name api
pm2 logs api`,
          try: "شغّل حاجة بـ nohup، اقفل الترمنال وافتح واحد جديد، وتأكد إنها لسه شغالة بـ [[ps aux | grep]].",
          ref: [
            { t: R`nohup(1)`, url: "https://man7.org/linux/man-pages/man1/nohup.1.html" },
          ],
          pre: [
            { to: "bash/& و jobs و fg", why: R`nohup بيكمّل اللي & بيبدأه` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في ترمنال عادي شغّل [[nohup sleep 600 &]] من غير أي تحويل، واقرا الرسالة اللي طلعت، وبعدين [[ls nohup.out]].`, done: R`بتطلع رسالة آخرها [[appending output to 'nohup.out']] (وفي ترمنال حقيقي قبلها [[ignoring input]])، والملف [[nohup.out]] اتعمل في الفولدر اللي انت فيه. ولو حوّلت الناتج بنفسك ([[> out.log 2>&1]]) الرسالة دي مبتطلعش.`, sol: R`~~~bash
nohup sleep 600 &
ls nohup.out
nohup sleep 1 > out.log 2>&1; ls
~~~

~~~text الناتج (shell تفاعلي)
[1] 315
nohup: ignoring input and appending output to 'nohup.out'
nohup.out
nohup.out
out.log
~~~

**ليه كده:** nohup لقى الـ stdin ترمنال فقفله ([[ignoring input]])، ولقى الـ stdout ترمنال فحوّله لـ [[nohup.out]] في الفولدر الحالي. في الأمر التاني الناتج متحوّل لملف بإيدك، فمطبعش رسالة ومعملش [[nohup.out]] جديد (اللي ظاهر من الأمر الأول).

**الغلطة الشائعة:** [[nohup.out]] بيكبر من غير حدود على السيرفر لأن محدش واخد باله إنه موجود. حوّل الناتج بنفسك لملف معروف.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** في فولدر فيه [[index.html]] شغّل سيرفر صغير بـ [[nohup python3 -m http.server 8000 > server.log 2>&1 &]]، واقفل الترمنال خالص، وافتح واحد جديد.`, done: R`[[curl -sI http://127.0.0.1:8000 | head -1]] بيطبع [[HTTP/1.0 200 OK]]، و [[server.log]] فيه سطر [[HEAD / HTTP/1.1]] و 200 من الطلب ده، يعني السيرفر عاش بعد ما الترمنال اتقفل.`, sol: R`~~~bash
echo '<h1>hi</h1>' > index.html
nohup python3 -m http.server 8000 > server.log 2>&1 &
exit
# من ترمنال جديد:
curl -sI http://127.0.0.1:8000 | head -1
cat server.log
pgrep -af http.server
~~~

~~~text الناتج
HTTP/1.0 200 OK
nohup: ignoring input
127.0.0.1 - - [23/Dec/2026 10:31:00] "HEAD / HTTP/1.1" 200 -
323 python3 -m http.server 8000
~~~

**ليه كده:** nohup بيخلي البرنامج يتجاهل HUP اللي بيوصل لما الترمنال يتقفل، فالسيرفر كمّل بعد ما الشيل خرج. [[server.log]] فيه رسالة nohup نفسها (الـ stderr متحوّل) وسطر الطلب. (الشيل الأول كان pseudo-terminal في الـ lab واتقفل بـ [[exit]].)

**الغلطة الشائعة:** تعتمد على nohup لتطبيق production: لو الجهاز عمل reboot أو التطبيق وقع، محدش هيشغّله تاني. ده شغل systemd (آخر درس في الوحدة).` },
            { lvl: 'تطبيق', t: R`**محاكاة:** أداتك بتقطع أي أمر بعد وقت معيّن. مثّلها بـ [[timeout 3]]: [[timeout 3 bash -c 'sleep 6; echo Built'; echo $?]]. وبعدين نفس الشغلانة منفصلة: [[( nohup bash -c 'sleep 6; echo Built' > build.log 2>&1 & )]]، واستنى بـ [[until tail -2 build.log | grep -q Built; do sleep 1; done]].`, done: R`الأولى اتقطعت بعد ٣ ثواني و [[$?]] طبع 124 ومفيش [[Built]]. التانية رجعتلك في أقل من ثانية، والحلقة خلصت بعد حوالي ٦ ثواني و [[cat build.log]] فيه [[Built]]: ولا أمر لوحده عدّى الحد. القسم «٤» في الشرح بيعمل نفس الكلام على سيرفر بـ ssh.`, sol: R`~~~bash
timeout 3 bash -c 'sleep 6; echo Built'; echo $?
time ( nohup bash -c 'sleep 6; echo Built' > build.log 2>&1 & )
time (until tail -2 build.log | grep -q Built; do sleep 1; done)
cat build.log
~~~

~~~text الناتج
124
real	0m0.000s
real	0m6.019s
Built
~~~

**ليه كده:** [[timeout 3]] بيقتل الأمر بعد ٣ ثواني، و 124 = كوده لما الوقت خلص. الأقواس حوالين [[nohup ... &]] بتشغّله في subshell بيخرج على طول، فالشغلانة اتبنّت ومش مربوطة بأي أمر بيستنى. واللوب بيسأل كل ثانية لحد ما [[Built]] تظهر: كل أمر لوحده قصير، فمفيش حاجة بتعدّي حد الـ ٣ ثواني.

**الغلطة الشائعة:** [[until grep -q Built build.log]] من غير حد أقصى: لو الـ build وقع، اللوب هيفضل للأبد. زوّد عداد ([[for i in $(seq 60)]]) أو اقرا الـ error كمان.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربتين: [[start-bg.sh]] بيشغّل السيرفر بـ nohup ويكتب [[$!]] في [[app.pid]]، ولو الملف موجود والرقم اللي فيه لسه عايش ([[kill -0]]) يقول «شغال بالفعل» ومبيشغّلش نسخة تانية. و [[stop-bg.sh]] بيقفله ويمسح الملف.`, done: R`تشغيل [[start-bg.sh]] مرتين ورا بعض: [[cat app.pid]] نفس الرقم و [[pgrep -fc http.server]] بيطبع 1. بعد [[stop-bg.sh]]: [[app.pid]] مش موجود، و [[curl -s http://127.0.0.1:8000; echo $?]] بيطبع 7 (مفيش حد بيسمع على البورت).`, sol: R`~~~bash start-bg.sh
#!/usr/bin/env bash
# start-bg.sh: يشغّل السيرفر في الخلفية مرة واحدة بس
pidfile=app.pid
if [ -f "$pidfile" ] && kill -0 "$(cat "$pidfile")" 2>/dev/null; then
  echo "شغال بالفعل: $(cat "$pidfile")"
  exit 0
fi
nohup python3 -m http.server 8000 > server.log 2>&1 &
echo $! > "$pidfile"
echo "اشتغل: $!"
~~~

~~~bash stop-bg.sh
#!/usr/bin/env bash
# stop-bg.sh: يقفل السيرفر ويمسح ملف الرقم
pidfile=app.pid
[ -f "$pidfile" ] || { echo "مش شغال"; exit 0; }
kill "$(cat "$pidfile")" 2>/dev/null || true
rm -f "$pidfile"
echo "اتقفل"
~~~

~~~text الناتج
$ bash start-bg.sh
اشتغل: 372
$ bash start-bg.sh
شغال بالفعل: 372
$ cat app.pid
372
$ pgrep -fc http.server
1
$ curl -sI http://127.0.0.1:8000 | head -1
HTTP/1.0 200 OK
$ bash stop-bg.sh
اتقفل
$ ls app.pid
ls: cannot access 'app.pid': No such file or directory
$ curl -s http://127.0.0.1:8000; echo $?
7
~~~

**ليه كده:** الشرط الأول بيتأكد من حاجتين: الملف موجود **و** الرقم اللي فيه لسه عايش. لو الجهاز عمل reboot الملف ممكن يفضل والرقم بقى لعملية تانية أو مفيش، فـ [[kill -0]] بيكشف ده. و 7 من curl = [[Failed to connect]] (مفيش حد بيسمع). و [[shellcheck]] على الاتنين مطلّعش ملاحظات.

**الغلطة الشائعة:** تكتفي بـ «[ -f app.pid ]»: بعد أي crash الملف بيفضل، والسكربت يقول «شغال» على طول ومبيشغّلش حاجة.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[nohup --help]] اعرف nohup بيعمل إيه في الـ stdin والـ stdout لوحده، وإمتى بيكتب في [[$HOME/nohup.out]] بدل الفولدر الحالي.`, done: R`النص: [[If standard input is a terminal, redirect it from an unreadable file.]] و [[If standard output is a terminal, append output to 'nohup.out' if possible, '$HOME/nohup.out' otherwise.]] يعني لو مش قادر يكتب في الفولدر الحالي بيروح للـ home. ولما الناتج مش ترمنال (حوّلته انت) مبيعملش [[nohup.out]] خالص: [[nohup true; ls nohup.out]] من سكربت بيقول [[No such file or directory]].`, sol: R`~~~bash
nohup --help | head -12
bash -c 'nohup true; ls nohup.out; echo $?'
~~~

~~~text الناتج
Usage: nohup COMMAND [ARG]...
  or:  nohup OPTION
Run COMMAND, ignoring hangup signals.

      --help        display this help and exit
      --version     output version information and exit

If standard input is a terminal, redirect it from an unreadable file.
If standard output is a terminal, append output to 'nohup.out' if possible,
'$HOME/nohup.out' otherwise.
If standard error is a terminal, redirect it to standard output.
To save output to FILE, use 'nohup COMMAND > FILE'.
ls: cannot access 'nohup.out': No such file or directory
2
~~~

**ليه كده:** nohup بيلمس الحاجات اللي **ترمنال** بس: الـ stdin بيتقفل، والـ stdout بيروح لـ [[nohup.out]] في الفولدر الحالي، ولو مش قادر يكتب فيه (مثلًا [[/]] كيوزر عادي) بيروح للـ home. في الأمر التاني الـ stdout مش ترمنال (الـ lab بيشغّل الأوامر من غير ترمنال)، فمعملش ملف.

**الغلطة الشائعة:** تدوّر على [[nohup.out]] في الفولدر اللي كنت فيه ومتلاقيهوش، وهو في [[~]] لأن الفولدر مكانش بيتكتب فيه.` },
          ],
          mac: ["both", "pm2 شغال على الاتنين، بس systemd لينكس بس."],
          deep: {
            why: "لما تقفل الترمنال أو الـ ssh يتقطع، كل البرامج اللي شغّلتها منه بتقفل. [[nohup]] بيمنع ده.",
            how: R`لما الترمنال يتقفل، النظام بيبعت لكل البرامج اللي شغالة منه إشارة اسمها HUP (من hang up، يعني «السكة اتقفلت»)، والبرامج بتقفل لما تستلمها.

[[nohup]] (من no hang up) بيشغّل البرنامج بحيث يتجاهل الإشارة دي، فيفضل شغال. وبما إن مفيش ترمنال يطلع فيه الكلام، بيحفظ الناتج في ملف اسمه [[nohup.out]]، أو في الملف اللي انت تحدده. ومعاه [[&]] عشان يشتغل في الخلفية.

بس nohup بيحل مشكلة واحدة. لو التطبيق وقع بسبب error، أو السيرفر عمل ريستارت، التطبيق مش هيرجع. عشان كده للتطبيقات الحقيقية فيه أدوات مخصوصة: [[pm2]] لتطبيقات Node (بيرجّعها لو وقعت ويشغّلها مع السيرفر)، أو systemd أو Docker.`,
            when: "مهمة طويلة بتشغّلها مرة واحدة على السيرفر، زي باك أب كبير أو script استيراد داتا. وحتى هنا tmux غالبًا أحسن، لأنك تقدر ترجعلها وتشوفها.",
            mistakes: "استخدامه لتشغيل موقعك في الإنتاج. أول ما يوقع مش هيقوم لوحده، وممكن تقعد ساعات مش واخد بالك. ونسيان [[&]] فالترمنال يفضل مشغول."
          },
          teach: R`## الفكرة

لما الترمنال يتقفل (أو ssh يتقطع)، الشيل بيبعت لكل البرامج اللي شغّلها إشارة **HUP** (hang up = «السكة اتقفلت»)، والبرنامج العادي بيقفل لما تيجيله. [[nohup]] (no hang up) بيشغّل البرنامج وهو بيتجاهل الإشارة دي. اتجرب في container أوبونتو 24.04.

---

## التجربة: ٣ عمليات والترمنال يتقفل

في bash تفاعلي شغّلت التلاتة، وبعدين بعت HUP للشيل نفسه (ده اللي بيحصل لما تقفل نافذة الترمنال):

~~~text الناتج
$ sleep 600 &
[1] 3343
$ nohup sleep 601 > out.log 2>&1 &
[2] 3344
$ nohup sleep 602 &
[3] 3345
$ nohup: ignoring input and appending output to 'nohup.out'
$ Hangup
~~~

ومن ترمنال تاني بعدها:

~~~text الناتج: ps -o pid,cmd -C sleep
  PID CMD
 3343 [sleep] <defunct>
 3344 sleep 601
 3345 sleep 602
~~~

[[-C sleep]] (command) العمليات اللي اسمها sleep بس، و [[-o pid,cmd]] الأعمدة دي بس. اللي من غير nohup مات ([[defunct]] يعني خلص ومستني حد ينضّفه)، والاتنين بتوع nohup لسه شغالين.

---

## ١. [[nohup node server.js > out.log 2>&1 &]]

نفكّه بالترتيب:

| الحتة | معناها |
|---|---|
| [[nohup]] | شغّل اللي بعدي وهو بيتجاهل HUP |
| [[node server.js]] | البرنامج نفسه |
| [[> out.log]] | الناتج العادي (stdout) يروح الملف بدل الشاشة |
| [[2>&1]] | والأخطاء (stream 2) تروح مكان ما 1 رايح، يعني نفس الملف (درس 2>&1) |
| [[&]] | في الخلفية، عشان الترمنال يرجعلك |

جربته بسيرفر node صغير بيطبع [[listening on 3000]]:

~~~text الناتج: cat out.log
listening on 3000
~~~

### ولو منسيتش التوجيه؟

السطر التالت في التجربة ([[nohup sleep 602 &]]) طبع [[nohup: ignoring input and appending output to 'nohup.out']]: لما الناتج رايح لترمنال، nohup بيحوّله لوحده لملف [[nohup.out]] في الفولدر الحالي، لأن الترمنال هيتقفل ومش هيبقى فيه مكان يطلع فيه الكلام.

---

## ٢. [[pm2 start server.js --name api]]

nohup بيحل مشكلة واحدة: قفل الترمنال. لكن لو التطبيق وقع بـ error أو السيرفر عمل restart، محدش هيشغّله تاني. [[pm2]] (process manager لـ Node، بيتسطب بـ [[npm install -g pm2]]) بيشغّله ويراقبه ويرجّعه لو وقع. و [[--name api]] اسم تنادي بيه بدل الرقم:

~~~text الناتج (pm2 7.0.4)
[PM2] Starting /app/server.js in fork_mode (1 instance)
[PM2] Done.
┌────┬────────┬───────────┬──────────┬────────┬──────┬───────────┬──────────┐
│ id │ name   │ mode      │ pid      │ uptime │ ↺    │ status    │ mem      │
│ 0  │ api    │ fork      │ 10046    │ 0s     │ 0    │ online    │ 13.8mb   │
└────┴────────┴───────────┴──────────┴────────┴──────┴───────────┴──────────┘
~~~

(الجدول الحقيقي فيه أعمدة أكتر، شلت منها للعرض.) [[status online]] شغال، و [[↺]] عدد المرات اللي اتعمله restart.

---

## ٣. [[pm2 logs api]]

بيعرض آخر سطور اللوج وبيفضل متابع (Ctrl+C للخروج):

~~~text الناتج
[TAILING] Tailing last 5 lines for [api] process (change the value with --lines option)
/root/.pm2/logs/api-error.log last 5 lines:
/root/.pm2/logs/api-out.log last 5 lines:
0|api      | listening on 3000
~~~

pm2 بيحفظ ملفين لكل تطبيق في [[~/.pm2/logs]]: [[-out.log]] للناتج و [[-error.log]] للأخطاء. و [[0|api]] رقم التطبيق واسمه قدام كل سطر.

---

## ٤. خطوة لازم تخلص في وقت محدد: ابدأها منفصلة واسأل عليها

أدوات كتير بتحط حد زمني لكل أمر لوحده: خطوة في CI ليها [[timeout-minutes]]، وأداة أتمتة (أو agent) بتقطع أي أمر بعد دقيقتين مثلًا، و [[timeout]] في سكربتك. لو بيلد على السيرفر بياخد أكتر من الحد ده وانت مشغّله جوه أمر [[ssh]] واحد، الأمر هيتقطع في النص.

اتجرب في lab: كونتينرين ubuntu:24.04 على شبكة docker لوحدهم، [[lab-ci]] بيتصل بـ [[lab-web]] بـ ssh كيوزر [[deploy]]، وعلى [[lab-web]] بيلد وهمي بياخد ١٢ ثانية:

~~~bash build.sh (على lab-web)
#!/usr/bin/env bash
# بيلد وهمي: بيقرا المصدر في الأول، وبياخد وقت، وبيكتب الناتج في الآخر
v=$(cat src/version.txt)
echo "Building $v ..."
sleep 12
mkdir -p dist && echo "$v" > dist/version.txt
echo "Built $v"
~~~

### العرض: الأمر اتقطع والبيلد مكمّل من وراك

[[timeout 5]] هنا بيمثّل حد الأداة (٥ ثواني بدل دقيقتين عشان التجربة متطولش):

~~~text الناتج: timeout 5 ssh lab-web 'bash build.sh'; echo "exit=$?"
Building v1 ...
exit=124
~~~

124 معناها إن [[timeout]] قطع الأمر. بس على السيرفر:

~~~text الناتج: ssh lab-web 'pgrep -af build.sh | head -1'
4382 bash build.sh
~~~

([[head -1]] لأن [[pgrep -f]] بيلاقي كمان الشيل اللي ssh فتحه، لأن سطر أوامره نفسه فيه كلمة build.sh.)

البيلد لسه شغال، وانت فقدت ناتجه ومش هتعرف خلص ولا فشل. ولو جرّبت تشغّله تاني دلوقتي هيبقى فيه بيلدين شغالين فوق بعض.

### الحل: ابدأه منفصل وارجع على طول

~~~bash
ssh lab-web '( nohup bash build.sh > build.log 2>&1 & )'
~~~

| الحتة | ليه |
|---|---|
| [[nohup]] | لو جلسة ssh اتقفلت، البيلد ميموتش معاها |
| [[> build.log 2>&1]] | **أهم حتة**: الناتج يروح ملف تقراه بعدين. من غيرها الشغلانة بتفضل ماسكة الـ stdout بتاع ssh، و ssh يفضل مستني: [[ssh lab-web 'nohup sleep 6 &']] قعد 6.205 ثانية مع إن فيه [[&]] |
| [[&]] | في الخلفية، فالشيل اللي على السيرفر يخلص على طول |
| [[( ... )]] | shell فرعي بيولّد الشغلانة ويخلص، فالشغلانة بتتفصل عن الشيل بتاع جلسة ssh من أول لحظة |

~~~text الناتج: time ssh lab-web '( nohup bash build.sh > build.log 2>&1 & )'
real	0m0.207s
~~~

### اسأل عليه بحلقة قصيرة منفصلة

~~~bash
until ssh lab-web 'tail -2 build.log | grep -q Built'; do sleep 10; done
~~~

كل لفة اتصال ssh صغير بياخد أقل من ثانية: [[tail -2]] آخر سطرين في اللوج، و [[grep -q]] بيرجع 0 لو لقى [[Built]] فـ [[until]] بيقف. ولو الحلقة نفسها هتعدّي حد الأداة، شغّلها على دفعات (مثلًا [[for i in $(seq 6)]] بدل [[until]]) وكرّرها لحد ما تلاقي الكلمة. ولو البيلد ممكن يفشل خلّي الشرط يقف على كلمة الفشل كمان ([[grep -qE 'Built|ERROR']])، وإلا الحلقة هتلف للأبد.

~~~text الناتج: الحلقة وبعدها cat build.log
real	0m9.829s
Building v1 ...
Built v1
~~~

### الفخ: عدّلت المصدر والبيلد شغال

في نفس التجربة، بعد ما البيلد بدأ بثانيتين عدّلت [[src/version.txt]] لـ v2:

~~~text الناتج: ssh lab-web 'grep -H . src/version.txt dist/version.txt'
src/version.txt:v2
dist/version.txt:v1
~~~

البيلد قرا المصدر في أوله وطلّع v1، رغم إن الملف دلوقتي v2. وده بيحصل في البيلد الحقيقي كمان (زي [[docker build]] اللي بياخد نسخة من الملفات أول ما يبدأ). الحل إنك تعيد البيلد بعد آخر تعديل (الـ cache بيخليه أسرع)، وتتأكد مرتين: [[grep]] على المصدر، وبعدين على الناتج نفسه (أو الصفحة بعد النشر). بعد إعادة البيلد الاتنين بقوا [[v2]].

### نفس الفكرة في أماكن تانية

- خطوة CI ليها حد زمني: لو تقدر تزوّد الحد ده أبسط حل. الفصل والسؤال لما الحد ثابت.
- أداة بتقطع الأمر الواحد بعد دقيقتين: أي حاجة أطول تبدأها منفصلة بلوج، وتسأل عليها بأوامر قصيرة.
- بدايل: [[tmux new -d]] أو [[systemd-run --unit]] بيعملوا نفس الفصل ومعاهم إدارة أحسن، بس محتاجين يبقوا متسطّبين أو صلاحية root، و [[nohup]] موجود في كل مكان.

---

## الخلاصة

| الموقف | الأداة |
|---|---|
| أمر طويل مرة واحدة وهتقفل الترمنال | [[nohup أمر > ملف 2>&1 &]] |
| خطوة أطول من حد الأداة أو الـ CI | [[( nohup أمر > ملف 2>&1 & )]] وبعدين حلقة [[until]] قصيرة تسأل على اللوج |
| تطبيق Node لازم يفضل شغال | [[pm2 start ملف --name اسم]] |
| أي خدمة على السيرفر | systemd (درس systemctl) أو Docker |

وعلى الماك [[nohup]] و pm2 نفس الكلام، بس مفيش systemd (هناك launchd).`,
          lines: [
            "شغّل السيرفر في الخلفية ([[&]])، وفضّله شغال حتى لو قفلت الترمنال ([[nohup]])، والناتج والأخطاء في out.log.",
            "الطريقة الأحسن: [[pm2]] يشغّل التطبيق ويرجّعه لو وقع. [[--name api]] اسم تنادي بيه.",
            "اعرض اللوجات بتاعة التطبيق اللي اسمه api."
          ],
          sol: R`[[nohup sleep 600 > out.log 2>&1 &]] بيطبع رقم الـ job والـ PID زي [[[1] 12345]]. اقفل الترمنال، وافتح واحد جديد و [[ps aux | grep [s]leep]]: هتلاقي [[sleep 600]] لسه شغال بنفس الـ PID، لأن nohup خلاه يتجاهل إشارة SIGHUP اللي بتتبعت لما الترمنال يتقفل.

من غير nohup العملية بتموت مع الترمنال. ولو كتبت [[nohup]] من غير [[> out.log]]، هيعمل ملف [[nohup.out]] ويكتب فيه. ونضّف وراك بـ [[kill 12345]]. وعلى سيرفر حقيقي استخدم pm2 أو systemd بدل nohup، عشان التطبيق يرجع يشتغل لوحده لو وقع أو السيرفر عمل restart.`
        },
        {
          cmd: "systemctl",
          title: "تحكم في خدمات السيرفر",
          desc: R`الخدمات (services) برامج لازم تفضل شغالة على السيرفر طول الوقت، زي Nginx و Docker و SSH، و [[systemctl]] هو اللي بيديرهم. [[status]] شغالة ولا واقفة، و [[start]] و [[stop]] و [[restart]]، و [[reload]] تقرا الإعدادات من جديد من غير ما تقطع الزوار.

[[enable]] بتخلي الخدمة تشتغل لوحدها مع كل تشغيل للسيرفر، بس مش بتشغّلها دلوقتي (لده [[enable --now]]). و [[nginx -t]] بيختبر إعدادات Nginx، فـ [[nginx -t && systemctl reload nginx]] مش هيطبّق إعدادات فيها غلطة توقّع الموقع.

[[journalctl -u nginx]] لوجات خدمة معينة: [[-n 50]] آخر ٥٠ سطر، و [[-f]] فضّل متابع لايف. ده لينكس بس، مش موجود على الماك.`,
          example: R`sudo systemctl status nginx
sudo nginx -t && sudo systemctl reload nginx
sudo systemctl enable docker
journalctl -u nginx -n 50 -f`,
          try: "على سيرفرك شوف status بتاع nginx و docker، واعرض آخر 20 سطر لوج لكل واحد.",
          ref: [
            { t: R`systemctl(1)`, url: "https://man7.org/linux/man-pages/man1/systemctl.1.html" },
            { t: R`journalctl(1)`, url: "https://man7.org/linux/man-pages/man1/journalctl.1.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`اعرض الخدمات الشغالة بـ [[systemctl list-units --type=service --state=running]]، واسأل عن خدمة واحدة بـ [[systemctl is-active cron]] و [[systemctl is-enabled cron]].`, done: R`كل سؤال بيرد بكلمة واحدة ([[active]] أو [[inactive]]، و [[enabled]] أو [[disabled]])، و [[echo $?]] بعد [[is-active]] بيطبع 0 لو الخدمة شغالة وغير صفر لو لأ، فتقدر تحطه في [[if]] على طول.`, sol: R`~~~bash
systemctl list-units --type=service --state=running --no-pager
systemctl is-active cron; echo $?
systemctl is-enabled cron
systemctl is-active nosuch; echo $?
~~~

~~~text الناتج (container أوبونتو 24.04 شغال بـ systemd)
  UNIT                     LOAD   ACTIVE SUB     DESCRIPTION
  cron.service             loaded active running Regular background program processing daemon
  dbus.service             loaded active running D-Bus System Message Bus
  getty@tty1.service       loaded active running Getty on tty1
  systemd-journald.service loaded active running Journal Service
  systemd-logind.service   loaded active running User Login Management
...
5 loaded units listed.
active
0
enabled
inactive
4
~~~

**ليه كده:** [[is-active]] شغالة دلوقتي، و [[is-enabled]] هتشتغل مع الـ boot: حاجتين مختلفتين. الكود 0 لو active، وغير كده رقم تاني (4 لخدمة مش موجودة أصلًا)، فـ [[if systemctl is-active --quiet cron; then]] على طول. [[--no-pager]] عشان ميفتحش less في السكربت.

**الغلطة الشائعة:** تعمل [[systemctl start]] وتنسى [[enable]]: الخدمة شغالة لحد أول reboot وبعدها مش هتقوم.` },
            { lvl: 'تطبيق', t: R`اعمل خدمة بتاعتك: [[/etc/systemd/system/lab-http.service]] بتشغّل [[python3 -m http.server 8080]] من فولدر فيه [[index.html]]، وفيها [[Restart=on-failure]] و [[RestartSec=2]]. وبعدين [[sudo systemctl daemon-reload]] و [[sudo systemctl enable --now lab-http]].`, done: R`[[systemctl status lab-http]] فيه [[active (running)]]، و [[curl -sI http://127.0.0.1:8080 | head -1]] بيرد 200. ولو قتلتها بـ [[sudo kill -9 $(systemctl show -p MainPID --value lab-http)]] بترجع لوحدها بعد ثانيتين بـ PID تاني، و [[journalctl -u lab-http -n 5]] فيه سطور الوقوع والرجوع.`, sol: R`~~~ini /etc/systemd/system/lab-http.service
[Unit]
Description=Lab static site
After=network.target

[Service]
User=ali
WorkingDirectory=/home/ali/lab/site
ExecStart=/usr/bin/python3 -m http.server 8080
Restart=on-failure
RestartSec=2

[Install]
WantedBy=multi-user.target
~~~

~~~bash
sudo systemctl daemon-reload
sudo systemctl enable --now lab-http
systemctl status lab-http --no-pager | head -12
curl -sI http://127.0.0.1:8080 | head -1
P1=$(systemctl show -p MainPID --value lab-http); echo $P1
sudo kill -9 $P1
sleep 3
systemctl show -p MainPID --value lab-http
sudo journalctl -u lab-http -n 8 --no-pager
~~~

~~~text الناتج
Created symlink /etc/systemd/system/multi-user.target.wants/lab-http.service → /etc/systemd/system/lab-http.service.
● lab-http.service - Lab static site
     Loaded: loaded (/etc/systemd/system/lab-http.service; enabled; preset: enabled)
     Active: active (running) since Wed 2026-12-23 10:31:22 UTC; 1s ago
   Main PID: 465 (python3)
...
HTTP/1.0 200 OK
465
481
Dec 23 10:31:23 lab systemd[1]: lab-http.service: Main process exited, code=killed, status=9/KILL
Dec 23 10:31:23 lab systemd[1]: lab-http.service: Failed with result 'signal'.
Dec 23 10:31:25 lab systemd[1]: lab-http.service: Scheduled restart job, restart counter is at 1.
Dec 23 10:31:25 lab systemd[1]: Started lab-http.service - Lab static site.
~~~

**ليه كده:** [[daemon-reload]] بيخلي systemd يقرا الملف الجديد. [[enable --now]] = enable (لينك في [[multi-user.target.wants]] عشان يقوم مع الـ boot) + start. [[Restart=on-failure]] + [[RestartSec=2]]: لما مات بـ KILL (فشل) رجع بعد ثانيتين برقم جديد (465 → 481)، واللوج بيقول القصة كلها.

**فخ اتلقى في التجربة (اتجرّب):** [[journalctl -u lab-http]] كيوزر عادي طلّع سطر واحد بس (سطر البرنامج نفسه) ومعاه [[Hint: You are currently not seeing messages from other users and the system.]]: سطور systemd (الوقوع والرجوع) رسايل سيستم. بـ [[sudo]] (أو لو انت في جروب [[adm]] أو [[systemd-journal]]) ظهرت كلها.

(الـ lab: container أوبونتو 24.04 بـ systemd حقيقي، [[--privileged]] و cgroups.)

**الغلطة الشائعة:** تعدّل الـ unit وتعمل [[restart]] من غير [[daemon-reload]]: systemd بيشغّل النسخة القديمة اللي في الذاكرة، وبيطبع (اتجرّب): [[Warning: The unit file, source configuration file or drop-ins of lab-http.service changed on disk. Run 'systemctl daemon-reload' to reload units.]]` },
            { lvl: 'تحدي', t: R`سكربت [[svc-check.sh]] بياخد أسماء خدمات، ولأي خدمة مش [[active]] بيطبع اسمها وآخر ١٠ سطور من [[journalctl -u NAME -n 10 --no-pager]]، ويخرج بـ 1 في الآخر لو فيه ولو واحدة واقعة.`, done: R`وكل الخدمات شغالة السكربت مبيطبعش حاجة و [[echo $?]] = 0. بعد [[sudo systemctl stop lab-http]] بيطبع [[lab-http]] وتحتها سطور اللوج (آخرها سطر الإيقاف)، و [[echo $?]] = 1. وبعد [[start]] يرجع 0.`, sol: R`~~~bash svc-check.sh
#!/usr/bin/env bash
# svc-check.sh NAME...: أي خدمة مش active يطبع اسمها وآخر ١٠ سطور من اللوج، ويخرج بـ 1
bad=0
for s in "$@"; do
  if ! systemctl is-active --quiet "$s"; then
    echo "== $s: $(systemctl is-active "$s")"
    sudo journalctl -u "$s" -n 10 --no-pager
    bad=1
  fi
done
exit "$bad"
~~~

~~~text الناتج
$ bash svc-check.sh cron lab-http; echo $?
0
$ sudo systemctl stop lab-http
$ bash svc-check.sh cron lab-http; echo $?
== lab-http: inactive
Dec 23 10:31:23 lab systemd[1]: lab-http.service: Failed with result 'signal'.
...
Dec 23 10:31:33 lab systemd[1]: Stopping lab-http.service - Lab static site...
Dec 23 10:31:33 lab systemd[1]: lab-http.service: Deactivated successfully.
Dec 23 10:31:33 lab systemd[1]: Stopped lab-http.service - Lab static site.
1
$ sudo systemctl start lab-http
$ bash svc-check.sh cron lab-http; echo $?
0
~~~

**ليه كده:** [[--quiet]] بيخلي [[is-active]] يرجّع الكود بس من غير ما يطبع، فالشرط نضيف. [[bad=1]] بدل [[exit 1]] جوه اللوب عشان يكمّل ويطبع **كل** الخدمات الواقعة مش أول واحدة بس. و [[shellcheck]] مطلّعش ملاحظات.

**الغلطة الشائعة (اتجرّبت):** النسخة الأولى كانت [[journalctl]] من غير sudo، وطبعت تحت الخدمة الواقعة سطر [[Hint]] وسطر واحد بتاع البرنامج، من غير سطر الإيقاف اللي هو السبب. سطور systemd محتاجة صلاحية.` },
          ],
          mac: ["linux", "مش موجود على الماك. للحاجات اللي بـ brew استخدم [[brew services]]."],
          deep: {
            why: "البرامج اللي لازم تفضل شغالة على السيرفر طول الوقت، زي Nginx و Docker و SSH، اسمها «خدمات» (services). [[systemctl]] هو اللي بيديرهم: تشغيل، وإيقاف، وريستارت، وتشغيل أوتوماتيك مع السيرفر.",
            how: R`أول برنامج بيشتغل لما السيرفر يقوم اسمه systemd، ورقمه 1، وهو اللي بيشغّل كل حاجة تانية. لكل خدمة عنده ملف بيوصفها: إزاي تشتغل، وتشتغل بعد إيه، ويعمل إيه لو وقعت. و [[systemctl]] هو الطريقة اللي بتكلّمه بيها.

والفرق بين أوامره مهم: [[start]] يشغّل دلوقتي بس. [[enable]] يخليها تشتغل أوتوماتيك مع كل ريستارت، بس مش بيشغّلها دلوقتي. و [[enable --now]] الاتنين.

و [[restart]] بيقفل الخدمة ويفتحها (الموقع بيقع ثانية). [[reload]] بيخليها تقرا الإعدادات من جديد من غير ما تقفل، وده أحسن لـ Nginx.

و systemd بيجمّع لوجات كل الخدمات في مكان واحد، و [[journalctl]] بيقراها.`,
            when: "بعد تعديل إعدادات Nginx: [[nginx -t]] وبعدين [[reload]]. خدمة وقعت ومش عارف ليه: [[status]] وبعدين [[journalctl -u]]. تسطيب حاجة جديدة وعايزها تشتغل مع السيرفر: [[enable --now]].",
            mistakes: "[[enable]] وتفتكر إنها اشتغلت، وهي هتشتغل بعد الريستارت الجاي بس. و [[restart nginx]] من غير [[nginx -t]] الأول، فلو فيه غلطة في الإعدادات، Nginx مش هيقوم تاني وكل مواقعك تقع."
          },
          teach: R`## الفكرة

على أوبونتو أول برنامج بيشتغل اسمه **systemd** (رقمه 1)، وهو اللي بيشغّل ويراقب كل الخدمات. [[systemctl]] (system control) هو اللي بتكلّمه بيه. container عادي مفيهوش systemd، فاتجرب في container أوبونتو 24.04 شغال بـ systemd كـ PID 1 ومتسطب فيه nginx.

---

## ١. [[sudo systemctl status nginx]]

~~~text الناتج (أول سطور)
● nginx.service - A high performance web server and a reverse proxy server
     Loaded: loaded (/usr/lib/systemd/system/nginx.service; enabled; preset: enabled)
     Active: active (running) since Tue 2026-10-06 08:04:19 UTC; 1min 17s ago
       Docs: man:nginx(8)
   Main PID: 3250 (nginx)
      Tasks: 17 (limit: 18825)
     Memory: 11.6M (peak: 14.2M)
        CPU: 48ms
~~~

| السطر | نقرا منه |
|---|---|
| [[●]] و [[nginx.service]] | اسم الوحدة (unit). الدايرة خضرا لو شغالة، وحمرا لو وقعت |
| [[Loaded: ... nginx.service]] | مكان ملف وصف الخدمة |
| [[enabled]] | بتقوم لوحدها مع تشغيل الجهاز. ([[disabled]] لأ) |
| [[Active: active (running)]] | شغالة دلوقتي، ومن إمتى. ([[inactive (dead)]] واقفة، و [[failed]] وقعت) |
| [[Main PID]] | رقم العملية الأساسية (درس ps) |
| [[Tasks]] و [[Memory]] و [[CPU]] | عدد العمليات، والرام، ووقت المعالج اللي أكلته |

وتحتهم بيبان آخر سطور اللوج بتاعها. والناتج بيفتح في pager، فـ [[q]] تخرج.

---

## ٢. [[sudo nginx -t && sudo systemctl reload nginx]]

[[nginx -t]] (test) بيفحص ملفات الإعدادات من غير ما يطبّقها، و [[&&]] بيكمّل بس لو الفحص نجح:

~~~text الناتج (إعدادات سليمة)
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
~~~

و [[reload]] مبيطبعش حاجة: nginx قرا الإعدادات الجديدة من غير ما يقفل، فالزوار مبيتقطعوش. وبعدين حطيت سطر غلط في ملف إعدادات:

~~~text الناتج (إعدادات فيها غلطة)
2026/10/06 08:05:44 [emerg] 3309#3309: unknown directive "bad" in /etc/nginx/conf.d/x.conf:1
nginx: configuration file /etc/nginx/nginx.conf test failed
~~~

الـ test فشل (exit code 1)، فـ [[&&]] منعت الـ reload، والموقع فضل شغال بالإعدادات القديمة. الرسالة بتقولك الملف ورقم السطر.

---

## ٣. [[sudo systemctl enable docker]]

[[enable]] بيخلي الخدمة تقوم مع كل تشغيل للجهاز. Docker مش متسطب في الـ container، فاتجرب على nginx:

~~~text الناتج: disable ثم enable
Removed "/etc/systemd/system/multi-user.target.wants/nginx.service".
Created symlink /etc/systemd/system/multi-user.target.wants/nginx.service → /usr/lib/systemd/system/nginx.service.
~~~

يعني «enable» في الحقيقة **لينك** (symlink) في فولدر [[multi-user.target.wants]]، والمعنى: «لما الجهاز يوصل لوضع التشغيل العادي (multi-user)، شغّل دي». وكان فيه سطرين زيادة [[Synchronizing state of nginx.service with SysV service script]]، دول عشان nginx ليه سكربت تشغيل قديم كمان، ومتقلقش منهم.

ولخدمة مش موجودة:

~~~text الناتج: sudo systemctl enable docker
Failed to enable unit: Unit file docker.service does not exist.
~~~

و [[enable]] **مبيشغّلش** الخدمة دلوقتي. لده [[start]]، أو الاتنين مع بعض [[enable --now]]. تتأكد بـ:

~~~text الناتج: systemctl is-enabled nginx; systemctl is-active nginx
enabled
active
~~~

---

## ٤. [[journalctl -u nginx -n 50 -f]]

systemd بيجمّع لوجات كل الخدمات، و [[journalctl]] بيقراها:

| الحتة | معناها |
|---|---|
| [[-u nginx]] | unit: لوجات الخدمة دي بس |
| [[-n 50]] | آخر ٥٠ سطر |
| [[-f]] | follow: فضّل متابع واطبع الجديد أول ما يحصل (Ctrl+C للخروج) |

بعد [[stop]] و [[start]] لـ nginx:

~~~text الناتج: journalctl -u nginx -n 5 --no-pager
Oct 06 08:05:45 server systemd[1]: Stopping nginx.service - A high performance web server and a reverse proxy server...
Oct 06 08:05:45 server systemd[1]: nginx.service: Deactivated successfully.
Oct 06 08:05:45 server systemd[1]: Stopped nginx.service - A high performance web server and a reverse proxy server.
Oct 06 08:05:45 server systemd[1]: Starting nginx.service - A high performance web server and a reverse proxy server...
Oct 06 08:05:45 server systemd[1]: Started nginx.service - A high performance web server and a reverse proxy server.
~~~

كل سطر: الوقت، واسم الجهاز ([[server]])، ومين كتب السطر (**systemd[1]** يعني systemd ورقمه 1)، والرسالة. و [[--no-pager]] اطبع على طول من غير pager.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| حالتها | [[systemctl status اسم]] |
| تشغيل / إيقاف / إعادة | [[start]] / [[stop]] / [[restart]] |
| إعدادات جديدة من غير قطع | [[nginx -t && systemctl reload nginx]] |
| تقوم مع الجهاز وتشتغل دلوقتي | [[systemctl enable --now اسم]] |
| لوجاتها | [[journalctl -u اسم -n 50 -f]] |

ده لينكس بس. على الماك مفيش systemd: اللي بيدير الخدمات هناك launchd، وللحاجات اللي سطّبتها بـ brew فيه [[brew services list]] و [[brew services start nginx]] (من docs بتاعة Homebrew، مش متجرّب هنا).`,
          lines: [
            "Nginx شغال ولا واقف؟ وفيه مشاكل؟",
            "[[nginx -t]] اختبر الإعدادات، ولو سليمة ([[&&]]) طبّقها من غير ما تقطع الزوار.",
            "خلّي Docker يشتغل لوحده مع كل تشغيل للسيرفر.",
            "اعرض آخر ٥٠ سطر لوج لـ Nginx ([[-n 50]])، وفضّل متابع ([[-f]])."
          ],
          sol: R`[[sudo systemctl status nginx]] بيطلّع كام سطر، أهمهم [[Active: active (running) since ...]]؛ لو [[inactive (dead)]] يبقى واقف، و [[failed]] يبقى وقع. و [[Loaded: ... enabled]] معناها بيقوم مع السيرفر. بيفتح في pager، فـ [[q]] للخروج. وللوج: [[sudo journalctl -u nginx -n 20 --no-pager]] ونفس الأمر بـ [[-u docker]].

لو journalctl قالك [[-- No entries --]]، يا إما الخدمة مابدأتش خالص، يا إما محتاج sudo عشان تشوف لوجات النظام. ولو [[Unit nginx.service could not be found]] يبقى nginx مش متسطب كخدمة (أو شغال جوه Docker، وساعتها [[docker logs]]). وعلى الماك مفيش systemctl أصلًا: [[brew services list]].`
        }
      ]
    }
]);
