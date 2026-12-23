// تكملة تاب cmd: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/cmd/01.js (شرح حقول الدرس في أوله)
MORE("cmd", [
    {
      t: "ملفات وفولدرات",
      pre: ["cmd/cd", "cmd/dir"],
      l: 1,
      n: "",
      time: R`حوالي ساعة`,
      goal: [R`تعمل وتنسخ وتنقل وتمسح ملفات وفولدرات من سطر الأوامر.`, R`تختار بين [[copy]] و [[xcopy]] و [[robocopy]] حسب الحجم والمطلوب.`, R`تمسح بأمان: تشوف قبل ما تمسح، وتعرف إن [[del]] مبيروحش سلة المحذوفات.`, R`تضغط وتفك zip و tar.gz بـ [[tar]]، وتفك cab بـ [[expand]]، وتوفّر مساحة بـ [[compact]]، وتنظّف ملفات بتاريخها بـ [[forfiles]].`],
      use: { prog: R`سكربتات البناء والنشر كلها نسخ ونقل ومسح.`, work: R`نسخ فولدر كبير وقف في النص؟ [[robocopy]] لو اتعاد بينسخ الناقص بس.` },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`[[new-project.bat <اسم>]]: هيكل مشروع`, what: R`بيعمل [[<اسم>\src]] و [[public]] و [[logs]] و [[docs]] بـ [[mkdir]]، وملفات [[index.js]] فاضي بـ [[type nul >]] و [[.env]] بسطرين ببلوك أقواس و [[.gitignore]] فيه [[node_modules]] و [[.env]]. من دروس [[mkdir]] و [[type nul / echo >]].`, done: R`[[tree <اسم> /f /a]] بيرسم الهيكل كله، و [[.env]] مفيهوش مسافات في آخر السطور (حجمه = مجموع الحروف + ٢ لكل سطر)، وتشغيله تاني بنفس الاسم بيرفض بكود 1 من غير ما يفضّي أي ملف.`, sol: R`**هتشوف إيه:** فولدر مشروع جاهز بهيكله وملفاته في أمر واحد، ومينفعش يبوّظ مشروع موجود.

~~~bat new-project.bat
@echo off
rem new-project.bat <name> : project skeleton, refuses to touch an existing folder
if "%~1"=="" (echo usage: new-project.bat name & exit /b 2)
if exist "%~1" (echo already exists: %~1 & exit /b 1)
mkdir "%~1\src" "%~1\public" "%~1\logs" "%~1\docs" || exit /b 1
type nul > "%~1\src\index.js"
(
  echo PORT=3000
  echo DEBUG=1
)> "%~1\.env"
(
  echo node_modules/
  echo .env
)> "%~1\.gitignore"
echo created %~1
~~~

~~~cmd
new-project.bat shop
tree shop /f /a
for %F in (shop\.env shop\.gitignore shop\src\index.js) do @echo %~nxF=%~zF
new-project.bat shop
~~~

~~~text الناتج
created shop
C:\lab\SHOP
|   .env
|   .gitignore
|
+---docs
+---logs
+---public
\---src
        index.js

.env=20
.gitignore=21
index.js=0
already exists: shop
~~~

التانية خرجت بكود 1 و [[.env]] فضل بالمحتوى اللي كنت غيّرته. الحسبة: [[PORT=3000]] (9) + [[DEBUG=1]] (7) + ٢ لكل سطر = 20، يعني مفيش مسافات زيادة. وكل حتة: الفحص [[if exist]] **قبل** أي كتابة، و [[mkdir]] بأربع مسارات في سطر (بيعمل [[shop]] نفسه في السكة)، و [[type nul >]] لملف فاضي فعلًا، والأقواس للملفات متعددة السطور من غير مسافة قبل [[>]].` },
        { lvl: 'صغير', t: R`نضّف بأمان`, what: R`قبل أي [[del]] بنجمة، شغّل نفس الـ pattern بـ [[dir /s /b]] واحفظه في [[to-delete.txt]]، واقراه، وبعدين امسح. وجرّبها على [[*.htm]] في فولدر فيه [[.html]] (درس «del *.htm بيمسح .html كمان»).`, done: R`[[to-delete.txt]] فيه نفس الأسامي اللي [[del /s /q]] طبعها بعد [[Deleted file -]] بالظبط، ولقيت [[page.html]] في اللستة قبل ما يتمسح فغيّرت الـ pattern.`, sol: R`**هتشوف إيه:** لستة باللي هيتمسح قبل ما يتمسح، وفيها اكتشاف [[page.html]] قبل الكارثة.

~~~cmd
cd site
dir /s /b *.htm > ..\to-delete.txt
type ..\to-delete.txt
~~~

~~~text الناتج
C:\lab\site\index.html
C:\lab\site\page.htm
C:\lab\site\page.html
C:\lab\site\old\a.htm
~~~

اللستة فيها ملفات [[.html]] (الاسم القصير 8.3 بتاعها بيخلص بـ [[.HTM]])، فـ [[del /s *.htm]] كان هيمسح [[index.html]]. الإصلاح: فلتر اللستة بالامتداد الحقيقي، وامسح من اللستة نفسها:

~~~cmd
dir /s /b *.htm | findstr /i /e ".htm" > ..\to-delete.txt
type ..\to-delete.txt
for /f "delims=" %F in (..\to-delete.txt) do @del /q "%F" && echo Deleted file - %F
dir /s /b
~~~

~~~text الناتج
C:\lab\site\page.htm
C:\lab\site\old\a.htm
Deleted file - C:\lab\site\page.htm
Deleted file - C:\lab\site\old\a.htm
C:\lab\site\index.html
C:\lab\site\old
C:\lab\site\page.html
~~~

[[findstr /e]] بيطابق آخر السطر بس، و [[for /f "delims="]] بياخد كل سطر كامل حتى لو فيه مسافات، فاللي اتمسح هو اللي قريته في اللستة بالظبط مش pattern تاني.` },
        { lvl: 'متوسط', t: R`نسخة احتياطية بتتحدّث`, what: R`[[robocopy]] من فولدر مشروع لفولدر backup بـ [[/E /XD node_modules .git]]، وشغّله مرتين، وغيّر ملف وشغّله تالت. وبعدين جرّب [[/MIR]] بـ [[/L]] الأول. من درس [[robocopy]] ودرس «robocopy نجح وسكربتك قال فشل».`, done: R`كتبت كود الخروج في كل مرة: 1 ثم 0 ثم 1، و [[/L]] مع [[/MIR]] طبع [[*EXTRA File]] للملفات اللي هتتمسح من غير ما يمسحها، و [[node_modules]] مش في الـ backup ([[dir /s /b backup | findstr node_modules]] فاضي).`, sol: R`**هتشوف إيه:** باك أب بيتحدّث، بأكواد مفهومة، و [[node_modules]] و [[.git]] برا.

~~~bat p3.bat
@echo off
robocopy proj backup /E /XD node_modules .git >nul
echo run1 rc=%errorlevel%
robocopy proj backup /E /XD node_modules .git >nul
echo run2 rc=%errorlevel%
echo changed>>proj\index.js
robocopy proj backup /E /XD node_modules .git >nul
echo run3 rc=%errorlevel%
del proj\src\a.js
robocopy proj backup /MIR /XD node_modules .git /L /NJH /NJS /NDL /NP
echo mir-L rc=%errorlevel%
if exist backup\src\a.js echo a.js still in backup
dir /s /b backup | findstr node_modules || echo no node_modules in backup
~~~

~~~text الناتج
run1 rc=1
run2 rc=0
run3 rc=1
	  *EXTRA File 		       3	C:\lab\backup\src\a.js
mir-L rc=2
a.js still in backup
no node_modules in backup
~~~

1 = نسخ، 0 = مفيش جديد، 1 = نسخ الملف اللي اتغيّر بس. وبعد ما مسحت [[a.js]] من المشروع، [[/MIR /L]] قال إنه **هيمسحه** من الباك أب ([[*EXTRA File]]) ومسحهوش. ده السؤال اللي لازم تجاوبه قبل [[/MIR]]: عايز الباك أب يمسح اللي انت مسحته؟ لو لأ خليك على [[/E]].` },
        { lvl: 'متوسط', t: R`[[sort-downloads.bat]]: رتّب فولدر`, what: R`بينقل كل نوع لفولدره ([[docs\]] و [[images\]] و [[archives\]] و [[installers\]] لـ [[.exe .msi]])، ويعمل الفولدرات لو مش موجودة، ومبيكتبش فوق ملف موجود بنفس الاسم (يسيبه ويطبع [[skipped: <اسم>]]). من دروس [[move / ren]] و [[mkdir]].`, done: R`كل ملف في فولدره، والملف المكرر فضل مكانه واتطبع اسمه، والتشغيلة التانية مطبعتش ولا error، ومفيش ولا ملف اتحوّل لاسم من غير امتداد (كل هدف بـ [[\]]).`, sol: R`**هتشوف إيه:** كل نوع في فولدره، والملف اللي اسمه موجود بيتساب ويتقال.

~~~bat sort-downloads.bat
@echo off
rem sort-downloads.bat: every type to its folder, never overwrite (skipped: name)
setlocal
cd /d "%~dp0"
for %%E in (pdf) do call :put "%%E" docs
for %%E in (jpg png) do call :put "%%E" images
for %%E in (zip) do call :put "%%E" archives
for %%E in (exe msi) do call :put "%%E" installers
exit /b 0

:put
for %%F in (*.%~1) do (
  if not exist "%~2\" mkdir "%~2"
  if exist "%~2\%%~nxF" (
    echo skipped: %%~nxF
  ) else (
    move "%%F" "%~2\" >nul && echo %%~nxF -^> %~2\
  )
)
exit /b 0
~~~

~~~text الناتج (docs\cv.pdf كان موجود من قبل)
skipped: cv.pdf
invoice.pdf -> docs\
cat.jpg -> images\
logo.png -> images\
photos.zip -> archives\
setup.exe -> installers\
tool.msi -> installers\
~~~

والتشغيلة التانية طبعت [[skipped: cv.pdf]] بس. [[dir /s /b /a-d]] بعدها: [[cv.pdf]] الجديد فضل جنب السكربت، والقديم في [[docs]] زي ما هو، وكل الباقي في فولدره.

- [[for %%F in (*.%~1)]] بيلف على الملفات الموجودة بس، فمفيش error لو النوع مش موجود، والفولدر مبيتعملش إلا لو فيه ملف رايحله.
- [[if exist "%~2\%%~nxF"]] قبل كل [[move]] هو اللي بيمنع الكتابة فوق (جوه سكربت [[move]] بيكتب فوق من غير سؤال).
- كل هدف بـ [[\]].` },
        { lvl: 'كبير', t: R`[[backup.bat]]: باك أب تعتمد عليه`, what: R`[[backup.bat "source" "dest" [dry]]]: بيرفض لو الـ arguments ناقصة أو المصدر مش فولدر (كود 2)، و [[robocopy /MIR /XD node_modules .git /R:1 /W:1 /LOG+:robocopy.log]]، و [[dry]] بيحط [[/L]]، وكود 8 أو أكتر = فشل (كود 1)، وأي حاجة أقل = نجاح (كود 0)، وكل تشغيلة بتكتب سطر في [[backup.log]] فيه التاريخ و OK أو FAIL والكود. بيشتغل مع مسارات فيها مسافات. من دروس [[robocopy]] و [[copy / xcopy]] و [[del / rd]].`, done: R`اتجرّب على مشروع تجربة: من غير arguments كود 2، و [[dry]] سطر [[OK rc=1 /L app -> bk 2]] والهدف متعملش، وبعدها [[rc=1]] ثم [[rc=0]]، وملف زيادة في الهدف [[rc=2]] واتمسح، ومصدر مش موجود [[FAIL source not found: nope]] وكود 2. وتشغيله ١٠ مرات ورا بعض مبيبوّظش حاجة، و [[node_modules]] عمره ما اتنسخ.`, ext: R`زوّد إنه يحتفظ بآخر ٧ نسخ بالتاريخ (فولدر لكل يوم، والأقدم يتمسح بأمان)، ويتجدول بـ [[schtasks]] (درس [[schtasks]])، ويبعت سطر الفشل لملف تاني تشوفه الصبح.`, sol: R`**هتشوف إيه:** باك أب بيتشغّل كل يوم من غير ما تبص عليه، ولو فشل يبان في اللوج وفي كود الخروج.

~~~bat backup.bat
@echo off
rem backup.bat "source" "dest" [dry]
rem   exit 0 = ok (robocopy 0-7), 1 = robocopy failed (8+), 2 = bad arguments
setlocal
set "LOG=%~dp0backup.log"
set "RLOG=%~dp0robocopy.log"
if "%~2"=="" (
  echo usage: backup.bat "source" "dest" [dry]
  exit /b 2
)
if not exist "%~1\" (
  >>"%LOG%" echo %date% %time:~0,8% FAIL source not found: %~1
  echo FAIL source not found: %~1
  exit /b 2
)
set "DRY="
if /i "%~3"=="dry" set "DRY=/L"
robocopy "%~1" "%~2" /MIR /XD node_modules .git /R:1 /W:1 /NP /LOG+:"%RLOG%" %DRY% >nul
set "RC=%errorlevel%"
if %RC% GEQ 8 (
  >>"%LOG%" echo %date% %time:~0,8% FAIL rc=%RC% %~1 -^> %~2
  echo FAIL rc=%RC% - details in %RLOG%
  exit /b 1
)
>>"%LOG%" echo %date% %time:~0,8% OK rc=%RC% %DRY% %~1 -^> %~2
echo OK rc=%RC% %DRY%
exit /b 0
~~~

~~~cmd
backup.bat
backup.bat app "bk 2" dry
backup.bat app "bk 2"
backup.bat app "bk 2"
echo x> "bk 2\extra.txt"
backup.bat app "bk 2"
backup.bat nope "bk 2"
for /l %i in (1,1,10) do @call backup.bat app "bk 2" >nul
dir /s /b "bk 2" | findstr /i node_modules || echo no node_modules
~~~

~~~text الناتج
usage: backup.bat "source" "dest" [dry]
OK rc=1 /L
OK rc=1
OK rc=0
OK rc=2
FAIL source not found: nope
no node_modules
~~~

بأكواد 2، 0 ([[bk 2]] متعملش بعد [[dry]])، 0، 0، 0 ([[extra.txt]] اتمسح)، 2. وأول سطور [[backup.log]]:

~~~text backup.log
Wed 12/23/2026  3:44:41 OK rc=1 /L app -> bk 2
Wed 12/23/2026  3:44:41 OK rc=1  app -> bk 2
Wed 12/23/2026  3:44:41 OK rc=0  app -> bk 2
Wed 12/23/2026  3:44:41 OK rc=2  app -> bk 2
Wed 12/23/2026  3:44:41 FAIL source not found: nope
Wed 12/23/2026  3:44:41 OK rc=0  app -> bk 2
~~~

والعشر تشغيلات زوّدوا ١٠ سطور [[OK rc=0]] ومحصلش حاجة تانية.

**ترتيب البناء:**
1. الـ usage وفحص المصدر **قبل** robocopy: مصدر غلط مع [[/MIR]] ممكن يفضّي الهدف لو كان فولدر فاضي بنفس الاسم، فالفحص بيمنع ده.
2. لوجين: [[robocopy.log]] بكل التفاصيل لما تحقق، و [[backup.log]] سطر حكم واحد لكل تشغيلة تبص عليه الصبح.
3. ترجمة الكود: 0–7 نجاح (درس «robocopy نجح وسكربتك قال فشل»)، و 8+ = 1، و الـ arguments = 2، فـ Task Scheduler يفهم.
4. التنصيص حوالين كل [[%~1]] و [[%~2]] عشان [[bk 2]]، و [[^>]] عشان [[->]] تتكتب في اللوج.
5. الفرق عن تمرين الدرس: هنا مصدر غلط بيتكتب [[FAIL source not found]] بدل كود 16 من robocopy، وفشل robocopy نفسه بيخرج 1.` },
        { lvl: 'فكرة', t: R`أداة تنضيف مشاريعك`, what: R`فكّر في الحاجات اللي بتاكل الديسك في مشاريعك (فولدرات build و dist و logs قديمة و [[.tmp]]) واعمل أداة بتلاقيها كلها، وتعرضها بالحجم، وتمسح بعد تأكيد بس، ومبتلمسش أي حاجة برا فولدر المشاريع. انت اللي بتقرر إيه اللي يتمسح.`, done: R`أول تشغيلة بتعرض لستة وبتسأل، و [[N]] مبيمسحش حاجة، و [[Y]] بيمسح ويطبع المساحة اللي اتوفرت من سطر [[bytes free]] قبل وبعد، وفيه README بيقول بالظبط إيه اللي بيتمسح.`, ext: R`زوّد وضع [[dry]] افتراضي، ولوج بكل اللي اتمسح، وقايمة استثناءات في ملف ([[keep.txt]]) تقراها بـ [[for /f]].`, sol: R`**هتشوف إيه:** أداة بتعرض اللي بياكل الديسك في مشاريعك بالحجم، ومبتمسحش غير لو كتبت [[go]] ورديت [[Y]].

نسخة نموذجية:

~~~bat clean-projects.bat
@echo off
rem clean-projects.bat "projects-root" [go] : lists build/dist folders and *.tmp under the root; deletes only with "go" + Y
setlocal enabledelayedexpansion
if "%~1"=="" (echo usage: clean-projects.bat "projects-root" [go] & exit /b 2)
if not exist "%~1\" (echo not a folder: %~1 & exit /b 1)
set "ROOT=%~f1"
set "LIST=%TEMP%\clean-list.txt"
> "%LIST%" (
  for /d /r "%ROOT%" %%D in (build dist) do if exist "%%D\" echo %%D
  for /r "%ROOT%" %%F in (*.tmp) do echo %%F
)
set "TOTAL=0"
for /f "usebackq delims=" %%P in ("%LIST%") do (
  set "SZ=0"
  if exist "%%P\" (
    for /f "tokens=3" %%S in ('dir /s /-c /a-d "%%P" ^| findstr /c:"File(s)"') do set "SZ=%%S"
  ) else (
    set "SZ=%%~zP"
  )
  echo !SZ! bytes  %%P
  set /a TOTAL+=!SZ!
)
echo total: %TOTAL% bytes
if /i not "%~2"=="go" (echo dry run: nothing deleted. add "go" to delete. & exit /b 0)
choice /c YN /m "Delete all of the above"
if errorlevel 2 (echo nothing deleted & exit /b 0)
for /f "usebackq delims=" %%P in ("%LIST%") do (
  if exist "%%P\" (rd /s /q "%%P") else (del /f /q "%%P")
  >>"%~dp0clean.log" echo %date% deleted %%P
)
echo deleted. log: %~dp0clean.log
exit /b 0
~~~

~~~text الناتج: clean-projects.bat projects (من غير go)
80000 bytes  C:\lab\projects\blog\build
120000 bytes  C:\lab\projects\shop\dist
3 bytes  C:\lab\projects\blog\cache.tmp
total: 200003 bytes
dry run: nothing deleted. add "go" to delete.
~~~

ومع [[go]]: رد [[N]] طبع [[nothing deleted]]، ورد [[Y]] مسح وكتب اللوج، و [[dir /s /b projects]] بعدها فيه [[src]] وملفاتها بس:

~~~text clean.log
Wed 12/23/2026 deleted C:\lab\projects\blog\build
Wed 12/23/2026 deleted C:\lab\projects\shop\dist
Wed 12/23/2026 deleted C:\lab\projects\blog\cache.tmp
~~~

**ليه التصميم ده:**
- **dry افتراضي:** المسح محتاج كلمتين ([[go]] و [[Y]])، فتشغيلة بالغلط مبتعملش حاجة.
- **لستة واحدة في ملف:** اللي اتعرض هو بالظبط اللي بيتمسح، مش pattern بيتحسب تاني.
- **[[for /d /r ... in (build dist)]]** بيلف على كل فولدر تحت الجذر ويركّب الاسمين، و [[if exist "%%D\"]] بيسيب الموجود بس.
- **الحجم من [[dir /s /-c]]** بدل مقارنة [[bytes free]] قبل وبعد: المساحة الفاضية بتتغيّر من برامج تانية شغالة، والمجموع ده دقيق.
- مبيلمسش حاجة برا الجذر اللي بتديهوله. والـ README بيقول: «بيمسح فولدرات اسمها build أو dist، وملفات .tmp، تحت الفولدر اللي بتكتبه بس».` },
      ],
      items: [
        {
          cmd: "mkdir",
          ref: [{ t: "Microsoft Learn: mkdir", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/mkdir" }],
          title: "اعمل فولدر",
          desc: R`[[mkdir]] (أو اختصاره [[md]]) بيعمل فولدر جديد، زي bash. ميزتين في CMD: لو كتبت مسار فيه كذا فولدر مش موجودين ([[app\src\components]])، بيعملهم كلهم في السكة لوحده من غير [[-p]]. وتقدر تكتب كذا مسار مفصولين بمسافة في أمر واحد، زي السطر التاني اللي بيعمل public و logs مع بعض.

المسار لازم بـ [[\]]: [[mkdir app/src]] بيطلع error لأن CMD بيفهم [[/src]] كأنه option. والأسامي اللي فيها مسافات لازم بين علامات تنصيص: [[mkdir "My Folder"]]، ومن غيرها هيعمل فولدرين اسمهم My و Folder.

لو الفولدر موجود هيطبع [[A subdirectory or file ... already exists.]] ويرجع errorlevel 1، من غير ما يمسح حاجة. في السكربتات اكتب [[if not exist logs mkdir logs]] عشان متطلعش الرسالة.`,
          example: R`mkdir app\src\components
mkdir app\public app\logs`,
          try: "اعمل هيكل app بـ src و public و logs.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[mkdir app/src]] ثم [[mkdir My Folder2]] ثم [[dir /b /ad]]. اتعمل كام فولدر وأساميهم إيه؟`, done: R`الأول طلّع [[The syntax of the command is incorrect.]] ومعملش حتى [[app]] (لأن [[/src]] اتفهمت option). والتاني عمل فولدرين: [[My]] و [[Folder2]]. يعني [[\]] في المسار، والتنصيص للاسم اللي فيه مسافة.`, sol: R`~~~cmd
mkdir app/src
mkdir My Folder2
dir /b /ad
~~~

~~~text الناتج
The syntax of the command is incorrect.
Folder2
My
~~~

- [[mkdir app/src]]: الـ [[/]] في CMD بداية option، فـ [[mkdir]] فهم [[/src]] على إنه switch مش معروف ورفض السطر **كله**، حتى [[app]] متعملش. المسارات في CMD بـ [[\]].
- [[mkdir My Folder2]]: [[mkdir]] بياخد كذا اسم في نفس السطر، فعمل فولدرين. للاسم اللي فيه مسافة: [[mkdir "My Folder2"]].` },
            { lvl: 'سريع', t: R`**اشرحها:** التلات رسايل دي من [[mkdir]]: [[A subdirectory or file data already exists.]] و [[The directory name is invalid.]] و [[The system cannot find the drive specified.]]. اكتب الأمر اللي يطلّع كل واحدة.`, done: R`[[mkdir data]] وفيه **ملف** اسمه [[data]] (الرسالة بتقول «subdirectory or file»)، و [[mkdir con]] (اسم محجوز في ويندوز زي [[nul]] و [[prn]] و [[aux]])، و [[mkdir "a:b"]] (النقطتين بتتفهم درايف). والتلاتة [[errorlevel]] = 1.`, sol: R`~~~bat m2.bat
@echo off
echo x>data
mkdir data
echo errorlevel=%errorlevel%
mkdir con
echo errorlevel=%errorlevel%
mkdir "a:b"
echo errorlevel=%errorlevel%
~~~

~~~text الناتج
A subdirectory or file data already exists.
errorlevel=1
The directory name is invalid.
errorlevel=1
The system cannot find the drive specified.
errorlevel=1
~~~

| الرسالة | السبب |
|---|---|
| [[A subdirectory or file data already exists.]] | فيه **ملف** اسمه [[data]] (الرسالة نفسها بتقول «or file»)، وفي ويندوز الملف والفولدر مينفعش ياخدوا نفس الاسم في نفس المكان |
| [[The directory name is invalid.]] | [[con]] اسم محجوز (زي [[nul]] و [[prn]] و [[aux]] و [[com1]]) من أيام DOS |
| [[The system cannot find the drive specified.]] | [[:]] في الاسم بتتفهم حرف درايف ([[a:]]) |` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[setup.bat]] فيه [[mkdir logs && echo ready]]. أول مرة طبع [[ready]] والتانية لأ. صلّحه عشان يطبع [[ready]] كل مرة من غير رسالة error.`, done: R`[[if not exist logs\ mkdir logs]] ثم [[echo ready]]: التشغيلة التانية مبتحاولش أصلًا و [[errorlevel]] = 0. الـ [[\]] في آخر [[logs\]] بتخلي الفحص على فولدر مش ملف بنفس الاسم.`, sol: R`~~~bat setup.bat
@echo off
if not exist logs\ mkdir logs
echo ready
echo errorlevel=%errorlevel%
~~~

~~~text الناتج (تشغيلتين ورا بعض)
ready
errorlevel=0
ready
errorlevel=0
~~~

النسخة القديمة [[mkdir logs && echo ready]]: التانية [[mkdir]] فشلت ([[A subdirectory or file logs already exists.]] وكود 1) فـ [[&&]] منفذتش [[echo]]. الإصلاح إنك متحاولش أصلًا لو موجود. والـ [[\]] في [[logs\]] مهمة: [[if exist logs]] بترجع «موجود» لو فيه **ملف** اسمه [[logs]]، و [[logs\]] فولدر بس.

ملحوظة: [[echo]] و [[if]] مبيصفّروش [[errorlevel]]. لما جرّبت نفس السطور جوه سكربت كان قبلها [[mkdir]] فاشل، طبع [[errorlevel=1]] مع إن الفولدر موجود. في [[setup.bat]] لوحده 0.` },
            { lvl: 'تطبيق', t: R`**ابني:** هيكل مشروع في سطر واحد: [[app\src\components]] و [[app\public]] و [[app\logs]] و [[app\docs\api v1]] (فيه مسافة).`, done: R`[[mkdir app\src\components app\public app\logs "app\docs\api v1"]]، و [[tree app /a]] بيرسم ٦ فولدرات تحت [[app]]: [[docs]] وجواه [[api v1]] بالمسافة، و [[logs]] و [[public]] و [[src]] وجواه [[components]] (و [[mkdir]] عمل [[docs]] لوحده في السكة).`, sol: R`~~~cmd
mkdir app\src\components app\public app\logs "app\docs\api v1"
tree app /a
~~~

~~~text الناتج
C:\lab\APP
+---docs
|   \---api v1
+---logs
+---public
\---src
    \---components
~~~

سطر واحد عمل ٦ فولدرات: [[mkdir]] (مع Command Extensions، وهي شغالة افتراضيًا) بيعمل الفولدرات الوسطانية لوحده، فـ [[docs]] و [[src]] اتعملوا في السكة. والتنصيص حوالين [[app\docs\api v1]] بس، لأنه الوحيد اللي فيه مسافة.` },
            { lvl: 'تطبيق', t: R`**أشكال:** فولدرات الشهور: [[month01]] لحد [[month12]] بصفر في الأول، بـ [[for /l]] (درس for و delayed expansion). الصفر هو المسألة.`, done: R`[[dir /b /ad month*]] بيطبع ١٢ اسم من [[month01]] لـ [[month12]] بالترتيب. الحيلة: [[set /a n=100+%%i]] ثم [[!n:~1!]] (آخر خانتين)، ومن غيرها هتطلع [[month1]] و [[month10]] وترتيبهم يتلخبط.`, sol: R`~~~bat months.bat
@echo off
setlocal enabledelayedexpansion
for /l %%i in (1,1,12) do (
  set /a n=100+%%i
  mkdir month!n:~1!
)
dir /b /ad month*
~~~

~~~text الناتج
month01
month02
month03
month04
month05
month06
month07
month08
month09
month10
month11
month12
~~~

الحيلة: [[100+%%i]] بيدي [[101]] لحد [[112]]، و [[!n:~1!]] بياخد من الحرف رقم 1 لآخره، يعني آخر خانتين: [[01]] لحد [[12]]. و [[!n!]] مش [[%n%]] لأننا جوه بلوك [[( )]]. من غير الصفر الترتيب بيبقى [[month1]] و [[month10]] و [[month11]] و [[month12]] و [[month2]]... لأن الترتيب أبجدي مش رقمي.` },
          ],
          deep: {
            why: R`أي مشروع أو سكربت محتاج هيكل فولدرات: src و logs و backups. وفي CMD الأمر بيعمل المسار كله مرة واحدة من غير أي إضافة.`,
            how: R`[[mkdir]] و [[md]] اسمين لنفس الأمر. CMD بيعمل الفولدرات الوسيطة لوحده: [[mkdir src\components\ui]] بيعمل التلاتة لو مش موجودين، من غير [[-p]] زي bash.

كل اسم بينه وبين اللي بعده مسافة بيبقى فولدر لوحده، فـ [[mkdir a b c]] بيعمل تلات فولدرات، و [[mkdir "My Folder"]] محتاج تنصيص عشان الاسم فيه مسافة.

لو الفولدر موجود الأمر بيطبع [[already exists]] ويرجّع errorlevel 1 من غير ما يلمس اللي جواه. في السكربتات اكتبها [[if not exist logs mkdir logs]] عشان متطلعش رسالة ومتوقفش [[&&]] اللي بعدها. واكتب المسار بـ [[\]]، لأن [[/]] بتتقري option.`,
            when: R`أول ما تبدأ مشروع وعايز هيكله ([[src]] و [[logs]] و [[dist]])، وفي سكربتات setup و build اللي لازم تعمل فولدر الناتج قبل ما تكتب فيه، وفي أي سكربت هيكتب لوج أو باك أب في فولدر ممكن ميكونش موجود.`,
            mistakes: R`نسيان علامات التنصيص مع أسامي فيها مسافات فيتعمل فولدرين. أو [[/]] بدل [[\]] في المسار. أو تعتمد على إن الأمر «نجح» في سكربت والفولدر كان موجود أصلًا فيرجع errorlevel 1، فـ [[mkdir logs && ...]] متكمّلش؛ استخدم [[if not exist logs mkdir logs]].`
          },
          teach: R`## الفكرة

[[mkdir]] اختصار make directory، يعني «اعمل فولدر». و [[md]] نفس الأمر بالظبط باسم أقصر. هنمشي على سطرين المثال وبعدين الأخطاء المشهورة. اتجرب في CMD على ويندوز 11 جوه فولدر فاضي (مكتوب [[C:\lab]]).

---

## ١. [[mkdir app\src\components]]: مسار كامل مرة واحدة

~~~cmd
mkdir app\src\components
~~~

مش بيطبع حاجة لو نجح. الفولدر [[app]] نفسه مكانش موجود، ولا [[src]]، و CMD عملهم كلهم في السكة لوحده. في bash نفس الحكاية محتاجة [[mkdir -p]]، هنا مفيش [[-p]] ومش محتاجها.

- [[\]] الفاصل بين الفولدرات. فالمسار معناه: [[components]] جوه [[src]] جوه [[app]].
- المسار ده **نسبي**: بيتعمل جوه الفولدر اللي انت واقف فيه.

---

## ٢. [[mkdir app\public app\logs]]: أكتر من فولدر

~~~cmd
mkdir app\public app\logs
tree /a app
~~~

~~~text الناتج (بعد سطر الهيدر، اتشغّل فعلًا)
+---logs
+---public
\---src
    \---components
~~~

المسافة بين المسارين معناها «دول اتنين». فأمر واحد عمل فولدرين جوه [[app]].

---

## ٣. لو الفولدر موجود

~~~cmd
mkdir app\src\components
echo %errorlevel%
~~~

~~~text الناتج (اتشغّل فعلًا)
A subdirectory or file app\src\components already exists.
1
~~~

- مفيش حاجة اتمسحت ولا اتغيرت، هي رسالة وبس.
- [[%errorlevel%]] متغير فيه نتيجة آخر أمر: [[0]] نجح، وأي رقم تاني فشل. وهنا [[1]]، فلو كتبت [[mkdir logs && echo ok]] الـ [[ok]] مش هتتطبع.
- ولو كتبت أكتر من مسار وكانوا موجودين، بيطبع لكل واحد سطر زيادة: [[Error occurred while processing: app\public.]]

والحل في السكربتات:

~~~cmd
if not exist logs mkdir logs
~~~

[[if not exist logs]] معناها «لو مفيش حاجة اسمها logs»، ساعتها بس نفّذ [[mkdir logs]]. شغلته مرتين ورا بعض ومطلعش ولا رسالة.

---

## ٤. فخ المسافات

~~~cmd
mkdir My Folder
mkdir "My Folder"
dir /b
~~~

~~~text الناتج (اتشغّل فعلًا)
app
Folder
My
My Folder
~~~

أول سطر عمل **فولدرين**: [[My]] و [[Folder]]، لأن المسافة بتفصل بين المسارات. علامات التنصيص هي اللي بتخلي الاسم كله فولدر واحد.

---

## ٥. فخ الـ slash

~~~cmd
mkdir app/src
~~~

~~~text الناتج (اتشغّل فعلًا)
The syntax of the command is incorrect.
~~~

في CMD [[/]] بداية option (زي [[dir /b]])، فـ [[/src]] اتقرت option مش معروفة. المسارات في CMD بـ [[\]] دايمًا.

---

### اسم تاني لنفس الأمر

| الأمر | هو هو | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[md]] | [[mkdir]] بالظبط | [[md "shop\img\icons"]] عمل الفولدرات الناقصة كلها في سطر واحد، و [[dir /b /s shop]] طلع [[C:\lab\shop\img]] و [[C:\lab\shop\img\icons]] |

---

## الخلاصة

| عايز | اكتب |
|---|---|
| فولدر | [[mkdir logs]] أو [[md logs]] |
| مسار كامل مرة واحدة | [[mkdir app\src\components]] |
| كذا فولدر | [[mkdir app\public app\logs]] |
| اسم فيه مسافة | [[mkdir "My Folder"]] |
| من غير رسالة لو موجود | [[if not exist logs mkdir logs]] |

المقابل في bash [[mkdir -p app/src/components]]، وفي PowerShell [[mkdir app\src\components]] بيشتغل برضه (وبيعمل الوسيط لوحده).`,
          lines: [
            R`بيعمل [[app]] وجواه [[src]] وجواه [[components]] في أمر واحد: CMD بيعمل الفولدرات الوسيطة الناقصة لوحده، فمش محتاج [[-p]] زي bash. ولو الفولدر الأخير موجود أصلًا بيطلع [[A subdirectory or file ... already exists.]] والـ errorlevel بيبقى 1.`,
            R`أكتر من اسم بينهم مسافة يعني أكتر من فولدر، فده بيعمل [[public]] و [[logs]] جوه [[app]] مرة واحدة. وعشان كده اسم فيه مسافة لازم تنصيص: [[mkdir My Folder]] بيعمل فولدرين [[My]] و [[Folder]]، والصح [[mkdir "My Folder"]].`,
          ],
          sol: R`[[mkdir app\src app\public app\logs]] مش بيطبع حاجة لو نجح، وبيعمل [[app]] نفسه في السكة. [[dir app]] هيعرض [[<DIR>]] جنب logs و public و src.

لو شغلته مرة تانية هيطبع لكل فولدر موجود سطرين: [[A subdirectory or file app\src already exists.]] وتحته [[Error occurred while processing: app\src.]] (السطر التاني بيظهر بس لما تكتب أكتر من مسار في نفس الأمر)، وده مش ضرر، مفيش حاجة اتمسحت. ولو كتبت [[mkdir app/src]] بـ slash بدل backslash هيطلع error في CMD، لأن [[/]] بتتقري option.`
        },
        {
          cmd: "type nul / echo >",
          ref: [{ t: "Microsoft Learn: type", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/type" }, { t: "Microsoft Learn: echo", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/echo" }, { t: "Microsoft Learn: Using command redirection operators", url: "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-xp/bb490982(v=technet.10)" }],
          title: "اعمل ملف",
          desc: R`مفيش [[touch]] في CMD، فبتعمل الملف بالتوجيه. [[type nul > index.js]]: [[type]] بيطبع ملف، و [[nul]] هو «الملف الفاضي» بتاع ويندوز (زي [[/dev/null]])، و [[>]] بتوجّه الناتج لملف جديد بدل الشاشة. فالنتيجة ملف فاضي اسمه index.js. خلي بالك إن [[>]] لو الملف موجود بتفضّيه.

[[echo PORT=3000]] بيطبع سطر، ومع [[>]] السطر بيتكتب في الملف، و [[>>]] بيضيف في آخره بدل ما يمسح القديم. ليه الأقواس [[(echo PORT=3000)> .env]]؟ لسببين: من غيرها أي مسافة قبل [[>]] بتتكتب في آخر السطر (فـ PORT تبقى [["3000 "]] بمسافة مش ظاهرة)، والسطر اللي بيخلص برقم لازق في [[>]] زي [[DEBUG=1>]] CMD بيفهم الـ 1 على إنه رقم «stream» مش جزء من الكلام.

وعشان سطر فاضي: [[echo.]] بنقطة لازقة. ولو الكلام فيه رموز زي [[&]] أو [[>]] حط قبلها [[^]] (درس رموز CMD). ولملفات أطول من سطرين، الأسهل تفتح [[notepad .env]] وتكتب.`,
          example: R`type nul > index.js
(echo PORT=3000)> .env
(echo NODE_ENV=development)>> .env`,
          try: "اعمل .env بسطرين واعرضه بـ [[type .env]].",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** اعمل ٣ ملفات «فاضية» بـ [[echo.> e1.txt]] و [[type nul > e2.txt]] و [[copy nul e3.txt]]، واطبع حجم كل واحد بـ [[for %F in (e1.txt e2.txt e3.txt) do @echo %F=%~zF]].`, done: R`[[e1.txt=2]] (سطر فاضي = [[\r\n]]) و [[e2.txt=0]] و [[e3.txt=0]] (و [[copy]] طبع [[1 file(s) copied.]]). يعني [[echo.]] مش ملف فاضي.`, sol: R`~~~bat t1.bat
@echo off
echo.> e1.txt
type nul > e2.txt
copy nul e3.txt
for %%F in (e1.txt e2.txt e3.txt) do @echo %%F=%%~zF
~~~

~~~text الناتج
        1 file(s) copied.
e1.txt=2
e2.txt=0
e3.txt=0
~~~

[[echo.]] بيكتب سطر فاضي، والسطر في ويندوز بيخلص بحرفين [[\r\n]]، فالملف ٢ byte مش فاضي. [[type nul]] و [[copy nul]] الاتنين صفر، والفرق إن [[copy]] بيطبع سطر. ده بيفرق مع أدوات بتفحص «الملف فاضي؟» (زي [[if %%~zF==0]]).` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[echo PORT=3000 > a.env]] و [[(echo PORT=3000)> b.env]]. حجم كل ملف كام؟`, done: R`[[a.env=12]] و [[b.env=11]]: الأول فيه مسافة مستخبية بعد [[3000]] (اللي قبل [[>]])، فـ [[PORT]] هتبقى [["3000 "]] في برامج كتير.`, sol: R`~~~cmd
echo PORT=3000 > a.env
(echo PORT=3000)> b.env
for %F in (a.env b.env) do @echo %F=%~zF
~~~

~~~text الناتج
a.env=12
b.env=11
~~~

[[PORT=3000]] تسعة حروف + [[\r\n]] = 11. الأول 12 لأن المسافة اللي قبل [[>]] اتكتبت في الملف: [[echo]] بيطبع كل حاجة لحد علامة التوجيه. برنامج بيقرا [[.env]] ممكن ياخد القيمة [["3000 "]] بمسافة، والبورت ميشتغلش. الأقواس (أو [[>]] لازقة في الكلام) بتمنع ده.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[echo DEBUG=1> c.env]] و [[echo n=1>> b.env]] و [[echo 1> a.log]]. اعرض التلات ملفات بـ [[type]]. فين الـ [[1]]؟`, done: R`[[c.env]] فيه [[DEBUG=]] و [[b.env]] فيه [[n=]] و [[a.log]] فيه [[ECHO is off.]]: [[1>]] معناها «وجّه stream رقم 1»، فالرقم اتاكل. الإصلاح [[(echo DEBUG=1)> c.env]] والناتج بقى [[DEBUG=1]].`, sol: R`~~~cmd
echo DEBUG=1> c.env
echo n=1>> d.env
echo 1> a.log
type c.env
type d.env
type a.log
~~~

~~~text الناتج
DEBUG=
n=
ECHO is off.
~~~

[[1>]] و [[2>]] في CMD معناهم «وجّه stream رقم 1 (الخرج) أو 2 (الأخطاء)». فـ [[DEBUG=1>]] اتقرت [[DEBUG=]] + [[1>]]، والرقم اتاكل. وفي [[echo 1> a.log]] مبقاش فيه كلام خالص، فـ [[echo]] طبع حالته. الإصلاح:

~~~cmd
(echo DEBUG=1)> c.env
type c.env
~~~

~~~text الناتج
DEBUG=1
~~~

أي سطر بيخلص برقم قبل [[>]] حطه في أقواس، أو حط [[>]] في أول السطر: [[>c.env echo DEBUG=1]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[keep.txt]] فيه [[hello]]. شغّلت [[type nul > keep.txt]]. حجمه بقى كام؟ وإزاي «تعمل touch» من غير ما تمسح المحتوى؟`, done: R`بقى [[0]]: [[>]] بتفضّي الملف قبل ما تكتب. لو عايز الملف يتعمل بس لو مش موجود: [[if not exist keep.txt type nul > keep.txt]]. (أما تحديث وقت التعديل من غير ما تلمس المحتوى فده [[copy /b keep.txt +,,]] من وثائق [[copy]].)`, sol: R`~~~bat t4.bat
@echo off
echo hello> keep.txt
type nul > keep.txt
for %%F in (keep.txt) do @echo keep.txt=%%~zF
echo hello> keep2.txt
if not exist keep2.txt type nul > keep2.txt
for %%F in (keep2.txt) do @echo keep2.txt=%%~zF
~~~

~~~text الناتج
keep.txt=0
keep2.txt=7
~~~

[[>]] بتفتح الملف للكتابة من الأول، فبتفضّيه **قبل** ما [[type nul]] يكتب صفر حاجة: المحتوى راح. اللي عايز «اعمل الملف لو مش موجود» يكتب [[if not exist]] قبلها، و [[keep2.txt]] فضل 7 byte ([[hello]] + [[\r\n]]).

وتحديث وقت التعديل من غير ما تلمس المحتوى (زي [[touch]] في لينكس):

~~~cmd
copy /b keep.txt +,,
~~~

اتجرّب: الوقت اتغيّر من [[03:39 AM]] لـ [[03:40 AM]] والحجم فضل 7. الـ [[+,,]] معناها «انسخ الملف على نفسه من غير ما تضيف حاجة»، والصيغة من وثائق [[copy]].` },
            { lvl: 'تحدي', t: R`**ابني:** [[make-env.bat]] بيكتب [[.env]] فيه ٣ سطور ([[PORT=3000]] و [[DEBUG=1]] و [[DB_HOST=localhost]]) ببلوك أقواس واحد، ولو [[.env]] موجود يرفض ويخرج بكود 1 عشان ميمسحش إعدادات حد.`, done: R`أول مرة الملف حجمه ٣٩ byte (كل سطر وآخره [[\r\n]] من غير مسافات) و [[type .env]] بيطبع التلات سطور كاملين و [[DEBUG=1]] بالرقم. والتانية طبعت رسالة وكود 1 والملف زي ما هو.`, sol: R`~~~bat make-env.bat
@echo off
rem make-env.bat: writes .env once, never overwrites
cd /d "%~dp0"
if exist .env (
  echo .env already exists, not touching it
  exit /b 1
)
(
  echo PORT=3000
  echo DEBUG=1
  echo DB_HOST=localhost
)> .env
type .env
for %%F in (.env) do echo size=%%~zF
~~~

~~~text الناتج (أول مرة)
PORT=3000
DEBUG=1
DB_HOST=localhost
size=39
~~~

~~~text الناتج (تاني مرة، كود 1)
.env already exists, not touching it
~~~

- ٣٩ = 9 + 7 + 17 حرف + ٢ لكل سطر: مفيش ولا مسافة زيادة، لأن [[>]] برا البلوك و [[echo]] جوه البلوك مفيش بعدها مسافة.
- [[DEBUG=1]] ظهر بالرقم، لأن الـ [[1]] مش لازقة في [[>]].
- الفحص الأول قبل أي كتابة، فالتشغيلة التانية مبتلمسش إعدادات حد غيّرها.` },
          ],
          deep: {
            why: R`مفيش touch ولا محرر نصوص في CMD نفسه، فلو سكربت محتاج يعمل .env أو ملف فاضي أو يكتب سطر إعداد، التوجيه هو الطريقة. وفيه فخين (المسافة والرقم قبل [[>]]) بيبوّظوا القيم من غير ما تاخد بالك.`,
            how: R`[[type nul > file.txt]] بيعمل ملف فاضي. [[nul]] هو الـ device الفاضي في ويندوز (زي /dev/null في لينكس).

[[echo PORT=3000 > .env]] بيكتب النص في ملف جديد. لكن خد بالك: [[echo]] في CMD بيحط مسافة قبل الـ redirect في بعض الأحيان. الحل: [[(echo PORT=3000)> file.txt]] بالأقواس، لأن من غيرها رقم واحد لازق في [[>]] زي [[DEBUG=1>]] بيتفهم رقم handle.

[[echo.]] من غير حاجة بيطبع سطر فاضي. [[echo %VAR%]] بيطبع قيمة المتغير.`,
            when: "عمل ملف فاضي. كتابة سطر إعداد في ملف.",
            mistakes: "المسافة قبل [[>]] بتحط مسافة في الـ output. [[echo hello > file]] هيكتب «hello » (بمسافة). استخدم [[(echo hello)> file]]."
          },
          teach: R`## الفكرة

CMD مفيهوش أمر يعمل ملف لوحده (زي [[touch]] في bash). فبنستخدم حيلة: أي أمر بيطبع حاجة، نوجّه اللي بيطبعه لملف بـ [[>]] بدل الشاشة. هنفك سطور المثال التلاتة، وكله اتجرب في CMD على ويندوز 11.

---

## ١. [[type nul > index.js]]: ملف فاضي

بنفكه من الشمال لليمين:

| الحتة | معناها |
|---|---|
| [[type]] | اطبع محتوى ملف على الشاشة (زي [[cat]]) |
| [[nul]] | «ملف» خاص في ويندوز مفيهوش أي حاجة، زي [[/dev/null]] في لينكس |
| [[>]] | متطبعش على الشاشة، اكتب في الملف ده بدلها |
| [[index.js]] | اسم الملف اللي هيتعمل |

يعني: «اطبع اللاشيء، وحطه في index.js». والنتيجة ملف حجمه صفر:

~~~cmd
type nul > index.js
dir index.js
~~~

~~~text الناتج (السطر المهم، اتشغّل فعلًا)
12/23/2026  11:21 AM                 0 index.js
~~~

> [[>]] لو الملف موجود **بتفضّيه** الأول. فـ [[type nul > index.js]] على ملف فيه كود بتمسح الكود كله من غير سؤال.

---

## ٢. [[(echo PORT=3000)> .env]]: ملف فيه سطر

[[echo]] بيطبع الكلام اللي بعده، و [[>]] بتحوّله لملف [[.env]]. طب ليه الأقواس؟ عشان فخين جربناهم:

### الفخ الأول: المسافة قبل [[>]]

~~~cmd
echo PORT=3000 > bad.env
dir bad.env
~~~

~~~text الناتج (السطر المهم، اتشغّل فعلًا)
12/23/2026  11:21 AM                12 bad.env
~~~

12 byte؟ [[PORT=3000]] تسع حروف، وآخر السطر في ويندوز حرفين ([[\r\n]])، يعني المفروض 11. الحرف الزيادة **مسافة**: [[echo]] بيطبع كل حاجة لحد [[>]]، ومنها المسافة اللي قبلها. فالقيمة بقت [["3000 "]]، ومش هتشوفها بعينك.

### الفخ التاني: رقم لازق في [[>]]

~~~cmd
echo DEBUG=1> bad2.env
type bad2.env
~~~

~~~text الناتج (اتشغّل فعلًا)
DEBUG=
~~~

الـ [[1]] اختفت! لأن [[1>]] في CMD معناها «وجّه المخرج رقم 1» (الناتج العادي، هتشوفه في درس pipe وتوجيه). فـ CMD أكل الرقم على إنه جزء من التوجيه.

### الحل: الأقواس

~~~cmd
(echo DEBUG=1)> good2.env
type good2.env
~~~

~~~text الناتج (اتشغّل فعلًا)
DEBUG=1
~~~

الأقواس بتقفل الأمر: الكلام خلص عند [[)]]، فلا مسافة زيادة ولا رقم بيضيع.

---

## ٣. [[>>]]: ضيف في الآخر

~~~cmd
(echo PORT=3000)> .env
(echo NODE_ENV=development)>> .env
type .env
~~~

~~~text الناتج (اتشغّل فعلًا)
PORT=3000
NODE_ENV=development
~~~

[[>>]] (اتنين) بتضيف في آخر الملف بدل ما تمسحه. لو كتبت [[>]] في السطر التاني كنت هتلاقي [[NODE_ENV=development]] لوحده، لأن [[>]] بتفضّي الملف قبل ما تكتب.

---

## ٤. سطر فاضي

~~~cmd
echo.>> .env
~~~

[[echo.]] بنقطة لازقة فيه بيطبع سطر فاضي. و [[echo]] لوحده من غير نقطة مش بيطبع سطر فاضي، بيطبع حالة الـ echo ([[ECHO is on.]]).

---

## [[fsutil]]: ملف بحجم معيّن، ومعلومات الدرايفات

[[type nul >]] بيعمل ملف صفر بايت. ولو محتاج ملف **بحجم معيّن** (تجرّب رفع ملفات، أو تملا مساحة في اختبار، أو تتأكد إن سكربت بيتعامل مع ملف كبير)، [[fsutil file createnew]] بيعمله في لحظة. [[fsutil]] أداة كبيرة لنظام الملفات، وأغلب أوامرها محتاجة أدمن، بس فيه حتت بتشتغل من نافذة عادية. اتجرّب في CMD على ويندوز 11 (اتشغّل فعلًا):

~~~cmd
fsutil file createnew big.bin 1048576
for %f in (big.bin) do @echo size=%~zf
fsutil file createnew big.bin 10
fsutil file seteof big.bin 2048
~~~

~~~text الناتج
File C:\lab\big.bin is created
size=1048576
Error 80: The file exists.
File C:\lab\big.bin eof set
~~~

| الأمر | بيعمل إيه | اللي طلع (اتشغّل فعلًا) |
|---|---|---|
| [[fsutil file createnew]] | ملف جديد بالحجم ده بالبايت، مليان أصفار | [[1048576]] = 1 ميجا بالظبط. ولو الملف موجود: [[Error 80: The file exists.]] وكود 1، مش بيكتب فوقه |
| [[fsutil file seteof]] | غيّر حجم ملف موجود (يكبّره بأصفار أو يقصّه) | [[size=2048]] بعده. القص بيرمي اللي بعد الحجم ده |
| [[fsutil fsinfo drives]] | الدرايفات اللي ليها حرف | [[Drives: C:\ D:\ E:\]] |
| [[fsutil fsinfo drivetype]] | نوع الدرايف | [[fsutil fsinfo drivetype C:]] طبع [[C: - Fixed Drive]]. الفلاشة [[Removable Drive]] والشبكة [[Remote/Network Drive]] |
| [[fsutil behavior query]] | إعدادات نظام الملفات | [[fsutil behavior query disablelastaccess]] طبع [[DisableLastAccess = 2  (System Managed, Last Access Time Updates ENABLED)]]: ويندوز بيحدّث «آخر مرة اتفتح» للملفات |
| [[fsutil volume diskfree]] و [[fsutil fsinfo volumeinfo]] | المساحة الفاضية، ومعلومات الدرايف | من نافذة عادية الاتنين طلّعوا [[Error 5: Access is denied.]] وكود 1. المساحة من غير أدمن: [[dir C:\]] آخر سطر ([[bytes free]]) |
| [[fsutil 8dot3name query]] | الأسامي القصيرة 8.3 شغالة على الدرايف ده ولا لأ | [[Failed to open the volume.]] و [[Error 5: Access is denied.]]: أدمن |

و [[fsutil hardlink list]] (كل أسامي الملف الواحد) في درس mklink. و [[fsutil]] لوحده بيطبع لستة أقسامه ([[8dot3name]] و [[behavior]] و [[dirty]] و [[file]] و [[fsInfo]] و [[hardlink]] و [[volume]] ...): ابدأ منها لما تدوّر على حاجة.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| ملف فاضي | [[type nul > index.js]] |
| ملف فيه سطر | [[(echo PORT=3000)> .env]] |
| ضيف سطر | [[(echo NODE_ENV=dev)>> .env]] |
| سطر فاضي | [[echo.>> .env]] |
| شوف الملف | [[type .env]] |

| الرمز | معناه |
|---|---|
| [[>]] | امسح الملف واكتب فيه |
| [[>>]] | ضيف في آخره |
| [[( )]] | اقفل الأمر عشان المسافة والرقم ميدخلوش في الكلام |

في bash: [[touch index.js]] و [[echo "PORT=3000" > .env]] (ومفيش فخ المسافة هناك).`,
          lines: [
            R`[[type nul]] بيطبع محتوى [[nul]]، وده جهاز فاضي مالوش محتوى، و [[>]] بيوجّه الناتج ده لملف. النتيجة ملف حجمه 0 بايت، زي [[touch]] في bash. بس خد بالك: لو [[index.js]] موجود هيتفضّى ويضيع اللي فيه، مش زي touch.`,
            R`[[echo]] بيكتب [[PORT=3000]] و [[>]] بيعمل [[.env]] جديد (أو يمسح القديم ويكتب مكانه). الأقواس عشان آخر حرف قبل [[>]] يبقى القوس: لو كتبت [[echo PORT=3000 > .env]] المسافة اللي قبل [[>]] هتتكتب في آخر السطر، والبرنامج هيقرا القيمة «3000» ومعاها مسافة.`,
            R`[[>>]] بيضيف في **آخر** الملف بدل ما يمسحه، فـ [[.env]] بقى فيه سطرين. لو كتبت [[>]] بالغلط هنا السطر الأول هيضيع. وكل [[echo]] بيحط نهاية سطر في الآخر لوحده، فكل أمر بيبقى سطر مستقل.`,
          ],
          sol: R`[[(echo PORT=3000)> .env]] وبعدين [[(echo NODE_ENV=development)>> .env]] وبعدين [[type .env]] هيطبع سطرين: [[PORT=3000]] و [[NODE_ENV=development]].

لو شفت سطر واحد بس، يبقى استخدمت [[>]] في المرتين، فالتانية كتبت فوق الأولى. ولو كتبت [[echo PORT=3000 > .env]] من غير أقواس، السطر هيتحفظ [[PORT=3000 ]] بمسافة في الآخر، ومش هتشوفها بعينك في type، بس ممكن تبوظ قيمة زي باسورد. ومفيش error لو .env موجود قبل كده، [[>]] بتكتب فوقه على طول.`
        },
        {
          cmd: "copy / xcopy",
          ref: [{ t: "Microsoft Learn: copy", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/copy" }, { t: "Microsoft Learn: xcopy", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/xcopy" }],
          title: "انسخ",
          desc: R`[[copy]] بينسخ ملفات (مش فولدرات)، زي [[cp]] في bash: المصدر الأول والهدف بعده. لو الهدف اسم ملف بيتعمل بالاسم ده، ولو فولدر موجود بيتحط جواه. و [[*.txt]] يعني كل ملفات txt، و [[backup\]] بالـ [[\]] في الآخر عشان يبان إنه فولدر (ولازم يبقى موجود).

للفولدرات [[xcopy]]: بينسخ الفولدر واللي جواه. [[/E]] كل الفولدرات اللي جوه حتى الفاضية (و [[/S]] من غير الفاضية)، و [[/I]] لو الهدف مش موجود اعتبره فولدر من غير ما تسأل، و [[/Y]] اكتب فوق الموجود من غير ما تسأل، و [[/D]] انسخ الأحدث بس.

تحذير: [[copy]] بيسألك قبل ما يكتب فوق ملف موجود لما تكتبه بإيدك، لكن جوه ملف bat بيكتب فوقه على طول من غير سؤال. وللفولدرات الكبيرة أو الباك أب، robocopy (الدرس اللي بعده) أقوى وأذكى من xcopy.`,
          example: R`copy .env.example .env
copy *.txt backup\
xcopy src src_backup /E /I`,
          try: "انسخ فولدر app لـ app_copy بـ xcopy.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** فولدر [[src]] فيه [[a.js]] وفولدر [[lib\b.js]]. [[copy src src2]]. هيتعمل فولدر [[src2]]؟`, done: R`لأ: طبع [[src\a.js]] و [[1 file(s) copied.]] وعمل **ملف** اسمه [[src2]] فيه محتوى [[a.js]] (حجمه 5 byte: [[copy]] حط حرف Ctrl+Z في الآخر). [[copy]] بينسخ ملفات الفولدر بس، ومن غير فولدر هدف موجود بيعمل ملف. للفولدرات [[xcopy /E /I]] أو [[robocopy]].`, sol: R`~~~bat c1.bat
@echo off
mkdir src\lib
echo a1>src\a.js
echo b2>src\lib\b.js
copy src src2
for %%F in (src2) do echo src2 size=%%~zF attr=%%~aF
type src2
~~~

~~~text الناتج
src\a.js
        1 file(s) copied.
src2 size=5 attr=--a--------
a1
~~~

لأ، متعملش فولدر. [[copy]] نسخ **ملفات** [[src]] المباشرة بس (مش [[lib]])، ولأن [[src2]] مش فولدر موجود عمل **ملف** بالاسم ده. الـ attribute [[--a--]] من غير [[d]] بيأكد إنه ملف.

والحجم 5 مش 4: [[certutil -dump src2]] طلّع [[61 31 0d 0a 1a]]. الـ [[1a]] حرف Ctrl+Z اللي [[copy]] بيحطه في آخر الملف لما بيدمج في وضع النص (من أيام DOS). للفولدرات استخدم [[xcopy src src2 /E /I]] أو [[robocopy]].` },
            { lvl: 'سريع', t: R`**اشرحها:** [[copy one.txt backup\]] طلّعت [[The system cannot find the path specified.]] و [[0 file(s) copied.]]. و [[copy nofile.txt x.txt]] طلّعت رسالة تانية. إيه الفرق؟`, done: R`الأولى: الفولدر [[backup]] مش موجود ([[copy]] مبيعملش فولدرات). التانية: [[The system cannot find the file specified.]] المصدر نفسه مش موجود. والاتنين [[errorlevel]] = 1، فـ [[copy ... || exit /b 1]] بيمسكهم.`, sol: R`~~~bat c2.bat
@echo off
echo one>one.txt
copy one.txt backup\
echo errorlevel=%errorlevel%
copy nofile.txt x.txt
echo errorlevel=%errorlevel%
~~~

~~~text الناتج
The system cannot find the path specified.
        0 file(s) copied.
errorlevel=1
The system cannot find the file specified.
errorlevel=1
~~~

- **path**: المشكلة في **الهدف**: [[backup\]] مش موجود، و [[copy]] مبيعملش فولدرات. ([[\]] في الآخر حمتك: من غيرها كان هيعمل ملف اسمه [[backup]].)
- **file**: المشكلة في **المصدر**: [[nofile.txt]] مش موجود.

والاتنين كود 1، فـ [[copy a b || exit /b 1]] بيمسكهم في سكربت.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** [[xcopy src dstS /S /I]] و [[xcopy src dstE /E /I]] على [[src]] فيه فولدر فاضي [[empty]]. وبعدين [[dir /b /s /ad dstS dstE]].`, done: R`الاتنين طبعوا [[2 File(s) copied]]، بس [[dstS]] فيه [[lib]] بس و [[dstE]] فيه [[empty]] و [[lib]]: [[/S]] بيسيب الفولدرات الفاضية و [[/E]] بينسخها.`, sol: R`~~~bat c3.bat
@echo off
mkdir src\empty
xcopy src dstS /S /I
xcopy src dstE /E /I
dir /b /s /ad dstS dstE
~~~

~~~text الناتج
src\a.js
src\lib\b.js
2 File(s) copied
src\a.js
src\lib\b.js
2 File(s) copied
C:\lab\dstS\lib
C:\lab\dstE\empty
C:\lab\dstE\lib
~~~

الملفات نفسها في الاتنين، الفرق في الفولدرات: [[/S]] بينسخ الفولدرات اللي فيها ملفات بس، و [[/E]] بينسخ الفاضية كمان. و [[/I]] بتقول لـ [[xcopy]] «الهدف فولدر» من غير ما يسألك [[(F = file, D = directory)?]]. لنسخ مشروع فيه فولدرات فاضية لازم تبقى موجودة ([[logs]] مثلًا) استخدم [[/E]].` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[xcopy /?]] لاقي الـ switch اللي بيطبع اللي هيتنسخ من غير ما ينسخ، وجرّبه على هدف مش موجود.`, done: R`[[/L]]: طبع [[src\a.js]] و [[src\lib\b.js]] و [[2 File(s)]] و [[if exist dstL]] بعدها قالت [[dstL not created]]. ده نفس [[robocopy /L]] و [[del]] بعد [[dir]]: شوف قبل ما تعمل.`, sol: R`~~~cmd
xcopy /? | findstr /c:"/L "
xcopy src dstL /E /I /L
if exist dstL (echo dstL exists) else (echo dstL not created)
~~~

~~~text الناتج
  /L           Displays files that would be copied.
src\a.js
src\lib\b.js
2 File(s)
dstL not created
~~~

[[/L]] (list) بيعمل كل خطوات الاختيار ويطبع اللي **كان** هينسخه، ومبيلمسش الديسك: حتى الفولدر متعملش. لاحظ إن السطر الأخير [[2 File(s)]] من غير [[copied]]. استخدمه قبل أي [[xcopy]] بـ [[/D]] أو بنجوم عشان تتأكد إن الاختيار صح.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** دمج ملفات: [[1.txt]] فيه [[one]] و [[2.txt]] فيه [[two]]. اعمل منهم [[all.log]] بأمر [[copy]] واحد، مرة بـ [[+]] ومرة بنجمة.`, done: R`[[copy 1.txt+2.txt all.log]] و [[copy *.txt all.log]] الاتنين طبعوا الأسامي و [[1 file(s) copied.]] (ملف واحد ناتج)، و [[type all.log]] فيه [[one]] ثم [[two]]. نجمة لهدف **ملف** بتدمج، مش بتنسخ كل واحد لوحده.`, sol: R`~~~cmd
echo one>1.txt
echo two>2.txt
copy 1.txt+2.txt all.log
type all.log
del all.log
copy *.txt all.log
type all.log
~~~

~~~text الناتج (فولدر فيه 1.txt و 2.txt بس)
1.txt
2.txt
        1 file(s) copied.
one
two
1.txt
2.txt
        1 file(s) copied.
one
two
~~~

[[+]] بين ملفين معناها «حطهم ورا بعض في ملف واحد»، والنجمة مع هدف **ملف** (مش فولدر) بتعمل نفس الحاجة بكل الملفات المطابقة بالترتيب. خد بالك: أول مرة جرّبتها في فولدر فيه ملفات [[.txt]] تانية ودخلت كلها في [[all.log]]، فالنجمة خطيرة هنا. وامسح [[all.log]] قبلها لو امتداده من نفس الـ pattern وإلا هيدخل في نفسه.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** [[sync.bat]] فيه [[xcopy src dst /E /I]]. اتشغّل مرة كويس، والتانية (من غير حد قدام الشاشة) نسخت صفر ملفات. ليه؟ صلّحه وخليه ينسخ اللي اتغيّر بس.`, done: R`جوه bat، [[xcopy]] (عكس [[copy]]) بيسأل [[Overwrite ...\a.js (Yes/No/All)?]] ومستني حد يرد، ومن غير كيبورد خرج بكود 2. الإصلاح [[xcopy src dst /E /I /D /Y]]: من غير تغيير طبع [[0 File(s) copied]]، وبعد تعديل [[a.js]] طبع [[1 File(s) copied]]، والاتنين كود 0.`, sol: R`~~~bat sync.bat (البايظ)
@echo off
xcopy src dst /E /I
echo errorlevel=%errorlevel%
~~~

~~~text الناتج (التشغيلة التانية، ومفيش حد يرد)
Overwrite C:\lab\dst\a.js (Yes/No/All)?
errorlevel=2
~~~

[[xcopy]] (عكس [[copy]]) بيسأل قبل ما يكتب فوق ملف حتى جوه سكربت، ولما مفيش كيبورد (Task Scheduler، أو [[< nul]] زي هنا) بيقف بكود 2. الإصلاح:

~~~bat sync.bat
@echo off
xcopy src dst /E /I /D /Y
echo errorlevel=%errorlevel%
~~~

~~~text الناتج (من غير تغيير، وبعد تعديل a.js)
0 File(s) copied
errorlevel=0
src\a.js
1 File(s) copied
errorlevel=0
~~~

[[/Y]] بيكتب فوق من غير سؤال، و [[/D]] من غير تاريخ بينسخ بس اللي أحدث من نسخته في الهدف. لنسخ احتياطي حقيقي [[robocopy]] أحسن (الدرس الجاي).` },
          ],
          deep: {
            why: R`نسخ .env.example لـ .env، أو نسخة من فولدر قبل ما تجرّب فيه حاجة. زي cp و cp -r في bash، بس على أمرين.`,
            how: R`[[copy source dest]] لملف واحد أو ملفات بـ wildcard، وبيشتغل جوه فولدر واحد بس (مش بيدخل الفرعيين). [[xcopy source dest /E /I]] لفولدر: [[/E]] بكل الفولدرات الفرعية حتى الفاضية، و [[/I]] يعتبر الهدف فولدر من غير سؤال، و [[/H]] يضيف الملفات المخفية.

[[/Y]] يكتب فوق الموجود من غير سؤال، و [[/-Y]] يجبره يسأل. والمهم: جوه ملف .bat، [[copy]] بيكتب فوق الملفات من غير ما يسأل أصلًا.

[[xcopy /D]] بينسخ بس الملفات اللي أحدث من اللي في الهدف، مفيد لتحديث نسخة قديمة.

ومع wildcard: [[copy *.txt backup\]] لازم [[backup]] يبقى فولدر موجود، وإلا (لو نسيت الـ [[\]]) الملفات بتتلزق في ملف واحد.`,
            when: R`قبل أي تجربة ممكن تبوّظ ملف (اعمل نسخة الأول)، ولما تعمل [[.env]] من [[.env.example]] في مشروع جديد، ولما تجمّع ملفات بامتداد معين في فولدر. ولفولدر كبير أو نسخ بيتكرر كل يوم استخدم [[robocopy]].`,
            mistakes: "xcopy بيسأل «الهدف ملف أو فولدر؟» لو مش موجود. ضيف [[/i]] يفترض إنه فولدر، أو اضغط D للفولدر."
          },
          teach: R`## الفكرة

في CMD أمرين للنسخ: [[copy]] للملفات، و [[xcopy]] للفولدرات باللي جواها. الشكل في الاتنين: **المصدر الأول، والهدف بعده**. هنجرب على فولدر فيه [[.env.example]] و [[a.txt]] و [[b.txt]] وفولدر [[backup]] فاضي، وفولدر [[src]] جواه [[app.js]] و [[utils\date.js]] وفولدر [[empty]] فاضي. اتجرب في CMD على ويندوز 11.

---

## ١. [[copy .env.example .env]]: ملف باسم جديد

~~~cmd
copy .env.example .env
~~~

~~~text الناتج (اتشغّل فعلًا)
        1 file(s) copied.
~~~

الهدف [[.env]] مش موجود، فـ copy عمل ملف جديد بالاسم ده ونسخ فيه. ده أشهر سطر في أي مشروع: نسخة من ملف الإعدادات النموذجي تعدّل فيها قيمك.

---

## ٢. [[copy *.txt backup\]]: كذا ملف لفولدر

~~~cmd
copy *.txt backup\
~~~

~~~text الناتج (اتشغّل فعلًا)
a.txt
b.txt
        2 file(s) copied.
~~~

- [[*.txt]]: [[*]] أي حروف، فده كل ملف بيخلص بـ [[.txt]]. و copy بيطبع اسم كل ملف وهو بينسخه.
- [[backup\]]: الـ [[\]] في الآخر بتقول «ده فولدر». والفولدر لازم يبقى موجود: لما جربت [[copy a.txt missingdir\]] طلع [[The system cannot find the path specified.]] و [[0 file(s) copied.]]

---

## ٣. [[xcopy src src_backup /E /I]]: فولدر كامل

~~~cmd
xcopy src src_backup /E /I
~~~

~~~text الناتج (اتشغّل فعلًا)
src\app.js
src\utils\date.js
2 File(s) copied
~~~

~~~cmd
dir /s /b src_backup
~~~

~~~text الناتج (اتشغّل فعلًا)
C:\lab\src_backup\app.js
C:\lab\src_backup\empty
C:\lab\src_backup\utils
C:\lab\src_backup\utils\date.js
~~~

اتنسخ كل حاجة، حتى الفولدر الفاضي [[empty]]. الإضافتين:

### [[/E]]: كل الفولدرات حتى الفاضية

من غير أي إضافة، xcopy بينسخ ملفات أول مستوى بس. فيه اختيارين:

| الإضافة | بينسخ |
|---|---|
| [[/S]] | الفولدرات اللي جوه، **ما عدا الفاضية** |
| [[/E]] | الفولدرات اللي جوه كلها، حتى الفاضية |

جربت [[/S]] على نفس الفولدر: [[empty]] مااتنسخش.

### [[/I]]: الهدف فولدر

لو الهدف مش موجود، xcopy مش عارف انت عايز فولدر ولا ملف، فبيسأل. جربته من غير [[/I]]:

~~~text الناتج
Does src_q specify a file name
or directory name on the target
(F = file, D = directory)? D
~~~

[[/I]] بتجاوب D لوحدها، ومهمة جدًا في السكربتات عشان السكربت ميقفش مستني إجابة.

---

## ٤. ليه مينفعش [[copy]] لفولدر؟

~~~cmd
copy src src_copy
type src_copy
~~~

~~~text الناتج (اتشغّل فعلًا)
src\app.js
        1 file(s) copied.
app
~~~

[[copy]] نسخ الملفات اللي في أول مستوى من [[src]] بس، ولزقهم في **ملف واحد** اسمه [[src_copy]] (مش فولدر). فاتحه بـ [[type]] لقيت جواه محتوى [[app.js]]. وفولدر [[utils]] اتجاهل خالص.

---

### switches تانية لـ [[xcopy]]

اتجربت على [[src]] فيه [[a.txt]] و [[b.log]] و [[ro.txt]] (read-only) و [[h.txt]] (مخفي)، والهدف [[dst]]:

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[xcopy /l]] | اعرض اللي هيتنسخ من غير ما تنسخ | [[xcopy src dst /l /y]] طبع 3 أسامي و [[3 File(s)]] من غير كلمة copied، و dst فضل زي ما هو. ومن غير [[/y]] ولو فيه ملف بنفس الاسم، سأل [[Overwrite ... (Yes/No/All)?]] حتى في وضع /l |
| [[xcopy /q]] | متطبعش أسامي الملفات | طلع سطر واحد: [[3 File(s) copied]] |
| [[xcopy /u]] | انسخ بس الملفات اللي ليها نسخة في الهدف أصلًا (تحديث) | dst كان فيه a.txt بس، فاتنسخ هو لوحده: [[1 File(s) copied]] |
| [[xcopy /h]] | انسخ الملفات المخفية وملفات النظام كمان | من غيره h.txt متنسخش (3 ملفات)، ومعاه اتنسخوا 4 |
| [[xcopy /k]] | خلّي علامة read-only زي ما هي | من غيره ro.txt وصل من غير R، ومعاه [[attrib]] طلع عليه R |
| [[xcopy /exclude]] | [[/exclude:ex.txt]]: ملف فيه أجزاء أسامي تتشال، سطر لكل واحد | ex.txt فيه [[.log]]: اتنسخ a.txt و ro.txt بس |
| [[xcopy /p]] | اسأل قبل كل ملف | [[echo n| xcopy src\a.txt dst /p]] طلع [[src\a.txt (Y/N)? n]] و [[0 File(s) copied]] |
| [[xcopy /c]] | كمّل حتى لو ملف فشل | b.log مفتوح ومقفول من برنامج تاني: من غير /c وقف عند [[Sharing violation]] بـ errorlevel 4 ومنسخش ro.txt. ومعاه كمّل و [[2 File(s) copied]]، بس errorlevel طلع 0 |

خد بالك من آخر سطر: [[/c]] بيخبّي الفشل عن [[errorlevel]]، فسكربت backup بيعتمد على الرقم ده هيفتكر كله تمام. عشان كده [[robocopy]] أحسن للسكربتات.

---

### switches تانية لـ [[copy]]

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[copy /b]] | binary: انسخ الملف بايت ببايت لحد آخره | [[copy /b t.txt + t.txt both_b.txt]] (و [[t.txt]] فيه [[abc]] 5 bytes) عمل ملف 10 bytes بالظبط. ده الشكل الصح لما تلزق ملفات مع بعض ([[+]])، خصوصًا الصور والـ zip والأجزاء المقسومة |
| [[copy /a]] | ASCII: اعتبر الملف نص، و [[Ctrl+Z]] (بايت [[0x1A]]) آخره | [[copy /a t.txt + t.txt both_a.txt]] عمل 11 bytes: زوّد بايت [[0x1A]] في الآخر. وملف 3 bytes ([[A]] ثم [[0x1A]] ثم [[B]]) بـ [[copy /a]] طلع 2 bytes: وقف عند الـ [[0x1A]] ورمى [[B]]. وبـ [[copy /b]] فضل 3. فـ [[/a]] بيبوّظ أي ملف مش نص؛ الافتراضي للنسخ العادي [[/b]]، وللـ [[+]] [[/a]] (من [[copy /?]]؛ عشان كده اكتب [[/b]] بنفسك وانت بتلزق) |
| [[copy /v]] | verify: اتأكد إن النسخة اتكتبت صح | [[copy /v t.txt v.txt]] طبع [[1 file(s) copied.]] زي العادي. على NTFS الديسك نفسه بيتأكد، فمش هتشوف فرق غير إنه أبطأ مع الملفات الكبيرة |
| [[copy /z]] | restartable: لو النسخ على الشبكة اتقطع، يكمّل من مكانه | [[copy /z t.txt z.txt]] طبع [[0% copied]] وبعدين [[100% copied]] و [[1 file(s) copied.]]: بيكتب نسبة التقدم. مفيد لملف كبير على share بيقطع. لفولدرات كاملة [[robocopy /z]] |

---

### [[replace]]: بدّل الملفات اللي موجودة بس، أو ضيف الناقص بس

[[replace]] أمر قديم بيعمل حاجة واحدة كويس: ياخد ملفات من مكان ويحطها مكان تاني **حسب هي موجودة هناك ولا لأ**. اتجرب على فولدر [[new]] فيه [[app.cfg]] و [[extra.cfg]] (نسخة v2)، وفولدر [[dst]] فيه [[app.cfg]] و [[sub\app.cfg]] (نسخة v1):

| الشكل | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[replace new\*.cfg dst]] | بدّل **بس** الملفات اللي ليها نفس الاسم في الهدف | طبع [[Replacing C:\lab\dst\app.cfg]] بس، و [[extra.cfg]] متنسخش لأنه مش موجود في [[dst]]. و [[type dst\app.cfg]] بقى [[v2]] |
| [[replace /s]] | دوّر في الفولدرات اللي جوه الهدف كمان | [[replace new\app.cfg dst /s]] بدّل [[dst\app.cfg]] و [[dst\sub\app.cfg]] الاتنين: تحديث ملف إعدادات في كل نسخ مشروع مرة واحدة |
| [[replace /a]] | العكس: ضيف **بس** الملفات اللي **مش** موجودة في الهدف | [[replace new\*.cfg dst /a]] طبع [[Adding C:\lab\dst\extra.cfg]] بس، ومقربش من [[app.cfg]]. ينفع تكمّل بيه الملفات الناقصة من غير ما تلمس اللي اتعدّل |
| [[replace /u]] | بدّل بس لو الملف في الهدف **أقدم** من المصدر | [[dst\app.cfg]] تاريخه 2030 (أحدث): [[replace new\app.cfg dst /u]] مطبعش حاجة وفضل [[v1]]. ده بيحمي تعديل اتعمل في الهدف |
| [[replace /p]] | اسأل قبل كل ملف | [[echo n| replace new\app.cfg dst /p]] طبع [[Replace C:\lab\dst\app.cfg? (Y/N) n]] ومبدّلش |

و [[/a]] مبيمشيش مع [[/s]] ولا [[/u]]: [[replace new\app.cfg dst /a /s]] طلّع [[Invalid parameter combination]] وكود 11. وخد بالك: مصدر مش موجود ([[replace new\nothere.cfg dst]]) مطبعش حاجة ورجّع 0 على Build 26300، فمتعتمدش على الكود لوحده.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| ملف باسم جديد | [[copy .env.example .env]] |
| ملفات لفولدر موجود | [[copy *.txt backup\]] |
| فولدر كامل | [[xcopy src src_backup /E /I]] |
| من غير سؤال لو الملف موجود | ضيف [[/Y]] |

| الإضافة | معناها |
|---|---|
| [[/E]] | كل الفولدرات اللي جوه حتى الفاضية |
| [[/S]] | الفولدرات اللي جوه ما عدا الفاضية |
| [[/I]] | الهدف فولدر، متسألش |
| [[/Y]] | اكتب فوق الموجود من غير سؤال |
| [[/D]] | انسخ الأحدث بس |

في bash: [[cp .env.example .env]] و [[cp -r src src_backup]]. وللفولدرات الكبيرة robocopy (الدرس اللي بعده) أحسن.`,
          lines: [
            R`بينسخ [[.env.example]] لملف جديد اسمه [[.env]] في نفس الفولدر، والأصل بيفضل زي ما هو. لو [[.env]] موجود: وانت كاتب بإيدك بيسألك [[Overwrite .env? (Yes/No/All)]]، لكن جوه ملف .bat بيكتب فوقه **من غير ما يسأل**، فاحميه بـ [[if not exist .env]].`,
            R`[[*.txt]] يعني كل ملف امتداده txt في الفولدر ده، و [[\]] في آخر [[backup\]] بتقول «ده فولدر». لو الفولدر مش موجود بيطلع [[The system cannot find the path specified.]] ومش بينسخ حاجة. أما من غير الـ [[\]] ومفيش فولدر، [[copy]] بيلزق كل الملفات في ملف واحد اسمه [[backup]] من غير تحذير.`,
            R`[[xcopy]] بينسخ فولدر كامل. [[/E]] بيدخل كل الفولدرات الفرعية وبينسخها حتى الفاضية، و [[/I]] بيقول «الهدف فولدر» فمش بيسألك ملف ولا فولدر لما [[src_backup]] ميكونش موجود. خد بالك إنه بيسيب الملفات المخفية وملفات السيستم إلا لو ضفت [[/H]].`,
          ],
          sol: R`[[xcopy app app_copy /E /I]] هيطبع مسار كل ملف بيتنسخ زي [[app\src\server.js]]، وفي الآخر [[3 File(s) copied]] (الرقم حسب ملفاتك). [[dir /s /b app_copy]] يأكدلك إن كل حاجة اتنسخت.

لو نسيت [[/I]] و app_copy مش موجود، xcopy هيسألك [[Does app_copy specify a file name or directory name on the target (F = file, D = directory)?]]، والإجابة D. ولو نسيت [[/E]]، الفولدرات الفاضية (زي public لو فاضي) مش هتتنسخ. ولو استخدمت [[copy app app_copy]] و app_copy مش موجود، copy مش بيعمل فولدر: بيلزق ملفات أول مستوى كلها ورا بعض في ملف واحد اسمه app_copy ويقول [[1 file(s) copied.]] (جربتها). ولو app_copy فولدر موجود، بينسخ ملفات أول مستوى بس من غير الفولدرات اللي جوه.`
        },
        {
          cmd: "robocopy",
          ref: [{ t: "Microsoft Learn: robocopy", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/robocopy" }],
          title: "نسخ قوي للفولدرات الكبيرة",
          desc: R`[[robocopy]] (من Robust Copy) أقوى أداة نسخ في ويندوز: بينسخ فولدرات كاملة، وبيعيد المحاولة لو ملف مشغول، وبيكمّل من مكان ما وقف، وفي التشغيلة التانية بينسخ اللي اتغير بس. الشكل: المصدر، والهدف، والإضافات (وكلها فولدرات، مش ملفات). المقابل في لينكس [[rsync]].

[[/E]] انسخ كل الفولدرات اللي جوه حتى الفاضية. و [[/MIR]] (من mirror) بيخلي الهدف نسخة طبق الأصل: اللي اتضاف يتنسخ، واللي اتمسح من المصدر يتمسح من الهدف كمان. و [[/XD node_modules]] استثني أي فولدر بالاسم ده، و [[/XF *.log]] استثني ملفات.

تحذير [[/MIR]]: لو قلبت المصدر والهدف بالغلط، أو كتبت هدف فيه ملفات تانية مهمة، هيمسحها من غير سؤال. جرّب الأول بـ [[/L]]: بيطبع هيعمل إيه من غير ما يعمل حاجة. وفخ تاني: robocopy بيرجع errorlevel 1 لما ينسخ بنجاح، والفشل الحقيقي من 8 وطالع.`,
          example: R`robocopy src D:\backup\src /E
robocopy src D:\backup\src /MIR /XD node_modules`,
          try: "اعمل robocopy لـ app لفولدر تاني مع استبعاد node_modules.",
          flag: "danger",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[robocopy app bk /E /XD node_modules]] مرتين ورا بعض، وبعدين حط ملف زيادة [[bk\old.txt]] وشغّله تالت مرة. اكتب [[errorlevel]] التلاتة.`, done: R`[[1]] (نسخ ملفات) ثم [[0]] (مفيش جديد) ثم [[2]] (لقى ملف زيادة في الهدف ومسحهوش، لأن [[/E]] مش [[/MIR]]). ولا واحد فيهم فشل: الفشل من 8 وطالع.`, sol: R`~~~bat r1.bat
@echo off
robocopy app bk /E /XD node_modules >nul
echo rc=%errorlevel%
robocopy app bk /E /XD node_modules >nul
echo rc=%errorlevel%
echo old>bk\old.txt
robocopy app bk /E /XD node_modules >nul
echo rc=%errorlevel%
~~~

~~~text الناتج
rc=1
rc=0
rc=2
~~~

كود [[robocopy]] **bits** مش «صفر = نجاح»: 1 = نسخ ملفات، 0 = مفيش جديد، 2 = فيه ملفات زيادة في الهدف (Extra) ومحدش مسحها لأن [[/E]] مبيمسحش، و 4 = mismatch، و 8 وطالع = فشل. فالتلاتة نجاح. سكربت بيقول [[if errorlevel 1 echo failed]] بعد robocopy هيقول «فشل» في أول نسخة ناجحة.` },
            { lvl: 'سريع', t: R`**اشرحها:** [[robocopy nofolder bk2 /E]] طلّع كود 16، و [[robocopy app\src\a.js bk4]] طلّع 16 برضه. اقرا السطرين واكتب الغلطة في كل واحد.`, done: R`[[ERROR 2 (0x00000002) Accessing Source Directory ...\nofolder\]] (المصدر مش موجود)، و [[ERROR 267 (0x0000010B) Accessing Source Directory ...\a.js\]] و [[The directory name is invalid.]]: المصدر لازم فولدر. الملف بيتكتب بعد الهدف: [[robocopy app\src bk3 a.js]] نسخه وكود 1.`, sol: R`~~~bat r2.bat
@echo off
robocopy nofolder bk2 /E | findstr /c:"ERROR"
robocopy nofolder bk2 /E >nul
echo rc=%errorlevel%
robocopy app\src\a.js bk4 | findstr /c:"ERROR" /c:"invalid"
robocopy app\src bk3 a.js >nul
echo rc=%errorlevel%
~~~

~~~text الناتج
2026/12/23 03:41:07 ERROR 2 (0x00000002) Accessing Source Directory C:\lab\nofolder\
rc=16
2026/12/23 03:41:07 ERROR 267 (0x0000010B) Accessing Source Directory C:\lab\app\src\a.js\
The directory name is invalid.
rc=1
~~~

- [[ERROR 2]] = الملف/الفولدر مش موجود: المصدر غلط.
- [[ERROR 267]] = [[The directory name is invalid.]]: robocopy ضاف [[\]] لـ [[a.js]] لأنه **دايمًا** بيعتبر المصدر فولدر.
- الصح: الفولدر أولًا، والهدف، وبعدين اسم الملف (أو pattern): [[robocopy app\src bk3 a.js]] نسخه بكود 1.

وأرقام [[ERROR n]] هي أكواد ويندوز العامة: [[net helpmsg 267]] بيطبع نفس الجملة.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** قبل [[/MIR]] شغّل نفس الأمر بـ [[/L]]، وبعدين من غيره. اطبع [[if exist bk\old.txt]] بعد كل واحد.`, done: R`[[/L]] طبع [[*EXTRA File ... old.txt]] وكود 2 والملف لسه موجود، ومن غير [[/L]] نفس السطر ونفس الكود بس [[old deleted]]. [[/L]] بيوريك اللي هيتمسح بالظبط من غير ما يلمس حاجة.`, sol: R`~~~bat r3.bat
@echo off
robocopy app bk /MIR /XD node_modules /L /NJH /NJS /NDL /NP
echo rc=%errorlevel%
if exist bk\old.txt (echo old still there) else (echo old deleted)
robocopy app bk /MIR /XD node_modules /NJH /NJS /NDL /NP
echo rc=%errorlevel%
if exist bk\old.txt (echo old still there) else (echo old deleted)
~~~

~~~text الناتج
	  *EXTRA File 		       5	C:\lab\bk\old.txt
rc=2
old still there
	  *EXTRA File 		       5	C:\lab\bk\old.txt
rc=2
old deleted
~~~

نفس السطر ونفس الكود في المرتين، والفرق الوحيد إن [[/L]] مسابش حاجة تتمسح. [[/MIR]] = [[/E]] + [[/PURGE]]: أي حاجة في الهدف مش في المصدر بتتمسح، فلو كتبت المصدر والهدف بالعكس هيمسح شغلك. اقرا سطور [[*EXTRA]] في [[/L]] الأول دايمًا.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[bk\debug.log]] موجود من نسخة قديمة، وشغّلت [[robocopy app bk /MIR /XF *.log]]. [[/MIR]] هيمسحه عشان الـ [[*.log]] مستثناة؟`, done: R`لأ، فضل موجود ([[debug.log kept in bk]]) والكود 3 (1 نسخ ملف جديد + 2 لسه فيه ملف زيادة في الهدف): المستثنى بـ [[/XF]] و [[/XD]] مستثنى من النسخ **ومن المسح** كمان. فلو عايز تنضّف الهدف من اللوجات، امسحها بنفسك.`, sol: R`~~~bat r4.bat
@echo off
echo log>bk\debug.log
echo z>app\new.js
robocopy app bk /MIR /XD node_modules /XF *.log >nul
echo rc=%errorlevel%
if exist bk\debug.log echo debug.log kept in bk
~~~

~~~text الناتج
rc=3
debug.log kept in bk
~~~

مبيمسحهوش: الملف اللي بتستثنيه بـ [[/XF]] (أو فولدر بـ [[/XD]]) مستثنى من النسخ **ومن المسح** كمان، فـ [[/MIR]] سابه. والكود 3 = 1 (نسخ [[new.js]]) + 2 (لسه فيه ملف زيادة في الهدف). لو عايز الهدف نضيف من اللوجات القديمة امسحها بنفسك، أو شغّل مرة من غير [[/XF]].` },
            { lvl: 'تطبيق', t: R`**refactor:** الناتج الافتراضي لـ robocopy صفحة كاملة. خليه سطر واحد لكل ملف بس، أو ولا سطر خالص، من غير ما تغيّر اللي بيتنسخ.`, done: R`[[/NJH /NJS /NDL /NP]] شالوا الهيدر والملخص وأسامي الفولدرات ونسبة التقدم، و [[/NFL]] كمان شال أسامي الملفات. الكود (1 أو 0) زي ما هو، فاللي بيقرر النجاح هو [[errorlevel]] مش الكلام.`, sol: R`~~~cmd
robocopy app bk /MIR /XD node_modules /NJH /NJS /NDL /NP
echo %errorlevel%
robocopy app bk /MIR /XD node_modules /NJH /NJS /NDL /NP /NFL
echo %errorlevel%
~~~

~~~text الناتج
	    New File  		       3	C:\lab\app\q.js
3

1
~~~

| الـ switch | بيشيل |
|---|---|
| [[/NJH]] | هيدر الشغلانة (Started و Source و Options) |
| [[/NJS]] | جدول الملخص في الآخر |
| [[/NDL]] | سطور الفولدرات |
| [[/NP]] | نسبة التقدم [[100%]] اللي بتبوّظ اللوجات |
| [[/NFL]] | سطور الملفات كمان، فمبيطلعش ولا سطر |

اللي بيتنسخ زي ما هو والكود بيتحسب عادي. ولما محتاج تفاصيل وانت مش باصص: [[/LOG+:file]] بيكتب الكلام في ملف والشاشة فاضية.` },
            { lvl: 'تحدي', t: R`**ابني:** [[backup.bat "source" "dest" [dry]]] بـ [[robocopy /MIR /XD node_modules .git /R:1 /W:1]] و [[/LOG+:]]، وكود 8 أو أكتر = فشل، وسطر في [[backup.log]] لكل تشغيلة، و [[dry]] يحط [[/L]].`, done: R`[[backup.bat]] لوحده: usage وكود 2. [[dry]]: [[OK rc=1 /L]] والهدف متعملش. أول تشغيلة [[rc=1]] والتانية [[rc=0]]، وملف زيادة في الهدف [[rc=2]] واتمسح، ومصدر مش موجود [[FAIL]] وكود 2. والسكربت نفسه بيخرج 0 في كل حالات النجاح (مش 1 زي robocopy).`, sol: R`~~~bat backup.bat
@echo off
rem backup.bat "source" "dest" [dry] : mirror source to dest, log every run
setlocal
set "LOG=%~dp0backup.log"
if "%~2"=="" (
  echo usage: backup.bat "source" "dest" [dry]
  exit /b 2
)
set "DRY="
if /i "%~3"=="dry" set "DRY=/L"
robocopy "%~1" "%~2" /MIR /XD node_modules .git /R:1 /W:1 /NP /LOG+:"%LOG%" %DRY% >nul
set "RC=%errorlevel%"
if %RC% GEQ 8 (
  >>"%LOG%" echo %date% %time:~0,8% FAIL rc=%RC% "%~1"
  echo FAIL rc=%RC% - see %LOG%
  exit /b 2
)
>>"%LOG%" echo %date% %time:~0,8% OK rc=%RC% %DRY%
echo OK rc=%RC% %DRY%
exit /b 0
~~~

~~~text الناتج: من غير args، dry، مرتين، ملف زيادة، مصدر غلط
usage: backup.bat "source" "dest" [dry]
OK rc=1 /L
OK rc=1
OK rc=0
OK rc=2
FAIL rc=16 - see C:\lab\backup.log
~~~

والأكواد: 2 ثم 0 (والهدف متعملش بعد [[dry]]) ثم 0 و 0 و 0 (و [[extra.txt]] اتمسح) ثم 2. وفي [[backup.log]] سطور robocopy نفسها وسطر الحكم بتاعنا:

~~~text findstr /c:" OK " /c:" FAIL " backup.log
Wed 12/23/2026  3:41:25 OK rc=1 /L
Wed 12/23/2026  3:41:25 OK rc=1
Wed 12/23/2026  3:41:25 OK rc=0
Wed 12/23/2026  3:41:25 OK rc=2
Wed 12/23/2026  3:41:25 FAIL rc=16 "nofolder"
~~~

- [[set "RC=%errorlevel%"]] على طول بعد robocopy، قبل أي أمر تاني يغيّره.
- [[GEQ 8]] هو الحد الرسمي للفشل، والسكربت بيترجم: أي نجاح = 0، فاللي بيشغّله (Task Scheduler مثلًا) يفهم.
- [[/R:1 /W:1]]: الافتراضي مليون محاولة و ٣٠ ثانية بينهم، فملف مقفول كان هيعلّق السكربت أيام.` },
          ],
          deep: {
            why: "أقوى أداة نسخ في ويندوز. بتدعم retry، ومسح المحذوف في الهدف، وresume لو قُطع.",
            how: R`[[robocopy source dest /mir]] الأقوى: بيعمل mirror. يعني إيه أضفته في الـ source بيتضاف، وإيه مسحته بيتمسح من الـ dest. مفيد للـ backup والـ sync.

[[ /e]] ينسخ الفولدرات الفاضية كمان. [[/xo]] (exclude older) ميكتبش فوق ملف في الـ dest لو هو أحدث من اللي في المصدر؛ من غيره robocopy بيكتب فوقه بالقديم. [[/log:log.txt]] يحفظ report.

بيشتغل بدون صلاحيات Admin في معظم الحالات، وبيعيد المحاولة لو الملف مشغول.`,
            when: "backup يومي أو أسبوعي. نقل مشروع كبير. sync بين فولدرين.",
            mistakes: "[[/mir]] بيمسح من الـ dest أي حاجة مش في الـ source. متستخدمهوش لو الـ dest فيه ملفات زيادة عن قصد."
          },
          teach: R`## الفكرة

[[robocopy]] (من Robust Copy) بينسخ فولدر لفولدر، وأهم ميزة فيه إنه في المرة التانية بينسخ **اللي اتغير بس**. الشكل: [[robocopy المصدر الهدف الإضافات]]، والمصدر والهدف فولدرات دايمًا.

اتجرب في CMD على ويندوز 11 على فولدر [[src]] فيه [[app.js]] و [[utils\date.js]] و [[node_modules\lib\index.js]]. والهدف كان [[backup\src]] جنبه بدل [[D:\backup\src]] اللي في المثال (نفس الكلام بالظبط، بس من غير ما نكتب على درايف تاني).

---

## ١. [[robocopy src backup\src /E]]: أول نسخة

~~~cmd
robocopy src backup\src /E
~~~

الناتج طويل، فهنقراه جزء جزء.

### الهيدر

~~~text الجزء الأول
   ROBOCOPY     ::     Robust File Copy for Windows
  Started : Tuesday, October 6, 2026 10:37:42 AM
   Source : C:\lab\src\
     Dest : C:\lab\backup\src\
    Files : *.*
  Options : *.* /S /E /DCOPY:DA /COPY:DAT /R:1000000 /W:30
~~~

- [[Source]] و [[Dest]]: المصدر والهدف بالمسار الكامل. **اقراهم كويس قبل أي حاجة**.
- [[Files : *.*]] كل الملفات.
- [[Options]] الإضافات اللي اشتغل بيها، ومنها حاجات محطتهاش: [[/R:1000000]] يعيد المحاولة مليون مرة لو ملف مشغول، و [[/W:30]] يستنى ٣٠ ثانية بين كل محاولة. (لو ملف مقفول فعلًا، ده ممكن يعلّقه. [[/R:2 /W:1]] بتقلّلهم.)

### الملفات

~~~text الجزء التاني
	  New Dir          1	C:\lab\src\
	    New File  		       5	app.js
	  New Dir          0	C:\lab\src\node_modules\
	  New Dir          1	C:\lab\src\node_modules\lib\
	    New File  		       5	index.js
	  New Dir          1	C:\lab\src\utils\
	    New File  		       6	date.js
~~~

[[New Dir]] فولدر جديد والرقم جنبه عدد الملفات فيه، و [[New File]] ملف جديد والرقم حجمه بالـ byte.

### الملخص

~~~text الجزء التالت (اتشغّل فعلًا)
               Total    Copied   Skipped  Mismatch    FAILED    Extras
    Dirs :         4         4         0         0         0         0
   Files :         3         3         0         0         0         0
   Bytes :        16        16         0         0         0         0
~~~

| العمود | معناه |
|---|---|
| [[Total]] | كام حاجة في المصدر |
| [[Copied]] | اتنسخ فعلًا في المرة دي (جديد أو اتغيّر) |
| [[Skipped]] | اتساب لأنه زي اللي في الهدف بالظبط |
| [[FAILED]] | فشل، وده اللي لازم يبقى 0 |
| [[Extras]] | موجود في الهدف ومش في المصدر |

---

## ٢. نفس الأمر تاني

~~~text الملخص في المرة التانية (اتشغّل فعلًا)
               Total    Copied   Skipped  Mismatch    FAILED    Extras
    Dirs :         4         0         4         0         0         0
   Files :         3         0         3         0         0         0
~~~

[[Copied]] بقى 0 وكله [[Skipped]]: robocopy قارن الحجم ووقت التعديل لكل ملف، ولقى مفيش حاجة اتغيرت. ده اللي بيخلي باك أب يومي لفولدر كبير ياخد ثواني.

---

## ٣. [[/MIR /XD node_modules]]: نسخة طبق الأصل

مسحت [[utils\date.js]] من المصدر وعملت [[new.js]] جديد. قبل [[/MIR]] لازم تجرب بـ [[/L]] (من list): بيطبع هيعمل إيه **من غير ما يعمل حاجة**:

~~~cmd
robocopy src backup\src /MIR /XD node_modules /L
~~~

~~~text الناتج (الملفات)
	    New File  		       5	C:\lab\src\new.js
	  *EXTRA File 		       6	C:\lab\backup\src\utils\date.js
~~~

- [[New File]]: [[new.js]] هيتنسخ.
- [[*EXTRA File]]: [[date.js]] موجود في الهدف ومش في المصدر، و [[/MIR]] **هيمسحه من الهدف**.

لما شغلته من غير [[/L]] ده اللي حصل بالظبط: [[new.js]] اتنسخ و [[date.js]] اتمسح من الباك أب.

### الإضافتين

- [[/MIR]] (من mirror، مراية): الهدف يبقى نسخة طبق الأصل من المصدر، يعني [[/E]] ومعاها «امسح من الهدف أي حاجة مش في المصدر».
- [[/XD node_modules]] (من eXclude Directory): متلمسش أي فولدر اسمه كده. ولاحظت إن [[backup\src\node_modules]] اللي كان اتنسخ في الأول **فضل موجود** ومااتمسحش، لأن الفولدرات المستثناة مش بتتنسخ ولا بتتمسح.

> [[/MIR]] لو المصدر فاضي أو كتبته غلط، هيمسح الهدف كله عشان يبقى «زيه». عشان كده [[/L]] الأول دايمًا.

---

## ٤. الـ exit code بتاع robocopy

| الرقم | معناه (اللي ظهر عندي) |
|---|---|
| 0 | مفيش حاجة اتغيرت (المرة التانية) |
| 1 | اتنسخت ملفات بنجاح (المرة الأولى) |
| 3 | 1 + 2: اتنسخ، وكان فيه Extras (مع [[/MIR]]) |
| 16 | خطأ جامد: [[robocopy nothing backup\x /E]] طلع [[ERROR 2 (0x00000002) Accessing Source Directory]] |

الرقم ده مجموع علامات، وأي حاجة من 8 وطالع فشل حقيقي. فـ [[robocopy ... && echo ok]] غلط هنا، لأن 1 (نجاح) بيتحسب فشل في [[&&]]. في السكربت: [[if %errorlevel% geq 8 echo FAILED]].

---

## ٥. باقي الـ switches: اتجرّبت واحد واحد

اتجربت في CMD على ويندوز 11 من غير أدمن، على فولدر [[src]] فيه [[one.txt]] و [[a\two.txt]] و [[a\deep\three.log]] وفولدر فاضي [[empty]]. وكل [[errorlevel]] اتطبع **على سطر لوحده** بعد الأمر: لو كتبت [[robocopy src d1 /S >nul & echo %errorlevel%]] على سطر واحد هتشوف الرقم القديم، لأن CMD بيفك [[%errorlevel%]] للسطر كله قبل ما robocopy يشتغل (أول تشغيلة للمعمل ده طلّعت [[rc=0]] في كل حتة بسبب كده).

### إيه اللي يتنسخ

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[robocopy /s]] | الفولدرات اللي جوه **ما عدا الفاضية** | [[robocopy src d1 /S]]: كود 1 و [[empty]] متعملش، ونفس الأمر بـ [[/E]] عمله |
| [[robocopy /copy]] | إيه اللي يتنسخ من كل ملف: [[D]] البيانات، [[A]] الـ attributes، [[T]] الوقت، و [[S]] الصلاحيات، و [[O]] المالك، و [[U]] الـ auditing. الافتراضي [[/COPY:DAT]] | [[robocopy src e6 one.txt /COPY:D]] على ملف مخفي: الملف وصل **برضه** [[H]] وبوقته القديم (2020-01-02)، زي [[/COPY:DAT]] بالظبط. يعني على ويندوز 11 الملف العادي بيتنسخ بالـ attributes والوقت مهما كتبت، والفرق الحقيقي في [[S]] و [[O]] و [[U]] ([[/COPYALL]] = [[DATSOU]])، و [[O]] و [[U]] محتاجين صلاحيات أدمن |
| [[robocopy /dcopy]] | نفس الفكرة للفولدرات: [[D]] و [[A]] و [[T]]، والافتراضي [[/DCOPY:DA]] | [[robocopy src g1 /E /DCOPY:DAT]]: فولدر [[a]] وصل بتاريخه 2020-01-02. ولما جربت [[/NODCOPY]] الفولدر وصل برضه بنفس التاريخ، لأن الفولدر بياخد وقت آخر ملف اتكتب فيه وقت النسخ لما الملفات قديمة. فمتعتمدش على الفرق ده من غير ما تجرّبه على بياناتك |
| [[robocopy /a+]] | ضيف attribute للملفات اللي اتنسخت: [[/A+:R]] | [[robocopy src d10 one.txt /A+:R]]: [[attrib d10\one.txt]] طلّع [[A    R]]: النسخة بقت read-only والأصل زي ما هو. مفيد لأرشيف محدش يعدّل فيه بالغلط |
| [[robocopy /a-]] | شيل attribute من النسخ: [[/A-:R]] | الأصل [[+r]] و [[robocopy src d11 one.txt /A-:R]]: النسخة طلعت [[A]] بس، من غير R |
| [[robocopy /xj]] | متدخلش في الـ junctions والـ symbolic links | فولدر [[withj]] فيه junction اسمه [[link]] رايح لفولدر تاني (اتعمل بـ [[mklink /J]] من غير أدمن). من غير [[/XJ]] نسخ [[withj\link\r.txt]] كأنه فولدر عادي، ومعاه نسخ [[w.txt]] بس. ومن غيره ممكن junction يشاور على فولدر فوقه فـ robocopy يلف في دايرة |

### نقل بدل نسخ، ومسح الزيادة

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[robocopy /mov]] | انقل **الملفات**: امسحها من المصدر بعد ما تتنسخ | [[robocopy m1src m1dst /E /MOV]]: كود 1، و [[dir /s /b m1src]] طلّع الفولدرات بس ([[a]] و [[empty]] و [[a\deep]]) من غير ولا ملف |
| [[robocopy /move]] | انقل الملفات **والفولدرات** | [[robocopy m2src m2dst /E /MOVE]]: كود 1، و [[m2src]] نفسه اختفى |
| [[robocopy /purge]] | امسح من الهدف اللي مش في المصدر، من غير ما يلزم [[/MIR]] | [[robocopy src d2 /PURGE]] لوحده: مسح [[d2\extra.txt]] (كود 2)، بس ساب [[d2\a\old]]، لأن من غير [[/S]] أو [[/E]] هو بيبص على أول مستوى بس. [[/E /PURGE]] = [[/MIR]] |

### هينسخ إيه لو الملف موجود في الهدف

اتجربت بـ [[/L]] على 3 ملفات موجودة في الاتنين: [[changed.txt]] بنفس الوقت وحجم مختلف، و [[newer.txt]] المصدر أحدث، و [[older.txt]] المصدر أقدم. [[robocopy s d /L]] من غير حاجة طبع التلاتة: [[Changed]] و [[Newer]] و [[Older]]:

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[robocopy /xc]] | سيب الملفات اللي **اتغيّر حجمها** ووقتها زي ما هو | [[Changed]] اختفى وفضل [[Newer]] و [[Older]] |
| [[robocopy /xn]] | سيب الملفات اللي **المصدر فيها أحدث** | [[Newer]] اختفى |
| [[robocopy /xo]] | سيب الملفات اللي **المصدر فيها أقدم** من الهدف | [[Older]] اختفى: النسخة الأحدث في الهدف (حد عدّل فيها هناك) مش هتتكتب فوقها بالقديم. ده أهم واحد فيهم لما فولدرين بيتعدّلوا من الناحيتين |
| [[robocopy /maxage]] | انسخ الملفات الأحدث من [[n]] يوم بس ([[/MAXAGE:30]])، أو تاريخ [[YYYYMMDD]] | [[old.txt]] اتعدّل من 40 يوم و [[fresh.txt]] النهارده: [[/MAXAGE:30]] نسخ [[fresh.txt]] بس |
| [[robocopy /minage]] | العكس: الأقدم من [[n]] يوم بس | [[/MINAGE:30]] نسخ [[old.txt]] بس. مفيد لأرشفة الحاجات القديمة: [[/MINAGE:90 /MOV]] |
| [[robocopy /fft]] | اعتبر أوقات الملفات بدقة ثانيتين (زي FAT) | على NTFS مفيش فرق في الناتج. فايدته لما الهدف فلاشة FAT32 أو NAS: من غيره كل ملف بيبان [[Newer]] في كل تشغيلة (فرق ثانية) فبيتنسخ تاني على الفاضي |

### السرعة والملفات الكبيرة

| الـ switch | بيعمل إيه | جربته |
|---|---|---|
| [[robocopy /z]] | restartable mode: لو النسخ اتقطع في نص ملف كبير، المرة الجاية يكمّل منه مش من الأول | [[robocopy src d3 /E /Z]] (اتشغّل فعلًا): نسخ عادي وكود 1. أبطأ شوية على الملفات الصغيرة، فاستخدمه للملفات الكبيرة على شبكة بتقطع |
| [[robocopy /b]] | backup mode: بيقرا الملفات حتى لو الصلاحيات بتمنعك، بصلاحية Backup بتاعة الأدمن | (اتشغّل فعلًا) من نافذة عادية: [[ERROR : You do not have the Backup and Restore Files user rights.]] وكود 16 |
| [[robocopy /zb]] | [[/Z]]، ولو اترفض الوصول لملف يجرّب [[/B]] | (اتشغّل فعلًا) من نافذة عادية: نفس رسالة [[/B]] وكود 16، لأنه بيتأكد من الصلاحية في الأول. في نافذة أدمن بيشتغل (من الوثائق) |
| [[robocopy /mt]] | انسخ بأكتر من thread ([[/MT:16]])، والافتراضي لو كتبته من غير رقم 8 | (اتشغّل فعلًا) [[robocopy src d12 /E /MT:4]]: سطر [[Options]] فيه [[/MT:4]] والـ 3 ملفات اتنسخوا. بيفرق مع آلاف الملفات الصغيرة، ومبيمشيش مع [[/IPG]] |
| [[robocopy /iorate]] | حدّ أقصى للسرعة ([[/IoRate:1M]] = 1 ميجا في الثانية) عشان النسخ ميخنقش الديسك أو الشبكة | (اتشغّل فعلًا) [[robocopy src d13 /E /IoRate:1M]]: [[Options]] كتب [[/IoRate:1048576]]. موجود في ويندوز 11 الجديد بس، والقديم بيقول [[Invalid Parameter]] |

### الناتج واللوج

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[robocopy /np]] | شيل نسبة التقدم [[100%]] | من غيره كل ملف وراه سطر [[100%]]، ومعاه لأ. ولما الناتج رايح لوج لازم تحطه، وإلا اللوج يتملي نِسب |
| [[robocopy /eta]] | اطبع الوقت المتوقع لكل ملف وهو بيتنسخ | على ملفات صغيرة الناتج زي العادي بالظبط، لأن الملف بيخلص قبل ما يتحسب وقت. بيبان مع ملفات بالجيجا |
| [[robocopy /nfl]] | متطبعش أسامي الملفات | [[robocopy src nf1 /E /NJH /NJS /NFL]] طبع سطور [[New Dir]] الأربعة بس |
| [[robocopy /ndl]] | متطبعش أسامي الفولدرات | نفس الأمر بـ [[/NDL]] طبع سطور [[New File]] التلاتة بس |
| [[robocopy /log]] | اكتب الناتج في ملف بدل الشاشة، و**امسح** اللي كان فيه | الشاشة طبعت [[Log File : C:\lab\run.log]] بس. أول تشغيلة 32 سطر، والتانية (مفيش جديد) 25 سطر: الملف اتكتب من الأول |
| [[robocopy /log+]] | زي [[/LOG]] بس **ضيف** على الملف | بعد التشغيلة التانية بـ [[/LOG+:run.log]] بقى 51 سطر. ده اللي ينفع لباك أب يومي عايز تاريخه كله |
| [[robocopy /tee]] | مع [[/LOG]]: اطبع على الشاشة **وكمان** في الملف | [[robocopy s lg2 /LOG:tee.log /TEE /NJH /NJS]]: الشاشة فيها الملفات وسطور [[100%]]، و [[tee.log]] فيه 5 سطور من غير النِّسب |

### بيتجمّعوا إزاي

باك أب يومي لفولدر شغل (كل switch فيه من الجداول اللي فوق): [[robocopy work bk\work /E /XO /R:1 /W:1 /NP /LOG+:bk\work.log]]. [[/XO]] عشان لو عدّلت حاجة في الباك أب نفسه متتكتبش فوقها، و [[/LOG+]] عشان كل يوم يتضاف للوج، و [[/NP]] عشان اللوج يفضل نضيف.

---

## الخلاصة

| الإضافة | معناها |
|---|---|
| [[/E]] | كل الفولدرات حتى الفاضية |
| [[/MIR]] | مراية: انسخ وامسح الزيادة من الهدف |
| [[/XD اسم]] | استثني أي فولدر بالاسم ده في أي مستوى (زي [[node_modules]]) |
| [[/XF *.log]] | استثني الملفات اللي بتطابق الاسم أو الـ wildcard ده |
| [[/L]] | اعرض بس، متعملش حاجة |
| [[/R:2 /W:1]] | محاولتين بس، ثانية بينهم |

المقابل في لينكس [[rsync -a --delete]].`,
          lines: [
            R`بينسخ [[src]] لـ [[D:\backup\src]] بكل الفولدرات الفرعية حتى الفاضية ([[/E]])، وبيعمل الهدف لو مش موجود. لو شغّلته تاني بيعدّي الملفات اللي ما اتغيّرتش ([[Skipped]]) وينسخ الجديد والمتغيّر بس، فلو النسخ اتقطع في النص كمّل بنفس الأمر.`,
            R`[[/MIR]] (mirror) بيخلي الهدف نسخة طبق الأصل من المصدر: زي [[/E]]، وكمان **بيمسح** من الهدف أي حاجة مش موجودة في المصدر، فلو كتبت هدف غلط هيمسح اللي فيه. و [[/XD node_modules]] (exclude directory) بيستثني أي فولدر بالاسم ده في أي مستوى، فمش هتنسخ آلاف الملفات اللي [[npm install]] بيرجّعها.`,
          ],
          sol: R`[[robocopy app D:\backup\app /E /XD node_modules]] بيطبع هيدر [[ROBOCOPY :: Robust File Copy for Windows]] فيه Source و Dest و Options، وبعدين كل ملف جديد جنبه [[New File]]، وفي الآخر جدول ملخص فيه صفوف Dirs و Files و Bytes وأعمدة Total و Copied و Skipped و FAILED. لو شغلته تاني من غير تغيير هتلاقي Copied بـ 0 والكل Skipped، وده معناه إنه بينسخ المتغير بس.

[[/XD node_modules]] بتستبعد أي فولدر بالاسم ده في أي مستوى. وخد بالك: robocopy بيرجع exit code 1 لما ينسخ ملفات بنجاح، و 0 لو مفيش حاجة اتغيرت، والفشل الحقيقي من 8 وطالع. فـ [[robocopy ... && echo ok]] هيبان كأنه فشل وهو ناجح. في السكربت افحص [[if %errorlevel% geq 8]].`
        },
        {
          cmd: "move / ren",
          ref: [{ t: "Microsoft Learn: move", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/move" }, { t: "Microsoft Learn: ren", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ren" }],
          title: "انقل وغيّر الاسم",
          desc: R`[[move]] بينقل ملف أو فولدر لمكان تاني، و [[ren]] (أو [[rename]]) بيغيّر الاسم في نفس المكان. في bash الاتنين [[mv]]. الشكل: القديم الأول وبعده الجديد. و [[move *.log logs\]] بينقل كل ملفات .log لفولدر logs، والـ [[\]] في الآخر بتوضح إنه فولدر.

[[ren]] بياخد الاسم الجديد لوحده من غير مسار: [[ren src\old.js new.js]] صح، و [[ren old.js src\new.js]] غلط. وبيقبل wildcards بطريقة خاصة: [[ren *.txt *.md]] بيغيّر امتداد كل ملفات txt لـ md في أمر واحد، والنجمة في الجديد معناها «سيب الاسم زي ما هو».

[[move]] بيسأل قبل ما يكتب فوق ملف موجود لما تكتبه بإيدك، وجوه ملف bat بيكتب فوقه من غير سؤال؛ [[/-Y]] بتخليه يسأل دايمًا. وتغيير أسامي بترقيم (photo_001 و photo_002) محتاج لوب، ده درس rename-files.bat.`,
          example: R`move *.log logs\
ren old.js new.js
ren *.txt *.md`,
          try: "اعمل ملفين txt وغيّرهم لـ md بأمر واحد.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** مفيش فولدر اسمه [[logs]]. [[move a.log logs]]. وبعدين [[dir /b]].`, done: R`طبع [[1 file(s) moved.]] بس مفيش فولدر: [[a.log]] اتغيّر اسمه لملف اسمه [[logs]] من غير امتداد. [[move]] لمكان مش موجود = rename. اكتبها [[move a.log logs\]] أو اعمل الفولدر الأول.`, sol: R`~~~cmd
echo log>a.log
move a.log logs
dir /b
~~~

~~~text الناتج
        1 file(s) moved.
logs
~~~

النجاح كداب: مفيش فولدر [[logs]]، فـ [[move]] غيّر اسم [[a.log]] لملف اسمه [[logs]] من غير امتداد. اكتب الهدف بـ [[\]] في الآخر ([[move a.log logs\]]) فيرفض لو الفولدر مش موجود بدل ما يعمل rename في صمت.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[move *.tmp tmpdir]] و [[tmpdir]] مش موجود، وفيه ملفين [[.tmp]].`, done: R`[[Cannot move multiple files to a single file.]] و [[errorlevel]] = 1، والملفين مكانهم. هنا [[move]] اكتشف الغلطة، بس مع ملف واحد مكانش هيكتشفها.`, sol: R`~~~cmd
echo one>x.tmp
echo two>y.tmp
move *.tmp tmpdir
echo %errorlevel%
dir /b *.tmp
~~~

~~~text الناتج
Cannot move multiple files to a single file.
1
x.tmp
y.tmp
~~~

مع أكتر من ملف [[move]] عرف إن الهدف لازم يبقى فولدر ورفض بكود 1، والملفين مكانهم. الخطر الحقيقي في التمرين اللي فات: ملف **واحد** مطابق، فبيعمل rename ومحدش بياخد باله. الحل نفسه: [[mkdir tmpdir]] الأول و [[move *.tmp tmpdir\]].` },
            { lvl: 'تطبيق', t: R`**اشرحها:** التلات أخطاء دي من [[ren]]: [[The syntax of the command is incorrect.]] و [[A duplicate file name exists, or the file cannot be found.]] و [[The system cannot find the file specified.]]. اكتب الأمر اللي يطلّع كل واحد.`, done: R`[[ren old.js src\new.js]] (الاسم الجديد فيه مسار)، و [[ren old.js new.js]] و [[new.js]] موجود، و [[ren nofile.js z.js]]. والتلاتة كود 1.`, sol: R`~~~bat r3.bat
@echo off
mkdir src
echo o>old.js
ren old.js src\new.js
echo errorlevel=%errorlevel%
echo n>new.js
ren old.js new.js
echo errorlevel=%errorlevel%
ren nofile.js z.js
echo errorlevel=%errorlevel%
~~~

~~~text الناتج
The syntax of the command is incorrect.
errorlevel=1
A duplicate file name exists, or the file
cannot be found.
errorlevel=1
The system cannot find the file specified.
errorlevel=1
~~~

| الرسالة | السبب |
|---|---|
| syntax | الاسم الجديد فيه مسار: [[ren]] بيغيّر الاسم في نفس المكان بس، للنقل [[move]] |
| duplicate | الاسم الجديد موجود ([[ren]] مبيكتبش فوق أبدًا) |
| cannot find | الاسم القديم مش موجود |` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[one.txt]] و [[two.txt]]: [[ren *.txt *.md]] ثم [[ren *.md *.old.md]]. الأسامي هتبقى إيه؟`, done: R`[[one.md]] و [[two.md]]، وبعدين [[one.old.md]] و [[two.old.md]]: النجمة في الاسم الجديد بتاخد الاسم القديم لحد النقطة. جرّبها على نسخة الأول لأن قواعد النجوم في [[ren]] غريبة مع الأسامي اللي فيها كذا نقطة.`, sol: R`~~~cmd
echo one>one.txt
echo two>two.txt
ren *.txt *.md
dir /b *.md
ren *.md *.old.md
dir /b *.md
~~~

~~~text الناتج
one.md
two.md
one.old.md
two.old.md
~~~

النجمة في الاسم الجديد بتنسخ حروف الاسم القديم لحد ما توصل لحرف ثابت في القالب، فـ [[*.md]] = «الاسم لحد النقطة + [[.md]]»، و [[*.old.md]] = «الاسم + [[.old.md]]». القواعد دي بتطلع نتايج غريبة مع أسامي فيها كذا نقطة، فجرّب على نسخة أو بـ [[for]] اللي بيطبع الأول (درس for على الملفات).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** في [[tidy.bat]]: [[move m1.txt m2.txt]] و [[m2.txt]] موجود. اتشغّل من غير سؤال ومحتوى [[m2.txt]] بقى [[A]]. خليه يرفض لو الهدف موجود.`, done: R`جوه bat [[move]] بيكتب فوق من غير سؤال ([[1 file(s) moved.]]). الإصلاح [[if exist m2.txt (echo exists: m2.txt & exit /b 1)]] قبل [[move]] (أو [[move /-Y]] بإيدك). والتشغيلة بعد الإصلاح طبعت الرسالة وكود 1 والملفين زي ما هم.`, sol: R`~~~bat tidy.bat (البايظ)
@echo off
echo A>m1.txt
echo B>m2.txt
move m1.txt m2.txt
type m2.txt
~~~

~~~text الناتج
        1 file(s) moved.
A
~~~

جوه سكربت [[move]] بيكتب فوق من غير سؤال (في النافذة بيسأل)، فمحتوى [[m2.txt]] القديم ([[B]]) راح. الإصلاح:

~~~bat tidy.bat
@echo off
if exist m2.txt (echo exists: m2.txt & exit /b 1)
move m1.txt m2.txt
~~~

~~~text الناتج (كود 1)
exists: m2.txt
~~~

والملفين لسه فيهم [[A]] و [[B]]. [[move /-Y]] بيرجّع السؤال جوه السكربت، بس سكربت بيتشغّل من غير حد قدامه هيعلق، فالفحص بـ [[if exist]] أوضح.` },
            { lvl: 'تحدي', t: R`**ابني:** [[sort-downloads.bat]] بينقل [[*.pdf]] لـ [[docs\]] و [[*.jpg *.png]] لـ [[images\]] و [[*.zip]] لـ [[archives\]]، ويعمل الفولدرات لو مش موجودة، ويشتغل تاني من غير أخطاء.`, done: R`كل نوع راح فولدره، والتشغيلة التانية (ومفيش ملفات جديدة) مطبعتش ولا error (كل [[move]] قبله [[if exist *.pdf]])، ومفيش ملف اتحوّل لاسم فولدر بالغلط (كل هدف بـ [[\]] في آخره).`, sol: R`~~~bat sort-downloads.bat
@echo off
rem sort-downloads.bat: pdf -> docs\, jpg/png -> images\, zip -> archives\ (safe to run again)
cd /d "%~dp0"
call :put "*.pdf" docs
call :put "*.jpg" images
call :put "*.png" images
call :put "*.zip" archives
exit /b 0

:put
if not exist %~1 exit /b 0
if not exist "%~2\" mkdir "%~2"
move /-y %~1 "%~2\" >nul
echo %~1 -^> %~2\
exit /b 0
~~~

~~~text الناتج (أول مرة)
*.pdf -> docs\
*.jpg -> images\
*.png -> images\
*.zip -> archives\
~~~

والتشغيلة التانية مطبعتش ولا سطر ولا error، و [[dir /s /b]]:

~~~text الناتج
C:\lab\notes.txt
C:\lab\archives\photos.zip
C:\lab\docs\cv.pdf
C:\lab\docs\invoice.pdf
C:\lab\images\cat.jpg
C:\lab\images\logo.png
~~~

- [[if not exist %~1]] (pattern زي [[*.pdf]]) بيخلي الدالة متعملش حاجة لو مفيش ملفات، فمفيش [[The system cannot find the file specified.]].
- كل هدف بـ [[\]] في الآخر، فمستحيل ملف يتحوّل لاسم فولدر.
- [[^>]] عشان [[->]] تتطبع ومتتفهمش توجيه.` },
          ],
          deep: {
            why: R`تنظيم الملفات في فولدرات، وتغيير اسم أو امتداد ملف أو ملفات كتير مرة واحدة. زي mv في bash.`,
            how: R`[[move source dest]] بينقل ملف أو فولدر أو مجموعة ملفات بـ wildcard. لو الهدف فولدر موجود بيحط جواه، ولو اسم جديد في نفس المكان بيبقى تغيير اسم. على نفس الدرايف النقل بيغيّر المكان بس فبيبقى لحظي، وللملفات بين درايفين بينسخ ويمسح الأصل.

[[ren oldname newname]] (أو [[rename]]) بيغيّر الاسم بس: الاسم التاني مينفعش يبقى فيه مسار.

لو ملف بنفس الاسم موجود في الهدف: [[move]] وانت كاتبه بإيدك بيسأل، وجوه .bat بيكتب فوقه. [[/y]] يمنع السؤال و [[/-y]] يجبره يسأل. أما [[ren]] بيرفض خالص لو الاسم الجديد موجود.`,
            when: R`تنظيم ملفات اتكوّمت في فولدر واحد (لوجات وصور وتحميلات)، وتغيير اسم ملف أو امتداد مجموعة ملفات مرة واحدة، ونقل ناتج أو لوج قديم لفولدر أرشيف جوه سكربت.`,
            mistakes: R`[[ren file.txt ..\newname.txt]] مش شغال، ren مش بتقبل مسار جديد، بس اسم جديد.`
          },
          teach: R`## الفكرة

[[move]] بينقل لمكان تاني، و [[ren]] (أو [[rename]]) بيغيّر الاسم في نفس المكان. في bash الاتنين أمر واحد ([[mv]])، هنا اتنين وكل واحد ليه قواعده. اتجرب في CMD على ويندوز 11 في فولدر فيه [[a.log]] و [[b.log]] و [[old.js]] و [[a.txt]] و [[b.txt]] وفولدرين [[logs]] و [[src]].

---

## ١. [[move *.log logs\]]

~~~cmd
move *.log logs\
~~~

~~~text الناتج (اتشغّل فعلًا)
C:\lab\a.log
C:\lab\b.log
        2 file(s) moved.
~~~

- [[*.log]] كل ملف بيخلص بـ [[.log]].
- [[logs\]] الهدف، والـ [[\]] في الآخر بتوضح إنه فولدر.
- move بيطبع كل ملف نقله بمساره الكامل وبعدين العدد.

### [[move /y]] و [[move /-y]]: لو الاسم موجود في الهدف

جوه ملف .bat، [[n.txt]] فيه [[new]] و [[o.txt]] فيه [[old]] (اتشغّل فعلًا):

~~~text move n.txt o.txt ثم move /y n.txt o.txt ثم type o.txt
        1 file(s) moved.
The system cannot find the file specified.
new
~~~

| الشكل | بيعمل إيه |
|---|---|
| [[move n.txt o.txt]] | جوه سكربت: كتب فوق [[o.txt]] **من غير ما يسأل** (أول سطر). وفي النافذة وانت كاتبه بإيدك بيسأل [[Overwrite o.txt? (Yes/No/All):]] |
| [[move /y]] | متسألش أبدًا، حتى في النافذة. التاني فشل هنا بـ [[The system cannot find the file specified.]] لأن [[n.txt]] كان اتنقل خلاص |
| [[move /-y]] | اسأل دايمًا، حتى جوه سكربت. ده الأمان في سكربت بيرتّب ملفات ممكن أساميها تتكرر |

يعني [[o.txt]] القديم ضاع من أول سطر. وده نفس سلوك [[copy]]، ومتغيّر بمتغير [[COPYCMD]] لو حد ظبطه (من [[move /?]]).

---

## ٢. [[ren old.js new.js]]

~~~cmd
ren old.js new.js
~~~

مش بيطبع حاجة لو نجح. الاسم القديم الأول، والجديد بعده.

### قاعدة [[ren]] المهمة: الاسم الجديد اسم بس

~~~cmd
ren new.js src\x.js
~~~

~~~text الناتج (اتشغّل فعلًا)
The syntax of the command is incorrect.
~~~

[[ren]] بيغيّر الاسم **في نفس الفولدر**، فالاسم الجديد مينفعش يبقى فيه مسار. عايز تنقل وتغيّر الاسم مع بعض؟ [[move new.js src\x.js]].

---

## ٣. [[ren *.txt *.md]]: امتداد كل الملفات

~~~cmd
ren *.txt *.md
dir /b
~~~

~~~text الناتج (اتشغّل فعلًا)
a.md
b.md
logs
new.js
src
~~~

النجمة في الاسم الجديد معناها «سيب الجزء ده زي ما هو». فـ [[a.txt]] بقى [[a.md]] و [[b.txt]] بقى [[b.md]]: اتغير الامتداد بس.

### لو فيه ملف بنفس الاسم الجديد

عملت [[a.txt]] و [[c.txt]] تاني، و [[a.md]] لسه موجود:

~~~cmd
ren *.txt *.md
~~~

~~~text الناتج (اتشغّل فعلًا)
A duplicate file name exists, or the file
cannot be found.
~~~

[[c.txt]] بقى [[c.md]] عادي، و [[a.txt]] بس هو اللي فشل لأن [[a.md]] موجود. يعني ren مش بيكتب فوق ملف موجود.

### لو نسيت [[*.]]

~~~cmd
ren *.txt md
~~~

كان فيه ٣ ملفات txt. أول واحد ([[a.txt]]) اتسمى [[md]] بالظبط (من غير امتداد)، والاتنين التانيين ([[d.txt]] و [[e.txt]]) طلع لكل واحد [[A duplicate file name exists]]، لأن الاسم [[md]] خلاص اتاخد.

---

### اسم تاني لنفس الأمر

| الأمر | هو هو | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[rename]] | [[ren]] بالظبط | [[rename shop\a.txt b.txt]] وبعدها [[dir /b shop]] طلع [[b.txt]]. الاسم التاني اسم بس من غير مسار، زي [[ren]] |

---

## الخلاصة

| عايز | اكتب |
|---|---|
| انقل ملفات لفولدر | [[move *.log logs\]] |
| غيّر اسم | [[ren old.js new.js]] |
| غيّر امتداد كذا ملف | [[ren *.txt *.md]] |
| انقل وغيّر الاسم مع بعض | [[move new.js src\x.js]] |

| الأمر | الاسم الجديد فيه مسار؟ | بيكتب فوق ملف موجود؟ |
|---|---|---|
| [[ren]] | لأ | لأ، بيطلع error |
| [[move]] | آه | جوه ملف bat كتب فوقه من غير سؤال (جربتها). ولما تكتبه بإيدك بيسألك (من توثيق Microsoft) |

في bash: [[mv *.log logs/]] و [[mv old.js new.js]]، وتغيير امتداد كذا ملف هناك محتاج لوب.`,
          lines: [
            R`بينقل كل الملفات اللي امتدادها [[.log]] لفولدر [[logs]]. على نفس الدرايف النقل لحظي لأن الملف مش بيتنسخ، مكانه بس اللي بيتغيّر. لو [[logs]] مش موجود بيطلع [[Cannot move multiple files to a single file.]]، فاعمله بـ [[mkdir logs]] الأول. ولو فيه ملف بنفس الاسم هناك، جوه .bat بيتكتب فوقه من غير سؤال.`,
            R`[[ren]] (rename) بيغيّر الاسم في نفس الفولدر: أول اسم هو الحالي، والتاني الاسم الجديد **بس** من غير مسار (لو عايز تنقله استخدم [[move]]). ولو [[new.js]] موجود أصلًا بيرفض ويطلع [[A duplicate file name exists, or the file cannot be found.]] ومش بيكتب فوقه.`,
            R`[[*]] في الاسمين معناها «سيب الاسم زي ما هو»، فكل ملف [[.txt]] في الفولدر ده امتداده يبقى [[.md]]: [[notes.txt]] تبقى [[notes.md]]. ده في الفولدر الحالي بس مش الفرعيين، والمحتوى مش بيتغيّر، الاسم بس.`,
          ],
          sol: R`[[type nul > a.txt]] و [[type nul > b.txt]] وبعدين [[ren *.txt *.md]]. مش هيطبع حاجة، و [[dir]] هيعرض [[a.md]] و [[b.md]] ومفيش txt.

لو فيه ملف [[a.md]] موجود قبل كده هيطلع [[A duplicate file name exists, or the file cannot be found.]] للملف ده بس والباقي يتغير. ولو كتبت [[ren *.txt md]] من غير [[*.]] هيحاول يسمي كل الملفات md بالظبط ويفشل بعد أول واحد. وخد بالك إن ren مش بتنقل: الاسم الجديد اسم بس من غير مسار.`
        },
        {
          cmd: "del / rd",
          ref: [{ t: "Microsoft Learn: del", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/del" }, { t: "Microsoft Learn: rd", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rd" }],
          title: "امسح",
          desc: R`[[del]] (أو [[erase]]) بيمسح ملفات، و [[rd]] (أو [[rmdir]]) بيمسح فولدرات. المسح نهائي: مفيش سلة محذوفات، ومفيش undo.

إضافات del: [[/p]] يسألك قبل كل ملف (y أو n)، و [[/s]] يمسح الملفات اللي بالاسم ده في كل الفولدرات اللي جوه، و [[/q]] (quiet) من غير أي سؤال، و [[/f]] يمسح كمان الملفات الـ read-only. فـ [[del /s /q *.tmp]] بيمسح كل ملفات tmp في الفولدر ده وكل اللي تحته من غير ما يسأل.

[[rd]] لوحده بيمسح فولدر فاضي بس. [[rd /s]] بيمسح الفولدر بكل اللي جواه، و [[/q]] من غير سؤال «Are you sure»، فـ [[rd /s /q]] هي [[rm -rf]] بتاعة ويندوز. قبل أي [[rd /s /q]] أو [[del /s]] بنجمة، اكتب [[cd]] واتأكد انت فين، واعمل [[dir]] على نفس المسار الأول تشوف هيمسح إيه. وخلي بالك: [[del folder]] مش بيمسح الفولدر، بيمسح الملفات اللي جواه بس.`,
          example: R`del notes.txt
del /p *.log
del /s /q *.tmp
rd /s /q app_copy`,
          try: "امسح app_copy، واعمل [[dir]] قبل وبعد.",
          flag: "danger",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[del nofile.txt]] ثم [[echo %errorlevel%]]، وبعدين [[del nofile.txt && echo AND || echo OR]].`, done: R`[[Could Not Find C:\lab\nofile.txt]] و [[errorlevel]] = **0**، و [[AND]]: [[del]] بيعتبر «مفيش حاجة أمسحها» نجاح. فلو السكربت محتاج يعرف، افحص بـ [[if exist]] قبله أو بعده.`, sol: R`~~~cmd
del nofile.txt
echo %errorlevel%
del nofile.txt && echo AND || echo OR
~~~

~~~text الناتج
Could Not Find C:\lab\nofile.txt
0
Could Not Find C:\lab\nofile.txt
AND
~~~

[[del]] بيعتبر «ملقتش حاجة أمسحها» نجاح: كود 0 و [[&&]] اشتغلت. فلو سكربتك محتاج يتأكد إن ملف معيّن اتمسح: [[if exist x.txt (echo still there & exit /b 1)]] بعد [[del]].` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** فولدر [[app]] فيه [[x.txt]] وفولدر [[sub\y.tmp]]. [[del /q app]] ثم [[dir /b /s app]].`, done: R`[[x.txt]] اتمسح، و [[sub]] و [[sub\y.tmp]] لسه موجودين: [[del]] على فولدر بيمسح الملفات اللي جواه مباشرة بس، والفولدر نفسه مبيتمسحش. ومن غير [[/q]] كان هيسأل [[Are you sure (Y/N)?]].`, sol: R`~~~bat d2.bat
@echo off
mkdir app\sub
echo x>app\x.txt
echo y>app\sub\y.tmp
del /q app
dir /b /s app
~~~

~~~text الناتج
C:\lab\app\sub
C:\lab\app\sub\y.tmp
~~~

[[del]] على اسم فولدر = «امسح الملفات اللي جواه على طول»: [[x.txt]] راح، والفولدر الفرعي وملفاته فضلوا، والفولدر نفسه فضل. [[del]] عمره ما بيمسح فولدرات، لده [[rd]]. ومن غير [[/q]] كان سأل [[C:\lab\app\*, Are you sure (Y/N)?]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** [[rd app]] على فولدر مش فاضي، واطبع [[%errorlevel%]] وبعدين [[rd app && echo AND || echo OR]]. وبعدين [[rd /s /q nofolder]] ثم [[rd /s /q app]] (موجود) واطبع [[%errorlevel%]] بعد كل واحد.`, done: R`[[The directory is not empty.]] و [[%errorlevel%]] فضل 0 بس [[||]] طبع [[OR]]. و [[rd /s /q nofolder]] طلّع [[The system cannot find the file specified.]] و [[%errorlevel%]] برضه متغيّرش، و [[rd /s /q app]] الناجح ساب القيمة القديمة زي ما هي. أما مع [[||]] فـ CMD بيحط رقم خطأ ويندوز الحقيقي (145 للمش فاضي و 2 للمش موجود). يعني مع [[rd]] اختبر بـ [[||]] أو [[if exist]]، مش بـ [[%errorlevel%]].`, sol: R`~~~bat d3.bat
@echo off
mkdir app\sub
cmd /c exit 0
rd app
echo A errorlevel=%errorlevel%
rd app || echo OR
echo B errorlevel=%errorlevel%
cmd /c exit 0
rd /s /q nofolder
echo C errorlevel=%errorlevel%
rd /s /q nofolder || echo OR2
echo D errorlevel=%errorlevel%
cmd /c exit 1
rd /s /q app
echo E errorlevel=%errorlevel%
~~~

~~~text الناتج
The directory is not empty.
A errorlevel=0
The directory is not empty.
OR
B errorlevel=145
The system cannot find the file specified.
C errorlevel=0
The system cannot find the file specified.
OR2
D errorlevel=2
E errorlevel=1
~~~

[[rd]] لوحده **مبيلمسش** [[%errorlevel%]]، لا في الفشل (A و C فضلوا 0) ولا في النجاح (E فضل 1 من الأمر اللي قبله). أما لما بعده [[||]]، CMD بيحط فيه رقم خطأ ويندوز الحقيقي: 145 = الفولدر مش فاضي، و 2 = مش موجود ([[net helpmsg 145]] بتطبع الجملة). الخلاصة: مع [[rd]] اختبر بـ [[||]] أو بـ [[if exist]] بعده، مش بـ [[%errorlevel%]] لوحده.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[clean.bat]] بيعمل [[del ro.txt]] والملف عليه [[R]]. السكربت قال إنه خلص (كود 0) والملف لسه موجود. ليه؟ صلّحه.`, done: R`[[del]] طبع المسار و [[Access is denied.]] وساب [[errorlevel]] = 0. الإصلاح [[del /f ro.txt]] (بيمسح الـ read-only)، وبعده [[if exist ro.txt (echo still there & exit /b 1)]] عشان أي فشل تاني يبان.`, sol: R`~~~bat clean.bat (البايظ)
@echo off
del ro.txt
echo errorlevel=%errorlevel%
~~~

~~~text الناتج (ro.txt عليه R)
C:\lab\ro.txt
Access is denied.
errorlevel=0
~~~

الملف read-only، و [[del]] طبع المسار والرفض وخرج بـ 0، فالسكربت «نجح» والملف موجود. الإصلاح:

~~~bat clean.bat
@echo off
del /f ro.txt
if exist ro.txt (echo still there & exit /b 1)
echo ro.txt deleted
~~~

~~~text الناتج
ro.txt deleted
~~~

[[/f]] (force) بيمسح الـ read-only. والفحص بعده بيمسك أي سبب تاني للفشل (ملف مفتوح في برنامج، أو صلاحيات)، لأن [[del]] مش هيقولك بالكود.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** قبل مسح حقيقي: نفس الـ pattern بـ [[dir /s /b *.tmp]] الأول، وبعدين [[del /s /q *.tmp]]. قارن اللستتين.`, done: R`[[dir]] طبع مسارين، و [[del /s /q]] طبع [[Deleted file - C:\lab\z.tmp]] و [[Deleted file - C:\lab\app\sub\y.tmp]]: نفس الملفين بالظبط. لو اللستتين مختلفين يبقى فيه حاجة غلط في الـ pattern (زي فخ [[*.htm]]).`, sol: R`~~~cmd
dir /s /b *.tmp
del /s /q *.tmp
~~~

~~~text الناتج
C:\lab\z.tmp
C:\lab\app\sub\y.tmp
Deleted file - C:\lab\z.tmp
Deleted file - C:\lab\app\sub\y.tmp
~~~

نفس الملفين بالظبط ونفس الترتيب. [[dir /s /b]] بنفس الـ pattern هو «البروفة» الرخيصة: لو طلع فيه ملف مش متوقع (زي [[page.html]] مع [[*.htm]]) غيّر الـ pattern قبل ما [[del]] يشوفه. و [[/s]] في [[del]] هو اللي بيطبع [[Deleted file -]]، فتقدر تحفظ اللستتين وتقارنهم بـ [[fc]].` },
            { lvl: 'تحدي', t: R`**ابني:** [[safe-rd.bat <folder>]] بيمسح فولدر بكل اللي جواه بس بعد ما: يتأكد إن الاسم مش فاضي ومش [[\]] ولا [[C:\]] ولا [[%USERPROFILE%]]، ويطبع عدد الملفات اللي هتتمسح، ويسأل [[Y/N]] بـ [[choice]] (درس set /p و choice)، ويتأكد بعدها إن الفولدر اتمسح ويخرج 1 لو لأ.`, done: R`[[safe-rd.bat]] من غير اسم و [[safe-rd.bat C:\]] رفضوا بكود 2، وفولدر تجربة فيه ٣ ملفات طبع [[3 files]] وسأل، و [[N]] سابه، و [[Y]] مسحه و [[if exist]] أكد. ومع ملف read-only جواه برضه اتمسح ([[rd /s /q]] بيمسحه) أو طبع سبب الفشل.`, sol: R`~~~bat safe-rd.bat
@echo off
rem safe-rd.bat <folder> : delete a folder tree, only after checks and a Y/N
setlocal
set "T=%~f1"
if "%~1"=="" (echo usage: safe-rd.bat folder & exit /b 2)
if /i "%T%"=="%~d1\" (echo refusing to delete a drive root: %T% & exit /b 2)
if /i "%T%"=="%USERPROFILE%" (echo refusing to delete your profile & exit /b 2)
if not exist "%T%\" (echo not a folder: %T% & exit /b 1)
set "N=0"
for /f %%C in ('dir /s /b /a-d "%T%" 2^>nul ^| find /c /v ""') do set "N=%%C"
echo %T%: %N% files
choice /c YN /m "Delete it all"
if errorlevel 2 (echo kept & exit /b 0)
rd /s /q "%T%"
if exist "%T%\" (echo could not delete %T% & exit /b 1)
echo deleted
exit /b 0
~~~

~~~text الناتج: من غير اسم، و nofolder، و trash (رد N ثم Y)
usage: safe-rd.bat folder
not a folder: C:\lab\nofolder
C:\lab\trash: 3 files
Delete it all [Y,N]?N
kept
C:\lab\trash: 3 files
Delete it all [Y,N]?Y
deleted
~~~

بأكواد 2 و 1 و 0 و 0، و [[trash]] كان فيه ملف read-only واتمسح برضه ([[rd /s /q]] بيمسحه).

- [[%~f1]] بيحوّل أي اسم لمسار كامل، فـ [[.]] و [[..\..]] و [[C:]] بيتقارنوا صح مع [[%~d1\]] (جذر الدرايف) و [[%USERPROFILE%]].
- [[choice /c YN]]: [[if errorlevel 2]] معناها «2 أو أكتر» يعني N، فلازم تتكتب قبل أي فحص لـ Y.
- الفحص بعد [[rd]] بـ [[if exist]] لأن [[rd]] مش بيقول بالكود (التمرين التالت).
- حالات [[C:\]] و [[%USERPROFILE%]] اتشرحت من السطور نفسها ومتجرّبتش عن قصد: مفيش داعي تختبر سكربت مسح على جذر الدرايف حتى لو فيه حماية.` },
          ],
          deep: {
            why: R`مسح node_modules وملفات مؤقتة ولوجات قديمة. وده أخطر أمرين في CMD، لأن مفيش سلة محذوفات ومفيش سؤال مع [[/q]].`,
            how: R`[[del file.txt]] يمسح ملف، و [[del *.tmp]] كل اللي بيطابق الـ wildcard في الفولدر الحالي. [[/f]] يمسح الملفات الـ read-only، و [[/s]] يدخل الفولدرات الفرعية ويطبع كل ملف اتمسح، و [[/q]] يلغي السؤال، و [[/p]] يسأل قبل كل ملف. و [[del]] مش بيمسح فولدرات: [[del folder]] بيسألك وبعدين يفضّي الملفات اللي جواه بس.

[[rd folder]] يمسح فولدر فاضي بس، و [[rd /s folder]] بكل اللي جواه بعد سؤال، و [[rd /s /q folder]] من غير سؤال (زي [[rm -rf]]).

الاتنين مش بيبعتوا لسلة المحذوفات: المسح نهائي. والملف المفتوح في برنامج تاني بيرفض يتمسح ([[being used by another process]]) لحد ما تقفل البرنامج.`,
            when: "مسح node_modules. تنضيف ملفات مؤقتة.",
            mistakes: R`[[rd /s /q]] أو [[del /s /q]] على المسار الغلط: قبل أي واحد اكتب [[cd]] واتأكد انت فين، واعمل [[dir]] على نفس المسار الأول. أو متغير فاضي في المسار ([[rd /s /q "%FOLDER%\"]] و FOLDER مش متعرّف) فيمسح من جذر الدرايف. أو [[del folder]] وتستغرب إن الفولدر فاضل.`
          },
          teach: R`## الفكرة

[[del]] بيمسح ملفات، و [[rd]] (من remove directory) بيمسح فولدرات. المسح هنا **نهائي**: مفيش سلة محذوفات ولا undo. فهنجرب كل سطر على فولدر تجربة: فيه [[notes.txt]] و [[a.tmp]]، وفولدر [[sub]] جواه [[b.tmp]]، وفولدر [[app_copy]] جواه ملفات. اتجرب في CMD على ويندوز 11.

---

## ١. [[del notes.txt]]

~~~cmd
del notes.txt
~~~

مش بيطبع حاجة لو نجح. ولو الملف مش موجود:

~~~text الناتج (لما كررته، اتشغّل فعلًا)
Could Not Find C:\lab\notes.txt
~~~

---

## ٢. [[del /p *.log]]: اسأل قبل كل ملف

[[/p]] من prompt. جربته على [[*.tmp]] وجاوبت n:

~~~text الناتج
C:\lab\a.tmp, Delete (Y/N)? n
~~~

بيسأل عن كل ملف لوحده، و n معناها سيبه. ده الأمان لما تمسح بنجمة ومش متأكد هتمسك إيه.

---

## ٣. [[del /s /q *.tmp]]: في كل الفولدرات ومن غير سؤال

~~~cmd
del /s /q *.tmp
~~~

~~~text الناتج (اتشغّل فعلًا)
Deleted file - C:\lab\a.tmp
Deleted file - C:\lab\sub\b.tmp
~~~

| الإضافة | معناها |
|---|---|
| [[/s]] | دوّر على [[*.tmp]] هنا **وفي كل الفولدرات اللي جوه** |
| [[/q]] | من quiet: متسألش أي سؤال |

مسح [[b.tmp]] اللي جوه [[sub]] كمان. ومع [[/s]] بيطبع كل ملف مسحه، فتعرف إيه اللي راح.

---

## ٤. [[rd]] لوحده: فولدر فاضي بس

~~~cmd
rd app_copy
~~~

~~~text الناتج (اتشغّل فعلًا)
The directory is not empty.
~~~

[[rd]] من غير إضافات أمان: بيرفض يمسح فولدر فيه حاجة. أما [[sub]] اللي بقى فاضي بعد ما [[b.tmp]] اتمسح، فـ [[rd sub]] مسحه على طول.

---

## ٥. [[rd /s /q app_copy]]: الفولدر بكل اللي جواه

~~~cmd
rd /s /q app_copy
~~~

مفيش أي ناتج، والفولدر وكل اللي جواه راح.

- [[/s]] امسح الفولدر واللي جواه كله.
- [[/q]] متسألش. من غيرها بيسأل مرة واحدة:

~~~text الناتج (من غير /q)
app_copy, Are you sure (Y/N)?
~~~

فـ [[rd /s /q]] هي [[rm -rf]] بتاعة ويندوز، وأخطر سطر في CMD.

---

## ٦. فخاخ اتجربت

### [[del]] على فولدر مش بيمسحه

~~~text الناتج
C:\lab\dd\*, Are you sure (Y/N)? y
~~~

[[del dd]] فهمها «امسح كل الملفات **جوه** dd»، وسأل. بعدها الفولدر [[dd]] نفسه فضل موجود (فاضي).

### الملف الـ read-only

~~~text الناتج (اتشغّل فعلًا)
C:\lab\ro.txt
Access is denied.
~~~

ملف عليه علامة read-only (درس attrib) رفض يتمسح. [[del /f ro.txt]] ([[/f]] من force) مسحه.

### الملف المخفي

[[del secret.txt]] على ملف مخفي طلع [[Could Not Find]] مع إن الملف موجود: [[del]] بيتجاهل الملفات المخفية.

---

### أسامي تانية لنفس الأوامر

| الأمر | هو هو | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[erase]] | [[del]] بالظبط، بنفس الـ switches | [[erase shop\b.txt]] مسح الملف، و [[dir /b /a-d shop]] بعدها طبع [[File Not Found]] |
| [[rmdir]] | [[rd]] بالظبط | [[rmdir shop]] على فولدر فيه حاجة طلع [[The directory is not empty.]] و errorlevel [[145]]، و [[rmdir /s /q shop]] مسحه باللي فيه |
| [[erase /a]] | امسح ملفات بـ attribute معيّن، زي [[del /a]] | ملف مخفي: [[erase h.txt]] طلّع [[Could Not Find C:\lab\h.txt]] (المخفي مش بيبان من غير [[/a]])، و [[erase /a:h h.txt]] مسحه. وملف read-only: [[erase r.txt]] طلّع [[Access is denied.]]، و [[erase /a:r r.txt]] مسحه (اتشغّل فعلًا) |
| [[rmdir /s]] | امسح الفولدر بكل اللي جواه، وبيسأل الأول | [[echo n| rmdir /s tree]] طبع [[tree, Are you sure (Y/N)? n]] وساب الفولدر (اتشغّل فعلًا) |
| [[rmdir /q]] | متسألش، مع [[/s]] | [[rmdir /s /q tree]] مسح [[tree\a\b\f.txt]] والفولدرات من غير سؤال. ده اللي في السكربتات، ومعاه مفيش رجوع ولا Recycle Bin |

---

### [[del /a]]: امسح حسب العلامة

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[del /a]] | امسح الملفات اللي عليها علامة معينة: [[/a:h]] المخفية | [[del src\h.txt]] على ملف مخفي طلع [[Could Not Find C:\lab\src\h.txt]] رغم إنه موجود، و [[del /a:h src\h.txt]] مسحه، و [[dir /b /a src]] بعدها مطلعهوش |

---

## الخلاصة

| عايز | اكتب |
|---|---|
| ملف | [[del notes.txt]] |
| اسأل قبل كل ملف | [[del /p *.log]] |
| نوع ملفات في كل الفولدرات | [[del /s /q *.tmp]] |
| ملف read-only | [[del /f file]] |
| فولدر فاضي | [[rd folder]] |
| فولدر بكل اللي جواه | [[rd /s /q folder]] |

قبل أي [[rd /s /q]] أو [[del /s]] بنجمة: [[cd]] تتأكد انت فين، و [[dir]] على نفس المسار تشوف هيمسح إيه. في bash: [[rm]] و [[rm -rf]].`,
          lines: [
            R`بيمسح [[notes.txt]] من الفولدر الحالي على طول، **من غير سلة محذوفات** ومن غير سؤال، فمفيش رجوع. ولو الملف read-only بيطلع [[Access is denied.]] ومبيمسحوش (محتاج [[/f]])، ومع ذلك الـ errorlevel بيفضل 0، فمتعتمدش عليه في سكربت.`,
            R`[[/p]] (prompt) بيسألك قبل كل ملف [[...\app.log, Delete (Y/N)?]] فتختار واحد واحد. مفيدة مع wildcard زي [[*.log]] لما مش متأكد إيه اللي هيتطابق، وأحسن منها إنك تكتب [[dir *.log]] الأول وتشوف اللستة.`,
            R`[[/s]] بيمسح كل [[.tmp]] في الفولدر ده وكل الفولدرات اللي تحته، و [[/q]] (quiet) بيلغي أي سؤال، وبيطبع [[Deleted file - ...]] لكل ملف اتمسح. ده أخطر شكل لـ [[del]]: اتأكد انت فين بـ [[cd]] الأول، وجرّب [[dir /s /b *.tmp]] تشوف هيمسح إيه.`,
            R`[[rd]] (remove directory) لوحده بيمسح فولدر **فاضي** بس، و [[/s]] بيمسح كل اللي جواه من ملفات وفولدرات، و [[/q]] بيلغي سؤال [[Are you sure (Y/N)?]]. ده [[rm -rf]] بتاع ويندوز: نهائي ومن غير سلة محذوفات.`,
          ],
          sol: R`[[dir]] الأول هيبان فيه [[<DIR>  app_copy]]. [[rd /s /q app_copy]] مش بيطبع حاجة، و [[dir]] بعدها مش هتلاقي app_copy.

من غير [[/q]] هيسألك [[app_copy, Are you sure (Y/N)?]]. ولو قالك [[The process cannot access the file because it is being used by another process.]] يبقى فيه برنامج (VS Code أو سيرفر شغال أو انت نفسك واقف جوه الفولدر بـ cd) ماسك ملف جواه، اقفله أو اطلع بره بـ [[cd ..]] وجرب تاني. (لما جربتها وانا واقف جوه الفولدر، rd مسح كل اللي جواه وساب الفولدر نفسه فاضي.) و [[del app_copy]] بيمسح الملفات اللي جوه بس بعد سؤال، والفولدر نفسه بيفضل.`
        },
        {
          cmd: "attrib",
          ref: [{ t: "Microsoft Learn: attrib", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/attrib" }],
          title: "خبّي أو أظهر ملف",
          desc: R`كل ملف في ويندوز عليه علامات (attributes) غير الاسم والمحتوى: [[H]] مخفي (hidden)، و [[R]] قراءة بس (read-only)، و [[S]] ملف نظام (system)، و [[A]] اتعدل من آخر باك أب (archive). [[attrib]] بيعرضهم ويغيّرهم.

[[+h]] يحط علامة مخفي، و [[-h]] يشيلها، وبنفس الطريقة [[+r]] و [[-r]] للقراءة بس. و [[attrib secret.txt]] من غير علامات بيعرض الحروف اللي على الملف قبل اسمه. وفيه [[/s]] يطبّق على الملفات اللي في الفولدرات اللي جوه، و [[/d]] يشمل الفولدرات نفسها.

ده مش أمان: الملف المخفي بيظهر بـ [[dir /a]] أو بـ «Show hidden files» في Explorer. استخدامه الحقيقي لما ملف «مش راضي يتمسح» أو برنامج مش قادر يكتب فيه: غالبًا عليه [[R]] أو [[S]]، و [[attrib -r -s -h file]] بتشيلهم. المقابل في لينكس [[chmod]] للقراءة بس، والإخفاء هناك بنقطة في أول الاسم.`,
          example: R`attrib +h secret.txt
attrib -h secret.txt`,
          try: "خبّي ملف، اعمل [[dir]] ثم [[dir /a]].",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** بعد [[attrib +h secret.txt]]: [[dir /b]] و [[dir /b /a]] و [[attrib secret.txt]]. إيه اللي هيظهر؟`, done: R`[[dir /b]] من غيره، و [[dir /b /a]] معاه، و [[attrib]] طبع [[A   H]] قبل المسار: [[A]] archive و [[H]] hidden.`, sol: R`~~~cmd
echo s>secret.txt
attrib +h secret.txt
dir /b
dir /b /a
attrib secret.txt
~~~

~~~text الناتج
(dir /b مطبعش secret.txt)
secret.txt
A   H                C:\lab\secret.txt
~~~

[[dir /b]] العادي بيخبّي hidden و system، و [[/a]] بيلغي الفلتر. و [[attrib]] من غير [[+]] أو [[-]] بيعرض: العمود الأول [[A]] (archive: الملف اتغيّر من آخر باك أب، بيتحط لوحده على أي ملف جديد)، و [[H]] hidden.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[attrib +s secret.txt]] على ملف مخفي طلّع رسالة ومحصلش حاجة. وبعدين [[attrib -h]] على ملف عليه [[S]] و [[H]]. اقرا الرسالتين وصلّح الأمرين.`, done: R`الرسالة [[Not resetting hidden file - C:\lab\secret.txt]]: ملف عليه [[H]] مينفعش تغيّر [[S]] لوحدها (والعكس [[Not resetting system file]]). الصح تكتبهم مع بعض: [[attrib +s +h secret.txt]] و [[attrib -s -h secret.txt]]، وبعدها [[attrib]] طبع [[A]] بس.`, sol: R`~~~bat a2.bat
@echo off
attrib +s secret.txt
attrib secret.txt
attrib +s +h secret.txt
attrib secret.txt
attrib -h secret.txt
attrib -s -h secret.txt
attrib secret.txt
~~~

~~~text الناتج
Not resetting hidden file - C:\lab\secret.txt
A   H                C:\lab\secret.txt
A  SH                C:\lab\secret.txt
Not resetting system file - C:\lab\secret.txt
A                    C:\lab\secret.txt
~~~

ملف عليه [[H]] مينفعش تغيّر [[S]] فيه لوحدها، وملف عليه [[S]] مينفعش تشيل [[H]] لوحدها: [[attrib]] بيرفض ويقولك [[Not resetting ...]]. الحل إنك تكتبهم مع بعض في نفس الأمر: [[+s +h]] أو [[-s -h]]. ده اللي بيحصل لما فلاشة فيها فيروس قديم بيخبّي الفولدرات بـ [[S]] و [[H]]: [[attrib -s -h /s /d E:\*]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[attrib +r secret.txt]] ثم [[echo more>> secret.txt]] ثم [[del secret.txt]]. كل واحد هيعمل إيه؟ وإيه الـ [[errorlevel]]؟`, done: R`الإضافة طلّعت [[Access is denied.]] و [[errorlevel]] فضل 0، و [[del]] طبع المسار و [[Access is denied.]] والملف فضل. [[attrib -r]] أو [[del /f]] يحلوها. ده سبب «الملف مش راضي يتمسح» في نص الحالات.`, sol: R`~~~bat a3.bat
@echo off
attrib +r secret.txt
cmd /c exit 0
echo more>> secret.txt
echo errorlevel=%errorlevel%
del secret.txt
echo errorlevel=%errorlevel%
attrib -r secret.txt
~~~

~~~text الناتج
Access is denied.
errorlevel=0
C:\lab\secret.txt
Access is denied.
errorlevel=0
~~~

[[R]] بيمنع الكتابة والمسح، والاتنين طلّعوا [[Access is denied.]] **وكود 0**، فسكربت مش هياخد باله. [[attrib -r]] بيرجّع الملف عادي، أو [[del /f]] بيمسحه على طول. لما ملف «مش راضي يتمسح» بص على [[attrib]] الأول قبل الصلاحيات.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[attrib /?]] اعرف الفرق بين [[/s]] و [[/d]]، وخبّي كل ملفات [[.txt]] في فولدر واللي تحته، وبعدين اظهر كل حاجة (ملفات وفولدرات).`, done: R`[[/S]] يطبّق على الملفات المطابقة في الفولدرات اللي تحت، و [[/D]] يشمل الفولدرات كمان. [[attrib +h /s *.txt]] ثم [[dir /b /s /ah]] طبع الملفات المخفية، و [[attrib -h /s /d *]] ثم [[dir /b /s /ah]] طبع [[File Not Found]].`, sol: R`~~~cmd
attrib /? | findstr /c:"/S" /c:"/D"
mkdir docs\old
echo first>docs\a.txt
echo second>docs\old\b.txt
attrib +h /s *.txt
dir /b /s /ah
attrib -h /s /d *
dir /b /s /ah
~~~

~~~text الناتج
       [drive:][path][filename] [/S [/D]] [/L]
  /S  Processes matching files in the current folder
  /D  Processes folders as well.
C:\lab\secret.txt
C:\lab\docs\a.txt
C:\lab\docs\old\b.txt
File Not Found
~~~

- [[/S]]: الملفات المطابقة هنا وفي كل الفولدرات اللي تحت.
- [[/D]]: يشمل الفولدرات نفسها (ومينفعش من غير [[/S]]، سطر الاستخدام كاتب [[/D]] جوه الأقواس بتاعة [[/S]]).

[[+h /s *.txt]] خبّى ملفات txt بس، و [[-h /s /d *]] أظهر كل حاجة ملفات وفولدرات، فـ [[dir /ah]] بقى [[File Not Found]].` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك قال «خبّيت [[.env]] بـ [[attrib +h]] فبقى آمن». اكتبله ٣ سطور: ليه مش أمان، وإيه اللي بيحمي فعلًا.`, done: R`[[dir /a]] و Explorer بـ «Hidden items» و [[git add .]] بيشوفوه عادي، و [[attrib]] نفسه مش صلاحيات. اللي بيحمي: [[.gitignore]] عشان ميترفعش، و [[icacls]] للصلاحيات (درس [[icacls]])، والأسرار برا المشروع أصلًا.`, sol: R`إجابة نموذجية:

> [[attrib +h]] بيخبّي الملف من [[dir]] العادي و Explorer الافتراضي بس، مش صلاحيات: [[dir /a]] و «Hidden items» في Explorer و [[git add .]] و [[type .env]] كلهم بيشوفوه ويقروه عادي. اللي بيحمي فعلًا: [[.env]] في [[.gitignore]] عشان ميترفعش، وصلاحيات NTFS بـ [[icacls]] لو الجهاز عليه يوزرز تانيين، والأحسن إن الأسرار متبقاش جوه فولدر المشروع أصلًا (متغيرات بيئة أو secrets manager).

اتجرّب: بعد [[attrib +h .env]]، [[type .env]] طبع المحتوى عادي، و [[dir /b /a]] بيعرضه.` },
          ],
          deep: {
            why: "تغيير خصائص الملفات: مخفي، وread-only، وsystem. أحيانًا محتاجها لما ملف مش بيتمسح.",
            how: R`[[attrib file]] من غير علامات بيعرض الـ attributes الحالية: [[A]] archive (اتعدّل من آخر باك أب، وموجودة على أغلب الملفات)، و [[H]] hidden، و [[R]] read-only، و [[S]] system.

[[+]] بتحط علامة و [[-]] بتشيلها: [[+h]] يخبّي، و [[+r]] يمنع التعديل والمسح العادي ([[del]] يقول [[Access is denied.]] إلا مع [[/f]])، و [[+s]] يعلّمه ملف سيستم.

[[attrib +r *.txt /s]] يطبّق على الملفات في كل الفولدرات الفرعية، و [[/d]] معاها يطبّق على الفولدرات نفسها كمان.

لما ملف مش بيتمسح بسبب attribute: [[attrib -r -s -h file.txt]] وبعدين [[del file.txt]].`,
            when: "عرض أو تغيير attributes. لما del بيرفض.",
            mistakes: R`تفتكر [[+h]] بيحمي الملف: أي حد يكتب [[dir /a]] أو يفعّل Show hidden files هيشوفه. أو تحاول [[attrib -h]] على ملف عليه [[S]] كمان فيرفض، فشيلهم مع بعض [[-h -s]]. أو تشيل الـ attributes من ملفات نظام ويندوز (زي pagefile.sys) من غير سبب.`
          },
          teach: R`## الفكرة

كل ملف في ويندوز عليه شوية علامات (attributes)، كل علامة حرف. [[attrib]] بيعرضها ويحط ويشيل منها. هنجرب على ملف [[secret.txt]] عادي، في CMD على ويندوز 11.

| الحرف | اسمه | معناه |
|---|---|---|
| [[A]] | Archive | الملف اتعدّل من آخر باك أب (بتتحط لوحدها على أي ملف جديد) |
| [[H]] | Hidden | مخفي |
| [[R]] | Read-only | قراءة بس، ممنوع تعديل أو مسح |
| [[S]] | System | ملف نظام |

---

## ١. [[attrib secret.txt]]: اعرض

~~~cmd
attrib secret.txt
~~~

~~~text الناتج (اتشغّل فعلًا)
A                    C:\lab\secret.txt
~~~

الحروف على الشمال هي العلامات، والمسار الكامل على اليمين. الملف جديد، فعليه [[A]] بس.

---

## ٢. [[attrib +h secret.txt]]: خبّي

[[+]] حط العلامة، و [[h]] هي hidden:

~~~cmd
attrib +h secret.txt
attrib secret.txt
~~~

~~~text الناتج (اتشغّل فعلًا)
A   H                C:\lab\secret.txt
~~~

بقى عليه [[H]]. وده اللي حصل مع [[dir]]:

| الأمر | ظهر secret.txt؟ |
|---|---|
| [[dir /b]] | لأ |
| [[dir /b /a]] | آه |
| [[dir /b /ah]] | آه (المخفي بس) |

فالإخفاء ده شكلي: أي حد يكتب [[dir /a]] أو يفعّل Show hidden files في Explorer هيشوفه.

---

## ٣. [[attrib -h secret.txt]]: أظهر

[[-]] شيل العلامة. بس هنا فيه فخ اتجرب:

~~~cmd
attrib +r secret.txt
~~~

~~~text الناتج (والملف لسه مخفي، اتشغّل فعلًا)
Not resetting hidden file - C:\lab\secret.txt
~~~

attrib **رفض** يغيّر أي حاجة في ملف مخفي (أو ملف نظام) إلا لو انت ذاكر العلامة دي نفسها في نفس الأمر. يعني لازم تشيلهم مع بعض:

~~~cmd
attrib -h -r secret.txt
attrib secret.txt
~~~

~~~text الناتج (اتشغّل فعلًا)
A                    C:\lab\secret.txt
~~~

ونفس الحكاية مع [[S]]: على ملف عليه [[+s +h]]، [[attrib -h]] لوحدها طلعت [[Not resetting system file]]، و [[attrib -s -h]] نجحت.

---

## ٤. علاقته بالمسح

اتجرب في درس del:

- ملف عليه [[R]]: [[del]] قال [[Access is denied.]]
- ملف عليه [[H]]: [[del]] قال [[Could Not Find]] كأنه مش موجود.

فلما ملف «مش راضي يتمسح»، شوف علاماته بـ [[attrib file]]، وشيلها: [[attrib -r -s -h file]].

---

### علامة الـ archive

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[attrib -a]] | شيل علامة A (معناها «الملف اتغيّر من آخر backup») | [[attrib -a fruits.txt]] وبعدها [[attrib fruits.txt]]: أول العمود بقى فاضي |
| [[attrib +a]] | رجّعها | [[attrib +a fruits.txt]] رجّع [[A]] في أول السطر |

برامج الـ backup القديمة و [[xcopy /m]] (من الوثائق) بتنسخ الملفات اللي عليها A بس وبعدين تشيلها، فأي تعديل جديد يرجّعها لوحده.

---

### على فولدر كامل: [[/s]] و [[/d]]، وباقي العلامات

اتجرب على فولدر [[proj]] فيه [[b.js]] وفولدر [[src]] فيه [[a.js]]:

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[attrib +r]] | read-only: محدش يعدّل أو يمسح من غير ما يشيلها | [[attrib +r proj\*.js /s]] حطّها على الاتنين، و [[attrib proj\*.js /s]] طبع [[A    R               C:\lab\proj\src\a.js]] و [[A    R               C:\lab\proj\b.js]] |
| [[attrib -r]] | شيلها | [[attrib -r proj\*.js /s]] رجّع الاتنين [[A]] بس. ده أول حاجة تعملها لما ملف بيقول [[Access is denied.]] وانت صاحبه |
| [[attrib /s]] | طبّق على الملفات اللي بتطابق الاسم في الفولدر ده **وكل اللي تحته** | من غير [[/s]]، [[attrib +r proj\*.js]] كان هيمسك [[b.js]] بس. و [[/s]] لوحده بيمسك **ملفات** بس، مش فولدرات |
| [[attrib /d]] | مع [[/s]]: طبّق على الفولدرات كمان | [[attrib +h proj\* /s /d]] خبّى [[b.js]] وفولدر [[src]] نفسه، و [[attrib proj\* /d]] طبع [[A   HR               C:\lab\proj\b.js]] و [[H                C:\lab\proj\src]]. من غير [[/d]] الفولدر مكانش هيتخبّى |
| [[attrib +s]] | علامة ملف نظام | [[attrib +s proj\b.js]] وبعدها [[attrib proj\b.js]] طبع [[A  S                 C:\lab\proj\b.js]]. ملف عليه [[S]] و [[H]] مبيبانش حتى لو Explorer مظبوط يوري المخفي، وده اللي فيروسات الفلاشات بتعمله في الفولدرات، فالتصليح [[attrib -s -h -r X:\* /s /d]] |

---

## الخلاصة

| عايز | اكتب |
|---|---|
| اعرض العلامات | [[attrib file]] |
| خبّي | [[attrib +h file]] |
| أظهر | [[attrib -h file]] |
| اقفل التعديل | [[attrib +r file]] |
| شيل كل حاجة | [[attrib -r -s -h file]] |
| على فولدر وكل اللي جواه | ضيف [[/s /d]] |

في لينكس مفيش علامة hidden: الملف اللي اسمه بيبدأ بنقطة ([[.env]]) هو المخفي، والقراءة بس بـ [[chmod]].`,
          lines: [
            R`[[+h]] بيحط علامة hidden على الملف، فـ [[dir]] العادي و Explorer (لو Show hidden مقفولة) مش هيظهروه، بس الملف موجود ويتفتح عادي بـ [[type secret.txt]] لو تعرف اسمه. ده إخفاء من العين مش حماية: [[dir /a]] بيظهره.`,
            R`[[-h]] بيشيل علامة hidden فيرجع يظهر في [[dir]]. و [[attrib secret.txt]] من غير علامات بيعرض الحالي: حروف زي [[A]] و [[H]] و [[R]] و [[S]] قدام المسار. ولو الملف عليه [[S]] (system) كمان لازم تشيلهم مع بعض: [[attrib -h -s secret.txt]].`,
          ],
          sol: R`[[attrib +h secret.txt]] مش بيطبع حاجة. [[dir]] مش هيعرض secret.txt خالص، و [[dir /a]] هيعرضه. و [[attrib secret.txt]] بيوريك حروف الـ attributes قبل المسار، وهتلاقي فيها [[H]].

[[dir /ah]] بيعرض المخفي بس. ده «إخفاء» شكلي: أي حد يكتب dir /a أو يفعّل Show hidden files في Explorer هيشوفه، فمش حماية. ولو [[attrib -h]] رفض وقال Not resetting system file، يبقى الملف عليه [[+s]] كمان، شيلهم مع بعض: [[attrib -h -s secret.txt]].`
        },
        {
          cmd: "tar",
          title: "اضغط وفك zip و tar.gz بـ tar اللي جاي مع ويندوز",
          desc: R`من ويندوز 10 (1803) فيه [[tar.exe]] في System32: نسخة [[bsdtar]] من libarchive، نفس فكرة tar في لينكس والماك. بيعمل ويفك [[.tar]] و [[.tar.gz]] (أو [[.tgz]])، وبيفك [[.zip]] كمان، وبيعمل zip بـ [[-a]].

الحروف الأساسية: [[-c]] اعمل أرشيف، [[-x]] فك، [[-t]] اعرض اللي جوه، و [[-f]] اسم الأرشيف (لازم)، و [[-z]] gzip، و [[-v]] اطبع كل ملف، و [[-C]] الفولدر اللي يشتغل فيه. فـ [[tar -czf site.tgz site]] يضغط، و [[tar -xf site.tgz -C out]] يفك جوه [[out]].

الحروف حساسة لـ capital و small: [[-C]] فولدر و [[-c]] إنشاء.`,
          example: R`tar -cf site.tar site
tar -tf site.tar
tar -czf site.tgz site
tar -xf site.tgz -C out
tar -a -cf site.zip site
tar -czf noimg.tgz --exclude=img site`,
          try: R`اعمل فولدر [[site]] فيه [[index.html]] وفولدر [[css]]، واضغطه [[site.tgz]]، واعرض اللي جواه بـ [[tar -tvf]]، وفكّه في فولدر [[out]] جديد. قارن حجم [[site.tar]] بـ [[site.tgz]].`,
          teach: R`## الفكرة

**tar** بيلم ملفات وفولدرات كتير في ملف واحد (أرشيف) ومعاهم الأسامي والتواريخ، و **gzip** بيضغط الملف ده. [[.tar.gz]] = الاتنين. ده الشكل الشائع في لينكس وفي ملفات المشاريع المفتوحة، و zip الشائع في ويندوز. [[tar.exe]] بيتعامل مع الاتنين.

جهّزت فولدر [[site]] في [[C:\lab]] فيه [[index.html]] و [[css\style.css]] و [[img\logo.txt]]. اتشغّل في cmd.exe على ويندوز 11، [[tar --version]] = [[bsdtar 3.8.9]].

---

## ١. [[tar -c]] و [[tar -f]]: اعمل أرشيف

~~~cmd
tar -cf site.tar site
~~~

مبيطبعش حاجة لو نجح (errorlevel 0). [[-c]] = create، و [[-f site.tar]] = اسم الملف اللي هيتعمل. **[[-f]] لازم يكون آخر حرف في المجموعة** لأن اللي بعده هو الاسم: [[-cf site.tar]] صح، و [[tar -fc x.tar site]] طلّع [[tar: Must specify one of -c, -r, -t, -u, -x]] لأنه اعتبر [[c]] اسم الأرشيف ففضل من غير أمر.

---

## ٢. [[tar -t]]: اعرض اللي جوه من غير ما تفك

~~~text الناتج (اتشغّل فعلًا: tar -tf site.tar)
site/
site/css/
site/img/
site/index.html
site/img/logo.txt
site/css/style.css
~~~

المسارات بـ [[/]] مش [[\]] لأن الصيغة جاية من لينكس، و tar على ويندوز بيحوّلها لما يفك.

---

## ٣. [[tar -v]]: بالتفاصيل

~~~text الناتج (اتشغّل فعلًا: tar -tvf site.tar)
drwxrwxrwx  0 0      0           0 Dec 23 11:48 site/
-rw-rw-rw-  0 0      0          15 Dec 23 11:48 site/index.html
-rw-rw-rw-  0 0      0          16 Dec 23 11:48 site/css/style.css
~~~

(شلت سطرين.) الصلاحيات بشكل لينكس ([[d]] = فولدر)، والحجم بالبايت، والتاريخ. ومع [[-c]] بيطبع [[a site/index.html]] لكل ملف بيضيفه ([[a]] = added).

---

## ٤. [[tar -z]]: اضغط بـ gzip

~~~text الناتج (اتشغّل فعلًا: tar -czf site.tgz site ثم الحجم)
site.tar 5632
site.tgz 255
~~~

[[.tar]] من غير ضغط بيحجز 512 بايت لكل ملف وفولدر وأكتر، فبقى 5632 لـ 37 بايت نص. [[-z]] نزّله لـ 255. ولما تفك مش محتاج [[-z]]: bsdtar بيعرف نوع الضغط لوحده.

---

## ٥. [[tar -x]] و [[tar -C]]: فك في فولدر معين

~~~cmd
mkdir out
tar -xf site.tgz -C out
dir /s /b out
~~~

~~~text الناتج (اتشغّل فعلًا)
C:\lab\out\site
C:\lab\out\site\css
C:\lab\out\site\img
C:\lab\out\site\index.html
C:\lab\out\site\css\style.css
C:\lab\out\site\img\logo.txt
~~~

- من غير [[-C]] بيفك في الفولدر الحالي، و **بيكتب فوق** أي ملف بنفس الاسم من غير ما يسأل.
- [[-C]] لفولدر مش موجود: [[tar: could not chdir to 'nothere']] وكود 1. اعمله بـ [[mkdir]] الأول.
- ملف واحد بس: اكتب مساره زي ما [[-t]] طبعه: [[tar -xf site.tar -C out site/css/style.css]] فك الملف ده وفولدراته بس.

و [[-C]] مع [[-c]] معناه «ادخل الفولدر ده قبل ما تجمع»: [[tar -czf inner.tgz -C site .]] بيعمل أرشيف مساراته [[./index.html]] من غير [[site/]] في الأول.

---

## ٦. zip: [[tar -a]]

~~~cmd
tar -a -cf site.zip site
~~~

[[-a]] بيختار الصيغة من امتداد الاسم: [[.zip]] يبقى zip حقيقي يتفتح في File Explorer. ومن غير [[-a]] بيعمل tar عادي حتى لو سميته [[.zip]]. والفك: [[tar -xf ps.zip -C out]] فك zip عمله [[Compress-Archive]] في PowerShell عادي.

---

## ٧. استثني حاجة: [[--exclude]]

~~~text الناتج (اتشغّل فعلًا: tar -czf noimg.tgz --exclude=img site ثم tar -tf)
site/
site/css/
site/index.html
site/css/style.css
~~~

مفيد لـ [[--exclude=node_modules]] و [[--exclude=.git]] لما تبعت مشروع.

---

## الأخطاء اللي قابلتها

| الأمر | الرسالة | الحل |
|---|---|---|
| [[tar -xf none.tar]] | [[tar: Error opening archive: Failed to open 'none.tar']] | اسم الملف غلط أو مش في الفولدر ده |
| [[tar -xf site.tar -C nothere]] | [[tar: could not chdir to 'nothere']] | [[mkdir nothere]] الأول |
| [[tar -XF site.tar]] | [[tar: Failed to open 'F']] | الحروف small: [[-xf]] |

كلهم errorlevel 1.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| اضغط فولدر tar.gz | [[tar -czf name.tgz folder]] |
| اضغط zip | [[tar -a -cf name.zip folder]] |
| شوف اللي جوه | [[tar -tf name.tgz]] |
| فك في فولدر | [[tar -xf name.tgz -C out]] |
| من غير فولدر | [[--exclude=node_modules]] |

في PowerShell فيه [[Compress-Archive]] و [[Expand-Archive]] لـ zip بس.`,
          lines: [
            R`[[-c]] بيعمل أرشيف جديد و [[-f site.tar]] اسمه، و [[site]] الفولدر اللي جواه بكل اللي فيه. مفيش ضغط هنا، فالحجم أكبر من الملفات نفسها.`,
            R`[[-t]] بيعرض أسامي اللي جوه الأرشيف من غير ما يفك حاجة، بمسارات فيها [[/]]. اعملها قبل أي فك عشان تعرف هيطلع فين.`,
            R`[[-z]] بيضغط بـ gzip، فـ [[site.tgz]] طلع 255 بايت بدل 5632 للـ tar العادي.`,
            R`[[-x]] بيفك، و [[-C out]] بيخليه يفك جوه [[out]] بدل الفولدر الحالي. [[out]] لازم يكون موجود، ومش محتاج [[-z]] لأن tar بيعرف الضغط لوحده.`,
            R`[[-a]] بيختار الصيغة من الامتداد، فـ [[site.zip]] بقى zip حقيقي يتفتح في File Explorer.`,
            R`[[--exclude=img]] بيشيل أي ملف أو فولدر اسمه [[img]] من الأرشيف، فـ [[tar -tf noimg.tgz]] طلع من غيره.`,
          ],
          deep: {
            why: R`ملفات المشاريع المفتوحة والسيرفرات بتيجي [[.tar.gz]]، والباك أب ونقل مشروع من جهاز لجهاز أسهل في ملف واحد مضغوط. قبل [[tar.exe]] كان لازم 7-Zip أو WSL، دلوقتي موجود في كل ويندوز 10 و 11 ومن سكربت batch عادي.`,
            how: R`[[tar.exe]] هو bsdtar من مكتبة libarchive (نفس اللي في الماك)، فبيقرا صيغ كتير (tar و gzip و bzip2 و xz و zstd و zip و 7z للقراية) ويعرف الصيغة من أول بايتات الملف مش من الامتداد. وهو بيكتب بيقرا الفولدر بالترتيب ويكتب header لكل ملف (اسمه وحجمه وتاريخه) وبعده المحتوى، و [[-z]] بيعدّي كل ده على gzip. وبيكتب المسارات بـ [[/]] ويحوّلها لما يفك.`,
            when: R`تبعت مشروع من غير [[node_modules]]، أو تفك ملف [[.tar.gz]] نزل من GitHub Releases، أو تعمل باك أب يومي بتاريخ في الاسم (درس [[backup-date.bat]])، أو تفك zip من سكربت من غير PowerShell.`,
            mistakes: R`[[-fc]] بدل [[-cf]] (الاسم لازم بعد [[f]] على طول، وإلا [[Must specify one of -c, -r, -t, -u, -x]]). [[-X]] أو [[-F]] capital. تفك من غير [[-C]] فيكتب فوق ملفات بنفس الاسم. تسمي tar عادي [[.zip]] من غير [[-a]] فـ File Explorer يرفضه. تنسى إن [[-C]] لازم فولدر موجود.`
          },
          practice: [
            { lvl: 'سريع', t: R`**مراجعة:** اعرض محتوى [[site.tgz]] بالأحجام والتواريخ من غير ما تفكه.`, done: R`كتبت [[tar -tvf site.tgz]] وطلع سطر لكل ملف بحجمه.`, sol: R`~~~cmd
tar -tvf site.tgz
~~~

~~~text الناتج (اتشغّل فعلًا، أول 4 سطور)
drwxrwxrwx  0 0      0           0 Dec 23 11:48 site/
drwxrwxrwx  0 0      0           0 Dec 23 11:48 site/css/
drwxrwxrwx  0 0      0           0 Dec 23 11:48 site/img/
-rw-rw-rw-  0 0      0          15 Dec 23 11:48 site/index.html
~~~

[[-t]] للعرض و [[-v]] للتفاصيل و [[-f]] لاسم الملف، ومش محتاج [[-z]] مع ملف مضغوط لأن tar بيعرف لوحده.` },
            { lvl: 'تطبيق', t: R`**ابني سكربت:** [[pack.bat]] بيضغط فولدر المشروع الحالي في [[..\project-YYYYMMDD.tgz]] من غير [[node_modules]] و [[.git]]، ويطبع عدد الملفات اللي دخلت.`, done: R`الأرشيف اتعمل جنب الفولدر، و [[tar -tf]] عليه مفيهوش [[node_modules]]، والعدد اتطبع.`, sol: R`~~~bat pack.bat
@echo off
setlocal
for /f %%d in ('powershell -NoProfile -c "Get-Date -f yyyyMMdd"') do set "D=%%d"
for %%p in ("%CD%") do set "NAME=%%~nxp"
set "OUT=..\%NAME%-%D%.tgz"
tar -czf "%OUT%" --exclude=node_modules --exclude=.git .
if errorlevel 1 echo pack failed& exit /b 1
for /f %%n in ('tar -tf "%OUT%" ^| find /c /v ""') do echo %OUT%: %%n entries
tar -tf "%OUT%" | findstr /i node_modules >nul && echo WARNING: node_modules inside
exit /b 0
~~~

~~~text الناتج (اتشغّل فعلًا في فولدر shop فيه src و node_modules و .git)
..\shop-20261223.tgz: 6 entries
~~~

- التاريخ من PowerShell بصيغة ثابتة، لأن [[%date%]] شكله بيختلف من جهاز لجهاز (درس [[%time%]] فيه مسافة).
- [[%%~nxp]] على [["%CD%"]] بيطلّع اسم الفولدر الحالي بس ([[shop]]).
- الأرشيف برّه الفولدر ([[..\]])، وإلا tar هيحاول يضيف الأرشيف لنفسه وهو بيتكتب.
- العدد 6 = [[./]] و [[./src/]] و [[./src/app.js]] و [[./package.json]] و [[./README.md]] و [[./pack.bat]] نفسه (لو مش عايزه زوّد [[--exclude=pack.bat]]). مفيش ولا سطر [[node_modules]] ولا [[.git]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[tar -cf site.zip site]] (من غير [[-a]]). هيتفتح في File Explorer كـ zip؟ اعرف بـ [[tar -tvf]] وبأول بايتات الملف.`, done: R`لقيت إنه tar مش zip (أول بايتات مش [[PK]])، وإن [[-a]] هو اللي بيخليه zip.`, sol: R`~~~cmd
tar -cf fake.zip site
tar -a -cf real.zip site
powershell -NoProfile -c "foreach($f in 'fake.zip','real.zip'){ $b=[IO.File]::ReadAllBytes($f)[0..1]; '{0}: {1}' -f $f,[Text.Encoding]::ASCII.GetString($b) }"
~~~

~~~text الناتج (اتشغّل فعلًا)
fake.zip: si
real.zip: PK
~~~

ملف zip لازم يبدأ بـ [[PK]] (اسم صاحب الصيغة). [[fake.zip]] بيبدأ باسم أول ملف ([[site/]]) لأنه tar عادي، فـ File Explorer هيقول إنه مش zip صالح. [[-a]] بيقرا الامتداد ويختار الصيغة.` },
          ],
          ref: [
            { t: "Microsoft Learn: tar", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tar" },
            { t: "bsdtar(1) manual (libarchive)", url: "https://man.freebsd.org/cgi/man.cgi?query=bsdtar" },
          ],
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
mkdir site\css
> site\index.html echo hi
> site\css\a.css echo body{}
tar -czf site.tgz site
tar -tf site.tgz
mkdir out
tar -xf site.tgz -C out
if exist out\site\css\a.css echo extracted-ok
tar -xf site.tgz -C nothere 2>nul
echo el=%errorlevel%`, expect: [R`site/index.html`, R`site/css/a.css`, R`extracted-ok`, R`el=1`] },
          ],
          sol: R`[[tar -czf site.tgz site]] ثم [[tar -tvf site.tgz]] طلّع سطر لكل ملف وفولدر بالحجم والتاريخ، و [[mkdir out]] ثم [[tar -xf site.tgz -C out]] عمل [[out\site\index.html]] و [[out\site\css\style.css]]. الحجم: [[site.tar]] 5632 بايت و [[site.tgz]] 255، لأن tar العادي بيحجز 512 بايت لكل header وكل ملف، و gzip بيضغط الفراغات دي.`
        },
        {
          cmd: "expand / compact",
          title: "فك ملفات cab بـ expand، واضغط على الديسك بـ compact",
          desc: R`أمرين بأسامي شبه بعض وشغل مختلف:

- [[expand]] بيفك ملفات **cab** (صيغة الضغط بتاعة مايكروسوفت في الدرايفرات والتحديثات، وملفات بتنتهي بـ [[_]] زي [[app.lo_]]). [[expand -d pack.cab]] يعرض اللي جوه، و [[expand pack.cab -f:* out]] يفكه كله.
- [[compact]] بيضغط ملفات **على NTFS نفسه**: الملف يفضل بنفس اسمه ويتفتح عادي، بس بياخد مساحة أقل على الديسك. [[compact /c logs\a.log]] يضغط، و [[compact /u]] يرجّعه، و [[compact]] لوحده يقولك اتضغط ولا لأ.

الاتنين من غير Admin على ملفاتك، والاتنين مش zip: لـ zip استخدم [[tar]].`,
          example: R`expand -d pack.cab
expand pack.cab -f:* out
expand -r app.lo_ out
compact logs\a.log
compact /c logs\a.log
compact /c /s:logs /i /q
compact /u logs\a.log`,
          try: R`اعمل ملف لوج كبير شوية ([[for /l %i in (1,1,400) do @echo line %i ok>>app.log]])، وانسخه في فولدر [[logs]]، واضغطه بـ [[compact /c]]. قارن «stored in» قبل وبعد، وافتح الملف في notepad: اتغيّر؟`,
          teach: R`## الفكرة

| | [[expand]] | [[compact]] |
|---|---|---|
| بيشتغل على | ملف [[.cab]] أو [[.xx_]] | أي ملف أو فولدر على NTFS |
| الناتج | ملفات جديدة متفكوكة | نفس الملف، مساحته على الديسك أقل |
| بتشوفه إزاي | فولدر الخرج | [[compact]] أو حرف [[C]] في القايمة |

جهّزت في [[C:\lab]] ملف [[app.log]] (400 سطر، 12692 بايت) و [[readme.txt]]، وعملت منهم [[app.lo_]] و [[pack.cab]] بأداة [[makecab]] (أداة التغليف المقابلة، مش موضوع الدرس). اتشغّل في cmd.exe على ويندوز 11 من غير Admin.

---

## ١. [[expand -d]]: إيه اللي جوه الـ cab؟

~~~text الناتج (اتشغّل فعلًا: expand -d pack.cab)
Microsoft (R) File Expansion Utility
Copyright (c) Microsoft Corporation. All rights reserved.

pack.cab: app.log
pack.cab: readme.txt

2 files total.
~~~

[[-d]] بيعرض (display) من غير ما يفك. اعملها الأول دايمًا.

---

## ٢. [[expand -f]]: فك ملف معين أو الكل

~~~text الناتج (اتشغّل فعلًا: expand pack.cab -f:* out)
Adding out\app.log to Extraction Queue
Adding out\readme.txt to Extraction Queue

Expanding Files ....

Expanding Files Complete ...
2 files total.
~~~

- الشكل: [[expand <cab> -f:<اسم أو *> <فولدر الخرج>]]. [[-f:readme.txt]] فك ملف واحد بس.
- الفولدر لازم يكون موجود ([[mkdir out]]).
- من غير [[-f]] مع cab فيه أكتر من ملف مش هيعرف يفك إيه، فاكتب [[-f:*]].

---

## ٣. [[expand -r]]: ملف [[.xx_]] باسمه الأصلي

الملفات اللي بتنتهي بـ [[_]] (زي [[app.lo_]]) دي cab فيها ملف واحد، والحرف الأخير من الامتداد اتبدل بـ [[_]]:

~~~text الناتج (اتشغّل فعلًا: expand -r app.lo_ out ثم dir /b out)
Adding out\app.log to Extraction Queue

Expanding Files ....

Expanding Files Complete ...
app.log
~~~

[[-r]] (rename) رجّع الاسم الأصلي [[app.log]] اللي متخزّن جوه. ومن غير [[-r]] لازم تكتب اسم الخرج بنفسك: [[expand app.lo_ out\app.log]].

---

## ٤. أخطاء [[expand]]

| الأمر | الرسالة | الكود |
|---|---|---|
| [[expand none.cab out]] | [[Can't open input file: none.cab.]] | -1 |
| [[expand app.lo_ nothere\app.log]] | [[Expanding File app.lo_ Incomplete, Error Code=0x80070003]] و [[The system cannot find the path specified.]] | 1 |

---

## ٥. [[compact]] لوحده: الملف ده مضغوط؟

~~~text الناتج (اتشغّل فعلًا: compact logs\a.log)
 Listing C:\lab\logs\
 New files added to this directory will not be compressed.

    12692 :     12692 = 1.0 to 1   a.log

Of 1 files within 1 directories
0 are compressed and 1 are not compressed.
~~~

السطر: الحجم الحقيقي [[:]] الحجم على الديسك [[=]] نسبة الضغط، وبعدين حرف الحالة ([[C]] مضغوط، فاضي يعني لأ) والاسم. والسطر اللي فوق بيقولك الفولدر نفسه بيضغط الملفات الجديدة ولا لأ.

---

## ٦. [[compact /c]]: اضغط

~~~text الناتج (اتشغّل فعلًا: compact /c logs\a.log)
 Compressing files in C:\lab\logs\

a.log                   12692 :      4096 = 3.1 to 1 [OK]

1 files within 1 directories were compressed.
12,692 total bytes of data are stored in 4,096 bytes.
~~~

12692 بايت بقوا 4096 على الديسك (اللوج نص متكرر فبيتضغط كويس). **الملف نفسه ماتغيّرش**: [[dir]] لسه بيقول 12,692، و notepad بيفتحه عادي. ويندوز بيفك وهو بيقرا وبيضغط وهو بيكتب.

---

## ٧. فولدر كامل: [[compact /s]] و [[/i]] و [[/q]]

~~~cmd
compact /c /s:logs /i /q
~~~

~~~text الناتج (اتشغّل فعلًا)
 Setting the directory C:\lab\logs\ to compress new files
 Compressing files in C:\lab\logs\
 Compressing files in C:\lab\logs\old\

4 files within 3 directories were compressed.
~~~

- [[/s:logs]]: الفولدر ده وكل اللي تحته، **ومعلّم الفولدر** إن أي ملف جديد يتضغط لوحده ([[New files added to this directory will be compressed.]]).
- [[/i]]: كمّل لو ملف فيه مشكلة.
- [[/q]]: الملخص بس، من غير سطر لكل ملف.

---

## ٨. [[compact /u]] و [[/f]] و [[/exe]]

| الـ switch | بيعمل إيه | اللي طلع عندي |
|---|---|---|
| [[compact /u]] | يفك الضغط (uncompress) | [[a.log]] و OK ورجع [[12692 : 12692]] |
| [[compact /f]] | يضغط حتى لو معلّم مضغوط | من غيره [[0 files ... were compressed]] على ملف متعلّم، ومعاه [[b.log ... 3.1 to 1]] و OK |
| [[compact /exe]] | ضغط أقوى للملفات اللي بتتقري بس (برامج): [[/exe:xpress4k]] و [[xpress8k]] و [[xpress16k]] و [[lzx]] | [[/exe:lzx]] نزّل الملف لـ 4096، وحرف الحالة بقى [[l]] مش [[C]] |
| [[compact /c]] | الضغط العادي (LZNT1) | [[3.1 to 1]] |
| [[compact /s]] | الفولدر واللي تحته | [[4 files within 3 directories]] |
| [[compact /i]] | يكمّل بعد الأخطاء | |
| [[compact /q]] | ملخص بس | |

و [[/exe]] للملفات اللي مش بتتعدّل: لو اتكتب فيها، ويندوز بيشيل الضغط ده.

---

## الفخ: اسم غلط ومفيش خطأ

~~~text الناتج (اتشغّل فعلًا: compact /c nothere.log ثم echo %errorlevel%)
 Compressing files in C:\lab\

0 files within 1 directories were compressed.
0
~~~

[[compact]] بيعامل الاسم كـ pattern، فلو ملقاش حاجة بيقول «0 files» والكود 0. في سكربت اتأكد بـ [[if exist]] الأول، أو دوّر على [[0 files]] في الناتج.

---

## إمتى متضغطش

- ملفات مضغوطة أصلًا (zip و jpg و mp4): [[r.zip]] فضل [[94 : 94 = 1.0 to 1]]، يعني شغل CPU على الفاضي.
- ملفات بتتكتب كتير جدًا (قواعد بيانات، VM): الضغط وقت الكتابة بيبطّأ.
- [[compact /compactos]] (يضغط ويندوز نفسه) محتاج Admin وبيغيّر النظام كله: من الوثائق بس.`,
          lines: [
            R`[[-d]] بيعرض أسامي الملفات اللي جوه [[pack.cab]] من غير ما يفكها: [[pack.cab: app.log]] و [[pack.cab: readme.txt]] و [[2 files total.]].`,
            R`[[-f:*]] بيقوله يفك كل الملفات، و [[out]] الفولدر اللي هيتحطوا فيه (لازم يكون موجود). بيطبع [[Adding out\app.log to Extraction Queue]] لكل ملف.`,
            R`[[app.lo_]] ملف cab فيه ملف واحد، و [[-r]] بيرجّعله اسمه الأصلي [[app.log]] جوه [[out]] بدل ما تكتب الاسم بنفسك.`,
            R`[[compact]] من غير switch بيعرض حالة الضغط بس: [[12692 : 12692 = 1.0 to 1]] يعني مش مضغوط، والحجم على الديسك زي الحقيقي.`,
            R`[[/c]] بيضغط الملف على NTFS: [[12692 : 4096 = 3.1 to 1]] وبعدها OK. الاسم والمحتوى زي ما هم، والمساحة على الديسك بس اللي قلت.`,
            R`[[/s:logs]] الفولدر وكل اللي تحته وبيعلّمه يضغط الملفات الجديدة، و [[/i]] يكمّل لو ملف فشل، و [[/q]] يطبع الملخص بس.`,
            R`[[/u]] بيشيل الضغط ويرجّع الملف [[12692 : 12692]]. مفيش فقد بيانات في أي اتجاه.`,
          ],
          deep: {
            why: R`[[expand]] بتقابله لما تفك درايفر أو ملف من CD تسطيب قديم أو تحديث، وملفات [[.cab]] مش بتتفتح بـ [[tar]] دايمًا. و [[compact]] بيوفّر مساحة على لابتوب ديسكه صغير لفولدرات لوجات أو أرشيف بتقراه بس، من غير ما تحوّلها zip وتفكها كل مرة.`,
            how: R`الـ cab صيغة أرشيف من مايكروسوفت (ضغط MSZIP أو LZX). الملف اللي بيخلص بـ [[_]] ده cab فيه ملف واحد، واسمه الأصلي متخزّن جواه، وده اللي [[-r]] بيقراه. أما [[compact]] فبيشغّل خاصية في NTFS: الملف بيتقسم أجزاء 64KB وكل جزء بيتضغط لوحده (LZNT1)، والنظام بيفك الجزء اللي بيتقري بس. [[/exe]] بيستخدم ضغط تاني (WOF) أقوى بس مخصص للملفات اللي مش بتتغيّر.`,
            when: R`[[expand]]: ملف [[.cab]] أو [[.xx_]] من درايفر أو تحديث. [[compact /c /s:folder]]: فولدر لوجات أو أرشيف قديم على ديسك قرب يتملي. [[compact]] لوحده: تعرف ليه حجم ملف على الديسك أقل من حجمه.`,
            mistakes: R`تحاول تفك zip بـ [[expand]] (استخدم [[tar -xf]]). تنسى [[-f:*]] مع cab فيه أكتر من ملف. تفك لفولدر مش موجود. تفتكر [[compact]] بيعمل ملف مضغوط جديد زي zip. تضغط jpg و mp4 وتستنى توفير. تعتمد على errorlevel [[compact]] مع اسم غلط (بيرجّع 0).`
          },
          practice: [
            { lvl: 'سريع', t: R`**مراجعة:** عندك [[driver.cab]]. اعرض اللي جواه، وبعدين فك ملف [[readme.txt]] منه بس في فولدر [[x]].`, done: R`[[expand -d driver.cab]] عرض الأسامي، و [[mkdir x]] ثم [[expand driver.cab -f:readme.txt x]] فك الملف ده بس.`, sol: R`~~~cmd
expand -d pack.cab
mkdir x
expand pack.cab -f:readme.txt x
dir /b x
~~~

~~~text الناتج (اتشغّل فعلًا على pack.cab)
pack.cab: app.log
pack.cab: readme.txt

2 files total.
Adding x\readme.txt to Extraction Queue

Expanding Files ....

Expanding Files Complete ...
readme.txt
~~~

(شلت سطرين الـ Copyright.) [[-d]] الأول عشان تعرف الاسم بالظبط، وبعدين [[-f:]] بالاسم ده. الفولدر [[x]] لازم يتعمل قبلها.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** اضغط نسخة من [[app.log]] بـ [[compact /c]] ونسخة بـ [[tar -czf]]. مين وفّر أكتر؟ ومين ينفع تفتحه في notepad على طول؟`, done: R`[[compact]] نزّله لـ 4096 على الديسك والملف بيتفتح عادي، و [[tar.gz]] طلع أصغر بكتير بس لازم يتفك الأول.`, sol: R`~~~cmd
mkdir cmp & copy /y app.log cmp\a.log >nul & copy /y app.log cmp\b.log >nul
compact /c cmp\a.log | findstr a.log
tar -czf cmp\b.tgz -C cmp b.log
for %f in (cmp\b.tgz) do @echo b.tgz %~zf
~~~

~~~text الناتج (اتشغّل فعلًا)
a.log                   12692 :      4096 = 3.1 to 1 [OK]
b.tgz 1082
~~~

gzip بيضغط الملف كله مرة واحدة فبيلاقي التكرار في كل الـ 400 سطر (1082 بايت)، و NTFS بيضغط على أجزاء وبيحجز المساحة بوحدات 4096 فمش هينزل تحت كده. بس [[a.log]] بيتفتح وبيتكتب فيه عادي، و [[b.tgz]] لازم [[tar -xf]] الأول. اختار [[compact]] للي بتستخدمه، و [[tar]] للي هتبعته أو تأرشفه.` },
            { lvl: 'تحدي', t: R`**صلّح:** سكربت بيعمل [[compact /c %1]] و [[if errorlevel 1 echo FAILED]]، وكتبت اسم ملف غلط ومطلعش FAILED. ليه؟ وصلّحه.`, done: R`عرفت إن [[compact]] بيرجّع 0 حتى لو ملقاش الملف، وضفت [[if not exist]] قبله.`, sol: R`~~~bat squeeze.bat
@echo off
if "%~1"=="" echo usage: squeeze file& exit /b 2
if not exist "%~1" echo FAILED: %~1 not found& exit /b 1
compact /c "%~1" | findstr /c:"[OK]" >nul || (echo FAILED: not compressed& exit /b 1)
echo compressed %~1
~~~

~~~text الناتج (اتشغّل فعلًا)
> squeeze.bat nothere.log
FAILED: nothere.log not found
> squeeze.bat logs\a.log
compressed logs\a.log
~~~

[[compact]] بيعامل اللي بتكتبه كـ pattern، فمفيش ملفات = «0 files were compressed» والكود 0. فالسكربت لازم يتأكد بنفسه: [[if not exist]] للاسم، و [[findstr /c:"[OK]"]] إن الضغط حصل فعلًا. [[/c:]] عشان الأقواس المربعة متتفهمش كـ regex.` },
          ],
          ref: [
            { t: "Microsoft Learn: expand", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/expand" },
            { t: "Microsoft Learn: compact", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/compact" },
          ],
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
for /l %%i in (1,1,300) do @echo line %%i ok>>app.log
makecab app.log >nul
mkdir out
expand -r app.lo_ out >nul
fc /b app.log out\app.log >nul && echo expand-ok
compact /c app.log | findstr /c:"[OK]"
compact /u app.log >nul
compact /c nothere.log >nul
echo el=%errorlevel%`, expect: [R`expand-ok`, R`[OK]`, R`el=0`] },
          ],
          sol: R`[[compact /c logs\app.log]] طبع [[12692 :      4096 = 3.1 to 1]] وبعدها OK و [[12,692 total bytes of data are stored in 4,096 bytes.]]: الملف بياخد تلت المساحة على الديسك. notepad فتحه عادي بنفس الكلام، و [[dir]] لسه بيقول 12,692، لأن الضغط في NTFS نفسه مش في الملف. و [[compact logs\app.log]] بعدها بيحط [[C]] قبل الاسم.`
        },
        {
          cmd: "forfiles",
          title: "شغّل أمر على كل ملف بشرط: الاسم والتاريخ",
          desc: R`[[forfiles]] بيلف على ملفات فولدر (وتحته لو عايز)، ويشغّل أمر على كل ملف بيطابق الشرط. ميزته عن [[for]] إنه بيفلتر **بالتاريخ**: [[/d -30]] يعني الملفات اللي آخر تعديل ليها من 30 يوم أو أقدم.

الشكل: [[forfiles /p logs /s /m *.log /d -30 /c "cmd /c echo @path"]]. [[/p]] الفولدر، [[/s]] الفولدرات اللي تحته، [[/m]] الاسم (الافتراضي [[*]])، [[/d]] التاريخ، و [[/c]] الأمر. وجوه الأمر متغيرات زي [[@path]] و [[@file]] و [[@fdate]] و [[@fsize]].

القاعدة: [[/c]] لازم يبدأ بـ [[cmd /c]] لأي أمر داخلي ([[echo]] و [[del]] و [[if]])، وإلا [[ERROR: The system cannot find the file specified.]]`,
          example: R`forfiles /p logs /m *.log
forfiles /p logs /s /m *.log /c "cmd /c echo @relpath @fdate @fsize"
forfiles /p logs /s /m *.log /d -30 /c "cmd /c echo old: @path"
forfiles /p logs /s /d +11/01/2026 /c "cmd /c echo @file"
forfiles /p logs /c "cmd /c if @isdir==TRUE echo dir: @file"`,
          try: R`اعمل فولدر [[logs]] فيه 3 ملفات [[.log]]، وغيّر تاريخ واحد منهم لشهرين فاتوا بـ [[powershell -c "(Get-Item logs\old.log).LastWriteTime='2026-10-01'"]]. اطبع بـ [[forfiles]] الملفات الأقدم من 30 يوم بس.`,
          teach: R`## الفكرة

[[for %f in (*.log)]] بيلف على الأسامي بس. [[forfiles]] بيعرف كمان **تاريخ آخر تعديل** و **الحجم** وهل ده فولدر، وبيلف في الفولدرات اللي تحت. ده اللي بيخليه الأداة المعتادة لـ «امسح اللوجات الأقدم من أسبوعين».

جهّزت في [[C:\lab]]:

~~~text logs
logs\web.log      النهارده
logs\old.log      2026-10-01
logs\notes.txt    النهارده
logs\api\api.log  2026-11-01
~~~

(التواريخ اتغيّرت بـ PowerShell [[LastWriteTime]] على ملفات المعمل.) اتشغّل في cmd.exe على ويندوز 11، والتاريخ عندي بصيغة [[M/D/YYYY]].

---

## ١. [[forfiles /p]] و [[forfiles /m]]

~~~text الناتج (اتشغّل فعلًا: forfiles /p logs /m *.log)

"old.log"
"web.log"
~~~

- [[/p logs]] (path): الفولدر اللي يدوّر فيه. من غيره الفولدر الحالي.
- [[/m *.log]] (mask): الأسامي. من غيره [[*]] يعني كل حاجة، **حتى الفولدرات** ([[forfiles /p logs]] طلّع [["api"]] كمان).
- من غير [[/c]] الأمر الافتراضي [[cmd /c echo @file]]: الاسم بين تنصيص. وأول سطر فاضي دايمًا.

---

## ٢. [[forfiles /s]] و [[forfiles /c]] والمتغيرات

~~~text الناتج (اتشغّل فعلًا)
".\old.log" 10/1/2026 5
".\web.log" 12/23/2026 5
".\api\api.log" 11/1/2026 5
~~~

ده من [[forfiles /p logs /s /m *.log /c "cmd /c echo @relpath @fdate @fsize"]]. [[/s]] نزل جوه [[api]]، و [[/c]] شغّل الأمر لكل ملف بعد ما بدّل المتغيرات:

| المتغير | معناه | مثال من الناتج |
|---|---|---|
| [[@file]] | الاسم بالامتداد، بتنصيص | [["web.log"]] |
| [[@fname]] | الاسم من غير امتداد | [["notes"]] |
| [[@ext]] | الامتداد من غير نقطة | [["txt"]] |
| [[@path]] | المسار الكامل | [["C:\lab\logs\old.log"]] |
| [[@relpath]] | المسار من [[/p]] | [[".\api\api.log"]] |
| [[@isdir]] | [[TRUE]] لو فولدر | [[dir: "api"]] |
| [[@fsize]] | الحجم بالبايت | [[5]] |
| [[@fdate]] و [[@ftime]] | تاريخ ووقت آخر تعديل | [[10/1/2026]] |

---

## ٣. [[forfiles /d]]: بالتاريخ

| الشكل | معناه |
|---|---|
| [[/d -30]] | آخر تعديل من **30 يوم أو أقدم** |
| [[/d +11/01/2026]] | آخر تعديل في التاريخ ده **أو بعده** |
| [[/d -11/01/2026]] | في التاريخ ده أو **قبله** |

~~~text الناتج (اتشغّل فعلًا: /d -30 /c "cmd /c echo old: @path")

old: "C:\lab\logs\old.log"
old: "C:\lab\logs\api\api.log"
~~~

و [[/d +11/01/2026]] طلّع [["api"]] و [["notes.txt"]] و [["web.log"]] و [["api.log"]]. التاريخ الصريح مكتوب **بصيغة الجهاز** ([[MM/DD/YYYY]] هنا)، فعلى جهاز بصيغة [[DD/MM/YYYY]] نفس السطر معناه حاجة تانية. في سكربت هتشتغل على أجهزة مختلفة، استخدم عدد الأيام ([[-30]]).

---

## ٤. [[cmd /c]] جوه [[/c]]

~~~text الناتج (اتشغّل فعلًا: forfiles /p logs /m web.log /c "echo @file")

ERROR: The system cannot find the file specified.
~~~

[[forfiles]] بيشغّل الأمر كبرنامج، و [[echo]] مش برنامج (جوه cmd.exe). فاكتب [[cmd /c echo @file]]. ونفس الحكاية لـ [[del]] و [[copy]] و [[if]] و [[move]].

والتنصيص جوه الأمر: [[0x22]] بيتحوّل لـ [["]]. [[/c "cmd /c echo 0x22quoted0x22"]] طبع [["quoted"]].

---

## ٥. المسح بأمان: اطبع الأول

~~~cmd
forfiles /p logs /s /m *.log /d -30 /c "cmd /c echo del @path"
~~~

لما تتأكد إن اللستة صح، شيل [[echo]] من قدام [[del]]. ده نفس الأسلوب اللي في درس [[clean-temp.bat]].

---

## الأخطاء

| الحالة | الرسالة | الكود |
|---|---|---|
| مفيش ملفات بالاسم | [[ERROR: Files of type "*.bak" not found.]] | 1 |
| مفيش ملفات بالتاريخ | [[ERROR: No files found with the specified search criteria.]] | 1 |
| الفولدر مش موجود | [[ERROR: The specified directory does not exist.]] | 1 |
| أمر داخلي من غير [[cmd /c]] | [[ERROR: The system cannot find the file specified.]] | 1 (إلا لو فيه [[echo.exe]] في الـ PATH، شوف تحت) |

الكود 1 لما مفيش ملفات مش مشكلة في سكربت تنظيف («مفيش حاجة قديمة»)، فمتوقفش السكربت عليه، وخفي الرسالة بـ [[2>nul]] لو عايز.

## فخ: [[echo.exe]] بتاع Git

فحص الدرس ده وقع على runner ويندوز في GitHub Actions: [[forfiles /p logs /m a.log /c "echo @file"]] مطلّعش الـ ERROR، وطبع سطر فاضي، والكود 0. ونفس الحاجة حصلت على جهازنا لما شغّلنا الـ batch من Git Bash، ومحصلتش لما شغّلناه من PowerShell. الفرق كان الـ PATH:

~~~text الناتج (اتشغّل فعلًا: where echo من cmd اتفتح من Git Bash)
C:\Program Files\Git\usr\bin\echo.exe
~~~

Git for Windows بيحط فولدر [[usr\bin]] في الـ PATH، وفيه برنامج اسمه [[echo.exe]]. و [[forfiles]] بيدوّر على أول كلمة في [[/c]] كبرنامج، فلقاه وشغّله بدل ما يفشل. ولما شلنا الفولدر ده من الـ PATH رجع [[ERROR: The system cannot find the file specified.]] والكود 1.

الدرس: [[/c "echo ..."]] من غير [[cmd /c]] نتيجته بتتغير حسب الجهاز (اللي مركب عليه Git أو لأ)، فاكتب [[cmd /c]] دايمًا. ولو سكربت بيتصرف مختلف من terminal للتاني، اعمل [[where <اسم الأمر>]] من نفس الـ terminal وشوف مين اللي بيشتغل فعلًا.`,
          lines: [
            R`بيعرض أسامي ملفات [[.log]] في [[logs]] (من غير الفولدرات اللي تحته)، كل اسم بين تنصيص، وقبلهم سطر فاضي. ده الأمر الافتراضي [[cmd /c echo @file]].`,
            R`[[/s]] بيدخل الفولدرات اللي تحت، و [[/c]] بيشغّل [[echo]] لكل ملف بالمسار من [[logs]] وتاريخ آخر تعديل والحجم بالبايت.`,
            R`[[/d -30]] بيسيب الملفات اللي آخر تعديل ليها من 30 يوم أو أكتر بس، و [[@path]] المسار الكامل بين تنصيص. بدّل [[echo old:]] بـ [[del]] لما تتأكد.`,
            R`[[/d +11/01/2026]] الملفات اللي اتعدّلت في 1 نوفمبر أو بعده، بصيغة تاريخ الجهاز. من غير [[/m]] بيطلع فولدرات كمان ([["api"]]).`,
            R`[[@isdir]] بيبقى [[TRUE]] للفولدر و [[FALSE]] للملف، فـ [[if]] بيطبع الفولدرات بس: [[dir: "api"]]. [[if]] أمر داخلي فلازم [[cmd /c]].`,
          ],
          deep: {
            why: R`أشهر سكربت صيانة في ويندوز: «امسح اللوجات والباك أب الأقدم من N يوم» عشان الديسك ميتمليش. [[for]] مش بيعرف التاريخ، و [[forfiles /d]] بيعمل ده في سطر واحد، وبيتحط في Task Scheduler يشتغل كل يوم (درس [[schtasks]]).`,
            how: R`[[forfiles.exe]] برنامج منفصل بيقرا الفولدر (ومع [[/s]] كل اللي تحته)، ولكل ملف بيطابق [[/m]] و [[/d]] بيبدّل المتغيرات [[@...]] في نص [[/c]] ويشغّله كعملية جديدة. عشان كده الأوامر الداخلية محتاجة [[cmd /c]]، وكل ملف بيكلّف تشغيل [[cmd.exe]] جديد (بطيء مع آلاف الملفات). والتاريخ اللي بيقارن بيه هو LastWriteTime.`,
            when: R`تنظيف لوجات وباك أب قديم بـ [[/d -N]]، أو تقرير بأحجام وتواريخ الملفات، أو تطبيق أمر على كل ملف في شجرة فولدرات. لو الملفات بالآلاف أو محتاج شروط معقدة: PowerShell ([[Get-ChildItem -Recurse | Where-Object LastWriteTime -lt ...]]).`,
            mistakes: R`تنسى [[cmd /c]]. تكتب تاريخ صريح بصيغة جهاز تاني. تنسى [[/m]] فالأمر يشتغل على الفولدرات كمان ([[del]] على فولدر بيمسح الملفات اللي جواه). تمسح على طول من غير [[echo]] تجريبي. تعتبر الكود 1 (مفيش ملفات) فشل وتوقف السكربت.`
          },
          practice: [
            { lvl: 'سريع', t: R`**مراجعة:** اطبع أسامي ملفات [[.txt]] في [[logs]] من غير امتداد، وجنب كل واحد امتداده.`, done: R`طلع [["notes" "txt"]].`, sol: R`~~~cmd
forfiles /p logs /m *.txt /c "cmd /c echo @fname @ext"
~~~

~~~text الناتج (اتشغّل فعلًا)

"notes" "txt"
~~~

[[@fname]] الاسم من غير امتداد و [[@ext]] الامتداد من غير نقطة، والاتنين بتنصيص. ده مفيد لما تغيّر امتداد ([[ren @file @fname.bak]]).` },
            { lvl: 'تطبيق', t: R`**ابني سكربت:** [[purge-logs.bat <days>]] بيطبع كل ملف [[.log]] في [[logs]] وتحته أقدم من عدد الأيام ده، ولو اتشغّل بـ [[--yes]] تاني بيمسحهم فعلًا. ولو مفيش ملفات يطبع [[nothing to purge]] وكود 0.`, done: R`[[purge-logs.bat 30]] طبع ملفين، و [[purge-logs.bat 30 --yes]] مسحهم، والتشغيل التالت طبع [[nothing to purge]].`, sol: R`~~~bat purge-logs.bat
@echo off
setlocal
if "%~1"=="" echo usage: purge-logs days [--yes]& exit /b 2
set "ACT=echo would delete"
if /i "%~2"=="--yes" set "ACT=del /q"
forfiles /p logs /s /m *.log /d -%~1 /c "cmd /c %ACT% @path" 2>nul || echo nothing to purge
exit /b 0
~~~

~~~text الناتج (اتشغّل فعلًا: 3 مرات)
> purge-logs.bat 30

would delete "C:\lab\logs\old.log"
would delete "C:\lab\logs\api\api.log"
> purge-logs.bat 30 --yes

> purge-logs.bat 30
nothing to purge
~~~

- [[ACT]] متغير فيه الأمر: [[echo would delete]] افتراضي، و [[del /q]] بس لو [[--yes]]. فأول تشغيل دايمًا تجريبي.
- [[%ACT%]] بيتبدّل **قبل** ما forfiles يشتغل، فالأمر اللي بيوصله فيه [[del /q @path]] جاهز.
- [[2>nul ||]]: لو مفيش ملفات forfiles بيرجّع 1 ويطبع ERROR، فبنخفي الرسالة ونطبع رسالتنا.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[forfiles /p logs /c "del @path"]] مش بيمسح حاجة وبيطبع ERROR لكل ملف. ولو اتصلّح بالشكل ده بالظبط هيمسح حاجة مكنتش عايزها. إيه المشكلتين؟`, done: R`المشكلة الأولى ناقص [[cmd /c]]، والتانية مفيش [[/m]] فـ [[del]] هيشتغل على فولدر [[api]] كمان ويمسح اللي جواه.`, sol: R`~~~cmd
forfiles /p logs /c "cmd /c echo del @path"
forfiles /p logs /m *.log /c "cmd /c echo del @path"
~~~

~~~text الناتج (اتشغّل فعلًا، بـ echo بدل del)

del "C:\lab\logs\api"
del "C:\lab\logs\notes.txt"
del "C:\lab\logs\old.log"
del "C:\lab\logs\web.log"

del "C:\lab\logs\old.log"
del "C:\lab\logs\web.log"
~~~

- من غير [[cmd /c]]: [[ERROR: The system cannot find the file specified.]] لأن [[del]] جوه cmd.exe مش برنامج.
- من غير [[/m]]: [[@path]] بيبقى الفولدر [["C:\lab\logs\api"]] كمان، و [[del]] على فولدر بيسأل «Are you sure» ويمسح الملفات اللي جواه. [[/m *.log]] بيحدد.
- وطلّعت [[echo]] قبل [[del]] عشان أشوف اللستة الأول.` },
          ],
          ref: [
            { t: "Microsoft Learn: forfiles", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/forfiles" },
          ],
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
mkdir logs\api
> logs\a.log echo a
> logs\api\b.log echo b
> logs\n.txt echo n
forfiles /p logs /s /m *.log /c "cmd /c echo found @file"
forfiles /p logs /m *.bak 2>nul
echo el=%errorlevel%
rem Git بيحط usr\bin (وفيه echo.exe) في الـ PATH على الـ runner، و forfiles بيلاقيه. بنشيله عشان نشوف الغلطة الحقيقية
setlocal
set "PATH=%SystemRoot%\System32;%SystemRoot%"
forfiles /p logs /m a.log /c "echo @file" 2>&1
echo nocmd=%errorlevel%
endlocal
where echo 2>nul | findstr /i "git" >nul && echo git-echo-on-path`, expect: [R`found "a.log"`, R`found "b.log"`, R`el=1`, R`cannot find the file specified`, R`nocmd=1`] },
          ],
          sol: R`[[forfiles /p logs /s /m *.log /d -30 /c "cmd /c echo @path @fdate"]] طبع [["C:\lab\logs\old.log" 10/1/2026]] بس (والملفات اللي تحت لو أقدم). الملفات اللي اتعدّلت النهارده مطلعتش لأن [[/d -30]] معناها «من 30 يوم أو أقدم». ولو مفيش ولا ملف قديم بيطبع [[ERROR: No files found with the specified search criteria.]] وكود 1.`
        },
      ]
    }
]);
