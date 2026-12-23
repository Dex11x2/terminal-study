// تكملة تاب cmd: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/cmd/01.js (شرح حقول الدرس في أوله)
MORE("cmd", [
    {
      t: "توصل للأمر بنفسك",
      pre: ["cmd/findstr", "cmd/| > >> 2>&1"],
      l: 1,
      n: R`CMD مفيهوش [[man]] ولا [[Get-Help]]، بس فيه فهرس كامل بأوامره و [[/?]] لكل برنامج. القسم ده بيوريك توصل بيهم لأي أمر، وامتى تسيب CMD وتروح لـ PowerShell`,
      time: R`حوالي نص ساعة`,
      goal: [R`تلاقي أي أمر في CMD وتعرف خياراته من غير جوجل.`, R`تقرا سطر الاستخدام: الأقواس المربعة، و [[|]]، و [[...]].`, R`تحوّل مهمة لأمر بخطوات ثابتة.`],
      use: { work: R`سيرفر مفيهوش نت، أو أمر نسيت خياراته.`, prog: R`نفس المهارة لكل أداة سطر أوامر: [[/?]] في ويندوز، و [[--help]] في الباقي.` },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`اكتشف أمر جديد`, what: R`اختار أمر مستخدمتوش قبل كده من [[help]] (زي [[fc]] أو [[sort]] أو [[replace]] أو [[forfiles]])، واقرا [[/?]] بتاعه بس، واكتب ٣ أمثلة شغالة في فولدر تجربة، كل مثال بخيار مختلف.`, done: R`ملف [[notes.txt]] فيه الأمثلة التلاتة، وجنب كل واحد السطر من الـ help اللي وصّلك ليه بالنص، والناتج الحقيقي وكود الخروج.`, sol: R`**الأمر اللي اخترته:** [[replace]] (مكانش في أي درس). كل اللي تحت من [[replace /?]] بس.

~~~text الناتج: السطور اللي وصّلتني
> replace /? | findstr /c:"/A " /c:"/U " /c:"/R " /c:"REPLACE [drive1:]"
REPLACE [drive1:][path1]filename [drive2:][path2] [/A] [/P] [/R] [/W]
REPLACE [drive1:][path1]filename [drive2:][path2] [/P] [/R] [/S] [/W] [/U]
  /A                       Adds new files to destination directory. Cannot
                           use with /S or /U switches.
  /R                       Replaces read-only files as well as unprotected
  /U                       Replaces (updates) only files that are older than
                           source files. Cannot use with the /A switch.
~~~

الفولدر التجربة: [[src]] فيه [[a.txt]] و [[b.txt]] و [[c.txt]] (جداد)، و [[dst]] فيه [[a.txt]] أقدم و [[b.txt]] أحدث.

~~~batch ex.bat
@echo off
echo ### /A: add files that are not in dst yet
replace src\*.txt dst /a
echo errorlevel=%errorlevel%
dir /b dst
echo ### /U: replace only the older ones in dst
replace src\*.txt dst /u
echo errorlevel=%errorlevel%
for %%f in (dst\*.txt) do (<nul set /p "=%%~nxf: " & type "%%f" & echo.)
echo ### no option: replace every file that exists in dst
attrib +r dst\b.txt
replace src\b.txt dst
echo errorlevel=%errorlevel%
replace src\b.txt dst /r
echo errorlevel=%errorlevel%
type dst\b.txt
echo.
attrib -r dst\b.txt
~~~

~~~text الناتج
### /A: add files that are not in dst yet
Adding C:\scratch\u16p\p1\dst\c.txt
errorlevel=0
a.txt
b.txt
c.txt
### /U: replace only the older ones in dst
Replacing C:\scratch\u16p\p1\dst\a.txt
errorlevel=0
a.txt: new a
b.txt: newer b in dst
c.txt: new c
### no option: replace every file that exists in dst
No files replaced
Access denied - C:\scratch\u16p\p1\dst\b.txt
errorlevel=5
Replacing C:\scratch\u16p\p1\dst\b.txt
errorlevel=0
new b
~~~

[[notes.txt]] اللي بيتطلب، مكتوب من الناتج ده:

1. **[[replace src\*.txt dst /a]]** ← [[Adds new files to destination directory]]: ضاف [[c.txt]] بس (الوحيد اللي مش موجود)، وكود 0.
2. **[[replace src\*.txt dst /u]]** ← [[Replaces (updates) only files that are older than source files]]: غيّر [[a.txt]] (الأقدم) وساب [[b.txt]] (الأحدث في dst)، وكود 0.
3. **[[replace src\b.txt dst /r]]** ← [[Replaces read-only files as well]]: من غير [[/r]] الملف الـ read-only طلّع [[Access denied]] وكود 5، وبـ [[/r]] اتبدّل وكود 0.

- سطرين الاستخدام معناهم إن [[/A]] في مجموعة و [[/S]] و [[/U]] في مجموعة تانية، ومينفعوش مع بعض (مكتوبة كمان في الشرح: [[Cannot use with the /A switch]]).
- [[attrib +r]] و [[attrib -r]] عشان أعمل الحالة التالتة وأرجّعها.` },
        { lvl: 'صغير', t: R`كارت سطور الاستخدام`, what: R`اختار ٥ أوامر واكتب لكل واحد سطر الـ Usage بتاعه وتحته: إيه الإجباري، وإيه الاختياري، وفين [[|]]، وهل الخيارات بـ [[/]] ولا [[-]]. من درس «سطر الاستخدام في CMD».`, done: R`لكل أمر جملة واحدة صح اتكتبت من السطر بس واتجرّبت، وفيهم أمر واحد على الأقل بيستخدم [[-]] (زي [[ping]] أو [[netstat]]) وواحد الـ help بتاعه على stderr.`, sol: R`كارت لـ ٥ أوامر. كل سطر استخدام من [[/?]] واتجرّب:

~~~text TIMEOUT
TIMEOUT [/T] timeout [/NOBREAK]
~~~

الإجباري الرقم بس، و [[/T]] و [[/NOBREAK]] اختياريين، والخيارات بـ [[/]]. جرّبته: [[timeout abc]] اترفض بكود 1 (الرقم بيتفحص).

~~~text SORT
SORT [/R] [/+n] [/M kilobytes] [/L locale] [/REC recordbytes]
~~~

مفيش إجباري، و [[n]] في [[/+n]] لازق في الخيار. جرّبته: [[sort /+8 fruits.txt]] رتّب من الحرف التامن.

~~~text DIR (أول سطر)
DIR [drive:][path][filename] [/A[[:]attributes]] [/B] [/C] [/D] [/L] [/N]
~~~

كله اختياري، والـ [[:]] بعد [[/A]] اختيارية لوحدها (أقواس جوه أقواس). جرّبته: [[dir /A:D /B]] و [[dir /AD /B]] نفس اللستة.

~~~text PING
Usage: ping [-t] [-a] [-n count] [-l size] [-f] [-i TTL] [-v TOS]
~~~

الخيارات بـ [[-]] مش [[/]]، والقيمة بعد مسافة ([[-n count]])، والإجباري (اسم الجهاز) في السطور اللي بعده. جرّبته:

~~~text الناتج
> ping -n 1 127.0.0.1 | findstr /c:"Reply" /c:"Packets"
Reply from 127.0.0.1: bytes=32 time<1ms TTL=128
    Packets: Sent = 1, Received = 1, Lost = 0 (0% loss),
~~~

~~~text NETSTAT (الـ help على stderr: اتطلع بـ 2>&1)
NETSTAT [-a] [-b] [-e] [-f] [-i] [-n] [-o] [-p proto] [-r] [-s] [-t] [-x] [-y] [interval]
~~~

كله اختياري، والخيارات بـ [[-]]، و [[interval]] رقم من غير خيار قبله. جرّبته: [[netstat -e]] طبع [[Interface Statistics]] وسطر [[Bytes]] برقمين (اللي استلمه الجهاز واللي بعته). و [[netstat /? | findstr]] من غير [[2>&1]] مبيلاقيش حاجة (التمرين ٤ في درس help).

- **[[|]] في سطر استخدام** (لو ظهرت) معناها «واحد من دول». مظهرتش في الخمسة دول، وظهرت في سكربت عملناه بنفسنا: [[shapes tri|pyr|box N]] في الوحدة ١٤.` },
        { lvl: 'متوسط', t: R`howto.bat`, what: R`أداة [[howto.bat كلمة]] من درس «الطريقة»: بتدوّر في الفهرس، وبعدين في البرامج بـ [[where]]، وبتطبع لكل نتيجة أول سطر من الـ [[/?]] بتاعها (بـ [[2>&1]] عشان البرامج اللي بتكتب على stderr).`, done: R`[[howto hash]] بيوصّلك لـ [[certutil]] وأول سطر في شرحه، و [[howto disk]] بيطبع أوامر الفهرس، وكلمة مش موجودة بتطبع رسالة واضحة، ومن غير كلمة كود [[2]].`, sol: R`**الفكرة:** ٣ مراحل: الفهرس، وبعدين نص الـ [[/?]] بتاع أدوات معروفة (عشان كلمة زي «hash» توصّل لـ certutil)، وبعدين أسامي البرامج على الـ PATH.

~~~batch howto.bat
@echo off
setlocal
rem howto WORD : 1) the help list  2) the /? text of a few common tools  3) program names on PATH
if "%~1"=="" (echo usage: howto WORD 1>&2& exit /b 2)
set "W=%~1"
set FOUND=0
echo === CMD commands with "%W%":
for /f "tokens=1" %%c in ('help ^| findstr /b /r "[ABCDEFGHIJKLMNOPQRSTUVWXYZ][ABCDEFGHIJKLMNOPQRSTUVWXYZ]" ^| find /i "%W%"') do call :show %%c
echo === common tools whose /? mentions "%W%":
for %%t in (certutil robocopy where tasklist taskkill netsh schtasks forfiles) do call :grep %%t
echo === programs on PATH with "%W%" in the name (not run):
for /f "delims=" %%p in ('where "*%W%*.exe" 2^>nul') do (echo   %%p& set /a FOUND+=1)
if %FOUND%==0 (echo nothing found for "%W%"& exit /b 1)
exit /b 0

:grep
set "LINE="
for /f "tokens=*" %%l in ('%1 /? 2^>^&1 ^<nul ^| find /i "%W%"') do if not defined LINE set "LINE=%%l"
if defined LINE (echo   %1: %LINE%& set /a FOUND+=1)
exit /b 0

:show
set /a FOUND+=1
for %%x in (DISKPART BCDEDIT FORMAT) do if /i "%1"=="%%x" (echo   %1: skipped, see the docs& exit /b 0)
set "LINE="
for /f "delims=" %%l in ('%1 /? 2^>^&1 ^<nul ^| findstr /r "[a-z]"') do if not defined LINE set "LINE=%%l"
echo   %1: %LINE%
exit /b 0
~~~

~~~text الناتج
> howto.bat hash
=== CMD commands with "hash":
=== common tools whose /? mentions "hash":
  certutil: -hashfile         -- Generate and display cryptographic hash over a file
=== programs on PATH with "hash" in the name (not run):
> howto.bat disk
=== CMD commands with "disk":
  CHKDSK: Checks a disk and displays a status report.
  CHKNTFS: Displays or modifies the checking of disk at boot time.
  DISKPART: skipped, see the docs
  FORMAT: skipped, see the docs
  LABEL: Creates, changes, or deletes the volume label of a disk.
  RECOVER: Recovers readable information from a bad or defective disk.
  VOL: Displays the disk volume label and serial number, if they exist.
=== common tools whose /? mentions "disk":
=== programs on PATH with "disk" in the name (not run):
  C:\Windows\System32\diskpart.exe
  C:\Windows\System32\diskperf.exe
  C:\Windows\System32\diskraid.exe
  C:\Windows\System32\DiskSnapshot.exe
  C:\Windows\System32\diskusage.exe
> howto.bat zzzq & call echo errorlevel=%^errorlevel%
...
nothing found for "zzzq"
errorlevel=1
> howto.bat & call echo errorlevel=%^errorlevel%
usage: howto WORD
errorlevel=2
~~~

- **اسم الأمر بس من الفهرس:** [[findstr /b /r "[ABCDEFGHIJKLMNOPQRSTUVWXYZ]..."]] = السطر بيبدأ بحرفين كابيتال، فسطر [[correctly to a disk.]] (تكملة وصف VERIFY) مبقاش يظهر. ليه الحروف مكتوبة كلها مش المدى A-Z: شوف المشروع ٥.
- **[[:show]]:** أول سطر فيه حروف من [[/?]] بـ [[2>&1]] (عشان البرامج اللي بتكتب على stderr). وبيتخطّى [[DISKPART]] و [[BCDEDIT]] و [[FORMAT]] خالص.
- **[[:grep]]:** أول سطر في [[/?]] الأداة فيه الكلمة. كده «hash» وصلت لـ [[certutil -hashfile]] مع إن الكلمة مش في اسمه.
- **المرحلة التالتة مبتشغّلش البرامج:** بتطبع المسار بس. أول نسخة كانت بتشغّل [[/?]] لكل برنامج يطلع، ولما فكرت فيها: «disk» بتجيب [[diskpart.exe]] (بيطلب أدمن) و [[diskraid.exe]] (بيفتح prompt تفاعلي)، وبرامج مش معروفة ممكن تفتح نوافذ. فـ [[/?]] بيتشغّل بس للأوامر اللي في الفهرس وللستة الأدوات اللي أنا عارفها.
- **[[FOUND]]:** بيعدّ أي حاجة اتلقت في أي مرحلة، والكود 1 لو صفر.` },
        { lvl: 'متوسط', t: R`cheats.txt بتاعك`, what: R`[[cheats.bat]] من تمرين درس «help و /?» بيكتب help لستة أوامر في ملف واحد بعناوين، وتزوّد عليه فهرس في أول الملف (الأوامر وأرقام سطورها) عشان تفتحه على أي سيرفر من غير نت.`, done: R`[[cheats.bat sort fc timeout netstat]] بيعمل ملف فيه ٤ أقسام مليانين، والفهرس في أوله بأرقام سطور صح (اتأكدت بـ [[findstr /n "=====" cheats.txt]]).`, sol: R`**الفكرة:** الأقسام تتكتب الأول في ملف مؤقت، وبعدين أرقام عناوينها تتحسب، وبعدين الفهرس + الأقسام في الملف النهائي.

~~~batch cheats.bat
@echo off
setlocal enabledelayedexpansion
if "%~1"=="" (echo usage: cheats CMD [CMD ...] 1>&2& exit /b 2)
set "BODY=%TEMP%\cheats-body.txt"
> "%BODY%" echo.
set N=0
for %%c in (%*) do (
    set /a N+=1
    >> "%BODY%" echo ===== %%c =====
    %%c /? >> "%BODY%" 2>&1 <nul
    >> "%BODY%" echo.
)
rem index = title line + "contents:" + one line per command + blank line
set /a OFF=N+3
> cheats.txt echo cheat sheet: %*
>> cheats.txt echo contents:
for /f "tokens=1,3 delims=: " %%a in ('findstr /n /b "=====" "%BODY%"') do (
    set /a AT=%%a+OFF
    >> cheats.txt echo   %%b  line !AT!
)
>> cheats.txt echo.
type "%BODY%" >> cheats.txt
del "%BODY%"
echo wrote cheats.txt (%N% commands)
~~~

~~~text الناتج
> cheats.bat sort fc timeout netstat
wrote cheats.txt (4 commands)
> (أول ٧ سطور من cheats.txt)
1:cheat sheet: sort fc timeout netstat
2:contents:
3:  sort  line 9
4:  fc  line 66
5:  timeout  line 94
6:  netstat  line 119
7:
> findstr /n "=====" cheats.txt
9:===== sort =====
66:===== fc =====
94:===== timeout =====
119:===== netstat =====
> findstr /c:"  -o" cheats.txt
  -o            Displays the owning process ID associated with each connection.
~~~

- **الأرقام صح:** [[findstr /n]] على الملف النهائي طلّع نفس الأرقام اللي في الفهرس.
- **[[OFF=N+3]]:** الفهرس = سطر العنوان + [[contents:]] + سطر لكل أمر + سطر فاضي = N+3. فكل رقم في الملف المؤقت بيتزوّد عليه N+3.
- **[[findstr /n /b "====="]] على الملف المؤقت:** بيطلّع [[2:===== sort =====]]. و [[tokens=1,3 delims=: ]] بياخد الرقم ([[2]]) والاسم ([[sort]]): الفواصل [[:]] والمسافة، فالـ tokens: [[2]] ثم [[=====]] ثم [[sort]].
- **الملف المؤقت في [[%TEMP%]]** وبيتمسح في الآخر. و [[> "%BODY%" echo.]] أول سطر فاضي عشان أول قسم يبدأ بعد مسافة.
- **netstat مليان:** [[2>&1]] جوه اللوب.` },
        { lvl: 'كبير', t: R`دليل CMD أوفلاين`, what: R`[[cmd-guide.bat]] بيمشي على كل أوامر [[help]] (اسم الأمر أول كلمة في كل سطر بيبدأ بحرف كابيتال)، ويكتب الـ [[/?]] بتاع كل واحد في ملف لوحده جوه فولدر [[guide]]، ويعمل [[index.txt]] بالأسامي والسطر الأول من الوصف، ويتجاهل الأوامر الخطيرة لو اتشغّلت من غير [[/?]] (ميشغّلش غير [[/?]] أبدًا)، ولوج بالأوامر اللي فشلت. وتشغيله تاني بيحدّث الملفات بس.`, done: R`فولدر [[guide]] فيه ملف لكل أمر من الفهرس ومفيش ملف فاضي (الفاضي يتسجّل في اللوج كـ «help على stderr» ويتعاد بـ [[2>&1]])، و [[findstr /s /i "attributes" guide\*.txt]] بيلاقي [[dir]] و [[attrib]]، والتشغيلة التانية بتخلص من غير errors.`, ext: R`زوّد البرامج اللي في System32 وليها [[/?]] (من [[where *.exe]]) مع حد أقصى للوقت لكل برنامج، وصفحة HTML بسيطة فيها بحث.`, sol: R`**الفكرة:** لكل سطر في [[help]] اسمه بحروف كابيتال: [[NAME /?]] في [[guide\NAME.txt]]، والفهرس من نفس السطر، واللوج للي اتساب أو ملقاش.

**فخ ظهر قبل ما أبدأ:** المشروع بيقول «السطر اللي بيبدأ بحرف كابيتال»، فجرّبت [[findstr /r "^[A-Z][A-Z]"]]:

~~~text الناتج
> help | findstr /b /r "[A-Z][A-Z]" | find /c /v ""
85
> help | findstr /b /r "[ABCDEFGHIJKLMNOPQRSTUVWXYZ][ABCDEFGHIJKLMNOPQRSTUVWXYZ]" | find /c /v ""
83
> help | findstr /b /r "[A-Z][A-Z]" | ... | findstr /r "^[A-Z][a-z]"
For more information on a specific command, type HELP command-name
BREAK          Sets or clears extended CTRL+C checking.
... (كل الأوامر)
For more information on tools see the command-line reference in the online help.
~~~

- في [[findstr]] المدى [[A-Z]] مش «الحروف الكابيتال»: بيمسك الصغيرة كمان (الترتيب اللي بيستخدمه بيحط [[a]] جنب [[A]]). فـ [[For more...]] عدّت، والنمط اللي المفروض يمسك «حرف كابيتال وبعده صغير» مسك كل سطر.
- الحروف مكتوبة واحد واحد بتشتغل صح: ٨٣ أمر من غير سطرين [[For]]. لو كانوا دخلوا، السكربت كان هيشغّل [[For /?]] ويعمل [[For.txt]].

~~~batch cmd-guide.bat
@echo off
setlocal
rem cmd-guide.bat : writes "NAME /?" for every command in the help list into guide\NAME.txt
rem it only ever runs  NAME /?   and never runs DISKPART, BCDEDIT or FORMAT at all
cd /d "%~dp0"
if not exist guide\ mkdir guide
set "LOG=guide\guide.log"
> guide\index.txt echo CMD offline guide, %date%
>> "%LOG%" echo ===== run %date% %time: =0%
set OK=0
set STDERR=0
set SKIP=0
set MISSING=0
for /f "tokens=1,*" %%a in ('help ^| findstr /b /r "[ABCDEFGHIJKLMNOPQRSTUVWXYZ][ABCDEFGHIJKLMNOPQRSTUVWXYZ]"') do call :one %%a "%%b"
echo commands: %OK% written (%STDERR% of them had help on stderr), %MISSING% missing, %SKIP% skipped
exit /b 0

:one
>> guide\index.txt echo %~1  %~2
for %%x in (DISKPART BCDEDIT FORMAT) do if /i "%~1"=="%%x" (
    > "guide\%~1.txt" echo not run on purpose. Read the Microsoft docs for %~1.
    >> "%LOG%" echo skipped %~1
    set /a SKIP+=1
    exit /b 0
)
%~1 /? > "guide\%~1.txt" 2>nul <nul
for %%s in ("guide\%~1.txt") do if %%~zs==0 (
    %~1 /? > "guide\%~1.txt" 2>&1 <nul
    findstr /c:"is not recognized" "guide\%~1.txt" >nul && (
        >> "%LOG%" echo missing on this machine: %~1
        set /a MISSING+=1
        exit /b 0
    )
    >> "%LOG%" echo help on stderr: %~1
    set /a STDERR+=1
)
set /a OK+=1
exit /b 0
~~~

~~~text الناتج (اتشغّل في 1.5 ثانية)
> cmd-guide.bat
commands: 79 written (0 of them had help on stderr), 1 missing, 3 skipped
> dir /b guide | find /c /v ""
85
> for %f in (guide\*.txt) do @if %~zf==0 echo EMPTY %~nxf
(ولا سطر: مفيش ملف فاضي)
> type guide\guide.log
===== run Wed 12/23/2026 07:45:37.98
skipped BCDEDIT
skipped DISKPART
skipped FORMAT
missing on this machine: WMIC
> (أول ٥ سطور من guide\index.txt)
1:CMD offline guide, Wed 12/23/2026
2:ASSOC  Displays or modifies file extension associations.
3:ATTRIB  Displays or changes file attributes.
4:BREAK  Sets or clears extended CTRL+C checking.
5:BCDEDIT  Sets properties in boot database to control boot loading.
> findstr /s /i /m "attributes" guide\*.txt
guide\ATTRIB.txt
guide\CALL.txt
guide\COLOR.txt
guide\COMPACT.txt
guide\DEL.txt
guide\DIR.txt
guide\ERASE.txt
guide\FINDSTR.txt
guide\FOR.txt
guide\ICACLS.txt
guide\index.txt
guide\ROBOCOPY.txt
guide\XCOPY.txt
> cmd-guide.bat & call echo errorlevel=%^errorlevel%
commands: 79 written (0 of them had help on stderr), 1 missing, 3 skipped
errorlevel=0
~~~

- **٨٥ ملف** = ٨٣ أمر + [[index.txt]] + [[guide.log]]. والتلاتة المتسابين ليهم ملف فيه «اقرا الـ docs»، فمفيش أمر من غير ملف.
- **[[tokens=1,*]]:** [[%%a]] الاسم و [[%%b]] باقي السطر (الوصف) للفهرس.
- **[[%~1 /? > file 2>nul <nul]] وبعدها فحص الحجم:** لو صفر، الأمر كتب على stderr، فيتعاد بـ [[2>&1]]. و [[<nul]] عشان لو أي أمر حاول يقرا من الكيبورد ياخد «مفيش» ويكمّل بدل ما السكربت يقف.
- **فخ ظهر في التجربة:** أول نسخة كانت بتسجّل أي ملف فاضي كـ «help on stderr»، وسجّلت [[WMIC]]. لما فتحت الملف لقيت [['WMIC' is not recognized as an internal or external command]]: [[help]] لسه بيعرضه بس البرنامج نفسه مش موجود على جهاز التجربة (Build 26300). دلوقتي الإعادة بتدوّر على [[is not recognized]] وتسجّله «missing».
- **[[DISKPART]] و [[BCDEDIT]] و [[FORMAT]]:** متشغّلوش ولا حتى بـ [[/?]]. الفحص قبل أي تشغيل، والملف بتاعهم بيقول يقرا التوثيق.
- **التشغيلة التانية:** نفس الأرقام وكود 0، و [[>]] بيكتب فوق الملفات القديمة. اللوج بيزيد قسم ([[=====]]) لكل تشغيلة.
- **البحث:** [[findstr /s /i /m]] لقى [[DIR.txt]] و [[ATTRIB.txt]] وغيرهم: كل help فيه الكلمة.
- **مش متعمول:** برامج System32 (الإضافة). شوف ليه تشغيل [[/?]] على برامج مش معروفة خطر في المشروع ٣.` },
        { lvl: 'فكرة', t: R`كتالوج مهام فريقك`, what: R`اسأل ٣ زمايل عن حاجات بيعملوها في ويندوز بالماوس كل أسبوع، ولكل واحدة امشي الدورة (فهرس، [[/?]]، تجربة، [[%errorlevel%]]) لحد أمر أو سكربت صغير، واكتب «إمتى تسيب CMD وتروح PowerShell» لكل مهمة مش هتنفع في batch.`, done: R`ملف فيه ٦ مهام على الأقل، لكل واحدة الأمر أو السكربت ونتيجة تشغيله الحقيقية، والمهام اللي محتاجة JSON أو فلترة بأعمدة متعلّم عليها «PowerShell» بالسبب.`, ext: R`حوّل الكتالوج لـ [[menu.bat]] بيشغّل المهام، أو لموديول PowerShell للمهام اللي اتعلّم عليها.`, sol: R`**ده مشروع فكرة:** المطلوب تسأل زمايلك انت، ومحدش يقدر يعمله بدالك. ده مثال كامل بـ ٧ مهام مكتب متخيّلة، كل واحدة مشيت فيها الدورة واتشغّلت في فولدر تجربة.

**١. «حجم فولدر الشغل المشترك كام؟»** الفهرس بـ «size» مجابش حاجة مفيدة، و [[dir /?]] فيه [[/S]] و [[/-C]] (من غير فواصل آلاف):

~~~text الناتج
> dir /s /-c shared | findstr /c:"File(s)"
               1 File(s)           1500 bytes
               1 File(s)           2500 bytes
               2 File(s)           4000 bytes
~~~

آخر سطر هو الإجمالي (كل فولدر ليه سطر، والملخص في الآخر).

**٢. «إيه اللي اتغيّر بين نسختين من ملف الأسعار؟»** الفهرس بـ «compare» ← [[fc]]:

~~~text الناتج
> fc v1.txt v2.txt & call echo errorlevel=%^errorlevel%
Comparing files v1.txt and V2.TXT
***** v1.txt
price=100
qty=3
***** V2.TXT
price=120
qty=3
*****

errorlevel=1
~~~

**٣. «الملف اللي نزل سليم؟»** الدورة في التمرين ١ في درس الطريقة ← [[certutil -hashfile]]:

~~~text الناتج
> certutil -hashfile setup.exe.txt SHA256 | findstr /v ":"
03f96f8328165bef8e2c19d9613e087fd0bf3694c2374ca1e2e03a68f2d7810b
~~~

[[findstr /v ":"]] شال السطرين اللي فيهم [[:]] وساب الـ hash لوحده.

**٤. «برنامج معلّق، اقفله»** الفهرس ← [[TASKLIST]] و [[TASKKILL]]. البرنامج المعلّق في التجربة [[ping -n 30]] شغال في الخلفية، والسكربت بيقفله بالـ PID بتاعه هو بس:

~~~batch c4.bat
@echo off
tasklist /fi "imagename eq PING.EXE" | find /i "PING.EXE" >nul && (echo another ping is running, not touching it& exit /b 1)
start "" /b ping -n 30 127.0.0.1 >nul
for /f "tokens=2 delims=," %%p in ('tasklist /fi "imagename eq PING.EXE" /fo csv /nh') do set "PID=%%~p"
tasklist /fi "pid eq %PID%" /fo csv /nh | find /c "PING.EXE"
taskkill /pid %PID% /f
tasklist /fi "pid eq %PID%" /nh
~~~

~~~text الناتج
1
SUCCESS: The process with PID 38276 has been terminated.
INFO: No tasks are running which match the specified criteria.
~~~

بالـ PID مش بـ [[/im PING.EXE]]: الاسم بيقفل كل نسخة من البرنامج، حتى اللي حد تاني مشغّلها.

**٥. «الجهاز اشتغل من إمتى؟»** الفهرس ← [[SYSTEMINFO]]:

~~~text الناتج
> systeminfo | find "System Boot Time"
System Boot Time:              12/22/2026, 6:40:41 PM
~~~

**٦. «لستة بملفات الفولدر وأحجامها وتواريخها لإكسل»: PowerShell.** CSV بأعمدة في batch معناه تبني كل سطر بإيدك وتعالج الفواصل والتنصيص في الأسامي. [[Export-Csv]] بيعمل ده صح:

~~~text الناتج
> powershell -NoProfile -Command "Get-ChildItem shared -Recurse -File | Select-Object Name,Length,LastWriteTime | Export-Csv files.csv -NoTypeInformation; Get-Content files.csv"
"Name","Length","LastWriteTime"
"a.bin","1500","12/23/2026 7:44:56 AM"
"b.bin","2500","12/23/2026 7:44:56 AM"
~~~

**٧. «رقم نسخة البرنامج من package.json»: PowerShell.** batch مالوش JSON:

~~~text الناتج
> powershell -NoProfile -Command "(Get-Content package.json -Raw | ConvertFrom-Json).version"
2.3.1
~~~

- المهام ١ لـ ٥: أمر CMD واحد لكل واحدة، وتتحط في [[menu.bat]] (مشروع الوحدة اللي فاتت) لو حد هيدوس عليها.
- المهام ٦ و ٧ متعلّم عليها PowerShell والسبب: أعمدة و JSON.
- **اللي عليك انت:** الأسئلة الحقيقية من زمايلك بدل الأمثلة دي، ونتيجة تشغيل كل واحدة على أجهزتكم.` },
      ],
      items: [
        {
          cmd: "help و /?",
          ref: [{ t: "Microsoft Learn: help", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/help" }, { t: "Microsoft Learn: cmd", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd" }],
          title: "فهرس أوامر CMD، والفرق بين الاتنين",
          desc: R`[[help]] لوحده بيطبع **فهرس كامل** بكل أوامر CMD الداخلية مع سطر وصف لكل واحد. على ويندوز 11 بيطلّع ٨٣ أمر. ودي أسرع طريقة تعرف CMD بيقدّم إيه أصلًا.

[[help dir]] بيطبع شرح أمر واحد. و [[dir /?]] بيطبع **نفس الكلام بالظبط** (جربنا الاتنين وقارنّا الناتج: متطابقين).

**والفرق المهم:** [[help]] بيعرف **أوامر CMD الداخلية بس**. لو جربت [[help ping]]، هيقولك:

[[This command is not supported by the help utility.  Try "ping /?".]]

لأن [[ping]] مش أمر من CMD، ده **برنامج** منفصل في [[C:\Windows\System32]]. والبرامج دي بتشرح نفسها بـ [[/?]].

**فالقاعدة:**
[[help]] لوحده = الفهرس (أوامر CMD بس).
[[help <أمر>]] أو [[<أمر> /?]] = شرح أمر داخلي.
[[<برنامج> /?]] = شرح برنامج خارجي، ودي الطريقة الوحيدة ليه.

ولو مش عارف الأمر داخلي ولا خارجي، [[where ping]] بيقولك: لو طلّع مسار ملف يبقى برنامج خارجي، ولو قال [[Could not find]] يبقى أمر داخلي.

> و [[/?]] مش [[--help]]. ويندوز بيستخدم الشرطة المايلة [[/]] للـ options، ولينكس بيستخدم [[-]]. بس برامج كتير حديثة على ويندوز (زي [[git]] و [[curl.exe]]) بتفهم [[--help]] كمان.`,
          example: R`help
help dir
dir /?
help ping
where ping`,
          try: R`شغّل [[help]] وعدّ كام أمر طلع بـ [[help | find /c " "]]. وبعدين جرّب [[help xcopy]] و [[xcopy /?]] وقارن.`,
          sol: R`~~~text الناتج (ويندوز 11، CMD)
C:\>help
For more information on a specific command, type HELP command-name
ASSOC          Displays or modifies file extension associations.
ATTRIB         Displays or changes file attributes.
BREAK          Sets or clears extended CTRL+C checking.
BCDEDIT        Sets properties in boot database to control boot loading.
CACLS          Displays or modifies access control lists (ACLs) of files.
CALL           Calls one batch program from another.
CD             Displays the name of or changes the current directory.
CHCP           Displays or sets the active code page number.
...
~~~

٨٣ أمر في الفهرس.

~~~text
C:\>help ping
This command is not supported by the help utility.  Try "ping /?".
~~~

**الرسالة نفسها بتقولك تعمل إيه.** و [[ping /?]]:

~~~text
Usage: ping [-t] [-a] [-n count] [-l size] [-f] [-i TTL] [-v TOS]
            [-r count] [-s count] [[-j host-list] | [-k host-list]]
            [-w timeout] [-R] [-S srcaddr] [-c compartment] [-p]
            [-4] [-6] target_name
~~~

ولاحظ إن [[ping]] بيستخدم **شرطة عادية** ([[-t]]) مش [[/t]]، لأنه برنامج قديم متكتب بأسلوب يونكس. فمتفترضش إن كل برامج ويندوز بتستخدم [[/]].

أما [[xcopy]] فـ [[help xcopy]] هيقول نفس رسالة «not supported» لأنه برنامج خارجي، و [[xcopy /?]] هو اللي بيشرحه.`,
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** ملف [[fruits.txt]] فيه [[banana 3]] و [[apple 10]] و [[cherry 2]]. من [[sort /?]] بس (الدرس مشرحش [[sort]])، رتّبه بالعكس.`, done: R`لقيت [[/R[EVERSE]                  Reverses the sort order; that is,]] و [[sort /r fruits.txt]] طبع [[cherry 2]] وبعدها [[banana 3]] وبعدها [[apple 10]].`, sol: R`~~~text الناتج
> sort /? | findstr /i /c:"/R[EVERSE]" /c:"Reverses"
  /R[EVERSE]                  Reverses the sort order; that is,
> sort /r fruits.txt
cherry 2
banana 3
apple 10
~~~

- السطر بيقول /R ووراها [EVERSE] بين أقواس مربعة: الجزء ده اختياري، فـ [[/r]] و [[/reverse]] الاتنين ينفعوا.
- [[sort]] بيرتّب السطر كله كنص من أول حرف: [[c]] ثم [[b]] ثم [[a]] بالعكس. الأرقام اللي في الآخر ملهاش دعوة (التمرين ٤ في الدرس اللي بعده بيرتّب من حرف معيّن).` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** ملفين: [[a.txt]] فيه [[Line one]] و [[line two]] و [[line three]]، و [[b.txt]] فيه [[line ONE]] و [[line two]] و [[line 3]]. من [[fc /?]] لاقي الخيار اللي بيتجاهل الكابيتال والسمول، واللي بيطبع أرقام السطور، وقارن الملفين بيهم.`, done: R`[[/C         Disregards the case of letters.]] و [[/N         Displays the line numbers on an ASCII comparison.]]. و [[fc /c /n a.txt b.txt]] طلّع الفرق في السطر ٣ بس ([[3:  line three]] قصاد [[3:  line 3]]) مع السطر ٢ كسياق، والسطر الأول مابانش لأن [[/c]] اعتبر [[one]] و [[ONE]] زي بعض، و [[%errorlevel%]] = [[1]] (فيه فرق).`, sol: R`~~~text الناتج
> fc /? | findstr /c:"/C " /c:"/N "
  /C         Disregards the case of letters.
  /N         Displays the line numbers on an ASCII comparison.
~~~

~~~batch fcrun.bat
@echo off
fc /c /n a.txt b.txt
echo errorlevel=%errorlevel%
~~~

~~~text الناتج
Comparing files a.txt and B.TXT
***** a.txt
    2:  line two
    3:  line three
***** B.TXT
    2:  line two
    3:  line 3
*****

errorlevel=1
~~~

- [[/c]] خلّى [[Line one]] و [[line ONE]] زي بعض، فمظهروش. الفرق الوحيد السطر ٣.
- [[fc]] بيطبع سطر قبل الفرق كسياق (السطر ٢)، و [[/n]] حط الأرقام.
- الكود 1 = فيه فرق، و 0 = مفيش (اتشاف في الدرس التالت).

**فخ ظهر في التجربة:** أول مرة سمّيت الملف [[fc.bat]]، واتعلّق ومخلصش. جوه [[fc.bat]] السطر [[fc /c /n ...]] شغّل [[fc.bat]] نفسه مش [[fc.exe]]: CMD بيدوّر في الفولدر الحالي **قبل** الـ PATH. اتأكدت بنسخة بتعدّ:

~~~text الناتج (fc.bat فيه set /a n+=1 و echo ووقف عند 3)
> fc.bat
fc.bat started, time 1
fc.bat started, time 2
fc.bat started, time 3
> where fc
C:\scratch\u16\trap\fc.bat
C:\Windows\System32\fc.exe
~~~

[[where]] بيقولك الترتيب اللي CMD هيدوّر بيه. القاعدة: متسمّيش سكربت باسم أمر، أو نادي الأداة بـ [[fc.exe]] صريح.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[help fc]] و [[help where]] و [[help sort]]: مين فيهم هيشتغل ومين هيقول «not supported»؟ (التلاتة برامج exe في System32.)`, done: R`[[help fc]] و [[help sort]] اشتغلوا لأنهم في الفهرس ([[Compares two files or sets of files...]] و [[SORT [/R] [/+n] ...]]) مع إنهم مش جوه cmd.exe، و [[help where]] قال [[This command is not supported by the help utility.  Try "where /?".]]. يعني [[help]] بيعرف لستة ثابتة مش «الداخلي بس» بالظبط، و [[/?]] هو اللي شغال مع الكل.`, sol: R`~~~text الناتج
> help fc
Compares two files or sets of files and displays the differences between
them
...
> help sort
SORT [/R] [/+n] [/M kilobytes] [/L locale] [/REC recordbytes]
  [[drive1:][path1]filename1] [/T [drive2:][path2]]
...
> help where & call echo errorlevel=%^errorlevel%
This command is not supported by the help utility.  Try "where /?".
errorlevel=0
~~~

- [[help fc]] و [[help sort]] اشتغلوا لأنهم في لستة [[help]]، مع إنهم [[fc.exe]] و [[sort.exe]] مش جوه [[cmd.exe]].
- [[where]] مش في اللستة، فـ [[help]] قال يجرّب [[/?]]. وكود [[help]] فضل 0 حتى في الرفض (التمرين ٤ في الدرس التالت).
- [[help]] بيعرف لستة ثابتة، و [[/?]] شغال مع الكل.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** عايز تعرف خيار [[-o]] في netstat: [[netstat /? | findstr /c:"  -o"]] مطبعش السطر لوحده: الـ help كله ظهر من غير فلترة. ليه؟ (جرّب [[netstat /? 2>nul | find /c /v ""]].)`, done: R`العدّ طلع [[0]]: [[netstat]] بيكتب الـ help على stderr مش stdout، فالـ pipe مبيوصلّوش حاجة. [[netstat /? 2>&1 | findstr /c:"  -o"]] طبع [[-o            Displays the owning process ID associated with each connection.]]. و [[ping /?]] بالعكس، بيكتب ٣٣ سطر على stdout.`, sol: R`~~~text الناتج
> netstat /? | findstr /c:"  -o"
(الـ help كله بيظهر على الشاشة، و findstr ملقاش حاجة: الكود 1)
> netstat /? 2>nul | find /c /v ""
0
> netstat /? 2>&1 | findstr /c:"  -o"
  -o            Displays the owning process ID associated with each connection.
> ping /? 2>nul | find /c /v ""
33
~~~

- [[netstat]] بيكتب الـ help على stderr. الـ pipe بيوصّل stdout بس، فـ [[findstr]] استلم ولا حاجة، والـ help راح على الشاشة مباشرة من غير فلترة. فالشكل اللي بتشوفه: الـ help كامل، و [[-o]] مش متعلّم عليه.
- [[2>nul]] رمى stderr، فالعدّ بقى 0. ده اللي بيكشف المشكلة.
- [[2>&1]] قبل [[|]] بيبعت stderr في نفس الماسورة، فـ [[findstr]] لقى السطر.
- [[ping /?]] بيكتب على stdout عادي (٣٣ سطر). مفيش قاعدة ثابتة، كل برنامج حسب اللي كتبه.` },
            { lvl: 'تحدي', t: R`**ابني:** [[cheats.bat]] بياخد أسامي أوامر ([[cheats.bat sort fc timeout]]) ويكتب لكل واحد عنوان وبعده [[/?]] بتاعه في [[cheats.txt]] (افتكر الـ [[2>&1]] عشان البرامج اللي زي netstat)، ولو مفيش arguments يطبع طريقة الاستخدام ويخرج بـ [[2]].`, done: R`[[cheats.txt]] فيه ٣ عناوين وتحت كل واحد الـ help كامل، و [[cheats.bat netstat]] كتب الـ help مش فاضي، و [[cheats.bat]] لوحده طبع سطر الاستخدام و [[%errorlevel%]] = [[2]].`, sol: R`~~~batch cheats.bat
@echo off
setlocal
if "%~1"=="" (echo usage: cheats CMD [CMD ...]   writes each command's /? into cheats.txt 1>&2& exit /b 2)
> cheats.txt echo cheat sheet, made %date%
:next
if "%~1"=="" goto done
>> cheats.txt echo.
>> cheats.txt echo ===== %~1 =====
%~1 /? >> cheats.txt 2>&1 <nul
shift
goto next
:done
echo wrote cheats.txt
~~~

~~~text الناتج
> cheats.bat sort fc timeout & findstr /n "=====" cheats.txt & find /c /v "" cheats.txt
wrote cheats.txt
3:===== sort =====
60:===== fc =====
88:===== timeout =====

---------- CHEATS.TXT: 111
> cheats.bat netstat & find /c /v "" cheats.txt & findstr /c:"  -o" cheats.txt
wrote cheats.txt

---------- CHEATS.TXT: 48
  -o            Displays the owning process ID associated with each connection.
> cheats.bat & call echo errorlevel=%^errorlevel%
usage: cheats CMD [CMD ...]   writes each command's /? into cheats.txt
errorlevel=2
~~~

- **[[%~1 /? >> cheats.txt 2>&1 <nul]]:** الـ help بالـ stdout والـ stderr في الملف، فـ [[netstat]] مطلعش فاضي (٤٨ سطر). و [[<nul]] عشان أي أمر بيسأل حاجة ميستناش.
- **[[shift]] و [[goto next]]:** لحد ما [[%~1]] يفضى، فبيقبل أي عدد أوامر.
- **[[> cheats.txt]] أول مرة و [[>>]] بعدها:** كل تشغيلة بتبدأ ملف جديد.
- **usage على stderr ([[1>&2]]) وكود 2.**` },
          ],
          deep: {
            why: R`ناس كتير فاكرة إن CMD «مفيهوش مساعدة». فيه فهرس كامل وشرح لكل أمر، وموجود من غير نت. المشكلة إن محدش بيقوله إن [[help]] لوحده بيطبع الفهرس.`,
            how: R`**CMD فيه نوعين من الأوامر:**

| النوع | فين | المساعدة |
|---|---|---|
| داخلي (internal) | جوه [[cmd.exe]] نفسه | [[help X]] أو [[X /?]] |
| خارجي (external) | ملف [[.exe]] في [[System32]] | [[X /?]] بس |

أمثلة داخلية: [[dir]] و [[cd]] و [[copy]] و [[del]] و [[set]] و [[echo]] و [[for]] و [[if]].
أمثلة خارجية: [[ping]] و [[ipconfig]] و [[tasklist]] و [[xcopy]] و [[robocopy]] و [[netstat]].

**تعرف النوع إزاي:**

~~~text
where dir    →  INFO: Could not find files for the given pattern(s).
where ping   →  C:\Windows\System32\PING.EXE
~~~

[[where]] بيدوّر على **ملفات** بس، فالأوامر الداخلية مبيلاقيهاش. وده في حد ذاته الإجابة.

**حيل مع المساعدة الطويلة:**

~~~text
dir /? | more
dir /? > help.txt
dir /? | find "/S"
~~~

[[more]] بيوقف كل شاشة، و [[>]] بيحفظ في ملف، و [[find]] بيدوّر على سطر معين (وهو **حساس لحالة الحروف** افتراضيًا؛ [[/i]] بتلغي ده).

**و [[/?]] ليه شكلين في برامج ويندوز:**

| الشكل | أمثلة |
|---|---|
| [[/?]] | أغلب أوامر ويندوز: [[dir /?]] و [[tasklist /?]] |
| [[-?]] أو [[--help]] | برامج منقولة من يونكس: [[curl.exe --help]] و [[git --help]] |

ولو واحد منهم مش شغال، جرّب التاني. وأسوأ حالة: الأمر يتنفّذ من غير options وانت مش قاصد — فجرّب على حاجة مش مهمة.`,
            when: "أول ما تحتاج أمر في CMD. و [[help]] لوحده مرة واحدة عشان تعرف الموجود أصلًا.",
            mistakes: R`تجرّب [[help ipconfig]] وتستنتج إن مفيش مساعدة. ده برنامج خارجي، جرّب [[ipconfig /?]].

وتكتب [[--help]] لأمر ويندوز، فيتنفّذ بشكل غريب أو يقول [[Invalid switch]].

وتنسى [[| more]] فالصفحة تعدّي قدامك.`
          },
          teach: R`## الفكرة

CMD مفيهوش [[man]]، بس فيه فهرس كامل وشرح لكل أمر. الدرس ده بيوريك إزاي توصلهم، والفرق بين نوعين الأوامر.

كل الناتج من تشغيل حقيقي على ويندوز 11.

---

## ١. [[help]] لوحده: الفهرس

~~~cmd
help
~~~

~~~text الناتج (أول ١٢ سطر من ٨٣)
For more information on a specific command, type HELP command-name
ASSOC          Displays or modifies file extension associations.
ATTRIB         Displays or changes file attributes.
BREAK          Sets or clears extended CTRL+C checking.
BCDEDIT        Sets properties in boot database to control boot loading.
CACLS          Displays or modifies access control lists (ACLs) of files.
CALL           Calls one batch program from another.
CD             Displays the name of or changes the current directory.
CHCP           Displays or sets the active code page number.
CHDIR          Displays the name of or changes the current directory.
CHKDSK         Checks a disk and displays a status report.
CHKNTFS        Displays or modifies the checking of disk at boot time.
~~~

### نقرا الناتج

- السطر الأول بيقولك الخطوة الجاية: [[HELP command-name]].
- كل سطر: **اسم الأمر** وبعده **سطر وصف**.
- ٨٣ أمر إجمالًا.

**ودي أهم حاجة في الدرس:** في دقيقة واحدة شفت كل اللي CMD بيقدمه. مش محتاج تدوّر في جوجل على «أوامر CMD».

### والصفحة بتعدّي بسرعة

~~~cmd
help | more
~~~

[[more]] بيوقف كل شاشة، ومسافة بتنزّل صفحة، و [[q]] بتخرج.

~~~cmd
help > commands.txt
~~~

أو احفظها في ملف واقراها براحتك.

---

## ٢. [[help dir]] و [[dir /?]]: نفس الحاجة

~~~cmd
dir /?
~~~

~~~text الناتج (أول ١٤ سطر، اتشغّل فعلًا)
Displays a list of files and subdirectories in a directory.

DIR [drive:][path][filename] [/A[[:]attributes]] [/B] [/C] [/D] [/L] [/N]
  [/O[[:]sortorder]] [/P] [/Q] [/R] [/S] [/T[[:]timefield]] [/W] [/X] [/4]

  [drive:][path][filename]
              Specifies drive, directory, and/or files to list.

  /A          Displays files with specified attributes.
  attributes   D  Directories                R  Read-only files
               H  Hidden files               A  Files ready for archiving
               S  System files               I  Not content indexed files
               L  Reparse Points             O  Offline files
               -  Prefix meaning not
~~~

قارنّا ناتج [[help dir]] بناتج [[dir /?]] حرف بحرف: **متطابقين**.

فاستخدم اللي يريّحك. [[X /?]] أقصر، و [[help X]] بيشتغل حتى لو نسيت إن الأمر اسمه إيه بالظبط (الفهرس قدامك).

---

## ٣. الفخ: [[help ping]]

~~~cmd
help ping
~~~

~~~text الناتج (اتشغّل فعلًا)
This command is not supported by the help utility.  Try "ping /?".
~~~

### ليه؟

CMD فيه **نوعين** من الأوامر:

| النوع | ده إيه | مثال |
|---|---|---|
| **داخلي** | جوه [[cmd.exe]] نفسه، مفيش ملف ليه | [[dir]] و [[cd]] و [[copy]] و [[set]] |
| **خارجي** | ملف [[.exe]] في [[C:\Windows\System32]] | [[ping]] و [[ipconfig]] و [[tasklist]] |

و [[help]] بيعرف **الداخلية بس**، لأنه بيقرا من نصوص مخزّنة جوه ويندوز للأوامر دي.

البرامج الخارجية بتشرح نفسها، وده بيحصل بـ [[/?]].

### الرسالة نفسها بتقولك الحل

[[Try "ping /?"]]. اقرا رسايل الخطأ، هي غالبًا فيها الخطوة الجاية.

---

## ٤. [[ping /?]]: شكل تاني من الـ syntax

~~~cmd
ping /?
~~~

~~~text الناتج (أول ٥ سطور، اتشغّل فعلًا)
Usage: ping [-t] [-a] [-n count] [-l size] [-f] [-i TTL] [-v TOS]
            [-r count] [-s count] [[-j host-list] | [-k host-list]]
            [-w timeout] [-R] [-S srcaddr] [-c compartment] [-p]
            [-4] [-6] target_name
~~~

### لاحظ حاجة مهمة

[[ping]] بيستخدم **شرطة عادية** ([[-t]] و [[-n]]) مش شرطة مايلة ([[/t]]).

**ليه؟** [[ping]] برنامج قديم جدًا متكتب بأسلوب يونكس، فورث شكل الـ options بتاعه. بينما أوامر CMD نفسها بتستخدم [[/]].

**القاعدة:** متفترضش. اقرا سطر الـ Usage، هو بيقولك الشكل.

---

## ٥. داخلي ولا خارجي؟ اسأل [[where]]

~~~cmd
where ping
~~~

~~~text الناتج (اتشغّل فعلًا)
C:\Windows\System32\PING.EXE
~~~

~~~cmd
where dir
~~~

~~~text الناتج (اتشغّل فعلًا)
INFO: Could not find files for the given pattern(s).
~~~

| الناتج | يعني | المساعدة |
|---|---|---|
| مسار ملف | **خارجي** | [[/?]] |
| [[Could not find]] | **داخلي** | [[help X]] أو [[X /?]] |

[[where]] بيدوّر على **ملفات** في الـ [[PATH]]. والأوامر الداخلية ملهاش ملفات، فمش بيلاقيها — وده في حد ذاته الإجابة.

### و [[where]] بيقبل نجمة

~~~cmd
where *.exe
~~~

~~~text الناتج (أول ٣ سطور)
C:\Users\...\pwsh.exe
C:\Windows\System32\agentactivationruntimestarter.exe
C:\Windows\System32\AggregatorHost.exe
~~~

كل البرامج اللي ويندوز يقدر يلاقيها من غير مسار كامل.

---

## ٦. تدوّر جوه المساعدة

المساعدة ممكن تبقى ٨٠ سطر. متقراهاش كلها:

~~~cmd
dir /? | find "/S"
~~~

~~~text الناتج (اتشغّل فعلًا)
  [/O[[:]sortorder]] [/P] [/Q] [/R] [/S] [/T[[:]timefield]] [/W] [/X] [/4]
  /S          Displays files in specified directory and all subdirectories.
~~~

| الحتة | معناها |
|---|---|
| [[\|]] | وجّه الناتج |
| [[find "/S"]] | اطبع السطور اللي فيها النص ده |

**و [[find]] حساس لحالة الحروف افتراضيًا.** عشان يتجاهلها:

~~~cmd
dir /? | find /i "subdirect"
~~~

> في PowerShell البديل [[Select-String]]، وهو مش حساس افتراضيًا.

---

## ٧. [[/?]] ولا [[--help]]؟

| الشكل | البرامج |
|---|---|
| [[/?]] | أوامر ويندوز الأصلية: [[dir]] و [[tasklist]] و [[sc]] |
| [[-?]] | بعض البرامج القديمة |
| [[--help]] | المنقولة من يونكس: [[git]] و [[curl.exe]] و [[node]] |

ولو واحد مش شغال جرّب التاني. **بس خد بالك:** لو كتبت [[--help]] لبرنامج مش فاهمها، ممكن يعتبرها اسم ملف أو ينفّذ حاجة مش قاصدها. فجرّب على فولدر تجربة.

---

## الخلاصة

- [[help]] لوحده = فهرس بـ ٨٣ أمر مع وصف لكل واحد. شوفه مرة.
- [[help X]] و [[X /?]] نفس الناتج بالظبط للأوامر الداخلية.
- [[help]] بيعرف **الداخلية بس**؛ البرامج الخارجية بـ [[/?]].
- [[where X]] بيفرق بينهم: مسار = خارجي، [[Could not find]] = داخلي.
- [[ping]] بيستخدم [[-t]] مش [[/t]]: اقرا سطر الـ Usage متفترضش.
- [[| more]] للصفحات، و [[| find /i "كلمة"]] للبحث جوه المساعدة.`,
          lines: [
            R`الفهرس الكامل: ٨٣ أمر داخلي مع وصف سطر لكل واحد`,
            R`شرح أمر داخلي واحد`,
            R`نفس الناتج بالظبط، وده الشكل الأشهر`,
            R`بيفشل لأن ping برنامج خارجي، والرسالة بتقولك تعمل إيه`,
            R`بيفرق بين الداخلي والخارجي: مسار يعني برنامج، ومفيش يعني أمر جوه CMD`
          ]
        },

        {
          cmd: "سطر الاستخدام في CMD",
          ref: [{ t: "Microsoft Learn: Command-line syntax key", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/command-line-syntax-key" }, { t: "Microsoft Learn: help", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/help" }],
          title: "الأقواس والشرطة المايلة والنقطتين",
          desc: R`سطر الـ [[Usage]] في ويندوز بيستخدم نفس فكرة لينكس بس بعلامات مختلفة شوية. وأغرب واحدة فيهم موجودة في [[dir /?]]:

~~~text
DIR [drive:][path][filename] [/A[[:]attributes]] [/B] ...
~~~

**العلامات:**
[[[ ]]] اختياري، زي لينكس.
[[[drive:][path][filename]]] تلات أقواس متلاصقة = تلات حاجات اختيارية ممكن تكتبهم ورا بعض من غير مسافة: [[C:\Users\me\*.txt]].
[[[/A[[:]attributes]]]] الأقواس المتداخلة معناها: [[/A]] اختيارية، ولو كتبتها ممكن تضيف [[:]] وقيم، والنقطتين نفسها اختيارية. يعني [[/A]] و [[/AD]] و [[/A:D]] كلهم صح.
[[|]] أو، زي لينكس: [[[[-j host-list] | [-k host-list]]]].
**الكلام من غير أقواس = إجباري**: [[target_name]] في [[ping]].

**وفرق مهم عن لينكس:** في ويندوز الـ options بتتلزق بقيمتها من غير مسافة كتير: [[dir /O:N]] و [[tasklist /FI "STATUS eq RUNNING"]]. بينما لينكس بيفصل: [[ls --sort=name]].

وأغلب أوامر ويندوز **مش حساسة لحالة الحروف** في الـ options: [[dir /s]] و [[dir /S]] نفس الحاجة. بس ده **مش** قاعدة عامة: [[robocopy]] و [[tasklist]] بيفرّقوا في بعض القيم.`,
          example: R`dir /?
ping /?
where /?
dir /O:N /B
tasklist /FI "STATUS eq RUNNING"`,
          try: R`من [[dir /?]]، اعرف إزاي تعرض الملفات المخفية بس. وبعدين من [[where /?]]، اعرف إزاي تدوّر في فولدر معين وكل اللي جواه.`,
          sol: R`**الملفات المخفية:** من سطر [[/A]] في المساعدة:

~~~text
  /A          Displays files with specified attributes.
  attributes   D  Directories                R  Read-only files
               H  Hidden files               A  Files ready for archiving
~~~

يعني [[dir /A:H]] (أو [[dir /AH]]، النقطتين اختيارية زي ما السطر بيقول).

**البحث في فولدر:** [[where /?]] بيقول:

~~~text الناتج (ويندوز 11)
WHERE [/R dir] [/Q] [/F] [/T] pattern...

Description:
    Displays the location of files that match the search pattern.
    By default, the search is done along the current directory and
    in the paths specified by the PATH environment variable.
~~~

يعني [[where /R C:\Users\me *.log]].

| الحتة | معناها |
|---|---|
| [[[/R dir]]] | اختيارية، وبتاخد اسم فولدر |
| [[pattern...]] | **إجباري** (مفيش أقواس)، وممكن أكتر من واحد |

ولاحظ إن [[pattern...]] من غير أقواس، يعني [[where]] لوحده هيفشل.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** سطر الاستخدام في [[timeout /?]] هو [[TIMEOUT [/T] timeout [/NOBREAK]]]. هل [[timeout 3]] من غير [[/t]] صح؟ جاوب من السطر، وبعدين جرّب.`, done: R`صح: [[[/T]]] جوه أقواس يعني اختياري، و [[timeout]] من غير أقواس هو الرقم الإجباري. سكربت فيه [[echo %time%]] قبل وبعد [[timeout 3 >nul]] طبع فرق حوالي ٣ ثواني وكود [[0]]. وبالعكس [[timeout abc]] طلّع [[ERROR: Invalid value for timeout (/T) specified. Valid range is -1 to 99999.]]: الرقم إجباري وبيتفحص.`, sol: R`~~~text الناتج
> timeout /? | findstr /c:"TIMEOUT [/T]"
TIMEOUT [/T] timeout [/NOBREAK]
~~~

- /T جوه أقواس مربعة = اختياري. [[timeout]] من غير أقواس = الرقم، إجباري. و /NOBREAK جوه أقواس = اختياري.
- يعني [[timeout 3]] صح.

~~~batch to3b.bat
@echo off
echo before: %time%
ping -n 1 127.0.0.1 >nul
timeout 3 >nul
call echo after:  %%time%% errorlevel=%%errorlevel%%
~~~

~~~text الناتج (اتشغّل في نافذة كونسول جديدة، لأن timeout بيرفض أي input متوجّه)
before:  7:41:54.64
after:   7:41:57.17 errorlevel=0
~~~

~~~text الناتج
> timeout abc & call echo errorlevel=%^errorlevel%
ERROR: Invalid value for timeout (/T) specified. Valid range is -1 to 99999.
errorlevel=1
~~~

- الفرق ٢.٥ ثانية مش ٣: [[timeout]] بيعدّ ثواني الساعة (بينزل رقم كل ما الثانية تتغيّر)، فأول ثانية ممكن تبقى ناقصة. ده كفاية لانتظار، مش لقياس.
- الرقم إجباري **وبيتفحص**: [[abc]] اترفض بكود 1.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[tasklist /FI STATUS eq RUNNING]] و [[dir /O: N]]. شغّل الاتنين واقرا الرسايل، وبعدين صلّحهم من سطر الاستخدام.`, done: R`الأول طلّع [[ERROR: Invalid argument/option - 'eq'.]] لأن الفلتر لازم يبقى قيمة واحدة بين تنصيص ([[/FI "STATUS eq RUNNING"]]). والتاني طلّع [[File Not Found]] وكود [[1]] لأن المسافة فصلت [[N]] وبقت اسم ملف؛ [[/O:N]] لازقة اشتغلت.`, sol: R`~~~text الناتج
> tasklist /FI STATUS eq RUNNING & call echo errorlevel=%^errorlevel%
ERROR: Invalid argument/option - 'eq'.
Type "TASKLIST /?" for usage.
errorlevel=1
> dir /O: N & call echo errorlevel=%^errorlevel%
 Volume in drive C has no label.
 Volume Serial Number is 1A2B-3C4D

 Directory of C:\scratch\u16

File Not Found
errorlevel=1
~~~

~~~text الناتج: بعد التصليح
> tasklist /FI "STATUS eq RUNNING" /FI "IMAGENAME eq cmd.exe" | find /c "cmd.exe"
1
> dir /O:N /B *.txt
a.txt
b.txt
cheats.txt
fruits.txt
~~~

- **[[/FI filter]]:** في سطر الاستخدام [[filter]] كلمة واحدة، فـ [["STATUS eq RUNNING"]] لازم بين تنصيص. من غيره [[tasklist]] استلم [[STATUS]] فلتر و [[eq]] خيار غريب.
- **سطر [[dir /?]] بيقول:** /O وبعدها [:] اختيارية وبعدها sortorder لازقين، من غير مسافة. الترتيب لازق في [[/O]] (بـ [[:]] أو من غيرها). المسافة خلّت [[N]] اسم ملف بيدوّر عليه، ومفيش ملف اسمه N.
- (الـ [[find /c]] طلع 1 لأن النافذة اللي اتجرّب فيها كانت واحدة بس من cmd.exe ماشية.)` },
            { lvl: 'تطبيق', t: R`**اشرحها:** [[[/A[[:]attributes]]]] في [[dir /?]]: اكتب لزميل في ٣ سطور ليه [[dir /A:D]] و [[dir /AD]] الاتنين صح، وإيه اللي ممكن يتكتب بعد [[/A]] من الـ help.`, done: R`الشرح فيه إن [[/A]] اختيارية، وجواها [[:]] اختيارية لوحدها، وبعدها الحروف ([[D]] و [[H]] و [[S]] و [[R]] و [[A]] و [[-]] للنفي من سطور الـ help). وجرّبت [[dir /A:D /B]] و [[dir /AD /B]] والاتنين طلّعوا نفس اللستة من غير error.`, sol: R`~~~text الناتج
> dir /? | findstr /c:"[/A[[:]attributes]]" /c:"  D  Directories" /c:"  H  Hidden" /c:"Prefix meaning not"
DIR [drive:][path][filename] [/A[[:]attributes]] [/B] [/C] [/D] [/L] [/N]
  attributes   D  Directories                R  Read-only files
               H  Hidden files               A  Files ready for archiving
               -  Prefix meaning not
> dir /A:D /B
d1
d2
> dir /AD /B
d1
d2
~~~

الشرح لزميل في ٣ سطور:

1. الجزء كله اللي بيبدأ بـ /A بين أقواس مربعة، يعني [[/A]] نفسها اختيارية.
2. جواها [:] في أقواس تانية، يعني الـ [[:]] اختيارية لوحدها، فـ [[/A:D]] و [[/AD]] نفس الشيء.
3. بعدها [[attributes]]: حرف أو أكتر من الجدول ([[D]] فولدرات، [[H]] مخفي، [[S]] سيستم، [[R]] read-only، [[A]] archive)، و [[-]] قبل الحرف = «مش»، فـ [[/A-D]] = الملفات بس.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من سطر الاستخدام بتاع [[sort /?]] ([[SORT [/R] [/+n] [/M kilobytes] [/L locale] [/REC recordbytes]]]) لوحده: إيه اللي إجباري في [[sort]]؟ وإزاي ترتّب [[fruits.txt]] من الحرف التامن؟`, done: R`مفيش حاجة إجبارية في السطر ده (كله بين أقواس)، فـ [[sort]] لوحده بيقرا من الكيبورد أو من pipe. و [[sort /+8 fruits.txt]] طبع [[apple 10]] و [[cherry 2]] و [[banana 3]] لأنه رتّب على الحرف التامن ([[0]] و [[2]] و [[3]]) مش على الكلمة.`, sol: R`~~~text الناتج
> sort /? | findstr /c:"SORT [/R]"
SORT [/R] [/+n] [/M kilobytes] [/L locale] [/REC recordbytes]
> sort /+8 fruits.txt
apple 10
cherry 2
banana 3
~~~

- كل حاجة في السطر ده بين أقواس، فمفيش إجباري. [[sort]] لوحده بيقرا من الكيبورد أو من pipe (السطور اللي بعدها في الـ help فيها اسم الملف، اختياري برضه).
- [[/+8]]: الترتيب من الحرف التامن. في [[apple 10]] الحرف التامن [[0]]، وفي [[cherry 2]] هو [[2]]، وفي [[banana 3]] هو [[3]]. فالترتيب [[0]] ثم [[2]] ثم [[3]].
- لاحظ إن ده **مش** ترتيب بالرقم: [[10]] جه قبل [[2]] لأنه شاف حرف واحد بس.` },
          ],
          deep: {
            why: R`أوامر ويندوز ليها عادات مختلفة عن لينكس: الشرطة المايلة، والنقطتين، والالتصاق من غير مسافة. ولو قريت السطر غلط، الأمر هيتنفّذ بشكل مختلف تمامًا عن اللي قصدته.`,
            how: R`**جدول العلامات:**

| العلامة | معناها | مثال |
|---|---|---|
| [[[x]]] | اختياري | [[[/S]]] |
| [[x]] | إجباري | [[target_name]] |
| [[x...]] | ممكن يتكرر | [[pattern...]] |
| [[a \| b]] | أو | [[ [-j list] \| [-k list] ]] |
| [[[a][b][c]]] | تلاتة اختيارية ملزوقين | [[[drive:][path][filename]]] |
| نقطتين جوه أقواس | النقطتين نفسها اختيارية | [[dir /A:H]] زي [[dir /AH]] |

**شكل الـ options:**

| الشكل | مثال |
|---|---|
| [[/X]] | [[dir /S]]: switch لوحده من غير قيمة |
| [[/X:value]] | [[dir /O:N]]: القيمة بعد نقطتين من غير مسافة |
| [[/Xvalue]] | [[dir /AD]]: القيمة لازقة في الـ switch على طول |
| [[/X value]] | [[where /R C:\ *.log]]: القيمة بعد مسافة |
| [[-x]] (يونكس) | [[ping -n 4]]: شرطة بدل [[/]]، زي أوامر لينكس |

**حالة الحروف:**

- أغلب أوامر ويندوز بتتجاهلها في الـ options: [[dir /s]] = [[dir /S]].
- **بس مش كلها.** [[robocopy]] و بعض فلاتر [[tasklist]] بيفرّقوا.
- والمسارات نفسها في ويندوز مش حساسة: [[C:\Windows]] = [[c:\windows]].

**لو الأمر مش بيتصرف زي ما توقعت:**

~~~cmd
dir /? | find /i "sort"
~~~

ارجع للمساعدة ودوّر على الحتة. غالبًا فيه تفصيلة في السطر.

**والفرق الأكبر عن لينكس:** أوامر ويندوز بترجّع **نصوص** زي لينكس بالظبط، فاللي عايز يفلتر بيستخدم [[find]] و [[findstr]] و [[for /f]]. وده شغل متعب مقارنة بـ PowerShell اللي بيرجّع objects — ودي أهم سبب تسيب CMD في أي حاجة أعقد من أمر واحد.`,
            when: "أول ما تشوف أمر ويندوز جديد. وبالذات قبل ما تحطه في ملف [[.bat]].",
            mistakes: R`تحط مسافة في مكان غلط: [[dir /O :N]] مش شغالة.

وتفتكر إن [[/]] هي الشكل الوحيد. [[ping]] و [[curl.exe]] بيستخدموا [[-]].

وتكتب [[where]] من غير pattern وتستغرب الـ error. السطر كان بيقول إنه إجباري.`
          },
          teach: R`## الفكرة

نفس فكرة الـ SYNOPSIS في لينكس، بس بعلامات ويندوز. والعلامة الغريبة اللي بتلخبط الكل موجودة في [[dir /?]].

كل الناتج من تشغيل حقيقي على ويندوز 11.

---

## ١. سطر [[dir]]

~~~cmd
dir /?
~~~

~~~text الناتج (السطر الأهم، اتشغّل فعلًا)
DIR [drive:][path][filename] [/A[[:]attributes]] [/B] [/C] [/D] [/L] [/N]
  [/O[[:]sortorder]] [/P] [/Q] [/R] [/S] [/T[[:]timefield]] [/W] [/X] [/4]
~~~

### [[[drive:][path][filename]]]: تلات أقواس متلاصقة

~~~text
[drive:] [path] [filename]
   │       │        └── اسم الملف أو نمط، اختياري
   │       └─────────── المسار، اختياري
   └─────────────────── حرف القرص، اختياري
~~~

التلاتة **ملزوقين من غير مسافة** في السطر، وده مقصود: يعني تكتبهم ملزوقين فعلًا.

~~~cmd
dir
dir C:\
dir C:\Users\
dir C:\Users\*.txt
dir *.txt
~~~

كلهم صح، وكل واحد بياخد جزء مختلف.

### [[[/A[[:]attributes]]]]: الأقواس المتداخلة

دي أغرب واحدة. نفكها من بره لجوه:

~~~text
[ /A [ [:] attributes ] ]
│  │   │       │
│  │   │       └── القيم: D للفولدرات، H للمخفي...
│  │   └────────── النقطتين **نفسها** اختيارية
│  └────────────── الـ option
└───────────────── الحتة كلها اختيارية
~~~

يعني **التلاتة دول صح**:

~~~cmd
dir /A
dir /A:H
dir /AH
~~~

| الشكل | معناه |
|---|---|
| [[/A]] | اعرض كل الملفات بكل الصفات |
| [[/A:H]] | المخفية بس (بالنقطتين) |
| [[/AH]] | المخفية بس (من غير نقطتين) |

**ودي القاعدة في أوامر ويندوز كتير:** النقطتين تجميلية.

---

## ٢. [[|]] في [[ping]]

~~~cmd
ping /?
~~~

~~~text الناتج (أول ٥ سطور، اتشغّل فعلًا)
Usage: ping [-t] [-a] [-n count] [-l size] [-f] [-i TTL] [-v TOS]
            [-r count] [-s count] [[-j host-list] | [-k host-list]]
            [-w timeout] [-R] [-S srcaddr] [-c compartment] [-p]
            [-4] [-6] target_name
~~~

### [[[[-j host-list] | [-k host-list]]]]

~~~text
[ [-j host-list] | [-k host-list] ]
│       │         │       │
│       │         │       └── الشكل التاني
│       │         └────────── أو
│       └──────────────────── الشكل الأول
└──────────────────────────── الحتة كلها اختيارية
~~~

يعني: ممكن تسيبهم، وممكن تكتب [[-j]]، وممكن [[-k]]. **بس مش الاتنين.**

### و [[target_name]] من غير أقواس

يعني **إجباري**. [[ping]] لوحده مش هيشتغل، لازم تديله عنوان.

### و [[-t]] مش [[/t]]

[[ping]] برنامج قديم بأسلوب يونكس. **اقرا السطر، متفترضش.**

---

## ٣. [[where /?]]

~~~cmd
where /?
~~~

~~~text الناتج (اتشغّل فعلًا)
WHERE [/R dir] [/Q] [/F] [/T] pattern...

Description:
    Displays the location of files that match the search pattern.
    By default, the search is done along the current directory and
    in the paths specified by the PATH environment variable.
~~~

| الحتة | معناها |
|---|---|
| [[[/R dir]]] | اختيارية، وبتاخد قيمة **بمسافة** بعدها |
| [[[/Q]]] [[[/F]]] [[[/T]]] | switches، مش بتاخد قيمة |
| [[pattern...]] | **إجباري**، وممكن أكتر من واحد |

فـ [[where /R C:\Users\me *.log]] شغالة، و [[where]] لوحده هيفشل.

---

## ٤. شكل الـ options في ويندوز

| الشكل | مثال | ملاحظة |
|---|---|---|
| [[/X]] | [[dir /S]] | switch بسيط |
| [[/X:value]] | [[dir /O:N]] | بنقطتين، **من غير مسافة** |
| [[/Xvalue]] | [[dir /AD]] | ملزوق |
| [[/X value]] | [[where /R C:\ *.log]] | بمسافة |
| [[-x]] | [[ping -n 4]] | أسلوب يونكس |

**مفيش قاعدة واحدة.** المساعدة هي المرجع.

### جرّب

~~~cmd
dir /O:N /B
~~~

| الحتة | معناها |
|---|---|
| [[/O:N]] | رتّب بالاسم (N = Name) |
| [[/B]] | عرض مختصر: أسامي بس |

~~~cmd
tasklist /FI "STATUS eq RUNNING"
~~~

| الحتة | معناها |
|---|---|
| [[/FI]] | فلتر: اعرض بس اللي بيطابق الشرط اللي بعده |
| [["STATUS eq RUNNING"]] | الشرط بين علامات تنصيص لأن فيه مسافات |

---

## ٥. حالة الحروف

~~~cmd
dir /s
dir /S
~~~

الاتنين نفس الحاجة. أغلب أوامر ويندوز بتتجاهل حالة الحروف في الـ options.

**بس مش كلها:**

| الأمر | حساس؟ |
|---|---|
| [[dir]] و [[copy]] و [[del]] | لأ: [[/S]] و [[/s]] نفس الحاجة |
| [[robocopy]] | في بعض الـ flags أيوه |
| [[tasklist /FI]] | قيمة الفلتر لازم بحروف كبيرة ([[eq]] صغيرة والباقي كبير) |
| [[find]] | **حساس** في النص اللي بتدوّر عليه، إلا بـ [[/i]] |

---

## ٦. الفرق الكبير عن PowerShell

أوامر CMD بترجّع **نص**. فعشان تفلتر، محتاج [[find]] أو [[findstr]] أو [[for /f]]:

~~~cmd
tasklist | find "chrome"
~~~

وعشان تاخد عمود معين، محتاج [[for /f "tokens=2"]] وتعد الأعمدة بإيدك.

في PowerShell:

~~~powershell
Get-Process chrome | Select-Object Id, WorkingSet
~~~

**ودي أهم سبب تسيب CMD** في أي حاجة أعقد من أمر واحد. CMD ممتاز لأمر سريع ولملفات [[.bat]] بسيطة؛ وبعد كده PowerShell.

---

## الخلاصة

| العلامة | معناها |
|---|---|
| [[[x]]] | اختياري: تكتبه أو تسيبه |
| [[x]] من غير أقواس | إجباري: الأمر مش هيشتغل من غيره |
| [[x...]] | ممكن يتكرر: تكتب أكتر من واحد ورا بعض |
| [[a \| b]] | أو |
| [[[a][b][c]]] | تلات حتت كل واحدة اختيارية، وبيتكتبوا لازقين في بعض |
| نقطتين جوه أقواس | النقطتين نفسها اختيارية |

- [[dir /A]] و [[dir /A:H]] و [[dir /AH]] كلهم صح، والسطر هو اللي بيقول كده.
- شكل الـ options مش موحّد: [[/S]] و [[/O:N]] و [[/AD]] و [[/R dir]] و [[-n]].
- أغلب الأوامر مش حساسة لحالة الحروف، بس [[find]] و [[robocopy]] استثناءات.
- CMD بيرجّع نص، فالفلترة متعبة. في أي حاجة مركّبة، روح PowerShell.`,
          lines: [
            R`سطر الاستخدام بتاع dir: فيه الأقواس المتلاصقة والمتداخلة`,
            R`سطر ping: فيه | للاختيار، و target_name إجباري، وشرطة يونكس`,
            R`سطر where: /R بتاخد قيمة بمسافة، والـ pattern إجباري`,
            R`option بقيمة بعد نقطتين، وتاني switch من غير قيمة`,
            R`فلتر بين علامات تنصيص لأن فيه مسافات`
          ]
        },

        {
          cmd: "الطريقة: من مهمة لأمر في CMD",
          ref: [{ t: "Microsoft Learn: Windows commands", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands" }, { t: "Microsoft Learn: help", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/help" }],
          title: "الدورة، وامتى تسيب CMD",
          desc: R`الدورة في CMD أقصر من لينكس و PowerShell، لأن أدوات الاكتشاف أقل:

**١ — شوف الفهرس:** [[help | find /i "كلمة"]] بيدوّر في أوصاف الـ ٨٣ أمر الداخلي. ودي أقرب حاجة لـ [[man -k]].
**٢ — اقرا الشرح:** [[X /?]] (أو [[help X]]).
**٣ — جرّب في فولدر تجربة.**
**٤ — اتأكد:** [[echo %errorlevel%]]، وصفر معناه نجح.

والخطوة اللي مش موجودة: **مفيش بحث في البرامج الخارجية**. لو الأمر مش من الـ ٨٣، [[help]] مش هيساعدك تلاقيه. ساعتها:
[[where *.exe]] بيعرض كل البرامج الموجودة في الـ [[PATH]].
أو تستخدم PowerShell: [[Get-Command *word*]].

**و [[%errorlevel%]] فيه فخ:** في سطر واحد فيه [[&]]، القيمة بتتحسب **قبل** ما الأمر يشتغل. عشان تشوفها في سطر واحد لازم [[cmd /v:on]] و [[!errorlevel!]] (التفاصيل في درس «%errorlevel% و !errorlevel!»).

**وامتى تسيب CMD؟** لما تحتاج تفلتر، أو تاخد عمود من ناتج، أو تتعامل مع JSON، أو تعمل حاجة على عشر ملفات بشرط. CMD بيرجّع نص، و PowerShell بيرجّع objects. ومفيش عيب في إنك تكتب [[powershell -NoProfile -Command "..."]] من جوه ملف [[.bat]].`,
          example: R`help | find /i "attrib"
attrib /?
dir C:\nope >nul 2>&1
echo %errorlevel%
where *.exe | find /c /v ""`,
          try: R`دوّر في الفهرس على أمر بيتعامل مع «disk» بـ [[help | find /i "disk"]]. وبعدين اقرا [[/?]] بتاع أول واحد.`,
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** المهمة «اطلع الـ SHA256 بتاع ملف عشان أقارنه باللي على موقع التحميل». ابدأ بـ [[help | find /i "hash"]]، ولو مطلعش حاجة كمّل بالدورة لحد ما تلاقي الأمر وتطلّع الـ hash لملف [[report.txt]] فيه كلمة [[hello]].`, done: R`الفهرس مطلعش ولا سطر (كود [[1]]) لأن الأداة مش من أوامر CMD. [[where certutil]] لقاه في [[C:\Windows\System32\certutil.exe]]، و [[certutil -hashfile report.txt SHA256]] طبع [[SHA256 hash of report.txt:]] وتحته الـ hash و [[CertUtil: -hashfile command completed successfully.]] وكود [[0]].`, sol: R`~~~text الناتج
> help | find /i "hash" & call echo errorlevel=%^errorlevel%
errorlevel=1
> where certutil
C:\Windows\System32\certutil.exe
> certutil -hashfile report.txt SHA256 & call echo errorlevel=%^errorlevel%
SHA256 hash of report.txt:
2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
CertUtil: -hashfile command completed successfully.
errorlevel=0
~~~

- الفهرس مفيهوش ولا سطر: [[certutil]] برنامج في System32 مش من أوامر CMD.
- الدورة كمّلت بالبحث في الـ [[/?]] بتاع الأدوات المعروفة (مشروع [[howto.bat]] تحت بيعمل كده لوحده): [[certutil /?]] فيه [[-hashfile -- Generate and display cryptographic hash over a file]].
- الـ hash ده لملف فيه [[hello]] من غير سطر جديد. للتأكيد، PowerShell طلّع نفس الرقم بحروف كابيتال:

~~~text الناتج
> powershell -NoProfile -Command "(Get-FileHash report.txt -Algorithm SHA256).Hash"
2CF24DBA5FB0A30E26E83B2AC5B9E29E1B161E5C1FA7425E73043362938B9824
~~~

لو بتقارن بـ hash من موقع، قارن من غير ما يفرق الكابيتال (زي [[if /i]]).` },
            { lvl: 'تطبيق', t: R`**ابني:** [[howto.bat]] بياخد كلمة، ويدوّر بيها في [[help]]، ولو ملقاش حاجة يدوّر في البرامج بـ [[where "*كلمة*.exe"]]، ولو ملقاش برضه يقول كده. ومن غير كلمة يطبع طريقة الاستخدام ويخرج بـ [[2]].`, done: R`[[howto disk]] طبع ٨ سطور من الفهرس منهم [[CHKDSK]] و [[DISKPART]] و [[VOL]]. و [[howto cert]] قال إنها مش في الفهرس وطلّع [[certutil.exe]] و [[certreq.exe]] وغيرهم (ومعاهم [[TRACERT.EXE]] لأن فيه «cert» جوه الاسم: البحث بالاسم مش بالمعنى). و [[howto zzzq]] قال [[nothing found]]، ومن غير كلمة كود [[2]].`, sol: R`~~~batch howto.bat
@echo off
setlocal
if "%~1"=="" (echo usage: howto WORD   searches help, then programs on PATH 1>&2& exit /b 2)
echo --- CMD commands (help) with "%~1":
help | find /i "%~1" && goto programs
echo (none in the help list)
:programs
echo --- programs on PATH with "%~1" in the name:
where "*%~1*.exe" 2>nul && exit /b 0
echo nothing found for "%~1"
exit /b 1
~~~

~~~text الناتج
> howto disk
--- CMD commands (help) with "disk":
CHKDSK         Checks a disk and displays a status report.
CHKNTFS        Displays or modifies the checking of disk at boot time.
DISKPART       Displays or configures Disk Partition properties.
FORMAT         Formats a disk for use with Windows.
LABEL          Creates, changes, or deletes the volume label of a disk.
RECOVER        Recovers readable information from a bad or defective disk.
               correctly to a disk.
VOL            Displays a disk volume label and serial number.
--- programs on PATH with "disk" in the name:
C:\Windows\System32\diskpart.exe
C:\Windows\System32\diskperf.exe
C:\Windows\System32\diskraid.exe
C:\Windows\System32\DiskSnapshot.exe
C:\Windows\System32\diskusage.exe
> howto cert
--- CMD commands (help) with "cert":
(none in the help list)
--- programs on PATH with "cert" in the name:
C:\Windows\System32\appidcertstorecheck.exe
C:\Windows\System32\CertEnrollCtrl.exe
C:\Windows\System32\certreq.exe
C:\Windows\System32\certutil.exe
C:\Windows\System32\dmcertinst.exe
C:\Windows\System32\TRACERT.EXE
> howto zzzq & call echo errorlevel=%^errorlevel%
--- CMD commands (help) with "zzzq":
(none in the help list)
--- programs on PATH with "zzzq" in the name:
nothing found for "zzzq"
errorlevel=1
> howto & call echo errorlevel=%^errorlevel%
usage: howto WORD   searches help, then programs on PATH
errorlevel=2
~~~

- **[[help | find /i "%~1" && goto programs]]:** [[find]] بيرجّع 0 لو لقى، فبيعدّي رسالة «none».
- **[[where "*%~1*.exe" 2>nul && exit /b 0]]:** [[where]] بيقبل wildcards، وبيرجّع 1 لو ملقاش.
- **[[correctly to a disk.]]:** ده سطر تاني من وصف [[VERIFY]]. [[find]] بيدوّر سطر سطر، فالسطر التاني من الوصف ظهر لوحده. ٨ سطور منهم سطر مش أمر.
- **[[TRACERT.EXE]]:** فيه [[cert]] جوه الاسم ([[tra-cert]]). البحث بالحروف مش بالمعنى.` },
            { lvl: 'تطبيق', t: R`**مسألة:** «عايز أعرف الملفات اللي في فولدر [[old]] ومش في [[new]]». من غير ما حد يقولك الأمر: اعمل الفولدرين في TEMP بملفات مختلفة شوية، ومشّي الدورة (الفهرس، [[/?]]، تجربة، [[%errorlevel%]]).`, done: R`وصلت لـ [[dir /b old > a.txt]] و [[dir /b new > b.txt]] وبعدين [[fc a.txt b.txt]] (من سطر [[FC]] في الفهرس)، والناتج بيطلّع الأسامي المختلفة بين [[***** a.txt]] و [[***** B.TXT]] وكود [[1]]، ولما خليت الفولدرين زي بعض طبع [[FC: no differences encountered]] وكود [[0]].`, sol: R`~~~text الناتج
> help | find /i "compare"
COMP           Compares the contents of two files or sets of files.
FC             Compares two files or sets of files, and displays the
~~~

~~~batch cmpdir.bat
@echo off
dir /b old > a1.txt
dir /b new > b1.txt
fc a1.txt b1.txt
echo errorlevel=%errorlevel%
~~~

~~~text الناتج (old فيه a و b و c، و new فيه a و c و d)
Comparing files a1.txt and B1.TXT
***** a1.txt
a.txt
b.txt
c.txt
***** B1.TXT
a.txt
c.txt
*****

***** a1.txt
***** B1.TXT
d.txt
*****

errorlevel=1
~~~

~~~text الناتج (بعد ما خليت new فيه a و b و c)
Comparing files a1.txt and B1.TXT
FC: no differences encountered

errorlevel=0
~~~

- **الدورة:** الفهرس بـ «compare» جاب [[COMP]] و [[FC]]. [[fc /?]] بيقارن ملفات نصية سطر سطر، فلستة الأسامي في ملف = ملف نصي.
- **[[dir /b]]:** الأسامي بس، وبنفس الترتيب الأبجدي في الاتنين، فالمقارنة عادلة.
- **قراية الناتج:** أول بلوك = [[b.txt]] في old مكانه في new مفيش (السياق [[a.txt]] و [[c.txt]] حواليه). تاني بلوك = [[d.txt]] في new بس.
- الكود 1 = فيه فرق، و 0 = زي بعض.
- [[fc]] بيوريك الفرق، مش «اللي في old بس» نضيف. لو محتاج لستة نضيفة: لكل اسم في old، [[if not exist "new\%%f" echo %%f]].` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** [[help netstat]] بيقول «not supported». كود الخروج بتاعه هيبقى كام؟ وإزاي ده يأثّر على [[howto.bat]] لو بنيته على [[help %1 && ...]]؟`, done: R`الكود طلع [[0]] مع إنه قال [[This command is not supported by the help utility.  Try "netstat /?".]]، يعني مينفعش تعتمد على كود [[help]] عشان تعرف الأمر داخلي ولا لأ. و [[howto.bat]] اللي فوق سليم لأنه بيعتمد على كود [[find]] مش كود [[help]].`, sol: R`~~~text الناتج
> help netstat & call echo errorlevel=%^errorlevel%
This command is not supported by the help utility.  Try "netstat /?".
errorlevel=0
~~~

- [[help]] رفض بس خرج بـ 0، فالكود مبيفرّقش بين «لقيت» و«مش عندي».
- لو [[howto.bat]] كان [[help %1 && echo found]]، كان هيقول found لأي كلمة.
- [[howto.bat]] بيعتمد على كود [[find]] (بيدوّر في نص الفهرس)، وده 0 بس لو السطر موجود فعلًا.` },
          ],
          sol: R`~~~text الناتج (ويندوز 11)
C:\>help | find /i "disk"
CHKDSK         Checks a disk and displays a status report.
CHKNTFS        Displays or modifies the checking of disk at boot time.
DISKPART       Displays or configures Disk Partition properties.
FORMAT         Formats a disk for use with Windows.
LABEL          Creates, changes, or deletes the volume label of a disk.
RECOVER        Recovers readable information from a bad or defective disk.
               correctly to a disk.
VOL            Displays a disk volume label and serial number.
~~~

سبع أوامر عن الأقراص، وانت مكنتش عارف غير واحد أو اتنين منهم. (السطر اللي فيه [[correctly to a disk.]] لوحده جزء من وصف أمر تاني اتقطع، لأن [[find]] بيطلّع السطر المطابق بس.)

**وكود الخروج:**

~~~text
C:\>dir C:\nope >nul 2>&1
C:\>echo %errorlevel%
1
~~~

[[1]] يعني فشل. والشاشة كانت فاضية لأن [[>nul 2>&1]] رمت كل حاجة.

ولو جربت الاتنين في سطر واحد:

~~~text
C:\>dir C:\nope >nul 2>&1 & echo %errorlevel%
0
~~~

**طلع صفر وهو فاشل!** لأن [[%errorlevel%]] اتحسبت قبل ما السطر يشتغل. الحل:

~~~text
C:\>cmd /v:on /c "dir C:\nope >nul 2>&1 & echo !errorlevel!"
1
~~~`,
          deep: {
            why: R`CMD لسه موجود في كل ويندوز وبيشتغل من غير أي إعداد، وملفات [[.bat]] شغالة على أي جهاز. فمفيد تعرف توصل فيه لأي أمر. بس كمان مفيد تعرف حدوده عشان متضيعش ساعة في حاجة PowerShell بيعملها في سطر.`,
            how: R`**الدورة:**

| الخطوة | الأمر |
|---|---|
| فيه أمر داخلي عن كذا؟ | [[help \| find /i "كلمة"]] |
| بياخد إيه؟ | [[X /?]] |
| فيه برنامج خارجي؟ | [[where *كلمة*]] أو PowerShell |
| نجح؟ | [[echo %errorlevel%]] |

**[[%errorlevel%]] وفخ التوسيع:**

CMD بيستبدل [[%errorlevel%]] بقيمتها **وقت قراية السطر**، مش وقت تنفيذه. فلو السطر فيه أمرين، التانية بتشوف القيمة القديمة.

| الحالة | الحل |
|---|---|
| سطرين منفصلين | شغال عادي |
| سطر واحد بـ [[&]] | [[cmd /v:on]] و [[!errorlevel!]] |
| جوه ملف [[.bat]] | [[setlocal enabledelayedexpansion]] و [[!errorlevel!]] |

(التفاصيل في درس «%errorlevel% و !errorlevel!».)

**وفيه شكل تاني بيتفادى الموضوع كله:**

~~~cmd
dir C:\nope >nul 2>&1
if errorlevel 1 echo فشل
~~~

[[if errorlevel N]] معناها «لو الكود **أكبر من أو يساوي** N». ودي صيغة قديمة بس شغالة من غير delayed expansion.

**حدود CMD بالظبط:**

| المهمة | CMD | PowerShell |
|---|---|---|
| أمر سريع | ممتاز | ممتاز |
| فلترة نص بسيطة | [[find]] | [[Select-String]] |
| أخذ عمود من ناتج | [[for /f "tokens=2"]] متعب | [[Select-Object]] |
| JSON | شبه مستحيل | [[ConvertFrom-Json]] |
| شرط على خصائص ملفات | متعب جدًا | [[Where-Object]] |
| نداء REST API | [[curl.exe]] + تحليل يدوي | [[Invoke-RestMethod]] |

**والمزج مسموح:**

~~~cmd
powershell -NoProfile -Command "Get-Process | Where-Object WS -gt 100MB | Select-Object Name, WS"
~~~

تقدر تحط السطر ده جوه ملف [[.bat]] عادي.`,
            when: "في CMD: لأمر سريع، ولملف [[.bat]] بسيط، ولما تكون على جهاز مش بتاعك. وبره كده PowerShell.",
            mistakes: R`تفتكر إن [[%errorlevel%]] غلطانة. هي بتتحسب بدري، والحل [[!errorlevel!]].

وتصرّ تعمل كل حاجة في CMD. [[for /f "tokens=1-5 delims= "]] عشان تاخد عمود من [[tasklist]] شغل نص ساعة، و PowerShell بيعمله في سطر.

وتنسى إن [[help]] بيدوّر في الداخلية بس، فتستنتج إن الأمر مش موجود وهو برنامج خارجي.`
          },
          teach: R`## الفكرة

الدورة في CMD أربع خطوات، وفيها حتة ناقصة مقصود نقولها: مفيش بحث في البرامج الخارجية.

كل الناتج من تشغيل حقيقي على ويندوز 11.

---

## ١. [[help | find /i "كلمة"]]: أقرب حاجة لـ [[man -k]]

~~~cmd
help | find /i "disk"
~~~

~~~text الناتج (اتشغّل فعلًا)
CHKDSK         Checks a disk and displays a status report.
CHKNTFS        Displays or modifies the checking of disk at boot time.
DISKPART       Displays or configures Disk Partition properties.
FORMAT         Formats a disk for use with Windows.
LABEL          Creates, changes, or deletes the volume label of a disk.
RECOVER        Recovers readable information from a bad or defective disk.
               correctly to a disk.
VOL            Displays a disk volume label and serial number.
~~~

| الحتة | معناها |
|---|---|
| [[help]] | الفهرس الكامل (٨٣ سطر) |
| [[\|]] | وجّهه للي بعده |
| [[find /i]] | دوّر، و [[/i]] = متجاهل حالة الحروف |
| [["disk"]] | النص (**لازم** بين علامات تنصيص) |

**سبع أوامر عن الأقراص** في أمر واحد. ودي قيمة الفهرس.

> والسطر اللي فيه [[correctly to a disk.]] لوحده هو بقية وصف أمر تاني اتقطع على سطرين، و [[find]] طلّع السطر المطابق بس. ده سلوك عادي للبحث السطري.

~~~cmd
help | find /i "attrib"
~~~

~~~text الناتج (اتشغّل فعلًا)
ATTRIB         Displays or changes file attributes.
~~~

---

## ٢. [[X /?]]: اقرا الشرح

~~~cmd
attrib /?
~~~

وبعدها اقرا سطر الـ Usage زي ما في درس «سطر الاستخدام في CMD».

---

## ٣. [[echo %errorlevel%]]: نجح ولا لأ

~~~cmd
dir C:\nope >nul 2>&1
echo %errorlevel%
~~~

~~~text الناتج (اتشغّل فعلًا)
1
~~~

| الحتة | معناها |
|---|---|
| [[>nul]] | ارمي الناتج العادي |
| [[2>&1]] | وارمي رسايل الخطأ معاه |
| [[%errorlevel%]] | كود خروج آخر أمر |

الشاشة كانت فاضية (رمينا كل حاجة)، و [[1]] كشفت إن الأمر فشل.

### والفخ

~~~cmd
dir C:\nope >nul 2>&1 & echo %errorlevel%
~~~

~~~text الناتج (اتشغّل فعلًا)
0
~~~

**صفر؟! وهو فاشل.**

### ليه؟

CMD بيستبدل [[%errorlevel%]] بقيمتها **وهو بيقرا السطر**، قبل ما ينفّذ أي حاجة فيه:

~~~text
السطر اللي كتبته:   dir C:\nope & echo %errorlevel%
CMD بيقراه:          dir C:\nope & echo 0        ← القيمة القديمة اتحطت
بعدين بينفّذ:        dir فشل، و echo بيطبع 0
~~~

### الحل

~~~cmd
cmd /v:on /c "dir C:\nope >nul 2>&1 & echo !errorlevel!"
~~~

~~~text الناتج (اتشغّل فعلًا)
1
~~~

| الحتة | معناها |
|---|---|
| [[/v:on]] | فعّل delayed expansion |
| [[!errorlevel!]] | بعلامات تعجب: احسبها **وقت التنفيذ** |

وفي ملف [[.bat]]: [[setlocal enabledelayedexpansion]] في الأول.

### أو تتفادى الموضوع خالص

~~~cmd
dir C:\nope >nul 2>&1
if errorlevel 1 echo فشل
~~~

[[if errorlevel 1]] معناها «لو الكود **أكبر من أو يساوي** ١». صيغة قديمة بس شغالة في كل مكان من غير أي إعداد.

---

## ٤. الحتة الناقصة: البرامج الخارجية

[[help]] بيدوّر في الـ ٨٣ أمر الداخلي بس. فلو الأمر اللي محتاجه برنامج خارجي (زي [[tasklist]] أو [[robocopy]])، الفهرس مش هيساعدك تلاقيه.

### البديل الأول: [[where]] بنجمة

~~~cmd
where *.exe | find /c /v ""
~~~

~~~text الناتج (بيختلف من جهاز لجهاز)
740
~~~

| الحتة | معناها |
|---|---|
| [[where *.exe]] | كل البرامج في الـ PATH |
| [[find /c /v ""]] | [[/c]] عُدّ، و [[/v ""]] السطور اللي **مش** فاضية = عدّ الكل |

~~~cmd
where *task*
~~~

بيدوّر على أي برنامج فيه الكلمة دي في اسمه.

### البديل التاني: استعير من PowerShell

~~~cmd
powershell -NoProfile -Command "Get-Command *task* | Select-Object Name, CommandType"
~~~

**ومفيش عيب في ده.** ملف [[.bat]] يقدر ينادي PowerShell لسطر واحد ويرجع يكمّل.

---

## ٥. امتى تسيب CMD

| المهمة | CMD | PowerShell |
|---|---|---|
| أمر سريع | ممتاز | ممتاز |
| فلترة نص | [[find]] شغال | [[Select-String]] |
| عمود من ناتج | [[for /f "tokens=2"]] متعب | [[Select-Object]] سطر |
| JSON | شبه مستحيل | [[ConvertFrom-Json]] |
| شرط على خصائص ملفات | متعب | [[Where-Object]] |
| REST API | [[curl.exe]] وتحليل يدوي | [[Invoke-RestMethod]] |

### مثال الفرق

**في CMD**، عشان تاخد أسامي العمليات اللي بتاكل ذاكرة:

~~~cmd
tasklist /FO CSV /NH | find "chrome"
~~~

وبعدين تحتاج [[for /f "tokens=1,5 delims=,"]] وتشيل علامات التنصيص بإيدك وتحوّل «123,456 K» لرقم.

**في PowerShell:**

~~~powershell
Get-Process chrome | Where-Object WS -gt 100MB | Select-Object Name, WS
~~~

**سطر واحد، وبيرجّع أرقام حقيقية تقدر تقارنها.**

### القاعدة

- CMD: أمر واحد، أو [[.bat]] بسيط، أو جهاز مش بتاعك.
- أي حاجة فيها **فلترة أو حساب أو بيانات منظّمة**: PowerShell.

---

## الدورة في جدول

| الخطوة | الأمر |
|---|---|
| ١ | [[help \| find /i "كلمة"]] |
| ٢ | [[X /?]] |
| ٣ | جرّب في فولدر تجربة |
| ٤ | [[echo %errorlevel%]] (أو [[if errorlevel 1]]) |
| لو مش داخلي | [[where *كلمة*]] أو [[Get-Command]] من PowerShell |

---

## الخلاصة

- [[help | find /i "كلمة"]] هو [[man -k]] بتاع CMD، بس للأوامر الداخلية بس.
- [[%errorlevel%]] بتتحسب وقت **قراية** السطر: في سطر واحد استخدم [[!errorlevel!]] مع [[cmd /v:on]]، أو [[if errorlevel 1]].
- [[where *كلمة*]] للبرامج الخارجية.
- CMD بيرجّع نص، فالفلترة والحساب متعبين.
- مفيش عيب تنادي PowerShell من جوه [[.bat]] لسطر واحد.`,
          lines: [
            R`دوّر في فهرس الأوامر الداخلية عن كلمة، ودي أقرب حاجة لـ man -k`,
            R`اقرا شرح اللي لقيته`,
            R`أمر بيفشل، وكل ناتجه مرمي`,
            R`كود الخروج في سطر منفصل: هنا بيشتغل صح`,
            R`عدّ البرامج الخارجية اللي ويندوز يقدر يلاقيها`
          ]
        }
      ]
    }
]);
