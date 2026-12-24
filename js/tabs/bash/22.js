// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "النصوص والتواريخ جوه السكربت",
      l: 3,
      n: "bash بيقص ويستبدل ويحوّل النصوص لوحده من غير sed ولا cut، وبيكتب التاريخ بالشكل اللي انت عايزه",
      projects: [
        { lvl: 'صغير', t: R`نسخة بالتاريخ قبل أي تعديل`, what: R`[[snap.sh FILE]]: بينسخ [[nginx.conf]] لـ [[nginx.conf.2026-10-29_14-03]] بـ [[date +%F_%H-%M]] (درس ٤)، ويرفض لو النسخة بنفس الاسم موجودة، ويطبع اسم النسخة.`, done: R`[[bash snap.sh app.conf]] بيطبع اسم الملف الجديد و [[diff app.conf app.conf.*]] مبيطبعش حاجة. تشغيلتين في نفس الدقيقة: التانية بترفض و exit 1. وملف مش موجود exit 2.`, sol: R`~~~bash snap.sh
#!/usr/bin/env bash
# snap.sh FILE: copy FILE to FILE.YYYY-MM-DD_HH-MM before you edit it
if [[ $# -ne 1 ]]; then
  echo "Usage: snap.sh FILE" >&2
  exit 2
fi
f="$1"
if [[ ! -f $f ]]; then
  echo "snap.sh: no such file: $f" >&2
  exit 2
fi
new="$f.$(date +%F_%H-%M)"
if [[ -e $new ]]; then
  echo "snap.sh: $new already exists (one copy per minute)" >&2
  exit 1
fi
cp -p -- "$f" "$new"
echo "$new"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، app.conf ملف إعدادات تجربة)
$ bash snap.sh app.conf
app.conf.2026-12-23_21-47
$ diff app.conf app.conf.* && echo same
same
$ bash snap.sh app.conf; echo "exit=$?"
snap.sh: app.conf.2026-12-23_21-47 already exists (one copy per minute)
exit=1
$ bash snap.sh nope.conf; echo "exit=$?"
snap.sh: no such file: nope.conf
exit=2
$ bash snap.sh; echo "exit=$?"
Usage: snap.sh FILE
exit=2
~~~

**هتشوف إيه:** اسم النسخة بالتاريخ والدقيقة، و [[diff]] مطلّعش فرق. التشغيلة التانية في نفس الدقيقة رفضت بـ 1 والنسخة الأولى زي ما هي. ملف مش موجود أو من غير arguments: 2.

**كل جزء بيعمل إيه:**
- **[[$# -ne 1]]:** استخدام غلط = 2 قبل أي حاجة.
- **[[-f $f]]:** لازم ملف عادي موجود، وإلا 2 برضه (المشكلة في اللي اتبعت).
- **[[date +%F_%H-%M]]:** [[2026-12-23_21-47]]: بيترتب صح كنص، ومفيهوش مسافات ولا [[:]].
- **[[-e $new]] و exit 1:** مبنكتبش فوق نسخة موجودة أبدًا، لأن النسخة دي هي اللي هترجعلها لو التعديل باظ.
- **[[cp -p]]:** بيحافظ على الصلاحيات ووقت التعديل الأصلي، فالنسخة شبه الأصل بالظبط.

**الغلطة الشائعة:** تستخدم [[%H:%M]] في الاسم زي ما الساعة بتتكتب عادةً. على Linux الاسم يتعمل عادي، بس أول ما تحاول تنقل الملف بـ [[scp]] بيفهم اللي قبل [[:]] على إنه اسم سيرفر:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ ls app.conf.*:*
app.conf.2026-12-23_21:47
$ scp app.conf.*:* /tmp/; echo "exit=$?"
ssh: Could not resolve hostname app.conf.2026-12-23_21: Temporary failure in name resolution
scp: Connection closed
exit=255
~~~` },
        { lvl: 'صغير', t: R`فاضل كام يوم؟`, what: R`[[days-until.sh DATE]]: بياخد [[2026-12-31]] ويطبع عدد الأيام من النهارده، بـ [[date -d DATE +%s]] و [[date -d "$(date +%F)" +%s]] والقسمة على 86400 (درس ٤). مفيد لانتهاء دومين أو شهادة.`, done: R`[[bash days-until.sh "$(date -d '+10 days' +%F)"]] بيطبع 10، وتاريخ فات بيطبع رقم سالب، وتاريخ غلط زي [[2026-13-40]] بيطبع رسالة و exit 2 (date نفسه بيفشل). على الماك محتاج [[date -j -f]] بدل [[-d]].`, sol: R`~~~bash days-until.sh
#!/usr/bin/env bash
# days-until.sh YYYY-MM-DD: days from today to DATE (negative = already passed)
if [[ $# -ne 1 ]]; then
  echo "Usage: days-until.sh YYYY-MM-DD" >&2
  exit 2
fi
if ! target=$(date -u -d "$1" +%s 2>/dev/null); then
  echo "days-until.sh: not a date: $1" >&2
  exit 2
fi
today=$(date -u -d "$(date +%F)" +%s)
echo $(( (target - today) / 86400 ))
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، GNU date، يوم 2026-12-23)
$ bash days-until.sh "$(date -d '+10 days' +%F)"
10
$ bash days-until.sh 2026-01-01
-356
$ bash days-until.sh 2026-13-40; echo "exit=$?"
days-until.sh: not a date: 2026-13-40
exit=2
$ bash days-until.sh; echo "exit=$?"
Usage: days-until.sh YYYY-MM-DD
exit=2
~~~

**هتشوف إيه:** بعد ١٠ أيام بالظبط: 10. أول السنة اللي فاتت: رقم سالب. تاريخ مش موجود ([[2026-13-40]]): رسالة و 2، ومن غير argument Usage و 2.

**كل جزء بيعمل إيه:**
- **[[if ! target=$(date -u -d "$1" +%s 2>/dev/null)]]:** الإسناد بـ [[$( )]] بياخد exit code بتاع الأمر اللي جواه، فلو date رفض التاريخ (شهر 13) الـ if بيمسكه. و [[2>/dev/null]] بيرمي رسالة date عشان نطبع رسالتنا.
- **[[date -u -d "$(date +%F)" +%s]]:** بداية النهارده (الساعة 00:00) بالثواني، مش «دلوقتي». لو استخدمنا [[date +%s]] الفرق هيبقى أيام وكسور والقسمة ترمي الكسر، فبعد الضهر هيقول 9 بدل 10.
- **[[-u]] في الاتنين:** الحساب بتوقيت UTC اللي كل أيامه 86400 ثانية بالظبط.
- **[[/ 86400]]:** ثواني اليوم.

**الغلطة الشائعة:** تحسب من غير [[-u]] في بلد فيه توقيت صيفي. يوم تغيير الساعة طوله 23 ساعة، فالفرق بين يومين مبقاش مضاعف 86400، والقسمة رمت الكسر:

~~~text اتشغّل فعلًا (نفس الكونتينر، TZ=Europe/Berlin واللي بيغيّر الساعة يوم 2026-03-29)
$ export TZ=Europe/Berlin
$ echo $(( ($(date -d 2026-03-30 +%s) - $(date -d 2026-03-28 +%s)) / 86400 ))
1
$ echo $(( ($(date -u -d 2026-03-30 +%s) - $(date -u -d 2026-03-28 +%s)) / 86400 ))
2
~~~

على الماك [[date -d]] مش موجودة، والمكافئ [[date -j -f %F "$1" +%s]] (من man بتاع date في BSD، متجرّبش على ماك).` },
        { lvl: 'متوسط', t: R`اسم preview لكل branch`, what: R`[[preview-url.sh BRANCH]]: بيحوّل [[feature/Add Login Page]] لـ [[https://feature-add-login-page.preview.example.com]]: سمول ([[,,]])، وأي حاجة مش حرف أو رقم [[-]] ([[//]])، ومن غير [[--]] متكررة ولا [[-]] في الأول أو الآخر، والجزء ده ميزيدش عن 63 حرف ([[$__{s:0:63}]] و [[$__{#s}]])، لأن ده الحد في الـ DNS (دروس ١ و ٢ و ٣).`, done: R`[[bash preview-url.sh 'feature/Add Login Page']] بيطبع الـ URL بالظبط، و branch اسمه ١٠٠ حرف بيطلع جزءه 63 حرف أو أقل ومبيخلصش بـ [[-]]، و branch فاضي exit 2.`, sol: R`~~~bash preview-url.sh
#!/usr/bin/env bash
# preview-url.sh BRANCH: feature/Add Login Page -> https://feature-add-login-page.preview.example.com
if [[ -z $1 ]]; then
  echo "Usage: preview-url.sh BRANCH" >&2
  exit 2
fi
s=$__{1,,}                         # lower case first, so A-Z are not turned into -
s=$__{s//[^a-z0-9]/-}
while [[ $s == *--* ]]; do
  s=$__{s//--/-}
done
s=$__{s#-}
s=$__{s%-}
s=$__{s:0:63}                      # a DNS label is at most 63 characters
s=$__{s%-}                         # the cut can end on a -
if [[ -z $s ]]; then
  echo "preview-url.sh: nothing left of '$1'" >&2
  exit 2
fi
echo "https://$s.preview.example.com"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali)
$ bash preview-url.sh 'feature/Add Login Page'
https://feature-add-login-page.preview.example.com
$ B="feature/$(printf "x%.0s" {1..54})-tail-part-of-a-very-long-branch-name"; echo "$__{#B}"
99
$ bash preview-url.sh "$B"
https://feature-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.preview.example.com
$ u=$(bash preview-url.sh "$B"); part=$__{u#https://}; part=$__{part%%.*}; echo "$__{#part} $__{part: -3}"
62 xxx
$ bash preview-url.sh ""; echo "exit=$?"
Usage: preview-url.sh BRANCH
exit=2
$ bash preview-url.sh "///"; echo "exit=$?"
preview-url.sh: nothing left of '///'
exit=2
~~~

**هتشوف إيه:** الـ URL بالظبط للـ branch [[feature/Add Login Page]]. branch طوله 99 حرف: الجزء طلع 62 حرف (أقل من 63) ومبيخلصش بـ [[-]] (آخر ٣ حروف [[xxx]]). branch فاضي أو رموز بس ([[///]]): 2.

**كل جزء بيعمل إيه:**
- **[[$__{1,,}]] الأول:** نحوّل سمول **قبل** التبديل، عشان الـ pattern بعده فيه [[a-z]] بس.
- **[[$__{s//[^a-z0-9]/-}]]:** أي حاجة مش حرف سمول أو رقم بقت [[-]]: [[/]] والمسافات و [[_]].
- **لوب [[--]] وبعدها [[#-]] و [[%-]]:** زي تمرين الـ slug.
- **[[$__{s:0:63}]]:** الـ DNS بيقبل لحد 63 حرف في الجزء الواحد بين النقط.
- **[[$__{s%-}]] تاني بعد القص:** القص ممكن يقف على [[-]] (وده اللي حصل مع الـ branch الطويل: الحرف رقم 63 كان [[-]] فاتشال وبقى 62).
- **[[-z $s]] في الآخر:** اسم كله رموز بيبقى فاضي بعد التنضيف، وده مينفعش URL.

**الغلطة الشائعة:** تبدّل قبل ما تحوّل سمول. الـ pattern [[[^a-z0-9]]] بيعتبر الحروف الكابيتال «مش من دول» فبتبقى [[-]]:

~~~text اتشغّل فعلًا (ترمنال bash)
$ s='Add Login'; s=$__{s//[^a-z0-9]/-}; echo "$s"
-dd--ogin
~~~` },
        { lvl: 'متوسط', t: R`اسم أرشيف ذكي`, what: R`[[archive-name.sh PATH]]: من [[/var/www/My Site/]] يطلّع [[my-site_2026-10-29.tar.gz]]: يشيل الـ [[/]] اللي في الآخر ([[$__{p%/}]])، وياخد آخر جزء ([[$__{p##*/}]])، والمسافات [[-]] والحروف سمول (دروس ٢ و ٣ و ٤). وبعدين يعمل الأرشيف بـ [[tar -czf]] و [[-C]] الفولدر الأب.`, done: R`بنفس الاسم سواء كتبت المسار بـ [[/]] في الآخر أو من غيرها، و [[tar -tzf]] بيبين المسارات بتبدأ بـ [[My Site/]] مش [[/var/www]]. وتشغيلة تانية في نفس اليوم بترفض تكتب فوق الأرشيف.`, sol: R`~~~bash archive-name.sh
#!/usr/bin/env bash
# archive-name.sh FOLDER: "/var/www/My Site/" -> my-site_YYYY-MM-DD.tar.gz here, paths inside start at "My Site/"
if [[ $# -ne 1 || ! -d $1 ]]; then
  echo "Usage: archive-name.sh FOLDER" >&2
  exit 2
fi
p=$__{1%/}                         # "/var/www/My Site/" -> "/var/www/My Site"
base=$__{p##*/}                    # "My Site"
parent=$__{p%/*}                   # "/var/www"
[[ $parent == "$p" ]] && parent=.    # no / at all: the folder is in the current one
[[ -z $parent ]] && parent=/         # "/srv" -> parent is /
name=$__{base// /-}
name=$__{name,,}
out="$__{name}_$(date +%F).tar.gz"
if [[ -e $out ]]; then
  echo "archive-name.sh: $out already exists" >&2
  exit 1
fi
tar -czf "$out" -C "$parent" "$base"
echo "$out"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali؛ الموقع في ~/lab/p3/www/My Site بدل /var/www عشان مش root)
$ bash archive-name.sh "$HOME/lab/p3/www/My Site/"
my-site_2026-12-23.tar.gz
$ tar -tzf my-site_*.tar.gz
My Site/
My Site/css/
My Site/css/site.css
My Site/index.html
$ bash archive-name.sh "$HOME/lab/p3/www/My Site"; echo "exit=$?"
archive-name.sh: my-site_2026-12-23.tar.gz already exists
exit=1
$ rm my-site_*.tar.gz; bash archive-name.sh "$HOME/lab/p3/www/My Site"
my-site_2026-12-23.tar.gz
$ bash archive-name.sh nope; echo "exit=$?"
Usage: archive-name.sh FOLDER
exit=2
~~~

**هتشوف إيه:** اسم الأرشيف [[my-site_2026-12-23.tar.gz]] بالـ [[/]] في الآخر ومن غيرها (التشغيلة التانية رفضت لأن نفس الاسم موجود، يعني الاسم طلع هو هو، وبعد ما مسحناه اتعمل تاني بنفس الاسم). و [[tar -tzf]] بيبين كل المسارات بتبدأ بـ [[My Site/]].

**كل جزء بيعمل إيه:**
- **[[p=$__{1%/}]]:** يشيل [[/]] واحدة من الآخر لو موجودة، فالحالتين بقوا نفس النص.
- **[[base=$__{p##*/}]] و [[parent=$__{p%/*}]]:** آخر جزء ([[My Site]]) والفولدر الأب.
- **حالتين على الحافة:** اسم من غير [[/]] خالص (فولدر جوه الحالي) الأب [[.]]، و [[/srv]] الأب [[/]].
- **[[$__{base// /-}]] وبعدها [[,,]]:** المسافات [[-]] والحروف سمول، والتاريخ [[%F]].
- **[[tar -czf "$out" -C "$parent" "$base"]]:** [[-C]] بيدخل الفولدر الأب الأول وبعدين يضيف [["My Site"]]، فالمسارات جوه الأرشيف بتبدأ من اسم الموقع. والتنصيص عشان المسافة.
- **[[-e $out]] و 1:** مبيكتبش فوق أرشيف النهارده.

**الغلطة الشائعة:** تعمل الأرشيف بالمسار الكامل من غير [[-C]]. tar بيشيل الـ [[/]] اللي في الأول بس، والمسار كله بيدخل الأرشيف، فلما تفكه في مكان تاني يعمل [[home/ali/lab/...]]:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ tar -czf whole.tar.gz "$HOME/lab/p3/www/My Site"; tar -tzf whole.tar.gz | head -3
tar: Removing leading $__bt/' from member names
home/ali/lab/p3/www/My Site/
home/ali/lab/p3/www/My Site/css/
home/ali/lab/p3/www/My Site/css/site.css
~~~` },
        { lvl: 'كبير', t: R`لف اللوجات بإيدك بالتاريخ`, what: R`[[rotate-by-name.sh LOG KEEP_DAYS]] لتطبيق بيكتب في ملف واحد ومبيعرفش يلف: بينقل [[app.log]] لـ [[app-YYYY-MM-DD.log]] (التاريخ بتاع امبارح بـ [[date -d yesterday +%F]])، ويضغطه، ويعمل ملف فاضي مكانه، وبيمسح الأرشيفات اللي التاريخ في اسمها أقدم من KEEP_DAYS بمقارنة النص [[YYYY-MM-DD]] بـ [[date -d "N days ago" +%F]] (التواريخ بالشكل ده بتترتب كنصوص). كل خطوة في سطر لوج في [[~/logs/rotate.log]]، والشغل مرتين في نفس اليوم ميعملش حاجة (الملف بتاريخ امبارح موجود). استخدم لوب [[for]] بسيطة على الأرشيفات (جاية بالتفصيل في الوحدة الجاية)، وزوّد [[set -euo pipefail]] لما توصل للدرس بتاعه.`, done: R`بعد تشغيلة: [[app-<امبارح>.log.gz]] موجود و [[zcat]] بيطبع المحتوى القديم، و [[app.log]] موجود وفاضي. تشغيلة تانية: سطر «already rotated» في اللوج ومفيش ملفات جديدة. وأرشيف عملته بإيدك باسم من ٤٠ يوم بيتمسح بـ KEEP_DAYS=30 وأرشيف من ٢٠ يوم بيفضل. وبعدها اقرا درس logrotate في وحدة «سكربتات أتمتة جاهزة» وقارن.`, ext: R`زوّد [[-n]] للتجربة، وخلّيه ياخد أكتر من لوج، وخلّيه يبعت للتطبيق إشارة بعد ما يعمل الملف الجديد.`, sol: R`~~~bash rotate-by-name.sh
#!/usr/bin/env bash
# rotate-by-name.sh LOG KEEP_DAYS: app.log -> app-<yesterday>.log.gz + a new empty app.log,
# and delete app-YYYY-MM-DD.log.gz archives older than KEEP_DAYS. Every step goes to ~/logs/rotate.log
LOG=$1
KEEP=$2
if [[ $# -ne 2 || ! -f $LOG || ! $KEEP =~ ^[0-9]+$ ]]; then
  echo "Usage: rotate-by-name.sh LOG KEEP_DAYS" >&2
  exit 2
fi
RLOG=~/logs/rotate.log
mkdir -p ~/logs
dir=$(dirname "$LOG")
base=$(basename "$LOG" .log)                 # app.log -> app
day=$(date -d yesterday +%F)
arch="$dir/$base-$day.log"

if [[ -e $arch.gz ]]; then
  echo "$(date '+%F %T') $LOG: already rotated for $day" >> "$RLOG"
else
  mv -- "$LOG" "$arch"
  : > "$LOG"                                 # a new empty log for the app
  gzip -- "$arch"
  echo "$(date '+%F %T') $LOG -> $arch.gz" >> "$RLOG"
fi

limit=$(date -d "$KEEP days ago" +%F)
for f in "$dir/$base"-????-??-??.log.gz; do
  [[ -e $f ]] || continue
  d=$__{f%.log.gz}
  d=$__{d: -10}                                # the YYYY-MM-DD at the end of the name
  if [[ $d < $limit ]]; then                 # dates in this form sort as text
    rm -- "$f"
    echo "$(date '+%F %T') deleted $f (older than $limit)" >> "$RLOG"
  fi
done
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، يوم 2026-12-23؛ أرشيفين فاضيين بأسامي من ٤٠ و ٢٠ يوم عملناهم بإيدنا)
$ touch "app-$(date -d '40 days ago' +%F).log.gz" "app-$(date -d '20 days ago' +%F).log.gz"; ls -1
app-2026-11-13.log.gz
app-2026-12-03.log.gz
app.log
rotate-by-name.sh
$ bash rotate-by-name.sh app.log 30; ls -1
app-2026-12-03.log.gz
app-2026-12-22.log.gz
app.log
rotate-by-name.sh
$ zcat "app-$(date -d yesterday +%F).log.gz"
old line 1
old line 2
$ wc -c app.log
0 app.log
$ echo "new line" >> app.log; bash rotate-by-name.sh app.log 30; ls -1
app-2026-12-03.log.gz
app-2026-12-22.log.gz
app.log
rotate-by-name.sh
$ cat ~/logs/rotate.log
2026-12-23 21:47:46 app.log -> ./app-2026-12-22.log.gz
2026-12-23 21:47:46 deleted ./app-2026-11-13.log.gz (older than 2026-11-23)
2026-12-23 21:47:46 app.log: already rotated for 2026-12-22
$ bash rotate-by-name.sh nope.log 30; echo "exit=$?"
Usage: rotate-by-name.sh LOG KEEP_DAYS
exit=2
~~~

**هتشوف إيه:** بعد أول تشغيلة: [[app-2026-12-22.log.gz]] (امبارح) و [[zcat]] بيطبع السطرين القدام، و [[app.log]] موجود و 0 بايت. أرشيف الـ ٤٠ يوم اتمسح (أقدم من [[2026-11-23]]) وأرشيف الـ ٢٠ يوم فضل. التشغيلة التانية: مفيش ملفات جديدة، و [[rotate.log]] فيه «already rotated». واللوج الجديد اللي اتكتب فيه [[new line]] فضل مكانه.

**كل جزء بيعمل إيه:**
- **الفحص الأول:** عدد arguments 2، والملف موجود، و KEEP_DAYS أرقام بس، وإلا Usage و 2.
- **[[basename "$LOG" .log]]:** اسم الملف من غير الفولدر ومن غير [[.log]] ([[app]]).
- **[[date -d yesterday +%F]]:** اللوج اللي بنلفه الصبح فيه شغل امبارح، فبيتسمى بتاريخ امبارح.
- **[[-e $arch.gz]]:** لو أرشيف امبارح موجود يبقى اتلف قبل كده النهارده: سطر في اللوج ومبنعملش حاجة. ده اللي بيخلّي التشغيل مرتين آمن.
- **[[mv]] وبعدين [[: > "$LOG"]] وبعدين [[gzip]]:** ننقل، ونعمل ملف فاضي للتطبيق على طول، وبعدين نضغط (gzip بيمسح الملف الأصلي ويسيب [[.gz]]).
- **[[for f in "$dir/$base"-????-??-??.log.gz]]:** [[?]] = حرف واحد بالظبط، فبيطابق الأرشيفات اللي بالشكل ده بس. وسطر [[-e]] و [[|| continue]] بيعدّي النص نفسه لو مفيش ولا واحد.
- **[[d=$__{d: -10}]]:** آخر 10 حروف بعد ما شلنا [[.log.gz]] = التاريخ.
- **[[[[ $d < $limit ]]]]:** مقارنة نصوص، وده صح هنا لأن [[YYYY-MM-DD]] ترتيبه كنص = ترتيبه كتاريخ (السنة الأول، وكل رقم بخانات ثابتة).
- **[[>> "$RLOG"]]:** كل خطوة سطر بالوقت في [[~/logs/rotate.log]].

**الغلطة اللي ممكن تحصل:** تطبيق فاتح اللوج طول الوقت (مش بيفتحه مع كل سطر) بيفضل يكتب في الملف القديم حتى بعد [[mv]]، لأنه ماسك الملف نفسه مش الاسم. وبعد gzip الملف ده اتمسح، فالسطور الجديدة بتروح في ملف ممسوح و [[app.log]] الجديد فاضي. جرّبناها بـ writer شغال في الخلفية:

~~~text اتشغّل فعلًا (فولدر تاني؛ الـ writer بيكتب tick كل 0.2 ثانية في stdout اللي متوجّه لـ app.log)
$ wc -l app.log
4 app.log
$ bash rotate-by-name.sh app.log 30
$ wc -l app.log
0 app.log
$ ls -l /proc/165/fd/1
l-wx------ 1 ali ali 64 Dec 23 21:47 /proc/165/fd/1 -> /home/ali/lab/p4b/app-2026-12-22.log (deleted)
~~~

عشان كده الـ EXT بتقول «ابعت للتطبيق إشارة» (زي [[kill -HUP]]) عشان يفتح الملف من جديد، وده اللي [[postrotate]] و [[copytruncate]] في logrotate معمولين له. وفي الوحدة الجاية لما تتعلم [[set -euo pipefail]] زوّده في أول السكربت.` },
        { lvl: 'فكرة', t: R`علبة أدوات النصوص بتاعتك`, what: R`لِم النصوص اللي بتعدّلها بإيدك: أسامي ملفات، رسايل commit، نسخ برامج، أسامي branches، تواريخ في تقارير. اعمل لكل واحدة function أو سكربت صغير بـ [[$__{}]] بس من غير sed ولا awk، وحطهم في [[~/bin]].`, done: R`٣ أدوات على الأقل بتستخدمها فعلًا الأسبوع ده، وكل واحدة جرّبتها على اسم فيه مسافة واسم فيه كابيتال واسم فاضي.`, ext: R`اعمل منهم أمر واحد بـ subcommands (زي [[txt slug "..."]] و [[txt stamp file]]) وخلّيهم يقروا من stdin لو مفيش argument.`, sol: R`مثال واحد للفكرة: أمر واحد [[txt]] في [[~/bin]] فيه ٣ أدوات بـ case، كلها بـ [[$__{}]] بس.

~~~bash ~/bin/txt
#!/usr/bin/env bash
# txt slug|stamp|ext TEXT  (no TEXT: reads one line from stdin)
#   slug  "My Trip 2026"   -> my-trip-2026
#   stamp report.pdf       -> report.2026-10-29.pdf   (prints the name, copies nothing)
#   ext   archive.tar.gz   -> gz   (nothing and exit 1 if there is no extension)
cmd=$1
s=$2
if [[ $# -lt 2 && ! -t 0 ]]; then
  read -r s
fi
case $cmd in
  slug)
    s=$__{s,,}
    s=$__{s//[^a-z0-9]/-}
    while [[ $s == *--* ]]; do s=$__{s//--/-}; done
    s=$__{s#-}
    s=$__{s%-}
    if [[ -z $s ]]; then echo "txt slug: nothing left" >&2; exit 1; fi
    echo "$s"
    ;;
  stamp)
    if [[ -z $s ]]; then echo "txt stamp: empty name" >&2; exit 1; fi
    b=$__{s##*/}
    if [[ $__{b#.} == *.* ]]; then
      echo "$__{s%.*}.$(date +%F).$__{s##*.}"
    else
      echo "$s.$(date +%F)"
    fi
    ;;
  ext)
    b=$__{s##*/}
    if [[ $__{b#.} == *.* ]]; then echo "$__{b##*.}"; else exit 1; fi
    ;;
  *)
    sed -n '2,5p' "$0" >&2
    exit 2
    ;;
esac
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (ubuntu:24.04، يوزر ali، ~/bin في الـ PATH، يوم 2026-12-23)
$ txt slug "My Trip: Alex & Cairo 2026"
my-trip-alex-cairo-2026
$ txt slug "Release NOTES v2"
release-notes-v2
$ txt slug ""; echo "exit=$?"
txt slug: nothing left
exit=1
$ txt stamp "My Report.pdf"
My Report.2026-12-23.pdf
$ txt stamp Makefile
Makefile.2026-12-23
$ txt stamp ""; echo "exit=$?"
txt stamp: empty name
exit=1
$ txt ext "Holiday Photo.JPG"
JPG
$ txt ext Makefile; echo "exit=$?"
exit=1
$ txt ext ""; echo "exit=$?"
exit=1
$ git_branch="Feature/Fix Footer"; echo "$git_branch" | txt slug
feature-fix-footer
$ txt < /dev/null; echo "exit=$?"
# txt slug|stamp|ext TEXT  (no TEXT: reads one line from stdin)
#   slug  "My Trip 2026"   -> my-trip-2026
#   stamp report.pdf       -> report.2026-10-29.pdf   (prints the name, copies nothing)
#   ext   archive.tar.gz   -> gz   (nothing and exit 1 if there is no extension)
exit=2
~~~

**هتشوف إيه:** كل أداة اتجرّبت على اسم فيه مسافة وكابيتال واسم فاضي: الـ slug بيطلع سمول بـ [[-]]، و stamp بيحط التاريخ قبل الامتداد (و [[Makefile]] في الآخر)، و ext بيطبع الامتداد أو يخرج 1 من غير كلام. والـ branch جه من stdin بـ pipe. ومن غير أي حاجة بيطبع الاستخدام و 2.

**التصميم وليه:**
- **أمر واحد بـ subcommands:** اسم واحد تفتكره، و [[case $cmd]] بيوزّع.
- **[[! -t 0]]:** [[-t 0]] صح لو stdin ترمنال. لو مش ترمنال (pipe) ومفيش argument، بنقرا سطر. فالاتنين شغالين: [[txt slug "..."]] و [[git branch --show-current | txt slug]].
- **ext بيخرج 1 من غير كلام:** عشان ينفع في [[if ext=$(txt ext "$f"); then]] من غير ما يوسّخ الشاشة.
- **stamp مبينسخش:** بيطبع الاسم بس، فتستخدمه في أي أمر: [[cp report.pdf "$(txt stamp report.pdf)"]].
- **التعليق فوق هو الـ help:** [[sed -n '2,5p' "$0"]] بيطبعه لما الأمر غلط.

**ابني بتاعك:** لِم النصوص اللي عدّلتها بإيدك الأسبوع ده، وزوّد كل واحدة حالة في الـ case، وجرّب كل حالة على اسم فيه مسافة وكابيتال وفاضي زي فوق.` },
      ],
      items: [
        {
          cmd: R`$__{#VAR} و $__{VAR:0:3}`,
          title: "طول النص وجزء منه",
          desc: R`bash يقدر يتعامل مع النصوص جوه المتغيرات من غير أي برنامج خارجي، بكتابة خاصة جوه الأقواس المعقوفة بعد الدولار. [[$__{#NAME}]] بـ [[#]] قبل الاسم بيرجّع طول القيمة: عدد حروفها.

و [[$__{NAME:0:6}]] بياخد جزء: أول رقم مكان البداية (العد من صفر)، والتاني عدد الحروف. فـ [[0:6]] أول ٦ حروف، و [[7:10]] عشر حروف بداية من الحرف رقم ٧. ولو كتبت رقم سالب بياخد من الآخر، بس لازم مسافة قبل الشرطة: [[$__{NAME: -6}]] آخر ٦ حروف.

من غير المسافة، [[$__{NAME:-6}]] حاجة تانية خالص: «القيمة الافتراضية 6» (درس [[$__{VAR:-default}]])، وهترجّع النص كله من غير أي error.`,
          example: R`NAME="backup-2026-09-30.tar.gz"
echo "$__{#NAME}"
echo "$__{NAME:0:6}"
echo "$__{NAME:7:10}"
echo "$__{NAME: -6}"
PASS="secret123"
[[ $__{#PASS} -ge 12 ]] || echo "password too short"`,
          try: R`اطبع أول ٣ حروف من [[$USER]] وطول اسمك، وبعدين جرّب [[echo "$__{NAME:-6}"]] من غير مسافة وشوف طلع إيه.`,
          practice: [
            { lvl: 'سريع', t: R`[[V=$(date +%F)]]، واطبع منها السنة بـ [[$__{V:0:4}]] والشهر بـ [[$__{V:5:2}]] وطولها بـ [[$__{#V}]].`, done: R`السنة والشهر نفس اللي بيطبعه [[date +%Y]] و [[date +%m]]، والطول [[10]].`, sol: R`~~~bash
V=$(date +%F); echo "$V"
echo "year=$__{V:0:4} month=$__{V:5:2} length=$__{#V}"
date +%Y; date +%m
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash، يوم 2026-12-23)
$ V=$(date +%F); echo "$V"
2026-12-23
$ echo "year=$__{V:0:4} month=$__{V:5:2} length=$__{#V}"
year=2026 month=12 length=10
$ date +%Y; date +%m
2026
12
~~~

**ليه كده:** [[$__{V:start:length}]] بيقص من النص: العد بيبدأ من 0، فـ [[0:4]] أول ٤ حروف ([[2026]])، و [[5:2]] بيعدّي [[2026-]] (٥ حروف) وياخد حرفين ([[12]]). و [[$__{#V}]] عدد الحروف: [[YYYY-MM-DD]] دايمًا 10. والنتيجة زي [[date +%Y]] و [[date +%m]] بالظبط.

**الغلطة الشائعة:** تبدأ العد من 1 زي ما بتعد بإيدك، فتكتب [[$__{V:1:4}]]:

~~~text اتشغّل فعلًا (ترمنال bash)
$ V=$(date +%F); echo "$__{V:1:4}"
026-
~~~

أول حرف رقمه 0. ولو محتاج السنة والشهر بس، [[date +%Y]] أوضح؛ القص مفيد لما النص جايلك جاهز (اسم ملف، سطر لوج).` },
            { lvl: 'تطبيق', t: R`اطبع توكن في اللوج من غير ما تكشفه: [[TOKEN=sk_live_abcdef123456]]، اطبع آخر ٤ حروف بس وقبلهم نجوم، وجنبهم الطول.`, done: R`بيطبع [[****3456]] و [[20]]. وأي سطر لوج فيه التوكن كامل يبقى غلطة.`, sol: R`~~~bash
TOKEN=sk_live_abcdef123456
echo "token=****$__{TOKEN: -4} ($__{#TOKEN} chars)"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ TOKEN=sk_live_abcdef123456
$ echo "token=****$__{TOKEN: -4} ($__{#TOKEN} chars)"
token=****3456 (20 chars)
~~~

**ليه كده:** رقم سالب في القص معناه «من الآخر»: [[-4]] = آخر ٤ حروف. و [[$__{#TOKEN}]] = 20، فلو حد شاف اللوج يعرف إن التوكن موجود وطوله مظبوط من غير ما يشوفه.

**الغلطة الشائعة:** تنسى المسافة قبل [[-4]]. [[$__{TOKEN:-4}]] من غير مسافة هي صيغة «القيمة الافتراضية» (درس [[$__{VAR:-default}]]): التوكن مش فاضي، فطبعه **كامل** في اللوج. المسافة أو القوسين بيفرّقوا:

~~~text اتشغّل فعلًا (ترمنال bash)
$ TOKEN=sk_live_abcdef123456
$ echo "token=****$__{TOKEN:-4}"
token=****sk_live_abcdef123456
$ echo "token=****$__{TOKEN:(-4)}"
token=****3456
~~~` },
            { lvl: 'تحدي', t: R`جدول بأسامي اليوزرز من [[/etc/passwd]] في عمود عرضه ٨ بالظبط: [[while IFS=: read -r u _ uid _; do ... done < /etc/passwd]] مع [[$__{u:0:8}]] و [[printf '%-8s %s %s\n']]، والعمود التالت طول الاسم الأصلي [[$__{#u}]].`, done: R`مفيش اسم في العمود الأول أطول من ٨ حروف، وعمود الـ UID كله مبتدي من نفس المكان. والعمود التالت أكبر من 8 بس في الأسامي اللي [[awk -F: 'length($1) > 8' /etc/passwd]] بيطلّعها.`, sol: R`~~~bash users.sh
#!/usr/bin/env bash
# users.sh: user names cut to 8 characters, the UID, and the real name length
while IFS=: read -r u _ uid _; do
  printf '%-8s %s %s\n' "$__{u:0:8}" "$uid" "$__{#u}"
done < /etc/passwd
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 فيه systemd وخدمات، يوزر ali)
$ bash users.sh
root     0 4
daemon   1 6
bin      2 3
sys      3 3
sync     4 4
games    5 5
man      6 3
lp       7 2
mail     8 4
news     9 4
uucp     10 4
proxy    13 5
www-data 33 8
backup   34 6
list     38 4
irc      39 3
_apt     42 4
nobody   65534 6
ubuntu   1000 6
ali      1001 3
systemd- 998 15
messageb 100 10
systemd- 992 15
tcpdump  101 7
dnsmasq  999 7
avahi    102 5
polkitd  990 7
$ awk -F: 'length($1) > 8' /etc/passwd
systemd-network:x:998:998:systemd Network Management:/:/usr/sbin/nologin
messagebus:x:100:101::/nonexistent:/usr/sbin/nologin
systemd-resolve:x:992:992:systemd Resolver:/:/usr/sbin/nologin
~~~

**ليه كده:**
- [[IFS=:]] بيخلي read يقسم السطر على [[:]]، و [[u _ uid _]]: الاسم، والـ [[x]] نرميه في [[_]]، والـ UID، وكل الباقي في آخر [[_]].
- [[$__{u:0:8}]] أول ٨ حروف (لو الاسم أقصر بياخده كله)، و [[%-8s]] بيكمّله بمسافات لـ 8، فالـ UID بيبدأ من نفس العمود.
- [[$__{#u}]] طول الاسم **الأصلي**: 15 و 10 و 15 بالظبط للتلاتة اللي awk طلّعهم ([[systemd-network]] و [[messagebus]] و [[systemd-resolve]]).

**الغلطة الشائعة:** القص بيخلّي اسمين مختلفين شكلهم واحد: [[systemd-network]] و [[systemd-resolve]] الاتنين بقوا [[systemd-]]. عشان كده العمود التالت (الطول) أو علامة زي [[…]] في الآخر بتقول للي بيقرا إن الاسم مقصوص.` },
          ],
          mac: ["both", "شغال في bash 3.2 بتاع الماك، بما فيه الرقم السالب بالمسافة."],
          deep: {
            why: "محتاج تعرف طول باسورد، أو تاخد أول ٧ حروف من commit hash، أو التاريخ من اسم ملف عارف شكله. ممكن تعملها بـ cut و wc، بس كل مرة بتشغّل برنامج جديد، وجوه لوب على آلاف الملفات ده بيبقى بطيء.",
            how: R`الكتابة دي اسمها parameter expansion: bash بيحسب القيمة وهو بيفك المتغير، من غير ما يشغّل أي برنامج.

[[$__{#VAR}]] عدد الحروف مش البايتات، فـ «علي» بتطلع 3 لو لغة الجهاز UTF-8. ومع array، [[$__{#ARR[@]}]] عدد العناصر (درس arrays).

[[$__{VAR:start:length}]]: start من صفر. لو شيلت length بياخد لحد الآخر: [[$__{NAME:7}]]. ولو start أكبر من الطول بيرجع فاضي من غير error.

والمسافة قبل الرقم السالب لأن bash بيقرا [[:-]] على إنها القيمة الافتراضية. وتقدر بدل المسافة تحط الرقم بين أقواس: [[$__{NAME:(-6)}]].`,
            when: "قص commit hash: [[$__{SHA:0:7}]]. تحقق من طول مدخل. تاخد جزء ثابت المكان من اسم ملف أو تاريخ.",
            mistakes: "نسيان المسافة قبل الرقم السالب، فيرجع النص كله من غير ما تاخد بالك. والعد من 1 بدل 0، فتاخد الحروف مزحزحة واحد. ولو مكان الجزء مش ثابت (اسم طوله بيتغير)، القص بالأرقام هيبوظ؛ استخدم القص بنمط (الدرس اللي جاي) أو [[=~]]."
          },
          teach: R`## الفكرة

bash يقدر يعد حروف متغير أو يقص منه حتة، من غير أي برنامج تاني، بكتابة جوه الأقواس المعقوفة. اتجرب في container أوبونتو 24.04 (bash 5.2، ولغة [[C.UTF-8]]).

---

## ١. [[NAME="backup-2026-09-30.tar.gz"]]

النص اللي هنقص منه. أماكن الحروف بتتعد من **صفر**:

| الحروف | الأماكن |
|---|---|
| [[backup]] | 0 لـ 5 |
| [[-]] | 6، الشرطة اللي بعد backup |
| [[2026-09-30]] | 7 لـ 16 |
| [[.]] | 17، النقطة اللي قبل الامتداد |
| [[tar.gz]] | 18 لـ 23 |

---

## ٢. [[echo "$__{#NAME}"]]

[[#]] قبل الاسم = الطول:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ NAME="backup-2026-09-30.tar.gz"
$ echo "$__{#NAME}"
24
~~~

آخر مكان 23 والعد من صفر، فالعدد 24. والطول بالحروف مش البايتات: [[علي]] طلعت 3، ونفسها مع [[LC_ALL=C]] (لغة من غير UTF-8) طلعت 6، لأن كل حرف عربي بايتين:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ echo "$LANG"; x="علي"; echo "$__{#x}"
C.UTF-8
3
$ ( LC_ALL=C; echo "$__{#x}" )
6
~~~

---

## ٣. [[echo "$__{NAME:0:6}"]]

[[:البداية:العدد]]: ابدأ من 0 وخد 6 حروف:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ echo "$__{NAME:0:6}"
backup
~~~

---

## ٤. [[echo "$__{NAME:7:10}"]]

ابدأ من مكان 7 (أول حرف بعد [[backup-]]) وخد 10:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ echo "$__{NAME:7:10}"
2026-09-30
$ echo "$__{NAME:7}"
2026-09-30.tar.gz
$ echo "[$__{NAME:50}]"
[]
~~~

ولو شيلت العدد ([[$__{NAME:7}]]) بياخد للآخر: [[2026-09-30.tar.gz]]. ولو البداية بعد آخر النص ([[$__{NAME:50}]]) بيرجع فاضي من غير error.

---

## ٥. [[echo "$__{NAME: -6}"]]

رقم سالب = عد من الآخر: آخر 6 حروف:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ echo "$__{NAME: -6}"
tar.gz
~~~

والمسافة قبل [[-]] هي كل الحكاية:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ echo "$__{NAME: -6}"
tar.gz
$ echo "$__{NAME:(-6)}"
tar.gz
$ echo "$__{NAME:-6}"
backup-2026-09-30.tar.gz
~~~

من غير مسافة bash قرا [[:-]] «القيمة الافتراضية» (درس [[$__{VAR:-default}]])، و NAME مش فاضي فرجع كله. والأقواس بديل للمسافة.

---

## ٦ و ٧. فحص طول باسورد

~~~bash
PASS="secret123"
[[ $__{#PASS} -ge 12 ]] || echo "password too short"
~~~

[[$__{#PASS}]] = 9، و [[-ge]] (greater or equal) أكبر أو يساوي 12؟ لأ، فالشرط رجع 1، و [[||]] بتشغّل اللي بعدها لما اللي قبلها يفشل:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ PASS="secret123"
$ echo "$__{#PASS}"
9
$ [[ $__{#PASS} -ge 12 ]] || echo "password too short"
password too short
~~~

---

## الخلاصة

| الكتابة | الناتج هنا |
|---|---|
| [[$__{#NAME}]] | 24، عدد الحروف كلها |
| [[$__{NAME:0:6}]] | backup، أول ٦ حروف |
| [[$__{NAME:7:10}]] | 2026-09-30، ١٠ حروف من مكان 7 |
| [[$__{NAME:7}]] | من 7 للآخر |
| [[$__{NAME: -6}]] | tar.gz (المسافة إجبارية) |

وكله شغال في bash 3.2 بتاع الماك. جربناه في الـ image الرسمية [[bash:3.2]]، وأول سطر في الناتج هو الدرس ده:

~~~text اتشغّل فعلًا (docker image bash:3.2، نفس نسخة bash اللي على الماك بس على لينكس)
$ bash --version | head -1
GNU bash, version 3.2.57(1)-release (x86_64-pc-linux-musl)
$ cat p.sh
NAME="backup-2026-09-30.tar.gz"
echo "$__{#NAME} $__{NAME:0:6} $__{NAME:7:10} $__{NAME: -6}"
FILE="/home/ali/photos/trip.final.jpg"
echo "$__{FILE##*/} $__{FILE%/*} $__{FILE%%.*}"
FILE="My Holiday Photo.JPG"
echo "$__{FILE// /-}"
echo "$__{FILE,,}"
echo "after"
$ bash p.sh; echo "exit=$?"
24 backup 2026-09-30 tar.gz
trip.final.jpg /home/ali/photos /home/ali/photos/trip
My-Holiday-Photo.JPG
p.sh: line 7: $__{FILE,,}: bad substitution
after
exit=0
$ echo 'My Holiday Photo.JPG' | tr '[:upper:]' '[:lower:]'
my holiday photo.jpg
~~~`,
          lines: [
            R`اسم باك أب بشكل ثابت: كلمة، وشرطة، وتاريخ، وامتداد. هنقص منه حتت بمكانها، والأماكن بتبدأ من 0 مش 1.`,
            R`[[#]] قبل اسم المتغير جوه [[$__{}]] بترجّع طوله بالحروف: [[24]]. مفيد تتأكد من طول مدخل (باسورد أو كود) قبل ما تستخدمه.`,
            R`الشكل [[$__{VAR:start:length}]]: ابدأ من مكان 0 (أول حرف) وخد 6 حروف، فيطبع [[backup]].`,
            R`ابدأ من مكان 7 (أول 7 حروف هما [[backup-]] من 0 لـ 6) وخد 10، فيطبع التاريخ [[2026-09-30]]. ده شغال بس لأن الشكل ثابت؛ لو الكلمة اللي في الأول طولها اتغيّر الأماكن هتبوظ، ووقتها استخدم [[%]] و [[#]] من الدرس اللي جاي.`,
            R`رقم سالب يعني عدّ من الآخر: آخر 6 حروف، [[tar.gz]]. المسافة قبل الشرطة لازمة: [[$__{NAME:-6}]] من غيرها معناها «القيمة الافتراضية 6» وبتطبع الاسم كله.`,
            R`باسورد للتجربة طوله 9 حروف بس، عشان نشوف التحذير في السطر اللي جاي بيطلع.`,
            R`[[-ge]] أكبر من أو يساوي، يعني الاختبار بيسأل «الطول 12 أو أكتر؟». و [[||]] بتشغّل اللي بعدها بس لو الاختبار فشل، ولأن 9 أقل من 12 بيطبع [[password too short]]. شكل مختصر بدل [[if]] لما الرد سطر واحد.`
          ],
          sol: R`المثال بيطبع [[24]] و [[backup]] و [[2026-09-30]] و [[tar.gz]] و [[password too short]] (لأن secret123 تسع حروف). ولو اسمك ali: [[$__{USER:0:3}]] بيطبع [[ali]] و [[$__{#USER}]] بيطبع [[3]].

و [[$__{NAME:-6}]] من غير مسافة بيطبع [[backup-2026-09-30.tar.gz]] كله: ده مش قص، ده «لو NAME فاضي خد 6»، و NAME مش فاضي فرجع زي ما هو. عشان كده المسافة في [[$__{NAME: -6}]] مش شكل، دي بتغيّر المعنى.`,
          ref: [
            { t: R`bash(1): Parameter Expansion ($__{#parameter} و $__{parameter:offset:length})`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: Parameter Expansion ($__{#parameter})`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" },
          ],
          pre: [
            "bash/VAR=value",
            "bash/${VAR:-default}",
            "bash/read",
          ],
        },
        {
          cmd: R`$__{VAR%.*} و $__{VAR##*.}`,
          title: "شيل من الأول أو الآخر: الامتداد واسم الملف",
          desc: R`أربع علامات بتشيل جزء من أول أو آخر القيمة بنمط زي الـ wildcards: [[#]] بتشيل من الأول و [[%]] بتشيل من الآخر. علامة واحدة بتشيل أقصر جزء يطابق، واتنين ([[##]] أو [[%%]]) أطول جزء. وعلى الكيبورد [[#]] (Shift+3) قبل [[$]] و [[%]] (Shift+5) بعده، زي ما هم بيشيلوا من قبل ومن بعد.

أشهر استخدام مع أسامي الملفات: [[$__{f%.*}]] بتشيل من الآخر أقصر «نقطة وأي حاجة»، فيفضل الاسم من غير الامتداد. و [[$__{f##*.}]] بتشيل من الأول أطول «أي حاجة ونقطة»، فيفضل الامتداد بس. و [[$__{f##*/}]] اسم الملف من غير المسار (زي basename)، و [[$__{f%/*}]] المسار من غير اسم الملف (زي dirname).

ده اللي هتستخدمه في أي لوب بيحوّل ملفات: [[mv "$f" "$__{f%.*}.txt"]] بيغيّر الامتداد. وخلي بالك: ملف من غير امتداد خالص، [[$__{f##*.}]] بترجّع الاسم كله.`,
          example: R`FILE="/home/ali/photos/trip.final.jpg"
echo "$__{FILE##*/}"
echo "$__{FILE%/*}"
NAME="$__{FILE##*/}"
echo "$__{NAME%.*}"
echo "$__{NAME%%.*}"
echo "$__{NAME##*.}"
echo "$__{NAME#trip.}"`,
          try: R`في فولدر فيه ملفات اطبع لكل ملف اسمه من غير امتداد وامتداده لوحده: [[for f in *.*; do echo "$__{f%.*} | $__{f##*.}"; done]]. وجرّبه على ملف اسمه [[backup.tar.gz]].`,
          practice: [
            { lvl: 'سريع', t: R`[[f=/var/log/nginx/access.log.2.gz]]: اطبع الفولدر، واسم الملف ([[b]])، وآخر امتداد، والاسم لحد أول نقطة.`, done: R`[[/var/log/nginx]] و [[access.log.2.gz]] و [[gz]] و [[access]]. و [[$__{b%.*}]] (نقطة واحدة من الآخر) بيطبع [[access.log.2]].`, sol: R`~~~bash
f=/var/log/nginx/access.log.2.gz
echo "$__{f%/*}"
b=$__{f##*/}; echo "$b"
echo "$__{b##*.}"
echo "$__{b%%.*}"
echo "$__{b%.*}"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ f=/var/log/nginx/access.log.2.gz
$ echo "$__{f%/*}"
/var/log/nginx
$ b=$__{f##*/}; echo "$b"
access.log.2.gz
$ echo "$__{b##*.}"
gz
$ echo "$__{b%%.*}"
access
$ echo "$__{b%.*}"
access.log.2
~~~

**ليه كده:** [[#]] بيشيل من الأول و [[%]] من الآخر. واحدة ([[#]] أو [[%]]) بتشيل **أقصر** حاجة تطابق، واتنين ([[##]] أو [[%%]]) **أطول** حاجة:
- [[$__{f%/*}]]: أقصر [[/حاجة]] من الآخر = [[/access.log.2.gz]]، فاضل الفولدر.
- [[$__{f##*/}]]: أطول [[حاجة/]] من الأول = الفولدر كله، فاضل اسم الملف.
- [[$__{b##*.}]]: شال لحد آخر نقطة = [[gz]]. و [[$__{b%%.*}]]: شال من أول نقطة = [[access]]. و [[$__{b%.*}]]: شال آخر نقطة بس = [[access.log.2]].

**الغلطة الشائعة:** تلخبط الاتجاه. طريقة تفتكر: على الكيبورد [[#]] (Shift+3) قبل [[%]] (Shift+5)، فـ [[#]] للأول و [[%]] للآخر. وعلى مسار بيخلص بـ [[/]] (زي [[/var/www/]]) [[$__{f##*/}]] بيطلّع نص فاضي، فشيل الـ [[/]] الأول بـ [[$__{f%/}]] (المشروع «اسم أرشيف ذكي»):

~~~text اتشغّل فعلًا (ترمنال bash)
$ p=/var/www/; echo "[$__{p##*/}]"
[]
$ p=$__{p%/}; echo "[$__{p##*/}]"
[www]
~~~` },
            { lvl: 'تطبيق', t: R`في فولدر تجربة فيه [[a.jpeg]] و [["My Photo.jpeg"]]، غيّر كل [[.jpeg]] لـ [[.jpg]] بلوب و [[mv -n -- "$f" "$__{f%.jpeg}.jpg"]].`, done: R`[[ls]] مفيهوش [[.jpeg]] خالص، و [[My Photo.jpg]] بالمسافة سليم، وعدد الملفات زي ما هو.`, sol: R`~~~bash jpeg2jpg.sh
#!/usr/bin/env bash
# jpeg2jpg.sh: rename every *.jpeg in the current folder to *.jpg
for f in *.jpeg; do
  [[ -e $f ]] || continue            # no .jpeg at all: the pattern stays as text
  mv -n -- "$f" "$__{f%.jpeg}.jpg"
done
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، فولدر تجربة)
$ touch a.jpeg "My Photo.jpeg" notes.txt; ls -1 | wc -l
4
$ cat jpeg2jpg.sh
#!/usr/bin/env bash
# jpeg2jpg.sh: rename every *.jpeg in the current folder to *.jpg
for f in *.jpeg; do
  [[ -e $f ]] || continue            # no .jpeg at all: the pattern stays as text
  mv -n -- "$f" "$__{f%.jpeg}.jpg"
done
$ bash jpeg2jpg.sh; ls -1
My Photo.jpg
a.jpg
jpeg2jpg.sh
notes.txt
$ ls -1 | wc -l
4
~~~

**ليه كده:**
- [[for f in *.jpeg]]: الـ glob بيدّي كل اسم كعنصر كامل، حتى لو فيه مسافة.
- [[$__{f%.jpeg}.jpg]]: بيشيل [[.jpeg]] من الآخر ويحط [[.jpg]].
- [["$f"]] بالتنصيص و [[--]] قبلهم: [[My Photo.jpeg]] بيوصل لـ mv argument واحد، واسم بيبدأ بـ [[-]] ميتقريش option.
- [[mv -n]]: لو [[a.jpg]] موجود قبل كده مبيكتبش فوقه (جرّبناها تحت).
- سطر [[-e]] و [[|| continue]]: لو مفيش ولا [[.jpeg]]، الـ glob بيفضل النص [[*.jpeg]] نفسه، والسطر ده بيعدّيه.

العدد قبل وبعد 4: محدش اتمسح ولا اتكتب فوق حد.

**الغلطة الشائعة:** تلف على [[$(ls *.jpeg)]]. ناتج ls بيتقسم على المسافات، فـ [[My Photo.jpeg]] بقى كلمتين ومتغيرش:

~~~text اتشغّل فعلًا (فولدر تاني فاضي)
$ touch a.jpeg "My Photo.jpeg"
$ for f in $(ls *.jpeg); do mv -n -- "$f" "$__{f%.jpeg}.jpg"; done
mv: cannot stat 'My': No such file or directory
mv: cannot stat 'Photo.jpeg': No such file or directory
$ ls -1
My Photo.jpeg
a.jpg
~~~

و [[-n]] لما الاسم الجديد موجود: الملف القديم زي ما هو والـ [[.jpeg]] فضل مكانه عشان تقرر انت:

~~~text اتشغّل فعلًا (فولدر تالت)
$ echo old > b.jpg; echo new > b.jpeg
$ mv -n -- b.jpeg b.jpg; cat b.jpg; ls -1
mv: not replacing 'b.jpg'
old
b.jpeg
b.jpg
~~~` },
            { lvl: 'تحدي', t: R`[[stamp.sh FILE]] بيعمل نسخة والتاريخ قبل الامتداد: [[config.yaml]] تبقى [[config.2026-10-29.yaml]]. وخلّيه يتعامل صح مع ملف من غير امتداد ([[Makefile]]) وملف مخفي ([[.env]]).`, done: R`[[Makefile]] بيبقى [[Makefile.DATE]] مش [[Makefile.DATE.Makefile]]، و [[.env]] بيبقى [[.env.DATE]] مش [[.DATE.env]]. والفخ اللي لازم تفحصه: [[$__{f%.*}]] على [[Makefile]] بيرجّع الاسم زي ما هو، وعلى [[.env]] بيرجّع نص فاضي.`, sol: R`~~~bash stamp.sh
#!/usr/bin/env bash
# stamp.sh FILE: copy FILE with today's date before the extension
#   config.yaml -> config.2026-10-29.yaml   Makefile -> Makefile.2026-10-29   .env -> .env.2026-10-29
f="$1"
if [[ ! -f $f ]]; then
  echo "Usage: stamp.sh FILE" >&2
  exit 2
fi
d=$(date +%F)
dir=""
[[ $f == */* ]] && dir="$__{f%/*}/"
b=$__{f##*/}                 # the name without folders
name=$__{b#.}                # ignore a leading dot when looking for an extension
if [[ $name == *.* ]]; then
  new="$__{b%.*}.$d.$__{b##*.}"
else
  new="$b.$d"
fi
if [[ -e $dir$new ]]; then
  echo "stamp.sh: $dir$new already exists" >&2
  exit 1
fi
cp -p -- "$f" "$dir$new"
echo "$dir$new"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، يوم 2026-12-23)
$ echo "port: 80" > config.yaml; echo "all:" > Makefile; echo "KEY=1" > .env
$ bash stamp.sh config.yaml
config.2026-12-23.yaml
$ bash stamp.sh Makefile
Makefile.2026-12-23
$ bash stamp.sh .env
.env.2026-12-23
$ bash stamp.sh .env; echo "exit=$?"
stamp.sh: .env.2026-12-23 already exists
exit=1
$ bash stamp.sh nope; echo "exit=$?"
Usage: stamp.sh FILE
exit=2
$ ls -A1
.env
.env.2026-12-23
Makefile
Makefile.2026-12-23
config.2026-12-23.yaml
config.yaml
stamp.sh
~~~

**ليه كده:**
- [[dir]] و [[b]]: بنفصل الفولدر عن الاسم، عشان [[conf/app.yaml]] نشتغل على [[app.yaml]] بس، والنقطة اللي في اسم فولدر متلخبطناش.
- [[name=$__{b#.}]]: بنشيل نقطة البداية **للفحص بس**. [[.env]] بقت [[env]] مفيهاش نقطة، فيعني مفيش امتداد.
- [[[[ $name == *.* ]]]]: فيه امتداد؟ لو أيوه: [[$__{b%.*}]] (الاسم) + التاريخ + [[$__{b##*.}]] (الامتداد). لو لأ: التاريخ في الآخر.
- [[-e]] قبل النسخ: تشغيلة تانية في نفس اليوم بترفض بـ 1 بدل ما تكتب فوق نسخة النهارده.

**الغلطة الشائعة:** تكتب [[$__{f%.*}.$d.$__{f##*.}]] على طول من غير فحص. ده الفخ اللي التمرين بيسأل عليه:

~~~text اتشغّل فعلًا (ترمنال bash)
$ f=Makefile; echo "[$__{f%.*}]"
[Makefile]
$ f=.env; echo "[$__{f%.*}]"
[]
~~~

[[Makefile]] مفيهوش نقطة، فـ [[%.*]] مشالش حاجة و [[##*.]] كمان رجّع الاسم كله: النتيجة [[Makefile.DATE.Makefile]]. و [[.env]] النقطة في أولها، فـ [[%.*]] شال كل حاجة ورجّع فاضي: [[.DATE.env]].` },
          ],
          mac: ["both", "شغال في bash 3.2 بتاع الماك زي ما هو."],
          deep: {
            why: "في السكربتات طول الوقت محتاج «الاسم من غير الامتداد» عشان تعمل نسخة بامتداد تاني، أو «الامتداد» عشان تختار تعمل إيه، أو «اسم الملف من غير المسار». [[basename]] و [[dirname]] بيعملوا جزء من ده، بس كل واحد برنامج بيتشغّل، وجوه لوب على آلاف الملفات الفرق بيبان.",
            how: R`النمط هنا wildcards مش regex: [[*]] أي حاجة، و [[?]] حرف واحد.

خد [[trip.final.jpg]]: [[%.*]] بتدوّر من الآخر على أقصر حاجة شكلها «نقطة وبعدها أي حاجة»، وهي [[.jpg]]، فيفضل [[trip.final]]. و [[%%.*]] بتاخد أطول واحدة، وهي [[.final.jpg]]، فيفضل [[trip]]. و [[##*.]] من الأول أطول «أي حاجة ونقطة»، وهي [[trip.final.]]، فيفضل [[jpg]].

ولو النمط مطابقش، القيمة بترجع زي ما هي من غير error، وده سبب إن ملف من غير امتداد بيرجّع اسمه كامل مع [[##*.]]. لو ده يفرق معاك، اتأكد الأول إن فيه نقطة: [[$f == *.*]] جوه الأقواس المزدوجة.

والنمط ممكن يبقى نص ثابت: [[$__{NAME#trip.}]] بتشيل «trip.» من الأول لو موجودة، و [[$__{VERSION#v}]] بتشيل الـ v من v2.1.`,
            when: "تحويل ملفات (صورة لصورة، فيديو لصوت)، وتغيير امتدادات، وتنظيم ملفات حسب الامتداد (درس organize.sh)، وشيل بادئة أو لاحقة ثابتة من قيمة.",
            mistakes: R`[[%%.*]] بدل [[%.*]] مع اسم فيه أكتر من نقطة، فـ [[my.photo.jpg]] تبقى [[my]] بس. و [[.tar.gz]]: [[$__{f%.*}]] بتشيل [[.gz]] بس، فلو عايز تشيل الاتنين اكتب [[$__{f%.tar.gz}]]. ونسيان علامات التنصيص حوالين النتيجة لما الاسم فيه مسافات.`
          },
          teach: R`## الفكرة

٤ علامات بتشيل حتة من أول أو آخر القيمة لو طابقت نمط wildcards:

| العلامة | بتشيل من | قد إيه |
|---|---|---|
| [[#]] | الأول | أقصر حتة تطابق |
| [[##]] | الأول | أطول حتة تطابق |
| [[%]] | الآخر | أقصر حتة تطابق |
| [[%%]] | الآخر | أطول حتة تطابق |

اتجرب في container أوبونتو 24.04 على مسار [[/home/ali/photos/trip.final.jpg]]، واسمه فيه نقطتين عشان الفرق بين القصير والطويل يبان.

---

## ١. [[echo "$__{FILE##*/}"]]

النمط [[*/]] = «أي حاجة وبعدها [[/]]». و [[##]] من الأول أطول واحدة، يعني لحد **آخر** [[/]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ FILE="/home/ali/photos/trip.final.jpg"
$ echo "$__{FILE##*/}"
trip.final.jpg
~~~

اسم الملف بس، زي [[basename]].

---

## ٢. [[echo "$__{FILE%/*}"]]

النمط [[/*]] = «[[/]] وبعدها أي حاجة»، و [[%]] من الآخر أقصر واحدة، يعني من آخر [[/]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ echo "$__{FILE%/*}"
/home/ali/photos
~~~

الفولدر بس، زي [[dirname]].

---

## ٣. [[NAME="$__{FILE##*/}"]]

احفظ اسم الملف لوحده عشان نكمّل عليه.

---

## ٤ و ٥. [[%.*]] مقابل [[%%.*]]

النمط [[.*]] = «نقطة وأي حاجة بعدها». في [[trip.final.jpg]] فيه حتتين بيطابقوا من الآخر: [[.jpg]] (الأقصر) و [[.final.jpg]] (الأطول):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ NAME="$__{FILE##*/}"
$ echo "$__{NAME%.*}"
trip.final
$ echo "$__{NAME%%.*}"
trip
~~~

---

## ٦. [[echo "$__{NAME##*.}"]]

من الأول أطول «أي حاجة ونقطة»، يعني [[trip.final.]]، فيفضل الامتداد:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ echo "$__{NAME##*.}"
jpg
~~~

---

## ٧. [[echo "$__{NAME#trip.}"]]

النمط ممكن يبقى نص ثابت: شيل [[trip.]] من الأول:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ echo "$__{NAME#trip.}"
final.jpg
$ echo "$__{NAME#*.}"
final.jpg
~~~

و [[$__{NAME#*.}]] (أقصر «أي حاجة ونقطة») طلعت نفس الناتج.

---

## في لوب، وحالات غريبة

جربنا لوب الـ try في فولدر فيه [[notes.txt]] و [[photo.jpg]] و [[backup.tar.gz]] و [[README]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob؛ فولدر فيه notes.txt و photo.jpg و backup.tar.gz و README)
$ touch notes.txt photo.jpg backup.tar.gz README
$ for f in *.*; do echo "$__{f%.*} | $__{f##*.}"; done
backup.tar | gz
notes | txt
photo | jpg
$ for f in *; do echo "$__{f%.*} | $__{f##*.}"; done
README | README
backup.tar | gz
notes | txt
photo | jpg
$ f=backup.tar.gz; echo "$__{f%%.*}"; echo "$__{f%.tar.gz}"
backup
backup
~~~

- [[backup.tar.gz]] اتقسمت عند آخر نقطة بس. لـ [[backup]] لوحدها: [[$__{f%%.*}]] أو [[$__{f%.tar.gz}]].
- [[README]] مظهرتش لأن [[*.*]] محتاجة نقطة. ولما لفينا على [[*]] طلعت [[README | README]]: النمط مطابقش، فالقيمة رجعت زي ما هي من غير error.

---

## الخلاصة

| الكتابة | على trip.final.jpg بمساره |
|---|---|
| [[$__{FILE##*/}]] | trip.final.jpg، اسم الملف من غير الفولدر (basename) |
| [[$__{FILE%/*}]] | /home/ali/photos، الفولدر من غير اسم الملف (dirname) |
| [[$__{NAME%.*}]] | trip.final (من غير آخر امتداد) |
| [[$__{NAME%%.*}]] | trip (من غير أي امتداد) |
| [[$__{NAME##*.}]] | jpg، الامتداد اللي بعد آخر نقطة |

وكله شغال في bash 3.2 بتاع الماك. جربناه في الـ image الرسمية [[bash:3.2]]، وتاني سطر في الناتج هو الدرس ده:

~~~text اتشغّل فعلًا (docker image bash:3.2، نفس نسخة bash اللي على الماك بس على لينكس)
$ bash --version | head -1
GNU bash, version 3.2.57(1)-release (x86_64-pc-linux-musl)
$ cat p.sh
NAME="backup-2026-09-30.tar.gz"
echo "$__{#NAME} $__{NAME:0:6} $__{NAME:7:10} $__{NAME: -6}"
FILE="/home/ali/photos/trip.final.jpg"
echo "$__{FILE##*/} $__{FILE%/*} $__{FILE%%.*}"
FILE="My Holiday Photo.JPG"
echo "$__{FILE// /-}"
echo "$__{FILE,,}"
echo "after"
$ bash p.sh; echo "exit=$?"
24 backup 2026-09-30 tar.gz
trip.final.jpg /home/ali/photos /home/ali/photos/trip
My-Holiday-Photo.JPG
p.sh: line 7: $__{FILE,,}: bad substitution
after
exit=0
$ echo 'My Holiday Photo.JPG' | tr '[:upper:]' '[:lower:]'
my holiday photo.jpg
~~~`,
          lines: [
            R`مسار كامل لصورة، واسمها فيه نقطتين عمدًا، عشان تشوف الفرق بين القص الأقصر والأطول.`,
            R`[[#]] بتقص من الأول، و [[##]] أطول جزء يطابق النمط [[*/]] (أي حاجة بتخلص بـ [[/]])، يعني لحد آخر [[/]]. الناتج اسم الملف بس [[trip.final.jpg]]، زي أمر [[basename]] بس من غير ما تشغّل برنامج.`,
            R`[[%]] بتقص من الآخر أقصر جزء يطابق [[/*]]، يعني آخر [[/]] واللي بعدها، فيفضل الفولدر [[/home/ali/photos]]، زي [[dirname]].`,
            R`بنحفظ اسم الملف في [[NAME]] عشان نشتغل عليه في السطور اللي جاية. العمليات دي بترجّع نص جديد ومبتغيّرش [[FILE]] نفسه.`,
            R`[[%.*]] بتقص من الآخر أقصر جزء بيبدأ بنقطة، يعني آخر امتداد بس: [[trip.final]]. مفيد تغيّر الامتداد: [[$__{NAME%.*}.png]].`,
            R`[[%%]] بتقص أطول جزء من الآخر، يعني من أول نقطة لحد الآخر: [[trip]]. كويس مع [[a.tar.gz]]، بس مع اسم زي [[my.report.v2.pdf]] هيضيع جزء من الاسم.`,
            R`[[##*.]] بتقص من الأول لحد آخر نقطة، فيفضل الامتداد [[jpg]]. خلي بالك: لو الاسم مفيهوش نقطة خالص (زي [[README]]) مفيش حاجة بتتقص وبيرجّع الاسم كله.`,
            R`[[#]] مع نص ثابت: بتشيل [[trip.]] من الأول لو الاسم بيبدأ بيها، فيطبع [[final.jpg]]. ولو مش بيبدأ بيها، الاسم بيرجع زي ما هو من غير error.`
          ],
          sol: R`لكل ملف بيطبع سطر زي [[notes | txt]] و [[photo | jpg]]. ولـ [[backup.tar.gz]]: [[backup.tar | gz]]، لأن [[%.*]] بتشيل أقصر امتداد بس. لو عايز [[backup]] لوحدها استخدم [[$__{f%%.*}]]، أو [[$__{f%.tar.gz}]] لو عارف الامتداد.

والملفات اللي من غير نقطة خالص (زي [[README]]) مش هتظهر، لأن النمط [[*.*]] مش بيمسكها. ولو لفيت على [[*]] بدلها، هتلاقي [[README | README]]: النمط مطابقش فالقيمة رجعت زي ما هي في الناحيتين.`,
          ref: [
            { t: R`bash(1): Parameter Expansion (# و ## و % و %%)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`POSIX: Parameter Expansion (Remove Smallest/Largest Suffix/Prefix Pattern)`, url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html" },
          ],
          pre: [
            "bash/${#VAR} و ${VAR:0:3}",
            "bash/mv",
            "bash/VAR=value",
          ],
        },
        {
          cmd: R`$__{VAR/old/new} و $__{VAR,,}`,
          title: "استبدل جوه النص، وكابيتال وسمول",
          desc: R`[[$__{FILE/ /-}]] بيستبدل أول مسافة بشرطة، و [[$__{FILE// /-}]] (شرطتين مايلتين في الأول) بيستبدل كل المسافات. الشكل: اسم المتغير، و [[/]] وبعدها اللي هيتشال، و [[/]] وبعدها البديل. والنتيجة بتتطبع أو تتحط مكانها، والمتغير نفسه مبيتغيرش إلا لو حفظتها فيه.

و [[$__{FILE,,}]] بيحوّل كل الحروف لسمول، و [[$__{FILE^^}]] لكابيتال، و [[$__{FILE^}]] أول حرف بس كابيتال. ده مفيد تخلي مقارنة متفرقش بين [[JPG]] و [[jpg]]، أو توحّد أسامي ملفات.

ولو اللي هتستبدله هو [[/]] نفسها، حط قبلها backslash: [[$__{BRANCH//\//-}]] بيحوّل [[feature/login]] لـ [[feature-login]]. وخلي بالك: [[,,]] و [[^^]] محتاجين bash 4 أو أحدث، ومش موجودين في bash 3.2 بتاع الماك.`,
          example: R`FILE="My Holiday Photo.JPG"
echo "$__{FILE/ /-}"
echo "$__{FILE// /-}"
echo "$__{FILE,,}"
echo "$__{FILE^^}"
NEW="$__{FILE// /-}"
echo "$__{NEW,,}"
BRANCH="feature/login-page"
echo "$__{BRANCH//\//-}"`,
          try: R`حوّل اسم branch زي [[Feature/Add Login]] لاسم ينفع يبقى اسم فولدر: سمول، ومن غير [[/]] ولا مسافات.`,
          practice: [
            { lvl: 'سريع', t: R`[[URL="http://example.com/a"]]: حوّلها لـ https بـ [[$__{URL/http:/https:}]]، واطبع [[$USER]] كابيتال بـ [[^^]].`, done: R`بيطبع [[https://example.com/a]] واسمك كله كابيتال. ولو على bash 3.2 بتاع الماك، [[^^]] هيطلّع [[bad substitution]] زي ما الملاحظة بتقول، فجرّب [[tr]].`, sol: R`~~~bash
URL="http://example.com/a"; echo "$__{URL/http:/https:}"
echo "$__{USER^^}"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2، يوزر ali)
$ URL="http://example.com/a"; echo "$__{URL/http:/https:}"
https://example.com/a
$ echo "$__{USER^^}"
ALI
~~~

**ليه كده:** [[$__{VAR/old/new}]] بيبدّل **أول** مرة يلاقي [[old]]، و [[^^]] بيحوّل كله كابيتال. الاتنين مبيغيّروش المتغير نفسه، بيطبعوا نسخة.

**الغلطة الشائعة:** تستخدم [[^^]] و [[,,]] في سكربت هيتشغّل على ماك. دول جم في bash 4، والماك عليه 3.2. جرّبناها في image الرسمية [[bash:3.2]]، ومعاها البديل اللي شغال في أي مكان:

~~~text اتشغّل فعلًا (docker run bash:3.2)
$ cat up.sh; bash up.sh; echo $?
echo "$__{USER^^}"
up.sh: line 1: $__{USER^^}: bad substitution
1
$ echo "$USER" | tr a-z A-Z
ALI
~~~` },
            { lvl: 'تطبيق', t: R`اسم image لـ Docker من اسم branch: [[B='feature/Add-Login_v2']]، خلّيه سمول و [[/]] تبقى [[-]].`, done: R`بيطبع [[feature-add-login_v2]] بالظبط، من غير [[/]] ولا حروف كابيتال (اسم الـ image في Docker لازم يبقى سمول).`, sol: R`~~~bash
B='feature/Add-Login_v2'
b=$__{B,,}; echo "$__{b//\//-}"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ B='feature/Add-Login_v2'
$ b=$__{B,,}; echo "$__{b//\//-}"
feature-add-login_v2
~~~

**ليه كده:** خطوتين: [[$__{B,,}]] سمول في متغير جديد، وبعدين [[$__{b//\//-}]]: الـ [[//]] الأولانية معناها «كل مرة» مش أول مرة بس، و [[\/]] هي الـ [[/]] اللي بندوّر عليها (بالـ backslash عشان متتقريش فاصل)، و [[-]] البديل. الـ [[_]] فضلت لأن قواعد أسامي الـ images في دوكيومنتيشن Docker بتسمح بيها (والحروف الكابيتال لأ).

**الغلطة الشائعة:** تحاول تعمل الاتنين في expansion واحد زي [[$__{B,,//\//-}]]. مفيش error، بس مفيش حاجة اتغيرت: bash قرا اللي بعد [[,,]] على إنه pattern للحروف اللي تتحوّل سمول (صيغة [[$__{B,,pattern}]])، والـ pattern ده مطابقش ولا حرف:

~~~text اتشغّل فعلًا (ترمنال bash)
$ B='feature/Add-Login_v2'
$ echo "$__{B,,//\//-}"
feature/Add-Login_v2
$ echo "$B" | tr "A-Z/" "a-z-"
feature-add-login_v2
~~~

فيا إما متغير وسيط زي الحل، يا إما [[tr]] زي آخر سطر.` },
            { lvl: 'تحدي', t: R`slug لعنوان مقال: [["My Trip: Alex & Cairo 2026"]]. كل حاجة مش حرف أو رقم تبقى [[-]] ([[$__{s//[^a-zA-Z0-9]/-}]])، وسمول، وشيل الـ [[--]] المتكررة بلوب [[while]]، وشيل [[-]] من الأول والآخر بـ [[#]] و [[%]].`, done: R`بيطبع [[my-trip-alex-cairo-2026]] بالظبط، ونفس الكود على [["  Hello,  World!  "]] بيطبع [[hello-world]].`, sol: R`~~~bash slug.sh
#!/usr/bin/env bash
# slug.sh "TEXT": a URL slug: lower case, every non letter/digit becomes -, no -- and no - at the ends
s="$1"
s=$__{s//[^a-zA-Z0-9]/-}
s=$__{s,,}
while [[ $s == *--* ]]; do
  s=$__{s//--/-}
done
s=$__{s#-}
s=$__{s%-}
echo "$s"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، LANG=C.UTF-8)
$ bash slug.sh "My Trip: Alex & Cairo 2026"
my-trip-alex-cairo-2026
$ bash slug.sh "  Hello,  World!  "
hello-world
~~~

**ليه كده:**
- [[$__{s//[^a-zA-Z0-9]/-}]]: [[[^...]]] = أي حرف **مش** من دول، فالمسافات و [[:]] و [[&]] و [[,]] و [[!]] بقوا [[-]].
- [[$__{s,,}]] سمول (هنا بعد التبديل عادي، لأن الـ pattern فيه [[A-Z]]).
- [[while [[ $s == *--* ]]]]: طول ما فيه [[--]] بدّلها بـ [[-]]. لوب لأن [[---]] بعد مرة واحدة بتبقى [[--]].
- [[$__{s#-}]] و [[$__{s%-}]]: شيل [[-]] واحدة من الأول ومن الآخر (بعد اللوب مفيش غير واحدة).

**الغلطة الشائعة:** تستخدم الكود ده على عناوين عربي. الحروف العربي مش من [[a-zA-Z0-9]] فبقت كلها [[-]] واتشالت، وفضل الرقم بس:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ bash slug.sh "رحلة الإسكندرية 2026"
2026
~~~

لو المقالات عربي يا إما تسيب الحروف العربي في الـ slug (و الـ pattern يبقى بيشيل الرموز بس)، يا إما تحط slug إنجليزي بإيدك.` },
          ],
          mac: ["diff", R`[[,,]] و [[^^]] مش موجودين في bash 3.2 بتاع الماك (هيطلع [[bad substitution]]). استخدم [[tr '[:upper:]' '[:lower:]']]، أو سطّب bash أحدث بـ [[brew install bash]]. الاستبدال بـ [[/]] شغال عادي.`],
          deep: {
            why: "أسامي ملفات فيها مسافات وكابيتال بتتعب في الترمنال وفي الـ URLs، واسم branch فيه [[/]] مينفعش يبقى جزء من اسم ملف، ومقارنة امتداد لازم متفرقش بين JPG و jpg. كل ده تحويلات نص صغيرة، و bash بيعملها من غير sed ولا tr.",
            how: R`[[$__{VAR/pattern/replacement}]] بيدوّر على أول جزء بيطابق النمط ويستبدله، و [[//]] في الأول بيستبدل كل مرة. والنمط wildcards زي الدرس اللي فات: [[$__{URL//[^a-zA-Z0-9]/_}]] بيحوّل أي حرف مش حرف إنجليزي أو رقم لـ [[_]] (هتشوفها في درس site-check.sh). ولو سيبت البديل فاضي بيمسح: [[$__{PHONE// /}]] بيشيل كل المسافات.

وفيه مرساتين: [[/#]] يعني «لو في الأول بس» و [[/%]] «لو في الآخر بس»: [[$__{FILE/%.JPG/.jpg}]] بيغيّر الامتداد بس لو هو آخر الاسم.

و [[,,]] و [[^^]] بيستخدموا لغة الجهاز، فبيشتغلوا على الحروف الإنجليزي؛ الحروف العربي مالهاش كابيتال وبتفضل زي ما هي.`,
            when: "توحيد أسامي ملفات (درس rename.sh)، وتحويل اسم branch أو عنوان لاسم فولدر أو tag، ومقارنة امتدادات أو إجابات yes و YES من غير ما الحجم يفرق.",
            mistakes: R`[[/]] واحدة وانت قاصد الكل، فأول مسافة بس تتغير. ونسيان إن النتيجة مش بتتحفظ لوحدها: [[$__{NAME,,}]] بتطبع بس، لازم [[NAME="$__{NAME,,}"]]. واستخدام [[,,]] في سكربت هيشتغل على ماك بـ bash القديم.`
          },
          teach: R`## الفكرة

نوعين تحويل جوه الأقواس المعقوفة: استبدال حتة بحتة، وتحويل كابيتال وسمول. اتجرب في container أوبونتو 24.04 (bash 5.2).

---

## ١. [[FILE="My Holiday Photo.JPG"]]

اسم فيه مسافتين وحروف كابيتال.

---

## ٢. [[echo "$__{FILE/ /-}"]]

الشكل: الاسم، [[/]]، اللي هيتشال (هنا مسافة)، [[/]]، البديل ([[-]]). [[/]] واحدة = أول مرة بس:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ FILE="My Holiday Photo.JPG"
$ echo "$__{FILE/ /-}"
My-Holiday Photo.JPG
~~~

---

## ٣. [[echo "$__{FILE// /-}"]]

[[//]] في الأول = كل مرة:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ echo "$__{FILE// /-}"
My-Holiday-Photo.JPG
~~~

---

## ٤ و ٥. [[,,]] و [[^^]]

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ echo "$__{FILE,,}"
my holiday photo.jpg
$ echo "$__{FILE^^}"
MY HOLIDAY PHOTO.JPG
~~~

[[,,]] كل الحروف سمول، و [[^^]] كلها كابيتال. وواحدة بس بتلمس أول حرف: [[x=hello]] و [[$__{x^}]] طلعت [[Hello]]. والحروف العربي مالهاش كابيتال: [[علي ABC]] بـ [[,,]] طلعت [[علي abc]].

ولاحظ إن [[echo "$FILE"]] بعد كل ده لسه [[My Holiday Photo.JPG]]: التحويل بيطلع نتيجة، والمتغير نفسه مبيتغيرش:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ x=hello; echo "$__{x^}"
Hello
$ y="علي ABC"; echo "$__{y,,}"
علي abc
$ echo "$FILE"
My Holiday Photo.JPG
~~~

---

## ٦ و ٧. احفظ وكمّل

~~~bash
NEW="$__{FILE// /-}"
echo "$__{NEW,,}"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ NEW="$__{FILE// /-}"
$ echo "$__{NEW,,}"
my-holiday-photo.jpg
~~~

خطوتين: المسافات في متغير، وبعدين سمول.

---

## ٨ و ٩. استبدال [[/]] نفسها

~~~bash
BRANCH="feature/login-page"
echo "$__{BRANCH//\//-}"
~~~

نقسمها: [[//]] كل مرة، و [[\/]] الحاجة اللي هتتشال وهي [[/]] حرفية (الـ backslash بيقول «دي مش فاصل»)، و [[/]] الفاصل، و [[-]] البديل:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ BRANCH="feature/login-page"
$ echo "$__{BRANCH//\//-}"
feature-login-page
$ b=a/b/c; echo "$__{b/\//-}"
a-b/c
~~~

وبـ [[/]] واحدة في الأول: [[a/b/c]] طلعت [[a-b/c]].

---

## أشكال تانية اتجربت

| الكتابة | الناتج |
|---|---|
| [[$__{PHONE// /}]] على [[010 123 4567]] | [[0101234567]] (البديل فاضي = امسح) |
| [[$__{FILE/%.JPG/.jpg}]] | [[My Holiday Photo.jpg]] ([[%]] لو في الآخر بس) |
| [[$__{FILE/#My/Our}]] | [[Our Holiday Photo.JPG]] ([[#]] لو في الأول بس) |
| [[$__{URL//[^a-zA-Z0-9]/_}]] على [[https://ex.com/a?b=1]] | [[https___ex_com_a_b_1]]، أي حاجة مش حرف أو رقم بقت [[_]] |

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ PHONE="010 123 4567"; echo "$__{PHONE// /}"
0101234567
$ echo "$__{FILE/%.JPG/.jpg}"
My Holiday Photo.jpg
$ echo "$__{FILE/#My/Our}"
Our Holiday Photo.JPG
$ URL="https://ex.com/a?b=1"; echo "$__{URL//[^a-zA-Z0-9]/_}"
https___ex_com_a_b_1
~~~

---

## أول حرف بس، أو حروف معيّنة: [[$__{VAR^}]] و [[$__{VAR,pattern}]]

~~~text اتشغّل فعلًا: تشغيلة واحدة (container أوبونتو 24.04، bash 5.2.21، كيوزر ali)
ali@lab:~/x$ w="hello world"; echo "$__{w^}" "$__{w^^}" "$__{w^^[lo]}"
Hello world HELLO WORLD heLLO wOrLd
ali@lab:~/x$ W="HELLO WORLD"; echo "$__{W,}" "$__{W,,}" "$__{W,,[LO]}"
hELLO WORLD hello world HEllo WoRlD
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[$__{w^}]] | أول حرف كابيتال بس ([[Hello world]]). مفيد لاسم جاي من اليوزر |
| [[$__{w^^}]] | كل الحروف كابيتال |
| [[$__{w^^[lo]}]] | الـ pattern بعد [[^^]] بيحدد **أنهي حروف** تتغير: [[l]] و [[o]] بس بقوا كابيتال ([[heLLO wOrLd]]) |
| [[$__{W,}]] | أول حرف small بس |
| [[$__{W,,[LO]}]] | small للحروف اللي في الـ pattern بس ([[HEllo WoRlD]]) |

## الخلاصة

~~~text
$__{V/a/b}     أول a تبقى b
$__{V//a/b}    كل a تبقى b
$__{V//a/}     امسح كل a
$__{V,,}       سمول        $__{V^^}   كابيتال     $__{V^}   أول حرف
~~~

على الماك الاستبدال شغال، بس [[,,]] و [[^^]] محتاجين bash 4 أو أحدث. جربناهم في الـ image الرسمية [[bash:3.2]] (نفس نسخة الماك بس على لينكس):

~~~text اتشغّل فعلًا (docker image bash:3.2، نفس نسخة bash اللي على الماك بس على لينكس)
$ bash --version | head -1
GNU bash, version 3.2.57(1)-release (x86_64-pc-linux-musl)
$ cat p.sh
NAME="backup-2026-09-30.tar.gz"
echo "$__{#NAME} $__{NAME:0:6} $__{NAME:7:10} $__{NAME: -6}"
FILE="/home/ali/photos/trip.final.jpg"
echo "$__{FILE##*/} $__{FILE%/*} $__{FILE%%.*}"
FILE="My Holiday Photo.JPG"
echo "$__{FILE// /-}"
echo "$__{FILE,,}"
echo "after"
$ bash p.sh; echo "exit=$?"
24 backup 2026-09-30 tar.gz
trip.final.jpg /home/ali/photos /home/ali/photos/trip
My-Holiday-Photo.JPG
p.sh: line 7: $__{FILE,,}: bad substitution
after
exit=0
$ echo 'My Holiday Photo.JPG' | tr '[:upper:]' '[:lower:]'
my holiday photo.jpg
~~~

[[//]] اشتغلت، و [[,,]] طلّعت [[bad substitution]] والسطر ده بس اتلغى والسكربت كمّل. البديل اللي شغال في أي مكان هو [[tr]] (آخر أمر).`,
          lines: [
            R`اسم ملف فيه مسافات وحروف كابيتال، زي اللي بيجي من الموبايل أو ويندوز. المسافات بتتعب في السكربتات واللينكات، فهننضّفه.`,
            R`الشكل [[$__{VAR/old/new}]]: [[/]] واحدة بتبدّل أول مسافة بس بـ [[-]]، فيطبع [[My-Holiday Photo.JPG]]. المتغير نفسه مبيتغيرش.`,
            R`[[//]] اتنين بتبدّل كل المسافات مش أولها بس: [[My-Holiday-Photo.JPG]].`,
            R`[[,,]] بتحوّل كل الحروف لسمول: [[my holiday photo.jpg]]، و [[,]] واحدة بتحوّل أول حرف بس. محتاجة bash 4 أو أحدث (الـ bash القديم اللي على الماك افتراضيًا مبيعرفهاش).`,
            R`[[^^]] العكس: كل الحروف كابيتال [[MY HOLIDAY PHOTO.JPG]]، و [[^]] واحدة أول حرف بس.`,
            R`مينفعش تعمل عمليتين جوه نفس [[$__{}]]، فبنحفظ النسخة اللي من غير مسافات في [[NEW]] ونكمّل عليها في السطر اللي جاي.`,
            R`[[,,]] على [[NEW]] بتطلّع [[my-holiday-photo.jpg]]: اسم نضيف ينفع في لينك أو سكربت. ولو عايز تغيّر اسم الملف فعلًا: [[mv "$FILE" "$__{NEW,,}"]].`,
            R`اسم branch في git فيه [[/]]، والـ [[/]] مينفعش في اسم ملف أو tag بتاع Docker.`,
            R`[[//]] يعني بدّل الكل، و [[\/]] هي الـ [[/]] اللي بندوّر عليها، والـ backslash لازم لأن [[/]] هي الفاصل بين أجزاء العملية. كل [[/]] بتبقى [[-]]: [[feature-login-page]]، ينفع اسم فولدر للبيلد أو tag.`
          ],
          sol: R`[[B="Feature/Add Login"]]، وبعدين [[B="$__{B//\//-}"]] و [[B="$__{B// /-}"]] و [[echo "$__{B,,}"]] بيطبع [[feature-add-login]]. كل سطر بيحفظ النتيجة في نفس المتغير، فالتحويلات بتتراكم.

لو طلع [[bad substitution]] يبقى انت على bash قديم (الماك)؛ آخر خطوة تبقى [[echo "$B" | tr '[:upper:]' '[:lower:]']]. ولو لقيت [[/]] لسه موجودة، غالبًا كتبت [[$__{B/\//-}]] بعلامة واحدة في الأول، وده بيبدّل أول واحدة بس.`,
          ref: [
            { t: R`bash(1): Parameter Expansion (Pattern substitution و Case modification)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`tr(1)`, url: "https://man7.org/linux/man-pages/man1/tr.1.html" },
          ],
          pre: [
            "bash/${VAR%.*} و ${VAR##*.}",
            "bash/tr",
            "bash/case",
          ],
        },
        {
          cmd: "date +%F",
          title: "التاريخ بالشكل اللي انت عايزه، وأسامي ملفات بالوقت",
          desc: R`[[date]] لوحده بيطبع التاريخ والوقت بشكل للقراية بس، وبيختلف حسب لغة الجهاز. و [[+]] وبعدها قالب بيحدد الشكل بالظبط: [[%Y]] السنة، و [[%m]] الشهر، و [[%d]] اليوم، و [[%H]] الساعة (0-23)، و [[%M]] الدقيقة، و [[%S]] الثانية. و [[%F]] اختصار لـ [[%Y-%m-%d]]، و [[%T]] لـ [[%H:%M:%S]].

لأسامي الملفات استخدم [[date +%F_%H-%M-%S]]: الترتيب ده (سنة ثم شهر ثم يوم) بيخلي الملفات تترتب صح بالاسم، ومفيهوش [[:]] ولا مسافات بتعمل مشاكل على ويندوز وفي scp. و [[%s]] عدد الثواني من أول 1970، مفيد تحسب بيه فرق وقت.

و [[-d]] على لينكس بيحسب تاريخ تاني: [[-d yesterday]] و [[-d "7 days ago"]]. ده مش موجود على الماك (شوف ملاحظة الماك).`,
          example: R`date
date +%F
date +%F_%H-%M-%S
date +%s
date -d yesterday +%F
date -d "7 days ago" +%F
cp app.log "app-$(date +%Y%m%d-%H%M).log"`,
          try: R`اعمل نسخة من أي ملف اسمها فيه التاريخ والساعة والدقيقة. وبعدين احسب [[sleep 2]] بياخد كام ثانية بـ [[date +%s]] قبله وبعده.`,
          practice: [
            { lvl: 'سريع', t: R`اطبع [[date +%F_%H-%M-%S]] و [[date +%s]].`, done: R`الأول شكله زي [[2026-10-29_14-03-11]] من غير مسافات ولا [[:]] (ينفع اسم ملف حتى على ويندوز)، والتاني رقم ١٠ خانات بيزيد ١ كل ثانية.`, sol: R`~~~bash
date +%F_%H-%M-%S
date +%s
sleep 1; date +%s
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash، الساعة UTC)
$ date +%F_%H-%M-%S
2026-12-23_21-49-40
$ date +%s
1798062581
$ sleep 1; date +%s
1798062582
~~~

**ليه كده:** [[%F]] = [[%Y-%m-%d]]، و [[%H-%M-%S]] الساعة والدقيقة والثانية بـ [[-]] بدل [[:]]، فالاسم مفيهوش مسافة ولا [[:]] وينفع اسم ملف في أي سيستم. و [[%s]] عدد الثواني من 1970-01-01 UTC (epoch)، وزاد 1 بعد [[sleep 1]].

**الغلطة الشائعة:** تستخدم [[date]] من غير format في اسم ملف، أو [[%D]]:

~~~text اتشغّل فعلًا (ترمنال bash)
$ date
Wed Dec 23 21:49:43 UTC 2026
$ date +%D
12/23/26
~~~

الأول فيه مسافات و [[:]] وبيتغير مع اللغة، والتاني فيه [[/]] (يعني فولدرات) والسنة رقمين والشهر الأول فمبيترتبش صح. استخدم [[%F]] دايمًا: بتترتب صح كنص.` },
            { lvl: 'تطبيق', t: R`احسب عمر ملف بالأيام: [[touch -d "10 days ago" old.txt]] وبعدين [[echo $(( ($(date +%s) - $(date -r old.txt +%s)) / 86400 ))]].`, done: R`بيطبع [[10]]. على الماك [[date -d]] و [[touch -d]] مش موجودين ([[date -r]] موجودة)، فاعمل الملف القديم بـ [[touch -t]].`, sol: R`~~~bash
touch -d "10 days ago" old.txt; ls -l old.txt
echo $(( ($(date +%s) - $(date -r old.txt +%s)) / 86400 ))
touch -t 202612010930 old2.txt; ls -l old2.txt
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، ترمنال bash)
$ touch -d "10 days ago" old.txt; ls -l old.txt
-rw-r--r-- 1 ali ali 0 Dec 13 21:49 old.txt
$ echo $(( ($(date +%s) - $(date -r old.txt +%s)) / 86400 ))
10
$ touch -t 202612010930 old2.txt; ls -l old2.txt
-rw-r--r-- 1 ali ali 0 Dec  1 09:30 old2.txt
~~~

**ليه كده:** [[date -r FILE +%s]] وقت آخر تعديل للملف بالثواني، و [[date +%s]] دلوقتي. الفرق ÷ 86400 (ثواني اليوم) = عدد الأيام، والقسمة في [[$(( ))]] بترمي الكسر. و [[touch -t YYYYMMDDhhmm]] بيحط تاريخ محدد، وده الشكل اللي بيشتغل على Linux والماك الاتنين (على الماك [[touch -d]] و [[date -d]] مش موجودين حسب man بتاع BSD، و [[touch -t]] و [[date -r]] موجودين؛ ده من الدوكيومنتيشن، متجرّبش على ماك).

**الغلطة الشائعة:** تحسب عمر ملف بـ [[ls -l]] وتقرا التاريخ بعينك. ls بيطبع الساعة للملفات الجديدة والسنة بدلها للقديمة (أكتر من ٦ شهور تقريبًا)، فالشكل بيتغير:

~~~text اتشغّل فعلًا (نفس الفولدر)
$ touch -d 2025-01-15 older.txt; ls -l older.txt old.txt
-rw-r--r-- 1 ali ali 0 Dec 13 21:49 old.txt
-rw-r--r-- 1 ali ali 0 Jan 15  2025 older.txt
~~~

الأرقام من [[date -r]] و [[%s]] ثابتة.` },
            { lvl: 'تحدي', t: R`[[timeit.sh CMD...]]: بيشغّل الأمر اللي اتبعتله بـ [["$@"]]، ويكتب على stderr سطر فيه التاريخ والوقت و [[took Ns: الأمر]]، ويخرج بنفس exit code بتاع الأمر.`, done: R`[[bash timeit.sh sleep 2]] بيكتب سطر فيه [[took 2s: sleep 2]]، و [[bash timeit.sh false; echo $?]] بيطبع [[1]] مش 0 (لازم تحفظ [[$?]] في متغير على طول بعد الأمر).`, sol: R`~~~bash timeit.sh
#!/usr/bin/env bash
# timeit.sh CMD...: runs CMD, writes how long it took on stderr, exits with CMD's exit code
start=$(date +%s)
"$@"
rc=$?                      # right after the command, before anything else
end=$(date +%s)
echo "$(date '+%F %T') took $(( end - start ))s: $*" >&2
exit $rc
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash timeit.sh sleep 2
2026-12-23 21:49:50 took 2s: sleep 2
$ bash timeit.sh false; echo $?
2026-12-23 21:49:50 took 0s: false
1
$ bash timeit.sh ls /nope; echo $?
ls: cannot access '/nope': No such file or directory
2026-12-23 21:49:50 took 0s: ls /nope
2
~~~

**ليه كده:**
- [["$@"]] بالتنصيص: كل argument زي ما اتبعت، فـ [[timeit.sh ls "My File"]] بيوصل [["My File"]] كلمة واحدة.
- [[rc=$?]] **على طول** بعد الأمر، قبل [[date]] التانية.
- السطر على stderr ([[>&2]])، فناتج الأمر نفسه على stdout ميتلخبطش ويتعمله pipe عادي.
- [[exit $rc]]: [[false]] رجّع 1 و [[ls /nope]] رجّع 2 زي ما هما، فـ [[timeit.sh make && deploy]] بيشتغل صح.

**الغلطة اللي حصلت:** في النسخة الأولى [[end=$(date +%s)]] كان قبل [[rc=$?]]، فـ [[$?]] بقى بتاع date (0) و [[false]] طلع ناجح:

~~~text اتشغّل فعلًا (نفس الفولدر، timeit.v1.sh)
$ bash timeit.v1.sh false; echo $?
2026-12-23 21:49:50 took 0s: false
0
~~~

ولو الأمر أقصر من ثانية [[%s]] هيطبع 0s أو 1s (زي [[false]] فوق)؛ لدقة أكبر bash 5 فيه [[$EPOCHREALTIME]] (ثواني بكسور ميكرو):

~~~text اتشغّل فعلًا (ترمنال bash 5.2)
$ echo "$EPOCHREALTIME"; sleep 0.3; echo "$EPOCHREALTIME"
1798062590.772701
1798062591.074714
~~~` },
          ],
          mac: ["diff", R`[[date -d]] مش موجود على الماك: [[date -v-1d +%F]] لامبارح و [[date -v-7d +%F]] لقبل أسبوع (درس «date -v» في تاب zsh). وباقي الـ [[%]] زي ما هي.`],
          deep: {
            why: R`كل باك أب ولوج ونسخة ملف محتاجة الوقت في اسمها عشان متكتبش فوق اللي قبلها، وعشان تعرف بعدين أنهي الأحدث. وسكربتات التنضيف محتاجة «تاريخ من أسبوع». و [[date]] من غير قالب بيطلّع حاجة زي «Thu Oct  1 16:14:31 EEST 2026»، أو بالعربي لو لغة الجهاز عربي، ومينفعش تحطها في اسم ملف.`,
            how: R`القالب بعد [[+]] زي printf: أي حاجة بتبدأ بـ [[%]] بتتبدّل، والباقي بيتطبع زي ما هو، فـ [[+%F_%H-%M]] بتطلع [[2026-10-01_16-14]].

ليه سنة-شهر-يوم؟ لأن [[ls]] و [[sort]] بيرتبوا الأسامي حرف حرف، فـ [[2026-09-30]] بتيجي قبل [[2026-10-01]] صح. لو كتبت [[30-09-2026]] الترتيب هيتلخبط بين الشهور.

[[%A]] اسم اليوم و [[%B]] اسم الشهر، ودول بيطلعوا بلغة الجهاز، فممكن يطلعوا عربي. في السكربتات اللي ناتجها هيقراه برنامج تاني، [[LC_ALL=C date ...]] بيثبّت الإنجليزي.

ولحساب المدة: [[START=$(date +%s)]] في الأول، وفي الآخر [[$(( $(date +%s) - START ))]] ثواني. و bash نفسه عنده متغير [[SECONDS]] بيعد الثواني من أول السكربت.

والتوقيت توقيت الجهاز، وعلى سيرفر غالبًا UTC. [[date -u]] بيطبع UTC صريح، و [[TZ=Africa/Cairo date]] بتوقيت معين.`,
            when: "أسامي باك أب ولوجات ونسخ، وحساب «من كام يوم» في سكربتات التنضيف، وقياس مدة سكربت، والوقت في سطور اللوج ([[date '+%F %T']]).",
            mistakes: R`[[date]] من غير قالب في اسم ملف، فيبقى فيه مسافات و [[:]]. و [[%m]] و [[%M]] بالعكس: الصغيرة الشهر والكبيرة الدقيقة. و [[%]] جوه crontab لازم backslash قبلها (درس crontab في تاب VPS). و [[date -d]] في سكربت هيتشغّل على ماك.`
          },
          teach: R`## الفكرة

[[date]] بيطبع الوقت، و [[+]] وبعدها قالب بيحدد الشكل بالظبط: كل حاجة بتبدأ بـ [[%]] بتتبدّل، والباقي بيتطبع زي ما هو. اتجرب في container أوبونتو 24.04 كيوزر عادي، وساعته UTC.

---

## ١. [[date]]

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ date
Thu Dec 24 03:54:28 UTC 2026
~~~

اسم اليوم، والشهر، واليوم، والوقت، والمنطقة الزمنية، والسنة. للقراية بس: فيه مسافات و [[:]]، وبيتغير مع لغة الجهاز.

---

## ٢. [[date +%F]]

[[%F]] (full date) = [[%Y-%m-%d]]: السنة ٤ أرقام، والشهر، واليوم:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ date +%F
2026-12-24
~~~

---

## ٣. [[date +%F_%H-%M-%S]]

[[%H]] الساعة (00-23)، و [[%M]] الدقيقة، و [[%S]] الثانية. و [[_]] و [[-]] بتتطبع زي ما هي:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ date +%F_%H-%M-%S
2026-12-24_03-54-28
$ date +%m-%M
12-54
$ date +%T; date +%Y%m%d-%H%M
03:54:28
20261224-0354
~~~

مفيش مسافة ولا [[:]]، فينفع اسم ملف على أي نظام. واتأكد من [[%m]] و [[%M]]: [[date +%m-%M]] طبعت [[12-54]]، الصغيرة الشهر والكبيرة الدقيقة.

---

## ٤. [[date +%s]]

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ date +%s
1798084468
$ date -d @0 -u
Thu Jan  1 00:00:00 UTC 1970
~~~

عدد الثواني من 1970-01-01 الساعة 00:00 UTC (اسمها Unix time). [[date -d @0 -u]] بيرجّع الصفر لتاريخ: [[Thu Jan  1 00:00:00 UTC 1970]]. وبيه بتحسب مدة:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ START=$(date +%s); sleep 2; echo $(( $(date +%s) - START ))
2
~~~

---

## ٥ و ٦. [[-d]]: تاريخ تاني

[[-d]] (date) احسب التاريخ ده بدل النهارده، والكلام إنجليزي:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ date -d yesterday +%F
2026-12-23
$ date -d "7 days ago" +%F
2026-12-17
~~~

الماك مفيهوش [[-d]] بالمعنى ده: هناك [[date -v-1d +%F]] و [[date -v-7d +%F]] (من الـ man page بتاعة date على الماك، مش متجرّب هنا).

---

## ٧. [[cp app.log "app-$(date +%Y%m%d-%H%M).log"]]

[[$( )]] بتتنفذ الأول وتحط الوقت جوه الاسم، والـ double quotes بتسيبها تشتغل:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ touch app.log
$ cp app.log "app-$(date +%Y%m%d-%H%M).log"
$ ls app*
app-20261224-0354.log
app.log
$ touch 'x-$(date +%F).txt'; ls x-*
x-$(date +%F).txt
~~~

بـ single quotes الاسم بيطلع حرفي: [[x-$(date +%F).txt]].

---

## ليه سنة-شهر-يوم؟

رتبنا ٤ تواريخ بـ [[sort]] (بيرتب حرف حرف):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob)
$ printf "%s\n" 30-09-2026 2026-10-01 01-10-2026 2026-09-30 | sort
01-10-2026
2026-09-30
2026-10-01
30-09-2026
~~~

اللي بالسنة الأول جم بالترتيب الصح (سبتمبر قبل أكتوبر)، و [[30-09-2026]] جت بعد [[01-10-2026]] غلط.

---

## flags تانية: صيغ جاهزة و UTC وتاريخ ملف

كل الأوامر على تاريخ ثابت بـ [[-d]] عشان الناتج يبقى واضح، والمنطقة [[TZ=Africa/Cairo]] (+02:00 في مارس):

~~~text اتشغّل فعلًا: تشغيلة واحدة (container أوبونتو 24.04، coreutils 9.4، كيوزر ali)
ali@lab:~/x$ date -d "2026-03-05 14:30:00" -I; date -d "2026-03-05 14:30:00" -Iseconds
2026-03-05
2026-03-05T14:30:00+02:00
ali@lab:~/x$ date -d "2026-03-05 14:30:00" -R
Thu, 05 Mar 2026 14:30:00 +0200
ali@lab:~/x$ date -d "2026-03-05 14:30:00" --rfc-3339=seconds; date -d "2026-03-05 14:30:00" --rfc-3339=date
2026-03-05 14:30:00+02:00
2026-03-05
ali@lab:~/x$ date -d "2026-03-05 14:30:00" +%H:%M; date -d "2026-03-05 14:30:00" -u +%H:%M; date -d "2026-03-05 14:30:00 +0200" -u +%H:%M
14:30
14:30
12:30
ali@lab:~/x$ touch -d "2026-01-02 08:00" report.csv; date -r report.csv +%F_%H%M
2026-01-02_0800
ali@lab:~/x$ date -s "2030-01-01"; echo "exit=$?"
date: cannot set date: Operation not permitted
Tue Jan  1 00:00:00 EET 2030
exit=1
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[date -I]] | ISO 8601: [[2026-03-05]] زي [[+%F]]. [[-Iseconds]] يزوّد الوقت والمنطقة ([[T14:30:00+02:00]]): الصيغة اللي APIs و JSON بيفهموها |
| [[date -R]] | RFC email: [[Thu, 05 Mar 2026 14:30:00 +0200]]، الصيغة اللي في هيدر الإيميل و HTTP قديم |
| [[date --rfc-3339=seconds]] | زي ISO بس بمسافة بدل [[T]]، و [[=date]] التاريخ بس. مقروءة أكتر في اللوج |
| [[date -u]] | UTC: يعرض **و** يفهم الـ [[-d]] بتوقيت UTC. عشان كده [[14:30]] فضلت [[14:30]]؛ لما كتبنا المنطقة صريحة ([[+0200]]) طلع [[12:30]]. في لوج سيرفرات في أكتر من بلد استخدم UTC |
| [[date -r report.csv]] | reference: تاريخ آخر تعديل للملف بدل دلوقتي. [[+%F_%H%M]] يديك اسم نسخة احتياطي بتاريخ الملف نفسه |
| [[date -s "2030-01-01"]] | set: يغيّر ساعة الجهاز، محتاج root. هنا فشل ([[Operation not permitted]]، exit 1) بس طبع التاريخ اللي كان هيحطه. على سيرفر حقيقي سيب NTP يظبط الساعة ([[timedatectl]]) وماتغيرهاش بإيدك: شهادات HTTPS والـ cron بيتلخبطوا |

## الخلاصة

| الكتابة | الناتج هنا |
|---|---|
| [[%F]] | 2026-12-24، سنة-شهر-يوم |
| [[%T]] | 03:54:28، ساعة:دقيقة:ثانية |
| [[%F_%H-%M-%S]] | 2026-12-24_03-54-28، مناسب لاسم ملف من غير [[:]] |
| [[%Y%m%d-%H%M]] | 20261224-0354، أقصر ومن غير شرط في التاريخ |
| [[%s]] | ثواني من 1970 |
| [[-d "7 days ago"]] | لينكس بس (الماك [[-v-7d]]) |`,
          lines: [
            R`بيطبع التاريخ والوقت دلوقتي ومعاه اسم اليوم والـ timezone، والشكل بيتغير حسب لغة الجهاز (locale). كويس تقراه بعينك، ووحش في اسم ملف أو مقارنة.`,
            R`[[+]] بداية شكل من عندك، و [[%F]] اختصار [[%Y-%m-%d]]: [[2026-10-01]]. الشكل ده بيترتب صح كنص، عشان كده بيتستخدم في أسامي الباك أب واللوجات.`,
            R`[[%H]] الساعة بنظام 24، و [[%M]] الدقيقة، و [[%S]] الثانية. استخدمنا [[-]] بدل [[:]] لأن [[:]] بتعمل مشاكل في أسامي الملفات على ويندوز ومع [[scp]] (بيفتكرها [[host:path]]). وكذا تشغيلة في نفس اليوم بياخدوا أسامي مختلفة.`,
            R`[[%s]] عدد الثواني من أول 1970 بتوقيت UTC (Unix time). رقم واحد، فتطرح اتنين منهم تعرف حاجة خدت قد إيه: [[start=$(date +%s)]] في الأول، و [[$(( $(date +%s) - start ))]] في الآخر.`,
            R`[[-d]] (date) بيخلي [[date]] يحسب تاريخ تاني بدل دلوقتي، و [[yesterday]] امبارح. مفيد تجيب اسم لوج امبارح أو ملف الباك أب بتاعه. ده في GNU date (لينكس)، والماك شكله مختلف.`,
            R`نفس [[-d]] بجملة: علامات التنصيص لازمة عشان فيها مسافات. بيفهم جمل زي [[7 days ago]] و [[next monday]] و [[2026-01-01 +30 days]]. بيتستخدم تحسب أقدم تاريخ تسيبه قبل ما تمسح الباك أب القديم.`,
            R`[[$(...)]] بتشغّل [[date]] جوه الاسم نفسه: [[%Y%m%d]] التاريخ لازق و [[%H%M]] الساعة والدقيقة، فالاسم يبقى [[app-20261001-1614.log]]. علامات التنصيص بتخلي الاسم كله argument واحد لـ [[cp]]. اعمل كده قبل ما تفضّي اللوج، فتفضل معاك نسخة عليها وقتها.`
          ],
          sol: R`[[cp notes.txt "notes-$(date +%F_%H-%M).txt"]] بيعمل ملف زي [[notes-2026-10-01_16-14.txt]]. وللمدة: [[START=$(date +%s); sleep 2; echo $(( $(date +%s) - START ))]] بيطبع [[2]] (وأحيانًا 3 لو الثانية اتقلبت في النص، لأن [[%s]] ثواني كاملة).

لو الاسم طلع فيه [[$(date +%F_%H-%M)]] حرفيًا، يبقى حطيته بين single quotes. ولو [[date]] لوحده طلعلك بالعربي ([[الخميس]] مثلًا) ده من لغة الجهاز، والقالب [[+%F]] مش بيتأثر بيها.`,
          ref: [
            { t: R`date(1) (GNU coreutils: +FORMAT و -d و -r و -u)`, url: "https://man7.org/linux/man-pages/man1/date.1.html" },
            { t: R`touch(1): -d و -t`, url: "https://man7.org/linux/man-pages/man1/touch.1.html" },
            { t: R`bash(1): EPOCHREALTIME و EPOCHSECONDS`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
          ],
          pre: [
            "bash/$( )",
            "bash/$(( ))",
            "bash/$?",
          ],
        }
      ]
    }
]);
