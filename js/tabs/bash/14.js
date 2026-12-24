// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "معالجة النصوص",
      l: 3,
      projects: [
        { lvl: 'صغير', t: R`أكتر ١٠ زوار`, what: R`سكربت صغير [[top-ips.sh]] بياخد مسار لوج Nginx ويطبع أكتر ١٠ IPs بالعدد، بالسطر المشهور من درس «sort و uniq» و «awk». جرّبه على لوج عملته بإيدك فيه IP واحد مكرر كتير زي بوت.`, done: R`الـ IP اللي كررته أكتر بيطلع أول سطر بالعدد الصح، والناتج ١٠ سطور أو أقل، ولو الملف مش موجود بيطلع error من [[awk]] مش ناتج فاضي ساكت.`, sol: R`~~~bash top-ips.sh
#!/usr/bin/env bash
# top-ips.sh LOG: أكتر ١٠ IPs بعدد طلباتهم من لوج Nginx
set -o pipefail
log=$__{1:?الاستخدام: top-ips.sh /var/log/nginx/access.log}
awk '{print $1}' "$log" | sort | uniq -c | sort -rn | head -10
~~~

~~~text الناتج (لوج تجربة ٤٠ سطر: bot على 198.51.100.7 بيضرب كتير)
$ shellcheck top-ips.sh && echo clean
clean
$ wc -l < access.log; head -2 access.log
40
203.0.113.10 - - [23/Dec/2026:10:01:00 +0000] "GET / HTTP/1.1" 200 5120 "-" "Mozilla/5.0"
192.0.2.33 - - [23/Dec/2026:10:02:00 +0000] "GET /products HTTP/1.1" 200 20480 "-" "Mozilla/5.0"
$ top-ips.sh access.log
     15 198.51.100.7
     10 203.0.113.10
      5 192.0.2.33
      2 10.0.0.3
      2 10.0.0.1
      1 192.0.2.79
      1 192.0.2.71
      1 192.0.2.63
      1 192.0.2.55
      1 192.0.2.47
$ top-ips.sh access.log | wc -l
10
$ grep -c '^198.51.100.7 ' access.log
15
$ top-ips.sh nofile; echo "exit=$?"
awk: cannot open "nofile" (No such file or directory)
exit=2
~~~

**هتشوف إيه:** الـ bot فوق بـ 15 (نفس عدد [[grep -c]])، والناتج ١٠ سطور بالظبط رغم إن اللوج فيه IPs أكتر، وملف مش موجود بيطلّع رسالة awk وكود 2.

**كل جزء بيعمل إيه:**
- **[[$__{1:?...}]]:** من غير argument السكربت بيقف برسالة الاستخدام، بدل ما awk يستنى على stdin ويبان إنه معلّق.
- **[[set -o pipefail]]:** من غيره كود الـ pipe هو كود [[head]] (دايمًا 0)، فملف مش موجود كان هيرجّع 0 ونتيجة فاضية. معاه بيرجّع كود awk (2).
- **السلسلة:** [[awk '{print $1}']] الـ IP، و [[sort]] يجمّع، و [[uniq -c]] يعدّ، و [[sort -rn]] من الأكبر، و [[head -10]].

**الغلطة الشائعة:** على سيرفر ورا Cloudflare أو load balancer أول عمود هيبقى IP البروكسي نفسه لكل الطلبات. ساعتها الـ IP الحقيقي في [[X-Forwarded-For]] ولازم تظبط [[log_format]] الأول.` },
        { lvl: 'صغير', t: R`تقرير مبيعات من CSV`, what: R`ملف [[sales.csv]] فيه [[date,city,amount]]. طلّع إجمالي المبيعات لكل مدينة مترتبين من الأكبر بـ [[awk -F,]] (array زي تمرين [[awk]]) و [[sort -rn]]، ومن غير سطر العناوين.`, done: R`سطر لكل مدينة، ومجموع الأرقام كلها بيساوي [[awk -F, 'NR>1 {s+=$3} END {print s}' sales.csv]]، وكلمة [[city]] مش في الناتج.`, sol: R`~~~bash sales-report.sh
#!/usr/bin/env bash
# sales-report.sh FILE: إجمالي المبيعات لكل مدينة، من الأكبر
set -o pipefail
awk -F, 'NR>1 {total[$2] += $3} END {for (c in total) printf "%s %.2f\n", c, total[c]}' "$__{1:-sales.csv}" |
  sort -k2,2rn
~~~

~~~text sales.csv
date,city,amount
2026-12-01,Cairo,120.50
2026-12-01,Giza,80
2026-12-02,Cairo,300
2026-12-02,Alex,45.25
2026-12-03,Giza,200
2026-12-03,Tanta,15
2026-12-04,Cairo,10
~~~

~~~text الناتج
$ sales-report.sh sales.csv
Cairo 430.50
Giza 280.00
Alex 45.25
Tanta 15.00
$ sales-report.sh sales.csv | awk '{s+=$2} END {printf "%.2f\n", s}'; awk -F, 'NR>1 {s+=$3} END {printf "%.2f\n", s}' sales.csv
770.75
770.75
$ sales-report.sh sales.csv | grep -c city
0
~~~

**هتشوف إيه:** سطر لكل مدينة من الأكبر، ومجموع التقرير = مجموع العمود كله (770.75)، وكلمة [[city]] مش في الناتج.

**كل جزء بيعمل إيه:**
- **[[NR>1]]:** بيشيل سطر العناوين، من غيره كان هيطلع سطر [[city 0.00]].
- **[[total[$2] += $3]]:** array مفتاحها المدينة.
- **[[printf "%s %.2f\n"]]:** رقمين بعد العلامة دايمًا، فـ [[280]] بقت [[280.00]] والأعمدة شكلها واحد.
- **[[sort -k2,2rn]]:** بالعمود التاني كرقم من الأكبر، لأن [[for in]] ملوش ترتيب.

**الغلطة الشائعة:** ملف جاي من Excel بفاصلة جوه اسم المدينة ([["Giza, EG"]]) هيكسر [[-F,]] (تمرين [[cut]] الأخير)، وملف جاي من ويندوز آخر كل سطر [[\r]]: الرقم [[300\r]] awk بيقراه صح، بس لو المدينة آخر عمود هتبقى [[Cairo\r]] و [[Cairo]] اسمين مختلفين. [[tr -d '\r']] الأول.` },
        { lvl: 'متوسط', t: R`مقارن .env`, what: R`سكربت [[envcheck.sh]] بيقارن أسامي المتغيرات بس بين [[.env.example]] و [[.env]] بـ [[cut]] و [[sort]] و [[diff]] (درس «diff»)، وبيشيل الـ [[\r]] الأول بـ [[tr]] لو الملف جاي من ويندوز، وبيطبع «ناقص:» و «زيادة:».`, done: R`لو شلت متغير من [[.env]] بيظهر تحت «ناقص» واسمه بس من غير القيمة، ولو الملف محفوظ بـ CRLF النتيجة هي هي، ولو الاتنين متطابقين مبيطبعش حاجة غير «تمام».`, sol: R`~~~bash envcheck.sh
#!/usr/bin/env bash
# envcheck.sh [EXAMPLE] [ENV]: بيقارن أسامي المتغيرات بس (من غير القيم)
set -uo pipefail
example=$__{1:-.env.example} env=$__{2:-.env}
for f in "$example" "$env"; do
  [[ -r $f ]] || { echo "envcheck: مش لاقي $f" >&2; exit 2; }
done
names() {   # الاسم بس: من غير \r ولا تعليقات ولا سطور فاضية
  tr -d '\r' < "$1" | grep -vE '^[[:space:]]*(#|$)' | cut -d= -f1 | sort -u
}
d=$(diff <(names "$example") <(names "$env"))
if [[ -z $d ]]; then echo "تمام"; exit 0; fi
if grep -q '^<' <<< "$d"; then echo "ناقص:"; grep '^<' <<< "$d" | sed 's/^< /  /'; fi
if grep -q '^>' <<< "$d"; then echo "زيادة:"; grep '^>' <<< "$d" | sed 's/^> /  /'; fi
exit 1
~~~

~~~text الملفات
.env.example:
# app settings
PORT=3000
DB_URL=postgres://localhost/app
JWT_SECRET=change-me

SMTP_HOST=smtp.example.com

.env:
PORT=4000
DB_URL=postgres://db/app
JWT_SECRET=real-secret-value
SMTP_HOST=mail.example.com
~~~

~~~text الناتج
$ envcheck.sh; echo "exit=$?"
تمام
exit=0
$ sed -i '/^SMTP_HOST/d' .env; echo 'DEBUG=1' >> .env
$ envcheck.sh; echo "exit=$?"
ناقص:
  SMTP_HOST
زيادة:
  DEBUG
exit=1
$ sed -i 's/$/\r/' .env; cat -A .env | head -2
PORT=4000^M$
DB_URL=postgres://db/app^M$
$ envcheck.sh; echo "exit=$?"
ناقص:
  SMTP_HOST
زيادة:
  DEBUG
exit=1
$ envcheck.sh .env.example nope; echo "exit=$?"
envcheck: مش لاقي nope
exit=2
$ envcheck.sh | grep -c secret
0
~~~

**هتشوف إيه:** الملفين متطابقين في الأسامي فـ «تمام» رغم إن القيم مختلفة والـ example فيه تعليق وسطر فاضي. بعد ما شلنا [[SMTP_HOST]] وزوّدنا [[DEBUG]] ظهروا تحت «ناقص» و «زيادة» بالاسم بس. وبعد ما حوّلنا [[.env]] لـ CRLF ([[^M]]) النتيجة هي هي. ولا قيمة سرية ظهرت ([[grep -c secret]] = 0).

**كل جزء بيعمل إيه:**
- **[[names]]:** [[tr -d '\r']] الأول، وإلا [[PORT\r]] و [[PORT]] هيبقوا اسمين مختلفين وكل المتغيرات هتطلع ناقصة وزيادة في نفس الوقت. و [[grep -vE]] (بالنمط اللي في السكربت) يشيل السطور اللي أولها مسافات وبعدها [[#]] واللي فاضية، و [[cut -d= -f1]] الاسم، و [[sort -u]].
- **[[diff]] بين الاتنين:** سطور [[<]] في الـ example بس = ناقص، و [[>]] في [[.env]] بس = زيادة.
- **الأكواد:** 0 تمام، و 1 فيه فرق، و 2 ملف مش موجود، فينفع في CI: [[./envcheck.sh || exit 1]].

**الغلطة اللي حصلت:** أول نسخة كانت بتحط الناقص في متغير وتطبعه بـ [[sed <<< "$missing"]]، و shellcheck طلّع SC2001 (اقتراح استخدام [[$__{var//}]]). بقت تطبع من [[grep]] على طول. ولما شغّلنا shellcheck من غير [[LANG]] وقع بـ [[commitBuffer: invalid argument (invalid character)]] لأن الملف فيه عربي والـ locale [[C]]؛ [[LANG=C.UTF-8 shellcheck]] حلها.` },
        { lvl: 'متوسط', t: R`لوحة لوج Nginx`, what: R`أمر واحد (أو سكربت) بيطبع ٣ أقسام من نفس اللوج: عدد كل status code، وأكتر ٥ صفحات بتطلع 404، وإجمالي البايتات اللي اتبعتت بالـ MB. بـ [[awk]] و [[sort]] و [[uniq -c]] و [[grep]].`, done: R`مجموع أعداد الـ status codes بيساوي [[wc -l]] للوج، وأول صفحة 404 هي اللي كررتها أكتر في ملف التجربة، والـ MB هو مجموع العمود العاشر مقسوم على 1048576.`, sol: R`~~~bash nginx-dash.sh
#!/usr/bin/env bash
# nginx-dash.sh LOG: عدد كل status، وأكتر ٥ صفحات 404، وإجمالي البايتات بالـ MB
set -o pipefail
log=$__{1:?الاستخدام: nginx-dash.sh access.log}
[[ -r $log ]] || { echo "nginx-dash: مش قادر أقرا $log" >&2; exit 2; }
echo "== status codes"
awk '{print $9}' "$log" | sort | uniq -c | sort -rn
echo "== أكتر ٥ صفحات 404"
awk '$9 == 404 {print $7}' "$log" | sort | uniq -c | sort -rn | head -5
echo "== البايتات"
awk '{b += $10} END {printf "%.2f MB\n", b / 1048576}' "$log"
~~~

~~~text الناتج (نفس لوج التجربة ٤٠ سطر)
$ nginx-dash.sh access.log
== status codes
     20 404
     15 200
      5 500
== أكتر ٥ صفحات 404
     15 /wp-login.php
      4 /old-page
      1 /.env
== البايتات
0.13 MB
$ nginx-dash.sh access.log | awk '/^==/ {sec++} sec==1 && NF==2 {s+=$1} END {print s}'; wc -l < access.log
40
40
$ awk '{s+=$10} END {print s, s/1048576}' access.log
133810 0.127611
~~~

**هتشوف إيه:** مجموع أعداد الـ status (20 + 15 + 5) = 40 = عدد سطور اللوج، يعني ولا سطر ضاع. وأول صفحة 404 هي [[/wp-login.php]] اللي الـ bot بيجرّبها. والبايتات 133810 ÷ 1048576 = 0.1276 فاتقربت لـ 0.13.

**كل جزء بيعمل إيه:**
- **الأعمدة في شكل لوج Nginx العادي (combined):** [[$7]] المسار، و [[$9]] الـ status، و [[$10]] حجم الرد. التاريخ [[[23/Dec/2026:10:01:00]]] و [[+0000]] عمودين، و [["GET]] عمود لوحده، فالعدّ بيطلع كده.
- **[[$9 == 404]]:** مقارنة على العمود بالظبط، أدق من [[grep ' 404 ']] (حجم رد قيمته 404 كان هيتعد).
- **[[b / 1048576]]:** الميجا = 1024 × 1024 بايت.
- **سطر التحقق:** [[sec]] بيزيد مع كل عنوان [[==]]، فبنجمع العمود الأول من القسم الأول بس.

**الغلطة الشائعة:** لو [[log_format]] على السيرفر مختلف (فيه [[$request_time]] أو IP زيادة) الأعمدة بتتزحزح والأرقام بتطلع غلط من غير أي رسالة. بص على سطر واحد الأول وعِدّ الأعمدة بـ [[awk '{print NF}' | sort -u]].` },
        { lvl: 'كبير', t: R`تقرير لوج يومي متين`, what: R`سكربت [[logreport.sh]] أوله [[set -euo pipefail]] (هتفهمه بالتفصيل في «سكربت محترم»)، بياخد مسار اللوج، ويتأكد إنه موجود ومقروء وإلا يخرج بكود 2 ورسالة على stderr، ويشيل [[\r]] بـ [[tr]]، ويطلّع أقسام «لوحة لوج Nginx» في [[reports/$(date +%F).txt]]، ويكتب سطر في [[logreport.log]] بالوقت وعدد السطور. ولو اللوج فاضي يكتب تقرير فيه «مفيش زيارات» بدل ما يقع.`, done: R`تشغيله مرتين في نفس اليوم بيكتب نفس التقرير فوق القديم من غير تكرار، و [[logreport.log]] فيه سطرين. مسار غلط بيرجّع [[$?]] بـ 2، ولوج فاضي بيرجّع 0 والتقرير فيه الرسالة، و [[diff]] بين تقريرين لنفس اللوج مفيش ناتج.`, ext: R`زوّد مقارنة بتقرير امبارح بـ [[diff]]، وابعت التقرير لنفسك بـ [[curl]] على بوت تيليجرام، وشغّله من cron كل يوم بالليل.`, sol: R`~~~bash logreport.sh
#!/usr/bin/env bash
# logreport.sh LOG: تقرير يومي في reports/YYYY-MM-DD.txt وسطر في logreport.log
set -euo pipefail
log=$__{1:-}
if [[ -z $log || ! -f $log || ! -r $log ]]; then
  echo "logreport: «$log» مش ملف موجود ومقروء" >&2
  exit 2
fi
here=$(cd -- "$(dirname -- "$0")" && pwd)
mkdir -p -- "$here/reports"
out=$here/reports/$(date +%F).txt
tmp=$(mktemp)
trap 'rm -f -- "$tmp"' EXIT
tr -d '\r' < "$log" > "$tmp"
lines=$(wc -l < "$tmp")
{
  echo "تقرير $(basename -- "$log") — $lines سطر"
  if (( lines == 0 )); then
    echo "مفيش زيارات"
  else
    echo "== status codes"
    awk '{print $9}' "$tmp" | sort | uniq -c | sort -rn
    echo "== أكتر ٥ صفحات 404"
    awk '$9 == 404 {print $7}' "$tmp" | sort | uniq -c | sort -k1,1rn -k2 | head -5
    echo "== البايتات"
    awk '{b += $10} END {printf "%.2f MB\n", b / 1048576}' "$tmp"
  fi
} > "$out.part"
mv -- "$out.part" "$out"            # التقرير القديم بيتبدّل مرة واحدة، مفيش نص تقرير
printf '%s %s lines=%s\n' "$(date '+%F %T')" "$log" "$lines" >> "$here/logreport.log"
echo "اتكتب $out"
~~~

~~~text الشجرة بعد التشغيل
app/
├── logreport.sh
├── logreport.log
└── reports/
    └── 2026-12-23.txt
~~~

~~~text الناتج (اللوج جاي بـ CRLF، و empty.log فاضي)
$ app/logreport.sh access.log; echo "exit=$?"
اتكتب /root/lab/p4/app/reports/2026-12-23.txt
exit=0
$ cat app/reports/*.txt
تقرير access.log — 40 سطر
== status codes
     20 404
     15 200
      5 500
== أكتر ٥ صفحات 404
     15 /wp-login.php
      4 /old-page
      1 /.env
== البايتات
0.13 MB
$ cp app/reports/$(date +%F).txt first.txt; app/logreport.sh access.log >/dev/null; diff first.txt app/reports/$(date +%F).txt && echo "نفس التقرير"
نفس التقرير
$ ls app/reports; wc -l < app/logreport.log; cut -d" " -f3- app/logreport.log
2026-12-23.txt
2
access.log lines=40
access.log lines=40
$ app/logreport.sh nope.log; echo "exit=$?"
logreport: «nope.log» مش ملف موجود ومقروء
exit=2
$ app/logreport.sh; echo "exit=$?"
logreport: «» مش ملف موجود ومقروء
exit=2
$ app/logreport.sh empty.log; echo "exit=$?"; cat app/reports/$(date +%F).txt
اتكتب /root/lab/p4/app/reports/2026-12-23.txt
exit=0
تقرير empty.log — 0 سطر
مفيش زيارات
$ ls app/reports
2026-12-23.txt
~~~

**هتشوف إيه:** التشغيلين في نفس اليوم كتبوا نفس الملف ([[diff]] ساكت، وملف واحد في [[reports]])، و [[logreport.log]] فيه سطرين. مسار غلط أو من غير argument = كود 2 ورسالة على stderr. ولوج فاضي = كود 0 وتقرير فيه «مفيش زيارات».

**ترتيب البناء:**
1. الفحص الأول: [[-f]] ملف عادي (مش فولدر)، و [[-r]] مقروء. [[$__{1:-}]] عشان [[set -u]] ميوقعش السكربت لو مفيش argument قبل ما نطبع رسالتنا.
2. نسخة نضيفة من اللوج في [[mktemp]] من غير [[\r]]، و [[trap ... EXIT]] بيمسحها مهما حصل.
3. التقرير بيتكتب في [[.part]] وبعدين [[mv]]: لو السكربت وقع في النص التقرير القديم يفضل سليم بدل ما يبقى نص تقرير.
4. سطر في اللوج بالوقت وعدد السطور.

**كل جزء مهم:**
- **[[here=$(cd -- "$(dirname -- "$0")" && pwd)]]:** [[reports]] و [[logreport.log]] جنب السكربت مهما كان الفولدر اللي شغّلته منه (مهم لما cron يشغّله من [[/]]).
- **[[(( lines == 0 ))]]:** من غيره [[awk]] على ملف فاضي بيطبع [[0.00 MB]] والأقسام فاضية، والتقرير يبان بايظ.
- **[[sort -k1,1rn -k2]]:** ترتيب ثابت للصفحات اللي ليها نفس العدد (بالاسم)، عشان تقريرين لنفس اللوج يطلعوا متطابقين بالحرف.
- **[[$(date +%F)]]:** [[2026-12-23]]، فالملفات بتترتب صح بالاسم.

**الغلطة الشائعة:** [[set -e]] مع [[grep]] بيطلّعش حاجة: [[grep -c 404]] على لوج مفيهوش 404 بيرجّع 1 والسكربت بيقف ساكت. هنا الـ 404 بـ [[awk]] اللي بيرجّع 0 حتى لو ملقاش حاجة.` },
        { lvl: 'فكرة', t: R`حارس الـ API بتاعك`, what: R`اختار API عام بيرجّع JSON (أسعار، طقس، repos على GitHub...) واعمل أداة بتاخد منه الحقول اللي تهمك بس بـ [[jq]]، وتحفظها في ملف بالتاريخ، وتقارن بآخر مرة بـ [[diff]] وتقولك إيه اللي اتغيّر. انت اللي بتقرر تراقب إيه وإزاي يظهر.`, done: R`أول تشغيل بيحفظ لقطة، والتاني بيطبع الفرق بس أو «مفيش تغيير»، والـ JSON اللي بيتحفظ مترتب بـ [[jq -S]] عشان الـ diff ميطلعش فروق وهمية من ترتيب المفاتيح.`, ext: R`زوّد CSV للتاريخ كله تقدر تفتحه في Excel، وتنبيه لو قيمة عدّت رقم معين، وشغّله كل ساعة لما توصل لـ cron.`, sol: R`~~~bash apiwatch.sh
#!/usr/bin/env bash
# apiwatch.sh: ياخد الحقول اللي تهمك من API، ويحفظ لقطة بالتاريخ، ويقارن بآخر لقطة
set -euo pipefail
URL=$__{API_URL:-https://api.github.com/repos/jqlang/jq}
FIELDS=$__{API_FIELDS:-'{stars: .stargazers_count, forks: .forks_count, issues: .open_issues_count, pushed: .pushed_at}'}
DIR=$__{SNAP_DIR:-$HOME/.apiwatch}
mkdir -p -- "$DIR"
new=$DIR/$(date +%F-%H%M%S).json
trap 'rm -f -- "$new.part"' EXIT     # لو curl أو jq فشل منسيبش نص لقطة
curl -fsS --max-time 15 "$URL" | jq -S "$FIELDS" > "$new.part"
mv -- "$new.part" "$new"
prev=$(find "$DIR" -name '*.json' ! -path "$new" | sort | tail -1)
if [[ -z $prev ]]; then
  echo "أول لقطة: $new"; cat -- "$new"; exit 0
fi
if diff -q -- "$prev" "$new" >/dev/null; then
  echo "مفيش تغيير من $(basename -- "$prev" .json)"
  rm -f -- "$new"                   # منكررش نفس اللقطة
else
  echo "اتغيّر من $(basename -- "$prev" .json):"
  diff -- "$prev" "$new" | grep '^[<>]' || true
fi
~~~

~~~text الناتج (API_URL=file://.../api.json: نفس شكل رد GitHub في ملف محلي عشان نقدر نغيّره ونشوف الفرق)
$ apiwatch.sh
أول لقطة: /root/lab/p5/snaps/2026-12-23-142523.json
{
  "forks": 1600,
  "issues": 520,
  "pushed": "2026-12-20T10:00:00Z",
  "stars": 31000
}
$ apiwatch.sh
مفيش تغيير من 2026-12-23-142523
$ sed -i 's/31000/31012/; s/2026-12-20T10/2026-12-23T09/' api.json; apiwatch.sh
اتغيّر من 2026-12-23-142523:
<   "pushed": "2026-12-20T10:00:00Z",
<   "stars": 31000
>   "pushed": "2026-12-23T09:00:00Z",
>   "stars": 31012
$ ls snaps
2026-12-23-142523.json
2026-12-23-142526.json
$ API_URL=file:///nope.json apiwatch.sh; echo "exit=$?"; ls snaps
curl: (37) Couldn't open file /nope.json
exit=37
2026-12-23-142523.json
2026-12-23-142526.json
~~~

~~~text ومن غير API_URL على GitHub الحقيقي (أول ٣ سطور)
$ apiwatch.sh | head -3
أول لقطة: /root/lab/p5/real/2026-12-23-142526.json
{
  "forks": 2045,
~~~

**التصميم وليه:** الأداة بتحفظ الحقول اللي تهمك بس، مش الرد كله: رد GitHub فيه عشرات الحقول بتتغيّر كل شوية (زي [[updated_at]] و [[watchers]])، ولو حفظته كله كل مقارنة هتطلع فروق مش مهمة. والحقول والـ URL من متغيرات ([[API_URL]] و [[API_FIELDS]] و [[SNAP_DIR]]) فنفس السكربت يراقب أي API.

**كل جزء بيعمل إيه:**
- **[[jq -S]]:** بيرتّب المفاتيح أبجديًا ([[forks]] قبل [[issues]] قبل [[pushed]] قبل [[stars]]) مهما كان ترتيبها في الرد، فلو الـ API رجّع نفس البيانات بترتيب تاني الـ diff هيفضل ساكت.
- **[[curl -fsS --max-time 15]]:** [[-f]] يفشل على 404 و 500 بدل ما يدّي صفحة الغلط لـ jq، و [[-sS]] ساكت إلا الأخطاء، و [[--max-time]] ميعلّقش للأبد.
- **[[find ... ! -path "$new" | sort | tail -1]]:** آخر لقطة قبل دي، والأسامي بالتاريخ والوقت فالترتيب بالاسم = ترتيب زمني.
- **«مفيش تغيير» بيمسح اللقطة الجديدة:** الفولدر بيفضل فيه اللقطات اللي فيها تغيير بس (اتنين في التجربة مش تلاتة).

**الغلطة اللي حصلت:** أول نسخة لما curl فشل ([[file:///nope.json]]، كود 37) سابت ملف [[...json.part]] في الفولدر: [[set -e]] وقف السكربت بعد الـ pipe، بس الشيل كان فتح [[$new.part]] للكتابة قبلها. [[trap 'rm -f -- "$new.part"' EXIT]] بيمسحه في أي خروج، و [[ls snaps]] بعدها بقى فيه اللقطتين بس.` },
      ],
      n: "تحليل لوجات وملفات CSV",
      items: [
        {
          cmd: "sort و uniq",
          title: "رتّب وشيل التكرار",
          desc: R`[[sort]] بيرتب السطور، و [[uniq]] بيشيل السطور المكررة. مع بعض بيجاوبوا أسئلة زي «أكتر ١٠ IPs زاروا الموقع».

[[sort]] افتراضيًا أبجدي، فـ [[10]] تيجي قبل [[9]]. [[-n]] (numeric) يرتب كأرقام، و [[-r]] (reverse) يعكس فالأكبر فوق، و [[-u]] (unique) يرتب ويشيل التكرار مرة واحدة.

[[uniq]] بيشيل المتكرر لو جنب بعض بس، عشان كده لازم [[sort]] قبله. و [[uniq -c]] (count) بيكتب قبل كل سطر عدد تكراره. فالسطر المشهور في المثال: [[awk '{print $1}']] يطلّع أول عمود (الـ IP) من لوج Nginx، و [[sort]] يجمّع المتشابه جنب بعض، و [[uniq -c]] يعدّ، و [[sort -rn]] يرتب بالعدد من الأكبر، و [[head]] ياخد أول ١٠.`,
          example: R`sort names.txt
sort -u names.txt
awk '{print $1}' /var/log/nginx/access.log | sort | uniq -c | sort -rn | head`,
          try: "اعمل ملف فيه أسامي متكررة واعرف كل اسم اتكرر كام مرة.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اعمل [[names.txt]] بـ [[printf '%s\n' ali sara ali omar sara ali > names.txt]]، وشغّل [[sort names.txt | uniq -c | sort -rn]]، وبعدين نفس الأمر من غير أول [[sort]].`, done: R`مع [[sort]] بيطلع ٣ سطور بس: [[3 ali]] فوق، وبعده [[2 sara]]، وبعده [[1 omar]]. ومن غيره بيطلع ٦ سطور كل واحد قدامه ١، لأن مفيش اسمين متكررين جنب بعض.`, sol: R`~~~bash
printf '%s\n' ali sara ali omar sara ali > names.txt
sort names.txt | uniq -c | sort -rn
uniq -c names.txt | sort -rn
~~~

~~~text الناتج (ubuntu:24.04)
$ sort names.txt | uniq -c | sort -rn
      3 ali
      2 sara
      1 omar
$ uniq -c names.txt | sort -rn
      1 sara
      1 sara
      1 omar
      1 ali
      1 ali
      1 ali
~~~

**ليه كده:** [[uniq]] بيدمج السطور المتكررة **اللي جنب بعض بس**. أول [[sort]] بيحط كل الـ [[ali]] ورا بعض، فـ [[uniq -c]] بيعدّهم ٣ في سطر واحد. من غيره الملف [[ali sara ali omar sara ali]] مفيهوش ولا اسمين جنب بعض، فكل سطر بقى لوحده بعدد 1 (٦ سطور). و [[sort -rn]] في الآخر بيرتّب بالعدد كرقم ([[-n]]) من الأكبر ([[-r]]).

**الغلطة الشائعة:** [[cat file | uniq]] على لوج مش مترتب وتفتكر إن التكرار اتشال. الصح دايمًا [[sort | uniq]] أو [[sort -u]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** عندك ملف أحجام أو أرقام بورتات: [[printf '%s\n' 10 9 100 2 > n.txt]]. رتّبه بـ [[sort]] لوحده، وبعدين بـ [[sort -n]]، وبعدين بـ [[sort -rn | head -1]] عشان تطلع الأكبر.`, done: R`[[sort]] لوحده بيطلع [[10 100 2 9]] (ترتيب حروف)، و [[sort -n]] بيطلع [[2 9 10 100]]، والأخير بيطبع [[100]] بس.`, sol: R`~~~bash
printf '%s\n' 10 9 100 2 > n.txt
sort n.txt | tr '\n' ' '; echo
sort -n n.txt | tr '\n' ' '; echo
sort -rn n.txt | head -1
~~~

~~~text الناتج
$ sort n.txt | tr '\n' ' '; echo
10 100 2 9
$ sort -n n.txt | tr '\n' ' '; echo
2 9 10 100
$ sort -rn n.txt | head -1
100
~~~

**ليه كده:** [[sort]] من غير خيارات بيقارن حرف حرف زي القاموس: [[1]] قبل [[2]] قبل [[9]]، فـ [[10]] و [[100]] (أولهم 1) جم قبل [[2]]. [[-n]] بيقرا السطر كرقم كامل. و [[-rn | head -1]] الأكبر لأن الترتيب بقى من الأكبر وأخدنا أول سطر. ([[tr '\n' ' ']] بس عشان الناتج يبان في سطر واحد.)

**الغلطة الشائعة:** ترتّب أحجام أو بورتات أو أعداد بـ [[sort]] لوحده وتاخد أول سطر على إنه الأصغر.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** [[sales.csv]] فيه [[pen,2,5]] و [[bag,3,100]] و [[book,1,40]]. من [[sort --help]] لاقي إزاي تحدد الفاصل والعمود، ورتّبه بالسعر (العمود التالت) كرقم.`, done: R`[[-t]] للفاصل و [[-k]] للعمود. [[sort -t, -k3,3n sales.csv]] طبع [[pen,2,5]] وبعده [[book,1,40]] وبعده [[bag,3,100]]. و [[3,3]] معناها «من العمود ٣ لحد ٣»: من غير [[,3]] المفتاح بيكمّل لآخر السطر.`, sol: R`~~~bash
printf '%s\n' pen,2,5 bag,3,100 book,1,40 > sales.csv
sort --help | grep -E '^ +-(t|k),'
sort -t, -k3,3n sales.csv
~~~

~~~text الناتج
$ sort --help | grep -E '^ +-(t|k),'
  -k, --key=KEYDEF          sort via a key; KEYDEF gives location and type
  -t, --field-separator=SEP  use SEP instead of non-blank to blank transition
$ sort -t, -k3,3n sales.csv
pen,2,5
book,1,40
bag,3,100
$ sort -t, -k3 sales.csv
bag,3,100
book,1,40
pen,2,5
~~~

**ليه كده:** [[-t,]] بيقول إن الفاصل فاصلة، و [[-k3,3n]] المفتاح من العمود ٣ لحد العمود ٣ كرقم. آخر أمر من غير [[n]] رتّب [[100]] قبل [[40]] قبل [[5]] ترتيب حروف. ولو كتبت [[-k3n]] من غير [[,3]] المفتاح بيبدأ من العمود ٣ ويكمّل لآخر السطر؛ هنا العمود التالت هو الأخير فالناتج واحد، بس في ملف فيه أعمدة بعده الترتيب ممكن يتأثر بيها.

**الغلطة الشائعة:** [[sort -k3]] من غير [[-t,]]: الفاصل الافتراضي هو الانتقال من مسافة لحرف، والسطر كله مفيهوش مسافات، فالعمود ٣ مش موجود والترتيب بيبقى على السطر كله.` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** اكتب بإيدك [[access.log]] فيه ٢٠ سطر بشكل لوج Nginx من ٤ IPs، وكام سطر منهم status بتاعه 404. طلّع أكتر ٣ IPs جابوا 404 في سطر واحد بـ [[grep]] و [[awk]] و [[sort]] و [[uniq -c]] و [[head -3]].`, done: R`الناتج ٣ سطور بالظبط، كل سطر عدد وبعده IP ومترتبين من الأكبر. والعدد اللي قدام أول IP بيساوي اللي بيطلعه [[grep ' 404 ' access.log | grep -c '^IP ']] لنفس الـ IP.`, sol: R`~~~text access.log (٢٠ سطر من ٤ IPs، أول سطرين للشكل)
203.0.113.10 - - [23/Dec/2026:10:00:01 +0000] "GET / HTTP/1.1" 200 5120 "-" "Mozilla/5.0"
203.0.113.10 - - [23/Dec/2026:10:00:02 +0000] "GET /old HTTP/1.1" 404 162 "-" "Mozilla/5.0"
~~~

~~~bash
grep ' 404 ' access.log | awk '{print $1}' | sort | uniq -c | sort -rn | head -3
grep ' 404 ' access.log | grep -c '^198.51.100.7 '
~~~

~~~text الناتج
$ wc -l < access.log
20
$ grep ' 404 ' access.log | awk '{print $1}' | sort | uniq -c | sort -rn | head -3
      6 198.51.100.7
      2 203.0.113.10
      2 192.0.2.33
$ grep ' 404 ' access.log | grep -c '^198.51.100.7 '
6
~~~

**ليه كده:** [[grep ' 404 ']] بالمسافتين عشان يمسك الـ status بس، مش رقم 404 جوه مسار أو حجم. [[awk '{print $1}']] الـ IP، وبعدين السلسلة المشهورة: [[sort]] يجمّع، و [[uniq -c]] يعدّ، و [[sort -rn]] من الأكبر، و [[head -3]] أول ٣. والعد بـ [[grep -c]] للـ IP الأول طلع 6 زي اللي فوق بالظبط.

**الغلطة الشائعة:** [[grep 404]] من غير مسافات: سطر حجمه [[14040]] أو طلبه [[/page404]] هيتعد غلط. وفي الـ IP كمان [[^198.51.100.7 ]] بمسافة في الآخر، عشان [[198.51.100.70]] ميتحسبش معاه.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** [[du.txt]] فيه أحجام [[1.5M]] و [[512K]] و [[20K]] (كل واحد جنبه اسم بعد tab). [[sort -n du.txt]] بيرتّبهم إزاي؟ صلّحه.`, done: R`[[sort -n]] رتّب [[1.5M]] الأول وبعده [[20K]] وبعده [[512K]]: قرا الأرقام وتجاهل الحرف، فـ 1.5 أصغر من 20. [[sort -h]] رتّب [[20K]] و [[512K]] و [[1.5M]] صح. نفس الناتج في Git Bash. ده اللي بيخلي [[du -sh * | sort -h]] شغال.`, sol: R`~~~bash
printf '1.5M\tnode_modules\n512K\tsrc\n20K\tdocs\n' > du.txt
sort -n du.txt
sort -h du.txt
~~~

~~~text الناتج (ubuntu:24.04، وطلع نفسه في Git Bash)
$ sort -n du.txt
1.5M	node_modules
20K	docs
512K	src
$ sort -h du.txt
20K	docs
512K	src
1.5M	node_modules
~~~

**ليه كده:** [[-n]] بيقرا الرقم اللي في أول السطر ويقف عند أول حرف مش رقم، فبيشوف 1.5 و 20 و 512 ويتجاهل [[M]] و [[K]]. [[-h]] (human numeric) بيفهم اللواحق [[K]] و [[M]] و [[G]]، فـ 1.5M بقت أكبر من 512K. ده اللي بيخلّي [[du -sh * | sort -h]] يطلّع أكبر فولدر في الآخر.

**الغلطة الشائعة:** تخلط وحدات [[ls -lh]] و [[du -sh]] مع [[sort -n]] وتفتكر إن أكبر حاجة هي اللي رقمها أكبر.` },
          ],
          deep: {
            why: "عندك لوج فيه ١٠٠ ألف زيارة، وعايز تعرف أكتر ١٠ IPs زاروا الموقع، أو أكتر صفحة بتطلع 404. [[sort]] و [[uniq]] مع بعض بيعملوا ده في سطر واحد.",
            how: R`[[sort]] بيرتب السطور. افتراضيًا الترتيب أبجدي، وده بيخلي [[10]] تيجي قبل [[9]] لأنه بيقارن أول حرف. [[-n]] (من numeric) بيرتب كأرقام، و [[-r]] بيعكس (من الأكبر)، و [[-h]] بيفهم الأحجام زي 2K و 1G.

[[uniq]] بيشيل السطور المتكررة، بس فيه تفصيلة مهمة جدًا: بيشيل المتكرر لو «جنب بعض» بس. يعني لو السطور [[a b a]]، [[uniq]] هيسيبها زي ما هي. عشان كده دايمًا [[sort]] الأول، عشان المتشابه يتجمع جنب بعض، وبعدين [[uniq]].

و [[uniq -c]] بيعدّ كل سطر اتكرر كام مرة، ويكتب العدد قبله.

والسطر المشهور [[sort | uniq -c | sort -rn | head]] اقراه كده: رتّب عشان المتشابه يتجمع، وعدّ كل مجموعة، ورتّب بالعدد من الأكبر، وخد أول ١٠. ده «أكتر ١٠ حاجات تكرارًا» لأي حاجة.`,
            when: "أكتر IPs زيارة (عشان تكتشف بوت بيضرب الموقع)، أكتر صفحات 404، أكتر أخطاء في اللوج. و [[sort -u]] لما تحتاج لستة من غير تكرار.",
            mistakes: "[[uniq]] من غير [[sort]] قبله، والنتيجة تطلع غلط من غير أي رسالة error. وترتيب أرقام من غير [[-n]]."
          },
          teach: R`## [[sort]] بيرتّب السطور، و [[uniq]] بيشيل المتكرر لو جنب بعض

المثال ٣ سطور، والتالت هو اللي هتستخدمه كتير: «أكتر IPs زاروا الموقع». كله اتشغّل على أوبونتو 24.04 جوه Docker، على ملف تجربة [[names.txt]] فيه السطور دي بالترتيب:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04 جديد، كيوزر ali؛ اللوج متحط في /var/log/nginx/access.log قبلها)
ali@lab:~$ echo "LANG=$__{LANG:-(فاضي)}"; locale | head -1
LANG=C.UTF-8
LANG=C.UTF-8
ali@lab:~$ cat names.txt
Sara
ali
Omar
Ali
Sara
10
9
~~~

---

## ١. [[sort names.txt]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sort names.txt
10
9
Ali
Omar
Sara
Sara
ali
~~~

[[sort]] بيقارن السطور **حرف حرف من الشمال**، زي ترتيب القاموس. فيه ٣ حاجات غريبة في الناتج:

- [[10]] قبل [[9]]: لأنه بيقارن أول حرف بس الأول، و [[1]] أصغر من [[9]]. هو مش فاهم إن دول أرقام.
- الأرقام قبل الحروف، والكابيتال قبل السمول: ده ترتيب الـ locale اسمه [[C.UTF-8]] (أول سطرين في الناتج: ده اللي الجلسة هنا متظبطة عليه)، وللإنجليزي بيرتّب برقم الحرف زي [[C]] بالظبط. على أوبونتو Desktop بـ [[en_US.UTF-8]] الترتيب بيتجاهل الكابيتال تقريبًا، فـ [[ali]] هتيجي جنب [[Ali]].
- [[Sara]] اتكررت عادي: sort بيرتب بس، مش بيشيل.

### [[-n]]: رتّب كأرقام

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ printf '10\n9\n100\n' | sort
10
100
9
ali@lab:~$ printf '10\n9\n100\n' | sort -n
9
10
100
~~~

[[-n]] من numeric. و [[printf '10\n9\n100\n']] بيطبع التلات أرقام كل واحد في سطر ([[\n]] سطر جديد)، و [[|]] (pipe) بيدّي ناتجه لـ sort بدل الشاشة.

## ٢. [[sort -u names.txt]]

[[-u]] (unique) رتّب وشيل التكرار في خطوة واحدة:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sort -u names.txt
10
9
Ali
Omar
Sara
ali
~~~

[[Sara]] بقت مرة واحدة. بس [[Ali]] و [[ali]] لسه اتنين: بالنسبة له دول نصين مختلفين.

---

## ٣. السطر الطويل: أكتر IPs زيارة

~~~bash
awk '{print $1}' /var/log/nginx/access.log | sort | uniq -c | sort -rn | head
~~~

٥ أوامر متوصلة بـ [[|]]، وكل واحد بياخد ناتج اللي قبله. هنمشي معاه خطوة خطوة على لوج تجربة فيه ٦ زيارات:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ cat /var/log/nginx/access.log
41.33.10.5 - - [06/Oct/2026:10:00:01 +0000] "GET / HTTP/1.1" 200 612 "-" "curl/8.5"
41.33.10.5 - - [06/Oct/2026:10:00:02 +0000] "GET /about HTTP/1.1" 200 512 "-" "curl/8.5"
197.45.2.9 - - [06/Oct/2026:10:00:03 +0000] "GET /login HTTP/1.1" 404 153 "-" "Mozilla/5.0"
41.33.10.5 - - [06/Oct/2026:10:00:04 +0000] "GET /api HTTP/1.1" 500 20 "-" "curl/8.5"
102.40.7.1 - - [06/Oct/2026:10:00:05 +0000] "GET / HTTP/1.1" 200 612 "-" "Mozilla/5.0"
197.45.2.9 - - [06/Oct/2026:10:00:06 +0000] "GET / HTTP/1.1" 200 612 "-" "Mozilla/5.0"
~~~

### الخطوة ١: [[awk '{print $1}']]

[[awk]] بيقسم كل سطر عند المسافات، و [[$1]] أول حتة، وهي الـ IP (awk ليه درس لوحده جاي):

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ awk '{print $1}' /var/log/nginx/access.log
41.33.10.5
41.33.10.5
197.45.2.9
41.33.10.5
102.40.7.1
197.45.2.9
~~~

### الخطوة ٢: [[| sort]]

المتشابه بقى جنب بعض:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ awk '{print $1}' /var/log/nginx/access.log | sort
102.40.7.1
197.45.2.9
197.45.2.9
41.33.10.5
41.33.10.5
41.33.10.5
~~~

### الخطوة ٣: [[| uniq -c]]

[[uniq]] بيشيل السطر لو هو نفس اللي **فوقه مباشرة**، و [[-c]] (count) بيكتب قبله اتكرر كام مرة:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ awk '{print $1}' /var/log/nginx/access.log | sort | uniq -c
      1 102.40.7.1
      2 197.45.2.9
      3 41.33.10.5
~~~

### الخطوة ٤: [[| sort -rn]]

دلوقتي أول السطر رقم، فـ [[-n]] يرتب بيه كرقم، و [[-r]] (reverse) يعكس فالأكبر فوق:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ awk '{print $1}' /var/log/nginx/access.log | sort | uniq -c | sort -rn
      3 41.33.10.5
      2 197.45.2.9
      1 102.40.7.1
ali@lab:~$ awk '{print $1}' /var/log/nginx/access.log | sort | uniq -c | sort -rn | head
      3 41.33.10.5
      2 197.45.2.9
      1 102.40.7.1
~~~

### الخطوة ٥: [[| head]]

[[head]] بياخد أول ١٠ سطور بس. هنا عندنا ٣ فبيعدّيهم كلهم، بس على لوج حقيقي فيه آلاف الـ IPs هتاخد العشرة الأكتر.

---

## ليه [[sort]] لازم قبل [[uniq]]؟

نفس الملف من غير sort (فيه [[Ali Sara Ali Omar Sara Ali]] كل اسم في سطر):

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ uniq -c n2.txt
      1 Ali
      1 Sara
      1 Ali
      1 Omar
      1 Sara
      1 Ali
~~~

ولا سطر جنب سطر شبهه، فـ uniq شايف كل واحد لوحده. ومع sort:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sort n2.txt | uniq -c | sort -rn
      3 Ali
      2 Sara
      1 Omar
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[sort]] | رتّب السطور أبجديًا، والأرقام بتترتب كنص ([[10]] قبل [[9]]) |
| [[sort -n]] | رتّب بقيمة الرقم، فـ [[9]] قبل [[10]] قبل [[100]] |
| [[sort -r]] | اعكس الترتيب: من الأكبر للأصغر، أو من Z لـ A |
| [[sort -u]] | رتّب وشيل التكرار |
| [[uniq]] | شيل التكرار المتجاور |
| [[uniq -c]] | واكتب العدد قبل كل سطر |

> على الماك [[sort]] و [[uniq]] نسخ BSD، والـ flags دي ([[-n]] و [[-r]] و [[-u]] و [[-c]]) بنفس المعنى حسب الـ man page.

## flags تانية لـ sort

الملفات صغيرة ومقصودة: [[ver.txt]] فيه أرقام إصدارات وسطر بادئ بمسافتين، و [[ages.txt]] اسم وسن، و [[tie.txt]] فيه اتنين سنهم واحد:

~~~text اتشغّل فعلًا: تشغيلة واحدة لجداول الـ flags في الوحدة دي (container أوبونتو 24.04، coreutils 9.4 و sed 4.9 و gawk و diffutils، كيوزر ali في ~/x)
ali@lab:~/x$ sort -V ver.txt
v1.9 A
v1.9 a
v1.10 b
  v1.2 c
ali@lab:~/x$ sort ver.txt | head -1; sort -b ver.txt | head -1
  v1.2 c
v1.10 b
ali@lab:~/x$ sort -t" " -k2,2n ages.txt
sara 25
ali 30
ali 30
omar 40
ali@lab:~/x$ sort -k2,2n tie.txt; echo ---; sort -k2,2n -s tie.txt
omar 25
ali 30
zed 30
---
omar 25
zed 30
ali 30
ali@lab:~/x$ sort -c ages.txt; echo "exit=$?"
sort: ages.txt:3: disorder: ali 30
exit=1
ali@lab:~/x$ sort -m s1.txt s2.txt
a
b
c
d
ali@lab:~/x$ sort -o ages.txt ages.txt; cat ages.txt
ali 30
ali 30
omar 40
sara 25
ali@lab:~/x$ printf "b.txt\0a b.txt\0" | sort -z | tr "\0" "\n"
a b.txt
b.txt
ali@lab:~/x$ printf "a-b\nab\na b\n" | sort -d
a b
a-b
ab
ali@lab:~/x$ seq 1000000 | shuf > big.txt; time sort -n -S 50M --parallel=4 big.txt | tail -1
1000000

real	0m0.357s
user	0m0.641s
sys	0m0.142s
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[sort -V ver.txt]] | version sort: بيفهم إن [[v1.9]] قبل [[v1.10]] (الترتيب العادي بيقارن حرف حرف فيحط [[v1.10]] الأول). السطر اللي بادئ بمسافات راح الآخر: المسافات جزء من السطر |
| [[sort -b ver.txt]] | ignore leading blanks: يتجاهل المسافات اللي في أول السطر. من غيره [[  v1.2 c]] طلع الأول لأن المسافة أصغر من أي حرف |
| [[sort -t" " -k2,2n ages.txt]] | [[-t]] الفاصل بين الأعمدة، و [[-k2,2n]] رتّب بالعمود التاني بس ([[2,2]] = من العمود 2 لحد العمود 2) وكأرقام ([[n]]) |
| [[sort -k2,2n -s tie.txt]] | stable: لو اتنين متساويين في المفتاح يفضلوا بترتيبهم الأصلي. من غير [[-s]] sort بيكسر التعادل بمقارنة السطر كله فحط [[ali]] قبل [[zed]]؛ بـ [[-s]] فضل [[zed]] الأول زي الملف |
| [[sort -c ages.txt]] | check: مبيرتّبش، بيسأل «الملف مترتب؟». بيقول أول سطر غلط ([[ages.txt:3: disorder]]) ويخرج بـ 1، فينفع في [[if]] جوه سكريبت |
| [[sort -m s1.txt s2.txt]] | merge: يدمج ملفات **مترتبة أصلًا** من غير ما يرتّب من الأول. أسرع بكتير مع ملفات كبيرة اترتبت قبل كده |
| [[sort -o ages.txt ages.txt]] | output: يكتب النتيجة في ملف، وينفع يكون نفس الملف. [[sort f > f]] بيفضّي الملف **قبل** ما sort يقراه فتخسره، أما [[-o]] بيكتب بعد ما يخلص قراية |
| [[sort -z]] | zero-terminated: السطور مفصولة بـ [[\0]] مش [[\n]]. ده اللي تستخدمه مع [[find -print0]] لما أسامي الملفات فيها مسافات أو سطور جديدة |
| [[sort -d]] | dictionary order: يبص على الحروف والأرقام والمسافات بس. الشرطة اتجاهلت فـ [[a-b]] اتعامل زي [[ab]] |
| [[sort -S 50M --parallel=4]] | [[-S]] حجم الذاكرة اللي sort يستخدمها قبل ما يلجأ لملفات مؤقتة، و [[--parallel]] عدد الـ threads. مليون رقم اترتبوا في أقل من نص ثانية، و [[user]] أكبر من [[real]] = أكتر من thread اشتغلوا مع بعض |

## flags تانية لـ uniq

[[log.txt]] فيه 5 سطور: أول عمود تاريخ، وفيه سطر [[get]] صغيرة، وآخر سطرين متطابقين:

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ uniq log.txt
2026-01-01 GET /a
2026-01-02 GET /a
2026-01-02 get /a
2026-01-03 GET /b
ali@lab:~/x$ uniq -d log.txt
2026-01-03 GET /b
ali@lab:~/x$ uniq -u log.txt
2026-01-01 GET /a
2026-01-02 GET /a
2026-01-02 get /a
ali@lab:~/x$ uniq -f1 log.txt
2026-01-01 GET /a
2026-01-02 get /a
2026-01-03 GET /b
ali@lab:~/x$ uniq -i -f1 log.txt
2026-01-01 GET /a
2026-01-03 GET /b
ali@lab:~/x$ uniq -s11 log.txt
2026-01-01 GET /a
2026-01-02 get /a
2026-01-03 GET /b
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[uniq -d log.txt]] | repeated: يطبع بس السطور اللي اتكررت (نسخة واحدة من كل واحد) |
| [[uniq -u log.txt]] | unique: العكس، السطور اللي **ماتكررتش** خالص |
| [[uniq -f1 log.txt]] | skip fields: يتجاهل أول عمود (التاريخ) وهو بيقارن، فسطر [[2026-01-02 GET /a]] اتشال لأنه زي اللي قبله بعد التاريخ. بيسيب أول سطر في كل مجموعة |
| [[uniq -i -f1 log.txt]] | ignore case: [[GET]] و [[get]] بقوا واحد، فأول 3 سطور بقوا سطر |
| [[uniq -s11 log.txt]] | skip chars: يتجاهل أول 11 حرف. [[2026-01-01 ]] بالمسافة = 11 حرف، فالنتيجة زي [[-f1]] |

افتكر إن uniq بيقارن كل سطر باللي **قبله بس**، فلازم [[sort]] قبله لو المتكرر مش جنب بعضه.

## الخلاصة

[[sort | uniq -c | sort -rn | head]] = «أكتر ١٠ حاجات تكرارًا». رتّب الأول دايمًا قبل uniq، ورتّب الأرقام بـ [[-n]].`,
          lines: [
            R`بيطبع سطور الملف مترتبة أبجديًا على الشاشة، والملف نفسه مبيتغيّرش. الترتيب ده بيعامل الأرقام كنص، فـ [[10]] بتيجي قبل [[9]]، وللأرقام استخدم [[-n]].`,
            "رتّب وشيل المتكرر ([[-u]] unique).",
            "طلّع IP كل زائر، ورتّبهم، وعدّ كل IP ([[uniq -c]])، ورتّب بالعدد من الأكبر ([[-rn]])، وخد أول ١٠."
          ],
          sol: R`لو الملف فيه [[Ali Sara Ali Omar Sara Ali]] كل اسم في سطر، [[sort names.txt | uniq -c | sort -rn]] بيطبع [[3 Ali]] ثم [[2 Sara]] ثم [[1 Omar]]، الأكتر تكرار الأول.

أشهر غلطة إنك تكتب [[uniq -c names.txt]] من غير sort: [[uniq]] بيعدّ التكرار المتجاور بس، فهيطلعلك [[1 Ali]] أكتر من مرة. وخلي بالك من المسافات في آخر السطر: [[Ali]] و [[Ali ]] بالنسبة له اسمين مختلفين.`,
          solCode: R`printf 'Ali\nSara\nAli\nOmar\nSara\nAli\n' > names.txt
sort names.txt | uniq -c | sort -rn`,
          ref: [
            { t: R`GNU Coreutils: sort invocation (-n, -h, -r, -t, -k, -u)`, url: "https://www.gnu.org/software/coreutils/manual/html_node/sort-invocation.html" },
            { t: R`GNU Coreutils: uniq invocation (-c, -d)`, url: "https://www.gnu.org/software/coreutils/manual/html_node/uniq-invocation.html" },
            { t: R`POSIX: sort`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/sort.html" },
          ],
          pre: [
            "bash/|",
            "bash/head / tail",
          ],
        },
        {
          cmd: "cut",
          title: "خد عمود معين",
          desc: R`[[cut]] بياخد عمود (أو أكتر) من كل سطر في ملف مقسوم بحرف ثابت، زي CSV مفصول بفواصل، أو [[/etc/passwd]] اللي أعمدته مفصولة بـ [[:]].

[[-d]] (delimiter) الحرف اللي بيفصل الأعمدة، و [[-f]] (field) رقم العمود والعد من ١. فـ [[cut -d',' -f2 users.csv]] على سطر [[ali,25,cairo]] بيطلّع [[25]]. وتقدر تاخد أكتر من عمود: [[-f1,3]] الأول والتالت، و [[-f2-]] من التاني للآخر. علامات التنصيص حوالين الفاصلة اختيارية، و [[-d:]] لازقة في الحرف شغالة كمان.

لو الأعمدة مفصولة بمسافات عددها بيتغير (زي ناتج [[ls -l]] أو [[ps]])، cut هيتلخبط؛ استخدم [[awk]]. وكمان مش بيفهم CSV فيه فاصلة جوه قيمة بين علامات تنصيص.`,
          example: R`cut -d',' -f2 users.csv
cut -d: -f1 /etc/passwd`,
          try: "اعرض أسامي اليوزرز بس من [[/etc/passwd]].",
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** اطبع اسم كل يوزر والشيل بتاعه من [[/etc/passwd]]: [[cut -d: -f1,7 /etc/passwd | head -3]].`, done: R`كل سطر فيه حاجتين بينهم [[:]]، وأول سطر [[root:/bin/bash]]. [[-f1,7]] بيطبع العمودين بالفاصل الأصلي بينهم.`, sol: R`~~~bash
cut -d: -f1,7 /etc/passwd | head -3
~~~

~~~text الناتج (ubuntu:24.04)
$ cut -d: -f1,7 /etc/passwd | head -3
root:/bin/bash
daemon:/usr/sbin/nologin
bin:/usr/sbin/nologin
~~~

**ليه كده:** [[/etc/passwd]] كل سطر فيه ٧ خانات بينهم [[:]]: الاسم أولهم والشيل آخرهم. [[-d:]] الفاصل، و [[-f1,7]] الخانتين دول. و [[cut]] بيطبعهم بنفس الفاصل الأصلي بينهم.

**الغلطة الشائعة:** [[-f1-7]] بدل [[-f1,7]]: الشرطة معناها «من لحد»، فهتطبع السطر كله.` },
            { lvl: 'تطبيق', t: R`**مسألة:** اعمل [[users.csv]] أول سطر فيه [[name,email,city]] وتحته ٤ يوزرز. طلّع الإيميلات بس من غير سطر العناوين بـ [[tail -n +2 users.csv | cut -d, -f2]].`, done: R`بيطلع ٤ سطور بالظبط (اتأكد بـ [[| wc -l]])، كلهم فيهم [[@]]، ومفيش سطر فيه كلمة [[email]].`, sol: R`~~~bash
printf 'name,email,city\nali,ali@example.com,Cairo\nsara,sara@example.com,Giza\nomar,omar@example.com,Alex\nmona,mona@example.com,Tanta\n' > users.csv
tail -n +2 users.csv | cut -d, -f2
tail -n +2 users.csv | cut -d, -f2 | wc -l
~~~

~~~text الناتج
$ tail -n +2 users.csv | cut -d, -f2
ali@example.com
sara@example.com
omar@example.com
mona@example.com
$ tail -n +2 users.csv | cut -d, -f2 | wc -l
4
~~~

**ليه كده:** [[tail -n +2]] معناها «من السطر التاني لحد الآخر»، فسطر العناوين اتشال قبل [[cut]]. و [[-f2]] الخانة التانية بعد كل فاصلة.

**الغلطة الشائعة:** [[tail -n 2]] من غير [[+]]: دي آخر سطرين بس.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[cut --help]] لاقي الفلاج اللي بيغيّر الفاصل في الناتج، واطبع اسم كل يوزر والشيل بتاعه بينهم [[ -> ]].`, done: R`[[--output-delimiter]]. [[cut -d: -f1,7 --output-delimiter=' -> ' /etc/passwd | head -1]] طبع [[root -> /bin/bash]]. موجود في GNU (أوبونتو وGit Bash)، و [[cut]] بتاع BSD على الماك مفيهوش (من [[man cut]] هناك).`, sol: R`~~~bash
cut --help | grep -A1 output-delimiter
cut -d: -f1,7 --output-delimiter=' -> ' /etc/passwd | head -1
~~~

~~~text الناتج
$ cut --help | grep -A1 output-delimiter
      --output-delimiter=STRING  use STRING as the output delimiter
                            the default is to use the input delimiter
$ cut -d: -f1,7 --output-delimiter=' -> ' /etc/passwd | head -1
root -> /bin/bash
~~~

**ليه كده:** [[--output-delimiter]] بيغيّر اللي بيتحط بين الخانات في الناتج بس، والفاصل اللي بيقسم بيه لسه [[-d:]]. القيمة بين quotes عشان فيها مسافات. ده موجود في GNU coreutils (أوبونتو و Git Bash)؛ [[cut]] بتاع BSD على الماك مفيهوش (من [[man cut]] هناك، مش متجرّب هنا)، والبديل اللي شغال في كل حتة [[awk -F: '{print $1 " -> " $7}']].

**الغلطة الشائعة:** تدوّر على الخيار في [[man]] وانت عارف إنه موجود بس مش فاكر اسمه: [[cut --help | grep -i delim]] أسرع.` },
            { lvl: 'تحدي', t: R`**اشرحها:** اعرف أنهي شيل أكتر واحد متسجّل على جهازك: [[cut -d: -f7 /etc/passwd | sort | uniq -c | sort -rn]]. وبعدين جرّب [[echo "a   b" | cut -d' ' -f2 | cat -A]] وفسّر الناتج.`, done: R`أول سطر غالبًا [[/usr/sbin/nologin]] (يوزرز السيستم اللي محدش بيدخل بيهم؛ في كونتينر Ubuntu 24.04 كانوا ١٦). والأمر التاني بيطبع [[$]] بس، يعني العمود التاني فاضي: [[cut]] بيعتبر كل مسافة فاصل، وده سبب إن الأعمدة اللي بينها مسافات كتير مكانها [[awk]].`, sol: R`~~~bash
cut -d: -f7 /etc/passwd | sort | uniq -c | sort -rn
echo 'a   b' | cut -d' ' -f2 | cat -A
echo 'a   b' | awk '{print $2}'
~~~

~~~text الناتج (container ubuntu:24.04)
$ cut -d: -f7 /etc/passwd | sort | uniq -c | sort -rn
     16 /usr/sbin/nologin
      2 /bin/bash
      1 /bin/sync
$ echo 'a   b' | cut -d' ' -f2 | cat -A
$
$ echo 'a   b' | awk '{print $2}'
b
~~~

**الشرح لزميل:** الأمر الأول بيطلّع الشيل من كل يوزر ويعدّ كل نوع: ١٦ يوزر بيشيل [[nologin]]، ودول يوزرز السيستم (زي [[daemon]] و [[www-data]]) اللي البرامج بتشتغل بيهم ومحدش المفروض يدخل بيهم. والتاني طبع [[$]] بس (يعني سطر فاضي): [[cut -d' ']] بيعتبر **كل** مسافة فاصل، فبين [[a]] و [[b]] فيه ٣ مسافات = خانتين فاضيين، والخانة التانية فاضية. [[awk]] بيعتبر أي عدد مسافات فاصل واحد، فطبع [[b]]. عشان كده ناتج أوامر زي [[ps]] و [[df]] (أعمدة بمسافات كتير) بيتقرا بـ [[awk]] مش [[cut]].` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** سطر CSV فيه خانة بين تنصيص فيها فاصلة: [[echo 'ali,"Cairo, EG",30' | cut -d, -f3]]. توقّع الناتج قبل ما تشغّل.`, done: R`طبع [[ EG"]] مش [[30]]: [[cut]] مبيفهمش التنصيص، وبيقسم على كل فاصلة. أي CSV ممكن يكون فيه خانات زي كده محتاج أداة بتفهم CSV (زي [[python3 -c 'import csv...']] أو [[mlr]])، و [[cut]] للملفات اللي فاصلها مضمون زي [[/etc/passwd]].`, sol: R`~~~bash
echo 'ali,"Cairo, EG",30' | cut -d, -f3
echo 'ali,"Cairo, EG",30' | python3 -c 'import csv,sys; print(next(csv.reader(sys.stdin))[2])'
~~~

~~~text الناتج (السطر الأول ubuntu:24.04، والتاني في container فيه python3)
$ echo 'ali,"Cairo, EG",30' | cut -d, -f3
 EG"
$ echo 'ali,"Cairo, EG",30' | python3 -c 'import csv,sys; print(next(csv.reader(sys.stdin))[2])'
30
~~~

**ليه كده:** [[cut]] مبيعرفش حاجة عن التنصيص: بيقسم على كل فاصلة، فالخانات بقت [[ali]] و [["Cairo]] و [[ EG"]] و [[30]]، والتالتة [[ EG"]]. موديول [[csv]] في Python بيفهم إن الفاصلة اللي جوه [["..."]] جزء من الخانة، فالتالتة [[30]]. [[python3]] مش في صورة ubuntu:24.04 النضيفة، فالسطر التاني اتجرّب في container فيه python3.

**الغلطة الشائعة:** تثق في [[cut -d,]] على CSV جاي من Excel أو من برنامج: أي عنوان أو اسم فيه فاصلة هيزحزح كل الأعمدة اللي بعده من غير أي رسالة غلط.` },
          ],
          deep: {
            why: "ملف فيه أعمدة (CSV، أو [[/etc/passwd]]، أو ناتج أمر) وانت محتاج عمود واحد منهم بس.",
            how: R`[[cut]] بيقسم كل سطر عند حرف معين، وبياخد الجزء اللي انت عايزه. [[-d]] (من delimiter) الحرف اللي بيفصل بين الأعمدة، و [[-f]] (من field) رقم العمود، والعد بيبدأ من ١.

يعني السطر [[ali,25,cairo]] مع [[-d',' -f2]] بيطلع [[25]].

و [[-f1,3]] بياخد العمود الأول والتالت، و [[-f2-]] من التاني لآخر السطر.

عيبه إنه بيعتبر كل فاصل عمود جديد. فلو الأعمدة مفصولة بمسافات متغيرة (زي ناتج [[ls -l]] اللي فيه مسافتين أحيانًا)، [[cut]] هيتلخبط. هنا بتستخدم [[awk]]، اللي بيعتبر أي عدد مسافات فاصل واحد.`,
            when: "عمود من CSV بسيط. أسامي اليوزرز من [[/etc/passwd]]. أي ناتج مفصول بحرف ثابت زي النقطتين أو الفاصلة.",
            mistakes: R`استخدامه مع أعمدة مفصولة بمسافات متغيرة. وملفات CSV فيها فاصلة جوه قيمة بين علامات تنصيص (زي [["Cairo, Egypt"]])، [[cut]] مش بيفهم ده.`
          },
          teach: R`## [[cut]] بيقطع كل سطر عند حرف معين وبياخد الحتة اللي انت عايزها

اتشغّل على أوبونتو 24.04 جوه Docker، على ملف تجربة:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04 جديد، كيوزر ali)
ali@lab:~$ cat users.csv
name,age,city
ali,25,cairo
sara,31,alex
~~~

---

## ١. [[cut -d',' -f2 users.csv]]

| الحتة | معناها |
|---|---|
| [[-d',']] | delimiter: الفاصل بين الأعمدة هو الفاصلة. علامات التنصيص حواليها اختيارية |
| [[-f2]] | field: خد العمود رقم ٢، والعد من ١ |
| [[users.csv]] | الملف |

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ cut -d',' -f2 users.csv
age
25
31
~~~

سطر العناوين طلع كمان، لأن cut مبيفرّقش: كل سطر بيتقسم بنفس الطريقة.

### أكتر من عمود

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ cut -d',' -f1,3 users.csv
name,city
ali,cairo
sara,alex
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ cut -d',' -f2- users.csv
age,city
25,cairo
31,alex
~~~

[[1,3]] الأول والتالت، و [[2-]] من التاني لآخر السطر. ولاحظ إن الناتج بيرجع بنفس الفاصل.

---

## ٢. [[cut -d: -f1 /etc/passwd]]

[[/etc/passwd]] ملف لينكس فيه كل اليوزرز، سطر لكل يوزر، والأعمدة مفصولة بـ [[:]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ head -3 /etc/passwd
root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
~~~

العمود الأول الاسم، والتالت رقم اليوزر (UID). و [[-d:]] لازقة في الحرف شغالة زي [[-d':']]:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ ali آخر سطر لأني عملته في الـ container ده)
ali@lab:~$ cut -d: -f1 /etc/passwd
root
daemon
bin
sys
sync
games
man
lp
mail
news
uucp
proxy
www-data
backup
list
irc
_apt
nobody
ubuntu
ali
~~~

---

## ٣. حاجتين cut بيغلط فيهم

### الفاصل الافتراضي Tab

لو نسيت [[-d]]، cut بيدوّر على Tab، ومفيش Tab في passwd، فبيطبع السطر كامل:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ cut -f1 /etc/passwd | head -2
root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
~~~

### المسافات المتغيرة

~~~text اتشغّل فعلًا (نفس التشغيلة؛ cat -A بيبيّن السطر الفاضي: $ لوحدها = آخر سطر مفيهوش حاجة)
ali@lab:~$ echo "a  b c" | cut -d" " -f2 | cat -A
$
~~~

بين [[a]] و [[b]] مسافتين، فـ cut شايف عمود فاضي بينهم. هنا [[awk]] أحسن لأنه بيعتبر أي عدد مسافات فاصل واحد:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ echo 'a  b c' | awk '{print $2}'
b
~~~

| الفلاج | من | معناه |
|---|---|---|
| [[-d]] | delimiter | الحرف اللي بيفصل الأعمدة |
| [[-f2]] | field | العمود التاني |
| [[-f1,3]] | | الأول والتالت |
| [[-f2-]] | | من التاني للآخر |

> على الماك [[cut]] نسخة BSD و [[-d]] و [[-f]] نفس المعنى (من الـ man page). بس [[/etc/passwd]] هناك فيه يوزرز النظام بس.

## flags تانية، وأدوات أعمدة: [[paste]] و [[join]] و [[column]] و [[fold]] و [[shuf]] و [[numfmt]] و [[seq]]

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ echo "مرحبا" | cut -b 1-2; echo "مرحبا" | cut -c 1-2
م
م
ali@lab:~/x$ echo "مرحبا" | cut -n -b 1-3
م�
ali@lab:~/x$ echo "a:b:c:d" | cut -d: -f2 --complement
a:c:d
ali@lab:~/x$ paste -d, s1.txt s2.txt
a,b
c,d
ali@lab:~/x$ paste -s -d+ s1.txt
a+c
ali@lab:~/x$ printf "1 ali\n2 sara\n" > names; printf "1 cairo\n2 alex\n" > cities; join names cities
1 ali cairo
2 sara alex
ali@lab:~/x$ printf "name,age\nali,30\nsara,7\n" | column -t -s,
name  age
ali   30
sara  7
ali@lab:~/x$ echo "abcdefghij" | fold -w 4
abcd
efgh
ij
ali@lab:~/x$ shuf -i 1-10 -n 3 --random-source=<(yes)
2
5
1
ali@lab:~/x$ numfmt --to=iec 1048576 1536; echo 2K | numfmt --from=iec
1.0M
1.5K
2048
ali@lab:~/x$ seq -w 8 10; seq -s, 1 5; seq -f "img%03g.png" 1 2
08
09
10
1,2,3,4,5
img001.png
img002.png
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[cut -b 1-2]] | bytes: بايتات مش حروف. الحرف العربي في UTF-8 = 2 بايت، فـ [[1-2]] طلّع [[م]] بس |
| [[cut -c 1-2]] | characters: المفروض حروف، بس [[cut]] بتاع GNU (coreutils 9.4) لسه بيعامله زي [[-b]]: طلّع [[م]] برضه مش [[مر]]. للعربي استخدم [[awk]] أو [[sed]] |
| [[cut -n -b 1-3]] | المفروض «ماتقسمش حرف في النص»، بس GNU بيتجاهله: البايت التالت نص حرف فطلع [[�]] |
| [[cut -d: -f2 --complement]] | complement: كل الأعمدة **ماعدا** اللي اخترته. هنا شال العمود التاني |
| [[paste -d, s1.txt s2.txt]] | يحط سطور الملفين جنب بعض (سطر 1 مع سطر 1)، بالفاصل اللي في [[-d]] |
| [[paste -s -d+ s1.txt]] | serial: سطور ملف واحد في سطر واحد. ابعت الناتج ده لـ [[bc]] يجمع عمود أرقام: [[seq 5]] بقى [[1+2+3+4+5]] و bc طلّع [[15]] |
| [[join names cities]] | يربط ملفين بالعمود الأول المشترك (زي JOIN في SQL). الملفين لازم يكونوا مترتبين بالعمود ده |
| [[column -t -s,]] | table: يرصّ CSV أو أي نص في أعمدة متساوية عشان يتقري. [[-s,]] الفاصل |
| [[fold -w 4]] | يكسر السطور الطويلة عند عرض معيّن ([[-s]] يكسر عند المسافات بس عشان الكلمات ماتتقسمش) |
| [[shuf -i 1-10 -n 3]] | أرقام عشوائية: 3 من 1 لـ 10 من غير تكرار. [[shuf file]] يلخبط سطور ملف. [[--random-source]] هنا عشان النتيجة تبقى ثابتة في الدرس؛ من غيره كل مرة نتيجة |
| [[numfmt --to=iec 1048576]] | يحوّل بايتات لحجم مقروء ([[1.0M]]). و [[--from=iec]] العكس: [[2K]] → [[2048]] |
| [[seq -w 8 10]] | equal width: يكمّل بأصفار عشان كله نفس العرض ([[08]] [[09]] [[10]]). مفيد لأسامي ملفات تترتب صح |
| [[seq -s, 1 5]] | separator: فاصل بدل السطر الجديد |
| [[seq -f "img%03g.png" 1 2]] | format: قالب printf لكل رقم، هنا [[img001.png]] |

## الخلاصة

[[cut -d'فاصل' -fرقم]] لملف فاصله حرف ثابت. لو المسافات بتتغير، استخدم awk.`,
          lines: [
            "قسّم عند الفاصلة ([[-d',']]) وخد العمود التاني ([[-f2]]).",
            "قسّم عند النقطتين وخد العمود الأول، وده اسم اليوزر في ملف passwd."
          ],
          sol: R`[[cut -d: -f1 /etc/passwd]] بيطبع اسم في كل سطر: [[root]] و [[daemon]] و [[bin]] و [[sys]]... واسمك غالبًا قرب الآخر. أغلبهم يوزرز نظام للخدمات مش ناس. ولو عايز اليوزرز العاديين بس (UID من 1000 وطالع): [[awk -F: '$3 >= 1000 {print $1}' /etc/passwd]]، وهيطلع معاهم [[nobody]] لأن رقمه 65534.

لو نسيت [[-d:]] هيطبع السطر كامل، لأن الفاصل الافتراضي Tab مش [[:]]. وعلى الماك [[/etc/passwd]] فيه يوزرز النظام بس ومعاهم سطور تعليقات، واليوزرز الحقيقيين بتشوفهم بـ [[dscl . list /Users]].`,
          ref: [
            { t: R`GNU Coreutils: cut invocation (-d, -f, --output-delimiter)`, url: "https://www.gnu.org/software/coreutils/manual/html_node/cut-invocation.html" },
            { t: R`POSIX: cut`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/cut.html" },
            { t: R`passwd(5): شكل /etc/passwd`, url: "https://man7.org/linux/man-pages/man5/passwd.5.html" },
          ],
          pre: [
            "bash/|",
            "bash/sort و uniq",
          ],
        },
        {
          cmd: "awk",
          title: "لغة صغيرة للأعمدة",
          desc: R`[[awk]] لغة صغيرة معمولة للأعمدة: بيقرا الملف سطر سطر، ويقسم كل سطر لأعمدة اسمها [[$1]] و [[$2]] وهكذا، و [[$0]] السطر كله. افتراضيًا الفاصل أي عدد مسافات، وده اللي [[cut]] مبيعرفوش.

الكود بين [[{ }]] بيتنفذ على كل سطر: [[{print $1, $7}]] اطبع العمود الأول والسابع (في لوج Nginx دول الـ IP والصفحة). و [[-F,]] بتغيّر الفاصل لفاصلة عشان ملفات CSV. و [[sum += $3]] بيجمع العمود التالت من كل سطر في متغير اسمه sum، و [[END {print sum}]] بيتنفذ مرة واحدة بعد آخر سطر فيطبع المجموع.

الكود دايمًا بين single quotes، عشان الشيل ميفتكرش [[$1]] متغير بتاعه ويحط مكانه فاضي.`,
          example: R`awk '{print $1, $7}' access.log
awk -F, '{sum += $3} END {print sum}' sales.csv`,
          try: "اعمل CSV فيه عمود أرقام واجمعه بـ awk.",
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** اعمل [[sales.csv]] بـ [[printf 'item,qty,price\npen,2,5\nbook,1,40\nbag,3,100\n' > sales.csv]]، واحسب الإجمالي (الكمية في السعر) بـ [[awk -F, 'NR>1 {sum += $2*$3} END {print sum}' sales.csv]].`, done: R`بيطبع [[350]]، وده نفس اللي بتحسبه بإيدك: ١٠ و ٤٠ و ٣٠٠. ولو شلت [[NR>1]] الرقم مبيتغيرش، بس لو سطر العناوين فيه رقم كان هيبوّظ الجمع.`, sol: R`~~~bash
printf 'item,qty,price\npen,2,5\nbook,1,40\nbag,3,100\n' > sales.csv
awk -F, 'NR>1 {sum += $2*$3} END {print sum}' sales.csv
awk -F, '{sum += $2*$3} END {print sum}' sales.csv
printf 'item,qty,price\npen,2,5\n' | awk -F, '{print $2*$3}'
~~~

~~~text الناتج (awk الافتراضي في أوبونتو 24.04 = mawk)
$ awk -F, 'NR>1 {sum += $2*$3} END {print sum}' sales.csv
350
$ awk -F, '{sum += $2*$3} END {print sum}' sales.csv
350
$ printf 'item,qty,price\npen,2,5\n' | awk -F, '{print $2*$3}'
0
10
~~~

**ليه كده:** [[-F,]] الفاصل، و [[NR>1]] شرط «من السطر التاني» ([[NR]] رقم السطر). كل سطر بيزوّد الكمية في السعر على [[sum]]، و [[END]] بيطبع بعد آخر سطر: ١٠ + ٤٠ + ٣٠٠ = 350. من غير [[NR>1]] الرقم هو هو لأن [[qty*price]] كنص بيتحسب صفر (آخر أمر بيوري ده)، بس لو العناوين فيها رقم (زي [[q1]]) كان الجمع هيبوّظ، فـ [[NR>1]] بيحميك.

**الغلطة الشائعة:** تعتمد على إن النص بيتحسب صفر: سطر عناوين زي [[2024,2025]] كان هيدخل في الجمع.` },
            { lvl: 'سريع', t: R`**أشكال:** اطبع مثلث نجوم ٤ سطور بـ awk لوحده (من غير ملف): أول سطر نجمة، والتاني اتنين، لحد أربعة.`, done: R`[[awk 'BEGIN{for(i=1;i<=4;i++){s="";for(j=1;j<=i;j++)s=s"*";print s}}']] طبع [[*]] و [[**]] و [[***]] و [[****]]. [[BEGIN]] بيشتغل قبل ما يقرا أي سطر، فمش محتاج input خالص.`, sol: R`~~~bash
awk 'BEGIN{for(i=1;i<=4;i++){s="";for(j=1;j<=i;j++)s=s"*";print s}}'
~~~

~~~text الناتج
$ awk 'BEGIN{for(i=1;i<=4;i++){s="";for(j=1;j<=i;j++)s=s"*";print s}}'
*
**
***
****
~~~

**ليه كده:** [[BEGIN]] بيتنفّذ قبل ما awk يقرا أي input، ولو البرنامج كله [[BEGIN]] awk مبيستناش input خالص. اللوب الخارجي رقم السطر [[i]]، والداخلي بيلزق [[*]] على [[s]] عدد [[i]] مرات ([[s=s"*"]]: في awk النصين جنب بعض = لزق)، و [[s=""]] في أول كل سطر عشان النجوم متتراكمش.

**الغلطة الشائعة:** تنسى [[s=""]]: السطر التاني هيبقى ٣ نجوم والتالت ٦.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** اطبع الديسكات اللي مليانة أكتر من 50%: [[df -P | awk 'NR>1 && $5+0 > 50 {print $6, $5}']]. وبعدين غيّر 50 لـ 0.`, done: R`كل سطر فيه مسار الـ mount ونسبة أكبر من 50%. ولما تخليها [[>= 0]] بيطلع كل سطر في [[df -P]] ما عدا العناوين (بـ [[> 0]] السطور اللي نسبتها [[0%]] بتتشال). و [[$5+0]] بيحوّل [[85%]] لرقم ٨٥ عشان المقارنة تبقى بالأرقام.`, sol: R`~~~bash
df -P | awk 'NR>1 && $5+0 > 50 {print $6, $5}'
df -P | awk 'NR>1 && $5+0 > 0 {print $6, $5}'
df -P | awk 'NR>1 && $5+0 >= 0 {print $6, $5}'
~~~

~~~text الناتج (container فيه tmpfs اسمه /data مليان 7 من 10 ميجا عشان يبقى فيه حاجة فوق 50%)
$ df -P | awk 'NR>1 && $5+0 > 50 {print $6, $5}'
/data 70%
$ df -P | awk 'NR>1 && $5+0 > 0 {print $6, $5}'
/ 1%
/data 70%
/etc/hosts 1%
$ df -P | awk 'NR>1 && $5+0 >= 0 {print $6, $5}'
/ 1%
/dev 0%
/dev/shm 0%
/data 70%
/etc/hosts 1%
/proc/acpi 0%
$ df -P | awk 'NR>1' | wc -l
6
$ echo '85%' | awk '{print ($1 > 9), ($1+0 > 9)}'
0 1
~~~

**ليه كده:**
- [[df -P]] شكل POSIX: كل ديسك في سطر واحد حتى لو اسمه طويل، فالعمود الخامس دايمًا النسبة والسادس مكان الـ mount.
- [[$5+0]]: [[85%]] نص؛ لما تجمع عليه صفر awk بياخد الرقم اللي في أوله. آخر سطر بيوري الفرق: [[$1 > 9]] اتقارن كنص ([["85%"]] قبل [["9"]] في الحروف) فطلع 0 (غلط)، و [[$1+0 > 9]] طلع 1.
- [[> 0]] شال السطور اللي [[0%]]، فعشان «كل السطور» لازم [[>= 0]] (٦ سطور زي [[wc -l]]).

**الغلطة الشائعة:** على جهاز كل ديسكاته تحت 50% الأمر مش هيطبع حاجة، وتفتكر إنه بايظ. جرّب بحد أقل الأول عشان تتأكد إن الأمر نفسه شغال.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[echo "a b c" | awk "{print $1}"]] و [[echo "a b c" | awk '{print $1 $2}']]. الاتنين مكانوش عايزين يطلعوا كده. صلّحهم.`, done: R`الأول طبع [[a b c]] كله: الـ double quotes خلّت الشيل يفك [[$1]] (فاضي) قبل awk، فبقى [[{print }]]. الصح [[awk '{print $1}']] طبع [[a]]. والتاني طبع [[ab]] لازقين: من غير فاصلة awk بيلزق النصوص، و [[{print $1, $2}]] طبع [[a b]].`, sol: R`~~~bash
echo "a b c" | awk "{print $1}"      # البايظ
echo "a b c" | awk '{print $1}'      # الصح
echo "a b c" | awk '{print $1 $2}'   # البايظ
echo "a b c" | awk '{print $1, $2}'  # الصح
~~~

~~~text الناتج
$ echo "a b c" | awk "{print $1}"
a b c
$ echo "a b c" | awk '{print $1}'
a
$ echo "a b c" | awk '{print $1 $2}'
ab
$ echo "a b c" | awk '{print $1, $2}'
a b
~~~

**ليه كده:** في الأول الـ double quotes خلّت **الشيل** يفك [[$1]] قبل ما awk يشوفه، و [[$1]] بتاع الشيل فاضي، فـ awk استلم [[{print }]] وده بيطبع السطر كله. الـ single quotes بتوصّل [[$1]] لـ awk زي ما هو. وفي التاني، في awk نصين جنب بعض = لزق، فطلع [[ab]]؛ الفاصلة بتحط بينهم [[OFS]] (مسافة افتراضيًا).

**الغلطة الشائعة:** تحتاج متغير من الشيل جوه awk فتفتح double quotes. الصح [[awk -v n="$name" '{print n, $1}']].` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** على [[access.log]] بتاع تمرين [[sort]]: اجمع حجم الرد (العمود العاشر) لكل IP بـ [[awk '{b[$1]+=$10} END {for (ip in b) print b[ip], ip}' access.log | sort -rn]].`, done: R`سطر لكل IP مترتبين بالأكبر، ومجموع الأرقام كلها بيساوي اللي بيطلعه [[awk '{s+=$10} END {print s}' access.log]].`, sol: R`~~~bash
awk '{b[$1]+=$10} END {for (ip in b) print b[ip], ip}' access.log | sort -rn
awk '{s+=$10} END {print s}' access.log
~~~

~~~text الناتج (نفس access.log بتاع تمرين sort #3)
$ awk '{b[$1]+=$10} END {for (ip in b) print b[ip], ip}' access.log | sort -rn
24900 192.0.2.33
11588 203.0.113.10
972 198.51.100.7
8 10.0.0.5
$ awk '{s+=$10} END {print s}' access.log
37468
$ awk '{b[$1]+=$10} END {for (ip in b) print b[ip], ip}' access.log | awk '{s+=$1} END {print s}'
37468
~~~

**ليه كده:** [[b[$1]]] array مفتاحها الـ IP، وكل سطر بيزوّد حجم الرد (العمود العاشر في شكل لوج Nginx العادي) على الـ IP بتاعه. [[for (ip in b)]] بيلف على المفاتيح في [[END]]. والتأكيد: مجموع العمود الأول من الناتج = 37468 = مجموع العمود العاشر كله، يعني ولا سطر ضاع.

**الغلطة الشائعة:** تسيب الترتيب لـ [[for in]]: ترتيبه مش مضمون ويختلف بين mawk و gawk، فلازم [[sort]] بعده.` },
            { lvl: 'تحدي', t: R`**refactor:** [[app.log]] فيه سطور زي [[10:00 ERROR db]]. السلسلة [[grep ERROR app.log | awk '{print $3}' | sort | uniq -c]] شغالة. اكتبها بـ awk واحد بيعد بنفسه، وقارن الناتج.`, done: R`[[awk '/ERROR/ {c[$3]++} END {for (k in c) print c[k], k}' app.log | sort -k2]] طبع نفس الأعداد ([[1 auth]] و [[2 db]] في التجربة) بعملية واحدة بدل أربعة. الـ [[sort]] في الآخر لأن [[for (k in c)]] ملوش ترتيب مضمون.`, sol: R`~~~bash
printf '10:00 ERROR db\n10:01 INFO ok\n10:02 ERROR auth\n10:03 ERROR db\n10:04 WARN slow\n' > app.log
grep ERROR app.log | awk '{print $3}' | sort | uniq -c
awk '/ERROR/ {c[$3]++} END {for (k in c) print c[k], k}' app.log | sort -k2
~~~

~~~text الناتج
$ grep ERROR app.log | awk '{print $3}' | sort | uniq -c
      1 auth
      2 db
$ awk '/ERROR/ {c[$3]++} END {for (k in c) print c[k], k}' app.log | sort -k2
1 auth
2 db
~~~

**ليه كده:** [[/ERROR/]] شرط زي [[grep]]: الأكشن بيشتغل على السطور اللي فيها ERROR بس. [[c[$3]++]] بيعدّ كل اسم في العمود التالت، فبقى awk واحد بيعمل شغل [[grep]] و [[awk]] و [[sort]] و [[uniq -c]]. نفس الأعداد بالظبط، والفرق الوحيد إن [[uniq -c]] بيحط مسافات قدام الرقم. و [[sort -k2]] عشان الترتيب يبقى بالاسم زي [[uniq]].

**الغلطة الشائعة:** [[/ERROR/]] بيمسك ERROR في أي حتة في السطر، حتى في رسالة زي [[INFO no ERROR found]]. لو العمود التاني هو المستوى، [[$2 == "ERROR"]] أدق.` },
          ],
          deep: {
            why: "لما [[cut]] ميكفيش: عايز أعمدة مفصولة بمسافات متغيرة، أو تحسب مجموع عمود، أو تفلتر سطور بشرط على قيمة. [[awk]] لغة برمجة صغيرة معمولة للأعمدة.",
            how: R`[[awk]] بيقرا الملف سطر سطر، وكل سطر بيقسمه لأعمدة. افتراضيًا الفاصل أي عدد مسافات، وده بالظبط اللي [[cut]] بيفشل فيه. والأعمدة اسمها [[$1]] و [[$2]] وهكذا، و [[$0]] السطر كله.

والكود بين أقواس [[{ }]] بيتنفذ على كل سطر. فـ [[{print $1, $7}]] معناها «لكل سطر، اطبع العمود الأول والسابع».

وتقدر تحط شرط قبل الأقواس: [[$9 == 500 {print $7}]] معناها «للسطور اللي عمودها التاسع 500 بس».

و [[END]] بلوك بيتنفذ مرة واحدة بعد آخر سطر، وده بيخليك تحسب: [[{sum += $3} END {print sum}]] معناها «اجمع العمود التالت من كل سطر، وفي الآخر اطبع المجموع».

و [[-F]] بتغيّر الفاصل: [[-F,]] للـ CSV.

والكود بيتحط بين single quotes دايمًا، عشان الشيل ميفتكرش [[$1]] متغير بتاعه.`,
            when: "تحليل لوجات Nginx (العمود الأول IP، والسابع الصفحة، والتاسع الـ status). جمع مبالغ من CSV. أي حاجة فيها «أعمدة وشرط».",
            mistakes: "double quotes بدل single، فالشيل يحط مكان [[$1]] حاجة تانية (غالبًا فاضي). ونسيان إن العد بيبدأ من [[$1]] مش [[$0]]."
          },
          teach: R`## [[awk]] بيقرا سطر سطر، ويقسم كل سطر لأعمدة، وينفّذ الكود اللي بين [[{ }]]

اتشغّل على أوبونتو 24.04 جوه Docker. هنستخدم ملفين تجربة: لوج Nginx فيه ٦ سطور (أول سطرين منه):

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04 جديد، كيوزر ali، واللوج متحط في /var/log/nginx/access.log قبلها)
ali@lab:~$ wc -l access.log; head -2 access.log
6 access.log
41.33.10.5 - - [06/Oct/2026:10:00:01 +0000] "GET / HTTP/1.1" 200 612 "-" "curl/8.5"
41.33.10.5 - - [06/Oct/2026:10:00:02 +0000] "GET /about HTTP/1.1" 200 512 "-" "curl/8.5"
~~~

و CSV فيه مبيعات:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ cat sales.csv
name,qty,price
pen,2,10
book,1,55.5
bag,3,120
~~~

---

## ١. [[awk '{print $1, $7}' access.log]]

### الأعمدة

awk بيقسم السطر عند المسافات (أي عدد منها)، ويدّي كل حتة رقم:

| الرقم | القيمة في أول سطر |
|---|---|
| [[$1]] | [[41.33.10.5]] (الـ IP بتاع الزائر) |
| [[$2]] و [[$3]] | [[-]] و [[-]]: خانات فاضية، والتانية بتبقى اسم اليوزر لو الموقع عليه تسجيل دخول HTTP |
| [[$4]] | التاريخ والوقت، وفي أوله القوس المربع |
| [[$5]] | [[+0000]] فرق التوقيت عن UTC ومعاه القوس اللي بيقفل الوقت، لأن المسافة قسمت الوقت لحتتين |
| [[$6]] | [["GET]] الـ method، ولازقة فيها علامة التنصيص لأن awk بيقسم عند المسافات بس |
| [[$7]] | [[/]] (الصفحة اللي اتطلبت، هنا الصفحة الرئيسية) |
| [[$8]] | [[HTTP/1.1"]] نسخة البروتوكول، ولازقة فيها علامة التنصيص اللي بتقفل الطلب |
| [[$9]] | [[200]] (الـ status code، و 200 يعني الطلب نجح) |

و [[$0]] السطر كله.

### الكود

[[{print $1, $7}]] معناها «لكل سطر، اطبع العمود الأول والسابع». والفاصلة بينهم بتحط مسافة في الناتج:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ awk '{print $1, $7}' access.log
41.33.10.5 /
41.33.10.5 /about
197.45.2.9 /login
41.33.10.5 /api
102.40.7.1 /
197.45.2.9 /
~~~

### ليه single quotes؟

الكود بين [[' ']] عشان الشيل ميلمسوش. لو كتبته بين [[" "]]، bash هيشوف [[$1]] ويحط مكانها متغير الشيل (غالبًا فاضي) قبل ما awk يشوفها. جربتها في سكربت صغير (سكربت من غير arguments، فـ [[$1]] فيه فاضي):

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ cat trap.sh
awk "{print $1, $7}" access.log | head -2
ali@lab:~$ bash trap.sh
awk: line 1: syntax error at or near ,
ali@lab:~$ bash -x trap.sh 2>&1 | head -3
+ awk '{print , }' access.log
+ head -2
awk: line 1: syntax error at or near ,
~~~

[[bash -x]] بيوريك الأمر بعد ما الشيل فكّه: [[{print , }]]، فـ awk اشتكى من syntax error.

---

## ٢. [[awk -F, '{sum += $3} END {print sum}' sales.csv]]

### [[-F,]]

F من field separator: الفاصل فاصلة بدل المسافات. عشان تشوف awk شايف إيه في [[$3]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ awk -F, '{print NR": "$3}' sales.csv
1: price
2: 10
3: 55.5
4: 120
~~~

[[NR]] (number of record) رقم السطر الحالي.

### [[{sum += $3}]]

[[sum]] متغير، ومش محتاج تعرّفه: أول مرة بيبقى صفر. و [[+=]] يعني «زوّد عليه». فبعد كل سطر: 0، ثم 10، ثم 65.5، ثم 185.5. وكلمة [[price]] في أول سطر awk بيعتبرها صفر.

### [[END {print sum}]]

[[END]] بلوك بيتنفّذ **مرة واحدة** بعد آخر سطر:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ awk -F, '{sum += $3} END {print sum}' sales.csv
185.5
~~~

### لو نسيت [[-F,]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ awk '{sum += $3} END {print sum}' sales.csv
0
~~~

مفيش مسافات في السطر، فالسطر كله بقى [[$1]]، و [[$3]] فاضي في كل السطور.

### شرط قبل الأقواس

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ awk -F, 'NR > 1 {sum += $3} END {print sum}' sales.csv
185.5
~~~

[[NR > 1]] قبل [[{ }]] معناها «نفّذ ده بس على السطور من التاني وطالع»، يعني اتخطّى العناوين. الناتج نفس [[185.5]]، بس كده انت صريح.

---

| الحتة | معناها |
|---|---|
| [[$1]] و [[$7]] | العمود الأول والسابع |
| [[$0]] | السطر كله زي ما هو من غير تقسيم |
| [[-F,]] | قسّم السطر عند الفاصلة بدل المسافات (مناسب لملفات CSV) |
| [[{ ... }]] | كود بيتنفّذ لكل سطر |
| [[شرط { ... }]] | للسطور اللي الشرط صح عندها بس |
| [[END { ... }]] | مرة واحدة في الآخر |
| [[NR]] | رقم السطر اللي awk واقف عليه دلوقتي، بيبدأ من 1 |

> على الماك [[awk]] نسخة BSD، والأساسيات دي كلها بنفس الشكل (من الـ man page).

## flags تانية

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ printf "{ s += \$2 } END { print \"sum\", s }\n" > sum.awk; awk -f sum.awk ages.txt
sum 125
ali@lab:~/x$ awk -v min=28 "\$2 >= min" ages.txt
ali 30
ali 30
omar 40
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[awk -f sum.awk ages.txt]] | file: برنامج awk في ملف. مفيش مشكلة quotes جوه الشيل، والبرنامج الطويل يبقى مقروء |
| [[awk -v min=28 '$2 >= min']] | assign: يدخّل قيمة من برا جوه awk كمتغير. أأمن من إنك تحط [[$var]] جوه نص البرنامج: [[awk -v min="$LIMIT"]] |

## الخلاصة

[[awk '{print $N}']] لأي عمود، و [[-F]] للفاصل، و [[END]] للحساب في الآخر. والكود دايمًا بين single quotes.`,
          lines: [
            "اطبع العمود الأول (IP) والسابع (الصفحة) من كل سطر.",
            "الفاصل فاصلة ([[-F,]])، اجمع العمود التالت من كل السطور، وفي الآخر ([[END]]) اطبع المجموع."
          ],
          sol: R`الناتج [[185.5]]. [[-F,]] بيقول إن الفاصل فاصلة، و [[$3]] العمود التالت، و [[END]] بيتنفّذ مرة واحدة بعد آخر سطر. و [[NR > 1]] بيتخطى سطر العناوين؛ هنا مش فارقة لأن awk بيعتبر كلمة [[price]] صفر، بس في شغل حقيقي أوضح تتخطاه صريح.

لو طلعلك [[0]] يبقى نسيت [[-F,]]: awk قسم على المسافات، فالسطر كله بقى [[$1]] و [[$3]] فاضي. ولو الأرقام فيها فاصلة الآلاف أو فيه قيم بين علامات تنصيص جواها فاصلة، awk هيقسم غلط؛ ساعتها استخدم أداة بتفهم CSV أو Python.`,
          solCode: R`printf 'name,qty,price\npen,2,10\nbook,1,55.5\nbag,3,120\n' > sales.csv
awk -F, 'NR > 1 {sum += $3} END {print sum}' sales.csv`,
          ref: [
            { t: R`The GNU Awk User's Guide`, url: "https://www.gnu.org/software/gawk/manual/gawk.html" },
            { t: R`POSIX: awk`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/awk.html" },
            { t: R`mawk(1) (awk الافتراضي في أوبونتو)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/mawk.1.html" },
          ],
          pre: [
            "bash/cut",
            { to: "bash/sort و uniq", why: R`awk ... | sort | uniq -c بيتكرر في التمارين` },
          ],
        },
        {
          cmd: "sed",
          title: "استبدل نص",
          desc: R`[[sed]] (من stream editor) بيعدّل نص من غير ما تفتح الملف، وأشهر استخدام الاستبدال: [[s/old/new/g]]. [[s]] يعني substitute (استبدل)، وبعد [[/]] الأولى اللي هيتشال، وبعد التانية البديل، و [[g]] في الآخر (global) معناها كل مرة في السطر مش أول مرة بس. والأمر بين single quotes.

افتراضيًا sed بيطبع النتيجة على الشاشة والملف بيفضل زي ما هو، فجرّب كده الأول. و [[-i]] (in-place) بيعدّل الملف نفسه ومفيش تراجع. و [[-n '10,20p']] بيطبع السطور من ١٠ لـ ٢٠ بس: [[-n]] «متطبعش حاجة لوحدك» و [[p]] «اطبع دول».

اللي بتدوّر عليه regex زي grep، فالنقطة معناها «أي حرف». وعلى الماك [[-i]] محتاجة [[-i '']] (شوف ملاحظة الماك).`,
          example: R`sed 's/localhost/127.0.0.1/g' config.js
sed -i 's/3000/4000/g' .env
sed -n '10,20p' app.log`,
          try: "غيّر البورت في .env من 3000 لـ 4000 بأمر واحد.",
          practice: [
            { lvl: 'تحدي', t: R`**حالة من الشغل:** سكربت تعديل على ٣ ملفات وقف في النص (اتقفل الترمنال). من غير ما تفتح الملفات: اعرف مين اتكتب، وبعدين حوّل السكربت لنسخة بتفحص كل الأنماط قبل أول كتابة، وبتكمّل من مكان ما وقف، وجرّبها ٣ مرات: نمط ناقص في ملف، وبعد انقطاع، وتاني بعد ما كله خلص.`, done: R`أول تشغيل [[stopped before writing anything]] و [[git status]] فاضي، والتاني [[already: a.js]] ويكتب الباقي، والتالت كله [[already]] وخرج بـ 0.`, sol: R`**مين اتكتب:** [[git status --short]] في الريبو: كل ملف قدامه [[ M]] اتعدّل. ده أسرع وأدق من إنك تفتح الملفات وتدوّر بعينك.

والسكربت هو [[safe.sh]] اللي في قسم «حالة: سكربت بيعدّل كذا ملف» في الشرح، وناتج التلات تشغيلات هناك بالظبط (Git Bash على ويندوز، وريبو تجربة فيه [[a.js]] و [[b.js]] و [[c.md]]).

**ليه كده:** النسخة القديمة كانت بتعتمد على [[set -e]]، بس [[sed]] لما ملاقيش النمط بيرجّع 0، فمفيش فشل يتمسك. الفحص بـ [[grep -qF]] لكل الملفات **قبل** أي كتابة بيحوّل «النمط مش موجود» لفشل حقيقي في وقت لسه مفيش حاجة اتغيّرت. و [[already]] (النص الجديد موجود) بيخلي كل خطوة تعرف هي اتعملت ولا لأ، فإعادة التشغيل بتكمّل بدل ما تكرر أو تقع.

الغلطة الشائعة: تصلّح بإنك تضيف [[grep -q]] **بعد** كل [[sed]]: ده بيكتشف المشكلة، بس بعد ما الملفات اللي قبلها اتكتبت، فترجع لنص الشغل تاني.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اطبع السطور من ٢ لـ ٤ بس من [[seq 10]]: [[seq 10 | sed -n '2,4p']]، وبعدين نفس الأمر من غير [[-n]].`, done: R`بـ [[-n]] بيطلع [[2]] و [[3]] و [[4]] بس. ومن غيرها كل سطر بيطلع، والتلاتة دول بيتكرروا مرتين.`, sol: R`~~~bash
seq 10 | sed -n '2,4p'
seq 10 | sed '2,4p' | tr '\n' ' '; echo
~~~

~~~text الناتج
$ seq 10 | sed -n '2,4p'
2
3
4
$ seq 10 | sed '2,4p' | tr '\n' ' '; echo
1 2 2 3 3 4 4 5 6 7 8 9 10
~~~

**ليه كده:** sed من نفسه بيطبع كل سطر في الآخر. [[p]] بيطبع السطر مرة زيادة، فمن غير [[-n]] السطور ٢ و ٣ و ٤ ظهروا مرتين. [[-n]] بيوقف الطباعة التلقائية، فمبيطلعش غير اللي [[p]] طبعه.

**الغلطة الشائعة:** تنسى [[p]] وتكتب العنوان لوحده: sed بيرفض الأمر كله، لأن [[2,4]] عنوان (أنهي سطور) ومحتاج بعده أمر (تعمل فيهم إيه):

~~~text اتشغّل فعلًا (ubuntu:24.04)
$ seq 10 | sed -n '2,4'; echo "exit=$?"
sed: -e expression #1, char 3: missing command
exit=1
~~~` },
            { lvl: 'تطبيق', t: R`**مسألة:** في [[.env]] فيه [[PORT=3000]] و [[DB_PORT=3000]]: غيّر بورت التطبيق بس لـ 4000 وخلي نسخة احتياطي: [[sed -i.bak 's/^PORT=.*/PORT=4000/' .env]].`, done: R`[[cat .env]] فيه [[PORT=4000]] و [[DB_PORT=3000]] زي ما هو، و [[.env.bak]] فيه النسخة القديمة. علامة [[^]] هي اللي حمت [[DB_PORT]]: من غيرها [[s/3000/4000/]] كان هيغيّرهم الاتنين. (على الماك شوف ملاحظة [[-i]] في الدرس.)`, sol: R`~~~bash
printf 'PORT=3000\nDB_PORT=3000\n' > .env
sed -i.bak 's/^PORT=.*/PORT=4000/' .env
cat .env; echo ---; cat .env.bak
~~~

~~~text الناتج
$ sed -i.bak 's/^PORT=.*/PORT=4000/' .env
$ cat .env; echo ---; cat .env.bak
PORT=4000
DB_PORT=3000
---
PORT=3000
DB_PORT=3000
$ sed 's/3000/4000/' .env2
PORT=4000
DB_PORT=4000
~~~

**ليه كده:** [[^PORT=]] لازم في **أول** السطر، فـ [[DB_PORT=3000]] (أوله [[D]]) ميطابقش. و [[.*]] باقي السطر كله، فالقيمة القديمة أيًا كانت بتتبدّل. [[-i.bak]] بيعدّل الملف نفسه وبيحفظ القديم في [[.env.bak]]. آخر أمر (على نسخة من غير [[^]] ومن غير [[-i]]) بيوري إن [[s/3000/4000/]] كان هيغيّر الاتنين.

**الغلطة الشائعة:** [[sed -i .bak]] بمسافة: في GNU sed الامتداد لازم لازق في [[-i]]، فـ [[-i]] لوحدها معناها «من غير نسخة»، و [[.bak]] بقى هو السكربت نفسه، والنقطة مش أمر sed. الملف مااتغيّرش ومفيش نسخة اتعملت:

~~~text اتشغّل فعلًا (ubuntu:24.04، الملف f فيه x)
$ sed -i .bak 's/x/y/' f; echo "exit=$?"; ls
sed: -e expression #1, char 1: unknown command: $__bt.'
exit=1
f
~~~

(على الماك العكس: BSD sed بياخد الامتداد ككلمة لوحدها بعد [[-i]]، فـ [[-i .bak]] شغالة هناك و [[-i.bak]] كمان؛ ده من صفحة [[man sed]] بتاعة macOS، مش متجرّب هنا.)` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[OLD=/var/www; NEW=/srv/app; echo /var/www/x | sed "s/$OLD/$NEW/"]]. اقرا الرسالة وصلّح السطر من غير ما تهرّب كل [[/]].`, done: R`طلع [[sed: couldn't open file ww//srv/app/: No such file or directory]]: الـ [[/]] اللي في المسارات قطّعت الأمر، و sed فهم [[w]] كأمر «اكتب في ملف». غيّر الفاصل: [[sed "s|$OLD|$NEW|"]] طبع [[/srv/app/x]]. أي حرف بعد [[s]] بيبقى الفاصل. نفس الرسالة في Git Bash.`, sol: R`~~~bash
OLD=/var/www; NEW=/srv/app
echo /var/www/x | sed "s/$OLD/$NEW/"    # البايظ
echo /var/www/x | sed "s|$OLD|$NEW|"    # الصح
~~~

~~~text الناتج (ubuntu:24.04، ونفس الرسالة في Git Bash بـ sed 4.10)
$ echo /var/www/x | sed "s/$OLD/$NEW/"
sed: couldn't open file ww//srv/app/: No such file or directory
$ echo /var/www/x | sed "s|$OLD|$NEW|"
/srv/app/x
~~~

**ليه كده:** بعد ما الشيل فك المتغيرات الأمر بقى [[s//var/www//srv/app/]]. sed شاف [[s]] بنمط فاضي وبدل [[var]]، وبعدين [[www//srv/app/]] اتقرا كـ flags: [[w]] معناها «اكتب السطر في ملف» واسم الملف باقي الكلام [[ww//srv/app/]]، فطلعت رسالة «مش قادر أفتح الملف». أي حرف بعد [[s]] بيبقى الفاصل، فـ [[|]] (أو [[#]]) مش موجود في المسارات والأمر بقى سليم.

**الغلطة الشائعة:** تهرّب كل [[/]] بـ [[\/]]: بيشتغل بس صعب يتقري، وبيبوظ لو المتغير جاي من برا وفيه [[/]] انت مش متوقعها.` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** خد نسخة من أي ملف config طويل (زي [[cp /etc/ssh/sshd_config /tmp/s.conf]] أو أي ملف عندك) واطبعه من غير تعليقات ولا سطور فاضية: [[sed -e '/^\s*#/d' -e '/^\s*$/d' /tmp/s.conf]].`, done: R`الناتج مفيهوش ولا سطر بيبدأ بـ [[#]] (لو بعته لـ [[grep -c '^#']] بيطبع 0)، وعدد سطوره قد [[grep -vcE '^\s*(#|$)' /tmp/s.conf]] بالظبط.`, sol: R`~~~text s.conf (نسخة تجربة شكلها زي sshd_config، ١٢ سطر)
# demo sshd-like config
Include /etc/ssh/sshd_config.d/*.conf

#Port 22
Port 2222
	# indented comment
PermitRootLogin no

PasswordAuthentication no

#Banner none
X11Forwarding no
~~~

~~~bash
sed -e '/^\s*#/d' -e '/^\s*$/d' s.conf
~~~

~~~text الناتج
$ sed -e '/^\s*#/d' -e '/^\s*$/d' s.conf
Include /etc/ssh/sshd_config.d/*.conf
Port 2222
PermitRootLogin no
PasswordAuthentication no
X11Forwarding no
$ sed -e '/^\s*#/d' -e '/^\s*$/d' s.conf | grep -c '^#'
0
$ sed -e '/^\s*#/d' -e '/^\s*$/d' s.conf | wc -l; grep -vcE '^\s*(#|$)' s.conf
5
5
~~~

**ليه كده:** كل [[-e]] أمر لوحده، و sed بيطبّقهم بالترتيب على كل سطر. [[/^\s*#/d]] امسح أي سطر أوله مسافات (أو tab) وبعدها [[#]]، فالتعليق المزاح لجوه اتشال كمان. [[/^\s*$/d]] امسح السطر الفاضي أو اللي فيه مسافات بس (السطر العاشر فيه ٣ مسافات). من ١٢ سطر فضل ٥ إعدادات فعلية، ونفس العدد من [[grep -vcE]].

**الغلطة الشائعة:** [[/^#/d]] بس: التعليقات المزاحة والسطور اللي فيها مسافات بتفضل، وفي ملف إعدادات حقيقي بتبان كأنها إعدادات.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[sed --help]] لاقي الفلاج اللي بيشغّل الـ regex الممتد (الأقواس من غير backslash)، واستخدمه تبدّل [[a=1]] لـ [[1=a]].`, done: R`[[-E]]. [[echo 'a=1' | sed -E 's/(.*)=(.*)/\2=\1/']] طبع [[1=a]]: [[\1]] و [[\2]] اللي اتمسك في القوسين. و [[-E]] شغال بنفس الشكل في GNU والماك، عكس [[-i]].`, sol: R`~~~bash
sed --help | grep -E '^ +-E'
echo 'a=1' | sed -E 's/(.*)=(.*)/\2=\1/'
~~~

~~~text الناتج
$ sed --help | grep -E '^ +-E'
  -E, -r, --regexp-extended
$ echo 'a=1' | sed -E 's/(.*)=(.*)/\2=\1/'
1=a
$ echo 'a=1' | sed 's/(.*)=(.*)/\2=\1/'
sed: -e expression #1, char 18: invalid reference \2 on $__bts' command's RHS
~~~

**ليه كده:** في الـ regex العادي (BRE) الأقواس حروف عادية، والمجموعات بتتكتب [[\(...\)]]. [[-E]] بيشغّل الـ extended (ERE) فالأقواس بتمسك من غير backslash. [[\1]] أول مجموعة ([[a]]) و [[\2]] التانية ([[1]]). من غير [[-E]] مفيش مجموعات خالص، فـ sed قال إن [[\2]] بيشاور على حاجة مش موجودة.

**الغلطة الشائعة:** تتعوّد على [[-r]] لأنك شفته في أمثلة قديمة: ده اسم GNU القديم للخيار. [[-E]] هو اللي في معيار POSIX، وموجود في GNU و BSD (الماك) و busybox. الماك الحديث بيقبل [[-r]] برضه للتوافق (حسب [[man sed]] بتاعه)، بس [[-E]] هو اللي مضمون في أي مكان. (هنا في أوبونتو الاتنين طلّعوا [[1=a]].)` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** بعد أمر [[sed -i]] بتاع الدرس على [[.env]] (فيه [[PORT=3000]] و [[DB_PORT=3000]])، اكتب سطر اختبار بيطبع PASS لو [[PORT=4000]] موجود و [[DB_PORT=3000]] لسه زي ما هو، و FAIL لو لأ. وشغّل الأمر والاختبار مرتين.`, done: R`[[grep -qx 'PORT=4000' .env && grep -qx 'DB_PORT=3000' .env && echo PASS || echo FAIL]] طبع PASS في المرتين، يعني الأمر بيتشغّل تاني من غير ما يبوّظ حاجة. ولو شلت [[^]] من الـ sed الاختبار طبع FAIL لأن [[DB_PORT]] اتغيّر.`, sol: R`~~~bash
printf 'PORT=3000\nDB_PORT=3000\n' > .env
sed -i 's/^PORT=.*/PORT=4000/' .env
grep -qx 'PORT=4000' .env && grep -qx 'DB_PORT=3000' .env && echo PASS || echo FAIL
~~~

~~~text الناتج (الأمر والاختبار مرتين، وبعدين نسخة من غير ^)
$ sed -i 's/^PORT=.*/PORT=4000/' .env
$ grep -qx 'PORT=4000' .env && grep -qx 'DB_PORT=3000' .env && echo PASS || echo FAIL
PASS
$ sed -i 's/^PORT=.*/PORT=4000/' .env
$ grep -qx 'PORT=4000' .env && grep -qx 'DB_PORT=3000' .env && echo PASS || echo FAIL
PASS
$ sed -i 's/PORT=.*/PORT=4000/' .env; cat .env
PORT=4000
DB_PORT=4000
$ grep -qx 'PORT=4000' .env && grep -qx 'DB_PORT=3000' .env && echo PASS || echo FAIL
FAIL
~~~

**ليه كده:** [[grep -qx]]: [[-x]] السطر كله لازم يطابق (فـ [[PORT=40000]] أو [[XPORT=4000]] ميعدّوش)، و [[-q]] ساكت ويرجّع كود بس. الاختبار بيفحص الحاجتين: اللي اتغيّر صح، واللي **مكانش** المفروض يتغيّر لسه زي ما هو. التشغيل التاني PASS برضه، يعني الأمر idempotent. ولما شلنا [[^]] الاختبار مسك الباج: [[DB_PORT]] اتغيّر.

**الغلطة الشائعة:** اختبار بيفحص التغيير بس ([[grep -q 4000]]): كان هيطبع PASS حتى في النسخة البايظة.` },
          ],
          mac: ["diff", "على الماك [[sed -i '' 's/a/b/g' file]]، بـ '' بعد -i."],
          deep: {
            why: "عايز تغيّر كلمة في ملف من غير ما تفتحه، خصوصًا جوه سكربت أو على سيرفر: غيّر البورت، أو غيّر الدومين في ملف إعدادات، أو استبدل حاجة في ١٠٠ ملف مرة واحدة.",
            how: R`[[sed]] (من stream editor) بيقرا الملف سطر سطر، ويطبّق أمر على كل سطر، ويطبع النتيجة. الأمر الأشهر [[s/old/new/g]]: [[s]] من substitute (استبدل)، وبعدين الكلام القديم، وبعدين الجديد. و [[g]] في الآخر (من global) معناها «كل مرة في السطر». من غيرها بيستبدل أول مرة في كل سطر بس.

وافتراضيًا [[sed]] مش بيلمس الملف، بيطبع النتيجة على الشاشة بس. وده أمان: تشوف النتيجة الأول. [[-i]] (من in-place) بيعدّل الملف نفسه.

واللي بتدوّر عليه هو regex، زي [[grep]]. فالنقطة معناها «أي حرف»، يعني [[s/127.0.0.1/localhost/]] هتطابق كمان حاجة زي [[127a0b0c1]]. عشان تبقى دقيق، حط backslash قبل كل نقطة.

و [[-n '10,20p']] بيطبع سطور معينة بس: [[-n]] «متطبعش أي حاجة لوحدك»، و [[p]] «اطبع السطور دي».`,
            when: "تغيير إعداد في .env أو ملف config من سكربت ديبلوي. استبدال اسم قديم في كل ملفات المشروع. وتطبع جزء من لوج كبير بأرقام السطور.",
            mistakes: "[[-i]] من غير ما تجرّب الأول من غيره، فتبوّظ الملف بتغيير مش مقصود. جرّب من غير [[-i]] وبص على الناتج. وعلى الماك [[-i]] محتاجة علامتين تنصيص فاضيين بعدها (شرحناها في تاب zsh). وتفتكر إن [[sed]] هيفشل لو ملاقاش النمط: بيرجّع 0، فسكربت بيعدّل كذا ملف لازم يفحص كل الأنماط بـ [[grep -qF]] قبل أول كتابة."
          },
          teach: R`## [[sed]] بيعدّل النص وهو معدّي، ومن غير [[-i]] الملف مبيتغيرش

اتشغّل على أوبونتو 24.04 جوه Docker، على ملف تجربة:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04 جديد، كيوزر ali)
ali@lab:~$ cat config.js
const host = "localhost";
const api = "http://localhost:3000/api"; // localhost
~~~

---

## ١. [[sed 's/localhost/127.0.0.1/g' config.js]]

### نفك [[s/localhost/127.0.0.1/g]]

~~~text
s  /  localhost  /  127.0.0.1  /  g
~~~

| الحتة | معناها |
|---|---|
| [[s]] | substitute: الأمر اللي بيستبدل نص بنص |
| [[/]] | فاصل بين الأجزاء |
| [[localhost]] | اللي بتدوّر عليه |
| [[127.0.0.1]] | النص الجديد اللي هيتحط مكان اللي لقيته |
| [[g]] | global: كل مرة في السطر، مش أول مرة بس |

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sed 's/localhost/127.0.0.1/g' config.js
const host = "127.0.0.1";
const api = "http://127.0.0.1:3000/api"; // 127.0.0.1
~~~

### من غير [[g]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sed 's/localhost/127.0.0.1/' config.js
const host = "127.0.0.1";
const api = "http://127.0.0.1:3000/api"; // localhost
~~~

السطر التاني فيه localhost مرتين، فاتغيّرت الأولى بس.

### الملف نفسه؟

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ cat config.js
const host = "localhost";
const api = "http://localhost:3000/api"; // localhost
~~~

زي ما هو. sed طبع النتيجة على الشاشة بس، وده أمان: تشوف الأول.

---

## ٢. [[sed -i 's/3000/4000/g' .env]]

[[-i]] (in-place) بيكتب النتيجة جوه الملف نفسه، ومش بيطبع حاجة. على [[.env]] فيه سطرين:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ cat .env
PORT=3000
API_URL=http://localhost:3000
ali@lab:~$ sed -i 's/3000/4000/g' .env; cat .env
PORT=4000
API_URL=http://localhost:4000
~~~

لاحظ إن [[API_URL]] اتغير هو كمان، لأنه فيه 3000. الأدق (رجّعنا .env زي ما كان الأول):

~~~text اتشغّل فعلًا (نفس التشغيلة، على .env الأصلي من جديد)
ali@lab:~$ sed -i 's/^PORT=3000$/PORT=4000/' .env; cat .env
PORT=4000
API_URL=http://localhost:3000
~~~

[[^]] أول السطر و [[$]] آخره، يعني «سطر هو بالظبط PORT=3000».

---

## ٣. [[sed -n '10,20p' app.log]]

على ملف فيه ٣٠ سطر ([[line 1]] لـ [[line 30]]):

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sed -n '10,20p' app.log
line 10
line 11
line 12
line 13
line 14
line 15
line 16
line 17
line 18
line 19
line 20
~~~

- [[10,20]] من السطر ١٠ لـ ٢٠.
- [[p]] (print) اطبعهم.
- [[-n]] متطبعش باقي السطور لوحدك.

ومن غير [[-n]]؟ sed بيطبع كل سطر عادي، و [[p]] بتطبع الـ ١٠ لـ ٢٠ **مرة تانية**:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sed '10,20p' app.log | head -12
line 1
line 2
line 3
line 4
line 5
line 6
line 7
line 8
line 9
line 10
line 10
line 11
~~~

---

## النقطة في اللي بتدوّر عليه معناها «أي حرف»

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ echo 127a0b0c1 | sed 's/127.0.0.1/X/'
X
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ echo 127a0b0c1 | sed 's/127\.0\.0\.1/X/'
127a0b0c1
~~~

اللي بتدوّر عليه regex، فالنقطة طابقت [[a]] و [[b]] و [[c]]. الـ backslash قبل النقطة بيخليها نقطة بس.

| الشكل | معناه |
|---|---|
| [[s/a/b/]] | أول a في كل سطر تبقى b |
| [[s/a/b/g]] | كل a في السطر تبقى b، مش أول واحدة بس |
| [[-i]] | عدّل الملف نفسه |
| [[-n '10,20p']] | اطبع السطور دي بس |

## حالة: سكربت بيعدّل كذا ملف، وقال done وهو معملش كله

**العرَض:** سكربت بيغيّر عنوان قديم في ٣ ملفات بـ [[sed -i]]، وفيه [[set -euo pipefail]]، وطبع [[done]] وخرج بـ 0. بعدها لقينا ملف لسه بالعنوان القديم.

~~~bash تجهيز المعمل (ريبو تجربة)
git init -q r1 && cd r1
printf "const API = 'http://old.lab';\n" > a.js
printf "fetch('http://old.lab/items');\n" > b.js
printf "// docs: http://old.lab\n" > c.md
git add . && git commit -qm init
~~~

~~~bash naive.sh
#!/usr/bin/env bash
set -euo pipefail
sed -i "s#const API = 'http://old.lab'#const API = 'https://new.lab'#" a.js
sed -i "s#fetch('http://old.lab/items')#fetch(API + '/items')#" b.js
sed -i "s#docs: http://old.lab/#docs: https://new.lab/#" c.md
echo "done"
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة: ريبو تجربة r1 فيه الـ ٣ ملفات)
ali@lab:~/r1$ bash ~/case/naive.sh; echo "exit=$?"
done
exit=0
ali@lab:~/r1$ git status --short
 M a.js
 M b.js
ali@lab:~/r1$ cat c.md
// docs: http://old.lab
~~~

**التضييق:** [[git status --short]] بيقول اتنين بس اتغيّروا. و [[c.md]] فيه [[http://old.lab]] من غير [[/]] في الآخر، والسكربت بيدوّر على [[old.lab/]]. و **[[sed]] لما ملاقيش حاجة يستبدلها بيرجّع 0**، فـ [[set -e]] ملوش حاجة يمسكها. ولو كان الملف التاني هو اللي بايظ، كان الأول اتكتب والتالت كمان، وانت مش عارف مين.

**الحل:** مرحلتين. الأولى بتفحص **كل** التعديلات من غير ما تكتب حاجة، والتانية بتكتب. وكل تعديل يعرف لوحده هو اتعمل ولا لأ، فلو السكربت وقف في النص (Ctrl+C، أو ملف مقفول) تشغّله تاني يكمّل:

~~~bash safe.sh
#!/usr/bin/env bash
# safe.sh: كل تعديل = ملف | النص القديم | النص الجديد. يفحص الكل قبل أول كتابة، ويكمّل من مكان ما وقف
set -euo pipefail
edits=(
  "a.js|const API = 'http://old.lab'|const API = 'https://new.lab'"
  "b.js|fetch('http://old.lab/items')|fetch(API + '/items')"
  "c.md|docs: http://old.lab/|docs: https://new.lab/"
)
todo=()
for e in "$__{edits[@]}"; do
  IFS='|' read -r file old new <<<"$e"
  if grep -qF -- "$new" "$file"; then echo "already: $file"
  elif grep -qF -- "$old" "$file"; then echo "todo:    $file"; todo+=("$e")
  else echo "MISSING: $file: $old"; missing=1
  fi
done
if [ -n "$__{missing:-}" ]; then echo "stopped before writing anything"; exit 1; fi
for e in "$__{todo[@]}"; do
  IFS='|' read -r file old new <<<"$e"
  text=$(<"$file"); printf '%s\n' "$__{text//"$old"/"$new"}" > "$file"
  grep -qF -- "$new" "$file" || { echo "write failed: $file"; exit 1; }
  echo "wrote:   $file"
done
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة: ريبو جديد اسمه r2، والسطور اللي بتبدأ بـ === علامات من سكربت المعمل)
=== run 1 (c.md has no trailing slash)
ali@lab:~/r2$ bash ~/case/safe.sh; echo "exit=$?"
todo:    a.js
todo:    b.js
MISSING: c.md: docs: http://old.lab/
stopped before writing anything
exit=1
ali@lab:~/r2$ git status --short
ali@lab:~/r2$ sed -i 's#docs: http://old.lab#docs: http://old.lab/#' c.md && git commit -qam 'docs url'
=== simulate interruption: only a.js written
ali@lab:~/r2$ sed -i "s#const API = 'http://old.lab'#const API = 'https://new.lab'#" a.js; git status --short
 M a.js
=== run 2
ali@lab:~/r2$ bash ~/case/safe.sh; echo "exit=$?"
already: a.js
todo:    b.js
todo:    c.md
wrote:   b.js
wrote:   c.md
exit=0
=== run 3
ali@lab:~/r2$ bash ~/case/safe.sh; echo "exit=$?"
already: a.js
already: b.js
already: c.md
exit=0
ali@lab:~/r2$ cat a.js b.js c.md
const API = 'https://new.lab';
fetch(API + '/items');
// docs: https://new.lab/
~~~

- **run 1** (في ريبو جديد زي المعمل، اسمه [[r2]]): [[c.md]] مفيهوش النص، فالسكربت وقف **قبل** ما يكتب ولا ملف ([[git status]] فاضي). صلّحنا العنوان في [[c.md]] وعملنا commit: [[sed -i 's#docs: http://old.lab#docs: http://old.lab/#' c.md && git commit -qam "docs url"]].
- بعدها عملنا كأن السكربت اتقطع بعد أول ملف، بإننا عدّلنا [[a.js]] بس بإيدنا: [[sed -i "s#const API = 'http://old.lab'#const API = 'https://new.lab'#" a.js]]. و [[git status --short]] بيوريك اللي اتكتب ([[ M a.js]])؛ دي أول حاجة تبص عليها لما سكربت تعديل يقف.
- **run 2:** [[a.js]] فيه النص الجديد فاتعلّم [[already]] واتساب، والباقي اتكتب.
- **run 3:** كله [[already]]: تشغيله تاني مبيبوّظش حاجة (idempotent).

تفاصيل:
- [[grep -qF -- "$new"]]: [[-F]] = النص حرفي (النقطة والأقواس ملهمش معنى خاص، عكس [[sed]])، و [[-q]] = متطبعش، رجّع الكود بس، و [[--]] = اللي بعدي نص مش فلاج حتى لو بدأ بـ [[-]].
- [[$__{text//"$old"/"$new"}]]: استبدال جوه bash نفسه، و **علامات التنصيص حوالين** [[$old]] بتخليه حرفي. من غيرها [[*]] و [[?]] جواه بيبقوا wildcards.
- [[$(<"$file")]] بيقرا الملف ويشيل الأسطر الفاضية اللي في آخره، و [[printf '%s\n']] بيرجّع سطر واحد. لو ملفاتك فيها أسطر فاضية مهمة في الآخر، استخدم أداة تانية.
- النص الجديد بيتفحص الأول ([[already]]) قبل القديم: لو الجديد فيه القديم جواه، الترتيب ده بيمنع إنك تستبدل مرتين.

---
## على الماك

sed هناك نسخة BSD، و [[-i]] لازم بعده امتداد للباك أب، ولو مش عايز باك أب تكتب [['']] فاضية: [[sed -i '' 's/3000/4000/g' .env]]. ومن غيرها بيطلع [[invalid command code .]] (من الـ man page بتاعة BSD sed).

## flags تانية

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ printf "s/GET/POST/\n/b$/d\n" > fix.sed; sed -f fix.sed log.txt
2026-01-01 POST /a
2026-01-02 POST /a
2026-01-02 get /a
ali@lab:~/x$ sed -e "s/a/A/" -e "s/b/B/" s1.txt s2.txt
A
c
B
d
ali@lab:~/x$ sed -n "$=" s1.txt s2.txt; sed -s -n "$=" s1.txt s2.txt
4
2
2
ali@lab:~/x$ printf "x=1\ny=2\n" | sed -z "s/\n/;/g"; echo
x=1;y=2;
ali@lab:~/x$ echo "aa1 bb22" | sed -E "s/([a-z]+)([0-9]+)/\2-\1/g"
1-aa 22-bb
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[sed -f fix.sed log.txt]] | file: الأوامر في ملف، أمر في كل سطر. أوضح من سطر طويل لما التعديلات تكتر، وتتحفظ في git |
| [[sed -e "s/a/A/" -e "s/b/B/"]] | expression: كذا أمر في نفس الـ sed، بيتنفذوا بالترتيب على كل سطر |
| [[sed -s -n "$=" s1.txt s2.txt]] | separate: كل ملف لوحده. [[$=]] = «اطبع رقم آخر سطر»: من غير [[-s]] الملفين بقوا ملف واحد فطلع 4، وبـ [[-s]] طلع 2 لكل ملف |
| [[sed -z "s/\n/;/g"]] | null-data: السطور مفصولة بـ [[\0]]، فالنص كله بقى «سطر» واحد وبقى ينفع تبدّل الـ [[\n]] نفسه |
| [[sed -E "s/([a-z]+)([0-9]+)/\2-\1/g"]] | extended regex: الأقواس و [[+]] من غير [[\]] قبلهم. [[\1]] و [[\2]] اللي اتمسك في القوسين، فبدّلنا مكانهم |

## الخلاصة

جرّب الأول من غير [[-i]] وبص على الناتج، وبعدين زوّد [[-i]]. وحدّد السطر بـ [[^]] و [[$]] عشان متغيّرش حاجة مش قصدك.`,
          lines: [
            "استبدل localhost بـ 127.0.0.1 في كل مكان ([[g]])، واطبع النتيجة من غير ما تعدّل الملف.",
            "استبدل 3000 بـ 4000 جوه .env نفسه ([[-i]]).",
            "اطبع السطور من ١٠ لـ ٢٠ بس."
          ],
          sol: R`[[sed -i 's/3000/4000/g' .env]] مش بيطبع حاجة، و [[cat .env]] هيوريك [[PORT=4000]]. بس خلي بالك إن ده بيغيّر أي 3000 في الملف: لو فيه [[API_URL=http://localhost:3000]] هيبقى 4000 هو كمان. الأدق إنك تحدد السطر زي الكود تحت، و [[^]] أول السطر و [[$]] آخره.

على الماك [[sed -i 's/...' .env]] هيطلّع [[invalid command code .]]؛ لازم [[sed -i '' 's/3000/4000/g' .env]]. ولو عايز تشوف النتيجة قبل ما تكتب في الملف، شيل [[-i]] الأول، والناتج هيطلع على الشاشة بس والملف زي ما هو.`,
          solCode: R`sed -i 's/^PORT=3000$/PORT=4000/' .env
cat .env`,
          ref: [
            { t: R`GNU sed manual`, url: "https://www.gnu.org/software/sed/manual/sed.html" },
            { t: R`POSIX: sed`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/sed.html" },
          ],
          pre: [
            "bash/grep",
            { to: "bash/> و >>", why: R`ليه sed f > f بيمسح الملف، و -i بيحل ده` },
          ],
        },
        {
          cmd: "jq",
          title: "اقرا JSON في الترمنال",
          desc: "أهم أداة مع الـ APIs. [[.]] يطبع الـ JSON منسّق وملوّن، [[.name]] حقل معين، [[.[] ]] كل عنصر في array، [[-r]] من غير علامات تنصيص (عشان تستخدم الناتج في سكربت). بتتسطب بـ apt أو brew.",
          example: R`sudo apt install -y jq
curl -s https://api.github.com/users/octocat | jq .
curl -s https://api.github.com/users/octocat | jq -r '.name'
curl -s https://api.github.com/users/octocat/repos | jq -r '.[].name'
jq '.dependencies | keys' package.json
docker inspect api | jq '.[0].State.Status'`,
          try: "اطبع أسامي كل الـ repos بتاعتك على GitHub بأمر واحد.",
          practice: [
            { lvl: 'سريع', t: R`[[echo '{"name":"api","port":3000,"tags":["web","prod"]}' | jq -r '.name, .port, .tags[0]']]`, done: R`٣ سطور: [[api]] و [[3000]] و [[web]]، من غير علامات تنصيص عشان [[-r]].`, sol: R`~~~bash
echo '{"name":"api","port":3000,"tags":["web","prod"]}' | jq -r '.name, .port, .tags[0]'
~~~

~~~text الناتج (jq 1.7 من apt في أوبونتو 24.04)
$ echo '{"name":"api","port":3000,"tags":["web","prod"]}' | jq -r '.name, .port, .tags[0]'
api
3000
web
$ echo '{"name":"api","port":3000,"tags":["web","prod"]}' | jq '.name, .port, .tags[0]'
"api"
3000
"web"
~~~

**ليه كده:** الفاصلة في jq بتطلّع كذا نتيجة ورا بعض، كل واحدة في سطر. [[.tags[0]]] أول عنصر في الـ array (العد من صفر). [[-r]] (raw) بيطبع النصوص من غير علامات التنصيص، وده اللي محتاجه لما تحط القيمة في متغير شيل. الرقم مالوش تنصيص في الحالتين.

**الغلطة الشائعة:** [[name=$(jq '.name' f.json)]] من غير [[-r]]: المتغير هيبقى [["api"]] بالتنصيص، وأي مقارنة بعدها هتفشل.` },
            { lvl: 'تطبيق', t: R`اعمل [[users.json]] فيه array من ٣ يوزرز، كل واحد ليه [[name]] و [[active]] (true أو false)، واطبع أسامي الـ active بس: [[jq -r '.[] | select(.active) | .name' users.json]].`, done: R`بيطبع أسامي اللي [[active]] بتاعهم true بس، كل اسم في سطر. ولو غيّرت واحد لـ false وشغّلت الأمر تاني اسمه بيختفي.`, sol: R`~~~json users.json
[
  {"name": "ali", "active": true},
  {"name": "sara", "active": false},
  {"name": "omar", "active": true}
]
~~~

~~~bash
jq -r '.[] | select(.active) | .name' users.json
jq '.[0].active = false' users.json > t.json && mv t.json users.json
jq -r '.[] | select(.active) | .name' users.json
~~~

~~~text الناتج
$ jq -r '.[] | select(.active) | .name' users.json
ali
omar
$ jq '.[0].active = false' users.json > t.json && mv t.json users.json
$ jq -r '.[] | select(.active) | .name' users.json
omar
~~~

**ليه كده:** [[.[]]] بيفك الـ array لعناصر، كل يوزر لوحده في الـ pipe. [[select(.active)]] بيعدّي العنصر لو الشرط true بس، و [[.name]] بياخد الاسم. وبعد ما غيّرنا [[ali]] لـ false (بملف مؤقت و [[mv]]، شوف التمرين الجاي) اسمه اختفى.

**الغلطة الشائعة:** [[select(.active == "true")]]: [[true]] في JSON قيمة boolean مش نص، فالمقارنة بالنص عمرها ما بتطابق والناتج فاضي.` },
            { lvl: 'تحدي', t: R`غيّر [[port]] في [[c.json]] لـ 4000 بأمان: [[jq '.port = 4000' c.json > tmp && mv tmp c.json]]، واتأكد بـ [[jq -e '.port == 4000' c.json; echo $?]]. وبعدين جرّب الطريقة الغلط على نسخة: [[jq . c2.json > c2.json]].`, done: R`الفحص بيطبع [[true]] و [[0]]، ولو سألت عن [[.port == 1]] بيطبع [[false]] و [[1]]، عشان كده [[jq -e]] ينفع في سكربت. والطريقة الغلط بتسيب [[c2.json]] فاضي (٠ بايت في [[ls -l]])، لأن [[>]] بيفضّي الملف قبل ما jq يقراه.`, sol: R`~~~bash
printf '{"name": "api", "port": 3000}\n' > c.json; cp c.json c2.json
jq '.port = 4000' c.json > tmp && mv tmp c.json
jq -e '.port == 4000' c.json; echo $?
jq -e '.port == 1' c.json; echo $?
jq . c2.json > c2.json      # الطريقة الغلط
~~~

~~~text الناتج
$ jq '.port = 4000' c.json > tmp && mv tmp c.json
$ cat c.json
{
  "name": "api",
  "port": 4000
}
$ jq -e '.port == 4000' c.json; echo $?
true
0
$ jq -e '.port == 1' c.json; echo $?
false
1
$ jq . c2.json > c2.json; ls -l c2.json | awk '{print $5, $9}'
0 c2.json
~~~

**ليه كده:** jq مفيهوش تعديل في المكان زي [[sed -i]]، فبنكتب في ملف مؤقت، و [[&&]] بيضمن إن [[mv]] مبيحصلش لو jq فشل (JSON بايظ مثلًا)، فالأصلي ميتمسحش. [[-e]] بيخلّي كود الخروج حسب النتيجة: [[true]] = 0 و [[false]] أو [[null]] = 1، فينفع في [[if]]. والطريقة الغلط: الشيل بيفتح [[c2.json]] للكتابة ويفضّيه **قبل** ما jq يبدأ، فـ jq قرا ملف فاضي ومطلّعش حاجة: ٠ بايت.

**الغلطة الشائعة:** نفس فخ [[sort f > f]] و [[grep x f > f]]: أي أمر بيقرا ويكتب لنفس الملف بـ [[>]] بيمسحه.` },
          ],
          mac: ["diff", "على macOS 15 وأحدث jq موجود أصلًا، على الأقدم [[brew install jq]]."],
          deep: {
            why: "كل الـ APIs بترجع JSON، ولما تعمل [[curl]] بيطلعلك سطر واحد طويل مش مقروء. محتاج تقراه منسّق، وتطلّع منه القيمة اللي محتاجها، خصوصًا جوه سكربت.",
            how: R`[[jq]] بيقرا JSON وياخد «مسار» للحاجة اللي عايزها.

[[.]] لوحدها معناها «الـ JSON كله»، وده بيطبعه منسّق وملوّن. [[.name]] قيمة الحقل name. [[.user.email]] حقل جوه حقل. و [[.[0] ]] أول عنصر في array. و [[.[] ]] «كل عنصر» في array، فـ [[.[].name]] معناها «اسم كل عنصر».

و [[|]] جوه [[jq]] (مش في الشيل) بيوصّل خطوات: [[.dependencies | keys]] معناها «خد dependencies، وهات أسامي المفاتيح بتاعته».

و [[-r]] (من raw) بيطبع النصوص من غير علامات تنصيص. من غيرها [[jq .name]] بيطبع الاسم بين علامتين، ومعاها الاسم لوحده. وده مهم لو هتحط الناتج في متغير.

والمسار بيتحط بين single quotes، لأن الأقواس المربعة ليها معنى في الشيل.

و [[jq]] بيعمل JSON كمان مش بس بيقراه: [[jq -n --arg name "$NAME" '{name: $name}']] بيبني object والقيمة بتتأمّن (علامات التنصيص والسطور الجديدة)، و [[jq -n --rawfile q migration.sql '{query: $q}']] بيحط ملف SQL كامل كنص جوه JSON تبعته بـ [[curl -d @body.json]]. أحسن بكتير من إنك تلزق النص بإيدك جوه string وتتفاجئ بعلامة تنصيص كسرت الطلب.`,
            when: "تقرا ردود API من الترمنال. في سكربت: تجيب توكن من رد login وتستخدمه في الطلب اللي بعده. تقرا [[package.json]] أو [[docker inspect]].",
            mistakes: "نسيان [[-r]] فالقيمة تيجي بعلامات تنصيص وتبوّظ اللي بعدها. والمسار من غير quotes."
          },
          teach: R`## [[jq]] بياخد JSON ومسار، ويطلّعلك اللي على المسار ده

اتشغّل على أوبونتو 24.04 جوه Docker، و jq نسخته [[jq-1.7]]، والطلبات راحت لـ GitHub API فعلًا.

---

## ١. [[sudo apt install -y jq]]

jq مش متسطب افتراضيًا. [[-y]] يعني وافق من غير ما تسألني.

## ٢. [[curl -s https://api.github.com/users/octocat | jq .]]

- [[curl -s]] بيجيب الرد، و [[-s]] (silent) من غير شريط التقدم.
- [[|]] بيدّي الرد لـ jq.
- [[.]] لوحدها معناها «الـ JSON كله زي ما هو»، فـ jq بيطبعه منسّق (وملوّن في الترمنال):

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04، كيوزر ali، والطلبات راحت لـ GitHub API فعلًا)
ali@lab:~$ jq --version
jq-1.7
ali@lab:~$ curl -s https://api.github.com/users/octocat | tee user.json | jq . | head -8
{
  "login": "octocat",
  "id": 583231,
  "node_id": "MDQ6VXNlcjU4MzIzMQ==",
  "avatar_url": "https://avatars.githubusercontent.com/u/583231?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/octocat",
  "html_url": "https://github.com/octocat",
~~~

الرد نفسه object: أقواس [[{ }]] وجواها أزواج [["مفتاح": قيمة]].

## ٣. [[jq -r '.name']]

[[.name]] قيمة المفتاح [[name]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ jq '.name' user.json
"The Octocat"
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ jq -r '.name' user.json
The Octocat
~~~

[[-r]] (raw) شال علامات التنصيص. ده مهم لو هتحط القيمة في متغير: [[NAME=$(... | jq -r .name)]].

## ٤. [[curl -s .../users/octocat/repos | jq -r '.[].name']]

الرد هنا array: أقواس مربعة وجواها objects، واحد لكل repo. نفك المسار:

| الحتة | معناها |
|---|---|
| [[.]] | الـ array كله |
| [[.[] ]] | كل عنصر فيه، واحد ورا التاني |
| [[.name]] | من كل عنصر، هات name |

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ curl -s https://api.github.com/users/octocat/repos | tee repos.json | jq -r '.[].name'
boysenberry-repo-1
git-consortium
hello-worId
Hello-World
linguist
octocat.github.io
Spoon-Knife
test-repo1
ali@lab:~$ jq 'length' repos.json; jq -r '.[0].name' repos.json
8
boysenberry-repo-1
~~~

و [[jq 'length']] على نفس الرد طبع [[8]]، و [[.[0].name]] (أول عنصر بس) طبع [[boysenberry-repo-1]].

## ٥. [[jq '.dependencies | keys' package.json]]

على [[package.json]] فيه:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ cat package.json
{"name":"shop","dependencies":{"express":"^4.19.2","pg":"^8.11.3","zod":"^3.23.8"}}
~~~

الـ [[|]] هنا **جوه** jq، مش pipe الشيل: «خد dependencies، وبعدين على الناتج نفّذ [[keys]]». و [[keys]] بترجع أسامي المفاتيح:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ jq '.dependencies | keys' package.json
[
  "express",
  "pg",
  "zod"
]
ali@lab:~$ jq -r '.dependencies | keys[]' package.json
express
pg
zod
~~~

ولو عايزهم سطر سطر من غير أقواس: [[jq -r '.dependencies | keys[]' package.json]] طبع [[express]] و [[pg]] و [[zod]].

## ٦. [[docker inspect api | jq '.[0].State.Status']]

[[docker inspect]] بيرجّع array فيه object واحد للكونتينر. فـ [[.[0] ]] أول عنصر، وجواه [[.State]]، وجواها [[.Status]]. جربته على كونتينر شغال:

~~~text اتشغّل فعلًا: تشغيلة تانية على جهاز فيه Docker (jq نفسه من image المعمل، والكونتينر الواقف اتعمل للتجربة واتمسح)
$ docker inspect bl-files | docker run --rm -i bash-lab-net jq '.[0].State.Status'
"running"
$ docker inspect bl-api-stopped | docker run --rm -i bash-lab-net jq -r '.[0].State.Status'
exited
$ docker rm bl-api-stopped
bl-api-stopped
~~~

وعلى كونتينر واقف بـ [[-r]]: [[exited]].

---

## لو الرد مش زي ما انت متوقع

يوزر مش موجود بيرجّع object فيه message مش array، فـ [[.[].name]] بيفشل:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ curl -s https://api.github.com/users/no-such-user-xyz-12345/repos | jq -r '.[].name'; echo "exit=$__{PIPESTATUS[1]}"
jq: error (at <stdin>:5): Cannot index string with string "name"
exit=5
ali@lab:~$ curl -s https://api.github.com/users/no-such-user-xyz-12345/repos | jq -c .
{"message":"Not Found","documentation_url":"https://docs.github.com/rest/repos/repos#list-repositories-for-a-user","status":"404"}
~~~

يعني: «انت قلتلي هات name من حاجة طلعت نص مش object»: [[.[] ]] على object بيطلّع قيمه (نصوص زي [["Not Found"]])، و [[.name]] على نص بيفشل. و jq خرج بـ [[5]]، وده رقم الـ pipe كله لأن jq آخر أمر فيه. فسكربت فيه [[set -e]] هيقف هنا، ومن غيره هيكمّل كأن مفيش حاجة:

~~~text اتشغّل فعلًا: تشغيلة تانية (container أوبونتو 24.04، نفس الرد في سكربت صغير)
ali@lab:~$ cat s.sh
set -e
echo '{"message":"Not Found"}' | jq -r '.[].name'
echo "after"
ali@lab:~$ bash s.sh; echo "exit=$?"
jq: error (at <stdin>:1): Cannot index string with string "name"
exit=5
ali@lab:~$ sed -i 1d s.sh; bash s.sh; echo "exit=$?"
jq: error (at <stdin>:1): Cannot index string with string "name"
after
exit=0
~~~

| المسار | معناه |
|---|---|
| [[.]] | الـ JSON كله زي ما هو، بس منسّق وملوّن |
| [[.name]] | قيمة المفتاح name من الـ object |
| [[.a.b]] | مفتاح جوه مفتاح |
| [[.[0] ]] | أول عنصر في array |
| [[.[] ]] | كل عنصر في الـ array لوحده، واحد ورا التاني |
| [[keys]] | لستة بأسامي المفاتيح بس، من غير قيمها |
| [[-r]] | من غير علامات تنصيص |

> على الماك: jq موجود من macOS 15، وعلى الأقدم [[brew install jq]]. نفس الأوامر.

## الخلاصة

اكتب المسار بين single quotes، وابدأه بنقطة، و [[.[] ]] لكل عنصر في array، و [[-r]] لما الناتج رايح لسكربت.`,
          lines: [
            R`بيسطّب jq من مستودعات أوبونتو، و [[-y]] بترد «أيوه» على سؤال التأكيد لوحدها عشان التسطيب ميقفش مستنيك.`,
            "هات بيانات يوزر من GitHub واعرضها منسّقة وملوّنة ([[.]]).",
            "اطبع قيمة name بس، من غير علامات تنصيص ([[-r]]).",
            "الرد array من الـ repos. اطبع اسم كل واحد ([[.[] ]] كل عنصر).",
            "من package.json هات أسامي كل الـ dependencies.",
            "حالة كونتينر api (شغال ولا واقف) من ناتج docker inspect."
          ],
          sol: R`[[curl -s "https://api.github.com/users/USERNAME/repos?per_page=100" | jq -r '.[].name']] بيطبع اسم كل repo في سطر، من غير علامات تنصيص (ده شغل [[-r]]).

أول غلطة: من غير [[per_page=100]] هتاخد أول 30 بس، لأن GitHub بيقسم النتايج صفحات؛ ولو عندك أكتر من 100 زوّد [[&page=2]]. التانية: اسم يوزر غلط بيرجّع [[{"message":"Not Found"}]]، و [[.[].name]] عليه بيطلّع [[jq: error ... Cannot index string with string "name"]]. والتالتة: من غير [[-r]] كل اسم هيطلع بين علامات تنصيص. والـ repos الـ private مش هتظهر من غير token.`,
          ref: [
            { t: R`jq Manual (1.7)`, url: "https://jqlang.org/manual/v1.7/" },
            { t: R`jq: Invoking jq (-r, -e, -S)`, url: "https://jqlang.org/manual/v1.7/#invoking-jq" },
          ],
          pre: [
            "bash/curl",
            "bash/|",
          ],
        },
        {
          cmd: "diff",
          title: "الفرق بين ملفين",
          desc: R`[[diff]] بيقارن ملفين سطر سطر ويطبع الفرق. مفيد تعرف إيه اللي اتغير بين ملف إعدادات على السيرفر ونسختك، أو إيه المتغيرات الناقصة في [[.env]] مقارنة بـ [[.env.example]].

[[-u]] (unified) بيعرض بنفس شكل git diff: السطر اللي بيبدأ بـ [[-]] موجود في الملف الأول بس، واللي بيبدأ بـ [[+]] في التاني بس، والسطور اللي من غير علامة سياق حوالين التغيير. وفوق سطر [[---]] فيه اسم الملف الأول و [[+++]] التاني، وسطور [[@@]] بتقول التغيير في أنهي سطور.

لو الملفين متطابقين مش بيطبع حاجة ويرجع 0، ولو فيه فرق يرجع 1، فينفع شرط في سكربت. و [[diff -r]] بيقارن فولدرين.`,
          example: "diff -u .env.example .env",
          try: "قارن .env بـ .env.example واعرف المتغيرات الناقصة.",
          practice: [
            { lvl: 'سريع', t: R`[[printf 'a\nb\n' > a.txt; printf 'a\nc\n' > b.txt]]، وبعدين [[diff a.txt b.txt; echo $?]] و [[diff a.txt a.txt; echo $?]].`, done: R`الأولى بتطبع [[2c2]] وتحته [[< b]] و [[---]] و [[> c]]، والكود 1. والتانية مفيش ناتج والكود 0. يعني [[diff]] ينفع شرط في سكربت.`, sol: R`~~~bash
printf 'a\nb\n' > a.txt; printf 'a\nc\n' > b.txt
diff a.txt b.txt; echo $?
diff a.txt a.txt; echo $?
~~~

~~~text الناتج
$ diff a.txt b.txt; echo $?
2c2
< b
---
> c
1
$ diff a.txt a.txt; echo $?
0
~~~

**ليه كده:** [[2c2]] معناها «السطر ٢ في الأول اتغيّر (change) للسطر ٢ في التاني». [[<]] من الملف الأول و [[>]] من التاني. الكود 1 لما فيه فرق و 0 لما متطابقين (و 2 لو حصل غلط زي ملف مش موجود)، فـ [[if diff -q a b >/dev/null; then]] شرط عادي.

**الغلطة الشائعة:** سكربت بـ [[set -e]] فيه [[diff]] عادي: أول فرق هيوقف السكربت كأنه غلط. استخدم [[diff ... || true]] لو الفرق متوقع.` },
            { lvl: 'تطبيق', t: R`قارن أسامي المتغيرات بس (من غير القيم والباسوردات) بين [[.env.example]] و [[.env]]: [[diff <(cut -d= -f1 .env.example | sort) <(cut -d= -f1 .env | sort)]].`, done: R`كل متغير ناقص من [[.env]] بيظهر في سطر بيبدأ بـ [[<]]، والزيادة بـ [[>]]، ومفيش ولا قيمة سرية ظهرت على الشاشة. ولو الأسامي متطابقة مفيش ناتج والكود 0.`, sol: R`~~~bash
diff <(cut -d= -f1 .env.example | sort) <(cut -d= -f1 .env | sort); echo "exit=$?"
~~~

~~~text الملفين (القيم في .env سرية ومش المفروض تظهر)
.env.example: PORT=3000  DB_URL=postgres://localhost/app  JWT_SECRET=change-me  SMTP_HOST=smtp.example.com
.env:         PORT=4000  JWT_SECRET=s3cr3t-real-value  DB_URL=postgres://db/app  DEBUG=1
~~~

~~~text الناتج
$ diff <(cut -d= -f1 .env.example | sort) <(cut -d= -f1 .env | sort); echo "exit=$?"
1a2
> DEBUG
4d4
< SMTP_HOST
exit=1
$ diff <(cut -d= -f1 .env.example | sort) <(cut -d= -f1 .env.example | sort); echo "exit=$?"
exit=0
~~~

**ليه كده:** [[<( )]] (process substitution) بيخلّي ناتج أمر يبان لـ diff كأنه ملف. [[cut -d= -f1]] الاسم قبل [[=]] بس، فولا قيمة دخلت الـ diff. و [[sort]] للاتنين عشان ترتيب السطور في الملفين ميعملش فروق وهمية ([[JWT_SECRET]] و [[DB_URL]] مكانهم مختلف). [[SMTP_HOST]] ناقص من [[.env]] (سطر [[<]])، و [[DEBUG]] زيادة ([[>]]).

**الغلطة الشائعة:** [[diff .env.example .env]] على طول: هيطبع كل القيم السرية على الشاشة (وفي لوج الـ CI لو اتشغّل هناك).` },
            { lvl: 'تحدي', t: R`عندك فولدرين config (نسخة السيرفر ونسختك). اعمل [[d1]] و [[d2]] فيهم ملف بنفس الاسم ومحتوى مختلف، وملف في [[d1]] بس، وقارنهم بـ [[diff -rq d1 d2]]، وبعدين [[diff -ru d1 d2]] عشان تشوف الفرق نفسه.`, done: R`[[-rq]] بتطبع سطرين: [[Files d1/a and d2/a differ]] و [[Only in d1: only]]، والكود 1. و [[-ru]] بتطبع الفرق بـ [[-]] و [[+]] لكل ملف.`, sol: R`~~~bash
mkdir d1 d2
printf 'port=80\nworkers=2\n' > d1/a; printf 'port=8080\nworkers=2\n' > d2/a
echo x > d1/only; echo same > d1/s; echo same > d2/s
diff -rq d1 d2; echo "exit=$?"
diff -ru d1 d2
~~~

~~~text الناتج
$ diff -rq d1 d2; echo "exit=$?"
Files d1/a and d2/a differ
Only in d1: only
exit=1
$ diff -ru d1 d2
diff -ru d1/a d2/a
--- d1/a	2026-12-23 14:22:10.978847728 +0000
+++ d2/a	2026-12-23 14:22:10.978847728 +0000
@@ -1,2 +1,2 @@
-port=80
+port=8080
 workers=2
Only in d1: only
~~~

**ليه كده:** [[-r]] بيدخل الفولدرات، و [[-q]] بيقول «مختلف» بس من غير التفاصيل، فدي أسرع نظرة على فولدرين كبار. الملف [[s]] متطابق فمظهرش. و [[-u]] الشكل الموحّد: [[-]] السطر في الأول و [[+]] في التاني، والسطور من غير علامة سياق، وده نفس شكل [[git diff]] والـ patch files.

**الغلطة الشائعة:** تقارن فولدر السيرفر بتاعك وفيه [[node_modules]] أو [[.git]]: الناتج هيبقى آلاف السطور. [[diff -rq -x node_modules -x .git d1 d2]] بيستثنيهم.` },
          ],
          deep: {
            why: "عايز تعرف إيه الفرق بين ملفين: ملف إعدادات السيرفر ونسختك، أو [[.env]] و [[.env.example]] عشان تعرف المتغيرات الناقصة.",
            how: R`[[diff]] بيقارن الملفين سطر سطر، ويدوّر على أقل عدد تغييرات يحوّل الأول للتاني، وبيعرضها.

[[-u]] (من unified) بيعرض بالشكل اللي انت شايفه في Git وفي GitHub: السطور اللي بتبدأ بـ [[-]] موجودة في الملف الأول بس، واللي بتبدأ بـ [[+]] في التاني بس، وسطور حوالين كل تغيير من غير علامة عشان تفهم مكانه. وفوق خالص سطر فيه [[@@]] بيقول التغيير ده في أنهي سطور.

و [[diff]] بيرجع «نجح» لو الملفين متطابقين، و«فشل» لو فيه فرق، فتقدر تستخدمه شرط في سكربت.

و [[diff -r]] بيقارن فولدرين كاملين.`,
            when: "قبل ما تستبدل ملف إعدادات على السيرفر، تقارنه بالجديد. تعرف المتغيرات الناقصة في .env. تعرف إيه اللي اتغير بين نسختين من ملف.",
            mistakes: "إنك تقرا [[-]] و [[+]] بالعكس. افتكر: [[-]] الملف الأول، و [[+]] التاني."
          },
          teach: R`## [[diff]] بيقارن ملفين سطر سطر، و [[-u]] بيعرض الفرق بشكل git

اتشغّل على أوبونتو 24.04 جوه Docker على الملفين دول:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04، كيوزر ali)
ali@lab:~$ cat .env.example
PORT=3000
DB_URL=
JWT_SECRET=
NODE_ENV=development
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ cat .env
PORT=3000
DB_URL=postgres://localhost/shop
NODE_ENV=development
~~~

---

## [[diff -u .env.example .env]]

[[-u]] من unified. الملف الأول هو «القديم»، والتاني «الجديد»:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ diff -u .env.example .env
--- .env.example	2026-12-24 05:16:00.767749333 +0000
+++ .env	2026-12-24 05:16:00.767749333 +0000
@@ -1,4 +1,3 @@
 PORT=3000
-DB_URL=
-JWT_SECRET=
+DB_URL=postgres://localhost/shop
 NODE_ENV=development
~~~

### نقرا سطر سطر

| السطر | معناه |
|---|---|
| [[--- .env.example]] | الملف الأول، وعلامته [[-]] |
| [[+++ .env]] | الملف التاني، وعلامته [[+]] |
| [[@@ -1,4 +1,3 @@]] | الحتة دي: في الأول من سطر ١ وطولها ٤ سطور، وفي التاني من سطر ١ وطولها ٣ |
| [[ PORT=3000]] | بمسافة في أوله: موجود في الاتنين (سياق) |
| [[-DB_URL=]] | في الأول بس |
| [[-JWT_SECRET=]] | في الأول بس |
| [[+DB_URL=postgres://...]] | في التاني بس |

فـ [[DB_URL]] موجود في الاتنين بقيمة مختلفة (سطر [[-]] وقصاده [[+]])، و [[JWT_SECRET]] عليه [[-]] ومفيش قصاده [[+]]: ده الناقص في .env.

### من غير [[-u]]

~~~text اتشغّل فعلًا (نفس التشغيلة، بعد ما غيّرنا PORT في .env لـ 4000)
ali@lab:~$ sed -i 's/^PORT=3000$/PORT=4000/' .env; diff .env.example .env
1,3c1,2
< PORT=3000
< DB_URL=
< JWT_SECRET=
---
> PORT=4000
> DB_URL=postgres://localhost/shop
~~~

الشكل القديم: [[1,3c1,2]] يعني «سطور ١-٣ في الأول اتغيّرت (c) لسطور ١-٢ في التاني»، و [[<]] الأول و [[>]] التاني. شغال، بس [[-u]] أسهل في القراية وهو اللي هتشوفه في Git.

---

## diff بيرجع رقم

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ diff -u .env.example .env > /dev/null; echo "exit=$?"
exit=1
ali@lab:~$ cp .env same.env; diff -u .env same.env; echo "exit=$?"
exit=0
ali@lab:~$ diff -u .env nosuch.env; echo "exit=$?"
diff: nosuch.env: No such file or directory
exit=2
~~~

[[$?]] رقم نتيجة آخر أمر: ٠ متطابقين ومش بيطبع حاجة، و ١ فيه فرق، و ٢ مشكلة (زي ملف مش موجود). فتقدر تستخدمه في [[if]] في سكربت.

---

## الأسامي بس (اللي في الحل)

~~~bash
comm -23 <(cut -d= -f1 .env.example | sort) <(cut -d= -f1 .env | sort)
~~~

- [[cut -d= -f1]] الاسم قبل [[=]]، و [[sort]] لأن [[comm]] محتاج ملفات مترتبة.
- [[<( ... )]] بيخلي ناتج أمر يبان كأنه ملف.
- [[comm]] بيطلع ٣ أعمدة: في الأول بس، في التاني بس، في الاتنين. و [[-23]] اخفي التاني والتالت.

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ comm -23 <(cut -d= -f1 .env.example | sort) <(cut -d= -f1 .env | sort)
JWT_SECRET
~~~

> على الماك [[diff -u]] شغال بنفس الشكل والأرقام نفسها (من الـ man page).

## flags تانية، و [[sha1sum]] و [[cksum]]

[[a.conf]] و [[b.conf]] الفرق بينهم البورت بس. [[c.conf]] فيه سطر فاضي، و [[d.conf]] فيه [[Mode]] بحرف كبير ومسافات في الآخر:

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ diff -y a.conf b.conf
name=app							name=app
port=80							      |	port=8080
mode=prod							mode=prod
ali@lab:~/x$ diff -c a.conf b.conf
*** a.conf	2026-12-24 08:52:04.747218225 +0000
--- b.conf	2026-12-24 08:52:04.747218225 +0000
***************
*** 1,3 ****
  name=app
! port=80
  mode=prod
--- 1,3 ----
  name=app
! port=8080
  mode=prod
ali@lab:~/x$ diff c.conf d.conf
2d1
<
4c3
< mode=prod
---
> Mode=prod
ali@lab:~/x$ diff -B c.conf d.conf
4c3
< mode=prod
---
> Mode=prod
ali@lab:~/x$ diff -B -i -w c.conf d.conf; echo "exit=$?"
exit=0
ali@lab:~/x$ mkdir d1 d2; echo x > d1/only.txt; diff -r d1 d2; diff -r -N d1 d2
Only in d1: only.txt
diff -r -N d1/only.txt d2/only.txt
1d0
< x
ali@lab:~/x$ diff --color=always a.conf b.conf | cat -v | head -3
^[[36m2c2^[[0m
^[[31m< port=80^[[0m
---
ali@lab:~/x$ sha1sum a.conf; cksum a.conf; sha256sum a.conf | cut -c1-16
94382992f60159f9df1a001ae2d08058d68d9741  a.conf
3426538885 27 a.conf
90e3ab56fc4d2c7b
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[diff -y a.conf b.conf]] | side by side: الملفين في عمودين، والخط الرأسي في النص = السطر ده اتغير، و [[<]] أو [[>]] = موجود في ناحية واحدة |
| [[diff -c a.conf b.conf]] | context: الشكل القديم بتاع الـ patches: [[!]] = سطر اتغير، وحواليه سطور من غير تغيير عشان تعرف المكان |
| [[diff -B c.conf d.conf]] | ignore blank lines: الـ [[2d1]] بتاع السطر الفاضي اختفى، وفضل تغيير [[Mode]] |
| [[diff -i]] | ignore case: [[mode]] زي [[Mode]] |
| [[diff -w]] | ignore all whitespace: المسافات في الآخر (أو في أي حتة) ماتتحسبش. [[-B -i -w]] مع بعض = مفيش فرق و exit 0 |
| [[diff -r -N d1 d2]] | [[-r]] لوحده بيقول [[Only in d1]]. [[-N]] يعتبر الملف الناقص فاضي فيطلع محتواه كفرق: ده اللي بيخلي الـ patch يعمل الملف الجديد |
| [[diff --color=always]] | ألوان حتى لو الناتج رايح لـ pipe أو ملف. [[cat -v]] بيّن أكواد الألوان: كل كود بيبدأ بـ ESC (اللي ظاهر [[^[]]) وبعده رقم اللون: [[31m]] أحمر للمشال و [[36m]] للعناوين. [[--color=auto]] ألوان على الشاشة بس |
| [[sha1sum a.conf]] | بصمة للملف: لو بصمتين اتطابقوا يبقى الملفين واحد من غير ما تقارنهم سطر سطر (مفيد لملفات كبيرة أو على جهازين). للأمان استخدم [[sha256sum]] |
| [[cksum a.conf]] | CRC + الحجم بالبايت ([[28]]). قديم وسريع، لكشف ملف اتقطع أو اتبوّظ في النقل مش للأمان |

## الخلاصة

[[-]] الملف الأول، و [[+]] التاني، والمسافة سياق. و exit code ١ معناه «فيه فرق» مش «فيه error».`,
          lines: [
            "قارن .env.example بـ .env بالشكل الموحّد ([[-u]]). السطور اللي بـ [[-]] في example بس، يعني ناقصة عندك."
          ],
          sol: R`[[diff -u .env.example .env]] بيطبع سطرين عناوين ([[---]] للملف الأول و [[+++]] للتاني)، وبعدين كل سطر عليه [[-]] موجود في الـ example بس، وكل سطر عليه [[+]] في .env بس. المتغير الناقص هو اللي عليه [[-]] ومفيش سطر [[+]] بنفس الاسم، زي [[-JWT_SECRET=]].

المشكلة إن القيم أكيد مختلفة ([[PORT=3000]] مقابل [[PORT=4000]])، فهتلاقي سطور كتير فيها [[-]] و [[+]] وتتلخبط. الأوضح إنك تقارن الأسامي بس زي الكود تحت، وده بيطبع [[JWT_SECRET]] لوحده. و exit code بتاع [[diff]] بيبقى 1 لما فيه فرق، ودي مش غلطة.`,
          solCode: R`comm -23 <(cut -d= -f1 .env.example | sort) <(cut -d= -f1 .env | sort)`,
          ref: [
            { t: R`GNU Diffutils manual`, url: "https://www.gnu.org/software/diffutils/manual/diffutils.html" },
            { t: R`POSIX: diff`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/diff.html" },
            { t: R`Bash Reference Manual: Process Substitution`, url: "https://www.gnu.org/software/bash/manual/html_node/Process-Substitution.html" },
          ],
          pre: [
            "bash/cut",
            "bash/&& و || و ;",
          ],
        },
        {
          cmd: "tr",
          title: "بدّل أو امسح حروف",
          desc: R`[[tr]] (من translate) بيبدّل حروف بحروف: بياخد لستتين، وكل حرف من الأولى بيتبدّل باللي قصاده في التانية. [[tr 'a-z' 'A-Z']] بيحوّل السمول لكابيتال، و [[tr ':' '\n']] بيحوّل كل [[:]] لسطر جديد.

[[-d]] (delete) بيمسح أي حرف من اللستة، زي [[tr -d '\r']] اللي بيشيل الحرف الخفي اللي ويندوز بيحطه آخر كل سطر وبيبوّظ السكربتات. و [[-s]] (squeeze) بيخلي الحرف المتكرر ورا بعضه حرف واحد، مفيد مع المسافات الكتير.

tr بيشتغل حرف بحرف مش كلمات (للكلمات استخدم [[sed]]). وبيقرا من الـ pipe أو [[<]] بس، مش بياخد اسم ملف: [[tr -d '\r' < win.txt > unix.txt]].`,
          example: R`echo "hello" | tr 'a-z' 'A-Z'
echo $PATH | tr ':' '\n'
tr -d '\r' < win.txt > unix.txt
echo "a    b   c" | tr -s ' '`,
          try: "اطبع [[$PATH]] كل فولدر في سطر، وبعدين حوّل اسمك لكابيتال.",
          practice: [
            { lvl: 'سريع', t: R`[[echo "Hello World" | tr 'a-z' 'A-Z']] وبعدين [[echo "Hello World" | tr -d ' ']].`, done: R`الأول [[HELLO WORLD]] والتاني [[HelloWorld]].`, sol: R`~~~bash
echo 'Hello World' | tr 'a-z' 'A-Z'
echo 'Hello World' | tr -d ' '
~~~

~~~text الناتج
$ echo 'Hello World' | tr 'a-z' 'A-Z'
HELLO WORLD
$ echo 'Hello World' | tr -d ' '
HelloWorld
~~~

**ليه كده:** [[tr]] بيبدّل حرف بحرف: كل حرف في المجموعة الأولى بيبقى الحرف اللي في نفس مكانه في التانية، فـ [[a]] بقت [[A]] و [[z]] بقت [[Z]]. [[-d]] بيمسح كل الحروف اللي في المجموعة، هنا المسافة.

**الغلطة الشائعة:** [[tr 'abc' 'xyz']] على أساس إنه بيبدّل الكلمة [[abc]]: هو بيبدّل كل [[a]] لـ [[x]] وكل [[b]] لـ [[y]] في أي حتة. لتبديل كلمة استخدم [[sed]].` },
            { lvl: 'تطبيق', t: R`ملف جالك من ويندوز: [[printf 'a\r\nb\r\n' > win.txt]]. شوفه بـ [[cat -A win.txt]]، وصلّحه بـ [[tr -d '\r' < win.txt > unix.txt]]، وشوفه تاني، وقارن الحجم بـ [[wc -c win.txt unix.txt]].`, done: R`قبل التصليح كل سطر آخره [[^M$]]، وبعده آخره [[$]] بس. والحجم نزل من 6 لـ 4 بايت: بايت لكل سطر.`, sol: R`~~~bash
printf 'a\r\nb\r\n' > win.txt
cat -A win.txt
tr -d '\r' < win.txt > unix.txt
cat -A unix.txt
wc -c win.txt unix.txt
~~~

~~~text الناتج
$ cat -A win.txt
a^M$
b^M$
$ tr -d '\r' < win.txt > unix.txt
$ cat -A unix.txt
a$
b$
$ wc -c win.txt unix.txt
 6 win.txt
 4 unix.txt
10 total
~~~

**ليه كده:** ويندوز بيختم كل سطر بحرفين: [[\r]] (اللي [[cat -A]] بيوريه [[^M]]) وبعده [[\n]] ([[$]]). [[tr -d '\r']] بيمسح الـ [[\r]] بس. و [[tr]] بيقرا من stdin بس، فلازم [[<]]. الحجم نزل بايتين: بايت لكل سطر.

**الغلطة الشائعة:** [[tr -d '\r' < win.txt > win.txt]]: الشيل بيفضّي الملف قبل ما tr يقرا، فهتخسره. اكتب في ملف تاني وبعدين [[mv]].` },
            { lvl: 'تحدي', t: R`اعمل أكتر ٥ كلمات تكرارًا في أي ملف نص (README مثلًا): [[tr -cs 'A-Za-z' '\n' < README.md | tr 'A-Z' 'a-z' | sort | uniq -c | sort -rn | head -5]].`, done: R`٥ سطور كل واحد عدد وكلمة بالسمول. والعدد اللي قدام [[the]] (لو طلعت) بيساوي [[grep -oiw the README.md | wc -l]]: [[-cs]] حوّل كل حاجة مش حرف لسطر جديد واحد، فكل كلمة بقت في سطر.`, sol: R`~~~text README.md (ملف تجربة قصير)
# Shop API

The API serves the shop. The shop has products, carts and orders.
Run the server with $__btnpm start$__bt, then open the docs at /docs.
The tests run with $__btnpm test$__bt. The CI runs the tests on every push.
## Deploy
Push to main and the pipeline builds the image and deploys the API.
~~~

~~~bash
tr -cs 'A-Za-z' '\n' < README.md | tr 'A-Z' 'a-z' | sort | uniq -c | sort -rn | head -5
grep -oiw the README.md | wc -l
~~~

~~~text الناتج
$ tr -cs 'A-Za-z' '\n' < README.md | tr 'A-Z' 'a-z' | sort | uniq -c | sort -rn | head -5
     11 the
      3 shop
      3 api
      3 and
      2 with
$ grep -oiw the README.md | wc -l
11
~~~

**ليه كده:** [[-c]] بيعكس المجموعة: «أي حاجة **مش** حرف إنجليزي»، و [[-s]] بيضغط التكرار، فكل مسافة أو نقطة أو [[#]] أو backtick (حتى لو كذا واحد ورا بعض) بقت سطر جديد واحد، وكل كلمة بقت في سطر. [[tr 'A-Z' 'a-z']] عشان [[The]] و [[the]] يتعدّوا مع بعض، وبعدين سلسلة العد. والتأكيد: [[grep -oiw]] (كل ظهور، من غير فرق كابيتال، كلمة كاملة) طلّع 11 برضه.

**الغلطة الشائعة:** من غير [[-s]] هيبقى فيه سطور فاضية كتير، و [[uniq -c]] هيعدّها وتطلع «أكتر كلمة» سطر فاضي.` },
          ],
          deep: {
            why: "تحويلات سريعة على الحروف: كابيتال لسمول، فاصل لسطر جديد، أو تشيل حروف ويندوز الخفية اللي بتبوّظ السكربتات.",
            how: R`[[tr]] بياخد لستتين حروف ويبدّل كل حرف من الأولى باللي قصاده في نفس المكان في التانية، حرف بحرف مش كلمة بكلمة. فـ [[tr 'abc' 'xyz']] معناها a تبقى x و b تبقى y و c تبقى z أينما كانوا. ولو اللستة التانية أقصر، GNU tr بيكرر آخر حرف فيها: [[tr 'a-c' 'xy']] على [[abc]] بتطلع [[xyy]]. [[-d]] بيمسح أي حرف من اللستة، و [[-s]] (squeeze) بيخلي الحرف المتكرر ورا بعضه حرف واحد. وبيقرا من المدخل بس ومبياخدش اسم ملف (لو كتبته هيقولك [[extra operand]])، فبتدّيله الملف بـ [[<]] أو من [[|]].`,
            when: R`ملف اتكتب على ويندوز والسكربت بيطلع «cannot execute: required file not found» (أو «bad interpreter» على الماك) أو [[\r]]: [[tr -d '\r']]. وتقسيم قيمة فيها فواصل لسطور.`,
            mistakes: "تفتكره بيبدّل كلمات: [[tr 'cat' 'dog']] بيبدّل c→d و a→o و t→g في كل مكان. للكلمات استخدم [[sed]]. و [[tr file]] مش هتشتغل، لازم [[< file]]."
          },
          teach: R`## [[tr]] بيبدّل حروف بحروف، حرف قصاد حرف

اتشغّل كله على أوبونتو 24.04 جوه Docker.

---

## ١. [[echo "hello" | tr 'a-z' 'A-Z']]

tr بياخد لستتين حروف. [[a-z]] معناها كل الحروف من a لـ z (٢٦ حرف)، و [[A-Z]] نفس الكلام كابيتال. فكل حرف في الأولى بيتبدّل باللي في نفس مكانه في التانية: a→A، و b→B، وهكذا.

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04، كيوزر ali)
ali@lab:~$ echo 'hello' | tr 'a-z' 'A-Z'
HELLO
~~~

وtr بيقرا من الـ pipe بس ([[echo "hello" |]])، مش بياخد اسم ملف.

## ٢. [[echo $PATH | tr ':' '\n']]

[[$PATH]] فيه الفولدرات اللي الشيل بيدوّر فيها على البرامج، مفصولة بـ [[:]]. و [[\n]] حرف السطر الجديد. فكل [[:]] بيبقى سطر جديد:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ echo $PATH | tr ':' '\n'
/usr/local/sbin
/usr/local/bin
/usr/sbin
/usr/bin
/sbin
/bin
/usr/games
/usr/local/games
/snap/bin
~~~

## ٣. [[tr -d '\r' < win.txt > unix.txt]]

ويندوز بيختم كل سطر بحرفين: [[\r]] (carriage return) و [[\n]]. ولينكس بـ [[\n]] بس. نشوف البايتات بـ [[od -c]] (بيطبع كل حرف لوحده):

~~~text اتشغّل فعلًا (نفس التشغيلة، و win.txt متعمل بـ printf فيه \r\n)
ali@lab:~$ od -c win.txt
0000000   o   n   e  \r  \n   t   w   o  \r  \n
0000012
~~~

- [[-d]] (delete) امسح أي حرف من اللستة بدل ما تبدّله.
- [[< win.txt]] خلي الملف هو المدخل.
- [[> unix.txt]] احفظ الناتج في ملف جديد.

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ tr -d '\r' < win.txt > unix.txt; od -c unix.txt
0000000   o   n   e  \n   t   w   o  \n
0000010
~~~

الـ [[\r]] اختفت. ولو كتبت [[tr -d '\r' win.txt]] من غير [[<]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ tr -d '\r' win.txt; echo "exit=$?"
tr: extra operand ‘win.txt’
Only one string may be given when deleting without squeezing repeats.
Try 'tr --help' for more information.
exit=1
~~~

## ٤. [[echo "a    b   c" | tr -s ' ']]

[[-s]] (squeeze) أي حرف من اللستة متكرر ورا بعضه يبقى مرة واحدة:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ echo 'a    b   c' | tr -s ' '
a b c
~~~

---

## tr مش بيبدّل كلمات

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ echo 'cat' | tr 'cat' 'dog'
dog
ali@lab:~$ echo 'act' | tr 'cat' 'dog'; echo 'tact' | tr 'cat' 'dog'
odg
godg
~~~

طلعت صح بالصدفة: c→d و a→o و t→g. بس على [["act"]] طلعت [[odg]]، وعلى [["tact"]] طلعت [[godg]]. للكلمات استخدم [[sed]].

| الشكل | بيعمل إيه |
|---|---|
| [[tr 'a-z' 'A-Z']] | سمول لكابيتال |
| [[tr '[:lower:]' '[:upper:]']] | نفسه بأسامي الفئات (أدق): طبع [[ALI]] |
| [[tr ':' '\n']] | حرف لسطر جديد |
| [[tr -d '\r']] | امسح حرف |
| [[tr -s ' ']] | المكرر يبقى واحد |

> على الماك [[tr]] نسخة BSD وبنفس الـ flags دي (من الـ man page).

## flags تانية، و [[base64]] و [[iconv]]

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ echo "id: 42-A!" | tr -c "0-9\n" "_"
____42___
ali@lab:~/x$ echo "id: 42-A!" | tr -cd "0-9\n"
42
ali@lab:~/x$ echo -n "ali:secret" | base64; echo YWxpOnNlY3JldA== | base64 -d; echo
YWxpOnNlY3JldA==
ali:secret
ali@lab:~/x$ printf "caf\xe9\n" > latin1.txt; iconv -f ISO-8859-1 -t UTF-8 latin1.txt; file latin1.txt
café
latin1.txt: ISO-8859 text
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[tr -c "0-9\n" "_"]] | complement: الحاجات اللي **مش** في المجموعة هي اللي تتبدل. كل حاجة غير الأرقام والسطر الجديد بقت [[_]] (لازم [[\n]] في المجموعة وإلا السطر الجديد نفسه يتبدل) |
| [[tr -cd "0-9\n"]] | مع [[-d]]: امسح كل حاجة غير الأرقام. أسرع طريقة تطلّع رقم من نص |
| [[base64]] | يحوّل أي بايتات لحروف عادية تتبعت في JSON أو header أو إيميل، و [[base64 -d]] يرجّعها. ده **ترميز مش تشفير**: أي حد يفكه، فماتعتبرهوش حماية لباسورد |
| [[iconv -f ISO-8859-1 -t UTF-8]] | يحوّل ملف من encoding قديم لـ UTF-8. [[file]] قال [[ISO-8859 text]]، والـ [[é]] ظهرت صح بعد التحويل. نفس الفكرة مع ملفات عربي قديمة: [[iconv -f CP1256 -t UTF-8]] |

## الخلاصة

tr حرف بحرف، ومدخله من [[|]] أو [[<]] بس. أشهر استخدام ليه في الشغل: [[tr -d '\r']] لملف اتكتب على ويندوز.`,
          lines: [
            "حوّل كل الحروف السمول لكابيتال: HELLO.",
            "بدّل كل [[:]] بسطر جديد، فكل فولدر في الـ PATH يطلع في سطر.",
            R`امسح حرف [[\r]] اللي ويندوز بيحطه آخر كل سطر، واحفظ النتيجة في ملف جديد.`,
            "المسافات المتكررة تبقى مسافة واحدة: a b c."
          ],
          sol: R`[[echo "$PATH" | tr ':' '\n']] بيطبع كل فولدر في سطر، زي [[/usr/local/bin]] و [[/usr/bin]] و [[/bin]]، بنفس الترتيب اللي الشيل بيدوّر بيه على البرامج. و [[echo "ali" | tr 'a-z' 'A-Z']] بيطبع [[ALI]].

[[tr]] بيشتغل على الحروف واحد واحد، مش كلمات: [[tr 'ali' 'ALI']] هيبدّل كل a و l و i في أي مكان. والحروف العربي ملهاش كابيتال، فـ [[علي ali]] هتبقى [[علي ALI]]. والأدق من [[a-z]] إنك تكتب [[tr '[:lower:]' '[:upper:]']].`,
          ref: [
            { t: R`GNU Coreutils: tr invocation`, url: "https://www.gnu.org/software/coreutils/manual/html_node/tr-invocation.html" },
            { t: R`POSIX: tr`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/tr.html" },
          ],
          pre: [
            "bash/|",
            "bash/> و >>",
          ],
        },
        {
          cmd: "sed -i في Git Bash وملفات CRLF",
          title: "sed -i على ملف ويندوز في Git Bash: شال كل الـ \\r من الملف من غير ما يقول، والتعديل نفسه ما حصلش",
          learn: R`تعرف إن [[sed]] في Git Bash (GNU sed 4.10 على ويندوز) بيقرا الملفات في «text mode»: بيشيل [[\r]] من آخر كل سطر وهو بيقرا (قبل ما يطابق)، وبيكتب السطر من غيرها. فـ [[sed -i]] على ملف CRLF بيحوّله LF كله، ونمط فيه [[\r$]] مبيلاقيش حاجة. وتعرف تعدّ الـ [[\r]] قبل وبعد ([[tr -cd '\r' | wc -c]])، وتستخدم [[sed -b]] عشان يحافظ عليهم، وتشوف الفرق في [[git diff]].`,
          out: R`بعد [[sed -b -i]] الملف لسه فيه نفس عدد الـ [[\r]]، و [[git diff --stat]] بيقول [[1 insertion(+), 1 deletion(-)]] (السطر اللي عدّلته بس) بدل الملف كله.`,
          desc: R`ملف Dart (أو أي ملف) اتعمل على ويندوز بنهايات سطور CRLF. عدّلت سطر واحد بـ [[sed -i]] في Git Bash، وحطيت [[\r$]] في النمط عشان «أحافظ على نهاية السطر». النتيجة: التعديل **ما حصلش**، وكل الـ [[\r]] اللي في الملف **اختفت**، و [[git diff]] بيقول إن كل سطر في الملف اتغيّر.
السبب: sed في Git Bash بيفتح الملفات text mode، فبيشيل [[\r]] قبل ما يشوف السطر (النمط [[\r$]] مبيلاقيش [[\r]] يطابقه)، وبيكتب السطر من غيرها. على أوبونتو نفس الأمر بالظبط بيحافظ على الـ [[\r]] وبيعمل التعديل.
الحل: [[sed -b]] (binary): sed يشوف ويكتب البايتات زي ما هي. والعادة: قبل وبعد أي تعديل آلي على ملف ويندوز، اعدّ الـ [[\r]] واتأكد إن السطر اتغيّر فعلًا.`,
          example: R`tr -cd '\r' < m.dart | wc -c
sed -i '2s#"v1");#"v2");#' m.dart
tr -cd '\r' < m.dart | wc -c
sed -b -i '2s#"v1");#"v2");#' m.dart
git diff --stat
head -c3 m.dart | od -An -tx1`,
          lines: [
            R`عدّ الـ [[\r]] في الملف: [[tr -cd '\r']] = امسح كل حاجة **ما عدا** [[\r]] ([[-d]] امسح، و [[-c]] العكس)، و [[wc -c]] يعدّ اللي فضل. ملف CRLF فيه [[\r]] واحد لكل سطر.`,
            R`[[sed -i]] = عدّل الملف مكانه. [[2s#قديم#جديد#]] = في السطر ٢ بس، استبدل. [[#]] بدل [[/]] كفاصل عشان النص فيه [[/]] أو علامات تنصيص كتير.`,
            R`اعدّ تاني بعد التعديل. في Git Bash الرقم بقى [[0]]: الملف كله اتحوّل LF.`,
            R`[[-b]] (أو [[--binary]]) = متحوّلش نهايات السطور: sed يقرا ويكتب [[\r\n]] زي ما هي. الخيار ده موجود في GNU sed على ويندوز، وعلى لينكس مبيعملش حاجة.`,
            R`[[--stat]] = عدد السطور اللي اتغيّرت في كل ملف. لو عدّلت سطر واحد ولقيت الملف كله متغيّر، يبقى نهايات السطور اتلمست.`,
            R`أول ٣ بايت بالـ hex: لو [[ef bb bf]] يبقى في BOM (علامة UTF-8 اللي بعض برامج ويندوز بتحطها). مفيدة لما تعدّل أول سطر في ملف، لأن الـ BOM بيبقى جزء منه.`,
          ],
          try: R`في Git Bash اعمل [[printf 'void main() {\r\n  print("v1");\r\n}\r\n' > m.dart]] واعدّ الـ [[\r]]. جرّب: [[sed -i]] بنمط فيه [[\r$]]، و [[sed -i]] من غير، و [[sed -b -i]]، و [[sed ... > tmp]]، وبعد كل واحدة اعدّ الـ [[\r]] وشوف السطر ٢. وبعدين نفس السكربت في [[docker run --rm ubuntu:24.04]] وقارن.`,
          teach: R`## العَرَض

ملف فيه ٣ سطور بنهايات ويندوز (CRLF = [[\r\n]]):

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس في Git Bash على ويندوز (GNU sed 4.10)
$ sed --version | head -1
sed (GNU sed) 4.10
$ printf 'void main() {\r\n  print("v1");\r\n}\r\n' > m.dart
$ echo "before: $(tr -cd '\r' < m.dart | wc -c) CR, $(wc -l < m.dart) lines"
before: 3 CR, 3 lines
~~~

عايز تغيّر [[v1]] لـ [[v2]] في السطر ٢، ومحافظ على نهاية السطر، فكتبت [[\r]] في النمط وفي البديل:

~~~text اتشغّل فعلًا (نفس التشغيلة في Git Bash)
$ sed -i '2s#"v1");\r$#"v2");\r#' m.dart
$ echo "$(tr -cd '\r' < m.dart | wc -c) CR; line2: $(sed -n 2p m.dart | tr -d '\r')"
0 CR; line2:   print("v1");
~~~

حاجتين غلط مع بعض: السطر لسه [[v1]] (التعديل ما حصلش)، والـ [[\r]] كلها راحت من الملف (مش من السطر ٢ بس). ومفيش أي رسالة.

---

## التضييق: نفس الأمر على لينكس

نفس السكربت بالظبط (التجارب الأربعة تحت) في Git Bash وفي [[ubuntu:24.04]]:

| التجربة | Git Bash (GNU sed 4.10) | أوبونتو |
|---|---|---|
| [[sed -i]] والنمط فيه [[\r$]] | [[0 CR]]، والسطر [[v1]] | [[3 CR]]، والسطر [[v2]] |
| [[sed -i]] من غير [[\r]] في النمط | [[0 CR]]، والسطر [[v2]] | [[3 CR]]، والسطر [[v2]] |
| [[sed -b -i]] | [[3 CR]]، والسطر [[v2]] | [[3 CR]]، والسطر [[v2]] |
| [[sed ... m.dart > tmp]] (من غير [[-i]]) | [[0 CR]] | [[3 CR]] |

~~~text اتشغّل فعلًا (نفس التشغيلة في Git Bash؛ كل سطر على نسخة جديدة من m.dart، و st بتطبع نفس سطر العد اللي فوق)
$ sed -i '2s#"v1");#"v2");#' m.dart; st
0 CR; line2:   print("v2");
$ sed -b -i '2s#"v1");#"v2");#' m.dart; st
3 CR; line2:   print("v2");
$ sed '2s#"v1");#"v2");#' m.dart > tmp; st tmp
0 CR; line2:   print("v2");
~~~

~~~text اتشغّل فعلًا: تشغيلة تانية، نفس السكربت في container أوبونتو 24.04 (GNU sed 4.9)
$ sed --version | head -1
sed (GNU sed) 4.9
$ printf 'void main() {\r\n  print("v1");\r\n}\r\n' > m.dart
$ echo "before: $(tr -cd '\r' < m.dart | wc -c) CR, $(wc -l < m.dart) lines"
before: 3 CR, 3 lines
$ sed -i '2s#"v1");\r$#"v2");\r#' m.dart
$ echo "$(tr -cd '\r' < m.dart | wc -c) CR; line2: $(sed -n 2p m.dart | tr -d '\r')"
3 CR; line2:   print("v2");
$ sed -i '2s#"v1");#"v2");#' m.dart; st
3 CR; line2:   print("v2");
$ sed -b -i '2s#"v1");#"v2");#' m.dart; st
3 CR; line2:   print("v2");
$ sed '2s#"v1");#"v2");#' m.dart > tmp; st tmp
3 CR; line2:   print("v2");
~~~

يعني المشكلة مش في الأمر، في **sed بتاع Git Bash**. وكمان مش في [[-i]] بس: حتى الكتابة لـ stdout بتشيل الـ [[\r]].

---

## السبب

GNU sed المبني لويندوز (اللي جاي مع Git for Windows) بيشيل الـ [[\r]] وهو بيقرا الملف (زي «text mode» في برامج ويندوز):

- وهو بيقرا: بيحوّل [[\r\n]] لـ [[\n]]، فالسطر اللي sed بيشوفه مفيهوش [[\r]] أصلًا. عشان كده [[\r$]] في النمط مبيطابقش حاجة، والسطر بيتكتب زي ما هو ([[v1]]).
- وهو بيكتب: بيكتب السطر زي ما هو في الذاكرة (من غير [[\r]]) وبعده [[\n]]. فكل سطر بيعدّي عليه بيخسر الـ [[\r]] بتاعه، سواء اتعدّل ولا لأ.
- الكتابة نفسها مش بتشيل حاجة: لو **إنت** حطيت [[\r]] في البديل بيوصل. جرّبت على ملف LF: [[sed 's/$/\r/' f]] و [[sed -i 's/$/\r/' f]] الاتنين طلّعوا [[a \r \n b \r \n]] في [[od -c]]. يعني الضياع في القراية بس:

~~~text اتشغّل فعلًا (نفس التشغيلة في Git Bash)
$ printf 'a\nb\n' > f; sed 's/$/\r/' f | od -c | head -1
0000000   a  \r  \n   b  \r  \n
$ sed -i 's/$/\r/' f; od -c f | head -1
0000000   a  \r  \n   b  \r  \n
$ printf 'cd /tmp\r\npwd\r\n' > s.sh; bash s.sh; echo "exit=$?"
/tmp
exit=0
~~~

على لينكس مفيش «text mode»: sed بيشوف [[\r]] كحرف عادي آخر السطر، فالنمط بيطابق والملف بيفضل CRLF.

> نفس الملف لو شغّلته كسكربت بـ [[bash]] في Git Bash بيشتغل عادي ([[printf 'cd /tmp\r\npwd\r\n' > s.sh; bash s.sh]] طبع [[/tmp]])، وعلى لينكس بيقع بـ [[$'pwd\r': command not found]]. يعني Git Bash بيتعامل مع [[\r]] بطرق مختلفة حسب البرنامج: bash بيستحمله، و sed بيشيله. متفترضش.

~~~text اتشغّل فعلًا (التشغيلة التانية في أوبونتو)
$ printf 'a\nb\n' > f; sed 's/$/\r/' f | od -c | head -1
0000000   a  \r  \n   b  \r  \n
$ sed -i 's/$/\r/' f; od -c f | head -1
0000000   a  \r  \n   b  \r  \n
$ printf 'cd /tmp\r\npwd\r\n' > s.sh; bash s.sh; echo "exit=$?"
s.sh: line 1: cd: $'/tmp\r': No such file or directory
s.sh: line 2: $'pwd\r': command not found
exit=127
~~~

---

## الأثر في git

ريبو فيه الملف ده متسجّل CRLF ([[core.autocrlf false]])، وعدّلت سطر واحد بـ [[sed -i]]:

~~~text اتشغّل فعلًا (نفس التشغيلة في Git Bash: ريبو تجربة فيه m.dart متسجّل CRLF و core.autocrlf false)
$ sed -i '2s#"v1");#"v2");#' m.dart; git diff --stat
 m.dart | 6 +++---
 1 file changed, 3 insertions(+), 3 deletions(-)
$ git diff | cat -A | sed -n "5,11p"
@@ -1,3 +1,3 @@$
-void main() {^M$
-  print("v1");^M$
-}^M$
+void main() {$
+  print("v2");$
+}$
~~~

- [[cat -A]] بيبيّن الحروف المخفية: [[^M]] = [[\r]]، و [[$]] = آخر السطر.
- كل سطر اتشال واتحط من غير [[^M]]. في ملف ٦٥٠ سطر ده commit بيغيّر ٦٥٠ سطر عشان سطر واحد، والـ review مستحيل، و [[git blame]] بيبوظ.

---

## الحل: [[sed -b]]

~~~text اتشغّل فعلًا (نفس التشغيلة في Git Bash)
$ git checkout -- m.dart
$ sed -b -i '2s#"v1");#"v2");#' m.dart
$ git diff --stat
 m.dart | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
$ git -c core.whitespace=cr-at-eol diff | cat -A | sed -n "5,9p"
@@ -1,3 +1,3 @@$
 void main() {^M$
-  print("v1");^M$
+  print("v2");^M$
 }^M$
~~~

السطر اللي اتعدّل بس، والـ [[^M]] في مكانها. ([[core.whitespace=cr-at-eol]] بيخلي git ميعلّمش الـ [[\r]] كمسافة زيادة في العرض. مش شرط، بس بيوضّح.)

مع [[-b]] مش محتاج تكتب [[\r]] في النمط خالص: [[\r]] بيفضل جزء من آخر السطر بعد [[;]]، والنمط بتاعك بيغيّر اللي قبله بس.

### حلول اترفضت، وليه

| الحل | ليه لأ |
|---|---|
| [[\r]] في النمط من غير [[-b]] | ده اللي فشل: الـ [[\r]] بيتشال قبل المطابقة |
| تعدّل وبعدين [[unix2dos]] على الملف | موجود في Git Bash ([[/usr/bin/unix2dos]]) وبيرجّع CRLF، بس لو الملف كان مخلوط (حتت LF عن قصد) هيحوّلها كلها، وده خطوة زيادة لازم تفتكرها كل مرة |
| [[sed 's/$/\r/']] بعد التعديل | بيشتغل في Git Bash (بيضيف [[\r]] لكل سطر)، بس على لينكس هيدّي [[\r\r\n]] لو الملف كان CRLF، يعني نفس السكربت بيبوظ على نظام تاني |
| تحوّل الريبو كله LF | ممكن يكون الصح على المدى الطويل ([[.gitattributes]])، بس ده قرار للفريق، مش جزء من تعديل سطر |

---

## اتأكد

~~~text اتشغّل فعلًا (نفس التشغيلة في Git Bash)
$ tr -cd '\r' < m.dart | wc -c
3
$ sed -n 2p m.dart | tr -d '\r'
  print("v2");
$ git diff --stat
 m.dart | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

عدد الـ [[\r]] زي ما كان قبل التعديل، والسطر فيه القيمة الجديدة، و [[--stat]] فيه السطور اللي قصدتها بس.

---

## المنع

١. قبل أي تعديل آلي على ملف من ويندوز: [[file m.dart]] أو [[tr -cd '\r' < m.dart | wc -c]]، واكتب الرقم.
٢. في Git Bash: [[sed -b -i]] على أي ملف ممكن يكون CRLF.
٣. بعد التعديل: اعدّ تاني، و [[sed -n Np]] على السطر نفسه، و [[git diff --stat]].
٤. سكربت هيتشغّل على ويندوز ولينكس: [[sed -b]] آمن على الاتنين (على لينكس مالوش تأثير).
٥. على مستوى الريبو: [[.gitattributes]] يحدد نهايات السطور (درس «.gitattributes»).`,
          deep: {
            why: R`تعديل سطر واحد في ملف بقى تعديل للملف كله، ومن غير أي رسالة، وكمان التعديل المطلوب ما حصلش. ده بيبان بس في [[git diff]] أو لما حد يعمل review. وأغلب الشروحات بتقول «sed زي ما هو على كل الأنظمة»، والحقيقة إن نسخة ويندوز ليها سلوك مختلف في نقطة دي بالذات.`,
            how: R`برامج C على ويندوز ممكن تفتح الملفات بـ [[fopen]] في وضع text، والـ runtime بيحوّل [[\r\n]] لـ [[\n]] في القراية. GNU sed بتاع Git for Windows بيشيل الـ [[\r]] وهو بيقرا، والكتابة في المعمل ما غيّرتش حاجة (الـ [[\r]] اللي بتحطها في البديل بتوصل). و [[-b]]/[[--binary]] بيخليه يقرا من غير تحويل. على لينكس مفيش فرق بين الوضعين، فـ [[-b]] مالوش أثر. و [[tr -cd]] و [[od]] بيقروا بايتات خام، فبيعدّوا اللي في الملف فعلًا.`,
            when: R`أي تعديل بـ sed في Git Bash على ملف اتعمل على ويندوز (كود Dart أو C# أو ملفات [[.bat]] أو أي ريبو فيه [[core.autocrlf false]])، أو سكربت تعديل بيتشغّل على أكتر من نظام، أو لما [[git diff]] يطلع الملف كله متغيّر بعد تعديل صغير.`,
            mistakes: R`تكتب [[\r]] في النمط وتفتكر إنك كده محافظ على نهاية السطر. وتتأكد من التعديل بـ [[grep]] على القيمة الجديدة وبس، من غير ما تعدّ الـ [[\r]]. وتفترض إن Git Bash زي لينكس في كل البرامج. وتصلّح بـ [[unix2dos]] على ملف كان مخلوط. وتعمل commit من غير [[git diff --stat]] فيدخل الملف كله متغيّر.`,
          },
          sol: R`اتجرّب في Git Bash على ويندوز (GNU sed 4.10) وفي [[docker run --rm ubuntu:24.04]] بنفس السكربت: Git Bash: [[sed -i]] بـ [[\r$]] = [[0 CR]] والسطر [[v1]]، ومن غير = [[0 CR]] و [[v2]]، و [[sed -b -i]] = [[3 CR]] و [[v2]]، و [[sed > tmp]] = [[0 CR]]. أوبونتو: الأربعة [[3 CR]] و [[v2]]. في ريبو بـ [[core.autocrlf false]]: [[sed -i]] = [[3 insertions(+), 3 deletions(-)]] و [[cat -A]] بيبيّن [[^M]] اتشالت، و [[sed -b -i]] = [[1 insertion(+), 1 deletion(-)]]. و [[bash s.sh]] بملف CRLF في Git Bash طبع [[/tmp]]. الملف والأسماء مخترعة.`,
          ref: [
            { t: "GNU sed manual: Command-Line Options (-b, --binary)", url: "https://www.gnu.org/software/sed/manual/sed.html#Command_002dLine-Options" },
            { t: "GNU coreutils: tr invocation", url: "https://www.gnu.org/software/coreutils/manual/html_node/tr-invocation.html" },
            { t: "Git docs: git-config core.whitespace (cr-at-eol), core.autocrlf", url: "https://git-scm.com/docs/git-config" },
            { t: "Git docs: gitattributes (eol, text)", url: "https://git-scm.com/docs/gitattributes" },
          ],
          pre: ["bash/sed", { to: "files/LF و CRLF", why: R`لو مش عارف يعني إيه CRLF و LF أصلًا` }],
          practice: [
            { lvl: 'سريع', t: R`توقّع قبل ما تشغّل: في Git Bash، ملف CRLF فيه ١٠ سطور. شغّلت [[sed -n 5p f > line.txt]]. كام [[\r]] في [[line.txt]]؟ ولو نفس الأمر على أوبونتو؟ ولو [[sed -b -n 5p]] في Git Bash؟`, done: R`توقعت [[0]] و [[1]] و [[1]]، وجرّبت وطابق.`, sol: R`~~~bash
printf 'l%s\r\n' 1 2 3 4 5 6 7 8 9 10 > f
sed -n 5p f | tr -cd '\r' | wc -c
sed -b -n 5p f | tr -cd '\r' | wc -c
~~~

- [[printf 'l%s\r\n' 1 2 ...]] = [[printf]] بيكرر القالب لكل وسيط، فبيطلع ١٠ سطور [[l1\r\n]] ... [[l10\r\n]].
- في Git Bash: الأول [[0]] (text mode شال الـ [[\r]] قبل ما يطبع)، والتاني [[1]].
- على أوبونتو: الاتنين [[1]].

~~~text Git Bash، وبعدين ubuntu:24.04
0
1
---
1
1
~~~

ده نفس اللي ظهر في جدول الدرس في سطر [[sed ... > tmp]]: الـ [[\r]] بتضيع في **أي** كتابة من sed في Git Bash، مش في [[-i]] بس.` },
            { lvl: 'تطبيق', t: R`اكتب [[safe-sed.sh <expr> <file>]]: بيعدّ الـ [[\r]] والسطور قبل، ويشغّل [[sed -b -i]]، ويعدّ بعد، ويطبع الاتنين، ويرجع [[1]] لو العدد اتغيّر أو لو الملف ما اتغيّرش خالص (التعديل ما لقاش حاجة).`, done: R`على [[m.dart]] بتعديل صح: [[CR 3 -> 3, changed]] بكود [[0]]. بنمط غلط: [[no change]] بكود [[1]].`, sol: R`~~~bash safe-sed.sh
#!/usr/bin/env bash
# safe-sed.sh <expr> <file>: sed -b -i واتأكد إن الـ \r ما اتلمستش وإن في تغيير حصل
expr=$1; f=$2
cr0=$(tr -cd '\r' < "$f" | wc -c); sum0=$(md5sum < "$f")
sed -b -i "$expr" "$f" || exit 2
cr1=$(tr -cd '\r' < "$f" | wc -c); sum1=$(md5sum < "$f")
if [ "$sum0" = "$sum1" ]; then echo "no change (pattern did not match?)"; exit 1; fi
echo "CR $cr0 -> $cr1, changed"
[ "$cr0" = "$cr1" ] || { echo "line endings changed!"; exit 1; }
~~~

~~~text Git Bash
$ printf 'void main() {\r\n  print("v1");\r\n}\r\n' > m.dart
$ bash safe-sed.sh '2s#"v1");#"v2");#' m.dart; echo "exit=$?"
CR 3 -> 3, changed
exit=0
$ bash safe-sed.sh '2s#"v9");#"v2");#' m.dart; echo "exit=$?"
no change (pattern did not match?)
exit=1
~~~

- [[md5sum < "$f"]] قبل وبعد: لو زي بعض يبقى sed ما غيّرش حاجة. ده بيمسك بالظبط الغلطة الأولى في الدرس (النمط ما طابقش ومفيش رسالة).
- [[wc -c]] على ماك بيحط مسافات قبل الرقم، فالمقارنة كنص ممكن تفرق. على Git Bash ولينكس الرقم من غير مسافات.` },
            { lvl: 'تحدي', t: R`ملف [[.bat]] متسجّل في git بـ CRLF. حد عدّله بـ [[sed -i]] في Git Bash وعمل commit، فـ [[git show --stat HEAD]] بيقول إن كل الملف اتغيّر. رجّع نهايات السطور من غير ما تخسر التعديل نفسه، واتأكد إن [[git diff HEAD~1 --stat]] بقى سطر واحد.`, done: R`[[git diff HEAD~1 --stat]] بيقول [[1 insertion(+), 1 deletion(-)]]، و [[tr -cd '\r']] رجع للعدد الأصلي.`, sol: R`الفكرة: الـ commit الغلط فيه المحتوى الصح بس نهايات LF. رجّع الـ [[\r]] لكل سطر، و commit جديد.

~~~bash
git init -q lab && cd lab && git config core.autocrlf false
printf '@echo off\r\necho v1\r\npause\r\n' > run.bat && git add run.bat && git commit -qm init
sed -i 's/v1/v2/' run.bat && git commit -qam "bump"
git show --stat HEAD | tail -1
sed -b -i 's/$/\r/' run.bat
tr -cd '\r' < run.bat | wc -c
git diff HEAD~1 --stat
git commit -qam "restore CRLF"
~~~

~~~text Git Bash
 1 file changed, 3 insertions(+), 3 deletions(-)
3
 run.bat | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

- [[sed -b -i 's/$/\r/']] = حط [[\r]] قبل آخر كل سطر. [[-b]] هنا مش ضروري لأن الملف بعد الـ commit الغلط LF أصلًا (جرّبت [[sed -i 's/$/\r/']] من غير [[-b]] على ملف LF في Git Bash وطلّع [[\r\n]] برضه)، بس خليه عادة مع sed على ويندوز. واعدّ الـ [[\r]] قبل أي تعديل زي ده: لو الملف كان فيه سطور CRLF أصلًا، النتيجة بتفرق حسب [[-b]].
- الملف كان LF بالكامل بعد الـ commit الغلط، فإضافة [[\r]] لكل سطر آمنة. لو كان مخلوط (شوية CRLF وشوية LF) كنت هتعمل [[\r\r\n]]: اعدّ قبلها.
- [[git diff HEAD~1 --stat]] بيقارن الملف دلوقتي بالـ commit اللي قبل الغلط: سطر واحد اتغيّر = التعديل الأصلي بس.

لو الـ commit الغلط لسه ما اترفعش: [[git commit --amend]] بدل commit جديد.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`bash`, run: R`printf 'a\r\nb\r\n' > f
sed -b -i 's/a/A/' f
echo "CR=$(tr -cd '\r' < f | wc -c)"
head -1 f | tr -d '\r'`, expect: [R`CR=2`, R`A`] },
          ],
        },
        {
          cmd: "sort بيرتّب غير على جهاز تاني: LC_ALL=C",
          title: "فحص CI بينجح على لينكس وويندوز ويقع على الماك: sort و ls بيرتّبوا حسب الـ locale، و LC_ALL=C بيثبّت الترتيب في كل مكان",
          learn: R`تعرف إن [[sort]] و [[ls]] و [[comm]] بيرتّبوا حسب [[LC_COLLATE]] (لغة الجهاز)، فنفس الأسامي بتطلع بترتيب مختلف على جهاز تاني: في [[C]] الكابيتال الأول ([[A README.md VERSION a app.js]])، وفي [[en_US.UTF-8]] ترتيب قاموس ([[a A app.js README.md VERSION]]). تثبّت الترتيب بـ [[LC_ALL=C]] قدام أي [[sort]] ناتجه هيتقارن أو يتحفظ، وتعرف إن [[Sort-Object]] في PowerShell ليه ترتيب تالت.`,
          out: R`[[printf 'b\nA\na\n' | LC_ALL=en_US.UTF-8 sort]] = [[a A b]]، و [[LC_ALL=C sort]] = [[A a b]]. و [[diff]] بين لستتين اترتّبوا بـ locale مختلف = [[exit=1]]، وبـ [[LC_ALL=C]] في الناحيتين = [[exit=0]].`,
          desc: R`فحص في CI بيقارن لستة ملفات بلستة محفوظة. نجح على لينكس وويندوز، ووقع على الماك: نفس الأسامي بالظبط، بس [[VERSION]] جه بعد [[src]].
1. **العَرَض:** [[diff]] بيقول سطور اتشالت واتضافت، والأسامي هي هي.
2. **التضييق:** [[sort | uniq]] على الاتنين بيطلّع نفس الأسامي، يبقى الفرق ترتيب مش محتوى. [[locale]] على كل جهاز بيطلّع لغة مختلفة.
3. **السبب:** [[sort]] بيرتّب حسب [[LC_COLLATE]]. لغة [[C]] = ترتيب البايتات (الكابيتال قبل السمول). [[en_US.UTF-8]] = ترتيب قاموس (الحرف الأول، وبعدين الكابيتال).
4. **الحل:** [[LC_ALL=C sort]] في السكربت، في الناحيتين (اللي عمل الملف المحفوظ، واللي بيقارن).
5. **التأكيد:** نفس الأمر بالطريقتين على نفس المدخل.
6. **المنع:** أي [[sort]] أو [[ls]] أو [[comm]] أو [[join]] في سكربت ناتجه هيتقارن: [[LC_ALL=C]] قدامه.`,
          example: R`printf 'src\nVERSION\nb\nA\na\nREADME.md\napp.js\n' > names.txt
sort names.txt | tr '\n' ' '; echo
LC_ALL=en_US.UTF-8 sort names.txt | tr '\n' ' '; echo
LC_ALL=C sort names.txt | tr '\n' ' '; echo`,
          lines: [
            R`بيكتب ٧ أسامي في ملف، فيهم كابيتال وسمول.`,
            R`بيرتّب بلغة الجهاز الحالية، و [[tr '\n' ' ']] بيحط الناتج في سطر واحد عشان المقارنة تبقى بالعين، و [[echo]] بيقفل السطر.`,
            R`نفس الترتيب بلغة [[en_US.UTF-8]] (زي ماك أو أوبونتو Desktop): ترتيب قاموس.`,
            R`نفس الترتيب بلغة [[C]]: ترتيب البايتات، وده نفس الناتج على أي جهاز.`,
          ],
          try: R`شغّل [[locale]] (أو [[echo "$LANG"]]) في Git Bash وفي [[docker run --rm ubuntu:24.04]] وعلى أي ماك أو لينكس Desktop عندك. وبعدين رتّب [[b A a]] بـ [[sort]] على كل واحد. مين طلّع [[A a b]] ومين [[a A b]]؟`,
          teach: R`## ١. نفس الأسامي، ترتيبين

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس في Git Bash على ويندوز (GNU sort 9.0، و LANG فاضي)
$ sort --version | head -1; echo "LANG=[$LANG] LC_ALL=[$LC_ALL]"
sort (GNU coreutils) 9.0
LANG=[] LC_ALL=[]
$ printf 'src\nVERSION\nb\nA\na\nREADME.md\napp.js\n' > names.txt
$ sort names.txt | tr '\n' ' '; echo
A README.md VERSION a app.js b src 
$ LC_ALL=en_US.UTF-8 sort names.txt | tr '\n' ' '; echo
a A app.js b README.md src VERSION 
$ LC_ALL=C sort names.txt | tr '\n' ' '; echo
A README.md VERSION a app.js b src 
~~~

- أول ترتيب (من غير ما تحدد لغة) زي [[C]]، لأن [[LANG]] في Git Bash عندي فاضي.
- التاني ([[LC_ALL=en_US.UTF-8]]): [[VERSION]] بقى **آخر حاجة**، بعد [[src]]. ده بالظبط اللي حصل على الماك.

وفي [[docker run --rm ubuntu:24.04]] (كـ root):

~~~text اتشغّل فعلًا: تشغيلة تانية في container أوبونتو 24.04
# echo "LANG=[$LANG] LC_ALL=[$LC_ALL]"; locale -a
LANG=[] LC_ALL=[]
C
C.utf8
POSIX
# printf 'src\nVERSION\nb\nA\na\nREADME.md\napp.js\n' > names.txt
# sort names.txt | tr '\n' ' '; echo
A README.md VERSION a app.js b src 
# LC_ALL=C.UTF-8 sort names.txt | tr '\n' ' '; echo
A README.md VERSION a app.js b src 
# LC_ALL=en_US.UTF-8 sort names.txt | tr '\n' ' '; echo
A README.md VERSION a app.js b src 
~~~

لاحظ آخر سطر: [[en_US.UTF-8]] مش متسطبة في الـ image ده (مش في [[locale -a]])، فـ sort رجع لترتيب [[C]] **من غير أي رسالة**. يعني [[LC_ALL=en_US.UTF-8]] مش بيضمن ترتيب القاموس على أي جهاز؛ الترتيب الوحيد اللي مضمون في كل مكان هو [[C]].

## ٢. ليه؟

**[[LC_COLLATE]]** هو جزء الـ locale اللي بيقول «مين قبل مين».

| اللغة | القاعدة | [[b A a]] بيبقى |
|---|---|---|
| [[C]] / [[POSIX]] | رقم البايت: [[A]]=65 قبل [[a]]=97 | [[A a b]] |
| [[C.UTF-8]] | رقم الحرف في Unicode، فنفس [[C]] للإنجليزي | [[A a b]] |
| [[en_US.UTF-8]] | قاموس: الحرف الأول، والكابيتال يفرق في الآخر بس | [[a A b]] |

والأولوية: [[LC_ALL]] فوق [[LC_COLLATE]] فوق [[LANG]]. عشان كده [[LC_ALL=C]] هو اللي بيكسب دايمًا.

**ليه الماك؟** الترمينال على الماك عادة [[LANG=en_US.UTF-8]] (من إعدادات اللغة)، وأوبونتو في Docker وفي كتير من الـ CI من غير لغة أو [[C.UTF-8]]. ده من الوثائق والحالة الأصلية، والمعمل هنا بيقلّده بـ [[LC_ALL=en_US.UTF-8]].

## ٣. الفحص اللي وقع

~~~text اتشغّل فعلًا (نفس التشغيلة في Git Bash؛ expected.txt هنا بيقلّد الملف اللي اتعمل على الماك)
$ printf 'src\nVERSION\nREADME.md\napp.js\n' > files.txt
$ LC_ALL=en_US.UTF-8 sort files.txt > expected.txt
$ ls_out=$(printf 'src\nVERSION\nREADME.md\napp.js\n' | LC_ALL=C sort)
$ diff expected.txt <(echo "$ls_out"); echo "diff exit=$?"
1d0
< app.js
3d1
< src
4a3,4
> app.js
> src
diff exit=1
~~~

[[diff]] بيقول [[app.js]] و [[src]] «اتشالوا واتضافوا»، مع إن الأسامي هي هي.

والأسوأ [[comm]]: هو **محتاج** المدخل مترتّب بنفس اللغة اللي بيشتغل بيها:

~~~text اتشغّل فعلًا (نفس التشغيلة في Git Bash؛ a.txt بـ en_US و b.txt بـ C)
$ LC_ALL=en_US.UTF-8 sort files.txt > a.txt; LC_ALL=C sort files.txt > b.txt
$ LC_ALL=C comm -3 a.txt b.txt; echo "exit=$?"
	README.md
	VERSION
comm: file 1 is not in sorted order
README.md
VERSION
comm: input is not in sorted order
exit=1
~~~

## ٤. الحل

~~~text اتشغّل فعلًا (نفس التشغيلة في Git Bash)
$ LC_ALL=C sort files.txt > expected.txt
$ diff expected.txt <(echo "$ls_out"); echo "diff exit=$?"
diff exit=0
~~~

[[LC_ALL=C]] قدام **الأمر نفسه** بيغيّر اللغة للأمر ده بس. وفي سكربت طويل ممكن [[export LC_ALL=C]] في أوله.

## ٥. PowerShell: ترتيب تالت

~~~text اتشغّل فعلًا: تشغيلة تالتة في pwsh 7.7.1، و Get-Culture = en-US
PS> $PSVersionTable.PSVersion.ToString(); (Get-Culture).Name
7.7.1
en-US
PS> $n = 'src','VERSION','b','A','a','README.md','app.js'
PS> ($n | Sort-Object) -join ' '
A a app.js b README.md src VERSION
PS> ($n | Sort-Object -CaseSensitive) -join ' '
a A app.js b README.md src VERSION
PS> $a = [string[]]$n; [Array]::Sort($a, [StringComparer]::Ordinal); $a -join ' '
A README.md VERSION a app.js b src
~~~

- [[Sort-Object]] من غير حاجة: مبيفرقش بين الكابيتال والسمول خالص، فـ [[A]] و [[a]] فضلوا بترتيب الدخول.
- [[-CaseSensitive]]: زي [[en_US.UTF-8]].
- [[[StringComparer]::Ordinal]]: رقم الحرف، زي [[LC_ALL=C]]. ده اللي تستخدمه لو ناتج PowerShell هيتقارن بناتج bash.

## ٦. البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تعدّل الملف المحفوظ على الماك بإيدك | هيقع على لينكس بدل الماك. |
| [[sort -f]] (تجاهل الكابيتال) في الناحيتين | أحسن، بس الترتيب جوه نفس الحرف لسه بيعتمد على الـ locale. |
| تقارن من غير ترتيب ([[sort | uniq]] مرة واحدة في الآخر) | بيخبّي مشكلة الترتيب ومش بيحلّها لو الترتيب نفسه جزء من الناتج. |
| [[LANG=C]] | أي [[LC_ALL]] أو [[LC_COLLATE]] متظبط في البيئة هيغلبه. [[LC_ALL]] هو الأعلى. |

## ٧. [[LC_COLLATE]] لوحده

~~~text اتشغّل فعلًا: تشغيلة واحدة (container أوبونتو 24.04 فيه sshd و plocate و locale en_US.UTF-8، كيوزر ali)
ali@lab:~/x$ printf "b\nA\na\nB\n" > n.txt; LC_COLLATE=C sort n.txt | tr "\n" " "; echo; LC_COLLATE=en_US.UTF-8 sort n.txt | tr "\n" " "; echo
A B a b
a A b B
ali@lab:~/x$ LC_ALL=C LC_COLLATE=en_US.UTF-8 sort n.txt | tr "\n" " "; echo
A B a b
ali@lab:~/x$ touch apple Banana cherry; LC_COLLATE=C bash -c "echo [A-Z]*"; LC_COLLATE=en_US.UTF-8 bash -c "echo [A-Z]*"
Banana
Banana
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[LC_COLLATE=C sort]] | يغيّر ترتيب المقارنة بس ويسيب باقي اللغة (الأرقام والتواريخ والرسايل): [[A B a b]] |
| [[LC_COLLATE=en_US.UTF-8 sort]] | ترتيب قاموس: [[a A b B]] |
| [[LC_ALL=C LC_COLLATE=en_US.UTF-8]] | [[LC_ALL]] بيكسب على أي [[LC_*]] تاني، فطلع ترتيب [[C]]. عشان كده [[LC_ALL=C]] هو اللي يثبّت النتيجة مهما كان معرّف على الجهاز |
| [[[A-Z]*]] في الـ glob | في bash 5.2 الـ ranges بتمشي بترتيب ASCII ([[globasciiranges]] شغال افتراضيًا)، فـ [[Banana]] بس طلعت في اللغتين ومامسكتش [[apple]] ولا [[cherry]] |

## ٨. المنع

- [[LC_ALL=C]] قدام [[sort]] و [[ls]] و [[comm]] و [[join]] و [[uniq]] في كل سكربت أو CI ناتجه هيتحفظ أو يتقارن.
- وأنت بتكتب الفحص، شغّله مرة بـ [[LC_ALL=en_US.UTF-8]] ومرة بـ [[LC_ALL=C]]: لو الاتنين نجحوا، مش معتمد على لغة الجهاز. بس بص في [[locale -a]] الأول: لو [[en_US.UTF-8]] مش فيها (زي ubuntu:24.04 فوق)، التجربة الأولى هي [[C]] نفسها والفحص هيعدّي من غير ما يختبر حاجة.`,
          deep: {
            why: R`الترتيب «الطبيعي» للبني آدم بيختلف من لغة للغة، فـ [[sort]] بيحترم لغة الجهاز. ده كويس لعرض قايمة لحد، ووحش لأي حاجة هتتقارن آليًا بين جهازين.`,
            how: R`[[LC_ALL=C]] قدام الأمر بيخلّي الترتيب برقم البايت، وده واحد على كل الأنظمة. وفي سكربت كامل [[export LC_ALL=C]] في أوله. وفي PowerShell [[[StringComparer]::Ordinal]]. وتتأكد إنك مش معتمد على اللغة بإنك تشغّل الفحص بلغتين مختلفتين وتشوف الاتنين بينجحوا. والمهم إن الإعداد يكون في **الناحيتين**: الأمر اللي عمل الملف المحفوظ (أو الـ snapshot)، والأمر اللي بيطلّع الناتج الجديد وقت الفحص. ولو حد عايز يشوف القايمة مرتّبة بلغته، اعرضها له من غير [[LC_ALL=C]]، بس متخزّنهاش كده.`,
            when: R`أي لستة محفوظة في ريبو (لستة ملفات، أو أسامي، أو ناتج متوقع)، وأي [[comm]] أو [[join]]، وأي مقارنة بين ناتج جهازين أو نظامين.`,
            mistakes: R`- تصلّح الملف المحفوظ على جهاز واحد، فيقع على التاني.
- تحط [[LC_ALL=C]] في ناحية واحدة بس (المقارنة) وتنسى الأمر اللي عمل الملف المحفوظ.
- تكتب [[LANG=C]] وفي البيئة [[LC_ALL]] متظبط، فمفيش حاجة تتغير.
- تقارن ناتج [[Sort-Object]] بناتج [[sort]] وتفتكر إن واحد منهم غلط.`,
          },
          sol: R`اتجرّب في Git Bash (GNU sort 9.0) بـ [[LC_ALL=C]] و [[LC_ALL=en_US.UTF-8]]، وفي [[ubuntu:24.04]] على Docker ([[LANG]] فاضي، و [[locale -a]] = [[C C.utf8 POSIX]]، وبعد [[locale-gen en_US.UTF-8]] طلّع [[a A app.js b README.md src VERSION]] زي Git Bash، و [[LANG=en_US.UTF-8 LC_ALL=C]] و [[LC_COLLATE=C]] لوحده طلّعوا ترتيب [[C]])، وفي pwsh 7.7. ترتيب الماك واللغة اللي بيشتغل بيها الترمينال هناك من الوثائق ومن الحالة الأصلية، مش من جهاز ماك عندي. فحص الـ ci بيشتغل على ماك فعلًا بـ [[LC_ALL=C]].`,
          ref: [
            { t: "GNU coreutils: sort invocation", url: "https://www.gnu.org/software/coreutils/manual/html_node/sort-invocation.html" },
            { t: "POSIX: Locale (LC_COLLATE)", url: "https://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap07.html" },
            { t: "PowerShell: Sort-Object", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/sort-object" },
          ],
          pre: ["bash/sort و uniq"],
          practice: [
            { lvl: 'سريع', t: R`رتّب [[b A a]] مرة بـ [[LC_ALL=en_US.UTF-8]] ومرة بـ [[LC_ALL=C]]. وقول ليه [[A]] جه الأول في التانية.`, done: R`[[a A b]] ثم [[A a b]].`, sol: R`~~~bash
printf 'b\nA\na\n' | LC_ALL=en_US.UTF-8 sort | tr '\n' ' '; echo
printf 'b\nA\na\n' | LC_ALL=C sort | tr '\n' ' '; echo
~~~

~~~text Git Bash
a A b
A a b
~~~

- في [[en_US.UTF-8]]: [[a]] و [[A]] نفس الحرف في الترتيب الأول، والسمول قبل الكابيتال في الآخر، فـ [[a A]] وبعدهم [[b]].
- في [[C]]: [[A]] بايت رقم 65، و [[a]] 97، و [[b]] 98. الرقم الأصغر الأول.` },
            { lvl: 'تطبيق', t: R`اعمل [[expected.txt]] بـ [[LC_ALL=en_US.UTF-8 sort]] (كأنه اتعمل على ماك)، وقارنه بناتج [[LC_ALL=C sort]] لنفس الأسامي ([[src VERSION README.md app.js]]). شوف الـ diff، وبعدين صلّح ناحية الملف المحفوظ لحد ما [[diff]] يرجّع [[0]].`, done: R`الأول [[diff exit=1]] وفيه [[app.js]] و [[src]]، والتاني [[diff exit=0]].`, sol: R`~~~bash
printf 'src\nVERSION\nREADME.md\napp.js\n' > files.txt
LC_ALL=en_US.UTF-8 sort files.txt > expected.txt
ls_out=$(printf 'src\nVERSION\nREADME.md\napp.js\n' | LC_ALL=C sort)
diff expected.txt <(echo "$ls_out"); echo "diff exit=$?"
LC_ALL=C sort files.txt > expected.txt
diff expected.txt <(echo "$ls_out"); echo "diff exit=$?"
~~~

~~~text Git Bash
1d0
< app.js
3d1
< src
4a3,4
> app.js
> src
diff exit=1
diff exit=0
~~~

- [[1d0]]: سطر ١ في الملف الأول ([[app.js]]) «اتشال». و [[4a3,4]]: اتضاف [[app.js]] و [[src]] بعد سطر ٤. نفس الأسامي في أماكن تانية.
- [[<( )]]: بيدّي ناتج أمر لـ [[diff]] كأنه ملف.
- الحل في **الناحيتين**: الملف المحفوظ اتعمل تاني بـ [[LC_ALL=C]]، والمقارنة أصلًا بـ [[LC_ALL=C]].` },
            { lvl: 'تحدي', t: R`في pwsh: عندك نفس الـ ٧ أسامي ([[src VERSION b A a README.md app.js]]). طلّع ترتيب [[Sort-Object]] و [[Sort-Object -CaseSensitive]]، وبعدين طلّع ترتيب **مطابق** لـ [[LC_ALL=C sort]] في bash.`, done: R`التالت طلع [[A README.md VERSION a app.js b src]]، زي bash بالظبط.`, sol: R`~~~powershell
$n = 'src','VERSION','b','A','a','README.md','app.js'
"Sort-Object:    " + (($n | Sort-Object) -join ' ')
"-CaseSensitive: " + (($n | Sort-Object -CaseSensitive) -join ' ')
$a = [string[]]$n; [Array]::Sort($a, [StringComparer]::Ordinal); "Ordinal:        " + ($a -join ' ')
~~~

~~~text pwsh 7.7 (en-US)
Sort-Object:    A a app.js b README.md src VERSION
-CaseSensitive: a A app.js b README.md src VERSION
Ordinal:        A README.md VERSION a app.js b src
~~~

- [[Sort-Object]] مبيفرقش بين الكابيتال والسمول، فـ [[A]] و [[a]] «متساويين» وفضلوا بترتيب الدخول ([[A]] كان قبل [[a]] في اللستة).
- [[-CaseSensitive]] بيفرق، بس بقواعد لغة [[en-US]]، فطلع زي [[en_US.UTF-8]] في bash.
- [[[Array]::Sort]] مع [[[StringComparer]::Ordinal]]: مقارنة برقم الحرف، زي [[LC_ALL=C]]. التحويل لـ string array لازم عشان [[Sort]] بيرتّب الـ array نفسه في مكانه.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`printf 'src\nVERSION\nb\nA\na\nREADME.md\napp.js\n' | LC_ALL=C sort | tr '\n' ' '; echo
printf 'src\nVERSION\nREADME.md\napp.js\n' > f.txt
LC_ALL=C sort f.txt > a.txt; LC_ALL=C sort f.txt > b.txt
LC_ALL=C comm -3 a.txt b.txt; echo "comm exit=$?"`, expect: [R`A README.md VERSION a app.js b src`, R`comm exit=0`] },
          ],
        },
        {
          cmd: "العدد مش دليل: grep -c وعدّاد تاني",
          title: "رقم طالع من سكربتك شكله معقول وهو غلط: قارنه بعدّاد تاني، خلّي الملف اللي مطلعش منه حاجة يصرخ، واجمع آلاف الملاحظات في سطرين قبل ما تصدّقها",
          learn: R`تعرف إمتى [[grep -c]] بيضلّلك، وتكتب عدّاد بيرفض رقمه بنفسه لو فيه ملف مطلعش منه حاجة، وتجمع مئات الملاحظات بـ [[uniq -c]] عشان تشوف العطل الحقيقي وسط الزحمة.`,
          out: R`العدّاد القديم قال ٣٨٠ طلب مدفوع ونسبهم للفروع الغلط، والجديد قال [[DO NOT USE THIS NUMBER]] ووقف. و ٦٦٨ ملاحظة طلعوا غلطة في الفحص نفسه، واتنين حقيقيين.`,
          desc: R`تلات مواقف، نفس الغلطة: رقم اتصدّق من غير ما حد يبص على اللي وراه.
- [[grep -c]] قال ٢ على قاعدة CSS، فقلت «متكررة» ومسحت التانية. التانية كانت **التصليح**.
- سكربت بيعدّ طلبات ٦ فروع. ملف واحد منهم بفاصلة مختلفة، فمطلعش منه ولا سطر، ومحدش قال.
- فحص طلّع ٦٦٨ ملاحظة. محدش هيقرا ٦٦٨، فمحدش شاف الاتنين المهمين.
القاعدة: قبل ما تتصرف بناءً على عدد، **اعرض السطور اللي اتعدّت، واسأل نفس السؤال بطريقة تانية**.`,
          example: R`grep -c '^\.price' card.css
grep -n '^\.price' card.css
bash count.sh
bash check.sh > notes.txt
bash group.sh < notes.txt
grep -v 'bad phone' notes.txt`,
          lines: [
            R`بيعدّ **السطور** اللي فيها النمط. رقم من غير أي معلومة عن اللي فيها.`,
            R`نفس السطور معروضة بأرقامها. ده اللي يتقرا قبل أي مسح.`,
            R`العدّاد اللي بيقارن نفسه بطريقة تانية، وبيخرج بـ 1 لو مش متفقين.`,
            R`الفحص، وكل ملاحظاته في ملف.`,
            R`بيشيل القيم ويسيب النوع والملف، ويعدّ كل نوع: ٦٦٨ سطر بقوا ٨.`,
            R`اللي فاضل بعد ما تشيل النوع اللي مالي الشاشة. هنا العطل الحقيقي.`,
          ],
          try: R`افتح آخر سكربت كتبته بيطبع عدد. لو ملف من ملفاته فاضي أو شكله اتغيّر، هيقول إيه؟`,
          pre: ["bash/sort و uniq", "bash/awk", { to: "bash/sed", why: R`للتعديل في المكان` }],
          teach: R`## ١. [[grep -c]] قال ٢

~~~css card.css
.card { padding: 16px; }
.price { color: #9aa0a6; }
.badge { border-radius: 4px; }
.price { color: #3c4043; }
~~~

السعر كان باهت، فحد زوّد سطر في الآخر بلون أغمق. بعد يومين حد تاني بينضّف:

~~~text
$ grep -c '^\.price' card.css
2
$ sed -i '$d' card.css        # «متكررة، شيل الأخيرة»
~~~

[[$d]] = امسح آخر سطر. والسعر رجع باهت. اللي كشفها قياس بعد التعديل، بسكربت بيحسب التباين على خلفية بيضا:

~~~js contrast.mjs
// contrast.mjs : تباين لون .price على خلفية بيضا، زي ما المتصفح هيشوفه (آخر قاعدة بتكسب)
import { readFileSync } from "node:fs";
const hex = [...readFileSync("card.css", "utf8").matchAll(/\.price\s*\{[^}]*color:\s*#([0-9a-f]{6})/g)].at(-1)?.[1];
if (!hex) { console.log("no .price color found"); process.exit(1); }
const [r, g, b] = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
const ratio = 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
console.log($__bt#$__{hex} on white: $__{ratio.toFixed(2)} $__{ratio >= 4.5 ? "ok" : "TOO LOW"}$__bt);
process.exit(ratio >= 4.5 ? 0 : 1);
~~~

~~~text node contrast.mjs
قبل المسح:   #3c4043 on white: 10.47 ok
بعد المسح:   #9aa0a6 on white: 2.64 TOO LOW
~~~

اتنين **بنفس الاسم**، مش اتنين **زي بعض**. الأمر اللي كان هيقولها:

~~~text grep -n '^\.price' card.css
2:.price { color: #9aa0a6; }
4:.price { color: #3c4043; }
~~~

والتصليح السليم: عدّل القاعدة القديمة في مكانها وشيل اللي تحت، فيفضل مصدر واحد للون:

~~~bash
sed -i.bak -e '2s/#9aa0a6/#3c4043/' -e '4d' card.css && node contrast.mjs
~~~

- [[-i.bak]] بيسيب نسخة قبل التعديل، وبيشتغل على لينكس وماك وGit Bash بنفس الشكل.
- [[2s/…/…/]] بيبدّل في سطر ٢ بس، و [[4d]] بيمسح سطر ٤. الأرقام دي من [[grep -n]] اللي لسه عاملينه، مش من الذاكرة.

عايز المكرر **بالحرف** فعلًا؟ [[sort card.css | uniq -d]]. هنا بيطلع فاضي: مفيش سطرين زي بعض.

---

## ٢. العدّاد اللي سكت

المعمل: ٦ ملفات طلبات، ٦٦٦ سطر.

~~~bash seed.sh
#!/usr/bin/env bash
# seed.sh : طلبات ٦ فروع لمحل مخترع، كل فرع ملف: رقم,حالة,مبلغ,تليفون
mkdir -p orders
for b in 1 2 3 4 5 6; do
  awk -v b=$b 'BEGIN {
    for (i = 1; i <= 90 + b * 6; i++) {
      st = i % 9 == 0 ? "refund" : (i % 4 == 0 ? "wait" : "paid")
      printf "%d%03d,%s,%d,+201%09d\n", b, i, st, 40 + (i * 37 + b * 11) % 400, i * 7919 + b
    }
  }' > orders/branch-$b.csv
done
cd orders
sed -i.bak 's/,/;/g' branch-1.csv                    # الفرع ده بيصدّر من Excel بفاصلة ;
sed -i.bak '37s/,[0-9]*,/,-120,/' branch-4.csv       # مبلغ بالسالب
sed -i.bak '53s/paid/payed/' branch-5.csv            # حالة مكتوبة غلط
rm -f *.bak
~~~

أول محاولة، وشكلها محترم:

~~~bash count-bad.sh
#!/usr/bin/env bash
# count-bad.sh : كام طلب مدفوع في كل فرع؟
awk -F, '$2 == "paid" { n[FILENAME]++ } END { for (f in n) print f, n[f] }' orders/*.csv | sort > hits.txt
ls orders/*.csv | paste -d' ' - <(cut -d' ' -f2 hits.txt)
awk '{ s += $2 } END { print "total", s }' hits.txt
~~~

~~~text
orders/branch-1.csv 68
orders/branch-2.csv 72
orders/branch-3.csv 77
orders/branch-4.csv 79
orders/branch-5.csv 84
orders/branch-6.csv
total 380
~~~

فيه غلطتين فوق بعض:

1. **ملف سكت.** فرع ١ بيفصل بـ [[;]]، فـ [[awk -F,]] شاف السطر كله خانة واحدة. ولا سطر طابق، ومفيش خطأ.
2. **الأرقام اتزحلقت.** [[hits.txt]] فيه الملفات اللي طلع منها حاجة بس (٥)، و [[paste]] لزقهم جنب ٦ أسامي **بالترتيب**. فـ 68 بتاعة فرع ٢ اتكتبت قدام فرع ١، وكل اللي بعده.

والملف اللي باين فاضي هو فرع ٦، وهو سليم! لو صدّقت الجدول هتروح تصلّح الملف الغلط.

~~~bash count.sh
#!/usr/bin/env bash
# count.sh : نفس السؤال، بس بيقول بصوت عالي لما ملف ميطلعش منه حاجة
set -euo pipefail
sum=0 bad=0
for f in orders/*.csv; do
  n=$(awk -F, '$2 == "paid" { n++ } END { print n + 0 }' "$f")
  note=""
  [ "$n" -gt 0 ] || { note="   <-- NOTHING from this file, first line: $(head -1 "$f")"; bad=1; }
  echo "$f $n$note"
  sum=$((sum + n))
done
other=$(cat orders/*.csv | grep -cw paid || true)      # عدّاد تاني، بطريقة مختلفة
echo "total $sum, second count $other"
[ "$sum" -eq "$other" ] && [ "$bad" -eq 0 ] || { echo "DO NOT USE THIS NUMBER"; exit 1; }
~~~

- لفّة على **الملفات** مش على النتايج: كل ملف بياخد سطر حتى لو صفر، والرقم متلزّق في اسمه. مفيش [[paste]] بالترتيب.
- [[n + 0]] في awk: المتغيّر اللي متلمسش بيطبع فاضي، و [[+ 0]] بيخليه صفر.
- لما الرقم صفر بيطبع **أول سطر** من الملف. ده اللي بيقولك السبب من غير ما تفتحه.
- [[other]]: نفس السؤال بأداة تانية ومن غير خانات. [[grep -w]] = كلمة كاملة.
- لو مش متفقين بيخرج بـ 1، فأي سكربت بعده بـ [[&&]] مش هيكمّل برقم غلط.

~~~text bash count.sh
orders/branch-1.csv 0   <-- NOTHING from this file, first line: 1001;paid;88;+201000007920
orders/branch-2.csv 68
orders/branch-3.csv 72
orders/branch-4.csv 77
orders/branch-5.csv 79
orders/branch-6.csv 84
total 380, second count 444
DO NOT USE THIS NUMBER
~~~

التصليح حرفين في awk: [[-F'[,;]']] بدل [[-F,]] (أي واحدة من الاتنين). بعده: [[total 444, second count 444]].

---

## ٣. ٦٦٨ ملاحظة

~~~bash check.sh
#!/usr/bin/env bash
# check.sh : ملاحظة لكل خانة مش مظبوطة
awk -F'[,;]' '
  function note(what, v) { printf "%s:%d: bad %s \"%s\"\n", FILENAME, FNR, what, v }
  $1 !~ /^[0-9]+$/               { note("id", $1) }
  $2 !~ /^(paid|wait|refund)$/   { note("status", $2) }
  $3 !~ /^[0-9]+$/               { note("total", $3) }
  $4 !~ /^01[0-9]+$/             { note("phone", $4) }
' orders/*.csv
~~~

~~~text
$ bash check.sh > notes.txt; wc -l < notes.txt
668
$ head -3 notes.txt
orders/branch-1.csv:1: bad phone "+201000007920"
orders/branch-1.csv:2: bad phone "+201000015839"
orders/branch-1.csv:3: bad phone "+201000023758"
~~~

متقراش أول شاشة وتحكم. اجمع:

~~~bash group.sh
#!/usr/bin/env bash
# group.sh : آلاف الملاحظات في كام سطر. القيم بتتشال، والنوع والملف بيفضلوا
sed -E 's/:[0-9]+: /: /; s/"[^"]*"/"…"/' | LC_ALL=C sort | uniq -c | sort -rn
~~~

أول [[sed]] بيشيل رقم السطر، والتاني بيبدّل القيمة بـ [[…]]، فالملاحظات اللي من نفس النوع بقت سطور متطابقة و [[uniq -c]] يقدر يعدّها.

~~~text bash group.sh < notes.txt
    126 orders/branch-6.csv: bad phone "…"
    120 orders/branch-5.csv: bad phone "…"
    114 orders/branch-4.csv: bad phone "…"
    108 orders/branch-3.csv: bad phone "…"
    102 orders/branch-2.csv: bad phone "…"
     96 orders/branch-1.csv: bad phone "…"
      1 orders/branch-5.csv: bad status "…"
      1 orders/branch-4.csv: bad total "…"
~~~

اقراه من الطرفين:

- **فوق:** ١٢٦ هو عدد سطور فرع ٦ **كلها** ([[wc -l]]). وكل ملف كده. فحص بيقع على **كل** بند معناه غالبًا إن الفحص غلط، مش البيانات. هنا النمط مستني [[01…]] والأرقام مكتوبة بكود الدولة [[+201…]].
- **تحت:** النوع اللي ظهر مرة واحدة هو اللي يستاهل وقتك.

~~~text grep -v 'bad phone' notes.txt
orders/branch-4.csv:37: bad total "-120"
orders/branch-5.csv:53: bad status "payed"
~~~

بص على [[payed]]: الطلب ده مدفوع، والعدّادين الاتنين معدّوهوش. اتفقوا على ٤٤٤ والصح **٤٤٥**. **عدّادين متفقين مش إثبات**، لأنهم بيدوّروا على نفس الكلمة. اللي مسكها فحص بيسأل سؤال مختلف: «كل حالة من الحالات المعروفة؟»

صلّح الفحص ([[^(\+20|0)1[0-9]+$]]) فيفضل سطرين، وصلّحهم من المصدر.

---

## ٤. الترتيب، لأي رقم

1. اعرض عيّنة من اللي اتعدّ ([[grep -n]]، [[head]]).
2. قارن بالمتوقع: كام ملف؟ كام سطر؟ [[wc -l]] رخيص.
3. فيه مصدر طلع منه صفر؟ اعرف ليه قبل ما تكمّل.
4. نفس السؤال بأداة تانية.
5. ١٠٠٪ وقعوا؟ شُك في الفحص. ١٠٠٪ نجحوا؟ خرّب بند بإيدك وشوف هيمسكه ولا لأ.
6. بعد أي تعديل، قيس تاني نفس القياس.`,
          deep: {
            why: R`الخطأ اللي بيطبع رسالة بيتصلّح في دقيقة. اللي بيطلّع رقم معقول بيتبني عليه تقرير وقرار ومسح. و ٣٨٠ بدل ٤٤٥ مش هيلفت نظر حد: محدش حافظ الرقم الصح.`,
            how: R`أدوات النصوص معمولة تسكت لما متلاقيش: [[awk]] من غير تطابق مبيطبعش، وده مش خطأ عندها. فالسكوت عندك له معنيين، «مفيش فعلًا» و «مبصتش صح»، وانت اللي لازم تفرّق بينهم في السكربت.`,
            when: R`أي سكربت بيعدّ أو بيجمع من كذا ملف، وقبل أي [[sed -i]] أو مسح مبني على عدد، ولما أداة فحص تطلّع قايمة أطول من اللي هتتقري.`,
            mistakes: R`- [[grep -c]] وبعدها مسح على طول.
- [[2>/dev/null]] جوه العدّاد: بيخبّي اسم الملف اللي وقع.
- [[paste]] بين قايمتين مش مضمون إنهم نفس الطول.
- تسكّت فحص مزعج كله، وهو كان جواه ملاحظتين حقيقيين.
- عدّادين بنفس النمط وتسمّيهم «مستقلين».`,
          },
          sol: R`لو ملف فاضي أو شكله اتغيّر والسكربت بيقول رقم أصغر من غير ولا كلمة، ده نفس عطل [[count-bad.sh]]. زوّد سطر واحد: لو [[n]] صفر اطبع اسم الملف وأول سطر فيه، واخرج بـ 1.

اتجرّب من Git Bash على ويندوز 11 وفي [[ubuntu:24.04]]، والناتج واحد حرف بحرف. البيانات مولّدة ومخترعة.`,
          ref: [
            { t: "POSIX: grep -c", url: "https://pubs.opengroup.org/onlinepubs/9699919799/utilities/grep.html" },
            { t: "uniq(1): -c, -d", url: "https://man7.org/linux/man-pages/man1/uniq.1.html" },
            { t: "POSIX: awk", url: "https://pubs.opengroup.org/onlinepubs/9699919799/utilities/awk.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**توقّع:** ملف [[l.html]] فيه سطرين: [[<li>a</li><li>b</li>]] وبعده [[<li>c</li>]]. [[grep -c '<li>']] هيقول كام؟ وإزاي تعدّ العناصر فعلًا؟`, done: R`الرقمين، والسبب في جملة.`, sol: R`~~~text الناتج
$ grep -c '<li>' l.html
2
$ grep -o '<li>' l.html | wc -l
3
~~~

[[-c]] بيعدّ سطور فيها النمط مرة على الأقل. [[-o]] بيطبع كل تطابق في سطر لوحده، و [[wc -l]] يعدّهم. ملف مضغوط (minified) كله سطر واحد، فـ [[-c]] هيقول 1 مهما كان فيه.` },
            { lvl: 'تطبيق', t: R`**فحص بيقع على الكل:** [[mails.txt]] فيه [[a@shop.example]] و [[b@shop.example]] و [[nour]]. الفحص [[grep -vnE '^[a-z]+@[a-z]+\.[a-z]{2,3}$' mails.txt]] بيقول التلاتة غلط. صلّحه، واثبت إنه لسه بيمسك الغلط الحقيقي.`, done: R`بيطبع [[nour]] بس، وجرّبته على عنوان مكسور تاني.`, sol: R`~~~text قبل
1:a@shop.example
2:b@shop.example
3:nour
~~~

[[{2,3}]] مستني نهاية من حرفين لتلاتة، و [[example]] سبعة. النهايات الطويلة كتير ([[.store]]، [[.online]]).

~~~bash
echo 'x@y' >> mails.txt
grep -vnE '^[^@ ]+@[^@ ]+\.[a-z]{2,}$' mails.txt
~~~

~~~text الناتج
3:nour
4:x@y
~~~

زوّدت سطر غلط بإيدي قبل ما أصدّق: لو كنت وسّعت النمط زيادة كان الفحص هيسكت على كل حاجة، وده أوحش من الأول. والنمط ده بيمسك الغلطات الواضحة بس؛ الإثبات الحقيقي للإيميل رسالة تأكيد.` },
            { lvl: 'تطبيق', t: R`**فولدر فاضي:** شغّل [[count.sh]] المتصلّح في فولدر فيه [[orders/]] فاضي، وبعدين وفيه [[branch-1.csv]] فاضي. هل ممكن يقول [[total 0]] ويخرج بـ 0؟`, done: R`كود الخروج في الحالتين، وتفسير الأولى.`, sol: R`~~~text الناتج
# orders/ فاضي
awk: fatal: cannot open file $__btorders/*.csv' for reading: No such file or directory
exit=2
# branch-1.csv فاضي
orders/branch-1.csv 0   <-- NOTHING from this file, first line: 
total 0, second count 0
DO NOT USE THIS NUMBER
exit=1
~~~

- **مفيش ملفات:** الشِل ملقاش حاجة تطابق [[orders/*.csv]] فسابها نص زي ما هي، و awk حاول يفتح ملف اسمه كده. و [[set -e]] وقّف السكربت. الرسالة مش لطيفة بس مش صفر كداب.
- **ملف فاضي:** العدّادين متفقين على صفر، واللي وقّفه هو شرط [[bad]]. من غيره كان هيطبع [[total 0]] ويخرج بنجاح. عشان كده الشرطين موجودين مش واحد.

فرع لسه مبدأش ومفروض يبقى صفر؟ اكتب اسمه في قايمة استثناءات جوه السكربت، ومتشيلش الشرط.` },
            { lvl: 'تحدي', t: R`**مسح مبني على متغيّر فاضي:** سكربت فيه [[rm -rf "$S/srv"]]، و [[S]] جاي من أمر ممكن يفشل. من غير ما تمسح أي حاجة (استخدم [[echo]])، وري هيتنفّذ إيه لو [[S]] فاضي، واكتب شكل بيقف لوحده.`, done: R`السطر الخطر مطبوع بـ [[echo]]، والبديل وقف قبل ما يوصله.`, sol: R`~~~bash
bash -c 'S=; echo rm -rf "$S/srv"; echo rm -rf "$__{S:?is empty}/srv"; echo after'; echo "exit=$?"
~~~

~~~text الناتج
rm -rf /srv
bash: line 1: S: is empty
exit=127
~~~

- علامات التنصيص مش حماية هنا: [["$S/srv"]] سليمة ككتابة، وبقت [[/srv]] بتاعة الجهاز كله.
- [[$__{S:?message}]]: لو فاضي أو مش متعرّف، اطبع الرسالة واخرج. و [[after]] متطبعتش.
- [[set -u]] لوحده **مش كفاية**: بيمسك اللي مش متعرّف، و [[S=]] متعرّف وفاضي.

نفس فكرة الدرس: قيمة ساكتة كان ليها معنيين، والسكربت بقى يفرّق بينهم.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > seed.sh <<'EOF'
#!/usr/bin/env bash
# seed.sh : طلبات ٦ فروع لمحل مخترع، كل فرع ملف: رقم,حالة,مبلغ,تليفون
mkdir -p orders
for b in 1 2 3 4 5 6; do
  awk -v b=$b 'BEGIN {
    for (i = 1; i <= 90 + b * 6; i++) {
      st = i % 9 == 0 ? "refund" : (i % 4 == 0 ? "wait" : "paid")
      printf "%d%03d,%s,%d,+201%09d\n", b, i, st, 40 + (i * 37 + b * 11) % 400, i * 7919 + b
    }
  }' > orders/branch-$b.csv
done
cd orders
sed -i.bak 's/,/;/g' branch-1.csv                    # الفرع ده بيصدّر من Excel بفاصلة ;
sed -i.bak '37s/,[0-9]*,/,-120,/' branch-4.csv       # مبلغ بالسالب
sed -i.bak '53s/paid/payed/' branch-5.csv            # حالة مكتوبة غلط
rm -f *.bak
EOF
cat > count.sh <<'EOF'
#!/usr/bin/env bash
# count.sh : نفس السؤال، بس بيقول بصوت عالي لما ملف ميطلعش منه حاجة
set -euo pipefail
sum=0 bad=0
for f in orders/*.csv; do
  n=$(awk -F, '$2 == "paid" { n++ } END { print n + 0 }' "$f")
  note=""
  [ "$n" -gt 0 ] || { note="   <-- NOTHING from this file, first line: $(head -1 "$f")"; bad=1; }
  echo "$f $n$note"
  sum=$((sum + n))
done
other=$(cat orders/*.csv | grep -cw paid || true)      # عدّاد تاني، بطريقة مختلفة
echo "total $sum, second count $other"
[ "$sum" -eq "$other" ] && [ "$bad" -eq 0 ] || { echo "DO NOT USE THIS NUMBER"; exit 1; }
EOF
cat > check.sh <<'EOF'
#!/usr/bin/env bash
# check.sh : ملاحظة لكل خانة مش مظبوطة
awk -F'[,;]' '
  function note(what, v) { printf "%s:%d: bad %s \"%s\"\n", FILENAME, FNR, what, v }
  $1 !~ /^[0-9]+$/               { note("id", $1) }
  $2 !~ /^(paid|wait|refund)$/   { note("status", $2) }
  $3 !~ /^[0-9]+$/               { note("total", $3) }
  $4 !~ /^01[0-9]+$/             { note("phone", $4) }
' orders/*.csv
EOF
cat > group.sh <<'EOF'
#!/usr/bin/env bash
# group.sh : آلاف الملاحظات في كام سطر. القيم بتتشال، والنوع والملف بيفضلوا
sed -E 's/:[0-9]+: /: /; s/"[^"]*"/"…"/' | LC_ALL=C sort | uniq -c | sort -rn
EOF
bash seed.sh
bash count.sh; echo "exit=$?"
bash check.sh > notes.txt; bash group.sh < notes.txt | sed 's/^ *//'
grep -v 'bad phone' notes.txt`, expect: [R`orders/branch-1.csv 0   <-- NOTHING from this file`, R`total 380, second count 444`, R`exit=1`, R`126 orders/branch-6.csv: bad phone`, R`1 orders/branch-5.csv: bad status`, R`orders/branch-4.csv:37: bad total "-120"`] },
          ],
        },
      ]
    }
]);
