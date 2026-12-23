// تكملة تاب cmd: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/cmd/01.js (شرح حقول الدرس في أوله)
MORE("cmd", [
    {
      t: "مطبّات CMD: اللي بيحصل فعلًا",
      pre: ["cmd/for /f", "cmd/if و errorlevel"],
      l: 2,
      time: R`حوالي ساعتين`,
      goal: [
        R`تعرف المطبّات اللي بتوقّع سكربتات batch في الشغل الحقيقي، قبل ما توقّعك.`,
        R`تشوف كل مطب بعينك: الأمر، والناتج الغلط، والإصلاح، والناتج الصح.`,
        R`تقرا كود الخروج صح لكل أداة، مش بقاعدة واحدة للكل.`,
        R`تعرف الفرق بين «الأمر نجح» و«اللي انت عايزه حصل».`,
      ],
      use: {
        prog: R`كل مطب هنا بيعدّي في التجربة على جهازك ويقع عند حد تاني: إعدادات تاريخ مختلفة، أو ملف اسمه فيه مسافة، أو ساعة قبل ١٠ الصبح.`,
        net: R`درس ping في الآخر بيوريك إن «الجهاز بيرد» مش معناها إن الخدمة شغالة. ودي أهم حاجة في تشخيص أي شبكة.`,
        work: R`سكربت backup اتعمل الساعة ٢ بالليل بملف اسمه فيه مسافة. أو سكربت deploy قال «فشل» على نسخة ناجحة. دول بيحصلوا فعلًا.`,
        cs: R`أغلب المطبّات دي سببها إن CMD أقدم من القواعد اللي اتعودت عليها: أسماء ملفات ٨.٣ من أيام DOS، وأرقام octal من C، وتعابير regex ناقصة.`,
      },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`راجع سكربتاتك`, what: R`افتح أي [[.bat]] عندك (أو من مشروع قديم) ودوّر على: [[if %VAR%==]] من غير علامات تنصيص، و [[%time%]] أو [[%date%]] في اسم ملف، و [[if errorlevel 1]] أو [[||]] بعد [[robocopy]]، و [[del *.xxx]] بامتداد ٣ حروف، و [[set /a]] على قيمة جاية من تاريخ. كل واحدة فيهم درس هنا. استخدم [[findstr /n]] عشان تطلّع رقم السطر.`, done: R`ملف ملاحظات فيه كل مطب لقيته برقم سطره واسم الدرس، وكل واحد اتصلّح واتجرّب بالحالة اللي كانت بتوقعه (قيمة فاضية، الساعة ٩، الشهر ٠٨، ملف زيادة في الهدف).`, sol: R`**السكربت القديم اللي هنراجعه** (باك أب صغير). [[T]] و [[MONTH]] بيتاخدوا من [[%time%]] و [[%date%]]، إلا لو اتحطوا من بره. ده بيخليني أجرّب «الساعة ٩» و «شهر ٨» من غير ما أستنى:

~~~batch old.bat
@echo off
setlocal
if not defined T set "T=%time%"
if not defined MONTH set "MONTH=%date:~4,2%"
if %1==prod echo target: prod
set /a NEXT=%MONTH%+1
set "DEST=bk-%T:~0,2%"
robocopy src "%DEST%" /E >nul || (echo FAILED& exit /b 1)
del /q "%DEST%\*.log"
echo ok next-month=%NEXT% dest=[%DEST%]
~~~

**الخطوة ١: دوّر بـ [[findstr /n]].** ملف بيدوّر على شكل كل مطب ويطبع رقم السطر:

~~~batch find-traps.bat
@echo off
findstr /n /r /i /c:"if  *%%[0-9a-z]*==" /c:"set  */a.*%%[a-z]*%%" /c:"robocopy.*||" /c:"del .*\*\.[a-z][a-z][a-z]\>" /c:"%%[a-z]*:~0,2%%" %1
~~~

~~~text الناتج (اتشغّل فعلًا)
> find-traps.bat old.bat
5:if %1==prod echo target: prod
6:set /a NEXT=%MONTH%+1
7:set "DEST=bk-%T:~0,2%"
8:robocopy src "%DEST%" /E >nul || (echo FAILED& exit /b 1)
9:del /q "%DEST%\*.log"
~~~

- [[%%]] جوه الـ [[.bat]] = [[%]] واحدة توصل لـ findstr. على سطر الأوامر كانت هتتفك.
- [[ *]] بعد مسافة = «مسافة أو أكتر» (findstr معندوش [[+]]).
- [[\>]] = آخر كلمة، فـ [[*.log]] بتتطابق و [[*.logx]] لأ.

**الخطوة ٢: ملف الملاحظات** (كل سطر لقيته واسم الدرس):

~~~text notes.txt
old.bat
5  if %1==prod            -> "المتغير الفاضي وقّف السكربت": من غير argument السكربت بيقع
6  set /a %MONTH%+1       -> "08 و 09 مش أرقام": في أغسطس وسبتمبر Invalid number
7  %T:~0,2% في اسم فولدر  -> "%time% فيه مسافة": قبل الساعة 10 الاسم "bk- 9"
8  robocopy ... ||        -> "robocopy نجح وسكربتك قال فشل": كود 2 أو 3 = FAILED
9  del /q *.log           -> "del *.htm بيمسح .html كمان": بيمسح app.logx
~~~

**الخطوة ٣: النسخة المصلَّحة:**

~~~batch fixed.bat
@echo off
setlocal
if not defined T set "T=%time%"
if not defined MONTH set "MONTH=%date:~4,2%"
if "%~1"=="prod" echo target: prod
set /a NEXT=1%MONTH%-100+1
set "HH=%T:~0,2%"
set "DEST=bk-%HH: =0%"
robocopy src "%DEST%" /E >nul
if errorlevel 8 (echo FAILED& exit /b 1)
for %%F in ("%DEST%\*.log") do if /i "%%~xF"==".log" del "%%F"
echo ok next-month=%NEXT% dest=[%DEST%]
~~~

**الخطوة ٤: جرّب الحالات اللي كانت بتوقّعه.** كل تشغيلة في [[cmd /c]] لوحدها، علشان لو السكربت وقع ميوقّفش الاختبار:

~~~batch cases.bat
@echo off
rem run the same 4 cases on old.bat and fixed.bat, each in its own cmd so a crash does not stop the rest
for %%s in (old fixed) do (
    echo ===== %%s.bat
    if exist bk-* for /d %%d in (bk-*) do rd /s /q "%%d"
    echo --- case 1: no argument
    cmd /c "set "T=10:15:00.00"& set "MONTH=11"& %%s.bat"
    echo --- case 2: 9 in the morning, month 08, extra file in the target
    mkdir "bk- 9" 2>nul & mkdir "bk-09" 2>nul
    echo extra> "bk- 9\extra.txt"
    echo extra> "bk-09\extra.txt"
    cmd /c "set "T= 9:05:00.00"& set "MONTH=08"& %%s.bat prod"
    echo exit=!errorlevel!
    echo --- what is in each target folder
    for /d %%d in (bk-*) do (echo [%%d]& dir /b "%%d")
)
~~~

~~~text الناتج (اتشغّل فعلًا: cmd /v:on /c cases.bat)
===== old.bat
--- case 1: no argument
echo was unexpected at this time.
--- case 2: 9 in the morning, month 08, extra file in the target
target: prod
Invalid number.  Numeric constants are either decimal (17),
hexadecimal (0x11), or octal (021).
FAILED
exit=1
--- what is in each target folder
[bk- 9]
app.log
app.logx
data.txt
extra.txt
[bk-09]
extra.txt
===== fixed.bat
--- case 1: no argument
ok next-month=12 dest=[bk-10]
--- case 2: 9 in the morning, month 08, extra file in the target
target: prod
ok next-month=9 dest=[bk-09]
exit=0
--- what is in each target folder
[bk- 9]
extra.txt
[bk-09]
app.logx
data.txt
extra.txt
[bk-10]
app.logx
data.txt
~~~

**القديم وقع في الأربعة:**
- من غير argument: السطر بقى [[if ==prod]] فطلع [[echo was unexpected at this time.]] ووقف.
- [[08]] طلّع [[Invalid number]]، و [[NEXT]] فضل فاضي.
- الباك أب راح لفولدر اسمه [[bk- 9]] بمسافة.
- [[robocopy]] نسخ صح (كود ٣: اتنسخ + فيه ملف زيادة)، والسكربت قال [[FAILED]] وخرج قبل التنضيف، فـ [[app.log]] فضل في الباك أب.

**والمصلَّح عدّى الأربعة:** [[bk-09]] فيه [[app.logx]] (اتساب) ومفيهوش [[app.log]] (اتمسح)، و [[next-month=9]]، والكود [[0]].

**ونفس الفحص على المصلَّح:**

~~~text الناتج
> find-traps.bat fixed.bat
6:set /a NEXT=1%MONTH%-100+1
7:set "HH=%T:~0,2%"
~~~

لسه بيطلّع سطرين، بس هما الشكل الآمن ([[1%MONTH%-100]] وبعدها تبديل المسافة في [[HH]]). يعني [[findstr]] بيشاور على السطور اللي **تستاهل تتقري**، والقرار بعد القراية. ولو عايز أداة بتحكم لوحدها، ده المشروع الكبير ([[lint.bat]]).` },
        { lvl: 'صغير', t: R`ملف التاريخ الثابت`, what: R`[[stamp.bat]] صغير بيتنادى بـ [[call stamp.bat]] من أي سكربت ويحط في [[STAMP]] تاريخ ووقت بشكل [[yyyyMMdd-HHmmss]] من [[Get-Date -Format]]، وبيتأكد من الشكل بـ [[findstr /r /x]] قبل ما يرجع، ولو PowerShell مش موجود بيخرج بـ [[1]] برسالة. من درس «%time% فيه مسافة».`, done: R`سكربت فيه [[call stamp.bat]] وفي السطر اللي بعده [[echo %STAMP%]] طبع حاجة زي [[20261103-183513]] وكود [[0]] (على سطر واحد [[%STAMP%]] بيتفك قبل الـ call، فاكتب [[call echo %^STAMP%]])، و [[if defined S]] بعدها قال إن المتغير المؤقت مااتسابش وراه (بفضل [[endlocal & set "STAMP=%S%"]] في سطر واحد).`, sol: R`~~~batch stamp.bat
@echo off
rem call stamp.bat   ->  STAMP=yyyyMMdd-HHmmss   (exit 1 if PowerShell is missing or the shape is wrong)
setlocal
set "S="
for /f "delims=" %%s in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmmss" 2^>nul') do set "S=%%s"
if not defined S (echo stamp.bat: could not run PowerShell 1>&2& endlocal & exit /b 1)
echo %S%| findstr /r /x "[0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]-[0-9][0-9][0-9][0-9][0-9][0-9]" >nul || (echo stamp.bat: unexpected stamp [%S%] 1>&2& endlocal & exit /b 1)
endlocal & set "STAMP=%S%"
exit /b 0
~~~

~~~batch use-stamp.bat
@echo off
call "%~dp0stamp.bat"
echo STAMP=%STAMP% exit=%errorlevel%
if defined S (echo S leaked) else (echo S not left behind)
~~~

~~~batch no-ps.bat (من غير PowerShell: PATH فاضي)
@echo off
set "PATH=C:\nothing-here"
call "%~dp0stamp.bat"
echo exit=%errorlevel% STAMP=[%STAMP%]
~~~

~~~text الناتج (اتشغّل فعلًا)
> use-stamp.bat
STAMP=20261223-083255 exit=0
S not left behind
> no-ps.bat
stamp.bat: could not run PowerShell
exit=1 STAMP=[]
~~~

- [[Get-Date -Format yyyyMMdd-HHmmss]] بيطلّع خانتين للساعة دايمًا ([[HH]] = ٠٠ لـ ٢٣)، فمفيش مسافة ولا [[:]] ولا [[/]]، ومش فارق إعدادات المنطقة.
- [[findstr /r /x]] بيتأكد إن الشكل ٨ أرقام وشرطة و ٦ أرقام بالظبط قبل ما يرجع. لو حاجة غريبة رجعت (رسالة خطأ مثلًا)، السكربت بيخرج بـ [[1]] بدل ما يحطها في اسم ملف.
- [[endlocal & set "STAMP=%S%"]] على **سطر واحد**: cmd بيفك [[%S%]] وقت قراية السطر (قبل [[endlocal]])، وبعدين [[endlocal]] بيمسح [[S]] و [[set]] بيعمل [[STAMP]] بره الـ setlocal. فاللي بينادي بياخد [[STAMP]] بس.
- الرسايل على stderr ([[1>&2]])، فلو حد عمل [[for /f]] على ناتج السكربت مش هتختلط بالقيمة.

**فخ على سطر واحد:**

~~~text الناتج
> call stamp.bat & echo one-line: [%STAMP%] & call echo with call: [%^STAMP%]
one-line: [%STAMP%]
with call: [20261223-083256]
~~~

السطر كله اتفك قبل ما [[stamp.bat]] يشتغل، و [[STAMP]] وقتها مكانش موجود فاتطبع زي ما هو. [[call echo %^STAMP%]] بيأجّل الفك لحد ما [[call]] تشتغل. جوه سكربت على سطرين مفيش المشكلة دي.

**ليلًا وصبحًا:** مقدرتش أغيّر ساعة الجهاز، فجرّبت الشكل على وقتين ثابتين:

~~~text الناتج
> powershell -NoProfile -Command "(Get-Date '2026-12-23 09:05:07').ToString('yyyyMMdd-HHmmss'); (Get-Date '2026-12-23 21:05:07').ToString('yyyyMMdd-HHmmss')"
20261223-090507
20261223-210507
~~~

نفس الطول ونفس الشكل.` },
        { lvl: 'متوسط', t: R`سكربت backup ما بيقعش`, what: R`[[robocopy]] لفولدر، باسم فيه التاريخ والوقت بشكل ثابت (stamp.bat)، وكود خروج صح ([[geq 8]] بس فشل)، ولوج بيتحفظ بـ [[>> log 2>&1]] بالترتيب الصح، و [[/L]] كـ dry-run. استخدم دروس ٣ و ٥ و ٧.`, done: R`اتشغّل الصبح وبالليل ونفس شكل الاسم، والتشغيلة التانية من غير تغيير كودها [[0]] والسكربت قال «مفيش جديد» مش «فشل»، ومصدر مش موجود طلّع [[16]] واتسجّل في اللوج مع رسالة robocopy نفسها.`, sol: R`~~~batch backup.bat
@echo off
setlocal
rem backup.bat SRC DST [/L]    exit: 0 ok or nothing new, robocopy code (8+) on failure, 2 usage
if "%~2"=="" (echo usage: backup.bat SRC DST [/L]& exit /b 2)
set "HERE=%~dp0"
call "%HERE%stamp.bat" || exit /b 1
if not exist "%HERE%logs" mkdir "%HERE%logs"
set "LOG=%HERE%logs\backup-%STAMP%.log"
set "DRY="
if /i "%~3"=="/L" set "DRY=/L"
>> "%LOG%" echo ===== %STAMP% "%~1" -^> "%~2" %DRY%
robocopy "%~1" "%~2" /E /R:1 /W:1 /NP %DRY% >> "%LOG%" 2>&1
set RC=%errorlevel%
>> "%LOG%" echo robocopy exit %RC%
if %RC% geq 8 (echo backup FAILED, robocopy code %RC%, see logs\backup-%STAMP%.log& exit /b %RC%)
if %RC%==0 (echo nothing new) else if defined DRY (echo dry run: would copy, code %RC%) else (echo copied, code %RC%)
exit /b 0
~~~

(و [[stamp.bat]] من المشروع اللي فات جنبه.)

~~~text الناتج (اتشغّل فعلًا)
> backup.bat work bk /L & echo exit=%errorlevel% & if exist bk (echo bk exists) else (echo bk not created)
dry run: would copy, code 1
exit=0
bk not created
> backup.bat work bk & echo exit=%errorlevel%
copied, code 1
exit=0
> backup.bat work bk & echo exit=%errorlevel%
nothing new
exit=0
> backup.bat nosuch bk & echo exit=%errorlevel%
backup FAILED, robocopy code 16, see logs\backup-20261223-083300.log
exit=16
> dir /b logs
backup-20261223-083257.log
backup-20261223-083259.log
backup-20261223-083300.log
~~~

واللوج بتاع التشغيلة الفاشلة:

~~~text logs\backup-20261223-083300.log
===== 20261223-083300 "nosuch" -> "bk"

-------------------------------------------------------------------------------
   ROBOCOPY     ::     Robust File Copy for Windows
-------------------------------------------------------------------------------

  Started : Wednesday, December 23, 2026 8:33:00 AM
   Source : C:\scratch\u18p\p3\nosuch\
     Dest : C:\scratch\u18p\p3\bk\

    Files : *.*

  Options : *.* /S /E /DCOPY:DA /COPY:DAT /NP /R:1 /W:1

------------------------------------------------------------------------------

2026/12/23 08:33:00 ERROR 2 (0x00000002) Accessing Source Directory C:\scratch\u18p\p3\nosuch\
The system cannot find the file specified.

robocopy exit 16
~~~

**ليه كل حتة:**
- **الكود:** [[if %RC% geq 8]] بس هو الفشل. التشغيلة التانية رجّعت [[0]] والسكربت قال [[nothing new]]، والأولى [[1]] وقال [[copied]]، والاتنين خرجوا [[0]].
- **اللوج:** [[>> "%LOG%" 2>&1]] بالترتيب ده، فرسالة robocopy نفسها ([[ERROR 2 ... Accessing Source Directory]]) دخلت الملف. لو الترتيب كان مقلوب كانت هتطلع على الشاشة وتضيع.
- **[[/R:1 /W:1]]:** robocopy افتراضيًا بيعيد المحاولة مليون مرة ويستنى ٣٠ ثانية بين كل مرة. من غيرهم ملف مقفول ممكن يعلّق الباك أب للأبد.
- **[[/NP]]** بيشيل نسب التقدّم اللي كانت هتملأ اللوج.
- **[[/L]]** = تجربة: نفس الكود ([[1]] = «هيتنسخ») و [[bk]] متعملش.
- **اسم اللوج** من [[stamp.bat]]، فشكله ثابت الصبح وبالليل (اتجرّب في المشروع اللي فات).` },
        { lvl: 'متوسط', t: R`فحص شبكة بتلات مستويات`, what: R`[[check.bat host port url]]: ping (بـ [[TTL=]] مش بالكود)، و TCP بـ [[Test-NetConnection]]، و HTTP بـ [[curl.exe -w "%{http_code}"]] وكود curl نفسه ([[28]] timeout و [[7]] refused)، وكل مستوى بيقول بيثبت إيه. من درس ٩.`, done: R`[[example.com 443]] على شبكة عادية المفروض يطلّع HTTP [[200]] وكود [[0]] (على جهاز التجربة ورا الـ VPN طلّع TCP [[True]] و HTTP [[000]] بكود curl [[28]] وكود [[1]]، والسكربت قال إن محدش رد في الوقت)، و [[192.0.2.1 47123]] طلّع HTTP [[000]] وكود [[1]] (والـ ping و TCP قالوا «موجود» على جهاز التجربة بسبب الـ VPN، والمستوى التالت هو اللي كشفه)، وبورت محلي مقفول طلّع كود curl [[7]] والسكربت قال «الجهاز موجود والخدمة واقفة».`, sol: R`~~~batch check.bat
@echo off
setlocal
rem check.bat host port url    exit 0 = the service answered with 2xx/3xx
if "%~3"=="" (echo usage: check.bat host port url& exit /b 2)
set "H=%~1"
set "P=%~2"
set "URL=%~3"

ping -n 1 -w 1000 %H% | find "TTL=" >nul
if errorlevel 1 (echo ping : no reply      ^(ICMP blocked, or nothing there^)) else (echo ping : reply         ^(something answers ICMP: not proof of a service^))

set "TCP="
for /f %%t in ('powershell -NoProfile -Command "(Test-NetConnection %H% -Port %P% -WarningAction SilentlyContinue).TcpTestSucceeded"') do set "TCP=%%t"
echo tcp  : %TCP%          ^(did something accept a TCP connection on %P%^)

curl.exe -s -m 8 -o NUL -w "%%{http_code}" "%URL%" > "%TEMP%\check-code.txt"
set CURLRC=%errorlevel%
set /p HTTP=<"%TEMP%\check-code.txt"
del "%TEMP%\check-code.txt"
echo http : %HTTP%           ^(curl exit %CURLRC%^)

if "%HTTP:~0,1%"=="2" (echo result: the service answers& exit /b 0)
if "%HTTP:~0,1%"=="3" (echo result: the service answers ^(redirect^)& exit /b 0)
set "WHY=no usable HTTP answer (curl exit %CURLRC%)"
if "%CURLRC%"=="7"  set "WHY=the host is there and refused the port: the service is stopped"
if "%CURLRC%"=="28" set "WHY=nothing answered in time: network, firewall or wrong address"
if "%CURLRC%"=="6"  set "WHY=the name does not resolve"
if "%CURLRC%"=="52" set "WHY=something accepted the connection and closed it with no answer: not your service"
if "%HTTP:~0,1%"=="4" set "WHY=the service answers with an error %HTTP%"
if "%HTTP:~0,1%"=="5" set "WHY=the service answers with an error %HTTP%"
echo result: %WHY%
exit /b 1
~~~

~~~text الناتج (اتشغّل فعلًا، على جهاز التجربة ورا الـ VPN)
> check.bat example.com 443 https://example.com/ & echo exit=%errorlevel%
ping : reply         (something answers ICMP: not proof of a service)
tcp  : True          (did something accept a TCP connection on 443)
http : 000           (curl exit 28)
result: nothing answered in time: network, firewall or wrong address
exit=1
> check.bat 192.0.2.1 47123 http://192.0.2.1/ & echo exit=%errorlevel%
ping : reply         (something answers ICMP: not proof of a service)
tcp  : True          (did something accept a TCP connection on 47123)
http : 000           (curl exit 52)
result: something accepted the connection and closed it with no answer: not your service
exit=1
> check.bat 127.0.0.1 47123 http://127.0.0.1:47123/ & echo exit=%errorlevel%
ping : no reply      (ICMP blocked, or nothing there)
tcp  : False          (did something accept a TCP connection on 47123)
http : 000           (curl exit 7)
result: the host is there and refused the port: the service is stopped
exit=1
> check.bat & echo exit=%errorlevel%
usage: check.bat host port url
exit=2
~~~

**المستويات التلاتة وكل واحد بيثبت إيه:**
- **ping** بـ [[find "TTL="]]: «فيه حاجة بترد على ICMP». على الجهاز ده كدب مع [[192.0.2.1]] (عنوان أمثلة مالوش وجود)، لأن الـ VPN بيرد على أي ping.
- **TCP** بـ [[Test-NetConnection]]: «فيه حاجة قبلت اتصال على البورت». كدب برضه مع [[192.0.2.1]]، ونفس السبب.
- **HTTP** بـ [[curl.exe]]: «الخدمة نفسها ردّت». ده بس اللي القرار بيتاخد منه، فالكدب في الأولين مأثرش على النتيجة.

**البورت المحلي المقفول** هو الحالة اللي الـ VPN ملوش دعوة بيها: TCP [[False]] و curl [[7]] (refused)، والسكربت قال إن الخدمة واقفة.

**[[example.com]]:** على شبكة عادية المفروض HTTP [[200]] وكود [[0]]. هنا الـ VPN قبل TCP ومعدّاش الطلب، فـ curl خلص بعد ٨ ثواني بـ [[28]]. ودي نفسها حالة حقيقية: «البورت مفتوح» من غير خدمة بترد.

**تفاصيل في الكود:**
- كود curl مش بيوصل من جوه [[for /f]]، فالناتج بيتكتب في ملف مؤقت، و [[set CURLRC=%errorlevel%]] بعد curl على طول، وبعدين [[set /p HTTP=<file]].
- [[%%{http_code}]] بـ [[%%]] جوه الـ [[.bat]].
- [[WHY]] ليه قيمة افتراضية قبل الحالات المعروفة. أول نسخة مكانش فيها [[52]]، فطبعت [[http : 000]] وخرجت من غير سبب.
- و [[127.0.0.1]] نفسه: الـ ping رد مرة ومردش مرة على نفس الجهاز في نفس الساعة (درس «ping نجح ومفيش جهاز»)، فمحدش ياخد المستوى الأول كدليل.` },
        { lvl: 'كبير', t: R`linter للـ batch`, what: R`[[lint.bat file.bat]] بيدوّر بـ [[findstr /n]] على مطبات الوحدة: [[if %X%==]] من غير تنصيص، و [[if errorlevel 0]]، و [[robocopy ... ||]]، و [[%time%]] أو [[%date%]] في سطر فيه [[>]] أو [[mkdir]]، و [[set /a]] على [[%date%]] أو [[%time%]]، و [[del *.xxx]]، و [[for /f]] من غير [[delims=]]. بيطبع رقم السطر واسم القاعدة واسم الدرس، ويخرج بـ [[1]] لو لقى حاجة و [[2]] لو الملف مش موجود، ومعاه فولدر [[fixtures]] فيه ملف «بايظ» وملف «سليم» و [[test-lint.bat]] بيطبع PASS أو FAIL.`, done: R`على ملف تجربة فيه ٤ مطبات طلّع [[4 issue(s)]] بأرقام السطور الصح ([[2:if %env%==prod echo prod]] مثلًا) وكود [[1]]، وعلى سكربت سليم [[0 issue(s)]] وكود [[0]]. وخلي بالك من فخ اتمسك وانا ببنيه: [[findstr /c:"%%time%%"]] جوه [[for /f ('...')]] بيتفك تاني في الـ cmd الجديد ويدوّر على الوقت الحالي، والحل [[/c:"%%time"]] من غير الـ [[%]] التانية.`, ext: R`زوّد [[/fix]] بيقترح السطر المصلَّح، وتشغيل على فولدر كامل بـ [[for /r]]، وخلّيه يشتغل في pre-commit hook على كل [[.bat]] متغيّر.`, sol: R`**التصميم:**
- كل قاعدة = ملف [[rules\NAME.txt]] فيه أشكال findstr (سطر لكل شكل)، و [[rules\index.txt]] بيقول اسم الدرس.
- الأشكال بتتقري بـ [[findstr /g:file]]، فالـ [[%]] اللي فيها مبتعديش على cmd خالص. ده بيحل أكبر مشكلة في الأداة دي (تحت).

~~~batch lint.bat
@echo off
setlocal
rem lint.bat file.bat     exit: 0 clean, 1 issues found, 2 usage or missing file
if "%~1"=="" (echo usage: lint.bat file.bat& exit /b 2)
if not exist "%~1" (echo no such file: %~1& exit /b 2)
set "F=%~f1"
set "R=%~dp0rules"
set n=0
rem every rules\NAME.txt holds findstr patterns (one per line); rules\index.txt says which lesson
for /f "usebackq tokens=1,* delims=|" %%a in ("%R%\index.txt") do call :rule "%%a" "%%b"
rem for /f without delims= : two stages, because findstr has no "and not"
for /f "delims=" %%L in ('findstr /n /r /i /c:"for  */f" "%F%" ^| findstr /v /i /c:"delims="') do (
    echo %%L   [for-f-no-delims] lesson: for /f eats lines
    set /a n+=1
)
echo %n% issue(s)
if %n% gtr 0 exit /b 1
exit /b 0

:rule
for /f "delims=" %%L in ('findstr /n /r /i /g:"%R%\%~1.txt" "%F%"') do (
    echo %%L   [%~1] lesson: %~2
    set /a n+=1
)
exit /b 0
~~~

~~~text rules\index.txt
if-unquoted|an empty variable stopped the script
errorlevel-0|errorlevel, unit 17
robocopy-or|robocopy succeeded and your script said failed
stamp-in-name|time has a space and date has a slash
set-a-date|08 and 09 are not numbers
del-ext3|del *.htm deletes .html too
~~~

~~~text rules\if-unquoted.txt
if  *%[^ ]*%==
if  *not  *%[^ ]*%==
~~~

~~~text rules\stamp-in-name.txt
> *"*[^ ]*%time
> *"*[^ ]*%date
mkdir.*%time
mkdir.*%date
~~~

~~~text باقي القواعد (كل سطر ملف لوحده)
errorlevel-0.txt   if  *errorlevel  *0\>
robocopy-or.txt    robocopy.*||
del-ext3.txt       del .*\*\.[a-z0-9][a-z0-9][a-z0-9]\>
set-a-date.txt     set  */a.*%date   و   set  */a.*%time
~~~

**الـ fixtures:**

~~~batch fixtures\bad.bat (٤ مطبات)
@echo off
if %env%==prod echo prod
robocopy src dst /E || echo FAILED
echo x > "log-%time%.txt"
del /q *.htm
~~~

~~~batch fixtures\good.bat (نفس الشغل بالشكل السليم)
@echo off
if "%env%"=="prod" echo prod
robocopy src dst /E
if errorlevel 8 echo FAILED
call stamp.bat
echo x > "log-%STAMP%.txt"
echo started at %time% >> run.log
for %%F in (*.htm) do if /i "%%~xF"==".htm" del "%%F"
for /f "usebackq delims=" %%L in ("list.txt") do echo %%L
~~~

~~~batch fixtures\more.bat (الأربع قواعد التانيين)
@echo off
if errorlevel 0 echo always
set /a m=%date:~4,2%+1
mkdir "backup-%date%"
for /f %%L in (list.txt) do echo %%L
~~~

~~~text الناتج (اتشغّل فعلًا)
> lint.bat fixtures\bad.bat & echo exit=%errorlevel%
2:if %env%==prod echo prod   [if-unquoted] lesson: an empty variable stopped the script
3:robocopy src dst /E || echo FAILED   [robocopy-or] lesson: robocopy succeeded and your script said failed
4:echo x > "log-%time%.txt"   [stamp-in-name] lesson: time has a space and date has a slash
5:del /q *.htm   [del-ext3] lesson: del *.htm deletes .html too
4 issue(s)
exit=1
> lint.bat fixtures\good.bat & echo exit=%errorlevel%
0 issue(s)
exit=0
> lint.bat fixtures\more.bat & echo exit=%errorlevel%
2:if errorlevel 0 echo always   [errorlevel-0] lesson: errorlevel, unit 17
4:mkdir "backup-%date%"   [stamp-in-name] lesson: time has a space and date has a slash
3:set /a m=%date:~4,2%+1   [set-a-date] lesson: 08 and 09 are not numbers
5:for /f %%L in (list.txt) do echo %%L   [for-f-no-delims] lesson: for /f eats lines
4 issue(s)
exit=1
> lint.bat nope.bat & echo exit=%errorlevel%
no such file: nope.bat
exit=2
~~~

- [[good.bat]] فيه [[echo started at %time% >> run.log]] ومطلعش: [[%time%]] في **محتوى** السطر مش في **اسم** الملف. أول شكل في [[stamp-in-name.txt]] بيدوّر على [[%time]] لازقة في اسم بعد [[>]]، من غير مسافة بينهم.
- [[for /f "usebackq delims="]] في good.bat عدّى المرحلة التانية ([[findstr /v "delims="]]).
- السطور مترتبة حسب القاعدة مش رقم السطر (٤ قبل ٣ في more.bat)، لأن كل قاعدة بتلف على الملف لوحدها.

~~~batch test-lint.bat
@echo off
setlocal
set fails=0
call :expect fixtures\bad.bat 1 "4 issue"
call :expect fixtures\good.bat 0 "0 issue"
call :expect fixtures\more.bat 1 "4 issue"
call :expect nope.bat 2 "no such file"
call "%~dp0lint.bat" fixtures\bad.bat | find "2:if %%env%%==prod echo prod" >nul && (echo PASS line number of the if) || (echo FAIL line number of the if& set /a fails+=1)
echo fails=%fails%
exit /b %fails%

:expect
call "%~dp0lint.bat" %1 > "%TEMP%\lint-out.txt"
set rc=%errorlevel%
find %3 "%TEMP%\lint-out.txt" >nul
if errorlevel 1 (echo FAIL %1: output has no %~3& set /a fails+=1& exit /b 0)
if not "%rc%"=="%~2" (echo FAIL %1: exit %rc%, want %~2& set /a fails+=1& exit /b 0)
echo PASS %1 exit %rc%, %~3
exit /b 0
~~~

~~~text الناتج (اتشغّل فعلًا)
PASS fixtures\bad.bat exit 1, 4 issue
PASS fixtures\good.bat exit 0, 0 issue
PASS fixtures\more.bat exit 1, 4 issue
PASS nope.bat exit 2, no such file
PASS line number of the if
fails=0
~~~

**٣ فخاخ وقعت فيها وأنا ببنيه:**

1. **[[%]] بتتفك تاني جوه [[for /f ('...')]]:** الأمر اللي بين [['...']] بيتشغّل في cmd جديد، والـ cmd ده بيفك [[%time%]] كمتغير:

~~~batch trap.bat
@echo off
echo --- findstr /c:"%%time%%" inside for /f
for /f "delims=" %%L in ('findstr /n /c:"%%time%%" fixtures\bad.bat') do echo %%L
echo --- findstr /c:"%%time" inside for /f
for /f "delims=" %%L in ('findstr /n /c:"%%time" fixtures\bad.bat') do echo %%L
~~~

~~~text الناتج
--- findstr /c:"%time%" inside for /f
--- findstr /c:"%time" inside for /f
4:echo x > "log-%time%.txt"
~~~

   الأولى دوّرت على الوقت الحالي ومالقتش حاجة. التانية من غير [[%]] الأخيرة، فمفيش متغير يتفك. والأحسن من الاتنين: الأشكال في ملف و [[/g:]]، زي ما الأداة عاملة.

2. **[[call]] بتفك [[%]] تاني في الـ arguments:** أول نسخة من [[index.txt]] كان فيها اسم الدرس [[%time% has a space and %date% has /]]، و [[call :rule "%%a" "%%b"]] فكّتهم:

~~~text الناتج (النسخة الأولانية)
4:echo x > "log-%time%.txt"   [stamp-in-name] lesson:  8:36:24.48 has a space and Wed 12/23/2026 has /
~~~

3. **[[)]] في اسم الدرس قفلت البلوك:** الاسم كان [[errorlevel (unit 17)]]. [[%~2]] بيتفك وقت قراية البلوك، فالـ [[)]] قفلت [[do (]] بدري، و [[set /a n+=1]] بقى أمر **بره** اللوب بيتنفذ مرة مع كل قاعدة، حتى لو ملقتش حاجة:

~~~text الناتج (النسخة الأولانية)
> lint.bat fixtures\bad.bat
... (٤ سطور)
5 issue(s)
> lint.bat fixtures\good.bat
1 issue(s)
~~~

   الاختبار هو اللي مسكها ([[FAIL fixtures\good.bat]]). شلت [[%]] والأقواس من أسامي الدروس.

**الشكل النهائي:** فولدر فيه [[lint.bat]] و [[rules]] و [[fixtures]] و [[test-lint.bat]]. قاعدة جديدة = ملف [[.txt]] وسطر في [[index.txt]] وسطر في fixture، من غير ما تلمس الكود.` },
        { lvl: 'فكرة', t: R`كتالوج مطباتك انت`, what: R`كل مرة سكربت يقع منك بسبب حاجة غريبة: اعمل منها «درس» صغير زي اللي هنا: الأمر، والناتج الحقيقي بالنص، والسبب، والإصلاح، وسطر ci بيثبت الإصلاح. انت اللي بتجمعهم من شغلك.`, done: R`٥ مطبات على الأقل، كل واحد فيه سكربت بيعيد المشكلة وسكربت بيثبت الإصلاح بـ PASS، ومحطوطين في ريبو بيتشغّل فيه الاختبار بأمر واحد.`, ext: R`زوّد كل مطب كقاعدة في [[lint.bat]]، أو ابعته كـ PR لتاب CMD في الموقع ده.`, sol: R`**الشكل:** فولدر لكل مطب، وجواه [[repro.bat]] (بيعيد المشكلة وبيخرج [[1]] لو لسه بتحصل) و [[fix.bat]] (بيخرج [[0]] لو الإصلاح شغّال). و [[run-all.bat]] بيشغّل الكل بأمر واحد. الخمس مطبات دول وقعت فيهم فعلًا وأنا بكتب حلول الوحدتين دول:

~~~batch run-all.bat
@echo off
setlocal
rem every folder = one trap: repro.bat must still show it (exit 1), fix.bat must hold (exit 0)
set fails=0
for /d %%d in ("%~dp0*") do call :one "%%d"
echo fails=%fails%
exit /b %fails%

:one
cmd /c ""%~1\repro.bat"" >nul
set R=%errorlevel%
cmd /c ""%~1\fix.bat"" >nul
set F=%errorlevel%
if "%R%%F%"=="10" (echo PASS %~n1) else (echo FAIL %~n1: repro exit %R%, fix exit %F%& set /a fails+=1)
exit /b 0
~~~

**١. echo-2-redirect**: [[echo 2> answer.txt]] بيسيب الملف فاضي.

~~~batch echo-2-redirect\repro.bat
@echo off
cd /d "%~dp0"
echo 2> answer.txt
for %%f in (answer.txt) do if %%~zf==0 (echo bug: answer.txt is empty& exit /b 1)
exit /b 0
~~~

~~~batch echo-2-redirect\fix.bat
@echo off
cd /d "%~dp0"
(echo 2)> answer.txt
set /p A=<answer.txt
if "%A%"=="2" exit /b 0
exit /b 1
~~~

**٢. paren-in-message**: [[)]] في رسالة جوه [[if (...)]] بتقفل البلوك.

~~~batch paren-in-message\repro.bat
@echo off
cmd /c "if 1==1 (echo done (ok))" >nul 2>&1
if errorlevel 1 (echo bug: the ^) in the message closed the block& exit /b 1)
exit /b 0
~~~

~~~batch paren-in-message\fix.bat
@echo off
cmd /c "if 1==1 (echo done ^(ok^))" | find "done (ok)" >nul
~~~

**٣. append-no-newline**: [[>>]] لملف آخره من غير سطر جديد بيلزق السطرين.

~~~batch append-no-newline\repro.bat
@echo off
cd /d "%~dp0"
<nul set /p "=ver|cmd /c ver" > steps.txt
>> steps.txt echo hello^|echo hello
for /f %%n in ('find /c /v "" ^< steps.txt') do if %%n==1 (echo bug: the two lines were glued into one& exit /b 1)
exit /b 0
~~~

~~~batch append-no-newline\fix.bat
@echo off
cd /d "%~dp0"
<nul set /p "=ver|cmd /c ver" > steps.txt
rem add a newline first if the last byte is not one
powershell -NoProfile -Command "$b = [IO.File]::ReadAllBytes('steps.txt'); if ($b.Length -and $b[-1] -ne 10) { [IO.File]::AppendAllText('steps.txt', [Environment]::NewLine) }"
>> steps.txt echo hello^|echo hello
for /f %%n in ('find /c /v "" ^< steps.txt') do if %%n==2 exit /b 0
exit /b 1
~~~

**٤. percent-in-for-f**: [[%%time%%]] جوه [[for /f ('...')]] بتتفك تاني.

~~~batch percent-in-for-f\repro.bat
@echo off
cd /d "%~dp0"
> sample.bat echo echo x ^> "log-%%time%%.txt"
set found=0
for /f %%L in ('findstr /c:"%%time%%" sample.bat') do set found=1
if %found%==0 (echo bug: findstr /c:"%%time%%" inside for /f found nothing& exit /b 1)
exit /b 0
~~~

~~~batch percent-in-for-f\fix.bat
@echo off
cd /d "%~dp0"
> sample.bat echo echo x ^> "log-%%time%%.txt"
set found=0
for /f %%L in ('findstr /c:"%%time" sample.bat') do set found=1
if %found%==1 exit /b 0
exit /b 1
~~~

**٥. dp0-after-cd**: [[%~dp0]] بعد [[cd]] في سكربت اتنادى بمسار نسبي متنصّص.

~~~batch dp0-after-cd\run dir\s.bat
@echo off
cd /d "%~dp0"
echo %~dp0
~~~

~~~batch dp0-after-cd\run dir\s-fixed.bat
@echo off
set "HERE=%~dp0"
cd /d "%HERE%"
echo %HERE%
~~~

~~~batch dp0-after-cd\repro.bat
@echo off
cd /d "%~dp0"
for /f "delims=" %%p in ('call "run dir\s.bat"') do echo %%p| find "run dir\run dir" >nul && (echo bug: the script folder after cd became %%p& exit /b 1)
exit /b 0
~~~

~~~batch dp0-after-cd\fix.bat
@echo off
cd /d "%~dp0"
for /f "delims=" %%p in ('call "run dir\s-fixed.bat"') do echo %%p| find "run dir\run dir" >nul && exit /b 1
exit /b 0
~~~

~~~text الناتج (اتشغّل فعلًا): رسايل الـ repro، وبعدين الاختبار كله
> for /d %d in (*) do @cmd /c ""%~fd\repro.bat""
bug: the two lines were glued into one
bug: the script folder after cd became C:\scratch\u18p\p6\dp0-after-cd\run dir\run dir\
ECHO is off.
bug: answer.txt is empty
bug: the ) in the message closed the block
bug: findstr /c:"%time%" inside for /f found nothing
> run-all.bat & echo exit=%errorlevel%
PASS append-no-newline
PASS dp0-after-cd
PASS echo-2-redirect
PASS paren-in-message
PASS percent-in-for-f
fails=0
exit=0
~~~

**ليه الشكل ده:**
- **الـ repro لازم يفضل «فاشل»:** لو في يوم [[repro.bat]] بقى يخرج [[0]]، يبقى ويندوز غيّر السلوك (أو الـ repro نفسه بقى غلط)، و [[run-all.bat]] هيقول FAIL. فالكتالوج بيفضل صادق.
- **[[cmd /c ""...""]]:** كل سكربت في cmd لوحده، فـ [[cd]] جوه واحد مبيأثرش على اللي بعده، والـ syntax error بيقفل الـ cmd بتاعه بس. أول تجربة بـ [[call]] من غير [[cmd /c]]: أول [[repro.bat]] عمل [[cd]]، والأربعة اللي بعده طلّعوا [[The system cannot find the path specified.]].
- **[[ECHO is off.]]** في الناتج هي المطب ١ نفسه وهو بيحصل: الرسالة على الشاشة والملف فاضي.
- **[[<nul set /p "=..."]]** بيكتب نص من غير سطر جديد، وده اللي بيعمل الملف الناقص في المطب ٣. والإصلاح بيبص على آخر بايت قبل ما يزوّد.

**الشكل النهائي:** ريبو فيه ٥ فولدرات و [[run-all.bat]]، وأي مطب جديد بيقع منك = فولدر جديد بنفس الشكل. ولما تزوّده كقاعدة في [[lint.bat]]، الـ repro بيبقى الـ fixture بتاعها.` },
      ],
      n: R`كل مطب هنا اتشغّل على ويندوز 11 (cmd.exe)، والناتج منسوخ من التشغيل — بما فيه الأخطاء. وفي آخر درس، جهاز التجربة نفسه كدب على ping، وده بقى جزء من الدرس`,
      items: [
        {
          cmd: "del *.htm بيمسح .html كمان",
          ref: [{ t: "Microsoft Learn: del", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/del" }, { t: "Microsoft Learn: dir", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/dir" }],
          title: "الأسماء القصيرة من أيام DOS لسه موجودة",
          learn: R`تعرف ليه [[*.htm]] بيطابق [[.html]]، وتفحص قبل أي مسح بـ wildcard.`,
          out: R`متمسحش ملفات مكانتش في نيتك.`,
          use: {
            prog: R`أي سكربت تنضيف بيستخدم [[del *.xxx]] بامتداد من ٣ حروف ممكن يمسح امتدادات أطول بتبدأ بيه.`,
            work: R`«سكربت تنضيف ملفات [[.htm]] القديمة مسح صفحات الموقع [[.html]]» — ده بيحصل.`,
            cs: R`ويندوز بيدّي كل ملف اسم تاني قصير بصيغة ٨.٣ ([[REPORT~1.HTM]]) عشان البرامج القديمة. والـ wildcard بيطابق الاسمين.`,
          },
          desc: R`عملت ملفين: [[report.htm]] و [[report.html]]. وبعدين:

[[dir /b *.htm]]

| المتوقع | اللي طلع |
|---|---|
| [[report.htm]] | [[report.htm]]، زي ما متوقع |
| — | **[[report.html]]** |

**يعني [[del *.htm]] كانت هتمسح الاتنين.**

**ليه؟** [[dir /x]] بيوريك:

[[REPORT~1.HTM report.html]]

كل ملف اسمه طويل ليه **اسم تاني قصير** بصيغة ٨.٣ (٨ حروف، نقطة، ٣ حروف) — من أيام DOS، عشان البرامج القديمة. والـ wildcard في CMD بيطابق **الاسمين**. فـ [[*.htm]] بيطابق [[REPORT~1.HTM]]، يعني [[report.html]].

**والعكس مش بيحصل:** [[*.txt]] جاب [[old.txt]] بس، مش [[old.txt.bak]] (اسمه القصير [[OLDTXT~1.BAK]]). المشكلة في الامتداد اللي **٣ حروف بالظبط** وفيه امتداد أطول بيبدأ بيه: [[.htm]]/[[.html]]، [[.jpe]]/[[.jpeg]]، [[.doc]]/[[.docx]]، [[.xls]]/[[.xlsx]].

**وفي PowerShell؟** جرّبت [[Get-ChildItem -Filter *.htm]]:

| | النتيجة |
|---|---|
| Windows PowerShell 5.1 | [[report.htm]] **و [[report.html]]** — نفس المشكلة |
| PowerShell 7 | [[report.htm]] بس |

**الإصلاح:** افحص الامتداد **بالظبط** قبل المسح:

[[for %F in (*.htm) do @if /i "%~xF"==".htm" del "%F"]]

[[%~xF]] بيطلّع امتداد الاسم **الطويل**. فـ [[report.html]] امتداده [[.html]]، ومش هيعدّي.

**والقاعدة العامة:** قبل أي [[del]] بـ wildcard، شغّل نفس الـ pattern بـ [[dir /b]] الأول، واقرا الناتج.`,
          example: R`REM ملفين: report.htm و report.html
dir /b *.htm
REM   report.htm
REM   report.html          <-- ده كمان!
dir /x
REM   REPORT~1.HTM report.html
REM الأأمن: افحص الامتداد بالظبط قبل المسح
for %F in (*.htm) do @if /i "%~xF"==".htm" echo del "%F"
REM   del "report.htm"     <-- بس`,
          lines: [
            R`[[dir /b]] قبل أي [[del]] بنفس الـ pattern. والناتج فيه الملفين.`,
            R`[[/x]] بيوري الاسم القصير جنب الطويل. [[REPORT~1.HTM]] هو اللي طابق.`,
            R`[[%~xF]] = امتداد الاسم الطويل. و [[/i]] = من غير فرق كابيتال. و [[echo]] قدام [[del]] عشان تشوف قبل ما تنفّذ — شيلها لما تتأكد.`,
          ],
          try: R`في فولدر تجربة: اعمل [[a.htm]] و [[b.html]] و [[c.jpe]] و [[d.jpeg]]. وجرّب [[dir /b *.htm]] و [[dir /b *.jpe]] و [[dir /x]]. وبعدين نفس الحاجة في Windows PowerShell و PowerShell 7 بـ [[Get-ChildItem -Filter]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** فولدر فيه [[app.log]] و [[app.logx]]. [[dir /b *.log]] هيطلّع كام ملف؟ وبعدين اعرض [[dir /x]] وشوف ليه.`, done: R`طلّع الاتنين. و [[dir /x]] ورّى [[APP~1.LOG]] جنب [[app.logx]]: الاسم القصير (8.3) امتداده ٣ حروف بس، فـ [[*.log]] طابقه. يعني أي امتداد أطول من ٣ حروف بيبدأ بنفس الحروف في خطر، مش [[.htm]] بس.`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> dir /b *.log
app.log
app.logx
> dir /x *.log | findstr /i "app"
12/23/2026  08:22 AM                 3              app.log
12/23/2026  08:22 AM                 3 APP~1.LOG    app.logx
~~~

- [[dir /x]] بيعرض عمود زيادة: الاسم القصير (8.3) لكل ملف ليه اسم طويل.
- [[app.logx]] اسمه القصير [[APP~1.LOG]]. والـ wildcard في [[dir]] و [[del]] بيطابق على **الاسمين**، فـ [[*.log]] مسكه من الاسم القصير.
- [[app.log]] مالوش اسم قصير (العمود فاضي) لأن اسمه أصلًا جوه حدود 8.3.
- القاعدة: أي امتداد من ٣ حروف في wildcard ممكن يمسك امتدادات أطول بتبدأ بنفس الحروف.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** سكربت تنضيف فيه [[del /q *.log]] عشان يمسح اللوجات، وجنبها [[app.logx]] (ملف إعدادات مهم). شغّله في فولدر تجربة وبعدين [[dir /b]]. وصلّحه بفحص [[%%~xF]].`, done: R`بعد [[del /q *.log]] الاتنين اتمسحوا وفضل [[a.htm]] و [[b.html]] و [[c.htmx]] بس. والإصلاح [[for %%F in (*.log) do if /i "%%~xF"==".log" del "%%F"]] مسح [[app.log]] وساب [[app.logx]].`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> del /q *.log & dir /b
a.htm
b.html
c.htmx
~~~

[[app.logx]] (ملف الإعدادات) اتمسح مع اللوج من غير ولا رسالة. الإصلاح:

~~~batch fixdel.bat
@echo off
for %%F in (*.log) do if /i "%%~xF"==".log" del "%%F"
dir /b
~~~

~~~text الناتج (في فولدر جديد بنفس الملفات)
> fixdel.bat
a.htm
app.logx
b.html
c.htmx
fixdel.bat
~~~

- [[for %%F in (*.log)]] لسه بيمسك الاتنين (نفس الـ wildcard)، بس [[%%~xF]] بيطلّع امتداد **الاسم الطويل** بالظبط.
- [[if /i "%%~xF"==".log"]] بيقارن من غير حساسية للحروف، فـ [[.LOG]] تتمسح و [[.logx]] لأ.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** نفس الفولدر فيه [[a.htm]] و [[b.html]] و [[c.htmx]]. جرّب [[dir /b *.htm]] و [[forfiles /m *.htm /c "cmd /c echo @file"]] و [[where *.htm]]. مين فيهم وقع في الفخ؟`, done: R`[[dir]] طلّع التلاتة (اسمهم القصير [[B4B5F~1.HTM]] و [[CA434~1.HTM]] أو شبهه)، أما [[forfiles]] و [[where]] طلّعوا [[a.htm]] بس: بيطابقوا على الاسم الطويل. فـ [[del]] و [[dir]] و [[copy]] بيقعوا، والأدوات اللي بتقرا الاسم الطويل لأ.`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> dir /b *.htm
a.htm
b.html
c.htmx
> dir /x *.htm* | findstr /i "htm"
12/23/2026  08:22 AM                 3              a.htm
12/23/2026  08:22 AM                 3 B4B5F~1.HTM  b.html
12/23/2026  08:22 AM                 3 CA434~1.HTM  c.htmx
> forfiles /m *.htm /c "cmd /c echo @file"

"a.htm"
> where *.htm
C:\scratch\u18\l1d\a.htm
~~~

- [[dir]] وقع: [[b.html]] و [[c.htmx]] اسمهم القصير بيخلص بـ [[.HTM]].
- [[forfiles]] و [[where]] بيطابقوا على الاسم الطويل بس، فطلّعوا [[a.htm]] لوحده.
- الأسامي القصيرة بالظبط ([[B4B5F~1]]) بتتولّد بـ hash، فممكن تختلف عندك. المهم إن امتدادها [[.HTM]].` },
            { lvl: 'تطبيق', t: R`**ابني:** [[safe-del.bat ext]]: بيمسح الملفات اللي امتدادها [[.ext]] بالظبط بس، وبيطبع كل ملف قبل ما يمسحه، وفي الآخر العدد، ومع [[/dry]] بيطبع بس. ومن غير argument يطبع الاستخدام ويخرج بـ [[2]].`, done: R`[[safe-del.bat htm /dry]] طبع [[a.htm]] لوحده و [[1 file(s)]] والفولدر لسه فيه ٥ ملفات، ومن غير [[/dry]] اتمسح [[a.htm]] بس و [[b.html]] و [[c.htmx]] فضلوا، والتشغيلة التانية طبعت [[0 file(s)]] من غير error، ومن غير argument كود [[2]].`, sol: R`~~~batch safe-del.bat
@echo off
setlocal
rem safe-del.bat ext [/dry]   deletes files whose extension is exactly .ext
if "%~1"=="" (echo usage: safe-del.bat ext [/dry]& exit /b 2)
set "EXT=.%~1"
set "DRY="
if /i "%~2"=="/dry" set "DRY=1"
set n=0
for %%F in ("*%EXT%") do if /i "%%~xF"=="%EXT%" (
    echo %%F
    if not defined DRY del "%%F"
    set /a n+=1
)
echo %n% file(s)
exit /b 0
~~~

~~~text الناتج (اتشغّل فعلًا)
> safe-del.bat htm /dry & dir /b
a.htm
1 file(s)
a.htm
app.log
app.logx
b.html
c.htmx
> safe-del.bat htm & dir /b
a.htm
1 file(s)
app.log
app.logx
b.html
c.htmx
> safe-del.bat htm & echo exit=%errorlevel%
0 file(s)
exit=0
> safe-del.bat & echo exit=%errorlevel%
usage: safe-del.bat ext [/dry]
exit=2
~~~

- [[for %%F in ("*%EXT%")]] بيجيب نفس اللي [[del]] كان هيجيبه، والفلتر [[%%~xF]] بيشيل الغلط.
- [[/dry]] بيعدّي على نفس الطريق بالظبط بس من غير [[del]]، فاللي بيتطبع في الـ dry هو اللي هيتمسح فعلًا.
- [[set /a n+=1]] جوه البلوك شغّال لأنه بيتنفذ وقت التنفيذ، والطباعة [[%n%]] **بره** البلوك فبتشوف القيمة النهائية.
- التشغيلة التانية: الـ wildcard مطابقش حاجة، فاللوب ملفّش خالص وطبع [[0 file(s)]] من غير أي error.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[test-safe-del.bat]] بيعمل فولدر تجربة جديد في TEMP فيه [[a.htm]] و [[b.html]] و [[c.htmx]] و [[app.log]] و [[app.logx]]، ويشغّل [[safe-del.bat htm]] و [[safe-del.bat log]]، ويطبع PASS لو اللي فضل بالظبط [[b.html]] و [[c.htmx]] و [[app.logx]]، و FAIL مع اسم الملف الغلط لو لأ. وبعدين بدّل safe-del بـ [[del /q *.htm *.log]] وشغّل الاختبار.`, done: R`مع [[safe-del.bat]]: PASS. مع [[del]] العادي: FAIL وطبع إن [[b.html]] و [[c.htmx]] و [[app.logx]] اختفوا. الاختبار بيمسك الفخ بدل ما تفتكره.`, sol: R`~~~batch test-safe-del.bat
@echo off
setlocal
if not defined DEL_CMD set "DEL_CMD=call "%~dp0safe-del.bat""
set "W=%TEMP%\safe-del-test-%RANDOM%"
mkdir "%W%" & cd /d "%W%"
for %%f in (a.htm b.html c.htmx app.log app.logx) do echo x> %%f
%DEL_CMD% htm >nul
%DEL_CMD% log >nul
set fails=0
for %%f in (b.html c.htmx app.logx) do if not exist %%f (echo FAIL %%f is gone& set /a fails+=1)
for %%f in (a.htm app.log) do if exist %%f (echo FAIL %%f is still here& set /a fails+=1)
cd /d "%TEMP%" & rd /s /q "%W%"
if %fails%==0 (echo PASS) else (echo fails=%fails%)
exit /b %fails%
~~~

~~~batch plaindel.bat (النسخة البايظة اللي هنجرّب عليها)
@echo off
del /q *.%1
~~~

~~~text الناتج (اتشغّل فعلًا)
> test-safe-del.bat & echo exit=%errorlevel%
PASS
exit=0
> set "DEL_CMD=call C:\scratch\u18\plaindel.bat" & test-safe-del.bat
FAIL b.html is gone
FAIL c.htmx is gone
FAIL app.logx is gone
fails=3
~~~

- الاختبار بيعمل فولدر جديد كل مرة ([[%RANDOM%]] في الاسم) ويمسحه في الآخر، فمش بيلمس ملفاتك.
- [[DEL_CMD]] متغير بيخليني أبدّل الأداة اللي بتتجرّب من غير ما أعدّل الاختبار.
- بيفحص الحاجتين: اللي لازم يفضل فضل، واللي لازم يتمسح اتمسح. الفحص التاني بيمسك أداة «آمنة» زيادة عن اللزوم مبتمسحش حاجة.` },
          ],
          deep: {
            why: R`ويندوز لسه بيعمل الأسماء القصيرة على قرص النظام عشان التوافق مع برامج قديمة جدًا. وطول ما هي موجودة، الـ wildcard بيطابقها.`,
            how: R`**هل الأسماء القصيرة شغالة عندك؟** [[fsutil 8dot3name query C:]] بيقول — بس محتاج Admin (جرّبته من غير Admin: [[Error 5: Access is denied.]]). والأسهل: [[dir /x]] في أي فولدر — لو فيه عمود أسماء بـ [[~1]]، شغالة.

**ومش كل الأقراص:** ويندوز ممكن يكون مقفّلها على أقراص غير قرص النظام، أو على أقراص اتعملت حديث. فالسكربت ممكن يشتغل صح على [[D:]] ويمسح غلط على [[C:]]. **متعتمدش على إعداد الجهاز** — افحص الامتداد بنفسك.

**ومين تاني بيتأثر؟**

| الأداة | بتطابق الاسم القصير؟ |
|---|---|
| [[dir]] و [[del]] و [[copy]] و [[for]] في CMD | **أيوه**، فالـ wildcard بيمسك الاسم القصير كمان |
| [[Get-ChildItem -Filter]] في Windows PowerShell 5.1 | **أيوه** زي CMD (اتجرّب) |
| [[Get-ChildItem -Filter]] في PowerShell 7 | لأ، بيطابق الاسم الطويل بس (اتجرّب) |
| [[Get-ChildItem -Include]] | لأ — بتطابق في PowerShell نفسه |
| [[robocopy]] بـ pattern | (من غير تجربة هنا) |

**والصيغة الآمنة في PowerShell:**

~~~powershell
Get-ChildItem -File | Where-Object Extension -eq '.htm' | Remove-Item -WhatIf
~~~

[[Extension]] بيقارن الامتداد الحقيقي، و [[-WhatIf]] بيوريك اللي هيتمسح من غير ما يمسح.`,
            when: R`أي [[del]] أو [[move]] أو [[copy]] بـ wildcard فيه امتداد ٣ حروف.`,
            mistakes: R`[[del *.htm]] مباشرة. أو تجرّب على [[D:]] وتشغّل على [[C:]]. أو تفتكر PowerShell بيحلها (5.1 مبيحلهاش). أو تمسح من غير [[dir]] الأول.`
          },
          teach: R`## الموقف

ملفين في فولدر: [[report.htm]] و [[report.html]]. وعايز تمسح ملفات [[.htm]] القديمة.

~~~bat
dir /b *.htm
~~~

~~~text اتشغّل فعلًا · ويندوز 11، cmd.exe
report.htm
report.html          <-- ده كمان!
~~~

**يعني [[del *.htm]] كانت هتمسح الاتنين.**

---

## ١. ليه؟

~~~bat
dir /x
~~~

~~~text اتشغّل فعلًا
10/29/2026  02:03 AM     3              old.txt
10/29/2026  02:03 AM     3 OLDTXT~1.BAK old.txt.bak
10/29/2026  02:03 AM     3              report.htm
10/29/2026  02:03 AM     3 REPORT~1.HTM report.html
~~~

كل ملف اسمه أطول من ٨.٣ ليه **اسم تاني قصير** — من أيام DOS. والـ wildcard بيطابق **الاسمين**.

[[*.htm]] ← [[REPORT~1.HTM]] ← [[report.html]].

---

## ٢. إمتى بيحصل؟

| الحالة | |
|---|---|
| [[*.txt]] | جاب [[old.txt]] بس — [[old.txt.bak]] اسمه القصير [[.BAK]] |
| [[*.htm]] | جاب [[.html]] كمان، لأن الاسم القصير بتاعه امتداده [[.HTM]] |

المشكلة في امتداد **٣ حروف** وفيه امتداد أطول بيبدأ بيه:

~~~text
.htm  / .html
.jpe  / .jpeg
.doc  / .docx
.xls  / .xlsx
~~~

---

## ٣. وفي PowerShell؟

~~~powershell
Get-ChildItem -Filter *.htm
~~~

~~~text اتشغّل فعلًا
Windows PowerShell 5.1:  report.htm, report.html     <-- نفس المشكلة
PowerShell 7:            report.htm
~~~

---

## ٤. الإصلاح: افحص الامتداد بالظبط

~~~bat
for %F in (*.htm) do @if /i "%~xF"==".htm" echo del "%F"
~~~

~~~text اتشغّل فعلًا
del "report.htm"
~~~

| الجزء | معناه |
|---|---|
| [[%~xF]] | امتداد الاسم **الطويل** |
| [[/i]] | من غير فرق كابيتال |
| [[echo]] قدام [[del]] | تشوف الأول — شيلها لما تتأكد |

> في ملف [[.bat]]: [[%%F]] و [[%%~xF]] بدل [[%F]] و [[%~xF]].

~~~powershell والصيغة الآمنة في PowerShell
Get-ChildItem -File | Where-Object Extension -eq '.htm' | Remove-Item -WhatIf
~~~

---

## ٥. ومتعتمدش على إعداد الجهاز

الأسماء القصيرة ممكن تكون شغالة على [[C:]] ومقفولة على [[D:]]. فالسكربت يشتغل صح عندك ويمسح غلط عند غيرك.

[[fsutil 8dot3name query C:]] بيقول — بس محتاج Admin:

~~~text اتشغّل فعلًا من غير Admin
Error 5: Access is denied.
~~~

---

## الخلاصة

- [[*.htm]] بيطابق [[.html]] بسبب الاسم القصير.
- [[dir /b]] بنفس الـ pattern **قبل** أي [[del]].
- [[%~xF]] للامتداد الحقيقي.
- Windows PowerShell 5.1 فيه نفس المشكلة، و 7 لأ.`,
          sol: R`الملفين، و [[dir /x]]، والإصلاح، والمقارنة مع PowerShell — كلهم اتشغّلوا على ويندوز 11.`,
          solCode: R`dir /b *.htm
REM   report.htm
REM   report.html
dir /x
REM   REPORT~1.HTM report.html
for %F in (*.htm) do @if /i "%~xF"==".htm" echo del "%F"
REM   del "report.htm"
REM PowerShell:  5.1 -Filter *.htm -> report.htm, report.html  |  7 -> report.htm`
        },

        {
          cmd: "المتغير الفاضي وقّف السكربت",
          ref: [{ t: "Microsoft Learn: if", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/if" }, { t: "Microsoft Learn: set", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/set_1" }],
          title: "if %env%==prod لما env فاضي",
          learn: R`تكتب [[if]] بيستحمل المتغير الفاضي، وتعرف [[if defined]].`,
          out: R`السكربت بيكمّل حتى لو متغير ناقص.`,
          use: {
            prog: R`CMD بيبدّل المتغيرات **قبل** ما يقرا السطر. فالمتغير الفاضي بيختفي من السطر خالص، والسطر بيبقى كلام مش مفهوم.`,
            work: R`سكربت deploy بيقرا [[%ENV%]]، وحد شغّله من غير ما يحدده. السكربت ما قالش «حدد ENV» — وقف بـ رسالة مالهاش علاقة.`,
          },
          desc: R`سكربت بيفحص المتغير [[env]]، والمتغير فاضي:

[[if %env%==prod echo prod]]

[[echo after-if]]

**النتيجة:**

[[echo was unexpected at this time.]]

**و [[after-if]] ماتطبعتش.** السكربت **وقف كله**، مش السطر ده بس.

**ليه؟** CMD بيبدّل [[%env%]] بقيمته **قبل** ما يقرا السطر. والقيمة فاضية، فالسطر بقى:

[[if ==prod echo prod]]

و [[if]] بقى شايف [[==prod]] كأنه الحاجة اللي هيقارنها، و [[echo]] كأنه المعامل، فمش فاهم. ورسالة الخطأ بتتكلم عن [[echo]] — مع إن المشكلة في المتغير.

**الإصلاح: علامات تنصيص على الناحيتين:**

[[if "%env%"=="prod" (echo prod) else (echo not prod)]]

دلوقتي السطر بيبقى [[if ""=="prod"]] — وده مقارنة سليمة بنص فاضي.

**ولو عايز تعرف المتغير فاضي ولا لأ:**

[[if not defined env echo env is empty]]

[[if defined]] بياخد **اسم** المتغير من غير [[%]]، فمبيتأثرش بالتبديل.

**والناتج بعد الإصلاح:** [[not prod]]، و [[env is empty]]، و **[[after-if]]**.`,
          example: R`@echo off
set "env="
if %env%==prod echo prod
echo after-if
REM   echo was unexpected at this time.     <-- والسكربت وقف هنا
REM الإصلاح: علامات تنصيص، أو if defined
if "%env%"=="prod" (echo prod) else (echo not prod)
if not defined env echo env is empty`,
          lines: [
            R`من غير ما الأوامر نفسها تتطبع.`,
            R`المتغير فاضي. و [[set "x="]] بعلامات التنصيص كده بتمسحه من غير مسافات زيادة.`,
            R`**المطب**: السطر بقى [[if ==prod echo prod]].`,
            R`**ماتطبعتش أصلًا** — السكربت وقف في السطر اللي قبلها.`,
            R`علامات التنصيص على **الناحيتين**: [[if ""=="prod"]] مقارنة سليمة.`,
            R`[[if defined]] بالاسم من غير [[%]] — مبيتأثرش بالتبديل.`,
          ],
          try: R`شغّل السكربت ده مرة بـ [[set "env="]] ومرة بـ [[set "env=prod"]] ومرة بـ [[set "env=my env"]] (فيها مسافة). هتلاقي إن النسخة من غير تنصيص بتقع في الأولى والتالتة.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[set "env=my env"]] وبعده [[if %env%==prod echo prod]] وبعده [[echo after1]]. هيحصل إيه؟`, done: R`طلع [[env==prod was unexpected at this time.]] والسكربت وقف ومطبعش [[after1]]: المسافة قسمت القيمة فالسطر بقى [[if my env==prod]]. يعني الفاضي مش الحالة الوحيدة، أي مسافة بتعمل نفس الحاجة.`, sol: R`~~~batch d1.bat
@echo off
set "env=my env"
if %env%==prod echo prod
echo after1
~~~

~~~text الناتج (اتشغّل فعلًا)
env==prod was unexpected at this time.
~~~

و [[after1]] مااتطبعش، والكود [[255]]. [[%env%]] اتبدّل بنصّه قبل ما [[if]] يتحلل، فالسطر بقى [[if my env==prod echo prod]]: [[if]] شاف [[my]] كأول طرف، وبعدها [[env==prod]] مش متوقّعة. الإصلاح: [[if "%env%"=="prod"]]: التنصيص بيخلي القيمة كلها طرف واحد مهما كان فيها مسافات.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[if "%1"=="" (echo empty) else (echo got %1)]] وشغّلته بـ [[b2.bat "a b"]] (argument بين تنصيص فيه مسافة).`, done: R`طلع [[b""=="" was unexpected at this time.]]: [[%1]] جاي بتنصيصه فالسطر بقى [[if ""a b""==""]]. بـ [[%~1]] (اللي بتشيل التنصيص) بقى [[if "a b"==""]] وطبع [[got a b]].`, sol: R`~~~batch b2.bat
@echo off
if "%1"=="" (echo empty) else (echo got %1)
~~~

~~~text الناتج (اتشغّل فعلًا)
> b2.bat "a b"
b""=="" was unexpected at this time.
~~~

[[%1]] بيوصل **بتنصيصه**: [["a b"]]. فالسطر بقى [[if ""a b""==""]]: التنصيص اتقفل بعد [[""]] و [[a]] بقت بره، والمسافة قسمت الطرف. الإصلاح [[%~1]] اللي بيشيل التنصيص الأصلي:

~~~batch b2fix.bat
@echo off
if "%~1"=="" (echo empty) else (echo got %~1)
~~~

~~~text الناتج
> b2fix.bat "a b" & b2fix.bat
got a b
empty
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** [[set "env= "]] (مسافة واحدة). قارن [[if defined env]] بـ [[if "%env%"==""]].`, done: R`[[if defined]] قال [[defined]] والمقارنة قالت [[not-equals-empty [ ]]]: المسافة قيمة. فـ [[if defined]] بيسأل «اتعمل set؟» والمقارنة بتسأل «القيمة فاضية بالظبط؟»، واختار حسب اللي محتاجه (ومسافة جاية من [[set env= ]] من غير تنصيص فخ لوحدها).`, sol: R`~~~batch d3.bat
@echo off
set "env= "
if defined env (echo defined) else (echo not defined)
if "%env%"=="" (echo equals-empty) else (echo not-equals-empty [%env%])
~~~

~~~text الناتج (اتشغّل فعلًا)
defined
not-equals-empty [ ]
~~~

- [[if defined env]] بيسأل «فيه متغير بالاسم ده؟»: آه، قيمته مسافة.
- المقارنة بتسأل «القيمة فاضية بالظبط؟»: لأ، فيها مسافة (والأقواس حواليها بيبيّنوها).
- يعني لو بتفحص «اليوزر كتب حاجة؟» المسافة لوحدها هتعدّي الاتنين. والمسافة بتيجي بسهولة من [[set env= ]] (من غير تنصيص، والمسافة في آخر السطر مش باينة).` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** القيمة جاية من ملف إعدادات وفيها [[&]]: [[set "env=a&b"]]. شغّل [[if "%env%"=="prod" (echo prod) else (echo not prod)]] وبعدها [[echo %env%]].`, done: R`المقارنة بالتنصيص عدّت سليمة ([[not prod]])، بس [[echo %env%]] طبع [[a]] وبعدها [[ 'b' is not recognized as an internal or external command,]]: الـ [[&]] اتنفذت كأمر تاني. التنصيص بيحمي الـ if، والطباعة محتاجة [[echo "%env%"]] أو [[!env!]] مع delayed expansion.`, sol: R`~~~batch d4.bat
@echo off
set "env=a&b"
if "%env%"=="prod" (echo prod) else (echo not prod)
echo %env%
echo "%env%"
setlocal enabledelayedexpansion
echo !env!
~~~

~~~text الناتج (اتشغّل فعلًا)
not prod
a
'b' is not recognized as an internal or external command,
operable program or batch file.
"a&b"
a&b
~~~

- المقارنة عدّت لأن [["%env%"]] بين تنصيص، والـ [[&]] جوه التنصيص حرف عادي.
- [[echo %env%]] بقت [[echo a&b]]: الـ [[&]] قسمت السطر لأمرين، و [[b]] اتنفذ كأمر.
- [[echo "%env%"]] سليمة بس بتطبع التنصيص. و [[!env!]] بتتفك **بعد** تقسيم السطر، فالـ [[&]] بتفضل حرف وبتطبع [[a&b]] نضيفة.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[test-env.bat]] بيشغّل السكربت المصلَّح ٤ مرات بقيم: فاضي، و [[prod]]، و [[my env]]، و [[a&b]] (عن طريق [[set]] قبل [[call]])، ويتأكد في كل مرة إن السطر اللي بعد الـ if اتطبع (يعني السكربت مااتقفلش)، ويطبع PASS أو FAIL.`, done: R`٤ PASS للنسخة المصلَّحة. وعلى النسخة القديمة ([[if %env%==prod]]) الحالة الفاضية والمسافة و [[a&b]] طلعوا FAIL و [[prod]] بس عدّت. ولاحظت إن [[call]] لسكربت بيقع بـ «was unexpected» بيوقّف السكربت اللي ناداه كمان، (مطبعش ولا سطر بعد الـ call)، فالاختبار نفسه لازم ينادي بـ [[cmd /c]]: بيها السكربت اللي بينادي كمّل، والكود رجع [[255]].`, sol: R`~~~batch envfix.bat (السكربت المصلَّح)
@echo off
if "%env%"=="prod" (echo prod) else (echo not prod)
echo after-if
~~~

~~~batch envold.bat (القديم)
@echo off
if %env%==prod (echo prod) else (echo not prod)
echo after-if
~~~

~~~batch test-env.bat
@echo off
setlocal
if not defined TARGET set "TARGET=envfix.bat"
set fails=0
call :case ""
call :case "prod"
call :case "my env"
call :case "a&b"
echo fails=%fails%
exit /b %fails%

:case
set "env=%~1"
cmd /c "%TARGET%" 2>nul | find "after-if" >nul
if errorlevel 1 (echo FAIL "%~1"& set /a fails+=1) else (echo PASS "%~1")
exit /b 0
~~~

~~~text الناتج (اتشغّل فعلًا)
> test-env.bat
PASS ""
PASS "prod"
PASS "my env"
PASS "a&b"
fails=0
> set "TARGET=envold.bat" & test-env.bat
FAIL ""
PASS "prod"
FAIL "my env"
FAIL "a&b"
fails=3
~~~

**ليه [[cmd /c]] مش [[call]]:** جرّبت الاتنين على القديم بقيمة فاضية:

~~~text الناتج
> callold.bat        (call envold.bat وبعده echo)
(echo was unexpected at this time.
> cmdold.bat         (cmd /c envold.bat وبعده echo)
(echo was unexpected at this time.
caller continues after cmd /c, code 255
~~~

خطأ syntax في سكربت اتنادى بـ [[call]] بيوقّف **السكربت اللي ناداه كمان**. [[cmd /c]] بيشغّله في cmd منفصل، فالغلط بيقفل الـ cmd ده بس ويرجع [[255]].

**فخ في الاختبار نفسه:** أول نسخة كانت بتطبع اسم الحالة بين أقواس مربعة من غير تنصيص، وحالة [[a&b]] قسمت سطر الـ PASS نفسه ([['b]' is not recognized]]). بقيت أطبع الحالة بين تنصيص: [[echo PASS "%~1"]].` },
            { lvl: 'تطبيق', t: R`**ابني:** [[deploy.bat ENV TAG]]: لازم الاتنين. لو واحد ناقص يطبع [[usage: deploy.bat ENV TAG]] ويخرج بـ [[2]]، ولو ENV مش [[dev]] أو [[prod]] يخرج بـ [[3]]. كل المقارنات بـ [["%~1"]].`, done: R`[[deploy.bat]] لوحده و [[deploy.bat prod]] الاتنين طبعوا الاستخدام وكود [[2]]، و [[deploy.bat "my env" v1]] كود [[3]] من غير «was unexpected»، و [[deploy.bat prod v1]] كود [[0]].`, sol: R`~~~batch deploy.bat
@echo off
setlocal
if "%~1"=="" goto :usage
if "%~2"=="" goto :usage
if /i not "%~1"=="dev" if /i not "%~1"=="prod" (echo unknown env "%~1", use dev or prod& exit /b 3)
echo deploying %~2 to %~1
exit /b 0
:usage
echo usage: deploy.bat ENV TAG
exit /b 2
~~~

~~~text الناتج (اتشغّل فعلًا)
> deploy.bat & echo exit=%errorlevel%
usage: deploy.bat ENV TAG
exit=2
> deploy.bat prod & echo exit=%errorlevel%
usage: deploy.bat ENV TAG
exit=2
> deploy.bat "my env" v1 & echo exit=%errorlevel%
unknown env "my env", use dev or prod
exit=3
> deploy.bat prod v1 & echo exit=%errorlevel%
deploying v1 to prod
exit=0
~~~

- كل مقارنة بـ [["%~1"]]: التنصيص بيحمي من المسافة والفاضي، و [[~]] بيشيل تنصيص اليوزر.
- [[if /i not ... if /i not ...]] اتنين ورا بعض = «لا dev ولا prod». مفيش [[and]] في batch، والـ [[if]] المتداخلة بتقوم بدوره.
- الفحوص في الأول قبل أي شغل، وكل غلط ليه كود مختلف، فاللي بينادي يعرف السبب من غير ما يقرا الرسالة.` },
          ],
          deep: {
            why: R`CMD بيعمل التبديل نصيًا قبل التحليل. فأي متغير ممكن يكون فاضي أو فيه مسافة أو فيه رموز زي [[&]] و [[)]] لازم يتحط في مكان مايأثرش على شكل السطر.`,
            how: R`**الحالات اللي بتكسر [[if %x%==...]]:**

| قيمة [[x]] | السطر بيبقى | النتيجة |
|---|---|---|
| فاضي | [[if ==prod]] | **السكربت بيقف** |
| [[my env]] | [[if my env==prod]] | **السكربت بيقف** |
| [[a&b]] | [[if a&b==prod]] | [[&]] بتقسم السطر لأمرين |
| [[prod]] | [[if prod==prod]] | شغال |

وكلهم بيتحلّوا بالتنصيص، ما عدا الرموز الخاصة جوه القيمة نفسها — ودي محتاجة delayed expansion:

~~~bat
setlocal enabledelayedexpansion
if "!x!"=="prod" echo prod
~~~

[[!x!]] بيتبدّل **بعد** التحليل، فمحتواه مبيأثرش على شكل السطر.

**و [[set "x=value"]] مقابل [[set x=value]]:** التانية بتاخد أي مسافة في آخر السطر كجزء من القيمة. فـ [[set x=prod ]] (بمسافة) بتخلي [[x]] = [[prod ]]، والمقارنة بـ [["prod"]] بتفشل. الأولى بتقفل القيمة عند علامة التنصيص.

**ولو المتغير لازم يكون موجود؟** قول كده صريح في أول السكربت:

~~~bat
if not defined ENV (echo لازم تحدد ENV: set ENV=prod & exit /b 1)
~~~

ده أحسن بكتير من [[echo was unexpected at this time]] في نص السكربت.`,
            when: R`كل [[if]] بيقارن متغير. من غير استثناء.`,
            mistakes: R`[[if %x%==y]] من غير تنصيص. أو تنصيص ناحية واحدة. أو [[set x=value ]] بمسافة في الآخر. أو [[if defined %x%]] (بـ [[%]] — غلط، الاسم بس).`
          },
          teach: R`## الموقف

سكربت بيفحص [[env]]، وحد شغّله من غير ما يحدده:

~~~bat
@echo off
set "env="
if %env%==prod echo prod
echo after-if
~~~

~~~text اتشغّل فعلًا · ويندوز 11
echo was unexpected at this time.
~~~

**و [[after-if]] ماتطبعتش.** السكربت **وقف كله**.

---

## ١. ليه؟

CMD بيبدّل [[%env%]] بقيمته **قبل** ما يقرا السطر:

~~~text
if %env%==prod echo prod
       ↓  (env فاضي)
if ==prod echo prod
~~~

و [[if]] مش فاهم الشكل ده. والرسالة بتتكلم عن [[echo]] — **مع إن المشكلة في المتغير**.

---

## ٢. الإصلاح

~~~bat
if "%env%"=="prod" (echo prod) else (echo not prod)
if not defined env echo env is empty
echo after-if
~~~

~~~text اتشغّل فعلًا
not prod
env is empty
after-if
~~~

| | |
|---|---|
| [[if "%env%"=="prod"]] | بقى [[if ""=="prod"]] — مقارنة سليمة |
| [[if defined env]] | بالاسم من غير [[%]] — مبيتأثرش بالتبديل |

---

## ٣. الحالات اللي بتكسر

| قيمة [[x]] | السطر بيبقى | |
|---|---|---|
| فاضي | [[if ==prod]] | **بيقف** |
| [[my env]] | [[if my env==prod]] | **بيقف** |
| [[a&b]] | [[if a&b==prod]] | [[&]] بتقسم السطر |
| [[prod]] | [[if prod==prod]] | شغال |

التنصيص بيحل الأولى والتانية. والتالتة محتاجة [[!x!]] مع [[enabledelayedexpansion]].

---

## ٤. و [[set "x=value"]]

~~~bat
set x=prod
REM x = "prod "   <-- بالمسافة اللي في آخر السطر
set "x=prod"
REM x = "prod"
~~~

**دايمًا بعلامات التنصيص.**

---

## ٥. ولو المتغير لازم يكون موجود

~~~bat
if not defined ENV (echo لازم تحدد ENV: set ENV=prod & exit /b 1)
~~~

رسالة واضحة في **أول** السكربت، بدل [[echo was unexpected]] في نصه.

---

## الخلاصة

- CMD بيبدّل المتغيرات **قبل** ما يفهم السطر.
- [[if "%x%"=="y"]] — تنصيص على الناحيتين، دايمًا.
- [[if defined x]] — بالاسم.
- [[set "x=value"]] — بالتنصيص.
- المتغير المطلوب؟ افحصه في الأول بإسلوب واضح.`,
          sol: R`المطب والإصلاح اتشغّلوا في ملف [[.bat]] على ويندوز 11.`,
          solCode: R`@echo off
set "env="
if %env%==prod echo prod
REM   echo was unexpected at this time.
REM   (و after-if ماتطبعتش — السكربت وقف)

if "%env%"=="prod" (echo prod) else (echo not prod)
if not defined env echo env is empty
echo after-if
REM   not prod
REM   env is empty
REM   after-if`
        },

        {
          cmd: "%time% فيه مسافة و %date% فيه /",
          ref: [{ t: "Microsoft Learn: set", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/set_1" }, { t: "Microsoft Learn: date", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/date" }, { t: "Microsoft Learn: time", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/time" }],
          title: "ملف الـ backup اللي اسمه اتكسر الساعة ٢ بالليل",
          learn: R`تعمل اسم ملف بالتاريخ والوقت بشكل ثابت مبيتغيّرش من جهاز لجهاز.`,
          out: R`[[backup-20261029-020506.zip]] على أي جهاز وفي أي ساعة.`,
          use: {
            prog: R`[[%date%]] و [[%time%]] شكلهم جاي من إعدادات المنطقة في الجهاز. فالسكربت اللي كاتب [[%date:~10,4%]] بيشتغل عندك ويطلّع زبالة عند حد إعداداته عربي أو أوروبي.`,
            work: R`سكربت backup بيشتغل كل ليلة الساعة ٢، والملف بيتعمل باسم فيه مسافة، والسطر اللي بعده بيفشل. ومحدش بياخد باله لحد ما يحتاج الـ backup.`,
          },
          desc: R`الساعة كانت ٢ وتلات دقايق بالليل، وطبعت:

[[echo [%time%]]] ← **[[[ 2:03:27.85]]]**

**فيه مسافة قبل الـ 2.** لحد الساعة ٩:٥٩، [[%time%]] بيبدأ بمسافة مش صفر. فلو اسم الملف [[backup-%time%.zip]]، الاسم فيه مسافة — وكمان فيه [[:]]، وده ممنوع في أسماء الملفات أصلًا.

و [[echo [%date%]]] ← **[[[Thu 10/29/2026]]]**

**وفيه [[/]].** والـ [[/]] برضه ممنوع في أسماء الملفات. والأسوأ: الشكل ده **جاي من إعدادات المنطقة** في الجهاز. على جهاز تاني ممكن يبقى [[29/10/2026]] أو [[2026-10-29]] أو بالعربي. فالسكربتات اللي بتقطّع [[%date:~10,4%]] عشان تجيب السنة بتشتغل على جهاز واحد بس.

**الإصلاح: اطلب الوقت بشكل ثابت من PowerShell:**

[[for /f %%T in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmmss"') do set "STAMP=%%T"]]

← **[[backup-20261029-020506.zip]]**

[[yyyyMMdd-HHmmss]] شكل ثابت مهما كانت إعدادات الجهاز. و [[HH]] (كابيتال) = ٢٤ ساعة **بصفر في الأول**. والترتيب ده (سنة، شهر، يوم) بيخلي الملفات تترتب صح بالاسم.

**وسكربت كامل بالطريقة دي** (باك أب zip، وفحص الفولدر، وتنضيف القديم) في درس [[backup-date.bat]] في قسم «سكربتات batch جاهزة».`,
          example: R`@echo off
echo [%time%]
REM   [ 2:03:27.85]          <-- مسافة قبل الساعة لحد 9:59، و : ممنوعة في الأسماء
echo [%date%]
REM   [Thu 10/29/2026]       <-- شكل جاي من إعدادات الجهاز، وفيه /
REM الأأمن: اطلب الوقت بشكل ثابت
for /f %%T in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmmss"') do set "STAMP=%%T"
echo backup-%STAMP%.zip
REM   backup-20261029-020506.zip`,
          lines: [
            R`من غير ما الأوامر تتطبع.`,
            R`[[%time%]] — والأقواس عشان تشوف المسافة.`,
            R`[[%date%]] — وشكله مش مضمون.`,
            R`**الإصلاح**: PowerShell بيرجّع الوقت بشكل انت اللي حددته، و [[for /f]] بيحطه في متغير.`,
            R`اسم ثابت، من غير مسافات ولا رموز ممنوعة، وبيترتب صح.`,
          ],
          try: R`شغّل [[echo [%time%]]] قبل الساعة ١٠ الصبح وبعدها. وغيّر إعدادات المنطقة في ويندوز لعربي (Settings ← Time & language ← Region) وشغّل [[echo %date%]] — وارجعها. وبعدين جرّب سطر PowerShell في الحالتين.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**محاكاة:** [[set "d=Thu 10/29/2026"]] (شكل [[%date%]] على جهاز إعداداته أمريكية) وبعدها [[mkdir "backup-%d%"]] و [[dir /b /s backup-*]]. اتوقّع الأول.`, done: R`[[mkdir]] نجح بكود [[0]] بس عمل **فولدرات جوه بعض**: [[backup-Thu 10]] وجواه [[29]] وجواه [[2026]]، لأن [[/]] اتقرت فاصل مسارات. مفيش error ينبّهك، والباك أب بيتحط في مكان غير اللي فاكره.`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> set "d=Thu 10/29/2026" & mkdir "backup-%d%" & echo mkdir-exit=%errorlevel% & dir /b /s
mkdir-exit=0
C:\scratch\u18\l3\backup-Thu 10
C:\scratch\u18\l3\backup-Thu 10\29
C:\scratch\u18\l3\backup-Thu 10\29\2026
~~~

- [[mkdir]] بيعتبر [[/]] زي [[\]] (فاصل فولدرات)، وبيعمل الفولدرات الناقصة كلها. فـ [[backup-Thu 10/29/2026]] بقى ٣ فولدرات جوه بعض.
- الكود [[0]] لأن من ناحية mkdir ده نجاح. والباك أب هيتحط في [[2026]] وانت فاكره في [[backup-...]].` },
            { lvl: 'تطبيق', t: R`**محاكاة:** [[set "t= 9:05:12.34"]] وبعدها [[echo x > "log-%t%.txt"]].`, done: R`طلع [[The filename, directory name, or volume label syntax is incorrect.]] ومفيش ملف اتعمل: الـ [[:]] ممنوعة في أسامي الملفات. و [[%errorlevel%]] بعدها كان [[0]] عندي، يعني متعتمدش على الكود هنا، اتأكد بـ [[if exist]].`, sol: R`~~~batch d2.bat
@echo off
set "t= 9:05:12.34"
echo x > "log-%t%.txt"
echo errorlevel=%errorlevel%
if exist "log-%t%.txt" (echo file exists) else (echo no file)
dir /b log-* 2>nul
~~~

~~~text الناتج (اتشغّل فعلًا)
The filename, directory name, or volume label syntax is incorrect.
errorlevel=0
no file
~~~

الـ [[:]] ممنوعة في أسامي الملفات (هي فاصل الدرايف [[C:]])، فالتوجيه فشل ومفيش ملف. والأخطر إن [[%errorlevel%]] فضل [[0]]: فشل **التوجيه** مش بيغيّر كود الأمر. فالسكربت بيكمّل فاكر إن اللوج اتكتب. اتأكد بـ [[if exist]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** لو لازم تفضل في batch من غير PowerShell: بدّل المسافة بصفر والنقطتين بشرطة: [[set "s=%t: =0%"]] وبعدها [[set "s=%s::=-%"]] و [[echo [%s:~0,8%]]].`, done: R`طبع [[[09-05-12]]]: من غير مسافة ولا [[:]]. بس ده بيصلّح [[%time%]] بس، أما [[%date%]] شكله بيتغيّر من جهاز لجهاز فالـ [[~]] بأرقام ثابتة مش مضمونة، والحل الثابت لسه [[Get-Date -Format]].`, sol: R`~~~batch d3.bat
@echo off
set "t= 9:05:12.34"
set "s=%t: =0%"
set "s=%s::=-%"
echo [%s:~0,8%]
~~~

~~~text الناتج (اتشغّل فعلًا)
[09-05-12]
~~~

- [[%t: =0%]] بيبدّل كل مسافة بـ [[0]]، فـ [[ 9:05]] بقت [[09:05]].
- [[%s::=-%]] بيبدّل كل [[:]] بـ [[-]]. أول [[:]] بعد اسم المتغير هي بداية التبديل، والتانية هي اللي بتتبدّل.
- [[%s:~0,8%]] أول ٨ حروف: الساعة والدقيقة والثانية من غير الكسور.
- ده بيمشي مع [[%time%]] بس. [[%date%]] شكله بيتغيّر مع إعدادات المنطقة (ممكن يبقى [[Wed 12/23/2026]] أو [[23/12/2026]])، فالأرقام الثابتة في [[~]] مش مضمونة.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[set /?]] بس، لاقي الكلام اللي بيشرح [[%PATH:str1=str2%]] و [[%PATH:~10,5%]]، وجرّب الاتنين على [[%time%]].`, done: R`لقيت الجزء اللي بيشرح التبديل جوه المتغير والجزء اللي بيشرح [[~]] مع رقم البداية والطول (والرقم السالب بيعدّ من الآخر)، و [[echo %time:~0,5%]] طبع الساعة والدقيقة بس، و [[echo %time::=-%]] طبع الوقت بشرط بدل النقطتين.`, sol: R`~~~batch help.bat
@echo off
set /? | findstr /n /c:"%%PATH:str1=str2%%" /c:"%%PATH:~10,5%%" /c:"%%PATH:~-10%%" /c:"%%PATH:~0,-2%%"
~~~

~~~text الناتج (اتشغّل فعلًا): رقم السطر في set /? ومعناه
70:    %PATH:str1=str2%
81:    %PATH:~10,5%
90:    %PATH:~-10%
94:    %PATH:~0,-2%
~~~

والكلام اللي تحت أول واحد:

~~~text set /? (من السطر 72)
would expand the PATH environment variable, substituting each occurrence
of "str1" in the expanded result with "str2".  "str2" can be the empty
string to effectively delete all occurrences of "str1" from the expanded
output.
~~~

وتحت التاني: [[use only the 5 characters that begin at the 11th (offset 10) character]]، و [[If either number (offset or length) is negative, then the number used is the length of the environment variable value added to the offset or length specified.]]

~~~batch d4.bat
@echo off
set "t=%time%"
echo time=[%t%]
echo [%t:~0,5%]
echo [%t::=-%]
~~~

~~~text الناتج
time=[ 8:22:08.31]
[ 8:22]
[ 8-22-08.31]
~~~

**فخ في الدوّير:** أول مرة كتبت [[findstr /c:"%PATH:str1=str2%"]] على سطر الأوامر، وطلع [[FINDSTR: Search string too long.]]: cmd فك [[%PATH...%]] للـ PATH الحقيقي قبل ما findstr يشوفه. جوه ملف [[.bat]] بـ [[%%]] بقى الكلام حرفي.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** خد [[STAMP]] من [[powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmmss"]] واتأكد من شكله بـ [[echo %STAMP%| findstr /r /x "[0-9][0-9]*-[0-9][0-9]*"]]: PASS لو طابق، و FAIL لو لأ. وبعدين جرّب نفس الفحص على [[%date%]] و [[%time%]].`, done: R`الـ STAMP طلّع PASS، و [[%date%]] و [[%time%]] طلعوا FAIL (فيهم مسافة أو [[/]] أو [[:]]). والفحص بقى سطر تحطه في أي سكربت قبل ما يستخدم الاسم.`, sol: R`~~~batch d5.bat
@echo off
setlocal
for /f "delims=" %%s in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmmss"') do set "STAMP=%%s"
call :check "%STAMP%"
call :check "%date%"
call :check "%time%"
exit /b
:check
echo %~1| findstr /r /x "[0-9][0-9]*-[0-9][0-9]*" >nul && (echo PASS [%~1]) || (echo FAIL [%~1])
exit /b 0
~~~

~~~text الناتج (اتشغّل فعلًا)
PASS [20261223-082208]
FAIL [Wed 12/23/2026]
FAIL [ 8:22:08.88]
~~~

- [[/x]] = السطر كله لازم يطابق، مش جزء منه.
- النمط [0-9] وبعده [0-9] ونجمة = رقم واحد أو أكتر (findstr معندوش [[+]]، فبتكتب رقم وبعده [[*]]).
- [[echo %~1|]] من غير مسافة قبل [[|]]، وإلا المسافة هتبقى جزء من السطر و [[/x]] هيفشل.
- [[%date%]] فيه مسافة و [[/]]، و [[%time%]] فيه مسافة في الأول و [[:]]، فالاتنين FAIL.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** سكربت قديم على النت بياخد التاريخ بـ [[wmic os get localdatetime]]. جرّب [[where wmic]] على ويندوز 11 الحديث.`, done: R`على جهاز التجربة [[where wmic]] طلّع [[INFO: Could not find files for the given pattern(s).]]: wmic اتشال من ويندوز 11 الجديد (Microsoft قالت إنه deprecated)، فالسكربتات اللي معتمدة عليه بتقع، و PowerShell هو البديل اللي موجود في كل نسخة.`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> where wmic & echo exit=%errorlevel%
INFO: Could not find files for the given pattern(s).
exit=1
~~~

جهاز التجربة ويندوز 11 Build 26300، و WMIC مش متسطّب عليه (حسب وثائق Microsoft بقى deprecated وبقى Feature on Demand في الإصدارات الجديدة). والبديل اللي بيطلّع نفس التاريخ في كل نسخة: [[powershell -NoProfile -Command "Get-Date -Format yyyyMMddHHmmss"]].` },
          ],
          deep: {
            why: R`[[%date%]] و [[%time%]] معمولين للعرض للإنسان، فبيتبعوا إعداداته. والسكربتات محتاجة شكل للآلة، ثابت.`,
            how: R`**الحروف في [[-Format]]:**

| | معناه | مثال |
|---|---|---|
| [[yyyy]] | السنة | [[2026]] |
| [[MM]] | الشهر (**كابيتال**) | [[10]] |
| [[dd]] | اليوم | [[29]] |
| [[HH]] | الساعة ٢٤ بصفر | [[02]] |
| [[hh]] | الساعة ١٢ | [[02]] — ومش هتعرف الصبح ولا بالليل |
| [[mm]] | الدقيقة (**صغيرة**) | [[05]] |
| [[ss]] | الثانية | [[06]] |

و [[MM]] مقابل [[mm]] أشهر غلطة: الأولى شهر والتانية دقيقة.

**ليه مش [[wmic]]؟** السكربتات القديمة كانت بتستخدم [[wmic os get localdatetime]]. و wmic **اتشال** من ويندوز في الإصدارات الحديثة (Microsoft قالت إنه deprecated واتشال كـ optional feature). فمتبنيش عليه.

**وتمن PowerShell:** [[powershell -NoProfile]] بياخد حوالي نص ثانية يقوم. في سكربت backup مرة في الليلة، مش مهم. في loop بيتكرر ١٠٠٠ مرة، مهم — اطلب الوقت مرة واحدة برا الـ loop.

**ولو مش عايز PowerShell خالص؟** في CMD نفسه ممكن تصلّح المسافة:

~~~bat
set "T=%time: =0%"
REM " 2:03:27.85"  ->  "02:03:27.85"
~~~

[[%time: =0%]] بتبدّل كل مسافة بصفر. بس [[%date%]] لسه مشكلته إنه جاي من الإعدادات، ومفيش حل نضيف ليه في CMD لوحده.`,
            when: R`أي اسم ملف أو فولدر أو سطر لوج فيه تاريخ أو وقت.`,
            mistakes: R`[[%date:~10,4%]] (بيشتغل على جهاز واحد). أو [[%time%]] في اسم ملف. أو [[hh]] بدل [[HH]]. أو [[mm]] للشهر. أو [[wmic]] في سكربت جديد.`
          },
          teach: R`## الساعة كانت ٢ وتلات دقايق بالليل

~~~bat
echo [%time%]
echo [%date%]
~~~

~~~text اتشغّل فعلًا · ويندوز 11
[ 2:03:27.85]
[Thu 10/29/2026]
~~~

---

## ١. التلات مشاكل

| | المشكلة |
|---|---|
| [[ 2:03]] | **مسافة** قبل الساعة — لحد ٩:٥٩ |
| [[2:03:27]] | [[:]] **ممنوعة** في أسماء الملفات |
| [[10/29/2026]] | [[/]] **ممنوعة** — والشكل كله **جاي من إعدادات الجهاز** |

فـ [[backup-%time%.zip]] مستحيل يبقى اسم ملف سليم.

و [[%date%]] على جهاز تاني ممكن يبقى [[29/10/2026]] أو [[2026-10-29]] أو بالعربي. فالسكربت اللي بيقطّع [[%date:~10,4%]] **بيشتغل على جهازك بس**.

---

## ٢. الإصلاح: شكل انت اللي بتحدده

~~~bat
for /f %%T in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmmss"') do set "STAMP=%%T"
echo backup-%STAMP%.zip
~~~

~~~text اتشغّل فعلًا
backup-20261029-020506.zip
~~~

ثابت، ومن غير مسافات، ومن غير رموز ممنوعة، **وبيترتب صح بالاسم**.

---

## ٣. الحروف

| | معناه | |
|---|---|---|
| [[yyyy]] | السنة | [[2026]] |
| [[MM]] | **الشهر** | [[10]] |
| [[dd]] | اليوم | [[29]] |
| [[HH]] | الساعة ٢٤ بصفر | [[02]] |
| [[mm]] | **الدقيقة** | [[05]] |
| [[ss]] | الثانية | [[06]] |

> [[MM]] شهر، و [[mm]] دقيقة. **أشهر غلطة.**
> و [[hh]] (صغيرة) = ١٢ ساعة، ومش هتعرف الصبح من بالليل.

---

## ٤. ومن غير PowerShell؟

المسافة بس ليها حل:

~~~bat
set "T=%time: =0%"
REM " 2:03:27.85"  ->  "02:03:27.85"
~~~

بس [[%date%]] لسه جاي من الإعدادات. مفيش حل نضيف ليه في CMD لوحده.

> و [[wmic os get localdatetime]] اللي في السكربتات القديمة: wmic اتشال من ويندوز الحديث. **متبنيش عليه.**

---

## الخلاصة

- [[%time%]] فيه مسافة قبل ١٠ الصبح، و [[:]].
- [[%date%]] شكله من إعدادات الجهاز، وفيه [[/]].
- [[Get-Date -Format yyyyMMdd-HHmmss]] — ثابت في كل مكان.
- [[MM]] شهر، [[mm]] دقيقة.`,
          sol: R`الوقت والتاريخ والإصلاح اتشغّلوا الساعة ٢:٠٣ بالليل على ويندوز 11 (إعدادات إنجليزي أمريكي). شيل wmic من الوثائق، ومااتجرّبش.`,
          solCode: R`echo [%time%]
REM   [ 2:03:27.85]
echo [%date%]
REM   [Thu 10/29/2026]

for /f %%T in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmmss"') do set "STAMP=%%T"
echo backup-%STAMP%.zip
REM   backup-20261029-020506.zip`
        },

        {
          cmd: "08 و 09 مش أرقام",
          ref: [{ t: "Microsoft Learn: set", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/set_1" }],
          title: "set /a بيفتكر الصفر في الأول معناه octal",
          learn: R`تعرف ليه [[set /a 08]] بيفشل و [[010]] بيطلع ٨، وتحوّل أي رقم بصفر في أوله.`,
          out: R`حسابات الساعات والأيام والشهور ماتقعش في أغسطس وسبتمبر.`,
          use: {
            prog: R`أي رقم جاي من تاريخ أو وقت ([[08]] الشهر، [[09]] الساعة) بيبدأ بصفر. و [[set /a]] بيقراه octal.`,
            work: R`سكربت شغال طول السنة، ووقف في أغسطس. لأن الشهر [[08]]، و [[8]] مش رقم octal.`,
            cs: R`الصفر في الأول = octal (أساس ٨) — قاعدة من لغة C. وفي octal الأرقام من [[0]] لـ [[7]] بس، فـ [[8]] و [[9]] مش موجودين.`,
          },
          desc: R`**[[set /a h=010]]** ← [[010 = 8]]

مش ١٠. **٨.**

**و [[set /a h=08+1]]:**

[[Invalid number.  Numeric constants are either decimal (17), hexadecimal (0x11), or octal (021).]]

**ليه؟** [[set /a]] بيقرا أي رقم بيبدأ بصفر على إنه **octal** (أساس ٨). و [[010]] في octal = ٨. و [[08]] مش رقم octal أصلًا، لأن octal فيه من [[0]] لـ [[7]] بس.

**والمشكلة الحقيقية:** الأرقام اللي بتبدأ بصفر بتيجي من التواريخ والأوقات: الشهر [[08]]، والساعة [[09]]، والدقيقة [[05]]. فالسكربت بيشتغل طول السنة، **ويقع في أغسطس وسبتمبر**. أو بيشتغل طول اليوم، ويقع من ٨ لـ ٩:٥٩.

ولاحظ: الرسالة مش بتقول اسم المتغير ولا السطر. و [[%errorlevel%]] بعدها رقم غريب ([[1073750991]])، مش [[1]].

**الإصلاح: حط [[1]] قدامه واطرح [[100]]:**

[[set "h=08"]]

[[set /a n=1%h%-100]] ← [[8]]

[[1%h%]] بقت [[108]]، وده رقم عادي من غير صفر في الأول. و [[108-100]] = ٨. ولو [[h]] كانت [[12]]: [[112-100]] = ١٢. الحيلة دي شغالة لأي رقم من خانتين.`,
          example: R`@echo off
set /a h=010
echo 010 = %h%
REM   010 = 8             <-- الصفر في الأول = octal
set /a h=08+1
REM   Invalid number.  Numeric constants are either decimal (17), hexadecimal (0x11), or octal (021).
set "h=08"
set /a n=1%h%-100
echo %n%
REM   8`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[set /a]] بيقرا أي رقم بيبدأ بصفر على إنه octal (أساس ٨)، فـ [[010]] مش عشرة: ده ١×٨ + ٠ = ٨. ده نفس اللي بيحصل لما تاخد الشهر أو الساعة من [[%date%]] أو [[%time%]] وهي مكتوبة بصفر في الأول.",
            "بيطبع [[010 = 8]]، مش ١٠. مفيش أي error ولا تحذير، فالحسبة بتطلع غلط في صمت.",
            "octal أرقامه من ٠ لـ ٧ بس، فـ [[08]] و [[09]] مش أرقام صالحة: بيطبع [[Invalid number. Numeric constants are either decimal (17), hexadecimal (0x11), or octal (021).]] والمتغير [[h]] مش بيتغيّر. ده اللي بيوقّف السكربتات في شهر أغسطس وسبتمبر أو الساعة ٨ و ٩.",
            "بيحط [[08]] في [[h]] كنص عادي (من غير [[/a]])، زي القيمة اللي هتيجي من التاريخ أو الوقت. التنصيص حوالين [[h=08]] بيمنع مسافة مستخبية في آخر السطر تدخل في القيمة.",
            "**الحيلة**: [[%h%]] بيتبدّل بـ [[08]] قبل الحسبة، فالسطر يبقى [[set /a n=108-100]]. [[108]] مبيبدأش بصفر فيتقري عشري عادي، وطرح ١٠٠ بيشيل الواحد اللي ضفناه، فـ [[n]] = ٨. الحيلة دي بتشتغل لما الرقم خانتين بالظبط.",
            "بيطبع [[8]]: الرقم الصح من غير error. لو الرقم خانة واحدة بس (زي [[8]] من غير صفر)، [[1%h%]] هتبقى [[18]] والنتيجة تبقى غلط، فاستخدمها بس مع القيم اللي دايمًا خانتين."
          ],
          try: R`جرّب [[set /a x=07]] و [[set /a x=08]] و [[set /a x=0x1F]] و [[set /a x=017]] — وقبل كل واحدة اتوقّع الناتج. وبعدين جرّب الحيلة على [[09]] و [[10]] و [[00]].`,
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
set /a n=010
echo n=%n%
set h=08
set /a fixed=1%h%-100
echo fixed=%fixed%`, expect: [R`n=8`, R`fixed=8`] },
          ],
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[set /a x=010+010]] و [[set /a m=09]] وبعد التانية [[echo %errorlevel%]].`, done: R`[[x=16]] (٨ + ٨)، و [[09]] طلّع [[Invalid number.  Numeric constants are either decimal (17),]] وكمّلت [[hexadecimal (0x11), or octal (021).]]، و errorlevel بقى [[1073750991]] مش [[1]]: فـ [[if errorlevel 1]] بيمسكه بس [[if %errorlevel%==1]] لأ.`, sol: R`~~~batch d1.bat
@echo off
set /a x=010+010
echo x=%x%
set /a m=09
echo errorlevel=%errorlevel%
if errorlevel 1 echo if-errorlevel-1 caught it
if %errorlevel%==1 (echo equals 1) else (echo not equal to 1)
~~~

~~~text الناتج (اتشغّل فعلًا)
x=16
Invalid number.  Numeric constants are either decimal (17),
errorlevel=1073750991
hexadecimal (0x11), or octal (021).
if-errorlevel-1 caught it
not equal to 1
~~~

- [[010]] بصفر في الأول = octal = ٨. فـ ٨ + ٨ = [[16]].
- [[09]] مش رقم octal صحيح (الأرقام من ٠ لـ ٧)، فطلع الخطأ على سطرين (والسطر التاني ظهر بعد [[errorlevel=]] لأن الخطأ على stderr والناتج على stdout، وكل واحد بيتطبع بتوقيته).
- الكود [[1073750991]]: [[if errorlevel 1]] بتمسكه (≥ ١)، بس [[if %errorlevel%==1]] لأ.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[set /?]] بس، لاقي السطور اللي بتشرح الأرقام اللي بتبدأ بصفر.`, done: R`[[prefixed by 0x for hexadecimal numbers, and 0 for octal numbers.]] و [[So 0x12 is the same as 18 is the same as 022. Please note that the octal]] وبعدها [[9 are not valid octal digits.]]: القاعدة مكتوبة في الـ help من زمان.`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> set /? | findstr /n /c:"octal" /c:"0x12" /c:"9 are not"
59:prefixed by 0x for hexadecimal numbers, and 0 for octal numbers.
60:So 0x12 is the same as 18 is the same as 022. Please note that the octal
61:notation can be confusing: 08 and 09 are not valid numbers because 8 and
62:9 are not valid octal digits.
~~~

[[/n]] بيحط رقم السطر، فتقدر تفتح [[set /?]] وتروح للمكان ده بالظبط. والجملة صريحة: [[08 and 09 are not valid numbers]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[set "month=08"]] وبعده [[set /a next=%month%+1]]. شغّله، وصلّحه بالحيلة، وجرّب على [[12]] كمان.`, done: R`الأصلي وقع بـ [[Invalid number]]. [[set /a next=1%month%-100+1]] طلّع [[9]] لـ [[08]] و [[13]] لـ [[12]] (ولو عايز الشهر بعد ١٢ يرجع ١ زوّد [[if %next% gtr 12 set next=1]]).`, sol: R`~~~batch d3.bat
@echo off
set "month=08"
set /a next=%month%+1
echo plain: next=%next%
set /a next=1%month%-100+1
echo trick 08: next=%next%
set "month=12"
set /a next=1%month%-100+1
if %next% gtr 12 set next=1
echo trick 12: next=%next%
~~~

~~~text الناتج (اتشغّل فعلًا)
Invalid number.  Numeric constants are either decimal (17),
hexadecimal (0x11), or octal (021).
plain: next=
trick 08: next=9
trick 12: next=1
~~~

- الأصلي: [[set /a]] وقع، و [[next]] فضل فاضي، والسكربت كمّل عادي.
- [[1%month%]] بيحط [[1]] قبل الرقم: [[108]]. ومفيش صفر في الأول، فبقى عشري. وبعدين [[- 100]] بيرجّع [[8]]، و [[+1]] = [[9]].
- مع [[12]]: [[112 - 100 + 1 = 13]]، و [[if %next% gtr 12 set next=1]] رجّعه [[1]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** الحيلة على رقم من خانة واحدة: [[set "h=8"]] و [[set /a n=1%h%-100]].`, done: R`طبع [[-82]]: [[18-100]]. الحيلة بتفترض خانتين بالظبط، فلو القيمة ممكن تيجي [[8]] مرة و [[08]] مرة لازم طريقة تانية (اللي في التمرين الجاي).`, sol: R`~~~batch d4.bat
@echo off
set "h=8"
set /a n=1%h%-100
echo n=%n%
~~~

~~~text الناتج (اتشغّل فعلًا)
n=-82
~~~

[[1%h%]] بقت [[18]] مش [[108]]، و [[18 - 100 = -82]]. الحيلة بتفترض **خانتين بالظبط**. [[%time:~0,2%]] بيطلّع [[ 8]] (بمسافة) قبل ١٠ الصبح، و [[1 8]] هتبقى حاجة تانية خالص. يعني لازم تعرف شكل القيمة قبل ما تختار الحيلة.` },
            { lvl: 'تحدي', t: R`**مسألة:** label [[:num]] بياخد اسم متغير ويشيل كل الأصفار اللي في أوله بلوب، من غير ما يمسح الرقم كله لو كان [[000]]، وبعدين يعمله [[set /a]]. اختبره على [[007]] و [[000]] و [[10]] و [[8]] و [[09]].`, done: R`الناتج [[7]] و [[0]] و [[10]] و [[8]] و [[9]] ومفيش ولا [[Invalid number]]. اللوب بيقف لما يفضل حرف واحد ([[if "!v:~1!"==""]]) فـ [[000]] بقت [[0]] مش فاضية.`, sol: R`~~~batch num.bat
@echo off
setlocal enabledelayedexpansion
for %%v in (007 000 10 8 09) do (
    set "x=%%v"
    call :num x
    echo %%v -^> !x!
)
exit /b

:num
rem strip leading zeros from the variable named %1, keep one digit, then set /a
set "v=!%1!"
:strip
if "!v:~1!"=="" goto :done
if "!v:~0,1!"=="0" (set "v=!v:~1!" & goto :strip)
:done
set /a %1=v
exit /b 0
~~~

~~~text الناتج (اتشغّل فعلًا)
007 -> 7
000 -> 0
10 -> 10
8 -> 8
09 -> 9
~~~

- [[!%1!]] بيقرا المتغير اللي **اسمه** جاي في [[%1]] ([[x]])، و [[set /a %1=v]] بيكتب فيه.
- اللوب [[:strip]] بيشيل أول حرف طول ما هو [[0]]، وبيقف لما يفضل حرف واحد ([[if "!v:~1!"==""]])، فـ [[000]] بقت [[0]] مش فاضية.
- [[set /a %1=v]] من غير [[!]]: جوه [[set /a]] أسامي المتغيرات بتتقري لوحدها.
- [[-^>]] لأن [[>]] لوحدها كانت هتبقى توجيه لملف.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** لف على الشهور [[01]] لـ [[12]] بالحيلة [[1%m%-100]] وقارن الناتج بالرقم المتوقّع، واطبع عدد الـ PASS. وبعدين نفس اللوب بـ [[set /a n=%m%]] من غير حيلة.`, done: R`بالحيلة: [[pass=12]]. من غير الحيلة: [[08]] و [[09]] بس اللي وقعوا بـ Invalid number، و [[01]] لـ [[07]] عدّوا (octal وأرقام عشري زي بعض تحت ٨)، و [[10]] و [[11]] و [[12]] عدّوا. يعني الباج بيبان شهرين في السنة بس، وده اللي بيخليه يعيش سنين.`, sol: R`~~~batch d6.bat
@echo off
setlocal enabledelayedexpansion
set pass=0
for %%m in (01 02 03 04 05 06 07 08 09 10 11 12) do (
    set /a n=1%%m-100
    set /a want=1%%m-100
    if !n!==!want! set /a pass+=1
)
rem compare with the real number written by hand
set pass=0
set i=0
for %%m in (01 02 03 04 05 06 07 08 09 10 11 12) do (
    set /a i+=1
    set /a n=1%%m-100
    if !n!==!i! set /a pass+=1
)
echo trick: pass=!pass!
set pass=0
set i=0
for %%m in (01 02 03 04 05 06 07 08 09 10 11 12) do (
    set /a i+=1
    set "n="
    set /a n=%%m 2>nul
    if "!n!"=="!i!" (set /a pass+=1) else (echo   plain failed on %%m: n=[!n!])
)
echo plain: pass=!pass!
~~~

~~~text الناتج (اتشغّل فعلًا)
trick: pass=12
  plain failed on 08: n=[]
  plain failed on 09: n=[]
plain: pass=10
~~~

- المقارنة مع [[i]] (عدّاد من ١ لـ ١٢)، مش مع نفس الحيلة، عشان الاختبار ميبقاش بيقارن الحاجة بنفسها. (أول لوب في الملف كان غلطة من النوع ده: بيقارن الحيلة بالحيلة، وسبته عشان يوضح ليه اتشال من الحساب.)
- [[01]] لـ [[07]] نفس القيمة في octal وعشري، و [[10]] و [[11]] و [[12]] مفيهمش صفر. فالباج بيظهر في أغسطس وسبتمبر بس.` },
          ],
          deep: {
            why: R`CMD أخد قاعدة الأرقام من لغة C: الصفر في الأول octal، و [[0x]] hex. والقاعدة دي منطقية للمبرمجين، ومفاجئة لأي حد بيتعامل مع تواريخ.`,
            how: R`**جدول [[set /a]]:**

| اللي بتكتبه | بيتقري كـ | القيمة |
|---|---|---|
| [[10]] | decimal | ١٠ |
| [[010]] | **octal** | **٨** |
| [[0x10]] | hex | ١٦ |
| [[07]] | octal | ٧ — شغال بالصدفة |
| [[08]] | octal غلط | **خطأ** |
| [[09]] | octal غلط | **خطأ** |

ولاحظ إن [[01]] لحد [[07]] **بيشتغلوا** — لأنهم نفس القيمة في octal و decimal. فالسكربت بيعدّي يناير ليوليو، ويقع في أغسطس. وده اللي بيخلي الباج يستخبى شهور.

**وكود الخروج الغريب:** [[1073750991]] = [[0x400023CF]]. مش [[1]] ولا [[9]] ولا أي رقم صغير. فلو بتفحص [[if errorlevel 1]] بعد [[set /a]]، هتمسكه (لأنه ≥ ١). بس لو بتطبعه، متستغربش.

**الحيلة مع رقم من خانة واحدة:** لو [[h]] ممكن تبقى [[8]] (من غير صفر)، [[1%h%-100]] = [[18-100]] = [[-82]] — غلط. فالحيلة للأرقام اللي **دايمًا** خانتين. ولو مش متأكد:

~~~bat
REM شيل الصفر اللي في الأول لو موجود
if "%h:~0,1%"=="0" set "h=%h:~1%"
set /a n=%h%
~~~

**وفي PowerShell المشكلة مش موجودة:**

~~~powershell
[int]'08'      # 8
[int]'010'     # 10
~~~

فلو حسابات التاريخ في السكربت كتير، ده سبب كويس تنقلها لـ PowerShell.`,
            when: R`أي [[set /a]] على رقم جاي من [[%date%]] أو [[%time%]] أو من ملف أو من المستخدم.`,
            mistakes: R`[[set /a m=%month%+1]] على شهر [[08]]. أو تختبر في يناير وتفتكر إنه شغال. أو الحيلة على رقم ممكن يكون خانة واحدة.`
          },
          teach: R`## الصفر في الأول

~~~bat
set /a h=010
echo 010 = %h%
~~~

~~~text اتشغّل فعلًا · ويندوز 11
010 = 8
~~~

**مش ١٠. ٨.**

~~~bat
set /a h=08+1
~~~

~~~text اتشغّل فعلًا
Invalid number.  Numeric constants are either decimal (17),
hexadecimal (0x11), or octal (021).
~~~

---

## ١. ليه؟

[[set /a]] بيقرا أي رقم بيبدأ بصفر على إنه **octal** — أساس ٨. قاعدة من لغة C.

| | بيتقري كـ | |
|---|---|---|
| [[10]] | decimal | ١٠ |
| [[010]] | **octal** | **٨** |
| [[0x10]] | hex | ١٦ |
| [[07]] | octal | ٧ — شغال **بالصدفة** |
| [[08]] و [[09]] | octal غلط | **خطأ** |

---

## ٢. والمشكلة الحقيقية

الأرقام اللي بصفر في أولها بتيجي من **التواريخ**:

~~~text
الشهر:   01 02 03 04 05 06 07 | 08 09   <-- هنا بيقع
الساعة:  00 01 ... 07          | 08 09
~~~

**السكربت بيعدّي يناير ليوليو، ويقع في أغسطس.** والباج بيستخبى شهور.

> والرسالة مش بتقول اسم المتغير ولا السطر. و [[%errorlevel%]] بعدها [[1073750991]] — رقم غريب، مش [[1]].

---

## ٣. الإصلاح

~~~bat
set "h=08"
set /a n=1%h%-100
echo %n%
~~~

~~~text اتشغّل فعلًا
8
~~~

~~~text
1%h%   ->  108      (من غير صفر في الأول)
108 - 100  ->  8
~~~

> شغالة للأرقام اللي **دايمًا** خانتين. لو [[h]] ممكن تبقى [[8]] من غير صفر، [[18-100]] = [[-82]].

---

## ٤. وفي PowerShell؟

~~~powershell
[int]'08'      # 8
[int]'010'     # 10
~~~

مفيش مشكلة. فلو حسابات التاريخ كتير، ده سبب كويس تنقلها.

---

## الخلاصة

- صفر في الأول = octal.
- [[08]] و [[09]] = خطأ. [[010]] = ٨.
- السكربت بيقع في أغسطس وسبتمبر، ومن ٨ لـ ١٠ الصبح.
- [[set /a n=1%h%-100]] لأي رقم خانتين.`,
          sol: R`الـ octal والخطأ والحيلة اتشغّلوا في ملف [[.bat]] على ويندوز 11.`,
          solCode: R`set /a h=010
echo 010 = %h%
REM   010 = 8
set /a h=08+1
REM   Invalid number.  Numeric constants are either decimal (17), hexadecimal (0x11), or octal (021).
REM   errorlevel = 1073750991
set "h=08"
set /a n=1%h%-100
echo %n%
REM   8`
        },

        {
          cmd: "robocopy نجح وسكربتك قال فشل",
          ref: [{ t: "Microsoft Learn: robocopy", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/robocopy" }],
          title: "كل أداة ليها معنى خاص لكود الخروج",
          learn: R`تقرا كود خروج [[robocopy]] صح، وتعرف إن «صفر = نجاح» مش قاعدة عامة.`,
          out: R`سكربت backup بيقول «فشل» لما يفشل بس.`,
          use: {
            prog: R`[[if errorlevel 1]] هي القاعدة اللي بيستخدمها الكل. و [[robocopy]] بيرجّع [[1]] لما **ينجح وينسخ**. فالقاعدة دي بتقلب النتيجة.`,
            work: R`سكربت backup بيبعت إيميل «فشل» كل ليلة، فالناس اتعودت تتجاهله. ويوم ما يفشل فعلًا، محدش هياخد باله.`,
          },
          desc: R`نسخت فولدر بـ [[robocopy]] تلات مرات:

| المرة | اللي حصل | [[errorlevel]] |
|---|---|---|
| الأولى | نسخ ملف جديد | **[[1]]** |
| التانية | مفيش جديد | [[0]] |
| لفولدر مش موجود | **فشل** | [[16]] |

**يعني [[1]] = نجاح.** و [[if errorlevel 1 echo FAILED]] — اللي بيستخدمها الكل — قالت **[[FAILED]]** على نسخة ناجحة.

**وده مش باج.** [[robocopy]] بيستخدم كود الخروج كـ **bits** — كل bit معناه حاجة:

| الرقم | معناه |
|---|---|
| [[0]] | مفيش حاجة اتنسخت، ومفيش مشكلة |
| [[1]] | ملفات اتنسخت بنجاح |
| [[2]] | فيه ملفات زيادة في الوجهة |
| [[4]] | فيه ملفات مختلفة (mismatch) |
| [[8]] | **فيه ملفات فشلت** |
| [[16]] | **فشل خطير** — مفيش حاجة اتنسخت |

وبتتجمع: [[3]] = اتنسخ + فيه زيادة. وكل حاجة **أقل من ٨** نجاح.

**الإصلاح:**

[[if %errorlevel% geq 8 (echo FAILED) else (echo ok)]]

← [[ok, code=0]] للنسخة العادية، و [[FAILED, code=16]] للفولدر الغلط.

**والقاعدة الأعم:** قبل ما تكتب [[if errorlevel]] بعد أي أداة، اعرف الأداة دي بترجّع إيه. [[robocopy]] و [[xcopy]] و [[choice]] و [[findstr]] كل واحد ليه نظامه.`,
          example: R`@echo off
robocopy src dst /NJH /NJS /NFL /NDL >nul
REM   errorlevel: 1 لما نسخ ملفات، 0 لما مفيش جديد، 16 لما فشل
if %errorlevel% geq 8 (echo FAILED, code=%errorlevel%) else (echo ok, code=%errorlevel%)`,
          lines: [
            R`من غير ما الأوامر تتطبع.`,
            R`[[/NJH /NJS]] بيشيلوا العنوان والملخص، و [[/NFL /NDL]] بيشيلوا قايمة الملفات والفولدرات. وكله لـ [[nul]] — الكود بس اللي يهمنا.`,
            R`**[[geq 8]]**: ٨ وأكتر = فشل. وأي حاجة أقل = نجاح، حتى لو مش صفر.`,
          ],
          try: R`اعمل [[src]] فيه ملف، ونفّذ [[robocopy src dst]] تلات مرات: أول مرة، وتاني مرة من غير تغيير، وبعد ما تضيف ملف في [[dst]] بس (هتلاقي [[2]]). واطبع [[%errorlevel%]] كل مرة.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[src]] فيه [[a.txt]]. نفّذ [[robocopy src dst]] أول مرة، وتاني مرة من غير تغيير، وبعد ما تعدّل [[src\a.txt]]، وبعد ما تزوّد ملف في [[dst]] بس وملف جديد في [[src]]، ومرة بـ [[nosuch]] بدل [[src]]. اكتب الخمس أكواد قبل ما تشغّل.`, done: R`الأكواد [[1]] و [[0]] و [[1]] و [[3]] و [[16]]. الـ [[3]] = [[1]] (اتنسخ) + [[2]] (فيه زيادة في dst): الكود bits بتتجمع، و [[16]] بس هو الفشل الحقيقي هنا.`, sol: R`~~~batch codes.bat
@echo off
robocopy src dst >nul
echo 1st run: %errorlevel%
robocopy src dst >nul
echo 2nd run, nothing changed: %errorlevel%
echo changed>> src\a.txt
robocopy src dst >nul
echo after editing a.txt: %errorlevel%
echo extra> dst\only-in-dst.txt
echo new> src\b.txt
robocopy src dst >nul
echo new in src + extra in dst: %errorlevel%
robocopy nosuch dst >nul
echo source missing: %errorlevel%
~~~

~~~text الناتج (اتشغّل فعلًا)
1st run: 1
2nd run, nothing changed: 0
after editing a.txt: 1
new in src + extra in dst: 3
source missing: 16
~~~

كود robocopy مجموعة bits: [[1]] اتنسخ حاجة، [[2]] فيه ملفات زيادة في الهدف، [[4]] فيه mismatch، [[8]] فيه فشل، [[16]] خطأ كبير. فـ [[3 = 1 + 2]]. وأي رقم أقل من ٨ معناه «مفيش فشل».` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[robocopy src dst >nul || echo FAILED]] في سكربت باك أب. جرّبه وفي dst ملف زيادة.`, done: R`طبع [[FAILED]] مع إن مفيش حاجة فشلت (الكود كان [[2]])، لأن [[||]] بيشتغل على أي كود غير صفر. الإصلاح [[if errorlevel 8 (echo FAILED) else (echo ok)]] أو [[geq 8]] زي المثال، وبقى يطبع [[ok]].`, sol: R`~~~text الناتج (اتشغّل فعلًا: في dst ملف زيادة)
> robocopy src dst >nul || echo FAILED
FAILED
~~~

[[||]] بيشتغل لأي كود غير صفر، والكود هنا [[2]] (زيادة في الهدف). الإصلاح:

~~~batch d2fix.bat
@echo off
robocopy src dst >nul
echo code=%errorlevel%
if errorlevel 8 (echo FAILED) else (echo ok)
~~~

~~~text الناتج
code=2
ok
~~~

[[if errorlevel 8]] = «٨ أو أكتر» = الفشل الحقيقي بس.` },
            { lvl: 'تطبيق', t: R`**ابني:** label [[:robo]] بيشغّل [[robocopy %1 %2 /NJH /NJS /NFL /NDL]]، ويطبع رسالة لكل حالة ([[0]] مفيش جديد، [[1]] اتنسخ، [[2]] أو [[3]] فيه زيادة في الهدف، [[8]] أو أكتر فشل)، ويرجّع [[0]] لأي حاجة تحت ٨ والكود الحقيقي لو فشل.`, done: R`أول نسخة طبعت «اتنسخ» و [[%errorlevel%]] بعد [[call :robo]] كان [[0]]، ومصدر مش موجود طبع «فشل» ورجّع [[16]]. فـ [[&&]] و [[||]] بعد [[call :robo]] بقوا شغالين صح.`, sol: R`~~~batch robo.bat
@echo off
call :robo src dst2 && echo   caller: success || echo   caller: failure
echo   errorlevel after call :robo = %errorlevel%
call :robo src dst2 && echo   caller: success || echo   caller: failure
echo extra> dst2\x.txt
call :robo src dst2 && echo   caller: success || echo   caller: failure
call :robo nosuch dst2 && echo   caller: success || echo   caller: failure
echo   errorlevel after call :robo = %errorlevel%
exit /b

:robo
robocopy %1 %2 /NJH /NJS /NFL /NDL >nul
set RC=%errorlevel%
if %RC% geq 8 (echo [robo] failed, code %RC%& exit /b %RC%)
if %RC% geq 2 (echo [robo] extra files in the target, code %RC%& exit /b 0)
if %RC%==1 (echo [robo] copied& exit /b 0)
echo [robo] nothing new
exit /b 0
~~~

~~~text الناتج (اتشغّل فعلًا)
[robo] copied
  caller: success
  errorlevel after call :robo = 0
[robo] nothing new
  caller: success
[robo] extra files in the target, code 2
  caller: success
[robo] failed, code 16
  caller: failure
  errorlevel after call :robo = 16
~~~

- [[:robo]] بيترجم كود robocopy لكود «عادي»: [[0]] لأي حاجة تحت ٨، والكود الحقيقي لو فشل. فاللي بينادي يقدر يستخدم [[&&]] و [[||]] من غير ما يعرف قواعد robocopy.
- الشروط من الأكبر للأصغر ([[geq 8]] ثم [[geq 2]] ثم [[==1]])، نفس قاعدة [[if errorlevel]].
- [[/NJH /NJS /NFL /NDL]] بيشيلوا العنوان والملخص وأسامي الملفات والفولدرات، فالناتج بيبقى رسالة الـ label بس.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[robocopy /?]] بس: إيه اللي بيعمله [[/L]]؟ جرّبه على [[src]] فيه ملف جديد، وشوف الكود ومحتوى [[dst]] بعدها.`, done: R`[[/L]] بيعرض اللي **كان** هيتعمل من غير نسخ: طبع [[New File]] للملف الجديد و [[*EXTRA File]] للزيادة، والكود [[3]] زي التشغيل الحقيقي، و [[dir /b dst]] لسه من غير الملف الجديد. ده الـ dry-run بتاع robocopy.`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> robocopy /? | findstr /c:" /L "
                 /L :: List only - don't copy, timestamp or delete any files.
> robocopy src dst /L /NJH /NJS /NDL & echo code=%errorlevel% & dir /b dst

	  *EXTRA File 		       7	C:\scratch\u18b\l5\dst\only-in-dst.txt
	    New File  		       3	C:\scratch\u18b\l5\src\c-new.txt
code=3
a.txt
b.txt
only-in-dst.txt
~~~

[[/L]] عرض الملف الجديد ([[New File]]) والزيادة ([[*EXTRA File]])، ورجّع نفس الكود اللي التشغيل الحقيقي كان هيرجّعه ([[3]])، و [[dst]] لسه مفيهوش [[c-new.txt]]. فالسكربت بتاعك بيتجرّب بـ [[/L]] بنفس منطق الأكواد.` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** شغّل [[robocopy src dst /NJH /NDL /NFL]] (من غير [[/NJS]]) واقرا سطر [[Files :]] بـ [[findstr /c:"Files :"]]. الأعمدة الست معناها إيه؟ وطلّع عمود FAILED في متغير بـ [[for /f "tokens=..."]].`, done: R`السطر كان [[Files :         3         1         2         0         0         1]]: Total و Copied و Skipped و Mismatch و FAILED و Extras (العناوين من سطر فوقه في الملخص). و [[for /f "tokens=7"]] (لأن [[Files]] و [[:]] أول توكنين) طلّع [[0]]، والسكربت بقى يقول «٠ فشل» برقم مش بتخمين.`, sol: R`~~~text الناتج (اتشغّل فعلًا: الملخص من غير /NJS)
               Total    Copied   Skipped  Mismatch    FAILED    Extras
    Dirs :         1         0         1         0         0         0
   Files :         3         1         2         0         0         1
   Bytes :        22         3        19         0         0         7
~~~

~~~batch d5.bat
@echo off
echo again> src\d-new.txt
for /f "tokens=7" %%f in ('robocopy src dst /NJH /NDL /NFL ^| findstr /c:"Files :"') do set "FAILED=%%f"
echo FAILED column: %FAILED%
~~~

~~~text الناتج
FAILED column: 0
~~~

- العناوين في السطر اللي فوق: Total و Copied و Skipped و Mismatch و FAILED و Extras.
- في سطر [[Files :]] التوكنز: [[Files]] (١) و [[:]] (٢) وبعدين الأرقام، فـ FAILED هو التوكن ٧.
- [[^|]] جوه [[for /f ('...')]] لأن الـ pipe لازم يتهرب عشان يوصل للأمر اللي جوه.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[robocopy /?]] لاقي [[/MIR]] و [[/XO]] واكتب كل واحد بيعمل إيه، وإيه الخطر في [[/MIR]] لو المصدر غلط.`, done: R`[[/MIR :: MIRror a directory tree (equivalent to /E plus /PURGE).]] و [[/XO :: eXclude Older files.]]. والخطر: [[/PURGE]] بيمسح من الهدف أي حاجة مش في المصدر، فمصدر فاضي بالغلط = هدف بيتمسح. عشان كده [[/MIR]] تتجرّب بـ [[/L]] الأول.`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> robocopy /? | findstr /c:"/MIR ::" /c:"/XO ::" /c:"/PURGE ::"
             /PURGE :: delete dest files/dirs that no longer exist in source.
               /MIR :: MIRror a directory tree (equivalent to /E plus /PURGE).
                /XO :: eXclude Older files.
~~~

- [[/MIR]] = [[/E]] (كل الفولدرات حتى الفاضية) + [[/PURGE]] (امسح من الهدف أي حاجة مش في المصدر).
- [[/XO]] = متنسخش ملف لو نسخة الهدف أحدث.
- الخطر: لو المصدر غلط (فولدر فاضي، أو متغير فاضي فالمسار بقى فولدر تاني)، [[/PURGE]] هيمسح الهدف كله عشان «يطابقه». متجرّبتش [[/MIR]] على حاجة حقيقية هنا، والقاعدة: [[/MIR]] تتجرّب بـ [[/L]] الأول وتبص على سطور [[*EXTRA]] اللي هتتمسح.` },
          ],
          deep: {
            why: R`[[robocopy]] بيقولك **إيه** اللي حصل بالظبط، مش بس نجح ولا فشل. والمعلومة الزيادة دي بتكسر أي سكربت مفترض إن غير الصفر فشل.`,
            how: R`**[[if errorlevel N]] معناها ≥ N، مش = N.** فـ [[if errorlevel 1]] بتمسك [[1]] و [[2]] و [[16]] كلهم. ودي من الحاجات اللي اتعلمناها في درس [[choice]] في قسم batch — هنا بتقلب ضدك.

**أكواد أدوات تانية:**

| الأداة | النجاح | ملاحظة |
|---|---|---|
| أغلب الأوامر | [[0]] | |
| [[robocopy]] | **[[0]] لحد [[7]]** | ٨+ فشل (اتجرّب) |
| [[xcopy]] | [[0]] | [[1]] = مفيش ملفات اتلقت، [[4]] = خطأ (من الوثائق) |
| [[findstr]] / [[find]] | [[0]] = لقى | [[1]] = **ملقاش** — مش فشل! |
| [[choice]] | رقم الاختيار | [[1]] = أول اختيار |
| [[ping]] | [[0]] = فيه رد | شوف درس ٩ |

**و [[findstr]] تحديدًا:** [[findstr "ERROR" log.txt]] بيرجّع [[1]] لما **مفيش أخطاء** في اللوج. فلو سكربتك بيقول «فشل» على [[errorlevel 1]] بعدها، هيقول فشل لما كل حاجة تمام.

**وفي PowerShell:** نفس الحكاية. [[$LASTEXITCODE]] بعد [[robocopy]] هيبقى [[1]] للنجاح:

~~~powershell
robocopy src dst /NJH /NJS /NFL /NDL | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy فشل: $LASTEXITCODE" }
~~~

**ولو السكربت بيرجّع كود لحد تاني** (Task Scheduler أو CI)، حوّل كود robocopy لصفر عند النجاح، وإلا هيبان فشل هناك كمان:

~~~bat
if %errorlevel% geq 8 exit /b %errorlevel%
exit /b 0
~~~`,
            when: R`بعد كل [[robocopy]]، وقبل أي [[if errorlevel]] بعد أداة مش متأكد من أكوادها.`,
            mistakes: R`[[if errorlevel 1]] بعد [[robocopy]]. أو [[findstr]] ملقاش فتعتبره فشل. أو السكربت بيرجّع [[1]] لـ Task Scheduler بعد نسخة ناجحة.`
          },
          teach: R`## تلات نسخات

~~~bat
robocopy src dst /NJH /NJS /NFL /NDL >nul
echo first copy: errorlevel=%errorlevel%
robocopy src dst /NJH /NJS /NFL /NDL >nul
echo second copy: errorlevel=%errorlevel%
robocopy src nosuch_drive_Q:\x /NJH /NJS /NFL /NDL >nul 2>&1
echo bad dest: errorlevel=%errorlevel%
~~~

~~~text اتشغّل فعلًا · ويندوز 11
first copy: errorlevel=1
second copy: errorlevel=0
bad dest: errorlevel=16
~~~

**[[1]] = نجح ونسخ.**

---

## ١. والسكربت اللي الكل بيكتبه

~~~bat
echo hi2> src\b.txt
robocopy src dst /NJH /NJS /NFL /NDL >nul
if errorlevel 1 (echo script says: FAILED) else (echo script says: ok)
~~~

~~~text اتشغّل فعلًا
script says: FAILED     <-- على نسخة ناجحة
~~~

> سكربت backup بيبعت «فشل» كل ليلة، فالناس بتتعود تتجاهله. **ويوم ما يفشل فعلًا، محدش هياخد باله.**

---

## ٢. كود robocopy = bits

| | معناه |
|---|---|
| [[0]] | مفيش جديد، ومفيش مشكلة |
| [[1]] | ملفات اتنسخت بنجاح |
| [[2]] | ملفات زيادة في الوجهة |
| [[4]] | فيه ملفات مختلفة (mismatch) |
| [[8]] | **فيه ملفات فشلت** في النسخ |
| [[16]] | **فشل خطير**، مفيش حاجة اتنسخت |

وبتتجمع: [[3]] = اتنسخ + فيه زيادة. **كل حاجة أقل من ٨ نجاح.**

---

## ٣. الإصلاح

~~~bat
if %errorlevel% geq 8 (echo FAILED, code=%errorlevel%) else (echo ok, code=%errorlevel%)
~~~

~~~text اتشغّل فعلًا
ok, code=0
FAILED, code=16
~~~

---

## ٤. وأدوات تانية

| الأداة | |
|---|---|
| [[findstr]] / [[find]] | [[1]] = **ملقاش** — مش فشل |
| [[choice]] | رقم الاختيار اللي اتداس، مش نجاح وفشل |
| [[xcopy]] | [[1]] = مفيش ملفات اتلقت (من الوثائق) |
| [[ping]] | درس ٩ — وفيه مفاجأة |

> [[findstr "ERROR" log.txt]] بيرجّع [[1]] لما **مفيش أخطاء**. فاتعامل معاه كـ «لقى / ملقاش».

---

## ٥. ولو حد تاني بيقرا الكود

Task Scheduler أو CI بيعتبر أي غير صفر فشل:

~~~bat
if %errorlevel% geq 8 exit /b %errorlevel%
exit /b 0
~~~

~~~powershell وفي PowerShell
robocopy src dst /NJH /NJS /NFL /NDL | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy فشل: $LASTEXITCODE" }
~~~

---

## الخلاصة

- [[robocopy]]: أقل من ٨ = نجاح.
- [[if errorlevel 1]] بعده = بيقلب النتيجة.
- [[findstr]]: [[1]] = ملقاش.
- اعرف أكواد الأداة **قبل** ما تكتب [[if]].
- رجّع [[0]] للي بيستدعي سكربتك عند النجاح.`,
          sol: R`الأكواد التلاتة والسكربت الغلط والإصلاح اتشغّلوا على ويندوز 11. أكواد [[xcopy]] من وثائق Microsoft.`,
          solCode: R`robocopy src dst /NJH /NJS /NFL /NDL >nul
REM   errorlevel=1   (نسخ ملف — نجاح)
robocopy src dst /NJH /NJS /NFL /NDL >nul
REM   errorlevel=0   (مفيش جديد)
robocopy src nosuch_drive_Q:\x /NJH /NJS /NFL /NDL >nul 2>&1
REM   errorlevel=16  (فشل)

if errorlevel 1 (echo FAILED) else (echo ok)
REM   FAILED   <-- على نسخة ناجحة

if %errorlevel% geq 8 (echo FAILED, code=%errorlevel%) else (echo ok, code=%errorlevel%)
REM   ok, code=0  |  FAILED, code=16`
        },

        {
          cmd: "findstr مش regex كامل",
          ref: [{ t: "Microsoft Learn: findstr", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/findstr" }],
          title: "المسافة معناها «أو»، و + و ? مش موجودين",
          learn: R`تعرف حدود [[findstr]]: المسافة = OR، و [[/c:]] للجملة، والـ regex الناقص.`,
          out: R`تدوّر على جملة وتلاقيها هي بس.`,
          use: {
            prog: R`[[findstr "disk full"]] بتدوّر على «disk» **أو** «full». فالسكربت اللي بيدوّر على رسالة خطأ معينة بيلاقي حاجات تانية خالص.`,
            work: R`سكربت مراقبة بيدوّر على [["connection refused"]] في اللوج، وبيصحّي الناس الساعة ٣ عشان سطر فيه «connection established».`,
          },
          desc: R`لوج فيه أربع سطور: [[disk ok]] و [[full moon]] و [[disk full]] و [[all good]].

**[[findstr "disk full" log2.txt]]:**

[[disk ok]]

[[full moon]]

[[disk full]]

**تلات سطور.** لأن المسافة جوه علامات التنصيص في [[findstr]] معناها **«أو»**: سطر فيه [[disk]] أو فيه [[full]].

**[[findstr /c:"disk full" log2.txt]]:**

[[disk full]]

[[/c:]] = الجملة دي بالظبط، بالمسافة.

**والمطب التاني: الـ regex ناقص.** جرّبت على [[color colour colouur]]:

| الـ pattern | النتيجة |
|---|---|
| [[colou*r]] | لقى — [[*]] شغالة |
| [[colou+r]] | **ملقاش** — [[+]] مش موجودة |
| [[colou?r]] | **ملقاش** — [[?]] مش موجودة |

[[findstr /r]] فيه [[.]] و [[*]] و [[^]] و [[$]] و [[[abc]]] و [[[^abc]]] بس. مفيش [[+]] ولا [[?]] ولا [[{n}]] ولا [[|]] ولا [[\d]]. ومبيقولش «مش فاهم» — بيدوّر على [[+]] كحرف عادي وبيرجّع «ملقاش».

**فلو محتاج regex حقيقي:** PowerShell — [[Select-String]] بيستخدم regex الـ .NET الكامل.`,
          example: R`findstr "disk full" log2.txt
REM   disk ok
REM   full moon
REM   disk full            <-- المسافة = «أو»
findstr /c:"disk full" log2.txt
REM   disk full            <-- الجملة بالظبط
findstr /r "colou*r" words.txt
REM   * شغالة. بس + و ? و {n} و | و \d مش موجودين خالص`,
          lines: [
            R`**المسافة = OR**: سطر فيه [[disk]] أو [[full]].`,
            R`[[/c:]] = الجملة بالمسافة، كنص واحد.`,
            R`[[/r]] = regex — بس ناقص.`,
          ],
          try: R`اعمل ملف فيه [[error 404]] و [[error 500]] و [[404 not found]] و [[ok]]. ودوّر على [["error 404"]] من غير [[/c:]] وبيها. وبعدين حاول تلاقي «أي رقم من ٣ خانات» بـ [[findstr]] وبـ [[Select-String '\d{3}']].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** لوج فيه [[10.0.0.5 GET]] و [[10.0.0.50 GET]] و [[10x0x0x5 GET]]. [[findstr "10.0.0.5" log.txt]] هيطلّع كام سطر؟`, done: R`التلاتة: findstr بيعامل الكلام كـ regex افتراضيًا لما فيه رموز، والنقطة = أي حرف، و مفيش حدود كلمة. [[findstr /l /c:"10.0.0.5 " log.txt]] (حرفي، وبالمسافة اللي بعده) طلّع السطر الأول بس.`, sol: R`~~~text log.txt
10.0.0.5 GET /home
10.0.0.50 GET /shop
10x0x0x5 GET /odd
404 not found
code 1234 ok
error one
warning
error two
~~~

~~~text الناتج (اتشغّل فعلًا)
> findstr "10.0.0.5" log.txt
10.0.0.5 GET /home
10.0.0.50 GET /shop
10x0x0x5 GET /odd
> findstr /l /c:"10.0.0.5 " log.txt
10.0.0.5 GET /home
~~~

- من غير [[/l]] أو [[/r]]، findstr بيعامل الكلام كـ regex، والنقطة = أي حرف، فـ [[10x0x0x5]] طابق.
- ومفيش حدود كلمة، فـ [[10.0.0.50]] فيه [[10.0.0.5]].
- [[/l]] = حرفي، و [[/c:"... "]] = الجملة كلها بالمسافة اللي في الآخر، فالعنوان لازم يخلص.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** عايز السطور اللي فيها كود من ٣ أرقام: [[findstr /r "[0-9]{3}" log.txt]]. شغّله وشوف الكود.`, done: R`مطبعش ولا سطر وكود [[1]]: [[{3}]] مش مدعومة فبتتقري حروف عادية. [[findstr /r "[0-9][0-9][0-9]"]] اشتغل (وطابق كمان [[1234]])، و [[^[0-9][0-9][0-9]]] جاب السطور اللي **بتبدأ** برقم بس ([[404 not found]]). ولو محتاج regex حقيقي: [[Select-String '\b\d{3}\b']].`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> findstr /r "[0-9]{3}" log.txt & echo code=%errorlevel%
code=1
> findstr /r "[0-9][0-9][0-9]" log.txt
404 not found
code 1234 ok
> findstr /r "^[0-9][0-9][0-9]" log.txt
404 not found
> powershell -NoProfile -Command "Select-String -Path log.txt -Pattern '\b\d{3}\b' | ForEach-Object Line"
404 not found
~~~

- [[{3}]] مش موجودة في findstr، فاتقرت حروف [[{]] و [[3]] و [[}]] ومفيش سطر فيه ده. ومفيش رسالة خطأ، كود [[1]] بس كأنه «ملقيتش».
- تلات [0-9] ورا بعض شغّالين، بس بيطابق جوه [[1234]] كمان.
- [[\b]] (حدود كلمة) مش موجودة في findstr، و [[Select-String]] عنده regex .NET كامل فطلّع [[404]] بس.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[tar -tf x.zip | findstr /v /e "/"]] عشان تشيل سطور الفولدرات. شغّله.`, done: R`طلع [[FINDSTR: Bad command line]]: [["/"]] اتقرت بداية خيار. [[findstr /v /e /c:"/"]] اشتغل وطلّع الملفات بس. أي نص بيبدأ بـ [[/]] في findstr لازم [[/c:]].`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> tar -tf x.zip
pack/
pack/a.txt
pack/sub/
pack/sub/b.txt
> tar -tf x.zip | findstr /v /e "/"
FINDSTR: Bad command line
> tar -tf x.zip | findstr /v /e /c:"/"
pack/a.txt
pack/sub/b.txt
~~~

- [[tar]] بيكتب الفولدرات بـ [[/]] في الآخر.
- [["/"]] لوحدها اتقرت بداية خيار جديد (findstr بيقرا [[/]] كخيار حتى جوه التنصيص)، فالأمر كله اترفض بكود [[2]].
- [[/c:"/"]] بيقول صراحة «ده نص البحث». و [[/v /e]] = السطور اللي **مش** بتخلص بـ [[/]].` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[findstr /?]] لاقي الخيار اللي بيطبع اسم الملف بس، والخيار اللي بياخد الكلمات من ملف. ودوّر على [[404]] في كذا ملف بالأول.`, done: R`[[/M         Prints only the filename if a file contains a match.]] و [[/G:file    Gets search strings from the specified file(/ stands for console).]]. و [[findstr /m "404" log.txt e.bat f.bat]] طبع اسم كل ملف فيه 404 مرة واحدة بس من غير السطور.`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> findstr /? | findstr /c:"/M  " /c:"/G:file"
        [/C:string] [/G:file] [/D:dir list] [/A:color attributes] [/OFF[LINE]]
  /M         Prints only the filename if a file contains a match.
  /G:file    Gets search strings from the specified file(/ stands for console).
> findstr /m "404" log.txt e.bat f.bat
log.txt
e.bat
~~~

- [[/c:"/M  "]] بمسافتين عشان يطابق سطر الشرح بس مش أي [[/M]] في الكلام. وسطر الاستخدام طلع لأن فيه [[/G:file]].
- [[/m]] بيطبع اسم الملف مرة واحدة لو فيه أي تطابق. [[f.bat]] مفيهوش [[404]] فمااتطبعش.
- [[/g:file]] بياخد كلمات البحث من ملف، سطر لكل كلمة: مفيد لما الكلمات كتير أو فيها رموز (مشروع الـ linter بيستخدمه).` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[findstr]] بيرجّع كام لما يلاقي، ولما ميلاقيش، ولما الملف مش موجود؟ اكتب [[codes.bat]] بيجرّب التلاتة ويطبعهم، وقارن بـ [[grep]] (٠ و ١ و ٢).`, done: R`[[0]] لما لقى، و [[1]] لما ملقاش، و [[1]] كمان لما الملف مش موجود مع [[FINDSTR: Cannot open nofile.txt]]. يعني findstr مبيفرّقش بالكود بين «ملقيتش» و «الملف مش موجود» زي grep، فسكربتك لازم يعمل [[if not exist]] الأول.`, sol: R`~~~batch codes.bat
@echo off
findstr "error" log.txt >nul
echo found: %errorlevel%
findstr "zzz" log.txt >nul
echo not found: %errorlevel%
findstr "error" nofile.txt >nul
echo missing file: %errorlevel%
~~~

~~~text الناتج (اتشغّل فعلًا)
found: 0
not found: 1
FINDSTR: Cannot open nofile.txt
missing file: 1
~~~

[[grep]] بيرجّع ٠ و ١ و ٢ (٢ = غلط زي ملف مش موجود). findstr بيرجّع [[1]] للحالتين التانيين، فالفرق الوحيد هو الرسالة على stderr. وعشان كده سكربت بيعمل [[findstr ... >nul 2>&1]] مش هيعرف إن الملف مش موجود: لازم [[if not exist]] قبله.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** عدّ السطور اللي فيها [[error]] بـ [[findstr /c:"error" log.txt | find /c /v ""]] وبـ [[find /c "error" log.txt]].`, done: R`الاتنين قالوا [[2]]، بس [[find /c]] طبعه بالشكل [[---------- LOG.TXT: 2]]، فلو هتحطه في متغير الأسهل [[find /c "error" < log.txt]] (من غير اسم ملف) اللي بيطبع الرقم لوحده. والاتنين بيعدّوا **سطور** مش مرات.`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> findstr /c:"error" log.txt | find /c /v "@@"
2
> find /c "error" log.txt

---------- LOG.TXT: 2
> find /c "error" < log.txt
2
~~~

- [[find /c /v "@@"]] بيعدّ السطور اللي مفيهاش [[@@]] = كل السطور اللي جت من findstr. (عادة بيتكتب [[""]]، واستخدمت [[@@]] لأن أداة التشغيل عندي بتبوّظ التنصيص الفاضي.)
- [[find /c "error" log.txt]] بيطبع سطر فاضي وبعدين اسم الملف بحروف كبيرة والرقم.
- بـ [[<]] find مبيعرفش اسم الملف، فبيطبع الرقم لوحده، وده اللي يتحط في [[for /f]].
- الاتنين بيعدّوا **سطور**: سطر فيه [[error]] مرتين بيتعدّ مرة.` },
          ],
          deep: {
            why: R`[[findstr]] اتعمل في التسعينات قبل ما regex يتوحّد. فعنده شوية صغيرة منه، وقواعد خاصة بيه للمسافات.`,
            how: R`**اللي في [[findstr /r]] واللي مش فيه:**

| موجود | مش موجود |
|---|---|
| [[.]] أي حرف | [[+]] واحد أو أكتر |
| [[*]] صفر أو أكتر | [[?]] اختياري: بيتدوّر عليه كحرف [[?]] عادي |
| [[^]] و [[$]] أول وآخر السطر | [[{n,m}]] عدد مرات: بيتدوّر عليها كحروف عادية |
| [[[abc]]] و [[[a-z]]] | [[|]] أو |
| [[[^abc]]] | [[\d]] و [[\w]] و [[\s]]: [[\d]] بيدوّر على حرف [[d]] نفسه |
| [[\<]] و [[\>]] أول وآخر كلمة | [[(...)]] مجموعات، مش مدعومة خالص |

**وبدايل للناقص:**

| عايز | في findstr |
|---|---|
| [[a+]] | [[aa*]]: حرف واحد إجباري وبعده صفر أو أكتر |
| [[\d]] | [[[0-9]]]، أي رقم من ٠ لـ ٩ |
| [[\d{3}]] | [[[0-9][0-9][0-9]]]، تلات أرقام ورا بعض |
| [[a|b]] | [["a b"]] (المسافة = OR) — بس لكلمات، مش patterns معقدة |

**وخيارات مهمة:**

| | |
|---|---|
| [[/i]] | من غير فرق كابيتال |
| [[/n]] | اطبع رقم السطر قبل كل سطر لقاه |
| [[/v]] | السطور اللي **مش** فيها |
| [[/s]] | في الفولدرات اللي جوه |
| [[/m]] | اسم الملف بس |
| [[/g:file]] | الكلمات من ملف |

**و [[/c:]] و [[/r]] مع بعض:** [[findstr /r /c:"error [0-9]*"]] = regex بمسافة جواه، كـ pattern واحد.

**والبديل في PowerShell:**

~~~powershell
Select-String -Path log.txt -Pattern 'colou?r'          # regex كامل
Select-String -Path log.txt -Pattern 'disk full' -SimpleMatch   # نص حرفي
~~~

[[Select-String]] بيعتبر المسافة جزء من الـ pattern، مش OR. والـ regex فيه كل حاجة. فلو بتعمل حاجة أكتر من كلمة واحدة، هو أوضح.`,
            when: R`أي [[findstr]] فيه مسافة، أو أي regex فيه [[+]] أو [[?]] أو أرقام.`,
            mistakes: R`[[findstr "two words"]] وتفتكرها جملة. أو [[colou?r]] وتفتكر إنه مفيش نتايج. أو [[\d]] في findstr. أو تعتبر [[errorlevel 1]] فشل (ده «ملقاش»).`
          },
          teach: R`## لوج فيه أربع سطور

~~~text log2.txt
disk ok
full moon
disk full
all good
~~~

---

## ١. المسافة = «أو»

~~~bat
findstr "disk full" log2.txt
~~~

~~~text اتشغّل فعلًا · ويندوز 11
disk ok
full moon
disk full
~~~

**تلات سطور.** سطر فيه [[disk]] **أو** فيه [[full]].

~~~bat الجملة بالظبط
findstr /c:"disk full" log2.txt
~~~

~~~text اتشغّل فعلًا
disk full
~~~

---

## ٢. الـ regex ناقص

~~~bat
echo color colour colouur> words.txt
findstr /r "colou*r" words.txt >nul && echo "u*" works
findstr /r "colou+r" words.txt >nul && echo "u+" works || echo "u+" no match
findstr /r "colou?r" words.txt >nul && echo "u?" works || echo "u?" no match
~~~

~~~text اتشغّل فعلًا
"u*" works
"u+" no match
"u?" no match
~~~

**ومبيقولش «مش فاهم».** بيدوّر على [[+]] كحرف عادي وبيرجّع «ملقاش».

| موجود | مش موجود |
|---|---|
| [[.]] و [[*]] | [[+]] و [[?]]: بيتدوّر عليهم كحروف عادية |
| [[^]] و [[$]] | [[{n,m}]]: مفيش عدد مرات |
| [[[a-z]]] و [[[^a-z]]] | [[|]] و [[(...)]] |
| [[\<]] و [[\>]] | [[\d]] و [[\w]] و [[\s]]: مفيش اختصارات للأنواع |

### البدايل

| عايز | اكتب |
|---|---|
| [[a+]] | [[aa*]]: حرف إجباري وبعده صفر أو أكتر |
| [[\d{3}]] | [[[0-9][0-9][0-9]]]، تلات أرقام ورا بعض |

---

## ٣. خيارات مهمة

| | |
|---|---|
| [[/i]] | من غير فرق كابيتال |
| [[/n]] | اطبع رقم السطر قبل كل سطر لقاه |
| [[/v]] | السطور اللي **مش** فيها |
| [[/s]] | الفولدرات اللي جوه |
| [[/r /c:"..."]] | regex بمسافة كـ pattern واحد |

---

## ٤. ولو محتاج regex حقيقي

~~~powershell
Select-String -Path log.txt -Pattern 'colou?r'                  # regex كامل
Select-String -Path log.txt -Pattern 'disk full' -SimpleMatch   # نص حرفي
~~~

المسافة جزء من الـ pattern، والـ regex فيه كل حاجة.

---

## الخلاصة

- [[findstr "a b"]] = a **أو** b.
- [[/c:"a b"]] = الجملة.
- [[+]] و [[?]] و [[\d]] مش موجودين — ومش هيقولك.
- محتاج أكتر؟ [[Select-String]].`,
          sol: R`المسافة و [[/c:]] والـ regex الناقص اتشغّلوا على ويندوز 11.`,
          solCode: R`findstr "disk full" log2.txt
REM   disk ok
REM   full moon
REM   disk full
findstr /c:"disk full" log2.txt
REM   disk full

findstr /r "colou*r" words.txt   -> لقى
findstr /r "colou+r" words.txt   -> ملقاش
findstr /r "colou?r" words.txt   -> ملقاش`
        },

        {
          cmd: "2>&1 قبل ولا بعد >nul",
          ref: [{ t: "Microsoft Learn: Using command redirection operators", url: "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-xp/bb490982(v=technet.10)" }],
          title: "ترتيب التحويل بيفرق",
          learn: R`تعرف ليه [[>nul 2>&1]] بيسكّت كل حاجة و [[2>&1 >nul]] لأ.`,
          out: R`تسكّت أمر بالكامل لما تقصد.`,
          use: {
            prog: R`التحويلات بتتنفّذ بالترتيب من الشمال لليمين. و [[2>&1]] معناها «الأخطاء تروح للمكان اللي الناتج رايح له **دلوقتي**».`,
            work: R`سكربت المفروض يشتغل في صمت، وبيطبع رسايل خطأ في كل مرة. أو العكس: بتحفظ اللوج في ملف والأخطاء مش فيه.`,
          },
          desc: R`أمرين شكلهم واحد:

[[dir nosuchfile >nul 2>&1]] ← **مفيش أي حاجة**

[[dir nosuchfile 2>&1 >nul]] ← **[[File Not Found]]**

**ليه؟** التحويلات بتتنفّذ **بالترتيب**:

**الأول:** [[>nul]] — الناتج يروح لـ [[nul]]. وبعدين [[2>&1]] — الأخطاء تروح **للمكان اللي الناتج فيه دلوقتي** = [[nul]]. فالاتنين في [[nul]].

**التاني:** [[2>&1]] — الأخطاء تروح للمكان اللي الناتج فيه دلوقتي = **الشاشة**. وبعدين [[>nul]] — الناتج يروح لـ [[nul]]. بس الأخطاء خلاص اتوجّهت للشاشة، ومش هتتحرك.

[[2>&1]] مش «اربط الأخطاء بالناتج للأبد». هي «انسخ مكان الناتج **اللحظة دي**».

**ونفس الكلام مع ملف:**

[[mycmd > log.txt 2>&1]] ← الناتج والأخطاء في الملف.

[[mycmd 2>&1 > log.txt]] ← الناتج في الملف، **والأخطاء على الشاشة** — ومش في اللوج.

**ونفس القاعدة في bash بالظبط.**`,
          example: R`dir nosuchfile >nul 2>&1
REM   (ولا حاجة)
dir nosuchfile 2>&1 >nul
REM   File Not Found        <-- الخطأ طلع`,
          lines: [
            R`**الصح**: الناتج لـ [[nul]] الأول، وبعدين الأخطاء لنفس المكان.`,
            R`**المقلوب**: الأخطاء اتنسخت على الشاشة قبل ما الناتج يتحرك.`,
          ],
          try: R`جرّب [[dir nosuchfile > out.txt 2>&1]] و [[dir nosuchfile 2>&1 > out.txt]]، وبعد كل واحدة [[type out.txt]]. وعشان تشوف ناتج وخطأ مع بعض جرّب [[(echo ok& dir /b nosuchfile) > out.txt 2>&1]] والشكل المقلوب. ([[dir . nosuchfile]] مش هينفع هنا: لما واحد من الأسامي موجود، dir مبيطبعش [[File Not Found]] للتاني خالص، وكوده [[0]].)`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[echo test 1> x1.txt]] و [[echo 2> x2.txt]]. إيه اللي في كل ملف؟ (افتحهم بـ [[type x1.txt | findstr /n "^"]].)`, done: R`[[x1.txt]] فيه [[test ]] بمسافة في الآخر (الـ [[1>]] اتقرت توجيه stdout والمسافة اللي قبلها فضلت)، و [[x2.txt]] **فاضي**: الـ [[2>]] اتقرت «وجّه stderr للملف»، و echo اتنفذت فاضية فطبعت [[ECHO is off.]] على الشاشة (stdout)، والملف مخدش غير stderr اللي مفيهوش حاجة. لو عايز تكتب رقم: [[(echo 2)> x2.txt]] أو [[>x2.txt echo 2]].`, sol: R`~~~batch d1.bat
@echo off
echo test 1> x1.txt
echo 2> x2.txt
type x1.txt | findstr /n "^"
type x2.txt | findstr /n "^"
for %%f in (x1.txt) do echo x1 size: %%~zf bytes
~~~

~~~text الناتج (اتشغّل فعلًا)
ECHO is off.
1:test
x1 size: 7 bytes
~~~

- [[x1.txt]] فيه [[test ]] بمسافة: [[1>]] اتقرت «وجّه stdout»، والمسافة اللي قبلها فضلت جزء من الكلام. ٧ بايت = ٥ حروف ([[test]] والمسافة) + سطر جديد.
- [[x2.txt]] **فاضي**: [[type x2.txt | findstr /n "^"]] مطلّعش ولا سطر. [[2>]] وجّهت stderr للملف، و echo من غير كلام طبعت [[ECHO is off.]] على **الشاشة** (أول سطر في الناتج).
- **تصحيح للمتوقّع:** كنت فاكر إن [[ECHO is off.]] بتتكتب في الملف. الرسالة على الشاشة هي اللي بتخدع.
- لو عايز تكتب رقم: [[(echo 2)> x2.txt]] أو [[>x2.txt echo 2]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** سكربت بيعمل لوج بـ [[dir nosuchfile 2>&1 >> log.txt]]. شغّله، وشوف الخطأ راح فين، وعدّ سطور اللوج.`, done: R`[[File Not Found]] ظهر على الشاشة واللوج فيه ٥ سطور (العنوان وسطر فاضي بس). بـ [[dir nosuchfile >> log.txt 2>&1]] الشاشة فضيت واللوج بقى ٦ سطور ومنهم [[File Not Found]].`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> dir nosuchfile 2>&1 >> log.txt
File Not Found
> type log.txt | findstr /n "^"
1: Volume in drive C has no label.
2: Volume Serial Number is 1A2B-3C4D
3:
4: Directory of C:\scratch\u18b\l7
5:
> del log.txt & dir nosuchfile >> log.txt 2>&1
> type log.txt | findstr /n "^"
1: Volume in drive C has no label.
2: Volume Serial Number is 1A2B-3C4D
3:
4: Directory of C:\scratch\u18b\l7
5:
6:File Not Found
~~~

- الأول: [[2>&1]] اتنفذ والـ stdout لسه الشاشة، فالأخطاء راحت للشاشة. وبعدين [[>>]] حوّل stdout بس للملف.
- التاني: [[>>]] الأول (stdout للملف)، وبعدين [[2>&1]] نسخ المكان ده لـ stderr. فالاتنين في الملف.
- [[findstr /n "^"]] بيرقّم كل سطر حتى الفاضي: ٥ سطور في الأول (العنوان وسطور فاضية)، و ٦ في التاني.` },
            { lvl: 'تطبيق', t: R`**ابني:** افصل الناتج عن الأخطاء: [[dir nosuchfile 1>out.txt 2>err.txt]]، وبعدين [[type err.txt]] وعدّ [[out.txt]].`, done: R`[[err.txt]] فيه [[File Not Found]] و [[out.txt]] فيه ٥ سطور (عنوان الدرايف والفولدر وسطور فاضية)، والكود [[1]]. ده اللي بتعمله لما عايز لوج أخطاء لوحده تبصله الأول.`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> dir nosuchfile 1>out.txt 2>err.txt & echo code=%errorlevel%
code=1
> type err.txt
File Not Found
> type out.txt | findstr /n "^"
1: Volume in drive C has no label.
2: Volume Serial Number is 1A2B-3C4D
3:
4: Directory of C:\scratch\u18b\l7
5:
~~~

كل stream راح لملفه. الكود [[1]] = dir ملقاش. ولما سكربت كبير يقع، [[err.txt]] الصغير بيقولك المشكلة على طول من غير ما تقلّب في الناتج كله.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** [[(echo ok& dir /b nosuchfile) > o1.txt 2>&1]] و [[(echo ok& dir /b nosuchfile) 2>&1 > o2.txt]]. إيه اللي ظهر على الشاشة، وإيه اللي في كل ملف؟`, done: R`الأول: الشاشة فاضية و [[o1.txt]] فيه [[ok]] و [[File Not Found]]. التاني: [[File Not Found]] على الشاشة و [[o2.txt]] فيه [[ok]] بس. نفس الأوامر، والترتيب بس هو اللي اختلف.`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> (echo ok& dir /b nosuchfile) > o1.txt 2>&1
> (echo ok& dir /b nosuchfile) 2>&1 > o2.txt
File Not Found
> type o1.txt & type o2.txt
--- o1
ok
File Not Found
--- o2
ok
~~~

- الأقواس بتخلي الأمرين بلوك واحد، والتوجيه اللي بعدها بيطبق على الاتنين.
- [[ok]] (stdout) راحت للملف في الحالتين. [[File Not Found]] (stderr) راحت للملف في الأول بس، وفي التاني فضلت على الشاشة.
- **وخلي بالك:** [[dir /b]] بيكتب [[File Not Found]] على stderr، ولو كتبت [[dir]] من غير [[/b]] العنوان هيروح stdout. علشان كده [[/b]] هنا: الناتج سطر واحد واضح في كل stream.` },
            { lvl: 'تحدي', t: R`**اشرحها:** ارسم لزميل جدول بخطوتين لكل شكل: «stdout رايح فين» و «stderr رايح فين» بعد كل توجيه بالترتيب من الشمال لليمين، لـ [[>nul 2>&1]] و [[2>&1 >nul]].`, done: R`الجدول بيقول: في الأول [[>nul]] بيحوّل 1 لـ nul، وبعدين [[2>&1]] بينسخ مكان 1 (nul) لـ 2، فالاتنين nul. في التاني [[2>&1]] بينسخ مكان 1 وهو لسه الشاشة، وبعدين 1 بس بيروح nul. وفهمت إن [[2>&1]] «نسخة من مكان 1 دلوقتي» مش «اربطهم للأبد».`, sol: R`الجدول (التوجيه بيتقري من الشمال لليمين، وكل خطوة بتغيّر مكان stream واحد):

| الشكل | بعد الخطوة ١ | بعد الخطوة ٢ | النتيجة |
|---|---|---|---|
| [[>nul 2>&1]] | [[>nul]]: 1 = nul، 2 = الشاشة | [[2>&1]]: 2 = مكان 1 **دلوقتي** = nul | الاتنين nul |
| [[2>&1 >nul]] | [[2>&1]]: 2 = مكان 1 دلوقتي = الشاشة | [[>nul]]: 1 = nul، و 2 فضل الشاشة | الأخطاء على الشاشة |

والتجربة اللي بتثبته:

~~~text الناتج (اتشغّل فعلًا)
> dir /b nosuchfile >nul 2>&1

> dir /b nosuchfile 2>&1 >nul
File Not Found
~~~

[[2>&1]] زي «انسخ عنوان 1 في 2» مرة واحدة، مش «اربطهم». لو 1 اتغيّر بعدين، 2 مش بيعرف.` },
          ],
          deep: {
            why: R`كل برنامج عنده قناتين للكتابة: [[1]] (الناتج) و [[2]] (الأخطاء). والتحويل بيغيّر القناة رايحة فين، خطوة بخطوة.`,
            how: R`**خطوة بخطوة:**

~~~text
>nul 2>&1
  [1 -> شاشة]  [2 -> شاشة]     البداية
  [1 -> nul ]  [2 -> شاشة]     >nul
  [1 -> nul ]  [2 -> nul ]     2>&1  (2 تروح فين 1 دلوقتي)

2>&1 >nul
  [1 -> شاشة]  [2 -> شاشة]     البداية
  [1 -> شاشة]  [2 -> شاشة]     2>&1  (2 تروح فين 1 دلوقتي = شاشة)
  [1 -> nul ]  [2 -> شاشة]     >nul
~~~

**وإمتى الترتيب المقلوب مفيد؟** لما عايز الأخطاء **بس** في pipe:

~~~bat
mycmd 2>&1 >nul | findstr /i "error"
~~~

الأخطاء بتروح للـ pipe، والناتج العادي بيروح لـ [[nul]]. حيلة معروفة.

**والأشكال كلها:**

| | الناتج | الأخطاء |
|---|---|---|
| [[cmd > f]] | ملف | شاشة |
| [[cmd 2> f]] | شاشة | ملف |
| [[cmd > f 2>&1]] | ملف | **نفس الملف** |
| [[cmd > f 2> e]] | ملف | ملف تاني |
| [[cmd >nul 2>&1]] | لا شيء | لا شيء |
| [[cmd 2>nul]] | شاشة | لا شيء |
| [[cmd >> f 2>&1]] | **إضافة** للملف | نفس الملف |

**ومصيدة [[> f 2> f]]:** اتنين بيكتبوا في نفس الملف من غير تنسيق، فالكلام بيتداخل أو بيتكتب فوق بعض. استخدم [[> f 2>&1]].`,
            when: R`أي تحويل للأخطاء. والقاعدة: [[2>&1]] في **الآخر**، إلا لو قاصد العكس.`,
            mistakes: R`[[2>&1 >nul]] وانت عايز صمت. أو [[2>&1 > log.txt]] وتستغرب إن الأخطاء مش في اللوج. أو [[> f 2> f]] لنفس الملف.`
          },
          teach: R`## أمرين شكلهم واحد

~~~bat
dir nosuchfile >nul 2>&1
echo [a] silent above
dir nosuchfile 2>&1 >nul
echo [b] above printed?
~~~

~~~text اتشغّل فعلًا · ويندوز 11
[a] silent above
File Not Found
[b] above printed?
~~~

---

## ١. التحويلات بتتنفّذ بالترتيب

~~~text
>nul 2>&1
  [1 -> شاشة]  [2 -> شاشة]     البداية
  [1 -> nul ]  [2 -> شاشة]     >nul
  [1 -> nul ]  [2 -> nul ]     2>&1  (2 تروح فين 1 دلوقتي)

2>&1 >nul
  [1 -> شاشة]  [2 -> شاشة]     البداية
  [1 -> شاشة]  [2 -> شاشة]     2>&1  (2 تروح فين 1 دلوقتي = شاشة)
  [1 -> nul ]  [2 -> شاشة]     >nul
~~~

> [[2>&1]] مش «اربط للأبد». هي «انسخ مكان الناتج **اللحظة دي**».

---

## ٢. ونفس الكلام مع اللوج

| | الملف فيه |
|---|---|
| [[cmd > log.txt 2>&1]] | الناتج **والأخطاء** |
| [[cmd 2>&1 > log.txt]] | الناتج بس — **الأخطاء على الشاشة** |

---

## ٣. وإمتى المقلوب مفيد؟

~~~bat الأخطاء بس في الـ pipe
mycmd 2>&1 >nul | findstr /i "error"
~~~

---

## ٤. الأشكال كلها

| | الناتج | الأخطاء |
|---|---|---|
| [[> f]] | ملف | شاشة |
| [[2> f]] | شاشة | ملف |
| [[> f 2>&1]] | ملف | **نفس الملف** |
| [[> f 2> e]] | ملف | ملف تاني |
| [[>nul 2>&1]] | — | — |
| [[2>nul]] | شاشة | — |
| [[>> f 2>&1]] | إضافة | نفس الملف |

> [[> f 2> f]] (نفس الملف مرتين): الكلام بيتداخل. استخدم [[> f 2>&1]].

---

## الخلاصة

- التحويلات بالترتيب، شمال ليمين.
- [[2>&1]] في **الآخر** = كله في نفس المكان.
- [[2>&1]] في الأول = الأخطاء فضلت على الشاشة.
- نفس القاعدة في bash.`,
          sol: R`الترتيبين اتشغّلوا في ملف [[.bat]] على ويندوز 11.`,
          solCode: R`dir nosuchfile >nul 2>&1
echo [a] silent above
dir nosuchfile 2>&1 >nul
echo [b] above printed?
REM   [a] silent above
REM   File Not Found
REM   [b] above printed?`
        },

        {
          cmd: "for /f بياكل سطور",
          ref: [{ t: "Microsoft Learn: for", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/for" }],
          title: "السطر الفاضي والسطر اللي بيبدأ بـ ; اختفوا",
          learn: R`تعرف السطور اللي [[for /f]] بيتجاهلها، وتقرا ملف كامل من غير ما تضيّع سطر.`,
          out: R`سكربت بيقرا كل سطر في ملف، حتى الفاضي.`,
          use: {
            prog: R`[[for /f]] بيتجاهل السطور الفاضية **دايمًا**، والسطور اللي بتبدأ بـ [[;]] افتراضيًا. فلو بتعد سطور أو بتنقل ملف، الناتج ناقص.`,
            work: R`سكربت بيقرا قايمة سيرفرات من ملف، وسيرفر اسمه بيبدأ بـ [[;]] (أو قايمة إعدادات كل سطر فيها بـ [[;]]) اتنسى. ومحدش عرف.`,
          },
          desc: R`ملف فيه أربع سطور: [[one]]، وسطر فاضي، و [[;comment]]، و [[two]].

**[[for /f "delims=" %%L in (lines.txt) do echo got: [%%L]]]:**

[[got: [one]]]

[[got: [two]]]

**سطرين بس.** اتنين اختفوا من غير أي رسالة:

| السطر | ليه اختفى |
|---|---|
| السطر الفاضي | [[for /f]] بيتجاهل الفاضي **دايمًا** — مفيش خيار يلغي ده |
| [[;comment]] | [[eol]] الافتراضي [[;]] — أي سطر بيبدأ بيه بيتعامل كتعليق |

**الإصلاح الأول: [[eol=]] فاضي:**

[[for /f "usebackq delims= eol=" %%L in ("lines.txt") do ...]]

← [[one]] و [[;comment]] و [[two]]. **التلاتة.** بس الفاضي لسه رايح.

**الإصلاح الكامل: [[findstr /n "^"]]:**

[[for /f "tokens=1* delims=:" %%A in ('findstr /n "^" lines.txt') do echo line %%A: [%%B]]]

← [[line 1: [one]]] و **[[line 2: []]]** و [[line 3: [;comment]]] و [[line 4: [two]]].

**الأربعة.** [[findstr /n "^"]] بيطابق كل سطر (حتى الفاضي) وبيحط رقمه قدامه: [[2:]]. فالسطر الفاضي بقى [[2:]] — مش فاضي — و [[for /f]] بيقراه. وبعدين [[tokens=1* delims=:]] بيفصل الرقم عن المحتوى.

> وخد بالك: لو السطر نفسه بيبدأ بـ [[:]]، [[delims=:]] هيشيله. حالة نادرة، بس موجودة.`,
          example: R`@echo off
(echo one& echo.& echo ;comment& echo two)> lines.txt
for /f "delims=" %%L in (lines.txt) do echo got: [%%L]
REM   got: [one]
REM   got: [two]             <-- الفاضي و ;comment راحوا
for /f "tokens=1* delims=:" %%A in ('findstr /n "^" lines.txt') do echo line %%A: [%%B]
REM   line 1: [one]
REM   line 2: []
REM   line 3: [;comment]
REM   line 4: [two]          <-- الأربعة`,
          lines: [
            R`من غير ما الأوامر تتطبع.`,
            R`ملف تجربة بأربع سطور. [[echo.]] = سطر فاضي.`,
            R`**الشكل العادي**: [[delims=]] عشان السطر ميتقسمش على المسافات.`,
            R`**الإصلاح**: [[findstr /n "^"]] بيرقّم كل سطر، فالفاضي بقى [[2:]]. و [[tokens=1*]] بيفصل الرقم ([[%%A]]) عن الباقي ([[%%B]]).`,
          ],
          try: R`اعمل ملف فيه سطرين فاضيين ورا بعض، وسطر بيبدأ بـ [[;]]، وسطر فيه [[!]]. واقراه بالتلات طرق. وبعدين جرّب الطريقة التالتة مع [[setlocal enabledelayedexpansion]] وشوف إيه اللي بيحصل للـ [[!]].`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** ملف فيه [[hello world]] و [[   indented]] و [[a,,c]] و [[;semi]]. [[for /f %%L in (h.txt) do echo [%%L]]] **من غير** [[delims=]]. هيطبع إيه؟`, done: R`[[[hello]]] و [[[indented]]] و [[[a,,c]]] بس: من غير [[delims=]] بياخد أول كلمة (المسافة فاصل)، والمسافات اللي في أول السطر بتتشال، و [[;semi]] اختفى خالص بسبب [[eol=;]] الافتراضي.`, sol: R`~~~text h.txt
hello world
   indented
a,,c
;semi
wow!x
~~~

~~~batch d1.bat
@echo off
for /f %%L in (h.txt) do echo [%%L]
~~~

~~~text الناتج (اتشغّل فعلًا)
[hello]
[indented]
[a,,c]
[wow!x]
~~~

- من غير [[delims=]] الفواصل الافتراضية مسافة و tab، و [[tokens=1]]: أول كلمة بس. فـ [[hello world]] بقت [[hello]].
- المسافات في أول السطر بتتشال قبل التقسيم: [[indented]].
- [[;semi]] اختفت: [[eol=;]] افتراضي، فأي سطر بيبدأ بـ [[;]] بيتعامل كتعليق.
- [[wow!x]] سليمة هنا لأن delayed expansion مقفول (التمرين ٤ بيوضح الفرق).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** حد كتب [[for /f "eol= delims=" %%L in (h.txt)]] «عشان يلغي الـ eol». شغّله على نفس الملف.`, done: R`[[;semi]] رجع، بس [[   indented]] **اختفى**: [[eol=]] وبعدها مسافة خلّت المسافة نفسها هي حرف التعليق، فأي سطر بيبدأ بمسافة اتشال. الطريقة الأأمن [[findstr /n "^"]] زي المثال.`, sol: R`~~~batch d2.bat
@echo off
for /f "eol= delims=" %%L in (h.txt) do echo [%%L]
~~~

~~~text الناتج (اتشغّل فعلًا)
[hello world]
[a,,c]
[;semi]
[wow!x]
~~~

[[;semi]] رجعت، و [[   indented]] **اختفت**. [[eol=]] وبعدها مسافة = حرف التعليق بقى المسافة. فأي سطر بيبدأ بمسافة اتعامل كتعليق. والحل اللي مبيبوّظش حاجة: [[findstr /n "^"]] بيحط رقم قبل كل سطر، فمفيش سطر بيبدأ بمسافة أو [[;]] أصلًا (التمرين ٥).` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** سطر CSV فيه خانة فاضية: [[a,,c]]. [[for /f "tokens=1-3 delims=," %%a in ("a,,c") do echo a=[%%a] b=[%%b] c=[%%c]]].`, done: R`طبع [[a=[a] b=[c] c=[]]]: الفاصلتين ورا بعض اتحسبوا فاصل واحد، فـ [[c]] اتزحلقت لمكان [[b]] من غير أي تحذير. CSV فيه خانات فاضية = [[Import-Csv]] في PowerShell.`, sol: R`~~~batch d3.bat
@echo off
for /f "tokens=1-3 delims=," %%a in ("a,,c") do echo a=[%%a] b=[%%b] c=[%%c]
~~~

~~~text الناتج (اتشغّل فعلًا)
a=[a] b=[c] c=[]
~~~

والمقارنة مع PowerShell:

~~~text الناتج
> powershell -NoProfile -Command "'a,,c' | ConvertFrom-Csv -Header a,b,c | ForEach-Object { 'a=[' + $_.a + '] b=[' + $_.b + '] c=[' + $_.c + ']' }"
a=[a] b=[] c=[c]
~~~

[[for /f]] بيعتبر الفواصل اللي ورا بعض فاصل واحد، فالخانة الفاضية اختفت و [[c]] اتزحلقت. [[ConvertFrom-Csv]] (و [[Import-Csv]] للملفات) بيعرف إن الخانة فاضية.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** نفس الملف فيه سطر [[wow!x]]. اقراه بـ [[for /f "delims="]] مرة من غير [[enabledelayedexpansion]] ومرة بيها.`, done: R`من غيرها [[[wow!x]]]، وبيها [[[wowx]]]: علامة التعجب اتاكلت. فالقاعدة: اقرا السطر والـ delayed expansion مقفول، وافتحه جوه اللوب بعد ما تحفظ السطر في متغير.`, sol: R`~~~batch d4.bat
@echo off
echo --- off
for /f "delims=" %%L in ('findstr /c:"wow" h.txt') do echo [%%L]
setlocal enabledelayedexpansion
echo --- on
for /f "delims=" %%L in ('findstr /c:"wow" h.txt') do echo [%%L]
~~~

~~~text الناتج (اتشغّل فعلًا)
--- off
[wow!x]
--- on
[wowx]
~~~

مع delayed expansion، [[%%L]] بيتفك الأول ([[wow!x]])، وبعدين cmd بيدوّر على [[!...!]]. لقى [[!x]] من غير [[!]] تانية تقفلها، فشالها. السطر اتغيّر من غير أي رسالة.` },
            { lvl: 'تحدي', t: R`**ابني:** انسخ ملف سطر سطر من غير ما تضيّع السطور الفاضية ولا [[!]]: [[findstr /n "^"]] + [[set "line=%%A"]] والـ delayed expansion مقفول، وبعدين [[setlocal enabledelayedexpansion]] و [[echo(!line:*:=!]] و [[endlocal]] جوه اللوب.`, done: R`على ملف [[one]] وسطر فاضي و [[two]]: [[find /c /v ""]] قال [[3]] للأصلي و [[3]] للنسخة، و [[fc blank.txt copy.txt]] قال إنهم زي بعض. و [[echo(]] بدل [[echo.]] عشان السطر الفاضي ميطبعش [[ECHO is off.]].`, sol: R`~~~text blank.txt
one

two wow!
~~~

~~~batch copy.bat
@echo off
setlocal disabledelayedexpansion
> copy.txt (
    for /f "delims=" %%A in ('findstr /n "^" blank.txt') do (
        set "line=%%A"
        setlocal enabledelayedexpansion
        echo(!line:*:=!
        endlocal
    )
)
find /c /v "" < blank.txt
find /c /v "" < copy.txt
fc blank.txt copy.txt
type copy.txt
~~~

~~~text الناتج (اتشغّل فعلًا)
3
3
Comparing files blank.txt and COPY.TXT
FC: no differences encountered

one

two wow!
~~~

- [[findstr /n "^"]] بيطلّع كل سطر بالشكل [[رقم:السطر]]، حتى الفاضي ([[2:]]). فـ [[for /f]] مبيعدّيش حاجة.
- [[set "line=%%A"]] والـ delayed expansion **مقفول**، فالـ [[!]] اتحفظت زي ما هي.
- جوه: [[setlocal enabledelayedexpansion]] وبعدين [[!line:*:=!]] بيشيل كل حاجة لحد أول [[:]] (الرقم). [[endlocal]] في نفس اللفة عشان الـ setlocal ميتراكموش.
- [[echo(]] بيطبع سطر فاضي لو الباقي فاضي، بدل [[ECHO is off.]].
- [[> copy.txt ( ... )]] بيفتح الملف مرة واحدة للوب كله، أسرع من [[>>]] في كل لفة.
- و [[fc]] قال [[no differences encountered]].` },
          ],
          deep: {
            why: R`[[for /f]] معمول عشان يقرا ناتج أوامر ويقطّعه، مش عشان ينسخ ملفات. فالسطر الفاضي بالنسبة له «مفيش حاجة»، و [[;]] كان تعليق في ملفات الإعدادات القديمة.`,
            how: R`**التلات طرق:**

| | الفاضي | [[;comment]] |
|---|---|---|
| [[for /f "delims="]] | **راح** | **راح** |
| [[for /f "delims= eol="]] | **راح** | فضل |
| [[findstr /n "^"]] + [[tokens=1*]] | فضل | فضل |

(الأولى والتانية والتالتة اتشغّلوا.)

**[[eol=]] فاضي ليه مصيدة:** بعض الناس بتكتب [["eol= delims="]] (eol في الأول) — وده بيخلي [[eol]] = مسافة، مش فاضي. فخلي [[eol=]] **آخر** حاجة قبل علامة التنصيص: [["usebackq delims= eol="]].

**ومصيدة الـ [[!]]:** لو [[enabledelayedexpansion]] شغال، أي [[!]] في السطر بيختفي أو بيتبدّل. فلو بتقرا ملف ممكن يكون فيه [[!]]، اقفل delayed expansion جوه الـ loop:

~~~bat
for /f "tokens=1* delims=:" %%A in ('findstr /n "^" file.txt') do (
  set "line=%%B"
  setlocal enabledelayedexpansion
  echo(!line!
  endlocal
)
~~~

ودي الطريقة اللي أغلب سكربتات batch الجادة بتستخدمها. وطويلة. **وده سبب كويس تقرا الملفات في PowerShell:**

~~~powershell
Get-Content lines.txt | ForEach-Object { "[$_]" }
# [one]
# []
# [;comment]
# [two]
~~~

**و [[echo(]] بدل [[echo]]:** لو السطر فاضي، [[echo]] لوحدها بتطبع [[ECHO is off.]]. و [[echo(]] بتطبع سطر فاضي فعلًا. حيلة صغيرة، بس مهمة لما تنسخ ملف.`,
            when: R`أي [[for /f]] على ملف، مش على ناتج أمر. وخصوصًا لو بتعد أو بتنسخ.`,
            mistakes: R`[[for /f]] لعدّ سطور ملف. أو [["eol= delims="]] بالترتيب الغلط. أو [[enabledelayedexpansion]] على ملف فيه [[!]]. أو [[echo %%B]] لسطر فاضي ([[ECHO is off.]]).`
          },
          teach: R`## ملف بأربع سطور

~~~bat
(echo one& echo.& echo ;comment& echo two)> lines.txt
for /f "delims=" %%L in (lines.txt) do echo got: [%%L]
~~~

~~~text اتشغّل فعلًا · ويندوز 11
got: [one]
got: [two]
~~~

**سطرين اختفوا من غير أي رسالة.**

| السطر | ليه |
|---|---|
| الفاضي | [[for /f]] بيتجاهله **دايمًا** |
| [[;comment]] | [[eol]] الافتراضي = [[;]] |

---

## ١. [[eol=]] فاضي

~~~bat
for /f "usebackq delims= eol=" %%L in ("lines.txt") do echo eol-off: [%%L]
~~~

~~~text اتشغّل فعلًا
eol-off: [one]
eol-off: [;comment]
eol-off: [two]
~~~

[[;comment]] رجع. **والفاضي لسه رايح.**

> [[eol=]] لازم يبقى **آخر** حاجة قبل علامة التنصيص. [["eol= delims="]] بتخلي eol = مسافة.

---

## ٢. الإصلاح الكامل

~~~bat
for /f "tokens=1* delims=:" %%A in ('findstr /n "^" lines.txt') do echo line %%A: [%%B]
~~~

~~~text اتشغّل فعلًا
line 1: [one]
line 2: []
line 3: [;comment]
line 4: [two]
~~~

**الأربعة.**

~~~text
findstr /n "^"   ->   1:one
                      2:              <-- مش فاضي دلوقتي
                      3:;comment
                      4:two
tokens=1* delims=:  ->  %%A = الرقم،  %%B = الباقي
~~~

---

## ٣. التلات طرق

| | الفاضي | [[;comment]] |
|---|---|---|
| [["delims="]] | راح | راح |
| [["delims= eol="]] | راح | فضل |
| [[findstr /n "^"]] | **فضل** | **فضل** |

---

## ٤. وفي PowerShell؟

~~~powershell
Get-Content lines.txt | ForEach-Object { "[$_]" }
~~~

كل السطور، من غير حيل. **ولو بتقرا ملفات كتير في batch، ده سبب كويس تنقلها.**

---

## الخلاصة

- [[for /f]] بيتجاهل الفاضي دايمًا، و [[;]] افتراضيًا.
- [[eol=]] آخر حاجة = [[;]] بيرجع.
- [[findstr /n "^"]] = كل السطور.
- [[!]] في الملف + delayed expansion = مشكلة.`,
          sol: R`التلات طرق اتشغّلوا على نفس الملف على ويندوز 11.`,
          solCode: R`for /f "delims=" %%L in (lines.txt) do echo got: [%%L]
REM   got: [one]
REM   got: [two]

for /f "usebackq delims= eol=" %%L in ("lines.txt") do echo eol-off: [%%L]
REM   eol-off: [one]
REM   eol-off: [;comment]
REM   eol-off: [two]

for /f "tokens=1* delims=:" %%A in ('findstr /n "^" lines.txt') do echo line %%A: [%%B]
REM   line 1: [one]
REM   line 2: []
REM   line 3: [;comment]
REM   line 4: [two]`
        },

        {
          cmd: "ping نجح ومفيش جهاز",
          ref: [{ t: "Microsoft Learn: ping", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping" }],
          title: "ping ثم TCP ثم الطلب الحقيقي — وكل خطوة بتثبت أقل مما تفتكر",
          learn: R`تفرّق بين «فيه رد على ping» و«البورت مفتوح» و«الخدمة شغالة»، وتفحص المستوى اللي يهمك.`,
          out: R`متقولش «السيرفر شغال» لأن ping رد.`,
          use: {
            net: R`ping بيستخدم ICMP، ودي حاجة ممكن أي جهاز في النص يرد عليها أو يمنعها. والطلب الحقيقي للخدمة هو الإجابة الوحيدة اللي بتعتمد عليها.`,
            work: R`«ping شغال، يبقى المشكلة مش في الشبكة» — جملة بتتقال كل يوم، وبتضيّع ساعات.`,
            cs: R`ICMP و TCP والـ HTTP طبقات مختلفة. ونجاح طبقة مش بيثبت حاجة عن اللي فوقها.`,
          },
          desc: R`جرّبت أعرف [[ping]] بيرجّع إيه لما الجهاز مش موجود. فاخترت [[192.0.2.1]] — عنوان **محجوز للأمثلة** (TEST-NET)، ومفروض مالوش وجود على أي شبكة.

**[[ping -n 1 192.0.2.1]]:**

[[Reply from 192.0.2.1: bytes=32 time<1ms TTL=64]]

**رد. في أقل من ميلي ثانية.** و [[errorlevel=0]].

و [[tracert]] قال إنه على بعد **خطوة واحدة**. ومفيش أي واجهة على الجهاز عندها العنوان ده، ولا route ليه.

**فجرّبت TCP:** [[Test-NetConnection 192.0.2.1 -Port 47123]] — بورت عشوائي:

[[True]]

**«مفتوح».** وأي بورت جرّبته كان «مفتوح».

**فجرّبت طلب حقيقي:** [[curl.exe -s -m 5 -o NUL -w "%{http_code}" http://192.0.2.1/]]:

[[000]]

**مفيش رد.** دي الحاجة الوحيدة اللي ماكدبتش.

**والعكس:** [[ping -n 1 127.0.0.1]] — الجهاز نفسه:

[[Request timed out.]]

**الجهاز نفسه «مبيردش».**

**التفسير:** حاجة على جهاز التجربة — غالبًا برنامج حماية أو فلترة شبكة، معرفتش أنهي بالظبط ومغيّرتش حاجة — بترد على ping و TCP لعناوين مش موجودة، وبتمنع ping على [[127.0.0.1]]. وده **مش غريب**: الـ VPN والـ antivirus والـ firewalls في الشركات والراوترات كلهم ممكن يعملوا كده.

**والدرس:**

| المستوى | بيثبت | مش بيثبت |
|---|---|---|
| ping رد | فيه **حاجة** بترد على ICMP | إن الجهاز ده هو اللي رد، أو إن فيه خدمة |
| ping مردش | ICMP مش بيوصل أو مش بيرجع | إن الجهاز واقع (ممكن ICMP ممنوع) |
| TCP اتفتح | فيه **حاجة** قبلت الاتصال | إن الخدمة هي اللي قبلت |
| الطلب الحقيقي رجع رد | **الخدمة شغالة** | — |

**فلما تشخّص مشكلة: ابدأ بالطلب الحقيقي.** لو رد صح، خلاص. لو لأ، انزل للمستويات اللي تحت عشان تعرف المشكلة فين.`,
          example: R`ping -n 1 -w 1000 192.0.2.1
REM   Reply from 192.0.2.1: bytes=32 time<1ms TTL=64      <-- عنوان مالوش وجود
powershell -NoProfile -Command "(Test-NetConnection 192.0.2.1 -Port 47123 -WarningAction SilentlyContinue).TcpTestSucceeded"
REM   True                                                 <-- وبورت عشوائي «مفتوح»
curl.exe -s -m 5 -o NUL -w "%{http_code}" http://192.0.2.1/
REM   000                                                  <-- الطلب الحقيقي: مفيش رد
ping -n 1 -w 1000 127.0.0.1
REM   Request timed out.                                   <-- والجهاز نفسه «مبيردش»`,
          lines: [
            R`[[192.0.2.1]] محجوز للأمثلة (RFC 5737). و [[-w 1000]] = استنى ثانية بس.`,
            R`[[Test-NetConnection]] بيجرّب يفتح اتصال TCP. و [[TcpTestSucceeded]] = نجح ولا لأ.`,
            R`**الطلب الحقيقي.** [[-w "%{http_code}"]] بيطبع كود الرد بس. و [[000]] = مفيش رد خالص.`,
            R`والجهاز نفسه — المفروض يرد دايمًا.`,
          ],
          try: R`على جهازك: [[ping 192.0.2.1]] و [[ping 127.0.0.1]]. لو الاتنين اتصرفوا زي ما المفروض (الأول مفيش رد، والتاني رد)، الشبكة عندك عادية. وبعدين جرّب على موقع حقيقي: [[ping example.com]] و [[curl.exe -I https://example.com]] — وقارن.`,
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من [[ping /?]] بس: [[-n]] و [[-w]] بيعملوا إيه، والـ [[-w]] بأنهي وحدة؟`, done: R`[[-n count       Number of echo requests to send.]] و [[-w timeout     Timeout in milliseconds to wait for each reply.]]: يعني [[-w 1000]] ثانية واحدة مش ألف ثانية. وفيه شرطة [[-]] مش [[/]] زي ما شفت في درس «سطر الاستخدام».`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> ping /? | findstr /c:"-n count" /c:"-w timeout"
Usage: ping [-t] [-a] [-n count] [-l size] [-f] [-i TTL] [-v TOS]
            [-w timeout] [-R] [-S srcaddr] [-c compartment] [-p]
    -n count       Number of echo requests to send.
    -w timeout     Timeout in milliseconds to wait for each reply.
~~~

[[-n]] عدد المحاولات، و [[-w]] بالـ **milliseconds**: [[-w 1000]] = ثانية. والخيارات بـ [[-]] مش [[/]] (ping بيقبل الاتنين، بس الـ help مكتوب بـ [[-]]).` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** شغّل نفس المثال على جهازك النهارده: [[ping -n 1 -w 1000 192.0.2.1]] و [[ping -n 1 -w 1000 127.0.0.1]]، واطبع [[%errorlevel%]] بعد كل واحد.`, done: R`على جهاز التجربة (٢٣ ديسمبر) [[192.0.2.1]] لسه بيرد [[Reply from 192.0.2.1: bytes=32 time<1ms TTL=64]] وكود [[0]]: البرنامج اللي بيرد (VPN) لسه شغّال. و [[127.0.0.1]] رد بـ [[TTL=128]] وكود [[0]] الساعة ٨:٢٤، وبعدها بعشر دقايق نفس الأمر طلّع [[Request timed out.]] ٣ مرات ورا بعض. نفس الأمر ونتايج مختلفة من دقيقة للتانية: اللي بيحدد الرد هو اللي شغّال على الجهاز والشبكة **دلوقتي**، فالفحص بيتعاد كل مرة مش بيتفتكر.`, sol: R`~~~text الناتج (اتشغّل فعلًا الساعة ٨:٢٤)
> ping -n 1 -w 1000 192.0.2.1 & echo errorlevel=%errorlevel%

Pinging 192.0.2.1 with 32 bytes of data:
Reply from 192.0.2.1: bytes=32 time<1ms TTL=64

Ping statistics for 192.0.2.1:
    Packets: Sent = 1, Received = 1, Lost = 0 (0% loss),
errorlevel=0
> ping -n 1 -w 1000 127.0.0.1 & echo errorlevel=%errorlevel%

Pinging 127.0.0.1 with 32 bytes of data:
Reply from 127.0.0.1: bytes=32 time<1ms TTL=128
errorlevel=0
~~~

وبعد عشر دقايق، نفس الأمر لـ [[127.0.0.1]] ٣ مرات ورا بعض:

~~~text الناتج (الساعة ٨:٣٥)
Request timed out.
    Packets: Sent = 1, Received = 0, Lost = 1 (100% loss),
~~~

- [[192.0.2.1]] عنوان أمثلة مالوش وجود، ورد في أقل من ميلي ثانية: الـ VPN اللي على جهاز التجربة هو اللي بيرد على أي ping لـ IPv4.
- [[127.0.0.1]] (الجهاز نفسه) رد مرة ومردش مرة. نفس الجهاز، نفس الأمر، بفرق دقايق.
- النتيجة: الـ ping بيقولك حالة **اللحظة دي** على **الجهاز ده**، ومحدش يحفظها كحقيقة.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** [[curl.exe -s -m 5 -o NUL -w "%{http_code}" http://192.0.2.1/]] و [[curl.exe ... http://127.0.0.1:47123/]] (بورت مفيش عليه حاجة)، و [[%errorlevel%]] بعد كل واحد في سطر لوحده.`, done: R`الاتنين طبعوا [[000]]، بس الكود فرّق بينهم: [[28]] (timeout: محدش رد خالص) و [[7]] (اتصل والجهاز قال «مفيش حد هنا» فورًا). فالكود بيقولك المشكلة فين: [[28]] شبكة أو فايروول، و [[7]] الجهاز موجود والخدمة واقفة.`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> curl.exe -s -m 5 -o NUL -w "%{http_code}" http://192.0.2.1/ & echo  curl=%errorlevel%
000 curl=28
> curl.exe -s -m 5 -o NUL -w "%{http_code}" http://127.0.0.1:47123/ & echo  curl=%errorlevel%
000 curl=7
~~~

- [[%{http_code}]] بيطبع [[000]] لما مفيش رد HTTP خالص، فمبيفرّقش بين الحالتين.
- كود curl بيفرّق: [[28]] = عدّت الـ ٥ ثواني ومحدش رد. [[7]] = الجهاز رد فورًا «مفيش حد على البورت ده» (connection refused).
- **ملحوظة من نفس الجهاز:** في مشروع «فحص شبكة» نفس الطلب لـ [[192.0.2.1]] بـ [[-m 8]] رجّع [[52]] (Empty reply: حاجة قبلت الاتصال وقفلته). الـ VPN بيتصرّف بطرق مختلفة، والكود بيقولك إيه اللي حصل فعلًا.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** سكربت بيقول «up» بـ [[ping -n 1 host >nul && echo up]]. ping ممكن يرجّع [[0]] حتى لما الرد [[Destination host unreachable]] (ده من وثائق Microsoft وتجارب الناس، ومش سهل تعمله في معمل). خليه يدوّر على [[TTL=]] في الرد بدل الكود.`, done: R`[[ping -n 1 -w 1000 127.0.0.1 | find "TTL=" >nul && echo up || echo down]] طبع [[up]]. بس [[192.0.2.1]] طبع [[up]] **برضه** على جهاز التجربة: الرد المزيّف من الـ VPN فيه [[TTL=64]] زي الرد الحقيقي. يعني [[TTL=]] بيشيل ردود [[Destination host unreachable]] (اللي جاية من راوتر مش من الجهاز)، بس مبيكشفش حاجة في النص بترد بدل الجهاز. العلامة الوحيدة هنا إن [[time<1ms]] لعنوان بره الجهاز مستحيلة تقريبًا، والإثبات الحقيقي في المستوى التالت (HTTP).`, sol: R`~~~text الناتج (اتشغّل فعلًا)
> ping -n 1 -w 1000 192.0.2.1 | find "TTL=" >nul && echo up || echo down
up
> ping -n 1 -w 1000 127.0.0.1 | find "TTL=" >nul && echo up || echo down
up
~~~

- [[find "TTL="]] بيدوّر على سطر الرد الحقيقي. ده بيشيل حالة [[Reply from 192.168.1.1: Destination host unreachable.]] (اللي ping ممكن يرجّع فيها [[0]] حسب وثائق Microsoft، ومعرفتش أعملها في المعمل): السطر ده مفيهوش [[TTL=]].
- **تصحيح للمتوقّع:** [[192.0.2.1]] طلع [[up]] على جهاز التجربة، لأن رد الـ VPN المزيّف فيه [[TTL=64]] زي أي رد. فالـ TTL بيصلّح فخ الكود بس، مش فخ «مين اللي رد».
- العلامة اللي تشككك: [[time<1ms]] لعنوان على الإنترنت مستحيلة تقريبًا. والإثبات الحقيقي هو الطلب نفسه (التمرين الجاي).` },
            { lvl: 'تحدي', t: R`**ابني:** [[check.bat host port url]] بتلات مستويات: ping (بـ [[TTL=]])، و TCP بـ [[powershell -NoProfile -Command "(Test-NetConnection host -Port port -WarningAction SilentlyContinue).TcpTestSucceeded"]]، و HTTP بـ [[curl.exe -w "%{http_code}"]]، ويطبع سطر لكل مستوى، والقرار النهائي من المستوى التالت بس (كود ٠ لو HTTP رجع 2xx أو 3xx).`, done: R`على جهاز التجربة ورا الـ VPN: [[check.bat example.com 443 https://example.com/]] طلّع ping reply و TCP [[True]] بس HTTP [[000]] و curl [[28]] وكود [[1]]: الـ VPN بيقبل الاتصال ومبيوصّلش الطلب، والمستوى التالت بس اللي قال الحقيقة (على شبكة عادية المفروض [[200]] وكود [[0]]، ودي متجرّبتش هنا). و [[check.bat 192.0.2.1 47123 http://192.0.2.1/]] طلّع ping reply و TCP [[True]] (كدب الاتنين) و HTTP [[000]] بكود curl [[52]] (اتقبل الاتصال واتقفل من غير رد) وكود [[1]]. والقرار من المستوى التالت بس، فالكدب في الأولين مأثرش على النتيجة.`, sol: R`~~~batch check.bat
@echo off
setlocal
rem check.bat host port url    exit 0 = the service answered with 2xx/3xx
if "%~3"=="" (echo usage: check.bat host port url& exit /b 2)
set "H=%~1"
set "P=%~2"
set "URL=%~3"

ping -n 1 -w 1000 %H% | find "TTL=" >nul
if errorlevel 1 (echo ping : no reply      ^(ICMP blocked, or nothing there^)) else (echo ping : reply         ^(something answers ICMP: not proof of a service^))

set "TCP="
for /f %%t in ('powershell -NoProfile -Command "(Test-NetConnection %H% -Port %P% -WarningAction SilentlyContinue).TcpTestSucceeded"') do set "TCP=%%t"
echo tcp  : %TCP%          ^(did something accept a TCP connection on %P%^)

curl.exe -s -m 8 -o NUL -w "%%{http_code}" "%URL%" > "%TEMP%\check-code.txt"
set CURLRC=%errorlevel%
set /p HTTP=<"%TEMP%\check-code.txt"
del "%TEMP%\check-code.txt"
echo http : %HTTP%           ^(curl exit %CURLRC%^)

if "%HTTP:~0,1%"=="2" (echo result: the service answers& exit /b 0)
if "%HTTP:~0,1%"=="3" (echo result: the service answers ^(redirect^)& exit /b 0)
set "WHY=no usable HTTP answer (curl exit %CURLRC%)"
if "%CURLRC%"=="7"  set "WHY=the host is there and refused the port: the service is stopped"
if "%CURLRC%"=="28" set "WHY=nothing answered in time: network, firewall or wrong address"
if "%CURLRC%"=="6"  set "WHY=the name does not resolve"
if "%CURLRC%"=="52" set "WHY=something accepted the connection and closed it with no answer: not your service"
if "%HTTP:~0,1%"=="4" set "WHY=the service answers with an error %HTTP%"
if "%HTTP:~0,1%"=="5" set "WHY=the service answers with an error %HTTP%"
echo result: %WHY%
exit /b 1
~~~

~~~text الناتج (اتشغّل فعلًا، ورا الـ VPN)
> check.bat example.com 443 https://example.com/ & echo exit=%errorlevel%
ping : reply         (something answers ICMP: not proof of a service)
tcp  : True          (did something accept a TCP connection on 443)
http : 000           (curl exit 28)
result: nothing answered in time: network, firewall or wrong address
exit=1
> check.bat 192.0.2.1 47123 http://192.0.2.1/ & echo exit=%errorlevel%
ping : reply         (something answers ICMP: not proof of a service)
tcp  : True          (did something accept a TCP connection on 47123)
http : 000           (curl exit 52)
result: something accepted the connection and closed it with no answer: not your service
exit=1
> check.bat 127.0.0.1 47123 http://127.0.0.1:47123/ & echo exit=%errorlevel%
ping : no reply      (ICMP blocked, or nothing there)
tcp  : False          (did something accept a TCP connection on 47123)
http : 000           (curl exit 7)
result: the host is there and refused the port: the service is stopped
exit=1
~~~

- **القرار من المستوى التالت بس:** [[192.0.2.1]] عدّى ping و TCP (الاتنين كدب من الـ VPN)، والنتيجة لسه [[1]] لأن مفيش HTTP.
- [[example.com]] على جهاز التجربة: الـ VPN قبل TCP ومرّرش الطلب. على شبكة عادية المفروض يطلّع [[200]] وكود [[0]]، ودي متجرّبتش هنا.
- كود curl مش بيوصل من جوه [[for /f]]، فالناتج بيتكتب في ملف مؤقت: [[set CURLRC=%errorlevel%]] بعد curl على طول، وبعدين [[set /p HTTP=<file]].
- [[%%{http_code}]] بـ [[%%]] لأن جوه ملف [[.bat]] الـ [[%]] لوحدها كانت هتتقري بداية متغير.
- [[%HTTP:~0,1%]] = أول رقم: [[2]] أو [[3]] نجاح.
- **فخ:** أول نسخة مكانش فيها سطر لكود [[52]]، فطبعت [[http : 000]] وخرجت [[1]] من غير ما تقول ليه. بقى فيه [[WHY]] افتراضي ([[no usable HTTP answer]]) وبعدين الحالات المعروفة بتغيّره، فأي كود جديد بيطلّع سبب.` },
          ],
          deep: {
            why: R`ping أداة من الثمانينات، ومعمولة للشبكات اللي كل جهاز فيها بيرد على نفسه. والشبكات الحديثة مليانة حاجات في النص بترد أو بتمنع لأسباب أمنية.`,
            how: R`**ليه ping مش مقياس:**

| الحالة | ping بيقول | الحقيقة |
|---|---|---|
| firewall بيمنع ICMP | مفيش رد | الجهاز شغال، والخدمات شغالة |
| Azure / AWS افتراضيًا | مفيش رد (كتير منهم) | الـ VM شغال |
| proxy أو antivirus بيرد | رد | ممكن مفيش جهاز (اتجرّب هنا) |
| الراوتر بيرد «Destination host unreachable» | رد من الراوتر | الجهاز مش موجود — والـ errorlevel ممكن يبقى [[0]] (معروف عن ping في ويندوز، ومااتعادش هنا) |

**فالفحص الصح لخدمة ويب:**

~~~bat
curl.exe -s -o NUL -w "%{http_code}" -m 5 https://example.com/
~~~

و [[%{http_code}]] في ملف [[.bat]] لازم تتكتب [[%%{http_code}]] — الـ [[%]] بتتضاعف.

**والفحص لبورت (من غير HTTP):**

~~~powershell
Test-NetConnection server -Port 5432
~~~

بس زي ما شفت، [[True]] معناها «فيه حاجة قبلت الاتصال» — ممكن تكون الخدمة، وممكن حاجة في النص. فلو الخدمة ليها بروتوكول، اسألها بيه: [[psql -h server -c "select 1"]]، أو [[redis-cli -h server ping]].

**وترتيب التشخيص:**

~~~text
١. الطلب الحقيقي   ->  رد صح؟ خلاص، الخدمة شغالة.
٢. DNS              ->  nslookup server     (الاسم بيتحل صح؟)
٣. TCP              ->  Test-NetConnection server -Port N
٤. ping             ->  آخر حاجة، وبحذر
~~~

**وعلى جهازك انت:** لو [[ping 127.0.0.1]] مردش، أو [[ping 192.0.2.1]] رد، يبقى فيه حاجة على جهازك بتتدخل في الشبكة. وكويس تعرف ده قبل ما تشخّص أي حاجة تانية — لأن كل نتايجك هتعدّي عليها.`,
            when: R`أي تشخيص لـ «الموقع مش شغال» أو «مش قادر أوصل للسيرفر».`,
            mistakes: R`«ping شغال، فالسيرفر شغال». أو «ping مش شغال، فالسيرفر واقع». أو تعتبر [[TcpTestSucceeded True]] دليل إن الخدمة شغالة. أو تنسى تضاعف [[%]] في [[.bat]].`
          },
          teach: R`## جرّبت ping على عنوان مالوش وجود

[[192.0.2.1]] محجوز للأمثلة (TEST-NET). **مفروض مالوش وجود على أي شبكة.**

~~~bat
ping -n 1 -w 1000 192.0.2.1
~~~

~~~text اتشغّل فعلًا · جهاز التجربة
Reply from 192.0.2.1: bytes=32 time<1ms TTL=64
~~~

**رد. في أقل من ميلي ثانية.**

~~~text tracert -d -h 3 192.0.2.1
  1    <1 ms    <1 ms    <1 ms  192.0.2.1
~~~

على بعد خطوة واحدة. ومفيش واجهة على الجهاز عندها العنوان، ولا route ليه.

---

## ١. طب TCP؟

~~~powershell
(Test-NetConnection 192.0.2.1 -Port 47123).TcpTestSucceeded
~~~

~~~text اتشغّل فعلًا
True
~~~

**بورت عشوائي «مفتوح».**

---

## ٢. طب طلب حقيقي؟

~~~bat
curl.exe -s -m 5 -o NUL -w "%{http_code}" http://192.0.2.1/
~~~

~~~text اتشغّل فعلًا
000
~~~

**مفيش رد.** دي الحاجة الوحيدة اللي **ماكدبتش**.

---

## ٣. والعكس

~~~bat
ping -n 1 -w 1000 127.0.0.1
~~~

~~~text اتشغّل فعلًا
Request timed out.
~~~

**الجهاز نفسه «مبيردش».**

---

## ٤. التفسير

حاجة على جهاز التجربة — غالبًا برنامج حماية أو فلترة شبكة، **معرفتش أنهي بالظبط، ومغيّرتش حاجة** — بترد على ping و TCP لعناوين مش موجودة، وبتمنع ping على الجهاز نفسه.

> وده **مش غريب**. الـ VPN والـ antivirus و firewalls الشركات والراوترات كلهم ممكن يعملوا كده.

---

## ٥. كل مستوى بيثبت أقل مما تفتكر

| | بيثبت | **مش** بيثبت |
|---|---|---|
| ping رد | فيه **حاجة** بترد على ICMP | إن ده الجهاز، أو إن فيه خدمة |
| ping مردش | ICMP مش بيوصل | إن الجهاز واقع |
| TCP اتفتح | فيه **حاجة** قبلت الاتصال | إن الخدمة هي اللي قبلت |
| الطلب الحقيقي رد صح | **الخدمة شغالة** | — |

---

## ٦. ترتيب التشخيص الصح

~~~text
١. الطلب الحقيقي   ->  رد صح؟ خلاص.
٢. DNS              ->  nslookup server
٣. TCP              ->  Test-NetConnection server -Port N
٤. ping             ->  آخر حاجة، وبحذر
~~~

**ابدأ من فوق.** ping مكانه في الآخر.

> في ملف [[.bat]]: [[%%{http_code}]] بدل [[%{http_code}]].

---

## ٧. وعلى جهازك انت

~~~bat
ping 192.0.2.1
ping 127.0.0.1
~~~

الأول المفروض **مايردش**، والتاني المفروض **يرد**. لو العكس، فيه حاجة على جهازك بتتدخل في الشبكة — **واعرف ده قبل أي تشخيص تاني**.

---

## الخلاصة

- ping رد ≠ فيه جهاز.
- ping مردش ≠ الجهاز واقع.
- TCP اتفتح ≠ الخدمة شغالة.
- الطلب الحقيقي هو الإجابة.
- ابدأ من فوق، وانزل.`,
          sol: R`كل النتايج اتشغّلت على جهاز التجربة (ويندوز 11). سلوك «Destination host unreachable» مع errorlevel 0 معروف عن ping في ويندوز، ومااتعادش هنا.`,
          solCode: R`ping -n 1 -w 1000 192.0.2.1
REM   Reply from 192.0.2.1: bytes=32 time<1ms TTL=64     errorlevel=0
tracert -d -h 3 -w 500 192.0.2.1
REM   1    <1 ms    <1 ms    <1 ms  192.0.2.1
powershell -NoProfile -Command "(Test-NetConnection 192.0.2.1 -Port 47123 -WarningAction SilentlyContinue).TcpTestSucceeded"
REM   True
curl.exe -s -m 5 -o NUL -w "%{http_code}" http://192.0.2.1/
REM   000
ping -n 1 -w 1000 127.0.0.1
REM   Request timed out.                                  errorlevel=1`
        }
      ]
    }
]);
