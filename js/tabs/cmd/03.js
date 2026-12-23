// تكملة تاب cmd: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/cmd/01.js (شرح حقول الدرس في أوله)
MORE("cmd", [
    {
      t: "قراءة وبحث",
      pre: ["cmd/dir", "cmd/type nul / echo >"],
      l: 1,
      n: "",
      time: R`حوالي نص ساعة`,
      goal: [R`تقرا ملف من غير ما تفتحه في برنامج.`, R`تدوّر على كلمة في ملفات كتير بـ [[findstr]]، وتعرف حدوده.`, R`تعرف أنهي برنامج بالظبط بيشتغل لما تكتب اسمه، بـ [[where]].`, R`تقارن ملفين بـ [[fc]] و [[comp]]، وترتّب سطور بـ [[sort]]، وتتأكد إن ملف وصل سليم ببصمته بـ [[certutil -hashfile]].`],
      use: { prog: R`«أنهي node ده؟» — [[where node]] بيرد لو عندك أكتر من نسخة.`, work: R`تدوّر على رسالة خطأ في لوجات سيرفر ويندوز من غير ما تنزّلها.` },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`دوّر في مشروع`, what: R`[[findstr /s /i /n "TODO" *.js]] على مشروع عندك، واعرف كام TODO وفين، وبـ [[/m]] أسامي الملفات بس، وعدّهم بـ [[| find /c /v ""]]. وبعدين نفس الحاجة بـ [[Select-String]] في PowerShell. من درس [[findstr]].`, done: R`كتبت عدد الـ TODO وأكتر ملف فيه، والرقم من CMD زي الرقم من [[Select-String]]، ومفيش ولا سطر من [[node_modules]] (فلترته بـ [[findstr /v /i "node_modules"]]).`, sol: R`**هتشوف إيه:** عدد الـ TODO في مشروعك وفين، بـ CMD وبـ PowerShell، والرقمين واحد.

~~~cmd
findstr /s /i /n "TODO" *.js
findstr /s /i /n "TODO" *.js | findstr /v /i /c:"\\node_modules\\"
findstr /s /i /n "TODO" *.js | findstr /v /i /b /c:"node_modules\\" /c:"\\node_modules\\"
findstr /s /i /m "TODO" *.js | findstr /v /i "node_modules"
findstr /s /i "TODO" *.js | findstr /v /i "node_modules" | find /c /v ""
~~~

~~~text الناتج
node_modules\pkg\m.js:1:// TODO upstream
src\a.js:1:// TODO fix
src\a.js:2:const a = 1; // todo: rename
src\lib\b.js:1:// todo later
--- (الفلتر الأول: معملش حاجة)
node_modules\pkg\m.js:1:// TODO upstream
src\a.js:1:// TODO fix
src\a.js:2:const a = 1; // todo: rename
src\lib\b.js:1:// todo later
---
src\a.js:1:// TODO fix
src\a.js:2:const a = 1; // todo: rename
src\lib\b.js:1:// todo later
---
src\a.js
src\lib\b.js
---
3
~~~

~~~powershell
Get-ChildItem -Recurse -Filter *.js | Where-Object FullName -notmatch '\\node_modules\\' | Select-String 'todo' | Group-Object Path | ForEach-Object { '{0} {1}' -f $_.Count, (Split-Path $_.Name -Leaf) }
~~~

~~~text الناتج
2 a.js
1 b.js
~~~

٣ TODO، وأكتر ملف [[src\a.js]] (٢)، ونفس الرقم في الاتنين. **غلطة حصلت:** أول فلتر كان [[/c:"\\node_modules\\"]] زي درس [[dir]]، وزي ما باين مشالش [[node_modules\pkg\m.js]]، لأن [[findstr /s]] بيطبع مسارات **نسبية** من غير [[\]] في الأول. الإصلاح [[/b /c:"node_modules\\"]] (في أول السطر) جنب القديم (لأي فولدر جوه). و [[Select-String]] من غير [[-CaseSensitive]] زي [[/i]].` },
        { lvl: 'صغير', t: R`نسخ متضاربة`, what: R`[[where python]] و [[where node]] و [[where git]] و [[where java]]. لو أي واحد طلع أكتر من مسار، اعرف أنهي اللي بيشتغل وليه (ترتيب الـ PATH، و [[PATHEXT]] جوه نفس الفولدر). من درس [[where]].`, done: R`لكل أداة كتبت المسار اللي بيشتغل ونسخته ([[--version]])، ولو فيه نسختين عرفت تخلّي اللي عايزها الأول، و [[where]] بقى يطبعها فوق.`, sol: R`**هتشوف إيه:** مين بيشتغل فعلًا لما تكتب اسم الأداة، وده اكتشف مشكلة حقيقية في python.

~~~cmd
for %T in (python node git java) do @(echo == %T & where %T 2>&1)
python --version
"%LOCALAPPDATA%\Python\bin\python.exe" --version
node --version
git --version
~~~

~~~text الناتج
== python
C:\Users\ali\AppData\Local\Microsoft\WindowsApps\python.exe
C:\Users\ali\AppData\Local\Python\bin\python.exe
== node
C:\Program Files\nodejs\node.exe
== git
C:\Program Files\Git\cmd\git.exe
== java
INFO: Could not find files for the given pattern(s).
Python was not found; run without arguments to install from the Microsoft Store, or disable this shortcut from Settings > Apps > Advanced app settings > App execution aliases.
Python 3.14.3
v24.22.1
git version 2.56.1.windows.2
~~~

| الأداة | اللي بيشتغل | ليه |
|---|---|---|
| python | [[WindowsApps\python.exe]]: «App Execution Alias» بيفتح الـ Store مش Python | فولدر [[WindowsApps]] قبل [[Python\bin]] في الـ PATH |
| node | [[C:\Program Files\nodejs\node.exe]] (v24) | نسخة واحدة |
| git | [[C:\Program Files\Git\cmd\git.exe]] (2.56) | نسخة واحدة |
| java | مش متسطب | |

**التصليح:** Settings › Apps › Advanced app settings › App execution aliases، واقفل [[python.exe]] و [[python3.exe]]، أو حط فولدر Python قبل [[WindowsApps]] في الـ PATH (درس [[set / setx]]). بعدها [[where python]] بيطبع [[Python\bin\python.exe]] فوق و [[python --version]] بيطبع النسخة.` },
        { lvl: 'متوسط', t: R`[[logsum.bat app.log]]: ملخص لوج`, what: R`بيطبع عدد سطور [[ERROR]] و [[WARN]] (من غير فرق حروف، بـ [[findstr /i | find /c /v ""]])، وسطور الأخطاء بأرقامها ([[findstr /i /n]])، ولو الملف مش موجود يقول كده بكود 2. من دروس [[type / more]] و [[findstr]].`, done: R`على لوج تجربة ٧ سطور طبع [[ERROR: 3]] و [[WARN: 1]] (من غير [[/i]] كان هيقول 2 للأخطاء)، وملف مش موجود كود 2، واللوج الفاضي طبع أصفار من غير errors.`, sol: R`**هتشوف إيه:** ملخص أي لوج في ٣ سطور + سطور الأخطاء بأرقامها.

~~~bat logsum.bat
@echo off
rem logsum.bat <file.log> : counts of ERROR and WARN (any case) and the error lines with numbers
setlocal
if "%~1"=="" (echo usage: logsum.bat file.log & exit /b 2)
if not exist "%~1" (echo no such file: %~1 & exit /b 2)
for /f %%N in ('findstr /i "error" "%~1" ^| find /c /v ""') do set "E=%%N"
for /f %%N in ('findstr /i "warn" "%~1" ^| find /c /v ""') do set "W=%%N"
echo ERROR: %E%
echo WARN: %W%
findstr /i /n "error" "%~1"
exit /b 0
~~~

~~~text الناتج: logsum.bat app.log
ERROR: 3
WARN: 1
1:ERROR db down
3:error: retry
5:ERROR disk full
~~~

~~~text الناتج: nofile.log (كود 2)، و empty.log (ملف فاضي)
no such file: nofile.log
ERROR: 0
WARN: 0
~~~

- [[for /f ... in ('أمر')]] بياخد ناتج الأمر في متغير، والـ [[|]] جواه لازم تتكتب [[^|]] وإلا CMD يفهمها pipe للـ [[for]] نفسها.
- [[find /c /v ""]] بيرجّع 0 للفاضي، فالملف الفاضي طبع أصفار من غير errors.
- [[/i]] هو اللي خلّى [[error: retry]] تتحسب: من غيره كان 2.` },
        { lvl: 'متوسط', t: R`[[doctor.bat]]: الجهاز جاهز للمشروع؟`, what: R`لستة أدوات المشروع (git و node و npm و python...) في الملف، ولكل واحدة [[where /q]]: الموجودة يطبع نسختها ([[git --version]])، والناقصة [[missing: <اسم>]]. وفي الآخر [[ready]] وكود 0 أو [[N missing]] وكود 1. من درس [[where]].`, done: R`على جهاز ناقصه أداة: سطر [[missing]] باسمها وكود 1، وبعد ما تزوّدها في الـ PATH كود 0. ومفيش أداة اتشغّلت وهي مش موجودة (مفيش [[is not recognized]] في الناتج).`, sol: R`**هتشوف إيه:** تقرير «الجهاز جاهز؟» بنسخة كل أداة، ومسك حالة python الكدابة.

~~~bat doctor.bat
@echo off
rem doctor.bat: is this machine ready for the project?
setlocal enabledelayedexpansion
set "MISS=0"
for %%T in (git node npm python) do (
  where /q %%T
  if errorlevel 1 (
    echo missing: %%T
    set /a MISS+=1
  ) else (
    call %%T --version >nul 2>&1
    if errorlevel 1 (
      echo broken: %%T - found by where but does not run
      set /a MISS+=1
    ) else (
      for /f "delims=" %%V in ('%%T --version 2^>^&1') do echo ok: %%T %%V
    )
  )
)
if !MISS! GTR 0 (echo !MISS! missing & exit /b 1)
echo ready
exit /b 0
~~~

~~~text الناتج (الجهاز ده)
ok: git git version 2.56.1.windows.2
ok: node v24.22.1
ok: npm 11.19.1
broken: python - found by where but does not run
1 missing
~~~

كود 1. وبعد ما حطيت فولدر Python الحقيقي أول الـ PATH ([[set "PATH=%LOCALAPPDATA%\Python\bin;%PATH%"]]):

~~~text الناتج
ok: git git version 2.56.1.windows.2
ok: node v24.22.1
ok: npm 11.19.1
ok: python Python 3.14.3
ready
~~~

**الغلطات اللي ظهرت وأنا ببنيه:**
1. أول نسخة كانت بتفحص بـ [[where /q]] بس، وطبعت [[ok: python Python was not found; run without arguments to install from the Microsoft Store...]] و [[ready]]. [[where]] لقى الـ alias بتاع الـ Store. الإصلاح: شغّل [[--version]] واتأكد من الكود (الـ alias بيرجّع 9009).
2. [[call %%T]] مش [[%%T]] بس: [[npm]] ملف [[npm.cmd]]، ومن غير [[call]] التحكم بيروح له ومبيرجعش للسكربت.
3. [[!MISS!]] جوه وبعد البلوك لأن العدّاد بيتغيّر جوه اللفة.` },
        { lvl: 'كبير', t: R`[[scan.bat]]: دوّر على مشاكل في كل اللوجات`, what: R`[[scan.bat "folder" "patterns.txt"]] بيدوّر بـ [[findstr /s /i /m /g:]] على كل [[*.log]] في الفولدر واللي تحته، ويكتب [[scan-report.txt]] فيه عدد السطور المطابقة لكل ملف، وسطر في [[scan.log]] لكل تشغيلة. والأكواد زي grep: 0 نضيف، 1 لقى، 2 غلطة (مفيش arguments، أو فولدر أو ملف أنماط مش موجود). بـ [[pushd]] و [[popd]]. من كل دروس الوحدة.`, done: R`على فولدر تجربة: التقرير [[1 api.log]] و [[2 old\jobs.log]] وكود 1، وفولدر نضيف [[clean]] وكود 0، وفولدر أو أنماط مش موجودين كود 2، واللوج فيه [[FOUND]] و [[CLEAN]] و [[ERR]]. **وفخ اتمسك وانا ببنيه:** مسار الأنماط النسبي اتكسر بعد [[pushd]]، و [[findstr]] طبع [[FINDSTR: Cannot read strings from pats.txt]] ورجّع 2، بس الكود ده جوه [[for /f]] مبيوصلش للسكربت، فاللفة ملقتش سطور والسكربت قال [[clean]] غلط. الإصلاح [[set "PATS=%~f2"]] (مسار كامل قبل [[pushd]]).`, ext: R`زوّد وضع [[--since]] يدوّر في اللوجات اللي اتعدّلت النهارده بس ([[forfiles /d 0]] من الوثائق)، وخلّيه يتجدول ويكتب التقرير بالتاريخ.`, sol: R`**هتشوف إيه:** تقرير بالملفات اللي فيها مشاكل في كل اللوجات، وأكواد زي grep.

~~~text شجرة التجربة
logs\api.log        (فيه ERROR timeout)
logs\web.log        (نضيف)
logs\old\jobs.log   (FATAL و error)
clean\a.log         (نضيف)
pats.txt            (error و fatal)
~~~

~~~bat scan.bat
@echo off
rem scan.bat "folder" "patterns.txt" : like grep: 0 = clean, 1 = found, 2 = error
setlocal
set "LOG=%~dp0scan.log"
set "OUT=%~dp0scan-report.txt"
if "%~2"=="" (echo usage: scan.bat "folder" "patterns.txt" & exit /b 2)
if not exist "%~1\" (>>"%LOG%" echo %date% %time:~0,8% ERR no folder: %~1& echo no folder: %~1& exit /b 2)
if not exist "%~2" (>>"%LOG%" echo %date% %time:~0,8% ERR no patterns: %~2& echo no patterns: %~2& exit /b 2)
set "PATS=%~f2"
pushd "%~1"
type nul > "%OUT%"
set "FOUND=0"
for /f "delims=" %%F in ('findstr /s /i /m /g:"%PATS%" *.log') do (
  set "FOUND=1"
  for /f %%N in ('findstr /i /g:"%PATS%" "%%F" ^| find /c /v ""') do >>"%OUT%" echo %%N %%F
)
popd
if "%FOUND%"=="1" (
  >>"%LOG%" echo %date% %time:~0,8% FOUND %~1
  type "%OUT%"
  exit /b 1
)
>>"%LOG%" echo %date% %time:~0,8% CLEAN %~1
echo clean
exit /b 0
~~~

~~~text الناتج: logs، clean، nope، nopats.txt، من غير args
1 api.log
2 old\jobs.log
clean
no folder: nope
no patterns: nopats.txt
usage: scan.bat "folder" "patterns.txt"
~~~

بأكواد 1 و 0 و 2 و 2 و 2. و [[scan.log]]:

~~~text scan.log
Wed 12/23/2026  4:03:30 FOUND logs
Wed 12/23/2026  4:03:30 CLEAN clean
Wed 12/23/2026  4:03:30 ERR no folder: nope
Wed 12/23/2026  4:03:30 ERR no patterns: nopats.txt
~~~

**الفخ اللي اتمسك:** أول نسخة كانت بتستخدم [[%~2]] زي ما هو بعد [[pushd]]. المسار النسبي [[pats.txt]] بقى بيدوّر جوه [[logs]]:

~~~text الناتج (النسخة الغلط)
FINDSTR: Cannot read strings from pats.txt
~~~

و [[findstr]] رجّع 2، بس جوه [[for /f]] الكود مبيوصلش للسكربت والرسالة راحت على الشاشة، فاللفة ملقتش سطور و [[FOUND]] فضل 0 والسكربت قال [[clean]] على فولدر فيه أخطاء. الإصلاح [[set "PATS=%~f2"]] **قبل** [[pushd]] (مسار كامل). القاعدة: أي مسار جالك argument حوّله لـ [[%~f]] قبل ما تغيّر الفولدر.` },
        { lvl: 'فكرة', t: R`صيّاد الأسرار قبل الـ push`, what: R`أداة بتدوّر في مشروعك على أسرار اتنست: [[password=]] و [[API_KEY]] و [[BEGIN PRIVATE KEY]] وتوكنات بشكل معروف، في كل الملفات ما عدا [[node_modules]] و [[.git]]. انت اللي بتقرر الأنماط وإزاي تتعامل مع الإنذارات الكدابة (سطور في ملف استثناءات).`, done: R`على مشروع تجربة فيه سر متحطوط بالقصد لقيته باسم الملف ورقم السطر، والملف [[.env.example]] اللي فيه قيم وهمية مطلعش (استثناء)، والكود 1 لما يلاقي و 0 لما يبقى نضيف.`, ext: R`اربطه بـ git hook ([[pre-commit]]) عشان يمنع الـ commit لو لقى حاجة، وطلّع الأنماط في ملف تقدر تحدّثه من غير ما تغيّر السكربت.`, sol: R`**هتشوف إيه:** فحص قبل الـ push بيلاقي سر متحطوط بالغلط باسم الملف ورقم السطر، ويسيب الأمثلة الوهمية.

نسخة نموذجية: الأنماط والاستثناءات في ملفات جنب السكربت.

~~~text secret-pats.txt
password *= *['"]
API_KEY *=
BEGIN [A-Z ]*PRIVATE KEY
ghp_[A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9]*
~~~

~~~text secret-allow.txt
\.env\.example:
~~~

~~~bat secrets.bat
@echo off
rem secrets.bat "project" : 1 = found something, 0 = clean, 2 = usage or a broken pattern file
setlocal
if not exist "%~1\" (echo usage: secrets.bat "project-folder" & exit /b 2)
set "PATS=%~dp0secret-pats.txt"
set "ALLOW=%~dp0secret-allow.txt"
set "HITS=%TEMP%\secret-hits.txt"
pushd "%~1"
findstr /s /n /i /r /g:"%PATS%" * > "%HITS%.all" || (if errorlevel 2 (popd & echo pattern file broken & exit /b 2))
popd
findstr /v /i /b /c:"node_modules\\" /c:".git\\" "%HITS%.all" | findstr /v /r /g:"%ALLOW%" > "%HITS%"
for %%S in ("%HITS%") do if %%~zS==0 (echo clean & exit /b 0)
type "%HITS%"
exit /b 1
~~~

~~~text الناتج (src\db.js فيه باسورد مكتوب، و .env.example فيه قيمة وهمية، و node_modules فيها API_KEY)
src\db.js:2:const password = 'hunter2-demo';
~~~

كود 1. وبعد ما غيّرت السطر لـ [[process.env.DB_PASSWORD]]: [[clean]] وكود 0.

**ليه التصميم ده والغلطات:**
- الأنماط في ملف ([[/g:]]) والاستثناءات في ملف، فتزوّد نمط من غير ما تلمس السكربت. [[ghp_]] شكل توكنات GitHub، و [[*]] في findstr مش [[+]]، فـ «حرف واحد أو أكتر» بتتكتب [[x[x]*]].
- **باج 1:** فلتر [[node_modules]] كان [[findstr /r /c:"^node_modules\\"]] وطلّع [[FINDSTR: Bad command line]]، والسكربت كمّل وقال [[clean]]. السبب إن [[\\"]] قبل التنصيص الأخير بتتقري [[\]] واحدة، فالـ regex خلص بـ [[\]] لوحدها. الإصلاح [[/b /c:"node_modules\\"]] (حرفي في أول السطر).
- **باج 2 (من نفس الحادثة):** سكربت أمان لازم يفشل لو حاجة اتكسرت، مش يقول «نضيف». عشان كده [[if errorlevel 2]] بعد البحث بيخرج 2.
- **فخ لقيته وانا بجرّب:** أول مرة عملت ملفات التجربة من غير سطر جديد في آخرها، فالسكربت قال [[clean]] والسر موجود. [[findstr]] بيطبع آخر سطر في الملف زي ما هو، فالنتايج لزقت في سطر واحد: [[.env.example:1:API_KEY=changemenode_modules\x\i.js:1:...src\db.js:2:const password = ...]]، والسطر ده كله اتشال بفلتر الاستثناء [[\.env\.example:]]. ملفات الكود عادةً بتخلص بسطر جديد (المحررات بتحطه)، بس عشان سكربت أمان ميعديش حاجة: الفحص الأدق [[Select-String]] في PowerShell، لأنه بيطلّع كل نتيجة لوحدها.
- الربط بـ git hook (الإضافة): [[.git\hooks\pre-commit]] بيشغّل [[secrets.bat .]] ولو الكود مش 0 الـ commit بيقف.` },
      ],
      items: [
        {
          cmd: "type / more",
          ref: [{ t: "Microsoft Learn: type", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/type" }, { t: "Microsoft Learn: more", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/more" }],
          title: "اقرا ملف",
          desc: R`[[type]] بيطبع محتوى ملف نصي على الشاشة، زي [[cat]] في bash. ولو كتبت أكتر من ملف بيطبعهم ورا بعض. مناسب للملفات الصغيرة زي .env و package.json.

للملفات الكبيرة استخدم [[more]]: بيعرض صفحة بقد الشاشة ويقف، و Space يجيب الصفحة اللي بعدها، و Enter سطر واحد، و q يخرج. والـ [[|]] (pipe) بتاخد ناتج الأمر اللي على الشمال وتديه للي على اليمين، فـ [[type app.log | more]] معناها «اطبع اللوج بس صفحة صفحة». وينفع مع أي أمر ناتجه طويل: [[dir /s | more]].

[[more]] مش بيرجع لورا زي [[less]] في لينكس. ومتعملش [[type]] على ملف مش نصي (exe أو صورة)، هيطبع رموز غريبة وممكن يطلع صوت، و Ctrl+C يوقفه. والعربي ممكن يطلع رموز لو الملف UTF-8، والحل في درس [[chcp 65001]].`,
          example: R`type package.json
type app.log | more`,
          try: "اعرض ملف كبير بـ [[type file | more]]، واتنقل بـ Space، واخرج بـ q قبل ما تخلص الملف.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[type .env b.env]] (ملفين). هيطبع المحتوى بس؟ وبعدين نفس الأمر ومعاه [[2>nul]].`, done: R`من غير [[2>nul]] بيطبع اسم كل ملف ([[.env]] و [[b.env]]) بسطور فاضية حواليه قبل محتواه، ومع [[2>nul]] المحتوى بس: [[PORT=3000]] و [[DEBUG=1]] و [[NAME=x]]. يعني الأسامي بتطلع على stream الأخطاء (2)، فـ [[type *.env > all.txt]] مبيحطهاش في الملف.`, sol: R`~~~cmd
type .env b.env
type .env b.env 2>nul
~~~

~~~text الناتج (الأول)

.env


PORT=3000
DEBUG=1

b.env


NAME=x
~~~

~~~text الناتج (مع 2>nul)
PORT=3000
DEBUG=1
NAME=x
~~~

مع أكتر من ملف [[type]] بيطبع اسم كل ملف، بس على stream الأخطاء (2) مش الخرج (1). عشان كده [[2>nul]] شالها، و [[type *.env > all.txt]] بيدمج المحتوى بس من غير أسامي، والأسامي بتفضل على الشاشة.` },
            { lvl: 'سريع', t: R`**اشرحها:** [[type nofile.txt]] بيطبع إيه وبأي [[errorlevel]]؟ و [[type nonl.txt]] (ملف مفيهوش سطر جديد في آخره) وبعده [[echo after]]؟`, done: R`[[The system cannot find the file specified.]] وكود 1. والتاني طبع [[no newlineafter]] لازقين: [[type]] بيطبع الملف زي ما هو بالظبط، فآخر سطر من غير [[\r\n]] بيلزق في اللي بعده.`, sol: R`~~~bat t2.bat
@echo off
type nofile.txt
echo errorlevel=%errorlevel%
type nonl.txt
echo after
~~~

~~~text الناتج
The system cannot find the file specified.
errorlevel=1
no newlineafter
~~~

[[nonl.txt]] فيه [[no newline]] من غير [[\r\n]] في الآخر، و [[type]] بيطبع البايتات زي ما هي، فـ [[after]] لزقت في نفس السطر. لما تدمج ملفات بـ [[type a b > all]] أو [[copy a+b]] ده بيلزق آخر سطر في ملف في أول سطر في اللي بعده.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[more /?]] لاقي إزاي تبدأ العرض من سطر معيّن، وجرّبها على لوج ٧ سطور تتخطى أول سطرين.`, done: R`[[more +2 app.log]] طبع من التالت ([[error: retry]]) لآخر الملف: ٥ سطور. والرقم عدد السطور اللي بتتخطاها مش رقم السطر اللي تبدأ منه.`, sol: R`~~~cmd
more /? | findstr /c:"+n"
more +2 app.log
~~~

~~~text الناتج
MORE [/E [/C] [/P] [/S] [/Tn] [+n]] < [drive:][path]filename
command-name | MORE [/E [/C] [/P] [/S] [/Tn] [+n]]
MORE /E [/C] [/P] [/S] [/Tn] [+n] [files]
    +n      Start displaying the first file at line n
error: retry
WARN slow
ERROR disk full
version 100
version 1.0
~~~

[[+2]] تخطّى أول سطرين وطبع الخمسة الباقيين. الوصف بيقول «at line n» بس عمليًا الرقم = عدد السطور اللي بتتخطاها (العد من صفر). ده نفس اللي استخدمناه في [[tree ... | more +3]] لشيل الهيدر.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** ملف فيه [[a]] وبعده Tab وبعده [[b]]. اعرضه بـ [[type]] وبـ [[more <]]، وبعدين [[more < tab.txt > out.txt]] وقارن حجم الملفين.`, done: R`[[type]] طبعه بالـ Tab زي ما هو، و [[more]] حوّل الـ Tab لمسافات لحد العمود ٨ ([[a       b]])، والملف الناتج حجمه 11 byte بدل 5. فـ [[more]] بيغيّر الملف لو استخدمته في نسخ، وده سبب تاني تستخدم [[type]] أو [[copy]] للنسخ.`, sol: R`~~~cmd
type tab.txt
more < tab.txt
more < tab.txt > out.txt
for %F in (tab.txt out.txt) do @echo %F=%~zF
~~~

~~~text الناتج
a	b
a       b
tab.txt=5
out.txt=11
~~~

[[type]] طبع الـ Tab زي ما هو، و [[more]] حوّله لمسافات لحد العمود ٨ (الافتراضي [[/T8]]). الملف الأصلي ٥ ([[a]] و Tab و [[b]] و [[\r\n]]) والناتج ١١ (a + ٧ مسافات + b + [[\r\n]]). يعني [[more]] للقراية على الشاشة بس، مش لنسخ ملف (ملف Makefile أو TSV هيبوظ).` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** لوج ٧ سطور. اطبع عدد السطور مرة بـ [[find /c /v "" app.log]] ومرة بـ [[type app.log | find /c /v ""]]. ليه الشكل مختلف؟`, done: R`الأول طبع [[---------- APP.LOG: 7]] (لأنه قرا الملف بنفسه فبيكتب اسمه)، والتاني [[7]] بس (لأنه قرا من pipe). في السكربت استخدم الشكل التاني أو [[find /c /v "" < app.log]] عشان الرقم يبقى لوحده.`, sol: R`~~~cmd
find /c /v "" app.log
type app.log | find /c /v ""
find /c /v "" < app.log
~~~

~~~text الناتج
---------- APP.LOG: 7
7
7
~~~

لما [[find]] بياخد اسم الملف بيطبع هيدر باسمه قبل الرقم، ولما بيقرا من pipe أو من [[<]] ميعرفش اسم ملف فبيطبع الرقم لوحده. في سكربت عايز الرقم في متغير: [[for /f %%N in ('find /c /v "" ^< app.log') do set N=%%N]].` },
          ],
          deep: {
            why: R`عايز تبص بسرعة على .env أو config أو لوج من غير ما تفتح محرر. type هو cat بتاع ويندوز، و more هو less المبسّط للملفات الطويلة.`,
            how: R`[[type file.txt]] يطبع المحتوى كله مرة واحدة، و [[type a.txt b.txt]] يطبع الملفين ورا بعض (وبيطبع اسم كل ملف قبله). ومع [[>]] تقدر تدمجهم في ملف واحد: [[type a.txt b.txt > all.txt]].

[[more file.txt]] أو [[type file.txt | more]] بيعرض شاشة شاشة: Space للصفحة الجاية، و Enter سطر واحد، و q للخروج. و [[more +20 file.txt]] بيعدّي أول 20 سطر ويبدأ من الـ 21.

الاتنين للقراية بس، مش بيعدّلوا الملف. ولو ملف عربي طلع حروف غريبة، المشكلة غالبًا في الـ code page مش في الملف (درس chcp 65001).`,
            when: "قراية ملف نصي صغير أو كبير. التأكد من محتوى ملف إعداد.",
            mistakes: "[[type]] على ملف binary بيلخبط الشاشة وممكن يعمل صوت beep. قفله بـ Ctrl+C."
          },
          teach: R`## الفكرة

[[type]] بيطبع ملف نصي كله على الشاشة مرة واحدة، و [[more]] بيطبعه صفحة صفحة. اتجرب في CMD على ويندوز 11 على [[package.json]] صغير و [[.env]] و [[app.log]].

---

## ١. [[type package.json]]

~~~cmd
type package.json
~~~

~~~text الناتج (اتشغّل فعلًا)
{
  "name": "lab",
  "version": "1.0.0"
}
~~~

الملف زي ما هو بالظبط، من غير أرقام سطور ولا أي زيادة. زي [[cat]] في bash.

### أكتر من ملف

~~~cmd
type .env package.json
~~~

~~~text الناتج
.env


PORT=3000

package.json


{
  "name": "lab",
  ...
~~~

لما تدّيه أكتر من ملف، بيطبع اسم كل ملف قبل محتواه عشان تعرف ده بتاع مين.

### ملف مش موجود

~~~text الناتج (اتشغّل فعلًا)
The system cannot find the file specified.
~~~

---

## ٢. [[type app.log | more]]

المشكلة مع [[type]] إن الملف الطويل بينزل كله في ثانية، وانت تشوف آخره بس. الحل:

- [[|]] (pipe): خد اللي [[type]] طبعه، ومتطبعهوش، ادّيه للأمر اللي بعدي.
- [[more]]: اعرض اللي وصلك بقد الشاشة، واقف.

وانت واقف، تحت في آخر الشاشة هتلاقي [[-- More --]]، والزراير:

| الزرار | بيعمل |
|---|---|
| Space | الصفحة اللي بعدها |
| Enter | سطر واحد كمان |
| q | اخرج دلوقتي |

ولو كتبت [[more app.log]] على طول من غير [[type]]، more بيبقى عارف حجم الملف، فبيكتب النسبة اللي وصلتلها: [[-- More (12%) --]].

> الوقفة دي بتحصل بس لما الناتج رايح لشاشة حقيقية، والزراير وشكل [[-- More --]] من توثيق more. لما الناتج اتوجّه لبرنامج تاني (زي هنا في التجربة)، more طبع الملف كله مرة واحدة.

### تبدأ من سطر معين

~~~cmd
more +3 app.log
~~~

~~~text الناتج (الملف فيه line 1 لحد line 5، اتشغّل فعلًا)
line 4
line 5
~~~

[[+3]] معناها «فوّت أول ٣ سطور».

---

### switches [[more]]

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[more +n]] | ابدأ من بعد أول n سطر | [[more +2 fruits.txt]] طبع [[Apple pie]] و [[cherry]] بس |
| [[more /s]] | السطور الفاضية ورا بعض تبقى سطر واحد | gaps.txt فيه 3 سطور فاضية بين one و two، و /s خلّاهم سطر واحد |
| [[more /t]] | التاب يتعرض لحد أقرب مضاعف للرقم | بـ [[/t8]] (الافتراضي) سطر [[1]] و [[ali]] بينهم 7 مسافات، وبـ [[/t2]] مسافة واحدة |
| [[more /e]] | يشغّل الإضافات (التحكم وانت بتقلّب الصفحات) | من الوثائق: بيبان في نافذة حقيقية بس |
| [[more /c]] | امسح الشاشة قبل كل صفحة | من الوثائق: بيبان في نافذة حقيقية بس |
| [[more /p]] | افهم حرف form feed (صفحة جديدة) | من الوثائق |

---

## الخلاصة

| عايز | اكتب |
|---|---|
| ملف صغير كله | [[type .env]] |
| كذا ملف ورا بعض | [[type a.txt b.txt]] |
| ملف طويل صفحة صفحة | [[more app.log]] أو [[type app.log | more]] |
| أي ناتج طويل صفحة صفحة | [[dir /s | more]] |
| فوّت أول سطور | [[more +3 app.log]] |

[[more]] مش بيرجع لورا. لو محتاج تتحرك فوق وتحت أو تدوّر، افتح الملف في محرر، أو [[less]] من Git Bash.`,
          lines: [
            R`بيطبع محتوى [[package.json]] كله على الشاشة مرة واحدة، زي [[cat]] في bash، ومن غير ما يغيّر في الملف حاجة. مناسب للملفات الصغيرة زي [[.env]] و config، لكن في ملف طويل أوله هيطير لفوق قبل ما تلحق تقراه.`,
            R`[[|]] بيبعت محتوى الملف لـ [[more]] بدل الشاشة، و [[more]] بيعرض شاشة واحدة ويقف: Space للصفحة الجاية، و Enter لسطر واحد، و q للخروج من غير ما تكمّل، زي [[less]] بس أبسط. وممكن تكتبها أقصر: [[more app.log]].`,
          ],
          sol: R`[[type package-lock.json | more]] بيعرض صفحة واحدة وفي آخر الشاشة [[-- More --]]. لو كتبت [[more package-lock.json]] على طول من غير type، هيبان كمان قد إيه فاضل: [[-- More (12%) --]] والنسبة بتزيد وانت ماشي، لأن more ساعتها عارف حجم الملف. Space يجيب الصفحة اللي بعدها، Enter سطر واحد، و q يخرجك على طول للـ prompt من غير ما يكمل الملف.

لو الملف كله نزل مرة واحدة من غير توقف، يبقى نسيت [[| more]] أو الملف أصغر من الشاشة. و [[more]] في CMD مش بيرجع لورا، لو محتاج تتحرك فوق وتحت افتح الملف في محرر أو استخدم [[less]] من Git Bash.`
        },
        {
          cmd: "findstr",
          ref: [{ t: "Microsoft Learn: findstr", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/findstr" }],
          title: "دوّر على نص (grep)",
          desc: R`[[findstr]] بيدوّر على كلام جوه ملفات أو جوه ناتج أمر، ويطبع السطور اللي فيها الكلمة، زي [[grep]] في bash. الشكل: الكلمة بين علامات تنصيص، وبعدها الملفات.

الإضافات: [[/s]] دوّر في الفولدر ده وكل اللي جوه، و [[/i]] من غير فرق بين الكابيتال والسمول (زي [[grep -i]])، و [[/n]] اطبع رقم السطر، و [[/v]] السطور اللي مفيهاش الكلمة (زي [[grep -v]])، و [[/c:"كلام فيه مسافات"]] دوّر على الجملة كاملة. فخ مهم: [[findstr "hello world"]] بيدوّر على hello أو world، مش الجملة؛ للجملة لازم [[/c:]].

[[find]] أمر أبسط وأقدم: [[find /c "ERROR" app.log]] بيعدّ السطور اللي فيها ERROR (الـ [[/c]] من count)، زي [[grep -c]]. وكلهم بيشتغلوا مع [[|]]: [[tasklist | findstr node]]. والـ regex في findstr محدود جدًا ([[/r]])، لو محتاج أكتر استخدم Select-String في PowerShell.`,
          example: R`findstr "PORT" .env
findstr /s /i /n "TODO" *.js
find /c "ERROR" app.log`,
          try: "دوّر على كلمة في كل ملفات مشروع.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** لوج فيه [[ERROR db down]] و [[ok]] و [[error: retry]] و [[WARN slow]] و [[ERROR disk full]] و [[version 100]] و [[version 1.0]]. اكتب ناتج [[findstr "db disk" app.log]] و [[findstr /c:"db down" app.log]] و [[findstr /b "ERROR" app.log]].`, done: R`الأول سطرين ([[db]] أو [[disk]]: المسافة = «أو»)، والتاني [[ERROR db down]] بس، والتالت سطرين بيبدأوا بـ [[ERROR]] بالكابيتال ([[error: retry]] لأ، لأن من غير [[/i]] الحروف بتفرق).`, sol: R`~~~cmd
findstr "db disk" app.log
findstr /c:"db down" app.log
findstr /b "ERROR" app.log
~~~

~~~text الناتج
ERROR db down
ERROR disk full
---
ERROR db down
---
ERROR db down
ERROR disk full
~~~

- [[findstr "db disk"]]: المسافة جوه التنصيص بتقسم النص لنمطين، والسطر يطلع لو فيه **أي** واحد.
- [[/c:"db down"]]: النص كله نمط واحد بالمسافة.
- [[/b]]: لازم يبقى في أول السطر. و [[error: retry]] مطلعش لأن من غير [[/i]] الحروف بتفرق.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[findstr "1.0" app.log]] و [[findstr /l "1.0" app.log]]. كام سطر في كل واحد؟`, done: R`الأول سطرين ([[version 100]] و [[version 1.0]]): النقطة في النمط معناها «أي حرف» من غير ما تقول [[/r]]. والتاني [[version 1.0]] بس: [[/l]] = حرفي. لما تدوّر على نسخة أو IP اكتب [[/l]].`, sol: R`~~~cmd
findstr "1.0" app.log
findstr /l "1.0" app.log
~~~

~~~text الناتج
version 100
version 1.0
---
version 1.0
~~~

[[findstr]] من غير أي switch بيعامل النمط كـ regex لو فيه رموز، والنقطة = أي حرف، فـ [[1.0]] طابقت [[100]]. [[/l]] (literal) بيخلي كل حرف هو هو. أرقام النسخ والـ IPs والمسارات: [[/l]] أو [[/c:]] دايمًا.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** عايز السطور اللي بتبدأ بكلمة كابيتال ومسافة: [[findstr /r "^[A-Z][A-Z]* " app.log]]. طلّع الـ ٧ سطور كلهم. فيه غلطتين، لاقيهم.`, done: R`(١) المسافة في النمط فصلته لنمطين، فلازم [[/c:]]. (٢) مع [[/c:]] لسه طلّع [[version 100]] و [[version 1.0]]: [[[A-Z]]] في findstr بيطابق الحروف الصغيرة كمان (ترتيب الحروف بتاعه مش ASCII). الصح تكتب الحروف كلها: [[findstr /r /c:"^[ABCDEFGHIJKLMNOPQRSTUVWXYZ][ABCDEFGHIJKLMNOPQRSTUVWXYZ]* " app.log]] وطلّع ٣ سطور: سطرين [[ERROR]] و [[WARN slow]].`, sol: R`~~~cmd
findstr /r "^[A-Z][A-Z]* " app.log
findstr /r /c:"^[A-Z][A-Z]* " app.log
findstr /r /c:"^[ABCDEFGHIJKLMNOPQRSTUVWXYZ][ABCDEFGHIJKLMNOPQRSTUVWXYZ]* " app.log
~~~

~~~text الناتج (الأول: الـ ٧ سطور كلهم)
ERROR db down
ok
error: retry
WARN slow
ERROR disk full
version 100
version 1.0
~~~

~~~text الناتج (التاني)
ERROR db down
WARN slow
ERROR disk full
version 100
version 1.0
~~~

~~~text الناتج (التالت)
ERROR db down
WARN slow
ERROR disk full
~~~

الغلطة الأولى: من غير [[/c:]] المسافة بتفصل الأنماط، فالمسافة اللي في آخر النمط اتشالت وفضل [[^[A-Z][A-Z]*]] بس، يعني «أي سطر بيبدأ بحرف» من غير شرط المسافة. جرّبت [[findstr /r "^[A-Z][A-Z]*" app.log]] لوحده وطلّع نفس الـ ٧ سطور. [[/c:]] رجّع المسافة جزء من النمط. الغلطة التانية: [[[A-Z]]] في [[findstr]] مش ASCII: الترتيب بتاعه فيه الصغير جنب الكبير ([[aAbB...]]) فـ [[version]] عدّت. كتابة الحروف صريحة هي الحل الوحيد جوه [[findstr]]، أو PowerShell [[Select-String -CaseSensitive]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** عدّ سطور الأخطاء بـ [[find /c "ERROR" app.log]] وبـ [[findstr /i "error" app.log | find /c /v ""]]. ليه الرقمين مختلفين؟`, done: R`[[find]] قال 2 و [[findstr /i]] قال 3: [[find]] من غير [[/i]] بيفرق بين الحروف فمحسبش [[error: retry]]. والاتنين بيعدّوا **سطور**، فسطر فيه الكلمة مرتين بيتحسب مرة.`, sol: R`~~~cmd
find /c "ERROR" app.log
findstr /i "error" app.log | find /c /v ""
~~~

~~~text الناتج
---------- APP.LOG: 2
3
~~~

[[find]] من غير [[/i]] بيفرق الحروف فـ [[error: retry]] متحسبش، و [[findstr /i]] حسبه. والاتنين بيعدّوا **سطور** مش مرات: سطر فيه [[ERROR]] مرتين = 1. لو محتاج عدد المرات استخدم PowerShell ([[(Select-String -AllMatches ...).Matches.Count]]).` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** في مشروع: [[findstr /s /i /n "todo" *.js]] و [[findstr /s /i /m "todo" *.js]]. وبعدين خلّي الأنماط في ملف [[pats.txt]] ([[WARN]] و [[disk]]) ودوّر بيه.`, done: R`[[/n]] طبع [[src\a.js:1:// TODO fix]] و [[src\lib\b.js:1:// todo later]]، و [[/m]] أسامي الملفات بس. و [[findstr /g:pats.txt app.log]] طبع [[WARN slow]] و [[ERROR disk full]]: لستة كلمات من ملف بدل ما تكتبها في السطر.`, sol: R`~~~cmd
findstr /s /i /n "todo" *.js
findstr /s /i /m "todo" *.js
findstr /g:pats.txt app.log
~~~

~~~text الناتج
src\a.js:1:// TODO fix
src\lib\b.js:1:// todo later
src\a.js
src\lib\b.js
WARN slow
ERROR disk full
~~~

- [[/s]] بيدوّر في الفولدر واللي تحته، و [[/n]] بيحط [[file:line:]] قبل كل سطر.
- [[/m]] أسامي الملفات بس، مفيد تمرّره لأمر تاني.
- [[/g:pats.txt]]: كل سطر في الملف نمط ([[WARN]] و [[disk]]). اللستة تكبر من غير ما السطر يطول.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[has-error.bat <file>]] بيخرج 0 لو الملف فيه [[ERROR]] و 1 لو مفيهوش و 2 لو الملف مش موجود. اكتب [[test.bat]] بيجرّبه على ٣ ملفات ويطبع PASS أو FAIL.`, done: R`[[findstr]] نفسه بيرجّع 1 في الحالتين (مش لاقي، والملف مش موجود مع [[FINDSTR: Cannot open nofile.txt]])، فـ [[has-error.bat]] لازم يفحص [[if not exist "%~1" exit /b 2]] الأول. و [[test.bat]] طبع [[PASS bad.log]] و [[PASS good.log]] و [[PASS nofile.log]].`, sol: R`~~~bat has-error.bat
@echo off
rem has-error.bat <file>: 0 = has ERROR, 1 = clean, 2 = no such file
if not exist "%~1" exit /b 2
findstr /c:"ERROR" "%~1" >nul && exit /b 0
exit /b 1
~~~

~~~bat test.bat
@echo off
setlocal
call :check bad.log 0
call :check good.log 1
call :check nofile.log 2
exit /b

:check
call has-error.bat %1
if "%errorlevel%"=="%2" (echo PASS %1) else (echo FAIL %1: expected %2, got %errorlevel%)
exit /b
~~~

~~~text الناتج
PASS bad.log
PASS good.log
PASS nofile.log
~~~

ليه الفحص الأول لازم: [[findstr ERROR nofile.log]] لوحده طبع [[FINDSTR: Cannot open nofile.log]] وكود 1، نفس كود «ملقتش» في [[good.log]]. فمن غيره الاختبار التالت كان هيقول [[FAIL nofile.log: expected 2, got 1]]. و [[test.bat]] بيستخدم [[call :check]] دالة واحدة لكل حالة، والحالات بالكود المتوقع جنبها.` },
          ],
          deep: {
            why: R`بتدوّر على كل مكان فيه TODO أو اسم متغير في المشروع، أو على ERROR في لوج طويل، أو تفلتر ناتج أمر (tasklist أو netstat) على سطر واحد. findstr هو grep اللي موجود في كل ويندوز من غير تسطيب.`,
            how: R`[[findstr "text" file]] بيطبع السطور اللي فيها الكلام. أهم الـ options: [[/i]] من غير فرق حروف، و [[/n]] رقم السطر، و [[/s]] الفولدرات الفرعية، و [[/v]] السطور اللي **مفيهاش** الكلام، و [[/m]] اسم الملف بس، و [[/c:"exact phrase"]] العبارة بالمسافات اللي فيها.

مسافة جوه التنصيص معناها «أي كلمة منهم»: [[findstr "PORT HOST"]] بيجيب الاتنين.

الكلام بيتقري regex محدود بشكل افتراضي، فـ [[.]] معناها أي حرف: [[findstr .env]] بيطابق [[xenv]] كمان. لو عايز الكلام حرفي استخدم [[/L]].

مع pipe: [[tasklist | findstr /i node]] تفلتر ناتج أي أمر. findstr موجود في كل ويندوز من غير تسطيب، بس أبطأ وأقل من grep.`,
            when: "دوّر على ملف. فلتر output أمر.",
            mistakes: "الـ regex في findstr محدود جدًا مقارنة بـ grep. لـ regex معقد استخدم PowerShell Select-String."
          },
          teach: R`## الفكرة

[[findstr]] (من find string) بيدوّر على كلام جوه ملفات، ويطبع **السطور** اللي فيها الكلام ده. هنجرب سطور المثال على ملفات صغيرة، في CMD على ويندوز 11:

~~~text الملفات اللي اتجرب عليها
.env         PORT=3000 / DB_PORT=5432 / NODE_ENV=development
main.js      // TODO later
src\app.js   // todo: login / const x = 1 / // TODO fix api
app.log      INFO start / ERROR db down / INFO retry / ERROR db down again
~~~

---

## ١. [[findstr "PORT" .env]]

~~~cmd
findstr "PORT" .env
~~~

~~~text الناتج (اتشغّل فعلًا)
PORT=3000
DB_PORT=5432
~~~

- الكلمة الأول بين علامات تنصيص، والملف بعدها.
- طلع سطرين، لأن [[DB_PORT]] فيها [[PORT]] برضه: findstr بيدوّر على الكلام في أي حتة في السطر. لو عايز السطور اللي **بتبدأ** بيه بس: [[findstr /b "PORT" .env]] طبعت [[PORT=3000]] لوحده ([[/b]] من beginning).
- الحروف الكابيتال والسمول بتفرق افتراضيًا: [[findstr "port" .env]] مش هتلاقي حاجة هنا.

---

## ٢. [[findstr /s /i /n "TODO" *.js]]

~~~cmd
findstr /s /i /n "TODO" *.js
~~~

~~~text الناتج (اتشغّل فعلًا)
main.js:1:// TODO later
src\app.js:1:// todo: login
src\app.js:3:// TODO fix api
~~~

### الإضافات

| الإضافة | من | معناها |
|---|---|---|
| [[/s]] | subdirectories | دوّر في [[*.js]] هنا وفي كل الفولدرات اللي جوه |
| [[/i]] | ignore case | TODO و todo و Todo كلهم واحد |
| [[/n]] | number | اطبع رقم السطر |

### شكل كل سطر

[[src\app.js:3:// TODO fix api]] تلات حتت مفصولين بـ [[:]]: الملف، ورقم السطر، والسطر نفسه.

ومن غير [[/i]] جربتها: سطر [[// todo: login]] اختفى، لأن [[todo]] سمول.

---

## ٣. [[find /c "ERROR" app.log]]

~~~cmd
find /c "ERROR" app.log
~~~

~~~text الناتج (اتشغّل فعلًا)
---------- APP.LOG: 2
~~~

[[find]] أمر أبسط وأقدم من findstr. [[/c]] (من count) بيطبع **عدد** السطور اللي فيها الكلمة بدل السطور نفسها، وقبله اسم الملف بحروف كابيتال.

> متخلطش: [[/c]] في find معناها عدّ، أما في findstr فـ [[/c]] لوحدها مش معروفة (جربتها وطلع [[FINDSTR: /c ignored]])، والمعروف [[/c:"..."]] اللي تحت.

---

## ٤. فخ المسافة: [[/c:]]

~~~cmd
findstr "hello world" h.txt
~~~

~~~text الناتج (اتشغّل فعلًا)
say hello world
hello there
world peace
~~~

findstr فهم المسافة «أو»: أي سطر فيه hello **أو** world. عشان الجملة كاملة:

~~~cmd
findstr /c:"hello world" h.txt
~~~

~~~text الناتج (اتشغّل فعلًا)
say hello world
~~~

[[/c:]] معناها «دوّر على الكلام ده حرفيًا (literal)، كله زي ما هو بالمسافة».

---

## ٥. إضافات تانية اتجربت

| الأمر | طبع |
|---|---|
| [[findstr /v "INFO" app.log]] | سطرين الـ ERROR بس ([[/v]] السطور اللي **مفيهاش** الكلمة) |
| [[findstr "NOPE" app.log]] | مفيش ولا حرف، و [[errorlevel]] بقى 1 |

يعني لو مفيش نتيجة، findstr مش بيقولك «مالقيتش»، بيسكت بس.

---

### switches تانية

اتجربت على fruits.txt (apple و banana و Apple pie و cherry) و bin.dat (فيه [[hi]] وبعده بايتات 00 و 01):

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[findstr /o]] | اطبع مكان السطر بالبايت قبله | [[findstr /o "an" fruits.txt]] طلع [[7:banana]]: apple وسطرها الجديد 7 بايت |
| [[findstr /p]] | فوّت الملفات اللي فيها حروف مش مطبوعة | من غيره طلع [[bin.dat:1:hi]]، ومعاه ولا سطر و errorlevel 1 |
| [[findstr /b]] | الكلام في أول السطر | [[findstr /b "app" fruits.txt]] طلع [[apple]] بس، لأن Apple pie حرفها الأول كبير |
| [[findstr /e]] | الكلام في آخر السطر | [[findstr /e /i "pie" fruits.txt]] طلع [[Apple pie]] |
| [[findstr /l]] | النص حرفي مش regex | [[findstr "apple pie"]] من غير /c بيدوّر على apple **أو** pie (طلع سطرين)، و [[findstr /l /c:"apple pie" /i]] طلع [[Apple pie]] بس |
| [[findstr /f]] | خد أسامي الملفات من ملف | list.txt فيه fruits.txt و tabs.txt، و [[findstr /f:list.txt /m "a"]] طبع الاتنين |
| [[find /n]] | رقم السطر بين قوسين مربعين قبله | [[find /n "an" fruits.txt]] طبع [[---------- FRUITS.TXT]] وتحته banana والرقم 2 قبلها |

---

## الخلاصة

| عايز | اكتب |
|---|---|
| سطور فيها كلمة | [[findstr "PORT" .env]] |
| في كل الملفات والفولدرات | [[findstr /s /i /n "TODO" *.js]] |
| جملة فيها مسافة | [[findstr /c:"hello world" file]] |
| السطور اللي مفيهاش | [[findstr /v "INFO" app.log]] |
| عدد السطور | [[find /c "ERROR" app.log]] |
| فلتر ناتج أمر | [[tasklist | findstr node]] |

المقابل في bash: [[grep]] و [[grep -rin]] و [[grep -v]] و [[grep -c]].`,
          lines: [
            R`بيطبع كل سطر في [[.env]] فيه [[PORT]]، زي [[grep]] في bash. بيفرّق بين الكابيتال والسمول، فسطر [[port=1]] مش هيطلع. وخد بالك: مسافة جوه التنصيص معناها «أي كلمة منهم»، فـ [[findstr "PORT HOST"]] بيجيب سطور فيها PORT أو HOST، وللعبارة بالظبط استخدم [[/c:]].`,
            R`[[/s]] بيدوّر في [[*.js]] في الفولدر ده وكل الفولدرات اللي تحته، و [[/i]] (ignore case) يخلي [[todo]] و [[TODO]] زي بعض، و [[/n]] بيطبع رقم السطر. الناتج شكله [[sub\b.js:1:// TODO three]]: اسم الملف، ورقم السطر، والسطر نفسه، فتعرف تروح له على طول.`,
            R`[[find]] أمر أقدم وأبسط من [[findstr]]، و [[/c]] (count) بيطبع عدد السطور اللي فيها [[ERROR]] بدل السطور نفسها، في شكل [[---------- APP.LOG: 2]]. بيفرّق بين الحروف ([[/i]] يلغي ده)، والتنصيص حوالين الكلمة إجباري. ولو عايز الرقم لوحده ابعتله بالـ pipe: [[type app.log | find /c "ERROR"]].`,
          ],
          sol: R`[[findstr /s /i /n "TODO" *.js]] من فولدر المشروع بيطبع كل سطر فيه الكلمة بالشكل [[src\app.js:12:// TODO fix login]]: الملف، رقم السطر، والسطر نفسه. ولو عايز كذا نوع: [[findstr /s /i /n "TODO" *.js *.ts]].

أشهر فخ: [[findstr "hello world"]] بيدوّر على hello أو world، مش الجملة. للجملة استخدم [[/c:"hello world"]]. و [[/s]] بيدخل node_modules فهتلاقي نتايج كتير منه وبطء، فلتر بـ [[| findstr /v /i /c:"node_modules"]]. ولو مفيش ناتج خالص مش هيطبع أي رسالة.`
        },
        {
          cmd: "where",
          ref: [{ t: "Microsoft Learn: where", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/where" }],
          title: "البرنامج فين",
          desc: R`[[where]] بيدوّر على برنامج في كل الفولدرات اللي في الـ PATH (والفولدر الحالي)، ويطبع المسار الكامل لكل نسخة لقاها، زي [[which -a]] في bash. اللي في أول سطر هو اللي بيشتغل لما تكتب الاسم.

لو طلع أكتر من مسار، يبقى عندك أكتر من نسخة، وده سبب مشاكل زي «سطبت node 22 وبيقول 18». والـ PATH بيحدد الترتيب. ولو مفيش ولا نسخة بيطبع [[INFO: Could not find files for the given pattern(s).]] ويرجع errorlevel 1.

وفي السكربتات: [[where /q git]] من غير ما يطبع حاجة، و errorlevel بيقولك موجود (0) ولا لأ (1)، فتعمل [[where /q git || echo Install Git first]]. وخلي بالك إن [[where]] جوه PowerShell اختصار لحاجة تانية خالص (Where-Object)، هناك اكتب [[where.exe]].`,
          example: R`where node
where git`,
          try: "اعرف فين python عندك، ولو طلع أكتر من مسار يبقى عندك أكتر من نسخة.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[where notepad]] هيطبع كام سطر؟ وأنهي واحد بيشتغل لما تكتب [[notepad]]؟`, done: R`على ويندوز 11 تلات سطور: [[C:\Windows\System32\notepad.exe]] و [[C:\Windows\notepad.exe]] و [[...\WindowsApps\notepad.exe]] (اختصار Notepad الجديد من الـ Store). اللي فوق هو اللي بيشتغل لأن [[System32]] قبل [[C:\Windows]] في الـ PATH. ده نفس اللي بيحصل مع نسختين node أو python.`, sol: R`~~~cmd
where notepad
~~~

~~~text الناتج (ويندوز 11)
C:\Windows\System32\notepad.exe
C:\Windows\notepad.exe
C:\Users\ali\AppData\Local\Microsoft\WindowsApps\notepad.exe
~~~

٣ سطور على ويندوز 11: النسختين القديمتين، وفي الآخر «App Execution Alias» بتاع Notepad الجديد من الـ Store. [[where]] بيطبع بترتيب الـ PATH، و [[notepad]] بيشغّل أول واحد ([[System32]]). نفس الشكل بيطلع لما يبقى عندك نسختين node أو python، والفوق هو اللي بيكسب.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في PowerShell اكتب [[where cmd]] وبعدين [[where.exe cmd]].`, done: R`الأول مطبعش حاجة ومفيش error (في 7 و 5.1 [[where]] = [[Where-Object]]، [[(Get-Alias where).Definition]] بتقول كده)، والتاني طبع [[C:\Windows\System32\cmd.exe]].`, sol: R`~~~powershell
where cmd
(Get-Alias where).Definition
where.exe cmd
~~~

~~~text الناتج (pwsh 7، ونفس الكلام في 5.1)
Where-Object
C:\Windows\System32\cmd.exe
~~~

[[where cmd]] في PowerShell مطبعش حاجة ومفيش error: [[where]] هناك alias لـ [[Where-Object]] (فلتر)، فأخد [[cmd]] شرط فلترة على ولا حاجة. [[where.exe]] بالامتداد بيجبر PowerShell يشغّل البرنامج. نفس الفخ مع [[sc]] (= [[Set-Content]]) و [[curl]] في 5.1.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[where /?]] لاقي: الـ switch اللي بيطبع الحجم والتاريخ، واللي بيدوّر في فولدر واللي تحته بدل الـ PATH. جرّبهم على [[cmd]] و [[whoami.exe]].`, done: R`[[where /t cmd]] طبع الحجم والتاريخ والوقت والمسار في سطر، و [[where /r C:\Windows\System32 whoami.exe]] لقاه. و [[where note*]] اشتغل بالنجمة ولقى نسخ notepad.`, sol: R`~~~cmd
where /? | findstr /c:"/R " /c:"/T "
where /t cmd
where /r C:\Windows\System32 whoami.exe
where note*
~~~

~~~text الناتج
WHERE [/R dir] [/Q] [/F] [/T] pattern...
    /R       Recursively searches and displays the files that match the
    /T       Displays the file size, last modified date and time for all
    WHERE /R c:\windows *.exe *.dll *.bat
    WHERE /F /T *.dll
    339968   10/29/2026    8:07:22 PM  C:\Windows\System32\cmd.exe
C:\Windows\System32\whoami.exe
C:\Windows\System32\notepad.exe
C:\Windows\notepad.exe
C:\Users\ali\AppData\Local\Microsoft\WindowsApps\notepad.exe
~~~

[[/t]] = الحجم والتاريخ (مفيد تعرف أنهي نسخة أحدث)، و [[/r <فولدر>]] بيدوّر في الفولدر ده واللي تحته بدل الـ PATH. والنجمة شغالة في الاسم.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[need.bat]] بيتأكد إن [[git]] و [[node]] و [[npm]] موجودين، ويطبع [[missing: <اسم>]] للناقص، ويخرج 1 لو حاجة نقصت و 0 لو كله تمام. من غير ما يطبع مسارات.`, done: R`كل أداة [[where /q <اسم> || (echo missing: <اسم> & set MISSING=1)]]، وعلى جهاز ناقصه أداة طبع اسمها بس وكود 1، وبعد تسطيبها كود 0 ومفيش أي ناتج. [[where /q nosuchtool || echo missing tool]] طبع [[missing tool]].`, sol: R`~~~bat need.bat
@echo off
rem need.bat: are git, node and npm installed? prints only what is missing
setlocal
set "MISSING=0"
for %%T in (git node npm) do (
  where /q %%T || (echo missing: %%T & set "MISSING=1")
)
exit /b %MISSING%
~~~

~~~text الناتج (الجهاز عليه التلاتة)
~~~

ولا سطر وكود 0. وعشان أشوف حالة الناقص من غير ما أشيل حاجة، شغّلته بـ PATH فيه [[System32]] بس:

~~~cmd
set "PATH=%SystemRoot%\system32;%SystemRoot%"
call need.bat
echo code=%errorlevel%
~~~

~~~text الناتج
missing: git
missing: node
missing: npm
code=1
~~~

[[where /q]] مبيطبعش حاجة وبيرجّع 0 أو 1 بس، فـ [[||]] بتشتغل للناقص. و [[set "MISSING=1"]] جوه البلوك بتتقري صح في [[exit /b %MISSING%]] لأنها **برا** البلوك. ([[where /q nosuchtool || echo missing tool]] طبع [[missing tool]].)` },
            { lvl: 'تحدي', t: R`**مسألة:** في فولدر فيه [[mytool.bat]]: [[where mytool]] لقاه من غير [[.bat]]. إزاي؟ ولو عندك [[mytool.bat]] و [[mytool.exe]] جنب بعض، أنهي اللي بيشتغل؟ اعرف من [[echo %PATHEXT%]].`, done: R`[[where]] بيجرّب كل امتداد في [[PATHEXT]] بالترتيب ([[.COM;.EXE;.BAT;.CMD;...]])، فالفولدر الحالي والامتداد اتضافوا لوحدهم. ولما الاتنين موجودين، تشغيل [[mytool]] شغّل الـ [[.exe]] لأنه قبل [[.bat]] في [[PATHEXT]]، مع إن [[where mytool]] طبع [[mytool.bat]] الأول و [[mytool.exe]] تحته. يعني جوه نفس الفولدر، أول سطر في [[where]] مش دايمًا اللي بيشتغل: [[PATHEXT]] هو اللي بيحكم.`, sol: R`~~~cmd
echo %PATHEXT%
where mytool
mytool
~~~

~~~text الناتج (فولدر فيه mytool.bat بس)
.COM;.EXE;.BAT;.CMD;.VBS;.VBE;.JS;.JSE;.WSF;.WSH;.MSC;.CPL
C:\lab\t\mytool.bat
I am mytool.bat
~~~

بعد ما حطيت [[mytool.exe]] جنبه (نسخة من [[whoami.exe]] للتجربة):

~~~text الناتج
C:\lab\t\mytool.bat
C:\lab\t\mytool.exe
lab-pc\ali
~~~

CMD لما تكتب اسم من غير امتداد بيدوّر في الفولدر الحالي الأول وبعدين الـ PATH، وفي كل فولدر بيجرّب امتدادات [[PATHEXT]] بالترتيب، فـ [[.EXE]] بيكسب [[.BAT]] اللي جنبه. و [[where]] بيطبع الاتنين بترتيب أبجدي جوه الفولدر، فأول سطر **مش** هو اللي اشتغل. عشان تشغّل واحد بعينه اكتب الامتداد: [[mytool.bat]].` },
          ],
          deep: {
            why: R`سطبت برنامج والترمنال بيقول مش موجود، أو بيشغّل نسخة غير اللي سطبتها. where بيوريك كل نسخة في الـ PATH وبالترتيب، فتعرف المشكلة فين. زي [[which -a]] في bash.`,
            how: R`[[where node]] بيدوّر في الفولدر الحالي وبعدين في فولدرات الـ PATH بالترتيب، وبيجرّب الامتدادات اللي في [[%PATHEXT%]] زي [[.exe]] و [[.cmd]] و [[.bat]]، فـ [[where npm]] بيلاقي [[npm.cmd]] (وجنبه [[npm]] من غير امتداد، ده سكربت لـ bash مش لـ CMD).

لو الأمر موجود في أكتر من مكان بيطبعهم كلهم، والأول هو اللي بيشتغل.

[[where /r C:\tools node.exe]] بيدوّر جوه فولدر وكل اللي تحته بدل الـ PATH.

في السكربتات: [[where /q git]] مش بيطبع حاجة، بس بيرجّع errorlevel 0 لو لقاه و 1 لو لأ، فتكتب [[where /q git || echo Install Git first]].`,
            when: "تحقق إن برنامج متسطب ومكانه. النسخة اللي بتشتغل.",
            mistakes: "[[where]] في PowerShell اختصار لـ Where-Object فمش هيطبع حاجة. استخدم [[where.exe]] أو [[Get-Command]]."
          },
          teach: R`## الفكرة

لما تكتب [[node]] في الترمنال، CMD لازم يلاقي ملف [[node.exe]] في مكان ما على الديسك. [[where]] بيقولك هو لقاه فين، وبيطبع **كل** نسخة لقاها مش أول واحدة بس. اتجرب في CMD على ويندوز 11.

---

## ١. يعني إيه PATH؟

[[PATH]] متغير بيئة فيه لستة فولدرات مفصولين بـ [[;]]. لما تكتب اسم أمر مش من أوامر CMD الداخلية، CMD بيدوّر في الفولدر الحالي الأول، وبعدين في فولدرات الـ PATH **بالترتيب**، وأول ملف يلاقيه بالاسم ده هو اللي بيشتغل. وبيجرب الاسم بالامتدادات اللي في متغير [[PATHEXT]] ([[.COM;.EXE;.BAT;.CMD]] وغيرهم)، عشان كده بتكتب [[node]] مش [[node.exe]].

و [[where]] بيمشي على نفس الطريق ويطبع كل اللي لقاه.

---

## ٢. [[where node]] و [[where git]]

~~~cmd
where node
where git
~~~

~~~text الناتج (اتشغّل فعلًا)
C:\Program Files\nodejs\node.exe
C:\Program Files\Git\cmd\git.exe
~~~

نسخة واحدة من كل واحد، فمفيش لخبطة: [[node --version]] طبع [[v24.19.0]]، و [[git --version]] طبع [[git version 2.56.0.windows.1]].

---

## ٣. لما يطلع أكتر من سطر

~~~cmd
where python
~~~

~~~text الناتج (اتشغّل فعلًا)
C:\Users\ali\AppData\Local\Microsoft\WindowsApps\python.exe
C:\Users\ali\AppData\Local\Python\bin\python.exe
~~~

نسختين! اللي فوق هو اللي بيشتغل لما تكتب [[python]]، لأن فولدره جاي قبل التاني في الـ PATH. ولما كتبت [[python --version]] طبع [[Python 3.14.3]]، يعني الأولانية شغالة هنا (ده اختصار في فولدر WindowsApps، وعلى الجهاز ده بيشغّل Python حقيقي، والتفاصيل في الحل تحت). ولو طلع Python غير اللي انت سطّبته، المشكلة ترتيب الـ PATH.

### استثناء صغير

~~~text الناتج بتاع where code (اتشغّل فعلًا)
C:\Users\ali\AppData\Local\Programs\Microsoft VS Code\bin\code
C:\Users\ali\AppData\Local\Programs\Microsoft VS Code\bin\code.cmd
~~~

السطر الأول ملف [[code]] **من غير امتداد** (ده سكربت لـ Git Bash). CMD مش بيشغّل ملف من غير امتداد، فاللي بيشتغل فعلًا لما تكتب [[code]] في CMD هو [[code.cmd]] اللي تحته. يعني «أول سطر هو اللي بيشتغل» صح، بشرط يكون امتداده من [[PATHEXT]].

---

## ٤. لو مش موجود

~~~cmd
where nothing123
echo %errorlevel%
~~~

~~~text الناتج (اتشغّل فعلًا)
INFO: Could not find files for the given pattern(s).
1
~~~

ومعاه [[errorlevel]] بـ 1. والأوامر الداخلية زي [[cd]] و [[dir]] و [[cls]] بتطلع نفس الرسالة، لأنها جوه CMD نفسه ومش ملفات على الديسك.

---

## ٥. [[where /q]] في السكربتات

[[/q]] (من quiet) متطبعش أي حاجة، بس errorlevel يقول النتيجة:

~~~cmd
where /q nothing123 || echo Install it first
~~~

~~~text الناتج (اتشغّل فعلًا)
Install it first
~~~

[[||]] معناها «نفّذ اللي بعدي لو اللي قبلي فشل» (درس اربط أوامر). فالسطر ده بيطبع رسالة بس لو البرنامج مش موجود.

---

## ٦. دوّر في فولدر بنفسك: [[/r]] و [[/f]] و [[/t]]

اتجربت على فولدر فيه [[bin\run.bat]] و [[my tools\run.bat]] (فولدر اسمه فيه مسافة):

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[where /r]] | دوّر في الفولدر ده وكل اللي تحته بدل [[PATH]] | [[where /r . run.bat]] طبع [[C:\lab\bin\run.bat]] و [[C:\lab\my tools\run.bat]]. زي [[dir /s /b run.bat]] بس بيرجّع errorlevel 1 لو ملقاش، فينفع في [[if]] |
| [[where /f]] | حط كل مسار بين تنصيص | [[where /r . /f run.bat]] طبع [["C:\lab\bin\run.bat"]] و [["C:\lab\my tools\run.bat"]]: جاهز يتحط في أمر تاني أو [[for /f]] من غير ما المسافة تكسره |
| [[where /t]] | ضيف الحجم والتاريخ قبل كل مسار | [[where /r . /t run.bat]] طبع [[3   12/23/2026    1:07:30 PM  C:\lab\bin\run.bat]]: لما نسختين من نفس البرنامج في [[PATH]]، التاريخ يقولك أنهي الأحدث |

---

## الخلاصة

| عايز | اكتب |
|---|---|
| البرنامج ده فين | [[where node]] |
| عندي كام نسخة | [[where python]] (عدّ السطور) |
| موجود ولا لأ في سكربت | [[where /q git || echo Install Git]] |

| الترمنال | الأمر |
|---|---|
| CMD | [[where node]] |
| PowerShell | [[where.exe node]] أو [[Get-Command node]] |
| bash | [[which -a node]] أو [[type -a node]] |

> في PowerShell اكتب [[where.exe]] بالامتداد: [[where]] لوحدها هناك اختصار لـ [[Where-Object]]، وجربتها: [[where node]] في PowerShell مطبعتش ولا حاجة.`,
          lines: [
            R`بيدوّر على [[node]] في الفولدر الحالي وبعدين في كل فولدرات الـ PATH بالترتيب، ويطبع المسار الكامل لكل نسخة لقاها، زي [[which -a]] في bash. أول سطر هو اللي بيشتغل لما تكتب [[node]]. ولو مش لاقيه بيطبع [[INFO: Could not find files for the given pattern(s).]] والـ errorlevel يبقى 1.`,
            R`نفس الحكاية لـ [[git]]. لو طلعلك أكتر من سطر يبقى فيه أكتر من نسخة (مثلًا Git for Windows ونسخة جاية مع برنامج تاني)، والأولى هي اللي بتكسب. ده أول حاجة تعملها لما [[git --version]] يطلع رقم غير اللي سطبته.`,
          ],
          sol: R`[[where python]] بيطبع كل مسار في سطر، زي [[C:\Users\ali\AppData\Local\Programs\Python\Python313\python.exe]]، وممكن تحته [[C:\Users\ali\AppData\Local\Microsoft\WindowsApps\python.exe]]. لو سطّبت Python من python.org بالـ installer العادي، التاني ده مش Python حقيقي، ده اختصار بيفتح Microsoft Store، ولو هو الأول في الترتيب [[python]] هيفتحلك الـ Store بدل ما يشتغل. أما لو سطّبته من الـ Store أو بالـ Python install manager الجديد، فالاختصار ده هو Python الحقيقي: عندي طلع الأول، و [[python --version]] منه طبع [[Python 3.14.3]].

الحل إنك تقفل الاختصار من Settings، App execution aliases، أو تنزل مسار Python الحقيقي فوقه في الـ PATH. ولو طلع [[INFO: Could not find files for the given pattern(s).]] يبقى python مش في الـ PATH خالص، جرب [[where py]] (الـ launcher الرسمي).`
        },
        {
          cmd: "fc / comp",
          title: "قارن ملفين: fc سطر سطر و comp بايت بايت",
          desc: R`[[fc]] (File Compare) بيقارن ملفين ويطبع **الأجزاء اللي اختلفت** بس، زي [[diff]] في لينكس. و [[comp]] أقدم وأبسط: بيقارن بايت بايت ويقولك **مكان** أول اختلافات، ولو حجم الملفين مختلف بيقف على طول.

الاستخدام اليومي: [[fc old.env new.env]] تعرف إيه اللي اتغيّر في ملف إعدادات، و [[fc /n]] بأرقام السطور، و [[fc /c]] من غير ما تفرّق بين capital و small، و [[fc /w]] من غير ما المسافات تفرق، و [[fc /b]] لملفات مش نصية (صور، zip، exe).

والأهم في السكربتات: الـ errorlevel. [[fc]] بيرجّع 0 لو الملفين زي بعض، و 1 لو مختلفين، و 2 لو ملف مش موجود. فـ [[fc a b >nul && echo same]] اختبار جاهز.`,
          example: R`fc old.env new.env
fc /n old.env new.env
fc /c /w old.env case.env
fc /b a.bin b.bin
comp a.bin b.bin /a /m
fc old.env same.env >nul && echo same || echo different`,
          try: R`اعمل [[old.env]] فيه [[PORT=3000]] و [[DEBUG=0]]، وانسخه [[new.env]] وغيّر البورت وزوّد سطر [[CACHE=1]]. شغّل [[fc /n old.env new.env]] واقرا كل بلوك [[*****]] معناه إيه، وبعدين [[echo %errorlevel%]].`,
          teach: R`## الفكرة

عندك ملفين شبه بعض (إعدادات قبل وبعد، لوج النهارده وامبارح، نسختين من سكربت) وعايز تعرف إيه اللي اختلف من غير ما تقراهم سطر سطر. ويندوز فيه أمرين:

| الأمر | بيقارن إزاي | بيطبع إيه |
|---|---|---|
| [[fc]] | سطر سطر (أو بايت بايت بـ [[/b]]) | البلوكات اللي اختلفت، بالسطر اللي قبلها واللي بعدها |
| [[comp]] | بايت بايت | مكان كل بايت مختلف (لحد 10)، ولو الحجم مختلف بيقف |

جهّزت الملفات دي في [[C:\lab]] (اتشغّل على ويندوز 11، cmd.exe من غير Admin):

~~~text الملفات
old.env    PORT=3000 / DEBUG=0 / NAME=shop
new.env    PORT=8080 / DEBUG=0 / NAME=shop / CACHE=1
case.env   زي old بس NAME=Shop (S كبيرة)
space.env  زي old بس "DEBUG=0   " (مسافات في آخر السطر)
same.env   نسخة من old.env
a.bin      ABCDEFGH
b.bin      ABCDXFGH
~~~

---

## ١. [[fc old.env new.env]]: إيه اللي اتغيّر؟

~~~text الناتج (اتشغّل فعلًا)
Comparing files old.env and NEW.ENV
***** old.env
PORT=3000
DEBUG=0
***** NEW.ENV
PORT=8080
DEBUG=0
*****

***** old.env
***** NEW.ENV
CACHE=1
*****
~~~

اقراه كده:

- كل اختلاف ليه **بلوك** بيبدأ بـ [[***** الملف الأول]] وبعده سطوره، وبعدين [[***** الملف التاني]] وسطوره، وبيقفل بـ [[*****]] لوحدها.
- البلوك الأول: [[PORT]] اتغيّر. [[DEBUG=0]] ظهر في الناحيتين لأنه السطر اللي **بعد** الاختلاف: [[fc]] بيطبعه عشان تعرف الاختلاف خلص فين (ده اسمه سطر «إعادة المزامنة»). ولو فيه سطر **قبل** الاختلاف بيطبعه هو كمان: ملفين [[HOST=a / PORT=1 / NAME=x]] و [[HOST=a / PORT=2 / NAME=x]] طلّعوا التلات سطور في كل ناحية.
- البلوك التاني: ناحية old فاضية وناحية new فيها [[CACHE=1]]، يعني السطر ده **اتزوّد** في new.
- اسم الملف التاني بيطلع CAPITAL ([[NEW.ENV]]): ده شكل [[fc]] بس، مش اسم الملف اتغيّر.

---

## ٢. [[fc /n]]: بأرقام السطور

~~~text الناتج (اتشغّل فعلًا)
***** old.env
    1:  PORT=3000
    2:  DEBUG=0
***** NEW.ENV
    1:  PORT=8080
    2:  DEBUG=0
*****

***** old.env
***** NEW.ENV
    4:  CACHE=1
*****
~~~

دلوقتي تعرف إن [[CACHE=1]] في السطر 4 من new، فتروحله في المحرر على طول.

---

## ٣. [[fc /c]] و [[fc /w]]: اختلافات مش فارقة معاك

[[case.env]] فرقه حرف S كبير، و [[space.env]] فرقه مسافات في آخر سطر. [[fc]] العادي شايفهم مختلفين (errorlevel 1)، بس مع الـ switch المناسب:

~~~text الناتج (اتشغّل فعلًا)
fc old.env case.env >nul      → el=1
fc /c old.env case.env        → FC: no differences encountered   el=0
fc old.env space.env >nul     → el=1
fc /w old.env space.env       → FC: no differences encountered   el=0
~~~

- [[/c]] (case): [[shop]] و [[Shop]] واحد.
- [[/w]] (white space): المسافات والـ tabs المتتالية بتبقى مسافة واحدة، واللي في أول وآخر السطر بتتشال.

ودول بيتجمعوا: [[fc /c /w]].

---

## ٤. [[fc /b]] لأي ملف مش نص

~~~text الناتج (اتشغّل فعلًا)
Comparing files a.bin and B.BIN
00000004: 45 58
~~~

كل سطر: **مكان** البايت (بالـ hex، من 0)، وبعدين قيمته في الأول وقيمته في التاني بالـ hex. [[45]] هي [[E]] و [[58]] هي [[X]]، والمكان 4 يعني الحرف الخامس. [[fc]] بيختار binary لوحده لو الامتداد [[.exe]] أو [[.com]] أو [[.sys]] أو [[.obj]] أو [[.lib]] أو [[.bin]]، ولأي امتداد تاني اكتب [[/b]] بنفسك: نفس الملفين باسم [[a.txt]] و [[b.txt]] طلعوا سطرين نص كاملين، ومع [[/b]] طلعوا [[00000004: 45 58]].

---

## ٥. [[comp a.bin b.bin /a /m]]

~~~text الناتج (اتشغّل فعلًا)
Comparing a.bin and b.bin...
Compare error at OFFSET 4
file1 = E
file2 = X
~~~

- من غير [[/a]] القيم بتطلع hex ([[file1 = 45]])، و [[/a]] بيطبعها حروف، و [[/d]] أرقام عشري ([[115]] و [[83]]).
- [[/m]] مهم: من غيره [[comp]] بيسأل [[Compare more files (Y/N) ?]] ويستنى، فالسكربت يقف.
- [[OFFSET]] بالـ hex: في old و case الاختلاف عند [[OFFSET 19]] يعني البايت رقم 25 عشري (11 بايت للسطر الأول + 9 للتاني + 5 لـ [[NAME=]]).
- [[/l]] بيقولك رقم السطر بدل المكان: [[Compare error at LINE 3]].
- لو الحجم مختلف: [[Files are different sizes.]] ومبيقارنش خالص. ده أكبر فرق بينه وبين [[fc]].

---

## ٦. في سكربت: الـ errorlevel

~~~cmd
fc old.env same.env >nul && echo same || echo different
~~~

~~~text الناتج (اتشغّل فعلًا)
same
~~~

| الحالة | [[fc]] بيرجّع | جربته |
|---|---|---|
| زي بعض | 0 | [[FC: no differences encountered]] |
| مختلفين | 1 | البلوكات |
| ملف مش موجود | 2 | [[FC: cannot open NOTHERE.ENV - No such file or folder]] |

و [[>nul]] بيخفي البلوكات عشان السكربت يهمه الرقم بس.

---

## كل الـ switches المهمة

| الـ switch | بيعمل إيه | اللي طلع عندي |
|---|---|---|
| [[fc /a]] | يختصر البلوك الطويل: أول سطر و [[...]] وآخر سطر | [[a]] ثم [[...]] ثم [[f]] بدل 6 سطور |
| [[fc /b]] | مقارنة بايت بايت | [[00000004: 45 58]] |
| [[fc /c]] | يتجاهل capital و small | [[Shop]] = [[shop]] |
| [[fc /l]] | يقارن كنص حتى لو الامتداد binary | على [[a.bin]] فضل يطبع بايتات ([[00000004: 45 58]])، فمتعتمدش عليه مع [[.bin]] |
| [[fc /n]] | أرقام السطور | [[    4:  CACHE=1]] |
| [[fc /u]] | الملفين Unicode (UTF-16) | من غيره ملف UTF-16 طلع حروف مقطّعة ([[=]] و [[1]] كل واحد في سطر)، ومعاه [[PORT=1]] و [[PORT=2]] |
| [[fc /w]] | يتجاهل المسافات الزيادة | [[DEBUG=0   ]] = [[DEBUG=0]] |
| [[comp /a]] | القيم حروف | [[file1 = E]] |
| [[comp /d]] | القيم أرقام عشري | [[file1 = 115]] |
| [[comp /l]] | رقم السطر بدل الـ offset | [[Compare error at LINE 3]] |
| [[comp /n=2]] | يقارن أول 2 سطر بس | [[Files compare OK]] لأن الاختلاف في سطر 3 |
| [[comp /c]] | يتجاهل capital و small | [[Files compare OK]] |
| [[comp /m]] | ميسألش «Compare more files» | السكربت كمّل لوحده |

وفيه [[fc /lb5]] (أقصى عدد سطور مختلفة متتالية قبل ما يستسلم، الافتراضي 100) و [[fc /2]] (عدد السطور اللي لازم تتطابق عشان يعتبر الاختلاف خلص)، و [[fc *.env old.env]] بيقارن كل ملف [[.env]] بـ old واحد واحد.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| إيه اللي اتغيّر بين نسختين | [[fc /n a b]] |
| من غير capital/مسافات | [[fc /c /w a b]] |
| ملف مش نص | [[fc /b a b]] |
| أول بايت مختلف وفين | [[comp a b /m]] |
| شرط في سكربت | [[fc a b >nul && ...]] |

في PowerShell [[fc]] اختصار لـ [[Format-Custom]] مش للأمر ده: اكتب [[fc.exe]]، والمقارنة الحديثة هناك [[Compare-Object (Get-Content a) (Get-Content b)]].`,
          lines: [
            R`بيقارن الملفين سطر سطر ويطبع كل اختلاف في بلوك: سطور الأول تحت [[***** old.env]] وسطور التاني تحت [[***** NEW.ENV]]، ومعاهم السطر اللي بعد الاختلاف عشان تعرف رجعوا يتطابقوا فين.`,
            R`[[/n]] بيحط رقم السطر قبل كل سطر في البلوكات ([[    4:  CACHE=1]])، فتعرف تروح فين في المحرر بدل ما تدوّر.`,
            R`[[/c]] بيخلي [[Shop]] و [[shop]] واحد، و [[/w]] بيتجاهل المسافات الزيادة. مع الاتنين [[old.env]] و [[case.env]] طلعوا [[FC: no differences encountered]] والـ errorlevel بقى 0.`,
            R`[[/b]] بيقارن بايت بايت ويطبع لكل بايت مختلف مكانه وقيمته في الملفين بالـ hex: [[00000004: 45 58]] يعني البايت الخامس كان [[E]] وبقى [[X]].`,
            R`[[comp]] بيقول مكان أول اختلافات ([[Compare error at OFFSET 4]])، و [[/a]] بيطبع القيم حروف ([[file1 = E]] و [[file2 = X]])، و [[/m]] بيمنعه يسأل [[Compare more files (Y/N) ?]] ويوقف السكربت.`,
            R`[[>nul]] بيخفي ناتج [[fc]]، و [[&&]] بيشغّل [[echo same]] لو رجّع 0 (الملفين زي بعض)، و [[||]] بيشغّل [[echo different]] لو رجّع 1 أو 2. ده شكل الاختبار في أي سكربت.`,
          ],
          deep: {
            why: R`قبل ما ترفع إعدادات جديدة لسيرفر، أو لما حاجة باظت بعد تعديل، أول سؤال «إيه اللي اتغيّر؟». [[fc]] بيجاوب في ثانية من غير ما تسطّب حاجة، وموجود على أي ويندوز حتى السيرفر اللي مفيهوش Git ولا VS Code.`,
            how: R`[[fc]] بيقرا الملفين في buffer (الافتراضي 100 سطر، [[/lb]] بيغيّره)، ولما يلاقي سطر مختلف بيدوّر قدام على أول مكان يتطابق فيه سطرين متتاليين ([[/nnnn]]، الافتراضي 2) ويعتبر ده آخر الاختلاف. عشان كده بيطبع السطر اللي بعد الاختلاف. لو الاختلاف أطول من الـ buffer بيطبع [[Resync Failed.  Files are too different.]] ويقف. ونوع المقارنة بيتحدد من الامتداد: [[.exe .com .sys .obj .lib .bin]] binary، والباقي نص.

[[comp]] أبسط: بيقرا بايت بايت من الأول، ولو الحجمين مختلفين مبيبدأش، وبعد 10 اختلافات بيقول [[10 mismatches - ending compare]] (جربته على ملفين 300 سطر [[line]] و [[LINE]]: وقف بعد 10). والـ OFFSET بالـ hex دايمًا.`,
            when: R`[[fc]]: ملفات إعدادات وسكربتات ولوجات قبل وبعد، والتأكد إن نسخة باك أب زي الأصل ([[fc /b]])، وفي السكربت تعرف لو الناتج اتغيّر عن المرة اللي فاتت. [[comp]]: لما يهمك «فيه اختلاف فين بالظبط» في ملف binary صغير. وللتأكد إن ملف كبير زي التاني، الـ hash ([[certutil -hashfile]]) أسرع وأوضح.`,
            mistakes: R`تكتب [[fc]] في PowerShell فيشتغل [[Format-Custom]] (اكتب [[fc.exe]]). تنسى [[/m]] مع [[comp]] في سكربت فيقف مستني Y/N. تقرا [[OFFSET 19]] على إنه البايت 19 وهو hex (يعني 25). تقارن ملف UTF-16 من غير [[/u]] فتطلع حروف مقطّعة. تعتمد على [[fc /l]] مع امتداد [[.bin]]: جربته وفضل binary.`
          },
          practice: [
            { lvl: 'سريع', t: R`**مراجعة:** عندك [[config.ini]] و [[config.bak]]. اكتب أمر يقولك إيه اللي اتغيّر بأرقام السطور ومن غير ما الـ capital يفرق.`, done: R`كتبت [[fc /n /c config.ini config.bak]]، ولما جربته على ملفين فرقهم سطر واحد طلع بلوك واحد بالرقم.`, sol: R`~~~cmd
> config.bak echo HOST=localhost
>> config.bak echo PORT=3000
> config.ini echo host=localhost
>> config.ini echo PORT=4000
fc /n /c config.ini config.bak
~~~

~~~text الناتج (اتشغّل فعلًا)
Comparing files config.ini and CONFIG.BAK
***** config.ini
    1:  host=localhost
    2:  PORT=4000
***** CONFIG.BAK
    1:  HOST=localhost
    2:  PORT=3000
*****
~~~

الاختلاف الحقيقي في السطر 2 بس، و [[/n]] حط الأرقام. السطر 1 ظهر رغم إن [[/c]] خلّى [[host]] و [[HOST]] واحد: [[fc]] بيطبع السطر اللي **قبل** الاختلاف كمان كـ سياق (جربت ملفين سطرهم الأول [[HOST=a]] بالظبط في الاتنين وطلع برضه). عشان تتأكد إن [[/c]] اشتغل: لو الفرق الوحيد كان capital كان هيطبع [[FC: no differences encountered]]. والترتيب مش فارق: [[fc /c /n]] و [[fc config.ini config.bak /n /c]] طلّعوا نفس الناتج.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[comp old.env new.env /m]] و [[old.env]] 3 سطور و [[new.env]] 4. هيطبع إيه؟ وليه [[fc]] أحسن هنا؟`, done: R`توقعت [[Files are different sizes.]] من غير أي مقارنة، وجربت فطلعت كده، وعرفت إن [[fc]] بيطبع السطور المختلفة حتى لو الحجم مختلف.`, sol: R`~~~cmd
comp old.env new.env /a /l /m
echo %errorlevel%
~~~

~~~text الناتج (اتشغّل فعلًا)
Comparing old.env and new.env...
Files are different sizes.

1
~~~

[[comp]] بيقارن بايت بايت في نفس المكان، فلو الحجم مختلف مفيش معنى يكمّل عنده. وده بيحصل كل مرة سطر يتزوّد أو يتشال، يعني أغلب تعديلات الإعدادات. [[fc]] بيدوّر على المكان اللي الملفين يرجعوا يتطابقوا فيه، فبيطبع [[PORT]] اللي اتغيّر و [[CACHE=1]] اللي اتزوّد.` },
            { lvl: 'تطبيق', t: R`**ابني سكربت:** [[check-config.bat]] بيقارن [[app.env]] بنسخة مرجعية [[app.env.ref]]: لو زي بعض يطبع [[OK]]، ولو مختلفين يطبع الاختلاف بأرقام السطور ويخرج بكود 1، ولو ملف ناقص يطبع [[MISSING]] ويخرج بكود 2.`, done: R`السكربت طبع [[OK]] (كود 0) على نسختين زي بعض، والبلوك (كود 1) بعد ما غيّرت سطر، و [[MISSING]] (كود 2) بعد ما شلت المرجع.`, sol: R`~~~bat check-config.bat
@echo off
setlocal
fc app.env app.env.ref >nul 2>&1
set "rc=%errorlevel%"
if %rc%==0 echo OK& exit /b 0
if %rc%==2 echo MISSING& exit /b 2
fc /n app.env app.env.ref
exit /b 1
~~~

~~~text الناتج (اتشغّل فعلًا: 3 مرات)
OK
--- بعد ما غيّرت PORT في app.env
Comparing files app.env and APP.ENV.REF
***** app.env
    1:  PORT=9000
***** APP.ENV.REF
    1:  PORT=3000
*****

--- بعد ما مسحت app.env.ref
MISSING
~~~

- الـ errorlevel اتحفظ في [[rc]] على طول، لأن أي أمر بعد [[fc]] (حتى [[if]] على [[echo]]) ممكن يغيّره.
- أول [[fc]] صامت ([[>nul 2>&1]]) عشان نعرف الحالة بس، والتاني بيطبع البلوك للي بيقرا.
- [[echo OK& exit /b 0]] من غير مسافة قبل [[&]]، وإلا الـ OK هيتطبع بمسافة في آخره.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** نسخت صورة [[logo.png]] لـ [[logo-copy.png]]. اتأكد إنهم زي بعض بثلاث طرق: [[fc /b]] و [[comp /m]] والـ hash بـ [[certutil -hashfile]]. أنهي واحدة تستخدمها لملف 2 جيجا ليه؟`, done: R`التلاتة قالوا «زي بعض»، وكتبت إن الـ hash أحسن للملف الكبير لأنك بتحسبه مرة وتحفظه وتقارنه بعدين من غير ما الأصل يكون معاك.`, sol: R`~~~cmd
copy /y C:\Windows\Web\Screen\img100.jpg logo.png >nul
copy /y logo.png logo-copy.png >nul
fc /b logo.png logo-copy.png
comp logo.png logo-copy.png /m
certutil -hashfile logo.png SHA256 | findstr /v CertUtil
certutil -hashfile logo-copy.png SHA256 | findstr /v CertUtil
~~~

~~~text الناتج (اتشغّل فعلًا)
Comparing files logo.png and LOGO-COPY.PNG
FC: no differences encountered

Comparing logo.png and logo-copy.png...
Files compare OK

SHA256 hash of logo.png:
61643221d2f14be9e180e507d98abea29eebfb7472797342ec3e25073b7e4cad
SHA256 hash of logo-copy.png:
61643221d2f14be9e180e507d98abea29eebfb7472797342ec3e25073b7e4cad
~~~

[[fc /b]] و [[comp]] محتاجين الملفين جنب بعض في نفس اللحظة. الـ hash بيتحسب لكل ملف لوحده: تحسبه على السيرفر وتحسبه عندك بعد التنزيل وتقارن نص قصير. وده اللي مواقع التنزيل بتعمله (درس [[certutil -hashfile]]).` },
          ],
          ref: [
            { t: "Microsoft Learn: fc", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/fc" },
            { t: "Microsoft Learn: comp", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/comp" },
          ],
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
> a.txt echo PORT=3000
> b.txt echo PORT=8080
copy /y a.txt c.txt >nul
fc a.txt c.txt >nul
echo same=%errorlevel%
fc a.txt b.txt >nul
echo diff=%errorlevel%
fc a.txt nothere.txt >nul 2>&1
echo missing=%errorlevel%
comp a.txt b.txt /a /m
exit /b 0`, expect: [R`same=0`, R`diff=1`, R`missing=2`, R`Compare error at OFFSET 5`, R`file1 = 3`] },
          ],
          sol: R`[[fc /n old.env new.env]] طبع بلوكين: الأول فيه [[1:  PORT=3000]] قصاد [[1:  PORT=8080]] ومعاهم [[2:  DEBUG=0]] (السطر اللي بعد الاختلاف)، والتاني ناحية old فاضية وناحية new فيها [[4:  CACHE=1]]. و [[echo %errorlevel%]] بعده طبع [[1]]: الملفين مختلفين. لو قارنت old بنسخة منه بيطبع [[FC: no differences encountered]] والكود 0.`
        },
        {
          cmd: "sort",
          title: "رتّب السطور: sort و /r و /+n و /unique و /o",
          desc: R`[[sort]] بياخد سطور (من ملف أو من [[|]]) ويطبعها مترتبة أبجديًا. [[sort app.log]] بيرتب ملف، و [[dir /b | sort /r]] بيرتب ناتج أمر بالعكس.

أهم الـ switches: [[/r]] بالعكس، و [[/+12]] يبدأ المقارنة من الحرف رقم 12 (ترتّب لوج بعمود في النص)، و [[/unique]] يشيل السطور المكررة، و [[/o out.txt]] يكتب الناتج في ملف (وينفع يكون نفس الملف اللي بيترتب).

فخّين: [[sort]] بيرتب **نص** مش أرقام ([[10]] قبل [[9]])، ومش بيفرّق بين capital و small خالص. ولو Git متسطب ومساره في الـ PATH قبل System32، [[sort]] بتاع Git بيشتغل مكانه ويرفض [[/r]].`,
          example: R`sort app.log
sort /r app.log
sort /+12 app.log
sort /unique fruits.txt
sort app.log /o sorted.log
type app.log | find "ERROR" | sort /r`,
          try: R`اعمل [[fruits.txt]] فيه [[banana]] و [[Apple]] و [[cherry]] و [[apple]] و [[banana]] و [[10]] و [[9]] و [[100]]، ورتّبه بـ [[sort]] ثم [[sort /r]] ثم [[sort /unique]]. ليه [[10]] جه قبل [[9]]؟ وراحت أنهي apple في [[/unique]]؟`,
          teach: R`## الفكرة

[[sort.exe]] بيقرا كل السطور، يرتبها، ويطبعها. مش بيغيّر الملف الأصلي إلا لو قلتله بـ [[/o]]. جهّزت ملفين في [[C:\lab]] (cmd.exe على ويندوز 11):

~~~text app.log
2026-12-01 ERROR db down
2026-11-30 INFO start
2026-12-02 WARN slow
2026-11-29 ERROR disk
~~~

~~~text fruits.txt
banana / Apple / cherry / apple / banana / 10 / 9 / 100   (كل كلمة في سطر)
~~~

---

## ١. [[sort fruits.txt]]

~~~text الناتج (اتشغّل فعلًا)
10
100
9
apple
Apple
banana
banana
cherry
~~~

حاجتين لازم تفهمهم:

- **نص مش أرقام:** بيقارن حرف حرف، و [[1]] قبل [[9]]، فـ [[10]] و [[100]] قبل [[9]]. الحل في ملفاتك: اكتب الأرقام بنفس العرض ([[002]] و [[009]] و [[010]] و [[100]] اترتبوا صح لما جربت)، أو رتّب بـ PowerShell ([[Sort-Object {[int]$_}]]).
- **مش بيفرّق capital و small:** [[sort /?]] نفسه بيقول [[The sort is always case insensitive.]] فـ [[apple]] و [[Apple]] متساويين، وترتيبهم بينهم مش مضمون.

---

## ٢. [[sort /r]]: بالعكس

~~~text الناتج (اتشغّل فعلًا: sort /r app.log)
2026-12-02 WARN slow
2026-12-01 ERROR db down
2026-11-30 INFO start
2026-11-29 ERROR disk
~~~

لأن التاريخ مكتوب [[YYYY-MM-DD]]، الترتيب الأبجدي هو نفسه الترتيب الزمني، و [[/r]] بيجيب الأحدث فوق. (لو التاريخ [[DD/MM/YYYY]] مكنش هينفع: درس «[[%time%]] فيه مسافة و [[%date%]] فيه /».)

---

## ٣. [[sort /+n]]: رتّب من عمود معين

[[/+12]] يعني «ابدأ المقارنة من الحرف رقم 12». في [[app.log]] الحرف 12 هو أول المستوى ([[ERROR]] أو [[INFO]] أو [[WARN]]):

~~~text الناتج (اتشغّل فعلًا: sort /+12 app.log)
2026-12-01 ERROR db down
2026-11-29 ERROR disk
2026-11-30 INFO start
2026-12-02 WARN slow
~~~

السطور اترتبت بالمستوى، والتاريخ اتجاهل. العدّ من 1 مش من 0، و [[/+0]] بيطلّع [[Sort position must be greater than zero.]] وكود 1. والسطر الأقصر من n بييجي الأول.

---

## ٤. [[sort /unique]]: من غير تكرار

~~~text الناتج (اتشغّل فعلًا)
10
100
9
apple
banana
cherry
~~~

8 سطور بقوا 6 ([[sort /unique fruits.txt | find /c /v ""]] طبع [[6]]). [[banana]] التاني راح، و [[Apple]] راح كمان لأنه «نفس» [[apple]] عند sort. لو الـ capital فارق معاك متستخدمش [[/unique]].

---

## ٥. [[sort /o]]: اكتب في ملف

~~~cmd
sort app.log /o sorted.log
~~~

مبيطبعش حاجة، والملف [[sorted.log]] فيه السطور مترتبة. الفرق عن [[sort app.log > sorted.log]]: [[/o]] بيقرا الملف كله الأول وبعدين يكتب، فينفع **نفس الملف**: [[sort f2.txt /o f2.txt]] رتّبه مكانه. أما [[sort f2.txt > f2.txt]] فالـ [[>]] بيفضّي الملف ويمسكه قبل ما sort يقراه: sort طلّع [[The process cannot access the file because it is being used by another process.]] والملف بقى 0 بايت.

---

## ٦. في pipe

~~~cmd
type app.log | find "ERROR" | sort /r
~~~

~~~text الناتج (اتشغّل فعلًا)
2026-12-01 ERROR db down
2026-11-29 ERROR disk
~~~

[[find]] بيسيب سطور ERROR، و [[sort /r]] يرتبهم الأحدث فوق. sort لازم يقرا **كل** السطور قبل ما يطبع أول سطر، فمع ناتج مالوش آخر ([[ping -t]]) مش هيطبع حاجة أبدًا.

---

## الفخ: sort تاني في الـ PATH

لو Git for Windows متسطب واخترت «Use Git and optional Unix tools from the Command Prompt»، فولدر [[C:\Program Files\Git\usr\bin]] بيتحط في الـ PATH، وفيه [[sort.exe]] بتاع لينكس. جربت أحطه قبل System32:

~~~text الناتج (اتشغّل فعلًا)
C:\Program Files\Git\usr\bin\sort.exe
C:\Windows\System32\sort.exe
sort: cannot read: /r: No such file or directory
el=2
~~~

[[where sort]] بيقولك مين الأول. الحل: اكتب المسار كامل [[C:\Windows\System32\sort.exe /r app.log]]، أو رجّع ترتيب الـ PATH. ونفس الحكاية بتحصل مع [[find]] (درس [[where]]).

---

## كل الـ switches

| الـ switch | بيعمل إيه | جربته |
|---|---|---|
| [[sort /r]] | بالعكس (Z لـ A) | الأحدث فوق في اللوج |
| [[sort /+n]] | يبدأ المقارنة من الحرف رقم n، زي [[/+12]] | رتّب بالمستوى |
| [[sort /unique]] | يشيل المكرر (من غير ما يفرّق capital) | 8 سطور بقوا 6 |
| [[sort /o]] | يكتب الناتج في ملف، ولو نفس الملف | [[sort f2.txt /o f2.txt]] |
| [[sort /l]] | [[/l C]]: ترتيب الـ C locale الأسرع | نفس الترتيب على ملفاتي |
| [[sort /m]] | كام كيلوبايت ذاكرة يستخدم | للملفات الضخمة بس |
| [[sort /t]] | فولدر الملفات المؤقتة لو الملف أكبر من الذاكرة | للملفات الضخمة بس |
| [[sort /rec]] | أقصى طول للسطر (الافتراضي 4096) | للسطور الطويلة جدًا |

والعربي: بعد [[chcp 65001]] ملف UTF-8 فيه [[محمد]] و [[أحمد]] و [[سارة]] و [[علي]] اترتب [[أحمد]] ثم [[سارة]] ثم [[علي]] ثم [[محمد]].`,
          lines: [
            R`بيطبع سطور [[app.log]] مترتبة أبجديًا من غير ما يغيّر الملف. ولأن التاريخ في أول السطر بشكل [[YYYY-MM-DD]]، الترتيب الأبجدي طلع هو الزمني.`,
            R`[[/r]] بيعكس الترتيب فالأحدث يطلع فوق: [[2026-12-02 WARN slow]] أول سطر.`,
            R`[[/+12]] بيبدأ المقارنة من الحرف رقم 12 في كل سطر (أول كلمة المستوى)، فالسطور اترتبت ERROR ثم INFO ثم WARN والتاريخ اتجاهل.`,
            R`[[/unique]] بيشيل السطور المتكررة بعد الترتيب، ولأن sort مش بيفرّق capital و small، [[Apple]] و [[apple]] اتحسبوا سطر واحد.`,
            R`[[/o sorted.log]] بيكتب الناتج في ملف بدل الشاشة، وبيقرا الأول وبعدين يكتب، فينفع تكتب على نفس الملف اللي بترتبه.`,
            R`[[find "ERROR"]] بيسيب سطور الأخطاء بس، و [[sort /r]] بيرتبهم الأحدث فوق. sort بيستنى لحد ما كل السطور توصله قبل ما يطبع.`,
          ],
          deep: {
            why: R`ترتيب السطور حاجة يومية: أسامي ملفات، لوج بالتاريخ، لستة إيميلات من غير تكرار، أو مقارنة لستتين بعد ما تترتبوا. [[sort]] موجود في كل ويندوز من غير ما تسطّب حاجة، وبيشتغل في pipe مع [[dir]] و [[findstr]] و [[type]].`,
            how: R`[[sort.exe]] بيقرا كل الـ input في الذاكرة (لحد 90٪ من الذاكرة الفاضية لو الدخل والخرج ملفات)، ولو أكبر بيرتب على أجزاء في ملفات مؤقتة ([[/t]]) وبعدين يدمجهم. المقارنة حسب الـ locale بتاع الجهاز ومن غير ما يفرّق capital، و [[/l C]] بيقارن بالترتيب الأبسط. [[/o]] بيفتح ملف الخرج بعد ما القراية تخلص، وده اللي بيخليه ينفع لنفس الملف.`,
            when: R`لوج مكتوب بتاريخ [[YYYY-MM-DD]] وعايز الأحدث فوق ([[/r]])، أو ترتيب بعمود جوه السطر ([[/+n]])، أو لستة من غير تكرار ([[/unique]])، أو ترتيب ملف مكانه ([[/o]]). للأرقام الحقيقية أو للـ CSV بعمود أو لترتيب يفرّق capital: PowerShell ([[Sort-Object]]).`,
            mistakes: R`تتوقع [[9]] قبل [[10]] (ده ترتيب نصوص). تستخدم [[/unique]] على لستة الـ capital فيها فارق فتخسر سطور. تكتب [[sort f.txt > f.txt]] فالملف يتفضّى. تنسى إن sort بتاع Git ممكن يكون قبل بتاع ويندوز في الـ PATH فـ [[/r]] تطلع [[cannot read: /r]]. تعدّ [[/+n]] من 0.`
          },
          practice: [
            { lvl: 'سريع', t: R`**مراجعة:** رتّب أسامي الملفات في الفولدر الحالي من Z لـ A، واكتبها في [[files.txt]].`, done: R`كتبت [[dir /b | sort /r /o files.txt]] (أو [[> files.txt]])، والملف فيه الأسامي بالعكس.`, sol: R`~~~cmd
dir /b | sort /r /o files.txt
type files.txt
~~~

~~~text الناتج (اتشغّل فعلًا، أول 4 سطور)
u2.txt
u1.txt
space.env
sorted.log
~~~

[[dir /b]] بيطبع الأسامي بس، و [[sort /r]] يعكسها، و [[/o files.txt]] يكتبها في ملف. خد بالك إن [[files.txt]] نفسه ممكن يظهر في اللستة المرة الجاية لأنه بقى ملف في الفولدر.` },
            { lvl: 'تطبيق', t: R`**صلّح:** [[nums.txt]] فيه [[10]] و [[9]] و [[100]] و [[2]]، و [[sort nums.txt]] طلّع [[10]] ثم [[100]] ثم [[2]] ثم [[9]]. خليه يطلع [[2]] و [[9]] و [[10]] و [[100]] من غير PowerShell.`, done: R`كتبت الأرقام بنفس العرض ([[002]] و [[009]] و [[010]] و [[100]]) فـ sort رتبهم صح، وعرفت ليه.`, sol: R`~~~cmd
(echo 010& echo 009& echo 100& echo 002)> pad.txt
sort pad.txt
~~~

~~~text الناتج (اتشغّل فعلًا)
002
009
010
100
~~~

sort بيقارن حرف حرف من الشمال. لما كل الأرقام بنفس العدد من الخانات، الترتيب الأبجدي بقى هو الترتيب العددي. ولو الأرقام جاية من برنامج ومش في إيدك تكتبها كده: [[powershell -NoProfile -c "Get-Content nums.txt | Sort-Object {[int]$_}"]].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** من [[app.log]] اطلع أسامي المستويات ([[ERROR]] و [[INFO]] و [[WARN]]) مرة واحدة لكل مستوى، مترتبة.`, done: R`طلع 3 سطور بالظبط: [[ERROR]] و [[INFO]] و [[WARN]].`, sol: R`~~~bat levels.bat
@echo off
(for /f "tokens=2" %%L in (app.log) do @echo %%L)> levels.tmp
sort /unique levels.tmp
del levels.tmp
~~~

~~~text الناتج (اتشغّل فعلًا)
ERROR
INFO
WARN
~~~

[[for /f "tokens=2"]] بياخد الكلمة التانية من كل سطر (المستوى)، والقوسين حوالين الـ for بيجمعوا ناتجها كله في ملف مؤقت، و [[sort /unique]] يرتب ويشيل التكرار.

ليه مش [[(for ...) | sort /unique]] على طول؟ جربتها: الكلام طلع [[ERROR ]] بمسافة في الآخر (طبعته بين قوسين مربعين عشان تبان). CMD بيعيد كتابة البلوك اللي على شمال الـ pipe ويحط مسافة قبل [[)]]، فـ [[echo]] بيطبعها. للعرض على الشاشة مش فارقة، بس لو هتقارن الناتج أو تحطه في متغير، الملف المؤقت أأمن. وفي نافذة CMD مباشرة اكتب [[%L]] بعلامة واحدة بدل [[%%L]].` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** [[sort f2.txt > f2.txt]] و [[sort f2.txt /o f2.txt]]. هيحصل إيه في كل واحدة؟ جرّب على نسخة.`, done: R`الأولى فضّت الملف (حجمه 0) مع رسالة [[The process cannot access the file]]، والتانية رتّبته مكانه، وعرفت إن [[>]] بيفضّي الملف قبل ما الأمر يبدأ.`, sol: R`~~~cmd
copy /y fruits.txt f2.txt >nul
sort f2.txt > f2.txt
for %f in (f2.txt) do @echo size=%~zf
copy /y fruits.txt f2.txt >nul
sort f2.txt /o f2.txt
type f2.txt
~~~

~~~text الناتج (اتشغّل فعلًا)
f2.txtThe process cannot access the file because it is being used by another process.
size=0
10
100
9
apple
Apple
banana
banana
cherry
~~~

CMD بيجهّز الـ [[>]] (يفتح الملف ويفضّيه ويمسكه للكتابة) **قبل** ما يشغّل sort، فـ sort مقدرش يفتحه أصلًا ([[The process cannot access the file]]) والملف فضل فاضي: بياناتك راحت. [[/o]] بيفتح ملف الخرج بعد ما يخلص قراية، فالترتيب في نفس الملف بيشتغل.` },
          ],
          ref: [
            { t: "Microsoft Learn: sort", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sort" },
          ],
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
(echo b& echo a& echo B& echo c)> s.txt
C:\Windows\System32\sort.exe /unique s.txt | find /c /v ""
C:\Windows\System32\sort.exe /r s.txt /o s.txt
set /p first=<s.txt
echo first=%first%
C:\Windows\System32\sort.exe /+0 s.txt
echo el=%errorlevel%`, expect: [R`3`, R`first=c`, R`Sort position must be greater than zero.`, R`el=1`] },
          ],
          sol: R`[[sort fruits.txt]] طلّع [[10]] و [[100]] و [[9]] ثم [[apple]] و [[Apple]] و [[banana]] مرتين و [[cherry]]: الأرقام اترتبت كنص (الـ [[1]] قبل الـ [[9]]). [[sort /r]] عكسهم ([[cherry]] فوق و [[10]] تحت). و [[sort /unique]] طلّع 6 سطور: [[banana]] التاني راح، و [[Apple]] راح كمان لأن sort مش بيفرّق capital و small، فشافه نفس [[apple]].`
        },
        {
          cmd: "certutil -hashfile",
          title: "بصمة ملف (hash) و base64 بـ certutil",
          desc: R`[[certutil]] أداة شهادات في ويندوز، بس أكتر استخدام ليها عند المبرمجين حاجتين: [[certutil -hashfile file SHA256]] بيطلّع **بصمة** الملف (hash)، و [[certutil -encode]] و [[-decode]] بيحوّلوا ملف لـ base64 وبالعكس.

البصمة نص ثابت الطول بيتغيّر خالص لو بايت واحد في الملف اتغيّر. فلما موقع يكتب «SHA256: cd2e…» جنب ملف تنزيل، بتحسب بصمة اللي نزل عندك وتقارن: لو زي بعض يبقى الملف وصل سليم ومحدش لعب فيه.

من غير خوارزمية بيستخدم SHA1، فاكتب [[SHA256]] دايمًا. والمتاح: [[MD5]] و [[SHA1]] و [[SHA256]] و [[SHA384]] و [[SHA512]].`,
          example: R`certutil -hashfile hello.txt SHA256
certutil -hashfile hello.txt MD5
certutil -hashfile hello.txt SHA256 | findstr /v CertUtil
certutil -encode hello.txt hello.b64
certutil -f -decode hello.b64 back.txt`,
          try: R`اعمل [[hello.txt]] فيه كلمة [[hello]] بـ [[echo hello> hello.txt]]، واحسب الـ SHA256 بتاعه. غيّر حرف واحد ([[echo hellO> hello.txt]]) واحسب تاني: كام حرف في البصمة فضل زي ما هو؟`,
          teach: R`## الفكرة

**الـ hash** (البصمة) دالة بتاخد ملف بأي حجم وتطلّع رقم ثابت الطول (SHA256 = 64 حرف hex). نفس الملف = نفس البصمة دايمًا، وأي تغيير ولو بايت = بصمة مختلفة تمامًا. ومن البصمة مينفعش ترجع للملف.

جهّزت [[hello.txt]] فيه [[hello]] وسطر جديد (7 بايت: 5 حروف + [[\r\n]]). اتشغّل في cmd.exe على ويندوز 11.

---

## ١. [[certutil -hashfile hello.txt SHA256]]

~~~text الناتج (اتشغّل فعلًا)
SHA256 hash of hello.txt:
cd2eca3535741f27a8ae40c31b0c41d4057a7a7b912b33b9aed86485d1c84676
CertUtil: -hashfile command completed successfully.
~~~

3 سطور: عنوان، والبصمة، وسطر «نجح». البصمة بتطلع small، فلو الموقع كاتبها CAPITAL قارن من غير ما تفرّق ([[find /i]]).

---

## ٢. الخوارزميات

| الأمر | طول البصمة | إمتى |
|---|---|---|
| [[certutil -hashfile hello.txt]] | 40 (SHA1 افتراضي) | متعتمدش عليه |
| [[certutil -hashfile hello.txt MD5]] | 32 | ملفات قديمة بتنشر MD5 بس، للتأكد من التنزيل مش للأمان |
| [[certutil -hashfile hello.txt SHA256]] | 64 | الافتراضي في أي حاجة جديدة |
| [[certutil -hashfile hello.txt SHA512]] | 128 | لو الموقع بينشره |

اللي طلع عندي: SHA1 [[aa5916ae7fd159a18b1b72ea905c757207e26689]]، و MD5 [[af5597c29467a96523a70787c319f4db]]. واسم الخوارزمية مش بيفرق capital ([[sha256]] اشتغل). أما اسم غلط زي [[SHA3]]:

~~~text الناتج (اتشغّل فعلًا)
CertUtil: -hashfile command FAILED: 0xd0000225 (NT: 0xc0000225 STATUS_NOT_FOUND)
CertUtil: The object was not found.
~~~

والـ errorlevel مش 1: طلع [[-805305819]]. وملف مش موجود طلّع [[0x80070002 (WIN32: 2 ERROR_FILE_NOT_FOUND)]] و errorlevel [[-2147024894]]. فالاختبار الصح في سكربت [[if errorlevel 1]] مش شغال هنا (الرقم سالب)؛ استخدم [[if not %errorlevel%==0]].

---

## ٣. البصمة لوحدها في متغير

~~~bat hash.bat
@echo off
for /f "skip=1 delims=" %%h in ('certutil -hashfile hello.txt SHA256 ^| findstr /v /c:"CertUtil"') do set "H=%%h"
echo H=%H%
~~~

~~~text الناتج (اتشغّل فعلًا)
H=cd2eca3535741f27a8ae40c31b0c41d4057a7a7b912b33b9aed86485d1c84676
~~~

- [[findstr /v /c:"CertUtil"]] بيشيل سطر «completed successfully».
- [[skip=1]] بيتخطى سطر العنوان، فالباقي البصمة بس.
- [[^|]]: الـ pipe جوه [[for /f]] لازم تتهرّب بـ [[^]] (درس [[for /f]]).

---

## ٤. [[certutil -encode]] و [[-decode]]: base64

base64 بيحوّل أي بايتات لحروف عادية (A-Z و a-z و 0-9 و + و /)، عشان تتحط في JSON أو إيميل أو متغير بيئة.

~~~text الناتج (اتشغّل فعلًا: certutil -encode hello.txt hello.b64 ثم type hello.b64)
Input Length = 7
Output Length = 70
CertUtil: -encode command completed successfully.
-----BEGIN CERTIFICATE-----
aGVsbG8NCg==
-----END CERTIFICATE-----
~~~

- [[aGVsbG8NCg==]] هي [[hello\r\n]] بالـ base64.
- certutil بيلفّها بسطرين [[BEGIN CERTIFICATE]] و [[END CERTIFICATE]] لأنها أداة شهادات. لو محتاج الـ base64 بس، شيل أول وآخر سطر ([[findstr /v CERTIFICATE hello.b64]]).
- لو ملف الخرج موجود بيرفض: [[CertUtil: The file exists.]] (errorlevel [[-2147024816]]). [[-f]] (force) بيكتب فوقه.

و [[certutil -f -decode hello.b64 back.txt]] رجّع الملف، و [[fc /b hello.txt back.txt]] قال [[FC: no differences encountered]].

---

## الأمان

- البصمة بتثبت إن الملف **زي** الأصل، مش إن الأصل نفسه سليم. لو الموقع اتخترق ممكن يغيّر الملف والبصمة مع بعض، فخد البصمة من مكان تاني لو تقدر (صفحة الإصدار على GitHub مثلًا).
- MD5 و SHA1 اتكسروا (ممكن حد يعمل ملفين بنفس البصمة قاصد)، فـ SHA256 للأمان.
- base64 **مش تشفير**: أي حد يفكّه في ثانية. متخبيش بيه باسورد.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| بصمة للمقارنة | [[certutil -hashfile file SHA256]] |
| البصمة بس | [[for /f "skip=1 delims=" ...]] مع [[findstr /v CertUtil]] |
| ملف لـ base64 | [[certutil -encode in out]] |
| base64 لملف | [[certutil -f -decode in out]] |

في PowerShell: [[Get-FileHash file]] (SHA256 افتراضي، والبصمة CAPITAL).`,
          lines: [
            R`بيحسب بصمة SHA256 للملف ويطبعها في سطر لوحدها بين سطر العنوان وسطر [[completed successfully]]. 64 حرف hex، وبتتغيّر خالص لو بايت واحد في الملف اتغيّر.`,
            R`نفس الحكاية بخوارزمية MD5: بصمة أقصر (32 حرف). استخدمها لو الموقع ناشر MD5 بس، وللتأكد من التنزيل مش للأمان.`,
            R`[[findstr /v CertUtil]] بيشيل سطر النجاح، فيفضل العنوان والبصمة، وده أنضف لو هتنسخها أو تقارنها بعينك.`,
            R`[[-encode]] بيكتب نسخة base64 من الملف في [[hello.b64]]، ملفوفة بسطرين [[BEGIN CERTIFICATE]] و [[END CERTIFICATE]]. لو [[hello.b64]] موجود بيرفض بـ [[The file exists.]].`,
            R`[[-decode]] بيرجّع الملف الأصلي من الـ base64، و [[-f]] بيكتب فوق [[back.txt]] لو موجود. بعدها [[fc /b]] قال إنه زي الأصل بالظبط.`,
          ],
          deep: {
            why: R`أي ملف بتنزّله (installer، أداة، ISO) ممكن يوصل بايظ أو متغيّر. البصمة بتأكدلك في ثانية إنه نفس الملف اللي صاحبه نشره، وده أول دفاع ضد ملفات متلعب فيها. و base64 بتحتاجه لما تحط ملف (صورة صغيرة، مفتاح، شهادة) جوه JSON أو متغير بيئة في CI.`,
            how: R`[[certutil]] بيقرا الملف كله ويحسب عليه الخوارزمية من مكتبة التشفير بتاعة ويندوز (CNG)، فالوقت بيكبر مع حجم الملف بس الذاكرة لأ. الـ errorlevel هو كود الخطأ بتاع ويندوز كرقم signed، عشان كده سالب ([[0x80070002]] = [[-2147024894]]). و [[-encode]] بيكتب الصيغة PEM (base64 بسطور 64 حرف بين BEGIN و END) لأن ده شكل ملفات الشهادات.`,
            when: R`بعد أي تنزيل من موقع بيكتب البصمة، وقبل ما ترفع ملف مهم وبعده (تحسب الاتنين وتقارن)، وفي سكربت باك أب يتأكد إن النسخة زي الأصل، أو تعرف لو ملف إعدادات اتغيّر من آخر مرة. و base64 لما خدمة بتطلب الملف كنص.`,
            mistakes: R`تنسى الخوارزمية فتطلع SHA1 وتقارنها بـ SHA256 فتقول «الملف بايظ». تقارن CAPITAL بـ small بـ [[==]] من غير [[/i]]. تختبر النجاح بـ [[if errorlevel 1]] والكود سالب. تفتكر base64 تشفير. تاخد البصمة من نفس الصفحة اللي ممكن تكون متخترقة.`
          },
          practice: [
            { lvl: 'سريع', t: R`**مراجعة:** احسب SHA256 لـ [[C:\Windows\System32\notepad.exe]] واطبع البصمة بس من غير السطرين التانيين.`, done: R`طلع سطر واحد 64 حرف hex، من غير [[SHA256 hash of]] ولا [[CertUtil:]].`, sol: R`~~~cmd
certutil -hashfile C:\Windows\System32\notepad.exe SHA256 | findstr /v /c:"hash of" /c:"CertUtil"
~~~

~~~text الناتج (اتشغّل فعلًا: البصمة بتختلف حسب نسخة ويندوز)
2d0b3948c1edc5c6a1d1f3e3658613252cfbbfa1b98b46cb7cc8e5bf2efb158f
~~~

[[findstr /v]] مع أكتر من [[/c:]] بيشيل أي سطر فيه **أي** كلمة منهم: سطر العنوان فيه [[hash of]]، وسطر النجاح فيه [[CertUtil]]. فاضل البصمة بس. البصمة عندك هتبقى مختلفة لو نسخة notepad مختلفة، وده بالظبط الفكرة.` },
            { lvl: 'تطبيق', t: R`**ابني سكربت:** [[verify.bat file expected]] بيحسب SHA256 للملف ويقارنه بالبصمة اللي اتكتبت (من غير ما يفرق capital): يطبع [[OK]] وكود 0، أو [[MISMATCH]] والبصمتين وكود 1.`, done: R`[[verify.bat hello.txt CD2ECA35...]] (CAPITAL) طبع OK، وبصمة غلط طبعت MISMATCH وكود 1.`, sol: R`~~~bat verify.bat
@echo off
setlocal
if "%~2"=="" echo usage: verify file sha256& exit /b 2
set "H="
for /f "skip=1 delims=" %%h in ('certutil -hashfile "%~1" SHA256 ^| findstr /v /c:"CertUtil"') do set "H=%%h"
if not defined H echo cannot hash %~1& exit /b 2
if /i "%H%"=="%~2" (echo OK& exit /b 0)
echo MISMATCH
echo   got:      %H%
echo   expected: %~2
exit /b 1
~~~

~~~text الناتج (اتشغّل فعلًا)
> verify.bat hello.txt CD2ECA3535741F27A8AE40C31B0C41D4057A7A7B912B33B9AED86485D1C84676
OK
> verify.bat hello.txt 0000
MISMATCH
  got:      cd2eca3535741f27a8ae40c31b0c41d4057a7a7b912b33b9aed86485d1c84676
  expected: 0000
> echo %errorlevel%
1
> verify.bat nothere.txt 0000
cannot hash nothere.txt
~~~

- [[if /i]] بيقارن من غير capital، لأن مواقع كتير بتكتب البصمة CAPITAL و certutil بيطبعها small.
- [[set "H="]] قبل الـ for و [[if not defined H]] بعده: لو الملف مش موجود مفيش سطر بصمة، فـ H يفضل فاضي ونطلع بكود 2 بدل ما نقارن فاضي.
- [["%~1"]] بين تنصيص عشان المسارات اللي فيها مسافات.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** غيّرت [[hello]] لـ [[hellO]] (حرف واحد). كام حرف في بصمة SHA256 هيفضل في نفس مكانه؟ جرّب.`, done: R`البصمة اتغيّرت كلها تقريبًا، وعرفت إن ده مقصود (اسمه avalanche effect).`, sol: R`~~~cmd
echo hello> h1.txt
echo hellO> h2.txt
certutil -hashfile h1.txt SHA256 | findstr /v /c:"hash of" /c:"CertUtil"
certutil -hashfile h2.txt SHA256 | findstr /v /c:"hash of" /c:"CertUtil"
~~~

~~~text الناتج (اتشغّل فعلًا)
cd2eca3535741f27a8ae40c31b0c41d4057a7a7b912b33b9aed86485d1c84676
cc640354410f9df4dd7b2dc2377c317d6cc0f91ffb40031015db3e4fce3e5505
~~~

حرف واحد اتغيّر (بت واحد تقريبًا) والبصمة اتغيّرت كلها؛ أي حرف بيفضل في مكانه صدفة (احتمال 1 من 16 لكل خانة). ده اللي بيخلي البصمة تكشف أي تعديل: مفيش «تعديل صغير بيدّي بصمة قريبة».` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[certutil -?]] (أو [[certutil -hashfile -?]]) اعرف الخوارزميات المسموحة، وجرّب [[SHA384]].`, done: R`لقيت قايمة الخوارزميات ([[MD2 MD4 MD5 SHA1 SHA256 SHA384 SHA512]])، و SHA384 طلّع بصمة 96 حرف.`, sol: R`~~~cmd
certutil -hashfile -? | findstr /i "HashAlgorithm MD5"
certutil -hashfile hello.txt SHA384 | findstr /v /c:"hash of" /c:"CertUtil"
~~~

~~~text الناتج (اتشغّل فعلًا)
  CertUtil [Options] -hashfile InFile [HashAlgorithm]
Hash algorithms: MD2 MD4 MD5 SHA1 SHA256 SHA384 SHA512
a279fdf4de5fc62c15063d4fef9bca0960699ce328f6d95bb5f3a116cb9d6b7bd371a90f9c3c493db89a08a128072f3c
~~~

الـ help بتاع أي أمر فرعي في certutil بيتطلب بـ [[-?]] بعده. MD2 و MD4 قدام جدًا ومكسورين، فمتستخدمهمش غير لو ملف قديم بيطلبهم.` },
          ],
          ref: [
            { t: "Microsoft Learn: certutil", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/certutil" },
          ],
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
<nul set /p "=hello"> h.txt
certutil -hashfile h.txt SHA256 | findstr /v /c:"hash of" /c:"CertUtil"
certutil -encode h.txt h.b64 >nul
findstr /v CERTIFICATE h.b64
certutil -hashfile nothere.txt SHA256 >nul
if not %errorlevel%==0 echo failed-as-expected`, expect: [R`2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824`, R`aGVsbG8=`, R`failed-as-expected`] },
          ],
          sol: R`[[certutil -hashfile hello.txt SHA256]] طلّع [[cd2eca3535741f27a8ae40c31b0c41d4057a7a7b912b33b9aed86485d1c84676]] (لملف فيه [[hello]] وسطر جديد). بعد [[echo hellO> hello.txt]] البصمة اتغيّرت كلها، ومفيش جزء منها فضل زي ما هو غير بالصدفة: ده المقصود، عشان أي تعديل ولو حرف يبان.`
        },
      ]
    },
    {
      t: "الربط والتوجيه",
      pre: ["cmd/type / more", "cmd/findstr"],
      l: 2,
      n: "نفس فكرة bash تقريبًا",
      time: R`حوالي نص ساعة`,
      goal: [R`توصّل ناتج أمر لأمر تاني أو لملف.`, R`تفصل الأخطاء عن الناتج، وتسكّت أمر بالكامل.`, R`تربط أوامر بشرط: التاني يشتغل لو الأول نجح، أو لو فشل.`],
      use: { prog: R`أي سكربت بيحفظ لوج أو بيقف عند أول خطأ بيستخدم دول.`, cs: R`لكل برنامج قناتين: الناتج (stdout) والأخطاء (stderr). نفس الفكرة في كل نظام تشغيل.` },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`لوج لسكربت`, what: R`شغّل أي سكربت بـ [[> log.txt 2>&1]] واتأكد إن الأخطاء في الملف. وبعدين جرّب الترتيب المقلوب [[2>&1 > log.txt]] (درس «2>&1 قبل ولا بعد >nul»). من درس [[| > >> 2>&1]].`, done: R`مع الترتيب الصح الشاشة فاضية والـ error جوه الملف، ومع المقلوب الـ error ظهر على الشاشة ومش في الملف، وكتبت السبب في سطر.`, sol: R`**هتشوف إيه:** نفس السكربت بترتيبين، وفين بيروح الـ error في كل مرة.

~~~bat job.bat
@echo off
echo step 1 ok
dir nofile
echo step 2 ok
~~~

~~~cmd
job.bat > log.txt 2>&1
type log.txt
job.bat 2>&1 > log2.txt
type log2.txt
~~~

~~~text الناتج (الترتيب الصح: الشاشة فاضية، والملف)
step 1 ok
 Volume in drive C has no label.
 Volume Serial Number is 1A2B-3C4D

 Directory of C:\lab

File Not Found
step 2 ok
~~~

~~~text الناتج (المقلوب: الشاشة، والملف)
File Not Found
step 1 ok
 Volume in drive C has no label.
 Volume Serial Number is 1A2B-3C4D

 Directory of C:\lab

step 2 ok
~~~

السبب في سطر: [[2>&1]] بينسخ مكان stream 1 **وقت ما بيتقرا**، فلازم ييجي بعد [[> log.txt]] عشان ينسخ «الملف» مش «الشاشة».` },
        { lvl: 'صغير', t: R`خطوات بتقف عند الغلط`, what: R`سطر واحد بـ [[&&]] و [[||]]: اعمل فولدر [[dist]] لو مش موجود، وانسخ فيه [[src\*.txt]]، واطبع «تم»، ولو أي خطوة فشلت اطبع «فشل» وكود 1. من درس [[&& و || و &]].`, done: R`في فولدر فيه [[src]] طبع «تم» وكود 0، ومن غير [[src]] طبع «فشل» وكود 1، وتشغيله مرتين ورا بعض مطلّعش [[already exists]].`, sol: R`**هتشوف إيه:** سطر واحد بيقف عند أول غلطة.

~~~bat ship.bat
@echo off
(if not exist dist\ mkdir dist) && copy src\*.txt dist\ >nul && echo done || (echo failed& exit /b 1)
~~~

~~~text الناتج (مرتين في فولدر فيه src، ومرة في فولدر مفيهوش)
done
done
failed
~~~

بأكواد 0 و 0 و 1، ومفيش [[already exists]] في التانية لأن [[if not exist dist\]] بيتخطى [[mkdir]]. الأقواس حوالين الـ [[if]] بتخلي [[&&]] تبص على نتيجة البلوك كله، و [[(echo failed& exit /b 1)]] بين أقواس عشان الخروج يحصل بس في حالة الفشل.` },
        { lvl: 'متوسط', t: R`فهرس ملفات المشروع`, what: R`سطر pipe واحد: كل ملفات المشروع بمساراتها ([[dir /s /b /a-d]])، من غير [[node_modules]] و [[.git]] ([[findstr /v /i /c:"\\node_modules\\" /c:"\\.git\\"]])، ومتترتبة ([[sort]])، في [[index.txt]]، وعددهم في آخر سطر. وبعدين انسخ الفهرس بـ [[clip]]. من دروس الوحدة ودرس [[dir]].`, done: R`[[index.txt]] متترتب ومفيهوش ولا [[node_modules]]، وآخر سطر فيه العدد ونفس الرقم بيطلع من [[find /c /v "" < index.txt]] ناقص ١، واللصق في Notepad طلّع نفس الملف.`, sol: R`**هتشوف إيه:** [[index.txt]] متترتب بكل ملفات المشروع وعددهم في آخر سطر، ومنسوخ في الـ clipboard.

~~~bat idx.bat
@echo off
cd /d "%~dp0proj"
(dir /s /b /a-d | findstr /v /i /c:"\\node_modules\\" /c:"\\.git\\" | sort) > ..\index.txt
for /f %%N in ('find /c /v "" ^< ..\index.txt') do >>..\index.txt echo %%N files
type ..\index.txt
find /c /v "" < ..\index.txt
clip < ..\index.txt
~~~

~~~text الناتج
C:\lab\proj\index.js
C:\lab\proj\src\a.js
C:\lab\proj\src\lib\b.js
3 files
4
~~~

٤ سطور = ٣ ملفات + سطر العدد. وطول الـ clipboard ([[(Get-Clipboard -Raw).Length]]) طلع نفس حجم [[index.txt]] بالبايت، يعني اتنسخ كله زي ما هو. هنا [[dir /s /b]] بيطبع مسارات كاملة فـ [[\\node_modules\\]] بتمسكها (عكس [[findstr /s]] اللي بيطبع نسبي). العدد اتحسب قبل ما سطره يتضاف، والـ [[^<]] جوه [[for /f]] عشان [[<]] تتبعت للأمر.` },
        { lvl: 'متوسط', t: R`[[run-logged.bat]]: شغّل أي أمر وسجّله`, what: R`[[run-logged.bat <أمر>]] بيضيف لـ [[run.log]] سطر بالتاريخ والأمر، وبعده ناتج الأمر وأخطاءه بالترتيب، وبعده [[exit=N]]، ويخرج بنفس كود الأمر. من دروس [[| > >> 2>&1]] و [[&& و || و &]].`, done: R`[[run-logged.bat dir nofile]]: الشاشة فاضية، والكود 1، واللوج فيه [[=== <التاريخ> dir nofile]] والهيدر و [[File Not Found]] و [[exit=1]]. وتشغيله تاني ضاف تحت القديم.`, sol: R`**هتشوف إيه:** أي أمر بيتسجّل بالتاريخ والناتج والكود، والشاشة فاضية.

~~~bat run-logged.bat
@echo off
rem run-logged.bat <command...> : output + errors into run.log, with a header line and the exit code
setlocal
set "LOG=%~dp0run.log"
>>"%LOG%" echo ==== %date% %time:~0,8% %*
call %* >>"%LOG%" 2>&1
set "RC=%errorlevel%"
>>"%LOG%" echo exit=%RC%
exit /b %RC%
~~~

~~~text الناتج: run-logged.bat dir nofile ثم run-logged.bat echo hello ثم type run.log
==== Wed 12/23/2026  4:03:39 dir nofile
 Volume in drive C has no label.
 Volume Serial Number is 1A2B-3C4D

 Directory of C:\lab

File Not Found
exit=1
==== Wed 12/23/2026  4:03:39 echo hello
hello 
exit=0
~~~

الشاشة مطبعتش حاجة، وكود التشغيلة الأولى 1 والتانية 0، والتانية اتضافت تحت الأولى ([[>>]] في كل السطور، مفيش [[>]] بيفضّي). كل سطر بيعمل إيه في حل التمرين 6 في درس [[| > >> 2>&1]].` },
        { lvl: 'كبير', t: R`[[buildlog.bat]]: build بلوجات بتتلف ونسخ للخطأ`, what: R`[[buildlog.bat <أمر>]] بيحتفظ بآخر ٣ لوجات ([[build-1.log]] الأحدث، والقديم بيتزق لـ [[-2]] و [[-3]] والأقدم بيتمسح)، وكل لوج فيه التاريخ والناتج كله والكود، ولو الأمر فشل بيطلّع سطور الخطأ بـ [[findstr /i]] وينسخها بـ [[clip]] عشان تلزقها لزميل، ويخرج بنفس الكود. ومن غير أمر: usage وكود 2. من كل دروس الوحدة.`, done: R`اتجرّب: من غير أمر [[usage]] وكود 2، و [[buildlog.bat cmd /c exit 0]] طبع [[build ok]] وكود 0، و [[buildlog.bat dir nofile]] طبع [[build FAILED exit=1 - error lines copied to clipboard]] والـ clipboard فيه [[File Not Found]]، وبعد ٤ تشغيلات فولدر [[logs]] فيه ٣ ملفات بس.`, ext: R`زوّد إنه يطبع الوقت اللي الأمر خده (من [[%time%]] قبل وبعد، وخد بالك من فخ [[08]] و [[09]] في درس «08 و 09 مش أرقام»)، ويكتب سطر ملخص في [[history.log]] لكل تشغيلة.`, sol: R`**هتشوف إيه:** آخر ٣ لوجات build محفوظين، ولو فشل سطور الخطأ في الـ clipboard جاهزة تلزقها.

~~~bat buildlog.bat
@echo off
rem buildlog.bat <command...> : keep the last 3 logs, copy error lines to the clipboard on failure
setlocal
if "%~1"=="" (echo usage: buildlog.bat command [args] & exit /b 2)
set "D=%~dp0logs"
if not exist "%D%\" mkdir "%D%"
if exist "%D%\build-3.log" del "%D%\build-3.log"
if exist "%D%\build-2.log" ren "%D%\build-2.log" build-3.log
if exist "%D%\build-1.log" ren "%D%\build-1.log" build-2.log
set "LOG=%D%\build-1.log"
> "%LOG%" echo === %date% %time:~0,8% %*
call %* >> "%LOG%" 2>&1
set "RC=%errorlevel%"
>> "%LOG%" echo exit=%RC%
if "%RC%"=="0" (echo build ok & exit /b 0)
findstr /i "error fail not found denied" "%LOG%" | findstr /v /b "===" | clip
echo build FAILED exit=%RC% - error lines copied to clipboard
exit /b %RC%
~~~

~~~text الناتج: من غير أمر، ثم cmd /c exit 0، ثم dir nofile
usage: buildlog.bat command [args]
build ok
build FAILED exit=1 - error lines copied to clipboard
~~~

بأكواد 2 و 0 و 1، والـ clipboard فيه [[File Not Found]]. وبعد تشغيلتين كمان ([[cmd /c exit 0]]):

~~~text dir /b logs\build-*.log ثم type logs\build-3.log
build-1.log
build-2.log
build-3.log
=== Wed 12/23/2026  4:03:49 dir nofile
 Volume in drive C has no label.
 Volume Serial Number is 1A2B-3C4D

 Directory of C:\lab

File Not Found
exit=1
~~~

**ترتيب البناء:** الدوران الأول (امسح [[-3]]، زق [[-2]] لـ [[-3]]، و [[-1]] لـ [[-2]]) بالترتيب ده بالظبط، وإلا [[ren]] بيفشل لأن الاسم موجود ([[A duplicate file name exists]]). وبعدين اللوج الجديد بـ [[>]]، والأمر بـ [[call %*]]. سطور الخطأ بـ [[findstr /i]] بكذا كلمة، و [[findstr /v /b "==="]] بيشيل سطر الهيدر لأن الأمر نفسه ممكن يكون فيه كلمة «error». ولو الأمر نجح مبنلمسش الـ clipboard.` },
        { lvl: 'فكرة', t: R`سطر سحري لشغلك`, what: R`فكّر في حاجة بتعملها كل يوم بكذا خطوة (تجيب لوج، تدوّر فيه، تنسخ السطر، تبعته)، وحوّلها لسطر واحد أو ملف صغير بالـ pipes والتوجيه و [[&&]]، يقف عند أول فشل ويقولك فشل فين. انت اللي بتختار الشغلانة.`, done: R`الشغلانة اللي كانت دقايق بقت أمر واحد، وجرّبته في حالة نجاح وحالة فشل وكل حالة طبعت رسالة مختلفة وكود مختلف، وفيه سطر شرح فوق كل خطوة.`, ext: R`خليه يكتب لوج بكل تشغيلة، واعمله اختصار [[doskey]] أو ملف في فولدر على الـ PATH عشان تشغّله من أي مكان.`, sol: R`**هتشوف إيه:** شغلانة يومية («افتح آخر لوج، دوّر على الأخطاء، انسخها لزميل») بقت أمر واحد بـ ٣ نتايج مختلفة.

نسخة نموذجية:

~~~bat lasterr.bat
@echo off
rem lasterr.bat: error lines of the newest log in srv\ -> clipboard (2 = no log, 1 = no errors, 0 = copied)
setlocal
rem 1) newest log: dir /b /o-d lists the newest first, take the first line
set "NEWEST="
for /f "delims=" %%F in ('dir /b /a-d /o-d "%~dp0srv\*.log" 2^>nul') do if not defined NEWEST set "NEWEST=%%F"
if not defined NEWEST (echo no log found in srv\ & exit /b 2)
rem 2) its error lines, 3) to the clipboard, or say there are none
findstr /i /n "error" "%~dp0srv\%NEWEST%" > "%TEMP%\lasterr.txt" || (echo %NEWEST%: no errors & exit /b 1)
clip < "%TEMP%\lasterr.txt" && echo %NEWEST%: errors copied && type "%TEMP%\lasterr.txt"
~~~

~~~text الناتج (٣ حالات)
app-2.log: errors copied
2:ERROR db timeout
app-3.log: no errors
no log found in srv\
~~~

بأكواد 0 (والـ clipboard فيه [[2:ERROR db timeout]]) و 1 و 2.

**ليه كده:** [[dir /o-d]] = الأحدث الأول، و [[if not defined NEWEST]] بياخد أول سطر بس. كل خطوة ليها رسالة وكود مختلف، فلو اتشغّل من Task Scheduler أو من سكربت تاني تعرف وقف فين. ولما تحطه في فولدر على الـ PATH يبقى [[lasterr]] من أي مكان.` },
      ],
      items: [
        {
          cmd: "| > >> 2>&1",
          ref: [{ t: "Microsoft Learn: Using command redirection operators", url: "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-xp/bb490982(v=technet.10)" }, { t: "Microsoft Learn: cmd", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd" }],
          title: "pipe وتوجيه",
          desc: R`نفس رموز bash بنفس المعنى تقريبًا. [[|]] (pipe) بتاخد ناتج الأمر اللي على الشمال وتديه للي على اليمين، فـ [[dir | findstr .env]] بتفلتر ناتج dir. و [[>]] بتكتب الناتج في ملف بدل الشاشة وبتمسح اللي كان فيه، و [[>>]] بتضيف في آخره.

كل برنامج ليه مخرجين: الناتج العادي رقمه 1، والأخطاء رقمها 2. [[2>]] بتوجّه الأخطاء بس، و [[2>&1]] معناها «ودّي الأخطاء لنفس مكان الناتج العادي»، فـ [[npm run build > build.log 2>&1]] بتحفظ كل حاجة في ملف واحد. والترتيب مهم: [[2>&1]] تيجي بعد [[>]]. و [[nul]] هو «اللا مكان» بتاع ويندوز (زي [[/dev/null]])، فـ [[2>nul]] بترمي رسايل الخطأ، و [[>nul 2>&1]] بترمي كل حاجة.

و [[| clip]] بتنسخ الناتج على الكليب بورد، زي [[pbcopy]] في الماك. ولو عايز تكتب الرمز نفسه في echo من غير ما يتفهم توجيه، حط قبله [[^]]: [[echo 5 ^> 3]] (درس رموز CMD).`,
          example: R`dir | findstr .env
npm run build > build.log 2>&1
dir not-here 2>nul
ipconfig | clip`,
          try: "انسخ ناتج [[ipconfig]] بـ clip والصقه في notepad.",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[dir nofile > log1.txt 2>&1]] و [[dir nofile 2>&1 > log2.txt]]. فين راح [[File Not Found]] في كل مرة؟`, done: R`في الأولى السطر جوه [[log1.txt]] والشاشة فاضية، وفي التانية [[File Not Found]] ظهر على الشاشة و [[log2.txt]] فيه الهيدر بس (أصغر). [[2>&1]] بينسخ مكان stream 1 **في اللحظة دي**، فلازم ييجي بعد [[>]].`, sol: R`~~~bat r1.bat
@echo off
dir nofile > log1.txt 2>&1
dir nofile 2>&1 > log2.txt
for %%F in (log1.txt log2.txt) do echo %%F=%%~zF
findstr /c:"File Not Found" log1.txt log2.txt
~~~

~~~text الناتج
File Not Found
log1.txt=176
log2.txt=160
log1.txt:File Not Found
~~~

أول سطر في الناتج جه من الأمر التاني: [[File Not Found]] طلع على الشاشة. التوجيه بيتقرا من الشمال لليمين: [[2>&1]] معناها «خلّي 2 يروح مكان ما 1 رايح **دلوقتي**». في الأولى 1 كان اتحوّل للملف فـ 2 راح وراه، وفي التانية 1 كان لسه الشاشة فـ 2 فضل على الشاشة وبعدين 1 بس اتحوّل. الفرق ١٦ byte = سطر الخطأ.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[echo hi > my file.txt]]. هيتعمل ملف اسمه إيه وفيه إيه؟`, done: R`ملف اسمه [[my]] (من غير امتداد) وجواه [[hi  file.txt]]: التوجيه أخد أول كلمة بعد [[>]] اسم ملف، والباقي رجع لـ [[echo]]. الصح [[echo hi> "my file.txt"]].`, sol: R`~~~cmd
echo hi > my file.txt
dir /b my*
type my
~~~

~~~text الناتج
my
hi  file.txt
~~~

CMD بياخد **كلمة واحدة** بعد [[>]] اسم ملف، والباقي بيرجع للأمر. فاتعمل ملف [[my]]، و [[echo]] طبع [[hi]] + المسافة اللي قبل [[>]] + [[file.txt]]. الصح: [[echo hi> "my file.txt"]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** عايز تكتب ناتج على نفس الملف اللي بتقراه. ابدأ بالأبسط: [[type names.txt > names.txt]]. حجم الملف بقى كام؟ وصلّحه.`, done: R`بقى [[0]] ومن غير ولا رسالة خطأ: [[>]] بيفضّي الملف **قبل** ما [[type]] يقراه. القاعدة: الناتج يروح ملف تاني ([[> names.new]]) وبعدين [[move /y names.new names.txt]].`, sol: R`~~~cmd
type names.txt > names.txt
for %F in (names.txt) do @echo %F=%~zF
~~~

~~~text الناتج
names.txt=0
~~~

الملف اتفضّى ومن غير ولا رسالة: CMD بيجهّز التوجيه (يفتح [[names.txt]] للكتابة = يفضّيه) **قبل** ما يشغّل [[type]]، فـ [[type]] لقاه فاضي. نفس الحاجة مع [[sort names.txt > names.txt]] أو [[findstr ... > نفس الملف]]. الصح:

~~~cmd
sort names.txt > names.new
move /y names.new names.txt
type names.txt
~~~

~~~text الناتج
ali
mona
zed
~~~` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** [[names.txt]] فيه [[zed]] و [[ali]] و [[mona]]. رتّبه وعدّ سطوره من غير [[type]]، بـ [[<]] بس.`, done: R`[[sort < names.txt]] طبع [[ali]] و [[mona]] و [[zed]]، و [[find /c /v "" < names.txt]] طبع [[3]] لوحده من غير اسم الملف.`, sol: R`~~~cmd
sort < names.txt
find /c /v "" < names.txt
~~~

~~~text الناتج
ali
mona
zed
3
~~~

[[<]] بيخلي الملف هو الـ stdin بتاع الأمر، فـ [[sort]] و [[find]] بيقروه كأنه اتكتب في الكيبورد. ولأن [[find]] ميعرفش اسم ملف هنا طبع الرقم لوحده، من غير هيدر [[---------- NAMES.TXT]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** في ملف bat: [[dir /b | nosuchcmd]] وبعده [[echo next line ran]]. شغّله من PowerShell بـ [[cmd /c .\p1.bat; $LASTEXITCODE]].`, done: R`طبع [['nosuchcmd' is not recognized as an internal or external command]] والسكربت **وقف**: [[next line ran]] متطبعتش و [[$LASTEXITCODE]] = 255. أمر مش موجود لوحده في سطر (من غير pipe) بيكمّل عادي. فاتأكد إن البرنامج اللي بعد [[|]] موجود ([[where /q]]) قبل ما تبني عليه.`, sol: R`~~~bat p1.bat
@echo off
dir /b | nosuchcmd
echo next line ran
~~~

~~~powershell
cmd /c .\p1.bat; $LASTEXITCODE
~~~

~~~text الناتج
'nosuchcmd' is not recognized as an internal or external command,
operable program or batch file.
255
~~~

[[next line ran]] متطبعتش: pipe لأمر مش موجود بيوقف الملف كله بكود 255. ونفس الأمر لوحده في سطر (من غير pipe) جرّبته في [[p2.bat]]: طبع الـ error وبعدين [[next line ran]] وكمّل. فلو سطرك بيعتمد على أداة بعد [[|]] (زي [[jq]] أو [[clip]] على جهاز قديم) اتأكد منها بـ [[where /q]] الأول.` },
            { lvl: 'تحدي', t: R`**ابني:** [[run-logged.bat <command>]] بيشغّل أي أمر، ويحط ناتجه وأخطاءه في [[run.log]] بالترتيب، ويضيف سطر قبلها بالتاريخ وسطر بعدها بالكود ([[exit=N]])، ويخرج بنفس كود الأمر.`, done: R`[[run-logged.bat dir nofile]] الشاشة فاضية، و [[run.log]] فيه سطر التاريخ والهيدر و [[File Not Found]] و [[exit=1]]، والكود 1. وتشغيله تاني بيضيف تحت القديم ([[>>]]) مش بيمسحه.`, sol: R`~~~bat run-logged.bat
@echo off
rem run-logged.bat <command...> : output + errors into run.log, with a header line and the exit code
setlocal
set "LOG=%~dp0run.log"
>>"%LOG%" echo ==== %date% %time:~0,8% %*
call %* >>"%LOG%" 2>&1
set "RC=%errorlevel%"
>>"%LOG%" echo exit=%RC%
exit /b %RC%
~~~

~~~cmd
run-logged.bat dir nofile
echo %errorlevel%
run-logged.bat echo hello
type run.log
~~~

~~~text الناتج
1
==== Wed 12/23/2026  4:03:39 dir nofile
 Volume in drive C has no label.
 Volume Serial Number is 1A2B-3C4D

 Directory of C:\lab

File Not Found
exit=1
==== Wed 12/23/2026  4:03:39 echo hello
hello 
exit=0
~~~

- [[%*]] = كل الـ arguments، فأي أمر بخياراته بيتشغّل.
- [[call]] قبله عشان لو الأمر ملف [[.bat]] أو [[.cmd]] (زي [[npm]]) التحكم يرجع.
- [[>>... 2>&1]] بالترتيب الصح، فالخرج والأخطاء بترتيب حصولهم.
- [[set "RC=%errorlevel%"]] على طول بعد الأمر، و [[exit /b %RC%]] بيرجّع نفس الكود.

لو بصيت بالظبط هتلاقي [[hello ]] بمسافة في الآخر: السطر بقى [[call echo hello >>"%LOG%" 2>&1]] و [[echo]] بيطبع لحد التوجيه. مش مشكلة في لوج، بس لو هتقارن ناتج حطّ التوجيه في أول السطر زي سطر الهيدر.` },
          ],
          deep: {
            why: "توجيه الـ output لملفات أو قنوات تانية. نفس الفكرة زي bash بس بسيطة أكتر.",
            how: R`[[>]] يكتب في ملف ويمسح القديم. [[>>]] يضيف في الآخر. [[|]] يوصّل بين أوامر.

[[2>]] للأخطاء. [[2>&1]] يوجّه الأخطاء لنفس مكان الـ output العادي.

الفرق عن bash: في CMD مفيش [[/dev/null]]، بدلها [[nul]]: [[2>nul]] بيرمي الأخطاء.

[[command >> log.txt 2>&1]] يحفظ كل الـ output والأخطاء في لوج، مفيد مع المهام المجدولة.`,
            when: "سكربت batch بيحفظ output. إخفاء رسايل error مزعجة.",
            mistakes: R`[[>]] بيفضّي الملف قبل ما الأمر يشتغل، فـ [[sort data.txt > data.txt]] بيضيّع الملف. أو [[2>&1 > log.txt]] بالترتيب العكسي فالأخطاء تفضل على الشاشة. أو [[> clip]] بدل [[| clip]] فيتعمل ملف اسمه clip. أو تكتب [[/dev/null]] بدل [[nul]].`
          },
          teach: R`## الفكرة

أي أمر بيطبع على الشاشة من «مخرجين» منفصلين:

| رقمه | اسمه | فيه إيه |
|---|---|---|
| 1 | stdout (standard output) | الناتج العادي |
| 2 | stderr (standard error) | رسايل الأخطاء |

الاتنين بيوصلوا الشاشة فبيبانوا واحد، بس CMD يقدر يوجّه كل واحد لمكان. هنفك سطور المثال الأربعة، وكلها اتجربت في CMD على ويندوز 11 على فولدر فيه [[.env]] و [[.env.example]] و [[index.js]] و [[package.json]].

---

## ١. [[dir | findstr .env]]: pipe

~~~cmd
dir | findstr .env
~~~

~~~text الناتج (اتشغّل فعلًا)
12/23/2026  11:22 AM                 3 .env
12/23/2026  11:22 AM                 3 .env.example
~~~

[[|]] (اسمها pipe، ماسورة) بتاخد **الناتج العادي** للأمر اللي على الشمال، ومتطبعهوش، وتدّيه للأمر اللي على اليمين كأنه ملف بيقراه. فـ [[findstr]] قرا ناتج [[dir]] كله وطبع السطرين اللي فيهم [[.env]] بس.

ومع [[dir /b]] بيطلع الأسامي بس: [[.env]] و [[.env.example]].

---

## ٢. [[npm run build > build.log 2>&1]]: كل حاجة في ملف

عشان نشوف الفرق، عملت script اسمه build بيطبع سطر عادي ([[building...]]) وسطر خطأ ([[Error: missing file src/app.js]]) ويفشل.

### الأول: [[>]] لوحدها

~~~cmd
npm run build > build.log
~~~

~~~text الناتج على الشاشة (اتشغّل فعلًا)
Error: missing file src/app.js
~~~

~~~text اللي في build.log (سطر الأمر الطويل مختصر بـ ...، اتشغّل فعلًا)
> lab@1.0.0 build
> node -e "..."

building...
~~~

[[>]] هي في الحقيقة [[1>]]: وجّهت المخرج رقم 1 بس للملف. سطر الخطأ في المخرج 2، فراح للشاشة زي ما هو. (ولو السطر ده جوه ملف bat من غير [[@echo off]]، CMD بيطبعه قبل ما ينفّذه، وبيكتبه بنفسه [[1>build.log]].)

### بعدين: [[2>&1]]

~~~cmd
npm run build > build.log 2>&1
~~~

الشاشة فاضية خالص، والملف فيه كله:

~~~text اللي في build.log (سطر الأمر الطويل مختصر بـ ...، اتشغّل فعلًا)
> lab@1.0.0 build
> node -e "..."

building...
Error: missing file src/app.js
~~~

[[2>&1]] تتقري: «المخرج 2، ودّيه **لنفس مكان** المخرج 1». و [[&]] قبل الـ 1 معناها «ده رقم مخرج مش ملف اسمه 1».

### الترتيب مهم

~~~cmd
npm run build 2>&1 > build2.log
~~~

~~~text الناتج على الشاشة (اتشغّل فعلًا)
Error: missing file src/app.js
~~~

CMD بينفّذ التوجيه من الشمال لليمين: [[2>&1]] الأول خلّت 2 يروح مكان 1، و 1 لسه الشاشة. وبعدين [[>]] غيّرت 1 بس للملف. فالخطأ فضل على الشاشة. القاعدة: [[>]] الأول، و [[2>&1]] بعدها.

---

## ٣. [[dir not-here 2>nul]]: ارمي الأخطاء

~~~cmd
dir not-here
~~~

~~~text الناتج (اتشغّل فعلًا)
 Volume in drive C has no label.
 Volume Serial Number is 1A2B-3C4D

 Directory of C:\lab

File Not Found
~~~

~~~cmd
dir not-here 2>nul
~~~

~~~text الناتج (اتشغّل فعلًا)
 Volume in drive C has no label.
 Volume Serial Number is 1A2B-3C4D

 Directory of C:\lab
~~~

- [[nul]] مكان وهمي أي حاجة بتتكتب فيه بتختفي (زي [[/dev/null]] في لينكس).
- [[2>nul]] رمت [[File Not Found]] بس، لأنها رسالة خطأ. الهيدر فضل، لأنه ناتج عادي (مخرج 1).
- و [[dir not-here >nul 2>&1]] مطبعتش ولا حرف: ده الشكل اللي يسكّت أمر خالص.

---

## ٤. [[ipconfig | clip]]

~~~cmd
ipconfig | clip
~~~

مش بيطبع حاجة: الـ pipe ودّت الناتج لـ [[clip]]، و clip حطه في الـ clipboard. اعمل Ctrl+V في أي مكان تلاقيه. (تفاصيله في درس clip.)

---

## الخلاصة

| الرمز | معناه |
|---|---|
| [[|]] | ودّي الناتج العادي للأمر اللي بعدي |
| [[>]] (يعني [[1>]]) | الناتج العادي في ملف، والملف بيتمسح الأول |
| [[>>]] | الناتج العادي في آخر الملف |
| [[2>]] | الأخطاء بس في ملف |
| [[2>&1]] | الأخطاء مكان الناتج العادي (بعد [[>]] مش قبلها) |
| [[nul]] | ارمي |

نفس الرموز بنفس المعنى في bash، والفرق إن [[nul]] هناك اسمها [[/dev/null]].`,
          lines: [
            R`[[|]] بيبعت ناتج [[dir]] كله لـ [[findstr]] بدل الشاشة، و [[findstr]] بيطبع بس السطور اللي فيها [[.env]]، زي [[ls | grep]]. خد بالك إن [[.]] في findstr معناها «أي حرف»، فممكن يطلع ملف اسمه [[xenv]] كمان، ولو عايزها نقطة بالظبط اكتب [[findstr /L .env]].`,
            R`[[>]] بيبعت الناتج العادي (رقم 1) لملف [[build.log]] ويمسح اللي كان فيه، و [[2>&1]] بيقول «ابعت الأخطاء (رقم 2) لنفس المكان اللي رايح له رقم 1». فالملف فيه كل حاجة والشاشة فاضية. الترتيب مهم: [[2>&1 > build.log]] بيسيب الأخطاء تطلع على الشاشة.`,
            R`[[2>nul]] بيرمي رسالة الـ error بس (رقم 2) في [[nul]]، وده /dev/null بتاع ويندوز. فيختفي [[File Not Found]]، لكن هيدر dir ([[Volume in drive]] والمسار) هيفضل ظاهر لأنه ناتج عادي رقم 1 مش error.`,
            R`بدل ما الناتج يطلع على الشاشة، [[|]] بيبعته لـ [[clip]] اللي بيحطه في الـ clipboard مكان أي حاجة كانت فيه، فتعمل Ctrl+V في شات أو إيميل. مش هيتطبع حاجة، وده طبيعي. زي [[pbcopy]] في الماك.`,
          ],
          sol: R`[[ipconfig | clip]] مش بيطبع حاجة على الشاشة، ده الطبيعي لأن الناتج راح للكليب بورد. افتح notepad واعمل Ctrl+V، هتلاقي ناتج ipconfig كامل بـ [[Windows IP Configuration]] وكل الكروت.

لو لزقت ولقيت حاجة قديمة، يبقى الأمر مشتغلش أو كتبت [[ipconfig > clip]]، ودي بتعمل ملف اسمه clip في الفولدر بدل ما تبعت للكليب بورد. امسحه بـ [[del clip]].`
        },
        {
          cmd: "&& و || و &",
          ref: [{ t: "Microsoft Learn: cmd", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd" }, { t: "Microsoft Learn: Using command redirection operators", url: "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-xp/bb490982(v=technet.10)" }],
          title: "اربط أوامر",
          desc: R`تلات طرق تربط بيهم أكتر من أمر في سطر واحد. [[&&]] نفّذ التاني بس لو الأول نجح، فـ [[npm install && npm run dev]] مش هيشغّل السيرفر لو التسطيب فشل. و [[||]] نفّذ التاني بس لو الأول فشل، مفيد لرسالة أو بديل. و [[&]] واحدة نفّذ الاتنين ورا بعض في كل الأحوال، وده المقابل لـ [[;]] في bash (الـ [[;]] في CMD ملهاش المعنى ده).

النجاح والفشل بيتحددوا بالـ exit code: 0 نجح، وأي رقم تاني فشل، والرقم ده بيتحفظ في [[%errorlevel%]] (درس if و errorlevel). وتقدر تجمع: [[mkdir app && echo created || echo failed]].

خلي بالك من حاجتين: [[echo done && ...]] بيطبع مسافة زيادة في آخر done لأن المسافة قبل [[&&]] بتبقى جزء من الكلام. وبعض البرامج بترجع أرقام غريبة، زي robocopy اللي بيرجع 1 وهو ناجح، فـ [[&&]] هتعتبره فشل.`,
          example: R`npm install && npm run dev
mkdir app || echo already exists
cd lab & dir`,
          try: "اكتب [[mkdir app && echo done]] مرتين وقارن.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[mkdir app && echo done]] مرتين، وبعدين [[mkdir app 2>nul || echo already exists]].`, done: R`الأولى [[done]]، والتانية [[A subdirectory or file app already exists.]] من غير [[done]]، والتالتة [[already exists]] بس (الرسالة الأصلية راحت [[nul]]).`, sol: R`~~~cmd
mkdir app && echo done
mkdir app && echo done
mkdir app 2>nul || echo already exists
~~~

~~~text الناتج
done
A subdirectory or file app already exists.
already exists
~~~

[[&&]] = «لو اللي قبلي نجح»، و [[||]] = «لو فشل». والتالتة بتخبّي رسالة [[mkdir]] بـ [[2>nul]] وتطبع رسالتك انت. خد بالك: [[2>nul]] بيخبّي **كل** الأخطاء، حتى «Access is denied» لو الفشل سببه حاجة تانية.` },
            { lvl: 'سريع', t: R`**قارن وقيس:** [[(echo done && echo next)> sp.txt]] و [[(echo done&& echo next)> sp2.txt]]. اطبع الحجمين.`, done: R`[[sp=13]] و [[sp2=12]]: المسافة قبل [[&&]] اتكتبت في آخر [[done]]. لو الكلام ده هيتقارن أو يبقى قيمة، الزق [[&&]] في الكلام أو استخدم أقواس.`, sol: R`~~~cmd
(echo done && echo next)> sp.txt
(echo done&& echo next)> sp2.txt
for %F in (sp.txt sp2.txt) do @echo %F=%~zF
~~~

~~~text الناتج
sp.txt=13
sp2.txt=12
~~~

[[echo]] بيطبع كل حاجة لحد الرمز، فالمسافة قبل [[&&]] بقت جزء من [[done ]]. الحسبة: [[done]] + مسافة + [[\r\n]] = 7، و [[next]] + [[\r\n]] = 6، المجموع 13. لو الكلام قيمة هتتقارن ([[if "%X%"=="done"]]) المسافة دي بتبوّظ المقارنة.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[cmd /c exit 0 && cmd /c exit 1 || echo C-ran]]. [[C-ran]] هتتطبع؟ ارسم مين بيشغّل مين.`, done: R`أيوه: [[&&]] و [[||]] بيتقروا من الشمال لليمين، فالأول نجح فشغّل التاني، والتاني فشل فـ [[||]] اشتغلت. يعني [[a && b || c]] مش «لو a يبقى b وإلا c»: c بتشتغل كمان لو b فشل.`, sol: R`~~~cmd
cmd /c exit 0 && cmd /c exit 1 || echo C-ran
~~~

~~~text الناتج
C-ran
~~~

~~~text
exit 0  --نجح-->  && exit 1  --فشل-->  || echo C-ran
~~~

مفيش أولوية بين [[&&]] و [[||]]: بيتقروا بالترتيب، وكل واحد بيبص على نتيجة اللي قبله على طول. فـ [[a && b || c]] = c بتشتغل لو a فشل **أو** b فشل. لو عايز «لو a يبقى b وإلا c» بالظبط، اكتبها [[if]]/[[else]] أو اقفل b بحاجة مبتفشلش.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[robocopy src dst && echo robo-ok || echo robo-FAILED]] طبع [[robo-FAILED]] والنسخ نجح. صلّحه.`, done: R`robocopy بيرجّع 1 لما ينسخ (نجاح)، فـ [[&&]] شافته فشل. الصح [[robocopy src dst]] وبعده [[if errorlevel 8 (echo robo-FAILED) else (echo robo-ok)]]، وطبع [[robo-ok]]. (درس «robocopy نجح وسكربتك قال فشل».)`, sol: R`~~~cmd
robocopy src dst >nul && echo robo-ok || echo robo-FAILED
robocopy src dst2 >nul
if errorlevel 8 (echo robo-FAILED) else (echo robo-ok)
~~~

~~~text الناتج
robo-FAILED
robo-ok
~~~

النسخ نجح في المرتين. [[&&]] و [[||]] بيعتبروا أي كود غير 0 فشل، و robocopy بيرجّع 1 لما ينسخ ملفات. [[if errorlevel 8]] معناها «8 أو أكتر»، وده حد الفشل الرسمي بتاع robocopy.` },
            { lvl: 'تطبيق', t: R`**اشرحها:** ٣ سطور: [[nosuch & echo amp-still-runs]] و [[nosuch 2>nul && echo never || echo or-runs]] و [[echo a; echo b]]. اكتب ناتج كل واحد ومعنى الرمز.`, done: R`الأول الـ error وبعدها [[amp-still-runs]] ([[&]] = نفّذ في كل الأحوال)، والتاني [[or-runs]] بس، والتالت [[a; echo b]] كسطر واحد: [[;]] مش فاصل أوامر في CMD.`, sol: R`~~~cmd
nosuch & echo amp-still-runs
nosuch 2>nul && echo never || echo or-runs
echo a; echo b
~~~

~~~text الناتج
'nosuch' is not recognized as an internal or external command,
operable program or batch file.
amp-still-runs
or-runs
a; echo b
~~~

| الرمز | معناه |
|---|---|
| [[&]] | نفّذ اللي بعدي في كل الأحوال |
| [[&&]] | لو نجح |
| [[||]] | لو فشل |
| [[;]] | **ولا حاجة** في CMD: حرف عادي، فـ [[echo]] طبعه (في bash و PowerShell هو فاصل أوامر) |` },
            { lvl: 'تحدي', t: R`**ابني:** [[ship.bat]] سطر واحد بيعمل [[dist]] لو مش موجود، وينسخ [[src\*.txt]] فيه، ويكتب [[shipped]] في [[ship.log]]، ولو أي خطوة فشلت يكتب [[FAILED]] ويخرج بكود 1. وجرّبه مرة في فولدر مفيهوش [[src]].`, done: R`السطر شكله [[(if not exist dist\ mkdir dist) && copy src\*.txt dist\ >nul && (>>ship.log echo shipped) || (>>ship.log echo FAILED& exit /b 1)]]. مع [[src]]: [[shipped]] وكود 0، ومن غيره: [[FAILED]] وكود 1. و [[call sub.bat && ...]] بيشتغل مع [[exit /b 3]] جوه السكربت ([[sub-failed]] و [[errorlevel]] = 3).`, sol: R`~~~bat ship.bat
@echo off
(if not exist dist\ mkdir dist) && copy src\*.txt dist\ >nul && (>>ship.log echo shipped) || (>>ship.log echo FAILED& exit /b 1)
~~~

~~~text الناتج (فولدر فيه src، ثم type ship.log)
shipped
~~~

كود 0. وفي فولدر مفيهوش [[src]]: كود 1 و [[ship.log]] فيه [[FAILED]] ([[copy]] فشل بـ [[The system cannot find the path specified.]]).

- [[(if not exist dist\ mkdir dist)]] بين أقواس، عشان [[&&]] اللي بعدها تبص على البلوك كله مش على [[mkdir]] بس (لو [[dist]] موجود الـ [[if]] نفسه بينجح).
- [[(>>ship.log echo shipped)]]: التوجيه في الأول عشان مفيش مسافة تتكتب.
- [[FAILED&]] لازقة في [[&]] عشان نفس السبب.

ومع سكربت تاني: [[call sub.bat && echo sub-ok || echo sub-failed]] و [[sub.bat]] فيه [[exit /b 3]]:

~~~text الناتج
sub-failed
errorlevel=3
~~~

يعني [[exit /b N]] في سكربت بيوصل لـ [[&&]] و [[||]] في اللي ناداه.` },
          ],
          deep: {
            why: R`«ثبّت وبعدين شغّل، بس لو التسطيب نجح» أو «اعمل الفولدر، ولو موجود قول كده». الربط بالشروط بيخلّي سطر واحد يتصرف صح من غير if، وده أساس أي سكربت bat آمن.`,
            how: R`[[&&]] ينفّذ التاني لو الأول نجح. [[||]] ينفّذ التاني لو الأول فشل. [[&]] يشغّل الاتنين بغض النظر.

الـ «نجاح» في CMD يعتمد على [[errorlevel]]: 0 نجاح، أي رقم تاني فشل. بعض الأوامر القديمة مش بترجع errorlevel صح.

[[cd /d D:\project && npm install && npm start]] سلسلة آمنة.

[[&& echo Done || echo Failed]] بيطبع Done لو الأمر نجح أو Failed لو فشل.`,
            when: "سلسلة أوامر مترابطة. التحقق من نجاح خطوة.",
            mistakes: "بعض الأوامر مش بترجع errorlevel صح حتى لو فشلت. اختبر الأمر الأول بيدك."
          },
          teach: R`## الفكرة

كل أمر لما يخلص بيسيب رقم اسمه **exit code**، و CMD بيحفظه في [[%errorlevel%]]: [[0]] يعني نجح، وأي رقم تاني يعني فشل. الرموز التلاتة دي بتربط أمرين في سطر، وبتقرر تشغّل التاني ولا لأ على أساس الرقم ده. اتجرب في CMD على ويندوز 11.

---

## ١. [[&&]]: التاني لو الأول نجح

~~~cmd
npm install && npm run dev
~~~

[[npm run dev]] مش هيشتغل إلا لو [[npm install]] خلص بنجاح. جربت الفكرة بأمرين: واحد بيفشل وواحد بينجح.

~~~cmd
npm run build && echo SERVER STARTING
echo %errorlevel%
~~~

~~~text الناتج (الـ build هنا متعمول عشان يفشل، اتشغّل فعلًا)
1
~~~

[[SERVER STARTING]] مااتطبعتش، و [[errorlevel]] بـ 1. أما [[npm install && echo ...]] في فولدر سليم فطبع الرسالة، لأن التسطيب رجّع 0.

ليه ده مهم؟ لو التسطيب فشل وكمّلت تشغّل السيرفر، هتشوف أخطاء غريبة عن مكتبات ناقصة بدل الخطأ الحقيقي.

---

## ٢. [[||]]: التاني لو الأول فشل

~~~cmd
mkdir app || echo already exists
~~~

أول مرة: [[app]] اتعمل، فمطبعش حاجة. تاني مرة:

~~~text الناتج (اتشغّل فعلًا)
A subdirectory or file app already exists.
already exists
~~~

[[mkdir]] فشل (errorlevel 1)، فاتنفّذ اللي بعد [[||]].

---

## ٣. [[&]]: الاتنين في كل الأحوال

~~~cmd
cd lab & dir
~~~

[[&]] واحدة معناها «ورا بعض» من غير شرط: [[dir]] هيشتغل حتى لو [[cd]] فشل. وده المقابل لـ [[;]] في bash. والفرق اتجرب:

~~~text الناتج: mkdir app & echo done (و app موجود، اتشغّل فعلًا)
A subdirectory or file app already exists.
done
~~~

~~~text الناتج: mkdir app && echo done (و app موجود، اتشغّل فعلًا)
A subdirectory or file app already exists.
~~~

---

## ٤. التلاتة مع بعض

~~~cmd
mkdir app && echo created || echo failed
~~~

~~~text الناتج (و app موجود، اتشغّل فعلًا)
A subdirectory or file app already exists.
failed
~~~

بيتقري زي «لو نجح قول created، غير كده قول failed».

---

## ٥. فخ المسافة قبل [[&&]]

~~~cmd
echo done && echo next
~~~

اتطبع [[done]] وبعدها [[next]]، بس لما فحصت الحروف لقيت [[done]] بعدها **مسافة**: CMD بيعتبر كل حاجة لحد [[&&]] جزء من كلام [[echo]]، ومنها المسافة. لو وجّهته لملف هتتحفظ. الحل [[echo done&& echo next]] (من غير مسافة قبل [[&&]])، أو [[(echo done) && echo next]].

---

## الخلاصة

| الرمز | التاني بيشتغل امتى |
|---|---|
| [[&&]] | لو الأول نجح (errorlevel 0) |
| [[||]] | لو الأول فشل (أي رقم غير 0) |
| [[&]] | دايمًا، سواء الأول نجح أو فشل |

| bash | CMD |
|---|---|
| [[a && b]] | [[a && b]] بنفس المعنى: b بس لو a نجح |
| [[a || b]] | [[a || b]] |
| [[a ; b]] | [[a & b]]، لأن [[;]] في CMD مش فاصل أوامر |

و [[;]] في CMD مش فاصل: [[mkdir x ; echo done]] بيعمل فولدرات اسمها [[x]] و [[echo]] و [[done]]. وفيه برامج بترجع رقم غير 0 وهي ناجحة (زي robocopy)، فـ [[&&]] معاها بتغلط.`,
          lines: [
            R`[[npm run dev]] مش هيشتغل غير لو [[npm install]] خلص بنجاح (رجّع errorlevel 0). لو التسطيب فشل السلسلة بتقف عنده، فمش هتشغّل السيرفر على packages ناقصة وتتلخبط من errors ملهاش علاقة بالمشكلة الأصلية.`,
            R`[[||]] عكس [[&&]]: [[echo]] بيشتغل بس لو [[mkdir]] فشل، وده بيحصل لو [[app]] موجود أصلًا. خد بالك إن رسالة الخطأ الأصلية ([[already exists]]) هتطلع برضه قبل رسالتك، ولو مش عايزها ضيف [[2>nul]] بعد [[mkdir app]].`,
            R`[[&]] بيشغّل الأمرين ورا بعض مهما حصل، زي [[;]] في bash. يعني لو [[cd lab]] فشل لأن الفولدر مش موجود، [[dir]] هيشتغل برضه ويعرض الفولدر اللي انت فيه وانت فاكره lab. لو التاني لازم يعتمد على الأول استخدم [[&&]].`,
          ],
          sol: R`أول مرة [[mkdir app && echo done]] بيطبع [[done]]. تاني مرة بيطبع [[A subdirectory or file app already exists.]] ومش بيطبع done، لأن mkdir فشل (errorlevel 1) و [[&&]] بتنفذ اللي بعدها بس لو اللي قبلها نجح.

لو استخدمت [[&]] بدل [[&&]]، done هتطلع في المرتين حتى مع الـ error. ولو كتبت [[;]] زي bash، CMD هيعتبرها جزء من الأمر مش فاصل: [[mkdir x ; echo done]] عمل عندي ٣ فولدرات اسمهم x و echo و done.`
        },
        {
          cmd: "clip",
          ref: [{ t: "Microsoft Learn: clip", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/clip" }],
          title: "انسخ ناتج أمر للـ clipboard",
          desc: R`[[clip]] بياخد أي كلام بيوصله من [[|]] أو من ملف بـ [[<]] ويحطه في الـ clipboard، فتعمل Ctrl+V في أي برنامج. زي [[pbcopy]] في الماك و [[xclip]] في لينكس، وموجود في كل ويندوز.

[[dir /b | clip]] بينسخ أسامي الملفات، و [[type package.json | clip]] محتوى ملف، و [[clip < notes.txt]] نفس الحكاية من غير type: [[<]] بتدخّل الملف للأمر كأنك كتبته بإيدك. و [[ipconfig | findstr IPv4 | clip]] بيفلتر الأول وينسخ سطر الـ IP بس.

[[echo]] بيحط سطر جديد في آخر الكلام، والمسافة قبل [[|]] بتتحسب كمان: [[echo hello | clip]] بينسخ hello ومسافة وسطر جديد. عشان تنسخ الكلام بالظبط (باسورد، أو أمر هتلزقه في نص سطر): [[echo|set /p=hello|clip]]. الحركة دي: [[set /p]] بيطبع الكلام اللي بعد [[=]] من غير سطر جديد ويستنى إدخال (درس set /p و choice)، و [[echo|]] قبله بيديله سطر فاضي فميستناش.

[[clip]] بيكتب بس ومش بيقرا. عشان تشوف اللي في الـ clipboard من CMD: [[powershell -NoProfile -Command Get-Clipboard]]، ولسجل الحاجات اللي نسختها Win+V (درس «Win+V» في تاب «اختصارات النظام»). والعربي: clip بيقرا الكلام بصفحة الترميز الحالية، فملف UTF-8 فيه عربي محتاج [[chcp 65001]] الأول (درس chcp 65001)، وإلا هيتنسخ رموز غريبة.`,
          example: R`dir /b | clip
type package.json | clip
clip < notes.txt
ipconfig | findstr IPv4 | clip
echo|set /p=npm run dev|clip
powershell -NoProfile -Command Get-Clipboard`,
          try: R`انسخ أسامي ملفات فولدر lab بـ clip والصقها في notepad. وبعدين انسخ [[npm run dev]] من غير سطر جديد والصقه في نص سطر في notepad، واتأكد إن المؤشر فضل في نفس السطر.`,
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** انسخ [[hello]] بتلات طرق، وبعد كل واحدة اعرف طول اللي في الـ clipboard بـ [[powershell -NoProfile -c "(Get-Clipboard -Raw).Length"]]: [[echo hello | clip]] و [[echo hello| clip]] و [[echo|set /p=hello|clip]].`, done: R`[[8]] ثم [[7]] ثم [[5]]: الأولى فيها المسافة اللي قبل [[|]] و [[\r\n]]، والتانية [[\r\n]] بس، والتالتة الكلمة بالظبط. الأخيرة هي اللي تلزقها في نص سطر أو خانة باسورد.`, sol: R`~~~cmd
echo hello | clip
powershell -NoProfile -c "(Get-Clipboard -Raw).Length"
echo hello| clip
powershell -NoProfile -c "(Get-Clipboard -Raw).Length"
echo|set /p=hello|clip
powershell -NoProfile -c "(Get-Clipboard -Raw).Length"
~~~

~~~text الناتج
8
7
5
~~~

- [[echo hello | clip]]: [[hello]] + المسافة اللي قبل [[|]] + [[\r\n]] = 8.
- [[echo hello| clip]]: [[hello]] + [[\r\n]] = 7.
- [[echo|set /p=hello|clip]]: [[set /p]] بيطبع الـ prompt ([[hello]]) من غير سطر جديد ومستني input، و [[echo|]] قبله بيديله سطر فاضي فبيخلص فورًا: 5 بالظبط. دي اللي تلزقها في خانة باسورد أو في نص سطر.` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** [[clip /?]] بيقول إيه؟ وجرّب [[clip /x]].`, done: R`بيوصف [[DIR | CLIP]] و [[CLIP < README.TXT]] بس، مفيش options. و [[clip /x]] طلّع [[ERROR: Invalid argument/option - '/x'.]] و [[Type "CLIP /?" for usage.]] وكود 1.`, sol: R`~~~cmd
clip /?
clip /x
echo %errorlevel%
~~~

~~~text الناتج
CLIP

Description:
    Redirects output of command line tools to the Windows clipboard.
    This text output can then be pasted into other programs.

Parameter List:
    /?                  Displays this help message.

Examples:
    DIR | CLIP          Places a copy of the current directory
                        listing into the Windows clipboard.

    CLIP < README.TXT   Places a copy of the text from readme.txt
                        on to the Windows clipboard.
ERROR: Invalid argument/option - '/x'.
Type "CLIP /?" for usage.
1
~~~

[[clip]] ملوش أي option غير [[/?]]: بياخد الـ stdin وخلاص، يا من pipe يا من [[<]]. وعشان كده مفيش طريقة تقرا الـ clipboard من CMD نفسه: ده [[powershell -c Get-Clipboard]].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** انسخ سطر الخطأ اللي فيه [[db down]] بس من [[app.log]] على الـ clipboard، وبعدين محتوى [[.env]] كله بـ [[<]].`, done: R`[[findstr /c:"db down" app.log | clip]] حط [[ERROR db down]] + [[\r\n]] (طوله 15)، و [[clip < .env]] حط الملف زي ما هو (طوله 20 = [[PORT=3000]] و [[DEBUG=1]] وكل سطر وآخره [[\r\n]]).`, sol: R`~~~cmd
findstr /c:"db down" app.log | clip
powershell -NoProfile -c "(Get-Clipboard -Raw).Length"
clip < .env
powershell -NoProfile -c "(Get-Clipboard -Raw).Length"
~~~

~~~text الناتج
15
20
~~~

[[ERROR db down]] ١٣ حرف + [[\r\n]] = 15. و [[.env]] (سطرين [[PORT=3000]] و [[DEBUG=1]]) = 9 + 2 + 7 + 2 = 20، يعني الملف بالظبط بآخر سطر. [[<]] أحسن من [[type .env | clip]] لأن مفيش عملية زيادة ومفيش هيدر لو الملفات كتير.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[type nul | clip]]. الـ clipboard هيبقى فيه إيه؟ وده مفيد في إيه؟`, done: R`فاضي (الطول 0): بيمسح أي حاجة كانت متنسخة. مفيد بعد ما تلزق باسورد أو توكن عشان ميفضلش في الـ clipboard (بس Win+V ممكن يكون حفظه في السجل، امسحه من هناك كمان).`, sol: R`~~~cmd
type nul | clip
powershell -NoProfile -c "(Get-Clipboard -Raw).Length"
~~~

~~~text الناتج
0
~~~

[[type nul]] مبيطلّعش ولا byte، فـ [[clip]] حط نص فاضي مكان اللي كان متنسخ. استخدمه بعد ما تلزق باسورد أو توكن. بس لو «Clipboard history» شغال (Win+V) النسخة القديمة لسه في السجل: امسحها من هناك، أو من Settings › System › Clipboard › Clear.` },
          ],
          deep: {
            why: R`بدل ما تعمل select بالماوس على ناتج طويل في الترمنال (وتخسر سطور أو تاخد مسافات زيادة)، تبعته على طول للـ clipboard وتلزقه في issue أو شات أو إيميل. ومع findstr تختار الجزء اللي محتاجه بالظبط.`,
            how: R`[[clip.exe]] برنامج صغير في [[C:\Windows\System32]] بيقرا كل اللي بيوصله على الـ input لحد الآخر، ويحطه نص في الـ clipboard. عشان كده [[> clip]] غلط: دي بتعمل ملف اسمه clip (درس pipe وتوجيه). ولو شغّلته لوحده من غير input بيطبع [[INFO: Type "CLIP /?" for usage.]] ومش بينسخ حاجة.

السطر الجديد: echo دايمًا بيحط سطر جديد ([[\r\n]]) في الآخر، و CMD بيعتبر أي مسافة قبل [[|]] جزء من الكلام. [[set /p=نص]] بيطبع النص كأنه سؤال من غير سطر جديد، و [[echo|]] بيرد عليه بسطر فاضي فيخلص على طول. وفيه شكل تاني منتشر [[<nul set /p=hello|clip]]، بس لما جرّبته نسخ hello بمسافة في الآخر، فخليك في شكل echo.

الترميز: clip بيحوّل البايتات اللي جاياله لنص على أساس صفحة الترميز الحالية ([[chcp]])، فلو الملف UTF-8 والنافذة على 437 أو 720، العربي بيتنسخ رموز. والأوامر الداخلية زي [[dir]] و [[echo]] بتكتب بنفس صفحة النافذة فمفيش مشكلة معاها.

ولأنه برنامج عادي، بيشتغل كمان من PowerShell ([[Get-Process | clip]]) ومن Git Bash ([[echo hi | clip]]). وفي PowerShell فيه [[Set-Clipboard]] و [[Get-Clipboard]] جاهزين.`,
            when: R`تبعت ناتج error أو [[systeminfo]] لحد بيساعدك، أو تنسخ IP أو مسار أو token طلع في الترمنال، أو سكربت bat بيجهّز سطر جاهز للّزق (رابط أو أمر).`,
            mistakes: R`[[ipconfig > clip]] بدل [[| clip]] فيتعمل ملف اسمه clip. أو [[echo pass | clip]] بمسافة وسطر جديد فالباسورد تبقى غلط لما تلزقها. أو ملف UTF-8 فيه عربي من غير [[chcp 65001]]. أو تنسخ أسرار (.env أو مفاتيح) للـ clipboard وتنسى إن سجل Win+V وأي برنامج شغال يقدر يقراها.`
          },
          teach: R`## الفكرة

[[clip]] برنامج صغير في ويندوز ([[C:\Windows\System32\clip.exe]]) بيقرا أي كلام بيوصله ويحطه في الـ clipboard، كأنك عملت Copy. هنمشي على سطور المثال الستة، وبعد كل واحد قريت الـ clipboard بالسطر الأخير عشان نشوف اتنسخ إيه. اتجرب في CMD على ويندوز 11.

---

## ١. [[dir /b | clip]]

~~~cmd
dir /b | clip
~~~

مش بيطبع حاجة على الشاشة، لأن الـ pipe ([[|]]) ودّت الناتج لـ clip بدل الشاشة. اللي اتنسخ:

~~~text اللي في الـ clipboard
.env
.env.example
app
build.log
build2.log
index.js
notes.txt
package-lock.json
package.json
~~~

---

## ٢. [[type package.json | clip]]

نفس الفكرة: [[type]] بيطبع الملف، والـ pipe بتوديه لـ clip. فمحتوى الملف كله بقى في الـ clipboard (جربته و Get-Clipboard طبع الملف من أول [[{]] لآخره)، جاهز تلزقه في شات أو issue.

---

## ٣. [[clip < notes.txt]]

~~~cmd
clip < notes.txt
~~~

~~~text اللي في الـ clipboard
first note
second note
~~~

[[<]] عكس [[>]]: بدل ما تكتب ناتج أمر في ملف، بتدّي الملف للأمر كأنك كتبته بإيدك. النتيجة نفس [[type notes.txt | clip]] من غير type.

---

## ٤. [[ipconfig | findstr IPv4 | clip]]

pipe مرتين، والكلام بيعدّي من الشمال لليمين:

1. [[ipconfig]] بيطبع إعدادات الشبكة كلها.
2. [[findstr IPv4]] بيسيب السطور اللي فيها IPv4 بس.
3. [[clip]] بينسخهم.

~~~text اللي في الـ clipboard
   IPv4 Address. . . . . . . . . . . : 192.168.1.65
   IPv4 Address. . . . . . . . . . . : 172.24.160.1
~~~

طلع سطرين لأن الجهاز عليه كارت تاني افتراضي (بتاع WSL، رقمه 172...). الأولاني هو الواي فاي.

---

## ٥. [[echo|set /p=npm run dev|clip]]: الكلام بالظبط

المشكلة: [[echo]] دايمًا بيحط سطر جديد في الآخر، والمسافة قبل [[|]] بتدخل في الكلام. قست طول اللي اتنسخ:

| الأمر | الطول | ليه |
|---|---|---|
| [[echo npm run dev | clip]] | 14 | 11 حرف + مسافة + سطر جديد (حرفين [[\r\n]]) |
| [[echo|set /p=npm run dev|clip]] | 11 | الكلام بس |

الحيلة بالترتيب:

- [[set /p=npm run dev]]: [[set /p]] أصلًا بيسأل سؤال ويستنى إجابة، والسؤال هو الكلام اللي بعد [[=]]. والمهم إنه بيطبع السؤال **من غير سطر جديد**.
- [[echo|]] قبله: [[echo]] فاضي بيبعتله سطر فاضي، كأنك ضغطت Enter، فـ set ميقفش مستني.
- [[|clip]]: اللي اتطبع (الكلام بس) يروح الـ clipboard.

---

## ٦. [[powershell -NoProfile -Command Get-Clipboard]]

clip بيكتب في الـ clipboard بس ومش بيقرا منه. فعشان تشوف فيه إيه من CMD، بنشغّل PowerShell لأمر واحد:

- [[powershell]]: شغّل Windows PowerShell.
- [[-NoProfile]]: من غير ملف الإعدادات بتاعك (أسرع).
- [[-Command Get-Clipboard]]: نفّذ الأمر ده واخرج. [[Get-Clipboard]] بيطبع اللي في الـ clipboard.

ده اللي استخدمته في كل الخطوات اللي فاتت.

ولو نسيت clip بيعمل إيه، [[clip /?]] بيقولك، ومبيلمسش الـ clipboard:

~~~text من clip /? (اتشغّل فعلًا، الجزء المهم)
Description:
    Redirects output of command line tools to the Windows clipboard.
    This text output can then be pasted into other programs.

Parameter List:
    /?                  Displays this help message.
~~~

يعني clip معندوش switches غير [[/?]]: كل شغله إنه ياخد اللي داخل له من [[|]] أو [[<]].

---

## الخلاصة

| عايز | اكتب |
|---|---|
| انسخ ناتج أمر | [[dir /b | clip]] |
| انسخ ملف | [[clip < notes.txt]] |
| انسخ سطر معين | [[ipconfig | findstr IPv4 | clip]] |
| انسخ كلام من غير سطر جديد | [[echo|set /p=text|clip]] |
| شوف اللي اتنسخ | [[powershell -NoProfile -Command Get-Clipboard]] |

[[ipconfig > clip]] غلط: دي بتعمل ملف اسمه clip. وفي الماك [[pbcopy]]، وفي لينكس [[xclip]] (محتاج يتسطب).`,
          lines: [
            R`[[/b]] بيطبع أسامي الملفات بس، سطر لكل واحد، و [[|]] بيبعتها لـ [[clip]] اللي بيحطها في الـ clipboard مكان اللي كان فيه. مش هيتطبع حاجة على الشاشة، وبعدها Ctrl+V في أي مكان تلزق اللستة.`,
            R`[[type]] بيقرا الملف و [[clip]] بياخد محتواه كله، فتلزقه في شات أو issue من غير ما تفتح محرر وتعمل Select All وCopy. الملف نفسه مش بيتغيّر.`,
            R`[[<]] بيخلي [[notes.txt]] هو المدخل بتاع [[clip]] مباشرة، فنفس نتيجة السطر اللي فوق من غير [[type]] في النص.`,
            R`[[findstr IPv4]] بيسيب سطر الـ IPv4 بس من ناتج ipconfig، وبعدين [[clip]] ينسخه. ممكن يطلع أكتر من سطر لو عندك أكتر من كارت شبكة (زي Hyper-V أو VPN)، والسطر بيتنسخ كامل بالكلام اللي قبل الرقم.`,
            R`[[set /p=...]] بيطبع الكلام كـ «سؤال» من غير ما ينزل سطر، و [[echo|]] بتديله مدخل فاضي فمش بيستنى تكتب حاجة. فالـ clipboard بياخد [[npm run dev]] بالظبط من غير Enter في الآخر، ولما تلزقه في ترمنال مش هيتنفذ لوحده قبل ما تراجعه.`,
            R`CMD معندوش أمر بيقرا الـ clipboard، فبنشغّل PowerShell لأمر واحد. [[-NoProfile]] بيقوله ميحمّلش ملف الإعدادات بتاعك فيفتح أسرع، و [[Get-Clipboard]] بيطبع اللي اتنسخ، فتتأكد إن [[clip]] نسخ اللي انت عايزه.`,
          ],
          sol: R`[[echo|set /p=npm run dev|clip]] وبعدين Ctrl+V في notepad: هيتلزق [[npm run dev]] من غير سطر جديد، والمؤشر يفضل في نفس السطر. جرّبت على ويندوز 11 وقريت الـ clipboard بعد كل أمر:
[[echo hello| clip]] نسخ hello وسطر جديد (7 حروف).
[[echo hello | clip]] نسخ hello ومسافة وسطر جديد (8).
[[echo|set /p=hello|clip]] و [[echo|set /p=npm run dev|clip]] نسخوا الكلام بالظبط (5 و 11).
[[<nul set /p=hello|clip]] نسخ hello ومسافة (6).
و [[ipconfig | findstr IPv4 | clip]] نسخ سطرين، لأن عندي كارت شبكة افتراضي (WSL) غير الواي فاي.

وملف UTF-8 فيه [[مرحبا يا عالم]]: [[clip < ar.txt]] بعد [[chcp 65001]] اتنسخ صح، وبعد [[chcp 437]] اتنسخ [[┘à╪▒╪¡╪¿╪º ┘è╪º ╪╣╪º┘ä┘à]]. و [[powershell -NoProfile -Command Get-Clipboard]] طبع اللي اتنسخ وتحته سطر فاضي (السطر الجديد اللي echo حطه).`
        }
      ]
    }
]);
