// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "مشروع ٢: نشر بنسخ ورجوع",
      l: 3,
      time: R`حوالي ساعتين`,
      goal: [
        R`تنشر نسخة جديدة من تطبيق بحيث المستخدم ميشوفش ولا لحظة نص-نص.`,
        R`تبني في مكان مؤقت، فالنسخة متظهرش غير وهي كاملة.`,
        R`تضمن التنضيف مهما كانت طريقة الخروج — حتى Ctrl+C.`,
        R`ترجع للنسخة اللي قبلها بأمر واحد.`,
      ],
      use: {
        prog: R`ده نمط النشر اللي Capistrano و Deployer وأغلب أدوات النشر بتستخدمه: فولدر [[releases]] ورابط [[current]]. تفهمه هنا، تبقى فاهم اللي بيحصل في أي أداة نشر.`,
        net: R`النشر على سيرفر حقيقي معناه إن فيه ناس بتستخدم التطبيق دلوقتي. التبديل الذرّي هو الفرق بين «النسخة اتغيّرت» و«الموقع وقع نص ثانية».`,
        cs: R`الـ atomicity: العملية تحصل كلها أو متحصلش. على مستوى الملفات، [[rename]] هي العملية الذرّية الوحيدة اللي معاك — وكل الباقي بيتبني عليها.`,
        work: R`أي حاجة بتنشرها بإيدك هتنساها خطوة فيها مرة. السكربت بيحفظ الخطوات، والـ rollback بيحفظك انت.`,
      },
      lab: R`mkdir -p ~/lab/deploy && cd ~/lab/deploy`,
      projects: [
        { lvl: 'صغير', t: R`قفل عشان نشرتين ميتلاقوش`, what: R`[[flock]] على ملف قفل جوه [[deploy.sh]]، فلو اتنين شغّلوا النشر في نفس الوقت، التاني يستنى أو يرفض. سطرين، وبيمنعوا أسوأ نوع من المشاكل. من درس «cron للسكربت» ودرس «trap».`, done: R`[[./deploy.sh deploy ... & sleep 0.5; ./deploy.sh deploy ...]]: التانية بتطبع «فيه نشر شغال» و [[echo $?]] بيطبع 1، والأولى بتكمّل عادي، و [[ls releases]] فيه نسخة جديدة واحدة بس.`, sol: R`الإضافة على [[deploy.sh]] (الكامل اللي في تمرين «الفحص والرجوع») خمس سطور قبل [[case "$cmd"]]. [[slow]] نسخة الـ selftest بتاعها بيستنى ثانيتين، عشان النشرتين يتقابلوا فعلًا:

~~~text اتشغّل فعلًا (ubuntu:24.04، util-linux flock، bash 5.2.21، يوزر ali)
$ diff deploy.sh deploy-lock.sh
154a155,160
> if [ "$cmd" = deploy ] || [ "$cmd" = rollback ] || [ "$cmd" = prune ]; then
>     mkdir -p "$APP_DIR"
>     exec 9>"$APP_DIR/.deploy.lock"
>     flock -n 9 || die "فيه نشر شغال (القفل $APP_DIR/.deploy.lock)"
> fi
> 
$ ./deploy-lock.sh deploy -s slow -d /srv/app & sleep 0.5; ./deploy-lock.sh deploy -s slow -d /srv/app; echo "التانية: exit=$?"; wait; echo "الأولى: exit=$?"
01:42:28  ببني في /srv/app/releases/.tmp-Zz73Ra
01:42:28  خطأ: فيه نشر شغال (القفل /srv/app/.deploy.lock)
01:42:28  خرج بالكود 1
التانية: exit=1
01:42:32  اتنشرت 20261224-014228
الأولى: exit=0
$ ls /srv/app/releases
20261224-014228
$ ls -A /srv/app
.deploy.lock
current
releases
~~~

**هتشوف إيه:** التانية بعد نص ثانية قالت «فيه نشر شغال» وخرجت بـ 1، والأولى كمّلت ونشرت، و [[releases]] فيه نسخة واحدة بس. والقفل ملف فاضي [[.deploy.lock]] جنب [[current]].

**كل جزء بيعمل إيه:**
- **[[exec 9>"$APP_DIR/.deploy.lock"]]:** بيفتح الملف على رقم 9 للسكربت كله (من غير ما يشغّل أمر). الملف بيتعمل لو مش موجود.
- **[[flock -n 9]]:** بياخد قفل على الملف ده. [[-n]] = متستناش: لو حد تاني ماسكه، ارجع بـ 1 على طول. من غير [[-n]] التانية كانت هتستنى الأولى تخلص وتنشر بعدها.
- **القفل بيتفك لوحده:** لما السكربت يخلص (بأي طريقة) الـ kernel بيقفل رقم 9، والقفل بيروح معاه. مفيش ملف لازم يتمسح.
- **ليه للـ [[deploy]] و [[rollback]] و [[prune]] بس:** دول اللي بيغيّروا. [[list]] بيقرا بس، فيشتغل وقت النشر عادي.

**الغلطة الشائعة:** تفتكر إن القفل بيتفك أول ما السكربت يموت. رقم 9 بيتورث لأي برنامج السكربت شغّله، فلو اتقتل بـ [[-9]] وهو مستني الـ selftest، الـ selftest لسه ماسك القفل:

~~~text اتشغّل فعلًا (نفس المعمل)
$ kill -9 193138; wait 193138 2>/dev/null; echo "exit=$?"
exit=137
$ pgrep -fa "app.sh --selftest"
193151 bash /srv/app/releases/.tmp-Fcvid0/app.sh --selftest
$ ./deploy-lock.sh deploy -s slow -d /srv/app; echo "exit=$?"
01:42:33  خطأ: فيه نشر شغال (القفل /srv/app/.deploy.lock)
01:42:33  خرج بالكود 1
exit=1
$ ./deploy-lock.sh deploy -s slow -d /srv/app; echo "exit=$?"
01:42:36  ببني في /srv/app/releases/.tmp-lN17nb
01:42:41  اتنشرت 20261224-014236
exit=0
$ ls -A /srv/app/releases
.tmp-Fcvid0
20261224-014228
20261224-014236
~~~

النشرة اللي بعد القتل على طول اترفضت، واللي بعد ٣ ثواني (لما الـ selftest خلص) عدّت. ولاحظ فولدر [[.tmp-]] اللي فضل في [[releases]]: [[-9]] مبيدّيش الـ trap فرصة (تمرين «trap»)، فالنشرة الجاية لازم تتعامل مع [[.tmp-*]] قديمة. هي مش بتحسبها نسخة لأن اسمها بيبدأ بنقطة.` },
        { lvl: 'صغير', t: R`سجل النشر`, what: R`كل نشرة تكتب سطر في [[deploy.log]]: الوقت، والنسخة، ومين شغّلها ([[$USER]])، ونجحت ولا رجعت. تبقى تعرف «اتغيّر إيه الأسبوع ده» في أمر واحد. من دروس «الفحص والرجوع» و «trap».`, done: R`بعد نشرة ناجحة ونشرة مكسورة و [[rollback]]، [[tail -3 deploy.log]] فيه ٣ سطور كل واحد فيه الوقت والاسم والنتيجة، والسطر بيتكتب حتى لو السكربت وقع في النص (لأنه في الـ [[trap]]).`, sol: R`الإضافة على نسخة القفل: متغيّرين ([[ACTION]] و [[VER]])، وسطر في الـ cleanup:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ diff deploy-lock.sh deploy-log.sh
10a11,12
> ACTION=""
> VER="?"
21a24,27
>     if [ -n "$ACTION" ]; then
>         printf '%s  %s  %s  %s  %s\n' "$(date '+%F %T')" "$__{USER:-$(id -un)}" "$ACTION" "$VER" \
>             "$([ "$code" -eq 0 ] && echo ok || echo "فشل ($code)")" >> "$APP_DIR/deploy.log"
>     fi
78a85
>     ACTION=deploy; VER=$name
104a112
>     ACTION=rollback
118a127
>     VER="$cur -> $target"
$ ./deploy-log.sh deploy -s v1 -d /srv/app 2>/dev/null; echo "exit=$?"
exit=0
$ ./deploy-log.sh deploy -s bad -d /srv/app 2>/dev/null; echo "exit=$?"
exit=1
$ ./deploy-log.sh rollback -d /srv/app 2>/dev/null; echo "exit=$?"
exit=0
$ tail -3 /srv/app/deploy.log
2026-12-24 01:42:42  ali  deploy  20261224-014242  ok
2026-12-24 01:42:43  ali  deploy  20261224-014243  فشل (1)
2026-12-24 01:42:43  ali  rollback  20261224-014242 -> 20261224-014241  ok
~~~

**هتشوف إيه:** نشرة ناجحة، ومكسورة، و [[rollback]]، و [[tail -3]] فيه التلاتة بالوقت والاسم والنتيجة.

وبعدين اتقتلت نشرة بـ [[TERM]] في النص (وهي مستنية الـ selftest)، مرة من غير [[trap 'exit 143' TERM]] ومرة بيه:

~~~text اتشغّل فعلًا (نفس المعمل)
$ diff deploy-log-nosig.sh deploy-log.sh
146a147,148
> trap 'exit 130' INT     # so cleanup sees the real code, not the last command's 0
> trap 'exit 143' TERM
$ kill -TERM 193303; wait 193303; echo "من غير trap TERM: exit=$?"
من غير trap TERM: exit=143
$ tail -1 /srv/app/deploy.log
2026-12-24 01:42:45  ali  deploy  20261224-014244  ok
$ kill -TERM 193329; time wait 193329; echo "مع trap TERM: exit=$?"

real	0m2.027s
user	0m0.007s
sys	0m0.012s
مع trap TERM: exit=143
$ tail -1 /srv/app/deploy.log
2026-12-24 01:42:52  ali  deploy  20261224-014249  فشل (143)
$ ls -A /srv/app/releases | grep -c '^\.tmp-'
0
$ readlink /srv/app/current
/srv/app/releases/20261224-014241
~~~

**كل جزء بيعمل إيه:**
- **السطر في [[cleanup]]:** الـ cleanup بيتنفذ في أي خروج (نجاح، أو [[die]]، أو [[set -e]]، أو [[TERM]])، فالسطر بيتكتب في كل الحالات من مكان واحد.
- **[[ACTION]] فاضي = متكتبش:** [[list]] و [[--help]] وخيار غلط مش نشر، فمش محتاجين سطر.
- **[[VER]]:** اسم النسخة في النشر، و [[القديمة -> الجديدة]] في الـ rollback، بعد ما نعرف الاتنين.
- **[[trap 'exit 143' TERM]]:** من غيره، الـ cleanup اتنفذ و [[$?]] فيه 0 (كود آخر أمر خلص)، فالسجل كتب [[ok]] لنشرة اتقتلت وماتنشرتش. معاه، bash بيستنى الأمر اللي شغال يخلص (الـ selftest، ثانيتين هنا)، وبعدين ينفذ [[exit 143]]، فالـ cleanup بيشوف 143 والسجل بيقول [[فشل (143)]]. و [[current]] متغيّرش، ومفيش [[.tmp-]] فاضل.

**الغلطة الشائعة:** تكتب سطر السجل في آخر [[do_deploy]] بعد [[log "اتنشرت"]]. النشرات اللي فشلت (وهي أهم حاجة تتسجل) مش هتظهر خالص، لأن [[die]] بيخرج قبل ما يوصل للسطر ده.` },
        { lvl: 'متوسط', t: R`اختبارات لـ [[deploy.sh]]`, what: R`[[test-deploy.sh]] بيعمل [[APP_DIR]] تجربة بـ [[mktemp -d]] ونسختين (سليمة ومكسورة)، ويتأكد بالترتيب: النشر السليم بيبدّل، والمكسور بيرجّع 1 ومبيغيّرش [[current]]، و [[rollback]] بيرجع، و [[-k 2]] بيسيب اتنين. من كل دروس الوحدة.`, done: R`[[./test-deploy.sh]] بيطبع «PASS» لكل حالة و [[echo $?]] بيطبع 0. لو شلت سطر الفحص قبل التبديل، اختبار «المكسور» بيطبع «FAIL» و [[echo $?]] بيطبع 1. ومفيش فولدرات تجربة فاضلة بعده.`, sol: R`~~~bash test-deploy.sh
#!/usr/bin/env bash
# test-deploy.sh: a temp APP_DIR, a good and a broken release, then the checks in order
set -uo pipefail

DEPLOY=$__{DEPLOY:-$PWD/deploy.sh}
T=$(mktemp -d)
trap 'rm -rf "$T"' EXIT
A=$T/app

mkdir -p "$T/good" "$T/bad"
printf '#!/bin/bash\n[ "$__{1:-}" = --selftest ] && exit 0\necho good\n' > "$T/good/app.sh"
printf '#!/bin/bash\n[ "$__{1:-}" = --selftest ] && exit 1\necho bad\n'  > "$T/bad/app.sh"

fails=0
ok()   { echo "PASS $1"; }
bad()  { echo "FAIL $1"; fails=$((fails + 1)); }
cur()  { basename "$(readlink -f "$A/current")" 2>/dev/null; }
count(){ ls "$A/releases" | wc -l; }
run()  { "$DEPLOY" "$@" -d "$A" >/dev/null 2>&1; }

run deploy -s "$T/good" -k 5;  first=$(cur)
sleep 1
run deploy -s "$T/good" -k 5;  second=$(cur)
if [ -n "$first" ] && [ "$second" != "$first" ]; then ok "good deploy switches current"; else bad "good deploy switches current ($first -> $second)"; fi

sleep 1
before=$(count)
run deploy -s "$T/bad" -k 5; code=$?
if [ "$code" -eq 1 ] && [ "$(cur)" = "$second" ] && [ "$(count)" -eq "$before" ]; then
    ok "broken deploy: exit 1, current kept, no new release"
else
    bad "broken deploy: exit $code, current $(cur), releases $before -> $(count)"
fi

run rollback
if [ "$(cur)" = "$first" ]; then ok "rollback goes back"; else bad "rollback goes back (now $(cur))"; fi

sleep 1; run deploy -s "$T/good" -k 2
if [ "$(count)" -eq 2 ]; then ok "-k 2 keeps two"; else bad "-k 2 keeps two (found $(count))"; fi

[ "$fails" -eq 0 ]
~~~

**هتشوف إيه:** أربع [[PASS]] و 0. وبعدين نسخة من [[deploy.sh]] اتشال منها سطر الفحص قبل التبديل: اختبار المكسور [[FAIL]] و 1. وفولدر الـ [[mktemp]] فاضي بعد التشغيلتين:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ export TMPDIR=~/lab/p2/tmp
$ ./test-deploy.sh; echo "exit=$?"
PASS good deploy switches current
PASS broken deploy: exit 1, current kept, no new release
PASS rollback goes back
PASS -k 2 keeps two
exit=0
$ diff deploy.sh deploy-nocheck.sh
88d87
<     health "$TMP" || die "النسخة الجديدة مش سليمة، مكملتش"
$ DEPLOY=$PWD/deploy-nocheck.sh ./test-deploy.sh; echo "exit=$?"
PASS good deploy switches current
FAIL broken deploy: exit 1, current 20261224-014256, releases 2 -> 3
PASS rollback goes back
PASS -k 2 keeps two
exit=1
$ ls -A "$TMPDIR" | wc -l
0
~~~

**كل جزء بيعمل إيه:**
- **[[APP_DIR]] تجربة في [[mktemp -d]]:** الاختبار عمره ما بيلمس [[/srv/app]] الحقيقي، و [[trap]] بيمسح كل حاجة.
- **[[good]] و [[bad]]:** [[app.sh]] صغيرة، [[--selftest]] بيرجّع 0 أو 1.
- **[[sleep 1]] بين النشرات:** الأسامي بالثانية.
- **اختبار المكسور بيفحص تلات حاجات:** الكود 1، و [[current]] زي ما هو، و **عدد النسخ متغيّرش**. وده اللي مسك النسخة البايظة: من غير الفحص الأول، النسخة اتنقلت لـ [[releases]] واتبدّل لها، والفحص التاني فشل فرجع [[current]] للقديم. فالكود 1 و [[current]] صح، بس فيه نسخة مكسورة زيادة ([[2 -> 3]]).
- **[[DEPLOY=...]]:** الأداة اللي بتتختبر من متغيّر، فنجرّب النسخة البايظة من غير ما نلمس الأصلية.

**الغلطة الشائعة:** تختبر الكود و [[current]] بس. الفحص التاني (بعد التبديل) بيغطّي على غياب الأول، فالاختبار هيعدّي رغم إن المكسورة اشتغلت لحظات للمستخدمين واتسابت في [[releases]].` },
        { lvl: 'متوسط', t: R`نشر عن بُعد`, what: R`خلي السكربت ينسخ المصدر للسيرفر بـ [[rsync]] وبعدين يشغّل نفسه هناك بـ [[ssh]]. أول حاجة هتقابلك: [[ssh]] بياخد الـ stdin، فـ [[ssh host bash -s < deploy.sh]] أنضف من نسخ الملف. من كل دروس القسم ومن درسي «ssh» و «scp / rsync».`, done: R`[[./deploy.sh remote HOST]] من جهازك بينشر على السيرفر وبيطبع اسم النسخة الجديدة، و [[ssh HOST readlink /srv/app/current]] بيأكده. سيرفر مبيردش بيفشل برسالة وكود غير صفر، ومفيش نسخة ناقصة اتعملت هناك.`, sol: R`الإضافة أمر [[remote]] (دالة [[do_remote]]):

~~~text اتشغّل فعلًا (ubuntu:24.04، OpenSSH، rsync 3.2.8، يوزر ali؛ السيرفر web1 هو يوزر deploy على نفس الجهاز، و web9 بورت مقفول)
$ diff deploy.sh deploy-remote.sh
132a133,146
> do_remote() {   # copy SRC to HOST, then run this same script there through ssh's stdin
>     local host=$1 stage rc=0
>     [ -n "$host" ] || { echo "remote محتاج HOST" >&2; exit 2; }
>     [ -d "$SRC" ] || die "المصدر مش موجود: $SRC"
>     stage="/tmp/deploy-src-$name"
>     log "بنسخ $SRC لـ $host:$stage"
>     rsync -a -e "ssh -o BatchMode=yes -o ConnectTimeout=5" "$SRC"/ "$host:$stage/" \
>         || die "مقدرتش أنسخ لـ $host، ومتعملش أي نسخة هناك"
>     ssh -o BatchMode=yes -o ConnectTimeout=5 "$host" \
>         bash -s -- deploy -s "$stage" -d "$APP_DIR" -k "$KEEP" < "$0" || rc=$?
>     ssh -o BatchMode=yes "$host" rm -rf "$stage" || true
>     [ "$rc" -eq 0 ] || die "النشر على $host فشل (كود $rc)"
> }
> 
159a174
>     remote)   do_remote "$NAME" ;;
$ cat ~/.ssh/config
Host web1
    HostName 127.0.0.1
    User deploy
    StrictHostKeyChecking accept-new

Host web9
    HostName 127.0.0.1
    Port 2299
    User deploy
$ diff deploy-remote-old.sh deploy-remote.sh
149c149
< if [ "$__{BASH_SOURCE[0]}" != "$0" ]; then return 0; fi
---
> if [ "$__{BASH_SOURCE[0]:-$0}" != "$0" ]; then return 0; fi
$ ./deploy-remote-old.sh remote web1 -s build -d /srv/web; echo "exit=$?"
01:42:58  بنسخ build لـ web1:/tmp/deploy-src-20261224-014258
bash: line 149: BASH_SOURCE[0]: unbound variable
01:42:59  خطأ: النشر على web1 فشل (كود 1)
01:42:59  خرج بالكود 1
exit=1
$ ./deploy-remote.sh remote web1 -s build -d /srv/web; echo "exit=$?"
01:43:00  بنسخ build لـ web1:/tmp/deploy-src-20261224-014300
01:43:01  ببني في /srv/web/releases/.tmp-WeHEH6
01:43:01  اتنشرت 20261224-014301
exit=0
$ ssh web1 readlink /srv/web/current
/srv/web/releases/20261224-014301
$ ssh web1 "ls -A /srv/web/releases; ls -d /tmp/deploy-src-* 2>&1"
20261224-013311
20261224-013406
20261224-014301
ls: cannot access '/tmp/deploy-src-*': No such file or directory
$ time ./deploy-remote.sh remote web9 -s build -d /srv/web; echo "exit=$?"
01:43:02  بنسخ build لـ web9:/tmp/deploy-src-20261224-014302
ssh: connect to host 127.0.0.1 port 2299: Connection refused
rsync: connection unexpectedly closed (0 bytes received so far) [sender]
rsync error: unexplained error (code 255) at io.c(262) [sender=3.2.8]
01:43:02  خطأ: مقدرتش أنسخ لـ web9، ومتعملش أي نسخة هناك
01:43:02  خرج بالكود 1

real	0m0.017s
user	0m0.001s
sys	0m0.010s
exit=1
$ ssh web1 "ls /srv/web/releases | wc -l"
3
$ ./deploy-remote.sh remote web1 -s broken -d /srv/web; echo "exit=$?"
01:43:04  بنسخ broken لـ web1:/tmp/deploy-src-20261224-014304
01:43:04  ببني في /srv/web/releases/.tmp-nChJA1
01:43:04  فحص: selftest فشل
01:43:04  خطأ: النسخة الجديدة مش سليمة، مكملتش
01:43:04  بشيل المؤقت /srv/web/releases/.tmp-nChJA1
01:43:04  خرج بالكود 1
01:43:04  خطأ: النشر على web1 فشل (كود 1)
01:43:04  خرج بالكود 1
exit=1
$ ssh web1 "readlink /srv/web/current; ls -A /srv/web/releases"
/srv/web/releases/20261224-014301
20261224-013311
20261224-013406
20261224-014301
~~~

**هتشوف إيه:**
- أول محاولة بنسخة فيها سطر الـ [[source]] القديم وقعت على السيرفر بـ [[BASH_SOURCE[0]: unbound variable]] (شرحها تحت).
- بعد التصليح: النشر عدّى وطبع [[اتنشرت ...]]، و [[ssh web1 readlink]] أكّد، والفولدر المؤقت على السيرفر اتمسح.
- [[web9]]: [[rsync]] فشل، رسالة واضحة و 1، في أقل من عُشر ثانية، وعدد النسخ على [[web1]] لسه 1.
- نسخة مكسورة: الفحص على السيرفر وقفها، والكود رجع لحد عندك (1)، و [[current]] هناك زي ما هو.

**كل جزء بيعمل إيه:**
- **[[rsync -a ... "$SRC"/ "$host:$stage/"]]:** بينسخ المصدر لفولدر مؤقت على السيرفر، برّه [[releases]]. لو النسخ وقع في النص، مفيش أي نسخة ناقصة في [[releases]].
- **[[ssh host bash -s -- deploy ... < "$0"]]:** السكربت نفسه بيتبعت على stdin بتاع [[ssh]]، و [[bash -s]] على السيرفر بيقراه وينفذه بالـ arguments اللي بعد [[--]]. مش محتاج تنسخ [[deploy.sh]] للسيرفر ولا تفتكر تحدّثه هناك.
- **[[BASH_SOURCE]] فاضي في الحالة دي:** السكربت جاي من stdin، مش من ملف، فـ [[BASH_SOURCE[0]]] مش موجود، و [[set -u]] وقّع السطر اللي بيعرف «اتعمله source ولا لأ». [[$__{BASH_SOURCE[0]:-$0}]] بيدّيه قيمة، وده اللي في [[deploy.sh]] دلوقتي.
- **[[-o BatchMode=yes -o ConnectTimeout=5]]:** متسألش عن باسورد (في سكربت مفيش حد يكتبه)، ومتستناش أكتر من ٥ ثواني لسيرفر مبيردش.
- **[[|| rc=$?]] وبعدها مسح المؤقت:** حتى لو النشر فشل هناك، بنمسح [[/tmp/deploy-src-*]]، وبعدين نرجّع الفشل.

**الغلطة الشائعة:** تستخدم [[ssh]] جوه [[while read]] على ملف سيرفرات. [[ssh]] بياكل باقي الـ stdin بتاع اللوب (اللي هو الملف)، فبيشتغل على أول سيرفر بس:

~~~text اتشغّل فعلًا (نفس المعمل، hosts.txt فيه web1 تلات مرات)
$ while read -r h; do echo "== $h"; ssh "$h" hostname; done < hosts.txt
== web1
lab
$ while read -r h; do echo "== $h"; ssh -n "$h" hostname; done < hosts.txt
== web1
lab
== web1
lab
== web1
lab
~~~

أول لوب لف مرة واحدة، والتاني بـ [[ssh -n]] (stdin من [[/dev/null]]) لف التلاتة. ([[bash -s < "$0"]] جوه [[do_remote]] مش متأثر، لأنه بيدّي [[ssh]] stdin بتاعه هو.)` },
        { lvl: 'كبير', t: R`نشر بدون توقف (blue-green)`, what: R`بدل ما تعيد تشغيل الخدمة، شغّل النسخة الجديدة على بورت تاني، افحصها بـ [[curl]] بـ [[timeout]] و retry، وبعدين بدّل الـ upstream في [[nginx]] (بنفس طريقة [[cat >]] اللي بتحافظ على الـ inode) واعمل [[nginx -t]] و [[reload]]، والقديمة تتقفل بعد ما الطلبات تخلص. [[set -euo pipefail]]، و [[trap]] بيقفل النسخة الجديدة لو حاجة فشلت، ولوج لكل خطوة. من دروس ١ و ٤ ومن وحدة «سكربتات السيرفر».`, done: R`لوب [[curl]] شغال طول النشر كل ربع ثانية مبيطلّعش ولا كود غير 200. نسخة مبتردش: السكربت بيقفلها ويخرج بـ 1، و nginx لسه على القديمة. ونشرتين ورا بعض بيبدّلوا بين البورتين صح.`, ext: R`زوّد canary: [[nginx]] يبعت ١٠٪ من الطلبات للجديدة الأول، والسكربت يقرا نسبة الأخطاء من اللوج قبل ما يكمّل للـ ١٠٠٪.`, sol: R`~~~bash /usr/local/bin/bg-deploy.sh
#!/usr/bin/env bash
# bg-deploy.sh SRC: blue-green. Start SRC on the free port, check it, point nginx at it, stop the old one.
set -euo pipefail

SRC=$__{1:?usage: bg-deploy.sh SRC}
UP=/etc/nginx/app-upstream.conf      # one line: server 127.0.0.1:PORT;
RUN=/run/bg-deploy
LOG=/var/log/bg-deploy.log
mkdir -p "$RUN"

log() { printf '%s  %s\n' "$(date +%T)" "$*" | tee -a "$LOG" >&2; }

old=$(grep -o '[0-9]*;' "$UP" | tr -d ';')
if [ "$old" = 8081 ]; then new=8082; else new=8081; fi
NEWPID=""
switched=0

cleanup() {
    local code=$?
    if [ "$code" -ne 0 ] && [ "$switched" -eq 0 ] && [ -n "$NEWPID" ]; then
        log "فشل: بقفل النسخة الجديدة على $new (pid $NEWPID)"
        kill "$NEWPID" 2>/dev/null || true
        rm -f "$RUN/$new.pid"
    fi
    log "خرج بالكود $code"
}
trap cleanup EXIT

log "القديمة على $old، الجديدة هتبقى على $new"
dir=$RUN/site-$new
rm -rf "$dir"; cp -r "$SRC" "$dir"
setsid python3 -m http.server "$new" --bind 127.0.0.1 --directory "$dir" >/dev/null 2>&1 &
NEWPID=$!
echo "$NEWPID" > "$RUN/$new.pid"
log "اشتغلت على $new (pid $NEWPID)"

if ! timeout 15 curl -fsS -o /dev/null --max-time 2 --retry 5 --retry-connrefused --retry-delay 1 \
        "http://127.0.0.1:$new/health"; then
    log "الفحص على $new فشل، nginx لسه على $old"
    exit 1
fi
log "الفحص على $new عدّى"

cat > "$UP" <<EOF
server 127.0.0.1:$new;
EOF
if ! nginx -t 2>/dev/null; then
    printf 'server 127.0.0.1:%s;\n' "$old" > "$UP"
    log "nginx -t فشل، رجّعت الـ upstream لـ $old"
    exit 1
fi
systemctl reload nginx
switched=1
log "nginx بقى على $new"

sleep 2      # requests already on the old one finish
if [ -f "$RUN/$old.pid" ]; then
    kill "$(cat "$RUN/$old.pid")" 2>/dev/null || true
    rm -f "$RUN/$old.pid"
    log "قفلت القديمة على $old"
fi
~~~

~~~text /etc/nginx/conf.d/app.conf
upstream app {
    include /etc/nginx/app-upstream.conf;
}
server {
    listen 8070;
    location / {
        proxy_pass http://app;
    }
}
~~~

**هتشوف إيه:** أول نشرة (مفيش حاجة شغالة، والـ upstream على 8082):

~~~text اتشغّل فعلًا (ubuntu:24.04، nginx 1.24، python3، systemd، root)
$ cat /etc/nginx/conf.d/app.conf /etc/nginx/app-upstream.conf
upstream app {
    include /etc/nginx/app-upstream.conf;
}
server {
    listen 8070;
    location / {
        proxy_pass http://app;
    }
}
server 127.0.0.1:8082;
$ bg-deploy.sh v1; echo "exit=$?"
01:35:42  القديمة على 8082، الجديدة هتبقى على 8081
01:35:42  اشتغلت على 8081 (pid 94278)
curl: (7) Failed to connect to 127.0.0.1 port 8081 after 0 ms: Couldn't connect to server
01:35:43  الفحص على 8081 عدّى
01:35:43  nginx بقى على 8081
01:35:45  خرج بالكود 0
exit=0
$ curl -s http://127.0.0.1:8070/
version v1
~~~

النشرة التانية، ولوب [[curl]] كل ربع ثانية على [[:8070]] شغال قبلها وطولها وبعدها (٩ ثواني):

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ bg-deploy.sh v2; echo "exit=$?"
01:35:46  القديمة على 8081، الجديدة هتبقى على 8082
01:35:46  اشتغلت على 8082 (pid 94346)
curl: (7) Failed to connect to 127.0.0.1 port 8082 after 0 ms: Couldn't connect to server
01:35:47  الفحص على 8082 عدّى
01:35:47  nginx بقى على 8082
01:35:49  قفلت القديمة على 8081
01:35:49  خرج بالكود 0
exit=0
$ sort codes.txt | uniq -c
     32 200
$ curl -s http://127.0.0.1:8070/
version v2
~~~

كل الردود 200، مفيش ولا رد غيرها. ونسخة مفيهاش ملف [[health]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ bg-deploy.sh broken; echo "exit=$?"
01:35:54  القديمة على 8082، الجديدة هتبقى على 8081
01:35:54  اشتغلت على 8081 (pid 94491)
curl: (7) Failed to connect to 127.0.0.1 port 8081 after 0 ms: Couldn't connect to server
curl: (22) The requested URL returned error: 404
01:35:55  الفحص على 8081 فشل، nginx لسه على 8082
01:35:55  فشل: بقفل النسخة الجديدة على 8081 (pid 94491)
01:35:55  خرج بالكود 1
exit=1
$ cat /etc/nginx/app-upstream.conf; curl -s http://127.0.0.1:8070/
server 127.0.0.1:8082;
version v2
$ ss -ltn | grep -E ':808[12] ' | awk '{print $4}'
127.0.0.1:8082
~~~

ونشرتين ورا بعض بيبدّلوا البورت، والـ inode بتاع ملف الـ upstream ثابت:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ bg-deploy.sh v3 2>/dev/null; echo "exit=$?"; cat /etc/nginx/app-upstream.conf
exit=0
server 127.0.0.1:8081;
$ bg-deploy.sh v1 2>/dev/null; echo "exit=$?"; cat /etc/nginx/app-upstream.conf
exit=0
server 127.0.0.1:8082;
$ curl -s http://127.0.0.1:8070/
version v1
$ grep -c . /var/log/bg-deploy.log; grep 'nginx بقى' /var/log/bg-deploy.log | cut -c11-
28
nginx بقى على 8081
nginx بقى على 8082
nginx بقى على 8081
nginx بقى على 8082
$ stat -c "%i %n" /etc/nginx/app-upstream.conf
192719 /etc/nginx/app-upstream.conf
$ bg-deploy.sh v2 2>/dev/null; stat -c "%i %n" /etc/nginx/app-upstream.conf
192719 /etc/nginx/app-upstream.conf
~~~

**التصميم وليه:**
- **البورت الجديد من الملف نفسه:** [[grep -o '[0-9]*;']] بيقرا البورت الشغال من [[app-upstream.conf]]، والجديد هو التاني. فالملف ده هو مصدر الحقيقة الوحيد.
- **[[setsid ... &]] و [[NEWPID]]:** النسخة بتشتغل في الخلفية في session لوحدها، فمش بتموت لما السكربت يخلص. ورقمها في ملف عشان النشرة الجاية تقفلها.
- **[[timeout 15 curl --retry 5 --retry-connrefused]]:** السيرفر بياخد لحظة يفتح (سطر [[Couldn't connect]] أول مرة). و [[timeout]] فوق الكل: لو السيرفر علّق، الفحص بيقف بعد ١٥ ثانية.
- **[[cat > "$UP"]]:** بيكتب جوه نفس الملف (نفس الـ inode، [[192719]] قبل وبعد)، فأي رابط أو صلاحيات على الملف بتفضل.
- **[[nginx -t]] قبل [[reload]]:** لو الإعداد بايظ، السكربت بيرجّع السطر القديم ويخرج بـ 1 قبل ما يلمس nginx.
- **[[trap cleanup EXIT]] و [[switched]]:** لو أي حاجة فشلت **قبل** التبديل، الـ cleanup بيقفل النسخة الجديدة (زي ما حصل مع [[broken]]: 8081 اتقفلت و [[ss]] لقى 8082 بس). بعد التبديل الجديدة هي الشغالة، فمتتقفلش.
- **[[sleep 2]] قبل قفل القديمة:** [[reload]] في nginx بيخلي الـ workers القديمة تخلّص طلباتها، فبنستنى شوية قبل ما نقفل السيرفر اللي وراها.

**الغلطة الشائعة:** تثق في [[nginx -t]] و كود [[systemctl reload]]. في التجربة دي أول مرة، كان فيه حاجة تانية ماسكة البورت اللي اخترناه، و [[nginx -t]] قال [[successful]]، و [[reload]] رجّع 0، والإعداد الجديد ماتطبّقش:

~~~text اتشغّل فعلًا (نفس الجهاز، إعداد بيسمع على بورت مشغول)
$ ss -ltnp | grep -c ':8080 '
2
$ nginx -t; echo "nginx -t: exit=$?"
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
nginx -t: exit=0
$ systemctl reload nginx; echo "reload: exit=$?"
reload: exit=0
$ tail -1 /var/log/nginx/error.log | cut -c21-
[emerg] 94211#94211: bind() to 0.0.0.0:8080 failed (98: Address already in use)
$ curl -s http://127.0.0.1:8085/ | head -c 60; echo
<html><head><title>Notes v1</title></head><body>v1</body></h
~~~

[[nginx -t]] بيفحص الـ syntax بس، مش إن البورت فاضي، والـ reload فشله بيروح لـ [[error.log]]. والموقع القديم ([[:8085]]) فضل شغال بالإعداد القديم. بعد أي reload، اعمل [[curl]] على اللي غيّرته فعلًا، زي لوب الـ [[curl]] اللي فوق. و [[bg-deploy.sh]] هنا مبيعملش الفحص ده بعد الـ reload؛ زوّده لو هتستخدمه بجد (مثلًا [[/version]] بترجّع البورت، وتتأكد إنها بقت الجديدة).` },
        { lvl: 'فكرة', t: R`النشر بتاع مشروعك انت`, what: R`خد مشروع حقيقي عندك (موقع static، أو تطبيق Node أو Python بـ systemd) وابنيله [[deploy.sh]] بنفس الأفكار: releases و current، وبناء في مؤقت، و trap، وفحص قبل وبعد، و rollback، وتقليم. انت اللي تقرر الفحص الحقيقي إيه.`, done: R`نشرت بيه ٣ مرات فعلًا، ومرة منهم نسخة مكسورة عمدًا والموقع فضل شغال، و [[rollback]] رجّع في أقل من ثانية.`, ext: R`شغّله من GitHub Actions على كل tag، مع [[flock]] عشان نشرتين ميتلاقوش، وسجل النشر بيتبعت في رسالة.`, sol: R`**ابني بتاعك.** ده مثال واحد: موقع static (صفحة واحدة) بـ [[deploy.sh]] زي ما هو من غير تعديل، و nginx بيقرا من [[current]]. الفحص الحقيقي هنا: الصفحة موجودة وفيها [[<title>]].

~~~text اتشغّل فعلًا (ubuntu:24.04، nginx 1.24، root)
$ cat /etc/nginx/conf.d/site.conf
server {
    listen 8085;
    root /srv/site/current;
    location / {
        try_files $uri $uri/ =404;
    }
}
$ cat s1/app.sh
#!/bin/bash
# selftest: the page exists and has a <title>
d=$(dirname "$0")
[ "$__{1:-}" = --selftest ] && { grep -q "<title>" "$d/index.html"; exit; }
~~~

تلات نشرات (التانية مكسورة: الصفحة من غير [[<title>]])، وبعدين [[rollback]] بـ [[time]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ cat /etc/nginx/conf.d/site.conf
server {
    listen 8085;
    root /srv/site/current;
    location / {
        try_files $uri $uri/ =404;
    }
}
$ cat s1/app.sh
#!/bin/bash
# selftest: the page exists and has a <title>
d=$(dirname "$0")
[ "$__{1:-}" = --selftest ] && { grep -q "<title>" "$d/index.html"; exit; }
~~~

**كل جزء بيعمل إيه:**
- **[[root /srv/site/current;]]:** nginx بيقرا من الرابط، فالتبديل الذرّي هو النشر. مفيش [[reload]] خالص.
- **[[app.sh --selftest]]:** هو اللي بيعرّف «سليم» للمشروع ده. هنا [[grep -q "<title>"]]، وفي مشروعك ممكن يبقى [[node --check]] أو [[python -m py_compile]] أو تشغيل الاختبارات.
- **النشرة المكسورة:** وقفت قبل التبديل، و [[curl]] بعدها لسه بيرجّع [[v1]]. الموقع فضل شغال.
- **[[rollback]] في 0.018 ثانية:** هو تغيير اسم رابط، مش نسخ ملفات.
- **[[755]] على النسخ:** nginx شغال بيوزر [[www-data]]، فلو النسخة فضلت 700 (تمرين «ابني في مكان مؤقت») كان هيطلّع خطأ بدل الصفحة.

**الغلطة الشائعة:** تخلي nginx يقرا من [[releases/أحدث-نسخة]] وتغيّر الإعداد كل نشرة. كل نشرة بقت [[reload]] لـ nginx (واحتمال الفخ اللي في المشروع اللي فات)، والرجوع بقى تعديل إعداد بدل رابط.

**ابني بتاعك:** اختار مشروع عندك فعلًا (موقع، أو API بـ Node أو Python تحت systemd). قرّر الفحص الحقيقي واكتبه في [[app.sh --selftest]] (أو بدّل [[health]] زي تمرين الـ [[curl]]). انشر ٣ مرات، مرة منهم بنسخة مكسورة عمدًا، وراقب الموقع بلوب [[curl]] زي المشروع اللي فات. واعمل [[rollback]] بـ [[time]]. ولو هو خدمة systemd، خلي [[WorkingDirectory]] و [[ExecStart]] على [[current]] وجرّب [[restart]] بعد التبديل.` },
      ],
      n: R`سكربت [[deploy.sh]] بينشر نسخة جديدة من تطبيق على سيرفر: بيبني في مكان مؤقت، وبيفحص قبل ما يبدّل، وبيبدّل في لحظة واحدة، وبيرجع لو حاجة وقعت. ٥ خطوات، وكل خطوة بتحل مشكلة بتحصل فعلًا`,
      items: [
        {
          cmd: "مشروع ٢ — شكل النشر: نسخ ورابط",
          title: "releases و current، والتبديل في لحظة واحدة",
          learn: R`تخلي كل نسخة في فولدر لوحدها، و [[current]] رابط بيشاور على الشغالة.`,
          out: R`تبدّل النسخة في عملية واحدة، من غير لحظة التطبيق فيها ناقص.`,
          use: {
            prog: R`الرابط بيديك مستوى غير مباشر (indirection): الكود بيشاور على [[current]] الثابت، والمحتوى بيتغيّر تحته. نفس فكرة الـ pointer بالظبط.`,
            net: R`لو نسخت الملفات فوق القديمة، فيه ثواني التطبيق فيها نص قديم ونص جديد. أي request في الثواني دي بيشوف حاجة مكسورة.`,
            cs: R`[[rename]] هي العملية الوحيدة على الملفات اللي النواة بتضمن إنها ذرّية. كل تبديل آمن في أي نظام بيتبني عليها.`,
          },
          desc: R`أسهل طريقة تنشر: تنسخ الملفات الجديدة فوق القديمة. والمشكلة إنها بتاخد وقت — ثانية، عشرة، مية. وفي الوقت ده التطبيق **نصه قديم ونصه جديد**، وأي حد بيستخدمه بيشوف حاجة مكسورة.

الشكل اللي بيحل ده:

~~~text
/srv/app/
  releases/
    20261028-173706/     نسخة
    20261028-173707/     نسخة أحدث
  current -> releases/20261028-173707
~~~

كل نسخة في فولدر لوحدها باسم فيه التاريخ والوقت. والتطبيق بيتشغّل من [[current]]، اللي هو **رابط** (symlink) بيشاور على واحدة منهم.

والنشر بيبقى: انسخ النسخة الجديدة كاملة في فولدر جديد (التطبيق لسه شغال على القديم طول الوقت ده)، وبعدين **بدّل الرابط**. والتبديل ده بياخد جزء من الألف من الثانية.

وفيه فخين في التبديل، الاتنين بيوقّعوا ناس:

**الأول**: [[ln -sf جديد current]] لما يكون [[current]] رابط **لفولدر** — [[ln]] بيتبع الرابط وبيعمل اللينك **جوه** الفولدر بدل ما يستبدله. الحل [[-n]]: [[ln -sfn]].

**التاني**: [[ln -sfn]] مش مضمون إنه عملية واحدة في كل مكان. GNU ln (اتجرّب 8.32 و 9.4) بيعمل رابط مؤقت ويعمله [[rename]] فوق [[current]]، بس busybox ln (في Alpine وأغلب الكونتينرات الصغيرة) بيعمل [[unlink]] وبعدين [[symlink]]، فيه لحظة [[current]] فيها مش موجود. الحل اللي بيشتغل في كل مكان: اعمل الرابط باسم تاني جنبه، وبعدين [[mv -T]] فوقه — و [[mv]] بتستخدم [[rename]] اللي النواة بتضمن إنها عملية واحدة.`,
          example: R`#!/usr/bin/env bash
APP_DIR=/srv/app
name="$(date +%Y%m%d-%H%M%S)"

# كل نسخة في فولدر لوحدها
mkdir -p "$APP_DIR/releases/$name"
cp -r ./build/. "$APP_DIR/releases/$name/"

# التبديل الذرّي: اعمل الرابط جنبه، وبعدين انقله فوق القديم
ln -sfn "$APP_DIR/releases/$name" "$APP_DIR/.current.new"
mv -T "$APP_DIR/.current.new" "$APP_DIR/current"

# واللي شغال دلوقتي
basename "$(readlink -f "$APP_DIR/current")"`,
          lines: [
            R`بنحط مسار مجلد التطبيق في متغير واحد [[APP_DIR]] فوق، وكل السطور اللي تحت بتستخدمه. لو السيرفر غيّر المكان بتعدّل سطر واحد بدل ما تدوّر على المسار في كل حتة.`,
            R`[[$(date ...)]] بتشغّل [[date]] وبتحط ناتجها في [[name]]، والشكل [[%Y%m%d-%H%M%S]] بيطلع حاجة زي [[20261028-173706]] (سنة شهر يوم - ساعة دقيقة ثانية). الشكل ده لما الأسماء تترتّب أبجديًا بيطلع نفس ترتيبها الزمني، فالأحدث دايمًا آخر واحدة.`,
            R`بنعمل فولدر النسخة الجديدة جوه [[releases]]. [[-p]] بتعمل أي فولدر ناقص في السكة (زي [[releases]] نفسه في أول نشرة) ومبتزعقش لو موجود. والمسار بين علامتين تنصيص عشان لو فيه مسافة ميتقسمش.`,
            R`[[cp -r]] بينسخ الفولدر باللي جواه. و [[./build/.]] بالنقطة في الآخر معناها «انسخ **محتوى** build، مش فولدر build نفسه»، فالملفات تقع مباشرة جوه فولدر النسخة. وكمان بتنسخ الملفات المخفية زي [[.env]]، اللي [[./build/*]] كانت هتنساها.`,
            R`[[ln -s]] بيعمل symlink بيشاور على فولدر النسخة، و [[-f]] بتستبدل الاسم لو موجود. و [[-n]] مهمة: لو [[.current.new]] كان رابط لفولدر من محاولة قديمة، من غيرها [[ln]] بيدخل جوه الفولدر وبيعمل اللينك هناك. والاسم [[.current.new]] مؤقت جنب [[current]]، مش هو [[current]] نفسه.`,
            R`[[mv]] بتنقل الرابط المؤقت فوق [[current]] القديم، وده بيستخدم [[rename]] فالتبديل بيحصل في عملية واحدة ومفيش لحظة [[current]] فيها مش موجود. و [[-T]] معناها «عامل [[current]] كاسم ملف هستبدله»، من غيرها [[mv]] كانت هتشوف إن [[current]] بيشاور على فولدر وتحط الرابط **جواه**.`,
            R`بنتأكد إحنا شغالين على أنهي نسخة. [[readlink -f]] بيمشي ورا الرابط لحد المسار الحقيقي الكامل (زي [[/srv/app/releases/20261028-173707]])، و [[basename]] بتشيل كل اللي قبل آخر [[/]] فيفضل اسم النسخة بس.`,
          ],
          try: R`اعمل فولدرين [[a]] و [[b]] ورابط [[cur]] بيشاور على [[a]]. وبعدين جرّب [[ln -sf b cur]] (من غير [[-n]]) وشوف [[ls -l a]] — هتلاقي اللينك اتعمل جوه [[a]]. وبعدين جرّب [[ln -sfn]] وشوف الفرق.`,
          practice: [
            { lvl: 'سريع', t: R`اعمل [[releases/r1]] و [[releases/r2]] ورابط [[current]] بيشاور على [[r1]]، وبدّله لـ [[r2]] بالطريقة الذرّية: [[ln -sfn releases/r2 .current.new]] وبعدين [[mv -T .current.new current]].`, done: R`[[readlink current]] بيطبع [[releases/r2]]، و [[ls -A]] مفيهوش [[.current.new]]، و [[ls releases/r1]] مفيهوش رابط اتعمل جواه بالغلط.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ readlink current
releases/r1
$ ln -sfn releases/r2 .current.new && mv -T .current.new current
$ readlink current; ls -A; ls -A releases/r1
releases/r2
current
releases
~~~

**ليه كده:**
- [[ln -sfn releases/r2 .current.new]] بيعمل رابط جديد باسم تاني جنب [[current]]، فـ [[current]] لسه شغال طول الوقت ده.
- [[mv -T .current.new current]] بيغيّر الاسم فوق القديم في خطوة واحدة ([[rename]]). [[-T]] معناها «[[current]] ده الاسم النهائي، مش فولدر تحط جواه». ومن غيرها، [[mv]] بيشوف إن [[current]] بيشاور على فولدر، فبيحط [[.current.new]] جوه [[r1]] و [[current]] ميتغيّرش:

~~~text اتشغّل فعلًا (نفس الشكل، mv من غير -T)
$ ln -sfn releases/r2 .current.new && mv .current.new current
$ readlink current; ls -A; ls -A releases/r1
releases/r1
current
releases
.current.new
~~~
- [[ls -A]] مفيهوش [[.current.new]] (اتنقل)، و [[releases/r1]] فاضي.

**الغلطة الشائعة:** تكتب [[ln -sf releases/r2 current]] على طول من غير [[-n]] ومن غير اسم جنبه. [[ln]] بيتبع [[current]] لأنه رابط لفولدر، فبيعمل الرابط الجديد **جوه** [[r1]]، و [[current]] نفسه مبيتغيّرش:

~~~text اتشغّل فعلًا (نفس الشكل من الأول)
$ ln -sf releases/r2 current
$ readlink current; ls -A releases/r1; readlink releases/r1/r2; cat releases/r1/r2/x 2>&1
releases/r1
r2
releases/r2
cat: releases/r1/r2/x: No such file or directory
~~~

[[current]] لسه [[releases/r1]]، وجوه [[r1]] بقى فيه رابط اسمه [[r2]] بيشاور على مسار نسبي غلط ([[releases/r1/releases/r2]]) فمكسور.` },
            { lvl: 'تطبيق', t: R`اثبت الفرق بعينك: فولدرين [[r1]] و [[r2]] جوه كل واحد [[VERSION]]. في الخلفية لوب بيبدّل [[current]] ألفين مرة بـ [[rm -f current; ln -s r2 current]]، وفي نفس الوقت لوب بيعمل [[cat current/VERSION]] ٤٠٠٠ مرة ويعد المرات اللي فشلت. وبعدين كرّر والتبديل بـ [[ln -sfn]] لاسم جنبه + [[mv -T]].`, done: R`مع [[rm]] + [[ln]] العداد طلع أكبر من صفر بكتير (على ubuntu:24.04 طلع حوالي ١٨٠٠ إلى ١٩٠٠ من ٤٠٠٠ في كل تشغيلة)، ومع [[mv -T]] طلع 0 بالظبط. يعني فيه لحظات حقيقية [[current]] فيها مش موجود لو بتمسح وتعمل.`, sol: R`~~~bash race.sh
#!/usr/bin/env bash
# race.sh MODE: swap "current" 2000 times while reading current/VERSION 4000 times; print the failed reads
# MODE rm: rm -f current; ln -s ...      MODE mv: ln -sfn to a side name, then mv -T over current
mode=$__{1:?usage: race.sh rm|mv}
cd "$(mktemp -d)" || exit 1
mkdir r1 r2; echo 1 > r1/VERSION; echo 2 > r2/VERSION
ln -s r1 current
(
    for ((i = 0; i < 2000; i++)); do
        t=r$(( i % 2 + 1 ))
        if [ "$mode" = rm ]; then
            rm -f current; ln -s "$t" current
        else
            ln -sfn "$t" .current.new; mv -T .current.new current
        fi
    done
) &
fails=0
for ((i = 0; i < 4000; i++)); do
    cat current/VERSION >/dev/null 2>&1 || fails=$((fails + 1))
done
wait
echo "$mode: فشل $fails من 4000"
cd / && rm -rf "$OLDPWD"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali، تلات تشغيلات لكل طريقة)
$ bash race.sh rm
rm: فشل 1845 من 4000
$ bash race.sh mv
mv: فشل 0 من 4000
$ bash race.sh rm; bash race.sh mv
rm: فشل 1860 من 4000
mv: فشل 0 من 4000
~~~

**ليه كده:**
- مع [[rm -f current; ln -s ...]] فيه لحظة بين الأمرين [[current]] مش موجود خالص. اللوب التاني بيعمل [[cat]] بسرعة، فبيقع في اللحظة دي مئات المرات: قريب من نص المحاولات هنا.
- مع [[ln -sfn]] لاسم جنبه وبعدين [[mv -T]]، الاسم [[current]] عمره ما بيختفي: [[rename]] بيستبدل القديم بالجديد في خطوة واحدة على مستوى الـ kernel. فـ 0 بالظبط، في كل تشغيلة.
- الرقم بيتغيّر من تشغيلة للتانية (حسب توقيت العمليتين)، بس عمره ما بقى صفر مع [[rm]].

**الغلطة الشائعة:** تجرّب التبديل بإيدك مرة ولا تلاقي مشكلة، فتفتكر إن [[rm]] و [[ln]] كفاية. المشكلة بتظهر بس لما فيه طلبات شغالة في نفس اللحظة، يعني على السيرفر الحقيقي. لازم لوب زي ده عشان تشوفها.` },
            { lvl: 'تحدي', t: R`دالة [[list]] بتطبع النسخ من الأقدم للأحدث وجنب الشغالة [[*]] (بمقارنة [[basename "$(readlink -f current)"]]). وبعدين شوف [[ln -sfn]] بيعمل إيه من جوه: [[strace -e trace=symlinkat,renameat,unlinkat ln -sfn r2 current]].`, done: R`[[list]] بتعلّم على نسخة واحدة بس، ولما تبدّل العلامة بتتنقل. وعلى ubuntu:24.04 [[strace]] بيبيّن [[symlinkat]] لاسم عشوائي وبعده [[renameat]] فوق [[current]]: يعني [[ln]] الحديث بيعمل نفس فكرة [[mv -T]] من جوه، بس [[mv -T]] هي اللي مضمونة على أي نسخة.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ cat list.sh
list() {
    local cur r
    cur="$(basename "$(readlink -f current)")"
    for r in $(ls releases | sort); do
        if [ "$r" = "$cur" ]; then echo "$r *"; else echo "$r"; fi
    done
}
$ source ./list.sh; list
20261201-100000
20261202-100000 *
20261203-100000
$ ln -sfn releases/20261203-100000 .current.new && mv -T .current.new current; list
20261201-100000
20261202-100000
20261203-100000 *
~~~

و [[strace]] (اتشغّل كـ root في نفس المعمل، على فولدر فيه [[current]] بيشاور على [[r1]]):

~~~text اتشغّل فعلًا (ubuntu:24.04، strace، root)
$ strace -e trace=symlinkat,renameat,renameat2,unlinkat ln -sfn r2 current
symlinkat("r2", AT_FDCWD, "current")    = -1 EEXIST (File exists)
symlinkat("r2", AT_FDCWD, "CuUfmyb5")   = 0
renameat(AT_FDCWD, "CuUfmyb5", AT_FDCWD, "current") = 0
+++ exited with 0 +++
$ readlink current
r2
~~~

**ليه كده:**
- [[readlink -f current]] بيوصل للمسار الحقيقي، و [[basename]] بياخد اسم الفولدر بس، فالمقارنة بتبقى بين اسمين زي [[20261202-100000]].
- العلامة اتنقلت لما بدّلنا [[current]]، لأن [[list]] بتسأل كل مرة ومبتحفظش حاجة.
- [[strace]]: [[ln]] جرّب الأول [[symlinkat]] على [[current]] نفسه ورجعله [[EEXIST]]، فعمل الرابط باسم عشوائي ([[symlinkat]] تاني نجح)، وبعدين [[renameat]] فوق [[current]]. يعني [[ln -sfn]] في coreutils الجديدة بيعمل نفس فكرة [[mv -T]] من جوه.

**الغلطة الشائعة:** تعتمد على اللي شفته في [[strace]] هنا وتشيل [[mv -T]]. نسخ [[ln]] القديمة (أو على أنظمة تانية) بتعمل [[unlink]] وبعدين [[symlink]]، وده نفس عيب [[rm]]. [[mv -T]] هي اللي بتضمن الـ [[rename]] مهما كانت النسخة (حسب توثيق coreutils؛ نسخ تانية متجرّبتش هنا).` },
          ],
          flag: "script",
          mac: ["diff", R`الفكرة شغالة، بس [[mv -T]] و [[readlink -f]] دول GNU، ومش موجودين في [[mv]] و [[readlink]] بتوع الماك. البدايل على الماك: [[brew install coreutils]] وبعدين [[gmv -T]] و [[greadlink -f]]، أو [[python3 -c 'import os,sys;print(os.path.realpath(sys.argv[1]))']] بدل [[readlink -f]]. و [[ln -sfn]] شغالة على الماك زي ما هي.`],
          deep: {
            why: R`النسخ فوق القديم بياخد وقت، وفي الوقت ده التطبيق نصه قديم. ومع الرابط، النسخة الجديدة بتتبني كاملة على جنب، والتبديل بياخد لحظة واحدة. والفايدة التانية إن القديم لسه موجود — فالرجوع بيبقى تبديل رابط تاني، مش إعادة نشر.`,
            how: R`الـ symlink ملف صغير محتواه **نص**: المسار اللي بيشاور عليه. النواة بتقراه وقت ما حد يفتح الرابط.

[[ln -sfn]] مش عملية واحدة في كل الأنظمة: GNU ln (اتجرّب بـ strace على coreutils 8.32 و 9.4) بيعمل رابط مؤقت وبعدين [[rename]] فوق القديم، فالتبديل لحظي. لكن busybox ln (Alpine) بيعمل [[unlink]] للقديم وبعدين [[symlink]] للجديد، وبين الاتنين فيه لحظة [[current]] فيها مش موجود. اللحظة دي صغيرة أوي، بس على سيرفر بياخد ألف request في الثانية، صغيرة مش معناها مستحيلة. و [[mv -T]] بيدّيك نفس الضمان في كل مكان من غير ما تعتمد على نسخة [[ln]].

[[mv]] على نفس القسم (filesystem) بتستخدم [[rename(2)]]، والنواة بتضمن إن الاسم بيشاور على القديم أو على الجديد — مفيش حالة تالتة. وده السبب اللي يخلي التبديل عن طريق [[mv -T]] أأمن.

وشرط «نفس القسم» مهم: [[mv]] بين قسمين بتبقى نسخ ثم مسح، ومش ذرّية. عشان كده بنعمل [[.current.new]] جوه [[$APP_DIR]] نفسه.

[[-T]] في [[mv]] معناها «عامل الوجهة كملف مش كفولدر». من غيرها، لو [[current]] رابط لفولدر، [[mv]] هتحط الرابط الجديد **جواه**. نفس فخ [[ln]] بالظبط.

واسم النسخة بتاريخ [[%Y%m%d-%H%M%S]] بيترتّب نصيًا بنفس الترتيب الزمني، فـ [[ls | sort]] بترجّعهم من الأقدم للأحدث من غير أي شغل زيادة. ده مش صدفة — ده السبب اللي يخلي ISO يتكتب كده.`,
            when: R`أي حاجة بتنشرها وفيه ناس بتستخدمها. ونفس الفكرة لأي ملف كبير بتحدّثه: اكتب جنبه، وبعدين [[mv]].`,
            mistakes: R`تستخدم [[ln -sf]] من غير [[-n]] فتلاقي الرابط اتعمل جوه الفولدر والقديم زي ما هو. أو تنسى [[-T]] في [[mv]] فيحصل نفس الحاجة. أو تحط [[.current.new]] في [[/tmp]] فالـ [[mv]] تبقى بين قسمين ومش ذرّية. أو تنسخ فوق القديم مباشرة «عشان أسرع».`
          },
          teach: R`## المشكلة في جملة

نسخ الملفات فوق القديمة بياخد وقت، وفي الوقت ده التطبيق **نصه قديم ونصه جديد**.

---

## ١. الشكل

~~~text /srv/app
releases/
  20261028-173706/     نسخة
  20261028-173707/     نسخة أحدث
current -> releases/20261028-173707
~~~

- كل نسخة فولدر لوحدها، والاسم من التاريخ والوقت.
- [[current]] **رابط** بيشاور على الشغالة.
- التطبيق والـ nginx بيشاوروا على [[current]] الثابت.

والنشر بقى خطوتين: انسخ النسخة الجديدة كاملة (التطبيق لسه شغال على القديم)، وبعدين **بدّل الرابط**.

---

## ٢. الفخ الأول: [[ln -sf]] على رابط لفولدر

جرّبت ده فعلًا:

~~~bash Debian 12 · bash 5.2
mkdir -p /t/a /t/b && cd /t
ln -s /t/a cur
ln -sf /t/b cur
echo "cur -> $(readlink cur)"
ls -l /t/a
~~~

~~~text الناتج (اتشغّل فعلًا)
cur -> /t/a
total 0
lrwxrwxrwx 1 root root 4 Oct 28 17:40 b -> /t/b
~~~

**بص كويس:** [[cur]] لسه بيشاور على [[a]]، واللينك الجديد اتعمل **جوه** [[/t/a]] باسم [[b]].

السبب إن [[ln]] بيتبع الرابط: شاف إن [[cur]] فولدر (عن طريق الرابط)، فحط اللينك جواه.

والحل حرف واحد:

~~~bash
ln -sfn /t/b cur2
~~~

~~~text الناتج (اتشغّل فعلًا)
cur2 -> /t/b
جوه a: 0 حاجة
~~~

[[-n]] معناها **متتبعش الرابط، عامله كملف**.

---

## ٣. الفخ التاني: [[-sfn]] مش مضمون إنه عملية واحدة

اتفرّجنا بـ [[strace]] على [[ln -sfn v2 current]] في نوعين من [[ln]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU ln من coreutils 9.4)
$ strace -e trace=symlink,symlinkat,unlink,unlinkat,rename,renameat,renameat2 ln -sfn v2 current 2>&1 | grep -v "^+++"
symlinkat("v2", AT_FDCWD, "current")    = -1 EEXIST (File exists)
symlinkat("v2", AT_FDCWD, "CutlZwz2")   = 0
renameat(AT_FDCWD, "CutlZwz2", AT_FDCWD, "current") = 0
$ readlink current
v2
~~~

~~~text اتشغّل فعلًا (alpine 3.25، ln بتاع busybox)
$ cat /etc/alpine-release; readlink -f "$(command -v ln)"
3.25.1
/bin/busybox
$ strace -e trace=symlink,symlinkat,unlink,unlinkat,rename,renameat,renameat2 ln -sfn v2 current 2>&1 | grep -v "^+++"
unlink("current")                       = 0
symlink("v2", "current")                = 0
$ readlink current
v2
~~~

GNU بيعمل رابط مؤقت وبعدين [[rename]] فوق القديم، فمفيش فجوة. busybox بيمسح وبعدين يعمل، فيه لحظة [[current]] فيها مش موجود. اللحظة دي صغيرة، بس على سيرفر بياخد ألف request في الثانية، «صغيرة» مش معناها «مستحيلة». والسكربت بتاعك ممكن يشتغل في كونتينر Alpine بكرة، فمتعتمدش على نوع [[ln]].

~~~bash الحل: اعمل جنبه وبعدين انقل فوقه
ln -sfn /t/b .cur3.new
mv -T .cur3.new cur3
~~~

~~~text الناتج (اتشغّل فعلًا)
cur3 -> /t/b
~~~

[[mv]] على نفس القسم بتستخدم [[rename(2)]]، والنواة بتضمن إن الاسم بيشاور على **القديم أو الجديد**، مفيش حالة تالتة.

> و [[-T]] في [[mv]] هي نفس [[-n]] في [[ln]]: «عامل الوجهة كملف مش كفولدر». من غيرها هتقع في نفس الفخ.

---

## ٤. شرط لازم تعرفه

[[mv]] ذرّية **بس على نفس القسم**. بين قسمين بتبقى نسخ ثم مسح، وبتاخد وقت.

~~~bash صح: .current.new جوه نفس المجلد
ln -sfn "$APP_DIR/releases/$name" "$APP_DIR/.current.new"
mv -T "$APP_DIR/.current.new" "$APP_DIR/current"
~~~

~~~bash غلط: /tmp ممكن يكون قسم تاني
ln -sfn "$APP_DIR/releases/$name" /tmp/current.new
mv -T /tmp/current.new "$APP_DIR/current"
~~~

---

## ٥. ليه التاريخ بالشكل ده؟

~~~bash
name="$(date +%Y%m%d-%H%M%S)"     # 20261028-173706
~~~

لأنه **بيترتّب نصيًا بنفس الترتيب الزمني**. فـ [[ls | sort]] بترجّع النسخ من الأقدم للأحدث من غير أي شغل. وده اللي هيخلي التقليم و الـ rollback سطرين في درس ٤ و ٥.

---

## ٦. الناتج من السكربت الحقيقي

~~~text اتشغّل فعلًا (ubuntu:24.04، release.sh هو المثال اللي فوق، يوزر ali، ومرتين بينهم ثانية)
$ ./release.sh
20261224-023248
$ ./release.sh
20261224-023249
$ ls -l /srv/app
total 4
lrwxrwxrwx 1 ali ali   33 Dec 24 02:32 current -> /srv/app/releases/20261224-023249
drwxr-xr-x 4 ali ali 4096 Dec 24 02:32 releases
$ ls /srv/app/releases
20261224-023248
20261224-023249
~~~

---

## الخلاصة

- نسخة في فولدر، و [[current]] رابط عليها.
- [[ln -sfn]] مش [[ln -sf]] — غير كده اللينك بيتعمل جوه الفولدر.
- التبديل الذرّي: اعمل الرابط جنبه، وبعدين [[mv -T]] فوقه.
- [[mv]] ذرّية على نفس القسم بس.
- اسم النسخة بتاريخ بيترتّب نصيًا = ترتيب زمني مجاني.`,
          sol: R`الفخ الأول بناتجه الحقيقي: [[ln -sf]] من غير [[-n]] ساب الرابط زي ما هو وعمل لينك جوه الفولدر.`,
          solCode: R`mkdir -p /t/a /t/b && cd /t
ln -s /t/a cur
ln -sf /t/b cur
echo "cur -> $(readlink cur)"
ls -l /t/a

# الناتج (اتشغّل فعلًا على Debian 12 و bash 5.2):
# cur -> /t/a
# total 0
# lrwxrwxrwx 1 root root 4 Oct 28 17:40 b -> /t/b
#
# يعني الرابط متغيّرش، واللينك الجديد اتعمل جوه a.
# وبـ ln -sfn:  cur2 -> /t/b  وجوه a صفر حاجة.`,
          ref: [
            { t: R`ln(1): -s و -f و -n`, url: "https://man7.org/linux/man-pages/man1/ln.1.html" },
            { t: R`mv(1): -T`, url: "https://man7.org/linux/man-pages/man1/mv.1.html" },
            { t: R`rename(2): الاستبدال الذرّي`, url: "https://man7.org/linux/man-pages/man2/rename.2.html" },
          ],
          pre: [
            "bash/ln -s",
            "bash/mv",
            "bash/cp",
          ],
        },

        {
          cmd: "مشروع ٢ — ابني في مكان مؤقت",
          title: "mktemp و mv -T: النسخة متظهرش غير وهي كاملة",
          learn: R`تبني النسخة في فولدر مؤقت مخفي، وتنقله لاسمه النهائي في آخر خطوة.`,
          out: R`لو النسخ وقع في النص، مفيش فولدر نسخة ناقصة بيفضل.`,
          use: {
            prog: R`نفس نمط «اكتب في ملف مؤقت ثم [[rename]]» اللي في كل محرر نصوص وكل قاعدة بيانات. الاسم النهائي معناه «كامل».`,
            net: R`عملية نشر بتتقطع (شبكة، أو انت قفلت الـ ssh) بتسيب فولدر ناقص. والفولدر الناقص ده هيعدّي أي فحص بيشوف الوجود بس.`,
            cs: R`الفصل بين «موجود» و«جاهز»: طول ما الاسم مؤقت، الحالة مش منشورة. ده نفس الـ two-phase commit في أبسط صورة.`,
          },
          desc: R`قلنا إن كل نسخة في فولدر لوحدها. السؤال: **إمتى الفولدر ده ياخد اسمه النهائي؟**

لو عملت [[mkdir releases/20261028-173706]] وبعدين بدأت تنسخ جواه، يبقى الفولدر بالاسم النهائي موجود **وهو لسه ناقص**. ولو النسخ اتقطع (شبكة، أو الـ ssh قفل، أو القرص اتملا)، هتلاقي نسخة ناقصة باسم نسخة سليمة. وأي سكربت بيعدّ النسخ أو بيرجع لواحدة هيشوفها كأنها تمام.

الحل: ابني في اسم **مؤقت**، وانقله لاسمه النهائي في آخر خطوة.

[[mktemp -d]] بتعمل فولدر باسم عشوائي، وبتضمن إنه جديد ومش بيصطدم مع حد. وبتاخد قالب فيه [[XXXXXX]] بتتبدّل بحروف عشوائية. وتقدر تحدد المكان:

[[mktemp -d "$APP_DIR/releases/.tmp-XXXXXX"]]

والنقطة في أول الاسم بتخليه مخفي، فأي [[ls]] عادي أو [[releases()]] اللي بنكتبها مش هتشوفه.

والأهم: الفولدر المؤقت **جوه نفس المجلد**. ليه؟ لأن آخر خطوة [[mv -T]]، ودي ذرّية بس على نفس القسم (زي الدرس اللي فات بالظبط).

وبعد [[mv]] بنفضّي المتغير: [[TMP=""]]. ده مش تفصيلة — في الدرس الجاي هنحط [[trap]] بيمسح [[$TMP]]. لو سبناه فيه الاسم القديم، الاسم ده بعد الـ [[mv]] مبقاش موجود، فالـ trap هيعدّيه في صمت والنسخة سليمة. بس القاعدة البسيطة «[[TMP]] فيه قيمة = فيه حاجة نص مخلّصة» هي اللي بتحميك لو حد بعدين غيّر ترتيب السطور، فمتعتمدش على الحظ.`,
          example: R`#!/usr/bin/env bash
set -euo pipefail
APP_DIR=/srv/app
SRC=./build
name="$(date +%Y%m%d-%H%M%S)"

mkdir -p "$APP_DIR/releases"

# فولدر مؤقت مخفي، جوه نفس المجلد عشان mv تبقى ذرّية
TMP="$(mktemp -d "$APP_DIR/releases/.tmp-XXXXXX")"
cp -r "$SRC"/. "$TMP/"
printf '%s\n' "$name" > "$TMP/VERSION"

# دلوقتي بس ياخد اسمه النهائي
mv -T "$TMP" "$APP_DIR/releases/$name"
TMP=""`,
          lines: [
            R`الوضع الصارم: [[-e]] يوقّف السكربت عند أول أمر يفشل بدل ما يكمّل على نسخة بايظة، و [[-u]] يزعق لو استخدمت متغير مش معرّف (غلطة كتابة في اسم متغير مثلًا)، و [[pipefail]] يخلي فشل أي أمر في نص الأنبوبة يتحسب فشل (درس ٥ في المشروع الأول).`,
            R`مسار مجلد التطبيق على السيرفر في متغير واحد، وكل المسارات تحت بتتبني منه. تغيّره هنا بس لو التطبيق في مكان تاني.`,
            R`[[SRC]] هو الفولدر اللي فيه الملفات الجاهزة للنشر (ناتج الـ build). حطّيناه في متغير عشان لو اتغيّر مكانه تعدّل سطر واحد.`,
            R`اسم النسخة من التاريخ والوقت، زي [[20261028-173706]]. بنحسبه مرة واحدة في الأول، عشان لو حسبناه تاني بعدين ممكن الثانية تكون اتغيّرت ويطلع اسم مختلف.`,
            R`بنتأكد إن فولدر [[releases]] موجود قبل ما نعمل جواه أي حاجة. [[-p]] بتعمل الفولدرات الناقصة كلها ومبتزعقش لو موجود، فالسطر آمن في أول نشرة وفي المية.`,
            R`[[mktemp -d]] بيعمل فولدر جديد باسم فريد وبيطبع اسمه، و [[$( )]] بتحط الاسم في [[TMP]]. الـ [[XXXXXX]] بتتبدّل بحروف عشوائية، والنقطة في أول الاسم بتخفيه عن [[ls]] العادي فمبيتحسبش نسخة. وبنعمله **جوه** [[releases]] مش في [[/tmp]] عشان [[mv]] بعدين تبقى rename ذرّية على نفس القسم.`,
            R`بننسخ ملفات البناء للفولدر المؤقت، مش للاسم النهائي، فلو النسخ وقف في النص محدش هيشوف نسخة ناقصة. و [[$SRC/.]] بالنقطة معناها «محتوى الفولدر بما فيه الملفات المخفية»، مش الفولدر نفسه.`,
            R`[[printf '%s\n']] بيطبع اسم النسخة وسطر جديد، و [[>]] بيكتبه في ملف [[VERSION]] جوه النسخة. كده كل نسخة فيها اسمها، فالتطبيق أو الفحص يقدر يقول «أنا النسخة الفلانية»، وده مفيد جدًا وانت بتشخّص مشكلة.`,
            R`**آخر خطوة**: [[mv -T]] بتدّي الفولدر المؤقت اسمه النهائي في عملية [[rename]] واحدة، و [[-T]] بتمنعها تحطه **جوه** فولدر بنفس الاسم لو موجود. من هنا بس النسخة «موجودة»، ومحدش يقدر يشوفها وهي نص منسوخة.`,
            R`بنفضّي المتغير بعد ما الفولدر خد اسمه النهائي. الـ [[trap]] في الدرس الجاي بيمسح أي فولدر اسمه في [[TMP]]، فالقاعدة تبقى بسيطة: [[TMP]] فيه قيمة = فيه حاجة نص مخلّصة لازم تتمسح، و [[TMP]] فاضي = مفيش حاجة تتنضّف. والفولدر ده بقى نسخة حقيقية، فمش مسؤولية التنضيف خلاص.`,
          ],
          try: R`شغّل [[mktemp -d /tmp/.tmp-XXXXXX]] كذا مرة وشوف الأسماء. وبعدين جرّب تبني نسخة وتقطع النسخ في النص بـ Ctrl+C، وشوف فيه فولدر ناقص باسم نهائي ولا لأ.`,
          practice: [
            { lvl: 'سريع', t: R`اعمل [[T=$(mktemp -d releases/.tmp-XXXXXX)]]، وقارن [[ls releases]] بـ [[ls -A releases]]، واطبع [[stat -c %a "$T"]].`, done: R`[[ls]] مبيبيّنش الفولدر (اسمه بيبدأ بنقطة) و [[ls -A]] بيبيّنه، و [[stat]] طبع [[700]]: [[mktemp -d]] بيعمل الفولدر لصاحبه بس.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ T=$(mktemp -d releases/.tmp-XXXXXX); echo "$T"
releases/.tmp-ybbzhj
$ ls releases; echo "---"; ls -A releases
---
.tmp-ybbzhj
$ stat -c %a "$T"
700
~~~

**ليه كده:**
- [[mktemp -d releases/.tmp-XXXXXX]] بيبدّل الـ [[X]] بحروف عشوائية، ويعمل الفولدر نفسه، ويرجّع اسمه.
- [[ls]] العادي مبيعرضش الأسامي اللي بتبدأ بنقطة، فطلع فاضي. و [[ls -A]] بيعرضها. وده اللي بيخلي [[releases()]] في [[deploy.sh]] متشوفش النسخة اللي لسه بتتبني.
- [[700]]: [[mktemp]] بيعمل الفولدر لصاحبه بس، عشان محدش يدخل فيه وهو بيتجهز.

**الغلطة الشائعة:** تعمل [[mkdir releases/.tmp]] باسم ثابت. نشرتين في نفس الوقت هيكتبوا في نفس الفولدر، ونشرة وقعت قبل كده هتسيبه مليان بملفات قديمة. [[mktemp]] بيدّي اسم جديد كل مرة.` },
            { lvl: 'تطبيق', t: R`الـ 700 دي مشكلة: النسخة بعد [[mv -T]] هتفضل 700، ويوزر السيرفر (زي [[www-data]] أو [[nobody]]) مش هيقدر يقراها. جرّب [[su nobody -s /bin/sh -c "ls releases/NAME"]] على جهاز تجربة، وصلّحها بـ [[chmod 755 "$TMP"]] قبل [[mv -T]].`, done: R`قبل التصليح [[ls]] من [[nobody]] بيطبع [[Permission denied]]، وبعده [[stat -c %a releases/NAME]] بيطبع 755 و [[nobody]] بيشوف الملفات.`, sol: R`الفولدر ده جوه [[/srv/lab2]] (root) والملفات بتاعة root. [[nobody]] هنا مكان يوزر السيرفر:

~~~text اتشغّل فعلًا (ubuntu:24.04، root)
$ mv -T "$T" releases/20261210-100000
$ stat -c "%a %U %n" releases/20261210-100000
700 root releases/20261210-100000
$ su nobody -s /bin/sh -c "ls releases/20261210-100000"; echo "exit=$?"
ls: cannot open directory 'releases/20261210-100000': Permission denied
exit=2
$ chmod 755 "$T" && mv -T "$T" releases/20261210-100001
$ stat -c "%a %U %n" releases/20261210-100001
755 root releases/20261210-100001
$ su nobody -s /bin/sh -c "ls releases/20261210-100001; cat releases/20261210-100001/index.html"; echo "exit=$?"
index.html
v1
exit=0
~~~

**ليه كده:**
- [[mv -T]] بيغيّر الاسم بس، فالصلاحيات بتفضل زي ما [[mktemp]] عملها: [[700]]. فـ [[nobody]] (اللي مش صاحب الفولدر) خد [[Permission denied]] و 2.
- [[chmod 755 "$TMP"]] **قبل** [[mv -T]]: لما النسخة تاخد اسمها النهائي تبقى جاهزة للقراية من أول لحظة.
- الملفات اللي جوه ([[index.html]]) اتعملت بالـ umask العادي (644)، فالمشكلة كانت في الفولدر بس.

**الغلطة الشائعة:** تعمل [[chmod]] **بعد** التبديل. في الثانية دي [[current]] بيشاور على فولدر الخدمة مش قادرة تقراه، زي [[Permission denied]] اللي [[nobody]] خدها فوق. وده سهل يعدّي عليك لو بتجرّب كـ root، لأن root بيقرا أي حاجة. [[deploy.sh]] الكامل (في تمرين «الفحص والرجوع») فيه [[chmod 755 "$TMP"]] قبل [[mv -T]].` },
            { lvl: 'تحدي', t: R`اعرف ليه الفولدر المؤقت لازم يبقى جوه [[releases]] مش في [[/dev/shm]] أو قسم تاني: قارن [[stat -c '%d %n' /dev/shm /srv]]، وبعدين [[strace -e trace=renameat2 mv -T "$(mktemp -d /dev/shm/x-XXXXXX)" /srv/app/releases/test]].`, done: R`[[stat]] طبع رقمين device مختلفين، و [[strace]] بيبيّن [[renameat2]] رجعت [[EXDEV (Invalid cross-device link)]]: يعني [[mv]] مقدرتش تعمل rename وراحت نسخت ومسحت، وده مش ذرّي. والفولدر وصل برضه، بس مش في لحظة واحدة.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، strace، root)
$ stat -c '%d %n' /dev/shm /srv
110 /dev/shm
91 /srv
$ strace -e trace=renameat2 mv -T /dev/shm/x-tdtlYV /srv/lab2/releases/test
renameat2(AT_FDCWD, "/dev/shm/x-tdtlYV", AT_FDCWD, "/srv/lab2/releases/test", RENAME_NOREPLACE) = -1 EXDEV (Invalid cross-device link)
renameat2(AT_FDCWD, "/dev/shm/x-tdtlYV/file", AT_FDCWD, "/srv/lab2/releases/test/file", RENAME_NOREPLACE) = -1 EXDEV (Invalid cross-device link)
+++ exited with 0 +++
$ ls /srv/lab2/releases/test; ls -d /dev/shm/x-* 2>&1
file
ls: cannot access '/dev/shm/x-*': No such file or directory
$ strace -e trace=renameat2 mv -T /srv/lab2/releases/.tmp-QGL2CC /srv/lab2/releases/test2
renameat2(AT_FDCWD, "/srv/lab2/releases/.tmp-QGL2CC", AT_FDCWD, "/srv/lab2/releases/test2", RENAME_NOREPLACE) = 0
+++ exited with 0 +++
~~~

**ليه كده:**
- [[stat -c '%d']] رقم الجهاز (filesystem). [[/dev/shm]] (110) و [[/srv]] (91) على اتنين مختلفين.
- [[rename]] بيشتغل جوه نفس الـ filesystem بس. [[mv]] جرّب [[renameat2]] ورجعله [[EXDEV]]، فراح نسخ الملفات واحد واحد (وجرّب [[renameat2]] على الملف كمان ورجعله نفس الخطأ) ومسح الأصل. والفولدر وصل ([[ls]] لقى [[file]]) والأصل اتشال.
- التجربة التانية من [[.tmp-]] جوه [[releases]] نفسها: [[renameat2]] رجّعت 0 من أول مرة. ده الـ rename الذرّي.

**الغلطة الشائعة:** تبني النسخة في [[/tmp]] عشان «ده مكان الملفات المؤقتة». على سيرفر فيه [[/tmp]] على قسم لوحده (أو tmpfs)، [[mv]] هيبقى نسخ ومسح: بطيء، ولو اتقطع في النص ممكن يسيب نسخة ناقصة باسمها النهائي (نتيجة منطقية للنسخ ملف ملف اللي ظاهر في [[strace]]؛ القطع نفسه متجرّبش هنا). ابني جوه نفس الفولدر اللي هتنقل فيه.` },
          ],
          flag: "script",
          mac: ["diff", R`[[mktemp -d]] شغالة على الماك بس **لازم** تديها قالب ([[mktemp -d /tmp/x-XXXXXX]])؛ من غير قالب بتزعق. و [[mv -T]] مش موجودة على الماك — استخدم [[gmv]] من [[brew install coreutils]]، أو اتأكد إن الوجهة مش موجودة قبل [[mv]].`],
          deep: {
            why: R`الفرق بين «الفولدر موجود» و«النسخة جاهزة». لو الاتنين نفس الحاجة، أي عملية اتقطعت بتسيب حاجة كداب: اسم بيقول «نسخة سليمة» ومحتوى ناقص.`,
            how: R`[[mktemp -d]] بتعمل الفولدر بـ [[mkdir]] بصلاحيات [[0700]] وبتعيد المحاولة لو الاسم موجود. الضمانة إنها بتعمله **هي** — مش بتولّد اسم وتسيبك تعمله، وده اللي بيمنع سباق بين عمليتين على نفس الاسم.

القالب لازم ينتهي بـ ٣ [[X]] على الأقل، والعدد بيحدد كام حرف عشوائي.

[[mv -T]] بين اسمين في نفس المجلد = [[rename(2)]]، عملية واحدة. والفولدر بياخد اسمه النهائي في لحظة واحدة.

وفيه فرق مهم بين ده وبين الكتابة في ملف: الفولدر ممكن يكون كبير، والنسخ بياخد وقت. بس [[mv]] مبتنسخش — بتغيّر الاسم بس. فالوقت كله بيروح في النسخ للاسم المؤقت، والتحوّل نفسه لحظي.

والنقطة في [[.tmp-XXXXXX]] مش بس للشكل: الدالة اللي بتعد النسخ ([[ls -1 releases]]) مش بتشوف الملفات المخفية، فالفولدر المؤقت مش بيتحسب كنسخة لا في التقليم ولا في الـ rollback.

ولو عايز أمان أكتر، تقدر تسيب ملف [[.ready]] جوه النسخة وتفحصه — بس ده زيادة: الاسم النهائي نفسه هو العلامة.`,
            when: R`أي حاجة بتتبني على مراحل وبيبقى ليها اسم نهائي: نسخة نشر، أو ملف بيتولّد، أو كاش.`,
            mistakes: R`تعمل الفولدر المؤقت في [[/tmp]] فالـ [[mv]] تبقى بين قسمين ومش ذرّية (وبطيئة). أو تنسى [[TMP=""]] بعد [[mv]]: النهارده الاسم القديم مبقاش موجود فالـ [[trap]] بيعدّيه، بس ده صدفة مش حماية: أي تعديل بعدين يخلي المسار القديم يرجع يشاور على حاجة حقيقية، الـ trap هيمسحها. أو تستخدم [[$$]] أو [[$RANDOM]] بدل [[mktemp]] فتقع في سباق. أو تنسى القالب على الماك.`
          },
          teach: R`## السؤال: الفولدر ياخد اسمه النهائي إمتى؟

~~~bash الطريقة السهلة، وفيها مشكلة
mkdir -p "$APP_DIR/releases/$name"
cp -r ./build/. "$APP_DIR/releases/$name/"     # ممكن يتقطع هنا
~~~

لو النسخ اتقطع، هتلاقي فولدر **باسم نسخة سليمة** ومحتواه ناقص. وأي سكربت بيعد النسخ هيشوفه تمام.

~~~bash الطريقة الصح
TMP="$(mktemp -d "$APP_DIR/releases/.tmp-XXXXXX")"
cp -r ./build/. "$TMP/"
mv -T "$TMP" "$APP_DIR/releases/$name"          # هنا بس بقى «نسخة»
~~~

**الاسم النهائي معناه: كامل.**

---

## ١. [[mktemp -d]] بتضمن إيه؟

~~~bash Debian 12
mktemp -d "/srv/app/releases/.tmp-XXXXXX"
~~~

~~~text نماذج من الناتج (اتشغّل فعلًا)
/srv/app/releases/.tmp-ZrtsDE
/srv/app/releases/.tmp-CyXyFl
/srv/app/releases/.tmp-mp7PN0
~~~

تلات ضمانات:

- الاسم **جديد**: لو موجود بتعيد المحاولة.
- بتعمل الفولدر **هي**، مش بتدّيك اسم وتسيبك. وده اللي بيمنع عمليتين تاخدوا نفس الاسم.
- الصلاحيات [[0700]]: انت بس.

> لو كتبت [[$$]] أو [[$RANDOM]] بدلها، أول حاجة هتخسرها هي الضمانة التانية.

---

## ٢. ليه النقطة في أول الاسم؟

~~~bash الدالة اللي بتعد النسخ
releases() { ls -1 "$APP_DIR/releases" 2>/dev/null | sort; }
~~~

[[ls]] العادي مش بيشوف الملفات اللي بتبدأ بنقطة. فالفولدر المؤقت **مش بيتحسب كنسخة** — لا في التقليم ولا في الـ rollback. حرف واحد وفّر شرط.

---

## ٣. ليه جوه [[releases]] مش في [[/tmp]]؟

| المكان | [[mv]] بتعمل إيه | ذرّية؟ |
|---|---|---|
| جوه نفس المجلد | [[rename(2)]] | **أيوه** |
| [[/tmp]] (قسم تاني) | نسخ ثم مسح | **لأ**، وبطيئة |

الوقت كله بيروح في النسخ للاسم المؤقت. و [[mv]] نفسها **مبتنسخش** — بتغيّر الاسم بس، مهما كان الفولدر كبير.

---

## ٤. السطر اللي شكله ملهوش لازمة

~~~bash
mv -T "$TMP" "$APP_DIR/releases/$name"
TMP=""
~~~

ليه [[TMP=""]]؟

في الدرس الجاي هنحط [[trap]] بيمسح [[$TMP]] عند الخروج. ولو سبنا المتغير فيه الاسم القديم، الـ trap هيمسح... **النسخة اللي خلّصت**. لأن الاسم ده بقى اسمها دلوقتي؟ لأ — بقى مش موجود، فالمسح هيعدّي في صمت. بس العادة دي بتمنع فئة كاملة من الأخطاء: **بعد ما تخلص من المؤقت، قول كده**.

---

## ٥. [[cp -r "$SRC"/.]] والنقطة دي

~~~bash الفرق
cp -r ./build  /dest/     # بيعمل /dest/build
cp -r ./build/. /dest/    # بينسخ المحتوى جوه /dest
~~~

النقطة في الآخر معناها «محتوى الفولدر»، وبتاخد المخفي كمان.

---

## ٦. و VERSION

~~~bash
printf '%s\n' "$name" > "$TMP/VERSION"
~~~

سطر واحد بيسيب أثر جوه النسخة. مفيد في الفحص، وفي التشخيص، وفي إن التطبيق نفسه يعرف هو شغال على إيه.

~~~text اتشغّل فعلًا
VERSION: 20261028-173707
~~~

---

## الخلاصة

- الاسم النهائي معناه **كامل**، مش «بيتبني».
- [[mktemp -d]] بتعمل الفولدر بنفسها — ودي الضمانة.
- خليه مخفي بنقطة، فميتحسبش كنسخة.
- خليه **جوه نفس المجلد** عشان [[mv]] تفضل ذرّية.
- [[TMP=""]] بعد ما تخلص منه.`,
          sol: R`الخطوتين اللي بيفرقوا: البناء في اسم مؤقت مخفي، والنقل للاسم النهائي في آخر خطوة. ونماذج حقيقية من أسماء [[mktemp]].`,
          solCode: R`TMP="$(mktemp -d "$APP_DIR/releases/.tmp-XXXXXX")"
cp -r "$SRC"/. "$TMP/"
printf '%s\n' "$name" > "$TMP/VERSION"
mv -T "$TMP" "$APP_DIR/releases/$name"
TMP=""

# الأسماء اللي طلعت فعلًا (Debian 12، bash 5.2):
# /srv/app/releases/.tmp-ZrtsDE
# /srv/app/releases/.tmp-CyXyFl
# /srv/app/releases/.tmp-mp7PN0
#
# وبعد mv، النسخة بتظهر باسمها النهائي وهي كاملة:
# 17:37:06  النسخة جاهزة: 20261028-173706`,
          ref: [
            { t: R`mktemp(1): -d والقالب XXXXXX`, url: "https://man7.org/linux/man-pages/man1/mktemp.1.html" },
            { t: R`rename(2): EXDEV`, url: "https://man7.org/linux/man-pages/man2/rename.2.html" },
            { t: R`strace(1): -e trace=`, url: "https://man7.org/linux/man-pages/man1/strace.1.html" },
          ],
          pre: [
            "bash/mktemp",
            "bash/مشروع ٢ — شكل النشر: نسخ ورابط",
            "bash/chmod",
          ],
        },

        {
          cmd: "مشروع ٢ — trap: نضّف مهما حصل",
          title: "الخروج العادي، والفشل، و Ctrl+C",
          learn: R`تحط [[trap]] على [[EXIT]] فيشتغل في كل طرق الخروج، وتقرا كود الخروج جواه.`,
          out: R`مفيش ولا فولدر مؤقت بيفضل، حتى لو السكربت اتقتل.`,
          use: {
            prog: R`ده الـ [[finally]] بتاع bash. وأي لغة فيها موارد لازم تتقفل (ملفات، أقفال، اتصالات) فيها نفس البناء.`,
            net: R`سكربت نشر بيتقطع على سيرفر بيسيب فولدرات مؤقتة بتاكل القرص. وبعد شهر، القرص بيمتلي والسبب مش واضح.`,
            cs: R`RAII و defer و finally كلهم نفس الفكرة: اربط التنضيف بالخروج من النطاق، مش بنهاية الكود السعيدة.`,
          },
          desc: R`السكربت بيعمل فولدر مؤقت. والسؤال: مين هيمسحه لو حاجة وقعت؟

لو حطيت [[rm -rf "$TMP"]] في آخر السكربت، ده بيشتغل بس في الطريق السعيد. وفيه تلات طرق تانية للخروج:

**أمر فشل** و [[set -e]] وقّف السكربت.
**المستخدم ضغط Ctrl+C**.
**[[exit]] من جوه دالة** في نص الكود.

[[trap]] بتربط كود بحدث. و [[trap cleanup EXIT]] معناها: «شغّل [[cleanup]] قبل ما تخرج، **مهما كانت طريقة الخروج**».

وجوه الدالة، أول سطر بيلقط كود الخروج:

[[local code=$?]]

لازم يكون **أول سطر** — أي أمر قبله هيدوس عليه. والكود ده بيخليك تفرّق بين «خلصنا بنجاح» و«خرجنا على فشل»، فتقدر تسجّل أو ترجّع.

وحاجة لطيفة: الـ [[trap]] على [[EXIT]] **مش بيغيّر كود خروج السكربت**. يعني تقدر تحط فيه أوامر بتنجح من غير ما تخاف إنها تخلي سكربتك الفاشل يبان ناجح. وده مش واضح من الاسم، فجرّبته.`,
          example: R`#!/usr/bin/env bash
set -euo pipefail

TMP=""
cleanup() {
    local code=$?
    if [ -n "$TMP" ] && [ -d "$TMP" ]; then
        echo "  [trap] بشيل $TMP (كود $code)" >&2
        rm -rf "$TMP"
    fi
    return 0
}
trap cleanup EXIT

TMP="$(mktemp -d)"
echo "  شغال في $TMP"
case "$__{1:-ok}" in
    ok)   echo "  خلصت عادي" ;;
    fail) false ;;
    kill) echo "  هستنى..."; sleep 30 ;;
esac`,
          lines: [
            R`الوضع الصارم: [[-e]] يوقّف السكربت عند أول أمر يفشل، و [[-u]] يزعق لو متغير مش معرّف، و [[pipefail]] يحسب فشل أي أمر في نص الأنبوبة. وده بالظبط اللي بيخلي السكربت يخرج فجأة من النص، فمحتاجين trap ينضّف وراه.`,
            R`بنعرّف [[TMP]] فاضي من الأول. لو الـ trap اشتغل قبل ما نملاه (مثلًا [[mktemp]] نفسه فشل)، [[set -u]] كان هيزعق جوه الـ trap إن المتغير مش معرّف بدل ما ينضّف بهدوء.`,
            R`بنعرّف دالة اسمها [[cleanup]] فيها كل خطوات التنضيف. حطيناها في دالة عشان [[trap]] بياخد أمر واحد، والدالة بتلم كذا أمر تحت اسم واحد.`,
            R`[[$?]] فيه كود خروج آخر أمر اتنفّذ قبل ما الـ trap يشتغل، وده كود خروج السكربت لما يخلص عادي أو يقف بـ [[set -e]]. **لازم أول سطر** لأن أي أمر بعده (حتى [[if]]) هيدوس على [[$?]]، و [[local]] عشان المتغير يفضل جوه الدالة.`,
            R`[[-n "$TMP"]] بتتأكد إن المتغير مش فاضي، و [[-d "$TMP"]] إن الفولدر موجود فعلًا، و [[&&]] بتطلب الاتنين. كده مش هنشغّل [[rm -rf]] على اسم فاضي ولا على حاجة مش موجودة. والتنصيص حوالين [[$TMP]] عشان القيمة الفاضية تتحسب كلمة فاضية مش تختفي.`,
            R`بنطبع إيه اللي بيتمسح والكود اللي خرجنا بيه، عشان تشوف بعينك إن الـ trap اشتغل. [[>&2]] بيبعت الرسالة لـ stderr، فمتختلطش بناتج السكربت الحقيقي لو حد عامله [[|]] أو [[>]].`,
            R`[[rm -rf]] بيمسح الفولدر المؤقت باللي جواه: [[-r]] للفولدرات وكل اللي جواها، و [[-f]] من غير ما يسأل ولا يزعق لو ملف مش موجود. والتنصيص حوالين [[$TMP]] مهم عشان مسار فيه مسافة ميتقسمش لمسارين.`,
            R`[[fi]] بيقفل الـ [[if]] اللي بيتأكد إن فيه مؤقت.`,
            R`[[return 0]] بتخلي الدالة تخلص بنجاح دايمًا، مهما حصل جواها. هنا الـ [[if]] لوحده بيرجّع ٠ لو الشرط مطلعش صح، بس لو اختصرتها لسطر بـ [[&&]] (زي اللي في الشرح تحت) والشرط فشل، الدالة كانت هترجّع ١. فالسطر ده احتياط بيخلي الدالة صح في الشكلين.`,
            R`[[}]] بيقفل دالة [[cleanup]].`,
            R`**الربط**: [[trap cleanup EXIT]] معناها «قبل ما الشيل يخرج، لأي سبب، شغّل [[cleanup]]». و [[EXIT]] بتغطي الخروج العادي و [[exit]] والوقوف بـ [[set -e]] والإشارات زي Ctrl+C و [[kill]]. وبنحطه **قبل** ما نعمل المؤقت، عشان مفيش لحظة المؤقت موجود من غير حماية.`,
            R`[[mktemp -d]] بيعمل فولدر مؤقت جديد باسم فريد (زي [[/tmp/tmp.UbEIp95v3F]]) وبيطبع اسمه، و [[$( )]] بتحط الاسم في [[TMP]]. من اللحظة دي الـ trap عارف إن فيه حاجة لازم تتمسح.`,
            R`بنطبع مكان الفولدر المؤقت عشان تقدر تتأكد بنفسك إنه اتمسح بعد ما السكربت يخلص. في سكربت حقيقي هنا بيبقى الشغل نفسه: نسخ أو بناء جوه [[$TMP]].`,
            R`[[$__{1:-ok}]] معناها «أول argument، ولو مفيش استخدم [[ok]]». والـ [[case]] بيختار حالة من التلاتة حسبه، عشان نجرّب تلات طرق مختلفة للخروج ونشوف الـ trap شغال في كلهم. والـ default مهم مع [[set -u]]: [[$1]] لوحده كان هيزعق لو شغّلت السكربت من غير arguments.`,
            R`حالة [[ok]]: بنطبع رسالة والسكربت يخلص عادي بكود ٠. الـ trap بيشتغل برضه في الخروج العادي. و [[;;]] بتقفل الحالة دي.`,
            R`حالة [[fail]]: [[false]] أمر مبيعملش حاجة غير إنه يرجّع ١، فـ [[set -e]] بتوقّف السكربت فورًا. ده بيحاكي أمر حقيقي وقع في النص، والـ trap بيمسح المؤقت والسكربت بيخرج بكود ١.`,
            R`حالة [[kill]]: [[sleep 30]] بيخلي السكربت مستني ٣٠ ثانية، عشان تلحق تضغط Ctrl+C أو تبعتله [[kill]] من نافذة تانية. والـ [[;]] بتفصل بين أمرين على نفس السطر.`,
            R`[[esac]] (كلمة [[case]] بالمقلوب) بتقفل الـ [[case]].`,
          ],
          try: R`اعمل الملف وشغّله بالتلات حالات: [[./t.sh ok]] و [[./t.sh fail]] و (في نافذة) [[./t.sh kill]] وبعدين Ctrl+C. وبعدين عدّ الفولدرات المؤقتة اللي فضلت: [[ls -d /tmp/tmp.* | wc -l]].`,
          practice: [
            { lvl: 'سريع', t: R`[[bash -c 'T=$(mktemp -d); trap "rm -rf $T" EXIT; exit 3']] وبعده [[echo $?]].`, done: R`[[echo $?]] طبع 3، يعني الـ trap مغيّرش كود الخروج، والفولدر اتمسح ([[ls -d /tmp/tmp.*]] مبيلاقيش الجديد).`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ bash -c 'T=$(mktemp -d); echo "$T" > /tmp/l30.name; trap "rm -rf $T" EXIT; exit 3'; echo "exit=$?"
exit=3
$ ls -d "$(cat /tmp/l30.name)" 2>&1; rm -f /tmp/l30.name
ls: cannot access '/tmp/tmp.MA6RPCnUyn': No such file or directory
~~~

اسم الفولدر اتحفظ في ملف عشان نقدر ندوّر عليه بعد ما الشيل يخلص.

**ليه كده:**
- [[exit 3]] بيشغّل الـ EXIT trap ([[rm -rf]])، وبعده الشيل بيخرج بـ 3. الـ trap ممسحش الكود لأن [[rm]] نجح، و bash بيرجّع كود الـ [[exit]] الأصلي.
- [[ls]] بعدها قال [[No such file]]: الفولدر اتمسح فعلًا.
- [[trap "rm -rf $T" EXIT]] بعلامتين [["]]: [[$T]] اتفكت **وقت كتابة الـ trap**، فاتحفظ الاسم نفسه. هنا ده مقصود.

**الغلطة الشائعة:** تكتب [[trap "rm -rf $T" EXIT]] **قبل** [[T=$(mktemp -d)]]. ساعتها [[$T]] فاضية وقت الكتابة والـ trap بيبقى [[rm -rf]] من غير حاجة. جرّبناها بـ [[echo]] مكان [[rm]]:

~~~text اتشغّل فعلًا (نفس المعمل)
$ bash -c 'trap "echo [rm -rf $T]" EXIT; T=$(mktemp -d); echo "T=$T"; rmdir "$T"'
T=/tmp/tmp.aSeoxY89Va
[rm -rf ]
~~~

الـ trap طبع [[rm -rf]] فاضية رغم إن [[T]] اتعملت بعده. الأأمن [[trap 'rm -rf "$T"' EXIT]] بعلامة واحدة: الاسم بيتقرا وقت التنفيذ، وده اللي في [[trapT.sh]] في التمرين الجاي.` },
            { lvl: 'تطبيق', t: R`سكربت بيعمل [[mktemp -d /tmp/trapT-XXXX]] و [[trap 'rm -rf "$TMP"' EXIT]] و [[sleep 30]]. شغّله في الخلفية وابعتله [[kill -TERM]]، وبعدين شغّله تاني وابعتله [[kill -9]]. بعد كل مرة [[wait $pid; echo $?]] و [[ls -d /tmp/trapT-*]].`, done: R`مع [[TERM]]: الكود 143 والفولدر اتمسح، bash شغّل الـ EXIT trap قبل ما يموت. مع [[-9]]: الكود 137 والفولدر لسه موجود، لأن [[SIGKILL]] مبيدّيش أي فرصة. وعشان كده [[.tmp-*]] القديمة محتاجة تنضيف في النشرة اللي بعدها.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ cat trapT.sh
#!/usr/bin/env bash
TMP=$(mktemp -d /tmp/trapT-XXXX)
trap 'rm -rf "$TMP"' EXIT
sleep 30
$ ls -d /tmp/trapT-*
/tmp/trapT-6be8
$ kill -TERM 193036; wait 193036; echo "exit=$?"
exit=143
$ ls -d /tmp/trapT-* 2>&1
ls: cannot access '/tmp/trapT-*': No such file or directory
$ ls -d /tmp/trapT-*
/tmp/trapT-q2HG
$ kill -9 193046; wait 193046; echo "exit=$?"
environment: line 1: 193046 Killed                  bash trapT.sh
exit=137
$ ls -d /tmp/trapT-* 2>&1
/tmp/trapT-q2HG
~~~

**ليه كده:**
- [[TERM]]: bash مات بالإشارة (143 = 128 + 15)، بس قبلها شغّل الـ EXIT trap، فالفولدر اتمسح.
- [[-9]] (SIGKILL): الـ kernel بيقتل العملية على طول، ومفيش أي كود بيتنفذ، ولا trap. 137 = 128 + 9، والفولدر فضل.
- و [[sleep 30]] نفسه فضل شغال لحد ما خلص، لأن الإشارة راحت لـ bash بس مش للعملية اللي تحته.

**الغلطة الشائعة:** تفتكر إن [[$?]] جوه الـ EXIT trap هيبقى 143 بعد [[TERM]]. في مثال الدرس ([[trap.sh kill]]) بعتنا [[TERM]]، والـ cleanup طبع «كود 0» رغم إن الكود النهائي 143:

~~~text اتشغّل فعلًا (مثال الدرس: ok و fail و kill بـ TERM)
$ bash trap.sh ok; echo "exit=$?"
  شغال في /tmp/tmp.ByGwsTbVRL
  خلصت عادي
  [trap] بشيل /tmp/tmp.ByGwsTbVRL (كود 0)
exit=0
$ bash trap.sh fail; echo "exit=$?"
  شغال في /tmp/tmp.fQyhtOk7gM
  [trap] بشيل /tmp/tmp.fQyhtOk7gM (كود 1)
exit=1
$ cat kill.out; echo "exit=$code"
  شغال في /tmp/tmp.y5LCJaqwdn
  هستنى...
  [trap] بشيل /tmp/tmp.y5LCJaqwdn (كود 0)
exit=143
$ ls -d "$d" 2>&1
ls: cannot access '/tmp/tmp.y5LCJaqwdn': No such file or directory
~~~

[[$?]] بيبقى كود آخر أمر خلص قبل الإشارة. لو محتاج الكود الحقيقي في الـ cleanup (عشان تسجّله مثلًا)، زوّد [[trap 'exit 143' TERM]]، وده اللي في [[deploy.sh]] (والفرق ظاهر في مشروع «سجل النشر»).` },
            { lvl: 'تحدي', t: R`اكتب [[trap "echo one" EXIT]] وبعده [[trap "echo two" EXIT]] وشوف مين بيشتغل. وبعدين اعمل سكربت بيعمل ٣ ملفات مؤقتة بـ [[mktemp]]، ويحطهم في مصفوفة، و [[cleanup]] واحدة بتمسحهم كلهم، وخلّيه يخرج بـ [[exit 1]] في النص.`, done: R`التجربة الأولى طبعت [[two]] بس: الـ trap التاني **بيستبدل** الأول مش بيضيف عليه. والسكربت بعد [[exit 1]]: التلات ملفات اتمسحوا كلهم و [[echo $?]] بيطبع 1.`, sol: R`~~~bash trap3.sh
#!/usr/bin/env bash
set -euo pipefail
tmps=()
cleanup() {
    local code=$? f
    for f in "$__{tmps[@]}"; do
        rm -f -- "$f"
        echo "اتمسح $f" >&2
    done
    return "$code"
}
trap cleanup EXIT

for _ in 1 2 3; do
    tmps+=("$(mktemp /tmp/trap3-XXXX)")
done
echo "اتعمل $__{#tmps[@]} ملف: $__{tmps[*]}"
exit 1
echo "مش هيوصل هنا"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ bash -c 'trap "echo one" EXIT; trap "echo two" EXIT; trap -p EXIT'
trap -- 'echo two' EXIT
two
$ ./trap3.sh; echo "exit=$?"
اتعمل 3 ملف: /tmp/trap3-LSMv /tmp/trap3-42Wa /tmp/trap3-22DE
اتمسح /tmp/trap3-LSMv
اتمسح /tmp/trap3-42Wa
اتمسح /tmp/trap3-22DE
exit=1
$ ls /tmp/trap3-* 2>&1
ls: cannot access '/tmp/trap3-*': No such file or directory
~~~

**ليه كده:**
- [[trap -p EXIT]] بيطبع الـ trap المسجّل دلوقتي: [[echo two]] بس. كل [[trap ... EXIT]] بيستبدل اللي قبله، فـ [[one]] ضاع.
- عشان كده [[cleanup]] واحدة ومصفوفة: كل ملف مؤقت بيتضاف لـ [[tmps]]، والدالة بتمسحهم كلهم مرة واحدة.
- [[return "$code"]] في آخر الـ cleanup بيحافظ على الكود الأصلي (1)، و [[echo "مش هيوصل هنا"]] متطبعش.

**الغلطة الشائعة:** كل جزء في السكربت يعمل [[trap 'rm -f "$f1"' EXIT]] لملفه. آخر واحد بس هو اللي هيتنفذ، والباقي هيفضلوا في [[/tmp]]. trap واحد بيمسح لستة.` },
          ],
          flag: "script",
          mac: ["both", R`[[trap ... EXIT]] شغالة على الماك زي ما هي، وده جزء من POSIX. و [[local]] جوه الدالة شغالة في bash و zsh.`],
          deep: {
            why: R`الطريق السعيد هو أقل الطرق احتمالًا. والسكربت اللي بينضّف في آخره بس بيسيب وراه كل مرة بيفشل فيها — ودي بالظبط المرات اللي محتاج فيها الجهاز يفضل نضيف.`,
            how: R`[[trap COMMAND SIGNAL]] بتربط أمر بإشارة. و [[EXIT]] مش إشارة حقيقية — دي حدث داخلي في bash بيحصل قبل ما الشيل يخرج، لأي سبب. فهي بتغطي: الخروج العادي، و [[exit]]، والخروج بسبب [[set -e]]، والإشارات اللي bash بيتعامل معاها.

وفيه إشارات تستاهل trap لوحدها لو عايز تفرّق: [[INT]] (Ctrl+C) و [[TERM]] (kill) و [[HUP]] (الـ terminal اتقفل). لو مش محتاج تفرّق، [[EXIT]] وحدها بتكفي وأبسط.

[[$?]] جوه الـ trap هو كود خروج السكربت. ولازم تاخده في **أول سطر** لأن أي أمر بيدوس عليه. وبنحطه في [[local]] عشان ميتسربش.

وجرّبت حاجة مهمة: هل الـ trap بيغيّر كود الخروج؟

~~~text trap "true" EXIT ثم false  (اتشغّل فعلًا)
كود: 1
~~~

**لأ.** السكربت بيفضل بكوده. (و [[exit $code]] صريحة جوه الـ trap بتغيّره لو احتجت.)

ولو حطيت أكتر من [[trap]] على نفس الإشارة، **التاني بيمسح الأول**. مفيش تكديس. لو محتاج أكتر من حاجة، حطهم في دالة واحدة.

ولو عايز تلغي trap: [[trap - EXIT]].`,
            when: R`أي سكربت بيعمل ملف مؤقت، أو بياخد قفل، أو بيوقّف خدمة ولازم يرجّعها.`,
            mistakes: R`تحط [[local code=$?]] مش في أول سطر فتاخد كود الأمر اللي قبله. أو تنسى [[TMP=""]] في الأول فـ [[set -u]] يزعق جوه الـ trap. أو تحط [[trap]] بعد ما تعمل المؤقت فلو فشل بينهم ميشتغلش. أو تحط أكتر من [[trap EXIT]] وتفتكرهم بيتجمعوا.`
          },
          teach: R`## الطرق اللي السكربت بيخرج بيها

| الطريقة | [[rm]] في الآخر بيشتغل؟ |
|---|---|
| خلص عادي | ✅ أيوه، السكربت وصل لآخره |
| أمر فشل مع [[set -e]] | ❌ لأ، السكربت وقف عند الأمر اللي فشل |
| المستخدم ضغط Ctrl+C | ❌ لأ، الإشارة قتلت السكربت في مكانه |
| [[exit]] من جوه دالة | ❌ لأ، [[exit]] بتخرج من السكربت كله مش من الدالة بس |

تلاتة من أربعة. و**التلاتة دول هم المرات اللي محتاج فيها التنضيف**.

---

## ١. [[trap]] = الـ [[finally]] بتاع bash

~~~bash
cleanup() {
    local code=$?
    [ -n "$TMP" ] && [ -d "$TMP" ] && rm -rf "$TMP"
    return 0
}
trap cleanup EXIT
~~~

[[EXIT]] مش إشارة — ده حدث جوه bash بيحصل قبل الخروج لأي سبب.

---

## ٢. [[local code=$?]] لازم أول سطر

~~~bash غلط
cleanup() {
    echo "بنضّف..."       # الأمر ده نجح، فدلوقتي $? = 0
    local code=$?          # خدت صفر، مش كود السكربت
}
~~~

~~~bash صح
cleanup() {
    local code=$?          # أول سطر، قبل أي حاجة
    echo "بنضّف..."
}
~~~

---

## ٣. التجربة: تلات طرق خروج

~~~bash Debian 12 · bash 5.2
./t.sh ok      # خروج عادي
./t.sh fail    # أمر فشل مع set -e
./t.sh kill &  ثم  kill -INT $!   # Ctrl+C
~~~

~~~text الناتج (اتشغّل فعلًا)
=== ١) خروج عادي ===
  شغال في /tmp/tmp.N4Oed30c5V
  خلصت عادي
  [trap] بشيل /tmp/tmp.N4Oed30c5V (كود 0)
كود: 0

=== ٢) أمر فشل ===
  شغال في /tmp/tmp.RP0e5GRerq
  [trap] بشيل /tmp/tmp.RP0e5GRerq (كود 1)
كود: 1

=== ٣) اتقتل بـ SIGINT ===
  شغال في /tmp/tmp.hMfnbo8oyZ
  هستنى...
  [trap] بشيل /tmp/tmp.hMfnbo8oyZ

=== فاضل فولدر مؤقت؟ ===
0
~~~

التلاتة اتنضّفوا. و [[كود 1]] في الحالة التانية جه من [[local code=$?]].

---

## ٤. سؤال جرّبته: الـ trap بيغيّر كود الخروج؟

~~~bash Debian 12
printf '%s\n' 'trap "true" EXIT' 'false' > x.sh
bash x.sh; echo "كود: $?"
~~~

~~~text الناتج (اتشغّل فعلًا)
كود: 1
~~~

**لأ.** الـ [[true]] اللي جوه الـ trap نجحت، والسكربت فضل بكوده [[1]].

> يعني تقدر تحط أوامر في الـ trap من غير ما تخاف إنها تخفي فشل السكربت. ولو عايز **تغيّر** الكود، [[exit $code]] صريحة جوه الـ trap.

---

## ٥. [[TMP=""]] في الأول: مش زيادة

~~~bash
TMP=""                 # <-- ده
trap cleanup EXIT
TMP="$(mktemp -d)"
~~~

مع [[set -u]]، لو السكربت فشل بين [[trap]] و [[mktemp]]، الـ cleanup هيقرا [[$TMP]] وهي مش معرّفة — و [[set -u]] هتزعق **جوه الـ trap**. السطر ده بيمنع ده.

---

## ٦. فخ: الـ traps مش بتتجمّع

~~~bash التاني بيمسح الأول
trap 'echo واحد' EXIT
trap 'echo اتنين' EXIT      # «واحد» مش هيشتغل خالص
~~~

لو محتاج أكتر من حاجة، حطهم في **دالة واحدة**.

ولإلغاء trap: [[trap - EXIT]].

---

## ٧. إشارات تانية لو محتاج تفرّق

| الإشارة | إمتى |
|---|---|
| [[INT]] | لما المستخدم يضغط Ctrl+C في الترمنال |
| [[TERM]] | لما حد يشغّل [[kill]] من غير رقم إشارة، أو systemd يوقّف الخدمة |
| [[HUP]] | لما الـ terminal اللي شغّال فيه السكربت يتقفل أو الـ SSH يقع |
| [[EXIT]] | **أي خروج**: عادي أو [[exit]] أو [[set -e]] أو إشارة bash بيتعامل معاها |

لو مش محتاج تفرّق، [[EXIT]] لوحدها بتكفي وأبسط.

---

## الخلاصة

- [[trap cleanup EXIT]] بيغطي كل طرق الخروج.
- [[local code=$?]] **أول سطر** في الدالة.
- عرّف المتغير فاضي قبل الـ trap، عشان [[set -u]].
- الـ trap **مش** بيغيّر كود الخروج.
- trap تاني على نفس الإشارة بيمسح الأول.`,
          sol: R`الـ trap بالتلات حالات وناتجهم الحقيقي، والإجابة على سؤال «هل بيغيّر كود الخروج؟».`,
          solCode: R`# التلات حالات (اتشغّلوا فعلًا على Debian 12 و bash 5.2):
#   شغال في /tmp/tmp.N4Oed30c5V
#   خلصت عادي
#   [trap] بشيل /tmp/tmp.N4Oed30c5V (كود 0)
#
#   شغال في /tmp/tmp.RP0e5GRerq
#   [trap] بشيل /tmp/tmp.RP0e5GRerq (كود 1)
#
#   شغال في /tmp/tmp.hMfnbo8oyZ
#   هستنى...
#   [trap] بشيل /tmp/tmp.hMfnbo8oyZ
#
# فاضل فولدر مؤقت؟ 0

# وهل الـ trap بيغيّر كود الخروج؟
printf '%s\n' 'trap "true" EXIT' 'false' > x.sh
bash x.sh; echo "كود: $?"
# كود: 1   <-- لأ، السكربت فضل بكوده`,
          ref: [
            { t: R`Bash manual: Bourne Shell Builtins (trap)`, url: "https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html" },
            { t: R`Bash manual: Signals`, url: "https://www.gnu.org/software/bash/manual/html_node/Signals.html" },
            { t: R`signal(7): TERM و KILL`, url: "https://man7.org/linux/man-pages/man7/signal.7.html" },
          ],
          pre: [
            "bash/trap",
            "bash/mktemp",
            "bash/مشروع ٢ — ابني في مكان مؤقت",
          ],
        },

        {
          cmd: "مشروع ٢ — الفحص والرجوع",
          title: "افحص قبل التبديل وبعده، وارجع لو وقعت",
          learn: R`تحط فحص صحة بين البناء والتبديل، وتبدّل الرابط للقديم لو الفحص فشل.`,
          out: R`نسخة مكسورة مبتوصلش للمستخدم أصلًا.`,
          use: {
            prog: R`الفحص قبل التبديل هو الـ gate، والرجوع هو الـ rollback. الاتنين أساس أي pipeline نشر محترم.`,
            net: R`النشر اللي مفيهوش رجوع معناه إن أي مشكلة = ضغط وانت بتصلّح على السيرفر الحي. ومع الرجوع، بترجّع في ثانية وتصلّح على راحتك.`,
            cs: R`نقطة الحفظ (checkpoint) والرجوع ليها: نفس فكرة الـ transaction rollback، بس على مستوى النشر.`,
          },
          desc: R`النسخة اتبنت والرابط اتبدّل. بس إزاي عرفنا إن النسخة دي شغالة أصلًا؟

محتاجين **فحص صحة** — أمر بيرجّع صفر لو التطبيق سليم. وأبسط شكل: السكربت نفسه فيه خيار [[--selftest]]:

[[bash "$dir/app.sh" --selftest]]

وبنشغّله في **مكانين**:

**قبل التبديل**، على الفولدر المؤقت. لو فشل، منكملش خالص — والنسخة القديمة لسه شغالة ومحدش حس بحاجة. دي أرخص حالة فشل ممكنة.

**بعد التبديل**، على [[current]]. ليه تاني؟ لأن فيه حاجات بتظهر بس بعد التبديل: مسارات مطلقة، وصلاحيات، وإعدادات بتتقري من [[current]]. ولو فشل هنا، بنرجّع الرابط للقديم.

والرجوع نفسه نفس عملية التبديل بالظبط، بس للنسخة اللي قبلها. وعشان كده خزّنا [[prev]] في أول الدالة — قبل أي تغيير.

وفيه أمر [[rollback]] منفصل كمان، للحالة اللي النشر فيها نجح والمشكلة ظهرت بعد ساعة. والترتيب النصي لأسماء النسخ (درس ١) بيخلي «اللي قبلها» سطرين.`,
          example: R`health() {
    local dir="$1"
    [ -f "$dir/app.sh" ] || { log "فحص: مفيش app.sh"; return 1; }
    bash "$dir/app.sh" --selftest >/dev/null 2>&1 || { log "فحص: selftest فشل"; return 1; }
    return 0
}

do_deploy() {
    local prev; prev="$(current_release || true)"
    TMP="$(mktemp -d "$APP_DIR/releases/.tmp-XXXXXX")"
    cp -r "$SRC"/. "$TMP/"

    # فحص قبل التبديل: أرخص حالة فشل
    health "$TMP" || die "النسخة الجديدة مش سليمة، مكملتش"

    mv -T "$TMP" "$APP_DIR/releases/$name"; TMP=""
    ln -sfn "$APP_DIR/releases/$name" "$APP_DIR/.current.new"
    mv -T "$APP_DIR/.current.new" "$APP_DIR/current"

    # فحص بعد التبديل: حاجات بتظهر بس هنا
    if ! health "$APP_DIR/current"; then
        log "الفحص بعد التبديل فشل، برجّع"
        [ -n "$prev" ] && {
            ln -sfn "$APP_DIR/releases/$prev" "$APP_DIR/.current.new"
            mv -T "$APP_DIR/.current.new" "$APP_DIR/current"
        }
        return 1
    fi
}`,
          lines: [
            R`دالة الفحص [[health]]: بتاخد مسار فولدر نسخة وبترجّع ٠ لو النسخة سليمة وأي رقم تاني لو لأ. وعشان بترجّع كود خروج زي أي أمر، نقدر نستخدمها مع [[||]] و [[if]] بالظبط زي [[test]].`,
            R`[[$1]] هو أول argument اتبعت للدالة، يعني مسار الفولدر اللي هنفحصه. بنحطه في متغير باسم واضح [[dir]] عشان السطور اللي تحت تتقري، و [[local]] عشان ميدوسش على متغير [[dir]] بره الدالة.`,
            R`أرخص فحص: [[-f]] بتسأل «الملف [[app.sh]] موجود وملف عادي؟». و [[||]] بتشغّل اللي بعدها **بس لو** الفحص فشل: بنسجّل السبب وبنرجّع ١. والقوسين [[{ ...; }]] بيجمّعوا الأمرين عشان الاتنين يتنفّذوا مع بعض.`,
            R`الفحص الحقيقي: بنشغّل التطبيق نفسه بخيار [[--selftest]] وهو يقول عن نفسه سليم ولا لأ. [[>/dev/null]] بيرمي ناتجه العادي و [[2>&1]] بيبعت الأخطاء لنفس المكان، فمنشوفش غير رسالتنا. ولو رجّع غير ٠، [[||]] بتسجّل وترجّع ١.`,
            R`لو وصلنا هنا يبقى الفحصين نجحوا، فبنرجّع ٠ صريح = «النسخة سليمة». كتابتها صريحة بتخلي معنى الدالة واضح لأي حد بيقرا.`,
            R`[[}]] بيقفل دالة [[health]].`,
            R`دالة [[do_deploy]] فيها خطوات النشر كلها بالترتيب: انسخ، افحص، بدّل، افحص تاني، وارجع لو لزم. بتستخدم [[log]] و [[die]] و [[current_release]] اللي اتعرّفوا في الدروس اللي فاتت.`,
            R`**خزّن القديم قبل أي تغيير**: [[current_release]] بترجّع اسم النسخة الشغالة دلوقتي، وده اللي هنرجع له لو حاجة وقعت. [[|| true]] عشان في أول نشرة مفيش [[current]]، والدالة بترجّع ١ و [[set -e]] كانت هتوقّف السكربت. وفصلنا [[local prev]] عن التعيين لأن [[local prev="$(...)"]] بتخبّي فشل الأمر: [[local]] نفسها بترجّع ٠ دايمًا.`,
            R`فولدر مؤقت مخفي جوه [[releases]] (اسمه بيبدأ بنقطة) عشان نبني فيه من غير ما حد يشوفه. وجوه نفس المجلد عشان [[mv]] الجاية تبقى rename ذرّية.`,
            R`بننسخ ملفات البناء من [[SRC]] للمؤقت. النقطة في [[$SRC/.]] معناها «المحتوى بما فيه الملفات المخفية»، مش فولدر [[SRC]] نفسه.`,
            R`الفحص الأول، على المؤقت **قبل** أي تبديل. لو فشل، [[die]] بتطبع الرسالة وبتخرج، والـ trap بيمسح المؤقت، و [[current]] متلمسش فالمستخدمين لسه على النسخة القديمة ومحدش حس بحاجة. دي أرخص حالة فشل ممكنة.`,
            R`النسخة عدّت الفحص، فبنديها اسمها النهائي بـ [[mv -T]] في عملية واحدة. وعلى نفس السطر بعد [[;]] بنفضّي [[TMP]]، عشان الـ trap ميعتبرهاش مؤقت محتاج يتمسح.`,
            R`بنعمل رابط جديد باسم مؤقت [[.current.new]] بيشاور على النسخة الجديدة، جنب [[current]] مش مكانه. [[-s]] رابط رمزي، و [[-f]] يستبدل لو الاسم موجود، و [[-n]] ميدخلش جوه فولدر لو الاسم رابط لفولدر.`,
            R`والتبديل الذرّي: [[mv -T]] بتحط الرابط الجديد فوق [[current]] في عملية [[rename]] واحدة، فأي request بيشوف يا القديمة كاملة يا الجديدة كاملة. و [[-T]] بتمنع [[mv]] تحط الرابط جوه الفولدر اللي [[current]] بيشاور عليه.`,
            R`الفحص التاني، على [[current]] نفسه بعد التبديل، لأن فيه مشاكل بتظهر بس من المكان الحقيقي (مسارات مطلقة، صلاحيات، إعدادات بتتقري من [[current]]). و [[!]] بتقلب النتيجة، فالـ [[if]] بيدخل لما الفحص **يفشل**.`,
            R`بنسجّل إن الفحص فشل وإننا راجعين، عشان اللي بيقرا اللوج بعدين يفهم ليه النسخة اتغيّرت ورجعت.`,
            R`[[-n "$prev"]] بتسأل «فيه نسخة قديمة نرجع لها؟». و [[&&]] بتشغّل البلوك اللي في القوسين بس لو فيه. في أول نشرة [[prev]] فاضي، فمفيش رجوع ممكن والبلوك بيتخطّى.`,
            R`نفس خطوة التبديل بالظبط، بس المرة دي الرابط المؤقت بيشاور على النسخة القديمة [[prev]].`,
            R`وتبديل ذرّي تاني فوق [[current]]، فالمستخدمين يرجعوا للقديمة في جزء من الثانية. الرجوع والنشر نفس العملية، والفرق بس في النسخة اللي الرابط بيشاور عليها.`,
            R`[[}]] بيقفل البلوك اللي بيتنفّذ لو فيه [[prev]].`,
            R`بنرجّع ١ حتى بعد ما رجعنا للقديمة، لأن النشر نفسه فشل. كده اللي شغّل السكربت (انت أو الـ CI) يعرف إن النسخة الجديدة متنشرتش.`,
            R`[[fi]] بيقفل الـ [[if]] بتاع الفحص التاني.`,
            R`[[}]] بيقفل دالة [[do_deploy]].`,
          ],
          try: R`اعمل نسخة فيها [[app.sh]] بـ [[--selftest]] بيرجّع ١، وانشرها. المفروض السكربت يقف قبل التبديل، و [[current]] ميتغيّرش، والفولدر المؤقت يتمسح. وبعدين جرّب [[rollback]].`,
          practice: [
            { lvl: 'سريع', t: R`انشر نسخة [[app.sh]] بتاعتها [[--selftest]] بيرجّع 1، واطبع [[readlink current]] قبل وبعد.`, done: R`[[./deploy.sh deploy ...; echo $?]] بيطبع 1، و [[readlink current]] نفس القيمة قبل وبعد، و [[ls -A releases | grep -c '^\.tmp-']] بيطبع 0.`, sol: R`ده [[deploy.sh]] كامل بعد الوحدة كلها (الخمس دروس وتمارينهم). المشاريع بعد كده بتزوّد عليه:

~~~bash deploy.sh
#!/usr/bin/env bash
# deploy.sh: releases + a current link, build in a hidden temp folder, check before and after, rollback, prune
set -euo pipefail

APP_DIR=/srv/app
SRC=./build
KEEP=5
DRY=0
name="$(date +%Y%m%d-%H%M%S)"
TMP=""

log() { printf '%s  %s\n' "$(date +%T)" "$*" >&2; }
die() { log "خطأ: $*"; exit 1; }

cleanup() {
    local code=$?
    if [ -n "$TMP" ] && [ -d "$TMP" ]; then
        log "بشيل المؤقت $TMP"
        rm -rf "$TMP"
    fi
    [ "$code" -eq 0 ] || log "خرج بالكود $code"
    return 0
}

usage() {
    cat <<'EOF'
deploy.sh — نشر بنسخ ورابط current

  deploy.sh deploy   [-s SRC] [-d APP_DIR] [-k KEEP]
  deploy.sh rollback [NAME] [-d APP_DIR]
  deploy.sh list     [-d APP_DIR]
  deploy.sh prune    [-d APP_DIR] [-k KEEP] [--dry-run]

  -s SRC      فولدر النسخة الجديدة (الافتراضي ./build)
  -d APP_DIR  مكان التطبيق (الافتراضي /srv/app)
  -k KEEP     كام نسخة تفضل بعد النشر (الافتراضي 5)
EOF
}

releases() { ls -1 "$APP_DIR/releases" 2>/dev/null | sort; }

current_release() {
    [ -L "$APP_DIR/current" ] || return 1
    basename "$(readlink -f "$APP_DIR/current")"
}

switch_to() {   # atomic: a new link next to current, then rename it over current
    ln -sfn "$APP_DIR/releases/$1" "$APP_DIR/.current.new"
    mv -T "$APP_DIR/.current.new" "$APP_DIR/current"
}

health() {
    local dir="$1"
    [ -f "$dir/app.sh" ] || { log "فحص: مفيش app.sh"; return 1; }
    bash "$dir/app.sh" --selftest >/dev/null 2>&1 || { log "فحص: selftest فشل"; return 1; }
    return 0
}

prune() {
    local all keep_from cur i
    mapfile -t all < <(releases)
    [ "$__{#all[@]}" -gt "$KEEP" ] || return 0
    keep_from=$(( $__{#all[@]} - KEEP ))
    cur="$(current_release || true)"
    for (( i = 0; i < keep_from; i++ )); do
        if [ "$__{all[$i]}" = "$cur" ]; then continue; fi
        if [ "$DRY" -eq 1 ]; then
            echo "همسح $__{all[$i]}"
            continue
        fi
        log "بمسح النسخة القديمة $__{all[$i]}"
        rm -rf "$__{APP_DIR:?}/releases/$__{all[$i]}"
    done
}

do_deploy() {
    [ -d "$SRC" ] || die "المصدر مش موجود: $SRC"
    mkdir -p "$APP_DIR/releases"
    [ ! -e "$APP_DIR/releases/$name" ] || die "فيه نسخة بنفس الاسم $name (استنى ثانية)"
    local prev; prev="$(current_release || true)"

    TMP="$(mktemp -d "$APP_DIR/releases/.tmp-XXXXXX")"
    log "ببني في $TMP"
    cp -r "$SRC"/. "$TMP/"
    printf '%s\n' "$name" > "$TMP/VERSION"
    chmod 755 "$TMP"

    health "$TMP" || die "النسخة الجديدة مش سليمة، مكملتش"

    mv -T "$TMP" "$APP_DIR/releases/$name"; TMP=""
    switch_to "$name"

    if ! health "$APP_DIR/current"; then
        log "الفحص بعد التبديل فشل، برجّع"
        if [ -n "$prev" ]; then switch_to "$prev"; fi
        return 1
    fi
    log "اتنشرت $name"
    prune
}

do_rollback() {
    local cur target="" all i
    cur="$(current_release || true)"
    [ -n "$cur" ] || die "مفيش current أصلًا"
    if [ -n "$__{1:-}" ]; then
        target=$1
        if [ ! -d "$APP_DIR/releases/$target" ]; then
            log "خطأ: مفيش نسخة اسمها $target"
            exit 2
        fi
    else
        mapfile -t all < <(releases)
        for (( i = 1; i < $__{#all[@]}; i++ )); do
            if [ "$__{all[$i]}" = "$cur" ]; then target=$__{all[$((i - 1))]}; fi
        done
        [ -n "$target" ] || die "مفيش نسخة قبل $cur"
    fi
    switch_to "$target"
    log "رجعت من $cur لـ $target"
}

do_list() {
    local cur r n=0
    cur="$(current_release || true)"
    while IFS= read -r r; do
        n=$((n + 1))
        if [ "$r" = "$cur" ]; then echo "$r *"; else echo "$r"; fi
    done < <(releases)
    echo "العدد: $n"
}

# loaded with "source"? stop here: only the functions are wanted
# (from stdin, as in "ssh host bash -s < deploy.sh", BASH_SOURCE is empty: :-$0 keeps set -u quiet)
if [ "$__{BASH_SOURCE[0]:-$0}" != "$0" ]; then return 0; fi

trap cleanup EXIT
trap 'exit 130' INT     # so cleanup sees the real code, not the last command's 0
trap 'exit 143' TERM
cmd="$__{1:-}"
if [ $# -gt 0 ]; then shift; fi
NAME=""
while [ $# -gt 0 ]; do
    case "$1" in
        -s) [ $# -ge 2 ] || { echo "-s محتاج فولدر" >&2; exit 2; }; SRC=$2; shift 2 ;;
        -d) [ $# -ge 2 ] || { echo "-d محتاج فولدر" >&2; exit 2; }; APP_DIR=$2; shift 2 ;;
        -k) [[ $__{2:-} =~ ^[1-9][0-9]*$ ]] || { echo "-k محتاج رقم من 1 وطالع" >&2; exit 2; }; KEEP=$2; shift 2 ;;
        --dry-run) DRY=1; shift ;;
        -h|--help) usage; exit 0 ;;
        -*) echo "خيار مش معروف: $1" >&2; usage >&2; exit 2 ;;
        *) NAME=$1; shift ;;
    esac
done

case "$cmd" in
    deploy)   do_deploy ;;
    rollback) do_rollback "$NAME" ;;
    list)     do_list ;;
    prune)    prune ;;
    -h|--help) usage ;;
    *) echo "أمر مش معروف: $__{cmd:-(فاضي)}" >&2; usage >&2; exit 2 ;;
esac
~~~

[[v1]] نسخة سليمة اتنشرت الأول، و [[bad]] نفس الشكل بس [[app.sh --selftest]] بيرجّع 1:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali، /srv/app بتاع ali)
$ readlink /srv/app/current
/srv/app/releases/20261224-014045
$ ./deploy.sh deploy -s bad -d /srv/app; echo "exit=$?"
01:40:45  خطأ: فيه نسخة بنفس الاسم 20261224-014045 (استنى ثانية)
01:40:45  خرج بالكود 1
exit=1
$ readlink /srv/app/current
/srv/app/releases/20261224-014045
$ ls -A /srv/app/releases | grep -c '^\.tmp-'
0
~~~

**ليه كده:**
- [[health "$TMP"]] بيتنده على النسخة وهي لسه في الفولدر المؤقت، قبل [[mv -T]] وقبل التبديل. فشلت، فـ [[die]] خرج بـ 1 و [[current]] متلمسش.
- [[trap cleanup EXIT]] مسح [[.tmp-...]] وسجّل الكود. و [[grep -c '^\.tmp-']] = 0.
- [[log]] بيكتب على stderr، فلو حد بيقرا ناتج [[list]] من سكربت تاني، الرسايل مش هتختلط بيه.

**الغلطة الشائعة:** تفحص بعد التبديل بس. ساعتها النسخة المكسورة بتبقى شغالة لحظات لحد ما الفحص يرجّع، والمستخدم بيشوف الغلط. الفحص قبل التبديل هو أرخص فشل: محدش حس بحاجة.` },
            { lvl: 'تطبيق', t: R`بدّل [[--selftest]] بفحص حقيقي: [[health]] بتشغّل النسخة على بورت جانبي [[python3 -m http.server 8090 --directory "$dir" &]]، وتعمل [[curl -fsS -o /dev/null --retry 3 --retry-connrefused http://127.0.0.1:8090/health]]، وتقفل السيرفر بـ [[kill]] في الآخر مهما كانت النتيجة. انشر نسخة مفيهاش ملف [[health]].`, done: R`[[curl -f]] رجّع 22 ([[The requested URL returned error: 404]])، والنشر وقف قبل التبديل و [[echo $?]] بيطبع 1 و [[readlink current]] متغيّرش. و [[pgrep -f http.server]] بعدها مبيلاقيش السيرفر الجانبي. ونسخة فيها [[health]] بتعدّي وبتتنشر.`, sol: R`[[health]] الجديدة اتحطت مكان القديمة في [[deploy.sh]] ([[deploy-http.sh]]). [[withhealth]] فيها ملف [[health]]، و [[nohealth]] لأ:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، python3، curl، يوزر ali)
$ diff deploy.sh deploy-http.sh
53,56c53,60
<     local dir="$1"
<     [ -f "$dir/app.sh" ] || { log "فحص: مفيش app.sh"; return 1; }
<     bash "$dir/app.sh" --selftest >/dev/null 2>&1 || { log "فحص: selftest فشل"; return 1; }
<     return 0
---
>     local dir="$1" pid rc=0
>     python3 -m http.server 8090 --bind 127.0.0.1 --directory "$dir" >/dev/null 2>&1 &
>     pid=$!
>     curl -fsS -o /dev/null --retry 3 --retry-connrefused --retry-delay 1 \
>         http://127.0.0.1:8090/health || rc=$?
>     kill "$pid" 2>/dev/null; wait "$pid" 2>/dev/null || true
>     if [ "$rc" -ne 0 ]; then log "فحص: /health رجّع غلط (curl $rc)"; fi
>     return "$rc"
$ ./deploy-http.sh deploy -s withhealth -d /srv/app; echo "exit=$?"
01:40:45  ببني في /srv/app/releases/.tmp-DGrHsH
curl: (7) Failed to connect to 127.0.0.1 port 8090 after 0 ms: Couldn't connect to server
curl: (7) Failed to connect to 127.0.0.1 port 8090 after 0 ms: Couldn't connect to server
01:40:47  اتنشرت 20261224-014045
exit=0
$ ./deploy-http.sh deploy -s nohealth -d /srv/app; echo "exit=$?"
01:40:48  ببني في /srv/app/releases/.tmp-oG7nCp
curl: (7) Failed to connect to 127.0.0.1 port 8090 after 0 ms: Couldn't connect to server
curl: (22) The requested URL returned error: 404
01:40:49  فحص: /health رجّع غلط (curl 22)
01:40:49  خطأ: النسخة الجديدة مش سليمة، مكملتش
01:40:49  بشيل المؤقت /srv/app/releases/.tmp-oG7nCp
01:40:49  خرج بالكود 1
exit=1
$ readlink /srv/app/current
/srv/app/releases/20261224-014045
$ pgrep -fa "http.server 8090" || echo "مفيش سيرفر جانبي شغال"
مفيش سيرفر جانبي شغال
$ curl -fsS -o /dev/null http://127.0.0.1:8090/health; echo "curl=$?"
curl: (7) Failed to connect to 127.0.0.1 port 8090 after 0 ms: Couldn't connect to server
curl=7
~~~

**ليه كده:**
- [[python3 -m http.server 8090 --directory "$dir" &]] بيشغّل النسخة على بورت جانبي في الخلفية، و [[$!]] رقمه.
- [[--retry 3 --retry-connrefused --retry-delay 1]]: السيرفر بياخد لحظة يفتح، فأول محاولة بتاخد [[Couldn't connect]] (كود 7) وبيعيد. السطور دي ظاهرة لأن [[-S]] بيطبع كل خطأ، حتى اللي هيتعاد.
- [[-f]]: أي رد 400 أو أكتر = فشل. [[nohealth]] رجّعت 404 فـ [[curl]] خرج بـ 22، والنشر وقف قبل التبديل.
- [[kill "$pid"; wait "$pid" || true]] بيتنفذ في الحالتين (نجح أو فشل)، قبل [[return]]. عشان كده [[pgrep]] ملقاش حاجة، والبورت مقفول ([[curl]] كود 7).

**الغلطة الشائعة:** تكتب [[curl ... || return 1]] على طول. الدالة بترجع من غير ما توصل لسطر [[kill]]، والسيرفر الجانبي بيفضل شغال على 8090، والنشرة الجاية بتفحص **السيرفر القديم ده** وتعدّي غلط (ده اللي هيحصل حسب ترتيب الأوامر؛ النسخة الغلط دي متجرّبتش هنا). خزّن الكود في متغيّر ([[|| rc=$?]])، اقفل، وبعدين ارجع.` },
            { lvl: 'تحدي', t: R`طوّر [[rollback]]: [[rollback NAME]] يرجع لنسخة معيّنة، ويرفض اسم مش موجود، ويرفض لو مفيش نسخة قبل الحالية.`, done: R`[[./deploy.sh rollback 20261028-173719]] بيخلّي [[readlink current]] يشاور عليها. اسم غلط بيطبع رسالة و [[echo $?]] بيطبع 2 و [[current]] متغيّرش. ومع نسخة واحدة بس، [[rollback]] بيقول «مفيش نسخة قبلها» و [[echo $?]] مش صفر.`, sol: R`[[rollback]] بالاسم موجود في [[do_rollback]] في [[deploy.sh]] (تمرين «سريع» فوق):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ ./deploy.sh rollback -d /srv/app; echo "exit=$?"
01:40:50  خطأ: مفيش نسخة قبل 20261224-014049
01:40:50  خرج بالكود 1
exit=1
$ ./deploy.sh list -d /srv/app
20261224-014049
20261224-014051
20261224-014052 *
العدد: 3
$ ./deploy.sh rollback 20261224-014049 -d /srv/app; echo "exit=$?"
01:40:52  رجعت من 20261224-014052 لـ 20261224-014049
exit=0
$ readlink /srv/app/current
/srv/app/releases/20261224-014049
$ ./deploy.sh rollback 20000101-000000 -d /srv/app; echo "exit=$?"
01:40:52  خطأ: مفيش نسخة اسمها 20000101-000000
01:40:52  خرج بالكود 2
exit=2
$ readlink /srv/app/current
/srv/app/releases/20261224-014049
$ ./deploy.sh rollback -d /srv/app; echo "exit=$?"
01:40:52  خطأ: مفيش نسخة قبل 20261224-014049
01:40:52  خرج بالكود 1
exit=1
~~~

**ليه كده:**
- أول [[rollback]] كان والنسخة واحدة: الحلقة بتدوّر على النسخة الشغالة وتاخد اللي قبلها، ملقتش، فـ «مفيش نسخة قبل» و 1.
- [[rollback NAME]]: لو [[releases/NAME]] فولدر موجود، [[switch_to]] نفس التبديل الذرّي. و [[list]] بعدها هتعلّم عليها.
- اسم مش موجود: رسالة و **2** (غلط في الاستخدام، زي خيار غلط)، و [[current]] زي ما هو.
- آخر [[rollback]] رجّع 1 لأن الشغالة دلوقتي هي الأقدم، فمفيش قبلها.

**الغلطة الشائعة:** تعمل [[rollback]] بـ [[ln -sfn "$APP_DIR/releases/$1"]] من غير ما تفحص الاسم. اسم غلط هيخلّي [[current]] رابط مكسور، والموقع كله يقع في لحظة ([[ln -s]] بيعمل رابط لأي مسار حتى لو مش موجود، زي الرابط المكسور اللي اتعمل جوه [[r1]] في أول تمرين في «شكل النشر»).` },
          ],
          flag: "script",
          mac: ["both", R`الفحص والرجوع شغالين على الماك زي ما هما. اللي محتاج تغيير هو [[mv -T]] بس (درس ١).`],
          deep: {
            why: R`النشر اللي مفيهوش فحص معناه إن المستخدم هو اللي هيكتشف المشكلة. واللي مفيهوش رجوع معناه إنك هتصلّح وانت تحت ضغط على سيرفر حي.`,
            how: R`الفحص قبل التبديل بيمسك أغلب المشاكل: ملف ناقص، أو خطأ في الكتابة، أو اعتمادية مش متسطبة. وهو **أرخص** فشل ممكن: القديم شغال، والمستخدم محسش بحاجة.

الفحص بعد التبديل بيمسك نوع تاني: حاجات بتعتمد على المسار النهائي. تطبيق بيقرا إعداداته من [[/srv/app/current/config]] مش هيعرف يقراها وهو لسه في فولدر مؤقت. وصلاحيات الملفات بتتغيّر مع [[mv]] أحيانًا.

[[prev="$(current_release || true)"]] — الـ [[|| true]] مهمة مع [[set -e]]: أول نشرة مفيش فيها [[current]]، والدالة بترجّع ١، والسكربت كان هيقف. و [[|| true]] بتخلي الناتج فاضي بدل ما توقّف.

وعشان الرجوع يشتغل، النسخة القديمة لازم تفضل موجودة. وده السبب اللي يخلي التقليم (درس ٥) يحتفظ بأكتر من واحدة، ومبيمسحش النسخة الشغالة أبدًا.

والفحص هنا بسيط ([[--selftest]]). في الواقع ممكن يكون: [[curl -fsS localhost:8080/health]]، أو استعلام على قاعدة البيانات، أو [[systemctl is-active]]. المهم إنه يرجّع صفر/مش صفر، وإنه يفحص حاجة **حقيقية** مش مجرد إن العملية شغالة.

والفحص اللي بيفحص الوجود بس (الملف موجود؟) بيعدّي نسخة مكسورة. عشان كده عندنا فحصين: الوجود والتشغيل.`,
            when: R`أي نشر على حاجة بيستخدمها حد. وأي عملية بتستبدل حاجة شغالة.`,
            mistakes: R`تفحص بعد التبديل بس، فنسخة مكسورة بتوصل للمستخدم لثواني. أو تنسى [[|| true]] مع [[current_release]] فأول نشرة تفشل. أو تمسح النسخة القديمة قبل ما تتأكد من الجديدة. أو يبقى الفحص «العملية شغالة؟» بدل «التطبيق بيرد صح؟».`
          },
          teach: R`## فحصين، مش واحد

~~~text
ابني في مؤقت ──> [فحص ١] ──> الاسم النهائي ──> بدّل الرابط ──> [فحص ٢] ──> تم
                     │                                              │
                   فشل: قف                                    فشل: ارجع
              (القديم شغال، محدش حس)                      (ثواني وترجع)
~~~

| | بيمسك إيه |
|---|---|
| **قبل التبديل** | ملف ناقص، غلطة كتابة، اعتمادية مش متسطبة |
| **بعد التبديل** | حاجات بتعتمد على المسار النهائي: إعدادات، صلاحيات، روابط |

الفحص الأول هو **أرخص فشل ممكن**: القديم شغال، والمستخدم محسش بحاجة.

---

## ١. الفحص نفسه

~~~bash deploy.sh
health() {
    local dir="$1"
    [ -f "$dir/app.sh" ] || { log "فحص: مفيش app.sh"; return 1; }
    bash "$dir/app.sh" --selftest >/dev/null 2>&1 || { log "فحص: selftest فشل"; return 1; }
    return 0
}
~~~

فحصين جوه واحد: **الوجود** و**التشغيل**. اللي بيفحص الوجود بس بيعدّي نسخة مكسورة.

> في الواقع، [[--selftest]] ممكن تبقى [[curl -fsS localhost:8080/health]] أو استعلام على الـ DB. المهم: يرجّع صفر/مش صفر، ويفحص حاجة **حقيقية** مش بس إن العملية شغالة.

---

## ٢. التجربة: ننشر نسخة مكسورة

[[app.sh]] بتاعتها [[--selftest]] بترجّع ١:

~~~text اتشغّل فعلًا · Debian 12 · bash 5.2
قبل: 20261028-173720

17:37:21  ببني في /srv/app/releases/.tmp-mp7PN0
17:37:21  فحص: selftest فشل
17:37:21  خطأ: النسخة الجديدة مش سليمة، مكملتش
17:37:21  بشيل المؤقت /srv/app/releases/.tmp-mp7PN0
17:37:21  خرج بالكود 1
كود الخروج: 1

current لسه: 20261028-173720
التطبيق: النسخة التانية
فيه فولدر مؤقت فاضل؟ 0
~~~

تلات حاجات في الناتج ده:

- السكربت **وقف قبل التبديل**.
- [[current]] متغيّرش، والتطبيق لسه بيشتغل.
- الـ [[trap]] (درس ٣) مسح المؤقت لوحده.

---

## ٣. [[|| true]] اللي شكلها غريبة

~~~bash
local prev; prev="$(current_release || true)"
~~~

أول نشرة مفيش فيها [[current]]، فـ [[current_release]] بترجّع ١، و [[set -e]] كانت هتوقّف السكربت.

[[|| true]] بتقول: «لو فشلت، خليها نجاح والناتج فاضي». ودي الطريقة الصح تقول «مش موجود ده مقبول».

> وخزّن [[prev]] **قبل أي تغيير**. بعد التبديل مش هتعرف القديم كان إيه.

---

## ٤. الرجوع التلقائي

~~~bash لو الفحص التاني فشل
if ! health "$APP_DIR/current"; then
    [ -n "$prev" ] && {
        ln -sfn "$APP_DIR/releases/$prev" "$APP_DIR/.current.new"
        mv -T "$APP_DIR/.current.new" "$APP_DIR/current"
    }
    return 1
fi
~~~

نفس عملية التبديل بالظبط، بس للقديم. ثانية واحدة.

---

## ٥. و [[rollback]] اليدوي

للحالة اللي النشر فيها نجح والمشكلة ظهرت بعد ساعة:

~~~bash
./deploy.sh rollback
~~~

~~~text اتشغّل فعلًا
17:37:21  رجعت من 20261028-173720 لـ 20261028-173719
كود: 0
بقى: 20261028-173719
التطبيق: النسخة الأولى
~~~

الترتيب النصي لأسماء النسخ (درس ١) هو اللي خلّى «اللي قبلها» سطرين.

---

## ٦. شرط عشان الرجوع يشتغل

**النسخة القديمة لازم تفضل موجودة.**

وده السبب اللي يخلي التقليم في درس ٥ يحتفظ بأكتر من واحدة، ومبيمسحش الشغالة أبدًا.

---

## الخلاصة

- فحصين: قبل التبديل وبعده، وكل واحد بيمسك نوع مختلف.
- الفحص الأول هو أرخص فشل: القديم شغال.
- [[|| true]] للحاجة اللي «مش موجودة» فيها مقبولة.
- خزّن [[prev]] قبل أي تغيير.
- الرجوع = نفس التبديل، للقديم.
- متمسحش القديم قبل ما تتأكد من الجديد.`,
          sol: R`نشر نسخة مكسورة، والناتج الحقيقي: وقف قبل التبديل، و [[current]] متغيّرش، والمؤقت اتمسح لوحده.`,
          solCode: R`./deploy.sh deploy -s ./bad -d /srv/app; echo "كود الخروج: $?"

# الناتج (اتشغّل فعلًا على Debian 12 و bash 5.2):
# 17:37:21  ببني في /srv/app/releases/.tmp-mp7PN0
# 17:37:21  فحص: selftest فشل
# 17:37:21  خطأ: النسخة الجديدة مش سليمة، مكملتش
# 17:37:21  بشيل المؤقت /srv/app/releases/.tmp-mp7PN0
# 17:37:21  خرج بالكود 1
# كود الخروج: 1
#
# current لسه: 20261028-173720
# التطبيق: النسخة التانية
# فيه فولدر مؤقت فاضل؟ 0`,
          ref: [
            { t: R`curl(1): -f و --retry و --retry-connrefused`, url: "https://curl.se/docs/manpage.html" },
            { t: R`Python docs: http.server`, url: "https://docs.python.org/3/library/http.server.html" },
            { t: R`readlink(1): -f`, url: "https://man7.org/linux/man-pages/man1/readlink.1.html" },
          ],
          pre: [
            "bash/curl",
            "bash/مشروع ٢ — trap: نضّف مهما حصل",
          ],
        },

        {
          cmd: "مشروع ٢ — التقليم والخدمة",
          title: "احتفظ بـ N نسخة، وخلي systemd يشغّل الجديد",
          learn: R`تمسح النسخ القديمة من غير ما تلمس الشغالة، وتربط النشر بإعادة تحميل الخدمة.`,
          out: R`القرص مبيمتليش، والخدمة بتاخد النسخة الجديدة.`,
          use: {
            prog: R`سياسة الاحتفاظ (retention) قرار تصميم: كل ما تحتفظ بأكتر، كل ما ترجع لأبعد، وكل ما تدفع مساحة أكتر.`,
            net: R`القرص اللي بيمتلي من نسخ نشر قديمة سبب حقيقي لتعطّل سيرفرات. والخدمة اللي مش بتاخد النسخة الجديدة سبب حقيقي لـ «أنا نشرت وهو مش متغيّر».`,
            cs: R`[[reload]] مقابل [[restart]]: الأول بيخلي العملية تقرا إعداداتها من غير ما تموت، والتاني بيقتلها ويفتحها. الفرق هو وجود فترة توقف من عدمه.`,
          },
          desc: R`فاضل حاجتين عشان الأداة تبقى كاملة.

**التقليم.** كل نشرة بتسيب فولدر. بعد مية نشرة، مية فولدر. والتقليم ليه شرطين:

امسح الأقدم، واحتفظ بآخر [[N]].
**ومتمسحش الشغالة أبدًا** — حتى لو هي الأقدم.

الشرط التاني بيحصل فعلًا: لو نشرت ٥ نسخ وبعدين رجعت للأولى، النسخة الشغالة بقت أقدم حاجة عندك. والتقليم اللي بيمسح بالترتيب من غير ما يبص على [[current]] هيمسح الأرض من تحتك.

**الخدمة.** التطبيق شغال كخدمة، والخدمة لازم تعرف إن فيه نسخة جديدة.

وهنا الفرق بين [[restart]] و [[reload]]:

[[systemctl restart]] بيقتل العملية ويفتحها تاني. فيه فترة توقف.
[[systemctl reload]] بيبعت إشارة للعملية تقرا من تاني من غير ما تموت. مفيش توقف — بس التطبيق لازم يكون بيدعمها.

ولو التطبيق مش بيدعم [[reload]]، فيه طريقة تالتة بتدي نفس النتيجة: شغّل النسخة الجديدة على بورت تاني، افحصها، وبعدين بدّل في [[nginx]] واعمل [[reload]] **لـ nginx** بدل التطبيق.

والـ unit file بيشاور على [[current]] الثابت، مش على نسخة بعينها — وده اللي بيخلي تبديل الرابط كفاية.`,
          example: R`prune() {
    local all keep_from cur i
    mapfile -t all < <(releases)
    [ "$__{#all[@]}" -gt "$KEEP" ] || return 0
    keep_from=$(( $__{#all[@]} - KEEP ))
    cur="$(current_release || true)"
    for (( i = 0; i < keep_from; i++ )); do
        [ "$__{all[$i]}" = "$cur" ] && continue
        log "بمسح النسخة القديمة $__{all[$i]}"
        rm -rf "$__{APP_DIR:?}/releases/$__{all[$i]}"
    done
}`,
          lines: [
            R`دالة [[prune]] (يعني «تقليم»): بتمسح النسخ القديمة وبتسيب آخر [[KEEP]] نسخة، عشان كل نشرة بتسيب فولدر والقرص هيتملي مع الوقت.`,
            R`بنعلن كل متغيرات الدالة [[local]] في سطر واحد. [[local]] بتخليهم يعيشوا جوه الدالة بس، فمثلًا [[i]] هنا ميدوسش على [[i]] في لوب بره بتنادي [[prune]].`,
            R`[[mapfile -t all]] بتقرا سطور وبتحط كل سطر عنصر في مصفوفة [[all]]، و [[-t]] بتشيل الـ newline من آخر كل سطر. و [[< <(releases)]] بتدّيها ناتج [[releases]] (أسماء النسخ مترتبة من الأقدم) كأنه ملف. ليه مش [[|]]؟ لأن مع [[|]] [[mapfile]] نفسها بتشتغل في شيل فرعي، والمصفوفة بتضيع أول ما السطر يخلص.`,
            R`[[$__{#all[@]}]] هو عدد عناصر المصفوفة، يعني عدد النسخ. و [[-gt]] يعني «أكبر من». لو العدد مش أكبر من [[KEEP]] (أقل أو قده)، مفيش حاجة تتمسح فـ [[|| return 0]] بتخرج من الدالة بنجاح.`,
            R`[[$(( ))]] بتعمل حساب: عدد النسخ ناقص اللي هنحتفظ بيهم = عدد النسخ القديمة اللي هتتمسح. مثلًا ٥ نسخ و [[KEEP=3]] يبقى [[keep_from]] = ٢، يعني أول اتنين في المصفوفة (الأقدم).`,
            R`بنجيب اسم النسخة اللي [[current]] بيشاور عليها دلوقتي، عشان نحميها من المسح. و [[|| true]] عشان لو مفيش [[current]] لسه، الدالة متفشلش و [[set -e]] ميوقّفش السكربت.`,
            R`لوب بالشكل بتاع C: [[i]] يبدأ من ٠ (أقدم نسخة عشان المصفوفة مترتبة)، ويفضل شغال طول ما [[i]] أصغر من [[keep_from]]، و [[i++]] بتزوّده واحد كل لفة. فبنعدّي على النسخ القديمة بس.`,
            R`**الشرط اللي بينقذك**: لو النسخة دي هي الشغالة، [[continue]] بتتخطاها وتروح للفة اللي بعدها. ده بيحصل لو رجعت لنسخة قديمة بـ rollback فبقت هي الأقدم، ومن غير السطر ده كنت هتمسح النسخة اللي التطبيق شغال منها.`,
            R`بنسجّل اسم كل نسخة قبل ما نمسحها، عشان لو حد دوّر بعدين على نسخة اختفت يلاقي في اللوج إمتى ومين مسحها.`,
            R`[[rm -rf]] بيمسح فولدر النسخة باللي جواه. و [[$__{APP_DIR:?}]] بتوقّف السكربت برسالة غلط لو [[APP_DIR]] فاضي أو مش معرّف، عشان من غيرها المسار كان هيبقى [[/releases/...]] من أول الجذر. والتنصيص حوالين المسار كله عشان أي مسافة متقسمهوش.`,
            R`[[done]] بيقفل لوب الـ [[for]].`,
            R`[[}]] بيقفل دالة [[prune]].`,
          ],
          try: R`انشر ٥ نسخ بـ [[-k 3]] وشوف عدد اللي فضل. وبعدين ارجع لأقدم نسخة بـ [[rollback]] وانشر تاني — المفروض اللي انت واقف عليها متتمسحش.`,
          practice: [
            { lvl: 'سريع', t: R`انشر ٥ مرات بـ [[-k 2]] (بينهم [[sleep 1]] عشان الأسماء تختلف) وعدّ النسخ.`, done: R`[[ls releases | wc -l]] بيطبع 2، و [[./deploy.sh list]] بيعرض آخر اتنين، والـ [[current]] على الأحدث.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ for i in 1 2 3 4 5; do ./deploy.sh deploy -s v1 -d /srv/app -k 2 2>/dev/null; sleep 1; done
$ ls /srv/app/releases | wc -l
2
$ ./deploy.sh list -d /srv/app
20261224-014055
20261224-014056 *
العدد: 2
$ readlink /srv/app/current
/srv/app/releases/20261224-014056
~~~

**ليه كده:**
- كل نشرة بتنده [[prune]] في الآخر. بـ [[-k 2]]، أي حاجة قبل آخر اتنين بتتمسح، فالعدد فضل 2.
- [[sleep 1]] لازم: الاسم بالثانية ([[%Y%m%d-%H%M%S]])، ونشرتين في نفس الثانية = نفس الاسم. [[deploy.sh]] بيرفض ده برسالة بدل ما يكتب فوق نسخة.
- [[list]] علّمت على الأحدث بـ [[*]].

**الغلطة الشائعة:** تخلي [[KEEP=1]]. ساعتها مفيش نسخة قديمة ترجع لها: [[rollback]] هيقول «مفيش نسخة قبل». زي ما حصل في تمرين «الفحص والرجوع» لما كانت النسخة واحدة. اتنين أقل حاجة، و 5 رقم معقول.` },
            { lvl: 'تطبيق', t: R`زوّد [[--dry-run]] للتقليم: بيطبع «همسح NAME» لكل نسخة كانت هتتمسح من غير ما يمسح.`, done: R`مع ٥ نسخ و [[-k 2 --dry-run]] بيطبع ٣ سطور «همسح»، و [[ls releases | wc -l]] بعدها لسه 5. ومن غير [[--dry-run]] بقى 2.`, sol: R`[[--dry-run]] موجود في [[prune]] في [[deploy.sh]]: لما [[DRY=1]] بيطبع ويكمّل من غير [[rm]]. النسخ الخمسة اتعملت بـ [[-k 10]] عشان محدش يتمسح:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ ls /srv/app/releases | wc -l
5
$ ./deploy.sh prune -d /srv/app -k 2 --dry-run; echo "exit=$?"
همسح 20261224-014057
همسح 20261224-014058
همسح 20261224-014059
exit=0
$ ls /srv/app/releases | wc -l
5
$ ./deploy.sh prune -d /srv/app -k 2; echo "exit=$?"
01:41:02  بمسح النسخة القديمة 20261224-014057
01:41:02  بمسح النسخة القديمة 20261224-014058
01:41:02  بمسح النسخة القديمة 20261224-014059
exit=0
$ ls /srv/app/releases | wc -l
2
~~~

**ليه كده:**
- نفس الحلقة ونفس الشروط، والفرق سطر واحد: [[if [ "$DRY" -eq 1 ]; then echo ...; continue; fi]] قبل [[rm]]. فاللي اتطبع هو بالظبط اللي اتمسح بعدها (نفس التلات أسامي).
- «همسح» بيتطبع على stdout عن قصد (مش [[log]] على stderr)، عشان ده الناتج اللي انت طالبه.

**الغلطة الشائعة:** تكتب [[--dry-run]] كحلقة لوحدها بتحاول تقلّد [[prune]]. بعد شوية الاتنين بيختلفوا، والـ dry-run بيقولك حاجة والحقيقي بيعمل حاجة تانية. خليه شرط جوه نفس الكود.` },
            { lvl: 'تحدي', t: R`اختبر الحمايتين: الأولى [[bash -c 'APP_DIR=; echo rm -rf "$__{APP_DIR:?}/releases/x"']] (بـ [[echo]] قبل [[rm]] عشان الأمان). والتانية: اعمل ٥ فولدرات نسخ بإيدك في [[APP_DIR]] تجربة، وخلّي [[current]] يشاور على **أقدمهم**، وحمّل الدوال بـ [[source]] ونادي [[prune]] بـ [[KEEP=2]].`, done: R`الأولى طبعت [[APP_DIR: parameter null or not set]] ومطبعتش سطر [[rm]] خالص، وكود الخروج مش صفر. والتانية: [[ls releases]] فيه ٣ نسخ: الأقدم (لأنها الشغالة) وأحدث اتنين، و [[readlink current]] لسه شغال.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ bash -c 'APP_DIR=; echo rm -rf "$__{APP_DIR:?}/releases/x"'; echo "exit=$?"
bash: line 1: APP_DIR: parameter null or not set
exit=127
$ ls app/releases; readlink app/current
20261201-100000
20261202-100000
20261203-100000
20261204-100000
20261205-100000
releases/20261201-100000
$ bash -c 'source ./deploy.sh; APP_DIR=$PWD/app; KEEP=2; prune'; echo "exit=$?"
01:41:02  بمسح النسخة القديمة 20261202-100000
01:41:02  بمسح النسخة القديمة 20261203-100000
exit=0
$ ls app/releases; readlink app/current; [ -d app/current ] && echo "current لسه شغال"
20261201-100000
20261204-100000
20261205-100000
releases/20261201-100000
current لسه شغال
~~~

**ليه كده:**
- [[$__{APP_DIR:?}]] مع [[APP_DIR]] فاضية: bash وقف السطر كله قبل ما ينفذ [[echo]]، وطبع [[parameter null or not set]]. يعني [[rm -rf "/releases/x"]] عمرها ما كانت هتتكتب.
- [[source ./deploy.sh]] حمّل الدوال بس، لأن السطر [[if [ "$__{BASH_SOURCE[0]:-$0}" != "$0" ]; then return 0; fi]] بيقف قبل الجزء اللي بيقرا الأوامر.
- [[prune]] بـ [[KEEP=2]] على ٥: المفروض يمسح أول تلاتة. أولهم هو [[current]] فاتساب، واتمسح التاني والتالت بس. فضل الأقدم (الشغال) وأحدث اتنين، و [[current]] لسه فولدر حقيقي.

**الغلطة الشائعة:** تقلّم بـ [[ls releases | head -n -2 | xargs rm -rf]]. ده بيمسح أقدم الأسامي من غير ما يسأل مين شغال، فبعد [[rollback]] لنسخة قديمة، التقليم الجاي هيمسح الأرض من تحت الموقع (النتيجة المتوقعة من الأمر؛ متجرّبتش هنا. الحالة اللي اتجرّبت هي [[prune]] الصح فوق).` },
          ],
          flag: "script",
          mac: ["linux", R`[[systemctl]] و [[systemd]] لينكس بس؛ على الماك المقابل [[launchctl]] و ملفات [[.plist]]، أو [[brew services]] للبرامج اللي اتسطبت بـ Homebrew. أما [[prune]] و [[mapfile]] فشغالين عادي على الماك لو bash نسخة ٤ أو أحدث ([[brew install bash]]).`],
          deep: {
            why: R`القرص اللي بيمتلي بيوقّف كل حاجة، والسبب بيبقى غير واضح لأن النسخ القديمة مش حاجة حد بيبص عليها. والخدمة اللي مش بتاخد النسخة الجديدة بتخلي النشر كأنه مش حصل.`,
            how: R`[[mapfile -t arr < <(cmd)]] هو الشكل الصح لملء مصفوفة. الـ [[< <( )]] اسمه process substitution: بيشغّل الأمر وبيدّي ملفه لـ [[mapfile]] في **نفس الشيل**. لو كتبت [[cmd | mapfile]]، الـ [[mapfile]] هتشتغل في شيل فرعي والمصفوفة هتضيع بعد الأنبوبة.

[[$__{APP_DIR:?}]] بتوقّف السكربت برسالة لو المتغير فاضي أو مش معرّف. حطها في أي [[rm -rf]] فيه متغير. من غيرها، [[APP_DIR]] فاضية معناها [[rm -rf /releases/...]].

و [[(( ))]] في [[for]] هي صيغة C، وبتشتغل على الأرقام من غير [[$]].

عن الخدمة: الـ unit file بيشاور على [[current]]:

~~~text /etc/systemd/system/myapp.service
[Service]
WorkingDirectory=/srv/app/current
ExecStart=/srv/app/current/app.sh
ExecReload=/bin/kill -HUP $MAINPID
Restart=on-failure
~~~

والنشر بيضيف في آخره [[systemctl reload myapp]] أو [[restart]]. والفرق إن [[reload]] بيبعت إشارة (عادة [[SIGHUP]]) للعملية الشغالة، والتطبيق لازم يكون ماسك الإشارة دي وبيعيد قراية حاجاته. لو مش بيدعمها، [[reload]] مش هتعمل حاجة — ودي غلطة بتخلي الناس تفتكر إنهم نشروا وهما لأ.

وفيه تفصيلة: [[WorkingDirectory=/srv/app/current]] بيتحل **وقت التشغيل**، فبعد تبديل الرابط العملية الشغالة لسه ماسكة الفولدر القديم. عشان كده [[restart]] محتاجة فعلًا لو التطبيق بيقرا ملفات من مجلده.

> ملاحظة أمانة: أوامر [[systemctl]] والـ unit file اللي فوق **متشغّلوش** في تجربة الدروس دي، لأن الاختبار كان جوه كونتينر Docker ومفيهوش systemd شغال. الصيغة من توثيق systemd الرسمي ومن درس [[systemctl]] في المستوى التاني. أما [[prune]] والنشر والرجوع فاتشغّلوا كلهم فعلًا.`,
            when: R`التقليم من أول يوم. وربط الخدمة أول ما التطبيق يبقى خدمة مش سكربت بتشغّله بإيدك.`,
            mistakes: R`تمسح بالترتيب من غير ما تستثني [[current]]. أو تنسى [[$__{APP_DIR:?}]] في [[rm -rf]]. أو تستخدم [[cmd | mapfile]] فالمصفوفة تطلع فاضية. أو تستخدم [[reload]] على تطبيق مش بيدعمها وتفتكر إنك نشرت. أو تحتفظ بنسخة واحدة فمتعرفش ترجع.`
          },
          teach: R`## حاجتين فاضلين

| | المشكلة لو مش موجودة |
|---|---|
| التقليم | القرص بيمتلي، والسبب مش واضح |
| ربط الخدمة | نشرت، والمستخدم لسه شايف القديم |

---

## ١. التقليم بشرطين

~~~bash deploy.sh
prune() {
    local all keep_from cur i
    mapfile -t all < <(releases)
    [ "$__{#all[@]}" -gt "$KEEP" ] || return 0
    keep_from=$(( $__{#all[@]} - KEEP ))
    cur="$(current_release || true)"
    for (( i = 0; i < keep_from; i++ )); do
        [ "$__{all[$i]}" = "$cur" ] && continue     # <-- الشرط اللي بينقذك
        rm -rf "$__{APP_DIR:?}/releases/$__{all[$i]}"
    done
}
~~~

الشرط التاني مش نظري: **انشر ٥ نسخ وارجع للأولى** — النسخة الشغالة بقت أقدم حاجة عندك، والتقليم اللي بيمسح بالترتيب هيمسح الأرض من تحتك.

---

## ٢. التجربة

نشرت ٥ نسخ بـ [[-k 3]]:

~~~text اتشغّل فعلًا · Debian 12 · bash 5.2
النسخ الموجودة:
20261028-173736
20261028-173737
20261028-173738
العدد: 3
current: 20261028-173738
~~~

---

## ٣. سطرين لازم تفهمهم

~~~bash
mapfile -t all < <(releases)
~~~

الـ [[< <( )]] اسمه process substitution: بيشغّل الأمر وبيدّي ناتجه لـ [[mapfile]] في **نفس الشيل**.

~~~bash ده مش هيشتغل
releases | mapfile -t all      # المصفوفة هتطلع فاضية
~~~

الأنبوبة بتشغّل الطرف التاني في **شيل فرعي**، والمصفوفة بتموت معاه.

~~~bash
rm -rf "$__{APP_DIR:?}/releases/$__{all[$i]}"
~~~

[[$__{VAR:?}]] بتوقّف السكربت برسالة لو المتغير فاضي. حطها في **أي** [[rm -rf]] فيه متغير. من غيرها، [[APP_DIR]] فاضية = [[rm -rf /releases/...]].

---

## ٤. الخدمة: الـ unit بيشاور على [[current]]

~~~text /etc/systemd/system/myapp.service
[Unit]
Description=My App
After=network.target

[Service]
WorkingDirectory=/srv/app/current
ExecStart=/srv/app/current/app.sh
ExecReload=/bin/kill -HUP $MAINPID
Restart=on-failure

[Install]
WantedBy=multi-user.target
~~~

**بيشاور على [[current]] الثابت**، مش على نسخة بعينها. وده اللي بيخلي تبديل الرابط كفاية.

---

## ٥. [[reload]] ولا [[restart]]؟

| | بيعمل إيه | فترة توقف |
|---|---|---|
| [[systemctl reload]] | بيبعت [[SIGHUP]]، والتطبيق بيعيد القراية | **مفيش** |
| [[systemctl restart]] | بيقتل العملية ويفتحها | **فيه** |

وفخ: [[reload]] على تطبيق **مش بيدعمها** مش بتعمل حاجة. التطبيق لازم يكون ماسك [[SIGHUP]]. ولو مش بيدعمها وافتكرت إنك نشرت، هتفضل تدوّر ساعة.

> و [[WorkingDirectory=/srv/app/current]] بيتحل **وقت التشغيل**. فبعد تبديل الرابط، العملية الشغالة لسه ماسكة الفولدر القديم. يعني لو التطبيق بيقرا ملفات من مجلده، [[restart]] محتاجة فعلًا.

---

## ٦. والطريقة التالتة: بدّل في nginx

لو التطبيق مش بيدعم [[reload]] ومش عايز توقف:

~~~text blue-green في أبسط صورة
١. شغّل النسخة الجديدة على بورت 8081 (القديمة على 8080)
٢. افحص 8081
٣. غيّر الـ upstream في nginx لـ 8081
٤. systemctl reload nginx      <-- nginx بيدعمها فعلًا
٥. وقّف 8080
~~~

الـ [[reload]] هنا بتاعة **nginx**، مش بتاعة تطبيقك.

---

## ٧. أمانة: إيه اللي اتجرّب وإيه اللي لأ

الاختبار كان جوه كونتينر Docker، ومفيهوش systemd شغال. يعني:

- **اتجرّب فعلًا:** النشر، والفحص، والرجوع، والتقليم، والـ trap، والتبديل الذرّي.
- **متجرّبش:** أوامر [[systemctl]] والـ unit file. الصيغة من توثيق systemd الرسمي، ومن درس [[systemctl]] في المستوى التاني.

---

## الخلاصة

- التقليم بشرطين: الأقدم، و**مش الشغالة**.
- [[mapfile -t a < <(cmd)]] مش [[cmd | mapfile]].
- [[$__{VAR:?}]] في أي [[rm -rf]] فيه متغير.
- الـ unit بيشاور على [[current]] الثابت.
- [[reload]] مفيهاش توقف — لو التطبيق بيدعمها فعلًا.`,
          sol: R`التقليم بناتجه الحقيقي: ٥ نشرات و [[-k 3]]، فضل ٣. والشرط اللي بيحمي النسخة الشغالة.`,
          solCode: R`for i in 1 2 3 4 5; do ./deploy.sh deploy -s ./v1 -d /srv/app -k 3; sleep 1; done
./deploy.sh list -d /srv/app

# الناتج (اتشغّل فعلًا على Debian 12 و bash 5.2):
# 20261028-173736
# 20261028-173737
# 20261028-173738
# العدد: 3
# current: 20261028-173738

# والسطر اللي بيحمي الشغالة:
#   [ "$__{all[$i]}" = "$cur" ] && continue`,
          ref: [
            { t: R`Bash manual: Shell Parameter Expansion (:? و :-)`, url: "https://www.gnu.org/software/bash/manual/html_node/Shell-Parameter-Expansion.html" },
            { t: R`Bash manual: Process Substitution`, url: "https://www.gnu.org/software/bash/manual/html_node/Process-Substitution.html" },
            { t: R`systemd.service(5): ExecReload و WorkingDirectory`, url: "https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html" },
            { t: R`flock(1)`, url: "https://man7.org/linux/man-pages/man1/flock.1.html" },
          ],
          pre: [
            "bash/systemctl",
            "bash/مشروع ٢ — الفحص والرجوع",
            "bash/scp / rsync",
            "bash/ssh",
          ],
        }
      ]
    }
]);
