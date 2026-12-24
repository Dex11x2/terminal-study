// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "Pipes والتوجيه والربط",
      l: 2,
      n: "هنا القوة الحقيقية: توصيل الأوامر ببعض",
      projects: [
        { lvl: 'صغير', t: R`عدّاد مستويات اللوج`, what: R`على [[app.log]] فيه سطور [[INFO]] و [[WARN]] و [[ERROR]]: عدد كل مستوى بـ [[grep -c]]، وآخر ٥ أخطاء بـ [[grep ERROR app.log | tail -n 5]]، وكل ده في ملف [[levels.txt]] بـ [[>]] لأول سطر و [[>>]] للباقي. من دروس | و > و >>.`, done: R`[[cat levels.txt]] فيه ٣ أرقام وبعدهم آخر ٥ أخطاء، ومجموع الأرقام التلاتة بيساوي [[wc -l app.log]] لو كل سطر فيه مستوى واحد. وتشغيله تاني بيكتب فوق الملف ومبيكرّرش السطور.`, sol: R`**هتشوف إيه:** [[levels.txt]] فيه عدد كل مستوى وتحتهم آخر ٥ أخطاء، وتشغيله تاني بيدي نفس عدد السطور.

~~~bash levels.sh
echo "INFO: $(grep -c INFO app.log)" > levels.txt
echo "WARN: $(grep -c WARN app.log)" >> levels.txt
echo "ERROR: $(grep -c ERROR app.log)" >> levels.txt
echo "--- آخر ٥ أخطاء" >> levels.txt
grep ERROR app.log | tail -n 5 >> levels.txt
~~~

~~~text الناتج (app.log تجريبي فيه 11 سطر)
$ bash levels.sh; cat levels.txt
INFO: 3
WARN: 2
ERROR: 6
--- آخر ٥ أخطاء
2026-12-23 10:00:05 ERROR payment failed
2026-12-23 10:00:06 ERROR cache miss storm
2026-12-23 10:00:08 ERROR disk 91%
2026-12-23 10:00:10 ERROR queue full
2026-12-23 10:00:11 ERROR worker died
$ wc -l app.log
11 app.log
$ bash levels.sh; wc -l levels.txt
9 levels.txt
~~~

**كل حتة:** أول سطر بـ [[>]] بيفضّي التقرير، فالتشغيل التاني مبيكررش (9 سطور في المرتين). الباقي [[>>]]. و 3 + 2 + 6 = 11 = [[wc -l app.log]]: كل سطر فيه مستوى واحد. و [[$(grep -c ...)]] بيحط الرقم جوه الجملة.

**الغلطة الشائعة:** [[grep -c ERROR]] على لوج فيه [[ERRORS]] أو كلمة ERROR جوه الرسالة نفسها: العدد يزيد. لو الشكل ثابت، دوّر على [[" ERROR "]] بمسافات أو بـ [[-w]].` },
        { lvl: 'صغير', t: R`سجل لأي أمر`, what: R`أي أمر طويل (build أو تسطيب) تشغّله بحيث الناتج والأخطاء يروحوا لملف باسم فيه التاريخ: [[npm run build > build-$(date +%F).log 2>&1]]، وبعدها [[echo $?]]. من دروس 2>&1 و $( ).`, done: R`فيه ملف [[build-]] وبعده تاريخ النهارده، وفيه رسايل الأخطاء كمان مش الناتج العادي بس (جرّب أمر فاشل زي [[ls /nope]] وشوف رسالته جوه الملف)، والشاشة فاضية وانت بتشغّل.`, sol: R`**هتشوف إيه:** ملف [[build-]] + تاريخ النهارده، فيه الناتج والأخطاء، والشاشة فاضية.

~~~bash
ls /etc/hostname /nope > build-$(date +%F).log 2>&1; echo $?
ls build-*
cat build-*.log
~~~

~~~text الناتج
2
build-2026-12-23.log
ls: cannot access '/nope': No such file or directory
/etc/hostname
~~~

**كل حتة:** [[ls /etc/hostname /nope]] واقف مكان [[npm run build]]: أمر بيطلّع ناتج عادي وخطأ مع بعض. [[> ملف 2>&1]] الاتنين للملف (الترتيب ده بالظبط). [[$(date +%F)]] جوه اسم الملف. و [[echo $?]] بـ 2 لأن جزء من الأمر فشل، والكود ده هو اللي هيقولك الـ build نجح ولا لأ من غير ما تفتح الملف.

**الغلطة الشائعة:** [[npm run build 2>&1 > build.log]]: الأخطاء هتطلع على الشاشة والملف فيه الناتج العادي بس (فخ الترتيب).` },
        { lvl: 'متوسط', t: R`تقرير الجهاز في ملف`, what: R`[[report.sh]] بيكتب في [[report.txt]]: التاريخ بـ [[$(date)]]، وانت مين بـ [[whoami]]، وعدد اليوزرز بـ [[wc -l]] على [[/etc/passwd]]، وعدد ملفات [[.log]] في [[/var/log]] بـ [[find ... 2>/dev/null | wc -l]]، وأكبر ٣ فيهم بـ [[ls -lS | head]]. أول سطر بـ [[>]] والباقي بـ [[>>]]، وكل أمر ممكن يفشل بعده [[|| echo "تعذّر"]]. بيجمع الوحدة كلها.`, done: R`[[bash report.sh]] مبيطبعش حاجة على الشاشة، و [[report.txt]] فيه كل الأقسام بأرقام حقيقية، وتشغيله مرتين بيخلّي الملف بنفس عدد السطور مش الضعف، ومفيش رسايل [[Permission denied]] جوه الملف.`, sol: R`**هتشوف إيه:** [[bash report.sh]] مبيطبعش حاجة، و [[report.txt]] فيه كل الأقسام بأرقام حقيقية، ونفس عدد السطور كل مرة.

~~~bash report.sh
#!/usr/bin/env bash
out=report.txt
echo "== تقرير $(date '+%F %T')" > "$out"
echo "اليوزر: $(whoami)" >> "$out"
echo "عدد اليوزرز: $(wc -l < /etc/passwd)" >> "$out"
echo "ملفات .log في /var/log: $(find /var/log -name '*.log' 2>/dev/null | wc -l)" >> "$out"
echo "== أكبر ٣:" >> "$out"
ls -lS /var/log/*.log 2>/dev/null | head -n 3 >> "$out" || echo "تعذّر" >> "$out"
df -h / >> "$out" 2>/dev/null || echo "df: تعذّر" >> "$out"
~~~

~~~text الناتج
$ bash report.sh
$ cat report.txt
== تقرير 2026-12-23 10:06:02
اليوزر: ali
عدد اليوزرز: 20
ملفات .log في /var/log: 5
== أكبر ٣:
-rw-r--r-- 1 root root 210729 Dec 23 09:43 /var/log/dpkg.log
-rw-r--r-- 1 root root  61229 Dec 14 16:56 /var/log/bootstrap.log
-rw-r--r-- 1 root root   6049 Dec 23 09:43 /var/log/alternatives.log
Filesystem      Size  Used Avail Use% Mounted on
overlay        1007G  8.4G  948G   1% /
$ wc -l report.txt
10 report.txt
$ bash report.sh; wc -l report.txt
10 report.txt
$ grep -c "Permission denied" report.txt
0
~~~

**كل حتة:**
- [[wc -l < /etc/passwd]]: بالـ [[<]] [[wc]] مبيعرفش اسم الملف فبيطبع الرقم لوحده.
- [[2>/dev/null]] جوه [[$( )]] على [[find]]: أي مجلد ممنوع ميطلعش رسالة على الشاشة ولا يبوّظ الرقم.
- [[ls -lS]]: مترتب بالحجم من الأكبر، و [[head -n 3]] أول ٣.
- [[|| echo "تعذّر"]]: لو الأمر فشل، يبقى في التقرير سطر واضح بدل فراغ.
- آخر سطر [[df -h /]] إضافة: مساحة الديسك (الـ overlay ده ديسك الـ Docker).

**ملاحظة:** [[shellcheck]] بيقترح (SC2129) تجمع الأسطر في [[{ ...; } > "$out"]] بدل [[>>]] كل سطر، وده اللي اتعمل في مشروع الباك أب. الطريقتين صح.

**الغلطة الشائعة:** [[|| echo]] بعد pipeline: الكود اللي بيتقري هو كود [[head]] (آخر أمر)، فلو [[ls]] فشل [[head]] هينجح و «تعذّر» مش هتتكتب. لو مهم، استخدم [[set -o pipefail]].` },
        { lvl: 'متوسط', t: R`تنضيف جماعي بمعاينة`, what: R`لاقي ملفات [[*.tmp]] و [[*.bak]] في مشروع بـ [[find -print0]]، واعرضها الأول بـ [[xargs -0 -r ls -l]]، وبعدين امسحها بـ [[xargs -0 -r rm]]. واعمل وسطهم ملف اسمه فيه مسافة وملف تاني اسمه بيبدأ بشرطة عشان تتأكد إن الطريقة سليمة. من دروس xargs و find و &&.`, done: R`المعاينة طلّعت كل الملفات بما فيهم اللي فيه مسافة، وبعد المسح [[find . -name "*.tmp"]] مبيطلّعش حاجة، ولما مفيش ملفات أصلًا الأمر خلص بـ 0 من غير [[rm: missing operand]].`, sol: R`**هتشوف إيه:** المعاينة فيها الـ ٤ ملفات (منهم اللي فيه مسافة واللي بيبدأ بشرطة)، وبعد المسح مفيش ولا واحد، والتشغيل على مشروع نضيف بيخرج بـ 0 من غير رسايل.

~~~bash
mkdir -p proj/src
touch proj/src/a.tmp "proj/src/my notes.bak" proj/b.bak proj/-x.tmp proj/src/keep.js
find proj \( -name "*.tmp" -o -name "*.bak" \) -print0 | xargs -0 -r ls -l
find proj \( -name "*.tmp" -o -name "*.bak" \) -print0 | xargs -0 -r rm
find proj -name "*.tmp" -o -name "*.bak"; ls -R proj
find proj \( -name "*.tmp" -o -name "*.bak" \) -print0 | xargs -0 -r rm; echo $?
~~~

~~~text الناتج
-rw-r--r-- 1 ali ali 0 Dec 23 10:06 proj/-x.tmp
-rw-r--r-- 1 ali ali 0 Dec 23 10:06 proj/b.bak
-rw-r--r-- 1 ali ali 0 Dec 23 10:06 proj/src/a.tmp
-rw-r--r-- 1 ali ali 0 Dec 23 10:06 proj/src/my notes.bak
proj:
src

proj/src:
keep.js
0
~~~

**كل حتة:**
- [[\( ... -o ... \)]]: tmp **أو** bak. الأقواس متهرّبة عشان الشيل ميفهمهاش subshell.
- [[-print0]] و [[-0]]: الأسامي مفصولة بـ byte صفر، فالمسافة جوه [[my notes.bak]] مش فاصل.
- [[-r]]: لو مفيش ملفات متشغّلش [[rm]] خالص (آخر سطر: كود 0 ومفيش [[missing operand]]).
- نفس الأمر بالظبط للمعاينة والمسح، الفرق الأمر الأخير بس: كده المسح مستحيل يمسح حاجة مشفتهاش.

**ليه الملف اللي بيبدأ بشرطة نجح:** [[find]] بيطبع المسار كامل [[proj/-x.tmp]]، فمبيبدأش بـ [[-]]. اتجرّب الطريق الغلط جوه الفولدر: [[ls | grep tmp | xargs rm]] طلّع [[rm: invalid option -- 'x']] وكود 123، لأن [[ls]] طبع [[-x.tmp]] لوحده و [[rm]] افتكره flag.

**الغلطة الشائعة:** [[find proj -name "*.tmp" -o -name "*.bak" -delete]] من غير أقواس: [[-delete]] بيتربط بالشرط التاني بس، فالـ tmp مش هتتمسح.` },
        { lvl: 'كبير', t: R`سكربت باك أب بتاريخ ولوج`, what: R`[[backup.sh SRC DEST]]: أوله [[set -euo pipefail]]. لو [[SRC]] مش فولدر ([[test -d]]) بيطبع على stderr ([[>&2]]) ويخرج بـ 1. بيعمل [[mkdir -p "$DEST"]] وبينسخ بـ [[cp -r]] لفولدر اسمه [[$(date +%F-%H%M%S)]]، وكل سطر من شغله (والأخطاء) بيروح لـ [[backup.log]] بـ [[>> backup.log 2>&1]]. وفي الآخر بيمسح النسخ الأقدم من ٧ أيام بـ [[find "$DEST" -mindepth 1 -maxdepth 1 -type d -mtime +7 -print0 | xargs -0 -r rm -rf]]، وبيطبع عدد النسخ اللي فاضلة. بيجمع الوحدة دي مع «ملفات وفولدرات» و «البحث».`, done: R`تشغيلتين ورا بعض بيعملوا فولدرين بتاريخين مختلفين، و [[backup.log]] فيه سطور التشغيلتين. [[bash backup.sh /nope /tmp/b]] بيطلّع الرسالة و [[echo $?]] بـ 1 ومبيعملش فولدر. فولدر قديم عملته بـ [[touch -d "10 days ago"]] اتمسح، والجديد فضل. ولما مفيش حاجة قديمة السكربت مبيقعش.`, ext: R`زوّد خيار [[--dry-run]] يطبع اللي هيتمسح بس، ولما توصل لـ [[tar]] خلّي كل نسخة ملف واحد مضغوط، ولما توصل لـ cron شغّله كل ليلة.`, sol: R`**هتشوف إيه:** كل تشغيلة بتعمل فولدر باسم التاريخ والوقت، و [[backup.log]] فيه سطور كل التشغيلات، والمصدر الغلط بيتقفل برسالة وكود 1، والنسخة الأقدم من ٧ أيام بتتمسح.

~~~bash backup.sh
#!/usr/bin/env bash
# backup.sh SRC DEST: نسخة بتاريخ ولوج، ومسح النسخ الأقدم من ٧ أيام
set -euo pipefail
src="$__{1:?usage: backup.sh SRC DEST}"
dest="$__{2:?usage: backup.sh SRC DEST}"
log="backup.log"

if ! test -d "$src"; then
  echo "backup: '$src' مش فولدر" >&2
  exit 1
fi

mkdir -p "$dest"
name="$dest/$(date +%F-%H%M%S)"
if test -e "$name"; then
  echo "backup: '$name' موجود (تشغيلتين في نفس الثانية)" >&2
  exit 1
fi
{
  echo "$(date '+%F %T') start $src -> $name"
  cp -r "$src" "$name"
  echo "$(date '+%F %T') copied $(find "$name" -type f | wc -l) files"
  find "$dest" -mindepth 1 -maxdepth 1 -type d -mtime +7 -print0 | xargs -0 -r rm -rf
  echo "$(date '+%F %T') done"
} >> "$log" 2>&1

echo "النسخ الموجودة: $(find "$dest" -mindepth 1 -maxdepth 1 -type d | wc -l)"
~~~

~~~text الناتج
$ bash backup.sh site bk
النسخ الموجودة: 1
$ bash backup.sh site bk
النسخ الموجودة: 2
$ ls bk
2026-12-23-101332
2026-12-23-101333
$ cat backup.log
2026-12-23 10:13:32 start site -> bk/2026-12-23-101332
2026-12-23 10:13:32 copied 2 files
2026-12-23 10:13:32 done
2026-12-23 10:13:33 start site -> bk/2026-12-23-101333
2026-12-23 10:13:33 copied 2 files
2026-12-23 10:13:33 done
$ bash backup.sh /nope /tmp/b; echo $?
backup: '/nope' مش فولدر
1
$ ls -d /tmp/b
ls: cannot access '/tmp/b': No such file or directory
$ mkdir bk/2026-12-01-000000; touch -d "10 days ago" bk/2026-12-01-000000
$ bash backup.sh site bk
النسخ الموجودة: 3
$ ls bk
2026-12-23-101332
2026-12-23-101333
2026-12-23-101334
$ bash backup.sh; echo $?
backup.sh: line 4: 1: usage: backup.sh SRC DEST
1
$ bash backup.sh site bk & bash backup.sh site bk; wait
backup: 'bk/2026-12-23-101334' موجود (تشغيلتين في نفس الثانية)
backup: 'bk/2026-12-23-101334' موجود (تشغيلتين في نفس الثانية)
~~~

و [[shellcheck backup.sh]] مطلّعش ولا ملاحظة.

**كل حتة بتعمل إيه:**
- [[$__{1:?...}]]: من غير arguments السكربت يقف برسالة الاستخدام وكود 1.
- [[test -d]] قبل أي حاجة، والرسالة بـ [[>&2]]: بتظهر حتى لو حد حوّل الناتج لملف، ومفيش فولدر اتعمل.
- [[$(date +%F-%H%M%S)]]: الاسم بيترتب بالوقت، ومفيهوش [[:]] (ممنوعة في ويندوز).
- [[{ ...; } >> "$log" 2>&1]]: كل سطور الشغل وأخطاء [[cp]] لملف اللوج بتحويل واحد بدل ما تكتبه على كل سطر.
- [[-mindepth 1 -maxdepth 1]]: الفولدرات اللي جوه [[$dest]] مباشرة بس، مش [[$dest]] نفسه ولا اللي جوه النسخ. و [[-mtime +7]] الأقدم من ٧ أيام. و [[-r]] عشان لما مفيش قديم [[rm]] ميتشغّلش ([[set -e]] كان هيوقف السكربت على [[missing operand]]).

**فخ اتلقى في التجربة (اتجرّب):** من غير شرط [[test -e "$name"]]، تشغيلتين في نفس الثانية ادّوا نفس الاسم، و [[cp -r site bk/2026-12-23-100618]] التانية لقت الفولدر موجود فنسخت **جواه**: [[bk/2026-12-23-100618/site/index.html]] جنب [[bk/2026-12-23-100618/index.html]]. الشرط [[test -e]] بيرفض بدل ما يخلط: آخر أمر فوق شغّل نسختين مع بعض في نفس الثانية اللي فيها نسخة موجودة، والاتنين اترفضوا برسالة.

**الغلطة الشائعة:** [[find "$dest" -mtime +7 ... | xargs rm -rf]] من غير [[-mindepth 1]]: لو فولدر [[$dest]] نفسه قديم هيتمسح بكل النسخ اللي جواه.` },
        { lvl: 'فكرة', t: R`سؤال يومي في سطر واحد`, what: R`فكّر في سؤال بتسأله كل يوم وبتجاوبه بالماوس (كام ملف اتغيّر النهارده؟ أكبر فولدر في التحميلات؟ كام error في لوج السيرفر؟)، وجاوبه بـ pipeline واحد. انت اللي بتختار السؤال.`, done: R`عندك ٣ أسئلة ولكل واحد سطر واحد بيجاوبه، وكل سطر اتجرّب على داتا حقيقية وناتجه رقم أو لستة قصيرة، ومفيش ولا رسالة error على الشاشة.`, ext: R`لما توصل للـ aliases والـ functions، خلّي كل سؤال أمر باسم قصير، ولما توصل لـ [[watch]] خلّي واحد منهم يتحدّث لوحده كل دقيقة.`, sol: R`**نسخة نموذجية (٣ أسئلة، سطر لكل واحد):**

~~~bash
# كام ملف اتغيّر النهارده في التحميلات؟
find dl -type f -newermt "$(date +%F)" | wc -l
# أكبر حاجة في التحميلات؟
du -sh dl/* | sort -h | tail -n 1
# كام error 500 في لوج السيرفر؟
grep -c " 500 " access.log
~~~

~~~text الناتج (فولدر dl تجريبي فيه ملف من ٣ أيام وملفين النهارده، و access.log فيه سطر 500)
2
2.9M	dl/a
1
~~~

**ليه كده:** [[-newermt "$(date +%F)"]] = اتعدّل بعد منتصف ليل النهارده (أدق من [[-mtime -1]] اللي معناها «آخر ٢٤ ساعة»). [[du -sh]] حجم كل حاجة، و [[sort -h]] بيفهم [[K]] و [[M]] و [[G]]. و [[grep -c]] رقم واحد.

**الغلطة الشائعة:** تجرّب [[du]] على ملفات معمولة بـ [[truncate]]: دي sparse و [[du]] بيقول 0 (اتشاف في التجربة)، فاعمل ملفات التجربة بـ [[head -c 3000000 /dev/zero > f]].` },
      ],
      items: [
        {
          cmd: "|",
          title: "وصّل خرج أمر بدخل أمر تاني",
          desc: R`العلامة [[|]] اسمها pipe (ماسورة): بتوصّل ناتج الأمر اللي على شمالها بدخل الأمر اللي على يمينها، بدل ما الناتج يروح للشاشة. [[ls -la | grep env]] معناها: اعرض كل الملفات، وابعت اللستة لـ [[grep]] يسيب بس السطور اللي فيها env.

الفكرة إن كل أداة بتعمل حاجة واحدة، وبالـ pipe بتركّبهم: [[ls]] يعرض، و [[grep]] يفلتر، و [[sort]] يرتب، و [[wc -l]] يعد. وتقدر تعمل سلسلة طويلة: [[history | grep git | tail -5]]. و [[ps aux]] و [[history]] ليهم دروس تحت.

الـ pipe بيوصّل الناتج العادي بس، ورسايل الأخطاء بتفضل تطلع على الشاشة (درس [[2>&1]]). وفيه أوامر زي [[rm]] مش بتقرا من الـ pipe أصلًا، ودي ليها [[xargs]].`,
          example: R`ls -la | grep env
history | grep docker
ps aux | grep node`,
          try: "اعرض آخر أوامر استخدمت فيها git بـ [[history | grep git | tail -5]].",
          ref: [
            { t: R`Bash manual: Pipelines`, url: "https://www.gnu.org/software/bash/manual/bash.html#Pipelines" },
            { t: R`mkfifo(1)`, url: "https://man7.org/linux/man-pages/man1/mkfifo.1.html" },
            { t: R`yes(1)`, url: "https://man7.org/linux/man-pages/man1/yes.1.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** [[history | grep git | tail -5]].`, done: R`طلع ٥ سطور على الأكتر، وكل واحد فيه [[git]] وجنبه رقمه في الـ history، والأرقام طالعة لتحت (آخر واحد هو أحدث أمر).`, sol: R`~~~bash
history | grep git | tail -5
~~~

~~~text الناتج (shell تفاعلي بـ history فيه 14 أمر تجربة)
    7  git push
    9  git log --oneline
   11  git pull
   14  git status
   15  history | grep git | tail -5
~~~

**ليه كده:** [[history]] بيطبع كل أمر برقمه، و [[grep git]] بيسيب السطور اللي فيها git، و [[tail -5]] آخر ٥ = الأحدث. والأرقام طالعة لأن الأحدث تحت. ولاحظ آخر سطر: الأمر اللي لسه كاتبه نفسه دخل الـ history قبل ما يتنفذ، وفيه كلمة git فطلع.

**الغلطة الشائعة:** تشغّل [[history]] جوه سكربت فيطلع فاضي: الـ history بتاع الشيل التفاعلي بس. (في الـ lab اتشغّل بـ [[bash -i]] عشان كده.)` },
            { lvl: 'تطبيق', t: R`**مسألة:** ملف إعدادات [[app.conf]] فيه سطرين تعليق بيبدأوا بـ [[#]] وسطر فاضي وسطرين إعدادات. عدّ الإعدادات الحقيقية بس: [[grep -v '^#' app.conf | grep -v '^$' | wc -l]].`, done: R`طبع 2. وكل [[grep -v]] شال نوع: الأول التعليقات والتاني السطور الفاضية، وكل أمر في السلسلة شغال على ناتج اللي قبله.`, sol: R`~~~bash
printf '# app config\n# port\n\nPORT=3000\nHOST=0.0.0.0\n' > app.conf
grep -v '^#' app.conf | grep -v '^$' | wc -l
grep -v '^#' app.conf
~~~

~~~text الناتج
2

PORT=3000
HOST=0.0.0.0
~~~

**ليه كده:** [[^#]] = سطر **بيبدأ** بـ [[#]]، و [[^$]] = سطر مفيهوش حاجة بين أوله وآخره (فاضي). و [[-v]] بيعكس: يسيب اللي **مش** مطابق. الأمر التاني لوحده بيوريك الحلقة الأولى: التعليقات راحت بس السطر الفاضي لسه موجود، والحلقة التانية هي اللي شالته.

**بأمر grep واحد:** [[grep -v -e '^#' -e '^$' app.conf | wc -l]] طبع 2 برضه ([[-e]] أكتر من pattern).

**الغلطة الشائعة:** [[grep -v '#']] من غير [[^]]: هيشيل كمان أي إعداد فيه [[#]] في نصه زي [[COLOR=#fff]].` },
            { lvl: 'تطبيق', t: R`**ابني:** اعمل «أكتر ٥ أوامر بتكتبها» من الـ history بسلسلة pipes: خد اسم الأمر بس من كل سطر، ورتّب، وعدّ، ورتّب بالعدد، وخد أول ٥.`, done: R`[[history | awk '{print $2}' | sort | uniq -c | sort -rn | head -5]] طبع ٥ سطور، كل سطر عدد واسم أمر، والأعداد نازلة من فوق لتحت. وكل حلقة في السلسلة تقدر تشيلها وتشوف ناتجها لوحدها لو حاجة طلعت غلط.`, sol: R`~~~bash
history | awk '{print $2}' | sort | uniq -c | sort -rn | head -5
~~~

~~~text الناتج (نفس الـ history التجريبي)
      7 git
      4 ls
      2 history
      2 cd
      1 docker
~~~

**كل حلقة:** [[awk '{print $2}']] الكلمة التانية (الأولى رقم السطر) = اسم الأمر. [[sort]] يجمع المتشابه جنب بعض، و [[uniq -c]] يعد كل مجموعة (لازم يكون مترتب: uniq بيقارن كل سطر باللي قبله بس). [[sort -rn]] بالعدد من الأكبر، و [[head -5]] أول ٥.

**الغلطة الشائعة:** تنسى أول [[sort]]: [[uniq -c]] هيعد [[git]] كذا مرة متفرقة بدل رقم واحد. وعشان تلاقي الغلط: شيل آخر حلقة وشغّل، وبعدين اللي قبلها، لحد ما الناتج يبقى غريب.` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** [[grep x nofile | wc -l; echo $?]]، وبعدين [[set -o pipefail]] ونفس السطر تاني.`, done: R`الأولى طبعت رسالة [[No such file or directory]] و [[0]] و [[$?]] بـ 0: الـ pipe بياخد كود آخر أمر بس ([[wc]] نجح) فالغلطة استخبّت. بعد [[pipefail]] [[$?]] بقى 2 (كود [[grep]]). عشان كده السكربتات بتبدأ بـ [[set -o pipefail]].`, sol: R`~~~bash
grep x nofile | wc -l; echo $?
set -o pipefail
grep x nofile | wc -l; echo $?
~~~

~~~text الناتج
grep: nofile: No such file or directory
0
0
grep: nofile: No such file or directory
0
2
~~~

**ليه كده:** كود الـ pipeline = كود **آخر** أمر فيه. [[wc]] عدّ صفر سطور بنجاح فالكود 0، والفشل بتاع [[grep]] استخبّى. مع [[pipefail]] الكود بقى كود آخر أمر **فشل** في السلسلة: 2 من [[grep]].

**الغلطة الشائعة:** سكربت بيعمل [[curl ... | tar x]] من غير [[pipefail]]: لو [[curl]] فشل، [[tar]] ممكن يرجّع 0 والسكربت يكمّل كأن التحميل نجح.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** [[time (seq 100000000 | head -1)]]: [[seq]] كان المفروض يطبع ١٠٠ مليون رقم. قيس الوقت، وبعدين [[seq 100000000 | head -1; echo "$__{PIPESTATUS[@]}"]]، وبعدين نفس السطر بعد [[set -o pipefail]] و [[echo $?]].`, done: R`الوقت حوالي [[0m0.001s]] في Docker: أول ما [[head]] خد سطر وقفل، [[seq]] اتقفل بإشارة SIGPIPE. [[PIPESTATUS]] طبع [[141 0]] (128 + 13 رقم SIGPIPE)، ومع [[pipefail]] [[$?]] بقى 141: سكربت فيه [[set -o pipefail]] و [[| head]] ممكن يعتبر نفسه فشل وهو ماشي صح.`, sol: R`~~~bash
time (seq 100000000 | head -1)
seq 100000000 | head -1; echo "$__{PIPESTATUS[@]}"
set -o pipefail
seq 100000000 | head -1; echo $?
~~~

~~~text الناتج
1
real	0m0.001s
1
141 0
1
141
~~~

**ليه كده:** [[head]] قرا سطر واحد وخرج، فالـ pipe اتقفل من ناحية القراية. أول ما [[seq]] حاول يكتب تاني، الكرنل بعتله SIGPIPE (رقم 13) فمات على طول: 128 + 13 = 141. [[PIPESTATUS]] array فيها كود كل أمر في آخر pipeline بالترتيب.

**الغلطة الشائعة:** تحط [[set -o pipefail]] وتستخدم [[| head]] وتعتبر 141 فشل. الحل لو محتاج: اقرا [[PIPESTATUS]] وتجاهل 141، أو خلّي الأمر الأول ميطبعش كتير أصلًا.` },
          ],
          deep: {
            why: "في لينكس فيه فلسفة: كل أداة تعمل حاجة واحدة بس، وتعملها كويس. [[ls]] يعرض، و [[grep]] يفلتر، و [[sort]] يرتب، و [[wc]] يعد. بس المشاكل الحقيقية محتاجة الحاجات دي مع بعض، والـ pipe هو اللي بيوصّلهم ببعض.",
            how: R`أي برنامج ليه «مدخل» بيقرا منه و«مخرج» بيكتب فيه. العادي إن المخرج بيروح على الشاشة، والمدخل جاي من الكيبورد.

لما تكتب [[ls | grep env]]، الشيل بيعمل حاجة ذكية: بيشغّل البرنامجين في نفس الوقت، ويوصّل مخرج [[ls]] بمدخل [[grep]] مباشرة. يعني [[ls]] بيكتب، وبدل ما الكلام يروح للشاشة يروح لـ [[grep]]، و [[grep]] بيقرا منه كأنك انت اللي بتكتبله.

والبيانات بتعدّي على شكل تيار، مش بتتخزن كلها الأول. عشان كده تقدر تعمل pipe لملف ١٠ جيجا من غير ما الرام تتملى: كل حتة بتعدّي وتتعالج وتتنسي.

ومعلومة مهمة: رسايل الأخطاء بتطلع من قناة تانية (هنشرحها في [[2>&1]])، فمش بتعدّي في الـ pipe، وبتفضل ظاهرة على الشاشة.`,
            when: "كل ما تحتاج تفلتر أو تعد أو ترتب ناتج أمر. [[ps aux | grep node]] تلاقي برنامج. [[history | grep docker]] تلاقي أمر قديم. [[cat access.log | wc -l]] عدد الزيارات.",
            mistakes: "إنك تحاول تعمل pipe لأمر مش بيقرا من المدخل أصلًا، زي [[ls | rm]]. [[rm]] بياخد أسامي الملفات كـ arguments مش من المدخل، فمش هيعمل حاجة. ده اللي [[xargs]] بيحله (تحت). وإنك تفتكر إن الـ pipe بيفلتر الأخطاء كمان."
          },
          teach: R`## الـ pipe بيخلي ناتج أمر يبقى دخل الأمر اللي بعده

كل سطر في المثال نفس الشكل: **أمر بيطلّع كتير** [[|]] **[[grep]] بيسيب اللي يهمك**. بنقرا السطر من الشمال لليمين، والبيانات بتمشي في نفس الاتجاه. اتشغّلوا على أوبونتو 24.04 جوه Docker كيوزر [[ali]].

---

## ١. [[ls -la | grep env]]

### الخطوة ١: [[ls -la]]

بيطلّع سطر لكل ملف. بس بدل ما يروحوا للشاشة، رايحين للماسورة.

### الخطوة ٢: [[| grep env]]

[[grep]] بيقرا السطور دي كأنها ملف، ويسيب اللي فيها [[env]]:

~~~text الناتج
-rw-rw-r--  1 ali ali   54 Oct  6 07:55 .env
-rw-rw-r--  1 ali ali   18 Oct  6 07:54 .env.example
~~~

لاحظ إن grep مكتوبله ملف بعده: لما مفيش ملف، بيقرا من الـ pipe.

---

## ٢. [[history | grep docker]]

[[history]] بيطبع الأوامر اللي كتبتها قبل كده، كل واحد برقمه. جربنا على history فيه ٦ أوامر:

~~~text الناتج
    2  docker ps
    5  docker compose up -d
~~~

الرقم على الشمال هو رقم الأمر في الـ history.

---

## ٣. [[ps aux | grep node]]

[[ps aux]] بيطبع كل البرامج الشغالة (ليه درس في قسم العمليات). مكانش عندنا node، فجربنا نفس الفكرة على برنامج [[sleep]]:

~~~text ps aux | grep sleep
root         1  0.0  0.0   2700  1408 ?        Ss   07:54   0:00 sleep 7200
ali       2937  0.0  0.0   3128  1792 ?        S    07:55   0:00 sleep 300
ali       2941  0.0  0.0   3960  1920 ?        S    07:55   0:00 grep sleep
~~~

آخر سطر مفاجأة: [[grep sleep]] نفسه! لأن الاتنين بيشتغلوا في نفس اللحظة، فـ grep شاف نفسه في اللستة وهو فيها كلمة sleep. ده طبيعي، تجاهله.

---

## سلسلة أطول

تقدر تحط كذا pipe ورا بعض، والبيانات بتعدّي على كل واحد:

~~~bash
history | grep git | tail -5
~~~

~~~text الناتج
    1  git status
    4  git log --oneline
    6  git push
~~~

[[history]] كل حاجة، [[grep git]] اللي فيها git، و [[tail -5]] آخر ٥ منهم (كانوا ٣ بس).

| الأمر | بيطلّع | اللي بعد الـ pipe |
|---|---|---|
| [[ls -la]] | الملفات | [[grep env]] |
| [[history]] | الأوامر القديمة | [[grep docker]] |
| [[ps aux]] | البرامج الشغالة | [[grep node]] |

> على الماك الـ pipe نفسه بالظبط. الفرق في [[history]] بتاعة zsh: لوحدها بتعرض آخر ١٦ أمر بس، و [[history 1]] بتعرض كله (من الـ docs بتاعة zsh).

## [[|&]] و [[yes]] و [[mkfifo]] و [[/dev/stdin]]

~~~text اتشغّل فعلًا: تشغيلة واحدة لجداول الوحدة دي (container أوبونتو 24.04، bash 5.2 و coreutils 9.4 و findutils 4.9، كيوزر ali)
ali@lab:~/x$ ls nofile /etc/hostname | wc -l
ls: cannot access 'nofile': No such file or directory
1
ali@lab:~/x$ ls nofile /etc/hostname |& wc -l
2
ali@lab:~/x$ yes | head -3; yes ok | head -2
y
y
y
ok
ok
ali@lab:~/x$ printf "a\nb\n" > f.txt; cp f.txt g.txt; yes | cp -i f.txt g.txt; rc=$?; echo; echo "exit=$rc"
cp: overwrite 'g.txt'?
exit=0
ali@lab:~/x$ echo hi | cat /dev/stdin; echo err > /dev/stderr; echo err >&2
hi
/tmp/lab.sh: line 1: /dev/stderr: Permission denied
err
ali@lab:~/x$ ls -l /dev/stdin /dev/stdout /dev/stderr | awk "{print \$9, \$10, \$11}"
/dev/stderr -> /proc/self/fd/2
/dev/stdin -> /proc/self/fd/0
/dev/stdout -> /proc/self/fd/1
ali@lab:~/x$ mkfifo pipe1; ls -l pipe1 | cut -c1-10
prw-rw-r--
ali@lab:~/x$ (sleep 0.5; echo "from writer" > pipe1) & cat pipe1; wait
from writer
ali@lab:~/x$ diff <(echo a) <(echo b); echo <(true)
1c1
< a
---
> b
/dev/fd/63
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[ls nofile /etc/hostname \|& wc -l]] | [[\|&]] = الخرج **والأخطاء** يدخلوا الـ pipe (اختصار [[2>&1 \|]]). بالـ [[\|]] العادي الخطأ طلع على الشاشة و wc عدّ سطر واحد؛ بـ [[\|&]] عدّ الاتنين |
| [[yes \| head -3]] | [[yes]] بيطبع [[y]] (أو أي كلمة تديهاله) للأبد، لحد ما اللي بعده يقفل الـ pipe |
| [[yes \| cp -i f.txt g.txt]] | يرد «أيوه» على أي سؤال: [[cp -i]] سأل [[overwrite?]] وyes رد فاستبدل الملف وخرج بـ 0. خطر لو مش عارف الأمر هيسأل على إيه؛ الأحسن flag زي [[-f]] أو [[-y]] لو البرنامج عنده |
| [[cat /dev/stdin]] | [[/dev/stdin]] و [[/dev/stdout]] و [[/dev/stderr]] أسماء ملفات للـ fd 0 و 1 و 2 ([[ls -l]] بيّن إنهم links لـ [[/proc/self/fd/N]]). مفيدة لبرنامج عايز «اسم ملف» وإنت معاك pipe |
| [[echo err > /dev/stderr]] | فشل بـ [[Permission denied]]: الـ stderr هنا جاي من root (اتفتح قبل [[su - ali]])، وفتح [[/dev/stderr]] من جديد بيتطلب صلاحية على الملف ده. [[>&2]] بينسخ الـ fd المفتوح أصلًا فاشتغل. في السكربتات استخدم [[>&2]] دايمًا |
| [[mkfifo pipe1]] | named pipe: ملف نوعه [[p]] في أول [[ls -l]]. اللي يكتب فيه بيستنى لحد ما حد يقرا، والعكس: زي [[\|]] بس بين بروسيسين مش في نفس السطر أو اتشغّلوا في وقت مختلف |
| [[diff <(echo a) <(echo b)]] | process substitution: كل [[<( )]] بيبقى ملف زي [[/dev/fd/63]] فيه خرج الأمر، فأوامر بتاخد «ملفين» زي diff تاخد خرج أمرين |

## الخلاصة

[[أ | ب]] = ناتج أ بيبقى دخل ب. الأخطاء مش بتعدّي في الـ pipe، بتفضل على الشاشة.`,
          lines: [
            "اعرض كل الملفات، وسيب بس اللي فيها كلمة env.",
            "اعرض كل الأوامر اللي كتبتها قبل كده، وسيب بس اللي فيها docker.",
            "اعرض كل البرامج الشغالة، وسيب بس اللي فيها node."
          ],
          sol: R`هيطلعلك لحد 5 سطور، كل واحد رقمه في الـ history والأمر، زي [[  512  git status]]. وغالبًا آخر سطر هيبقى الأمر نفسه اللي لسه كاتبه ([[history | grep git | tail -5]])، لأن فيه كلمة git، والأمر بيتسجّل في الـ history قبل ما يتنفّذ.

لو مطلعش حاجة يبقى مكتبتش git في الترمنال ده ولا اتحفظ في [[~/.bash_history]]. ولو عايز تشيل سطر الأمر نفسه: [[history | grep git | grep -v history | tail -5]]. وعلى zsh في الماك [[history]] لوحدها بتعرض آخر 16 بس، فاكتب [[history 1 | grep git | tail -5]].`
        },
        {
          cmd: "> و >>",
          title: "اكتب الناتج في ملف",
          desc: R`[[>]] بيوجّه ناتج الأمر لملف بدل الشاشة. لو الملف مش موجود بيتعمل، ولو موجود بيتفضّى ويتكتب من الأول. [[>>]] نفس الحاجة بس بيضيف في آخر الملف من غير ما يمسح اللي فيه.

[[echo]] بيطبع الكلام اللي بعده، فـ [[echo "PORT=3000" > .env]] بيعمل .env فيه سطر واحد، و [[echo "NODE_ENV=development" >> .env]] بيضيف سطر تاني تحته. وأي أمر ينفع: [[ls -la > files.txt]] بيحفظ لستة الملفات في ملف.

التحذير الكبير: [[>]] بدل [[>>]] بتمسح الملف كله، ودي غلطة بتحصل للمحترفين. ومتقراش من ملف وتكتب فيه بـ [[>]] في نفس الأمر ([[sort data.txt > data.txt]])، لأن الشيل بيفضّيه قبل ما الأمر يقراه.`,
          example: R`echo "PORT=3000" > .env
echo "NODE_ENV=development" >> .env
ls -la > files.txt`,
          try: "اعمل .env بسطرين بالطريقتين، وبعدين جرب [[>]] تاني ولاحظ السطر القديم راح.",
          ref: [
            { t: R`Bash manual: Redirections`, url: "https://www.gnu.org/software/bash/manual/bash.html#Redirections" },
          ],
          pre: [
            { to: "bash/|", why: R`التوجيه والـ pipe بيكمّلوا بعض` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[echo "PORT=3000" > .env]] و [[echo "DEBUG=true" >> .env]] و [[cat .env]]، وبعدين [[echo "PORT=4000" > .env]] و [[cat .env]] تاني.`, done: R`أول [[cat]] فيه سطرين، والتاني فيه سطر واحد بس [[PORT=4000]]: [[>]] فضّى الملف قبل ما يكتب.`, sol: R`~~~bash
echo "PORT=3000" > .env
echo "DEBUG=true" >> .env
cat .env
echo "PORT=4000" > .env
cat .env
~~~

~~~text الناتج
PORT=3000
DEBUG=true
PORT=4000
~~~

**ليه كده:** [[>]] بيفتح الملف ويفضّيه (أو يعمله) قبل الكتابة، و [[>>]] بيفتحه ويكتب في آخره. فآخر [[>]] مسح السطرين وكتب سطر واحد.

**الغلطة الشائعة:** تستخدم [[>]] وانت قصدك تضيف إعداد لـ [[.env]] موجود: كل الإعدادات القديمة بتروح من غير أي رسالة.` },
            { lvl: 'تطبيق', t: R`**ابني:** سجل نشر: ٣ مرات [[echo "deployed v1" >> deploy.log]] (غيّر الرقم كل مرة)، وبعدين [[wc -l deploy.log]] و [[tail -n 1 deploy.log]].`, done: R`[[wc -l]] بيطبع 3، وآخر سطر هو آخر نشر عملته: [[>>]] بيضيف تحت ومبيمسحش القديم.`, sol: R`~~~bash
for v in 1 2 3; do echo "deployed v$v" >> deploy.log; done
wc -l deploy.log
tail -n 1 deploy.log
~~~

~~~text الناتج
3 deploy.log
deployed v3
~~~

**ليه كده:** كل [[>>]] بيضيف سطر تحت اللي قبله، فبعد ٣ مرات فيه ٣ سطور، والأحدث تحت ([[tail -n 1]]). اللوب هنا اختصار للتلات أوامر اللي في التمرين.

**الغلطة الشائعة:** سطر من غير تاريخ مش مفيد في لوج نشر. الأحسن [[echo "$(date '+%F %T') deployed v3" >> deploy.log]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[names.txt]] فيه [[b]] و [[a]] و [[c]]. عايز ترتّبه في مكانه: [[sort names.txt > names.txt]] و [[wc -l names.txt]]. صلّحه.`, done: R`[[wc -l]] طبع [[0 names.txt]]: الشيل فضّى الملف بـ [[>]] قبل ما [[sort]] يقراه. الصح [[sort -o names.txt names.txt]] (sort بيقرا كله الأول وبعدين يكتب)، و [[cat names.txt]] بعدها طبع [[a]] و [[b]] و [[c]]. ولأي أمر تاني: اكتب في ملف مؤقت وبعدين [[mv]].`, sol: R`~~~bash
printf 'b\na\nc\n' > names.txt
sort names.txt > names.txt
wc -l names.txt
printf 'b\na\nc\n' > names.txt
sort -o names.txt names.txt
cat names.txt
~~~

~~~text الناتج
0 names.txt
a
b
c
~~~

**ليه حصل كده:** الشيل بيجهّز التوجيه **قبل** ما يشغّل الأمر: [[> names.txt]] فضّى الملف، وبعدين [[sort]] قرا ملف فاضي. [[-o]] حاجة خاصة بـ [[sort]]: بيقرا الملف كله في الذاكرة الأول وبعدين يكتب.

**لأي أمر تاني (اتجرّب):** [[sort n2.txt > n2.tmp && mv n2.tmp n2.txt]] طلّع [[a b c]] برضه. و [[&&]] مهم: لو الأمر فشل الأصل ميتمسحش.

**الغلطة الشائعة:** [[grep -v x f.txt > f.txt]] ونفس الحكاية مع أي أمر: الملف بيتفضّى. وأوامر زي [[sed -i]] بتعمل حكاية الملف المؤقت دي من جوه.` },
            { lvl: 'تحدي', t: R`**محاكاة:** احمي نفسك من [[>]] بالغلط: [[set -o noclobber]]، وبعدين [[echo x > .env]] و [[echo $?]]، وبعدين [[echo x >| .env]]. وفي الآخر [[set +o noclobber]].`, done: R`[[echo x > .env]] اترفض بـ [[cannot overwrite existing file]] و [[$?]] بـ 1 والملف زي ما هو، و [[>|]] كتب فوقه عن قصد. و [[>>]] شغال عادي مع [[noclobber]] لأنه مبيمسحش.`, sol: R`~~~bash
echo old > .env
set -o noclobber
echo x > .env; echo $?
cat .env
echo x >| .env; cat .env
echo y >> .env; cat .env
set +o noclobber
~~~

~~~text الناتج
bash: .env: cannot overwrite existing file
1
old
x
x
y
~~~

**ليه كده:** [[noclobber]] بيخلي [[>]] يرفض يكتب فوق ملف موجود (الملف فضل [[old]])، و [[>|]] هو «أيوه أنا عارف، اكتب فوقه». و [[>>]] مش ممنوع لأنه مبيمسحش حاجة.

**الغلطة الشائعة:** تحط [[set -o noclobber]] في [[.bashrc]] وتفتكر سكربتاتك بقت محمية: السكربت shell جديد مش تفاعلي ومبيقراش [[.bashrc]]. وكمان [[noclobber]] مبيمنعش [[rm]] ولا [[mv]] فوق ملف.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** اكتب الأرقام من 1 لـ 20000 في ملف بطريقتين وقيس الاتنين بـ [[time]]: [[for i in $(seq 20000); do echo $i >> o1; done]] و [[for i in $(seq 20000); do echo $i; done > o2]]، وبعدين [[cmp o1 o2]].`, done: R`[[cmp]] مطبعش حاجة (الملفين واحد)، بس في Docker الأولى خدت حوالي 0.21 ثانية والتانية 0.06، وفي Git Bash 7 ثواني مقابل 0.15: [[>>]] جوه اللوب بيفتح الملف ويقفله ٢٠ ألف مرة، والتحويل بعد [[done]] بيفتحه مرة واحدة.`, sol: R`~~~bash
time (for i in $(seq 20000); do echo $i >> o1; done)
time (for i in $(seq 20000); do echo $i; done > o2)
cmp o1 o2; echo $?
~~~

~~~text الناتج (Docker)
real	0m0.273s
real	0m0.069s
0
~~~

~~~text الناتج (Git Bash، نفس الأوامر)
real	0m8.136s
real	0m0.210s
~~~

**ليه كده:** [[>>]] جوه اللوب = فتح وقفل الملف ٢٠ ألف مرة. التحويل بعد [[done]] بيتطبق على اللوب كله، فالملف بيتفتح مرة واحدة. [[cmp]] مطبعش حاجة وكوده 0: الملفين متطابقين byte بـ byte. على ويندوز كل فتح ملف أغلى بكتير، فالفرق بقى حوالي ٤٠ مرة.

**الغلطة الشائعة:** تحط [[> o2]] جوه اللوب بدل [[>>]] عشان «تسرّع»: كل لفة هتمسح اللي قبلها والملف يفضل فيه آخر رقم بس.` },
          ],
          deep: {
            why: "ناتج الأوامر بيطلع على الشاشة ويختفي. ساعات عايز تحفظه: تقرير، أو لوج، أو تعمل ملف .env بسطر واحد.",
            how: R`[[>]] بتقول للشيل «ودّي الناتج للملف ده بدل الشاشة». لو الملف مش موجود بيتعمل، ولو موجود بيتمسح اللي فيه ويتكتب من الأول.

و [[>>]] نفس الحاجة، بس بتضيف في آخر الملف من غير ما تمسح.

وهنا تفصيلة لازم تفهمها عشان هتنقذك من كارثة: الشيل بيجهّز الملف قبل ما يشغّل الأمر. يعني لما تكتب [[sort data.txt > data.txt]]، الشيل الأول بيفتح data.txt للكتابة ويفضّيه، وبعدين يشغّل [[sort]] اللي بيقرا ملف... فاضي. النتيجة: الملف اتمسح. عمر ما تقرا من ملف وتكتب فيه بـ [[>]] في نفس الأمر. اكتب لملف تاني وبعدين انقله: [[sort data.txt > sorted.txt]].`,
            when: R`[[echo "PORT=3000" > .env]] تعمل ملف بسرعة. [[>>]] تضيف سطر لملف إعدادات أو لوج. وتحفظ ناتج أمر طويل عشان تقراه أو تبعته لحد.`,
            mistakes: "استخدام [[>]] وانت قاصد [[>>]]، فيضيع كل اللي في الملف. دي غلطة بتحصل حتى للمحترفين، عشان كده قبل ما تكتب لملف مهم اعمله نسخة. والقراية والكتابة من نفس الملف في نفس الأمر زي ما شرحنا."
          },
          teach: R`## [[>]] بيكتب الناتج في ملف من الأول، و [[>>]] بيضيف في آخره

المثال ٣ سطور ورا بعض. اتشغّلوا على أوبونتو 24.04 جوه Docker كيوزر [[ali]]، وبعد كل سطر عملنا [[cat .env]].

---

## ١. [[echo "PORT=3000" > .env]]

### الخطوة ١: الشيل بيجهّز الملف

قبل ما echo يشتغل، الشيل بيشوف [[> .env]]: يفتح [[.env]] للكتابة، ولو موجود **يفضّيه**، ولو مش موجود يعمله.

### الخطوة ٢: echo يكتب

[[echo]] بيطبع [[PORT=3000]]، بس الطباعة رايحة للملف مش للشاشة، فمش هتشوف حاجة.

~~~text cat .env
PORT=3000
~~~

## ٢. [[echo "NODE_ENV=development" >> .env]]

[[>>]] (append) بيفتح الملف ويكمّل في آخره من غير ما يفضّيه:

~~~text cat .env
PORT=3000
NODE_ENV=development
~~~

## ٣. [[ls -la > files.txt]]

أي أمر ينفع، مش echo بس. ناتج ls راح للملف، وأوله:

~~~text head -3 files.txt
total 144
drwxrwxr-x 17 ali ali 4096 Oct  6 07:55 .
drwxr-x---  3 ali ali 4096 Oct  6 07:55 ..
~~~

---

## الغلطة اللي بتمسح الملفات

### [[>]] مرة كمان بدل [[>>]]

~~~bash
echo "PORT=4000" > .env
cat .env
~~~

~~~text الناتج
PORT=4000
~~~

السطرين القدام راحوا.

### تقرا وتكتب نفس الملف

~~~bash
sort data.txt > data.txt
~~~

[[data.txt]] كان فيه ٣ سطور. بعد الأمر بقى حجمه 0 وفاضي. ليه؟ الخطوة ١ فوق: الشيل فضّى الملف **قبل** ما [[sort]] يقراه، فـ sort قرا ملف فاضي.

### الحماية: [[set -o noclobber]]

بيخلي الشيل يرفض [[>]] على ملف موجود:

~~~text الناتج
.env: cannot overwrite existing file
~~~

و [[>>]] بتفضل شغالة. وتلغيه بـ [[set +o noclobber]].

---

| العلامة | الملف مش موجود | الملف موجود |
|---|---|---|
| [[>]] | بيتعمل | بيتفضّى ويتكتب من الأول |
| [[>>]] | بيتعمل | بيتضاف في آخره |

> على الماك نفس الكلام في zsh. والفرق إن zsh بيكتب الرسالة [[zsh: file exists: .env]] لما [[noclobber]] يمنعك (من الـ docs بتاعة zsh).

## [[&>]] و [[<<<]] و [[set -C]]

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ ls nofile /etc/hostname &> both.log; cat both.log
ls: cannot access 'nofile': No such file or directory
/etc/hostname
ali@lab:~/x$ echo again &>> both.log; wc -l both.log
3 both.log
ali@lab:~/x$ wc -w <<< "one two three"
3
ali@lab:~/x$ read a b <<< "ali 30"; echo "$b"
30
ali@lab:~/x$ set -C; echo new > both.log; echo "exit=$?"
/tmp/lab.sh: line 1: both.log: cannot overwrite existing file
exit=1
ali@lab:~/x$ echo forced >| both.log; cat both.log; set +C
forced
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[ls nofile x &> both.log]] | [[&>]] = الخرج والأخطاء في نفس الملف (زي [[> f 2>&1]] بس أقصر). bash بس، مش sh |
| [[echo again &>> both.log]] | [[&>>]] نفس الفكرة بس يزوّد على الملف مايمسحهوش |
| [[wc -w <<< "one two three"]] | here string: النص ده يبقى الـ stdin بتاع الأمر، من غير [[echo ... \|]] |
| [[read a b <<< "ali 30"]] | ميزته الكبيرة مع [[read]]: [[echo "ali 30" \| read a b]] بيقرا في subshell والمتغيرات بتضيع، [[<<<]] بيقرا في الشيل نفسه فـ [[$b]] فضلت 30 |
| [[set -C]] | noclobber: [[>]] يرفض يكتب فوق ملف موجود ([[cannot overwrite existing file]]). حماية من [[>]] بالغلط بدل [[>>]]، و [[set +C]] يقفلها |
| [[echo forced >\| both.log]] | [[>\|]] = «اكتب فوقه وأنا عارف» حتى مع [[set -C]] |

## الخلاصة

[[>]] = امسح واكتب، [[>>]] = ضيف. والشيل بيجهّز الملف قبل ما الأمر يشتغل.`,
          lines: [
            "اكتب PORT=3000 في .env. [[>]] بتمسح أي حاجة كانت في الملف الأول.",
            "[[>>]] بتضيف السطر ده في آخر الملف من غير ما تمسح اللي فيه.",
            "بدل ما لستة الملفات تطلع على الشاشة، احفظها في files.txt."
          ],
          sol: R`بعد [[echo "PORT=3000" > .env]] و [[echo "NODE_ENV=development" >> .env]]، [[cat .env]] بيطبع السطرين. ولو عملت [[echo "PORT=4000" > .env]] تاني، [[cat .env]] هيطبع [[PORT=4000]] بس، والسطرين القدام راحوا.

السبب إن [[>]] بيفضّي الملف قبل ما الأمر يبدأ يكتب، و [[>>]] بيكتب في آخره. ودي نفس الغلطة اللي بتمسح .env حقيقي. لو عايز الشيل يرفض يكتب فوق ملف موجود بـ [[>]]، اعمل [[set -o noclobber]]، وساعتها هيقولك [[cannot overwrite existing file]].`
        },
        {
          cmd: "2>&1",
          title: "الأخطاء ليها قناة لوحدها",
          desc: R`كل برنامج بيطلّع كلامه على قناتين منفصلتين: الناتج العادي (رقمها 1، اسمها stdout) ورسايل الأخطاء (رقمها 2، اسمها stderr)، والاتنين بيظهروا على الشاشة فبتفتكرهم حاجة واحدة. وفيه قناة 0 للدخل (الكيبورد).

[[>]] لوحدها بتوجّه قناة 1 بس. [[2>]] بتوجّه الأخطاء بس لملف. و [[2>&1]] معناها «ابعت قناة 2 لنفس المكان اللي قناة 1 رايحاه»، فـ [[> build.log 2>&1]] بيحط الناتج والأخطاء في نفس الملف. و [[/dev/null]] ملف خاص أي حاجة تتكتب فيه بتختفي، فـ [[2>/dev/null]] بيخفي رسايل الأخطاء المزعجة زي Permission denied.

الترتيب مهم: [[> file 2>&1]] صح، و [[2>&1 > file]] الأخطاء هتفضل على الشاشة. ومتخفيش كل الأخطاء وانت مش فاهم هي إيه، لأنك بترمي الرسالة اللي كانت هتقولك المشكلة.`,
          example: R`npm run build > build.log 2>&1
ls not-here 2> errors.txt
find / -name "*.conf" 2>/dev/null`,
          try: "جرب [[ls not-here]] عادي، وبعدين [[ls not-here 2>/dev/null]] ولاحظ الـ error اختفى.",
          ref: [
            { t: R`Bash manual: Redirections`, url: "https://www.gnu.org/software/bash/manual/bash.html#Redirections" },
          ],
          pre: [
            { to: "bash/> و >>", why: R`2>&1 توجيه للأخطاء` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[ls not-here]] وبعدين [[ls not-here 2>/dev/null]] و [[echo $?]].`, done: R`الأولى طبعت [[No such file or directory]]، والتانية مطبعتش حاجة بس [[$?]] لسه 2: [[/dev/null]] بيخفي الرسالة مش الفشل.`, sol: R`~~~bash
ls not-here
ls not-here 2>/dev/null; echo $?
~~~

~~~text الناتج
ls: cannot access 'not-here': No such file or directory
2
~~~

**ليه كده:** الرسالة رايحة على الـ stderr (رقم 2)، و [[2>/dev/null]] بيوجّهه لـ «الثقب الأسود» اللي بيبلع أي حاجة. بس [[ls]] لسه فشل وكوده 2، والسكربت يقدر يعرف ده.

**الغلطة الشائعة:** تحط [[2>/dev/null]] على كل حاجة عشان «الشاشة تبقى نضيفة»، وبعدين أمر يفشل ومش عارف ليه لأن الرسالة اللي كانت هتقولك اترمت.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** افصل الناتج عن الأخطاء: [[ls . not-here > ok.txt 2> err.txt]]، وبعدين الاتنين في ملف واحد: [[ls . not-here > all.txt 2>&1]].`, done: R`[[ok.txt]] فيه لستة الفولدر بس، و [[err.txt]] فيه سطر [[cannot access 'not-here']] بس، و [[all.txt]] فيه الاتنين.`, sol: R`~~~bash
ls . not-here > ok.txt 2> err.txt
cat ok.txt
cat err.txt
ls . not-here > all.txt 2>&1
cat all.txt
~~~

~~~text الناتج
.:
err.txt
f1
f2
ok.txt
ls: cannot access 'not-here': No such file or directory
ls: cannot access 'not-here': No such file or directory
.:
all.txt
err.txt
f1
f2
ok.txt
~~~

**ليه كده:** [[>]] (يعني [[1>]]) للناتج و [[2>]] للأخطاء، كل واحد لملف. و [[2>&1]] = «ابعت 2 لنفس المكان اللي 1 رايح له دلوقتي» وهو [[all.txt]]. لاحظ إن [[ok.txt]] و [[err.txt]] ظهروا جوه اللستة: الشيل عمل الملفات **قبل** ما [[ls]] يشتغل. والـ error جه الأول في [[all.txt]] لأن [[ls]] بيطبع الأخطاء على طول والناتج في الآخر.

**الغلطة الشائعة:** تكتب [[2>1]] من غير [[&]]: ده بيعمل ملف اسمه [[1]] فيه الأخطاء.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** في [[man bash]] دوّر بـ [[/Redirecting Standard Output and Standard Error]]، ولاقي الاختصار اللي بيعمل [[> ملف 2>&1]] في رمز واحد، واختصار [[2>&1 |]]. جرّبهم: [[ls . nope &> all.txt]] و [[ls nope |& grep -c 'No such']].`, done: R`[[&>]] و [[|&]] (bash بس، مش sh). [[all.txt]] فيه لستة الفولدر وسطر الـ error مع بعض، و [[grep -c]] طبع 1 لأن الـ error عدّى في الـ pipe. نفس الناتج في Git Bash.`, sol: R`~~~bash
man bash   # ثم /Redirecting Standard Output and Standard Error
ls . nope &> all.txt
cat all.txt
ls nope |& grep -c 'No such'
sh -c 'ls nope |& grep -c x'; echo $?
~~~

~~~text من man bash (5.2)
   Redirecting Standard Output and Standard Error
       There are two formats for redirecting standard output and standard error:
              &>word
       and
              >&word
       Of the two forms, the first is preferred.  This is semantically equivalent to
              >word 2>&1
...
       If |& is used, command1's standard error, in  addition  to  its  standard
       output,  is  connected  to command2's standard input through the pipe; it is shorthand for
       2>&1 |.
~~~

~~~text الناتج
ls: cannot access 'nope': No such file or directory
.:
all.txt
f1
1
sh: 1: Syntax error: "&" unexpected
2
~~~

**ليه كده:** [[&>]] = [[> ملف 2>&1]]، و [[|&]] = [[2>&1 |]]. نفس الناتج في Git Bash. و [[sh]] على أوبونتو هو dash، ومبيعرفش [[|&]] فقال Syntax error: الاختصارات دي bash بس.

**الغلطة الشائعة:** تكتبهم في سكربت أوله [[#!/bin/sh]]. لو السكربت لازم يشتغل بـ sh، اكتب الشكل الطويل.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** فخ الترتيب: [[ls not-here 2>&1 > out.txt]] و [[cat out.txt]]. وبعدين كيوزر عادي: [[find / -name "*.conf" 2>&1 | grep -c "Permission denied"]].`, done: R`في الأول الرسالة طلعت على الشاشة و [[out.txt]] فاضي: [[2>&1]] اتنفّذ والـ stdout لسه الشاشة، و [[>]] اتنفّذ بعده. والصح [[> out.txt 2>&1]]. والتاني طبع رقم أكبر من صفر (على الأقل [[/root]]): ده كل الإزعاج اللي [[2>/dev/null]] بيشيله.`, sol: R`~~~bash
ls not-here 2>&1 > out.txt
wc -c out.txt
ls not-here > out.txt 2>&1; cat out.txt
find / -name "*.conf" 2>&1 | grep -c "Permission denied"
~~~

~~~text الناتج (يوزر عادي)
ls: cannot access 'not-here': No such file or directory
0 out.txt
ls: cannot access 'not-here': No such file or directory
6
~~~

**ليه حصل كده:** التوجيهات بتتنفذ من الشمال لليمين، وكل واحد بينسخ **المكان الحالي**. في الأول: [[2>&1]] خلّى 2 يروح للشاشة (لأن 1 كان لسه الشاشة)، وبعدين [[> out.txt]] غيّر 1 بس. فالرسالة طلعت على الشاشة والملف فاضي (0 bytes). في الصح: 1 بقى الملف الأول، وبعدين 2 اتنسخ منه.

**والتاني:** 6 مجلدات في الـ container اليوزر [[ali]] ممنوع يدخلها (منهم [[/root]])، وكل سطر منهم كان هيتلخبط مع النتايج الحقيقية لولا [[2>/dev/null]].

**الغلطة الشائعة:** تفتكر الترتيب مش مهم لأن «الاتنين فيهم نفس الرموز».` },
            { lvl: 'تحدي', t: R`**مسألة:** عايز تعدّ الأخطاء بس اللي طلعت من أمر، والناتج العادي يترمي: [[ls /etc /nope /tmp]] فيه مسار واحد غلط. اكتبها بسطر واحد من غير ملفات مؤقتة.`, done: R`[[ls /etc /nope /tmp 2>&1 >/dev/null | wc -l]] طبع 1. هنا الترتيب اللي كان فخ بقى هو الحل: [[2>&1]] الأول بيبعت الأخطاء للـ pipe، وبعدين [[>/dev/null]] بيرمي الناتج العادي بس.`, sol: R`~~~bash
ls /etc /nope /tmp 2>&1 >/dev/null | wc -l
ls /etc /nope /tmp 2>&1 >/dev/null
~~~

~~~text الناتج
1
ls: cannot access '/nope': No such file or directory
~~~

**ليه كده:** الـ pipe بيتعمل الأول، فـ 1 بيبقى الـ pipe. بعدين [[2>&1]] يخلي الأخطاء تروح للـ pipe، وبعدين [[>/dev/null]] يرمي الناتج العادي بس. فـ [[wc -l]] شايف سطر الخطأ لوحده. الأمر التاني بيوريك اللي داخل الـ pipe فعلًا.

**الغلطة الشائعة:** تقلب الترتيب ([[>/dev/null 2>&1]]) هنا: الاتنين هيترموا و [[wc]] يطبع 0.` },
          ],
          deep: {
            why: "البرنامج بيطلّع نوعين كلام: النتيجة نفسها، ورسايل الأخطاء. ولو عايز تحفظ الاتنين في لوج، أو تخفي الأخطاء المزعجة، لازم تفهم إنهم منفصلين.",
            how: R`كل برنامج في لينكس بيتفتحله ٣ قنوات أوتوماتيك، وليهم أرقام: رقم 0 هو المدخل (الكيبورد)، ورقم 1 هو المخرج العادي، ورقم 2 هو مخرج الأخطاء. والاتنين 1 و 2 بيروحوا للشاشة، فبتشوفهم مع بعض وتفتكرهم حاجة واحدة.

ليه منفصلين؟ عشان تقدر تحفظ النتيجة في ملف أو تعمل لها pipe، والأخطاء تفضل قدامك على الشاشة تنبهك.

[[>]] لوحدها معناها [[1>]]، يعني المخرج العادي بس. [[2>]] للأخطاء بس. و [[2>&1]] معناها «خلّي قناة 2 تروح نفس المكان اللي قناة 1 رايحاه دلوقتي».

وعشان «دلوقتي» دي، الترتيب مهم: [[> file 2>&1]] الأول 1 راحت للملف، وبعدين 2 راحت وراها، فالاتنين في الملف. أما [[2>&1 > file]] فـ 2 راحت للشاشة (مكان 1 وقتها)، وبعدين 1 بس راحت للملف.

و [[/dev/null]] ملف خاص: أي حاجة تتكتب فيه بتختفي.`,
            when: "المهام المجدولة (cron) لازم تحفظ النتيجة والأخطاء في لوج، وإلا مش هتعرف ليه فشلت: [[backup.sh >> backup.log 2>&1]]. ولما [[find /]] يغرقك برسايل Permission denied، تخفيها بـ [[2>/dev/null]].",
            mistakes: "الترتيب الغلط. وإنك تخفي كل الأخطاء بـ [[/dev/null]] وبعدين حاجة تفشل ومتعرفش ليه، لأنك رميت الرسالة اللي كانت هتقولك."
          },
          teach: R`## كل برنامج ليه مخرجين، والأرقام دي بتحدد كل واحد يروح فين

الفكرة: البرنامج بيكتب الناتج العادي في قناة رقم **1** (stdout، يعني standard output)، والأخطاء في قناة رقم **2** (stderr، يعني standard error). الاتنين بيروحوا للشاشة لو محدش غيّر حاجة. وفيه قناة **0** (stdin) للدخل. كل اللي تحت اتشغّل على أوبونتو 24.04 جوه Docker كيوزر [[ali]].

---

## الأول: نفرّق بينهم بعينينا

~~~bash
ls not-here
~~~

~~~text الناتج
ls: cannot access 'not-here': No such file or directory
~~~

الرسالة دي طالعة من قناة 2. والدليل: [[>]] لوحدها (اللي هي [[1>]]) مش بتمسكها:

~~~bash
ls not-here > out.txt
~~~

الرسالة لسه ظهرت على الشاشة، و [[out.txt]] حجمه 0.

---

## ١. [[npm run build > build.log 2>&1]]

نفكه بالترتيب اللي الشيل بيقراه، من الشمال لليمين:

### الخطوة ١: [[> build.log]]

قناة 1 راحت للملف.

### الخطوة ٢: [[2>&1]]

| الحتة | معناها |
|---|---|
| [[2>]] | وجّه قناة 2 |
| [[&1]] | لنفس المكان اللي قناة 1 رايحاه **دلوقتي** |

الـ [[&]] هنا معناها «ده رقم قناة مش اسم ملف». من غيرها كان هيعمل ملف اسمه [[1]].

وبما إن 1 دلوقتي رايحة لـ build.log، 2 راحت وراها. جربنا نفس الفكرة بأمرين، واحد بيطبع [[OK]] عادي وواحد بيفشل:

~~~text cat both.log
OK
ls: cannot access 'not-here': No such file or directory
~~~

الاتنين في الملف.

### لو عكست الترتيب: [[2>&1 > only.log]]

قناة 2 راحت للشاشة (مكان 1 وقتها)، وبعدين 1 بس راحت للملف. فالخطأ ظهر على الشاشة، والملف:

~~~text cat only.log
OK
~~~

---

## ٢. [[ls not-here 2> errors.txt]]

[[2>]] الأخطاء بس للملف. الشاشة فاضية، و:

~~~text cat errors.txt
ls: cannot access 'not-here': No such file or directory
~~~

## ٣. [[find / -name "*.conf" 2>/dev/null]]

[[find /]] بيدوّر في الجهاز كله، ويوزر عادي ممنوع من فولدرات كتير، فمن غير التوجيه الشاشة بتتملي بـ:

~~~text الناتج من غير 2>/dev/null
find: ‘/etc/ssl/private’: Permission denied
find: ‘/var/cache/apt/archives/partial’: Permission denied
find: ‘/var/cache/ldconfig’: Permission denied
~~~

[[/dev/null]] ملف خاص أي حاجة تتكتب فيه بتختفي. فمع [[2>/dev/null]] بيفضل الناتج المفيد بس:

~~~text الناتج (أوله)
/etc/ld.so.conf
/etc/host.conf
/etc/resolv.conf
~~~

### إخفاء الرسالة مش بيصلّح الخطأ

[[ls not-here 2>/dev/null]] مطبعش حاجة، بس [[echo $?]] بعده طلّع [[2]]: الأمر لسه فاشل.

---

| تكتب | قناة 1 (الناتج) | قناة 2 (الأخطاء) |
|---|---|---|
| [[> f]] | الملف | الشاشة |
| [[2> f]] | الشاشة | الملف |
| [[> f 2>&1]] | الملف | الملف |
| [[2>&1 > f]] | الملف | الشاشة |
| [[2>/dev/null]] | الشاشة | بتختفي |

> على الماك نفس الأرقام ونفس القواعد في zsh. و [[find /]] على الماك هيطلّع كمان [[Operation not permitted]] على فولدرات محمية بنظام الحماية بتاع Apple.

## الخلاصة

1 للناتج و 2 للأخطاء. [[> file 2>&1]] بالترتيب ده عشان الاتنين يروحوا للملف.`,
          lines: [
            "شغّل الـ build، واحفظ الناتج العادي ([[>]]) والأخطاء كمان ([[2>&1]] يعني «ابعت الأخطاء لنفس المكان») في build.log.",
            "[[2>]] الأخطاء بس تروح لملف errors.txt.",
            "دوّر في الجهاز كله، وارمي الأخطاء في [[/dev/null]] (صندوق زبالة) عشان متزحمش الشاشة."
          ],
          sol: R`[[ls not-here]] بيطبع [[ls: cannot access 'not-here': No such file or directory]]. ومع [[2>/dev/null]] مفيش ولا حرف، لأن الرسالة بتطلع على قناة stderr (رقم 2) وانت وجهتها لـ [[/dev/null]].

الـ error اختفى من الشاشة بس الأمر لسه فاشل: [[echo $?]] بعده بيقول 2 في الحالتين. والعكس: لو كتبت [[ls not-here > out.txt]]، الرسالة هتفضل تطلع على الشاشة و [[out.txt]] هيبقى فاضي، لأن [[>]] لوحده بيوجّه stdout بس.`
        },
        {
          cmd: "&& و || و ;",
          title: "اربط أوامر بشروط",
          desc: R`كل أمر لما يخلص بيرجع رقم مخفي اسمه exit code: صفر يعني نجح، وأي رقم تاني يعني فشل. العلامات دي بتربط أمرين بناءً على الرقم ده.

[[&&]] معناها «نفّذ اللي بعدي لو اللي قبلي نجح»: [[npm install && npm run build]] مش هيعمل build لو التسطيب فشل. [[||]] العكس: «نفّذ اللي بعدي لو اللي قبلي فشل»، مفيد لرسالة أو بديل. و [[;]] بتنفّذ اللي بعدها في كل الأحوال.

الفرق ده ممكن ينقذ مشروعك: [[cd /tmp/old && rm -rf *]] لو cd فشل مش هيمسح حاجة، لكن بـ [[;]] هيمسح كل اللي في الفولدر اللي انت فيه. فأي أمر خطير بعد cd، اربطه بـ [[&&]].`,
          example: R`npm install && npm run build
mkdir app || echo "already exists"
cd ~/lab; ls`,
          try: "اكتب [[mkdir app && echo done]] مرتين. في المرة التانية هيفشل ومش هيطبع done.",
          ref: [
            { t: R`Bash manual: Lists of Commands`, url: "https://www.gnu.org/software/bash/manual/bash.html#Lists" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[mkdir app && echo done]] مرتين ورا بعض.`, done: R`الأولى طبعت [[done]]، والتانية طبعت [[File exists]] بس ومطبعتش [[done]]: [[&&]] بيكمّل بس لو اللي قبله نجح.`, sol: R`~~~bash
mkdir app && echo done
mkdir app && echo done
~~~

~~~text الناتج
done
mkdir: cannot create directory 'app': File exists
~~~

**ليه كده:** [[&&]] بيشغّل اللي بعده بس لو كود اللي قبله 0. التانية [[mkdir]] فشل (كود 1) فـ [[echo]] متنفذش.

**الغلطة الشائعة:** لو عايز «اعمله لو مش موجود ومن غير error»: [[mkdir -p app && echo done]]، لأن [[-p]] بيرجّع 0 لو الفولدر موجود.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** قارن [[cd /nope && ls]] بـ [[cd /nope; ls]].`, done: R`الأول طبع error بس، والتاني طبع error وبعده لستة الفولدر اللي انت فيه: [[;]] كمّل رغم الفشل. فكّر لو مكان [[ls]] كان [[rm -rf *]]: عشان كده [[cd dir && ...]] دايمًا.`, sol: R`~~~bash
cd /nope && ls
cd /nope; ls
~~~

~~~text الناتج
bash: cd: /nope: No such file or directory
bash: cd: /nope: No such file or directory
x
y
~~~

**ليه كده:** [[;]] مجرد فاصل: بيشغّل اللي بعده مهما حصل، فـ [[ls]] اشتغل في الفولدر **الحالي** (طلع [[x]] و [[y]]). مع [[&&]] الفشل وقّف السلسلة.

**الغلطة الشائعة:** [[cd build; rm -rf *]] في سكربت. لو [[build]] مش موجود، [[rm]] هيمسح الفولدر اللي انت فيه. دايمًا [[cd build && rm -rf ./*]]، أو [[set -e]] في أول السكربت.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** توقّع الأول، وبعدين شغّل السطر ده مرتين ورا بعض في فولدر مفيهوش [[backup]]: [[test -d backup || mkdir backup && echo created]].`, done: R`طبع [[created]] في المرتين، رغم إن التانية مكانش فيه حاجة تتعمل: [[a || b && c]] بيتقري [[(a || b) && c]]، و [[test -d]] نجح فـ [[echo]] اشتغل. الصح [[test -d backup || { mkdir backup && echo created; }]]: طبع [[created]] أول مرة بس.`, sol: R`~~~bash
test -d backup || mkdir backup && echo created
test -d backup || mkdir backup && echo created
rmdir backup
test -d backup || { mkdir backup && echo created; }
test -d backup || { mkdir backup && echo created; }
~~~

~~~text الناتج
created
created
created
~~~

**ليه حصل كده:** [[&&]] و [[||]] أولويتهم واحدة وبيتقروا من الشمال: [[(test || mkdir) && echo]]. المرة التانية [[test -d]] نجح، فالجزء اللي بين القوسين كله نجح، فـ [[echo]] اشتغل. بالأقواس المعقوفة [[{ ...; }]] بقى [[echo]] مربوط بـ [[mkdir]] بس، فالتشغيلة التانية مطبعتش حاجة.

**الغلطة الشائعة:** تنسى المسافة بعد [[{]] أو الـ [[;]] قبل [[}]]: الشيل مش هيفهمها group.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** [[true && false || echo fallback]]، وفسّر ليه [[fallback]] اتطبعت رغم إن أول أمر نجح. وبعدين اكتبها بـ [[if]] بحيث [[fallback]] تطبع بس لو أول أمر فشل.`, done: R`طبع [[fallback]] لأن [[a && b || c]] بيشغّل [[c]] لو [[a]] أو [[b]] فشل، فهي مش if/else. وبـ [[if true; then false; else echo fallback; fi]] مفيش حاجة اتطبعت.`, sol: R`~~~bash
true && false || echo fallback
if true; then false; else echo fallback; fi; echo $?
~~~

~~~text الناتج
fallback
1
~~~

**ليه كده:** [[a && b || c]]: [[c]] بيشتغل لو **أي حاجة** قبل [[||]] فشلت، فـ [[false]] (b) فشل فـ [[c]] اشتغل. في [[if]] الـ [[else]] مرتبط بالشرط [[true]] بس، فمفيش [[fallback]]، وكود الـ [[if]] كله 1 (كود [[false]] اللي اتنفذ جوه [[then]]).

**الغلطة الشائعة:** [[deploy && notify_ok || rollback]]: لو [[notify_ok]] فشل (مثلًا النت قطع)، [[rollback]] هيشتغل على نسخة اتنشرت سليمة.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** لاقي في [[man bash]] الجملة اللي بتقول أولوية [[&&]] و [[||]] و [[;]] و [[&]]، واستخدمها تفسّر التمرين اللي فات. (دوّر بـ [[/Of these list operators]].)`, done: R`الجملة: [[Of these list operators, && and || have equal precedence, followed by ; and &, which have equal precedence.]] يعني [[&&]] و [[||]] أولويتهم واحدة وبيتقروا من الشمال لليمين، و [[;]] بيقسم السطر لأوامر منفصلة. (Git Bash مفيهوش [[man]]، اقراها على لينكس أو من وثائق bash أونلاين.)`, sol: R`~~~bash
man bash   # ثم /Of these list operators
~~~

~~~text من man bash (5.2، قسم Lists)
       Of these list operators, && and || have equal precedence, followed by ; and &, which  have
       equal precedence.
~~~

**ليه كده:** «equal precedence» يعني مفيش واحد أقوى من التاني، فبيتجمّعوا من الشمال لليمين: [[true && false || echo fallback]] = [[(true && false) || echo fallback]]، وده اللي فسّر التمرين اللي فات. و [[;]] أضعف منهم، فبيقسم السطر لأوامر منفصلة: [[a || b; c]] = [[(a || b)]] وبعده [[c]] لوحده.

**ملاحظة:** الـ image بتاع أوبونتو متصغّر ومفيهوش صفحات man، فالنص ده من [[man bash]] الحقيقي بعد ما اتسطّب في container مؤقت (نسخة 5.2). وفي Git Bash مفيش [[man]]؛ نفس الجملة في Bash Reference Manual قسم Lists.

**الغلطة الشائعة:** تفتكر [[&&]] أقوى من [[||]] زي الضرب والجمع في الرياضة (زي لغات تانية). في bash لأ.` },
          ],
          deep: {
            why: "كتير بتحتاج تنفّذ أوامر ورا بعض، بس بشرط: متعملش build لو التسطيب فشل، ومتمسحش حاجة لو مدخلتش الفولدر الصح.",
            how: R`كل أمر لما بيخلص بيرجع رقم مش بيتطبع، اسمه exit code. صفر معناه «نجحت»، وأي رقم تاني معناه «فشلت». الأوامر دي بتقرا الرقم ده:

[[&&]] معناها «لو اللي قبلي نجح، نفّذ اللي بعدي». [[||]] معناها «لو اللي قبلي فشل، نفّذ اللي بعدي». و [[;]] معناها «نفّذ اللي بعدي في كل الأحوال».

مثال يوضّح أهميتها: [[cd /tmp/old && rm -rf *]]. لو [[cd]] فشل (الفولدر مش موجود)، [[rm]] مش هيشتغل. قارنها بـ [[cd /tmp/old; rm -rf *]]: لو [[cd]] فشل، هتفضل في مكانك، و [[rm -rf *]] هيمسح كل حاجة في الفولدر اللي انت فيه. فرق علامة واحدة ممكن يمسح مشروعك.

وتقدر تشوف الرقم بنفسك: نفّذ أي أمر، وبعده [[echo $?]].`,
            when: R`[[npm install && npm run build]]. [[git pull && docker compose up -d]]. [[mkdir x || echo "failed"]] تطبع رسالة لو حاجة فشلت. وأي أمر مسح بعد cd: دايمًا [[&&]].`,
            mistakes: "استخدام [[;]] مع أوامر خطيرة زي ما شرحنا. وتركيبة [[a && b || c]]: ناس بيفتكروها «لو a نجح نفّذ b، وإلا c»، بس الحقيقة إن c هتتنفذ كمان لو b هو اللي فشل. للشروط الحقيقية استخدم [[if]] (في المستوى ٣)."
          },
          teach: R`## التلاتة بيربطوا أمرين، والفرق: إمتى التاني يشتغل

كل أمر لما يخلص بيرجع رقم اسمه **exit code**: [[0]] نجح، وأي رقم تاني فشل. بتشوفه بـ [[echo $?]] بعد الأمر على طول ([[$?]] متغير فيه رقم آخر أمر). كل اللي تحت اتشغّل على أوبونتو 24.04 جوه Docker كيوزر [[ali]].

---

## ١. [[npm install && npm run build]]

[[&&]] = «و لو نجح». الأمر التاني بيشتغل بس لو الأول رجع [[0]]. ده محتاج مشروع Node، فجرّبنا نفس الفكرة بـ mkdir:

~~~bash
mkdir app2 && echo done
~~~

~~~text أول مرة
done
~~~

~~~text تاني مرة
mkdir: cannot create directory ‘app2’: File exists
~~~

تاني مرة mkdir فشل ورجع [[1]]، فـ [[echo done]] متنفذش. بنفس الطريقة: لو [[npm install]] فشل، الـ build مش هيبدأ.

## ٢. [[mkdir app || echo "already exists"]]

[[||]] = «و لو فشل»:

~~~text الناتج والفولدر موجود
mkdir: cannot create directory ‘app2’: File exists
already exists
~~~

ولو mkdir نجح، الرسالة مش هتظهر.

## ٣. [[cd ~/lab; ls]]

[[;]] = «وبعدين»، من غير شرط. ls هيشتغل حتى لو cd فشل.

---

## ليه الفرق ده مهم؟

جربنا [[cd]] على فولدر مش موجود:

~~~text cd /nope ثم echo $?
cd: /nope: No such file or directory
1
~~~

| تكتب | لو cd فشل |
|---|---|
| [[cd /tmp/old && rm -rf *]] | rm مش بيشتغل. آمن |
| [[cd /tmp/old; rm -rf *]] | انت لسه في مكانك، و rm بيمسح **هنا** |

### فخ [[a && b || c]]

~~~bash
true && false || echo "C ran though A succeeded"
~~~

~~~text الناتج
C ran though A succeeded
~~~

[[true]] أمر بيرجع 0 دايمًا و [[false]] بيرجع 1 دايمًا. الأول نجح، والتاني فشل، فـ [[||]] شغّل التالت. يعني ده مش «if/else»: c بتشتغل لو أي حاجة قبلها فشلت.

---

| العلامة | التاني بيشتغل لما |
|---|---|
| [[&&]] | الأول نجح (رجع 0) |
| [[||]] | الأول فشل (رجع غير 0) |
| [[;]] | دايمًا |

> على الماك نفس الكلام بالظبط في zsh.

## الخلاصة

بعد أي [[cd]] قبل أمر خطير: [[&&]]. و [[||]] للرسالة أو البديل، و [[;]] بس لما مش فارق.`,
          lines: [
            "سطّب، ولو نجح ([[&&]]) اعمل build. لو التسطيب فشل الـ build مش هيشتغل.",
            "اعمل فولدر، ولو فشل ([[||]]) اطبع رسالة.",
            "[[;]] نفّذ الاتنين ورا بعض في كل الأحوال."
          ],
          sol: R`أول مرة: [[done]]، والفولدر اتعمل. تاني مرة: [[mkdir: cannot create directory 'app': File exists]] ومفيش done، لأن [[&&]] بينفّذ اللي بعده بس لو اللي قبله رجع 0، و mkdir رجع 1.

جرّب بعدها [[mkdir app || echo "already exists"]]: هيطبع الـ error وبعده [[already exists]]. ولو عايز الأمر ينجح في الحالتين من غير رسايل، استخدم [[mkdir -p app]]، وساعتها [[&& echo done]] هيطبع done كل مرة.`
        },
        {
          cmd: "$( )",
          title: "حط ناتج أمر جوه أمر تاني",
          desc: R`[[$( )]] اسمها command substitution: الشيل بينفّذ الأمر اللي جوه الأقواس الأول، وبعدين يحط ناتجه مكانها كأنك كاتبه بإيدك، وبعدين ينفّذ الأمر الكبير.

[[date +%F]] بيطبع تاريخ النهارده بالشكل [[2026-09-25]] ([[%F]] اختصار لسنة-شهر-يوم)، فـ [[cp app.log app-$(date +%F).log]] بيتحوّل لـ [[cp app.log app-2026-09-25.log]]. ده أشهر استخدام: أسامي باك أب بالتاريخ. و [[$(ls | wc -l)]] بيحط عدد الملفات جوه جملة.

حطها بين double quotes لما الناتج ممكن يبقى فيه مسافات: [["$(pwd)"]]. ولو الأمر اللي جوه فشل، الناتج بيبقى فاضي والأمر الكبير بيكمّل عادي، فخلي بالك في السكربتات. وهتلاقي في سكربتات قديمة نفس الفكرة بعلامة backtick بدل [[$( )]].`,
          example: R`echo "Today is $(date +%F)"
cp app.log app-$(date +%F).log
echo "Files: $(ls | wc -l)"`,
          try: "انسخ أي ملف بإسم فيه تاريخ النهارده.",
          ref: [
            { t: R`Bash manual: Command Substitution`, url: "https://www.gnu.org/software/bash/manual/bash.html#Command-Substitution" },
            { t: R`expr(1)`, url: "https://man7.org/linux/man-pages/man1/expr.1.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[echo "Today is $(date +%F)"]].`, done: R`طبع التاريخ بالشكل [[YYYY-MM-DD]] (سنة بـ ٤ أرقام، وبعدها الشهر واليوم برقمين)، وده الشكل اللي بيترتّب صح لو حطيته في أسامي الملفات.`, sol: R`~~~bash
echo "Today is $(date +%F)"
~~~

~~~text الناتج
Today is 2026-12-23
~~~

**ليه كده:** [[$( )]] بيشغّل الأمر اللي جواه ويحط ناتجه مكانه قبل ما [[echo]] يشتغل. [[%F]] = [[%Y-%m-%d]]، والشكل ده لما تحطه في أسامي ملفات بيترتّب بالتاريخ الصح بـ [[ls]] العادي (السنة الأول).

**الغلطة الشائعة:** [[date +%d-%m-%Y]] في أسامي الملفات: [[01-12-2026]] هييجي قبل [[23-11-2026]] في الترتيب.` },
            { lvl: 'تطبيق', t: R`**ابني:** خد نسخة من لوج باسم فيه تاريخ النهارده: [[cp app.log "app-$(date +%F).log"]].`, done: R`[[ls]] فيه ملف [[app-]] وبعده تاريخ النهارده و [[.log]]، و [[wc -c]] على الاتنين بيطبع نفس الحجم.`, sol: R`~~~bash
printf 'l1\nl2\n' > app.log
cp app.log "app-$(date +%F).log"
ls
wc -c app*.log
~~~

~~~text الناتج
app-2026-12-23.log
app.log
 6 app-2026-12-23.log
 6 app.log
12 total
~~~

**ليه كده:** الاسم اتبنى من نص ثابت + ناتج [[date]]. والتنصيص حوالين الاسم كله عادة كويسة: لو الأمر اللي جوه طلّع مسافة، الاسم مش هيتقسم.

**الغلطة الشائعة:** [[date +%T]] (فيه [[:]]) في اسم ملف: على ويندوز النقطتين ممنوعة في الأسامي. استخدم [[%H%M%S]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** توقّع قبل ما تشغّل: [[x=$(printf 'a\n\n\n'); echo "$__{#x}"]]، وبعدين [[x=$(false); echo $?]]، وبعدين [[y=$(true; false; true); echo $?]].`, done: R`الأول طبع 1: [[$( )]] بيشيل كل السطور الفاضية من آخر الناتج فـ [[x]] بقى [[a]] بس. التاني طبع 1: الإسناد بياخد كود الأمر اللي جوه، فتقدر تكتب [[if ! out=$(أمر); then]]. والتالت طبع 0: الكود بتاع آخر أمر جوه بس.`, sol: R`~~~bash
x=$(printf 'a\n\n\n'); echo "$__{#x}"
x=$(false); echo $?
y=$(true; false; true); echo $?
~~~

~~~text الناتج
1
1
0
~~~

**ليه كده:** (١) [[$( )]] بيشيل **كل** الـ newlines من آخر الناتج، فـ [[x]] بقى [[a]] بس وطوله ([[$__{#x}]]) 1. (٢) سطر فيه إسناد بس بياخد كود الأمر اللي جوه [[$( )]]: 1 من [[false]]. (٣) الكود هو كود **آخر** أمر جوه: [[true]].

**الغلطة الشائعة:** [[local x=$(false); echo $?]] جوه function بيطبع 0: الكود بقى كود [[local]] نفسه. افصلهم: [[local x]] في سطر و [[x=$(...)]] في سطر.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** (١) [[echo $(printf 'a\nb\n')]] و [[echo "$(printf 'a\nb\n')"]]. (٢) [[touch "my file.log" plain.log]] و [[wc -l $(find . -name "*.log")]].`, done: R`(١) الأولى طبعت [[a b]] في سطر واحد والتانية سطرين: من غير تنصيص الشيل بيقطّع الناتج على المسافات والسطور. (٢) [[wc]] اشتكى من [[./my]] ومن [[file.log]] كملفين مش موجودين: الاسم اتقسم. والحل [[find . -name "*.log" -print0 | xargs -0 wc -l]].`, sol: R`~~~bash
echo $(printf 'a\nb\n')
echo "$(printf 'a\nb\n')"
printf 'x\n' > "my file.log"; printf 'y\ny\n' > plain.log
wc -l $(find . -name "*.log")
find . -name "*.log" -print0 | xargs -0 wc -l
~~~

~~~text الناتج
a b
a
b
wc: ./my: No such file or directory
wc: file.log: No such file or directory
2 ./plain.log
2 total
1 ./my file.log
2 ./plain.log
3 total
~~~

**ليه حصل كده:** من غير تنصيص، الشيل بيقطّع ناتج [[$( )]] على أي مسافة أو سطر جديد (word splitting) وبيعمل كل حتة argument. فـ [[echo]] أخد [[a]] و [[b]] منفصلين وطبعهم بمسافة، و [[wc]] أخد [[./my]] و [[file.log]] كملفين. [[-print0]] بيفصل الأسامي بـ byte صفر (مستحيل يكون في اسم ملف)، و [[xargs -0]] بيقطّع عليه بس.

**الغلطة الشائعة:** تحط تنصيص [[wc -l "$(find ...)"]] عشان تصلّحها: كده كل الأسامي بقت argument **واحد** طويل فيه سطور، و [[wc]] هيدوّر على ملف بالاسم ده كله.` },
            { lvl: 'تحدي', t: R`**refactor:** سطر قديم بالـ backticks: [[DIR=$__btdirname \$__btreadlink -f $0\$__bt$__bt]] و [[echo "$DIR"]]. حطه في [[d ir/old.sh]] (فولدر فيه مسافة) وشغّله، وبعدين اكتبه بـ [[$( )]] متداخلة ومتنصّصة في [[new.sh]].`, done: R`القديم طبع الفولدر اللي فوق [[d ir]] (غلط) لأن المسار اتقسم على المسافة. الجديد [[DIR="$(dirname "$(readlink -f "$0")")"]] طبع المسار كامل وآخره [[/d ir]]، ومن غير ولا backslash: [[$( )]] بتتداخل وتتنصّص عادي، والـ backticks محتاجة تهريب جوه بعض.`, sol: R`~~~bash d ir/old.sh
DIR=$__btdirname \$__btreadlink -f $0\$__bt$__bt
echo "$DIR"
~~~

~~~bash d ir/new.sh
DIR="$(dirname "$(readlink -f "$0")")"
echo "$DIR"
~~~

~~~text الناتج
$ bash "d ir/old.sh"
/home/ali/lab/s4
$ bash "d ir/new.sh"
/home/ali/lab/s4/d ir
~~~

**ليه حصل كده:** في القديم [[$0]] من غير تنصيص = [[d ir/old.sh]] اتقسم لـ [[d]] و [[ir/old.sh]]، فـ [[readlink]] و [[dirname]] اشتغلوا على حتت غلط وطلع الفولدر اللي فوق. والـ backticks المتداخلة محتاجة [[\]] قبل الداخلية، وده بيبقى مستحيل يتقري مع ٣ مستويات. في الجديد كل [[$( )]] ليها تنصيص خاص بيها جوه، ومفيش تهريب.

**الغلطة الشائعة:** تفتكر التنصيص اللي برا [[$( )]] بيحمي اللي جواها. لأ: كل مستوى محتاج تنصيصه، زي [[readlink -f "$0"]] هنا.` },
          ],
          deep: {
            why: "محتاج تحط ناتج أمر جوه أمر تاني. مثلًا ملف باك أب اسمه فيه تاريخ النهارده، أو رسالة فيها عدد الملفات.",
            how: R`لما الشيل يلاقي [[$( )]]، بيوقف ويعمل خطوتين: الأول بينفّذ الأمر اللي جوه الأقواس ويمسك ناتجه، وبعدين يحط الناتج ده مكان [[$( )]] كأنك انت اللي كاتبه، وبعدين ينفّذ الأمر الكبير.

يعني [[cp app.log app-$(date +%F).log]] الشيل الأول بينفّذ [[date +%F]] فيطلع [[2026-09-25]]، وبعدين الأمر يبقى [[cp app.log app-2026-09-25.log]]، ويتنفذ.

هتلاقي في سكربتات قديمة نفس الفكرة مكتوبة بعلامة backtick (العلامة اللي على زرار ~ في الكيبورد) بدل [[$( )]]. نفس المعنى، بس [[$( )]] أوضح وممكن تحط واحدة جوه واحدة.`,
            when: "أسامي باك أب بالتاريخ. متغيرات في السكربتات: [[COUNT=$(ls | wc -l)]]. وأي مكان محتاج قيمة جاية من أمر.",
            mistakes: R`لو الناتج فيه مسافات، الشيل هيفصله لأكتر من كلمة. عشان كده حطها بين علامات تنصيص: [["$(pwd)"]]. ولو الأمر اللي جوه فشل، الناتج بيبقى فاضي، والأمر الكبير بيكمّل عادي بقيمة فاضية، وده ممكن يعمل مشاكل.`
          },
          teach: R`## الشيل بينفّذ اللي جوه [[$( )]] الأول، ويحط ناتجه مكانها

اسمها **command substitution** (تبديل بأمر). كل سطر في المثال فيه أمر صغير جوه جملة أكبر. اتشغّلوا على أوبونتو 24.04 جوه Docker كيوزر [[ali]] يوم 6 أكتوبر 2026.

---

## الأول: [[date +%F]] لوحده

[[date]] بيطبع التاريخ والوقت، و [[+]] بعدها شكل الطباعة، و [[%F]] اختصار لـ سنة-شهر-يوم:

~~~text date
Tue Oct  6 07:55:42 UTC 2026
~~~

~~~text date +%F
2026-10-06
~~~

---

## ١. [[echo "Today is $(date +%F)"]]

### الخطوة ١: الشيل يشغّل [[date +%F]]

ويمسك الناتج [[2026-10-06]] (من غير السطر الجديد اللي في آخره).

### الخطوة ٢: يحطه مكان [[$( )]]

الأمر بقى [[echo "Today is 2026-10-06"]].

### الخطوة ٣: ينفّذه

~~~text الناتج
Today is 2026-10-06
~~~

وده شغال جوه double quotes. جوه single quotes بيطلع حرفي:

~~~text echo 'single: $(date +%F)'
single: $(date +%F)
~~~

## ٢. [[cp app.log app-$(date +%F).log]]

نفس الخطوات: الأمر بيتحوّل لـ [[cp app.log app-2026-10-06.log]]:

~~~text ls app-*
app-2026-10-06.log
~~~

ولو عايز الوقت كمان: [[date +%F_%H-%M]] طلّعت [[2026-10-06_07-55]] ([[%H]] الساعة و [[%M]] الدقيقة). متستخدمش [[date]] لوحدها في اسم ملف لأن فيها مسافات و [[:]].

## ٣. [[echo "Files: $(ls | wc -l)"]]

جوه الأقواس pipe كامل: [[ls]] بيطلّع الأسامي و [[wc -l]] بيعدهم، والرقم بيتحط في الجملة:

~~~text الناتج
Files: 46
~~~

---

## ليه double quotes حوالين [[$( )]]؟

لو الناتج فيه مسافة، من غير تنصيص الشيل بيقسمه لكلمتين. فولدر اسمه [[my dir]]:

~~~bash
cd "$(pwd)/my dir" && pwd
~~~

~~~text الناتج
/home/ali/lab/my dir
~~~

| الحتة | بتعمل إيه |
|---|---|
| [[$( )]] | نفّذ اللي جوه وحط الناتج مكانه |
| [[date +%F]] | تاريخ النهارده سنة-شهر-يوم |
| [["..."]] حواليها | الناتج يفضل كلمة واحدة |

> هتلاقي في سكربتات قديمة نفس الفكرة مكتوبة بين علامتين backtick بدل [[$( )]]. وعلى الماك [[$( )]] نفسها في zsh، و [[date +%F]] شغالة في نسخة BSD (من الـ man page).

## [[expr]]: الحساب القديم

هتلاقيه في سكربتات قديمة ومكتوب لـ sh. في bash استخدم [[$(( ))]]:

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ expr 7 + 3; expr 7 \* 3; expr 7 / 2
10
21
3
ali@lab:~/x$ expr 7*3; expr 7 \* 3
7*3
21
ali@lab:~/x$ expr length "hello"; expr "file.tar.gz" : ".*\.\(.*\)"
5
gz
ali@lab:~/x$ echo $((7 * 3)); expr 0 + 0; echo "exit=$?"
21
0
exit=1
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[expr 7 + 3]] | كل رقم وعلامة **كلمة لوحدها** بمسافات. القسمة صحيحة ([[7 / 2]] = 3) |
| [[expr 7 \* 3]] | الضرب لازم [[\*]] وإلا الشيل يفتكره glob. ومن غير مسافات ([[7*3]]) بيطبع النص زي ما هو |
| [[expr length "hello"]] | طول نص. و [[expr "file.tar.gz" : ".*\.\(.*\)"]] بيطلّع اللي اتمسك في القوسين ([[gz]]) |
| [[expr 0 + 0]] | فخ: لو الناتج 0 أو فاضي بيخرج بـ 1، فـ [[set -e]] يقفل السكربت. [[$((7 * 3))]] مفيهوش المشكلة دي وأسرع (مش برنامج منفصل) |

## الخلاصة

[[$(أمر)]] = ناتج الأمر ده هنا. حطها بين double quotes، وخلي بالك لو الأمر اللي جوه فشل الناتج بيبقى فاضي.`,
          lines: [
            "[[$( )]] بتنفّذ الأمر اللي جواها وتحط ناتجه مكانها. هنا بتحط تاريخ النهارده جوه الجملة.",
            "انسخ اللوج لملف اسمه فيه التاريخ، زي app-2026-09-25.log.",
            "اطبع جملة جواها عدد الملفات."
          ],
          sol: R`[[cp app.log "app-$(date +%F).log"]] وبعدين [[ls]] هتلاقي ملف زي [[app-2026-09-30.log]]. الشيل نفّذ [[date +%F]] الأول وحط ناتجه مكان [[$( )]]، وبعدين شغّل cp بالاسم الكامل.

لو اتعمل ملف اسمه فيه [[$(date +%F)]] حرفيًا، يبقى حطيت الاسم بين علامات تنصيص مفردة، ودي بتمنع الشيل ينفّذ؛ استخدم المزدوجة. ولو عايز الساعة كمان: [[date +%F_%H-%M]]، ومتستخدمش [[date]] لوحده في اسم ملف لأن ناتجه فيه مسافات و [[:]].`
        },
        {
          cmd: "xargs",
          title: "حوّل سطور لـ arguments",
          desc: R`أوامر كتير زي [[rm]] و [[mkdir]] و [[curl]] مش بتقرا من الـ pipe، بتاخد اللي هتشتغل عليه كـ arguments في نفس السطر. [[xargs]] بيقرا السطور اللي جاية من الـ pipe ويحطها arguments للأمر اللي بعده: لو [[find]] طلّع ٣ أسامي، [[xargs rm]] بيشغّل [[rm a b c]].

[[-n1]] معناها «عنصر واحد في كل مرة»، فـ [[xargs -n1 curl -sI]] بيعمل طلب لكل URL لوحده ([[-s]] ساكت و [[-I]] الهيدرز بس). و [[-print0]] في find مع [[-0]] في xargs بيستخدموا فاصل خاص بدل المسافة، فالأسامي اللي فيها مسافات متتقسمش.

جرّب دايمًا الأول بـ [[xargs echo rm]]: هيطبع الأمر اللي كان هيتنفذ من غير ما يمسح حاجة.`,
          example: R`find . -name "*.tmp" -print0 | xargs -0 rm
cat urls.txt | xargs -n1 curl -sI`,
          try: "اعمل 3 ملفات tmp بـ [[touch a.tmp b.tmp c.tmp]] وامسحهم بـ find و xargs.",
          ref: [
            { t: R`xargs(1)`, url: "https://man7.org/linux/man-pages/man1/xargs.1.html" },
          ],
          pre: [
            { to: "bash/|", why: R`xargs بياخد من pipe` },
            { to: "bash/find", why: R`أشهر استخدام: find | xargs` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[touch a.tmp b.tmp c.tmp]] وبعدين [[find . -name "*.tmp" -print0 | xargs -0 rm]].`, done: R`[[ls *.tmp]] بيقول [[No such file or directory]]: التلاتة اتمسحوا في أمر [[rm]] واحد.`, sol: R`~~~bash
touch a.tmp b.tmp c.tmp
find . -name "*.tmp" -print0 | xargs -0 rm
ls *.tmp
~~~

~~~text الناتج
ls: cannot access '*.tmp': No such file or directory
~~~

**ليه كده:** [[xargs]] بياخد اللي جاي من الـ pipe ويحطه arguments في آخر الأمر، فاتشغّل [[rm ./a.tmp ./b.tmp ./c.tmp]] مرة واحدة. ولما الشيل ملقاش ملفات لـ [[*.tmp]] ساب النجمة زي ما هي، فـ [[ls]] دوّر على ملف اسمه [[*.tmp]] حرفيًا.

**الغلطة الشائعة:** [[find ... | rm]]: [[rm]] مبيقراش أسامي من الـ stdin خالص، هيقول [[missing operand]]. ده بالظبط اللي [[xargs]] موجود عشانه.` },
            { lvl: 'تطبيق', t: R`**ابني:** اعمل فولدرات من لستة: ملف [[dirs.txt]] فيه سطر لكل فولدر ([[src]] و [[tests]] و [[docs/api]])، وبعدين [[cat dirs.txt | xargs mkdir -p]]. وجرّب [[echo a b c | xargs -n1 echo item]].`, done: R`[[ls]] فيه [[src]] و [[tests]] و [[docs]] وجواه [[api]]. والتاني طبع ٣ سطور: [[item a]] و [[item b]] و [[item c]]، لأن [[-n1]] بيدّي الأمر argument واحد كل مرة.`, sol: R`~~~bash
printf 'src\ntests\ndocs/api\n' > dirs.txt
cat dirs.txt | xargs mkdir -p
ls; ls docs
echo a b c | xargs -n1 echo item
~~~

~~~text الناتج
dirs.txt
docs
src
tests
api
item a
item b
item c
~~~

**ليه كده:** [[xargs]] حوّل السطور لـ [[mkdir -p src tests docs/api]]، و [[-p]] عمل [[docs]] الأول. و [[-n1]] = argument واحد لكل تشغيلة، فـ [[echo item]] اتشغّل ٣ مرات. (و [[xargs mkdir -p < dirs.txt]] نفس الشيء من غير [[cat]].)

**الغلطة الشائعة:** سطر في [[dirs.txt]] فيه مسافة ([[my docs]]): [[xargs]] العادي بيقطّع على المسافات كمان، فهيعمل [[my]] و [[docs]]. استخدم [[xargs -d '\n']] (GNU) عشان يقطّع على السطور بس.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[xargs --help]] لاقي الفلاج اللي بيطبع كل أمر قبل ما يشغّله، واللي بيحط السطر مكان علامة في النص. جرّب: [[printf '%s\n' a b | xargs -I{} -t mv {} {}.bak]] بعد [[touch a b]].`, done: R`[[-t]] و [[-I]]. طبع [[mv a a.bak]] و [[mv b b.bak]] (على stderr) قبل التنفيذ، و [[ls]] فيه [[a.bak]] و [[b.bak]]. و [[-I]] بيخلي xargs يشغّل أمر لكل سطر لوحده.`, sol: R`~~~bash
xargs --help | grep -E '^  -(t|I)'
touch a b
printf '%s\n' a b | xargs -I{} -t mv {} {}.bak
ls
~~~

~~~text الناتج
  -I R                         same as --replace=R
  -t, --verbose                print commands before executing them
mv a a.bak
mv b b.bak
a.bak
b.bak
~~~

**ليه كده:** [[-I{}]] بيقول: كل سطر حطه مكان [[{}]] في أي حتة من الأمر (مش في الآخر بس)، وده بيخلّي أمر لكل سطر. و [[-t]] بيطبع الأمر على stderr قبل ما يشغّله، فبتشوف بالظبط إيه اللي هيتنفذ.

**الغلطة الشائعة:** تستخدم [[-I]] مع أوامر بتاخد ملفات كتير زي [[rm]]: هيشغّل [[rm]] مرة لكل ملف وده أبطأ بكتير. [[-I]] بس لما محتاج الاسم في النص.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** فخّين: (١) [[touch "a b.tmp" c.tmp]] و [[find . -name "*.tmp" | xargs rm; echo $?]]. (٢) [[find . -name "*.nothing" | xargs rm; echo $?]]، وبعدين نفس الأمر بـ [[xargs -r]].`, done: R`(١) [[rm]] اشتكى من [[./a]] و [[b.tmp]] و [[$?]] بـ 123، و [[a b.tmp]] لسه موجود؛ و [[-print0]] مع [[-0]] مسحه صح. (٢) من غير [[-r]]: [[rm: missing operand]] و [[$?]] بـ 123 (xargs شغّل الأمر مرة من غير ملفات)؛ ومع [[-r]] مفيش رسالة و [[$?]] بـ 0.`, sol: R`~~~bash
touch "a b.tmp" c.tmp
find . -name "*.tmp" | xargs rm; echo $?
ls
find . -name "*.tmp" -print0 | xargs -0 rm; ls
find . -name "*.nothing" | xargs rm; echo $?
find . -name "*.nothing" | xargs -r rm; echo $?
~~~

~~~text الناتج
rm: cannot remove './a': No such file or directory
rm: cannot remove 'b.tmp': No such file or directory
123
a b.tmp
rm: missing operand
Try 'rm --help' for more information.
123
0
~~~

**ليه حصل كده:** (١) [[xargs]] قطّع [[./a b.tmp]] على المسافة، فـ [[rm]] حاول يمسح [[./a]] و [[b.tmp]] (مش موجودين)، و [[c.tmp]] اتمسح عادي، والملف الأصلي فضل. 123 = كود xargs لما الأمر يفشل. (٢) من غير مدخلات، GNU xargs بيشغّل الأمر مرة فاضي، و [[-r]] (no-run-if-empty) بيمنع ده.

**الغلطة الشائعة:** تفتكر المسافات هي الخطر الوحيد: أسامي فيها [[']] أو [["]] بتخلي [[xargs]] العادي يقول [[unmatched single quote]]. [[-print0]] + [[-0]] بيحل الكل. (على الماك من التوثيق: BSD xargs مبيشغّلش الأمر لو مفيش مدخلات أصلًا، و [[-r]] متاح كـ no-op.)` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** [[seq 1000 | xargs echo | wc -l]] و [[seq 1000 | xargs -n1 echo | wc -l]]، وقيس الاتنين بـ [[time]] وناتجهم رايح [[/dev/null]].`, done: R`الأولى طبعت 1 (أمر واحد بألف argument) والتانية 1000 (ألف أمر). الوقت في Docker حوالي 0.002 ثانية مقابل 0.9، وفي Git Bash 0.07 مقابل 19.8. استخدم [[-n1]] بس لما الأمر مبياخدش غير argument واحد.`, sol: R`~~~bash
seq 1000 | xargs echo | wc -l
seq 1000 | xargs -n1 echo | wc -l
time (seq 1000 | xargs echo > /dev/null)
time (seq 1000 | xargs -n1 echo > /dev/null)
~~~

~~~text الناتج (Docker)
1
1000
real	0m0.003s
real	0m0.895s
~~~

~~~text الناتج (Git Bash)
real	0m0.154s
real	0m28.107s
~~~

**ليه كده:** من غير [[-n1]]، [[xargs]] بيحط أكبر عدد ممكن من الـ arguments في أمر واحد (ألف رقم صغير يدخلوا في سطر). مع [[-n1]] ألف process. وعلى ويندوز تشغيل process غالي جدًا، فالفرق وصل لـ ٢٨ ثانية (التوثيق في الدرس قال 19.8 في تشغيلة تانية: الرقم بيتغير مع حمل الجهاز، بس الفرق دايمًا مئات المرات).

**الغلطة الشائعة:** [[-n1]] عادة «عشان أضمن». استخدمه بس لما الأمر مبيقبلش غير argument واحد (زي [[curl -sI]] في بعض الاستخدامات).` },
          ],
          flag: "danger",
          deep: {
            why: "أوامر كتير زي [[rm]] و [[mkdir]] و [[curl]] مش بتقرا من الـ pipe. بتاخد اللي هتشتغل عليه كـ arguments في نفس السطر. فلو عندك لستة ملفات طالعة من [[find]] وعايز تمسحهم، [[find | rm]] مش هتشتغل.",
            how: R`[[xargs]] وسيط: بيقرا السطور اللي جاية من الـ pipe، ويبني منها أمر وهي arguments، ويشغّله. يعني لو [[find]] طلّع 3 أسامي، [[xargs rm]] بيشغّل [[rm file1 file2 file3]].

ولو اللستة طويلة جدًا، [[xargs]] بيقسمها على كذا مرة لوحده عشان ميعدّيش حد الطول المسموح. و [[-n1]] بيقوله «عنصر واحد في كل مرة»، ودي مفيدة مع أوامر زي [[curl]] اللي بتاخد URL واحد.

وعشان تشوف هيعمل إيه قبل ما يعمل: حط [[echo]] قبل الأمر، زي [[xargs echo rm]]، هيطبعلك الأمر بدل ما ينفّذه.`,
            when: "مسح ملفات لقيتها بـ [[find]]. تعمل حاجة لكل سطر في ملف (لستة URLs أو أسامي).",
            mistakes: R`أسامي الملفات اللي فيها مسافات: [[xargs]] بيفصل عند المسافات، فـ [[my file.txt]] هتبقى ملفين. الحل: [[find . -name "*.tmp" -print0 | xargs -0 rm]]، والاتنين بيستخدموا فاصل خاص مش بيظهر في الأسامي. وتشغيل [[xargs rm]] من غير ما تشوف اللستة الأول.`
          },
          teach: R`## [[xargs]] بياخد السطور من الـ pipe ويحطها بعد أمر كـ arguments

ليه محتاجينه؟ [[rm]] و [[curl]] مش بيقروا من الـ pipe خالص. جرّب:

~~~bash
ls | rm
~~~

~~~text الناتج
rm: missing operand
Try 'rm --help' for more information.
~~~

rm قال «مدتنيش أسامي». هنا ييجي xargs. المثال سطرين، اتشغّلوا على أوبونتو 24.04 جوه Docker كيوزر [[ali]]، في فولدر فيه [[a.tmp]] و [[b.tmp]] و [[c.tmp]] و [[my file.tmp]] (فيه مسافة) وملف اسمه [[my]].

---

## ١. [[find . -name "*.tmp" -print0 | xargs -0 rm]]

### الخطوة ١: [[find . -name "*.tmp" -print0]]

[[-print0]] بيطبع الأسامي مفصولة بحرف اسمه NUL (رقمه صفر، ومستحيل يبقى جوه اسم ملف) بدل السطر الجديد.

### الخطوة ٢: [[xargs -0 rm]]

[[-0]] بيقول لـ xargs «الفاصل هو NUL». بيلم الأسامي ويشغّل rm مرة واحدة بيهم. عشان نشوف قبل ما نمسح، حطينا [[echo]] قبل rm:

~~~text find . -name "*.tmp" -print0 | xargs -0 echo rm
rm ./c.tmp ./a.tmp ./my file.tmp ./b.tmp
~~~

الأربعة، و [[my file.tmp]] اسم واحد. بعدها شيلنا echo واتمسحوا.

### ليه [[-print0]] و [[-0]]؟

جربنا من غيرهم ([[find ... | xargs rm]]):

~~~text الناتج
rm: cannot remove 'file.tmp': No such file or directory
~~~

xargs قطع [[my file.tmp]] عند المسافة لاسمين: [[./my]] و [[file.tmp]]. ومن غير ما ياخد باله، **مسح ملف تاني اسمه [[my]]** كان في الفولدر، وساب [[my file.tmp]] زي ما هو. ده بالظبط الخطر.

---

## ٢. [[cat urls.txt | xargs -n1 curl -sI]]

| الحتة | معناها |
|---|---|
| [[cat urls.txt]] | اطبع الـ URLs، واحد في كل سطر |
| [[xargs -n1]] | شغّل الأمر مرة لكل عنصر (number = 1) |
| [[curl]] | اعمل طلب HTTP |
| [[-s]] | silent: من غير شريط التحميل |
| [[-I]] | هات الـ headers بس من غير الصفحة |

البروفة بـ echo بتوريك هيشغّل إيه:

~~~text xargs -n1 echo curl -sI
curl -sI https://example.com
curl -sI https://github.com
~~~

والتشغيل الحقيقي (وسبنا أول سطرين من كل رد بـ grep):

~~~text الناتج
HTTP/2 200
content-type: text/html; charset=utf-8
HTTP/2 200
content-type: text/html; charset=utf-8
~~~

[[200]] يعني الصفحة شغالة. ومن غير [[-n1]] كان هيشغّل curl مرة واحدة بالاتنين.

---

| تكتب | xargs بيشغّل |
|---|---|
| [[xargs rm]] | [[rm a b c]] مرة واحدة |
| [[xargs -n1 cmd]] | [[cmd a]] ثم [[cmd b]] ثم [[cmd c]] |
| [[xargs echo rm]] | بيطبع الأمر بس (بروفة) |
| [[-print0 | xargs -0]] | الأسامي اللي فيها مسافات تفضل سليمة |

> على الماك [[xargs]] نسخة BSD، و [[-0]] و [[-n]] شغالين (من الـ man page). الفرق: لو الدخل فاضي، نسخة BSD مش بتشغّل الأمر خالص، ونسخة GNU اللي على لينكس بتشغّله مرة من غير arguments إلا لو كتبت [[-r]].

## flags تانية

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ printf "a\nb\nSTOP\nc\n" | xargs -E STOP echo
a b
ali@lab:~/x$ printf "my file.txt,other.txt" | xargs -d, -n1 echo
my file.txt
other.txt
ali@lab:~/x$ printf "it's.txt\n" | xargs echo; printf "it's.txt\n" | xargs -d "\n" echo
xargs: unmatched single quote; by default quotes are special to xargs unless you use the -0 option
it's.txt
ali@lab:~/x$ seq 1 5 | xargs -n 3 -s 10 echo
1 2
3 4
5
ali@lab:~/x$ seq 1 5 | xargs -x -n 3 -s 10 echo; echo "exit=$?"
xargs: argument list too long
exit=1
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[-E STOP]] | end of file: يقف أول ما يقابل الكلمة دي ويتجاهل اللي بعدها ([[c]] ماوصلتش) |
| [[-d,]] | delimiter: الفاصل حرف تختاره بدل المسافات والسطور، فـ [[my file.txt]] فضلت كلمة واحدة |
| [[-d "\n"]] | كل سطر argument واحد، والـ quotes مالهاش معنى. من غيره [[it's.txt]] وقّع xargs بـ [[unmatched single quote]] لأنه بيفسّر الـ quotes. مع أسامي ملفات: [[-d "\n"]] أو الأحسن [[-0]] |
| [[-s 10]] | أقصى طول لسطر الأمر بالحروف. [[echo 1 2 3]] = 11 حرف فاتقسمت [[1 2]] و [[3 4]] |
| [[-x]] | exit: لو [[-n 3]] مش هيدخل في [[-s]] يقف بخطأ ([[argument list too long]] و exit 1) بدل ما يقسّم بهدوء |

## الخلاصة

[[xargs]] بيحوّل سطور لـ arguments. البروفة بـ [[echo]] الأول، و [[-print0]] مع [[-0]] دايمًا لما الأسامي جاية من find.`,
          lines: [
            "[[find]] بيطلّع أسامي الملفات مفصولة بفاصل خاص ([[-print0]])، و [[xargs -0]] بيفهم الفاصل ده ويديهم لـ [[rm]] يمسحهم، حتى الأسامي اللي فيها مسافات.",
            "اقرا URLs من ملف، و [[-n1]] يعني واحد واحد، واعمل لكل واحد طلب curl."
          ],
          sol: R`اشتغل جوه [[~/lab]] بس، وجرّب الأول من غير مسح: [[find . -name "*.tmp" -print0 | xargs -0 echo rm]] بيطبع [[rm ./a.tmp ./b.tmp ./c.tmp]] (الترتيب ممكن يختلف). لما تتأكد إن مفيش في اللستة غير الملفات دي، شيل [[echo]]، وبعدها [[ls *.tmp]] هيقول No such file or directory.

ضيف ملف رابع [[touch "my file.tmp"]] وجرّب من غير [[-print0]] و [[-0]]: هيطلعلك [[rm: cannot remove './my': No such file or directory]] و [[rm: cannot remove 'file.tmp']]، لأن xargs قطع الاسم عند المسافة، وكان ممكن يمسح ملف تاني اسمه my لو موجود. عشان كده [[-print0]] و [[-0]] دايمًا مع بعض. وفي الحالة دي بالذات [[find . -name "*.tmp" -delete]] أبسط.`
        }
      ]
    }
]);
