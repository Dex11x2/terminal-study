// تكملة تاب cmd: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/cmd/01.js (شرح حقول الدرس في أوله)
MORE("cmd", [
    {
      t: "مشروع: مشغّل مهام بتدوس عليه",
      pre: ["cmd/call :label", "cmd/for /f", "cmd/set /p و choice"],
      l: 3,
      time: R`حوالي ساعة ونص`,
      goal: [
        R`تكتب ملف [[.bat]] تدوس عليه مرتين فيشتغل، ومن الترمنال بـ arguments كمان.`,
        R`تخليه يشتغل من أي مكان، حتى لو اتداس عليه من سطح المكتب.`,
        R`تقرا كود الخروج صح — ودي أكتر حاجة بتغلط في batch.`,
        R`تعرف إمتى تسيب batch وتنادي PowerShell، وإزاي ترجّع القيمة.`,
      ],
      use: {
        prog: R`ملف [[.bat]] هو أبسط واجهة ممكنة لمشروع: محدش محتاج يسطّب حاجة، ومحدش محتاج يفتح ترمنال. والزميل الجديد بيدوس عليه مرتين ويشتغل.`,
        net: R`على ويندوز سيرفر، [[.bat]] بيشتغل في أماكن PowerShell فيها مقفول أو محدود: Safe Mode، وبيئة الاسترداد، وحسابات عليها قيود.`,
        cs: R`batch بيوضّح بشكل مؤلم الفرق بين **وقت التحليل** و**وقت التنفيذ**: المتغير اللي بيتفك وقت قراية السطر مش زي اللي بيتفك وقت تشغيله.`,
        work: R`أي مشروع فيه أكتر من أمر بتشغّلهم بالترتيب يستاهل الملف ده. وبعد شهر هتبقى نسيت الترتيب، والملف فاكره.`,
      },
      lab: R`mkdir %USERPROFILE%\lab\runner
cd /d %USERPROFILE%\lab\runner`,
      projects: [
        { lvl: 'صغير', t: R`اختصار بأيقونة`, what: R`اعمل اختصار لـ [[run.bat]] على سطح المكتب بأيقونة، وخليه يشتغل مصغّر. كليك يمين على الاختصار ← Properties ← Run: Minimized، و Change Icon. وخلّي «Start in» فاضي عشان تتأكد إن [[cd /d "%~dp0"]] هو اللي شايل الشغل (درس ١).`, done: R`الدوسة على الاختصار بتشغّل الخطوات وتلاقي [[steps.txt]] حتى لو «Start in» فاضي أو فولدر تاني، والنافذة بتفتح مصغّرة.`, sol: R`**الفكرة:** الاختصار بيشغّل [[run.bat all]]، وخانة «Start in» فاضية. فالفولدر الحالي بيبقى أي حاجة، و [[cd /d "%~dp0"]] هو اللي بيرجّع السكربت جنب [[steps.txt]].

**الملفات:** [[run.bat]] بتاع الدرس (القايمة، و [[list]] و [[all]] واسم خطوة، و [[STEPS]] بيتحسب من [[%~dp0]] قبل الـ cd). و [[steps.txt]] فيه خطوة واحدة بتكتب ملف علشان نعرف هو اتكتب فين:

~~~text tool\steps.txt
mark|echo ran from the shortcut at %time%> marker.txt
~~~

**بالإيد:** كليك يمين على [[run.bat]] ← Show more options ← Send to ← Desktop (create shortcut). بعدين كليك يمين على الاختصار ← Properties:
- Target: آخر المسار زوّد [[ all]].
- Start in: امسحها خالص.
- Run: Minimized.
- Change Icon ← اختار أيقونة من [[shell32.dll]].

**نفس الإعدادات من PowerShell** (عملت الاختصار في فولدر التجربة مش على سطح المكتب الحقيقي):

~~~powershell make-shortcut.ps1
$ws  = New-Object -ComObject WScript.Shell
$lnk = $ws.CreateShortcut("C:\scratch\u17p\p1\run tool.lnk")
$lnk.TargetPath       = "C:\scratch\u17p\p1\tool\run.bat"
$lnk.Arguments        = "all"
$lnk.WorkingDirectory = ""          # Start in فاضي
$lnk.WindowStyle      = 7           # 7 = Minimized
$lnk.IconLocation     = "$env:SystemRoot\System32\shell32.dll,21"
$lnk.Save()
# شغّله وانت واقف في فولدر تاني خالص:
Start-Process "C:\scratch\u17p\p1\run tool.lnk" -WorkingDirectory $env:SystemRoot
~~~

~~~text الناتج (اتشغّل فعلًا): خصايص الاختصار وبعدين الملف اللي اتكتب
Target=C:\scratch\u17p\p1\tool\run.bat  Args=all  StartIn=[]  WindowStyle=7  Icon=%SystemRoot%\System32\shell32.dll,21
> type tool\marker.txt
ran from the shortcut at  7:59:08.52
~~~

- [[marker.txt]] اتكتب **جوه [[tool]]** جنب السكربت، مع إن الاختصار اتشغّل والفولدر الحالي [[C:\Windows]]. يعني الـ cd اشتغل، والخطوة لقت [[steps.txt]].
- [[WindowStyle=7]] هي «Minimized» في خانة Run. اتأكدت من القيمة المحفوظة بس، لأن التشغيل كان من سكربت ومحدش بص على النافذة.
- **الشكل النهائي:** أيقونة على سطح المكتب بالرسمة اللي اخترتها، دوسة مرتين بتفتح نافذة مصغّرة تحت في الـ taskbar بتشغّل الخطوات وتقفل.
- لو شلت [[cd /d "%~dp0"]] و [[STEPS]] بقى [["steps.txt"]]: الدوسة هتقول [[The system cannot find the file steps.txt.]] وتقفل بسرعة. وفي نافذة مصغّرة مش هتلحق تشوفها، وده سبب إن اللوج (المشروع الجاي) مهم.` },
        { lvl: 'صغير', t: R`لوج لكل تشغيلة`, what: R`كل تشغيلة تكتب في [[run.log]] جنب السكربت: الوقت، والخطوة، والكود، بـ [[>>]] و [[%%date%% %%time%%]] و [[:run]] اللي بيحفظ الكود في أول سطر بعد الأمر (تمرين درس ٢). وتبقى تعرف آخر مرة الـ build عدّت فيها إمتى.`, done: R`بعد ٣ تشغيلات اللوج فيه سطر لكل خطوة في كل تشغيلة بالكود الحقيقي (الخطوة اللي بـ [[cmd /c exit 3]] مكتوب جنبها [[3]] مش [[0]])، و [[findstr /c:"FAIL" run.log]] بيطلّع الفشل بس.`, sol: R`~~~batch run.bat
@echo off
setlocal enabledelayedexpansion
set "STEPS=%~dp0steps.txt"
set "LOG=%~dp0run.log"
cd /d "%~dp0"
>> "%LOG%" echo ===== %date% %time: =0% run %*
set "FAILED="
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("%STEPS%") do (
    if not defined FAILED call :run "%%a" "%%b" || set "FAILED=%%a"
)
if defined FAILED exit /b 1
exit /b 0

:run
call %~2 >nul 2>&1
set RC=%errorlevel%
if "%RC%"=="0" (set "WORD=ok") else (set "WORD=FAIL %RC%")
>> "%LOG%" echo %date% %time: =0% [%WORD%] %~1
echo   [%WORD%] %~1
exit /b %RC%
~~~

~~~text steps.txt
ver|cmd /c ver
hello|echo hello
fail|cmd /c exit 3
never|echo not reached
~~~

~~~text الناتج (اتشغّل فعلًا): أول تشغيلة، وبعدها اتنين كمان، وبعدين اللوج
> run.bat & echo exit=%errorlevel%
  [ok] ver
  [ok] hello
  [FAIL 3] fail
exit=1
> type run.log
===== Wed 12/23/2026 08:03:10.97 run
Wed 12/23/2026 08:03:11.01 [ok] ver
Wed 12/23/2026 08:03:11.02 [ok] hello
Wed 12/23/2026 08:03:11.05 [FAIL 3] fail
===== Wed 12/23/2026 08:03:11.12 run
Wed 12/23/2026 08:03:11.16 [ok] ver
Wed 12/23/2026 08:03:11.17 [ok] hello
Wed 12/23/2026 08:03:11.20 [FAIL 3] fail
===== Wed 12/23/2026 08:03:11.25 run
Wed 12/23/2026 08:03:11.29 [ok] ver
Wed 12/23/2026 08:03:11.30 [ok] hello
Wed 12/23/2026 08:03:11.33 [FAIL 3] fail
> findstr /c:"FAIL" run.log
Wed 12/23/2026 08:03:11.05 [FAIL 3] fail
Wed 12/23/2026 08:03:11.20 [FAIL 3] fail
Wed 12/23/2026 08:03:11.33 [FAIL 3] fail
~~~

**ليه شغّال:**
- [[LOG]] و [[STEPS]] متحسوبين من [[%~dp0]] قبل الـ cd، فاللوج بيتكتب جنب السكربت مهما كان اتنادى منين.
- [[>> "%LOG%" echo ...]]: التوجيه في أول السطر، فالسطر اللي بيتكتب مفيهوش مسافة زيادة في الآخر، ومفيش رقم ممكن يتقري stream (فخ [[echo 2> in.txt]]).
- [[%time: =0%]] بيبدّل المسافة اللي قبل الساعات الصغيرة بـ ٠، فالوقت عرضه ثابت والسطور بتترتّب صح.
- [[:run]] بيحفظ الكود في [[RC]] **أول سطر** بعد [[call %~2]]، ومش جوه بلوك، فالـ [[3]] الحقيقي هو اللي اتكتب.
- [[never]] مااتشغّلتش ولا مرة: [[if not defined FAILED]] بيمنع اللي بعد أول فشل.

**فخ لقيته:** أول نسخة كانت بتكتب [[fail rc=3]]، و [[findstr /c:"FAIL"]] مطلّعش حاجة، فاضطريت أدوّر على [[rc=3]] بالرقم. خليت كل سطر يبدأ بـ [[ok]] أو [[FAIL الكود]]، فكلمة واحدة بتطلّع كل الفشل مهما كان الكود.` },
        { lvl: 'متوسط', t: R`زرار لمشروعك`, what: R`[[run.bat]] جوه مشروع حقيقي عندك، و [[steps.txt]] فيه خطواته: تسطيب، بناء، اختبار، تشغيل. القايمة بـ [[choice]] مترتبة من الأكبر للأصغر، و [[run.bat all]] و [[run.bat list]] و [[run.bat اسم]] من الترمنال، وأي خطوة فيها [[&]] أو [[|]] بتتشغّل بـ [[call]]. من دروس القسم كلها.`, done: R`الزميل الجديد بيدوس عليه مرتين وبيختار [[1]] والخطوات بتمشي، و [[run.bat nope]] بيقول «مفيش خطوة بالاسم ده» وكود [[2]]، والملف محفوظ CRLF ومتأكد منه بـ [[.gitattributes]] فيها [[*.bat text eol=crlf]].`, sol: R`**الملفات في جذر المشروع** ([[shop-site]]): [[run.bat]] بتاع الدرس زي ما هو، و [[steps.txt]] بخطوات المشروع، و [[.gitattributes]]:

~~~text steps.txt
# name|command
check|node --version
build|echo building... & echo build ok
test|cmd /c exit 0
start|echo the dev server would start here
~~~

~~~text .gitattributes
*.bat text eol=crlf
~~~

~~~text الناتج (اتشغّل فعلًا)
> echo 1| call run.bat

  ما اللي عايز تعمله؟
    1) شغّل كل الخطوات
    2) اعرض الخطوات
    3) خروج
اختار: 1
  [check] node --version
v24.22.1
  >> تمام: check
  [build] echo building...
build ok
building...
build ok
  >> تمام: build
  [test] cmd /c exit 0
  >> تمام: test
  [start] echo the dev server would start here
the dev server would start here
  >> تمام: start
> run.bat list
  check: node --version
  build: echo building... & echo build ok
  test: cmd /c exit 0
  start: echo the dev server would start here
> run.bat nope & echo exit=%errorlevel%
  مفيش خطوة اسمها nope
exit=2
~~~

**فخ في ناتج [[build]]:** [[build ok]] اتطبعت **مرتين**. سطر [[echo   [%~1] %~2]] في [[:step]] بيفك [[%~2]] قبل ما يقسّم السطر، فالـ [[&]] اللي في الأمر قسمت سطر الـ echo نفسه: echo طبعت الجزء اللي قبل الـ [[&]] بس وبعدين [[echo build ok]] اتنفذت لوحدها، وبعدها [[cmd /c]] نفّذ الأمر كامل. الإصلاح إن الأمر يتطبع بين تنصيص:

~~~batch run.bat (السطر بعد الإصلاح)
echo   [%~1] "%~2"
~~~

~~~text الناتج
> run.bat build
  [build] "echo building... & echo build ok"
building...
build ok
  >> تمام: build
~~~

جوه التنصيص الـ [[&]] بتبقى حرف. والتشغيل نفسه ([[cmd /c %~2]]) لازم يفضل من غير تنصيص علشان الأمرين يتنفذوا.

**CRLF:** علشان أتأكد إن [[.gitattributes]] بتحمي الملف، عملت commit لملف [[.bat]] مكتوب LF، ومسحته ورجّعته من git:

~~~text الناتج
> git add .gitattributes lf-test.bat
warning: in the working copy of 'lf-test.bat', LF will be replaced by CRLF the next time Git touches it
> git commit -m init & del lf-test.bat & git checkout -- lf-test.bat
> git ls-files --eol lf-test.bat
i/lf    w/crlf  attr/text eol=crlf    	lf-test.bat
~~~

- [[i/lf]]: جوه الريبو محفوظ LF. و [[w/crlf]]: الملف اللي على الديسك CRLF. و [[attr/text eol=crlf]]: والسبب السطر اللي في [[.gitattributes]].
- جرّبتها و [[core.autocrlf false]]، يعني الحماية جاية من الملف اللي في الريبو مش من إعدادات جهاز الزميل.
- **الشكل النهائي:** الزميل يعمل clone، يدوس على [[run.bat]] مرتين، يختار [[1]] والخطوات بتمشي واحدة ورا التانية بـ [[تمام]] جنب كل واحدة.` },
        { lvl: 'متوسط', t: R`يشتغل بالتوازي`, what: R`الخطوات اللي مالهاش علاقة ببعض تتعلّم في [[steps.txt]] بعلامة (مثلًا [[&]] قبل الاسم)، وتتشغّل بـ [[start "" /b cmd /c "الأمر & type nul > اسم.flag"]]، والسكربت يستنى لحد ما كل ملفات الـ flag تظهر بلوب فيه [[ping -n 2 127.0.0.1 >nul]]. هتكتشف إن batch مش بيدّيك طريقة سهلة تستنى ولا تعرف الكود بتاع كل واحدة، ودي نفسها نتيجة مفيدة (درس ٤).`, done: R`خطوتين كل واحدة بتاخد ٣ ثواني بـ [[ping -n 4 127.0.0.1]] خلصوا مع بعض في حوالي ٣ ثواني مش ٦ (الوقت قبل وبعد اتطبع بـ [[%time%]])، وكود كل خطوة اتكتب في ملف الـ flag بتاعها بـ [[cmd /v:on /c "... & echo !errorlevel!> c.flag"]] واتقرا بـ [[set /p RC=<c.flag]] (خطوة بـ [[cmd /c exit 3]] طلّعت [[rc=[3]]]). وخلي بالك: الملف ممكن يظهر قبل ما الكتابة تخلص، فاستنى لفة زيادة قبل ما تقراه.`, sol: R`~~~batch par.bat
@echo off
setlocal
cd /d "%~dp0"
del /q *.flag 2>nul
echo start %time%
start "" /b cmd /v:on /c "ping -n 4 127.0.0.1 >nul & echo !errorlevel!> a.flag"
start "" /b cmd /v:on /c "ping -n 4 127.0.0.1 >nul & cmd /c exit 3 & echo !errorlevel!> c.flag"
set tries=0
:wait
set /a tries+=1
if exist a.flag if exist c.flag goto :done
if %tries% geq 20 (echo gave up waiting& exit /b 1)
ping -n 2 127.0.0.1 >nul
goto :wait
:done
echo flags %time% (checked %tries% times)
ping -n 2 127.0.0.1 >nul
echo end   %time%
set /p RCA=<a.flag
set /p RCC=<c.flag
echo a: rc=[%RCA%]
echo c: rc=[%RCC%]
~~~

~~~batch seq.bat (للمقارنة: نفس الخطوتين ورا بعض)
@echo off
echo start %time%
ping -n 4 127.0.0.1 >nul
ping -n 4 127.0.0.1 >nul
echo end   %time%
~~~

~~~text الناتج (اتشغّل فعلًا)
> par.bat
start  8:08:47.80
flags  8:08:50.92 (checked 4 times)
end    8:08:51.95
a: rc=[0]
c: rc=[3]
> seq.bat
start  8:08:52.03
end    8:08:58.11
~~~

- الخطوتين خلصوا مع بعض في **٣.١ ثانية** (الـ flags ظهرت)، وورا بعض خدوا **٦.١**.
- [[start "" /b]] بيشغّل الأمر في الخلفية في نفس النافذة ومبيستناش. أول [[""]] هو عنوان النافذة، ولو نسيته و أول argument متنصّص، [[start]] هيعتبره العنوان.
- [[cmd /v:on]] بيشغّل delayed expansion للـ cmd الصغير، فـ [[!errorlevel!]] بيتقرا **بعد** الخطوة. لو كتبت [[%errorlevel%]] كانت هتتفك في السكربت الكبير قبل ما الخطوة تشتغل.
- [[set /p RC=<c.flag]] بيقرا أول سطر من الملف في متغير.
- اللوب بيفحص كل ثانية ([[ping -n 2]] = ثانية تقريبًا)، وفيه حد (٢٠ لفة) علشان لو خطوة وقعت من غير ما تكتب الـ flag السكربت ميفضلش مستني للأبد.
- اللفة الزيادة بعد ما الملفين ظهروا هي اللي خلت [[end]] ٥١.٩٥ مش ٥٠.٩٢: الملف ممكن يظهر فاضي قبل ما [[echo]] يخلص كتابة.

**النتيجة المفيدة:** batch معندوش «استنى العملية دي» ولا «هات كودها». كل اللي عملناه ترقيع بملفات. في PowerShell: [[Start-Job]] و [[Wait-Job]] و [[Receive-Job]]، أو [[Start-Process -PassThru]] و [[.WaitForExit()]] و [[.ExitCode]].` },
        { lvl: 'كبير', t: R`مشغّل مهام متين`, what: R`[[run.bat]] نسخة شغل: بيفحص [[steps.txt]] قبل ما يشغّل (سطر من غير اسم أو من غير أمر، اسم متكرر)، وبيكتب لوج بالوقت والكود، وبيقف عند أول فشل ويرجّع كودها، وفيه [[--dry]] بيطبع الخطة بس، وملف قفل بيمنع تشغيلتين مع بعض ويتمسح حتى لو حصل فشل، ومعاه [[test-run.bat]] بيشغّله من فولدر تاني ويطبع PASS أو FAIL. من الدروس الأربعة.`, done: R`[[test-run.bat]] بيطبع PASS لـ ٦ حالات على الأقل: [[list]]، و [[all]] ناجحة، و [[all]] فيها خطوة بتفشل (الكود بيرجع زي ما هو)، واسم مش موجود (كود ٢)، وملف خطوات فيه سطر بايظ (بيرفض قبل ما يشغّل حاجة)، وتشغيلتين ورا بعض من غير ما القفل يفضل. واللوج فيه سطر لكل خطوة.`, ext: R`زوّد [[steps.d]] (فولدر فيه ملف لكل خطوة)، و timeout لكل خطوة، ونسخة PowerShell من نفس الأداة عشان تقارن عدد السطور والوضوح (درس ٤).`, sol: R`**التصميم:** كل حاجة بتتحسب من [[HERE]] قبل الـ cd. الفحص الأول، وبعده القفل، وبعده التشغيل. والقفل بيتمسح في سطر واحد بعد [[call :go]] مهما كانت النتيجة.

~~~batch runner\run.bat
@echo off
setlocal enabledelayedexpansion
rem run.bat [list | all | NAME] [--dry]      exit: 0 ok, step code on failure, 2 unknown step or bad steps.txt, 3 busy
set "HERE=%~dp0"
set "STEPS=%HERE%steps.txt"
set "LOG=%HERE%run.log"
set "LOCK=%HERE%run.lock"
cd /d "%HERE%"
set "DRY="
for %%x in (%*) do if /i "%%~x"=="--dry" set "DRY=1"
set "WHAT=%~1"
if /i "%WHAT%"=="--dry" set "WHAT=%~2"
if not defined WHAT set "WHAT=all"

call :check || exit /b 2
if /i "%WHAT%"=="list" goto :list

2>nul mkdir "%LOCK%" || (echo another run is still going ^(or a stale "%LOCK%" folder^)& exit /b 3)
if defined DRY (set "MODE=--dry") else (set "MODE=")
>> "%LOG%" echo ===== %date% %time: =0% %WHAT% %MODE%
call :go
set RC=!errorlevel!
rd "%LOCK%" 2>nul
>> "%LOG%" echo %date% %time: =0% exit %RC%
exit /b %RC%

:go
if /i "%WHAT%"=="all" goto :all
set "CMD="
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("%STEPS%") do if /i "%%a"=="%WHAT%" set "CMD=%%b"
if not defined CMD (echo no step named %WHAT%& exit /b 2)
call :step "%WHAT%" "!CMD!"
exit /b

:all
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("%STEPS%") do (
    call :step "%%a" "%%b" || exit /b
)
exit /b 0

:step
if defined DRY (echo   would run [%~1] %~2& exit /b 0)
call %~2 >nul 2>&1
set SRC=!errorlevel!
if "%SRC%"=="0" (set "WORD=ok") else (set "WORD=FAIL %SRC%")
>> "%LOG%" echo %date% %time: =0% [%WORD%] %~1
echo   [%WORD%] %~1
exit /b %SRC%

:list
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("%STEPS%") do echo   %%a: %%b
exit /b 0

:check
if not exist "%STEPS%" (echo steps.txt not found next to run.bat& exit /b 1)
set BAD=0
set N=0
for /f "usebackq delims=" %%l in ($__btfindstr /n "^" "%STEPS%"$__bt) do call :line "%%l"
if %BAD% gtr 0 (echo steps.txt has %BAD% bad line^(s^), nothing was run& exit /b 1)
exit /b 0

:line
set /a N+=1
set "T=%~1"
set "T=!T:*:=!"
if not defined T exit /b 0
if "!T:~0,1!"=="#" exit /b 0
if "!T:~0,1!"=="|" (echo steps.txt line !N!: no name& set /a BAD+=1& exit /b 0)
set "NAME="
set "CMDP="
for /f "tokens=1,* delims=|" %%a in ("!T!") do (set "NAME=%%a"& set "CMDP=%%b")
if not defined CMDP (echo steps.txt line !N!: no command for !NAME!& set /a BAD+=1& exit /b 0)
if defined SEEN_!NAME! (echo steps.txt line !N!: name !NAME! used twice& set /a BAD+=1& exit /b 0)
set "SEEN_!NAME!=1"
exit /b 0
~~~

~~~batch test-run.bat
@echo off
setlocal
set "R=%~dp0runner"
set fails=0
cd /d "%TEMP%"

call "%R%\run.bat" list | find "hello: echo hello" >nul
call :check "list from another folder" 0
call "%R%\run.bat" all >nul
call :check "all ok" 0
call "%R%\run.bat" nope >nul
call :check "unknown step" 2

copy /y "%R%\steps.txt" "%R%\steps.good" >nul
>> "%R%\steps.txt" echo fail^|cmd /c exit 7
>> "%R%\steps.txt" echo after^|echo must not run
call "%R%\run.bat" all >nul
call :check "failing step returns its code" 7
find "[ok] after" "%R%\run.log" >nul && (echo FAIL step after the failure ran& set /a fails+=1) || (echo PASS   nothing ran after the failure)

copy /y "%R%\steps.good" "%R%\steps.txt" >nul
>> "%R%\steps.txt" echo ^|echo no name
>> "%R%\steps.txt" echo hello^|echo twice
>> "%R%\steps.txt" echo lonely
call "%R%\run.bat" all
call :check "bad steps.txt refused" 2
copy /y "%R%\steps.good" "%R%\steps.txt" >nul

call "%R%\run.bat" all >nul
call "%R%\run.bat" all >nul
call :check "two runs in a row, lock removed" 0
if exist "%R%\run.lock" (echo FAIL lock left behind& set /a fails+=1) else (echo PASS   no lock left)

mkdir "%R%\run.lock"
call "%R%\run.bat" all >nul
call :check "busy while another run holds the lock" 3
rd "%R%\run.lock"

call "%R%\run.bat" --dry
call :check "--dry" 0

del "%R%\steps.good"
echo fails=%fails%
exit /b %fails%

:check
set rc=%errorlevel%
if "%rc%"=="%~2" (echo PASS %~1) else (echo FAIL %~1: exit %rc%, want %~2& set /a fails+=1)
exit /b 0
~~~

~~~text الناتج (اتشغّل فعلًا، و TEMP فولدر تجربة)
> test-run.bat & echo errorlevel=%errorlevel%
PASS list from another folder
PASS all ok
PASS unknown step
PASS failing step returns its code
PASS   nothing ran after the failure
steps.txt line 4: no name
steps.txt line 5: name hello used twice
steps.txt line 6: no command for lonely
steps.txt has 3 bad line(s), nothing was run
PASS bad steps.txt refused
PASS two runs in a row, lock removed
PASS   no lock left
PASS busy while another run holds the lock
  would run [ver] cmd /c ver
  would run [hello] echo hello
PASS --dry
fails=0
errorlevel=0
> type runner\run.log   (أول تلات تشغيلات)
===== Wed 12/23/2026 08:04:59.30 all
Wed 12/23/2026 08:04:59.33 [ok] ver
Wed 12/23/2026 08:04:59.34 [ok] hello
Wed 12/23/2026 08:04:59.35 exit 0
===== Wed 12/23/2026 08:04:59.43 nope
Wed 12/23/2026 08:04:59.43 exit 2
===== Wed 12/23/2026 08:04:59.53 all
Wed 12/23/2026 08:04:59.56 [ok] ver
Wed 12/23/2026 08:04:59.57 [ok] hello
Wed 12/23/2026 08:04:59.60 [FAIL 7] fail
Wed 12/23/2026 08:04:59.60 exit 7
~~~

**ليه كل حتة كده:**
- **القفل** [[mkdir run.lock]]: إنشاء فولدر بينجح لواحد بس لو اتنين حاولوا في نفس اللحظة، وده اللي محتاجينه. و [[rd]] بعد [[call :go]] على طول، فحتى لو خطوة فشلت القفل بيتمسح (حالة «no lock left»).
- **الفحص** في [[:line]] مش جوه بلوك: [[findstr /n "^"]] بيحط رقم السطر الحقيقي (حتى الفاضي) فالرسالة بتقول «line 5» صح. و [[SEEN_اسم]] متغير لكل اسم شفناه، فالتكرار بيتعرف بـ [[if defined]].
- **[[--dry]]** بيمشي في نفس الطريق بالظبط، بس [[:step]] بيطبع بدل ما يشغّل.
- **الكود:** [[call :step ... || exit /b]] من غير رقم بترجّع آخر كود (٧) زي ما هو.

**٣ فخاخ وقعت فيها وأنا بكتبه:**
1. أول نسخة من الفحص كانت [[echo !SEEN! | find ...]] جوه الـ [[for]]. طلعت [[The syntax of the command is incorrect.]] مرتين في كل تشغيلة. الـ pipe جوه بلوك بيشغّل كل ناحية في cmd جديد، وده مش بيفك [[!SEEN!]] زي ما انت متوقع. نقلت الفحص لـ label ([[:line]]) واستخدمت [[if defined SEEN_!NAME!]] بدل الـ pipe.
2. أول تشغيلة لحالة الفشل كتبت في اللوج FAIL 7 جنب اسم [[hello]] مش [[fail]]. السبب إن [[steps.txt]] مكانش فيه سطر جديد في آخره، فـ [[>> steps.txt echo fail^|cmd /c exit 7]] لزق في آخر سطر [[hello]]:

~~~text الناتج
ver|cmd /c ver
hello|echo hellofail|cmd /c exit 7
~~~

   وبقى أمر [[hello]] فيه pipe لـ [[cmd /c exit 7]]. الحل: الملف يخلص بسطر جديد، أو تكتب [[echo.]] قبل ما تزوّد.
3. الاختبار وقف كله بـ [[) was unexpected at this time.]] لما اسم الحالة كان [["two runs in a row (lock removed)"]]. [[:check]] بيطبع [[%~1]] جوه [[if (...) else (...)]]، والـ [[)]] اللي في الاسم قفلت البلوك. شلت الأقواس من الاسم. وده نفس السبب إن رسالة الرفض في [[run.bat]] مكتوبة [[line^(s^)]].

**الشكل النهائي:** فولدر [[runner]] فيه [[run.bat]] و [[steps.txt]] و [[run.log]]، وجنبه [[test-run.bat]]. أي تعديل في السكربت بيتجرّب بأمر واحد بيطبع ١١ سطر PASS و [[fails=0]].` },
        { lvl: 'فكرة', t: R`زرار لكل مشروع في الشركة`, what: R`نفس [[run.bat]] بس عام: بيتنسخ في أي ريبو، والخطوات بتتقرا من ملف المشروع، ولو المشروع فيه [[package.json]] أو [[pyproject.toml]] بيقترح خطوات افتراضية (بنداء PowerShell واحد يقرا الملف، درس ٤). انت اللي بتحدد مين هيستخدمه وإزاي.`, done: R`اتحط في ٣ مشاريع مختلفة ونفس الملف من غير تعديل اشتغل فيهم، وفيه README قصير بيشرح كل argument بمثال حقيقي.`, ext: R`لما الخطوات تحتاج شروط أو توازي حقيقي أو JSON، انقل المنطق لـ ps1 وسيب [[run.bat]] launcher (درس «batch ولا PowerShell؟» في الوحدة اللي قبلها).`, sol: R`**القرار:** نفس الملف بالظبط في كل ريبو. الخطوات من [[steps.txt]] لو موجود. لو مش موجود، بيقترح خطوات من [[package.json]] (نداء PowerShell واحد بيقرا الـ [[scripts]])، أو من [[pyproject.toml]] (بـ [[findstr]] لأن PowerShell مبيقراش TOML جاهز). ولو مفيش ولا واحد بيقول كده ويخرج بـ [[2]].

~~~batch run.bat
@echo off
setlocal enabledelayedexpansion
rem run.bat [list | all | NAME]   steps: steps.txt, else proposed from package.json or pyproject.toml
set "HERE=%~dp0"
cd /d "%HERE%"
set "WHAT=%~1"
if not defined WHAT set "WHAT=all"

set "STEPS=%HERE%steps.txt"
if exist "%STEPS%" goto :ready
set "STEPS=%TEMP%\run-auto-%RANDOM%.txt"
if exist package.json (
    echo   no steps.txt here, proposing steps from package.json
    powershell -NoProfile -Command "$p = Get-Content -Raw package.json | ConvertFrom-Json; if ($p.scripts) { $p.scripts.PSObject.Properties | ForEach-Object { $_.Name + '|npm run ' + $_.Name } }" > "!STEPS!"
    if errorlevel 1 (echo   could not read package.json& exit /b 2)
) else if exist pyproject.toml (
    echo   no steps.txt here, proposing steps from pyproject.toml
    > "!STEPS!" echo install^|python -m pip install -e .
    findstr /b /c:"[tool.pytest" pyproject.toml >nul && >> "!STEPS!" echo test^|python -m pytest
) else (
    echo   no steps.txt, package.json or pyproject.toml in %CD%
    exit /b 2
)
:ready
for %%s in ("%STEPS%") do if %%~zs equ 0 (echo   no steps found& exit /b 2)
call :main
set RC=!errorlevel!
if /i not "%STEPS%"=="%HERE%steps.txt" del "%STEPS%" 2>nul
exit /b %RC%

:main
if /i "%WHAT%"=="list" goto :list
if /i "%WHAT%"=="all" goto :all
set "CMD="
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("%STEPS%") do if /i "%%a"=="%WHAT%" set "CMD=%%b"
if not defined CMD (echo   no step named %WHAT%& exit /b 2)
call :step "%WHAT%" "!CMD!"
exit /b

:all
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("%STEPS%") do (
    call :step "%%a" "%%b" || exit /b
)
exit /b 0

:list
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("%STEPS%") do echo   %%a: %%b
exit /b 0

:step
echo   [%~1] "%~2"
call %~2
set SRC=!errorlevel!
if not "%SRC%"=="0" (echo   ^>^> FAIL %~1 ^(code %SRC%^)& exit /b %SRC%)
echo   ^>^> ok %~1
exit /b 0
~~~

التجربة على ٤ فولدرات، ونفس الملف في الأربعة (الـ hash اتقارن وطلع واحد):
- [[a-tools]]: فيه [[steps.txt]].
- [[b-shop-web]]: فيه [[package.json]] بسكربتين.
- [[c-report-py]]: فيه [[pyproject.toml]] بقسم [[tool.pytest]].
- [[d-empty]]: فاضي.

~~~text package.json
{
  "name": "shop-web",
  "version": "1.0.0",
  "scripts": {
    "build": "node build.js",
    "test": "node test.js"
  }
}
~~~

~~~text الناتج (اتشغّل فعلًا)
a-tools hash same: True
b-shop-web hash same: True
c-report-py hash same: True
d-empty hash same: True
--- a-tools> run.bat list & echo exit=%errorlevel%
  ver: cmd /c ver
  hello: echo hello
exit=0
--- b-shop-web> run.bat list
  no steps.txt here, proposing steps from package.json
  build: npm run build
  test: npm run test
exit=0
--- b-shop-web> run.bat
  no steps.txt here, proposing steps from package.json
  [build] "npm run build"

> shop-web@1.0.0 build
> node build.js

built 3 pages
  >> ok build
  [test] "npm run test"

> shop-web@1.0.0 test
> node test.js

2 tests passed
  >> ok test
exit=0
--- c-report-py> run.bat list
  no steps.txt here, proposing steps from pyproject.toml
  install: python -m pip install -e .
  test: python -m pytest
exit=0
--- d-empty> run.bat list
  no steps.txt, package.json or pyproject.toml in C:\scratch\u17p\p6\d-empty
exit=2
--- b-shop-web> run.bat nope
  no steps.txt here, proposing steps from package.json
  no step named nope
exit=2
~~~

**ليه شغّال:**
- الخطوات المقترحة بتتكتب في ملف مؤقت في [[%TEMP%]] بنفس شكل [[steps.txt]]، فـ [[list]] و [[all]] والاسم بيستعملوا نفس الكود. والملف بيتمسح في الآخر (فولدر TEMP بتاع التجربة فضل مفيهوش غير كاش node).
- [[call %~2]] مش [[%~2]] لوحدها: [[npm]] على ويندوز ملف [[npm.cmd]]، ومن غير [[call]] تشغيله كان هيخلّص السكربت بتاعنا ومش هيرجع للخطوة اللي بعدها.
- النداء لـ PowerShell واحد بس وبيطلّع كل السطور مرة واحدة (درس ٤: كل نداء ≈ نص ثانية).
- [[%%~zs equ 0]] بيمسك [[package.json]] من غير [[scripts]]: الملف المؤقت فاضي، فبيقول [[no steps found]] بدل ما يقول «تمام» على صفر خطوات.

**README.md** اللي بيتحط جنبه:

~~~markdown README.md
# run.bat

نفس الملف في أي ريبو. الخطوات من steps.txt (سطر لكل خطوة: الاسم|الأمر).
لو مفيش steps.txt: بيقترح من package.json (كل script) أو pyproject.toml.

    run.bat            كل الخطوات بالترتيب، وبيقف عند أول فشل
    run.bat list       يعرض الخطوات من غير ما يشغّل
    run.bat build      خطوة واحدة بالاسم

كود الخروج: 0 نجاح، 2 خطوة مش موجودة أو مفيش خطوات، وغير كده كود الخطوة اللي فشلت.
~~~

**الشكل النهائي:** الملف بيتنسخ في أي ريبو من غير ولا تعديل. [[run.bat list]] بيقولك هيعمل إيه قبل ما يعمل. والمشروع اللي مالوش [[steps.txt]] بيشتغل برضه من ملفاته هو.` },
      ],
      n: R`ملف [[run.bat]] بيشغّل خطوات مشروعك بالترتيب، بيقف عند أول فشل، وبيشتغل سواء دُست عليه مرتين أو ناديته من الترمنال. ٤ خطوات، وكل خطوة فيها فخ بيضيّع وقت لو متعرفتش`,
      items: [
        {
          cmd: "مشروع — ملف بيتداس عليه ويشتغل من أي مكان",
          ref: [{ t: "Microsoft Learn: goto", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/goto" }, { t: "Microsoft Learn: if", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/if" }, { t: "Microsoft Learn: setlocal", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/setlocal" }],
          title: "%~dp0 و setlocal و choice، وفخ نهايات السطور",
          learn: R`تخلي الملف يشتغل من أي مجلد، ويعرض قايمة لو اتداس عليه، وياخد arguments لو اتنادى.`,
          out: R`ملف تدوس عليه مرتين فيشتغل، ومن الترمنال [[run.bat all]].`,
          use: {
            prog: R`واجهتين لنفس الأداة: تفاعلية للي بيدوس، و arguments للي بيأتمت. ونفس المنطق تحتهم.`,
            work: R`الزميل اللي مش بيفتح ترمنال بيستخدم أداتك لو فيها زرار. ومن غير الزرار، مش هيستخدمها.`,
            cs: R`المسار النسبي معناه «نسبة لإيه؟». والإجابة في batch: المجلد الحالي، اللي مش بالضرورة مجلد السكربت — ودي نفس المشكلة في كل بيئة.`,
          },
          desc: R`الملف اللي بتدوس عليه مرتين بيشتغل والمجلد الحالي بتاعه **مش دايمًا** مجلد الملف. لو عملت له اختصار على سطح المكتب، أو ناديته من مكان تاني، أي مسار نسبي جواه هيدوّر في المكان الغلط.

[[%~dp0]] بتدّي مجلد الملف نفسه — [[d]] للدرايف و [[p]] للمسار، وبينتهي بـ [[\]]. فأول سطر عملي في أي [[.bat]]:

[[cd /d "%~dp0"]]

و [[/d]] عشان يغيّر الدرايف كمان لو الملف على درايف تاني.

وبعدين [[setlocal]]: أي متغير بتعمله بعدها بيختفي لما السكربت يخلص، فمش بتلوّث الـ session بتاعة اللي ناداك. ومعاها [[enabledelayedexpansion]] اللي هنحتاجها في الدرس الجاي.

والواجهتين: لو [[%~1]] فاضي، يبقى محدش كتب argument — غالبًا اتداس عليه. اعرض قايمة بـ [[choice]]. ولو فيه argument، نفّذه على طول.

**وفخ بيضيّع ساعة:** ملف [[.bat]] **لازم** يكون بنهايات سطور ويندوز ([[CRLF]]). لو حفظته بنهايات لينكس ([[LF]]) — وده بيحصل لو جه من git أو من محرر على لينكس — cmd بيقرا السطور غلط وبيطلّع أخطاء مالهاش معنى.`,
          example: R`@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion
set "STEPS=%~dp0steps.txt"
cd /d "%~dp0"

if "%~1"=="" goto :menu
if /i "%~1"=="list" goto :list
if /i "%~1"=="all"  goto :all
goto :one

:menu
echo.
echo   ما اللي عايز تعمله؟
echo     1^) شغّل كل الخطوات
echo     2^) اعرض الخطوات
echo     3^) خروج
choice /c 123 /n /m "اختار: "
if errorlevel 3 goto :bye
if errorlevel 2 goto :list
if errorlevel 1 goto :all

:bye
exit /b 0`,
          lines: [
            "بيمنع CMD إنه يطبع كل سطر قبل ما ينفّذه، فاللي داس دبل كليك يشوف القايمة بس مش كود السكربت، و [[@]] بتخفي السطر ده نفسه.",
            "بيحوّل النافذة لـ UTF-8 عشان القايمة العربي تطلع مقرية بدل رموز غريبة، و [[>nul]] بيخفي رسالة [[Active code page: 65001]]. والملف نفسه لازم يتحفظ UTF-8 من غير BOM.",
            "[[setlocal]] بيخلي المتغيرات اللي السكربت بيعملها تتمسح لما يخلص فمتلخبطش النافذة، و [[enabledelayedexpansion]] بيشغّل [[!var!]] اللي هنحتاجها جوه اللوبات في الدروس الجاية (درس ٢).",
            "بيحفظ المسار الكامل لملف الخطوات **قبل** [[cd]]: [[%~dp0]] فولدر السكربت وبيخلص بـ [[\\]]، فبنلزق عليه الاسم على طول. ولازم يتحسب قبل [[cd /d]]: لو حد نادى السكربت بمسار نسبي بين تنصيص زي [[\"run dir\\run.bat\"]]، CMD بيحسب [[%~dp0]] من جديد من الفولدر الحالي، فبعد الـ [[cd]] بيطلع [[...\\run dir\\run dir\\]] ومفيش ملف (اتجرّب على ويندوز 11).",
            "**أهم سطر**: بيدخل الفولدر اللي الملف محفوظ فيه. الدبل كليك أو الاختصار أو Task Scheduler ممكن يشغّلوه من فولدر تاني، فمن غيره [[steps.txt]] وأي مسار نسبي مش هيتلاقوا. [[/d]] بتغيّر الدرايف كمان، والتنصيص عشان المسافات.",
            "لو مفيش argument خالص، يبقى غالبًا اتداس عليه دبل كليك، فبنعرض القايمة. التنصيص من الناحيتين بيخلي المقارنة [[\"\"==\"\"]] ومتقعش لما [[%~1]] يبقى فاضي.",
            "لو أول argument [[list]] روح لـ [[:list]] اللي بيعرض الخطوات. [[/i]] بتخلي المقارنة متفرّقش بين [[LIST]] و [[list]]، عشان اللي بيكتب في الترمنال ميتعاقبش على حرف كابيتال.",
            "لو أول argument [[all]] روح لـ [[:all]] اللي بيشغّل كل الخطوات ورا بعض. المسافة الزيادة قبل [[goto]] للمحاذاة بس، CMD بيتجاهلها.",
            "لو وصلنا هنا يبقى فيه argument ومش [[list]] ولا [[all]]، فبنعتبره اسم خطوة واحدة ونروح لـ [[:one]] اللي يدوّر عليها في الملف ويشغّلها.",
            "label اسمه [[menu]]: المكان اللي [[goto :menu]] بينط عليه لما السكربت يتشغّل من غير arguments.",
            "[[echo.]] بنقطة لازقة بيطبع سطر فاضي يفصل القايمة عن اللي قبلها. [[echo]] لوحدها كانت هتطبع [[ECHO is off.]] بدل السطر الفاضي.",
            "بيطبع السؤال فوق الاختيارات. المسافات في أوله بتتطبع زي ما هي، فبتعمل إزاحة تخلي القايمة شكلها مرتّب.",
            "بيطبع أول اختيار. [[)]] لوحدها جوه echo ممكن تقفل بلوك [[( )]] لو السطر ده اتحط جوه if أو for، فـ [[^]] قبلها بتقول لـ CMD «اطبعها كحرف عادي». هنا السطر بره أي بلوك، بس الـ [[^]] بتخليه آمن لو اتنقل جوه واحد.",
            "بيطبع تاني اختيار: عرض الخطوات من غير ما تتشغّل، وبرضه بـ [[^)]] عشان القوس يتطبع كحرف.",
            "بيطبع تالت اختيار: الخروج من غير ما يعمل حاجة.",
            "[[choice]] بيستنى زرار واحد من [[1]] أو [[2]] أو [[3]] من غير Enter، وأي زرار تاني بيتجاهله. [[/c 123]] الاختيارات، و [[/n]] بتخفي [[[1,2,3]?]] اللي كانت هتتطبع جنب الرسالة، و [[/m]] الرسالة نفسها. وبيحط ترتيب الزرار في [[errorlevel]].",
            "**من الأكبر للأصغر**، لأن [[if errorlevel 3]] معناها «٣ أو أكتر» مش «يساوي ٣» (درس ٢). لو اليوزر داس [[3]] روح لـ [[:bye]].",
            "«٢ أو أكتر»، ولأن ٣ اتعامل معاها فوق، اللي يدخل هنا يبقى داس [[2]]، فروح لـ [[:list]] تعرض الخطوات.",
            "«١ أو أكتر»، يعني داس [[1]]، فروح لـ [[:all]] تشغّل كل الخطوات. لو كنا فحصنا ده الأول، كل الاختيارات كانت هتدخل فيه.",
            "label اسمه [[bye]]: نهاية السكربت. [[goto :bye]] بينط هنا لما اليوزر يختار الخروج.",
            "[[exit /b 0]] بيخرج من السكربت بس برقم [[0]] (نجاح)، والنافذة تفضل مفتوحة لو كنت شغّلته من CMD. من غير [[/b]]، [[exit]] كانت هتقفل نافذة CMD كلها حتى لو انت اللي فاتحها."
          ],
          try: R`اعمل الملف واحفظه، وادوس عليه مرتين من المستكشف، وبعدين ناديه من الترمنال بـ [[run.bat list]]. وبعدين احفظه بنهايات سطور لينكس (في VS Code: زرار [[CRLF]] تحت على اليمين) وشغّله تاني وشوف الأخطاء.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** سكربت جوه فولدر [[run dir]] جنبه [[steps.txt]]، وفيه [[for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("steps.txt") do echo %%a]] **من غير** [[cd /d "%~dp0"]]. ناديه من الفولدر اللي فوقه بـ [[call "run dir\nocd.bat"]].`, done: R`طلع [[The system cannot find the file steps.txt.]] ومفيش ولا خطوة اتطبعت، و [[%errorlevel%]] بعدها كان [[2]] بس السكربت كمّل عادي لأن محدش بيفحصه: الفشل ساكت. ولما زوّدت [[cd /d "%~dp0"]] (أو استخدمت [["%~dp0steps.txt"]]) الخطوات طلعت من أي فولدر.`, sol: R`الفولدر: [[run dir]] فيه [[steps.txt]] و [[nocd.bat]]، والسكربت اللي بينادي من الفولدر اللي فوقه:

~~~batch run dir\nocd.bat
@echo off
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("steps.txt") do echo %%a
~~~

~~~batch l1d1.bat
@echo off
call "run dir\nocd.bat"
echo errorlevel=%errorlevel%
~~~

~~~text الناتج (اتشغّل فعلًا)
> l1d1.bat
The system cannot find the file steps.txt.
errorlevel=2
~~~

- [[call]] بيشغّل [[nocd.bat]] **في نفس الفولدر الحالي** (الفولدر اللي فوق)، فـ [[for /f]] بيدوّر على [[steps.txt]] هناك ومش بيلاقيه.
- الرسالة طلعت والسكربت **كمّل عادي**: مفيش ولا خطوة اتطبعت ومفيش وقفة.
- **تصحيح للمتوقّع:** على الجهاز ده [[%errorlevel%]] طلع [[2]] مش [[0]] (٢ = «الملف مش موجود»). يعني فيه كود، بس محدش بيقراه: السكربت مش بيفحصه فبيكمّل كأن مفيش حاجة.

والإصلاح:

~~~batch run dir\withcd.bat
@echo off
cd /d "%~dp0"
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("steps.txt") do echo %%a
~~~

~~~text الناتج
> call "run dir\withcd.bat"
ver
hello
~~~

[[%~dp0]] هو فولدر السكربت نفسه، فـ [[cd /d "%~dp0"]] بيوديك جنب [[steps.txt]] من أي مكان اتنادى منه.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** قايمة بتفحص [[if errorlevel 1 goto :all]] الأول وبعدها 2 وبعدها 3. جرّبها من غير ما تدوس بإيدك: [[echo 3| call menu-bug.bat]] (choice بيقرا الحرف من الـ pipe).`, done: R`طبع [[choice=3]] وبعدها [[went to ALL]]: الخروج راح يشغّل كل الخطوات. بعد ما رتّبت الشروط من ٣ لـ ١، نفس السطر طبع [[went to BYE]]، و [[echo 2|]] راح لـ LIST.`, sol: R`~~~batch menu-bug.bat
@echo off
choice /c 123 /n /m "pick: "
echo choice=%errorlevel%
if errorlevel 1 goto :all
if errorlevel 2 goto :list
if errorlevel 3 goto :bye
:all
echo went to ALL
exit /b 0
:list
echo went to LIST
exit /b 0
:bye
echo went to BYE
exit /b 0
~~~

~~~text الناتج
> echo 3| call menu-bug.bat
pick: 3
choice=3
went to ALL
~~~

[[if errorlevel 1]] معناها «الكود ١ **أو أكتر**». ٣ أكبر من ١، فأول شرط مسك، والقايمة راحت تشغّل كل الخطوات بدل الخروج.

الإصلاح: نفس الملف بس الشروط من الأكبر للأصغر:

~~~batch menu-fixed.bat
@echo off
choice /c 123 /n /m "pick: "
echo choice=%errorlevel%
if errorlevel 3 goto :bye
if errorlevel 2 goto :list
if errorlevel 1 goto :all
:all
echo went to ALL
exit /b 0
:list
echo went to LIST
exit /b 0
:bye
echo went to BYE
exit /b 0
~~~

~~~text الناتج
> echo 3| call menu-fixed.bat
pick: 3
choice=3
went to BYE
> echo 2| call menu-fixed.bat
pick: 2
choice=2
went to LIST
~~~

[[choice]] قرا الحرف من الـ pipe فالتجربة مش محتاجة إيدك، وده اللي هنستعمله في الاختبار (تمرين ٥).` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** حد عمل ملف إجابات للقايمة بـ [[echo 2> in.txt]] وشغّل [[call menu.bat < in.txt]]. إيه اللي جوه [[in.txt]]؟ والقايمة هتعمل إيه؟`, done: R`[[in.txt]] **فاضي** (٠ بايت)، و [[ECHO is on.]] (أو [[ECHO is off.]] جوه سكربت بعد [[@echo off]]) طلعت على الشاشة: الـ [[2>]] اتقرت «وجّه stderr للملف»، فـ echo اتنفذ من غير كلام وطبع حالته على stdout، والملف مخدش غير stderr الفاضي. و choice قال [[ERROR: The file is either empty or does not contain the valid choices.]] ورجّع [[255]]، و ٢٥٥ أكبر من ٣ فـ [[if errorlevel 3]] مسكها والقايمة خرجت (BYE) من غير ما تقول حاجة. الصح [[(echo 2)> in.txt]] أو [[>in.txt echo 2]] (التوجيه في أول السطر)، والاتنين كتبوا [[2]] والقايمة راحت لـ LIST.`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> echo 2> in.txt
ECHO is on.
> for %f in (in.txt) do @echo size=%~zf
size=0
> call menu-fixed.bat < in.txt
ERROR: The file is either empty or does not contain the valid choices.
pick: choice=255
went to BYE
~~~

- [[2>]] اتقرت «وجّه stream رقم ٢ (stderr) للملف»، فـ [[echo]] اتنفذ لوحده من غير كلام، و echo من غير كلام بيطبع **حالة echo** على stdout، يعني على الشاشة.
- **تصحيح للمتوقّع:** الملف **فاضي** (٠ بايت)، مش فيه [[ECHO is off.]]. الرسالة اللي شفتها على الشاشة هي اللي خدعتني في الأول: كنت فاكرها جاية من [[type in.txt]]. اتأكدت بالحجم، و [[type in.txt | findstr /n "^"]] مطلّعش ولا سطر. (و [[on]] لأني كتبت السطر في نافذة echo فيها شغّال؛ جوه سكربت بعد [[@echo off]] بتبقى [[off]].)
- [[choice]] لقى ملف فاضي، فرجّع [[255]]. و [[255]] أكبر من ٣، فـ [[if errorlevel 3]] مسكها والقايمة **خرجت** (BYE) من غير ما تقول حاجة. **تصحيح تاني:** المتوقّع كان إن [[if errorlevel 1]] يمسكها، بس في القايمة المرتّبة صح أول شرط هو ٣.

الصح:

~~~text الناتج
> (echo 2)> in.txt & type in.txt & call menu-fixed.bat < in.txt
2
pick: 2
choice=2
went to LIST
> >in.txt echo 2& type in.txt & call menu-fixed.bat < in.txt
2
pick: 2
choice=2
went to LIST
~~~

الأقواس أو التوجيه في أول السطر بيفصلوا الرقم عن [[>]]، فالرقم بيتكتب كلام.

**فخ لقيته في نفس التجربة:** لما جرّبت [[echo 2| call "run dir\run.bat"]] على نسخة الدرس الأولانية، طلع:

~~~text الناتج
The system cannot find the file C:\scratch\u17\run dir\run dir\steps.txt.
~~~

النسخة دي كانت بتعمل [[cd /d "%~dp0"]] **وبعدين** [[set "STEPS=%~dp0steps.txt"]]. ولما السكربت يتنادى بمسار نسبي بين تنصيص ([[call "run dir\run.bat"]])، [[%~dp0]] بيتحسب تاني بعد الـ cd، من الفولدر الجديد، فبقى [[run dir\run dir\]]. الحل: احسب كل حاجة من [[%~dp0]] **قبل** الـ cd (أو احفظه في متغير الأول). بعد ما بدّلت السطرين الخطوات طلعت:

~~~text الناتج
اختار: 2
  ver: ver
  hello: echo hello from step
~~~

والدرس نفسه اتصلّح بالترتيب ده.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** [[child.bat]] فيه [[exit 5]] من غير [[/b]]. ناديه من [[parent.bat]] بـ [[call child.bat]] وبعدها [[echo parent after child]]، وشغّل parent من PowerShell واطبع [[$LASTEXITCODE]]. وبعدين خليها [[exit /b 5]].`, done: R`بـ [[exit 5]]: اتطبع [[child running]] بس، وسطر الـ parent مااتطبعش خالص، و [[$LASTEXITCODE]] = [[5]]: الـ cmd كله اتقفل. بـ [[exit /b 5]]: الـ parent كمّل وطبع السطر و [[%errorlevel%]] جواه [[5]].`, sol: R`~~~batch child.bat
@echo off
echo child running
exit 5
~~~

~~~batch parent.bat
@echo off
call child.bat
echo parent after child, errorlevel=%errorlevel%
~~~

من PowerShell:

~~~text الناتج (اتشغّل فعلًا)
PS> .\parent.bat; "LASTEXITCODE=$LASTEXITCODE"
child running
LASTEXITCODE=5
~~~

[[exit]] من غير [[/b]] بيقفل **الـ cmd كله**، مش الملف بس. فالـ parent مكمّلش، وكود الـ cmd اللي اتقفل (٥) وصل لـ PowerShell.

ونفس الملفين بـ [[exit /b 5]]:

~~~text الناتج
PS> .\parentb.bat; "LASTEXITCODE=$LASTEXITCODE"
child running
parent after child, errorlevel=5
LASTEXITCODE=0
~~~

[[exit /b]] بيرجع من الملف بس، والكود بيوصل للـ parent في [[%errorlevel%]]. والـ parent نفسه خلص بـ [[echo]] فكود الـ cmd النهائي [[0]]. القاعدة: جوه أي سكربت بيتنادى من سكربت تاني استخدم [[exit /b]] دايمًا.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[test-run.bat]] بيشغّل [[run.bat list]] و [[run.bat all]] و [[run.bat nope]] من فولدر **تاني** (مش فولدر run.bat)، والقايمة بـ [[echo 3| call run.bat]]، ويطبع PASS أو FAIL حسب كود الخروج المتوقّع لكل حالة (انت اللي بتحدده: مثلًا ٠ و ٠ و ٢ و ٠).`, done: R`٤ سطور PASS من فولدر غير فولدر السكربت، ولو شلت [[cd /d "%~dp0"]] من run.bat حالة [[list]] بتبقى FAIL. والاختبار مبيستناش أي زرار.`, sol: R`الاختبار في فولدر **تاني** ([[elsewhere]])، وبيبص على **الناتج** كمان مش الكود بس:

~~~batch elsewhere\test-run.bat
@echo off
setlocal
if not defined RUN set "RUN=%~dp0..\run dir\run.bat"
set fails=0
call "%RUN%" list | find "ver: ver" >nul
call :check "list shows the steps" 0
call "%RUN%" all | find "ver" >nul
call :check "all runs ver" 0
call "%RUN%" all >nul
call :check "all exit code" 0
call "%RUN%" nope >nul
call :check "nope" 2
echo 3| call "%RUN%" >nul
call :check "menu, choice 3" 0
echo fails=%fails%
exit /b %fails%
:check
set rc=%errorlevel%
if "%rc%"=="%~2" (echo PASS %~1) else (echo FAIL %~1: exit %rc%, want %~2& set /a fails+=1)
exit /b 0
~~~

~~~text الناتج (اتشغّل فعلًا)
> test-run.bat
PASS list shows the steps
PASS all runs ver
PASS all exit code
PASS nope
PASS menu, choice 3
fails=0
~~~

وعلى نسخة من [[run.bat]] من غير [[cd /d "%~dp0"]] وبتقرا [["steps.txt"]] (عن طريق [[set RUN=...\nocd\run.bat]]):

~~~text الناتج
FAIL list shows the steps: exit 1, want 0
FAIL all runs ver: exit 1, want 0
PASS all exit code
PASS nope
PASS menu, choice 3
fails=2
~~~

**فخ في الاختبار نفسه:** أول نسخة كتبتها كانت بتفحص كود الخروج بس، وعلى النسخة البايظة طلعت ٤ PASS كلهم، مع إن [[The system cannot find the file steps.txt.]] كانت مطبوعة. ليه؟ لأن [[:all]] من غير ملف مبيلفّش خالص فبيخرج [[0]]. علشان كده الحالتين الأولانيين بيدوّروا على كلمة في الناتج بـ [[find]]: الكود لوحده مش دليل إن الشغل حصل.
- [[echo 3| call ...]] بيجاوب القايمة من غير زرار.
- [[:check]] بيحفظ [[%errorlevel%]] في أول سطر، قبل ما أي أمر تاني يغيّره.` },
          ],
          flag: "script",
          deep: {
            why: R`الأداة اللي محتاجة ترمنال بيستخدمها اللي بيفتح ترمنال. والأداة اللي ليها زرار بيستخدمها الكل. و [[%~dp0]] هي اللي بتخلي الزرار ده يشتغل من أي مكان.`,
            how: R`[[%0]] هو مسار السكربت زي ما اتكتب. والمعدِّلات بتغيّر اللي بيطلع منه: [[%~d0]] الدرايف، و [[%~p0]] المسار، و [[%~dp0]] الاتنين (وبينتهي بـ [[\]]، فمتكتبش [[%~dp0\file]] بـ backslash زيادة)، و [[%~nx0]] الاسم والامتداد، و [[%~f0]] المسار الكامل.

ونفس المعدِّلات بتشتغل على الـ arguments: [[%~1]] بتشيل علامات التنصيص، و [[%~dp1]] بتدّي مجلد أول argument.

[[setlocal]] بتعمل نسخة من كل متغيرات البيئة، و [[endlocal]] (أو نهاية السكربت) بترجّع القديمة. فالسكربت مش بيسيب أثر. وده مهم لو حد نادى سكربتك بـ [[call]] من سكربت تاني.

[[choice]] بترجّع **رقم الاختيار** في [[errorlevel]]: الأول ١، والتاني ٢. وعشان [[if errorlevel N]] معناها «≥ N»، لازم تفحص **من الأكبر للأصغر** وإلا أول شرط هيمسك كل حاجة.

و [[exit /b N]] بتخرج من السكربت بالكود [[N]] وبتسيب النافذة مفتوحة. [[exit N]] من غير [[/b]] بتقفل الـ cmd كلها — ودي بتزعّق اللي بيشغّل سكربتك من سكربت تاني.

وعن نهايات السطور: cmd بيقرا الملف سطر سطر وبيعتمد على [[CR]] في فصل السطور في حالات كتير، خصوصًا مع [[goto]] والبلوكات. والـ [[LF]] لوحدها بتخلي السطور تتلزّق أو تتقطع في النص.`,
            when: R`أي سكربت batch. والـ [[cd /d "%~dp0"]] من أول سطر، حتى لو مش شايف إنك محتاجه دلوقتي.`,
            mistakes: R`تنسى [[cd /d "%~dp0"]] فالملف يشتغل من مجلدك ويفشل من سطح المكتب. أو تفحص [[if errorlevel]] من الأصغر للأكبر فكل الاختيارات تروح لنفس المكان. أو تكتب [[exit]] من غير [[/b]] فتقفل نافذة اللي ناداك. أو تحفظ الملف بـ [[LF]]. أو تستخدم [[%~dp0]] **بعد** [[cd /d "%~dp0"]]: لو السكربت اتنادى بمسار نسبي بين تنصيص ([[call "run dir\run.bat"]])، [[%~dp0]] بيتحسب تاني من الفولدر الجديد ويطلع [[...\run dir\run dir\]]. احسب أي مسار من [[%~dp0]] قبل الـ [[cd]].`
          },
          teach: R`## الملف اللي بيتداس عليه

~~~text الفرق
من الترمنال:   المجلد الحالي = اللي انت فيه
دوسة مرتين:    المجلد الحالي = ممكن يكون أي حاجة
~~~

وأي مسار نسبي جوه السكربت بيتحسب من المجلد الحالي. يعني [[steps.txt]] هيتدوّر عليه في المكان الغلط.

~~~bat أول سطر عملي في أي .bat
cd /d "%~dp0"
~~~

| المعدِّل | بيدّي |
|---|---|
| [[%~d0]] | حرف الدرايف اللي السكربت عليه بس: [[C:]] |
| [[%~p0]] | الفولدرات من غير حرف الدرايف، وبتخلص بـ [[\]]: [[\lab\runner\]] |
| [[%~dp0]] | الاتنين، **وبينتهي بـ [[\]]** |
| [[%~nx0]] | اسم ملف السكربت بامتداده من غير فولدر: [[run.bat]] |
| [[%~f0]] | المسار الكامل للسكربت من الدرايف لحد اسم الملف: [[C:\lab\runner\run.bat]] |

> [[%~dp0]] بتنتهي بـ backslash، فاكتب [[%~dp0steps.txt]] من غير [[\]] زيادة.

---

## ١. واجهتين لنفس الأداة

~~~bat
if "%~1"=="" goto :menu
if /i "%~1"=="list" goto :list
if /i "%~1"=="all"  goto :all
goto :one
~~~

- مفيش argument؟ يبقى غالبًا اتداس عليه → قايمة.
- فيه argument؟ نفّذ على طول.

و [[%~1]] بالـ [[~]] بتشيل علامات التنصيص، فلو حد كتب [[run.bat "all"]] تشتغل برضه.

---

## ٢. [[choice]] والترتيب اللي لازم يتعكس

~~~bat
choice /c 123 /n /m "اختار: "
if errorlevel 3 goto :bye
if errorlevel 2 goto :list
if errorlevel 1 goto :all
~~~

[[choice]] بترجّع **رقم الاختيار** في [[errorlevel]].

و [[if errorlevel N]] معناها **«أكبر من أو يساوي N»** — مش «يساوي». فلو فحصت من الأصغر:

~~~bat غلط: كل الاختيارات هتروح لـ all
if errorlevel 1 goto :all     <-- ١ و ٢ و ٣ كلهم ≥ 1
if errorlevel 2 goto :list
~~~

**من الأكبر للأصغر، دايمًا.** (تفاصيل أكتر في الدرس الجاي.)

---

## ٣. [[^)]] والهروب

~~~bat
echo     1^) شغّل كل الخطوات
~~~

جوه بلوك، [[)]] لوحدها بتقفله. الـ [[^]] بتقول لـ cmd «دي حرف عادي». ونفس الحاجة مع [[&]] و [[|]] و [[<]] و [[>]].

---

## ٤. الفخ اللي بيضيّع ساعة: نهايات السطور

ملف [[.bat]] **لازم** يكون [[CRLF]]. جرّبت نفس الملف بالظبط بالشكلين:

~~~bat الملف
@echo off
if "%~1"=="go" goto :run
echo usage: lf.bat go
goto :eof
:run
echo وصلت لـ run
~~~

~~~text نسخة LF (اتشغّل فعلًا · ويندوز 11)
'1"=="go" goto :run' is not recognized as an internal or external command,
operable program or batch file.
'sage:' is not recognized as an internal or external command,
operable program or batch file.
'eof' is not recognized as an internal or external command,
operable program or batch file.
exit=1
~~~

~~~text نفس الملف بـ CRLF (اتشغّل فعلًا)
وصلت لـ run
exit=0
~~~

**بص على الأخطاء:** [[1"=="go"...]] و [[sage:]] و [[eof]] — دي سطور اتقطعت من النص. والرسائل مالهاش أي علاقة بالمشكلة الحقيقية.

بيحصل إمتى؟ لما الملف ييجي من git (لو [[core.autocrlf]] مظبوط غلط)، أو من محرر على لينكس، أو من سكربت كاتبه بـ [[\n]].

والحل: في VS Code، زرار [[CRLF]]/[[LF]] تحت على اليمين. وفي git: [[* text eol=crlf]] لملفات [[.bat]] في [[.gitattributes]].

---

## ٥. [[chcp 65001]] للعربي

~~~bat
chcp 65001 >nul
~~~

من غيرها، العربي في الملف بيطلع رموز. و [[>nul]] عشان رسالة [[Active code page: 65001]] متظهرش.

> وملف الـ [[.bat]] نفسه لازم يتحفظ **UTF-8 من غير BOM**، وملفات البيانات اللي بتقراها كمان.

---

## ٦. [[exit /b]] مش [[exit]]

| | بتعمل إيه |
|---|---|
| [[exit /b 0]] | تخرج من السكربت، والنافذة تفضل |
| [[exit 0]] | **تقفل نافذة cmd كلها** |

لو حد نادى سكربتك من سكربت تاني، [[exit]] من غير [[/b]] بتقتل الاتنين.

---

## الخلاصة

- [[cd /d "%~dp0"]] أول سطر عملي، دايمًا.
- [[%~dp0]] بتنتهي بـ [[\]].
- [[setlocal]] عشان متلوّثش بيئة اللي ناداك.
- [[if errorlevel]] من الأكبر للأصغر.
- [[^]] لهروب [[)]] و [[&]] جوه البلوكات.
- الملف **CRLF** و **UTF-8 من غير BOM**.
- [[exit /b]] مش [[exit]].`,
          sol: R`فخ نهايات السطور بناتجه الحقيقي: نفس الملف بالظبط، مرة [[LF]] ومرة [[CRLF]].`,
          solCode: R`@echo off
if "%~1"=="go" goto :run
echo usage: lf.bat go
goto :eof
:run
echo وصلت لـ run

:: بنهايات LF (اتشغّل فعلًا على ويندوز 11):
::   '1"=="go" goto :run' is not recognized as an internal or external command,
::   'sage:' is not recognized as an internal or external command,
::   'eof' is not recognized as an internal or external command,
::   exit=1
::
:: ونفس الملف بـ CRLF:
::   وصلت لـ run
::   exit=0`
        },

        {
          cmd: "مشروع — errorlevel: الفخ اللي بيضيّع وقت",
          ref: [{ t: "Microsoft Learn: if", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/if" }, { t: "Microsoft Learn: exit", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/exit" }, { t: "Microsoft Learn: cmd", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd" }],
          title: "%errorlevel% بيتفك وقت القراية، و !errorlevel! وقت التنفيذ",
          learn: R`تعرف ليه [[%errorlevel%]] جوه بلوك بيدّي قيمة قديمة، وتقرا الكود صح.`,
          out: R`السكربت بيقف عند الخطوة اللي فشلت فعلًا، وبيقول كودها الصح.`,
          use: {
            prog: R`الفرق بين وقت التحليل ووقت التنفيذ موجود في كل اللغات. في batch هو مكشوف وبيوجع، وفهمه هنا بيخليك تشوفه في غيره.`,
            work: R`سكربت بيقول «تمام» وهو فشل أسوأ من سكربت بيقول «فشلت». الفخ ده بيعمل النوع الأول.`,
            cs: R`كود الخروج هو قناة الاتصال الوحيدة بين العمليات. وقراية الرقم ده صح هي شرط أي أتمتة.`,
          },
          desc: R`ده أشهر فخ في batch، وبيضيّع ساعات لأن الكود شكله صح تمامًا.

cmd بيقرا **البلوك كله** ([[( ... )]] أو جسم [[for]] أو [[if]]) **قبل** ما ينفّذ أي سطر فيه. وبيفك كل [[%متغير%]] في اللحظة دي. يعني لو كتبت [[%errorlevel%]] جوه بلوك، cmd بيحط فيه القيمة اللي كانت موجودة **قبل** ما البلوك يبدأ — مش بعد الأمر اللي قبله بسطر.

الحل: [[setlocal enabledelayedexpansion]]، وتكتب [[!errorlevel!]] بعلامات تعجب بدل النسبة. ساعتها cmd بيفكها **وقت التنفيذ**.

وفيه فخ تاني مختلف تمامًا في نفس الكلمة: [[if errorlevel N]] معناها **«أكبر من أو يساوي N»**، مش «يساوي». فلو كود الخروج ٣:

[[if errorlevel 1]] بتدخل.
[[if errorlevel 3]] بتدخل.
[[if errorlevel 5]] مبتدخلش.

وده بيخلي ترتيب الفحص مهم: **من الأكبر للأصغر**. ولو عايز مساواة بالظبط: [[if "%errorlevel%"=="3"]].

والصيغتين دول مختلفين: [[errorlevel]] من غير علامات نسبة دي **كلمة محجوزة** في [[if]]، و [[%errorlevel%]] متغير عادي. الأولى بتقارن «≥»، والتانية نص.`,
          example: R`@echo off
echo === 1) %%errorlevel%% جوه بلوك: بيتفك وقت القراية ===
setlocal
(
  cmd /c exit 7
  echo    %%errorlevel%% = %errorlevel%
)
endlocal

echo === 2) !errorlevel! مع delayed expansion ===
setlocal enabledelayedexpansion
(
  cmd /c exit 7
  echo    !errorlevel! = !errorlevel!
)
endlocal

echo === 3) if errorlevel N معناها "اكبر من او يساوي N" ===
cmd /c exit 3
if errorlevel 5 echo    errorlevel ^>= 5
if errorlevel 3 echo    errorlevel ^>= 3
if errorlevel 1 echo    errorlevel ^>= 1
if "%errorlevel%"=="3" echo    يساوي 3 بالظبط`,
          lines: [
            "بيمنع CMD إنه يطبع كل سطر قبل ما ينفّذه، فالشاشة يظهر عليها نتايج التجارب بس، و [[@]] بتخفي السطر ده نفسه.",
            "عنوان التجربة الأولى. [[%%]] جوه ملف bat بتتطبع علامة [[%]] واحدة، فالشاشة تقول [[%errorlevel%]] حرفيًا من غير ما CMD يبدّله بالرقم.",
            "[[setlocal]] من غير [[enabledelayedexpansion]]، عشان نشوف السلوك الافتراضي: [[%var%]] بس، ومفيش [[!var!]].",
            "بداية البلوك: CMD بيقرا **كل** اللي لحد القوس المقفول دلوقتي، ويبدّل كل [[%...%]] فيه بقيمته في اللحظة دي، قبل ما ينفّذ أي سطر جواه.",
            "[[cmd /c exit 7]] بيفتح CMD صغير يخرج فورًا برقم [[7]]، فالـ errorlevel الحقيقي يبقى ٧. طريقة سهلة تعمل فشل برقم معروف من غير أمر بيفشل بجد.",
            "وهنا الفخ: [[%errorlevel%]] اتبدّل بـ [[0]] وقت قراية البلوك، **قبل** ما [[cmd /c exit 7]] يتنفّذ، فبيطبع [[%errorlevel% = 0]] مع إن الأمر رجّع ٧. نفس ده بيحصل في [[if %errorlevel%]] جوه أي [[if (...)]] أو [[for]].",
            "قفلة البلوك: لحد هنا CMD قرا وبدّل، وبعدها بيبدأ ينفّذ.",
            "بيقفل المنطقة اللي [[setlocal]] فتحها، عشان التجربة الجاية تبدأ بإعداد جديد.",
            "عنوان التجربة التانية. هنا [[!errorlevel!]] في الـ echo بتتطبع كلام عادي لأن الـ delayed expansion لسه مش شغّال في السطر ده.",
            "بيفتح منطقة جديدة ويشغّل [[!var!]]: المتغير اللي بين علامتين تعجب بيتقري وقت تنفيذ الأمر، مش وقت قراية البلوك.",
            "نفس البلوك بالظبط، عشان الفرق الوحيد يبقى طريقة القراية.",
            "نفس الأمر اللي بيرجّع ٧.",
            "[[!errorlevel!]] بتتقري **وقت التنفيذ**، بعد ما [[cmd /c exit 7]] خلص، فبتجيب ٧. والاتنين اللي في السطر بيتبدّلوا، فبيطبع [[7 = 7]]. ولو عايز علامة تعجب حقيقية وهي شغّالة اكتبها [[^^!]].",
            "قفلة البلوك.",
            "بيقفل المنطقة فالـ delayed expansion يرجع مقفول، عشان التجربة التالتة تبقى بالإعداد الافتراضي.",
            "عنوان التجربة التالتة: الصيغة القديمة [[if errorlevel N]] من غير [[%]].",
            "بيخلي الـ errorlevel يبقى [[3]] بالظبط، عشان نجرّب عليه الشروط الجاية.",
            "[[if errorlevel 5]] معناها «٥ أو أكتر»، و ٣ أقل، فمش بيطبع. والـ [[^>]] عشان [[>]] لوحدها CMD كان هيعتبرها توجيه ويكتب الناتج في ملف اسمه [[5]] بدل الشاشة (جربتها: الملف اتعمل فعلًا).",
            "٣ أكبر من أو تساوي ٣، فبيطبع [[errorlevel >= 3]].",
            "٣ أكبر من أو تساوي ١ كمان، فبيطبع تاني. يعني لو فحصت من الأصغر للأكبر، أول شرط هيمسك كل الأرقام، وعشان كده الترتيب مهم.",
            "للمساواة بالظبط قارن كنص: [[\"%errorlevel%\"==\"3\"]]. السطر ده بره أي بلوك فـ [[%errorlevel%]] بيجيب القيمة الحالية. والتنصيص بيحمي المقارنة لو القيمة فاضية."
          ],
          try: R`اعمل الملف وشغّله واقرا الناتج. وبعدين غيّر [[cmd /c exit 7]] لـ [[cmd /c exit 0]] في البلوك الأول وشوف الناتج هيفضل زي ما هو ولا لأ.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[for %%x in (a b) do (cmd /c exit 2 & if %errorlevel% neq 0 echo failed %%x)]] على سطرين جوه البلوك، وبعده [[echo after-loop]]. هيطبع [[failed]] كام مرة؟`, done: R`ولا مرة: اتطبع [[after-loop]] بس، لأن [[%errorlevel%]] اتبدّل بـ [[0]] وقت قراية البلوك كله. بـ [[!errorlevel!]] (مع [[enabledelayedexpansion]]) أو [[if errorlevel 1]] اتطبع [[failed a]] و [[failed b]].`, sol: R`~~~batch l2d1.bat
@echo off
for %%x in (a b) do (
  cmd /c exit 2
  if %errorlevel% neq 0 echo failed %%x
)
echo after-loop
setlocal enabledelayedexpansion
for %%x in (a b) do (
  cmd /c exit 2
  if !errorlevel! neq 0 echo failed %%x
)
for %%x in (a b) do (
  cmd /c exit 2
  if errorlevel 1 echo old-form failed %%x
)
~~~

~~~text الناتج (اتشغّل فعلًا)
after-loop
failed a
failed b
old-form failed a
old-form failed b
~~~

- اللوب الأول: cmd بيقرا البلوك كله مرة واحدة ويبدّل [[%errorlevel%]] بقيمته **وقت القراية** (٠). فالشرط بقى [[if 0 neq 0]] في اللفتين، ومطبعش ولا مرة.
- التاني: [[!errorlevel!]] بيتقرا وقت تنفيذ السطر، فشاف [[2]].
- التالت: [[if errorlevel 1]] مش متغير أصلًا، فبيقرا الكود الحقيقي وقت التنفيذ، وبيشتغل من غير delayed expansion.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** سكربت فيه [[if errorlevel 0 echo FAILED]] بعد كل أمر، وبيطبع FAILED حتى بعد [[cmd /c exit 0]]. ليه؟ وصلّحه بطريقتين.`, done: R`[[if errorlevel 0]] معناها «٠ أو أكتر» يعني دايمًا صح (اتطبع [[errorlevel-0-is-true]] بعد exit 0). الإصلاح [[if errorlevel 1 echo FAILED]] أو [[if not "%errorlevel%"=="0" echo FAILED]] بره البلوكات، والاتنين مطبعوش حاجة بعد exit 0 وطبعوا بعد exit 2.`, sol: R`~~~batch l2d2.bat
@echo off
cmd /c exit 0
if errorlevel 0 echo errorlevel-0-is-true
if errorlevel 1 echo fix1: FAILED after exit 0
if not "%errorlevel%"=="0" echo fix2: FAILED after exit 0
cmd /c exit 2
if errorlevel 1 echo fix1: FAILED after exit 2
if not "%errorlevel%"=="0" echo fix2: FAILED after exit 2
~~~

~~~text الناتج (اتشغّل فعلًا)
errorlevel-0-is-true
fix1: FAILED after exit 2
fix2: FAILED after exit 2
~~~

[[if errorlevel 0]] = «الكود ٠ أو أكتر»، وده صح لأي كود، فبتطبع حتى بعد النجاح. الإصلاحين:
- [[if errorlevel 1]]: «١ أو أكتر» = فشل.
- [[if not "%errorlevel%"=="0"]]: مقارنة نص بالظبط. ينفع هنا لأنها مش جوه بلوك (جوه بلوك استخدم [[!errorlevel!]]).

والاتنين سكتوا بعد [[exit 0]] واتكلموا بعد [[exit 2]].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** في سكربت كتبت [[set errorlevel=0]] «عشان تصفّر» الكود. بعدها [[cmd /c exit 4]] و [[echo %errorlevel%]] و [[if errorlevel 4 echo old-form-sees-4]].`, done: R`[[%errorlevel%]] طبع [[0]] و [[if errorlevel 4]] طبع [[old-form-sees-4]]: بقى فيه متغير عادي اسمه errorlevel غطّى على القيمة الحقيقية، والصيغة القديمة لسه بتقرا الحقيقية. بعد [[set errorlevel=]] رجع [[%errorlevel%]] يطبع [[4]]. يعني متعملش [[set]] للاسم ده أبدًا، ولو عايز تصفّر استخدم [[cmd /c exit 0]] أو [[ver >nul]].`, sol: R`~~~batch l2d3.bat
@echo off
set errorlevel=0
cmd /c exit 4
echo percent: %errorlevel%
if errorlevel 4 echo old-form-sees-4
set errorlevel=
cmd /c exit 4
echo after unset: %errorlevel%
~~~

~~~text الناتج (اتشغّل فعلًا)
percent: 0
old-form-sees-4
after unset: 4
~~~

[[%errorlevel%]] بيدوّر الأول على **متغير بيئة** بالاسم ده، ولو ملقاش بيرجّع الكود الحقيقي. لما عملت [[set errorlevel=0]] بقى فيه متغير حقيقي غطّى على الكود، فـ [[%errorlevel%]] فضل ٠ للأبد. [[if errorlevel 4]] مش بيقرا متغيرات، فشاف الـ ٤. و [[set errorlevel=]] مسح المتغير فرجع كل حاجة طبيعي.` },
            { lvl: 'تطبيق', t: R`**ابني:** label [[:run]] بياخد اسم خطوة والأمر، وبيشغّله بـ [[call]]، ويحفظ الكود في [[RC]] **أول سطر بعد الأمر**، ويطبع [[[ok] اسم]] أو [[[FAIL كود] اسم]]، ويرجّع الكود بـ [[exit /b %RC%]]. جرّبه على [[cmd /c ver]] و [[cmd /c exit 3]].`, done: R`طبع [[[ok] ver]] وبعدها [[[FAIL 3] fail]]، و [[%errorlevel%]] بعد [[call :run]] التانية = [[3]]. ولو حطيت [[echo]] قبل [[set RC=%errorlevel%]] الكود فضل [[3]] (echo مبيغيّرش الكود)، بس [[cd /d "%~dp0"]] أو [[ver]] في نفس المكان صفّروه وطبع [[ok]]. فالسطر لازم يبقى أول حاجة بعد الأمر.`, sol: R`~~~batch l2d4.bat
@echo off
call :run ver cmd /c ver
call :run fail cmd /c exit 3
echo errorlevel after second run: %errorlevel%
call :runbad fail cmd /c exit 3
exit /b

:run
set "NAME=%~1"
shift
call %1 %2 %3 %4 %5 >nul 2>&1
set RC=%errorlevel%
if "%RC%"=="0" (echo [ok] %NAME%) else (echo [FAIL %RC%] %NAME%)
exit /b %RC%

:runbad
set "NAME=%~1"
shift
call %1 %2 %3 %4 %5 >nul 2>&1
echo running %NAME% finished
set RC=%errorlevel%
if "%RC%"=="0" (echo [ok] %NAME%) else (echo [FAIL %RC%] %NAME%)
exit /b %RC%
~~~

~~~text الناتج (اتشغّل فعلًا)
[ok] ver
[FAIL 3] fail
errorlevel after second run: 3
running fail finished
[FAIL 3] fail
~~~

- [[shift]] بيزحزح الـ arguments فـ [[%1]] بقى أول كلمة في الأمر، و [[call %1 %2 ...]] بيشغّله.
- [[set RC=%errorlevel%]] أول سطر بعد الأمر، و [[exit /b %RC%]] بيرجّع الكود للي نادى، فـ [[%errorlevel%]] بعد [[call :run]] = ٣.

**تصحيح للمتوقّع:** [[:runbad]] فيه [[echo]] قبل [[set RC]]، والكود فضل [[3]] مش [[0]]: [[echo]] **مبيغيّرش** errorlevel. جرّبت أوامر تانية بنفس الشكل:

~~~batch reset.bat
@echo off
cmd /c exit 3
echo hi >nul
echo after echo: %errorlevel%
cmd /c exit 3
ver >nul
echo after ver: %errorlevel%
cmd /c exit 3
set x=1
echo after set: %errorlevel%
cmd /c exit 3
cd .
echo after cd: %errorlevel%
cmd /c exit 3
find "zz" nul >nul
echo after find: %errorlevel%
~~~

~~~text الناتج
after echo: 3
after ver: 0
after set: 3
after cd: 0
File not found - NUL
after find: 1
~~~

يعني بعض الأوامر الداخلية بتصفّر الكود ([[ver]] و [[cd]]) وبعضها لأ ([[echo]] و [[set]])، والأوامر الخارجية زي [[find]] بتحط كودها هي. وده بالظبط فخ الدرس: نسخة فيها [[cd /d "%~dp0"]] قبل [[set RC]] طبعت:

~~~text الناتج
[ok] fail
~~~

فبدل ما تحفظ إيه بيصفّر وإيه لأ: احفظ الكود **في السطر اللي بعد الأمر على طول**.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[codes-test.bat]] بيلف على [[0 1 3 255]]، ولكل رقم يشغّل [[cmd /c exit N]] ويقارن [[!errorlevel!]] بـ N ويطبع PASS أو FAIL، وفي الآخر عدد الـ PASS. وبعدين بدّل [[!errorlevel!]] بـ [[%errorlevel%]] وشغّله تاني.`, done: R`بـ [[!errorlevel!]]: ٤ PASS. بـ [[%errorlevel%]] جوه البلوك: PASS واحد بس و ٣ FAIL، والـ PASS للرقم اللي كان في errorlevel **قبل** اللوب (لما حطيت النسختين ورا بعض طلع [[PASS 255]] من اللوب اللي فات)، لأن القيمة اتاخدت مرة واحدة وقت القراية. والرقمين مكتوبين في تعليق فوق السكربت.`, sol: R`~~~batch codes-test.bat
@echo off
rem with !errorlevel!: 4 PASS.  with %errorlevel% inside the loop: 1 PASS (the value from before the loop)
setlocal enabledelayedexpansion
set pass=0
for %%n in (0 1 3 255) do (
  cmd /c exit %%n
  if "!errorlevel!"=="%%n" (echo PASS %%n& set /a pass+=1) else (echo FAIL %%n: got !errorlevel!)
)
echo bang: !pass! of 4
set pass=0
for %%n in (0 1 3 255) do (
  cmd /c exit %%n
  if "%errorlevel%"=="%%n" (echo PASS %%n& set /a pass+=1) else (echo FAIL %%n: got %errorlevel%)
)
echo percent: !pass! of 4
~~~

~~~text الناتج (اتشغّل فعلًا)
PASS 0
PASS 1
PASS 3
PASS 255
bang: 4 of 4
FAIL 0: got 255
FAIL 1: got 255
FAIL 3: got 255
PASS 255
percent: 1 of 4
~~~

- اللوب التاني اتقرا مرة واحدة، و [[%errorlevel%]] اتبدّل بالقيمة اللي كانت موجودة **قبل** اللوب. القيمة دي ٢٥٥ لأن آخر أمر في اللوب الأولاني كان [[cmd /c exit 255]].
- فالـ PASS الوحيد صدفة: الرقم اللي اتطابق مع القديمة.
- و [[set /a pass+=1]] شغّال جوه البلوك لأن [[set /a]] بيغيّر القيمة وقت التنفيذ، والطباعة في الآخر بـ [[!pass!]].` },
          ],
          flag: "script",
          deep: {
            why: R`السكربت اللي بيقرا كود الخروج غلط بيكمّل بعد الفشل. وفي أداة نشر أو بناء، ده معناه إنك هتاخد ناتج من خطوة اتبنت على خطوة مكسورة.`,
            how: R`cmd بيحلّل الأمر **كوحدة واحدة**. والبلوك [[( ... )]] أو جسم [[for]] وحدة واحدة، فكل [[%var%]] جواه بيتفك في لحظة التحليل.

[[enabledelayedexpansion]] بتفتح صيغة تانية [[!var!]] بتتفك وقت ما السطر ينفّذ. وهي مش مفتوحة افتراضيًا عشان التوافق: سكربتات قديمة فيها علامات تعجب في نصوص.

ولو محتاج علامة تعجب حقيقية مع delayed expansion مفتوحة، اكتبها [[^^!]].

و [[errorlevel]] في [[if errorlevel N]] كلمة محجوزة في [[if]] نفسه، مش متغير. وعشان كده صيغتها غريبة: [[if errorlevel 3 ...]] من غير علامات نسبة، ومعناها «≥». ده من أيام DOS.

أما [[%errorlevel%]] فمتغير بيئة حقيقي، بيتحدّث بعد كل أمر. وبيتقارن كنص: [[if "%errorlevel%"=="3"]].

وفيه بديل أنضف من [[if errorlevel]] خالص:

[[cmd /c exit 3 || echo فشلت]] — الـ [[||]] بتشتغل لو الكود مش صفر.
[[cmd /c exit 0 && echo نجحت]] — الـ [[&&]] بتشتغل لو صفر.

وفخ تالت: [[set "X=5"]] جوه بلوك بعدها [[echo %X%]] في نفس البلوك هتطبع القيمة القديمة لنفس السبب. و [[for]] بتوقّع الناس فيها أكتر حاجة، لأن جسمها بلوك.

وحاجة أخيرة: بعض الأوامر الداخلية (زي [[echo]]) **مش** بتصفّر [[errorlevel]]، وبعضها بيصفّره. فلو عايز تقرا كود أمر، اقراه **في السطر اللي بعده مباشرة**.`,
            when: R`أي سكربت batch بيفحص نجاح أمر. وأي كود جوه [[for]] أو [[if]] أو [[( )]].`,
            mistakes: R`تكتب [[%errorlevel%]] جوه [[for]] وتستغرب إنها ثابتة. أو تفحص [[if errorlevel 1]] الأول فكل الأكواد تدخل. أو تحط [[echo]] بين الأمر وقراية كوده. أو تفتكر إن [[if errorlevel 0]] معناها «نجح» — دي بتدخل دايمًا لأن أي رقم ≥ ٠.`
          },
          teach: R`## الفخ في سطرين

~~~bat شكله صح، وبيدّي غلط
(
  cmd /c exit 7
  echo %errorlevel%
)
~~~

~~~text الناتج (اتشغّل فعلًا · ويندوز 11)
   %errorlevel% = 0
~~~

**صفر؟** الأمر اللي فوقه رجّع ٧.

---

## ١. السبب: cmd بيقرا البلوك كله الأول

~~~text اللي بيحصل
١. cmd بيقرا البلوك من ( لـ )
٢. بيفك كل %var% فيه بالقيم الحالية      <-- errorlevel لسه 0
٣. وبعدين بينفّذ السطور
~~~

يعني لما جه ينفّذ [[echo]]، النص اللي جواه بقى [[echo 0]] خلاص. القيمة اتحطت قبل ما [[cmd /c exit 7]] تشتغل أصلًا.

---

## ٢. الحل: [[!errorlevel!]]

~~~bat
setlocal enabledelayedexpansion
(
  cmd /c exit 7
  echo    !errorlevel! = !errorlevel!
)
~~~

~~~text الناتج (اتشغّل فعلًا)
   7 = 7
~~~

علامات التعجب بتتفك **وقت التنفيذ**. و [[setlocal enabledelayedexpansion]] هي اللي بتفتح الصيغة دي.

> مش مفتوحة افتراضيًا عشان التوافق: سكربتات قديمة فيها علامات تعجب في نصوص. ولو محتاج علامة تعجب حقيقية وهي مفتوحة، اكتبها [[^^!]].

---

## ٣. ونفس الفخ في [[for]] و [[set]]

~~~bat جسم for بلوك كمان
for %%f in (*.txt) do (
    set "N=%%f"
    echo %N%          <-- القيمة القديمة
    echo !N!          <-- الصح
)
~~~

[[for]] هي اللي بتوقّع الناس أكتر حاجة، لأن جسمها بلوك وبيتقرا كله الأول.

---

## ٤. فخ تاني مختلف: [[if errorlevel]] معناها «≥»

~~~bat
cmd /c exit 3
if errorlevel 5 echo    errorlevel ^>= 5
if errorlevel 3 echo    errorlevel ^>= 3
if errorlevel 1 echo    errorlevel ^>= 1
if "%errorlevel%"=="3" echo    يساوي 3 بالظبط
~~~

~~~text الناتج (اتشغّل فعلًا)
   errorlevel >= 3
   errorlevel >= 1
   يساوي 3 بالظبط
~~~

تلاتة ≥ ٣ وكمان ≥ ١. فلو فحصت من الأصغر، أول شرط هيمسك كل حاجة.

**القاعدة: من الأكبر للأصغر.**

> و [[if errorlevel 0]] بتدخل **دايمًا**، لأن أي رقم ≥ ٠. مش دي طريقة تفحص بيها النجاح.

---

## ٥. صيغتين، مش واحدة

| الصيغة | إيه هي | بتقارن إزاي |
|---|---|---|
| [[if errorlevel 3]] | كلمة محجوزة في [[if]] | ≥ ٣ |
| [[if "%errorlevel%"=="3"]] | متغير بيئة | نص، مساواة |

---

## ٦. وأنضف من الاتنين

~~~bat
cmd /c exit 3 || echo فشلت
cmd /c exit 0 && echo نجحت
~~~

[[||]] بتشتغل لو الكود مش صفر، و [[&&]] لو صفر. أوضح، ومفيهاش الفخين.

---

## ٧. وفي المشروع

~~~bat run.bat
:step
echo   [%~1] "%~2"
cmd /c %~2
if errorlevel 1 (
    echo   ^>^> فشلت: %~1 ^(الكود !errorlevel!^)
    exit /b 1
)
echo   ^>^> تمام: %~1
exit /b 0
~~~

[[!errorlevel!]] جوه البلوك، مش [[%errorlevel%]]. والتنصيص حوالين [[%~2]] في سطر الـ echo بس: خطوة أمرها فيه [[&]] كانت هتقسم سطر الطباعة نفسه وتنفّذ نص الأمر مرتين (اتجرّب في مشروع «زرار لمشروعك»). والناتج الحقيقي:

~~~text اتشغّل فعلًا
  [fail] "cmd /c exit 3"
  >> فشلت: fail (الكود 3)
~~~

الكود ٣ الحقيقي، مش صفر.

> وحاجة أخيرة: اقرا كود الأمر **في السطر اللي بعده مباشرة**. بعض الأوامر الداخلية بتصفّره.

---

## الخلاصة

- [[%var%]] بيتفك وقت قراية البلوك، و [[!var!]] وقت التنفيذ.
- جسم [[for]] و [[if]] و [[( )]] كلهم بلوكات.
- [[if errorlevel N]] = «≥ N» — افحص من الأكبر للأصغر.
- [[if errorlevel 0]] بتدخل دايمًا.
- [[||]] و [[&&]] أوضح من الاتنين.`,
          sol: R`الفخين في ناتج واحد: [[%errorlevel%]] جوه البلوك طلعت صفر والأمر رجّع ٧، و [[if errorlevel]] دخلت في ≥٣ و ≥١ سوا.`,
          solCode: R`:: البلوك الأول: من غير delayed expansion
(
  cmd /c exit 7
  echo    %errorlevel% = %errorlevel%
)
:: الناتج (اتشغّل فعلًا على ويندوز 11):
::    %errorlevel% = 0        <-- الأمر رجّع 7

:: والتاني: مع enabledelayedexpansion
(
  cmd /c exit 7
  echo    !errorlevel! = !errorlevel!
)
::    7 = 7

:: و if errorlevel مع كود 3:
::    errorlevel >= 3
::    errorlevel >= 1
::    يساوي 3 بالظبط`
        },

        {
          cmd: "مشروع — for /f: اقرا ملف الخطوات",
          ref: [{ t: "Microsoft Learn: for", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/for" }, { t: "Microsoft Learn: set", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/set_1" }],
          title: "tokens و delims و eol، وناتج أمر كمان",
          learn: R`تقرا ملف مقسوم بفاصل وتاخد منه عمودين، وتقرا ناتج أمر كمان.`,
          out: R`الخطوات بقت في ملف نص، فتضيف خطوة من غير ما تلمس السكربت.`,
          use: {
            prog: R`فصل البيانات عن الكود: الخطوات في ملف، والمحرّك في السكربت. نفس اللي عملناه في مشاريع PowerShell.`,
            work: R`زميلك يقدر يضيف خطوة في [[steps.txt]] من غير ما يفهم batch.`,
            cs: R`[[for /f]] هو مُحلّل نصوص بسيط: فواصل، ورموز، وتجاهل للتعليقات. نفس الأجزاء اللي في أي parser.`,
          },
          desc: R`الخطوات مكتوبة في السكربت نفسه؟ يبقى كل إضافة تعديل في كود. الأحسن إنها تبقى في ملف:

~~~text steps.txt
# الاسم | الأمر
check|where git
ver|cmd /c ver
fail|cmd /c exit 3
~~~

و [[for /f]] هي اللي بتقراه. وخياراتها أربعة بتحل كل حاجة هنا:

[[usebackq]] بتغيّر معنى علامات التنصيص: من غيرها، النص بين [[" "]] بيتعامل كـ**نص** مش كاسم ملف. ومعاها، [["ملف"]] = ملف، و [[$__btأمر$__bt]] = شغّل الأمر واقرا ناتجه. وانت محتاجها لأن مسارك فيه مسافات.

[[eol=#]] بتتجاهل السطر اللي بيبدأ بـ [[#]]. ودي بتدّيك تعليقات في ملف البيانات مجانًا.

[[delims=|]] الفاصل بين الأعمدة. الافتراضي مسافة و tab.

[[tokens=1,*]] العمود الأول في المتغير الأول، و**باقي السطر كله** في اللي بعده. و [[*]] مهمة هنا لأن الأمر نفسه ممكن يكون فيه [[|]].

وبعدين الحروف: جوه ملف [[.bat]] بتكتب [[%%a]] بعلامتين. ولو بتجرّب نفس السطر في الترمنال مباشرة، بتكتب [[%a]] بواحدة. ده الفرق اللي بيخلي السطر اللي نسخته من النت ميشتغلش.

والمتغير اللي بعده بياخد الحرف اللي بعده: [[%%a]] يبقى [[%%b]].`,
          example: R`@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion
set "STEPS=%~dp0steps.txt"
cd /d "%~dp0"

echo   الخطوات:
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("%STEPS%") do (
    echo     - %%a
)

echo.
echo   ندوّر على خطوة اسمها "ver":
set "CMD="
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("%STEPS%") do (
    if /i "%%a"=="ver" set "CMD=%%b"
)
if not defined CMD (echo     مش موجودة) else (echo     أمرها: !CMD!)

echo.
echo   ومن ناتج أمر:
for /f "usebackq delims=" %%g in ($__btwhere git$__bt) do echo     git في %%g`,
          lines: [
            "بيمنع CMD إنه يطبع كل سطر قبل ما ينفّذه، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "بيحوّل النافذة لـ UTF-8 عشان أي كلام عربي في [[steps.txt]] أو في رسايل السكربت يتقري صح، و [[>nul]] بيخفي رسالة [[Active code page: 65001]].",
            "[[setlocal]] بيخلي المتغيرات (زي CMD و STEPS) تتمسح لما السكربت يخلص، و [[enabledelayedexpansion]] بيشغّل [[!CMD!]] اللي تحت.",
            "المسار الكامل لملف الخطوات، محسوب **قبل** [[cd]] (فخ [[%~dp0]] بعد [[cd]] في درس ١): [[%~dp0]] فولدر السكربت وبيخلص بـ [[\\]]، وبعده اسم الملف. الكامل أأمن من [[steps.txt]] لوحده.",
            "بيدخل فولدر السكربت (درس ١) عشان أي مسار نسبي يتحسب من عنده مهما اتشغّل منين. [[/d]] بتغيّر الدرايف كمان.",
            "عنوان قبل لستة أسامي الخطوات.",
            "بيقرا [[steps.txt]] سطر سطر. [[usebackq]] بتخلي [[\"%STEPS%\"]] بين تنصيص تتعامل كملف (لازم التنصيص لأن المسار ممكن يبقى فيه مسافات). [[eol=#]] بيعدّي أي سطر أوله [[#]]، و [[delims=|]] بيقطّع عند [[|]]، و [[tokens=1,*]] الجزء الأول في [[%%a]] وباقي السطر كله في [[%%b]].",
            "بيطبع اسم الخطوة بس (العمود الأول). [[%%a]] بعلامتين جوه ملف [[.bat]]، وفي الترمنال بإيدك بتبقى [[%a]] بعلامة واحدة.",
            "قفلة بلوك الـ [[do]] بتاع اللوب.",
            "[[echo.]] بنقطة لازقة بيطبع سطر فاضي يفصل اللستة عن التجربة اللي بعدها.",
            "عنوان التجربة التانية: ندوّر على خطوة بالاسم ونجيب أمرها.",
            "بيمسح CMD قبل البحث. لو مسحناهوش وكان متعرّف من قبل، [[if not defined]] تحت ممكن تقول «لقيتها» بقيمة قديمة. التنصيص حوالين [[CMD=]] بيضمن إنه يتمسح من غير مسافة تفضل فيه.",
            "نفس اللوب ونفس الخيارات، بيقرا الملف من الأول تاني.",
            "لو اسم الخطوة [[ver]] (من غير فرق كابيتال وسمول بسبب [[/i]])، احفظ أمرها في CMD. [[%%b]] باقي السطر بعد أول [[|]]، يعني الأمر كامل حتى لو فيه مسافات زي [[cmd /c ver]].",
            "قفلة البلوك.",
            "[[if not defined CMD]] بيسأل «المتغير ده مالوش قيمة؟» واسمه بيتكتب من غير [[%]]. ده أأمن من مقارنة نص فاضي لأن الأمر نفسه ممكن يبقى فيه تنصيص يبوّظ المقارنة. ولو لقيناها بنطبع الأمر بـ [[!CMD!]] عشان قيمته بتتقري وقت التنفيذ.",
            "سطر فاضي يفصل التجربة اللي فاتت عن اللي جاية.",
            "عنوان التجربة التالتة: نفس [[for /f]] بس على ناتج أمر بدل ملف.",
            "الـ backticks مع [[usebackq]] معناها «شغّل [[where git]] واقرا اللي طبعه سطر سطر». و [[delims=]] فاضية بتاخد السطر كله من غير تقطيع، عشان المسار ممكن يبقى فيه مسافات زي [[Program Files]]. لو git متسطب في أكتر من مكان هيطبع سطر لكل واحد."
          ],
          try: R`زوّد سطر جديد في [[steps.txt]] وشغّل. وبعدين شيل [[eol=#]] وشوف سطر التعليق بيعمل إيه. وبعدين شيل [[tokens=1,*]] وخليها [[tokens=1,2]] وجرّب أمر فيه [[|]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[steps.txt]] فيه سطر [[|echo no name]] (الاسم فاضي). [[tokens=1,* delims=|]] هيحط إيه في [[%%a]] وإيه في [[%%b]]؟`, done: R`اتطبع [[name=[echo no name] cmd=[]]]: الـ delimiter اللي في أول السطر اتشال، فالأمر بقى هو «الاسم» والأمر فاضي. يعني الملف لازم يتفحص (مثلًا [[if "%%b"=="" echo bad line]]) بدل ما تثق فيه.`, sol: R`~~~text steps.txt
|echo no name
ver|ver
~~~

~~~batch d1.bat
@echo off
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("steps.txt") do echo name=[%%a] cmd=[%%b]
~~~

~~~text الناتج (اتشغّل فعلًا)
name=[echo no name] cmd=[]
name=[ver] cmd=[ver]
~~~

[[for /f]] بيعتبر الـ delimiters اللي في أول السطر مش موجودة، فـ [[|echo no name]] بقى كأنه [[echo no name]]: أول token (الاسم) = الأمر كله، والتاني فاضي. فلو اعتمدت على الملف من غير فحص، هتنادي خطوة اسمها «echo no name» ومن غير أمر. الحل: افحص [[%%b]] فاضي ولا لأ، أو افحص أول حرف في السطر زي مشروع «مشغّل مهام متين».` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[for /f "eol=# tokens=1,* delims=|" %%a in ("%~dp0run dir\steps.txt") do echo %%a]] (من غير [[usebackq]]). شغّله.`, done: R`طبع سطر واحد: المسار نفسه ([[name=[C:\...\run dir\steps.txt]]]) مش الخطوات، لأن من غير [[usebackq]] الكلام اللي بين تنصيص عادي بيتعامل كنص مش كملف. بـ [[usebackq]] طلعت الخطوات.`, sol: R`~~~batch run dir\l3d2.bat
@echo off
for /f "eol=# tokens=1,* delims=|" %%a in ("%~dp0steps.txt") do echo name=[%%a]
echo --- with usebackq
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("%~dp0steps.txt") do echo name=[%%a]
~~~

~~~text الناتج (اتشغّل فعلًا)
> call "run dir\l3d2.bat"
name=[C:\scratch\u17\run dir\steps.txt]
--- with usebackq
name=[ver]
name=[hello]
~~~

- من غير [[usebackq]]: النص بين التنصيص [["..."]] هو **النص نفسه** اللي بيتقسّم، فطلع المسار. ومفيش أي رسالة غلط.
- مع [[usebackq]]: التنصيص العادي بقى «اسم ملف»، والنص بيتكتب بين [['...']] والأوامر بين علامات الـ backtick.
- وفي مسار فيه مسافة ([[run dir]]) لازم التنصيص، فلازم [[usebackq]].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** خطوة أمرها [[echo a & echo b]]. خزّنها في [[CMD]] وشغّلها مرة بـ [[!CMD!]] ومرة بـ [[call %CMD%]] بره اللوب.`, done: R`[[!CMD!]] طبع [[a & echo b]] سطر واحد: الـ [[&]] اتفكت بعد ما CMD قسّم الأوامر فبقت كلام. و [[call %CMD%]] طبع [[a]] وتحتها [[b]]: اتنفذوا أمرين. فأي خطوة فيها [[&]] أو [[|]] لازم تتشغّل بـ [[call]] أو [[cmd /c "..."]].`, sol: R`~~~batch d3.bat
@echo off
setlocal enabledelayedexpansion
set "CMD=echo a & echo b"
echo --- !CMD!
!CMD!
echo --- call %%CMD%%
call %CMD%
~~~

~~~text الناتج (اتشغّل فعلًا)
--- echo a & echo b
a & echo b
--- call %CMD%
a
b
~~~

- cmd بيقسّم السطر على [[&]] **قبل** ما يفك [[!CMD!]]. فلما اتفك، الـ [[&]] بقى مجرد حرف، والأمر كله [[echo]] واحدة طبعت الكلام.
- [[call %CMD%]]: [[%CMD%]] بيتفك الأول، وبعدين السطر بيتقسّم، فاتنفذوا أمرين.
- المسافة بعد [[a]] في السطر التاني جاية من المسافة اللي قبل [[&]].` },
            { lvl: 'تحدي', t: R`**ابني:** [[:all]] بيلف على الخطوات، ويشغّل كل واحدة بـ [[call %%b >nul 2>&1]]، ويطبع [[[ok] اسم]] أو [[[FAIL كود] اسم]]، ويقف عند أول فشل، ويخرج بـ [[1]] لو فيه فشل. ملف التجربة: [[ver|cmd /c ver]] و [[hello|echo hello from step]] و [[fail|cmd /c exit 3]].`, done: R`طبع [[[ok] ver]] و [[[ok] hello]] و [[[FAIL 3] fail]] وكود الخروج [[1]]. ولو حطيت خطوة بعد fail مبتتشغّلش. والوقف اتعمل بمتغير [[FAILED]] لأن مفيش [[break]] في for.`, sol: R`~~~text steps4.txt
ver|cmd /c ver
hello|echo hello from step
fail|cmd /c exit 3
after|echo should not run
~~~

~~~batch d4.bat
@echo off
setlocal enabledelayedexpansion
set "FAILED="
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("steps4.txt") do (
    if not defined FAILED (
        call %%b >nul 2>&1
        if errorlevel 1 (echo [FAIL !errorlevel!] %%a& set "FAILED=%%a") else (echo [ok] %%a)
    )
)
if defined FAILED exit /b 1
exit /b 0
~~~

~~~text الناتج (اتشغّل فعلًا)
> d4.bat & echo exit=%errorlevel%
[ok] ver
[ok] hello
[FAIL 3] fail
exit=1
~~~

- مفيش [[break]] في [[for]]، فاللوب بيلف على كل السطور، بس [[if not defined FAILED]] بيمنع أي خطوة بعد أول فشل: [[after]] مااتطبعتش.
- [[if defined]] بيتقرا وقت التنفيذ، فمش محتاج [[!]].
- [[!errorlevel!]] جوه البلوك جاب [[3]] الحقيقي.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** [[steps2.txt]] فيه ٥ سطور منهم سطر فاضي. عدّهم بـ [[find /c /v "" < steps2.txt]] وبلوب [[for /f "usebackq delims=" %%l]] بيزوّد عدّاد.`, done: R`[[find]] قال [[5]] واللوب قال [[4]]: [[for /f]] بيعدّي السطور الفاضية من غير ما يقولك (درس «for /f بياكل سطور»). فلو بتحسب «خطوة رقم كام» من اللوب، أرقام السطور هتبعد عن الملف.`, sol: R`~~~text steps2.txt
a|echo 1
b|echo 2

c|echo 3
d|echo 4
~~~

~~~batch d5.bat
@echo off
find /c /v "" < steps2.txt
set n=0
for /f "usebackq delims=" %%l in ("steps2.txt") do set /a n+=1
echo for /f: %n%
~~~

~~~text الناتج (اتشغّل فعلًا)
5
for /f: 4
~~~

[[find /c /v ""]] بيعد كل السطور اللي «مفيهاش النص الفاضي». مفيش سطر كده، فبيعدّهم كلهم، حتى الفاضي. [[for /f]] بيعدّي السطر الفاضي من غير ما يقول. فلو عايز رقم السطر الحقيقي في الملف (عشان رسالة «سطر ٤ بايظ») استخدم [[findstr /n "^"]] اللي بيحط الرقم قبل كل سطر، وده اللي مشروع «مشغّل مهام متين» عمله.` },
          ],
          flag: "script",
          deep: {
            why: R`الخطوات بيانات مش كود. ولما تبقى في ملف، أي حد يقدر يضيف خطوة، وتقدر يكون عندك ملف خطوات مختلف لكل بيئة.`,
            how: R`[[for /f]] بتقرا سطر سطر وبتقسّم كل سطر على [[delims]]، وبتدّيك الرموز اللي طلبتها في [[tokens]].

[[tokens=1,*]] شكل خاص: [[1]] أول رمز، و [[*]] **باقي السطر خام** من غير تقسيم. وده اللي بيخلي أمر فيه [[|]] أو مسافات يوصل كامل. لو كتبت [[tokens=1,2]]، الأمر هيتقطع عند أول [[|]] تاني.

[[usebackq]] بتبدّل معنى المحدِّدات:

| من غير usebackq | مع usebackq |
|---|---|
| [['أمر']] (single quotes: شغّل الأمر واقرا ناتجه) | [[$__btأمر$__bt]] (backticks: نفس الحكاية) |
| [["نص حرفي"]] (التنصيص العادي: الكلام نفسه مش ملف) | [["اسم ملف"]] (التنصيص العادي بقى اسم ملف، ينفع فيه مسافات) |
| [[اسم_ملف]] (من غير تنصيص: ملف، ومينفعش فيه مسافة) | [[اسم_ملف]] (زي ما هو: ملف من غير مسافات) |

وانت محتاجها هنا عشان مسارك ممكن يكون فيه مسافات، فلازم يتكتب بين [[" "]].

[[eol=c]] بتتجاهل أي سطر أول حرف فيه [[c]]. الافتراضي [[;]]. والفخ: ده أول حرف في **السطر**، مش في أي مكان — فسطر فيه [[#]] في النص عادي بيعدّي.

والمتغيرات بتتاخد بالترتيب الأبجدي من اللي حددته: [[%%a]] فالتاني [[%%b]] فالتالت [[%%c]]. وبتفرق بين الكبير والصغير: [[%%a]] غير [[%%A]].

ولو السطر فاضي، [[for /f]] بتتخطاه. ولو عايز تعد السطور بما فيها الفاضية، محتاج [[find /c]] أو [[findstr]].

وفي القراية من أمر، [[for /f ... in ($__btcmd$__bt)]] بتشغّل الأمر في [[cmd /c]] جديد وبتقرا الـ stdout بتاعه بس. لو عايز الأخطاء كمان: [[$__btcmd 2^>^&1$__bt]] — بالـ [[^]] عشان [[>]] و [[&]] متتفسرش دلوقتي.`,
            when: R`أي سكربت بيقرا ملف إعدادات، أو بياخد ناتج أمر ويفككه.`,
            mistakes: R`تنسى علامة النسبة التانية ([[%a]] بدل [[%%a]]) جوه ملف. أو تنسى [[usebackq]] فالمسار اللي بين [[" "]] يتعامل كنص حرفي. أو تستخدم [[tokens=1,2]] مع أمر فيه فواصل فيتقطع. أو تفتكر إن [[eol]] بتتجاهل التعليق في أي مكان في السطر.`
          },
          teach: R`## الخطوات بيانات، مش كود

~~~text steps.txt
# الاسم | الأمر
check|where git
ver|cmd /c ver
fail|cmd /c exit 3
after|echo وصلت هنا
~~~

عمود للاسم، وعمود للأمر، وسطر تعليق بيبدأ بـ [[#]].

---

## ١. السطر اللي بيقرا الملف

~~~bat
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("%STEPS%") do (
    echo     - %%a
)
~~~

~~~text الناتج (اتشغّل فعلًا · ويندوز 11)
  الخطوات في C:\Users\...\bat\steps.txt:
    - check
    - ver
    - fail
    - after
~~~

سطر التعليق اختفى لوحده بسبب [[eol=#]].

---

## ٢. الأربع خيارات

| الخيار | بيعمل إيه |
|---|---|
| [[usebackq]] | [["..."]] تبقى **اسم ملف**، و [[$__bt...$__bt]] تبقى **أمر** |
| [[eol=#]] | تجاهل السطر اللي **أوله** [[#]] |
| [[delims=\|]] | الفاصل بين الأعمدة (الافتراضي مسافة و tab) |
| [[tokens=1,*]] | الأول، و**باقي السطر خام** |

---

## ٣. ليه [[tokens=1,*]] مش [[tokens=1,2]]؟

~~~text سطر فيه الفاصل مرتين
build|cmd /c npm run build ^| tee build.log
~~~

| | بتدّي |
|---|---|
| [[tokens=1,2]] | [[%%b]] = [[cmd /c npm run build ]] — **اتقطع** |
| [[tokens=1,*]] | [[%%b]] = السطر كله بعد أول فاصل |

[[*]] معناها «الباقي خام، متقسّمهوش». وده اللي عايزينه لأن الأمر نفسه ممكن يكون فيه فواصل.

---

## ٤. [[usebackq]] بتبدّل المعاني

| من غيرها | معاها |
|---|---|
| [['أمر']] بين single quotes يعني شغّل الأمر | [[$__btأمر$__bt]] بين backticks يعني شغّل الأمر |
| [["نص حرفي"]] بين تنصيص عادي يعني الكلام نفسه | [["اسم ملف"]] بين تنصيص عادي يعني ملف اقراه |

وانت محتاجها عشان مسارك فيه مسافات، فلازم يتكتب بين [[" "]]. من غير [[usebackq]]، cmd هيقرا المسار **كنص** ويقسّمه بدل ما يفتح الملف.

---

## ٥. [[%%a]] ولا [[%a]]؟

| المكان | الصيغة |
|---|---|
| جوه ملف [[.bat]] | [[%%a]] بعلامتين نسبة، لأن CMD بيشيل واحدة وهو بيقرا الملف |
| في الترمنال مباشرة | [[%a]] بعلامة واحدة، ولو كتبت [[%%a]] هيطلع error |

ده سبب إن السطر اللي بتنسخه من النت مش بيشتغل: اتكتب لمكان والتاني مختلف.

والمتغير اللي بعده بياخد الحرف اللي بعده: [[%%a]] فـ [[%%b]] فـ [[%%c]]. وبيفرق بين الكبير والصغير.

---

## ٦. ندوّر على خطوة

~~~bat
set "CMD="
for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("%STEPS%") do (
    if /i "%%a"=="ver" set "CMD=%%b"
)
if not defined CMD (echo مش موجودة) else (echo أمرها: !CMD!)
~~~

[[if not defined]] بتفحص المتغير نفسه، من غير علامات نسبة. وأأمن من مقارنة نص فاضي، لأنها مبتتأثرش بالمسافات ولا بعلامات التنصيص.

---

## ٧. ومن ناتج أمر

~~~bat
for /f "usebackq delims=" %%g in ($__btwhere git$__bt) do echo     git في %%g
~~~

~~~text الناتج (اتشغّل فعلًا)
    git في C:\Program Files\Git\cmd\git.exe
~~~

[[delims=]] **فاضية** معناها «متقسّمش، خد السطر كله». مفيدة مع المسارات اللي فيها مسافات.

> ولو عايز الأخطاء كمان: [[$__btcmd 2^>^&1$__bt]] — بالـ [[^]] عشان [[>]] و [[&]] متتفسرش دلوقتي.

---

## الخلاصة

- [[usebackq]] عشان [["ملف"]] و [[$__btأمر$__bt]].
- [[eol=#]] بتدّيك تعليقات مجانًا — بس **أول الس��ر** بس.
- [[tokens=1,*]] عشان الأمر ميتقطعش.
- [[delims=]] فاضية = السطر كله.
- [[%%a]] في الملف، [[%a]] في الترمنال.
- [[if not defined]] أأمن من مقارنة نص فاضي.`,
          sol: R`قراية الملف وقراية ناتج أمر، بناتجهم الحقيقي.`,
          solCode: R`for /f "usebackq eol=# tokens=1,* delims=|" %%a in ("%STEPS%") do echo     - %%a
for /f "usebackq delims=" %%g in ($__btwhere git$__bt) do echo     git في %%g

:: الناتج (اتشغّل فعلًا على ويندوز 11):
::     - check
::     - ver
::     - fail
::     - after
::     git في C:\Program Files\Git\cmd\git.exe
::
:: سطر التعليق (# الاسم | الأمر) اختفى لوحده بسبب eol=#`
        },

        {
          cmd: "مشروع — إمتى تسيب batch",
          ref: [{ t: "Microsoft Learn: powershell", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/powershell" }, { t: "Microsoft Learn: for", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/for" }],
          title: "جرّب تقرا JSON بـ batch، وبعدين ناديها",
          learn: R`تعرف حدود batch بالتجربة، وتنادي PowerShell وترجّع منها قيمة وكود خروج.`,
          out: R`أداتك تفضل [[.bat]] بيتداس عليه، والشغل الصعب بيروح للمكان المناسب.`,
          use: {
            prog: R`اختيار الأداة المناسبة لكل جزء بدل ما تجبر واحدة تعمل كل حاجة. والـ [[.bat]] هنا بقى **واجهة**، والمنطق في مكان تاني.`,
            net: R`على سيرفر، [[.bat]] بيشتغل في أماكن PowerShell مقفول فيها. فبتسيب القشرة batch والمنطق PowerShell، وبتشغّل اللي ينفع حسب الموقف.`,
            cs: R`الفصل بين الواجهة والتنفيذ: نفس الدرس من مشروع PowerShell الأول، بس هنا الحدود بين **لغتين**.`,
          },
          desc: R`batch بيعمل حاجات كتير. وفيه حاجات بيحاول فيها وبيطلّع نتيجة **غلط من غير ما يزعق** — ودي أخطر من إنه يفشل.

خد مثال حقيقي: اقرا رقم النسخة من [[package.json]].

في batch هتعمل [[findstr]] بعدها [[for /f]] بفواصل. وهتاخد حاجة. والمشكلة إن الحاجة دي ممكن تكون غلط، لأن [[for /f]] بيقسّم على **أول** فاصل، والـ JSON فيه نقط وفواصل في كل مكان.

وفي PowerShell سطر واحد: [[(Get-Content pkg.json -Raw | ConvertFrom-Json).version]].

فالقاعدة العملية: خلي [[.bat]] هو **الواجهة** (الدوسة مرتين، والـ arguments، والقايمة)، وسيب الشغل اللي محتاج بيانات حقيقية لـ PowerShell.

والربط بينهم حاجتين:

**القيمة** بترجع عن طريق الـ stdout، وبتمسكها بـ [[for /f ... in ($__btpowershell ...$__bt)]].
**النجاح** بيرجع في [[errorlevel]] زي أي برنامج.

وفي النداء: [[-NoProfile]] عشان السرعة وعشان بروفايل اليوزر ميأثرش، و [[-Command]] لأمر قصير، و [[-File]] لسكربت. ولاحظ إن [[powershell]] هي نسخة 5.1 اللي جاية مع ويندوز، و [[pwsh]] هي نسخة 7 لو متسطبة — و [[.bat]] بتشتغل حتى لو ولا واحدة فيهم مظبوطة لـ RemoteSigned.`,
          example: R`@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion
cd /d "%~dp0"

echo === batch لوحده: يقرا JSON؟ ===
for /f "usebackq tokens=2 delims=:," %%v in ($__btfindstr /c:"version" pkg.json$__bt) do set "RAW=%%v"
echo    اللي طلع: !RAW!

echo.
echo === بنسيبها لـ PowerShell ===
for /f "usebackq delims=" %%v in ($__btpowershell -NoProfile -Command "(Get-Content pkg.json -Raw | ConvertFrom-Json).version"$__bt) do set "VER=%%v"
echo    النسخة: !VER!

echo.
echo === وكود الخروج بيرجع لـ batch ===
powershell -NoProfile -Command "exit 4"
echo    errorlevel = !errorlevel!

powershell -NoProfile -Command "if (-not (Test-Path 'pkg.json')) { exit 1 }; exit 0"
if errorlevel 1 (echo    الملف ناقص) else (echo    الملف موجود)`,
          lines: [
            "بيمنع CMD إنه يطبع كل سطر قبل ما ينفّذه، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "بيحوّل النافذة لـ UTF-8 عشان العناوين العربي تطلع مقرية، و [[>nul]] بيخفي رسالة [[Active code page: 65001]].",
            "[[setlocal]] بيخلي RAW و VER يتمسحوا لما السكربت يخلص، و [[enabledelayedexpansion]] بيشغّل [[!RAW!]] و [[!VER!]] و [[!errorlevel!]] اللي تحت.",
            "بيدخل فولدر السكربت عشان [[pkg.json]] يتلاقى جنبه مهما اتشغّل منين. [[/d]] بتغيّر الدرايف كمان، والتنصيص عشان المسافات.",
            "عنوان التجربة الأولى: هل batch لوحده يقدر يطلّع قيمة من JSON؟",
            "المحاولة: [[findstr /c:\"version\"]] بيطبع كل سطر فيه كلمة [[version]]، و [[for /f]] بيقطّعه عند [[:]] و [[,]] وياخد الجزء التاني. المشكلة إن الـ JSON كله سطر واحد، فالجزء التاني بيطلع [[\"my-app\"]] قيمة [[name]] مش [[version]].",
            "بيطبع [[\"my-app\"]] بدل [[2.4.1]] ومن غير أي error أو تحذير. ده الخطر: batch مبيفهمش JSON، بيقطّع نص بس، فأي تغيير في ترتيب المفاتيح أو المسافات بيدّي نتيجة غلط في صمت.",
            "سطر فاضي يفصل المحاولة الغلط عن الصح.",
            "عنوان التجربة التانية: نسيب قراية الـ JSON لـ PowerShell.",
            "[[ConvertFrom-Json]] بيفهم الـ JSON فعلًا وبيرجّع [[.version]] مهما كان ترتيب المفاتيح أو شكل الملف، و [[-Raw]] بيقرا الملف كله كنص واحد. [[-NoProfile]] بيسرّع التشغيل وبيمنع أي طباعة زيادة من الـ profile، و [[for /f]] بيقرا اللي PowerShell طبعه ويحطه في VER.",
            "بيطبع [[2.4.1]]: النسخة الصح. ده الأسلوب: batch يشغّل، و PowerShell يعمل الشغل الصعب ويرجّع النتيجة على الشاشة.",
            "سطر فاضي قبل التجربة الأخيرة.",
            "عنوان التجربة التالتة: النتيجة ممكن ترجع كـ exit code مش بس كنص.",
            "[[exit 4]] جوه PowerShell بيخرج برقم [[4]]، والرقم ده بيوصل لـ batch زي أي برنامج. مفيد لما عايز «نجح ولا فشل» بس من غير ما تقرا ناتج.",
            "بيطبع [[errorlevel = 4]]. [[!errorlevel!]] بيجيب الرقم بعد ما PowerShell خلص فعلًا، و [[%errorlevel%]] كانت هتشتغل هنا كمان لأن السطر بره أي بلوك.",
            "فحص حقيقي: [[Test-Path]] بيقول الملف موجود ولا لأ، ولو مش موجود يخرج بـ [[1]]، غير كده [[0]]. التنصيص الـ single جوه الأمر عشان التنصيص العادي هو اللي ماسك الأمر كله.",
            "batch بيتصرّف على الرقم: [[if errorlevel 1]] يعني «١ أو أكتر» فالملف ناقص، وإلا موجود. و [[) else (]] لازم في نفس السطر عشان الـ if متخلصش قبل الـ else."
          ],
          try: R`اعمل [[pkg.json]] فيه [[{"name":"my-app","version":"2.4.1"}]] وشغّل الملف. قارن سطر [[اللي طلع]] بسطر [[النسخة]]. وبعدين غيّر ترتيب المفاتيح في الـ JSON وشغّل تاني وشوف الفرق.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** نفس [[pkg.json]] بس متنسّق على كذا سطر ([[  "version": "2.4.1",]] في سطر لوحده). محاولة batch بـ [[tokens=2 delims=:,]] هتطلّع إيه بالظبط؟`, done: R`طلّعت [[raw=[ "2.4.1"]]] بمسافة في الأول وعلامات التنصيص: المرة دي «قربت» بس لسه محتاجة تنضيف، ولو اتغيّر التنسيق تاني هتبوظ. PowerShell طلّع [[2.4.1]] في الحالتين.`, sol: R`~~~text pkg.json
{
  "name": "my-app",
  "version": "2.4.1",
  "private": true
}
~~~

~~~batch d1.bat
@echo off
setlocal enabledelayedexpansion
for /f "usebackq tokens=2 delims=:," %%v in ($__btfindstr /c:"version" pkg.json$__bt) do set "RAW=%%v"
echo raw=[!RAW!]
for /f "usebackq delims=" %%v in ($__btpowershell -NoProfile -Command "(Get-Content pkg.json -Raw | ConvertFrom-Json).version"$__bt) do echo ps=[%%v]
~~~

~~~text الناتج (اتشغّل فعلًا)
raw=[ "2.4.1"]
ps=[2.4.1]
~~~

- [[findstr]] جاب السطر [[  "version": "2.4.1",]]، و [[delims=:,]] قسمه عند [[:]] و [[,]]: التاني هو [[ "2.4.1"]] بالمسافة والتنصيص.
- يعني لسه محتاج تشيل المسافة والتنصيص، ولو الملف اتكتب في سطر واحد هيتكسر (التمرين ٤ فيه التجربة دي).
- [[ConvertFrom-Json]] بيفهم JSON نفسه، فمش فارق معاه التنسيق.` },
            { lvl: 'تطبيق', t: R`**ابني:** نداء PowerShell **واحد** يرجّع الاسم والنسخة مع بعض كسطور [[NAME=...]] و [[VER=...]]، و batch يقراهم بـ [[for /f "tokens=1,2 delims=="]] و [[set "%%a=%%b"]].`, done: R`[[echo %NAME% %VER%]] طبع [[my-app 2.4.1]] بنداء واحد بس. ولو الملف مش موجود ([[-ErrorAction Stop]]) PowerShell رجّع [[1]] والسكربت قال كده بدل ما يكمّل بقيم فاضية.`, sol: R`~~~batch d2.bat
@echo off
setlocal
set "F=%~1"
if not defined F set "F=pkg.json"
for /f "tokens=1,2 delims==" %%a in ('powershell -NoProfile -Command "$j = Get-Content '%F%' -Raw -ErrorAction Stop | ConvertFrom-Json; 'NAME=' + $j.name; 'VER=' + $j.version" 2^>nul') do set "%%a=%%b"
if not defined VER (echo could not read %F%& exit /b 1)
echo %NAME% %VER%
~~~

~~~text الناتج (اتشغّل فعلًا)
> d2.bat & echo exit=%errorlevel%
my-app 2.4.1
exit=0
> d2.bat nope.json & echo exit=%errorlevel%
could not read nope.json
exit=1
> powershell -NoProfile -Command "$j = Get-Content 'nope.json' -Raw -ErrorAction Stop" 2>nul & echo ps-exit=%errorlevel%
ps-exit=1
~~~

- PowerShell بيطبع سطرين [[NAME=my-app]] و [[VER=2.4.1]]، و [[tokens=1,2 delims==]] بيقسم كل سطر عند [[=]]، و [[set "%%a=%%b"]] بيعمل متغير **اسمه** جاي من الملف.
- [[2^>nul]] جوه الأمر بيخفي رسالة الغلط الحمرا. الـ [[^]] لازمة لأن [[>]] جوه [[for /f]] لازم تتهرب.
- [[-ErrorAction Stop]] بيخلي الغلط يوقف الأمر و PowerShell يخرج بـ [[1]]. والسكربت بيفحص [[if not defined VER]] فبيقول المشكلة بدل ما يطبع اسم ونسخة فاضيين.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** اطبع [[%time%]] قبل وبعد لوب بيستدعي [[powershell -NoProfile -Command "..."]] ١٠ مرات عشان يقرا النسخة.`, done: R`على جهاز التجربة العشر مرات خدوا حوالي ٥ ثواني، يعني حوالي نص ثانية للنداء الواحد. فنداء واحد بيرجّع كل اللي محتاجه أحسن من نداء جوه لوب، وأول ما الشغل كله يبقى محتاج PowerShell انقله ps1 كامل.`, sol: R`~~~batch d3.bat
@echo off
echo start %time%
for /l %%i in (1,1,10) do (
  for /f "usebackq delims=" %%v in ($__btpowershell -NoProfile -Command "(Get-Content pkg.json -Raw | ConvertFrom-Json).version"$__bt) do set "VER=%%v"
)
echo end   %time%
~~~

~~~text الناتج (اتشغّل فعلًا)
start  7:57:34.04
end    7:57:39.13
~~~

**تصحيح للمتوقّع:** ٥.١ ثانية للعشر نداءات، يعني حوالي **٠.٥ ثانية** للنداء الواحد على الجهاز ده (مش ٠.٣). كل نداء بيشغّل PowerShell من الأول: بيحمّل .NET، والـ modules، وبيقرا الملف، وبيقفل. وده نفس الرقم اللي طلع في درس «batch ولا PowerShell؟» في الوحدة اللي قبلها.

فالقاعدة: نداء واحد يرجّع كل اللي محتاجه (زي التمرين ٢)، مش نداء جوه لوب. ولو محتاج PowerShell في كل لفة، يبقى الشغل كله مكانه ملف [[.ps1]].` },
            { lvl: 'تحدي', t: R`**اشرحها:** اكتب لزميل ٥ علامات بتقول «سيب batch دلوقتي»، ولكل علامة مثال من دروس الوحدة دي اتجرّب فعلًا.`, done: R`الخمسة فيهم مثال حقيقي: JSON (اللي طلع [["my-app"]] بدل النسخة)، و [[!]] في أسامي الملفات ([[hello!.txt]] بقى [[hello.txt]] و [[copy]] قال [[The system cannot find the file specified.]])، و التواريخ ([[backup_ 9-05.zip]])، و السطور الفاضية اللي [[for /f]] بياكلها (٥ قصاد ٤)، و [[&]] جوه قيمة مخزّنة. وكل علامة بالبديل في PowerShell.`, sol: R`الخمس علامات، وكل واحدة جرّبتها:

**١. ملف JSON.** نفس [[pkg.json]] بس في سطر واحد:

~~~batch json.bat
@echo off
for /f "tokens=2 delims=:," %%v in (pkg.json) do echo version=[%%v]
~~~

~~~text الناتج
version=[ "my-app"]
~~~

جاب الاسم بدل النسخة، لأن التقسيم بيعد [[:]] و [[,]] من أول السطر. البديل: [[(Get-Content -Raw pkg.json | ConvertFrom-Json).version]] طلّع [[2.4.1]].

**٢. [[!]] في أسامي الملفات** مع [[enabledelayedexpansion]]:

~~~batch bang2.bat
@echo off
setlocal enabledelayedexpansion
for %%f in (files\*.txt) do copy "%%f" nul
~~~

~~~text الناتج
The system cannot find the file specified.
        1 file(s) copied.
~~~

الملف [[hello!.txt]] اتحوّل لـ [[hello.txt]] (الـ [[!]] اتشالت كأنها بداية متغير) فمااتلقاش. والأصعب إن [[echo !F!]] طبع [[files\hello.txt]] من غير ما يقول حاجة. البديل: [[Get-ChildItem files -Filter *.txt]] طلّع [[hello!.txt]] صح.

**٣. التواريخ والأوقات:**

~~~batch stamp.bat
@echo off
set "STAMP=%time:~0,2%-%time:~3,2%"
echo backup_%STAMP%.zip
set "STAMP=%STAMP: =0%"
echo backup_%STAMP%.zip
~~~

~~~text الناتج (الساعة ٨ الصبح)
backup_ 8-07.zip
backup_08-07.zip
~~~

قبل الساعة ١٠ [[%time%]] بيبدأ بمسافة، فاسم الملف فيه مسافة. والترقيع ([[%STAMP: =0%]]) شغّال هنا بس، وشكل [[%time%]] و [[%date%]] بيتغيّر مع إعدادات المنطقة. البديل: [[Get-Date -Format HH-mm]] طلّع [[09-05]] لوقت ٩:٠٥.

**٤. السطور الفاضية:** [[find]] عدّ ٥ و [[for /f]] عدّ ٤ في نفس الملف (تمرين ٥ في الدرس اللي فات). البديل: [[Get-Content steps2.txt]] بيرجّع كل السطور.

**٥. [[&]] جوه قيمة مخزّنة:** [[!CMD!]] طبع [[a & echo b]] كلام، و [[call %CMD%]] نفّذها أمرين (تمرين ٣ في الدرس اللي فات). البديل: في PowerShell الأمر بيبقى scriptblock أو array، والنص مبيتحوّلش لأوامر غير لو طلبت ده.

والقاعدة اللي بتجمعهم: batch بيحلل السطر **كنص** قبل ما ينفذه، فأي حاجة فيها رموز ([[!]] و [[&]] و [[:]] والمسافات) ممكن تتقري غلط. PowerShell بيتعامل مع كائنات، فالقيمة بتفضل قيمة.` },
          ],
          flag: "script",
          deep: {
            why: R`الأداة اللي بتطلّع نتيجة غلط من غير ما تزعق أسوأ من اللي بتفشل. ومعرفة حدود الأداة بتمنع فئة كاملة من الأخطاء دي.`,
            how: R`الاتصال بين batch و PowerShell عن طريق:

**stdout**: [[for /f "usebackq delims=" %%v in ($__btpowershell ...$__bt) do set "V=%%v"]]. و [[delims=]] فاضية عشان الناتج ميتقسّمش. ولو الناتج أكتر من سطر، الـ [[for]] هتلف عليهم كلهم — فآخر قيمة هي اللي هتفضل.

**كود الخروج**: [[exit N]] جوه الـ [[-Command]] بترجّع [[N]] لـ [[errorlevel]].

**ملف**: لو البيانات كبيرة أو فيها سطور، أسهل إن PowerShell تكتبها في ملف وbatch تقراه.

ونداء PowerShell تقيل: بيفتح عملية جديدة، وده بياخد جزء من الثانية. فمتناديهوش جوه لوب على مية عنصر — نادِه مرة وخليه يعمل اللوب بنفسه.

[[-NoProfile]] بتوفّر وقت التحميل وبتمنع بروفايل اليوزر من إنه يغيّر سلوك سكربتك (نفس درس مشروع ٤ في PowerShell).

وفرق مهم: [[powershell]] هي نسخة 5.1 المدمجة في ويندوز، و [[pwsh]] نسخة 7 ولازم تتسطّب. لو سكربتك هيشتغل على أجهزة مش متحكّم فيها، [[powershell]] أضمن.

وحاجة عملية: [[.bat]] بتعدّي من قيود الـ ExecutionPolicy. يعني لو [[.ps1]] مرفوض يشتغل على جهاز، [[.bat]] بينادي [[powershell -Command]] بيشتغل عادي. وده سبب حقيقي إن أدوات كتير بتتوزّع كـ [[.bat]] بيلفّ PowerShell.

وبالنسبة لحدود batch: مفيش مصفوفات حقيقية، ومفيش دوال بترجّع قيم (بترجّع في متغير أو في كود خروج)، ومفيش تعامل مع نصوص بجدية، والتعامل مع Unicode وجع حتى مع [[chcp 65001]].`,
            when: R`أي حاجة فيها JSON أو XML، أو حساب جدي، أو شبكة، أو تواريخ. وأي حاجة هتاخد أكتر من عشر سطور batch.`,
            mistakes: R`تفتكر إن [[findstr]] + [[for /f]] بتقرا JSON. أو تنادي PowerShell جوه لوب كبيرة فالسكربت يبقى بطيء جدًا. أو تنسى [[-NoProfile]]. أو تستخدم [[pwsh]] على جهاز مش متسطّب عليه.`
          },
          teach: R`## التجربة: اقرا النسخة من JSON

~~~text pkg.json
{"name":"my-app","version":"2.4.1","scripts":{"build":"tsc"}}
~~~

### محاولة batch

~~~bat
for /f "usebackq tokens=2 delims=:," %%v in ($__btfindstr /c:"version" pkg.json$__bt) do set "RAW=%%v"
echo    اللي طلع: !RAW!
~~~

~~~text الناتج (اتشغّل فعلًا · ويندوز 11)
   اللي طلع: "my-app"
~~~

**[[my-app]]؟** إحنا طالبين [[version]].

السبب: [[findstr]] جابت السطر كله (الـ JSON سطر واحد)، و [[for /f]] قسّمته على أول [[:]] و [[,]] وخدت الرمز التاني — اللي هو اسم التطبيق.

والأخطر إنها **مزعقتش**. أداتك هتكمّل بالقيمة الغلط دي.

### وPowerShell

~~~bat
for /f "usebackq delims=" %%v in ($__btpowershell -NoProfile -Command "(Get-Content pkg.json -Raw | ConvertFrom-Json).version"$__bt) do set "VER=%%v"
echo    النسخة: !VER!
~~~

~~~text الناتج (اتشغّل فعلًا)
   النسخة: 2.4.1
~~~

---

## ١. القاعدة

~~~text
.bat   =  الواجهة: الدوسة مرتين، والـ arguments، والقايمة
.ps1   =  الشغل اللي محتاج بيانات حقيقية
~~~

| سيبها لـ batch | سيبها لـ PowerShell |
|---|---|
| تشغيل أوامر بالترتيب | JSON و XML |
| فحص كود الخروج | حساب جدي أو تواريخ |
| قايمة بسيطة | شبكة و APIs |
| نسخ ومسح ملفات | أي نص محتاج تحليل |

---

## ٢. ترجّع قيمة إزاي

~~~bat stdout
for /f "usebackq delims=" %%v in ($__btpowershell -NoProfile -Command "..."$__bt) do set "V=%%v"
~~~

[[delims=]] فاضية عشان الناتج ميتقسّمش.

> لو الناتج أكتر من سطر، الـ [[for]] هتلف عليهم كلهم وآخر واحد هو اللي هيفضل. لو محتاج الكل، خلي PowerShell تكتبهم في ملف.

---

## ٣. وترجّع نجاح إزاي

~~~bat
powershell -NoProfile -Command "exit 4"
echo    errorlevel = !errorlevel!
~~~

~~~text الناتج (اتشغّل فعلًا)
   errorlevel = 4
~~~

~~~bat فحص حقيقي
powershell -NoProfile -Command "if (-not (Test-Path 'pkg.json')) { exit 1 }; exit 0"
if errorlevel 1 (echo الملف ناقص) else (echo الملف موجود)
~~~

~~~text الناتج (اتشغّل فعلًا)
   الملف موجود
~~~

---

## ٤. [[powershell]] ولا [[pwsh]]؟

| | إيه هي | متسطبة؟ |
|---|---|---|
| [[powershell]] | نسخة 5.1 | **جاية مع ويندوز** |
| [[pwsh]] | نسخة 7 | لازم تتسطّب |

لو سكربتك هيشتغل على أجهزة مش متحكّم فيها، [[powershell]] أضمن. ولو محتاج مميزات ٧، افحص الأول:

~~~bat
where pwsh >nul 2>&1 && (set "PS=pwsh") || (set "PS=powershell")
~~~

---

## ٥. ليه [[.bat]] أصلًا؟

~~~text
.ps1  →  ممكن يترفض بسبب ExecutionPolicy
.bat  →  بيشتغل دايمًا، وبينادي powershell -Command اللي بيشتغل برضه
~~~

ودي مش حيلة: دي السبب الحقيقي اللي بيخلي أدوات كتير تتوزّع كـ [[.bat]] بيلفّ PowerShell. اللي بيستخدمها بيدوس مرتين وخلاص.

---

## ٦. تفصيلة في الأداء

نداء PowerShell بيفتح **عملية جديدة**، وده بياخد جزء من الثانية.

~~~bat بطيء: مية عملية
for %%f in (*.json) do (
    powershell -NoProfile -Command "..."
)
~~~

~~~bat أسرع: عملية واحدة
powershell -NoProfile -Command "Get-ChildItem *.json | ForEach-Object { ... }"
~~~

نادِه **مرة** وخليه يعمل اللوب بنفسه.

---

## ٧. حدود batch بصراحة

- مفيش مصفوفات حقيقية.
- الدوال بترجّع في متغير أو في كود خروج بس.
- التعامل مع النصوص ضعيف.
- Unicode وجع حتى مع [[chcp 65001]].
- مفيش طريقة سهلة تستنى عمليات متوازية.

ومع ذلك: بيشتغل في كل مكان، ومن غير تسطيب، ومن غير أذونات. وده اللي خلاه عايش.

---

## الخلاصة

- جرّب الحد قبل ما تصدّقه — و [[my-app]] بدل [[2.4.1]] درس أقوى من أي كلام.
- [[.bat]] واجهة، و PowerShell منطق.
- القيمة من stdout بـ [[for /f "delims="]]، والنجاح من [[errorlevel]].
- [[-NoProfile]] دايمًا، ونادِه مرة مش في لوب.
- [[powershell]] أضمن من [[pwsh]] على أجهزة مش بتاعتك.`,
          sol: R`المقارنة اللي بتحسم الموضوع: نفس الملف، ونفس المطلوب، ونتيجتين. ومحاولة batch مزعقتش — طلّعت الاسم بدل النسخة وكمّلت.`,
          solCode: R`:: pkg.json = {"name":"my-app","version":"2.4.1","scripts":{"build":"tsc"}}

:: محاولة batch
for /f "usebackq tokens=2 delims=:," %%v in ($__btfindstr /c:"version" pkg.json$__bt) do set "RAW=%%v"
echo    اللي طلع: !RAW!

:: ونفسها بـ PowerShell
for /f "usebackq delims=" %%v in ($__btpowershell -NoProfile -Command "(Get-Content pkg.json -Raw | ConvertFrom-Json).version"$__bt) do set "VER=%%v"
echo    النسخة: !VER!

:: الناتج (اتشغّل فعلًا على ويندوز 11):
::    اللي طلع: "my-app"      <-- غلط، ومن غير أي تحذير
::    النسخة: 2.4.1           <-- صح
::
:: وكود الخروج بيرجع عادي:
::    errorlevel = 4`
        }
      ]
    }
]);
