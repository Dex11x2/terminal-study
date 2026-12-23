// تكملة تاب cmd: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/cmd/01.js (شرح حقول الدرس في أوله)
MORE("cmd", [
    {
      t: "الشبكة والنظام",
      pre: ["cmd/findstr", "cmd/| > >> 2>&1"],
      l: 2,
      n: "",
      time: R`حوالي نص ساعة`,
      goal: [R`تعرف IP جهازك والـ DNS والـ gateway.`, R`تجرّب توصل لجهاز أو دومين، وتعرف الطريق.`, R`تعرف معلومات الجهاز واليوزر بسرعة: نسخة ويندوز بـ [[ver]]، والديسك بـ [[vol]]، والساعة والمنطقة الزمنية بـ [[time /t]] و [[tzutil /g]].`],
      use: { net: R`أول تلات أوامر في أي تشخيص شبكة. بس ping مش دليل لوحده (درس «ping نجح ومفيش جهاز»).`, work: R`«النت مش شغال» — [[ipconfig]] و [[nslookup]] بيفرّقوا بين «مفيش شبكة» و«DNS واقع».` },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`كارت الجهاز`, what: R`[[machine-card.bat]] بيكتب في [[card.txt]]: اسم الجهاز واليوزر، و [[OS Version]] و [[System Boot Time]] من [[systeminfo /fo list | findstr /b]]، ومستوى النافذة من [[whoami /groups /fo csv /nh]]، والـ IPv4 والـ gateway من [[ipconfig]]. من دروس «systeminfo / whoami» و «ipconfig».`, done: R`[[type card.txt]] فيه سطر لكل معلومة (أول ٥ سطور أخدوا حوالي ٤ ثواني على جهاز التجربة، أغلبهم [[systeminfo]])، وسطر المستوى [[Medium Mandatory Level]] من نافذة عادية، والتشغيل التاني بيكتب الملف من الأول مش بيكرره.`, sol: R`**هتشوف إيه:** كارت بكل أساسيات الجهاز في ملف، في ٤ ثواني.

~~~bat machine-card.bat
@echo off
rem machine-card.bat: one card with the basics of this machine -> card.txt (rewritten every run)
setlocal
set "OUT=%~dp0card.txt"
> "%OUT%" echo Computer: %COMPUTERNAME%
>>"%OUT%" echo User: %USERDOMAIN%\%USERNAME%
systeminfo /fo list | findstr /b /c:"OS Version" /c:"System Boot Time" >> "%OUT%"
for /f "tokens=1 delims=," %%g in ('whoami /groups /fo csv /nh ^| findstr /c:"Mandatory Level"') do >>"%OUT%" echo Level: %%~g
rem the IPv4 and gateway of the adapter that HAS a gateway (the real connection)
set "IP=" & set "GW="
for /f "tokens=1,* delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4" /c:"Default Gateway"') do (
  echo %%a | findstr /c:"IPv4" >nul && (for /f %%v in ("%%b") do set "LASTIP=%%v")
  echo %%a | findstr /c:"Gateway" >nul && (for /f %%v in ("%%b") do if not defined GW (set "GW=%%v" & call set "IP=%%LASTIP%%"))
)
>>"%OUT%" echo IPv4: %IP%
>>"%OUT%" echo Gateway: %GW%
type "%OUT%"
~~~

~~~text الناتج (أخد 3.7 ثانية)
Computer: LAB-PC
User: LAB-PC\ali
OS Version:                    10.0.26300 N/A Build 26300
System Boot Time:              12/22/2026, 6:40:41 PM
Level: Mandatory Label\Medium Mandatory Level
IPv4: 192.168.1.65
Gateway: 192.168.1.1
~~~

وبعد تشغيلة تانية [[find /c /v "" < card.txt]] = [[7]]، يعني اتكتب من الأول.

**إزاي بيلاقي الكارت الصح:** [[ipconfig]] بيطبع لكل كارت سطر IPv4 وتحته سطر Gateway. فالـ loop بيحفظ آخر IPv4 شافه في [[LASTIP]]، ولما يقابل أول Gateway **فيه قيمة** بياخد العنوان المحفوظ. الكروت اللي الـ Gateway بتاعها فاضي بتتخطى لوحدها: [[for /f %%v in ("%%b")]] على نص فاضي مبيلفّش.
- [[tokens=1,* delims=:]]: النجمة عشان العنوان نفسه لو فيه [[:]] ميتقطعش.
- [[call set "IP=%%LASTIP%%"]] بيقرا القيمة الجديدة جوه البلوك من غير delayed expansion.

**حدود:** لو الـ gateway IPv6 ([[fe80::1]]) جه في نفس السطر قبل الـ IPv4، القيمة هتبقى غلط. على جهاز التجربة الـ IPv4 جه الأول.` },
        { lvl: 'صغير', t: R`لينك موقعك للموبايل`, what: R`[[lan-url.bat PORT]] بيطلّع الـ IPv4 بتاع الكارت اللي ليه Default Gateway (مش [[vEthernet]])، ويشيل المسافة، ويطبع [[http://IP:PORT]] وينسخه بـ [[clip]] عشان تبعته لموبايلك. من درس «ipconfig» ودرس «clip».`, done: R`[[lan-url.bat 3000]] طبع سطر واحد زي [[http://192.168.1.65:3000]] من غير مسافة في الأول، ومفيش [[172.x]] بتاع WSL، و Ctrl+V في أي مكان بيلصق نفس اللينك.`, sol: R`**هتشوف إيه:** لينك موقعك على الشبكة جاهز تلزقه في الموبايل.

~~~bat lan-url.bat
@echo off
rem lan-url.bat PORT : http://<IPv4 of the adapter with a gateway>:PORT, printed and copied
setlocal
if "%~1"=="" (echo usage: lan-url PORT & exit /b 2)
set "IP=" & set "LASTIP="
for /f "tokens=1,* delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4" /c:"Default Gateway"') do (
  echo %%a | findstr /c:"IPv4" >nul && (for /f %%v in ("%%b") do set "LASTIP=%%v")
  echo %%a | findstr /c:"Gateway" >nul && (for /f %%v in ("%%b") do if not defined IP call set "IP=%%LASTIP%%")
)
if not defined IP (echo no connected adapter with a gateway & exit /b 1)
echo http://%IP%:%~1
echo|set /p="http://%IP%:%~1"|clip
~~~

~~~text الناتج: من غير بورت، ثم 3000
usage: lan-url PORT
http://192.168.1.65:3000
~~~

بأكواد 2 و 0. والـ clipboard فيه [[http://192.168.1.65:3000]] بطول 23 حرف بالظبط، يعني من غير مسافة ولا سطر جديد. (حفظت الـ clipboard قبلها ورجّعته بعدها.) ومفيش [[172.29]] بتاع WSL ولا [[10.8]] بتاع الـ VPN ولا [[192.168.137.1]] بتاع الـ hotspot، لأن ولا واحد فيهم ليه Gateway.

- [[echo|set /p=...|clip]] من درس [[clip]]: النص بالظبط من غير [[\r\n]].
- لو الموبايل مفتحش: السيرفر لازم يسمع على [[0.0.0.0]] مش [[127.0.0.1]]، والـ firewall يسمح بالبورت (درس [[netsh advfirewall firewall]]).` },
        { lvl: 'متوسط', t: R`النت واقع فين؟`, what: R`[[netcheck.bat]] بيفحص بالترتيب ويقف عند أول مستوى يفشل: ١ فيه IPv4 مش [[169.254]]؟ ٢ الـ gateway بيرد ([[findstr TTL=]] مش errorlevel)؟ ٣ IP برا بيرد؟ ٤ الـ DNS بيحل اسم ([[nslookup]] واقرا الناتج، لأن كوده دايمًا [[0]])؟ ويخرج بكود = رقم المستوى اللي فشل. من دروس «ipconfig» و «ping / tracert / nslookup».`, done: R`على نت سليم بيطبع ٤ سطور [[ok]] ويخرج بـ [[0]]. لو فصلت الواي فاي بيقف عند ١ ويخرج بـ [[1]]. ولو غيّرت الدومين لـ [[nosuchhost.invalid]] بيقف عند ٤ (مع إن [[nslookup]] نفسه رجّع [[0]])، والرسالة بتقول «DNS» مش «النت واقع».`, sol: R`**هتشوف إيه:** إجابة «النت واقع فين؟» في سطر، وكود بالمستوى اللي فشل.

~~~bat netcheck.bat
@echo off
rem netcheck.bat [domain] : where is the network broken? exit code = the level that failed (0 = all ok)
setlocal
set "DOMAIN=%~1"
if not defined DOMAIN set "DOMAIN=example.com"
set "OUTSIDE=1.1.1.1"
rem 1) an IPv4 on the adapter that has a gateway, and not 169.254.x.x
set "IP=" & set "GW=" & set "LASTIP="
for /f "tokens=1,* delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4" /c:"Default Gateway"') do (
  echo %%a | findstr /c:"IPv4" >nul && (for /f %%v in ("%%b") do set "LASTIP=%%v")
  echo %%a | findstr /c:"Gateway" >nul && (for /f %%v in ("%%b") do if not defined GW (set "GW=%%v" & call set "IP=%%LASTIP%%"))
)
if not defined IP (echo 1 FAIL no adapter with a gateway - check Wi-Fi or cable & exit /b 1)
echo %IP%| findstr /b "169.254." >nul && (echo 1 FAIL %IP% = no address from the router ^(DHCP^) & exit /b 1)
echo 1 ok   address %IP%
rem 2) the gateway answers (a real reply line has time= or time<, not errorlevel)
ping -n 2 -w 1000 %GW% | findstr /c:"time=" /c:"time<" >nul || (echo 2 FAIL router %GW% does not answer & exit /b 2)
echo 2 ok   router %GW%
rem 3) an address outside answers
ping -n 2 -w 1000 %OUTSIDE% | findstr /c:"time=" /c:"time<" >nul || (echo 3 FAIL no internet past the router & exit /b 3)
echo 3 ok   internet %OUTSIDE%
rem 4) DNS: nslookup always exits 0, so read its output for the answer block
nslookup %DOMAIN% 2>nul | findstr /b /c:"Name:" >nul || (echo 4 FAIL DNS cannot resolve %DOMAIN% - the internet itself works & exit /b 4)
echo 4 ok   DNS %DOMAIN%
exit /b 0
~~~

~~~text الناتج: netcheck.bat، ثم netcheck.bat nosuchhost.invalid
1 ok   address 192.168.1.65
2 ok   router 192.168.1.1
3 ok   internet 1.1.1.1
4 ok   DNS example.com
1 ok   address 192.168.1.65
2 ok   router 192.168.1.1
3 ok   internet 1.1.1.1
4 FAIL DNS cannot resolve nosuchhost.invalid - the internet itself works
~~~

بأكواد 0 و 4، و [[nslookup]] نفسه رجّع 0 في الحالتين. **الترتيب هو الفكرة:** كل مستوى بيفترض اللي قبله شغال، فأول فشل هو مكان المشكلة، والرسالة بتقول تعمل إيه.

**حاجتين لاحظتهم وانا بجرّب على جهاز عليه VPN:**
- مستوى ٤ مرة نجح ومرات كتير [[nslookup]] طبع [[DNS request timed out.]]. الـ VPN بيقفل الـ DNS المباشر لـ [[8.8.8.8]]، والمتصفح شغال عادي لأنه بيستخدم resolver النظام. لو عايز فحص DNS زي اللي البرامج بتشوفه: [[ping -n 1 %DOMAIN%]] وشوف [[could not find host]].
- مستوى ٢ و ٣ ممكن يقولوا [[ok]] كدب لو الـ VPN بيرد على أي ping (تمرين ping 2). فلو كل حاجة [[ok]] والنت واقع، جرّب [[curl.exe -sI https://example.com]] كمستوى خامس.

فصل الواي فاي عشان أشوف مستوى ١ مجربتوش (بيقطع نت الجهاز)، والمنطق بتاعه نفس [[findstr /b "169.254."]] على العنوان.` },
        { lvl: 'متوسط', t: R`مراقب الاتصال`, what: R`[[pinglog.bat HOST N]] بيعمل [[ping -n 1]] كل ٥ ثواني N مرة، ويكتب في [[ping-HOST.log]] سطر لكل محاولة فيه الوقت و [[up]] أو [[down]] (بـ [[TTL=]])، وفي الآخر يطبع كام مرة واقع ونسبته. من درس «ping / tracert / nslookup».`, done: R`[[pinglog.bat 127.0.0.1 3]] كتب ٣ سطور [[up]] وطبع [[down 0 of 3]]، و [[pinglog.bat 192.0.2.1 3]] كتب ٣ [[down]] وطبع [[down 3 of 3]]، وتشغيله تاني بيزوّد على اللوج ([[>>]]) مش بيمسحه.`, sol: R`**هتشوف إيه:** لوج بيقولك النت كان بيقع إمتى وبنسبة قد إيه.

~~~bat pinglog.bat
@echo off
rem pinglog.bat HOST N : ping HOST every 5 seconds, N times, log up/down, print how often it was down
setlocal enabledelayedexpansion
if "%~2"=="" (echo usage: pinglog HOST N & exit /b 2)
set "H=%~1" & set /a "N=%~2" & set /a "DOWN=0"
set "LOG=%~dp0ping-%H::=_%.log"
for /l %%i in (1,1,%N%) do (
  ping -n 1 -w 1000 %H% | findstr /c:"time=" /c:"time<" >nul && (set "S=up") || (set "S=down" & set /a DOWN+=1)
  >>"%LOG%" echo !date! !time:~0,8! %H% !S!
  if %%i lss %N% ping -n 6 ::1 >nul
)
set /a "PCT=DOWN*100/N"
echo down %DOWN% of %N% (%PCT%%%)
~~~

~~~text الناتج: من غير args، 127.0.0.1 3، nosuchhost.invalid 3، 127.0.0.1 1
usage: pinglog HOST N
down 0 of 3 (0%)
down 3 of 3 (100%)
down 0 of 1 (0%)
~~~

~~~text ping-127.0.0.1.log  و  ping-nosuchhost.invalid.log
Wed 12/23/2026  4:30:21 127.0.0.1 up
Wed 12/23/2026  4:30:26 127.0.0.1 up
Wed 12/23/2026  4:30:31 127.0.0.1 up
Wed 12/23/2026  4:31:23 127.0.0.1 up
Wed 12/23/2026  4:30:43 nosuchhost.invalid down
Wed 12/23/2026  4:31:00 nosuchhost.invalid down
Wed 12/23/2026  4:31:17 nosuchhost.invalid down
~~~

- التشغيلة الرابعة زوّدت سطر تحت التلاتة ([[>>]]).
- الـ up كل ٥ ثواني بالظبط. الـ down كل ١٧ ثانية لأن فشل الاسم نفسه بياخد وقت. يعني «كل ٥ ثواني» معناها ٥ ثواني **بين** المحاولات.
- **ليه [[nosuchhost.invalid]] مش [[192.0.2.1]]:** على جهاز التجربة الـ VPN بيرد على [[192.0.2.1]]، و [[pinglog.bat 192.0.2.1 2]] قال [[down 0 of 2]]. على شبكة عادية كان هيبقى [[down 2 of 2]].
- [[!date! !time!]] بعلامة التعجب عشان الوقت يتقري جوه اللفة كل مرة، و [[%%%]] في الآخر بيطبع [[%]].
- [[%H::=_%]] بيبدّل [[:]] بـ [[_]] في اسم اللوج، عشان عنوان IPv6 زي [[::1]] ميبقاش اسم ملف ممنوع.` },
        { lvl: 'كبير', t: R`تقرير الدعم الفني`, what: R`[[support-report.bat]] بيعمل فولدر باسم فيه التاريخ والوقت ([[report-20261103-185512]])، ويشغّل [[systeminfo]] و [[ipconfig /all]] و [[getmac /v /fo csv]] و [[route print]] و [[nslookup]] و [[ping]]، كل واحد في ملف لوحده بـ [[2>&1]]، ويكتب [[ok]] أو [[FAIL]] لكل خطوة في [[report.log]] ويكمّل لو خطوة فشلت، وفي الآخر يضغط الفولدر بـ [[tar -a -cf report.zip]] ويخرج بعدد الخطوات اللي فشلت. من كل دروس الوحدة.`, done: R`التشغيل على جهاز التجربة أخد حوالي ٥ ثواني وعمل فولدر فيه ٨ ملفات (٧ نواتج + اللوج) و zip حوالي ٦ كيلو. خطوة متعمّد إنها غلط ([[nosuchtool_lab]]) اتكتبت [[FAIL]] والباقي كمّل، و [[errorlevel]] طلع [[1]]. والتشغيل التاني عمل فولدر جديد باسم جديد من غير ما يلمس القديم.`, ext: R`زوّد خطوة بتشيل البيانات الحساسة قبل الضغط (الـ MAC وأسماء الواي فاي) بـ [[findstr /v]]، وخيار [[/quick]] من غير [[systeminfo]]، وفي الآخر [[start "" "%out%"]] يفتح الفولدر.`, sol: R`**هتشوف إيه:** فولدر وملف zip فيهم كل اللي الدعم الفني بيطلبه، في ١٥ ثانية.

~~~bat support-report.bat
@echo off
rem support-report.bat: collect network/system info into a dated folder + zip. exit code = failed steps
setlocal enabledelayedexpansion
rem folder name from date+time: report-YYYYMMDD-HHMMSS (wmic is gone, so build it from %date% %time%)
for /f "tokens=2-4 delims=/ " %%a in ("%date%") do set "D=%%c%%a%%b"
set "T=%time: =0%"
set "OUT=%~dp0report-%D%-%T:~0,2%%T:~3,2%%T:~6,2%"
mkdir "%OUT%" || exit /b 99
set /a FAIL=0
call :step systeminfo      systeminfo
call :step ipconfig-all    ipconfig /all
call :step getmac          getmac /v /fo csv
call :step route           route print
call :step nslookup        nslookup example.com
call :step ping            ping -n 2 1.1.1.1
call :step broken          nosuchtool_lab
tar -a -cf "%OUT%.zip" -C "%OUT%" . && call :log zip ok || call :log zip FAIL
echo %OUT%
echo failed steps: %FAIL%
exit /b %FAIL%

:step
set "NAME=%~1"
shift
set "CMDLINE="
:collect
if "%~1"=="" goto run
set "CMDLINE=!CMDLINE! %1"
shift
goto collect
:run
%CMDLINE% > "%OUT%\%NAME%.txt" 2>&1
if errorlevel 1 (set /a FAIL+=1 & call :log %NAME% FAIL) else call :log %NAME% ok
exit /b

:log
>>"%OUT%\report.log" echo %time:~0,8% %*
exit /b
~~~

~~~text الناتج (أخد 15 ثانية، وكود 1)
C:\lab\report-20261223-043136
failed steps: 1
~~~

~~~text report.log
 4:31:40 systeminfo ok
 4:31:40 ipconfig-all ok
 4:31:40 getmac ok
 4:31:41 route ok
 4:31:51 nslookup ok
 4:31:52 ping ok
 4:31:52 broken FAIL
 4:31:52 zip ok
~~~

الفولدر فيه ٨ ملفات (٧ نواتج + [[report.log]])، و [[report-20261223-043136.zip]] = 5882 بايت. و [[broken.txt]] فيه [['nosuchtool_lab' is not recognized...]]. والتشغيلة التانية عملت [[report-20261223-043201]] جنبه من غير ما تلمسه. (مسحت الفولدرات بعد التجربة لأنها فيها بيانات الجهاز الحقيقية.)

- **اسم الفولدر:** [[wmic]] اتشال من ويندوز 11 الجديد، فالتاريخ بيتبني من [[%date%]] ([[Wed 12/23/2026]]: التقسيم على [[/]] والمسافة بيدّي [[12]] و [[23]] و [[2026]]). و [[%time: =0%]] بيبدّل المسافة اللي قبل الساعات الصغيرة بصفر، وإلا الاسم يبقى فيه مسافة. ده معتمد على شكل التاريخ الأمريكي: على جهاز عربي أو أوروبي الترتيب بيتغيّر.
- **[[:step]]** بياخد اسم الملف وبعده الأمر بأي عدد كلمات، ويجمعهم بـ [[shift]].
- [[nslookup ok]] وهو طبع timeouts: [[nslookup]] كوده دايمًا 0 (درس ping). فـ «ok» في اللوج معناها «الأمر اشتغل» مش «النتيجة سليمة». وده سبب إن التقرير بيحفظ الناتج نفسه.
- [[tar -a]] بيختار الضغط من الامتداد ([[.zip]])، و [[-C "%OUT%" .]] بيحط الملفات من غير مسار الفولدر جوه الـ zip.` },
        { lvl: 'فكرة', t: R`لوحة الشبكة`, what: R`شاشة CMD بتتحدّث كل ١٠ ثواني ([[cls]] و loop) فيها: الـ IP، والـ gateway بيرد ولا لأ، ووقت الـ ping لسيرفر بتختاره، والـ DNS شغال، وعدد الاتصالات [[ESTABLISHED]] من [[netstat -an]]. انت اللي تختار إيه يظهر وإزاي يتلوّن ([[color]]).`, done: R`اللوحة بتفضل شغالة ساعة من غير ما تقع، ولما تفصل الواي فاي السطور بتتغيّر لـ [[down]] في أقل من ١٠ ثواني، ولما ترجّعه بترجع [[up]] لوحدها.`, ext: R`خلّيها تكتب كل تغيير (من up لـ down والعكس) في لوج بالوقت، ولما النت يقع أكتر من دقيقة تعمل صوت ([[echo ^G]]) أو تفتح [[msg]] (لو متاح على نسختك).`, sol: R`**هتشوف إيه:** شاشة شبكة بتتحدّث لوحدها، وبتسجّل لما الراوتر يقع أو يرجع.

نسخة نموذجية:

~~~bat netdash.bat
@echo off
rem netdash.bat [/once] : network dashboard, refreshes every 10 seconds (Ctrl+C to stop)
setlocal enabledelayedexpansion
set "TARGET=1.1.1.1" & set "DOMAIN=example.com" & set "LAST="
:loop
if /i not "%~1"=="/once" cls
set "IP=" & set "GW=" & set "LASTIP="
for /f "tokens=1,* delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4" /c:"Default Gateway"') do (
  echo %%a | findstr /c:"IPv4" >nul && (for /f %%v in ("%%b") do set "LASTIP=%%v")
  echo %%a | findstr /c:"Gateway" >nul && (for /f %%v in ("%%b") do if not defined GW (set "GW=%%v" & set "IP=!LASTIP!"))
)
set "GWS=down" & if defined GW ping -n 1 -w 1000 !GW! | findstr /c:"time=" /c:"time<" >nul && set "GWS=up"
set "MS=down"
for /f "tokens=3 delims=<=" %%t in ('ping -n 1 -w 1000 %TARGET% ^| findstr /c:"time=" /c:"time<"') do for /f %%m in ("%%t") do set "MS=%%m"
set "DNS=down" & nslookup %DOMAIN% 2>nul | findstr /b /c:"Name:" >nul && set "DNS=up"
for /f %%n in ('netstat -an ^| find /c "ESTABLISHED"') do set "EST=%%n"
echo  NETWORK  %date% %time:~0,8%
echo  ip ........ !IP!
echo  router .... !GW! !GWS!
echo  %TARGET% ... !MS!
echo  dns ....... !DNS!
echo  open conns  !EST!
set "NOW=!GWS!"
if defined LAST if not "!LAST!"=="!NOW!" >>"%~dp0netdash.log" echo %date% %time:~0,8% router !LAST! -^> !NOW!
set "LAST=!NOW!"
if /i "!GWS!"=="down" (color 4F) else (color 07)
if /i "%~1"=="/once" exit /b 0
ping -n 11 ::1 >nul
goto loop
~~~

~~~text الناتج: netdash.bat /once
 NETWORK  Wed 12/23/2026  4:32:55
 ip ........ 192.168.1.65
 router .... 192.168.1.1 up
 1.1.1.1 ... 1ms
 dns ....... down
 open conns  143
~~~

**باج اتمسك:** أول نسخة كانت بتاخد الوقت بـ [[tokens=5 delims== ]] وطبعت [[1.1.1.1 ... 32]]: الرقم ده [[bytes=32]] مش الوقت. سطر الرد [[Reply from 1.1.1.1: bytes=32 time<1ms TTL=64]]، والوقت بيجي بعد [[<]] أو [[=]] حسب سرعته، فمكانه بيتغيّر. التقسيم على [[<=]] بيخلي الجزء التالت دايمًا [[1ms TTL]] أو [[15ms TTL]]، و [[for /f]] جوه بياخد أول كلمة.

- [[dns ....... down]] حقيقي على جهاز التجربة (الـ VPN، مشروع [[netcheck.bat]]).
- [[/once]] بيطبع مرة من غير [[cls]] ولا loop، عشان تختبر وتسجّل الناتج.
- الـ loop نفسه ([[ping -n 11 ::1]] = حوالي ١٠ ثواني) وتسجيل تغيير الراوتر ولون [[color 4F]] (أبيض على أحمر) لما يقع مجربتهمش بفصل النت فعلًا، لأن ده بيقطع نت الجهاز.` },
      ],
      items: [
        {
          cmd: "ipconfig",
          ref: [{ t: "Microsoft Learn: ipconfig", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" }],
          title: "إعدادات الشبكة",
          desc: R`[[ipconfig]] بيعرض إعدادات الشبكة لكل كارت (Wi-Fi و Ethernet والكروت الافتراضية)، زي [[ip a]] في لينكس. أهم سطرين تحت الكارت اللي انت متوصل بيه: [[IPv4 Address]] ده عنوان جهازك على شبكة البيت، و [[Default Gateway]] ده الراوتر.

[[/all]] بيعرض تفاصيل أكتر: الـ MAC (اسمه Physical Address)، وسيرفرات الـ DNS، وهل الـ IP جاي من الراوتر أوتوماتيك (DHCP Enabled). و [[/flushdns]] بيمسح الردود اللي ويندوز حافظها عن الدومينات، ودي أول حاجة لو غيّرت الـ DNS بتاع دومين أو ملف hosts ولسه بيفتح القديم.

لو الـ IPv4 بيبدأ بـ [[169.254]] يبقى الجهاز مخدش IP من الراوتر أصلًا (مشكلة اتصال مش مشكلة DNS). والـ IP اللي هنا مش اللي الناس بتشوفه على النت، ده جوه شبكتك بس.`,
          example: R`ipconfig
ipconfig /all
ipconfig /flushdns`,
          try: "اعرف الـ IP المحلي بتاعك.",
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** [[ipconfig | findstr /c:"IPv4"]] وبعدين نفس الحاجة بـ [[| find /c /v ""]] في الآخر. كام سطر؟ وكل سطر تبع أنهي كارت؟`, done: R`سطر لكل كارت ليه IPv4 (على جهاز التجربة [[2]]: الواي فاي بـ [[192.168.1.65]]، و [[vEthernet (WSL...)]] بـ [[172.24.160.1]])، وعرفت إن اللي ليه [[Default Gateway]] هو اتصالك بالنت.`, sol: R`~~~cmd
ipconfig | findstr /c:"IPv4"
ipconfig | findstr /c:"IPv4" | find /c /v ""
ipconfig | findstr /c:"adapter" /c:"IPv4" /c:"Default Gateway"
~~~

~~~text الناتج (جهاز التجربة، العناوين متغيّرة)
   IPv4 Address. . . . . . . . . . . : 10.8.0.2
   IPv4 Address. . . . . . . . . . . : 192.168.137.1
   IPv4 Address. . . . . . . . . . . : 192.168.1.65
   IPv4 Address. . . . . . . . . . . : 172.24.160.1
4
~~~

٤ سطور. عشان أعرف كل سطر تبع مين، الأمر التالت بيطبع اسم الكارت فوق عنوانه:

| العنوان | الكارت | Default Gateway |
|---|---|---|
| [[10.8.0.2]] | كارت VPN افتراضي | فاضي |
| [[192.168.137.1]] | [[Local Area Connection* 2]] (Mobile hotspot بتاع ويندوز) | فاضي |
| [[192.168.1.65]] | [[Wi-Fi]] | [[192.168.1.1]] |
| [[172.24.160.1]] | [[vEthernet (WSL (Hyper-V firewall))]] | فاضي |

اللي ليه Gateway (الـ Wi-Fi هنا) هو اتصالك الحقيقي بالراوتر. عدد السطور بيفرق من جهاز للتاني (على جهاز من غير VPN ولا hotspot كانوا ٢)، عشان كده متاخدش «أول سطر» في سكربت: دوّر على الكارت اللي ليه Gateway (مشروع [[lan-url.bat]]).` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[ipconfig | findstr IPv4 Address]] بيطلع رسالة غريبة ومفيش IP. اقراها وصلّح.`, done: R`الرسالة [[FINDSTR: Cannot open Address]]: الكلمة التانية بعد المسافة [[findstr]] فهمها اسم ملف يدوّر فيه. [[ipconfig | findstr /c:"IPv4 Address"]] طلّع السطرين، لأن [[/c:]] بتخلي الجملة كلها نص واحد.`, sol: R`~~~cmd
ipconfig | findstr IPv4 Address
ipconfig | findstr /c:"IPv4 Address"
~~~

~~~text الناتج
FINDSTR: Cannot open Address
   IPv4 Address. . . . . . . . . . . : 10.8.0.2
   IPv4 Address. . . . . . . . . . . : 192.168.137.1
   IPv4 Address. . . . . . . . . . . : 192.168.1.65
   IPv4 Address. . . . . . . . . . . : 172.24.160.1
~~~

[[findstr IPv4 Address]] = «دوّر على [[IPv4]] في **ملف** اسمه [[Address]]». ولما بيبقى فيه اسم ملف [[findstr]] مبيقراش الـ pipe خالص، فمطلعش ولا IP. والكود 1. [[/c:"IPv4 Address"]] بيخلي الجملة نمط واحد، والـ pipe هو المصدر.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[myip.bat]] بيطبع الـ IPv4 لوحده من غير الكلام اللي قبله: [[for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do echo "%%a"]]. لاحظ علامات التنصيص، وبعدين شيل المسافة بـ [[for]] تانية جوه الأولى.`, done: R`الأولى طبعت [[" 192.168.1.65"]] بمسافة في الأول (اللي بعد النقطتين). بعد [[for /f %%b in ("%%a") do echo "%%b"]] جوه الأولى طبع [["192.168.1.65"]] من غير مسافة، وده اللي ينفع تحطه في لينك زي [[http://%ip%:3000]].`, sol: R`~~~bat myip.bat
@echo off
rem with the space after the colon
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do echo "%%a"
rem the inner for /f takes the first word = drops the space
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do for /f %%b in ("%%a") do echo "%%b"
~~~

~~~text الناتج
" 10.8.0.2"
" 192.168.137.1"
" 192.168.1.65"
" 172.24.160.1"
"10.8.0.2"
"192.168.137.1"
"192.168.1.65"
"172.24.160.1"
~~~

[[delims=:]] قسم السطر عند النقطتين، و [[tokens=2]] أخد اللي بعدها، بالمسافة اللي في أولها. علامات التنصيص في [[echo]] هي اللي بتبيّن المسافة. [[for /f %%b in ("%%a")]] بيقسم النص (مش ملف، عشان التنصيص) على المسافات، وأول كلمة = العنوان نضيف. من غيرها [[http://%ip%:3000]] كان هيبقى [[http:// 192.168.1.65:3000]] لينك بايظ.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** من CMD **عادي** (مش أدمن): [[ipconfig /displaydns >nul]] و [[echo %errorlevel%]]، وبعدين [[ipconfig /nosuch]] و [[echo %errorlevel%]].`, done: R`الأول [[errorlevel]] [[1]] (من غير [[>nul]] بيطبع [[The requested operation requires elevation.]] على ويندوز 11 الجديد). والتاني طبع [[Error: unrecognized or incomplete command line.]] وبعدها صفحة [[USAGE]] كاملة و [[errorlevel]] [[1]].`, sol: R`~~~bat ip4.bat
@echo off
ipconfig /displaydns >nul
echo rc=%errorlevel%
ipconfig /displaydns
ipconfig /nosuch > o.txt
echo rc=%errorlevel%
~~~

~~~text الناتج (وأول ٤ سطور من o.txt)
rc=1
The requested operation requires elevation.
rc=1

Error: unrecognized or incomplete command line.

USAGE:
~~~

على ويندوز 11 الجديد (Build 26300) [[/displaydns]] بقى محتاج أدمن. وأي switch غلط بيطبع الرسالة وصفحة [[USAGE]] كاملة على الـ stdout وكود 1. فلو سكربتك بيكتب ناتج [[ipconfig]] في ملف، اتأكد من الكود: الملف ممكن يبقى صفحة help مش بيانات.` },
            { lvl: 'تحدي', t: R`**اشرحها:** اكتب لزميل ٣ سطور: لو شاف IPv4 بيبدأ بـ [[169.254]]، أو [[192.168.1.x]] ومعاه Gateway، أو [[172.24.x.x]] من غير Gateway تحت [[vEthernet]]، كل واحد معناه إيه ويعمل إيه.`, done: R`كل سطر فيه مصدر العنوان: [[169.254]] = مخدش من الراوتر (DHCP)، شوف الكابل أو الواي فاي. [[192.168.1.x]] بـ Gateway = اتصالك الحقيقي، وده اللي تفتحه من الموبايل. [[172.24.x.x]] = كارت افتراضي بتاع WSL و Docker، متستخدموش للنت.`, sol: R`~~~text الرد
- 169.254.x.x: الكارت مخدش عنوان من الراوتر (DHCP)، فويندوز إدّى نفسه عنوان مؤقت ملوش نت. شوف الكابل أو الواي فاي، وبعدين ipconfig /renew.
- 192.168.1.x ومعاه Default Gateway: ده اتصالك الحقيقي بالراوتر، والعنوان ده اللي تكتبه في الموبايل (http://192.168.1.x:3000) وهو على نفس الواي فاي.
- 172.24.x.x تحت vEthernet ومن غير Gateway: كارت افتراضي بين ويندوز و WSL أو Docker، شغال جوه الجهاز بس. متديهوش لحد ومتستخدموش للنت.
~~~

العلامة اللي بتفرّق بينهم: الـ Gateway (موجود ولا لأ) واسم الكارت فوق العنوان (تمرين 1).` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[ipconfig /?]] (قراية بس، متشغّلش [[/release]] ولا [[/renew]]): إزاي تجدد كارت واحد بس بدل كلهم؟ وإيه اللي بيحصل لو مكتبتش اسم كارت؟`, done: R`كتبت الشكل من الـ help نفسه: [[ipconfig /renew EL*]] بيجدد أي كارت اسمه بيبدأ بـ EL (الـ [[*]] و [[?]] مسموحين)، والسطر [[if no adapter name is specified, then the IP address leases for all adapters bound to TCP/IP will be released or renewed]]. التجديد نفسه في درس «ipconfig /release /renew».`, sol: R`~~~cmd
ipconfig /? | findstr /i /c:"adapter name is specified" /c:"/renew EL" /c:"wildcard" /c:"*Con*"
~~~

~~~text الناتج
                       (wildcard characters * and ? allowed, see examples)
For Release and Renew, if no adapter name is specified, then the IP address
    > ipconfig /renew EL*            ... renew any connection that has its
    > ipconfig /release *Con*        ... release all matching connections,
~~~

اسم الكارت بييجي بعد [[/renew]]، و [[*]] و [[?]] مسموحين: [[ipconfig /renew "Wi-Fi"]] أو [[ipconfig /renew Wi*]]. ومن غير اسم كل الكروت بتتجدد مع بعض، يعني الـ VPN واتصالات WSL كمان بتتأثر. (القراية بس من الـ help، والتجديد نفسه في درس [[ipconfig /release /renew]] لأنه بيقطع النت.)` },
          ],
          deep: {
            why: R`عايز تفتح موقعك من الموبايل على نفس الواي فاي (محتاج IP جهازك)، أو النت فيه مشكلة وعايز تعرف الجهاز واخد IP ولا لأ، أو غيّرت DNS ومحتاج تمسح الكاش. زي [[ip a]] في لينكس.`,
            how: R`[[ipconfig]] كل الكروت وعناوينها. [[ipconfig /all]] تفاصيل كاملة: MAC، وDNS، والـ DHCP.

[[ipconfig /flushdns]] يمسح DNS cache (مفيد بعد تغيير hosts أو DNS). على ويندوز 11 الجديد ممكن يطلب CMD كأدمن.

عنوانك على الواي فاي: ابص على «Wireless LAN adapter Wi-Fi» وخد الـ IPv4 Address.

الـ Default Gateway هو عنوان الراوتر بتاعك. الـ DNS Servers هم اللي بتسألهم عن الدومينات.`,
            when: "إيجاد عنوان الجهاز على الشبكة. بعد تغيير DNS. مشاكل الشبكة.",
            mistakes: "الخلط بين IPv4 الحقيقي والـ 169.254.x.x: ده Automatic Private IP Address ومعناه مش قادر يتصل بـ DHCP (راوترك)."
          },
          teach: R`## الفكرة

[[ipconfig]] (من IP configuration) بيعرض إعدادات الشبكة لكل «كارت شبكة» في الجهاز. اتجرب في CMD على ويندوز 11 على لابتوب متوصل بالواي فاي.

---

## ١. [[ipconfig]]

~~~cmd
ipconfig
~~~

الناتج قسم لكل كارت. على الجهاز ده طلع ٨ كروت! أغلبهم كده:

~~~text كارت مش متوصل
Ethernet adapter Ethernet:

   Media State . . . . . . . . . . . : Media disconnected
   Connection-specific DNS Suffix  . :
~~~

[[Media disconnected]] يعني الكارت ده مش متوصل بحاجة (هنا كابل الشبكة مش متركب)، اتجاهله. والقسم المهم هو الكارت اللي انت متوصل بيه:

~~~text كارت الواي فاي
Wireless LAN adapter Wi-Fi:

   Connection-specific DNS Suffix  . :
   Link-local IPv6 Address . . . . . : fe80::84e:34ec:cd48:1b6e%13
   IPv4 Address. . . . . . . . . . . : 192.168.1.65
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.1
~~~

### نقرا السطور

| السطر | القيمة | معناها |
|---|---|---|
| [[IPv4 Address]] | [[192.168.1.65]] | عنوان جهازك **جوه شبكة البيت**. ده اللي تكتبه في الموبايل عشان تفتح سيرفرك: [[http://192.168.1.65:3000]] |
| [[Subnet Mask]] | [[255.255.255.0]] | أنهي جزء من العنوان هو «الشبكة»: الـ ٣ أرقام الأولى ([[192.168.1]]) ثابتة لكل الأجهزة اللي معاك، والأخير بيفرّق بينهم |
| [[Default Gateway]] | [[192.168.1.1]] | الراوتر: أي حاجة رايحة برا الشبكة (النت) بتعدّي عليه |
| [[Link-local IPv6 Address]] | [[fe80::...]] | عنوان IPv6 شغّال جوه الشبكة المحلية بس |

وكان فيه كارت تاني متوصل: [[vEthernet (WSL (Hyper-V firewall))]] بـ IPv4 [[172.24.160.1]] ومن غير Gateway. ده كارت افتراضي بتاع WSL و Docker، مش اتصالك بالنت.

---

## ٢. [[ipconfig /all]]

[[/all]] بيضيف لكل كارت سطور كتير. ده الجزء الزيادة في كارت الواي فاي (الـ MAC متخبي جزء منه):

~~~text الناتج (جزء)
   Description . . . . . . . . . . . : Intel(R) Wi-Fi Adapter
   Physical Address. . . . . . . . . : 84-1B-77-XX-XX-XX
   DHCP Enabled. . . . . . . . . . . : Yes
   Lease Obtained. . . . . . . . . . : Tuesday, October 6, 2026 9:24:09 AM
   Lease Expires . . . . . . . . . . : Wednesday, October 7, 2026 9:24:08 AM
   DHCP Server . . . . . . . . . . . : 192.168.1.1
   DNS Servers . . . . . . . . . . . : fe80::1%13
                                       8.8.8.8
                                       8.8.4.4
                                       192.168.1.1
~~~

| السطر | معناه |
|---|---|
| [[Description]] | الكارت الحقيقي (اسم الهاردوير) |
| [[Physical Address]] | الـ MAC: رقم ثابت للكارت نفسه، ٦ أجزاء بالـ hex |
| [[DHCP Enabled: Yes]] | الـ IP جاي أوتوماتيك من الراوتر (DHCP)، مش متكتب بإيد |
| [[Lease Obtained]] و [[Lease Expires]] | الراوتر «سلّف» الـ IP ده للجهاز من الساعة 9 الصبح ولمدة يوم، وبعدها الجهاز بيجدده |
| [[DHCP Server]] | مين اداله الـ IP (الراوتر نفسه) |
| [[DNS Servers]] | السيرفرات اللي الجهاز بيسألها «الدومين ده IP بتاعه إيه». هنا [[8.8.8.8]] و [[8.8.4.4]] بتوع Google |

---

## ٣. [[ipconfig /flushdns]]

ويندوز بيحفظ ردود الـ DNS شوية (cache) عشان ميسألش كل مرة. [[/flushdns]] بيمسح الحاجات دي، فأول طلب بعدها يسأل من جديد. مفيد لما تغيّر الـ DNS بتاع دومين أو ملف hosts ولسه بيفتح القديم. على ويندوز 11 اللي اتجرّب عليه (build 26300) الأمر ده من CMD عادي (مش أدمن) طلّع [[The requested operation requires elevation.]] ورجّع errorlevel [[1]]، ونفس الكلام لـ [[/displaydns]]؛ في نسخ ويندوز أقدم كانوا بيشتغلوا من غير أدمن. فلو طلعتلك الرسالة دي، افتح CMD كأدمن (Win+X ثم Terminal (Admin)). والرسالة اللي بتطلع لما ينجح (من توثيق ipconfig):

~~~text الناتج
Successfully flushed the DNS Resolver Cache.
~~~

### switches تانية

| الـ switch | بيعمل إيه | جربته |
|---|---|---|
| [[ipconfig /registerdns]] | سجّل اسم الجهاز وعنوانه عند سيرفر الـ DNS تاني، وجدّد الـ DHCP | من الوثائق، أدمن. بيفرق في شبكة شركة لما زمايلك مش لاقيين جهازك بالاسم بعد ما الـ IP اتغيّر. في البيت مالوش لازمة |
| [[ipconfig /showclassid]] | اعرض الـ DHCP class IDs اللي كارت معيّن مسموحله بيها | (اتشغّل فعلًا) [[ipconfig /showclassid nosuchadapter]] طبع [[The operation failed as no adapter is in the state permissible for this operation.]] و errorlevel **0** رغم الفشل. الصح [[ipconfig /showclassid "Wi-Fi"]] بالاسم اللي ظاهر في [[ipconfig]] |
| [[ipconfig /setclassid]] | حط الكارت في class معيّن، فسيرفر الـ DHCP يدّيله إعدادات مختلفة (DNS أو gateway) | من الوثائق، أدمن وبيغيّر الكارت: [[ipconfig /setclassid "Wi-Fi" LabClass]]، و [[ipconfig /setclassid "Wi-Fi"]] من غير اسم بيشيله. محتاج سيرفر DHCP متظبط على الـ class ده، فده شغل شبكات شركات |

---

## الخلاصة

| عايز | اكتب | بص على |
|---|---|---|
| IP جهازك على الشبكة | [[ipconfig]] | [[IPv4 Address]] تحت الكارت المتوصل |
| IP الراوتر | [[ipconfig]] | [[Default Gateway]] |
| الـ MAC والـ DNS | [[ipconfig /all]] | [[Physical Address]] و [[DNS Servers]] |
| امسح كاش الـ DNS | [[ipconfig /flushdns]] | |

لو الـ IPv4 بيبدأ بـ [[169.254]] يبقى الجهاز مخدش IP من الراوتر خالص. والمقابل في لينكس [[ip a]] و [[ip route]].`,
          lines: [
            R`بيعرض لكل كارت شبكة (واي فاي وكابل وكروت افتراضية): الـ [[IPv4 Address]] بتاعك على الشبكة، والـ [[Subnet Mask]]، والـ [[Default Gateway]] وده عنوان الراوتر. الكارت اللي مش متوصل بيظهر [[Media disconnected]]. زي [[ip a]] في لينكس.`,
            R`[[/all]] بيضيف التفاصيل: الـ MAC (اسمه [[Physical Address]])، وسيرفرات الـ DNS، وهل العنوان جاي أوتوماتيك من الراوتر ([[DHCP Enabled]])، وإمتى الـ lease بيخلص. ده اللي تبعته لحد بيساعدك في مشكلة شبكة.`,
            R`[[/flushdns]] بيمسح الردود اللي ويندوز حافظها عن الدومينات (الـ DNS cache)، فأول طلب بعدها يسأل من جديد. مفيد بعد تعديل ملف hosts أو تغيير DNS دومين والمتصفح لسه بيفتح القديم. على ويندوز 11 الجديد ممكن يطلب CMD كأدمن.`,
          ],
          sol: R`[[ipconfig]] بيطبع قسم لكل كارت، دوّر على الكارت اللي انت متوصل بيه ([[Wireless LAN adapter Wi-Fi]] أو [[Ethernet adapter Ethernet]]). تحته [[IPv4 Address. . . : 192.168.1.15]] ده الـ IP المحلي، و [[Default Gateway . . . : 192.168.1.1]] ده الراوتر.

اتجاهل كروت زي [[vEthernet (WSL)]] (في النسخ الجديدة اسمه [[vEthernet (WSL (Hyper-V firewall))]]) أو اللي تحتها [[Media disconnected]]، دي مش اتصالك الحقيقي. ولو الـ IPv4 بيبدأ بـ [[169.254]] يبقى الجهاز مخدش IP من الراوتر (مشكلة DHCP أو الكابل). والـ IP ده مش اللي الناس بتشوفه على النت، ده جوه شبكة البيت بس.`
        },
        {
          cmd: "ping / tracert / nslookup",
          ref: [{ t: "Microsoft Learn: ping", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping" }, { t: "Microsoft Learn: tracert", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert" }, { t: "Microsoft Learn: nslookup", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup" }],
          title: "اختبار الاتصال",
          desc: R`تلات أوامر لتشخيص «النت مش شغال» أو «الموقع مش بيفتح». [[ping]] بيبعت رسايل صغيرة للجهاز ويقيس الوقت لحد ما يرد: لو رد يبقى واصل. و [[-n 4]] عدد المرات (في ويندوز الافتراضي 4 وبيقف لوحده، و [[-t]] يفضل لحد Ctrl+C). خلي بالك: [[-n]] في لينكس معناها حاجة تانية، والعدد هناك [[-c]].

[[tracert]] بيوريك الطريق كله من جهازك للسيرفر، راوتر راوتر، فتعرف المشكلة واقفة فين (زي traceroute). و [[nslookup]] بيسأل الـ DNS: الدومين ده بيشاور على أنهي IP؟ (زي dig، وفيه درس لوحده في «الشبكات بعمق»).

ping بيفشل مش معناه الجهاز واقع: سيرفرات كتير (وراوترات) قافلة الرد على ping عن قصد. لو موقع مش بيرد على ping بس بيفتح في المتصفح، ده طبيعي.`,
          example: R`ping -n 4 google.com
tracert google.com
nslookup example.com`,
          try: "اعمل nslookup على دومين من دوميناتك واتأكد إنه بيشاور على IP السيرفر.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** جاي من لينكس وكتبت [[ping -c 4 127.0.0.1]]. توقّع الرد، وبعدين شغّله واعرف [[-c]] في ويندوز معناها إيه من [[ping /?]].`, done: R`الرد [[Access denied. Option -c requires administrative privileges.]] و [[errorlevel]] [[1]]: [[-c]] في ويندوز معناها routing compartment (حاجة متقدمة محتاجة أدمن)، والعدد هنا [[-n 4]].`, sol: R`~~~bat pg1.bat
@echo off
ping -c 4 127.0.0.1
echo rc=%errorlevel%
ping /? | findstr /c:" -c " /c:" -n "
~~~

~~~text الناتج
Access denied. Option -c requires administrative privileges.
rc=1
    -n count       Number of echo requests to send.
    -c compartment Routing compartment identifier.
~~~

نفس الحرف ومعنى تاني خالص: في لينكس [[-c]] = عدد، وفي ويندوز [[-c]] = «routing compartment» (فصل شبكات جوه نفس الجهاز، للأدمن). العدد في ويندوز [[-n]]. ونفس المصيدة مع [[-i]] (في ويندوز TTL مش interval) و [[-t]] (في ويندوز ping للأبد).` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** شغّل ٤ أوامر وبعد كل واحد [[echo %errorlevel%]]: [[ping -n 2 127.0.0.1]] و [[ping -n 1 nosuchhost.invalid]] و [[ping -n 2 -w 500 192.0.2.1]] و [[nslookup nosuchhost.invalid]].`, done: R`الأكواد [[0]] و [[1]] و [[1]] و [[0]]. التاني قال [[Ping request could not find host nosuchhost.invalid. Please check the name and try again.]]، والتالت [[Request timed out.]] و [[Lost = 2 (100% loss)]]. والرابع قال [[*** UnKnown can't find nosuchhost.invalid: Non-existent domain]] ومع ذلك رجّع [[0]]: [[nslookup]] مينفعش تبني عليه [[if errorlevel]]، اقرا الناتج بـ [[findstr]].`, sol: R`~~~bat pg2.bat
@echo off
ping -n 2 127.0.0.1
echo rc=%errorlevel%
ping -n 1 nosuchhost.invalid
echo rc=%errorlevel%
ping -n 2 -w 500 192.0.2.1
echo rc=%errorlevel%
nslookup nosuchhost.invalid
echo rc=%errorlevel%
~~~

من تشغيل الدرس الأول على شبكة عادية: الأكواد [[0]] و [[1]] و [[1]] و [[0]]. التاني [[Ping request could not find host nosuchhost.invalid. Please check the name and try again.]]، والتالت [[Request timed out.]] و [[Lost = 2 (100% loss)]]، والرابع [[*** UnKnown can't find nosuchhost.invalid: Non-existent domain]] ومع ذلك [[0]].

ولما شغّلته دلوقتي على جهاز التجربة (عليه برنامج VPN شغال) طلع حاجة تانية تمامًا:

~~~text الناتج (مع VPN، مختصر)
Reply from 127.0.0.1: bytes=32 time<1ms TTL=128
rc=0
Ping request could not find host nosuchhost.invalid. Please check the name and try again.
rc=1
Reply from 192.0.2.1: bytes=32 time<1ms TTL=64
Reply from 192.0.2.1: bytes=32 time<1ms TTL=64
rc=0
DNS request timed out.
    timeout was 2 seconds.
Server:  UnKnown
Address:  8.8.8.8
...
rc=0
~~~

**الدرسين:**
1. [[192.0.2.1]] عنوان «TEST-NET» محجوز للأمثلة ومفيش جهاز عليه في الدنيا، ومع ذلك «رد» في أقل من ملّي ثانية. الـ VPN بيرد على أي ping نيابة عن أي عنوان. علامته: [[time<1ms]] لعنوان برا البيت، و TTL نفس الرقم لكل العناوين. يعني ping ناجح مش دليل إن الجهاز موجود.
2. [[nslookup]] رجّع [[0]] في الحالتين: «الدومين مش موجود» و«مفيش DNS أصلًا». الكود عمره ما بيقول حاجة، فاقرا الناتج (مشروع [[netcheck.bat]] بيدوّر على سطر [[Name:]]).` },
            { lvl: 'تطبيق', t: R`**ابني:** [[up.bat HOST]] بيطبع [[up]] أو [[down]] ويخرج بـ [[0]] أو [[1]]، بس من غير ما يعتمد على errorlevel بتاع ping: [[ping -n 1 -w 1000 %1 | findstr TTL= >nul && echo up || echo down]].`, done: R`[[up.bat 127.0.0.1]] طبع [[up]] و [[up.bat 192.0.2.1]] طبع [[down]]. وعرفت ليه [[TTL=]]: سطر الرد الحقيقي بس اللي فيه TTL، أما [[Destination host unreachable]] فبيرجّع errorlevel [[0]] من غير ما يكون فيه جهاز (درس «ping نجح ومفيش جهاز»). وخد بالك: رد IPv6 مفيهوش [[TTL=]] خالص، فـ [[up.bat ::1]] بيقول [[down]] وهو شغال؛ الأضمن [[findstr /c:"time=" /c:"time<"]].`, sol: R`~~~bat up.bat
@echo off
rem up.bat HOST : up/down from the reply line itself, not from ping's errorlevel
ping -n 1 -w 1000 %1 | findstr TTL= >nul && (echo up& exit /b 0) || (echo down& exit /b 1)
~~~

~~~text الناتج: 127.0.0.1، ثم 192.0.2.1، ثم ::1
up
up
down
~~~

- [[127.0.0.1]]: [[up]]، صح.
- [[192.0.2.1]]: [[up]] على جهاز التجربة بسبب الـ VPN (تمرين 2). على شبكة عادية [[down]] زي ما الدرس بيقول.
- [[::1]]: **[[down]] وهو شغال!** سطر الرد في IPv6 شكله [[Reply from ::1: time<1ms]] من غير [[TTL=]] خالص.

الإصلاح: دوّر على الوقت بدل الـ TTL، لأنه موجود في رد IPv4 و IPv6، ومش موجود في [[Destination host unreachable]]:

~~~bat up.bat
@echo off
ping -n 1 -w 1000 %1 | findstr /c:"time=" /c:"time<" >nul && (echo up& exit /b 0) || (echo down& exit /b 1)
~~~

النسخة المصلّحة طبعت [[up]] لـ [[::1]] و [[up]] لـ [[127.0.0.1]] و [[down]] لـ [[nosuchhost.invalid]]. ونفس الفكرة استخدمناها في [[netcheck.bat]] و [[pinglog.bat]].` },
            { lvl: 'سريع', t: R`**بيانات حقيقية:** [[ping -n 1 localhost]] و [[ping -n 1 -4 localhost]]. بص على أول سطر في الاتنين.`, done: R`الأول [[Pinging LAB-PC [::1] with 32 bytes of data:]] (IPv6) والتاني [[Pinging LAB-PC [127.0.0.1] ...]]. يعني [[localhost]] في ويندوز بيروح لـ IPv6 الأول، وده سبب إن سيرفر سامع على [[127.0.0.1]] بس ممكن «ميردش» على [[localhost]] في برامج تانية.`, sol: R`~~~cmd
ping -n 1 localhost | findstr /b "Pinging"
ping -n 1 -4 localhost | findstr /b "Pinging"
~~~

~~~text الناتج
Pinging LAB-PC [::1] with 32 bytes of data:
Pinging LAB-PC [127.0.0.1] with 32 bytes of data:
~~~

[[localhost]] اتحوّل لاسم الجهاز وعنوان [[::1]] (IPv6) الأول. [[-4]] بيجبره على IPv4. فلو سيرفر سامع على [[127.0.0.1]] بس، برنامج بيتصل بـ [[localhost]] ممكن يجرّب [[::1]] الأول ويلاقي «refused». الحل إن السيرفر يسمع على الاتنين، أو تكتب [[127.0.0.1]] صريحة في اللينك.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** [[nslookup]] مش بيجيب IP بس. من [[nslookup]] ثم [[help]] (أو الوثائق) لاقي إزاي تسأل عن سيرفرات الإيميل، وجرّبها على [[example.com]].`, done: R`[[nslookup -type=mx example.com]] طبع [[example.com	MX preference = 0, mail exchanger = (root)]]. ده «null MX»: الدومين بيعلن إنه مبيستقبلش إيميل خالص. وجرّبت كمان [[-type=txt]] و [[-type=ns]].`, sol: R`~~~cmd
nslookup -type=mx example.com
nslookup -type=txt example.com
nslookup -type=ns example.com
~~~

من تشغيل الدرس الأول (شبكة عادية): [[example.com	MX preference = 0, mail exchanger = (root)]].

ده «null MX»: سجل MX واحد بأولوية 0 بيشاور على «ولا حاجة»، يعني الدومين بيعلن إنه مبيستقبلش إيميل، وأي سيرفر بريد يرجّع الرسالة فورًا بدل ما يحاول. [[-type=txt]] بيجيب سجلات زي SPF ([[v=spf1 -all]] = ولا سيرفر مسموحله يبعت باسمه)، و [[-type=ns]] سيرفرات الأسماء المسؤولة عن الدومين. وجوه [[nslookup]] التفاعلي نفس الحاجة بـ [[set type=mx]] وبعدين اسم الدومين.

على جهاز التجربة دلوقتي الـ VPN بيقفل الـ DNS المباشر، فالتلاتة طبعوا [[DNS request timed out.]]. سجلات الـ DNS دي من تشغيل الدرس، والأمر نفسه موثّق على Microsoft Learn ([[nslookup set type]]).` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** [[tracert -d -h 2 -w 500 127.0.0.1]] هيطبع كام hop؟ و [[ping -n 1 -l 70000 127.0.0.1]] هيعمل إيه؟ اشرح كل option قبل ما تشغّل.`, done: R`tracert طبع hop واحد [[1    <1 ms    <1 ms    <1 ms  127.0.0.1]] وبعده [[Trace complete.]] ([[-d]] من غير أسامي، و [[-h 2]] أقصى عدد hops، و [[-w 500]] استنى نص ثانية). و ping رفض: [[Bad value for option -l, valid range is from 0 to 65500.]] و [[errorlevel]] [[1]].`, sol: R`~~~bat tr.bat
@echo off
tracert -d -h 2 -w 500 127.0.0.1
ping -n 1 -l 70000 127.0.0.1
echo rc=%errorlevel%
~~~

~~~text الناتج
Tracing route to 127.0.0.1 over a maximum of 2 hops

  1    <1 ms    <1 ms    <1 ms  127.0.0.1

Trace complete.
Bad value for option -l, valid range is from 0 to 65500.
rc=1
~~~

| الـ option | معناه |
|---|---|
| [[-d]] | من غير أسامي (أسرع بكتير، زي [[-n]] في netstat) |
| [[-h 2]] | أقصى عدد hops |
| [[-w 500]] | استنى كل رد نص ثانية بس |
| [[-l]] في ping | حجم البيانات بالبايت، والحد 65500 |

الوصول لـ [[127.0.0.1]] hop واحد لأنه الجهاز نفسه، فالـ trace خلص قبل الحد. والتلات أعمدة [[<1 ms]] = ٣ محاولات لكل hop.` },
          ],
          deep: {
            why: "تشخيص الشبكة: هل الجهاز بيرد؟ وما الطريق للوصول له؟ والـ DNS شايف إيه؟",
            how: R`[[ping google.com]] بيجرّب 4 مرات افتراضيًا ويقف لوحده، على عكس لينكس. [[-n 10]] عدد معين، و [[-t]] يفضل شغال لحد Ctrl+C، و [[-4]] يجبره على IPv4. و [[Request timed out]] معناها مفيش رد، وممكن يكون فايروول قافل ping مش إن الجهاز واقع.

[[tracert google.com]] الطريق كامل، و [[tracert /d]] من غير ما يحوّل كل IP لاسم (أسرع بكتير).

[[nslookup example.com]] بيسأل الـ DNS عن الـ IP. [[nslookup example.com 8.8.8.8]] يسأل سيرفر معين بدل اللي متظبط عندك.`,
            when: "الموقع مش بيفتح. الـ DNS لسه مش منتشر. لتشخيص بطء الشبكة.",
            mistakes: "ping بيوقف لوحده في ويندوز، بس لو عايزه يفضل زي لينكس استخدم [[-t]]."
          },
          teach: R`## الفكرة

٣ أوامر، كل واحد بيجاوب سؤال لما «النت مش شغال» أو «الموقع مش بيفتح»:

| الأمر | السؤال |
|---|---|
| [[ping]] | الجهاز ده بيرد عليا؟ وفي قد إيه؟ |
| [[tracert]] | الطريق ليه بيعدّي على مين؟ |
| [[nslookup]] | الدومين ده IP بتاعه إيه؟ |

كله اتجرب في CMD على ويندوز 11 من شبكة بيت في مصر.

---

## ١. [[ping -n 4 google.com]]

~~~cmd
ping -n 4 google.com
~~~

~~~text الناتج
Pinging google.com [142.251.209.206] with 32 bytes of data:
Reply from 142.251.209.206: bytes=32 time=57ms TTL=118
Reply from 142.251.209.206: bytes=32 time=51ms TTL=118
Reply from 142.251.209.206: bytes=32 time=74ms TTL=118
Reply from 142.251.209.206: bytes=32 time=115ms TTL=118

Ping statistics for 142.251.209.206:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds:
    Minimum = 51ms, Maximum = 115ms, Average = 74ms
~~~

### نقرا الناتج

- أول سطر: ping حوّل [[google.com]] لـ IP ([[142.251.209.206]]) الأول، وبعت رسايل حجم كل واحدة [[32 bytes]].
- [[-n 4]]: ابعت ٤ رسايل (n من number). ده الافتراضي أصلًا في ويندوز، وبعدها بيقف لوحده.
- [[time=57ms]]: الرسالة راحت ورجعت في ٥٧ ميلي ثانية (الثانية = 1000ms). الرقم ده بيتغير كل مرة، عشان كده في الآخر [[Minimum]] و [[Maximum]] و [[Average]].
- [[TTL=118]] (Time To Live): عداد بيقل ١ عند كل راوتر في السكة. مش محتاجه دلوقتي.
- [[Lost = 0 (0% loss)]]: مفيش ولا رسالة ضاعت، وده أهم رقم.

### لو مفيش رد

جربت IP مفيش حد عليه (و [[-w 1000]] يعني استنى ثانية بس لكل رد):

~~~text الناتج
Request timed out.
Request timed out.

Ping statistics for 10.255.255.1:
    Packets: Sent = 2, Received = 0, Lost = 2 (100% loss),
~~~

خلي بالك: سيرفرات كتير بتتجاهل ping عن قصد، فـ [[Request timed out]] مش دايمًا معناها إنه واقع.

> [[-n]] في لينكس معناها حاجة تانية خالص، والعدد هناك [[-c 4]]. و ping في لينكس مش بيقف لوحده.

---

## ٢. [[tracert google.com]]

~~~text الناتج
Tracing route to google.com [142.251.209.206]
over a maximum of 30 hops:

  1    12 ms    17 ms    46 ms  192.168.1.1 [192.168.1.1]
  2    21 ms    27 ms     5 ms  198.51.100.1
  3     4 ms     5 ms     5 ms  10.35.33.145 [10.35.33.145]
  4     8 ms    23 ms    38 ms  10.35.33.146 [10.35.33.146]
  5    12 ms     5 ms     9 ms  10.45.28.77 [10.45.28.77]
  6    16 ms     7 ms    11 ms  81.52.188.108
  7    68 ms   101 ms    56 ms  193.251.152.113
  8     *       48 ms     *     72.14.222.118
  9    60 ms    79 ms    56 ms  ncmrsa-am-in-f14.1e100.net [142.251.209.206]

Trace complete.
~~~

كل سطر اسمه **hop**: راوتر الباكت عدّى عليه في السكة.

| العمود | معناه |
|---|---|
| الرقم الأول | ترتيب الـ hop. [[1]] هو الراوتر بتاعك ([[192.168.1.1]]) |
| ٣ أوقات | tracert بيجرب كل hop ٣ مرات |
| [[*]] | المحاولة دي مرجعش ليها رد (الراوتر ده مش بيرد على كل المحاولات، والطريق كمّل عادي) |
| الآخر | عنوان الراوتر، واسمه لو ليه |

الـ hops اللي في النص راوترات شركة النت والشبكات اللي بعدها، و hop 9 هو سيرفر جوجل نفسه (نفس الـ IP اللي ping طلّعه). لو النت واقف، tracert بيوريك فين بالظبط: لو hop 1 نفسه مش بيرد، المشكلة في الراوتر أو الواي فاي عندك.

---

## ٣. [[nslookup example.com]]

~~~text الناتج
Server:  UnKnown
Address:  fe80::1

Non-authoritative answer:
Name:    example.com
Addresses:  2606:4700:10::ac42:93f3
	  2606:4700:10::6814:179a
	  104.20.23.154
	  172.66.147.243
~~~

| السطر | معناه |
|---|---|
| [[Server]] و [[Address]] الأولانيين | سيرفر الـ DNS اللي اتسأل (هنا الراوتر). [[UnKnown]] معناها إن الراوتر ملوش اسم، عادي |
| [[Non-authoritative answer]] | الرد جه من سيرفر وسيط عنده نسخة، مش من سيرفر الدومين الأصلي. عادي |
| [[Name]] | الدومين اللي سألت عليه |
| [[Addresses]] | الـ IPs بتاعته: ٢ IPv6 (اللي فيهم [[:]]) و ٢ IPv4 |

وظهر كمان سطر [[DNS request timed out.]]: nslookup بيحاول يعرف اسم سيرفر الـ DNS نفسه الأول، والراوتر مردّش، عشان كده كتب [[UnKnown]]. الرد الأساسي وصل عادي.

---

## ٤. switches ping و tracert، اتجرّبت على الجهاز نفسه

اتجربوا على [[127.0.0.1]] و [[localhost]] و [[::1]] (الجهاز بيكلّم نفسه)، عشان الناتج يبقى ثابت ومن غير VPN الجهاز ولا عناوين حقيقية. اسم الجهاز في الناتج اتكتب [[lab-pc]]. على جهاز تاني أو موقع، نفس الـ switches بالظبط بس الأرقام هتختلف.

### ping

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[ping -t]] | فضل ابعت لحد ما توقفه بـ [[Ctrl+C]] (والـ [[Ctrl+Break]] يطبع الإحصائيات ويكمّل) | [[ping -t 127.0.0.1]] فضل يطبع [[Reply from 127.0.0.1: bytes=32 time<1ms TTL=128]] كل ثانية لحد ما اتقفل بعد ٤ ثواني (٤ ردود). مفيد وانت بتشيل وتركّب كابل أو بتعيد تشغيل راوتر: تشوف إمتى الرد رجع |
| [[ping -l]] | حجم البيانات في كل باكت بالبايت (الافتراضي 32، والحد 65500) | [[ping -n 1 -l 1500 127.0.0.1]] طبع [[Pinging 127.0.0.1 with 1500 bytes of data:]] و [[bytes=1500]] |
| [[ping -f]] | ممنوع الباكت يتقسم في الطريق (Don't Fragment) | مع [[-l]] بيكشف أكبر باكت الطريق بيستحمله (MTU): [[ping -n 1 -f -l 1472 127.0.0.1]] رد عادي. على طريق حقيقي MTU بتاعه 1500، [[-l 1473]] بيطلّع [[Packet needs to be fragmented but DF set.]] (من الوثائق: الجهاز نفسه مفيهوش حد 1500). و [[-f]] لـ IPv4 بس: [[ping -n 1 -f ::1]] طلّع [[Ping request could not find host ::1.]] |
| [[ping -i]] | الـ TTL: أقصى عدد راوترات يعدّي عليها قبل ما يترمي | [[ping -n 1 -i 1 127.0.0.1]] رد عادي لأن مفيش راوتر في النص. على عنوان بعيد، [[-i 1]] بيرجّع [[TTL expired in transit]] من أول راوتر، وده بالظبط اللي tracert بيعمله وهو بيزوّد الرقم واحد واحد |
| [[ping -w]] | استنى كل رد كام **millisecond** (الافتراضي 4000) | [[ping -n 1 -w 500 127.0.0.1]] رد عادي. على جهاز مش بيرد بيخلي كل محاولة نص ثانية بدل ٤ ثواني، فالسكربت اللي بيفحص 20 جهاز يخلص أسرع |
| [[ping -4]] | استخدم IPv4 بس | [[ping -n 1 -4 localhost]] طبع [[Pinging lab-pc [127.0.0.1] with 32 bytes of data:]] |
| [[ping -6]] | استخدم IPv6 بس | [[ping -n 1 -6 localhost]] طبع [[Pinging lab-pc [::1] with 32 bytes of data:]] و [[Reply from ::1: time<1ms]] (من غير [[TTL=]]: رد IPv6 شكله كده، فسكربت بيدوّر على [[TTL=]] هيفتكره فشل) |

### tracert

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[tracert -d]] | متدوّرش على أسامي الراوترات، اكتب أرقام | [[tracert -d -h 3 -w 500 127.0.0.1]] طبع [[1    <1 ms    <1 ms    <1 ms  127.0.0.1]]. من غير [[-d]] نفس السطر طلع باسم من ملف [[hosts]]، وعلى طريق حقيقي البحث عن الأسامي بياخد ثواني لكل hop |
| [[tracert -h]] | أقصى عدد hops (الافتراضي 30) | [[Tracing route to 127.0.0.1 over a maximum of 3 hops]] |
| [[tracert -w]] | استنى كل رد كام ms | مع [[-w 500]] الـ hop اللي مبيردش ([[*]]) بياخد نص ثانية بدل ٤ |
| [[tracert -4]] | IPv4 بس | [[tracert -4 -h 2 localhost]] طبع [[Tracing route to lab-pc [127.0.0.1]]] |
| [[tracert -6]] | IPv6 بس | [[tracert -6 -h 2 localhost]] طبع [[Tracing route to lab-pc [::1]]] و [[1    <1 ms    <1 ms    <1 ms  lab-pc [::1]]] |
| [[tracert -j]] | loose source route: عدّي على الراوترات دي في الطريق | [[tracert -j 127.0.0.1 -h 2 127.0.0.1]] طلّع [[1  General failure.]]، و [[tracert -6 -j 127.0.0.1 ::1]] طلّع [[The option -j is only supported for IPv4.]]. أغلب الراوترات بترفض source routing لأسباب أمان، فعمليًا مش هتستخدمه |

---

## الخلاصة

| عايز تعرف | اكتب | بص على |
|---|---|---|
| واصل ولا لأ | [[ping -n 4 google.com]] | [[Lost]] و [[time]] |
| المشكلة فين في السكة | [[tracert google.com]] | أول hop مش بيرد |
| الدومين على أنهي IP | [[nslookup example.com]] | [[Address]] تحت [[Name]] |

المقابل في لينكس: [[ping -c 4]] و [[traceroute]] و [[dig]].`,
          lines: [
            R`بيبعت 4 رسايل صغيرة (ICMP) لـ google.com ويستنى الرد، وكل رد بيطبع الوقت بالـ ms، وفي الآخر ملخص كام اتبعت وكام ضاع. [[-n]] في ويندوز معناها عدد المرات (في لينكس [[-c]])، ومن غيرها ويندوز بيبعت 4 ويقف لوحده.`,
            R`بيوريك كل راوتر في السكة لحد جوجل، سطر لكل hop (لحد 30) وفيه 3 أوقات. سطر فيه [[*]] يعني الراوتر ده مردّش، وده مش لازم يبقى مشكلة لو اللي بعده كمّل. زي [[traceroute]] في لينكس، وبياخد وقت.`,
            R`بيسأل سيرفر الـ DNS بتاعك الدومين ده بيشاور على أنهي IP، زي [[dig]]. أول سطرين ([[Server]] و [[Address]]) هما سيرفر الـ DNS نفسه، والإجابة تحت [[Name]] و [[Addresses]]. و [[Non-authoritative answer]] معناها الرد مش جاي من السيرفر الأصلي للدومين، وده طبيعي.`,
          ],
          sol: R`[[nslookup yourdomain.com]] بيطبع الأول [[Server:]] و [[Address:]] بتوع الـ DNS اللي سألته (غالبًا الراوتر، ولو اسمه طلع [[UnKnown]] ده عادي: معناه إن الراوتر ملوش اسم في الـ DNS)، وبعدين [[Non-authoritative answer:]] وتحته [[Name:]] و [[Address:]] (أو [[Addresses:]] لو الدومين ليه أكتر من IP). الـ Address الأخيرة لازم تبقى IP السيرفر بتاعك.

لو IP تاني: إما الـ A record غلط، أو غيّرته قريب والكاش لسه قديم (استنى أو [[ipconfig /flushdns]])، أو الدومين ورا Cloudflare بالسحابة البرتقالي، فهتشوف IPs بتوع Cloudflare وده طبيعي. ولو [[Non-existent domain]] يبقى الـ record مش موجود أصلًا.`
        },
        {
          cmd: "systeminfo / whoami",
          ref: [{ t: "Microsoft Learn: systeminfo", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/systeminfo" }, { t: "Microsoft Learn: whoami", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/whoami" }],
          title: "معلومات الجهاز",
          desc: R`[[systeminfo]] بيطلع تقرير كامل عن الجهاز: اسم الجهاز، ونسخة ويندوز ورقم الـ build، والرام الكلية والفاضية، وتاريخ التسطيب، وآخر مرة اشتغل فيها (System Boot Time)، والتحديثات المتسطبة. بياخد ثواني قبل ما يطبع، وده طبيعي.

[[whoami]] بيقولك انت داخل بأنهي يوزر، بالشكل [[اسم-الجهاز\اسم-اليوزر]] (أو الدومين لو جهاز شركة)، و [[whoami /groups]] أو [[/priv]] بيوريك صلاحياتك. و [[hostname]] بيطبع اسم الجهاز بس، وده نفس أمر لينكس.

عشان تاخد سطور معينة من التقرير الطويل: [[systeminfo | findstr /B /C:"OS Name" /C:"Total Physical Memory"]]، و [[/B]] يعني السطر لازم يبدأ بالكلام ده. بس لو ويندوزك بالعربي أسامي السطور هتبقى بالعربي فالفلتر ده مش هيلاقي حاجة.`,
          example: R`systeminfo
whoami
hostname`,
          try: "اعرف نسخة الويندوز والرام من systeminfo.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** على جهاز بيتك (حساب محلي مش شركة) شغّل [[whoami /upn]] و [[echo %errorlevel%]].`, done: R`طبع [[ERROR: Unable to get User Principal Name (UPN) as the current logged-on user]] وتحتها [[is not a domain user.]] و [[errorlevel]] [[1]]. الـ UPN (زي [[ali@company.com]]) موجود بس على أجهزة الدومين، وده اختبار سريع «الجهاز ده جهاز شركة؟».`, sol: R`~~~bat w1.bat
@echo off
whoami /upn
echo rc=%errorlevel%
~~~

~~~text الناتج
ERROR: Unable to get User Principal Name (UPN) as the current logged-on user
       is not a domain user.
rc=1
~~~

الـ UPN شكله [[ali@company.com]] وبيتعمل بس لما الجهاز في دومين شركة (Active Directory). على حساب محلي أو حساب Microsoft في البيت مفيش UPN، والكود 1. يعني [[whoami /upn >nul 2>&1 && echo company machine]] اختبار سريع لسكربت عايز يعرف هو على جهاز شركة ولا لأ.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** احسب وقت [[systeminfo >nul]] ووقت [[ver]] ووقت [[echo %COMPUTERNAME%]]. لو سكربت بيشتغل كل دقيقة ومحتاج اسم الجهاز ونسخة ويندوز، تستخدم إيه؟`, done: R`[[systeminfo]] أخد حوالي [[3.4]] ثانية على جهاز التجربة، و [[ver]] و [[%COMPUTERNAME%]] لحظيين. فالسكربت المتكرر ياخد [[ver]] و [[%COMPUTERNAME%]]، و [[systeminfo]] مرة واحدة في تقرير.`, sol: R`~~~powershell
(Measure-Command { cmd /c "systeminfo >nul" }).TotalSeconds
(Measure-Command { cmd /c "ver >nul" }).TotalMilliseconds
(Measure-Command { cmd /c "echo %COMPUTERNAME% >nul" }).TotalMilliseconds
~~~

~~~text الناتج (جهاز التجربة، والأرقام بتفرق من جهاز لجهاز ومن وقت للتاني)
3.7174566
34.9312
33.1414
~~~

[[systeminfo]] حوالي ٣.٧ ثانية (بيجمع الـ hotfixes والكروت والذاكرة)، و [[ver]] و [[%COMPUTERNAME%]] حوالي ٣٥ ملّي ثانية، وده تقريبًا وقت فتح [[cmd]] نفسه. سكربت كل دقيقة: [[ver]] و [[%COMPUTERNAME%]]. و [[systeminfo]] مرة في تقرير.

~~~text ver
Microsoft Windows [Version 10.0.26300.10253]
~~~` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** [[systeminfo /fo csv | find /c /v ""]] كام سطر؟ وبعدين هات آخر مرة الجهاز اشتغل بـ [[systeminfo /fo list | findstr /b /c:"System Boot Time"]].`, done: R`الـ CSV سطرين بس (الهيدر وسطر القيم كلها)، وسطر الـ boot زي [[System Boot Time:              11/1/2026, 8:54:30 PM]]. لو عملت Restart وشغّلته تاني، الوقت لازم يتغيّر: كده تتأكد إن الـ restart حصل فعلًا.`, sol: R`~~~cmd
systeminfo /fo csv | find /c /v ""
systeminfo /fo list | findstr /b /c:"System Boot Time" /c:"OS Version"
~~~

~~~text الناتج
2
OS Version:                    10.0.26300 N/A Build 26300
System Boot Time:              12/22/2026, 6:40:41 PM
~~~

الـ CSV سطرين: سطر أسامي الأعمدة وسطر القيم كلها، فمفيد لو بتجمع أجهزة كتير في ملف Excel واحد (من كل جهاز سطر القيم بس، [[/nh]]). و [[/fo list]] سطر لكل معلومة، فـ [[findstr /b]] بياخد اللي عايزه. لو عملت Restart ووقت الـ boot متغيّرش، يبقى ويندوز عمل «Fast startup» أو الـ restart محصلش.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** عايز اليوزر بصيغة CSV عشان سكربت: [[whoami /fo csv /nh]]. بيطلع إيه؟ صلّحه.`, done: R`طلع [[ERROR: Invalid syntax.]] و [[Type "WHOAMI /?" for usage.]]: [[/fo]] لازم معاه حاجة يطبعها. [[whoami /user /fo csv /nh]] طبع سطر زي [["lab-pc\ali","S-1-5-21-..."]] (الاسم والـ SID).`, sol: R`~~~bat w4.bat
@echo off
whoami /fo csv /nh
echo rc=%errorlevel%
whoami /user /fo csv /nh
~~~

~~~text الناتج
ERROR: Invalid syntax.
Type "WHOAMI /?" for usage.
rc=1
"LAB-PC\ali","S-1-5-21-...-1001"
~~~

[[/fo]] و [[/nh]] بيشكّلوا ناتج حاجة، ومن غير [[/user]] أو [[/groups]] أو [[/priv]] مفيش حاجة يشكّلوها. الـ SID (خبّيت الجزء الطويل) آخره [[1001]] = أول يوزر اتعمل على الجهاز. و [[500]] بيبقى الـ Administrator المدمج.` },
            { lvl: 'تحدي', t: R`**ابني:** [[machine-card.bat]] بيكتب في [[card.txt]]: اسم الجهاز، واليوزر، و [[OS Version]]، و [[System Boot Time]]، ومستوى النافذة ([[Medium]] ولا [[High]] من [[whoami /groups /fo csv /nh | findstr /c:"Mandatory Level"]]). وكل تشغيلة تكتب الملف من الأول.`, done: R`[[type card.txt]] فيه ٥ سطور، وسطر المستوى فيه [[Medium Mandatory Level]] من نافذة عادية. ولو شغلته مرتين، الملف لسه ٥ سطور (استخدمت [[>]] في أول سطر و [[>>]] في الباقي).`, sol: R`~~~bat machine-card.bat
@echo off
rem machine-card.bat: one card with the basics of this machine -> card.txt (rewritten every run)
setlocal
set "OUT=%~dp0card.txt"
> "%OUT%" echo Computer: %COMPUTERNAME%
>>"%OUT%" echo User: %USERDOMAIN%\%USERNAME%
systeminfo /fo list | findstr /b /c:"OS Version" /c:"System Boot Time" >> "%OUT%"
for /f "tokens=1 delims=," %%g in ('whoami /groups /fo csv /nh ^| findstr /c:"Mandatory Level"') do >>"%OUT%" echo Level: %%~g
type "%OUT%"
~~~

~~~text الناتج (مرتين ورا بعض، نفس الناتج)
Computer: LAB-PC
User: LAB-PC\ali
OS Version:                    10.0.26300 N/A Build 26300
System Boot Time:              12/22/2026, 6:40:41 PM
Level: Mandatory Label\Medium Mandatory Level
~~~

٥ سطور، و [[find /c /v "" < card.txt]] بعد التشغيلة التانية لسه [[5]]: أول سطر [[>]] بيبدأ الملف من الأول، والباقي [[>>]]. [[Medium]] = نافذة عادية، ولو فتحتها «Run as administrator» تبقى [[High]]. و [[%%~g]] بيشيل علامات تنصيص الـ CSV. (النسخة الكاملة بالـ IP والـ gateway في مشروع الوحدة.)` },
            { lvl: 'تحدي', t: R`**اشرحها:** [[whoami /priv | findstr /i Shutdown]] طبع [[SeShutdownPrivilege           Shut down the system                 Disabled]]. يعني انت مش من حقك تقفل الجهاز؟ اكتب الإجابة في سطرين.`, done: R`كتبت إن الصلاحية **موجودة** في الـ token (وإلا مكانتش هتظهر خالص)، و [[Disabled]] معناها إنها مش متفعّلة دلوقتي، والبرنامج اللي محتاجها (زي [[shutdown]]) بيفعّلها لنفسه وقت الاستخدام.`, sol: R`~~~cmd
whoami /priv | findstr /i Shutdown
~~~

~~~text الناتج
SeShutdownPrivilege           Shut down the system                 Disabled
~~~

~~~text الرد
لأ، من حقك: لو مكانتش الصلاحية دي ليك مكانتش هتظهر في اللستة خالص. اللستة = الصلاحيات اللي في الـ token بتاعك.
Disabled معناها «موجودة بس مش متفعّلة دلوقتي». أي برنامج محتاجها (shutdown أو زرار Restart) بيفعّلها لنفسه لحظة ما يستخدمها، وده تصميم مقصود عشان محدش يستخدم صلاحية بالغلط.
~~~` },
          ],
          deep: {
            why: R`استلمت جهاز جديد أو VM، أو حد طالب منك مواصفات جهازك عشان مشكلة، أو عايز تتأكد انت شغال بأنهي يوزر وبصلاحيات إيه قبل ما تعمل حاجة محتاجة أدمن.`,
            how: R`[[systeminfo]] تقرير كامل: اسم الجهاز، ونسخة ويندوز والـ build، والـ CPU، والرام، ووقت آخر boot، والـ hotfixes. بياخد ثواني. ولو عايز سطر معين فلتره: [[systeminfo | findstr /i memory]].

[[whoami]] اسم المستخدم الحالي ([[computer\user]]). [[whoami /groups]] الجروبات، ومن CMD عادي هتلاقي فيها [[Medium Mandatory Level]]، ومن CMD أدمن [[High Mandatory Level]]، فتعرف من غير ما تخمّن. و [[whoami /priv]] الصلاحيات المتاحة.

[[hostname]] اسم الجهاز بس، زي [[%COMPUTERNAME%]].`,
            when: "استلام جهاز جديد أو VM. التأكد إنك Admin. إرسال معلومات support.",
            mistakes: "[[systeminfo]] بطيء. لو محتاج معلومات محددة، استخدم [[ver]]، أو من PowerShell [[Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version]] (wmic اتشال من ويندوز 11 الجديد)."
          },
          teach: R`## الفكرة

٣ أوامر بتعرّفك انت فين: [[systeminfo]] تقرير كامل عن الجهاز، و [[whoami]] انت داخل بأنهي يوزر، و [[hostname]] اسم الجهاز. اتجربوا في CMD على ويندوز 11 على لابتوب فيه 32GB RAM.

---

## ١. [[systeminfo]]

بياخد ثواني قبل ما يطبع (بيجمع معلومات من حتت كتير)، وبعدين بيطلع حوالي ٤٠ سطر. دي أهم السطور (شلت منها سطور فيها بيانات شخصية زي الإيميل ورقم الترخيص):

~~~text الناتج (جزء)
Host Name:                     LAB-PC
OS Name:                       Microsoft Windows 11 Home Single Language
OS Version:                    10.0.26300 N/A Build 26300
Original Install Date:         2/28/2026, 1:45:48 AM
System Boot Time:              10/6/2026, 9:23:44 AM
System Manufacturer:           ASUSTeK COMPUTER INC.
System Type:                   x64-based PC
Processor(s):                  1 Processor(s) Installed.
Total Physical Memory:         32,175 MB
Available Physical Memory:     11,523 MB
Hotfix(s):                     9 Hotfix(s) Installed.
~~~

### نقرا السطور

| السطر | معناه |
|---|---|
| [[OS Name]] | نسخة ويندوز ونوعها (Home) |
| [[OS Version]] | [[10.0]] ثابتة حتى في ويندوز 11، والمهم رقم [[Build]]: من 22000 وطالع يعني ويندوز 11 |
| [[Original Install Date]] | ويندوز اتسطب امتى |
| [[System Boot Time]] | آخر مرة الجهاز اشتغل (من هنا تعرف لو «Restart» حصل فعلًا) |
| [[System Type]] | [[x64]] يعني 64-bit |
| [[Total Physical Memory]] | الـ RAM كلها بالميجا: 32,175 MB يعني حوالي 31.4 جيجا (بنقسم على 1024) |
| [[Available Physical Memory]] | الفاضي منها دلوقتي |
| [[Hotfix(s)]] | عدد تحديثات ويندوز المتسطبة، وتحته رقم كل واحد ([[KB...]]) |

### سطور معينة بس

~~~cmd
systeminfo | findstr /B /C:"OS Name" /C:"Total Physical"
~~~

~~~text الناتج (اتشغّل فعلًا)
OS Name:                       Microsoft Windows 11 Home Single Language
Total Physical Memory:         32,175 MB
~~~

- [[/C:"..."]] دوّر على الكلام ده زي ما هو بالمسافة، وينفع تكررها كذا مرة.
- [[/B]] (من beginning) السطر لازم **يبدأ** بالكلام ده. ليه؟ جربت [[systeminfo | findstr /C:"OS Version"]] من غير [[/B]]، فطلع سطرين: [[OS Version: 10.0.26300 ...]] وكمان [[BIOS Version: American Megatrends ...]]، لأن كلمة BIOS Version فيها [[OS Version]] في نصها. ومع [[/B]] طلع السطر الأول بس.

> لو ويندوزك بالعربي، أسامي السطور هتطلع بالعربي، والفلتر بالإنجليزي مش هيلاقي حاجة.

---

## ٢. [[whoami]]

~~~cmd
whoami
~~~

~~~text الناتج (اتشغّل فعلًا)
lab-pc\ali
~~~

الشكل [[اسم-الجهاز\اسم-اليوزر]]، بحروف سمول. الجزء الأول هنا اسم الجهاز لأنه يوزر محلي، ولو جهاز شركة متوصل بـ domain بيبقى اسم الدومين.

---

## ٣. [[hostname]]

~~~cmd
hostname
~~~

~~~text الناتج (اتشغّل فعلًا)
LAB-PC
~~~

اسم الجهاز بس، بالحروف زي ما اتكتب. ([[systeminfo]] كتبه [[LAB-PC]] كابيتال، و [[whoami]] كتبه سمول، والتلاتة نفس الاسم.) و [[hostname]] نفس الأمر في لينكس والماك.

---

## ٤. switches الشكل والتفاصيل

اتجربت في CMD على ويندوز 11 بيوزر محلي (مش في domain) من نافذة عادية. اسم الجهاز واليوزر اتكتبوا [[lab-pc\ali]]، وأرقام الـ SID اتبدّلت بأرقام وهمية بنفس الشكل.

### systeminfo

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[systeminfo /fo]] | شكل الناتج: [[table]] أو [[list]] (الافتراضي) أو [[csv]] | [[systeminfo /fo csv]] طلّع سطرين بس: سطر عناوين [["Host Name","OS Name","OS Version","OS Manufacturer",...]] وسطر القيم. و [[/fo table]] طلّع 4 سطور (عناوين وخط وقيم عريضة جدًا). [[csv]] هو اللي يتفتح في Excel أو يتقرا في سكربت |
| [[systeminfo /nh]] | من غير سطر العناوين، مع [[table]] أو [[csv]] بس | [[systeminfo /fo csv /nh]] طلّع سطر واحد: القيم بس. مفيد لما بتجمّع أجهزة كتير في ملف واحد بـ [[>>]]: العناوين مرة واحدة في الأول وبعدين كل جهاز سطر |

### whoami

| الـ switch | بيعمل إيه | جربته (اتشغّل فعلًا) |
|---|---|---|
| [[whoami /user]] | اسمك ومعاه الـ SID: الرقم اللي ويندوز بيعرفك بيه فعلًا | طبع [[USER INFORMATION]] وجدول فيه [[lab-pc\ali]] و [[S-1-5-21-1111111111-2222222222-3333333333-1001]]. آخر رقم (الـ RID) [[1001]] لأول يوزر اتعمل على الجهاز، و [[500]] للأدمن الأصلي. الصلاحيات في [[icacls]] بتتربط بالرقم ده، فلو مسحت اليوزر وعملته تاني بنفس الاسم مش هياخد صلاحياته القديمة |
| [[whoami /fo]] | شكل الناتج: [[table]] و [[list]] و [[csv]] | [[whoami /user /fo csv]] طبع [["User Name","SID"]] وتحته [["lab-pc\ali","S-1-5-21-...-1001"]]، و [[/fo list]] طبع [[User Name: lab-pc\ali]] و [[SID:       S-1-5-21-...]] كل واحد في سطر |
| [[whoami /nh]] | من غير سطر العناوين ([[table]] و [[csv]] بس) | [[whoami /user /fo csv /nh]] طبع سطر القيم بس، فـ [[for /f "tokens=2 delims=," %s in ('whoami /user /fo csv /nh') do @echo %~s]] بيطلّع الـ SID لوحده |
| [[whoami /logonid]] | رقم الجلسة (logon session) اللي انت فيها دلوقتي | طبع [[S-1-5-5-0-123456]]. بيتغير كل مرة تعمل تسجيل دخول، فمفيد في اللوجات تفرّق بيه جلستين لنفس اليوزر |
| [[whoami /upn]] | اسمك بشكل [[user@company.com]]: حسابات الدومين بس | [[ERROR: Unable to get User Principal Name (UPN) as the current logged-on user is not a domain user.]] |
| [[whoami /fqdn]] | اسمك الكامل في Active Directory ([[CN=ali,OU=...,DC=company,DC=com]]): الدومين بس | [[ERROR: Unable to get Fully Qualified Distinguished Name (FQDN) as the current logged-on user is not a domain user.]] وكود 1. سكربت يعرف بيه هو على جهاز شركة ولا لأ |
| [[whoami /claims]] | الـ claims (خصائص زي القسم والبلد) اللي سيرفر الدومين بيحطها في التوكن | طبع ولا حاجة وكود 0 على جهاز مش في دومين. بيفرق بس في شركات مفعّلة Dynamic Access Control (من الوثائق) |

و [[whoami /groups]] و [[whoami /priv]] ليهم درس لوحدهم في وحدة اليوزرز والصلاحيات.

---

## ٥. [[msinfo32]]: نفس المعلومات بشباك وتقرير (من الوثائق)

[[msinfo32]] هو شباك System Information: كل اللي في [[systeminfo]] وأكتر بكتير (الدرايفرات والأجهزة والـ IRQs والبرامج اللي بتشتغل مع الويندوز). بيفتح شباك، فالـ switches من صفحة Microsoft Learn ومتشغّلتش في المعمل (والتقرير بيبقى فيه بيانات الجهاز كلها، فمتبعتهوش لحد غير الـ IT اللي محتاجه):

| الـ switch | بيعمل إيه |
|---|---|
| [[msinfo32 /nfo]] | احفظ كل حاجة في ملف [[.nfo]] بيتفتح في نفس الشباك على أي جهاز: [[msinfo32 /nfo C:\lab\pc.nfo]]. ده اللي بيطلبه منك الدعم الفني |
| [[msinfo32 /categories]] | اختار أقسام بعينها بدل الكل (أسرع بكتير)، بـ [[+]] و [[-]]: [[msinfo32 /nfo C:\lab\sum.nfo /categories +SystemSummary]] |
| [[msinfo32 /showcategories]] | اعرض أسامي الأقسام اللي ينفع تكتبها في [[/categories]] |
| [[msinfo32 /report]] | نفس الفكرة بس ملف نص عادي: [[msinfo32 /report C:\lab\pc.txt]] |

ولو عايز نص في الكونسول على طول: [[systeminfo]] (فوق)، أو [[driverquery]] للدرايفرات (درس pnputil و driverquery).

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تقرير كامل | [[systeminfo]] |
| نسخة ويندوز والـ RAM بس | [[systeminfo | findstr /B /C:"OS Name" /C:"Total Physical"]] |
| رقم النسخة بسرعة | [[ver]] (طبع سطر فيه [[Microsoft Windows]] ورقم النسخة [[10.0.26300.9550]]) |
| انا مين | [[whoami]] |
| صلاحياتي | [[whoami /groups]] أو [[whoami /priv]] |
| اسم الجهاز | [[hostname]] |`,
          lines: [
            R`بيجمع معلومات الجهاز في تقرير واحد: اسمه، ونسخة ويندوز ورقم الـ build، والـ CPU، والرام الكلية والفاضية، والتحديثات المتسطبة. بياخد ثواني عشان بيجمعهم. و [[systeminfo | findstr /i memory]] يجيب سطور الرام بس.`,
            R`بيطبع اليوزر اللي CMD شغال بيه في شكل [[computer\username]] (أو [[DOMAIN\username]] على جهاز شركة). مهم قبل أمر محتاج صلاحيات، أو لما تفتح CMD بيوزر تاني وتتلخبط انت مين. و [[whoami /groups]] يوريك الجروبات.`,
            R`بيطبع اسم الجهاز بس، وهو نفس [[%COMPUTERNAME%]]. ده الاسم اللي الأجهزة التانية بتشوفه على الشبكة، واللي هتكتبه في [[\\name\share]] أو [[mstsc /v:name]].`,
          ],
          sol: R`الأسرع: [[systeminfo | findstr /B /C:"OS Name" /C:"OS Version" /C:"Total Physical Memory"]]. هيطلع زي [[OS Name: Microsoft Windows 11 Pro]] و [[OS Version: 10.0.26100 N/A Build 26100]] و [[Total Physical Memory: 16,097 MB]].

متتلخبطش إن ويندوز 11 مكتوب نسخته 10.0: رقم الـ Build من 22000 وطالع يعني ويندوز 11. و systeminfo بياخد ثواني قبل ما يطبع، ده طبيعي. ولو ويندوزك عربي الـ labels هتبقى بالعربي، فـ findstr بالإنجليزي مش هيلاقي حاجة، شغّله من غير فلتر ودوّر بعينك.`
        },
        {
          cmd: "getmac",
          ref: [{ t: "Microsoft Learn: getmac", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/getmac" }],
          title: "الـ MAC لكل كارت",
          learn: R`تطلّع الـ MAC address لكل كارت شبكة في سطر واحد، وتعرف أنهي كارت متوصل، وتاخد الناتج CSV لسكربت، وتعرف ليه [[getmac]] بيطلّع كروت أقل من [[ipconfig /all]].`,
          out: R`لما الراوتر أو الـ IT يطلب «الـ MAC بتاع جهازك» (حجز IP، أو فلتر MAC، أو Wake-on-LAN) تديله الرقم الصح للكارت الصح من غير ما تقلّب في Settings.`,
          use: {
            net: R`حجز IP ثابت للجهاز من الراوتر (DHCP reservation) بيتعمل بالـ MAC. ونفس الرقم هو اللي بتشوفه قدام الـ IP في [[arp -a]] على جهاز تاني.`,
            work: R`جرد أجهزة المكتب: سكربت بيلف على الأجهزة ويكتب اسم كل جهاز والـ MAC بتاعه في ملف CSV واحد.`,
            cs: R`الـ MAC عنوان الطبقة التانية (Ethernet / Wi-Fi): ٦ bytes بتتكتب بالـ hex، وبيشتغل جوه الشبكة المحلية بس. الراوتر مبيعدّيهوش للنت، فمحدش برا شبكتك بيشوفه.`,
          },
          desc: R`[[getmac]] بيطبع الـ **MAC address** (العنوان الفيزيائي، Physical Address) لكل كارت شبكة: ٦ أجزاء hex زي [[00-15-5D-3A-10-01]]. الكارت المتوصل بيبان قدامه [[\Device\Tcpip_{...}]]، والمش متوصل [[Media disconnected]].

[[/v]] (verbose) بيضيف اسم الاتصال ([[Wi-Fi]] و [[Ethernet]]) واسم الكارت، وده اللي محتاجه عشان تعرف أنهي رقم بتاع أنهي كارت. و [[/fo list]] بيطبع كل كارت في بلوك من غير ما يقص الأسامي، و [[/fo csv /nh]] سطر CSV لكل كارت من غير هيدر، للسكربتات.

[[/nh]] مسموح بس مع [[table]] و [[csv]]: مع [[list]] بيقول [[ERROR: Invalid syntax. /NH option is allowed only for TABLE and CSV formats.]]. و [[/fo]] بياخد [[TABLE]] أو [[LIST]] أو [[CSV]] بس، فـ [[/fo xml]] بيقول [[ERROR: Invalid syntax. 'xml' value is not allowed for '/fo' option.]]. والاتنين [[errorlevel]] [[1]].

[[getmac]] بيطلّع الكروت «الحقيقية» بس: على جهاز التجربة طلّع ٥، و [[ipconfig /all]] طلّع ٨ (زيادة كروت Wi-Fi Direct الافتراضية و [[vEthernet]] بتاع WSL). وفي PowerShell المقابل [[Get-NetAdapter]] (عمود [[MacAddress]])، وفي لينكس [[ip link]].

> الـ MACs وأسامي الكروت في الدرس ده **متغيّرة** بأرقام وأسامي مخترعة؛ الشكل وعدد السطور والأخطاء من تشغيل حقيقي على ويندوز 11.`,
          example: R`getmac
getmac /v /fo list
getmac /fo csv /nh
getmac /v | find /c /i "disconnected"
getmac /fo list /nh`,
          try: R`اعرف الـ MAC بتاع الكارت اللي انت متوصل بيه دلوقتي بس (مش كل الكروت)، وتأكد إنه نفس [[Physical Address]] اللي تحت نفس الكارت في [[ipconfig /all]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[getmac /v | find /c "Disconnected"]] و [[getmac /v | find /c /i "disconnected"]]. هيطلعوا نفس الرقم؟`, done: R`الأول طبع [[0]] والتاني [[4]] على جهاز التجربة: الكلمة مكتوبة [[Media disconnected]] بحرف صغير، و [[find]] من غير [[/i]] بيفرّق. الرقم التاني = عدد الكروت المش متوصلة.`, sol: R`~~~cmd
getmac /v | find /c "Disconnected"
getmac /v | find /c /i "disconnected"
~~~

~~~text الناتج (جهاز التجربة، والأرقام بتفرق من جهاز لجهاز ومن وقت للتاني)
0
3
~~~

الكلمة في الجدول [[Media disconnected]] بـ d صغيرة، و [[find]] من غير [[/i]] بيفرّق بين الحروف. ٣ كروت مش متوصلة: الكابل وكارتين VPN مقفولين. القاعدة: لما بتعدّ كلمة من ناتج برنامج، [[/i]] دايمًا إلا لو الحروف فارقة فعلًا.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[getmac /fo list /nh]] و [[getmac /fo xml]]. اقرا الرسالتين وصلّح كل واحد.`, done: R`[[ERROR: Invalid syntax. /NH option is allowed only for TABLE and CSV formats.]] و [[ERROR: Invalid syntax. 'xml' value is not allowed for '/fo' option.]]، والاتنين [[errorlevel]] [[1]]. التصليح: [[getmac /fo list]] (من غير [[/nh]])، و [[getmac /fo csv]] بدل xml.`, sol: R`~~~bat g2.bat
@echo off
getmac /fo list /nh
echo rc=%errorlevel%
getmac /fo xml
echo rc=%errorlevel%
~~~

~~~text الناتج
ERROR: Invalid syntax. /NH option is allowed only for TABLE and CSV formats.
Type "GETMAC /?" for usage.
rc=1
ERROR: Invalid syntax. 'xml' value is not allowed for '/fo' option.
Type "GETMAC /?" for usage.
rc=1
~~~

[[list]] مفيهوش سطر عناوين أصلًا ([[Physical Address:]] جنب كل قيمة)، فـ [[/nh]] ملوش معنى. والأشكال المسموحة [[table]] و [[list]] و [[csv]] بس، زي [[tasklist]] و [[systeminfo]]. التصليح: [[getmac /fo list]] و [[getmac /fo csv]].` },
            { lvl: 'تطبيق', t: R`**ابني:** [[mymac.bat]] بيطبع الـ MAC بتاع الكارت المتوصل بس، من [[for /f "tokens=1 delims=," %%a in ('getmac /fo csv /nh ^| findstr /v /c:"Media disconnected"') do echo active=%%~a]].`, done: R`طبع سطر واحد زي [[active=00-15-5D-3A-10-01]] (من غير علامات تنصيص بسبب [[%%~a]])، ولما فصلت الواي فاي (لو تقدر) مطبعش حاجة. ولو متوصل بكابل وواي فاي مع بعض هيطبع سطرين، وده صح. ولو فيه Mobile hotspot أو VPN هتلاقي سطور زيادة (كارت Wi-Fi Direct، و [[N/A]] لكارت tunnel ملوش MAC).`, sol: R`~~~bat mymac.bat
@echo off
for /f "tokens=1 delims=," %%a in ('getmac /fo csv /nh ^| findstr /v /c:"Media disconnected"') do echo active=%%~a
~~~

~~~text الناتج (جهاز التجربة، العناوين متغيّرة)
active=00-15-5D-3A-10-01
active=02-15-5D-3A-10-01
active=N/A
~~~

٣ سطور مش واحد: الواي فاي، وكارت [[Wi-Fi Direct Virtual Adapter]] (شغال عشان الـ Mobile hotspot)، وكارت VPN من نوع tunnel ملوش MAC أصلًا ([[N/A]]). عشان تاخد الكارت الحقيقي بس، زوّد [[findstr /v "N/A"]]، أو اربطه بالكارت اللي ليه Gateway من [[ipconfig /all]]. وفصل الواي فاي مجربتوش (بيقطع نت الجهاز).` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** عدّ الكروت بـ ٣ طرق: [[getmac /fo csv /nh | find /c /v ""]] و [[ipconfig /all | find /c "Physical Address"]] و [[getmac /v /nh | find /c /v ""]]. ليه الأرقام مختلفة؟`, done: R`على جهاز التجربة [[5]] و [[8]] و [[6]]. [[ipconfig /all]] بيعدّ كمان كروت Wi-Fi Direct الافتراضية و [[vEthernet]]، و [[getmac /v /nh]] زيادة سطر فاضي في أوله. فلو هتعدّ، استخدم [[/fo csv /nh]].`, sol: R`~~~cmd
getmac /fo csv /nh | find /c /v ""
ipconfig /all | find /c "Physical Address"
getmac /v /nh | find /c /v ""
~~~

~~~text الناتج (جهاز التجربة، والأرقام بتفرق من جهاز لجهاز ومن وقت للتاني)
6
8
7
~~~

- [[getmac /fo csv /nh]]: سطر لكل كارت = 6.
- [[ipconfig /all]]: كروت زيادة مش بتظهر في getmac، زي [[vEthernet (WSL)]] وكارت Wi-Fi Direct تاني = 8.
- [[getmac /v /nh]]: الجدول من غير عناوين بس لسه في أوله سطر فاضي، فالـ 7 = 6 + 1.

للعدّ في سكربت: [[/fo csv /nh]].` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** [[getmac /v]] (الجدول) مع [[getmac /v /fo list]]. قارن عمود [[Network Adapter]] في الاتنين.`, done: R`الجدول بيقص الاسم عند ١٥ حرف (زي [[Contoso Wirele]] بدل [[Contoso Wireless AX Adapter]])، و [[/fo list]] بيطبع الاسم كامل. فلو هتبعت الناتج لحد أو تقراه في سكربت، [[list]] أو [[csv]].`, sol: R`~~~cmd
getmac /v
getmac /v /fo list
~~~

~~~text الناتج (مختصر، الأسامي والعناوين متغيّرة)
Connection Name Network Adapter Physical Address    Transport Name
=============== =============== =================== ===========================
Wi-Fi           Contoso Wireles 00-15-5D-3A-10-01   \Device\Tcpip_{...}
Ethernet        Contoso Gigabit 00-15-5D-3A-10-02   Media disconnected
Local Area Conn Microsoft Wi-Fi 02-15-5D-3A-10-01   \Device\Tcpip_{...}

Connection Name:  Wi-Fi
Network Adapter:  Contoso Wireless AX Adapter
Physical Address: 00-15-5D-3A-10-01
Transport Name:   \Device\Tcpip_{...}
~~~

الجدول بيقص كل عمود عند ١٥ حرف: [[Local Area Conn]] بدل [[Local Area Connection* 2]]، واسم الكارت متقطّع. [[/fo list]] بيطبع كل حاجة كاملة. لو هتبعت الناتج لحد أو تقراه بسكربت: [[list]] أو [[csv]]. (غيّرت أسماء الكروت والـ MACs الحقيقية بأسماء وهمية.)` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[getmac /?]]: إزاي تجيب الـ MACs بتاعة جهاز تاني على الشبكة؟ جرّب على اسم جهاز مش موجود زي [[nosuchhost-lab]] واقرا الرد.`, done: R`[[getmac /s system]] (ومعاه [[/u]] و [[/p]] ليوزر تاني). على اسم مش موجود رد [[ERROR: The RPC server is unavailable.]] و [[errorlevel]] [[1]]: بيستخدم RPC، فمحتاج الجهاز التاني يسمح بإدارة عن بعد، مش مجرد إنه بيرد على ping.`, sol: R`~~~bat g6.bat
@echo off
getmac /s nosuchhost-lab
echo rc=%errorlevel%
getmac /? | findstr /c:"/S " /c:"/U " /c:"/P "
~~~

~~~text الناتج
ERROR: The RPC server is unavailable.

rc=1
GETMAC [/S system [/U username [/P [password]]]] [/FO format] [/NH] [/V]
    /S     system            Specifies the remote system to connect to.
    /U     [domain\]user     Specifies the user context under
    /P     [password]        Specifies the password for the given
    GETMAC /S system /NH /V
    GETMAC /S system /U user
~~~

[[/s]] بيكلم الجهاز التاني بـ RPC (نفس طريقة أدوات الإدارة عن بعد)، فالجهاز لازم يكون في نفس الشبكة، والـ firewall بتاعه يسمح بـ «Remote Administration»، ومعاك يوزر أدمن عليه. «RPC server is unavailable» بتطلع لاسم مش موجود، **ولجهاز موجود بيرد على ping بس قافل RPC**. فالرسالة لوحدها متقولكش الجهاز موجود ولا لأ.` },
          ],
          deep: {
            why: R`الـ MAC هو «بطاقة الشخصية» بتاعة الكارت جوه الشبكة المحلية: الراوتر بيحجز IP ثابت بيه، وفلتر الواي فاي بيسمح أو يمنع بيه، و Wake-on-LAN بيصحّي الجهاز بيه، وبرامج ترخيص قديمة بتربط نفسها بيه. وكل ده محتاج الرقم الصح **للكارت الصح**: الواي فاي غير الكابل غير البلوتوث.`,
            how: R`[[getmac]] بيسأل ويندوز عن الكروت عن طريق WMI و RPC (عشان كده [[/s]] بيشتغل على جهاز تاني لو مسموح، وبيقول [[The RPC server is unavailable.]] لو لأ). عمود [[Transport Name]] فيه [[\Device\Tcpip_{GUID}]] للكارت اللي مربوط بـ TCP/IP دلوقتي، والـ GUID ده هو نفس الـ ID اللي الكارت ليه في الـ registry.

الـ MAC نفسه ٤٨ bit: أول ٣ bytes (OUI) رقم الشركة المصنعة، والـ ٣ التانيين رقم الكارت. ولو التاني hex digit في الأول [[2]] أو [[6]] أو [[A]] أو [[E]] يبقى العنوان «locally administered»: ويندوز أو برنامج عمله بنفسه (زي «Random hardware addresses» في إعدادات الواي فاي، أو كروت VPN)، مش اللي محفور في الكارت. ده من معيار IEEE 802، مش من تشغيل.`,
            when: R`لما الراوتر أو الـ IT يطلب الـ MAC، أو وانت بتجرد أجهزة، أو بتطابق جهاز في [[arp -a]] بجهاز حقيقي، أو قبل ما تعمل حجز DHCP. ولو عايز معلومات الكارت كلها (IP و DNS وغيره) [[ipconfig /all]] أحسن، و [[getmac]] لما الـ MAC بس هو المطلوب في سطر نضيف.`,
            mistakes: R`تبعت MAC كارت البلوتوث أو الكابل وانت متوصل بالواي فاي (بص على [[Connection Name]] بـ [[/v]]). تعدّ بـ [[find /c "Disconnected"]] من غير [[/i]] فيطلع صفر. تستخدم [[/nh]] مع [[list]] فيقول Invalid syntax. تقرا الجدول المقصوص بتاع [[/v]] وتفتكره اسم الكارت كامل. أو تنسى إن الواي فاي ممكن يكون عامل MAC عشوائي لكل شبكة، فالرقم اللي حجزته في الراوتر مش هيطابق لو الإعداد ده اتغيّر.`
          },
          teach: R`## الفكرة

كل كارت شبكة (واي فاي، كابل، بلوتوث، VPN) ليه **MAC address**: رقم ٦ bytes بالـ hex، زي [[00-15-5D-3A-10-01]]، بيعرّف الكارت جوه الشبكة المحلية. [[getmac]] بيطبعهم كلهم في سطر لكل كارت. كل اللي تحت اتشغّل في CMD عادي على ويندوز 11، بس **الـ MACs و GUIDs وأسامي الكروت اتغيّرت بأسامي مخترعة** عشان دي بيانات الجهاز؛ الشكل وعدد السطور والأخطاء زي ما طلعت بالظبط.

---

## ١. [[getmac]]

~~~cmd
getmac
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe (القيم متغيّرة)
Physical Address    Transport Name
=================== ==========================================================
00-15-5D-3A-10-01   \Device\Tcpip_{6B1C0E2A-1111-4A00-8000-0000000000A1}
00-15-5D-3A-10-02   Media disconnected
00-FF-12-34-56-01   Media disconnected
00-FF-12-34-56-02   Media disconnected
00-15-5D-3A-10-03   Media disconnected
~~~

| العمود | معناه |
|---|---|
| [[Physical Address]] | الـ MAC: ٦ أجزاء، كل جزء byte بالـ hex (من [[00]] لـ [[FF]]) |
| [[Transport Name]] | لو الكارت شغّال على TCP/IP: اسمه جوه ويندوز [[\Device\Tcpip_{GUID}]]. لو مش متوصل: [[Media disconnected]] |

يعني هنا كارت واحد بس متوصل (الأول). بس مين ده؟ واي فاي ولا كابل؟ الجدول ده مش بيقول.

---

## ٢. [[getmac /v /fo list]]

~~~cmd
getmac /v /fo list
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe (أول كارتين، القيم متغيّرة)
Connection Name:  Wi-Fi
Network Adapter:  Contoso Wireless AX Adapter
Physical Address: 00-15-5D-3A-10-01
Transport Name:   \Device\Tcpip_{6B1C0E2A-1111-4A00-8000-0000000000A1}

Connection Name:  Ethernet
Network Adapter:  Contoso PCIe GbE Controller
Physical Address: 00-15-5D-3A-10-02
Transport Name:   Media disconnected
~~~

| الحتة | معناها |
|---|---|
| [[/v]] | verbose: زوّد [[Connection Name]] (الاسم اللي في Settings) و [[Network Adapter]] (الهاردوير) |
| [[/fo list]] | format: كل كارت بلوك لوحده، والأسامي كاملة |

كده واضح: الأول هو الواي فاي، والمتوصل. والباقي على جهاز التجربة: كابل الشبكة، وكارتين VPN، والبلوتوث.

ولو استخدمت [[/v]] من غير [[/fo list]] بيطلع جدول، بس عمود [[Network Adapter]] بيتقص عند ١٥ حرف ([[Contoso Wirele]])، فالـ list أو الـ CSV أحسن.

---

## ٣. [[getmac /fo csv /nh]]: للسكربتات

~~~cmd
getmac /fo csv /nh
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe (القيم متغيّرة)
"00-15-5D-3A-10-01","\Device\Tcpip_{6B1C0E2A-1111-4A00-8000-0000000000A1}"
"00-15-5D-3A-10-02","Media disconnected"
"00-FF-12-34-56-01","Media disconnected"
"00-FF-12-34-56-02","Media disconnected"
"00-15-5D-3A-10-03","Media disconnected"
~~~

[[/nh]] (no header) شال سطر العناوين، فكل سطر = كارت. ومنه الـ MAC بتاع المتوصل بس:

~~~cmd
for /f "tokens=1 delims=," %a in ('getmac /fo csv /nh ^| findstr /v /c:"Media disconnected"') do @echo active=%~a
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe (القيمة متغيّرة)
active=00-15-5D-3A-10-01
~~~

- [[findstr /v]] شال السطور اللي فيها [[Media disconnected]] (درس findstr).
- [[delims=,]] قطّع عند الفاصلة، و [[tokens=1]] أخد أول حتة.
- [[%~a]] شال علامات التنصيص. وفي ملف [[.bat]] بتبقى [[%%a]] و [[%%~a]].

---

## ٤. [[find /c /i "disconnected"]]: عدّ

~~~cmd
getmac /v | find /c "Disconnected"
getmac /v | find /c /i "disconnected"
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
0
4
~~~

الكلمة مكتوبة [[Media disconnected]] بـ d صغيرة، و [[find]] بيفرّق بين الكابيتال والسمول، فالأول طلّع صفر. [[/i]] بيلغي الفرق، فطلع ٤ كروت مش متوصلة.

---

## ٥. الأخطاء

~~~cmd
getmac /fo list /nh
getmac /fo xml
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
ERROR: Invalid syntax. /NH option is allowed only for TABLE and CSV formats.
Type "GETMAC /?" for usage.
ERROR: Invalid syntax. 'xml' value is not allowed for '/fo' option.
Type "GETMAC /?" for usage.
~~~

الاتنين [[errorlevel]] [[1]]. وجهاز تاني مش موجود ([[getmac /s nosuchhost-lab]]) رد [[ERROR: The RPC server is unavailable.]] بكود [[1]]: [[/s]] بيشتغل بـ RPC، فلازم الجهاز التاني يسمح بإدارة عن بعد ويكون معاك يوزر عليه.

---

## ٦. ليه [[ipconfig /all]] بيطلّع كروت أكتر؟

~~~cmd
getmac /fo csv /nh | find /c /v ""
ipconfig /all | find /c "Physical Address"
~~~

~~~text اتشغّل فعلًا · ويندوز 11 · cmd.exe
5
8
~~~

[[ipconfig /all]] بيعرض كمان الكروت الافتراضية: اتنين [[Microsoft Wi-Fi Direct Virtual Adapter]] (للمشاركة والإسقاط على شاشة) و [[vEthernet (WSL (Hyper-V firewall))]]. [[getmac]] بيسيب دول. فلو عايز تعرف «الـ MAC بتاع كارت النت»، [[getmac /v /fo list]] أوضح، ولو عايز كل حاجة عن الكارت (IP و DNS) [[ipconfig /all]] (درس ipconfig).

---

## ٧. نقرا الرقم نفسه

| الجزء | مثال | معناه |
|---|---|---|
| أول ٣ bytes (OUI) | [[00-15-5D]] | الشركة المصنعة (أو البرنامج) |
| آخر ٣ | [[3A-10-01]] | رقم الكارت عندها |
| التاني hex digit | [[0]] في [[00]] | لو [[2]] أو [[6]] أو [[A]] أو [[E]] يبقى عنوان «locally administered»: ويندوز أو برنامج عمله، مش المحفور في الكارت |

ويندوز 11 فيه إعداد «Random hardware addresses» للواي فاي بيدّي الكارت MAC مختلف لكل شبكة، فالرقم اللي حجزته في الراوتر ممكن ميطابقش لو الإعداد اتغيّر. (الجدول ده من معيار IEEE 802 وتوثيق Microsoft، مش من تشغيل.)

---

## الخلاصة

| عايز | اكتب |
|---|---|
| كل الـ MACs بسرعة | [[getmac]] |
| أنهي MAC لأنهي كارت | [[getmac /v /fo list]] |
| لسكربت أو Excel | [[getmac /fo csv /nh]] |
| المتوصل بس | [[for /f ... getmac /fo csv /nh ^| findstr /v /c:"Media disconnected"]] |
| كام كارت مش متوصل | [[getmac /v | find /c /i "disconnected"]] |
| الـ MAC ومعاه IP و DNS | [[ipconfig /all]] |

المقابل: PowerShell [[Get-NetAdapter | Select-Object Name, MacAddress, Status]] (على جهاز التجربة طلّع ٦ كروت، و [[-IncludeHidden]] طلّع ٢١)، ولينكس [[ip link]] (السطر [[link/ether]])، والماك [[ifconfig en0 | grep ether]].`,
          lines: [
            R`بيطبع جدول بعمودين: الـ MAC ([[Physical Address]]) والـ [[Transport Name]]. الكارت المتوصل قدامه [[\Device\Tcpip_{...}]]، والمش متوصل [[Media disconnected]]. مش بيقولك أنهي كارت ده إيه.`,
            R`[[/v]] بيزوّد اسم الاتصال ([[Wi-Fi]] و [[Ethernet]]) واسم الهاردوير، و [[/fo list]] بيطبع كل كارت في بلوك بالأسامي كاملة (الجدول بيقصها عند ١٥ حرف). ده اللي تقرا منه «أنهي MAC بتاع الواي فاي».`,
            R`[[/fo csv]] سطر CSV لكل كارت بعلامات تنصيص، و [[/nh]] بيشيل سطر العناوين، فعدد السطور = عدد الكروت. الشكل ده للسكربتات ([[for /f "tokens=1 delims=,"]]) أو تفتحه في Excel.`,
            R`[[find /c]] بيعدّ السطور اللي فيها الكلمة، و [[/i]] من غير فرق بين الكابيتال والسمول. من غير [[/i]] بيطلع [[0]] لأن الكلمة مكتوبة [[disconnected]] بحرف صغير. الرقم = الكروت المش متوصلة.`,
            R`غلط عن قصد: [[/nh]] مش مسموح مع [[list]]، فبيطبع [[ERROR: Invalid syntax. /NH option is allowed only for TABLE and CSV formats.]] و [[errorlevel]] [[1]]. شيل [[/nh]] أو استخدم [[csv]].`,
          ],
          sol: R`اتشغّل على ويندوز 11 (القيم متغيّرة):

[[getmac /v /fo list]] بيطبع بلوك لكل كارت؛ الكارت اللي [[Transport Name]] بتاعه [[\Device\Tcpip_{...}]] هو المتوصل، و [[Connection Name]] بيقولك هو [[Wi-Fi]] ولا [[Ethernet]]. وأسرع طريقة للمتوصل بس: [[getmac /fo csv /nh | findstr /v /c:"Media disconnected"]] طبع سطر واحد [["00-15-5D-3A-10-01","\Device\Tcpip_{...}"]].

وفي [[ipconfig /all]] تحت [[Wireless LAN adapter Wi-Fi:]] السطر [[Physical Address. . . . . . . . . : 00-15-5D-3A-10-01]]: نفس الرقم. لو مختلف، غالبًا بتبص على كارت تاني (Wi-Fi Direct مثلًا)، أو الواي فاي شغال بـ «Random hardware addresses».`,
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
getmac /fo list /nh
echo nh-with-list=%errorlevel%
getmac /fo xml
echo xml=%errorlevel%
exit /b 0`, expect: [R`/NH option is allowed only for TABLE and CSV formats.`, R`nh-with-list=1`, R`'xml' value is not allowed for '/fo' option.`, R`xml=1`] },
          ],
        },
        {
          cmd: "ver / vol / date / time",
          title: "نسخة ويندوز، واسم الديسك، والتاريخ والساعة، والمنطقة الزمنية",
          desc: R`أوامر صغيرة بتجاوب على أسئلة سريعة:

- [[ver]]: نسخة ويندوز ورقم الـ build ([[Version 10.0.26300.10253]]).
- [[vol]]: اسم الديسك (label) ورقمه التسلسلي.
- [[date /t]] و [[time /t]]: التاريخ والساعة من غير ما يسألك تغيّرهم.
- [[tzutil /g]]: المنطقة الزمنية ([[Egypt Standard Time]])، و [[tzutil /l]] كل المناطق.

المهم: [[date]] و [[time]] **من غير** [[/t]] بيطبعوا القيمة وبعدين يستنوك تكتب قيمة جديدة، فسكربت فيه [[date]] لوحده يقف. وتغيير التاريخ والمنطقة محتاج Admin وبيغيّر الجهاز كله، فهنا بنقرا بس.`,
          example: R`ver
vol C:
date /t
time /t
echo %date% %time%
tzutil /g
tzutil /l | findstr /n "Egypt"`,
          try: R`اطبع نسخة ويندوز عندك، ورقم الـ build بس في متغير بـ [[for /f]]. وبعدين قارن [[time /t]] بـ [[echo %time%]]: مين فيه ثواني؟`,
          teach: R`## الفكرة

لما تكتب سكربت أو تبلّغ عن مشكلة، أول سؤال «ويندوز إيه؟ والجهاز ساعته كام؟ وفي أنهي منطقة زمنية؟». الأوامر دي داخلية في cmd.exe ([[ver]] و [[vol]] و [[date]] و [[time]]) وواحد برنامج ([[tzutil.exe]]). اتشغّل في cmd.exe على ويندوز 11 من غير Admin.

---

## ١. [[ver]]

~~~text الناتج (اتشغّل فعلًا)

Microsoft Windows [Version 10.0.26300.10253]
~~~

- قبله سطر فاضي دايمًا.
- [[10.0]] لويندوز 10 و 11 الاتنين. اللي بيفرّق هو الـ **build**: من 22000 وطالع = ويندوز 11. هنا [[26300]].
- الرقم الأخير ([[10253]]) رقم التحديث الشهري.

الـ build لوحده في متغير:

~~~bat build.bat
@echo off
for /f "tokens=4-6 delims=[]. " %%a in ('ver') do set "MAJOR=%%a" & set "BUILD=%%c"
echo major=%MAJOR% build=%BUILD%
if %BUILD% GEQ 22000 (echo Windows 11) else echo Windows 10
~~~

~~~text الناتج (اتشغّل فعلًا)
major=10 build=26300
Windows 11
~~~

[[delims=[]. ]] بيقطّع السطر عند القوس المربع اللي بيفتح واللي بيقفل والنقطة والمسافة، فالقطعة الرابعة [[10]] والسادسة [[26300]]. ولو عايز اسم النسخة (Home ولا Pro): [[systeminfo]] (درس [[systeminfo / whoami]]).

---

## ٢. [[vol]]

~~~text الناتج (اتشغّل فعلًا: vol C:)
 Volume in drive C has no label.
 Volume Serial Number is 5C2E-91A7
~~~

- **label** = الاسم اللي بيظهر جنب الحرف في File Explorer. هنا مفيش اسم.
- **Serial Number** = رقم اتعمل لما الديسك اتعمله format (مش رقم الهارد من المصنع). بيتغيّر لو اتعمل format تاني. (الرقم هنا متغيّر للخصوصية.)
- حرف مش موجود: [[vol Q:]] طلّع [[The system cannot find the path specified.]] وكود 1، فـ [[vol X: >nul 2>&1 && echo found]] اختبار سريع إن فلاشة متركبة.

تغيير الاسم بـ [[label C: Data]] محتاج Admin (من الوثائق، متجرّبش هنا).

---

## ٣. [[date /t]] و [[time /t]]

~~~text الناتج (اتشغّل فعلًا)
Wed 12/23/2026
11:54 AM
Wed 12/23/2026 / 11:54:42.44
~~~

السطر التالت من [[echo %date% / %time%]]. الفرق:

| | [[date /t]] / [[time /t]] | [[%date%]] / [[%time%]] |
|---|---|---|
| النوع | أمر بيطبع | متغير تحطه جوه أي أمر |
| الساعة | [[11:54 AM]] من غير ثواني | [[11:54:42.44]] بالثواني وأجزاء الثانية |
| في اسم ملف | محتاج [[for /f]] | مباشرة، بس فيه [[/]] و [[:]] |

والشكل حسب إعدادات المنطقة في الجهاز: على جهاز تاني ممكن يطلع [[23/12/2026]]. عشان كده تاريخ في اسم ملف بياخد من PowerShell بشكل ثابت (درس «[[%time%]] فيه مسافة و [[%date%]] فيه /»).

---

## ٤. [[date]] و [[time]] من غير [[/t]]: بيستنوك

~~~text الناتج (اتشغّل فعلًا: echo.| date)
The current date is: Wed 12/23/2026
Enter the new date: (mm-dd-yy)
~~~

لو كتبت [[date]] لوحده بيقف مستني تاريخ جديد. Enter فاضي بيسيبه زي ما هو (وده اللي [[echo.|]] عمله هنا). ولو كتبت تاريخ من غير Admin بيرفض. **في السكربت اكتب [[/t]] دايمًا.**

---

## ٥. [[tzutil]]: المنطقة الزمنية

~~~text الناتج (اتشغّل فعلًا)
tzutil /g
Egypt Standard Time

tzutil /l | find /c "("
146
~~~

| الـ switch | بيعمل إيه | جربته |
|---|---|---|
| [[tzutil /g]] | get: الـ ID بتاع المنطقة الحالية | (اتشغّل فعلًا) طبع [[Egypt Standard Time]]، ومفيش سطر جديد في آخره، فاللي بعده بيلزق فيه لو مكتبتش [[echo.]] |
| [[tzutil /l]] | list: كل المناطق، كل واحدة سطرين (الاسم اللي بيظهر وتحته الـ ID) | (اتشغّل فعلًا) [[tzutil /l \| find /c "("]] عدّ 146 منطقة، وجزء من الناتج تحت الجدول |
| [[tzutil /s]] | set: غيّر منطقة الجهاز | من الوثائق: [[tzutil /s "Egypt Standard Time"]]، ومعاه [[_dstoff]] في آخر الـ ID بيقفل التوقيت الصيفي. بيغيّر الجهاز كله فمتجرّبش هنا |

~~~text الناتج (اتشغّل فعلًا: tzutil /l، جزء)
(UTC+02:00) Cairo
Egypt Standard Time

(UTC+02:00) Chisinau
~~~

- [[tzutil /s]] محتاج Admin.
- switch غلط: [[TZUTIL: Invalid command line parameter /x.]] وكود 87.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| نسخة ويندوز والـ build | [[ver]] |
| اسم الديسك ورقمه | [[vol C:]] |
| التاريخ أو الساعة من غير سؤال | [[date /t]] و [[time /t]] |
| بالثواني جوه أمر | [[%time%]] |
| المنطقة الزمنية | [[tzutil /g]] |
| كل المناطق | [[tzutil /l]] |

وفي PowerShell: [[[Environment]::OSVersion]] و [[Get-Date]] و [[Get-TimeZone]].`,
          lines: [
            R`بيطبع سطر فاضي وبعده نسخة ويندوز: [[Version 10.0.26300.10253]]. الـ build ([[26300]]) هو اللي بيفرّق ويندوز 11 (22000 وطالع) عن 10.`,
            R`بيطبع اسم الديسك [[C:]] ([[has no label]] لو مالوش اسم) ورقمه التسلسلي اللي اتعمل مع الـ format. حرف مش موجود بيطلع [[The system cannot find the path specified.]].`,
            R`[[/t]] بيطبع التاريخ بس ([[Wed 12/23/2026]]) من غير ما يسأل عن تاريخ جديد. الشكل حسب إعدادات المنطقة في الجهاز.`,
            R`الساعة من غير ثواني ([[11:54 AM]])، ومن غير ما يستنى. من غير [[/t]] كان هيقف مستني [[Enter the new time:]].`,
            R`[[%date%]] و [[%time%]] متغيرات، فبتتحط جوه أي أمر. [[%time%]] فيه ثواني وأجزاء ثانية ([[11:54:42.44]])، ومفيد تقيس بيه وقت أمر.`,
            R`بيطبع الـ ID بتاع المنطقة الزمنية ([[Egypt Standard Time]]) من غير سطر جديد في الآخر.`,
            R`[[tzutil /l]] بيطبع كل المناطق (اسم وتحته ID)، و [[findstr /n]] بيلاقي السطر اللي فيه [[Egypt]] برقمه ([[182:Egypt Standard Time]]).`,
          ],
          deep: {
            why: R`أي سكربت بيعتمد على نسخة ويندوز (أمر موجود في 11 بس) أو على التاريخ (اسم باك أب) أو على المنطقة (سيرفر ساعته غلط بساعتين) لازم يعرف القيم دي. وفي تقرير مشكلة أو سؤال في منتدى، [[ver]] أول سطر تكتبه.`,
            how: R`[[ver]] و [[vol]] و [[date]] و [[time]] جوه cmd.exe نفسه. [[ver]] بيقرا النسخة من النظام، و [[vol]] بيقرا label و serial الـ volume من نظام الملفات. [[date]] و [[time]] بيطبعوا ساعة الجهاز بشكل إعدادات المنطقة (Region)، ومن غير [[/t]] بيحاولوا يغيّروها (صلاحية [[SeSystemtimePrivilege]] بتاعة الأدمن). [[tzutil.exe]] بيقرا ويكتب إعداد المنطقة الزمنية بتاع الجهاز، والـ IDs من الـ registry ([[HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Time Zones]]).`,
            when: R`سكربت بيشتغل على ويندوز 11 بس ([[ver]] والـ build)، أو بيتأكد إن فلاشة متركبة ([[vol E:]])، أو بيكتب وقت في لوج ([[%time%]])، أو سيرفر ساعته غلط وعايز تعرف منطقته ([[tzutil /g]]) قبل ما تتصل بالأدمن، وساعتها [[w32tm]] لمزامنة الساعة.`,
            mistakes: R`[[date]] لوحده في سكربت فيقف مستني. تعتمد على شكل [[%date%]] اللي بيتغيّر من جهاز لجهاز. تقرا [[10.0]] في [[ver]] وتفتكره ويندوز 10. تفتكر الـ serial بتاع [[vol]] رقم الهارد (ده رقم الـ format). تجرب [[tzutil /s]] على جهاز شغل وتغيّر ساعة كل حاجة.`
          },
          practice: [
            { lvl: 'سريع', t: R`**مراجعة:** سطر واحد يطبع التاريخ والساعة (من غير ثواني) والمنطقة الزمنية، من غير ما حاجة تستنى إدخال.`, done: R`طلع سطرين أو تلاتة بالتاريخ والساعة والمنطقة، والأمر خلص لوحده.`, sol: R`~~~cmd
date /t & time /t & tzutil /g & echo.
~~~

~~~text الناتج (اتشغّل فعلًا)
Wed 12/23/2026
11:54 AM
Egypt Standard Time
~~~

[[/t]] في الاتنين عشان ميستنوش، و [[echo.]] في الآخر لأن [[tzutil /g]] مبيحطش سطر جديد، فالـ prompt كان هيلزق في آخره.` },
            { lvl: 'تطبيق', t: R`**ابني سكربت:** [[need-win11.bat]] يطبع [[OK: build 26300]] ويخرج بكود 0 لو ويندوز 11، أو يطبع رسالة ويخرج بكود 1 لو أقدم.`, done: R`على جهاز ويندوز 11 طلع [[OK: build 26300]] وكود 0، ولما غيّرت الحد لـ 30000 للتجربة طلع الرسالة وكود 1.`, sol: R`~~~bat need-win11.bat
@echo off
setlocal
set "MIN=%~1"
if not defined MIN set "MIN=22000"
for /f "tokens=6 delims=[]. " %%b in ('ver') do set "BUILD=%%b"
if not defined BUILD echo cannot read build& exit /b 2
if %BUILD% GEQ %MIN% (echo OK: build %BUILD%& exit /b 0)
echo This needs Windows 11 ^(build %MIN%+^), you have %BUILD%.
exit /b 1
~~~

~~~text الناتج (اتشغّل فعلًا: need-win11.bat ثم need-win11.bat 30000)
OK: build 26300
This needs Windows 11 (build 30000+), you have 26300.
~~~

- [[%~1]] حد اختياري (عشان تجرّب الحالة التانية من غير ويندوز قديم)، والافتراضي 22000.
- [[tokens=6]] مع [[delims=[]. ]] بياخد الـ build بس.
- [[GEQ]] مقارنة **أرقام** لأن الطرفين أرقام من غير صفر في الأول (درس [[if و errorlevel]]).
- الأقواس في الرسالة متهرّبة [[^(]] و [[^)]] عشان متقفلش بلوك.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[tzutil /l]] اعرف الـ ID بتاع منطقة «(UTC+03:00) Riyadh» من غير ما تقرا اللستة كلها.`, done: R`طلع [[Arab Standard Time]] (السطر اللي بعد Riyadh).`, sol: R`~~~bat tzid.bat
@echo off
setlocal enabledelayedexpansion
set "NEXT="
for /f "delims=" %%L in ('tzutil /l') do (
  if defined NEXT (echo %%L& goto :eof)
  set "LINE=%%L"
  if not "!LINE:Riyadh=!"=="!LINE!" set "NEXT=1"
)
~~~

~~~text الناتج (اتشغّل فعلًا)
Arab Standard Time
~~~

اللستة سطرين لكل منطقة، فبنلف على السطور، ولما نلاقي [[Riyadh]] نعلّم إن السطر الجاي هو الـ ID ونطبعه ونخرج. [[!LINE:Riyadh=!]] بيشيل كلمة Riyadh من السطر، فلو النتيجة اختلفت عن السطر الأصلي يبقى الكلمة كانت فيه.

أول نسخة كتبتها كانت [[echo %%L | find "Riyadh"]]، وطلّعت [['Canada)' is not recognized as an internal or external command]] أربع مرات: فيه مناطق اسمها [[(US & Canada)]]، و [[&]] جوه [[echo]] قسم السطر لأمرين. المقارنة جوه متغير بـ delayed expansion مبتتأثرش بـ [[&]]. [[for /f]] بيتخطى السطور الفاضية لوحده، فالسطر اللي بعده على طول هو الـ ID.` },
          ],
          ref: [
            { t: "Microsoft Learn: ver", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ver" },
            { t: "Microsoft Learn: vol", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/vol" },
            { t: "Microsoft Learn: date", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/date" },
            { t: "Microsoft Learn: time", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/time" },
            { t: "Microsoft Learn: tzutil", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tzutil" },
          ],
          ci: [
            { os: [R`windows`], sh: R`cmd`, run: R`@echo off
ver | find "Microsoft Windows [Version 10.0." >nul && echo ver-ok
vol Q: >nul 2>&1
echo vol-missing=%errorlevel%
tzutil /x >nul 2>&1
echo tz-bad=%errorlevel%
tzutil /g >nul && echo tz-ok`, expect: [R`ver-ok`, R`tz-bad=87`, R`tz-ok`] },
          ],
          sol: R`[[for /f "tokens=6 delims=[]. " %b in ('ver') do @set BUILD=%b]] ثم [[echo %BUILD%]] طبع [[26300]]. و [[time /t]] طلّع [[11:54 AM]] من غير ثواني، و [[echo %time%]] طلّع [[11:54:42.44]] بالثواني وأجزاء الثانية: [[%time%]] هو اللي تقيس بيه وقت أمر.`
        },
      ]
    }
]);
