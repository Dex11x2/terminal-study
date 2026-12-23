// تكملة تاب cmd: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/cmd/01.js (شرح حقول الدرس في أوله)
MORE("cmd", [
    {
      t: "المتغيرات والاختصارات",
      pre: ["cmd/where", "cmd/&& و || و &"],
      l: 2,
      n: "",
      time: R`حوالي نص ساعة`,
      goal: [R`تعمل متغيرات للجلسة، وتعرف الفرق بين [[set]] و [[setx]].`, R`تعمل اختصارات لأوامرك الطويلة بـ [[doskey]]، وتخليها تتحمّل مع كل نافذة.`, R`تزوّد فولدر للـ PATH في النافذة دي بس بـ [[path]]، وتعرف ليه برنامج بيكسب على التاني.`],
      use: { prog: R`[[PATH]] متغير. و«الأمر مش موجود» بعد تسطيب برنامج سببها غالبًا إن النافذة المفتوحة لسه شايفة [[PATH]] القديم.`, work: R`سكربتات البناء بتقرا إعداداتها من متغيرات.` },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`اختصاراتك`, what: R`ملف [[macros.txt]] فيه ١٠ أوامر بتكتبها كل يوم ([[gs]] و [[ll]] و [[up]] و [[..]] وأوامر مشروعك)، كل واحد بـ [[$*]] لو بياخد arguments، وبيتحمّل بـ [[doskey /macrofile=]] (درس doskey).`, done: R`في نافذة جديدة سطر التحميل وبعده [[doskey /macros]] بيطبع الـ ١٠، وكل واحد جرّبته بإيدك اشتغل، واللي بياخد arguments (زي [[gc رسالة فيها مسافات]]) وصله الكلام كامل.`, sol: R`**هتشوف إيه:** ملف واحد فيه ١٠ اختصارات، بيتحمّل بسطر واحد، و [[doskey /macros]] بيطبعهم.

~~~text macros.txt
gs=git status $*
ga=git add $*
gc=git commit -m "$*"
gp=git push $*
gl=git log --oneline -n 15 $*
ll=dir /a $*
..=cd ..
up=cd ..$Tcd
proj=cd /d "%USERPROFILE%\projects\,"
serve=npm run dev $*
~~~

~~~cmd
doskey /macrofile="%USERPROFILE%\macros.txt"
doskey /macros
~~~

~~~text الناتج (اتشغّل في المعمل بالملف ده)
gs=git status $*
ll=dir /a $*
gl=git log --oneline -n 15 $*
ga=git add $*
up=cd ..$Tcd
gp=git push $*
gc=git commit -m "$*"
..=cd ..
proj=cd /d "%USERPROFILE%\projects\,"
serve=npm run dev $*
~~~

~~~text doskey /macros | find /c "="
10
~~~

الترتيب في العرض مش ترتيب الملف: [[doskey]] بيخزّنهم بطريقته، فمتعتمدش على الترتيب. المهم إن العدد ١٠.

**ليه كده:**

- كل اللي بياخد arguments فيه [[$*]]. و [[..]] و [[up]] مش محتاجين.
- [[gc]] التنصيص حوالين [[$*]]، عشان الرسالة بمسافاتها تبقى argument واحد (تمرين doskey 4).
- [[proj]] بيستخدم [[,]] (أول كلمة بس) عشان اسم الفولدر.
- [[%USERPROFILE%]] جوه الملف بيفضل نص لحد ما الماكرو يتنفّذ، فبيتفك ساعتها.
- الملف بيتحمّل في **كل نافذة جديدة**، لأن الماكروز بتروح لما النافذة تتقفل (المشروع ٣ في الوحدة الجاية بيخليه يتحمّل لوحده).

(التحميل والعرض اتشغّلوا. تجربة كل ماكرو بالكتابة بإيدك متعملتش هنا، لأن التبديل بيحصل بس للكتابة من الكيبورد في نافذة تفاعلية.)` },
        { lvl: 'صغير', t: R`كارت البيئة`, what: R`[[envcard.bat]] بيطبع [[USERNAME]] و [[COMPUTERNAME]] و [[USERPROFILE]] و [[TEMP]] وعدد الفولدرات في [[PATH]]، ولأي متغير مش موجود بيطبع [[(not set)]] بـ [[if defined]] بدل ما يطبع سطر فاضي (درس set / setx).`, done: R`على جهازك بيطبع ٥ سطور كلها فيها قيم، ولو شغّلته بعد [[set TEMP=]] في نفس النافذة السطر بتاعه بيقول [[(not set)]] ومفيش [[ECHO is off.]].`, sol: R`**هتشوف إيه:** ٥ سطور، ولو متغير مش موجود بيكتب [[(not set)]].

~~~batch envcard.bat
@echo off
setlocal enabledelayedexpansion
for %%v in (USERNAME COMPUTERNAME USERPROFILE TEMP) do (
  if defined %%v (echo %%v=!%%v!) else (echo %%v=(not set^))
)
set n=0
if defined PATH for %%p in ("!PATH:;=" "!") do if not "%%~p"=="" set /a n+=1
echo PATH folders=%n%
~~~

~~~text الناتج: envcard.bat ثم (set TEMP=& envcard.bat)
USERNAME=ali
COMPUTERNAME=LAB-PC
USERPROFILE=C:\Users\ali
TEMP=C:\Users\ali\AppData\Local\Temp
PATH folders=27

USERNAME=ali
COMPUTERNAME=LAB-PC
USERPROFILE=C:\Users\ali
TEMP=(not set)
PATH folders=27
~~~

- [[if defined %%v]] بياخد **اسم** المتغير (من غير [[%]])، و [[!%%v!]] بيجيب قيمته: [[%%v]] بتبقى [[TEMP]] فـ [[!TEMP!]].
- [[(not set^)]]: الـ [[)]] جوه بلوك بين أقواس لازم [[^]]، وإلا CMD هيفتكرها قفلة الـ [[else]].
- عدّ الـ PATH: [[!PATH:;=" "!]] بيحوّل [[a;b;c]] لـ [[a" "b" "c]]، ومع علامات التنصيص اللي برا بقت [["a" "b" "c"]]، و [[for]] بيلف عليهم. و [[if not "%%~p"==""]] بيتخطى الخانة الفاضية لو فيه [[;;]].
- [[set TEMP=]] في نفس النافذة بيمسح المتغير للنافذة دي بس، فالسطر بقى [[(not set)]] ومفيش [[ECHO is off.]].` },
        { lvl: 'متوسط', t: R`دكتور الـ PATH`, what: R`[[pathdoc.bat]] بيفك [[PATH]] فولدر فولدر بـ [[for %%p in ("%PATH:;=" "%")]]، ويطبع [[ok]] أو [[MISSING]] قدام كل واحد بـ [[if exist "%%~p\"]]، ويعدّ، ويخرج بـ ١ لو فيه فولدر مش موجود. ويقبل PATH تجربة كـ argument عشان تختبره.`, done: R`[[pathdoc.bat "C:\Windows\System32;C:\nope-lab;;C:\Windows"]] طبع [[ok]] و [[MISSING C:\nope-lab]] و [[ok]] و [[entries=3 missing=1]] (الخانة الفاضية بين [[;;]] اتجاهلت)، و [[%errorlevel%]] بعده [[1]].`, sol: R`**هتشوف إيه:** سطر لكل فولدر في الـ PATH ([[ok]] أو [[MISSING]])، والعدد، وكود [[1]] لو فيه فولدر مش موجود.

~~~batch pathdoc.bat
@echo off
setlocal enabledelayedexpansion
if not "%~1"=="" (set "P=%~1") else (set "P=%PATH%")
set /a entries=0, missing=0
for %%p in ("!P:;=" "!") do (
  if not "%%~p"=="" (
    set /a entries+=1
    if exist "%%~p\" (echo ok      %%~p) else (echo MISSING %%~p& set /a missing+=1)
  )
)
echo entries=%entries% missing=%missing%
if %missing% gtr 0 exit /b 1
exit /b 0
~~~

~~~text الناتج: pathdoc.bat "C:\Windows\System32;C:\nope-lab;;C:\Windows"
ok      C:\Windows\System32
MISSING C:\nope-lab
ok      C:\Windows
entries=3 missing=1
(exit=1)
~~~

~~~text الناتج: على الـ PATH الحقيقي لجهاز التجربة (العدّ بس)
> pathdoc.bat > pd.txt & find /c "ok" pd.txt & find "entries" pd.txt
---------- PD.TXT: 26
---------- PD.TXT
entries=27 missing=1
~~~

- [[if exist "%%~p\"]]: الـ [[\]] في الآخر بيخلي الشرط «فولدر موجود» مش «أي ملف بالاسم ده».
- [[!P:;=" "!]] بالـ [[!]] مش [[%]]: لأن الـ PATH الحقيقي فيه فولدرات زي [[C:\Program Files (x86)\...]]، والـ [[)]] جواها كانت هتقفل البلوك لو اتفكّت بـ [[%]] وقت قراية الـ [[for]].
- [[;;]] اتجاهلت: [[entries=3]] مش ٤.
- الجهاز الحقيقي فيه فولدر واحد مش موجود من ٢٧ (برنامج اتشال وساب فولدره في الـ PATH). مش خطر، بس كل فولدر في الـ PATH بيتدوّر فيه مع كل أمر مش داخلي، فالـ PATH النضيف أسرع.` },
        { lvl: 'متوسط', t: R`إعدادات المشروع في ملف`, what: R`بدل ما تكتب [[set PORT=...]] كل مرة: [[env-dev.bat]] فيه سطور [[set "PORT=3000"]] و [[set "API_URL=..."]]، وسكربت الشغل بيعمل [[call env-dev.bat]] في أوله ويطبع اللي اتحمّل بـ [[set PORT]] و [[set API_URL]]. وكل قيمة بالتنصيص عشان المسافات المستخبية (درس set / setx).`, done: R`السكربت بيطبع [[PORT=3000]] و [[API_URL=http://localhost:3000]]، ولو حطيت مسافة في آخر سطر في الملف [[echo (%PORT%)]] لسه بيطبع [[(3000)]] لأن التنصيص قفل القيمة.`, sol: R`**هتشوف إيه:** ملف إعدادات، وسكربت شغل بيحمّله ويطبع اللي اتحمّل.

~~~batch env-dev.bat
@echo off
set "PORT=3000"
set "API_URL=http://localhost:3000"
~~~

(السطر التاني فيه مسافة بعد علامة التنصيص عن قصد.)

~~~batch work.bat
@echo off
setlocal
call "%~dp0env-dev.bat"
set PORT
set API_URL
echo (%PORT%)
~~~

~~~text الناتج
PORT=3000
API_URL=http://localhost:3000
(3000)
~~~

- [[call]] لازم: من غيره، تشغيل [[env-dev.bat]] من جوه [[work.bat]] بينقل التحكم ليه ومبيرجعش، فالسطور اللي بعده مش هتتنفّذ.
- [[env-dev.bat]] **من غير** [[setlocal]]: لو فيه [[setlocal]]، المتغيرات هتروح أول ما يخلص ومش هتوصل لـ [[work.bat]].
- [[work.bat]] فيه [[setlocal]]: القيم بتفضل جوه السكربت ومبتوسّخش النافذة.
- المسافة بعد [[set "PORT=3000" ]] اتجاهلت ([[(3000)]])، لأن التنصيص قفل القيمة (تمرين set 1).
- [[%~dp0]]: فولدر السكربت نفسه، فـ [[work.bat]] بيلاقي ملف الإعدادات حتى لو اتشغّل من فولدر تاني.` },
        { lvl: 'كبير', t: R`مبدّل البيئات`, what: R`[[use.bat dev]] أو [[use.bat prod]] بيحمّل [[env-<اسم>.bat]] في النافذة اللي انت فيها (من غير [[setlocal]] عشان القيم تفضل)، وبيضيف فولدر [[bin]] بتاع المشروع للـ PATH مرة واحدة بس مهما اتشغّل (بيفحص الأول بـ [[echo ;%PATH%; | find /i ";%~dp0bin;"]])، وبيكتب كل تبديل في [[use.log]] بالوقت، وبيرفض أي اسم مش ليه ملف برسالة وكود [[2]].`, done: R`[[call use.bat dev]] مرتين وبعدهم [[prod]] طبعوا [[now: dev PORT=3000]] مرتين و [[now: prod PORT=80]]، وعدّ فولدرات [[bin]] في الـ PATH بـ [[for %%p in ("%PATH:;=" "%")]] طلّع [[1]] مش ٣ (مش [[find /c]]: ده بيعدّ سطور، و [[echo]] بيطلّع سطر واحد، فبيقول [[1]] حتى لو [[bin]] متكرر ٣ مرات). و [[use.bat staging]] طبع [[unknown env: staging]] و [[use.bat]] من غير حاجة طبع [[usage: use dev|prod]] والاتنين [[%errorlevel%]] = [[2]]، و [[use.log]] فيه ٣ سطور بس.`, ext: R`زوّد [[use.bat list]] يطبع البيئات الموجودة من أسامي الملفات، و [[use.bat off]] يمسح متغيرات البيئة اللي اتحمّلت ويشيل [[bin]] من الـ PATH، وخلّي الـ prompt يبيّن اسم البيئة.`, sol: R`**هتشوف إيه:** [[call use.bat dev]] بيحمّل البيئة في نافذتك ويضيف [[bin]] للـ PATH مرة واحدة، ويكتب في [[use.log]]، ويرفض أي اسم ملوش ملف.

~~~batch use.bat
@echo off
if "%~1"=="" (echo usage: use dev^|prod& exit /b 2)
if not exist "%~dp0env-%~1.bat" (echo unknown env: %~1& exit /b 2)
call "%~dp0env-%~1.bat"
echo ;%PATH%; | find /i ";%~dp0bin;" >nul || set "PATH=%PATH%;%~dp0bin"
set "ENV_NAME=%~1"
>>"%~dp0use.log" echo %date% %time:~0,8% %~1
echo now: %~1 PORT=%PORT%
exit /b 0
~~~

~~~batch env-prod.bat
@echo off
set "PORT=80"
set "API_URL=https://api.example.com"
~~~

~~~batch count.bat (اختبار: بيشغّل use ٣ مرات ويعدّ bin في الـ PATH)
@echo off
call %1 dev
call %1 dev
call %1 prod
echo find /c says:
echo ;%PATH%; | find /c /i "\bin;"
set n=0
for %%p in ("%PATH:;=" "%") do if /i "%%~p"=="%~dp0bin" set /a n+=1
echo real count of bin entries: %n%
~~~

~~~text الناتج: count.bat use.bat
now: dev PORT=3000
now: dev PORT=3000
now: prod PORT=80
find /c says:
1
real count of bin entries: 1
~~~

~~~text الناتج: use.bat staging، و use.bat من غير حاجة، و use.log
unknown env: staging
errorlevel=2
usage: use dev|prod
errorlevel=2
---------- USE.LOG: 3
~~~

**الحتت المهمة:**

- مفيش [[setlocal]] في [[use.bat]]: المطلوب إن القيم **تفضل** في نافذتك بعد ما يخلص. ولازم يتنادى بـ [[call]] من سكربت تاني.
- [[echo ;%PATH%; | find /i ";%~dp0bin;"]]: الـ [[;]] على الناحيتين بتخلي المقارنة على فولدر كامل، فـ [[C:\proj\bin]] متتلخبطش مع [[C:\proj\bin2]].
- [[use.log]] فيه ٣ سطور بس: الاسم الغلط والفاضي بيخرجوا قبل سطر اللوج.
- [[^|]] في رسالة الـ usage عشان CMD ميفهمهاش pipe.

**فخ في طريقة التأكد نفسها:** الـ done كان بيقول تتأكد بـ [[echo ;%PATH%; | find /c /i "\bin;"]] وتشوف [[1]] مش ٣. جرّبت نسخة **بايظة** من [[use.bat]] من غير سطر الفحص:

~~~text الناتج: count.bat use-bad.bat
now: dev PORT=3000
now: dev PORT=3000
now: prod PORT=80
find /c says:
1
real count of bin entries: 3
~~~

[[find /c]] بيعدّ **السطور** اللي فيها الكلمة، و [[echo]] بيطلّع سطر واحد بس، فالنتيجة [[1]] سواء [[bin]] موجود مرة ولا ١٠٠ مرة. العدّ الصح بيقسم الـ PATH فولدر فولدر ([[for %%p in ("%PATH:;=" "%")]]) ويعدّ اللي بيساوي [[bin]] بالظبط، وده اللي طلّع [[3]] للبايظة و [[1]] للصح.` },
        { lvl: 'فكرة', t: R`شيل بتاعك انت`, what: R`اختار أكتر ٥ حاجات بتعيدها في أول كل جلسة شغل (تروح لفولدر، تحمّل متغيرات، تشغّل أداة، تفتكر أمر طويل) وخليهم ملف واحد يتشغّل مع كل نافذة CMD، فيه ماكروز ومتغيرات ورسالة بتقولك انت فين. انت اللي بتقرر المحتوى.`, done: R`نافذة جديدة بتفتح جاهزة في أقل من ثانية، والملف فيه تعليق [[REM]] فوق كل جزء بيشرح ليه موجود، ومفيهوش أي باسورد أو توكن مكتوب.`, ext: R`خلّيه يشتغل تلقائي مع بروفايل Command Prompt في Windows Terminal بـ [[cmd /k]]، واعمله ريبو صغير على GitHub بـ README.`, sol: R`**النسخة النموذجية:** ملف [[myshell.bat]] بيتشغّل مع كل نافذة CMD، وكل جزء فوقه [[REM]] بيقول ليه.

~~~batch myshell.bat
@echo off
REM 1) work folder: every session starts in projects
cd /d "%USERPROFILE%\projects" 2>nul || cd /d "%USERPROFILE%"
REM 2) shortcuts I type every day (file next to this script)
doskey /macrofile="%~dp0macros.txt"
REM 3) settings for local work - no passwords or tokens here, those stay in a .env the app reads
set "NODE_ENV=development"
set "EDITOR=code"
REM 4) my tools folder, added once only
echo ;%PATH%; | find /i ";%USERPROFILE%\tools;" >nul || set "PATH=%PATH%;%USERPROFILE%\tools"
REM 5) where am I
title %USERNAME% - %CD%
echo Ready in %CD%. Macros: doskey /macros
~~~

~~~text التشغيل
cmd /k "%USERPROFILE%\myshell.bat"
~~~

**ليه التصميم ده:**

- **حاجات خفيفة بس**: [[cd]] و [[doskey]] و [[set]] و [[title]] كلها أوامر داخلية، فالنافذة بتفتح جاهزة فورًا. مفيش [[git fetch]] ولا [[npm]] في البداية، لأنهم بيعطّلوا كل نافذة جديدة.
- **[[cd /d ... || cd /d %USERPROFILE%]]**: لو فولدر projects مش موجود على جهاز تاني، النافذة مبتقعش.
- **مفيش أسرار**: الملف ده ممكن يترفع على GitHub (الـ ext)، فأي باسورد أو توكن مكانه ملف [[.env]] بره الريبو.
- **الـ PATH مرة واحدة** بنفس فحص [[use.bat]]، عشان [[cmd /k]] جوه [[cmd /k]] ميكرّرش الفولدر.
- **الـ ext**: في Windows Terminal ← Settings ← Command Prompt ← Command line: [[%SystemRoot%\System32\cmd.exe /k "%USERPROFILE%\myshell.bat"]].

~~~text اتجرّب: cmd /k myshell.bat في نافذة جديدة، والأوامر بعده جاية من ملف (set NODE_ENV و cd)
NODE_ENV=development
C:\Users\ali
~~~

جهاز التجربة مفيهوش فولدر [[projects]]، فالـ [[|| cd /d "%USERPROFILE%"]] اشتغل والنافذة فتحت في فولدر اليوزر بدل ما تقع.

**فخ في طريقة الاختبار:** التجربة دي اتعملت بنافذة جديدة الأوامر بتاعتها جاية من ملف بدل الكيبورد، وفي الطريقة دي سطر [[doskey /macrofile]] خلّى النافذة متقراش باقي الأوامر خالص (مفيش ولا سطر اتكتب). من غير سطر [[doskey]] كل حاجة اشتغلت. فـ [[doskey]] اتجرّب لوحده في المشروع ١ (الـ ١٠ ماكروز اتحمّلوا)، والملف كامل محتاج نافذة عادية بتكتب فيها انت.` },
      ],
      items: [
        {
          cmd: "set / setx",
          ref: [{ t: "Microsoft Learn: set", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/set_1" }, { t: "Microsoft Learn: setx", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/setx" }],
          title: "متغيرات البيئة",
          desc: R`متغيرات البيئة قيم بيشوفها أي برنامج بتشغّله، زي [[PATH]] (الفولدرات اللي بيدوّر فيها على البرامج) و [[USERPROFILE]] و [[TEMP]]. [[set]] لوحده بيعرضهم كلهم، و [[set PORT=3000]] بيعمل متغير للنافذة دي بس، ومن غير مسافات حوالين [[=]]. وبتقرا القيمة بالمتغير بين علامتين [[%]]: [[echo %PORT%]]، زي [[$PORT]] في bash.

[[setx]] بيحفظ المتغير دايمًا في إعدادات اليوزر، بس بيظهر في النوافذ الجديدة بس، مش في اللي انت فيها. والقيمة اللي فيها مسافات أو رموز بين علامات تنصيص.

تحذير مهم: متعملش [[setx PATH "%PATH%;..."]] أبدًا. [[%PATH%]] في النافذة دي هو PATH النظام واليوزر لازقين في بعض، و setx بيكتبهم كلهم في PATH اليوزر، وبيقص أي حاجة بعد 1024 حرف. عدّل الـ PATH من Edit environment variables في ويندوز. وفي ملفات bat المتغيرات بتتعمل بنفس الطريقة، والتفاصيل في «set و %1» و «setlocal / endlocal».`,
          example: R`set
set PORT=3000
echo %PORT%
echo %PATH%
setx API_URL "http://localhost:3000"`,
          try: "اعمل set لمتغير واطبعه، وافتح نافذة جديدة ولاحظ إنه مش موجود.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** ملف [[port.bat]] فيه [[@echo off]] وبعده [[set PORT=3000 ]] (فيه مسافة بعد الـ 0 مش باينة) وبعده [[echo (%PORT%)]]. هيطبع إيه؟ وبعدين بدّل السطر بـ [[set "PORT=3000"]] وشغّله تاني.`, done: R`الأولى طبعت [[(3000 )]] بالمسافة جوه القوس، والتانية [[(3000)]]. فهمت إن [[set]] بياخد كل حاجة لحد آخر السطر، والتنصيص حوالين [[PORT=3000]] كله هو اللي بيقفل القيمة.`, sol: R`~~~batch port.bat
@echo off
set PORT=3000
echo (%PORT%)
set "PORT=3000"
echo (%PORT%)
~~~

~~~text الناتج
(3000 )
(3000)
~~~

السطر التاني فيه مسافة بعد [[3000]] مش باينة في المحرر. [[set PORT=3000 ]] بياخد **كل** اللي بعد [[=]] لحد آخر السطر، فالقيمة بقت [[3000 ]] بالمسافة. و [[set "PORT=3000"]]: التنصيص حوالين الاسم والقيمة مع بعض بيقفل القيمة عند علامة التنصيص التانية، وأي مسافة بعدها بتتجاهل.

ليه ده مهم: [[node server.js --port %PORT%]] هيوصله [[3000 ]] وغالبًا هيشتغل، لكن [[if "%PORT%"=="3000"]] هيطلع false، و [[http://localhost:%PORT%/api]] هيبقى فيه مسافة في نص اللينك. عشان كده القاعدة: [[set "NAME=value"]] دايمًا.` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من [[set /?]] اعرف إزاي تعرض المتغيرات اللي اسمها بيبدأ بحروف معينة بس، وبيحصل إيه لو الاسم مش موجود خالص. جرّب [[set PO]] و [[set NOPE]] وبعدها [[echo %errorlevel%]].`, done: R`[[set PO]] طبع [[PORT=3000]] (وأي متغير تاني بيبدأ بـ PO). و [[set NOPE]] طبع [[Environment variable NOPE not defined]] و [[%errorlevel%]] بقى [[1]]، فـ [[set NAME >nul 2>&1 || echo missing]] بقت طريقة تسأل بيها «المتغير موجود؟».`, sol: R`~~~cmd
set /? | findstr /n /c:"SET P" /c:"all variables that begin"
~~~

~~~text الناتج
16:    SET P
18:would display all variables that begin with the letter 'P'
~~~

~~~batch setq.bat
@echo off
set PORT=3000
set PO
set NOPE
echo errorlevel=%errorlevel%
set NOPE >nul 2>&1 || echo missing
~~~

~~~text الناتج
PORT=3000
Environment variable NOPE not defined
errorlevel=1
missing
~~~

- [[set PO]] (اسم ناقص من غير [[=]]) بيعرض كل متغير اسمه **بيبدأ** بالحروف دي. ده مكتوب في [[set /?]] (السطر ١٦ و ١٨).
- لو مفيش ولا متغير بيبدأ بيهم: الرسالة دي و [[errorlevel]] [[1]].
- فـ [[set NAME >nul 2>&1 || echo missing]] = «فيه متغير بيبدأ بـ NAME؟». خلي بالك من «بيبدأ»: [[set PO]] بينجح حتى لو [[PO]] نفسه مش موجود بس [[PORT]] موجود. لو عايز الاسم بالظبط استخدم [[if defined PO]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** متغير مش موجود اسمه [[UNDEF]]: اكتب [[echo %UNDEF%]] في نافذة CMD، وبعدين حط نفس السطر جوه ملف [[.bat]] بعد [[@echo off]]، وزوّد في الملف [[echo x%UNDEF%x]].`, done: R`النافذة طبعت [[%UNDEF%]] زي ما هي، والملف طبع [[ECHO is off.]] (المتغير اتشال فبقى [[echo]] لوحدها) و [[xx]]. يعني جوه السكربت المتغير الفاضي بيختفي، وعشان كده بتكتب [[if defined UNDEF]] أو [[echo(%UNDEF%]] بدل ما تعتمد على اللي هيتطبع.`, sol: R`~~~cmd
echo %UNDEF%
~~~

~~~text الناتج (في نافذة CMD، أو cmd /c)
%UNDEF%
~~~

~~~batch undef.bat
@echo off
echo %UNDEF%
echo x%UNDEF%x
echo(%UNDEF%
~~~

~~~text الناتج
ECHO is off.
xx

~~~

- **في النافذة**: متغير مش موجود بيفضل زي ما هو بالنص، [[%UNDEF%]].
- **جوه [[.bat]]**: متغير مش موجود بيتبدّل بلا حاجة. فـ [[echo %UNDEF%]] بقت [[echo]] لوحدها، و [[echo]] لوحدها بتطبع حالة الـ echo: [[ECHO is off.]]. و [[x%UNDEF%x]] بقت [[xx]].
- [[echo(%UNDEF%]]: الـ [[(]] لازقة في [[echo]] بتخليها تطبع اللي بعدها حتى لو فاضي، فطلع سطر فاضي بدل [[ECHO is off.]].

القاعدة: في السكربت متعتمدش على اللي هيتطبع عشان تعرف المتغير موجود ولا لأ: [[if defined UNDEF (...) else (...)]]. والفرق بين النافذة والملف ده هتلاقيه تاني في [[%%i]] و [[%i]] (درس for).` },
            { lvl: 'تطبيق', t: R`**مسألة:** [[set d=2026-11-03]] وطلّع منه السنة والشهر وآخر خانتين بـ [[%d:~بداية,طول%]]، واطبع التاريخ بالشكل [[03/11/2026]]. وبعدين [[set s=hello world]] وبدّل المسافة بـ [[_]] من غير ما تكتب الكلام تاني.`, done: R`[[%d:~0,4%]] طلّع [[2026]] و [[%d:~5,2%]] طلّع [[11]] و [[%d:~-2%]] طلّع [[03]]، والسطر طبع [[03/11/2026]]. و [[%s: =_%]] طبع [[hello_world]] و [[%s:world=cmd%]] طبع [[hello cmd]]. ده نفس الأسلوب اللي هتحتاجه مع [[%date%]] (درس «%time% فيه مسافة و %date% فيه /»).`, sol: R`~~~batch sub.bat
@echo off
set d=2026-11-03
echo %d:~0,4% %d:~5,2% %d:~-2%
echo %d:~-2%/%d:~5,2%/%d:~0,4%
set s=hello world
echo %s: =_%
echo %s:world=cmd%
~~~

~~~text الناتج
2026 11 03
03/11/2026
hello_world
hello cmd
~~~

- [[%d:~0,4%]]: من الحرف رقم 0 (أول حرف)، ٤ حروف = [[2026]].
- [[%d:~5,2%]]: الحرف رقم 5 هو بعد [[2026-]] (٥ حروف: 0 لـ 4)، وحرفين = [[11]].
- [[%d:~-2%]]: رقم سالب = عدّ من الآخر، فآخر حرفين = [[03]].
- [[%s: =_%]]: بدّل كل مسافة بـ [[_]]. و [[%s:world=cmd%]]: بدّل الكلمة. التبديل بيمسك **كل** المرات مش أول واحدة بس.

الغلطة الشائعة: العدّ من 1. أول حرف رقمه 0، فـ [[%d:~1,4%]] هتطلّع [[026-]].` },
            { lvl: 'تحدي', t: R`**محاكاة:** ملف أوله [[setlocal]] بيعمل [[tools\mytool.bat]] فيه [[@echo hello from mytool]]، وبيجرّب [[call mytool]] قبل وبعد [[set "PATH=%PATH%;%~dp0tools"]]، وفي الآخر [[set PATH=]] ويجرّب [[where cmd]] و [[ping -n 1 127.0.0.1]]. اكتب توقّعك لكل سطر قبل ما تشغّل.`, done: R`قبل الـ PATH: [[ 'mytool' is not recognized as an internal or external command]] و errorlevel [[1]] (مع [[call]]). بعده: [[hello from mytool]]. وبعد [[set PATH=]] حتى [[where]] و [[ping]] قالوا [[is not recognized]] و errorlevel [[9009]]، و [[%SystemRoot%\System32\where.exe /?]] بالمسار الكامل اشتغل. ولما الملف خلص، النافذة رجعت طبيعية لأن [[setlocal]] رجّع الـ PATH القديم.`, sol: R`التوقع (قبل التشغيل): قبل الـ PATH [[mytool]] مش هيتلاقي، وبعده هيشتغل، وبعد [[set PATH=]] حتى أوامر ويندوز (مش الداخلية) هتقع.

~~~batch pathsim.bat
@echo off
setlocal
mkdir tools 2>nul
> tools\mytool.bat echo @echo hello from mytool
call mytool
echo errorlevel=%errorlevel%
set "PATH=%PATH%;%~dp0tools"
call mytool
set PATH=
where cmd
echo errorlevel=%errorlevel%
ping -n 1 127.0.0.1
echo errorlevel=%errorlevel%
%SystemRoot%\System32\where.exe cmd
~~~

~~~text الناتج: pathsim.bat & where where
'mytool' is not recognized as an internal or external command,
operable program or batch file.
errorlevel=1
hello from mytool
'where' is not recognized as an internal or external command,
operable program or batch file.
errorlevel=9009
'ping' is not recognized as an internal or external command,
operable program or batch file.
errorlevel=9009
ERROR: Environment variable "PATH" is not found.
INFO: Could not find files for the given pattern(s).
C:\Windows\System32\where.exe
~~~

- [[call mytool]] اللي مش موجود: الكود [[1]] مع [[call]]، و [[9009]] من غيره (الـ done صح). الفرق إن [[call]] نفسه هو اللي فشل.
- بعد [[set PATH=]]: [[where]] و [[ping]] برامج [[.exe]] في [[System32]]، و CMD بيلاقيهم عن طريق الـ PATH بس، فوقعوا بـ [[9009]]. الأوامر الداخلية ([[echo]] و [[set]] و [[cd]]) فضلت شغالة لأنها جوه [[cmd.exe]] نفسه.
- [[%SystemRoot%\System32\where.exe cmd]] بالمسار الكامل **اشتغل** بس قال [[ERROR: Environment variable "PATH" is not found.]]: البرنامج لقيناه، بس هو نفسه بيدوّر في الـ PATH اللي مسحناه. و [[where.exe /?]] بالمسار الكامل طبع الـ help عادي (ده اللي الـ done كان قاصده).
- آخر سطر ([[where where]] بعد ما الملف خلص) لقى [[where.exe]]: [[setlocal]] رجّع الـ PATH القديم أول ما السكربت انتهى. ده سبب إن أي سكربت بيلعب في الـ PATH يبدأ بـ [[setlocal]].` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك بيقول «هزوّد فولدر للـ PATH بسرعة: [[setx PATH "%PATH%;C:\tools"]]». اكتبله ٣ سطور: إيه اللي هيحصل، وليه مش هيشوف التغيير في نافذته، والطريقة الصح. استخدم [[setx /?]] (قراية بس، متشغّلش setx).`, done: R`كتبت إن [[%PATH%]] في النافذة = PATH النظام + PATH اليوزر لازقين، فـ setx هيكتبهم الاتنين في PATH اليوزر ويكرّر كل حاجة، وإن وثائق Microsoft بتقول القيمة بتتقص عند 1024 حرف، ونقلت سطر [[setx /?]] بالنص: [[will be available in future command windows but not in the current CMD.exe command window.]]، والصح: Edit environment variables، أو [[set "PATH=%PATH%;C:\tools"]] للنافذة دي بس.`, sol: R`~~~cmd
setx /? | findstr /n /c:"future command windows" /c:"current CMD.exe"
~~~

~~~text الناتج
70:         will be available in future command windows but not in the
71:         current CMD.exe command window.
~~~

~~~text الرد لزميلك
١) %PATH% جوه النافذة = PATH بتاع النظام + PATH بتاعك لازقين في بعض. setx PATH "%PATH%;C:\tools" هيكتب الاتنين في PATH بتاعك انت، فكل فولدرات النظام هتتكرر، ولو الطول عدّى 1024 حرف القيمة بتتقص (من توثيق setx على Microsoft Learn) وتضيع فولدرات من آخرها.
٢) ومش هتشوف التغيير في النافذة دي: setx بيكتب في الـ registry للنوافذ الجديدة بس، والـ help بيقولها بالنص: «will be available in future command windows but not in the current CMD.exe command window.»
٣) الصح: للنافذة دي بس set "PATH=%PATH%;C:\tools"، وللدايم Start ← «Edit environment variables for your account» ← Path ← New ← C:\tools، وافتح نافذة جديدة.
~~~

([[setx /?]] اتشغّل قراية بس. [[setx]] نفسه متشغّلش لأنه بيغيّر متغيرات اليوزر الدائمة. حد الـ 1024 مش مكتوب في الـ help ده، فهو من التوثيق.)` },
          ],
          deep: {
            why: "متغيرات البيئة في CMD. [[set]] للجلسة الحالية، [[setx]] للحفظ الدائم.",
            how: R`[[set VAR=value]] بيضبط المتغير للجلسة الحالية بس. [[echo %VAR%]] بيقراه (نسبة مئوية من الطرفين).

[[setx VAR value]] بيحفظ دائم في الـ registry للـ user. بيأثر على الجلسات الجديدة مش الحالية.

[[setx VAR value /m]] للـ System (كل المستخدمين)، محتاج Admin.

[[set]] من غير حاجة بيعرض كل المتغيرات. [[set JAVA]] بيعرض المتغيرات اللي بتبدأ بـ JAVA.`,
            when: "تضبط JAVA_HOME أو NODE_ENV. (الـ PATH عدّله من System Properties مش بـ setx.)",
            mistakes: "set بيضيف المسافات لو كتبت [[set VAR = value]] (مسافة قبل وبعد =). اكتب [[set VAR=value]] بدون مسافات."
          },
          teach: R`## الأول: متغير البيئة يعني إيه؟

متغير البيئة (environment variable) اسم وجنبه قيمة، شايلهم ويندوز لكل برنامج شغال. ولما برنامج يشغّل برنامج تاني، التاني بياخد **نسخة** منهم. فـ Node و Python و git كلهم يقدروا يقروا [[PATH]] و [[USERPROFILE]] واللي انت تعمله. الأوامر اتشغّلت هنا في CMD على ويندوز 11، إلا [[setx]] (تحت ليه)، والأسامي في الناتج متغيّرة.

---

## ١. [[set]] لوحده: كله

~~~cmd
set
~~~

بيطبع كل المتغيرات بالشكل [[اسم=قيمة]]، مترتبين أبجديًا، وهما كتير. سطرين منهم:

~~~text الناتج (جزء، اتشغّل فعلًا)
ALLUSERSPROFILE=C:\ProgramData
APPDATA=C:\Users\ali\AppData\Roaming
...
~~~

ولو كتبت بعده بداية اسم بيطبع اللي بيبدأوا بيها بس. [[set USER]]:

~~~text الناتج (اتشغّل فعلًا)
USERDOMAIN=MYPC
USERDOMAIN_ROAMINGPROFILE=MYPC
USERNAME=ali
USERPROFILE=C:\Users\ali
~~~

ولو مفيش ولا واحد: [[set NOPE]] طبع [[Environment variable NOPE not defined]].

---

## ٢. اعمل متغير: [[set PORT=3000]]

- [[set]] الأمر.
- [[PORT]] الاسم. الكابيتال عادة مش شرط: CMD مش بيفرق بين [[PORT]] و [[port]].
- [[=3000]] القيمة. كل حاجة بعد [[=]] لحد آخر السطر.

مش بيطبع حاجة. والمتغير ده موجود في **النافذة دي بس** (والبرامج اللي هتشغّلها منها)، ولما تقفلها يروح.

### المسافات حوالين [[=]]

في CMD المسافة جزء من الاسم والقيمة. جرّبت [[set PORT = 3000]] وبعدها [[set PORT]]:

~~~text الناتج (اتشغّل فعلًا)
PORT = 3000
~~~

شكله صح، بس اللي اتعمل متغير اسمه [[PORT ]] (بمسافة في الآخر) وقيمته [[ 3000]] (بمسافة في الأول). و [[echo [%PORT %]]] طبع [[[ 3000]]]. فاكتبها لازقة: [[set PORT=3000]].

---

## ٣. اقراه: [[echo %PORT%]]

[[%PORT%]]: الاسم بين علامتين [[%]] معناه «حط القيمة هنا». CMD بيبدّل [[%PORT%]] بـ [[3000]] **قبل** ما ينفّذ السطر، فـ [[echo]] بيشوف [[echo 3000]]:

~~~text الناتج (اتشغّل فعلًا)
3000
~~~

ولو المتغير مش موجود (افتح نافذة جديدة وجرّب)، CMD بيسيب الكلام زي ما هو:

~~~text الناتج في نافذة جديدة (اتشغّل فعلًا)
%PORT%
~~~

> «قبل ما ينفّذ السطر» دي مهمة: جرّبت [[set PORT=3000& echo %PORT%]] **في سطر واحد** وطبع [[%PORT%]]، لأن CMD بدّل [[%PORT%]] في السطر كله قبل ما [[set]] يشتغل. لما تكتبهم في سطرين بيشتغل عادي. وجوه ملف [[.bat]] نفس السطر طبع [[ECHO is off.]]: المتغير اللي مش موجود جوه ملف بيبقى فاضي مش الاسم زي ما هو، فبقى [[echo]] لوحده. وده بالظبط موضوع درس «%errorlevel% و !errorlevel!».

---

## ٤. [[echo %PATH%]]

[[PATH]] أهم متغير: لستة فولدرات مفصولة بـ [[;]]، ولما تكتب اسم برنامج ([[git]] مثلًا)، CMD بيدوّر عليه فيهم بالترتيب (درس where). الناتج سطر واحد طويل جدًا، أوله هنا:

~~~text الناتج (أول ٦٠ حرف، اتشغّل فعلًا)
C:\Users\ali\AppData\Local\Microsoft\WindowsApps\Microsoft
~~~

(طلّعت أول ٦٠ حرف بـ [[%PATH:~0,60%]]: [[:~0,60]] بعد الاسم معناها «من الحرف رقم 0، خد 60 حرف».)

---

## ٥. احفظه دايمًا: [[setx API_URL "http://localhost:3000"]]

[[setx]] (set extended) برنامج منفصل مش جزء من CMD، وبيكتب المتغير في إعدادات اليوزر في الريجستري:

- [[API_URL]] الاسم، **من غير [[=]]**: في setx الاسم والقيمة مفصولين بمسافة.
- [[" "]] حوالين القيمة عشان فيها رموز زي [[:]] و [[/]]، وأي قيمة فيها مسافة لازم كده.

جربته على متغير تجربة اسمه [[LAB_COURSE_URL]] ومسحته بعدها:

~~~cmd
setx LAB_COURSE_URL "http://localhost:3000"
echo here=%LAB_COURSE_URL%
reg query HKCU\Environment /v LAB_COURSE_URL
reg delete HKCU\Environment /v LAB_COURSE_URL /f
~~~

~~~text الناتج (اتشغّل فعلًا)

SUCCESS: Specified value was saved.
here=

HKEY_CURRENT_USER\Environment
    LAB_COURSE_URL    REG_SZ    http://localhost:3000

The operation completed successfully.
~~~

- النافذة اللي انت فيها **مش بتتغيّر**: [[here=]] فاضي (جوه ملف .bat؛ في النافذة مباشرة [[echo %LAB_COURSE_URL%]] بيطبع الاسم زي ما هو). النوافذ اللي هتفتحها بعد كده من Start أو Explorer بس هي اللي هتلاقيه، لأن كل نافذة بتاخد نسختها من المتغيرات وهي بتفتح.
- اتكتب في [[HKCU\Environment]]: ده مكان متغيرات اليوزر الدايمة، و [[reg query]] بيأكده.
- [[reg delete ... /f]] بيشيله تاني. (setx مالوش أمر مسح؛ [[setx NAME ""]] بيسيبه موجود بقيمة فاضية.)

و [[setx ... /m]] (machine) لكل اليوزرز، ومحتاج أدمن.

---

## ٦. setx بيقرا القيمة من ملف أو من الريجستري

setx مش بس [[الاسم القيمة]]: يقدر يطلّع القيمة من ملف نصي (سطر كذا، كلمة كذا) أو من قيمة في الريجستري. اتجرّب على متغيرات معمل اسمها كلها بيبدأ بـ [[LAB_COURSE_]] ومفتاح [[HKCU\Software\LabCourse]]، واتمسحوا كلهم في الآخر بـ [[reg delete]]، وعلى ملف [[app.cfg]] ده:

~~~text app.cfg
name shop-api
version 2.4.1
port 3000
db host=127.0.0.1,user=lab
~~~

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[setx /f]] | الملف اللي هتقرا منه، ومعاه لازم [[/a]] أو [[/r]] أو [[/x]] | [[setx /f app.cfg]] لوحده مش كفاية: لازم تقوله أنهي حتة |
| [[setx /x]] | اعرض الملف بإحداثيات كل كلمة، من غير ما تحفظ حاجة | [[setx /f app.cfg /x]] طبع [[(0,0 name)(0,1 shop-api)]] و [[(1,0 version)(1,1 2.4.1)]] و [[(2,0 port)(2,1 3000)]]: السطر الأول رقمه **0** مش 1، والكلمة الأولى 0. شغّله الأول دايمًا عشان تعرف الأرقام |
| [[setx /a]] | خد الكلمة اللي في السطر [[x]] والمكان [[y]] بالظبط | [[setx LAB_COURSE_VER /f app.cfg /a 1,1]] طبع [[Extracted value: 2.4.1.]] و [[SUCCESS: Specified value was saved.]]، و [[reg query HKCU\Environment /v LAB_COURSE_VER]] لقاه [[2.4.1]] |
| [[setx /r]] | زي [[/a]] بس الإحداثيات من مكان كلمة بتدوّر عليها | [[setx LAB_COURSE_PORT /f app.cfg /r 0,1 port]]: لقى [[port]]، ونفس السطر (0) والكلمة اللي بعدها (1)، فحفظ [[3000]]. أحسن من [[/a]] لو ترتيب السطور بيتغير. ولو الكلمة مش موجودة: [[ERROR: Coordinates (0,1) do not exist or specified text not found.]] وكود 1 |
| [[setx /d]] | فواصل زيادة غير المسافة والـ tab | من غيره [[host=127.0.0.1,user=lab]] كلمة واحدة [[(3,1 ...)]]. بـ [[/x /d "=,"]] اتقسمت [[(3,1 host)(3,2 127.0.0.1)(3,3 user)(3,4 lab)]]، و [[setx LAB_COURSE_DBUSER /f app.cfg /a 3,4 /d "=,"]] حفظ [[lab]] |
| [[setx /k]] | خد القيمة من الريجستري: المسار كامل وآخره اسم القيمة | بعد [[reg add HKCU\Software\LabCourse /v Channel /d stable /f]]، [[setx LAB_COURSE_CH /k HKEY_CURRENT_USER\Software\LabCourse\Channel]] طبع [[Extracted value: "stable".]] واتحفظ [[stable]]. المسار لازم مكتوب [[HKEY_CURRENT_USER]] بالاسم الطويل |
| [[setx /m]] | احفظ للجهاز كله ([[HKLM]]) مش لليوزر بس | من نافذة عادية [[setx LAB_COURSE_M test /m]] طلّع [[ERROR: Access to the registry path is denied.]] وكود 1، ومتحفظش حاجة. محتاج نافذة أدمن |

ليه ده مفيد؟ سكربت تسطيب ممكن يقرا رقم النسخة من ملف الإعدادات ويحفظه متغير من غير ما تكتب [[for /f]]. بس افتكر إن setx بيكتب للنوافذ **الجديدة** بس، فالسكربت نفسه مش هيشوف المتغير؛ وجوه السكربت [[for /f]] و [[set]] أنسب.

والمسح بعد التجربة (متغيرات اليوزر في [[HKCU\Environment]]):

~~~cmd
for %v in (LAB_COURSE_VER LAB_COURSE_PORT LAB_COURSE_DBUSER LAB_COURSE_CH) do reg delete HKCU\Environment /v %v /f
reg delete HKCU\Software\LabCourse /f
~~~

---

## الخلاصة

| عايز | الأمر | بيعيش قد إيه |
|---|---|---|
| كل المتغيرات | [[set]] | — |
| اللي بيبدأوا بكذا | [[set USER]] | — |
| متغير مؤقت | [[set PORT=3000]] (من غير مسافات) | النافذة دي |
| اقرا قيمة | [[echo %PORT%]] | — |
| متغير دايم | [[setx NAME "value"]] (من غير [[=]]) | النوافذ الجديدة |

> [[set]] بـ [[=]] ومن غير مسافات، و [[setx]] بمسافة ومن غير [[=]]. ومتعملش [[setx PATH "%PATH%;..."]] أبدًا: عدّل الـ PATH من شاشة Environment Variables.`,
          lines: [
            R`[[set]] لوحده بيطبع كل متغيرات البيئة في الجلسة دي بالترتيب الأبجدي في شكل [[NAME=value]]، زي [[env]] في bash. و [[set P]] بيطبع اللي بيبدأوا بـ P بس، أسرع من إنك تدوّر في اللستة كلها.`,
            R`بيعمل متغير اسمه [[PORT]] قيمته [[3000]] في النافذة دي بس، ويضيع أول ما تقفلها. ممنوع مسافات حوالين [[=]]: [[set PORT = 3000]] بيعمل متغير اسمه «PORT» ومعاه مسافة وقيمته « 3000»، و [[%PORT%]] يطلع فاضي.`,
            R`[[%PORT%]] بيتبدّل بقيمة المتغير قبل ما [[echo]] يشتغل، فبيطبع [[3000]]. ولو المتغير مش موجود، في الـ prompt بيطبع [[%PORT%]] زي ما هو، وفي ملف .bat بيطلع فاضي.`,
            R`[[PATH]] لستة فولدرات مفصولة بـ [[;]]، و CMD بيدوّر فيها بالترتيب على أي أمر بتكتبه (بعد الفولدر الحالي). لو برنامج سطبته بيقول [[is not recognized]]، يبقى الفولدر بتاعه مش في اللستة دي.`,
            R`[[setx]] بيحفظ المتغير لليوزر في الـ registry، فيفضل موجود بعد ما تقفل وتفتح وبعد الـ restart. بس النافذة الحالية مش بتشوفه: افتح CMD جديد. ومفيش [[=]] هنا، الاسم وبعده مسافة وبعده القيمة، والتنصيص يحمي القيمة لو فيها مسافات أو رموز.`,
          ],
          sol: R`[[set PORT=3000]] وبعدين [[echo %PORT%]] بيطبع [[3000]]. افتح نافذة CMD جديدة واكتب [[echo %PORT%]]: هيطبع [[%PORT%]] زي ما هي، لأن CMD لما المتغير مش موجود بيسيب الكلام زي ما هو بدل ما يطبع فاضي.

لو عايزه يفضل استخدم [[setx PORT 3000]]، هيقولك [[SUCCESS: Specified value was saved.]]، بس في النافذة الحالية [[echo %PORT%]] مش هتتأثر، النوافذ الجديدة بس. (setx مجربتهوش هنا لأنه بيكتب في الـ registry بشكل دائم؛ الرسالة من توثيق setx على Microsoft Learn، وإنه بيأثر على النوافذ الجديدة بس مكتوب في [[setx /?]].) وخد بالك من [[set PORT = 3000]] بمسافات، ده بيعمل متغير اسمه [["PORT "]] بمسافة وقيمته [[" 3000"]]: جربتها و [[echo [%PORT %]]] طبع [[[ 3000]]].`
        },
        {
          cmd: "doskey",
          ref: [{ t: "Microsoft Learn: doskey", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/doskey" }],
          title: "اختصارات",
          desc: R`[[doskey]] بيعمل اختصارات (macros) للأوامر الطويلة، زي [[alias]] في bash. الشكل: الاسم الجديد، و [[=]]، والأمر الحقيقي. فـ [[doskey gs=git status]] بيخلي [[gs]] تشغّل git status.

[[$*]] جوه الـ macro معناها «أي حاجة اتكتبت بعد الاختصار»، فـ [[ll src]] بتبقى [[dir /a src]]. وفيه [[$1]] و [[$2]] للـ arguments بالترتيب، و [[$T]] بتفصل أمرين جوه macro واحد. و [[doskey /macros]] بيعرض اللي عملته.

الاختصارات دي بتروح لما تقفل النافذة، ومش بتشتغل جوه ملفات bat ولا في PowerShell. عشان تفضل: حطها في ملف macros.txt (كل سطر [[gs=git status]]) وحمّله بـ [[doskey /macrofile=macros.txt]]. و F7 في CMD بيفتح قايمة بالأوامر اللي كتبتها، و F8 بيكمّل من التاريخ.`,
          example: R`doskey ll=dir /a $*
doskey gs=git status`,
          try: "اعمل alias اسمه ll وجربه.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** ملف [[mac.bat]] فيه [[doskey gs=git status $*]] و [[doskey ll=dir /a $*]] و [[doskey /macros]]، وبعدهم سطر فيه [[gs]] لوحدها و [[echo %errorlevel%]]. توقّع قبل ما تشغّل.`, done: R`[[doskey /macros]] طبع [[gs=git status $*]] و [[ll=dir /a $*]]، بس سطر [[gs]] طلّع [[ 'gs' is not recognized as an internal or external command]] و errorlevel [[9009]]: الماكرو بيتبدّل بس في اللي بتكتبه بإيدك في النافذة، مش جوه ملف [[.bat]].`, sol: R`~~~batch mac.bat
doskey gs=git status $*
doskey ll=dir /a $*
doskey /macros
gs
echo %errorlevel%
~~~

~~~text الناتج (الملف من غير @echo off، فكل سطر بيتطبع قبل ما يتنفّذ)
C:\lab>doskey gs=git status $*

C:\lab>doskey ll=dir /a $*

C:\lab>doskey /macros
gs=git status $*
ll=dir /a $*

C:\lab>gs
'gs' is not recognized as an internal or external command,
operable program or batch file.

C:\lab>echo 9009
9009
~~~

- [[doskey /macros]] طبع الاتنين: التعريف اشتغل.
- بس [[gs]] جوه نفس الملف فشل بـ [[9009]]. الماكرو بيتبدّل لما **انت** تكتب سطر في النافذة وتدوس Enter، مش لما CMD يقرا سطر من ملف [[.bat]].
- [[echo 9009]] في السطر اللي قبل الأخير: الـ [[%errorlevel%]] اتفك قبل ما يتطبع، فبتشوف الرقم مكانه.

يعني الماكروز لراحتك في النافذة، والسكربتات بتكتب الأمر كامل.` },
            { lvl: 'تطبيق', t: R`**ابني:** ملف [[macros.txt]] فيه سطرين على الأقل: [[ls=dir /b $*]] و [[up=cd ..$Tcd]]، وحمّله بـ [[doskey /macrofile=macros.txt]]، واعرض اللي اتحمّل.`, done: R`[[doskey /macros]] طبع [[ls=dir /b $*]] و [[up=cd ..$Tcd]] جنب الماكروز القديمة (الملف بيزوّد مش بيمسح)، ولما كتبت [[up]] بإيدك في النافذة طلعت فولدر لفوق وبعدها اتطبع المسار الجديد، لأن [[$T]] فصلت أمرين.`, sol: R`~~~text macros.txt
ls=dir /b $*
up=cd ..$Tcd
~~~

~~~cmd
doskey gs=git status $*
doskey /macrofile=macros.txt
doskey /macros
~~~

~~~text الناتج
gs=git status $*
ll=dir /a $*
ls=dir /b $*
up=cd ..$Tcd
~~~

- [[/macrofile=]] زوّد [[ls]] و [[up]] جنب [[gs]] اللي كانت موجودة: الملف بيزوّد ومبيمسحش.
- [[ll]] ظهرت كمان مع إني معرّفتهاش في التشغيلة دي: كانت من تمرين 1 في **تشغيلة تانية خالص** ([[cmd /c]] منفصل). الماكروز متخزّنة في نافذة الكونسول نفسها مش في [[cmd.exe]]، فأي CMD يتفتح في نفس النافذة بيشوفها. لما النافذة تتقفل بتروح.
- [[$T]] في [[up]] فاصل بين أمرين: [[cd ..]] وبعده [[cd]] لوحده (بيطبع المسار الحالي).

(تحميل الملف وعرضه اتشغّل. كتابة [[up]] بإيدك في نافذة تفاعلية متجرّبتش هنا لأن الماكرو بيشتغل بس على الكتابة من الكيبورد. المتوقع من [[doskey /?]]: [[$T     Command separator.  Allows multiple commands in a macro.]]، يعني تطلع فولدر وبعدها يتطبع المسار الجديد.)` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[doskey /?]] اعرف إزاي تمسح ماكرو واحد من غير ما تقفل النافذة، وجرّبها على [[gs]].`, done: R`[[doskey gs=]] (الاسم و [[=]] ومفيش حاجة بعدها)، وبعدها [[doskey /macros]] طبع [[ll]] والباقي من غير [[gs]].`, sol: R`~~~cmd
doskey gs=
doskey /macros
~~~

~~~text الناتج
ll=dir /a $*
ls=dir /b $*
up=cd ..$Tcd
~~~

[[doskey gs=]] (الاسم و [[=]] ومفيش حاجة بعدها) بيمسح الماكرو ده بس، والباقي فضل. ده نفس منطق [[set NAME=]] اللي بيمسح متغير.

وعشان تمسح **كلهم** مرة واحدة: [[doskey /reinstall]] (من [[doskey /?]]) بيمسح الماكروز والـ history كمان، أو اقفل النافذة.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** [[doskey gp=git push origin]] ولما بتكتب [[gp main]] الفرع مش بيوصل لـ git. ليه؟ صلّحه، واعمل كمان [[gc]] بياخد رسالة الـ commit كلها بمسافاتها.`, done: R`السبب إن الماكرو بيرمي أي حاجة بعده لو مفيهوش [[$*]] أو [[$1]]. التصليح [[gp=git push origin $*]] و [[gc=git commit -m "$*"]]، و [[doskey /macros]] بيطبعهم بالشكل ده بالظبط.`, sol: R`~~~cmd
doskey gp=git push origin $*
doskey gc=git commit -m "$*"
doskey /macros
~~~

~~~text الناتج (آخر سطرين)
gp=git push origin $*
gc=git commit -m "$*"
~~~

~~~cmd
doskey /? | findstr /c:"$*" /c:",-$9"
~~~

~~~text الناتج
,-$9  Batch parameters.  Equivalent to %1-%9 in batch programs.
$*     Symbol replaced by everything following macro name on command line.
~~~

- السبب: [[gp=git push origin]] مفيهوش أي [[$]]، فالماكرو بيتبدّل بالنص ده بالظبط وأي حاجة كتبتها بعد [[gp]] بتترمي. فـ [[gp main]] بقت [[git push origin]] من غير الفرع.
- [[$*]] = كل اللي بعد اسم الماكرو. فـ [[gp main]] = [[git push origin main]].
- [[gc=git commit -m "$*"]]: التنصيص حوالين [[$*]] بيخلي الرسالة كلها بمسافاتها argument واحد: [[gc fix login bug]] = [[git commit -m "fix login bug"]]. من غير التنصيص git هيعتبر [[login]] و [[bug]] أسامي ملفات.

(التعريف والعرض اتشغّلوا. الكتابة بإيدك في نافذة تفاعلية متجرّبتش هنا، والتبديل من نص [[doskey /?]] اللي فوق.)` },
          ],
          deep: {
            why: R`أوامر طويلة بتكتبها كل يوم ([[git status]] و [[dir /a]] و [[cd /d D:\projects\shop]]). doskey بيخليها كلمتين، زي alias في bash. بس بيضيع مع النافذة، فلازم تعرف تحفظه.`,
            how: R`[[doskey ls=dir /w $*]] بيعمل macro اسمه [[ls]] يشغّل [[dir /w]]. [[$*]] هي كل اللي بتكتبه بعد اسم الـ macro، و [[$1]] لحد [[$9]] كل argument لوحده، و [[$T]] بتفصل أكتر من أمر جوه نفس الـ macro.

[[doskey /macros]] بيعرض كل الـ macros المعمولة في النافذة دي، و [[doskey /history]] الأوامر اللي كتبتها.

الـ macro بيشتغل بس لما يبقى أول كلمة في سطر بتكتبه بإيدك، ومش جوه ملفات .bat.

للحفظ الدائم: حط الـ macros في ملف نص (سطر لكل واحد زي [[ll=dir /a $*]]) وحمّله بـ [[doskey /macrofile=file.txt]]، واربطه بـ AutoRun في [[HKCU\Software\Microsoft\Command Processor]].`,
            when: R`أوامر طويلة بتكتبها كل يوم في CMD (زي [[git status]] أو [[cd /d D:\projects\shop]])، أو لما تكون متعوّد على أسامي bash زي [[ls]] و [[ll]] وعايزها تشتغل في CMD.`,
            mistakes: R`تفتكر الاختصار هيشتغل جوه ملف bat (مش هيشتغل، الـ bat بيشوف الأوامر الحقيقية بس). أو تسمّي اختصار باسم أمر موجود فيغطّي عليه. أو تتعب في الـ registry (AutoRun) وتنسى إنه بيشتغل مع كل cmd بيتفتح حتى جوه سكربتات وبرامج تانية.`
          },
          teach: R`## الأول: اختصار بيتبدّل وانت بتكتب

[[doskey]] برنامج قديم من أيام DOS (الاسم منه)، شغلته إنه يمسك اللي بتكتبه في نافذة CMD **قبل** ما CMD يشوفه. فلو عملت اختصار (macro) اسمه [[gs]]، وكتبت [[gs]] وضغطت Enter، doskey بيبدّله بـ [[git status]] و CMD بيستلم الأمر الحقيقي. زي [[alias]] في bash.

اتشغّل هنا في CMD على ويندوز 11.

---

## ١. [[doskey ll=dir /a $*]]

| الحتة | معناها |
|---|---|
| [[doskey]] | البرنامج |
| [[ll]] | اسم الاختصار اللي هتكتبه |
| [[=]] | الفاصل: اللي على الشمال الاختصار، واللي على اليمين بيتبدّل بيه |
| [[dir /a]] | الأمر الحقيقي: [[dir]] بكل الملفات حتى المخفية ([[/a]] = all attributes، درس dir) |
| [[$*]] | «أي حاجة اتكتبت بعد [[ll]]» |

### [[$*]] بالظبط بتعمل إيه؟

من غيرها، [[ll src]] هيتبدّل بـ [[dir /a]] بس وكلمة [[src]] تضيع. معاها:

~~~text اللي بتكتبه ← اللي CMD بيستلمه
ll           ←  dir /a
ll src       ←  dir /a src
ll src /s    ←  dir /a src /s
~~~

وفيه [[$1]] و [[$2]] لحد [[$9]] لو عايز كل كلمة في مكان معين، و [[$T]] بتفصل أمرين جوه اختصار واحد ([[doskey up=cd .. $T dir]]).

---

## ٢. [[doskey gs=git status]]

نفس الشكل، من غير [[$*]] لأن [[git status]] مش محتاج حاجة بعده. الاتنين مش بيطبعوا حاجة.

---

## ٣. اتأكد: [[doskey /macros]]

[[/macros]] اعرض الاختصارات اللي عملتها. جرّبته بعد السطرين:

~~~text الناتج (اتشغّل فعلًا)
ll=dir /a $*
gs=git status
~~~

---

## إمتى بيشتغل وإمتى لأ

الاختصار بيتبدّل بس لما **انت** تكتبه بالكيبورد في نافذة CMD، لأن doskey قاعد على الكيبورد مش جوه CMD. جرّبت أبعت نفس الأوامر لـ CMD من غير كيبورد (بـ pipe من برنامج تاني): [[doskey /macros]] عرضهم، بس [[ll]] طلّع:

~~~text الناتج (اتشغّل فعلًا)
'll' is not recognized as an internal or external command,
operable program or batch file.
~~~

ونفس السبب بيخلّيه مش شغال جوه ملفات bat ولا في PowerShell. والاختصارات بتروح لما تقفل النافذة. عشان تفضل: حطهم في ملف نص (كل سطر [[gs=git status]]) وحمّلهم بـ [[doskey /macrofile=macros.txt]]، أو في ملف بيشتغل مع كل نافذة (درس title و mode con).

---

## باقي الـ switches

جربتهم في نافذة كونسول حقيقية (doskey مبيشتغلش من غير كونسول)، والناتج في ملف:

| الـ switch | بيعمل إيه | اللي طلع عندي |
|---|---|---|
| [[doskey /macros]] | يعرض اختصارات cmd.exe | [[ll=dir /a ]] و [[gs=git status]] |
| [[doskey /exename]] | الاختصار لبرنامج تاني غير cmd.exe | [[doskey /exename=powershell.exe gs=git status -sb]] وبعدها [[/macros:all]] طبع قسم cmd.exe بالاتنين وقسم powershell.exe بـ [[gs=git status -sb]] |
| [[doskey /macrofile]] | يحمّل اختصارات من ملف (سطر لكل [[name=command]]) | [[/macrofile=macros.txt]] حمّل [[gs]] و [[ll]] |
| [[doskey /history]] | الأوامر اللي كتبتها بإيدك في النافذة دي | جوه ملف bat طلع فاضي: بيسجّل الكتابة بالإيد بس |
| [[doskey /listsize]] | عدد الأوامر اللي التاريخ بيحفظها | [[/listsize=5]] مطبعش حاجة وكود 0 |
| [[doskey /reinstall]] | يركّب doskey من جديد (الوثائق بتقول بيمسح التاريخ) | الاختصارات فضلت زي ما هي بعده على ويندوز 11 |

وتعريف غلط زي [[doskey /x]] طبع [[Invalid macro definition.]] بس الكود فضل 0، فمتعتمدش على errorlevel مع doskey.

---

## الخلاصة

| عايز | الأمر |
|---|---|
| اختصار ثابت | [[doskey gs=git status]] |
| اختصار بياخد كلام بعده | [[doskey ll=dir /a $*]] |
| أمرين في اختصار | [[... $T ...]] |
| اعرض اختصاراتك | [[doskey /macros]] |
| حمّل من ملف | [[doskey /macrofile=macros.txt]] |

> doskey بيبدّل اللي بتكتبه بإيدك في CMD بس. مش في bat، ومش في PowerShell، ومش بعد ما تقفل النافذة.`,
          lines: [
            R`بيعمل اختصار (macro) اسمه [[ll]]: لما تكتب [[ll]] في أول السطر CMD بيشغّل [[dir /a]] بداله. و [[$*]] معناها «حط هنا أي حاجة كتبتها بعد ll»، فـ [[ll src]] تبقى [[dir /a src]]. الاختصار بيعيش في النافذة دي بس.`,
            R`[[gs]] تبقى [[git status]]. هنا مفيش [[$*]]، فلو عايز تمرر options زي [[gs -s]] ضيف [[$*]] في الآخر. وخد بالك: الاختصار بيشتغل بس كأول كلمة بتكتبها بإيدك، مش جوه ملف .bat ولا بعد [[&]] أو [[|]].`,
          ],
          sol: R`[[doskey ll=dir /a $*]] مش بيطبع حاجة. [[ll]] بعدها بيطبع dir بالملفات المخفية، و [[ll src]] بيعرض src لأن [[$*]] بتاخد أي حاجة بعد ll.

الـ alias بيروح لما تقفل النافذة، ومش بيشتغل في PowerShell ولا جوه ملفات bat. لو [[ll]] قالك is not recognized، يبقى انت في نافذة جديدة أو في PowerShell. و [[doskey /macros]] بيعرض كل الـ aliases اللي عملتها.`
        },
        {
          cmd: "path",
          title: "أمر path: اعرض وغيّر الـ PATH للنافذة دي بس",
          desc: R`[[path]] أمر داخلي في CMD بيعرض أو بيغيّر متغير [[PATH]]: لستة الفولدرات اللي CMD بيدوّر فيها لما تكتب اسم برنامج من غير مساره.

- [[path]] لوحده: يطبع [[PATH=...]].
- [[path C:\tools;%PATH%]]: يحط فولدر **قدام** الموجود، فبرامجه تكسب.
- [[path ;]]: يفضّي الـ PATH (مفيش برامج خارجية خالص غير بالمسار الكامل).

التغيير ده للنافذة دي بس، وبيروح لما تقفلها. التغيير الدائم بـ [[setx]] أو من إعدادات ويندوز (درس [[set / setx]]).`,
          example: R`path
path %CD%\tools;%PATH%
path
where mytool
path ;`,
          try: R`اعمل فولدر [[tools]] فيه [[mytool.bat]] بيطبع [[hello from mytool]]. اكتب [[mytool]] (هيقول not recognized)، وبعدين [[path %CD%\tools;%PATH%]] وجرّب تاني. افتح نافذة CMD جديدة وجرّب: لسه شغال؟`,
          teach: R`## الفكرة

لما تكتب [[git]]، CMD بيدوّر على [[git.exe]] (أو [[.bat]] أو [[.cmd]]...) في الفولدر الحالي الأول، وبعدين في كل فولدر في [[PATH]] بالترتيب، وأول واحد يلاقيه هو اللي بيشتغل. [[path]] بيعرض اللستة دي ويغيّرها للنافذة الحالية.

جهّزت [[C:\lab\tools\mytool.bat]] فيه [[@echo hello from mytool]]، وعشان الناتج يبقى قصير بدأت بـ PATH صغير ([[set "PATH=C:\Windows\System32;C:\Windows"]] جوه [[setlocal]]). اتشغّل في cmd.exe على ويندوز 11.

---

## ١. [[path]]: اعرض

~~~text الناتج (اتشغّل فعلًا)
PATH=C:\Windows\System32;C:\Windows
~~~

نفس [[echo %PATH%]] بس بكلمة [[PATH=]] قدامه. الفولدرات مفصولة بـ [[;]]. على جهازك الحقيقي هيطلع سطر طويل جدًا، فاعرضه سطر لكل فولدر:

~~~cmd
for %p in ("%PATH:;=" "%") do @echo %~p
~~~

[[%PATH:;=" "%]] بيبدّل كل [[;]] بـ [[" "]]، فكل فولدر بقى بين تنصيص لوحده، و [[for]] بيلف عليهم.

---

## ٢. [[path %CD%\tools;%PATH%]]: زوّد فولدر

~~~text الناتج (اتشغّل فعلًا)
'mytool' is not recognized as an internal or external command,
operable program or batch file.
PATH=C:\lab\tools;C:\Windows\System32;C:\Windows
hello from mytool
~~~

(من [[call mytool]] ثم [[path %CD%\tools;%PATH%]] ثم [[path]] ثم [[call mytool]].)

- [[%PATH%]] في الآخر **مهم**: هو اللي بيحط القديم بعد الجديد. لو كتبت [[path C:\lab\tools]] لوحده، الـ PATH بقى الفولدر ده بس، و [[where]] و [[findstr]] وكل حاجة تانية وقفت.
- **قدام ولا ورا؟** [[path C:\tools;%PATH%]] الجديد يكسب لو فيه برنامج بنفس الاسم في مكان تاني. [[path %PATH%;C:\tools]] القديم يكسب. للتجربة السريعة لنسخة جديدة من أداة: قدام.
- [[call]] قبل اسم ملف [[.bat]] جوه سكربت، وإلا السكربت بيتنقل له ومبيرجعش (درس [[call :label]]).

---

## ٣. [[path ;]]: فضّيه

~~~text الناتج (اتشغّل فعلًا)
PATH=(null)
'where' is not recognized as an internal or external command,
operable program or batch file.
~~~

PATH فاضي = CMD مش لاقي أي برنامج خارجي ([[where.exe]] نفسه برنامج). الأوامر الداخلية ([[dir]] و [[echo]] و [[cd]]) شغالة عادي لأنها جوه cmd.exe. مفيد تختبر سكربت إنه مش معتمد على حاجة في الـ PATH، بس استخدمه جوه [[setlocal]].

---

## ٤. التغيير بيعيش قد إيه؟

| | النافذة دي | نافذة جديدة | بعد ما تقفل |
|---|---|---|---|
| [[path ...]] أو [[set PATH=...]] | اتغيّر | زي الأول | راح |
| جوه [[setlocal]] | لحد [[endlocal]] | | |
| [[setx PATH ...]] | زي الأول | اتغيّر | فضل |

جربت [[path ;]] جوه [[setlocal]]، وبعد [[endlocal]] رجع زي ما كان ([[path | find /c "System32"]] طبع [[1]]). و [[cmd /d /c "path C:\only & path"]] غيّره جوه نافذة جديدة بس، والنافذة الأصلية مااتأثرتش.

**متعملش [[setx PATH "%PATH%;C:\x"]]**: [[%PATH%]] في النافذة = PATH بتاع النظام + بتاعك متلزقين، فـ setx بيكتب الاتنين في بتاعك، وبيقص أي حاجة بعد 1024 حرف. التغيير الدائم من Settings › «Edit environment variables for your account» أسلم.

---

## ٥. [[PATHEXT]]: ليه [[mytool]] من غير [[.bat]] اشتغل؟

~~~text الناتج (اتشغّل فعلًا: echo %PATHEXT%)
.COM;.EXE;.BAT;.CMD;.VBS;.VBE;.JS;.JSE;.WSF;.WSH;.MSC;.CPL
~~~

لما الاسم من غير امتداد، CMD بيجرّب الامتدادات دي بالترتيب في كل فولدر. فلو فيه [[mytool.exe]] و [[mytool.bat]] في نفس الفولدر، الـ [[.exe]] يكسب.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تشوف الـ PATH | [[path]] |
| سطر لكل فولدر | [[for %p in ("%PATH:;=" "%") do @echo %~p]] |
| فولدر قدام للنافذة دي | [[path C:\tools;%PATH%]] |
| مين هيشتغل | [[where mytool]] |
| تفضّيه للتجربة | [[setlocal & path ;]] |

في PowerShell: [[$env:Path]]، والتغيير بـ [[$env:Path = "C:\tools;" + $env:Path]].`,
          lines: [
            R`بيطبع [[PATH=]] وبعده كل الفولدرات اللي CMD بيدوّر فيها، مفصولة بـ [[;]].`,
            R`بيحط فولدر [[tools]] جوه الفولدر الحالي قدام الـ PATH القديم كله ([[%PATH%]] في الآخر). من دلوقتي [[mytool]] بيشتغل من أي مكان في النافذة دي بس.`,
            R`تتأكد إن التغيير حصل: أول فولدر بقى [[C:\lab\tools]].`,
            R`[[where]] بيقولك المسار اللي هيشتغل فعلًا لما تكتب [[mytool]]: [[C:\lab\tools\mytool.bat]].`,
            R`بيفضّي الـ PATH خالص: [[path]] بعدها طبع [[PATH=(null)]]، وأي برنامج خارجي (حتى [[where]]) بقى not recognized. استخدمه جوه [[setlocal]] بس.`,
          ],
          deep: {
            why: R`أداة نزّلتها في فولدر ومش عايز تحطها في الـ PATH الدائم، أو نسختين من Node أو Python وعايز تجرّب واحدة في النافذة دي بس، أو سكربت بناء محتاج أدوات من فولدر المشروع. [[path]] بيعمل ده من غير ما يلمس إعدادات الجهاز.`,
            how: R`[[path]] أمر داخلي بيغيّر متغير [[PATH]] في بيئة cmd.exe الحالية، زي [[set PATH=]] بالظبط. أي برنامج تشغّله بعدها بياخد نسخة من البيئة دي، لكن النوافذ التانية والجهاز مش بيتأثروا. والبحث: الفولدر الحالي الأول (إلا لو [[NoDefaultCurrentDirectoryInExePath]] متعرّف)، بعدين فولدرات PATH بالترتيب، وفي كل فولدر امتدادات [[PATHEXT]] بالترتيب.`,
            when: R`في أول سكربت بناء ([[path %~dp0tools;%PATH%]] عشان أدوات المشروع تكسب)، أو تجرّب نسخة أداة، أو تكتشف ليه نسخة غلط بتشتغل (مع [[where]])، أو تختبر سكربت بـ PATH فاضي.`,
            mistakes: R`تنسى [[;%PATH%]] فالـ PATH يبقى فولدر واحد وكل الأوامر تقف. تحط الفولدر ورا وتستغرب إن النسخة القديمة لسه بتشتغل. تستخدم [[setx PATH %PATH%;...]] فتلزق PATH النظام في بتاعك وتقصه عند 1024. تفتكر إن [[path]] في نافذة بيأثر على نافذة تانية مفتوحة.`
          },
          practice: [
            { lvl: 'سريع', t: R`**مراجعة:** اطبع فولدرات الـ PATH بتاعك سطر لكل فولدر، وعدّهم.`, done: R`طلع سطر لكل فولدر، و [[find /c /v ""]] طلّع العدد.`, sol: R`~~~cmd
for %p in ("%PATH:;=" "%") do @echo %~p
(for %p in ("%PATH:;=" "%") do @echo %~p) | find /c /v ""
~~~

~~~text الناتج (اتشغّل فعلًا بـ PATH المعمل الصغير)
C:\Windows\System32
C:\Windows
2
~~~

على جهازك الحقيقي العدد هيبقى أكبر بكتير (عشرات). لو الـ PATH فيه [[;;]] أو بيخلص بـ [[;]] هيطلع سطر فاضي، وده مش مشكلة بس علامة إن حد عدّله بإيده.` },
            { lvl: 'تطبيق', t: R`**ابني سكربت:** [[dev.bat]] جنب فولدر [[tools]] بيحط [[tools]] قدام الـ PATH ويفتح نافذة CMD جديدة جاهزة (من غير ما يغيّر النافذة اللي شغّلته منها).`, done: R`النافذة الجديدة فيها [[mytool]] شغال، والنافذة القديمة لسه بتقول not recognized.`, sol: R`~~~bat dev.bat
@echo off
setlocal
path %~dp0tools;%PATH%
title dev shell
start "dev shell" cmd /k "echo tools ready: & where mytool"
~~~

~~~text الناتج (اتشغّل فعلًا: نفس السطر بـ cmd /d /c بدل start عشان يطبع في نفس النافذة)
tools ready:
C:\lab\tools\mytool.bat
~~~

- [[%~dp0]] فولدر السكربت نفسه، فبيشتغل من أي مكان (درس [[%~dp0 و %~nx1]]).
- [[setlocal]] بيخلي التغيير ميطلعش برّه السكربت للنافذة الأصلية.
- [[start ... cmd /k]] بيفتح نافذة جديدة بتورث الـ PATH الجديد وتفضل مفتوحة ([[/k]]).` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** في فولدر [[a]] فيه [[hi.bat]] بيطبع [[A]]، وفي [[b]] فيه [[hi.bat]] بيطبع [[B]]. [[path %CD%\a;%CD%\b;%PATH%]] ثم [[call hi]]. وبعدين [[path %CD%\b;%PATH%]] ثم [[call hi]]. هيطبع إيه في كل مرة؟`, done: R`توقعت [[A]] ثم [[B]] وطلع كده، وعرفت إن أول فولدر في الترتيب يكسب.`, sol: R`~~~bat order.bat
@echo off
setlocal
cd /d "%~dp0"
path %CD%\a;%CD%\b;%PATH%
call hi
path %CD%\b;%PATH%
call hi
where hi
~~~

~~~text الناتج (اتشغّل فعلًا)
A
B
C:\lab\b\hi.bat
C:\lab\a\hi.bat
~~~

المرة التانية [[b]] بقى أول فولدر، فـ [[hi]] بتاعه كسب. و [[where]] بيطبع كل نسخة بترتيب البحث: [[b]] الأول. [[b]] بقى في الـ PATH مرتين (قدام وبعد [[a]])، و [[where]] طبعه مرة واحدة، بس الـ PATH نفسه بيطول كل ما تزوّد نفس الفولدر في نفس النافذة.` },
          ],
          ref: [
            { t: "Microsoft Learn: path", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/path" },
          ],
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
setlocal
mkdir tools
> tools\mytool.bat echo @echo hello from mytool
path %CD%\tools;%PATH%
call mytool
path ;
path
endlocal
path | find /c "System32"`, expect: [R`hello from mytool`, R`PATH=(null)`, R`1`] },
          ],
          sol: R`أول [[mytool]] طلّع [['mytool' is not recognized as an internal or external command,]]، وبعد [[path %CD%\tools;%PATH%]] طبع [[hello from mytool]]. في نافذة CMD جديدة رجع not recognized: [[path]] بيغيّر النافذة دي بس. ولو عايزه دايمًا، زوّد الفولدر من «Edit environment variables for your account».`
        },
      ]
    },
    {
      t: "شكّل CMD بتاعك",
      pre: ["cmd/set / setx", "cmd/doskey"],
      l: 2,
      n: R`الألوان والـ prompt والعنوان والحجم، وإزاي تخليهم يفتحوا معاك في كل نافذة`,
      time: R`حوالي ربع ساعة`,
      goal: [R`تغيّر الألوان والـ prompt والعنوان.`, R`تخليهم يفتحوا معاك في كل نافذة.`],
      use: { work: R`نافذة لونها أحمر وعنوانها «PROD» قبل ما تشغّل أمر على السيرفر الحقيقي بتمنع غلطات.` },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`نافذة الإنتاج`, what: R`ملف [[prod.bat]] بيفتح CMD لونه أحمر ([[color 4F]])، وعنوانه PROD ([[title]])، والـ prompt فيه اسم السيرفر بالأحمر. عشان عمرك ما تنسى انت فين.`, done: R`دبل كليك على الملف بيفتح نافذة حمرا، و Alt+Tab بيبيّن [[PROD]]، و [[set PROMPT]] جواها فيه اسم السيرفر.`, sol: R`**هتشوف إيه:** دبل كليك على [[prod.bat]] بيفتح نافذة حمرا، عنوانها PROD، والـ prompt قدامه اسم السيرفر بخلفية حمرا.

~~~batch prod.bat
@echo off
color 4F
title PROD - web-01
prompt $E[97;41m[web-01]$E[0m $P$G
echo You are on PRODUCTION (web-01). Type exit to close.
cmd /k
~~~

~~~text اتجرّب: prod.bat في نافذة جديدة، والأوامر بعده جاية من ملف (set PROMPT)
PROMPT=$E[97;41m[web-01]$E[0m $P$G
~~~

- [[color 4F]] خلفية حمرا وكلام أبيض للنافذة كلها، و [[$E[97;41m]] في الـ prompt: [[97]] كلام أبيض فاتح و [[41]] خلفية حمرا للاسم بس.
- [[cmd /k]] في الآخر: من غيره، الدبل كليك بيشغّل الملف ويقفل النافذة. [[cmd /k]] بيفتح CMD جوه نفس النافذة وارث اللون والـ [[PROMPT]] (متغير بيئة)، وبيستناك.
- العنوان [[PROD - web-01]] هو اللي بيظهر في Alt+Tab وشريط المهام.` },
        { lvl: 'صغير', t: R`prompt بالوقت`, what: R`prompt على سطرين: الوقت والمسار في الأول بالألوان، و [[>]] في التاني (درس prompt)، عشان لما تبص على اللي فات تعرف كل أمر اتكتب إمتى.`, done: R`كل سطر أوامر بيبدأ بالوقت، وبعد [[cd ..]] المسار اتحدّث، و [[prompt]] لوحدها بترجّع الافتراضي.`, sol: R`**هتشوف إيه:** كل أمر في سطر جديد، وفوقه سطر رمادي فيه الوقت والمسار بالأصفر.

~~~cmd
prompt $E[90m$T$E[0m $E[33m$P$E[0m$_$G$S
~~~

~~~text الشكل (الألوان مش باينة هنا)
05:41:02.17 C:\lab
> cd ..
05:41:05.88 C:\
>
~~~

- [[$T]] مش [[%TIME%]]: بيتحسب مع كل سطر (تمرين prompt 3)، فكل أمر معاه وقته.
- [[$P]] بيتحدّث بعد [[cd ..]] لوحده.
- [[$_]] بيخلي الكتابة تبدأ في سطر جديد، فالمسار الطويل مش بياكل مكان الأمر.
- [[prompt]] لوحدها بترجّع الافتراضي (تمرين prompt 4: بتمسح المتغير).

(الأمر و [[set PROMPT]] اتشغّلوا في تمرين prompt 4. الشكل فوق توضيحي لنافذة عادية، والوقت عندك هيبقى وقتك.)` },
        { lvl: 'متوسط', t: R`cmdrc.bat بتاعك`, what: R`ملف [[cmdrc.bat]] فيه [[title]] و [[prompt]] وماكروز [[doskey]] ورسالة ترحيب، وبروفايل Command Prompt في Windows Terminal بيشغّله بـ [[cmd /k]] (درس title و mode con).`, done: R`كل تاب CMD جديد بيفتح بالعنوان والـ prompt والماكروز، و [[doskey /macros]] جواه بيطبع الماكروز من غير ما تحمّلها بإيدك.`, sol: R`**هتشوف إيه:** كل تاب Command Prompt جديد في Windows Terminal بيفتح بالعنوان والـ prompt والماكروز.

~~~batch %USERPROFILE%\cmdrc.bat
@echo off
title DEV - %USERNAME%
prompt $E[90m$T$E[0m $E[33m$P$E[0m$_$G$S
doskey /macrofile="%USERPROFILE%\macros.txt"
echo Welcome %USERNAME%. Macros: doskey /macros
~~~

~~~text Windows Terminal ← Settings ← Command Prompt ← Command line
%SystemRoot%\System32\cmd.exe /k "%USERPROFILE%\cmdrc.bat"
~~~

- الماكروز من ملف [[macros.txt]] (مشروع ١ في الوحدة اللي فاتت) بدل ما تتكتب جوه [[cmdrc.bat]]: تعدّل الاختصارات في مكان واحد.
- [[/k]] مش [[/c]]: النافذة تفضل مفتوحة بالإعدادات (تمرين title و mode con 4).
- علامات التنصيص حوالين المسار: لو اسم اليوزر فيه مسافة.

(اتجرّب في المعمل: [[cmd /k cmdrc.bat]] في نافذة جديدة وبعدها [[doskey /macros]] و [[set PROMPT]] طلّعوا الماكروز والـ prompt (تمرين title و mode con 4). خطوة إعدادات Windows Terminal نفسها بتتعمل من الواجهة.)` },
        { lvl: 'متوسط', t: R`نوافذ المشروع`, what: R`[[dev.bat]] بيفتح ٣ نوافذ بـ [[start "عنوان" cmd /k ...]]: [[Server]] و [[Tests]] و [[Logs]]، كل واحدة بلون مختلف وفي فولدر المشروع.`, done: R`بعد دبل كليك فيه ٣ نوافذ بالأسامي دي، و [[tasklist /v /fi "WINDOWTITLE eq Server*" /fo csv /nh]] من نافذة تانية بيلاقي واحدة بس.`, sol: R`**هتشوف إيه:** دبل كليك بيفتح ٣ نوافذ ([[Server]] و [[Tests]] و [[Logs]])، كل واحدة بلون، وكلهم في فولدر المشروع.

~~~batch dev.bat
@echo off
set "PROJ=%~dp0"
start "Server" /min /d "%PROJ%" cmd /k "color 1F & echo server window - run your dev server here"
start "Tests"  /min /d "%PROJ%" cmd /k "color 2F & echo tests window"
start "Logs"   /min /d "%PROJ%" cmd /k "color 5F & echo logs window"
~~~

~~~text الناتج: tasklist من نافذة تانية بعد التشغيل
> tasklist /v /fi "WINDOWTITLE eq Server*" /fo csv /nh
"cmd.exe","7780","Console","1","7,584 K","Running","LAB-PC\ali","0:00:00","Server"
> tasklist /v /fi "IMAGENAME eq cmd.exe" /fo csv /nh | findstr /c:"\"Server\"" /c:"\"Tests\"" /c:"\"Logs\"" | find /c /v ""
3
~~~

- أول argument بين علامات تنصيص في [[start]] هو **العنوان**. لو نسيته وكتبت [[start "C:\my proj\x.bat"]] هيعتبر المسار عنوان ويفتح نافذة فاضية.
- [[/d "%PROJ%"]]: فولدر البداية لكل نافذة، فكلهم في فولدر المشروع حتى لو [[dev.bat]] اتشغّل من مكان تاني.
- [[/min]] اتحطت في المعمل عشان النوافذ متغطّيش الشاشة، شيلها عندك.
- [[cmd /k "color 1F & ..."]]: الأوامر بين علامات تنصيص عشان الـ [[&]] يتنفّذ جوه النافذة الجديدة مش في [[dev.bat]].
- بعد التجربة النوافذ التلاتة اتقفلت (في المعمل بالـ PID بتاعهم).` },
        { lvl: 'كبير', t: R`مبدّل الشكل`, what: R`[[theme.bat dev|prod|reset]] بيغيّر [[color]] و [[title]] و [[prompt]] مع بعض. بيبدأ بـ [[set "T="]] عشان قيمة قديمة متضحكش عليه، وبيرفض أي اسم تاني برسالة وكود [[2]]، وبيفحص [[errorlevel]] بعد [[color]] ويطبع تحذير لو فشل (بيفشل لما الـ output متوجّه)، وبيكتب كل تغيير في [[theme.log]]، وبيخرج بـ [[exit /b 0]] لما ينجح.`, done: R`[[call theme.bat prod]] غيّر اللون والعنوان و [[set PROMPT]] بقى فيه [[PROD]]، و [[call theme.bat blue]] طبع [[unknown theme: blue]] بكود [[2]]، و [[theme.bat prod > out.txt]] طبع في الملف [[warning: color failed (output redirected?)]]. وشغّلته ٥ مرات ورا بعض والـ log فيه ٥ سطور ومفيش حاجة اتلخبطت.`, ext: R`زوّد ثيم بيتحفظ: [[theme.bat save]] يكتب الاختيار في ملف، و [[cmdrc.bat]] يقراه ويطبّقه مع كل نافذة.`, sol: R`**هتشوف إيه:** [[call theme.bat prod]] بيغيّر اللون والعنوان والـ prompt مرة واحدة، والاسم الغلط بيترفض بكود [[2]]، ولو الناتج متوجّه بيطبع تحذير.

~~~batch theme.bat
@echo off
set "T="
if /i "%~1"=="dev"   set "T=0A|DEV|$E[32m[dev]$E[0m $P$G"
if /i "%~1"=="prod"  set "T=4F|PROD|$E[41;97m[PROD]$E[0m $P$G"
if /i "%~1"=="reset" set "T=07|Command Prompt|$P$G"
if not defined T (echo unknown theme: %~1 - use dev^|prod^|reset& exit /b 2)
for /f "tokens=1-3 delims=|" %%a in ("%T%") do (
  color %%a
  if errorlevel 1 echo warning: color failed ^(output redirected?^)
  title %%b
  prompt %%c
)
>>"%~dp0theme.log" echo %date% %time:~0,8% %~1
set "T="
exit /b 0
~~~

~~~text الناتج 1: في نافذة كونسول حقيقية (tw.bat: prod، و dev ٤ مرات، و reset، والنتايج في r.txt)
prod: 0
PROMPT=$E[41;97m[PROD]$E[0m $P$G
reset: 0
---------- THEME.LOG: 6
~~~

~~~text الناتج 2: الناتج متوجّه (theme.bat prod > out.txt، وسكربت بيعمل call theme.bat blue)
warning: color failed (output redirected?)
PROMPT=$E[41;97m[PROD]$E[0m $P$G
unknown theme: blue - use dev|prod|reset
errorlevel=2
~~~

**الحتت المهمة:**

- [[set "T="]] في الأول: لو فيه [[T]] من سكربت قبله، و [[theme.bat blue]] ملقاش ثيم، [[if not defined T]] كان هيعدّي بالقيمة القديمة. وفي الآخر كمان عشان ميسيبش متغير وراه في نافذتك.
- كل ثيم سطر واحد [[لون|عنوان|prompt]]، و [[for /f "tokens=1-3 delims=|"]] بيقسمه. ثيم جديد = سطر جديد.
- [[if errorlevel 1]] جوه البلوك بيتحسب وقت التنفيذ (مش [[%errorlevel%]] اللي بيتفك وقت القراية)، فبيشوف نتيجة [[color]] الحقيقية.
- [[^(]] و [[^)]] في رسالة التحذير: جوه بلوك [[for]] لازم.
- مفيش [[setlocal]]: المطلوب إن اللون والـ prompt يفضلوا في النافذة. ولازم يتنادى بـ [[call]] من سكربت.
- اللوج فيه ٦ سطور لـ ٦ تشغيلات ناجحة، والاسم الغلط مبيتكتبش (بيخرج قبل سطر اللوج).

**فخ في الاختبار نفسه:** أول تجربة للاسم الغلط كانت [[call theme.bat blue & echo errorlevel=%errorlevel%]] في سطر واحد، وطبعت [[errorlevel=0]]! السطر كله بيتقري مرة واحدة، فـ [[%errorlevel%]] اتفك **قبل** ما [[theme.bat]] يشتغل. في سكربت بسطرين منفصلين طلع [[2]] الصح.` },
        { lvl: 'فكرة', t: R`لوحة تحكّم بالألوان`, what: R`فكّر في شاشة بتستخدمها كل يوم (حالة السيرفرات، أو مهامك، أو باك أب) واعملها نافذة CMD بعنوان وألوان بتتغيّر حسب الحالة: أخضر كله تمام، أحمر فيه مشكلة. انت اللي بتختار بتعرض إيه.`, done: R`النافذة بتتحدّث لوحدها كل كام ثانية، واللون بيتغيّر لما تكسر حاجة بإيدك (تمسح ملف أو توقف حاجة)، والعنوان فيه آخر وقت اتحدّثت فيه.`, ext: R`خلّي الحالة تتكتب في ملف لوج، وزوّد صوت أو [[msg]] لما تحمر.`, sol: R`**النسخة النموذجية:** [[dash.bat]] بيفحص حاجتين كل ٥ ثواني (ملف الباك أب موجود؟ الراوتر بيرد؟)، والشاشة خضرا لو تمام وحمرا لو فيه مشكلة، والعنوان فيه آخر وقت، وكل فحص في [[dash.log]].

~~~batch dash.bat
@echo off
setlocal enabledelayedexpansion
rem dash.bat [rounds]  - checks every 5 seconds; no rounds = forever
set "ROUNDS=%~1"
set n=0
:loop
set /a n+=1
set "bad="
if not exist "%~dp0backup\last.zip" set "bad=!bad! backup-missing"
ping -n 1 -4 -w 1000 192.168.1.1 | find "TTL=" >nul || set "bad=!bad! router-down"
cls
if defined bad (
  color 4F
  echo PROBLEM:!bad!
) else (
  color 2F
  echo ALL OK
)
title Status !time:~0,8! - !bad!
>>"%~dp0dash.log" echo !date! !time:~0,8! !bad!
if defined ROUNDS if !n! geq %ROUNDS% exit /b 0
ping -n 6 127.0.0.1 >nul
goto loop
~~~

~~~text dash.log (نافذة كونسول: لفة من غير ملف الباك أب، وبعدين عملت backup\last.zip ولفتين)
Wed 12/23/2026  5:48:19  backup-missing
Wed 12/23/2026  5:48:19
Wed 12/23/2026  5:48:24
~~~

**ليه التصميم ده:**

- **[[bad]] لستة مشاكل**: كل فحص بيزوّد كلمته، ولو فاضية يبقى كله تمام. فحص جديد = سطر [[if]] جديد من غير ما تلمس الباقي.
- **[[cls]] قبل الطباعة**: الشاشة بتبان كلوحة مش لوج طويل.
- **[[ROUNDS]]**: من غير رقم بيلف على طول (الاستخدام العادي)، وبرقم بيعمل لفات محددة ويخرج، وده اللي خلّاه يتجرّب.
- **[[ping -n 6 127.0.0.1]] للاستنا** مش [[timeout]]: بيشتغل حتى لو الـ input متوجّه.
- **[[set "bad="]] أول كل لفة**: من غيرها مشكلة اتحلّت هتفضل مكتوبة.
- **الـ ext**: [[dash.log]] موجود أصلًا، وللتنبيه زوّد [[if defined bad msg * "PROBLEM:!bad!"]] (المتاح في نسخ Pro).

على جهاز التجربة الراوتر رد (فالـ VPN مأثّرش، لأن [[192.168.1.1]] على الشبكة المحلية)، فالمشكلة الوحيدة كانت الباك أب، واختفت لما الملف اتعمل.` },
      ],
      items: [
        {
          cmd: "color",
          ref: [{ t: "Microsoft Learn: color", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/color" }],
          title: "لوّن شاشة CMD",
          desc: R`[[color]] بيغيّر لون الخلفية ولون الكلام في نافذة CMD كلها مرة واحدة. بياخد رقمين لازقين في بعض: الأول للخلفية والتاني للكلام، فـ [[color 0A]] يعني خلفية سودا وكلام أخضر فاتح.

الأرقام hex، يعني العد بيكمّل بعد 9 بحروف: [[A]] هي 10 لحد [[F]] هي 15، والحرف كابيتال أو سمول زي بعض. ده الجدول اللي بيطبعه [[color /?]]، وأي رقم ينفع للخلفية أو للكلام، والفاتح من كل لون هو رقمه زائد 8:
[[0]] أسود و [[8]] رمادي
[[1]] أزرق و [[9]] أزرق فاتح
[[2]] أخضر و [[A]] أخضر فاتح
[[3]] تركواز (Aqua) و [[B]] تركواز فاتح
[[4]] أحمر و [[C]] أحمر فاتح
[[5]] بنفسجي و [[D]] بنفسجي فاتح
[[6]] أصفر غامق و [[E]] أصفر فاتح
[[7]] أبيض (شكله رمادي فاتح) و [[F]] أبيض ساطع

[[color]] لوحدها بترجّع الألوان اللي النافذة فتحت بيها. ولو الرقمين زي بعض ([[color 77]]) الأمر مش بيتنفذ، لأن الكلام هيختفي في الخلفية، وبيحط errorlevel بـ 1 (درس if و errorlevel). ورقم واحد بس ([[color A]]) بيبقى لون الكلام والخلفية سودا. وأي حاجة مش hex زي [[color 0Z]] بتطبع صفحة المساعدة ومش بتغيّر حاجة.

اللون بيتغيّر للشاشة كلها، حتى الكلام اللي اتكتب قبل كده، وبيفضل لحد ما تقفل النافذة. في نافذة CMD القديمة (conhost) الـ 16 لون جايين من جدول ألوان النافذة (كليك يمين على العنوان، Properties، Colors). وفي Windows Terminal نفس الأرقام بتتحوّل لألوان الـ color scheme بتاع البروفايل، فـ [[A]] بتبقى «الأخضر الفاتح» بتاع الـ scheme اللي انت مختاره، ودرجته ممكن تختلف. ولو عايز ألوان دايمة في Windows Terminal، غيّر Color scheme من إعدادات البروفايل بدل color.`,
          example: R`color /?
color 0A
color 1F
color 77
echo %errorlevel%
color`,
          try: R`جرّب [[color 0A]] و [[color 1F]] و [[color E0]]، وبعدين [[color 77]] واطبع [[%errorlevel%]]، وفي الآخر [[color]] لوحدها. ولو عندك Windows Terminal، جرّب نفس الأوامر فيه وفي النافذة القديمة (اكتب [[conhost]] في Win+R) وقارن الدرجات.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** قبل ما تشغّل، اكتب كل واحد هيعمل إيه: [[color A]] و [[color 77]] و [[color 0Z]]. وبعدين عدّ سطور الأخير بـ [[color 0Z | find /c /v ""]].`, done: R`[[color A]] كلام أخضر فاتح على أسود، و [[color 77]] مغيّرش حاجة و errorlevel بقى [[1]]، و [[color 0Z]] طبع صفحة المساعدة ومغيّرش اللون، و [[find /c]] طبع [[29]] سطر.`, sol: R`التوقع: [[color A]] أخضر فاتح على أسود، و [[color 77]] مش هيعمل حاجة (لون الكلام = لون الخلفية)، و [[color 0Z]] [[Z]] مش رقم hex فهيطبع المساعدة.

~~~batch colortest.bat (جزء، اتشغّل في نافذة كونسول حقيقية والنتايج في o.txt)
color A
>>o.txt echo color A: %errorlevel%
color 77
>>o.txt echo color 77: %errorlevel%
color 0Z | find /c /v "" >> o.txt
~~~

~~~text o.txt
color A: 0
color 77: 1
29
~~~

- [[color A]] برقم واحد = لون الكلام بس ([[A]] أخضر فاتح) والخلفية بتفضل.
- [[color 77]]: ويندوز بيرفض إن الكلام والخلفية يبقوا نفس اللون (هتبقى شاشة فاضية)، فمبيغيّرش و [[errorlevel]] [[1]].
- [[color 0Z]]: [[Z]] مش من [[0-9]] و [[A-F]]، فطبع صفحة المساعدة (٢٩ سطر) ومغيّرش حاجة.

ليه النتايج في ملف مش على الشاشة: [[color]] بيشتغل بس لما يكون فيه كونسول حقيقي قدامه، وده بالظبط التمرين اللي جاي.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** سكربت عايز يغيّر اللون من غير ما يطبع حاجة فكتب [[color 0A > nul]]، واللون مبيتغيّرش. اكتب ملف بيشغّل [[color 0A > nul]] وبعده [[color 0A]] من غير توجيه، ويكتب [[%errorlevel%]] بعد كل واحد في ملف [[o.txt]] (بـ [[>>o.txt echo ...]] عشان الـ echo نفسه ميأثرش)، وشغّله بدبل كليك.`, done: R`[[o.txt]] فيه [[1]] بعد اللي فيه [[> nul]] و [[0]] بعد التاني، واللون اتغيّر بس في التاني. [[color]] بيكلّم الكونسول عن طريق الـ output، فلما توجّهه لملف أو nul مبيلاقيش كونسول ويفشل. والتصليح: شيل [[> nul]]، [[color]] أصلًا مبيطبعش حاجة لما ينجح.`, sol: R`~~~batch colorfix.bat
@echo off
del o.txt 2>nul
color 0A > nul
>>o.txt echo color 0A ^> nul: %errorlevel%
color 0A
>>o.txt echo color 0A: %errorlevel%
~~~

~~~text o.txt (بعد التشغيل في نافذة كونسول)
color 0A > nul: 1
color 0A: 0
~~~

- [[color]] بيغيّر اللون عن طريق الـ handle بتاع الـ output. لما توجّهه لـ [[nul]] أو ملف، الـ handle ده مبقاش كونسول، فبيفشل بـ [[1]] ومبيغيّرش حاجة.
- [[>>o.txt echo ...]] بالـ redirect في **أول** السطر: كده الـ redirect مش لازق في قيمة الـ errorlevel، والـ [[echo]] نفسه مبيغيّرش [[errorlevel]].
- [[^>]] في النص عشان [[>]] تتكتب في الملف كحرف مش redirect.

التصليح: شيل [[> nul]] خالص. [[color]] أصلًا مبيطبعش حاجة لما ينجح، فمفيش حاجة تخفيها.

ونفس الفخ هيقابلك لو شغّلت السكربت من أداة بتمسك الناتج (زي ما اتعمل في المعمل هنا من PowerShell): [[color]] بيفشل حتى من غير [[> nul]]، لأن الناتج كله متوجّه.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[check.bat]] بياخد اسم ملف: لو موجود ([[if exist]]) يخلي الشاشة [[color 2F]] ويطبع [[OK]]، ولو مش موجود [[color 4F]] و [[MISSING]] و [[pause]]، وفي الآخر [[color]] لوحدها عشان النافذة ترجع زي ما كانت.`, done: R`[[check.bat check.bat]] خلّى الشاشة خضرا وطبع [[OK]]، و [[check.bat nope.txt]] خلاها حمرا وطبع [[MISSING]] ووقف لحد ما دست زرار، وبعدها الألوان رجعت للأصلية.`, sol: R`~~~batch check.bat
@echo off
if "%~1"=="" (echo usage: check.bat FILE& exit /b 2)
if exist "%~1" (
  color 2F
  echo OK: %~1
  ping -n 3 127.0.0.1 >nul
  set "RC=0"
) else (
  color 4F
  echo MISSING: %~1
  pause
  set "RC=1"
)
color
exit /b %RC%
~~~

~~~text الناتج: ckrun.bat بيشغّل check.bat check.bat ثم nope.txt ثم من غير اسم، والأكواد في ck.txt
OK: check.bat
MISSING: nope.txt
Press any key to continue . . .
usage: check.bat FILE

exit check1: 0
exit check2: 1
exit usage: 2
~~~

- [[2F]] = خلفية خضرا ([[2]]) وكلام أبيض فاتح ([[F]])، و [[4F]] = خلفية حمرا. اللونين اتجرّبوا في نافذة كونسول (كود [[0]] لـ [[color]] بأي رقمين مختلفين، تمرين 4).
- [[color]] لوحدها في الآخر بترجّع ألوان النافذة الأصلية (اللي في إعدادات الكونسول).
- [[ping -n 3 127.0.0.1 >nul]] في حالة النجاح عشان الأخضر يفضل ثانيتين قبل ما يرجع.
- [[pause]] في حالة الفشل بس: اللي بيشغّل بدبل كليك يلحق يقرا.

**باج ظهر في التجربة:** أول نسخة كانت بتخلص بـ [[color]] من غير [[exit /b]]، وكود الخروج طلع [[1]] في الحالتين، حتى لما الملف موجود. [[color]] من غير أرقام بيرجّع الألوان **وبيرجّع [[1]]** (اتجرّب في نافذة كونسول: [[color alone: 1]]). عشان كده النتيجة بتتحفظ في [[RC]] وتطلع بـ [[exit /b %RC%]] بعد [[color]].

وفي التجربة الـ [[pause]] عدّى لوحده لأن الـ input كان جاي من [[echo.|]] مش من كيبورد. في سكربت أوتوماتيك متعتمدش على [[pause]] كوقفة.` },
            { lvl: 'تحدي', t: R`**أشكال:** [[palette.bat]] بيلف على الـ 16 لون للخلفية مع كلام أبيض: [[for %%c in (0 1 2 3 4 5 6 7 8 9 A B C D E F) do (color %%cF & echo background %%c & ping -n 2 127.0.0.1 >nul)]]. توقّع بيحصل إيه عند [[F]].`, done: R`كل ثانية تقريبًا الشاشة كلها بتاخد لون جديد، وعند [[F]] الأمر بقى [[color FF]] فمتغيّرش حاجة (الرقمين زي بعض)، فاللون فضل على [[E]] ولما خلص رجّعته بـ [[color]].`, sol: R`التوقع: كل ثانية الشاشة بتاخد لون، وعند [[F]] الأمر هيبقى [[color FF]] فمش هيتغيّر.

~~~batch palette.bat
@echo off
for %%c in (0 1 2 3 4 5 6 7 8 9 A B C D E F) do (color %%cF & echo background %%c & ping -n 2 127.0.0.1 >nul)
color
~~~

~~~text pl.txt (palette.bat في نافذة كونسول، ومعاه سطر بيكتب !errorlevel! بعد كل color)
background 0: 0 | background 1: 0 | ... | background D: 0 | background E: 0 | background F: 1
~~~

- [[%%cF]]: [[%%c]] هو لون الخلفية و [[F]] الكلام أبيض فاتح دايمًا.
- عند [[F]]: [[color FF]] = أبيض على أبيض، فويندوز رفضه بـ [[1]] زي [[77]] في تمرين 1، واللون فضل على [[E]] (أصفر فاتح).
- [[ping -n 2]] = ثانية تقريبًا بين كل لون.
- [[color]] في الآخر بترجّع الأصل.

لو عايز الـ 16 كلهم يبانوا: خلّي لون الكلام [[0]] لما الخلفية [[F]]، أو استخدم كلام لونه بيتغيّر عكس الخلفية.` },
          ],
          deep: {
            why: R`عشان تفرّق بين النوافذ بعينك: نافذة السيرفر لون، ونافذة الأدمن لون، ونافذة متوصلة بـ production أحمر يفكّرك تاخد بالك. وفي سكربتات bat اللون بيلفت النظر لرسالة نجاح أو فشل.`,
            how: R`[[color]] أمر داخلي في cmd.exe، بيغيّر «اللون الافتراضي» للنافذة ويعيد تلوين كل الخانات اللي على الشاشة، عشان كده الكلام القديم بيتلوّن كمان. والأرقام مش ألوان ثابتة: كل رقم مكان في جدول من 16 لون. الجدول ده في الكونسول القديم من Properties ثم Colors (وفي ويندوز 10 و 11 افتراضيًا scheme اسمه Campbell)، وفي Windows Terminal من الـ color scheme بتاع البروفايل.

اللون اللي [[color]] لوحدها بترجعله جاي من واحد من تلاتة (زي ما [[color /?]] بيقول): [[/T]] لو النافذة اتفتحت بـ [[cmd /t:0A]]، أو قيمة [[DefaultColor]] في الريجستري تحت [[HKCU\Software\Microsoft\Command Processor]]، أو ألوان النافذة لما فتحت. جرّبت في نافذة conhost: في CMD عادي (اللي بتفتحه وتكتب فيه) [[color]] رجّعت الأسود والرمادي و errorlevel 0. لكن في سكربت متشغّل بـ [[cmd /c]] (وده اللي بيحصل في الدبل كليك على ملف bat) [[color]] لوحدها مغيّرتش حاجة ورجّعت errorlevel 1. فجوه السكربتات اكتب اللون صريح: [[color 07]].

[[color]] بيلوّن الشاشة كلها بس. لون لكلمة واحدة (زي OK أخضر و FAIL أحمر في نفس السطر) محتاج ANSI codes، ودي في درس prompt.

Windows Terminal: [[color]] شغال فيه، بس فيه نسخ كان فيها bugs معاه (زي إن الجزء الفاضي من الشاشة يرجع للون البروفايل بعد ما الكلام يعمل scroll). لو شفت حاجة زي كده، ده مش من عندك.`,
            when: R`نافذة شغال فيها سيرفر أو متوصلة بـ production وعايزها تبان مختلفة، أو سكربت bat بيقلب أحمر لو حصل خطأ ([[color 4F]] قبل رسالة الفشل)، أو نافذة أدمن تميّزها من أول نظرة.`,
            mistakes: R`[[color 77]] أو أي رقمين زي بعض وتستغرب إن مفيش حاجة حصلت. أو تفتكر إن color بيلوّن اللي جاي بس، وهو بيلوّن الشاشة كلها. أو [[color green]] (لازم أرقام). أو خلفية فاتحة وكلام فاتح ([[color EF]]) فمتقراش حاجة. أو تشغّل سكربت فيه color من CMD مفتوح وتنسى إن اللون هيفضل في النافذة بعد ما السكربت يخلص.`
          },
          teach: R`## الأول: رقمين، واحد للخلفية وواحد للكلام

[[color]] أمر جوه CMD نفسه (مش برنامج منفصل)، بياخد خانتين لازقين: **الأولى الخلفية والتانية الكلام**. وبيلوّن النافذة كلها مرة واحدة.

---

## ١. [[color /?]]: الجدول

[[/?]] مع أي أمر في CMD معناها «اعرض المساعدة». ودي اللي اتطبعت هنا:

~~~text الناتج (جزء، اتشغّل فعلًا)
Color attributes are specified by TWO hex digits -- the first
corresponds to the background; the second the foreground.  Each digit
can be any of the following values:

    0 = Black       8 = Gray
    1 = Blue        9 = Light Blue
    2 = Green       A = Light Green
    3 = Aqua        B = Light Aqua
    4 = Red         C = Light Red
    5 = Purple      D = Light Purple
    6 = Yellow      E = Light Yellow
    7 = White       F = Bright White
~~~

### يعني إيه hex؟

العد العادي بيخلص عند 9 (خانة واحدة، ١٠ أرقام). الـ hex (hexadecimal، ستة عشري) بيكمّل بحروف عشان الخانة الواحدة تشيل ١٦ قيمة: [[A]] = 10، [[B]] = 11، لحد [[F]] = 15. فعندك ١٦ لون، وكل لون ليه خانة واحدة.

ولاحظ الترتيب: العمود اليمين هو نفس العمود الشمال **زائد 8** وأفتح. [[2]] أخضر و [[A]] (يعني 10 = 2 + 8) أخضر فاتح. و [[background]] الخلفية و [[foreground]] الكلام.

---

## ٢. [[color 0A]]

- [[0]] الخلفية: أسود.
- [[A]] الكلام: أخضر فاتح.

الشاشة كلها بتتلوّن، حتى الكلام اللي كان مكتوب فوق. [[color 0a]] نفس الحاجة: الحروف كابيتال أو سمول زي بعض.

## ٣. [[color 1F]]

[[1]] خلفية زرقا، و [[F]] كلام أبيض ساطع.

---

## ٤. [[color 77]] و [[echo %errorlevel%]]

الرقمين زي بعض يعني الكلام هيبقى بنفس لون الخلفية ومش هيتقري. فـ [[color]] بيرفض ومش بيغيّر حاجة، والمساعدة نفسها بتقول كده:

~~~text من color /? (اتشغّل فعلًا)
The COLOR command sets ERRORLEVEL to 1 if an attempt is made to execute
the COLOR command with a foreground and background color that are the
same.
~~~

[[errorlevel]] متغير CMD بيحط فيه كل أمر «خلصت إزاي»: [[0]] تمام، وأي رقم تاني مشكلة (درس if و errorlevel). و [[echo %errorlevel%]] بيطبعه، فهنا بيطبع:

~~~text الناتج (اتشغّل فعلًا)
1
~~~

وده متجرّب في نافذة conhost (نافذة CMD العادية) زي ما في الحل: [[color 0A]] رجّع 0، و [[color 77]] رجّع 1 والألوان فضلت زي ما هي.

> جرّبت كمان هنا في كونسول مستخبي من غير نافذة حقيقية، وهناك [[color]] رجّع 1 لكل حاجة حتى [[0A]]، لأن مفيش نافذة يلوّنها. فلو بتجرّب، جرّب في نافذة CMD حقيقية.

---

## ٥. [[color]] لوحدها

من غير أرقام: رجّع الألوان اللي النافذة فتحت بيها. والمساعدة بتقول إن «اللي فتحت بيها» ده جاي من واحد من تلاتة: ألوان النافذة نفسها، أو [[/T]] لو اتفتحت بـ [[cmd /t:0A]]، أو قيمة [[DefaultColor]] في الريجستري. وجوه سكربت bat اكتب اللون صريح ([[color 07]]) بدل [[color]] لوحدها، لأنها في سكربت متشغّل بـ [[cmd /c]] مش بترجّع حاجة (التفاصيل في «إزاي»).

---

## الخلاصة

| الأمر | النتيجة |
|---|---|
| [[color /?]] | جدول الـ ١٦ لون |
| [[color 0A]] | خلفية سودا، كلام أخضر فاتح |
| [[color 1F]] | خلفية زرقا، كلام أبيض ساطع |
| [[color 77]] | مش بيتنفذ، و errorlevel = 1 |
| [[color]] | ألوان النافذة الأصلية |

> أول خانة الخلفية وتاني خانة الكلام، وأي رقم + 8 = نفس اللون فاتح. واللون بيفضل في النافذة لحد ما تقفلها.`,
          lines: [
            R`جدول الـ 16 لون والشرح.`,
            R`خلفية سودا ([[0]]) وكلام أخضر فاتح ([[A]]).`,
            R`خلفية زرقا ([[1]]) وكلام أبيض ساطع ([[F]]).`,
            R`نفس اللون للاتنين: مش هيتنفذ.`,
            R`هيطبع 1، لأن color رفض الأمر اللي فات.`,
            R`لوحدها: رجّع ألوان النافذة الأصلية.`
          ],
          sol: R`في نافذة CMD القديمة: [[color 0A]] بيقلب الشاشة كلها أسود وأخضر فاتح، حتى الكلام اللي كان فوق. [[color 1F]] أزرق وأبيض، و [[color E0]] أصفر فاتح وكلام أسود. [[color 77]] مش بيغيّر حاجة، و [[echo %errorlevel%]] بعده بيطبع [[1]]. و [[color]] لوحدها بترجّع الأسود والرمادي اللي النافذة بدأت بيهم.

جرّبت ده في نافذة conhost حقيقية وقريت ألوانها بعد كل أمر: [[color 0A]] رجّع errorlevel 0، و [[color 77]] رجّع 1 والألوان فضلت زي ما هي، و [[color A]] (رقم واحد) خلّى الخلفية سودا والكلام أخضر، و [[color 0Z]] طبع المساعدة بس. في Windows Terminal نفس الأوامر شغالة بس الدرجات من الـ color scheme، فالأخضر في Campbell غير الأخضر في One Half Dark مثلًا.`
        },
        {
          cmd: "prompt",
          ref: [{ t: "Microsoft Learn: prompt", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/prompt" }],
          title: "غيّر شكل الـ prompt",
          desc: R`[[prompt]] بيغيّر الكلام اللي CMD بيكتبه قبل كل أمر (الافتراضي [[C:\lab>]]). بتكتب النص اللي عايزه، وجواه أكواد بتبدأ بـ [[$]] بتتبدّل كل مرة الـ prompt بيتطبع: المسار، والوقت، وسطر جديد، وألوان.

الأكواد (الحرف كابيتال أو سمول عادي):
[[$P]] الدرايف والمسار ([[C:\lab]])، و [[$N]] حرف الدرايف بس ([[C]] من غير النقطتين).
[[$G]] علامة [[>]]، و [[$L]] علامة [[<]]، و [[$B]] علامة [[|]]، و [[$Q]] علامة [[=]]، و [[$A]] علامة [[&]]، و [[$C]] و [[$F]] القوسين [[(]] و [[)]]. الأكواد دي موجودة لأن الرموز نفسها ليها معنى في CMD (توجيه وربط)، فلو كتبتها على طول هتتفهم أمر.
[[$T]] الوقت ([[13:15:14.55]])، و [[$D]] التاريخ ([[Fri 10/02/2026]]، وشكله حسب إعدادات المنطقة)، و [[$V]] نسخة ويندوز.
[[$S]] مسافة، و [[$_]] سطر جديد، و [[$$]] علامة [[$]] نفسها، و [[$H]] بيمسح الحرف اللي قبله.
[[$E]] حرف الـ Escape (رقمه 27)، وده مفتاح ألوان ANSI: [[$E[32m]] كل اللي بعده أخضر، و [[$E[0m]] رجّع اللون العادي. الأرقام: 31 أحمر، و 32 أخضر، و 33 أصفر، و 34 أزرق، و 35 بنفسجي، و 36 تركواز، و 90 رمادي، و [[1;]] قبلها بتخليها عريضة أو فاتحة ([[$E[1;36m]]).

[[prompt]] لوحدها بترجّع الافتراضي ([[$P$G]]). والتغيير للنافذة دي بس، لأن [[prompt]] بيحط القيمة في متغير بيئة اسمه [[PROMPT]] (اكتب [[set PROMPT]] وشوفه)، و CMD أول ما يفتح بيقرا المتغير ده. عشان كده الحفظ الدايم سطر واحد: [[setx PROMPT "..."]] (درس set / setx)، وكل نافذة CMD جديدة هتفتح بيه. أو تحطه في ملف بيشتغل مع كل نافذة (درس title و mode con، و AutoRun في درس doskey).`,
          example: R`prompt [$T]$S$P$G
prompt $P$_$G$S
prompt $E[32m$P$E[0m$G
prompt $E[1;36m%USERNAME%$E[0m@%COMPUTERNAME% $E[33m$P$E[0m$_$$$S
prompt
setx PROMPT "$E[32m$P$E[0m$_$G$S"`,
          try: R`جرّب الأشكال واحد ورا التاني، واعمل [[cd ..]] بعد كل واحد عشان تشوف [[$P]] بيتحدّث. وبعدين اعمل prompt على سطرين: المسار بالأصفر والوقت بالرمادي في السطر الأول، و [[>]] في التاني.`,
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من [[prompt /?]] هات الكود اللي بيطبع [[&]] واللي بيطبع [[|]] واللي بيطبع [[=]] واللي بيطبع حرف الدرايف لوحده.`, done: R`[[$A]] و [[$B]] و [[$Q]] و [[$N]]، ولقيتهم في اللستة بالنص: [[$A   & (Ampersand)]] و [[$N   Current drive]].`, sol: R`~~~cmd
prompt /? | findstr /c:"$A" /c:"$B" /c:"$Q" /c:"$N"
~~~

~~~text الناتج
  $A   & (Ampersand)
  $B   | (pipe)
  $N   Current drive
  $Q   = (equal sign)
~~~

ليه الحروف دي محتاجة كود أصلًا: [[&]] و [[|]] عند CMD معناهم «أمر تاني» و «pipe»، فلو كتبتهم في [[prompt]] مباشرة هيتفهموا أوامر. و [[=]] هو الفاصل في [[set PROMPT=...]]. فالكود ([[$A]] و [[$B]] و [[$Q]]) بيتكتب في المتغير عادي وبيتحوّل للحرف وقت الطباعة بس.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** ملف [[p.bat]] من غير [[@echo off]]: [[prompt [LAB]$G]] وبعده [[echo one]] وبعده [[prompt $P$G]] و [[echo two]]. الـ prompt بيبان فين وانت مش بتكتب حاجة؟`, done: R`كل أمر اتطبع قبل ما يتنفّذ وقدامه الـ prompt: [[[LAB]>echo one]] وبعدها [[one]]، وبعد التغيير [[C:\lab>echo two]]. يعني الـ prompt بيبان في السكربتات اللي الـ echo فيها شغال، و [[@echo off]] بيخفيه.`, sol: R`التوقع: لأن مفيش [[@echo off]]، كل أمر هيتطبع قبل ما يتنفّذ وقدامه الـ prompt الحالي.

~~~batch p.bat
prompt [LAB]$G
echo one
prompt $P$G
echo two
~~~

~~~text الناتج
C:\lab>prompt [LAB]$G

[LAB]>echo one
one

[LAB]>prompt $P$G

C:\lab>echo two
two
~~~

- أول سطر اتطبع بالـ prompt القديم ([[C:\lab>]]) لأن التغيير لسه متنفّذش.
- من بعده كل سطر قدامه [[[LAB]>]] لحد ما رجعناه لـ [[$P$G]].
- السطر الفاضي بين كل أمر والتاني: CMD بيطبعه لما الـ echo شغال.

يعني الـ prompt مش للنافذة التفاعلية بس: بيظهر في أي سكربت الـ echo فيه شغال، و [[@echo off]] بيخفيه هو والأوامر.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** حد كتب [[prompt %CD%$G]] عشان يشوف المسار. اعمل فولدر [[sub]] و [[cd sub]] بعدها، وشوف الـ prompt بيقول إيه. صلّحه.`, done: R`الـ prompt فضل على المسار القديم بعد [[cd sub]]، لأن [[%CD%]] اتفكّت مرة واحدة وقت ما كتبت السطر واتحفظت نص. [[prompt $P$G]] بيتحسب مع كل سطر، فبعدها ظهر [[...\sub>]].`, sol: R`~~~batch p2.bat
mkdir sub 2>nul
prompt %CD%$G
cd sub
echo bad
prompt $P$G
echo good
~~~

~~~text الناتج
C:\lab>mkdir sub  2>nul

C:\lab>prompt C:\lab$G

C:\lab>cd sub

C:\lab>echo bad
bad

C:\lab>prompt $P$G

C:\lab\sub>echo good
good
~~~

- السطر التاني بيقول الحكاية: [[prompt %CD%$G]] اتطبع [[prompt C:\lab$G]]. [[%CD%]] اتفكّت **مرة واحدة** وقت قراية السطر، والـ prompt اتحفظ فيه النص [[C:\lab]].
- بعد [[cd sub]] الـ prompt لسه بيقول [[C:\lab>]] وانت فعلًا في [[sub]].
- [[$P]] مش متغير بيتفك وقت الكتابة: CMD بيحسبه **مع كل سطر**، فبعد التصليح ظهر [[C:\lab\sub>]].

نفس الفكرة في أي حاجة عايزها تتحدّث: [[$T]] للوقت مش [[%TIME%]]، و [[$D]] للتاريخ مش [[%DATE%]].` },
            { lvl: 'تحدي', t: R`**ابني:** prompt على سطرين: الوقت رمادي ([[90]]) والمسار أصفر ([[33]]) في السطر الأول، و [[> ]] في التاني. وبعدين [[set PROMPT]] عشان تشوف اتحفظ إزاي، و [[prompt]] لوحدها.`, done: R`[[prompt $E[90m$T$E[0m $E[33m$P$E[0m$_$G$S]] اداني السطرين بالألوان، و [[set PROMPT]] طبع نفس الأكواد بالـ [[$]] زي ما هي (بتتفك وقت الطباعة بس). و [[prompt]] لوحدها رجّعت الشكل الافتراضي.`, sol: R`~~~batch p3.bat
@echo off
prompt $E[90m$T$E[0m $E[33m$P$E[0m$_$G$S
set PROMPT
prompt
set PROMPT
~~~

~~~text الناتج
PROMPT=$E[90m$T$E[0m $E[33m$P$E[0m$_$G$S
Environment variable PROMPT not defined
~~~

- [[$E]] = حرف Escape، و [[$E[90m]] = «لوّن رمادي»، و [[$E[33m]] = أصفر، و [[$E[0m]] = «رجّع اللون الطبيعي». من غير [[$E[0m]] كل اللي هتكتبه بعد الـ prompt هيفضل أصفر.
- [[$_]] = سطر جديد، فالـ [[>]] بقت في سطر لوحدها، و [[$S]] مسافة بعدها.
- [[set PROMPT]] طبع الأكواد بالـ [[$]] زي ما هي: CMD بيخزّن النص وبيفكّه وقت الطباعة بس.
- [[prompt]] لوحدها **مسحت** المتغير خالص ([[Environment variable PROMPT not defined]])، و CMD لما ميلاقيش [[PROMPT]] بيستخدم الافتراضي [[$P$G]].

(الأوامر اتشغّلت والناتج فوق منها. الألوان نفسها بتبان في نافذة Windows Terminal أو conhost الحديث، ومش بتبان في ناتج متسجّل في ملف.)` },
          ],
          deep: {
            why: R`الـ prompt أكتر حاجة بتبصلها في الترمنال. مسار طويل زي [[C:\Users\ali\projects\shop\backend\src>]] بياكل نص السطر فالأوامر بتلف، ومفيش حاجة بتفرّق بين نافذة عادية ونافذة أدمن أو سيرفر. prompt على سطرين وبلون بيحل الاتنين، من غير أي برنامج زيادة.`,
            how: R`CMD بيطبع الـ prompt قبل كل أمر من قيمة متغير [[PROMPT]]، ولو مش موجود بيستخدم [[$P$G]]. جرّبت: [[prompt]] لوحدها بتمسح المتغير خالص ([[set PROMPT]] بعدها بيقول [[Environment variable PROMPT not defined]])، و CMD اللي بيتفتح وفيه PROMPT جاي من بره بيستخدمه على طول. عشان كده [[setx PROMPT]] بيشتغل: setx بيحفظه في متغيرات اليوزر، وأي CMD جديد بيورثه.

[[$E]] بيطبع حرف Escape، والترمنال بيفهم [[ESC[...m]] كأمر ألوان (ANSI أو VT). CMD في ويندوز 10 وأحدث بيشغّل الدعم ده في النافذة القديمة وفي Windows Terminal الاتنين. وأي لون فتحته اقفله بـ [[$E[0m]]، وإلا الأمر اللي بتكتبه وناتجه هيتلوّنوا كمان.

[[%USERNAME%]] جوه أمر prompt بتتبدّل مرة واحدة وانت بتكتب الأمر، وده تمام مع اسم اليوزر لأنه مش بيتغيّر. لكن [[%CD%]] هتفضل المسار القديم للأبد، عشان كده المسار دايمًا [[$P]].

الحفظ الدايم بطريقتين: [[setx PROMPT "..."]] (أبسط، ومن غير ريجستري)، أو ملف bat بيتشغّل مع كل نافذة. ولو عايز تشيل الـ PROMPT المحفوظ، امسحه من شاشة متغيرات البيئة (درس «rundll32 sysdm.cpl,EditEnvironmentVariables» في تاب «اختصارات النظام») وافتح نافذة جديدة. والـ prompt في PowerShell حاجة تانية خالص: function اسمها prompt في [[$PROFILE]] (درس «$PROFILE» في تاب «PowerShell»)، و PowerShell بيتجاهل متغير PROMPT.`,
            when: R`أول ما تجهز جهازك، أو لما تشتغل في مشروع مساره طويل، أو عايز نوافذ (أدمن، سيرفر) يبان الفرق بينها من الـ prompt.`,
            mistakes: R`تنسى [[$E[0m]] فكل حاجة بعد الـ prompt تتلوّن. أو تكتب [[>]] أو [[|]] أو [[&]] على طول بدل [[$G]] و [[$B]] و [[$A]]، فـ CMD يفهمها توجيه ويعمل ملف أو يشغّل أمر تاني. أو تشغّل [[setx PROMPT "$P$G"]] من PowerShell: جوه علامات التنصيص المزدوجة PowerShell بيعتبر [[$P]] و [[$G]] متغيرات (فاضية) ويحفظ كلام ناقص، فمن PowerShell استخدم علامات تنصيص مفردة. أو تستنى setx يغيّر النافذة الحالية (النوافذ الجديدة بس). أو تشوف [[←[32m]] بدل الألوان: يبقى ويندوز أقدم من 10، أو مفعّل «Use legacy console» في خصائص النافذة القديمة.`
          },
          teach: R`## الأول: الـ prompt نص فيه «خانات» بتتملا كل مرة

الـ prompt هو اللي CMD بيكتبه قبل ما تكتب أي أمر، والافتراضي [[C:\Windows>]]: المسار وبعده [[>]]. [[prompt]] بياخد نص، وجواه أكواد بتبدأ بـ [[$]]، و CMD بيبدّل كل كود بقيمته **كل مرة** بيطبع الـ prompt. فالمسار والوقت بيتحدّثوا لوحدهم.

جرّبت كل سطر هنا في CMD على ويندوز 11، بإني ببعت الأوامر لـ CMD وبقرا اللي بيطبعه. وكل الأمثلة بدأت من [[C:\Windows]].

---

## ١. [[prompt [$T]$S$P$G]]

نقراه حرف حرف من الشمال:

| الحتة | بتطبع |
|---|---|
| أول حرف | قوس مربع مفتوح زي ما هو (أي حرف مش كود بيتطبع زي ما هو) |
| [[$T]] | الوقت (Time) بالساعات والدقايق والثواني |
| الحرف بعد [[$T]] | قوس مربع مقفول |
| [[$S]] | مسافة واحدة (Space) |
| [[$P]] | الدرايف والمسار (Path) |
| [[$G]] | علامة [[>]] (Greater than) |

~~~text الناتج: الـ prompt قبل وبعد cd .. (اتشغّل فعلًا)
[12:14:46.19] C:\Windows>
[12:14:46.19] C:\>
~~~

الوقت ساعات:دقايق:ثواني وبعد النقطة أجزاء من مية من الثانية، وده وقت **طباعة الـ prompt**، مش وقت تنفيذ الأمر اللي بعده. وبعد [[cd ..]] المسار اتحدّث لوحده لـ [[C:\]].

### ليه [[$G]] مش [[>]] على طول؟

لأن [[>]] في CMD معناها «ابعت الناتج لملف» (درس | > >> 2>&1). لو كتبت [[prompt C:>]] هيفهمها توجيه. فعشان كده كل رمز ليه معنى في CMD ليه كود. جرّبتهم كلهم مرة واحدة: [[prompt $N$Q$B$A$C$F$L$$$G]] طبع:

~~~text الناتج (اتشغّل فعلًا)
C=|&()<$>
~~~

| الكود | الرمز | الكود | الرمز |
|---|---|---|---|
| [[$N]] | حرف الدرايف ([[C]]) | [[$C]] و [[$F]] | [[(]] و [[)]] |
| [[$Q]] | [[=]] | [[$L]] | [[<]] |
| [[$B]] | الخط الرأسي بتاع الـ pipe | [[$$]] | [[$]] نفسها |
| [[$A]] | [[&]] | [[$G]] | [[>]] |

وكمان [[$D]] التاريخ و [[$V]] نسخة ويندوز: [[prompt $D $V$G]] طبع [[Tue 10/06/2026 Microsoft Windows [Version 10.0.26300.9550]>]]. وشكل التاريخ حسب إعدادات المنطقة عندك.

---

## ٢. [[prompt $P$_$G$S]]

[[$_]] سطر جديد. فالمسار في سطر، و [[> ]] في السطر اللي تحته، وانت بتكتب بعدها:

~~~text الناتج (اتشغّل فعلًا)
C:\
>
~~~

مهما المسار طال، الأمر اللي بتكتبه بيبدأ من أول السطر.

---

## ٣. [[prompt $E[32m$P$E[0m$G]]: ألوان

[[$E]] بيطبع حرف اسمه Escape، رقمه 27. الترمنال لما يشوف Escape وبعده قوس مربع وأرقام وحرف [[m]] مش بيطبعهم، بيفهمهم «غيّر اللون». ودي اسمها ANSI codes.

| الحتة | معناها |
|---|---|
| [[$E[32m]] | من هنا ورايح أخضر |
| [[$P]] | الدرايف والمسار الحالي (Path)، بالأخضر هنا |
| [[$E[0m]] | رجّع اللون العادي |
| [[$G]] | علامة [[>]] باللون العادي، لأن اللون اترجّع قبلها |

عشان أتأكد إن [[$E]] بيطبع حرف حقيقي، بصيت على البايتات اللي CMD طبعها:

~~~text البايتات بالـ hex (اتشغّل فعلًا)
1B 5B 33 32 6D 43 3A 5C ...      ESC [ 3 2 m C : \ ...
~~~

[[1B]] بالـ hex هو 27 (درس color لو الـ hex جديد عليك): ده الـ Escape. والأرقام: [[31]] أحمر، [[32]] أخضر، [[33]] أصفر، [[34]] أزرق، [[36]] تركواز، [[90]] رمادي، و [[0]] رجّع العادي.

> اقفل أي لون فتحته بـ [[$E[0m]]، وإلا الأمر اللي بتكتبه وناتجه هيتلوّنوا كمان.

---

## ٤. السطر الطويل: شكل لينكس

~~~cmd
prompt $E[1;36m%USERNAME%$E[0m@%COMPUTERNAME% $E[33m$P$E[0m$_$$$S
~~~

بالترتيب:

1. [[$E[1;36m]] تركواز ([[36]]) وعريض أو فاتح ([[1;]] قبله، والـ [[;]] بتفصل أكتر من كود).
2. [[%USERNAME%]] اسم اليوزر. ده مش كود prompt، ده متغير بيئة (درس set / setx): CMD بيبدّله **مرة واحدة وانت بتكتب الأمر**، فالـ prompt بيتحفظ فيه الاسم نفسه. ده تمام لأن اسمك مش بيتغيّر، لكن متستخدمش [[%CD%]] للمسار، هيفضل المسار القديم للأبد. المسار دايمًا [[$P]].
3. [[$E[0m]] رجّع العادي، و [[@]] زي ما هي، و [[%COMPUTERNAME%]] اسم الجهاز، ومسافة.
4. [[$E[33m$P$E[0m]] المسار بالأصفر.
5. [[$_]] سطر جديد، و [[$$]] علامة [[$]]، و [[$S]] مسافة.

النتيجة شبه لينكس: [[ali@MYPC C:\Windows]] بالألوان، وتحته [[$ ]].

---

## ٥. [[prompt]] لوحدها

بترجّع الافتراضي [[$P$G]]. ليه؟ لأن [[prompt]] بيحط النص في متغير بيئة اسمه [[PROMPT]]، و [[prompt]] لوحدها بتمسحه. جرّبت [[set PROMPT]] بعد ما عملت prompt:

~~~text الناتج (اتشغّل فعلًا)
PROMPT=$N$Q$B$A$C$F$L$$$G
~~~

وبعد [[prompt]] لوحدها:

~~~text الناتج (اتشغّل فعلًا)
Environment variable PROMPT not defined
~~~

ومن غير المتغير، CMD بيستخدم [[$P$G]].

---

## ٦. احفظه: [[setx PROMPT "$E[32m$P$E[0m$_$G$S"]]

بما إن الـ prompt مجرد متغير بيئة، [[setx]] بيحفظه لليوزر، وأي CMD جديد بيفتح بيه (درس set / setx). علامات التنصيص عشان النص فيه رموز. والنافذة الحالية مش بتتغيّر. مشغّلتهوش هنا عشان ميغيّرش إعدادات الجهاز، بس جرّبت إن CMD اللي بيتفتح وفيه [[PROMPT]] جاي من برة بيستخدمه على طول (الحل والدرس اللي بعده).

---

## الخلاصة

| الكود | بيطبع |
|---|---|
| [[$P]] | الدرايف والمسار الحالي |
| [[$G]] | علامة [[>]] (Greater than) |
| [[$T]] و [[$D]] | الوقت والتاريخ الحاليين |
| [[$S]] و [[$_]] | مسافة وسطر جديد |
| [[$E[32m]] ... [[$E[0m]] | لون وبعدين رجّع العادي |
| [[$$]] | علامة [[$]] نفسها |

> كل حاجة مش كود بتتطبع زي ما هي، والرموز اللي ليها معنى في CMD ([[>]] و [[|]] و [[&]]) اكتبها بأكوادها. و [[prompt]] لوحدها بترجّعك للأصل.`,
          lines: [
            R`الوقت بين قوسين مربعين، ومسافة، والمسار، و [[>]]: زي [[[13:15:14.55] C:\lab>]]. الأقواس المربعة بتتطبع زي ما هي لأنها مش أكواد، و [[$T]] هو الوقت لحظة ما الـ prompt اتطبع.`,
            R`المسار لوحده في سطر ([[$_]] سطر جديد)، وتكتب في السطر اللي تحته بعد [[> ]]. مفيد لما المسار طويل والأمر اللي بتكتبه بيتزق لآخر الشاشة.`,
            R`[[$E[32m]] معناها «أخضر من هنا»، فالمسار بيتطبع أخضر، وبعدين [[$E[0m]] بترجّع اللون العادي قبل [[>]]. من غير [[$E[0m]] كل اللي هتكتبه بعدها هيفضل أخضر.`,
            R`[[$E[1;36m]] تركواز ([[36]]) وعريض ([[1]]) لاسم اليوزر، وبعده [[@]] واسم الجهاز، والمسار أصفر ([[33]])، و [[$_]] سطر جديد، و [[$$]] بتطبع [[$]] وبعدها [[$S]] مسافة، زي shell لينكس. و [[%USERNAME%]] بيتحسب مرة واحدة وانت بتكتب الأمر.`,
            R`[[prompt]] من غير أي حاجة بيرجّع الشكل الافتراضي [[$P$G]] (المسار وبعده [[>]])، فده طريقك للرجوع لو الشكل الجديد لخبطك. والتغيير كله كان للنافذة دي بس، فقفلها وفتح واحدة جديدة بيرجّع الأصل برضه.`,
            R`[[setx]] بيحفظ متغير اسمه [[PROMPT]] لليوزر، و CMD بيقراه أول ما يفتح، فكل نافذة جديدة تبدأ بالشكل ده. النافذة الحالية مش هتتغيّر. والتنصيص لازم عشان القيمة فيها رموز زي [[$_]] و [[$E]] ممكن تتلخبط من غيره.`,
          ],
          sol: R`[[prompt [$T]$S$P$G]] بيخلي كل سطر يبدأ زي [[[13:15:14.55] C:\lab>]]، والوقت بيتحدّث مع كل أمر (ده وقت طباعة الـ prompt مش وقت تنفيذ الأمر). و [[prompt $P$_$G$S]] بيطبع المسار لوحده في سطر وتحته [[> ]] تكتب بعدها. ولما تعمل [[cd ..]] المسار في الـ prompt بيتغيّر على طول.

الشكل اللي على سطرين: [[prompt $E[33m$P$E[0m$S$E[90m$T$E[0m$_$G$S]]. جرّبته في CMD على ويندوز 11: بعد [[cd ..]] المسار اتحدّث، و [[set PROMPT]] طبع [[PROMPT=$E[33m$P$E[0m$S$E[90m$T$E[0m$_$G$S]]. وجرّبت كمان إن CMD جديد بيبدأ بالـ PROMPT اللي جاله من البيئة، وده اللي بيخلّي [[setx PROMPT]] يشتغل. (setx نفسه مشغّلتهوش عشان ميغيّرش إعدادات الجهاز.)`
        },
        {
          cmd: "title و mode con",
          ref: [{ t: "Microsoft Learn: title", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/title" }, { t: "Microsoft Learn: mode", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/mode" }],
          title: "عنوان النافذة وحجمها",
          desc: R`[[title]] بيغيّر العنوان اللي فوق النافذة (أو اسم التاب في Windows Terminal)، و [[mode con]] بيعرض حجم النافذة ويغيّره بعدد الأعمدة والسطور. الاتنين بيخلّوك تعرف كل نافذة فيها إيه من أول نظرة.

[[title Dev Server]]: كل الكلام اللي بعد title هو العنوان، من غير علامات تنصيص (لو كتبتها هتظهر في العنوان). مفيد لما يبقى عندك ٤ نوافذ CMD: «Server» و «Tests» و «DB» بدل ٤ «Command Prompt» شبه بعض في Alt+Tab.

[[mode con]] لوحده بيطبع «Status for device CON»: [[Lines]] و [[Columns]] و [[Keyboard rate]] و [[Keyboard delay]] و [[Code page]]. و [[CON]] اسم الكونسول (الشاشة والكيبورد) عند ويندوز من أيام DOS، والنقطتين في [[con:]] اختيارية. و [[mode con: cols=120 lines=40]] بيخلي العرض 120 حرف والطول 40 سطر.

فرقين مهمين: في النافذة القديمة (conhost) [[lines=40]] بيخلي الـ buffer نفسه 40 سطر، يعني الـ scroll لفوق بيضيع والكلام القديم بيتشال. والرقم الكبير اللي بتشوفه في [[Lines]] (زي 9001) ده طول الـ buffer مش الشاشة. وفي Windows Terminal [[mode con: cols= lines=]] مش بيغيّر حجم النافذة أصلًا (والكلام ممكن يتلف كأن العرض اتغيّر)، والحجم هناك من الإعدادات (Startup ثم Launch size) أو [[wt --size 120,40]].

فكرة «شاشة ترحيب»: [[cmd /k "..."]] بيفتح CMD جديد ينفّذ الأوامر اللي بين علامات التنصيص ويفضل مفتوح ([[/k]] عكس [[/c]] اللي بتنفّذ وتقفل)، والأوامر مربوطة بـ [[&]] (درس اربط أوامر). فالسطر الأخير في المثال بيعمل عنوان ولون ورسالة مرة واحدة، و [[exit]] بيرجّعك للـ CMD اللي قبله. ولو حطيت الأوامر دي في ملف وخليت Windows Terminal يشغّله، كل تاب CMD هيفتح بيها (الحل تحت).`,
          example: R`title Dev Server
mode con
mode con: cols=120 lines=40
cmd /k "title Dev & color 0A & echo Welcome %USERNAME%"`,
          try: R`اعمل ملف [[%USERPROFILE%\cmdrc.bat]] فيه عنوان و prompt واختصارات doskey ورسالة ترحيب، وخلّي بروفايل Command Prompt في Windows Terminal يشغّله مع كل تاب.`,
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** شغّل [[mode con]] واقرا كل سطر: أنهي رقم ده طول الـ buffer؟ وأنهي سطر بيقولك الـ code page؟`, done: R`طلعت ٥ سطور تحت [[Status for device CON:]]: [[Lines]] (عندي [[9001]]، ده الـ buffer مش الشاشة) و [[Columns]] و [[Keyboard rate]] و [[Keyboard delay]] و [[Code page]] (نفس الرقم اللي [[chcp]] بيطبعه).`, sol: R`~~~cmd
mode con
~~~

~~~text الناتج (نافذة كونسول على جهاز التجربة)
Status for device CON:
----------------------
    Lines:          9001
    Columns:        120
    Keyboard rate:  31
    Keyboard delay: 1
    Code page:      65001
~~~

- **Lines [[9001]]**: ده طول الـ buffer (كام سطر تقدر ترجع لهم بالـ scroll)، مش عدد السطور اللي باينة على الشاشة.
- **Columns [[120]]**: عرض النافذة بالحروف.
- **Keyboard rate / delay**: سرعة تكرار الحرف لما تفضل دايس على زرار، والوقت قبل ما التكرار يبدأ.
- **Code page [[65001]]**: ده UTF-8. نفس الرقم اللي [[chcp]] بيطبعه. على أغلب الأجهزة هتلاقي [[437]] (إنجليزي قديم) أو [[720]] (عربي)، و [[65001]] معناه إن «Beta: Use Unicode UTF-8» متفعّل في إعدادات اللغة.

فخ: [[mode con]] من أداة بتمسك الناتج (مش نافذة حقيقية) بيطلّع أرقام مختلفة أو يفشل، لأن مفيش كونسول. عشان كده اتشغّل هنا في نافذة جديدة والناتج اتحفظ في ملف.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[mode con cols=5 lines=2]] هيعمل إيه؟ شغّله واقرا الرسالة.`, done: R`مغيّرش حاجة وطبع [[The screen cannot be set to the number of lines and columns specified.]]: الحجم ده أصغر من اللي النافذة تقبله. الأرقام المعقولة زي [[cols=120 lines=40]] بتشتغل في conhost.`, sol: R`~~~cmd
mode con cols=5 lines=2
echo %errorlevel%
~~~

~~~text الناتج (نافذة كونسول)
The screen cannot be set to the number of lines and columns specified.
-1
~~~

- ٥ أعمدة وسطرين أصغر من أقل حجم النافذة تقبله، فمغيّرش حاجة.
- الكود [[-1]] مش [[1]]: [[mode]] بيرجّع رقم سالب. لو السكربت كاتب [[if errorlevel 1]] هيفوّته، لأن [[if errorlevel 1]] معناها «1 أو أكتر» و [[-1]] أقل. افحص بـ [[if not errorlevel 0]] أو [[if %errorlevel% neq 0]].

الأرقام المعقولة زي [[mode con cols=120 lines=40]] بتشتغل في conhost. في Windows Terminal النافذة بتتحكم في حجمها، فـ [[mode con cols=]] غالبًا بيغيّر الـ buffer بس.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** افتح نافذة بعنوان بـ [[start "LAB-Server" cmd /k echo serving]]، ومن النافذة الأصلية دوّر عليها بالعنوان: [[tasklist /v /fi "WINDOWTITLE eq LAB-Server*" /fo csv /nh]].`, done: R`طلع سطر واحد آخر عمود فيه [[LAB-Server]]. وفي Windows Terminal اسم البرنامج في السطر طلع [[WindowsTerminal.exe]] مش [[cmd.exe]]، لأن النافذة نفسها بتاعة الترمنال. ده بيخليك تلاقي نافذة بعنوانها من سكربت، وقفلتها بإيدك بـ [[exit]].`, sol: R`~~~cmd
start "LAB-Server" /min cmd /k echo serving
tasklist /v /fi "WINDOWTITLE eq LAB-Server*" /fo csv /nh
~~~

~~~text الناتج (جهاز التجربة)
"cmd.exe","37840","Console","1","7,516 K","Running","LAB-PC\ali","0:00:00","LAB-Server"
~~~

- سطر واحد وآخر عمود [[LAB-Server]]: لقينا النافذة بعنوانها.
- اسم البرنامج هنا [[cmd.exe]] لأن [[start]] فتح نافذة conhost كلاسيك. لو Windows Terminal هو الترمنال الافتراضي عندك، النافذة بتبقى بتاعة [[WindowsTerminal.exe]] وده اللي هيظهر في أول عمود (زي ما الدرس قال).
- [[*]] في آخر العنوان مهم: CMD أحيانًا بيزوّد على العنوان اسم الأمر اللي شغال، فالمطابقة بالبداية أضمن.
- بعدها اتقفلت ([[exit]] في النافذة، وفي المعمل بالـ PID)، و [[tasklist]] نفسه بعدها: [[INFO: No tasks are running which match the specified criteria.]]

**فخ ظهر في المعمل:** أول مرة شغّلت [[start ... cmd /k]] من أداة بتمسك الناتج، والأداة فضلت مستنية لحد الـ timeout. النافذة الجديدة ورثت الـ output بتاع [[cmd]] اللي فتحها، فالأداة شايفة إن الناتج لسه مقفلش. من نافذة CMD عادية مفيش مشكلة.` },
            { lvl: 'تحدي', t: R`**ابني:** [[cmdrc.bat]] فيه [[title]] و [[prompt]] على سطرين و ٣ ماكروز [[doskey]] ورسالة ترحيب فيها [[%USERNAME%]]، وشغّله بـ [[cmd /k "%USERPROFILE%\cmdrc.bat"]]. وبعدين نفس السطر بـ [[/c]] بدل [[/k]].`, done: R`بـ [[/k]] فتحت نافذة بالعنوان والـ prompt الجديد، و [[doskey /macros]] جواها طبع الـ ٣ ماكروز. وبـ [[/c]] الملف اشتغل والنافذة اتقفلت على طول ورجعت للـ prompt القديم: [[/k]] = نفّذ واستنى، و [[/c]] = نفّذ واقفل.`, sol: R`~~~batch cmdrc.bat
@echo off
title DEV - %USERNAME%
prompt $E[90m$T$E[0m $E[33m$P$E[0m$_$G$S
doskey gs=git status $*
doskey ll=dir /a $*
doskey up=cd ..$Tcd
echo Welcome %USERNAME%. Macros: gs, ll, up
~~~

~~~text /k: cmd /k cmdrc.bat في نافذة جديدة، وبعده doskey /macros و set PROMPT اتكتبوا في ملف
gs=git status $*
ll=dir /a $*
up=cd ..$Tcd
PROMPT=$E[90m$T$E[0m $E[33m$P$E[0m$_$G$S
~~~

~~~text /c: cmd /d /c cmdrc.bat وبعده في النافذة الأصلية set PROMPT
Welcome ali. Macros: gs, ll, up
PROMPT=$P$G
~~~

- **[[/k]]**: نفّذ الملف وفضّل النافذة مفتوحة بنفس الإعدادات، فالـ prompt والماكروز موجودين.
- **[[/c]]**: نفّذ واقفل. الـ [[PROMPT]] اللي اتغيّر كان جوه الـ CMD الصغير ومات معاه، فالنافذة الأصلية لسه [[$P$G]].
- [[%USERNAME%]] اتفك لـ اسم اليوزر (هنا [[ali]]).

**ملحوظة ظهرت في التجربة:** مع [[/c]] الـ prompt رجع، بس **الماكروز فضلت**: [[doskey /macros]] في النافذة الأصلية بعدها طبع [[gs]] و [[ll]] و [[up]]. الماكروز متخزّنة في نافذة الكونسول نفسها مش في [[cmd.exe]] اللي عرّفها، فأي CMD شغال في نفس النافذة بيشوفها. المتغيرات بتموت مع الـ process، والماكروز بتموت مع النافذة.` },
          ],
          deep: {
            why: R`لما يبقى عندك سيرفر و watcher و git في تلات نوافذ، العنوان هو اللي بيخليك تلاقي اللي عايزه في Alt+Tab أو في التابات. والحجم مهم لأوامر بتطبع جداول عريضة (زي [[tasklist]] و [[netstat -ano]] و [[winget upgrade]]) فبتلف وتتلخبط في نافذة ضيقة.`,
            how: R`[[title]] بيطلب من الكونسول يغيّر العنوان. في Windows Terminal ده بيغيّر اسم التاب، إلا لو البروفايل مفعّل فيه Suppress title changes ([[suppressApplicationTitle]])، ساعتها التاب بيفضل بالاسم اللي في الإعدادات. وبرامج كتير بتغيّر العنوان لوحدها وهي شغالة، فمتستغربش لو اتغيّر.

[[mode]] أمر قديم من DOS بيظبط «أجهزة»: [[con]] الشاشة، و [[com1]] بورت serial. في conhost [[mode con: cols= lines=]] بيغيّر حجم النافذة والـ buffer مع بعض. جرّبتها في نافذة conhost: قبلها [[mode con]] طلّع [[Lines: 9001]] و [[Columns: 120]]، وبعد [[cols=90 lines=25]] النافذة والـ buffer بقوا 90 في 25 بالظبط، يعني الـ scrollback راح. عشان تكبّر النافذة من غير ما تخسر الـ scroll: كليك يمين على العنوان، Properties، Layout، وغيّر Window Size بس وسيب Screen Buffer Size كبير.

Windows Terminal بيرسم النافذة بنفسه والـ shell اللي جواه مبيقدرش يغيّر حجمها (فيه issues على GitHub عن ده بالظبط)، فالحجم من Startup ثم Launch size، أو [[wt --size 120,40]] وانت بتفتحه.

[[cmd /k "أوامر"]] هو نفسه اللي ينفع تحطه في Command line بتاع بروفايل Command Prompt في Windows Terminal: [[%SystemRoot%\System32\cmd.exe /k "%USERPROFILE%\cmdrc.bat"]]. كده كل تاب CMD يفتح بالعنوان والـ prompt والاختصارات بتوعك. ده أأمن من AutoRun في الريجستري (درس doskey)، لأن AutoRun بيشتغل مع أي [[cmd /c]] بتشغّله البرامج والسكربتات كمان، فرسالة الترحيب هتظهر في نص ناتجهم. ولنافذة CMD القديمة: اعمل shortcut على الديسكتوب الـ Target بتاعه [[cmd.exe /k "%USERPROFILE%\cmdrc.bat"]].`,
            when: R`كذا نافذة مفتوحة مع بعض، أو سكربت bat طويل عايز تعرف هو في أنهي خطوة من العنوان ([[title Step 2 of 5: building]])، أو أوامر بتطبع جداول عريضة.`,
            mistakes: R`[[title "My Server"]] بعلامات تنصيص فتظهر في العنوان. أو [[mode con lines=40]] في conhost وتستغرب إن الـ scroll لفوق اختفى. أو تجرّب mode con في Windows Terminal وتفتكر الأمر بايظ. أو تحط رسالة ترحيب بـ echo في AutoRun، فتظهر في ناتج أي سكربت أو برنامج بيستخدم cmd وتبوّظه.`
          },
          teach: R`## الأول: أمرين صغيرين للنافذة نفسها

[[title]] بيغيّر الكلام اللي فوق النافذة، و [[mode con]] بيعرض حجمها ويغيّره. وفي الآخر سطر بيجمع حاجات كتير في نافذة جديدة، وده اللي بيوصلك لملف «إعدادات CMD» بتاعك في الحل. اتجرّب هنا في CMD على ويندوز 11، والأسامي والمسارات في الناتج متغيّرة.

---

## ١. [[title Dev Server]]

[[title]] وبعده العنوان. **كل** الكلام اللي بعد [[title]] لحد آخر السطر بيبقى العنوان، بمسافاته، فمش محتاج علامات تنصيص. ولو كتبتها ([[title "Dev Server"]]) هتظهر في العنوان نفسه.

مش بيطبع حاجة. اللي بيتغيّر هو عنوان النافذة فوق (أو اسم التاب في Windows Terminal)، وده اللي بتشوفه في Alt+Tab وفي شريط المهام.

---

## ٢. [[mode con]]: الحجم الحالي

[[mode]] أمر من أيام DOS بيظبط «أجهزة»، و [[con]] (console) اسم الشاشة والكيبورد عند ويندوز. فـ [[mode con]] = «إعدادات الكونسول إيه؟»:

~~~cmd
mode con
~~~

~~~text الناتج (اتشغّل فعلًا)
Status for device CON:
----------------------
    Lines:          9001
    Columns:        120
    Keyboard rate:  31
    Keyboard delay: 1
    Code page:      65001
~~~

| السطر | معناه |
|---|---|
| [[Lines: 9001]] | عدد السطور في الـ **buffer**: كل الكلام اللي تقدر تعمله scroll لفوق، مش اللي باين على الشاشة |
| [[Columns: 120]] | العرض بالحروف: كام حرف في السطر |
| [[Keyboard rate]] و [[Keyboard delay]] | سرعة تكرار الحرف لما تفضل دايس على زرار، وقد إيه يستنى قبل ما يبدأ يكرر |
| [[Code page: 65001]] | الترميز: 65001 يعني UTF-8 (درس chcp 65001). عندك ممكن يبقى 437 أو 720 |

الـ 9001 دي هي اللي بتخلّيك تعمل scroll لفوق وتلاقي ناتج أوامر قديمة.

---

## ٣. [[mode con: cols=120 lines=40]]

- [[con:]] النقطتين اختيارية ([[con]] و [[con:]] زي بعض).
- [[cols=120]] العرض ١٢٠ حرف.
- [[lines=40]] الطول ٤٠ سطر.

في نافذة CMD القديمة (conhost) ده بيغيّر النافذة **والـ buffer** مع بعض: بعد [[cols=100 lines=30]]، [[mode con]] بقى بيقول [[Lines: 30]] و [[Columns: 100]] (التجربة في الحل). يعني الـ 9001 سطر بقوا 30، والـ scroll لفوق راح.

جربته تاني في كونسول conhost مستخبي ([[Start-Process -WindowStyle Hidden]]) والناتج في ملف:

~~~text الناتج (اتشغّل فعلًا: mode con: cols=100 lines=30 ثم mode con | findstr Lines Columns)
    Lines:          30
    Columns:        100
~~~

وفي كونسول مش بيقدر يتغيّر حجمه، الأمر بيرفض. في تشغيل أقدم للدرس في كونسول من غير نافذة طلع:

~~~text الناتج
The screen cannot be set to the number of lines and columns specified.
~~~

وفي Windows Terminal الحجم مش بيتغيّر من الأمر ده أصلًا. هناك من الإعدادات (Startup ثم Launch size) أو [[wt --size 120,40]].

---

## ٤. [[cmd /k "title Dev & color 0A & echo Welcome %USERNAME%"]]

ده بيفتح CMD **جديد** جوه اللي انت فيه، وبينفّذ فيه أوامر الأول. نفكّه:

| الحتة | معناها |
|---|---|
| [[cmd]] | شغّل نسخة جديدة من CMD |
| [[/k]] | (keep) نفّذ اللي بعدي وخلّيك مفتوح. عكسها [[/c]] (close): نفّذ واقفل |
| [[" "]] | الأوامر كلها بين علامات تنصيص عشان تتبعت لـ CMD الجديد كحتة واحدة |
| [[title Dev]] | عنوان (الخطوة ١) |
| [[&]] | نفّذ اللي بعدي بعد اللي قبلي (درس «اربط أوامر») |
| [[color 0A]] | أخضر على أسود (درس color) |
| [[echo Welcome %USERNAME%]] | رسالة فيها اسم اليوزر (متغير بيئة، درس set / setx) |

جرّبته، وطبع:

~~~text الناتج (اتشغّل فعلًا)
Welcome ali

C:\lab>
~~~

وبعدها CMD الجديد مستني أوامرك. [[exit]] بيقفله ويرجّعك للي قبله.

---

## ٥. كود الحل: [[cmdrc.bat]]

نفس فكرة الخطوة ٤، بس الأوامر في ملف بدل سطر واحد، و Windows Terminal يشغّله مع كل تاب CMD:

~~~cmd
@echo off
REM cmdrc.bat: runs at the start of every CMD tab
title Dev - %USERNAME%
prompt $E[32m$P$E[0m$_$G$S
doskey ll=dir /a $*
doskey gs=git status
echo Welcome %USERNAME%, today is %DATE%
~~~

| السطر | بيعمل إيه |
|---|---|
| [[@echo off]] | متطبعش كل أمر قبل ما تنفّذه. و [[@]] متطبعش السطر ده نفسه (درس أول ملف .bat) |
| [[REM ...]] | تعليق، مش بيتنفذ |
| [[title Dev - %USERNAME%]] | العنوان فيه اسمك |
| [[prompt ...]] | المسار أخضر، و [[> ]] في سطر تحته (درس prompt) |
| [[doskey ...]] | الاختصارات (درس doskey) |
| [[echo Welcome ...%DATE%]] | رسالة ترحيب، و [[%DATE%]] متغير فيه تاريخ النهارده |

جرّبته بـ [[cmd /k]] والملف، وبعدين كتبت [[doskey /macros]] و [[set PROMPT]]:

~~~text الناتج
Welcome ali, today is Tue 10/06/2026
C:\lab
> doskey /macros
ll=dir /a $*
gs=git status

C:\lab
> set PROMPT
PROMPT=$E[32m$P$E[0m$_$G$S
~~~

(المسار بالأخضر في نافذة حقيقية.) يعني الاختصارات والـ prompt اتعملوا، و [[@echo off]] اللي في الملف مأثّرش على الـ prompt بعد ما الملف خلص.

---

## الخلاصة

| عايز | الأمر |
|---|---|
| عنوان للنافذة | [[title اسم]] (من غير علامات تنصيص) |
| الحجم الحالي | [[mode con]] |
| حجم جديد (conhost بس) | [[mode con: cols=120 lines=40]] |
| CMD جديد يبدأ بأوامر ويفضل مفتوح | [[cmd /k "أمر & أمر"]] |
| نفس الأوامر كل مرة | ملف [[cmdrc.bat]] و [[cmd.exe /k]] في بروفايل Windows Terminal |

> [[Lines]] في [[mode con]] هو الـ buffer مش الشاشة، و [[lines=]] بيقصّره. وفي Windows Terminal الحجم من الإعدادات مش من mode.`,
          lines: [
            R`عنوان النافذة (أو التاب) يبقى Dev Server.`,
            R`اعرض الحجم: Lines و Columns وصفحة الترميز.`,
            R`120 عمود و 40 سطر (في conhost، وبيقصّر الـ buffer لـ 40 سطر).`,
            R`CMD جديد بعنوان ولون ورسالة ترحيب، ويفضل مفتوح ([[/k]])، و exit بيرجّعك.`
          ],
          sol: R`الملف في الكود تحت. احفظه [[%USERPROFILE%\cmdrc.bat]] (UTF-8 من غير BOM). في Windows Terminal: الإعدادات، Command Prompt، وخلّي Command line: [[%SystemRoot%\System32\cmd.exe /k "%USERPROFILE%\cmdrc.bat"]]، واحفظ وافتح تاب جديد.

جرّبت الملف بـ [[cmd /k]]: طبع [[Welcome ali, today is Fri 10/02/2026]]، وبعدين الـ prompt على سطرين: المسار بالأخضر وتحته [[> ]]، و [[doskey /macros]] عرض [[ll=dir /a $*]]. و [[@echo off]] جوه الملف مش بيخفي الـ prompt بعد ما الملف يخلص، فمش محتاج [[echo on]] في الآخر. ولو التاب اسمه مش بيتغيّر لـ [[Dev - ali]]، يبقى Suppress title changes مفعّل في البروفايل.

و [[mode con]] في نافذة CMD القديمة طلّع عندي [[Lines: 9001]] و [[Columns: 120]] و [[Code page: 65001]] (الصفحة عندك ممكن تبقى 437 أو 720)، وبعد [[mode con: cols=100 lines=30]] بقى [[Lines: 30]] و [[Columns: 100]].`,
          solCode: R`@echo off
REM cmdrc.bat: runs at the start of every CMD tab
title Dev - %USERNAME%
prompt $E[32m$P$E[0m$_$G$S
doskey ll=dir /a $*
doskey gs=git status
echo Welcome %USERNAME%, today is %DATE%`
        }
      ]
    }
]);
