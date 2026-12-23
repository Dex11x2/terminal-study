// كل درس هنا في مكان واحد:
//   cmd      اسم الأمر (ولازم يبقى فريد جوه التاب، لأن التقدم محفوظ بيه)
//   title    العنوان القصير، ودا اللي بيظهر كسؤال في «اختبرني»
//   desc     الشرح. الفقرات مفصولة بسطر فاضي، و [[كلام]] بيتعرض كـ code
//   example  المثال. كل سطر أمر، والسطور اللي بتبدأ بـ # تعليق
//   try      التجربة اللي تعملها بإيدك
//   flag     اختياري: "danger" أو "script" (من غير prompt) أو "keys" أو "term" أو "console"
//   mac      اختياري (bash بس): ["both"|"diff"|"linux", ملاحظة الماك]
//   deep     اختياري: why / how / when / mistakes
//   teach    اختياري: «الشرح خطوة بخطوة»: markdown صغير (## و ### و ~~~lang عنوان ... ~~~ و جداول | و - و 1. و > و ---). القواعد في README
//   lines    اختياري: شرح لكل سطر في المثال بالترتيب، من غير السطور الفاضية والتعليقات
//   sol      اختياري: حل التجربة والناتج المتوقع (بيظهر مقفول تحت «جرّب»)
//   solCode  اختياري: كود الحل، بيتعرض كـ مثال تحت الـ sol
//   check    اختياري: تمرين بيتصحح لوحده في الصفحة
//            JS:  { lang: "js", starter, tests: R`test("..", () => expect(x).toBe(y))`, solution }
//            SQL: { lang: "sql", setup: R`CREATE TABLE ...; INSERT ...`, starter, expect: [[...صفوف]] أو expectSql: R`استعلام مرجعي`, solution, ordered }
//            solution حل مرجعي مش بيظهر، و npm run check بيتأكد إنه بيعدّي الاختبارات. المتاح في tests: test و expect(x).toBe/toEqual/toThrow/toBeTruthy/toBeFalsy
// ولو محتاج تكتب ${ جوه R`...` اكتبها $__{ والصفحة بترجّعها.

TAB("cmd", {
  label: "CMD",
  prompt: R`C:\lab>`,
  lab: R`mkdir %USERPROFILE%\lab
cd /d %USERPROFILE%\lab`,
  categories: [
    {
      t: "التنقل",
      pre: [{ to: "start", why: R`لو أول مرة تفتح ترمنال أو تكتب أمر` }],
      l: 1,
      n: "",
      time: R`حوالي نص ساعة`,
      goal: [R`تتحرك بين الفولدرات والأقراص من غير ما تتوه، و [[cd /d]] لما تغيّر القرص.`, R`تشوف محتوى أي فولدر وتفلتره وترتبه بـ [[dir]].`, R`تقرا رموز CMD ([[\]] و [[.]] و [[..]] و [[*]] و [[?]]) من غير تخمين.`],
      use: { prog: R`كل أمر تاني بيشتغل على «الفولدر اللي انت فيه». فلو مش عارف انت فين، كل اللي بعده تخمين.`, work: R`أول دقيقة على أي سيرفر ويندوز أو جهاز حد تاني: انت فين، وإيه اللي هنا.` },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`خريطة مشروع لـ README`, what: R`شجرة مشروع عندك بـ [[tree /f /a]] (درس [[tree]])، بس للفولدرات اللي تهم ([[src]] و [[docs]]) واحد واحد ومتجمّعين بـ [[>>]] في [[structure.txt]]، من غير [[node_modules]] و [[.git]]. وحطها في README جوه بلوك كود.`, done: R`الملف بيتفتح في Notepad و GitHub بـ [[+---]] و [[\---]] من غير رموز غريبة، ومفيهوش ولا سطر فيه [[node_modules]] ([[findstr /i node_modules structure.txt]] مبيطبعش حاجة).`, sol: R`**هتشوف إيه:** ملف [[structure.txt]] فيه شجرة [[src]] و [[docs]] بس، بخطوط ASCII بتتقري في Notepad و GitHub.

~~~bat structure.bat
@echo off
rem structure.txt for README: src and docs only (no node_modules, no .git)
cd /d "%~dp0"
> structure.txt echo src\
tree /f /a src | more +3 | findstr /v /c:"No subfolders exist" >> structure.txt
>> structure.txt echo docs\
tree /f /a docs | more +3 | findstr /v /c:"No subfolders exist" >> structure.txt
type structure.txt
findstr /i "node_modules .git" structure.txt || echo [no node_modules / .git lines]
~~~

~~~text الناتج
src\
|   app.js
|
\---utils
        date.js

docs\
    README.md

[no node_modules / .git lines]
~~~

**كل سطر بيعمل إيه:**
- [[cd /d "%~dp0"]]: يشتغل من فولدر المشروع مهما اتشغّل منين.
- [[tree /f /a src]]: فولدر واحد بس، لأن [[tree]] معندوش استثنا (درس [[tree]]).
- [[more +3]]: بيشيل أول ٣ سطور ([[Folder PATH listing]] ورقم الـ serial ومسار الفولدر بحروف كابيتال)، لأنهم ملهمش لازمة في README وفيهم رقم خاص بجهازك.
- [[findstr /v /c:"No subfolders exist"]]: [[tree]] بيكتب الجملة دي في فولدر مفيهوش فولدرات فرعية ([[docs]]). أول نسخة عندي طلعت فيها.
- [[>]] أول مرة و [[>>]] بعد كده، فالتشغيل تاني بيكتب نفس الملف مش ضعفه.

وفي README حطه بين سطرين [[~~~text]] أو تلات backticks عشان المسافات تفضل.` },
        { lvl: 'صغير', t: R`أكبر الملفات في Downloads`, what: R`من غير Explorer: [[dir /a-d /o-s /-c]] في فولدر Downloads (درس [[dir]])، واعرف أكبر ٥ ملفات وحجمهم بالبايت، ومجموع الفولدر من آخر سطر [[File(s)]]، وكام ملف مخفي فيه بـ [[dir /b /ah]].`, done: R`كتبت أسامي أكبر ٥ ملفات وأحجامهم من غير فواصل، والرقم الكلي، وعرفت تمسح أو تنقل أكبر واحد وقست الفرق في سطر [[bytes free]].`, sol: R`**هتشوف إيه:** أكبر الملفات الأول، والمجموع، والمخفي، من غير Explorer. (اتجرّب على فولدر [[Downloads]] تجريبي بأسامي مخترعة.)

~~~cmd
cd /d %USERPROFILE%\Downloads
dir /a-d /o-s /-c
dir /b /ah
~~~

~~~text الناتج
 Directory of C:\Users\ali\Downloads

12/23/2026  03:32 AM             91022 course-video.mp4
12/23/2026  03:32 AM             65536 photos.zip
12/23/2026  03:32 AM             48213 setup-editor.exe
12/23/2026  03:32 AM             30111 song.mp3
12/23/2026  03:32 AM             20480 invoice-0412.pdf
12/23/2026  03:32 AM               812 notes.txt
12/23/2026  03:32 AM                95 readme.md
12/23/2026  03:32 AM                19 desktop.ini
               8 File(s)         256288 bytes
               0 Dir(s)     52000000000 bytes free
~~~

~~~text dir /b /ah
desktop.ini
~~~

**القراية:**
- [[/a-d]]: ملفات بس، وبما إن فيها [[/a]] المخفي ظهر ([[desktop.ini]] hidden و system، بيعمله Explorer).
- [[/o-s]]: بالحجم والكبير الأول ([[-]] بيعكس الترتيب).
- [[/-c]]: من غير فواصل، فالرقم ينفع تنسخه في حسبة.
- أكبر ٥: [[course-video.mp4]] (91022) و [[photos.zip]] (65536) و [[setup-editor.exe]] (48213) و [[song.mp3]] (30111) و [[invoice-0412.pdf]] (20480)، والمجموع [[256288]] بايت.

بعد ما تنقل أكبر ملف ([[move course-video.mp4 D:\]]) شغّل [[dir]] تاني وقارن سطر [[bytes free]]: الفرق هو حجم الملف لو الدرايف التاني مختلف. (رقم المساحة الفاضية هنا مخترع.)` },
        { lvl: 'متوسط', t: R`[[go.bat]]: نط لمشروعك بكلمة`, what: R`[[go shop]] يوديك فولدر المشروع (على أي درايف، بـ [[cd /d]])، و [[go]] لوحدها تطبع الأسامي والمسارات، واسم غلط يطبع [[unknown: <الاسم>]] ويخرج بكود 1. من غير [[setlocal]] عشان التنقل يفضل في النافذة بعد ما الملف يخلص. من دروس [[cd]] و [[pushd / popd]].`, done: R`من [[C:\Windows]]: [[go shop]] ثم [[cd]] طبعت فولدر المشروع، و [[go DOCS]] بحروف كابيتال اشتغلت ([[if /i]])، و [[go xyz]] طبعت [[unknown: xyz]] وكود 1، والمسار اللي فيه مسافات اتفتح صح.`, sol: R`**هتشوف إيه:** [[go shop]] من أي مكان يوديك فولدر المشروع، و [[go]] لوحدها تطبع اللستة.

~~~bat go.bat
@echo off
rem go.bat <name>: jump to a project folder (no setlocal: the new folder stays after the script ends)
if "%~1"=="" goto :list
if /i "%~1"=="shop" cd /d "%~dp0projects\shop-api" & exit /b 0
if /i "%~1"=="docs" cd /d "%~dp0projects\my docs" & exit /b 0
echo unknown: %~1
exit /b 1

:list
echo shop  = %~dp0projects\shop-api
echo docs  = %~dp0projects\my docs
exit /b 0
~~~

~~~cmd
cd /d C:\Windows
go shop
cd
go DOCS
cd
go xyz
echo %errorlevel%
go
~~~

~~~text الناتج
C:\lab\projects\shop-api
C:\lab\projects\my docs
unknown: xyz
1
shop  = C:\lab\projects\shop-api
docs  = C:\lab\projects\my docs
~~~

**ليه كده:**
- **من غير [[setlocal]]**: [[setlocal]] بيرجّع الفولدر الحالي لما السكربت يخلص، وده عكس اللي عايزينه هنا.
- [[if /i]]: [[DOCS]] و [[docs]] واحد.
- [[cd /d]]: المشروع ممكن يبقى على درايف تاني.
- التنصيص حوالين [[my docs]] عشان المسافة.
- [[exit /b 1]] مع الاسم الغلط، فسكربت تاني يقدر يعرف ([[call go %X% || echo ...]]).
- حط [[go.bat]] في فولدر موجود في [[PATH]] (درس [[set / setx]]) عشان يشتغل من أي مكان.

غلطة وقعت فيها وأنا بجرّب: كتبت [[go xyz & echo %errorlevel%]] في سطر واحد فطبع 0، لأن [[%errorlevel%]] اتفك قبل ما [[go]] يشتغل. لازم سطرين.` },
        { lvl: 'متوسط', t: R`[[w.bat on|off|status]] لمشروع مساره طويل`, what: R`[[w on]] يربط [[W:]] بفولدر المشروع اللي جنب السكربت بـ [[subst]]، و [[w off]] يشيله، و [[w status]] يطبع اللي معمول. لازم يتشغّل مرتين من غير ما يفشل، ويرفض لو الحرف مستخدم من حاجة تانية مش [[subst]] (فلاشة مثلًا). من درس [[subst]].`, done: R`[[w on]] مرتين ورا بعض الاتنين كود 0 و [[subst]] فيه سطر واحد، و [[w off]] مرتين الاتنين كود 0 (التانية بتقول «مش معمول»)، وفولدر اسمه اتغيّر بيطلّع [[Path not found]] وكود 1، وفي الآخر [[subst]] فاضي.`, sol: R`**هتشوف إيه:** [[W:]] بيتربط ويتشال بأمان، ومينفعش يكسر حاجة لو اتشغّل مرتين.

~~~bat w.bat
@echo off
rem w.bat on|off|status : W: = the project folder next to this script
set "DRV=W:"
set "DIR=%~dp0shop-api-with-a-very-long-name"
if /i "%~1"=="on" goto :on
if /i "%~1"=="off" goto :off
if /i "%~1"=="status" goto :status
echo usage: w on^|off^|status
exit /b 2

:on
if not exist "%DIR%\" (echo Path not found - %DIR% & exit /b 1)
subst | findstr /b /i /c:"%DRV%\\:" >nul && (subst %DRV% /d >nul)
if exist %DRV%\ (echo %DRV% is used by something else, not subst & exit /b 1)
subst %DRV% "%DIR%" || exit /b 1
echo %DRV% = %DIR%
exit /b 0

:off
subst | findstr /b /i /c:"%DRV%\\:" >nul || (echo %DRV% is not substed & exit /b 0)
subst %DRV% /d
echo %DRV% removed
exit /b 0

:status
subst | findstr /b /i /c:"%DRV%\\:" || echo %DRV% is not substed
exit /b 0
~~~

~~~text الناتج (on مرتين، subst، status، off مرتين، من غير argument، فولدر اسمه اتغيّر)
W: = C:\lab\shop-api-with-a-very-long-name
W: = C:\lab\shop-api-with-a-very-long-name
W:\: => C:\lab\shop-api-with-a-very-long-name
W:\: => C:\lab\shop-api-with-a-very-long-name
W: removed
W: is not substed
usage: w on|off|status
Path not found - C:\lab\shop-api-with-a-very-long-name
~~~

والأكواد: 0 و 0 و 0 و 0 و 2 و 1، و [[subst]] في الآخر فاضي.

**الباج اللي ظهر في أول تشغيل:** كنت كاتب [[findstr /c:"%DRV%\:"]]، فالتانية طبعت [[W: is used by something else, not subst]] وكود 1 مع إن الحرف معمول بـ [[subst]]. السبب إن [[\:]] جوه [[findstr]] معناها «نقطتين حرفيًا» فالنمط بقى [[W::]] ومطابقش [[W:\: =>]]. الإصلاح [[\\:]] (نفس فخ تمرين [[findstr]] في درس [[dir]]).

**الفكرة:** «مين عامل الحرف ده؟» اتعرفت من [[subst]] نفسه، مش من [[if exist W:\]] لوحده، لأن فلاشة على [[W:]] برضه بترجّع «موجود». فلو الحرف موجود ومش في [[subst]] السكربت بيرفض بدل ما يشيل حاجة مش بتاعته.` },
        { lvl: 'كبير', t: R`[[snapshot.bat]]: تقرير لأي فولدر`, what: R`[[snapshot.bat "folder"]] بيكتب [[report-<اسم الفولدر>.txt]] جنب السكربت: المسار، وعدد كل الملفات بالفرعي، والمخفي، والملفات الأكبر الأول، وشجرة [[tree /a]]. ومن غير argument يطبع الاستخدام ويخرج بـ 2، وفولدر مش موجود أو ملف بدل فولدر يخرج بـ 1 (خد بالك: [[tree]] نفسه بيخرج بـ 0 على مسار غلط، فافحص بـ [[if not exist "%~1\"]] قبله). وكل تشغيلة بتكتب سطر في [[snapshot.log]] بالتاريخ و OK أو FAIL. بـ [[pushd]] و [[popd]] عشان النافذة ترجع مكانها. من كل دروس الوحدة.`, done: R`على فولدر التجربة: تقرير ٢٠ سطر فيه [[10]] ملفات و [[.env]] تحت المخفي، وتشغيله تاني بيطلّع نفس الـ ٢٠ سطر (مش ٤٠). [[snapshot.bat]] لوحده كود 2، و [[snapshot.bat "nofolder"]] و [[snapshot.bat lab1\index.js]] كود 1، وفولدر فيه مسافات اشتغل. واللوج فيه سطر لكل تشغيلة ([[OK lab1]] و [[FAIL not a folder: nofolder]])، و [[cd]] بعد كل ده لسه المكان اللي بدأت منه.`, ext: R`زوّد مقارنة: احفظ التقرير القديم باسم [[.prev]] وطلّع الفرق بـ [[fc]]، فتعرف إيه اللي اتضاف من آخر مرة. وخلّيه ياخد كذا فولدر ورا بعض.`, sol: R`**هتشوف إيه:** تقرير لأي فولدر جنب السكربت، ولوج بكل تشغيلة، وأكواد خروج مختلفة لكل غلطة.

~~~text شجرة الملفات
snap\
  snapshot.bat
  snapshot.log          (بيتعمل لوحده)
  report-lab1.txt       (بيتعمل لوحده)
  lab1\                 (فولدر التجربة: 10 ملفات منهم .env مخفي)
  my project\
~~~

~~~bat snapshot.bat
@echo off
rem snapshot.bat "folder" : report-<name>.txt + a line in snapshot.log, both next to this script
setlocal
set "LOG=%~dp0snapshot.log"
if "%~1"=="" (
  echo usage: snapshot.bat "folder"
  exit /b 2
)
if not exist "%~1\" (
  echo not a folder: %~1
  >>"%LOG%" echo %date% %time:~0,8% FAIL not a folder: %~1
  exit /b 1
)
set "OUT=%~dp0report-%~nx1.txt"
pushd "%~1"
> "%OUT%" echo == path: %CD%
>>"%OUT%" echo == files (recursive):
dir /s /b /a-d | find /c /v "" >> "%OUT%"
>>"%OUT%" echo == hidden:
dir /b /ah >> "%OUT%" 2>nul
>>"%OUT%" echo == files, biggest first:
dir /b /a-d /o-s >> "%OUT%"
>>"%OUT%" echo == tree:
tree /a | findstr /v /i /c:"Folder PATH" /c:"Volume serial" >> "%OUT%"
popd
>>"%LOG%" echo %date% %time:~0,8% OK %~nx1
echo wrote %OUT%
exit /b 0
~~~

~~~text الناتج: snapshot.bat lab1 (مرتين) ثم type report-lab1.txt
wrote C:\lab\snap\report-lab1.txt
wrote C:\lab\snap\report-lab1.txt
== path: C:\lab\snap\lab1
== files (recursive):
10
== hidden:
.env
== files, biggest first:
index.js
package.json
page.htm
page.html
.env
== tree:
C:.
+---logs
+---node_modules
|   \---x
\---src
    \---utils
~~~

والتقرير ١٨ سطر في التشغيلتين ([[type report-lab1.txt | find /c /v ""]]). وباقي الحالات:

~~~text الناتج: من غير argument، و nofolder، و lab1\index.js، و "my project"
usage: snapshot.bat "folder"
not a folder: nofolder
not a folder: lab1\index.js
wrote C:\lab\snap\report-my project.txt
~~~

بأكواد 2 و 1 و 1 و 0. واللوج:

~~~text snapshot.log
Wed 12/23/2026  3:32:27 OK lab1
Wed 12/23/2026  3:32:27 OK lab1
Wed 12/23/2026  3:32:27 FAIL not a folder: nofolder
Wed 12/23/2026  3:32:27 FAIL not a folder: lab1\index.js
Wed 12/23/2026  3:32:27 OK my project
~~~

و [[cd]] بعد كل ده طبع الفولدر اللي بدأت منه، لأن كل [[pushd]] ليه [[popd]].

**ترتيب البناء والغلطات:**
1. الأول الفحوصات (usage و «مش فولدر») قبل أي كتابة، عشان الغلط يخرج بدري. [[if not exist "%~1\"]] بالـ [[\]] بترفض الملف ([[lab1\index.js]]) مش بس المسار الغلط، وده مهم لأن [[tree]] نفسه بيخرج بـ 0 على أي حاجة.
2. [[%~nx1]] اسم الفولدر من غير مساره، فالتقرير اسمه [[report-lab1.txt]] حتى لو كتبت مسار طويل.
3. [[>]] في أول سطر في التقرير و [[>>]] في الباقي: التشغيل تاني بيطلّع نفس الـ ١٨ سطر.
4. أول نسخة كان فيها [[findstr /v /c:"Volume Serial"]] من غير [[/i]]، وسطر الـ serial فضل في التقرير لأن [[tree]] بيكتبه [[Volume serial number]] بحروف صغيرة (و [[dir]] بيكتبه كابيتال). الإصلاح [[/i]].
5. [[setlocal]] عشان [[LOG]] و [[OUT]] مايفضلوش في النافذة بعد ما السكربت يخلص.` },
        { lvl: 'فكرة', t: R`عدّة التنقل بتاعتك`, what: R`فكّر في الفولدرات اللي بتروحلها كل يوم والمسارات اللي بتكتبها كتير، وابني منها عدّة: [[go]] بأسامي مشاريعك، وحرف [[subst]] للمشروع الطويل، و prompt بيبيّن عمق [[pushd]] ([[prompt $+$P$G]])، واختصارات [[doskey]] (درس [[doskey]]). انت اللي بتقرر الأسامي.`, done: R`نافذة CMD جديدة فيها كل ده من غير ما تكتب حاجة، وفيه README بيشرح كل أمر بمثال، و [[go]] لوحدها بتطبع اللستة.`, ext: R`خلّي الأسامي والمسارات في ملف [[projects.txt]] تقراه بـ [[for /f]] (درس [[for /f]]) بدل ما تكون مكتوبة جوه السكربت، وزوّد [[go add <اسم>]] يضيف الفولدر الحالي للملف.`, sol: R`**هتشوف إيه:** نافذة CMD بتفتح وفيها كل أدواتك: [[go]] و [[w]] و macros و prompt بيوريك عمق [[pushd]].

نسخة نموذجية (فولدر [[%USERPROFILE%\kit]] فيه [[go.bat]] و [[w.bat]] من المشاريع اللي فاتت، و [[init.bat]] و [[macros.txt]]):

~~~bat init.bat
@echo off
rem init.bat: my navigation kit. Start it with:  cmd /k "%USERPROFILE%\kit\init.bat"
prompt $+$P$G
doskey /macrofile="%~dp0macros.txt"
title kit ready
echo kit loaded: go, w, ll, up
~~~

~~~text macros.txt
ll=dir /b /o:gn $*
up=cd ..
gs=git status -sb
~~~

~~~cmd
cmd /k "%USERPROFILE%\kit\init.bat"
doskey /macros
~~~

~~~text الناتج
kit loaded: go, w, ll, up
ll=dir /b /o:gn $*
up=cd ..
gs=git status -sb
~~~

**ليه التصميم ده:**
- [[cmd /k]] بيشغّل [[init.bat]] ويسيب النافذة مفتوحة، فتحطه في shortcut أو profile في Windows Terminal. ده أأمن من مفتاح AutoRun في الـ registry اللي بيأثر على **كل** cmd حتى السكربتات.
- [[prompt $+$P$G]]: [[$+]] بتكتب [[+]] لكل مستوى في كومة [[pushd]]، فتعرف إنك لسه محتاج [[popd]].
- الـ macros في ملف، فتعدّلها من غير ما تلمس السكربت. غلطة حصلت: حطيت [[%~dp0]] جوه [[macros.txt]] وطلعت في [[doskey /macros]] زي ما هي، لأن الملف مش سكربت ومحدش بيفك متغيراته. فالـ macros فيها أوامر ثابتة بس، والمسارات جوه [[go.bat]].
- الـ README بيبقى جدول: الأمر، ومثال، وبيعمل إيه.` },
      ],
      items: [
        {
          cmd: "cd",
          ref: [{ t: "Microsoft Learn: cd", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cd" }],
          title: "اتنقل واعرف انت فين",
          desc: R`[[cd]] (أو [[chdir]]) بيغيّر الفولدر اللي انت واقف فيه، والـ prompt بيوريك انت فين ([[C:\lab>]]). لوحدها من غير أي حاجة بتطبع المكان الحالي زي [[pwd]] في bash. و [[..]] الفولدر اللي فوق، و [[\]] لوحدها جذر الدرايف ([[C:\]]). والمسار اللي فيه مسافات حطه بين علامات تنصيص: [[cd "C:\Program Files"]].

الفرق الكبير عن bash و PowerShell: CMD بيفتكر فولدر حالي لكل درايف لوحده. فلو انت على C وكتبت [[cd D:\projects]]، هو بيغيّر «الفولدر الحالي بتاع D» بس وانت فاضل على C. عشان تروح فعلًا: [[cd /d D:\projects]]، والـ [[/d]] معناها غيّر الدرايف كمان. أو اكتب [[D:]] لوحدها واضغط Enter.

في CMD الـ options بتبدأ بـ [[/]] مش [[-]]، عشان كده المسارات بتتكتب بـ [[\]] مش [[/]]: [[cd app/src]] ممكن تشتغل، بس أوامر تانية زي [[mkdir app/src]] بتفهم [[/src]] على إنها option وتطلع error. والـ [[~]] مش موجودة في CMD، فولدرك الشخصي اسمه [[%USERPROFILE%]].`,
          example: R`cd
cd \
cd /d D:\projects
cd ..`,
          try: "روح لدرايف تاني من غير /d ولاحظ إنه مش بيتنقل، وبعدين بيها.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** انت في [[C:\lab]] وفيه [[app\src\utils]]. اكتب الأربع سطور دول ورا بعض وقبل كل واحد اكتب الـ prompt هيبقى إيه: [[cd app\src\utils]] ثم [[cd ..\..]] ثم [[cd \]] ثم [[cd ..]].`, done: R`[[C:\lab\app\src\utils>]] ثم [[C:\lab\app>]] ثم [[C:\>]] ثم [[C:\>]] تاني: [[cd ..]] على جذر الدرايف مبيعملش حاجة ومبيطلّعش error ([[errorlevel]] فضل 0).`, sol: R`~~~cmd
mkdir app\src\utils
cd app\src\utils
cd ..\..
cd \
cd ..
echo %errorlevel%
~~~

| بعد | الـ prompt | ليه |
|---|---|---|
| [[cd app\src\utils]] | [[C:\lab\app\src\utils>]] | مسار نسبي: بيبدأ من الفولدر اللي انت فيه |
| [[cd ..\..]] | [[C:\lab\app>]] | كل [[..]] مستوى لفوق: [[utils]] ← [[src]] ← [[app]] |
| [[cd \]] | [[C:\>]] | [[\]] لوحدها = جذر الدرايف الحالي |
| [[cd ..]] | [[C:\>]] | مفيش فوق الجذر، فمبيحصلش حاجة |

~~~text الناتج (cd لوحدها بعد كل خطوة)
C:\lab\app\src\utils
C:\lab\app
C:\
C:\
0
~~~

الفخ اللي ناس كتير بتقع فيه: يفتكروا [[cd ..]] على [[C:\]] هيطلّع error. لأ: بيسكت و [[errorlevel]] بيفضل 0، فسكربت بيعمل [[cd ..]] كذا مرة عشان «يطلع للجذر» مش هيعرف إنه وصل.` },
            { lvl: 'سريع', t: R`**اشرحها:** التلات رسايل دي طلعوا من [[cd]]. اكتب جنب كل واحدة سطر الأمر اللي يطلّعها، وجرّبه: [[The system cannot find the path specified.]] و [[The directory name is invalid.]] و [[The system cannot find the drive specified.]]`, done: R`فولدر مش موجود ([[cd nofolder]]، وكمان [[cd ~]])، واسم **ملف** مش فولدر ([[cd notes.txt]])، ودرايف مش موجود ([[cd /d Q:\]]). والتلاتة سابوا [[errorlevel]] = 1 والـ prompt مكانه.`, sol: R`~~~bat t2.bat
@echo off
echo hi>notes.txt
cd nofolder
echo [errorlevel %errorlevel%]
cd ~
echo [errorlevel %errorlevel%]
cd notes.txt
echo [errorlevel %errorlevel%]
cd /d Q:\
echo [errorlevel %errorlevel%]
cd
~~~

~~~text الناتج
The system cannot find the path specified.
[errorlevel 1]
The system cannot find the path specified.
[errorlevel 1]
The directory name is invalid.
[errorlevel 1]
The system cannot find the drive specified.
[errorlevel 1]
C:\lab
~~~

| الرسالة | معناها | السطر |
|---|---|---|
| [[The system cannot find the path specified.]] | الاسم مش موجود خالص | [[cd nofolder]]، و [[cd ~]] (لأن [[~]] في CMD مجرد اسم فولدر مش موجود) |
| [[The directory name is invalid.]] | الاسم موجود بس **ملف** مش فولدر | [[cd notes.txt]] |
| [[The system cannot find the drive specified.]] | حرف درايف مش موجود | [[cd /d Q:\]] |

وآخر سطر بيأكد إن ولا واحدة منهم نقلتك: لسه في [[C:\lab]]. عشان كده في سكربت تكتب [[cd /d "%X%" || exit /b 1]]: من غيرها السكربت بيكمّل في الفولدر الغلط.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[cd /?]] اعرف: [[cd]] محتاج علامات تنصيص لفولدر اسمه فيه مسافة؟ ولو كتبت الاسم بحروف كابيتال، [[%CD%]] هيتكتب إزاي؟ جرّب على [[My Folder]] و [[cd APP\SRC]].`, done: R`السطر [[CHDIR command does not treat spaces as delimiters]]: [[cd My Folder]] من غير تنصيص اشتغل ([[%CD%]] = [[C:\lab\My Folder]]). والسطر [[converted to use the same case as the on disk names]]: [[cd APP\SRC]] خلّى [[%CD%]] = [[C:\lab\app\src]] بالحروف اللي على الديسك. وده خاص بـ [[cd]]: [[dir My Folder]] من غير تنصيص طلّع [[File Not Found]].`, sol: R`~~~cmd
cd /? | findstr /i "spaces case"
~~~

~~~text الناتج
The current directory string is converted to use the same case as
directory to C:\Temp if that is the case on disk.
CHDIR command does not treat spaces as delimiters, so it is possible to
~~~

وبعدين التجربة:

~~~bat t3.bat
@echo off
mkdir "My Folder\sub" app\src 2>nul
cd My Folder
echo CD=%CD%
cd ..
cd APP\SRC
echo CD=%CD%
cd ..\..
dir /b My Folder
echo [errorlevel %errorlevel%]
dir /b "My Folder"
~~~

~~~text الناتج
CD=C:\lab\My Folder
CD=C:\lab\app\src
File Not Found
[errorlevel 1]
sub
~~~

- **المسافات:** [[cd]] بياخد السطر كله لآخره كاسم واحد، فـ [[cd My Folder]] اشتغلت من غير تنصيص. ده استثناء: [[dir My Folder]] قسمها اسمين ([[My]] و [[Folder]]) وطلّع [[File Not Found]]. فعوّد نفسك تحط التنصيص دايمًا.
- **حالة الحروف:** كتبت [[APP\SRC]] و [[%CD%]] رجع [[app\src]] زي ما هو على الديسك. يعني NTFS مبيفرّقش في البحث بس بيحتفظ بالحالة الأصلية في العرض.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[clean.bat]] فيه سطرين: [[cd build]] و [[del /q *.tmp]]. شغّلته من فولدر مفيهوش [[build]] وفيه [[keep.tmp]]. إيه اللي حصل لـ [[keep.tmp]]؟ صلّحه.`, done: R`طبع [[The system cannot find the path specified.]] وكمّل، و [[del]] مسح [[keep.tmp]] من الفولدر **اللي كان فيه**. الإصلاح [[cd /d "%~dp0build" || exit /b 1]]: الفولدر بقى نسبةً للسكربت مش للمكان اللي اتشغّل منه، ولو مش موجود السكربت بيخرج بكود 1 و [[keep.tmp]] بيفضل.`, sol: R`النسخة البايظة وانت في فولدر فيه [[keep.tmp]] ومفيهوش [[build]]:

~~~bat clean.bat (البايظ)
cd build
del /q *.tmp
~~~

~~~text الناتج
C:\lab>cd build
The system cannot find the path specified.

C:\lab>del /q *.tmp
~~~

و [[dir /b *.tmp]] بعدها طبعت [[File Not Found]]: [[keep.tmp]] **اتمسح**. اللي حصل إن [[cd build]] فشل في صمت تقريبًا، والسكربت كمّل و [[del]] اشتغل في الفولدر اللي انت واقف فيه.

الإصلاح:

~~~bat clean.bat
@echo off
cd /d "%~dp0build" || exit /b 1
del /q *.tmp
~~~

~~~text الناتج (نفس الفولدر، keep.tmp موجود)
The system cannot find the path specified.
~~~

وكود الخروج 1، و [[dir /b *.tmp]] لسه بيطبع [[keep.tmp]]. السطر الجديد فيه تلات حاجات:
- [[%~dp0]] فولدر السكربت نفسه، فـ [[build]] بقى جنب الملف مهما كان انت واقف فين.
- [[/d]] عشان لو السكربت على درايف تاني.
- [[|| exit /b 1]]: لو [[cd]] فشل، اخرج بكود 1 **قبل** ما توصل لأي أمر بيمسح.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[here.bat]] بيطبع سطرين: «run from» بـ [[%CD%]] و «script in» بـ [[%~dp0]]. شغّله من [[C:\Windows]] بمساره الكامل.`, done: R`طبع [[run from:  C:\Windows]] و [[script in: C:\lab\]]: الأول المكان اللي انت واقف فيه، والتاني فولدر الملف نفسه (وبيخلص بـ [[\]]). ده الفرق اللي بيخلي [[cd /d "%~dp0"]] أول سطر في السكربتات.`, sol: R`~~~bat here.bat
@echo off
echo run from:  %CD%
echo script in: %~dp0
~~~

~~~cmd
cd /d C:\Windows
C:\lab\here.bat
~~~

~~~text الناتج
run from:  C:\Windows
script in: C:\lab\
~~~

- [[%CD%]] متغير ديناميكي: الفولدر اللي **انت** واقف فيه لحظة التشغيل.
- [[%~dp0]]: [[%0]] اسم السكربت، و [[~d]] الدرايف و [[~p]] المسار، فالناتج فولدر **الملف** نفسه، وبيخلص دايمًا بـ [[\]] (عشان كده بتكتب [[%~dp0build]] من غير [[\]] في النص).

أي سكربت بيقرا أو بيكتب ملفات جنبه لازم يستخدم [[%~dp0]] أو يبدأ بـ [[cd /d "%~dp0"]]، وإلا هيشتغل صح من فولدره بس ويبوظ لما حد يشغّله من Explorer أو من فولدر تاني.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** نفس الخطوة في التلات shells: من C روح لـ [[D:\]] بـ [[cd D:\]] بس (من غير [[/d]]) في CMD و PowerShell و Git Bash ([[cd /d/]]). اكتب الفولدر اللي وقفت فيه في كل واحد.`, done: R`CMD فضل على [[C:\...]] (غيّر فولدر D في دماغه بس)، و PowerShell راح [[D:\]] على طول، و Git Bash راح [[/d]]. يعني [[/d]] و «فولدر حالي لكل درايف» حاجة في CMD بس.`, sol: R`~~~cmd
:: CMD (وانت في C:\Windows)
cd D:\
cd
~~~

~~~text الناتج
C:\Windows
~~~

~~~powershell
# PowerShell
Set-Location C:\Windows; cd D:\; (Get-Location).Path
~~~

~~~text الناتج
D:\
~~~

~~~text Git Bash: cd /c/Windows ثم cd /d/ ثم pwd
/d
~~~

| الـ shell | بعد [[cd D:\]] |
|---|---|
| CMD | لسه [[C:\Windows]]: غيّر «الفولدر الحالي بتاع D» بس |
| PowerShell | [[D:\]] على طول |
| Git Bash | [[/d]] على طول (الدرايف عنده فولدر اسمه [[/d]]) |

فـ [[/d]] حاجة خاصة بـ CMD لأنه الوحيد اللي بيحفظ فولدر حالي لكل درايف. لو بتكتب تعليمات لحد مش عارف هو فاتح أنهي shell، اكتب [[cd /d]] في CMD بالاسم.` },
          ],
          deep: {
            why: R`كل أمر بتكتبه بيشتغل من الفولدر اللي انت فيه، والملفات اللي بتكتب اسمها من غير مسار بيدوّر عليها هناك. وفي CMD التنقل فيه فخ الدرايفات اللي مش موجود في أي shell تاني.`,
            how: R`[[cd C:\Users\Ali\Projects]] التنقل بمسار كامل. [[cd ..]] فولدر فوق. [[cd subfolder]] فولدر جوه الحالي.

الفرق الكبير عن bash: في CMD كل Drive ليه فولدر حالي خاص بيه. [[cd C:\Users]] بيغيّر الفولدر في الـ Drive C بس. عشان تتنقل لـ Drive تاني: اكتب [[D:]] واضغط Enter أول، وبعدين [[cd D:\folder]]. في PowerShell لو كتبت [[cd]] لمسار في Drive تاني، هو بيروح ويعمل كل ده في خطوة.

[[cd /d D:\folder]] الـ [[/d]] بيغيّر الـ drive في نفس الوقت.

[[cd]] من غير حاجة بيطبع المكان الحالي (زي pwd في bash).`,
            when: R`كل ما تفتح CMD وتحتاج تشتغل جوه فولدر مشروع، وقبل أي أمر بيكتب أو بيمسح ملفات عشان تتأكد انت فين، وفي أول ملف .bat عشان يشتغل من فولدره هو مش من المكان اللي اتشغّل منه ([[cd /d "%~dp0"]]).`,
            mistakes: R`تكتب [[cd D:\folder]] من غير [[/d]] وانت في Drive C، فيغيّر الفولدر في D بس مش بيروحه.`
          },
          teach: R`## الفكرة

[[cd]] اختصار change directory، يعني «غيّر الفولدر اللي انا واقف فيه». أي أمر بعدها بيدوّر على الملفات من المكان الجديد. هنمشي على المثال سطر سطر، وكل الأوامر دي اتجربت في CMD على ويندوز 11 (الفولدر الطويل اللي اتجرب فيه مكتوب هنا [[C:\lab]] عشان يبقى أقصر).

---

## ١. [[cd]] لوحدها: انا فين؟

~~~cmd
cd
~~~

~~~text الناتج (اتشغّل فعلًا)
C:\lab
~~~

من غير أي حاجة بعدها، [[cd]] مش بتتنقل، بتطبع الفولدر الحالي بس، زي [[pwd]] في bash. والـ prompt نفسه ([[C:\lab>]]) بيقولك نفس المعلومة: المسار وبعده [[>]].

---

## ٢. [[cd \]]: أول الدرايف

~~~cmd
cd \
cd
~~~

~~~text الناتج (اتشغّل فعلًا)
C:\
~~~

- [[\]] لوحدها معناها «جذر» الدرايف اللي انت عليه، يعني أول فولدر فيه. لو انت على C تبقى [[C:\]].
- في ويندوز الفاصل بين الفولدرات [[\]] (backslash)، مش [[/]] زي لينكس.

---

## ٣. [[cd /d D:\projects]]: درايف تاني

هنا الفخ اللي مش موجود في أي shell تاني. CMD بيفتكر **فولدر حالي لكل درايف لوحده**. جرب من غير [[/d]]:

~~~cmd
cd D:\
cd
~~~

~~~text الناتج (اتشغّل فعلًا)
C:\lab
~~~

مفيش error، بس انت لسه على C! اللي حصل إن CMD غيّر «الفولدر الحالي بتاع D» في دماغه بس. ولو كتبت اسم الدرايف لوحده:

~~~cmd
D:
cd
~~~

~~~text الناتج
D:\
~~~

دلوقتي بس اتنقلت. أما [[/d]] (من drive) فبتعمل الخطوتين مرة واحدة: تغيّر الدرايف والفولدر مع بعض:

~~~cmd
cd /d D:\
cd
~~~

~~~text الناتج (اتشغّل فعلًا)
D:\
~~~

- [[/d]] option. في CMD الـ options بتبدأ بـ [[/]] مش [[-]] زي bash.
- لو الدرايف مش موجود: [[cd /d Q:\nothing]] طبعت [[The system cannot find the drive specified.]]

---

## ٤. [[cd ..]]: فولدر لفوق

~~~cmd
cd ..
cd
~~~

~~~text الناتج (كنا في C:\lab\app، اتشغّل فعلًا)
C:\lab
~~~

[[..]] (نقطتين) اسم جاهز في كل فولدر معناه «الفولدر اللي أنا جواه». ونقطة واحدة [[.]] معناها الفولدر الحالي نفسه.

---

### اسم تاني لنفس الأمر

| الأمر | هو هو | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[chdir]] | [[cd]] بالظبط، بنفس الـ switches | [[chdir shop]] وبعدها [[chdir]] لوحدها طبعت [[C:\lab\shop]]، و [[chdir /d C:\Windows]] نقل الدرايف والفولدر مرة واحدة زي [[cd /d]] |

هتشوف [[chdir]] في سكربتات قديمة. اكتب [[cd]] لأنه أقصر وأشهر.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| انا فين | [[cd]] |
| أول الدرايف | [[cd \]] |
| فولدر على درايف تاني | [[cd /d D:\projects]] |
| بدّل الدرايف بس | [[D:]] |
| فولدر لفوق | [[cd ..]] |
| مسار فيه مسافات | [[cd "C:\Program Files"]] |
| فولدرك الشخصي | [[cd /d %USERPROFILE%]] |

و [[%USERPROFILE%]] متغير جاهز فيه مسار فولدرك (عندي [[C:\Users\ali]]). أما [[cd ~]] في CMD فطلعت [[The system cannot find the path specified.]]، لأن [[~]] ملهاش معنى هنا.

في PowerShell و bash، [[cd D:\...]] بتنقلك على طول من غير [[/d]]. الـ [[/d]] حاجة خاصة بـ CMD بس.`,
          lines: [
            R`من غير أي حاجة بعدها، [[cd]] مش بتتنقل: بتطبع المسار الكامل للفولدر اللي انت واقف فيه، زي [[pwd]] في bash. مفيدة جوه سكربت أو لما تكون مش متأكد انت فين قبل أمر بيكتب أو بيمسح.`,
            R`الـ [[\]] لوحدها معناها «جذر الدرايف اللي انا عليه»، فلو انت في [[C:\Users\Ali\Desktop]] هتروح [[C:\]] على طول بدل [[cd ..]] كذا مرة. بتفضل على نفس الدرايف، مش هتنقلك لـ D.`,
            R`بتروح لفولدر على درايف تاني. الـ [[/d]] معناها «غيّر الدرايف كمان»: من غيرها CMD بيغيّر الفولدر الحالي **بتاع D** في دماغه بس وانت فاضل واقف على C، والـ prompt مش بيتغيّر. ولو المسار فيه مسافات حطه بين علامات تنصيص.`,
            R`[[..]] اسم مختصر للفولدر الأب (اللي فوقك على طول)، فمن [[C:\lab\app]] هتبقى في [[C:\lab]]. ولو انت أصلًا على جذر الدرايف مش هيحصل حاجة ولا هيطلع error. وتقدر تطلع مستويين مرة واحدة بـ [[cd ..\..]].`,
          ],
          sol: R`وانت على [[C:\Users\ali>]] اكتب [[cd D:\projects]]: مش هيطبع error، والـ prompt هيفضل [[C:\Users\ali>]]. اللي حصل إن CMD غيّر «الفولدر الحالي بتاع D» بس وانت لسه على C. لو كتبت [[D:]] دلوقتي هتلاقي نفسك على طول في [[D:\projects>]]. أما [[cd /d D:\projects]] فبيغيّر الدرايف والفولدر مع بعض، والـ prompt يبقى [[D:\projects>]] على طول.

لو جهازك مفيهوش D هتشوف [[The system cannot find the drive specified.]]، جرب أي درايف تاني أو فلاشة. وده عكس PowerShell اللي [[cd D:\...]] فيه بتنقلك على طول.`
        },
        {
          cmd: "pushd / popd",
          ref: [{ t: "Microsoft Learn: pushd", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/pushd" }, { t: "Microsoft Learn: popd", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/popd" }],
          title: "روح فولدر وارجع مكانك",
          learn: R`تروح لفولدر وانت فاكر انت كنت فين، وترجع بأمر واحد، حتى لو الفولدر على درايف تاني، وتستخدمها في سكربت يرجّع اللي شغّله مكانه.`,
          out: R`مش هتكتب المسار الطويل تاني عشان ترجع، وسكربتاتك مش هتسيب النافذة في فولدر غريب بعد ما تخلص.`,
          use: {
            prog: R`سكربت build بيدخل [[frontend]] يبني، ويرجع، ويدخل [[backend]]. من غير [[popd]] لازم تحسب المسار الراجع بإيدك.`,
            work: R`انت في فولدر مشروع وعايز تبص على لوج في [[C:\ProgramData\...]] دقيقة وترجع: [[pushd]] للّوج و [[popd]] وانت رجعت مكانك بالظبط.`,
            cs: R`[[pushd]] بيحط الفولدر الحالي في **stack** (كومة: آخر حاجة اتحطت أول حاجة تطلع، LIFO)، و [[popd]] بيشيل اللي فوق ويرجعله. نفس الـ stack اللي بيتعمل في الـ function calls.`,
          },
          desc: R`[[pushd <فولدر>]] بيعمل حاجتين: بيحفظ الفولدر اللي انت فيه دلوقتي، وبيروح للفولدر الجديد. و [[popd]] بيرجّعك لآخر فولدر اتحفظ. والمحفوظ **كومة** (stack): لو عملت [[pushd]] تلات مرات، [[popd]] أول مرة بيرجّعك خطوة واحدة، والتانية خطوة كمان، وهكذا.

الفرق عن [[cd]]: [[pushd D:\]] بيغيّر الدرايف لوحده من غير [[/d]]، وفي سكربت بتقدر ترجع للمكان اللي اتشغّل منه بالظبط من غير ما تحفظ [[%CD%]] في متغير.

[[pushd]] لوحدها (من غير فولدر) بتطبع الكومة، الأحدث فوق. والفولدر اللي مش موجود بيطلّع [[The system cannot find the path specified.]] و [[errorlevel]] = 1 وانت مكانك، فـ [[pushd "%~dp0build" || exit /b 1]] بيحمي السكربت.

وفخ [[popd]]: لو الكومة فاضية مش بيطبع حاجة، ومش بيغيّر [[%errorlevel%]]، بس بيعتبر نفسه فشل، فـ [[popd || echo empty]] بتطبع [[empty]]. ومع مسار شبكة زي [[\\server\share]]، [[pushd]] بيعمل درايف مؤقت (من Z ولتحت) و [[popd]] بيشيله (ده من [[pushd /?]]).

نفس الأسامي موجودة في PowerShell ([[Push-Location]] و [[Pop-Location]]) و bash ([[pushd]] و [[popd]] و [[dirs]]).`,
          example: R`pushd app\src
pushd D:\
pushd
popd
popd
pushd nofolder || echo pushd failed`,
          try: R`من [[C:\lab]] اعمل [[pushd]] لتلات فولدرات واحد ورا التاني (واحد منهم على درايف تاني لو عندك)، واطبع الكومة بـ [[pushd]] لوحدها، وارجع بـ [[popd]] تلات مرات، وبعدين رابعة. بعد كل خطوة بص على الـ prompt.`,
          teach: R`## الفكرة

[[pushd]] = push directory: «احفظ انا فين، وروح هناك». [[popd]] = pop directory: «رجّعني لآخر مكان اتحفظ». المحفوظ بيتحط فوق بعضه زي كومة أطباق، وآخر طبق اتحط هو أول واحد يتشال. كل اللي تحت اتشغّل فعلًا · ويندوز 11 · cmd.exe، في فولدر تجربة جواه [[app\src\utils]] وفولدر اسمه [[My Folder]] (المسار الطويل مكتوب [[C:\lab]]).

---

## ١. [[pushd app\src]]: احفظ وروح

~~~cmd
pushd app\src
cd
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
C:\lab\app\src
~~~

- [[pushd]] حفظ [[C:\lab]] في الكومة، وبعدين راح [[app\src]] زي [[cd]] بالظبط.
- الفولدر نسبي للمكان اللي انت فيه، وينفع مسار كامل.
- النجاح بيخلي [[errorlevel]] = 0.

---

## ٢. [[pushd D:\]]: درايف تاني من غير [[/d]]

~~~cmd
pushd utils
pushd D:\
cd
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
D:\
~~~

[[cd D:\]] كانت هتسيبك على C (درس [[cd]])، أما [[pushd]] فبيغيّر الدرايف لوحده. عشان كده ناس كتير بتستخدمه بدل [[cd /d]] في السكربتات.

---

## ٣. [[pushd]] لوحدها: وريني الكومة

~~~cmd
pushd
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
C:\lab\app\src\utils
C:\lab\app\src
C:\lab
~~~

تلات فولدرات محفوظين، **الأحدث فوق**: آخر [[pushd]] حفظ [[utils]] (اللي كنا فيه قبل ما نروح D)، واللي قبله حفظ [[app\src]]، وأول واحد حفظ [[C:\lab]]. الفولدر اللي انت فيه دلوقتي ([[D:\]]) **مش** في اللستة.

وعشان تشوف عمق الكومة في الـ prompt على طول: [[prompt $+$P$G]]. الـ [[$+]] بيطبع علامة [[+]] لكل فولدر محفوظ:

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe (نافذة تفاعلية)
+C:\Windows>
++C:\Windows\System32>
+C:\Windows>
~~~

(الـ prompt بالتفصيل في درس [[prompt]].)

---

## ٤. [[popd]]: ارجع خطوة خطوة

~~~cmd
popd
cd
popd
popd
cd
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
C:\lab\app\src\utils
C:\lab
~~~

أول [[popd]] رجّعنا لـ [[utils]]، والتاني لـ [[app\src]]، والتالت لـ [[C:\lab]]: المكان اللي بدأنا منه، والدرايف رجع C لوحده.

---

## ٥. الأخطاء

### فولدر مش موجود

~~~cmd
pushd nofolder
echo errorlevel=%errorlevel%
cd
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
The system cannot find the path specified.
errorlevel=1
C:\lab
~~~

نفس رسالة [[cd]]، وانت فضلت مكانك، **ومفيش حاجة اتحفظت في الكومة**. فـ [[pushd nofolder || echo pushd failed]] بتطبع [[pushd failed]].

### [[popd]] والكومة فاضية

~~~cmd
popd
echo errorlevel=%errorlevel%
popd && echo AND-ran || echo OR-ran
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
errorlevel=0
OR-ran
~~~

دي غريبة وتستاهل تفتكرها:

- [[popd]] على كومة فاضية **مبيطبعش أي حاجة**، ومبيغيّرش [[%errorlevel%]] أصلًا: جرّبته بعد [[cmd /c exit 3]] و [[%errorlevel%]] فضل 3. وحتى [[popd]] الناجح مبيصفّرهوش.
- بس [[||]] بيشوفه فشل، و [[&&]] بيشوفه نجاح لما الكومة فيها حاجة ([[AND-ran]]).

يعني لو عايز تعرف [[popd]] نجح، استخدم [[&&]] و [[||]]، متعتمدش على [[%errorlevel%]].

### مسافة في الاسم

[[pushd My Folder]] من غير تنصيص اشتغل وراح [[C:\lab\My Folder]] (زي [[cd]]). بس متعودش على كده: حط التنصيص دايمًا، [[pushd "My Folder"]]، لأن أوامر تانية كتير بتفصل عند المسافة.

---

## ٦. في سكربت: ارجع اللي شغّلك مكانه

ملف [[.bat]] بيشتغل **جوه نفس النافذة**، فلو عمل [[cd]] أو [[pushd]] ومرجعش، النافذة بتفضل في الفولدر بتاعه بعد ما يخلص. جرّبت ملف [[goapp.bat]] فيه سطر واحد [[pushd "%~dp0app"]]:

~~~cmd
cd /d C:\Windows
call goapp.bat
cd
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
C:\lab\app
~~~

النافذة اتنقلت لـ [[app]] ومرجعتش [[C:\Windows]]. الشكل الصح:

~~~cmd
@echo off
pushd "%~dp0" || exit /b 1
REM ... الشغل هنا، والمسارات نسبةً لفولدر السكربت
popd
~~~

- [[%~dp0]] فولدر السكربت (درس [[%~dp0 و %~nx1]])، والتنصيص عشان المسافات.
- [[|| exit /b 1]]: لو الفولدر مش موجود، اخرج بكود 1 بدل ما تكمّل في مكان غلط.
- [[popd]] في الآخر بترجّع النافذة للمكان اللي اتشغّل منه، والكومة ترجع زي ما كانت.

### [[setlocal]] بيرجّع الفولدر، بس مش الكومة

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
inside: C:\lab\app\src
after endlocal: C:\Windows
C:\Windows
~~~

ده ملف فيه [[setlocal]] ثم [[pushd "%~dp0app\src"]] ثم [[endlocal]] ثم [[pushd]] لوحدها: [[endlocal]] رجّع الفولدر الحالي لـ [[C:\Windows]]، بس السطر الأخير (الكومة) لسه فيه [[C:\Windows]] محفوظ. يعني الكومة فضلت فيها حاجة زيادة. فاقفل كل [[pushd]] بـ [[popd]] بتاعه حتى لو فيه [[endlocal]] ([[setlocal]] في درسه).

---

## ٧. مسار شبكة: [[\\server\share]]

[[cd \\server\share]] مبينفعش في CMD، لأن CMD محتاج حرف درايف للفولدر الحالي. [[pushd /?]] بيقول إن [[pushd]] مع مسار شبكة **بيعمل درايف مؤقت** من [[Z:]] ولتحت (أول حرف فاضي)، و [[popd]] بيشيله:

~~~text من pushd /? (اتشغّل فعلًا)
If a network path is specified, PUSHD will create a temporary
drive letter that points to that specified network resource ...
Temporary drive letters are allocated from Z: on down
~~~

ده من الـ help ووثائق مايكروسوفت، لأن الجهاز اللي اتجرّب عليه مفيهوش share متاح: [[pushd \\localhost\C$]] طلّعت [[The system cannot find the path specified.]] من نافذة عادية.

---

## ٨. في PowerShell و bash

| | CMD | PowerShell | bash |
|---|---|---|---|
| احفظ وروح | [[pushd x]] | [[pushd x]] ([[Push-Location]]) | [[pushd x]] |
| ارجع | [[popd]] | [[popd]] ([[Pop-Location]]) | [[popd]] |
| اعرض الكومة | [[pushd]] | [[Get-Location -Stack]] | [[dirs -v]] |
| [[popd]] والكومة فاضية | ساكت، و [[||]] بيشتغل | ساكت ومفيش error | [[popd: directory stack empty]] وكود 1 |

اتجرّبوا: في PowerShell 7 [[(Get-Alias pushd).Definition]] طلّعت [[Push-Location]]، وفي Git Bash [[popd]] على كومة فاضية طلّعت [[popd: directory stack empty]] و [[$?]] = 1. وbash بيطبع الكومة بعد كل [[pushd]] ([[/etc /usr /tmp]]).

---

## الخلاصة

| عايز | اكتب |
|---|---|
| احفظ مكاني وروح فولدر | [[pushd app\src]] |
| روح درايف تاني | [[pushd D:\]] (من غير [[/d]]) |
| وريني المحفوظ | [[pushd]] |
| ارجع خطوة | [[popd]] |
| سكربت يرجع اللي شغّله مكانه | [[pushd "%~dp0" || exit /b 1]] ... [[popd]] |
| عمق الكومة في الـ prompt | [[prompt $+$P$G]] |

اللي ميتلخبطش: [[popd]] مبيلمسش [[%errorlevel%]]، فاختبره بـ [[&&]] و [[||]].`,
          deep: {
            why: R`أي سكربت بيتنقل بين فولدرات لازم يرجع مكانه، وإلا اللي بعده (أو النافذة اللي شغّلته) بيشتغل في مكان غلط. [[cd ..\..\..]] بيبوظ أول ما حد يغيّر شكل الفولدرات، وحفظ [[%CD%]] في متغير بيحتاج سطرين زيادة وفخ المسافات. [[pushd]] و [[popd]] بيعملوا ده من غير حسابات.`,
            how: R`CMD شايل لستة فولدرات جوه البروسيس نفسه. [[pushd x]] بيضيف الفولدر الحالي فوق اللستة ويعمل زي [[cd /d x]]، ولو التنقل فشل مبيضيفش حاجة. [[popd]] بيشيل اللي فوق ويروحله. اللستة بتعيش طول ما نافذة CMD مفتوحة، وملف [[.bat]] بيستخدم نفس اللستة بتاعة النافذة (لأنه بيشتغل جواها)، و [[endlocal]] بيرجّع الفولدر الحالي بس من غير ما يلمس اللستة.

مع مسار شبكة (UNC زي [[\\server\share]]) CMD مبيعرفش يقف في فولدر من غير حرف درايف، فـ [[pushd]] بيعمل درايف مؤقت بأول حرف فاضي من Z لتحت، و [[popd]] بيشيله (من [[pushd /?]]).`,
            when: R`في أول وآخر أي سكربت بيتنقل ([[pushd "%~dp0"]] ... [[popd]])، ولما تخرج من مشروعك تبص على حاجة وترجع، ولما تحتاج فولدر على share في الشبكة من CMD. أما التنقل العادي اللي مش هترجع منه فـ [[cd]] (أو [[cd /d]]) أوضح.`,
            mistakes: R`تعمل [[pushd]] في سكربت وتنسى [[popd]] فالنافذة تفضل في فولدر السكربت. أو تحط [[popd]] بعد [[exit /b]] فمبيتنفّذش. أو تختبر [[popd]] بـ [[if errorlevel 1]] (مبيغيّرهوش). أو تعمل [[pushd]] جوه loop من غير [[popd]] لكل لفة فالكومة تكبر. أو تفتكر [[endlocal]] بيفضّي الكومة.`
          },
          lines: [
            R`بيحفظ الفولدر الحالي ([[C:\lab]]) في الكومة وبيروح [[app\src]]. المسار نسبي للمكان اللي انت فيه، وينفع مسار كامل بين علامات تنصيص لو فيه مسافات.`,
            R`بيحفظ [[app\src]] وبيروح جذر درايف D، والدرايف بيتغيّر لوحده من غير [[/d]] (عكس [[cd D:\]]). لو مفيش D عندك هتشوف [[The system cannot find the path specified.]] وتفضل مكانك.`,
            R`من غير فولدر بيطبع الكومة: كل فولدر محفوظ في سطر، الأحدث فوق. الفولدر اللي انت فيه دلوقتي مش في اللستة. ومبيغيّرش حاجة.`,
            R`بيشيل آخر فولدر اتحفظ ويرجعله، فبترجع [[app\src]] على درايف C. لو الكومة فاضية مبيطبعش حاجة ومبيغيّرش [[%errorlevel%]].`,
            R`[[popd]] تانية بترجعك [[C:\lab]]: أول مكان. كل [[pushd]] ليه [[popd]] واحدة.`,
            R`[[nofolder]] مش موجود، فـ [[pushd]] بيطبع [[The system cannot find the path specified.]] ويخلي الكود 1 ومبيحفظش حاجة، و [[||]] بيشغّل [[echo pushd failed]]. ده الشكل اللي تحطه في السكربت مع [[exit /b 1]] بدل [[echo]].`,
          ],
          sol: R`مثال اتجرّب: من [[C:\lab]]: [[pushd app\src]] ثم [[pushd utils]] ثم [[pushd D:\]]، و [[pushd]] لوحدها طبعت تلات سطور: [[C:\lab\app\src\utils]] و [[C:\lab\app\src]] و [[C:\lab]] (الأحدث فوق، و [[D:\]] اللي انت فيه مش منهم). [[popd]] الأولى رجّعت [[utils]] على C، والتانية [[app\src]]، والتالتة [[C:\lab]]. والرابعة مطبعتش أي حاجة والـ prompt فضل [[C:\lab>]]: الكومة فاضية. ولو كتبتها [[popd || echo empty]] هتطبع [[empty]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** من [[C:\lab]]: [[pushd app]] ثم [[pushd src]] ثم [[popd]] ثم [[pushd C:\Windows]] ثم [[pushd]]. الأخيرة هتطبع إيه بالظبط وبأي ترتيب؟`, done: R`سطرين: [[C:\lab\app]] فوق و [[C:\lab]] تحته. [[popd]] شال [[C:\lab\app]] من فوق الكومة ورجّعك له، وبعدين [[pushd C:\Windows]] حفظه تاني. لو كتبت ترتيب تاني، ارسم الكومة بعد كل سطر وشغّله.`, sol: R`~~~bat p1.bat
@echo off
mkdir app\src
pushd app
pushd src
popd
pushd C:\Windows
echo --- stack:
pushd
~~~

~~~text الناتج
--- stack:
C:\lab\app
C:\lab
~~~

الكومة بعد كل سطر (الفوق الأول):

| السطر | انت فين | الكومة |
|---|---|---|
| [[pushd app]] | [[C:\lab\app]] | [[C:\lab]] |
| [[pushd src]] | [[C:\lab\app\src]] | [[C:\lab\app]]، [[C:\lab]] |
| [[popd]] | [[C:\lab\app]] | [[C:\lab]] |
| [[pushd C:\Windows]] | [[C:\Windows]] | [[C:\lab\app]]، [[C:\lab]] |

و [[pushd]] لوحدها مبتتنقلش: بتطبع الكومة من فوق لتحت. الغلطة الشايعة إنك تفتكر الكومة فيها [[C:\Windows]]: لأ، الكومة فيها الأماكن اللي **سبتها**، مش اللي انت فيه.` },
            { lvl: 'سريع', t: R`**اشرحها:** لزميل في ٣ سطور: إيه الفرق بين [[cd /d D:\work]] و [[pushd D:\work]]؟ وإمتى تختار كل واحد؟`, done: R`الاتنين بيروحوا D:\work ويغيّروا الدرايف، بس [[pushd]] بيحفظ مكانك فـ [[popd]] ترجعك. [[cd /d]] للتنقل اللي مش راجع منه، و [[pushd]] لما هترجع (خصوصًا في سكربت)، ومع مسار شبكة [[pushd]] بس اللي بينفع.`, sol: R`إجابة نموذجية:

> الاتنين بيروحوا [[D:\work]] ويغيّروا الدرايف كمان. الفرق إن [[pushd]] بيحفظ مكانك القديم في كومة، فـ [[popd]] ترجّعك له بالظبط، و [[cd /d]] مبيحفظش حاجة. استخدم [[cd /d]] لما رايح ومش راجع (أول سطر في سكربت مثلًا)، و [[pushd]]/[[popd]] لما هتعمل حاجة وترجع، خصوصًا جوه سكربت عشان ميسيبش نافذة اللي شغّله في فولدر غريب. ومع مسار شبكة ([[\\server\share]]) [[pushd]] بس اللي بينفع، لأن [[cd]] مبيقفش على UNC.

وده متجرّب: [[pushd D:\]] من [[C:\Windows]] ثم [[popd]] رجّعت [[C:\Windows]]، و [[cd /d D:\]] مفيش بعدها طريقة ترجع غير إنك تكتب المسار.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[goapp.bat]] فيه [[pushd "%~dp0app"]] بس. اكتب [[cd /d C:\Windows]] ثم [[call goapp.bat]] ثم [[cd]]. انت فين؟ صلّح الملف عشان يشتغل في [[app]] ويرجّع النافذة مكانها.`, done: R`قبل الإصلاح [[cd]] طبعت [[C:\lab\app]]. بعد ما زوّدت شغل الملف وبعده [[popd]] في الآخر، [[cd]] بقت [[C:\Windows]]، و [[pushd]] لوحدها مطبعتش حاجة (الكومة رجعت فاضية).`, sol: R`النسخة البايظة:

~~~bat goapp.bat (البايظ)
pushd "%~dp0app"
~~~

~~~bat p3.bat
@echo off
cd /d C:\Windows
call "%~dp0goapp.bat"
cd
~~~

~~~text الناتج
C:\lab\app
~~~

السكربت دخل [[app]] وخلص من غير ما يرجع، فالنافذة فضلت هناك. الإصلاح: الشغل بين [[pushd]] و [[popd]]:

~~~bat goapp.bat
@echo off
pushd "%~dp0app"
echo working in %CD%
popd
~~~

~~~text الناتج (نفس p3.bat وبعده pushd لوحدها)
working in C:\lab\app
C:\Windows
--- stack:
~~~

[[cd]] رجعت [[C:\Windows]]، و [[pushd]] لوحدها مطبعتش حاجة: الكومة فاضية، يعني مفيش [[pushd]] اتنسى. القاعدة: كل [[pushd]] ليه [[popd]] في **كل** طريق خروج من السكربت، حتى لو خرجت بدري بـ [[exit /b]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** بعد [[cmd /c exit 3]]، شغّل [[popd]] على كومة فاضية واطبع [[%errorlevel%]]، وبعدين [[popd && echo AND || echo OR]]. وبعدين نفس الحاجة بعد [[pushd C:\Windows]].`, done: R`الكومة فاضية: [[%errorlevel%]] فضل 3 (مبيتلمسش)، وطبع [[OR]]. بعد [[pushd C:\Windows]]: [[%errorlevel%]] برضه 3، وطبع [[AND]]. فاختبار [[popd]] يبقى بـ [[&&]] و [[||]] بس.`, sol: R`~~~bat p4.bat
@echo off
cmd /c exit 3
popd
echo errorlevel=%errorlevel%
popd && echo AND || echo OR
pushd C:\Windows
cmd /c exit 3
popd
echo errorlevel=%errorlevel%
pushd C:\Windows
popd && echo AND || echo OR
~~~

~~~text الناتج
errorlevel=3
OR
errorlevel=3
AND
~~~

- [[popd]] (زي أوامر داخلية كتير) **مبيلمسش** [[%errorlevel%]] لا في النجاح ولا في الفشل: فضل 3 من [[cmd /c exit 3]] في الحالتين. لو اختبرت بـ [[if errorlevel 1]] هتاخد نتيجة غلط.
- بس [[&&]] و [[||]] بيبصّوا على نجاح الأمر نفسه: كومة فاضية = فشل ([[OR]])، فيها حاجة = نجاح ([[AND]]).

فلو عايز تعرف [[popd]] نجح ولا لأ: [[popd || echo nothing to pop]].` },
            { lvl: 'تحدي', t: R`**ابني:** [[build-all.bat]] بيدخل [[frontend]] ثم [[backend]] (كل واحد فيه [[build.bat]] صغير بيطبع اسمه)، وبيرجع بعد كل واحد بـ [[popd]]. لو فولدر مش موجود يطبع [[missing: <اسم>]] ويكمّل للي بعده، ويخرج في الآخر بكود 1 لو حاجة نقصت.`, done: R`مع الفولدرين موجودين: سطرين من الـ builds، والنافذة رجعت مكانها، وكود الخروج 0. لما تمسح [[backend]]: [[missing: backend]] وكود 1، و [[pushd]] لوحدها في الآخر مبتطبعش حاجة (مفيش [[pushd]] نسيت [[popd]] بتاعه).`, sol: R`~~~bat build-all.bat
@echo off
set "FAILED=0"
for %%P in (frontend backend) do call :one %%P
pushd
exit /b %FAILED%

:one
if not exist "%~dp0%~1\" (
  echo missing: %~1
  set "FAILED=1"
  exit /b
)
pushd "%~dp0%~1"
call build.bat
popd
exit /b
~~~

وكل فولدر فيه [[build.bat]] من سطر واحد: [[@echo building frontend]] (و [[backend]]).

~~~text الناتج (من C:\Windows، الفولدرين موجودين)
building frontend
building backend
~~~

وكود الخروج 0. ولما مسحت [[backend]]:

~~~text الناتج
building frontend
missing: backend
~~~

وكود الخروج 1. اللي بيخليه شغال:
- [[call :one]] دالة لكل فولدر، فالـ [[pushd]] و [[popd]] جنب بعض في مكان واحد.
- [[if not exist "...\"]] بالـ [[\]] في الآخر بيتأكد إنه **فولدر** مش ملف بنفس الاسم.
- [[call build.bat]] مش [[build.bat]] بس: من غير [[call]] التحكم بيروح للملف التاني ومبيرجعش، فـ [[popd]] و [[backend]] مكانوش هيشتغلوا.
- [[pushd]] لوحدها قبل الخروج مطبعتش حاجة: مفيش رجوع ناقص.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[pushd /?]] و [[popd /?]]: بيحصل إيه لما تعمل [[pushd]] لمسار شبكة؟ ومين بيشيل الحرف اللي اتعمل؟ (متجرّبش على share حقيقي، اقرا بس.)`, done: R`[[PUSHD will create a temporary drive letter]] من [[Z:]] ولتحت (أول حرف فاضي)، و [[POPD will delete any temporary drive letter created by PUSHD]]. يعني [[cd]] مبيعرفش يقف على UNC، و [[pushd]] بيحل ده بحرف مؤقت.`, sol: R`~~~cmd
pushd /?
popd /?
~~~

~~~text الناتج (السطور المهمة)
If Command Extensions are enabled the PUSHD command accepts
network paths in addition to the normal drive letter and path.
If a network path is specified, PUSHD will create a temporary
drive letter that points to that specified network resource and
then change the current drive and directory, using the newly
defined drive letter.  Temporary drive letters are allocated from
Z: on down, using the first unused drive letter found.

If Command Extensions are enabled the POPD command will delete
any temporary drive letter created by PUSHD when you POPD that
drive off the pushed directory stack.
~~~

الإجابة: [[pushd \\server\share\folder]] بيعمل حرف مؤقت (أول حرف فاضي من [[Z:]] ولتحت) وبيقفك عليه، و [[popd]] هو اللي بيشيل الحرف ده لما يرجّعك. يعني لو نسيت [[popd]] الحرف بيفضل لحد ما تقفل الجلسة. وده الحل الرسمي لمشكلة [[cd]] اللي بيرفض مسار UNC ([[CMD does not support UNC paths as current directories]]).` },
          ],
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
mkdir app\src
pushd app\src
if exist ..\..\app echo pushed-ok
popd
if exist app\src echo popped-ok
pushd nofolder 2>nul || echo pushd-failed`, expect: [R`pushed-ok`, R`popped-ok`, R`pushd-failed`] },
          ],
        },
        {
          cmd: "subst",
          ref: [{ t: "Microsoft Learn: subst", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/subst" }],
          title: "حرف درايف لفولدر طويل",
          learn: R`تخلي فولدر عميق زي [[C:\Users\ali\Documents\very long project name]] يبان كدرايف [[W:]]، وتعرف تعرض وتشيل الحرف، وحدوده: لحد إمتى بيعيش ومين بيشوفه.`,
          out: R`مسارات قصيرة في الترمنال والسكربتات، وطريقة سريعة تتفادى حد طول المسار القديم في أدوات قديمة.`,
          use: {
            prog: R`أدوات build قديمة بتقع في مسارات طويلة أو فيها مسافات، ومشروع على [[W:\]] بيحل الاتنين.`,
            work: R`كذا نسخة من نفس المشروع ([[release-1]] و [[release-2]])، وسكربتاتك مكتوب فيها [[W:\]]: تغيّر الحرف يشاور على أنهي نسخة وخلاص.`,
            cs: R`ويندوز بيحوّل أي حرف درايف لـ «جهاز» جوه الـ kernel (DOS device). [[subst]] بيعمل اسم جهاز جديد بيشاور على فولدر، مش نسخة من الملفات.`,
          },
          desc: R`[[subst W: "C:\lab\very long project name"]] بيعمل درايف وهمي [[W:]] بيشاور على الفولدر ده. أي حاجة تعملها في [[W:\]] بتحصل في الفولدر الأصلي نفسه، مفيش نسخ. وأي برنامج تاني بتفتحه (حتى Explorer) بيشوف [[W:]].

[[subst]] لوحده بيعرض الحروف اللي اتعملت: [[W:\: => C:\lab\very long project name]]. و [[subst W: /d]] بيشيله. والفولدر الأصلي مبيتأثرش في الحالتين.

الحدود: الحرف بيعيش لحد ما تشيله أو تعمل sign out أو restart، **مش** لحد ما تقفل النافذة (جرّبنا: نافذة CMD تانية شافت [[W:]]). ومبيتشافش من نافذة Administrator لو اتعمل من نافذة عادية (ده من وثائق مايكروسوفت). ومينفعش تستخدم حرف مستخدم: [[Drive already SUBSTed]] أو [[Invalid parameter - C:]].

ده تغيير على جلسة الويندوز بتاعتك (مش على الديسك ولا الـ registry)، فاختار حرف فاضي وشيله لما تخلص.`,
          example: R`subst W: "C:\lab\very long project name"
subst
dir /b W:\backend\src
subst W: /d`,
          try: R`اعمل فولدر اسمه طويل وفيه مسافات، واربطه بحرف فاضي (اتأكد الأول بـ [[if exist W:\ echo used]])، وادخل عليه بـ [[cd /d W:\]]، وافتحه في Explorer، وبعدين شيله بـ [[subst W: /d]] وجرّب [[dir W:\]] تاني.`,
          teach: R`## الفكرة

[[subst]] من substitute (بدّل): «الحرف ده بدل المسار ده». كل اللي تحت اتشغّل فعلًا · ويندوز 11 · cmd.exe من نافذة عادية، على فولدر تجربة [[C:\lab\very long project name\backend\src\app.js]]، وبحرف [[W:]] اللي كان فاضي. والحرف اتشال في آخر كل تجربة.

---

## ٠. الأول: الحرف فاضي؟

~~~cmd
if exist W:\ (echo W used) else (echo W free)
subst
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
W free
~~~

- [[if exist W:\]] بيسأل «الجذر ده موجود؟»، فلو الحرف عليه فلاشة أو درايف شبكة أو [[subst]] هيقول [[used]].
- [[subst]] لوحده بيعرض الحروف اللي اتعملت بـ [[subst]]، وهنا مطبعش حاجة: مفيش.

---

## ١. اعمل الحرف

~~~cmd
subst W: "C:\lab\very long project name"
echo errorlevel=%errorlevel%
subst
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
errorlevel=0
W:\: => C:\lab\very long project name
~~~

- [[W:]] الحرف الجديد، بالنقطتين.
- المسار بين علامات تنصيص لأن فيه مسافات. ولو كتبته بـ [[\]] في الآخر اشتغل برضه.
- [[subst]] بيطبع كل حرف وبيشاور على إيه: [[W:\: => ...]].

---

## ٢. استخدمه زي أي درايف

~~~cmd
dir /b W:\backend\src
cd /d W:\backend
cd
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
app.js
W:\backend
~~~

و [[dir W:\]] بيطبع [[Volume in drive W has no label.]] بنفس رقم الـ serial بتاع C: لأنه نفس الدرايف الحقيقي من تحت. الملف اللي تكتبه في [[W:\backend]] بيظهر في [[C:\lab\very long project name\backend]] على طول، لأنه هو هو.

---

## ٣. مين بيشوفه؟

شغّلت [[subst W: ...]] في بروسيس CMD، وقفلته، وفتحت بروسيس CMD **تاني**:

~~~cmd
if exist W:\src (echo seen from another cmd) else (echo not seen)
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
seen from another cmd
~~~

و PowerShell كمان: [[Test-Path W:\src]] طلّعت [[True]]. يعني الحرف **مش** مربوط بالنافذة: بيعيش لكل برامجك لحد:

- [[subst W: /d]]، أو
- sign out أو restart (من وثائق مايكروسوفت: مش بيتحفظ بعد الـ restart).

ونافذة Administrator ليها جلسة لوحدها، فالحرف اللي اتعمل من نافذة عادية مبيبانش فيها (من وثائق مايكروسوفت، مش متجرّب هنا لأن فتح نافذة أدمن بيحتاج سؤال UAC).

---

## ٤. شيله

~~~cmd
subst W: /d
echo errorlevel=%errorlevel%
dir W:\
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
errorlevel=0
The system cannot find the path specified.
~~~

الفولدر الأصلي وملفاته زي ما هم، اللي اتشال الحرف بس. و [[w: /D]] بحروف صغيرة أو كابيتال نفس الحكاية.

---

## ٥. الأخطاء بنصها

| الأمر | الرسالة | [[errorlevel]] |
|---|---|---|
| [[subst W: ...]] والحرف معمول | [[Drive already SUBSTed]] | 1 |
| [[subst X: "C:\lab\nofolder"]] | [[Path not found - C:\lab\nofolder]] | 1 |
| [[subst C: "C:\lab\app"]] | [[Invalid parameter - C:]] | 1 |
| [[subst W: /d]] والحرف مش معمول | [[Invalid parameter - W:]] | 1 |
| [[subst W:]] من غير مسار | [[Invalid parameter - W:]] | 1 |

كلهم بيخلّوا [[errorlevel]] = 1، فـ [[subst W: "%~dp0app" || exit /b 1]] بيحمي السكربت. ولاحظ إن تشغيل [[subst W: ...]] مرتين بيفشل التانية، فلو سكربت هيتشغّل كذا مرة: [[subst W: /d >nul 2>&1]] الأول، وبعدين اعمله.

---

## ٦. إمتى [[subst]] وإمتى حاجة تانية

| عايز | استخدم |
|---|---|
| حرف لفولدر محلي لحد آخر اليوم | [[subst]] |
| حرف لـ share على الشبكة | [[net use Z: \\server\share]] (درس [[net share / net use]]) |
| حرف مؤقت لـ share جوه سكربت | [[pushd \\server\share]] (درس [[pushd / popd]]) |
| فولدر يبان في مكان تاني بالاسم | [[mklink /j]] (درس [[mklink]]) |
| PowerShell | [[New-PSDrive -Name W -PSProvider FileSystem -Root ...]] (للجلسة دي بس) |

---

## الخلاصة

| عايز | اكتب |
|---|---|
| اعمل حرف | [[subst W: "C:\path with spaces"]] |
| اعرض الحروف | [[subst]] |
| شيل الحرف | [[subst W: /d]] |
| اتأكد إن الحرف فاضي | [[if exist W:\ echo used]] |

اللي ميتلخبطش: الحرف مش بيروح لما تقفل النافذة، ومبيعيشش بعد الـ restart.`,
          deep: {
            why: R`فيه أدوات قديمة (وشوية build tools) بتقع لما المسار يبقى طويل أو فيه مسافات، وفيه سكربتات مكتوب فيها حرف درايف ثابت. [[subst]] بيدّيك مسار قصير ثابت من غير ما تنقل المشروع ولا تنسخه.`,
            how: R`ويندوز بيترجم أي حرف درايف لاسم جهاز جوه الـ Object Manager (اسمه DOS device). [[subst]] بيعمل اسم جهاز جديد بيشاور على فولدر في درايف موجود، فكل البرامج اللي في نفس جلسة الدخول (logon session) بتشوفه. عشان كده نافذة CMD تانية و PowerShell شافوه، ونافذة الأدمن (جلسة تانية بسبب UAC) مبتشوفوش حسب الوثائق، والـ restart بيمسحه لأنه مش متسجّل في أي مكان.`,
            when: R`مسار طويل في شغل يوم أو أسبوع، أو تبديل سريع بين نسخ من نفس المشروع، أو أداة بتقع من طول المسار. أما الحاجة الدايمة فاعملها بـ [[mklink /j]] أو نقل الفولدر، والـ share بـ [[net use]].`,
            mistakes: R`تفتكر إن قفل النافذة بيشيل الحرف (لأ). أو تعمله مرتين في سكربت فيفشل بـ [[Drive already SUBSTed]]. أو تختار حرف عليه فلاشة بتتشبك بعدين. أو تنسى التنصيص والمسار فيه مسافات فيطلع [[Incorrect number of parameters]]. أو تتوقّع الحرف في نافذة الأدمن أو بعد الـ restart.`
          },
          lines: [
            R`بيعمل درايف [[W:]] بيشاور على الفولدر ده. التنصيص لازم عشان المسافات، والحرف لازم يكون فاضي، والفولدر لازم يكون موجود وإلا [[Path not found - ...]].`,
            R`من غير أي حاجة بيعرض الحروف اللي اتعملت بـ [[subst]]، كل واحد في سطر: [[W:\: => C:\lab\very long project name]]. ولو مفيش، مبيطبعش حاجة.`,
            R`بيعرض ملفات [[backend\src]] من خلال الحرف الجديد ([[app.js]]). نفس الملفات اللي في المسار الطويل بالظبط، مش نسخة.`,
            R`بيشيل الحرف، والفولدر الأصلي وملفاته زي ما هم. لو الحرف مش معمول أصلًا: [[Invalid parameter - W:]] و [[errorlevel]] = 1.`,
          ],
          sol: R`اتجرّب: [[if exist W:\ (echo W used) else (echo W free)]] طبع [[W free]]. بعد [[subst W: "C:\lab\very long project name"]]، [[subst]] طبع [[W:\: => C:\lab\very long project name]]، و [[cd /d W:\backend]] ثم [[cd]] طبع [[W:\backend]]، و Explorer بيعرض [[W:]] جنب C. بعد [[subst W: /d]]، [[dir W:\]] طبع [[The system cannot find the path specified.]] و [[errorlevel]] = 1، والفولدر الأصلي ملفاته زي ما هي.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اعمل [[subst W: "%CD%\app"]]، وبعدين نفس السطر تاني، وبعدين [[subst W: /d]] مرتين. اكتب الرسالة و [[errorlevel]] لكل واحد قبل ما تشغّل.`, done: R`الأولى نجحت (0)، والتانية [[Drive already SUBSTed]] (1)، والتالتة نجحت (0)، والرابعة [[Invalid parameter - W:]] (1).`, sol: R`~~~bat s1.bat
@echo off
subst W: "%CD%\app"
echo [1] errorlevel=%errorlevel%
subst W: "%CD%\app"
echo [2] errorlevel=%errorlevel%
subst W: /d
echo [3] errorlevel=%errorlevel%
subst W: /d
echo [4] errorlevel=%errorlevel%
~~~

~~~text الناتج
[1] errorlevel=0
Drive already SUBSTed
[2] errorlevel=1
[3] errorlevel=0
Invalid parameter - W:
[4] errorlevel=1
~~~

[[subst]] مش «idempotent»: تشغيله مرتين بيفشل التانية، والشيل مرتين بيفشل التانية برسالة غريبة ([[Invalid parameter]] مع إن الـ parameter صح، معناها «الحرف ده مش متعمل»). عشان كده أي سكربت بيعمل [[subst]] يشيل الأول بهدوء: [[subst W: /d >nul 2>&1]].` },
            { lvl: 'سريع', t: R`**اشرحها:** زميلك عمل [[subst W:]] وقفل CMD وقال «خلاص اتشال». اكتبله في سطرين ليه لأ وإزاي يتأكد.`, done: R`الحرف مربوط بجلسة الدخول مش بالنافذة: نافذة تانية بتشوفه ([[if exist W:\src]] طلّعت [[seen from another cmd]]) و Explorer كمان. يتأكد بـ [[subst]] لوحده، ويشيله بـ [[subst W: /d]]، أو يروح لوحده بعد sign out أو restart.`, sol: R`إجابة نموذجية:

> [[subst]] مربوط بجلسة الدخول (logon session) مش بنافذة CMD، فقفل النافذة مبيشيلوش: أي نافذة تانية و Explorer لسه شايفين [[W:]]. اتأكد بـ [[subst]] لوحده (بيطبع كل الحروف المعمولة)، وشيله بـ [[subst W: /d]]، أو هيروح لوحده بعد sign out أو restart.

اتجرّب: عملت [[subst W:]] في نافذة، وقفلتها، ومن نافذة جديدة:

~~~cmd
if exist W:\src (echo seen from another cmd)
subst
~~~

~~~text الناتج
seen from another cmd
W:\: => C:\lab\very long project name
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** [[w-on.bat]] بيربط [[W:]] بفولدر [[very long project name]] اللي جنب السكربت ([[%~dp0]])، ويشتغل صح لو اتشغّل مرتين ورا بعض، ولو الفولدر مش موجود يقول كده ويخرج بكود 1.`, done: R`مرتين ورا بعض الاتنين كود 0 و [[subst]] بيطبع سطر واحد بس (لأن السكربت بيعمل [[subst W: /d >nul 2>&1]] الأول). ولما غيّرت اسم الفولدر طبع [[Path not found - ...]] وكود 1.`, sol: R`~~~bat w-on.bat
@echo off
if not exist "%~dp0very long project name\" (
  echo Path not found - %~dp0very long project name
  exit /b 1
)
subst W: /d >nul 2>&1
subst W: "%~dp0very long project name"
~~~

~~~text الناتج (w-on مرتين ورا بعض ثم subst)
W:\: => C:\lab\very long project name
~~~

المرتين كود 0، و [[subst]] فيه سطر واحد. ولما غيّرت اسم الفولدر:

~~~text الناتج
Path not found - C:\lab\very long project name
~~~

وكود 1. السطر [[subst W: /d >nul 2>&1]] هو اللي بيخليه يتشغّل مرتين: بيشيل القديم لو موجود، ولو مش موجود الرسالة والفشل بيروحوا لـ [[nul]]. والتنصيص حوالين [[%~dp0...]] لازم لأن الاسم فيه مسافات.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[subst X: C:\lab\very long project name]] (من غير تنصيص). شغّله واقرا الرسالة، وصلّحه.`, done: R`من غير تنصيص المسار اتقسم عند أول مسافة فطلّع [[Incorrect number of parameters - long]] و [[errorlevel]] = 1، ومفيش حرف اتعمل ([[subst X: /d]] بعدها قال [[Invalid parameter - X:]]). ومع التنصيص اشتغل و [[subst]] بيعرضه، وشيله بـ [[subst X: /d]].`, sol: R`~~~cmd
subst X: C:\lab\very long project name
echo %errorlevel%
subst X: /d
~~~

~~~text الناتج
Incorrect number of parameters - long
1
Invalid parameter - X:
~~~

من غير تنصيص CMD قسم المسار عند المسافات، فـ [[subst]] شاف ٤ arguments بدل ٢ واشتكى من أول زيادة ([[long]]). ومفيش حرف اتعمل، عشان كده الشيل بعدها فشل. الإصلاح:

~~~cmd
subst X: "C:\lab\very long project name"
subst
subst X: /d
~~~

~~~text الناتج
X:\: => C:\lab\very long project name
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** اعمل ملف [[W:\backend\note.txt]] من خلال الحرف، وبعدين اعرضه من المسار الأصلي. وبعدين قارن رقم الـ serial في [[dir W:\]] و [[dir C:\]]. ده بيقولك إيه عن [[subst]]؟`, done: R`الملف ظهر في [[C:\lab\very long project name\backend\note.txt]] من غير نسخ، ورقم [[Volume Serial Number]] واحد في الاتنين: [[W:]] اسم تاني لنفس الدرايف مش درايف جديد. وفي الآخر [[subst W: /d]].`, sol: R`~~~bat s5.bat
@echo off
subst W: "%~dp0very long project name"
echo note from W>W:\backend\note.txt
type "%~dp0very long project name\backend\note.txt"
dir W:\ | findstr /c:"Serial"
dir C:\ | findstr /c:"Serial"
subst W: /d
~~~

~~~text الناتج
note from W
 Volume Serial Number is 1A2B-3C4D
 Volume Serial Number is 1A2B-3C4D
~~~

الملف اللي اتكتب في [[W:\backend]] ظهر في المسار الأصلي من غير أي نسخ، ورقم الـ serial واحد في الاتنين. يعني [[W:]] مش درايف جديد ولا نسخة: اسم تاني لنفس الفولدر على نفس الدرايف. فلو مسحت حاجة من [[W:]] بتتمسح من الأصل، والمساحة الفاضية واحدة.` },
          ],
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
mkdir "long project name\src"
echo hi> "long project name\src\app.js"
subst W: /d >nul 2>&1
subst W: "%CD%\long project name" && echo subst-ok
if exist W:\src\app.js echo seen-through-W
subst W: "%CD%\long project name" >nul 2>&1 || echo second-failed
subst W: /d && echo removed
if not exist W:\src echo gone`, expect: [R`subst-ok`, R`seen-through-W`, R`second-failed`, R`removed`, R`gone`] },
          ],
        },
        {
          cmd: "dir",
          ref: [{ t: "Microsoft Learn: dir", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/dir" }],
          title: "اعرض الملفات",
          desc: R`[[dir]] بيعرض اللي جوه فولدر، زي [[ls -l]] في bash. لكل ملف التاريخ والوقت والحجم بالبايت، وقدام الفولدرات [[<DIR>]]، وفي الآخر عدد الملفات والمساحة الفاضية على الدرايف.

الإضافات بتتكتب بـ [[/]] وتقدر تجمع كذا واحدة: [[/a]] يعرض كل حاجة حتى المخفي (زي [[ls -a]])، و [[/s]] يدخل كل الفولدرات اللي جوه، و [[/b]] (من bare) الأسامي بس من غير تواريخ ولا ملخص، ومع [[/s]] بيطلع المسار الكامل لكل ملف. و [[/o]] للترتيب: [[/o-d]] بالتاريخ والأحدث الأول (الشرطة بتعكس)، و [[/o-s]] بالحجم والأكبر الأول، و [[/on]] بالاسم. و [[*.js]] wildcard: النجمة يعني أي حروف، فده كل ملف بيخلص بـ .js.

[[dir /b]] هو اللي تستخدمه في السكربتات ومع [[|]]، لأن الشكل العادي فيه هيدر وملخص بيتغيّروا حسب لغة ويندوز. وخلي بالك إن [[dir /s]] على فولدر فيه node_modules بيطلع آلاف السطور.`,
          example: R`dir
dir /a
dir /s /b *.js
dir /o-d`,
          try: "اعرض كل ملفات .json في مشروع بالأسامي بس.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** فولدر فيه [[.env]] (مخفي) و [[index.js]] و [[package.json]] و [[page.htm]] و [[page.html]] وفولدرات [[logs]] و [[node_modules]] و [[src]]. [[dir /b /a-d]] هيطبع كام سطر؟ و [[.env]] منهم؟`, done: R`٥ سطور و [[.env]] أولهم. [[/a-d]] معناها «كل الـ attributes ما عدا الفولدرات»، فالمخفي بيظهر هنا عكس [[dir /b]] العادي. و [[dir /b /ad]] طبع الفولدرات التلاتة بس.`, sol: R`~~~cmd
dir /b /a-d
dir /b
dir /b /ad
~~~

~~~text الناتج
.env
index.js
package.json
page.htm
page.html
~~~

~~~text dir /b (من غير /a)
index.js
logs
node_modules
package.json
page.htm
page.html
src
~~~

~~~text dir /b /ad
logs
node_modules
src
~~~

- [[/a-d]] = «أي attributes، ماعدا الفولدرات»، والـ [[/a]] بتلغي الفلتر الافتراضي اللي بيخبّي hidden و system، فـ [[.env]] ظهر.
- [[dir /b]] العادي من غير [[/a]] خبّى [[.env]] وطلّع الفولدرات.
- [[/ad]] الفولدرات بس.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** من [[C:\lab]] وفيه فولدر [[My Folder]]: [[dir /b My Folder]] من غير تنصيص. هيشتغل زي [[cd My Folder]]؟`, done: R`لأ: طبع [[File Not Found]] و [[errorlevel]] = 1، لأن [[dir]] بيفصل عند المسافة ويدوّر على [[My]] و [[Folder]]. و [[dir /b "My Folder"]] طبع [[sub]]. التسامح مع المسافات خاص بـ [[cd]] بس.`, sol: R`~~~cmd
dir /b My Folder
echo %errorlevel%
dir /b "My Folder"
~~~

~~~text الناتج
File Not Found
1
sub
~~~

لأ مش زي [[cd]]. [[dir]] بياخد أكتر من اسم في نفس السطر، فمن غير تنصيص فهم إنك عايز ملفين اسمهم [[My]] و [[Folder]] ومالقاش ولا واحد. التنصيص بيخلي الاسم كله argument واحد، فطبع محتوى الفولدر ([[sub]]). [[cd]] بس هو اللي بياخد السطر كله اسم واحد.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** عايز ملفات js من غير [[node_modules]]: [[dir /s /b *.js | findstr /v /i "\node_modules\"]]. الناتج لسه فيه [[node_modules\x\i.js]]. ليه؟ صلّحه.`, done: R`[[\]] في [[findstr]] حرف هروب حتى مع [[/l]]، فـ [[\n]] بقت حرف [[n]] والنمط مطابقش. الصح [[findstr /v /i /c:"\\node_modules\\"]] (أو [[findstr /v /i "node_modules"]])، والناتج بقى ٣ ملفات: [[index.js]] و [[src\app.js]] و [[src\utils\date.js]].`, sol: R`~~~cmd
dir /s /b *.js | findstr /v /i "\node_modules\"
~~~

~~~text الناتج (البايظ)
C:\lab\index.js
C:\lab\node_modules\x\i.js
C:\lab\src\app.js
C:\lab\src\utils\date.js
~~~

[[findstr]] بيعتبر [[\]] حرف هروب: [[\n]] بقت حرف [[n]] عادي، و [[\"]] آخر النمط بقت حاجة تانية، فالنمط مطابقش ولا سطر فـ [[/v]] مشالش حاجة. الصح تضاعف الـ [[\]] وتحط [[/c:]] عشان النص كله يبقى نمط واحد:

~~~cmd
dir /s /b *.js | findstr /v /i /c:"\\node_modules\\"
~~~

~~~text الناتج
C:\lab\index.js
C:\lab\src\app.js
C:\lab\src\utils\date.js
~~~

والـ [[\\]] حوالين الاسم بتمنع إنه يشيل ملف اسمه مثلًا [[my_node_modules_notes.js]] بالغلط.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** عدّ ملفات فولدر بكل اللي جواه بطريقتين: [[dir /s /b /a-d | find /c /v ""]] وآخر سطر [[File(s)]] في [[dir /s /a-d /-c]]. لازم يطلعوا نفس الرقم؟`, done: R`في فولدر التجربة الاتنين طلعوا 10 (والتاني قال [[10 File(s) 6241 bytes]] كمان). و [[/-c]] شال الفواصل: [[5000]] بدل [[5,000]]. لو الرقمين اختلفوا عندك يبقى نسيت [[/a]] في واحد منهم (المخفي).`, sol: R`~~~cmd
dir /s /b /a-d | find /c /v ""
dir /s /a-d /-c | findstr /c:"File(s)"
~~~

~~~text الناتج
10
               5 File(s)             74 bytes
               2 File(s)           4610 bytes
               1 File(s)              4 bytes
               1 File(s)              6 bytes
               1 File(s)              6 bytes
              10 File(s)           4700 bytes
~~~

الرقمين واحد: 10. الطريقة الأولى بتعد سطور ([[find /c /v ""]] = «عدّ السطور اللي مش فيها ولا حاجة»، يعني كلها)، والتانية آخر سطر [[File(s)]] هو المجموع، والسطور اللي قبله مجموع كل فولدر لوحده. و [[/-c]] شال فاصلة الآلاف ([[4700]] مش [[4,700]]) فالرقم ينفع في [[set /a]]. لازم الاتنين فيهم [[/a]] أو الاتنين من غيرها، وإلا [[.env]] المخفي هيفرّق رقم.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[dir /?]] لاقي الـ switch اللي بيطبع الاسم القصير (8.3) لكل ملف، وشغّله على [[page.html]]. ده بيفسّر إيه في [[dir /b *.htm]]؟`, done: R`[[/x]] طبع [[PAGE~1.HTM]] جنب [[page.html]]. عشان كده [[dir /b *.htm]] طبع [[page.htm]] و [[page.html]] الاتنين: الاسم القصير بيخلص بـ [[.HTM]]. نفس الفخ بتاع [[del *.htm]] في درس «del *.htm بيمسح .html كمان».`, sol: R`~~~cmd
dir /x page.html
dir /b *.htm
~~~

~~~text الناتج
 Directory of C:\lab

12/23/2026  03:30 AM                13 PAGE~1.HTM   page.html
               1 File(s)             13 bytes
page.htm
page.html
~~~

الـ switch هو [[/x]]: بيطبع الاسم القصير 8.3 قبل الاسم الطويل. [[page.html]] اسمه القصير [[PAGE~1.HTM]]، والـ wildcard في CMD بيطابق على الاسمين، فـ [[*.htm]] مسك [[page.html]] كمان. نفس الفخ بيخلي [[del *.htm]] يمسح ملفات [[.html]].` },
            { lvl: 'تحدي', t: R`**ابني:** [[inv.bat]] بيكتب تقرير [[report.txt]] لفولدر: عدد كل الملفات بالفولدرات الفرعية، والملفات المخفية بأساميها، وملفات [[logs]] الأكبر الأول. بـ [[>]] أول مرة و [[>>]] بعدها.`, done: R`التقرير ٧ سطور: [[== files (recursive):]] وتحته [[10]]، و [[== hidden:]] وتحته [[.env]]، و [[== logs biggest first:]] وتحته [[big.log]] ثم [[small.log]]. وتشغيله مرتين بيطلّع نفس الـ ٧ سطور مش ١٤ (لأن أول سطر بـ [[>]]).`, sol: R`السكربت بياخد الفولدر argument، وبيكتب التقرير جنبه هو (مش جوه الفولدر، عشان التقرير والسكربت نفسهم مايتعدّوش):

~~~bat inv.bat
@echo off
rem inv.bat "folder": report.txt next to the script, about the folder
if "%~1"=="" (echo usage: inv.bat "folder" & exit /b 2)
pushd "%~1" || exit /b 1
set "OUT=%~dp0report.txt"
echo == files (recursive):> "%OUT%"
dir /s /b /a-d | find /c /v "" >> "%OUT%"
echo == hidden:>> "%OUT%"
dir /b /ah >> "%OUT%"
echo == logs biggest first:>> "%OUT%"
dir /b /o-s logs >> "%OUT%"
popd
type "%OUT%"
~~~

~~~cmd
tools\inv.bat lab
tools\inv.bat lab
type tools\report.txt | find /c /v ""
~~~

~~~text الناتج (التشغيلة التانية وعدد السطور)
== files (recursive):
10
== hidden:
.env
== logs biggest first:
big.log
small.log
7
~~~

غلطة حصلت فعلًا: أول نسخة كانت جوه الفولدر نفسه وبتكتب [[report.txt]] جنبه، فالعدد طلع **12**: السكربت والتقرير اتعدّوا. الحل إن التقرير يتكتب برّه الفولدر اللي بنعدّه. و [[>]] في أول سطر بيمسح القديم، عشان كده التشغيلة التانية ٧ سطور مش ١٤.` },
          ],
          deep: {
            why: R`قبل ما تنسخ أو تمسح أو تشغّل حاجة لازم تعرف الفولدر فيه إيه، وأحجام الملفات، وإيه اتعدل آخر حاجة. زي ls في bash.`,
            how: R`[[dir]] بيعرض كل الملفات. [[dir /w]] عرض عريض (أسامي بس). [[dir /b]] bare output أسامي بس (مفيد في السكربتات). [[dir /a]] بيعرض الملفات المخفية.

[[dir /s]] recursive (جوه الفولدرات الفرعية كمان). [[dir /o:d]] مرتب بالتاريخ. [[dir /o:-s]] مرتب بالحجم من الأكبر.

[[dir *.log]] الملفات اللي بتنتهي بـ .log.

النتيجة: بيعرض التاريخ والوقت، والحجم (أو [[<DIR>]] لو فولدر)، والاسم. وفي الآخر المساحة الكلية.`,
            when: "مشاهدة محتوى الفولدر. إيجاد ملف بامتداد معين.",
            mistakes: "[[dir]] بيطبع header وfooter ومش مفيد في الـ piping للـ scripts. استخدم [[dir /b]] للأسامي بس."
          },
          teach: R`## الفكرة

[[dir]] (من directory) بيعرض اللي جوه فولدر. هنجربه على فولدر صغير فيه [[index.js]] و [[package.json]] وفولدر [[src]] (جواه ملفات js تانية)، وملف [[.env]] متخبّي. اتجرب في CMD على ويندوز 11، والمسار الطويل مكتوب [[C:\lab]].

---

## ١. [[dir]] لوحده

~~~cmd
dir
~~~

~~~text الناتج (اتشغّل فعلًا)
 Volume in drive C has no label.
 Volume Serial Number is 1A2B-3C4D

 Directory of C:\lab

12/23/2026  11:19 AM    <DIR>          .
12/23/2026  11:20 AM    <DIR>          ..
12/23/2026  11:20 AM                16 index.js
12/23/2026  11:19 AM                 4 package.json
12/23/2026  11:19 AM    <DIR>          src
               2 File(s)             20 bytes
               3 Dir(s)  62,893,637,632 bytes free
~~~

### نقرا الناتج

| الجزء | معناه |
|---|---|
| [[Volume in drive C]] و [[Serial Number]] | اسم الدرايف ورقمه، ملهومش لازمة غالبًا |
| [[Directory of C:\lab]] | الفولدر اللي بنعرضه |
| التاريخ والوقت | آخر تعديل للملف |
| [[<DIR>]] | ده فولدر مش ملف |
| رقم زي [[16]] | حجم الملف بالـ byte (حرف إنجليزي تقريبًا = byte) |
| [[.]] و [[..]] | الفولدر نفسه واللي فوقه، موجودين في كل فولدر |
| [[2 File(s) 20 bytes]] | عدد الملفات ومجموع أحجامهم |
| [[3 Dir(s) ... bytes free]] | عدد الفولدرات (ومعاهم [[.]] و [[..]])، والمساحة الفاضية على الدرايف كله |

ليه [[index.js]] حجمه 16 وهو فيه [[console.log(1)]] بس (14 حرف)؟ لأن آخر السطر في ويندوز حرفين مستخبيين: [[\r\n]] (CR و LF).

و [[.env]] مش ظاهر، لأنه متعلّم «مخفي».

---

## ٢. [[dir /a]]: حتى المخفي

[[/a]] من attributes، يعني «اعرض بكل الـ attributes» ومنها المخفي:

~~~text الناتج (الجزء المهم، اتشغّل فعلًا)
12/23/2026  11:19 AM                10 .env
12/23/2026  11:20 AM                16 index.js
12/23/2026  11:19 AM                 4 package.json
12/23/2026  11:19 AM    <DIR>          src
               3 File(s)             30 bytes
~~~

ظهر [[.env]]، والعدد بقى 3 ملفات. وتقدر تحدد: [[/ah]] المخفي بس، و [[/ad]] الفولدرات بس.

---

## ٣. [[dir /s /b *.js]]: كل ملفات js في كل مكان

السطر ده ٣ حاجات:

- [[*.js]] wildcard: النجمة [[*]] معناها «أي حروف»، فده أي اسم بيخلص بـ [[.js]].
- [[/s]] (من subdirectories): دوّر في الفولدر ده وكل الفولدرات اللي جواه.
- [[/b]] (من bare): الأسامي بس، من غير هيدر ولا تواريخ ولا ملخص. ومع [[/s]] بيطبع المسار الكامل.

~~~cmd
dir /s /b *.js
~~~

~~~text الناتج (اتشغّل فعلًا)
C:\lab\index.js
C:\lab\src\app.js
C:\lab\src\utils\date.js
~~~

سطر لكل ملف ومفيش أي زيادة، فده الشكل اللي ينفع تبعته لأمر تاني بـ [[|]] أو تحفظه في ملف. من غير [[/b]] كان هيطبع هيدر وملخص لكل فولدر لوحده.

---

## ٤. [[dir /o-d]]: رتّب بالتاريخ

[[/o]] من order (رتّب)، والحرف اللي بعدها هو الترتيب على إيه:

| الحرف | يرتّب على |
|---|---|
| [[n]] | الاسم (name) بالترتيب الأبجدي من A لـ Z |
| [[d]] | تاريخ ووقت آخر تعديل (date)، الأقدم الأول |
| [[s]] | الحجم بالبايت (size)، الأصغر الأول |
| [[e]] | الامتداد (extension)، فملفات [[.js]] كلها تيجي جنب بعض |
| [[g]] | الفولدرات الأول (group) |

والشرطة [[-]] قبل الحرف بتعكس، فـ [[/o-d]] الأحدث الأول، و [[/o-s]] الأكبر الأول:

~~~cmd
dir /b /o-s
~~~

~~~text الناتج (اتشغّل فعلًا)
index.js
package.json
src
~~~

[[index.js]] (16 byte) قبل [[package.json]] (4 byte)، والفولدر في الآخر لأن حجمه بيتحسب صفر.

---

## ٥. لو مفيش حاجة

~~~cmd
dir *.xyz
~~~

~~~text الناتج (اتشغّل فعلًا)
 Directory of C:\lab

File Not Found
~~~

ومعاه [[errorlevel]] بـ 1، فـ [[dir *.xyz && echo found]] مش هتطبع found.

---

### switches تانية

اتجربت في فولدر معمل فيه [[fruits.txt]] (اتعمل من 10 أيام، واتعدّل من 5، واتفتح امبارح) وفولدر [[src]] فيه 3 ملفات:

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[dir /t]] | أنهي تاريخ يتعرض: [[/t:c]] الإنشاء، و [[/t:w]] آخر تعديل (الافتراضي)، و [[/t:a]] آخر فتح | نفس الملف طلع [[12/13/2026]] ثم [[12/18/2026]] ثم [[12/22/2026]]. ومع [[/o:d]] الترتيب بيمشي على التاريخ اللي [[/t]] اختاره |
| [[dir /w]] | عرض عريض: الأسامي بس جنب بعض | [[dir /w src]] حط النقطتين والـ 3 ملفات في سطر واحد، والفولدرات بين قوسين مربعين، وتحتهم سطري العدد زي العادي |
| [[dir /x]] | الاسم القصير (8.3) جنب الاسم الطويل | [[a long name.txt]] طلع جنبه [[ALONGN~1.TXT]]. لو الأسامي القصيرة مقفولة على الدرايف، العمود ده بيبقى فاضي |
| [[dir /q]] | صاحب الملف (owner) | طلع [[LAB-PC\ali]] قبل اسم الملف |
| [[dir /r]] | الـ alternate data streams: بيانات مستخبية جوه ملف على NTFS | بعد [[echo secret> fruits.txt:note.txt]] الحجم فضل 34 bytes في [[dir]] العادي، و [[dir /r]] طلع تحته سطر [[fruits.txt:note.txt:$DATA]] بـ 9 bytes |
| [[dir /p]] | يقف بعد كل شاشة ويستنى زرار | من الوثائق: بيبان بس في نافذة حقيقية والملفات أكتر من طول الشاشة، واستخدام [[dir \| more]] بيعمل نفس الحكاية |

[[dir /r]] مهم للأمان: ملف شكله صغير ممكن يكون شايل بيانات في stream مش باينة في الـ Explorer.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| اللي في الفولدر | [[dir]] |
| حتى المخفي | [[dir /a]] |
| أسامي بس | [[dir /b]] |
| كل الفولدرات اللي جوه | [[dir /s]] |
| نوع معين | [[dir *.js]] |
| الأحدث الأول | [[dir /o-d]] |
| الأكبر الأول | [[dir /o-s]] |

والـ options بتتجمع بأي ترتيب: [[dir /s /b *.js]] زي [[dir *.js /b /s]]. المقابل في bash: [[ls -la]] و [[find . -name "*.js"]].`,
          lines: [
            R`بيعرض الملفات والفولدرات اللي في الفولدر الحالي: تاريخ ووقت آخر تعديل، و [[<DIR>]] قدام الفولدرات، والحجم بالبايت قدام الملفات، وفي الآخر عددهم والمساحة الفاضية على الدرايف. الملفات المخفية وملفات السيستم مش بتظهر هنا.`,
            R`[[/a]] (attributes) من غير حرف بعدها معناها «كل حاجة»: بيظهر المخفي (زي فولدر [[.git]]) وملفات السيستم كمان، ومعاهم [[.]] و [[..]]. ولو عايز المخفي بس اكتب [[dir /a:h]].`,
            R`[[/s]] بيدخل كل الفولدرات الفرعية، و [[/b]] (bare) بيشيل التاريخ والحجم والهيدر ويطبع سطر لكل ملف، ومع [[/s]] السطر بيبقى المسار الكامل، فينفع تبعته لـ [[findstr]] أو لملف. خد بالك: في مشروع فيه [[node_modules]] هيطلع آلاف السطور.`,
            R`[[/o]] من order يعني «رتّب»، و [[d]] على التاريخ، والشرطة قبلها بتعكس الترتيب فالأحدث يطلع الأول. مفيدة لما تدوّر على آخر ملف اتعمل أو اتعدّل، زي آخر لوج أو آخر حاجة نزلت في Downloads.`,
          ],
          sol: R`في فولدر المشروع: [[dir /s /b *.json]]. هيطبع مسارات كاملة، كل واحد في سطر، زي [[C:\lab\app\package.json]] و [[C:\lab\app\tsconfig.json]]، من غير التاريخ والحجم والملخص اللي في الآخر، لأن [[/b]] بيشيل كل ده.

لو فيه node_modules هتلاقي مئات الملفات منه، فلترهم: [[dir /s /b *.json | findstr /v /i /c:"node_modules"]]. ولو طلع [[File Not Found]] يبقى مفيش ملفات json في الفولدر ده واللي تحته، اتأكد بـ [[cd]] إنك في فولدر المشروع.`
        },
        {
          cmd: "tree",
          ref: [{ t: "Microsoft Learn: tree", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tree" }],
          title: "شجرة الفولدرات",
          desc: R`[[tree]] بيرسم شجرة الفولدرات اللي جوه الفولدر الحالي، كل مستوى بمسافة وخطوط، فتشوف هيكل المشروع كله مرة واحدة. من غير إضافات بيعرض الفولدرات بس.

[[/f]] بيعرض الملفات كمان تحت كل فولدر، و [[lab]] بعده اسم الفولدر اللي عايز شجرته بدل الحالي. وفيه [[/a]] بيرسم بحروف عادية زي [[+---]] بدل الخطوط، مفيد لو هتحفظ الناتج في ملف: [[tree /f /a > structure.txt]].

نفس فكرة أمر [[tree]] في لينكس (اللي محتاج تسطّبه هناك)، بس هنا موجود في كل ويندوز. ومفيش option يستثني فولدرات، فمتشغّلهوش بـ [[/f]] على مشروع فيه node_modules أو .git، هيطبع عشرات الآلاف من السطور. ولو حصل، Ctrl+C يوقفه.`,
          example: R`tree
tree /f lab`,
          try: "اعرض شجرة lab بالملفات.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[tree nofolder && echo AND || echo OR]] على فولدر مش موجود. هيطبع إيه؟`, done: R`طبع الهيدر و [[Invalid path - \...\NOFOLDER]] و [[No subfolders exist]]، وبعدين **[[AND]]**: [[tree]] بيخرج بكود 0 حتى لو المسار غلط (وحتى مع [[tree /x]] اللي طلّعت [[Invalid switch - /x]]). فاتأكد بـ [[if exist "path\"]] قبله.`, sol: R`~~~cmd
tree nofolder && echo AND || echo OR
tree /x && echo AND || echo OR
~~~

~~~text الناتج
Folder PATH listing
Volume serial number is 1A2B-3C4D
C:\lab\NOFOLDER
Invalid path - \LAB\NOFOLDER
No subfolders exist

AND
Invalid switch - /x
AND
~~~

[[tree]] بيطبع رسالة الخطأ بس **بيخرج بكود 0**، فـ [[&&]] اشتغلت في الحالتين. يعني مينفعش تعتمد على كود خروجه. اتأكد بنفسك قبله:

~~~cmd
if not exist "nofolder\" (echo no such folder & exit /b 1)
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** في فولدر التجربة (فيه [[node_modules]]): عدّ سطور [[tree /f /a]] بـ [[| find /c /v ""]]، وبعدين [[tree /f /a src]]. وقارن [[tree]] من غير [[/f]] بـ [[dir /s /b /ad]].`, done: R`[[tree /f /a]] = 22 سطر، و [[src]] لوحده شجرة صغيرة ([[app.js]] و [[utils\date.js]]). و [[dir /s /b /ad]] طبع نفس الفولدرات الخمسة بمسارات كاملة: [[tree]] للعين، و [[dir /s /b /ad]] للسكربت.`, sol: R`~~~cmd
tree /f /a | find /c /v ""
tree /f /a src
tree
dir /s /b /ad
~~~

~~~text الناتج
22
Folder PATH listing
Volume serial number is 1A2B-3C4D
C:\lab\SRC
|   app.js
|
\---utils
        date.js

Folder PATH listing
Volume serial number is 1A2B-3C4D
C:.
├───logs
├───node_modules
│   └───x
└───src
    └───utils
C:\lab\logs
C:\lab\node_modules
C:\lab\src
C:\lab\node_modules\x
C:\lab\src\utils
~~~

- [[tree /f /a]] على الفولدر كله = 22 سطر، وجزء كبير منهم [[node_modules]] (في مشروع حقيقي بيبقى آلاف).
- [[tree /f /a src]]: شجرة الفولدر ده بس.
- [[tree]] من غير [[/f]] و [[dir /s /b /ad]] فيهم نفس الخمس فولدرات: [[tree]] بيرسمهم للعين، و [[dir]] بيطبع مسار كامل في كل سطر، وده اللي ينفع تمرّره لـ [[findstr]] أو [[for /f]].` },
            { lvl: 'تطبيق', t: R`**ابني:** [[docs\structure.txt]] لـ README فيه شجرة [[src]] بس بحروف عادية، وافتحه في Notepad.`, done: R`[[tree /f /a src > docs\structure.txt]] و الملف فيه [[+---]] و [[\---]] و [[|]] من غير رموز غريبة، ومفيهوش ولا سطر من [[node_modules]].`, sol: R`~~~cmd
mkdir docs
tree /f /a src > docs\structure.txt
type docs\structure.txt
findstr /i node_modules docs\structure.txt || echo no node_modules lines
notepad docs\structure.txt
~~~

~~~text الناتج
Folder PATH listing
Volume serial number is 1A2B-3C4D
C:\lab\SRC
|   app.js
|
\---utils
        date.js

no node_modules lines
~~~

[[/a]] هو المهم هنا: من غيره الخطوط بتتكتب بحروف الـ console القديمة ([[├───]])، وفي ملف بتبان رموز غريبة في Notepad و GitHub. مع [[/a]] الخطوط [[+---]] و [[\---]] و [[|]]، حروف عادية بتتقري في أي مكان. ولو هتحطه في README حطه جوه بلوك كود عشان المسافات متتلمّش.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** [[tree /?]] فيه كام switch؟ وإيه الطريقة اللي تطلّع بيها شجرة من غير [[node_modules]] لو مفيش switch يستثني؟`, done: R`اتنين بس: [[/F]] و [[/A]]. فالحل تشغّل [[tree]] على الفولدرات اللي تهمك واحد واحد ([[tree /f /a src]] و [[tree /f /a docs]]) وتجمعهم بـ [[>>]]، أو [[dir /s /b | findstr /v /i "node_modules"]] لو المسارات تكفي.`, sol: R`~~~cmd
tree /?
~~~

~~~text الناتج
Graphically displays the folder structure of a drive or path.

TREE [drive:][path] [/F] [/A]

   /F   Display the names of the files in each folder.
   /A   Use ASCII instead of extended characters.
~~~

اتنين بس: [[/F]] و [[/A]]، ومفيش استثنا. فالحل تختار انت الفولدرات:

~~~cmd
> structure.txt tree /f /a src
>> structure.txt tree /f /a docs
~~~

أو لو المسارات الكاملة تكفي: [[dir /s /b | findstr /v /i /c:"\\node_modules\\" /c:"\\.git\\"]]. ده نمط هتشوفه كتير: لما الأداة معندهاش الخيار، فلتر ناتجها بأداة تانية.` },
          ],
          deep: {
            why: R`عايز تشرح لحد هيكل مشروعك، أو تحطه في README، أو تتأكد إن سكربت عمل الفولدرات صح. tree بيوريك كل ده في صورة واحدة بدل ما تدخل فولدر فولدر.`,
            how: R`[[tree]] لوحدها بترسم الفولدرات بس تحت المكان اللي انت فيه، و [[tree path]] تحت أي مسار تاني. [[/f]] بتضيف الملفات تحت كل فولدر.

[[/a]] بترسم الخطوط بحروف ASCII عادية ([[+---]] و [[\---]] و [[|]]) بدل حروف الرسم. استخدمها لما تحفظ الناتج في ملف ([[tree /f /a > tree.txt]]) أو تلصقه في README، لأن حروف الرسم ممكن تطلع رموز غريبة في محرر تاني أو encoding تاني.

مش محتاج تسطّبه، موجود في كل ويندوز. ومفيهوش option يستثني فولدر زي [[node_modules]]، فلو المشروع كبير شغّله على [[src]] بس. والمسار في أول الشجرة بيتطبع بحروف كابيتال، وده عادي.`,
            when: "شرح هيكل مشروع. التأكد من إن الفولدرات اتعملت صح.",
            mistakes: "tree على فولدر كبير فيه node_modules أو .git بيطبع آلاف السطور. محدودش بـ /f."
          },
          teach: R`## الفكرة

[[tree]] بيرسم الفولدرات اللي جوه فولدر على شكل شجرة. هنجربه على فولدر فيه [[.env]] و [[index.js]] وفولدر [[app]] جواه [[logs]] و [[public]] و [[src\components]]. اتجرب في CMD على ويندوز 11.

---

## ١. [[tree]] لوحده

~~~cmd
tree
~~~

~~~text الناتج (اتشغّل فعلًا)
Folder PATH listing
Volume serial number is 1A2B-3C4D
C:.
└───app
    ├───logs
    ├───public
    └───src
        └───components
~~~

- أول سطرين هيدر ثابت: [[Folder PATH listing]] ورقم الدرايف.
- [[C:.]] معناها «الفولدر الحالي على درايف C» (النقطة = هنا).
- [[├───]] فرع وفيه إخوات تحته، و [[└───]] آخر فرع في المستوى ده. وكل مستوى جوه بيتزق ٤ مسافات لليمين.
- الملفات **مش ظاهرة**: [[.env]] و [[index.js]] موجودين بس [[tree]] لوحده بيعرض الفولدرات بس.

---

## ٢. [[tree /f]]: بالملفات

[[/f]] من files:

~~~cmd
tree /f
~~~

~~~text الناتج (اتشغّل فعلًا)
Folder PATH listing
Volume serial number is 1A2B-3C4D
C:.
│   .env
│   index.js
│
└───app
    ├───logs
    ├───public
    └───src
        └───components
~~~

الملفات بتظهر فوق الفولدرات في كل مستوى، وقدامها [[│]] (الخط الرأسي) لو فيه فولدرات لسه جاية تحتها.

و [[tree /f lab]] في المثال نفس الحكاية، بس بيرسم فولدر [[lab]] بدل الفولدر الحالي، فالسطر التالت بيبقى المسار الكامل لـ lab بدل [[C:.]]، ومكتوب كله حروف كابيتال (عندي طلع [[C:\USERS\ALI\...\LAB]]).

---

## ٣. [[tree /f /a]]: بحروف عادية

الخطوط دي حروف خاصة، ولو حفظت الناتج في ملف أو فتحته في برنامج بترميز تاني ممكن تطلع رموز غريبة. [[/a]] (من ASCII) بيرسم بحروف الكيبورد العادية:

~~~cmd
tree /f /a
~~~

~~~text الناتج (اتشغّل فعلًا)
Folder PATH listing
Volume serial number is 1A2B-3C4D
C:.
|   .env
|   index.js
|
\---app
    +---logs
    +---public
    \---src
        \---components
~~~

[[+---]] مكان [[├───]]، و [[\---]] مكان [[└───]]، و [[|]] مكان [[│]]. وعشان تحطه في README: [[tree /f /a > structure.txt]].

---

## الخلاصة

| اكتب | بيعرض |
|---|---|
| [[tree]] | فولدرات الفولدر الحالي بس |
| [[tree /f]] | الفولدرات والملفات |
| [[tree /f lab]] | شجرة فولدر lab |
| [[tree /f /a]] | نفس الشجرة بحروف عادية (للملفات) |

[[tree]] مفيهوش option يستثني فولدر، فعلى مشروع فيه node_modules هيطبع آلاف السطور، و Ctrl+C يوقفه.`,
          lines: [
            R`بيرسم الفولدرات اللي تحت الفولدر الحالي بكل مستوياتها كشجرة بخطوط. الفولدرات بس من غير ملفات، فبيبقى مقروء حتى في مشروع كبير. والسطرين اللي فوق ([[Folder PATH listing]] ورقم الـ volume) هيدر مش جزء من الشجرة.`,
            R`[[lab]] هنا اسم فولدر جوه الحالي (ينفع أي مسار)، فالشجرة بتبدأ منه هو. و [[/f]] (files) بتضيف الملفات تحت كل فولدر. ولو هتحفظ الناتج في ملف ضيف [[/a]] عشان الخطوط تترسم بحروف عادية زي [[+---]] بدل رموز ممكن تتلخبط.`,
          ],
          sol: R`[[tree /f lab]] بيطبع في الأول سطر [[Folder PATH listing]] (ولو الدرايف ليه اسم: [[Folder PATH listing for volume اسمه]])، وبعده [[Volume serial number is ...]]، ومسار lab بحروف كابيتال كله، وبعدين الشجرة: الملفات تحت كل فولدر بمسافة، والفولدرات الفرعية بخطوط زي [[├───src]] و [[└───public]].

من غير [[/f]] هتشوف الفولدرات بس، وده أكتر غلطة بتخلي الناس تفتكر إن الملفات مش موجودة. ولو الخطوط طلعت رموز غريبة (بيحصل مع بعض صفحات الترميز) استخدم [[tree /f /a lab]] يرسمها بـ [[+---]] و [[\---]] العادية.`
        },
        {
          cmd: "cls",
          ref: [{ t: "Microsoft Learn: cls", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cls" }],
          title: "امسح الشاشة",
          desc: R`[[cls]] (من clear screen) بيمسح كل اللي على الشاشة ويرجّع الـ prompt لوحده فوق، زي [[clear]] في bash و PowerShell. مش بياخد أي إضافات، ومش بيمسح حاجة غير العرض: الأوامر اللي فاتت لسه بتتجاب بسهم فوق، والملفات زي ما هي.

مفيد قبل ما تبدأ حاجة جديدة عشان تقرا الناتج الجديد من غير لخبطة، وفي أول سكربتات الـ bat اللي بتعرض قايمة اختيارات. خلي بالك إن [[clear]] مش أمر في CMD، و Ctrl+L مش بيمسح الشاشة هنا عكس bash و PowerShell.`,
          example: "cls",
          try: "املأ الشاشة بـ [[dir]] كذا مرة، وبعدين [[cls]].",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[cls > ff.txt]]. الملف هيتعمل؟ وحجمه كام؟ والشاشة هتتمسح؟`, done: R`الشاشة متمسحتش، والملف اتعمل وحجمه [[1]] byte (جرّبته بـ [[for %F in (ff.txt) do @echo %~zF]])، والحرف ده form feed ([[\f]]): لما الناتج بيروح لملف [[cls]] بيكتب الحرف بدل ما يمسح.`, sol: R`~~~cmd
cls > ff.txt
for %F in (ff.txt) do @echo %~zF
~~~

~~~text الناتج
1
~~~

الشاشة متمسحتش، والملف اتعمل وحجمه byte واحد. [[cls]] مبيمسحش الشاشة بسحر: بيبعت للـ console أمر مسح، ولما الخرج متحوّل لملف بيكتب بداله حرف form feed (كود 12، [[\f]]) وده الحرف اللي الطابعات القديمة كانت بتفهمه «صفحة جديدة». و [[%~zF]] في [[for]] بيطبع حجم الملف بالبايت (من غير فواصل).` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** [[cls /?]] بيقول إيه؟ و [[cls /x]] بيطلّع إيه وبأي [[errorlevel]]؟ وهل [[cls]] برنامج على الديسك؟`, done: R`[[Clears the screen.]] و [[CLS]] بس (مفيش options)، و [[cls /x]] طلّع [[The syntax of the command is incorrect.]] و [[errorlevel]] = 1، و [[where cls]] قال [[INFO: Could not find files for the given pattern(s).]]: أمر داخلي في [[cmd.exe]].`, sol: R`~~~bat c2.bat
@echo off
cls /?
cls /x
echo errorlevel=%errorlevel%
where cls
echo errorlevel=%errorlevel%
~~~

~~~text الناتج
Clears the screen.

CLS
The syntax of the command is incorrect.
errorlevel=1
INFO: Could not find files for the given pattern(s).
errorlevel=1
~~~

[[cls]] ملوش options خالص، وأي حاجة بعده خطأ syntax بكود 1. و [[where]] مالقاهوش على الديسك لأنه أمر **داخلي** جوه [[cmd.exe]] نفسه (زي [[cd]] و [[dir]] و [[echo]])، عشان كده مينفعش تشغّله من PowerShell باسمه كبرنامج: لازم [[cmd /c cls]] (و PowerShell عنده [[Clear-Host]] أو [[cls]] alias ليه).` },
            { lvl: 'تطبيق', t: R`**ابني:** [[status.bat]] كل ما تشغّله يمسح الشاشة ويطبع ٣ سطور: الوقت، والفولدر اللي انت فيه، وعدد الملفات فيه.`, done: R`أوله [[@echo off]] ثم [[cls]] ثم [[echo time: %time%]] و [[echo here: %CD%]] و [[dir /b /a-d | find /c /v ""]]. لما تشغّله بعد [[dir]] كذا مرة الشاشة بتبقى ٣ سطور بس، والوقت بيتغيّر كل مرة.`, sol: R`~~~bat status.bat
@echo off
cls
echo time: %time%
echo here: %CD%
dir /b /a-d | find /c /v ""
~~~

~~~text الناتج
time:  3:31:05.42
here: C:\lab
8
~~~

- [[cls]] الأول عشان كل تشغيلة تبدأ على شاشة نضيفة، فتبان زي لوحة بتتحدّث.
- [[%time%]] قبل الساعة ١٠ الصبح بيبدأ بمسافة ([[ 3:31]])، ودي هتفرق لما تستخدمه في اسم ملف (درس «%time% فيه مسافة و %date% فيه /»).
- العدد [[8]] لأن فولدر التجربة ساعتها كان فيه السكربتات نفسها كمان؛ [[/a-d]] بيعد المخفي كمان.` },
          ],
          deep: {
            why: "تنضيف الشاشة. زي clear في bash. بيساعد لما الشاشة مليانة output قديم.",
            how: R`[[cls]] (clear screen) مالوش أي options: بيمسح كل اللي على الشاشة ويحط الـ prompt في أول سطر فوق. اللي بيتمسح هو **العرض** بس: الأوامر اللي اتنفذت نتايجها فضلت زي ما هي، والمتغيرات اللي عملتها بـ [[set]] لسه موجودة، والفولدر الحالي ما اتغيّرش، وسهم فوق لسه بيجيب الأوامر القديمة.

في PowerShell المقابل [[Clear-Host]] (و [[cls]] و [[clear]] أسامي تانية ليه هناك)، وفي bash [[clear]] أو Ctrl+L. وجوه ملف .bat ممكن تحطه في الأول عشان اللي بيشغّل السكربت يشوف ناتجه هو بس من غير الكلام القديم.`,
            when: "الشاشة مليانة. قبل ما تبدأ مهمة جديدة وعايز تشوف الـ output بوضوح.",
            mistakes: R`تكتب [[clear]] من عادة bash فيطلع «is not recognized». أو تفتكر cls بيمسح التاريخ أو بيلغي حاجة اتنفذت: هو بيمسح العرض بس.`
          },
          teach: R`## الفكرة

[[cls]] اختصار clear screen، يعني «امسح الشاشة». أمر من كلمة واحدة، فالشرح قصير.

---

## ١. بيعمل إيه بالظبط

~~~cmd
cls
~~~

مفيش ناتج: الشاشة بتفضى والـ prompt ([[C:\lab>]]) يرجع لوحده في أول سطر فوق. اللي بيتمسح هو **العرض بس**:

| بيتمسح | مش بيتمسح |
|---|---|
| الكلام اللي على الشاشة | تاريخ الأوامر (سهم فوق لسه بيجيبها) |
| | الملفات والفولدرات |
| | المتغيرات اللي عملتها بـ [[set]] |
| | الفولدر اللي انت واقف فيه |

---

## ٢. مش بياخد أي إضافات

جربته بـ option غلط:

~~~cmd
cls /x
~~~

~~~text الناتج (اتشغّل فعلًا)
The syntax of the command is incorrect.
~~~

وكمان [[where cls]] بيقول [[INFO: Could not find files for the given pattern(s).]]: يعني [[cls]] مش برنامج على الديسك، ده أمر جوه CMD نفسه (internal command)، زي [[cd]] و [[dir]] و [[echo]].

---

## ٣. [[clear]] مش موجود هنا

~~~cmd
clear
~~~

~~~text الناتج (اتشغّل فعلًا)
'clear' is not recognized as an internal or external command,
operable program or batch file.
~~~

الرسالة دي هتشوفها كتير: معناها إن CMD دوّر على الاسم في أوامره الداخلية (internal) وفي البرامج اللي على الـ PATH (external) وملقاهوش.

> معلومة جانبية اتجربت: لو ناتج [[cls]] اتوجّه لملف أو لبرنامج تاني بدل الشاشة، بيكتب حرف واحد مستخبي اسمه form feed ([[\f]]) بدل ما يمسح حاجة.

---

## الخلاصة

| الترمنال | امسح الشاشة |
|---|---|
| CMD | [[cls]] |
| PowerShell | [[cls]] أو [[clear]] أو [[Clear-Host]] |
| bash و zsh | [[clear]] أو Ctrl+L |

اتجرب: [[cls /x]] و [[clear]] و [[where cls]] في CMD على ويندوز 11.`,
          lines: [
            R`[[cls]] (clear screen) بيمسح كل اللي على الشاشة ويحط الـ prompt في أول سطر، زي [[clear]] في bash. بيمسح العرض بس: الأوامر اللي اتنفذت ونتايجها والمتغيرات والفولدر الحالي كلهم زي ما هم.`,
          ],
          sol: R`بعد [[dir]] كذا مرة الشاشة هتبقى مليانة، و [[cls]] بيمسحها كلها ويرجع الـ prompt لوحده في أول سطر فوق، من غير ما يطبع أي حاجة.

[[cls]] مش بيمسح تاريخ الأوامر، سهم فوق لسه بيجيب اللي كتبته. ولو كتبت [[clear]] في CMD هيقولك [[is not recognized as an internal or external command]]، لأن clear مش أمر CMD. و Ctrl+L في CMD مش بتمسح.`
        },
        {
          cmd: "رموز CMD",
          ref: [{ t: "Microsoft Learn: cmd", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd" }, { t: "Microsoft Learn: dir", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/dir" }],
          title: "كل رمز في CMD معناه إيه",
          desc: R`CMD قديم وفيه رموز معناها مختلف عن bash و PowerShell. دي كلها في مكان واحد (والرموز العامة في تاب «الرموز»):

[[%NAME%]] قيمة متغير: اسمه بين علامتين نسبة مئوية، زي [[$NAME]] في bash. ومتغيرات جاهزة زي [[%USERNAME%]] و [[%CD%]] (الفولدر الحالي) و [[%USERPROFILE%]] و [[%TEMP%]] و [[%date%]]. وجوه ملف bat، النسبة المئوية الحرفية بتتكتب [[%%]] (زي [[100%%]])، ومتغير اللوب [[%%f]].

[[^]] هو حرف الـ escape بتاع CMD (مش [[\]] زي bash، ومش الـ backtick زي PowerShell): [[^&]] و [[^>]] و [[^|]] بيطبعوا الرمز نفسه بدل ما يتفهم أمر. و [[^]] في آخر السطر معناها «الأمر مكمّل في السطر اللي تحت». و [[" "]] بتحمي المسافات والرموز: [[cd "C:\Program Files"]]، و [[set "MSG=Tom & Jerry"]] (علامات التنصيص حوالين الاسم والقيمة كلها عشان متدخلش في القيمة).

[[|]] pipe و [[>]] و [[>>]] و [[2>&1]] و [[nul]] للتوجيه (درس pipe وتوجيه)، و [[&&]] و [[||]] و [[&]] للربط (درس اربط أوامر). و [[*]] أي حروف و [[?]] حرف واحد في أسامي الملفات. و [[/]] قبل الـ options ([[dir /b]]) و [[\]] في المسارات. و [[@]] أول السطر في bat يخفي السطر ده بس، و [[REM]] أو [[::]] تعليق، و [[:name]] label (درس build.bat). وأشهر فخ: [[echo %MSG%]] لما القيمة فيها [[&]] بتتفك الأول وبعدين الـ [[&]] يتنفذ كأنه أمرين، فاطبعها بين علامات تنصيص.`,
          example: R`@echo off
echo %USERNAME% is in %CD%
set "MSG=Tom & Jerry"
echo "%MSG%"
echo Tom ^& Jerry
echo 5 ^> 3 and 100%% done
dir /b *.bat | find /c ".bat"
copy nothing.txt x.txt >nul 2>&1 && echo copied || echo copy failed
echo first part ^
second part`,
          try: R`احفظه symbols.bat وشغّله. وبعدين غيّر [[echo "%MSG%"]] لـ [[echo %MSG%]] وشوف الـ error. وجرّب في CMD مباشرة (مش في ملف) [[echo 100%%]].`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** جوه ملف [[.bat]]: [[echo 50% done]] و [[echo 50%% done]] و [[echo ^^ caret]] و [[echo [%NOPE%]]] و [[echo %NOPE%]]. اكتب الخمس سطور قبل ما تشغّل.`, done: R`[[50 done]] (الـ [[%]] الوحيدة اختفت) و [[50% done]] و [[^ caret]] و [[[]]] و [[ECHO is off.]] (لأن [[%NOPE%]] بقت فاضية فالسطر بقى [[echo]] لوحده). وعشان سطر فاضي فعلًا: [[echo(]].`, sol: R`~~~bat r1.bat
@echo off
echo 50% done
echo 50%% done
echo ^^ caret
echo [%NOPE%]
echo %NOPE%
echo(
echo end
~~~

~~~text الناتج
50 done
50% done
^ caret
[]
ECHO is off.

end
~~~

| السطر | ليه |
|---|---|
| [[50 done]] | جوه ملف [[%]] لوحدها بتبدأ اسم متغير، وملهاش قفلة فاتشالت |
| [[50% done]] | [[%%]] في الملف = [[%]] واحدة حرفيًا |
| [[^ caret]] | [[^^]] = [[^]] حرفيًا |
| [[[]]] | متغير مش متعرّف = فاضي جوه ملف (في النافذة كان هيتطبع [[%NOPE%]] زي ما هو) |
| [[ECHO is off.]] | السطر بقى [[echo]] لوحدها، وده بيطبع حالة echo |

و [[echo(]] هي الطريقة المضمونة لسطر فاضي (أأمن من [[echo.]] اللي بيدوّر على ملف اسمه [[echo]] الأول).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** ملف فيه [[set "P=a|b"]] ثم [[echo %P%]] ثم [[echo next line ran]]. شغّله من PowerShell بـ [[cmd /c .\p.bat; $LASTEXITCODE]]. السطر التالت اتطبع؟`, done: R`لأ: طبع [['b' is not recognized as an internal or external command]] والسكربت **وقف** و [[$LASTEXITCODE]] = 255: pipe لأمر مش موجود في batch بيقفل الملف كله. الإصلاح [[echo "%P%"]] أو [[setlocal enabledelayedexpansion]] و [[echo !P!]] (طبع [[a|b]] من غير تنصيص)، والسطر التالت اتطبع.`, sol: R`~~~bat p.bat (البايظ)
@echo off
set "P=a|b"
echo %P%
echo next line ran
~~~

~~~text الناتج (cmd /c .\p.bat; $LASTEXITCODE)
'b' is not recognized as an internal or external command,
operable program or batch file.
255
~~~

[[%P%]] بيتفك **قبل** ما السطر يتفهم، فالسطر بقى [[echo a|b]]: pipe لأمر اسمه [[b]]. ولأن الأمر مش موجود، cmd قفل الملف كله بكود 255 والسطر التالت متطبعش. الإصلاح:

~~~bat p.bat
@echo off
setlocal enabledelayedexpansion
set "P=a|b"
echo "%P%"
echo !P!
echo next line ran
~~~

~~~text الناتج
"a|b"
a|b
next line ran
~~~

التنصيص بيحمي الـ [[|]] بس بيتطبع معاه، و [[!P!]] بيتفك **بعد** ما السطر اتفهم، فالـ [[|]] بقى حرف عادي.` },
            { lvl: 'تطبيق', t: R`**أشكال:** اطبع بـ [[echo]] بوكس مقفول بالظبط: سطر [[+--------+]] وتحته [[| A & B  |]] وتحته [[+--------+]]، والخطوط الرأسية على نفس العمود.`, done: R`السطر الأوسط [[echo ^| A ^& B  ^|]] (بمسافتين قبل آخر [[^|]]): الـ [[^]] مش بتتطبع فمتعدّهاش في العرض. أول محاولة عندي بمسافة واحدة طلعت [[| A & B |]] أقصر بحرف.`, sol: R`~~~bat box.bat
@echo off
echo +--------+
echo ^| A ^& B  ^|
echo +--------+
~~~

~~~text الناتج
+--------+
| A & B  |
+--------+
~~~

البوكس عرضه ١٠: [[+]] و ٨ شرط و [[+]]. السطر الأوسط لازم يبقى ١٠ حروف **بعد** ما الـ [[^]] تتشال: [[|]] ثم [[ A & B  ]] (٨ حروف، بمسافتين في الآخر) ثم [[|]]. أول محاولة عندي كانت بمسافة واحدة:

~~~text الناتج (المحاولة الأولى)
| A & B |
~~~

أقصر بحرف. الدرس: الـ [[^]] بتاخد مكان في الكود ومش بتاخد مكان في الناتج، فعدّ الناتج مش الكود. ومن غير [[^]] قبل [[|]] كان cmd هيدوّر على أمر اسمه [[A]].` },
            { lvl: 'تطبيق', t: R`**مسألة:** زهر: [[set /a R=%RANDOM% %% 6 + 1]] جوه ملف. اطبع ٢٠ رمية في سطر واحد بـ [[for /l]]. (محتاج [[!R!]] و [[enabledelayedexpansion]] عشان الرقم يتغيّر كل لفة، ده في درس for و delayed expansion.)`, done: R`سطر فيه ٢٠ رقم كلهم من 1 لـ 6، زي [[2 6 5 3 4 6 6 4 1 6 5 6 3 1 2 1 3 6 5 3]]. لو كتبت [[%R%]] بدل [[!R!]] هتلاقي نفس الرقم ٢٠ مرة، ولو [[%]] واحدة بدل [[%%]] الحسبة بتبوظ.`, sol: R`~~~bat dice.bat
@echo off
setlocal enabledelayedexpansion
set "LINE="
for /l %%i in (1,1,20) do (
  set /a R=!RANDOM! %% 6 + 1
  set "LINE=!LINE! !R!"
)
echo !LINE:~1!
~~~

~~~text الناتج
5 3 4 5 4 3 4 5 1 5 4 5 4 6 1 3 2 6 5 4
~~~

- [[%RANDOM%]] رقم من 0 لـ 32767، و [[%% 6]] (في الملف) باقي القسمة على 6 = من 0 لـ 5، و [[+ 1]] يخليها من 1 لـ 6.
- جوه بلوك [[( )]] لازم [[!RANDOM!]] و [[!R!]] و [[!LINE!]]: النسخة بـ [[%]] بتتفك مرة واحدة قبل اللفة الأولى. جرّبت نسخة بـ [[%RANDOM%]] و ٥ لفات وطلعت [[5 5 5 5 5]].
- [[!LINE:~1!]] بيشيل أول مسافة (substring من الحرف رقم 1).` },
            { lvl: 'تحدي', t: R`**اشرحها:** اكتب لكل رمز من دول سطر: إمتى بيتفك (قبل التنفيذ ولا وقته) وإزاي تطبعه حرفيًا: [[%]] و [[&]] و [[|]] و [[>]] و [[^]] و [[!]] (مع delayed expansion).`, done: R`[[%NAME%]] بيتفك وقت قراية السطر، وحرفيًا [[%%]] في الملف. [[&]] و [[|]] و [[>]] بيتفهموا بعد فك المتغيرات، وحرفيًا [[^&]] و [[^|]] و [[^>]] أو جوه تنصيص. [[^]] حرفيًا [[^^]]. و [[!NAME!]] بيتفك وقت التنفيذ، والقيمة اللي فيها [[|]] مبتتفهمش pipe (عشان كده [[!P!]] طبع [[a|b]]).`, sol: R`إجابة نموذجية:

| الرمز | بيتفك إمتى | حرفيًا |
|---|---|---|
| [[%NAME%]] | وقت **قراية** السطر (أو البلوك كله)، قبل أي حاجة تانية | [[%%]] في ملف ([[%]] في النافذة غالبًا بتعدّي) |
| [[&]] | بعد فك المتغيرات: بيقسم السطر أوامر | [[^&]] أو جوه [[" "]] |
| [[|]] | بعد فك المتغيرات: pipe | [[^|]] أو جوه [[" "]] |
| [[>]] | بعد فك المتغيرات: توجيه لملف | [[^>]] أو جوه [[" "]] |
| [[^]] | وقت قراية السطر: بيهرّب اللي بعده | [[^^]] |
| [[!NAME!]] | وقت **تنفيذ** الأمر، بعد ما السطر اتقسم (مع [[enabledelayedexpansion]]) | [[^^!]] جوه الملف |

والفرق ده هو سر تمرين [[P=a|b]]: [[%P%]] اتفك قبل التقسيم فالـ [[|]] بقى pipe، و [[!P!]] اتفك بعده فبقى حرف. اتجرّب: [[echo ^^ caret]] طبع [[^ caret]]، و [[echo !P!]] طبع [[a|b]].` },
          ],
          deep: {
            why: R`أي سطر batch من النت فيه [[%~dp0]] و [[%%f]] و [[^]] و [[2>nul]] و [[&&]]. والرموز دي معناها في CMD مختلف عن bash و PowerShell، ونفس الرمز ([[%]]) معناه بيتغيّر بين الشاشة والملف. لو مش فاهمها، أي تعديل صغير بيبوّظ السكربت.`,
            how: R`النسبة المئوية: CMD بيبدّل [[%NAME%]] بالقيمة قبل ما ينفّذ السطر، كأنك كتبت القيمة بإيدك. عشان كده لو القيمة فيها [[&]] أو [[>]] بيتنفذوا. وده بيحصل للسطر كله أو للبلوك كله بين أقواس مرة واحدة، وده سبب مشكلة delayed expansion (درس for و delayed expansion).

متغير مش موجود: في الشاشة [[echo %NOPE%]] بيطبع [[%NOPE%]] زي ما هي، وجوه ملف bat بيتبدّل بفاضي: [[echo [%NOPE%]]] بتطبع [[[]]]، و [[echo %NOPE%]] لوحدها بتبقى [[echo]] من غير كلام فتطبع [[ECHO is off.]]. و [[%%]] في ملف بتبقى [[%]] واحدة، وفي الشاشة بتفضل اتنين.

متغيرات جاهزة مفيدة: [[%CD%]] الفولدر الحالي، و [[%~dp0]] فولدر السكربت (درس %~dp0)، و [[%DATE%]] و [[%TIME%]]، و [[%RANDOM%]] رقم عشوائي، و [[%ERRORLEVEL%]] نتيجة آخر أمر، و [[%COMPUTERNAME%]].

الـ caret [[^]]: قبل أي رمز خاص بيلغي معناه مرة واحدة. جوه علامات تنصيص الرموز أصلًا محمية فمش محتاجه. وفي آخر السطر بيكمّل الأمر: لازم يبقى آخر حرف من غير مسافة بعده. وجوه [[for /f]] على أمر بين [[' ']]، الرموز زي [[>]] و [[|]] لازم [[^]]: [[2^>nul]].

[[@]] أول السطر بيخفي السطر ده بس، و [[@echo off]] بيخفي السطر ده وكل اللي بعده. و [[REM]] أمر حقيقي (بيتنفذ ومش بيعمل حاجة)، و [[::]] في الحقيقة label مبيتنداش، أسرع بس ممكن يعمل error جوه بلوك بين أقواس، فجوه الأقواس استخدم REM.`,
            when: "كل ما تقرا أو تكتب ملف bat، وكل ما رسالة echo فيها رمز خاص تطلع غلط.",
            mistakes: R`[[echo %MSG%]] والقيمة فيها [[&]] أو [[|]]. أو [[set MSG = hi]] بمسافات حوالين [[=]] فالاسم يبقى [["MSG "]]. أو [[%f]] جوه ملف bat بدل [[%%f]]. أو [[100%]] في ملف bat فتختفي. أو [[::]] جوه بلوك if. أو مسافة بعد [[^]] في آخر السطر.`
          },
          teach: R`## الفكرة

المثال ملف [[symbols.bat]] صغير، كل سطر فيه رمز أو اتنين من رموز CMD. هنمشي عليه سطر سطر ونشوف كل سطر طبع إيه. اتشغّل على ويندوز 11 من فولدر فيه ٣ ملفات bat، واليوزر اسمه [[ali]] (المسار الطويل مكتوب [[C:\lab]]).

---

## ١. [[@echo off]]

~~~cmd
@echo off
~~~

من غير السطر ده، CMD بيطبع كل أمر في الملف قبل ما ينفّذه (الـ prompt والأمر)، فالناتج يبقى زحمة. فيه حاجتين:

- [[echo off]] بيقفل طباعة الأوامر من السطر اللي بعده.
- [[@]] أول أي سطر بتخفي السطر ده بالذات. فـ [[@]] هنا بتخفي [[echo off]] نفسه.

---

## ٢. [[%NAME%]]: قيمة متغير

~~~cmd
echo %USERNAME% is in %CD%
~~~

~~~text الناتج (اتشغّل فعلًا)
ali is in C:\lab
~~~

اسم المتغير بين علامتين [[%]]، و CMD **بيبدّله بقيمته قبل ما ينفّذ السطر**، كأنك كتبت القيمة بإيدك. [[USERNAME]] اسم اليوزر، و [[CD]] (من current directory) الفولدر الحالي.

---

## ٣. [[set "MSG=Tom & Jerry"]]

~~~cmd
set "MSG=Tom & Jerry"
~~~

[[set]] بيعمل متغير. و [[&]] في CMD معناها «وبعدين نفّذ أمر تاني»، فلازم نحميها. علامات التنصيص حوالين [[MSG=Tom & Jerry]] **كلها** (مش حوالين القيمة بس) بتعمل حاجتين: بتحمي [[&]]، ومش بتدخل في القيمة نفسها. فالقيمة [[Tom & Jerry]] من غير تنصيص.

ولو حطيت مسافات حوالين [[=]] ([[set MSG = hi]])، المسافة بتبقى جزء من الاسم والقيمة. جربتها و [[set MSG]] (بيعرض كل المتغيرات اللي اسمها بيبدأ بـ MSG) طبع:

~~~text الناتج
MSG=Tom & Jerry
MSG = hi
~~~

يعني بقى عندنا متغير تاني اسمه [[MSG ]] (بمسافة في آخره) وقيمته [[ hi]] (بمسافة في أولها)، و [[%MSG%]] لسه [[Tom & Jerry]].

---

## ٤. [[echo "%MSG%"]] و [[echo %MSG%]]

~~~cmd
echo "%MSG%"
~~~

~~~text الناتج (اتشغّل فعلًا)
"Tom & Jerry"
~~~

اتطبعت بعلامات التنصيص، لأن [[echo]] بيطبع كل حاجة بعده زي ما هي. طب ليه محتاجين التنصيص؟ جرب من غيرها:

~~~cmd
echo %MSG%
~~~

~~~text الناتج (اتشغّل فعلًا)
Tom
'Jerry' is not recognized as an internal or external command,
operable program or batch file.
~~~

اللي حصل خطوة بخطوة:

1. CMD بدّل [[%MSG%]] بالقيمة، فالسطر بقى [[echo Tom & Jerry]].
2. بعدها قرا السطر ولقى [[&]]، ففهمه أمرين: [[echo Tom]] و [[Jerry]].
3. طبع [[Tom]]، وبعدين حاول يشغّل برنامج اسمه [[Jerry]] ومالقاهوش.

---

## ٥. [[^]]: اطبع الرمز نفسه

~~~cmd
echo Tom ^& Jerry
echo 5 ^> 3 and 100%% done
~~~

~~~text الناتج (اتشغّل فعلًا)
Tom & Jerry
5 > 3 and 100% done
~~~

- [[^]] (اسمها caret) حرف الـ escape في CMD: الحرف اللي بعدها يتطبع زي ما هو ومعناه الخاص يتلغي. فـ [[^&]] تطبع [[&]]، و [[^>]] تطبع [[>]] بدل ما تعمل ملف اسمه 3.
- [[%%]] جوه ملف bat معناها [[%]] واحدة، لأن [[%]] لوحدها بتتفهم بداية اسم متغير.

> فرق مهم: [[%%]] بتبقى [[%]] **جوه ملف bat بس**. لما كتبت [[echo 100%%]] في الشاشة مباشرة طبع [[100%%]] زي ما هي.

---

## ٦. [[|]] و [[find /c]]

~~~cmd
dir /b *.bat | find /c ".bat"
~~~

~~~text الناتج (اتشغّل فعلًا)
3
~~~

بنفكه بالترتيب:

1. [[dir /b *.bat]] بيطبع أسامي ملفات bat، اسم في كل سطر ([[/b]] أسامي بس).
2. [[|]] (pipe) بتاخد الأسامي دي وتديها للأمر اللي بعدها بدل ما تطبعها.
3. [[find /c ".bat"]] بيدوّر على [[.bat]] في السطور اللي وصلته، و [[/c]] (من count) بيطبع عددها بس.

النتيجة 3 لأن الفولدر كان فيه ٣ ملفات bat.

---

## ٧. [[>nul 2>&1]] و [[&&]] و [[||]]

~~~cmd
copy nothing.txt x.txt >nul 2>&1 && echo copied || echo copy failed
~~~

~~~text الناتج (اتشغّل فعلًا)
copy failed
~~~

السطر ده ٣ أجزاء:

| الجزء | معناه |
|---|---|
| [[copy nothing.txt x.txt]] | انسخ ملف مش موجود، فهيفشل |
| [[>nul]] | الناتج العادي (رقمه 1) يروح [[nul]]، يعني يترمي |
| [[2>&1]] | الأخطاء (رقمها 2) تروح لنفس مكان الناتج العادي، يعني تترمي هي كمان |
| [[&& echo copied]] | اطبع copied **لو** النسخ نجح |
| [[|| echo copy failed]] | اطبع copy failed **لو** فشل |

فرسالة الخطأ الأصلية اختفت، وفضلت رسالتنا بس.

---

## ٨. [[^]] في آخر السطر

~~~cmd
echo first part ^
second part
~~~

~~~text الناتج (اتشغّل فعلًا)
first part second part
~~~

[[^]] لو جت **آخر حرف** في السطر، معناها «الأمر مكمّل في السطر اللي تحت». فالسطرين اتقروا أمر واحد. لو فيه مسافة بعد [[^]] مش هتشتغل.

---

## ٩. [[cmd.exe]] نفسه: الـ switches بتاعته

CMD برنامج زي أي برنامج ([[%COMSPEC%]] تحت)، وبتشغّل نسخة جديدة منه بـ [[cmd]] و switches. [[cmd /c]] (شغّل الأمر واقفل) و [[cmd /k]] (شغّل وسيب النافذة مفتوحة) اتشرحوا في درس [[cd]]. الباقي اتجرّب في CMD على ويندوز 11 من جوه ملف .bat:

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[cmd /q]] | اقفل الـ echo من الأول، كأن كل سكربت بيبدأ بـ [[@echo off]] | ملف [[noecho.bat]] فيه [[ver]] و [[echo done]] من غير [[@echo off]]: [[cmd /d /c .\noecho.bat]] طبع كل أمر قبل ناتجه ([[C:\lab>ver]] ...)، و [[cmd /d /q /c .\noecho.bat]] طبع الناتج بس |
| [[cmd /d]] | متشغّلش أوامر الـ AutoRun اللي في الريجستري | مفتاح AutoRun بيتحط في [[HKCU\Software\Microsoft\Command Processor]] وبيشتغل مع **كل** cmd، حتى اللي سكربتات بتفتحها. على جهاز التجربة [[reg query "HKCU\Software\Microsoft\Command Processor" /v AutoRun]] طلّع [[ERROR: The system was unable to find the specified registry key or value.]] يعني مفيش. [[/d]] بيحمي السكربت لو حد حط هناك [[cd]] أو [[cls]] (متجرّبش تعديل المفتاح: بيأثر على كل نوافذ الجهاز) |
| [[cmd /s]] | شيل أول وآخر علامة تنصيص من الأمر بعد [[/c]] دايمًا | [[cmd /d /c "my tools\t.bat"]] اشتغل ([[args=[]]]) لأن CMD بيسيب التنصيص لو هو اسم برنامج فيه مسافة. و [[cmd /d /s /c "my tools\t.bat"]] شال التنصيص فطلع [['my' is not recognized as an internal or external command]]. الشكل الآمن لما فيه تنصيص جوه الأمر: تنصيص زيادة حوالين كله، [[cmd /d /s /c ""my tools\t.bat" "a b""]] طبع [[args=["a b"]]] |
| [[cmd /u]] | ناتج الأوامر الداخلية (زي [[echo]] و [[dir]]) للملف أو الـ pipe يبقى Unicode (UTF-16) | [[cmd /d /c echo hi> a.txt]] عمل ملف 4 bytes، و [[cmd /d /u /c echo hi> u.txt]] عمل 8 bytes (كل حرف 2 byte). مفيد لما أسامي ملفات عربي بتتحول لـ [[?]] في ملف، بس برامج كتير مش بتقرا UTF-16 |
| [[cmd /e]] | [[/e:off]] اقفل «امتدادات CMD»، و [[/e:on]] (الافتراضي) شغّلها | [[cmd /d /e:off /c set /a 1+1]] طلّع [[The syntax of the command is incorrect.]] وكود 1، لأن [[set /a]] و [[if /i]] و [[for /f]] و [[pushd]] على مسار شبكة كلهم امتدادات. ومع [[/e:on]] طبع [[2]]. لو سكربت قديم بايظ بشكل غريب جرّبه بـ [[/e:on]] |
| [[cmd /v:on]] | شغّل الـ delayed expansion ([[!VAR!]]) للنافذة دي كلها | [[cmd /d /c "set x=1&set x=2&echo bang=!x!"]] طبع [[bang=!x!]] زي ما هي، ومع [[/v:on]] طبع [[bang=2]]. جوه السكربت الأحسن [[setlocal enabledelayedexpansion]] (درس [[for و delayed expansion]]) |
| [[cmd /f]] | [[/f:on]] بيشغّل إكمال أسامي بـ [[Ctrl+F]] و [[Ctrl+D]] | من الوثائق ([[cmd /?]]): ده من أيام ما الإكمال مكانش شغال بـ Tab. النهارده Tab شغال لوحده (تحت) |

## ١٠. متغيرات جاهزة في كل جهاز

| المتغير | فيه إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[%COMSPEC%]] | المسار الكامل لـ [[cmd.exe]] | [[C:\WINDOWS\system32\cmd.exe]]. سكربت عايز يفتح CMD جديد يكتب [[%COMSPEC% /c ...]] بدل ما يفترض المكان |
| [[%ProgramFiles%]] | فولدر البرامج 64-bit | [[C:\Program Files]]، و [[%ProgramFiles(x86)%]] = [[C:\Program Files (x86)]] للبرامج 32-bit. اكتبه بين تنصيص دايمًا عشان المسافة: [[cd /d "%ProgramFiles%"]] |
| [[%APPDATA%]] و [[%LOCALAPPDATA%]] | إعدادات البرامج بتاعة اليوزر | [[C:\Users\lab\AppData\Roaming]] و [[C:\Users\lab\AppData\Local]] (اسم اليوزر عندك هيختلف). Roaming بيتنقل مع حساب الدومين، و Local للجهاز ده بس (كاش وحاجات كبيرة) |
| [[%OS%]] و [[%PROCESSOR_ARCHITECTURE%]] | نوع النظام والمعالج | [[Windows_NT AMD64]]. على جهاز ARM بيطلع [[ARM64]]، فسكربت تسطيب بيختار الملف الصح بـ [[if "%PROCESSOR_ARCHITECTURE%"=="ARM64"]] |
| [[%RANDOM%]] | رقم عشوائي من 0 لـ 32767، جديد كل مرة | [[echo %RANDOM% %RANDOM%]] طبع [[20585 16813]]. لاسم ملف مؤقت: [[set "T=%TEMP%\job%RANDOM%.txt"]] |

## ١١. قصّ واستبدال جوه المتغير

على [[set "V=report-2026-12.csv"]]، السطر [[echo [%V:~0,6%] [%V:~-4%] [%V:~7,7%] [%V:.csv=.txt%] [%V:-=_%]]] طبع (اتشغّل فعلًا):

~~~text الناتج
[report] [.csv] [2026-12] [report-2026-12.txt] [report_2026_12.csv]
~~~

| الشكل | معناه |
|---|---|
| [[%V:~0,6%]] | جزء من المتغير: من الحرف رقم 0، و 6 حروف |
| [[%V:~-4%]] | آخر 4 حروف (السالب من الآخر) |
| [[%V:~7,7%]] | من الحرف 7، و 7 حروف: [[2026-12]] |
| [[%V:.csv=.txt%]] | استبدال جوه المتغير: كل [[.csv]] تبقى [[.txt]] |
| [[%V:-=_%]] | كل [[-]] تبقى [[_]]. والمتغير نفسه مبيتغيّرش: ده بيطلّع نسخة |

جوه [[for]] أو بلوك [[( )]] نفس الشكل بـ [[!V:~0,6!]] مع الـ delayed expansion.

## ١٢. أسامي محجوزة، وأسامي 8.3، والتنصيص

| الحاجة | معناها | جربته (اتشغّل فعلًا) |
|---|---|---|
| أسامي محجوزة: [[con]] و [[prn]] و [[aux]] و [[nul]] (و [[com1]] و [[lpt1]]) | أسامي أجهزة من أيام DOS، مش ملفات | [[md con]] طلّع [[The directory name is invalid.]]، و [[echo y> aux]] طلّع [[The system cannot find the file specified.]]، و [[echo hi > con]] طبع على الشاشة. أما [[aux.txt]] و [[nul.txt]] على ويندوز 11 اتعملوا ملفات عادي (وفي ويندوز 10 كانوا محجوزين برضه، من الوثائق)، فمتسمّيش ملفات بيهم عشان الجهاز التاني |
| الأسامي القصيرة 8.3 | كل ملف أو فولدر اسمه طويل ليه اسم قصير قديم 8 حروف ونقطة و 3 | [[dir /x C:\]] طلّع [[PROGRA~1     Program Files]] و [[PROGRA~2     Program Files (x86)]]. بتشوفها في مسارات قديمة ([[C:\PROGRA~1\...]]) وفي [[%~s1]]، وممكن تبقى مقفولة على درايفات تانية |
| علامات التنصيص والمسافات في المسارات | المسافة بتفصل الـ arguments، فأي مسار فيه مسافة لازم بين [[" "]] | [[cd C:\Program Files]] اشتغلت (cd لوحده بيستحمل المسافة)، بس [[dir /b C:\Program Files]] دوّر على حاجتين، [[C:\Program]] و [[Files]]، وطبع [[File Not Found]] مرتين. والقاعدة: التنصيص حوالين المسار كله [["C:\Program Files\x.txt"]]، و [[set "NAME=value"]] حوالين الاسم والقيمة مع بعض |

## ١٣. لوحة المفاتيح

| المفتاح | بيعمل إيه |
|---|---|
| إكمال الأسامي بـ Tab | اكتب أول حروف اسم ملف أو فولدر ودوس [[Tab]]: CMD بيكمّله، ولو فيه مسافة بيحطه بين تنصيص لوحده. [[Tab]] تاني يجيب الاسم اللي بعده، و [[Shift+Tab]] اللي قبله |
| [[Ctrl+C]] | يوقف الأمر اللي شغال. ولو في نص ملف .bat بيسأل [[Terminate batch job (Y/N)?]]: [[Y]] يوقف السكربت كله، و [[N]] يوقف الأمر ده بس ويكمّل |
| [[↑]] و [[F7]] | الأوامر اللي فاتت، و [[F7]] لستة بيهم (درس [[doskey]]) |

(الجدول ده من الاستخدام في نافذة CMD عادية، مش من سكربت: مفيش طريقة سكربت تدوس Tab.)

---

## الخلاصة

| الرمز | معناه في CMD |
|---|---|
| [[@]] | متطبعش السطر ده |
| [[%NAME%]] | قيمة متغير (بتتبدّل قبل التنفيذ) |
| [[%%]] | [[%]] واحدة جوه ملف bat |
| [[^]] | اطبع الرمز اللي بعدي، أو كمّل السطر |
| [["..."]] | احمي المسافات والرموز |
| [[&]] | نفّذ اللي بعدي كمان |
| [[&&]] و [[||]] | لو نجح، لو فشل |
| [[|]] و [[>]] و [[2>&1]] و [[nul]] | pipe وتوجيه (درس pipe وتوجيه) |

في bash الـ escape هو [[\]] وفي PowerShell الـ backtick، وفي CMD هو [[^]] بس.`,
          lines: [
            R`[[echo off]] بيقفل طباعة كل أمر قبل ما يتنفذ، و [[@]] في أول السطر بتخفي السطر ده نفسه. من غيرهم السكربت بيطبع [[C:\lab>echo ...]] قبل كل ناتج فالشاشة تتزحم. ده بيفرق في ملف .bat بس، مش لما تكتب الأوامر بإيدك.`,
            R`أي اسم بين علامتين [[%]] CMD بيحط مكانه قيمة المتغير قبل ما الأمر يشتغل: [[%USERNAME%]] اسم اليوزر، و [[%CD%]] الفولدر الحالي (CMD بيحسبه لوحده كل مرة). ولو المتغير مش موجود: في ملف .bat بيبقى فاضي، وفي الـ prompt بيتطبع زي ما هو بالـ [[%]].`,
            R`علامات التنصيص حوالين [[MSG=Tom & Jerry]] كلها مش حوالين القيمة بس، فالـ [[&]] بقى حرف عادي جوه القيمة، والتنصيص نفسه مش بيتحفظ. لو كتبت [[set MSG=Tom & Jerry]] من غير تنصيص، CMD هيعتبر [[&]] فاصل أوامر: يحفظ «Tom» ومعاها مسافة، ويحاول يشغّل أمر اسمه [[Jerry]] فيطلع [[is not recognized]].`,
            R`[[%MSG%]] بيتبدّل بالقيمة **قبل** ما CMD يقرا الرموز، فلو كتبت [[echo %MSG%]] الـ [[&]] هيرجع فاصل أوامر ونفس الـ error. التنصيص بيحمي اللي جواه، بس خد بالك إنه بيتطبع هو كمان: الناتج [["Tom & Jerry"]] بعلامات التنصيص.`,
            R`[[^]] (caret) هو حرف الهروب في CMD: بيقول «الرمز اللي بعدي اطبعه زي ما هو ومتنفذوش». فالناتج [[Tom & Jerry]] من غير تنصيص. ونفس الفكرة مع [[|]] و [[<]] و [[>]] والأقواس.`,
            R`[[^>]] بتطبع علامة أكبر من بدل ما تعمل ملف اسمه [[3]]. أما [[%]] فمش بتتهرب بـ [[^]]: في ملف .bat بتكتبها مرتين [[%%]] عشان تطلع واحدة، لأن [[%]] لوحدها بداية اسم متغير. لو كتبت السطر ده بإيدك في الـ prompt هيطبع [[%%]] زي ما هي.`,
            R`[[|]] (pipe) بيبعت ناتج الأمر اللي على شماله كمدخل للأمر اللي على يمينه. [[dir /b *.bat]] بيطبع اسم كل ملف .bat في سطر، و [[find /c]] بيعدّ السطور اللي فيها [[.bat]] ويطبع الرقم بس. والتنصيص حوالين الكلمة إجباري مع [[find]]، من غيره بيقول [[Parameter format not correct]].`,
            R`[[nothing.txt]] مش موجود فـ [[copy]] هيفشل. [[>nul]] بيرمي الناتج العادي في [[nul]] (مكان بيبلع أي حاجة)، و [[2>&1]] بيبعت الأخطاء (رقم 2) لنفس مكان الناتج (رقم 1)، فمش هتظهر رسالة copy. وبعدين [[&&]] بيشغّل اللي بعده لو الأمر نجح، و [[||]] لو فشل، فالناتج [[copy failed]].`,
            R`[[^]] في **آخر** السطر بتهرب من الـ Enter نفسه، فـ CMD بيعتبر السطر اللي تحته تكملة لنفس الأمر. مفيدة لما أمر طويل عايز تقسّمه على كذا سطر عشان يتقري.`,
            R`تكملة السطر اللي فوق، فالاتنين بيتطبعوا سطر واحد: [[first part second part]]. المسافة اللي قبل [[^]] هي اللي بتفصل الكلمتين: لو كتبت [[part^]] من غير مسافة هيطلع [[first partsecond part]] لازقين.`,
          ],
          sol: R`المتوقع على ويندوز: سطر فيه اسمك والفولدر، و [["Tom & Jerry"]] بعلامات التنصيص، و [[Tom & Jerry]]، و [[5 > 3 and 100% done]]، ورقم (عدد ملفات bat)، و [[copy failed]] (الملف مش موجود)، و [[first part second part]] في سطر واحد.

لما غيّرته لـ [[echo %MSG%]]: هيطبع [[Tom]] وبعدها error إن [[Jerry]] مش أمر معروف ([['Jerry' is not recognized as an internal or external command]])، لأن CMD فك المتغير الأول فبقى السطر [[echo Tom & Jerry]]. و [[echo 100%%]] في الشاشة مباشرة بيطبع [[100%%]] زي ما هي، لأن الـ [[%%]] بتتحول لواحدة في ملفات bat بس. جربت الملف على ويندوز 11 والسطور طلعت زي كده بالظبط (والرقم كان 2 لأن الفولدر كان فيه ملفين bat).`
        }
      ]
    }
  ]
});
