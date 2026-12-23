// تكملة تاب cmd: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/cmd/01.js (شرح حقول الدرس في أوله)
MORE("cmd", [
    {
      t: "العمليات",
      pre: ["cmd/findstr", "cmd/| > >> 2>&1"],
      l: 2,
      n: "",
      time: R`حوالي نص ساعة`,
      goal: [R`تعرف إيه اللي شغال على الجهاز، وتقفل برنامج معلّق.`, R`تعرف مين ماسك بورت معين.`, R`تفتح برامج وملفات من CMD.`],
      use: { prog: R`«Port 3000 is already in use» — [[netstat -ano | findstr :3000]] وبعدين [[taskkill /pid]].`, work: R`برنامج معلّق على سيرفر من غير واجهة.` },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`مين ماسك البورت؟`, what: R`[[who-port.bat PORT]]: شغّل سيرفر على بورت (مثلًا [[python -m http.server 8000]])، والسكربت يلاقي سطر [[LISTENING]] بتاعه بالظبط ([[findstr /r /c:":%1 .*LISTENING"]]) ويطبع الـ PID واسم البرنامج من [[tasklist /fi "pid eq ..." /fo csv /nh]]. من درسين «netstat -ano» و «tasklist / taskkill».`, done: R`على بورت السيرفر بيطبع سطر زي [[port 8000  pid 8216  python.exe]]، وعلى بورت فاضي [[nobody listens on 4322]] بكود [[1]]، ومن غير بورت [[usage: who-port PORT]] بكود [[2]]. وسيرفر تاني على [[80001]] أو [[18000]] مبيظهرش.`, sol: R`**هتشوف إيه:** اسم البرنامج اللي ماسك أي بورت في ثانية.

[[python]] على جهاز التجربة هو اختصار الـ Store (مشروع «نسخ متضاربة» في وحدة قراءة وبحث)، فالسيرفر هنا node بنفس الفكرة:

~~~js srv.js
require('http').createServer((q, r) => r.end('ok')).listen(+process.argv[2] || 8000, () => console.log('listening'));
~~~

~~~bat who-port.bat
@echo off
rem who-port.bat PORT : who is LISTENING on this port (PID + program)
setlocal
if "%~1"=="" (echo usage: who-port PORT & exit /b 2)
set "FOUND="
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:":%~1 .*LISTENING"') do (
  set "FOUND=1"
  for /f "tokens=1 delims=," %%n in ('tasklist /fi "pid eq %%p" /fo csv /nh') do echo port %~1  pid %%p  %%~n
)
if not defined FOUND (echo nobody listens on %~1 & exit /b 1)
exit /b 0
~~~

~~~text الناتج: who-port.bat، ثم 4322، ثم 8000 (والسيرفر شغال)
usage: who-port PORT
nobody listens on 4322
port 8000  pid 17648  node.exe
port 8000  pid 17648  node.exe
~~~

بأكواد 2 و 1 و 0. والمسافة بعد البورت في [[":%~1 .*LISTENING"]] هي اللي بتمنع [[80001]] و [[18000]]: [[:8000]] جزء من [[:80001]] لكن [[:8000 ]] لأ، و [[18000]] قبلها رقم مش [[:]]. (اتأكدنا من نفس الفكرة على [[net.txt]] في تمرين netstat 1.)` },
        { lvl: 'صغير', t: R`زرار «افتح شغلي»`, what: R`[[open-work.bat]] بتدوس عليه الصبح: يفتح فولدر المشروع في Explorer بـ [[start "" "%~dp0"]]، وملف [[notes.txt]] بـ [[start "" notepad notes.txt]]، ولينك الـ dashboard في المتصفح، ونافذة CMD عنوانها [[DEV]] في فولدر المشروع بـ [[start "DEV" /d "%~dp0" cmd /k]]. من درس «start».`, done: R`دبل كليك واحد بيفتح الأربع حاجات، ونافذة السكربت نفسها بتقفل لوحدها (لأن [[start]] مبيستناش)، ولو المسار فيه مسافة ([[C:\my projects\shop]]) كله بيفتح برضه.`, sol: R`**هتشوف إيه:** دبل كليك واحد يفتح كل حاجة الشغل محتاجها.

~~~bat open-work.bat
@echo off
rem open-work.bat [/dry] : open everything I need in the morning
rem   /dry prints the start lines instead of running them
setlocal
set "RUN=start"
if /i "%~1"=="/dry" set "RUN=echo start"
cd /d "%~dp0"
if not exist notes.txt type nul > notes.txt
%RUN% "" "%~dp0"
%RUN% "" notepad "%~dp0notes.txt"
%RUN% "" "http://localhost:3000/dashboard"
%RUN% "DEV" /d "%~dp0" cmd /k
~~~

~~~text الناتج: open-work.bat /dry (من فولدر فيه مسافة)
start "" "C:\lab\my projects\shop\"
start "" notepad "C:\lab\my projects\shop\notes.txt"
start "" "http://localhost:3000/dashboard"
start "DEV" /d "C:\lab\my projects\shop\" cmd /k
~~~

ونفس الناتج لما شغّلته من فولدر تاني بالمسار الكامل، لأن [[%~dp0]] = فولدر السكربت مش الفولدر الحالي. **وضع [[/dry]]** بيطبع الأوامر بدل ما يشغّلها، فتراجع المسارات قبل ما يفتح أي حاجة. والتشغيل الحقيقي مجربتوش في الـ lab لأنه بيفتح ٤ نوافذ على الجهاز، وسلوك كل سطر مجرّب في دروس [[start]].

- [[""]] قبل كل حاجة: العنوان (تمرين start 2).
- كل مسار بين علامات تنصيص عشان [[my projects]].
- [[cmd /k]] بيسيب النافذة مفتوحة، و [[/c]] كان هيقفلها على طول.
- نافذة السكربت بتقفل لوحدها لأن [[start]] مبيستناش.` },
        { lvl: 'متوسط', t: R`اقفل السيرفر القديم بأمان`, what: R`[[kill-port.bat PORT]]: بيعرض الـ PID واسم البرنامج الأول، ويسألك [[choice /c yn]] قبل ما يقفل، ويقفل بـ [[/T /F]] بس الـ PIDs اللي في سطور [[LISTENING]] (ويتخطى [[0]] و [[4]])، وبعدها يتأكد إن البورت فضي. ومع [[/yes]] من غير سؤال للسكربتات. من دروس «netstat -ano» و «tasklist / taskkill».`, done: R`لو قلت [[n]] مبيقفلش حاجة ويخرج بكود [[1]]. لو [[y]] بيطبع [[SUCCESS: ...]] وبعدها [[port 8000 is free]]. وعلى بورت فاضي بيقول كده ومبيندهش [[taskkill]] خالص، ومستحيل يحاول يقفل PID صفر (جرّبه على عينة [[net.txt]] فيها [[TIME_WAIT 0]]).`, sol: R`**هتشوف إيه:** تقفل اللي ماسك البورت من غير ما تقفل حاجة غلط.

~~~bat kill-port.bat
@echo off
rem kill-port.bat PORT [/yes] [/dry] : kill whoever LISTENs on PORT, after asking
rem   /yes = no question (for scripts)   /dry = print what would be killed, kill nothing
rem   NETSRC=file = read netstat lines from a file (for testing)
setlocal enabledelayedexpansion
if "%~1"=="" (echo usage: kill-port PORT [/yes] [/dry] & exit /b 2)
set "PORT=%~1" & set "YES=" & set "DRY="
if /i "%~2"=="/yes" set "YES=1"
if /i "%~2"=="/dry" set "DRY=1"
if /i "%~3"=="/dry" set "DRY=1"
set "SRC=netstat -ano"
if defined NETSRC set "SRC=type "%NETSRC%""
set "PIDS="
for /f "tokens=5" %%p in ('%SRC% ^| findstr /r /c:":%PORT% .*LISTENING"') do (
  if not "%%p"=="0" if not "%%p"=="4" (
    echo !PIDS! | findstr /c:" %%p " >nul || set "PIDS=!PIDS! %%p "
  )
)
if not defined PIDS (echo nobody listens on %PORT% & exit /b 1)
for %%p in (%PIDS%) do (
  for /f "tokens=1 delims=," %%n in ('tasklist /fi "pid eq %%p" /fo csv /nh') do echo port %PORT%  pid %%p  %%~n
)
if defined DRY (for %%p in (%PIDS%) do echo would kill %%p) & exit /b 0
if not defined YES (
  choice /c yn /m "kill them"
  if errorlevel 2 (echo nothing killed & exit /b 1)
)
for %%p in (%PIDS%) do taskkill /PID %%p /T /F
ping -n 2 127.0.0.1 >nul
netstat -ano | findstr /r /c:":%PORT% .*LISTENING" >nul && (echo port %PORT% is still busy & exit /b 3)
echo port %PORT% is free
exit /b 0
~~~

على سيرفر التجربة بتاعي (node على 8000). الإجابة اتبعتت بـ [[echo n|]] و [[echo y|]] عشان أسجّل الناتج، و [[choice]] بيقبل إجابة من pipe:

~~~text الناتج: من غير بورت، 4322، n، الـ dry على العينة، y، وبعدها تاني
usage: kill-port PORT [/yes] [/dry]
nobody listens on 4322
port 8000  pid 17648  node.exe
kill them [Y,N]?N
nothing killed
port 3000  pid 8216  INFO: No tasks are running which match the specified criteria.
would kill 8216
port 8000  pid 17648  node.exe
kill them [Y,N]?Y
SUCCESS: The process with PID 35244 (child process of PID 17648) has been terminated.
SUCCESS: The process with PID 17648 (child process of PID 34648) has been terminated.
port 8000 is free
nobody listens on 8000
~~~

بأكواد 2 و 1 و 1 و 0 و 0 و 1.

- **الـ dry على [[net.txt]]** ([[set NETSRC=net.txt& kill-port.bat 3000 /dry]]) هو اختبار الأمان: العينة فيها [[TIME_WAIT 0]] و [[30001]]، والناتج [[would kill 8216]] بس ومرة واحدة. وسطر [[INFO]] لأن PID العينة مش موجود على الجهاز.
- [[echo !PIDS! | findstr /c:" %%p "]] بيمنع التكرار (IPv4 و IPv6 لنفس العملية).
- [[if not "%%p"=="0" if not "%%p"=="4"]]: صفر = مفيش صاحب، و 4 = System.
- [[/T]] قفل العملية واللي هي شغّلتها (هنا الـ conhost بتاعها).
- آخر فحص بيثبت إن البورت فضي فعلًا، وكود 3 لو لسه مشغول.` },
        { lvl: 'متوسط', t: R`مين بيفتح الملفات دي؟`, what: R`[[who-opens.bat]] بياخد لستة امتدادات ([[.txt .bat .js .vbs .html .pdf]]) ولكل واحد يطبع [[assoc]] وبعده [[ftype]] للنوع، ويعلّم بـ [[DANGER]] أي نوع أمر الفتح بتاعه [["%1" %*]] أو فيه [[WScript]]، ويطبع [[no association]] للمش مربوط. من درس «assoc / ftype».`, done: R`[[.bat]] و [[.js]] و [[.vbs]] متعلّم عليهم [[DANGER]]، و [[.txt]] بيقول [[txtfilelegacy]] ومعاه ملاحظة إن الـ UserChoice ممكن يكون غيره، وامتداد زي [[.nosuch]] بيطبع [[no association]] من غير ما السكربت يقف.`, sol: R`**هتشوف إيه:** جدول بكل امتداد مهم وبيتفتح بإيه، والخطير متعلّم عليه.

~~~bat who-opens.bat
@echo off
rem who-opens.bat [ext ...] : what opens each extension, DANGER for types that run code directly
setlocal enabledelayedexpansion
set "EXTS=%*"
if not defined EXTS set "EXTS=.txt .bat .js .vbs .html .pdf .nosuch"
for %%e in (%EXTS%) do (
  set "TYPE="
  for /f "tokens=2 delims==" %%t in ('assoc %%e 2^>nul') do set "TYPE=%%t"
  if not defined TYPE (
    echo %%e  no association
  ) else (
    set "OPEN="
    for /f "tokens=1,* delims==" %%a in ('ftype !TYPE! 2^>nul') do set "OPEN=%%b"
    set "MARK="
    if defined OPEN (
      echo !OPEN! | findstr /i /c:"wscript" >nul && set "MARK=  DANGER: runs code"
      echo !OPEN! | findstr /b /c:"\"%%1\" %%*" >nul && set "MARK=  DANGER: runs code"
    ) else (
      set "OPEN=(no open command - see UserChoice in the registry)"
    )
    echo %%e = !TYPE!  ^>  !OPEN!!MARK!
  )
)
~~~

~~~text الناتج (جهاز التجربة، والأرقام بتفرق من جهاز لجهاز ومن وقت للتاني)
.txt = txtfilelegacy  >  (no open command - see UserChoice in the registry)
.bat = batfile  >  "%1" %*  DANGER: runs code
.js = JSFile  >  C:\Windows\System32\WScript.exe "%1" %*  DANGER: runs code
.vbs = VBSFile  >  "%SystemRoot%\System32\WScript.exe" "%1" %*  DANGER: runs code
.html = htmlfile  >  "C:\Program Files\Internet Explorer\iexplore.exe" %1
.pdf  no association
.nosuch  no association
~~~

**غلطة في أول نسخة:** كان فيه [[findstr]] واحد بالشرطين و [[/b]]، فـ [[.js]] و [[.vbs]] مطلعوش [[DANGER]]. [[/b]] بيتطبق على **كل** الأنماط، فـ [[wscript]] بقت لازم تبقى في أول السطر. الحل: [[findstr]] لكل شرط.

- [[tokens=1,* delims==]]: الجزء الأول الاسم، والنجمة كل الباقي (أمر الفتح فيه [[=]] أحيانًا).
- [[%%1]] و [[%%*]] جوه الـ bat عشان يتقروا [[%1]] و [[%*]] حرفيًا.
- لاحظ [[.html]]: ربط النظام القديم لسه Internet Explorer، والمتصفح الحقيقي جاي من UserChoice (تمرين assoc 6).` },
        { lvl: 'كبير', t: R`مشغّل بيئة التطوير`, what: R`[[dev-up.bat]] و [[dev-down.bat]] لمشروع فيه API وواجهة. [[dev-up]]: يتأكد إن البورتين فاضيين (ولو مشغولين بنفس المشروع يقول «شغال أصلًا» ويخرج بـ [[0]])، ويشغّل كل واحد في نافذة باسمها بـ [[start "API" cmd /k ...]]، ويستنى في loop لحد ما كل بورت يبقى [[LISTENING]] بحد أقصى ٣٠ ثانية، ويحفظ الـ PIDs في [[dev.pids]]، ويكتب كل خطوة بالوقت في [[dev.log]]، وفي الآخر يفتح المتصفح. [[dev-down]]: يقرا [[dev.pids]] ويقفل بـ [[/T /F]] ويمسح الملف. من كل دروس الوحدة.`, done: R`[[dev-up]] مرتين ورا بعض: التانية بتقول «شغال أصلًا» ومش بتفتح نوافذ زيادة. لو الـ API وقع وهو بيقوم، بعد ٣٠ ثانية بيطبع [[API did not start in 30s]] ويخرج بكود غير صفر ومش بيفتح المتصفح. [[dev-down]] بيسيب البورتين فاضيين، وتشغيله مرتين التانية بتقول «مفيش حاجة شغالة». و [[dev.log]] فيه سطر بالوقت لكل خطوة.`, ext: R`زوّد [[dev-status.bat]] بيطبع كل خدمة شغالة ولا لأ والرام بتاعتها من [[tasklist /fi "pid eq ..."]]، وخلّي الخدمات وبورتاتها في ملف [[services.txt]] بدل ما تكون مكتوبة في السكربت.`, sol: R`**هتشوف إيه:** أمرين لتشغيل وقفل المشروع كله، بيستنوا البورتات فعلًا وبيسجّلوا كل خطوة.

مشروع تجربة: [[api.js]] على 8101 و [[web.js]] على 8102 (سيرفر node بسطر). وفي [[api.js]] سطر بيقع لو [[FAILAPI]] موجود، عشان أجرّب حالة الفشل.

~~~bat dev-up.bat
@echo off
rem dev-up.bat: start API (8101) and WEB (8102), wait until each LISTENs (max 30s), save PIDs, log every step
setlocal enabledelayedexpansion
cd /d "%~dp0"
set "LOG=%~dp0dev.log"
call :log dev-up
if exist dev.pids call :busy 8101 && call :busy 8102 && (call :log already running& echo already running& exit /b 0)
call :busy 8101 && (echo port 8101 is taken by another program& exit /b 2)
call :busy 8102 && (echo port 8102 is taken by another program& exit /b 2)
type nul > dev.pids
start "API" /b cmd /c "node api.js >>api.out 2>&1"
call :waitport 8101 API || exit /b 1
start "WEB" /b cmd /c "node web.js >>web.out 2>&1"
call :waitport 8102 WEB || exit /b 1
if defined DEV_NOBROWSER (echo would open http://localhost:8102) else (start "" http://localhost:8102)
call :log browser opened
echo dev is up
exit /b 0

:busy
netstat -ano | findstr /r /c:":%1 .*LISTENING" >nul
exit /b

:waitport
set /a N=0
:wp
call :busy %1
if not errorlevel 1 (
  for /f "tokens=5" %%i in ('netstat -ano ^| findstr /r /c:":%1 .*LISTENING"') do findstr /x "%%i" dev.pids >nul || >>dev.pids echo %%i
  call :log %2 is up on %1
  echo %2 is up on %1
  exit /b 0
)
set /a N+=1
if !N! geq 30 (call :log %2 did not start in 30s& echo %2 did not start in 30s& exit /b 1)
ping -n 2 ::1 >nul
goto wp

:log
>>"%LOG%" echo %date% %time:~0,8% %*
exit /b
~~~

~~~bat dev-down.bat
@echo off
rem dev-down.bat: stop what dev-up started (PIDs from dev.pids)
setlocal
cd /d "%~dp0"
if not exist dev.pids (echo nothing is running& exit /b 0)
for /f %%p in (dev.pids) do taskkill /PID %%p /T /F >nul 2>&1 && echo stopped pid %%p
del dev.pids
>>dev.log echo %date% %time:~0,8% dev-down
exit /b 0
~~~

~~~text الناتج: dev-up، dev-up، netstat، dev-down، dev-down، netstat (مع DEV_NOBROWSER=1)
API is up on 8101
WEB is up on 8102
would open http://localhost:8102
dev is up
already running
  TCP    0.0.0.0:8101           0.0.0.0:0              LISTENING       34712
  TCP    0.0.0.0:8102           0.0.0.0:0              LISTENING       22892
  TCP    [::]:8101              [::]:0                 LISTENING       34712
  TCP    [::]:8102              [::]:0                 LISTENING       22892
stopped pid 34712
stopped pid 22892
nothing is running
both ports free
~~~

~~~text dev.log
Wed 12/23/2026  4:16:49 dev-up
Wed 12/23/2026  4:16:50 API is up on 8101
Wed 12/23/2026  4:16:51 WEB is up on 8102
Wed 12/23/2026  4:16:51 browser opened
Wed 12/23/2026  4:16:51 dev-up
Wed 12/23/2026  4:16:51 already running
Wed 12/23/2026  4:16:52 dev-down
~~~

وحالة الفشل ([[set FAILAPI=1]]): بعد ٣٠ ثانية [[API did not start in 30s]] وكود 1، ومفتحش المتصفح ولا شغّل الـ WEB، والسبب مستنيك في [[api.out]]: [[db connection refused]].

**قرارات التصميم:**
- [[start "API" /b cmd /c "node api.js >>api.out 2>&1"]]: من غير نافذة، وكل خدمة ليها ملف لوج. لو عايز نافذة لكل خدمة شيل [[/b]] واستخدم [[cmd /k]]، بس ساعتها اللوج على الشاشة بس.
- الـ PID من سطر [[LISTENING]] (عملية node نفسها) مش من [[start]] (مبيدّيش PID). و [[findstr /x]] بيمنع تكراره.
- «شغال أصلًا» = [[dev.pids]] موجود **و** البورتين مشغولين. بورت مشغول من غير [[dev.pids]] = برنامج تاني، فكود 2 ومبيلمسوش.
- [[ping -n 2 ::1]] كـ sleep ثانية (شوف فخ [[127.0.0.1]] في تمرين start 5).

**فخ وانا بجرّب:** أول مرة شغّلت [[dev-up]] وناتجه داخل pipe (PowerShell بيلم الناتج)، والأمر مخلصش خالص. العمليات اللي [[start /b]] شغّلها ورثت الـ pipe، والقاري بيستنى لحد ما كل اللي ماسكه يقفل، والسيرفرات مبتقفلش. قفلت السيرفرات بتاعتي بالـ PID، وبعدها شغّلته بـ [[> out.txt]] بدل pipe. من نافذة CMD عادية مفيش المشكلة دي.` },
        { lvl: 'فكرة', t: R`مدير عمليات بالكيبورد`, what: R`قايمة في CMD بـ [[choice]]: ١ اعرض أكبر العمليات في الرام ([[/fi "memusage gt ..."]])، ٢ دوّر باسم، ٣ مين على بورت، ٤ اقفل بـ PID بعد تأكيد، ٥ البرامج المعلّقة ([[/fi "status eq not responding"]]). انت اللي تقرر الشكل والترتيب.`, done: R`كل اختيار بيرجعك للقايمة، وأي إدخال غلط (اسم مش موجود، PID مش رقم) بيطبع رسالة ومبيقفلش السكربت، ومفيش ولا خيار بيقفل حاجة من غير ما يسألك.`, ext: R`زوّد لوج لكل عملية اتقفلت (مين وإمتى)، وخيار «صدّر اللستة CSV» بـ [[/fo csv]]، وبعدين اكتب نفس الأداة في PowerShell وقارن عدد السطور.`, sol: R`**هتشوف إيه:** Task Manager صغير بالكيبورد، مفيهوش خيار بيقفل حاجة من غير تأكيد.

نسخة نموذجية:

~~~bat procman.bat
@echo off
rem procman.bat: a keyboard task manager. Nothing is killed without a yes.
setlocal enabledelayedexpansion
:menu
echo.
echo 1 big (over 300 MB)   2 find by name   3 who is on a port
echo 4 kill a PID          5 not responding 6 quit
choice /c 123456 /n /m "choose: "
set "C=%errorlevel%"
rem 255 = choice got no input (end of a file or pipe): quit instead of looping forever
if %C%==255 (echo no more input& exit /b 1)
if %C%==6 exit /b 0
if %C%==1 tasklist /fi "memusage gt 300000" /fo table
if %C%==2 call :byname
if %C%==3 call :port
if %C%==4 call :kill
if %C%==5 tasklist /fi "status eq not responding"
goto menu

:byname
set "N=" & set /p "N=name: "
if not defined N (echo nothing typed& exit /b)
tasklist /fi "imagename eq !N!*" | findstr /v /b "INFO:" || echo no process starts with !N!
exit /b

:port
set "P=" & set /p "P=port: "
echo(!P!| findstr /r /x "[0-9][0-9]*" >nul || (echo not a number: !P!& exit /b)
call "%~dp0who-port.bat" !P!
exit /b

:kill
set "K=" & set /p "K=PID: "
echo(!K!| findstr /r /x "[0-9][0-9]*" >nul || (echo not a number: !K!& exit /b)
tasklist /fi "pid eq !K!" /nh | findstr /v /b "INFO:" || (echo no process with PID !K!& exit /b)
choice /c yn /m "kill PID !K!"
if errorlevel 2 (echo not killed& exit /b)
taskkill /PID !K! /T /F
>>"%~dp0procman.log" echo %date% %time:~0,8% killed !K!
exit /b
~~~

جرّبته بملف إجابات بـ [[procman.bat < answers.txt]]. [[choice]] بياخد **حرف واحد** و [[set /p]] بياخد باقي السطر، فالملف شكله [[2nosuchapp]] و [[2]] و [[4abc]] و [[499999]] و [[3x1]] و [[34322]] و [[6]]:

~~~text الناتج (مختصر: من غير تكرار القايمة)
choose: 2
name: no process starts with nosuchapp
choose: 2
name: nothing typed
choose: 4
PID: not a number: abc
choose: 4
PID: no process with PID 99999
choose: 3
port: not a number: x1
choose: 3
port: nobody listens on 4322
choose: 6
~~~

وخيار القفل على ping أنا اللي مشغّله (الإجابات [[4<pid>]] ثم [[n]]، وبعدين نفس الـ PID ثم [[y]]):

~~~text الناتج
PING.EXE                     5120 Console                    1      5,548 K
kill PID 5120 [Y,N]?N
not killed
PING.EXE                     5120 Console                    1      5,548 K
kill PID 5120 [Y,N]?Y
SUCCESS: The process with PID 5120 (child process of PID ...) has been terminated.
~~~

و [[procman.log]] فيه [[killed 5120]].

**٣ فخاخ ظهرت وانا بجرّب:**
1. **loop للأبد:** أول تجربة بـ pipe ([[(echo 2& echo nosuchapp& echo 6)| procman.bat]]) معلّقتش بس، فضلت تطبع القايمة من غير نهاية. [[set /p]] من pipe بيقرا كل اللي في الـ pipe مرة واحدة مش سطر، فـ [[choice]] بعدها لقى الـ input خلص، وطبع [[ERROR: The file is either empty or does not contain the valid choices.]] ورجّع 255. ومفيش [[if]] لـ 255، فرجع للقايمة. الإصلاح سطر [[if %C%==255]]، وقفلت العمليات المعلّقة بالـ PID.
2. **ملف إجابات سطر لكل إجابة اتلخبط:** [[choice]] أخد الرقم، و [[set /p]] أخد الـ [[\r\n]] اللي بعده كسطر فاضي ([[nothing typed]]). عشان كده الإجابة لازقة في الرقم في الملف.
3. الأرقام بتتفحص بـ [[findstr /r /x "[0-9][0-9]*"]] قبل ما توصل لـ [[tasklist]] أو [[taskkill]]: [[/x]] = السطر كله لازم يطابق. و [[echo(!K!]] بدل [[echo !K!]] عشان لو فاضي ميطبعش [[ECHO is off.]].` },
      ],
      items: [
        {
          cmd: "tasklist / taskkill",
          ref: [{ t: "Microsoft Learn: tasklist", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tasklist" }, { t: "Microsoft Learn: taskkill", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/taskkill" }],
          title: "العمليات ووقفها",
          desc: R`[[tasklist]] بيعرض البرامج الشغالة، زي [[ps]] في bash: لكل عملية اسمها و PID (رقمها) والرام. و [[| findstr node]] بيفلتر السطور اللي فيها node. و [[taskkill]] بيقفل عملية، زي [[kill]].

[[/IM node.exe]] بيقفل بالاسم (IM من image name)، والامتداد [[.exe]] لازم، وبيقفل كل العمليات اللي بالاسم ده. و [[/PID 1234]] بيقفل عملية واحدة برقمها، وده أدق. و [[/F]] (force) يقفل غصب من غير ما يستنى البرنامج يوافق، زي [[kill -9]]. و [[/T]] (tree) يقفل العملية وكل العمليات اللي هي فتحتها، مهم مع npm اللي بيفتح node تحته.

تحذير: [[/F]] مش بيدّي البرنامج فرصة يحفظ، فأي شغل مش محفوظ بيضيع. ولو قالك Access is denied، العملية شغالة كأدمن وانت لأ. وفيه فلتر مدمج أدق من findstr: [[tasklist /fi "imagename eq node.exe"]].`,
          example: R`tasklist
tasklist | findstr node
taskkill /IM node.exe /F
taskkill /PID 1234 /F /T`,
          try: "افتح notepad واقفله بـ taskkill.",
          flag: "danger",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** قبل ما تشغّل: [[taskkill /PID 99999]] وبعده [[echo %errorlevel%]]، وبعدين [[taskkill /IM nosuchprog.exe /F]] وبعده [[echo %errorlevel%]]. هيطبعوا إيه؟`, done: R`الاتنين طبعوا [[ERROR: The process "99999" not found.]] (والتاني باسم البرنامج) و [[errorlevel]] = [[128]] في الحالتين. يعني «مش موجود» ليه رقم خاص بيه، وسكربتك يقدر يفرّق بينه وبين «اتقفل» ([[0]]).`, sol: R`~~~bat t1.bat
@echo off
taskkill /PID 99999
echo rc=%errorlevel%
taskkill /IM nosuchprog.exe /F
echo rc=%errorlevel%
~~~

~~~text الناتج
ERROR: The process "99999" not found.
rc=128
ERROR: The process "nosuchprog.exe" not found.
rc=128
~~~

الأكواد في ملف [[.bat]] وكل [[echo]] في سطر لوحده: لو كتبتهم في سطر واحد بـ [[&]] الـ [[%errorlevel%]] بيتقري قبل ما الأمر يشتغل ويطبع رقم قديم. [[taskkill]] عنده ٣ نتايج مختلفة:

| الكود | المعنى |
|---|---|
| [[0]] | اتقفل |
| [[1]] | لقاه ومقدرش يقفله (زي التمرين 4) |
| [[128]] | مش موجود أصلًا |

يعني سكربت «اقفل لو شغال» يقدر يعتبر 128 نجاح: البرنامج كده كده مش شغال.` },
            { lvl: 'سريع', t: R`**قارن وقيس:** عايز تعرف في سكربت «البرنامج ده شغال؟». قارن [[tasklist /fi "imagename eq nosuchprog.exe"]] بـ [[tasklist | findstr /i nosuchprog]]، وبعد كل واحد [[echo %errorlevel%]]، وبعدين زوّد على الأول [[| find /c /v ""]].`, done: R`الأول طبع [[INFO: No tasks are running which match the specified criteria.]] و [[errorlevel]] [[0]]، والسطر ده على الـ stdout ([[find /c]] عدّه [[1]])، فمينفعش تبني عليه [[if errorlevel]]. التاني مطبعش حاجة و [[errorlevel]] [[1]]: ده اللي تستخدمه في [[&&]] و [[||]].`, sol: R`~~~bat t2.bat
@echo off
tasklist /fi "imagename eq nosuchprog.exe"
echo rc=%errorlevel%
tasklist | findstr /i nosuchprog
echo rc=%errorlevel%
tasklist /fi "imagename eq nosuchprog.exe" | find /c /v ""
~~~

~~~text الناتج
INFO: No tasks are running which match the specified criteria.
rc=0
rc=1
1
~~~

[[tasklist /fi]] بيعتبر «ملقتش» نتيجة عادية: كود 0، والرسالة على الـ stdout (عشان كده [[find /c]] عدّها سطر). فـ [[tasklist /fi ... && echo running]] هيقول running دايمًا. الصح إنك تمرر الناتج لـ [[findstr]] بالاسم:

~~~cmd
tasklist /fi "imagename eq node.exe" /nh | findstr /i "node.exe" >nul && echo running || echo not running
tasklist /fi "imagename eq nosuchprog.exe" /nh | findstr /i "nosuchprog.exe" >nul && echo running || echo not running
~~~

~~~text الناتج (node كان شغال على جهاز التجربة)
running
not running
~~~

[[findstr]] بيرجّع 1 لو ملقاش السطر، وده اللي [[&&]] و [[||]] بيفهموه.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** كام نسخة [[svchost.exe]] شغالة عندك؟ وكام عملية واكلة أكتر من ٤٠٠ ميجا؟ استخدم [[tasklist /fo csv /nh /fi "imagename eq svchost.exe" | find /c /v ""]] و [[/fi "memusage gt 400000"]] (الرقم بالكيلوبايت).`, done: R`طلعلك رقمين (على جهاز التجربة [[106]] نسخة svchost و [[9]] عمليات فوق ٤٠٠ ميجا). وفهمت ليه [[/fo csv /nh]]: كل عملية سطر واحد من غير الهيدر والخط اللي تحته، فالعدّ بيطلع صح من غير ما تطرح حاجة.`, sol: R`~~~cmd
tasklist /fo csv /nh /fi "imagename eq svchost.exe" | find /c /v ""
tasklist /fo csv /nh /fi "memusage gt 400000" | find /c /v ""
tasklist /fo csv /nh /fi "memusage gt 400000"
~~~

~~~text الناتج (جهاز التجربة، الأرقام عندك غير)
98
6
"Memory Compression","2984","Services","0","2,048,896 K"
"MsMpEng.exe","3636","Services","0","592,908 K"
"Code.exe","13560","Console","1","407,780 K"
"Code.exe","7188","Console","1","429,480 K"
"Code.exe","29488","Console","1","442,248 K"
"vmmemWSL","31764","Services","0","1,334,140 K"
~~~

- [[/fo csv]]: كل عملية سطر واحد، والأعمدة بين علامات تنصيص ومفصولة بفاصلة، فـ [[for /f "tokens=2 delims=,"]] بياخد الـ PID بسهولة.
- [[/nh]] (no header): مفيش سطر عناوين ولا خط [[=====]] تحته، فالعدّ صح من غير طرح.
- [[memusage gt 400000]] بالكيلوبايت: 400000 K = حوالي ٣٩٠ ميجا. والفلتر بيقبل [[eq ne gt lt ge le]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** شغّلت [[start "" /b ping -n 30 127.0.0.1 >nul]] وجبت الـ PID بتاعه من [[tasklist]]، و [[taskkill /PID <الرقم>]] رفض. اقرا الرسالة وصلّح.`, done: R`الرسالة [[ERROR: The process with PID 27504 could not be terminated.]] وتحتها [[Reason: This process can only be terminated forcefully (with /F option).]] و [[errorlevel]] [[1]]: برنامج كونسول من غير نافذة مبيستقبلش «اقفل نفسك». [[taskkill /PID <الرقم> /F]] طبع [[SUCCESS: The process with PID ... has been terminated.]] و [[errorlevel]] [[0]].`, sol: R`~~~bat k4.bat
@echo off
start "" /b ping -n 30 127.0.0.1 >nul
ping -n 2 127.0.0.1 >nul
for /f "tokens=2 delims=," %%p in ('tasklist /fi "imagename eq PING.EXE" /fo csv /nh') do set "PID=%%~p"
echo pid=%PID%
taskkill /PID %PID%
echo rc=%errorlevel%
taskkill /PID %PID% /F
echo rc=%errorlevel%
~~~

~~~text الناتج
pid=36604
ERROR: The process with PID 36604 could not be terminated.
Reason: This process can only be terminated forcefully (with /F option).
rc=1
SUCCESS: The process with PID 36604 has been terminated.
rc=0
~~~

[[taskkill]] من غير [[/F]] بيبعت للبرنامج «اقفل نفسك» على نافذته، و [[ping]] المشغّل بـ [[start /b]] ملوش نافذة، فمفيش حد يستلم الطلب. [[/F]] بيقفله من برا على طول. ولما شغّلت نفس الـ ping بنافذة مخفية (من PowerShell [[Start-Process -WindowStyle Hidden]]) قفل من غير [[/F]] ([[SUCCESS: Sent termination signal...]]). يعني [[/F]] مش «أقوى» وبس: هو الطريقة الوحيدة مع برامج الخلفية. و [[%%~p]] بيشيل علامات التنصيص اللي حوالين الرقم في الـ CSV.` },
            { lvl: 'تحدي', t: R`**ابني:** [[kill-ping.bat]]: بيشغّل [[ping -n 30 127.0.0.1]] في الخلفية بـ [[start "" /b]]، ويجيب رقمه بـ [[for /f "tokens=2 delims=," %%p in ('tasklist /fi "imagename eq PING.EXE" /fo csv /nh')]]، ويقفله بـ [[/F]]، ويتأكد إنه اتقفل بـ [[tasklist /fi "pid eq %pid%" /nh]]. ولو لقى أكتر من ping شغال قبل ما يبدأ، يرفض ويخرج بكود [[2]] بدل ما يقفل حاجة مش بتاعته.`, done: R`التشغيل طبع [[found pid=2520]] وبعدها [[SUCCESS: The process with PID 2520 has been terminated.]] وبعدها [[INFO: No tasks are running which match the specified criteria.]]. ولما شغلته تاني طلع PID جديد واشتغل عادي. ولو فيه ping تاني شغال قبله بيطبع رسالة ويخرج بـ [[2]] (اتأكد بـ [[echo %errorlevel%]]).`, sol: R`~~~bat kill-ping.bat
@echo off
rem kill-ping.bat: start a background ping, find its PID, kill it, prove it is gone
setlocal
rem guard: if a ping is already running it is not ours - refuse
tasklist /fi "imagename eq PING.EXE" /nh | findstr /i "PING.EXE" >nul && (echo another ping is running - not touching it & exit /b 2)
start "" /b ping -n 30 127.0.0.1 >nul
ping -n 2 127.0.0.1 >nul
set "PID="
for /f "tokens=2 delims=," %%p in ('tasklist /fi "imagename eq PING.EXE" /fo csv /nh') do set "PID=%%~p"
if not defined PID (echo ping did not start & exit /b 1)
echo found pid=%PID%
taskkill /PID %PID% /F
tasklist /fi "pid eq %PID%" /nh
exit /b 0
~~~

~~~text الناتج (مرتين ورا بعض)
found pid=24264
SUCCESS: The process with PID 24264 has been terminated.
INFO: No tasks are running which match the specified criteria.
found pid=30112
SUCCESS: The process with PID 30112 has been terminated.
INFO: No tasks are running which match the specified criteria.
~~~

وبعد ما شغّلت ping تاني بنفسي قبله:

~~~text الناتج
another ping is running - not touching it
~~~

وكود 2، والـ ping بتاعي فضل شغال لحد ما قفلته أنا.

- **الحارس في الأول** هو أهم سطر: لو فيه ping تاني، [[for /f]] هياخد آخر واحد في اللستة، ومحدش يضمن إنه بتاعك. القاعدة: متقفلش بالاسم ولا بالتخمين حاجة انت مش اللي مشغّلها.
- [[ping -n 2]] بعد [[start]] فرصة للعملية تظهر في [[tasklist]].
- آخر سطر هو الإثبات: [[INFO: No tasks...]] للـ PID ده = اتقفل فعلًا.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[tasklist /?]] و [[taskkill /?]] من غير ما تبص في الدرس: إزاي تعرض الخدمات اللي جوه كل [[svchost]]؟ وإزاي تلاقي البرامج المعلّقة؟ وهل [[taskkill]] بيقبل [[/fi]]؟ وبعدين جرّب [[taskkill /PID 0 /F]] واقرا الرد.`, done: R`[[tasklist /svc]] (بيضيف عمود [[Services]]، و [[tasklist /svc /fi "pid eq 4"]] طبع [[System]] قدامه [[N/A]])، و [[/fi "status eq not responding"]]، وأيوه [[taskkill /f /fi "pid eq 1234"]]. و PID صفر رد [[ERROR: The process with PID 0 could not be terminated.]] و [[Reason: This is critical system process. Taskkill cannot end this process.]]: ويندوز بيحمي العمليات دي حتى من [[/F]].`, sol: R`~~~cmd
tasklist /? | findstr /i "svc status"
tasklist /svc /fi "pid eq 4"
taskkill /? | findstr /i /c:"/FI" /c:"/T "
taskkill /PID 0 /F
~~~

~~~text الناتج
         [/M [module] | /SVC | /V] [/FI filter] [/FO format] [/NH]
   /SVC                    Displays services hosted in each process.
    STATUS          eq, ne                    RUNNING | SUSPENDED
    TASKLIST /SVC /FO LIST
    TASKLIST /APPS /FI "STATUS eq RUNNING"

Image Name                     PID Services
========================= ======== ============================================
System                           4 N/A
         { [/FI filter] [/PID processid | /IM imagename] } [/T] [/F]
    /FI   filter           Applies a filter to select a set of tasks.
    /T                     Terminates the specified process and any
    TASKKILL /F /FI "PID ge 1000" /FI "WINDOWTITLE ne untitle*"
ERROR: The process with PID 0 could not be terminated.
Reason: This is critical system process. Taskkill cannot end this process.
~~~

(قصّرت سطور الـ help للمهم.) السطر اللي بعد [[RUNNING | SUSPENDED]] في الـ help فيه [[NOT RESPONDING | UNKNOWN]]، فالمعلّقة [[tasklist /fi "status eq not responding"]]. و [[taskkill /fi]] موجود، و [[/T]] بيقفل العملية واللي هي شغّلتها. و PID صفر كود 1: ويندوز بيحمي «System Idle Process» حتى من [[/F]].

ملحوظة: [[taskkill /? | findstr /i "/FI"]] من غير [[/c:]] طلّع [[FINDSTR: /F ignored]] و [[Bad command line]]: [[findstr]] فهم [[/FI]] switch. أي نص بيبدأ بـ [[/]] اكتبه [[/c:"/FI"]].` },
          ],
          deep: {
            why: R`برنامج معلّق، أو سيرفر node قديم لسه ماسك البورت، أو عايز تعرف مين بياكل الرام. زي ps و kill في bash.`,
            how: R`[[tasklist]] بيعرض كل العمليات. [[tasklist /fi "imagename eq node.exe"]] بيفلتر بالاسم من غير findstr، و [[/fi "pid eq 1234"]] بالرقم، و [[/fo csv]] بيطلّع الناتج CSV لو هتقراه في سكربت أو Excel.

[[taskkill /IM node.exe]] من غير [[/F]] بيبعت للبرنامج طلب إنه يقفل نفسه، والبرنامج ممكن يتجاهله. [[/F]] بيقفله غصب فورًا. [[/PID 1234]] بالرقم بدل الاسم، و [[/T]] بيقفل العمليات اللي هو شغّلها كمان.

[[tasklist | findstr /i node]] أسرع طريقة تشوف بيها لو فيه حاجة شغالة بالاسم ده.`,
            when: R`برنامج معلّق مش بيرد ومش بيقفل من الـ X، أو سيرفر node قديم لسه ماسك البورت ([[EADDRINUSE]])، أو عايز تعرف أنهي برنامج واكل الرام، أو سكربت محتاج يقفل برنامج قبل ما يحدّثه أو يمسح ملفاته.`,
            mistakes: R`[[taskkill /IM node]] من غير [[.exe]] بيقول [[not found]]، فاكتب الاسم بالامتداد زي ما ظاهر في tasklist. و [[/IM node.exe /F]] بيقفل **كل** نسخ node، ومنها سيرفرات تانية وأدوات شغالة عليه، فلو عايز واحدة بس استخدم [[/PID]]. و [[/F]] بيقفل من غير حفظ، فمتستخدمهاش على محرر فيه شغل مش متحفظ.`
          },
          teach: R`## الفكرة

أي برنامج شغال على الجهاز اسمه **process** (عملية)، وكل واحدة ليها رقم فريد اسمه **PID** (Process ID). [[tasklist]] بيعرضهم، و [[taskkill]] بيقفل واحدة منهم. اتجرب في CMD على ويندوز 11، والقفل اتجرب على عمليات [[ping]] أنا اللي مشغلها للتجربة.

---

## ١. [[tasklist]]

~~~cmd
tasklist
~~~

~~~text الناتج (أول سطور، اتشغّل فعلًا)
Image Name                     PID Session Name        Session#    Mem Usage
========================= ======== ================ =========== ============
System Idle Process              0 Services                   0          8 K
System                           4 Services                   0        176 K
Secure System                  236 Services                   0    113,188 K
Registry                       280 Services                   0     65,704 K
~~~

### نقرا الأعمدة

| العمود | معناه |
|---|---|
| [[Image Name]] | اسم ملف البرنامج ([[node.exe]] مثلًا) |
| [[PID]] | رقم العملية، وده اللي هتقفل بيه |
| [[Session Name]] | [[Services]] خدمات النظام، و [[Console]] البرامج اللي انت فاتحها |
| [[Session#]] | رقم الجلسة نفسها |
| [[Mem Usage]] | الرام اللي واكلاها، بالـ K (كيلوبايت) |

---

## ٢. [[tasklist | findstr node]]

اللستة طويلة جدًا، فبنفلترها بـ pipe و findstr (درس findstr):

~~~text الناتج (أول سطور)
node.exe                     27148 Console                    1     44,440 K
node.exe                     11300 Console                    1     44,420 K
node.exe                     17940 Console                    1     59,064 K
~~~

على الجهاز ده طلع حوالي **٣٠ عملية node** شغالين، من محرر الكود وأدوات تانية، مش سيرفر واحد. افتكر الرقم ده في الخطوة الجاية.

وفيه فلتر جوه tasklist نفسه أدق: [[tasklist /fi "imagename eq node.exe"]]. [[/fi]] من filter، و [[eq]] من equal. وكمان بالرقم: [[tasklist /fi "pid eq 11400"]].

---

## ٣. [[taskkill /IM node.exe /F]]

| الحتة | معناها |
|---|---|
| [[/IM node.exe]] | بالاسم (IM من image name)، والـ [[.exe]] لازم |
| [[/F]] | من force: اقفل غصب، من غير ما تستنى البرنامج يوافق |

> السطر ده بيقفل **كل** عملية اسمها node.exe. على الجهاز ده كان هيقفل الـ ٣٠ مرة واحدة، ومعاهم أدوات المحرر، عشان كده مجربتهوش هنا. القفل بالـ PID أأمن.

ولو كتبت الاسم من غير [[.exe]]، جربتها:

~~~text الناتج: taskkill /IM PING /F (اتشغّل فعلًا)
ERROR: The process "PING" not found.
~~~

---

## ٤. [[taskkill /PID 1234 /F /T]]

### بالرقم من غير [[/F]]

شغلت [[ping]] طويل رقمه طلع 11400، وقفلته:

~~~cmd
taskkill /PID 11400
~~~

~~~text الناتج (اتشغّل فعلًا)
SUCCESS: Sent termination signal to the process with PID 11400.
~~~

من غير [[/F]]، taskkill **بيطلب** من البرنامج يقفل (فبرنامج زي notepad ممكن يسألك تحفظ الأول). ولما كررت الأمر بعدها:

~~~text الناتج (اتشغّل فعلًا)
ERROR: The process "11400" not found.
~~~

خلاص اتقفل.

### [[/T]]: العملية واللي هي شغّلاه

شغلت [[cmd]] بيشغّل [[ping]] جواه، وقفلت الـ cmd برقمه (21340):

~~~cmd
taskkill /PID 21340 /F /T
~~~

~~~text الناتج (اتشغّل فعلًا)
SUCCESS: The process with PID 11656 (child process of PID 21340) has been terminated.
SUCCESS: The process with PID 4560 (child process of PID 21340) has been terminated.
SUCCESS: The process with PID 21340 (child process of PID 15604) has been terminated.
~~~

[[/T]] من tree: قفل العملية وكل «الأولاد» اللي فتحتهم الأول ([[child process]])، وبعدين هي نفسها. وده مهم مع [[npm run dev]]: npm بيشغّل node تحته، فلو قفلت npm بس، node ممكن يفضل ماسك البورت.

---

## ٥. باقي الـ switches: شكل الناتج والتفاصيل والفلاتر

اتجربت في CMD على ويندوز 11 من نافذة عادية، على [[ping.exe]] شغال في الخلفية ([[start "" /b ping -n 6 127.0.0.1]]). ولتجربة القفل اتعملت نسخة من ping اسمها [[labping.exe]] عشان الفلتر ميقفلش أي ping تاني على الجهاز. اسم اليوزر اتكتب [[LAB-PC\ali]].

### tasklist

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[tasklist /fo]] | شكل الناتج: [[table]] (الافتراضي) أو [[list]] أو [[csv]] | [[tasklist /fi "imagename eq ping.exe" /fo csv]] طبع [["Image Name","PID","Session Name","Session#","Mem Usage"]] وتحته [["PING.EXE","41888","Console","1","5,516 K"]]. الـ csv أسهل حاجة تتقرا بـ [[for /f "tokens=2 delims=,"]] |
| [[tasklist /nh]] | من غير سطر العناوين | نفس الأمر بـ [[/nh]] طبع سطر القيم بس، فـ [[for /f]] مش محتاج [[skip=1]] |
| [[tasklist /v]] | verbose: ضيف الحالة واليوزر ووقت المعالج وعنوان النافذة | [[/fo list /v]] زوّد [[Status:       Unknown]] و [[User Name:    LAB-PC\ali]] و [[CPU Time:     0:00:00]] و [[Window Title: N/A]]. [[Unknown]] لأن ping مالوش نافذة. و [[/v]] أبطأ بكتير على جهاز فيه مية عملية |
| [[tasklist /m]] | العمليات اللي محمّلة DLL معيّنة | [[tasklist /m ws2_32.dll /fi "imagename eq ping.exe" /fo csv /nh]] طبع [["PING.EXE","41888","WS2_32.dll"]] (ws2_32 = مكتبة الشبكة). مفيد لما ويندوز يقولك «الملف مستخدم» وعايز تعرف مين ماسك DLL |
| [[tasklist /svc]] | الخدمات اللي جوه كل عملية | [[tasklist /svc /fi "services eq Schedule"]] طبع [[svchost.exe                   2300 Schedule]]: خدمة الـ Task Scheduler عايشة جوه svchost رقم 2300. كده تعرف أنهي svchost بياكل الرامات |

### taskkill /fi

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[taskkill /fi]] | اقفل كل العمليات اللي بتطابق فلتر، وممكن تكرره (كله لازم يتحقق) | تشغيلتين من [[labping.exe]]، و [[taskkill /f /fi "imagename eq labping*"]] طبع [[SUCCESS: The process with PID 10468 has been terminated.]] وتحته PID التاني. الفلتر بيقبل [[*]] في الآخر |
| فلتر مش بيطابق حاجة | — | [[taskkill /fi "imagename eq labping.exe" /fi "memusage gt 999999"]] طبع [[INFO: No tasks running with the specified criteria.]] و errorlevel **0**، مش فشل. فسكربت بيتأكد إنه قفل حاجة لازم يدوّر على [[SUCCESS]] |

وفخ: [[/fi "status eq running"]] مقفلش ping، لأن العملية اللي من غير نافذة حالتها [[Unknown]] مش [[Running]] (شوف [[/v]] فوق).

---

## الخلاصة

| عايز | اكتب |
|---|---|
| كل العمليات | [[tasklist]] |
| عمليات برنامج معين | [[tasklist | findstr node]] |
| عملية برقمها | [[tasklist /fi "pid eq 1234"]] |
| اقفل بالرقم | [[taskkill /PID 1234]] |
| اقفل غصب هي وأولادها | [[taskkill /PID 1234 /F /T]] |
| اقفل كل نسخ برنامج | [[taskkill /IM notepad.exe]] |

في bash: [[ps aux]] و [[kill 1234]] و [[kill -9 1234]] (زي [[/F]]).`,
          lines: [
            R`بيعرض كل البرامج الشغالة دلوقتي في جدول: اسم البرنامج ([[Image Name]]) ورقمه ([[PID]]) والرام اللي واخدها ([[Mem Usage]]). زي [[ps]] في bash. الـ PID ده اللي هتستخدمه بعدين في [[taskkill /PID]].`,
            R`[[|]] بيبعت الجدول لـ [[findstr]] اللي بيسيب بس السطور اللي فيها [[node]]، فتشوف كل نسخ [[node.exe]] وأرقامها. [[findstr]] بيفرّق بين الكابيتال والسمول، فلو مش متأكد اكتب [[findstr /i node]]. ولو مطلعش ولا سطر يبقى مفيش node شغال.`,
            R`[[/IM]] (image name) بيقفل **كل** العمليات اللي بالاسم ده مرة واحدة، و [[/F]] (force) بيقفلها غصب من غير ما يستناها تقفل نفسها، فأي حاجة مش متحفظة فيها بتضيع. والاسم لازم بالامتداد: [[taskkill /IM node]] بيطلع [[not found]].`,
            R`[[/PID]] بيقفل عملية واحدة برقمها بدل كل اللي بنفس الاسم، وده أأمن لما يكون عندك كذا node شغالين. و [[/T]] (tree) بيقفل كمان العمليات اللي هي شغّلتها، زي node اللي [[npm run dev]] شغّله تحته. و [[1234]] مثال: حط الرقم اللي طلعلك.`,
          ],
          sol: R`[[start notepad]] وبعدين [[tasklist | findstr /i notepad]] يوريك السطر ورقم الـ PID. [[taskkill /IM notepad.exe]] يطبع [[SUCCESS: Sent termination signal to the process "notepad.exe" with PID 1234.]] والنافذة تتقفل (ولو فيه كلام مش محفوظ ممكن notepad يسألك). مع [[/F]] الرسالة [[SUCCESS: The process "notepad.exe" with PID 1234 has been terminated.]] ومن غير سؤال.

لو قالك [[ERROR: The process "notepad" not found.]] يبقى كتبت الاسم من غير [[.exe]]، أو notepad مقفول أصلًا. و [[/IM]] بيقفل كل النسخ اللي بنفس الاسم.`
        },
        {
          cmd: "netstat -ano",
          ref: [{ t: "Microsoft Learn: netstat", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netstat" }],
          title: "مين ماسك البورت",
          desc: R`لما سيرفر يقولك البورت مستخدم (EADDRINUSE)، [[netstat]] بيوريك مين ماسكه. [[-a]] كل الاتصالات والبورتات اللي بتسمع، و [[-n]] الأرقام بدل الأسامي (أسرع)، و [[-o]] رقم العملية (PID) في آخر عمود. ومتجمعين [[-ano]].

[[| findstr :3000]] بيفلتر السطور اللي فيها البورت، والنقطتين قبل الرقم عشان ميجيبش 13000 أو 30001 كتير. دوّر على السطر اللي فيه [[LISTENING]]، وخد الرقم اللي في آخره، وابعته لـ [[taskkill /PID الرقم /F]].

الشكل: Proto (TCP)، و Local Address (زي [[0.0.0.0:3000]] يعني سامع لأي حد على الشبكة، و [[127.0.0.1:3000]] جوه الجهاز بس)، و Foreign Address، و State، و PID. اتصالات حالتها TIME_WAIT ورقمها 0 دي قديمة متعملهاش حاجة. المقابل في لينكس [[ss -tlnp]]، وفي PowerShell [[Get-NetTCPConnection]].`,
          example: R`netstat -ano | findstr :3000
taskkill /PID 1234 /F`,
          try: "شغّل سيرفر على 3000 واقفله بالطريقة دي.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اعمل ملف [[net.txt]] فيه ناتج netstat ده (سطر لكل اتصال): [[0.0.0.0:3000 LISTENING 1852]] و [[0.0.0.0:30001 LISTENING 9120]] و [[127.0.0.1:58867 → 127.0.0.1:3000 TIME_WAIT 0]] و [[[::]:3000 LISTENING 1852]] (بنفس أعمدة netstat). قبل ما تشغّل: [[findstr :3000 net.txt]] هيطبع كام سطر؟ وبعدين [[findstr /r /c:":3000 .*LISTENING" net.txt]]؟`, done: R`الأول طبع ٤ سطور، ومنهم سيرفر تاني خالص على [[30001]] واتصال [[TIME_WAIT]]. التاني طبع سطرين بس، الاتنين [[LISTENING]] ورقمهم [[1852]] (IPv4 و IPv6 لنفس السيرفر). المسافة بعد [[:3000]] في الـ regex هي اللي شالت [[30001]].`, sol: R`~~~text net.txt
  TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING       1852
  TCP    0.0.0.0:30001          0.0.0.0:0              LISTENING       9120
  TCP    127.0.0.1:58867        127.0.0.1:3000         TIME_WAIT       0
  TCP    [::]:3000              [::]:0                 LISTENING       1852
~~~

~~~cmd
findstr :3000 net.txt
findstr /r /c:":3000 .*LISTENING" net.txt
~~~

~~~text الناتج
  TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING       1852
  TCP    0.0.0.0:30001          0.0.0.0:0              LISTENING       9120
  TCP    127.0.0.1:58867        127.0.0.1:3000         TIME_WAIT       0
  TCP    [::]:3000              [::]:0                 LISTENING       1852
---
  TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING       1852
  TCP    [::]:3000              [::]:0                 LISTENING       1852
~~~

[[:3000]] لوحدها جزء من [[:30001]]، وموجودة كمان في العمود البعيد بتاع [[TIME_WAIT]]. الـ regex [[":3000 .*LISTENING"]] فيه ٣ شروط: [[:3000]] وبعدها **مسافة** (فالبورت خلص)، وبعدين أي حاجة، وبعدين [[LISTENING]] (سيرفر سامع مش اتصال). والـ [[/c:]] عشان المسافة متقسمش النمط. السطرين الباقيين لنفس السيرفر (IPv4 و IPv6).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** سكربت «اقفل اللي على 3000»: [[for /f "tokens=5" %%p in ('netstat -ano ^| findstr :3000') do taskkill /PID %%p /F]]. جرّبه على [[net.txt]] بـ [[echo would kill %%p]] بدل [[taskkill]] (و [[findstr :3000 net.txt]] بدل netstat). هيقفل مين؟`, done: R`طبع [[would kill 1852]] و [[would kill 9120]] و [[would kill 0]] و [[would kill 1852]]: كان هيقفل سيرفر تاني بريء على 30001، ويحاول يقفل PID صفر ([[taskkill /PID 0 /F]] بيرد [[ERROR: The process with PID 0 could not be terminated.]]). بعد التصليح بـ [[findstr /r /c:":3000 .*LISTENING"]] طبع [[1852]] بس (مرتين، فمش مشكلة).`, sol: R`~~~cmd
for /f "tokens=5" %p in ('findstr :3000 net.txt') do @echo would kill %p
for /f "tokens=5" %p in ('findstr /r /c:":3000 .*LISTENING" net.txt') do @echo would kill %p
~~~

~~~text الناتج
would kill 1852
would kill 9120
would kill 0
would kill 1852
---
would kill 1852
would kill 1852
~~~

(في سطر الأوامر [[%p]] بعلامة واحدة، وفي ملف [[.bat]] [[%%p]].) النسخة الأولى كانت هتقفل سيرفر بريء على [[30001]] وتحاول تقفل PID صفر ([[taskkill /PID 0 /F]] بيرد [[ERROR: The process with PID 0 could not be terminated.]]). التجربة بـ [[echo would kill]] على ملف عينة هي الطريقة الآمنة: بتشوف هيقفل مين قبل ما تخلّيه يقفل. ولو عايز من غير تكرار شوف [[kill-port.bat]] في مشاريع الوحدة.` },
            { lvl: 'سريع', t: R`**قارن وقيس:** شغّل [[netstat -an]] مرة و [[netstat -a]] (من غير [[-n]]) مرة، واحسب الوقت (مثلًا [[echo %time%]] قبل وبعد، أو [[Measure-Command]] من PowerShell).`, done: R`على جهاز التجربة [[-an]] خلص في حوالي [[39]] ميلي ثانية و [[-a]] أخد حوالي [[236]] ثانية (قرب ٤ دقايق)، لأنه بيسأل الـ DNS عن اسم كل عنوان. فـ [[-n]] مش رفاهية: من غيرها الأمر بيبان إنه معلّق.`, sol: R`~~~powershell
(Measure-Command { netstat -an | Out-Null }).TotalMilliseconds
(Measure-Command { netstat -a | Out-Null }).TotalSeconds
~~~

~~~text الناتج (جهاز التجربة، والأرقام بتفرق من جهاز لجهاز ومن وقت للتاني)
52.5995
326.4982421
~~~

[[-an]] خلص في ٥٢ ميلي ثانية، و [[-a]] أخد ٣٢٦ ثانية (أكتر من ٥ دقايق). الفرق كله إن [[-a]] من غير [[-n]] بيحاول يجيب اسم كل عنوان وبورت من الـ DNS، وكل عنوان ملوش اسم بيستنى timeout. الرقم بيفرق من جهاز لجهاز ومن شبكة لشبكة (مرة قبل كده على نفس الجهاز كانت حوالي ٤ دقايق)، بس دايمًا أبطأ بكتير. القاعدة: [[netstat -ano]] دايمًا.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[who-port.bat PORT]]: بيدوّر على سطر [[LISTENING]] للبورت ده بس، ولكل واحد يطبع الـ PID واسم البرنامج من [[tasklist /fi "pid eq ..." /fo csv /nh]]. من غير بورت يطبع طريقة الاستخدام ويخرج بـ [[2]]، ولو محدش ماسكه يقول كده ويخرج بـ [[1]].`, done: R`[[call who-port.bat]] طبع [[usage: who-port PORT]] و [[errorlevel]] [[2]]، و [[call who-port.bat 4322]] (بورت فاضي) طبع [[nobody listens on 4322]] و [[errorlevel]] [[1]]، وعلى سيرفر شغال بيطبع سطر زي [[port 3000  pid 1852  node.exe]] (سطرين لو سامع على IPv4 و IPv6).`, sol: R`~~~bat who-port.bat
@echo off
rem who-port.bat PORT : who is LISTENING on this port (PID + program)
setlocal
if "%~1"=="" (echo usage: who-port PORT & exit /b 2)
set "FOUND="
for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:":%~1 .*LISTENING"') do (
  set "FOUND=1"
  for /f "tokens=1 delims=," %%n in ('tasklist /fi "pid eq %%p" /fo csv /nh') do echo port %~1  pid %%p  %%~n
)
if not defined FOUND (echo nobody listens on %~1 & exit /b 1)
exit /b 0
~~~

شغّلت سيرفر تجربة بـ node على 8000 ([[node srv.js 8000]]، فيه [[http.createServer]] بسطر):

~~~text الناتج: who-port.bat، ثم 4322، ثم 8000
usage: who-port PORT
nobody listens on 4322
port 8000  pid 17648  node.exe
port 8000  pid 17648  node.exe
~~~

بأكواد 2 و 1 و 0. السطرين لنفس العملية لأنها سامعة على IPv4 و IPv6.

- [[^|]] جوه [[for /f]] عشان الـ pipe يتبعت للأمر.
- [[%~1]] في الـ regex بيحط البورت.
- [[tokens=1 delims=,]] من الـ CSV بياخد اسم البرنامج، و [[%%~n]] بيشيل التنصيص.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[netstat /?]]: أنهي option بيرتّب العمليات حسب عدد البورتات اللي ماسكاها؟ وأنهي واحد بيطبع اسم البرنامج بدل ما تروح لـ tasklist؟ جرّب التاني من CMD عادي.`, done: R`[[-c]] بيطبع جدول [[Port Consumption]] بأعمدة [[Proto]] و [[PID]] و [[NumberOfPorts]]. و [[-b]] من CMD عادي رد [[The requested operation requires elevation.]] و [[errorlevel]] [[1]]، فاسم البرنامج يا إما من نافذة أدمن يا إما من [[tasklist /fi "pid eq ..."]].`, sol: R`~~~cmd
netstat /?
netstat -c
netstat -b
echo %errorlevel%
~~~

~~~text الناتج (مقتطف من /? وأول سطور -c)
  -b            Displays the executable involved in creating each connection or
                listening port. ...
                ... Note that this option
                can be time-consuming and will fail unless you have sufficient
                permissions.
  -c            Displays a list of processes sorted by the number of TCP or UDP
                ports currently consumed.

Port Consumption

  Proto  PID       NumberOfPorts
  TCP    17220     70
  TCP    0         17
The requested operation requires elevation.
1
~~~

[[-c]] بيرتّب العمليات بعدد البورتات (مفيد لو برنامج بيسرّب اتصالات)، و [[-b]] بيحتاج أدمن. ملحوظة: [[netstat /? | findstr ...]] مفلترش حاجة وطبع الـ help كله: الـ help بيطلع على stream الأخطاء ([[netstat /? 2>nul | find /c /v ""]] طبع 0)، فلازم [[netstat /? 2>&1 | findstr ...]].` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك شاف [[TCP 127.0.0.1:58867 127.0.0.1:3000 TIME_WAIT 0]] وعايز يقفل PID صفر عشان «ده اللي ماسك البورت». اكتبله ٣ سطور: إيه الاتصال ده، وليه PID صفر، وهو المفروض يعمل إيه.`, done: R`السطور فيها: ده اتصال قديم خلص (البورت [[3000]] في العمود البعيد مش المحلي)، وPID صفر معناه ملوش صاحب والنظام بيستنى شوية قبل ما ينساه، والمطلوب سطر [[LISTENING]] اللي فيه [[:3000]] في العمود الأول بس.`, sol: R`~~~text الرد
1) ده مش سيرفر: ده اتصال قديم خلص. البرنامج اللي على 58867 (عندك) كلّم السيرفر على 3000، و 3000 هنا في العمود التالت (البعيد)، مش التاني (المحلي).
2) TIME_WAIT معناها الاتصال اتقفل والنظام سايبه شوية (دقيقة أو اتنين) عشان أي باكت متأخرة متتلخبطش، و PID صفر لأنه ملوش برنامج صاحب دلوقتي: النظام نفسه ماسكه، وهيختفي لوحده.
3) اللي ماسك البورت هو سطر LISTENING اللي فيه :3000 في العمود المحلي: netstat -ano | findstr /r /c:":3000 .*LISTENING"، وتقفل الـ PID اللي في آخره (لو صفر أو 4 متقربش).
~~~

[[taskkill /PID 0 /F]] نفسه بيرد [[ERROR: The process with PID 0 could not be terminated.]] و [[Reason: This is critical system process.]] (جربناه في درس [[tasklist / taskkill]])، فالمحاولة ملهاش أي أثر غير إنها بتضيّع وقته.` },
          ],
          deep: {
            why: R`السيرفر مش راضي يقوم ويقول EADDRINUSE أو port 3000 in use. netstat بيوريك أنهي برنامج (برقمه) ماسك البورت، وبعدها taskkill يقفله. زي [[ss -tlnp]] في لينكس.`,
            how: R`[[-a]] كل الاتصالات والبورتات اللي بتسمع، و [[-n]] أرقام بدل أسامي (أسرع بكتير)، و [[-o]] رقم العملية (PID). الناتج أعمدة: البروتوكول، والعنوان المحلي ([[0.0.0.0:3000]] يعني بيسمع على كل الكروت)، والعنوان البعيد، والحالة ([[LISTENING]] أو [[ESTABLISHED]] أو [[TIME_WAIT]])، وآخر حاجة الـ PID.

للدور على بورت معين: [[netstat -ano | findstr :3000]].

بعدين [[tasklist /fi "pid eq 1234"]] تعرف البرنامج إيه قبل ما تقفله.

[[netstat -ano | findstr LISTENING]] البورتات اللي فيها حد بيسمع بس. ولو عايز اسم البرنامج على طول: [[netstat -anob]] من CMD أدمن.`,
            when: "EADDRINUSE. تعرف مين ماسك بورت معين.",
            mistakes: R`[[findstr "3000"]] ممكن يرجع اتصالات على بورت تاني زي 13000. استخدم [[":3000"]] بنقطتين.`
          },
          teach: R`## الفكرة

كل سيرفر بيستنى الطلبات على **بورت** (رقم من 0 لـ 65535، زي 3000). بورت واحد مينفعش يمسكه برنامجين، فلو سيرفر قديم لسه شغال، الجديد بيقول [[EADDRINUSE]] (address in use). [[netstat]] بيوريك مين ماسك البورت، و [[taskkill]] يقفله. اتجرب في CMD على ويندوز 11 بسيرفر node صغير شغلته على 3000.

---

## ١. [[netstat -ano]]

[[netstat]] من network statistics، والتلات حروف إضافات متجمعة:

| الحرف | معناه |
|---|---|
| [[-a]] | all: كل الاتصالات، ومعاها البورتات اللي بتستنى |
| [[-n]] | numbers: اكتب الـ IP والبورت أرقام، من غير ما تدوّر على أساميهم (أسرع بكتير) |
| [[-o]] | owner: ضيف عمود فيه PID العملية |

~~~text الناتج (أول سطور)
Active Connections

  Proto  Local Address          Foreign Address        State           PID
  TCP    0.0.0.0:135            0.0.0.0:0              LISTENING       1864
  TCP    0.0.0.0:445            0.0.0.0:0              LISTENING       4
  TCP    0.0.0.0:5432           0.0.0.0:0              LISTENING       6424
~~~

الناتج مئات السطور، عشان كده بنفلتره.

---

## ٢. [[netstat -ano | findstr :3000]]

~~~cmd
netstat -ano | findstr :3000
~~~

~~~text الناتج (اتشغّل فعلًا)
  TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING       1852
  TCP    127.0.0.1:58867        127.0.0.1:3000         TIME_WAIT       0
  TCP    [::]:3000              [::]:0                 LISTENING       1852
~~~

النقطتين قبل الرقم ([[:3000]]) عشان ميمسكش سطور فيها 13000 مثلًا. نقرا كل عمود:

| العمود | السطر الأول | معناه |
|---|---|---|
| [[Proto]] | [[TCP]] | البروتوكول |
| [[Local Address]] | [[0.0.0.0:3000]] | العنوان والبورت على جهازك. [[0.0.0.0]] يعني «سامع على كل الكروت» (يعني حتى من موبايل على نفس الواي فاي) |
| [[Foreign Address]] | [[0.0.0.0:0]] | الطرف التاني. أصفار يعني لسه مفيش حد، هو مستني |
| [[State]] | [[LISTENING]] | بيستنى طلبات: **ده السيرفر** |
| [[PID]] | [[1852]] | رقم العملية اللي ماسكة البورت |

والسطرين التانيين:

- [[[::]:3000]]: نفس السيرفر بس على IPv6 ([[::]] هي [[0.0.0.0]] بتاعة IPv6). نفس الـ PID.
- [[TIME_WAIT]] و PID بـ [[0]]: اتصال قديم خلص (أنا فتحت الصفحة مرة)، والنظام بيستنى شوية قبل ما ينساه. ملهوش صاحب، فمتحاولش تقفله.

ولو عايز سطر السيرفر بس: [[netstat -ano | findstr :3000 | findstr LISTENING]].

---

## ٣. اتأكد قبل ما تقفل

~~~cmd
tasklist /fi "pid eq 1852"
~~~

~~~text الناتج (اتشغّل فعلًا)
Image Name                     PID Session Name        Session#    Mem Usage
========================= ======== ================ =========== ============
node.exe                      1852 Console                    1     54,792 K
~~~

node فعلًا، يعني ده السيرفر بتاعنا مش حاجة تانية.

---

## ٤. [[taskkill /PID 1852 /F]]

~~~cmd
taskkill /PID 1852 /F
~~~

~~~text الناتج (اتشغّل فعلًا)
SUCCESS: The process with PID 1852 has been terminated.
~~~

وبعدها [[netstat -ano | findstr :3000]] طلع سطر الـ [[TIME_WAIT]] بس: البورت فضي، والسيرفر الجديد يقدر يقوم.

---

## ٥. باقي الـ switches

اتجربت في CMD على ويندوز 11 من نافذة عادية، وفيه سيرفر معمل (سكربت Node) سامع على [[127.0.0.1:8080]] واتعمل عليه كذا طلب بـ curl. الناتج اللي فيه عناوين الجهاز الحقيقية والمواقع اللي بيكلّمها مش متكتب هنا: اتكتب شكل الناتج وسطور [[127.0.0.1]] بس.

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[netstat -p]] | بروتوكول واحد: [[tcp]] أو [[udp]] أو [[tcpv6]] أو [[udpv6]] | [[netstat -anp tcp]] طلّع سطور [[TCP]] بس، ومنها [[TCP    127.0.0.1:8080         0.0.0.0:0              LISTENING]] (سامع على الجهاز نفسه بس، مش [[0.0.0.0]])، وتحته سطور [[127.0.0.1:56091 → 127.0.0.1:8080 TIME_WAIT]] من طلبات curl اللي خلصت. و [[udp]] مفيهاش عمود [[State]] بقيمة لأن UDP مفيهوش اتصال |
| [[netstat -q]] | زي [[-a]]، وكمان البورتات اللي متحجزة ومش سامعة ولا متصلة ([[BOUND]]) | [[netstat -anq]] على جهاز التجربة طلّع 30 سطر [[BOUND]] زيادة عن [[-a]]. دي بورتات برنامج حجزها ولسه مستخدمهاش، وبتفيدك لما برنامج يقول البورت مشغول وانت مش لاقيه في [[LISTENING]] |
| [[netstat -b]] | اسم البرنامج (ملف الـ exe) جنب كل اتصال | من نافذة عادية: [[The requested operation requires elevation.]] وكود 1. محتاج نافذة أدمن، والبديل من غير أدمن هو اللي في الدرس: [[-o]] وبعدين [[tasklist /fi "pid eq ..."]] |
| [[netstat -e]] | إحصائيات الكارت: bytes وباكتات اتبعتت واتستقبلت والأخطاء | طلّع جدول [[Interface Statistics]] بعمودين [[Received]] و [[Sent]] وصفوف [[Bytes]] و [[Unicast packets]] و [[Discards]] و [[Errors]]. لو [[Errors]] أو [[Discards]] بتزيد وانت بتعيد الأمر، يبقى فيه مشكلة في الكابل أو الكارت |
| [[netstat -s]] | إحصائيات كل بروتوكول من ساعة ما الجهاز فتح | [[netstat -s -p tcp]] طلّع [[TCP Statistics for IPv4]] وفيه [[Active Opens]] و [[Failed Connection Attempts]] و [[Segments Retransmitted]]، وبعدها لستة الاتصالات. [[Segments Retransmitted]] كبير بالنسبة لـ [[Segments Sent]] = شبكة بتضيّع باكتات |
| [[netstat -r]] | جدول الـ routing | نفس ناتج [[route print]] بالظبط (قارنتهم سطر بسطر: 53 سطر وزي بعض). فيه [[Interface List]] و [[IPv4 Route Table]] بأعمدة [[Network Destination]] و [[Netmask]] و [[Gateway]] و [[Interface]] و [[Metric]]، ومنه السطر [[127.0.0.0        255.0.0.0         On-link         127.0.0.1    331]]. شرح الجدول في درس [[arp / route]] |
| [[netstat -f]] | اكتب اسم الطرف التاني كامل (FQDN) بدل الرقم | من غير [[-n]] بيدوّر على اسم كل عنوان، فبياخد وقت طويل (التشغيلة دي فضلت أكتر من دقيقة)، و [[127.0.0.1]] اتكتب باسم من ملف [[hosts]] بدل الرقم. استخدم [[-n]] في السكربتات دايمًا، و [[-f]] بس لما عايز تعرف الجهاز اللي بتكلّمه |

وممكن تجمّعهم: [[netstat -anop tcp | findstr /c:"127.0.0.1:8080 "]] طلّع [[TCP    127.0.0.1:8080         0.0.0.0:0              LISTENING       44968]]: كل اتصالات TCP بأرقام ومعاها الـ PID في آخر عمود (والـ [[TIME_WAIT]] الـ PID بتاعه 0 لأن مفيش برنامج ماسكه خلاص). ولو كتبت رقم في الآخر ([[netstat -an 5]]) بيعيد الأمر كل 5 ثواني لحد [[Ctrl+C]] (من الوثائق).

---

## الخلاصة

| الخطوة | الأمر |
|---|---|
| ١. مين على البورت | [[netstat -ano | findstr :3000]] |
| ٢. خد الـ PID من سطر [[LISTENING]] | آخر عمود |
| ٣. اتأكد ده إيه | [[tasklist /fi "pid eq 1852"]] |
| ٤. اقفله | [[taskkill /PID 1852 /F]] |

المقابل في لينكس [[ss -tlnp]] أو [[lsof -i :3000]]، وفي PowerShell [[Get-NetTCPConnection -LocalPort 3000]].`,
          lines: [
            R`[[-a]] كل الاتصالات والبورتات اللي بتسمع، و [[-n]] أرقام بدل أسامي (أسرع)، و [[-o]] رقم العملية (PID) في آخر عمود. و [[findstr :3000]] بيسيب السطور اللي فيها البورت ده بس، والنقطتين قبل الرقم عشان ميجيبش [[13000]] (بس ممكن لسه يجيب [[30001]]). السطر اللي حالته [[LISTENING]] هو اللي ماسك البورت.`,
            R`[[/PID]] بالرقم اللي طلع في آخر عمود (هنا [[1234]] مثال)، و [[/F]] يقفله غصب. بعدها شغّل [[netstat -ano | findstr :3000]] تاني: لو مفيش [[LISTENING]] يبقى البورت فضي وتقدر تشغّل السيرفر.`,
          ],
          sol: R`شغّل [[npx http-server -p 3000]]، ومن نافذة تانية [[netstat -ano | findstr :3000]]. هتلاقي سطر زي [[TCP    0.0.0.0:3000    0.0.0.0:0    LISTENING    12345]] (وممكن سطر [[[::]:3000]] لـ IPv6)، آخر رقم هو الـ PID. [[taskkill /PID 12345 /F]] يطبع [[SUCCESS: The process with PID 12345 has been terminated.]] والسيرفر في النافذة الأولى يقف.

خد بالك: [[:3000]] بتطابق كمان [[:30001]] واتصالات قديمة حالتها TIME_WAIT ورقمها 0، فخد رقم سطر [[LISTENING]] بس، أو ضيف [[| findstr LISTENING]]. ولو [[taskkill]] قال Access is denied، العملية شغالة كأدمن، افتح CMD كأدمن.`
        },
        {
          cmd: "start",
          ref: [{ t: "Microsoft Learn: start", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/start" }],
          title: "افتح حاجة",
          desc: R`[[start]] بيفتح أي حاجة بالبرنامج المناسب ليها ومش بيستناه يخلص، زي [[xdg-open]] في لينكس و [[open]] في الماك. [[start .]] بيفتح Explorer على الفولدر الحالي (النقطة هي الفولدر الحالي)، و [[start notepad]] بيشغّل برنامج، و [[start https://github.com]] بيفتح اللينك في المتصفح الافتراضي، و [[start report.pdf]] بيفتح الملف بالبرنامج بتاعه.

الفخ المشهور: أول حاجة بين علامات تنصيص بعد start بيعتبرها عنوان النافذة مش البرنامج. فلو المسار فيه مسافات لازم تحط [[""]] فاضية الأول كعنوان، وبعدها المسار: [[start "" "C:\Program Files\Git\git-bash.exe"]].

في السكربتات: [[start "" /wait program.exe]] يستنى البرنامج يقفل، و [[start "" /b command]] يشغّله في نفس النافذة في الخلفية، و [[start "Server" cmd /k npm run dev]] يفتح نافذة CMD جديدة اسمها Server شغال فيها السيرفر وتفضل مفتوحة.`,
          example: R`start .
start notepad
start https://github.com
start "" "C:\Program Files\Git\git-bash.exe"`,
          try: "افتح الفولدر الحالي في Explorer.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في ملف [[.bat]]: [[ver >nul]] (عشان errorlevel يبقى صفر)، وبعدين [[start "" /b cmd /c exit 7]] و [[echo %errorlevel%]]، وبعدين نفس السطر بـ [[/wait]]. الرقمين هيبقوا كام؟`, done: R`من غير [[/wait]] طبع [[0]]: [[start]] نجح إنه **يشغّل**، ومستناش يعرف النتيجة. مع [[/wait]] طبع [[7]]. فلو سكربتك بيقرر على نتيجة أمر، لازم [[/wait]] (أو [[call]] لو ملف batch).`, sol: R`~~~bat s1.bat
@echo off
ver >nul
start "" /b cmd /c exit 7
echo rc=%errorlevel%
ver >nul
start "" /b /wait cmd /c exit 7
echo rc=%errorlevel%
~~~

~~~text الناتج
rc=0
rc=7
~~~

من غير [[/wait]] الكود بتاع [[start]] نفسه: «عرفت أشغّله»، والأمر لسه شغال أو ما بدأش. مع [[/wait]] بيستنى وبيرجّع كود الأمر. و [[ver >nul]] قبل كل واحد بيصفّر [[errorlevel]] عشان الـ 0 تبقى من [[start]] مش من حاجة قبلها.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** زميلك كتب في سكربت [[start "C:\my tools\app.exe"]] والبرنامج مبيفتحش، وبتفتح بداله نافذة CMD فاضية. صلّح السطر، واكتب ليه.`, done: R`السطر بقى [[start "" "C:\my tools\app.exe"]]، والسبب مكتوب: أول حاجة بين علامات تنصيص [[start]] بياخدها عنوان النافذة. (السلوك ده من توثيق [[start]] على Microsoft Learn، والدرس مجرّبهوش عشان مبيفتحش نوافذ على الجهاز.)`, sol: R`~~~cmd
start "" "C:\my tools\app.exe"
~~~

أول نص بين علامات تنصيص بعد [[start]] هو **عنوان النافذة**. فالسطر الغلط اتقري «افتح نافذة عنوانها [[C:\my tools\app.exe]]» ومفيش أمر، و [[start]] من غير أمر بيفتح [[cmd]] جديد. الحل [[""]] عنوان فاضي في الأول دايمًا.

السلوك ده موثّق في [[start /?]] وعلى Microsoft Learn. وعشان أشوفه من غير ما أفتح نوافذ، جرّبته بـ [[/b]] (في نفس الكونسول) و [[< nul]] عشان الـ cmd الجديد يخلص لوحده:

~~~cmd
start "C:\Program Files\Git\cmd\git.exe" /b /wait < nul
echo ----
start "" /b /wait "C:\Program Files\Git\cmd\git.exe" --version
~~~

~~~text الناتج
Microsoft Windows [Version 10.0.26300.10253]
(c) Microsoft Corporation. All rights reserved.

C:\lab>----
git version 2.56.1.windows.2
~~~

الأولى فتحت cmd جديد (البانر والـ prompt) ومشغّلتش git خالص، والتانية شغّلته.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[start /?]] لاقي الـ option اللي بيحدد الفولدر اللي البرنامج يشتغل منه، وجرّبه: [[start "" /b /wait /d "%TEMP%" cmd /c cd]]. وبعدين جرّبه بفولدر مش موجود.`, done: R`[[/d]]: طبع مسار الـ TEMP بتاعك (زي [[C:\Users\ali\AppData\Local\Temp]]) مع إن السكربت نفسه في فولدر تاني. والفولدر المش موجود طبع [[The current directory is invalid.]] و [[errorlevel]] مش صفر. ولقيت كمان [[/min]] و [[/max]] و [[/low]] و [[/high]] للأولوية.`, sol: R`~~~bat s3.bat
@echo off
start "" /b /wait /d "%TEMP%" cmd /c cd
echo rc=%errorlevel%
start "" /b /wait /d "C:\nosuchdir" cmd /c cd
echo rc=%errorlevel%
~~~

~~~text الناتج
C:\Users\ali\AppData\Local\Temp
rc=0
The current directory is invalid.
rc=9084
~~~

[[/d path]] بيحدد الفولدر اللي البرنامج بيبدأ فيه (مهم لبرامج بتدوّر على ملفات جنبها زي [[.env]]). والفولدر المش موجود ملوش رسالة واضحة: [[The current directory is invalid.]] وكود غريب (9084)، فافحص [[if exist "%D%\"]] قبلها. ومن سطر الاستخدام:

~~~text start /?
START ["title"] [/D path] [/I] [/MIN] [/MAX] [/SEPARATE | /SHARED]
      [/LOW | /NORMAL | /HIGH | /REALTIME | /ABOVENORMAL | /BELOWNORMAL]
~~~` },
            { lvl: 'تطبيق', t: R`**محاكاة:** [[dev.bat]] بيشغّل «سيرفر» بياخد ٢ ثانية يقوم: [[start "" /b cmd /c "ping -n 3 127.0.0.1 >nul & echo server ready"]]، والسطر اللي بعده [[echo opening browser]] (مكان [[start http://localhost:3000]]). شغّله واكتب الترتيب.`, done: R`اتطبع [[opening browser]] الأول وبعده بثانيتين [[server ready]]: المتصفح كان هيفتح على سيرفر لسه مقامش (والصفحة تقول refused). فهمت إن [[start]] مبيستناش، والحل إنك تستنى لحد ما السيرفر يرد (loop بـ [[curl.exe -s]] أو [[ping -n 2]] كـ sleep) قبل ما تفتح المتصفح.`, sol: R`~~~bat dev.bat
@echo off
start "" /b cmd /c "ping -n 3 127.0.0.1 >nul & echo server ready"
echo opening browser
ping -n 4 127.0.0.1 >nul
~~~

~~~text الناتج
opening browser
server ready
~~~

[[opening browser]] الأول لأن [[start]] رجع فورًا والسيرفر لسه «بيقوم». لو كان مكانها [[start http://localhost:3000]] كانت الصفحة هتقول «refused». الحل إنك تستنى لحد ما السيرفر يبقى [[LISTENING]] فعلًا (loop على [[netstat -ano | findstr]] أو [[curl.exe -s]]، بحد أقصى)، وده بالظبط اللي [[dev-up.bat]] بيعمله في مشاريع الوحدة. وآخر [[ping -n 4]] في السكربت بس عشان السكربت ميخلصش قبل ما الـ [[server ready]] تتطبع.` },
            { lvl: 'تحدي', t: R`**ابني:** [[par.bat]] بيشغّل ٣ شغلانات بالتوازي بـ [[start "" /b cmd /c "ping -n 4 127.0.0.1 >nul & echo ok>job%%j.done"]] جوه [[for %%j in (1 2 3)]]، ويستنى في loop لحد ما الـ ٣ ملفات [[job*.done]] يبقوا موجودين، ويطبع وقت البداية والنهاية، ويمسح الملفات في الآخر.`, done: R`طبع [[all 3 jobs done  start=18:47:35.04 end=18:47:38.14]]: حوالي ٣ ثواني، مش ٩ (كل شغلانة ٣ ثواني لوحدها). ولو شغلته مرتين ورا بعض بيشتغل عادي لأنه بيمسح [[job*.done]] في الأول والآخر.`, sol: R`~~~bat par.bat
@echo off
rem par.bat: 3 jobs in parallel, wait for all, show start/end time
setlocal
del job*.done 2>nul
set "T0=%time%"
for %%j in (1 2 3) do start "" /b cmd /c "ping -n 4 127.0.0.1 >nul & echo ok>job%%j.done"
:wait
ping -n 2 127.0.0.1 >nul
for %%j in (1 2 3) do if not exist job%%j.done goto wait
echo all 3 jobs done  start=%T0% end=%time%
del job*.done
~~~

~~~text الناتج (مرتين، بـ ::1 بدل 127.0.0.1)
all 3 jobs done  start= 4:10:56.51 end= 4:10:59.63
all 3 jobs done  start= 4:10:59.70 end= 4:11:02.82
~~~

٣ ثواني للتلاتة، يعني اشتغلوا مع بعض (كل واحدة ٣ ثواني لوحدها، فورا بعض = ٩). و [[del job*.done]] في الأول والآخر بيخلي التشغيلة التانية متلاقيش ملفات قديمة وتفتكر إن الشغل خلص.

**فخ حقيقي ظهر في التجربة:** بـ [[127.0.0.1]] زي ما هو مكتوب، التشغيلة أخدت ٢٧ ثانية. [[ping -n 2 127.0.0.1]] لوحده طبع [[Request timed out.]] مرتين وأخد ٩ ثواني: برنامج VPN على الجهاز كان بيبلع الـ ping لـ IPv4 loopback، و [[ping ::1]] رد عادي. يعني «[[ping]] كـ sleep» بيعتمد على إن الـ ping يرد. ولما يقع في timeout، [[-n N]] بقت N×4 ثواني تقريبًا. فلو الوقت مهم جرّب [[ping -n 2 127.0.0.1]] الأول. (والتوازي ظاهر برضه في الـ ٢٧ ثانية: ورا بعض كانت هتبقى فوق ٥٤.)` },
          ],
          deep: {
            why: R`سكربت عايز يفتح المتصفح على localhost بعد ما السيرفر يقوم، أو يفتح فولدر الناتج في Explorer، أو يشغّل سيرفر في نافذة لوحده ويكمّل. start بيعمل كل ده ومش بيستنى البرنامج يخلص. زي xdg-open في لينكس و open في الماك.`,
            how: R`[[start .]] يفتح Explorer على الفولدر الحالي. [[start http://localhost:3000]] يفتح المتصفح. [[start "" "file.pdf"]] يفتح أي ملف بالبرنامج المرتبط بامتداده. [[start "" "C:\path\program.exe"]] يشغّل برنامج.

أول حاجة بين تنصيص هي عنوان النافذة، فلو المسار متنصّص لازم [[""]] قبله.

[[start]] مش بيستنى: CMD بيكمّل على طول. لو عايزه يستنى البرنامج يقفل: [[start /wait]]. و [[start "API" cmd /k npm run dev]] بيفتح نافذة CMD جديدة عنوانها API فيها السيرفر، وانت تكمّل في نافذتك.

[[start /b command]] يشغّل في نفس النافذة من غير نافذة جديدة ومن غير ما يستنى.`,
            when: "فتح فولدر في Explorer. فتح الموقع لما يشتغل. تشغيل برنامج.",
            mistakes: R`[[start "prog.exe"]] الـ quote الأول هو title مش المسار. استخدم [[start "" "prog.exe"]].`
          },
          teach: R`## الفكرة

[[start]] بيفتح حاجة **ويرجعلك على طول** من غير ما يستناها تخلص. والحاجة دي ممكن تبقى فولدر أو برنامج أو لينك أو ملف، وويندوز بيختار البرنامج المناسب لكل نوع. [[start]] أمر جوه CMD نفسه: [[where start]] بيقول [[Could not find files]].

> سطور المثال بتفتح نوافذ (Explorer و Notepad والمتصفح)، فمش متجربة هنا عشان التجربة متفتحش حاجات على الجهاز؛ سلوكها من توثيق start على Microsoft Learn. اللي اتجرب فعلًا هو فكرة «مش بيستنى» و [[/wait]] تحت، بـ [[/b]] اللي مش بيفتح نافذة.

---

## ١. [[start .]]

[[.]] (نقطة) معناها الفولدر الحالي. و «فتح فولدر» في ويندوز معناه File Explorer، فبتفتحلك نافذة Explorer على الفولدر اللي انت فيه.

---

## ٢. [[start notepad]]

بيشغّل Notepad وانت ترجع للـ prompt على طول تكمّل كتابة. [[notepad]] بيتلاقي من الـ PATH ([[where notepad]] طلع [[C:\Windows\System32\notepad.exe]] أول واحد).

---

## ٣. [[start https://github.com]]

اللينك بيفتح في المتصفح الافتراضي. ويندوز عارف إن أي حاجة بتبدأ بـ [[https://]] بتتفتح بالمتصفح. ونفس الكلام مع [[start report.pdf]]: بتتفتح بالبرنامج اللي ويندوز مربوط بيه للـ PDF.

---

## ٤. [[start "" "C:\Program Files\Git\git-bash.exe"]]

ده الفخ المشهور. [[start]] بيعتبر **أول حاجة بين علامات تنصيص عنوان النافذة** (title)، مش البرنامج. فلو كتبت:

~~~cmd
start "C:\Program Files\Git\git-bash.exe"
~~~

هيفهم المسار على إنه عنوان، ويفتح نافذة CMD فاضية عنوانها المسار ده. والحل:

| الحتة | معناها |
|---|---|
| [[""]] | عنوان فاضي، بس عشان نشغل مكانه |
| [["C:\Program Files\Git\git-bash.exe"]] | البرنامج، بين علامات تنصيص عشان المسافة في Program Files |

---

## ٥. «مش بيستنى» اتجربت

[[/b]] بيشغّل الحاجة في نفس النافذة من غير ما يفتح واحدة جديدة، فقدرت أجربه:

~~~cmd
start "" /b cmd /c echo hello from start /b
echo this line ran without waiting
~~~

~~~text الناتج (اتشغّل فعلًا)
this line ran without waiting
hello from start /b
~~~

السطر التاني اتطبع **الأول**: [[start]] رجّع على طول، والسطر اللي بعده اشتغل قبل ما الأمر اللي اتفتح يلحق يطبع.

### [[/wait]]: استنى

~~~cmd
start "" /b /wait cmd /c "echo inside & exit /b 3"
echo errorlevel after /wait = %errorlevel%
~~~

~~~text الناتج (اتشغّل فعلًا)
inside
errorlevel after /wait = 3
~~~

مع [[/wait]] الـ start استنى الأمر يخلص، وكمان رجّع الـ exit code بتاعه ([[3]]) في [[errorlevel]].

---

## ٦. باقي الـ switches: فين، وأي نافذة، وأولوية قد إيه

اتجربت في CMD على ويندوز 11 من ملف .bat. الـ switches اللي بتفتح نافذة ظاهرة ([[/max]] و [[/min]]) مكتوبة من الوثائق ومن [[start /?]]، لأن المعمل كان من غير شاشة. والأولوية اتقرت بعد ما البرنامج اشتغل بـ PowerShell ([[Get-CimInstance Win32_Process]]، رقم [[Priority]]: 4 = Idle، و 8 = Normal، و 13 = High).

| الـ switch | بيعمل إيه | جربته |
|---|---|---|
| [[start /d]] | الفولدر اللي البرنامج يبدأ فيه | (اتشغّل فعلًا) [[start "" /b /d sub cmd /d /c cd]] طبع [[C:\lab\sub]]: البرنامج اشتغل جوه [[sub]] وانت لسه في مكانك. مهم لبرنامج بيدوّر على ملفات الإعدادات «جنبه» |
| [[start /b]] | شغّل في **نفس** النافذة من غير نافذة جديدة، ومن غير ما تستنى | (اتشغّل فعلًا) [[start /b cmd /d /c echo from-b]] طبع [[from-b]] في نفس النافذة. خد بالك: [[start /?]] بيقول إن [[Ctrl+C]] مبيوقفهوش إلا لو البرنامج نفسه بيسمعه ([[Ctrl+Break]] بس)، والناتج بتاعه بيتلخبط مع ناتجك لو الاتنين بيطبعوا |
| [[start /min]] | نافذة جديدة متصغّرة في الـ taskbar | من الوثائق: [[start "" /min cmd /c backup.bat]] بيشتغل من غير ما يغطي شغلك. الاختصار (shortcut) بيعمل نفس الحكاية بـ «Run: Minimized» (درس مشغّل المهام) |
| [[start /max]] | نافذة جديدة مكبّرة على الشاشة كلها | من الوثائق: [[start "" /max notepad notes.txt]] |
| [[start /low]] | أولوية منخفضة (Idle): ياخد المعالج لما محدش تاني محتاجه | (اتشغّل فعلًا) [[start "" /b /low ping -n 4 127.0.0.1]] واتقرت أولويته [[priority=4]]. ده المكان الصح لأي ضغط ملفات أو نسخ كبير وانت شغال |
| [[start /high]] | أولوية عالية | (اتشغّل فعلًا) [[start "" /b /high ping -n 4 ::1]] طلع [[priority=13]] من غير أدمن. متستخدموش لحاجة تقيلة: بيخلّي الماوس والكتابة يهنّجوا. وفيه كمان [[/belownormal]] و [[/abovenormal]] و [[/realtime]] (الأخير محتاج أدمن، وإلا بينزل لـ High: من الوثائق) |
| [[start /affinity]] | البرنامج يشتغل على أنوية معيّنة بس، بـ hex mask: [[1]] = النواة الأولى، [[3]] = الأولى والتانية، [[F]] = أول 4 | (اتشغّل فعلًا) [[start "" /b /affinity 3 waitfor /t 3 labsig]] و [[(Get-Process waitfor).ProcessorAffinity]] طلّع [[3]]، والبرامج العادية على الجهاز ده [[65535]] (كل الأنوية). بيفيد مع برنامج قديم بيبوظ على أنوية كتير، أو عشان تسيب أنوية فاضية لشغلك |

وخد بالك من الـ title: [[start "" /b ...]]. أول حاجة بين تنصيص بعد [[start]] بتتفهم عنوان النافذة، فلو البرنامج مساره بين تنصيص لازم [[""]] قبله (الخطوة ٤ فوق).

---

## الخلاصة

| عايز | اكتب |
|---|---|
| افتح الفولدر الحالي | [[start .]] |
| شغّل برنامج | [[start notepad]] |
| افتح لينك | [[start https://github.com]] |
| برنامج مساره فيه مسافة | [[start "" "C:\Program Files\...\app.exe"]] |
| شغّل واستنى يخلص | [[start "" /wait app.exe]] |
| من غير نافذة جديدة | [[start "" /b command]] |

المقابل: [[open]] في الماك، و [[xdg-open]] في لينكس، و [[Start-Process]] أو [[ii .]] في PowerShell.`,
          lines: [
            R`[[.]] معناها الفولدر الحالي، و [[start]] بيفتحه بالبرنامج الافتراضي للفولدرات، يعني File Explorer. مفيد لما تكون في الترمنال وعايز تسحب ملف أو تشوف الصور اللي في الفولدر.`,
            R`بيشغّل Notepad في نافذة لوحده، و CMD بيرجعلك على طول من غير ما يستنى تقفله. [[start]] بيلاقي البرنامج من الـ PATH، وكمان من «App Paths» في الـ registry، وده سبب إن [[start msedge]] بيشتغل حتى لو [[msedge]] لوحدها بتقول [[is not recognized]].`,
            R`لما تدّيله لينك، [[start]] بيفتحه في المتصفح الافتراضي. مفيد في سكربت بعد ما السيرفر يقوم: [[start http://localhost:3000]]. ولو اللينك فيه [[&]] لازم تنصيص، ومعاه [[""]] للعنوان: [[start "" "https://site.com/?a=1&b=2"]].`,
            R`افتح برنامج مساره فيه مسافات. الـ [[""]] الفاضية لازمة: أول حاجة بين علامات تنصيص start بيعتبرها عنوان النافذة، فمن غيرها هيفتح نافذة CMD فاضية عنوانها المسار ومش هيشغّل البرنامج.`,
          ],
          sol: R`[[start .]] بيفتح نافذة File Explorer على الفولدر اللي انت فيه، ومش بيطبع حاجة في CMD.

لو كتبت [[start "C:\my folder"]] بين علامات تنصيص، هتفتح نافذة CMD جديدة عنوانها «C:\my folder» بدل الفولدر، لأن أول حاجة بين علامات تنصيص بتتقري عنوان. الحل [[start "" "C:\my folder"]]، أو [[explorer .]].`
        },
        {
          cmd: "assoc / ftype",
          ref: [{ t: "Microsoft Learn: assoc", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/assoc" }, { t: "Microsoft Learn: ftype", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ftype" }],
          title: "مين بيفتح الملف ده؟",
          learn: R`تعرف الامتداد ده مربوط بأنهي «نوع ملف»، والنوع ده بيتفتح بأنهي أمر، وليه [[start file.txt]] أو دبل كليك على [[.js]] بيعمل حاجة غير اللي انت متوقعها.`,
          out: R`لما ملف يتفتح ببرنامج غلط (أو مبيتفتحش خالص)، تعرف تقرا الربط من CMD في ثانيتين بدل ما تخمّن، وتعرف إمتى الربط ده مش هو اللي بيحكم.`,
          use: {
            prog: R`دبل كليك على [[app.js]] بيطلّع error غريب بدل ما node يشغّله: [[assoc .js]] بيقولك إن [[.js]] مربوط بـ Windows Script Host مش node.`,
            work: R`سكربت batch بيعمل [[start report.csv]] والملف بيفتح في برنامج مش متسطّب عند زميلك. بتعرف الربط بـ [[assoc]] و [[ftype]] قبل ما تبعت السكربت.`,
            cs: R`ده نفس فكرة «MIME type ← برنامج» في المتصفح و [[xdg-mime]] في لينكس: طبقتين، الامتداد بيشاور على نوع، والنوع بيشاور على أمر.`,
          },
          desc: R`لما تدوس دبل كليك على ملف أو تكتب [[start file.txt]]، ويندوز بيمشي خطوتين: **الامتداد** ([[.txt]]) مربوط بـ **نوع ملف** (file type، زي [[txtfile]])، و**النوع** ده ليه **أمر فتح** (open command). [[assoc]] بيوريك الخطوة الأولى، و [[ftype]] بيوريك التانية.

[[assoc .bat]] طبع [[.bat=batfile]]، و [[ftype batfile]] طبع [[batfile="%1" %*]]: يعني شغّل الملف نفسه ([[%1]]) وابعتله كل الـ arguments ([[%*]]). و [[assoc .js]] طبع [[.js=JSFile]]، و [[ftype JSFile]] طبع [[JSFile=C:\Windows\System32\WScript.exe "%1" %*]]: فدبل كليك على [[app.js]] بيشغّله بـ Windows Script Host مش node.

[[assoc]] من غير حاجة بيطبع كل الروابط (على جهاز التجربة [[580]] سطر)، فبتفلترها بـ [[findstr /i /b /c:".zip="]]. والامتداد المش مربوط بيطبع [[File association not found for extension .nosuch]] و [[errorlevel]] [[1]]، والنوع المش موجود [[File type 'nosuchtype' not found or no open command associated with it.]] و [[errorlevel]] [[2]].

**الفخ الكبير:** [[assoc]] و [[ftype]] بيقروا الربط القديم بتاع النظام كله (الجزء اللي في [[HKLM\Software\Classes]]). أما البرنامج اللي **انت** اخترته من «Open with» أو من Settings فمتسجّل لكل يوزر في مكان تاني (اسمه UserChoice)، وده اللي بيكسب. عشان كده على ويندوز 11 [[assoc .txt]] طبع [[.txt=txtfilelegacy]] و [[ftype txtfilelegacy]] قال إن مفيش أمر فتح، ومع ذلك [[.txt]] بيتفتح عادي بـ Notepad الجديد.

والتغيير ([[assoc .ext=type]] و [[ftype type=command]]) محتاج CMD كأدمن وبيغيّر النظام كله، فمش متجرّب هنا: الشكل من توثيق Microsoft، وجرّبه في VM أو Windows Sandbox بس.`,
          example: R`assoc .txt
assoc .bat
ftype batfile
assoc | findstr /i /b /c:".js="
ftype JSFile
assoc .nosuch`,
          try: R`اعرف [[.bat]] و [[.cmd]] و [[.js]] و [[.vbs]] مربوطين بإيه، ولكل واحد اعرف أمر الفتح بـ [[ftype]]. أنهي واحد فيهم «خطر» لو حد بعتلك ملف بيه في إيميل؟`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[assoc .bat]] و [[ftype batfile]] و [[assoc .exe]] و [[ftype exefile]]. قبل ما تشغّل: إيه اللي جوه أمر الفتح بتاع ملف [[.exe]]؟`, done: R`[[.bat=batfile]] و [[batfile="%1" %*]] و [[.exe=exefile]] و [[exefile="%1" %*]]: الاتنين «شغّل الملف نفسه وابعتله الـ arguments». مفيش برنامج تاني بيفتحهم، وده الفرق بينهم وبين [[.txt]].`, sol: R`~~~cmd
assoc .bat & ftype batfile & assoc .exe & ftype exefile
~~~

~~~text الناتج
.bat=batfile
batfile="%1" %*
.exe=exefile
exefile="%1" %*
~~~

[[assoc]] بيربط الامتداد بـ «نوع»، و [[ftype]] بيقول النوع بيتفتح بإيه. [["%1" %*]] = «شغّل الملف نفسه ([[%1]]) وابعتله الـ arguments ([[%*]])»، يعني دبل كليك على [[.bat]] أو [[.exe]] = تشغيل كود. أما [[.txt]] فبيتفتح ببرنامج تاني (notepad)، والملف نفسه مبيشتغلش.` },
            { lvl: 'سريع', t: R`**قارن وقيس:** [[assoc .nosuch]] و [[ftype nosuchtype]]، وبعد كل واحد [[echo %errorlevel%]]. وبعدين [[assoc txt]] (من غير نقطة).`, done: R`[[File association not found for extension .nosuch]] بكود [[1]]، و [[File type 'nosuchtype' not found or no open command associated with it.]] بكود [[2]]، و [[assoc txt]] قال [[File association not found for extension txt]] بكود [[1]]: النقطة جزء من الاسم. والحروف مش فارقة: [[assoc .TXT]] طبع [[.TXT=txtfilelegacy]].`, sol: R`~~~bat a2.bat
@echo off
assoc .nosuch
echo rc=%errorlevel%
ftype nosuchtype
echo rc=%errorlevel%
assoc txt
echo rc=%errorlevel%
assoc .TXT
~~~

~~~text الناتج
File association not found for extension .nosuch
rc=1
File type 'nosuchtype' not found or no open command associated with it.
rc=2
File association not found for extension txt
rc=1
.TXT=txtfilelegacy
~~~

الكودين مختلفين (1 و 2) فتقدر تفرّق في سكربت. [[assoc txt]] من غير نقطة بيدوّر على امتداد اسمه [[txt]] حرفيًا ومش هيلاقيه. والحروف مش فارقة، بس [[assoc]] بيرجّع الاسم بالشكل اللي انت كتبته ([[.TXT]]).` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** كام امتداد مربوط عندك؟ وكام نوع ليه أمر فتح؟ [[assoc | find /c "="]] و [[ftype | find /c "="]]. وبعدين لاقي كل الأنواع اللي بتفتح بـ notepad: [[ftype | findstr /i notepad]].`, done: R`طلعلك رقمين (على جهاز التجربة [[580]] و [[619]]: الأنواع أكتر من الامتدادات لأن فيه أنواع بتتستخدم من غير امتداد). وسطور notepad زي [[scriptletfile="C:\Windows\System32\NOTEPAD.EXE" "%1"]].`, sol: R`~~~cmd
assoc | find /c "="
ftype | find /c "="
ftype | findstr /i notepad
~~~

~~~text الناتج (جهاز التجربة، والأرقام بتفرق من جهاز لجهاز ومن وقت للتاني)
579
625
scriptletfile="C:\Windows\System32\NOTEPAD.EXE" "%1"
Windows.CompositeFont="%SystemRoot%\System32\notepad.exe" "%1"
~~~

الأنواع ([[625]]) أكتر من الامتدادات ([[579]]) لأن فيه أنواع مش مربوطة بامتداد بتستخدمها البرامج من جوه. و [[find /c "="]] بيعدّ السطور اللي فيها [[=]]، وكل سطر في الاتنين شكله [[اسم=قيمة]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** عايز تعرف [[.md]] مربوط بإيه: [[assoc | findstr /i /b ".md"]]. طلعلك سطر لامتداد تاني خالص. ليه؟ وصلّح.`, done: R`[[findstr]] من غير [[/c:]] بيدوّر على [[.md]] في **أول** السطر، فطلّع كمان [[.mdp=...]] (أي امتداد بيبدأ بـ md). [[assoc | findstr /i /b /c:".md="]] بيدوّر على الامتداد بالظبط، ولو مش مربوط بيرجّع [[errorlevel]] [[1]] ومبيطبعش حاجة. أو أسهل: [[assoc .md]].`, sol: R`~~~bat a4.bat
@echo off
assoc | findstr /i /b ".md"
assoc | findstr /i /b /c:".md="
echo rc=%errorlevel%
assoc .md
echo rc=%errorlevel%
~~~

~~~text الناتج
.mdp=...
rc=1
File association not found for extension .md
rc=1
~~~

(خبّيت اسم البرنامج اللي ماسك [[.mdp]] على جهاز التجربة.) [[/b ".md"]] = «السطر بيبدأ بـ [[.md]]»، و [[.mdp]] بيبدأ بيها برضه. [[=]] في آخر النمط بيقفل الامتداد: [[.md=]] بس. وعلى جهاز التجربة [[.md]] مش مربوط خالص، والطريقتين قالوا كده بكود 1. [[assoc .md]] أوضح وأقصر.` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** [[echo console.log("hi from node")> hello.js]]، وبعدين [[cscript //nologo hello.js]] (ده نفس Windows Script Host اللي [[JSFile]] مربوط بيه، بس بيطبع في الكونسول بدل نافذة)، وبعدين [[node hello.js]]. وبص على [[echo %PATHEXT%]].`, done: R`[[cscript]] طبع [[hello.js(1, 1) JavaScript runtime error: 'console' is undefined]]، و [[node]] طبع [[hi from node]]. و [[PATHEXT]] فيه [[.JS]]، يعني لو كتبت [[hello]] بس في الفولدر ده (أو دُست دبل كليك) هيشتغل بـ WScript مش node. عشان كده دايمًا اكتب [[node hello.js]] صريحة.`, sol: R`~~~cmd
echo console.log("hi from node")> hello.js
cscript //nologo hello.js
node hello.js
echo %PATHEXT%
~~~

~~~text الناتج
C:\lab\hello.js(1, 1) JavaScript runtime error: 'console' is undefined

hi from node
.COM;.EXE;.BAT;.CMD;.VBS;.VBE;.JS;.JSE;.WSF;.WSH;.MSC;.CPL
~~~

Windows Script Host بيشغّل JScript قديم مفيهوش [[console]]، فنفس الملف اشتغل بـ node وفشل بـ WSH. و [[assoc .js]] = [[JSFile]] و [[ftype JSFile]] = [[C:\Windows\System32\WScript.exe "%1" %*]]، و [[.JS]] في [[PATHEXT]]، فكتابة [[hello]] لوحدها أو دبل كليك بيشغّل WSH مش node. وده كمان سبب إن ملفات [[.js]] في إيميل خطيرة على ويندوز: دبل كليك = تشغيل.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** ليه [[assoc .txt]] بيقول [[txtfilelegacy]] و [[ftype txtfilelegacy]] بيقول مفيش أمر فتح، والملف بيفتح عادي؟ دوّر بـ [[reg query]] (قراية بس): [[reg query HKLM\Software\Classes\.txt /ve]] و [[reg query HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\FileExts\.txt\UserChoice /v ProgId]].`, done: R`الأول طبع [[(Default)    REG_SZ    txtfilelegacy]] (ده اللي [[assoc]] بيقراه)، والتاني طبع [[ProgId    REG_SZ    AppX...]] (اختيار اليوزر لـ Notepad الجديد). فهمت إن [[assoc]] بيوريك ربط النظام القديم، والـ UserChoice هو اللي بيكسب، وده بيتغيّر من Settings ‹ Default apps مش من CMD.`, sol: R`~~~cmd
reg query HKLM\Software\Classes\.txt /ve
reg query HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\FileExts\.txt\UserChoice /v ProgId
~~~

~~~text الناتج
HKEY_LOCAL_MACHINE\Software\Classes\.txt
    (Default)    REG_SZ    txtfilelegacy

HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer\FileExts\.txt\UserChoice
    ProgId    REG_SZ    AppX4ztfk9wxr86nxmzzq47px0nh0e58b8fw
~~~

[[assoc]] بيقرا الأول ([[HKLM\Software\Classes]])، و Explorer بيقرا الـ UserChoice الأول لو موجود، وهنا هو Notepad الجديد (تطبيق AppX ليه أمر فتح خاص بيه مش في [[ftype]]). عشان كده الملف بيفتح عادي مع إن [[ftype txtfilelegacy]] بيقول مفيش أمر. والـ UserChoice محمي بـ hash، فبيتغيّر من Settings ‹ Apps ‹ Default apps مش بـ [[assoc]] ولا [[reg add]]. ([[reg query]] قراية بس، ومغيرتش حاجة.)` },
          ],
          deep: {
            why: R`ملف بيتفتح ببرنامج غلط، أو [[start report.pdf]] في سكربت بيفتح حاجة غريبة على جهاز زميلك، أو حد بعتلك [[invoice.js]] وعايز تعرف الدبل كليك عليه هيعمل إيه قبل ما تجرّب. [[assoc]] و [[ftype]] بيردوا في ثانية، ومن غير ما تفتح Settings.`,
            how: R`ويندوز بيقرا الربط من الـ registry تحت [[Classes]]: مفتاح باسم الامتداد ([[.bat]]) قيمته الافتراضية اسم النوع ([[batfile]])، ومفتاح باسم النوع جواه [[shell\open\command]] فيه أمر الفتح. [[assoc]] بيقرا الأول و [[ftype]] بيقرا التاني، الاتنين أوامر جوه cmd.exe نفسه ([[where assoc]] قال [[INFO: Could not find "assoc".]]).

جوه أمر الفتح: [[%1]] اسم الملف اللي اتداس عليه، و [[%*]] كل الـ arguments. والـ help بيقول كمان إن [[%2]] أول parameter و [[%~2]] كل اللي من التاني وطالع.

اللي بيحصل لما تكتب [[hello]] من غير امتداد: CMD بيجرّب الامتدادات اللي في [[PATHEXT]] بالترتيب ([[.COM;.EXE;.BAT;.CMD;.VBS;.VBE;.JS;...]])، ولما يلاقي [[hello.js]] بيفتحه بالربط بتاعه. وفوق الربط القديم ده، ويندوز 8 وأحدث بيحفظ اختيار كل يوزر في UserChoice (تحت [[HKCU]]) بـ hash محمي، فمينفعش برنامج يغيّره من ورا ضهرك، ومينفعش [[assoc]] يغيّره.`,
            when: R`لما ملف بيتفتح غلط، أو قبل ما تكتب [[start file.ext]] في سكربت لحد تاني، أو وانت بتحقق في ملف مشبوه (إيه اللي هيشغّله؟). والتغيير بـ [[assoc]] و [[ftype]] بس في ماكينة بتجهزها كأدمن (VM أو صورة شركة)، مش على جهازك اليومي: اختيار البرنامج الافتراضي لنفسك من Settings.`,
            mistakes: R`تفتكر [[assoc .txt]] بيقولك البرنامج اللي هيفتح (هو بيقول الربط القديم، والـ UserChoice ممكن يكون غيره). تكتب [[assoc txt]] من غير نقطة فيقول مش موجود. تفلتر بـ [[findstr /b ".md"]] فيجيبلك [[.mdp]] كمان. تشغّل [[assoc .ext=]] (فاضية) فاكر إنها بتعرض، وهي **بتمسح** الربط (من الـ help: Specify nothing for the file type and the command will delete the association). أو تفتكر [[app.js]] هيشتغل بـ node لو دُست عليه.`
          },
          teach: R`## الفكرة

ويندوز بيعرف يفتح الملف بأنهي برنامج على خطوتين:

~~~text
.txt   ──assoc──▶   txtfile   ──ftype──▶   "C:\Windows\system32\NOTEPAD.EXE" %1
الامتداد            نوع الملف              أمر الفتح
~~~

[[assoc]] (من association) بيوريك الخطوة الأولى، و [[ftype]] (من file type) التانية. الاتنين أوامر جوه CMD (مش ملفات exe)، والقراية منهم آمنة ومش محتاجة أدمن. كل اللي تحت اتشغّل فعلًا في CMD عادي على ويندوز 11 (build 26300)، والتغيير بس من الوثائق.

---

## ١. [[assoc .txt]]

~~~cmd
assoc .txt
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
.txt=txtfilelegacy
~~~

الشكل [[امتداد=نوع]]. الحروف مش فارقة ([[assoc .TXT]] طبع [[.TXT=txtfilelegacy]])، بس النقطة لازم: [[assoc txt]] طبع [[File association not found for extension txt]].

الاسم [[txtfilelegacy]] غريب، وده أول دليل على الفخ اللي في الخطوة ٦.

---

## ٢. [[assoc .bat]] و [[ftype batfile]]

~~~cmd
assoc .bat
ftype batfile
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
.bat=batfile
batfile="%1" %*
~~~

نقرا أمر الفتح:

| الحتة | معناها |
|---|---|
| [["%1"]] | اسم الملف اللي اتداس عليه، بين علامات تنصيص عشان المسافات |
| [[%*]] | كل الـ arguments اللي اتبعتت بعده |

يعني «شغّل الملف نفسه». ونفس الكلام لـ [[.cmd=cmdfile]] و [[.exe=exefile]] و [[.com=comfile]]: كلهم [["%1" %*]]. دول الملفات اللي بتشتغل لوحدها، وعشان كده خطر تفتحها من إيميل.

---

## ٣. [[assoc]] كلها، وفلترها صح

~~~cmd
assoc | find /c "="
ftype | find /c "="
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
580
619
~~~

[[assoc]] من غير حاجة بيطبع كل الروابط، سطر لكل امتداد. فبتدوّر بـ [[findstr]]:

~~~cmd
assoc | findstr /i /b /c:".js="
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
.js=JSFile
~~~

| الحتة | ليه |
|---|---|
| [[/i]] | من غير فرق بين كابيتال وسمول |
| [[/b]] | السطر لازم **يبدأ** بيها |
| [[/c:".js="]] | النص بالظبط ومعاه [[=]]، عشان ميجيبش [[.jse]] أو [[.json]] |

من غير [[=]] الفلتر بيمسك أي امتداد بيبدأ بنفس الحروف: [[assoc | findstr /i /b ".md"]] طلّع امتداد [[.mdp]] لبرنامج تاني، مع إن [[.md]] نفسه مش مربوط خالص.

---

## ٤. [[ftype JSFile]]: الفخ بتاع [[.js]]

~~~cmd
ftype JSFile
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
JSFile=C:\Windows\System32\WScript.exe "%1" %*
~~~

[[.js]] مربوط بـ **Windows Script Host** (برنامج قديم من ويندوز بيشغّل JScript)، مش node. ولأن [[PATHEXT]] فيه [[.JS]]:

~~~text اتشغّل فعلًا: echo %PATHEXT%
.COM;.EXE;.BAT;.CMD;.VBS;.VBE;.JS;.JSE;.WSF;.WSH;.MSC;.CPL
~~~

فلو كتبت [[hello]] بس في فولدر فيه [[hello.js]]، أو دُست عليه دبل كليك، هيتفتح بـ WScript. جربت نفس المحرّك في الكونسول بـ [[cscript]] (أخو WScript اللي بيطبع في CMD بدل نافذة):

~~~cmd
echo console.log("hi from node")> hello.js
cscript //nologo hello.js
node hello.js
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
hello.js(1, 1) JavaScript runtime error: 'console' is undefined
hi from node
~~~

[[console]] مش موجود هناك لأنه مش node. الدرس: اكتب [[node hello.js]] دايمًا صريحة. ونفس الفكرة بتخلي [[.js]] و [[.vbs]] في مرفق إيميل خطر: دبل كليك = تشغيل.

---

## ٥. لو الحاجة مش موجودة

~~~cmd
assoc .nosuch
echo %errorlevel%
ftype nosuchtype
echo %errorlevel%
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
File association not found for extension .nosuch
1
File type 'nosuchtype' not found or no open command associated with it.
2
~~~

[[assoc]] بيرجّع [[1]] و [[ftype]] بيرجّع [[2]]، فتقدر تكتب في سكربت: [[assoc .pdf >nul 2>&1 || echo مفيش برنامج للـ PDF]].

---

## ٦. الفخ: [[assoc]] مش دايمًا هو اللي بيحكم

~~~cmd
ftype txtfilelegacy
ftype htmlfile
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
File type 'txtfilelegacy' not found or no open command associated with it.
htmlfile="C:\Program Files\Internet Explorer\iexplore.exe" %1
~~~

يعني حسب [[assoc]] و [[ftype]]: [[.txt]] ملوش أمر فتح، و [[.html]] بيفتح بـ Internet Explorer. والحقيقة إن الاتنين بيتفتحوا بـ Notepad الجديد والمتصفح الافتراضي. ليه؟

[[assoc]] و [[ftype]] بيقروا ربط **النظام** القديم ([[HKLM\Software\Classes]]). أما البرنامج اللي اخترته انت من «Open with ‹ Always» أو من Settings فمتسجّل لكل يوزر في مفتاح اسمه **UserChoice**، وده اللي بيكسب. شفته بـ [[reg query]] (قراية بس):

~~~cmd
reg query HKLM\Software\Classes\.txt /ve
reg query HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\FileExts\.txt\UserChoice /v ProgId
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe (الـ ProgId متقصّر)
HKEY_LOCAL_MACHINE\Software\Classes\.txt
    (Default)    REG_SZ    txtfilelegacy

HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer\FileExts\.txt\UserChoice
    ProgId    REG_SZ    AppX...
~~~

وكمان: [[assoc .py]] قال [[File association not found for extension .py]] مع إن Python متسطّب على الجهاز، لأنه اتسطّب لليوزر بس مش للنظام كله. فـ [[assoc]] مفيد يقولك «فيه ربط قديم بيعمل إيه»، بس مش آخر كلمة.

---

## ٧. التغيير (من الوثائق، مش متجرّب)

| الأمر | بيعمل إيه |
|---|---|
| [[assoc .log=txtfile]] | يربط [[.log]] بنوع [[txtfile]] |
| [[ftype PyLab="C:\Python\python.exe" "%1" %*]] | يعمل نوع جديد بأمر فتح |
| [[assoc .log=]] | **بيمسح** الربط (مش بيعرضه!) |

الاتنين محتاجين CMD كأدمن، وبيغيّروا الجهاز لكل اليوزرز، وأي اختيار في UserChoice هيفضل غالب عليهم. عشان كده مش متشغّلين هنا: الشكل من [[assoc /?]] و [[ftype /?]] وتوثيق Microsoft. لو عايز تجرّب، في Windows Sandbox أو VM. ولنفسك: Settings ‹ Apps ‹ Default apps.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| الامتداد مربوط بإيه | [[assoc .txt]] |
| النوع بيتفتح بإيه | [[ftype txtfile]] |
| دوّر على امتداد في اللستة | [[assoc | findstr /i /b /c:".js="]] |
| اختيار اليوزر الحقيقي | [[reg query ...\FileExts\.txt\UserChoice /v ProgId]] |
| غيّر (أدمن، VM بس) | [[assoc .ext=type]] و [[ftype type=command]] |

المقابل: في PowerShell مفيش cmdlet مباشر، بتستخدم [[cmd /c assoc .txt]] أو تقرا الـ registry بـ [[Get-ItemProperty]]. وفي لينكس [[xdg-mime query default text/plain]]، وفي الماك [[duti]] (برنامج منفصل).`,
          lines: [
            R`بيطبع الامتداد ده مربوط بأنهي نوع ملف، بالشكل [[امتداد=نوع]]. على ويندوز 11 طلع [[.txt=txtfilelegacy]]، ودي أول علامة إن الربط القديم مش هو اللي بيفتح الملف فعلًا (الـ UserChoice بتاع اليوزر هو اللي بيكسب).`,
            R`[[.bat=batfile]]: ملفات batch ليها نوع اسمه [[batfile]]. اكتب الامتداد بالنقطة، والحروف مش فارقة.`,
            R`بيطبع أمر الفتح بتاع النوع: [[batfile="%1" %*]]، يعني شغّل الملف نفسه ([[%1]]) بكل الـ arguments ([[%*]]). مفيش برنامج وسيط، وده سبب إن [[.bat]] في إيميل خطر.`,
            R`[[assoc]] لوحده بيطبع كل الروابط (مئات السطور)، و [[findstr /i /b /c:".js="]] بيسيب السطر اللي بيبدأ بـ [[.js=]] بالظبط. الـ [[=]] مهمة عشان ميجيبش [[.jse]] و [[.json]].`,
            R`طبع [[JSFile=C:\Windows\System32\WScript.exe "%1" %*]]: ملفات [[.js]] بتتفتح بـ Windows Script Host مش node. فدبل كليك على [[app.js]] (أو كتابة [[app]] بس، لأن [[.JS]] في [[PATHEXT]]) مش هيشغّل كود node.`,
            R`امتداد مش مربوط بحاجة بيطبع [[File association not found for extension .nosuch]] و [[errorlevel]] [[1]]. ولو [[ftype]] على نوع مش موجود، الرسالة [[File type '...' not found or no open command associated with it.]] و [[errorlevel]] [[2]].`,
          ],
          sol: R`اتشغّل في CMD عادي على ويندوز 11:

[[assoc .bat]] ← [[.bat=batfile]] و [[ftype batfile]] ← [[batfile="%1" %*]]. و [[assoc .cmd]] ← [[.cmd=cmdfile]] و [[ftype cmdfile]] ← [[cmdfile="%1" %*]]. و [[assoc .js]] ← [[.js=JSFile]] و [[ftype JSFile]] ← [[JSFile=C:\Windows\System32\WScript.exe "%1" %*]]. و [[assoc .vbs]] ← [[.vbs=VBSFile]] و [[ftype VBSFile]] ← [[VBSFile="%SystemRoot%\System32\WScript.exe" "%1" %*]].

الأربعة خطر في إيميل: [[.bat]] و [[.cmd]] بيشتغلوا بنفسهم، و [[.js]] و [[.vbs]] بيشغّلهم Windows Script Host، يعني دبل كليك = الكود اشتغل على جهازك. والتغيير ([[assoc .ext=type]]) من الوثائق ومحتاج أدمن، فمش متجرّب هنا.`,
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
assoc .bat
ftype batfile
assoc .nosuch_lab
echo assoc missing=%errorlevel%
ftype nosuchtype_lab
echo ftype missing=%errorlevel%
exit /b 0`, expect: [R`.bat=batfile`, R`batfile="%1" %*`, R`File association not found for extension .nosuch_lab`, R`assoc missing=1`, R`ftype missing=2`] },
          ],
        }
      ]
    }
]);
