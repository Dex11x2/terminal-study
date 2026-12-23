// تكملة تاب cmd: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/cmd/01.js (شرح حقول الدرس في أوله)
MORE("cmd", [
    {
      t: "لغة batch",
      pre: ["cmd/set / setx", "cmd/&& و || و &"],
      l: 3,
      n: R`ملفات .bat: هتقابلها في مشاريع قديمة وأدوات ويندوز، وهي أسهل زرار دبل كليك. ابدأ بأول درس، وكل ملف بعده بيتحفظ ويتشغّل بنفس الطريقة`,
      time: R`حوالي ساعتين`,
      goal: [R`تكتب ملف [[.bat]] بياخد arguments ويسأل اليوزر.`, R`تتحكم في السكربت بـ [[if]] وكود الخروج.`, R`تعرف الفرق بين [[%x%]] و [[!x!]] قبل ما يضيّع منك ساعة.`],
      use: { prog: R`سكربتات البناء والتشغيل في المشاريع القديمة، وأسهل زرار دبل كليك تديه لحد مش مبرمج.`, work: R`أدوات تشغيل على أجهزة مفيهاش غير CMD.` },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`build.bat بتاعك`, what: R`سكربت بياخد [[dev]] أو [[prod]] بـ [[if /i "%~1"==...]]، ويرفض أي حاجة تانية برسالة واضحة وكود [[2]]، ويقف عند أول خطوة تفشل بـ [[|| exit /b 1]] (دروس set و %1، و if و errorlevel، و build.bat، ودرس «المتغير الفاضي وقّف السكربت»).`, done: R`[[build.bat dev]] و [[build.bat PROD]] بيشتغلوا، و [[build.bat]] و [[build.bat test]] بيطبعوا [[usage: build dev|prod]] و [[%errorlevel%]] = [[2]]، وخطوة فاشلة بتخليه يخرج بـ [[1]] من غير ما يكمّل.`, sol: R`~~~batch build.bat
@echo off
setlocal
if /i "%~1"=="dev" goto ok
if /i "%~1"=="prod" goto ok
echo usage: build dev^|prod 1>&2
exit /b 2
:ok
set "MODE=%~1"
echo building in %MODE% mode
call fakenpm.cmd run lint || exit /b 1
call fakenpm.cmd run build:%MODE% || exit /b 1
echo done (%MODE%)
~~~

~~~text الناتج (fakenpm.cmd من درس build.bat مكان npm)
> build.bat dev
building in dev mode
built ok
built ok
done (dev)                     (exit 0)
> build.bat PROD
building in PROD mode
built ok
built ok
done (PROD)                    (exit 0)
> build.bat
usage: build dev|prod          (exit 2)
> build.bat test
usage: build dev|prod          (exit 2)
> set FAIL=1& build.bat dev
building in dev mode
build broke                    (exit 1)
~~~

- **[[if /i "%~1"=="dev" goto ok]]:** التنصيص عشان الـ argument الفاضي ميوقفش السكربت (درس «المتغير الفاضي وقّف السكربت»)، و [[/i]] عشان [[PROD]] و [[prod]] واحد.
- **أي حاجة تانية:** رسالة على stderr ([[1>&2]]) وكود 2. و [[^|]] في [[dev^|prod]] عشان [[|]] تتطبع كحرف مش pipe.
- **[[call fakenpm.cmd ... || exit /b 1]]:** [[call]] عشان يرجع، و [[||]] بيوقف عند أول خطوة تفشل. في الحالة الأخيرة الـ lint فشلت والـ build متشغّلش، ومفيش [[done]].
- في مشروعك الحقيقي: [[call npm run lint]] و [[call npm run build:%MODE%]] مكان [[fakenpm.cmd]].` },
        { lvl: 'صغير', t: R`آلة حاسبة`, what: R`[[calc.bat "تعبير"]] بيحسب بـ [[set /a "R=%~1"]] (التنصيص عشان [[<]] و [[&]])، ومن غير تعبير بيطبع usage، ويطبع الناتج وباقي القسمة لو فيه [[/]] (درس set /a).`, done: R`[[calc.bat "7/2"]] طبع [[3]]، و [[calc.bat "1<<10"]] طبع [[1024]] من غير ما يقع، و [[calc.bat]] لوحده طبع usage بكود [[1]].`, sol: R`~~~batch calc.bat
@echo off
setlocal enabledelayedexpansion
if "%~1"=="" (echo usage: calc "EXPRESSION"   e.g. calc "7/2" or calc "1<<10" 1>&2& exit /b 1)
set "E=%~1"
set /a "R=!E!" 2>nul || (echo cannot calculate: !E! 1>&2& exit /b 1)
echo !R!
if "!E:/=!"=="!E!" exit /b 0
for /f "tokens=1,2 delims=/" %%a in ("!E!") do set /a "REM=(%%a) %% (%%b)" 2>nul && echo remainder: !REM!
exit /b 0
~~~

~~~text الناتج
> calc.bat "7/2"
3
remainder: 1
> calc.bat "1<<10"
1024
> calc.bat "(3+4)*2"
14
> calc.bat "17/5"
3
remainder: 2
> calc.bat "5/0"
cannot calculate: 5/0          (exit 1)
> calc.bat
usage: calc "EXPRESSION"   e.g. calc "7/2" or calc "1<<10"    (exit 1)
~~~

- **[[set /a "R=!E!"]]:** التعبير جوه تنصيص، فـ [[<]] و [[&]] و الأقواس بيوصلوا لـ [[set /a]] سليمين.
- **[[|| (...)]]:** القسمة على صفر بتخلي [[set /a]] يفشل ([[Divide by zero error.]] على stderr، و [[2>nul]] خبّاها).
- **[[if "!E:/=!"=="!E!"]]:** [[!E:/=!]] = التعبير بعد ما تشيل كل [[/]]. لو زي ما هو، مفيش قسمة، فاخرج.
- **الباقي:** [[for /f "tokens=1,2 delims=/"]] بيفصل ناحيتين القسمة، و [[(%%a) %% (%%b)]].

**فخ ظهر في التجربة، مرتين:**

١. النسخة الأولى كانت بتفحص [[/]] بـ [[echo %~1| find "/"]]. مع [[1<<10]] السطر بقى [[echo 1<<10| find]] ووقع بـ [[1<< was unexpected at this time.]] كود 255.
٢. بعد ما شلت السطر ده، لسه وقع. المرة دي من سطر الخطأ [[(echo cannot calculate: %E% ...)]]: [[%E%]] بيتفك وقت قراية السطر، فـ [[<<]] وبعدين الأقواس في [[(3+4)*2]] بقوا جزء من الكود ([[*2 was unexpected at this time.]]). الحل: [[setlocal enabledelayedexpansion]] و [[!E!]] في كل مكان. [[!E!]] بيتفك **بعد** ما CMD يفهم السطر، فالحروف الخاصة جواه مبتأثرش على شكل الأمر.

القاعدة: أي قيمة جاية من اليوزر ممكن يكون فيها [[< > & | ( )]]، اطبعها بـ [[!VAR!]] مش [[%VAR%]].` },
        { lvl: 'متوسط', t: R`عدّة أدوات بقايمة`, what: R`[[tools.bat]]: قايمة بـ [[choice /c 123Q /n]] فيها ٣ أدوات من شغلك (عدّ ملفات، حجم فولدر، آخر ملف اتعدّل...) وبترجع للقايمة بعد كل أداة لحد Q. الترتيب من أكبر errorlevel لأصغر (درس set /p و choice).`, done: R`بتدوس على كل اختيار والقايمة بترجع، و Q بتقفل، وحرف مش في القايمة بيتجاهل. ونفس السيناريو بملف [[keys.txt]] ([[tools.bat < keys.txt]]) بيطلع نفس الناتج كل مرة.`, sol: R`~~~batch tools.bat
@echo off
setlocal
:menu
echo.
echo 1) count files here
echo 2) folder size
echo 3) newest file
echo Q) quit
choice /c 123Q /n /m "pick: "
if errorlevel 4 exit /b 0
if errorlevel 3 goto newest
if errorlevel 2 goto size
for /f %%n in ('dir /b /a-d ^| find /c /v ""') do echo files: %%n
goto menu
:size
for /f "tokens=3" %%s in ('dir /s /-c ^| findstr /c:"File(s)"') do set "BYTES=%%s"
echo size: %BYTES% bytes
goto menu
:newest
for /f "delims=" %%f in ('dir /b /a-d /o-d') do (echo newest: %%f& goto menu)
goto menu
~~~

~~~text الناتج: tools.bat < tkeys.txt (فيه 1x23Q)

1) count files here
2) folder size
3) newest file
Q) quit
pick: 1
files: 59

1) count files here
2) folder size
3) newest file
Q) quit
pick: 2
size: 10165 bytes

1) count files here
2) folder size
3) newest file
Q) quit
pick: 3
newest: tkeys.txt

1) count files here
2) folder size
3) newest file
Q) quit
pick: Q
~~~

- **الترتيب:** [[if errorlevel 4]] ثم 3 ثم 2، والباقي (1) بيكمّل تحت. من الأكبر للأصغر لأن [[if errorlevel N]] = N أو أكتر.
- **حجم الفولدر:** [[dir /s /-c]] ([[/-c]] من غير فواصل الآلاف) وآخر سطر [[File(s)]] فيه المجموع، و [[tokens=3]] بياخد الرقم.
- **أحدث ملف:** [[dir /b /a-d /o-d]] مترتب من الأحدث، والـ [[goto menu]] جوه اللوب بيخرج بعد أول سطر.
- **الـ [[x]]** اتجاهلت (مش في [[/c 123Q]]). ونفس الملف بيطلّع نفس الناتج كل مرة، فده اختبار للقايمة.` },
        { lvl: 'متوسط', t: R`مشغّل اختبارات`, what: R`[[test-all.bat]] بيلف على حالات مكتوبة في السكربت ([[الإدخال:الكود_المتوقّع]]) لسكربت من سكربتاتك (زي [[leap.bat]] أو [[prime.bat]])، ويطبع [[PASS]] أو [[FAIL got X want Y]] لكل حالة، والعدد، ويخرج بـ ١ لو فيه فشل (دروس if و errorlevel، و %errorlevel% و !errorlevel!).`, done: R`على [[leap.bat]] بـ ٥ حالات طبع [[passed=5 failed=0]] بكود 0، ولما بوّظت ترتيب الفحص في [[leap.bat]] طبع [[FAIL 2000 got 1 want 0]] و [[passed=4 failed=1]] بكود 1.`, sol: R`~~~batch test-all.bat
@echo off
setlocal enabledelayedexpansion
rem test-all.bat [script]   cases are INPUT:EXPECTED_CODE
set "SCRIPT=%~1"
if not defined SCRIPT set "SCRIPT=leap.bat"
if /i "%SCRIPT%"=="leap.bat" set "CASES=2024:0 1900:1 2000:0 2023:1 2100:1"
if /i "%SCRIPT%"=="prime.bat" set "CASES=2:0 97:0 91:1 1:1 49:1"
if not defined CASES (echo no cases for %SCRIPT%& exit /b 2)
set /a pass=0, fail=0
for %%c in (%CASES%) do (
  for /f "tokens=1,2 delims=:" %%i in ("%%c") do (
    call %SCRIPT% %%i >nul
    if !errorlevel!==%%j (set /a pass+=1) else (echo FAIL %%i got !errorlevel! want %%j& set /a fail+=1)
  )
)
echo %SCRIPT%: passed=%pass% failed=%fail%
if %fail% gtr 0 exit /b 1
exit /b 0
~~~

~~~text الناتج
> test-all.bat
leap.bat: passed=5 failed=0                 (exit 0)
> test-all.bat prime.bat
prime.bat: passed=5 failed=0                (exit 0)
> test-all.bat greet.bat
no cases for greet.bat                      (exit 2)
> (leap.bat: فحص 100 قبل 400)
> test-all.bat
FAIL 2000 got 1 want 0
leap.bat: passed=4 failed=1                 (exit 1)
~~~

- **الحالات في متغير لكل سكربت** ([[INPUT:CODE]])، فتزوّد سكربت جديد بسطر واحد.
- **[[call %SCRIPT% %%i >nul]]** ثم **[[!errorlevel!]]** في نفس اللفة (درس %errorlevel% و !errorlevel!).
- بيطبع الـ FAIL بس (الـ PASS بقت عدد في الآخر)، فالناتج قصير لما كله تمام.
- سكربت مالوش حالات بيخرج بـ 2 (مش 0)، عشان محدش يفتكر إن «مفيش اختبارات» = «كله عدّى».` },
        { lvl: 'كبير', t: R`pipeline بناء بلوج`, what: R`[[build2.bat]] بخطوات lint و test و build، كل خطوة عن طريق [[call :step اسم أمر || goto :fail]]، وكل خطوة بتكتب بدايتها ونهايتها وكودها والناتج بتاعها في [[build.log]] بالوقت، و [[setlocal]] في الأول، وبيخرج بكود أول خطوة فشلت، وبيتشغّل تاني من غير ما يمسح اللوج القديم. ومعاه [[test-build.bat]] بيتأكد من الحالتين (دروس build.bat و setlocal و errorlevel).`, done: R`النجاح طبع ٣ سطور [[rc=0]] و [[all steps ok]] بكود 0، والفشل في خطوة test بكود 3 وقف عند [[test: rc=3]] وطبع [[build failed with 3, see build.log]] وخرج بـ 3 (كود الخطوة نفسها)، واللوج بعد التشغيلتين فيه ١٥ سطر، و [[test-build.bat]] طبع ٤ [[PASS]]، ولما شلت [[|| goto :fail]] من الخطوات مسك [[FAIL fail-run]].`, ext: R`زوّد [[build2.bat --from test]] يبدأ من خطوة معينة، ومدة كل خطوة بالثواني من [[%time%]] (وخد بالك من درس «08 و 09 مش أرقام»)، واطبع ملخص في الآخر.`, sol: R`النسخة دي أكمل من تمرين درس build.bat في حاجة واحدة مهمة: بتخرج **بكود أول خطوة فشلت** مش 1 دايمًا، و [[fakenpm.cmd]] بقى يقدر يفشل في أي خطوة بأي كود عشان نختبر ده.

~~~batch fakenpm.cmd
@echo off
rem fakenpm.cmd STEP   fails with %FAILCODE% when STEP equals %FAILSTEP%
if /i "%~1"=="%FAILSTEP%" (echo %~1 broke& exit /b %FAILCODE%)
echo %~1 ok
~~~

~~~batch build2.bat
@echo off
setlocal
set "LOG=%~dp0build.log"
set "RC=0"
call :step lint || goto :fail
call :step test || goto :fail
call :step build || goto :fail
echo all steps ok
exit /b 0
:step
>>"%LOG%" echo %date% %time:~0,8% start %1
call fakenpm.cmd %1 >>"%LOG%" 2>&1
set "RC=%errorlevel%"
>>"%LOG%" echo %date% %time:~0,8% end %1 rc=%RC%
echo %1: rc=%RC%
exit /b %RC%
:fail
echo build failed with %RC%, see build.log
exit /b %RC%
~~~

~~~batch test-build.bat
@echo off
setlocal
set bad=0
set "FAILSTEP=" & set "FAILCODE="
call build2.bat >nul
if errorlevel 1 (echo FAIL ok-run& set bad=1) else (echo PASS ok-run)
set "FAILSTEP=test" & set "FAILCODE=3"
call build2.bat >nul
if %errorlevel%==3 (echo PASS fail-run code 3) else (echo FAIL fail-run& set bad=1)
set "FAILSTEP=" & set "FAILCODE="
findstr /c:"end test rc=3" build.log >nul && (echo PASS log) || (echo FAIL log& set bad=1)
findstr /c:"start build" build.log | find /c /v "" | findstr /x "1" >nul && (echo PASS stopped) || (echo FAIL stopped& set bad=1)
exit /b %bad%
~~~

~~~text الناتج
> build2.bat
lint: rc=0
test: rc=0
build: rc=0
all steps ok                                   (exit 0)
> set FAILSTEP=test& set FAILCODE=3& build2.bat
lint: rc=0
test: rc=3
build failed with 3, see build.log             (exit 3)
> find /c /v "" build.log
---------- BUILD.LOG: 15
> test-build.bat
PASS ok-run
PASS fail-run code 3
PASS log
PASS stopped                                   (exit 0)
> (build2.bat من غير || goto :fail)
> test-build.bat
PASS ok-run
FAIL fail-run
PASS log
FAIL stopped                                   (exit 1)
~~~

~~~text build.log بعد التشغيلتين (١٥ سطر)
Wed 12/23/2026  6:57:35 start lint
lint ok
Wed 12/23/2026  6:57:35 end lint rc=0
Wed 12/23/2026  6:57:35 start test
test ok
Wed 12/23/2026  6:57:35 end test rc=0
Wed 12/23/2026  6:57:35 start build
build ok
Wed 12/23/2026  6:57:35 end build rc=0
Wed 12/23/2026  6:57:35 start lint
lint ok
Wed 12/23/2026  6:57:35 end lint rc=0
Wed 12/23/2026  6:57:35 start test
test broke
Wed 12/23/2026  6:57:35 end test rc=3
~~~

- **[[setlocal]] في الأول:** [[LOG]] و [[RC]] مبيفضلوش في النافذة.
- **[[:step]]:** بيكتب start، وبينادي الأداة وناتجها في اللوج، وبياخد الكود على سطر لوحده في [[RC]]، وبيكتب end بالكود، وبيرجّعه بـ [[exit /b %RC%]].
- **[[|| goto :fail]]:** أول خطوة ترجع غير صفر بتقفز لـ [[:fail]]. وفي التشغيلة الفاشلة، build متشغّلتش خالص (اللوج مفيهوش start build تاني).
- **[[exit /b %RC%]] في [[:fail]]:** [[RC]] لسه فيه كود الخطوة اللي فشلت (3)، فاللي نادى السكربت (CI أو سكربت تاني) يعرف السبب من الرقم.
- **اللوج مبيتمسحش:** [[>>]] بس. ١٥ سطر = ٩ للتشغيلة الناجحة + ٦ للفاشلة (lint كاملة و test).
- **[[fakenpm.cmd]]:** [[if /i "%~1"=="%FAILSTEP%"]]، فـ [[FAILSTEP]] الفاضي عمره ما يطابق اسم خطوة.
- **الاختبار بـ ٤ فحوص:** الكود 0، والكود 3 بالظبط ([[if %errorlevel%==3]] على سطر لوحده)، وسطر [[end test rc=3]] في اللوج، و [[start build]] موجود مرة واحدة بس (من التشغيلة الناجحة) = السكربت وقف فعلًا.
- **النسخة البايظة** (من غير [[|| goto :fail]]) كمّلت لـ build وخرجت بـ 0، والاختبار مسك ده في فحصين. والعدّاد اسمه [[bad]] مش [[fail]] (فخ تمرين ٤ في درس build.bat: [[fail]] و [[FAIL]] متغير واحد).` },
        { lvl: 'كبير', t: R`بنك صغير بيفتكر`, what: R`ATM من درس set /p و choice، بس الرصيد بيتقرا من [[bal.txt]] بـ [[set /p BAL=<bal.txt]] أول ما يفتح ويتكتب فيه وهو بيقفل، وكل عملية بتتكتب في [[atm.log]]، وكل مبلغ بيتفحص (صفر وسالب وكلام وأكبر من الرصيد).`, done: R`بملف input فيه إيداع 500 وسحب 2000 وسحب [[abc]] وسحب 300: التشغيلة الأولى قفلت على [[Final balance: 1200]] والتانية على [[1400]]، و [[bal.txt]] فيه [[1400]]، و [[atm.log]] فيه ٤ سطور (عمليتين ناجحتين في كل تشغيلة). ولو مسحت [[bal.txt]] بيبدأ من 1000 تاني من غير error.`, ext: R`زوّد أكتر من حساب (ملف لكل حساب) بـ PIN، وكشف حساب بآخر ٥ عمليات من اللوج.`, sol: R`~~~batch bank.bat
@echo off
setlocal
set "DIR=%~dp0"
set "BAL="
if exist "%DIR%bal.txt" set /p BAL=<"%DIR%bal.txt"
set /a BAL=BAL+0 2>nul
if not exist "%DIR%bal.txt" set BAL=1000
:menu
echo Balance: %BAL%
choice /c DWQ /n /m "D)eposit W)ithdraw Q)uit: "
if errorlevel 3 goto bye
if errorlevel 2 (set "OP=W") else (set "OP=D")
set "AMT="
set /p "AMT=Amount: "
set /a AMT=AMT+0 2>nul
if %AMT% leq 0 (echo invalid amount& goto menu)
if "%OP%"=="D" (
  set /a BAL+=AMT
  >>"%DIR%atm.log" echo %date% %time:~0,8% deposit %AMT%
  goto menu
)
if %AMT% gtr %BAL% (echo insufficient funds& goto menu)
set /a BAL-=AMT
>>"%DIR%atm.log" echo %date% %time:~0,8% withdraw %AMT%
goto menu
:bye
>"%DIR%bal.txt" echo %BAL%
echo Bye. Final balance: %BAL%
~~~

~~~text الناتج (bank-in.txt: d500 و w2000 و wabc و w300 و q)
> bank.bat < bank-in.txt
Balance: 1000
D)eposit W)ithdraw Q)uit: D
Amount: Balance: 1500
D)eposit W)ithdraw Q)uit: W
Amount: insufficient funds
Balance: 1500
D)eposit W)ithdraw Q)uit: W
Amount: invalid amount
Balance: 1500
D)eposit W)ithdraw Q)uit: W
Amount: Balance: 1200
D)eposit W)ithdraw Q)uit: Q
Bye. Final balance: 1200
> bank.bat < bank-in.txt | findstr Final
Bye. Final balance: 1400
> type bal.txt & type atm.log
1400
Wed 12/23/2026  6:45:24 deposit 500
Wed 12/23/2026  6:45:24 withdraw 300
Wed 12/23/2026  6:45:24 deposit 500
Wed 12/23/2026  6:45:24 withdraw 300
> del bal.txt & echo q| bank.bat
Balance: 1000
D)eposit W)ithdraw Q)uit: Q
Bye. Final balance: 1000
~~~

- **[[set /p BAL=<"%DIR%bal.txt"]]:** [[set /p]] بياخد أول سطر من الملف كإجابة. طريقة CMD تقرا ملف من سطر واحد.
- **[[set /a BAL=BAL+0]]:** لو الملف فيه كلام بايظ يبقى صفر بدل ما يوقع السكربت. ولو الملف مش موجود أصلًا، 1000.
- **[[>"%DIR%bal.txt" echo %BAL%]] عند الخروج بس:** التشغيلة التانية بدأت من 1200 وقفلت على 1400.
- **اللوج:** سطر لكل عملية **نجحت** (٢ في كل تشغيلة = ٤). الرفض مش بيتسجّل، ولو عايزه زوّد سطر قبل كل [[goto menu]] في حالات الرفض.
- **[[%~dp0]]:** الملفات جنب السكربت مهما اتشغّل منين.
- **حدود:** لو السكربت اتقفل بالـ X قبل Q، الرصيد الجديد مش هيتحفظ. للأمان، اكتب [[bal.txt]] بعد كل عملية بدل الخروج بس.` },
        { lvl: 'فكرة', t: R`زرار لحاجة بتعملها كل يوم`, what: R`اختار مهمة بتعملها بإيدك كل يوم أو أسبوع على جهازك (تجهيز فولدر مشروع، أرشفة ملفات، تشغيل كذا برنامج بالترتيب) واعملها ملف [[.bat]] بيسأل اللي محتاجه بـ [[set /p]] أو [[choice]]، ويرفض الإدخال الغلط، ويقول عمل إيه.`, done: R`حد مش مبرمج دبل كليك على الملف وخلّص المهمة من غير ما يسألك، وكل إدخال غلط جرّبته طلّع رسالة مفهومة.`, ext: R`زوّد لوج، و [[test-*.bat]] للحالات المهمة، واعمل اختصار بأيقونة على سطح المكتب.`, sol: R`مثال: كل مرة بتبدأ مشروع صغير بتعمل نفس الفولدرات والملفات بإيدك. السكربت ده بيسأل الاسم والنوع ويعملهم.

~~~batch new-project.bat
@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"
:ask
set "NAME="
set /p "NAME=Project name (letters, digits, -): "
if not defined NAME (echo please type a name& goto ask)
for /f "delims=abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-" %%x in ("!NAME!") do (echo only letters, digits and - please& goto ask)
if exist "projects\!NAME!\" (echo projects\!NAME! already exists& goto ask)
choice /c WNQ /n /m "Type: W)eb page  N)ode app  Q)uit: "
if errorlevel 3 (echo nothing created& exit /b 1)
if errorlevel 2 (set "KIND=node") else (set "KIND=web")
mkdir "projects\!NAME!\src" || exit /b 1
if "!KIND!"=="web" (> "projects\!NAME!\src\index.html" echo ^<h1^>!NAME!^</h1^>) else (> "projects\!NAME!\src\index.js" echo console.log('!NAME!'^))
> "projects\!NAME!\README.md" echo # !NAME!
>>"%~dp0new-project.log" echo %date% %time:~0,8% created !NAME! !KIND!
echo created projects\!NAME! (!KIND!):
dir /b /s "projects\!NAME!"
pause
~~~

~~~text الناتج (الإدخال من ملفات عشان التجربة تتكرر)
> new-project.bat < np-in.txt          (سطر فاضي، ثم my site، ثم shop، ثم w)
Project name (letters, digits, -): please type a name
Project name (letters, digits, -): only letters, digits and - please
Project name (letters, digits, -): Type: W)eb page  N)ode app  Q)uit: W
created projects\shop (web):
C:\scratch\u13\projects\shop\README.md
C:\scratch\u13\projects\shop\src
C:\scratch\u13\projects\shop\src\index.html
Press any key to continue . . .
> new-project.bat < np-in2.txt         (shop، ثم api-2، ثم n)
Project name (letters, digits, -): projects\shop already exists
Project name (letters, digits, -): Type: W)eb page  N)ode app  Q)uit: N
created projects\api-2 (node):
...
> new-project.bat < np-in3.txt         (todo، ثم q)
Project name (letters, digits, -): Type: W)eb page  N)ode app  Q)uit: Q
nothing created                        (exit 1)
> type projects\shop\src\index.html & type projects\api-2\src\index.js
<h1>shop</h1>
console.log('api-2')
~~~

- **رفض الإدخال الغلط بالترتيب:** فاضي، ثم حروف مش مسموحة، ثم اسم موجود. كل رفض بيرجع للسؤال برسالة.
- **فحص الحروف:** [[for /f "delims=abc...-"]] بيشيل كل الحروف المسموحة، ولو فضل حاجة (مسافة في [[my site]]) اللوب بيلف ويرفض. نفس فكرة فحص الأرقام في sleep-timer (الوحدة ١١).
- **[[!NAME!]]** في كل مكان، عشان اسم فيه [[&]] أو [[)]] (لو عدّى) ميكسرش سطر.
- **[[^<h1^>]]** و **[[^)]]**: حروف خاصة في سطر [[echo]] جوه بلوك.
- **[[pause]] في الآخر:** للي بيدوس دبل كليك يشوف اتعمل إيه قبل ما النافذة تتقفل.
- **اللوج** [[new-project.log]]: سطر لكل مشروع اتعمل.

(دبل كليك من حد مش مبرمج متجرّبش. اللي اتجرّب هو نفس السيناريو بملفات إدخال.)` },
      ],
      items: [
        {
          cmd: "أول ملف .bat",
          ref: [{ t: "Microsoft Learn: echo", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/echo" }, { t: "Microsoft Learn: rem", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rem" }, { t: "Microsoft Learn: pause", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/pause" }],
          title: "اكتب أول ملف bat وشغّله من الصفر",
          desc: R`ملف الـ bat (أو [[.cmd]]، نفس الحكاية) ملف نصي فيه أوامر CMD ورا بعض، بيتشغّل كلها بدبل كليك أو باسمه. اعمله: [[notepad hello.bat]] من CMD (هيسألك تعمل ملف جديد، Yes)، أو من VS Code. اكتب المثال واحفظ. لو بتحفظ من Notepad بـ Save As، اختار «All Files» عشان ميتحفظش [[hello.bat.txt]]، وشغّل إظهار الامتدادات في Explorer (تاب «الملفات وامتداداتها»).

جوه الملف: [[@echo off]] أول سطر في كل bat تقريبًا، من غيره CMD بيطبع كل أمر قبل ما ينفّذه، و [[@]] بتخفي السطر ده نفسه. [[REM]] أو [[::]] تعليق. [[title]] بيغيّر عنوان النافذة. [[echo]] بيطبع، و [[echo.]] بنقطة لازقة بيطبع سطر فاضي. و [[%USERNAME%]] و [[%date%]] و [[%time%]] متغيرات جاهزة (درس رموز CMD). و [[pause]] بيطبع «Press any key to continue» ويستنى.

التشغيل بطريقتين، والفرق مهم: من CMD مفتوح اكتب [[hello.bat]] أو [[hello]] (CMD بيشغّل من الفولدر الحالي من غير [[.\]] عكس PowerShell)، والنافذة بتفضل بعد ما يخلص فتقرا الناتج. أو بدبل كليك من Explorer: ويندوز بيفتح نافذة جديدة تشغّل الملف وتقفل أول ما يخلص، عشان كده [[pause]] في الآخر بيسيبها مفتوحة لحد ما تدوس زرار. ولو الدبل كليك فتح نافذة واتقفلت قبل ما تقرا حاجة، شغّله من CMD تشوف الـ error.`,
          example: R`@echo off
REM hello.bat: my first batch file
title My first script
echo Hello, %USERNAME%!
echo Today is %date% and the time is %time%
echo.
echo Files here:
dir /b
pause`,
          try: R`احفظه hello.bat وشغّله بدبل كليك. وبعدين امسح سطر [[@echo off]] وشغّله تاني. وبعدين امسح [[pause]] وشغّله بدبل كليك.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** ملف فيه سطرين بس: [[echo hi]] و [[@echo bye]] (من غير [[@echo off]]). شغّله من CMD مفتوح واكتب توقّعك للسطور بالترتيب قبلها.`, done: R`طلع ٤ سطور: سطر فاضي، وبعده الـ prompt والأمر [[C:\lab>echo hi]]، وبعده [[hi]]، وبعده [[bye]] لوحدها. الـ [[@]] خبّت السطر التاني بس، و [[@echo off]] بيخبّي كل اللي بعده.`, sol: R`~~~batch two.bat
echo hi
@echo bye
~~~

~~~text الناتج (من CMD مفتوح في الفولدر)

C:\scratch\u13>echo hi
hi
bye
~~~

- **السطر الفاضي ثم [[C:\scratch\u13>echo hi]]:** الـ echo شغال (مفيش [[@echo off]])، فـ CMD بيطبع كل أمر قبل ما ينفّذه، بالـ prompt بتاعه وقبله سطر فاضي.
- **[[hi]]:** ناتج الأمر.
- **[[bye]] من غير سطر أمر:** الـ [[@]] في أول السطر بيخبّي **السطر ده بس**.
- [[@echo off]] = اقفل الـ echo لكل اللي جاي، و [[@]] قدامها عشان سطر [[echo off]] نفسه ميتطبعش.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** زميلك حفظ الملف من Notepad وبيكتب [[hello.bat]] فيطلعله [[ 'hello.bat' is not recognized as an internal or external command]]. اعرف السبب من غير ما تفتح Explorer.`, done: R`[[dir /b hello*]] طبع [[hello.bat.txt]]: Notepad زوّد [[.txt]]. [[ren hello.bat.txt hello.bat]] حلها، والمرة الجاية Save as type: All Files.`, sol: R`~~~cmd
hello.bat
dir /b hello*
ren hello.bat.txt hello.bat
hello.bat
~~~

~~~text الناتج
'hello.bat' is not recognized as an internal or external command,
operable program or batch file.
hello.bat.txt
hello
~~~

- [[dir /b hello*]] بيطبع الاسم الحقيقي، و Explorer كان مخبّيه لأن «Hide extensions for known file types» شغال: الملف باين [[hello.bat]] وهو [[hello.bat.txt]].
- Notepad بيزوّد [[.txt]] لما «Save as type» تبقى «Text Documents». الحل للمرة الجاية: اختار «All Files»، أو اكتب الاسم بين علامات تنصيص [["hello.bat"]] في خانة الاسم.
- [[ren]] غيّر الاسم، والملف اشتغل.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** في ملف بعد [[@echo off]] اكتب [[echo]] و [[echo.]] و [[echo(]] ورا بعض، وبعدهم [[echo [done]]]. كل واحد طبع إيه؟`, done: R`[[echo]] لوحدها طبعت [[ECHO is off.]] (حالة الـ echo مش سطر فاضي)، و [[echo.]] و [[echo(]] طبعوا سطر فاضي، وبعدها [[[done]]]. فلو عايز سطر فاضي اكتب [[echo.]] أو [[echo(]]، و [[echo(]] أأمن لو بعدها متغير ممكن يبقى فاضي.`, sol: R`~~~batch e3.bat
@echo off
echo
echo.
echo(
echo [done]
~~~

~~~text الناتج
ECHO is off.


[done]
~~~

- [[echo]] لوحدها بتطبع **حالة** الـ echo ([[ECHO is off.]])، مش سطر فاضي.
- [[echo.]] و [[echo(]] طبعوا سطر فاضي.
- **ليه [[echo(]] أأمن:** في فولدر فيه ملف اسمه [[echo]] (من غير امتداد)، [[echo.]] طلّع [['echo.' is not recognized as an internal or external command]] (اتجرّب). و [[echo %VAR%]] لما [[VAR]] فاضي طبع [[ECHO is off.]]، و [[echo(%VAR%]] طبع سطر فاضي.
- السطر الأخير طبع [[done]] بأقواسه المربعة عادي: هي مش حروف خاصة في CMD.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[info.bat]] بيطبع اسمك من [[%USERNAME%]]، والفولدر اللي انت فيه من [[%cd%]]، وعدد الملفات فيه بـ [[dir /b /a-d | find /c /v ""]]، وبعدين [[pause]]. شغّله بدبل كليك ومن CMD.`, done: R`بدبل كليك النافذة فضلت مفتوحة لحد ما دست زرار وكان فيها ٣ سطور بالقيم، ومن CMD نفس السطور والنافذة فضلت بعد [[pause]]. ورقم الملفات طلع نفس اللي [[dir /a-d]] بيقوله في آخر سطر.`, sol: R`~~~batch info.bat
@echo off
echo user: %USERNAME%
echo folder: %cd%
for /f %%n in ('dir /b /a-d ^| find /c /v ""') do echo files: %%n
pause
~~~

~~~text الناتج من CMD (و stdin من nul عشان pause ميستناش)
user: ali
folder: C:\scratch\u13
files: 51
Press any key to continue . . .
> dir /a-d | findstr /c:"File(s)"
              51 File(s)          7,254 bytes
~~~

- [[for /f ... ('dir /b /a-d ^| find /c /v "")]]: [[/a-d]] = ملفات بس من غير فولدرات، و [[find /c /v ""]] بيعدّ السطور، والـ [[^|]] عشان الـ pipe جوه [[for /f]].
- الرقم نفسه اللي [[dir /a-d]] بيقوله في آخر سطر (51)، فالعدّ صح.
- **[[pause]]:** بدبل كليك النافذة بتتقفل أول ما السكربت يخلص، فـ [[pause]] بيخليها مستنية زرار. من CMD مفتوح مش محتاجه، بس مش بيضر.
- بدبل كليك [[%cd%]] بيبقى فولدر السكربت نفسه، ومن CMD بيبقى الفولدر اللي انت فيه. لو السكربت محتاج فولدره دايمًا: [[cd /d "%~dp0"]] في أوله.

(التشغيل بدبل كليك متجرّبش هنا. اتجرّب من CMD بس.)` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** نفس السطور في ملفين، [[lv.bat]] و [[lv.cmd]]: [[@echo off]] و [[cmd /c exit 5]] و [[set x=1]] و [[echo %errorlevel%]]. شغّلهم الاتنين.`, done: R`[[lv.bat]] طبع [[5]] و [[lv.cmd]] طبع [[0]]: في [[.cmd]] أوامر زي [[set]] و [[path]] و [[prompt]] بتصفّر الـ errorlevel لما تنجح، وفي [[.bat]] لأ. ده الفرق الوحيد اللي هتحس بيه، فاختار امتداد واحد في مشروعك ومتخلطش.`, sol: R`~~~batch lv.bat
@echo off
cmd /c exit 5
set x=1
echo %errorlevel%
~~~

~~~text الناتج
> lv.bat
5
> lv.cmd
0
~~~

نفس الأسطر بالظبط. في [[.cmd]]، [[set]] اللي نجح صفّر errorlevel، وفي [[.bat]] ساب الـ 5 زي ما هي. وده بيحصل مع [[set]] و [[path]] و [[prompt]] و [[ftype]] و [[assoc]] و [[dpath]] و [[append]] بس (من وثائق Microsoft). باقي السكربت بيتصرّف زي بعضه. فاختار امتداد واحد في المشروع، ومتعتمدش على errorlevel بعد [[set]] أصلًا: اقرا الكود على السطر اللي بعد الأمر اللي يهمك على طول.` },
          ],
          flag: "script",
          deep: {
            why: "ملف bat أبسط أتمتة في ويندوز: مش محتاج تسطيب، ولا ExecutionPolicy، وأي حد يقدر يشغّله بدبل كليك. ممتاز لأوامر قليلة بتتكرر (افتح المشروع وشغّل السيرفر، اعمل باك أب، شغّل سكربت PowerShell)، وأي مشروع ويندوز قديم هتلاقي فيه ملفات زي دي.",
            how: R`[[.bat]] و [[.cmd]] الاتنين بيتشغّلوا بـ cmd.exe. الفرق الوحيد تقريبًا في تفاصيل errorlevel مع أوامر قليلة، فاستخدم .bat عادي.

الترميز: احفظ الملف ANSI أو UTF-8 من غير BOM. لو فيه عربي، شوف درس [[chcp 65001]]. و «UTF-8 with BOM» ممكن يبوّظ أول سطر: جربتها بـ [[cmd /c]] (زي الدبل كليك) والنافذة على 437 و 720 و 850 و 1252، و [[@echo off]] اتقري بحروف زيادة قبله، فطلع [['@echo' is not recognized]] والأوامر اتطبعت. على 65001 عدّت، وبطرق تشغيل تانية النتيجة اختلفت، فمتعتمدش على ده.

[[@echo off]]: [[echo off]] بيقفل طباعة الأوامر من السطر اللي بعده، و [[@]] قبلها بتخفي السطر ده نفسه. ولو عايز تشوف كل أمر وهو بيتنفذ وانت بتدوّر على غلطة، اكتب [[echo on]] أو امسح السطر مؤقتًا، ده المقابل لـ [[bash -x]].

[[REM]] أمر بيتنفذ ومش بيعمل حاجة. [[::]] شكلها تعليق بس هي label مبيتنداش، شغالة في أي مكان بره الأقواس، وجوه بلوك [[( )]] ممكن تعمل مشاكل، فاستخدم REM هناك.

التشغيل:
من CMD: [[hello.bat]] أو [[hello]] أو بالمسار الكامل. CMD بيدوّر في الفولدر الحالي الأول وبعدين الـ PATH.
دبل كليك: ويندوز بيشغّل [[cmd /c hello.bat]]، والـ [[/c]] معناها «نفّذ واقفل». والفولدر الحالي ساعتها هو فولدر الملف، بس من اختصار أو Task Scheduler ممكن يبقى حاجة تانية، والحل [[cd /d "%~dp0"]] (درس %~dp0).
من PowerShell: [[.\hello.bat]]، و PowerShell بيشغّله بـ cmd.
وعشان النافذة تفضل مفتوحة من غير pause: [[cmd /k hello.bat]].

[[pause]] لو عايز رسالة بتاعتك: [[echo Done. Press any key... & pause >nul]].`,
            when: "أوامر قليلة بتكررها، أو زرار لحد مش بيستخدم الترمنال، أو launcher لسكربت PowerShell (درس batch ولا PowerShell؟).",
            mistakes: R`الملف يتحفظ [[hello.bat.txt]] فيتفتح في Notepad بدل ما يشتغل. أو تسمّي الملف باسم أمر موجود زي [[ping.bat]] أو [[git.bat]] في نفس الفولدر، فلما السكربت يكتب [[ping]] يشغّل نفسه بدل الأمر الحقيقي ويلف للأبد. أو تنسى [[pause]] فالدبل كليك يقفل قبل ما تقرا. أو تحط pause في سكربت هيتشغّل من Task Scheduler فيفضل مستني للأبد.`
          },
          teach: R`## الفكرة

ملف [[.bat]] مجرد ملف نصي فيه أوامر CMD، كل أمر في سطر. لما تشغّله، [[cmd.exe]] بيقرا السطر الأول وينفّذه، وبعدين اللي بعده، لحد آخر الملف. يعني نفس الأوامر اللي بتكتبها بإيدك، بس محفوظة. جربت الملف ده على ويندوز 11 من CMD، في فولدر تجربة هكتب اسمه [[C:\lab]] عشان المسار الحقيقي طويل.

---

## ١. [[@echo off]]: اسكت عن الأوامر نفسها

افتراضيًا CMD وهو بيشغّل ملف bat بيطبع كل أمر قبل ما ينفّذه، بالـ prompt بتاعه. ده اللي طلع لما مسحت السطر ده:

~~~text الناتج من غير @echo off (أول سطرين، اتشغّل فعلًا)
C:\lab>REM hello.bat: my first batch file

C:\lab>title My first script
~~~

- [[echo off]]: قفل «طباعة الأوامر» من السطر اللي بعده.
- [[@]] قبل أي سطر: متطبعش السطر ده بالذات. من غيرها كان [[echo off]] نفسه هيتطبع مرة قبل ما يشتغل.

فالسطر ده أول سطر في كل ملف bat تقريبًا.

---

## ٢. [[REM]]: تعليق

~~~cmd
REM hello.bat: my first batch file
~~~

[[REM]] من remark، يعني ملاحظة. CMD بيعدّي عليها ومش بيعمل حاجة. وفيه شكل تاني [[::]] هتشوفه كتير، بس جوه الأقواس [[( )]] بيعمل مشاكل، فـ [[REM]] أضمن.

---

## ٣. [[title]]: عنوان النافذة

~~~cmd
title My first script
~~~

بيغيّر الكلام اللي فوق في شريط النافذة لـ [[My first script]]. مش بيطبع حاجة.

---

## ٤. [[echo]] والمتغيرات الجاهزة

~~~cmd
echo Hello, %USERNAME%!
echo Today is %date% and the time is %time%
~~~

[[echo]] بيطبع الكلام اللي بعده زي ما هو. والكلمة اللي بين علامتين [[%]] اسمها **متغير**: CMD بيشيلها ويحط مكانها قيمتها قبل ما ينفّذ السطر.

| المتغير | فيه إيه |
|---|---|
| [[%USERNAME%]] | اسم اليوزر اللي داخل |
| [[%date%]] | تاريخ النهارده، بالشكل المظبوط في إعدادات ويندوز |
| [[%time%]] | الوقت دلوقتي، لحد جزء من مية من الثانية |

~~~text الناتج (اتشغّل فعلًا)
Hello, ali!
Today is Wed 12/23/2026 and the time is 11:26:00.74
~~~

شكل التاريخ ده (يوم، وبعدين شهر/يوم/سنة) لأن ويندوز هنا إعداداته أمريكاني. على جهاز إعداداته مختلفة هيطلع شكل تاني.

---

## ٥. [[echo.]]: سطر فاضي

~~~cmd
echo.
~~~

النقطة لازقة في [[echo]] من غير مسافة. ليه مش [[echo]] لوحدها؟ جربتها:

~~~text الناتج: echo لوحدها (اتشغّل فعلًا)
ECHO is off.
~~~

[[echo]] من غير كلام بيقولك حالة طباعة الأوامر (on ولا off). عشان كده للسطر الفاضي [[echo.]].

---

## ٦. [[dir /b]]: أسامي الملفات

~~~cmd
echo Files here:
dir /b
~~~

[[dir]] بيعرض محتوى الفولدر الحالي، و [[/b]] (من bare) يعني أسامي بس من غير تاريخ وحجم:

~~~text الناتج (اتشغّل فعلًا)
Files here:
hello.bat
notes.txt
~~~

الفولدر الحالي هنا هو المكان اللي شغّلت منه الملف، مش بالضرورة فولدر الملف.

---

## ٧. [[pause]]: استنى زرار

~~~cmd
pause
~~~

~~~text الناتج (اتشغّل فعلًا)
Press any key to continue . . .
~~~

ليه مهم؟ لما تدوس دبل كليك على الملف، ويندوز بيفتح نافذة جديدة بـ [[cmd /c hello.bat]]، و [[/c]] معناها «نفّذ واقفل». فمن غير [[pause]] النافذة بتختفي قبل ما تقرا حاجة. أما لو شغّلته من CMD مفتوح ([[hello.bat]] أو [[hello]] بس)، النافذة دي بتاعتك وبتفضل.

---

## الخلاصة

| السطر | بيعمل إيه |
|---|---|
| [[@echo off]] | متطبعش الأوامر وهي بتتنفذ |
| [[REM ...]] | تعليق: CMD بيعدّي عليه ومش بينفّذ حاجة |
| [[title ...]] | يغيّر الكلام اللي في شريط عنوان النافذة |
| [[echo ...]] | اطبع، والمتغيرات [[%X%]] بتتبدل بقيمتها |
| [[echo.]] | سطر فاضي، والنقطة لازقة في [[echo]] من غير مسافة |
| [[dir /b]] | أسامي الملفات في الفولدر الحالي |
| [[pause]] | استنى زرار عشان الدبل كليك ميقفلش النافذة |

واحفظ الملف بامتداد [[.bat]] بجد، مش [[hello.bat.txt]].`,
          lines: [
            "[[echo off]] بيقفل طباعة كل أمر قبل ما يتنفّذ، فالشاشة يظهر عليها الناتج بس. و [[@]] في أول السطر بتخفي السطر ده نفسه، من غيرها هتشوف [[C:\\lab>echo off]] مطبوع مرة في الأول.",
            "بيغيّر الكلام اللي في شريط عنوان النافذة لـ [[My first script]]، ومش بيطبع حاجة. مفيد لما يكون عندك كذا نافذة CMD مفتوحة وعايز تعرف أنهي واحدة اللي شغّالة السكربت ده.",
            "[[echo]] بيطبع الكلام اللي بعده زي ما هو. و [[%USERNAME%]] متغير جاهز في ويندوز، و CMD بيشيله ويحط مكانه اسم اليوزر قبل ما ينفّذ السطر، فبيطبع مثلًا [[Hello, ali!]].",
            "نفس الفكرة بمتغيرين جاهزين: [[%date%]] تاريخ النهارده و [[%time%]] الوقت لحد جزء من مية من الثانية. شكلهم بييجي من إعدادات اللغة والمنطقة في ويندوز، فعلى جهاز تاني ممكن يطلع [[10/06/2026]] أو [[06.10.2026]]، فمتعتمدش على شكلهم في سكربت بيتشغّل على أجهزة مختلفة.",
            "[[echo.]] بنقطة لازقة من غير مسافة بيطبع سطر فاضي يفصل بين الكلام. لو كتبت [[echo]] لوحدها مش هتطبع سطر فاضي، هتطبع [[ECHO is off.]] لأنها بتقولك حالة طباعة الأوامر.",
            "بيطبع عنوان قبل لستة الملفات، عشان اللي بيقرا الشاشة يعرف الأسامي اللي تحت دي إيه.",
            "[[dir]] بيعرض محتوى الفولدر الحالي، و [[/b]] (bare) بيخليه يطبع الأسامي بس من غير التاريخ والحجم وسطور الملخص. الفولدر الحالي هو المكان اللي شغّلت منه السكربت، مش بالضرورة الفولدر اللي الملف فيه.",
            "بيطبع [[Press any key to continue . . .]] ويستنى أي زرار. لازم في الدبل كليك: ويندوز بيشغّل الملف بـ [[cmd /c]] اللي بيقفل النافذة أول ما السكربت يخلص، فمن غير [[pause]] هتختفي قبل ما تقرا. ومتحطوش في سكربت هيشتغل من Task Scheduler لأنه هيفضل مستني للأبد."
          ],
          sol: R`بدبل كليك: نافذة سودا عنوانها [[My first script]]، فيها [[Hello, ali!]] وسطر التاريخ والوقت (زي [[Today is Thu 10/01/2026 and the time is 16:45:12.34]]، والشكل بيختلف حسب إعدادات اللغة)، وسطر فاضي، و [[Files here:]] وتحتها الأسامي، وفي الآخر [[Press any key to continue . . .]].

من غير [[@echo off]]: هتشوف كل أمر مطبوع قبل ناتجه بالـ prompt بتاعه، والمتغيرات متبدّلة فيه بالفعل، زي [[C:\lab>echo Hello, ali!]] وتحته [[Hello, ali!]]، وحتى سطر الـ REM بيتطبع، والشاشة تبقى زحمة. ومن غير [[pause]]: النافذة بتفتح وتقفل في أقل من ثانية. جربت الملف على ويندوز 11 من CMD والسطور طلعت كده (التاريخ عندي [[Fri 10/02/2026]])، أما الدبل كليك فسلوكه من توثيق ويندوز.`
        },
        {
          cmd: "set و %1",
          ref: [{ t: "Microsoft Learn: set", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/set_1" }, { t: "Microsoft Learn: call", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/call" }],
          title: "المتغيرات والـ arguments",
          desc: R`[[set NAME=value]] بيعمل متغير، ومن غير مسافات حوالين [[=]]: [[set NAME = value]] بيعمل متغير اسمه [["NAME "]] بمسافة. وبتقرا القيمة بـ [[%NAME%]]. و [[%1]] أول كلمة اتكتبت بعد اسم السكربت، و [[%2]] التانية، لحد [[%9]]، و [[%*]] كلهم، و [[%0]] السكربت نفسه.

في المثال: [[set "NAME=%~1"]] بياخد أول argument من غير علامات التنصيص، وعلامات التنصيص حوالين [[NAME=...]] كلها عشان مفيش مسافة مستخبية في آخر السطر تدخل في القيمة. و [[if "%NAME%"==""]] بيسأل «المتغير فاضي؟» (علامات التنصيص من الناحيتين عشان المقارنة متبوظش لو فاضي فعلًا)، ولو فاضي [[set /p]] بيسأل المستخدم يكتبه (درس set /p و choice). و [[set /a]] للحسابات (درس set /a). و [[%~dp0]] فولدر السكربت نفسه، عشان السكربت يلاقي ملفاته مهما اتشغّل منين (درس %~dp0 و %~nx1).

خلي بالك: المتغيرات اللي السكربت بيعملها بتفضل في نافذة CMD بعد ما يخلص، و [[setlocal]] في أوله بيمنع ده (درس setlocal / endlocal). والـ argument اللي فيه مسافات بيتكتب بين علامات تنصيص ([[test.bat "my app"]]) وبيوصل [[%1]] بعلاماته، و [[%~1]] من غيرها.`,
          example: R`@echo off
set "NAME=%~1"
if "%NAME%"=="" set /p "NAME=Project name: "
set /a COUNT=5*2
echo Name: %NAME%, count: %COUNT%
echo Script folder: %~dp0`,
          try: "احفظه وشغّله مرة بـ argument ومرة من غيره.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[args.bat]] فيه [[echo 1=[%1] 2=[%2] ~2=[%~2] 3=[%3] all=[%*]]]. شغّله بـ [[args.bat a "b c" d]] واكتب الناتج قبلها.`, done: R`[[1=[a] 2=["b c"] ~2=[b c] 3=[d] all=[a "b c" d]]]: التنصيص بيخلي [["b c"]] argument واحد، و [[%2]] بيجيبه بالتنصيص و [[%~2]] من غيره، و [[%*]] كل الكلام زي ما اتكتب.`, sol: R`~~~batch args.bat
@echo off
echo 1=[%1] 2=[%2] ~2=[%~2] 3=[%3] all=[%*]
echo 10=[%10]
~~~

~~~text الناتج: args.bat a "b c" d
1=[a] 2=["b c"] ~2=[b c] 3=[d] all=[a "b c" d]
10=[a0]
~~~

- التنصيص خلّى [["b c"]] argument واحد.
- [[%2]] جابه بالتنصيص، و [[%~2]] (التيلدا) شالت التنصيص.
- [[%*]] كل الـ arguments زي ما اتكتبت بتنصيصها.
- الأقواس المربعة حوالين كل قيمة بتبيّن المسافات والقيمة الفاضية.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** نفس الملف زوّد فيه [[echo 10=[%10]]] وشغّله بـ ١٠ arguments: [[a b c d e f g h i j]]. هيطبع [[j]]؟`, done: R`طبع [[10=[a0]]]: CMD بيقرا [[%1]] وبعدها [[0]] حرف عادي. مفيش [[%10]]، والـ argument العاشر توصله بـ [[shift]].`, sol: R`~~~text الناتج: args.bat a b c d e f g h i j
1=[a] 2=[b] ~2=[b] 3=[c] all=[a b c d e f g h i j]
10=[a0]
~~~

[[%10]] = [[%1]] وبعدها حرف [[0]]. CMD فيه [[%0]] لـ [[%9]] بس. للعاشر:

~~~batch
shift
echo 10th=[%9]
~~~

بعد [[shift]] كل argument بيرجع خانة: اللي كان [[%10]] بقى [[%9]]. أو [[for %%a in (%*)]] بتلف على كلهم مهما كانوا كتير.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[mode.bat]] فيه [[if %1==dev echo dev mode]] وبعده [[echo after]]. شغّله من غير arguments، وبعدين صلّحه.`, done: R`من غير argument طبع [[echo was unexpected at this time.]] والسكربت وقف ومطبعش [[after]] (كود 255)، لأن السطر بقى [[if ==dev echo ...]]. بعد [[if "%~1"=="dev"]] طبع [[after]] بس، ومع [[dev]] طبع الاتنين.`, sol: R`~~~batch mode.bat
@echo off
if %1==dev echo dev mode
echo after
~~~

~~~text الناتج
> mode.bat
echo was unexpected at this time.
(exit 255)
> mode.bat dev
dev mode
after
~~~

من غير argument، [[%1]] بقى فاضي والسطر بقى [[if ==dev echo dev mode]]. الـ [[if]] شاف [[==dev]] كأنه أول قيمة، ولقى [[echo]] مكان علامة المقارنة، فوقف السكربت **كله** بكود 255 و [[after]] متطبعتش.

~~~batch mode2.bat
@echo off
if "%~1"=="dev" echo dev mode
echo after
~~~

~~~text الناتج
> mode2.bat
after
> mode2.bat dev
dev mode
after
~~~

[[if "%~1"=="dev"]]: من غير argument السطر بقى [[if ""=="dev"]]، مقارنة سليمة بين نصين. و [[~]] عشان لو اليوزر كتب [["dev"]] بتنصيص ميبقاش [[""dev""]].` },
            { lvl: 'تطبيق', t: R`**ابني:** [[greet.bat]]: لو مفيش اسم يطبع [[usage: greet NAME]] على stderr ([[1>&2]]) ويخرج بـ [[exit /b 1]]، ولو فيه يطبع [[Hello, الاسم!]] من غير علامات التنصيص.`, done: R`[[greet.bat Sara]] طبع [[Hello, Sara!]]، و [[greet.bat "Ali Hassan"]] طبع [[Hello, Ali Hassan!]]، و [[greet.bat 2>nul]] مطبعش حاجة و [[%errorlevel%]] بقى [[1]].`, sol: R`~~~batch greet.bat
@echo off
if "%~1"=="" (echo usage: greet NAME 1>&2& exit /b 1)
echo Hello, %~1!
~~~

~~~text الناتج
> greet.bat Sara
Hello, Sara!
> greet.bat "Ali Hassan"
Hello, Ali Hassan!
> greet.bat
usage: greet NAME            (exit 1)
> greet.bat 2>nul
                             (مفيش ناتج، exit 1)
~~~

- [[1>&2]] بيبعت رسالة الاستخدام على stderr، فـ [[2>nul]] خبّاها. ده الصح: الناتج الطبيعي على stdout والأخطاء على stderr، عشان اللي بيعمل [[greet.bat > out.txt]] ميلاقيش رسالة خطأ جوه الملف.
- [[%~1]] في [[Hello, %~1!]] شال التنصيص من [["Ali Hassan"]].
- **[[!]] في آخر السطر:** اتطبعت عادي لأن delayed expansion مقفول. لو السكربت فيه [[setlocal enabledelayedexpansion]]، الـ [[!]] هتختفي (درس %errorlevel% و !errorlevel!).` },
            { lvl: 'تحدي', t: R`**مسألة:** [[count.bat]] بيعدّ الـ arguments بـ loop فيها [[if "%~1"==""]] و [[shift]] و [[goto]]، والـ argument اللي فيه مسافة يتعدّ واحد.`, done: R`[[count.bat a b "c d" e]] طبع [[args=4]]، ومن غير arguments [[args=0]].`, sol: R`~~~batch count.bat
@echo off
set n=0
:loop
if "%~1"=="" goto done
set /a n+=1
shift
goto loop
:done
echo args=%n%
~~~

~~~text الناتج
> count.bat a b "c d" e
args=4
> count.bat
args=0
~~~

- [[if "%~1"==""]]: خلصت الـ arguments؟ اخرج من اللوب.
- [[shift]] بيزحزح: [[%2]] يبقى [[%1]]، وهكذا، فكل لفة بتشوف الـ argument اللي بعده في [[%1]].
- [["c d"]] اتعدّ واحد لأن CMD قسّمه كده من الأول.
- **حدود:** argument فاضي في النص ([[count.bat a "" b]]) هيوقف اللوب عنده ويطبع [[args=1]]، لأن الفحص مش بيفرّق بين «خلصوا» و «فاضي».` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[test-greet.bat]] بيشغّل [[greet.bat]] ٣ مرات (اسم عادي، اسم بمسافة، من غير اسم) ويفحص الناتج بـ [[| find "Hello, Sara!" >nul]] والكود بـ [[if errorlevel 1]]، ويطبع [[PASS]] أو [[FAIL]] لكل حالة ويخرج بـ ١ لو فيه أي FAIL.`, done: R`طبع [[PASS name]] و [[PASS spaces]] و [[PASS no-arg]] وخرج بـ [[0]]. ولما بوّظت [[greet.bat]] (شلت الـ [[~]] من [[%~1]]) حالة [[spaces]] بقت [[FAIL]] والكود [[1]].`, sol: R`~~~batch test-greet.bat
@echo off
setlocal
set fail=0
call greet.bat Sara | find "Hello, Sara!" >nul && (echo PASS name) || (echo FAIL name& set fail=1)
call greet.bat "Ali Hassan" | find "Hello, Ali Hassan!" >nul && (echo PASS spaces) || (echo FAIL spaces& set fail=1)
call greet.bat 2>nul
if errorlevel 1 (echo PASS no-arg) else (echo FAIL no-arg& set fail=1)
exit /b %fail%
~~~

~~~text الناتج
> test-greet.bat
PASS name
PASS spaces
PASS no-arg
(exit 0)
> (greet.bat اتبوّظ: %1 مكان %~1)
> test-greet.bat
PASS name
FAIL spaces
PASS no-arg
(exit 1)
~~~

- **[[call greet.bat ... | find "..." >nul]]:** [[find]] بيرجّع 0 لو لقى الجملة، فـ [[&&]] و [[||]] بيطبعوا PASS أو FAIL.
- **حالة no-arg:** مفيش ناتج على stdout، فبنفحص الكود: [[if errorlevel 1]] = خرج بـ 1 = صح.
- **النسخة البايظة** طبعت [[Hello, "Ali Hassan"!]] بالتنصيص، فـ [[find "Hello, Ali Hassan!"]] ملقاش وطلع FAIL والكود 1. حالة [[Sara]] عدّت لأن مفيش تنصيص أصلًا. عشان كده الاختبار فيه حالة بمسافة: هي اللي بتكشف غلطة [[~]].` },
          ],
          flag: "script",
          deep: {
            why: R`سكربت من غير متغيرات و arguments بيعمل حاجة واحدة بس على فولدر واحد. بالـ arguments نفس الملف يشتغل على أي مشروع: [[build.bat staging]] و [[build.bat prod]]. وده أول حاجة بتخلي ملف bat أداة مش مجرد قايمة أوامر.`,
            how: R`[[%1]] أول argument، [[%2]] التاني، لحد [[%9]]، و [[%*]] كلهم في سطر واحد. CMD بيبدّل الكلام ده بقيمته قبل ما ينفّذ السطر، زي ما بيعمل مع [[%NAME%]]. [[%~dp0]] مسار الفولدر اللي السكربت فيه (مفيد جدًا). [[%~nx0]] اسم السكربت بامتداده زي [[test.bat]].

[[set /p VAR=Enter value: ]] بيستنى input من المستخدم. ولو داس Enter من غير ما يكتب، VAR بيفضل على قيمته القديمة، مش بيتمسح.

[[set /a RESULT=%NUM1% + %NUM2%]] حسابات رقمية بأرقام صحيحة بس، والمسافات حوالين [[=]] مسموحة هنا عكس [[set]] العادي.

[[if defined VAR]] بيشيك لو المتغير معرّف (مش فاضي)، واسم المتغير بيتكتب من غير [[%]]. و [[set "VAR="]] بيمسح المتغير خالص، فـ [[if defined]] بعدها بيقول لأ.`,
            when: R`أي سكربت batch عايزه يشتغل على أكتر من حاجة من غير ما تعدّله: اسم مشروع أو بيئة ([[dev]] / [[prod]]) أو مسار فولدر بيتبعت كـ argument. واسأل بـ [[set /p]] لما الـ argument ناقص بدل ما السكربت يقع، واستخدم [[%~dp0]] لما السكربت محتاج ملفات جنبه.`,
            mistakes: R`نسيان [[%]] من الطرفين في الاستخدام: [[set VAR=value]] صح، [[echo VAR]] بيطبع النص «VAR» مش القيمة. لازم [[echo %VAR%]]. أو [[set NAME=%1]] بدل [[set "NAME=%~1"]]: أول ما حد يبعت argument فيه مسافة بين علامات تنصيص، علامات التنصيص بتتكرر في [[if "%NAME%"==""]] والسكربت يقع.`
          },
          teach: R`## الفكرة

السكربت ده بياخد اسم مشروع من الكلمة اللي بتكتبها بعد اسمه، ولو مكتبتش حاجة بيسألك. وبيحسب رقم، ويطبع الاتنين، ويطبع فولدر السكربت نفسه. جربته على ويندوز 11 من CMD، والسكربت محفوظ [[test.bat]] في فولدر فيه مسافة.

---

## ١. يعني إيه argument؟

لما تكتب:

~~~cmd
test.bat myapp
~~~

[[myapp]] اسمها **argument**: كلمة بتبعتها للسكربت. جوه السكربت بتلاقيها في [[%1]]. والتانية في [[%2]]، لحد [[%9]]. و [[%*]] كلهم مع بعض، و [[%0]] اسم السكربت نفسه.

---

## ٢. [[set "NAME=%~1"]]

ده أهم سطر، نفكّه حتة حتة:

### [[set NAME=...]]

[[set]] بيعمل متغير اسمه [[NAME]] وبيحط فيه القيمة اللي بعد [[=]]. ومن غير مسافات حوالين [[=]]، لأن المسافة بتبقى جزء من الاسم. جربت [[set NAME = x]]:

~~~text الناتج: set NAME
NAME = x
~~~

المتغير اللي اتعمل اسمه [["NAME "]] (بمسافة في الآخر) وقيمته [[" x"]]، و [[%NAME%]] فضل فاضي.

### [[%~1]]

[[%1]] أول argument زي ما اتكتب بالظبط. لو كتبت [[test.bat "my app"]] عشان الاسم فيه مسافة، [[%1]] هيبقى [["my app"]] **بعلامات التنصيص**. الـ [[~]] بتشيلها، فـ [[%~1]] = [[my app]].

### علامات التنصيص حوالين [[NAME=...]]

[[set "NAME=%~1"]] معناها: القيمة لحد علامة التنصيص الأخيرة بس. لو فيه مسافة مستخبية في آخر السطر (بتحصل لما تنسخ كود) مش هتدخل في القيمة.

---

## ٣. [[if "%NAME%"==""]]: المتغير فاضي؟

~~~cmd
if "%NAME%"=="" set /p "NAME=Project name: "
~~~

- [[%NAME%]] بتتبدل بقيمة المتغير، و [[==]] مقارنة نصين.
- علامات التنصيص من الناحيتين ليه؟ لو NAME فاضي، من غيرها السطر كان هيبقى [[if ==]] وده error. معاها بيبقى [[if ""==""]] وده صح.
- لو فاضي، [[set /p]] بيطبع [[Project name: ]] ويستنى المستخدم يكتب ويدوس Enter، واللي اتكتب يتحط في NAME (درس set /p و choice).

---

## ٤. [[set /a COUNT=5*2]]

[[/a]] من arithmetic: احسب. من غيرها [[set X=5+5]] بيحط النص [[5+5]] زي ما هو. جربتها وطبعت [[5+5]]. مع [[/a]] COUNT = [[10]].

---

## ٥. الطباعة و [[%~dp0]]

~~~cmd
echo Name: %NAME%, count: %COUNT%
echo Script folder: %~dp0
~~~

[[%0]] هو السكربت، و [[~dp]] معناها «هات منه الـ **d**rive والـ **p**ath»، يعني الفولدر اللي السكربت فيه، وبيخلص بـ [[\]]. (التفاصيل في درس %~dp0 و %~nx1.)

---

## ٦. التشغيل والناتج

~~~text الناتج: test.bat myapp (اتشغّل فعلًا)
Name: myapp, count: 10
Script folder: C:\lab\t02 dir\
~~~

~~~text الناتج: test.bat "my app" (اتشغّل فعلًا)
Name: my app, count: 10
Script folder: C:\lab\t02 dir\
~~~

ومن غير argument، بعت للسكربت كلمة Sara من الـ input:

~~~text الناتج: test.bat (وكتبت Sara، اتشغّل فعلًا)
Project name: Name: Sara, count: 10
~~~

[[Project name: ]] السؤال، والكتابة بتتطبع جنبه في الشاشة الحقيقية. ولو دست Enter بس: [[Name: , count: 10]].

---

## الخلاصة

| الكتابة | معناها |
|---|---|
| [[%1]] .. [[%9]] | الـ arguments بالترتيب |
| [[%~1]] | الأول من غير علامات التنصيص |
| [[%*]] | كل الـ arguments مع بعض في سطر واحد، زي ما اتكتبت |
| [[set "X=value"]] | متغير، ومن غير مسافات حوالين [[=]] |
| [[%X%]] | قيمة المتغير، بتتحط مكانه قبل ما السطر يتنفّذ |
| [[set /a]] | حساب بأرقام صحيحة بدل ما يخزن الكلام كنص |
| [[%~dp0]] | الفولدر اللي ملف السكربت محفوظ فيه، وبيخلص بـ [[\]] |`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[%1]] أول كلمة اتكتبت بعد اسم السكربت، و [[~]] بتشيل علامات التنصيص اللي حواليها لو موجودة، فـ [[test.bat \"my app\"]] يدّي [[my app]]. والتنصيص حوالين [[NAME=...]] كلها بيمنع أي مسافة مستخبية في آخر السطر إنها تدخل في القيمة. ولو مفيش argument، NAME بيتمسح خالص.",
            "علامات التنصيص من الناحيتين بتخلي المقارنة [[\"\"==\"\"]] لو NAME فاضي، من غيرها السطر يبقى [[if ==]] ويقع بـ syntax error. لو فاضي، [[set /p]] بيطبع السؤال ويستنى اليوزر يكتب ويدوس Enter، والتنصيص حوالين [[NAME=Project name: ]] بيحافظ على المسافة اللي بعد [[:]] عشان الكتابة متلزقش في السؤال.",
            "[[/a]] (arithmetic) بيخلي [[set]] يحسب: COUNT بقت [[10]]. من غير [[/a]] كان هيخزن النص [[5*2]] زي ما هو. وجوه ملف bat الـ [[set /a]] مش بيطبع الناتج، على عكس لما تكتبه في الـ prompt بإيدك فبيطبع الرقم.",
            "بيطبع المتغيرين: [[%NAME%]] و [[%COUNT%]] بيتبدّلوا بقيمتهم قبل ما [[echo]] يشتغل، فيطلع [[Name: myapp, count: 10]]. لو NAME فاضي هيطلع [[Name: , count: 10]].",
            "[[%0]] هو السكربت نفسه، و [[~dp]] بتاخد منه الـ drive والـ path بس، يعني الفولدر اللي الملف محفوظ فيه وبيخلص بـ [[\\]]. بيفضل نفس الفولدر حتى لو شغّلت السكربت من مكان تاني، عشان كده بيستخدموه يلاقوا ملفات جنب السكربت."
          ],
          sol: R`احفظه [[test.bat]]. [[test.bat myapp]] يطبع [[Name: myapp, count: 10]] و [[Script folder: C:\Users\ali\lab\]] (بـ backslash في الآخر). من غير argument هيوقف ويسألك [[Project name:]] وياخد اللي تكتبه. شغّله من فولدر تاني بالمسار الكامل وهتلاقي Script folder لسه فولدر السكربت، وده الغرض من [[%~dp0]].

و [[test.bat "my app"]] بيطبع [[Name: my app, count: 10]]. لو السطر التاني كان [[set NAME=%1]]، نفس الأمر بيقع بـ [[app""=="" was unexpected at this time.]]، لأن [[%1]] بييجي بعلامات التنصيص، فالـ if بتبقى [[if ""my app""==""]].

لو دوست Enter من غير ما تكتب اسم، [[NAME]] هيفضل فاضي و الناتج [[Name: , count: 10]]. ولو كتبت [[set /a COUNT = 5*2]] بمسافات بتشتغل عادي لأن [[/a]] بيتجاهلها، بس [[set NAME = x]] بيعمل متغير اسمه [["NAME "]] و [[%NAME%]] بيفضل فاضي. جربت كل ده على ويندوز 11، من فولدر فيه مسافات ومن فولدر تاني بالمسار الكامل.`
        },
        {
          cmd: "set /a",
          ref: [{ t: "Microsoft Learn: set", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/set_1" }],
          title: "حسابات بالأرقام في batch",
          desc: R`[[set /a]] (الـ a من arithmetic) بيحسب ويحط الناتج في متغير: [[set /a TOTAL=10+5*2]] بيطلع 20، والضرب قبل الجمع زي الرياضيات العادية. من غير [[/a]] كان [[TOTAL]] هيبقى النص [["10+5*2"]] زي ما هو.

العمليات: [[+]] و [[-]] و [[*]] و [[/]] (قسمة صحيحة: 21/2 بتطلع 10، الكسر بيتشال)، و [[%]] باقي القسمة، بس جوه ملف bat لازم تتكتب [[%%]] (رموز CMD). و [[+=]] و [[-=]] بيعدّلوا على القيمة. وجوه [[set /a]] بالذات تقدر تكتب اسم المتغير من غير [[%]]: [[set /a HALF=TOTAL/2]].

الرموز زي [[&]] (AND على مستوى البتات) و [[|]] و [[<<]] لازم الحسبة كلها تبقى بين علامات تنصيص [[set /a "FLAGS=6 & 3"]]، وإلا CMD هيفهمها ربط أوامر. وتحذيرين: الأرقام صحيحة بس 32 بت (من غير كسور، وأكبر رقم 2147483647 وبعده بيلف لسالب)، والرقم اللي بيبدأ بصفر بيتقري octal: [[010]] بقت 8، و [[08]] بتطلع error. ودي بتظهر لما تقطّع تاريخ أو وقت فيه صفر في الأول.`,
          example: R`@echo off
set /a TOTAL=10+5*2
echo %TOTAL%
set /a TOTAL+=1
set /a HALF=TOTAL/2
set /a LEFT=TOTAL %% 4
echo total=%TOTAL% half=%HALF% left=%LEFT%
set /a "FLAGS=6 & 3"
echo %FLAGS%
set /a N=010
echo %N%
set /a N=08`,
          try: R`اعمل bat بيحسب كام دقيقة في عدد أيام بتكتبه كـ argument ([[%1]])، ويطبع ناتج قسمة 7 على 2 وباقيها.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اكتب ناتج كل واحد قبل ما تشغّله في ملف: [[set /a x=7/2*2]] و [[set /a x=-7/2]] و [[set /a x=-7%%3]] و [[set /a x=0xFF]] و [[set /a y=abc+1]] (و [[abc]] مش متغير).`, done: R`[[6]] (القسمة صحيحة فـ 7/2 = 3 الأول)، و [[-3]] (بيقرّب ناحية الصفر)، و [[-1]] (الباقي بياخد إشارة الأول)، و [[255]]، و [[1]] (المتغير المش موجود في [[set /a]] = صفر من غير error).`, sol: R`~~~batch math.bat
@echo off
set /a x=7/2*2
echo 7/2*2 = %x%
set /a x=-7/2
echo -7/2 = %x%
set /a x=-7%%3
echo -7%%3 = %x%
set /a x=0xFF
echo 0xFF = %x%
set /a y=abc+1
echo abc+1 = %y%
~~~

~~~text الناتج
7/2*2 = 6
-7/2 = -3
-7%3 = -1
0xFF = 255
abc+1 = 1
~~~

- **[[6]]:** القسمة صحيحة ومن الشمال لليمين: [[7/2]] = 3 (الكسر بيتشال) ثم [[*2]] = 6.
- **[[-3]]:** القسمة بتقرّب ناحية الصفر، مش لتحت (رياضيًا -3.5 تحت = -4).
- **[[-1]]:** الباقي بياخد إشارة الرقم الأول. و [[%%]] في الملف = علامة الباقي ([[%]] واحدة على سطر الأوامر)، لأن [[%]] لوحدها في الـ batch بداية متغير.
- **[[255]]:** [[0x]] = hex. (وخلي بالك: [[0]] لوحده في الأول = octal، فـ [[010]] = 8.)
- **[[1]]:** [[abc]] متغير مش موجود، و [[set /a]] بيعتبره صفر **من غير خطأ**. غلطة إملائية في اسم متغير مش هتبان.

**ملحوظة من التجربة:** أول نسخة كانت سطور [[set /a]] لوحدها، ومطبعتش ولا رقم. [[set /a]] بيطبع الناتج على سطر الأوامر بس، وجوه ملف [[.bat]] لأ. فلازم [[echo %x%]] بعد كل واحد.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** عايز تحسب ٢ أُس ١٠ بالـ shift: [[set /a x=1<<10]] وبعده [[echo %x%]]. شغّله وصلّحه.`, done: R`طبع [[1<< was unexpected at this time.]] والسكربت كله وقف (كود 255)، لأن [[<]] اتفهم توجيه input. [[set /a "x=1<<10"]] بالتنصيص طبع [[1024]]، ونفس الكلام لـ [[&]] و [[|]] و [[>>]].`, sol: R`~~~batch shift1.bat
@echo off
set /a x=1<<10
echo %x%
~~~

~~~text الناتج
1<< was unexpected at this time.
(exit 255)
~~~

[[<]] حرف توجيه في CMD، فـ CMD قرا [[set /a x=1]] ثم [[<]] (خد input من ملف)، ووقع قبل ما [[set /a]] يشوف حاجة. والسكربت **كله** وقف.

~~~batch shift2.bat
@echo off
set /a "x=1<<10"
echo %x%
~~~

~~~text الناتج
1024
~~~

التنصيص حوالين التعبير كله بيخلي CMD يسيبه لـ [[set /a]]. نفس الكلام لـ [[&]] (AND) و [[|]] (OR) و [[^]] (XOR) و [[>>]] (shift يمين). القاعدة: أي [[set /a]] فيه علامة غير [[+ - * / %]]، حطه بين تنصيص. و [[1<<10]] = 1 مزحوح ١٠ خانات = ٢ أُس ١٠.` },
            { lvl: 'تطبيق', t: R`**مسألة:** FizzBuzz من 1 لـ 15 بـ [[set /a m3=i %% 3, m5=i %% 5]] و [[if]] و [[goto]]: مضاعفات ٣ [[Fizz]]، و ٥ [[Buzz]]، والاتنين [[FizzBuzz]].`, done: R`١٥ سطر: [[1]] [[2]] [[Fizz]] [[4]] [[Buzz]] [[Fizz]] [[7]] [[8]] [[Fizz]] [[Buzz]] [[11]] [[Fizz]] [[13]] [[14]] [[FizzBuzz]]. وفهمت إن [[%%]] جوه الملف هي علامة الباقي، وإن الفاصلة بتخلي [[set /a]] واحد يحسب متغيرين.`, sol: R`~~~batch fizz.bat
@echo off
set i=0
:next
set /a i+=1, m3=i %% 3, m5=i %% 5
if %m3%==0 if %m5%==0 (echo FizzBuzz& goto check)
if %m3%==0 (echo Fizz& goto check)
if %m5%==0 (echo Buzz& goto check)
echo %i%
:check
if %i% lss 15 goto next
~~~

~~~text الناتج
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
~~~

- **[[set /a i+=1, m3=i %% 3, m5=i %% 5]]:** الفاصلة بتخلي [[set /a]] واحد يعمل ٣ حسابات بالترتيب، و [[i]] من غير [[%]] جوه [[set /a]] بتتقري من المتغير.
- **[[if %m3%==0 if %m5%==0]]:** شرطين ورا بعض = AND. لازم قبل فحص ٣ لوحده، وإلا ١٥ هتطبع Fizz.
- **[[goto check]] بعد كل طباعة:** عشان ميطبعش الرقم كمان.
- [[if %i% lss 15 goto next]]: لوب بـ [[goto]] لحد ١٥.` },
            { lvl: 'تطبيق', t: R`**مسألة:** [[digits.bat 98765]] بيطبع مجموع الأرقام بلوب: [[set /a sum+=n %% 10, n/=10]] لحد ما [[n]] تبقى صفر.`, done: R`[[digits.bat 98765]] طبع [[sum of digits of 98765 = 35]]، و [[digits.bat 0]] طبع [[= 0]] من غير ما يلف ولا مرة.`, sol: R`~~~batch digits.bat
@echo off
setlocal
set /a n=%~1, sum=0
:loop
if %n%==0 goto done
set /a sum+=n %% 10, n/=10
goto loop
:done
echo sum of digits of %~1 = %sum%
~~~

~~~text الناتج
> digits.bat 98765
sum of digits of 98765 = 35
> digits.bat 0
sum of digits of 0 = 0
~~~

- [[n %% 10]] = آخر رقم، و [[n/=10]] = شيل آخر رقم. ٩+٨+٧+٦+٥ = ٣٥.
- الفحص [[if %n%==0 goto done]] **قبل** الحساب، فـ [[0]] بيخرج على طول من غير ولا لفة.
- [[set /a n=%~1, sum=0]]: [[sum=0]] مهم، لأن من غيره لو [[sum]] موجود من قبل (في نفس النافذة) هيكمّل عليه. و [[setlocal]] بيضمن إن المتغيرات متفضلش بعد السكربت.` },
            { lvl: 'تحدي', t: R`**مسألة:** [[prime.bat N]] بيقول الرقم أولي ولا لأ: بيجرّب القسمة من 2 لحد ما [[d*d]] يعدّي [[N]]، ولو لقى قاسم يطبعه مع الناتج، ويخرج بـ 0 للأولي و 1 لغيره.`, done: R`[[prime.bat 97]] طبع [[97 is prime]] بكود 0، و [[prime.bat 91]] طبع [[91 is not prime: 7 x 13]] بكود 1، و [[prime.bat 1]] طبع [[1 is not prime]].`, sol: R`~~~batch prime.bat
@echo off
setlocal
set /a n=%~1
if %n% lss 2 (echo %n% is not prime& exit /b 1)
set d=2
:try
set /a sq=d*d
if %sq% gtr %n% (echo %n% is prime& exit /b 0)
set /a r=n %% d
if %r%==0 (set /a q=n/d & goto found)
set /a d+=1
goto try
:found
echo %n% is not prime: %d% x %q%
exit /b 1
~~~

~~~text الناتج
> prime.bat 97
97 is prime            (exit 0)
> prime.bat 91
91 is not prime: 7 x 13   (exit 1)
> prime.bat 1
1 is not prime         (exit 1)
~~~

- **ليه لحد [[d*d > n]]:** لو [[n]] ليه قاسم أكبر من جذره، يبقى ليه قاسم تاني أصغر من جذره، وكنا لقيناه. فـ 97 محتاج يجرّب 2 لـ 9 بس.
- [[set /a q=n/d & goto found]]: الناتج التاني للضرب.
- الأقل من 2 مش أولي بالتعريف، والفحص في الأول.
- الكود: 0 للأولي و 1 لغيره، فسكربت تاني يقدر يستخدمه في [[if errorlevel]] أو [[&&]].` },
            { lvl: 'تحدي', t: R`**أشكال:** جدول ضرب لأي رقم بأعمدة مترصّصة: الناتج يتحط في [[set "s=   !v!"]] وتطبع آخر ٣ حروف بـ [[!s:~-3!]] (محتاج [[setlocal enabledelayedexpansion]] و [[for /l]] من القسم الجاي).`, done: R`[[table.bat 12]] طبع ١٠ سطور من [[12 x 1 =  12]] لـ [[12 x 10 = 120]]، والأرقام اللي خانتين ليها مسافة قدامها فالعمود كله على نفس الخط.`, sol: R`~~~batch table.bat
@echo off
setlocal enabledelayedexpansion
for /l %%i in (1,1,10) do (
  set /a v=%~1*%%i
  set "s=   !v!"
  set "k= %%i"
  echo %~1 x !k:~-2! = !s:~-3!
)
~~~

~~~text الناتج
12 x  1 =  12
12 x  2 =  24
12 x  3 =  36
12 x  4 =  48
12 x  5 =  60
12 x  6 =  72
12 x  7 =  84
12 x  8 =  96
12 x  9 = 108
12 x 10 = 120
~~~

- **[[set "s=   !v!"]] ثم [[!s:~-3!]]:** حط ٣ مسافات قدام الرقم وخد آخر ٣ حروف. الـ 12 بقت [[ 12]] (مسافة + رقمين) و 108 فضلت [[108]]. ده padding لليمين.
- نفس الفكرة لرقم السطر: [[!k:~-2!]] عشان [[1]] و [[10]] يترصّوا.
- **[[!...!]] مش [[%...%]]:** جوه بلوك [[for]]، [[%v%]] كان هيتفك مرة واحدة قبل اللوب (فاضي)، و [[!v!]] بيتقري كل لفة. ده سبب [[enabledelayedexpansion]].` },
          ],
          flag: "script",
          deep: {
            why: "عدّادات في لوب، أرقام نسخ، حساب أيام أو ثواني، رقم محاولة. batch ملوش أنواع، كل حاجة نص، و set /a هو الطريقة الوحيدة اللي بيعامل بيها النص كرقم.",
            how: R`[[set /a]] بيقبل كذا حسبة مفصولة بفواصل: [[set /a A=1, B=A*2]].

المتغيرات من غير [[%]] جوه set /a بتتقري وقت الحساب، فبتشتغل حتى جوه لوب من غير delayed expansion: [[set /a N+=1]] جوه for بتزوّد صح (العرض هو اللي محتاج [[!N!]]).

متغير مش موجود جوه set /a بيتحسب صفر.

القسمة على صفر: [[Divide by zero error.]] والمتغير مش بيتغير.

الأصفار في الأول: أي رقم بيبدأ بـ 0 بيتقري octal (أساس 8)، فـ 08 و 09 مش أرقام صالحة. لو بتقطّع وقت زي [[%time:~0,2%]] وممكن يطلع [[08]]، الحل الشائع: [[set /a H=1%HH% - 100]] (حط 1 قبله فيبقى 108 وبعدين اطرح 100). و [[0x1F]] بيتقري hex.

عشان تطبع ناتج من غير متغير في الشاشة مباشرة: [[set /a 5*5]] بيطبع 25 (في الشاشة بس، مش في ملف bat).

لو محتاج كسور أو أرقام كبيرة أو تواريخ، استخدم PowerShell: [[for /f %%r in ('powershell -NoProfile -Command "7/2"') do set R=%%r]] (درس batch ولا PowerShell؟).`,
            when: "عدّادات، ترقيم ملفات، محاولات إعادة، حساب أوقات بسيطة.",
            mistakes: R`[[%]] لوحدها في ملف bat بدل [[%%]]. أو [[set /a]] من غير علامات تنصيص وفيها [[&]] أو [[|]]. أو تتوقع كسور ([[set /a X=7/2]] بتطلع 3). أو رقم بيبدأ بصفر من تاريخ أو وقت. أو [[set X=5+5]] من غير [[/a]] فـ X يبقى النص [[5+5]].`
          },
          teach: R`## الفكرة

في batch كل متغير نص. [[set /a]] هو الحاجة الوحيدة اللي بتقول لـ CMD «اعتبر الكلام ده حسبة واحسبها». المثال بيجرّب العمليات واحدة واحدة، ومعاها فخّين. اتجرب على ويندوز 11 من CMD.

---

## ١. [[set /a TOTAL=10+5*2]]

[[/a]] من arithmetic. والضرب قبل الجمع زي الرياضيات: [[5*2]] = 10، وبعدين [[10+10]]:

~~~text الناتج: echo %TOTAL%
20
~~~

من غير [[/a]]، [[set X=5+5]] بيخزّن النص [[5+5]] زي ما هو، جربتها.

---

## ٢. [[set /a TOTAL+=1]]

[[+=]] يعني «زوّد على القيمة اللي موجودة». فـ TOTAL بقى 21. وفيه كمان [[-=]] و [[*=]] و [[/=]].

---

## ٣. [[set /a HALF=TOTAL/2]]

حاجتين جديدتين:

- اسم المتغير [[TOTAL]] من غير [[%]]: جوه [[set /a]] بس، CMD بيعرف إن الكلمة اسم متغير ويجيب قيمتها.
- [[/]] قسمة **صحيحة**: [[21/2]] = 10، والكسر بيتشال من غير تقريب. batch مفيهوش كسور خالص.

---

## ٤. [[set /a LEFT=TOTAL %% 4]]

[[%]] لوحدها في الحسبة يعني باقي القسمة: 21 على 4 = 5 والباقي 1. بس جوه ملف bat لازم تتكتب [[%%]]، لأن CMD وهو بيقرا الملف بيعتبر [[%]] بداية متغير، و [[%%]] هي طريقته يفهم إنك عايز علامة [[%]] واحدة حقيقية.

~~~text الناتج
total=21 half=10 left=1
~~~

---

## ٥. [[set /a "FLAGS=6 & 3"]]

[[&]] هنا عملية **AND على البتات**: 6 بالـ binary [[110]] و 3 [[011]]، والبت اللي واحد في الاتنين هو التاني بس، فالنتيجة [[010]] = 2.

ليه علامات التنصيص؟ لأن [[&]] في CMD معناها «اربط أمرين» (درس && و || و &). من غير التنصيص CMD هيفهم [[set /a FLAGS=6]] وبعده أمر اسمه [[3]]. نفس الكلام مع [[|]] و [[<<]] و [[>>]].

~~~text الناتج
2
~~~

---

## ٦. فخ الصفر في الأول: octal

~~~cmd
set /a N=010
echo %N%
set /a N=08
~~~

أي رقم بيبدأ بـ [[0]] بيتقري **octal** (أساس 8، الأرقام من 0 لـ 7 بس). فـ [[010]] = 8 مش 10. و [[08]] مفيهوش 8 في الـ octal أصلًا:

~~~text الناتج (اتشغّل فعلًا)
8
Invalid number.  Numeric constants are either decimal (17),
hexadecimal (0x11), or octal (021).
~~~

الرسالة بتقولك الأشكال التلاتة: عشري عادي، و hex بيبدأ بـ [[0x]]، و octal بيبدأ بـ [[0]]. وده بيحصل في الحقيقة لما تقطّع ساعة زي [[08]] من [[%time%]].

---

## ٧. الحل: minutes.bat

~~~cmd
if "%~1"=="" (echo Usage: minutes.bat DAYS & exit /b 1)
set /a MIN=%~1*24*60
echo %~1 days = %MIN% minutes
set /a Q=7/2, R=7%%2
echo 7 / 2 = %Q% remainder %R%
~~~

- السطر الأول: لو مفيش argument ([[%~1]] فاضي)، اطبع طريقة الاستخدام واخرج برقم فشل ([[exit /b 1]]). الأقواس بتجمع الأمرين، و [[&]] بينهم.
- [[%~1*24*60]]: الأيام × ساعات اليوم × دقايق الساعة.
- [[set /a Q=7/2, R=7%%2]]: حسبتين في سطر واحد بفاصلة.

~~~text الناتج: minutes.bat 3 (اتشغّل فعلًا)
3 days = 4320 minutes
7 / 2 = 3 remainder 1
~~~

~~~text الناتج: minutes.bat abc (اتشغّل فعلًا)
abc days = 0 minutes
~~~

[[abc]] مش رقم، فـ [[set /a]] اعتبرها اسم متغير مش موجود، والمتغير الناقص جوه [[set /a]] بيتحسب صفر، من غير أي error.

---

## الخلاصة

| الكتابة | الناتج | ليه |
|---|---|---|
| [[10+5*2]] | 20 | الضرب الأول |
| [[21/2]] | 10 | قسمة صحيحة |
| [[21 %% 4]] | 1 | باقي، و [[%%]] في ملف bat |
| [[set /a "6 & 3"]] | 2 | رموز CMD لازم تنصيص |
| [[010]] | 8 | صفر في الأول = octal |
| [[7/0]] | [[Divide by zero error.]] | جربتها، والمتغير متغيّرش |

والأرقام صحيحة 32 بت بس، فلو محتاج كسور اسأل PowerShell (درس batch ولا PowerShell؟).`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[set /a]] بيحسب بدل ما يخزن نص، وبيمشي على أولوية العمليات العادية: الضرب قبل الجمع، فـ [[10+5*2]] = [[20]] مش [[30]]. لو عايز الجمع الأول اكتب أقواس: [[(10+5)*2]].",
            "بيطبع [[20]]. لاحظ إن [[set /a]] جوه ملف bat مش بيطبع الناتج لوحده، فلازم [[echo]] تشوف القيمة.",
            "[[+=]] اختصار لـ [[TOTAL=TOTAL+1]]: بيزوّد واحد على القيمة اللي في TOTAL فتبقى [[21]]. ده اللي بتستخدمه كعدّاد جوه لوب.",
            "جوه [[set /a]] تقدر تكتب اسم المتغير من غير [[%]] و CMD بيجيب قيمته. و [[/]] قسمة صحيحة بتشيل الكسر: [[21/2]] = [[10]] مش [[10.5]]، لأن [[set /a]] مفيهوش أرقام عشرية خالص.",
            "[[%]] هي باقي القسمة: [[21 %% 4]] = [[1]]. بس جوه ملف bat لازم تكتبها [[%%]] لأن [[%]] لوحدها CMD بيعتبرها بداية متغير ويضيّعها. في الـ prompt بإيدك بتكتبها [[%]] واحدة.",
            "بيطبع التلات متغيرات في سطر واحد: [[total=21 half=10 left=1]]، كل [[%X%]] بتتبدّل بقيمتها قبل [[echo]].",
            "[[&]] جوه [[set /a]] معناها AND على البتات: [[6]] = [[110]] و [[3]] = [[011]]، والمشترك [[010]] = [[2]]. التنصيص حوالين الحسبة كلها لازم، لأن من غيره CMD هيشوف [[&]] كفاصل بين أمرين ويحاول يشغّل [[3]] كأمر.",
            "بيطبع [[2]]، نتيجة الـ AND اللي فوق. لو كنت نسيت التنصيص في السطر اللي فاته، كان هيطبع رقم تاني وكمان error إن [[3]] مش أمر معروف.",
            "الرقم اللي بيبدأ بصفر [[set /a]] بيقراه octal (أساس ٨) مش عشري، فـ [[010]] = ٨ مش ١٠. ده فخ حقيقي لما تاخد رقم من التاريخ أو الوقت زي [[08]] أو [[09]].",
            "بيطبع [[8]] مش [[10]]، وده اللي بيثبت إن الصفر اللي في الأول غيّر الأساس.",
            "[[08]] مش رقم octal صحيح (octal مفيهوش ٨ ولا ٩)، فبيطبع [[Invalid number. Numeric constants are either decimal (17), hexadecimal (0x11), or octal (021).]] والمتغير N بيفضل على قيمته القديمة. الحل تشيل الصفر الأول قبل الحسبة (درس «08 و 09 مش أرقام»)."
          ],
          sol: R`المثال (جربته على ويندوز 11): [[20]]، و [[total=21 half=10 left=1]]، و [[2]]، و [[8]]، وفي الآخر رسالة الـ error على سطرين: [[Invalid number.  Numeric constants are either decimal (17),]] و [[hexadecimal (0x11), or octal (021).]]. وجربت كمان [[set /a X=2147483647+1]] وطلع [[-2147483648]].

الحل في الـ solCode. [[minutes.bat 3]] بيطبع [[3 days = 4320 minutes]]، و [[7 / 2 = 3 remainder 1]]. لو نسيت تكتب الأيام من غير الفحص اللي في الأول، السطر بيبقى [[set /a MIN=*24*60]] ويطلع [[Missing operand.]] و MIN فاضي. ولو كتبت كلمة مش رقم زي [[minutes.bat abc]]، set /a بيعتبرها اسم متغير مش موجود فيحسبها صفر من غير error: [[abc days = 0 minutes]].`,
          solCode: R`@echo off
REM minutes.bat
if "%~1"=="" (echo Usage: minutes.bat DAYS & exit /b 1)
set /a MIN=%~1*24*60
echo %~1 days = %MIN% minutes
set /a Q=7/2, R=7%%2
echo 7 / 2 = %Q% remainder %R%`
        },
        {
          cmd: "set /p و choice",
          ref: [{ t: "Microsoft Learn: set", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/set_1" }, { t: "Microsoft Learn: choice", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/choice" }, { t: "Microsoft Learn: goto", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/goto" }],
          title: "اسأل المستخدم: كتابة حرة أو اختيار",
          desc: R`[[set /p "NAME=Your name: "]] بيطبع الرسالة اللي بعد [[=]] ويستنى المستخدم يكتب ويدوس Enter، وبيحط اللي اتكتب في NAME (زي [[read]] في bash). لو داس Enter من غير ما يكتب، المتغير بيفضل زي ما كان (فاضي لو مكانش موجود)، عشان كده السطر اللي بعده بيحط قيمة افتراضية لو فاضي. وعلامات التنصيص حوالين [[NAME=...]] بتحافظ على المسافة اللي بعد [[:]]: من غيرها المسافة دي بتبقى في آخر السطر ومش باينة، وبتضيع بسهولة لما تنسخ، فالكتابة تلزق في السؤال ([[Your name:Sara]]).

[[choice]] أحسن لما الإجابة من اختيارات محددة: [[/c YNC]] الحروف المسموحة (Y و N و C)، و [[/m "..."]] الرسالة. بيقبل حرف واحد من دول بس، من غير Enter، وبيحط رقم الاختيار في errorlevel: أول حرف 1، والتاني 2، والتالت 3.

وهنا الفخ: [[if errorlevel 2]] معناها «2 أو أكتر» مش «يساوي 2». عشان كده بتفحص من الأكبر للأصغر: 3 الأول، وبعدين 2، واللي يفضل يبقى 1. و [[goto :eof]] بيخرج من السكربت (أو من الـ subroutine)، و [[:eof]] label جاهز مش محتاج تكتبه. و [[/t 10 /d N]] بيختار N لوحده بعد 10 ثواني لو محدش داس.`,
          example: R`@echo off
set /p "NAME=Your name: "
if "%NAME%"=="" set NAME=guest
echo Hi %NAME%
choice /c YNC /m "Deploy to production? (Yes/No/Cancel)"
if errorlevel 3 goto :cancel
if errorlevel 2 goto :no
echo Deploying...
goto :eof
:no
echo Skipped.
goto :eof
:cancel
echo Cancelled.`,
          try: R`احفظه ask.bat وجرّب: Enter من غير اسم، وبعدين كل اختيار من التلاتة. وبعدين بدّل ترتيب سطري [[if errorlevel]] وشوف C بتعمل إيه.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[set NAME=old]] وبعده [[set /p "NAME=Your name: "]] ودوس Enter من غير ما تكتب. [[NAME]] هيبقى إيه؟`, done: R`فضل [[old]]: Enter الفاضي مش بيغيّر المتغير، ومش بيفضّيه. عشان كده قبل كل [[set /p]] بتكتب [[set "NAME="]] لو عايز تعرف إن اليوزر مكتبش حاجة.`, sol: R`~~~batch setp.bat
@echo off
set NAME=old
set /p "NAME=Your name: "
echo.
echo NAME=[%NAME%]
~~~

~~~text الناتج (Enter فاضي من ملف فيه سطر فاضي)
Your name:
NAME=[old]
~~~

Enter الفاضي ساب [[NAME]] زي ما هو. [[set /p]] بيغيّر المتغير بس لو اتكتب حاجة. فالسطر الصح:

~~~batch
set "NAME="
set /p "NAME=Your name: "
if not defined NAME echo you typed nothing
~~~

و [[echo.]] بعد [[set /p]] في الملف عشان الـ prompt مبيعملش سطر جديد لما الإدخال جاي من ملف.` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من [[choice /?]] اعرف إزاي تخلي [[choice]] يختار لوحده بعد وقت لو محدش داس، وجرّبها بـ ٢ ثانية والافتراضي N.`, done: R`[[choice /c YN /t 2 /d N /m "Continue"]]: بعد ثانيتين ظهر [[Continue [Y,N]?N]] و [[%errorlevel%]] بقى [[2]]. و [[/t]] لازم معاه [[/d]].`, sol: R`~~~batch ch2.bat
@echo off
choice /c YN /t 2 /d N /m "Continue"
echo errorlevel=%errorlevel%
~~~

~~~text الناتج (بعد ثانيتين من غير ما حد يدوس)
Continue [Y,N]?N
errorlevel=2
~~~

- [[/t 2]] = استنى ثانيتين، و [[/d N]] = الافتراضي لو الوقت خلص. [[choice]] طبع [[N]] كأنك دستها.
- [[errorlevel=2]] لأن N تاني حرف في [[/c YN]].
- [[/t]] من غير [[/d]] بيرفض: [[ERROR: Invalid syntax. /T can be specified only when /D is specified.]] بكود 255 (اتجرّب). وفي [[choice /?]] سطر الاستخدام كاتبهم مع بعض جوه نفس القوسين المربعين: [[/T timeout /D choice]].
- مفيد لسكربت بيتشغّل لوحده: لو حد موجود يختار، ولو مفيش يكمّل بالافتراضي.

(اتشغّل و stdin من [[nul]]، فمحدش داس وخلص الوقت.)` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[choice /c YNC]] وبعده [[if errorlevel 1 goto :yes]] ثم 2 ثم 3. دوس C. ليه طبع [[YES]]؟ صلّحه.`, done: R`[[if errorlevel 1]] معناها «1 أو أكتر» فـ C (3) دخلت أول سطر. الترتيب من الأكبر للأصغر (3 ثم 2 ثم 1)، أو [[if %errorlevel%==3]]، وبعدها C طبعت [[CANCEL]].`, sol: R`~~~batch ch3.bat
@echo off
choice /c YNC
if errorlevel 1 goto yes
if errorlevel 2 goto no
if errorlevel 3 goto cancel
:yes
echo YES& exit /b
:no
echo NO& exit /b
:cancel
echo CANCEL
~~~

~~~text الناتج (دوست C)
[Y,N,C]?C
YES
~~~

[[if errorlevel 1]] = «1 **أو أكتر»**. C = 3، و 3 ≥ 1، فأول سطر صح وراح [[:yes]].

~~~batch ch3b.bat
@echo off
choice /c YNC
if errorlevel 3 goto cancel
if errorlevel 2 goto no
if errorlevel 1 goto yes
:yes
echo YES& exit /b
:no
echo NO& exit /b
:cancel
echo CANCEL
~~~

~~~text الناتج (دوست C)
[Y,N,C]?C
CANCEL
~~~

من الأكبر للأصغر: 3 الأول. أو بالمساواة [[if %errorlevel%==3 goto cancel]] على سطر لوحده، والترتيب ساعتها مش فارق.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[menu.bat]]: قايمة بتتكرر فيها [[1) count files here]] و [[2) show folder]] و [[Q) quit]] بـ [[choice /c 12Q /n]]، وكل اختيار بينفّذ وبيرجع للقايمة لحد Q. جرّبه وانت بتدوس، وبعدين بـ [[menu.bat < keys.txt]] و [[keys.txt]] فيه [[1x1Q]].`, done: R`القايمة اتكررت ٣ مرات: [[files:]] ورقم مرتين و Q قفلت. الـ [[x]] اتجاهلت لأنها مش في [[/c]] (وانت بتدوس بإيدك بتعمل صوت). كده عرفت تختبر قايمة من غير ما تقعد تدوس.`, sol: R`~~~batch menu.bat
@echo off
:menu
echo.
echo 1) count files here
echo 2) show folder
echo Q) quit
choice /c 12Q /n
if errorlevel 3 exit /b 0
if errorlevel 2 (echo folder: %cd%& goto menu)
for /f %%n in ('dir /b /a-d ^| find /c /v ""') do echo files: %%n
goto menu
~~~

~~~text الناتج: menu.bat < keys.txt (فيه 1x1Q)

1) count files here
2) show folder
Q) quit
1
files: 53

1) count files here
2) show folder
Q) quit
1
files: 53

1) count files here
2) show folder
Q) quit
Q
~~~

- القايمة اتكررت ٣ مرات: 1 ثم 1 ثم Q. الـ [[x]] اتجاهلت لأنها مش في [[/c 12Q]]، و [[choice]] قرا الحرف اللي بعده.
- [[/n]] بيخبّي سطر الاختيارات ([[1,2,Q]] وعلامة الاستفهام) لأن القايمة مكتوبة فوق.
- **الاختبار بملف:** [[choice]] بياخد من stdin لو اتوجّه، فـ [[keys.txt]] بيمثّل ضغطات الزراير. نفس الناتج كل مرة، من غير ما تقعد تدوس.` },
            { lvl: 'تحدي', t: R`**محاكاة:** ماكينة ATM: رصيد 1000، و [[choice /c DWQ]] للإيداع والسحب والخروج، و [[set /p]] للمبلغ بعد [[set "AMT="]]، و [[set /a AMT=AMT+0]] عشان أي كلام يبقى صفر، ويرفض الصفر والسالب والسحب أكتر من الرصيد. جرّبه بملف input فيه [[d500]] و [[w2000]] و [[wabc]] و [[w300]] و [[q]] كل واحد في سطر.`, done: R`الرصيد بقى [[1500]]، وبعدين [[insufficient funds]]، وبعدين [[invalid amount]]، وبعدين [[1200]]، وفي الآخر [[Bye. Final balance: 1200]]. ولاحظت إن الحرف والمبلغ لازم يبقوا في نفس السطر في الملف: [[choice]] بياخد حرف واحد و [[set /p]] بياخد باقي السطر، ولو حطيتهم في سطرين [[set /p]] بياخد السطر الفاضي.`, sol: R`~~~batch atm.bat
@echo off
setlocal
set BAL=1000
:menu
echo Balance: %BAL%
choice /c DWQ /n /m "D)eposit W)ithdraw Q)uit: "
if errorlevel 3 goto bye
if errorlevel 2 (set "OP=W") else (set "OP=D")
set "AMT="
set /p "AMT=Amount: "
set /a AMT=AMT+0 2>nul
if %AMT% leq 0 (echo invalid amount& goto menu)
if "%OP%"=="D" (set /a BAL+=AMT& goto menu)
if %AMT% gtr %BAL% (echo insufficient funds& goto menu)
set /a BAL-=AMT
goto menu
:bye
echo Bye. Final balance: %BAL%
~~~

~~~text atm-in.txt
d500
w2000
wabc
w300
q
~~~

~~~text الناتج: atm.bat < atm-in.txt
Balance: 1000
D)eposit W)ithdraw Q)uit: D
Amount: Balance: 1500
D)eposit W)ithdraw Q)uit: W
Amount: insufficient funds
Balance: 1500
D)eposit W)ithdraw Q)uit: W
Amount: invalid amount
Balance: 1500
D)eposit W)ithdraw Q)uit: W
Amount: Balance: 1200
D)eposit W)ithdraw Q)uit: Q
Bye. Final balance: 1200
~~~

- **[[set "AMT="]] قبل [[set /p]]:** من غيره، سطر فاضي كان هيسيب المبلغ اللي فات (تمرين ١).
- **[[set /a AMT=AMT+0]]:** [[abc]] مش متغير موجود، فـ [[set /a]] بيعتبره صفر، والصفر بيترفض ([[invalid amount]]). ونفس الشيء للسالب.
- **الحرف والمبلغ في سطر واحد:** [[choice]] بياخد حرف واحد ([[w]])، و [[set /p]] بياخد باقي السطر ([[2000]]). لو كتبتهم في سطرين، [[set /p]] هياخد باقي سطر الحرف (فاضي).
- [[Amount: Balance: 1500]] على سطر واحد لأن الـ prompt مبيعملش سطر جديد لما الإدخال من ملف. وانت بتكتب بإيدك الـ Enter بيعمل السطر.` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** [[<nul set /p "=no newline here"]] وبعده [[echo  ^<- same line]]. ليه ده بيستخدم في progress bar؟`, done: R`الاتنين اتطبعوا على سطر واحد: [[no newline here <- same line]]. [[set /p]] بيطبع الـ prompt من غير سطر جديد، و [[<nul]] بيخليه ميستناش input، فتقدر تطبع [[.]] ورا [[.]] على نفس السطر وانت مستني حاجة.`, sol: R`~~~batch nonl.bat
@echo off
<nul set /p "=no newline here"
echo  ^<- same line
for /l %%i in (1,1,5) do <nul set /p "=."
echo  done
~~~

~~~text الناتج
no newline here <- same line
..... done
~~~

- [[set /p "=text"]] بيطبع الـ prompt [[text]] ويستنى input، من غير سطر جديد بعده. واسم المتغير فاضي ([[=]] على طول)، فمفيش متغير بيتغيّر.
- [[<nul]] بيدّيه input فاضي على طول، فمبيستناش.
- [[echo  ^<- same line]]: [[^<]] عشان [[<]] كحرف مش توجيه.
- **progress bar:** اللوب [[for /l]] طبع ٥ نقط على نفس السطر. في سكربت حقيقي: نقطة بعد كل ملف اتنسخ أو كل محاولة اتصال.` },
          ],
          flag: "script",
          deep: {
            why: "سكربت بيمسح أو بيرفع أو بيعمل deploy محتاج تأكيد قبل ما يكمّل، أو بيحتاج اسم مشروع أو رقم نسخة. الأحسن تاخدهم arguments (درس set و %1)، بس لما السكربت بيتشغّل بدبل كليك مفيش arguments، فالسؤال هو الطريقة.",
            how: R`[[set /p]] بياخد السطر كله زي ما اتكتب، بالمسافات والرموز. لو المستخدم كتب [[&]] أو [[>]] وانت طبعته بـ [[echo %NAME%]] من غير علامات تنصيص، هيتنفذ كأمر. اطبعه [[echo "%NAME%"]] أو استخدم delayed expansion [[!NAME!]].

فيه حركة مشهورة: [[set /p =text <nul]] بيطبع نص من غير سطر جديد في الآخر (لأن مفيش input)، مفيد لـ «جاري... تم» في نفس السطر.

[[choice]]:
[[/c ABC]] الحروف، وافتراضيًا [[YN]].
[[/n]] ميطبعش الحروف [[[Y,N]?]] بعد الرسالة.
[[/cs]] يفرّق كابيتال وسمول.
[[/t 10 /d N]] بعد 10 ثواني يختار N. الاتنين لازم مع بعض.
لو المستخدم داس Ctrl+C أو حصل error، errorlevel بيبقى 0 أو 255. الـ 255 أكبر من 3 فالمثال بيعتبرها Cancel، بس الـ 0 بتعدّي من الفحصين وتوصل لـ Deploying، فلو الخطوة خطيرة ضيف [[if not errorlevel 1 goto :cancel]] قبلهم.

ممكن كمان تقرا الرقم مباشرة: [[if %errorlevel%==2 goto :no]]، ودي مقارنة بالظبط مش «أكبر من أو يساوي»، فالترتيب مش هيفرق.

choice و set /p الاتنين بيستنوا حد يكتب، فلو السكربت هيشتغل من Task Scheduler أو CI هيعلّق، ساعتها الإجابة لازم تيجي من argument.`,
            when: "تأكيد قبل حاجة خطيرة، أو سكربت بدبل كليك محتاج معلومة، أو قايمة اختيارات (1 build و 2 test و 3 deploy).",
            mistakes: R`[[if errorlevel 1]] الأول، فأي اختيار بيعدّي عليه لأن 2 و 3 أكبر من 1. أو [[set /p]] من غير ما تتعامل مع الإجابة الفاضية. أو [[set /p NAME = Name:]] بمسافات حوالين [[=]]. أو تنسى [[goto :eof]] بعد كل فرع، فالتنفيذ يكمّل للـ label اللي تحته ويطبع Skipped بعد Deploying.`
          },
          teach: R`## الفكرة

السكربت بيسأل سؤالين: اسمك (كتابة حرة بـ [[set /p]])، وبعدين «أعمل deploy؟» باختيار حرف واحد ([[choice]]). وعلى حسب الحرف بينط لجزء مختلف من الملف. اتجرب على ويندوز 11، والإجابات جاية من ملف ([[ask.bat < ans.txt]]) عشان أجرب كل الحالات.

---

## ١. [[set /p "NAME=Your name: "]]

[[/p]] من prompt. السطر ده بيعمل حاجتين:

1. يطبع الكلام اللي بعد [[=]]: [[Your name: ]] (بالمسافة اللي في الآخر).
2. يستنى المستخدم يكتب ويدوس Enter، ويحط اللي اتكتب في [[NAME]].

علامات التنصيص حوالين [[NAME=...]] عشان المسافة اللي بعد [[:]] متضيعش. من غيرها الكتابة بتلزق في السؤال.

---

## ٢. القيمة الافتراضية

~~~cmd
if "%NAME%"=="" set NAME=guest
echo Hi %NAME%
~~~

لو داس Enter من غير ما يكتب، [[set /p]] بيسيب المتغير زي ما هو (فاضي هنا)، فالسطر ده يحط [[guest]].

---

## ٣. [[choice]]

~~~cmd
choice /c YNC /m "Deploy to production? (Yes/No/Cancel)"
~~~

| الجزء | معناه |
|---|---|
| [[/c YNC]] | الحروف المسموحة (c من choices): Y و N و C |
| [[/m "..."]] | الرسالة (m من message) |
| [[/n]] | ميطبعش الحروف بعد الرسالة، فتكتبها انت بشكلك: [[echo C\| choice /c YNC /n /m "Continue? [Y]es [N]o [C]ancel"]] طبع [[Continue? [Y]es [N]o [C]ancel C]] و errorlevel 3 |
| [[/cs]] | يفرّق capital و small، فـ [[/c Yy]] يبقى اختيارين: [[echo y| choice /c Yy /cs]] رجّع 2 و [[echo Y|]] رجّع 1. من غيره [[y]] و [[Y]] واحد |
| [[/t 2]] | بعد ثانيتين يختار الافتراضي لوحده. من غير [[/d]]: [[ERROR: Invalid syntax. /T can be specified only when /D is specified.]] و errorlevel 255 |
| [[/d N]] | الحرف الافتراضي مع [[/t]]: [[choice /c YN /t 2 /d N /m "Deploy now"]] طبع [[Deploy now [Y,N]?N]] و errorlevel 2. حرف مش في [[/c]]: [[ERROR: Invalid syntax. Default choice is not found in the specified choices.]] |

(اتشغّل فعلًا في cmd.exe على ويندوز 11، والإجابة جاية من [[echo ...|]] أو مفيش إجابة. وحرف مكرر في [[/c YY]] بيطلّع [[ERROR: Duplicate choices are not allowed.]] و 255.)

[[choice]] بيضيف لوحده الحروف بين أقواس مربعة، وبيقبل حرف واحد من دول بس من غير Enter. وأهم حاجة: بيحط **ترتيب** الحرف في [[errorlevel]]:

| الحرف | ترتيبه في [[/c]] | errorlevel |
|---|---|---|
| Y | الأول | 1 |
| N | التاني | 2 |
| C | التالت | 3 |

---

## ٤. [[if errorlevel N]]: الفخ

~~~cmd
if errorlevel 3 goto :cancel
if errorlevel 2 goto :no
~~~

[[if errorlevel 2]] معناها «errorlevel **2 أو أكتر**»، مش «يساوي 2». عشان كده الترتيب من الأكبر:

- C (3): أول سطر صح، فينط لـ [[:cancel]].
- N (2): أول سطر غلط (2 مش 3 أو أكتر)، والتاني صح، فينط لـ [[:no]].
- Y (1): الاتنين غلط، فيكمّل للسطر اللي بعدهم: [[echo Deploying...]].

---

## ٥. [[goto]] والـ labels و [[goto :eof]]

السطر اللي بيبدأ بـ [[:]] زي [[:no]] اسمه **label**: علامة في الملف. و [[goto :no]] بينقل التنفيذ للسطر ده على طول.

و [[goto :eof]] معناها «روح لآخر الملف» (eof من end of file)، يعني اخرج. ومش محتاج تكتب [[:eof]] بنفسك، CMD عارفها. ليه هي بعد كل فرع؟ لأن الـ label مجرد علامة مش حاجز: من غير [[goto :eof]] بعد [[Deploying...]] التنفيذ كان هيكمّل لتحت ويطبع [[Skipped.]] كمان.

---

## ٦. الناتج

~~~text الناتج: Sara ثم y (اتشغّل فعلًا)
Your name: Hi Sara
Deploy to production? (Yes/No/Cancel) [Y,N,C]?Y
Deploying...
~~~

~~~text الناتج: Enter فاضي ثم n (اتشغّل فعلًا)
Your name: Hi guest
Deploy to production? (Yes/No/Cancel) [Y,N,C]?N
Skipped.
~~~

~~~text الناتج: Ali ثم c (اتشغّل فعلًا)
Your name: Hi Ali
Deploy to production? (Yes/No/Cancel) [Y,N,C]?C
Cancelled.
~~~

[[Hi Sara]] لازقة في السؤال هنا لأن الإجابة جاية من ملف فمفيش Enter بيتطبع. في الشاشة العادية هتلاقيها في سطر لوحدها. ولاحظ إن الحرف اتطبع كابيتال ([[Y]]) زي ما هو في [[/c]]، مع إن الملف كان فيه [[y]] سمول.

---

## الخلاصة

| الأمر | امتى |
|---|---|
| [[set /p "X=سؤال: "]] | إجابة حرة (اسم، رقم نسخة) |
| [[choice /c YN /m "..."]] | اختيار من حروف محددة |
| [[if errorlevel N]] | N **أو أكتر**، فافحص من الأكبر للأصغر |
| [[goto :label]] | انقل التنفيذ |
| [[goto :eof]] | اخرج من السكربت |`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[set /p]] بيطبع السؤال اللي بعد [[=]] ويستنى اليوزر يكتب سطر ويدوس Enter، واللي اتكتب يتحط في NAME. التنصيص حوالين الجزء كله بيحافظ على المسافة اللي بعد [[:]]. ولو داس Enter من غير ما يكتب، NAME مش بيتمسح، بيفضل على قيمته القديمة لو كانت موجودة.",
            "لو اليوزر مكتبش حاجة، حط [[guest]] كقيمة افتراضية. التنصيص حوالين [[%NAME%]] من الناحيتين بيخلي المقارنة [[\"\"==\"\"]] ومتقعش لو المتغير فاضي. ولأن مفيش [[setlocal]]، NAME ممكن يكون فاضل من تشغيل قبل كده في نفس النافذة، فتبقى القيمة القديمة مش guest.",
            "بيطبع التحية بالاسم اللي اتكتب أو بـ [[guest]].",
            "[[choice]] بيطبع الرسالة اللي بعد [[/m]] وجنبها [[[Y,N,C]?]] ويستنى زرار واحد من الحروف اللي بعد [[/c]] بس، من غير Enter، وأي حرف تاني بيعمل صوت ويتجاهله. وبيحط ترتيب الحرف في [[errorlevel]]: Y = 1، N = 2، C = 3.",
            "[[if errorlevel 3]] معناها «errorlevel ٣ أو أكتر»، مش «يساوي ٣». عشان كده بنفحص من الأكبر للأصغر. لو اليوزر داس C بيروح لـ [[:cancel]] بـ [[goto]].",
            "بيفحص «٢ أو أكتر»، ولأن ٣ اتعامل معاها في السطر اللي فوق، اللي يوصل هنا ويعدّي يبقى ٢ بالظبط، يعني N، فيروح لـ [[:no]]. لو عكست الترتيب وحطيت [[if errorlevel 2]] الأول، C كمان هتدخل فيه.",
            "لو وصلنا هنا يبقى errorlevel أقل من ٢، يعني اليوزر داس Y، فبيطبع إنه بيعمل deploy. في سكربت حقيقي ده مكان أوامر الـ deploy.",
            "[[:eof]] label جاهز معناه آخر الملف، فـ [[goto :eof]] بيخرج من السكربت. من غيره، التنفيذ هيكمّل لتحت ويدخل في [[:no]] و [[:cancel]] ويطبع رسايلهم كمان، لأن الـ labels مجرد علامات مش بتوقّف التنفيذ.",
            "label اسمه [[no]]: مكان بيقدر [[goto :no]] ينط عليه. لوحده مش بيعمل حاجة.",
            "بيطبع إن الخطوة اتلغت، وده اللي بيظهر لما اليوزر يدوس N.",
            "بيخرج من السكربت عشان التنفيذ ميكمّلش ويطبع [[Cancelled.]] كمان تحت.",
            "label اسمه [[cancel]]: المكان اللي [[goto :cancel]] بينط عليه لما اليوزر يدوس C.",
            "بيطبع إن العملية اتلغت. ده آخر سطر في الملف، فالسكربت بيخلص بعده لوحده من غير [[goto :eof]]."
          ],
          sol: R`جربته على ويندوز 11 بضغطات كيبورد: [[Your name:]] ولو دست Enter بس هيطبع [[Hi guest]]. وبعدين [[Deploy to production? (Yes/No/Cancel) [Y,N,C]?]]، والحرف اللي تدوسه بيتطبع بعدها بالكابيتال زي ما هو في [[/c]] (دست n فظهر N). Y تطبع [[Deploying...]]، و N تطبع [[Skipped.]]، و C تطبع [[Cancelled.]]، وأي حرف تاني بيعمل صوت ومش بيتقبل، و choice بيفضل مستني.

لما تبدّل السطرين ([[if errorlevel 2]] الأول): C بتدّي errorlevel 3، و 3 أكبر من أو يساوي 2، فهتطبع [[Skipped.]] بدل Cancelled. ده بالظبط سبب الترتيب من الأكبر.

ولو حاولت تجرّبه من غير كيبورد: من ملف ([[ask.bat < answers.txt]] وفيه سطر الاسم وتحته y) اشتغل صح. أما بـ pipe ([[(echo Sara& echo n) | ask.bat]]) فـ set /p بياكل الـ input كله، و choice بيطلع [[ERROR: The file is either empty or does not contain the valid choices.]] ويرجّع 255، فالمثال طبع [[Cancelled.]].`
        },
        {
          cmd: "if و errorlevel",
          ref: [{ t: "Microsoft Learn: if", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/if" }],
          title: "الشروط والـ exit code",
          desc: R`[[if]] في batch ليه ٣ أشكال: [[if exist file]] (الملف موجود؟)، و [[if "%A%"=="%B%"]] (نصين زي بعض؟ و [[/i]] بعد if من غير فرق كابيتال وسمول)، و [[if errorlevel 1]] (آخر أمر فشل؟). و [[not]] بعد if بيعكس. ولو أكتر من سطر: أقواس، و [[) else (]] لازم على نفس السطر بالظبط زي المثال.

كل برنامج بيخلص برقم: 0 نجح، وغيره فشل، والرقم بيتحفظ في errorlevel. [[if errorlevel 1]] معناها «الرقم 1 أو أكتر» مش «يساوي 1». ولمقارنة بالظبط: [[if %errorlevel% equ 1]] (والأنماط والفخاخ في درس %errorlevel% و !errorlevel!).

وفيه فخ اتمسك في المثال ده بالذات: بعض البرامج بترجع رقم سالب لما تفشل. npm على ويندوز بيرجّع [[-4058]] لما package.json مش موجود، و -4058 مش «1 أو أكتر»، فـ [[if errorlevel 1]] بتعتبره نجاح وتطبع Build OK. عشان كده المثال بيستخدم [[if %errorlevel% neq 0]] ([[neq]] يعني «مش بيساوي»)، ودي بتمسك أي رقم غير الصفر.

ليه [[call]] قبل npm؟ لأن npm على ويندوز نفسه ملف [[npm.cmd]]، وتشغيل bat من جوه bat من غير call بيسلّمه التحكم ومش بيرجع، فالسطور اللي بعده متتنفذش. نفس الحكاية مع yarn و pnpm و أي [[.cmd]] أو [[.bat]]. و [[exit /b 1]] بيخرج من السكربت برقم فشل، و [[exit 1]] من غير [[/b]] بيقفل نافذة CMD كلها.`,
          example: R`@echo off
if exist package.json (
    echo Node project
) else (
    echo Not a Node project
)

call npm run build
if %errorlevel% neq 0 (
    echo Build failed
    exit /b 1
)
echo Build OK`,
          try: "شغّله في فولدر من غير package.json.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** إيه اللي هيتطبع؟ [[if 10 gtr 9]] و [[if "10" gtr "9"]] و [[if 010 gtr 9]] و [[if Prod==prod]] و [[if /i Prod==prod]]. اكتب توقّعك وبعدين شغّلهم بـ [[(echo yes) else (echo no)]].`, done: R`[[10 gtr 9]] صح (أرقام)، و [["10" gtr "9"]] غلط (التنصيص خلاها مقارنة نصوص و [[1]] قبل [[9]])، و [[010 gtr 9]] غلط ([[010]] octal = 8)، و [[Prod==prod]] غلط، و [[/i]] صح.`, sol: R`~~~batch ifs.bat
@echo off
if 10 gtr 9 (echo 1 yes) else (echo 1 no)
if "10" gtr "9" (echo 2 yes) else (echo 2 no)
if 010 gtr 9 (echo 3 yes) else (echo 3 no)
if Prod==prod (echo 4 yes) else (echo 4 no)
if /i Prod==prod (echo 5 yes) else (echo 5 no)
~~~

~~~text الناتج
1 yes
2 no
3 no
4 no
5 yes
~~~

١. [[10 gtr 9]]: الاتنين أرقام، فمقارنة أرقام. صح.
٢. [["10" gtr "9"]]: التنصيص خلّاهم نصوص، والنصوص بتتقارن حرف حرف: [[1]] قبل [[9]]، فـ «10» أصغر. غلط.
٣. [[010 gtr 9]]: [[010]] بيتقري octal = 8. غلط.
٤. [[Prod==prod]]: [[==]] حساسة للحروف الكبيرة. غلط.
٥. [[/i]]: تجاهل الحالة. صح.

**الدرس:** متحطش أرقام بين تنصيص لو عايز مقارنة أرقام، ومتسيبش صفر في أول رقم جاي من اليوزر أو من [[%time%]].` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من [[if /?]] اعرف إزاي تفرّق بين فولدر وملف بـ [[if exist]]، وإزاي تسأل «المتغير موجود؟» من غير ما تقارن قيمته.`, done: R`[[if exist sub\]] بالـ backslash في الآخر صح للفولدر بس: [[sub is a folder]]، ونفسها على ملف طبعت [[afile is not a folder]]. و [[if defined PATH]] صح و [[if not defined NOPE]] صح.`, sol: R`~~~batch ex.bat
@echo off
if exist sub\ (echo sub is a folder) else (echo sub is not a folder)
if exist afile\ (echo afile is a folder) else (echo afile is not a folder)
if exist afile (echo afile exists)
if defined PATH echo PATH is defined
if not defined NOPE echo NOPE is not defined
~~~

~~~text الناتج (sub فولدر و afile ملف)
sub is a folder
afile is not a folder
afile exists
PATH is defined
NOPE is not defined
~~~

- **[[if exist sub\]]:** الـ backslash في الآخر معناها «جوه sub»، وده صح بس لو sub فولدر. [[if exist afile]] من غير backslash صح للملف والفولدر الاتنين.
- **[[if defined]]:** بيسأل «المتغير موجود؟» من غير [[%...%]]. ده أأمن من [[if "%X%"==""]] لأنه مبيتلخبطش لو القيمة فيها تنصيص.
- من [[if /?]]: [[IF DEFINED variable command]] موجود في قسم «command extensions»، والـ backslash مش مكتوب هناك صريح لكنه شغال (اتجرّب هنا).` },
            { lvl: 'تطبيق', t: R`**ابني:** [[grade.bat]] بياخد درجة ويطبع [[A]] (90 وأكتر) أو [[B]] (75) أو [[C]] (50) أو [[F]]، بسطر واحد فيه [[else if]] متسلسلة.`, done: R`[[grade.bat 95]] طبع [[A]] و [[grade.bat 75]] طبع [[B]] (الحد نفسه داخل بـ [[geq]]) و [[grade.bat 49]] طبع [[F]].`, sol: R`~~~batch grade.bat
@echo off
set /a g=%~1
if %g% geq 90 (echo A) else if %g% geq 75 (echo B) else if %g% geq 50 (echo C) else (echo F)
~~~

~~~text الناتج
> grade.bat 95 & grade.bat 75 & grade.bat 49 & grade.bat 50
A
B
F
C
~~~

- [[else if]] متسلسلة على سطر واحد: كل [[else]] لازم على نفس سطر القوس اللي قبله.
- [[geq]] = أكبر من أو يساوي، فـ 75 بالظبط = B و 50 بالظبط = C.
- **[[grade.bat 095]] وقع:** [[Invalid number.  Numeric constants are either decimal (17), hexadecimal (0x11), or octal (021).]] وبعدها [[90 was unexpected at this time.]] بكود 255. الصفر في الأول خلّاه octal، و 9 مش رقم octal، فـ [[g]] فضل فاضي والـ [[if]] باظ. شيل الأصفار من الأول لو الرقم جاي من مصدر مش مضمون (درس «08 و 09 مش أرقام»).` },
            { lvl: 'تطبيق', t: R`**مسألة:** [[leap.bat سنة]] بيطبع [[leap]] أو [[not leap]] ويخرج بـ 0 أو 1. القاعدة: بتقبل القسمة على 400، أو على 4 ومش على 100.`, done: R`[[2024]] و [[2000]] leap بكود 0، و [[1900]] و [[2023]] و [[2100]] not leap بكود 1. وترتيب الفحص اللي اشتغل: 400 الأول، بعدين 100، بعدين 4.`, sol: R`~~~batch leap.bat
@echo off
setlocal
set /a y=%~1, r400=y %% 400, r100=y %% 100, r4=y %% 4
if %r400%==0 (echo leap& exit /b 0)
if %r100%==0 (echo not leap& exit /b 1)
if %r4%==0 (echo leap& exit /b 0)
echo not leap
exit /b 1
~~~

~~~text الناتج
2024  leap      (exit 0)
2000  leap      (exit 0)
1900  not leap  (exit 1)
2023  not leap  (exit 1)
2100  not leap  (exit 1)
~~~

- **ترتيب الفحص:** 400 الأول (2000 كبيسة)، ثم 100 (1900 و 2100 لأ)، ثم 4 (2024 أيوه). لو 100 قبل 400، الـ 2000 هتطلع «not leap» (اتجرّب في التمرين اللي جاي).
- كل الحسابات في [[set /a]] واحد بالفواصل.
- كل شرط بيخرج على طول بـ [[exit /b]]، فمفيش [[else]] متداخلة.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[test-leap.bat]] فيه لستة حالات [[2024:0 1900:1 2000:0 2023:1 2100:1]] (السنة والكود المتوقّع)، بيشغّل [[leap.bat]] لكل حالة ويقارن [[%errorlevel%]] بالمتوقّع، ويطبع [[PASS]] أو [[FAIL ... got ... want ...]]، وفي الآخر العدد، ويخرج بـ 1 لو فيه فشل.`, done: R`طبع ٥ [[PASS]] و [[passed=5 failed=0]] وخرج بـ 0. ولما بدّلت ترتيب فحص 100 و 400 في [[leap.bat]] حالة [[2000]] بقت [[FAIL]] والكود 1: الاختبار مسك الغلطة.`, sol: R`~~~batch test-leap.bat
@echo off
setlocal enabledelayedexpansion
set /a pass=0, fail=0
for %%c in (2024:0 1900:1 2000:0 2023:1 2100:1) do (
  for /f "tokens=1,2 delims=:" %%y in ("%%c") do (
    call leap.bat %%y >nul
    if !errorlevel!==%%z (echo PASS %%y& set /a pass+=1) else (echo FAIL %%y got !errorlevel! want %%z& set /a fail+=1)
  )
)
echo passed=%pass% failed=%fail%
if %fail% gtr 0 exit /b 1
exit /b 0
~~~

~~~text الناتج
PASS 2024
PASS 1900
PASS 2000
PASS 2023
PASS 2100
passed=5 failed=0          (exit 0)
> (leap.bat: فحص 100 قبل 400)
PASS 2024
PASS 1900
FAIL 2000 got 1 want 0
PASS 2023
PASS 2100
passed=4 failed=1          (exit 1)
~~~

- [[for %%c in (2024:0 ...)]] بيلف على الحالات، و [[for /f "tokens=1,2 delims=:"]] بيفصل السنة عن الكود.
- [[!errorlevel!]] جوه البلوك (مش [[%errorlevel%]]): الكود اللي رجع من [[call leap.bat]] في **نفس** اللفة.
- [[call leap.bat %%y >nul]]: [[>nul]] بيخفي [[leap]] و [[not leap]]، فالناتج PASS و FAIL بس.
- الحالة اللي مسكت الغلطة هي 2000 بالظبط، فالاختبار لازم فيه حالة لكل قاعدة.` },
            { lvl: 'تحدي', t: R`**اشرحها:** [[if errorlevel 0 echo ok]] بيطبع [[ok]] دايمًا، حتى بعد أمر فشل. اكتب لزميلك في سطرين ليه، والسطر الصح.`, done: R`كتبت إن [[if errorlevel N]] معناها «الكود N أو أكتر»، وأي كود من صفر لفوق ≥ 0، فهي صح دايمًا. الصح [[if errorlevel 1]] أو [[if %errorlevel% neq 0]]، وجرّبت [[if errorlevel 0]] بعد أمر ناجح وبعد أمر فاشل وطبعت في الحالتين.`, sol: R`~~~batch el0.bat
@echo off
dir . >nul
if errorlevel 0 echo ok after success
dir nothing-here >nul 2>&1
if errorlevel 0 echo ok after failure
if errorlevel 1 echo errorlevel 1 caught the failure
~~~

~~~text الناتج
ok after success
ok after failure
errorlevel 1 caught the failure
~~~

~~~text الرد لزميلك
if errorlevel N معناها «الكود N أو أكتر»، وأي كود من صفر لفوق ≥ 0، فـ if errorlevel 0 صح دايمًا حتى بعد أمر فشل (السطر التاني فوق).
الصح: if errorlevel 1 (أي فشل) أو if %errorlevel% neq 0 على سطر لوحده.
~~~

(الأكواد السالبة زي اللي بيرجّعها winget أقل من صفر، فـ [[if errorlevel 0]] هتبقى غلط معاها و [[if errorlevel 1]] كمان. لو أداة بترجّع سالب، استخدم [[if %errorlevel% neq 0]].)` },
          ],
          flag: "script",
          deep: {
            why: R`سكربت بيكمّل بعد ما الـ build فشل بيرفع ملفات بايظة أو يمسح الأصل. if و errorlevel هما الطريقة الوحيدة في batch تقرر «لو نجح كمّل، لو فشل وقّف وقول»، وفيهم فخ call اللي بيخلي السكربت يخلص من غير ما تعرف ليه.`,
            how: R`[[if "%1"=="" (echo No arg & exit /b 1)]] بيتشيك لو argument فاضي.

[[if exist "file.txt" (...)]] بيتشيك وجود ملف.

[[if errorlevel 1 goto FAILED]] لو الأمر فشل انتقل لـ label. [[errorlevel]] هو الـ exit code.

Labels في batch: [[:LABEL]] سطر بيبدأ بـ :، و[[goto LABEL]] بينقل للـ label.

[[exit /b 0]] بيخرج من الـ batch (مش من CMD كله). [[exit /b 1]] بيطلع error.

وعلامات التنصيص مهمة حول القيم لو فيها مسافات: [[if "%1"=="value"]].`,
            when: "التحقق من arguments. التعامل مع errors. شروط في الـ automation.",
            mistakes: R`[[if errorlevel 1]] معناها «الـ errorlevel يساوي 1 أو أكبر». للتساوي بالظبط: [[if errorlevel 1 if not errorlevel 2]]. ومش بتمسك الأرقام السالبة، فبرنامج رجّع -4058 بيعدّي كأنه نجح؛ لفحص «فشل ولا لأ» [[if %errorlevel% neq 0]] أضمن.`
          },
          teach: R`## الفكرة

جزئين: الأول بيسأل «فيه [[package.json]] هنا؟» ويطبع حاجة على حسب الإجابة. والتاني بيشغّل [[npm run build]] ويقرر نجح ولا فشل من الـ exit code. اتجرب على ويندوز 11 (npm 11)، مرة في فولدر فاضي ومرة فيه package.json بـ script اسمه build.

---

## ١. [[if exist]] و [[else]]

~~~cmd
if exist package.json (
    echo Node project
) else (
    echo Not a Node project
)
~~~

- [[if exist package.json]]: الملف ده موجود في الفولدر الحالي؟
- الأقواس [[( )]]: لو عايز أكتر من سطر يتنفذ لما الشرط يتحقق.
- [[) else (]]: لازم على **نفس السطر** بالظبط كده. لو كتبت [[else]] في سطر لوحده، CMD بيعتبر الـ if خلص عند [[)]] ومش هيفهم [[else]].

وفيه أشكال تانية للشرط جربتها:

| الشرط | معناه |
|---|---|
| [[if not exist x]] | مش موجود ([[not]] بتعكس) |
| [[if /i "ABC"=="abc"]] | نصين زي بعض من غير فرق كابيتال وسمول (طبع same) |
| [[if 10 gtr 9]] | مقارنة أرقام: [[gtr]] أكبر من |
| [[if defined PATH]] | المتغير موجود |

---

## ٢. [[call npm run build]]

[[npm]] على ويندوز مش برنامج [[.exe]]، ده ملف [[npm.cmd]]، يعني batch زي ملفك. وقاعدة CMD: لو ملف bat شغّل ملف bat تاني **من غير** [[call]]، التحكم بيروح للتاني ومش بيرجع، فالسطور اللي بعده متتنفذش. [[call]] معناها «شغّله وارجعلي». نفس الكلام مع yarn و pnpm.

---

## ٣. exit code و [[%errorlevel%]]

كل برنامج لما يخلص بيسيب رقم: [[0]] نجح، وأي حاجة تانية فشل. CMD بيحطه في [[%errorlevel%]].

~~~cmd
if %errorlevel% neq 0 (
    echo Build failed
    exit /b 1
)
~~~

- [[neq]] من not equal: مش بيساوي. يعني «لو الرقم أي حاجة غير صفر».
- [[exit /b 1]]: اخرج من السكربت برقم 1، عشان اللي شغّله يعرف إنه فشل. و [[/b]] مهمة: من غيرها [[exit]] بيقفل نافذة CMD كلها.

### ليه مش [[if errorlevel 1]]؟

[[if errorlevel 1]] معناها «1 **أو أكتر**». و npm لما مبيلاقيش package.json بيرجّع رقم **سالب**:

~~~text الناتج في فولدر فاضي (مختصر، اتشغّل فعلًا)
Not a Node project
npm error code ENOENT
npm error errno -4058
npm error enoent Could not read package.json: Error: ENOENT: no such file or directory
Build failed
~~~

[[-4058]] مش «1 أو أكتر»، فـ [[if errorlevel 1]] كانت هتعدّيه وتطبع Build OK. [[neq 0]] بتمسك أي رقم غير الصفر، سالب أو موجب. و [[ENOENT]] اختصار Error NO ENTry، يعني الملف مش موجود.

---

## ٤. الحالة الناجحة

في فولدر فيه package.json فيه [[build]] بيطبع 42:

~~~text الناتج (اتشغّل فعلًا)
Node project

> build
> node -e console.log(42)

42
Build OK
~~~

السطرين اللي بيبدأوا بـ [[>]] npm هو اللي بيطبعهم: اسم الـ script والأمر اللي بيشغّله. و [[echo %errorlevel%]] بعد السكربت طبع 0، وفي الفولدر الفاضي 1.

---

## الخلاصة

| الجزء | بيعمل إيه |
|---|---|
| [[if exist f ( ) else ( )]] | شرط على وجود ملف، و [[) else (]] في سطر واحد |
| [[call x.cmd]] | شغّل batch تاني وارجع |
| [[%errorlevel%]] | exit code آخر أمر |
| [[neq 0]] | فشل، حتى لو الرقم سالب |
| [[exit /b 1]] | اخرج من السكربت بفشل من غير ما تقفل النافذة |`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[if exist]] بيسأل «الملف ده موجود في الفولدر الحالي؟». لو أيوه بينفّذ اللي جوه القوس. والقوس [[(]] لازم يبقى في نفس سطر [[if]]، لو نزّلته سطر لوحده CMD هيفتكر إن [[if]] مالهاش أمر.",
            "بيطبع إن ده مشروع Node، والسطر ده بيتنفّذ بس لو [[package.json]] موجود. المسافات في أول السطر للقراية بس، CMD مش بيهتم بيها.",
            "بيقفل قوس الـ if ويفتح قوس الـ else في نفس السطر. لازم [[) else (]] تبقى كده في سطر واحد: لو [[else]] نزلت سطر لوحدها بعد [[)]] هيطلع [['else' is not recognized]]، لأن الـ if خلصت عند القوس.",
            "بيطبع إن ده مش مشروع Node، وبيتنفّذ بس لو [[package.json]] مش موجود.",
            "بيقفل قوس الـ else، وبكده جملة الـ if كلها خلصت.",
            "[[npm]] على ويندوز ملف [[npm.cmd]]، يعني سكربت batch. لو ناديت سكربت batch من غير [[call]]، CMD بينقل التنفيذ ليه ومش بيرجع، فكل اللي تحت السطر ده مش هيتنفّذ. [[call]] بتشغّله وترجع تكمّل بعده.",
            "[[%errorlevel%]] فيه exit code آخر أمر، والصفر نجاح وأي رقم تاني فشل. [[neq]] = not equal، فالشرط «مش صفر» بيمسك الأرقام السالبة كمان، على عكس [[if errorlevel 1]] اللي معناها «١ أو أكتر» فبتفوّت [[-1]].",
            "بيطبع إن الـ build فشل، وده بيتنفّذ بس لو [[npm run build]] رجّع رقم غير الصفر.",
            "[[exit /b 1]] بيخرج من السكربت بس مش من نافذة CMD كلها (ده معنى [[/b]])، وبيرجّع [[1]] لأي حد شغّل السكربت، زي سكربت تاني أو CI، فيعرف إنه فشل. من غير [[/b]] النافذة اللي انت فاتحها هتتقفل.",
            "بيقفل قوس الـ if بتاعة الفشل.",
            "لو وصلنا هنا يبقى الـ build نجح (لأن الفشل خرج بـ [[exit /b 1]] قبل كده)، فبيطبع إنه تمام."
          ],
          sol: R`جربته على ويندوز 11 (npm 11). في فولدر من غير package.json هيطبع [[Not a Node project]]، وبعدين npm يطلع كذا سطر أولهم [[npm error code ENOENT]] وفيهم [[npm error errno -4058]] و [[Could not read package.json]]، وبعدين [[Build failed]]، والسكربت يخرج بـ 1 ([[echo %errorlevel%]] بعدها يطبع 1).

ولو رجّعت الفحص لـ [[if errorlevel 1 (]]: هتلاقي [[Build OK]] بعد كلام npm الأحمر، والسكربت يخرج بـ 0، لأن npm رجّع -4058. ده سبب [[neq 0]].

جرب تشيل [[call]]: هتلاقي كلام npm ظهر وبعدها السكربت خلص على طول من غير Build failed ولا Build OK، لأن npm نفسه ملف [[npm.cmd]]، وتشغيل bat من bat من غير call بيسلّمه التحكم ومش بيرجع. ولو استخدمت [[exit 1]] من غير [[/b]] هتتقفل نافذة CMD كلها.`
        },
        {
          cmd: "%errorlevel% و !errorlevel!",
          ref: [{ t: "Microsoft Learn: if", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/if" }, { t: "Microsoft Learn: setlocal", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/setlocal" }],
          title: "أنماط الـ exit code في batch",
          desc: R`كل برنامج بيخلص برقم (exit code): 0 نجح، وغيره فشل. CMD بيحطه في [[%errorlevel%]]. فيه ٣ طرق تفحصه، وكل واحدة ليها مكانها: [[if errorlevel 1]] (يعني 1 أو أكتر، درس if و errorlevel)، و [[if %errorlevel% neq 0]] (مقارنة بالرقم بالظبط: [[neq]] مش يساوي، و [[equ]] يساوي، و [[geq]] أكبر من أو يساوي، و [[lss]] و [[gtr]] و [[leq]])، و [[&&]] و [[||]] اللي بيشوفوا نجاح الأمر اللي قبلهم على طول.

الفخ الأكبر: جوه بلوك بين أقواس [[( )]]، [[%errorlevel%]] بيتفك مرة واحدة قبل ما البلوك يبدأ، فبيطبع القيمة القديمة. الحل [[setlocal enabledelayedexpansion]] و [[!errorlevel!]] بعلامات التعجب (نفس حكاية درس for و delayed expansion). والفخ التاني: مش كل أمر داخلي بيرجّع errorlevel لصفر لما ينجح، فافحص على طول بعد الأمر اللي يهمك.

[[call :check 5]] بينادي subroutine (درس call :label)، و [[exit /b 5]] جواها بيرجّع 5. و [[cmd /c exit 3]] طريقة تخلّي errorlevel يبقى رقم معيّن. و [[exit /b %errorlevel%]] في آخر السكربت بيعدّي الرقم للي شغّله. ومتكتبش أبدًا [[set errorlevel=0]]: ده بيعمل متغير عادي بنفس الاسم يغطّي على الحقيقي، وكل الفحوص بعده تكذب.`,
          example: R`@echo off
setlocal enabledelayedexpansion
dir nothing-here >nul 2>&1
echo errorlevel is %errorlevel%
if %errorlevel% neq 0 echo Failed with code %errorlevel%
(
    dir . >nul 2>&1
    echo inside block: %errorlevel% vs !errorlevel!
)
call :check 5
echo check returned %errorlevel%
mkdir demo 2>nul && echo created || echo already there
cmd /c exit 3
echo after cmd /c exit 3: %errorlevel%
exit /b %errorlevel%
:check
exit /b %1`,
          try: R`احفظه codes.bat وشغّله مرتين ورا بعض، وبعد كل مرة اكتب [[echo %errorlevel%]]. وبعدين ضيف [[set errorlevel=0]] بعد السطر التالت وشوف إيه اللي اتغير.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[set errorlevel=0]] وبعده [[dir nothing-here >nul 2>&1]] وبعده [[echo %errorlevel%]] و [[if errorlevel 1 echo real code is 1]]. وبعدين [[set errorlevel=]] وكرر.`, done: R`الأول طبع [[0]] بس [[if errorlevel 1]] طبع سطره: [[%errorlevel%]] بقى متغير عادي عملته انت وغطّى على الحقيقي، و [[if errorlevel]] بيقرا الكود الحقيقي. بعد [[set errorlevel=]] رجع يطبع [[1]]. يعني عمرك ما تعمل متغير اسمه errorlevel.`, sol: R`~~~batch elvar.bat
@echo off
set errorlevel=0
dir nothing-here >nul 2>&1
echo %errorlevel%
if errorlevel 1 echo real code is 1
set errorlevel=
dir nothing-here >nul 2>&1
echo %errorlevel%
~~~

~~~text الناتج
0
real code is 1
1
~~~

- [[set errorlevel=0]] عمل متغير **عادي** اسمه errorlevel، و [[%errorlevel%]] بقى بيقراه هو، فطبع 0 بعد أمر فاشل.
- [[if errorlevel 1]] مش متغير: بيقرا الكود الحقيقي، فمسك الفشل.
- [[set errorlevel=]] مسح المتغير، فـ [[%errorlevel%]] رجع يقرا الكود الحقيقي (1).
- نفس الكلام لـ [[%cd%]] و [[%date%]] و [[%time%]] و [[%random%]]: لو عملت متغير بالاسم ده، بيغطّي على القيمة الديناميكية.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** [[sub7.bat]] فيه [[@exit /b 7]]. من ملف تاني ناديه مرة بـ [[call sub7.bat]] وبعدها [[echo with call: %errorlevel%]]، ومرة [[sub7.bat]] من غير call وبعدها [[echo this line never runs]].`, done: R`طبع [[with call: 7]]، والسطر التاني مطبعش خالص، والسكربت كله خرج بكود [[7]]: من غير [[call]] CMD بيسلّم التحكّم للملف التاني ومش بيرجع. نفس الكلام مع [[npm]] و [[yarn]] لأنهم [[.cmd]].`, sol: R`~~~batch caller.bat
@echo off
call sub7.bat
echo with call: %errorlevel%
sub7.bat
echo this line never runs
~~~

~~~text الناتج
with call: 7
(exit 7)
~~~

- [[call sub7.bat]] شغّله ورجع، و [[%errorlevel%]] = 7.
- [[sub7.bat]] من غير [[call]]: CMD **سلّم** التحكّم للملف التاني، ولما خلص السكربت كله خلص. [[this line never runs]] متطبعتش، والسكربت خرج بكود 7.
- [[npm]] و [[yarn]] و [[pnpm]] و [[mvn]] و [[gradle]] على ويندوز ملفات [[.cmd]]، فـ [[npm run build]] من غير [[call]] في سكربت بيوقفه بعدها.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** جوه [[for]] على ٣ أوامر ([["dir ."]] و [["dir nothing-here"]] و [["cmd /c exit 3"]]) عايز تطبع كود كل واحد، فكتبت [[echo step -^> %errorlevel%]]. ليه الأرقام كلها زي بعض؟ صلّحه.`, done: R`[[%errorlevel%]] جوه البلوك اتفك مرة واحدة قبل اللوب. بعد [[setlocal enabledelayedexpansion]] و [[!errorlevel!]] طبع [[0]] ثم [[1]] ثم [[3]].`, sol: R`~~~batch loop1.bat
@echo off
for %%c in ("dir ." "dir nothing-here" "cmd /c exit 3") do (
  %%~c >nul 2>&1
  echo step %%~c -^> %errorlevel%
)
~~~

~~~text الناتج
step dir . -> 0
step dir nothing-here -> 0
step cmd /c exit 3 -> 0
~~~

البلوك كله (من [[(]] لـ [[)]]) بيتقري مرة واحدة قبل اللوب، و [[%errorlevel%]] اتفك وقتها لـ 0 في التلات لفات.

~~~batch loop2.bat
@echo off
setlocal enabledelayedexpansion
for %%c in ("dir ." "dir nothing-here" "cmd /c exit 3") do (
  %%~c >nul 2>&1
  echo step %%~c -^> !errorlevel!
)
~~~

~~~text الناتج
step dir . -> 0
step dir nothing-here -> 1
step cmd /c exit 3 -> 3
~~~

[[setlocal enabledelayedexpansion]] و [[!errorlevel!]]: بيتقري وقت تنفيذ كل سطر. و [[%%~c]] شال التنصيص من [["dir ."]] فاتنفّذ كأمر.` },
            { lvl: 'تحدي', t: R`**ابني:** نفس اللوب بس يحفظ أكبر كود في [[max]] ([[if !errorlevel! gtr !max! set max=!errorlevel!]])، ويطبع [[worst=]]، ويخرج بيه بـ [[exit /b !max!]]. وبعد ما يخلص اطبع [[%errorlevel%]] من النافذة.`, done: R`طبع [[step dir .  -> 0]] و [[step dir nothing-here -> 1]] و [[step cmd /c exit 3 -> 3]] و [[worst=3]]، و [[echo %errorlevel%]] في النافذة بعده [[3]]: السكربت كمّل كل الخطوات ورجّع أسوأ نتيجة، زي ما CI بيحتاج.`, sol: R`~~~batch worst.bat
@echo off
setlocal enabledelayedexpansion
set max=0
for %%c in ("dir ." "dir nothing-here" "cmd /c exit 3") do (
  %%~c >nul 2>&1
  echo step %%~c -^> !errorlevel!
  if !errorlevel! gtr !max! set max=!errorlevel!
)
echo worst=!max!
exit /b !max!
~~~

~~~text الناتج
step dir . -> 0
step dir nothing-here -> 1
step cmd /c exit 3 -> 3
worst=3
> echo %errorlevel%
3
~~~

- [[if !errorlevel! gtr !max!]]: لازم يتقري **قبل** أي أمر تاني يغيّر الكود. [[echo]] مبيغيّرش، فهنا سليم.
- [[exit /b !max!]]: السكربت كمّل كل الخطوات ورجّع أسوأ كود، زي ما CI محتاج: يشوف كل الأخطاء مرة واحدة، والبناء يتعلّم «فشل».
- **فخ:** [[exit /b %max%]] بعد البلوك كانت هتشتغل برضه (برّه الأقواس). بس لو حطيتها جوه [[if]] أو بلوك، لازم [[!max!]].` },
            { lvl: 'تحدي', t: R`**اشرحها:** اكتب جدول ٣ صفوف لزميلك: إمتى تكتب [[if errorlevel 1]]، وإمتى [[%errorlevel%]]، وإمتى [[!errorlevel!]]، ومثال سطر لكل واحد من الأمثلة اللي فوق.`, done: R`الجدول فيه: [[if errorlevel 1]] (أي فشل، وأأمن حاجة لأنها مبتتغطّاش بمتغير)، و [[%errorlevel%]] (برا الأقواس، لما تحتاج الرقم نفسه)، و [[!errorlevel!]] (جوه [[(...)]] أو [[for]] مع delayed expansion)، وكل مثال منقول من ملف اشتغل.`, sol: R`| الشكل | إمتى | مثال اشتغل |
|---|---|---|
| [[if errorlevel 1]] | أي فشل، في أي مكان (حتى جوه بلوك)، ومبيتغطّاش بمتغير اسمه errorlevel | [[if errorlevel 1 echo real code is 1]] في elvar.bat طبع رغم [[set errorlevel=0]] |
| [[%errorlevel%]] | برّه الأقواس، على سطر لوحده بعد الأمر، لما محتاج الرقم نفسه | [[echo with call: %errorlevel%]] في caller.bat طبع 7 |
| [[!errorlevel!]] | جوه [[( ... )]] أو [[for]]، مع [[setlocal enabledelayedexpansion]] | [[echo step %%~c -^> !errorlevel!]] في loop2.bat طبع 0 و 1 و 3 |

- **غلط:** [[%errorlevel%]] جوه بلوك (loop1.bat طبع 0 تلات مرات)، أو على نفس سطر الأمر بعد [[&]].
- **غلط:** [[if errorlevel 0]] (صح دايمًا، el0.bat).` },
          ],
          flag: "script",
          deep: {
            why: "سكربت batch بيكمّل بعد ما خطوة فشلت ممكن يرفع build بايظ أو يمسح الأصل بعد نسخة فاشلة. والـ errorlevel في CMD فيه مفاجآت كتير: قيمته قديمة جوه الأقواس، وأوامر بتسيبه زي ما هو، و if errorlevel معناها «أكبر من أو يساوي».",
            how: R`[[if errorlevel N]]: صح لو الرقم N أو أكتر. قديمة بس بتشتغل جوه الأقواس من غير delayed expansion، لأنها بتقرا القيمة وقت التنفيذ. [[if not errorlevel 1]] يعني نجح، بس خلي بالك من الأرقام السالبة: npm بيرجّع -4058 لما package.json مش موجود، و -4058 مش «1 أو أكتر»، فـ [[if errorlevel 1]] بتعديه كأنه نجاح (جربتها). [[neq 0]] و [[||]] بيمسكوه.

[[%errorlevel%]]: الرقم وقت قراية السطر. ممتاز بره الأقواس. جوه [[( )]] أو for استخدم [[!errorlevel!]].

[[&&]] و [[||]]: بيشوفوا نتيجة الأمر اللي قبلهم مباشرة، فمش بيتأثروا بقيمة قديمة. أنضف حاجة لسطر واحد: [[call npm run build || goto :fail]].

أرقام خاصة: robocopy من 0 لـ 7 نجاح و 8 وطالع فشل، فافحص [[if %errorlevel% geq 8]]. و [[choice]] بيرجع رقم الاختيار. و [[findstr]] بيرجع 1 لو ملقاش، وده مش «error».

أوامر بتسيب errorlevel زي ما هو لما تنجح (حسب الأمر)، فقيمة قديمة من فشل قبلها ممكن تفضل. عشان كده افحص بعد الأمر على طول، أو صفّره قبله بـ [[ver >nul]] (أمر بيرجّع 0 دايمًا).

[[exit /b N]] جوه subroutine بيرجع للي ناداها برقم N، وفي آخر السكربت بيخرج منه. و [[exit N]] من غير [[/b]] بيقفل CMD كله، والنافذة تختفي لو انت فاتحها.

البرامج الخارجية بتحط exit code بتاعها: [[node -e "process.exit(4)"]] وبعدين [[echo %errorlevel%]] بيطبع 4.`,
            when: "بعد كل أمر مهم في أي سكربت: build، نسخ، git push، تسطيب.",
            mistakes: R`[[%errorlevel%]] جوه if أو for بقيمته القديمة. أو [[set errorlevel=...]]. أو [[if errorlevel 0]] (صح مع أي رقم مش سالب، فمش بتفرّق بين النجاح والفشل). أو تفحص بعد [[echo]] أو أمر تاني اتنفذ بعد الأمر اللي يهمك. أو [[robocopy ... || goto :fail]] فينط للفشل وهو ناجح.`
          },
          teach: R`## الفكرة

المثال بيخلّي errorlevel ياخد أرقام مختلفة عن قصد، وبيقراه بكذا طريقة، عشان تشوف إمتى كل طريقة بتكدب. اتجرب على ويندوز 11 من CMD، والسكربت اتشغّل مرتين ورا بعض.

---

## ١. [[setlocal enabledelayedexpansion]]

بيفعّل طريقة تانية لقراية المتغيرات: [[!X!]] بعلامات تعجب. هنحتاجها في الخطوة ٣.

---

## ٢. أمر بيفشل، ونقرا الرقم

~~~cmd
dir nothing-here >nul 2>&1
echo errorlevel is %errorlevel%
if %errorlevel% neq 0 echo Failed with code %errorlevel%
~~~

- [[dir nothing-here]]: اعرض فولدر مش موجود، فهيفشل.
- [[>nul]]: ارمي الناتج العادي. [[nul]] «جهاز» في ويندوز بيبلع أي حاجة.
- [[2>&1]]: ابعت الأخطاء (رقمها 2) لنفس مكان الناتج العادي (رقمه 1)، يعني nul برضه. فالأمر بيفشل في صمت.
- [[neq]]: مش بيساوي.

~~~text الناتج (اتشغّل فعلًا)
errorlevel is 1
Failed with code 1
~~~

---

## ٣. الفخ: جوه الأقواس

~~~cmd
(
    dir . >nul 2>&1
    echo inside block: %errorlevel% vs !errorlevel!
)
~~~

[[dir .]] (الفولدر الحالي) هينجح فالرقم يبقى 0. بس:

~~~text الناتج (اتشغّل فعلًا)
inside block: 1 vs 0
~~~

ليه [[%errorlevel%]] لسه 1؟ CMD بيقرا البلوك اللي بين الأقواس **كله مرة واحدة**، ويبدّل كل [[%X%]] بقيمته **ساعتها**، قبل ما ينفّذ أي سطر جوه. وساعتها الرقم كان 1. أما [[!errorlevel!]] فبيتقري وقت تنفيذ السطر نفسه، بعد ما [[dir .]] نجح، فطلع 0.

---

## ٤. subroutine بترجّع رقم

~~~cmd
call :check 5
echo check returned %errorlevel%
...
:check
exit /b %1
~~~

[[call :check 5]] بينط لـ label اسمه [[:check]] وبيبعتله 5. جواها [[%1]] = 5، و [[exit /b %1]] بيرجع للي ناداها برقم 5 (درس call :label).

~~~text الناتج (اتشغّل فعلًا)
check returned 5
~~~

---

## ٥. [[&&]] و [[||]]

~~~cmd
mkdir demo 2>nul && echo created || echo already there
~~~

[[&&]] شغّل اللي بعدها لو اللي قبلها نجح، و [[||]] لو فشل. و [[2>nul]] بيخفي رسالة الـ error بتاعة mkdir. أول تشغيلة طبع [[created]]، والتانية [[already there]] لأن الفولدر بقى موجود.

---

## ٦. [[cmd /c exit 3]] وآخر السكربت

~~~cmd
cmd /c exit 3
echo after cmd /c exit 3: %errorlevel%
exit /b %errorlevel%
~~~

[[cmd /c]] بيفتح CMD صغير ينفّذ الأمر ويقفل، و [[exit 3]] جواه بيقفله برقم 3. فالطريقة دي بتخلّي errorlevel أي رقم انت عايزه. والسطر الأخير بيخرج من السكربت بنفس الرقم، عشان اللي شغّله يشوفه.

~~~text الناتج كله (اتشغّل فعلًا)
errorlevel is 1
Failed with code 1
inside block: 1 vs 0
check returned 5
created
after cmd /c exit 3: 3
~~~

و [[echo %errorlevel%]] بعد السكربت طبع 3.

---

## الخلاصة

| الطريقة | بتقرا إيه | خلي بالك |
|---|---|---|
| [[%errorlevel%]] | القيمة وقت قراية السطر أو البلوك | قديمة جوه [[( )]] |
| [[!errorlevel!]] | القيمة وقت التنفيذ | محتاجة [[enabledelayedexpansion]] |
| [[if errorlevel 1]] | 1 **أو أكتر** | مش بتمسك الأرقام السالبة |
| [[&&]] / [[||]] | الأمر اللي قبلها على طول | |
| [[exit /b N]] | ارجع أو اخرج برقم N | |

ومتكتبش [[set errorlevel=0]] أبدًا: بيعمل متغير عادي بنفس الاسم بيغطي على الحقيقي (اللي حصل في الـ sol).`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[setlocal]] بيخلي المتغيرات اللي السكربت بيعملها تتمسح لما يخلص، و [[enabledelayedexpansion]] بيشغّل الكتابة [[!var!]] اللي بتتقري وقت تنفيذ الأمر نفسه، مش وقت قراية السطر. من غيرها [[!errorlevel!]] تحت هتتطبع كلام زي ما هي.",
            "[[dir]] على اسم مش موجود بيفشل وبيحط [[errorlevel]] بـ [[1]]. و [[>nul]] بيرمي الناتج العادي، و [[2>&1]] بيبعت الأخطاء لنفس المكان، فمفيش حاجة بتظهر على الشاشة. الهدف هنا بس إننا نجيب فشل.",
            "بيطبع [[errorlevel is 1]]: الرقم اللي سابه [[dir]] اللي فشل. [[echo]] نفسها مش بتغيّر الـ errorlevel.",
            "[[neq]] = not equal، فالشرط «الرقم مش صفر» يعني الأمر اللي فات فشل. السطر كله بيتقري مرة واحدة قبل التنفيذ، فـ [[%errorlevel%]] في الشرط وفي الرسالة الاتنين بيبقوا [[1]]: بيطبع [[Failed with code 1]].",
            "بيفتح بلوك: كل الأوامر لحد القوس المقفول CMD بيقراها مرة واحدة كأنها سطر واحد، ويبدّل كل [[%...%]] فيها بقيمتها في اللحظة دي، قبل ما ينفّذ أي حاجة جواها.",
            "[[dir .]] على الفولدر الحالي بينجح، فالـ errorlevel الحقيقي بيبقى [[0]]. والـ [[>nul 2>&1]] عشان ميطبعش لستة الملفات.",
            "بيطبع [[inside block: 1 vs 0]]: [[%errorlevel%]] اتبدّل بـ [[1]] وقت قراية البلوك، قبل ما [[dir .]] يشتغل، أما [[!errorlevel!]] اتقري وقت تنفيذ الـ echo فجاب [[0]] الحقيقي. ده سبب إن [[if %errorlevel%]] جوه لوب أو بلوك بيدّيك رقم قديم.",
            "بيقفل البلوك اللي اتفتح فوق.",
            "[[call :check 5]] بينط للـ label [[:check]] كأنه دالة، وبيبعتله [[5]] كـ argument يوصل جواه في [[%1]]، ولما الـ label يعمل [[exit /b]] بيرجع يكمّل من السطر اللي بعد الـ call. من غير [[call]]، [[goto]] كان هينط ومش هيرجع.",
            "بيطبع [[check returned 5]]: [[exit /b 5]] جوه الـ subroutine حط الرقم في [[errorlevel]]، وده الطريقة اللي الـ subroutine بترجّع بيها نتيجة.",
            "[[2>nul]] بيخفي رسالة الخطأ لو الفولدر موجود. [[&&]] بيشغّل اللي بعده بس لو mkdir نجح، و [[||]] بيشغّل اللي بعده بس لو اللي قبله فشل. فأول تشغيل يطبع [[created]] والتاني [[already there]] من غير ما تكتب if.",
            "[[cmd /c exit 3]] بيفتح CMD صغير جوه السكربت يخرج فورًا برقم [[3]]، فالـ errorlevel يبقى 3. طريقة سريعة تجرّب بيها السكربت لو أمر فشل برقم معين من غير ما تحتاج أمر بيفشل بجد.",
            "بيطبع [[after cmd /c exit 3: 3]]، يعني الرقم وصل للسكربت الأب.",
            "بيخرج من السكربت ويرجّع آخر errorlevel (هنا 3) لاللي شغّله، فسكربت تاني أو CI يعرف النتيجة. [[/b]] بيخلي الخروج من السكربت بس مش من النافذة. والسطر ده كمان بيمنع التنفيذ إنه ينزل لـ [[:check]] اللي تحته.",
            "label اسمه [[check]]: المكان اللي [[call :check]] بينط عليه. بنحطه بعد [[exit /b]] عشان السكربت ميدخلوش لوحده وهو بيمشي سطر سطر.",
            "[[exit /b %1]] بيخرج من الـ subroutine بس (مش من السكربت كله لأنها اتنادت بـ call) وبيحط الـ argument اللي اتبعت لها ([[5]]) في [[errorlevel]]، فده «الـ return» بتاعها."
          ],
          sol: R`جربته على ويندوز 11: [[errorlevel is 1]] و [[Failed with code 1]] و [[inside block: 1 vs 0]] و [[check returned 5]] و [[created]] (أول مرة) و [[after cmd /c exit 3: 3]]، و [[echo %errorlevel%]] بعد السكربت [[3]]. في التشغيلة التانية [[already there]] بدل created، لأن الفولدر demo موجود.

مع [[set errorlevel=0]]: سطر [[Failed with code]] اختفى، وكل [[%errorlevel%]] بعدها بقى 0 حتى بعد [[call :check 5]] و [[cmd /c exit 3]]، وحتى [[!errorlevel!]] طبع 0 ([[inside block: 0 vs 0]])، والسكربت خرج بـ 0 بدل 3، لأن المتغير اللي انت عملته بقى بيغطي على القيمة الحقيقية. [[if errorlevel]] (من غير علامات النسبة) هي اللي لسه بتقرا الحقيقي. امسح السطر ده، أو [[set errorlevel=]] من غير قيمة تشيله.`
        },
        {
          cmd: "setlocal / endlocal",
          ref: [{ t: "Microsoft Learn: setlocal", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/setlocal" }, { t: "Microsoft Learn: endlocal", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/endlocal" }],
          title: "خلّي متغيرات السكربت متطلعش بره",
          desc: R`أي [[set]] جوه ملف bat بيفضل في نافذة CMD بعد ما السكربت يخلص، فالسكربت ممكن يبوّظ متغيرات زي PATH أو يسيب زبالة. [[setlocal]] بيبدأ «منطقة» جديدة: أي متغير يتعمل أو يتغيّر بعدها بيرجع زي ما كان أول ما توصل [[endlocal]] أو السكربت يخلص. عشان كده [[setlocal]] في أول أي سكربت عادة كويسة.

في المثال: COLOR كان blue، اتغيّر لـ red جوه المنطقة، و TEMPVAR اتعمل، وبعد [[endlocal]] COLOR رجع blue و TEMPVAR اختفى. و [[[%TEMPVAR%]]] بيطبع [[[]]] فاضية لأن المتغير مش موجود (جوه ملف bat المتغير الناقص بيبقى فاضي).

طب لو عايز نتيجة واحدة تعدّي؟ الحيلة في السطر قبل الأخير: [[endlocal & set RESULT=%RESULT%]]. CMD بيفك [[%RESULT%]] للسطر كله قبل ما ينفّذه (لسه 42)، وبعدين ينفّذ endlocal، وبعدين set بالقيمة اللي اتفكت. و [[setlocal]] كمان بياخد إضافات: [[enabledelayedexpansion]] (درس for و delayed expansion) و [[enableextensions]].`,
          example: R`@echo off
set COLOR=blue
setlocal
set COLOR=red
set TEMPVAR=123
echo inside: %COLOR% %TEMPVAR%
endlocal
echo outside: %COLOR% [%TEMPVAR%]
setlocal
set RESULT=42
endlocal & set RESULT=%RESULT%
echo kept: %RESULT%`,
          try: R`شغّله من CMD مفتوح، وبعده اكتب [[echo %COLOR% %TEMPVAR% %RESULT%]]. وبعدين امسح أول [[setlocal]] وشغّل تاني من نافذة جديدة وقارن.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[setlocal]] مش بيحفظ المتغيرات بس. ملف بيعمل [[cd /d "%~dp0"]] وبعده [[setlocal]] و [[cd sub]] و [[endlocal]] وبعده [[echo %cd%]]. انت فين في الآخر؟`, done: R`رجعت لفولدر السكربت مش [[sub]]: [[endlocal]] بيرجّع الفولدر الحالي كمان. يعني سكربت أوله [[setlocal]] ميسيبكش في فولدر غريب لما يخلص.`, sol: R`~~~batch sl1.bat
@echo off
cd /d "%~dp0"
setlocal
cd sub
echo inside: %cd%
endlocal
echo after endlocal: %cd%
~~~

~~~text الناتج
inside: C:\scratch\u13\sub
after endlocal: C:\scratch\u13
~~~

[[setlocal]] بيحفظ المتغيرات **والفولدر الحالي**، و [[endlocal]] بيرجّعهم. فسكربت أوله [[setlocal]] بيرجّعك مكانك لما يخلص، حتى لو عمل [[cd]] جوه. (لو السكربت خلص من غير [[endlocal]]، CMD بيعمله لوحده في آخر الملف.)` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** دالة [[:square]] فيها [[setlocal]] و [[set /a OUT=%1*%1]] و [[endlocal]]، وبعد [[call :square 9]] الـ [[OUT]] فاضي. صلّحها من غير ما تشيل [[setlocal]].`, done: R`القديمة طبعت [[bad: []]] والمصلّحة بـ [[endlocal & set "OUT=%v%"]] طبعت [[good: [81]]]: السطر ده بيتفك كله قبل ما [[endlocal]] تمسح [[v]]، فالقيمة بتعدّي.`, sol: R`~~~batch square.bat
@echo off
call :bad 9
echo bad: [%OUT%]
call :good 9
echo good: [%OUT%]
exit /b
:bad
setlocal
set /a OUT=%1*%1
endlocal
exit /b
:good
setlocal
set /a v=%1*%1
endlocal & set "OUT=%v%"
exit /b
~~~

~~~text الناتج
bad: []
good: [81]
~~~

- **[[:bad]]:** [[OUT]] اتعمل جوه [[setlocal]]، و [[endlocal]] مسحه.
- **[[:good]]:** [[endlocal & set "OUT=%v%"]] على سطر واحد. CMD بيفك [[%v%]] لـ [[81]] وقت قراية السطر، **قبل** ما [[endlocal]] تشتغل وتمسح [[v]]. فاللي اتنفّذ فعلًا: [[endlocal & set "OUT=81"]]، و [[OUT]] اتعمل بعد [[endlocal]] فعدّى.
- ده من المرات النادرة اللي فك [[%...%]] وقت القراية بيبقى ميزة مش فخ.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** ملف بيغيّر [[PATH]] لنفسه بس: [[setlocal]] و [[set "PATH=%~dp0tools;%PATH%"]] وبيشغّل أداة من [[tools]]، وبعد ما يخلص اكتب في نفس النافذة [[where mytool]].`, done: R`جوه السكربت الأداة اشتغلت، وبعده [[where mytool]] طبع [[INFO: Could not find files for the given pattern(s).]]: الـ PATH رجع زي ما كان من غير ما تكتب حاجة.`, sol: R`~~~batch usetool.bat
@echo off
setlocal
set "PATH=%~dp0tools;%PATH%"
call mytool
~~~

~~~batch tools\mytool.bat
@echo mytool ran from %~dp0
~~~

~~~text الناتج
> usetool.bat
mytool ran from C:\scratch\u13\tools\
> where mytool
INFO: Could not find files for the given pattern(s).
~~~

- جوه السكربت، [[tools]] في أول الـ PATH، فـ [[call mytool]] لقاه.
- بعد السكربت، [[where mytool]] ملقاهوش: الـ PATH رجع زي ما كان من غير ما تكتب حاجة، لأن [[setlocal]] حفظه.
- [[%~dp0tools]] بالمسار الكامل، فبيشتغل من أي فولدر.
- [[call mytool]] مش [[mytool]] لأنه [[.bat]] (تمرين ٢ في الدرس اللي فات).` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** loop بتعمل [[setlocal]] ٤٠ مرة من غير [[endlocal]] ([[set /a i+=1]] و [[if %i% lss 40 goto again]]). هيحصل إيه؟ وهل [[if errorlevel 1]] بعد [[setlocal]] بيمسك المشكلة؟`, done: R`اتطبع [[Maximum setlocal recursion level reached.]] ٨ مرات (يعني الحد ٣٢ في الملف الواحد) والـ loop كمّلت لـ [[reached 40]]، و [[if errorlevel 1]] بعد [[setlocal]] الفاشل مطبعش حاجة. فاللوب اللي فيها [[setlocal]] لازم تقفل كل واحد بـ [[endlocal]] جوه نفس اللفة.`, sol: R`~~~batch deep.bat
@echo off
set i=0
:again
setlocal
if errorlevel 1 echo errorlevel caught it
set /a i+=1
if %i% lss 40 goto again
echo reached %i%
~~~

~~~text الناتج
Maximum setlocal recursion level reached.
Maximum setlocal recursion level reached.
Maximum setlocal recursion level reached.
Maximum setlocal recursion level reached.
Maximum setlocal recursion level reached.
Maximum setlocal recursion level reached.
Maximum setlocal recursion level reached.
Maximum setlocal recursion level reached.
reached 40
~~~

- الرسالة ٨ مرات من ٤٠ = أول ٣٢ [[setlocal]] اشتغلوا، والباقي فشل. الحد ٣٢ في الملف الواحد.
- **[[if errorlevel 1]] بعد [[setlocal]] الفاشل مطبعش حاجة:** [[setlocal]] مبيغيّرش errorlevel لما يفشل. فمفيش طريقة سهلة تعرف من السكربت.
- واللوب كمّلت لحد 40، بس بعد الـ ٣٢ أي متغير بيتعمل مش محمي.
- **القاعدة:** [[setlocal]] جوه لوب لازم معاه [[endlocal]] في نفس اللفة. أو حطه مرة واحدة في أول السكربت.` },
          ],
          flag: "script",
          deep: {
            why: R`سكربت عدّل PATH مؤقتًا عشان يشغّل أداة، أو عمل متغيرات اسمها زي FILE و N و COUNT، وانت شغّلته من نافذة CMD مفتوحة. بعد ما يخلص، كل ده فاضل في النافذة، والسكربت اللي بعده يلاقي COUNT قيمته 7 مش فاضي. setlocal بيمنع ده.`,
            how: R`[[setlocal]] بيحفظ نسخة من كل متغيرات البيئة والفولدر الحالي، و [[endlocal]] بيرجّعهم. يعني [[cd]] جوه المنطقة كمان بيرجع.

لو نسيت [[endlocal]]، CMD بيعملها لوحده في آخر الملف (أو في آخر subroutine اتنادت بـ call). فـ [[setlocal]] في أول السكربت من غير endlocal خالص كفاية في أغلب الحالات.

ممكن تعمل setlocal جوه setlocal (لحد 32 مستوى)، وكل endlocal بيقفل آخر واحد.

حيلة [[endlocal & set]]: بتشتغل لأن [[%VAR%]] بتتفك للسطر كله مرة واحدة قبل التنفيذ. ودي الطريقة الرسمية تقريبًا ترجّع بيها قيمة من subroutine (درس call :label). ولو القيمة فيها رموز زي [[&]]، حط [["RESULT=%RESULT%"]] بين علامات تنصيص.

[[setlocal enabledelayedexpansion]] بيفعّل [[!VAR!]]، و [[setlocal disabledelayedexpansion]] بيقفلها. خلي بالك إن مع delayed expansion أي [[!]] في أسامي الملفات أو النصوص بتتاكل.`,
            when: "أول سطر بعد @echo off في أي سكربت بيعمل متغيرات، وفي كل subroutine عايزة متغيرات مؤقتة.",
            mistakes: R`تعمل setlocal وتحاول تطلّع نتيجة بـ set عادي جوه المنطقة فتختفي. أو تحط [[cd]] لمكان جوه setlocal وتتوقع الترمنال يفضل هناك. أو تفعّل enabledelayedexpansion على السكربت كله وتشتغل على أسامي ملفات فيها [[!]]. أو تكتب [[endlocal]] ثم [[set RESULT=%RESULT%]] في سطرين، فالقيمة تضيع.`
          },
          teach: R`## الفكرة

أي [[set]] في ملف bat بيفضل عايش في نافذة CMD بعد ما السكربت يخلص. [[setlocal]] بيفتح «منطقة» مؤقتة، و [[endlocal]] بيقفلها ويرجّع كل المتغيرات زي ما كانت. اتجرب على ويندوز 11، والسكربت اتنادى من سكربت تاني بـ [[call]] عشان أشوف إيه اللي فضل بعده.

---

## ١. متغير قبل المنطقة

~~~cmd
set COLOR=blue
~~~

ده قبل أي [[setlocal]]، فهيفضل في النافذة بعد السكربت.

---

## ٢. جوه المنطقة

~~~cmd
setlocal
set COLOR=red
set TEMPVAR=123
echo inside: %COLOR% %TEMPVAR%
~~~

[[setlocal]] بياخد «صورة» من كل المتغيرات دلوقتي. وبعدها COLOR اتغيّر و TEMPVAR اتعمل:

~~~text الناتج (اتشغّل فعلًا)
inside: red 123
~~~

---

## ٣. [[endlocal]]: رجّع الصورة

~~~cmd
endlocal
echo outside: %COLOR% [%TEMPVAR%]
~~~

~~~text الناتج (اتشغّل فعلًا)
outside: blue []
~~~

COLOR رجع blue، و TEMPVAR اختفى. والأقواس المربعة حوالين [[%TEMPVAR%]] مجرد حروف بتتطبع، حطيتها عشان تشوف إن القيمة فاضية (جوه ملف bat المتغير الناقص بيبقى ولا حاجة).

---

## ٤. طب لو عايز نتيجة واحدة تعدّي؟

~~~cmd
setlocal
set RESULT=42
endlocal & set RESULT=%RESULT%
echo kept: %RESULT%
~~~

السطر التالت فيه حيلة. CMD بيعمل الحاجات دي بالترتيب ده:

| الخطوة | اللي بيحصل | السطر بقى |
|---|---|---|
| ١ | يبدّل كل [[%X%]] في السطر كله، و RESULT لسه 42 | [[endlocal & set RESULT=42]] |
| ٢ | ينفّذ [[endlocal]]، فـ RESULT يختفي | |
| ٣ | ينفّذ [[set RESULT=42]] بالرقم اللي اتكتب في الخطوة ١ | |

و [[&]] معناها «نفّذ الأمرين ورا بعض». لو كتبتهم في سطرين، السطر التاني هيتقري بعد ما RESULT اختفى، فيطلع فاضي (جربتها).

~~~text الناتج (اتشغّل فعلًا)
kept: 42
~~~

---

## ٥. اللي فضل بعد السكربت

ناديت السكربت من سكربت تاني، وبعده [[echo after: %COLOR% %TEMPVAR% %RESULT%]]:

~~~text الناتج
after: blue  42
~~~

COLOR = blue (اتعمل بره المنطقة)، TEMPVAR فاضي (المسافتين جنب بعض)، RESULT = 42 (عدّى بالحيلة).

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[setlocal]] | ابدأ منطقة: أي تغيير في المتغيرات (والفولدر الحالي) مؤقت |
| [[endlocal]] | ارجع زي ما كنت. ولو نسيته، CMD بيعمله في آخر الملف |
| [[endlocal & set X=%X%]] | عدّي قيمة واحدة لبره |

عشان كده [[setlocal]] كتاني سطر بعد [[@echo off]] عادة كويسة.`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "بيعمل COLOR بقيمة [[blue]] قبل أي [[setlocal]]، فده متغير عادي هيفضل في النافذة. بنستخدمه نشوف هل التغيير اللي جاي هيبوّظه ولا لأ.",
            "بيبدأ «منطقة»: CMD بياخد نسخة من كل المتغيرات دلوقتي، وأي [[set]] بعد كده بيتعمل على النسخة. لما المنطقة تتقفل النسخة بتترمي والقيم القديمة ترجع. وكمان أي [[cd]] جوه المنطقة بيرجع لمكانه.",
            "بيغيّر COLOR لـ [[red]]، بس التغيير ده جوه المنطقة بس.",
            "بيعمل متغير جديد [[TEMPVAR]] مكانش موجود قبل المنطقة. ده هيختفي خالص لما المنطقة تتقفل.",
            "بيطبع [[inside: red 123]]: جوه المنطقة شايفين القيم الجديدة عادي.",
            "بيقفل المنطقة: COLOR بيرجع [[blue]] و TEMPVAR بيتمسح، كأن السطور اللي بينهم محصلتش. ولو نسيت [[endlocal]]، CMD بيقفلها لوحده لما السكربت يخلص.",
            "بيطبع «outside: blue» وبعدها قوسين مربعين فاضيين: COLOR رجع لقيمته القديمة و TEMPVAR اتمسح. الأقواس المربعة حوالين [[%TEMPVAR%]] في المثال عشان الفاضي يبان، من غيرها مش هتعرف هو فاضي ولا مطبوع مسافة.",
            "بيبدأ منطقة تانية عشان نجرّب نطلّع منها قيمة واحدة بس.",
            "بيعمل RESULT بـ [[42]] جوه المنطقة، ودي القيمة اللي عايزينها تفضل بعد ما المنطقة تتقفل.",
            "الحيلة: CMD بيبدّل [[%RESULT%]] بـ [[42]] وقت قراية السطر كله، قبل ما أي حاجة فيه تتنفّذ. بعدين [[endlocal]] بيمسح RESULT، و [[&]] بيشغّل [[set RESULT=42]] بعده بالقيمة اللي اتحفظت في السطر. لو كتبتهم في سطرين، السطر التاني هيلاقي RESULT اتمسح.",
            "بيطبع [[kept: 42]]، يعني القيمة عدّت من المنطقة لبرّه وباقي متغيرات المنطقة اتمسحت."
          ],
          sol: R`جربته على ويندوز 11 من CMD مفتوح: [[inside: red 123]] و [[outside: blue []]] و [[kept: 42]]. وبعد ما خلص، [[echo %COLOR% %TEMPVAR% %RESULT%]] في نفس النافذة طبع [[blue %TEMPVAR% 42]]: COLOR فاضل blue لأن السطر التاني كان قبل أي setlocal، و TEMPVAR مش موجود (فالشاشة بتطبعه زي ما هو)، و RESULT عدّى بالحيلة.

لما شلت أول [[setlocal]]: [[outside: red [123]]]، وفي النافذة بعدها [[red 123 42]]. كل حاجة السكربت عملها فضلت في النافذة. وجربت كمان [[endlocal]] و [[set RESULT=%RESULT%]] في سطرين: RESULT طلع فاضي.`
        },
        {
          cmd: "build.bat",
          ref: [{ t: "Microsoft Learn: if", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/if" }, { t: "Microsoft Learn: call", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/call" }, { t: "Microsoft Learn: exit", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/exit" }],
          title: "goto و labels",
          desc: R`ملف bat كامل بيشغّل build لمشروع ويقول نجح ولا فشل. الجديد فيه الـ labels: سطر بيبدأ بـ [[:]] زي [[:error]] اسمه label، علامة في الملف، و [[goto :error]] بينقل التنفيذ للسطر ده على طول. وده الـ «if/else» والـ «دالة» بتاعة batch.

السطر المهم [[call npm run build || goto :error]]: [[call]] لازمة قبل npm لأنه نفسه ملف npm.cmd، ومن غيرها السكربت بيتسلّم لـ npm ومش بيرجع (درس if و errorlevel). و [[||]] لو فشل روح للـ label. و [[set "TARGET=%~1"]] أول argument من غير علامات التنصيص (درس set و %1)، و [[if "%TARGET%"==""]] بيشيك لو فاضي (علامات التنصيص عشان المقارنة متبوظش لو فاضي فعلًا). و [["%TARGET%"]] بين علامات تنصيص في mkdir عشان اسم فولدر فيه مسافة ([[build.bat "my out"]]) يشتغل.

و [[exit /b 0]] قبل الـ label مهم جدًا: من غيره، بعد ما الـ build ينجح، التنفيذ هيكمّل لتحت ويعدّي على [[:error]] ويطبع Build failed، لأن الـ label مجرد علامة مش حاجز. و [[exit /b 1]] بيخرج برقم فشل تقدر تقراه من [[%errorlevel%]] أو من سكربت تاني.`,
          example: R`@echo off
REM build.bat
set "TARGET=%~1"
if "%TARGET%"=="" set "TARGET=dist"

if not exist "%TARGET%" mkdir "%TARGET%"

call npm run build || goto :error

echo Build done in %TARGET%
exit /b 0

:error
echo Build failed!
exit /b 1`,
          try: "احفظه في مشروع وشغّله بـ [[build.bat]].",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** بدل npm اعمل [[fakenpm.cmd]] بيطبع [[built ok]]، وفي [[b1.bat]] ناديه من غير [[call]] وبعده [[echo after without call]]. هيطبع كام سطر؟`, done: R`سطر واحد: [[built ok]]. الـ echo اللي بعده مااتنفذش، لأن تشغيل [[.cmd]] أو [[.bat]] من غير [[call]] مش بيرجع. وعشان كده المثال فيه [[call npm run build]].`, sol: R`~~~batch fakenpm.cmd
@echo off
if "%FAIL%"=="1" (echo build broke& exit /b 1)
echo built ok
~~~

~~~batch b1.bat
@echo off
fakenpm.cmd
echo after without call
~~~

~~~text الناتج
built ok
~~~

سطر واحد. [[after without call]] متطبعتش: تشغيل [[.cmd]] من [[.bat]] من غير [[call]] بيسلّمه التحكّم ومبيرجعش (درس %errorlevel% و !errorlevel!). ونفس الشيء مع [[npm]] الحقيقي، فالمثال في الدرس فيه [[call npm run build]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[if not exist %TARGET% mkdir %TARGET%]] وشغّلت [[build.bat "my dist"]]. شغّله واقرا الرسالة، وبعدين صلّحه.`, done: R`طلع [[ 'dist' is not recognized as an internal or external command]] ومفيش فولدر اتعمل: السطر بقى [[if not exist my dist mkdir my dist]] فـ [[dist]] اتفهم أمر. بالتنصيص [[if not exist "%TARGET%" mkdir "%TARGET%"]] اتعمل [[my dist]] كفولدر واحد.`, sol: R`~~~batch mkt.bat
@echo off
set TARGET=%~1
if not exist %TARGET% mkdir %TARGET%
dir /b /ad
~~~

~~~text الناتج: mkt.bat "my dist"
'dist' is not recognized as an internal or external command,
operable program or batch file.
sub
tools
~~~

السطر بقى [[if not exist my dist mkdir my dist]]. [[if not exist my]] الشرط، والأمر اللي بعده [[dist mkdir my dist]]، فـ CMD حاول يشغّل [[dist]] كأمر. ومفيش فولدر اتعمل.

~~~batch mkt2.bat
@echo off
set "TARGET=%~1"
if not exist "%TARGET%" mkdir "%TARGET%"
dir /b /ad
~~~

~~~text الناتج: mkt2.bat "my dist"
my dist
sub
tools
~~~

- [[set "TARGET=%~1"]]: شيل التنصيص اللي جاي، وحط التنصيص حوالين الـ set كله (عشان مسافة في آخر السطر متدخلش في القيمة).
- [[if not exist "%TARGET%" mkdir "%TARGET%"]]: حط التنصيص بنفسك كل مرة تستخدمه. القاعدة: خزّن من غير تنصيص، واستخدم بتنصيص.` },
            { lvl: 'تحدي', t: R`**ابني:** [[build2.bat]] بـ ٣ خطوات (lint و test و build كلهم [[fakenpm.cmd]]) عن طريق [[call :step اسم أمر || goto :fail]]، وكل خطوة بتكتب [[start]] و [[end ... rc=]] بالوقت في [[build.log]]، و [[fakenpm.cmd]] بيفشل لو [[FAIL=1]]. شغّله مرة عادي ومرة بـ [[set FAIL=1]].`, done: R`المرة الأولى طبعت [[lint: rc=0]] و [[test: rc=0]] و [[build: rc=0]] و [[all steps ok]] بكود 0. التانية [[lint: rc=1]] و [[build failed, see build.log]] بكود 1 ومكمّلتش. و [[build.log]] بعد التشغيلتين فيه ١٢ سطر، آخرهم [[build broke]] و [[end lint rc=1]].`, sol: R`~~~batch build2.bat
@echo off
setlocal
set "LOG=%~dp0build.log"
call :step lint fakenpm.cmd run lint || goto :fail
call :step test fakenpm.cmd test || goto :fail
call :step build fakenpm.cmd run build || goto :fail
echo all steps ok
exit /b 0
:step
>>"%LOG%" echo %date% %time:~0,8% start %1
call %2 %3 %4 >>"%LOG%" 2>&1
set "RC=%errorlevel%"
>>"%LOG%" echo %date% %time:~0,8% end %1 rc=%RC%
echo %1: rc=%RC%
exit /b %RC%
:fail
echo build failed, see build.log
exit /b 1
~~~

~~~text الناتج
> build2.bat
lint: rc=0
test: rc=0
build: rc=0
all steps ok            (exit 0)
> set FAIL=1& build2.bat
lint: rc=1
build failed, see build.log   (exit 1)
~~~

~~~text build.log بعد التشغيلتين (١٢ سطر)
Wed 12/23/2026  6:44:40 start lint
built ok
Wed 12/23/2026  6:44:40 end lint rc=0
Wed 12/23/2026  6:44:40 start test
built ok
Wed 12/23/2026  6:44:40 end test rc=0
Wed 12/23/2026  6:44:40 start build
built ok
Wed 12/23/2026  6:44:40 end build rc=0
Wed 12/23/2026  6:44:40 start lint
build broke
Wed 12/23/2026  6:44:40 end lint rc=1
~~~

- **[[call :step lint fakenpm.cmd run lint]]:** [[%1]] جوه [[:step]] = اسم الخطوة، و [[%2]] = الأمر، و [[%3]] [[%4]] = الـ arguments بتاعته.
- **[[set "RC=%errorlevel%"]] على سطر لوحده** بعد [[call %2 ...]] على طول، قبل ما أي سطر لوج يغيّره.
- **[[exit /b %RC%]]:** الدالة بترجّع كود الخطوة، فـ [[|| goto :fail]] بيمسكه.
- **[[>>"%LOG%" 2>&1]]:** ناتج الأمر وأخطاءه في اللوج، والشاشة فيها سطر [[rc=]] بس.
- ١٢ سطر = ٣ خطوات × ٣ سطور (start والناتج و end) + ٣ سطور لـ lint الفاشلة.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** [[test-build.bat]] بيشغّل [[build2.bat]] مرة بـ [[FAIL]] فاضي ومرة بـ [[FAIL=1]] ويتأكد إن الكود 0 ثم 1، وإن آخر سطر في اللوج في الحالة التانية فيه [[rc=1]] (بـ [[findstr /c:"end lint rc=1" build.log]]).`, done: R`طبع [[PASS ok-run]] و [[PASS fail-run]] و [[PASS log]]، ولما شلت [[|| goto :fail]] من التلات خطوات حالة [[fail-run]] بقت [[FAIL]] لأن السكربت كمّل للآخر وخرج بـ 0. (لو شلتها من lint بس، test هيفشل بعدها ويمسكها، فالاختبار لسه بيعدّي.)`, sol: R`~~~batch test-build.bat
@echo off
setlocal
rem "bad" not "fail": variable names ignore case, so FAIL and fail are the same variable
set bad=0
set "FAIL="
call build2.bat >nul
if errorlevel 1 (echo FAIL ok-run& set bad=1) else (echo PASS ok-run)
set "FAIL=1"
call build2.bat >nul
if errorlevel 1 (echo PASS fail-run) else (echo FAIL fail-run& set bad=1)
set "FAIL="
findstr /c:"end lint rc=1" build.log >nul && (echo PASS log) || (echo FAIL log& set bad=1)
exit /b %bad%
~~~

~~~text الناتج
> test-build.bat
PASS ok-run
PASS fail-run
PASS log
(exit 0)
> (build2.bat من غير || goto :fail في التلات خطوات)
> test-build.bat
PASS ok-run
FAIL fail-run
PASS log
(exit 1)
~~~

- كل حالة بتجهّز [[FAIL]] بنفسها قبل ما تنادي، ومش بتعتمد على اللي قبلها.
- [[findstr /c:"end lint rc=1"]]: اللوج نفسه فيه دليل الفشل.

**فخ ظهر في التجربة:** النسخة الأولى كان العدّاد اسمه [[fail]]، والنسخة البايظة طبعت [[FAIL fail-run]] بس خرجت بـ **0**. السبب إن أسامي المتغيرات في CMD مش حساسة للحروف: [[fail]] و [[FAIL]] متغير واحد، و [[set "FAIL="]] قبل فحص اللوج مسح العدّاد. بعد ما سمّيته [[bad]] الكود بقى 1 صح. اختار أسامي متغيرات مختلفة فعلًا، مش بالحروف الكبيرة بس.` },
          ],
          flag: "script",
          deep: {
            why: "مثال حقيقي لسكربت batch بيجمع كل الـ concepts: نجح أو فشل، ووقفة عند الأخطاء.",
            how: R`[[@echo off]] في الأول بيوقف طباعة كل سطر قبل تنفيذه (النقيض @echo on الافتراضي).

[[setlocal]] يحمي المتغيرات من التأثير على ما بعد الـ script.

[[@REM]] أو [[::]] تعليق.

[[if errorlevel 1 (...)]] بعد كل أمر مهم.

[[title Building...]] بيغيّر عنوان نافذة CMD.

[[pause]] بيوقف ويستنى أي ضغطة زرار، مفيد في آخر سكربت بيشغّله المستخدم عشان يقرا النتيجة.`,
            when: "أتمتة build على ويندوز. سكربت setup بسيط.",
            mistakes: R`نسيان [[exit /b 0]] قبل [[:error]] فالسكربت يطبع Build failed حتى لو نجح. أو نسيان [[call]] قبل npm، فالسكربت كله يخلص مع npm ومفيش لا Build done ولا Build failed. أو [[set TARGET=%1]] من غير [[~]] وعلامات تنصيص، فـ [[build.bat "my out"]] يقع بـ [[out""=="" was unexpected at this time.]]. أو غلطة إملائية في اسم الـ label فيطلع [[The system cannot find the batch label specified - eror]] والسكربت يقف (الكابيتال والسمول مش فارقين، الحروف نفسها فارقة). أو نسيان @echo off فالشاشة تتشوّش.`
          },
          teach: R`## الفكرة

سكربت build كامل: بياخد اسم فولدر (أو [[dist]] افتراضي)، يعمله لو مش موجود، يشغّل [[npm run build]]، ولو فشل ينط لجزء الفشل بـ [[goto]]. اتجرب على ويندوز 11 في فولدر فيه package.json بـ build بيطبع 42، ومرة من غير package.json.

---

## ١. الهدف من أول argument

~~~cmd
set "TARGET=%~1"
if "%TARGET%"=="" set "TARGET=dist"
~~~

- [[%~1]]: أول كلمة بعد اسم السكربت، من غير علامات التنصيص (درس set و %1).
- لو فاضية، TARGET = [[dist]].

---

## ٢. اعمل الفولدر لو مش موجود

~~~cmd
if not exist "%TARGET%" mkdir "%TARGET%"
~~~

[[if not exist]]: لو مش موجود. و [[mkdir]] يعمله. وعلامات التنصيص حوالين [["%TARGET%"]] عشان [[build.bat "my out"]] يعمل فولدر واحد اسمه [[my out]]، مش فولدرين [[my]] و [[out]].

---

## ٣. السطر المهم

~~~cmd
call npm run build || goto :error
~~~

نفكّه من الشمال:

| الحتة | معناها |
|---|---|
| [[call]] | npm نفسه ملف [[npm.cmd]]، و [[call]] بتخلي السكربت يرجع بعده (درس if و errorlevel) |
| [[npm run build]] | شغّل الـ script اللي اسمه build في package.json |
| [[||]] | لو اللي قبلي فشل (exit code مش 0)... |
| [[goto :error]] | ...انقل التنفيذ للسطر [[:error]] |

---

## ٤. النجاح، و [[exit /b 0]]

~~~cmd
echo Build done in %TARGET%
exit /b 0
~~~

[[exit /b 0]] اخرج من السكربت برقم نجاح. وده مهم جدًا: السطر [[:error]] اللي تحته مجرد **علامة**، مش حاجز. من غير الـ exit، بعد Build done التنفيذ كان هيكمّل لتحت ويطبع [[Build failed!]] كمان.

---

## ٥. جزء الفشل

~~~cmd
:error
echo Build failed!
exit /b 1
~~~

السطر اللي بيبدأ بـ [[:]] اسمه **label**. [[goto :error]] بيوصل هنا، يطبع، ويخرج برقم 1.

---

## ٦. الناتج

~~~text الناتج: build.bat (اتشغّل فعلًا)
> build
> node -e console.log(42)

42
Build done in dist
~~~

~~~text الناتج: build.bat "my out" (من غير سطور npm، اتشغّل فعلًا)
42
Build done in my out
~~~

والفولدر بقى فيه [[dist]] و [[my out]]. ومن غير package.json، بعد رسايل npm:

~~~text الناتج (آخر سطرين، اتشغّل فعلًا)
npm error A complete log of this run can be found in: ...
Build failed!
~~~

و [[echo %errorlevel%]] بعدها 1.

---

## الخلاصة

~~~text مسار التنفيذ
set TARGET -> mkdir -> npm run build
                         |  نجح  -> Build done -> exit /b 0
                         |  فشل  -> goto :error -> Build failed! -> exit /b 1
~~~

| الحاجة | ليه |
|---|---|
| [[call]] قبل npm | عشان السكربت يرجع |
| [[|| goto :error]] | لو فشل روح لجزء الفشل |
| [[exit /b 0]] قبل الـ label | عشان النجاح ميعدّيش على كود الفشل |
| [[:error]] | علامة في الملف، مش حاجز |`,
          lines: [
            "بيقفل طباعة الأوامر وهي بتتنفّذ، فالشاشة يظهر عليها الناتج بس، و [[@]] بتخفي السطر ده نفسه.",
            "[[%~1]] أول argument من غير علامات التنصيص، فلو كتبت [[build.bat \"my out\"]] TARGET يبقى [[my out]]. والتنصيص حوالين [[TARGET=...]] كلها بيمنع مسافة مستخبية في آخر السطر تدخل في القيمة.",
            "لو محدش بعت argument، TARGET بيبقى فاضي، فبنحط [[dist]] كقيمة افتراضية. التنصيص حوالين [[%TARGET%]] بيخلي المقارنة [[\"\"==\"\"]] ومتقعش لو فاضي.",
            "[[if not exist]] بيسأل «الفولدر ده مش موجود؟»، ولو مش موجود [[mkdir]] بيعمله. الفحص الأول عشان [[mkdir]] على فولدر موجود بيطبع error. والتنصيص حوالين [[%TARGET%]] لازم عشان لو الاسم فيه مسافة.",
            "[[call]] لازمة لأن [[npm]] ملف [[npm.cmd]]، ومن غيرها السكربت مش هيرجع بعده. و [[||]] بيشغّل [[goto :error]] بس لو الـ build فشل (رجّع رقم غير صفر)، فبينط على كود الفشل تحت ويسيب سطور النجاح.",
            "بيطبع إن الـ build نجح ومكانه، والسطر ده مش بيتنفّذ لو الـ build فشل لأن [[goto]] نط فوقه.",
            "بيخرج من السكربت برقم [[0]] (نجاح) لأي حد شغّله، و [[/b]] بيخلي الخروج من السكربت بس مش من النافذة. ومهم كمان: من غيره التنفيذ هينزل لـ [[:error]] ويطبع [[Build failed!]] حتى لو الـ build نجح.",
            "label اسمه [[error]]: المكان اللي [[goto :error]] بينط عليه لما الـ build يفشل. لوحده مش بيعمل حاجة.",
            "بيطبع رسالة الفشل عشان اللي شغّل السكربت يعرف إن الـ build هو اللي وقع.",
            "بيخرج برقم [[1]] عشان اللي شغّل السكربت (سكربت تاني أو CI أو [[&&]]) يعرف إنه فشل ويوقف. لو خرجت بـ [[0]] هنا، الـ CI هيكمّل كأن كل حاجة تمام."
          ],
          sol: R`في مشروع فيه script اسمه build: [[build.bat]] هيعمل فولدر dist لو مش موجود، ويشغّل الـ build، وفي الآخر [[Build done in dist]]. لو الـ build فشل (أو مفيش package.json) هتشوف error npm وبعده [[Build failed!]]، و [[echo %errorlevel%]] يطبع 1.

خد بالك إن [[%~1]] (TARGET) هنا بيعمل الفولدر ويطبع اسمه بس، مش بيغيّر مكان ناتج npm؛ الـ build بيطلع في المكان المظبوط في الـ config (vite مثلًا dist). و [[build.bat "my out"]] عمل فولدر [[my out]] وطبع [[Build done in my out]]. وفولدر dist بيتعمل حتى لو الـ build فشل، لأن mkdir قبله.

ولو شلت [[call]] قبل npm: جربتها، وكلام npm ظهر وبعده ولا [[Build done]] ولا [[Build failed!]]. الـ [[||]] نفسه بيتنفذ بعد npm، بس [[goto :error]] مبقاش ليه سكربت يرجعله، لأن build.bat سلّم التحكم لـ npm.cmd وخلص.`
        }
      ]
    }
]);
