// تكملة تاب cmd: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/cmd/01.js (شرح حقول الدرس في أوله)
MORE("cmd", [
    {
      t: "batch بعمق",
      pre: ["cmd/if و errorlevel", "cmd/setlocal / endlocal"],
      l: 3,
      n: R`اللوب على الملفات وناتج الأوامر، والـ subroutines، ومسارات السكربت، والانتظار`,
      time: R`حوالي ساعتين`,
      goal: [R`تلف على ملفات وسطور وناتج أوامر.`, R`تقسّم السكربت لـ subroutines بـ [[call]].`, R`تخلي السكربت يشتغل من أي مكان، ويطبع عربي صح.`],
      use: { prog: R`أغلب السكربتات الحقيقية لوب على ملفات.`, work: R`سكربت بيتداس عليه من سطح المكتب لازم يعرف هو فين ([[%~dp0]]).` },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`معالج ملفات`, what: R`سكربت بيلف على كل [[.txt]] في فولدر بـ [[for]]، ويطبع اسم كل ملف وعدد سطوره بـ [[find /c /v "" < "%%f"]] جوه [[for /f]]. وعدّ السطور كلها حتى الفاضية (درس «for /f بياكل سطور»).`, done: R`ملف فيه [[one]] وسطرين فاضيين و [[three]] و [[four]] جنبه [[5]] مش [[3]]، وملف اسمه فيه مسافة جه في سطر واحد.`, sol: R`**الفكرة:** لكل ملف [[.txt]]، [[find /c /v ""]] بيعدّ السطور كلها (حتى الفاضية)، و [[for /f]] بياخد الرقم في متغير.

~~~batch linecount.bat
@echo off
setlocal
cd /d "%~1" 2>nul || (echo not a folder: %~1& exit /b 2)
set files=0
for %%f in (*.txt) do (
  for /f %%n in ('find /c /v "" ^< "%%f"') do echo %%f: %%n lines
  set /a files+=1
)
call echo files: %%files%%
~~~

~~~text data\lines.txt
one


three
four
~~~

~~~text الناتج (data فيه empty.txt فاضي، و lines.txt، و my notes.txt فيه سطرين)
> linecount.bat data
empty.txt: 0 lines
lines.txt: 5 lines
my notes.txt: 2 lines
files: 3
> linecount.bat nope
not a folder: nope            (exit 2)
~~~

- **[[cd /d "%~1" 2>nul || (...)]]:** يدخل الفولدر، ولو مش موجود يطبع رسالته هو (مش رسالة ويندوز) ويخرج بـ 2. [[setlocal]] بيرجّع الفولدر الأصلي لما السكربت يخلص.
- **[[find /c /v "" ^< "%%f"]]:** الملف داخل كـ input ([[<]]) مش كاسم. لو كتبت [[find /c /v "" "%%f"]] كان هيطبع [[---------- LINES.TXT: 5]] وكنت هتحتاج تقطّعها. و [[^<]] عشان الـ [[<]] توصل للأمر جوه [[for /f]].
- **ليه 5 مش 3:** [[find /v ""]] = «كل سطر مش فيه النص الفاضي»، وكل سطر بيطابق، حتى الفاضي. لو عدّيت بـ [[for /f]] نفسه كان هيطلع 3 (فخ درس for /f).
- **[["%%f"]]:** [[my notes.txt]] جه في سطر واحد.
- **[[call echo files: %%files%%]]:** [[files]] اتغيّر جوه البلوك. الـ [[call]] بيقرا السطر مرة تانية فبيشوف القيمة الجديدة (بديل لـ delayed expansion في سطر واحد).` },
        { lvl: 'صغير', t: R`مولّد أشكال`, what: R`[[shapes.bat tri|pyr|box N]] بيرسم مثلث أو هرم أو مربع فاضي بـ [[for /l]] وبناء النص بـ delayed expansion (درس for و delayed expansion)، ويرفض الشكل الغلط أو الرقم المش رقم أو الأكبر من 30.`, done: R`[[shapes.bat pyr 5]] آخر سطر فيه ٩ نجوم، و [[shapes.bat box 5]] طلّع [[#####]] و ٣ [[#   #]] و [[#####]]، و [[shapes.bat star 5]] و [[shapes.bat tri abc]] طبعوا usage بكود [[2]].`, sol: R`**الفكرة:** نفس الـ ٣ أشكال من درس for و delayed expansion، كل واحد label، وقبلهم فحص للمدخلات.

~~~batch shapes.bat
@echo off
setlocal enabledelayedexpansion
set "KIND=%~1" & set "N=%~2"
if not defined N goto usage
for /f "delims=0123456789" %%x in ("%N%") do goto usage
if %N% lss 1 goto usage
if %N% gtr 30 goto usage
if /i "%KIND%"=="tri" goto tri
if /i "%KIND%"=="pyr" goto pyr
if /i "%KIND%"=="box" goto box
:usage
echo usage: shapes tri^|pyr^|box N   (N = 1..30) 1>&2
exit /b 2
:tri
set "row="
for /l %%i in (1,1,%N%) do (set "row=!row!*" & echo !row!)
exit /b 0
:pyr
for /l %%i in (1,1,%N%) do (
  set "row="
  set /a sp=N-%%i, st=2*%%i-1
  for /l %%s in (1,1,!sp!) do set "row=!row! "
  for /l %%t in (1,1,!st!) do set "row=!row!*"
  echo(!row!
)
exit /b 0
:box
for /l %%r in (1,1,%N%) do (
  set "row="
  for /l %%c in (1,1,%N%) do (
    set "ch= "
    if %%r==1 set "ch=#"
    if %%r==%N% set "ch=#"
    if %%c==1 set "ch=#"
    if %%c==%N% set "ch=#"
    set "row=!row!!ch!"
  )
  echo(!row!
)
exit /b 0
~~~

~~~text الناتج
> shapes.bat pyr 5
    *
   ***
  *****
 *******
*********
> shapes.bat box 5
#####
#   #
#   #
#   #
#####
> shapes.bat TRI 3
*
**
***
> shapes.bat star 5
usage: shapes tri|pyr|box N   (N = 1..30)      (exit 2)
> shapes.bat tri abc
usage: shapes tri|pyr|box N   (N = 1..30)      (exit 2)
> shapes.bat tri 31
usage: shapes tri|pyr|box N   (N = 1..30)      (exit 2)
> shapes.bat
usage: shapes tri|pyr|box N   (N = 1..30)      (exit 2)
~~~

- **فحص إنه رقم:** [[for /f "delims=0123456789" %%x in ("%N%") do goto usage]]. الأرقام هي الفواصل، فلو [[N]] كله أرقام مفيش ولا token واللوب مبتلفش. أي حرف تاني بيعمل token فبيروح [[usage]]. ([[abc]] اترفض.)
- **[[lss 1]] و [[gtr 30]]:** بعد ما اتأكدنا إنه رقم، المقارنة دي مقارنة أرقام مش نصوص.
- **[[if /i "%KIND%"=="tri"]]:** [[/i]] عشان [[TRI]] اتقبل. لو ولا واحد طابق، السكربت بيكمّل لتحت ويقع في [[:usage]] (اللي مكتوبة بعدهم على طول) بقصد.
- **[[usage]] على stderr ([[1>&2]]) وكود 2:** نفس عُرف الأدوات: 2 = استخدام غلط.
- **[[exit /b 0]] في آخر كل شكل:** من غيرها [[:tri]] كانت هتكمّل في [[:pyr]] (درس call :label).` },
        { lvl: 'متوسط', t: R`فاحص ملف .env`, what: R`[[envcheck.bat]] بيحمّل [[.env]] بـ [[for /f "usebackq eol=# tokens=1,* delims=="]] (درس for /f)، وعنده لستة مفاتيح لازمة ([[PORT DB_URL API_KEY]])، وبيطبع الناقص منها بـ [[if not defined]]، ويخرج بـ 1 لو فيه ناقص. ومبيطبعش قيمة أي مفتاح فيه [[KEY]] أو [[SECRET]].`, done: R`على ملف فيه [[PORT]] و [[API_KEY]] بس طبع [[missing: DB_URL]] بكود 1، وبعد ما زوّدته طبع [[ok: 3 keys]] بكود 0، و [[API_KEY]] اتطبع [[****]].`, sol: R`**الفكرة:** كل سطر في [[.env]] يتحمّل متغير بادئة [[ENV_]] (عشان ميخبطش في متغيرات ويندوز زي [[PATH]])، وبعدين لستة المفاتيح اللازمة تتفحص.

~~~batch envcheck.bat
@echo off
setlocal enabledelayedexpansion
set "FILE=%~1"
if not defined FILE set "FILE=.env"
if not exist "%FILE%" (echo no %FILE% here& exit /b 2)
for /f "usebackq eol=# tokens=1,* delims==" %%k in ("%FILE%") do set "ENV_%%k=%%l"
set "missing=0" & set "have=0"
for %%k in (PORT DB_URL API_KEY) do (
  if not defined ENV_%%k (
    echo missing: %%k
    set /a missing+=1
  ) else (
    set /a have+=1
    set "show=!ENV_%%k!"
    echo %%k| findstr /i "KEY SECRET PASS TOKEN" >nul && set "show=****"
    echo   %%k=!show!
  )
)
if !missing! gtr 0 exit /b 1
echo ok: !have! keys
exit /b 0
~~~

~~~text env1\.env
# app
PORT=3000
API_KEY=abc123xyz
~~~

~~~text env2\.env
# app
PORT=3000
DB_URL=postgres://localhost:5432/shop
API_KEY=abc123xyz
~~~

~~~text الناتج
> cd env1 & ..\envcheck.bat
  PORT=3000
missing: DB_URL
  API_KEY=****                 (exit 1)
> cd env2 & ..\envcheck.bat
  PORT=3000
  DB_URL=postgres://localhost:5432/shop
  API_KEY=****
ok: 3 keys                     (exit 0)
> envcheck.bat                 (في فولدر مفيهوش .env)
no .env here                   (exit 2)
~~~

- **التحميل:** نفس سطر درس for /f: [[usebackq]] للاسم بين تنصيص، و [[eol=#]] للتعليق، و [[tokens=1,*]] عشان القيمة اللي فيها [[=]] أو [[:]] زي [[postgres://...]] تيجي كاملة.
- **[[if not defined ENV_%%k]]:** [[%%k]] بيتبدّل الأول فبقت [[if not defined ENV_DB_URL]].
- **[[set "show=!ENV_%%k!"]]:** اسم المتغير نفسه مبني من [[%%k]]، و [[!...!]] بتقرا قيمته وقت اللفة.
- **إخفاء الأسرار:** [[echo %%k| findstr /i "KEY SECRET PASS TOKEN" >nul && set "show=****"]]. المسافات في نمط [[findstr]] معناها «أي كلمة من دول»، فـ [[API_KEY]] اتطبع نجوم. ومفيش مسافة قبل [[|]] عشان متدخلش في النص.

**فخ ظهر في التجربة:** أول نسخة كان فيها [[set missing=0 & set have=0]]. على [[env2]] (كل المفاتيح موجودة) طبع الـ ٣ سطور، بس **مطبعش** [[ok: 3 keys]] وخرج بـ 1 كأن فيه ناقص:

~~~text الناتج (النسخة البايظة)
> cd env2 & ..\envcheck.bat
  PORT=3000
  DB_URL=postgres://localhost:5432/shop
  API_KEY=****                 (exit 1)
~~~

- [[set missing=0 &]] خزّن [[0 ]]: كل اللي قبل [[&]] بيدخل في القيمة، ومنه المسافة.
- [[if !missing! gtr 0]] بقت مقارنة بين [[0 ]] و [[0]]. [[0 ]] مش رقم (فيه مسافة)، فـ [[if]] قارن **نصوص** حرف حرف، و [[0 ]] أطول فطلع «أكبر» من [[0]]، فـ [[exit /b 1]].
- على [[env1]] مكانش باين: [[set /a missing+=1]] بتقرا [[0 ]] كرقم وتكتب [[1]] نضيف، فالمقارنة بقت صح بالصدفة.
- **التصليح:** [[set "missing=0" & set "have=0"]]: التنصيص بيقفل القيمة عند [[0]] بالظبط. القاعدة: [[set]] قبل [[&]] دايمًا بالتنصيص.` },
        { lvl: 'متوسط', t: R`تقرير مبيعات من CSV`, what: R`[[report.bat sales.csv]] بيجمع القيمة لكل منطقة بمتغيرات اسمها من البيانات: [[set /a "sum_%%a+=%%b*%%c"]]، وبعدين يلف عليها بـ [[for /f ... in ('set sum_')]] ويكتب التقرير في [[report.txt]] ويطبعه.`, done: R`على الـ ٣ صفوف بتوع درس for /f طلع [[sum_north: 135]] و [[sum_south: 80]]، والملف اتعمل، ولو ملف الـ CSV مش موجود بيطبع رسالة ويخرج بـ 1 من غير ما يعمل تقرير فاضي.`, sol: R`**الفكرة:** المتغير اسمه جاي من البيانات: كل منطقة جديدة بتعمل متغير [[sum_<المنطقة>]] لوحدها، و [[set sum_]] بيطبعهم كلهم.

~~~batch report.bat
@echo off
setlocal
if "%~1"=="" (echo usage: report FILE.csv& exit /b 2)
if not exist "%~1" (echo no such file: %~1& exit /b 1)
for /f "tokens=1 delims==" %%v in ('set sum_ 2^>nul') do set "%%v="
for /f "usebackq skip=1 tokens=1,3,4 delims=," %%a in ("%~1") do set /a "sum_%%a+=%%b*%%c"
> report.txt echo sales by region from %~nx1
for /f "tokens=1,2 delims==" %%k in ('set sum_') do >> report.txt echo %%k: %%l
type report.txt
~~~

~~~text sales.csv
region,item,qty,price
north,pen,3,5
south,book,2,40
north,bag,1,120
~~~

~~~text الناتج
> report.bat sales.csv
sales by region from sales.csv
sum_north: 135
sum_south: 80
> report.bat sales.csv          (تاني مرة)
sales by region from sales.csv
sum_north: 135
sum_south: 80
> report.bat nope.csv
no such file: nope.csv         (exit 1)
~~~

- **[[tokens=1,3,4]]:** المنطقة والكمية والسعر بس (الصنف مش محتاجينه)، فبقوا [[%%a]] و [[%%b]] و [[%%c]] بالترتيب.
- **[[set /a "sum_%%a+=%%b*%%c"]]:** أول صف بيعمل [[sum_north=15]]، والتالت بيزوّد 120، فبقى 135. التنصيص عشان أي حرف غريب في الحساب.
- **[[for /f "tokens=1 delims==" %%v in ('set sum_ 2^>nul') do set "%%v="]]:** قبل الجمع، امسح أي [[sum_]] موجود من قبل في النافذة. من غيره، لو حد عرّف [[sum_north]] قبل كده، التقرير كان هيبدأ من قيمته. ده سبب إن المرة التانية طلعت نفس الأرقام. و [[2^>nul]] عشان أول مرة مفيش متغيرات و [[set]] بيطبع [[Environment variable sum_ not defined]].
- **[[> report.txt echo ...]] ثم [[>> report.txt]]:** أول سطر بيمسح الملف ويكتب العنوان، والباقي بيضيف.
- **الملف المش موجود:** رسالة وكود 1 **قبل** ما [[report.txt]] يتلمس، فمفيش تقرير فاضي.` },
        { lvl: 'كبير', t: R`مرتّب الفولدرات`, what: R`[[organize.bat FOLDER [--dry-run]]] بينقل كل ملف لفولدر باسم امتداده ([[pdf]] و [[jpg]] و [[noext]] للي من غير امتداد). اللستة بتتاخد مرة واحدة بـ [[for /f ... in ('dir /b /a-d')]] (فخ الـ rename في درس for على الملفات)، وكل ملف بيتعالج في [[call :one "%%f"]] عشان الأسامي اللي فيها [[!]] أو مسافات، و [[%~x1]] و [[%~dp1]] للمسارات، و [[--dry-run]] بيطبع من غير ما يحرّك، وكل تشغيلة سطر في [[organize.log]]، والفولدر المش موجود كود 2، وأي نقل فاشل بيتعدّ وبيخلي الكود 1.`, done: R`على ٥ ملفات منهم [[report 2026.pdf]] و [[photo!.jpg]] و [[README]]: الـ dry-run طبع ٥ سطور [[would move]] ومحرّكش حاجة، والتشغيل الحقيقي [[moved=5 failed=0]]، والتالت [[moved=0 failed=0]] (بيتشغّل تاني من غير ضرر)، و [[organize.bat nope]] طبع [[not a folder: nope]] بكود 2، واللوج فيه ٣ سطور.`, ext: R`زوّد ملف قواعد ([[jpg png=images]] و [[pdf docx=docs]]) يتقرا بـ [[for /f]]، و [[--undo]] يرجّع آخر تشغيلة من سطور اللوج، وتعامل مع ملف بنفس الاسم موجود في المكان الجديد.`, sol: R`**الفكرة:** اللستة تتاخد مرة واحدة ([[for /f]] و [[dir /b]])، وكل ملف يروح لدالة [[:one]] والـ delayed expansion مقفول، عشان الأسامي اللي فيها [[!]] أو مسافات توصل سليمة.

~~~batch organize.bat
@echo off
setlocal disabledelayedexpansion
rem organize.bat FOLDER [--dry-run]   moves each file into a folder named after its extension
if "%~1"=="" (echo usage: organize FOLDER [--dry-run]& exit /b 2)
if not exist "%~1\" (echo not a folder: %~1& exit /b 2)
set "DIR=%~f1"
set "DRY="
if /i "%~2"=="--dry-run" set "DRY=1"
set moved=0
set failed=0
for /f "delims=" %%f in ('dir /b /a-d "%DIR%" 2^>nul') do call :one "%DIR%\%%f"
if defined DRY (set "MODE=dry-run") else (set "MODE=real")
>>"%~dp0organize.log" echo %date% %time:~0,8% %MODE% "%DIR%" moved=%moved% failed=%failed%
echo moved=%moved% failed=%failed%
if %failed% gtr 0 exit /b 1
exit /b 0

:one
set "EXT=%~x1"
if defined EXT (set "EXT=%EXT:~1%") else (set "EXT=noext")
if defined DRY (echo would move "%~nx1" to %EXT%\& exit /b 0)
if not exist "%~dp1%EXT%\" mkdir "%~dp1%EXT%"
move "%~1" "%~dp1%EXT%\" >nul 2>&1 && (set /a moved+=1) || (echo failed: %~nx1& set /a failed+=1)
exit /b 0
~~~

~~~text الناتج (inbox فيه notes.txt و photo!.jpg و README و report 2026.pdf و song.mp3)
> organize.bat nope
not a folder: nope                    (exit 2)
> organize.bat inbox --dry-run
would move "notes.txt" to txt\
would move "photo!.jpg" to jpg\
would move "README" to noext\
would move "report 2026.pdf" to pdf\
would move "song.mp3" to mp3\
moved=0 failed=0
> dir /b inbox
notes.txt
photo!.jpg
README
report 2026.pdf
song.mp3
> organize.bat inbox
moved=5 failed=0
> dir /b /s inbox
C:\scratch\u14p\inbox\jpg
C:\scratch\u14p\inbox\mp3
C:\scratch\u14p\inbox\noext
C:\scratch\u14p\inbox\pdf
C:\scratch\u14p\inbox\txt
C:\scratch\u14p\inbox\jpg\photo!.jpg
C:\scratch\u14p\inbox\mp3\song.mp3
C:\scratch\u14p\inbox\noext\README
C:\scratch\u14p\inbox\pdf\report 2026.pdf
C:\scratch\u14p\inbox\txt\notes.txt
> organize.bat inbox
moved=0 failed=0
> type organize.log
Wed 12/23/2026  7:09:55 dry-run "C:\scratch\u14p\inbox" moved=0 failed=0
Wed 12/23/2026  7:09:55 real "C:\scratch\u14p\inbox" moved=5 failed=0
Wed 12/23/2026  7:09:55 real "C:\scratch\u14p\inbox" moved=0 failed=0
~~~

**النقل الفاشل:** فولدر [[inbox2]] فيه [[a.txt]] و [[b.pdf]]، و [[b.pdf]] مفتوح ومقفول على أي حد تاني (من PowerShell فتحته بـ [[IO.File]] ومن غير مشاركة، طول التشغيل):

~~~text الناتج
> organize.bat inbox2
failed: b.pdf
moved=1 failed=1                      (exit 1)
~~~

- **[[if not exist "%~1\"]]:** الـ [[\]] في الآخر بتخلي الفحص «فولدر» مش «أي حاجة بالاسم ده»: ملف اسمه [[nope]] مش هيعدّي.
- **[[set "DIR=%~f1"]]:** المسار الكامل، عشان السكربت يشتغل صح لو اتنادى من أي فولدر، وعشان اللوج يبقى واضح.
- **[[for /f "delims=" ... in ('dir /b /a-d "%DIR%" 2^>nul')]]:** [[/a-d]] الملفات بس (الفولدرات اللي اتعملت مش هتتنقل جوه نفسها)، و [["delims="]] عشان [[report 2026.pdf]] ميتقطعش، واللستة متصوّرة قبل أول نقل (فخ الـ rename).
- **[[call :one "%DIR%\%%f"]] و [[setlocal disabledelayedexpansion]]:** [[photo!.jpg]] وصل كامل واتنقل (درس for و delayed expansion).
- **جوه [[:one]]:** [[%~x1]] = [[.pdf]]، و [[%EXT:~1%]] شالت النقطة، والملف من غير امتداد راح [[noext]]. [[%~dp1]] = فولدر الملف نفسه.
- **[[move ... >nul 2>&1 && (set /a moved+=1) || (...)]]:** نجح = عدّاد، فشل = رسالة باسم الملف وعدّاد الفشل. وفي الآخر [[if %failed% gtr 0 exit /b 1]].
- **التشغيل التالت [[moved=0]]:** الملفات بقت جوه فولدرات، و [[/a-d]] مبيشوفش غير الملفات اللي في الفولدر نفسه، فالسكربت آمن يتشغّل كذا مرة.
- **[[>>"%~dp0organize.log"]]:** اللوج جنب السكربت مش في الفولدر اللي بيترتّب (كان هيتنقل لـ [[log\]] في التشغيلة اللي بعدها).

**فخ ظهر في التجربة:** أول نسخة كان فيها [['dir /b /a-d "%DIR%"']] من غير [[2^>nul]]، والتشغيل التالت (الفولدر مفيهوش ملفات) طبع [[File Not Found]] قبل [[moved=0]]. [[dir]] بيطبع الرسالة دي على stderr لما مفيش ولا ملف، و [[for /f]] بيمسك stdout بس، فالرسالة عدّت للشاشة. [[2^>nul]] جوه الأقواس خفاها.

**ملاحظة على اللوج:** [[%time:~0,8%]] قبل الساعة ١٠ بيطلع [[ 7:09:55]] بمسافة في الأول (ساعة برقم واحد). لو هتفرز اللوج بالوقت، صلّحها بـ [[set "T=%time: =0%"]].` },
        { lvl: 'فكرة', t: R`مكتبة دوال batch`, what: R`اجمع الدوال اللي بتكررها ([[:strlen]] و [[:max]] و [[:assert_eq]] وأي حاجة تانية بتحتاجها: trim، تاريخ بشكل ثابت، قراية إعداد) في ملف [[lib.bat]] بينادي الدالة اللي اسمها في أول argument ([[call lib.bat :strlen "text" L]])، وكل دالة ليها اختبار. انت اللي بتختار الدوال.`, done: R`[[test-lib.bat]] بيطبع [[PASS]] لكل دالة وبيخرج بـ 0، ولو بوّظت دالة بيطبع [[FAIL]] بالقيمة اللي رجعت والمتوقعة.`, ext: R`اعمله README بأمثلة، واستخدمه في مشروع «مشغّل مهام» (درس مشروع: ملف بيتداس عليه ويشتغل من أي مكان).`, sol: R`**الفكرة:** [[lib.bat]] أول سطر فيه [[call %*]]: كل الـ arguments زي ما هي، وأولهم اسم الـ label. فـ [[call lib.bat :strlen "hello world" R]] بقت جوه الملف [[call :strlen "hello world" R]].

~~~batch lib.bat
@echo off
rem lib.bat :function args...    e.g. call lib.bat :strlen "text" L
call %*
exit /b

:strlen
setlocal enabledelayedexpansion
set "s=%~1"
set n=0
:strlen_loop
if defined s (set "s=!s:~1!" & set /a n+=1 & goto strlen_loop)
endlocal & set "%2=%n%"
exit /b 0

:max
if %1 gtr %2 (set "%3=%1") else (set "%3=%2")
exit /b 0

:trim
setlocal enabledelayedexpansion
set "s=%~1"
:trim_left
if "!s:~0,1!"==" " (set "s=!s:~1!" & goto trim_left)
:trim_right
if "!s:~-1!"==" " (set "s=!s:~0,-1!" & goto trim_right)
endlocal & set "%2=%s%"
exit /b 0

:today
for /f %%d in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set "%1=%%d"
exit /b 0
~~~

~~~batch test-lib.bat
@echo off
setlocal
set fails=0
call lib.bat :strlen "hello world" R
call :eq "%R%" "11" strlen
call lib.bat :strlen "" R
call :eq "%R%" "0" strlen-empty
call lib.bat :max 7 42 R
call :eq "%R%" "42" max
call lib.bat :max 9 -3 R
call :eq "%R%" "9" max-negative
call lib.bat :trim "   padded text  " R
call :eq "%R%" "padded text" trim
call lib.bat :today R
echo %R%| findstr /r /x "[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]" >nul && (echo PASS today) || (echo FAIL today: got [%R%]& set /a fails+=1)
echo fails=%fails%
exit /b %fails%
:eq
if "%~1"=="%~2" (echo PASS %3) else (echo FAIL %3: got [%~1] want [%~2]& set /a fails+=1)
exit /b 0
~~~

~~~text الناتج
> test-lib.bat
PASS strlen
PASS strlen-empty
PASS max
PASS max-negative
PASS trim
PASS today
fails=0                         (exit 0)
~~~

**بوّظ دالة عشان تتأكد إن الاختبار بيمسك:** غيّرت في [[:strlen]] [[set /a n+=1]] لـ [[set /a n+=2]]:

~~~text الناتج
> test-lib.bat
FAIL strlen: got [22] want [11]
PASS strlen-empty
PASS max
PASS max-negative
PASS trim
PASS today
fails=1                         (exit 1)
~~~

- **[[exit /b]] بعد [[call %*]]:** من غيرها، بعد ما الدالة ترجع، الملف كان هيكمّل يقرا من [[:strlen]] لتحت.
- **الدوال بترجّع في متغير اسمه انت بتديه ([[R]]):** و [[endlocal & set "%2=%n%"]] بيعدّي القيمة من [[setlocal]] الدالة للي نادى.
- **[[:trim]]:** بتشيل مسافة من الأول طول ما أول حرف مسافة، ومن الآخر طول ما آخر حرف مسافة.
- **[[:today]]:** [[%date%]] شكله بيتغيّر حسب إعدادات المنطقة (هنا [[Wed 12/23/2026]])، فالدالة بتسأل PowerShell عن [[yyyy-MM-dd]] ثابت. الاختبار مبيقارنش بتاريخ معيّن (بيتغيّر كل يوم)، بيتأكد من **الشكل** بـ [[findstr /r /x]].
- **[[strlen-empty]] عدّى مع الدالة البايظة:** النص الفاضي مبيدخلش اللوب أصلًا. عشان كده كل دالة محتاجة أكتر من حالة.
- **الإضافات (README، استخدامه في مشروع مشغّل المهام):** مش متعمولة هنا، دي اختيارك.` },
      ],
      items: [
        {
          cmd: "for و delayed expansion",
          ref: [{ t: "Microsoft Learn: for", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/for" }, { t: "Microsoft Learn: setlocal", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/setlocal" }],
          title: "اللوب وأغرب حاجة في batch",
          desc: R`[[for %%f in (*.log) do ( ... )]] بيلف على كل ملف log، و [[%%f]] اسم الملف في كل لفة (بعلامتين في ملف bat، و [[%f]] لو كتبته في الشاشة). والأنواع التانية (فولدرات وأرقام وناتج أوامر) في دروس «for على الملفات» و «for /f».

وهنا أغرب حاجة في batch: CMD بيقرا البلوك اللي بين الأقواس كله مرة واحدة، ويبدّل كل [[%COUNT%]] بقيمته ساعتها (صفر)، وبعدين ينفّذ اللوب. فجوه اللوب [[%COUNT%]] هتفضل صفر حتى لو العدّاد بيزيد فعلًا. الحل سطر [[setlocal enabledelayedexpansion]] في الأول، وتكتب المتغير اللي بيتغير جوه اللوب بعلامات تعجب [[!COUNT!]]: دي بتتقري وقت تنفيذ كل لفة.

[[set /a COUNT+=1]] بيزوّد واحد (درس set /a)، و [[endlocal]] في الآخر بيرجّع الإعدادات. ونفس المشكلة بتحصل مع أي متغير بيتغير جوه أي أقواس، حتى جوه if، ومع [[%errorlevel%]]. وخلي بالك: مع delayed expansion أي [[!]] في أسامي الملفات بتتاكل.`,
          example: R`@echo off
setlocal enabledelayedexpansion
set COUNT=0
for %%f in (*.log) do (
    set /a COUNT+=1
    echo !COUNT!: %%f
)
echo Total: !COUNT!
endlocal`,
          try: "غيّر [[!COUNT!]] جوه اللوب لـ [[%COUNT%]] وشوف الفرق.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[set x=0]] وبعده [[for /l %%i in (1,1,3) do (set /a x+=1 & echo percent: %x%)]]، وبعدين نفس السطر بعد [[setlocal enabledelayedexpansion]] بـ [[!x!]]. اكتب الـ ٦ سطور قبل ما تشغّل.`, done: R`الأول [[percent: 0]] ٣ مرات، والتاني [[bang: 1]] و [[bang: 2]] و [[bang: 3]]. السطر اللي بين القوسين بيتقرا مرة واحدة قبل اللوب، فـ [[%x%]] بقت 0 قبل ما يبدأ.`, sol: R`~~~batch d1.bat
@echo off
set x=0
for /l %%i in (1,1,3) do (set /a x+=1 & echo percent: %x%)
setlocal enabledelayedexpansion
set x=0
for /l %%i in (1,1,3) do (set /a x+=1 & echo bang: !x!)
~~~

~~~text الناتج
percent: 0
percent: 0
percent: 0
bang: 1
bang: 2
bang: 3
~~~

- السطر كله (من [[for]] لآخر القوس) بيتقري **مرة واحدة** قبل ما اللوب تبدأ، و [[%x%]] اتبدّلت بـ 0 ساعتها. فالتلات لفات طبعت 0، مع إن [[x]] نفسه وصل 3.
- [[!x!]] بعد [[setlocal enabledelayedexpansion]] بيتقري وقت تنفيذ كل لفة، فطلع 1 و 2 و 3.
- و [[set /a x+=1]] نفسها شغالة في الحالتين: هي بتقرا [[x]] بالاسم من غير [[%]]، فمبتتأثرش.` },
            { lvl: 'تطبيق', t: R`**أشكال:** [[tri.bat 5]] بيرسم مثلث نجوم قائم: كل لفة بتزوّد نجمة على [[s]] بـ [[set "s=!s!*"]] وتطبعه.`, done: R`٥ سطور: [[*]] و [[**]] و [[***]] و [[****]] و [[*****]]، ولو بعتّ [[8]] بيطلع ٨.`, sol: R`~~~batch tri.bat
@echo off
setlocal enabledelayedexpansion
set "s="
for /l %%i in (1,1,%~1) do (
  set "s=!s!*"
  echo !s!
)
~~~

~~~text الناتج
> tri.bat 5
*
**
***
****
*****
> tri.bat 8
(٨ سطور، آخرهم ********)
~~~

- [[set "s=!s!*"]]: كل لفة بتاخد [[s]] الحالي وتزوّد نجمة. لازم [[!s!]]: [[%s%]] كان هيبقى فاضي في كل لفة.
- [[set "s="]] قبل اللوب: يبدأ فاضي حتى لو فيه [[s]] من قبل.
- [[%~1]] في حدود [[for /l]]: عدد السطور من الـ argument.` },
            { lvl: 'تطبيق', t: R`**أشكال:** هرم في النص: في كل سطر [[i]]، [[N-i]] مسافة و [[2*i-1]] نجمة، بلوبين [[for /l]] جوه اللوب الكبيرة، واطبع بـ [[echo(!row!]] عشان المسافات اللي في الأول متضيعش.`, done: R`[[pyr.bat 5]] طلّع ٥ سطور آخرهم ٩ نجوم وأولهم ٤ مسافات ونجمة، والهرم متوسّط.`, sol: R`~~~batch pyr.bat
@echo off
setlocal enabledelayedexpansion
set /a N=%~1
for /l %%i in (1,1,%N%) do (
  set "row="
  set /a sp=N-%%i, st=2*%%i-1
  for /l %%s in (1,1,!sp!) do set "row=!row! "
  for /l %%t in (1,1,!st!) do set "row=!row!*"
  echo(!row!
)
~~~

~~~text الناتج: pyr.bat 5
    *
   ***
  *****
 *******
*********
~~~

- السطر [[i]]: [[N-i]] مسافة ثم [[2*i-1]] نجمة. أول سطر ٤ مسافات ونجمة، والأخير ٠ مسافات و ٩ نجوم.
- [[set /a sp=N-%%i, st=2*%%i-1]] جوه البلوك، والقيم بتتقري بـ [[!sp!]] و [[!st!]] في حدود اللوبين الصغيرين.
- **[[echo(!row!]]:** لو [[row]] بيبدأ بمسافات، [[echo !row!]] كان هيطبعها عادي هنا، بس لو [[row]] فاضي كان هيطبع [[ECHO is off.]]. و [[echo(]] بيحل الاتنين (درس أول ملف .bat).` },
            { lvl: 'تحدي', t: R`**أشكال:** مربع فاضي من جوه [[N×N]]: [[#]] على الإطار ومسافة جوه، بلوبين متداخلين و ٤ [[if]] (أول صف، آخر صف، أول عمود، آخر عمود).`, done: R`بـ 5 طلع [[#####]] وتحته ٣ سطور [[#   #]] وفي الآخر [[#####]].`, sol: R`~~~batch box.bat
@echo off
setlocal enabledelayedexpansion
set /a N=%~1
for /l %%r in (1,1,%N%) do (
  set "row="
  for /l %%c in (1,1,%N%) do (
    set "ch= "
    if %%r==1 set "ch=#"
    if %%r==%N% set "ch=#"
    if %%c==1 set "ch=#"
    if %%c==%N% set "ch=#"
    set "row=!row!!ch!"
  )
  echo(!row!
)
~~~

~~~text الناتج: box.bat 5
#####
#   #
#   #
#   #
#####
~~~

- لوب الصفوف [[%%r]] وجواها لوب الأعمدة [[%%c]]، والخانة مسافة إلا لو على الإطار.
- الـ ٤ [[if]] منفصلين: أي واحد صح بيحط [[#]]. ده «أو» من غير [[or]] (CMD معندوش).
- [[%N%]] في المقارنة شغالة لأن [[N]] اتحدد قبل اللوب ومش بيتغيّر جواها.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** في فولدر فيه ملف اسمه [[hello!.txt]]: [[for %%f in (h*.txt) do echo %%f]] بعد [[setlocal enabledelayedexpansion]]، ونفس السطر من غيره. وجرّب كمان [[echo go!]] و [[echo go^^!]].`, done: R`مع delayed expansion طبع [[hello.txt]] (العلامة اختفت، وأي [[del "%%f"]] كان هيقول الملف مش موجود)، ومن غيره [[hello!.txt]]. و [[echo go!]] طبع [[go]] و [[go^^!]] طبع [[go!]]. التصليح: شغّل delayed expansion بس جوه الحتة اللي محتاجاه، أو مرّر [[%%f]] لـ [[call :sub]].`, sol: R`~~~batch d5a.bat
@echo off
setlocal enabledelayedexpansion
for %%f in (h*.txt) do echo %%f
echo go!
echo go^^!
~~~

~~~batch d5b.bat
@echo off
for %%f in (h*.txt) do echo %%f
~~~

~~~text الناتج (الفولدر فيه hello!.txt)
> d5a.bat
hello.txt
go
go!
> d5b.bat
hello!.txt
~~~

- مع delayed expansion، الـ [[!]] في اسم الملف اتفهمت بداية متغير، ومفيش قفلة، فاختفت. [[del "%%f"]] كان هيدوّر على [[hello.txt]] ويقول مش موجود.
- [[echo go!]] نفس الشيء، و [[go^^!]] طبعت [[go!]]: أول [[^]] بيتشال في القراية الأولى، والتاني بيحمي الـ [[!]] من delayed expansion.

**التصليح:** خلي delayed expansion **مقفول** في الجزء اللي بيلمس أسامي ملفات، ومرّر الاسم لدالة:

~~~batch d5c.bat
@echo off
for %%f in (h*.txt) do call :one "%%f"
exit /b
:one
set "name=%~1"
setlocal enabledelayedexpansion
echo via call: !name!
endlocal
exit /b
~~~

~~~text الناتج
via call: hello!.txt
~~~

- اللوب نفسها شغالة والـ delayed expansion مقفول، فـ [[%%f]] و [[%~1]] وصلوا سليمين.
- [[set "name=%~1"]] **قبل** [[setlocal enabledelayedexpansion]]: الاسم اتحفظ والعلامة لسه فيه.
- بعدها [[!name!]] طبع [[hello!.txt]] صح: القيمة اللي بتطلع من [[!name!]] مبتتقريش تاني، فالـ [[!]] اللي جواها مبتتشالش.
- **ليه [[call]] لوحدها مش كفاية:** لو الـ delayed expansion مفتوح فوق اللوب، السطر [[call :one "%%f"]] نفسه بيتقري بعد ما [[%%f]] تتبدّل، فالعلامة بتضيع **قبل** ما توصل للدالة. لازم يبقى مقفول في الحتة اللي بتلمس الأسامي.` },
            { lvl: 'تحدي', t: R`**محاكاة:** عدّ تنازلي بـ [[for /l %%i in (5,-1,1)]] بيطبع الأرقام على سطر واحد بـ [[<nul set /p "=%%i "]]، وبعدها [[go]]. وزوّد مجموع 1 لـ 100 بـ [[set /a sum+=%%i]].`, done: R`[[5 4 3 2 1 go]] على سطر واحد، و [[sum=5050]].`, sol: R`~~~batch count.bat
@echo off
setlocal enabledelayedexpansion
for /l %%i in (5,-1,1) do <nul set /p "=%%i "
echo go
set sum=0
for /l %%i in (1,1,100) do set /a sum+=%%i
echo sum=!sum!
~~~

~~~text الناتج
5 4 3 2 1 go
sum=5050
~~~

- [[for /l %%i in (5,-1,1)]]: من 5، بخطوة -1، لحد 1.
- [[<nul set /p "=%%i "]]: يطبع الرقم ومسافة من غير سطر جديد (درس set /p و choice).
- [[set /a sum+=%%i]] على سطر لوحده بعد [[do]] من غير أقواس: [[%%i]] بيتبدّل كل لفة عادي (متغيرات [[for]] مش محتاجة delayed expansion)، و [[!sum!]] بعد اللوب. 1+2+...+100 = 5050.` },
          ],
          flag: "script",
          deep: {
            why: R`«لكل ملف اعمل كذا وعدّ» من أكتر الحاجات اللي بتعملها في سكربت. وفي batch فيه فخ مالوش وجود في أي لغة تانية: المتغير اللي بيتغير جوه اللوب بيتقري بقيمته القديمة. لو مفهمتش ليه، هتقعد ساعة تدوّر ليه العدّاد صفر.`,
            how: R`[[for %i in (*.txt) do @echo %i]] على الملفات (في CMD مش سكربت). في السكربتات [[%%i]] مش [[%i]].

[[for /f "tokens=*" %i in ('command') do ...]] بيلف على ناتج أمر.

[[for /f "tokens=1,2 delims=,"]] بيقرا CSV.

[[setlocal enabledelayedexpansion]] وبعدها [[!VAR!]] بدل [[%VAR%]]. ليه؟ لأن [[%VAR%]] بيتفسّر مرة واحدة لما الـ for block يشتغل. لو بتعدّل المتغير جوه اللوب وعايز القيمة الجديدة، محتاج [[!VAR!]] مع delayed expansion.`,
            when: "لف على ملفات أو لستة أو ناتج أمر في batch.",
            mistakes: "[[%i]] في السكربت بدل [[%%i]]: هيطلع error. وتنسى setlocal enabledelayedexpansion لما تعدّل متغير جوه loop."
          },
          teach: R`## الفكرة

اللوب ده بيعدّي على كل ملف [[.log]] في الفولدر، ويرقّمهم، ويطبع العدد في الآخر. والدرس كله عن سطر واحد: ليه لازم [[!COUNT!]] مش [[%COUNT%]]. اتجرب على ويندوز 11 في فولدر فيه [[a.log]] و [[b.log]] و [[c.log]] و [[my notes.log]].

---

## ١. [[for %%f in (*.log) do ( ... )]]

نفكّه:

| الحتة | معناها |
|---|---|
| [[for]] | لوب |
| [[%%f]] | متغير اللوب: في كل لفة فيه اسم ملف. حرف واحد، و [[%%]] لأننا جوه ملف bat |
| [[in (*.log)]] | لف على كل حاجة بتطابق [[*.log]]. [[*]] يعني «أي حروف» |
| [[do ( ... )]] | نفّذ اللي بين الأقواس في كل لفة |

لو كتبت نفس السطر في نافذة CMD على طول (مش في ملف)، بيبقى [[%f]] بعلامة واحدة.

---

## ٢. العدّاد

~~~cmd
set COUNT=0
...
    set /a COUNT+=1
~~~

[[set /a]] حساب، و [[+=1]] زوّد واحد (درس set /a). العد نفسه شغال صح في الحالتين، المشكلة في **العرض**.

---

## ٣. المشكلة: [[%COUNT%]] جوه الأقواس

غيّرت سطر الطباعة لـ [[echo %COUNT%: %%f]]:

~~~text الناتج (اتشغّل فعلًا)
0: a.log
0: b.log
0: c.log
0: my notes.log
Total: 4
~~~

ليه صفر كل مرة؟ CMD بيتعامل مع اللوب كله (من [[for]] لحد القوس الأخير) كأنه **سطر واحد**: بيقراه مرة واحدة، ويبدّل كل [[%COUNT%]] بقيمته **ساعتها** (0)، وبعدين يبدأ يلف. فاللي بيتنفذ في كل لفة فعليًا [[echo 0: %%f]]. و [[Total: 4]] صح لأن السطر ده بره الأقواس، فاتقري بعد ما اللوب خلص.

---

## ٤. الحل: delayed expansion

~~~cmd
setlocal enabledelayedexpansion
...
    echo !COUNT!: %%f
~~~

- [[setlocal enabledelayedexpansion]]: فعّل «القراية المتأخرة» (delayed expansion).
- [[!COUNT!]] بعلامات تعجب: اقرا القيمة وقت تنفيذ السطر في كل لفة، مش وقت قراية البلوك.

~~~text الناتج (اتشغّل فعلًا)
1: a.log
2: b.log
3: c.log
4: my notes.log
Total: 4
~~~

و [[endlocal]] في الآخر بيقفل الإعداد ده ويرجّع المتغيرات (درس setlocal / endlocal).

---

## الخلاصة

| الكتابة | بتتقري امتى | جوه لوب بيغيّر المتغير |
|---|---|---|
| [[%COUNT%]] | مرة واحدة لما CMD يقرا البلوك | قيمة قديمة |
| [[!COUNT!]] | كل مرة السطر بيتنفذ | صح، بس محتاجة [[setlocal enabledelayedexpansion]] |

نفس الحكاية مع أي أقواس، حتى [[if ( )]]، ومع [[%errorlevel%]]. والتمن: أي [[!]] في أسامي الملفات بتتاكل لما الإعداد ده شغال.`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[setlocal]] بيخلي المتغيرات تتمسح لما السكربت يخلص، و [[enabledelayedexpansion]] بيشغّل [[!COUNT!]]: قيمة بتتقري وقت تنفيذ كل أمر. ده لازم هنا لأن CMD بيقرا اللوب كله مرة واحدة ويبدّل كل [[%COUNT%]] فيه قبل ما يبدأ.",
            "بيبدأ العدّاد من صفر قبل اللوب. لو مكتبتهوش و COUNT مش معرّف، [[set /a COUNT+=1]] هتشتغل عادي وتعتبره صفر، بس الأوضح تبدأه بإيدك.",
            "لكل ملف بينتهي بـ [[.log]] في الفولدر الحالي، CMD بيحط اسمه في [[%%f]] وينفّذ اللي جوه القوس. [[%%f]] بعلامتين جوه ملف bat، ولو كتبت اللوب في الـ prompt بإيدك بتبقى [[%f]] بعلامة واحدة. واللوب ده مش بيشوف الملفات المخفية.",
            "بيزوّد واحد على العدّاد مع كل ملف. [[set /a]] بيقرا COUNT بقيمته الحالية فعلًا لأنه بيقرا الاسم من غير [[%]].",
            "[[!COUNT!]] بيتقري وقت ما الـ echo دي تتنفّذ فبيطبع ١ وبعدين ٢…، أما [[%COUNT%]] كان اتبدّل بـ [[0]] مرة واحدة قبل اللوب فهيطبع [[0]] كل مرة. وخلي بالك: مع delayed expansion شغّال، أي [[!]] في اسم الملف بتختفي، فـ [[hi!.log]] بيتطبع [[hi.log]].",
            "بيقفل قوس الـ [[do]] بتاع اللوب.",
            "بعد اللوب بيطبع العدد الكلي. هنا [[%COUNT%]] كانت هتشتغل كمان لأن السطر ده خارج البلوك وبيتقري بعد ما اللوب خلص، بس [[!COUNT!]] بتشتغل في الحالتين.",
            "بيقفل المنطقة اللي [[setlocal]] فتحها: COUNT بيتمسح والـ delayed expansion بيرجع زي ما كان، فمش هيفضل حاجة في النافذة بعد السكربت."
          ],
          sol: R`في فولدر فيه [[a.log]] و [[b.log]] و [[c.log]]: الأصلي بيطبع [[1: a.log]] و [[2: b.log]] و [[3: c.log]] و [[Total: 3]]. بعد التغيير لـ [[%COUNT%]] جوه اللوب هيطبع [[0: a.log]] و [[0: b.log]] و [[0: c.log]]، بس [[Total: 3]] لسه صح.

ده لأن CMD بيفك [[%COUNT%]] مرة واحدة لما يقرا البلوك كله (والقيمة ساعتها 0)، أما [[!COUNT!]] بتتفك كل لفة. العدّ نفسه شغال في الحالتين، العرض بس اللي غلط. ولو مفيش ملفات log خالص هيطبع [[Total: 0]] بس. ولو كتبت [[!COUNT!]] من غير [[setlocal enabledelayedexpansion]] هتطبع [[!COUNT!]] حرفيًا.`
        },
        {
          cmd: "for على الملفات",
          ref: [{ t: "Microsoft Learn: for", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/for" }],
          title: "لف على ملفات وفولدرات وأرقام: for و /r و /d و /l",
          desc: R`[[for %%f in (*.txt) do ...]] بيلف على كل ملف بيطابق الـ wildcard اللي بين الأقواس، وفي كل لفة [[%%f]] بيبقى اسم الملف. وتقدر تحط كذا pattern: [[(*.jpg *.png)]]. ولازم تعرف الفرق: جوه ملف bat متغير اللوب [[%%f]] بعلامتين، ولو كتبت الأمر في CMD مباشرة [[%f]] بعلامة واحدة. والاسم حرف واحد، وبيفرّق بين الكابيتال والسمول.

الأنواع: [[for /r]] بيدخل الفولدر الحالي وكل اللي جواه (recursive)، و [[%%f]] بيبقى المسار الكامل. و [[for /d]] بيلف على الفولدرات بس. و [[for /l %%i in (1,1,3)]] أرقام: البداية، والزيادة، والنهاية، يعني 1 و 2 و 3. ومن غير wildcard خالص ([[(dev staging prod)]]) بيلف على الكلمات زي ما هي.

وعلى متغير اللوب تقدر تستخدم نفس الـ modifiers بتاعة [[%~1]] (درس %~dp0): [[%%~nf]] الاسم من غير امتداد، و [[%%~xf]] الامتداد، و [[%%~zf]] الحجم بالبايت، و [[%%~ff]] المسار الكامل. ولو هتغيّر متغير جوه اللوب وتقراه في نفس اللوب، محتاج delayed expansion (الدرس اللي قبله).`,
          example: R`@echo off
for %%f in (*.txt) do echo text file: %%f
for %%f in (*.jpg *.png) do echo image: %%~nf (%%~zf bytes)
for /r %%f in (*.log) do echo log: %%f
for /d %%d in (*) do echo folder: %%d
for /l %%i in (1,1,3) do mkdir day%%i
for %%x in (dev staging prod) do echo deploying to %%x`,
          try: R`في فولدر تجربة، اكتب في CMD مباشرة [[for %f in (*.txt) do @echo %f]]، وبعدين نفس السطر جوه ملف bat من غير ما تغيّره، وشوف الـ error، وصلّحه.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[for %%f in (*.none) do echo never]] في فولدر مفيهوش ولا ملف بالامتداد ده، وبعده [[echo %errorlevel%]]. فيه error؟`, done: R`مطبعش ولا سطر ولا رسالة، و [[%errorlevel%]] فضل [[0]]. يعني لو عايز تعرف إن مفيش ملفات لازم تعدّ بنفسك ([[set /a n+=1]] جوه اللوب) وتفحص بعدها.`, sol: R`~~~batch none.bat
@echo off
for %%f in (*.none) do echo never
echo errorlevel=%errorlevel%
~~~

~~~text الناتج
errorlevel=0
~~~

ولا سطر ولا رسالة، والكود 0. [[for]] مش شايف «مفيش ملفات» كخطأ. لو السكربت لازم يعرف:

~~~batch
set n=0
for %%f in (*.none) do set /a n+=1
if %n%==0 (echo no .none files& exit /b 1)
~~~

(عكس [[dir *.none]] اللي بيطبع [[File Not Found]] ويرجّع 1.)` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** في فولدر فيه [[a.txt]] و [[b.txt]] و [[c.txt]]: [[for %%f in (*.txt) do ren "%%f" "x_%%f"]]. توقّع الأسامي بعدها، وبعدين شغّل [[dir /b *.txt]].`, done: R`طلع [[x_b.txt]] و [[x_c.txt]] و [[x_x_a.txt]]: [[a.txt]] اتغيّر اسمه مرتين لأن [[for]] بيقرا الفولدر وهو بيتغيّر، والاسم الجديد ظهر قدامه. مع [[for /f "delims=" %%f in ('dir /b x_*.txt')]] (لستة متصوّرة مرة واحدة) كل ملف اتغيّر مرة بس: [[y_x_b.txt]] و [[y_x_c.txt]] و [[y_x_x_a.txt]].`, sol: R`~~~batch r1.bat
@echo off
for %%f in (*.txt) do ren "%%f" "x_%%f"
dir /b *.txt
~~~

~~~text الناتج (الفولدر فيه a.txt و b.txt و c.txt)
x_b.txt
x_c.txt
x_x_a.txt
~~~

- [[a.txt]] اتغيّر مرتين: [[for]] بيقرا الفولدر **وهو بيلف**، و [[x_a.txt]] الجديد ظهر قدامه في الترتيب فاتعالج تاني.
- النتيجة بتختلف حسب ترتيب الأسامي، وده أخطر من غلطة ثابتة.

~~~batch r2.bat
@echo off
for /f "delims=" %%f in ('dir /b x_*.txt') do ren "%%f" "y_%%f"
dir /b *.txt
~~~

~~~text الناتج
y_x_b.txt
y_x_c.txt
y_x_x_a.txt
~~~

[[for /f ... in ('dir /b x_*.txt')]]: [[dir]] بيخلص ويطلّع اللستة كاملة **قبل** أول ren، فكل ملف اتغيّر مرة واحدة بالظبط. القاعدة: أي لوب بتغيّر أسامي أو تنقل ملفات في نفس الفولدر، خد اللستة الأول بـ [[for /f]] و [[dir /b]].` },
            { lvl: 'تطبيق', t: R`**ابني:** [[sizes.bat]] بيلف على [[*.log]] ويطبع اسم كل ملف من غير امتداد وحجمه بـ [[%%~nf]] و [[%%~zf]]، ويجمع الأحجام بـ [[set /a total+=%%~zf]] ويطبع [[total=]] في الآخر.`, done: R`عملت ٣ ملفات بـ [[echo]] وكل سطر فيه الاسم والحجم الصح (نفس اللي [[dir]] بيقوله)، والـ total = مجموعهم.`, sol: R`~~~batch sizes.bat
@echo off
setlocal
set total=0
for %%f in (*.log) do (
  echo %%~nf %%~zf
  set /a total+=%%~zf
)
call echo total=%%total%%
~~~

~~~text الناتج (٣ ملفات اتعملت بـ echo)
a 6
b 19
c 23
total=48
> dir *.log | findstr /c:".log" /c:"File(s)"
12/23/2026  07:02 AM                 6 a.log
12/23/2026  07:02 AM                19 b.log
12/23/2026  07:02 AM                23 c.log
               3 File(s)             48 bytes
~~~

- [[%%~nf]] = الاسم من غير امتداد، و [[%%~zf]] = الحجم بالبايت. نفس أرقام [[dir]].
- [[a.log]] فيه [[one]] = ٣ حروف + مسافة (قبل [[>]]) + سطر جديد (٢ بايت) = ٦.
- [[set /a total+=%%~zf]] جوه البلوك شغالة (بتقرا [[total]] بالاسم)، و [[call echo total=%%total%%]] بعدها: الـ [[call]] بيعمل قراية تانية للسطر. هنا [[echo total=%total%]] على سطر لوحده كان هيشتغل برضه.
- **حدود:** [[set /a]] أرقامه لحد ٢ مليار تقريبًا (32-bit). ملفات أكبر من 2 GB هتفيض.` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** على فولدر مشروع عندك عدّ ملفات [[.js]] في كل الفولدرات اللي تحته بـ [[for /r]]، ومن غير [[node_modules]]: جوه اللوب [[echo %%f | find /i "\node_modules\" >nul || set /a n+=1]].`, done: R`الرقم طلع نفس [[dir /s /b *.js | find /v /i "\node_modules\" | find /c /v ""]]، وفهمت إن [[for /r]] بيدخل كل فولدر حتى اللي مش عايزه، والفلترة شغلتك.`, sol: R`~~~batch count-js.bat
@echo off
setlocal
set n=0
for /r %%f in (*.js) do (
  echo %%f | find /i "\node_modules\" >nul || set /a n+=1
)
echo js files: %n%
~~~

~~~text الناتج (مشروع تجربة: ٤ ملفات js في src و test، و ٣ جوه node_modules)
js files: 4
> dir /s /b *.js | find /v /i "\node_modules\" | find /c /v ""
4
~~~

- [[for /r]] بيدخل **كل** الفولدرات تحت، ومنها [[node_modules]]. الفلترة شغلتك.
- [[echo %%f | find /i "\node_modules\" >nul || set /a n+=1]]: لو [[find]] ملقاش [[\node_modules\]] في المسار، اتعدّ.
- الـ backslash من الناحيتين: عشان فولدر اسمه [[my_node_modules_notes]] ميتشالش بالغلط.
- **حدود:** في مشروع حقيقي فيه آلاف الملفات في [[node_modules]]، [[for /r]] هيلف عليهم كلهم (بطيء)، والسطر التاني بـ [[dir /s /b]] أسرع بكتير لأنه أمر واحد.` },
            { lvl: 'تحدي', t: R`**مسألة:** [[for /d]] بيلف على الفولدرات. اكتب سكربت بيطبع كل فولدر جوه الفولدر الحالي وجنبه عدد الملفات اللي جواه مباشرة ([[dir /b /a-d "%%d" 2>nul | find /c /v ""]] جوه [[for /f]]).`, done: R`كل فولدر في سطر وجنبه رقم، والفولدر الفاضي جنبه [[0]] مش سطر فاضي.`, sol: R`~~~batch perdir.bat
@echo off
for /d %%d in (*) do for /f %%n in ('dir /b /a-d "%%d" 2^>nul ^| find /c /v ""') do echo %%d: %%n
~~~

~~~text الناتج (docs فيه ملفين، و my pics فيه ملف، و empty فاضي)
docs: 2
empty: 0
my pics: 1
~~~

- [[for /d %%d in (*)]]: الفولدرات بس.
- [[dir /b /a-d "%%d" 2^>nul ^| find /c /v ""]] جوه [[for /f]]: الـ [[^]] قبل [[>]] و [[|]] عشان يتبعتوا للأمر جوه مش للـ [[for]].
- **الفولدر الفاضي [[0]] مش سطر فاضي:** [[find /c]] بيطبع رقم دايمًا، حتى لو مفيش input. و [[2^>nul]] بيخفي [[File Not Found]] اللي [[dir]] بيطبعها على فولدر فاضي.
- [["%%d"]] بالتنصيص عشان [[my pics]].` },
          ],
          flag: "script",
          deep: {
            why: "«اعمل كذا لكل ملف» هي نص الأتمتة: حوّل كل الصور، اضغط كل فولدر، امسح كل لوج، اعمل فولدر لكل يوم. وفي batch مفيش arrays، فـ for هو الطريقة الوحيدة تلف على أي حاجة.",
            how: R`ليه [[%%f]] في الملف و [[%f]] في الشاشة؟ لأن CMD وهو بيقرا ملف bat بيحوّل كل [[%%]] لـ [[%]] واحدة الأول (عشان [[%]] لوحدها بتبدأ متغير زي [[%1]] أو [[%PATH%]]). فـ [[%%f]] بتوصل لـ for على إنها [[%f]].

[[for /r]]: [[for /r C:\logs %%f in (*.log)]] تقدر تحدد الفولدر اللي يبدأ منه بعد [[/r]]. ولو كتبت [[(.)]] بدل wildcard بيلف على الفولدرات نفسها.

[[for /d]] الفولدرات في أول مستوى بس. ومع [[/r]]: [[for /d /r %%d in (*)]] كل الفولدرات في كل المستويات.

[[for /l %%i in (10,-2,0)]] بيعد تنازلي: 10 و 8 و 6 و 4 و 2 و 0.

الـ [[@]] قبل الأمر في الشاشة ([[do @echo]]) بيخفي طباعة الأمر لكل لفة، لأن مفيش [[echo off]] في الشاشة.

أكتر من أمر في كل لفة: أقواس بعد [[do]]، زي درس for و delayed expansion.

لو هتغيّر أسامي أو تنقل الملفات اللي بتلف عليها، [[for %%f in (*.jpg)]] ممكن يشوف الملف بعد ما اتغيّر اسمه ويعالجه مرة تانية، لأنه بيقرا الفولدر وهو ماشي. الحل تاخد اللستة مرة واحدة الأول بـ [[for /f]] على [[dir /b]] (درس rename-files.bat).

ولو أسامي الملفات فيها مسافات، دايمًا [[%%f]] بين علامات تنصيص في الأمر: [[copy "%%f" backup\]].`,
            when: "أي عملية على مجموعة ملفات، أو تكرار عدد مرات، أو لستة قيم ثابتة (بيئات، سيرفرات).",
            mistakes: R`[[%f]] جوه ملف bat (بيطلع error). أو [[%%f]] من غير علامات تنصيص وأسامي فيها مسافات. أو اسم متغير أكتر من حرف [[%%file]]. أو rename جوه [[for %%f in (*.jpg)]]. أو تنسى إن [[for /r]] بيدخل node_modules و .git.`
          },
          teach: R`## الفكرة

٦ لوبات، كل واحد بيلف على حاجة مختلفة: ملفات، ملفات بنوعين، ملفات في كل الفولدرات اللي جوه، فولدرات، أرقام، وكلمات ثابتة. اتجرب على ويندوز 11 في فولدر فيه [[a.txt]] و [[b c.txt]] و [[p1.jpg]] (4 بايت) و [[my pic.png]] (2 بايت) و [[sub\x.log]] و [[logs\y.log]]. المسارات هنا متختصرة لـ [[C:\lab]].

---

## ١. لوب على ملفات

~~~cmd
for %%f in (*.txt) do echo text file: %%f
~~~

[[%%f]] في كل لفة اسم ملف بيطابق [[*.txt]]. ومن غير أقواس بعد [[do]] لأنه أمر واحد.

~~~text الناتج (اتشغّل فعلًا)
text file: a.txt
text file: b c.txt
~~~

الاسم اللي فيه مسافة جه كامل.

---

## ٢. نوعين، و modifiers

~~~cmd
for %%f in (*.jpg *.png) do echo image: %%~nf (%%~zf bytes)
~~~

- [[(*.jpg *.png)]]: أكتر من pattern بمسافة بينهم.
- [[%%~nf]]: الـ [[~n]] بين [[%%]] واسم المتغير معناها «الاسم من غير امتداد» (n من name).
- [[%%~zf]]: الحجم بالبايت (z من size).

~~~text الناتج (اتشغّل فعلًا)
image: p1 (4 bytes)
image: my pic (2 bytes)
~~~

جربت كمان [[%%~ff]] (المسار الكامل) و [[%%~xf]] (الامتداد، زي [[.bat]]). نفس الحروف بتاعة [[%~1]] (درس %~dp0 و %~nx1).

---

## ٣. [[/r]]: وكل اللي جوه

~~~cmd
for /r %%f in (*.log) do echo log: %%f
~~~

[[/r]] من recursive: ادخل الفولدر الحالي وكل فولدر جواه. و [[%%f]] هنا المسار الكامل:

~~~text الناتج (اتشغّل فعلًا)
log: C:\lab\logs\y.log
log: C:\lab\sub\x.log
~~~

---

## ٤. [[/d]]: الفولدرات بس

~~~cmd
for /d %%d in (*) do echo folder: %%d
~~~

[[/d]] من directory. و [[(*)]] كل حاجة، بس [[/d]] بيخليها الفولدرات بس:

~~~text الناتج (اتشغّل فعلًا)
folder: logs
folder: sub
~~~

---

## ٥. [[/l]]: أرقام

~~~cmd
for /l %%i in (1,1,3) do mkdir day%%i
~~~

[[/l]] من list of numbers، والأقواس فيها ٣ أرقام: **البداية، والزيادة، والنهاية**. فـ [[(1,1,3)]] = 1 و 2 و 3، والسطر عمل [[day1]] و [[day2]] و [[day3]]. وجربت [[(10,-4,0)]]: طلع 10 و 6 و 2.

---

## ٦. كلمات ثابتة

~~~cmd
for %%x in (dev staging prod) do echo deploying to %%x
~~~

مفيش [[*]] ولا [[?]]، فـ for مش بيدوّر على ملفات، بيلف على الكلمات زي ما هي:

~~~text الناتج (اتشغّل فعلًا)
deploying to dev
deploying to staging
deploying to prod
~~~

---

## ٧. ليه [[%%f]] في الملف و [[%f]] في الشاشة؟

في نافذة CMD:

~~~cmd
for %f in (*.txt) do @echo %f
~~~

~~~text الناتج (اتشغّل فعلًا)
a.txt
b c.txt
~~~

نفس السطر في ملف bat:

~~~text الناتج (اتشغّل فعلًا)
f was unexpected at this time.
~~~

CMD وهو بيقرا ملف bat بيعامل [[%]] كبداية متغير زي [[%PATH%]]، فشاف [[%f in (*.txt) do @echo %]] كأنه متغير اسمه غريب وشاله، وفضل [[for f]]. و [[%%]] هي طريقة تقوله «علامة % واحدة حقيقية». و [[@]] قبل [[echo]] في الشاشة بتخفي الأمر نفسه في كل لفة.

---

## الخلاصة

| الشكل | بيلف على |
|---|---|
| [[for %%f in (*.txt)]] | ملفات الفولدر الحالي |
| [[for /r %%f in (*.log)]] | ملفات هنا وفي كل اللي جوه، بالمسار الكامل |
| [[for /d %%d in (*)]] | الفولدرات |
| [[for /l %%i in (1,1,3)]] | أرقام: بداية، زيادة، نهاية |
| [[for %%x in (a b c)]] | كلمات |
| [[%%~nf]] / [[%%~xf]] / [[%%~zf]] | الاسم / الامتداد / الحجم |`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "لكل ملف بينتهي بـ [[.txt]] في الفولدر الحالي بس (مش الفولدرات اللي جوه)، [[%%f]] بياخد اسمه و [[echo]] بيطبعه. الملفات المخفية مش بتظهر في اللوب، ولو مفيش ولا ملف txt مش هيطبع حاجة خالص.",
            "جوه القوس تقدر تحط أكتر من pattern بمسافة بينهم، فاللوب بيمسك الـ jpg وبعدين الـ png. [[%%~nf]] الاسم من غير الامتداد، و [[%%~zf]] الحجم بالبايت. الـ [[~]] مع حرف بيفك اسم الملف لأجزاء.",
            "[[/r]] (recursive) بيدوّر في الفولدر الحالي وكل الفولدرات اللي جواه مهما كانت عميقة، و [[%%f]] بيبقى المسار الكامل من أول الدرايف مش الاسم بس، عشان تعرف كل ملف في أنهي فولدر.",
            "[[/d]] بيخلي الـ pattern يمسك فولدرات بدل ملفات، فـ [[*]] هنا معناها «كل الفولدرات اللي هنا» من غير الملفات. ومش بيدخل جواهم، ولا بيشوف الفولدرات المخفية.",
            "[[/l]] بيلف على أرقام: [[(1,1,3)]] يعني ابدأ من 1، زوّد 1، لحد 3. فبيعمل [[day1]] و [[day2]] و [[day3]]. لو عايز تعد تنازلي اكتب خطوة سالبة: [[(3,-1,1)]].",
            "من غير [[/r]] ولا [[/d]] ومن غير [[*]] أو [[?]]، الكلام اللي جوه القوس مش بيتعامل كملفات: كل كلمة مفصولة بمسافة بتعدّي على [[%%x]] زي ما هي. فده لوب على لستة ثابتة من البيئات، مفيد لما نفس الأمر يتكرر على كذا اسم."
          ],
          sol: R`جربت الملف على ويندوز 11 في فولدر فيه a.txt و [[b c.txt]] و p1.jpg (4 بايت) و [[my pic.png]] و sub\x.log و logs\y.log: طبع [[text file: a.txt]] و [[text file: b c.txt]] و [[image: p1 (4 bytes)]] و [[image: my pic (2 bytes)]] وسطرين log بالمسار الكامل (زي [[log: C:\lab\logs\y.log]]) و [[folder: logs]] و [[folder: sub]]، وعمل day1 و day2 و day3، وطبع deploying تلات مرات. الأسامي اللي فيها مسافات جت كاملة.

في الشاشة [[for %f in (*.txt) do @echo %f]] طبع الأسامي. نفس السطر جوه ملف bat طلّع [[f was unexpected at this time.]]، لأن CMD وهو بيقرا الملف شاف [[%f in (*.txt) do @echo %]] على إنها متغير اسمه غريب وشالها؛ الحل [[%%f]] في المكانين.`
        },
        {
          cmd: "for /f",
          ref: [{ t: "Microsoft Learn: for", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/for" }],
          title: "اقرا ملف سطر سطر، أو قطّع ناتج أمر",
          desc: R`[[for /f]] بيلف على سطور: سطور ملف لو كتبت اسمه بين الأقواس، أو سطور ناتج أمر لو كتبته بين [[' ']] (single quotes). وبيقطّع كل سطر لأجزاء (tokens) حسب فاصل. ده المقابل لـ [[while read]] و [[cut]] و [[$(command)]] في bash، وهو الطريقة الوحيدة تحط ناتج أمر في متغير.

الإعدادات بين علامات تنصيص بعد [[/f]]: [[delims=,]] الفاصل (الافتراضي مسافة و tab)، و [[delims=]] فاضية يعني «من غير تقطيع، خد السطر كله». و [[tokens=1,3]] خد الجزء الأول والتالت: الأول بيتحط في [[%%a]] اللي انت كتبته، والتاني في الحرف اللي بعده [[%%b]] أوتوماتيك. و [[skip=1]] عدّي أول سطر (الهيدر). و [[usebackq]] لما اسم الملف فيه مسافات ومحتاج علامات تنصيص.

في السطر التالت: [[('git --version')]] بيشغّل الأمر، و [[set GITVER=%%v]] بيحفظ الناتج في متغير. والرموز الخاصة جوه الأمر لازم [[^]]: [[2^>nul]]. خلي بالك: الافتراضي بيتجاهل السطور الفاضية، والسطور اللي بتبدأ بـ [[;]] (اسمها eol)، وبيقطّع عند المسافات، فلو عايز السطر كامل دايمًا [[delims=]].`,
          example: R`@echo off
for /f "delims=" %%L in (servers.txt) do echo server: %%L
for /f "skip=1 tokens=1,3 delims=," %%a in (users.csv) do echo %%a is %%b
for /f "delims=" %%v in ('git --version') do set GITVER=%%v
echo %GITVER%
for /f "tokens=3" %%w in ('git --version') do echo just the number: %%w
for /f "usebackq delims=" %%L in ("my list.txt") do echo [%%L]
for /f "delims=" %%b in ('git branch --show-current 2^>nul') do set BRANCH=%%b
echo branch: %BRANCH%`,
          try: R`اعمل servers.txt فيه web01 وسطر فاضي و ;old-server و api01، و users.csv فيه هيدر Name,Email,Age وصفين، وشغّل المثال في فولدر git. وبعدين شيل [[delims=]] من السطر الأول وحط سطر فيه مسافة زي [[db 01]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[for /f "tokens=2 delims=," %%t in ("a,,b,c") do echo [%%t]]]. الـ token التاني فاضي ولا [[b]]؟`, done: R`طبع [[[b]]]: الفواصل اللي ورا بعض بتتحسب فاصل واحد، فمفيش خانة فاضية. ده بيبوّظ CSV فيه خانات فاضية، وساعتها محتاج أداة تانية (PowerShell [[Import-Csv]]).`, sol: R`~~~batch f1.bat
@echo off
for /f "tokens=2 delims=," %%t in ("a,,b,c") do echo [%%t]
~~~

~~~text الناتج
[b]
~~~

[[delims=,]] بيعتبر أي عدد فواصل ورا بعض فاصل **واحد**. فـ [[a,,b,c]] بقت [[a]] و [[b]] و [[c]]، والتاني [[b]]. في CSV فيه خانة فاضية، كل الأعمدة اللي بعدها هتتزحزح وانت مش واخد بالك. البديل:

~~~text data.csv
name,qty,price
a,,5
b,2,7
~~~

~~~cmd
powershell -NoProfile -Command "Import-Csv data.csv | ForEach-Object { \"[$($_.qty)] [$($_.price)]\" }"
~~~

~~~text الناتج
[] [5]
[2] [7]
~~~

[[Import-Csv]] بيعرف الخانة الفاضية، فـ [[qty]] في أول صف فاضية و [[price]] فضل 5 في مكانه.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** [[sales.csv]] فيه هيدر [[region,item,qty,price]] و ٣ صفوف ([[north,pen,3,5]] و [[south,book,2,40]] و [[north,bag,1,120]]). اطبع لكل صف المنطقة والصنف وقيمته (الكمية × السعر)، والإجمالي.`, done: R`[[skip=1 tokens=1-4 delims=,]] و [[set /a line=%%c*%%d, total+=%%c*%%d]] طبعوا [[north pen 15]] و [[south book 80]] و [[north bag 120]] و [[total=215]].`, sol: R`~~~text sales.csv
region,item,qty,price
north,pen,3,5
south,book,2,40
north,bag,1,120
~~~

~~~batch sales.bat
@echo off
setlocal enabledelayedexpansion
set total=0
for /f "skip=1 tokens=1-4 delims=," %%a in (sales.csv) do (
  set /a line=%%c*%%d, total+=%%c*%%d
  echo %%a %%b !line!
)
echo total=!total!
~~~

~~~text الناتج
north pen 15
south book 80
north bag 120
total=215
~~~

- [[skip=1]]: سطر العناوين.
- [[tokens=1-4]]: أربع خانات في [[%%a]] [[%%b]] [[%%c]] [[%%d]] (الحروف بتتحجز ورا بعض من الحرف اللي كتبته).
- [[set /a line=%%c*%%d, total+=%%c*%%d]]: حسابين في سطر، و [[!line!]] في الطباعة لأنه جوه بلوك.
- 15 + 80 + 120 = 215.` },
            { lvl: 'تطبيق', t: R`**ابني:** loader لملف [[.env]]: سطر تعليق بـ [[#]]، وسطر فاضي، و [[PORT=3000]]، و [[API_URL=http://localhost:3000/a=b]] (فيها [[=]] جوه القيمة). كل سطر يبقى متغير.`, done: R`[[for /f "usebackq eol=# tokens=1,* delims==" %%k in (".env") do set "%%k=%%l"]] طبع بعده [[PORT=3000 API_URL=http://localhost:3000/a=b]]: [[tokens=1,*]] خلّت كل اللي بعد أول [[=]] قيمة واحدة، و [[eol=#]] شالت التعليق.`, sol: R`~~~text .env
# settings

PORT=3000
API_URL=http://localhost:3000/a=b
~~~

~~~batch env.bat
@echo off
setlocal
for /f "usebackq eol=# tokens=1,* delims==" %%k in (".env") do set "%%k=%%l"
echo PORT=%PORT% API_URL=%API_URL%
~~~

~~~text الناتج
PORT=3000 API_URL=http://localhost:3000/a=b
~~~

- **[[usebackq]] و [[".env"]]:** اسم الملف بين تنصيص (عشان يقبل مسافات)، و [[usebackq]] بيقول إن التنصيص ده ملف مش نص.
- **[[eol=#]]:** السطر اللي بيبدأ بـ [[#]] بيتشال. والسطر الفاضي [[for /f]] بيرميه لوحده.
- **[[delims==]]:** الفاصل علامة [[=]] (الأولى بعد [[delims]] جزء من الصيغة، التانية هي الفاصل).
- **[[tokens=1,*]]:** [[%%k]] = قبل أول [[=]]، و [[%%l]] = **كل** اللي بعدها بما فيه أي [[=]] تانية. من غير [[*]]، الـ URL كان هيتقطع عند [[a]].
- [[set "%%k=%%l"]] بالتنصيص: عشان أي مسافة في آخر السطر متدخلش في القيمة.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[for /f "delims=" %%L in (my list.txt) do echo [%%L]]]. شغّله واقرا الرسالة، وصلّحه.`, done: R`طلع [[The system cannot find the file my.]] لأن المسافة قطعت الاسم. [[for /f "usebackq delims=" %%L in ("my list.txt")]] قرا الملف، ومن غير [[usebackq]] الاسم بين علامات تنصيص كان هيتقري كنص مش ملف.`, sol: R`~~~batch f4a.bat
@echo off
for /f "delims=" %%L in (my list.txt) do echo [%%L]
~~~

~~~text الناتج
The system cannot find the file my.
(exit 2)
~~~

المسافة قسمت [[my list.txt]] لملفين: [[my]] و [[list.txt]]، والأول مش موجود.

~~~batch f4c.bat
@echo off
for /f "delims=" %%L in ("my list.txt") do echo [%%L]
~~~

~~~text الناتج
[my list.txt]
~~~

بالتنصيص من غير [[usebackq]]: [[for /f]] اعتبره **نص** وطبعه هو نفسه.

~~~batch f4b.bat
@echo off
for /f "usebackq delims=" %%L in ("my list.txt") do echo [%%L]
~~~

~~~text الناتج
[first]
[second]
~~~

[[usebackq]] بيغيّر المعنى: [["..."]] = ملف، و [['...']] = أمر، و [[$__bt...$__bt]] (backtick) = أمر. فاسم ملف فيه مسافة محتاج الاتنين: تنصيص و [[usebackq]].` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** ملف فيه [[one]] وسطرين فاضيين و [[three]] و [[four]]. عدّ سطوره بـ [[for /f]] و [[set /a n+=1]]، وبـ [[find /c /v "" < file]]، واطبعه بأرقام السطور بـ [[findstr /n "^"]] جوه [[for /f "tokens=1,* delims=:"]].`, done: R`[[for /f]] عدّ [[3]] و [[find]] عدّ [[5]]، و [[findstr /n]] طلّع [[1:[one]]] و [[2:[]]] و [[3:[]]] و [[4:[three]]] و [[5:[four]]]: [[for /f]] بيرمي السطور الفاضية، والرقم اللي قدام السطر بيخليها تفضل (درس «for /f بياكل سطور»).`, sol: R`~~~text lines.txt
one


three
four
~~~

~~~batch f5.bat
@echo off
set n=0
for /f "usebackq delims=" %%L in ("lines.txt") do set /a n+=1
echo for /f: %n%
find /c /v "" < lines.txt
for /f "tokens=1,* delims=:" %%a in ('findstr /n "^" lines.txt') do echo %%a:[%%b]
~~~

~~~text الناتج
for /f: 3
5
1:[one]
2:[]
3:[]
4:[three]
5:[four]
~~~

- [[for /f]] رمى السطرين الفاضيين: ٣.
- [[find /c /v ""]] عدّ كل السطور: ٥.
- [[findstr /n "^"]]: [[^]] = بداية أي سطر، فكل سطر بيطابق، و [[/n]] بيحط رقمه قدامه. السطر الفاضي بقى [[2:]] (مش فاضي)، فـ [[for /f]] مرماهوش، و [[tokens=1,* delims=:]] فصلت الرقم عن النص.

**فخ ظهر في التجربة:** أول نسخة كان فيها [[findstr /n "^^"]] (افتكرت إن [[^]] محتاجة escape)، واللوب مطبعتش ولا سطر من غير أي رسالة. جوه التنصيص الـ [[^]] مش escape، فـ [[findstr]] استلم [[^^]] ودوّر على حرف [[^]] في أول السطر. [["^"]] واحدة هي الصح.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** عايز عدد الملفات في متغير: [[for /f %%i in ('dir /b /a-d | find /c /v ""') do set FILES=%%i]]. شغّله، وبعدين صلّحه.`, done: R`من غير escape طلع [[| was unexpected at this time.]]. بـ [[^|]] جوه الأقواس ([['dir /b /a-d ^| find /c /v ""']]) اشتغل و [[echo %FILES%]] طبع نفس رقم [[dir /a-d]].`, sol: R`~~~batch f6a.bat
@echo off
for /f %%i in ('dir /b /a-d | find /c /v ""') do set FILES=%%i
echo FILES=%FILES%
~~~

~~~text الناتج
| was unexpected at this time.
(exit 255)
~~~

الـ [[|]] اتفهمت pipe للـ [[for]] نفسه، قبل ما توصل للأمر اللي جوه الأقواس.

~~~batch f6b.bat
@echo off
for /f %%i in ('dir /b /a-d ^| find /c /v ""') do set FILES=%%i
echo FILES=%FILES%
~~~

~~~text الناتج
FILES=31
> dir /a-d | findstr /c:"File(s)"
              31 File(s)          3,645 bytes
~~~

[[^|]]: الـ [[^]] بيحمي الـ [[|]] في القراية الأولى، و [[for /f]] بيشغّل [[dir /b /a-d | find /c /v ""]] كامل. نفس الكلام لـ [[^>]] و [[^&]] جوه الأقواس.` },
          ],
          flag: "script",
          deep: {
            why: "عايز رقم نسخة node في متغير، أو اسم الـ branch في رسالة commit، أو تلف على لستة سيرفرات من ملف، أو تقرا CSV بسيط. كل ده في batch مفيش طريقة غير for /f، وإعداداته بتلخبط عشان كده بيتنسخ غلط كتير.",
            how: R`التلات أشكال:
[[(file.txt)]] من غير علامات تنصيص: ملف.
[[("text")]] بعلامات تنصيص: نص ثابت.
[[('command')]] بـ single quotes: ناتج أمر.
ومع [[usebackq]] بيتغيّروا: الملف [[("my list.txt")]] بعلامات تنصيص (عشان المسافات)، والأمر بين backticks.

الإعدادات:
[[tokens=1,3]] أو [[tokens=1-3]] (من 1 لـ 3) أو [[tokens=2*]] (التاني، والنجمة باقي السطر كله في المتغير اللي بعده).
[[delims=,;]] أكتر من فاصل. ولو المسافة واحد منهم، حطها آخر حاجة قبل علامة التنصيص.
[[eol=#]] بدل [[;]] كحرف التعليق. ومينفعش تلغيه بسهولة؛ [[eol=]] مش بتشتغل زي ما تتوقع، فلو ملفك سطوره ممكن تبدأ بـ ; خليه حرف مش موجود.
[[skip=N]] عدّي N سطر من الأول.

الأمر بيتشغّل في cmd منفصل، فالرموز [[|]] و [[>]] و [[&]] جوه [[' ']] لازم [[^|]] و [[^>]] و [[^&]].

لو الأمر بيطلع كذا سطر و [[set VAR=%%v]]، VAR بتبقى آخر سطر. عايز الأول؟ [[goto]] بعد أول لفة، أو اختار السطر بـ [[findstr]] قبلها.

ناتج PowerShell في متغير (تاريخ بصيغة ثابتة مثلًا): [[for /f %%d in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set TODAY=%%d]]، وده اللي بيستخدمه درس backup-date.bat.

CSV: for /f بيقطّع عند كل فاصلة، فالقيم اللي فيها فاصلة جوه علامات تنصيص بتبوظ، والخانات الفاضية ([[a,,c]]) بتتشال فالأعمدة تزحلق. لـ CSV حقيقي استخدم Import-Csv في PowerShell.`,
            when: "ناتج أمر في متغير، قراية لستة من ملف، تقطيع سطور بسيطة (key=value أو CSV صغير).",
            mistakes: R`نسيان [[delims=]] فالسطر يتقص عند أول مسافة. أو [[" "]] بدل [[' ']] حوالين الأمر فيتعامل كنص. أو [[>]] جوه الأمر من غير [[^]]. أو CSV فيه خانات فاضية فالأعمدة تزحلق. أو اسم ملف فيه مسافات من غير [[usebackq]].`
          },
          teach: R`## الفكرة

[[for /f]] بيلف على **سطور**: سطور ملف، أو سطور ناتج أمر. وفي كل سطر بيقطّعه لحتت (tokens) لو عايز. اتجرب على ويندوز 11 جوه ريبو git، والملفات دي:

~~~text servers.txt
web01

;old-server
api01
db 01
~~~

~~~text users.csv
Name,Email,Age
Ali,ali@x.com,31
Sara,sara@x.com,24
~~~

و [[my list.txt]] فيه سطر واحد: [[line with spaces]].

---

## ١. سطور ملف كاملة

~~~cmd
for /f "delims=" %%L in (servers.txt) do echo server: %%L
~~~

| الحتة | معناها |
|---|---|
| [[/f]] | من file: لف على سطور |
| [["delims="]] | الإعدادات بين علامات تنصيص. [[delims]] الفاصل اللي بيقطّع بيه، وفاضي يعني «متقطّعش، خد السطر كله» |
| [[(servers.txt)]] | اسم ملف من غير علامات تنصيص = اقرا الملف ده |

~~~text الناتج (اتشغّل فعلًا)
server: web01
server: api01
server: db 01
~~~

فين السطر الفاضي و [[;old-server]]؟ for /f بيتجاهل السطور الفاضية لوحده، وأي سطر بيبدأ بـ [[;]] بيعتبره تعليق (الإعداد ده اسمه [[eol]] ومن end of line).

ومن غير [[delims=]] جربتها: [[server: db]] بس، لأن الفاصل الافتراضي المسافة، والافتراضي ياخد أول حتة.

---

## ٢. CSV: تقطيع واختيار أعمدة

~~~cmd
for /f "skip=1 tokens=1,3 delims=," %%a in (users.csv) do echo %%a is %%b
~~~

- [[skip=1]]: عدّي أول سطر (الهيدر Name,Email,Age).
- [[delims=,]]: قطّع عند الفاصلة. فـ [[Ali,ali@x.com,31]] بقى ٣ حتت.
- [[tokens=1,3]]: خد الحتة الأولى والتالتة.
- [[%%a]]: أول token بيروح للمتغير اللي انت كتبته. والتاني بيروح **أوتوماتيك** للحرف اللي بعده: [[%%b]].

~~~text الناتج (اتشغّل فعلًا)
Ali is 31
Sara is 24
~~~

وجربت [[tokens=1,2*]] على نص [["one two three four"]]: [[a=one]] و [[b=two]] و [[c=three four]]. النجمة = «باقي السطر كله».

---

## ٣. ناتج أمر في متغير

~~~cmd
for /f "delims=" %%v in ('git --version') do set GITVER=%%v
echo %GITVER%
~~~

الأمر بين **single quotes** [[' ']] معناها «شغّل الأمر ده ولف على سطور ناتجه». ده الطريقة الوحيدة في batch تحط ناتج أمر في متغير، زي [[$(git --version)]] في bash.

~~~text الناتج (اتشغّل فعلًا)
git version 2.56.1.windows.2
~~~

---

## ٤. كلمة واحدة من الناتج

~~~cmd
for /f "tokens=3" %%w in ('git --version') do echo just the number: %%w
~~~

الفاصل الافتراضي المسافة، فالناتج اتقطّع: [[git]] (1) و [[version]] (2) و [[2.56.1.windows.2]] (3).

~~~text الناتج (اتشغّل فعلًا)
just the number: 2.56.1.windows.2
~~~

---

## ٥. اسم ملف فيه مسافات: [[usebackq]]

~~~cmd
for /f "usebackq delims=" %%L in ("my list.txt") do echo [%%L]
~~~

المشكلة: [[("my list.txt")]] بعلامات تنصيص for /f بيعتبره **نص** مش ملف. [[usebackq]] بيغيّر القواعد: علامات التنصيص العادية بقت = اسم ملف.

~~~text الناتج (اتشغّل فعلًا)
[line with spaces]
~~~

---

## ٦. رموز جوه الأمر: [[^]]

~~~cmd
for /f "delims=" %%b in ('git branch --show-current 2^>nul') do set BRANCH=%%b
echo branch: %BRANCH%
~~~

[[2>nul]] يخفي رسالة git لو مش في ريبو. بس جوه [[' ']] لازم [[^]] قبل [[>]]، وإلا CMD بيفهمها توجيه لسطر الـ for نفسه. جربت من غيرها:

~~~text الناتج من غير ^ (اتشغّل فعلًا)
2> was unexpected at this time.
~~~

ومعاها: [[branch: main]] جوه الريبو، و [[branch:]] فاضية بره أي ريبو من غير رسالة git.

---

## الخلاصة

| اللي بين الأقواس | معناه |
|---|---|
| [[(file.txt)]] | اقرا الملف ده سطر سطر |
| [[('command')]] | سطور ناتج أمر |
| [[("text")]] | الكلام اللي بين التنصيص نفسه، مش ملف |
| [[usebackq]] + [[("my file.txt")]] | ملف اسمه فيه مسافات |

| الإعداد | معناه |
|---|---|
| [[delims=]] | متقطّعش (السطر كامل) |
| [[delims=,]] | قطّع عند الفاصلة |
| [[tokens=1,3]] | الحتة 1 في [[%%a]] و 3 في [[%%b]] |
| [[skip=1]] | عدّي أول سطر (الهيدر) ومتقراهوش |
| [[^>]] و [[^|]] و [[^&]] | رموز جوه الأمر |`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[for /f]] بيقرا الملف سطر سطر ويحط كل سطر في [[%%L]]. افتراضيًا بيقطّع السطر عند المسافات وياخد أول كلمة بس، و [[delims=]] فاضية بتلغي التقطيع فبياخد السطر كله. وخلي بالك: السطور الفاضية والسطور اللي بتبدأ بـ [[;]] بتتعدّى لوحدها.",
            "[[skip=1]] بيعدّي أول سطر (الهيدر)، و [[delims=,]] بيقطّع عند الفاصلة، و [[tokens=1,3]] بياخد العمود الأول والتالت. الأول بيروح لـ [[%%a]] والتاني تلقائيًا للحرف اللي بعده [[%%b]]. وخلي بالك: لو فيه خانة فاضية بين فاصلتين بتتشال فالأعمدة بتتزحلق.",
            "لما اللي جوه القوس بين single quotes، [[for /f]] بيشغّل ده كأمر ويقرا ناتجه سطر سطر بدل ما يقرا ملف. و [[set GITVER=%%v]] بيحفظ السطر في متغير، عشان CMD مفيهوش طريقة تانية تحط ناتج أمر في متغير.",
            "بيطبع اللي اتحفظ، زي [[git version 2.45.1.windows.1]]. لو الأمر طلّع أكتر من سطر، المتغير هيفضل فيه آخر سطر لأن كل سطر بيكتب فوق اللي قبله.",
            "الفاصل الافتراضي مسافة، فـ [[tokens=3]] بياخد الكلمة التالتة من [[git version 2.45.1.windows.1]]، يعني رقم النسخة بس. لو git مش متسطب، الأمر بيفشل ومش بيطبع حاجة.",
            "اسم الملف فيه مسافة فلازم يتكتب بين تنصيص، بس [[for /f]] بيعتبر التنصيص العادي «نص ثابت» مش ملف. [[usebackq]] بيغيّر المعنى: التنصيص العادي يبقى اسم ملف، والأوامر تتكتب بين backticks. والأقواس المربعة حوالين [[%%L]] عشان تبان المسافات في أول وآخر السطر.",
            "بيشغّل [[git branch --show-current]] ويحفظ اسم الـ branch. الـ [[^]] قبل [[>]] لازمة: من غيرها CMD هيفهم [[2>nul]] كتوجيه للـ for نفسها ويطلع [[2> was unexpected at this time.]]، ومعاها بتعدّي للأمر اللي جوه فتخفي الـ error لو انت مش في repo.",
            "بيطبع اسم الـ branch. لو انت مش في git repo، الأمر مطلعش ولا سطر فـ [[set]] متنفّذتش أصلًا، فبيطبع [[branch: ]] فاضي (أو قيمة قديمة لو BRANCH كان متعرّف قبل كده)."
          ],
          sol: R`جربته على ويندوز 11 في ريبو git: [[server: web01]] و [[server: api01]] بس (السطر الفاضي و [[;old-server]] اتشالوا لأن ; هو حرف التعليق الافتراضي)، و [[Ali is 31]] و [[Sara is 24]]، و [[git version 2.56.0.windows.1]] (حسب نسختك)، و [[just the number: 2.56.0.windows.1]]، و [[[line with spaces]]]، و [[branch: main]]. وبره أي ريبو، [[2^>nul]] خبّت رسالة git و [[branch:]] طلعت فاضية.

لما شلت [[delims=]] وزودت [[db 01]]: طبع [[server: db]] بس، لأن الفاصل الافتراضي المسافة و tokens الافتراضي 1.`
        },
        {
          cmd: "call :label",
          ref: [{ t: "Microsoft Learn: call", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/call" }, { t: "Microsoft Learn: goto", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/goto" }],
          title: "subroutines في batch: نادي جزء من الملف بـ arguments",
          desc: R`batch مفيهوش functions، بس فيه حاجة شبهها: [[call :name]] بينادي label جوه نفس الملف كأنه سكربت صغير، ولما يوصل لـ [[exit /b]] بيرجع للسطر اللي بعد الـ call ويكمّل. والكلام بعد اسم الـ label بيوصل arguments: جوه الـ subroutine [[%1]] و [[%2]] بتاعتها هي مش بتاعة السكربت، و [[%~1]] نفس الحاجة من غير علامات التنصيص (فـ [["Ahmed Ali"]] توصل Ahmed Ali).

[[exit /b 0]] ينهي الـ subroutine برقم بيبقى errorlevel بعد الـ call، فتقدر ترجّع «نجح أو فشل» زي [[:need]] اللي بترجع 1 لو الملف مش موجود. وعشان ترجّع قيمة (نص أو رقم)، بتبعت اسم المتغير كـ argument، والـ subroutine تعمل [[set "%~3=%R%"]]: يعني «اعمل متغير اسمه اللي اتبعتلي، وقيمته R». و [[setlocal]] جواها مع حيلة [[endlocal & set]] (درس setlocal) بيخلي المتغيرات المؤقتة زي R متطلعش بره.

أهم سطر: [[exit /b 0]] قبل أول subroutine. من غيره السكربت بعد ما يخلص الكود الأساسي هيكمّل لتحت ويدخل [[:greet]] تاني من غير arguments. والـ [[:]] في [[call :greet]] لازمة: من غيرها CMD بيدوّر على برنامج اسمه greet.`,
          example: R`@echo off
call :greet Sara "Ahmed Ali"
call :add 7 5 SUM
echo 7 + 5 = %SUM%
call :need package.json
if errorlevel 1 echo package.json is missing
exit /b 0

:greet
echo Hello, %~1 and %~2
exit /b 0

:add
setlocal
set /a R=%~1 + %~2
endlocal & set "%~3=%R%"
exit /b 0

:need
if exist "%~1" (exit /b 0) else (exit /b 1)`,
          try: R`احفظه sub.bat وشغّله في فولدر من غير package.json ومرة في فولدر فيه. وبعدين امسح [[exit /b 0]] اللي في السطر السابع وشغّل تاني.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** ملف فيه [[call :hi]] و [[echo main done]] وبعدهم على طول [[:hi]] و [[echo hello from :hi]] و [[exit /b]]. كام مرة [[hello]] هتتطبع؟`, done: R`مرتين: [[hello from :hi]] ثم [[main done]] ثم [[hello from :hi]] تاني، لأن الـ label مجرد علامة والملف بيكمّل يقرا لتحت. [[exit /b]] قبل أول label بيحل المشكلة.`, sol: R`~~~batch c1.bat
@echo off
call :hi
echo main done
:hi
echo hello from :hi
exit /b
~~~

~~~text الناتج
hello from :hi
main done
hello from :hi
~~~

- [[call :hi]] نفّذ الـ label ورجع بـ [[exit /b]]، فاتطبع [[main done]].
- بعدها الملف **كمّل لتحت**: الـ label مجرد علامة، مش حدود دالة. فدخل [[:hi]] تاني.
- **التصليح:** [[exit /b]] بعد [[echo main done]]، قبل أول label. كل سكربت فيه دوال: الجزء الرئيسي، ثم [[exit /b]]، ثم الدوال.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[:max]] بتاخد رقمين واسم متغير ترجّع فيه الأكبر: [[call :max 7 42 M]]، وجواها [[if %1 gtr %2 (set "%3=%1") else (set "%3=%2")]].`, done: R`[[echo max=%M%]] طبع [[max=42]]، و [[call :max 9 -3 M]] طبع [[9]]. الدالة مبتعرفش اسم المتغير، انت اللي بتديهولها.`, sol: R`~~~batch c2.bat
@echo off
call :max 7 42 M
echo max=%M%
call :max 9 -3 M
echo max=%M%
exit /b
:max
if %1 gtr %2 (set "%3=%1") else (set "%3=%2")
exit /b
~~~

~~~text الناتج
max=42
max=9
~~~

- [[set "%3=%1"]]: [[%3]] = [[M]]، فالسطر بقى [[set "M=42"]]. الدالة بتكتب في المتغير اللي انت سمّيته.
- مفيش [[setlocal]] في الدالة دي، فالمتغير بيعدّي على طول. لو حطيت [[setlocal]] لازم [[endlocal & set]] (درس setlocal / endlocal).
- [[if %1 gtr %2]] مقارنة أرقام، و [[-3]] اتقرت سالب صح.` },
            { lvl: 'تطبيق', t: R`**مسألة:** [[:strlen]] بتحسب طول نص: بتشيل أول حرف بـ [[!s:~1!]] وتعدّ لحد ما [[s]] تبقى فاضية ([[if defined s]])، وترجّع العدد بـ [[endlocal & set "%2=%n%"]].`, done: R`[[call :strlen "hello world" L]] طبع [[len=11]] (المسافة بتتعد)، والنص الفاضي [[len=0]].`, sol: R`~~~batch c3.bat
@echo off
call :strlen "hello world" L
echo len=%L%
call :strlen "" L
echo len=%L%
exit /b
:strlen
setlocal enabledelayedexpansion
set "s=%~1"
set n=0
:strlen_loop
if defined s (set "s=!s:~1!" & set /a n+=1 & goto strlen_loop)
endlocal & set "%2=%n%"
exit /b
~~~

~~~text الناتج
len=11
len=0
~~~

- [[set "s=!s:~1!"]]: شيل أول حرف. [[if defined s]]: لسه فيه حروف؟ عدّ ولف.
- المسافة حرف زي أي حرف، فـ [[hello world]] = 11.
- النص الفاضي: [[s]] مش defined من الأول، فـ [[n]] فضل 0.
- **[[endlocal & set "%2=%n%"]]:** [[%n%]] اتفك قبل [[endlocal]] (نفس فكرة درس setlocal)، فالقيمة عدّت للي نادى.
- **حدود:** حرف حرف بطيء على نص طويل (ألف حرف = ألف لفة بـ [[goto]]). لنصوص كبيرة فيه طرق بتقسّم على ٢ كل مرة.` },
            { lvl: 'تحدي', t: R`**مسألة:** [[:fact]] بتنادي نفسها (recursion): لو [[%1 leq 1]] ترجّع 1، وإلا تنادي [[:fact]] على [[%1-1]] وتضرب. احسب 10! و 12! و 13!.`, done: R`[[10! = 3628800]] و [[12! = 479001600]] صح، بس [[13! = 1932053504]] غلط (الصح 6227020800): [[set /a]] أرقامه 32-bit، فـ 13! فاض ولفّ من غير أي error.`, sol: R`~~~batch c4.bat
@echo off
for %%n in (10 12 13) do call :fact %%n R & call echo %%n! = %%R%%
exit /b
:fact
setlocal
if %1 leq 1 (endlocal & set "%2=1" & exit /b)
set /a m=%1-1
call :fact %m% sub
set /a r=%1*sub
endlocal & set "%2=%r%"
exit /b
~~~

~~~text الناتج
10! = 3628800
12! = 479001600
13! = 1932053504
~~~

- [[:fact]] بتنادي نفسها على [[%1-1]] لحد 1، وكل مستوى ليه [[setlocal]] خاص (المتغيرات [[m]] و [[r]] مبتتلخبطش بين المستويات).
- 10! و 12! صح.
- **13! غلط:** الصح 6,227,020,800، وده أكبر من أقصى رقم في [[set /a]] (2,147,483,647 = ٢ أُس ٣١ ناقص ١). الرقم «لفّ» من غير ولا رسالة خطأ. 6227020800 − 2×4294967296 = 1932053504، وده اللي طلع بالظبط.
- الحد اللي ظهر هنا الـ overflow، قبل ما العمق (١٣ نداء) يبقى مشكلة.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[:assert_eq got want name]] بتطبع [[PASS name]] أو [[FAIL name: got [..] want [..]]] وبتزوّد [[fails]]، والسكربت يخرج بـ [[exit /b %fails%]]. اختبر بيها [[:max]] و [[:fact 13]] مقابل 6227020800.`, done: R`طلع [[PASS max]] و [[FAIL 13 factorial: got [1932053504] want [6227020800]]] و [[fails=1]] والكود 1: الاختبار مسك الـ overflow اللي محدش كان هيلاحظه.`, sol: R`~~~batch c5.bat
@echo off
setlocal
set fails=0
call :max 7 42 M
call :assert_eq "%M%" "42" max
call :fact 13 F
call :assert_eq "%F%" "6227020800" "13 factorial"
echo fails=%fails%
exit /b %fails%

:assert_eq
if "%~1"=="%~2" (echo PASS %~3) else (echo FAIL %~3: got [%~1] want [%~2]& set /a fails+=1)
exit /b 0

:max
if %1 gtr %2 (set "%3=%1") else (set "%3=%2")
exit /b

:fact
setlocal
if %1 leq 1 (endlocal & set "%2=1" & exit /b)
set /a m=%1-1
call :fact %m% sub
set /a r=%1*sub
endlocal & set "%2=%r%"
exit /b
~~~

~~~text الناتج
PASS max
FAIL 13 factorial: got [1932053504] want [6227020800]
fails=1
(exit 1)
~~~

- [[:assert_eq]] بتقارن نصوص ([[==]])، فمش بتتأثر بحدود [[set /a]]. المتوقع مكتوب كنص.
- [[set /a fails+=1]] من غير [[setlocal]] جوه الدالة، فالعدّاد بيعدّي.
- [[exit /b %fails%]]: الكود = عدد الفشل، فـ CI يعرف.
- الاختبار مسك الـ overflow اللي مكانش هيبان أبدًا لو بصّيت على الرقم بس (شكله رقم عادي).` },
          ],
          flag: "script",
          deep: {
            why: "سكربت batch طويل بيتكرر فيه نفس الكلام: «اطبع رسالة ملونة»، «اعمل باك أب لفولدر»، «افحص إن البرنامج موجود». من غير subroutines هتنسخ نفس الـ ٥ سطور في كل مكان، أو تلف بـ goto وترجع بـ goto وتتوه.",
            how: R`[[call :label args]]: CMD بيحفظ مكانه، وينط للـ label، ويشغّل لحد [[exit /b]] أو [[goto :eof]] أو آخر الملف، وبعدين يرجع.

الـ arguments جوه: [[%1]] لـ [[%9]]، و [[%*]] كلهم، و [[shift]] بيزحلقهم. و [[%0]] بيبقى [[:greet]] نفسه. ومتغيرات السكربت العادية (زي [[%NAME%]]) شايفاها عادي، لأن مفيش scope غير لو عملت setlocal.

الرجوع:
رقم: [[exit /b N]]، وبعد الـ call [[if errorlevel 1]] أو [[%errorlevel%]].
قيمة: اسم متغير كـ argument، وجوه [[set "%~3=value"]]. مع setlocal لازم [[endlocal & set ...]] في نفس السطر.

[[call]] كمان بيشغّل ملف bat تاني وبيرجع (من غيره مش بيرجع، درس if و errorlevel)، و [[call :label]] بيشغّل جزء من نفس الملف. ممكن كمان [[call other.bat :label]]؟ لأ، call على ملف تاني بيبدأ من أوله.

[[%~1]] بيشيل علامات التنصيص اللي حوالين الـ argument، فتقدر تحطها انت بنفسك في المكان اللي محتاجها: [[if exist "%~1"]]. لو استخدمت [["%1"]] والـ argument أصلًا فيه علامات تنصيص هيبقى [[""Ahmed Ali""]] ويبوظ.

وفيه حيلة: [[call echo %%VAR%%]] بتخلي CMD يفك المتغير مرتين، بتتشاف في أكواد قديمة بدل delayed expansion.`,
            when: "أي حاجة بتتكرر في السكربت أكتر من مرة، أو جزء عايز تديله اسم واضح (log، check، backup).",
            mistakes: R`نسيان [[exit /b]] قبل أول label. أو [[call greet]] من غير [[:]]. أو [[goto :greet]] بدل call فمش بيرجع. أو [[set %3=%R%]] من غير علامات تنصيص والقيمة فيها رموز.`
          },
          teach: R`## الفكرة

الملف فيه جزء أساسي فوق، وتحت [[exit /b 0]] تلات «subroutines»: كل واحدة label وتحته كام سطر. [[call :name]] بيروح للـ label، ينفّذ لحد [[exit /b]]، ويرجع للسطر اللي بعد الـ call. اتجرب على ويندوز 11، مرة في فولدر من غير package.json ومرة فيه.

---

## ١. نادي بـ arguments

~~~cmd
call :greet Sara "Ahmed Ali"
...
:greet
echo Hello, %~1 and %~2
exit /b 0
~~~

- [[:]] في [[call :greet]] لازمة: معناها «label في نفس الملف». من غيرها CMD دوّر على برنامج اسمه greet:

~~~text الناتج: call greet Sara (اتشغّل فعلًا)
'greet' is not recognized as an internal or external command,
operable program or batch file.
~~~

- الكلام بعد الاسم بيبقى arguments **للـ subroutine**: جواها [[%1]] = Sara و [[%2]] = [["Ahmed Ali"]].
- [[%~2]] بيشيل علامات التنصيص.
- [[exit /b 0]] ارجع للي ناداك برقم 0.

~~~text الناتج (اتشغّل فعلًا)
Hello, Sara and Ahmed Ali
~~~

---

## ٢. ترجّع قيمة: [[:add]]

batch مفيهوش [[return value]]، فالحيلة إنك تبعت **اسم** المتغير اللي النتيجة تتحط فيه:

~~~cmd
call :add 7 5 SUM
echo 7 + 5 = %SUM%
...
:add
setlocal
set /a R=%~1 + %~2
endlocal & set "%~3=%R%"
exit /b 0
~~~

جوه [[:add]]: [[%~1]] = 7، [[%~2]] = 5، [[%~3]] = [[SUM]].

| السطر | اللي بيحصل |
|---|---|
| [[setlocal]] | منطقة مؤقتة، عشان R متطلعش بره |
| [[set /a R=7 + 5]] | R = 12 |
| [[endlocal & set "%~3=%R%"]] | CMD بيبدّل السطر كله الأول، فيبقى [[endlocal & set "SUM=12"]]، وبعدين ينفّذ: يقفل المنطقة (R يختفي) ويعمل SUM |

~~~text الناتج (اتشغّل فعلًا)
7 + 5 = 12
~~~

---

## ٣. ترجّع نجح ولا فشل: [[:need]]

~~~cmd
call :need package.json
if errorlevel 1 echo package.json is missing
...
:need
if exist "%~1" (exit /b 0) else (exit /b 1)
~~~

[[exit /b 1]] بيخلّي errorlevel = 1 بعد الـ call، و [[if errorlevel 1]] بيقراه. في الفولدر الفاضي:

~~~text الناتج (اتشغّل فعلًا)
package.json is missing
~~~

وفي فولدر فيه package.json السطر ده مظهرش.

---

## ٤. ليه [[exit /b 0]] قبل الـ subroutines؟

CMD بينفّذ الملف من فوق لتحت، والـ labels مجرد علامات. مسحت السطر ده:

~~~text الناتج (اتشغّل فعلًا)
Hello, Sara and Ahmed Ali
7 + 5 = 12
package.json is missing
Hello,  and
~~~

بعد آخر سطر في الجزء الأساسي، التنفيذ كمّل ودخل [[:greet]] من غير arguments، فطبع [[Hello,  and]]. وبعدين [[exit /b 0]] بتاع greet خرّج من السكربت كله، لأن مفيش call يرجعله.

---

## الخلاصة

| الكتابة | معناها |
|---|---|
| [[call :name a b]] | روح لـ [[:name]] وابعت a و b، وارجع لما تخلص |
| [[%1]] و [[%~1]] جوه | arguments الـ subroutine نفسها |
| [[exit /b N]] | ارجع برقم N (يبقى errorlevel) |
| [[endlocal & set "%~3=%R%"]] | ارجع قيمة في متغير اسمه اتبعت |
| [[exit /b 0]] قبل أول label | عشان الجزء الأساسي ميقعش في الـ subroutines |`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[call :greet]] بينط للـ label [[:greet]] اللي تحت كأنه دالة وبيرجع يكمّل من السطر اللي بعده لما تعمل [[exit /b]]. والكلام اللي بعده arguments: [[Sara]] في [[%1]]، و [[\"Ahmed Ali\"]] في [[%2]]، والتنصيص لازم عشان من غيره [[Ahmed]] و [[Ali]] كانوا هيبقوا argumentين.",
            "بينادي [[:add]] بتلات arguments: الرقمين، واسم المتغير [[SUM]] اللي عايز النتيجة تتحط فيه. الـ subroutine في batch مش بترجّع قيمة زي دالة، فبنبعتلها اسم المتغير وهي تعمله.",
            "بيطبع [[7 + 5 = 12]]: [[:add]] عملت المتغير SUM بالنتيجة قبل ما ترجع. ده مشتغلش غير عشان SUM اتعمل في سطر قبله، مش جوه نفس البلوك.",
            "بينادي [[:need]] على [[package.json]]، وهي بتفحص الملف موجود ولا لأ وبترجّع النتيجة في [[errorlevel]]: 0 لو موجود و 1 لو ناقص.",
            "[[if errorlevel 1]] معناها «الـ errorlevel ١ أو أكتر»، يعني [[:need]] رجّعت 1، فبيطبع إن الملف ناقص. وده نفس الأسلوب اللي أوامر CMD نفسها بتبلّغ بيه بالنجاح والفشل.",
            "بيخرج من السكربت بنجاح هنا. لازم السطر ده: الـ labels مش بتوقّف التنفيذ، فمن غيره CMD هيكمّل لتحت ويدخل [[:greet]] و [[:add]] و [[:need]] تاني من غير arguments.",
            "label اسمه [[greet]]: بداية الـ subroutine. [[call :greet]] بينط هنا، و [[%1]] و [[%2]] جوه بيبقوا الـ arguments اللي اتبعتت مع الـ call مش بتوع السكربت.",
            "[[%~1]] و [[%~2]] الـ arguments من غير علامات التنصيص، فبيطبع [[Hello, Sara and Ahmed Ali]]. لو كتبت [[%2]] من غير [[~]] هيطلع [[\"Ahmed Ali\"]] بالتنصيص.",
            "بيرجع للسطر اللي بعد [[call :greet]] برقم [[0]]. [[exit /b]] جوه subroutine متنادية بـ call بيخرج منها هي بس، مش من السكربت كله.",
            "label اسمه [[add]]: بداية الـ subroutine بتاعة الجمع.",
            "بيفتح منطقة مؤقتة عشان المتغير R اللي هنستخدمه في الحسبة يتمسح لما الـ subroutine تخلص ومتسيبش متغيرات زيادة في السكربت.",
            "[[set /a]] بيجمع الـ argument الأول والتاني ([[7 + 5]]) ويحط [[12]] في R. الـ [[~]] بتشيل أي تنصيص لو حد بعت الرقم بين علامات تنصيص.",
            "CMD بيبدّل [[%~3]] بـ [[SUM]] و [[%R%]] بـ [[12]] وقت قراية السطر كله، فالسطر يبقى [[endlocal & set \"SUM=12\"]]. [[endlocal]] بتمسح R، وبعدها [[set]] بيعمل SUM بالقيمة اللي اتحفظت، فالنتيجة تعدّي لبرّه المنطقة.",
            "بيرجع للسطر اللي بعد [[call :add]] برقم [[0]].",
            "label اسمه [[need]]: بداية الـ subroutine اللي بتفحص ملف موجود ولا لأ.",
            "[[if exist \"%~1\"]] بيفحص الملف اللي اسمه اتبعت، والتنصيص عشان لو الاسم فيه مسافة. لو موجود بترجع [[0]] ولو لأ [[1]]، والرقم ده اللي [[if errorlevel 1]] فوق بيقراه. ولازم [[) else (]] في نفس السطر."
          ],
          sol: R`جربته على ويندوز 11: [[Hello, Sara and Ahmed Ali]] (من غير علامات التنصيص)، و [[7 + 5 = 12]]، و [[package.json is missing]] في الفولدر اللي مفيهوش، وفي اللي فيه السطر ده مش بيظهر.

لما مسحت [[exit /b 0]] بتاع السطر السابع: بعد [[package.json is missing]] الكود كمّل لتحت ودخل [[:greet]] من غير arguments فطبع [[Hello,  and]]، وبعدين [[exit /b 0]] اللي جوه greet خرّج من السكربت كله، لأن مفيش call يرجعله. في سكربت أطول ممكن الكود يكمّل يدخل subroutines تانية ويعمل حاجات ملهاش لازمة، وده اللي الـ exit بيمنعه.`
        },
        {
          cmd: "%~dp0 و %~nx1",
          ref: [{ t: "Microsoft Learn: call", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/call" }, { t: "Microsoft Learn: for", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/for" }],
          title: "فولدر السكربت، وتفكيك أي مسار لأجزاء",
          desc: R`[[%0]] هو السكربت نفسه زي ما اتشغّل، و [[%1]] لـ [[%9]] الـ arguments، و [[%*]] كلهم مرة واحدة. وبين [[%]] والرقم تقدر تحط [[~]] وحروف تاخد جزء معين من المسار: [[%~1]] من غير علامات التنصيص، و [[%~f1]] المسار الكامل، و [[%~d1]] الدرايف (C:)، و [[%~p1]] الفولدرات من غير الدرايف، و [[%~n1]] الاسم من غير امتداد، و [[%~x1]] الامتداد، و [[%~z1]] الحجم بالبايت، و [[%~t1]] تاريخ آخر تعديل. والحروف بتتجمع: [[%~nx1]] الاسم بالامتداد، و [[%~dp1]] الدرايف والفولدر.

أشهر واحد [[%~dp0]]: الدرايف والفولدر بتاع السكربت نفسه، وبيخلص بـ [[\]]. فـ [[cd /d "%~dp0"]] في أول السكربت بيخلّيه يشتغل من فولدره مهما اتشغّل منين (دبل كليك، اختصار، Task Scheduler)، و [["%~dp0config.ini"]] ملف جنب السكربت. ده المقابل لـ [[$PSScriptRoot]] في PowerShell و [[dirname "$0"]] في bash.

و [[shift]] بيزحلق الـ arguments: [[%2]] يبقى [[%1]]، مفيد للف عليهم. وحاجة حلوة: لو سحبت ملف ورميته على ملف bat في Explorer، مساره بيوصل [[%1]]، فتعمل أداة بالسحب والإفلات.`,
          example: R`@echo off
echo Script: %~nx0
echo Script folder: %~dp0
echo All args: %*
echo Arg1 raw: %1
echo Arg1 no quotes: %~1
echo Full path: %~f1
echo Drive: %~d1  Path: %~p1
echo Name: %~n1  Ext: %~x1
echo Size: %~z1 bytes  Modified: %~t1
shift
echo After shift, arg1 is: %1`,
          try: R`احفظه info.bat وشغّله بـ [[info.bat "C:\My Files\report.pdf" second]] (حط مسار ملف موجود عندك). وبعدين اسحب أي ملف من Explorer وارميه على info.bat (ضيف [[pause]] في الآخر الأول).`,
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** سكربت في [[C:\Users\ali\scripts dir]] بيطبع [[%~dp0]] و [[%cd%]]، وشغّله من فولدر تاني اسمه [[work]] بالمسار الكامل.`, done: R`[[dp0=[C:\Users\ali\scripts dir\]]] (فولدر السكربت وفي آخره [[\]]) و [[cd=[C:\Users\ali\work]]] (المكان اللي انت فيه). أي ملف جنب السكربت توصله بـ [[%~dp0]] مش بالاسم لوحده.`, sol: R`~~~batch scripts dir\where.bat
@echo off
echo dp0=[%~dp0]
echo cd=[%cd%]
~~~

~~~text الناتج (التشغيل من فولدر work بالمسار الكامل للسكربت)
dp0=[C:\scratch\u14\scripts dir\]
cd=[C:\scratch\u14\work]
~~~

- [[%~dp0]] = درايف ([[d]]) وفولدر ([[p]]) الـ argument رقم صفر، اللي هو السكربت نفسه. وفي آخره [[\]] دايمًا، فتكتب [["%~dp0config.txt"]] من غير [[\]] زيادة.
- [[%cd%]] = الفولدر اللي النافذة فيه دلوقتي.
- الاتنين بيتساووا بس لو شغّلت السكربت من فولدره.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[mods.bat archive.tar.gz]] بيطبع [[%~n1]] و [[%~x1]] و [[%~nx1]]. الامتداد هيبقى [[.tar.gz]]؟`, done: R`[[n1=[archive.tar]]] و [[x1=[.gz]]] و [[nx1=[archive.tar.gz]]]: [[%~x]] بياخد بعد آخر نقطة بس.`, sol: R`~~~batch mods.bat
@echo off
echo n1=[%~n1] x1=[%~x1] nx1=[%~nx1]
echo path2=[%~$PATH:2]
~~~

~~~text الناتج: mods.bat archive.tar.gz where.exe
n1=[archive.tar] x1=[.gz] nx1=[archive.tar.gz]
path2=[C:\Windows\System32\where.exe]
~~~

[[%~x1]] = من **آخر** نقطة: [[.gz]]. و [[%~n1]] = كل اللي قبلها: [[archive.tar]]. لو سكربتك بيفرز حسب الامتداد، [[backup.tar.gz]] هيتحط مع [[.gz]] مش [[.tar.gz]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** نفس السكربت (في فولدر فيه مسافة) فيه [[copy %~dp0config.txt .]]. شغّله واقرا الرسالة، وصلّحه.`, done: R`طلع [[The system cannot find the file specified.]] و errorlevel [[1]]: المسار اتقطع عند المسافة. [[copy "%~dp0config.txt" .]] طبع [[1 file(s) copied.]] بـ errorlevel [[0]].`, sol: R`~~~batch scripts dir\cfgcopy.bat
@echo off
copy %~dp0config.txt .
echo errorlevel=%errorlevel%
~~~

~~~text الناتج (من فولدر work)
The system cannot find the file specified.
errorlevel=1
~~~

[[%~dp0config.txt]] بقى [[C:\...\scripts dir\config.txt]] من غير تنصيص، و [[copy]] شافه اتنين: [[C:\...\scripts]] و [[dir\config.txt]].

~~~batch scripts dir\cfgcopy2.bat
@echo off
copy "%~dp0config.txt" .
echo errorlevel=%errorlevel%
~~~

~~~text الناتج
        1 file(s) copied.
errorlevel=0
~~~

القاعدة: [[%~dp0]] دايمًا جوه تنصيص مع اسم الملف: [["%~dp0config.txt"]]. انت مش عارف اليوزر هيحط السكربت فين (Desktop في حساب اسمه فيه مسافة، أو [[Program Files]]).` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[for /?]] (جزء الـ modifiers) لاقي الـ modifier اللي بيدوّر على اسم برنامج في [[PATH]] ويرجّع مساره الكامل، وجرّبه على [[where.exe]].`, done: R`[[%~$PATH:1]]، و [[mods.bat x where.exe]] مع [[echo [%~$PATH:2]]] طبع [[[C:\Windows\System32\where.exe]]]. ولو البرنامج مش موجود بيرجّع فاضي، فتقدر تكتب [[if "%~$PATH:1"=="" echo not installed]].`, sol: R`من [[for /?]]:

~~~text
    %~$PATH:I   - searches the directories listed in the PATH
                   environment variable and expands %I to the
                   fully qualified name of the first one found.
                   If the environment variable name is not
                   defined or the file is not found by the
                   search, then this modifier expands to the
                   empty string
~~~

~~~text الناتج: mods.bat archive.tar.gz where.exe  ثم  mods.bat x nosuchtool.exe
path2=[C:\Windows\System32\where.exe]
path2=[]
~~~

- [[%~$PATH:2]] بيدوّر على الـ argument التاني في فولدرات الـ PATH بالترتيب، ويرجّع أول مسار كامل.
- مش موجود = فاضي، فـ [[if "%~$PATH:1"=="" (echo git not installed& exit /b 1)]] أول سطر في سكربت محتاج أداة.
- **لازم الاسم بالامتداد:** [[mods.bat x where]] (من غير [[.exe]]) طبع [[path2=[] ]] (فاضي)، مع إن [[where.exe]] موجود. المعدّل ده بيدوّر على الاسم زي ما هو، ومبيجرّبش الامتدادات اللي في [[PATHEXT]] زي ما [[where]] بيعمل. لو مش متأكد من الامتداد، استخدم [[where git >nul 2>&1 || echo not installed]].` },
            { lvl: 'تحدي', t: R`**ابني:** [[dropinfo.bat]] لـ drag and drop: بيلف على كل الملفات اللي اترمت عليه بـ [[shift]] و [[goto]]، ويطبع لكل واحد [[%~nx1]] و [[%~z1]] بايت، وفي الآخر [[pause]].`, done: R`رميت ٣ ملفات من Explorer مرة واحدة، والنافذة طبعت ٣ سطور فيها الاسم والحجم ووقفت على [[pause]]. وملف اسمه فيه مسافة جه كامل في سطر واحد.`, sol: R`~~~batch dropinfo.bat
@echo off
:next
if "%~1"=="" goto end
echo %~nx1  %~z1 bytes
shift
goto next
:end
pause
~~~

~~~text الناتج (نفس الأسامي اللي Explorer بيبعتها لما ترمي ملفات على السكربت)
> dropinfo.bat afile.txt "my file.txt" sales.csv < nul
afile.txt  3 bytes
my file.txt  5 bytes
sales.csv  70 bytes
Press any key to continue . . .
~~~

- لما ترمي ملفات على [[.bat]] في Explorer، ويندوز بيشغّله وكل ملف argument بمساره الكامل، واللي فيه مسافة بين تنصيص. ده نفس اللي اتجرّب هنا من سطر الأوامر.
- [[%~nx1]] = الاسم والامتداد من غير الفولدر، و [[%~z1]] = الحجم.
- [[shift]] و [[goto next]] لحد ما [[%~1]] يفضى، فبيشتغل مع أي عدد ملفات.
- [[pause]] عشان نافذة الـ drag and drop بتتقفل أول ما يخلص.

(الرمي الفعلي من Explorer متجرّبش. اتجرّب بنفس الـ arguments من CMD.)` },
          ],
          flag: "script",
          deep: {
            why: R`السكربت شغال وانت جوه فولدره، وبيبوظ لما تشغّله بدبل كليك من اختصار على الديسكتوب أو من Task Scheduler، لأن المسارات النسبية بقت بتتحسب من مكان تاني. وكمان أي سكربت بياخد ملف محتاج اسمه من غير امتداد (عشان يعمل report.zip من report.pdf) أو فولدره.`,
            how: R`الـ modifiers كلها: [[~]] شيل علامات التنصيص، و [[f]] مسار كامل، و [[d]] درايف، و [[p]] مسار الفولدر، و [[n]] اسم، و [[x]] امتداد، و [[s]] المسار بالأسامي القصيرة القديمة، و [[a]] الـ attributes، و [[t]] التاريخ، و [[z]] الحجم. وكمان [[%~$PATH:1]] بيدوّر على الـ argument في الـ PATH ويرجع مساره الكامل (زي which).

بتشتغل على [[%0]] لـ [[%9]] وعلى متغيرات for ([[%%~nxf]])، بس مش على المتغيرات العادية: [[%~nNAME%]] مش هتشتغل. لو عندك مسار في متغير، عدّيه في for أو call :label عشان تفككه.

[[%~f1]] و [[%~d1]] وأخواتهم بيحسبوا المسار حتى لو الملف مش موجود. لكن [[%~z1]] و [[%~t1]] محتاجين الملف يبقى موجود، وإلا بيرجعوا فاضي.

[[%~dp0]] دايمًا بيخلص بـ [[\]]، فمتحطش [[\]] تاني: [["%~dp0data"]] مش [["%~dp0\data"]] (التانية بتشتغل بس شكلها وحش). وحطه دايمًا بين علامات تنصيص لأن المسار ممكن يبقى فيه مسافات.

[[%*]] مش بيتأثر بـ [[shift]]. و [[shift /2]] بيزحلق من التاني بس.

[[%~t1]] شكل التاريخ بيتبع إعدادات اللغة، زي [[%date%]] (درس backup-date.bat).`,
            when: "أول سطر بعد @echo off في أي سكربت بيستخدم ملفات جنبه. وأي سكربت بياخد ملف أو بيتسحب عليه ملف.",
            mistakes: R`[[cd "%~dp0"]] من غير [[/d]] فمش بيغيّر الدرايف لو السكربت على D. أو [[%~dp0]] من غير علامات تنصيص والمسار فيه مسافات. أو [["%1"]] لما الـ argument فيه علامات تنصيص أصلًا (استخدم [["%~1"]]). أو تحاول [[%~n]] على متغير عادي.`
          },
          teach: R`## الفكرة

السكربت بيطبع كل جزء من مسار الملف اللي بعتهوله، وفولدر السكربت نفسه. الفكرة كلها في **الـ modifiers**: حروف بتتحط بين [[%~]] والرقم وبتقول «هات الجزء ده بس». اتجرب على ويندوز 11، والسكربت في فولدر اسمه فيه مسافة ([[scripts dir]])، واتشغّل من فولدر تاني:

~~~cmd
info.bat "C:\lab\My Files\report.pdf" second
~~~

([[report.pdf]] ملف تجربة حجمه 6 بايت، والمسار هنا متختصر لـ [[C:\lab]].)

---

## ١. السكربت نفسه: [[%~nx0]] و [[%~dp0]]

[[%0]] = السكربت زي ما اتشغّل.

| الكتابة | الحروف | الناتج |
|---|---|---|
| [[%~nx0]] | **n**ame + e**x**tension | [[info.bat]] |
| [[%~dp0]] | **d**rive + **p**ath | [[C:\lab\scripts dir\]] |

[[%~dp0]] بيخلص دايمًا بـ [[\]]، فملف جنب السكربت يتكتب [["%~dp0config.ini"]] من غير [[\]] زيادة، وبين علامات تنصيص عشان المسافات.

---

## ٢. الـ arguments: [[%*]] و [[%1]] و [[%~1]]

~~~text الناتج (اتشغّل فعلًا)
All args: "C:\lab\My Files\report.pdf" second
Arg1 raw: "C:\lab\My Files\report.pdf"
Arg1 no quotes: C:\lab\My Files\report.pdf
~~~

- [[%*]]: كل الـ arguments زي ما اتكتبت.
- [[%1]]: الأول **بعلامات التنصيص** اللي اتكتبت.
- [[%~1]]: الـ [[~]] لوحدها بتشيل علامات التنصيص.

---

## ٣. تفكيك المسار

~~~text الناتج (اتشغّل فعلًا)
Full path: C:\lab\My Files\report.pdf
Drive: C:  Path: \lab\My Files\
Name: report  Ext: .pdf
Size: 6 bytes  Modified: 12/23/2026 11:28 AM
~~~

| الكتابة | الحرف من | الناتج |
|---|---|---|
| [[%~f1]] | full path | المسار الكامل |
| [[%~d1]] | drive | [[C:]] |
| [[%~p1]] | path | الفولدرات من غير الدرايف، وبتخلص بـ [[\]] |
| [[%~n1]] | name | [[report]] |
| [[%~x1]] | extension | [[.pdf]] بالنقطة |
| [[%~z1]] | size (z) | الحجم بالبايت |
| [[%~t1]] | time | تاريخ آخر تعديل، بشكل إعدادات ويندوز |

والحروف بتتجمع: [[%~nx1]] = [[report.pdf]]، و [[%~dp1]] = [[C:\lab\My Files\]].

### ملف مش موجود

[[info.bat nothere.txt]] وأنا واقف في فولدر اسمه [[t12]]:

~~~text الناتج (السطور المهمة، اتشغّل فعلًا)
Full path: C:\lab\t12\nothere.txt
Name: nothere  Ext: .txt
Size:  bytes  Modified:
~~~

[[f]] و [[d]] و [[p]] و [[n]] و [[x]] مجرد حساب على النص، فبيشتغلوا حتى لو الملف مش موجود (المسار اتحسب من الفولدر الحالي). أما [[z]] و [[t]] محتاجين يقروا الملف، فطلعوا فاضيين.

### اتنين كمان: الـ attributes والدوَران في PATH

اتجربوا في ملف [[mod.bat]] فيه subroutines بتاخد الاسم كـ [[%1]]، على ملف [[ro.txt]] معمول [[attrib +r]]:

~~~bat mod.bat (الأجزاء المهمة)
echo %~1 attrs=[%~a1] time=[%~t1] size=[%~z1]
set "A=%~a1"
if "%A:~1,1%"=="r" echo   %~1 is read-only
echo %~1 -^> [%~$PATH:1]
echo %~1 folder -^> [%~dp$PATH:1]
~~~

~~~text الناتج (اتشغّل فعلًا)
ro.txt attrs=[-ra--------] time=[12/23/2026 12:56 PM] size=[3]
  ro.txt is read-only
mod.bat attrs=[--a--------] time=[12/23/2026 12:56 PM] size=[391]
where.exe -> [C:\Windows\System32\where.exe]
nothere.exe -> []
git.exe folder -> [C:\Program Files\Git\cmd\]
~~~

| الكتابة | بيرجّع إيه | ملاحظة |
|---|---|---|
| [[%~a1]] | الـ attributes كـ 11 خانة: [[d]] فولدر، [[r]] read-only، [[a]] archive، [[h]] مخفي، [[s]] system... و [[-]] للخانة الفاضية | الخانة التانية هي [[r]]، فـ [[%A:~1,1%]] (حرف واحد من مكان 1) بيقولك الملف read-only ولا لأ. وأول خانة [[d]] = فولدر: أسهل طريقة تفرّق ملف من فولدر |
| [[%~$PATH:1]] | المسار الكامل لأول ملف بالاسم ده في فولدرات [[PATH]] | زي [[where]] بس جوه متغير، ولو مش موجود بيرجّع **فاضي** من غير خطأ: [[if "%~$PATH:1"=="" echo not installed]]. لازم الاسم بالامتداد ([[where.exe]] مش [[where]]) |
| [[%~dp$PATH:1]] | الفولدر بس | الحروف بتتجمع مع [[$PATH:]] زي أي modifier |

---

## ٤. [[shift]]

~~~cmd
shift
echo After shift, arg1 is: %1
~~~

[[shift]] بيزحلق الـ arguments خطوة: التاني يبقى [[%1]]، والتالت [[%2]].

~~~text الناتج (اتشغّل فعلًا)
After shift, arg1 is: second
~~~

و [[%*]] مش بيتأثر بيه. جربت سكربت صغير بيطبع [[%*]] و [[%1]] قبل shift وبعده، بـ [[a b c]]:

~~~text الناتج (اتشغّل فعلًا)
all=[a b c] one=[a]
all=[a b c] one=[b]
~~~

### [[shift /n]]: ابدأ الزحلقة من argument معيّن

[[shift /2]] بيسيب [[%1]] زي ما هو ويزحلق من [[%2]] وطالع. جربته في subroutine اتنادت بـ [[call :sh one two three four]]:

~~~bat
:sh
shift /2
echo 1=%1 2=%2 3=%3
exit /b
~~~

~~~text الناتج (اتشغّل فعلًا)
1=one 2=three 3=four
~~~

[[two]] اختفت و [[one]] فضلت مكانها. ده مفيد لما أول argument «أمر» ([[deploy]] أو [[build]]) والباقي لستة ملفات بتلف عليها بـ [[shift]]. الرقم من 0 لـ 8، وبيشتغل بس لو امتدادات CMD شغالة (الافتراضي؛ شوف [[cmd /e]] في درس «رموز CMD»).

---

## الخلاصة

| الكتابة | مثال |
|---|---|
| [[%~dp0]] | فولدر السكربت: [[cd /d "%~dp0"]] في أوله |
| [[%~1]] | الـ argument من غير تنصيص |
| [[%~nx1]] | اسم الملف بالامتداد |
| [[%~n1]] | الاسم من غير امتداد |
| [[%~z1]] / [[%~t1]] | الحجم / التاريخ (الملف لازم يكون موجود) |
| [[shift]] | زحلق الـ arguments |

والـ modifiers دي بتشتغل على [[%0]] لـ [[%9]] ومتغيرات for ([[%%~nxf]]) بس، مش على متغير عادي زي [[%NAME%]].`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[%0]] هو السكربت نفسه، و [[~nx]] بتاخد منه الاسم ([[n]]) والامتداد ([[x]]) بس من غير الفولدر، فبيطبع زي [[Script: info.bat]]. مفيد في رسايل الاستخدام: [[Usage: info.bat file]] تفضل صح حتى لو حد غيّر اسم الملف.",
            "[[~dp]] بتاخد الدرايف ([[d]]) والمسار ([[p]]) بتاع السكربت، يعني الفولدر اللي الملف محفوظ فيه، وبيخلص بـ [[\\]] فتلزق عليه اسم ملف على طول: [[%~dp0config.txt]]. بيفضل صح مهما شغّلت السكربت منين.",
            "[[%*]] كل الـ arguments في سطر واحد زي ما اتكتبت بالظبط، بعلامات التنصيص. مفيد لما عايز تبعتهم كلهم لأمر تاني زي ما هم: [[node app.js %*]].",
            "[[%1]] أول argument زي ما اتكتب، فلو كتبت [[info.bat \"my notes.txt\"]] هيطبع [[\"my notes.txt\"]] بالتنصيص. التنصيص ده هو اللي خلّى الاسم اللي فيه مسافة يبقى argument واحد.",
            "[[%~1]] نفس الـ argument بس الـ [[~]] بتشيل التنصيص اللي حواليه: [[my notes.txt]]. استخدمها لما تحط الاسم جوه تنصيص بتاعك، عشان [[\"%1\"]] كانت هتبقى تنصيص مضاعف.",
            "[[~f]] بيحوّل الـ argument لمسار كامل من أول الدرايف، ولو كان اسم ملف بس بيكمّله بالفولدر الحالي. بيشتغل حتى لو الملف مش موجود، لأنه بيحسب المسار بس من غير ما يدوّر.",
            "[[%~d1]] الدرايف بس زي [[C:]]، و [[%~p1]] الفولدرات من غير الدرايف وبتخلص بـ [[\\]]. لو لزقتهم مع بعض [[%~dp1]] بيبقى فولدر الملف.",
            "[[%~n1]] اسم الملف من غير الامتداد ([[my notes]])، و [[%~x1]] الامتداد بالنقطة ([[.txt]]). مفيد لما عايز تعمل ملف بنفس الاسم بامتداد تاني: [[%~n1.bak]].",
            "[[%~z1]] حجم الملف بالبايت و [[%~t1]] تاريخ ووقت آخر تعديل (شكله حسب إعدادات ويندوز). دول بيقروا الملف فعلًا، فلو الملف مش موجود بيطلعوا فاضيين من غير error.",
            "[[shift]] بيزحلق الـ arguments خطوة لشمال: [[%2]] يبقى [[%1]] و [[%3]] يبقى [[%2]] وهكذا، والأول بيتشال. مفيد في لوب بيلف على arguments أكتر من ٩. خلي بالك إن [[%*]] مش بيتأثر بـ [[shift]] وبيفضل فيه الكل.",
            "بعد الـ [[shift]]، [[%1]] بقى اللي كان التاني. لو مكانش فيه غير argument واحد، [[%1]] دلوقتي فاضي."
          ],
          sol: R`جربته على ويندوز 11، والسكربت نفسه في فولدر فيه مسافة ([[C:\Users\you\scripts dir]]) وشغّلته من فولدر تاني، بملف [[C:\Users\you\My Files\report.pdf]] حجمه 6 بايت: [[Script: info.bat]]، و [[Script folder: C:\Users\you\scripts dir\]]، و [[All args: "C:\Users\you\My Files\report.pdf" second]]، و [[Arg1 raw: "C:\Users\you\My Files\report.pdf"]]، و [[Arg1 no quotes: C:\Users\you\My Files\report.pdf]]، و Full path نفس المسار، و [[Drive: C:  Path: \Users\you\My Files\]]، و [[Name: report  Ext: .pdf]]، و [[Size: 6 bytes  Modified: 10/02/2026 08:47 PM]] (شكل التاريخ حسب إعدادات ويندوز)، وفي الآخر [[After shift, arg1 is: second]].

وبملف مش موجود ([[info.bat nothere.txt]]): Full path اتحسب عادي من الفولدر الحالي، بس Size و Modified طلعوا فاضيين.

بالسحب والإفلات: الملف اللي رميته بيوصل [[%1]] بمساره الكامل وبعلامات تنصيص لو فيه مسافات، و Script folder بيفضل فولدر السكربت. لو النافذة قفلت بسرعة، يبقى نسيت [[pause]]. (السحب والإفلات مجربتهوش هنا لأنه محتاج Explorer بالماوس؛ ده من توثيق ويندوز.)`
        },
        {
          cmd: "timeout و ping",
          ref: [{ t: "Microsoft Learn: timeout", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/timeout" }, { t: "Microsoft Learn: ping", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping" }],
          title: "استنى ثواني، أو استنى لحد ما حاجة تجهز",
          desc: R`[[timeout /t 5]] بيستنى ٥ ثواني وبيعد تنازلي على الشاشة، وأي زرار بيوقف الانتظار بدري. [[/nobreak]] بيخلي الزراير متقطعهوش (Ctrl+C بس)، و [[>nul]] بيخفي العداد. ده المقابل لـ [[sleep 5]] في bash.

[[ping -n 3 127.0.0.1 >nul]] الطريقة القديمة: بيبعت 3 pings لجهازك نفسه بينهم ثانية، فبيستنى حوالي ثانيتين (العدد ناقص واحد). مفيدة لأن timeout بيرفض يشتغل لو الـ input متوجّه (زي بعض أدوات CI أو لما السكربت بيتشغّل بـ [[< nul]]) ويطبع [[ERROR: Input redirection is not supported, exiting the process immediately.]] ويكمّل على طول من غير ما يستنى.

بس الانتظار بعدد ثابت تخمين: السيرفر ممكن يقوم في ثانية أو في عشرين. الأحسن تستنى «لحد ما يجهز» بلوب: الجزء من [[:wait]] لـ [[goto :wait]] بيجرّب [[curl -s -o nul]] على السيرفر (curl موجود في ويندوز 10 و 11؛ [[-s]] من غير رسايل و [[-o nul]] ارمي الصفحة)، ولو اتصل [[&& goto :ready]]، وإلا يستنى ثانيتين ويجرّب تاني، وبعد 15 محاولة يستسلم بـ [[exit /b 1]]. و [[start "server" /min cmd /c "npm run dev"]] بيشغّل السيرفر في نافذة متصغّرة لوحدها عشان السكربت يكمّل.`,
          example: R`@echo off
echo Starting server...
start "server" /min cmd /c "npm run dev"
timeout /t 5 /nobreak >nul
ping -n 3 127.0.0.1 >nul
set TRIES=0
:wait
set /a TRIES+=1
if %TRIES% gtr 15 (
    echo Server did not start in time
    exit /b 1
)
curl -s -o nul http://localhost:3000 && goto :ready
timeout /t 2 /nobreak >nul
goto :wait
:ready
echo Server is up after %TRIES% tries
start http://localhost:3000`,
          try: R`حطه في مشروع فيه [[npm run dev]] على 3000 وشغّله. وبعدين غيّر البورت في سطر curl لبورت مفيش عليه حاجة، وشوف بيستسلم بعد قد إيه.`,
          practice: [
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** سكربت فيه [[timeout /t 2 /nobreak]] اشتغل كويس بدبل كليك، بس لما اتشغّل من أداة توجّه الـ input (pipeline أو [[< nul]]) طلع error. جرّب [[timeout /t 2 /nobreak < nul]].`, done: R`طبع [[ERROR: Input redirection is not supported, exiting the process immediately.]] و errorlevel [[1]] ومستناش. [[ping -n 3 127.0.0.1 >nul]] بيستنى في الحالتين، عشان كده هو اللي بيتحط في السكربتات اللي بتشتغل من غير يوزر.`, sol: R`~~~cmd
timeout /t 2 /nobreak < nul
~~~

~~~text الناتج
ERROR: Input redirection is not supported, exiting the process immediately.
(exit 1)
~~~

- [[timeout]] بيقرا الكيبورد مباشرة (عشان «اضغط أي زرار») ومبيقبلش input متوجّه، فبيخرج على طول بكود 1 من غير ما يستنى. ده هيحصل في أي أداة بتشغّل السكربت والـ input جاي من pipe أو ملف مش من كيبورد.
- [[ping -n 3 127.0.0.1 >nul]]: بيستنى في كل الحالات لأنه مبيقراش الكيبورد خالص. ده سبب إن السكربتات اللي بتشتغل لوحدها بتستخدمه.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** قيس [[ping -n 3 127.0.0.1 >nul]] و [[ping -n 6 127.0.0.1 >nul]] (من PowerShell بـ [[Measure-Command]] أو بـ [[%time%]] قبل وبعد). [[-n 3]] = ٣ ثواني؟`, done: R`عندي [[2.08]] ثانية و [[5.09]] ثانية: [[-n N]] بيستنى حوالي [[N-1]] ثانية، لأن أول رد بيرجع على طول وبعدين ثانية بين كل محاولة والتانية.`, sol: R`~~~text الناتج (اتقاس من PowerShell بـ Stopwatch حوالين كل أمر)
ping -n 3: 2.08 s
ping -n 6: 5.09 s
~~~

[[-n N]] = N محاولة، والرد الأول بيرجع على طول (127.0.0.1 هو جهازك)، وبعدين ثانية بين كل محاولة والتانية. فـ N محاولة = N−1 ثانية تقريبًا. عايز تستنى 5 ثواني؟ [[ping -n 6]].` },
            { lvl: 'تطبيق', t: R`**محاكاة:** عدّ تنازلي [[3... 2... 1... go]] على سطر واحد: [[for /l %%i in (3,-1,1)]] و [[<nul set /p "=%%i... "]] و [[ping -n 2]] بين كل رقم.`, done: R`الأرقام ظهرت واحد ورا التاني بفرق ثانية تقريبًا وفي الآخر [[go]] على نفس السطر.`, sol: R`~~~batch cd3.bat
@echo off
for /l %%i in (3,-1,1) do (
  <nul set /p "=%%i... "
  ping -n 2 127.0.0.1 >nul
)
echo go
~~~

~~~text الناتج (اتقاس: 3.14 ثانية للسكربت كله)
3... 2... 1... go
~~~

- [[<nul set /p "=%%i... "]] بيطبع الرقم من غير سطر جديد.
- [[ping -n 2]] = ثانية واحدة بين كل رقم والتاني.
- الوقت الكلي ٣ ثواني ومعاهم وقت تشغيل CMD نفسه.` },
            { lvl: 'تحدي', t: R`**ابني:** [[waitfile.bat]] بيستنى ملف [[ready.flag]] يظهر: كل ثانية يفحص بـ [[if exist]]، وبعد ٤ محاولات يستسلم بكود 1. جرّبه والملف مش موجود، وبعدين وهو موجود.`, done: R`من غير الملف طبع [[gave up after 4 tries]] بكود 1 بعد حوالي ٣ ثواني، ومع الملف [[ready after 1 tries]] بكود 0 على طول.`, sol: R`~~~batch waitfile.bat
@echo off
setlocal
set tries=0
:check
set /a tries+=1
if exist ready.flag (echo ready after %tries% tries& exit /b 0)
if %tries% geq 4 (echo gave up after %tries% tries& exit /b 1)
ping -n 2 127.0.0.1 >nul
goto check
~~~

~~~text الناتج
> waitfile.bat
gave up after 4 tries        (exit 1، بعد 3.15 ثانية)
> echo.> ready.flag
> waitfile.bat
ready after 1 tries          (exit 0، بعد 0.04 ثانية)
~~~

- الفحص **قبل** الانتظار: لو الملف موجود من الأول، بيخرج على طول من غير ما يستنى ثانية.
- ٤ محاولات = ٣ انتظارات بين بعض = حوالي ٣ ثواني.
- الكود 0 أو 1، فسكربت تاني يقدر يكتب [[call waitfile.bat || exit /b 1]].` },
          ],
          flag: "script",
          deep: {
            why: R`سكربت بيشغّل السيرفر ويفتح المتصفح على طول، فالمتصفح يفتح على «This site can't be reached» لأن السيرفر لسه بيقوم. أو سكربت بيستنى قاعدة بيانات Docker. الحل الكسلان [[timeout /t 10]] بيبقى بطيء لما السيرفر سريع، ومش كفاية لما يبقى بطيء.`,
            how: R`[[timeout]]:
[[/t N]] من -1 لـ 99999 ثانية. [[/t -1]] يستنى للأبد لحد زرار (زي pause).
[[/nobreak]] يتجاهل الزراير.
موجود في ويندوز الحديث كله. في سكربت متشغّل بـ input متوجّه بيفشل على طول، والحل [[ping]].

[[ping -n N 127.0.0.1]]: كل ping بعد ثانية من اللي قبله، فالانتظار حوالي N ناقص 1 ثانية. مش دقيق للملّي ثانية، بس كفاية. و [[>nul]] يخفي الناتج.

لوب الانتظار بـ goto مش for: عشان [[%TRIES%]] بيتقري من جديد كل ما يرجع لـ [[:wait]] (سطر جديد كل مرة)، فمفيش مشكلة delayed expansion.

[[curl]]: موجود في ويندوز 10 (1803) وأحدث كـ curl.exe. بيرجع 0 لما يتصل حتى لو الصفحة 404، و 7 لو الاتصال اترفض. لو عايز تعتبر 404 و 500 فشل، ضيف [[-f]].

[[start "title" /min cmd /c "..."]]: أول علامات تنصيص عنوان النافذة (درس start)، و [[/min]] متصغّرة، و [[cmd /c]] ينفّذ ويقفل لما السيرفر يقف. لو عايز النافذة تفضل بعد ما السيرفر يقع عشان تقرا الـ error، [[cmd /k]].

في PowerShell المقابل [[Start-Sleep -Seconds 5]]، ولوب الانتظار نفس الفكرة (درس verify-stack.ps1 في تاب PowerShell بيستخدم [[docker compose up --wait]] اللي بيعمل ده لوحده).`,
            when: "بعد ما تشغّل سيرفر أو container قبل ما تكمّل، أو قبل ما تقفل نافذة عشان المستخدم يلحق يقرا (زي git-backup.bat)، أو بين محاولات إعادة.",
            mistakes: R`لوب انتظار من غير حد أقصى فيلف للأبد لو السيرفر وقع. أو [[timeout]] في سكربت CI أو مع input متوجّه. أو [[sleep 5]] من لينكس (مش موجود في CMD). أو [[ping -n 5]] وتفتكرها 5 ثواني (هي حوالي 4). أو تشغّل السيرفر من غير [[start]] فالسكربت يقف عنده وميكملش.`
          },
          teach: R`## الفكرة

السكربت بيشغّل سيرفر في نافذة لوحدها، ويستنى بطريقتين ثابتتين ([[timeout]] و [[ping]])، وبعدين يدخل لوب يسأل السيرفر «انت صاحي؟» كل ثانيتين لحد ما يرد أو المحاولات تخلص. اتجرب على ويندوز 11 بمشروع صغير: [[npm run dev]] بيشغّل سيرفر node بيستنى 3 ثواني وبعدين يسمع على 3000. وسطر فتح المتصفح بدلته بـ echo في التجربة.

---

## ١. شغّل السيرفر من غير ما تستناه

~~~cmd
start "server" /min cmd /c "npm run dev"
~~~

| الحتة | معناها |
|---|---|
| [[start]] | شغّل حاجة في نافذة جديدة، وكمّل السكربت على طول (درس start) |
| [["server"]] | أول علامات تنصيص = عنوان النافذة الجديدة |
| [[/min]] | النافذة متصغّرة |
| [[cmd /c "npm run dev"]] | CMD جديد ينفّذ الأمر ويقفل لما يخلص |

من غير [[start]] السكربت كان هيقف عند [[npm run dev]] للأبد، لأن السيرفر مبيخلصش.

---

## ٢. [[timeout /t 5 /nobreak >nul]]

- [[/t 5]]: استنى 5 ثواني (t من time).
- [[/nobreak]]: متقطعش الانتظار لو حد داس زرار.
- [[>nul]]: اخفي العداد.

من غير [[>nul]] ده اللي بيظهر (الرقم بيعد تنازلي في نفس المكان):

~~~text الناتج: timeout /t 1 /nobreak
Waiting for 1 seconds, press CTRL+C to quit ...0
~~~

ومن غير [[/nobreak]] الرسالة بتقول [[press a key to continue]].

### الفخ: input متوجّه

[[timeout]] لازم نافذة حقيقية يقرا منها الكيبورد. لما شغّلته من أداة الـ input بتاعها متوجّه:

~~~text الناتج (اتشغّل فعلًا)
ERROR: Input redirection is not supported, exiting the process immediately.
~~~

وخرج على طول من غير ما يستنى (errorlevel 1).

---

## ٣. [[ping -n 3 127.0.0.1 >nul]]

الطريقة القديمة. [[127.0.0.1]] جهازك نفسه، و [[-n 3]] ابعت 3 pings. ping بيستنى ثانية بين كل واحد والتاني، فـ 3 = ثانيتين:

~~~text الناتج من غير >nul (مختصر، اتشغّل فعلًا)
Reply from 127.0.0.1: bytes=32 time<1ms TTL=128
Reply from 127.0.0.1: bytes=32 time<1ms TTL=128
Reply from 127.0.0.1: bytes=32 time<1ms TTL=128
~~~

وقستها: 2.06 ثانية. ميزتها إنها مش محتاجة كيبورد، فبتشتغل في الحالات اللي timeout بيرفض فيها.

---

## ٤. لوب «استنى لحد ما يجهز»

~~~cmd
set TRIES=0
:wait
set /a TRIES+=1
if %TRIES% gtr 15 (
    echo Server did not start in time
    exit /b 1
)
curl -s -o nul http://localhost:3000 && goto :ready
timeout /t 2 /nobreak >nul
goto :wait
~~~

خطوة خطوة:

1. [[:wait]] label، و [[goto :wait]] في الآخر بيرجّع لهنا. ده لوب بـ goto.
2. [[set /a TRIES+=1]] عدّاد المحاولات.
3. [[if %TRIES% gtr 15]]: [[gtr]] من greater than. لو عدّى 15 محاولة: اطبع واخرج بفشل. من غير الحد ده، لو السيرفر وقع اللوب هيلف للأبد.
4. [[curl -s -o nul URL]]: اطلب الصفحة. [[-s]] من silent (من غير رسايل)، و [[-o nul]] (o من output) ارمي الصفحة. curl بيرجّع 0 لو اتصل، فـ [[&& goto :ready]] تخرج من اللوب.
5. لسه مش جاهز؟ استنى ثانيتين وارجع.

ليه [[%TRIES%]] مش محتاجة [[!TRIES!]] هنا رغم إنها جوه لوب؟ لأن اللوب بـ goto مش بأقواس: كل مرة CMD بيرجع لـ [[:wait]] بيقرا السطور من جديد، فبيشوف القيمة الجديدة.

---

## ٥. الناتج

~~~text الناتج (السيرفر بيقوم بعد 3 ثواني)
Starting server...
Server is up after 1 tries
~~~

السكربت كله خد حوالي 7 ثواني: 5 timeout و 2 ping، والسيرفر كان جهز في 3، فأول محاولة نجحت.

وعلى بورت مفيش عليه حاجة (3999):

~~~text الناتج
Starting server...
Server did not start in time
~~~

بس بعد **67 ثانية** مش 30. السبب: curl على ويندوز خد لوحده 2.3 ثانية عشان يقول إن البورت مقفول (exit code 7)، فكل محاولة بقت حوالي 4 ثواني.

---

## الخلاصة

| الطريقة | بتستنى قد إيه | تتكسر امتى |
|---|---|---|
| [[timeout /t N /nobreak >nul]] | N ثانية | الـ input متوجّه (CI، Task Scheduler) |
| [[ping -n N 127.0.0.1 >nul]] | حوالي N ناقص 1 | دقتها مش عالية، بس كفاية |
| لوب [[curl]] بحد أقصى | لحد ما يجهز فعلًا | لازم حد أقصى للمحاولات |

ده المقابل لـ [[sleep 5]] في bash، اللي مش موجود في CMD.`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "بيطبع إن السيرفر بيبدأ، عشان اللي قاعد قدام الشاشة يعرف السكربت بيعمل إيه في الثواني اللي جاية بدل ما يفتكره واقف.",
            "[[start]] بيشغّل الأمر في نافذة جديدة ومش بيستنى، فالسكربت يكمّل وهو شغّال. أول كلام بين تنصيص هو عنوان النافذة ([[\"server\"]])، ولازم تكتبه لأن من غيره [[start]] هياخد [[\"npm run dev\"]] على إنه العنوان. [[/min]] بيفتحها متصغّرة، و [[cmd /c]] بيشغّل الأمر ويقفل النافذة لما يخلص.",
            "[[timeout /t 5]] بيستنى ٥ ثواني، و [[/nobreak]] بيخلي أي زرار ميقطعش الانتظار (Ctrl+C بس). و [[>nul]] بيخفي العداد [[Waiting for 5 seconds]]. خلي بالك: لو الـ input متحوّل (زي بعض أدوات الـ CI) بيقع على طول بـ [[ERROR: Input redirection is not supported]].",
            "الطريقة القديمة للانتظار: [[ping]] بيبعت ٣ رسايل لجهازك نفسه ([[127.0.0.1]]) بثانية بين كل واحدة، فبياخد حوالي ثانيتين. بيشتغل في أي مكان حتى لو [[timeout]] وقع، و [[>nul]] بيخفي ناتج الـ ping.",
            "بيبدأ عدّاد المحاولات من صفر، عشان نعرف نوقف بعد عدد معين بدل ما نستنى للأبد لو السيرفر مقامش خالص.",
            "label اسمه [[wait]]: بداية اللوب. batch مفيهوش while، فبنعمل اللوب بـ label و [[goto :wait]] في الآخر يرجعنا هنا.",
            "بيزوّد واحد على العدّاد مع كل لفة.",
            "[[gtr]] = greater than، مقارنة بالأرقام: لو المحاولات عدّت ١٥ يبقى السيرفر مقامش في الوقت المتوقع (حوالي ٣٠ ثانية). [[%TRIES%]] هنا بتجيب القيمة الصح لأن السطر بيتقري من جديد كل مرة [[goto]] ترجع.",
            "بيطبع إن السيرفر مقامش، عشان اللي شغّل السكربت يعرف السبب بدل ما يلاقيه وقف وخلاص.",
            "بيخرج من السكربت برقم [[1]] (فشل) عشان أي سكربت أو CI شغّله يعرف إن السيرفر مقامش، و [[/b]] بيخرج من السكربت بس مش من النافذة.",
            "بيقفل قوس الـ if بتاعة «عدّى ١٥ محاولة».",
            "[[curl]] بيحاول يكلّم السيرفر: [[-s]] من غير شريط تقدّم ولا رسايل، و [[-o nul]] بيرمي الصفحة اللي رجعت. لو قدر يتصل، curl بيرجّع [[0]] فـ [[&&]] بينط لـ [[:ready]]. خلي بالك إن من غير [[-f]] أي رد حتى [[500]] يعتبر نجاح، لأن المهم هنا إن السيرفر بيرد.",
            "لو السيرفر لسه مردّش، استنى ثانيتين قبل المحاولة الجاية عشان متضربش السيرفر بطلبات ورا بعض. [[>nul]] بيخفي العداد.",
            "ارجع لـ [[:wait]] تزوّد العدّاد وتجرّب تاني. ده اللي بيقفل اللوب.",
            "label اسمه [[ready]]: المكان اللي [[goto :ready]] بينط عليه أول ما السيرفر يرد.",
            "بيطبع السيرفر قام بعد كام محاولة، مفيد تعرف السيرفر بياخد قد إيه عشان تظبط الحد الأقصى.",
            "[[start]] مع رابط بيفتحه في المتصفح الافتراضي، ومش بيستنى المتصفح يتقفل. بييجي في الآخر عشان المتصفح ميفتحش على صفحة لسه مش شغّالة."
          ],
          sol: R`جربته على ويندوز 11 بسيرفر node بيقوم بعد 3 ثواني على 3000: بعد حوالي 7 ثواني (5 و 2) أول محاولة نجحت وطبع [[Server is up after 1 tries]]. في مشروع Vite أو Next تقيل ممكن تلاقي الرقم 2 أو 3.

على بورت مفيش عليه حاجة: [[Server did not start in time]] و errorlevel 1، بس بعد حوالي دقيقة (66 ثانية عندي من أول السكربت) مش 30 ثانية. السبب إن curl على ويندوز بياخد حوالي ثانيتين لوحده عشان يقول إن البورت مقفول (exit code 7)، فكل محاولة بقت حوالي 4 ثواني. ولو السكربت اتشغّل و الـ input متوجّه، timeout بيطلع رسالة الـ error ومش بيستنى خالص.`
        },
        {
          cmd: "waitfor",
          title: "سكربت يستنى إشارة من سكربت تاني",
          desc: R`[[waitfor]] بيخلي سكربت **يستنى إشارة بالاسم**، وسكربت تاني (أو نفس الجهاز من نافذة تانية) يبعتها: [[waitfor LabReady]] بيقف، و [[waitfor /si LabReady]] بيصحّيه. و [[/t 30]] حد أقصى للاستنا بالثواني، بعده بيكمّل بكود 1.

الفكرة زي [[timeout]] بس بيخلص **بدري** لو الإشارة وصلت: «استنى السيرفر يقوم، بحد أقصى دقيقة». الاسم حروف وأرقام بس من غير مسافات.

مهم: الإشارة بتتبعت كـ broadcast على الشبكة (mailslot)، وعلى أجهزة كتير (VPN أو firewall) الإرسال بيفشل بـ [[ERROR: Cannot send the specified signal.]]. وده اللي حصل على جهاز التجربة، فجزء [[/si]] هنا من الوثائق، والباقي اتجرّب.`,
          example: R`waitfor /t 2 LabReady
echo %errorlevel%
waitfor /si LabReady
waitfor /t 1 "bad name"`,
          try: R`شغّل [[waitfor /t 5 LabReady]] واستنى: هيطبع إيه بعد 5 ثواني؟ وبعدين اطبع [[%errorlevel%]]. وجرّب [[waitfor /si LabReady]] لوحده من غير حد مستني: نجح ولا فشل عندك؟`,
          teach: R`## الفكرة

عندك سكربتين: واحد بيشغّل سيرفر ويجهّز قاعدة بيانات، والتاني لازم يستنى لحد ما الأول يخلص. الحلول:

| الطريقة | المشكلة |
|---|---|
| [[timeout /t 60]] | بيستنى 60 ثانية حتى لو الأول خلص في 5 |
| لوب بيدوّر على ملف كل ثانية | شغال، بس كود أكتر (درس [[timeout و ping]]) |
| [[waitfor]] | بيخلص أول ما الإشارة توصل، وبحد أقصى |

اتشغّل في cmd.exe على ويندوز 11 من غير Admin.

---

## ١. [[waitfor /t]]: استنى بحد أقصى

~~~text الناتج (اتشغّل فعلًا: waitfor /t 2 LabReady ثم echo %errorlevel%)
ERROR: Timed out waiting for 'LabReady'.
1
~~~

- [[LabReady]] اسم الإشارة: أي اسم تختاره، والتاني لازم يبعت نفس الاسم.
- [[/t 2]] أقصى وقت بالثواني. لو الوقت خلص: الرسالة دي وكود 1.
- من غير [[/t]] بيستنى **للأبد**، فمتكتبهوش من غيره في سكربت بيشتغل لوحده.
- لو الإشارة وصلت قبل الوقت: بيكمّل فورًا بكود 0 (من الوثائق).

---

## ٢. [[waitfor /si]]: ابعت الإشارة

~~~cmd
waitfor /si LabReady
~~~

[[/si]] (signal) بيبعت الإشارة لكل اللي مستنيين الاسم ده على الجهاز وعلى الشبكة المحلية (من الوثائق). على جهاز التجربة:

~~~text الناتج (اتشغّل فعلًا: سكربت مستني LabReady في الخلفية بـ start /b، وبعدها /si)
ERROR: Cannot send the specified signal.
~~~

كود 1، والمستني فضل لحد ما الـ [[/t]] خلص. نفس الرسالة طلعت لما مكانش فيه حد مستني، ومع [[/s %COMPUTERNAME%]] و [[/s 127.0.0.1]]. السبب: الإشارة بتتبعت بـ mailslot (نفس بروتوكول مشاركة الملفات القديم)، والـ VPN اللي على الجهاز بيقفله. خدمة Workstation كانت شغالة ([[sc query LanmanWorkstation]] طلّع [[RUNNING]])، فمش هي المشكلة.

يعني: [[waitfor]] ينفع على جهاز في شبكة عادية أو دومين، **ومتعتمدش عليه** في سكربت هيشتغل على أجهزة متعرفش شبكتها. البديل الأأمن ملف «جاهز»:

~~~bat wait-file.bat
@echo off
rem the first script does: echo ok> ready.flag
for /l %%i in (1,1,30) do (
  if exist ready.flag goto :go
  timeout /t 1 /nobreak >nul
)
echo timed out& exit /b 1
:go
echo ready
~~~

~~~text الناتج (اتشغّل فعلًا: مرة من غير ready.flag ومرة بعد ما عملته)
timed out
ready
~~~

---

## ٣. الأسامي والأخطاء

| الحالة | الرسالة | الكود |
|---|---|---|
| الوقت خلص | [[ERROR: Timed out waiting for 'LabReady'.]] | 1 |
| مسافة أو رمز في الاسم | [[ERROR: The signal cannot contain characters other than a-z, A-Z, 0-9]] | 1 |
| حد تاني مستني نفس الاسم على الجهاز | [[ERROR: Cannot wait for the specified signal.]] | 1 |
| الإرسال اتقفل | [[ERROR: Cannot send the specified signal.]] | 1 |

التالتة مهمة: على نفس الجهاز **مستني واحد بس** لكل اسم. جربت سكربتين يستنوا [[Dup]]، التاني فشل على طول. فلو عندك كذا سكربت مستنيين، كل واحد باسم.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| استنى إشارة بحد أقصى | [[waitfor /t 60 Name]] |
| ابعت إشارة | [[waitfor /si Name]] |
| تعرف إنه الوقت خلص | errorlevel 1 |
| بديل شغال في أي شبكة | ملف [[ready.flag]] + لوب بـ [[timeout]] |`,
          lines: [
            R`بيستنى إشارة اسمها [[LabReady]] بحد أقصى ثانيتين. محدش بعتها، فطبع [[ERROR: Timed out waiting for 'LabReady'.]] بعد ثانيتين وكمّل.`,
            R`بيطبع [[1]]: الوقت خلص من غير إشارة. لو الإشارة وصلت كان هيبقى 0، فالسكربت يقرر يكمّل ولا يقف.`,
            R`بيبعت إشارة [[LabReady]] لأي سكربت مستنيها. على جهاز التجربة طلّع [[ERROR: Cannot send the specified signal.]] لأن الـ VPN بيقفل طريقة الإرسال.`,
            R`اسم فيه مسافة مرفوض: [[The signal cannot contain characters other than a-z, A-Z, 0-9]] وكود 1. الأسامي حروف وأرقام بس.`,
          ],
          deep: {
            why: R`سكربتات بتشتغل مع بعض (واحد بيبني وواحد بيختبر، أو سيرفر لازم يقوم قبل الاختبارات) محتاجة تنسّق. [[timeout]] بوقت ثابت يا بيضيّع وقت يا قصير زيادة، و [[waitfor]] بيستنى بالظبط لحد ما اللي قبله يقول «خلصت».`,
            how: R`[[waitfor.exe]] اللي مستني بيفتح mailslot باسم الإشارة على الجهاز (عشان كده مستني واحد بس لكل اسم). و [[/si]] بيكتب رسالة لـ mailslot بنفس الاسم بـ broadcast على الدومين أو الشبكة المحلية (أو جهاز واحد بـ [[/s]])، فأي جهاز عليه مستني بالاسم ده بيصحى. لأنه بيعدّي على بروتوكولات الشبكة (SMB mailslots)، أي حاجة بتقفلها (VPN أو firewall) بتبوّظ الإرسال حتى على نفس الجهاز.`,
            when: R`شبكة شركة أو معمل عادي: سكربت مستني ملف يتنسخ من جهاز تاني، أو مرحلة deploy مستنية مرحلة. على جهازك الشخصي ورا VPN، أو في سكربت هيتوزّع على ناس: ملف علامة ([[ready.flag]]) أو انتظار بورت أأمن.`,
            mistakes: R`[[waitfor Name]] من غير [[/t]] فيعلّق للأبد لو الإشارة مجتش. اسم بمسافة. سكربتين مستنيين نفس الاسم على نفس الجهاز. تفترض إن [[/si]] نجح من غير ما تبص على الكود. تعتمد عليه في سكربت هيشتغل ورا VPN.`
          },
          practice: [
            { lvl: 'سريع', t: R`**مراجعة:** سطر يستنى إشارة [[BuildDone]] بحد أقصى 10 ثواني، ولو الوقت خلص يطبع [[build did not finish]].`, done: R`كتبت [[waitfor /t 10 BuildDone >nul 2>&1 || echo build did not finish]]، وبعد 10 ثواني طبع الرسالة.`, sol: R`~~~cmd
waitfor /t 10 BuildDone >nul 2>&1 || echo build did not finish
~~~

~~~text الناتج (اتشغّل فعلًا: بعد 10 ثواني)
build did not finish
~~~

[[>nul 2>&1]] بيخفي رسالة [[ERROR: Timed out]] الإنجليزي، و [[||]] بيشغّل رسالتك بس لو الكود مش 0. لو الإشارة وصلت قبل الـ 10 ثواني، مفيش حاجة هتتطبع والسكربت يكمّل.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** فتحت نافذتين على نفس الجهاز، وكتبت في الاتنين [[waitfor /t 30 Deploy]]. هيحصل إيه في التانية؟`, done: R`التانية فشلت على طول بـ [[Cannot wait for the specified signal.]] لأن الاسم محجوز للأولى.`, sol: R`~~~cmd
start "" /b waitfor /t 5 Dup
waitfor /t 5 Dup
echo %errorlevel%
~~~

~~~text الناتج (اتشغّل فعلًا)
ERROR: Cannot wait for the specified signal.
1
~~~

المستني بيحجز mailslot بالاسم ده على الجهاز، والتاني مقدرش يحجزه. فلو عندك كذا سكربت محتاجين يستنوا نفس الحدث، كل واحد يستنى باسم مختلف، واللي بيبعت يبعت الأسامي كلها.` },
            { lvl: 'تحدي', t: R`**ابني سكربت:** [[wait-ready.bat <seconds>]] بيستنى ملف [[ready.flag]] في الفولدر بحد أقصى عدد الثواني ده، ويطبع بعد كام ثانية لقاه، ويمسحه عشان المرة الجاية. ولو الوقت خلص كود 1.`, done: R`من غير الملف: [[timed out after 3s]] وكود 1. ولما عملت الملف في نافذة تانية بعد ثانيتين: [[ready after 2s]] والملف اتمسح.`, sol: R`~~~bat wait-ready.bat
@echo off
setlocal
set "MAX=%~1"
if not defined MAX set "MAX=30"
set /a n=0
:loop
if exist ready.flag goto :found
if %n% GEQ %MAX% (echo timed out after %MAX%s& exit /b 1)
timeout /t 1 /nobreak >nul
set /a n+=1
goto :loop
:found
del ready.flag
echo ready after %n%s
exit /b 0
~~~

~~~text الناتج (اتشغّل فعلًا: مرة من غير الملف، ومرة الملف اتعمل في الخلفية بعد ثانيتين)
> wait-ready.bat 3
timed out after 3s
> start "" /b cmd /c "timeout /t 2 /nobreak >nul & echo ok> ready.flag" & wait-ready.bat 10
ready after 2s
~~~

- لوب بـ [[goto]] بدل [[for /l]] عشان نعدّ الثواني اللي فاتت فعلًا ونخرج بدري.
- [[timeout /t 1 /nobreak]] بيستنى ثانية من غير ما زرار يقطعه (درس [[timeout و ping]]).
- [[del ready.flag]] بعد ما نلاقيه، وإلا التشغيل الجاي هيلاقيه على طول من المرة اللي فاتت.` },
          ],
          ref: [
            { t: "Microsoft Learn: waitfor", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/waitfor" },
          ],
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
waitfor /t 1 CiLabSignal
echo el=%errorlevel%
waitfor /t 1 "bad name"
echo bad=%errorlevel%`, expect: [R`Timed out waiting for 'CiLabSignal'.`, R`el=1`, R`The signal cannot contain characters`, R`bad=1`] },
          ],
          sol: R`[[waitfor /t 5 LabReady]] طبع بعد 5 ثواني [[ERROR: Timed out waiting for 'LabReady'.]] و [[%errorlevel%]] بقى [[1]]. و [[waitfor /si LabReady]] على جهاز التجربة طلّع [[ERROR: Cannot send the specified signal.]] (الإرسال بيعدّي على mailslots والـ VPN بيقفلها)؛ على جهاز شبكته مش قافلة الـ mailslots المفروض الإرسال ينجح ويصحّي أي حد مستني الاسم ده (من الوثائق).`
        },
        {
          cmd: "chcp 65001",
          ref: [{ t: "Microsoft Learn: chcp", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/chcp" }],
          title: "خلّي العربي يظهر صح في ملف bat",
          desc: R`cmd افتراضيًا بيقرا ملف الـ bat بصفحة ترميز قديمة (غالبًا 437، أو 720 على ويندوز عربي)، فالعربي يطلع رموز غريبة. [[chcp 65001]] في أول الملف بيحوّل النافذة لـ UTF-8، و [[>nul]] يخفي رسالة «Active code page». والملف نفسه لازم يتحفظ UTF-8 من غير BOM.`,
          example: R`@echo off
chcp 65001 >nul
echo جاري رفع النسخة الاحتياطية...
echo تم.`,
          try: "اعمل test.bat فيه echo بالعربي من غير سطر chcp وشغّله، وبعدين ضيف السطر وشغّله تاني. وبعدها احفظه «UTF-8 with BOM» من VS Code وشوف أول سطر بيحصله إيه.",
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** اكتب [[chcp]] لوحدها في نافذة CMD جديدة، وبعدين [[mode con | findstr /c:"Code page"]].`, done: R`الاتنين طبعوا نفس الرقم ([[Active code page: ...]] و [[Code page: ...]]). ٤٣٧ إنجليزي قديم، و ٧٢٠ عربي DOS، و ١٢٥٢ ويندوز غربي، و ٦٥٠٠١ هو UTF-8.`, sol: R`~~~cmd
chcp
mode con | findstr /c:"Code page"
~~~

~~~text الناتج (على جهاز التجربة)
Active code page: 65001
    Code page:      65001
~~~

- الاتنين بيقروا نفس الإعداد. هنا 65001 = UTF-8.
- النافذة هنا اتفتحت من جوه أداة (PowerShell 7) فورثت 65001. نافذة CMD جديدة من قايمة Start بتبدأ بالـ code page الافتراضية للغة النظام (437 في إعداد إنجليزي أمريكي، 720 في إعدادات عربي)، إلا لو متفعّل «Beta: Use Unicode UTF-8 for worldwide language support» في Region settings. (الجزء ده من docs؛ نافذة Start جديدة متجرّبتش هنا.)` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[cp.bat]] فيه [[chcp 437 >nul]] بس. من نافذة على 65001 شغّله وبعده [[chcp]]. النافذة رجعت 65001؟`, done: R`لأ: [[Active code page: 437]]. [[chcp]] بيغيّر النافذة نفسها مش السكربت، و [[setlocal]] مش بيرجّعه.`, sol: R`~~~batch cp.bat
@chcp 437 >nul
~~~

~~~text الناتج
> chcp 65001 >nul & cp.bat & chcp
Active code page: 437
~~~

[[chcp]] بيغيّر **النافذة** (الكونسول)، مش متغير في السكربت. فالتغيير فضل بعد ما السكربت خلص، و [[setlocal]] مكانش هيرجّعه (setlocal بيحفظ المتغيرات والفولدر بس).` },
            { lvl: 'تطبيق', t: R`**ابني:** سكربت بيحفظ الـ code page القديمة ويرجّعها في الآخر: [[for /f "tokens=2 delims=:" %%c in ('chcp') do set /a OLD=%%c]] وبعدين [[chcp 65001 >nul]] وشغلك و [[chcp %OLD% >nul]].`, done: R`من نافذة على 850 السكربت طبع جواه [[Active code page: 65001]] وفي الآخر [[restored to 850]]، و [[chcp]] بعده طبع [[Active code page: 850]]. و [[set /a]] شالت المسافة اللي قبل الرقم.`, sol: R`~~~batch cpkeep.bat
@echo off
for /f "tokens=2 delims=:" %%c in ('chcp') do set /a OLD=%%c
chcp 65001
echo working...
chcp %OLD% >nul
echo restored to %OLD%
~~~

~~~text الناتج
> chcp 850 >nul & cpkeep.bat & chcp
Active code page: 65001
working...
restored to 850
Active code page: 850
~~~

- [[for /f "tokens=2 delims=:" %%c in ('chcp')]]: السطر [[Active code page: 850]] بعد [[:]] = [[ 850]] بمسافة في الأول.
- [[set /a OLD=%%c]]: [[set /a]] بيتجاهل المسافة ويحوّلها رقم. [[set OLD=%%c]] كان هيحفظ المسافة، و [[chcp %OLD%]] هتشتغل برضه، بس [[set /a]] أنضف.
- في الآخر [[chcp %OLD% >nul]] رجّع النافذة زي ما كانت.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** نفس [[@echo off]] و [[echo hi from bom]] محفوظين «UTF-8 with BOM». شغّله بـ [[cmd /c bom.bat]] (نافذة جديدة زي الدبل كليك) بعد [[chcp 65001]] وبعد [[chcp 437]] وبعد [[chcp 720]]. وبعدين جرّب [[bom.bat]] لوحده من غير [[cmd /c]].`, done: R`بـ [[cmd /c]]: في 437 و 720 أول سطر طلع [[is not recognized as an internal or external command]] (الـ BOM لزق في [[@echo]]) والأوامر بقت بتتطبع لأن [[@echo off]] متنفذش، وفي 65001 اشتغل وطبع [[hi from bom]]. ومن غير [[cmd /c]] النتيجة بتمشي على الـ code page اللي النافذة اتفتحت بيها، مش اللي غيّرتها بعدين. التصليح: احفظ «UTF-8» من غير BOM، ومتعتمدش إن جهاز اليوزر على نفس الـ code page.`, sol: R`~~~text bom.bat (اتحفظ بـ BOM: البايتات EF BB BF في أول الملف)
@echo off
echo hi from bom
~~~

~~~text الناتج: كل مرة بـ cmd /c (نافذة CMD جديدة، زي الدبل كليك)
> chcp 437 >nul & cmd /d /c bom.bat

C:\scratch\u14>@echo off
'@echo' is not recognized as an internal or external command,
operable program or batch file.

C:\scratch\u14>echo hi from bom
hi from bom

> chcp 720 >nul & cmd /d /c bom.bat
(نفس ناتج 437: سطر @echo بايظ والأوامر بتتطبع)

> chcp 65001 >nul & cmd /d /c bom.bat
hi from bom
~~~

- **في 437 و 720:** الـ ٣ بايتات اتقروا حروف لازقة في [[@echo]] (في الرسالة باينين كحرف مخفي قبل [[@]])، فالأمر بقى اسمه حاجة مش موجودة. ولما [[@echo off]] متنفذش، كل أمر بعده بيتطبع قبل ما يشتغل.
- **في 65001:** CMD فهم الـ BOM كعلامة UTF-8 وعدّاه، فاشتغل.

**فخ ظهر في التجربة:** أول مرة جرّبت من غير [[cmd /c]]: [[chcp 65001 >nul & bom.bat]] في نفس النافذة، وطلع **العكس** (65001 بايظ و 437 سليم). اللي بيفرق هو الـ code page اللي كانت ساعة ما [[cmd.exe]] **اتفتح**، مش اللي غيّرتها جواه بعدين:

~~~text الناتج (نفس النافذة، من غير cmd /c)
النافذة اتفتحت على 65001:
> chcp 437 >nul & bom.bat
hi from bom

النافذة اتفتحت على 437:
> chcp 65001 >nul & bom.bat
C:\scratch\u14>@echo off
'@echo' is not recognized as an internal or external command,
...
~~~

يعني [[chcp 65001]] جوه السكربت أو قبله في نفس النافذة **مش بيصلّح** الـ BOM. ونفس الملف ممكن يشتغل عندك ويبوظ عند يوزر نافذته بتفتح على 437 أو 720.

- **التصليح الوحيد المضمون:** احفظ ملفات [[.bat]] «UTF-8» من **غير** BOM (في VS Code: الشريط تحت، «UTF-8 with BOM» ← Save with Encoding ← UTF-8)، أو ANSI لو مفيش حروف غير إنجليزي.
- أول سطر في الملف [[@echo off]] لوحده، والحروف العربي (لو لازم) بعد [[chcp 65001 >nul]].` },
          ],
          flag: "script",
          deep: {
            why: "عامل ملف bat لحد مش مبرمج (رفع باك أب، تشغيل برنامج)، والرسايل بالعربي عشان يفهمها. يشغّله يلاقي رموز زي [[Ø¬Ø§Ø±ÙŠ]] بدل الكلام. ودي مش مشكلة في الكلام، دي مشكلة إن cmd بيقرا بايتات UTF-8 على إنها ترميز تاني.",
            how: R`كل نافذة cmd ليها «code page»: جدول بيقول كل بايت يترسم كأنهي حرف. الافتراضي بيتحدد من إعدادات لغة ويندوز، وغالبًا 437 (إنجليزي قديم) أو 720 (عربي DOS). و 1256 اللي تعرفه ده بتاع برامج ويندوز العادية مش نافذة cmd. ومحررات النهارده زي VS Code بتحفظ UTF-8. فالبايتات صح بس بتتقري بالجدول الغلط.

[[chcp]] (من change code page) بيغيّر الجدول، و 65001 رقم UTF-8. و [[>nul]] يرمي الرسالة اللي بيطبعها. ومن السطر اللي بعده، الكلام بيتقري ويتطبع صح.

والـ BOM: ٣ بايتات مخفية بعض المحررات بتحطها في أول ملف UTF-8. cmd مبيفهمهاش، فبيقراها كجزء من أول أمر، فيطلعلك إن [[@echo]] مش أمر معروف، وكل الأوامر تتطبع وهي بتتنفذ. في VS Code بص تحت على اليمين: لازم تبقى «UTF-8» مش «UTF-8 with BOM».

والتغيير ده للنافذة دي بس مش لويندوز كله. ولو السكربت اتشغّل من نافذة cmd مفتوحة، هتفضل على 65001 بعد ما يخلص.`,
            when: "أي ملف bat فيه echo بالعربي أو أسامي ملفات بالعربي. وكمان لو برنامج بيطبع UTF-8 (زي git أو node) والناتج طالع غريب في cmd.",
            mistakes: R`في مشروع حقيقي كان ملف الباك أب اللي بيشغّله شخص مش مبرمج بدبل كليك كله رسايل عربي، والسطر ده هو اللي مخليها مقروءة. وأشهر غلطة: الملف محفوظ «UTF-8 with BOM»، فأول سطر [[@echo off]] نفسه يبوظ. وغلطة تانية: الخط القديم في نافذة cmd الكلاسيكية (Raster Fonts) مفيهوش حروف عربي أصلًا، فحتى مع 65001 هتشوف مربعات. Windows Terminal مفيهوش المشكلة دي.`
          },
          teach: R`## الفكرة

ملفك محفوظ UTF-8 (أي محرر حديث بيحفظ كده)، بس نافذة CMD بتقرا البايتات بجدول تاني اسمه **code page**. فالحروف العربي بتطلع رموز. [[chcp 65001]] بيقول للنافذة «اقرا UTF-8». اتجرب على ويندوز 11.

---

## ١. يعني إيه code page؟

الكمبيوتر بيخزّن الحروف أرقام (بايتات). والـ code page جدول بيقول «البايت ده يترسم كأنهي حرف». كل نافذة CMD ليها واحد:

| الرقم | الجدول |
|---|---|
| 437 | إنجليزي DOS القديم |
| 720 | عربي DOS |
| 65001 | UTF-8 |

[[chcp]] لوحده بيقولك النافذة على أنهي واحد:

~~~cmd
chcp
~~~

~~~text الناتج (اتشغّل فعلًا)
Active code page: 65001
~~~

(الجهاز ده كان على 65001 أصلًا. أغلب الأجهزة بتبدأ على 437 أو 720 حسب لغة ويندوز.)

---

## ٢. المشكلة بالأرقام

كلمة [[جاري]] في ملف UTF-8 هي البايتات دي (بصيت عليها بـ [[Format-Hex]] في PowerShell):

~~~text البايتات (اتشغّل فعلًا)
D8 AC  D8 A7  D8 B1  D9 8A
 ج      ا      ر      ي
~~~

كل حرف عربي = بايتين. جدول 437 مبيعرفش كده، فبيرسم كل بايت لوحده حرف من عنده. نفس البايتات اتقرت بـ 437:

~~~text الناتج (اتشغّل فعلًا)
╪¼╪º╪▒┘è ╪▒┘ü╪╣ ╪º┘ä┘å╪│╪«╪⌐ ╪º┘ä╪º╪¡╪¬┘è╪º╪╖┘è╪⌐...
~~~

البايتات صح، الجدول هو الغلط.

---

## ٣. السطر: [[chcp 65001 >nul]]

- [[chcp]] من change code page.
- [[65001]] رقم UTF-8.
- [[>nul]] ارمي الرسالة [[Active code page: 65001]] عشان متظهرش للمستخدم.

من السطر اللي بعده:

~~~text الناتج (اتشغّل فعلًا)
جاري رفع النسخة الاحتياطية...
تم.
~~~

التغيير ده للنافذة دي بس، ولو شغّلت السكربت من CMD مفتوح، النافذة هتفضل على 65001 بعده.

---

## ٤. الفخ: UTF-8 with BOM

بعض المحررات بتحط ٣ بايتات مخفية في أول الملف اسمها **BOM** (Byte Order Mark): [[EF BB BF]]. CMD مبيعرفهاش، فبيلزقها في أول أمر. حفظت الملف بـ BOM وشغّلته بـ [[cmd /c bom.bat]] (نفس طريقة الدبل كليك) والنافذة على 437:

~~~text الناتج (المسار متختصر، اتشغّل فعلًا)
C:\lab>∩╗┐@echo off
'∩╗┐@echo' is not recognized as an internal or external command,
operable program or batch file.

C:\lab>chcp 65001  1>nul

C:\lab>echo جاري رفع النسخة الاحتياطية...
جاري رفع النسخة الاحتياطية...
~~~

الـ [[∩╗┐]] اللي قبل [[@echo]] في السطرين الأولانيين هي البايتات التلاتة دي ([[EF BB BF]]) مقرية بجدول 437. وبعد ما [[chcp 65001]] اشتغل، السطور اللي بعده اتعرضت عربي صح. [[@echo off]] نفسه فشل، فكل أمر بقى بيتطبع قبل ما يتنفذ. نفس الكلام حصل على 720 و 850 و 1252، وعلى 65001 عدّى. ولما شغّلته بطرق تانية النتيجة اختلفت، يعني ممكن يشتغل عندك ويبوظ عند غيرك. الحل: في VS Code بص تحت على اليمين، لازم تبقى **UTF-8** مش **UTF-8 with BOM**.

---

## الخلاصة

| الحاجة | الصح |
|---|---|
| حفظ الملف | UTF-8 من غير BOM |
| أول سطرين | [[@echo off]] وبعده [[chcp 65001 >nul]] |
| الخط | Windows Terminal أو خط فيه عربي، الخط القديم (Raster Fonts) بيطلع مربعات |`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[chcp 65001]] بيغيّر الـ code page بتاع النافذة لـ UTF-8، فالبايتات اللي في الملف تتقري كحروف عربي صح بدل رموز غريبة. و [[>nul]] بيخفي رسالة [[Active code page: 65001]]. التغيير بيفضل في النافذة دي حتى بعد ما السكربت يخلص، والملف نفسه لازم يتحفظ UTF-8 من غير BOM عشان ده يشتغل.",
            "[[echo]] بيطبع الجملة العربي، وبعد [[chcp 65001]] بتطلع مقرية بدل حروف مكسّرة. من غير السطر اللي فوق، على نافذة الـ code page بتاعها 437 أو 720، البايتات بتاعة UTF-8 بتتقري غلط.",
            "سطر عربي تاني بيثبت إن كل الأوامر اللي بعد [[chcp]] في نفس النافذة بتقرا UTF-8، مش السطر الأول بس."
          ],
          sol: R`من غير [[chcp]]: الـ echo العربي هيطلع رموز غريبة زي [[╪¼╪º╪▒┘è]] أو حروف عربي ملخبطة، لأن CMD قرا بايتات UTF-8 بصفحة ترميز قديمة. بعد ما تضيف [[chcp 65001 >nul]]: الجمل هتظهر عربي صح (في Windows Terminal، الكونسول القديم ممكن يعرض الحروف مفصولة أو مقلوبة).

ولو حفظته UTF-8 with BOM، أول سطر غالبًا هيبوظ: هتشوف حاجة زي [['ï»¿@echo' is not recognized as an internal or external command]]، لأن 3 بايتات الـ BOM اتلزقوا في أول [[@echo]] قبل ما chcp يشتغل، وبما إن [[echo off]] مشتغلش هتلاقي كل أمر بيتطبع قبل تنفيذه. جربتها على ويندوز 11 بـ [[cmd /c]] (نفس طريقة الدبل كليك): ده حصل لما الـ code page كانت 437 و 720 (ويندوز عربي) و 850 و 1252، ولما كانت 65001 الملف اشتغل عادي، وبطرق تشغيل تانية النتيجة اختلفت. يعني ممكن يشتغل عندك ويبوظ عند غيرك، فمتحفظش ملف bat بـ BOM أصلًا: رجّعه UTF-8 عادي من شريط VS Code تحت.`
        }
      ]
    }
]);
