// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "أوامر قوية للسكربتات",
      l: 3,
      time: R`حوالي ٣ ساعات`,
      goal: [
        R`تكتب سكربت بيعرف هو root ولا لأ، ويرفع نفسه بـ sudo لوحده، ويطلب الباسورد مرة واحدة بس.`,
        R`تتعامل مع الباسوردات والمفاتيح من غير ما تظهر في [[ps]] ولا في الـ history ولا في ملف أي حد يقدر يقراه.`,
        R`تشغّل شغل كتير بالتوازي بحد أقصى، وتعرف أنهي واحد فشل.`,
        R`تحط حد زمني لأي أمر، وتعيد المحاولة بشكل محترم، وتمنع السكربت يشتغل مرتين فوق بعض.`,
        R`تقارن ناتج أمرين ولستتين وملفين في سطر واحد.`,
      ],
      use: {
        prog: R`دي الحاجات اللي بتفرق بين سكربت «اشتغل عندي مرة» وسكربت بيتشغّل كل يوم من cron على سيرفر حقيقي: صلاحيات، وأسرار، ووقت، وتوازي.`,
        net: R`على السيرفر كل حاجة بتكلم الشبكة ممكن تعلّق أو تفشل مرة وتنجح التانية. [[timeout]] والـ retry والقفل هم اللي بيخلّوا الباك أب والنشر والمراقبة يكمّلوا من غيرك.`,
        cs: R`فيه هنا مفاهيم أنظمة تشغيل حقيقية: الـ effective user ID، والـ file descriptors اللي بتتورث للأبناء، والأقفال اللي النواة بتفكّها لوحدها، والإشارات (TERM و KILL).`,
        work: R`أغلب مشاكل السكربتات اللي بتتشاف في الشغل من هنا: باسورد اتسرّب في لوج، باك أب اشتغل مرتين، سكربت علّق للأبد على سيرفر مبيردش، أو [[sudo echo > ملف]] اللي مبتشتغلش.`,
      },
      lab: R`# Linux (and WSL):
mkdir -p ~/lab/power && cd ~/lab/power`,
      projects: [
        { lvl: 'صغير', t: R`prompt أحمر للـ root`, what: R`في [[~/.bashrc]] خلّي [[PS1]] يتلوّن أحمر ويخلص بـ [[#]] لو [[$EUID]] بصفر (درس ١)، عشان تعرف من نظرة إنك root.`, done: R`[[sudo -i]] بيطلّع prompt أحمر، و [[exit]] بيرجّعك للـ prompt العادي، و [[bash -n ~/.bashrc]] مبيطلّعش أخطاء.`, sol: R`الكود اللي بيتضاف في آخر [[.bashrc]] بتاع root، وبعدين بيتضاف بـ [[sudo tee -a]] وبيتفحص. ولأن المعمل مفيهوش ترمنال تفاعلي، الـ prompt بيتعرض بـ [[$__{PS1@P}]] (بيوسّع الـ prompt زي ما bash هيرسمه)، و [[cat -v]] بيبيّن الحروف الخفية:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر sara بـ sudo بباسورد)
$ cat red-prompt.txt
# red prompt for root
if [ "$EUID" -eq 0 ]; then
    PS1='\[\e[1;31m\]\u@\h:\w#\[\e[0m\] '
fi
$ sudo tee -a /root/.bashrc < red-prompt.txt > /dev/null && sudo bash -n /root/.bashrc && echo "bash -n: مفيش أخطاء"
bash -n: مفيش أخطاء
$ sudo -i bash -ic 'printf "%s\n" "$__{PS1@P}"' 2>/dev/null | cat -v
^A^[[1;31m^Broot@lab:~#^A^[[0m^B 
$ bash -ic 'printf "%s\n" "$__{PS1@P}"' 2>/dev/null | cat -v
sara@lab:~$ 
~~~

**هتشوف إيه:** [[bash -n]] عدّى من غير أخطاء. تحت [[sudo -i]] الـ prompt بقى [[root@lab:~#]] ومتغلّف بكود اللون: [[^[]] (ده حرف ESC زي ما [[cat -v]] بيعرضه) وبعده [[1;31m]] (أحمر عريض) في الأول، و ESC وبعده [[0m]] (رجّع اللون العادي) في الآخر. والـ prompt بتاع sara فضل [[sara@lab:~$]] من غير لون، وده اللي [[exit]] بيرجّعك ليه.

**كل جزء بيعمل إيه:**
- **[[if [ "$EUID" -eq 0 ]]:** [[EUID]] رقم اليوزر الفعلي، و root رقمه 0. الكود ده في ملف root بس، بس الشرط بيحميك لو نسخته لملف تاني.
- **[[\[\e[1;31m\]]]:** [[\e[1;31m]] بيبدأ اللون. و [[\[ ... \]]] بيقولوا لـ bash «الحروف دي مبتاخدش مكان على الشاشة». في الناتج ظهروا [[^A]] و [[^B]]: دول العلامات اللي readline بيستعملها عشان يحسب طول السطر.
- **[[\u@\h:\w#]]:** اسم اليوزر، والجهاز، والفولدر، و [[#]] بإيدك عشان تبقى علامة root واضحة.
- **[[sudo tee -a /root/.bashrc < red-prompt.txt > /dev/null]]:** [[tee]] هو اللي بيكتب في الملف، وهو اللي شغال بـ sudo. [[-a]] = زوّد في الآخر ومتمسحش. و [[> /dev/null]] عشان [[tee]] بيطبع اللي كتبه كمان.
- **[[sudo bash -n /root/.bashrc]]:** بيقرا الملف ويفحص الـ syntax من غير ما ينفذه. غلطة في [[.bashrc]] بتاع root معناها كل [[sudo -i]] بيطلع رسالة خطأ.

**الغلطة الشائعة:** تكتب الألوان من غير [[\[ \]]]. bash هيحسب حروف كود اللون كأنها بتاخد مكان، فالسطر الطويل بيلف في مكان غلط والكتابة بتركب على بعض لما تتحرك بالأسهم. ده حسب bash manual (قسم Controlling the Prompt)، متجرّبش هنا لأنه محتاج ترمنال حقيقي.` },
        { lvl: 'صغير', t: R`شوف الباسورد بيتسرّب بعينك`, what: R`في ترمنال شغّل أمر طويل والباسورد الوهمي في الـ arguments (زي [[sleep 300 --pass=demo123]] جوه [[bash -c]])، ومن ترمنال تاني دوّر عليه بـ [[ps -ef]]. وبعدين اكتبه تاني بالباسورد من ملف أو stdin (درس ٢).`, done: R`[[ps -ef | grep demo123]] بيلاقيه في النسخة الأولى، ومبيلاقيش غير سطر الـ grep نفسه في النسخة التانية.`, sol: R`نفس الأمر مرتين: مرة الباسورد في الـ arguments، ومرة جاي من stdin. و [[ps -ef]] من نفس الترمنال بعد [[0.3]] ثانية:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر sara)
$ bash -c 'sleep 3; :' job --pass=demo123 & sleep 0.3; ps -ef | grep demo123
sara      195945  195884  0 01:59 ?        00:00:00 bash -c sleep 3; : job --pass=demo123
sara      195949  195884  0 01:59 ?        00:00:00 grep demo123
$ bash -c 'read -r P; sleep 3' <<< demo123 & sleep 0.3; ps -ef | grep demo123
sara      195954  195884  0 01:59 ?        00:00:00 grep demo123
~~~

**هتشوف إيه:** في الأولى [[ps]] طلّع السطر كله: [[bash -c sleep 3; : job --pass=demo123]]. أي يوزر على الجهاز يقدر يشوفه. في التانية ملقاش غير سطر الـ [[grep]] نفسه (لأن [[demo123]] مكتوبة في أمر الـ grep).

**كل جزء بيعمل إيه:**
- **[[bash -c 'sleep 3; :' job --pass=demo123]]:** الكلمة بعد السكربت ([[job]]) بتبقى [[$0]]، والباقي [[$1]]. و [[; :]] في الآخر عشان bash ميعملش exec لـ [[sleep]] على طول ويختفي من [[ps]].
- **[[read -r P <<< demo123]]:** الباسورد دخل من stdin، فمبقاش جزء من الـ arguments. [[ps]] بيعرض الـ arguments بس، مبيعرضش اللي البرنامج قراه.
- **[[& sleep 0.3]]:** الأمر في الخلفية، وفرصة صغيرة إنه يبدأ قبل [[ps]].

**الغلطة الشائعة:** تفتكر إن [[export PASS=...]] هو الحل. البيئة مش في [[ps -ef]]، بس [[/proc/PID/environ]] بيتقري لنفس اليوزر ولـ root. شفناها في تمرين درس «الأسرار في السكربت»: bob أخد [[Permission denied]]، بس ali (صاحب العملية) قراها. الملف بصلاحيات 600 أو stdin أحسن من الاتنين.` },
        { lvl: 'متوسط', t: R`مقارنة سيرفرين`, what: R`سكربت بياخد ملفين فيهم ناتج [[dpkg-query]] (أو [[pip freeze]]) من سيرفرين، ويطبع تلات أقسام: في الاتنين، وناقص في التاني، وزيادة فيه. من درس ٦.`, done: R`ملفين بينهم ٣ باكدجات مختلفة بيطلعوا في القسم الصح، والسكربت بيرتّب الملفين بنفسه قبل [[comm]] فمفيش تحذير «not in sorted order».`, sol: R`~~~bash compare.sh
#!/usr/bin/env bash
# compare.sh A B: two package lists (one name per line) -> in both, missing in B, extra in B
set -euo pipefail
[ $# -eq 2 ] || { echo "usage: compare.sh A B" >&2; exit 2; }
a=$1 b=$2
both=$(comm -12 <(sort -u "$a") <(sort -u "$b") | wc -l)
echo "== في الاتنين: $both"
echo "== في $a ومش في $b:"
comm -23 <(sort -u "$a") <(sort -u "$b") | sed 's/^/  /'
echo "== في $b ومش في $a:"
comm -13 <(sort -u "$a") <(sort -u "$b") | sed 's/^/  /'
~~~

ملفين من [[dpkg-query]] على جهاز المعمل: [[server-b.txt]] نفس الجهاز من غير [[jq]] و [[curl]] وزيادة [[redis-server]]، والاتنين متلخبطين بـ [[shuf]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، comm و sort من GNU coreutils 9.4، يوزر sara)
$ wc -l server-a.txt server-b.txt; head -3 server-a.txt
 328 server-a.txt
 327 server-b.txt
 655 total
libargon2-1
wget
xml-core
$ ./compare.sh server-a.txt server-b.txt; echo "exit=$?"
== في الاتنين: 326
== في server-a.txt ومش في server-b.txt:
  curl
  jq
== في server-b.txt ومش في server-a.txt:
  redis-server
exit=0
~~~

**هتشوف إيه:** المشترك عدده (مش الأسامي كلها، لأنهم مئات)، و [[curl]] و [[jq]] في «ناقص»، و [[redis-server]] في «زيادة». ومفيش تحذير ترتيب رغم إن الملفين متلخبطين، لأن السكربت بيرتّب بنفسه.

**التصميم وليه:**
- **[[<(sort -u "$a")]]:** [[comm]] محتاج الملفين مترتبين. بدل ما تعمل ملفات مؤقتة وتمسحها، [[<( )]] بيدّي [[comm]] اسم ملف وهمي ناتجه هو الترتيب. و [[-u]] بيشيل التكرار.
- **[[comm -12]] / [[-23]] / [[-13]]:** [[comm]] بيطلّع ٣ أعمدة (في الأول بس، في التاني بس، في الاتنين). [[-12]] بيخفي العمودين الأولانيين فيفضل المشترك، [[-23]] يفضل اللي في الأول بس، و [[-13]] اللي في التاني بس.
- **[[wc -l]] للمشترك:** المشترك عادة كبير، والمهم الفرق.
- **[[sed 's/^/  /']]:** مسافتين قبل كل اسم عشان يبان تحت عنوانه.
- **[[set -euo pipefail]] و [[exit 2]] للاستعمال الغلط:** لو ملف مش موجود [[sort]] هيفشل والسكربت يقف.

**الغلطة الشائعة:** [[comm]] على الملفين زي ما هم:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ comm -3 server-a.txt server-b.txt > diff.txt; echo "exit=$?"; wc -l < diff.txt
comm: file 2 is not in sorted order
comm: file 1 is not in sorted order
comm: input is not in sorted order
exit=1
653
$ comm -3 <(sort server-a.txt) <(sort server-b.txt); echo "exit=$?"
curl
jq
	redis-server
exit=0
~~~

[[comm]] اشتكى إن الملفين مش مترتبين، وطلّع كود 1 و 653 سطر بدل ٣، لأنه بيمشي في الملفين مع بعض على أساس إنهم مترتبين. ومع [[sort]] قبله طلّع التلات باكدجات بس. ولو رتّبت الملفين على جهاز و [[comm]] على جهاز تاني بـ locale تاني، الترتيب ممكن يختلف (درس «sort بيرتّب غير على جهاز تاني: LC_ALL=C»)، فخلي الترتيب والمقارنة في نفس السكربت.` },
        { lvl: 'متوسط', t: R`فاحص سيرفرات بالتوازي`, what: R`لستة hosts في ملف، وكل واحد بيتفحص بـ [[timeout 5 curl]]، بحد أقصى ٨ في نفس الوقت، وفي الآخر تقرير بالواقعين بس وكود خروج 1 لو فيه واحد واقع. من دروس ٣ و ٤.`, done: R`٢٠ host بيخلصوا في وقت قريب من أبطأ واحد، والـ host اللي مبيردش بيتقفل بعد ٥ ثواني بالظبط، و [[echo $?]] بيطبع 1 لو فيه واحد واقع و 0 لو كلهم شغالين.`, sol: R`~~~bash checkhosts.sh
#!/usr/bin/env bash
# checkhosts.sh FILE: check every host:port in FILE, 8 at a time, report only the down ones
set -uo pipefail
list=$__{1:?usage: checkhosts.sh FILE}
results=$(grep -v '^#' "$list" | xargs -P 8 -I{} sh -c \
    'if timeout 5 curl -fsS -o /dev/null "http://$1/" 2>/dev/null; then echo "OK $1"; else echo "DOWN $1 (exit $?)"; fi' _ {})
total=$(printf '%s\n' "$results" | grep -c .)
down=$(printf '%s\n' "$results" | grep '^DOWN' || true)
if [ -z "$down" ]; then
    echo "كله شغال ($total)"
    exit 0
fi
printf '%s\n' "$down" | sort
echo "واقع: $(printf '%s\n' "$down" | grep -c .) من $total"
exit 1
~~~

في المعمل: ٣ سيرفرات [[python3 -m http.server]] على [[8611]] لـ [[8613]] (١٨ سطر)، وبورت [[8619]] مقفول، و [[8620]] سيرفر بيقبل الاتصال ومبيردش خالص ([[slow.py]]):

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU findutils xargs، timeout من coreutils 9.4، curl 8.5، يوزر sara)
$ wc -l < hosts.txt; sort hosts.txt | uniq -c
20
      6 127.0.0.1:8611
      6 127.0.0.1:8612
      6 127.0.0.1:8613
      1 127.0.0.1:8619
      1 127.0.0.1:8620
$ time ./checkhosts.sh hosts.txt; echo "exit=$?"
DOWN 127.0.0.1:8619 (exit 7)
DOWN 127.0.0.1:8620 (exit 124)
واقع: 2 من 20

real	0m5.041s
user	0m0.083s
sys	0m0.101s
exit=1
$ time ./checkhosts.sh good.txt; echo "exit=$?"
كله شغال (18)

real	0m0.041s
user	0m0.075s
sys	0m0.087s
exit=0
~~~

**هتشوف إيه:** ٢٠ host خلصوا في 5.04 ثانية، يعني وقت أبطأ واحد (اللي بيعلّق واتقفل بعد ٥ ثواني). المقفول خرج بـ 7 (curl: مقدرش يتصل)، والمعلّق بـ 124 (الكود اللي [[timeout]] بيرجّعه لما يقتل). والكود 1. ومن غير الاتنين: «كله شغال (18)» في 0.041 ثانية وكود 0.

**التصميم وليه:**
- **[[xargs -P 8 -I{}]]:** ٨ في نفس الوقت بالكتير. من غير [[-P]] كانوا هيتفحصوا واحد ورا التاني.
- **[[sh -c '...' _ {}]]:** اسم الـ host بيدخل كـ [[$1]] ومش جوه نص السكربت. لو كتبته [[sh -c "curl http://{}/"]] وفي الملف سطر فيه [[;]] أو [[$( )]]، هيتنفذ كأمر.
- **[[timeout 5 curl]]:** الاتصال بـ [[8620]] نجح والسيرفر مبيردش، و curl مالوش حد للوقت الكلي لوحده (حسب man curl: من غير [[--max-time]] مفيش حد)، فمن غير [[timeout]] السكربت كله كان هيعلّق.
- **[[else echo "DOWN $1 (exit $?)"]]:** جوه [[else]]، [[$?]] لسه كود الشرط (يعني كود [[timeout]] أو [[curl]])، فبيقولك ليه وقع.
- **النتايج في متغير وبعدين [[sort]]:** الـ ٨ بيخلصوا بأي ترتيب، فالتقرير بيترتّب في الآخر. و [[grep -c .]] بيعد السطور اللي مش فاضية.
- **[[grep -v '^#']]:** سطور الكومنت في الملف متتفحصش.

**الغلطة الشائعة:** تطبع النتيجة من جوه كل [[sh -c]] على طول من غير ما تجمعها وترتّبها. مع [[-P]] السطور بتطلع بترتيب اللي خلص الأول. نفس الأرقام من ١ لـ ٨، كل واحد بيستنى وقت عشوائي صغير، تلات مرات:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU findutils xargs، يوزر sara)
$ for run in 1 2 3; do seq 1 8 | xargs -P 8 -I{} sh -c 'sleep 0.$(shuf -i 1-9 -n 1); echo $1' _ {} | tr '\n' ' '; echo; done
7 2 1 4 5 3 8 6 
5 6 4 8 2 7 1 3 
2 5 1 7 6 4 3 8 
~~~

كل مرة ترتيب، فالتقرير صعب تقارنه بالمرة اللي فاتت. وتنسى إن [[xargs]] نفسه بيرجّع 123 لو أي أمر فشل (تمرين درس «xargs -P و wait -n»)، فهنا [[sh -c]] بيرجّع 0 دايمًا والقرار في الآخر بعدد الـ DOWN.` },
        { lvl: 'كبير', t: R`سكربت تجهيز سيرفر`, what: R`[[setup.sh]] بيرفع نفسه بـ sudo لو مش root، ويطلب باسورد قاعدة البيانات بـ [[read -rs]] ويكتبه في [[.env]] بصلاحيات 600، ويقفل نفسه بـ [[flock]] عشان ميتشغّلش مرتين، وكل خطوة بتعدّي لو متعملة قبل كده. من دروس ١ و ٢ و ٥.`, done: R`تشغيلتين في نفس الوقت: التانية بتطبع «شغال بالفعل» وتخرج. و [[stat -c %a .env]] بيطبع 600. والباسورد مش في [[history]] ولا في [[ps]]. وتشغيله مرة تانية بعد ما خلص مبيغيّرش حاجة.`, ext: R`زوّد [[--dry-run]] بيطبع كل خطوة كانت هتتعمل من غير ما يغيّر حاجة، ولوج في [[/var/log/setup.log]] بالوقت، و [[timeout]] على أي تحميل من الشبكة.`, sol: R`~~~bash setup.sh
#!/usr/bin/env bash
# setup.sh: prepare the box for myapp. Re-runs itself with sudo, asks for the DB password,
# locks itself, and every step skips when it is already done.
set -euo pipefail

if [ "$EUID" -ne 0 ]; then
    exec sudo -- "$0" "$@"
fi

exec 9>/run/lock/setup.lock
flock -n 9 || { echo "setup.sh: شغال بالفعل (pid تاني ماسك القفل)" >&2; exit 1; }

APP=/srv/myapp
step() { printf '%-28s %s\n' "$1" "$2"; }

if id myapp >/dev/null 2>&1; then
    step "يوزر myapp" "موجود، عدّيت"
else
    useradd --system --home-dir "$APP" --shell /usr/sbin/nologin myapp
    step "يوزر myapp" "اتعمل"
fi

if [ -d "$APP" ]; then
    step "فولدر $APP" "موجود، عدّيت"
else
    install -d -m 750 -o myapp -g myapp "$APP"
    step "فولدر $APP" "اتعمل"
fi

if [ -f "$APP/.env" ]; then
    step ".env" "موجود، عدّيت (مش هسأل تاني)"
else
    read -rsp "DB password: " DB_PASS; echo >&2
    [ -n "$DB_PASS" ] || { echo "setup.sh: الباسورد فاضي" >&2; exit 1; }
    ( umask 077; printf 'DB_PASS=%s\n' "$DB_PASS" > "$APP/.env" )
    chown myapp:myapp "$APP/.env"
    unset DB_PASS
    step ".env" "اتكتب (600)"
fi

echo "خلص"
~~~

sara يوزر عادي وبيدخل باسورده لـ sudo. أول تشغيلة على جهاز نضيف، وبعدين القفل ماسكه برنامج تاني ([[sudo -b flock ... sleep 3]] بيمثّل setup شغال)، وبعدين تشغيلة تانية بعد ما كله خلص:

~~~text اتشغّل فعلًا (ubuntu:24.04، sudo 1.9.15p5، flock من util-linux 2.39.3، يوزر sara)
$ printf 'db-pass-7\n' | ./setup.sh; echo "exit=$?"
يوزر myapp               اتعمل
فولدر /srv/myapp        اتعمل

.env                         اتكتب (600)
خلص
exit=0
$ sudo stat -c "%a %U %n" /srv/myapp/.env; sudo cat /srv/myapp/.env
600 myapp /srv/myapp/.env
DB_PASS=db-pass-7
$ sudo -b flock /run/lock/setup.lock sleep 3; sleep 0.3; ./setup.sh; echo "exit=$?"
setup.sh: شغال بالفعل (pid تاني ماسك القفل)
exit=1
$ ./setup.sh; echo "exit=$?"
يوزر myapp               موجود، عدّيت
فولدر /srv/myapp        موجود، عدّيت
.env                         موجود، عدّيت (مش هسأل تاني)
خلص
exit=0
$ sudo stat -c "%a %U %n" /srv/myapp/.env; sudo cat /srv/myapp/.env
600 myapp /srv/myapp/.env
DB_PASS=db-pass-7
~~~

**هتشوف إيه:** أول مرة اليوزر والفولدر و [[.env]] اتعملوا، و [[.env]] بـ 600 وصاحبه [[myapp]]. والقفل ممسوك: «شغال بالفعل» وكود 1. وتالت مرة كل خطوة «موجود، عدّيت» ومسألش عن الباسورد، والملف زي ما هو.

**كل جزء بيعمل إيه:**
- **[[exec sudo -- "$0" "$@"]]:** لو مش root، السكربت بيستبدل نفسه بنفسه تحت sudo بنفس الـ arguments. stdin بيعدّي، فالباسورد اللي جاي من [[printf |]] وصل لـ [[read]].
- **[[exec 9>/run/lock/setup.lock]] و [[flock -n 9]]:** القفل بعد الرفع، في فولدر بتاع root بيتمسح مع الريستارت. [[-n]] = لو حد ماسكه اخرج على طول برسالة.
- **كل خطوة بـ [[if]]:** [[id myapp]]، [[-d]]، [[-f]]. اللي اتعمل قبل كده بيتعدّى، فتشغيله ١٠ مرات زي مرة.
- **[[read -rsp]]:** [[-s]] الكتابة متظهرش، و [[-p]] السؤال. السؤال مظهرش في المعمل لأن bash بيطبعه بس لو الإدخال من ترمنال (bash manual)، والسطر الفاضي هو [[echo >&2]] اللي بعده.
- **[[( umask 077; printf ... > "$APP/.env" )]]:** الملف بيتعمل بـ 600 من أول لحظة. و [[umask]] جوه [[( )]] فمبيأثرش على باقي السكربت.
- **[[unset DB_PASS]]:** الباسورد ميفضلش في الذاكرة لباقي الخطوات.

**الباسورد مش في [[history]] ولا [[ps]]:** بيتكتب عند السؤال، مش جزء من الأمر، فـ [[history]] بيسجّل [[./setup.sh]] بس. و [[ps]] بيعرض الـ arguments بس، واللي جاي من stdin مبيظهرش فيه (اتشاف فعلًا في مشروع «شوف الباسورد بيتسرّب بعينك»: نسخة [[read]] ملقاش فيها غير سطر الـ grep). وفي المعمل [[printf]] أمر جوه bash نفسه (builtin)، فمفيش عملية جديدة الباسورد في الـ arguments بتاعتها.

**الغلطة الشائعة:** تكتب [[echo "DB_PASS=$p" > .env]] وبعدين [[chmod 600 .env]]. بين السطرين الملف بيتعمل بالـ umask العادي:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر sara)
$ umask; echo "DB_PASS=db-pass-7" > .env; stat -c "%a %n" .env; chmod 600 .env; stat -c "%a %n" .env
0022
644 .env
600 .env
$ rm .env; ( umask 077; echo "DB_PASS=db-pass-7" > .env ); stat -c "%a %n" .env; umask
600 .env
0022
~~~

بالـ umask العادي [[0022]] الملف اتعمل 644، يعني أي يوزر يقدر يقراه لحد ما [[chmod]] يشتغل. و [[umask 077]] جوه [[( )]] عمله 600 من أول لحظة، والـ umask برا فضل [[0022]].` },
        { lvl: 'كبير', t: R`نشر بأمان`, what: R`خد [[deploy.sh]] من «مشروع ٢» وزوّد عليه: قفل [[flock -w 60]]، و [[retry]] حوالين الـ health check، و [[timeout]] على كل خطوة شبكة، ورجوع للنسخة القديمة لو الـ health check فشل.`, done: R`لو السيرفر الجديد مردّش ٣ مرات، النشر بيرجع للنسخة القديمة لوحده والموقع فضل بيرد طول الوقت (بس عرض النسخة الجديدة لحد ما الفحص خلص، حوالي ٣ ثواني في المعمل). تشغيلتين مع بعض: واحدة بتستنى أو بتقف برسالة. وخطوة شبكة علّقت بتتقفل بالـ timeout ومبتعلّقش السكربت.`, ext: R`خليه ينشر على أكتر من سيرفر بالتوازي بـ [[xargs -P]] (درس ٣)، ويقف على أول سيرفر فشل فيه الـ health check قبل ما يكمّل على الباقي.`, sol: R`الإضافة على [[deploy.sh]] من «مشروع ٢»، بالظبط زي ما [[diff]] طلّعها، والتشغيلة كلها مرة واحدة:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، curl 8.5، timeout من coreutils 9.4، flock من util-linux، يوزر sara)
$ diff deploy.sh deploy-safe.sh
2c2
< # deploy.sh: releases + a current link, build in a hidden temp folder, check before and after, rollback, prune
---
> # deploy-safe.sh: deploy.sh + a waiting lock, a real HTTP check with timeout and retry, rollback when it fails
9a10,11
> HEALTH_URL=$__{HEALTH_URL:-}      # e.g. http://127.0.0.1:8075/health; empty = no HTTP check
> LOCK_WAIT=$__{LOCK_WAIT:-60}
58a61,76
> retry() {   # retry MAX DELAY CMD...: the delay doubles after every failed try
>     local max=$1 delay=$2 n=1
>     shift 2
>     until "$@"; do
>         if [ "$n" -ge "$max" ]; then log "فشل بعد $n محاولات: $*"; return 1; fi
>         log "محاولة $n فشلت، هستنى $__{delay}s"
>         sleep "$delay"
>         n=$((n + 1)); delay=$((delay * 2))
>     done
> }
> 
> http_ok() {   # the running site answers HEALTH_URL (each try capped at 5s)
>     [ -n "$HEALTH_URL" ] || return 0
>     retry 3 1 timeout 5 curl -fsS -o /dev/null "$HEALTH_URL"
> }
> 
93c111
<     if ! health "$APP_DIR/current"; then
---
>     if ! health "$APP_DIR/current" || ! http_ok; then
153a172,180
> 
> if [ "$cmd" = deploy ] || [ "$cmd" = rollback ] || [ "$cmd" = prune ]; then
>     mkdir -p "$APP_DIR"
>     exec 9>"$APP_DIR/.deploy.lock"
>     if ! flock -n 9; then
>         log "فيه نشر شغال، هستنى لحد $LOCK_WAIT ثانية"
>         flock -w "$LOCK_WAIT" 9 || die "النشر التاني لسه شغال بعد $LOCK_WAIT ثانية"
>     fi
> fi
$ curl -s http://127.0.0.1:8075/
version v1
$ HEALTH_URL=http://127.0.0.1:8075/health ./deploy-safe.sh deploy -s broken -d $A; echo "exit=$?"
02:03:53  ببني في /home/sara/lab/p5/app/releases/.tmp-nk2VhD
curl: (22) The requested URL returned error: 404
02:03:54  محاولة 1 فشلت، هستنى 1s
curl: (22) The requested URL returned error: 404
02:03:55  محاولة 2 فشلت، هستنى 2s
curl: (22) The requested URL returned error: 404
02:03:57  فشل بعد 3 محاولات: timeout 5 curl -fsS -o /dev/null http://127.0.0.1:8075/health
02:03:57  الفحص بعد التبديل فشل، برجّع
02:03:57  خرج بالكود 1
exit=1
$ sort seen.txt | uniq -c
     11 version broken
     15 version v1
$ curl -s http://127.0.0.1:8075/; ./deploy-safe.sh list -d $A
version v1
20261224-020349 *
20261224-020353
العدد: 2
~~~

في المعمل [[python3 -m http.server]] على [[8075]] بيعرض [[current]]. النسخة [[broken]] فيها [[app.sh]] بيعدّي الـ selftest، بس مفيهاش ملف [[health]]. ولوب في الخلفية كان بيسأل الموقع كل ربع ثانية وبيحط الرد في [[seen.txt]].

**هتشوف إيه:** [[curl]] أخد 404 تلات مرات، والاستنى بين المحاولات اتضاعف (1 وبعدين 2)، وبعدين رجوع وكود 1. الموقع رجع [[version v1]]، والنسخة المكسورة لسه في [[releases]] بس من غير نجمة.

وبعدين نشر تاني والقفل ماسكه حد (مرة بيستنى ٦٠ ثانية ومرة بـ [[LOCK_WAIT=1]])، وفحص لسيرفر معلّق:

~~~text اتشغّل فعلًا (نفس المعمل)
$ flock $A/.deploy.lock sleep 3 & sleep 0.3; time HEALTH_URL=http://127.0.0.1:8075/health ./deploy-safe.sh deploy -s v2 -d $A; echo "exit=$?"; wait
02:04:01  فيه نشر شغال، هستنى لحد 60 ثانية
02:04:04  ببني في /home/sara/lab/p5/app/releases/.tmp-MFbCy2
02:04:04  اتنشرت 20261224-020401

real	0m2.746s
user	0m0.017s
sys	0m0.019s
exit=0
$ curl -s http://127.0.0.1:8075/
version v2
$ flock $A/.deploy.lock sleep 3 & sleep 0.3; LOCK_WAIT=1 ./deploy-safe.sh deploy -s v1 -d $A; echo "exit=$?"; wait
02:04:04  فيه نشر شغال، هستنى لحد 1 ثانية
02:04:05  خطأ: النشر التاني لسه شغال بعد 1 ثانية
02:04:05  خرج بالكود 1
exit=1
~~~

~~~text اتشغّل فعلًا (نفس المعمل)
$ time HEALTH_URL=http://127.0.0.1:8620/health ./deploy-safe.sh deploy -s v2 -d $A; echo "exit=$?"
02:04:08  ببني في /home/sara/lab/p5/app/releases/.tmp-YAq5Bd
02:04:13  محاولة 1 فشلت، هستنى 1s
02:04:19  محاولة 2 فشلت، هستنى 2s
02:04:26  فشل بعد 3 محاولات: timeout 5 curl -fsS -o /dev/null http://127.0.0.1:8620/health
02:04:26  الفحص بعد التبديل فشل، برجّع
02:04:26  خرج بالكود 1

real	0m18.058s
user	0m0.027s
sys	0m0.032s
exit=1
$ curl -s http://127.0.0.1:8075/
version v2
~~~

**كل جزء بيعمل إيه:**
- **[[retry MAX DELAY CMD...]]:** [[until "$@"]] بيجرّب الأمر لحد ما ينجح، وكل فشل بيستنى [[delay]] ويضاعفها. بعد [[max]] مرات يرجّع 1. الأمر بيدخل كـ [[$@]] من غير [[eval]]، فالـ URL مبيتفسّرش.
- **[[timeout 5 curl -fsS]]:** [[-f]] يخلي 404 فشل (من غيره curl بيرجّع 0 لأي رد). و [[timeout 5]] بيقفل كل محاولة. مع السيرفر المعلّق: ٣ مرات × ٥ ثواني + ١ + ٢ استنى = 18 ثانية، ومخدش أكتر من كده.
- **[[|| ! http_ok]]:** الفحص بعد التبديل بقى اتنين: الـ selftest القديم والرد الحقيقي من الموقع. أي واحد يفشل = رجوع.
- **القفل:** [[flock -n]] الأول عشان لو فاضي ميطبعش حاجة. لو ممسوك يطبع «هستنى» و [[flock -w]] يستنى. في المعمل القفل كان ممسوك ٣ ثواني، فالنشر استنى حوالي 2.75 ثانية ونشر v2. و [[LOCK_WAIT=1]] وقف بعد ثانية برسالة وكود 1.
- **القفل بعد ما [[cmd]] يتعرف:** [[list]] بيشتغل وقت النشر عادي.

**الغلطة الشائعة:** تفتكر إن الرجوع معناه إن محدش شاف المكسور. [[seen.txt]] بيقول إن الموقع رد بـ [[version broken]] مرات كتير (حوالي ٣ ثواني، وقت المحاولات) قبل الرجوع. الفحص بعد التبديل بيقلّل الضرر بس مبيمنعوش. عشان محدش يشوفه خالص، افحص النسخة الجديدة على بورت جانبي **قبل** التبديل (blue-green من «مشروع ٢»).` },
        { lvl: 'فكرة', t: R`سكربت cron بتاعك بمستوى سيرفر`, what: R`اختار شغلانة حقيقية بتتعمل عندك بشكل دوري (باك أب، أو مزامنة فولدر، أو تقرير، أو تنضيف) وخليها سكربت محترم بكل اللي في الوحدة: يرفع نفسه لو محتاج root، والأسرار من برا الـ arguments، والشغل المستقل بالتوازي بحد أقصى، و [[timeout]] و retry على أي شبكة، و [[flock]] جوه السكربت، وفي الآخر [[diff]] أو [[comm]] بيقولك اتغيّر إيه من آخر تشغيلة. انت اللي تختار الشغلانة.`, done: R`اشتغل من cron أسبوع من غير ما تتدخل، وتشغيلتين فوق بعض عمرهم ما اشتغلوا مع بعض، و [[ps]] و [[history]] واللوج مفيهمش أي سر، وكل تشغيلة سطر في اللوج فيه «اتغيّر إيه».`, ext: R`حوّله لـ systemd timer بدل cron، وزوّد إشعار بس لما حاجة تفشل أو تتغيّر، وحطه على GitHub بـ README بيشرح كل خيار.`, sol: R`مثال واحد بس من شغلانة ممكن تختارها: باك أب لفولدر ملاحظات كل ليلة، وبينغ لعنوان بيتأكد إن الجهاز عايش بتوكن سري، وسطر في اللوج بـ «اتضاف كام واتشال كام» من آخر مرة:

~~~bash nightly.sh
#!/usr/bin/env bash
# nightly.sh: back up ~/notes, ping a health URL with a token from a file, log what changed since last run
set -euo pipefail

SRC=$HOME/notes
DST=$HOME/backups
STATE=$HOME/.local/state/nightly
LOG=$STATE/nightly.log
TOKEN_FILE=$HOME/.config/nightly/token
PING=$__{PING_URL:-http://127.0.0.1:8099/ping}
mkdir -p "$DST" "$STATE"

exec 9>"$STATE/lock"
flock -n 9 || { echo "$(date '+%F %T') skipped: another run holds the lock" >> "$LOG"; exit 0; }

retry() {   # retry MAX CMD...: 1s, 2s, 4s between tries
    local max=$1 n=1 delay=1; shift
    until "$@"; do
        [ "$n" -ge "$max" ] && return 1
        sleep "$delay"; n=$((n + 1)); delay=$((delay * 2))
    done
}

# what changed since the last run (names only)
find "$SRC" -type f -printf '%P\n' | sort > "$STATE/now.list"
touch "$STATE/last.list"
added=$(comm -13 "$STATE/last.list" "$STATE/now.list" | wc -l)
removed=$(comm -23 "$STATE/last.list" "$STATE/now.list" | wc -l)

out="$DST/notes-$(date +%Y%m%d-%H%M%S).tar.gz"
tar -czf "$out" -C "$SRC" .
mv "$STATE/now.list" "$STATE/last.list"

# the token never goes on the command line: curl reads it from a here-made config on a pipe
ping="ok"
retry 3 timeout 5 curl -fsS -o /dev/null -K <(printf 'header = "X-Token: %s"\n' "$(cat "$TOKEN_FILE")") "$PING" || ping="failed"

echo "$(date '+%F %T') backup=$(basename "$out") added=$added removed=$removed ping=$ping" >> "$LOG"
~~~

في المعمل [[ping.py]] على [[8099]] بيرد 200 بس لو التوكن صح وبيكتب «token-ok» أو «token-bad». وبعدين السكربت اتحط في cron كل دقيقة واستنينا دقيقتين:

~~~text اتشغّل فعلًا (ubuntu:24.04، cron 3.0، bash 5.2.21، يوزر sara)
$ stat -c "%a %n" ~/.config/nightly/token
600 /home/sara/.config/nightly/token
$ ./nightly.sh; echo "exit=$?"; cat ~/.local/state/nightly/nightly.log
exit=0
2026-12-24 02:00:35 backup=notes-20261224-020035.tar.gz added=2 removed=0 ping=ok
$ (crontab -l 2>/dev/null; echo "* * * * * $HOME/lab/p6/nightly.sh") | crontab - && crontab -l
* * * * * /home/sara/lab/p6/nightly.sh
$ cat ~/.local/state/nightly/nightly.log
2026-12-24 02:00:35 backup=notes-20261224-020035.tar.gz added=2 removed=0 ping=ok
2026-12-24 02:01:02 backup=notes-20261224-020102.tar.gz added=1 removed=0 ping=ok
2026-12-24 02:02:01 backup=notes-20261224-020201.tar.gz added=0 removed=0 ping=ok
$ flock ~/.local/state/nightly/lock sleep 3 & sleep 0.3; ./nightly.sh; echo "exit=$?"; wait; tail -1 ~/.local/state/nightly/nightly.log
exit=0
2026-12-24 02:02:40 skipped: another run holds the lock
$ cat ~/lab/p6/ping.log
ping token-ok
ping token-ok
ping token-ok
$ grep -c tok-123 ~/.local/state/nightly/nightly.log; ls ~/backups | wc -l
0
3
~~~

**هتشوف إيه:** ملف التوكن 600. أول تشغيلة بإيدك: [[added=2]] (الملفين الموجودين). cron شغّله في أول الدقيقتين اللي بعدها ([[02:01:02]] و [[02:02:01]]): [[added=1]] (الملف التالت اللي اتضاف) وبعدين [[added=0]]. والتشغيلة اللي جت والقفل ممسوك كتبت «skipped» وخرجت. السيرفر شاف التوكن صح ٣ مرات، والتوكن مش في اللوج ([[grep -c]] بيطبع 0)، و ٣ باك أبات.

**التصميم وليه:**
- **[[flock -n 9]] جوه السكربت:** لو الباك أب طوّل أكتر من الفترة بين التشغيلتين، التانية تكتب سطر وتخرج بـ 0 (مش فشل، فـ cron ميبعتش إيميل خطأ).
- **[[comm -13]] و [[comm -23]] على لستتين مترتبين:** آخر لستة محفوظة في [[last.list]]، واللستة الجديدة بتتحفظ بعد ما الباك أب ينجح بس.
- **التوكن من ملف لـ [[curl -K <( )]]:** الـ header بيتكتب في ملف config وهمي، فالتوكن مش في الـ arguments بتاعة [[curl]]. لو كتبته [[curl -H "X-Token: $(cat token)"]] هيبان في [[ps]] (درس «الأسرار في السكربت»).
- **[[retry 3 timeout 5 curl]]:** الشبكة ممكن تقع لحظة، فتلات محاولات بحد ٥ ثواني لكل واحدة. لو فشلت، [[ping=failed]] في اللوج والباك أب نفسه اتعمل.
- **كل المسارات كاملة بـ [[$HOME]]:** cron بيشغّل السكربت من فولدر تاني وببيئة صغيرة.

**الغلطة الشائعة:** تجرّب السكربت بإيدك وتفتكر إنه هيشتغل في cron بنفس الشكل. cron مفيهوش متغيراتك ولا [[PATH]] بتاعك (درس «cron للسكربت»)، فلازم تشوفه اشتغل من cron فعلًا (زي سطري [[02:01:02]] و [[02:02:01]] هنا) قبل ما تعتمد عليه.

**ابني بتاعك:** اختار الشغلانة اللي بتعملها بإيدك (مزامنة، تقرير، تنضيف). اكتب الأول إيه اللي لازم يحصل لو اشتغلت مرتين فوق بعض، ولو الشبكة وقعت، وفين السر. وبعدين ابنيها خطوة خطوة بنفس الترتيب: قفل، أسرار من ملف 600، [[timeout]] و retry، سطر لوج فيه «اتغيّر إيه». سيبها في cron وبص في اللوج كل يوم لحد ما أسبوع يعدّي من غير ما تتدخل.` },
      ],
      n: R`الحاجات اللي بتحتاجها لما السكربت يبقى بيتشغّل على سيرفر حقيقي: الصلاحيات، والأسرار، والتوازي، والوقت، والقفل، والمقارنة. وكل حاجة هنا اتشغّلت على أوبونتو 24.04 جوه Docker، كـ root وكيوزر عادي ليه sudo`,
      items: [
        {
          cmd: "exec sudo و sudo -v",
          title: "السكربت يعرف هو root ولا لأ، ويرفع نفسه، ويطلب الباسورد مرة واحدة",
          learn: R`تعرف السكربت شغال كـ root ولا لأ، وتخليه يعيد تشغيل نفسه بـ sudo بنفس الـ arguments، وتتحكم في كاش الباسورد بـ [[-v]] و [[-n]] و [[-k]].`,
          out: R`سكربت تجهيز أو صيانة بيشتغل صح سواء كتبت [[./setup.sh]] أو [[sudo ./setup.sh]]، ومبيسألش عن الباسورد عشر مرات.`,
          use: {
            prog: R`نفس الفكرة اللي في PowerShell («شغّل كـ Administrator» من جوه السكربت) وفي أي installer بيطلب صلاحيات: افحص الأول، ولو ناقص اطلب، ومتطلبش أكتر من اللازم.`,
            net: R`على السيرفر أغلب سكربتات التجهيز محتاجة root (تسطيب، وإعدادات في [[/etc]]، وخدمات). ولو حد شغّلها من غير sudo، الأحسن ترفع نفسها من أول سطر بدل ما تفشل في نص الطريق وتسيب السيرفر نص متظبط.`,
            cs: R`كل بروسس ليه UID حقيقي (مين شغّله) و effective UID (بصلاحيات مين بيشتغل). [[sudo]] بيشغّل البرنامج بـ EUID صفر، و [[$EUID]] في bash هو الرقم ده.`,
          },
          desc: R`سكربت محتاج root كله (تسطيب، أو إعداد في [[/etc]]) بيفحص في أوله: [[$EUID]] صفر؟ لو لأ، بيعمل [[exec sudo -- "$0" "$@"]]: يعني «شغّلني تاني من الأول بـ sudo، بنفس الـ arguments بالظبط، ومكان البروسس ده». وجوه النسخة الـ root، [[$SUDO_USER]] بيقولك مين اليوزر اللي طلب.

ولو السكربت يوزر عادي ومحتاج sudo في كذا خطوة، [[sudo -v]] في الأول بيطلب الباسورد مرة ويحفظه في كاش (١٥ دقيقة افتراضيًا)، و [[sudo -n]] بيجرّب من غير ما يسأل، و [[sudo -k]] بيمسح الكاش.

الدروس اللي قبل كده: «sudo» (ليه [[sudo echo x > ملف]] مبتشتغلش والحل [[| sudo tee]]، و [[sudo !!]])، و «su - و sudo -i» (الفرق بين [[sudo -i]] و [[sudo -s]] و [[su -]])، و «visudo و sudoers.d» (القواعد و [[NOPASSWD]]). هنا الحاجات اللي بتحتاجها **جوه سكربت**.`,
          example: R`#!/usr/bin/env bash
if [ "$EUID" -ne 0 ]; then
  echo "محتاج root، هشغّل نفسي تاني بـ sudo" >&2
  exec sudo --preserve-env=APP_ENV -- "$0" "$@"
fi
echo "شغال كـ $(whoami)، واللي شغّلني: $SUDO_USER، و APP_ENV=$APP_ENV، والـ args: $*"
# في الترمنال (مش جوه السكربت):
sudo -v
sudo -n true && echo "الباسورد لسه في الكاش"
sudo -k
sudo -n true || echo "الكاش اتمسح"`,
          lines: [
            R`[[$EUID]] (Effective User ID) متغير bash فيه رقم اليوزر اللي السكربت شغال بصلاحياته، و root رقمه دايمًا 0. و [[-ne]] (not equal) مقارنة أرقام. فالشرط معناه «لو مش root». ولو السكربت بـ [[sh]] مش bash استخدم [[$(id -u)]] بدل [[$EUID]] لأنه مش موجود هناك.`,
            R`رسالة للي شغّل السكربت عشان يفهم ليه هيتسأل عن باسورد. على stderr ([[>&2]]) عشان متختلطش بناتج السكربت لو حد بيحوّله لملف.`,
            R`[[exec]] بيستبدل البروسس الحالي بالأمر ده، فالنسخة العادية **بتختفي** ومش بتكمّل باقي السكربت. و [[sudo]] بيشغّل السكربت نفسه ([[$0]] = اسمه زي ما اتكتب) بنفس الـ arguments ([[$@]] بين تنصيص، فكل واحد بيفضل في مكانه حتى لو فيه مسافة). و [[--preserve-env=APP_ENV]] بيعدّي المتغير ده بس لأن sudo بيمسح معظم المتغيرات، و [[--]] بيقول لـ sudo «خلصت الخيارات بتاعتك» عشان أي حاجة بعدها متتفهمش خيار.`,
            R`[[fi]] بتقفل الـ [[if]]. من السطر اللي جاي، السكربت متأكد إنه شغال كـ root: إما اتشغّل بـ sudo من الأول، أو رجع من الـ [[exec]].`,
            R`[[whoami]] بيطبع اسم اليوزر الفعّال (هيطلع [[root]])، و [[$SUDO_USER]] متغير sudo بيحطه فيه اسم اليوزر الأصلي اللي كتب الأمر، مفيد لو عايز تعمل [[chown]] لملفات ترجع لصاحبها. و [[$*]] كل الـ arguments في نص واحد للطباعة.`,
            R`[[sudo -v]] (validate) مبيشغّلش أي أمر: بيطلب الباسورد لو الكاش فاضي، وبيجدّد مدة الكاش لو موجود. فتحطه أول سكربت فيه كذا خطوة sudo، واليوزر يكتب الباسورد مرة في الأول بدل ما يتسأل في نص الشغل وهو مش قاعد.`,
            R`[[sudo -n]] (non-interactive) معناها «متسألش عن باسورد أبدًا»: لو الكاش موجود ينفّذ، ولو مش موجود يفشل على طول بـ [[sudo: a password is required]]. و [[true]] أمر مبيعملش حاجة ونجاحه مضمون، فالسطر كله سؤال: «أقدر أستخدم sudo دلوقتي من غير باسورد؟».`,
            R`[[sudo -k]] (kill) بيمسح الكاش، فأي [[sudo]] بعده هيسأل تاني. مفيد في آخر سكربت حساس، أو قبل ما تقوم من قدام الجهاز وهو مفتوح.`,
            R`نفس سؤال [[sudo -n true]]، بس بعد [[-k]] فهيفشل، و [[||]] بتنفّذ اللي بعدها لما اللي قبلها يفشل، فيطبع إن الكاش اتمسح.`,
          ],
          try: R`احفظ أول ٦ سطور في [[fix-perms.sh]] واعمله [[chmod +x]]. شغّله كيوزر عادي بـ [[APP_ENV=prod ./fix-perms.sh "a b" c]] وشوف الـ args و [[SUDO_USER]]. وبعدين جرّب [[bash fix-perms.sh]] بعد ما تشيل الـ [[+x]] وشوف إيه اللي بيحصل.`,
          practice: [
            { lvl: 'سريع', t: R`كيوزر عادي ليه sudo: [[sudo -k]] وبعدها [[sudo -n true; echo $?]]، وبعدين [[sudo -v]] وكرّر.`, done: R`بعد [[-k]] طبع [[sudo: a password is required]] و [[echo $?]] طبع 1 من غير ما يسألك. وبعد [[sudo -v]] (والباسورد) نفس الأمر طبع 0 من غير أي رسالة.`, sol: R`اليوزر هنا [[sara]]، في جروب [[sudo]] وبيتسأل عن الباسورد. المعمل مفيهوش ترمنال حقيقي، فالباسورد بيتبعت بـ [[-S]] (من stdin) و [[-p ""]] بيشيل سطر السؤال. في ترمنالك اكتب [[sudo -v]] بس وهيسألك:

~~~text اتشغّل فعلًا (ubuntu:24.04، sudo 1.9.15p5، يوزر sara)
$ sudo --version | head -1; timeout --version | head -1; flock --version; bash --version | head -1
Sudo version 1.9.15p5
timeout (GNU coreutils) 9.4
flock from util-linux 2.39.3
GNU bash, version 5.2.21(1)-release (x86_64-pc-linux-gnu)
$ sudo -k
$ sudo -n true; echo "exit=$?"
sudo: a password is required
exit=1
$ sudo -S -p "" -v <<< "$LAB_PASS"; echo "exit=$?"
exit=0
$ sudo -n true; echo "exit=$?"
exit=0
~~~

**ليه كده:**
- [[sudo -k]] بيمسح الكاش، فالمرة الجاية لازم باسورد.
- [[sudo -n]] = non-interactive: لو محتاج باسورد ميسألش، يطبع [[a password is required]] ويرجّع 1 على طول. وده اللي سكربت أو cron محتاجه بدل ما يعلّق مستني حد يكتب.
- [[sudo -v]] بيجدّد الكاش من غير ما يشغّل أمر. بعدها [[sudo -n true]] رجّع 0 بصمت، يعني أي [[sudo]] في الدقايق الجاية (١٥ دقيقة افتراضيًا، حسب [[timestamp_timeout]] في [[man sudoers]]؛ المدة نفسها متقاستش هنا) مش هيسأل.

**الغلطة الشائعة:** تحط [[sudo]] جوه سكربت هيشتغل من cron أو CI وتنسى إن مفيش حد يكتب الباسورد. السكربت هيعلّق، أو يقع بالرسالة اللي في مثال الدرس ([[a terminal is required to read the password]]). اعمل [[sudo -n true || { echo "محتاج sudo من غير باسورد"; exit 1; }]] في الأول.` },
            { lvl: 'تطبيق', t: R`على جهاز تجربة جرّب [[sudo echo "port=8080" > /etc/myapp.conf]]، وبعدين اكتبه صح بـ [[echo "port=8080" | sudo tee /etc/myapp.conf >/dev/null]].`, done: R`الأولى طبعت [[Permission denied]] و [[echo $?]] طبع 1، لأن الـ [[>]] بيعمله الشيل بتاعك انت قبل sudo. التانية نجحت و [[ls -l /etc/myapp.conf]] بيبيّن إن صاحبه [[root]].`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر sara وكاش sudo متجدّد)
$ sudo echo "port=8080" > /etc/myapp.conf; echo "exit=$?"
environment: line 1: /etc/myapp.conf: Permission denied
exit=1
$ echo "port=8080" | sudo tee /etc/myapp.conf >/dev/null; echo "exit=$?"
exit=0
$ stat -c "%U %a %n" /etc/myapp.conf; cat /etc/myapp.conf
root 644 /etc/myapp.conf
port=8080
$ sudo sh -c 'echo "workers=4" >> /etc/myapp.conf'; cat /etc/myapp.conf
port=8080
workers=4
~~~

**ليه كده:**
- في [[sudo echo "port=8080" > /etc/myapp.conf]]، الـ [[>]] بيعملها الشيل بتاعك (كـ [[sara]]) **قبل** ما [[sudo]] يشتغل. فتح الملف للكتابة في [[/etc]] اتمنع، و [[echo]] نفسه عمره ما اتشغّل. الرسالة جاية من الشيل ([[environment: line 1]]) مش من sudo.
- [[| sudo tee]]: [[tee]] هو اللي بيفتح الملف، وهو شغال كـ root. و [[>/dev/null]] عشان [[tee]] بيطبع اللي كتبه كمان.
- [[stat]] بيقول [[root 644]]: الملف اتعمل بيوزر root.
- [[sudo sh -c '... >> ...']] حل تاني: الشيل كله (والتوجيه معاه) شغال كـ root. و [[tee -a]] بيعمل نفس الإضافة.

**الغلطة الشائعة:** تعمل [[sudo tee]] من غير [[-a]] وانت عايز تزوّد سطر. [[tee]] لوحده بيفضّي الملف ويكتب من الأول، فالإعداد كله يروح ويفضل سطرك بس:

~~~text اتشغّل فعلًا (نفس المعمل)
$ printf "port=8080\nworkers=4\n" | sudo tee /etc/myapp.conf >/dev/null; echo "log=on" | sudo tee /etc/myapp.conf >/dev/null; cat /etc/myapp.conf
log=on
~~~` },
            { lvl: 'تحدي', t: R`سكربت بيرفض يشتغل من غير root برسالة وكود 1 (من غير ما يرفع نفسه)، وبيكتب تقرير في home اليوزر اللي طلبه ([[/home/$SUDO_USER/out.txt]])، وبعدين يرجّع ملكيته بـ [[chown "$SUDO_USER": ...]].`, done: R`[[./mk.sh; echo $?]] من غير sudo بيطبع رسالتك و 1. و [[sudo ./mk.sh]] بيعمل الملف، و [[ls -l ~/out.txt]] بيبيّن إن صاحبه انت مش [[root]]، فتقدر تعدّله من غير sudo.`, sol: R`~~~bash mk.sh
#!/usr/bin/env bash
# mk.sh: needs root (no self-elevation), writes a report into the home of the user who ran sudo
if [ "$EUID" -ne 0 ]; then
    echo "mk.sh: لازم يتشغّل بـ sudo: sudo $0" >&2
    exit 1
fi
if [ -z "$__{SUDO_USER:-}" ]; then
    echo "mk.sh: شغّله بـ sudo من يوزرك، مش من root على طول" >&2
    exit 1
fi
home=$(getent passwd "$SUDO_USER" | cut -d: -f6)
out="$home/out.txt"
printf 'تقرير اتعمل كـ %s لـ %s\n' "$(id -un)" "$SUDO_USER" > "$out"
chown "$SUDO_USER": "$out"
echo "اتكتب $out"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر sara)
$ ./mk.sh; echo "exit=$?"
mk.sh: لازم يتشغّل بـ sudo: sudo ./mk.sh
exit=1
$ sudo ./mk.sh; echo "exit=$?"
اتكتب /home/sara/out.txt
exit=0
$ stat -c "%U %a %n" ~/out.txt; cat ~/out.txt
sara 644 /home/sara/out.txt
تقرير اتعمل كـ root لـ sara
$ echo "سطر زيادة" >> ~/out.txt && echo "اتعدّل من غير sudo"
اتعدّل من غير sudo
$ sudo -i /home/sara/lab/sd2/mk.sh; echo "exit=$?"
اتكتب /home/sara/out.txt
exit=0
~~~

**ليه كده:**
- [[$EUID]] رقم اليوزر الفعلي. 0 = root. ومن غير sudo رجّع رسالة فيها الأمر الصح و 1.
- [[sudo]] بيحط [[SUDO_USER]] باسم اللي طلبه ([[sara]]). و [[getent passwd]] بيجيب الـ home الحقيقي بدل ما نفترض [[/home/$SUDO_USER]] (يوزرز السيستم ممكن يبقى الـ home بتاعهم في مكان تاني).
- الملف اتعمل كـ root، و [[chown "$SUDO_USER":]] رجّعه لـ [[sara]] (الـ [[:]] من غير جروب = الجروب الأساسي بتاعها). فـ [[sara]] عدّلته من غير sudo.
- حتى [[sudo -i]] (login shell كامل) [[SUDO_USER]] فيه نفس القيمة.

**الغلطة الشائعة:** تكتب في [[~/out.txt]] جوه السكربت. تحت sudo، [[~]] و [[$HOME]] بقوا [[/root]] (شوف تمرين «diff» لما قارنّا البيئة)، فالملف هيروح لـ root ومش هتلاقيه.` },
          ],
          sol: R`اتشغّل على أوبونتو 24.04 جوه Docker، كيوزر [[ali]] (رقمه 1001، وفي جروب sudo):

~~~text ./fix-perms.sh "a b" c
مش root (EUID=1001)، هرجع أشغّل نفسي بـ sudo
[sudo] password for ali:
شغال كـ root، EUID=0، args: a b c
SUDO_USER=ali
~~~

النسخة الـ root أخدت نفس الـ arguments، و [[SUDO_USER]] فيه [[ali]]. (الطباعة [[a b c]] لأن [[$*]] بيلزقهم بمسافة؛ جوه السكربت [[$1]] كان [["a b"]] كامل.)

وبعد ما شلت [[+x]] وشغّلته بـ [[bash fix-perms.sh]]:

~~~text
مش root (EUID=1001)، هرجع أشغّل نفسي بـ sudo
sudo: fix-perms.sh: command not found
exit=1
~~~

[[$0]] بقى [[fix-perms.sh]] من غير [[./]] ومن غير صلاحية تشغيل، فـ sudo دوّر عليه في الـ PATH وملقاهوش. الحل: [[exec sudo -- "$BASH" "$0" "$@"]]، يعني شغّل bash نفسه ([[$BASH]] مساره الكامل) وادّيله السكربت كملف يقراه، فمش محتاج [[+x]].`,
          solCode: R`chmod +x fix-perms.sh
APP_ENV=prod ./fix-perms.sh "a b" c
chmod -x fix-perms.sh; bash fix-perms.sh`,
          mac: ["both", R`نفس الكلام على الماك: [[$EUID]] و [[exec sudo]] و [[sudo -v]] و [[-n]] و [[-k]] و [[--preserve-env]] موجودين في sudo بتاع macOS، والكاش افتراضيًا ٥ دقايق مش ١٥. ده من الـ man page، مش متجرّب على ماك.`],
          flag: "script",
          deep: {
            why: R`سكربت تجهيز بيتشغّل من غير sudo بيقع في نص الطريق: الخطوة الأولى (تنزيل) نجحت، والتانية (الكتابة في [[/etc]]) فشلت، والسيرفر بقى نص متظبط. والحل العكسي، إنك تكتب [[sudo]] قدام كل سطر، بيخلي اليوزر يتسأل عن الباسورد في نص الشغل، ولو الكاش خلص وهو مش قاعد، السكربت يعلّق. الفحص في الأول بيحل الاتنين.`,
            how: R`[[$EUID]] متغير bash للقراية بس، جاي من النواة: جرّبت [[EUID=5]] ورد [[EUID: readonly variable]]. وفي [[sh]] (dash على أوبونتو) المتغير ده **مش موجود**، وده فخ اتجرّب كيوزر عادي:

~~~text sh -c 'if [ "$EUID" -ne 0 ]; then echo not-root; else echo "thinks root"; fi'
sh: 1: [: Illegal number:
thinks root
~~~

المقارنة وقعت بـ error، و [[if]] اعتبرها «لأ» فراح للـ [[else]]: السكربت **فاكر نفسه root** وهو مش root. عشان كده في [[#!/bin/sh]] استخدم [[$(id -u)]].

[[exec]] بيخلي النواة تحط برنامج جديد ([[sudo]]) مكان البروسس الحالي بنفس الـ PID، فمفيش «بعد» للنسخة العادية. ومن غير [[exec]] اتجرّب: السكربت اشتغل مرتين، مرة [[شغال كـ root]] ومرة بعدها [[شغال كـ ali]] و [[SUDO_USER]] فاضي.

و sudo بيمسح البيئة (إعداد [[env_reset]]، درس «visudo و sudoers.d») وبيحط [[USER=root]] و [[HOME=/root]]، وبيضيف [[SUDO_USER]] و [[SUDO_UID]] باليوزر الأصلي. وكاش الباسورد ملف timestamp لكل يوزر وكل ترمنال، مدته [[timestamp_timeout]] (١٥ دقيقة افتراضيًا على لينكس). [[-v]] بيجدّده، و [[-k]] بيلغيه، و [[-n]] بيستخدمه من غير ما يسأل أبدًا.`,
            when: R`سكربت تجهيز سيرفر أو تسطيب أدوات بيعمل حاجات كلها محتاجة root: ارفعه كله. سكربت أغلبه شغل عادي (build، git) وفيه خطوة أو اتنين محتاجين root: خليه يوزر عادي، و [[sudo -v]] في الأول، و [[sudo]] قدام الخطوات دي بس. وسكربت شغال من cron أو CI: [[sudo -n]] عشان يفشل بدل ما يعلّق مستني باسورد محدش هيكتبه.`,
            mistakes: R`تنسى [[exec]] فالسكربت يشتغل مرتين: مرة root ومرة يوزر عادي بعدها. تكتب [[$@]] من غير تنصيص فـ [["a b"]] يتقسم لاتنين. تشغّله بـ [[bash script.sh]] وهو مش executable فـ [[sudo]] ميلاقيهوش. تستخدم [[sudo -E]] «عشان المتغيرات تعدّي» فيعدّي كل حاجة حتى [[LD_PRELOAD]] لو مسموح. تفحص [[$USER]] بدل [[$EUID]]: [[USER]] متغير عادي أي حد يغيّره ([[USER=root ./script.sh]] بيعدّي الفحص وهو مش root)، و [[$EUID]] للقراية بس وجاي من النواة.`
          },
          teach: R`## الفكرة

السكربت بيسأل نفسه في أول سطر: «أنا root؟». لو لأ، بيعيد تشغيل نفسه بـ sudo ويختفي. ولو السكربت لازم يفضل يوزر عادي، بيطلب الباسورد مرة في الأول ويحافظ عليه. كل اللي تحت اتشغّل على أوبونتو 24.04 جوه Docker، كـ root وكيوزر اسمه [[sara]] في جروب sudo وليه باسورد.

---

## ١. أنا مين؟

~~~bash
id -u; echo "EUID=$EUID"; whoami
~~~

~~~text اتشغّل فعلًا: كـ root
$ sudo bash -c 'id -u; echo "EUID=$EUID"; whoami'
0
EUID=0
root
~~~

~~~text اتشغّل فعلًا: كـ sara
$ id -u; echo "EUID=$EUID"; whoami
1003
EUID=1003
sara
~~~

| الطريقة | بيطلّع | ملاحظة |
|---|---|---|
| [[id -u]] | الرقم الفعّال | شغال في أي شيل حتى [[sh]] |
| [[$EUID]] | نفس الرقم | bash بس، وللقراية بس فمحدش يقدر يزوّره |
| [[whoami]] | الاسم | للطباعة، مش للمقارنة: الاسم ممكن يتغيّر والرقم 0 هو اللي بيفرق |
| [[$USER]] | اسم من البيئة | متغير عادي أي حد يغيّره، متعتمدش عليه |

---

## ٢. [[exec sudo -- "$0" "$@"]]

نفك من برّه لجوه:

| الحتة | معناها |
|---|---|
| [[exec]] | البروسس ده يتحول للأمر اللي بعده، ومش هيرجع يكمّل السكربت |
| [[sudo]] | شغّل اللي بعده كـ root |
| [[--preserve-env=APP_ENV]] | سيب المتغير ده بالذات يعدّي (تحت في ٣) |
| [[--]] | خلصت خيارات sudo، أي حاجة بعد كده جزء من الأمر |
| [[$0]] | اسم السكربت زي ما اتكتب ([[./fix-perms.sh]]) |
| [[$@]] بين تنصيص | كل الـ arguments، وكل واحد في مكانه حتى لو فيه مسافة |

~~~bash fix-perms.sh
#!/usr/bin/env bash
# fix-perms.sh: needs root. Re-runs itself with sudo, with the same arguments.
if [ "$EUID" -ne 0 ]; then
  echo "مش root (EUID=$EUID)، هرجع أشغّل نفسي بـ sudo"
  exec sudo -- "$0" "$@"
fi
echo "شغال كـ $(whoami)، EUID=$EUID، args:$(printf ' [%s]' "$@")"
echo "SUDO_USER=$SUDO_USER"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر sara، و script بيعمل ترمنال عشان sudo يسأل عن الباسورد)
$ (sleep 1; echo lab-pass-1; sleep 2) | script -qec './fix-perms.sh "a b" c' /dev/null
مش root (EUID=1003)، هرجع أشغّل نفسي بـ sudo
[sudo] password for sara: 
شغال كـ root، EUID=0، args: [a b] [c]
SUDO_USER=sara
~~~

### من غير [[exec]]

بدّلت [[exec sudo]] بـ [[sudo]] بس:

~~~text اتشغّل فعلًا (fp3.sh نفس السكربت بـ sudo من غير exec)
$ (sleep 1; echo lab-pass-1; sleep 2) | script -qec './fp3.sh z' /dev/null
مش root (EUID=1003)، هرجع أشغّل نفسي بـ sudo
[sudo] password for sara: 
شغال كـ root، EUID=0، args: [z]
SUDO_USER=sara
شغال كـ sara، EUID=1003، args: [z]
SUDO_USER=
~~~

السكربت اشتغل **مرتين**: [[sudo]] خلص ورجع، والنسخة العادية كمّلت باقي السطور. في سكربت تسطيب ده معناه كل خطوة تتعمل مرتين، والتانية تفشل بـ Permission denied.

### بـ [[bash script.sh]] والملف مش executable

~~~text اتشغّل فعلًا (fp2.sh نفس السكربت من غير صلاحية تشغيل)
$ ls -l fp2.sh; bash fp2.sh; echo "exit=$?"
-rw-r--r-- 1 sara sara 312 Dec 24 02:17 fp2.sh
مش root (EUID=1003)، هرجع أشغّل نفسي بـ sudo
sudo: fp2.sh: command not found
exit=1
~~~

[[$0]] هنا [[fp2.sh]] من غير مسار، و sudo بيدوّر عليه كأمر في الـ PATH ومش لاقيه. لو السكربت ممكن يتشغّل كده، اكتب [[exec sudo -- "$BASH" "$0" "$@"]]: [[$BASH]] فيه المسار الكامل لـ bash، فـ sudo يشغّل bash ويدّيله السكربت يقراه.

---

## ٣. المتغيرات اللي بتعدّي

~~~bash
export APP_ENV=prod
sudo printenv APP_ENV
sudo -E printenv APP_ENV
sudo --preserve-env=APP_ENV printenv APP_ENV
sudo APP_ENV=staging printenv APP_ENV
sudo -E bash -c 'echo "PATH under -E: $PATH"'
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، sudo 1.9.15p5، يوزر sara)
$ export APP_ENV=prod
$ sudo printenv APP_ENV; echo "exit=$?"
exit=1
$ sudo -E printenv APP_ENV
prod
$ sudo --preserve-env=APP_ENV printenv APP_ENV
prod
$ sudo APP_ENV=staging printenv APP_ENV
staging
$ sudo -E bash -c 'echo "PATH under -E: $PATH"'
PATH under -E: /usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/snap/bin
$ sudo -E bash -c 'echo "HOME under -E: $HOME"; touch ~/made-by-root'; ls -l ~/made-by-root; echo hi >> ~/made-by-root
HOME under -E: /home/sara
-rw-r--r-- 1 root root 0 Dec 24 02:17 /home/sara/made-by-root
environment: line 1: /home/sara/made-by-root: Permission denied
~~~

| الشكل | اللي بيعدّي | امتى |
|---|---|---|
| [[sudo أمر]] | ولا متغير من بتوعك (غير شوية زي [[TERM]]) | الافتراضي، وهو الأأمن |
| [[sudo --preserve-env=A,B أمر]] | [[A]] و [[B]] بس | ده اللي تستخدمه في السكربت |
| [[sudo A=x أمر]] | [[A]] بالقيمة اللي كتبتها | لما القيمة معروفة. مسموح لأن [[sara]] قاعدته [[ALL]]، ولقاعدة أضيق محتاج [[SETENV]] |
| [[sudo -E أمر]] | كل متغيراتك، حتى [[HOME]] | نادرًا. اتجرّب: [[HOME]] فضل [[/home/sara]]، فـ [[sudo -E bash -c 'touch ~/made-by-root']] عمل ملف في فولدر sara **ملك root**، و sara مش هتقدر تكتب فيه ([[Permission denied]] في التجربة فوق) |

ولاحظ إن الـ [[PATH]] حتى مع [[-E]] هو [[secure_path]] بتاع sudo، مش بتاعك. فأمر في [[~/.local/bin]] مش هيتلاقي مع sudo؛ اكتب مساره الكامل.

---

## ٤. كاش الباسورد: [[-v]] و [[-n]] و [[-k]]

~~~bash
sudo -n true && echo "cached: yes"
sudo -k
sudo -n true; echo "after -k exit=$?"
~~~

~~~text اتشغّل فعلًا (بعد ما الباسورد اتكتب مرة)
$ sudo -n true && echo "cached: yes"
cached: yes
$ sudo -k
$ sudo -n true; echo "after -k exit=$?"
sudo: a password is required
after -k exit=1
~~~

### سكربت طويل والكاش بيخلص في النص

الكاش ١٥ دقيقة. لو السكربت بياخد ساعة وفيه [[sudo]] في الآخر، هيسأل تاني واليوزر مش قاعد. الحل المعروف: [[sudo -v]] في الأول، ولوب في الخلفية بيجدّده:

~~~bash
sudo -v
while true; do sudo -n true; sleep 60; kill -0 "$$" 2>/dev/null || exit; done 2>/dev/null &
~~~

- [[sudo -n true]] كل ٦٠ ثانية بيجدّد الكاش من غير ما يسأل.
- [[kill -0 "$$"]] مبيبعتش إشارة: بيسأل «السكربت الأصلي ([[$$]]) لسه عايش؟». لو لأ، اللوب يخرج، فمبيفضلش شغال لوحده.

جرّبتها بكاش مدته ٦ ثواني بس ([[Defaults:sara timestamp_timeout=0.1]] في ملف جوه [[sudoers.d]]) والتجديد كل ٣ ثواني بدل ٦٠:

~~~bash keep.sh
#!/usr/bin/env bash
# keep.sh: the sudo cache with and without a keepalive loop (cache = 6s here, see sudoers.d/sara-short)
echo "--- sudo -v ثم استنى 8 ثواني"
sudo -v && echo "v ok"
sleep 8
sudo -n true; echo "بعد 8 ثواني exit=$?"
sudo -k
echo "--- ومعاه لوب بيجدّد كل 3 ثواني"
sudo -v && echo "v ok"
while true; do sudo -n true; sleep 3; kill -0 "$$" 2>/dev/null || exit; done 2>/dev/null &
sleep 8
sudo -n true; echo "بعد 8 ثواني مع اللوب exit=$?"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، sudo 1.9.15p5، يوزر sara، والباسورد داخل من script كأنه ترمنال)
$ sudo cat /etc/sudoers.d/sara-short
Defaults:sara timestamp_timeout=0.1
$ (sleep 1; echo lab-pass-1; sleep 10; echo lab-pass-1; sleep 12) | script -qec ./keep.sh /dev/null
--- sudo -v ثم استنى 8 ثواني
[sudo] password for sara: 
v ok
sudo: a password is required
بعد 8 ثواني exit=1
--- ومعاه لوب بيجدّد كل 3 ثواني
[sudo] password for sara: 
v ok
بعد 8 ثواني مع اللوب exit=0
~~~

من غير اللوب الكاش خلص بعد ٨ ثواني. ومعاه فضل شغال.

---

## ٥. الكتابة في ملف محمي

[[sudo echo x > /root/f]] بتفشل لأن [[>]] بيعمله شيلك انت (درس «sudo» ودرس «heredoc و tee»):

~~~text اتشغّل فعلًا (ubuntu:24.04، sudo 1.9.15p5، يوزر sara)
$ sudo echo x > /root/f; echo "exit=$?"
environment: line 1: /root/f: Permission denied
exit=1
$ sudo sh -c 'echo x > /root/f'; echo "exit=$?"; sudo cat /root/f
exit=0
x
$ echo y | sudo tee /root/f > /dev/null; sudo cat /root/f
y
~~~

الحل المعروف [[echo x | sudo tee /root/f >/dev/null]]. وفيه حل تاني: [[sudo sh -c 'echo x > /root/f']]، هنا الـ [[>]] جوه شيل شغال كـ root، فنجح ([[exit=0]] و [[sudo cat /root/f]] طبع [[x]]). الـ [[tee]] أسهل لما فيه متغيرات، لأن [[sh -c '...']] بعلامات مفردة مش هيفك متغيراتك.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| أعرف أنا root؟ | [[$EUID]] في bash، [[$(id -u)]] في sh |
| السكربت يرفع نفسه | [[exec sudo -- "$0" "$@"]] |
| متغير واحد يعدّي | [[--preserve-env=VAR]] |
| الباسورد مرة واحدة في الأول | [[sudo -v]] |
| جرّب من غير ما تسأل (cron و CI) | [[sudo -n]] |
| انسى الباسورد | [[sudo -k]] |

> [[exec]] مش اختياري، و [[$EUID]] مش موجود في [[sh]].`,
          ref: [
            { t: R`sudo(8): -v و -k و -n و -S و --preserve-env`, url: "https://www.sudo.ws/docs/man/sudo.man/" },
            { t: R`sudoers(5): env_reset و secure_path و timestamp_timeout`, url: "https://www.sudo.ws/docs/man/sudoers.man/" },
            { t: R`Bash manual: Bourne Shell Builtins (exec)`, url: "https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html" },
          ],
          pre: [
            "bash/sudo",
            "bash/su - و sudo -i",
            "bash/export و env",
          ],
        },
        {
          cmd: "الأسرار في السكربت",
          title: "الباسورد ميظهرش في ps ولا الـ history ولا اللوج ولا ملف حد يقراه",
          learn: R`تعرف الأماكن الخمسة اللي الباسورد بيتسرّب منها في سكربت bash، وتوصّل السر للأمر من غير ما يبان: من stdin، أو من ملف 600، أو من [[<( )]]، أو من [[pass]].`,
          out: R`سكربت بيتعامل مع باسوردات ومفاتيح API على سيرفر فيه يوزرز تانيين، من غير ما أي واحد فيهم يقدر يشوفها.`,
          use: {
            prog: R`نفس القاعدة في أي لغة: السر ميتكتبش في الكود، ولا في الـ arguments، ولا في اللوج. هنا بتشوف بعينك **ليه**: لأن [[ps]] بيوري arguments كل البروسسات لكل اليوزرز.`,
            net: R`على سيرفر مشترك أو VPS فيه خدمات كتير بيوزرز مختلفة، أي خدمة اتخرقت تقدر تشغّل [[ps]] وتقرا أي باسورد اتكتب في command line لحظة ما اتشغّل.`,
            cs: R`ملفات [[/proc/PID/cmdline]] صلاحياتها [[r--r--r--]] (أي حد يقراها)، و [[/proc/PID/environ]] صلاحياتها [[r--------]] (صاحب البروسس بس). الفرق ده هو السبب إن المتغير أأمن من الـ argument.`,
          },
          desc: R`أي حاجة بتكتبها بعد اسم الأمر (الـ arguments) بتظهر في [[ps]] لأي يوزر على الجهاز، وبتتسجّل في [[~/.bash_history]]، وبتتطبع في اللوج لو السكربت فيه [[set -x]]. فـ [[mysql -p S3cret]] أو [[curl -u admin:S3cret]] أو [[--password=S3cret]] في سكربت = الباسورد مكشوف.

الطرق الصح، من الأحسن للأقل:
• السر يدخل للأمر من **stdin** (زي [[--password-stdin]] في [[docker login]]).
• من **ملف** صلاحياته [[600]] (صاحبه بس يقراه)، أو [[<(printf ...)]] اللي بيبان كملف ومبيتكتبش على الديسك.
• من **متغير بيئة**: محدش غيرك يقدر يقراه، بس كل بروسس ابن بيورثه.
• من مخزن أسرار زي [[pass]] على السيرفر أو [[secret-tool]] على الديسكتوب.

ولما تكتب السر بإيدك: [[read -rs]] (درس «read») عشان ميبانش على الشاشة ولا في الـ history.`,
          example: R`read -rsp "DB password: " DB_PASS; echo
ps -eo user,args | grep -- --password
( umask 077; printf 'DB_PASS=%s\n' "$DB_PASS" > .env )
ls -l .env
curl -fsS -o /dev/null -K <(printf 'user = "admin:%s"\n' "$DB_PASS") http://127.0.0.1:8765/
{ set +x; } 2>/dev/null
pass insert -m prod/db
DB_PASS=$(pass show prod/db | head -n 1)`,
          lines: [
            R`[[read]] بيستنى اليوزر يكتب: [[-r]] الـ backslash يتقري زي ما هو، و [[-s]] (silent) الحروف متظهرش، و [[-p]] بيطبع السؤال. والسر بيدخل في المتغير [[DB_PASS]] من غير ما يتكتب في أي أمر، فمش هيبان في [[ps]] ولا في الـ history. و [[echo]] بعدها بينزل سطر لأن Enter مبيتطبعش مع [[-s]].`,
            R`ده الفحص: [[ps -eo user,args]] بيطبع كل البروسسات على الجهاز بصاحبها والأمر كامل، و [[grep -- --password]] بيدوّر على أي حد كاتب [[--password]] في الأمر. و [[--]] قبله بتقول لـ grep «اللي جاي كلمة بحث مش خيار». شغّله كيوزر عادي وانت هتشوف أوامر يوزرز تانيين.`,
            R`بنكتب السر في [[.env]] بحيث ميتعملش ولا لحظة مقروء لحد تاني. [[umask 077]] بيخلي أي ملف جديد يتعمل [[600]] (اليوزر بس)، والقوسين [[( )]] بيشغّلوا ده في subshell فالـ umask يرجع زي ما كان بعدها. و [[printf]] builtin في bash فالسر مش بيبان في [[ps]] زي ما كان هيبان مع برنامج خارجي.`,
            R`بنتأكد من الصلاحيات: لازم تطلع [[-rw-------]]، يعني صاحب الملف يقرا ويكتب، والجروب وباقي اليوزرز ولا حاجة. لو طلعت [[-rw-r--r--]] أي يوزر على السيرفر يقدر يقرا الباسورد.`,
            R`[[curl -K ملف]] بيقرا خيارات curl من ملف بدل الـ command line. و [[<(printf ...)]] بتعمل «ملف» زي [[/dev/fd/63]] محتواه سطر [[user = "admin:السر"]]، فالسر بيوصل curl من غير ما يتكتب في الـ arguments ولا على الديسك. و [[-fsS -o /dev/null]] يفشل لو الرد error، ساكت، ويرمي الجسم.`,
            R`لو السكربت فيه [[set -x]] (درس «set -x و PS4») كل أمر بيتطبع بالقيم بعد ما المتغيرات تتفك، يعني السر هيتطبع في اللوج. [[set +x]] بيوقّف الطباعة دي قبل السطور اللي فيها أسرار، والأقواس مع [[2>/dev/null]] بيخفوا سطر [[+ set +x]] نفسه.`,
            R`[[pass]] مدير باسوردات بيحفظ كل سر في ملف متشفّر بـ GPG جوه [[~/.password-store]]. و [[insert -m]] (multiline) بيقرا السر من stdin لحد Ctrl+D، فالسر مبيتكتبش في الأمر. والاسم [[prod/db]] زي مسار: فولدر [[prod]] فيه ملف [[db.gpg]].`,
            R`[[pass show]] بيفك التشفير ويطبع السر، و [[head -n 1]] بياخد أول سطر بس (العُرف إن أول سطر هو الباسورد والباقي ملاحظات). و [[$( )]] بيحط الناتج في المتغير، والسر عدّى من pipe جوه الجهاز مش من الـ arguments.`,
          ],
          try: R`على جهاز تجربة فيه يوزرين: من الأول شغّل [[bash -c "sleep 30" --password=S3cret &]] (ده bash بيستنى ٣٠ ثانية، والـ argument الزيادة مالوش لازمة غير إنه يبان)، ومن التاني [[ps -eo user,args | grep -- --password]]. وبعدين اعمل [[.env]] بـ [[umask 077]] وشوف [[ls -l]] وقارن بملف اتعمل من غيره.`,
          practice: [
            { lvl: 'سريع', t: R`[[read -rsp "DB password: " DB_PASS; echo]] واكتب أي حاجة، وبعدين [[echo "$__{#DB_PASS}"]] و [[history | tail -3]].`, done: R`اللي كتبته مظهرش على الشاشة، و [[$__{#DB_PASS}]] طبع عدد الحروف صح، و [[history]] فيه سطر [[read]] بس من غير الباسورد.`, sol: R`في ترمنال حقيقي، [[read -s]] بيقفل الـ echo. المعمل مفيهوش ترمنال، فـ [[script]] بيعمل واحد (pty) والحروف بتتبعت بعد ثانية (بعد ما [[read]] يبدأ يستنى، زي ما بتكتب انت):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، script من util-linux، يوزر sara)
$ (sleep 1; printf "hunter2\n") | script -qec "bash --norc -c 'read -rsp \"DB password: \" DB_PASS; echo; echo \"\$__{#DB_PASS} حروف\"'" /dev/null
DB password: 
7 حروف
$ { sleep 1; echo 'read -rsp "DB password: " DB_PASS; echo'; sleep 1; echo hunter2; sleep 1; echo 'echo "$__{#DB_PASS}"'; sleep 0.5; echo 'history | tail -3'; sleep 0.5; echo exit; } | script -qec 'bash --norc -i' /dev/null
bash-5.2$ read -rsp "DB password: " DB_PASS; echo
DB password: 
bash-5.2$ echo "$__{#DB_PASS}"
7
bash-5.2$ history | tail -3
    1  read -rsp "DB password: " DB_PASS; echo
    2  echo "$__{#DB_PASS}"
    3  history | tail -3
bash-5.2$ exit
exit
~~~

**ليه كده:**
- [[-s]] = silent: الترمنال مبيعرضش اللي بتكتبه. [[hunter2]] مظهرش في الحالتين، وطلع سطر فاضي بعد [[DB password:]].
- [[-p "DB password: "]] بيطبع السؤال على stderr، و [[echo]] بعدها بينزّل سطر لأن Enter نفسه مبيظهرش مع [[-s]].
- [[$__{#DB_PASS}]] = 7، عدد حروف [[hunter2]]: القيمة وصلت كاملة.
- [[history]] فيه الأوامر بس ([[read]] و [[echo]] و [[history]])، لأن اللي كتبته لـ [[read]] مدخلات للأمر مش سطر أوامر.

**الغلطة الشائعة:** تكتب [[DB_PASS=hunter2 ./setup.sh]] أو [[./setup.sh --password hunter2]] عشان «أسرع». الأمر كله بالباسورد بيتحفظ في [[~/.bash_history]]، والتاني كمان بيظهر في [[ps]] لأي يوزر على الجهاز (التمرين الجاي).` },
            { lvl: 'تطبيق', t: R`كيوزر [[ali]] شغّل [[DB_PASS=S3cret sleep 30 &]]. اقرا [[/proc/PID/environ]] منه هو، وبعدين من يوزر تاني [[bob]]، ومن [[bob]] كمان [[ps -eo user,args | grep sleep]].`, done: R`[[ali]] شاف [[DB_PASS=S3cret]] بـ [[tr '\0' '\n' < /proc/PID/environ]]. [[bob]] خد [[Permission denied]]، و [[ps]] عنده بيبيّن [[sleep 30]] بس من غير الباسورد. يعني متغير البيئة مخفي عن اليوزرز التانيين، والـ argument لأ.`, sol: R`اتعمل كـ root بيشغّل [[su ali]] و [[su bob]] (يوزرين عاديين). الـ [[\\0]] متضاعفة عشان الأمر جوه علامتين [["]] بتوع [[su -c]]؛ في ترمنالك كـ [[ali]] هتكتب [[tr '\0' '\n' < /proc/PID/environ]] على طول:

~~~text اتشغّل فعلًا (ubuntu:24.04، root بيشغّل su ali و su bob)
$ su ali -c 'DB_PASS=S3cret sleep 30 & echo $! > /tmp/s.pid'
$ su ali -c "tr '\\0' '\\n' < /proc/194575/environ | grep DB_PASS"
DB_PASS=S3cret
$ su bob -c "tr '\\0' '\\n' < /proc/194575/environ | grep DB_PASS"; echo "exit=$?"
bash: line 1: /proc/194575/environ: Permission denied
exit=1
$ su bob -c 'ps -eo user,args | grep [s]leep'
ali      sleep 30
--- the same secret as an argument instead
$ su ali -c 'bash -c "sleep 30; :" job --pass=S3cret & echo $! > /tmp/s2.pid'
$ su bob -c 'ps -eo user,args | grep [S]3cret'
ali      bash -c sleep 30; : job --pass=S3cret
~~~

**ليه كده:**
- [[/proc/PID/environ]] فيه متغيرات البيئة بتاعة العملية مفصولة بـ byte صفر، و [[tr]] بيحوّله لسطور. صاحب العملية ([[ali]]) يقدر يقراه.
- [[bob]] خد [[Permission denied]]: الـ kernel بيقفل [[environ]] على صاحب العملية (و root).
- [[ps]] عند [[bob]] بيبيّن [[sleep 30]] بس: الـ args عامة، والبيئة لأ.
- نفس السر كـ argument ([[--pass=S3cret]]): [[bob]] شافه في [[ps]] على طول.

**الغلطة الشائعة:** تفتكر إن متغير البيئة سري تمامًا. هو مستخبي عن اليوزرز التانيين، بس أي عملية بتشغّلها بتورثه (وممكن تطبعه في لوج أو رسالة خطأ)، و root بيشوفه. للحاجات الحساسة جدًا: ملف 600 أو stdin زي [[curl -K]] في الدرس.` },
            { lvl: 'تحدي', t: R`سكربت فيه [[set -x]] وسطر [[printf 'user = "admin:%s"\n' "$DB_PASS"]] (اللي بيتبعت لـ [[curl -K]]). شغّله و [[grep -c]] على الباسورد في الـ stderr. وبعدين لف السطر ده بـ [[{ set +x; } 2>/dev/null]] قبله و [[set -x]] بعده.`, done: R`قبل التصليح [[bash ./leak.sh 2>&1 | grep -c S3cret]] طبع 1 أو أكتر: [[set -x]] بيطبع السطر بعد ما المتغير اتفك. بعد التصليح طبع 0، وباقي السكربت لسه بيتطبع في الـ trace.`, sol: R`الباسورد بيتقرا من ملف ([[read -r DB_PASS < secret.txt]])، عشان السطر ده نفسه ميطلّعش القيمة في الـ trace:

~~~bash leak-fixed.sh
#!/usr/bin/env bash
set -x
read -r DB_PASS < secret.txt
echo "بيتصل..."
{ set +x; } 2>/dev/null
printf 'user = "admin:%s"\n' "$DB_PASS" > /dev/null
set -x
echo "خلص"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر sara)
$ bash ./leak.sh 2>&1 | grep -c S3cret
1
$ bash ./leak.sh 2>&1
+ read -r DB_PASS
+ echo بيتصل...
بيتصل...
+ printf 'user = "admin:%s"\n' S3cret
+ echo خلص
خلص
$ bash ./leak-fixed.sh 2>&1 | grep -c S3cret
0
$ bash ./leak-fixed.sh 2>&1
+ read -r DB_PASS
+ echo بيتصل...
بيتصل...
+ echo خلص
خلص
~~~

**ليه كده:**
- [[set -x]] بيطبع كل أمر **بعد** فك المتغيرات، فسطر [[printf]] طلع فيه [[S3cret]] صريح.
- [[{ set +x; } 2>/dev/null]]: [[set +x]] نفسه بيتطبع في الـ trace ([[+ set +x]]) قبل ما يقفل، والأقواس مع [[2>/dev/null]] بيخفوا السطر ده. فمفيش أي أثر.
- [[set -x]] بعد السطر الحساس رجّع الـ trace، و [[echo خلص]] اتطبع عادي.
- [[read -r DB_PASS]] ظاهر في الـ trace من غير قيمة، لأن [[read]] بياخد القيمة من الملف مش من سطر الأمر.

**الغلطة الشائعة:** تفتكر إن [[DB_PASS=$(cat secret.txt)]] آمن عشان الباسورد مش مكتوب في السكربت. الـ trace بيطبع سطر الإسناد بعد الفك، فالقيمة بتبان:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ bash -c 'set -x; DB_PASS=$(cat secret.txt)' 2>&1
++ cat secret.txt
+ DB_PASS=S3cret
~~~

 والـ trace ده بيروح لوج الـ CI اللي فريق كامل بيشوفه.` },
          ],
          sol: R`اتشغّل على أوبونتو 24.04 جوه Docker: يوزر [[ali]] شغّل [[curl -u]] و [[wget --password]] على سيرفر صغير بيقبل ومبيردش، ويوزر تاني [[bob]] عمل [[ps -eo user,args]]:

~~~text ps من bob
root     runuser -u ali -- curl -s -u admin:S3cret-curl http://127.0.0.1:9000/
root     runuser -u ali -- wget -q --password=S3cret-wget --user=admin http://127.0.0.1:9000/ -O /dev/null
ali      curl -s -u                   http://127.0.0.1:9000/
ali      wget -q --password=S3cret-wget --user=admin http://127.0.0.1:9000/ -O /dev/null
~~~

[[wget]] مكشوف. و [[curl]] نفسه **مسح** الباسورد من الـ arguments بتاعته (المسافات الفاضية)، بس البروسس الأب ([[runuser]] هنا، وفي الحقيقة [[sudo]] أو السكربت نفسه لو بيشغّل [[bash -c]]) لسه شايله كامل. يعني متعتمدش على إن البرنامج بيخبّي. و [[.env]] بعد [[umask 077]] طلع [[-rw------- 1 ali ali 10]].

والتجربة اللي في «جرّب» بالظبط: [[bob]] شاف سطر [[root     runuser -u ali -- bash -c sleep 30 --password=S3cret]]. وملف اتعمل بـ [[touch]] من غير [[umask 077]] بيطلع [[-rw-r--r--]] (الـ umask الافتراضي [[0022]]).`,
          solCode: R`bash -c "sleep 30" --password=S3cret &
ps -eo user,args | grep -- --password
( umask 077; printf 'DB_PASS=%s\n' 'S3cret' > .env ); ls -l .env
touch other.txt; ls -l other.txt`,
          mac: ["diff", R`[[read -rs]] و [[umask]] و [[<( )]] و [[ps -eo user,args]] شغالين على الماك. والفرق: مفيش [[/proc]]، فالفحص بـ [[ps]] بس. ومخزن الأسرار هناك هو Keychain: [[security add-generic-password -s myapp -a db -w]] (من غير قيمة بعد [[-w]] بيسألك) و [[security find-generic-password -s myapp -a db -w]] بيطبعه. و [[pass]] موجود بـ [[brew install pass]].`],
          flag: "script",
          deep: {
            why: R`السكربتات بتتشغّل على سيرفرات فيها خدمات كتير بيوزرز مختلفة ([[www-data]] و [[postgres]] وغيرهم). لو خدمة منهم اتخرقت، أول حاجة المهاجم بيعملها إنه يدوّر على أسرار: [[ps]] و [[~/.bash_history]] واللوجات والملفات المقروءة. وكل مكان من دول بيتسد بسطر واحد لو عارفه.`,
            how: R`**الـ arguments:** النواة بتحط arguments كل بروسس في [[/proc/PID/cmdline]]، والملف ده صلاحياته [[-r--r--r--]] فأي يوزر يقراه، و [[ps]] بيقرا منه. اتجرّب: [[bob]] شاف [[--password=S3cret-wget]] بتاع [[ali]]. بعض البرامج (زي [[curl]] و [[mysql]]) بتكتب فوق الباسورد بعد ما تبدأ، بس فيه لحظة قبل كده، والبروسس الأب بيفضل شايله.

**متغيرات البيئة:** في [[/proc/PID/environ]] وصلاحياته [[-r--------]]. اتجرّب: [[bob]] أخد [[Permission denied]]، و [[ali]] نفسه قرا [[DB_PASS=S3cret-env]]. فهي أأمن من الـ arguments، بس كل بروسس ابن بيورثها، ولو السكربت عمل [[env]] أو [[printenv]] في لوج تبان.

**الـ history:** أوبونتو بيحط [[HISTCONTROL=ignoreboth]]، يعني أي أمر بيبدأ **بمسافة** ميتسجلش (درس «history»). اتجرّب: [[ export API_TOKEN=abc123]] بمسافة في أوله مظهرش في [[history]]. بس ده للترمنال بس؛ في سكربت مفيش history أصلًا.

**[[set -x]]:** اتجرّب، طبع [[+ curl -s -o /dev/null -u 'admin:S3cret!' http://127.0.0.1:1/]] بالباسورد كامل. وبعد [[{ set +x; } 2>/dev/null]] السطر نفسه متطبعش.

**الملفات:** [[umask 077]] قبل ما تكتب، أو [[install -m 600 /dev/null ملف]] (بيعمل ملف فاضي بالصلاحيات دي من الأول) وبعدين اكتب فيه. الاتنين اتجرّبوا وطلعوا [[-rw-------]]. والغلط إنك تكتب الملف الأول وبعدين [[chmod 600]]: بين الأمرين الملف كان مقروء.

**[[<(printf ...)]]:** [[printf]] builtin في bash فمبيبقاش بروسس لوحده. اتجرّب: [[ps]] لقى السر صفر مرات وانت بتقرا من [[<( )]].`,
            when: R`أي سكربت بيستخدم باسورد قاعدة بيانات، أو API token، أو مفتاح registry. أي سكربت شغال على سيرفر فيه أكتر من يوزر أو أكتر من خدمة. وأي سكربت فيه [[set -x]] وبيتشغّل في CI، لأن لوج الـ CI بيشوفه ناس كتير.`,
            mistakes: R`[[mysql -p"$PASS"]] أو [[curl -u "admin:$PASS"]] في سكربت. [[docker login -p "$PASS"]] بدل [[--password-stdin]] (Docker نفسه بيطبع تحذير [[Using --password via the CLI is insecure]]، من الـ docs). [[.env]] بـ [[644]] أو داخل في git (لازم في [[.gitignore]]). [[set -x]] فوق سطور فيها أسرار. [[export]] للسر في [[.bashrc]] فكل برنامج بتشغّله بياخده. تكتب الملف وبعدين [[chmod 600]] بدل [[umask 077]] قبله.`
          },
          teach: R`## الفكرة

الباسورد في سكربت بيتسرّب من خمس أماكن: **الـ arguments** (أي حد يشوفها بـ [[ps]])، و**الـ history**، و**اللوج** (مع [[set -x]])، و**ملف** صلاحياته مفتوحة، و**البيئة** (أقل خطر). كل واحد اتجرّب تحت على أوبونتو 24.04 جوه Docker بيوزرين: [[ali]] اللي عنده السر، و [[bob]] يوزر تاني على نفس الجهاز.

---

## ١. الـ arguments: أي حد يشوفها

[[ali]] شغّل [[curl -u admin:S3cret-curl]] و [[wget --password=S3cret-wget]] على سيرفر بيقبل الاتصال ومبيردش (عشان يفضلوا شغالين). و [[bob]] كتب:

~~~bash
ps -eo user,args | grep -E "curl|wget"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، GNU Wget، و ps من bob)
$ su bob -c 'ps -eo user,args | grep -E "[c]url|[w]get"'
root     runuser -u ali -- curl -s -u admin:S3cret-curl http://127.0.0.1:9000/
root     runuser -u ali -- wget -q --password=S3cret-wget --user=admin http://127.0.0.1:9000/ -O /dev/null
ali      curl -s -u                   http://127.0.0.1:9000/
ali      wget -q --password=S3cret-wget --user=admin http://127.0.0.1:9000/ -O /dev/null
~~~

| السطر | اللي حصل |
|---|---|
| [[ali wget ... --password=S3cret-wget]] | مكشوف بالكامل لأي يوزر |
| [[ali curl -s -u (مسافات)]] | curl كتب مسافات فوق الباسورد بعد ما اشتغل، حاجة بيعملها بنفسه |
| [[root runuser ... admin:S3cret-curl]] | البروسس اللي شغّل curl لسه شايل الباسورد كامل |

يعني حتى لو البرنامج بيخبّي، اللي **شغّله** مبيخبيش: [[sudo]] أو [[bash -c "..."]] أو [[xargs]] أو السكربت نفسه لو بيشغّل الأمر جوه [[sh -c]].

### ليه؟

~~~text اتشغّل فعلًا (sleep شغال كـ ali و DB_PASS في البيئة بتاعته)
$ ls -l /proc/198680/cmdline /proc/198680/environ
-r--r--r-- 1 ali ali 0 Dec 24 02:20 /proc/198680/cmdline
-r-------- 1 ali ali 0 Dec 24 02:20 /proc/198680/environ
$ su bob -c 'tr "\\0" "\\n" < /proc/198680/environ | grep DB_PASS'
bash: line 1: /proc/198680/environ: Permission denied
$ su ali -c 'tr "\\0" "\\n" < /proc/198680/environ | grep DB_PASS'
DB_PASS=S3cret-env
~~~

| الملف | فيه | مين يقراه |
|---|---|---|
| [[cmdline]] | الـ arguments | أي يوزر ([[r--r--r--]])، وده اللي [[ps]] بيقراه |
| [[environ]] | متغيرات البيئة | صاحب البروسس بس ([[r--------]]) |

و [[bob]] لما حاول يقرا [[environ]] بتاع [[ali]]: [[Permission denied]]. و [[ali]] نفسه قراه وطلع [[DB_PASS=S3cret-env]].

---

## ٢. خد السر من غير ما يتكتب

### بإيدك: [[read -rsp]]

~~~bash
read -rsp "DB password: " DB_PASS; echo
~~~

[[-s]] الحروف متظهرش، والسر دخل المتغير من غير ما يبقى جزء من أي أمر. (التفاصيل في درس «read».)

### للأمر: stdin، أو ملف، أو [[<( )]]

| الطريقة | مثال | ملاحظة |
|---|---|---|
| stdin | [[printf '%s' "$PASS" | docker login -u ali --password-stdin]] | الأحسن لو الأداة بتدعمها. من docs Docker، مش متجرّب هنا |
| ملف خيارات | [[curl -K ملف]]، و [[~/.pgpass]] لـ psql، و [[--defaults-extra-file]] لـ mysql | الملف لازم [[600]] |
| [[<(printf ...)]] | [[curl -K <(printf 'user = "admin:%s"\n' "$PASS")]] | ملف مؤقت مبيتكتبش على الديسك |
| متغير بيئة | [[PGPASSWORD]] لـ psql | مقبول، بس بيتورث لكل الأبناء |

### [[curl -K <(printf ...)]] اتجرّب

سيرفر Python صغير بيرد 200 لو الـ Basic auth صح و 401 لو غلط:

~~~bash
curl -s -o /dev/null -w '%{http_code}\n' -K <(printf 'user = "admin:%s"\n' "$DB_PASS") http://127.0.0.1:8765/
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، سيرفر Python على 8765)
$ su ali -c 'bash /tmp/k.sh'
200
401
--- ps وقت التشغيل: كام بروسس فيها السر
$ echo "مرات ما ps لقى S3cret-db في 40 لقطة: 0"
مرات ما ps لقى S3cret-db في 40 لقطة: 0
~~~

الأول بالباسورد الصح، والتاني بكلمة غلط. و [[ps]] وقت التشغيل لقى السر **صفر** مرات، لأن [[printf]] builtin جوه bash ومبيبقاش بروسس ليه arguments.

---

## ٣. الملف: [[umask 077]] قبل الكتابة

~~~bash
( umask 077; printf 'DB_PASS=%s\n' "$DB_PASS" > .env )
ls -l .env
umask
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ su ali -c 'cd ~/lab/t1; DB_PASS=S3cret-db; ( umask 077; printf "DB_PASS=%s\n" "$DB_PASS" > .env ); ls -l .env; umask'
-rw------- 1 ali ali 18 Dec 24 02:20 .env
0002
~~~

- [[umask 077]]: أي ملف جديد يتشال منه كل صلاحيات الجروب والباقيين، فيطلع [[600]].
- [[( )]]: ده كله في subshell، فلما خلص الـ umask رجع زي ما كان قبلها ([[0002]] هنا: أوبونتو بيدّي اليوزر اللي ليه جروب باسمه 0002، وغيره بياخد 0022).
- والبديل: [[install -m 600 /dev/null token.txt]] بيعمل ملف فاضي [[-rw-------]] من الأول، وبعدين اكتب فيه بـ [[>>]].

وتحميل [[.env]] في السكربت: درس «set -a و .env».

---

## ٤. اللوج: [[set -x]]

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ su ali -c 'P="S3cret!"; set -x; curl -s -o /dev/null -u "admin:$P" http://127.0.0.1:1/'
+ curl -s -o /dev/null -u 'admin:S3cret!' http://127.0.0.1:1/
~~~

[[set -x]] بيطبع الأمر **بعد** فك المتغيرات، فالسر في اللوج. الحل حوالين السطور الحساسة:

~~~bash
{ set +x; } 2>/dev/null
# السطور اللي فيها أسرار
set -x
~~~

و [[{ } 2>/dev/null]] عشان سطر [[+ set +x]] نفسه ميتطبعش.

---

## ٥. الـ history

~~~bash
HISTCONTROL=ignorespace
echo one >/dev/null
 export API_TOKEN=abc123
history
~~~

~~~text اتشغّل فعلًا (bash تفاعلي جوه script من غير .bashrc، والـ grep بيسيب سطور history بس)
$ { sleep 0.5; echo 'HISTCONTROL=ignorespace'; sleep 0.3; echo 'echo one >/dev/null'; sleep 0.3; echo ' export API_TOKEN=abc123'; sleep 0.3; echo 'history'; sleep 0.5; echo exit; } | su ali -c 'script -qec "bash --norc -i" /dev/null' | grep -v '^.*\$ ' | grep -E '^ +[0-9]'
    1  HISTCONTROL=ignorespace
    2  echo one >/dev/null
    3  history
    4  exit
    5  HISTCONTROL=ignorespace
    6  echo one >/dev/null
    7  history
~~~

السطر اللي أوله **مسافة** متسجلش، والباقي اتسجّل بالترتيب. أوبونتو بيحط [[ignoreboth]] افتراضيًا في [[~/.bashrc]] (مسافة + التكرار)، فالحيلة دي شغالة من غير إعداد (درس «history»).

---

## ٦. [[pass]]: مخزن أسرار في الترمنال

[[pass]] بيحفظ كل سر في ملف متشفّر بمفتاح GPG بتاعك. اتجرّب كـ [[ali]] بمفتاح تجربة:

~~~bash
pass init lab@example.com
printf '%s\n' 'S3cret-db' 'user: app' | pass insert -m prod/db
pass ls
pass show prod/db | head -n 1
ls -l ~/.password-store/prod/
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، pass 1.7.4، GnuPG 2.4.4، يوزر ali بمفتاح تجربة)
$ su ali -c 'bash /tmp/p.sh'
$ pass init lab@example.com
mkdir: created directory '/home/ali/.password-store/'
Password store initialized for lab@example.com
$ printf '%s\n' 'S3cret-db' 'user: app' | pass insert -m prod/db
mkdir: created directory '/home/ali/.password-store/prod'
Enter contents of prod/db and press Ctrl+D when finished:

$ pass ls
Password Store
└── prod
    └── db
$ pass show prod/db | head -n 1
S3cret-db
$ ls -l ~/.password-store/prod/
total 4
-rw------- 1 ali ali 177 Dec 24 02:20 db.gpg
$ file ~/.password-store/prod/db.gpg
/home/ali/.password-store/prod/db.gpg: data
~~~

| الأمر | بيعمل |
|---|---|
| [[pass init الإيميل]] | بيعمل [[~/.password-store]] ويربطه بمفتاح GPG ده |
| [[pass insert -m prod/db]] | يقرا السر من stdin لحد Ctrl+D ويشفّره في [[prod/db.gpg]] |
| [[pass show prod/db]] | يفك ويطبع، وأول سطر هو الباسورد بالعُرف |

والملف نفسه [[600]] ومتشفّر ([[file]] قال عليه [[data]])، فحتى لو اتنسخ مش هيتقري من غير المفتاح.

على الديسكتوب فيه [[secret-tool]] (جزء من libsecret) بيستخدم الـ keyring بتاع GNOME: [[secret-tool store --label=db service myapp user app]] بيسألك عن السر، و [[secret-tool lookup service myapp user app]] بيطبعه. ده من الـ docs، مش متجرّب، لأنه محتاج جلسة desktop و D-Bus.

---

## الخلاصة

| المكان | الخطر | الحل |
|---|---|---|
| الـ arguments | أي يوزر بـ [[ps]] | stdin أو [[-K <( )]] أو ملف [[600]] |
| البيئة | الأبناء بيورثوها | مقبول، ومتعملهاش [[export]] في [[.bashrc]] |
| الـ history | ملف في فولدرك | [[read -rs]]، أو مسافة قبل الأمر |
| اللوج | [[set -x]] بيطبع القيم | [[{ set +x; } 2>/dev/null]] حوالين السطور دي |
| الملف | [[644]] افتراضيًا | [[umask 077]] قبل الكتابة |

> البرنامج اللي بيخبّي الباسورد من [[ps]] (زي curl) مش بيخبّيه من البروسس اللي شغّله.`,
          ref: [
            { t: R`Bash manual: Bash Builtins (read -s -p)`, url: "https://www.gnu.org/software/bash/manual/html_node/Bash-Builtins.html" },
            { t: R`proc_pid_environ(5)`, url: "https://man7.org/linux/man-pages/man5/proc_pid_environ.5.html" },
            { t: R`curl(1): -K, --config`, url: "https://curl.se/docs/manpage.html" },
            { t: R`pass(1): password store`, url: "https://www.passwordstore.org/" },
          ],
          pre: [
            "bash/read",
            "bash/ps",
            "bash/set -x و PS4",
          ],
        },
        {
          cmd: "xargs -P و wait -n",
          title: "شغّل شغل كتير بالتوازي، بحد أقصى، واعرف مين فشل",
          learn: R`تشغّل نفس الأمر على لستة بالتوازي بـ [[xargs -P]]، أو بـ [[&]] و [[wait -n]] جوه لوب بحد أقصى، أو بـ GNU [[parallel]]، وتقرا كود الخروج في كل طريقة.`,
          out: R`فحص ٥٠ سيرفر أو ضغط ١٠٠ لوج أو تحويل ٢٠٠ صورة بياخد دقيقة بدل ربع ساعة، من غير ما تفتح ٢٠٠ بروسس مرة واحدة.`,
          use: {
            prog: R`ده نفس الـ worker pool في أي لغة: عدد ثابت من العمّال، وكل ما واحد يخلص ياخد الشغلانة اللي بعدها. هنا العمّال بروسسات والطابور ملف.`,
            net: R`فحص سيرفرات أو دومينات أو بورتات أغلب وقته **انتظار** للشبكة. عشرة في نفس الوقت بياخدوا تقريبًا وقت واحد بس.`,
            cs: R`الشغل نوعين: CPU-bound (ضغط، تحويل) والحد المناسب عدد الـ cores ([[nproc]])، و I/O-bound (شبكة، ديسك) وينفع حد أكبر بكتير لأن البروسسات قاعدة مستنية.`,
          },
          desc: R`لو عندك لستة (سيرفرات، ملفات، صور) وكل عنصر بياخد وقت، تشغيلهم ورا بعض بيضيّع الوقت في الانتظار. فيه ٣ طرق تشغّلهم بالتوازي **بحد أقصى**:

• [[xargs -P 3]]: بياخد اللستة من stdin ويشغّل الأمر على كل عنصر، ٣ في نفس الوقت. أسهل حاجة، وموجود في كل لينكس.
• [[&]] و [[wait -n]] جوه لوب: بتتحكم انت في كل حاجة، و [[wait -n]] بيستنى **أي واحد** يخلص عشان تبدأ اللي بعده.
• GNU [[parallel]]: أداة لوحدها ([[apt install parallel]]) بتعمل الاتنين وأكتر: ناتج مترتب، واسم كل عنصر جنب ناتجه.

ودرس «& و jobs و fg» شرح [[&]] و [[jobs]]، ودرس «sleep & wait» شرح [[wait $!]]، ودرس «xargs» شرح [[xargs]] نفسه. هنا التوازي بحد.`,
          example: R`xargs -P 3 -I{} ./check.sh {} < hosts.txt
find logs -name '*.log' -print0 | xargs -0 -P 4 -n 1 gzip
max=3
while read -r host; do
  while [ "$(jobs -rp | wc -l)" -ge "$max" ]; do wait -n; done
  ./check.sh "$host" < /dev/null &
done < hosts.txt
wait
parallel -j 3 --tag ./check.sh {} :::: hosts.txt`,
          lines: [
            R`[[xargs]] بيقرا [[hosts.txt]] سطر سطر من stdin ([[<]]). و [[-I{}]] معناها «شغّل الأمر مرة لكل سطر، وحط السطر مكان [[{}]]»، و [[-P 3]] (max-procs) لحد ٣ نسخ في نفس الوقت، وكل ما واحدة تخلص تبدأ اللي بعدها. و [[check.sh]] سكربت تجربة بيستنى ثانية ويطبع [[host: up]].`,
            R`[[find -print0]] بيطبع أسماء الملفات مفصولة بحرف [[NUL]] بدل سطر جديد، و [[xargs -0]] بيقسم على نفس الحرف، فالأسماء اللي فيها مسافات (زي [[app 1.log]]) متتقسمش. و [[-n 1]] ملف واحد لكل [[gzip]]، و [[-P 4]] أربعة في نفس الوقت. من غير [[-n 1]] كان [[xargs]] هيدّي كل الملفات لـ [[gzip]] واحد ومفيش توازي.`,
            R`أقصى عدد شغالين في نفس الوقت في طريقة اللوب. حطه في متغير فوق عشان تغيّره في مكان واحد، أو خليه [[$(nproc)]] (عدد الـ cores) لو الشغل حساب مش شبكة.`,
            R`بنلف على [[hosts.txt]] سطر سطر، و [[read -r]] بيحط السطر في [[host]] من غير ما يلعب في الـ backslash. والملف داخل للوب من تحت ([[done < hosts.txt]]) مش من pipe، فاللوب في نفس الشيل والـ [[jobs]] تفضل شايفة البروسسات.`,
            R`قبل ما نبدأ واحد جديد: [[jobs -rp]] بيطبع رقم (PID) كل بروسس شغال في الخلفية ([[-r]] الشغالين بس، [[-p]] الأرقام بس)، و [[wc -l]] بيعدّهم. لو وصلنا للحد، [[wait -n]] بيستنى **أي واحد** يخلص (مش كلهم)، وبعدين نفحص تاني. فطول الوقت فيه ٣ شغالين بالظبط لحد آخر اللستة.`,
            R`بنشغّل الفحص في الخلفية بـ [[&]]. و [[< /dev/null]] مهمة جدًا: من غيرها أي أمر بيقرا stdin (زي [[ssh]]) هياكل باقي سطور [[hosts.txt]] اللي اللوب بيقرا منها، واللوب يخلص بعد أول سيرفر. اتجرّب: من غيرها اتفحص سيرفر واحد بس من ستة.`,
            R`[[done < hosts.txt]] بيقفل اللوب ويدخّل الملف كـ stdin للوب كله، فكل [[read]] بياخد السطر اللي بعده.`,
            R`[[wait]] من غير أرقام بيستنى **كل** اللي في الخلفية. من غيره السكربت هيخلص وآخر ٣ فحوصات لسه شغالة، وناتجهم يطلع بعد الـ prompt أو يضيع.`,
            R`GNU [[parallel]]: [[-j 3]] (jobs) ٣ في نفس الوقت، و [[{}]] مكان العنصر زي [[xargs]]، و [[::::]] (أربع نقط) معناها «العناصر من الملف ده» (وتلات نقط [[:::]] معناها العناصر مكتوبة في الأمر نفسه). و [[--tag]] بيكتب اسم العنصر قبل كل سطر من ناتجه، فتعرف مين قال إيه. وناتج كل واحد بيطلع كامل مع بعض مش متقطّع.`,
          ],
          try: R`اعمل [[check.sh]] بيعمل [[sleep 1]] ويطبع [[$1: up]]، ولستة فيها ٦ أسامي في [[hosts.txt]]. قارن الوقت: [[time (while read -r h; do ./check.sh "$h"; done < hosts.txt)]] و [[time (xargs -P 3 -I{} ./check.sh {} < hosts.txt)]]. وبعدين خلي [[check.sh]] يفشل بـ [[exit 3]] لاسم معيّن وشوف [[echo $?]] بعد [[xargs]].`,
          practice: [
            { lvl: 'سريع', t: R`[[time (seq 1 6 | xargs -P 3 -I{} sh -c 'sleep 1; echo {}')]].`, done: R`الأرقام من 1 لـ 6 اتطبعت (ممكن بترتيب مختلف)، و [[real]] حوالي ثانيتين مش ٦: دفعتين، كل دفعة ٣ في نفس الوقت.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، GNU findutils xargs، يوزر sara)
$ time (seq 1 6 | xargs -P 3 -I{} sh -c 'sleep 1; echo {}')
1
2
3
4
5
6

real	0m2.007s
user	0m0.011s
sys	0m0.002s
~~~

**ليه كده:**
- [[-P 3]]: لحد ٣ عمليات في نفس الوقت. ٦ مهام كل واحدة ثانية = دفعتين، فـ [[real 0m2.007s]] بدل ٦.
- [[-I{}]]: كل سطر بيتحط مكان [[{}]]، ومعناها ضمنيًا مهمة لكل سطر.
- الترتيب هنا طلع 1 لـ 6، بس مش مضمون: اللي يخلص الأول يطبع الأول.

**الغلطة الشائعة:** تعمل [[-P 0]] (يعني «من غير حد») على ١٠٠٠ سيرفر أو ملف. ١٠٠٠ عملية في نفس اللحظة بتقفل الجهاز أو السيرفر اللي بتكلمه. حط رقم قريب من عدد الأنوية للشغل التقيل، أو عدد معقول للشبكة.` },
            { lvl: 'تطبيق', t: R`اعمل ٣ ملفات لوج كبيرة منهم واحد اسمه فيه مسافة ([[my app.log]])، واضغطهم كلهم بالتوازي بـ [[find . -name '*.log' -print0 | xargs -0 -P 4 -n 1 gzip]].`, done: R`[[ls]] فيه [[a.log.gz]] و [[b.log.gz]] و [[my app.log.gz]]، و [[ls *.log 2>/dev/null | wc -l]] بيطبع 0. ولو شلت [[-print0]] و [[-0]]، الملف اللي فيه مسافة بيطلّع [[No such file or directory]].`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر sara)
$ ls
a.log
b.log
my app.log
$ find . -name '*.log' -print0 | xargs -0 -P 4 -n 1 gzip; echo "exit=$?"
exit=0
$ ls; ls *.log 2>/dev/null | wc -l
a.log.gz
b.log.gz
my app.log.gz
0
$ find . -name '*.log' | xargs -P 4 -n 1 gzip; echo "exit=$?"
gzip: ./my: No such file or directory
gzip: app.log: No such file or directory
exit=123
$ ls
a.log.gz
b.log.gz
my app.log
~~~

**ليه كده:**
- [[-print0]] بيفصل الأسامي بـ byte صفر، و [[xargs -0]] بيقسم على نفس الحرف، فـ [[./my app.log]] فضل اسم واحد واتضغط.
- [[-n 1]]: ملف واحد لكل [[gzip]]، عشان [[-P 4]] يلاقي حاجات منفصلة يوزّعها.
- من غيرهم، [[xargs]] بيقسم على المسافات: [[gzip]] خد [[./my]] و [[app.log]] كملفين منفصلين، والاتنين مش موجودين. والكود 123 = واحد على الأقل من الأوامر فشل. [[my app.log]] فضل من غير ضغط.

**الغلطة الشائعة:** تجرّب على فولدر أساميه كلها من غير مسافات، فتفتكر إن [[find | xargs]] تمام. أول ملف فيه مسافة (وده بيحصل في ملفات رفعها يوزر) هيتعدّى بصمت لو مش بتبص على الكود.` },
            { lvl: 'تحدي', t: R`عايز تعرف **مين** فشل. شغّل ٣ مهام في الخلفية (واحدة منهم [[exit 3]])، واحفظ اسم كل واحدة في مصفوفة associative بالـ PID ([[host[$!]=$h]])، ولف بـ [[wait -n -p pid]] (bash 5.1 أو أحدث) لحد ما يخلصوا.`, done: R`طبع سطر واحد بس [[bad: exit 3]] والباقيين مطبعوش حاجة، والسكربت خرج و [[echo $?]] طبع 1. وده اللي [[xargs]] مبيقولهوش: هو بيرجّع 123 من غير اسم.`, sol: R`~~~bash waitn.sh
#!/usr/bin/env bash
# waitn.sh: run 3 jobs in the background, report which one failed by name
declare -A host
fails=0
for h in web1 bad web3; do
    if [ "$h" = bad ]; then
        ( sleep 1; exit 3 ) &
    else
        ( sleep 2; exit 0 ) &
    fi
    host[$!]=$h
done
while [ "$__{#host[@]}" -gt 0 ]; do
    code=0
    wait -n -p pid || code=$?
    if [ "$code" -ne 0 ]; then
        echo "$__{host[$pid]}: exit $code"
        fails=$((fails + 1))
    fi
    unset "host[$pid]"
done
[ "$fails" -eq 0 ]
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر sara)
$ ./waitn.sh; echo "exit=$?"
bad: exit 3
exit=1
$ printf 'a\nb\n' | xargs -I{} sh -c 'exit 3'; echo "xargs exit=$?"
xargs exit=123
~~~

**ليه كده:**
- [[declare -A host]] مصفوفة بمفاتيح نصية. المفتاح رقم العملية ([[$!]]) والقيمة الاسم.
- [[wait -n -p pid]]: استنى **أي** عملية تخلص (مش كلهم)، وحط رقمها في [[pid]] (bash 5.1+)، وكوده هو كود [[wait]].
- [[|| code=$?]] عشان الكود اللي مش صفر ميوقّفش اللوب، وبعدها بنطبع الاسم بس للي فشل. و [[unset "host[$pid]"]] بيشيله، فاللوب بيخلص لما المصفوفة تفضى.
- [[xargs]] على نفس الموقف رجّع 123 بس، من غير ما يقول مين.

**الغلطة الشائعة:** تعمل [[wait]] من غير أي arguments في الآخر وتبص على [[$?]]. [[wait]] لوحدها بترجّع 0 لما الكل يخلص، مهما فشل منهم:

~~~text اتشغّل فعلًا (نفس المعمل)
$ (exit 3) & wait; echo "wait من غير PID: $?"
wait من غير PID: 0
$ (exit 3) & wait $!; echo "wait PID: $?"
wait PID: 3
~~~
 لازم [[wait PID]] أو [[wait -n]] لكل واحدة عشان تشوف كودها.` },
          ],
          sol: R`اتشغّل على أوبونتو 24.04 جوه Docker. ورا بعض: ٦ ثواني (ثانية لكل واحد). و [[xargs -P 3]]: [[real 0m2.009s]]، دفعتين كل واحدة ٣ في نفس الوقت. ولما اسم [[bad]] فشل بـ [[exit 3]]:

~~~text
bad: DOWN
web1: up
web3: up
xargs exit=123
~~~

[[xargs]] كمّل الباقيين، وفي الآخر رجّع **123** ومش 3: ده كوده هو ومعناه «واحد أو أكتر من الأوامر رجع من 1 لـ 125»، فبتعرف إن فيه فشل بس مش مين. ولاحظ إن [[bad: DOWN]] طلعت الأول لأنها على stderr، والترتيب في التوازي مش مضمون.`,
          solCode: R`time (while read -r h; do ./check.sh "$h"; done < hosts.txt)
time (xargs -P 3 -I{} ./check.sh {} < hosts.txt)
xargs -P 3 -I{} ./check.sh {} < hosts.txt; echo "exit=$?"`,
          mac: ["diff", R`[[xargs -P]] و [[-0]] و [[-n]] موجودين في [[xargs]] بتاع الماك. و [[wait -n]] محتاج bash 4.3 أو أحدث، والماك جاي بـ bash 3.2، فاللوب التاني مش هيشتغل بيه: [[brew install bash]] أو شغّله في zsh. و [[parallel]] بـ [[brew install parallel]]. ده من الـ docs، مش متجرّب على ماك.`],
          flag: "script",
          deep: {
            why: R`أغلب الشغل المتكرر في السكربتات مستني حاجة: الشبكة ترد، أو الديسك يكتب. ٥٠ سيرفر × ٢ ثانية فحص = دقيقة و ٤٠ ورا بعض، و ١٠ ثواني بـ ١٠ في نفس الوقت. والحد مهم بنفس قدر التوازي: [[for h in ...; do ... & done]] من غير حد بيفتح ٥٠٠ اتصال مرة واحدة، والسيرفر التاني يعتبرها هجوم أو جهازك يخلص منه الـ file descriptors.`,
            how: R`[[xargs -P N]] بيشغّل لحد N بروسس، ولما واحد يخلص بيبدأ اللي بعده من اللستة. لو أي واحد رجّع من 1 لـ 125، [[xargs]] بيكمّل وبيرجّع 123 في الآخر. ولو واحد رجّع 255 بيقف خالص.

[[wait -n]] (bash 4.3+) بيستنى أول بروسس في الخلفية يخلص، وبيرجّع **كوده**. اتجرّب: [[(sleep 0.2; exit 3) & sleep 1 & wait -n]] رجّع [[3]]. وده معناه إن مع [[set -e]] السكربت هيقف لو أول واحد خلص كان فاشل: اتجرّب ورجّع 4 من غير ما يكمّل. لو عايز تكمّل، [[wait -n || true]] أو اجمع الأكواد بنفسك.

ولو عايز تعرف **مين** فشل في اللوب، احفظ كل PID: [[./check.sh "$h" & pids[$h]=$!]] (associative array، درس «declare -A»)، وفي الآخر [[wait "$__{pids[$h]}"]] لكل واحد بيرجّع كوده هو. اتجرّب على [[a]] و [[bad]] و [[c]] وطبع [[ok c]] و [[ok a]] و [[FAILED bad (code 3)]].

و [[parallel]] بيرجّع **عدد** اللي فشلوا (من 1 لـ 100 حسب الـ man page): اتجرّب على لستة فيها [[bad]] ورجّع [[parallel exit=1]]. ومن غير [[-k]] الناتج بترتيب اللي خلص الأول، ومع [[-k]] (keep-order) بترتيب اللستة.`,
            when: R`فحص سيرفرات أو URLs أو شهادات SSL من لستة. ضغط أو رفع أو تحويل ملفات كتير ([[gzip]] و [[ffmpeg]] و [[convert]]). أي حاجة بتلف على لستة وكل عنصر مستقل عن التاني. ومش لحاجات بتكتب في نفس الملف أو بتعتمد على ترتيب.`,
            mistakes: R`[[&]] في لوب من غير حد. [[while read]] وجواه [[ssh]] أو أي حاجة بتقرا stdin من غير [[< /dev/null]] (أو [[ssh -n]]) فاللوب يخلص بعد أول سطر. اللستة داخلة للوب بـ pipe ([[cat hosts.txt | while ...]]) فاللوب في subshell، و [[wait]] بعده ميلاقيش حاجة يستناها. [[xargs]] من غير [[-0]] على أسماء فيها مسافات. وتلات نسخ بيكتبوا في نفس اللوج بـ [[>>]] فالسطور تتداخل؛ خلي كل واحد يكتب في ملف لوحده أو استخدم [[parallel]].`
          },
          teach: R`## الفكرة

نفس الأمر على عناصر كتير، كذا واحد في نفس الوقت، بس بحد. كل اللي تحت اتشغّل على أوبونتو 24.04 جوه Docker، بالسكربت والملف دول:

~~~bash check.sh
#!/usr/bin/env bash
sleep 1
if [ "$1" = bad ]; then echo "$1: DOWN" >&2; exit 3; fi
echo "$1: up"
~~~

~~~text hosts.txt
web1
web2
web3
db1
db2
cache1
~~~

ورا بعض: ٦ عناصر × ثانية = **٦ ثواني**.

---

## ١. [[xargs -P 3 -I{} ./check.sh {} < hosts.txt]]

| الحتة | معناها |
|---|---|
| [[< hosts.txt]] | اللستة داخلة لـ xargs من stdin |
| [[-I{}]] | أمر لكل سطر، والسطر بيتحط مكان [[{}]] |
| [[-P 3]] | لحد ٣ في نفس الوقت (P = processes) |
| [[./check.sh {}]] | الأمر نفسه |

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU findutils 4.9.0)
$ time xargs -P 3 -I{} ./check.sh {} < hosts.txt; echo "exit=$?"
web2: up
web1: up
web3: up
db2: up
db1: up
cache1: up

real	0m2.014s
user	0m0.013s
sys	0m0.015s
exit=0
~~~

**ثانيتين** بدل ٦: دفعة أولى ٣، وتانية ٣.

### لما واحد يفشل

~~~text اتشغّل فعلًا (لستة فيها bad)
$ printf "%s\n" web1 bad web3 | xargs -P 3 -I{} ./check.sh {}; echo "xargs exit=$?"
web1: up
bad: DOWN
web3: up
xargs exit=123
~~~

[[xargs]] كمّل، ورجّع **123** = «فيه أمر أو أكتر رجع من 1 لـ 125». الكود الحقيقي (3) راح، ومش هتعرف مين من الكود.

---

## ٢. [[find ... -print0 | xargs -0 -P 4 -n 1 gzip]]

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU findutils 4.9.0، ٤ ملفات اسمها فيه مسافة)
$ ls logs
app 1.log
app 2.log
app 3.log
app 4.log
$ find logs -name '*.log' -print0 | xargs -0 -P 4 -n 1 gzip
$ ls logs
app 1.log.gz
app 2.log.gz
app 3.log.gz
app 4.log.gz
~~~

| الحتة | ليه |
|---|---|
| [[-print0]] و [[-0]] | الأسماء مفصولة بـ NUL، فـ [[app 1.log]] بالمسافة متتقسمش لـ [[app]] و [[1.log]] |
| [[-n 1]] | ملف واحد لكل [[gzip]]. من غيرها كل الملفات تروح لـ [[gzip]] واحد ومفيش توازي |
| [[-P 4]] | ٤ [[gzip]] في نفس الوقت. للحساب خليه قريب من [[nproc]] (عدد الـ cores) |

---

## ٣. اللوب: [[&]] و [[jobs -rp]] و [[wait -n]]

~~~bash
max=3
while read -r host; do
  while [ "$(jobs -rp | wc -l)" -ge "$max" ]; do wait -n; done
  ./check.sh "$host" < /dev/null &
done < hosts.txt
wait
~~~

### [[jobs -rp]]

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ bash -c 'sleep 2 & sleep 2 & jobs -rp | wc -l; jobs -rp'
2
199482
199483
~~~

[[-r]] (running) الشغالين بس، و [[-p]] (pid) الأرقام بس. و [[wc -l]] بيعدّ.

### [[wait -n]]

بيستنى **أول** واحد يخلص، ويرجّع كوده:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ bash -c '(sleep 0.2; exit 3) & sleep 1 & wait -n; echo "wait -n=$?"'
wait -n=3
~~~

فاللوب الداخلي معناه: «طول ما فيه ٣ شغالين، استنى واحد يخلص». اللوب كله في ملف [[loop.sh]]:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ time bash loop.sh
web1: up
web3: up
web2: up
db1: up
db2: up
cache1: up

real	0m2.027s
user	0m0.029s
sys	0m0.025s
~~~

نفس الثانيتين بتاع [[xargs]].

### فخ [[< /dev/null]]

جرّبت سكربت بيقرا stdin (زي [[ssh]] بالظبط) جوه [[while read]]:

~~~bash eat.sh
#!/usr/bin/env bash
# eat.sh: reads stdin like ssh does
echo "checked $1"
cat > /dev/null
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، items.txt فيه a لـ f)
$ while read -r x; do ./eat.sh "$x"; done < items.txt
checked a
--- مع < /dev/null
$ while read -r x; do ./eat.sh "$x" < /dev/null; done < items.txt
checked a
checked b
checked c
checked d
checked e
checked f
~~~

من غيرها، أول أمر **أكل** باقي سطور الملف من stdin بتاع اللوب، فـ [[read]] ملقاش حاجة واللوب خلص بعد عنصر واحد، ومن غير أي error.

### مين فشل بالظبط

هنا [[work.sh]] نسخة من [[check.sh]] بتطبع [[done اسم (pid رقم)]] لو نجح و [[fail اسم]] لو فشل، والرقم التاني ثواني الانتظار:

~~~bash work.sh
#!/usr/bin/env bash
# work.sh NAME SECONDS: waits, then fails for "bad" and succeeds for the rest
sleep "$2"
if [ "$1" = bad ]; then echo "fail $1"; exit 3; fi
echo "done $1 (pid $$)"
~~~

~~~bash who.sh
declare -A pids
for x in a bad c; do ./work.sh "$x" 1 & pids[$x]=$!; done
for x in "$__{!pids[@]}"; do
  if wait "$__{pids[$x]}"; then echo "ok $x"; else echo "FAILED $x (code $?)"; fi
done
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ bash who.sh
fail bad
done c (pid 199512)
done a (pid 199510)
ok c
ok a
FAILED bad (code 3)
~~~

[[$!]] رقم آخر بروسس اتشغّل في الخلفية، بنحفظه باسم العنصر. و [[wait PID]] بيرجّع كود البروسس ده بالظبط. (ترتيب [[ok c]] قبل [[ok a]] لأن الـ associative array مالوش ترتيب.)

---

## ٤. GNU [[parallel]]

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU parallel 20231122)
$ time parallel -j 3 --tag ./check.sh {} :::: hosts.txt; echo "exit=$?"
web1	web1: up
web2	web2: up
web3	web3: up
db1	db1: up
db2	db2: up
cache1	cache1: up

real	0m2.206s
user	0m0.146s
sys	0m0.106s
exit=0
$ printf "%s\n" web1 bad web3 | parallel -j 3 --tag ./check.sh {}; echo "parallel exit=$?"
web1	web1: up
bad	bad: DOWN
web3	web3: up
parallel exit=1
~~~

| الحتة | معناها |
|---|---|
| [[-j 3]] | ٣ في نفس الوقت (j = jobs) |
| [[::::]] | العناصر من ملف |
| [[:::]] | العناصر مكتوبة بعدها: [[parallel echo {} ::: a b c]] |
| [[--tag]] | اسم العنصر و TAB قبل كل سطر من ناتجه |
| [[-k]] | الناتج بترتيب اللستة مش بترتيب اللي خلص الأول |

ولما واحد فشل: [[bad	bad: DOWN]] ومعاه [[parallel exit=1]]، يعني **عدد** اللي فشلوا. و [[parallel]] بيطبع رسالة بتطلب منك تذكره لو بتستخدمه في بحث، والـ docs بتقول إنها بتختفي بـ [[--will-cite]] أو لما تشغّل [[parallel --citation]] مرة. في التجربة (من غير ترمنال تفاعلي) مظهرتش.

---

## الخلاصة

| الطريقة | مناسبة لـ | كود الخروج |
|---|---|---|
| [[xargs -P N]] | أمر واحد على لستة، أسرع حاجة تكتبها | 123 لو أي واحد فشل |
| [[&]] + [[wait -n]] | لما محتاج منطق جوه اللوب | [[wait PID]] لكل واحد |
| [[parallel -j N --tag]] | ناتج مقروء، وكود بعدد الفاشلين | عدد اللي فشلوا |

> جوه [[while read]]: [[< /dev/null]] لأي أمر ممكن يقرا stdin.`,
          ref: [
            { t: R`xargs(1): -P و -0 و -n و -I`, url: "https://man7.org/linux/man-pages/man1/xargs.1.html" },
            { t: R`Bash manual: Job Control Builtins (wait -n -p)`, url: "https://www.gnu.org/software/bash/manual/html_node/Job-Control-Builtins.html" },
            { t: R`GNU parallel`, url: "https://www.gnu.org/software/parallel/" },
          ],
          pre: [
            "bash/xargs",
            "bash/& و jobs و fg",
            "bash/find -print0 | while read",
          ],
        },
        {
          cmd: "timeout و retry",
          title: "حد زمني لأي أمر، وإعادة المحاولة بشكل محترم",
          learn: R`تحط حد زمني لأي أمر بـ [[timeout]] وتقرا كود الخروج بتاعه، وتكتب دالة [[retry]] بتعيد بعدد محدود وبتستنى أكتر كل مرة.`,
          out: R`سكربت عمره ما يعلّق للأبد على سيرفر مبيردش، ومبيقعش من أول غلطة شبكة عابرة.`,
          use: {
            prog: R`أي اتصال بالشبكة أو بقاعدة بيانات ممكن يعلّق أو يفشل مرة. نفس الفكرة موجودة في كل لغة (timeout في fetch، و retry مع backoff في مكتبات الـ HTTP)، وهنا بتعملها حوالين أي أمر.`,
            net: R`سيرفر بيقبل الاتصال ومبيردش أسوأ من سيرفر واقع: الواقع بيرفض في لحظة، والمعلّق بيسيب السكربت مستني. و [[timeout]] هو اللي بيحوّل «معلّق» لـ «فشل» تقدر تتعامل معاه.`,
            cs: R`[[timeout]] بيبعت إشارة TERM للأمر بعد الوقت، والبرنامج ممكن يتجاهلها. فيه إشارة واحدة مينفعش تتجاهل: KILL، وده اللي [[-k]] بيبعته بعدها.`,
          },
          desc: R`[[timeout 5 أمر]] بيشغّل الأمر، ولو لسه مخلصش بعد ٥ ثواني يوقّفه، ويرجّع كود خروج **124** عشان تعرف إنه اتقطع مش إنه فشل لوحده. و [[retry]] دالة صغيرة بتكتبها مرة: بتعيد الأمر لحد عدد محاولات، وبتستنى بين كل محاولة والتانية ضعف اللي قبلها (exponential backoff).

والاتنين مع بعض هم الشكل الصح لأي حاجة بتكلّم الشبكة في سكربت: [[retry 5 1 timeout 5 curl ...]] يعني «حاول لحد ٥ مرات، وكل محاولة بحد أقصى ٥ ثواني».

ودرس «sleep & wait» فيه لوب بيستنى خدمة تقوم. الدرس ده بيعمّم الفكرة: أي أمر، بأي عدد محاولات، ومع حد زمني لكل محاولة.`,
          example: R`timeout 5 curl -fsS -o /dev/null http://127.0.0.1:3000/health
echo "exit=$?"
timeout -k 5 30 ./backup.sh
retry() {
  local max=$1 delay=$2 n=1
  shift 2
  until "$@"; do
    if [ "$n" -ge "$max" ]; then
      echo "فشل بعد $n محاولات: $*" >&2
      return 1
    fi
    echo "محاولة $n فشلت، هستنى $__{delay}s" >&2
    sleep "$delay"
    n=$((n + 1))
    delay=$((delay * 2))
  done
}
retry 5 1 timeout 5 curl -fsS -o /dev/null http://127.0.0.1:3000/health`,
          lines: [
            R`[[timeout 5]] بيشغّل اللي بعده، ولو مخلصش في ٥ ثواني بيبعتله TERM. و [[curl -fsS -o /dev/null]]: [[-f]] يعتبر رد 4xx و 5xx فشل، و [[-sS]] ساكت إلا لو فيه error، و [[-o /dev/null]] يرمي جسم الرد لأن اللي يهمنا نجح ولا لأ بس.`,
            R`[[$?]] كود خروج آخر أمر. 0 نجح، و 124 يعني [[timeout]] هو اللي قطعه، وأي رقم تاني هو كود الأمر نفسه (curl رجّع 7 لما مفيش حد على البورت).`,
            R`[[-k 5]] (kill-after): لو بعد الـ TERM الأمر لسه شغال ٥ ثواني كمان، ابعتله KILL اللي مينفعش يتجاهل. و [[30]] الحد الأصلي بالثواني. من غير [[-k]] برنامج بيتجاهل TERM هيكمّل للآخر كأن مفيش [[timeout]].`,
            R`بنعرّف دالة اسمها [[retry]]. هتتنادى كده: [[retry عدد_المحاولات الانتظار_الأول الأمر وكل arguments بتاعته]].`,
            R`[[local]] بيخلي المتغيرات دي جوه الدالة بس، فمتبوظش متغير بنفس الاسم في السكربت. [[max]] أول argument، و [[delay]] التاني، و [[n]] عدّاد المحاولات بيبدأ من 1.`,
            R`[[shift 2]] بيشيل أول اتنين arguments من القايمة، فـ [[$@]] يبقى فيه الأمر بس ([[timeout 5 curl ...]]) جاهز يتشغّل زي ما هو.`,
            R`[[until]] عكس [[while]]: بيلف **طول ما** الأمر بيفشل، وأول ما ينجح يخرج. و [[$@]] بين علامتين تنصيص بيشغّل الأمر بكل arguments بتاعته وكل واحد في مكانه حتى لو فيه مسافة.`,
            R`لو العدّاد وصل للحد ([[-ge]] = greater or equal، أكبر من أو يساوي)، مفيش محاولات تاني. والفحص قبل الـ [[sleep]] عشان متستناش على الفاضي بعد آخر محاولة.`,
            R`بنقول فشل بعد كام محاولة وإيه الأمر ([[$*]] كل الـ arguments في نص واحد، مناسب للطباعة). و [[>&2]] على stderr عشان متختلطش بناتج الأمر نفسه لو حد بيستخدمه.`,
            R`[[return 1]] بيخرج من الدالة بفشل، فاللي نادى [[retry]] يعرف إن كل المحاولات خلصت. ومع [[set -e]] السكربت هيقف هنا.`,
            R`[[fi]] بتقفل الـ [[if]]: من هنا ورا لسه فيه محاولات، فهنستنى ونعيد.`,
            R`رسالة لكل محاولة فاشلة فيها الانتظار. [[$__{delay}]] بالأقواس عشان bash ميفهمش [[delays]] كاسم متغير، لأن حرف [[s]] لازق فيه.`,
            R`بيستنى عدد الثواني اللي في [[delay]] قبل المحاولة الجاية، عشان الخدمة تاخد وقت تقوم ومتضربهاش طلبات ورا بعض.`,
            R`[[$(( ))]] حساب أرقام: زوّد العدّاد واحد.`,
            R`الانتظار الجاي ضعف اللي فات: ١ ثم ٢ ثم ٤ ثم ٨. ده الـ exponential backoff: لو المشكلة ثانية بتتحل بسرعة، ولو السيرفر تقيل مش بتزحمه أكتر.`,
            R`[[done]] بتقفل لوب [[until]]، واللوب بيرجع يجرّب الأمر تاني من أوله.`,
            R`قفلة الدالة.`,
            R`الاستخدام الحقيقي: لحد ٥ محاولات، أول انتظار ثانية، وكل محاولة [[curl]] جوه [[timeout 5]]. فأسوأ حالة: ٥ محاولات × ٥ ثواني + ١+٢+٤+٨ ثواني انتظار، يعني أقل من دقيقة، ومستحيل يعلّق للأبد.`,
          ],
          try: R`شغّل [[timeout 2 sleep 10; echo $?]] و [[timeout 5 sleep 1; echo $?]] وقارن. وبعدين انسخ دالة [[retry]] في الترمنال وجرّب [[retry 3 1 false]] وشوف الرسايل والوقت.`,
          practice: [
            { lvl: 'سريع', t: R`[[timeout 2 sleep 10; echo $?]] وبعدها [[timeout -s KILL 1 sleep 5; echo $?]].`, done: R`الأولى طبعت 124 بعد ثانيتين (اتقطع بـ TERM)، والتانية 137 بعد ثانية (128 + 9 بتاع KILL)، فتقدر تفرّق بين «اتقطع» و «فشل لوحده».`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، timeout من GNU coreutils 9.4، يوزر sara)
$ time timeout 2 sleep 10; echo "exit=$?"

real	0m2.002s
user	0m0.002s
sys	0m0.000s
exit=124
$ time timeout -s KILL 1 sleep 5; echo "exit=$?"
environment: line 1: 196948 Killed                  timeout -s KILL 1 sleep 5

real	0m1.002s
user	0m0.000s
sys	0m0.002s
exit=137
~~~

**ليه كده:**
- [[timeout 2]] بعت [[TERM]] لـ [[sleep]] بعد ثانيتين ([[real 0m2.002s]])، و [[timeout]] نفسه رجّع **124**: كود خاص معناه «أنا اللي قطعته».
- [[-s KILL]]: بدل [[TERM]] بيبعت [[KILL]]. والـ KILL بيقتل [[timeout]] نفسه، فالشيل شاف 137 (128 + 9) وطبع سطر [[Killed]].
- فـ 124 = اتقطع بالوقت، و 137 = اتقتل بالقوة، وأي رقم تاني = الأمر خلص لوحده بالكود ده.

**الغلطة الشائعة:** تستخدم [[-s KILL]] على طول «عشان مضمون». البرنامج مبياخدش فرصة ينضّف (ملفات مؤقتة، أقفال، اتصال قاعدة بيانات). الأحسن [[timeout -k 5 30]]: [[TERM]] بعد ٣٠، ولو لسه شغال [[KILL]] بعد ٥ كمان.` },
            { lvl: 'تطبيق', t: R`[[flaky.sh]] بيفشل أول مرتين وينجح في التالتة (بعدّاد في ملف). شغّله بـ [[retry 5 1 ./flaky.sh]] وقيس الوقت.`, done: R`ظهرت رسالتين «محاولة 1 فشلت» و «محاولة 2 فشلت»، وبعدين نجح و [[echo $?]] طبع 0 بعد حوالي ٣ ثواني (ثانية + ثانيتين انتظار).`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، retry من مثال الدرس، يوزر sara)
$ cat flaky.sh
#!/usr/bin/env bash
# flaky.sh: fails the first two times, succeeds the third (counter in a file)
f=/tmp/flaky.count
n=$(( $(cat "$f" 2>/dev/null || echo 0) + 1 ))
echo "$n" > "$f"
[ "$n" -ge 3 ]
$ time retry 5 1 ./flaky.sh; echo "exit=$?"
محاولة 1 فشلت، هستنى 1s
محاولة 2 فشلت، هستنى 2s

real	0m3.018s
user	0m0.005s
sys	0m0.009s
exit=0
~~~

**ليه كده:**
- [[flaky.sh]] بيزوّد عدّاد في [[/tmp/flaky.count]] كل مرة، وبينجح بس لما يوصل 3.
- [[retry 5 1]]: لحد ٥ محاولات، أول انتظار ثانية وبيتضاعف. فشل مرتين (ثانية ثم ثانيتين)، ونجح في التالتة: [[real 0m3.018s]] و 0.
- [[until "$@"]] بيشغّل الأمر زي ما هو بكل الـ arguments.

**الغلطة الشائعة:** تعمل retry على حاجة مش بتتعاد بأمان، زي «اعمل order» أو «ابعت إيميل». لو أول محاولة نجحت فعلًا والرد بس اتأخر، الـ retry هيعملها مرتين. الـ retry للحاجات اللي تكرارها مبيضرّش (فحص، تحميل، قراية).` },
            { lvl: 'تحدي', t: R`عايز حد زمني على الـ retry كله، مش على كل محاولة. جرّب [[timeout 5 retry 3 1 false]]، وبعدين [[export -f retry]] و [[timeout 4 bash -c 'retry 10 1 false']].`, done: R`الأولى طبعت [[timeout: failed to run command 'retry': No such file or directory]] و [[echo $?]] طبع 127: [[timeout]] برنامج منفصل ومبيشوفش دوال الشيل. التانية اتقطعت بعد ٤ ثواني و [[echo $?]] طبع 124.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر sara)
$ timeout 5 retry 3 1 false; echo "exit=$?"
timeout: failed to run command ‘retry’: No such file or directory
exit=127
$ export -f retry; time timeout 4 bash -c "retry 10 1 false"; echo "exit=$?"
محاولة 1 فشلت، هستنى 1s
محاولة 2 فشلت، هستنى 2s
محاولة 3 فشلت، هستنى 4s

real	0m4.002s
user	0m0.003s
sys	0m0.005s
exit=124
~~~

**ليه كده:**
- [[timeout]] برنامج منفصل (في [[/usr/bin]])، بيدوّر على [[retry]] كملف في الـ PATH، ومش عارف حاجة عن دوال الشيل. فـ [[failed to run command]] و 127 (الكود بتاع «الأمر مش موجود»).
- [[export -f retry]] بيحط الدالة في البيئة، و [[bash -c]] جديد بيقراها من هناك. فبقى عندنا [[timeout 4]] حوالين الـ retry **كله**: ٣ محاولات وانتظار، واتقطع عند ٤ ثواني بالظبط و 124.

**الغلطة الشائعة:** تحط [[timeout]] جوه الـ retry بس ([[retry 5 1 timeout 5 curl ...]]) وتفتكر إن ده حد للكل. ده حد لكل محاولة؛ مع الانتظار المتضاعف الكل ممكن يوصل لدقايق. في مثال الدرس ٥ محاولات على بورت مقفول خدت ١٥ ثانية:

~~~text اتشغّل فعلًا (مثال الدرس)
$ timeout 5 curl -fsS -o /dev/null http://127.0.0.1:3000/health; echo "exit=$?"
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
exit=7
$ timeout -k 5 30 ./backup.sh; echo "exit=$?"
backup: شغال
backup: خلص
exit=0
$ time retry 5 1 timeout 5 curl -fsS -o /dev/null http://127.0.0.1:3000/health; echo "exit=$?"
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
محاولة 1 فشلت، هستنى 1s
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
محاولة 2 فشلت، هستنى 2s
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
محاولة 3 فشلت، هستنى 4s
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
محاولة 4 فشلت، هستنى 8s
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
فشل بعد 5 محاولات: timeout 5 curl -fsS -o /dev/null http://127.0.0.1:3000/health

real	0m15.046s
user	0m0.012s
sys	0m0.034s
exit=1
~~~` },
          ],
          ci: [
            { os: [R`ubuntu`], sh: R`bash`, run: R`timeout 1 sleep 5
echo "code=$?"`, expect: [R`code=124`] },
          ],
          sol: R`اتشغّل على أوبونتو 24.04 جوه Docker: [[timeout 2 sleep 10]] رجّع [[124]] بعد ثانيتين، و [[timeout 5 sleep 1]] رجّع [[0]] بعد ثانية لأنه خلص قبل الحد. و [[retry 3 1 false]] طبع:

~~~text
محاولة 1 فشلت، هستنى 1s
محاولة 2 فشلت، هستنى 2s
فشل بعد 3 محاولات: false
~~~

ورجّع 1 بعد ٣ ثواني تقريبًا (١ + ٢ انتظار، ومفيش انتظار بعد آخر محاولة).`,
          solCode: R`timeout 2 sleep 10; echo $?
timeout 5 sleep 1; echo $?
retry 3 1 false; echo $?`,
          mac: ["diff", R`[[timeout]] مش موجود على الماك. [[brew install coreutils]] بيدّيك [[gtimeout]] بنفس الخيارات بالظبط. ودالة [[retry]] شغالة زي ما هي في bash و zsh. ده من الـ docs، مش متجرّب على ماك.`],
          flag: "script",
          deep: {
            why: R`سكربت من غير حد زمني ممكن يفضل مستني للأبد: سيرفر قبل الاتصال ومبيردش، أو ديسك شبكة علّق، أو أمر مستني input. ولو السكربت في cron، النسخة الجاية هتبدأ فوقه، وبعدها التالتة. وسكربت من غير retry بيقع من أول مرة الشبكة قطعت نص ثانية، وده بيحصل كل يوم على أي سيرفر.`,
            how: R`[[timeout]] بيشغّل الأمر كبروسس ابن، وبيضبط منبّه. لو المنبّه رن قبل ما الابن يخلص، بيبعتله إشارة (TERM افتراضيًا، وتقدر تغيّرها بـ [[-s INT]] مثلًا)، ويرجّع 124. ولو الأمر خلص قبل كده بيرجّع كود الأمر نفسه زي ما هو.

البرنامج يقدر يتجاهل TERM. جرّبت [[bash -c 'trap "" TERM; sleep 5']] جوه [[timeout 1]]: أخد **٥ ثواني** مش ثانية، ورجّع 124. ومع [[-k 2]] اتقتل بعد ٣ ثواني (١ + ٢) ورجّع **137** (128 + 9، رقم إشارة KILL).

و [[timeout]] برنامج منفصل، فمش بيشوف الدوال ولا الـ builtins: [[timeout 2 f]] على دالة رجّع [[failed to run command 'f': No such file or directory]] بكود 127، ونفس الحكاية مع [[read]]. الحل للدالة: [[export -f f]] وبعدين [[timeout 2 bash -c f]].

والـ retry: [[until "$@"]] بيشغّل الأمر، ولو نجح يخرج من اللوب على طول. ولو فشل يزوّد الانتظار للضعف. ولازم يبقى فيه حد أقصى، وإلا retry بقى هو نفسه حاجة بتعلّق للأبد.`,
            when: R`أي أمر بيكلّم الشبكة في سكربت: [[curl]] و [[ssh]] و [[rsync]] و [[git pull]] و [[pg_dump]] من سيرفر تاني. وأي خطوة في cron ممكن تعلّق. والـ retry للحاجات اللي فشلها مؤقت (شبكة، خدمة بتقوم)، مش لحاجة فشلها ثابت (باسورد غلط، ملف مش موجود).`,
            mistakes: R`تعمل retry لأمر مش آمن يتعاد (زي [[POST]] بيعمل طلب أو بيدفع): لو المحاولة الأولى نجحت بس الرد اتقطع، التانية هتعمل نفس الحاجة مرتين. أو تكتب [[timeout 5 myfunc]] على دالة. أو تتعامل مع 124 كأنه فشل عادي فتضيع معلومة «علّق» مقابل «رفض». أو retry من غير حد أقصى. أو تنسى إن [[curl]] عنده [[--max-time]] و [[--retry]] جواه، وهم أدق للـ HTTP.`
          },
          teach: R`## الفكرة

حاجتين بيخلّوا السكربت يتحمّل الشبكة: **حد زمني** لكل أمر، و**إعادة محاولة** بعدد محدود. وكل اللي تحت اتشغّل على أوبونتو 24.04 جوه Docker.

---

## ١. [[timeout]] وكود الخروج بتاعه

~~~bash
timeout 2 sleep 10; echo "exit=$?"
timeout 5 sleep 1; echo "exit=$?"
timeout 2 bash -c 'exit 7'; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، timeout من GNU coreutils 9.4)
$ timeout 2 sleep 10; echo "exit=$?"
exit=124
$ timeout 5 sleep 1; echo "exit=$?"
exit=0
$ timeout 2 bash -c 'exit 7'; echo "exit=$?"
exit=7
~~~

| الكود | معناه |
|---|---|
| [[124]] | الوقت خلص و [[timeout]] قطع الأمر |
| [[0]] | الأمر خلص قبل الوقت ونجح |
| [[7]] | الأمر خلص قبل الوقت ورجّع الكود بتاعه هو |
| [[137]] | اتقتل بـ KILL بعد [[-k]] (128 + رقم الإشارة 9) |
| [[127]] | [[timeout]] ملقاش الأمر أصلًا (دالة أو builtin أو اسم غلط) |

---

## ٢. البرنامج اللي بيتجاهل TERM، و [[-k]]

~~~bash
time (timeout 1 bash -c 'trap "" TERM; sleep 5'; echo "exit=$?")
time (timeout -k 2 1 bash -c 'trap "" TERM; sleep 5'; echo "exit=$?")
~~~

[[trap "" TERM]] معناها «تجاهل إشارة TERM» (درس «trap»)، و [[sleep]] اللي جوه بيورث التجاهل ده.

~~~text اتشغّل فعلًا (ubuntu:24.04، timeout من GNU coreutils 9.4)
$ time (timeout 1 bash -c 'trap "" TERM; sleep 5'; echo "exit=$?")
exit=124

real	0m5.005s
user	0m0.004s
sys	0m0.002s
$ time (timeout -k 2 1 bash -c 'trap "" TERM; sleep 5'; echo "exit=$?")
environment: line 1: 199707 Killed                  timeout -k 2 1 bash -c 'trap "" TERM; sleep 5'
exit=137

real	0m3.002s
user	0m0.002s
sys	0m0.000s
~~~

- الأولى: [[timeout 1]] بعت TERM بعد ثانية، والبرنامج تجاهله، فكمّل **٥ ثواني**. يعني [[timeout]] من غير [[-k]] مش ضمان.
- التانية: بعد الثانية بعت TERM، وبعد ثانيتين كمان ([[-k 2]]) بعت KILL. المجموع ٣ ثواني، والكود 137.

وتقدر تغيّر الإشارة الأولى: [[timeout -s INT 1 sleep 5]] بيبعت INT (زي Ctrl+C) ورجّع برضه 124. و [[--preserve-status]] بيرجّع كود الأمر الحقيقي بدل 124 (رجّع 143 = 128 + 15، رقم TERM):

~~~text اتشغّل فعلًا (ubuntu:24.04، timeout من GNU coreutils 9.4)
$ timeout -s INT 1 sleep 5; echo "exit=$?"
exit=124
$ timeout --preserve-status 1 sleep 5; echo "exit=$?"
exit=143
~~~

---

## ٣. [[timeout]] مبيشوفش الدوال

~~~bash
f() { sleep 1; }
timeout 2 f
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، timeout من GNU coreutils 9.4)
$ f() { sleep 1; }
$ timeout 2 f; echo "exit=$?"
timeout: failed to run command ‘f’: No such file or directory
exit=127
$ timeout 1 read x; echo "exit=$?"
timeout: failed to run command ‘read’: No such file or directory
exit=127
~~~

[[timeout]] برنامج في [[/usr/bin]] مش جزء من bash، فبيدوّر على [[f]] كملف. ونفس الخطأ مع [[timeout 1 read x]]. والحل:

~~~text اتشغّل فعلًا (نفس الشيل، f متعرّفة فوق)
$ export -f f
$ timeout 3 bash -c "f; echo f ran"; echo "exit=$?"
f ran
exit=0
~~~

[[export -f]] بيبعت الدالة للبروسسات اللي جاية، و [[bash -c f]] بيشغّل bash جديد بيناديها. اتجرّب: طبع [[f ran]] و [[exit=0]].

---

## ٤. دالة [[retry]]

اتجرّبت على دالة [[flaky]] بتفشل أول مرتين وتنجح التالتة:

~~~text اتشغّل فعلًا (ubuntu:24.04، retry من المثال)
$ c=0; flaky() { c=$((c + 1)); [ "$c" -ge 3 ]; }
$ retry 5 1 flaky; echo "exit=$?"
محاولة 1 فشلت، هستنى 1s
محاولة 2 فشلت، هستنى 2s
exit=0
~~~

وعلى أمر بيفشل دايمًا:

~~~text اتشغّل فعلًا (أمر بيفشل دايمًا)
$ retry 2 1 false; echo "exit=$?"
محاولة 1 فشلت، هستنى 1s
فشل بعد 2 محاولات: false
exit=1
~~~

### بتلف إزاي

| المحاولة | الأمر | لو فشل |
|---|---|---|
| ١ | بيشتغل | يطبع ويستنى ١ ثانية، [[delay]] تبقى ٢ |
| ٢ | بيشتغل | يطبع ويستنى ٢ ثانية، [[delay]] تبقى ٤ |
| آخر واحدة ([[n]] = [[max]]) | بيشتغل | يطبع «فشل بعد» و [[return 1]] من غير انتظار |
| أي واحدة نجحت | بيشتغل | [[until]] يخرج والدالة ترجّع 0 |

---

## ٥. الاتنين مع بعض

### الخدمة واقفة خالص

~~~text اتشغّل فعلًا (مفيش حاجة على 3000)
$ timeout 5 curl -fsS -o /dev/null http://127.0.0.1:3000/health; echo "exit=$?"
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
exit=7
~~~

مفيش حد على البورت، فالنواة رفضت في لحظة و curl رجّع 7 بتاعه. [[timeout]] معملش حاجة.

### سيرفر بيقبل ومبيردش (الأخطر)

عملت سيرفر Python صغير بيقبل الاتصال ومبيردش خالص:

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، سيرفر على 8620 بيقبل ومبيردش)
$ time timeout 3 curl -fsS -o /dev/null http://127.0.0.1:8620/health; echo "exit=$?"

real	0m3.002s
user	0m0.002s
sys	0m0.006s
exit=124
$ time curl --max-time 3 -fsS -o /dev/null http://127.0.0.1:8620/health; echo "exit=$?"
curl: (28) Operation timed out after 3002 milliseconds with 0 bytes received

real	0m3.007s
user	0m0.005s
sys	0m0.000s
exit=28
~~~

من غير أي حد، curl كان هيفضل مستني لحد ما السيرفر يقفل (والسيرفر ده مبيقفلش). [[timeout 3]] قطعه بـ 124، و [[--max-time 3]] بتاع curl نفسه قطعه بـ 28 ومعاه رسالة أوضح. لـ curl لوحده [[--max-time]] أدق؛ و [[timeout]] للأوامر اللي ملهاش حد زمني جواها.

### [[retry]] والخدمة بتقوم بعد ٤ ثواني

~~~text اتشغّل فعلًا (الخدمة بتقوم على 3000 بعد ٤ ثواني من بداية الأمر)
$ time retry 5 1 timeout 5 curl -fsS -o /dev/null http://127.0.0.1:3000/health; echo "retry exit=$?"
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
محاولة 1 فشلت، هستنى 1s
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
محاولة 2 فشلت، هستنى 2s
curl: (7) Failed to connect to 127.0.0.1 port 3000 after 0 ms: Couldn't connect to server
محاولة 3 فشلت، هستنى 4s

real	0m7.040s
user	0m0.028s
sys	0m0.009s
retry exit=0
~~~

المحاولة الرابعة نجحت (بعد ١ + ٢ + ٤ = ٧ ثواني) فمطبعتش حاجة، والدالة رجّعت 0. ولو الخدمة مقامتش خالص (بورت 3999 مع [[retry 3 1]]):

~~~text اتشغّل فعلًا (مفيش حاجة على 3999)
$ time retry 3 1 timeout 5 curl -fsS -o /dev/null http://127.0.0.1:3999/health; echo "retry exit=$?"
curl: (7) Failed to connect to 127.0.0.1 port 3999 after 0 ms: Couldn't connect to server
محاولة 1 فشلت، هستنى 1s
curl: (7) Failed to connect to 127.0.0.1 port 3999 after 0 ms: Couldn't connect to server
محاولة 2 فشلت، هستنى 2s
curl: (7) Failed to connect to 127.0.0.1 port 3999 after 0 ms: Couldn't connect to server
فشل بعد 3 محاولات: timeout 5 curl -fsS -o /dev/null http://127.0.0.1:3999/health

real	0m3.029s
user	0m0.020s
sys	0m0.008s
retry exit=1
~~~

تلات محاولات، وبعدين «فشل بعد 3 محاولات» و [[retry exit=1]] بعد ٣ ثواني.

### مع [[set -e]]

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ bash -c 'set -e; timeout 1 sleep 3; echo "not reached"'; echo "outer exit=$?"
outer exit=124
~~~

124 فشل زي أي فشل، فـ [[set -e]] وقف السكربت. لو عايز تكمّل وتتصرف: [[timeout 5 أمر || rc=$?]] وبعدين افحص [[rc]].

---

## الخلاصة

| عايز | اكتب |
|---|---|
| حد زمني | [[timeout 5 أمر]]، والكود 124 لو اتقطع |
| حد زمني مضمون | [[timeout -k 5 30 أمر]] |
| تعيد بعدد | [[retry 5 1 أمر]] |
| الاتنين | [[retry 5 1 timeout 5 أمر]] |

> [[timeout]] على دالة مش هيشتغل (127). و retry بس للحاجات اللي إعادتها آمنة.`,
          ref: [
            { t: R`timeout(1): -s و -k والكود 124`, url: "https://man7.org/linux/man-pages/man1/timeout.1.html" },
            { t: R`Bash manual: Bourne Shell Builtins (export -f)`, url: "https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html" },
            { t: R`Bash manual: Looping Constructs (until)`, url: "https://www.gnu.org/software/bash/manual/html_node/Looping-Constructs.html" },
          ],
          pre: [
            "bash/curl",
            "bash/&& و || و ;",
          ],
        },
        {
          cmd: "exec 9> و flock",
          title: "السكربت يمنع نسخة تانية منه تشتغل في نفس الوقت",
          learn: R`تحط قفل جوه السكربت نفسه بـ [[exec 9>]] و [[flock]]، فالنسخة التانية ترفض أو تستنى.`,
          out: R`باك أب أو نشر أو مزامنة مستحيل يشتغلوا مرتين فوق بعض، سواء من cron أو من حد كتبه بإيده.`,
          use: {
            prog: R`ده نفس الـ mutex في البرمجة: حتة كود واحدة بس تدخلها في نفس الوقت. هنا الحتة هي السكربت كله، والقفل ملف.`,
            net: R`cron بيشغّل الباك أب كل ساعة. لو مرة أخدت ساعة ونص، التانية هتبدأ فوقها وتكتب على نفس الملفات. القفل بيمنع ده.`,
            cs: R`القفل مربوط بالـ file descriptor المفتوح مش بالبروسس. فالنواة بتفكّه لوحدها لما آخر واحد ماسك الـ fd يقفله، حتى لو البروسس اتقتل بـ [[kill -9]].`,
          },
          desc: R`[[flock]] بيمسك قفل على ملف، وأي حد تاني بيحاول يمسك نفس القفل يستنى أو يفشل. وفي درس «cron للسكربت» استخدمناه **من برّه**: [[flock -n ملف أمر]]. هنا هنحطه **جوه** السكربت، فالحماية تشتغل مهما كان مين شغّله: cron، أو انت بإيدك، أو systemd timer.

الشكل في سطرين: [[exec 9>/run/lock/backup.lock]] بيفتح ملف القفل على رقم 9 (file descriptor) لحد ما السكربت يخلص، و [[flock -n 9 || exit 1]] بيحاول يقفله، ولو حد تاني ماسكه يخرج على طول.

ومش محتاج تمسح ملف القفل في الآخر: القفل بيتفك لوحده لما السكربت يخلص أو يقع أو يتقتل. بس فيه فخ واحد مهم: أي بروسس السكربت شغّله في الخلفية **بياخد نسخة من الـ fd ده**، والقفل يفضل ماسك لحد ما هو كمان يخلص.`,
          example: R`#!/usr/bin/env bash
set -euo pipefail
exec 9>/run/lock/backup.lock
if ! flock -n 9; then
  echo "[$$] فيه نسخة تانية شغالة، خارج" >&2
  exit 1
fi
echo "[$$] مسكت القفل، شغال"
sleep 3
# لو لازم تستنى بدل ما تخرج (بحد أقصى ٣٠ ثانية):
# flock -w 30 9 || exit 1
# أي حاجة بتشغّلها في الخلفية اقفل عندها الـ fd:
sleep 30 9>&- &`,
          lines: [
            R`[[set -euo pipefail]]: السكربت يقف عند أول أمر يفشل، وأي متغير مش متعرّف يبقى error، وفشل أي حتة في pipe يبان. اتشرح بالتفصيل في درس «set -euo pipefail».`,
            R`[[exec]] من غير أمر بيغيّر الـ redirects بتاعة الشيل **نفسه** لحد ما السكربت يخلص. و [[9>ملف]] معناها افتح الملف للكتابة على رقم 9 (أي رقم من 3 لـ 9 فاضي؛ 0 و 1 و 2 هم stdin و stdout و stderr). ولو الملف مش موجود بيتعمل فاضي. و [[/run/lock]] فولدر النظام لملفات القفل، وصلاحياته [[drwxrwxrwt]] فأي يوزر يقدر يعمل فيه.`,
            R`[[flock -n 9]] بيحاول يمسك قفل على الملف المفتوح على رقم 9. [[-n]] (nonblock) معناها لو حد ماسكه متستناش، افشل على طول بـ exit code 1. و [[if !]] بتعكس النتيجة: لو **فشل** في القفل، ادخل جوه.`,
            R`[[$$]] رقم البروسس بتاع السكربت، بنطبعه عشان لما نسختين يطبعوا تعرف مين قال إيه. و [[>&2]] بيبعت الرسالة على stderr عشان متختلطش بالناتج العادي، و cron بيبعتها في الإيميل أو اللوج.`,
            R`[[exit 1]]: النسخة التانية بتخرج بكود فشل. لو عايز «فيه نسخة شغالة» تتحسب نجاح (عشان المراقبة متزعقش) خليها [[exit 0]]؛ ده قرار، مش قاعدة.`,
            R`[[fi]] بتقفل الـ [[if]]. من هنا ورا، السكربت ده متأكد إنه النسخة الوحيدة اللي شغالة.`,
            R`هنا الشغل الحقيقي (باك أب، مزامنة، نشر). والقفل ماسك طول الوقت ده لأن رقم 9 لسه مفتوح، ومحتاجش تكتب أي حاجة عشان تفكّه.`,
            R`[[sleep 3]] مكان الشغل في التجربة، عشان نلحق نشغّل نسخة تانية واحنا شايفين الأولى لسه ماسكة.`,
            R`[[9>&-]] معناها «اقفل رقم 9» عند الأمر ده بس، و [[&]] بيشغّله في الخلفية. من غير [[9>&-]] البروسس اللي في الخلفية بيورث نسخة من الـ fd، والقفل يفضل ماسك حتى بعد ما السكربت نفسه يخلص. و [[sleep 30]] هنا مكان أي أمر طويل بيكمّل بعد السكربت (زي رفع ملف أو تنضيف).`,
          ],
          try: R`احفظ المثال في [[job.sh]] (غيّر المسار لـ [[/tmp/job.lock]] لو مش على لينكس فيه [[/run/lock]]) واعمله [[chmod +x]]. شغّل [[./job.sh & sleep 0.5; ./job.sh; echo "exit=$?"; wait]]. وبعدين بدّل [[-n]] بـ [[-w 5]] وجرّب تاني.`,
          practice: [
            { lvl: 'سريع', t: R`[[flock -n /tmp/x.lock sleep 3 &]]، وبعدها على طول [[flock -n /tmp/x.lock echo hi; echo $?]] و [[flock -E 75 -n /tmp/x.lock echo hi; echo $?]].`, done: R`مطبعش [[hi]] في الاتنين، والكود 1 في الأولى و 75 في التانية. [[-E]] بيخليك تفرّق في cron بين «القفل مشغول» وبين إن الأمر نفسه فشل بـ 1.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، flock من util-linux 2.39.3، يوزر sara)
$ flock -n /tmp/x.lock sleep 3 & sleep 0.3; flock -n /tmp/x.lock echo hi; echo "exit=$?"; flock -E 75 -n /tmp/x.lock echo hi; echo "exit=$?"
exit=1
exit=75
~~~

**ليه كده:**
- أول [[flock -n /tmp/x.lock sleep 3 &]] مسك القفل لمدة ٣ ثواني في الخلفية.
- التاني بـ [[-n]]: القفل مشغول، فمشغّلش [[echo hi]] خالص ورجّع 1.
- [[-E 75]]: نفس الموقف بس الكود 75 بدل 1. فلو [[echo]] (أو أي أمر) فشل لوحده بـ 1، تقدر تفرّق.

**الغلطة الشائعة:** cron بيشغّل [[flock -n lock backup.sh || mail ...]] وانت فاكر إن الإيميل معناه إن الباك أب فشل. هو ممكن يكون «القفل مشغول» بس. بـ [[-E]] تفرّق بين الاتنين.` },
            { lvl: 'تطبيق', t: R`وانت ماسك القفل من ترمنال، جرّب [[time flock -w 1 /tmp/x.lock echo hi; echo $?]].`, done: R`استنى ثانية واحدة بالظبط تقريبًا، مطبعش [[hi]]، و [[echo $?]] طبع 1. ولو القفل اتفك قبل الثانية كان هيطبع [[hi]] على طول.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر sara، والقفل ماسكه sleep 3 في الخلفية)
$ time flock -w 1 /tmp/x.lock echo hi; echo "exit=$?"

real	0m1.002s
user	0m0.001s
sys	0m0.000s
exit=1
$ flock -w 1 /tmp/x.lock echo hi; echo "exit=$?"
hi
exit=0
~~~

**ليه كده:**
- [[-w 1]]: استنى لحد ثانية. القفل فضل مشغول، فبعد [[real 0m1.002s]] رجّع 1 من غير ما يشغّل [[echo]].
- التشغيلة التانية بعد ما الـ [[sleep 3]] خلص: القفل فاضي، فـ [[hi]] على طول و 0.

**الغلطة الشائعة:** تستخدم [[flock]] من غير [[-n]] ولا [[-w]] في cron. لو نسخة علّقت، كل تشغيلة جديدة هتقف مستنية للأبد، وبعد يوم يبقى عندك مئات العمليات واقفة طابور.` },
            { lvl: 'تحدي', t: R`[[job.sh]] بيمسك القفل بـ [[exec 9>]] ويشغّل [[sleep 20 &]] ويخلص. شغّله مرتين ورا بعض. وبعدين صلّحه بـ [[sleep 20 9>&- &]] وكرّر.`, done: R`قبل التصليح: الأولى خلصت على طول، والتانية طبعت «فيه نسخة تانية» و [[echo $?]] طبع 1 رغم إن السكربت الأول مات، لأن الـ [[sleep]] ورث الـ fd 9 وماسك القفل. بعد [[9>&-]]: التانية مسكت القفل على طول.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر sara)
$ ./job.sh; echo "exit=$?"
[197019] مسكت القفل
[197019] خلصت
exit=0
$ ./job.sh; echo "exit=$?"
[197023] فيه نسخة تانية شغالة
exit=1
$ pgrep -u sara -fa "^sleep 20$"
197021 sleep 20
$ diff job.sh job-fixed.sh
5c5
< sleep 20 &
---
> sleep 20 9>&- &
$ ./job-fixed.sh; echo "exit=$?"
[197032] مسكت القفل
[197032] خلصت
exit=0
$ ./job-fixed.sh; echo "exit=$?"
[197036] مسكت القفل
[197036] خلصت
exit=0
~~~

**ليه كده:**
- [[job.sh]] خلص على طول، بس [[sleep 20 &]] ورث كل الـ fds المفتوحة ومنها 9. القفل مربوط بالملف المفتوح، مش بالعملية اللي فتحته، فطول ما [[sleep]] عايش القفل مسكوك. [[pgrep]] لقاه.
- [[9>&-]] على [[sleep]] بس: بيقفل fd 9 عنده قبل ما يشتغل. فالتانية مسكت القفل على طول.

**الغلطة الشائعة:** السكربت بيشغّل حاجة في الخلفية (سيرفر، أو [[tail -f]]) وبعدها بتلاقي cron بيقول «فيه نسخة تانية» لساعات. دوّر بـ [[lsof /tmp/job.lock]] أو [[fuser]] على مين ماسك الملف (متجرّبوش هنا)، واقفل الـ fd عند أي حاجة بتتشغّل في الخلفية.` },
          ],
          sol: R`اتشغّل على أوبونتو 24.04 جوه Docker:

~~~text
[270] مسكت القفل، شغال
[274] فيه نسخة تانية شغالة، خارج
second exit=1
[270] خلصت
~~~

التانية رفضت على طول بكود 1، والأولى كمّلت. ومع [[flock -w 5 9]] التانية استنت لحد ما الأولى خلصت ومسكته (أخدت [[2.5s]]، الباقي من التلات ثواني)، وطبعت [[مسكته بعد ما استنيت]].`,
          solCode: R`./job.sh & sleep 0.5; ./job.sh; echo "second exit=$?"; wait`,
          mac: ["diff", R`[[flock]] جزء من util-linux ومش موجود على الماك. فيه نسخة بـ [[brew install flock]] بنفس الخيارات، أو بديل من غير أدوات: [[mkdir /tmp/job.lock]] بيفشل لو الفولدر موجود، وده ذرّي، بس لازم تمسحه بنفسك في [[trap]] ولو السكربت اتقتل بـ [[kill -9]] بيفضل. ومفيش [[/run/lock]] على الماك، استخدم [[/tmp]]. ده من الـ docs، مش متجرّب على ماك.`],
          flag: "script",
          deep: {
            why: R`أي سكربت بيتشغّل لوحده (cron أو timer) ممكن يتشغّل وهو لسه شغال من المرة اللي قبلها، لو المرة دي خدت وقت أطول من العادي. ونسختين باك أب فوق بعض يعني ملف مضروب، ونشرتين فوق بعض يعني رابط [[current]] بيشاور على نسخة نصها ناقص. والقفل جوه السكربت بيحميك حتى لو حد شغّله بإيده وهو مش واخد باله إن cron شغّله من دقيقة.`,
            how: R`[[flock]] بيستخدم system call اسمه [[flock(2)]]: قفل «استشاري» (advisory) على الملف المفتوح. يعني مش بيمنع حد يقرا أو يكتب في الملف، بيمنع بس حد **تاني بيطلب نفس القفل**. فكل النسخ لازم تستخدم نفس الملف ونفس الطريقة.

القفل مربوط بالـ open file description اللي اتعمل بـ [[exec 9>]]، مش بالبروسس. والنواة بتفكّه لما **آخر** fd بيشاور عليه يتقفل. وده معناه حاجتين اتجرّبوا فعلًا:

- السكربت اتقتل بـ [[kill -9]] (مفيش trap اشتغل): القفل اتفك لوحده، بس **بعد** ما [[sleep 3]] اللي كان شغّله خلص، لأن [[sleep]] كان وارث رقم 9 وفضل شغال لوحده (الـ parent بتاعه بقى 1).
- بروسس في الخلفية من غير [[9>&-]]: القفل فضل ماسك بعد ما السكربت خلص، والنسخة الجديدة رفضت. ومع [[9>&-]] النسخة الجديدة مسكت القفل على طول.

وملف القفل نفسه بيفضل موجود فاضي ([[-rw-r--r-- 0 job.lock]])، ووجوده مش معناه إن فيه قفل. القفل في النواة مش في الملف، فمتعملش [[test -f]] عشان تعرف فيه نسخة شغالة.`,
            when: R`أي سكربت في cron أو systemd timer. سكربت نشر ممكن اتنين في الفريق يشغّلوه سوا. أي سكربت بيكتب في نفس الملفات كل مرة (مزامنة، تنضيف لوجات، توليد تقارير).`,
            mistakes: R`تعمل قفل بـ [[test -f lock || touch lock]]: بين الفحص والـ touch نسختين ممكن يعدّوا، ولو السكربت وقع الملف يفضل والسكربت ميشتغلش تاني أبدًا. أو تمسح ملف القفل في الآخر بـ [[rm]]: نسخة مستنية بـ [[-w]] تمسك القفل على الملف القديم ونسخة جديدة تعمل ملف جديد وتمسك قفل تاني، فيبقى فيه نسختين. أو تشغّل حاجة في الخلفية من غير [[9>&-]] فالقفل يفضل ماسك. أو كل نسخة تستخدم ملف قفل مختلف (مسار نسبي من فولدر مختلف).`
          },
          teach: R`## الفكرة

السكربت يفتح ملف قفل ويمسك عليه قفل أول ما يبدأ. لو مسكه: كمّل. لو حد تاني ماسكه: اخرج (أو استنى). وكل اللي تحت اتشغّل على أوبونتو 24.04 جوه Docker.

---

## ١. [[exec 9>/run/lock/backup.lock]]

| الحتة | معناها |
|---|---|
| [[exec]] من غير أمر | غيّر الـ redirects بتاعة الشيل الحالي نفسه، لحد ما السكربت يخلص |
| [[9]] | رقم file descriptor فاضي. 0 و 1 و 2 محجوزين لـ stdin و stdout و stderr |
| [[>]] | افتح للكتابة، واعمل الملف فاضي لو مش موجود |
| [[/run/lock]] | فولدر النظام لملفات القفل، وبيتمسح مع كل restart |

~~~text اتشغّل فعلًا (ubuntu:24.04)
$ ls -ld /run/lock /var/lock
drwxrwxrwt 3 root root 100 Dec 24 01:59 /run/lock
lrwxrwxrwx 1 root root   9 Dec 14 16:56 /var/lock -> /run/lock
~~~

[[drwxrwxrwt]]: أي يوزر يقدر يعمل ملف جواه، والـ [[t]] في الآخر (sticky bit، درس «setuid و setgid و sticky bit») معناها محدش يمسح ملف حد تاني. و [[/var/lock]] رابط ليه.

ليه رقم مش اسم الملف؟ لأن [[flock]] محتاج حاجة **مفتوحة** طول عمر السكربت. لو فتحت الملف وقفلته، القفل يروح معاه.

---

## ٢. [[if ! flock -n 9; then ... exit 1; fi]]

- [[flock 9]]: امسك قفل على الملف المفتوح على رقم 9.
- [[-n]] (nonblock): لو حد ماسكه، متستناش، رجّع 1.
- [[!]] بتعكس: الشرط بيدخل لما القفل **فشل**.

### نسختين في نفس الوقت

~~~bash job.sh
#!/usr/bin/env bash
# job.sh: only one copy at a time
exec 9>/run/lock/t4.lock
if ! flock -n 9; then
  echo "[$$] فيه نسخة تانية شغالة، خارج" >&2
  exit 1
fi
echo "[$$] مسكت القفل، شغال"
sleep 3
echo "[$$] خلصت"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، flock من util-linux 2.39.3)
$ ./job.sh & sleep 0.5; ./job.sh; echo "second exit=$?"; wait
[199797] مسكت القفل، شغال
[199801] فيه نسخة تانية شغالة، خارج
second exit=1
[199797] خلصت
$ ./job.sh; echo "exit=$?"
[199804] مسكت القفل، شغال
[199804] خلصت
exit=0
~~~

الأولى (رقمها 199797) مسكت، والتانية (199801) لقت القفل ماسوك ورفضت في نفس اللحظة. ولما شغّلتها تاني بعد ما الأولى خلصت، مسكته عادي و [[exit=0]].

### [[-w 30]] بدل [[-n]]: استنى

~~~bash
flock -w 5 9 || { echo "استنيت 5 ثواني ومفيش فايدة" >&2; exit 1; }
~~~

~~~text اتشغّل فعلًا (jobw.sh نفس القفل بـ flock -w 5 9)
$ ./job.sh & sleep 0.5; time ./jobw.sh; wait
[199808] مسكت القفل، شغال
[199808] خلصت
[199812] مسكته بعد ما استنيت

real	0m2.507s
user	0m0.005s
sys	0m0.006s
~~~

التانية استنت ٢.٥ ثانية (اللي فاضل من شغل الأولى) ومسكته. ولو الأولى خدت أكتر من ٥ ثواني، التانية كانت هتخرج بالرسالة.

| الخيار | لو مقفول | امتى |
|---|---|---|
| [[-n]] | يفشل على طول بكود 1 | cron: المرة الجاية هتعمل الشغل |
| [[-w 30]] | يستنى لحد ٣٠ ثانية وبعدين يفشل | نشر: عايزه يتعمل بس مش فوق التاني |
| من غير الاتنين | يستنى للأبد | نادرًا، لأنه ممكن يعلّق للأبد |

---

## ٣. القفل بيتفك لوحده… بس مش دايمًا امتى ما تتوقع

### [[kill -9]] على السكربت

~~~text اتشغّل فعلًا (ubuntu:24.04، نفس job.sh)
$ ./job.sh & sleep 0.5; kill -9 $!; echo "killed parent $!"; sleep 0.2; ps -o pid,ppid,args -u sara | grep "[s]leep 3"
[199815] مسكت القفل، شغال
killed parent 199815
environment: line 1: 199815 Killed                  ./job.sh
 199818       1 sleep 3
$ ./job.sh; echo "exit right after kill -9=$?"
[199824] فيه نسخة تانية شغالة، خارج
exit right after kill -9=1
$ ./job.sh; echo "exit after 3s=$?"
[199828] مسكت القفل، شغال
[199828] خلصت
exit after 3s=0
~~~

ده كان مفاجأة: السكربت اتقتل، بس [[sleep 3]] اللي كان شغّله لسه عايش (الـ PPID بتاعه بقى [[1]]، يعني اتبنّى)، وهو **وارث رقم 9**. فالقفل فضل ماسك، والنسخة الجديدة رفضت. وبعد ٣ ثواني [[sleep]] خلص والقفل اتفك لوحده من غير ما حد يمسح أي حاجة.

### بروسس في الخلفية

~~~bash
sleep 30 &          # من غير 9>&-
sleep 30 9>&- &     # مع 9>&-
~~~

~~~text اتشغّل فعلًا (jobbg.sh بيسيب sleep 30 في الخلفية، و jobbg-fixed.sh نفسه بـ 9>&-)
$ ./jobbg.sh; ./job.sh; echo "exit=$?"
[199832] خارج، والابن 199834 لسه شغال
[199835] فيه نسخة تانية شغالة، خارج
exit=1
$ ./jobbg-fixed.sh; ./job.sh; echo "exit=$?"
[199839] خارج، والابن 199841 شغال ومقفول عنده 9
[199842] مسكت القفل، شغال
[199842] خلصت
exit=0
~~~

من غير [[9>&-]]: السكربت خلص والقفل لسه ماسك بسبب الابن. ومع [[9>&-]] (اقفل رقم 9 عند الأمر ده بس): القفل اتفك مع السكربت.

---

## ٤. من برّه ولا من جوه؟

| الشكل | بيتكتب فين | الفرق |
|---|---|---|
| [[flock -n /run/lock/x.lock ./job.sh]] | سطر cron (درس «cron للسكربت») | بيحمي التشغيل من السطر ده بس |
| [[exec 9>...]] + [[flock -n 9]] | أول السكربت | بيحمي من أي حد يشغّله بأي طريقة |
| [[flock -n -E 75 ملف أمر]] | أي مكان | كود خروج مختلف لما يكون مقفول، عشان تفرّقه عن فشل الأمر نفسه |

اتجرّب: [[flock -n ملف echo hi]] وهو مقفول رجّع [[1]]، ومع [[-E 75]] رجّع [[75]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، flock من util-linux 2.39.3)
$ flock /run/lock/t4.lock sleep 2 & sleep 0.3; flock -n /run/lock/t4.lock echo hi; echo "exit=$?"; flock -n -E 75 /run/lock/t4.lock echo hi; echo "exit=$?"; wait
exit=1
exit=75
~~~

---

## الخلاصة

- [[exec 9>ملف]] مرة في الأول، و [[flock -n 9 || exit 1]].
- متمسحش ملف القفل، ومتفحصش وجوده: القفل في النواة مش في الملف.
- أي حاجة في الخلفية: [[9>&-]].`,
          ref: [
            { t: R`flock(1): -n و -w و -E`, url: "https://man7.org/linux/man-pages/man1/flock.1.html" },
            { t: R`flock(2): القفل مربوط بالملف المفتوح`, url: "https://man7.org/linux/man-pages/man2/flock.2.html" },
            { t: R`Bash manual: Redirections (exec 9> و 9>&-)`, url: "https://www.gnu.org/software/bash/manual/html_node/Redirections.html" },
          ],
          pre: [
            "bash/cron للسكربت",
            "bash/& و jobs و fg",
          ],
        },
        {
          cmd: "قفل بـ mkdir لما مفيش flock",
          title: R`نسختين من الـ build كتبوا فوق بعض على ويندوز، ومفيش flock: اقفل بـ mkdir`,
          pre: [{ to: "bash/exec 9> و flock", why: R`لو [[flock]] عندك، هو الأحسن` }, { to: "bash/مشروع ٢ — trap: نضّف مهما حصل", why: R`الـ [[trap]] بتفك القفل` }],
          learn: R`تعمل قفل بين عمليات بأمر موجود في كل حتة، وتعرف ليه [[[ -f ]]] مش قفل، وتتعامل مع قفل صاحبه مات.`,
          out: R`النسخة التانية بتقول «فيه build شغال (رقم)» وتخرج بـ 75، ومن غير ما تلمس شغل الأولى.`,
          desc: R`سكربت build بيكتب في نفس الفولدر. شغّلته في ترمنال، وأداة تانية شغّلته لوحدها بعد ثانية. الناتج: نص ملف من هنا ونص من هنا.

[[flock]] من [[util-linux]]، ومش موجود في Git Bash ولا على الماك. فناس كتير بتكتب: «لو ملف القفل موجود اخرج، لو لأ اعمله». جرّبناها ٢٠ مرة، ووقعت **٢٠ مرة**.`,
          example: R`mkdir build.lock 2>/dev/null || { echo "فيه build شغال" >&2; exit 75; }
trap 'rm -rf -- build.lock' EXIT
trap 'exit 130' INT TERM
echo "$$" > build.lock/pid`,
          try: R`في فولدر فاضي: [[mkdir x.lock; echo $?; mkdir x.lock; echo $?]]. مين فيهم اللي «كسب»؟ وبعدين [[rmdir x.lock]].`,
          flag: "script",
          mac: ["diff", R`الماك مفيهوش [[flock]] جاهز، فالطريقة دي مناسبة ليه، و [[mkdir]] و [[trap]] و [[kill -0]] نفسهم هناك. رسايل الخطأ (زي [[File exists]]) شكلها بيختلف شوية. ده من الـ docs، مش متجرّب على ماك.`],
          deep: {
            why: R`السكربت بيشتغل سليم سنة لوحده، ويوم ما cron أو أداة أو زميل يشغّله معاك، بيبوّظ ملفات من غير أي خطأ.`,
            how: R`القفل محتاج خطوة **واحدة** بتعمل حاجتين: تفحص وتاخد. نظام الملفات بيضمن إن [[mkdir]] على اسم واحد ينجح لواحد بس، والباقي ياخدوا «موجود». الضمان ده اسمه atomic (ذرّي): العملية بتحصل كلها مرة واحدة، ومحدش يقدر يدخل في نصها.

[[[ ! -f lock ]]] وبعدها [[touch]] خطوتين. بينهم وقت، حتى لو جزء من الألف من الثانية، والتاني بيفحص فيه: الاتنين يلاقوا الملف مش موجود، والاتنين يعملوه، والاتنين يدخلوا.`,
            when: R`سكربتات لازم تشتغل على ويندوز وماك ولينكس. على سيرفر لينكس استخدم [[flock]]: النواة بتفكه لوحدها حتى مع [[kill -9]]، وهنا لأ.`,
            mistakes: R`تحط الـ [[trap]] قبل الـ [[mkdir]] (اللي اترفض هيمسح قفل غيره). تستخدم [[mkdir -p]] (بينجح دايمًا). تمسح القفل القديم أوتوماتيك. وتخرج بـ [[0]] لما تلاقيه مقفول، فاللي مستني الـ build يفتكره خلص.`
          },
          teach: R`## الأول: ليه ملف عادي مش قفل؟

٨ عمليات بتبدأ في نفس اللحظة، وكل واحدة بتحاول تاخد القفل. ٢٠ جولة، ونعدّ الجولات اللي دخل فيها أكتر من واحدة:

~~~bash race.sh
#!/usr/bin/env bash
# bash race.sh file|mkdir: 20 rounds, 8 workers start together, how many rounds let in more than one?
how=$1; dir=$(mktemp -d); bad=0
take_file()  { [ ! -f "$1" ] && touch "$1"; }
take_mkdir() { mkdir "$1" 2>/dev/null; }

for round in $(seq 20); do
  for w in 1 2 3 4 5 6 7 8; do
    { until [ -f "$dir/go.$round" ]; do :; done
      "take_$how" "$dir/lock.$round" && echo "$w" >> "$dir/in.$round"; } &
  done
  sleep 0.3; touch "$dir/go.$round"; wait
  [ "$(wc -l < "$dir/in.$round")" -gt 1 ] && bad=$((bad + 1))
done
echo "$how: $bad/20 rounds let in more than one"
rm -rf -- "$dir"
~~~

- [[take_file]]: افحص، ثم اعمل. [[take_mkdir]]: اعمل، والفشل هو الفحص.
- [[until [ -f go ]; do :; done]]: الكل واقف على خط البداية لحد ما ملف الإشارة يظهر.
- [["take_$how"]]: بينادي الدالة اللي اسمها جاي من أول argument.

~~~text نفس الأرقام على Git Bash وعلى ubuntu:24.04
file: 20/20 rounds let in more than one
mkdir: 0/20 rounds let in more than one
~~~

في الحياة العملية النسختين مش بيبدأوا في نفس اللحظة بالظبط، فالقفل الغلط هيبان شغال. ده أسوأ: هيقع مرة في الشهر.

---

## السكربت كامل

~~~bash build.sh
#!/usr/bin/env bash
# build.sh: one run at a time, no flock needed
set -u
lock=build.lock

if ! mkdir "$lock" 2>/dev/null; then
  owner=$(cat "$lock/pid" 2>/dev/null || echo "?")
  if [ "$owner" != "?" ] && ! kill -0 "$owner" 2>/dev/null; then
    echo "القفل قديم: صاحبه ($owner) مات. راجع وامسحه: rm -r $lock" >&2
  else
    echo "فيه build شغال ($owner)" >&2
  fi
  exit 75
fi
trap 'rm -rf -- "$lock"' EXIT
trap 'exit 130' INT TERM
echo "$$" > "$lock/pid"

echo "بيبني…"; sleep "$__{1:-2}"; echo "خلص"
~~~

### [[if ! mkdir "$lock" 2>/dev/null]]

نجح؟ القفل بتاعك. فشل؟ حد سبقك. و [[2>/dev/null]] عشان نكتب إحنا رسالة أوضح من [[File exists]].

### [[kill -0 "$owner"]]

الإشارة 0 مبتقتلش. بتسأل بس: العملية دي عايشة؟

### [[exit 75]]

رقم غير 1، عشان اللي بينادي يفرّق بين «مقفول، جرّب بعدين» و «الـ build وقع».

### [[trap '…' EXIT]] ثم [[trap 'exit 130' INT TERM]]

الأولى بتمسح القفل مع أي خروج. والتانية بتحوّل [[Ctrl+C]] و [[kill]] لخروج عادي، فالأولى تشتغل.

ومتستغربش لو [[kill]] مردّش على طول: bash بيستنى الأمر اللي شغال يخلص، وبعدها ينفّذ الـ trap. في التجربة التانية تحت، [[kill]] اتبعت بعد ثانية من [[sleep 3]]، والسكربت خرج بعدها بثانيتين.

---

## ٣ تجارب

~~~bash
# ١. نسختين مع بعض
bash build.sh & first=$!; sleep 1; bash build.sh; echo "exit=$?"; wait $first
# ٢. kill عادي في النص
bash build.sh 3 & first=$!; sleep 1; kill $first; wait $first; echo "exit=$?"; ls -d build.lock
# ٣. kill -9 في النص، وبعدها محاولة جديدة
bash build.sh 3 & first=$!; sleep 1; kill -9 $first; wait $first; echo "exit=$?"; ls -d build.lock; bash build.sh; echo "exit=$?"
~~~

[[&]] في آخر الأمر بتشغّله في الخلفية، و [[$!]] رقم آخر عملية في الخلفية، و [[wait]] بيستناها ويرجّع كود خروجها.

~~~text ١. نسختين مع بعض
بيبني…
فيه build شغال (65934)
exit=75
خلص
~~~

~~~text ٢. kill عادي في النص
بيبني…
exit=130
ls: cannot access 'build.lock': No such file or directory
~~~

~~~text ٣. kill -9 في النص
بيبني…
exit=137
build.lock
القفل قديم: صاحبه (65968) مات. راجع وامسحه: rm -r build.lock
exit=75
~~~

[[kill -9]] وقطع الكهربا مبيدوش الـ trap فرصة، فالقفل بيفضل. عشان كده بنكتب الـ pid جواه.

**ليه السكربت مبيمسحوش لوحده؟** لو اتنين لقوا القفل قديم في نفس اللحظة: الأول مسحه وأخد قفل جديد، والتاني مسح **الجديد**. رجعنا لنفس المشكلة. والعملية اللي ماتت سابت شغل في النص يستاهل نظرة. وكمان [[kill -9]] بيقتل السكربت بس: الأمر اللي كان مشغّله (هنا [[sleep]]، وعندك [[npm]]) بيفضل شغال، وممكن يكون لسه بيكتب. جرّبناها: بعد [[kill -9]] كان [[sleep]] لسه في قايمة العمليات.

وفي الاتجاه التاني: النظام بيعيد استعمال أرقام العمليات، فممكن الرقم القديم يطلع لبرنامج مالوش علاقة، والرسالة تقول «شغال» وهو ميت. لو القفل قاعد أطول من أي build عندك، راجعه بإيدك.

---

## الفخ: مكان الـ trap

~~~bash bad-trap.sh
trap 'rm -rf -- build.lock' EXIT
mkdir build.lock 2>/dev/null || { echo "$1: مقفول"; exit 75; }
echo "$1: دخلت"; sleep 2; echo "$1: خلصت"
~~~

A شغالة، B جت بعد نص ثانية، و C بعدهم:

~~~text
A: دخلت
B: مقفول
C: دخلت
A: خلصت
C: خلصت
~~~

B اترفضت صح، بس وهي خارجة الـ trap بتاعتها مسحت قفل **A**. فـ C دخلت و A لسه شغالة. الترتيب الصح: خد القفل، **وبعدين** سجّل إنك هتفكه.

---

## فخ تاني من نفس العيلة: السكربت كمّل بعد ما وقع

~~~bash c.sh
copy() { echo "cp وقع" >&2; return 1; }
build() { echo "build بكود قديم"; }
copy && echo "اتنسخ"; build; echo "exit=$?"
~~~

~~~text
cp وقع
build بكود قديم
exit=0
~~~

[[&&]] منعت [[echo]] بس. الـ [[;]] بعدها بتبدأ أمر جديد مالوش دعوة. قفلت على الـ build كويس، وبنيت الكود القديم، وكود الخروج بيقول تمام. التمرين الأول بيصلّحها.`,
          lines: [
            R`خطوة واحدة: تفحص وتاخد. اللي بيفشل بيخرج بكود مميز.`,
            R`بعد ما أخدنا القفل، امسحه مع أي خروج.`,
            R`[[Ctrl+C]] و [[kill]] يبقوا خروج عادي، فالسطر اللي فوق يتنفذ.`,
            R`مين صاحب القفل؟ عشان الرسالة تقول رقم، والقفل القديم يتعرف.`,
          ],
          sol: R`الأولى [[0]] والتانية [[1]] ومعاها [[File exists]]. الأولى كسبت.

كود الخروج ده هو القفل كله. جرّب [[mkdir -p x.lock]] مرتين: [[0]] و [[0]]، فمينفعش قفل.

اتشغّل على Git Bash (ويندوز) و bash 5.2 في [[ubuntu:24.04]].`,
          practice: [
            { lvl: 'سريع', t: R`**صلّح السلسلة:** [[c.sh]] بيبني حتى لو النسخ وقع. خلّيه يقف. وبعدين: كان بينسخ بـ [[cp a/index.js b/index.js dir/]]. ليه الأمر ده بيقع أصلًا؟`, done: R`كود الخروج 1، ومفيش سطر build.`, sol: R`~~~bash
set -e
copy() { echo "cp وقع" >&2; return 1; }
build() { echo "build بكود قديم"; }
copy
echo "اتنسخ"
build
~~~

~~~text
cp وقع
exit=1
~~~

[[set -e]] بيوقف عند أول فشل، وكل أمر في سطر. لو سطر واحد في الترمنال: [[copy && echo "اتنسخ" && build]].

والنسخ وقع لأن الملفين **بنفس الاسم** رايحين لنفس الفولدر:

~~~text
cp: will not overwrite just-created 'dir/index.js' with 'b/index.js'
cp=1
~~~

الأول اتنسخ والتاني لأ. دي حماية من GNU cp (لينكس و Git Bash). في Alpine (BusyBox) نفس الأمر رجّع 0 والملف التاني داس على الأول **في صمت**، فمتعتمدش على الرسالة. لو عايز المسارات تفضل: [[tar czf files.tgz a/index.js b/index.js]].` },
            { lvl: 'سريع', t: R`**اقرا الخطأ:** السكربت كان شغال في [[/tmp/out]]، واتنقل لفولدر اسمه [[out dir]]:

~~~bash
R="out dir"
echo hi > $R/x.txt; echo "code $?"
echo hi > "$R/x.txt"; echo "code $?"
~~~

قبل ما تشغّله: أنهي سطر هيقع، وبيقول إيه؟`, done: R`توقعك مكتوب قبل التشغيل، وفاهم ليه الرسالة فيها اسم المتغير مش قيمته.`, sol: R`~~~text
r.sh: line 2: $R/x.txt: ambiguous redirect
code 1
code 0
~~~

من غير علامات تنصيص المسار بقى كلمتين: [[out]] و [[dir/x.txt]]. و [[>]] عايزة ملف **واحد**، فـ bash رفض ومخمّنش. وبيطبع النص زي ما انت كاتبه، عشان كده شايف [[$R]].

القاعدة: كل متغير فيه مسار بين [["…"]]، وده يشمل اسم القفل.` },
            { lvl: 'تطبيق', t: R`**استنى بدل ما ترفض:** اكتب [[with-lock.sh LOCK SECONDS command…]] بيستنى القفل لحد مهلة، يشغّل أي أمر، ويرجّع كود خروج الأمر نفسه.`, done: R`٣ حالات: المهلة خلصت (75)، استنى ودخل (0)، والأمر وقع بـ 3 فرجع 3.`, sol: R`~~~bash with-lock.sh
#!/usr/bin/env bash
# bash with-lock.sh LOCK SECONDS command [args...]: wait for the lock, run, release
set -u
lock=$1; limit=$2; shift 2

until mkdir "$lock" 2>/dev/null; do
  if [ "$SECONDS" -ge "$limit" ]; then
    echo "استنيت $__{limit}s والقفل لسه مع $(cat "$lock/pid" 2>/dev/null || echo "?")" >&2
    exit 75
  fi
  sleep 1
done
trap 'rm -rf -- "$lock"' EXIT
trap 'exit 130' INT TERM
echo "$$" > "$lock/pid"
"$@"
~~~

~~~text
$ bash with-lock.sh c.lock 10 sleep 3 &
$ bash with-lock.sh c.lock 1 echo "دخلت"
استنيت 1s والقفل لسه مع 66248
exit=75
$ bash with-lock.sh c.lock 10 echo "دخلت بعد ما استنيت"
دخلت بعد ما استنيت
exit=0
$ bash with-lock.sh c.lock 5 bash -c 'exit 3'
exit=3
~~~

- [[$SECONDS]] عدّاد جاهز في bash من بداية السكربت.
- [["$@"]] بيشغّل الأمر بكل كلمة زي ما اتبعتت، حتى لو فيها مسافات.
- الـ [[trap]] مبتغيّرش كود الخروج، عشان جواها [[rm]] بس ومفيش [[exit]].
- من غير مهلة، قفل قديم واحد يوقف كل حاجة للأبد.` },
            { lvl: 'تحدي', t: R`**راجع الكود ده:** فيه ٤ غلطات. لكل واحدة قول إيه اللي يحصل بسببها.

~~~bash
trap 'rm -rf $lock' EXIT
lock=build.lock
mkdir -p $lock || exit 0
npm run build
~~~`, done: R`٤ غلطات بعواقبها، ونسخة سليمة.`, sol: R`1. **[[trap]] قبل القفل:** اللي يترفض هيمسح قفل غيره.
2. **[[mkdir -p]]:** بينجح لو الفولدر موجود، فمفيش قفل أصلًا، والغلطة الأولى مستخبية وراه.
3. **[[exit 0]]:** اللي بينادي هيكمّل نشر على أساس إن الـ build خلص.
4. **[[$lock]] من غير تنصيص:** مسار فيه مسافة هيبقى كلمتين، و [[rm -rf]] هيمسح الاتنين. دي أخطرهم.

~~~bash
lock=build.lock
mkdir "$lock" 2>/dev/null || { echo "مقفول" >&2; exit 75; }
trap 'rm -rf -- "$lock"' EXIT
trap 'exit 130' INT TERM
npm run build
~~~` },
          ],
          ref: [
            { t: R`POSIX: mkdir() (EEXIST)`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/functions/mkdir.html" },
            { t: R`POSIX: mkdir (و -p)`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/mkdir.html" },
            { t: R`bash(1): REDIRECTION`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
          ],
          ci: [
            { os: ["ubuntu", "macos", "windows"], sh: "bash", run: R`cd "$(mktemp -d)"
cat > build.sh <<'S'
#!/usr/bin/env bash
# build.sh: one run at a time, no flock needed
set -u
lock=build.lock

if ! mkdir "$lock" 2>/dev/null; then
  owner=$(cat "$lock/pid" 2>/dev/null || echo "?")
  if [ "$owner" != "?" ] && ! kill -0 "$owner" 2>/dev/null; then
    echo "القفل قديم: صاحبه ($owner) مات. راجع وامسحه: rm -r $lock" >&2
  else
    echo "فيه build شغال ($owner)" >&2
  fi
  exit 75
fi
trap 'rm -rf -- "$lock"' EXIT
trap 'exit 130' INT TERM
echo "$$" > "$lock/pid"

echo "بيبني…"; sleep "$__{1:-2}"; echo "خلص"
S
bash build.sh 3 & first=$!
sleep 1; bash build.sh; echo "second exit=$?"
wait "$first"; [ -d build.lock ] || echo "lock gone"
bash build.sh 5 & first=$!
sleep 1; kill -9 "$first"; wait "$first" 2>/dev/null
bash build.sh 2>&1 | grep -c "القفل قديم"`, expect: ["second exit=75", "lock gone", "\n1"] },
          ],
        },
        {
          cmd: "diff <( ) و comm و cmp",
          title: "قارن ناتج أمرين، ولستتين، وملفين بايت ببايت",
          learn: R`تقارن ناتج أمرين من غير ملفات مؤقتة، وتطلّع «اللي في الاتنين» و«اللي في واحد بس» من لستتين، وتعرف ملفين زي بعض ولا لأ في شرط.`,
          out: R`تعرف الفرق بين سيرفرين، أو بين إعداد قديم وجديد، أو بين فولدرين، بأمر واحد.`,
          use: {
            prog: R`في السكربت السؤال غالبًا «فيه فرق؟» مش «وريني الفرق». [[cmp -s]] و [[diff -q]] بيردوا بالـ exit code بس، فيتحطوا في [[if]] على طول.`,
            net: R`«ليه السيرفر ده شغال والتاني لأ؟» أول خطوة: قارن الباكدجات أو الإعدادات أو الفولدرات بينهم، والفرق بيبان في سطرين.`,
            cs: R`[[comm]] بيمشي على لستتين مترتبين في نفس الوقت مرة واحدة، زي خطوة الـ merge في merge sort. عشان كده لازم الاتنين يبقوا مترتبين.`,
          },
          desc: R`درس «diff» شرح مقارنة ملفين بـ [[diff -u]]. هنا التلات حاجات اللي بعدها: [[diff <(أمر) <(أمر)]] تقارن **ناتج أمرين** من غير ما تكتبهم في ملفات، و [[comm]] يقسم لستتين مترتبين لتلات أعمدة (في الأول بس، في التاني بس، في الاتنين)، و [[cmp -s]] يقولك ملفين متطابقين بايت ببايت ولا لأ من غير ما يطبع حاجة.

[[<( )]] اسمها process substitution: bash بيشغّل الأمر اللي جوه، وبيدّي مكانه اسم «ملف» زي [[/dev/fd/63]] بيتقري منه ناتج الأمر. فأي أمر بياخد اسم ملف (زي [[diff]] و [[comm]]) يقدر يقرا ناتج أمر.

وأهم فخ: [[comm]] لازم اللستتين **مترتبين**، ولو مش مترتبين بيطلع ناتج غلط **وبيكمل**، مع رسالة على stderr ممكن متاخدش بالك منها.`,
          example: R`diff <(sort server-a.txt) <(sort server-b.txt)
diff -u --label server-a --label server-b <(sort server-a.txt) <(sort server-b.txt)
comm -12 <(sort server-a.txt) <(sort server-b.txt)
comm -23 <(sort server-a.txt) <(sort server-b.txt)
comm -13 <(sort server-a.txt) <(sort server-b.txt)
cmp -s app.conf.new /etc/app/app.conf && echo "مفيش تغيير"
diff -rq releases/old releases/new`,
          lines: [
            R`بيقارن ناتج [[sort]] على الملفين من غير ما نكتب نسخ مترتبة على الديسك. كل [[<( )]] بتتحول لاسم زي [[/dev/fd/63]]، و [[diff]] بيقراه كأنه ملف. والترتيب مهم: من غيره [[diff]] هيعتبر نفس الكلمات في مكان مختلف «تغيير».`,
            R`نفس المقارنة بشكل [[-u]] اللي في git. و [[--label]] مرتين بيحط اسم مفهوم مكان [[/dev/fd/63]] و [[/dev/fd/62]] في سطري [[---]] و [[+++]]، فاللي بيقرا يعرف أنهي سيرفر هو [[-]] وأنهي [[+]].`,
            R`[[comm]] من غير خيارات بيطلّع ٣ أعمدة: ١ في الأول بس، ٢ في التاني بس، ٣ في الاتنين. و [[-12]] معناها «اخفي العمود ١ و ٢»، فيفضل التالت: اللي **في الاتنين**.`,
            R`[[-23]] بيخفي التاني والتالت، فيفضل اللي في [[server-a]] **بس**: الحاجات اللي عند الأول وناقصة عند التاني.`,
            R`[[-13]] بيخفي الأول والتالت، فيفضل اللي في [[server-b]] بس: الحاجة الزيادة اللي عند التاني. افتكر إن الرقم في الخيار هو العمود اللي **بيستخبى** مش اللي بيظهر.`,
            R`[[cmp -s]] بيقارن الملفين بايت ببايت و [[-s]] (silent) معناها متطبعش أي حاجة، رجّع exit code بس: 0 متطابقين، 1 مختلفين، 2 مشكلة (ملف مش موجود). و [[&&]] بتطبع الرسالة لو 0 بس، فده شرط جاهز في سكربت قبل ما تنسخ إعداد جديد وتعمل restart على الفاضي.`,
            R`[[-r]] بيمشي جوه الفولدرين وكل الفولدرات اللي جواهم، و [[-q]] (brief) بيقول **أنهي** ملفات مختلفة وأنهي موجود في ناحية بس، من غير ما يطبع الفرق جوه كل ملف. مفيد تعرف نسختين من التطبيق فرقهم إيه قبل ما تفتح ملف ملف.`,
          ],
          try: R`اعمل ملفين: [[printf '%s\n' curl git nginx htop jq > server-a.txt]] و [[printf '%s\n' git nginx jq vim > server-b.txt]]. طلّع بـ [[comm]] اللي متسطب في الاتنين، واللي ناقص في b. وبعدين جرّب [[comm -12 server-a.txt server-b.txt]] من غير [[sort]] وشوف الناتج والرسالة.`,
          practice: [
            { lvl: 'سريع', t: R`اعمل [[c1]] و [[c2]] متطابقين و [[c3]] مختلف، وشغّل [[cmp -s c1 c2; echo $?]] و [[cmp -s c1 c3; echo $?]] و [[cmp -s c1 nope; echo $?]].`, done: R`التلاتة طبعوا 0 و 1 و 2 بالترتيب: متطابقين، ومختلفين، وخطأ (ملف مش موجود). ومفيش أي حاجة تانية اتطبعت.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، cmp من GNU diffutils، يوزر sara)
$ cmp -s c1 c2; echo $?
0
$ cmp -s c1 c3; echo $?
1
$ cmp -s c1 nope; echo $?
2
$ cmp c1 c3; echo $?
c1 c3 differ: byte 3, line 2
1
~~~

**ليه كده:**
- [[cmp -s]] = silent: مبيطبعش حاجة، والكود هو الإجابة: 0 متطابقين، 1 مختلفين، 2 مشكلة (ملف مش موجود).
- من غير [[-s]]، [[cmp]] بيقول فين أول اختلاف ([[byte 3, line 2]]).
- [[cmp]] بيقارن bytes وبيقف عند أول فرق، فأسرع من [[diff]] لسؤال «اتغيّر ولا لأ» على ملفات كبيرة.

**الغلطة الشائعة:** تكتب [[if ! cmp -s a b; then تحديث; fi]]. لو [[b]] مش موجود أصلًا (2)، ده بيتحسب «مختلف» وده غالبًا اللي انت عايزه. بس لو [[a]] هو اللي مش موجود (مثلًا التوليد فشل)، هتكتب فوق الملف الشغال بحاجة فاضية أو مش موجودة. افحص إن [[a]] اتعمل الأول.` },
            { lvl: 'تطبيق', t: R`كيوزر ليه sudo شوف sudo بيغيّر إيه في البيئة: [[diff <(env | sort) <(sudo env | sort)]].`, done: R`على ubuntu:24.04: [[HOME]] اتغيّر من [[/home/sara]] لـ [[/root]]، و [[USER]] و [[LOGNAME]] بقوا [[root]]، و [[PATH]] اتبدّل بالـ secure_path (فيه [[/snap/bin]])، وظهر [[> SUDO_USER=sara]] (اسم اليوزر بتاعك). وده بيفسّر ليه أمر بيشتغل عندك وميشتغلش بـ sudo.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، sudo 1.9.15p5، يوزر sara)
$ sudo -n true; echo "هنا: exit=$?"; cat <(sudo -n true 2>&1; echo "جوه <( ): exit=$?")
هنا: exit=0
sudo: a password is required
جوه <( ): exit=1
$ diff <(env | sort) <(sudo -S -p "" env <<< "$LAB_PASS" | sort)
1c1
< HOME=/home/sara
---
> HOME=/root
4,9c4,13
< OLDPWD=/home/sara/lab/exd
< PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
< PWD=/home/sara/lab/d0
< SHLVL=1
< USER=sara
< _=/usr/bin/env
---
> LOGNAME=root
> MAIL=/var/mail/root
> PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/snap/bin
> SHELL=/bin/bash
> SUDO_COMMAND=/usr/bin/env
> SUDO_GID=1003
> SUDO_UID=1003
> SUDO_USER=sara
> TERM=unknown
> USER=root
~~~

**ليه كده:**
- أول سطر بيبيّن حاجة غريبة: [[sudo -n true]] نجح في الشيل، وفشل جوه [[<( )]]. أوبونتو بيحفظ كاش sudo لكل ترمنال؛ ومن غير ترمنال (زي المعمل ده) بيحفظه للعملية الأب. والـ [[<( )]] عملية فرعية ليها أب تاني، فالكاش مش ليها. في ترمنال حقيقي [[sudo env]] جوه [[<( )]] هيشتغل عادي. عشان كده التانية بـ [[-S]].
- [[HOME]] بقى [[/root]]، و [[USER]] و [[LOGNAME]] بقوا [[root]]، و [[MAIL]] و [[SHELL]] بتوع root.
- [[PATH]] اتبدّل بالـ [[secure_path]] اللي في [[/etc/sudoers]] (هنا زاد [[/snap/bin]]). فبرنامج في PATH بتاعك ممكن ميبقاش موجود تحت sudo.
- [[SUDO_USER=sara]] و [[SUDO_UID]] و [[SUDO_COMMAND]]: من دول السكربت بيعرف مين طلبه (تمرين [[mk.sh]]).
- [[OLDPWD]] و [[SHLVL]] و [[_]] اختفوا: [[env_reset]] بيبدأ من بيئة نضيفة.

**الغلطة الشائعة:** تعمل [[export API_KEY=...]] وبعدين [[sudo ./script.sh]] وتستغرب إن المتغير فاضي. [[env_reset]] شاله. يا إما [[sudo --preserve-env=API_KEY]] (زي مثال الدرس مع [[APP_ENV]])، يا إما السكربت يقراه من ملف.` },
            { lvl: 'تحدي', t: R`سكربت بيولّد كونفيج في ملف مؤقت، ولو [[cmp -s]] قال إنه زي الشغال يطبع «مفيش تغيير» ويخرج 0 من غير ما يلمسه، ولو مختلف ياخد [[.bak]] ويكتبه بـ [[cat tmp > live]] (عشان الـ inode، من وحدة «سكربتات السيرفر»).`, done: R`التشغيلة التانية بنفس القيم بتطبع «مفيش تغيير» و [[stat -c %Y]] على الملف (وقت التعديل) هو هو. ولما تغيّر قيمة، الملف بيتحدّث و [[stat -c %i]] (الـ inode) فاضل نفس الرقم، و [[.bak]] فيه القديم.`, sol: R`~~~bash genconf.sh
#!/usr/bin/env bash
# genconf.sh PORT WORKERS: build app.conf in a temp file, write it only when it changed
set -euo pipefail
live=app.conf
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
cat > "$tmp" <<EOF
port=$__{1:?usage: genconf.sh PORT WORKERS}
workers=$__{2:?usage: genconf.sh PORT WORKERS}
log=/var/log/app.log
EOF
if [ -f "$live" ] && cmp -s "$tmp" "$live"; then
    echo "مفيش تغيير"
    exit 0
fi
[ ! -f "$live" ] || cp -p "$live" "$live.bak"
cat "$tmp" > "$live"
echo "اتحدّث $live"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر sara)
$ ./genconf.sh 8080 4
اتحدّث app.conf
$ stat -c "%i %Y %n" app.conf
196718 1798077816 app.conf
$ ./genconf.sh 8080 4; stat -c "%i %Y %n" app.conf
مفيش تغيير
196718 1798077816 app.conf
$ ./genconf.sh 8080 8; stat -c "%i %Y %n" app.conf
اتحدّث app.conf
196718 1798077818 app.conf
$ cat app.conf.bak; echo ---; cat app.conf
port=8080
workers=4
log=/var/log/app.log
---
port=8080
workers=8
log=/var/log/app.log
~~~

**ليه كده:**
- الكونفيج بيتبني في [[mktemp]] الأول، و [[cmp -s]] بيقارنه بالشغال. نفس القيم: «مفيش تغيير» و [[%Y]] (وقت التعديل بالثواني) فضل [[...816]]: الملف متلمسش خالص.
- قيمة جديدة ([[workers=8]]): [[cp -p]] خد [[.bak]] بنفس الوقت والصلاحيات، و [[cat "$tmp" > "$live"]] كتب **جوه** نفس الملف. [[%i]] (الـ inode) فضل [[196718]]، والوقت اتغيّر.
- [[trap 'rm -f "$tmp"' EXIT]] بيمسح المؤقت في الحالتين.

**الغلطة الشائعة:** تعمل [[mv "$tmp" app.conf]]. ده بيدّي inode جديد، وصلاحيات المؤقت (600 من [[mktemp]]):

~~~text اتشغّل فعلًا (نفس الفولدر)
$ stat -c "%i %a %n" app.conf; tmp=$(mktemp); cat app.conf > "$tmp"; mv "$tmp" app.conf; stat -c "%i %a %n" app.conf
196718 644 app.conf
196716 600 app.conf
~~~

 لو الخدمة بتقرا الملف بيوزر تاني، هتلاقي [[Permission denied]] بعد أول تحديث.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`], sh: R`bash`, run: R`comm -12 <(printf "a\nb\nc\n") <(printf "b\nc\nd\n") | tr "\n" " "; echo
cmp -s <(echo x) <(echo x) && echo same`, expect: [R`b c`, R`same`] },
          ],
          sol: R`اتشغّل على أوبونتو 24.04 جوه Docker. [[comm -12 <(sort server-a.txt) <(sort server-b.txt)]] طبع [[git]] و [[jq]] و [[nginx]] (في الاتنين)، و [[comm -23 ...]] طبع [[curl]] و [[htop]] (عند a بس).

ومن غير [[sort]] طبع [[git]] و [[nginx]] و [[jq]] وتحتهم:

~~~text
comm: file 1 is not in sorted order
comm: file 2 is not in sorted order
comm: input is not in sorted order
~~~

و exit code كان 1. يعني الناتج اتطبع عادي والرسالة راحت stderr، فلو كنت بتحوّل الناتج لملف كنت هتاخد لستة شكلها صح ومحدش نبّهك. عشان كده دايمًا [[<(sort ...)]].`,
          solCode: R`comm -12 <(sort server-a.txt) <(sort server-b.txt)
comm -23 <(sort server-a.txt) <(sort server-b.txt)
comm -12 server-a.txt server-b.txt; echo "exit=$?"`,
          mac: ["both", R`[[diff]] و [[comm]] و [[cmp]] موجودين على الماك، و [[<( )]] شغالة في bash و zsh. و [[--label]] ليها اختصار [[-L]] في الاتنين، و [[-rq]] و [[-s]] بنفس المعنى. ده من الـ man pages، مش متجرّب على ماك. ولو اللستتين جايين من جهازين، حط [[LC_ALL=C]] قبل [[sort]] و [[comm]] عشان الترتيب يبقى واحد.`],
          flag: "script",
          deep: {
            why: R`أغلب أسئلة المقارنة في الشغل مش «ملف قصاد ملف»: «إيه الباكدجات اللي على سيرفر الإنتاج ومش على الـ staging؟»، «إيه اليوزرز اللي اتضافوا من امبارح؟»، «الإعداد اللي ولّدته زي اللي على السيرفر ولا لأ؟». الإجابة في ناتج أمرين، و [[<( )]] بتوفّر الملفات المؤقتة اللي كنت هتنسى تمسحها.`,
            how: R`[[<(أمر)]]: bash بيعمل pipe، ويشغّل الأمر في الخلفية وناتجه داخل الـ pipe، وبيكتب مكان [[<( )]] اسم الـ pipe ده ([[echo <(true)]] طبع [[/dev/fd/63]]). فـ [[diff]] شايف اسم ملف عادي وبيفتحه ويقراه. عشان كده الشغل ده مش موجود في [[sh]]: ده bash و zsh.

[[comm]] بيقرا سطر من كل لستة، ويقارنهم: لو متساويين يطبعه في العمود التالت ويتقدّم في الاتنين، ولو الأول أصغر يطبعه في العمود الأول ويتقدم فيه بس، وهكذا. فهو بيعدّي على كل لستة مرة واحدة، بس ده بيشتغل صح **بس** لو الاتنين مترتبين بنفس الترتيب. والأعمدة بتتفصل بـ TAB: العمود التاني قبله TAB واحد، والتالت قبله اتنين.

[[cmp]] بيقف عند أول بايت مختلف ويقول مكانه ([[x z differ: char 2, line 1]]). ومع [[-s]] مبيطبعش حاجة خالص، فهو أسرع وأنضف من [[diff]] لما السؤال «زي بعض؟» بس، وبيشتغل على أي ملف حتى الصور والـ binaries.`,
            when: R`قبل ما تنسخ إعداد جديد: [[cmp -s]] عشان متعملش restart لو مفيش تغيير. مقارنة باكدجات أو يوزرز أو crontabs بين سيرفرين أو بين امبارح والنهارده. مقارنة نسختين من فولدر بـ [[diff -rq]] قبل النشر.`,
            mistakes: R`[[comm]] على لستة مش مترتبة: الناتج غلط والسكربت بيكمل. أو [[sort]] واحدة بـ locale وواحدة بـ locale تاني (حط [[LC_ALL=C]] قدام الاتنين لو اللستتين جايين من أجهزة مختلفة). أو تقرا [[-23]] على إنها «اظهر ٢ و ٣» وهي العكس. أو تكتب [[<( )]] في سكربت أوله [[#!/bin/sh]] فيقع بـ syntax error.`
          },
          teach: R`## الفكرة

[[diff]] بيقارن ملفين (درس «diff»). هنا هنقارن **ناتج أوامر**، ولستتين، وملفين بايت ببايت. كل اللي تحت اتشغّل على أوبونتو 24.04 جوه Docker على الملفين دول:

~~~text server-a.txt
curl
git
nginx
htop
jq
~~~

~~~text server-b.txt
git
nginx
jq
vim
~~~

---

## ١. [[diff <(sort server-a.txt) <(sort server-b.txt)]]

### [[<( )]] بتعمل إيه

~~~bash
echo <(true)
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ echo <(true)
/dev/fd/63
$ echo <(true) <(true)
/dev/fd/63 /dev/fd/62
~~~

يعني bash شغّل [[true]]، وحط مكانها **اسم** بيتقري منه ناتجها. [[diff]] مش عارف إن ده ناتج أمر؛ هو شايف ملف وبيفتحه. وكل [[<( )]] بتاخد رقم ([[63]] و [[62]]).

### الناتج

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU diffutils 3.10)
$ diff <(sort server-a.txt) <(sort server-b.txt); echo "exit=$?"
1d0
< curl
3d1
< htop
5a4
> vim
exit=1
~~~

| الحتة | معناها |
|---|---|
| [[1d0]] | سطر ١ في الأول اتمسح (d = delete)، ومكانه في التاني بعد سطر ٠ |
| [[< curl]] | علامة [[<]] يعني السطر ده في الملف الأول بس |
| [[5a4]] | بعد سطر ٥ في الأول اتضاف (a = add) سطر ٤ من التاني |
| [[> vim]] | علامة [[>]] يعني السطر ده في التاني بس |
| [[exit=1]] | فيه فرق، مش معناها إن فيه error |

### ليه [[sort]]؟

جرّبت على ملفين فيهم نفس السطرين بترتيب مختلف:

~~~text اتشغّل فعلًا (p.txt فيه one و two، و q.txt نفسهم بالعكس)
$ diff p.txt q.txt > /dev/null; echo "diff unsorted exit=$?"
diff unsorted exit=1
$ diff <(sort p.txt) <(sort q.txt) > /dev/null; echo "sorted exit=$?"
sorted exit=0
~~~

من غير ترتيب، [[diff]] شايفهم مختلفين. مع الترتيب، متطابقين.

---

## ٢. [[diff -u --label server-a --label server-b ...]]

من غير [[--label]] أول سطرين بيطلعوا كده:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU diffutils 3.10)
$ diff -u <(sort server-a.txt) <(sort server-b.txt) | head -2
--- /dev/fd/63	2026-12-24 02:27:01.455519270 +0000
+++ /dev/fd/62	2026-12-24 02:27:01.455519270 +0000
~~~

ومع [[--label]] (أول واحد للملف الأول، والتاني للتاني):

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU diffutils 3.10)
$ diff -u --label server-a --label server-b <(sort server-a.txt) <(sort server-b.txt)
--- server-a
+++ server-b
@@ -1,5 +1,4 @@
-curl
 git
-htop
 jq
 nginx
+vim
~~~

[[-]] عند a بس، [[+]] عند b بس، والسطر اللي أوله مسافة في الاتنين.

---

## ٣. [[comm]]: تلات أعمدة

من غير خيارات (حوّلت كل TAB لـ [[<TAB>]] عشان يبان):

~~~text اتشغّل فعلًا (ubuntu:24.04، comm من GNU coreutils 9.4)
$ comm <(sort server-a.txt) <(sort server-b.txt) | sed 's/\t/<TAB>/g'
curl
<TAB><TAB>git
htop
<TAB><TAB>jq
<TAB><TAB>nginx
<TAB>vim
~~~

| العمود | قبله | فيه |
|---|---|---|
| ١ | مفيش TAB | في الأول بس: [[curl]] و [[htop]] |
| ٢ | TAB واحد | في التاني بس: [[vim]] |
| ٣ | اتنين TAB | في الاتنين: [[git]] و [[jq]] و [[nginx]] |

والأرقام في الخيار هي الأعمدة اللي **بتستخبى**:

| الأمر | اللي بيفضل | الناتج الحقيقي |
|---|---|---|
| [[comm -12]] | العمود ٣، في الاتنين | [[git]] و [[jq]] و [[nginx]] |
| [[comm -23]] | العمود ١، في الأول بس | [[curl]] و [[htop]] |
| [[comm -13]] | العمود ٢، في التاني بس | [[vim]] |
| [[comm -3]] | العمودين ١ و ٢، الفرق كله | سطور الأول من غير TAB، والتاني بـ TAB |

### الفخ: من غير [[sort]]

~~~text اتشغّل فعلًا (ubuntu:24.04، comm من GNU coreutils 9.4)
$ comm -12 server-a.txt server-b.txt; echo "exit=$?"
git
nginx
comm: file 1 is not in sorted order
comm: file 2 is not in sorted order
jq
comm: input is not in sorted order
exit=1
~~~

طبع ناتج **شكله معقول** وكمّل. الرسالة على stderr، فلو بتعمل [[> common.txt]] الملف هيتكتب ومش هتشوف التحذير غير لو بصيت على الشاشة. ومش هتلاقي دايمًا الناتج صح بالصدفة زي هنا.

---

## ٤. [[cmp -s]]: زي بعض ولا لأ؟

~~~text اتشغّل فعلًا (ubuntu:24.04، cmp من GNU diffutils 3.10)
$ cmp x y; echo "exit=$?"
exit=0
$ cmp x z; echo "exit=$?"
x z differ: byte 2, line 1
exit=1
$ cmp -s x z; echo "exit=$?"
exit=1
$ cmp x nofile; echo "exit=$?"
cmp: nofile: No such file or directory
exit=2
~~~

[[x]] و [[y]] فيهم [[hello]]، و [[z]] فيه [[hallo]]، فأول فرق في البايت التاني ([[cmp]] بيعدّ بايتات، مش حروف). و [[-s]] بيسكّت الطباعة ويسيب الـ exit code بس، وده اللي السكربت محتاجه:

~~~bash
cmp -s app.conf.new /etc/app/app.conf && echo "مفيش تغيير"
~~~

وفي سكربت حقيقي بتعكسها: لو مختلف انسخ واعمل reload، لو زي بعض متعملش حاجة. فالسكربت بقى idempotent (تشغّله ١٠ مرات ونفس النتيجة).

---

## ٥. [[diff -rq]]: فولدرين

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU diffutils 3.10)
$ diff -rq d1 d2; echo "exit=$?"
Files d1/b and d2/b differ
Only in d1: only
exit=1
~~~

[[a]] زي بعض فمطلعش، و [[b]] مختلف، و [[only]] في [[d1]] بس. ومن غير [[-q]] كان هيطبع الفرق جوه كل ملف.

---

## مثال حقيقي: إيه الباكدج اللي اتغيّر؟

~~~bash
dpkg-query -W -f='$__{Package}\n' | sort > pk-now.txt
comm -3 pk-old.txt pk-now.txt
~~~

[[dpkg-query -W -f]] بيطبع اسم كل باكدج متسطب بالشكل اللي بعد [[-f]]. وفي التجربة كان [[pk-old.txt]] نسخة قديمة فيها [[nano]] ومش فيها [[tar]]:

~~~text اتشغّل فعلًا (pk-old.txt نسخة قديمة فيها nano ومش فيها tar)
$ dpkg-query -W -f='$__{Package}\n' | sort > pk-now.txt
$ comm -3 pk-old.txt pk-now.txt
nano
	tar
~~~

[[nano]] من غير TAB: كان موجود واتشال. و [[tar]] بـ TAB: جديد.

---

## الخلاصة

| السؤال | الأمر |
|---|---|
| إيه الفرق بين ناتج أمرين؟ | [[diff <(أمر١) <(أمر٢)]] |
| في الاتنين / في الأول بس / في التاني بس | [[comm -12]] / [[comm -23]] / [[comm -13]] على لستتين مترتبين |
| زي بعض؟ في شرط | [[cmp -s]] (أي ملف حتى binary) |
| فولدرين، أنهي ملفات مختلفة | [[diff -rq]] |

> [[comm]] من غير [[sort]] بيطلع ناتج غلط وبيكمّل. و [[<( )]] bash بس، مش [[sh]].`,
          ref: [
            { t: R`cmp(1): -s والأكواد 0 و 1 و 2`, url: "https://man7.org/linux/man-pages/man1/cmp.1.html" },
            { t: R`comm(1): -1 و -2 و -3`, url: "https://man7.org/linux/man-pages/man1/comm.1.html" },
            { t: R`diff(1): -u و -r و -q و --label`, url: "https://man7.org/linux/man-pages/man1/diff.1.html" },
            { t: R`Bash manual: Process Substitution`, url: "https://www.gnu.org/software/bash/manual/html_node/Process-Substitution.html" },
          ],
          pre: [
            "bash/diff",
            "bash/sort و uniq",
            "bash/sort بيرتّب غير على جهاز تاني: LC_ALL=C",
          ],
        },
        {
          cmd: "pdftotext -layout",
          title: "تطلّع جدول من PDF لبيانات: pdftotext -layout بيحافظ على الأعمدة، والعمود يتعرف من أكتر مكان بيبدأ فيه نص، والمسافات اللي في أول السطر بيانات (read من غير IFS= بيمسحها)، وكلمة مقسومة بشَرطة مش زي «der Ausländer, -». وبعد أي قراية آلية: اطبع العينات الغريبة وراجعها بعينك",
          learn: R`تحوّل PDF فيه جدول (قايمة كلمات، فاتورة، كشف) لصفوف: [[pdftotext]] العادي بيقرا عمود عمود ويلخبط الصفوف، و [[-layout]] بيحطهم في أعمدة بالمسافات. تحدد بداية كل عمود من أكتر مكان بيبدأ فيه نص بعد مسافتين، وتعرف إن الإزاحة في أول السطر (مدخل فرعي) معلومة، و [[while read -r line]] بيمسحها وبيخلّيها تختفي من غير error ([[IFS= read -r]] بيحافظ عليها). وتفرّق بين كلمة مقسومة على سطرين ([[confir-]] / [[mation]]) وشَرطة ليها معنى ([[der Ausländer, -]] = الجمع زي المفرد)، وتعرف إن [[awk]] بيعدّ بايتات مش حروف. وفي الآخر: سكربت بيطلّع الصفوف الغريبة عشان تراجعها.`,
          out: R`[[pdftotext]] العادي: [[Wort]] و [[Plural]] و [[Bedeutung]] كل واحد لوحده. [[-layout]]: [[der Apfel           die Äpfel             apple]]. [[columns start at [0, 20, 42] ]]. [[read -r]]: ولا مدخل فرعي، و [[IFS= read -r]]: [[SUB:   der Apfelsaft …]]. القاعدة الساذجة: [["der Ausländer, die Bescheinigung"]] و [["foreigner mation from an office"]]، والصح: [["a written confirmation from an office"]]. والمراجعة: ٣ صفوف بأسبابها.`,
          desc: R`عندك PDF فيه جدول كلمات (أو أسعار، أو درجات) وعايزه بيانات: صف لكل كلمة، والأعمدة منفصلة. الـ PDF مفيهوش «جدول»: فيه نصوص متحطوطة في أماكن على الصفحة، والأداة بتخمّن.
1. **الاستخراج:** [[pdftotext -layout file.pdf out.txt]] (من [[poppler-utils]]) بيحط كل نص في مكانه بالمسافات، فالأعمدة بتفضل أعمدة. من غير [[-layout]] بيقرا كتلة كتلة والصفوف بتتفرّق.
2. **الأعمدة:** العمود بيبدأ في المكان اللي أكتر سطور بتبدأ فيه نص بعد مسافتين أو أكتر. بتعدّ وبتاخد أكتر ٣ أماكن.
3. **الفخاخ:** (أ) المسافات في أول السطر بيانات (مدخل فرعي تحت مدخل)، وأي حاجة بتعمل strip ([[read -r]] من غير [[IFS=]]، [[strip()]] بدري) بتمسحها. (ب) سطر فيه العمود الأخير بس = تكملة للصف اللي فوقه، ولو الصف اللي فوق خلص بـ حرف وشَرطة يبقى كلمة اتقسمت. بس [[der Ausländer, -]] شَرطتها معناها «الجمع زي المفرد». (ج) سطرين في خانة واحدة لازقين بمسافة.
4. **المراجعة:** بعد أي قراية آلية، اطبع الصفوف الغريبة (معنى أطول من ٤ كلمات، حرف كابيتال في النص، رمز غريب) وبصّ عليها بعينك.`,
          example: R`pdftotext words.pdf - | head -8
pdftotext -layout words.pdf words.txt
cat -A words.txt | head -4
while IFS= read -r line; do case $line in " "*) echo "SUB: $line";; esac; done < words.txt
python3 parse.py words.txt > rows.jsonl
python3 review.py rows.jsonl`,
          lines: [
            R`[[pdftotext FILE -]]: النص على الشاشة ([[-]] = stdout). [[head -8]] أول ٨ سطور. هتشوف كل عمود لوحده.`,
            R`[[-layout]] = حافظ على مكان كل نص بالمسافات. والناتج في [[words.txt]].`,
            R`[[cat -A]] عشان تشوف المسافات وآخر السطر ([[$]]) والـ [[^L]] (فاصل الصفحة اللي [[pdftotext]] بيحطه بعد كل صفحة).`,
            R`[[IFS=]] = متشيلش أي مسافات من الأول والآخر، و [[-r]] = متفسّرش [[\]]. [[case $line in " "*)]] = السطر بيبدأ بمسافة.`,
            R`المحلّل: الأعمدة من أكتر مكان بيبدأ فيه نص، وكل سطر خانات، والتكملة بتتلزق في اللي فوقها. سطر JSON لكل صف.`,
            R`المراجعة: الصفوف اللي شكلها غريب وسبب كل واحد.`,
          ],
          try: R`اعمل [[words.pdf]] بـ [[gen_pdf.py]] (القسم ١)، وقارن [[pdftotext]] بـ [[-layout]] ومن غيره. وبعدين زوّد صف معناه طويل لدرجة إنه يتقسم على ٣ سطور، وشوف المحلّل لزقه صح ولا لأ.`,
          pre: [{ to: "files/.pdf", why: R`[[pdftotext]] و [[pdfinfo]] أول مرة، وليه الـ PDF مفيهوش «سطر» ولا «فقرة»` }, "bash/while read", { to: "bash/سكربت تعديل وقف والنص شكله مطابق", why: R`[[od]] لما حرف مش باين` }],
          teach: R`## ١. المعمل: PDF فيه جدول كلمات

مش لازم برنامج: الـ PDF نص. السكربت ده بيكتب صفحة فيها ٣ أعمدة (الكلمة، والجمع، والمعنى) بالخط Helvetica:

~~~python gen_pdf.py
"""gen_pdf.py OUT.pdf: a one-page word list (3 columns) written as raw PDF, no libraries."""
import sys
rows = [  # (x, y, text): x=50 word, x=210 plural, x=330 meaning
    (50, 760, "Wort"), (210, 760, "Plural"), (330, 760, "Bedeutung"),
    (50, 735, "der Apfel"), (210, 735, "die \xc4pfel"), (330, 735, "apple"),
    (62, 720, "der Apfelsaft"), (210, 720, "die Apfels\xe4fte"), (330, 720, "apple juice"),
    (50, 700, "der Ausl\xe4nder, -"), (210, 700, "die Ausl\xe4nder"), (330, 700, "foreigner"),
    (50, 680, "die Bescheinigung"), (210, 680, "die Bescheinigungen"), (330, 680, "a written confir-"),
    (330, 667, "mation from an office"),
    (50, 647, "das Rad"), (210, 647, "die R\xe4der"), (330, 647, "wheel; bike"),
    (62, 632, "das Fahrrad"), (210, 632, "die Fahrr\xe4der"), (330, 632, "bicycle Ich fahre Rad."),
    (50, 612, "der Zug"), (210, 612, "die Z\xfcge"), (330, 612, "train"),
]
def esc(s):
    return s.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
content = "".join(f"BT /F1 10 Tf {x} {y} Td ({esc(t)}) Tj ET\n" for x, y, t in rows).encode("latin-1")
objs = [
    b"<< /Type /Catalog /Pages 2 0 R >>",
    b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    b"<< /Length %d >>\nstream\n" % len(content) + content + b"endstream",
]
out = bytearray(b"%PDF-1.4\n")
offsets = []
for i, o in enumerate(objs, 1):
    offsets.append(len(out))
    out += b"%d 0 obj\n" % i + o + b"\nendobj\n"
xref = len(out)
out += b"xref\n0 %d\n0000000000 65535 f \n" % (len(objs) + 1)
out += b"".join(b"%010d 00000 n \n" % off for off in offsets)
out += b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (len(objs) + 1, xref)
open(sys.argv[1], "wb").write(out)
print("wrote", sys.argv[1], len(out), "bytes")
~~~

- كل خانة = أمر [[BT … Td (text) Tj ET]]: «روح للنقطة (x, y) واكتب». مفيش أي معلومة إن دي «خانة في جدول». ده بالظبط اللي [[pdftotext]] بيشتغل عليه.
- [[x=62]] لمدخلين فرعيين ([[der Apfelsaft]] تحت [[der Apfel]]): مزاحين شوية لجوه.
- المعنى بتاع [[Bescheinigung]] متقسم على سطرين بشَرطة، و [[der Ausländer, -]] فيه شَرطة ليها معنى، و [[bicycle Ich fahre Rad.]] معنى ومثال لازقين.
- [[\xc4]] و [[\xe4]] = [[Ä]] و [[ä]] في ترميز WinAnsi اللي الخط متعرّف بيه.

~~~bash
sudo apt-get install -y poppler-utils     # Alpine: apk add poppler-utils
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، Python 3.12)
$ python3 gen_pdf.py words.pdf
wrote words.pdf 1675 bytes
~~~

## ٢. من غير [[-layout]] ومعاه

~~~text اتشغّل فعلًا (ubuntu:24.04، poppler-utils 24.02)
$ pdftotext words.pdf - | head -14
Wort

Plural

Bedeutung

der Apfel
der Apfelsaft

die Äpfel
die Apfelsäfte

apple
apple juice
~~~

الأداة جمّعت كل عمود في كتلة وطلّعتهم ورا بعض. ربط [[der Apfel]] بـ [[apple]] ضاع.

~~~text اتشغّل فعلًا (ubuntu:24.04، poppler-utils 24.02)
$ pdftotext -layout words.pdf - | cat -A
Wort                Plural                Bedeutung$
$
der Apfel           die M-CM-^Dpfel             apple$
  der Apfelsaft     die ApfelsM-CM-$fte        apple juice$
$
der AuslM-CM-$nder, -    die AuslM-CM-$nder         foreigner$
$
die Bescheinigung   die Bescheinigungen   a written confir-$
                                          mation from an office$
$
das Rad             die RM-CM-$der             wheel; bike$
  das Fahrrad       die FahrrM-CM-$der         bicycle Ich fahre Rad.$
$
der Zug             die ZM-CM-<ge              train$
^L
~~~

- كل صف في سطر، والأعمدة بالمسافات. [[M-CM-$]] هو [[ä]] (بايتين UTF-8 بيطبعهم [[cat -A]] كده)، و [[^L]] آخر الصفحة.
- المدخلين الفرعيين بيبدأوا بمسافتين.
- السطر اللي بيبدأ بـ ٤٢ مسافة = تكملة لعمود المعنى.

(ولاحظ: [[pdftotext]] من غير [[-layout]] بيلزق الكلمات المقسومة لوحده: طلّع [[a written confirmation from an office]]. بس الصفوف ضايعة، فمش هينفع.)

## ٣. فين بيبدأ كل عمود؟

العمود = المكان اللي سطور كتير بتبدأ فيه نص بعد مسافتين أو أكتر (أو في أول السطر). مسافة واحدة جوه الخانة ([[der Apfel]]) مش فاصل.

~~~python parse.py
"""parse.py WORDS.txt [--naive]: rows from a pdftotext -layout word list."""
import collections, json, re, sys
naive = "--naive" in sys.argv
lines = [l.rstrip("\f") for l in open(sys.argv[1], encoding="utf-8").read().split("\n")]
# 1) columns = the positions where text most often starts after 2+ spaces (or at column 0)
starts = collections.Counter()
for l in lines:
    for m in re.finditer(r"(?:^|\s{2,})(\S)", l):
        starts[m.start(1)] += 1
cols = sorted(p for p, _ in starts.most_common(3))
print("columns start at", cols, file=sys.stderr)
def cells(l):
    edges = cols[1:] + [None]
    return [l[a:b].strip() if b else l[a:].strip() for a, b in zip(cols, edges)] , l[:cols[1]]
rows = []
for l in lines[1:]:                       # line 0 = header
    if not l.strip():
        continue
    (word, plural, meaning), left = cells(l)
    if not word and not plural and rows:  # only the meaning column: continuation of the row above
        prev = rows[-1]
        ends_cut = prev["meaning"].endswith("-") if naive else re.search(r"[a-zäöüß]-$", prev["meaning"])
        prev["meaning"] = prev["meaning"][:-1] + meaning if ends_cut else prev["meaning"] + " " + meaning
        continue
    if naive and rows and rows[-1]["word"].endswith("-"):   # "ends with -" = word cut in two?
        rows[-1]["word"] = rows[-1]["word"][:-1] + word
        continue
    sub = len(left) - len(left.lstrip(" ")) > 0
    rows.append({"word": word, "plural": plural, "meaning": meaning, "sub": sub})
for r in rows:
    print(json.dumps(r, ensure_ascii=False))
~~~

- [[(?:^|\s{2,})(\S)]] = أول حرف بعد أول السطر أو بعد مسافتين أو أكتر. [[m.start(1)]] مكانه بالحروف.
- [[Counter.most_common(3)]] = أكتر ٣ أماكن، و [[sorted]] بالترتيب من الشمال: [[0, 20, 42]].
- [[cells]] بتقطع السطر عند الأماكن دي، و [[left]] = الجزء قبل العمود التاني، عشان نشوف فيه إزاحة ولا لأ. **الإزاحة بتتقاس قبل [[strip()]]**.
- سطر الكلمة والجمع فاضيين فيه = تكملة: بيتلزق في المعنى اللي فوق.
- الكلمة المقسومة: الصف اللي فوق بيخلص بـ **حرف** وبعده [[-]] ([[[a-zäöüß]-$]]). [[der Ausländer, -]] قبل الشَرطة مسافة وفاصلة، فمش كلمة مقسومة.
- [[--naive]] بيشغّل القاعدة الغلط: «أي حاجة بتخلص بـ [[-]] كملتها في السطر اللي بعده».

## ٤. القاعدة الساذجة: صفّين اتخلطوا

~~~text اتشغّل فعلًا (ubuntu:24.04، Python 3.12)
$ python3 parse.py words.txt --naive
columns start at [0, 20, 42]
{"word": "der Apfel", "plural": "die Äpfel", "meaning": "apple", "sub": false}
{"word": "der Apfelsaft", "plural": "die Apfelsäfte", "meaning": "apple juice", "sub": true}
{"word": "der Ausländer, die Bescheinigung", "plural": "die Ausländer", "meaning": "foreigner mation from an office", "sub": false}
{"word": "das Rad", "plural": "die Räder", "meaning": "wheel; bike", "sub": false}
{"word": "das Fahrrad", "plural": "die Fahrräder", "meaning": "bicycle Ich fahre Rad.", "sub": true}
{"word": "der Zug", "plural": "die Züge", "meaning": "train", "sub": false}
~~~

[[der Ausländer, -]] اتفهم «كلمة مقسومة»، فالصف اللي بعده ([[die Bescheinigung]]) اتلزق فيه واختفى، وتكملة معناه ([[mation from an office]]) راحت لـ [[foreigner]]. غلطة واحدة في قاعدة ضيّعت صف وبوّظت التاني، **من غير أي error**.

~~~text اتشغّل فعلًا (ubuntu:24.04، Python 3.12)
$ python3 parse.py words.txt | tee rows.jsonl
columns start at [0, 20, 42]
{"word": "der Apfel", "plural": "die Äpfel", "meaning": "apple", "sub": false}
{"word": "der Apfelsaft", "plural": "die Apfelsäfte", "meaning": "apple juice", "sub": true}
{"word": "der Ausländer, -", "plural": "die Ausländer", "meaning": "foreigner", "sub": false}
{"word": "die Bescheinigung", "plural": "die Bescheinigungen", "meaning": "a written confirmation from an office", "sub": false}
{"word": "das Rad", "plural": "die Räder", "meaning": "wheel; bike", "sub": false}
{"word": "das Fahrrad", "plural": "die Fahrräder", "meaning": "bicycle Ich fahre Rad.", "sub": true}
{"word": "der Zug", "plural": "die Züge", "meaning": "train", "sub": false}
~~~

## ٥. المسافات في أول السطر بيانات

~~~sh subs.sh
#!/bin/sh
# subs.sh WORDS.txt: list the indented (sub) entries
echo "--- read -r:"
while read -r line; do case $line in " "*) echo "SUB: $line";; esac; done < "$1"
echo "--- IFS= read -r:"
while IFS= read -r line; do case $line in " "*) echo "SUB: $line";; esac; done < "$1"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، sh هنا dash)
$ sh subs.sh words.txt
--- read -r:
--- IFS= read -r:
SUB:   der Apfelsaft     die Apfelsäfte        apple juice
SUB:                                           mation from an office
SUB:   das Fahrrad       die Fahrräder         bicycle Ich fahre Rad.
~~~

- [[read]] بيشيل المسافات من أول السطر وآخره (لأنها في [[IFS]] الافتراضي). فـ [[read -r]] لوحده: ولا سطر بيبدأ بمسافة، والمدخلات الفرعية **اختفت كمعلومة** من غير error.
- [[IFS= read -r]]: السطر زي ما هو. وفي الحالة الأصلية نفس الغلطة (قطع النص من نص السطر بعد ما اتعمله strip) خلّت كل صفحة كاملة تتفهم «فرعية».
- ولاحظ [[mation from an office]] بتبدأ بمسافات هي كمان: الإزاحة لوحدها مش كفاية، لازم تشوف هي **قبل أنهي عمود** (المحلّل بيقيسها قبل العمود التاني).

## ٦. وليه مش awk؟

~~~text اتشغّل فعلًا (ubuntu:24.04، awk هنا gawk)
$ readlink -f "$(command -v awk)"
/usr/bin/gawk
$ printf "die \303\204pfel\n" | awk '{print length($0)}'
9
$ printf "die \303\204pfel\n" | LC_ALL=C awk '{print length($0)}'
10
$ printf "die \303\204pfel\n" | python3 -c 'import sys; print(len(sys.stdin.readline().rstrip()))'
9
~~~

~~~text اتشغّل فعلًا (alpine، awk بتاع busybox)
$ awk 2>&1 | head -1
BusyBox v1.38.0 (2026-12-01 09:52:13 UTC) multi-call binary.
$ printf "die \303\204pfel\n" | awk '{print length($0)}'
10
~~~

~~~text اتشغّل فعلًا (Git Bash على ويندوز، gawk)
$ awk --version | head -1
GNU Awk 5.4.2, API 4.1, PMA Avon 8-g1, (GNU MPFR 4.2.2, GNU MP 6.3.0)
$ printf 'die \303\204pfel\n' | LANG= awk '{print length($0)}'
10
$ printf 'die \303\204pfel\n' | LANG=en_US.UTF-8 awk '{print length($0)}'
9
~~~

[[die Äpfel]] ٩ حروف. gawk قال ٩ لما الـ locale UTF-8، وقال ١٠ مع [[LC_ALL=C]] أو [[LANG]] فاضي (زي Git Bash من غير إعداد)، و busybox awk في Alpine قال ١٠ دايمًا: بيعدّ بايتات، و [[Ä]] بايتين. فالنتيجة بتتغيّر حسب المكان اللي السكربت بيشتغل فيه، وده سبب كفاية تبعد عنه هنا. [[pdftotext -layout]] بيرصّ الأعمدة بالحروف، فأي صف فيه umlaut أو عربي هيتقطع في المكان الغلط. Python بيعدّ حروف ([[str]]).

## ٧. راجع بعينك اللي شكله غريب

~~~python review.py
"""review.py ROWS.jsonl: print rows a human should look at."""
import json, re, sys
for n, line in enumerate(open(sys.argv[1], encoding="utf-8"), 1):
    r = json.loads(line)
    why = []
    if len(r["meaning"].split()) > 4: why.append("meaning > 4 words")
    if re.search(r"[A-Z]", r["meaning"][1:]): why.append("capital letter inside meaning")
    if re.search(r"[^\w\s,;.()'-]", r["word"] + r["meaning"]): why.append("odd symbol")
    if r["word"].endswith("-"): why.append("word ends with -")
    if why: print(f"row {n}: {r['word']!r} | {r['meaning']!r}  <- {', '.join(why)}")
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، Python 3.12)
$ python3 review.py rows.jsonl
row 3: 'der Ausländer, -' | 'foreigner'  <- word ends with -
row 4: 'die Bescheinigung' | 'a written confirmation from an office'  <- meaning > 4 words
row 6: 'das Fahrrad' | 'bicycle Ich fahre Rad.'  <- capital letter inside meaning
~~~

- ٣ صفوف من ٧ تتبصّ عليهم بدل ٧. في قايمة ٢٠٠٠ كلمة ده الفرق بين مراجعة ساعة ومراجعة دقايق.
- row 3 صح (الشَرطة معناها الجمع زي المفرد)، row 4 صح (المعنى طويل فعلًا)، و **row 6 غلط**: [[Ich fahre Rad.]] مثال لازق في المعنى بمسافة واحدة. مفيش قاعدة هتمسكه بأمان، العين هي اللي بتقرر.
- القاعدة: أي قراية آلية من PDF = تخمين. اطبع الغريب وراجعه قبل ما تبني عليه.

## ٨. اللي اترفض

| البديل | ليه لأ |
|---|---|
| [[pdftotext]] من غير [[-layout]] | الصفوف بتتفرّق، كل عمود كتلة لوحده |
| أماكن أعمدة ثابتة بالإيد ([[cut -c1-20]]) | PDF تاني أو صفحة تانية بأعمدة مختلفة شوية هيتقطع غلط |
| «أي شَرطة في الآخر = كلمة مقسومة» | [[der Ausländer, -]] |
| [[awk]] لحساب الأعمدة | بايتات مش حروف |
| تثق في الناتج من غير مراجعة | [[bicycle Ich fahre Rad.]] |`,
          deep: {
            why: R`الـ PDF وصف لشكل الصفحة: «اكتب النص ده في النقطة دي بالخط ده». مفيش فيه جدول ولا صف ولا عمود ولا كلمة مقسومة. أي أداة بتطلّع منه «جدول» بتخمّن من الأماكن، والتخمين بيغلط في الحالات اللي الشكل فيها بيشبه حاجة تانية: شَرطة جمع شبه كسر كلمة، ومثال لازق شبه معنى طويل.`,
            how: R`(١) [[pdftotext -layout]]. (٢) [[cat -A]] تبص على الشكل. (٣) الأعمدة = أكتر أماكن بيبدأ فيها نص بعد مسافتين، بالحروف مش بالبايتات. (٤) لكل سطر: الإزاحة قبل العمود التاني (قبل أي strip)، والخانات، والتكملة لو العمود الأخير بس. (٥) الكلمة المقسومة = حرف وبعده شَرطة في آخر الخانة **والسطر اللي بعده تكملة**. (٦) سكربت مراجعة بيطبع الغريب، وانت تقرر.`,
            when: R`قوايم كلمات أو مصطلحات من كتاب، وفواتير وكشوف حساب، وجداول أسعار أو درجات، وأي PDF «فيه البيانات بس مش بتتنسخ». ولو الـ PDF صورة (scan) مفيهوش نص أصلًا: [[pdftotext]] هيطلّع فاضي، وده شغل OCR.`,
            mistakes: R`- [[pdftotext]] من غير [[-layout]] لجدول.
- [[while read -r]] من غير [[IFS=]] والإزاحة مهمة.
- [[strip()]] قبل ما تقيس الإزاحة.
- أي شَرطة في الآخر = كلمة مقسومة.
- أعمدة بأرقام ثابتة.
- [[awk]] أو [[cut -c]] على نص فيه حروف غير إنجليزي (بايتات).
- تبني على الناتج من غير ما تراجع العينات الغريبة.`,
          },
          sol: R`اتجرّب في container (Alpine، poppler-utils 25.12 فيه [[pdftotext]] و [[pdfinfo]]، و Python 3.14.11)، و [[subs.sh]] و [[awk]] كمان في Git Bash على ويندوز 11. الـ PDF اتعمل بـ [[gen_pdf.py]] اللي في الشرح، والكلمات مخترعة للمعمل. على Ubuntu الباكدج اسمها [[poppler-utils]] برضه (من الوثائق).`,
          ref: [
            { t: "pdftotext (poppler) man page", url: "https://manpages.ubuntu.com/manpages/noble/man1/pdftotext.1.html" },
            { t: "bash: read builtin (IFS, -r)", url: "https://www.gnu.org/software/bash/manual/bash.html#index-read" },
            { t: "PDF 1.7 reference (text objects: BT, Td, Tj)", url: "https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf" },
            { t: "Python collections.Counter", url: "https://docs.python.org/3/library/collections.html#collections.Counter" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في [[words.txt]] (ناتج [[-layout]])، [[while read -r line]] و [[case $line in " "*)]]: كام سطر هيطلع؟ ومع [[IFS=]]؟ وأنهي سطر من دول مش مدخل فرعي؟`, done: R`قلت: صفر، وبعدين ٣، و [[mation from an office]] مش فرعي (تكملة معنى).`, sol: R`الكود [[subs.sh]] في القسم ٥، والناتج:

~~~text
--- read -r:
--- IFS= read -r:
SUB:   der Apfelsaft     die Apfelsäfte        apple juice
SUB:                                           mation from an office
SUB:   das Fahrrad       die Fahrräder         bicycle Ich fahre Rad.
~~~

- [[read]] بيقسّم السطر بـ [[IFS]] (مسافة وtab وسطر جديد)، وبيشيل اللي منها في الأول والآخر. [[IFS=]] قبل الأمر = [[IFS]] فاضي للأمر ده بس، فمفيش حاجة تتشال.
- [[mation from an office]] بيبدأ بمسافات بس النص بتاعه في عمود المعنى، يعني تكملة. الفرعي = إزاحة صغيرة **قبل** العمود التاني.
- الغلطة الشائعة: تفتكر إن مفيش مدخلات فرعية في الملف، لأن السكربت مطلعش حاجة ومطلعش error.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** شغّل [[parse.py --naive]] وقول أنهي صفين اتبوّظوا وليه، وإيه السطر في الكود اللي عمل ده، وإزاي القاعدة الصح بتفرّق بين [[confir-]] و [[der Ausländer, -]].`, done: R`قلت: [[der Ausländer, -]] اتلزق فيه [[die Bescheinigung]]، و [[mation from an office]] راحت لـ [[foreigner]]، والسبب [[rows[-1]["word"].endswith("-")]]، والصح [[[a-zäöüß]-$]] وبس في التكملة.`, sol: R`~~~text python3 parse.py words.txt --naive   (السطر اللي اتبوّظ)
{"word": "der Ausländer, die Bescheinigung", "plural": "die Ausländer", "meaning": "foreigner mation from an office", "sub": false}
~~~

- السطر الغلط: [[if naive and rows and rows[-1]["word"].endswith("-"):]]: أي كلمة بتخلص بـ [[-]] اتفهمت مقسومة، فالصف الجاي اتلزق فيها **واتمسح** (الـ [[continue]] منع إنه يبقى صف لوحده).
- وبعدها [[mation from an office]] (تكملة) اتلزقت في آخر صف موجود: [[foreigner]]. غلطة جابت غلطة.
- القاعدة الصح في [[parse.py]]: الكلمة المقسومة تتدوّر **بس** لما السطر الجاي تكملة (العمود الأخير بس)، و [[re.search(r"[a-zäöüß]-$", …)]] = حرف صغير وبعده شَرطة على طول. [[confir-]]: [[r]] وبعدها [[-]] ✓. [[der Ausländer, -]]: مسافة قبل الشَرطة ✗.
- الغلطة الشائعة: تحل [[Ausländer]] باستثناء للكلمة دي. القاعدة لازم تتكلم عن الشكل (حرف + شَرطة + سطر تكملة)، مش كلمة بعينها.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية الشكل:** حوّل [[rows.jsonl]] لـ CSV ([[word,plural,meaning,sub]]) بحيث [[der Ausländer, -]] (فيه فاصلة) يفضل خانة واحدة، وافتحه بـ [[column]] أو اقراه تاني بـ Python وعدّ الصفوف.`, done: R`ملف [[words.csv]] فيه ٨ سطور (عنوان + ٧)، و [[der Ausländer, -]] بين [[""]]، وقرايته بـ [[csv.reader]] بتدّي ٤ خانات في كل صف.`, sol: R`~~~python to_csv.py
import csv, json, sys
rows = [json.loads(l) for l in open(sys.argv[1], encoding="utf-8")]
with open("words.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=["word", "plural", "meaning", "sub"])
    w.writeheader()
    w.writerows(rows)
back = list(csv.reader(open("words.csv", encoding="utf-8")))
print(len(back), "lines,", {len(r) for r in back}, "fields each")
~~~

~~~text الناتج
$ python3 to_csv.py rows.jsonl
8 lines, {4} fields each
$ sed -n '4p' words.csv
"der Ausländer, -",die Ausländer,foreigner,False
~~~

- [[csv.DictWriter]] بيحط [[""]] حوالين أي خانة فيها فاصلة لوحده. لو كتبتها بـ [[",".join]] كان [[der Ausländer, -]] هيبقى خانتين والصف كله يتزحزح.
- [[newline=""]] في [[open]]: الوثائق بتطلبها مع [[csv]]، عشان الموديول هو اللي يتحكم في نهايات السطور.
- [[{len(r) for r in back}]] = مجموعة أطوال الصفوف. [[{4}]] = كل الصفوف ٤ خانات.` },
            { lvl: 'تحدي', t: R`**ابني:** [[review.py]] زوّد عليه: لو عمود الجمع مش بيبدأ بـ [[die]] (أدوات التعريف في الجمع الألماني دايمًا [[die]]) يتطبع [[plural without die]]، وفي الآخر سطر ملخّص: كام صف اتراجع من كام. وجرّبه على صف متبوّظ معمول بإيدك.`, done: R`على [[rows.jsonl]]: نفس الـ ٣ صفوف وآخر سطر [[3 of 7 rows need a look]]. ولما تزوّد صف [[{"word": "der Tisch", "plural": "Tische", …}]]: [[plural without die]] و [[4 of 8]].`, sol: R`~~~python review2.py
"""review2.py ROWS.jsonl: print rows a human should look at, and a summary."""
import json, re, sys
total = flagged = 0
for n, line in enumerate(open(sys.argv[1], encoding="utf-8"), 1):
    r = json.loads(line); total += 1
    why = []
    if len(r["meaning"].split()) > 4: why.append("meaning > 4 words")
    if re.search(r"[A-Z]", r["meaning"][1:]): why.append("capital letter inside meaning")
    if re.search(r"[^\w\s,;.()'-]", r["word"] + r["meaning"]): why.append("odd symbol")
    if r["word"].endswith("-"): why.append("word ends with -")
    if r["plural"] and not r["plural"].startswith("die "): why.append("plural without die")
    if why:
        flagged += 1
        print(f"row {n}: {r['word']!r} | {r['meaning']!r}  <- {', '.join(why)}")
print(f"{flagged} of {total} rows need a look")
~~~

~~~text الناتج
$ python3 review2.py rows.jsonl
row 3: 'der Ausländer, -' | 'foreigner'  <- word ends with -
row 4: 'die Bescheinigung' | 'a written confirmation from an office'  <- meaning > 4 words
row 6: 'das Fahrrad' | 'bicycle Ich fahre Rad.'  <- capital letter inside meaning
3 of 7 rows need a look
$ cp rows.jsonl bad.jsonl; echo '{"word": "der Tisch", "plural": "Tische", "meaning": "table", "sub": false}' >> bad.jsonl
$ python3 review2.py bad.jsonl | tail -2
row 8: 'der Tisch' | 'table'  <- plural without die
4 of 8 rows need a look
~~~

- [[r["plural"] and …]]: خانة الجمع الفاضية (كلمة ملهاش جمع) مش غلط.
- الملخّص بيقولك حجم المراجعة قبل ما تبدأ، ولو الرقم كبير قوي يبقى المحلّل نفسه غلط مش الصفوف.
- القواعد دي مش بتصلّح، بتشاور. القرار ليك.` },
          ],
        },
      ],
    }
]);
