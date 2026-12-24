// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "ملفات وفولدرات",
      l: 1,
      n: "إنشاء ونسخ ونقل ومسح",
      projects: [
        { lvl: 'صغير', t: R`هيكل مشروع في أمر واحد`, what: R`أمر [[mkdir -p]] واحد بالأقواس يعمل [[shop/src/routes]] و [[shop/src/models]] و [[shop/public/css]] و [[shop/public/js]] و [[shop/tests]]، وبعده [[touch]] واحد يعمل [[shop/src/server.js]] و [[shop/.env.example]] و [[shop/README.md]]. من دروس mkdir و touch.`, done: R`[[tree -a shop]] بيوريك الهيكل كامل وآخر سطر [[8 directories, 3 files]]، وتشغيل نفس الأمرين تاني مبيطلّعش ولا error ومبيغيّرش حاجة.`, sol: R`**هتشوف إيه:** هيكل المشروع كامل بأمرين، وتشغيلهم تاني مبيغيّرش حاجة.

~~~bash
mkdir -p shop/{src/{routes,models},public/{css,js},tests}
touch shop/src/server.js shop/.env.example shop/README.md
tree -a shop
~~~

~~~text الناتج
shop
|-- .env.example
|-- README.md
|-- public
|   |-- css
|   $__bt-- js
|-- src
|   |-- models
|   |-- routes
|   $__bt-- server.js
$__bt-- tests

8 directories, 3 files
~~~

~~~text التشغيل التاني
$ mkdir -p shop/{src/{routes,models},public/{css,js},tests} && touch shop/src/server.js shop/.env.example shop/README.md; echo $?
0
$ tree -a shop | tail -1
8 directories, 3 files
~~~

**كل حتة:** الأقواس المتداخلة بتطلع ٥ مسارات، و [[-p]] بيعمل الآباء ومبيشتكيش في التشغيل التاني، و [[touch]] على ملف موجود بيحدّث الوقت بس فمفيش حاجة بتتمسح. و [[-a]] مع [[tree]] عشان [[.env.example]] يبان.

**الغلطة الشائعة:** تنسى [[-a]] فتعدّ ٢ ملفات بدل ٣ وتفتكر [[.env.example]] متعملش.` },
        { lvl: 'صغير', t: R`رتّب فولدر التحميلات (على نسخة)`, what: R`اعمل فولدر تجربة فيه ملفات وهمية بـ [[touch]] ([[a.pdf b.pdf c.jpg d.png e.zip]])، وبالـ wildcards و [[mv]] انقل كل نوع لفولدره: [[docs]] و [[images]] و [[archives]]. وقبل كل [[mv]] شوف هيلمس إيه بـ [[echo mv *.pdf docs/]]. من دروس mv و الـ wildcards.`, done: R`[[ls]] في الفولدر الرئيسي مبقاش فيه غير التلات فولدرات، و [[ls images]] فيه [[c.jpg]] و [[d.png]] بس، وعدد الملفات قبل وبعد واحد (مفيش ملف ضاع).`, sol: R`**هتشوف إيه:** ٥ ملفات وهمية اتقسموا على ٣ فولدرات، والعدد قبل وبعد ٥.

~~~bash
mkdir -p dl && cd dl && touch a.pdf b.pdf c.jpg d.png e.zip
ls | wc -l
mkdir -p docs images archives
echo mv *.pdf docs/
mv *.pdf docs/
echo mv *.jpg *.png images/
mv *.jpg *.png images/
echo mv *.zip archives/
mv *.zip archives/
ls
ls images
ls docs images archives | grep -vc -e : -e '^$'
~~~

~~~text الناتج
5
mv a.pdf b.pdf docs/
mv c.jpg d.png images/
mv e.zip archives/
archives
docs
images
c.jpg
d.png
5
~~~

**كل حتة:**
- [[echo mv ...]] قبل كل [[mv]]: بيوريك الأمر بعد فك النجمة، فتتأكد إنه مش هيلمس حاجة غلط.
- [[*.jpg *.png]] في أمر واحد: نجمتين بيتفكوا ورا بعض.
- العدّ في الآخر: [[ls docs images archives]] بيطبع عناوين [[docs:]] وسطور فاضية، فـ [[grep -vc -e : -e '^$']] بيعدّ السطور اللي مش عناوين ولا فاضية = ٥.

**الغلطة الشائعة:** تعمل [[mv *.pdf docs]] قبل [[mkdir docs]]: مع ملفين هيطلع خطأ، بس مع ملف PDF واحد هيغيّر اسمه لـ [[docs]] (تمرين الـ wildcards #4).` },
        { lvl: 'متوسط', t: R`نظام إصدارات زي السيرفرات`, what: R`[[releases/v1]] و [[releases/v2]] و [[releases/v3]] كل واحد فيه [[version.txt]]، و [[current]] لينك على الإصدار الشغال. حوّل بـ [[ln -sfn]]، وارجع لإصدار قديم (rollback) بنفس الأمر، وامسح أقدم إصدار بـ [[rm -r]] بشرط ميكونش هو اللي [[current]] بيشاور عليه. بيجمع دروس ln -s و mkdir و touch و rm.`, done: R`[[readlink current]] بيطبع الإصدار اللي اخترته، و [[ls current/]] بيوريك ملفاته، والرجوع لإصدار قديم أمر واحد. ومفيش لينك اتعمل جوه فولدر إصدار بالغلط ([[ls releases/v1]] فيه [[version.txt]] بس).`, sol: R`**هتشوف إيه:** ٣ إصدارات و [[current]] بيتنقل بينهم بأمر واحد، ومسح القديم محمي.

~~~bash
mkdir -p releases/v{1,2,3}
for v in 1 2 3; do echo "v$v" > releases/v$v/version.txt; done
ln -sfn releases/v3 current
readlink current; cat current/version.txt
ln -sfn releases/v2 current            # rollback
readlink current; cat current/version.txt
old=releases/v1; [ "$(readlink current)" != "$old" ] && rm -r "$old"; ls releases
old=releases/v2; [ "$(readlink current)" != "$old" ] && rm -r "$old" || echo "v2 شغال دلوقتي، مش هيتمسح"
ls releases/v2 releases/v3
~~~

~~~text الناتج
releases/v3
v3
releases/v2
v2
v2
v3
v2 شغال دلوقتي، مش هيتمسح
releases/v2:
version.txt

releases/v3:
version.txt
~~~

**كل حتة:**
- [[ln -sfn]]: [[-n]] هي اللي بتمنع اللينك الجديد يتعمل جوه فولدر الإصدار (فخ [[ln -s]] #3)، و [[ls releases/v2]] فيه [[version.txt]] بس يثبت ده.
- [[$(readlink current)]]: الإصدار الشغال كنص، فنقارنه بالقديم قبل [[rm -r]].
- [[&& ... ||]]: لو المقارنة فشلت (هو الشغال) يطبع الرسالة بدل المسح.

**الغلطة الشائعة:** [[rm -r releases/*]] «عشان أنضّف» بيمسح الإصدار الشغال والموقع يقع. أو [[ln -sf]] من غير [[-n]] فـ [[current]] ميتحرّكش وانت فاكر إنك عملت rollback.` },
        { lvl: 'متوسط', t: R`نسخة احتياطي قبل أي تعديل كبير`, what: R`قبل ما تعدّل مشروع: [[cp -r project project.bak]]، وبعدين امسح ملف وغيّر اسم ملف في الأصل، ورجّعهم من النسخة بـ [[cp]]. وفي الآخر امسح النسخة بـ [[rm -ri]] عشان تشوف بتمسح إيه. بيجمع cp و mv و rm.`, done: R`الملفين رجعوا مكانهم بنفس الأسامي، و [[ls -la project]] شبه [[ls -la project.bak]] بالظبط قبل المسح، وبعد [[rm -ri]] [[ls]] مبقاش فيه [[project.bak]]، ومفيش [[project.bak/project]] اتعمل بالغلط من [[cp -r]] مرتين.`, sol: R`**هتشوف إيه:** نسخة احتياطي، ورجّعنا منها ملف ممسوح واسم متغيّر، والنسختين متطابقين، وبعدين مسح بسؤال لكل ملف.

~~~bash
mkdir -p project/src && echo 'PORT=3000' > project/.env && echo 'console.log(1)' > project/src/app.js && echo '# Shop' > project/README.md
cp -r project project.bak
rm project/README.md
mv project/src/app.js project/src/main.js
cp project.bak/README.md project/
mv project/src/main.js project/src/app.js
diff -r project project.bak && echo identical
rm -ri project.bak
ls
~~~

~~~text الناتج
identical
rm: descend into directory 'project.bak'? y
rm: remove regular file 'project.bak/.env'? y
rm: descend into directory 'project.bak/src'? y
rm: remove regular file 'project.bak/src/app.js'? y
rm: remove directory 'project.bak/src'? y
rm: remove regular file 'project.bak/README.md'? y
rm: remove directory 'project.bak'? y
project
~~~

**كل حتة:** [[cp -r]] نسخة كاملة بالمخفي ([[.env]]) لأنه بينسخ الفولدر نفسه مش نجمة. والرجوع [[cp]] للممسوح و [[mv]] للاسم. و [[diff -r]] (درس [[diff]]) مطبعش ولا فرق فاتطبع [[identical]]، وده أدق من مقارنة [[ls -la]] بعينك. و [[rm -ri]] سأل ٧ أسئلة: كل ملف وكل فولدر.

**غلطة اتجرّبت:** [[cp -r project project.bak]] مرتين ورا بعض عمل [[project.bak/project]] (التانية دخلت جوه الأولى). لو عايز تحدّث النسخة: [[rm -rf project.bak && cp -r project project.bak]].` },
        { lvl: 'كبير', t: R`سكربت تجهيز مشروع جديد`, what: R`[[new-project.sh]] بتشغّله بـ [[bash new-project.sh shop]]. أوله [[set -euo pipefail]]، ولو مفيش اسم ([[$1]] فاضي) بيطبع طريقة الاستخدام ويخرج بـ 1. بيعمل الهيكل بـ [[mkdir -p]] والملفات الفاضية بـ [[touch]]، وبيعمل [[.env]] من [[.env.example]] بـ [[cp -n]] عشان لو موجود ميتكتبش فوقه، و [[current]] لينك على الفولدر بـ [[ln -sfn]]. وكل خطوة بتكتب سطر في [[setup.log]] بـ [[>>]] (هتفهمه بالتفصيل في وحدة Pipes). بيجمع الوحدة دي مع «التنقل».`, done: R`[[bash new-project.sh]] من غير اسم بيطبع الاستخدام و [[echo $?]] بـ 1. تشغيله مرتين بنفس الاسم: التانية مفيهاش ولا error، والسطر اللي كتبته في [[.env]] بعد الأولى لسه موجود، و [[readlink current]] بيشاور على المشروع، و [[setup.log]] فيه سطور التشغيلتين.`, ext: R`زوّد خيار لنوع المشروع (node أو python) يغيّر الهيكل، ولما توصل لـ [[$( )]] حط التاريخ في اللوج، ولما توصل لـ [[chmod]] خلّيه executable وحطه في [[~/bin]].`, sol: R`**هتشوف إيه:** سكربت بيعمل مشروع جديد، ومن غير اسم بيطلّع الاستخدام بكود 1، والتشغيل التاني مبيلمسش [[.env]].

~~~bash new-project.sh
#!/usr/bin/env bash
set -euo pipefail

if [ -z "$__{1:-}" ]; then
  echo "الاستخدام: bash new-project.sh <اسم-المشروع>" >&2
  exit 1
fi
name="$1"
log="setup.log"

mkdir -p "$name"/{src/routes,public/css,tests}
echo "mkdir $name" >> "$log"

touch "$name"/src/server.js "$name"/README.md "$name"/.env.example
echo "touch files" >> "$log"

cp -n "$name/.env.example" "$name/.env" 2>/dev/null || true
echo "cp -n .env" >> "$log"

ln -sfn "$name" current
echo "current -> $name" >> "$log"

echo "تم: $name"
~~~

~~~text الناتج
$ bash new-project.sh; echo "exit=$?"
الاستخدام: bash new-project.sh <اسم-المشروع>
exit=1
$ bash new-project.sh shop
تم: shop
$ echo 'DB_PASS=secret' >> shop/.env
$ bash new-project.sh shop; echo "exit=$?"
تم: shop
exit=0
$ cat shop/.env
DB_PASS=secret
$ readlink current
shop
$ cat setup.log
mkdir shop
touch files
cp -n .env
current -> shop
mkdir shop
touch files
cp -n .env
current -> shop
~~~

**كل حتة بتعمل إيه:**
- [[$__{1:-}]]: مع [[set -u]]، [[$1]] لوحده من غير arguments كان هيقع بـ «unbound variable» قبل ما يطبع الاستخدام. [[:-]] بيدي قيمة فاضية بدل الوقوع.
- [[>&2]]: رسالة الاستخدام على الـ stderr، والكود 1 بيقول للي شغّله إنه فشل.
- [[mkdir -p]] و [[touch]]: آمنين في التشغيل التاني.
- [[cp -n ... 2>/dev/null || true]]: [[-n]] مبيكتبش فوق [[.env]] الموجود (عشان كده [[DB_PASS]] فضل). و [[2>/dev/null]] بيخفي تحذير coreutils 9.4، و [[|| true]] لأن نسخ 9.2/9.3 كانت بترجّع 1 لما تتخطّى ملف و [[set -e]] كان هيوقّف السكربت.
- [[ln -sfn]]: [[current]] بيتحدّث من غير ما يدخل جوه الفولدر.
- [[>>]]: بيضيف للّوج من غير ما يمسح القديم، فالتشغيلتين موجودين.

**الغلطة الشائعة:** [[cp .env.example .env]] من غير [[-n]]: التشغيل التاني يمسح أسرارك. ده بالظبط اللي الـ done بيختبره.` },
        { lvl: 'فكرة', t: R`نظام الترتيب بتاعك`, what: R`صمّم قواعد ترتيب لملفاتك انت (مشاريع، وكورسات، وفواتير، وصور): كل نوع يروح فين واسمه شكله إيه. وبعدين طبّقها على نسخة من فولدر حقيقي بـ [[mkdir -p]] و [[mv]] والـ wildcards، وكل [[mv]] تشوفه الأول بـ [[echo]]. انت اللي بتقرر القواعد.`, done: R`عندك ملف فيه القواعد، وكل أمر اتجرّب بـ [[echo]] قبل ما يتنفّذ، وعدد الملفات قبل وبعد واحد.`, ext: R`لما توصل لـ [[find]] خلّي القواعد تشتغل على الفولدرات الفرعية كمان، ولما توصل لـ cron خلّيها تشتغل لوحدها كل أسبوع.`, sol: R`**نسخة نموذجية:** قواعدي (في ملف [[RULES.md]]):

~~~text RULES.md
invoice-*.pdf     → money/invoices/
course-*.mp4      → learning/courses/
IMG_*.jpg         → photos/
*-project.zip     → projects/
أي حاجة تانية     → misc/
الأسامي: حروف صغيرة وشرطة، والتاريخ YYYY-MM عشان يترتب صح
~~~

~~~bash
cd mess
ls | wc -l
mkdir -p money/invoices learning/courses photos projects misc
echo mv invoice-*.pdf money/invoices/
mv invoice-*.pdf money/invoices/
echo mv course-*.mp4 learning/courses/
mv course-*.mp4 learning/courses/
mv IMG_*.jpg photos/
mv *-project.zip projects/
mv *.txt misc/
tree
find . -type f | wc -l
~~~

~~~text الناتج
8
mv invoice-2026-03.pdf invoice-2026-04.pdf money/invoices/
mv course-docker.mp4 course-git.mp4 learning/courses/
.
|-- learning
|   $__bt-- courses
|       |-- course-docker.mp4
|       $__bt-- course-git.mp4
|-- misc
|   $__bt-- notes.txt
|-- money
|   $__bt-- invoices
|       |-- invoice-2026-03.pdf
|       $__bt-- invoice-2026-04.pdf
|-- photos
|   |-- IMG_0001.jpg
|   $__bt-- IMG_0002.jpg
$__bt-- projects
    $__bt-- shop-project.zip

8 directories, 8 files
~~~

**ليه اخترت كده:** القاعدة بتتكتب بنفس شكل الـ wildcard اللي هتنفذها، فالملف نفسه هو «السكربت». والتاريخ بصيغة [[2026-03]] بيترتب صح أبجديًا. و [[find . -type f | wc -l]] بيعدّ الملفات في الفولدرات الفرعية (٨ = نفس العدد قبل): مفيش ملف ضاع. (اتجرّب على ٨ ملفات وهمية بـ [[touch]]، مش فولدر حقيقي.)

**الغلطة الشائعة:** قاعدة واسعة زي [[*.pdf]] قبل [[invoice-*.pdf]] بتاكل الفواتير وتحطها في مكان غلط. رتّب القواعد من الأضيق للأوسع، والـ [[misc]] في الآخر.` },
      ],
      items: [
        {
          cmd: "mkdir",
          title: "اعمل فولدر",
          desc: R`[[mkdir]] (من make directory) بيعمل فولدر جديد، زي كليك يمين ثم New Folder. [[mkdir test]] بيعمل فولدر اسمه test في المكان اللي انت فيه.

[[-p]] (من parents) بيعمل كل الفولدرات اللي في الطريق لو ناقصة، فـ [[app/src/components]] تتعمل مرة واحدة حتى لو app نفسه مش موجود. وكمان مش بيطلع error لو الفولدر موجود أصلًا، فتقدر تكرر الأمر من غير مشاكل، وده اللي هتحتاجه في السكربتات.

والأقواس [[{public,logs,tests}]] بتعمل أكتر من فولدر في أمر واحد: الشيل هو اللي بيفكها لـ [[app/public app/logs app/tests]] قبل ما mkdir يشتغل. من غير مسافات بعد الفاصلة، وإلا هيتعمل فولدرات بأسامي غريبة.`,
          example: R`mkdir test
mkdir -p app/src/components
mkdir -p app/{public,logs,tests}`,
          try: "جوه lab اعمل [[mkdir -p app/{src,public,logs}]] وبعدين [[ls app]].",
          ref: [
            { t: R`mkdir(1)`, url: "https://man7.org/linux/man-pages/man1/mkdir.1.html" },
            { t: R`rmdir(1)`, url: "https://man7.org/linux/man-pages/man1/rmdir.1.html" },
          ],
          pre: [
            { to: "bash/cd", why: R`بندخل الفولدرات اللي بنعملها` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[mkdir -p app/{src,public,logs}]]، وبعدين [[mkdir app]] و [[echo $?]]، وبعدين [[mkdir -p app]] و [[echo $?]].`, done: R`[[mkdir app]] طلّع [[cannot create directory 'app': File exists]] و [[$?]] طبع 1، و [[mkdir -p app]] سكت و [[$?]] طبع 0. عشان كده [[-p]] هو اللي بيتكتب في السكربتات.`, sol: R`~~~bash
mkdir -p app/{src,public,logs}
mkdir app
echo $?
mkdir -p app
echo $?
~~~

~~~text الناتج
mkdir: cannot create directory 'app': File exists
1
0
~~~

**ليه كده:** [[mkdir]] العادي بيعتبر «الفولدر موجود» فشل ويرجّع 1. [[-p]] (parents) معناه «اعمل الناقص بس، واللي موجود سيبه»، فبيسكت ويرجّع 0.

**الغلطة الشائعة:** تكتب [[mkdir logs]] في سكربت بيتشغّل كل يوم: أول يوم ينجح، وتاني يوم يفشل، ولو فيه [[set -e]] السكربت كله يقف. في السكربتات [[mkdir -p]] دايمًا.` },
            { lvl: 'تطبيق', t: R`**ابني:** اعمل هيكل API كامل في أمر واحد: [[mkdir -p shop/{src/{routes,models},public/{css,js},tests}]].`, done: R`[[tree shop]] بيوريك الفولدرات متداخلة صح، وآخر سطر [[8 directories, 0 files]] (tree بيعدّ [[shop]] نفسه).`, sol: R`~~~bash
mkdir -p shop/{src/{routes,models},public/{css,js},tests}
tree shop
~~~

~~~text الناتج
shop
|-- public
|   |-- css
|   $__bt-- js
|-- src
|   |-- models
|   $__bt-- routes
$__bt-- tests

8 directories, 0 files
~~~

**ليه كده:** الشيل بيفك الأقواس من جوه لبرّه قبل [[mkdir]]: [[src/{routes,models}]] بقت [[src/routes src/models]]، فـ [[mkdir]] استلم ٥ مسارات، و [[-p]] عمل الآباء ([[shop]] و [[src]] و [[public]]). العدد ٨ = ٧ فولدرات + [[shop]] نفسه.

**الغلطة الشائعة:** مسافة بعد الفاصلة جوه الأقواس بتبوّظ الفك كله. ولو عايز تشوف الفك قبل ما ينفذ: [[echo shop/{src/{routes,models},tests}]].` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[mkdir --help]] لاقي الفلاج اللي بيطبع كل فولدر اتعمل، واللي بيحدد الصلاحيات. شغّل [[mkdir -pv -m 700 secret/keys]] وبعدين [[stat -c '%a %n' secret secret/keys]].`, done: R`[[-v]] و [[-m]]. طبع [[mkdir: created directory 'secret']] و [[mkdir: created directory 'secret/keys']]، و [[stat]] طبع [[755 secret]] و [[700 secret/keys]]: [[-m]] بيتطبّق على آخر فولدر بس، واللي في النص بياخد الافتراضي ([[umask]] 0022). في Git Bash نفس الرسالتين وبعدهم [[cannot change permissions of 'secret/keys': Permission denied]] والاتنين 755، لأن صلاحيات لينكس مش بتتحفظ على NTFS.`, sol: R`~~~bash
mkdir --help | grep -E '^  -(v|m|p),'
mkdir -pv -m 700 secret/keys
stat -c '%a %n' secret secret/keys
umask
~~~

~~~text الناتج
  -m, --mode=MODE   set file mode (as in chmod), not a=rwx - umask
  -p, --parents     no error if existing, make parent directories as needed,
  -v, --verbose     print a message for each created directory
mkdir: created directory 'secret'
mkdir: created directory 'secret/keys'
755 secret
700 secret/keys
0022
~~~

**الإجابة:** [[-v]] بيطبع كل فولدر اتعمل، و [[-m]] بيحدد الصلاحيات. والمهم: [[-m 700]] اتطبّق على [[keys]] بس (آخر واحد)، و [[secret]] اللي اتعمل في السكة خد الافتراضي: 777 ناقص الـ [[umask]] 022 = 755.

**Git Bash (اتجرّب):** نفس سطرين [[created directory]] وبعدهم [[mkdir: cannot change permissions of 'secret/keys': Permission denied]]، و [[stat]] طبع 755 للاتنين: NTFS مبيحفظش صلاحيات لينكس.

**الغلطة الشائعة:** تفتكر [[mkdir -p -m 700 a/b/c]] قفل الطريق كله. لو عايز الكل 700: [[mkdir -p a/b/c && chmod -R 700 a]]، أو [[umask 077]] قبلها.` },
            { lvl: 'تحدي', t: R`**مسألة:** اعمل فولدر لكل شهر في السنة بأمر واحد: [[mkdir -p backups/2026-{01..12}]]. وبعدين جرّب [[mkdir my project]] من غير تنصيص.`, done: R`[[ls backups]] فيه ١٢ فولدر من [[2026-01]] لـ [[2026-12]] والصفر اللي على الشمال موجود. و [[mkdir my project]] عمل فولدرين اسمهم [[my]] و [[project]]، والصح كان [[mkdir "my project"]].`, sol: R`~~~bash
mkdir -p backups/2026-{01..12}
ls backups | wc -l
ls backups | head -3
mkdir my project
ls
mkdir "my project"
ls -d my*
~~~

~~~text الناتج
12
2026-01
2026-02
2026-03
backups
my
project
my
my project
~~~

**ليه كده:** [[{01..12}]] sequence expression: لما أول رقم مكتوب بصفر على الشمال، bash بيحافظ على نفس العرض لكل الأرقام، فطلع [[2026-01]] مش [[2026-1]] (وده اللي بيخلّي الترتيب الأبجدي صح). و [[mkdir my project]] الشيل قطّعها كلمتين فعمل فولدرين. التنصيص بيخلّيها كلمة واحدة.

**الغلطة الشائعة:** تمسح [[my]] و [[project]] بـ [[rm -r my project]] وانت قصدك الفولدر اللي اسمه فيه مسافة: هيمسح التانيين. التنصيص في المسح أهم من الإنشاء.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** سطر في سكربت: [[mkdir -p "$BASE/logs"]]، و [[BASE]] طلع فاضي. شغّله كيوزر عادي ([[BASE=""; mkdir -p "$BASE/logs"]])، وبعدين احميه بسطر قبله.`, done: R`طلّع [[mkdir: cannot create directory '/logs': Permission denied]]: المسار بقى [[/logs]] في الـ root (ولو كنت root كان اتعمل فعلًا). بعد [[: "$__{BASE:?BASE فاضي}"]] قبله، السكربت وقف برسالة فيها [[BASE: BASE فاضي]] ومعملش حاجة. ده [[$__{VAR:?}]] اللي هتشوفه في درس [[$__{VAR:-default}]].`, sol: R`~~~bash
BASE=""; mkdir -p "$BASE/logs"
echo $?
~~~

~~~text الناتج
mkdir: cannot create directory '/logs': Permission denied
1
~~~

~~~bash fix.sh
: "$__{BASE:?BASE فاضي}"
mkdir -p "$BASE/logs"
~~~

~~~text الناتج
$ BASE="" bash fix.sh; echo "exit=$?"
fix.sh: line 1: BASE: BASE فاضي
exit=1
~~~

**ليه كده:** [["$BASE/logs"]] مع متغير فاضي بقت [[/logs]] في جذر الجهاز. كيوزر عادي فشلت بـ Permission denied، لكن كـ root كانت هتنجح وتعمل فولدر في [[/]] ومحدش ياخد باله. ونفس الفخ مع [[rm -rf "$DIR/"]] بيبقى كارثة.

**إزاي الحماية شغالة:** [[$__{BASE:?رسالة}]] لو [[BASE]] فاضي أو مش موجود بيطبع الرسالة ويوقّف السكربت بكود 1. و [[:]] أمر «مبيعملش حاجة»، موجود بس عشان الشيل يفك المتغير ويعمل الفحص.` },
          ],
          deep: {
            why: "بتعمل فولدر جديد، زي كليك يمين ثم New Folder. بس في الترمنال تقدر تعمل هيكل كامل من فولدرات جوه فولدرات في سطر واحد.",
            how: R`[[mkdir]] (من make directory) بيطلب من النظام يعمل فولدر فاضي في المسار اللي قلته. لو الفولدر اللي فوقه مش موجود، هيفشل. يعني [[mkdir app/src]] هيفشل لو app مش موجود.

هنا بييجي [[-p]] (من parents): بيقوله «اعمل كل الفولدرات اللي في الطريق لو ناقصة». وكمان بيخليه ميطلعش error لو الفولدر موجود أصلًا، وده بيخليه آمن في السكربتات: تشغّله ١٠ مرات يدّي نفس النتيجة.

والأقواس [[app/{public,logs,tests}]] دي مش حاجة في mkdir، دي حاجة في الشيل نفسه اسمها brace expansion. الشيل بيفكها قبل ما يشغّل mkdir، فـ mkdir بيوصله [[app/public app/logs app/tests]] كأنك كاتبهم بإيدك. تقدر تشوف ده بنفسك: اكتب [[echo app/{public,logs,tests}]].`,
            when: "وانت بتبدأ مشروع جديد. في سكربت بيعمل فولدر للباك أب أو اللوجات، ودايمًا بـ [[-p]] عشان ميفشلش لو الفولدر موجود.",
            mistakes: "مسافة جوه الأقواس: [[{a, b}]] مش هتشتغل صح، لازم [[{a,b}]] لازقين. ونسيان [[-p]] لما الفولدر اللي فوق مش موجود، فيطلع «No such file or directory»."
          },
          teach: R`## [[mkdir]] بيعمل فولدر، و [[-p]] والأقواس بيخلّوه يعمل كتير مرة واحدة

[[mkdir]] = make directory. المثال ٣ سطور، كل واحد أقوى من اللي قبله. اتشغّلوا على أوبونتو 24.04 جوه Docker كيوزر [[ali]] في فولدر [[~/lab]].

---

## ١. [[mkdir test]]

أبسط شكل: اسم واحد، فولدر واحد في المكان اللي انت فيه. مش بيطبع حاجة لو نجح. ولو كررته:

~~~text الناتج لو الفولدر موجود
mkdir: cannot create directory ‘test’: File exists
~~~

---

## ٢. [[mkdir -p app/src/components]]

المسار ده ٣ فولدرات جوه بعض. من غير [[-p]]، و [[app]] مش موجود:

~~~text الناتج من غير -p
mkdir: cannot create directory ‘app/src/components’: No such file or directory
~~~

[[mkdir]] العادي بيعمل آخر فولدر في المسار بس، ولازم اللي قبله يكون موجود. [[-p]] (من parents، يعني الأهالي: الفولدرات اللي فوق) بيعمل كل اللي ناقص في الطريق. وبعدها [[ls -R app]] ([[-R]] يعني ادخل جوه كل فولدر):

~~~text الناتج
app:
src

app/src:
components

app/src/components:
~~~

وكمان [[mkdir -p test]] على فولدر موجود مش بيطلّع error خالص، وده اللي بيخليه آمن في السكربتات.

---

## ٣. [[mkdir -p app/{public,logs,tests}]]

الأقواس دي اسمها **brace expansion**، ودي حاجة في الشيل مش في mkdir. الشيل بيفكها الأول، وتقدر تشوف بنفسك هيفكها لإيه بـ echo:

~~~bash
echo app/{public,logs,tests}
~~~

~~~text الناتج
app/public app/logs app/tests
~~~

يعني mkdir استلم ٣ أسامي كأنك كاتبهم بإيدك. وبعدها:

~~~text ls app
logs  public  src  tests
~~~

مترتبين أبجديًا، و [[src]] من السطر اللي فات.

### لو حطيت مسافة جوه الأقواس

~~~bash
echo {a, b}
~~~

~~~text الناتج
{a, b}
~~~

المسافة كسرت الأقواس لكلمتين، فالشيل مافكهاش وسابها كنص.

---

## ملخص

| تكتب | بيحصل إيه |
|---|---|
| [[mkdir test]] | فولدر واحد، ويفشل لو موجود |
| [[mkdir -p a/b/c]] | كل اللي ناقص في المسار، ومن غير error لو موجود |
| [[mkdir -p app/{x,y}]] | الشيل بيفكها لـ [[app/x app/y]] |

> على الماك [[mkdir -p]] والأقواس نفس الكلام في zsh (الأقواس ميزة في zsh كمان).

## flags تانية، و [[rmdir]]

~~~text اتشغّل فعلًا: تشغيلة واحدة لجداول الـ flags في الوحدة دي (container أوبونتو 24.04، coreutils 9.4، كيوزر ali في فولدر فاضي ~/g)
ali@lab:~/g$ mkdir -v -p site/css site/js
mkdir: created directory 'site'
mkdir: created directory 'site/css'
mkdir: created directory 'site/js'
ali@lab:~/g$ mkdir -m 700 secret; ls -ld secret
drwx------ 2 ali ali 4096 Dec 24 08:36 secret
ali@lab:~/g$ rmdir site/js; ls site
css
ali@lab:~/g$ rmdir site; echo "exit=$?"
rmdir: failed to remove 'site': Directory not empty
exit=1
ali@lab:~/g$ rmdir -v -p site/css; ls
rmdir: removing directory, 'site/css'
rmdir: removing directory, 'site'
secret
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[-v]] | verbose: بيطبع سطر لكل فولدر عمله فعلًا. مع [[-p]] تشوف إن [[site]] نفسه اتعمل قبل اللي جواه |
| [[-m 700]] | mode: الصلاحيات من أول لحظة ([[drwx------]]: انت بس)، بدل ما تعمل الفولدر وبعدين [[chmod]] وفي النص حد يلحق يدخله |
| [[rmdir]] | بيمسح فولدر **فاضي** بس. لو جواه حاجة بيرفض ([[Directory not empty]]) ويخرج بـ 1، فمستحيل يمسح حاجة بالغلط |
| [[rmdir -p]] | بيمسح الفولدر وبعدين أبوه لو بقى فاضي، وهكذا لفوق: [[site/css]] وبعده [[site]] |

## الخلاصة

في السكربتات استخدم [[mkdir -p]] دايمًا. والأقواس من غير مسافات، ولو مش متأكد حط [[echo]] قبل الأمر الأول.`,
          lines: [
            "make directory: اعمل فولدر اسمه test.",
            "[[-p]] من parents: اعمل app، وجواه src، وجواه components، مرة واحدة، حتى لو مش موجودين.",
            "الأقواس بتعمل ٣ فولدرات جوه app في أمر واحد. متحطش مسافة بعد الفاصلة جوه الأقواس."
          ],
          sol: R`[[ls app]] هيطبع [[logs  public  src]] (مترتبين أبجديًا مش بترتيب ما كتبتهم). الأقواس [[{src,public,logs}]] مش بتاعة mkdir، الشيل هو اللي بيفردها لـ [[app/src app/public app/logs]] قبل ما mkdir يشتغل، و [[-p]] بيعمل [[app]] نفسه الأول لو مش موجود.

لو لقيت فولدر واحد اسمه حرفيًا [[{src,public,logs}]]، يبقى حطيت مسافة بعد الفاصلة ([[{src, public}]]) أو حطيت النمط جوه علامات تنصيص، والاتنين بيوقفوا الفرد. وتقدر تشوف الفرد قبل التنفيذ بـ [[echo app/{src,public,logs}]].`
        },
        {
          cmd: "touch",
          title: "اعمل ملف فاضي",
          desc: R`[[touch]] بيعمل ملف فاضي، وده أسرع طريقة تعمل ملف كود جديد أو [[.env]] من الترمنال. ممكن تكتب أكتر من اسم في نفس الأمر، والأقواس [[{server,routes}.js]] شغالة زي mkdir وبتتفك لـ [[server.js routes.js]].

ولو الملف موجود أصلًا، [[touch]] مش بيمسح اللي فيه، بيحدّث وقت آخر تعديل عليه بس، ومن هنا جه الاسم («يلمس» الملف).

الملف اللي اسمه بيبدأ بنقطة زي [[.env]] بيتعمل عادي بس مش هيبان في [[ls]] من غير [[-a]]. و touch مش بيعمل فولدرات: لو [[app/src]] مش موجود اعمله الأول بـ [[mkdir -p]].`,
          example: R`touch index.js .env
touch app/src/{server,routes}.js`,
          try: "اعمل [[app/src/server.js]] و [[.env]] وتأكد إن [[.env]] مش باين غير بـ [[ls -a]].",
          ref: [
            { t: R`touch(1)`, url: "https://man7.org/linux/man-pages/man1/touch.1.html" },
            { t: R`truncate(1)`, url: "https://man7.org/linux/man-pages/man1/truncate.1.html" },
          ],
          pre: [
            { to: "bash/ls", why: R`بنشوف التاريخ والحجم بـ ls -l` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[touch app/src/server.js .env]] وقارن [[ls]] و [[ls -a]] جوه نفس الفولدر.`, done: R`[[.env]] ظاهر في [[ls -a]] بس، و [[ls app/src]] فيه [[server.js]]، و [[ls -l]] بيقول إن حجمهم 0.`, sol: R`~~~bash
mkdir -p app/src
touch app/src/server.js .env
ls
ls -a
ls -l app/src/server.js .env
~~~

~~~text الناتج
app
.
..
.env
app
-rw-r--r-- 1 ali ali 0 Dec 23 09:48 .env
-rw-r--r-- 1 ali ali 0 Dec 23 09:48 app/src/server.js
~~~

**ليه كده:** [[touch]] عمل الملفين فاضيين (الحجم 0 في العمود الخامس). [[.env]] بيبدأ بنقطة فمستخبي من [[ls]] العادي.

**الغلطة الشائعة:** تعمل [[touch app/src/server.js]] قبل ما [[app/src]] يبقى موجود: [[touch]] مبيعملش فولدرات (تمرين #3).` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** اعمل [[touch notes.txt]] واقرا الوقت بـ [[ls -l notes.txt]]، واستنى دقيقة، واعمل [[touch notes.txt]] تاني.`, done: R`الوقت في [[ls -l]] اتغيّر للدقيقة الحالية، والملف فضل موجود بنفس الحجم: [[touch]] على ملف موجود بيحدّث الوقت بس ومبيفضّيهوش.`, sol: R`~~~bash
echo hi > notes.txt
ls -l notes.txt
# بعد دقيقة
touch notes.txt
ls -l notes.txt
cat notes.txt
~~~

~~~text الناتج
-rw-r--r-- 1 ali ali 3 Dec 23 09:48 notes.txt
-rw-r--r-- 1 ali ali 3 Dec 23 09:49 notes.txt
hi
~~~

**ليه كده:** على ملف موجود [[touch]] بيحدّث وقت آخر تعديل (mtime) بس: الحجم لسه 3 والمحتوى لسه [[hi]]. (عشان متستناش، الدقيقة اتعملت بـ [[touch -d '1 minute ago' notes.txt]] قبل الـ [[touch]].)

**ليه ده مفيد:** [[make]] و [[find -newer]] بيقرروا حاجات حسب الوقت ده، فـ [[touch]] بيقولهم «الملف ده اتغيّر» من غير ما تفتحه.

**الغلطة الشائعة:** تفتكر [[touch]] بيفضّي الملف. اللي بيفضّي [[> notes.txt]].` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[touch --help]] لاقي الفلاج اللي مبيعملش الملف لو مش موجود، واللي بياخد الوقت من ملف تاني. جرّب [[touch -c ghost.txt; ls ghost.txt]]، وبعدين [[touch -d "2020-01-01" old.log; touch -r old.log copy.log; stat -c '%y %n' old.log copy.log]].`, done: R`[[-c]] و [[-r]]. [[ls ghost.txt]] قال [[No such file or directory]] (يعني [[-c]] معملش حاجة)، والسطرين في [[stat]] بيبدأوا بنفس الوقت [[2020-01-01 00:00:00]]. ده اللي بتستخدمه لما تنسخ ملف وعايز تاريخه يفضل زي الأصل.`, sol: R`~~~bash
touch --help | grep -E '^  -(c|r|d),'
touch -c ghost.txt; ls ghost.txt
touch -d "2020-01-01" old.log; touch -r old.log copy.log; stat -c '%y %n' old.log copy.log
~~~

~~~text الناتج
  -c, --no-create        do not create any files
  -d, --date=STRING      parse STRING and use it instead of current time
  -r, --reference=FILE   use this file's times instead of current time
ls: cannot access 'ghost.txt': No such file or directory
2020-01-01 00:00:00.000000000 +0000 old.log
2020-01-01 00:00:00.000000000 +0000 copy.log
~~~

**الإجابة:** [[-c]] (no-create): حدّث الوقت لو الملف موجود، ومتعملهوش لو مش موجود. [[-r]] (reference): خد الوقت من ملف تاني. [[-d]] بياخد تاريخ مكتوب بالكلام.

**الغلطة الشائعة:** [[+0000]] في الآخر = UTC (الـ container). على جهازك هتشوف المنطقة الزمنية بتاعتك، و [[touch -d "2020-01-01"]] معناها منتصف الليل بتوقيتك انت.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** [[touch nodir/x]] والفولدر مش موجود، وصلّحها. وبعدين اعمل ملف بتاريخ قديم: [[touch -d "10 days ago" old.log]].`, done: R`الأول طلّع [[cannot touch 'nodir/x': No such file or directory]] (touch مبيعملش فولدرات)، وبعد [[mkdir -p nodir]] نجح. و [[ls -l old.log]] تاريخه من ١٠ أيام: دي الطريقة اللي هتجرّب بيها [[find -mtime]] بعدين من غير ما تستنى.`, sol: R`~~~bash
touch nodir/x
mkdir -p nodir && touch nodir/x && ls nodir
touch -d "10 days ago" old.log
ls -l --time-style=+%F old.log
date +%F
~~~

~~~text الناتج
touch: cannot touch 'nodir/x': No such file or directory
x
-rw-r--r-- 1 ali ali 0 2026-12-13 old.log
2026-12-23
~~~

**ليه كده:** [[touch]] بيعمل ملفات بس، فلما الفولدر مش موجود الرسالة «No such file or directory» بتتكلم عن [[nodir]] مش [[x]]. و [[-d "10 days ago"]] بيفهم كلام زي ده، والتاريخ طلع قبل النهارده بعشر أيام بالظبط.

**الاستخدام:** لما تكتب سكربت بيمسح اللوجات الأقدم من أسبوع ([[find -mtime +7]]) تجرّبه على ملفات زي دي بدل ما تستنى أسبوع.` },
            { lvl: 'تحدي', t: R`**ابني:** اعمل ١٢ ملف تقارير للشهور بأمر واحد: [[touch report-{01..12}.md]]. وبعدين عدّهم، وعدّ اللي من يناير لسبتمبر بس بنجمة.`, done: R`[[ls report-* | wc -l]] طبع 12، و [[ls report-0* | wc -l]] طبع 9، والأسامي فيها الصفر اللي على الشمال ([[report-01.md]]) فبتترتب صح مع [[report-10.md]].`, sol: R`~~~bash
touch report-{01..12}.md
ls report-* | wc -l
ls report-0* | wc -l
ls report-1*
~~~

~~~text الناتج
12
9
report-10.md
report-11.md
report-12.md
~~~

**ليه كده:** [[{01..12}]] عمل ١٢ اسم بنفس العرض. [[report-0*]] بيطابق [[01]] لـ [[09]] = ٩، و [[report-1*]] الباقي. ولو كتبت [[{1..12}]] كان [[report-10.md]] هيترتب قبل [[report-2.md]] أبجديًا.` },
          ],
          deep: {
            why: "الاسم غريب، بس هو أسرع طريقة تعمل ملف فاضي. ومفيد لما تحتاج ملف يكون موجود وبعدين تكتب فيه، زي [[.env]] أو ملف كود جديد.",
            how: R`الوظيفة الأصلية لـ [[touch]] حاجة تانية خالص: إنه «يلمس» الملف فيحدّث وقت آخر تعديل عليه للحظة دي، من غير ما يغيّر محتواه. ومن هنا الاسم.

بس لو الملف مش موجود، بيعمله فاضي. والناس بقت تستخدمه أساسًا للحاجة التانية دي.

ممكن تكتب أكتر من ملف في أمر واحد، والأقواس برضه شغالة زي mkdir لأن الشيل هو اللي بيفكها. والملف اللي اسمه بيبدأ بنقطة زي [[.env]] هيتعمل عادي بس مش هيبان في [[ls]] من غير [[-a]].`,
            when: "عمل ملفات فاضية لمشروع جديد. عمل .env أو .gitignore. وأحيانًا عشان تخلي أداة (زي أدوات الـ build) تفتكر إن الملف اتغير فتعيد تشغيل حاجة.",
            mistakes: R`إنك تستنى [[touch]] يحط كلام في الملف. هو بيعمل ملف فاضي بس. عشان تكتب جواه استخدم محرر زي nano، أو [[echo "text" > file]] (في المستوى ٢).`
          },
          teach: R`## [[touch]] بيعمل ملف فاضي، أو بيحدّث وقت ملف موجود

المثال سطرين، اتشغّلوا على أوبونتو 24.04 جوه Docker كيوزر [[ali]].

---

## ١. [[touch index.js .env]]

اسمين بعد الأمر = ملفين. مش بيطبع حاجة. والاتنين فاضيين (حجمهم 0). [[ls]] هيعرض [[index.js]] بس، و [[ls -a]] هيعرض الاتنين، لأن [[.env]] بيبدأ بنقطة.

### ولو الملف موجود؟

[[touch]] مش بيمسح اللي جواه. بيغيّر وقت آخر تعديل بس للحظة دي. جرّبنا [[ls -l]] قبل وبعد [[touch index.js]] بثانية:

~~~text قبل
-rw-rw-r-- 1 ali ali 0 07:54:51 index.js
~~~

~~~text بعد
-rw-rw-r-- 1 ali ali 0 07:54:52 index.js
~~~

الوقت بس اللي اتغيّر، ومن هنا الاسم: «يلمس» الملف.

---

## ٢. [[touch app/src/{server,routes}.js]]

نفس الأقواس بتاعة mkdir: الشيل بيفكها لـ [[app/src/server.js app/src/routes.js]] قبل ما touch يشتغل:

~~~text ls app/src
components  routes.js  server.js
~~~

### لو الفولدر مش موجود

touch مش بيعمل فولدرات:

~~~text الناتج
touch: cannot touch 'nope/x.js': No such file or directory
~~~

الحل [[mkdir -p nope]] الأول.

---

> على الماك [[touch]] نسخة BSD، بس الاستخدام ده نفسه بالظبط.

## flags تانية، و [[truncate]]

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/g$ touch -d "2026-01-15 09:30" old.txt; ls -l --time-style=long-iso old.txt
-rw-rw-r-- 1 ali ali 0 2026-01-15 09:30 old.txt
ali@lab:~/g$ touch -t 202602011200 feb.txt; ls -l --time-style=long-iso feb.txt
-rw-rw-r-- 1 ali ali 0 2026-02-01 12:00 feb.txt
ali@lab:~/g$ touch -r old.txt copy-time.txt; ls -l --time-style=long-iso copy-time.txt
-rw-rw-r-- 1 ali ali 0 2026-01-15 09:30 copy-time.txt
ali@lab:~/g$ touch -c nothere.txt; ls nothere.txt; echo "exit=$?"
ls: cannot access 'nothere.txt': No such file or directory
exit=2
ali@lab:~/g$ touch -a old.txt; stat -c "access=%x | modify=%y" old.txt | cut -c1-80
access=2026-12-24 08:36:54.839198125 +0000 | modify=2026-01-15 09:30:00.00000000
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[-d "2026-01-15 09:30"]] | date: يحط وقت التعديل اللي انت عايزه بكلام مفهوم |
| [[-t 202602011200]] | نفس الفكرة بصيغة ثابتة: سنة شهر يوم ساعة دقيقة ([[YYYYMMDDhhmm]]) |
| [[-r old.txt]] | reference: انسخ وقت ملف تاني |
| [[-c]] | no create: لو الملف مش موجود متعملهوش. [[ls]] بعدها قال [[No such file or directory]] |
| [[-a]] | access بس: يغيّر وقت آخر قراية ([[%x]] في [[stat]]) ويسيب وقت التعديل ([[%y]]) زي ما هو |
| [[truncate -s 1M]] | يخلّي حجم الملف بالظبط ده: لو أصغر بيكبّره بأصفار، ولو أكبر بيقصّه. [[du -k]] قال [[0]]: الأصفار دي «ثقوب» مش واخدة مكان (sparse) |
| [[truncate -s 0]] | يفضّي الملف ويسيبه موجود بنفس الاسم والصلاحيات. ده اللي تعمله في لوج كبير برنامج لسه فاتحه، بدل [[rm]] |

## الخلاصة

[[touch]] = ملف فاضي لو مش موجود، ووقت جديد لو موجود. عشان تكتب جوه الملف استخدم محرر أو [[>]].`,
          lines: ["اعمل ملفين فاضيين: index.js و .env.", "اعمل server.js و routes.js جوه app/src بالأقواس."],
          sol: R`[[touch app/src/server.js .env]] بيعمل الاتنين فاضيين ومش بيطبع حاجة. [[ls]] هيعرض [[app]] (والباقي اللي عندك) من غير [[.env]]، و [[ls -a]] هيعرض [[.  ..  .env  app]].

لو [[touch]] قالك No such file or directory على [[app/src/server.js]]، يبقى فولدر [[app/src]] نفسه مش موجود: touch مش بيعمل فولدرات، اعمله الأول بـ [[mkdir -p app/src]].`
        },
        {
          cmd: "cp",
          title: "انسخ",
          desc: R`[[cp]] (من copy) بينسخ ملف أو فولدر. أول اسم المصدر، وآخر اسم الهدف، ودايمًا بالترتيب ده: [[cp .env.example .env]] بيعمل .env جديد نسخة من النموذج. ولو الهدف فولدر موجود، النسخة بتتحط جواه بنفس الاسم.

[[-r]] (من recursive) لازم مع الفولدرات، عشان يدخل جواها وينسخ كل حاجة؛ من غيرها هيقولك omitting directory. و [[-i]] (من interactive) بيسألك قبل ما يكتب فوق ملف موجود. و [[*.js]] معناها «كل الملفات اللي اسمها بينتهي بـ .js»، والنجمة دي اسمها wildcard وليها درس في آخر القسم ده.

أهم تحذير: لو فيه ملف بنفس اسم الهدف، [[cp]] من غير [[-i]] بيكتب فوقه من غير ما يسأل، والقديم بيضيع.`,
          example: R`cp .env.example .env
cp -r src src_backup
cp -i *.js backup/`,
          try: "انسخ فولدر app كله لـ [[app_copy]]، واتأكد إن الملفات اتنسخت جواه.",
          ref: [
            { t: R`cp(1)`, url: "https://man7.org/linux/man-pages/man1/cp.1.html" },
            { t: R`GNU Coreutils: cp invocation`, url: "https://www.gnu.org/software/coreutils/manual/coreutils.html#cp-invocation" },
          ],
          pre: [
            { to: "bash/mkdir", why: R`بننسخ لفولدرات بنعملها` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[touch .env.example]] وبعدين [[cp .env.example .env]].`, done: R`[[ls -a]] فيه الملفين، والأصل لسه موجود: [[cp]] مبيحرّكش الأصل زي [[mv]].`, sol: R`~~~bash
touch .env.example
cp .env.example .env
ls -a
~~~

~~~text الناتج
.
..
.env
.env.example
~~~

**ليه كده:** [[cp]] بيعمل ملف جديد بنفس المحتوى والأصل بيفضل مكانه. ده بالظبط اللي بتعمله في أي مشروع بعد [[git clone]]: نسخة من [[.env.example]] تحط فيها أسرارك.

**الغلطة الشائعة:** تعمل [[mv .env.example .env]] بدل [[cp]]، فالمثال يختفي من الريبو وزمايلك ميلاقوهوش.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** قبل ما تعدّل فولدر، خد نسخة: [[cp -r src src_backup]]. وبعدين امسح ملف من [[src]] ورجّعه من النسخة.`, done: R`[[ls src_backup]] فيه نفس ملفات [[src]]، والملف اللي مسحته رجع بـ [[cp src_backup/اسمه src/]] و [[ls src]] بقى زي الأول.`, sol: R`~~~bash
cp -r src src_backup
rm src/util.js
ls src
cp src_backup/util.js src/
ls src src_backup
~~~

~~~text الناتج
app.js
src:
app.js
util.js

src_backup:
app.js
util.js
~~~

**ليه كده:** [[-r]] (recursive) لازم مع الفولدرات: بينسخ الفولدر وكل اللي جواه. والرجوع [[cp]] عادي للملف الواحد، و [[/]] في آخر [[src/]] بتأكد إنه فولدر.

**الغلطة الشائعة:** النسخة في نفس الفولدر بتتنسخ مع المشروع وتتعمل commit. خليها برّه ([[cp -r src ../src_backup]]) أو زوّدها في [[.gitignore]].` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[cp --help]] لاقي الفلاج اللي بيحافظ على تاريخ الملف. جرّب: [[touch -d "2020-01-01 10:00" o.txt; cp o.txt a.txt; cp -p o.txt b.txt; stat -c '%y %n' a.txt b.txt]]. وبعدين جرّب [[cp -n]] على ملف موجود.`, done: R`[[-p]] (أو [[-a]] اللي بيحافظ على كل حاجة). [[a.txt]] تاريخه دلوقتي، و [[b.txt]] تاريخه [[2020-01-01 10:00:00]] زي الأصل. و [[cp -n]] على أوبونتو 24.04 (coreutils 9.4) مكتبش فوق الملف بس طبّع تحذير [[behavior of -n is non-portable and may change in future; use --update=none instead]]، وفي Git Bash (coreutils 9.0) سكت.`, sol: R`~~~bash
cp --help | grep -E '^  -(p|a|n)'
touch -d "2020-01-01 10:00" o.txt; cp o.txt a.txt; cp -p o.txt b.txt; stat -c '%y %n' a.txt b.txt
echo new > n.txt; echo old > m.txt
cp -n n.txt m.txt; echo $?; cat m.txt
cp --update=none n.txt m.txt; echo $?; cat m.txt
~~~

~~~text الناتج
  -a, --archive                same as -dR --preserve=all
  -n, --no-clobber             do not overwrite an existing file and do not fail
  -p                           same as --preserve=mode,ownership,timestamps
2026-12-23 09:48:45.390576359 +0000 a.txt
2020-01-01 10:00:00.000000000 +0000 b.txt
cp: warning: behavior of -n is non-portable and may change in future; use --update=none instead
0
old
0
old
~~~

**الإجابة:** [[-p]] بيحافظ على الوقت والصلاحيات والمالك، و [[-a]] بيحافظ على كل حاجة ومعاه [[-r]] (للباك أب). [[cp -n]] مكتبش فوق [[m.txt]] (لسه [[old]])، بس coreutils 9.4 على أوبونتو طبّع التحذير، والبديل الجديد [[--update=none]] بيعمل نفس الحاجة من غير تحذير.

**Git Bash (اتجرّب، coreutils 9.0):** [[cp -n]] سكت خالص ورجّع 0. يعني نفس الأمر بيطلّع رسالة على جهاز ومبيطلّعش على جهاز تاني، وفي coreutils 9.2 و 9.3 كمان كان بيرجّع 1 لما يتخطّى ملف، فسكربت فيه [[set -e]] كان بيقف. في السكربتات اكتب [[--update=none]] أو [[cp -n ... || true]].` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** اعمل [[cp -r src backup]] مرتين ورا بعض واكتب [[ls backup]]. وبعدين في فولدر فيه [[.env]] وفولدر جواه، اعمل [[cp * dest/]].`, done: R`بعد المرة التانية [[ls backup]] فيه فولدر اسمه [[src]] جواه: النسخة التانية دخلت جوه الأولى بدل ما تكتب فوقها. و [[cp *]] طلّع [[-r not specified; omitting directory]] و [[$?]] بـ 1، و [[.env]] متنسخش أصلًا لأن [[*]] مبيطابقش الملفات اللي بتبدأ بنقطة.`, sol: R`~~~bash
mkdir -p src && touch src/a.js
cp -r src backup
cp -r src backup
ls backup
mkdir w && cd w && touch .env f.txt && mkdir sub dest
cp * dest/; echo $?
ls -A dest
~~~

~~~text الناتج
a.js
src
cp: -r not specified; omitting directory 'dest'
cp: -r not specified; omitting directory 'sub'
1
f.txt
~~~

**ليه كده:** أول مرة [[backup]] مكانش موجود فـ [[cp]] عمله نسخة من [[src]]. تاني مرة [[backup]] موجود، فـ [[cp]] فهم «انسخ [[src]] جواه» فبقى [[backup/src]]. وفي التاني: [[*]] اتفكت لـ [[dest f.txt sub]] (من غير [[.env]] لأنها بتبدأ بنقطة)، و [[cp]] من غير [[-r]] رفض الفولدرين وكمّل بالملف ورجّع 1.

**الحل:** نسخة تتكتب فوق القديمة: [[cp -rT src backup]] (T = الهدف هو الفولدر نفسه) أو [[rm -rf backup && cp -r src backup]]، وللمحتوى كله مع المخفي [[cp -r src/. dest/]] (التمرين الجاي).` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** فولدر [[src]] فيه [[x]] و [[.env]]. انسخ محتواه لفولدرين بطريقتين: [[cp -r src/. d1/]] و [[cp -r src/* d2/]]، وعدّ بـ [[ls -A d1 | wc -l]] و [[ls -A d2 | wc -l]].`, done: R`[[d1]] فيه 2 و [[d2]] فيه 1: النجمة مبتطابقش [[.env]]، و [[src/.]] بينسخ كل اللي جوه الفولدر بما فيه المخفي. ده الفرق اللي بيخلّي نشر يطلع من غير ملف إعدادات.`, sol: R`~~~bash
mkdir -p src d1 d2 && touch src/x src/.env
cp -r src/. d1/
cp -r src/* d2/
ls -A d1 | wc -l
ls -A d2 | wc -l
~~~

~~~text الناتج
2
1
~~~

**ليه كده:** [[src/*]] الشيل بيفكها قبل [[cp]]، والنجمة مبتطابقش الأسامي اللي بتبدأ بنقطة، فـ [[.env]] اتساب. [[src/.]] اسم الفولدر نفسه، و [[cp -r]] بينسخ كل اللي جواه من غير ما الشيل يفك حاجة، فالمخفي اتنسخ.

**الغلطة الشائعة:** سكربت نشر فيه [[cp -r build/* /var/www/]] والموقع يطلع من غير [[.htaccess]]. استخدم [[build/.]] أو [[rsync -a build/ dest/]].` },
          ],
          deep: {
            why: "بتعمل نسخة من ملف أو فولدر، زي Copy ثم Paste. أشهر استخدام عند المطورين: [[cp .env.example .env]]، لما تنزّل مشروع وتعمل ملف الإعدادات بتاعك من النموذج.",
            how: R`[[cp]] (من copy) بيقرا الملف الأصلي ويكتب نسخة منه بايت ببايت في المكان الجديد. أول اسم المصدر، وآخر اسم الهدف، ودايمًا بالترتيب ده.

الهدف ممكن يبقى حاجتين: لو فولدر موجود، النسخة بتتحط جواه بنفس الاسم. لو مش فولدر موجود، الـ cp بيعمل ملف جديد بالاسم ده.

أخطر حاجة لازم تعرفها: لو فيه ملف بنفس اسم الهدف، [[cp]] بيكتب فوقه من غير ما يسألك، والقديم بيضيع. [[-i]] (من interactive) بيخليه يسألك الأول.

والفولدرات: فولدر جواه حاجات، فـ [[cp]] العادي بيرفض ينسخه. [[-r]] (recursive) بيقوله «ادخل جوه وانسخ كل حاجة». وعلامة [[*.js]] الشيل بيفكها قبل ما cp يشتغل لأسامي كل الملفات اللي بتنتهي بـ .js.`,
            when: "عمل .env من .env.example. عمل نسخة احتياطية من ملف قبل ما تعدّله: [[cp nginx.conf nginx.conf.bak]]، ودي عادة ممتازة على السيرفر. نسخ فولدر مشروع عشان تجرب فيه حاجة.",
            mistakes: "الكتابة فوق ملف موجود من غير ما تاخد بالك. عوّد نفسك على [[-i]] مع الملفات المهمة. ونسيان [[-r]] مع الفولدرات، فيطلع «omitting directory»."
          },
          teach: R`## [[cp]] بينسخ: المصدر الأول، والهدف في الآخر

[[cp]] = copy. المثال ٣ سطور: ملف لملف، وفولدر لفولدر، وكذا ملف لجوه فولدر. اتشغّلوا على أوبونتو 24.04 جوه Docker كيوزر [[ali]].

---

## ١. [[cp .env.example .env]]

المصدر [[.env.example]] (النموذج اللي جاي مع المشروع)، والهدف [[.env]] (ملف جديد). بعدها [[cat .env]]:

~~~text الناتج
PORT=3000
DB_URL=
~~~

نسخة بالظبط. ولو [[.env]] كان موجود، كان اتكتب فوقه من غير سؤال.

---

## ٢. [[cp -r src src_backup]]

من غير [[-r]]:

~~~text الناتج
cp: -r not specified; omitting directory 'src'
~~~

يعني «مكتبتش [[-r]]، فهسيب الفولدر». [[-r]] (recursive) بيقوله ادخل جوه الفولدر وانسخ كل حاجة فيه، وفولدر جوه فولدر، لحد الآخر. بعدها [[ls src_backup]] طلّع [[a.js]] اللي كان في src.

---

## ٣. [[cp -i *.js backup/]]

حاجتين جديدتين:

- [[*.js]]: الشيل بيفكها لكل الأسامي اللي بتنتهي بـ [[.js]] (ليها درس في آخر القسم).
- [[-i]] (interactive): اسألني قبل ما تكتب فوق ملف موجود.

وبما إن آخر حاجة [[backup/]] فولدر موجود، النسخ بتتحط جواه بنفس أساميها. ولما واحد منهم كان موجود هناك، سألنا:

~~~text الناتج
cp: overwrite 'backup/a.js'?
~~~

[[y]] يكتب فوقه، و [[n]] أو Enter يسيبه.

---

## ملخص

| الحتة | معناها |
|---|---|
| أول اسم | المصدر (اللي هيتنسخ) |
| آخر اسم | الهدف: اسم جديد، أو فولدر موجود تتحط جواه |
| [[-r]] | لازم للفولدرات |
| [[-i]] | اسأل قبل الكتابة فوق ملف |

> على الماك [[cp]] نسخة BSD والـ flags دي نفسها شغالة، بس رسالة نسيان [[-r]] بتبقى [[cp: src is a directory (not copied).]] (من الـ man page).

## flags تانية

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/g$ mkdir -p src/a dst && echo v1 > src/a/f.txt && echo hi > src/b.txt
ali@lab:~/g$ cp -v src/b.txt dst/
'src/b.txt' -> 'dst/b.txt'
ali@lab:~/g$ echo new > src/b.txt; cp -n src/b.txt dst/; cat dst/b.txt
cp: warning: behavior of -n is non-portable and may change in future; use --update=none instead
hi
ali@lab:~/g$ touch -d "2026-01-01" dst/b.txt; cp -u -v src/b.txt dst/; cat dst/b.txt
'src/b.txt' -> 'dst/b.txt'
new
ali@lab:~/g$ cp -u -v src/b.txt dst/; echo "exit=$?"
exit=0
ali@lab:~/g$ cp --backup=numbered src/b.txt dst/b.txt; cp --backup=numbered src/b.txt dst/b.txt; ls dst
b.txt
b.txt.~1~
b.txt.~2~
ali@lab:~/g$ cp --parents -v src/a/f.txt dst/
src -> dst/src
src/a -> dst/src/a
'src/a/f.txt' -> 'dst/src/a/f.txt'
ali@lab:~/g$ cp -t dst/ src/b.txt src/a/f.txt; ls dst
b.txt
b.txt.~1~
b.txt.~2~
f.txt
src
ali@lab:~/g$ chmod 600 src/b.txt; touch -d "2026-01-01" src/b.txt
ali@lab:~/g$ cp src/b.txt plain.txt; cp --preserve=mode,timestamps src/b.txt kept.txt; cp -p src/b.txt p.txt
ali@lab:~/g$ stat -c "%A %y %n" plain.txt kept.txt p.txt | cut -c1-21,47-
-rw------- 2026-12-24 plain.txt
-rw------- 2026-01-01 kept.txt
-rw------- 2026-01-01 p.txt
ali@lab:~/g$ cp -a src backup; stat -c "%A %y %n" backup/b.txt | cut -c1-21,47-
-rw------- 2026-01-01 backup/b.txt
ali@lab:~/g$ ln -s src/b.txt link.txt; cp link.txt c1.txt; cp -P link.txt c2.txt; stat -c "%F: %n" c1.txt c2.txt
regular file: c1.txt
symbolic link: c2.txt
ali@lab:~/g$ mkdir -p lnk && ln -sfn ../src lnk/to-src; cp -r lnk r1; cp -rL lnk r2; stat -c "%F: %n" r1/to-src r2/to-src
symbolic link: r1/to-src
directory: r2/to-src
ali@lab:~/g$ cp -rH lnk/to-src r3; cp -r lnk/to-src r4; stat -c "%F: %n" r3 r4
directory: r3
symbolic link: r4
ali@lab:~/g$ chmod 444 dst/b.txt; cp src/b.txt dst/b.txt; echo "exit=$?"; cp -f src/b.txt dst/b.txt; echo "exit=$?"
cp: cannot create regular file 'dst/b.txt': Permission denied
exit=1
exit=0
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[-v]] | يطبع كل نسخة: [[المصدر -> الهدف]] |
| [[-n]] | متكتبش فوق ملف موجود ([[dst/b.txt]] فضل [[hi]]). coreutils 9.4 بيحذّر إن معناها ممكن يتغير ويقترح [[--update=none]]: استخدمها في السكربتات |
| [[-u]] | update: انسخ بس لو المصدر أحدث من الهدف أو الهدف مش موجود. المرة التانية مطبعش حاجة، لأن الهدف بقى أحدث من المصدر (اتعمل وقت النسخ) |
| [[--backup=numbered]] | قبل ما يكتب فوق الملف، يحفظ القديم باسم [[b.txt.~1~]] وبعده [[~2~]] |
| [[--parents]] | ينسخ المسار كله تحت الهدف: [[src/a/f.txt]] بقى [[dst/src/a/f.txt]] |
| [[-t dst/]] | target: الفولدر الهدف الأول وبعده الملفات. مفيد مع [[xargs]] و [[find]] لأن الملفات بتيجي في الآخر |
| [[--preserve=mode,timestamps]] | يحافظ على الصلاحيات والوقت. من غيره [[plain.txt]] وقته بقى النهارده |
| [[-p]] | اختصار لـ mode و ownership و timestamps |
| [[-a]] | archive: [[-r]] و [[-p]] و links زي ما هي، وده اللي تستخدمه في الباك أب |
| [[-P]] | متتبعش الـ symlink: انسخه هو كـ link ([[c2.txt]]). من غيره، اتنسخ المحتوى اللي بيشاور عليه في ملف عادي ([[c1.txt]]) |
| [[-L]] | مع [[-r]]: اتبع **كل** link جوه الفولدر وانسخ اللي بيشاور عليه ([[r2/to-src]] فولدر حقيقي) |
| [[-H]] | اتبع الـ link اللي انت كاتبه في الأمر بس، والـ links اللي جواه تفضل links ([[r3]] فولدر، و [[r4]] من غيرها link) |
| [[-f]] | force: لو الهدف مقفول للكتابة ([[444]])، امسحه واعمل جديد. من غيره [[Permission denied]] و exit 1 |

## الخلاصة

اقرا الأمر من الشمال: «انسخ ده، لده». وأي ملف مهم في الهدف، استخدم [[-i]].`,
          lines: [
            "copy: انسخ .env.example لملف جديد اسمه .env. أول اسم المصدر وتاني اسم الهدف.",
            "[[-r]] recursive: انسخ فولدر src بكل اللي جواه لفولدر جديد src_backup.",
            "[[-i]] interactive: اسألني قبل ما تكتب فوق ملف موجود. وانسخ كل ملفات .js لفولدر backup."
          ],
          sol: R`[[cp -r app app_copy]] مش هيطبع حاجة لو نجح. اتأكد بـ [[ls -R app_copy]]، أو بـ [[diff -r app app_copy]]: لو مطبعش حاجة يبقى الاتنين متطابقين.

أشهر غلطة إنك تنسى [[-r]]، فيطلعلك [[cp: -r not specified; omitting directory 'app']] (على الماك [[cp: app is a directory (not copied).]]) ومفيش حاجة اتنسخت. والغلطة التانية: لو [[app_copy]] كان موجود أصلًا، النسخة هتتحط جواه كـ [[app_copy/app]] بدل ما تبقى هي نفسها app_copy.`
        },
        {
          cmd: "mv",
          title: "انقل أو غيّر الاسم",
          desc: R`[[mv]] (من move) بيعمل حاجتين بنفس الشكل: لو الهدف فولدر موجود بينقل الملف جواه، ولو الهدف اسم جديد بيغيّر الاسم. [[mv old.js new.js]] تغيير اسم، و [[mv *.log logs/]] نقل كل ملفات .log لجوه فولدر logs.

وعلى عكس [[cp]]، مش محتاج [[-r]] مع الفولدرات، لأنه بيغيّر مكان الاسم بس ومش بينسخ البيانات، وعشان كده سريع جدًا حتى مع ملف ضخم.

خلي بالك من حاجتين: لو فيه ملف بنفس اسم الهدف بيكتب فوقه من غير ما يسأل ([[mv -i]] بيسألك). ولو كتبت اسم فولدر مش موجود كهدف، الملف اسمه هيتغير للاسم ده بدل ما يتنقل؛ حط [[/]] في آخر اسم الفولدر ([[logs/]]) عشان يطلع error لو مش موجود.`,
          example: R`mv old.js new.js
mv *.log logs/
mv app_copy app_v2`,
          try: "غيّر اسم [[app_copy]] لـ [[app_v2]]، وبعدين انقل أي ملف جواه لـ lab.",
          ref: [
            { t: R`mv(1)`, url: "https://man7.org/linux/man-pages/man1/mv.1.html" },
          ],
          pre: [
            { to: "bash/cp", why: R`mv زي cp بس بيشيل الأصل` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[touch old.js]] وبعدين غيّر اسمه بـ [[mv old.js new.js]].`, done: R`[[ls]] فيه [[new.js]] بس ومفيش [[old.js]].`, sol: R`~~~bash
touch old.js
mv old.js new.js
ls
~~~

~~~text الناتج
new.js
~~~

**ليه كده:** [[mv]] في نفس الفولدر = تغيير اسم: البيانات مبتتحركش، الاسم بس اللي بيتغيّر (عشان كده سريع حتى لو الملف جيجا).

**الغلطة الشائعة:** لو [[new.js]] كان موجود، [[mv]] هيكتب فوقه من غير ما يسأل. [[mv -i]] بيسأل.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** نضّف فولدر فيه لوجات: [[touch a.log b.log c.log]] و [[mkdir -p logs]] و [[mv *.log logs/]].`, done: R`[[ls *.log]] في الفولدر الأصلي بيقول [[No such file or directory]]، و [[ls logs]] فيه التلات لوجات.`, sol: R`~~~bash
touch a.log b.log c.log
mkdir -p logs
mv *.log logs/
ls *.log
ls logs
~~~

~~~text الناتج
ls: cannot access '*.log': No such file or directory
a.log
b.log
c.log
~~~

**ليه كده:** [[*.log]] اتفكت لتلات أسامي، و [[mv]] لما آخر argument فولدر بينقل كل اللي قبله جواه. وبعدها مفيش [[.log]] في المكان، فالنجمة فضلت زي ما هي و [[ls]] اشتكى.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[mv --help]] لاقي الفلاج اللي بيعمل نسخة احتياطي من الملف اللي هيتكتب فوقه. جرّب: [[echo A > a.txt; echo B > b.txt; mv -b a.txt b.txt; ls b.txt*]].`, done: R`[[-b]]. [[ls]] طبع [[b.txt]] و [[b.txt~]]: [[cat b.txt]] فيه [[A]] و [[cat 'b.txt~']] فيه [[B]] القديم. على أوبونتو وGit Bash نفس الناتج، وعلى الماك [[mv]] بتاع BSD مفيهوش [[-b]] (من [[man mv]] هناك)، فاستخدم [[-i]] أو [[-n]].`, sol: R`~~~bash
mv --help | grep -E '^  -b|backup\['
echo A > a.txt; echo B > b.txt; mv -b a.txt b.txt; ls b.txt*
cat b.txt; cat 'b.txt~'
~~~

~~~text الناتج
      --backup[=CONTROL]       make a backup of each existing destination file
  -b                           like --backup but does not accept an argument
b.txt
b.txt~
A
B
~~~

**الإجابة:** [[-b]]: قبل ما يكتب فوق [[b.txt]] بيغيّر اسمه لـ [[b.txt~]]. فـ [[b.txt]] الجديد فيه [[A]] والقديم محفوظ. ونفس الناتج في Git Bash (اتجرّب). وعلى الماك (من التوثيق) [[mv]] بتاع BSD مفيهوش [[-b]].

**الغلطة الشائعة:** تنسى إن [[~]] في آخر الاسم بيخلّي الشيل يفكه لو جه أول كلمة، فاكتبه بين تنصيص: [[cat 'b.txt~']].` },
            { lvl: 'تحدي', t: R`**اشرحها:** [[cp /etc/hostname a.txt]] و [[cp /etc/os-release b.txt]]، وبعدين [[mv a.txt b.txt]] و [[cat b.txt]]. وبعدين [[touch f1]] و [[mv f1 nofolder]] و [[nofolder]] مش موجود.`, done: R`[[cat b.txt]] بقى فيه سطر الـ hostname بس، ومحتوى [[os-release]] راح من غير ولا سؤال ([[mv -i]] كانت هتسألك). و [[ls -l nofolder]] بيوريك ملف عادي (أول حرف [[-]]): [[mv]] غيّر الاسم بدل ما ينقل لأن الفولدر مش موجود.`, sol: R`~~~bash
cp /etc/hostname a.txt
cp /etc/os-release b.txt
mv a.txt b.txt
cat b.txt
touch f1
mv f1 nofolder
ls -l nofolder
~~~

~~~text الناتج
lab
-rw-r--r-- 1 ali ali 0 Dec 23 09:48 nofolder
~~~

**الشرح:** [[mv a.txt b.txt]] كتب فوق [[b.txt]] من غير سؤال، فمحتوى [[os-release]] اتمسح ومفضلش غير سطر الـ hostname ([[lab]] في الـ container). وفي التاني [[nofolder]] مش موجود، فـ [[mv]] مقدرش يعرف إنك قصدك فولدر، فغيّر اسم [[f1]] لـ [[nofolder]]: [[ls -l]] أول حرف [[-]] يعني ملف.

**الدرس:** [[mv -i]] أو [[mv -n]] لما تخاف تكتب فوق حاجة، و [[/]] في آخر اسم الفولدر ([[mv f1 nofolder/]]) بتخلّي الغلطة تطلع رسالة بدل ما تحصل في صمت.` },
            { lvl: 'تحدي', t: R`**مسألة:** فولدر فيه [[a.jpeg]] و [[b.jpeg]] و [[my pic.jpeg]]. غيّر امتداد الكل لـ [[.jpg]] بلوب [[for]] و [[mv]]، والاسم اللي فيه مسافة لازم يعدّي.`, done: R`[[for f in *.jpeg; do mv -- "$f" "$__{f%.jpeg}.jpg"; done]]، وبعدها [[ls *.jpeg]] بيقول [[No such file or directory]] و [[ls *.jpg | wc -l]] بيطبع 3. ([[$__{f%.jpeg}]] بيشيل الامتداد من الآخر، وتفاصيله في درس [[$__{VAR%.*}]].)`, sol: R`~~~bash
touch a.jpeg b.jpeg "my pic.jpeg"
for f in *.jpeg; do mv -- "$f" "$__{f%.jpeg}.jpg"; done
ls *.jpeg
ls *.jpg | wc -l
ls
~~~

~~~text الناتج
ls: cannot access '*.jpeg': No such file or directory
3
a.jpg
b.jpg
my pic.jpg
~~~

**كل حتة:**
- [[for f in *.jpeg]]: النجمة بتدي كل اسم كامل حتى لو فيه مسافة.
- [["$f"]] بين تنصيص: [[my pic.jpeg]] يوصل كلمة واحدة.
- [[$__{f%.jpeg}]]: بيشيل [[.jpeg]] من آخر الاسم، وبنلزق [[.jpg]].
- [[--]]: نهاية الخيارات، فلو فيه ملف اسمه [[-x.jpeg]] ميتفهمش خيار.

**الغلطة الشائعة:** [[mv $f ...]] من غير تنصيص: [[my pic.jpeg]] بقت كلمتين و [[mv]] اشتكى.` },
          ],
          deep: {
            why: "بيعمل حاجتين بأمر واحد: ينقل ملف لمكان تاني، أو يغيّر اسمه. وده منطقي لو فكرت فيها: تغيير الاسم هو «نقل للمكان نفسه باسم جديد».",
            how: R`هنا فيه حاجة تشرح ليه [[mv]] سريع جدًا. لو بتنقل في نفس الديسك، [[mv]] مش بيحرّك البيانات خالص. هو بيشيل الاسم من لستة الفولدر القديم ويحطه في لستة الفولدر الجديد، والبيانات فاضلة في مكانها على الديسك. عشان كده نقل ملف ١٠ جيجا بياخد جزء من الثانية.

لكن لو بتنقل لديسك تاني (فلاشة مثلًا)، ساعتها لازم ينسخ البيانات فعلًا ويمسح الأصلي، وده بياخد وقت.

وعلى عكس [[cp]]، [[mv]] مش محتاج [[-r]] للفولدرات، لأنه بينقل الاسم بس. بس زي [[cp]] بالظبط، لو الهدف موجود بيكتب فوقه من غير ما يسأل، و [[-i]] بتحميك.`,
            when: "تغيير اسم ملف. ترتيب ملفات: [[mv *.log logs/]]. وعلى السيرفر لما ترفع نسخة جديدة من الموقع: تسمّي القديم [[app_old]] والجديد [[app]]، فلو حصلت مشكلة ترجّع بسرعة.",
            mistakes: "إنك تكتب اسم فولدر مش موجود كهدف، فبدل ما الملف يتنقل جواه، اسمه بيتغير للاسم ده. يعني [[mv file.txt backup]] لو backup مش موجود، الملف اسمه هيبقى backup. حط [[/]] في الآخر [[backup/]] عشان لو الفولدر مش موجود يطلع error بدل ما يغيّر الاسم."
          },
          teach: R`## [[mv]] بينقل أو بيغيّر الاسم، بنفس الشكل

[[mv]] = move. الشكل زي cp: المصدر الأول والهدف في الآخر. الفرق إن الأصل مش بيفضل. المثال ٣ سطور، اتشغّلوا على أوبونتو 24.04 جوه Docker كيوزر [[ali]].

---

## ١. [[mv old.js new.js]]: تغيير اسم

[[new.js]] مش موجود، فـ mv فهم إنه اسم جديد. [[ls *.js]] بعدها فيها [[new.js]] ومفيش [[old.js]].

## ٢. [[mv *.log logs/]]: نقل

الشيل بيفك [[*.log]] لـ [[a.log b.log]]، و [[logs/]] فولدر موجود، فالاتنين اتنقلوا جواه:

~~~text ls logs
a.log  b.log
~~~

## ٣. [[mv app_copy app_v2]]: تغيير اسم فولدر

نفس السطر الأول بس على فولدر، ومن غير [[-r]]: mv مش بينسخ البيانات، بيغيّر الاسم أو المكان بس.

---

## إزاي mv بيقرر: نقل ولا تغيير اسم؟

| الهدف | اللي بيحصل |
|---|---|
| فولدر موجود | الحاجة بتتنقل جواه بنفس اسمها |
| مش موجود | الحاجة اسمها بيتغيّر للاسم ده |
| ملف موجود | بيتكتب فوقه من غير سؤال |

والغلطة الخطيرة في الصف التاني: لو كنت فاكر إن [[nodir]] فولدر وهو مش موجود، [[mv f.txt nodir]] هيغيّر اسم الملف لـ [[nodir]]:

~~~text ls -l nodir
-rw-rw-r-- 1 ali ali 0 Oct  6 07:54 nodir
~~~

بقى ملف اسمه nodir. لكن لو كتبت [[/]] في الآخر:

~~~text mv f.txt nodir/
mv: cannot move 'f.txt' to 'nodir/': Not a directory
~~~

الـ [[/]] معناها «أنا قصدي فولدر»، فبيرفض بدل ما يغيّر الاسم.

> على الماك نفس السلوك، و [[-i]] (اسأل) و [[-n]] (متكتبش فوق موجود) شغالين (من الـ man page).

## flags تانية

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/g$ mkdir -p m && echo 1 > m/a.txt && echo 2 > m/b.txt && mkdir -p out
ali@lab:~/g$ mv -v m/a.txt out/
renamed 'm/a.txt' -> 'out/a.txt'
ali@lab:~/g$ echo old > out/b.txt; mv -n m/b.txt out/; cat out/b.txt; ls m
mv: not replacing 'out/b.txt'
old
b.txt
ali@lab:~/g$ touch -d "2020-01-01" m/b.txt; mv -u -v m/b.txt out/; ls m
b.txt
ali@lab:~/g$ echo yes > y.txt; echo y | mv -i y.txt out/b.txt; echo; cat out/b.txt
mv: overwrite 'out/b.txt'?
yes
ali@lab:~/g$ touch one two; mv -t out/ one two; ls out
a.txt
b.txt
one
two
ali@lab:~/g$ chmod 444 out/one; touch one; mv -f one out/one; echo "exit=$?"
exit=0
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[-v]] | يطبع [[renamed 'm/a.txt' -> 'out/a.txt']] |
| [[-n]] | no clobber: متكتبش فوق الموجود. قال [[not replacing]]، و [[m/b.txt]] فضل مكانه |
| [[-u]] | انقل بس لو المصدر أحدث. هنا المصدر من 2020 فمتنقلش وفضل في [[m]] |
| [[-i]] | interactive: يسأل [[overwrite?]] قبل ما يكتب فوق حاجة. ردّينا [[y]] فاتكتب ([[yes]]) |
| [[-t out/]] | الفولدر الهدف الأول، زي [[cp -t]] |
| [[-f]] | ميسألش حتى لو الهدف مقفول للكتابة: هنا [[out/one]] كان [[444]] واتبدل وخرج بـ 0 |

## الخلاصة

[[mv]] = cp ومسح الأصل، بس أسرع بكتير. حط [[/]] في آخر اسم الفولدر لما تنقل.`,
          lines: [
            "move: غيّر اسم old.js لـ new.js (النقل لنفس المكان باسم جديد = تغيير اسم).",
            "انقل كل ملفات .log لجوه فولدر logs.",
            "غيّر اسم فولدر app_copy لـ app_v2."
          ],
          sol: R`[[mv app_copy app_v2]] وبعدين [[mv app_v2/src/server.js .]] (النقطة يعني الفولدر اللي انت فيه). [[ls]] هيوريك [[app_v2]] و [[server.js]]، ومفيش [[app_copy]] خلاص، ومن غير [[-r]] لأن mv مش بينسخ، بيغيّر المكان أو الاسم بس.

خلي بالك: لو [[app_v2]] كان موجود قبل كده كفولدر، [[mv app_copy app_v2]] هيحط app_copy جواه بدل ما يغيّر اسمه. ولو فيه ملف بنفس اسم الهدف، mv هيكتب فوقه من غير ما يسأل؛ استخدم [[mv -i]] أو [[mv -n]] لو خايف.`
        },
        {
          cmd: "rm",
          title: "امسح",
          desc: R`[[rm]] (من remove) بيمسح ملفات وفولدرات. مفيش سلة محذوفات ولا تراجع: اللي اتمسح راح.

[[-i]] (interactive) بيسألك قبل كل ملف (y أيوه، n لأ). [[-r]] (recursive) لازم للفولدرات عشان يدخل جواها ويمسح كل حاجة. [[-f]] (force) من غير أسئلة ولا errors لو الملف مش موجود. و [[rm -rf]] مع بعض أقوى وأخطر أمر في المستوى ده؛ آمن على [[node_modules]] لأنك بترجّعه بـ [[npm install]].

قبل أي [[rm -rf]] اعمل [[ls]] بنفس المسار الأول تشوف هتمسح إيه، أو [[echo rm *.log]] يوريك الأسامي من غير ما يمسح. واقرا الأمر كويس قبل Enter: مسافة زيادة زي [[rm -rf / home/ali/old]] بتغيّر المعنى خالص.`,
          example: R`rm notes.txt
rm -i *.log
rm -r old_folder
rm -rf node_modules`,
          try: "امسح [[app_v2]] بـ [[rm -ri]] ورد بـ y على كل سؤال عشان تحس هو بيمسح إيه بالظبط.",
          ref: [
            { t: R`rm(1)`, url: "https://man7.org/linux/man-pages/man1/rm.1.html" },
            { t: R`shred(1)`, url: "https://man7.org/linux/man-pages/man1/shred.1.html" },
          ],
          pre: [
            { to: "bash/ls", why: R`بنتأكد بـ ls قبل ما نمسح` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**محاكاة:** [[touch a.log b.log]] وبعدين [[rm -i *.log]]، ورد بـ [[y]] على الأول و [[n]] على التاني.`, done: R`[[ls]] فيه [[b.log]] بس: اللي رديت عليه بـ [[n]] فضل.`, sol: R`~~~bash
touch a.log b.log
rm -i *.log
# رد y على الأول و n على التاني
ls
~~~

~~~text الناتج
rm: remove regular empty file 'a.log'? y
rm: remove regular empty file 'b.log'? n
b.log
~~~

**ليه كده:** [[-i]] بيسأل قبل كل ملف، و [[y]] بس معناها امسح؛ أي حاجة تانية (أو Enter) معناها سيبه. (الردود اتبعتت بـ [[printf 'y\nn\n' |]] في التجربة.)

**الغلطة الشائعة:** تعتمد على [[alias rm='rm -i']] على جهازك، وتروح سيرفر مفيهوش الـ alias فـ [[rm *]] يمسح من غير سؤال.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[mkdir old]] وبعدين [[rm old]]، وبعدين امسحه بالطريقة الصح.`, done: R`[[rm old]] قال [[cannot remove 'old': Is a directory]]، و [[rm -r old]] مسحه و [[ls]] مبقاش فيه [[old]].`, sol: R`~~~bash
mkdir old
rm old
rm -r old
ls
~~~

~~~text الناتج
rm: cannot remove 'old': Is a directory
~~~

**ليه كده:** [[rm]] من غير [[-r]] بيرفض الفولدرات عشان يحميك. [[-r]] بيمسح الفولدر بكل اللي جواه، و [[ls]] بعدها فاضي. ولفولدر فاضي بس فيه [[rmdir old]] أو [[rm -d old]] اللي بيرفضوا لو فيه حاجة.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[rm --help]] لاقي الفلاج اللي بيسأل مرة واحدة بس لو هتمسح أكتر من ٣ ملفات. جرّبه على [[touch f1 f2 f3 f4 f5]] ورد بـ [[n]].`, done: R`[[-I]] (i كابيتال). سأل سؤال واحد [[rm: remove 5 arguments?]] بدل خمس أسئلة، وبعد [[n]] [[ls | wc -l]] لسه 5. ده الوسط بين [[-i]] اللي بيزهّق و [[-f]] اللي مبيسألش خالص.`, sol: R`~~~bash
rm --help | grep -E '^  -I'
touch f1 f2 f3 f4 f5
rm -I f*
# رد n
ls | wc -l
~~~

~~~text الناتج
  -I                    prompt once before removing more than three files, or
rm: remove 5 arguments? n
5
~~~

**الإجابة:** [[-I]] (i كابيتال): سؤال واحد لو أكتر من ٣ ملفات أو لو فيه [[-r]]. أنسب من [[-i]] للمسح الكبير: بتاخد بالك من الرقم (٥ ولا ٥٠٠؟) من غير ما تجاوب ٥٠٠ مرة.` },
            { lvl: 'تحدي', t: R`**مسألة:** ملف اسمه بيبدأ بشرطة: [[touch ./-x.txt]]، وحاول تمسحه بـ [[rm -x.txt]]. وقبل ما تمسح حاجة بنجمة، شوفها الأول بـ [[echo rm *.log]].`, done: R`[[rm -x.txt]] قال [[invalid option -- 'x']] و [[$?]] بـ 1 (فاكره خيار)، و [[rm -- -x.txt]] أو [[rm ./-x.txt]] مسحه. و [[echo rm *.log]] طبع الأمر بالأسامي الحقيقية من غير ما يمسح ولا ملف.`, sol: R`~~~bash
touch ./-x.txt a.log b.log
rm -x.txt
echo $?
echo rm *.log
rm -- -x.txt
ls
~~~

~~~text الناتج
rm: invalid option -- 'x'
Try 'rm ./-x.txt' to remove the file '-x.txt'.
Try 'rm --help' for more information.
1
rm a.log b.log
a.log
b.log
~~~

**ليه كده:** أي argument بيبدأ بـ [[-]] الأمر بيفهمه خيارات، فـ [[-x.txt]] اتقرت [[-x]] و [[-.]]... [[rm]] نفسه بيقترح الحل: [[./-x.txt]] (مسار مبيبدأش بشرطة)، أو [[--]] (اللي بعدها أسامي مش خيارات). و [[echo rm *.log]] وراك الأمر بعد فك النجمة من غير ما ينفذ.

**الخطر الحقيقي:** ملف اسمه [[-rf]] في فولدر، و [[rm *]]: النجمة بتفكه أول واحد فيبقى [[rm -rf ...]]. عشان كده [[rm -- *]] أو [[rm ./*]] في السكربتات.` },
            { lvl: 'تحدي', t: R`**ابني:** اعمل «سلة مهملات» بدل المسح النهائي: [[del() { mkdir -p ~/.trash && mv -- "$@" ~/.trash/; }]]. امسح بيها ملف، وبعدين رجّعه.`, done: R`[[del a.txt]] والملف اختفى من مكانه، و [[ls ~/.trash]] فيه [[a.txt]]، و [[mv ~/.trash/a.txt .]] رجّعه. ولو مسحت ملفين بنفس الاسم التاني هيكتب فوق الأول، فزوّد [[--backup=numbered]] لـ [[mv]] لو عايز تحفظ الاتنين.`, sol: R`~~~bash
del() { mkdir -p ~/.trash && mv -- "$@" ~/.trash/; }
echo one > a.txt
del a.txt
ls
ls ~/.trash
mv ~/.trash/a.txt .
cat a.txt
echo two > a.txt; del a.txt
echo three > a.txt; mv --backup=numbered -- a.txt ~/.trash/
ls ~/.trash
~~~

~~~text الناتج
a.txt
one
a.txt
a.txt.~1~
~~~

**ليه كده:** [[del]] function بتعمل [[~/.trash]] لو مش موجود وتنقل له الملفات بدل ما تمسحها، و [["$@"]] = كل الأسامي اللي اديتها كل واحد لوحده. والرجوع [[mv]] عادي. و [[--backup=numbered]] لما الاسم اتكرر حفظ القديم باسم [[a.txt.~1~]] بدل ما يكتب فوقه.

**الغلطة الشائعة:** تحط [[del]] في سكربت وتشغّله بـ [[bash]] وتستغرب إنها مش موجودة في الترمنال: الـ functions مكانها [[~/.bashrc]]. وفاكر إن السلة بتتملي: فضّيها كل فترة بـ [[find ~/.trash -mtime +30 -delete]] (درس [[find]]).` },
          ],
          flag: "danger",
          deep: {
            why: "بيمسح ملفات وفولدرات. ولازم تفهمه كويس، لأنه أخطر أمر هتستخدمه في المستوى ده.",
            how: R`[[rm]] (من remove) بيشيل اسم الملف من لستة الفولدر، والمساحة اللي كان واخدها بتبقى متاحة لأي حاجة جديدة. مفيش سلة محذوفات، ومفيش «تراجع». الملف راح.

والفولدرات: [[rm]] العادي بيرفض يمسح فولدر. [[-r]] بيخليه يدخل جواه ويمسح كل حاجة. و [[-f]] (من force) بيخليه ميسألكش أبدًا وميطلعش error لو الملف مش موجود. [[rm -rf]] مع بعض قوية جدًا وخطيرة جدًا.

ولازم تفهم دي: لما تكتب [[rm *.log]]، مش rm اللي بيفهم النجمة. الشيل هو اللي بيفكها الأول لأسامي الملفات، وبعدين rm بيمسحهم. عشان كده فيه حيلة ممتازة: اكتب [[echo rm *.log]] الأول، الشيل هيطبع الأمر بالأسامي اللي هتتمسح فعلًا من غير ما يمسح حاجة. لو شكلها صح، شيل echo ونفّذ.`,
            when: "مسح ملفات مؤقتة أو لوجات قديمة. ومسح [[node_modules]] لما يتبوّظ، وده آمن لأنك بترجّعه بـ [[npm install]].",
            mistakes: "أشهر كارثة: مسافة غلط. [[rm -rf / home/ali/old]] (فيه مسافة بعد /) معناها «امسح / (السيستم كله)، وامسح home/ali/old». الأنظمة الحديثة بتمنع مسح / بالشكل ده، بس نفس الغلطة مع فولدر تاني ممكن تمسح حاجات مهمة. القاعدة: اقرا أمر [[rm -rf]] كويس قبل Enter، واعمل [[ls]] بنفس المسار الأول، ومتشغّلوش أبدًا على مسار جاي من متغير انت مش متأكد من قيمته."
          },
          teach: R`## [[rm]] بيمسح، ومفيش رجوع

[[rm]] = remove. المثال ٤ سطور، من الأهدى للأخطر. اتشغّلوا على أوبونتو 24.04 جوه Docker، على ملفات تجربة بس، كيوزر [[ali]].

---

## ١. [[rm notes.txt]]

ملف واحد. مش بيطبع حاجة. وبعدها:

~~~text ls notes.txt
ls: cannot access 'notes.txt': No such file or directory
~~~

## ٢. [[rm -i *.log]]

الشيل فك [[*.log]] لـ [[x.log y.log]]، و [[-i]] سأل على كل واحد. رديت [[y]] على الأول و [[n]] على التاني:

~~~text الناتج
rm: remove regular empty file 'x.log'? y
rm: remove regular empty file 'y.log'? n
~~~

[[regular empty file]] يعني «ملف عادي فاضي». وفي الآخر [[y.log]] لسه موجود.

## ٣. [[rm -r old_folder]]

من غير [[-r]]:

~~~text الناتج
rm: cannot remove 'old_folder': Is a directory
~~~

[[-r]] (recursive) بيدخل جوه الفولدر ويمسح اللي فيه الأول، وبعدين الفولدر نفسه.

## ٤. [[rm -rf node_modules]]

[[-f]] (force) بيعمل حاجتين: ميسألش أبدًا، ومش بيشتكي لو الحاجة مش موجودة. قارن:

~~~text rm doesnotexist ثم echo $?
rm: cannot remove 'doesnotexist': No such file or directory
1
~~~

~~~text rm -f doesnotexist ثم echo $?
0
~~~

[[$?]] بيطبع نتيجة آخر أمر (صفر يعني نجح)، وليه درس في [[&& و || و ;]]. فـ [[-f]] بيخلّي الأمر «ينجح» بصمت حتى لو مفيش حاجة اتمسحت.

---

## البروفة قبل المسح

حط [[echo]] قبل الأمر، فالشيل يفك النجمة ويطبع الأمر بدل ما ينفّذه:

~~~bash
echo rm *.log
~~~

~~~text الناتج
rm y.log
~~~

| الفلاج | من | بيعمل إيه |
|---|---|---|
| [[-i]] | interactive | يسأل على كل حاجة |
| [[-r]] | recursive | يمسح فولدر بكل اللي فيه |
| [[-f]] | force | من غير أسئلة ولا شكوى |

> على الماك نفس الـ flags ونفس الخطورة: [[rm]] مش بيودّي حاجة للـ Trash.

## flags تانية، و [[shred]]

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/g$ mkdir empty full && touch full/x
ali@lab:~/g$ rm -v out/one out/two
removed 'out/one'
removed 'out/two'
ali@lab:~/g$ rm empty; echo "exit=$?"
rm: cannot remove 'empty': Is a directory
exit=1
ali@lab:~/g$ rm -d -v empty
removed directory 'empty'
ali@lab:~/g$ rm -d full; echo "exit=$?"
rm: cannot remove 'full': Directory not empty
exit=1
ali@lab:~/g$ rm -rv full
removed 'full/x'
removed directory 'full'
ali@lab:~/g$ truncate -s 1M big.log; ls -l big.log | cut -d" " -f5; du -k big.log
1048576
0	big.log
ali@lab:~/g$ echo "line" >> big.log; truncate -s 0 big.log; ls -l big.log | cut -d" " -f5
0
ali@lab:~/g$ echo "password=abc123" > secret/key.txt; shred -v -n 1 -u secret/key.txt; ls secret
shred: secret/key.txt: pass 1/1 (random)...
shred: secret/key.txt: removing
shred: secret/key.txt: renamed to secret/0000000
shred: secret/0000000: renamed to secret/000000
shred: secret/000000: renamed to secret/00000
shred: secret/00000: renamed to secret/0000
shred: secret/0000: renamed to secret/000
shred: secret/000: renamed to secret/00
shred: secret/00: renamed to secret/0
shred: secret/key.txt: removed
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[-v]] | يطبع [[removed]] لكل ملف: مفيد في سكربت عشان اللوج يقول اتمسح إيه |
| [[-d]] | يمسح فولدر **فاضي** (زي [[rmdir]]). على [[full]] رفض بـ [[Directory not empty]]، وده أأمن من [[-r]] لما انت متوقع إنه فاضي |
| [[shred -v -n 1 -u]] | بيكتب بيانات عشوائية فوق محتوى الملف ([[-n 1]] مرة واحدة)، وبعدين يغيّر اسمه كذا مرة ويمسحه ([[-u]]). عشان محدش يرجّع الباسورد من الديسك |

([[truncate]] اللي في التشغيلة اتشرح في درس [[touch]].) و [[shred]] مش مضمون على SSD ولا على filesystem بيكتب نسخ (زي btrfs) ولا لو فيه باك أب: الكتابة ممكن تروح مكان تاني والقديم يفضل. الأضمن إن الحاجة السرية تبقى مشفّرة من الأول.

## الخلاصة

[[rm -rf]] مع [[node_modules]] آمن لأنك بترجّعه بـ [[npm install]]. أي حاجة تانية: [[ls]] أو [[echo]] بنفس المسار الأول، واقرا الأمر حرف حرف.`,
          lines: [
            "remove: امسح ملف واحد. مفيش سلة محذوفات.",
            "امسح كل ملفات .log، و [[-i]] يسألك على كل واحد (y يعني أيوه، n لأ).",
            "[[-r]] recursive: امسح فولدر بكل اللي فيه.",
            "[[-r]] + [[-f]] force (من غير أسئلة ولا اعتراض). خطير، فاتأكد من الاسم كويس. مسح node_modules آمن لأنك بترجّعه بـ npm install."
          ],
          sol: R`اشتغل جوه [[~/lab]] بس، واتأكد بـ [[pwd]] الأول. [[rm -ri app_v2]] هيسألك سؤال لكل حاجة بالترتيب: [[rm: descend into directory 'app_v2'?]]، وبعدين لكل فولدر وملف جواه ([[remove regular file 'app_v2/src/server.js'?]])، وفي الآخر [[rm: remove directory 'app_v2'?]]. بترد y و Enter كل مرة. ولو رديت n على ملف، الفولدر اللي فوقه مش هيتمسح لأنه مش فاضي.

بعد ما تخلص [[ls]] مش هيلاقي app_v2، ومفيش سلة مهملات ترجعه منها. وعشان تشوف اللي هيتمسح قبل ما تمسح أي حاجة: [[find app_v2]] الأول. والفكرة كلها إنك تحس إن [[-r]] بيدخل جوه كل حاجة، وده اللي [[-rf]] بيعمله بالظبط بس من غير ما يسأل.`
        },
        {
          cmd: "ln -s",
          title: "اعمل اختصار (symlink)",
          desc: R`[[ln -s]] بيعمل اختصار (symlink) بيشاور على ملف أو فولدر تاني، زي Shortcut في ويندوز: الملف واحد بس توصله من مكانين. [[-s]] من symbolic، ومن غيرها بيعمل نوع تاني اسمه hard link مش هتحتاجه دلوقتي.

الترتيب زي [[cp]]: الأول الحاجة الحقيقية، وبعدين اسم الاختصار. و [[ls -l]] بيوريك الاختصار بسهم [[->]] بيقولك بيشاور على إيه.

أشهر استخدام على السيرفر: تفعيل موقع في Nginx باختصار من [[sites-available]] لـ [[sites-enabled]]. ولو الأصل اتمسح أو اتنقل، الاختصار بيبقى «مكسور»، فالأسلم تكتب مسار كامل للأصل.`,
          example: R`ln -s ~/lab/app current
ls -l current
sudo ln -s /etc/nginx/sites-available/myapp /etc/nginx/sites-enabled/`,
          try: "اعمل لينك اسمه current بيشاور على app، وادخله بـ [[cd current]] ولاحظ [[ls -l]] بيوريك السهم.",
          ref: [
            { t: R`ln(1)`, url: "https://man7.org/linux/man-pages/man1/ln.1.html" },
            { t: R`readlink(1)`, url: "https://man7.org/linux/man-pages/man1/readlink.1.html" },
            { t: R`realpath(1)`, url: "https://man7.org/linux/man-pages/man1/realpath.1.html" },
          ],
          pre: [
            { to: "bash/cp", why: R`الفرق بين نسخة و link` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[ln -s app current]] و [[ls -l current]]، وبعدين [[cd current]] و [[pwd]] و [[pwd -P]].`, done: R`سطر [[ls -l]] بيبدأ بـ [[l]] وآخره [[current -> app]]، و [[pwd]] بيطبع مسار فيه [[current]] و [[pwd -P]] بيطبع المسار الحقيقي اللي فيه [[app]].`, sol: R`~~~bash
mkdir -p app
ln -s app current
ls -l current
cd current
pwd
pwd -P
~~~

~~~text الناتج
lrwxrwxrwx 1 ali ali 3 Dec 23 09:48 current -> app
/home/ali/lab/ln0/current
/home/ali/lab/ln0/app
~~~

**ليه كده:** الـ symlink ملف صغير فيه مسار بس (الحجم 3 = طول كلمة [[app]])، وأول حرف [[l]]. [[cd current]] بيدخلك [[app]] فعليًا، بس [[pwd]] بيفتكر الطريق اللي جيت منه و [[pwd -P]] بيطبع الحقيقي.

**الغلطة الشائعة:** ترتيب الـ arguments: الهدف الأول وبعدين اسم اللينك، زي [[cp]] (من فين ← لفين). [[ln -s current app]] بيعمل حاجة تانية خالص.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** زي السيرفرات: [[mkdir -p releases/v1 releases/v2]] و [[ln -s releases/v1 current]]، وحوّل للإصدار الجديد بـ [[ln -sfn releases/v2 current]].`, done: R`[[readlink current]] بيطبع [[releases/v2]]، والتحويل حصل بأمر واحد من غير ما تمسح اللينك الأول.`, sol: R`~~~bash
mkdir -p releases/v1 releases/v2
ln -s releases/v1 current
ln -sfn releases/v2 current
readlink current
~~~

~~~text الناتج
releases/v2
~~~

**ليه كده:** [[-f]] امسح اللينك القديم لو موجود، و [[-n]] اعتبر [[current]] اسم اللينك نفسه حتى لو بيشاور على فولدر (من غيرها هتقع في فخ #3). التحويل أمر واحد، والرجوع لـ v1 نفس الأمر برقم تاني.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** قبل ما تشغّل، توقّع كل [[cat]] هيطبع إيه: [[echo v1 > a; ln a hard; ln -s a soft; rm a; cat hard; cat soft]].`, done: R`[[cat hard]] طبع [[v1]] و [[cat soft]] طبع [[cat: soft: No such file or directory]]: الـ hard link اسم تاني لنفس البيانات فعاش، والـ symlink بيشاور على اسم اتمسح. وقبل [[rm]] [[stat -c %h a]] كان بيطبع 2 (اسمين لنفس الملف). وفي Git Bash [[cat soft]] طبع [[v1]] لأن [[ln -s]] هناك بيعمل نسخة إلا لو فعّلت symlinks في ويندوز.`, sol: R`~~~bash
echo v1 > a; ln a hard; ln -s a soft
stat -c '%h %n' a
rm a
cat hard
cat soft
~~~

~~~text الناتج
2 a
v1
cat: soft: No such file or directory
~~~

**ليه كده:** [[ln]] من غير [[-s]] بيعمل اسم تاني لنفس البيانات على الديسك ([[%h]] = عدد الأسامي = 2). [[rm a]] بيشيل اسم واحد، والبيانات فضلت لأن [[hard]] لسه بيشاور عليها. أما [[soft]] فبيشاور على الاسم [[a]] اللي مبقاش موجود، فبقى لينك بايظ.

**Git Bash (اتجرّب):** [[cat soft]] طبع [[v1]] لأن [[ln -s]] هناك عمل نسخة عادية (إلا لو فعّلت symlinks في ويندوز بـ [[MSYS=winsymlinks:nativestrict]] و Developer Mode).` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** فخّين: (١) [[mkdir sub]] و [[ln -s app sub/link]] و [[ls sub/link/]]. (٢) [[ln -s releases/v1 cur2]] وبعدين [[ln -sf releases/v2 cur2]] من غير [[-n]].`, done: R`(١) [[ls -l sub/link]] بيقول [[sub/link -> app]] بس [[ls sub/link/]] بيقول [[No such file or directory]]: المسار النسبي بيتحسب من مكان اللينك ([[sub/app]])، والحل [[ln -s ../app sub/link]]. (٢) [[readlink cur2]] لسه [[releases/v1]]، و [[ls releases/v1]] فيه لينك جديد اسمه [[v2]]: من غير [[-n]] الأمر دخل جوه الفولدر اللي اللينك بيشاور عليه.`, sol: R`~~~bash
mkdir -p app sub && touch app/main.js
ln -s app sub/link
ls -l sub/link
ls sub/link/
rm sub/link; ln -s ../app sub/link; ls sub/link/
mkdir -p releases/v1 releases/v2
ln -s releases/v1 cur2
ln -sf releases/v2 cur2
readlink cur2
ls -l releases/v1
~~~

~~~text الناتج
lrwxrwxrwx 1 ali ali 3 Dec 23 09:48 sub/link -> app
ls: cannot access 'sub/link/': No such file or directory
main.js
releases/v1
total 0
lrwxrwxrwx 1 ali ali 11 Dec 23 09:48 v2 -> releases/v2
~~~

**الفخ (١):** المسار جوه اللينك بيتحسب من مكان اللينك نفسه مش من المكان اللي انت فيه، فـ [[sub/link -> app]] معناها [[sub/app]] اللي مش موجود. [[../app]] صح. (أو مسار كامل: [[ln -s "$PWD/app" sub/link]].)

**الفخ (٢):** [[cur2]] بيشاور على فولدر، فـ [[ln -sf ... cur2]] من غير [[-n]] دخل جواه وعمل لينك اسمه [[v2]] جوه [[releases/v1]] (وبمسار بايظ كمان)، و [[cur2]] نفسه متغيّرش. [[-n]] بيمنع الدخول ده.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** عندك فولدر فيه لينكات كتير وبعضها بايظ. لاقي من [[man find]] الشرط اللي بيطلّع اللينكات اللي بتشاور على حاجة مش موجودة، وجرّبه على [[soft]] بتاع التمرين اللي فات.`, done: R`[[find . -xtype l]] طبع [[./soft]] بس. ([[-type l]] كان هيطلّع كل اللينكات حتى السليمة.) وبعدها تقدر تمسحهم بـ [[find . -xtype l -delete]].`, sol: R`~~~bash
echo v1 > a; ln -s a soft; rm a
echo x > b; ln -s b ok
find . -xtype l
find . -type l
~~~

~~~text الناتج
./soft
./soft
./ok
~~~

**الإجابة:** [[-xtype l]]: [[find]] بيبص على الهدف، ولو الهدف نفسه لسه «لينك» (يعني مش لاقي حاجة وراه) يبقى اللينك بايظ. [[-type l]] بيطلّع كل اللينكات السليمة والبايظة. والمسح: [[find . -xtype l -delete]] (جرّبها من غير [[-delete]] الأول).` },
          ],
          mac: ["both", "المثال بتاع Nginx للسيرفر بس، لكن الأمر نفسه زي ما هو."],
          deep: {
            why: "بيعمل «اختصار» لملف أو فولدر، زي Shortcut على الديسكتوب في ويندوز. الملف واحد، بس تقدر توصله من مكانين.",
            how: R`الـ symlink ([[-s]] من symbolic) ملف صغير جدًا، كل اللي جواه مسار ملف تاني. أي برنامج يفتحه، النظام بيحوّله للملف الأصلي لوحده. عشان كده [[ls -l]] بيوريه بسهم [[->]] بيقولك بيشاور على إيه.

الترتيب زي [[cp]]: الأول الحاجة الحقيقية، وبعدين اسم الاختصار.

ولو الملف الأصلي اتمسح أو اتنقل، الاختصار بيبقى «مكسور» وبيشاور على حاجة مش موجودة، وهتلاقيه غالبًا بلون أحمر في [[ls]].`,
            when: "أشهر استخدام على السيرفر: Nginx بيحط إعدادات المواقع كلها في [[sites-available]]، والمواقع اللي شغالة فعلًا اختصارات ليها في [[sites-enabled]]. عشان توقف موقع تمسح الاختصار بس، والإعدادات فاضلة. وكمان لما تعمل نسخ من مشروعك: [[current]] بيشاور على آخر نسخة، ولو حصلت مشكلة تغيّر الاختصار يشاور على اللي قبلها.",
            mistakes: "عكس الترتيب (الاختصار الأول وبعدين الأصل). والمسار النسبي: لو كتبت مسار نسبي، بيتحسب من مكان الاختصار مش من مكانك انت. عشان كده الأسلم تكتب مسار كامل."
          },
          teach: R`## [[ln -s]] بيعمل اسم تاني بيشاور على حاجة موجودة

[[ln]] = link، و [[-s]] = symbolic. الترتيب زي [[cp]]: الأصل الأول، واسم الاختصار في الآخر. اتشغّل على أوبونتو 24.04 جوه Docker كيوزر [[ali]].

---

## ١. [[ln -s ~/lab/app current]]

الأصل [[~/lab/app]] (والشيل بيحوّل [[~]] لـ [[/home/ali]])، والاختصار اسمه [[current]] في المكان اللي انت فيه. مش بيطبع حاجة.

## ٢. [[ls -l current]]

~~~text الناتج
lrwxrwxrwx 1 ali ali 17 Oct  6 07:54 current -> /home/ali/lab/app
~~~

| الحتة | معناها |
|---|---|
| [[l]] أول حرف | ده link |
| [[rwxrwxrwx]] | صلاحيات الاختصار دايمًا كده ومش بتفرق، المهم صلاحيات الأصل |
| [[17]] | حجم الاختصار: عدد حروف المسار [[/home/ali/lab/app]] بالظبط |
| [[current -> /home/ali/lab/app]] | الاسم، والسهم بيقولك بيشاور على إيه |

### ندخله

~~~bash
cd current
pwd
pwd -P
~~~

~~~text الناتج
/home/ali/lab/current
/home/ali/lab/app
~~~

[[pwd]] بيقول الطريق اللي دخلت منه، و [[pwd -P]] (Physical) المكان الحقيقي.

## ٣. [[sudo ln -s /etc/nginx/sites-available/myapp /etc/nginx/sites-enabled/]]

نفس الفكرة على سيرفر فيه Nginx: الأصل ملف الإعدادات، والهدف فولدر موجود، فالاختصار بيتعمل جواه بنفس الاسم [[myapp]]. و [[sudo]] لأن [[/etc]] ملك root. السطر ده محتاج Nginx متسطب فاتكتب من الـ docs بتاعة Nginx على أوبونتو، مش متجرب هنا.

---

## المسار النسبي

جرّبنا الغلطة المشهورة: [[ln -s app other/current]]:

~~~text ls -l other/current
lrwxrwxrwx 1 ali ali 3 Oct  6 07:54 other/current -> app
~~~

~~~text cd other/current
cd: other/current: No such file or directory
~~~

الاختصار شايل الكلمة [[app]] بس، وبيدوّر عليها جنبه هو في [[other]]، وهناك مفيش app. عشان كده المسار الكامل أسلم.

> على الماك [[ln -s]] بنفس الشكل والترتيب (من الـ man page).

## flags تانية، و [[readlink]] و [[realpath]]

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/g$ mkdir -p proj/conf proj/bin && echo port=80 > proj/conf/app.conf
ali@lab:~/g$ ln -s -v ../conf/app.conf proj/bin/app.conf
'proj/bin/app.conf' -> '../conf/app.conf'
ali@lab:~/g$ ln -s -r -v proj/conf/app.conf proj/bin/app2.conf; ls -l proj/bin | awk "NR>1 {print \$9, \$10, \$11}"
'proj/bin/app2.conf' -> '../conf/app.conf'
app.conf -> ../conf/app.conf
app2.conf -> ../conf/app.conf
ali@lab:~/g$ mkdir links; ln -s -v -t links/ ~/g/proj/conf/app.conf ~/g/old.txt; ls links
'links/app.conf' -> '/home/ali/g/proj/conf/app.conf'
'links/old.txt' -> '/home/ali/g/old.txt'
app.conf
old.txt
ali@lab:~/g$ readlink proj/bin/app2.conf; readlink -f proj/bin/app2.conf; realpath proj/bin/app2.conf
../conf/app.conf
/home/ali/g/proj/conf/app.conf
/home/ali/g/proj/conf/app.conf
ali@lab:~/g$ realpath --relative-to=proj/bin proj/conf/app.conf
../conf/app.conf
ali@lab:~/g$ mkdir v1 v2; ln -s v1 current; ln -sf v2 current; readlink current; ls v1
v1
v2
ali@lab:~/g$ rm v1/v2; ln -sfn v2 current; readlink current
v2
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[-v]] | يطبع الـ link اللي اتعمل والمكان اللي بيشاور عليه |
| [[-r]] | relative: انت تكتب المسارين من مكانك، و ln يحسب المسار النسبي الصح ([[../conf/app.conf]]). من غيره لازم تحسبه انت من مكان الـ link |
| [[-t links/]] | الفولدر الهدف الأول وبعده كذا ملف، و link لكل واحد |
| [[-n]] | مع [[-f]]: لو الاسم link لفولدر، بدّل الـ link نفسه. من غيره [[ln -sf v2 current]] **دخل جوه** [[v1]] وعمل [[v1/v2]]، و [[current]] فضل على [[v1]] |
| [[readlink]] | يطبع اللي مكتوب جوه الـ link زي ما هو ([[../conf/app.conf]]) |
| [[readlink -f]] | يمشي ورا كل الـ links ويطبع المسار الكامل النهائي |
| [[realpath]] | نفس [[readlink -f]] بالظبط هنا، وكمان [[--relative-to=DIR]] يطبع المسار نسبةً لفولدر تاني |

[[ln -sfn]] هو اللي بيتستخدم في النشر: [[current]] بيشاور على نسخة، وتبدّله لنسخة جديدة في خطوة واحدة.

## الخلاصة

[[ln -s الأصل الاختصار]]. السهم في [[ls -l]] بيقولك بيشاور على إيه، ولو الأصل اتمسح الاختصار بيبقى مكسور.`,
          lines: [
            "link: اعمل اختصار اسمه current بيشاور على ~/lab/app. [[-s]] soft (اختصار عادي).",
            "اعرض الاختصار بالتفاصيل، هتلاقي سهم [[->]] بيقولك بيشاور على إيه.",
            "على السيرفر: فعّل موقع في Nginx بعمل اختصار من sites-available لـ sites-enabled."
          ],
          sol: R`[[ls -l current]] هيطبع سطر بيبدأ بـ [[l]] وفي آخره سهم: [[current -> /home/ali/lab/app]]. بعد [[cd current]] هتلاقي [[pwd]] بيقول [[/home/ali/lab/current]]، و [[pwd -P]] بيقول [[/home/ali/lab/app]]، لأن اللينك مجرد عنوان بيشاور على المكان الحقيقي.

لو عملته بمسار نسبي زي [[ln -s app current]] هيشتغل طالما اللينك والفولدر جنب بعض. الغلطة المشهورة [[ln -s app ~/other/current]]: اللينك بيدوّر على [[app]] جنبه هو في [[~/other]] فيبقى مكسور، و [[ls -l]] يعرضه عادي بس [[cd]] يقولك No such file or directory. عشان كده المثال بيستخدم مسار كامل.`
        },
        {
          cmd: "* و ? و [ ]",
          title: "الـ wildcards: اختار ملفات بنمط",
          desc: "[[*]] أي عدد حروف (حتى صفر)، [[?]] حرف واحد بالظبط، و [[ [0-9] ]] حرف واحد من اللي جوه الأقواس. الشيل هو اللي بيفكها لأسامي ملفات قبل ما الأمر يشتغل، فحط [[echo]] قبل الأمر تشوف هتتفك لإيه. وبين علامات تنصيص بتفضل نجمة عادية.",
          example: R`ls *.js
ls report-?.pdf
ls img[0-9].png
echo rm *.log
ls "*.js"`,
          try: R`في lab اعمل [[touch a1.log a2.log b10.log]]، وجرّب [[ls a?.log]] و [[ls *.log]] و [[ls "*.log"]] ولاحظ الفرق.`,
          ref: [
            { t: R`Bash manual: Filename Expansion`, url: "https://www.gnu.org/software/bash/manual/bash.html#Filename-Expansion" },
            { t: R`glob(7)`, url: "https://man7.org/linux/man-pages/man7/glob.7.html" },
          ],
          pre: [
            { to: "bash/ls", why: R`بنجرب الـ patterns على ls` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[touch a1.log a2.log b10.log]]، وبعدين [[ls a?.log]] و [[ls ?10.log]].`, done: R`الأول طلّع [[a1.log a2.log]] بس، والتاني طلّع [[b10.log]] بس: [[?]] حرف واحد بالظبط.`, sol: R`~~~bash
touch a1.log a2.log b10.log
ls a?.log
ls ?10.log
~~~

~~~text الناتج
a1.log
a2.log
b10.log
~~~

**ليه كده:** [[?]] حرف واحد بالظبط: [[a?.log]] يطابق [[a1.log]] و [[a2.log]] (حرف واحد بعد [[a]])، و [[?10.log]] حرف واحد قبل [[10]] فـ [[b10.log]] بس.` },
            { lvl: 'تطبيق', t: R`**مسألة:** [[touch img1.png img2.png img10.png]] وطلّع الصور اللي رقمها رقم واحد بس: [[ls img[0-9].png]].`, done: R`طلّع [[img1.png img2.png]] من غير [[img10.png]]، لأن الأقواس المربعة بتطابق حرف واحد من اللي جواها.`, sol: R`~~~bash
touch img1.png img2.png img10.png
ls img[0-9].png
~~~

~~~text الناتج
img1.png
img2.png
~~~

**ليه كده:** [[[0-9]]] حرف واحد من 0 لـ 9، و [[img10.png]] فيه حرفين بين [[img]] و [[.png]] فمطابقش. لو عايز الكل: [[img*.png]]، أو رقمين بالظبط: [[img[0-9][0-9].png]].` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[man bash]] (دوّر بـ [[/Pattern Matching]]) لاقي إزاي تقول «أي حرف ما عدا الأرقام» جوه الأقواس، وإزاي تخلّي [[**]] تنزل في كل الفولدرات. جرّب على [[img1.png imgA.png img22.png]] وفولدر [[s/t/x.js]].`, done: R`[[ls img[!0-9]*]] طبع [[imgA.png]] بس ([[[^0-9]]] نفس الحكاية في bash). و [[shopt -s globstar; echo **/*.js]] طبع [[s/t/x.js]] وأي [[.js]] في الفولدر الحالي، ومن غير [[globstar]] نفس الأمر طبع [[**/*.js]] زي ما هي لأن مفيش تطابق.`, sol: R`~~~bash
touch img1.png imgA.png img22.png
mkdir -p s/t && touch s/t/x.js top.js
ls img[!0-9]*
ls img[^0-9]*
echo **/*.js
shopt -s globstar; echo **/*.js
~~~

~~~text الناتج
imgA.png
imgA.png
**/*.js
s/t/x.js top.js
~~~

**الإجابة (من Pattern Matching في man bash):** [[!]] أو [[^]] أول حرف جوه الأقواس = «أي حرف ما عدا اللي جوه»، فـ [[img[!0-9]*]] طابق [[imgA.png]] بس. و [[**]] مع [[shopt -s globstar]] بتطابق أي عدد من الفولدرات (حتى صفر، عشان كده [[top.js]] ظهر). من غير [[globstar]] [[**]] زي [[*]] فبقت [[*/*.js]] ومطابقتش حاجة فطبعت نفسها.

**الغلطة الشائعة:** [[!]] في الترمنال التفاعلي ممكن يتفك كـ history ([[!0]]) لو مش جوه أقواس مربعة. جوه [[[!...]]] آمن.` },
            { lvl: 'تحدي', t: R`**اشرحها:** في فولدر فاضي اكتب [[ls *.log]] و [[echo $?]]، وبعدين [[echo *.log]]، وبعدين [[rm *.log]]. وفكّر: ليه كل واحد قال اللي قاله؟`, done: R`[[ls]] قال [[cannot access '*.log': No such file or directory]] و [[$?]] بـ 2، و [[echo]] طبع [[*.log]] زي ما هي، و [[rm]] اشتكى إنه مش لاقي ملف اسمه [[*.log]]: لما مفيش تطابق، bash بيبعت النجمة نفسها للأمر كاسم ملف.`, sol: R`~~~bash
# في فولدر فاضي
ls *.log
echo $?
echo *.log
rm *.log
echo $?
~~~

~~~text الناتج
ls: cannot access '*.log': No such file or directory
2
*.log
rm: cannot remove '*.log': No such file or directory
1
~~~

**الشرح:** النجمة مفيش ملف يطابقها، فـ bash (افتراضيًا) بيبعتها زي ما هي كاسم ملف حرفي. [[ls]] دوّر على ملف اسمه [[*.log]] ومالقاش (كود 2 = مشكلة خطيرة عند [[ls]])، و [[echo]] طبعها زي ما استلمها، و [[rm]] برضه دوّر على اسم حرفي.

**الخطر:** في سكربت [[for f in *.log]] على فولدر فاضي هيلف مرة بـ [[f='*.log']]. الحل [[shopt -s nullglob]] (درس [[shopt -s nullglob]]).` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** [[mv *.txt backup]] و [[backup]] مش موجود. جرّبه مرة وفي الفولدر ملفين [[.txt]]، ومرة وفيه ملف واحد بس. وبعدين اكتبه بشكل مبيغلطش.`, done: R`مع ملفين: [[mv: target 'backup': No such file or directory]] والكود 1 (في Git Bash: [[target 'backup' is not a directory]]). ومع ملف واحد: مفيش أي رسالة و [[ls -l backup]] بيبدأ بـ [[-]]: الملف اتغيّر اسمه لـ [[backup]]! الصح [[mkdir -p backup && mv *.txt backup/]]، والـ [[/]] في الآخر لوحدها بتخلي الغلطة تطلع [[Not a directory]] بدل ما تغيّر الاسم في صمت.`, sol: R`~~~bash
touch a.txt b.txt
mv *.txt backup; echo $?
~~~

~~~text الناتج (ملفين)
mv: target 'backup': No such file or directory
1
~~~

~~~bash
touch only.txt
mv *.txt backup; echo $?
ls -l backup
~~~

~~~text الناتج (ملف واحد)
0
-rw-r--r-- 1 ali ali 0 Dec 23 09:48 backup
~~~

~~~bash
mkdir -p backup && mv *.txt backup/ && ls backup
~~~

~~~text الناتج
only.txt
~~~

**ليه كده:** مع ملفين [[mv]] استلم ٣ أسامي، فلازم الأخير يبقى فولدر وهو مش موجود فرفض. مع ملف واحد استلم اسمين بس، فده «تغيير اسم» عادي: [[only.txt]] بقى ملف اسمه [[backup]] من غير ولا كلمة وبكود 0. ونفس الأمر بيتصرف مختلف حسب عدد الملفات اللي النجمة لقتها!

**الحماية:** [[mkdir -p]] قبلها، و [[backup/]] بالـ [[/]] في الآخر: اتجرّبت لوحدها ومن غير الفولدر طلّعت [[mv: cannot move 'only.txt' to 'backup/': Not a directory]] بدل التغيير الصامت. و Git Bash (اتجرّب) بيقول للحالة الأولى [[mv: target 'backup' is not a directory]].` },
          ],
          deep: {
            why: "عايز تشتغل على مجموعة ملفات مرة واحدة من غير ما تكتب أساميهم: كل ملفات js، أو كل اللوجات.",
            how: R`الشيل بيقرا الأمر قبل ما ينفّذه، ولو لقى [[*]] أو [[?]] أو أقواس مربعة بيدوّر في الفولدر على الأسامي اللي بتطابق ويحطها مكانها. يعني [[rm *.log]] بتوصل لـ rm كده: [[rm a.log b.log]]. عشان كده rm نفسه عمره ما شاف النجمة.

والنجمة مش بتطابق الملفات المخفية اللي بتبدأ بنقطة، ولو مفيش ولا ملف مطابق bash بيسيب النمط زي ما هو كنص.`,
            when: "مسح أو نقل أو نسخ مجموعة ملفات بنفس الامتداد أو نفس بداية الاسم.",
            mistakes: "[[rm * .log]] بمسافة غلط = امسح كل حاجة وبعدين ملف اسمه .log. اعمل [[echo]] الأول دايمًا. وإنك تفتكر [[*]] بتجيب الملفات المخفية."
          },
          teach: R`## الشيل بيحوّل النمط لأسامي ملفات قبل ما الأمر يشتغل

الرموز دي اسمها **wildcards** أو **glob**. الأمر نفسه ([[ls]] أو [[rm]]) عمره ما بيشوفها: الشيل بيدوّر في الفولدر، ويحط مكانها الأسامي اللي بتطابق. جربناهم على أوبونتو 24.04 جوه Docker، في فولدر فيه:

~~~text الملفات
a.js  a.log  b.js  b.log  img1.png  img10.png  img2.png
report-1.pdf  report-10.pdf  report-2.pdf  .hidden.js
~~~

---

## ١. [[ls *.js]]: النجمة

[[*]] = أي عدد حروف، حتى صفر.

~~~text الناتج
a.js  b.js
~~~

[[.hidden.js]] مش ظاهر رغم إنه بينتهي بـ .js: النجمة مش بتطابق الملفات اللي بتبدأ بنقطة.

## ٢. [[ls report-?.pdf]]: علامة الاستفهام

[[?]] = حرف واحد بالظبط.

~~~text الناتج
report-1.pdf  report-2.pdf
~~~

[[report-10.pdf]] لأ، لأن [[10]] حرفين.

## ٣. [[ls img[0-9].png]]: الأقواس المربعة

[[ [0-9] ]] = حرف واحد من الرينج ده. وممكن تكتب حروف معينة زي [[ [abc] ]].

~~~text الناتج
img1.png  img2.png
~~~

[[img10.png]] لأ، لنفس سبب علامة الاستفهام.

## ٤. [[echo rm *.log]]: البروفة

~~~text الناتج
rm a.log b.log
~~~

ده الأمر اللي rm كان هيستلمه بالظبط. مفيش حاجة اتمسحت.

## ٥. [[ls "*.js"]]: بين علامات تنصيص

~~~text الناتج
ls: cannot access '*.js': No such file or directory
~~~

علامات التنصيص منعت الشيل يفك النجمة، فـ ls دوّر على ملف اسمه حرفيًا [[*.js]].

### ولو مفيش حاجة بتطابق؟

~~~bash
echo *.txt
~~~

~~~text الناتج
*.txt
~~~

bash بيسيب النمط زي ما هو.

---

## ملخص

| الرمز | بيطابق | مثال بيطابق | مثال مش بيطابق |
|---|---|---|---|
| [[*]] | أي عدد حروف | [[a.js]] | [[.hidden.js]] |
| [[?]] | حرف واحد | [[report-1.pdf]] | [[report-10.pdf]] |
| [[ [0-9] ]] | حرف واحد من الرينج | [[img2.png]] | [[img10.png]] |

> على الماك zsh بيتصرّف بشكل مختلف في حالة واحدة (من الـ docs بتاعة zsh): لو النمط مطابقش حاجة، بيطلّع [[zsh: no matches found: *.txt]] وموقف الأمر كله بدل ما يسيبه نص.

## الخلاصة

الفرد بيحصل في الشيل. عشان كده [[echo]] قبل أي أمر فيه نجمة بيوريك الحقيقة، وعلامات التنصيص بتلغي الفرد.`,
          lines: [
            "كل الملفات اللي بتنتهي بـ .js.",
            "[[?]] حرف واحد بالظبط: report-1.pdf آه، report-10.pdf لأ.",
            "حرف واحد رقم من 0 لـ 9 مكان الأقواس.",
            "بيطبع الأمر بالأسامي اللي النجمة اتفكت لها، من غير ما يمسح حاجة.",
            "بين علامات تنصيص: بيدوّر على ملف اسمه حرفيًا *.js."
          ],
          sol: R`[[ls a?.log]] بيطبع [[a1.log  a2.log]] بس، لأن [[?]] حرف واحد بالظبط و [[b10.log]] فيه رقمين. [[ls *.log]] بيطبع التلاتة. أما [[ls "*.log"]] بيقولك [[ls: cannot access '*.log': No such file or directory]]، لأن علامات التنصيص منعت الشيل يفرد النجمة، فـ ls دوّر على ملف اسمه حرفيًا [[*.log]].

ده بيوريك إن الفرد بيحصل في الشيل قبل ما الأمر يشتغل: جرّب [[echo *.log]] هتشوف الأسامي نفسها اللي ls استلمها. ولو مفيش ولا ملف ماشي مع النمط، bash بيسيب النمط زي ما هو، وعشان كده الأمر بيشتكي من [[*.log]] نفسها.`
        }
      ]
    }
]);
