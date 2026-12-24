// تكملة تاب cmd: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/cmd/01.js (شرح حقول الدرس في أوله)
MORE("cmd", [
    {
      t: "سكربتات batch جاهزة",
      pre: ["cmd/for /f", "cmd/%~dp0 و %~nx1"],
      l: 3,
      n: R`سكربتات كاملة لمهام حقيقية. اللي بيمسح أو بيغيّر أسامي جرّبه الأول بـ echo قبل الأمر أو بوضع /dry`,
      time: R`حوالي ساعة`,
      goal: [R`تقرا سكربتات كاملة لمهام حقيقية، وتعدّلها لشغلك.`, R`تعرف إمتى batch كفاية، وإمتى تنقل لـ PowerShell.`],
      use: { work: R`باك أب، وتغيير أسماء، وتنضيف: مهام بتتكرر في أي شغل.`, prog: R`تشوف إزاي سكربت حقيقي بيتعامل مع الأخطاء، مش الحالة السعيدة بس.` },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`زرار تنضيف لفولدر واحد`, what: R`نسخة من [[clean-temp.bat]] بتنضّف فولدر واحد بتاعك انت (مثلًا فولدر build أو لوجات مشروع)، والوضع الافتراضي [[/dry]]، والمسح الحقيقي محتاج [[/real]] صريح. و [[if not defined]] على كل متغير في مسار مسح.`, done: R`دبل كليك من غير arguments بيطبع لستة [[would delete]] بس ومفيش ملف بيتمسح، و [[/real]] بيمسح نفس اللستة بالظبط، والتشغيلة التانية بـ [[/real]] مبتلاقيش حاجة ومبتطلعش error.`, sol: R`**الفكرة:** نفس [[clean-temp.bat]] بس لفولدر واحد، والوضع الافتراضي تجربة. المسح محتاج كلمة صريحة.

~~~batch clean-folder.bat
@echo off
setlocal
rem clean-folder.bat [/real]   old .tmp and .log files in ONE folder; default is a dry run
set "TARGET=%~dp0build"
set "DAYS=7"
if not defined TARGET (echo TARGET is empty& exit /b 1)
if not defined DAYS (echo DAYS is empty& exit /b 1)
if not exist "%TARGET%\" (echo not a folder: %TARGET%& exit /b 1)
set "ACTION=echo would delete"
set "MODE=dry run (add /real to delete)"
if /i "%~1"=="/real" (set "ACTION=del /q" & set "MODE=REAL")
echo %MODE%: files older than %DAYS% days in %TARGET%
for %%m in (tmp log) do forfiles /p "%TARGET%" /s /m *.%%m /d -%DAYS% /c "cmd /c %ACTION% @path" 2>nul
echo Done.
pause
~~~

~~~text الناتج (build فيه out.log و cache\a.tmp و app.js قدام ١٠ أيام، و fresh.log جديد)
> clean-folder.bat < nul
dry run (add /real to delete): files older than 7 days in C:\scratch\u15p\p1\build

would delete "C:\scratch\u15p\p1\build\cache\a.tmp"

would delete "C:\scratch\u15p\p1\build\out.log"
Done.
Press any key to continue . . .
> clean-folder.bat /real < nul
REAL: files older than 7 days in C:\scratch\u15p\p1\build


Done.
Press any key to continue . . .
> dir /b /s build
C:\scratch\u15p\p1\build\app.js
C:\scratch\u15p\p1\build\cache
C:\scratch\u15p\p1\build\fresh.log
> clean-folder.bat /real < nul
REAL: files older than 7 days in C:\scratch\u15p\p1\build
Done.
Press any key to continue . . .
~~~

- **الافتراضي آمن:** [[ACTION]] بيبدأ [[echo would delete]]، ومبيبقاش [[del /q]] غير لو أول argument [[/real]]. الدبل كليك (من غير arguments) = تجربة دايمًا.
- **[[if not defined]] على [[TARGET]] و [[DAYS]]:** لو حد عدّل السطر وفضّاه بالغلط، السكربت يقف بدل ما يمسح من جذر الدرايف (تمرين ١ في الدرس).
- **[[if not exist "%TARGET%\"]]:** فولدر حقيقي، والـ [[\]] هنا جوه [[if]] مش [[forfiles]] (فخ تمرين ٢).
- **[[%~dp0build]]:** الفولدر جنب السكربت، فمش مهم انت فاتح النافذة فين. غيّره لفولدرك.
- **التشغيلة التانية:** [[forfiles]] ملقاش حاجة فطبع [[ERROR: No files found...]] على stderr، و [[2>nul]] خفاها. النتيجة سطرين عاديين ومفيش error.
- [[app.js]] قديم بس اتساب: الامتدادين بس.` },
        { lvl: 'صغير', t: R`جدوله`, what: R`خد [[backup-date.bat]] وخليه يشتغل كل يوم بـ [[schtasks /create ... /sc daily /st 21:00]] (الأمر في شرح الدرس، وجرّبه في VM أو Windows Sandbox لو مش عايز تلمس جهازك). شيل منه أي [[pause]]، واتأكد إن كود الخروج صفر عند النجاح.`, done: R`[[schtasks /query /tn ... /v /fo list]] بيقول [[Last Result: 0]] بعد [[schtasks /run]] (القيم دي من وثائق schtasks)، والـ zip اتعمل في الوقت المظبوط. ولو غيّرت المصدر لمسار غلط، [[Last Result]] بقى [[1]].`, sol: R`**المطلوب جزءين:** سكربت جاهز للجدولة، وأمر الجدولة.

**١. السكربت:** [[backup-keep.bat]] (المشروع اللي بعده) مفيهوش [[pause]]، وأكواده ثابتة. اتجرّب بإيدي بنفس الطريقة اللي المهمة هتشغّله بيها:

~~~text الناتج (USERPROFILE متوجّه لفولدر تجربة)
> backup-keep.bat work & call echo errorlevel=%^errorlevel%
Saved C:\scratch\u15p\p4\home\backups\work_2026-12-23_07-24.zip
errorlevel=0
> backup-keep.bat nope & call echo errorlevel=%^errorlevel%
Source folder not found: nope
errorlevel=1
~~~

- مفيش أي سطر بيستنى زرار، فالمهمة مش هتعلّق.
- الكود 0 لما ينجح و 1 لما المصدر غلط. ده الرقم اللي هيظهر في [[Last Result]].
- **المسارات كاملة:** المهمة بتبدأ في [[C:\Windows\System32]] مش في فولدر السكربت، فأي مسار نسبي هيدوّر هناك. [[backup-keep.bat]] بياخد [[SRC]] كامل، و [[DEST]] مبني من [[%USERPROFILE%]].

**٢. الجدولة (من وثائق schtasks، متشغّلتش على جهاز التجربة):**

~~~cmd
schtasks /create /tn "daily backup" /tr "\"C:\Users\ali\scripts\backup-keep.bat\" \"C:\Users\ali\Documents\work\" 7" /sc daily /st 21:00
schtasks /run /tn "daily backup"
schtasks /query /tn "daily backup" /v /fo list
~~~

- [[/tr]] فيه الأمر كامل، والتنصيص الداخلي بـ [[\"]] عشان المسارات اللي فيها مسافات.
- [[/sc daily /st 21:00]]: كل يوم الساعة ٩ بالليل.
- [[schtasks /run]] يشغّلها دلوقتي من غير ما تستنى، و [[/query /v /fo list]] بيطلّع تفاصيلها ومنها [[Last Result]] (0 = نجح).
- جرّب الجزء ده في VM أو Windows Sandbox. وبعدها [[schtasks /delete /tn "daily backup" /f]] يمسحها.` },
        { lvl: 'متوسط', t: R`مرقّم صور لأكتر من نوع`, what: R`[[rename-files.bat]] بيشتغل على jpg و jpeg و png مع بعض بترتيب التاريخ (لستة واحدة من [[dir /b /a-d /od *.jpg *.jpeg *.png]] أو PowerShell)، وفيه [[/dry]]، وعدد الخانات بيتحدد من عدد الملفات، وبيرفض بأدب الأسامي اللي فيها [[!]] (يطبعها ويكمّل).`, done: R`على ١٠٠٠ ملف الأسامي [[photo_0001]] لـ [[photo_1000]] ومفيش duplicate، وعلى فولدر فيه [[wow!.jpg]] بيطبع اسمه كـ «اتساب» والباقي اتغيّر، والتشغيلة التانية بنفس البادئة مبتغيّرش حاجة.`, sol: R`**الفكرة:** لستة واحدة لكل الأنواع بالتاريخ، وكل ملف في دالة والـ delayed expansion مقفول، والأسامي اللي فيها [[!]] تتساب برسالة.

~~~batch rename-multi.bat
@echo off
setlocal disabledelayedexpansion
rem rename-multi.bat [PREFIX] [/dry]   jpg + jpeg + png, oldest first, one list
set "PREFIX=%~1"
if "%PREFIX%"=="" set "PREFIX=photo"
if /i "%PREFIX%"=="/dry" (set "PREFIX=photo" & set "DRY=1")
if /i "%~2"=="/dry" set "DRY=1"
set COUNT=0
for /f %%c in ('dir /b /a-d *.jpg *.jpeg *.png 2^>nul ^| find /c /v ""') do set COUNT=%%c
set W=3
if %COUNT% gtr 999 set W=4
set N=0
set DONE=0
set SKIPPED=0
for /f "delims=" %%f in ('dir /b /a-d /od *.jpg *.jpeg *.png 2^>nul') do call :one "%%f"
echo renamed %DONE%, skipped %SKIPPED%, total %COUNT%
exit /b 0

:one
set "F=%~1"
if not "%F:!=%"=="%F%" (echo skipped: "%F%" has ! in its name& set /a SKIPPED+=1& exit /b 0)
set /a N+=1
set "NUM=0000%N%"
call set "NUM=%%NUM:~-%W%%%"
set "NEW=%PREFIX%_%NUM%%~x1"
if /i "%F%"=="%NEW%" exit /b 0
if defined DRY (echo ren "%F%" "%NEW%"& exit /b 0)
ren "%F%" "%NEW%" && set /a DONE+=1
exit /b 0
~~~

~~~text الناتج (beach.png ثم wow!.jpg ثم cat.jpg ثم dog.jpeg بالترتيب ده في التاريخ)
> rename-multi.bat trip /dry & dir /b
ren "beach.png" "trip_001.png"
skipped: "wow!.jpg" has ! in its name
ren "cat.jpg" "trip_002.jpg"
ren "dog.jpeg" "trip_003.jpeg"
renamed 0, skipped 1, total 4
beach.png
cat.jpg
dog.jpeg
rename-multi.bat
wow!.jpg
> rename-multi.bat trip & dir /b
skipped: "wow!.jpg" has ! in its name
renamed 3, skipped 1, total 4
rename-multi.bat
trip_001.png
trip_002.jpg
trip_003.jpeg
wow!.jpg
> rename-multi.bat trip
skipped: "wow!.jpg" has ! in its name
renamed 0, skipped 1, total 4
(فولدر فيه ٤٠٠ jpg و ٣٠٠ jpeg و ٣٠٠ png، اتشغّل في 11.4 ثانية)
> rename-multi.bat
renamed 1000, skipped 0, total 1000
> dir /b photo_*.* | find /c /v ""
1000
> dir /b photo_0001.* photo_1000.*
photo_0001.jpg
photo_1000.png
~~~

- **[[dir /b /a-d /od *.jpg *.jpeg *.png]]:** [[dir]] بيرتّب الأنواع التلاتة مع بعض بالتاريخ (اتأكدت: png قديم طلع قبل jpg أحدث). و [[*.jpg]] مبيمسكش [[.jpeg]].
- **[[call :one "%%f"]] و [[disabledelayedexpansion]]:** الاسم وصل الدالة سليم، و [[photo!.jpg]] أو [[wow!.jpg]] مبيتاكلوش.
- **اكتشاف الـ [[!]]:** [[if not "%F:!=%"=="%F%"]]: [[%F:!=%]] = الاسم بعد ما تشيل كل [[!]]. لو اختلف عن الأصلي، يبقى كان فيه. ده شغال لأن الـ delayed expansion مقفول، فالـ [[!]] حرف عادي.
- **[[call set "NUM=%%NUM:~-%W%%%"]]:** محتاجين [[W]] جوه القص ومن غير delayed expansion. الـ [[call]] بيعمل قراية تانية: الأولى بتحوّل [[%%]] لـ [[%]] و [[%W%]] لـ [[4]]، والتانية بتقص.
- **[[if /i "%F%"=="%NEW%" exit /b 0]]:** لو الملف اسمه أصلًا الاسم المطلوب، سيبه. ده اللي خلّى التشغيلة التانية [[renamed 0]].
- **[[ren ... && set /a DONE+=1]]:** العدّاد بيعدّ اللي نجح بس (عكس [[Renamed 3 files]] الكداب في تمرين ٢ في الدرس).
- **[[%~x1]]:** كل ملف بيحتفظ بامتداده. والترقيم واحد للكل.` },
        { lvl: 'متوسط', t: R`باك أب بيحتفظ بآخر N`, what: R`[[backup-date.bat]] بياخد عدد النسخ اللي تفضل كـ argument تاني (افتراضي ٣)، ويمسح الزيادة بـ [[for /f "skip=N"]] على [[dir /b /o-n]]، وبيتأكد إن عدد الملفات في الـ zip = عدد ملفات المصدر (تمرين «اكتب اختبار» في الدرس).`, done: R`بعد ٧ تشغيلات في دقايق مختلفة فاضل ٣ zips بس لنفس الفولدر، و zip لفولدر تاني في نفس المكان متلمسش، ولو مسحت ملف من الـ zip يدويًا وقارنت بيطلع [[Backup INCOMPLETE]] وكود [[2]].`, sol: R`**الفكرة:** [[backup-date.bat]] + عدد النسخ argument + فحص العدد بعد الضغط، والفحص دالة تقدر تناديها لوحدها.

~~~batch backup-keep.bat
@echo off
setlocal
rem backup-keep.bat SRC [KEEP]          zip SRC into %USERPROFILE%\backups, keep the newest KEEP (default 3)
rem backup-keep.bat :verify ZIP SRC     only compare the file counts
if "%~1"==":verify" (call :verify "%~2" "%~3" & exit /b)
set "SRC=%~1"
set "KEEP=%~2"
if not defined KEEP set "KEEP=3"
if not defined SRC (echo usage: backup-keep SRC [KEEP]& exit /b 1)
if not exist "%SRC%\" (echo Source folder not found: %SRC%& exit /b 1)
set "DEST=%USERPROFILE%\backups"
for %%F in ("%SRC%") do set "NAME=%%~nxF"
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd_HH-mm"') do set "STAMP=%%i"
if not exist "%DEST%" mkdir "%DEST%"
set "ZIP=%DEST%\%NAME%_%STAMP%.zip"
tar -a -c -f "%ZIP%" -C "%SRC%" .
if errorlevel 1 (del "%ZIP%" 2>nul & echo Backup FAILED& exit /b 2)
call :verify "%ZIP%" "%SRC%" || exit /b 2
echo Saved %ZIP%
for /f "skip=%KEEP% delims=" %%z in ('dir /b /o-n "%DEST%\%NAME%_????-??-??_??-??.zip"') do del "%DEST%\%%z"
exit /b 0

:verify
for /f %%n in ('tar -tf "%~1" ^| findstr /v /e /c:"/" ^| find /c /v ""') do set INZIP=%%n
for /f %%n in ('dir /b /s /a-d "%~2" ^| find /c /v ""') do set INSRC=%%n
if not "%INZIP%"=="%INSRC%" (echo Backup INCOMPLETE: %INZIP% of %INSRC% files& exit /b 2)
exit /b 0
~~~

~~~text الناتج (USERPROFILE متوجّه لـ home، و backups فيه ٦ zips قديمة لـ work وواحد لـ work_old)
> dir /b home\backups
work_2026-10-01_09-00.zip
work_2026-10-02_09-00.zip
work_2026-10-03_09-00.zip
work_2026-10-04_09-00.zip
work_2026-10-05_09-00.zip
work_2026-10-06_09-00.zip
work_old_2026-01-01_09-00.zip
> backup-keep.bat work & call echo errorlevel=%^errorlevel%
Saved C:\scratch\u15p\p4\home\backups\work_2026-12-23_07-24.zip
errorlevel=0
> dir /b home\backups
work_2026-10-05_09-00.zip
work_2026-10-06_09-00.zip
work_2026-12-23_07-24.zip
work_old_2026-01-01_09-00.zip
~~~

فضل ٣ لـ [[work]] (الجديد واتنين قبله)، و [[work_old]] متلمسش. الـ ٦ القديمة اتعملت بأسامي فيها تواريخ مختلفة بدل ما أستنى ٦ دقايق.

**فخ ظهر في التجربة:** النمط اللي في الدرس [[%NAME%_*.zip]] كان هيمسك [[work_old]]:

~~~text الناتج
> dir /b "home\backups\work_*.zip"
work_2026-10-05_09-00.zip
work_2026-10-06_09-00.zip
work_2026-12-23_07-24.zip
work_old_2026-01-01_09-00.zip
~~~

[[work_*]] = «يبدأ بـ work_»، و [[work_old_...]] بيبدأ بيها. لو كان اتمسح بيه، الـ zips بتاعة فولدر تاني كانت هتتعدّ وتتمسح. السكربت بيستخدم [[%NAME%_????-??-??_??-??.zip]]: كل [[?]] = حرف واحد بالظبط، فالشكل لازم يبقى تاريخ ووقت بعد الاسم على طول.

**فحص العدد على zip ناقص** (اتعمل بـ [[tar -a -c -f bad.zip -C work notes.txt]]، فيه ملف من اتنين):

~~~text الناتج
> backup-keep.bat :verify bad.zip work & call echo errorlevel=%^errorlevel%
Backup INCOMPLETE: 1 of 2 files
errorlevel=2
> backup-keep.bat nope & call echo errorlevel=%^errorlevel%
Source folder not found: nope
errorlevel=1
~~~

- **[[if "%~1"==":verify" (call :verify ...)]]:** أول argument بيختار الدالة (نفس فكرة [[lib.bat]] في الوحدة اللي فاتت). كده تقدر تختبر الفحص على zip بايظ من غير ما تبوّظ باك أب حقيقي.
- **[[call :verify ... || exit /b 2]]:** الدالة بترجّع 2 لو العدد مختلف، و [[||]] بيوقف قبل الـ retention. مش منطقي تمسح نسخ قديمة سليمة عشان نسخة جديدة ناقصة.
- **[[del "%ZIP%"]] في فرع فشل الـ tar:** الـ zip الفاضي اللي ظهر في تمرين ٢ في الدرس مبيفضلش.` },
        { lvl: 'كبير', t: R`أداة باك أب متينة`, what: R`[[backup-tool.bat SRC DEST KEEP]] (و [[/dry]] اختياري في الآخر): بيفحص كل argument (فاضي، مسار فيه مسافة، مسار ملف مش فولدر)، والتاريخ من [[Get-Date -Format]]، و zip بـ [[tar]]، وفحص العدد، و retention، ولوج [[backup.log]] **بره** فولدر المصدر فيه سطر لكل خطوة بالوقت والنتيجة، وأكواد خروج ثابتة (٠ نجح، ١ arguments غلط، ٢ الضغط أو الفحص فشل). ومعاه [[test-backup.bat]] بيعمل فولدرات تجربة في TEMP ويطبع PASS أو FAIL لكل حالة. من الدروس الأربعة الأولى.`, done: R`[[test-backup.bat]] بيطبع PASS لـ ٦ حالات على الأقل (طبيعي، مسار مش موجود، مسار ملف، مسافة في الاسم، تشغيل مرتين ورا بعض، [[/dry]] مبيعملش zip). واللوج فيه سطر لكل خطوة، ومفيش [[pause]] بيوقّف التشغيل من غير شاشة.`, ext: R`زوّد نسخة على درايف تاني أو فولدر OneDrive، وإيميل أو إشعار لو فشل (نادي PowerShell لسطر الإرسال)، وجدوله بـ schtasks في VM الأول.`, sol: R`**الفكرة:** المشروع اللي فات + فحص كل argument + لوج لكل خطوة بره المصدر + أكواد ثابتة + اختبار أوتوماتيك.

~~~batch backup-tool.bat
@echo off
setlocal
rem backup-tool.bat SRC DEST [KEEP] [/dry]
rem exit codes: 0 ok, 1 bad arguments, 2 zip or check failed
set "SRC=%~1"
set "DEST=%~2"
set "KEEP=%~3"
set "DRY="
if /i "%~3"=="/dry" (set "KEEP=" & set "DRY=1")
if /i "%~4"=="/dry" set "DRY=1"
if not defined KEEP set "KEEP=3"
if not defined SRC goto usage
if not defined DEST goto usage
for /f "delims=0123456789" %%x in ("%KEEP%") do goto usage
if %KEEP% lss 1 goto usage
if not exist "%SRC%\" (echo not a folder: %SRC%& exit /b 1)
for %%F in ("%SRC%") do (set "SRC=%%~fF" & set "NAME=%%~nxF")
if not exist "%DEST%\" mkdir "%DEST%" 2>nul || (echo cannot create: %DEST%& exit /b 1)
for %%F in ("%DEST%") do set "DEST=%%~fF"
set "LOG=%DEST%\backup.log"
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd_HH-mm-ss"') do set "STAMP=%%i"
set "ZIP=%DEST%\%NAME%_%STAMP%.zip"
call :log start "%SRC%" keep=%KEEP%
if defined DRY (echo would create "%ZIP%"& call :log dry-run, nothing written& exit /b 0)
tar -a -c -f "%ZIP%" -C "%SRC%" .
if errorlevel 1 (del "%ZIP%" 2>nul & call :log FAILED tar & echo Backup FAILED& exit /b 2)
call :log zipped "%ZIP%"
for /f %%n in ('tar -tf "%ZIP%" ^| findstr /v /e /c:"/" ^| find /c /v ""') do set INZIP=%%n
for /f %%n in ('dir /b /s /a-d "%SRC%" ^| find /c /v ""') do set INSRC=%%n
if not "%INZIP%"=="%INSRC%" (call :log INCOMPLETE zip=%INZIP% src=%INSRC% & echo Backup INCOMPLETE: %INZIP% of %INSRC% files& exit /b 2)
call :log checked files=%INZIP%
for /f "skip=%KEEP% delims=" %%z in ('dir /b /o-n "%DEST%\%NAME%_????-??-??_??-??-??.zip"') do (
    del "%DEST%\%%z"
    call :log removed "%%z"
)
call :log done
echo Saved %ZIP% (%INZIP% files)
exit /b 0

:usage
echo usage: backup-tool SRC DEST [KEEP] [/dry]   (KEEP = 1 or more, default 3) 1>&2
exit /b 1

:log
>> "%LOG%" echo %date% %time: =0% %*
exit /b 0
~~~

~~~batch test-backup-tool.bat
@echo off
setlocal
set "TOOL=%~dp0backup-tool.bat"
set "LAB=%TEMP%\bt-test"
if exist "%LAB%" rd /s /q "%LAB%"
mkdir "%LAB%\work\sub" "%LAB%\my docs" "%LAB%\work_old"
cd /d "%LAB%"
echo n> work\notes.txt
echo i> work\sub\in.txt
echo d> "my docs\a.txt"
echo o> work_old\x.txt
set fails=0

call "%TOOL%" work out >nul 2>&1
call :check "normal" 0
call :zips work 1

call "%TOOL%" nope out >nul 2>&1
call :check "missing folder" 1

call "%TOOL%" work\notes.txt out >nul 2>&1
call :check "a file, not a folder" 1

call "%TOOL%" "my docs" out >nul 2>&1
call :check "space in the name" 0
call :zips "my docs" 1

call "%TOOL%" work out 3 /dry >nul 2>&1
call :check "/dry exit code" 0
call :zips work 1

ping -n 2 127.0.0.1 >nul
call "%TOOL%" work out >nul 2>&1
call :check "second run" 0
call :zips work 2

call "%TOOL%" work_old out >nul 2>&1
ping -n 2 127.0.0.1 >nul
call "%TOOL%" work out 2 >nul 2>&1
call :check "keep 2" 0
call :zips work 2
call :zips work_old 1

call "%TOOL%" work out abc >nul 2>&1
call :check "bad KEEP" 1
call "%TOOL%" >nul 2>&1
call :check "no arguments" 1

echo fails=%fails%
exit /b %fails%

:check
set rc=%errorlevel%
if "%rc%"=="%~2" (echo PASS %~1) else (echo FAIL %~1: exit %rc%, want %~2& set /a fails+=1)
exit /b 0

:zips
set Z=0
for /f %%n in ('dir /b "out\%~1_????-??-??_??-??-??.zip" 2^>nul ^| find /c /v ""') do set Z=%%n
if "%Z%"=="%~2" (echo PASS   %~1 zips = %~2) else (echo FAIL   %~1 zips = %Z%, want %~2& set /a fails+=1)
exit /b 0
~~~

~~~text الناتج (TEMP متوجّه لفولدر تجربة)
> test-backup-tool.bat & call echo errorlevel=%^errorlevel%
PASS normal
PASS   work zips = 1
PASS missing folder
PASS a file, not a folder
PASS space in the name
PASS   my docs zips = 1
PASS /dry exit code
PASS   work zips = 1
PASS second run
PASS   work zips = 2
PASS keep 2
PASS   work zips = 2
PASS   work_old zips = 1
PASS bad KEEP
PASS no arguments
fails=0
errorlevel=0
> type out\backup.log      (أول تشغيلة، والـ dry، وآخر تشغيلة)
Wed 12/23/2026 07:24:40.29 start "C:\scratch\u15p\tmp5\bt-test\work" keep=3
Wed 12/23/2026 07:24:40.32 zipped "C:\scratch\u15p\tmp5\bt-test\out\work_2026-12-23_07-24-40.zip"
Wed 12/23/2026 07:24:40.43 checked files=2
Wed 12/23/2026 07:24:40.46 done
...
Wed 12/23/2026 07:24:41.57 start "C:\scratch\u15p\tmp5\bt-test\work" keep=3
Wed 12/23/2026 07:24:41.57 dry-run, nothing written
...
Wed 12/23/2026 07:24:45.24 start "C:\scratch\u15p\tmp5\bt-test\work" keep=2
Wed 12/23/2026 07:24:45.26 zipped "C:\scratch\u15p\tmp5\bt-test\out\work_2026-12-23_07-24-45.zip"
Wed 12/23/2026 07:24:45.36 checked files=2
Wed 12/23/2026 07:24:45.38 removed "work_2026-12-23_07-24-40.zip"
Wed 12/23/2026 07:24:45.38 done
> backup-tool.bat "...\my docs" "...\out"
Saved C:\scratch\u15p\tmp5\bt-test\out\my docs_2026-12-23_07-24-46.zip (1 files)
> backup-tool.bat "...\work" "...\out" /dry
would create "C:\scratch\u15p\tmp5\bt-test\out\work_2026-12-23_07-24-46.zip"
> backup-tool.bat & call echo errorlevel=%^errorlevel%
usage: backup-tool SRC DEST [KEEP] [/dry]   (KEEP = 1 or more, default 3)
errorlevel=1
~~~

- **الأكواد:** 1 لأي argument غلط (فاضي، مش فولدر، KEEP مش رقم)، و 2 لو الضغط أو الفحص فشل، و 0 نجح. الاختبار بيتأكد من كل واحد.
- **[[/dry]] في المكان التالت أو الرابع:** [[if /i "%~3"=="/dry"]] بيفضّي [[KEEP]] عشان ميتقريش كرقم.
- **[[%%~fF]]:** المسار الكامل، فاللوج واضح حتى لو اتبعت [[work]] نسبي.
- **الثواني في [[STAMP]]:** ([[HH-mm-ss]]) عشان تشغيلتين في نفس الدقيقة ميكتبوش على نفس الـ zip. والاختبار بيستنى ثانية بـ [[ping -n 2]] قبل التشغيلة التانية.
- **[[:log]]:** سطر لكل خطوة، و [[%time: =0%]] عشان الساعة قبل ١٠ متبقاش بمسافة. اللوج في [[DEST]] مش في المصدر، فمبيدخلش في الـ zip ولا في عدّ الملفات.
- **[[:zips]] في الاختبار بنفس نمط [[????]]:** فبيعدّ zips الفولدر ده بس، وحالة [[keep 2]] أثبتت إن [[work_old]] متلمسش.
- **مفيش [[pause]]:** يشتغل من Task Scheduler أو من اختبار من غير ما يعلّق.
- **حدود:** لو [[DEST]] جوه [[SRC]] نفسه، الـ zips هتدخل في الباك أب اللي بعده. زوّد فحص لده لو هتديه لحد تاني.` },
        { lvl: 'كبير', t: R`زرار مزامنة لفريق مش تقني`, what: R`[[git-backup.bat]] نسخة شغل: اللوج في [[%LOCALAPPDATA%]] مش جوه الريبو، وملف قفل ([[backup.lock]]) يمنع تشغيلتين في نفس الوقت ويتمسح حتى لو حصل فشل، و [[%SystemRoot%\System32\timeout.exe]] بالمسار الكامل، ورسالة واضحة لكل نوع فشل (مفيش نت، conflict، مفيش صلاحية). ومعاه launcher لأي جزء محتاج PowerShell. من دروس git-backup.bat و «batch ولا PowerShell؟».`, done: R`اختبار بريبو bare في TEMP بيطبع PASS لـ: تعديل اترفع، مفيش تعديل، ريموت مش موجود (كود ١)، تشغيلتين ورا بعض وواحدة لسه شغالة (التانية بتقول «في تشغيلة تانية» وتخرج). وبعد ١٠ تشغيلات من غير تعديل عدد الـ commits مزادش.`, ext: R`زوّد فحص إن مفيش ملفات أكبر من حجم معيّن أو فيها أسرار قبل الـ commit، وخلّيه يشتغل من Task Scheduler كل ساعة.`, sol: R`**الفكرة:** [[git-backup.bat]] بعد ما اتسدّت ثغراته: اللوج والقفل بره الريبو، وقفل حقيقي، ورسالة مفهومة لكل نوع فشل، وفحص تعارض بعد الـ pull.

**فخ ظهر في التجربة قبل ما أبدأ:** [[git-backup.bat]] بتاع الدرس في الحالة دي: حد تاني رفع تعديل على نفس السطر، وانت عندك تعديل مش متسجّل:

~~~text الناتج (السكربت الأصلي)
exit=0
--- notes.txt on origin now:
<<<<<<< Updated upstream
from other
=======
from me
>>>>>>> Stashed changes
~~~

[[git pull --rebase --autostash]] رجّع 0 مع إن إرجاع الـ stash عمل تعارض (git بيقول [[Your local changes are stashed, however applying them resulted in conflicts.]] بس الكود صفر). وبعدها [[git add -A]] و commit و push رفعوا الملف بعلامات التعارض للكل. عشان كده فيه فحص [[git diff --name-only --diff-filter=U]] بعد الـ pull.

~~~batch git-sync.bat
@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
set "HOME_DIR=%LOCALAPPDATA%\git-sync"
if not exist "%HOME_DIR%\" mkdir "%HOME_DIR%"
set "LOG=%HOME_DIR%\sync.log"
set "OUT=%HOME_DIR%\last-git.txt"
set "LOCK=%HOME_DIR%\sync.lock"
2>nul mkdir "%LOCK%" || (
    echo في تشغيلة تانية شغالة دلوقتي. استنى تخلص وجرّب تاني.
    echo لو متأكد إن مفيش حاجة شغالة: امسح الفولدر "%LOCK%"
    call :log busy
    exit /b 3
)
call :main
set RC=%errorlevel%
rd "%LOCK%" 2>nul
call :log exit %RC%
if not "%RC%"=="0" pause
exit /b %RC%

:main
git pull --rebase --autostash origin main > "%OUT%" 2>&1 || (call :explain pull & exit /b 1)
for /f "delims=" %%f in ('git diff --name-only --diff-filter=U') do (
    echo فيه تعارض في %%f بين نسختك ونسخة اترفعت قبلك. متكملش، كلّم المسؤول.
    call :log conflict "%%f"
    exit /b 1
)
git add -A
git diff --cached --quiet
if not errorlevel 1 (
    echo مفيش تغييرات جديدة.
    call :log no-changes
    exit /b 0
)
git commit -q -m "sync: %date% %time%" > "%OUT%" 2>&1 || (call :explain commit & exit /b 1)
git push -q origin main > "%OUT%" 2>&1 || (call :explain push & exit /b 1)
echo تم رفع التعديلات.
call :log pushed
"%SystemRoot%\System32\timeout.exe" /t 3 >nul 2>&1
exit /b 0

:explain
findstr /i /c:"403" /c:"Permission denied" /c:"declined" "%OUT%" >nul && (
    echo مالكش صلاحية ترفع على الريبو ده. كلّم المسؤول.
    call :log no-permission %1
    exit /b 0
)
findstr /i /c:"Could not resolve host" /c:"unable to access" /c:"timed out" "%OUT%" >nul && (
    echo مفيش نت أو السيرفر مش بيرد. اتأكد من النت وجرّب تاني.
    call :log no-network %1
    exit /b 0
)
findstr /i /c:"CONFLICT" /c:"rejected" "%OUT%" >nul && (
    echo فيه تعارض مع تعديلات حد تاني. كلّم المسؤول.
    call :log conflict %1
    exit /b 0
)
echo حصل خطأ في خطوة %1. التفاصيل في "%OUT%"
call :log failed %1
exit /b 0

:log
>> "%LOG%" echo %date% %time: =0% %*
exit /b 0
~~~

~~~batch test-sync.bat
@echo off
setlocal
set "HERE=%~dp0"
set "LAB=%TEMP%\gs-test"
set "LOCALAPPDATA=%LAB%\appdata"
if exist "%LAB%" rd /s /q "%LAB%"
mkdir "%LAB%"
cd /d "%LAB%"
git init -q --bare -b main origin.git
call :clone me
call :clone other
cd /d "%LAB%\me"
echo first> notes.txt
git add notes.txt
git commit -q -m first
git push -q origin main 2>nul
copy "%HERE%git-sync.bat" . >nul
set fails=0

echo edit>> notes.txt
call :case "edit is pushed" 0
call :case "no edit" 0

for /f %%n in ('git rev-list --count HEAD') do set BEFORE=%%n
for /l %%i in (1,1,10) do call git-sync.bat <nul >nul 2>&1
for /f %%n in ('git rev-list --count HEAD') do set AFTER=%%n
if "%BEFORE%"=="%AFTER%" (echo PASS 10 runs, no edit: commits stay %AFTER%) else (echo FAIL 10 runs: %BEFORE% became %AFTER%& set /a fails+=1)

mkdir "%LOCALAPPDATA%\git-sync\sync.lock"
echo edit2>> notes.txt
call :case "another run holds the lock" 3
rd "%LOCALAPPDATA%\git-sync\sync.lock"

pushd "%LAB%\other"
git pull -q origin main 2>nul
echo from other> notes.txt
git commit -q -am "other edits notes"
git push -q origin main 2>nul
popd
echo from me> notes.txt
call :case "same line edited by two people" 1
git show origin/main:notes.txt | findstr /c:"<<<<<<<" >nul && (echo FAIL conflict markers reached origin& set /a fails+=1) || (echo PASS   no conflict markers on origin)
git reset -q --hard origin/main
git stash drop -q 2>nul

> "%LAB%\origin.git\hooks\pre-receive" echo #!/bin/sh
>> "%LAB%\origin.git\hooks\pre-receive" echo echo "Permission denied: read-only for this user" ^>^&2
>> "%LAB%\origin.git\hooks\pre-receive" echo exit 1
echo edit3>> notes.txt
call :case "push not allowed" 1
del "%LAB%\origin.git\hooks\pre-receive"

git remote set-url origin https://github.invalid/team/notes.git
call :case "no network" 1

echo fails=%fails%
exit /b %fails%

:clone
git clone -q origin.git %1 2>nul
git -C %1 config user.name ali
git -C %1 config user.email ali@example.com
exit /b 0

:case
echo --- %~1
call git-sync.bat <nul
set rc=%errorlevel%
if "%rc%"=="%~2" (echo PASS %~1) else (echo FAIL %~1: exit %rc%, want %~2& set /a fails+=1)
exit /b 0
~~~

~~~text الناتج (TEMP متوجّه لفولدر تجربة، اتشغّل في 23.7 ثانية)
--- edit is pushed
تم رفع التعديلات.
PASS edit is pushed
--- no edit
مفيش تغييرات جديدة.
PASS no edit
PASS 10 runs, no edit: commits stay 2
--- another run holds the lock
في تشغيلة تانية شغالة دلوقتي. استنى تخلص وجرّب تاني.
لو متأكد إن مفيش حاجة شغالة: امسح الفولدر "C:\scratch\u15p\tmp6\gs-test\appdata\git-sync\sync.lock"
PASS another run holds the lock
--- same line edited by two people
فيه تعارض في notes.txt بين نسختك ونسخة اترفعت قبلك. متكملش، كلّم المسؤول.
Press any key to continue . . .
PASS same line edited by two people
PASS   no conflict markers on origin
--- push not allowed
مالكش صلاحية ترفع على الريبو ده. كلّم المسؤول.
Press any key to continue . . .
PASS push not allowed
--- no network
مفيش نت أو السيرفر مش بيرد. اتأكد من النت وجرّب تاني.
Press any key to continue . . .
PASS no network
fails=0
~~~

~~~text اللوج: %LOCALAPPDATA%\git-sync\sync.log (أوله وآخره)
Wed 12/23/2026 07:25:44.42 pushed
Wed 12/23/2026 07:25:44.45 exit 0
Wed 12/23/2026 07:25:44.99 no-changes
Wed 12/23/2026 07:25:44.99 exit 0
...
Wed 12/23/2026 07:25:50.65 busy
Wed 12/23/2026 07:25:52.08 conflict "notes.txt"
Wed 12/23/2026 07:25:52.08 exit 1
Wed 12/23/2026 07:25:53.25 no-permission push
Wed 12/23/2026 07:25:53.26 exit 1
Wed 12/23/2026 07:26:05.63 no-network pull
Wed 12/23/2026 07:26:05.63 exit 1
~~~

- **القفل بـ [[mkdir]]:** [[2>nul mkdir "%LOCK%" || (...)]]. إنشاء فولدر عملية واحدة: لو تشغيلتين حاولوا في نفس اللحظة، واحدة بس هتنجح. لو عملته بـ [[if exist lock]] وبعدين [[echo > lock]]، الاتنين ممكن يعدّوا الـ [[if]] قبل ما أي واحد يكتب.
- **القفل بيتشال في كل الحالات:** الشغل كله في [[call :main]]، وبعده [[rd "%LOCK%"]] مهما كان الكود. أي [[exit /b]] جوه [[:main]] بيرجع لهنا مش بيخرج من السكربت.
- **لو النافذة اتقفلت بالـ X وهو شغال:** القفل هيفضل. عشان كده رسالة «في تشغيلة تانية» بتقول الفولدر فين وتمسحه إزاي.
- **[[:explain]]:** أخطاء git بتتحفظ في [[last-git.txt]] و [[findstr]] بيدوّر فيها على كلمات معروفة. الصلاحية الأول لأن رسالة الـ 403 من سيرفر HTTPS شكلها [[fatal: unable to access ...: The requested URL returned error: 403]]، يعني فيها [[unable to access]] كمان (الشكل ده من رسايل git المعروفة، متجرّبش هنا لأنه محتاج سيرفر حقيقي).
- **حالة «مالكش صلاحية»** اتعملت بـ pre-receive hook في الريبو الـ bare بيرفض أي push بـ [[Permission denied]]. ريبو حقيقي على GitHub بيرفض بـ 403، والكلمة دي في نفس السطر.
- **حالة «مفيش نت»:** [[github.invalid]] مبيتحلّش أبدًا. على جهاز التجربة أخدت حوالي ١٢ ثانية لحد ما git استسلم.
- **١٠ تشغيلات من غير تعديل:** عدد الـ commits فضل ٢. اللوج بره الريبو، فمبيعملش «تعديل» كل مرة (فخ تمرين ٤ في الدرس).
- **[[timeout.exe]] بالمسار الكامل** و [[>nul 2>&1]]: من Git Bash أو مع [[< nul]] مبيطبعش حاجة غريبة (تمرين ٦).
- **مش متعمول:** فحص الأسرار والحجم قبل الـ commit والجدولة كل ساعة (دي الإضافات).` },
        { lvl: 'فكرة', t: R`عدّة المكتب`, what: R`[[menu.bat]] بقايمة [[choice]] بتجمع سكربتات الوحدة (باك أب، تنضيف، ترقيم صور، مزامنة) لحد مش مبرمج في مكتب صغير، وكل اختيار بيقول هيعمل إيه قبل ما يعمله، وكل حاجة بتتسجّل في لوج واحد. انت اللي بتختار المهام حسب الناس اللي هتستخدمها.`, done: R`حد تاني (مش انت) استخدمها أسبوع من غير ما يسألك، وكل اختيار خطير بيطلب تأكيد، واللوج بيقولك كل حاجة اتعملت إمتى وبكود إيه.`, ext: R`لما القايمة تكبر عن ٦ اختيارات أو تحتاج JSON أو HTTP، انقل الشغل لموديول PowerShell وسيب [[menu.bat]] launcher بس.`, sol: R`**الفكرة:** قايمة بـ [[choice]] بتنادي سكربتات الوحدة. كل اختيار بيقول هيعمل إيه، والخطير بيسأل، وكله في لوج واحد. ده هيكل تبني عليه، والمهام اختيارك.

~~~batch menu.bat
@echo off
chcp 65001 <nul >nul
setlocal
set "KIT=%~dp0"
set "LOGDIR=%LOCALAPPDATA%\office-kit"
if not exist "%LOGDIR%\" mkdir "%LOGDIR%"
set "LOG=%LOGDIR%\kit.log"

:menu
echo.
echo ===== عدّة المكتب =====
echo 1  باك أب لفولدر الشغل (بيعمل zip ومبيمسحش حاجة من الشغل)
echo 2  تنضيف الملفات القديمة (بيمسح، وهيسألك الأول)
echo 3  ترقيم الصور في الفولدر ده
echo 4  مزامنة الملفات مع الفريق
echo Q  خروج
choice /c 1234Q /n /m "اختار رقم: "
set K=%errorlevel%
if %K%==255 (echo مفيش اختيار يتقري. خروج.& exit /b 1)
if %K%==5 exit /b 0
if %K%==1 call :run "باك أب" backup-tool.bat "%USERPROFILE%\Documents\work" "%USERPROFILE%\backups" 5
if %K%==2 call :confirm "هيمسح ملفات .tmp و .log أقدم من ٧ أيام" && call :run "تنضيف" clean-folder.bat /real
if %K%==3 call :run "ترقيم الصور" rename-multi.bat
if %K%==4 call :run "مزامنة" git-sync.bat
goto menu

:run
set "WHAT=%~1"
shift
echo.
echo ^>^> %WHAT% ...
call "%KIT%%~1" %2 %3 %4 %5 <nul
set RC=%errorlevel%
>> "%LOG%" echo %date% %time: =0% "%WHAT%" exit=%RC%
if "%RC%"=="0" (echo تم.) else (echo فشل بكود %RC%. التفاصيل في اللوج: "%LOG%")
exit /b 0

:confirm
echo تحذير: %~1
choice /c YN /m "متأكد؟"
if errorlevel 2 (
    >> "%LOG%" echo %date% %time: =0% cancelled: %~1
    echo اتلغى.
    exit /b 1
)
exit /b 0
~~~

الاختبار بـ نسخ بديلة للسكربتات الأربعة (كل واحدة بتطبع اللي وصلها وترجّع كود ثابت، و [[git-sync.bat]] البديلة بترجّع 1)، والزراير من ملف فيه [[12N2Y4Q]] من غير سطر جديد:

~~~text الناتج (القايمة بتتطبع قبل كل اختيار، هنا مرة واحدة)
> menu.bat < keys.txt

===== عدّة المكتب =====
1  باك أب لفولدر الشغل (بيعمل zip ومبيمسحش حاجة من الشغل)
2  تنضيف الملفات القديمة (بيمسح، وهيسألك الأول)
3  ترقيم الصور في الفولدر ده
4  مزامنة الملفات مع الفريق
Q  خروج
اختار رقم: 1

>> باك أب ...
  [stand-in backup-tool] got: "C:\Users\ali\Documents\work" "C:\Users\ali\backups" 5
تم.
...
اختار رقم: 2
تحذير: هيمسح ملفات .tmp و .log أقدم من ٧ أيام
متأكد؟ [Y,N]?N
اتلغى.
...
اختار رقم: 2
تحذير: هيمسح ملفات .tmp و .log أقدم من ٧ أيام
متأكد؟ [Y,N]?Y

>> تنضيف ...
  [stand-in clean-folder] got: /real
تم.
...
اختار رقم: 4

>> مزامنة ...
  [stand-in git-sync] no network
فشل بكود 1. التفاصيل في اللوج: "C:\scratch\u15p\p7\appdata\office-kit\kit.log"
...
اختار رقم: Q
errorlevel=0
> type appdata\office-kit\kit.log
Wed 12/23/2026 07:30:13.25 "باك أب" exit=0
Wed 12/23/2026 07:30:13.30 cancelled: هيمسح ملفات .tmp و .log أقدم من ٧ أيام
Wed 12/23/2026 07:30:13.35 "تنضيف" exit=0
Wed 12/23/2026 07:30:13.40 "مزامنة" exit=1
~~~

- **[[call :confirm ... && call :run ...]]:** [[:confirm]] بترجّع 1 لو [[N]]، فالـ [[&&]] مبيشغّلش المسح. والإلغاء نفسه بيتسجّل.
- **[[:run]]:** بتطبع اسم المهمة قبل ما تبدأ، وتنادي السكربت بـ [[<nul]] (عشان أي [[pause]] جواه ميستناش)، وتسجّل الكود، وتقول تم أو فشل.
- **[[shift]] جوه [[:run]]:** أول argument اسم المهمة، فبعد [[shift]] بقى [[%1]] اسم السكربت و [[%2]] لـ [[%5]] الـ arguments بتنصيصها.

**فخين ظهروا في التجربة:**

١. أول نسخة كان أول سطر فيها [[chcp 65001 >nul]]، ولما وجّهت الزراير من ملف أول [[choice]] طلّع [[ERROR: The file is either empty or does not contain the valid choices.]]. [[chcp]] **بيقرا من الـ stdin** وبلع الزراير كلها. اتأكدت بسكربت صغير: [[choice]] لوحده قرا الزراير من الملف، و [[chcp]] قبله خلّاه يلاقيه فاضي. التصليح: [[chcp 65001 <nul >nul]].

٢. ولما [[choice]] فشل رجّع 255، ومكانش فيه [[if]] للرقم ده، فـ [[goto menu]] رجّع للقايمة وفشل تاني... لوب مبيخلصش (التجربة فضلت شغالة لحد ما وقفتها). التصليح: [[if %K%==255 (... & exit /b 1)]]. التجربة بعد التصليح، بملف فيه زرار واحد [[3]]:

~~~text الناتج
اختار رقم: 3

>> ترقيم الصور ...
  [stand-in rename-multi]
تم.
...
ERROR: The file is either empty or does not contain the valid choices.
اختار رقم: مفيش اختيار يتقري. خروج.
errorlevel=1
~~~

- **اللي متجرّبش:** «حد تاني استخدمها أسبوع» ده الـ done الحقيقي للمشروع، ومحدش يقدر يعمله غيرك مع الناس بتوعك.
- لما القايمة تكبر أو تحتاج JSON أو HTTP، انقل الشغل لـ PowerShell وسيب [[menu.bat]] بينادي بس (درس «batch ولا PowerShell؟»).` },
      ],
      items: [
        {
          cmd: "git-backup.bat",
          ref: [{ t: "Microsoft Learn: goto", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/goto" }, { t: "Microsoft Learn: exit", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/exit" }, { t: "Microsoft Learn: timeout", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/timeout" }],
          title: "زرار باك أب على GitHub بدبل كليك",
          desc: R`ملف bat لحد مش مبرمج: يدخل فولدر المشروع بـ [[%~dp0]]، يسحب آخر نسخة، ولو فيه تغييرات يعمل commit بالتاريخ ([[%date% %time%]]) ويرفع. وفي الآخر [[timeout /t 5]] يسيب النافذة مفتوحة ثواني يقرا فيها النتيجة، ولو فيه خطأ [[pause]] يستناه يدوس زرار.`,
          example: R`@echo off
chcp 65001 >nul
cd /d "%~dp0"

git pull --rebase --autostash origin main || goto :fail
git add -A
git diff --cached --quiet
if %errorlevel%==0 (
    echo مفيش تغييرات جديدة.
    timeout /t 4 >nul
    exit /b 0
)

git commit -m "backup: %date% %time%" || goto :fail
git push origin main || goto :fail
echo تم رفع النسخة الاحتياطية.
timeout /t 5 >nul
exit /b 0

:fail
echo حصل خطأ، اتأكد من النت وجرّب تاني.
pause
exit /b 1`,
          try: "حطه في ريبو تجربة، وشغّله بدبل كليك مرة من غير تغييرات ومرة بعد ما تعدّل ملف، ومرة والنت مقفول.",
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في ريبو تجربة نضيف (اعمله بـ [[git init]] في TEMP)، شغّل [[git add -A]] وبعدها [[git diff --cached --quiet]] وفي السطر اللي بعده [[echo %errorlevel%]]. وبعدين [[echo more>> notes.txt]] و [[git add notes.txt]] ونفس السطرين. توقّع الرقمين الأول.`, done: R`الأول [[0]] (مفيش فرق بين الـ staging وآخر commit) والتاني [[1]]، ومفيش ولا سطر اتطبع من git في المرتين بسبب [[--quiet]]. وفهمت إن السكربت بيبني قرار «فيه جديد؟» على الرقم ده بس.`, sol: R`ريبو تجربة: [[origin.git]] (bare) و clone منه اسمه [[work]] فيه commit واحد. الخطوات في ملف عشان كل [[%errorlevel%]] يتقري في سطره:

~~~batch steps.bat
@echo off
git add -A
git diff --cached --quiet
echo after clean add: %errorlevel%
echo more>> notes.txt
git add notes.txt
git diff --cached --quiet
echo after change: %errorlevel%
~~~

~~~text الناتج
after clean add: 0
after change: 1
~~~

- [[git diff --cached --quiet]] بيقارن الـ staging بآخر commit. مفيش فرق = 0، فيه فرق = 1. و [[--quiet]] بيلغي الطباعة خالص، فالرقم هو كل اللي بيطلع.
- السكربت بيبني على الرقم ده: 0 = «مفيش تغييرات» ويخرج، غير كده يعمل commit.

**فخ ظهر في التجربة:** أول مرة كتبت الأوامر في سطر واحد بـ [[&]] ([[git diff --cached --quiet & echo %errorlevel%]])، والاتنين طلعوا [[0]]. السطر كله اتقري مرة واحدة و [[%errorlevel%]] اتبدّل قبل ما git يشتغل (نفس فكرة درس for و delayed expansion). في سطر واحد استخدم [[call echo %^errorlevel%]]، أو حط كل أمر في سطره زي هنا.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** نسخة من السكربت حد مسح منها [[exit /b 0]] اللي تحت رسالة النجاح (مش اللي في فرع «مفيش تغييرات»). عدّل ملف وشغّلها: إيه اللي اتطبع، وكود الخروج كام؟`, done: R`اتطبعت رسالة النجاح وتحتها على طول رسالة الفشل و [[Press any key to continue . . .]]، و [[%errorlevel%]] بعدها [[1]] مع إن الـ push نجح. السبب إن [[:fail]] مجرد علامة والتنفيذ بيعدّي عليها، ورجّعت [[exit /b 0]] فبقى الكود [[0]].`, sol: R`النسخة البايظة: نفس السكربت من غير [[exit /b 0]] اللي تحت [[تم رفع النسخة الاحتياطية.]]. اتشغّلت في ريبو تجربة بعد تعديل، والـ [[< nul]] مكان الزرار:

~~~batch run.bat
@echo off
echo edit>> notes.txt
call git-backup.bat < nul
echo errorlevel=%errorlevel%
~~~

~~~text الناتج (المسارات متختصرة)
From C:/scratch/u15/g/d2/origin
 * branch            main       -> FETCH_HEAD
Already up to date.
[main 407207f] backup: Wed 12/23/2026  7:16:45.12
 1 file changed, 1 insertion(+)
To C:/scratch/u15/g/d2/origin.git
   0a16bf9..407207f  main -> main
تم رفع النسخة الاحتياطية.
ERROR: Input redirection is not supported, exiting the process immediately.
حصل خطأ، اتأكد من النت وجرّب تاني.
Press any key to continue . . .
errorlevel=1
~~~

- الـ push نجح (السطر [[0a16bf9..407207f  main -> main]]، و [[git log origin/main]] بعدها فيه ٣ commits).
- بعد [[timeout]] مفيش [[exit /b 0]]، فالتنفيذ كمّل للسطر اللي بعده: [[:fail]] مجرد علامة، مش حاجز. فاتطبعت رسالة الفشل و [[pause]] وخرج بـ 1.
- أي حد بيقرا الكود (Task Scheduler، سكربت تاني) هيفتكر إنه فشل وهو نجح.
- سطر [[ERROR: Input redirection...]] هو [[timeout]] رافض الـ [[< nul]] (درس timeout و ping). في الدبل كليك مش هيظهر.
- **التصليح:** [[exit /b 0]] ترجع تحت رسالة النجاح. القاعدة: كل فرع بيخلص بـ [[exit /b]] قبل أول label.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** شيل [[--autostash]] من سطر الـ pull، وعدّل [[notes.txt]] من غير commit، وشغّل [[git pull --rebase origin main]] لوحده واطبع [[%errorlevel%]].`, done: R`git رفض: [[error: cannot pull with rebase: You have unstaged changes.]] وتحتها [[error: Please commit or stash them.]] والرقم [[128]]. يعني من غير الخيار ده السكربت كان هيروح لـ [[:fail]] في الحالة الوحيدة اللي معمول عشانها (فيه تعديلات).`, sol: R`~~~batch run.bat
@echo off
echo local edit>> notes.txt
git pull --rebase origin main
echo errorlevel=%errorlevel%
~~~

~~~text الناتج
error: cannot pull with rebase: You have unstaged changes.
error: Please commit or stash them.
errorlevel=128
~~~

- [[--rebase]] محتاج شجرة نضيفة: لو فيه تعديل مش متسجّل، git بيرفض **قبل** ما يجيب أي حاجة ويرجّع 128.
- في السكربت ده كان هيروح لـ [[:fail]] في كل مرة فيها تعديلات، وهي بالظبط الحالة اللي السكربت معمول عشانها.
- [[--autostash]] بيشيل التعديلات على جنب (stash)، يعمل الـ pull، ويرجّعها. شوف مشروع «زرار مزامنة» تحت: الإرجاع ده ممكن يعمل تعارض **والكود 0**.` },
            { lvl: 'تطبيق', t: R`**ابني:** زوّد لوج: أول السكربت يكتب سطر [[%date% %time% start]] بـ [[>>]] في [[backup.log]] جنب السكربت. شغّله ٣ مرات ورا بعض **من غير ما تعدّل أي ملف**، وبعدين [[git log --oneline | find /c /v ""]].`, done: R`التلات مرات قالوا «تم رفع» مش «مفيش تغييرات»، والعدّاد زاد ٣ commits: اللوج نفسه جوه الريبو فهو «التعديل» كل مرة. بعد ما زودت [[backup.log]] في [[.gitignore]] وعملت [[git rm --cached backup.log]] و commit، التشغيلتين اللي بعدهم قالوا «مفيش تغييرات» ومفيش commit جديد.`, sol: R`التعديل في أول السكربت (بعد [[cd /d "%~dp0"]]):

~~~batch
>> "%~dp0backup.log" echo %date% %time% start
~~~

~~~text الناتج (ريبو تجربة فيه commitين، والسكربت جواه)
> git log --oneline | find /c /v ""
2
> git-backup.bat < nul        (٣ مرات، من غير ما ألمس أي ملف)
Already up to date.
[main 15fdca8] backup: Wed 12/23/2026  7:16:14.54
 1 file changed, 1 insertion(+)
 create mode 100644 backup.log
تم رفع النسخة الاحتياطية.
... (المرتين التانيين نفس الكلام من غير create mode)
> git log --oneline | find /c /v ""
5
~~~

اللوج نفسه جوه الريبو، فكل تشغيلة بتضيف سطر = تعديل جديد = commit جديد. السكربت عمره ما هيقول «مفيش تغييرات».

~~~text التصليح
> echo backup.log> .gitignore & git rm -q --cached backup.log & git add .gitignore & git commit -q -m "ignore backup.log" & git push -q origin main
> git log --oneline | find /c /v ""
6
> git-backup.bat < nul        (مرتين)
Already up to date.
مفيش تغييرات جديدة.
> git log --oneline | find /c /v ""
6
> type backup.log | find /c /v ""
5
~~~

- [[git rm --cached]] بيشيل الملف من الريبو بس ويسيبه على الديسك. من غيره [[.gitignore]] مكانش هيأثّر لأن الملف متتبّع من قبل.
- اللوج لسه بيتكتب (٥ سطور)، بس git مبقاش شايفه.
- الأحسن: اللوج بره الريبو خالص (مشروع «زرار مزامنة» بيحطه في [[%LOCALAPPDATA%]]).` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[test-backup.bat]] بيعمل في TEMP ريبو bare بـ [[git init --bare -b main origin.git]] و clone منه، وبيشغّل السكربت ٣ مرات بـ [[call git-backup.bat <nul]]: بعد تعديل، ومن غير تعديل، وبعد [[git remote set-url origin https://github.invalid/x/y.git]]، ويطبع PASS أو FAIL لكل حالة حسب كود الخروج المتوقّع (0 و 0 و 1). الأسامي في الـ commit من [[git config user.name ali]] و [[git config user.email ali@example.com]] جوه الريبو التجربة بس.`, done: R`طبع ٣ PASS. و [[<nul]] خلّى [[pause]] يكمّل لوحده، بس [[timeout]] طبع [[ERROR: Input redirection is not supported, exiting the process immediately.]] وكمّل من غير ما يستنى، فالاختبار خلص في ثواني بدل ما يقف. والحالة التالتة طبعت [[Could not resolve host: github.invalid]] قبل رسالة الفشل.`, sol: R`~~~batch test-backup.bat
@echo off
setlocal
set "HERE=%~dp0"
set "LAB=%TEMP%\gb-test"
if exist "%LAB%" rd /s /q "%LAB%"
mkdir "%LAB%"
cd /d "%LAB%"
git init -q --bare -b main origin.git
git clone -q origin.git work 2>nul
cd work
git config user.name ali
git config user.email ali@example.com
echo first> notes.txt
git add notes.txt
git commit -q -m first
git push -q origin main 2>nul
copy "%HERE%git-backup.bat" . >nul
set fails=0

echo edit>> notes.txt
call :case "after an edit" 0
call :case "no edit" 0
git remote set-url origin https://github.invalid/x/y.git
echo edit2>> notes.txt
call :case "bad remote" 1

echo fails=%fails%
exit /b %fails%

:case
call git-backup.bat <nul >nul
set rc=%errorlevel%
if "%rc%"=="%~2" (echo PASS %~1) else (echo FAIL %~1: got %rc% want %~2& set /a fails+=1)
exit /b 0
~~~

~~~text الناتج (TEMP متوجّه لفولدر تجربة، المسارات متختصرة، اتشغّل في 15.6 ثانية)
From C:/scratch/u15/faketemp/gb-test/origin
 * branch            main       -> FETCH_HEAD
To C:/scratch/u15/faketemp/gb-test/origin.git
   39828ab..cce5793  main -> main
ERROR: Input redirection is not supported, exiting the process immediately.
PASS after an edit
From C:/scratch/u15/faketemp/gb-test/origin
 * branch            main       -> FETCH_HEAD
ERROR: Input redirection is not supported, exiting the process immediately.
PASS no edit
fatal: unable to access 'https://github.invalid/x/y.git/': Could not resolve host: github.invalid
PASS bad remote
fails=0
~~~

- **[[git init --bare -b main origin.git]]:** ريبو «سيرفر» على الديسك، فالـ push حقيقي من غير نت ولا حساب.
- **[[git config user.name ali]] جوه الريبو بس:** من غير [[--global]]، فإعداداتك مبتتلمسش.
- **[[call git-backup.bat <nul >nul]]:** [[call]] عشان يرجع للاختبار، و [[<nul]] عشان [[pause]] يكمّل لوحده، و [[>nul]] بيخفي رسايل السكربت. الـ stderr (أخطاء git و timeout) لسه ظاهر، وده مفيد: شايف ليه الحالة التالتة فشلت.
- **[[set rc=%errorlevel%]] أول سطر في [[:case]]:** قبل أي أمر تاني يغيّره.
- **[[github.invalid]]:** الدومين [[.invalid]] محجوز إنه ميتحلّش أبدًا، فالحالة دي مضمونة تفشل. الـ 15 ثانية أغلبها في محاولة الـ DNS دي.
- **[[timeout]] مع [[<nul]]:** خرج على طول برسالة الـ ERROR، فالاختبار مستناش ٤ و ٥ ثواني.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** شغّل السكربت من Git Bash بـ [[cmd //c git-backup.bat]] وبص على آخر سطرين. وبعدين [[cmd //c "where timeout"]] من Git Bash، و [[where timeout]] من CMD عادي.`, done: R`من Git Bash طلع [[timeout: invalid time interval '/t']] و [[Try 'timeout --help' for more information.]]، لأن [[where timeout]] هناك طلّع [[C:\Program Files\Git\usr\bin\timeout.exe]] الأول (نسخة لينكس) وبعده [[C:\Windows\System32\timeout.exe]]، ومن CMD عادي طلّع بتاع ويندوز بس. والحل في سكربت لازم يشتغل من أي مكان: [[%SystemRoot%\System32\timeout.exe /t 5 >nul]]. ونفس الفخ بيحصل مع [[find]].`, sol: R`من Git Bash (في ريبو تجربة فيه تعديل):

~~~text الناتج
$ cmd //c git-backup.bat
From C:/scratch/u15/g/d1/origin
 * branch            main       -> FETCH_HEAD
Already up to date.
[main e159bde] backup: Wed 12/23/2026  7:17:45.48
 2 files changed, 25 insertions(+)
 create mode 100644 git-backup.bat
To C:/scratch/u15/g/d1/origin.git
   1c93e09..e159bde  main -> main
تم رفع النسخة الاحتياطية.
timeout: invalid time interval '/t'
Try 'timeout --help' for more information.

$ cmd //c "where timeout"
C:\Program Files\Git\usr\bin\timeout.exe
C:\Windows\System32\timeout.exe
$ cmd //c "where find"
C:\Program Files\Git\usr\bin\find.exe
C:\Windows\System32\find.exe
~~~

~~~text الناتج: من CMD عادي
> where timeout
C:\Windows\System32\timeout.exe
~~~

- **[[//c]]:** Git Bash بيحوّل أي argument شكله [[/c]] لمسار لينكس، فالـ [[//]] بتمنعه.
- **ليه اتغيّر:** [[cmd]] اللي اتفتح من Git Bash ورث الـ PATH بتاعه، وفيه [[usr\bin]] قبل [[System32]]. فـ [[timeout]] بقى أداة لينكس، ودي مبتفهمش [[/t]].
- الـ push نجح والكود فضل 0: فشل [[timeout ... >nul]] مبيغيّرش [[exit /b 0]] اللي بعده. يعني المشكلة هنا شكلها بس، بس مع [[find]] هتبوّظ النتايج (أداة لينكس [[find]] بتدوّر على ملفات مش نص).
- **التصليح:** [[%SystemRoot%\System32\timeout.exe /t 5 >nul]] بالمسار الكامل، ونفس الكلام لـ [[find.exe]] لو السكربت ممكن يتشغّل من Git Bash.
- (الحاجة دي بتحصل لو PATH بتاع Git Bash فيه [[usr\bin]] قبل System32، وده الوضع الافتراضي في Git Bash.)` },
          ],
          deep: {
            why: "حد مش مبرمج (أو انت على جهاز تاني) محتاج يرفع التعديلات على GitHub كل يوم. تعليمه git من الترمنال صعب، إنما ملف يدوس عليه دبل كليك سهل. والملف لازم يتعامل مع كل الحالات: مفيش تغييرات، مفيش نت، الريموت اتقدم.",
            how: R`[[cd /d "%~dp0"]]: [[%~dp0]] فولدر السكربت نفسه (الدرايف والمسار)، و [[/d]] عشان cd تقدر تغيّر الدرايف كمان. فالسكربت يشتغل صح مهما اتشغّل منين، حتى من اختصار على الديسكتوب.

[[git pull --rebase]] الأول، عشان لو حد رفع من جهاز تاني الـ push ميترفضش. و [[--autostash]] ضروري هنا: من غيره git بيرفض الـ pull خالص لو فيه ملفات متعدّلة ولسه مش متعملها commit («cannot pull with rebase: You have unstaged changes»)، ودي بالظبط الحالة اللي السكربت معمول عشانها. معاه git بيشيل التعديلات على جنب، ويسحب، ويرجّعها.

[[git diff --cached --quiet]] بيقارن اللي اتعمله add بآخر commit، ومبيطبعش حاجة، بس بيرجع 0 لو مفيش فرق و 1 لو فيه. فلو 0، يبقى مفيش حاجة جديدة، والسكربت يقول كده ويخرج بدل ما [[git commit]] يفشل برسالة مش مفهومة.

[[%date%]] و [[%time%]] متغيرات بيملاها cmd بالتاريخ والوقت الحاليين، فكل commit رسالته فيها وقته.

و [[|| goto :fail]] بعد كل أمر مهم: لو فشل يروح لآخر الملف، يطبع رسالة ويعمل [[pause]] (يستنى أي زرار)، عشان النافذة متقفلش قبل ما يقرا الخطأ. و [[timeout /t 5 >nul]] في حالة النجاح بيستنى ٥ ثواني والنافذة تقفل لوحدها، و [[>nul]] يخفي العداد.`,
            when: "أي مهمة git بتتكرر لحد مش بيستخدم الترمنال. أو سكربت تحطه في Task Scheduler يرفع كل يوم.",
            mistakes: R`في مشروع حقيقي كان الملف فيه [[cd /d]] لمسار ثابت على جهاز صاحبه، فبيبوظ على أي جهاز تاني، و [[%~dp0]] بتحل ده. وكمان ملفات البيانات اللي المفروض تترفع كانت في [[.gitignore]]، فالسكربت كان بيرفع الكود بس والباك أب نفسه مش بيتحفظ. اتأكد بـ [[git status]] إن الملفات المهمة داخلة، ولو فيها بيانات عملاء الريبو لازم يبقى private، والأحسن متتحطش في git أصلًا. و [[%date%]] شكله بيتغيّر حسب لغة ويندوز (وممكن يبقى فيه [[/]])، فمتستخدمهوش في أسامي ملفات. وأخطر حالة: حد تاني رفع تعديل على نفس السطر وانت عندك تعديل مش متسجّل. [[git pull --rebase --autostash]] بيرجّع 0 مع إن إرجاع التعديلات عمل تعارض، والسكربت ده بيكمّل ويرفع الملف بعلامات [[<<<<<<<]] للكل (اتجرّب: مشروع «زرار مزامنة» في آخر الوحدة). افحص [[git diff --name-only --diff-filter=U]] بعد الـ pull ووقّف لو طلّع أي اسم.`
          },
          teach: R`## الفكرة

زرار باك أب: يدخل فولدر المشروع، يسحب آخر نسخة، ولو فيه تغييرات يعمل commit برسالة فيها التاريخ ويرفع. ولو أي خطوة فشلت ينط لرسالة واضحة ويستنى. اتجرب على ويندوز 11 في ريبو تجربة اسمه فيه مسافة ([[my project]])، والـ origin بتاعه ريبو bare على نفس الجهاز بدل GitHub، والفشل اتجرب بـ origin على عنوان مش موجود.

---

## ١. التجهيز

~~~cmd
@echo off
chcp 65001 >nul
cd /d "%~dp0"
~~~

- [[chcp 65001 >nul]]: عشان رسايل العربي تظهر صح (درس chcp 65001).
- [[%~dp0]]: فولدر السكربت نفسه (درس %~dp0). فالسكربت يتحط جوه فولدر المشروع.
- [[cd /d]]: ادخل الفولدر ده، و [[/d]] عشان cd تقدر تغيّر الدرايف كمان (من C لـ D مثلًا). والتنصيص عشان المسافات.

---

## ٢. اسحب الأول

~~~cmd
git pull --rebase --autostash origin main || goto :fail
~~~

| الحتة | معناها |
|---|---|
| [[git pull origin main]] | هات الجديد من فرع main على origin |
| [[--rebase]] | حط commits بتاعتك فوق الجديد بدل merge commit |
| [[--autostash]] | لو فيه تعديلات لسه مش commit، شيلها على جنب واسحب ورجّعها. من غيره git بيرفض |
| [[|| goto :fail]] | لو فشل (مفيش نت مثلًا) روح لجزء الفشل |

---

## ٣. فيه جديد؟

~~~cmd
git add -A
git diff --cached --quiet
if %errorlevel%==0 (
    echo مفيش تغييرات جديدة.
    timeout /t 4 >nul
    exit /b 0
)
~~~

- [[git add -A]]: جهّز كل التغييرات (الجديد والمعدّل والممسوح) للـ commit.
- [[git diff --cached]]: قارن اللي اتجهّز بآخر commit. [[--quiet]]: متطبعش حاجة، رجّع رقم بس: [[0]] لو مفيش فرق و [[1]] لو فيه.
- لو 0: قول كده، واستنى 4 ثواني ([[timeout /t 4 >nul]]، درس timeout و ping)، واخرج بنجاح. من غير الفحص ده [[git commit]] كان هيفشل برسالة «nothing to commit» ويروح لـ fail.

~~~text الناتج: من غير تغييرات (اتشغّل فعلًا)
From ../origin
 * branch            main       -> FETCH_HEAD
Already up to date.
مفيش تغييرات جديدة.
~~~

---

## ٤. commit و push

~~~cmd
git commit -m "backup: %date% %time%" || goto :fail
git push origin main || goto :fail
echo تم رفع النسخة الاحتياطية.
timeout /t 5 >nul
exit /b 0
~~~

[[%date%]] و [[%time%]] بيتبدّلوا بالتاريخ والوقت قبل ما git يشوف السطر، فكل commit رسالته مختلفة. وبعد ما زودت سطر في ملف:

~~~text الناتج: بعد تعديل (اتشغّل فعلًا)
From ../origin
 * branch            main       -> FETCH_HEAD
Already up to date.
[main f60d580] backup: Wed 12/23/2026 12:20:05.43
 1 file changed, 1 insertion(+)
To ../origin.git
   e9b36fc..f60d580  main -> main
تم رفع النسخة الاحتياطية.
~~~

- [[From ../origin]] و [[To ../origin.git]]: عنوان الريموت (في المعمل ده ريبو bare في فولدر جنبه، وعندك هيبقى عنوان GitHub).
- [[main f60d580]] اللي بين القوسين المربعين: الفرع، وأول حروف الـ hash بتاع الـ commit الجديد.
- [[e9b36fc..f60d580  main -> main]]: الريموت كان على e9b36fc وبقى على f60d580.

و [[exit /b 0]] قبل [[:fail]] عشان النجاح ميكمّلش على جزء الفشل.

---

## ٥. جزء الفشل

~~~cmd
:fail
echo حصل خطأ، اتأكد من النت وجرّب تاني.
pause
exit /b 1
~~~

~~~text الناتج: الريموت مش متاح (اتشغّل فعلًا)
fatal: unable to access 'https://github.invalid/x/y.git/': Could not resolve host: github.invalid
حصل خطأ، اتأكد من النت وجرّب تاني.
Press any key to continue . . .
~~~

[[Could not resolve host]] يعني مقدرش يعرف عنوان السيرفر، وده نفس اللي بيحصل لما النت مقطوع. ومفيش commit اتعمل. و [[pause]] هنا مش [[timeout]]، عشان النافذة متقفلش لوحدها قبل ما يقرا الخطأ.

---

## الخلاصة

~~~text مسار التنفيذ
cd -> pull --(فشل)--> :fail -> pause
       |
       add -> diff --quiet = 0 -> "مفيش تغييرات" -> exit 0
               |  = 1
               commit -> push --(فشل)--> :fail
                          |
                          "تم" -> exit 0
~~~

| السطر | ليه |
|---|---|
| [[cd /d "%~dp0"]] | يشتغل من فولدره مهما اتشغّل منين |
| [[--autostash]] | الـ pull ميترفضش بسبب التعديلات |
| [[git diff --cached --quiet]] | يعرف فيه جديد من غير ما يطبع |
| [[|| goto :fail]] | أي خطوة تفشل تروح لرسالة واضحة |
| [[timeout]] في النجاح، [[pause]] في الفشل | النجاح يقفل لوحده، والفشل يستنى |`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فاللي بيدوس دبل كليك يشوف الرسايل بس مش كل أمر git، و [[@]] بتخفي السطر ده نفسه.",
            "بيحوّل النافذة لـ UTF-8 عشان رسايل السكربت العربي تطلع مقرية بدل رموز غريبة، و [[>nul]] بيخفي [[Active code page: 65001]]. والملف لازم يتحفظ UTF-8 من غير BOM.",
            "بيدخل الفولدر اللي السكربت محفوظ فيه، يعني الـ repo نفسه. [[/d]] بتخلي [[cd]] تغيّر الدرايف كمان لو السكربت على [[D:]] والنافذة على [[C:]]، والتنصيص عشان المسار ممكن يبقى فيه مسافات. من غيره git هيشتغل في أي فولدر النافذة فاتحة عليه.",
            "بيسحب اللي اترفع من أجهزة تانية قبل ما يرفع، عشان الـ push ميترفضش. [[--rebase]] بيحط commits الجهاز ده فوق اللي جه من بره بدل merge commit، و [[--autostash]] بيشيل التعديلات اللي لسه مش committed على جنب ويرجّعها بعد السحب. و [[||]] بيشغّل [[goto :fail]] بس لو الـ pull فشل (نت أو conflict).",
            "بيضيف كل التغييرات للـ staging: الملفات الجديدة والمعدّلة والممسوحة كمان ([[-A]] = all)، في الـ repo كله مش الفولدر الحالي بس. اللي في [[.gitignore]] مش بيتضاف.",
            "بيقارن اللي اتضاف للـ staging بآخر commit. [[--cached]] يعني قارن الـ staging مش الملفات، و [[--quiet]] بيمنع الطباعة وبيخليه يرجّع رقم بس: [[0]] لو مفيش فرق، [[1]] لو فيه تغييرات. ده عشان السطر اللي جاي يعرف هل فيه حاجة تتعمل commit.",
            "لو [[git diff]] رجّع [[0]] يبقى مفيش حاجة جديدة، ولو عملنا commit هيفشل بـ [[nothing to commit]] ويروح لـ [[:fail]] غلط. [[%errorlevel%]] هنا بيجيب الرقم الصح لأن السطر ده بيتقري بعد [[git diff]] مباشرة.",
            "بيقول لليوزر إن مفيش حاجة تترفع، عشان ميفتكرش إن السكربت مشتغلش.",
            "بيستنى ٤ ثواني عشان يلحق يقرا الرسالة قبل ما النافذة تقفل، و [[>nul]] بيخفي العداد. من غير [[/nobreak]] أي زرار بيقطع الانتظار ويكمّل.",
            "بيخرج من السكربت برقم [[0]] لأن مفيش تغييرات حالة طبيعية مش فشل، و [[/b]] بيخرج من السكربت بس.",
            "بيقفل قوس الـ if بتاعة «مفيش تغييرات».",
            "بيعمل commit برسالة فيها التاريخ والوقت زي [[backup: Tue 10/06/2026 14:05:12.33]]، عشان كل نسخة تبان في [[git log]] امتى اتعملت. التنصيص لازم لأن الرسالة فيها مسافات، ولو الـ commit فشل [[||]] بيروح لـ [[:fail]].",
            "بيرفع الـ commit للـ branch [[main]] على [[origin]] (الـ repo اللي على GitHub مثلًا). لو النت قطع أو الصلاحيات غلط، [[||]] بيروح لـ [[:fail]].",
            "بيطبع إن الباك أب اترفع، وده بيوصله بس لو الـ pull والـ commit والـ push نجحوا كلهم.",
            "بيستنى ٥ ثواني والنافذة تقفل لوحدها، عشان اليوزر يشوف رسالة النجاح من غير ما يحتاج يدوس زرار. أي زرار بيقطع الانتظار.",
            "بيخرج بنجاح هنا. لازم السطر ده: الـ labels مش بتوقّف التنفيذ، فمن غيره السكربت هينزل لـ [[:fail]] ويطبع رسالة الخطأ حتى لو كل حاجة نجحت.",
            "label اسمه [[fail]]: المكان اللي كل [[goto :fail]] فوق بينط عليه لما أي خطوة git تفشل.",
            "بيطبع رسالة مفهومة بالعربي لليوزر اللي مش مبرمج بدل ما يسيبه مع رسالة git الإنجليزي بس، اللي بتكون اتطبعت فوقها.",
            "بيستنى لحد ما اليوزر يدوس زرار، عشان النافذة متقفلش قبل ما يقرا الخطأ. هنا [[pause]] مش [[timeout]] لأن الخطأ لازم يتقري.",
            "بيخرج برقم [[1]] عشان لو السكربت اتشغّل من Task Scheduler أو سكربت تاني يتسجّل إنه فشل."
          ],
          sol: R`من غير تغييرات: git pull هيقول حاجة زي [[Already up to date.]]، وبعدين [[مفيش تغييرات جديدة.]] والنافذة تتقفل بعد 4 ثواني. بعد ما تعدّل ملف: هتشوف سطر commit زي [[[main 1a2b3c4] backup: Wed 09/30/2026 14:05:12.34]] (شكل التاريخ حسب إعدادات ويندوز)، وبعدين push بـ [[main -> main]]، و [[تم رفع النسخة الاحتياطية.]].

والنت مقفول: git pull هيفشل برسالة زي [[Could not resolve host: github.com]]، و [[|| goto :fail]] هتنط على طول لـ [[حصل خطأ...]] و [[Press any key to continue . . .]]، ومفيش commit حصل. لو دبل كليك فتح النافذة واتقفلت فورًا من غير ما تشوف حاجة، شغّله من CMD مفتوح عشان تقرا الـ error. ولو git طلب باسورد، يبقى الريبو محتاج تسجيل دخول (Git Credential Manager) قبل ما تستخدمه بدبل كليك.`
        },
        {
          cmd: "rename-files.bat",
          ref: [{ t: "Microsoft Learn: for", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/for" }, { t: "Microsoft Learn: ren", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ren" }, { t: "Microsoft Learn: setlocal", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/setlocal" }],
          title: "رقّم صور كتير بالترتيب: photo_001 و photo_002",
          desc: R`سكربت بيغيّر أسامي كل ملفات [[.jpg]] في الفولدر لـ [[photo_001.jpg]] و [[photo_002.jpg]] وهكذا، بترتيب التاريخ. والبادئة من أول argument: [[rename-files.bat trip]] بيعمل trip_001. وده بيجمع أغلب اللي فات في batch.

ليه [[for /f]] على [[dir]] ومش [[for %%f in (*.jpg)]]؟ لأن [[dir /b /a-d /od *.jpg]] بيطلع اللستة كلها مرة واحدة في الأول: [[/b]] أسامي بس، و [[/a-d]] ملفات من غير فولدرات، و [[/od]] مرتبة بالتاريخ الأقدم الأول. أما for العادي بيقرا الفولدر وهو ماشي، فممكن يشوف ملف اتغيّر اسمه ويغيّره تاني. و [[2^>nul]] بيخفي «File Not Found» لو مفيش صور، والـ [[^]] لأن الأمر جوه [[' ']].

جوه اللوب، العدّاد بيتغيّر في كل لفة فلازم [[setlocal enabledelayedexpansion]] و [[!N!]] (درس for و delayed expansion). والترقيم بالأصفار: [[set "NUM=00!N!"]] بيحط صفرين قبل الرقم (7 بقت 007 و 12 بقت 0012)، و [[!NUM:~-3!]] بياخد آخر ٣ حروف (007 و 012). و [[%%~xf]] امتداد الملف الأصلي. والتجربة الآمنة في batch: حط [[echo]] قبل [[ren]] الأول، فيطبع الأوامر من غير ما ينفّذها.`,
          example: R`@echo off
setlocal enabledelayedexpansion
set "PREFIX=%~1"
if "%PREFIX%"=="" set "PREFIX=photo"
set N=0
for /f "delims=" %%f in ('dir /b /a-d /od *.jpg 2^>nul') do (
    set /a N+=1
    set "NUM=00!N!"
    ren "%%f" "%PREFIX%_!NUM:~-3!%%~xf"
)
echo Renamed %N% files`,
          try: R`في فولدر فيه ٣ صور jpg (أو ملفات فاضية بالامتداد ده) وملف txt، حط [[echo]] قبل [[ren]] وشغّله بـ [[rename-files.bat trip]]، واقرا الأوامر اللي طبعها. وبعدين شيل echo وشغّل بجد.`,
          flag: "script danger",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** لوب صغير [[for %%n in (7 12 345 1234) do (set "NUM=00%%n" & echo %%n -^> !NUM:~-3!)]] جوه سكربت فيه [[setlocal enabledelayedexpansion]]. اكتب الأربع نواتج قبل ما تشغّل.`, done: R`[[7 -> 007]] و [[12 -> 012]] و [[345 -> 345]] و [[1234 -> 234]]: الرقم الرابع اتقص وبقى زي ملف تاني، يعني الصورة رقم ١٢٣٤ كانت هتاخد اسم صورة ٢٣٤ و [[ren]] يفشل. فالـ ٣ خانات تنفع لحد ٩٩٩ ملف بس.`, sol: R`~~~batch d1.bat
@echo off
setlocal enabledelayedexpansion
for %%n in (7 12 345 1234) do (set "NUM=00%%n" & echo %%n -^> !NUM:~-3!)
~~~

~~~text الناتج
7 -> 007
12 -> 012
345 -> 345
1234 -> 234
~~~

- [[00%%n]] بيحط صفرين قدام، و [[!NUM:~-3!]] بياخد آخر ٣ حروف.
- لحد ٩٩٩ ده بيدي ٣ خانات صح، بس [[001234]] آخر ٣ = [[234]]: الرقم اتقص من غير أي رسالة.
- في السكربت: الصورة رقم ١٢٣٤ هتطلب اسم الصورة رقم ٢٣٤، و [[ren]] هيفشل. الحل في التمرين ٥.
- [[-^>]]: الـ [[^]] عشان [[>]] تتطبع كحرف مش توجيه لملف.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** نسخة فيها [[set "NUM=00%N%"]] بدل [[!N!]]. جرّبها على فولدر فيه ٣ ملفات [[IMG 1.jpg]] لـ [[IMG 3.jpg]] (اعملهم بـ [[for /l %%i in (1,1,3) do type nul > "IMG %%i.jpg"]]) واقرا الناتج و [[dir /b]].`, done: R`طلع [[A duplicate file name exists, or the file cannot be found.]] مرتين، وفضل في الفولدر [[photo_000.jpg]] و [[IMG 2.jpg]] و [[IMG 3.jpg]]. السبب إن [[%N%]] اتبدّل بـ [[0]] مرة واحدة وقت قراية الأقواس، فكل الملفات طلبت نفس الاسم. ومع ده آخر سطر قال [[Renamed 3 files]] لأن [[%N%]] بره اللوب صح، يعني الرسالة كدبت.`, sol: R`النسخة البايظة فيها [[set "NUM=00%N%"]]. الملفات اتعملت بـ [[for /l %i in (1,1,3) do @type nul > "IMG %i.jpg"]]:

~~~text الناتج
> rename-broken.bat & dir /b
A duplicate file name exists, or the file
cannot be found.
A duplicate file name exists, or the file
cannot be found.
Renamed 3 files
IMG 2.jpg
IMG 3.jpg
photo_000.jpg
rename-broken.bat
~~~

- البلوك كله اتقري مرة واحدة و [[%N%]] بقت [[0]] في كل اللفات، فالتلات ملفات طلبوا [[photo_000.jpg]]. الأول خده والاتنين التانيين فشلوا.
- **السطر الأخير كداب:** [[Renamed 3 files]] لأن [[set /a N+=1]] اشتغلت ٣ مرات، و [[%N%]] بره اللوب صح. العدّاد بيعدّ المحاولات مش النجاح. عدّ بعد [[ren ... && set /a DONE+=1]] (مشروع «مرقّم صور» بيعمل كده).` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** اعمل ٢٠ ملف [[IMG 1.jpg]] لـ [[IMG 20.jpg]]، وشغّل لوب [[for %%f in (*.jpg) do]] بيعمل [[ren "%%f" "z_!N!_%%f"]] ويعدّ اللفات في [[N]]. كام لفة؟ وبعدين نفس العدد بـ [[for /f]] على [[dir /b]].`, done: R`اللوب العادي لف [[21]] مرة على ٢٠ ملف، وفيه ملف اسمه بقى [[z_21_z_1_IMG 1.jpg]]: اتغيّر اسمه مرتين لأن for كان لسه بيقرا الفولدر. ونفس الحاجة بـ ١٠٠ ملف طلعت ١٠١. و [[for /f]] على [[dir]] لف ٢٠ بالظبط لأن اللستة اتاخدت كاملة قبل أول [[ren]].`, sol: R`~~~batch d3plain.bat
@echo off
setlocal enabledelayedexpansion
set N=0
for %%f in (*.jpg) do (
    set /a N+=1
    ren "%%f" "z_!N!_%%f"
)
echo loops: !N!
~~~

~~~batch d3f.bat
@echo off
setlocal enabledelayedexpansion
set N=0
for /f "delims=" %%f in ('dir /b /a-d *.jpg') do (
    set /a N+=1
    ren "%%f" "z_!N!_%%f"
)
echo loops: !N!
~~~

~~~text الناتج
(٢٠ ملف) > d3plain.bat
loops: 21
> dir /b *.jpg | find /c /v ""
20
> dir /b | findstr /r "z_[0-9]*_z_"
z_21_z_1_IMG 1.jpg
(١٠٠ ملف) > d3plain.bat
loops: 101
(٢٠ ملف جديد) > d3f.bat
loops: 20
~~~

- [[for %%f in (*.jpg)]] بيقرا الفولدر وهو بيلف، و [[z_1_IMG 1.jpg]] الجديد ظهر قدامه فاتعالج تاني. ٢٠ ملف بقوا ٢١ لفة، و ١٠٠ بقوا ١٠١ (نفس فخ درس for على الملفات).
- [[for /f ... in ('dir /b /a-d *.jpg')]]: [[dir]] خلص قبل أول [[ren]]، فـ ٢٠ لفة بالظبط. السكربت الأصلي بيستخدم الطريقة دي عشان كده.` },
            { lvl: 'تطبيق', t: R`**ابني:** زوّد وضع تجربة: لو تاني argument [[/dry]] السكربت يطبع أوامر [[ren]] بس (الأمر في متغير زي [[ACTION]] في درس clean-temp.bat). [[rename-files.bat trip /dry]].`, done: R`مع [[/dry]] اتطبع سطر [[ren "..." "trip_001.jpg"]] لكل صورة و [[dir /b]] بعدها لسه بالأسامي القديمة، ومن غيره الأسامي اتغيرت. والـ [[/dry]] اشتغل كمان بـ [[/DRY]] لأنك قارنت بـ [[if /i]].`, sol: R`~~~batch rename-dry.bat
@echo off
setlocal enabledelayedexpansion
set "PREFIX=%~1"
if "%PREFIX%"=="" set "PREFIX=photo"
set "ACTION=ren"
if /i "%~2"=="/dry" set "ACTION=echo ren"
set N=0
for /f "delims=" %%f in ('dir /b /a-d /od *.jpg 2^>nul') do (
    set /a N+=1
    set "NUM=00!N!"
    %ACTION% "%%f" "%PREFIX%_!NUM:~-3!%%~xf"
)
echo Renamed %N% files
~~~

~~~text الناتج (٣ صور: beach و cat و sunset بالترتيب ده في التاريخ)
> rename-dry.bat trip /dry & dir /b
ren "beach.jpg" "trip_001.jpg"
ren "cat.jpg" "trip_002.jpg"
ren "sunset.jpg" "trip_003.jpg"
Renamed 3 files
beach.jpg
cat.jpg
sunset.jpg
> rename-dry.bat trip /DRY
(نفس الـ ٣ سطور)
> rename-dry.bat trip & dir /b
Renamed 3 files
trip_001.jpg
trip_002.jpg
trip_003.jpg
~~~

- [[set "ACTION=echo ren"]]: نفس السطر بالظبط بيتطبع بدل ما يتنفّذ، فاللي شايفه في الـ dry هو اللي هيحصل.
- [[if /i]] خلّت [[/DRY]] زي [[/dry]].
- رسالة [[Renamed 3 files]] في الـ dry مضلّلة شوية. في سكربت حقيقي اطبع [[would rename]] في الوضع ده.` },
            { lvl: 'تحدي', t: R`**مسألة:** خلّي عدد الخانات يتحدد لوحده: عدّ الصور الأول بـ [[dir /b /a-d *.jpg | find /c /v ""]]، ولو أكتر من ٩٩٩ استخدم ٤ خانات. جرّبه على ١٠٠٠ ملف فاضي اتعملوا بـ [[for /l]].`, done: R`على ١٠٠٠ ملف الأسامي من [[photo_0001.jpg]] لـ [[photo_1000.jpg]] ومفيش ولا رسالة duplicate، و [[dir /b photo_*.jpg | find /c /v ""]] طبع [[1000]]. وعلى ٣ ملفات فضلت ٣ خانات.`, sol: R`~~~batch rename-auto.bat
@echo off
setlocal enabledelayedexpansion
set "PREFIX=%~1"
if "%PREFIX%"=="" set "PREFIX=photo"
for /f %%c in ('dir /b /a-d *.jpg 2^>nul ^| find /c /v ""') do set COUNT=%%c
set "PAD=000" & set W=3
if %COUNT% gtr 999 (set "PAD=0000" & set W=4)
set N=0
for /f "delims=" %%f in ('dir /b /a-d /od *.jpg 2^>nul') do (
    set /a N+=1
    set "NUM=%PAD%!N!"
    ren "%%f" "%PREFIX%_!NUM:~-%W%!%%~xf"
)
echo Renamed %N% files with %W% digits
~~~

~~~text الناتج
(١٠٠٠ ملف IMG 1.jpg لـ IMG 1000.jpg)
> rename-auto.bat
Renamed 1000 files with 4 digits
> dir /b photo_*.jpg | find /c /v ""
1000
> dir /b photo_0001.jpg photo_1000.jpg
photo_0001.jpg
photo_1000.jpg
(٣ ملفات)
> rename-auto.bat & dir /b
Renamed 3 files with 3 digits
photo_001.jpg
photo_002.jpg
photo_003.jpg
~~~

- **العدّ الأول:** [[dir /b /a-d *.jpg | find /c /v ""]] جوه [[for /f]] (بـ [[^|]]) بيحط العدد في [[COUNT]].
- **[[PAD]] و [[W]]:** ٣ أصفار وآخر ٣، أو ٤ أصفار وآخر ٤ لو أكتر من ٩٩٩.
- **[[!NUM:~-%W%!]]:** [[%W%]] بيتبدّل الأول (قيمته ثابتة قبل اللوب)، وبعدين [[!NUM:~-4!]] وقت كل لفة. خليط الاتنين ده بيشتغل لأن [[W]] مبيتغيّرش جوه البلوك.
- مفيش ولا [[duplicate]]، والعدّ النهائي ١٠٠٠ = كل الملفات اتغيّرت.` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** حط في الفولدر ملف اسمه [[wow!.jpg]] جنب صورتين عاديين وشغّل السكربت الأصلي.`, done: R`الصورتين العاديين اتغيروا، و [[wow!.jpg]] طلّع [[The syntax of the command is incorrect.]] وفضل باسمه: مع delayed expansion علامة [[!]] اللي في الاسم اتاكلت مع اللي بعدها. والحل يا إما تقفل الـ delayed expansion جوه اللوب وتفتحه بس للعدّاد، يا إما تعمله في PowerShell (درس «batch ولا PowerShell؟»).`, sol: R`~~~text الناتج (a.jpg ثم wow!.jpg ثم b.jpg بالترتيب ده في التاريخ)
> rename-files.bat & dir /b
The syntax of the command is incorrect.
Renamed 3 files
photo_001.jpg
photo_003.jpg
wow!.jpg
~~~

- مع [[enabledelayedexpansion]]، السطر [[ren "%%f" ...]] بقى [[ren "wow!.jpg" "photo_!NUM:~-3!.jpg"]]. الـ [[!]] اللي في الاسم اتقفلت مع الـ [[!]] اللي بعدها، والكلام اللي بينهم اتشال، فالأمر بقى مكسور.
- الملف فضل باسمه، و [[photo_002]] اتساب فاضي (رقمه راح عليه)، والرسالة بتقول ٣ برضه.
- **الحلول:** اقفل الـ delayed expansion في اللوب وابعت الاسم لـ [[call :one "%%f"]] (درس for و delayed expansion، ومشروع «مرقّم صور» تحت)، أو اعمله PowerShell بـ [[-LiteralPath]] (تمرين ٣ في درس «batch ولا PowerShell؟»).` },
          ],
          deep: {
            why: "ألبوم رحلة، أو صفحات ماسحة ضوئية، أو سكرينشوتات مشروع: أسامي عشوائية وعايزها مترقمة بالترتيب. سكربت batch صغير بيعملها من غير أي برنامج، وبيتشغّل بالسحب أو الدبل كليك.",
            how: R`[[dir /od]] بيرتب بتاريخ آخر تعديل. [[/o-d]] للعكس، و [[/on]] بالاسم. و [[/a-d]] معناها «من غير اللي عليهم attribute D» يعني الفولدرات.

[[for /f "delims="]] عشان الأسامي اللي فيها مسافات تيجي كاملة (درس for /f).

[[set "NUM=00!N!"]] وبعدين [[!NUM:~-3!]]: [[:~-3]] معناها «آخر ٣ حروف»، و [[:~0,3]] أول ٣. ده بيشتغل مع [[%VAR:~...%]] و [[!VAR:~...!]]. لو عندك أكتر من 999 ملف خليها 000 و [[~-4]].

[[%PREFIX%]] بالنسبة المئوية جوه اللوب مش مشكلة لأنه مش بيتغير جوه. و [[%N%]] في آخر سطر بره الأقواس فبيتقري صح.

علامة [[!]] في أسامي الملفات: مع enabledelayedexpansion، أي اسم فيه [[!]] بيتاكل جزء منه وrename يفشل. لو عندك أسامي زي كده، PowerShell (درس rename-photos.ps1) أضمن.

امتدادات أكتر: كرر السكربت بـ [[*.png]]، لأن [[dir /od *.jpg *.png]] بيرتب كل نوع لوحده.`,
            when: "ترقيم صور أو ملفات ممسوحة أو أي فولدر محتاج أسامي منظمة، من غير ما تفتح PowerShell.",
            mistakes: R`[[for %%f in (*.jpg)]] مع ren فملفات تتغيّر مرتين. أو [[%N%]] جوه اللوب بدل [[!N!]] فكل الملفات تاخد نفس الرقم وأول واحد بس ينجح. أو تشغّله على الفولدر الغلط من غير التجربة بـ echo. أو photo_001 موجود أصلًا من تشغيلة قديمة فيطلع [[A duplicate file name exists]] للملف ده؛ شغّل ببادئة جديدة.`
          },
          teach: R`## الفكرة

السكربت بياخد لستة صور jpg مرتبة بالتاريخ، ويدّي كل واحدة اسم جديد: البادئة، و [[_]]، ورقم بـ ٣ خانات، والامتداد. اتجرب على ويندوز 11 في فولدر فيه مسافة، بـ ٣ صور تواريخها مختلفة ([[z.jpg]] الأقدم، وبعدها [[IMG 2.jpg]]، وبعدها [[IMG 1.jpg]]) و [[note.txt]].

---

## ١. البادئة والعدّاد

~~~cmd
setlocal enabledelayedexpansion
set "PREFIX=%~1"
if "%PREFIX%"=="" set "PREFIX=photo"
set N=0
~~~

- [[enabledelayedexpansion]]: عشان العدّاد هيتغيّر جوه اللوب ونقراه بـ [[!N!]] (درس for و delayed expansion).
- PREFIX من أول argument، أو [[photo]] لو مفيش.

---

## ٢. اللستة: [[dir /b /a-d /od *.jpg]]

جوه الـ for فيه أمر [[dir]]. جربته لوحده:

~~~text الناتج (اتشغّل فعلًا)
z.jpg
IMG 2.jpg
IMG 1.jpg
~~~

| الحتة | معناها |
|---|---|
| [[/b]] | (bare) أسامي الملفات بس، من غير تاريخ وحجم وسطور ملخص |
| [[/a-d]] | الـ attribute مش [[d]] (directory)، يعني ملفات من غير فولدرات |
| [[/od]] | رتّب (o من order) بالتاريخ (d من date)، الأقدم الأول |
| [[*.jpg]] | الصور بس، فـ note.txt بره |

---

## ٣. ليه [[for /f]] على dir، مش [[for %%f in (*.jpg)]]؟

~~~cmd
for /f "delims=" %%f in ('dir /b /a-d /od *.jpg 2^>nul') do (
~~~

- [[for /f ... in ('...')]]: شغّل الأمر **مرة واحدة** وخد سطوره (درس for /f). اللستة بتتجهز قبل أي rename.
- [[for %%f in (*.jpg)]] العادي بيقرا الفولدر وهو ماشي، فممكن يقابل [[photo_001.jpg]] اللي لسه عامله ويغيّر اسمه تاني.
- [["delims="]]: السطر كامل، عشان [[IMG 2.jpg]] متتقصّش عند المسافة.
- [[2^>nul]]: اخفي [[File Not Found]] لو مفيش صور. والـ [[^]] لأن الأمر جوه [[' ']].

---

## ٤. جوه اللوب: الترقيم بأصفار

~~~cmd
    set /a N+=1
    set "NUM=00!N!"
    ren "%%f" "%PREFIX%_!NUM:~-3!%%~xf"
~~~

الحيلة: حط صفرين قبل الرقم، وبعدين خد **آخر ٣ حروف**. [[!NUM:~-3!]] معناها «من المتغير NUM، ابدأ من ٣ حروف قبل الآخر». جربتها على 3 أرقام:

~~~text الناتج (اتشغّل فعلًا)
007 -> 007
0012 -> 012
00345 -> 345
~~~

وبعدين:

| الحتة | مثال |
|---|---|
| [["%%f"]] | الاسم القديم، بين تنصيص عشان المسافات: [["IMG 2.jpg"]] |
| [[%PREFIX%]] | [[trip]]. بـ [[%]] عادي لأنه مش بيتغيّر جوه اللوب |
| [[_!NUM:~-3!]] | شرطة وبعدها آخر ٣ حروف من NUM، زي [[_002]]. بـ [[!]] عشان NUM بيتغيّر كل لفة |
| [[%%~xf]] | امتداد الملف الأصلي: [[.jpg]] |

---

## ٥. التجربة الآمنة: [[echo]] قبل [[ren]]

حطيت [[echo]] قبل [[ren]] وشغّلت [[rename-files.bat trip]]. الأوامر اتطبعت بدل ما تتنفذ:

~~~text الناتج (اتشغّل فعلًا)
ren "z.jpg" "trip_001.jpg"
ren "IMG 2.jpg" "trip_002.jpg"
ren "IMG 1.jpg" "trip_003.jpg"
Renamed 3 files
~~~

قريتها، شكلها صح، فشلت [[echo]] وشغّلت بجد:

~~~text الناتج (اتشغّل فعلًا)
Renamed 3 files
~~~

والفولدر بقى [[trip_001.jpg]] و [[trip_002.jpg]] و [[trip_003.jpg]] و [[note.txt]] زي ما هو. ولو مفيش jpg خالص: [[Renamed 0 files]] من غير أي error.

[[%N%]] في آخر سطر بعلامات النسبة عادي، لأنه بره الأقواس فبيتقري بعد اللوب.

---

## الخلاصة

| الحتة | ليه |
|---|---|
| [[dir /b /a-d /od]] | لستة ملفات بس، مرتبة بالتاريخ |
| [[for /f ... ('...')]] | اللستة تتاخد مرة واحدة قبل التغيير |
| [[set "NUM=00!N!"]] + [[!NUM:~-3!]] | رقم بـ ٣ خانات دايمًا، فالترتيب في Explorer يمشي صح |
| [[%%~xf]] | الامتداد بيتاخد من الملف الأصلي، فالـ jpg يفضل jpg |
| [[echo ren ...]] | جرّب الأول: اطبع الأوامر وشوفها قبل ما تغيّر أسامي بجد |`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[setlocal]] بيخلي المتغيرات تتمسح لما السكربت يخلص، و [[enabledelayedexpansion]] بيشغّل [[!N!]] اللي بتتقري وقت كل لفة. لازم هنا لأن N بيتغيّر جوه اللوب، و [[%N%]] جواه كانت هتفضل [[0]]. خلي بالك: أي صورة اسمها فيه [[!]] الاسم بتاعها هيتبوّظ والـ ren هيفشل عليها.",
            "البادئة اللي هتتحط قبل الرقم بتيجي من أول argument، و [[%~1]] بتشيل علامات التنصيص لو حد كتب [[\"my trip\"]]. والتنصيص حوالين [[PREFIX=...]] كلها بيمنع مسافة مستخبية في آخر السطر.",
            "لو محدش بعت argument، البادئة تبقى [[photo]]، فالصور تبقى [[photo_001.jpg]] وهكذا. التنصيص حوالين [[%PREFIX%]] بيخلي المقارنة متقعش لو المتغير فاضي.",
            "بيبدأ العدّاد من صفر، وأول صورة هتاخد [[1]] لأن الزيادة بتحصل قبل الـ ren.",
            "[[dir /b]] أسامي بس، و [[/a-d]] من غير فولدرات، و [[/od]] مرتبة بالتاريخ من الأقدم للأحدث عشان الترقيم يمشي بترتيب التصوير. [[for /f]] بيشغّل الـ dir مرة واحدة الأول ويقرا اللستة كلها، فالملفات اللي اتغيّر اسمها مش بترجع تدخل اللوب تاني. و [[2^>nul]] بيخفي [[File Not Found]] لو مفيش صور، والـ [[^]] عشان التوجيه يروح للـ dir مش للـ for.",
            "بيزوّد العدّاد واحد مع كل صورة.",
            "بيحط صفرين قبل الرقم كنص: [[1]] تبقى [[001]] و [[12]] تبقى [[0012]]. الفكرة إن السطر اللي جاي ياخد آخر ٣ حروف بس، فكل الأرقام تبقى بنفس الطول وتترتب صح في Explorer ([[010]] بعد [[009]] مش بعد [[001]]).",
            "[[ren]] بيغيّر اسم الصورة. [[!NUM:~-3!]] آخر ٣ حروف من NUM ([[0012]] تبقى [[012]])، و [[%%~xf]] امتداد الملف الأصلي ([[.jpg]]). التنصيص حوالين الاسمين لازم لأن أسامي الصور ممكن يبقى فيها مسافات. الاسم الجديد اسم بس من غير فولدر، لأن [[ren]] مش بيقبل ينقل الملف.",
            "بيقفل قوس الـ [[do]] بتاع اللوب.",
            "بيطبع عدد الصور اللي اتغيّر اسمها. [[%N%]] هنا بتجيب القيمة الصح لأن السطر ده بره اللوب وبيتقري بعد ما خلص."
          ],
          sol: R`جربته على ويندوز 11 في فولدر فيه مسافة، بـ [[IMG 1.jpg]] و [[IMG 2.jpg]] و [[z.jpg]] بتواريخ مختلفة و [[note.txt]]: بـ echo قبل ren طبع ٣ أوامر زي [[ren "IMG 2.jpg" "trip_001.jpg"]] (الأقدم الأول)، ومن غيرها الفولدر بقى [[trip_001.jpg]] و [[trip_002.jpg]] و [[trip_003.jpg]] و note.txt زي ما هو، و [[Renamed 3 files]].

لو شغلته تاني بنفس البادئة ونفس الصور، كل ملف بياخد نفس اسمه ومفيش errors. بس لو ضفت صورة أقدم منهم وشغلته بنفس البادئة، الترقيم بيتزحلق: طلع [[A duplicate file name exists, or the file cannot be found.]] ٣ مرات، والصورة الجديدة فضلت باسمها، و trip_003 بقى trip_004، والسطر الأخير قال [[Renamed 4 files]] لأنه بيعدّ المحاولات مش اللي نجح. فشغّله ببادئة جديدة. ولو مفيش jpg خالص هيطبع [[Renamed 0 files]] من غير أي error بفضل [[2^>nul]]. وصورة اسمها [[wow!.jpg]] طلّعت [[The syntax of the command is incorrect.]] وفضلت زي ما هي، بسبب الـ [[!]] مع delayed expansion.`
        },
        {
          cmd: "clean-temp.bat",
          ref: [{ t: "Microsoft Learn: forfiles", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/forfiles" }, { t: "Microsoft Learn: del", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/del" }, { t: "Microsoft Learn: if", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/if" }],
          title: "نضّف TEMP والملفات القديمة بدبل كليك",
          desc: R`سكربت بيعمل حاجتين: يفضّي فولدر [[%TEMP%]] (الملفات المؤقتة اللي البرامج بتسيبها)، ويمسح ملفات [[.tmp]] و [[.log]] أقدم من 30 يوم في فولدر تاني (Downloads هنا). ولو شغلته بـ [[clean-temp.bat /dry]] بيطبع اللي كان هيمسحه بس.

الجزء الأول: [[del /q /f /s "%TEMP%\*"]] بيمسح كل الملفات في TEMP واللي تحته من غير أسئلة (درس del / rd)، و [[>nul 2>&1]] بيخفي رسايل الملفات المفتوحة اللي مش هتتمسح (وده طبيعي، البرامج الشغالة ماسكاها). وبعدين [[for /d]] بيلف على الفولدرات اللي جوه TEMP ويمسحها بـ [[rd /s /q]].

الجزء التاني بـ [[forfiles]]، أمر معمول للحكاية دي بالظبط: [[/p]] الفولدر، و [[/s]] واللي تحته، و [[/m *.tmp]] الأسامي، و [[/d -30]] اللي آخر تعديل عليها من 30 يوم أو أكتر، و [[/c "cmd /c ..."]] الأمر اللي يتنفذ على كل ملف، و [[@path]] مسار الملف بعلامات تنصيص. والأمر محطوط في متغير [[ACTION]]: [[del /q]] عادي، أو [[echo would delete]] في وضع التجربة. و [[2>nul]] بيخفي «No files found» لو مفيش حاجة قديمة.`,
          example: R`@echo off
setlocal
if not defined TEMP exit /b 1
set "TARGET=%USERPROFILE%\Downloads"
set "DAYS=30"
set "ACTION=del /q"
if /i "%~1"=="/dry" set "ACTION=echo would delete"
echo [1/2] Emptying %TEMP% (files in use are skipped)
if /i not "%~1"=="/dry" (
    del /q /f /s "%TEMP%\*" >nul 2>&1
    for /d %%d in ("%TEMP%\*") do rd /s /q "%%d" 2>nul
)
echo [2/2] .tmp and .log files older than %DAYS% days in %TARGET%
forfiles /p "%TARGET%" /s /m *.tmp /d -%DAYS% /c "cmd /c %ACTION% @path" 2>nul
forfiles /p "%TARGET%" /s /m *.log /d -%DAYS% /c "cmd /c %ACTION% @path" 2>nul
echo Done.
pause`,
          try: R`شغّله من CMD بـ [[clean-temp.bat /dry]] الأول واقرا اللستة. وبعدين غيّر TARGET لفولدر تجربة فيه ملفات tmp قديمة، وشغّله من غير /dry.`,
          flag: "script danger",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في سكربت تجربة اكتب [[set "TEMP="]] وبعده [[echo del /q /f /s "%TEMP%\*"]] (بـ [[echo]] قدامه، متشيلهاش). إيه اللي هيتطبع؟ وده كان هيمسح إيه لو [[echo]] مش موجودة؟`, done: R`اتطبع [[del /q /f /s "\*"]]: المتغير الفاضي اختفى والمسار بقى جذر الدرايف كله. وده بالظبط اللي السطر [[if not defined TEMP exit /b 1]] بيمنعه، وزوّدت نفس الحماية لـ [[TARGET]].`, sol: R`~~~batch ct1.bat
@echo off
set "TEMP="
echo del /q /f /s "%TEMP%\*"
~~~

~~~text الناتج
del /q /f /s "\*"
~~~

- [[%TEMP%]] الفاضي اختفى من غير رسالة، والمسار بقى [[\*]] = جذر الدرايف اللي انت فيه، و [[/s]] = كل الفولدرات تحت.
- من غير [[echo]] كان هيبدأ يمسح كل ملف مسموحلك تمسحه في الدرايف.
- **[[if not defined TEMP exit /b 1]]** أول سطر في السكربت بيمنع ده. ونفس الحماية لأي متغير داخل في مسار مسح: [[if not defined TARGET exit /b 1]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** حد كتب [[forfiles /p "%TARGET%\" /m *.tmp /c "cmd /c echo @file"]] (بـ [[\]] قبل علامة التنصيص) عشان «يتأكد إنه فولدر». شغّله واقرا الرسالة.`, done: R`طلع [[ERROR: Invalid argument/option - '@file'.]] و [[Type "FORFILES /?" for usage.]] والرقم [[1]]: الـ [[\"]] اتقرت علامة تنصيص عادية جوه الكلام فاتلخبط ترتيب الـ arguments. من غير الـ [[\]] طبع أسامي الـ tmp عادي.`, sol: R`~~~batch ct2.bat
@echo off
set "TARGET=%~dp0ct"
forfiles /p "%TARGET%\" /m *.tmp /c "cmd /c echo @file"
echo errorlevel=%errorlevel%
forfiles /p "%TARGET%" /m *.tmp /c "cmd /c echo @file"
echo errorlevel=%errorlevel%
~~~

~~~text الناتج
ERROR: Invalid argument/option - '@file'.
Type "FORFILES /?" for usage.
errorlevel=1

"a.tmp"
"new.tmp"
errorlevel=0
~~~

- [["...\ct\"]]: الـ [[\"]] في آخر الـ argument اتقرت «علامة تنصيص عادية جوه الكلام» مش قفلة. فالـ argument فضل مفتوح وبلع [[ /m *.tmp /c ]]، و [[forfiles]] لقى [["@file"]] لوحدها في مكان غلط.
- ده بيحصل في البرامج اللي بتقسّم الـ arguments بقواعد C، ومنها [[forfiles]]. [[if exist "%TARGET%\"]] شغالة عادي لأن [[if]] جوه CMD نفسه.
- **التصليح:** من غير [[\]]، والفحص إنه فولدر يتعمل قبلها بـ [[if not exist "%TARGET%\" exit /b 1]].` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** في فولدر تجربة جوه TEMP اعمل [[a.tmp]] و [[b.log]] و [[sub\c.tmp]] و [[keep.txt]] و [[new.tmp]]، وخلّي الأربعة الأولانيين قدام ٤٠ يوم بـ [[powershell -c "(Get-Item a.tmp).LastWriteTime=(Get-Date).AddDays(-40)"]]. وجّه TARGET للفولدر ده، وشغّل [[/dry]] وعدّ السطور بـ [[| find /c "would delete"]]، وبعدين شغّله بجد و [[dir /b /s]].`, done: R`العدّ طلع [[3]]، ومفيش ملف اتمسح في الـ dry. وبعد التشغيل الحقيقي فضل [[keep.txt]] (قديم بس مش tmp ولا log) و [[new.tmp]] (جديد) والفولدر [[sub]] فاضي، والتلاتة القديمة اتمسحت.`, sol: R`نسخة التجربة: نفس السكربت، والسطر [[set "TARGET=..."]] بقى [[if not defined TARGET set "TARGET=%USERPROFILE%\Downloads"]] عشان أوجّهه بره. و [[TEMP]] متوجّه لفولدر تجربة فيه [[x.tmp]] وفولدر [[olddir]].

~~~text الناتج (المسارات متختصرة، و < nul مكان الزرار)
> clean-temp.bat /dry < nul | find /c "would delete"
3
> clean-temp.bat /dry < nul
[1/2] Emptying C:\scratch\u15\c\faketemp (files in use are skipped)
[2/2] .tmp and .log files older than 30 days in C:\scratch\u15\c\ct3

would delete "C:\scratch\u15\c\ct3\a.tmp"
would delete "C:\scratch\u15\c\ct3\sub\c.tmp"

would delete "C:\scratch\u15\c\ct3\b.log"
Done.
Press any key to continue . . .
> dir /b /s ct3 & dir /b faketemp
C:\scratch\u15\c\ct3\a.tmp
C:\scratch\u15\c\ct3\b.log
C:\scratch\u15\c\ct3\keep.txt
C:\scratch\u15\c\ct3\new.tmp
C:\scratch\u15\c\ct3\sub
C:\scratch\u15\c\ct3\sub\c.tmp
olddir
x.tmp
> clean-temp.bat < nul
[1/2] Emptying C:\scratch\u15\c\faketemp (files in use are skipped)
[2/2] .tmp and .log files older than 30 days in C:\scratch\u15\c\ct3


Done.
Press any key to continue . . .
> dir /b /s ct3 & dir /b faketemp
C:\scratch\u15\c\ct3\keep.txt
C:\scratch\u15\c\ct3\new.tmp
C:\scratch\u15\c\ct3\sub
~~~

- الـ dry عدّ ٣ ومسحش حاجة، لا من ct3 ولا من TEMP.
- الحقيقي مسح التلاتة القديمة، وساب [[keep.txt]] (قديم بس مش tmp ولا log) و [[new.tmp]] (جديد) و [[sub]] فاضي، وفضّى TEMP التجربة كله.
- السطور الفاضية: [[forfiles]] بيطبع سطر فاضي قبل أول نتيجة (ده اللي التمرين ٥ بيتعامل معاه).
- **ليه TEMP متوجّه:** السكربت الأصلي بيفضّي TEMP بتاعك الحقيقي، ده مش حاجة تجرّبها وانت بتختبر منطق.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[forfiles /?]] بس، لاقي المتغير اللي بيطلّع حجم الملف واللي بيطلّع تاريخ آخر تعديل، واكتب سطر بيطبع اسم كل ملف وحجمه وتاريخه في فولدر التجربة.`, done: R`السطرين في الـ help: [[@fsize   - returns the size of the file in]] و [[@fdate   - returns the last modified date of the]]، والأمر [[forfiles /m *.* /c "cmd /c echo @file @fsize @fdate"]] طبع سطر زي [["keep.txt" 3 9/24/2026]] (شكل التاريخ حسب إعدادات ويندوز).`, sol: R`~~~text الناتج
> forfiles /? | findstr /c:"@fsize" /c:"@fdate"
                        @fsize   - returns the size of the file in
                        @fdate   - returns the last modified date of the
    FORFILES /S /M *.doc /C "cmd /c echo @fsize"
> forfiles /m *.* /c "cmd /c echo @file @fsize @fdate"

"a.tmp" 3 11/13/2026
"b.log" 3 11/13/2026
"keep.txt" 3 11/13/2026
"new.tmp" 3 12/23/2026
~~~

- [[@fsize]] بالبايت، و [[@fdate]] بشكل التاريخ اللي في إعدادات ويندوز (هنا شهر/يوم/سنة). الملفات القديمة اتعملت بـ PowerShell قبل ٤٠ يوم.
- [[@file]] بيطلع بين علامات تنصيص لوحده، فتقدر تمرّره لأمر تاني من غير ما تحط تنصيص.
- [[findstr /c:"..." /c:"..."]] = أي سطر فيه واحدة من الكلمتين. السطر التالت مثال من نفس الـ help.` },
            { lvl: 'تحدي', t: R`**ابني:** خلّي السكربت يكتب في [[clean.log]] جنبه سطر لكل تشغيلة: التاريخ، والوضع (dry أو real)، وعدد الملفات اللي اتمسحت أو كانت هتتمسح (عدّها قبل المسح بـ [[forfiles ... /c "cmd /c echo @path" 2>nul | find /c ":"]]، مش [[find /c /v ""]]: forfiles بيطبع سطر فاضي قبل أول نتيجة فالعدّ هيزيد واحد). وشيل [[pause]] لو اتبعت [[/quiet]] عشان يشتغل من Task Scheduler.`, done: R`على نفس فولدر التجربة: تشغيلة dry كتبت [[dry 3]] والتشغيلة الحقيقية [[real 3]] والتالتة [[real 0]] (مفيش حاجة فاضلة)، والسكربت خلص من غير ما يستنى زرار مع [[/quiet]]. ومفيش ولا مسار جوه اللوج بره فولدر التجربة.`, sol: R`~~~batch clean2.bat
@echo off
setlocal
if not defined TEMP exit /b 1
if not defined TARGET set "TARGET=%USERPROFILE%\Downloads"
set "DAYS=30"
set "MODE=real"
set "ACTION=del /q"
set "QUIET="
for %%a in (%*) do (
    if /i "%%~a"=="/dry" (set "MODE=dry" & set "ACTION=echo would delete")
    if /i "%%~a"=="/quiet" set "QUIET=1"
)
set N=0
for %%m in (tmp log) do for /f %%c in ('forfiles /p "%TARGET%" /s /m *.%%m /d -%DAYS% /c "cmd /c echo @path" 2^>nul ^| find /c ":"') do set /a N+=%%c
if "%MODE%"=="real" (
    del /q /f /s "%TEMP%\*" >nul 2>&1
    for /d %%d in ("%TEMP%\*") do rd /s /q "%%d" 2>nul
)
for %%m in (tmp log) do forfiles /p "%TARGET%" /s /m *.%%m /d -%DAYS% /c "cmd /c %ACTION% @path" 2>nul
>> "%~dp0clean.log" echo %date% %time:~0,8% %MODE% %N% "%TARGET%"
echo %MODE%: %N% files
if not defined QUIET pause
exit /b 0
~~~

~~~text الناتج (فولدر تجربة ct5 بنفس ملفات التمرين ٣)
> forfiles /p ct5 /s /m *.tmp /d -30 /c "cmd /c echo @path" | find /c /v ""
3
> forfiles /p ct5 /s /m *.tmp /d -30 /c "cmd /c echo @path" | find /c ":"
2
> clean2.bat /dry /quiet

would delete "C:\scratch\u15\c\ct5\a.tmp"
would delete "C:\scratch\u15\c\ct5\sub\c.tmp"

would delete "C:\scratch\u15\c\ct5\b.log"
dry: 3 files
> clean2.bat /quiet


real: 3 files
> clean2.bat /quiet
real: 0 files
> type clean.log
Wed 12/23/2026  7:19:58 dry 3 "C:\scratch\u15\c\ct5"
Wed 12/23/2026  7:19:58 real 3 "C:\scratch\u15\c\ct5"
Wed 12/23/2026  7:19:58 real 0 "C:\scratch\u15\c\ct5"
~~~

- **العدّ:** ملفين tmp قدام بس [[find /c /v ""]] قال ٣ (السطر الفاضي). [[find /c ":"]] بيعدّ السطور اللي فيها [[:]]، وكل مسار كامل فيه [[C:]].
- **[[for %%m in (tmp log)]]:** الامتدادات من غير [[*]]. لو كتبت [[(*.tmp *.log)]] الـ [[for]] كان هيدوّر على ملفات بالاسم ده في الفولدر الحالي بدل ما يعدّيهم كنص.
- **[[for %%a in (%*)]]:** بيلف على كل الـ arguments، فـ [[/dry /quiet]] و [[/quiet /dry]] واحد.
- **[[/quiet]]:** مفيش [[pause]]، فالسكربت خلص من غير ما يستنى زرار. ده اللي Task Scheduler محتاجه (مفيش حد يدوس).
- العدّ بيتعمل **قبل** المسح، فالرقم في الوضع الحقيقي = اللي اتمسح فعلًا (إلا ملف مفتوح فشل مسحه).
- اللوج فيه مسار فولدر التجربة بس.` },
          ],
          deep: {
            why: "فولدر TEMP بيكبر لعشرات الجيجات من installers وكاش برامج، و Downloads مليان ملفات مؤقتة ولوجات قديمة. تنضيفهم بالإيد ممل، وسكربت بدبل كليك أو في Task Scheduler مرة في الشهر بيخلّص الموضوع.",
            how: R`[[%TEMP%]] غالبًا [[C:\Users\اسمك\AppData\Local\Temp]]. مسح محتواه آمن عمومًا لأن البرامج المفروض متعتمدش عليه بعد ما تقفل، والملفات المفتوحة مش هتتمسح أصلًا. بس اقفل البرامج الكبيرة (installers شغالة مثلًا) قبلها.

[[if /i]] مقارنة من غير فرق كابيتال وسمول، فـ [[/DRY]] و [[/dry]] الاتنين.

[[forfiles]]:
[[/d -30]] يعني آخر تعديل من 30 يوم أو أقدم. و [[/d +30]] أحدث (بس بيتلخبط مع تواريخ المستقبل، فخليك في السالب).
[[@path]] المسار الكامل بعلامات تنصيص، و [[@file]] الاسم، و [[@isdir]] TRUE لو فولدر.
الأمر بعد [[/c]] بيتنفذ في cmd جديد لكل ملف، فبطيء مع آلاف الملفات، بس كويس للحالات دي.
لو مفيش ولا ملف بيطبع [[ERROR: No files found with the specified search criteria.]] ويرجع errorlevel 1، وده مش مشكلة.

وضع التجربة: بدل ما تكتب السكربت مرتين، الأمر نفسه في متغير. ده نفس فكرة [[-WhatIf]] في PowerShell بس بإيدك.

[[pause]] في الآخر عشان الدبل كليك. لو هتحطه في Task Scheduler امسح pause، وإلا المهمة هتفضل مستنية زرار للأبد.`,
            when: "تنضيف شهري للجهاز، أو قبل ما تعمل باك أب للديسك، أو جهاز سيرفر بيتملي لوجات.",
            mistakes: R`تغيّر TARGET لفولدر مهم من غير ما تجرّب [[/dry]]. أو تحط [[del /s /q "%TEMP%\*"]] والمتغير TEMP فاضي لسبب ما، فالمسح يبقى [[del /s /q "\*"]] على جذر الدرايف! (عشان كده تاني سطر في السكربت [[if not defined TEMP exit /b 1]]: أي سكربت مسح فيه متغير في المسار لازم يتأكد إنه متعرّف الأول). أو تسيب pause في سكربت مجدول.`
          },
          teach: R`## الفكرة

جزئين: يفضّي فولدر [[%TEMP%]]، ويمسح ملفات [[.tmp]] و [[.log]] الأقدم من 30 يوم في Downloads. والأهم: وضع تجربة [[/dry]] بيطبع اللي **كان** هيتمسح من غير ما يمسح. اتجرب على ويندوز 11، بس TEMP و USERPROFILE كانوا متغيّرين لفولدرات تجربة اسمها فيه مسافات ([[fake temp]] و [[fake user]])، مش الحقيقيين. وفي Downloads التجربة: [[setup.tmp]] و [[app.log]] و [[old stuff\x.tmp]] و [[keep.txt]] تاريخهم من 45 يوم، و [[new.tmp]] جديد.

---

## ١. حماية وإعدادات

~~~cmd
setlocal
if not defined TEMP exit /b 1
set "TARGET=%USERPROFILE%\Downloads"
set "DAYS=30"
set "ACTION=del /q"
if /i "%~1"=="/dry" set "ACTION=echo would delete"
~~~

- [[if not defined TEMP exit /b 1]]: لو TEMP مش موجود لأي سبب، اخرج. ليه؟ لأن [["%TEMP%\*"]] كانت هتبقى [["\*"]]، يعني **جذر الدرايف كله**. أي سكربت بيمسح بمسار فيه متغير لازم يتأكد منه الأول.
- [[%USERPROFILE%]]: فولدر اليوزر، زي [[C:\Users\ali]].
- [[ACTION]]: **الأمر نفسه في متغير**. عادي = [[del /q]] (امسح من غير سؤال، q من quiet). ولو أول argument [[/dry]] يبقى [[echo would delete]]، فبدل المسح يطبع.
- [[if /i]]: من غير فرق كابيتال وسمول، فـ [[/DRY]] تشتغل.

---

## ٢. تفضية TEMP

~~~cmd
if /i not "%~1"=="/dry" (
    del /q /f /s "%TEMP%\*" >nul 2>&1
    for /d %%d in ("%TEMP%\*") do rd /s /q "%%d" 2>nul
)
~~~

| الحتة | معناها |
|---|---|
| [[del /q /f /s "%TEMP%\*"]] | امسح كل الملفات: [[/q]] من غير سؤال، [[/f]] حتى الـ read-only، [[/s]] واللي في الفولدرات الفرعية |
| [[>nul 2>&1]] | اخفي كل الرسايل، ومنها رسايل الملفات المفتوحة اللي مش هتتمسح |
| [[for /d %%d in ("%TEMP%\*")]] | لف على الفولدرات اللي جوه TEMP (درس for على الملفات) |
| [[rd /s /q "%%d"]] | امسح الفولدر باللي فيه |

الجزء ده مش بيشتغل في [[/dry]] خالص.

---

## ٣. القديم بـ [[forfiles]]

~~~cmd
forfiles /p "%TARGET%" /s /m *.tmp /d -%DAYS% /c "cmd /c %ACTION% @path" 2>nul
~~~

| الحتة | معناها |
|---|---|
| [[/p "..."]] | الفولدر (p من path) |
| [[/s]] | واللي في الفولدرات الفرعية |
| [[/m *.tmp]] | الأسامي (m من mask) |
| [[/d -30]] | آخر تعديل من 30 يوم أو أقدم |
| [[/c "cmd /c ..."]] | الأمر اللي يتنفذ على كل ملف لقاه |
| [[@path]] | forfiles بيبدّلها بمسار الملف الكامل بين تنصيص |
| [[2>nul]] | اخفي رسالة «مفيش ملفات» |

فالأمر اللي بيتنفذ فعلًا على كل ملف بيبقى [[cmd /c del /q "C:\...\setup.tmp"]]، أو في التجربة [[cmd /c echo would delete "C:\...\setup.tmp"]].

---

## ٤. الناتج

~~~text الناتج: clean-temp.bat /DRY (المسارات متختصرة، اتشغّل فعلًا)
[1/2] Emptying C:\lab\fake temp (files in use are skipped)
[2/2] .tmp and .log files older than 30 days in C:\lab\fake user\Downloads

would delete "C:\lab\fake user\Downloads\setup.tmp"
would delete "C:\lab\fake user\Downloads\old stuff\x.tmp"

would delete "C:\lab\fake user\Downloads\app.log"
Done.
Press any key to continue . . .
~~~

السطور الفاضية forfiles هو اللي بيطبعها قبل أول نتيجة. و [[new.tmp]] مش في اللستة لأنه جديد، و [[keep.txt]] مش tmp ولا log. ومفيش حاجة اتمسحت.

ومن غير /dry، المسح ساكت (مفيش سطور ملفات)، وبعده الفولدرات بقت:

~~~text الناتج: dir /b /s للفولدرين (اتشغّل فعلًا)
C:\lab>dir /b /s "fake temp"

C:\lab>dir /b /s "fake user\Downloads"
C:\lab\fake user\Downloads\keep.txt
C:\lab\fake user\Downloads\new.tmp
C:\lab\fake user\Downloads\old stuff
~~~

[[fake temp]] مطلعش منه ولا سطر: فضي خالص، ملفات وفولدرات. و [[old stuff]] فضل فولدر فاضي، لأن forfiles هنا بيمسح ملفات بس.

ولو forfiles ملقاش حاجة، من غير [[2>nul]]:

~~~text الناتج (اتشغّل فعلًا)
ERROR: No files found with the specified search criteria.
~~~

ومعاها errorlevel 1، وده مش مشكلة هنا.

---

## الخلاصة

| الحتة | ليه |
|---|---|
| [[if not defined TEMP exit /b 1]] | متمسحش جذر الدرايف بالغلط |
| [[set "ACTION=..."]] | نفس السكربت يمسح أو يجرّب |
| [[del /q /f /s]] + [[rd /s /q]] | فضّي TEMP |
| [[forfiles /d -30 /c "cmd /c ... @path"]] | نفّذ أمر على كل ملف قديم |
| [[pause]] | للدبل كليك، وامسحه لو هيتشغّل من Task Scheduler |`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "بيخلي المتغيرات اللي السكربت بيعملها (TARGET و DAYS و ACTION) تتمسح لما يخلص، عشان متفضلش في النافذة وتلخبط سكربت تاني يتشغّل بعده فيها.",
            "حماية قبل المسح: [[if not defined]] بيفحص إن TEMP متعرّف (اسم المتغير من غير [[%]]). لو مش متعرّف، [[%TEMP%\\*]] تحت كانت هتبقى [[\\*]] يعني جذر الدرايف الحالي كله، فبيخرج برقم فشل قبل ما أي حاجة تتمسح.",
            "الفولدر اللي هيتمسح منه الـ tmp والـ log القديمة: Downloads بتاع اليوزر. [[%USERPROFILE%]] فولدر اليوزر زي [[C:\\Users\\ali]]، والتنصيص حوالين [[TARGET=...]] كلها بيمنع مسافة مستخبية في آخر السطر.",
            "عدد الأيام: الملف اللي آخر تعديل ليه من ٣٠ يوم أو أكتر هيتمسح. حطيناه في متغير عشان تغيّره في مكان واحد ويبان في الرسالة والأمر مع بعض.",
            "الأمر اللي هيتنفّذ على كل ملف قديم: [[del /q]] يعني امسح من غير ما تسأل تأكيد. حطيناه في متغير عشان وضع التجربة يقدر يبدّله بأمر طباعة بدل المسح.",
            "[[/i]] بتخلي المقارنة متفرّقش بين كابيتال وسمول، فـ [[/dry]] و [[/DRY]] نفس الحاجة. لو أول argument [[/dry]]، ACTION بيبقى [[echo would delete]] فالسكربت يطبع اللي كان هيمسحه بس، عشان تشوف قبل ما تمسح بجد.",
            "بيطبع الخطوة الأولى ومكان TEMP، وبيقول إن الملفات المفتوحة في برامج هتتساب، عشان اليوزر ميستغربش لو فضلت حاجات بعد التنظيف.",
            "المسح بتاع TEMP مش بيستخدم ACTION، فلازم شرط لوحده يمنعه في وضع التجربة. [[not]] بتعكس المقارنة: لو أول argument مش [[/dry]] ادخل وامسح.",
            "[[del]] بيمسح كل الملفات في TEMP: [[/q]] من غير تأكيد، [[/f]] حتى الملفات اللي read-only، [[/s]] في كل الفولدرات اللي جوه كمان. [[>nul]] بيخفي لستة الملفات اللي اتمسحت، و [[2>&1]] بيخفي أخطاء الملفات المفتوحة اللي مقدرش يمسحها. [[del]] مش بيمسح فولدرات، عشان كده السطر اللي جاي.",
            "[[for /d]] بيلف على الفولدرات اللي جوه TEMP، و [[rd /s /q]] بيمسح كل فولدر باللي جواه ([[/s]]) من غير سؤال ([[/q]]). التنصيص حوالين [[%%d]] عشان المسافات، و [[2>nul]] بيخفي الخطأ لو فولدر فيه ملف مفتوح.",
            "بيقفل قوس الـ if بتاعة «مش تجربة».",
            "بيطبع الخطوة التانية والفولدر وعدد الأيام، عشان يبان السكربت بيدوّر فين على إيه.",
            "[[forfiles]] بيلف على الملفات بشرط: [[/p]] الفولدر، [[/s]] واللي جواه، [[/m *.tmp]] الاسم، [[/d -30]] آخر تعديل من ٣٠ يوم أو أقدم. و [[/c]] الأمر اللي يتنفّذ على كل ملف، و [[@path]] بيتبدّل بالمسار الكامل بين تنصيص. [[cmd /c]] لازمة لأن [[del]] و [[echo]] أوامر جوه CMD مش برامج، و [[2>nul]] بيخفي [[ERROR: No files found]] لو مفيش ملفات.",
            "نفس الأمر بالظبط بس على ملفات [[.log]]. [[forfiles]] بياخد [[/m]] واحدة بس، فكل نوع ملف محتاج سطر لوحده.",
            "بيطبع إن التنظيف خلص.",
            "بيستنى زرار عشان اللي شغّله بدبل كليك يلحق يقرا الناتج قبل ما النافذة تقفل. لو هتشغّله من Task Scheduler شيل السطر ده، وإلا هيفضل مستني للأبد."
          ],
          sol: R`جربته على ويندوز 11 على نسخة من السكربت، بعد ما خلّيت TEMP و Downloads فولدرات تجربة فيها مسافات (مش الحقيقيين). مع [[/dry]]: سطرين الخطوات، وتحت التانية سطر لكل ملف قديم زي [[would delete "C:\Users\ali\Downloads\setup.tmp"]] (وحتى اللي في فولدر جوه Downloads)، و forfiles بيطبع سطر فاضي قبل أول نتيجة في كل مرة، ومفيش حاجة اتمسحت. من غير /dry مفيش سطور ملفات (المسح ساكت): الملفات والفولدرات اللي جوه TEMP اتمسحت ما عدا ملف كان مفتوح في برنامج فاتعدّى بصمت، والـ tmp و log القديمة اتمسحت، والـ tmp الجديد وملف txt قديم فضلوا.

لو مطلعش ولا سطر في الخطوة التانية، يبقى مفيش ملفات أقدم من 30 يوم بالامتدادات دي، أو المسار غلط. جرّب [[forfiles /p "%USERPROFILE%\Downloads" /m *.* /d -30]] لوحده تشوف بيلاقي إيه، ولو مفيش هيقول [[ERROR: No files found with the specified search criteria.]].`
        },
        {
          cmd: "backup-date.bat",
          ref: [{ t: "Microsoft Learn: for", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/for" }, { t: "Microsoft Learn: set", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/set_1" }, { t: "Microsoft Learn: robocopy", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/robocopy" }],
          title: "باك أب zip باسم فيه التاريخ (من غير مشاكل %date%)",
          desc: R`سكربت بيضغط فولدر في zip اسمه فيه التاريخ والوقت ([[work_2026-10-01_21-30.zip]])، في فولدر backups، ويمسح الباك أب الأقدم من 14 يوم. المصدر من أول argument، أو فولدر افتراضي.

ليه مش [[%date%]] في الاسم؟ لأن شكله بيتغيّر حسب إعدادات اللغة والمنطقة في ويندوز: ممكن يطلع [[Thu 10/01/2026]] أو [[01/10/2026]] أو بأرقام عربي، وفيه [[/]] الممنوعة في أسامي الملفات، والسطر [[echo date=[...]]] بيوريك شكله عندك. وتقطيعه بـ [[%date:~-4%]] بيشتغل على جهازك ويبوظ على جهاز تاني. الحل الثابت: اسأل PowerShell عن التاريخ بالشكل اللي انت عايزه، وخد الناتج بـ [[for /f]] (درس for /f). و [[wmic]] اللي كان بيتستخدم زمان اتشال من ويندوز 11 الجديد.

باقي الخطوات: [[for %%F in ("%SRC%") do set "NAME=%%~nxF"]] بياخد اسم الفولدر من مساره (درس %~dp0)، و [[if not exist "%SRC%\"]] بالـ [[\]] في الآخر بيتأكد إنه فولدر موجود. و [[tar -a -c -f file.zip -C folder .]] بيعمل zip: [[-c]] اعمل أرشيف، و [[-a]] حدد النوع من الامتداد (.zip)، و [[-f]] اسم الملف، و [[-C]] ادخل الفولدر الأول، و [[.]] كل اللي فيه. و [[forfiles ... /d -14]] بيمسح القديم (درس clean-temp.bat).`,
          example: R`@echo off
setlocal
set "SRC=%~1"
if "%SRC%"=="" set "SRC=%USERPROFILE%\Documents\work"
set "DEST=%USERPROFILE%\backups"
for %%F in ("%SRC%") do set "NAME=%%~nxF"
echo date=[%date%] time=[%time%]
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd_HH-mm"') do set "STAMP=%%i"
if not exist "%SRC%\" (
    echo Source folder not found: %SRC%
    exit /b 1
)
if not exist "%DEST%" mkdir "%DEST%"
tar -a -c -f "%DEST%\%NAME%_%STAMP%.zip" -C "%SRC%" .
if errorlevel 1 (
    echo Backup FAILED
    exit /b 1
)
echo Saved %DEST%\%NAME%_%STAMP%.zip
forfiles /p "%DEST%" /m "%NAME%_*.zip" /d -14 /c "cmd /c del @path" 2>nul
exit /b 0`,
          try: R`شغّله على فولدر عندك: [[backup-date.bat "C:\Users\you\Documents\notes"]]، وافتح الـ zip واتأكد إن الملفات جواه على طول. واطبع [[echo %date%]] على جهازك وجهاز تاني لو تقدر وقارن. وبعدين خليه يشتغل كل يوم بـ [[schtasks]] (في الشرح المفصّل).`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**محاكاة:** مش لازم تستنى الساعة ٩ الصبح: [[set "t= 9:05:12.34"]] (ده شكل [[%time%]] قبل الساعة ١٠) وبعدها [[echo backup_%t:~0,2%-%t:~3,2%.zip]]. إيه الاسم؟`, done: R`طلع [[backup_ 9-05.zip]] بمسافة جوه الاسم: الحيلة اللي بتقطّع [[%time%]] بأرقام ثابتة بتشتغل بعد الضهر بس. وده سبب إن السكربت بياخد التاريخ من [[Get-Date -Format]].`, sol: R`~~~batch bd1.bat
@echo off
set "t= 9:05:12.34"
echo backup_%t:~0,2%-%t:~3,2%.zip
~~~

~~~text الناتج
backup_ 9-05.zip
~~~

- [[%time%]] قبل الساعة ١٠ بيبدأ بمسافة مش صفر ([[ 9:05:12.34]])، فـ [[%t:~0,2%]] = [[ 9]] بمسافة.
- الاسم بقى فيه مسافة. أي سطر بعدها مش حاطط الاسم بين تنصيص هيتكسر، والترتيب بالاسم هيبوظ.
- السكربت بياخد [[Get-Date -Format yyyy-MM-dd_HH-mm]] اللي شكله ثابت في أي وقت وأي إعدادات. ولو لازم من [[%time%]]: [[set "t=%time: =0%"]] بيبدّل المسافة بصفر.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** نسخة فيها [[if not exist "%SRC%" (...)]] من غير [[\]]، واتبعتلها مسار **ملف** (السكربت نفسه مثلًا) بدل فولدر. شغّلها، واطبع كود الخروج، وشوف اتعمل zip ولا لأ.`, done: R`الفحص عدّى لأن الملف موجود، و [[tar]] وقع بـ [[tar: could not chdir to '...\backup-date.bat']] والرقم [[1]] ([[if errorlevel 1]] اللي بعده طبع [[Backup FAILED]])، بس اتساب zip حجمه 0 بايت: tar بيفتح ملف الناتج قبل ما يكتشف المشكلة، فلازم فرع الفشل يمسحه. وبالـ [[\]] الفحص نفسه قال [[Source folder not found]] قبل ما tar يشتغل.`, sol: R`النسخة البايظة فيها [[if not exist "%SRC%" (]] من غير [[\]]، و [[USERPROFILE]] متوجّه لفولدر تجربة عشان الـ zip يروح هناك:

~~~text الناتج
> call backup-broken.bat backup-broken.bat
date=[Wed 12/23/2026] time=[ 7:20:27.78]
tar: could not chdir to 'backup-broken.bat'
Backup FAILED
errorlevel=1
> dir home2\backups | findstr /c:".zip"
12/23/2026  07:20 AM                 0 backup-broken.bat_2026-12-23_07-20.zip
> call backup-date.bat backup-date.bat
date=[Wed 12/23/2026] time=[ 7:20:28.46]
Source folder not found: backup-date.bat
errorlevel=1
~~~

- [[if not exist "x"]] بيسأل «فيه أي حاجة بالاسم ده؟»، والملف موجود فعدّى. [[tar -C]] حاول يدخله كفولدر ووقع.
- **الـ zip اتعمل** وحجمه 0 بايت: [[tar]] بيفتح ملف الناتج قبل ما يكتشف المشكلة. [[if errorlevel 1]] أنقذ الكود بس ساب ملف فاضي في الباك أب. والملف ده اسمه شبه أي باك أب سليم، والـ retention ممكن يمسح نسخة سليمة ويسيبه.
- **التصليح:** [["%SRC%\"]] بالـ [[\]] (الفحص بقى «فولدر») فوقف قبل tar. وزوّد [[del "%ZIP%" 2>nul]] في فرع الفشل (المشروع «أداة باك أب متينة» بيعمل كده).` },
            { lvl: 'تطبيق', t: R`**ابني:** بدل «امسح الأقدم من ١٤ يوم» خلّيه «سيب آخر ٣ نسخ بس»: [[for /f "skip=3 delims=" %%z in ('dir /b /o-n "%DEST%\%NAME%_*.zip"') do del "%DEST%\%%z"]]. جرّبه على ٧ zips فاضية أساميها [[work dir_2026-10-01_09-00.zip]] لـ [[work dir_2026-10-07_09-00.zip]].`, done: R`فضل [[..._10-05_...]] و [[..._10-06_...]] و [[..._10-07_...]] بس. الترتيب بالاسم ([[/o-n]]) شغال هنا لأن التاريخ في الاسم مكتوب سنة-شهر-يوم، فالترتيب الأبجدي هو نفسه الترتيب الزمني. وبالشكل [[06-10-2026]] كان هيمسح الغلط.`, sol: R`~~~batch keep3.bat
@echo off
set "DEST=%~dp0bd3"
set "NAME=work dir"
for /f "skip=3 delims=" %%z in ('dir /b /o-n "%DEST%\%NAME%_*.zip"') do del "%DEST%\%%z"
dir /b "%DEST%"
~~~

~~~text الناتج (٧ zips فاضية: work dir_2026-10-01_09-00.zip لـ work dir_2026-10-07_09-00.zip)
work dir_2026-10-05_09-00.zip
work dir_2026-10-06_09-00.zip
work dir_2026-10-07_09-00.zip
~~~

- [[dir /b /o-n]]: بالاسم من الآخر للأول، فالأحدث فوق.
- [[skip=3]]: سيب أول ٣ سطور (الأحدث)، وكل اللي بعدهم يتمسح.
- ده شغال لأن التاريخ مكتوب سنة-شهر-يوم: الترتيب الأبجدي = الترتيب الزمني. بشكل [[06-10-2026]] أول حرف هو اليوم، فـ ٠٧ أكتوبر هيترتّب بعد ٠٦ نوفمبر.
- [["delims="]] عشان [[work dir]] فيه مسافة.
- **فخ يقابلك:** لو فيه فولدر تاني اسمه [[work dir_old]]، النمط [[work dir_*.zip]] هيمسك الـ zips بتاعته كمان. مشروع «باك أب بيحتفظ بآخر N» بيحل ده بـ [[?]].` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** بعد الـ tar، اتأكد إن عدد الملفات في الـ zip = عدد الملفات في المصدر، ولو مختلف اطبع [[Backup INCOMPLETE]] واخرج بـ [[2]]. عدد الـ zip: [[tar -tf x.zip | findstr /v /e /c:"/" | find /c /v ""]]، والمصدر: [[dir /b /s /a-d "%SRC%" | find /c /v ""]].`, done: R`على فولدر فيه [[notes.txt]] و [[sub\in.txt]]: الرقمين طلعوا [[2]] و [[2]]. ومن غير [[findstr /v /e /c:"/"]] رقم الـ zip كان [[4]] لأن [[tar -tf]] بيعدّ [[./]] و [[./sub/]] كسطور. ولو كتبت [[findstr /v /e "/"]] من غير [[/c:]] هيطلع [[FINDSTR: Bad command line]] لأن [["/"]] اتقرت خيار.`, sol: R`~~~text الناتج (src4 فيه notes.txt و sub\in.txt، و x.zip معمول منه بـ tar)
> tar -tf x.zip
./
./notes.txt
./sub/
./sub/in.txt
> tar -tf x.zip | findstr /v /e /c:"/" | find /c /v ""
2
> dir /b /s /a-d src4 | find /c /v ""
2
> tar -tf x.zip | find /c /v ""
4
> tar -tf x.zip | findstr /v /e "/"
FINDSTR: Bad command line
~~~

- [[tar -tf]] بيطبع الفولدرات كسطور آخرها [[/]]. [[findstr /v /e /c:"/"]] = «شيل أي سطر بيخلص بـ [[/]]»، فاتبقّت الملفات بس.
- [[dir /b /s /a-d]]: كل الملفات تحت من غير فولدرات، والرقمين ٢ و ٢.
- [["/"]] من غير [[/c:]]: [[findstr]] قرا [[/]] كبداية خيار، فرفض السطر كله.

في السكربت بعد الـ tar:

~~~batch
for /f %%n in ('tar -tf "%DEST%\%NAME%_%STAMP%.zip" ^| findstr /v /e /c:"/" ^| find /c /v ""') do set INZIP=%%n
for /f %%n in ('dir /b /s /a-d "%SRC%" ^| find /c /v ""') do set INSRC=%%n
if not "%INZIP%"=="%INSRC%" (echo Backup INCOMPLETE& exit /b 2)
~~~

حالة الفشل نفسها (zip ناقص ملف) اتجرّبت في مشروع «باك أب بيحتفظ بآخر N»: [[Backup INCOMPLETE: 1 of 2 files]] وكود 2.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** اطبع [[%time%]] قبل وبعد سطر الـ [[for /f]] اللي بيشغّل [[powershell -NoProfile -Command "Get-Date ..."]]، وجرّب نفس السطر بـ [[pwsh]] بدل [[powershell]]. كام جزء من الثانية؟`, done: R`على جهاز التجربة السطر خد حوالي نص ثانية بـ [[powershell]] (5.1) وبـ [[pwsh]] برضه (الفرق بينهم أصغر من الفرق بين مرة والتانية)، يعني تمن ثابت مرة واحدة في التشغيلة مش مشكلة. بس لو حطيته جوه لوب على ألف ملف هيبقى دقايق، فالتاريخ يتحسب مرة واحدة فوق.`, sol: R`اتقاس من PowerShell بـ Stopwatch حوالين [[cmd /c "for /f %i in ('... Get-Date -Format yyyy-MM-dd_HH-mm') do @echo %i"]]، ٣ مرات لكل واحد:

~~~text الناتج (بالثانية)
powershell: 0.53 0.53 0.59
pwsh:       0.56 0.46 0.58
~~~

- الاتنين حوالي نص ثانية على جهاز التجربة، والفرق بينهم أصغر من الفرق بين مرة والتانية.
- نص ثانية مرة واحدة في التشغيلة مش مشكلة. بس جوه لوب على ألف ملف = ٥٠٠ ثانية تقريبًا، فالتاريخ يتحسب مرة واحدة فوق ويتحفظ في [[STAMP]].
- القياس بـ [[%time%]] قبل وبعد ممكن، بس دقته جزء من مية من الثانية ومحتاج تطرح بإيدك.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[schtasks /create /?]] بس (قراية، متعملش مهمة): إزاي تخلي المهمة تشتغل كل يوم اتنين الساعة ٨ بالليل؟ وإيه الخيار اللي بيخليها تشتغل حتى لو انت مش عامل log in؟`, done: R`كتبت [[/sc weekly /d MON /st 20:00]] من سطور الـ help: [[Valid schedule types: MINUTE, HOURLY, DAILY, WEEKLY,]] و [[/D    days         Specifies the day of the week to run the task.]]، وإن [[/RU]] و [[/RP]] ([[Specifies the "run as" user account (user context)]] وباسورده) هما اللي بيخلوها تشتغل باسم يوزر معيّن حتى وهو مش داخل. ومكتوب عندك إن إنشاء المهمة نفسه من وثائق Microsoft أو في VM، مش على جهازك وانت بتتعلّم.`, sol: R`~~~text الناتج: schtasks /create /? | findstr ...   (قراية بس، متعملتش مهمة)
    [/RU username [/RP password]] /SC schedule [/MO modifier] [/D day]
    /RU  username      Specifies the "run as" user account (user context)
    /RP  [password]    Specifies the password for the "run as" user.
                       Valid schedule types: MINUTE, HOURLY, DAILY, WEEKLY,
    /D    days         Specifies the day of the week to run the task. Valid
~~~

- **كل يوم اتنين ٨ بالليل:** [[/sc weekly /d MON /st 20:00]]. [[/st]] بصيغة ٢٤ ساعة.
- **يشتغل وانت مش داخل:** [[/ru]] باسم اليوزر و [[/rp]] بالباسورد. من غير [[/rp]] المهمة بتشتغل بس وانت عامل log in.
- الأمر الكامل (من التوثيق، **متشغّلش**): [[schtasks /create /tn "weekly backup" /tr "C:\Users\ali\scripts\backup-date.bat" /sc weekly /d MON /st 20:00]].
- إنشاء المهمة فعلًا جرّبه في VM أو Windows Sandbox، مش على جهازك وانت بتتعلّم.` },
          ],
          deep: {
            why: R`أشهر باك أب batch على النت فيه [[set STAMP=%date:~10,4%-%date:~4,2%-%date:~7,2%]]، وده بيشتغل على جهاز اللي كتبه بس. على جهاز لغته مختلفة بيطلع اسم ملف فيه [[/]] فـ zip يفشل، أو تاريخ ملخبط. والسكربت ده بيحل المشكلة دي، وبيتأكد من الفولدر، وبيقف لو الضغط فشل، وبينضّف القديم.`,
            how: R`[[%date%]] و [[%time%]]: CMD بيكتبهم بالشكل القصير المظبوط في Region settings. [[%time%]] كمان ساعات بيبدأ بمسافة قبل الساعات الصغيرة ([[ 9:05:12.34]])، والمسافة دي بتبوظ أسامي الملفات. عشان كده الاتنين مش مناسبين لأسامي ملفات.

[[powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd_HH-mm"]] بيطلع نفس الشكل على أي جهاز. والـ for /f من غير delims هنا تمام لأن الناتج مفيهوش مسافات. بياخد ثانية تقريبًا لأن PowerShell بيفتح.

[[tar]] موجود في ويندوز 10 (1803) وأحدث. [[-a]] مع [[.zip]] بيعمل zip عادي يتفتح في Explorer. ومتخليش SRC يخلص بـ [[\]] لأن [["C:\work\"]] الـ [[\]] قبل علامة التنصيص بتلخبط برامج كتير. ولو عايز tar.gz: [[tar -czf name.tar.gz -C folder .]].

الجدولة من CMD: [[schtasks /create /tn WorkBackup /tr "C:\scripts\backup-date.bat" /sc daily /st 21:00]] بيعمل مهمة يومية الساعة 9 بالليل، و [[schtasks /run /tn WorkBackup]] يشغّلها دلوقتي، و [[schtasks /query /tn WorkBackup /v /fo list]] حالتها وآخر نتيجة، و [[schtasks /delete /tn WorkBackup /f]] يمسحها. لو المسار فيه مسافات، الـ [[/tr]] محتاج علامات تنصيص جوه علامات تنصيص، وده بيلخبط، فخلّي السكربتات في مسار من غير مسافات. وفي PowerShell فيه درس Register-ScheduledTask.

الباك أب على نفس الديسك مش باك أب حقيقي: خلي DEST على درايف تاني أو فولدر OneDrive أو ارفعه (درس git-backup.bat).`,
            when: "باك أب يومي لفولدر شغل، أو قبل تعديل كبير، أو أي سكربت محتاج تاريخ في اسم ملف أو لوج.",
            mistakes: R`تقطيع [[%date%]] بأرقام ثابتة. أو [[%time%]] في الاسم بمسافة أو [[:]]. أو [[if exist "%SRC%"]] من غير [[\]] فيعدّي لو فيه ملف بنفس الاسم. أو مفيش فحص بعد tar فيطبع Saved حتى لو فشل. أو [[forfiles /m *.zip]] على فولدر فيه zips تانية مهمة (عشان كده [["%NAME%_*.zip"]]، بس خلي بالك إن [[work_*.zip]] بيمسك كمان zips فولدر اسمه [[work_old]]: النمط [[%NAME%_????-??-??_??-??.zip]] أدق، اتجرّب في مشروع «باك أب بيحتفظ بآخر N»). أو الـ [[/m]] من غير علامات تنصيص واسم الفولدر فيه مسافة: forfiles بيطلع [[ERROR: Invalid argument/option]]، و [[2>nul]] بتخبيها، فالباك أب القديم مبيتمسحش أبدًا من غير ما تعرف.`
          },
          teach: R`## الفكرة

السكربت بيضغط فولدر في zip اسمه [[اسم-الفولدر_التاريخ_الوقت.zip]]، في فولدر backups، ويمسح الباك أب القديم لنفس الفولدر. اتجرب على ويندوز 11 على فولدر اسمه فيه مسافة ([[work dir]]، فيه [[notes.txt]] و [[sub\in.txt]])، و USERPROFILE متغيّر لفولدر تجربة عشان backups ميتعملش في فولدري الحقيقي. وفي backups كان فيه قبلها [[work dir_2026-09-10_09-00.zip]] عمره 20 يوم و [[other.zip]] بنفس العمر.

---

## ١. المصدر والهدف والاسم

~~~cmd
setlocal
set "SRC=%~1"
if "%SRC%"=="" set "SRC=%USERPROFILE%\Documents\work"
set "DEST=%USERPROFILE%\backups"
for %%F in ("%SRC%") do set "NAME=%%~nxF"
~~~

- SRC من أول argument، أو فولدر افتراضي.
- السطر الأخير حيلة: الـ modifiers زي [[~nx]] مبتشتغلش على متغير عادي، بس بتشتغل على متغير for. فـ for بيلف «لفة واحدة» على المسار، و [[%%~nxF]] بياخد آخر جزء منه: [[work dir]] (درس %~dp0 و %~nx1).

---

## ٢. ليه مش [[%date%]]؟

~~~cmd
echo date=[%date%] time=[%time%]
~~~

~~~text الناتج (اتشغّل فعلًا)
date=[Wed 12/23/2026] time=[12:18:50.84]
~~~

شوف المشاكل: فيه [[/]] و [[:]]، ودول ممنوعين في أسامي الملفات في ويندوز. والشكل ده بيتبع إعدادات المنطقة: على جهاز تاني ممكن يبقى [[06/10/2026]] أو أرقام عربي. والحيل اللي بتقطّعه زي [[%date:~-4%]] (آخر 4 حروف، طلعت [[2026]] هنا) بتشتغل على جهاز وتبوظ على غيره.

---

## ٣. التاريخ من PowerShell

~~~cmd
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd_HH-mm"') do set "STAMP=%%i"
~~~

من جوه لبرة:

| الحتة | معناها |
|---|---|
| [[Get-Date -Format yyyy-MM-dd_HH-mm]] | التاريخ بشكل انت بتحدده: سنة 4 أرقام، شهر، يوم، و [[HH]] ساعة 24، و [[mm]] دقايق |
| [[powershell -NoProfile -Command "..."]] | شغّل PowerShell لأمر واحد، من غير ما يحمّل البروفايل (أسرع) |
| [[for /f %%i in ('...')]] | خد ناتج الأمر (درس for /f) |
| [[set "STAMP=%%i"]] | حطه في STAMP |

~~~text ناتج الأمر لوحده (اتشغّل فعلًا)
2026-12-23_12-18
~~~

نفس الشكل على أي جهاز، ومفيهوش رموز ممنوعة.

---

## ٤. المصدر فولدر موجود؟

~~~cmd
if not exist "%SRC%\" (
    echo Source folder not found: %SRC%
    exit /b 1
)
if not exist "%DEST%" mkdir "%DEST%"
~~~

الـ [[\]] في آخر [["%SRC%\"]] معناها «فولدر». جربت بمسار مش موجود، وبمسار **ملف** (السكربت نفسه)، والاتنين:

~~~text الناتج (اتشغّل فعلًا)
date=[Wed 12/23/2026] time=[12:18:50.27]
Source folder not found: C:\lab\nope

date=[Wed 12/23/2026] time=[12:20:46.38]
Source folder not found: C:\lab\backup-date.bat
~~~

و errorlevel 1. وبعدين اعمل backups لو مش موجود.

---

## ٥. الضغط: [[tar]]

~~~cmd
tar -a -c -f "%DEST%\%NAME%_%STAMP%.zip" -C "%SRC%" .
~~~

[[tar]] موجود في ويندوز 10 و 11.

| الحتة | معناها |
|---|---|
| [[-c]] | اعمل أرشيف جديد (c من create) |
| [[-a]] | حدد النوع من الامتداد، و [[.zip]] = zip عادي |
| [[-f "...zip"]] | اسم الملف (f من file) |
| [[-C "%SRC%"]] | ادخل الفولدر ده الأول |
| [[.]] | وضيف كل اللي فيه |

ليه [[-C]] و [[.]]؟ عشان الملفات تبقى في أول الـ zip على طول. عرضت محتواه بـ [[tar -tf]]:

~~~text الناتج (اتشغّل فعلًا)
./
./notes.txt
./sub/
./sub/in.txt
~~~

وبعده [[if errorlevel 1]]: لو tar فشل، اطبع [[Backup FAILED]] واخرج، بدل ما يطبع Saved.

---

## ٦. امسح القديم

~~~cmd
forfiles /p "%DEST%" /m "%NAME%_*.zip" /d -14 /c "cmd /c del @path" 2>nul
~~~

نفس forfiles بتاع درس clean-temp.bat: في backups، الأسامي [["work dir_*.zip"]]، الأقدم من 14 يوم، امسحها. والـ [[/m]] بين تنصيص عشان المسافة في الاسم، وفيها اسم الفولدر عشان zips تانية متتمسحش.

~~~text الناتج (اتشغّل فعلًا)
date=[Wed 12/23/2026] time=[12:21:15.10]
Saved C:\lab\fake user\backups\work dir_2026-12-23_12-21.zip
~~~

قبلها كان في backups ملفين عمرهم 33 يوم: [[work dir_2026-11-20_09-00.zip]] و [[other.zip]]. بعدها [[dir /b "fake user\backups"]]:

~~~text الناتج (اتشغّل فعلًا)
other.zip
work dir_2026-12-23_12-21.zip
~~~

الـ zip القديم بتاع work dir اتمسح، و other.zip مالوش علاقة فمتلمسش رغم إنه قديم. والسكربت كله خد أقل من ثانية (0.62s).

---

## الخلاصة

| الخطوة | الأمر |
|---|---|
| اسم الفولدر من المسار | [[for %%F in ("%SRC%") do set "NAME=%%~nxF"]] |
| تاريخ بشكل ثابت | [[for /f]] على [[powershell ... Get-Date -Format]] |
| فولدر موجود؟ | [[if not exist "%SRC%\"]] |
| zip | [[tar -a -c -f x.zip -C folder .]] |
| وقف لو فشل | [[if errorlevel 1]] |
| امسح القديم | [[forfiles /m "NAME_*.zip" /d -14 /c "cmd /c del @path"]] |`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "بيخلي SRC و DEST و NAME و STAMP يتمسحوا لما السكربت يخلص، عشان لو اتشغّل تاني في نفس النافذة ميلاقيش قيم قديمة من المرة اللي فاتت.",
            "الفولدر اللي هيتعمله باك أب بييجي من أول argument، و [[%~1]] بتشيل التنصيص لو المسار فيه مسافات واتكتب بين علامات تنصيص. والتنصيص حوالين [[SRC=...]] كلها بيمنع مسافة مستخبية في آخر السطر.",
            "لو محدش بعت مسار، خد فولدر افتراضي جوه Documents بتاع اليوزر. [[%USERPROFILE%]] فولدر اليوزر زي [[C:\\Users\\ali]]، فالسكربت يشتغل على أي جهاز من غير ما تكتب اسم اليوزر بإيدك.",
            "الفولدر اللي الـ zip هيتحفظ فيه: [[backups]] جوه فولدر اليوزر. حطيناه في متغير عشان بيتستخدم في كذا سطر تحت (الإنشاء والضغط والمسح).",
            "لوب على عنصر واحد بس، والهدف منه الـ [[~]]: [[%%~nxF]] بتاخد آخر جزء من المسار (اسم الفولدر)، فـ [[...\\Documents\\work]] يدّي [[work]]. ده بيتحط في اسم الـ zip عشان تعرف الباك أب ده بتاع أنهي فولدر. خلي بالك: لو المسار خلص بـ [[\\]]، NAME بيطلع فاضي.",
            "بيطبع [[%date%]] و [[%time%]] بين أقواس مربعة عشان تشوف شكلهم على جهازك. غالبًا فيهم [[/]] و [[:]] اللي ممنوعين في أسامي الملفات، ومسافة في أول الوقت قبل الساعة ١٠، فمينفعوش في اسم zip.",
            "بيشغّل PowerShell يطبع التاريخ بشكل ثابت مش متعلق بإعدادات اللغة ([[2026-10-06_14-05]])، و [[for /f]] بيقرا الناتج ويحطه في STAMP. [[-NoProfile]] بيسرّع التشغيل وبيمنع أي حاجة في الـ profile إنها تطبع حاجة زيادة تدخل في المتغير.",
            "[[\\]] في آخر المسار بتخلي [[if exist]] تنجح بس لو ده فولدر، مش ملف بنفس الاسم. و [[not]] بتعكس الشرط، فلو الفولدر مش موجود ادخل القوس. التنصيص عشان المسار ممكن يبقى فيه مسافات.",
            "بيطبع إن الفولدر مش موجود والمسار اللي اتكتب، عشان اليوزر يشوف لو كتبه غلط.",
            "بيخرج برقم [[1]] قبل ما يحاول يضغط حاجة مش موجودة، عشان Task Scheduler أو أي سكربت شغّله يعرف إن الباك أب متعملش.",
            "بيقفل قوس الـ if بتاعة «المصدر مش موجود».",
            "بيعمل فولدر الباك أب أول مرة بس. الفحص الأول عشان [[mkdir]] على فولدر موجود بيطبع error. والتنصيص حوالين [[%DEST%]] عشان المسافات.",
            "[[tar]] جاي مع ويندوز ١٠ و ١١. [[-c]] اعمل أرشيف، و [[-f]] اسمه، و [[-a]] نوع الضغط من الامتداد فـ [[.zip]] يطلع zip حقيقي. و [[-C \"%SRC%\"]] بيدخل الفولدر الأول، و [[.]] في الآخر يعني «كل اللي هنا»، فالـ zip يبقى فيه الملفات على طول من غير المسار الكامل بتاع الجهاز.",
            "[[if errorlevel 1]] معناها «الـ errorlevel ١ أو أكتر»، يعني [[tar]] فشل (مثلًا فولدر مش موجود أو الديسك مليان).",
            "بيطبع إن الباك أب فشل بكلمة واضحة، ورسالة [[tar]] نفسها بتكون اتطبعت فوقها فيها السبب.",
            "بيخرج برقم [[1]] عشان الفشل يتسجّل، ومش هيكمّل يمسح الباك أب القديم وهو معملش جديد.",
            "بيقفل قوس الـ if بتاعة «الضغط فشل».",
            "بيطبع المسار الكامل للـ zip اللي اتعمل، عشان تعرف تلاقيه.",
            "[[forfiles]] بيدوّر في DEST على الـ zip اللي اسمها بيبدأ بنفس اسم الفولدر ([[/m \"%NAME%_*.zip\"]])، فمش بيلمس باك أب فولدرات تانية. [[/d -14]] آخر تعديل من ١٤ يوم أو أقدم، و [[cmd /c del @path]] بيمسح كل واحد، و [[2>nul]] بيخفي [[ERROR: No files found]] لو مفيش قديم.",
            "بيخرج برقم [[0]] عشان اللي شغّل السكربت يعرف إن كل حاجة نجحت. من غيره، الـ errorlevel كان هيبقى بتاع [[forfiles]]، اللي بيرجّع [[1]] لو ملقاش ملفات قديمة."
          ],
          sol: R`جربته على ويندوز 11 (والـ backups في فولدر تجربة): سطر [[date=[Fri 10/02/2026] time=[20:54:46.89]]] (ده شكله على ويندوز إنجليزي بإعدادات أمريكا، وعلى جهازك ممكن يختلف)، وبعدين [[Saved C:\Users\you\backups\notes_2026-10-02_20-54.zip]]. والـ zip فيه ملفات الفولدر على طول من غير فولدر notes فوقها ([[tar -tf]] طلّع [[./notes.txt]] و [[./sub/in.txt]]) بسبب [[-C]] و [[.]]. والسكربت كله خلص في أقل من ثانية.

بفولدر اسمه فيه مسافة ([[work dir]]): الـ zip اتعمل [[work dir_2026-10-02_20-54.zip]]، وباك أب قديم بنفس الاسم عمره 20 يوم اتمسح، و zip تاني في نفس الفولدر فضل. ولما جربت [[/m]] من غير علامات تنصيص، forfiles قال [[ERROR: Invalid argument/option - 'dir_*.zip'.]] والقديم متمسحش.

لو المسار غلط، أو ملف مش فولدر: [[Source folder not found]] و errorlevel 1، ومفيش zip.`
        },
        {
          cmd: "batch ولا PowerShell؟",
          ref: [{ t: "Microsoft Learn: cmd", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd" }, { t: "Microsoft Learn: powershell", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/powershell" }],
          title: "إمتى تبطّل batch، وإزاي تشغّل ps1 بدبل كليك",
          desc: R`batch كويس في حاجة واحدة: أوامر قليلة ورا بعض، وزرار دبل كليك لأي حد. أول ما تحتاج حاجة من دول، انقل لـ PowerShell (التاب اللي جنبه): تواريخ وأوقات بشكل ثابت (درس backup-date.bat)، أو أرقام بكسور أو كبيرة، أو JSON أو CSV حقيقي أو XML، أو تعامل مع نصوص (تقطيع وتبديل وregex)، أو لستات وقواميس، أو error handling حقيقي، أو أسامي ملفات فيها [[!]] و [[%]] و [[&]] و يونيكود، أو السكربت عدّى ٥٠ سطر تقريبًا وبقى مليان goto. نفس السكربت في PowerShell بيبقى أقصر وأوضح وأأمن.

بس فيه حاجة batch لسه أحسن فيها: الدبل كليك. ملف ps1 بيتفتح في Notepad لما تدوس عليه، و ExecutionPolicy ممكن تمنعه. فالنمط الشائع: الشغل الحقيقي في [[tool.ps1]]، وجنبه [[run.bat]] صغير مهمته يشغّله.

في المثال: [[where pwsh >nul 2>&1]] بيشوف PowerShell 7 موجود ولا لأ، و [[&&]] و [[||]] بيحطوا [[pwsh]] أو [[powershell]] (5.1 اللي جاي مع ويندوز) في PS. [[-NoProfile]] من غير البروفايل، و [[-ExecutionPolicy Bypass]] للتشغيلة دي بس من غير ما تغيّر إعدادات الجهاز، و [[-File "%~dp0tool.ps1"]] السكربت اللي جنب الـ bat مهما اتشغّل منين، و [[%*]] بيعدّي أي arguments اتبعتت للـ bat (أو ملف اتسحب عليه). وبعدين يحفظ exit code بتاع PowerShell، ولو مش صفر يطبع رسالة ويعمل pause عشان المستخدم يلحق يقرا.`,
          example: R`@echo off
REM run.bat: double-click launcher for tool.ps1 in the same folder
where pwsh >nul 2>&1 && (set "PS=pwsh") || (set "PS=powershell")
%PS% -NoProfile -ExecutionPolicy Bypass -File "%~dp0tool.ps1" %*
set CODE=%errorlevel%
if not "%CODE%"=="0" (
    echo tool.ps1 failed with exit code %CODE%
    pause
)
exit /b %CODE%`,
          try: R`اعمل فولدر فيه tool.ps1 (فيه [[Write-Host "Hello from PowerShell"; exit 2]]) و run.bat ده. دوس دبل كليك على run.bat. وبعدين غيّر الـ exit لـ 0 وجرّب تاني.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[tool.ps1]] فيه [[param([string]$Name = 'nobody')]] و [[Write-Host "Hello $Name"]] و [[if ($Name -eq 'three') { exit 3 }]] و [[if ($Name -eq 'boom') { throw 'boom happened' }]]. من CMD: [[call run.bat -Name "Sara Ali"]] وبعدين [[-Name three]] وبعدين [[-Name boom]]، وبعد كل واحد [[echo %errorlevel%]].`, done: R`[[Hello Sara Ali]] و [[0]] (الاسم وصل كامل بالمسافة بفضل [[%*]])، و [[Hello three]] و [[tool.ps1 failed with exit code 3]] و [[3]]، و [[Hello boom]] ورسالة الـ exception و [[failed with exit code 1]] و [[1]]: الـ throw من غير [[exit]] بيرجّع ١.`, sol: R`~~~powershell tool.ps1
param([string]$Name = 'nobody')
Write-Host "Hello $Name"
if ($Name -eq 'three') { exit 3 }
if ($Name -eq 'boom') { throw 'boom happened' }
~~~

~~~batch run.bat
@echo off
REM run.bat: double-click launcher for tool.ps1 in the same folder
where pwsh >nul 2>&1 && (set "PS=pwsh") || (set "PS=powershell")
%PS% -NoProfile -ExecutionPolicy Bypass -File "%~dp0tool.ps1" %*
set CODE=%errorlevel%
if not "%CODE%"=="0" (
    echo tool.ps1 failed with exit code %CODE%
    pause
)
exit /b %CODE%
~~~

~~~text الناتج (كل نداء بـ call run.bat ... < nul، وبعده echo errorlevel)
Hello Sara Ali
errorlevel=0
Hello three
tool.ps1 failed with exit code 3
Press any key to continue . . .
errorlevel=3
Hello boom
Exception: C:\scratch\u15\p\tool.ps1:4
Line |
   4 |  if ($Name -eq 'boom') { throw 'boom happened' }
     |                          ~~~~~~~~~~~~~~~~~~~~~
     | boom happened

tool.ps1 failed with exit code 1
Press any key to continue . . .
errorlevel=1
~~~

- **[[%*]]:** الـ arguments عدّت زي ما اتكتبت، بالتنصيص، فـ [["Sara Ali"]] وصل [[$Name]] كامل.
- **[[exit 3]]:** الكود عدّى لـ CMD و [[run.bat]] رجّعه بـ [[exit /b %CODE%]].
- **[[throw]]:** PowerShell طبع الـ exception وخرج بـ 1 لوحده. شكل الرسالة ده بتاع pwsh 7 (اتختار لأنه متسطّب). في 5.1 الرسالة شكلها مختلف والكود 1 برضه.
- **[[set CODE=%errorlevel%]] على طول بعد السطر:** قبل ما [[echo]] أو [[if]] يغيّروه.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** launcher فيه [[powershell -NoProfile -ExecutionPolicy Bypass -File %~dp0tool.ps1 %*]] من غير علامات تنصيص، والفولدر اسمه [[my tools]]. شغّله واقرا الرسالة والكود.`, done: R`لو اشتغل [[powershell]] (5.1) طلع [[Processing -File '...\my' failed because the file does not have a '.ps1' extension.]] والكود رقم غريب سالب ([[-196608]])، ولو [[pwsh]] متسطّب طلع [[The argument '...\my' is not recognized as the name of a script file.]] والكود [[64]]: المسار اتقطع عند المسافة في الحالتين. بعد [["%~dp0tool.ps1"]] بالتنصيص طبع Hello.`, sol: R`~~~text الناتج: فولدر "my tools"، والسطر من غير تنصيص (الجهاز عليه pwsh)
> call "my tools\run.bat" -Name Sara < nul
The argument 'C:\scratch\u15\p\my' is not recognized as the name of a script file. Check the spelling of the name, or if a path was included, verify that the path is correct and try again.

Usage: pwsh[.exe] [-Login] [[-File] <filePath> [args]]
... (باقي الـ usage)
tool.ps1 failed with exit code 64
Press any key to continue . . .
errorlevel=64
~~~

ونفس السطر بـ [[powershell]] (5.1) بدل [[%PS%]]:

~~~text الناتج
Processing -File 'C:\scratch\u15\p\my' failed because the file does not have a '.ps1' extension. Specify a valid Windows PowerShell script file name, and then try again.
Windows PowerShell 5.1
Copyright (C) Microsoft Corporation. All rights reserved.

errorlevel=-196608
~~~

~~~text الناتج: بعد "%~dp0tool.ps1" بالتنصيص
Hello Sara
errorlevel=0
~~~

- [[%~dp0]] فيه [[my tools\]]، والمسافة قطعته: [[-File]] أخد [[...\my]] بس، و [[tools\tool.ps1]] بقى argument تاني.
- الرسالة والكود بيختلفوا حسب أنهي PowerShell اشتغل: pwsh قال 64، و 5.1 قال رقم سالب غريب. الاتنين غير صفر، والـ launcher عرف إنه فشل.
- القاعدة نفسها من درس [[%~dp0]]: دايمًا [["%~dp0..."]] بين تنصيص.` },
            { lvl: 'تطبيق', t: R`**refactor:** خد [[rename-files.bat]] واكتبه [[rename-photos.ps1]] + launcher [[rename-photos.bat]] زي اللي في الدرس، والبادئة بتعدّي بـ [[%*]]. جرّبه على فولدر فيه [[wow!.jpg]] وصورتين.`, done: R`الـ batch الأصلي وقع على [[wow!.jpg]] بـ [[The syntax of the command is incorrect.]]، ونسخة PowerShell غيّرت أسامي التلاتة لـ [[trip_001.jpg]] لـ [[trip_003.jpg]] وطبعت [[Renamed 3 files]] لما اتنادت بـ [[call rename-photos.bat trip]]: [[-LiteralPath]] مبيفسّرش أي رمز في الاسم، و [[{1:D3}]] بيعمل الأصفار من غير حيلة [[~-3]].`, sol: R`~~~powershell rename-photos.ps1
param([string]$Prefix = 'photo')
$files = Get-ChildItem -LiteralPath . -File -Filter *.jpg | Sort-Object LastWriteTime
$n = 0
foreach ($f in $files) {
    $n++
    $new = '{0}_{1:D3}{2}' -f $Prefix, $n, $f.Extension
    Rename-Item -LiteralPath $f.FullName -NewName $new
}
Write-Host "Renamed $n files"
~~~

~~~batch rename-photos.bat
@echo off
where pwsh >nul 2>&1 && (set "PS=pwsh") || (set "PS=powershell")
%PS% -NoProfile -ExecutionPolicy Bypass -File "%~dp0rename-photos.ps1" %*
set CODE=%errorlevel%
if not "%CODE%"=="0" (
    echo rename-photos.ps1 failed with exit code %CODE%
    pause
)
exit /b %CODE%
~~~

~~~text الناتج (pics فيه a.jpg ثم wow!.jpg ثم b.jpg بالترتيب ده في التاريخ)
> call ..\rename-photos.bat trip & dir /b
Renamed 3 files
trip_001.jpg
trip_002.jpg
trip_003.jpg
~~~

- الـ batch الأصلي على نفس الملفات طلّع [[The syntax of the command is incorrect.]] وساب [[wow!.jpg]] (تمرين ٦ في درس rename-files.bat).
- **[[-LiteralPath]]:** الاسم بيتاخد حرف بحرف، مفيش [[!]] ولا الأقواس المربعة ولا [[*]] ليهم معنى.
- **[[{1:D3}]]:** الرقم بـ ٣ خانات على الأقل بأصفار، ولو ١٢٣٤ بيطلع كامل (مش بيتقص زي [[~-3]]).
- **[[Sort-Object LastWriteTime]]:** نفس [[dir /od]].
- الـ launcher نفسه بتاع الدرس، و [[trip]] عدّى بـ [[%*]] لـ [[-Prefix]] كأول argument بالترتيب.` },
            { lvl: 'تحدي', t: R`**اشرحها:** لكل مهمة من دول قول batch ولا PowerShell وليه في سطر: (١) زرار يشغّل [[npm run dev]] في فولدر المشروع، (٢) تقرا [[package.json]] وتطلّع رقم النسخة، (٣) تمسح لوجات أقدم من ٣٠ يوم، (٤) تبعت طلب HTTP وتقرا JSON راجع، (٥) تعيد تسمية ملفات فيها [[!]] و [[%]] في أساميها.`, done: R`(١) batch، سطرين وبيتداس عليه. (٢) و (٤) PowerShell بـ [[ConvertFrom-Json]] أو [[Invoke-RestMethod]] لأن batch مالوش JSON. (٣) الاتنين ينفعوا ([[forfiles /d -30]] كفاية). (٥) PowerShell لأن [[!]] بتتاكل مع delayed expansion و [[%]] بتتاكل في batch. وكل إجابة فيها السبب مش «أسهل».`, sol: R`مفيش أمر يتشغّل هنا، دي قرارات. الإجابة والسبب:

1. **[[npm run dev]] في فولدر المشروع: batch.** سطرين ([[cd /d "%~dp0"]] و [[npm run dev]])، وبيتداس عليه دبل كليك من غير launcher.
2. **رقم النسخة من [[package.json]]: PowerShell.** على ملف تجربة فيه [["version":"1.4.2"]] وجواه dependency ليها [["version":"9.9.9"]]:

~~~text الناتج
> powershell -NoProfile -Command "(Get-Content package.json -Raw | ConvertFrom-Json).version"
1.4.2
~~~

[[ConvertFrom-Json]] فاهم الشكل، فجاب نسخة المشروع نفسه. batch مالوش JSON، وأي [[findstr]] على [["version"]] هيمسك أي سطر فيه الكلمة.
3. **لوجات أقدم من ٣٠ يوم: الاتنين.** [[forfiles /m *.log /d -30 /c "cmd /c del @path"]] سطر واحد وكفاية. PowerShell أحسن لو محتاج شروط أكتر (حجم، اسم، استثناءات).
4. **طلب HTTP وقراية JSON: PowerShell.** [[Invoke-RestMethod]] بيرجّع object جاهز. في batch هتحتاج [[curl]] وتقطيع نص هش.
5. **أسامي فيها [[!]] و [[%]]: PowerShell.** الـ [[!]] بتتاكل مع delayed expansion (اتشاف في تمرين ٦ في rename-files.bat)، والـ [[%]] بتتقري متغير في batch. [[-LiteralPath]] مبيفسّرش أي حاجة.

القاعدة اللي ورا الإجابات: batch للتشغيل والتوصيل (شغّل برنامج، نادي سكربت، دبل كليك)، و PowerShell لأي حاجة فيها بيانات ليها شكل (JSON، HTTP، أسامي غريبة، تواريخ).` },
          ],
          deep: {
            why: R`batch اتعمل لـ DOS من أكتر من ٤٠ سنة، وكل حاجة فيه «حيلة»: delayed expansion، و [[%%]]، و [[2^>nul]]، و errorlevel اللي معناه «أكبر من أو يساوي». السكربتات البسيطة تمام، لكن أول ما تكبر بتبقى صعبة القراية والتصليح، وبتبوظ بهدوء مع أسامي ملفات فيها رموز. PowerShell موجود في كل ويندوز وحاسم في الحاجات دي.`,
            how: R`مقارنة سريعة لنفس المهمة:
التاريخ: batch [[%date%]] بشكل بيتغير، و PowerShell [[Get-Date -Format yyyy-MM-dd]].
الحسابات: batch [[set /a]] أرقام صحيحة بس، و PowerShell أي رقم.
لستة: batch مفيش، و PowerShell [[@("a", "b")]].
JSON: batch مستحيل عمليًا، و PowerShell [[ConvertFrom-Json]].
الأخطاء: batch errorlevel بإيدك، و PowerShell try / catch.
التجربة الآمنة: batch [[echo]] قبل الأمر بإيدك، و PowerShell [[-WhatIf]].

الـ launcher:
[[where pwsh]] بيرجع 0 لو لقاه. السطر ده بيختار 7 لو موجود، وإلا 5.1 اللي موجود دايمًا.
[[-ExecutionPolicy Bypass]] بتعدّي الـ policy للعملية دي بس. ده مش ثغرة: اللي بيدوس على bat أصلًا قادر يشغّل أي حاجة. بس متعملش launcher لسكربت مش انت كاتبه.
[[%~dp0]] فولدر الـ bat بـ [[\]] في الآخر (درس %~dp0)، فالـ ps1 لازم يبقى جنبه.
[[%*]] بيعدّي الـ arguments زي ما هي، فـ [[run.bat -Name Sara]] بيوصل [[-Name Sara]] للسكربت. والملف اللي بيتسحب على الـ bat بيوصل مساره.
exit code بتاع PowerShell: [[exit 2]] في الـ ps1 بيرجع 2 لـ [[%errorlevel%]]. ولو الـ ps1 وقع بـ error من غير exit، بيرجع 1.

والعكس: من PowerShell بتشغّل bat عادي بـ [[.\run.bat]] أو [[& .\run.bat]]، والـ exit code في [[$LASTEXITCODE]]. ولو بتكتب bat بيستدعي PowerShell لسطر واحد: [[powershell -NoProfile -Command "..."]] (زي backup-date.bat).

لو عايز تبقى عارف تكتب الحاجات دي في PowerShell من الصفر: تاب PowerShell، المستوى التالت، من درس «أول سكربت .ps1».`,
            when: "launcher بدبل كليك لأي سكربت PowerShell، أو اختصار على الديسكتوب لأداة لحد مش مبرمج، أو تشغيل ps1 من Task Scheduler أو أداة قديمة بتعرف تشغّل bat بس.",
            mistakes: R`تكمّل في batch لحد ما السكربت يبقى ٢٠٠ سطر goto. أو launcher من غير [[%~dp0]] فيدوّر على tool.ps1 في فولدر غلط. أو [[-File tool.ps1]] من غير علامات تنصيص والمسار فيه مسافات. أو تنسى [[%*]] فالـ arguments متوصلش. أو تحط [[-ExecutionPolicy Unrestricted]] بإعداد دائم على الجهاز بدل Bypass للتشغيلة دي.`
          },
          teach: R`## الفكرة

الملف ده «launcher»: ملف bat صغير مهمته الوحيدة إنه يشغّل [[tool.ps1]] اللي جنبه، عشان الـ ps1 يتشغّل بدبل كليك. وبعدين لو PowerShell خرج بفشل، يطبع الرقم ويستنى. اتجرب على ويندوز 11، والـ bat و ps1 في فولدر اسمه فيه مسافة، واتشغّل من فولدر تاني.

---

## ١. اختار PowerShell

~~~cmd
where pwsh >nul 2>&1 && (set "PS=pwsh") || (set "PS=powershell")
~~~

- [[where pwsh]]: دوّر على برنامج اسمه pwsh في الـ PATH (درس where). بيرجّع 0 لو لقاه، و 1 لو لأ:

~~~text الناتج: where nothing-here (اتشغّل فعلًا)
INFO: Could not find files for the given pattern(s).
~~~

- [[>nul 2>&1]]: اخفي الناتج والأخطاء، احنا عايزين الرقم بس.
- [[&& (set "PS=pwsh")]]: لو لقاه، PS = [[pwsh]] (PowerShell 7).
- [[|| (set "PS=powershell")]]: غير كده، PS = [[powershell]] (5.1 اللي جاي مع كل ويندوز).

الأقواس بتفصل كل [[set]] لوحده، وعلامات التنصيص حوالين [[PS=...]] بتمنع أي مسافة قبل [[||]] إنها تدخل في القيمة.

---

## ٢. شغّل السكربت

~~~cmd
%PS% -NoProfile -ExecutionPolicy Bypass -File "%~dp0tool.ps1" %*
~~~

| الحتة | معناها |
|---|---|
| [[%PS%]] | pwsh أو powershell، حسب السطر اللي فات |
| [[-NoProfile]] | متحمّلش البروفايل: أسرع، ومن غير مفاجآت من إعدادات اليوزر |
| [[-ExecutionPolicy Bypass]] | تجاهل قيود تشغيل السكربتات **للمرة دي بس**، من غير ما تغيّر إعدادات الجهاز |
| [[-File "%~dp0tool.ps1"]] | السكربت اللي جنب الـ bat (درس %~dp0)، بين تنصيص عشان المسافات |
| [[%*]] | عدّي كل الـ arguments اللي اتبعتت للـ bat زي ما هي |

---

## ٣. احفظ الرقم فورًا

~~~cmd
set CODE=%errorlevel%
~~~

الـ exit code بتاع PowerShell في [[%errorlevel%]] دلوقتي. بنحفظه في متغير على طول، قبل ما أي أمر تاني يغيّره.

---

## ٤. لو فشل

~~~cmd
if not "%CODE%"=="0" (
    echo tool.ps1 failed with exit code %CODE%
    pause
)
exit /b %CODE%
~~~

مقارنة **نصوص** بـ [[==]] مش أرقام، فأي حاجة غير [["0"]] بالظبط (حتى رقم سالب) تبقى فشل. و [[exit /b %CODE%]] بيخرج بنفس الرقم، عشان لو حد شغّل الـ bat من سكربت تاني يعرف.

---

## ٥. الناتج

[[tool.ps1]] كان بيطبع تحية ونسخة PowerShell ويعمل [[exit 2]]:

~~~text الناتج: run.bat -Name Sara (اتشغّل فعلًا)
Hello from PowerShell, Sara (7.7.1)
tool.ps1 failed with exit code 2
Press any key to continue . . .
~~~

[[-Name Sara]] وصلت للـ ps1 بفضل [[%*]]. وبعد ما خليته [[exit 0]]:

~~~text الناتج (اتشغّل فعلًا)
Hello from PowerShell, Sara (7.7.1)
~~~

ومن غير pause. ولما شلت PowerShell 7 من الـ PATH، [[where]] ملقاهوش والسكربت اشتغل بـ 5.1. وخد بالك: أول مرة شلت فولدر [[PowerShell\7]] بس وبرضه اشتغل 7، لأن [[where pwsh]] لقى [[...\Microsoft\WindowsApps\pwsh.exe]]: ده اسم مختصر بيتحط لما PowerShell يتسطّب من الـ Store. فاتشال فولدر WindowsApps كمان (في الجلسة دي بس):

~~~text الناتج (اتشغّل فعلًا)
Hello from PowerShell, Sara (5.1.26100.10248)
tool.ps1 failed with exit code 2
Press any key to continue . . .
~~~

### لو tool.ps1 مش موجود

| | الرسالة | الـ exit code |
|---|---|---|
| pwsh 7 | [[The argument '...\tool.ps1' is not recognized as the name of a script file.]] وبعدها شرح الاستخدام | 64 |
| powershell 5.1 | [[The argument '...\tool.ps1' to the -File parameter does not exist.]] | [[-196608]] |

الـ bat مسك الاتنين، لأنه بيقارن بـ [["0"]] مش بـ «1 أو أكتر».

---

## ٦. switches تشغيل PowerShell من CMD

اتجربت من CMD على ويندوز 11، و pwsh 7.7 من الـ Store ([[where pwsh]] لقاه في [[WindowsApps]]):

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[pwsh -noprofile]] | متحمّلش ملف [[$PROFILE]] بتاع اليوزر | في سكربت لازم: البروفايل ممكن يغيّر الفولدر أو يطبع كلام أو يبطّأ التشغيل، وعلى جهاز تاني مش هيبقى زي جهازك. نفس الكلام لـ [[powershell -NoProfile]] |
| [[pwsh -command]] | نفّذ الكلام اللي بعده كأمر PowerShell | [[pwsh -NoProfile -Command "$PSVersionTable.PSVersion.ToString()"]] طبع [[7.7.1]]، و [[pwsh -NoProfile -Command exit 7]] رجّع errorlevel 7 لـ CMD. خد بالك من التنصيص: CMD بيفك [[%VAR%]] قبل ما PowerShell يشوف الأمر |
| [[pwsh -file]] | شغّل ملف [[.ps1]]، واللي بعده arguments ليه | [[pwsh -NoProfile -File hi.ps1 Mona]] طبع [[hello Mona from 7]]. ملف مش موجود: [[The argument 'nothere.ps1' is not recognized as the name of a script file.]] وكود 64 (الجدول اللي فوق). |
| [[powershell -encodedcommand]] | الأمر مكتوب Base64 (من نص UTF-16) بدل نص عادي | [[powershell -NoProfile -EncodedCommand IgBzAHUAbQA9ACIAIAArACAAKAAyACsAMwApAA==]] طبع [[sum=5]] (ده [["sum=" + (2+3)]] متشفّر). بيحل مشكلة التنصيص والرموز ([[&]] و [[|]] و [["]]) لما أمر طويل بيعدّي من CMD. وبرامج خبيثة بتستخدمه عشان تخبّي أوامرها، فلو لقيت [[-enc]] في مهمة مجدولة مش بتاعتك فكّه واقراه قبل أي حاجة |

إزاي تعمل الـ Base64 بنفسك (في PowerShell): [[[Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes('"sum=" + (2+3)'))]] طلّع نفس النص اللي فوق. ولازم [[Unicode]] (UTF-16) مش UTF8، وإلا PowerShell يقرا كلام غريب.

---

## الخلاصة

| السطر | ليه |
|---|---|
| [[where pwsh ... && ... ||]] | استخدم 7 لو موجود، وإلا 5.1 |
| [[-ExecutionPolicy Bypass]] | الدبل كليك يشتغل من غير تغيير إعدادات الجهاز |
| [["%~dp0tool.ps1"]] | الـ ps1 جنب الـ bat مهما اتشغّل منين |
| [[%*]] | الـ arguments توصل |
| [[set CODE=%errorlevel%]] | احفظ الرقم قبل ما يتغيّر |
| [[pause]] في الفشل بس | النجاح يقفل، والفشل يستنى |

القاعدة: الشغل الحقيقي في PowerShell، و batch للزرار بس.`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فاللي بيدوس دبل كليك يشوف ناتج سكربت PowerShell بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[where pwsh]] بيدوّر على PowerShell 7 في الـ PATH، و [[>nul 2>&1]] بيخفي الناتج والخطأ. لو لقاه [[&&]] بيحط [[pwsh]] في PS، ولو لأ [[||]] بيحط [[powershell]] (نسخة 5.1 اللي جاية مع كل ويندوز). الأقواس بتفصل كل [[set]] عن اللي بعده عشان ميدخلش في القيمة كلام زيادة.",
            "[[%PS%]] بيتبدّل باسم البرنامج اللي اتختار. [[-NoProfile]] بيمنع تحميل الـ profile فالتشغيل أسرع ومش متأثر بإعدادات جهازك، و [[-ExecutionPolicy Bypass]] بيعدّي قيد تشغيل السكربتات للتشغيل ده بس من غير ما يغيّر إعداد الجهاز. [[-File \"%~dp0tool.ps1\"]] السكربت اللي جنب الـ bat مهما اتشغّل منين، و [[%*]] بيعدّيله كل الـ arguments زي ما اتكتبت.",
            "بيحفظ الـ exit code بتاع سكربت PowerShell في CODE على طول، لأن أي أمر بعد كده ممكن يغيّر [[%errorlevel%]] وتضيع النتيجة.",
            "مقارنة نصوص: لو CODE مش [[0]] يبقى السكربت فشل. التنصيص من الناحيتين بيمنع المقارنة إنها تقع لو CODE فاضي لأي سبب.",
            "بيطبع إن السكربت فشل ورقم الخروج، عشان اللي داس دبل كليك يعرف إن فيه مشكلة ويقدر يقول الرقم لحد يساعده.",
            "بيستنى زرار عشان النافذة متقفلش قبل ما يقرا الخطأ. بييجي جوه الـ if بس، فلو كل حاجة نجحت النافذة بتقفل لوحدها.",
            "بيقفل قوس الـ if بتاعة الفشل.",
            "بيخرج من الـ bat بنفس رقم سكربت PowerShell، عشان لو سكربت تاني أو Task Scheduler شغّل الـ bat يشوف النتيجة الحقيقية مش [[0]] دايمًا."
          ],
          sol: R`المتوقع على ويندوز: الدبل كليك بيفتح نافذة فيها [[Hello from PowerShell]] و [[tool.ps1 failed with exit code 2]] و [[Press any key to continue . . .]]. بعد ما تغيّر لـ [[exit 0]]: النافذة بتطبع Hello وتقفل على طول.

جربته على ويندوز 11، والـ bat و ps1 في فولدر فيه مسافة وشغّلته من فولدر تاني: الناتج طلع كده بالظبط مع pwsh 7.6، و [[run.bat -Name Sara]] وصّل Sara للـ ps1. ولما شلت pwsh من الـ PATH اشتغل بـ powershell 5.1 عادي. ولو الـ ps1 عمل [[throw]] من غير exit، الـ exit code طلع 1.

لو الـ ps1 مش جنب الـ bat أو اسمه مختلف: مع pwsh هتشوف [[The argument '...\tool.ps1' is not recognized as the name of a script file.]] و exit code 64، ومع powershell 5.1 [[The argument '...\tool.ps1' to the -File parameter does not exist.]] ورقم سالب غريب، والـ bat بيمسك الاتنين لأنه بيقارن بـ [["0"]].`
        }
      ]
    }
]);
