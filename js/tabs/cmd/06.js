// تكملة تاب cmd: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/cmd/01.js (شرح حقول الدرس في أوله)
MORE("cmd", [
    {
      t: "الشبكات بعمق",
      pre: ["cmd/ipconfig", "cmd/ping / tracert / nslookup"],
      l: 2,
      n: "",
      time: R`حوالي ساعة`,
      goal: [R`تجدد الـ IP وتمسح كاش DNS، وتعرف إمتى تعمل كل واحدة.`, R`تقرا جدول الـ routes والـ ARP، وتعرف الباكت بتروح فين.`, R`تستخدم ملف [[hosts]] عشان دومين يروح للجهاز اللي انت عايزه.`],
      use: { net: R`الأوامر دي بتجاوب «ليه الباكت راحت هنا؟».`, prog: R`[[hosts]] بيخليك تجرّب موقعك على دومين قبل ما تغيّر الـ DNS الحقيقي.`, work: R`«الموقع شغال عند الكل ومش عندي» — كاش DNS، أو سطر قديم في [[hosts]].` },
      lab: R`mkdir %TEMP%\cmdlab & cd /d %TEMP%\cmdlab`,
      projects: [
        { lvl: 'صغير', t: R`دومين على جهازك`, what: R`من CMD كأدمن: سطر في [[hosts]] بيودّي [[myapp.test]] لـ [[127.0.0.1]] (بـ [[>>]] مش [[>]])، وشغّل سيرفر محلي، وافتح [[http://myapp.test:8000]]. ولما تخلص امسح السطر. من درس «hosts» ودرس «ipconfig».`, done: R`[[ping -n 1 -4 myapp.test]] بيبدأ بـ [[Pinging myapp.test [127.0.0.1] with 32 bytes of data:]] والصفحة بتفتح في المتصفح. وبعد ما تمسح السطر، نفس الأمر بيقول [[Ping request could not find host myapp.test. Please check the name and try again.]]، و [[find /c /v ""]] على الملف بيرجع لنفس عدد السطور اللي كان قبل التجربة.`, sol: R`**هتشوف إيه:** دومين وهمي بيفتح موقعك المحلي، وبعدين يختفي.

**الحل ده من التوثيق مش من التشغيل:** تعديل الـ hosts الحقيقي محتاج أدمن وبيغيّر إعداد في الجهاز، فمعملتوش على جهاز التجربة. الخطوات نفسها متجرّبة على [[hosts.lab]] في دروس hosts وفي [[hosts-tool.bat]].

~~~cmd
rem from an admin window (Run as administrator)
set "H=%SystemRoot%\System32\drivers\etc\hosts"
find /c /v "" "%H%"
copy /y "%H%" "%H%.bak"
findstr /r /c:"^ *127\.0\.0\.1  *myapp\.test" "%H%" >nul || >>"%H%" echo 127.0.0.1 myapp.test
ping -n 1 -4 myapp.test
rem start a local server (any folder), then open http://myapp.test:8000
node -e "require('http').createServer((q,r)=>r.end('hello from myapp.test')).listen(8000)"
~~~

~~~cmd
rem cleanup: remove the line, compare the count with the first one
findstr /v /r /c:"^ *127\.0\.0\.1  *myapp\.test" "%H%" > "%TEMP%\hosts.new"
move /y "%TEMP%\hosts.new" "%H%"
ipconfig /flushdns
ping -n 1 -4 myapp.test
find /c /v "" "%H%"
~~~

النتيجة حسب التوثيق وتشغيل الدرس: قبل المسح [[Pinging myapp.test [127.0.0.1] with 32 bytes of data:]]، وبعده [[Ping request could not find host myapp.test...]]، وعدد السطور بيرجع زي الأول.

- [[.test]] محجوز للتجارب (RFC 2606) ومستحيل يبقى دومين حقيقي، فمش هتغطي على موقع.
- [[ipconfig /flushdns]] بعد المسح عشان ويندوز ممكن يكون حافظ الإجابة القديمة في الـ cache.
- [[move /y]] من [[%TEMP%]] بيحافظ على الملف حتى لو الكتابة وقفت في النص، لأن الأصل مش بيتلمس غير في الخطوة الأخيرة.
- [[-4]] عشان [[localhost]]-style names بتروح لـ IPv6 الأول (تمرين ping 4).` },
        { lvl: 'صغير', t: R`قارن الـ DNS`, what: R`[[dns-compare.bat DOMAIN]] بيسأل الـ DNS بتاع جهازك و [[1.1.1.1]] و [[8.8.8.8]]، ولكل واحد يطبع العناوين بس (السطور اللي بعد [[Name:]])، وفي الآخر [[same]] أو [[DIFFERENT]]. من درس «nslookup».`, done: R`على [[example.com]] التلاتة بيطلّعوا نفس الأربع عناوين وبيقول [[same]] (حتى لو الترتيب اختلف، لأنك رتبتها بـ [[sort]] قبل المقارنة). وعلى [[nosuchhost.invalid]] بيقول [[not found]] للتلاتة مش [[same]].`, sol: R`**هتشوف إيه:** هل الـ DNS بتاعك بيقول نفس اللي بيقوله Cloudflare و Google؟

~~~bat dns-compare.bat
@echo off
rem dns-compare.bat DOMAIN : my DNS vs 1.1.1.1 vs 8.8.8.8 -> same / DIFFERENT / not found
setlocal enabledelayedexpansion
if "%~1"=="" (echo usage: dns-compare DOMAIN & exit /b 2)
set "DOM=%~1"
call :addrs "" A1 & call :addrs 1.1.1.1 A2 & call :addrs 8.8.8.8 A3
echo mine     :!A1!
echo 1.1.1.1  :!A2!
echo 8.8.8.8  :!A3!
if not defined A1 if not defined A2 if not defined A3 (echo not found & exit /b 1)
if "!A1!"=="!A2!" if "!A2!"=="!A3!" (echo same & exit /b 0)
echo DIFFERENT & exit /b 3

:addrs
rem %1 = server ("" = mine), %2 = variable: addresses after the Name: line, sorted, space separated
set "%2=" & set "SEEN=" & set "TMPA=%TEMP%\dns-%2.txt"
type nul > "%TMPA%"
for /f "tokens=1,*" %%a in ('nslookup -timeout^=2 -retry^=1 %DOM% %~1 2^>nul') do (
  if defined SEEN (if "%%b"=="" (>>"%TMPA%" echo %%a) else (>>"%TMPA%" echo %%b))
  if /i "%%a"=="Name:" set "SEEN=1"
)
for /f %%x in ('sort "%TMPA%"') do set "%2=!%2! %%x"
exit /b
~~~

**الاختبار:** لأن [[nslookup]] على جهاز التجربة بيعمل timeout أغلب الوقت (VPN)، اختبرت منطق السكربت بـ **test double**. ده [[nslookup.bat]] في فولدر التجربة بيطبع إجابات ثابتة بنفس شكل [[nslookup]]، و CMD بيدوّر في الفولدر الحالي قبل [[System32]]، فالسكربت بينادي النسخة الوهمية من غير ما يتغيّر فيه حرف. إجابة [[1.1.1.1]] فيها نفس العناوين بترتيب تاني، ومع [[STUB_DIFF]] فيها عنوان زيادة:

~~~text الناتج (بالـ test double): example.com، nosuchhost.invalid، example.com مع STUB_DIFF
mine     : 23.192.228.80 23.215.0.136 2600:1406:bc00:53::b81e:94ce
1.1.1.1  : 23.192.228.80 23.215.0.136 2600:1406:bc00:53::b81e:94ce
8.8.8.8  : 23.192.228.80 23.215.0.136 2600:1406:bc00:53::b81e:94ce
same
mine     :
1.1.1.1  :
8.8.8.8  :
not found
mine     : 23.192.228.80 23.215.0.136 2600:1406:bc00:53::b81e:94ce
1.1.1.1  : 203.0.113.66 23.192.228.80 23.215.0.136 2600:1406:bc00:53::b81e:94ce
8.8.8.8  : 23.192.228.80 23.215.0.136 2600:1406:bc00:53::b81e:94ce
DIFFERENT
~~~

بأكواد 0 و 1 و 3. الترتيب المختلف طلع [[same]] بفضل [[sort]]. وعلى [[nslookup]] الحقيقي النهارده طبع [[not found]] للتلاتة (كله timeout).

- **التقسيم على المسافات مش [[:]]:** عناوين IPv6 مليانة [[:]] (شوف [[netdiag.bat]]).
- **حدود:** [[not found]] هنا بتجمع «الدومين مش موجود» و«مفيش رد». لو عايز تفرّق، دوّر على [[Non-existent domain]] في الناتج قبل ما تقول not found.` },
        { lvl: 'متوسط', t: R`كارت الطريق للنت`, what: R`[[route-card.bat]] بيطبع في شاشة واحدة: الـ gateway والـ metric والـ IP بتاعك من [[route print -4 0.0.0.0]]، والـ MAC بتاع الـ gateway من [[arp -a]] (بعد [[ping -n 1]])، وسيرفرات الـ DNS من [[netsh interface ip show dns]]، وعدد نطاقات البورتات المحجوزة من [[netsh interface ipv4 show excludedportrange protocol=tcp]]. من دروس «arp / route» و «netsh».`, done: R`كل معلومة في سطر بالشكل [[gateway: 192.168.1.1]]. لو مفيش default route بيطبع [[no default route]] ويخرج بـ [[1]] من غير ما يكمّل. والتشغيل مبيغيّرش أي حاجة في الشبكة (كله [[print]] و [[show]]).`, sol: R`**هتشوف إيه:** الطريق من جهازك للنت في شاشة واحدة، من غير ما تغيّر حاجة.

~~~bat route-card.bat
@echo off
rem route-card.bat: the road from this PC to the internet, read-only (print/show only)
setlocal
set "GW=" & set "IF=" & set "MET="
for /f "tokens=1-5" %%a in ('route print -4 0.0.0.0') do if "%%a %%b"=="0.0.0.0 0.0.0.0" if not defined GW (set "GW=%%c" & set "IF=%%d" & set "MET=%%e")
if not defined GW (echo no default route & exit /b 1)
echo gateway: %GW%
echo my ip:   %IF%
echo metric:  %MET%
ping -n 1 -w 1000 %GW% >nul
for /f "tokens=2" %%m in ('arp -a %GW% ^| findstr /b /c:"  %GW% "') do echo gw mac:  %%m
rem a DNS line is "label:  1.2.3.4" or, for the 2nd server, just "   1.2.3.4" (no colon)
for /f "tokens=1,* delims=:" %%a in ('netsh interface ip show dns ^| findstr /r "[0-9]\.[0-9]"') do (
  if "%%b"=="" (for /f %%s in ("%%a") do echo dns:     %%s) else (for /f %%s in ("%%b") do echo dns:     %%s)
)
for /f %%n in ('netsh interface ipv4 show excludedportrange protocol^=tcp ^| findstr /r /c:"^ *[0-9]" ^| find /c /v ""') do echo reserved tcp port ranges: %%n
route print -4 0.0.0.0 | findstr /r /c:"^ *0\.0\.0\.0  *128\.0\.0\.0" >nul && echo note: a VPN route 0.0.0.0/1 is active - traffic goes through the VPN, not %GW%
exit /b 0
~~~

~~~text الناتج (العناوين متغيّرة)
gateway: 192.168.1.1
my ip:   192.168.1.65
metric:  50
gw mac:  3c-84-6a-11-22-33
dns:     8.8.8.8
dns:     8.8.4.4
dns:     203.0.113.53
dns:     203.0.113.54
reserved tcp port ranges: 11
note: a VPN route 0.0.0.0/1 is active - traffic goes through the VPN, not 192.168.1.1
~~~

**باجين اتمسكوا في أول نسخة:**
1. **العدد طلع 19 بدل 11:** [[findstr /r "^ *[0-9]"]] من غير [[/c:]]، فالمسافة قسمته نمطين: [[^]] (بيطابق كل سطر) و [[*[0-9]]]. نفس فخ درس findstr بالظبط. [[/c:]] صلّحه.
2. **DNS ناقص:** [[netsh interface ip show dns]] بيكتب أول سيرفر بعد [[:]] والتاني في سطر لوحده من غير [[:]]، فالنسخة الأولى طبعت [[8.8.8.8]] و [[203.0.113.53]] بس. الإصلاح بيبص: لو مفيش جزء بعد [[:]] ياخد السطر نفسه.

- [[protocol^=tcp]] جوه [[for /f]] عشان [[=]] فاصل في سطر [[for]].
- سطر الـ VPN من تمرين route 2: من غيره الكارت هيقول «الطريق من 192.168.1.1»، والحقيقة إن النت بيعدّي من الـ VPN.
- [[dns: 8.8.8.8]] جاية من كارت الـ VPN، والتانيين من الواي فاي (DHCP).` },
        { lvl: 'متوسط', t: R`أداة hosts متعقلة`, what: R`[[hosts-tool.bat add|remove|list NAME FILE]] (و FILE اختياري): [[list]] يطبع السطور الشغالة، [[add]] يزوّد [[127.0.0.1 NAME]] بس لو مش موجود، و [[remove]] يشيل سطر الاسم ده بـ [[findstr /v]] لملف مؤقت وبعدين [[move]] فوق الأصل، وقبل أي تغيير ياخد نسخة [[FILE.bak]]. الـ FILE الافتراضي [[hosts.lab]] للتجربة، والملف الحقيقي بس من نافذة أدمن. من درس «hosts».`, done: R`[[add myapp.test]] مرتين: السطر موجود مرة واحدة بس. [[remove myapp.test]] بيشيله ومبيلمسش [[api.myapp.test]]. [[list]] بيطلّع نفس اللي [[hosts-active.bat]] بيطلّعه. وفي كل خطوة فيه [[hosts.lab.bak]] بالنسخة اللي قبلها.`, sol: R`**هتشوف إيه:** أداة تضيف وتشيل أسامي من ملف hosts من غير تكرار ومن غير ما تبوّظه.

~~~bat hosts-tool.bat
@echo off
rem hosts-tool.bat add|remove|list [NAME] [FILE] : FILE defaults to hosts.lab (the real file only from an admin window)
setlocal
set "ACT=%~1" & set "NAME=%~2" & set "F=%~3"
if /i "%ACT%"=="list" (set "F=%~2")
if not defined F set "F=%~dp0hosts.lab"
if not exist "%F%" (echo no such file: %F% & exit /b 2)
if /i "%ACT%"=="list" (findstr /v /r /c:"^ *#" "%F%" | findstr /r "[0-9]" & exit /b 0)
if not defined NAME (echo usage: hosts-tool add^|remove^|list NAME [FILE] & exit /b 2)
set "RX=%NAME:.=\.%"
if /i "%ACT%"=="add" goto add
if /i "%ACT%"=="remove" goto remove
echo unknown action: %ACT% & exit /b 2

:add
findstr /r /i /c:"^ *127\.0\.0\.1  *%RX% " /c:"^ *127\.0\.0\.1  *%RX%$" "%F%" >nul && (echo already there: %NAME% & exit /b 0)
copy /y "%F%" "%F%.bak" >nul || (echo cannot back up - run as admin? & exit /b 3)
>>"%F%" echo 127.0.0.1 %NAME%
echo added: %NAME%
exit /b 0

:remove
findstr /r /i /c:"^ *127\.0\.0\.1  *%RX% " /c:"^ *127\.0\.0\.1  *%RX%$" "%F%" >nul || (echo not there: %NAME% & exit /b 1)
copy /y "%F%" "%F%.bak" >nul || (echo cannot back up - run as admin? & exit /b 3)
findstr /v /r /i /c:"^ *127\.0\.0\.1  *%RX% " /c:"^ *127\.0\.0\.1  *%RX%$" "%F%" > "%F%.tmp"
move /y "%F%.tmp" "%F%" >nul
echo removed: %NAME%
exit /b 0
~~~

~~~text الناتج: add new.test مرتين، وعدّ السطور
added: new.test
already there: new.test
1
~~~

~~~text الناتج: remove myapp.test، ثم type hosts.lab
removed: myapp.test
#127.0.0.1  old.test
  127.0.0.1 api.myapp.test   # local api
127.0.0.1 shop.test
127.0.0.1 new.test
~~~

و [[hosts.lab.bak]] فيه النسخة اللي قبلها بـ [[myapp.test]]. وبعدها:

~~~text الناتج: remove myapp.test، list، من غير args، ملف مش موجود
not there: myapp.test
  127.0.0.1 api.myapp.test   # local api
127.0.0.1 shop.test
127.0.0.1 new.test
usage: hosts-tool add|remove|list NAME [FILE]
no such file: C:\nosuch\hosts
~~~

بأكواد 1 و 0 و 2 و 2. و [[api.myapp.test]] متلمسش لما شلنا [[myapp.test]]: نفس نمط [[has-host.bat]] (مسافة أو آخر السطر بعد الاسم). و [[copy ... || exit /b 3]] على الملف الحقيقي من نافذة عادية هيفشل في النسخة الاحتياطية وهيقف قبل أي تعديل. الملف الحقيقي مجربتوش (محتاج أدمن).` },
        { lvl: 'كبير', t: R`تشخيص الشبكة بتقرير`, what: R`[[netdiag.bat DOMAIN]] بيمشي مستوى مستوى ومبيغيّرش حاجة: ١ IP مش [[169.254]]، ٢ الـ gateway بيرد ([[TTL=]])، ٣ IP برا بيرد، ٤ الـ DNS بتاعك بيحل الدومين، ٥ [[1.1.1.1]] بيحله بنفس العناوين، ٦ الدومين مش متغيّر في [[hosts]]، ٧ مع [[/deep]] يشغّل [[pathping -n -q 20]]. كل مستوى بيتكتب [[ok]] أو [[FAIL]] بالوقت في [[netdiag.log]]، ولكل FAIL نصيحة («DNS بتاعك بيدّي عنوان غير 1.1.1.1 ← [[ipconfig /flushdns]] من نافذة أدمن»)، والكود في الآخر = رقم أول مستوى فشل. من كل دروس الوحدة ودرس «ping / tracert / nslookup».`, done: R`على نت سليم و [[example.com]]: ٦ سطور [[ok]] وكود [[0]] في أقل من ١٠ ثواني. بسطر في [[hosts.lab]] (لو خليت مسار الـ hosts parameter للتجربة) بيقف عند ٦ ويقول السطر بالظبط. على [[nosuchhost.invalid]] بيقف عند ٤ مع إن [[nslookup]] رجّع [[0]]. وتشغيله مرتين بيزوّد على اللوج بسطر فاصل بالتاريخ.`, ext: R`زوّد [[/json]] بيطبع النتيجة JSON عشان سكربت تاني يقراها، وخيار يقارن بآخر تشغيلة في اللوج ويقول إيه اللي اتغيّر.`, sol: R`**هتشوف إيه:** تشخيص من ٦ مستويات بيقولك المشكلة فين وتعمل إيه، من غير ما يغيّر حاجة.

~~~bat netdiag.bat
@echo off
rem netdiag.bat DOMAIN [/deep] : read-only network diagnosis, level by level. exit code = first failed level
rem   HOSTS_FILE=... overrides the hosts file (for testing with hosts.lab)
setlocal enabledelayedexpansion
if "%~1"=="" (echo usage: netdiag DOMAIN [/deep] & exit /b 9)
set "DOM=%~1" & set "LOG=%~dp0netdiag.log"
if not defined HOSTS_FILE set "HOSTS_FILE=%SystemRoot%\System32\drivers\etc\hosts"
>>"%LOG%" echo ===== %date% %time:~0,8% %*
rem 1 address
set "GW=" & set "IP="
for /f "tokens=1-4" %%a in ('route print -4 0.0.0.0') do if "%%a %%b"=="0.0.0.0 0.0.0.0" if not defined GW (set "GW=%%c" & set "IP=%%d")
if not defined IP call :fail 1 "no default route - Wi-Fi or cable" & exit /b 1
echo %IP%| findstr /b "169.254." >nul && (call :fail 1 "%IP% = router gave no address - restart the router or ipconfig /renew" & exit /b 1)
call :ok 1 "address %IP%"
rem 2 gateway
ping -n 2 -w 1000 %GW% | findstr /c:"time=" /c:"time<" >nul || (call :fail 2 "router %GW% does not answer" & exit /b 2)
call :ok 2 "router %GW%"
rem 3 outside
ping -n 2 -w 1000 1.1.1.1 | findstr /c:"time=" /c:"time<" >nul || (call :fail 3 "nothing past the router - call the ISP" & exit /b 3)
call :ok 3 "internet 1.1.1.1"
rem 4 my DNS
call :addrs "" MINE
if not defined MINE call :fail 4 "your DNS cannot resolve %DOM% (nslookup itself exits 0)" & exit /b 4
call :ok 4 "my dns:%MINE%"
rem 5 same answer as 1.1.1.1
call :addrs 1.1.1.1 CF
if not "!MINE!"=="!CF!" call :fail 5 "your DNS gives%MINE% but 1.1.1.1 gives%CF% - ipconfig /flushdns from an admin window" & exit /b 5
call :ok 5 "same as 1.1.1.1"
rem 6 hosts file
set "RX=%DOM:.=\.%"
findstr /v /r /c:"^ *#" "%HOSTS_FILE%" | findstr /r /i /c:" %RX% " /c:" %RX%$" > "%TEMP%\netdiag-h.txt" && (
  for /f "delims=" %%l in (%TEMP%\netdiag-h.txt) do call :fail 6 "hosts overrides %DOM%: %%l"
  exit /b 6
)
call :ok 6 "%DOM% not in hosts"
if /i "%~2"=="/deep" pathping -n -q 20 %DOM% >> "%LOG%" 2>&1 & call :ok 7 "pathping saved in the log"
exit /b 0

:addrs
rem %1 = server ("" = mine), %2 = variable: the addresses after the Name: line, sorted, space separated
set "%2=" & set "SEEN=" & set "TMPA=%TEMP%\netdiag-%2.txt"
type nul > "%TMPA%"
rem split on spaces, not ":" - IPv6 addresses are full of colons
for /f "tokens=1,*" %%a in ('nslookup -timeout^=2 -retry^=1 %DOM% %~1 2^>nul') do (
  if defined SEEN (if "%%b"=="" (>>"%TMPA%" echo %%a) else (>>"%TMPA%" echo %%b))
  if /i "%%a"=="Name:" set "SEEN=1"
)
for /f %%x in ('sort "%TMPA%"') do set "%2=!%2! %%x"
exit /b

:ok
echo %1 ok    %~2
>>"%LOG%" echo %time:~0,8% %1 ok %~2
exit /b
:fail
echo %1 FAIL  %~2
>>"%LOG%" echo %time:~0,8% %1 FAIL %~2
exit /b
~~~

~~~text الناتج الحقيقي على جهاز التجربة (VPN بيقفل الـ DNS المباشر)
1 ok    address 192.168.1.65
2 ok    router 192.168.1.1
3 ok    internet 1.1.1.1
4 FAIL  your DNS cannot resolve example.com (nslookup itself exits 0)
~~~

كود 4، وده تشخيص صح للجهاز ده. والـ [[netdiag.log]]:

~~~text netdiag.log
===== Wed 12/23/2026  4:40:54 example.com
 4:40:54 1 ok address 192.168.1.65
 4:40:55 2 ok router 192.168.1.1
 4:40:56 3 ok internet 1.1.1.1
 4:41:06 4 FAIL your DNS cannot resolve example.com (nslookup itself exits 0)
~~~

ومستوى ٤ و ٥ و ٦ اتجرّبوا بالـ test double بتاع [[nslookup]] (مشروع 2)، وفيه سطر IPv6 كمان:

~~~text الناتج (test double): عادي، STUB_DIFF، nosuchhost.invalid، HOSTS_FILE=hosts.lab فيه 127.0.0.1 example.com
4 ok    my dns: 23.192.228.80 23.215.0.136 2600:1406:bc00:53::b81e:94ce
5 ok    same as 1.1.1.1
6 ok    example.com not in hosts
...
5 FAIL  your DNS gives 23.192.228.80 23.215.0.136 2600:1406:bc00:53::b81e:94ce but 1.1.1.1 gives 203.0.113.66 23.192.228.80 23.215.0.136 2600:1406:bc00:53::b81e:94ce - ipconfig /flushdns from an admin window
...
4 FAIL  your DNS cannot resolve nosuchhost.invalid (nslookup itself exits 0)
...
6 FAIL  hosts overrides example.com: 127.0.0.1 example.com # test
~~~

بأكواد 0 و 5 و 4 و 6 (مستويات ١ لـ ٣ كانوا [[ok]] في الكل).

**٣ باجات اتمسكت:**
1. أول [[:addrs]] كان بيقسم على [[:]]، فسطر IPv6 زي [[2600:1406:bc00:53::...]] اتقطّع. التقسيم على المسافات حلها.
2. الترتيب: إجابة [[1.1.1.1]] نفس العناوين بترتيب تاني كانت هتطلع [[FAIL 5]] غلط. [[sort]] قبل المقارنة حلها.
3. أول test double كان بيقرا [[%3]]، والـ [[=]] في [[-timeout=2]] فاصل arguments في ملفات batch، فالأرقام اتزحلقت. اتصلّح بالبحث في [[%*]].

[[/deep]] بيضيف [[pathping -n -q 20]] (حوالي ٥ ثواني لكل hop) في اللوج، وده مجربتوش في التسليم.` },
        { lvl: 'فكرة', t: R`مراقب انتشار الـ DNS`, what: R`غيّرت IP دومين وعايز تعرف إمتى التغيير وصل: أداة بتسأل كذا سيرفر DNS عام (انت تختارهم) كل دقيقة، وتطبع جدول السيرفر والعنوان اللي رده، وتقف لوحدها لما الكل يرد بالعنوان الجديد.`, done: R`الجدول بيتحدّث من غير ما يقع لو سيرفر واحد مردّش (بيكتب [[timeout]] قدامه، بـ [[-timeout=2]])، وبيقف ويطبع الوقت الكلي لما الكل يتفق.`, ext: R`زوّد [[-type=mx]] و [[-type=txt]] عشان تتابع تغيير سيرفر الإيميل أو الـ SPF، وخلّيه يكتب CSV ترسمه بعدين.`, sol: R`**هتشوف إيه:** جدول بيتابع كل سيرفر DNS لحد ما الكل يشوف العنوان الجديد.

نسخة نموذجية:

~~~bat dnswatch.bat
@echo off
rem dnswatch.bat DOMAIN NEW_IP [rounds] : ask several public DNS servers every minute until all answer NEW_IP
setlocal enabledelayedexpansion
if "%~2"=="" (echo usage: dnswatch DOMAIN NEW_IP [rounds] & exit /b 2)
set "DOM=%~1" & set "WANT=%~2" & set "ROUNDS=%~3" & if not defined ROUNDS set "ROUNDS=60"
if not defined WAIT set "WAIT=61"
set "SERVERS=1.1.1.1 8.8.8.8 9.9.9.9"
set "T0=%time%"
for /l %%r in (1,1,%ROUNDS%) do (
  set "ALL=1"
  echo --- round %%r  !time:~0,8!
  for %%s in (%SERVERS%) do (
    set "ANS=timeout"
    for /f "tokens=1,*" %%a in ('nslookup -timeout^=2 -retry^=1 %DOM% %%s 2^>nul ^| findstr /c:"%WANT%"') do set "ANS=%WANT%"
    if not "!ANS!"=="%WANT%" (
      nslookup -timeout=2 -retry=1 %DOM% %%s 2>nul | findstr /b /c:"Name:" >nul && set "ANS=old"
      set "ALL="
    )
    echo   %%s  !ANS!
  )
  if defined ALL (echo all servers answer %WANT%  started=%T0% now=!time:~0,8! & exit /b 0)
  ping -n %WAIT% ::1 >nul
)
echo gave up after %ROUNDS% rounds & exit /b 1
~~~

~~~text الناتج الحقيقي: set WAIT=2& dnswatch.bat example.com 104.20.23.154 2
--- round 1   4:44:40
  1.1.1.1  104.20.23.154
  8.8.8.8  104.20.23.154
  9.9.9.9  old
--- round 2   4:45:01
  1.1.1.1  timeout
  8.8.8.8  104.20.23.154
  9.9.9.9  timeout
gave up after 2 rounds
~~~

كود 1، والجدول مكمّل مع إن سيرفرين عملوا timeout. وبالـ test double: [[dnswatch.bat example.com 23.215.0.136]] طبع جولة واحدة بالتلاتة [[23.215.0.136]]، وبعدها [[all servers answer 23.215.0.136  started= 4:43:22.09 now= 4:43:22]] وكود 0.

- **3 حالات لكل سيرفر:** العنوان الجديد، أو [[old]] (رد بحاجة تانية)، أو [[timeout]] (مردش خالص).
- **[[9.9.9.9  old]] في الجولة الأولى حقيقي:** الدومين ليه كذا عنوان، وكل سيرفر ممكن يرجّع جزء منهم بس. فلما يبقى للدومين أكتر من IP، [[findstr /c:"%WANT%"]] بيقول «موجود في الإجابة» مش «الإجابة كلها اتغيّرت».
- **باج اتمسك:** أول نسخة كان فيها [[%time:~0,8%]] في سطر الجولة، والجولتين طلعوا بنفس الوقت. جوه بلوك [[for]] لازم [[!time!]].
- [[WAIT]] متغيّر عشان الاختبار ميستناش دقيقة.` },
      ],
      items: [
        {
          cmd: "ipconfig /release /renew",
          ref: [{ t: "Microsoft Learn: ipconfig", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" }],
          title: "جدد الـ IP",
          desc: R`الجهاز بياخد الـ IP بتاعه من الراوتر أوتوماتيك (اسمها DHCP). [[ipconfig /release]] بيسيب العنوان الحالي (النت بيقطع)، و [[ipconfig /renew]] بيطلب عنوان جديد من الراوتر. مع بعض بيحلوا مشاكل زي IP بيبدأ بـ 169.254، أو اتصال واقف بعد ما غيّرت الراوتر أو الشبكة.

[[/displaydns]] بيعرض الردود اللي ويندوز حافظها عن الدومينات اللي زرتها (الكاش)، ومعاه [[/flushdns]] اللي بيمسحها.

خلي بالك: [[/release]] بيقطع النت، فلو بتشتغل على جهاز بعيد (Remote Desktop أو SSH) هتفقد الاتصال ومش هتقدر تكتب [[/renew]]. ساعتها اكتبهم في سطر واحد: [[ipconfig /release && ipconfig /renew]]. ومش هيحل مشاكل باسورد الواي فاي أو كابل مفصول.`,
          example: R`ipconfig /release
ipconfig /renew
ipconfig /displaydns`,
          try: "اعرض كاش الـ DNS بـ [[/displaydns]] قبل وبعد [[/flushdns]].",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** انت داخل على جهاز بعيد بـ Remote Desktop وكتبت [[ipconfig /release]] لوحدها. هيحصل إيه بالظبط؟ واكتب السطر اللي كان المفروض تكتبه. (متجرّبهوش: بيقطع النت.)`, done: R`كتبت إن الجهاز هيسيب الـ IP، فاتصال الـ RDP هيقع ومش هتقدر توصل تكتب [[/renew]] (لحد ما حد يروح للجهاز أو يعمله restart). والسطر الصح [[ipconfig /release && ipconfig /renew]] في سطر واحد، فالجهاز ينفّذ التاني لوحده. (من توثيق ipconfig على Microsoft Learn.)`, sol: R`~~~text الإجابة
- ipconfig /release لوحدها: الجهاز البعيد بيسيب عنوانه، فاتصال الـ Remote Desktop بيقع في نفس اللحظة. وانت مش هتقدر توصل تكتب /renew، لأن الجهاز ملوش عنوان توصله عليه.
- هيفضل كده لحد ما حد يروح للجهاز، أو يعمله restart، أو الـ DHCP client يجدد لوحده (ممكن ياخد وقت طويل).
- الصح سطر واحد، والجهاز ينفّذه كله لوحده حتى بعد ما انت تقع:
  ipconfig /release && ipconfig /renew
~~~

[[&&]] بيخلي التاني يشتغل على الجهاز نفسه من غير ما يستنى حد يكتبه (درس [[&& و || و &]]). ولو الـ release فشل، الـ renew مبيتنفذش وانت لسه متصل. وفي [[ssh]] أو أداة إدارة: [[ipconfig /release & ipconfig /renew]] بـ [[&]] بس، عشان الـ renew يشتغل حتى لو الـ release رجّع خطأ. (مجربتوش لأنه بيقطع نت الجهاز. السلوك من توثيق [[ipconfig]] على Microsoft Learn.)` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** [[ipconfig /all | findstr /c:"Lease Obtained" /c:"Lease Expires"]]. احسب مدة الـ lease من الفرق بين السطرين، وقول الجهاز هيجدد إمتى.`, done: R`طلعلك سطرين لكل كارت جاي من DHCP (على جهاز التجربة من [[Tuesday, October 6, 2026 9:24:09 AM]] لـ [[Wednesday, October 7, 2026 9:24:08 AM]] = ٢٤ ساعة)، وكتبت إن ويندوز بيحاول يجدد قبل ما المدة تخلص (عند النص تقريبًا حسب معيار DHCP)، فـ [[/renew]] بإيدك نادرًا ما تحتاجه.`, sol: R`~~~cmd
ipconfig /all | findstr /c:"Lease Obtained" /c:"Lease Expires"
~~~

~~~text الناتج (جهاز التجربة، والأرقام بتفرق من جهاز لجهاز ومن وقت للتاني)
   Lease Obtained. . . . . . . . . . : Tuesday, December 22, 2026 7:16:36 PM
   Lease Expires . . . . . . . . . . : Saturday, May 9, 2054 7:18:50 PM
~~~

سطرين بس، يعني كارت واحد (الواي فاي) واخد عنوانه من DHCP، والباقي (VPN و WSL) عنوانهم ثابت. والمدة هنا **حوالي ٢٧ سنة ونص** مش يوم: الراوتر ده متظبط يدّي lease شبه دائم. في تشغيل الدرس الأول كان الفرق ٢٤ ساعة بالظبط (من [[9:24:09 AM]] لـ [[9:24:08 AM]] تاني يوم)، وده الشائع.

المدة دي الراوتر هو اللي بيحددها مش ويندوز. والجهاز بيحاول يجدد عند **نص المدة** (T1 في معيار DHCP، RFC 2131)، فبعد ١٢ ساعة في حالة الـ ٢٤ ساعة. لو الراوتر مردش، بيحاول تاني عند ٨٧.٥٪. عشان كده [[/renew]] بإيدك بتحتاجه بس لما تغيّر حاجة في الراوتر وعايزها تتطبق دلوقتي.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[ipconfig /?]] (قراية بس): إزاي تعمل release و renew للواي فاي بس من غير ما تلمس الكابل أو VPN؟ وإيه الفرق بين [[/release]] و [[/release6]]؟`, done: R`[[ipconfig /release "Wi-Fi"]] أو بـ wildcard زي مثال الـ help [[ipconfig /renew EL*]]، و [[/release6]] و [[/renew6]] للـ IPv6. ولقيت السطر اللي بيقول إن من غير اسم كارت الأمر بيشتغل على كل الكروت.`, sol: R`~~~cmd
ipconfig /? | findstr /i "release6 renew6"
~~~

~~~text الناتج
                                 /renew6 [adapter] | /release6 [adapter] |
       /release6        Release the IPv6 address for the specified adapter.
       /renew6          Renew the IPv6 address for the specified adapter.
~~~

- الواي فاي بس: [[ipconfig /release "Wi-Fi" && ipconfig /renew "Wi-Fi"]]. الاسم زي ما ظاهر فوق الكارت في [[ipconfig]]، وبين علامات تنصيص لو فيه مسافة.
- بـ wildcard: [[ipconfig /renew Wi*]] زي مثال الـ help ([[ipconfig /renew EL*]]).
- [[/release]] و [[/renew]] بيلمسوا IPv4 بس، و [[/release6]] و [[/renew6]] بيلمسوا IPv6 بس.
- من غير اسم كارت، كل الكروت بتتأثر، ومنهم الـ VPN واتصال WSL. ده من سطر الـ help اللي شفناه في تمرين [[ipconfig]] 6.

(قراية بس، من غير تشغيل الـ release.)` },
            { lvl: 'تحدي', t: R`**اشرحها:** اكتب لزميل ٤ سطور: الجهاز بياخد IP من الراوتر إزاي (الـ ٤ رسايل)، وليه [[/renew]] غالبًا بيرجّع نفس العنوان، وليه لو الراوتر مردّش بيبقى العنوان [[169.254.x.x]].`, done: R`السطور فيها: Discover ثم Offer ثم Request ثم Ack (اختصارها DORA)، والراوتر بيفتكر الجهاز بالـ MAC فبيدّيه نفس العنوان لو لسه فاضي، و [[169.254]] عنوان الجهاز بيدّيه لنفسه (APIPA) لما محدش يرد. (من معيار DHCP وتوثيق Microsoft.)`, sol: R`~~~text الرد
1) الجهاز بيبعت للشبكة كلها Discover («فيه DHCP هنا؟»)، والراوتر يرد بـ Offer («خد 192.168.1.65»)، والجهاز يبعت Request («موافق، عايز ده»)، والراوتر يأكّد بـ Ack. الاختصار DORA.
2) /renew غالبًا بيرجّع نفس العنوان لأن الراوتر فاكر الجهاز بالـ MAC بتاعه، فلو العنوان لسه فاضي بيديهوله تاني.
3) لو محدش رد على الـ Discover خالص، ويندوز بيدّي نفسه عنوان من 169.254.x.x (APIPA). العنوان ده بيشتغل بين أجهزة على نفس السلك بس، ومفيهوش نت.
4) يعني 169.254 = «الراوتر مسمعنيش»: شوف الكابل أو الواي فاي، أو الراوتر نفسه واقف.
~~~

(من معيار DHCP في RFC 2131 وتوثيق Microsoft عن APIPA. الرسايل نفسها بتتشاف بـ Wireshark، مش من CMD.)` },
          ],
          deep: {
            why: "تجديد عنوان الـ IP من الـ DHCP. مفيد لو الجهاز بقى عنوانه 169.254 أو الاتصال بايظ.",
            how: R`[[ipconfig /release]] بيسيب العنوان اللي الراوتر اداهولك، والنت بيقطع. [[ipconfig /renew]] بيطلب عنوان جديد من الـ DHCP (الراوتر). الاتنين بيشتغلوا على كل الكروت، ولكارت واحد اكتب اسمه بعدهم.

[[/flushdns]] بيمسح الـ DNS cache، مفيد بعد تغيير ملف hosts أو DNS دومين. و [[/displaydns]] بيعرض الكاش ده قبل ما تمسحه.

[[ipconfig /registerdns]] بيجدّد العناوين ويسجّل اسم الجهاز في الـ DNS تاني، ودي بتفرق في شبكات الشركات أكتر.

على ويندوز 11 الجديد أغلب الأوامر دي بتطلب CMD كأدمن.`,
            when: "الاتصال بايظ وعنوانك 169.254. بعد تغيير إعدادات الشبكة.",
            mistakes: "Release/Renew مش هيحل مشاكل wifi password أو MAC filtering. هو بس بيجدد العنوان."
          },
          teach: R`## الفكرة

جهازك مش بيختار الـ IP بتاعه بنفسه: لما يتوصل بالشبكة بيطلب واحد من الراوتر، والراوتر «بيسلّفه» عنوان لمدة معينة. الطريقة دي اسمها **DHCP** (Dynamic Host Configuration Protocol). الأوامر دي بتخليك تتحكم في الحكاية دي بإيدك.

> [[/release]] و [[/renew]] بيقطعوا النت ثواني، فمااتجربوش هنا؛ اللي مكتوب عنهم من توثيق ipconfig على Microsoft Learn. و [[/displaydns]] اتجرب في CMD على ويندوز 11.

---

## ١. الـ «سلفة» شكلها إيه

من [[ipconfig /all]] على الجهاز ده، تحت كارت الواي فاي:

~~~text الناتج (اتشغّل فعلًا، جزء؛ الـ IP متغيّر)
   DHCP Enabled. . . . . . . . . . . : Yes
   IPv4 Address. . . . . . . . . . . : 192.168.1.65(Preferred)
   Lease Obtained. . . . . . . . . . : Wednesday, December 23, 2026 11:03:19 AM
   Lease Expires . . . . . . . . . . : Thursday, December 24, 2026 11:03:19 AM
   DHCP Server . . . . . . . . . . . : 192.168.1.1
~~~

يعني الراوتر ([[192.168.1.1]]) ادّى الجهاز [[192.168.1.65]] لمدة ٢٤ ساعة. [[lease]] يعني إيجار.

---

## ٢. [[ipconfig /release]]

الجهاز بيرجّع الـ IP للراوتر ويقول «مش محتاجه». النتيجة: الكارت بيفضل من غير IPv4، والنت بيقف لحد ما تعمل renew.

---

## ٣. [[ipconfig /renew]]

الجهاز بيطلب IP جديد من الراوتر، وبيطبع إعدادات الكروت بعدها زي [[ipconfig]] العادي. غالبًا بيرجعلك نفس العنوان، لأن الراوتر بيفتكر جهازك بالـ MAC.

### امتى تستخدمهم؟

| المشكلة | ليه بيحلها |
|---|---|
| الـ IPv4 بيبدأ بـ [[169.254]] | ده عنوان الجهاز بيدّيه لنفسه لما الراوتر ميردش. renew بيطلب تاني |
| غيّرت الراوتر أو إعداداته | الجهاز ماسك عنوان من الشبكة القديمة |
| النت واقف والواي فاي متوصل | أول خطوة سهلة قبل ما تعيد تشغيل الراوتر |

ولو انت على جهاز بعيد (Remote Desktop)، [[/release]] لوحدها هتقطع اتصالك بيه وانت مش هتقدر تكتب [[/renew]]. اكتبهم في سطر واحد: [[ipconfig /release && ipconfig /renew]]، فالجهاز ينفّذ التاني لوحده.

---

## ٤. [[ipconfig /displaydns]]

بيعرض الكاش بتاع الـ DNS: الدومينات اللي الجهاز سأل عليها قريب والـ IP اللي اتردّ. على الجهاز ده من CMD عادي (مش أدمن) طلع:

~~~text الناتج
The requested operation requires elevation.
~~~

يعني الأمر اترفض من غير صلاحيات أدمن في التجربة دي (ويندوز 11 Build 26300). لو ظهرتلك نفس الرسالة، افتح CMD كأدمن (كليك يمين، Run as administrator). ولما يشتغل، بيطبع لكل دومين بلوك فيه [[Record Name]] (الدومين)، و [[Record Type]]، و [[Time To Live]] (كام ثانية فاضلة قبل ما الرد يتنسي)، و [[A (Host) Record]] (الـ IP). شكل البلوك ده من توثيق ipconfig.

---

## الخلاصة

| الأمر | بيعمل | النت بيقطع؟ |
|---|---|---|
| [[ipconfig /release]] | سيب الـ IP | آه |
| [[ipconfig /renew]] | اطلب IP جديد | بيرجع |
| [[ipconfig /displaydns]] | اعرض كاش الـ DNS | لأ (اترفض من غير أدمن في التجربة) |
| [[ipconfig /flushdns]] | امسح كاش الـ DNS | لأ |

ودول مش هيحلوا باسورد واي فاي غلط أو كابل مفصول. في لينكس المقابل [[sudo dhclient -r]] وبعدها [[sudo dhclient]] على توزيعات كتير (من التوثيق، والأداة بتختلف حسب التوزيعة).`,
          lines: [
            R`بيقول للراوتر (سيرفر الـ DHCP) «مش محتاج العنوان ده تاني» ويشيله من الكروت، فالنت بيقطع لحد ما تعمل renew. غالبًا محتاج CMD كأدمن. ولو عايز كارت واحد بس اكتب اسمه بعده: [[ipconfig /release "Wi-Fi"]].`,
            R`بيطلب من الراوتر عنوان جديد ويستنى لحد ما ييجي، فممكن ياخد ثواني. لو رجع عنوان بيبدأ بـ [[169.254]] يبقى الراوتر مردّش (مفيش DHCP)، والمشكلة في الراوتر أو الاتصال بيه مش في ويندوز.`,
            R`بيعرض الكاش بتاع الـ DNS: كل دومين الجهاز سأل عليه قريب، ونوع السجل، والـ IP اللي اترد، والـ TTL (كام ثانية فاضلة قبل ما يسأل تاني). على ويندوز 11 الجديد ممكن يرفض من غير أدمن ويطبع [[The requested operation requires elevation.]]`,
          ],
          sol: R`لو طلعلك [[The requested operation requires elevation.]] (ده اللي حصل في تجربة على ويندوز 11 Build 26300 من CMD عادي)، افتح CMD كأدمن وجرب تاني. [[ipconfig /displaydns]] هيطبع لكل دومين زرته قريب بلوك فيه [[Record Name]] و [[Record Type]] و [[Time To Live]] و [[A (Host) Record . . . : IP]]. بعد [[ipconfig /flushdns]] هيطبع [[Successfully flushed the DNS Resolver Cache.]]، و [[/displaydns]] تاني هيطلع شبه فاضي.

لو لقيت كام entry لسه موجودين بعد الـ flush، غالبًا دول من ملف hosts (بيتحمّلوا دايمًا)، أو برنامج في الخلفية سأل تاني في الثواني اللي فاتت. [[/release]] و [[/renew]] مش جزء من التجربة دي، دول بيقطعوا النت ثواني، ومجربتهمش هنا؛ اللي مكتوب عنهم من توثيق ipconfig على Microsoft Learn.`
        },
        {
          cmd: "nslookup",
          ref: [{ t: "Microsoft Learn: nslookup", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup" }],
          title: "DNS بالتفصيل",
          desc: R`[[nslookup]] بيسأل الـ DNS عن دومين ويوريك الرد، زي [[dig]] في لينكس. أول جزء في الناتج ([[Server]] و [[Address]]) هو سيرفر الـ DNS اللي سألته، والجزء التاني [[Name]] و [[Address]] هو الرد. و «Non-authoritative answer» معناها إن الرد جه من كاش سيرفر وسيط، ودي حاجة عادية.

لو كتبت سيرفر بعد الدومين ([[nslookup example.com 1.1.1.1]]) بيسأله هو بالذات بدل الـ DNS بتاع جهازك، فتقارن: لو 1.1.1.1 بيدي IP صح وجهازك بيدي قديم، المشكلة في الكاش عندك. و [[-type=]] بيحدد نوع السجل: [[mx]] سيرفرات الإيميل، و [[txt]] سجلات التحقق (SPF وتحقق Google وغيرهم)، و [[ns]] مين مسؤول عن الدومين.

لو كتبت [[nslookup]] لوحده بيدخلك وضع تفاعلي بـ prompt [[>]]، تكتب فيه دومينات ورا بعض، و [[exit]] للخروج.`,
          example: R`nslookup example.com
nslookup example.com 1.1.1.1
nslookup -type=mx example.com
nslookup -type=txt example.com`,
          try: "اعرف سيرفرات الإيميل لدومين عندك.",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[nslookup example.com]] و [[nslookup example.com 1.1.1.1]]. إيه اللي اتغيّر في أول سطرين؟ وإيه اللي فضل زي ما هو؟`, done: R`أول سطرين اتغيّروا من سيرفر جهازك ([[Server:  UnKnown]] و [[Address:  fe80::1]] على جهاز التجربة) لـ [[Server:  one.one.one.one]] و [[Address:  1.1.1.1]]. والعناوين نفسها (٢ IPv4 و ٢ IPv6) هي هي، بس ممكن ترتيبها يختلف من مرة للتانية.`, sol: R`من تشغيل الدرس الأول (٣ نوفمبر ٢٠٢٦، شبكة عادية): أول سطرين اتغيّروا من [[Server:  UnKnown]] و [[Address:  fe80::1]] (سيرفر الراوتر) لـ [[Server:  one.one.one.one]] و [[Address:  1.1.1.1]]، والعناوين نفسها هي هي.

ولما جرّبت دلوقتي على جهاز التجربة (عليه VPN بيقفل أغلب الـ DNS المباشر) نجح مرة من كذا مرة:

~~~text الناتج: nslookup -timeout=2 -retry=1 example.com 1.1.1.1
DNS request timed out.
    timeout was 2 seconds.
Server:  UnKnown
Address:  1.1.1.1

Name:    example.com
Addresses:  2606:4700:10::ac42:93f3
	  2606:4700:10::6814:179a
	  104.20.23.154
	  172.66.147.243
~~~

- [[Server:  UnKnown]] حتى مع [[1.1.1.1]]: [[nslookup]] بيحاول يجيب اسم السيرفر بـ reverse lookup الأول، والطلب ده هو اللي عمل timeout. فـ [[UnKnown]] مش معناها إن السيرفر مش شغال.
- العناوين هنا غير اللي في تشغيل نوفمبر لأن الدومين نفسه غيّر مكان استضافته. الأسماء بتتغيّر، وده سبب تاني تسأل وقت ما تحتاج.
- عنوان IPv6 فيه [[:]] كتير. أي سكربت بيقسم الناتج على [[:]] هيقطّعه، وده اللي حصل في [[netdiag.bat]] في مشاريع الوحدة.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[nslookup example.com 1.1.1.1 2>nul]]. أنهي سطر هيختفي؟ وليه ده يفرق لما تحفظ الناتج في ملف بـ [[> dns.txt]]؟`, done: R`اختفى [[Non-authoritative answer:]] بس: nslookup بيكتبه على الـ stderr. فـ [[> dns.txt]] لوحده مش هيحطه في الملف، و [[> dns.txt 2>&1]] بيحطه بس ممكن في مكان غير اللي على الشاشة (على جهاز التجربة طلع **قبل** سطر [[Server:]]).`, sol: R`من تشغيل الدرس الأول: مع [[2>nul]] اختفى سطر [[Non-authoritative answer:]] بس، لأن [[nslookup]] بيكتبه على الـ stderr. ولما شغّلت [[> dns.txt 2>&1]] السطر ده جه قبل [[Server:]] في الملف. والنهارده على جهاز التجربة، تشغيلة [[nslookup -timeout=2 -retry=1 example.com 1.1.1.1 2>nul]] اللي نجحت (درس nslookup تمرين 1) طلّعت الإجابة كلها ومفيهاش [[Non-authoritative answer:]]: السطر راح مع الـ stderr.

الدرس: السطر ده بيقول «الإجابة جاية من cache سيرفر مش من صاحب الدومين». لو سكربت بيقرا الملف ويعدّ السطور، [[2>&1]] بيغيّر العدد والترتيب. فلو هتحفظ الناتج للقراية بس خليه [[> dns.txt]]، ولو عايز تسجّل كل حاجة استخدم [[2>&1]] وفلتر بـ [[findstr]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[dnscheck.bat]] فيه [[nslookup %1 >nul 2>&1 && echo ok || echo dns broken]]. جرّبه على [[nosuchhost.invalid]]. ليه بيقول [[ok]]؟ صلّحه.`, done: R`قال [[ok]] لأن [[nslookup]] رجّع [[0]] حتى مع [[*** UnKnown can't find nosuchhost.invalid: Non-existent domain]]. التصليح بيقرا الناتج: [[nslookup %1 2>&1 | findstr /c:"Non-existent domain" >nul && echo dns broken || echo ok]]، وبقى [[dns broken]] على الدومين الغلط و [[ok]] على [[example.com]].`, sol: R`~~~bat dnscheck.bat
@echo off
rem dnscheck.bat DOMAIN : nslookup exits 0 even for a domain that does not exist, so read its output
nslookup %1 2>&1 | findstr /c:"Non-existent domain" >nul && (echo dns broken& exit /b 1)
echo ok
~~~

الأصل [[nslookup %1 >nul 2>&1 && echo ok || echo dns broken]] قال [[ok]] لـ [[nosuchhost.invalid]]، لأن [[nslookup]] رجّع [[0]]. ده من تشغيل الدرس الأول، و[[rc=0]] اتأكّد دلوقتي كمان (تمرين ping 2).

بعد التصليح: [[dns broken]] على الدومين الغلط و [[ok]] على [[example.com]]. **بس خد بالك:** على جهاز التجربة النهارده [[nslookup]] بيعمل timeout، والناتج مفيهوش [[Non-existent domain]]، فالسكربت قال [[ok]] وهو مسألش حد أصلًا. النسخة الأمتن بتدوّر على الإجابة نفسها مش على رسالة الخطأ:

~~~bat
nslookup %1 2>nul | findstr /b /c:"Name:" >nul && (echo ok& exit /b 0)
echo dns broken& exit /b 1
~~~

النسخة دي بتقول [[dns broken]] في الحالتين (الدومين مش موجود أو مفيش رد)، وده الصح لسكربت فحص. وهي نفس اللي في [[netcheck.bat]].` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** مين مسؤول عن [[example.com]]؟ وهل بيبعت إيميل؟ استخدم [[-type=ns]] و [[-type=txt]] مع [[| findstr /i "v=spf1"]] واسأل [[1.1.1.1]].`, done: R`[[example.com	nameserver = hera.ns.cloudflare.com]] و [[elliott.ns.cloudflare.com]]، والـ SPF [["v=spf1 -all"]]: معناها «ولا سيرفر مسموحله يبعت إيميل باسم الدومين ده». ومع الـ MX اللي [[(root)]] (درس «ping / tracert / nslookup») الدومين مبيبعتش ولا بيستقبل.`, sol: R`~~~cmd
nslookup -type=ns example.com 1.1.1.1
nslookup -type=txt example.com 1.1.1.1 | findstr /i "v=spf1"
~~~

من تشغيل الدرس الأول: [[example.com	nameserver = hera.ns.cloudflare.com]] و [[elliott.ns.cloudflare.com]]، والـ SPF [["v=spf1 -all"]].

ولأن [[nslookup]] واقع على جهاز التجربة النهارده، اتأكدت من نفس السجلات بـ resolver النظام في PowerShell ([[Resolve-DnsName]]):

~~~text الناتج: Resolve-DnsName example.com -Type NS / TXT / MX
hera.ns.cloudflare.com
elliott.ns.cloudflare.com
v=spf1 -all
NameExchange : .
Preference   : 0
~~~

- **NS** = السيرفرين المسؤولين عن الدومين.
- [[v=spf1 -all]]: [[-all]] من غير أي سيرفر قبلها = «ولا سيرفر مسموحله يبعت إيميل باسمي»، وأي إيميل جاي من [[@example.com]] يترفض.
- مع MX [[.]] بأولوية 0 (null MX) يبقى الدومين مبيبعتش ولا بيستقبل.

السطر التاني في TXT ([[_k2n1y...]]) كود إثبات ملكية لخدمة ما، وده الشائع في سجلات TXT.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** سيرفر DNS واقع بيخلي [[nslookup]] يستنى كتير. لاقي الـ options اللي بتقصّر الانتظار، وجرّب على عنوان مفيهوش سيرفر: [[192.0.2.1]]. وبعدين اسأل كذا سؤال في تشغيلة واحدة من غير ما تكتب في الوضع التفاعلي: [[(echo set type=mx& echo example.com& echo exit) | nslookup - 1.1.1.1]].`, done: R`[[nslookup -timeout=1 -retry=1 example.com 192.0.2.1]] طبع [[DNS request timed out.]] و [[timeout was 1 seconds.]] كذا مرة وفي الآخر [[*** Request to UnKnown timed-out]]، و [[errorlevel]] [[0]] برضه. والـ pipe طبع [[Default Server:  one.one.one.one]] وبعدها سطر الـ MX: ده الوضع التفاعلي بس من غير إيدك.`, sol: R`من تشغيل الدرس الأول: [[nslookup -timeout=1 -retry=1 example.com 192.0.2.1]] طبع [[DNS request timed out.]] و [[timeout was 1 seconds.]] كذا مرة، وفي الآخر [[*** Request to UnKnown timed-out]] و [[errorlevel]] [[0]]. والـ pipe [[(echo set type=mx& echo example.com& echo exit) | nslookup - 1.1.1.1]] طبع [[Default Server:  one.one.one.one]] وبعدها سطر الـ MX.

النهارده على جهاز التجربة نفس شكل الـ timeout، ومعاه [[rc=0]]:

~~~text الناتج (مع VPN)
*** Request to UnKnown timed-out

DNS request timed out.
    timeout was 2 seconds.
Server:  UnKnown
Address:  1.1.1.1
...
~~~

| الـ option | معناه |
|---|---|
| [[-timeout=N]] | يستنى كل طلب N ثانية (الافتراضي 2) |
| [[-retry=N]] | يعيد كام مرة |

المدة الكلية تقريبًا timeout × (retry+1) لكل سؤال. و [[nslookup]] بيسأل أكتر من سؤال (الـ reverse بتاع السيرفر + A + AAAA)، عشان كده بتشوف الرسالة كذا مرة. الـ [[-]] في [[nslookup - 1.1.1.1]] معناها «الوضع التفاعلي، والسيرفر ده»، والأوامر جاية من الـ pipe بدل الكيبورد. واستخدمنا [[-timeout=2 -retry=1]] في كل مشاريع الوحدة عشان السيرفر الواقع ميعطّلش السكربت.` },
          ],
          deep: {
            why: "استعلام DNS بشكل تفاعلي أو مباشر. موجود في ويندوز والماك ولينكس.",
            how: R`[[nslookup example.com]] بيسأل الـ DNS الافتراضي ويعرض الـ IP. [[nslookup example.com 8.8.8.8]] يسأل Google DNS بدل اللي عندك.

[[-type=]] بيحدد نوع السجل: [[A]] (IPv4) و [[AAAA]] (IPv6) و [[MX]] (الإيميل) و [[TXT]] (SPF والتحقق) و [[CNAME]] (اسم بيشاور على اسم تاني) و [[NS]] (السيرفرات المسؤولة عن الدومين).

الوضع التفاعلي: [[nslookup]] لوحدها بتدخلك prompt بعلامة [[>]]، تكتب [[set type=MX]] وبعدين اسم الدومين، و [[exit]] للخروج.

لو ظهر [[DNS request timed out]] وبعده إجابة، يبقى محاولة واحدة اتأخرت والإجابة اللي بعدها سليمة.`,
            when: "DNS troubleshooting. التأكد من MX أو TXT records.",
            mistakes: "nslookup ممكن يطلعلك «Non-authoritative answer» ومش مشكلة، ده يعني الجواب من cache مش من السيرفر الأصلي."
          },
          teach: R`## الفكرة

**DNS** (Domain Name System) هو «دليل التليفونات» بتاع النت: بتسأله عن اسم زي [[example.com]] فيرد بالـ IP. [[nslookup]] (من name server lookup) بيبعت السؤال ده ويوريك الرد. ولكل دومين أنواع سجلات (records)، كل نوع بيجاوب سؤال مختلف. اتجرب في CMD على ويندوز 11.

---

## ١. [[nslookup example.com]]

~~~text الناتج
DNS request timed out.
    timeout was 2 seconds.
Server:  UnKnown
Address:  fe80::1

Non-authoritative answer:
Name:    example.com
Addresses:  2606:4700:10::ac42:93f3
	  2606:4700:10::6814:179a
	  104.20.23.154
	  172.66.147.243
~~~

الناتج جزئين:

| الجزء | معناه |
|---|---|
| [[Server]] و [[Address]] | مين اتسأل: سيرفر الـ DNS بتاع جهازك، هنا الراوتر ([[fe80::1]] عنوانه بالـ IPv6) |
| [[DNS request timed out]] و [[UnKnown]] | nslookup حاول يعرف **اسم** السيرفر ده الأول، ومجالوش رد. مش مشكلة، الرد الأساسي جه |
| [[Non-authoritative answer]] | الرد من سيرفر وسيط عنده نسخة محفوظة، مش من سيرفر الدومين الأصلي. عادي |
| [[Name]] و [[Addresses]] | الرد: الدومين ده عنده ٢ IPv6 و ٢ IPv4 (الـ IPv4 هما اللي فيهم نقط بس) |

---

## ٢. [[nslookup example.com 1.1.1.1]]: اسأل سيرفر معين

لما تكتب IP بعد الدومين، nslookup بيسأل السيرفر ده بدل الراوتر. [[1.1.1.1]] سيرفر DNS عام بتاع Cloudflare.

~~~text الناتج (الجزء المهم)
Server:  UnKnown
Address:  1.1.1.1

Name:    example.com
Addresses:  2606:4700:10::ac42:93f3
	  2606:4700:10::6814:179a
	  172.66.147.243
	  104.20.23.154
~~~

نفس الـ IPs (الترتيب بس اختلف، وده عادي). الفايدة: لو غيّرت IP دومينك وجهازك لسه بيجيب القديم بس [[1.1.1.1]] بيجيب الجديد، يبقى الكاش عندك هو اللي قديم.

---

## ٣. [[nslookup -type=mx example.com]]: سيرفرات الإيميل

[[-type=]] بيحدد نوع السجل. [[mx]] من Mail eXchanger: «الإيميل اللي رايح للدومين ده يتبعت لمين؟».

~~~text الناتج على example.com
example.com	MX preference = 0, mail exchanger = (root)
~~~

[[(root)]] هنا معناها «مفيش سيرفر إيميل»: example.com دومين للأمثلة وقافل الإيميل عن قصد. شوف دومين بيستقبل إيميل فعلًا:

~~~cmd
nslookup -type=mx gmail.com 1.1.1.1
~~~

~~~text الناتج
gmail.com	MX preference = 5, mail exchanger = gmail-smtp-in.l.google.com
gmail.com	MX preference = 40, mail exchanger = alt4.gmail-smtp-in.l.google.com
gmail.com	MX preference = 30, mail exchanger = alt3.gmail-smtp-in.l.google.com
gmail.com	MX preference = 20, mail exchanger = alt2.gmail-smtp-in.l.google.com
gmail.com	MX preference = 10, mail exchanger = alt1.gmail-smtp-in.l.google.com
~~~

[[preference]] الأولوية: **الرقم الأصغر الأول**. فالإيميل بيروح لـ [[gmail-smtp-in]] (5)، ولو مش بيرد يجرب [[alt1]] (10)، وهكذا. ولاحظ إن [[Server]] هنا طلع اسمه [[one.one.one.one]]، لأن Cloudflare عامل اسم لسيرفره.

---

## ٤. [[nslookup -type=txt example.com]]: سجلات نصية

~~~text الناتج
example.com	text =

	"_k2n1y4vw3qtb4skdx9e7dxt97qrmmq9"
example.com	text =

	"v=spf1 -all"
~~~

سجلات [[TXT]] كلام حر بيتحط عشان خدمات تانية تقراه:

- [[v=spf1 -all]]: سجل SPF، بيقول مين مسموحله يبعت إيميل باسم الدومين. [[-all]] يعني «ولا حد»، فأي إيميل جاي من example.com مزيف.
- الكلام العشوائي التاني غالبًا كود تحقق: خدمة طلبت من صاحب الدومين يحطه عشان يثبت إنه بتاعه.

---

## ٥. لو الدومين مش موجود

~~~text الناتج
*** UnKnown can't find nosuchdomain-zz9.com: Non-existent domain
~~~

وفيه رسالة تانية شبهها ومعناها مختلف خالص. جرّب تسأل عنوان مفيش عليه سيرفر DNS أصلًا، زي جهازك نفسه:

~~~text nslookup nosuchdomain-zz9.invalid 127.0.0.1 (اتشغّل فعلًا)
Server:  UnKnown
Address:  127.0.0.1

*** UnKnown can't find nosuchdomain-zz9.invalid: No response from server
~~~

- [[Non-existent domain]]: السيرفر **رد** وقال «الاسم ده مش موجود». المشكلة في الاسم.
- [[No response from server]]: محدش رد خالص (مفيش DNS على [[127.0.0.1]]). المشكلة في السيرفر أو الطريق ليه، مش في الاسم. وده نفس اللي هتشوفه لو الـ DNS بتاع الراوتر واقع.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| IP الدومين | [[nslookup example.com]] |
| اسأل سيرفر معين | [[nslookup example.com 1.1.1.1]] |
| سيرفرات الإيميل | [[nslookup -type=mx example.com]] |
| سجلات التحقق و SPF | [[nslookup -type=txt example.com]] |
| مين مسؤول عن الدومين | [[nslookup -type=ns example.com]] |

والأخير جربته على example.com وطلع سيرفرين: [[hera.ns.cloudflare.com]] و [[elliott.ns.cloudflare.com]]، يعني الـ DNS بتاعه متدار من Cloudflare.

المقابل في لينكس [[dig example.com]] و [[dig MX example.com]] و [[dig @1.1.1.1 example.com]].`,
          lines: [
            R`بيسأل سيرفر الـ DNS اللي متظبط عندك عن الـ IP بتاع الدومين. أول جزء ([[Server]] و [[Address]]) هو مين اللي جاوب، وتحت [[Addresses]] العناوين (IPv6 و IPv4). لو طلع [[Non-existent domain]] يبقى الدومين مش موجود أو مكتوب غلط.`,
            R`الكلمة التانية سيرفر DNS تسأله بدل اللي عندك، و [[1.1.1.1]] ده Cloudflare. لو الإجابة هنا غير اللي في السطر اللي فوق، يبقى الـ DNS بتاعك (أو كاش الراوتر) لسه شايف القديم. دي أسرع طريقة تفرّق بين «الدومين غلط» و«الـ DNS عندي قديم».`,
            R`[[-type=mx]] بيسأل عن سجلات MX، ودي السيرفرات اللي بتستقبل إيميلات الدومين. كل سطر فيه [[preference]] (الأقل بيتجرّب الأول) و [[mail exchanger]] اسم السيرفر. لو إيميل الدومين مش بيوصل، أول حاجة تبص عليها هنا.`,
            R`[[-type=txt]] بيجيب سجلات TXT، وفيها حاجات زي SPF ([[v=spf1 ...]]) اللي بتقول مين مسموح يبعت إيميل باسم الدومين، وأكواد التحقق اللي Google أو غيرها بيطلبوها عشان تثبت إن الدومين بتاعك.`,
          ],
          sol: R`[[nslookup -type=mx yourdomain.com]] بيطبع سطر لكل سيرفر زي [[yourdomain.com  MX preference = 1, mail exchanger = smtp.google.com]] لو بتستخدم Google Workspace، أو سيرفرات [[...mail.protection.outlook.com]] لو Microsoft 365. الرقم الأصغر في preference أولويته أعلى.

لو مطلعش أي [[mail exchanger]] ولقيت بس بيانات SOA (primary name server)، يبقى الدومين ملوش MX، والإيميل عليه مش هيوصل. ولو عايز تتأكد إن الرد مش من كاش قديم اسأل سيرفر عام: [[nslookup -type=mx yourdomain.com 1.1.1.1]].`
        },
        {
          cmd: "arp / route",
          ref: [{ t: "Microsoft Learn: arp", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/arp" }, { t: "Microsoft Learn: route", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/route_ws2008" }],
          title: "الأجهزة اللي حواليك والطريق",
          desc: R`[[arp -a]] بيعرض الأجهزة اللي جهازك اتكلم معاها على نفس الشبكة المحلية مؤخرًا: لكل واحد الـ IP بتاعه والـ MAC (العنوان الثابت لكارت الشبكة). مفيد تعرف IP جهاز تاني في البيت (طابعة أو Raspberry Pi) أو تتأكد إن الراوتر شايفك.

[[route print]] بيعرض جدول الـ routing: لكل وجهة، الباكت بيخرج من أنهي كارت ولأنهي gateway. السطر اللي Network Destination و Netmask فيه [[0.0.0.0]] هو «أي حاجة رايحة للنت»، وعمود Gateway فيه هو الراوتر. و [[route print -4]] يعرض IPv4 بس. المقابل في لينكس [[ip neigh]] و [[ip route]].

الأمرين للعرض آمنين. أما التعديل ([[route add]] و [[route delete]] و [[arp -d]]) فمحتاج أدمن وممكن يقطع النت لو غلط، فمتلمسوش إلا لو عارف بتعمل إيه (غالبًا مع VPN).`,
          example: R`arp -a
route print`,
          try: "اعرف IP الراوتر من route print.",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[arp -a | find /c "dynamic"]] و [[arp -a | find /c "static"]]. أنهي رقم أكبر؟ وأنهي سطور فيهم أجهزة حقيقية؟`, done: R`على جهاز التجربة [[2]] dynamic و [[12]] static. الـ dynamic أجهزة حقيقية اتكلمت معاها (الراوتر مثلًا)، والـ static عناوين ثابتة بيحطها ويندوز نفسه: الـ broadcast ([[192.168.1.255]] و [[255.255.255.255]]) والـ multicast ([[224.x]] و [[239.x]]) بـ MACs زي [[ff-ff-ff-ff-ff-ff]] و [[01-00-5e-...]].`, sol: R`~~~cmd
arp -a | find /c "dynamic"
arp -a | find /c "static"
~~~

~~~text الناتج (جهاز التجربة، والأرقام بتفرق من جهاز لجهاز ومن وقت للتاني)
3
22
~~~

[[static]] أكبر بكتير. اللي [[dynamic]] أجهزة حقيقية الجهاز كلّمها مؤخرًا (الراوتر وأي جهاز تاني على الشبكة)، وبتختفي بعد شوية لو محصلش كلام. اللي [[static]] ويندوز حاططها بنفسه لكل كارت: عناوين الـ broadcast ([[.255]] و [[255.255.255.255]]) بـ MAC [[ff-ff-ff-ff-ff-ff]]، والـ multicast ([[224.0.0.22]] و [[239.255.255.250]]...) بـ MACs بتبدأ بـ [[01-00-5e]]. ودي متكررة لكل كارت (الواي فاي والـ VPN و WSL)، عشان كده عددها كبير. أجهزة حقيقية = [[dynamic]] بس.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** [[route print -4 0.0.0.0]] بيطبع سطر الـ default route بس. اقراه عمود عمود.`, done: R`السطر [[0.0.0.0          0.0.0.0      192.168.1.1      192.168.1.65     50]]: الوجهة والـ netmask أصفار (أي حاجة)، والـ Gateway الراوتر، والـ Interface هو IP كارتك، والـ Metric [[50]]. وتحت [[Persistent Routes:]] و [[None]]: مفيش routes حد ضافها بـ [[-p]].`, sol: R`~~~cmd
route print -4 0.0.0.0
~~~

~~~text الناتج (جزء الـ routes، والعناوين متغيّرة)
Active Routes:
Network Destination        Netmask          Gateway       Interface  Metric
          0.0.0.0          0.0.0.0      192.168.1.1     192.168.1.65     50
          0.0.0.0        128.0.0.0         10.8.0.1         10.8.0.2      6
===========================================================================
Persistent Routes:
  None
~~~

السطر الأول هو الـ default route: الوجهة [[0.0.0.0]] والـ netmask [[0.0.0.0]] = «أي عنوان»، يروح للـ Gateway [[192.168.1.1]] (الراوتر)، من الكارت اللي عنوانه [[192.168.1.65]]، والـ Metric [[50]] (التكلفة).

**السطر التاني مش موجود في الدرس، وموجود عشان الـ VPN:** [[0.0.0.0/128.0.0.0]] = نص العناوين ([[0.x]] لـ [[127.x]])، وعادةً معاه route تاني للنص التاني ([[128.0.0.0/128.0.0.0]]) مش ظاهر هنا لأن الفلتر [[0.0.0.0]] بس. ويندوز بيختار الـ route **الأدق** (الـ netmask الأطول) قبل ما يبص على الـ metric، فـ [[/1]] بيكسب [[/0]] والنت كله بيعدّي من الـ VPN. وده سبب إن الـ VPNs بتعمل كده بدل ما تمسح الـ default. و [[Persistent Routes: None]] = محدش ضاف route بـ [[-p]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[arp -a 203.0.113.77]] (IP مش في شبكتك) و [[route print -9]]، وبعد كل واحد [[echo %errorlevel%]].`, done: R`[[arp]] طبع [[No ARP Entries Found.]] بكود [[0]] (مش error، الجدول بس مفيهوش العنوان ده). و [[route print -9]] طبع صفحة الـ help كاملة ([[Manipulates network routing tables.]]) بكود [[1]].`, sol: R`~~~bat ar3.bat
@echo off
arp -a 203.0.113.77
echo rc=%errorlevel%
route print -9 > rp.txt
echo rc=%errorlevel%
for %%F in (rp.txt) do echo rp.txt=%%~zF
~~~

~~~text الناتج
No ARP Entries Found.
rc=0

Manipulates network routing tables.

ROUTE [-f] [-p] [-4|-6] command [destination]
...
rc=1
rp.txt=0
~~~

[[arp]] بيعتبر «مش في الجدول» نتيجة عادية (كود 0). [[route]] رفض الـ option بكود 1، وصفحة الـ help اتطبعت على الشاشة مع إن الخرج متوجّه للملف، والملف حجمه 0: الـ help بتاع [[route]] بيطلع على الـ stderr، زي [[netstat /?]] في درس netstat. فعشان تدوّر فيه: [[route print -9 2>&1 | findstr ...]].` },
            { lvl: 'تحدي', t: R`**ابني:** [[gw-mac.bat]]: ياخد الـ gateway من [[route print -4 0.0.0.0]] (التالت token في السطر اللي أوله [[0.0.0.0]])، ويعمل [[ping -n 1]] ليه عشان يتأكد إنه في جدول الـ ARP، وبعدين يطبع الـ MAC بتاعه من [[arp -a %gw%]].`, done: R`طبع [[gw=192.168.1.1]] وبعدها [[gateway 192.168.1.1 mac xx-xx-xx-xx-xx-xx]] (بالـ MAC الحقيقي عندك). ولو الجهاز مش متوصل، [[gw]] بيبقى فاضي والسكربت المفروض يقول كده ويخرج بكود [[1]] بدل ما يعمل ping لحاجة فاضية.`, sol: R`~~~bat gw-mac.bat
@echo off
rem gw-mac.bat: the MAC address of the default gateway
setlocal
set "GW="
rem the default route line: 0.0.0.0  0.0.0.0  <gateway> ... (netmask 0.0.0.0 = the real default, not a VPN /1 route)
for /f "tokens=1-3" %%a in ('route print -4 0.0.0.0') do if "%%a %%b"=="0.0.0.0 0.0.0.0" if not defined GW set "GW=%%c"
if not defined GW (echo no default gateway - not connected & exit /b 1)
echo gw=%GW%
ping -n 1 -w 1000 %GW% >nul
for /f "tokens=2" %%m in ('arp -a %GW% ^| findstr /b /c:"  %GW% "') do echo gateway %GW% mac %%m
~~~

~~~text الناتج (الـ MAC متغيّر)
gw=192.168.1.1
gateway 192.168.1.1 mac 3c-84-6a-11-22-33
~~~

- **ليه الشرط على العمودين مش «أول سطر بيبدأ بـ 0.0.0.0» بس:** على جهاز عليه VPN فيه سطر [[0.0.0.0  128.0.0.0  10.8.0.1]] (تمرين 2)، وكان ممكن ياخده gateway غلط. [[if "%%a %%b"=="0.0.0.0 0.0.0.0"]] بياخد الـ default الحقيقي، و [[if not defined GW]] أول واحد بس.
- [[ping]] الأول بيضمن إن الراوتر في جدول الـ ARP. ولو مش متوصل، [[GW]] فاضي والسكربت بيقول كده بكود 1 قبل ما يعمل ping لحاجة فاضية.
- [[findstr /b /c:"  %GW% "]] بالمسافات: عشان [[192.168.1.1]] ميطابقش [[192.168.1.10]].` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[route print -9]] (الـ help اللي طلع): إزاي تطبع الـ routes اللي بتبدأ بـ [[127]] بس؟ و [[-p]] معناها إيه؟ ومين من الأوامر بيقبل الـ pattern؟`, done: R`[[route print 127*]] (الـ help: [[Pattern match is only allowed in PRINT command.]])، و [[-p]] مع [[ADD]] بيخلي الـ route يفضل بعد الـ restart. ومتشغّلتش [[add]] ولا [[delete]]: محتاجين أدمن وبيغيّروا الشبكة.`, sol: R`~~~cmd
route print -9 2>&1 | findstr /c:"Pattern match" /c:" -p "
route print 127*
~~~

~~~text الناتج (route print 127*: جزء IPv4)
  -p           When used with the ADD command, makes a route persistent across
Pattern match is only allowed in PRINT command.
Network Destination        Netmask          Gateway       Interface  Metric
        127.0.0.0        255.0.0.0         On-link         127.0.0.1    331
        127.0.0.1  255.255.255.255         On-link         127.0.0.1    331
  127.255.255.255  255.255.255.255         On-link         127.0.0.1    331
~~~

[[2>&1]] لازمة هنا عشان الـ help على الـ stderr (تمرين 3). [[route print 127*]] طبع routes الـ loopback بس، والـ pattern شغال في [[PRINT]] بس، مش [[DELETE]] ولا [[CHANGE]]. [[On-link]] = مفيش gateway، العنوان على نفس الكارت. و [[-p]] مع [[ADD]] بيكتب الـ route في الـ registry فيفضل بعد الـ restart. و [[add]] و [[delete]] و [[change]] متشغّلوش: محتاجين أدمن وبيغيّروا طريق النت.` },
          ],
          deep: {
            why: "معلومات متقدمة عن الشبكة: جدول ARP لإيجاد أجهزة على نفس الشبكة، وجدول الـ routing.",
            how: R`[[arp -a]] بيعرض جدول ARP لكل كارت: الـ IP والـ MAC والنوع ([[dynamic]] اتعلمه من الشبكة، و [[static]] ثابت زي عناوين الـ broadcast). بيظهر بس الأجهزة اللي جهازك كلمها قريب، مش كل اللي على الشبكة.

[[route print]] بيعرض الكروت ([[Interface List]]) وجدول الـ routing. السطر اللي [[Network Destination]] بتاعه [[0.0.0.0]] هو الـ default route، والـ [[Gateway]] فيه هو الراوتر. و [[route print -4]] بيعرض IPv4 بس.

[[route add]] و [[route delete]] و [[arp -d]] بيعدّلوا ومحتاجين أدمن، وممكن يقطعوا النت لو غلط.`,
            when: "تشخيص مشاكل الـ routing. إيجاد عنوان MAC لجهاز. في بيئات شبكات معقدة.",
            mistakes: "arp cache بياخد وقت يتحدث. لو محتاج تجدّد: [[arp -d *]] بيمسح الكاش (محتاج Admin)."
          },
          teach: R`## الفكرة

جوه شبكة البيت، الأجهزة بتكلم بعض بعنوانين: الـ **IP** (ممكن يتغير) والـ **MAC** (رقم ثابت محفور في كارت الشبكة). [[arp -a]] بيوريك الأجهزة اللي جهازك عرف الـ MAC بتاعها، و [[route print]] بيوريك جهازك بيودّي الباكتات فين. الاتنين للعرض بس، واتجربوا في CMD على ويندوز 11 (الـ MACs اتخبى جزء منها).

---

## ١. [[arp -a]]

ARP اختصار Address Resolution Protocol: الطريقة اللي جهازك بيسأل بيها الشبكة «مين صاحب الـ IP ده؟ قولي الـ MAC بتاعك». والردود بتتحفظ في جدول، و [[-a]] (all) بيعرضه.

~~~text الناتج (جزء)
Interface: 192.168.1.65 --- 0xd
  Internet Address      Physical Address      Type
  192.168.1.1           dc-51-93-xx-xx-xx     dynamic
  192.168.1.3           d8-32-14-xx-xx-xx     dynamic
  192.168.1.4           f4-8c-50-xx-xx-xx     dynamic
  ...
  192.168.1.255         ff-ff-ff-ff-ff-ff     static
  224.0.0.22            01-00-5e-00-00-16     static
  239.255.255.250       01-00-5e-7f-ff-fa     static
~~~

| الجزء | معناه |
|---|---|
| [[Interface: 192.168.1.65]] | الجدول ده بتاع الكارت اللي الـ IP بتاعه كده (الواي فاي). كل كارت ليه جدول لوحده |
| [[Internet Address]] | IP جهاز تاني على الشبكة. [[192.168.1.1]] الراوتر |
| [[Physical Address]] | الـ MAC بتاعه |
| [[dynamic]] | اتعلّم من الشبكة، وبيتمسح لوحده بعد شوية لو الجهاز مبقاش بيتكلم |
| [[static]] | ثابت. دي عناوين خاصة مش أجهزة |

العناوين الـ static دي:

- [[192.168.1.255]] بـ [[ff-ff-ff-ff-ff-ff]]: الـ **broadcast**، يعني «كل الأجهزة على الشبكة مرة واحدة».
- اللي بتبدأ بـ [[224]] لحد [[239]]: **multicast**، رسايل لمجموعة أجهزة (زي البرامج اللي بتدوّر على طابعات أو شاشات في البيت).

على الجهاز ده طلع حوالي ٢٨ جهاز dynamic: موبايلات وتلفزيونات وغيرهم على نفس الواي فاي. ولو بتدوّر على IP جهاز معين (طابعة أو Raspberry Pi)، الـ MAC بيساعدك: أول ٣ أجزاء منه بتدل على الشركة المصنّعة (إلا لو الجهاز بيستخدم MAC عشوائي للخصوصية، وده بيحصل في موبايلات كتير).

---

## ٢. [[route print]]

بيعرض **جدول الـ routing**: لكل وجهة، الباكت يطلع من أنهي كارت ويروح لمين. جربته بـ [[-4]] (IPv4 بس) عشان يبقى أقصر.

### الجزء الأول: الكروت

~~~text الناتج (جزء)
Interface List
 13...84 1b 77 xx xx xx ......Intel(R) Wi-Fi Adapter
  1...........................Software Loopback Interface 1
 53...00 15 5d xx xx xx ......Hyper-V Virtual Ethernet Adapter
~~~

رقم كل كارت، والـ MAC بتاعه، واسمه. [[Loopback]] كارت وهمي بتاع [[127.0.0.1]] (الجهاز بيكلم نفسه).

### الجزء التاني: الجدول

~~~text الناتج (جزء)
Active Routes:
Network Destination        Netmask          Gateway       Interface  Metric
          0.0.0.0          0.0.0.0      192.168.1.1     192.168.1.65     40
        127.0.0.0        255.0.0.0         On-link         127.0.0.1    331
      192.168.1.0    255.255.255.0         On-link      192.168.1.65    296
     172.24.160.0    255.255.240.0         On-link      172.24.160.1   5256
~~~

| العمود | معناه |
|---|---|
| [[Network Destination]] و [[Netmask]] | الوجهة: مجموعة عناوين |
| [[Gateway]] | ابعت لمين. [[On-link]] يعني الجهاز ده على نفس الشبكة، ابعتله على طول |
| [[Interface]] | من أنهي كارت (بالـ IP بتاعه) |
| [[Metric]] | التكلفة. لو فيه طريقين لنفس الوجهة، الأصغر بيكسب |

نقرا السطور:

1. [[0.0.0.0]] و [[0.0.0.0]]: «أي عنوان مش في باقي الجدول»، يعني النت كله. بيروح للراوتر [[192.168.1.1]] من كارت الواي فاي. ده الـ **default gateway**، نفس اللي في [[ipconfig]].
2. [[127.0.0.0]]: الجهاز بيكلم نفسه.
3. [[192.168.1.0]] بـ [[255.255.255.0]]: أي جهاز [[192.168.1.x]] على نفس الواي فاي، فمباشر من غير راوتر.
4. [[172.24.160.0]]: شبكة WSL الافتراضية.

---

## ٣. switches وأوامر التعديل

العرض اتجرّب؛ التعديل كله محتاج أدمن وبيغيّر جدول الشبكة الحقيقي (وممكن يقطع النت أو الـ VPN)، فمن [[arp /?]] و [[route /?]] وصفحات Microsoft Learn، بعناوين وهمية من [[192.0.2.0/24]] (عناوين محجوزة للأمثلة):

| الأمر | بيعمل إيه | مثال / اللي حصل |
|---|---|---|
| [[arp -N]] | اعرض جدول ARP لكارت واحد بس (بعنوانه)، مع [[-a]] | (اتشغّل فعلًا) [[arp -a -N 127.0.0.1]] طبع [[No ARP Entries Found.]] وكود 0: الكارت الوهمي بتاع الجهاز نفسه مفيهوش جيران. على كارت الواي فاي بتكتب عنوانه بدل [[127.0.0.1]] |
| [[arp -s]] | ضيف سطر ثابت (static): العنوان ده = الـ MAC ده | [[arp -s 192.0.2.10 00-11-22-33-44-55]]، أدمن. بيتستخدم لجهاز مبيردش على ARP، أو ضد ARP spoofing على شبكة صغيرة. بيتمسح مع restart |
| [[arp -d]] | امسح سطر (أو [[arp -d *]] الكل) | لما جهاز اتغيّر كارته والجدول لسه فاكر الـ MAC القديم فالاتصال بيفشل: [[arp -d 192.0.2.10]] والجدول يتعلّم من جديد |
| [[route add]] | ضيف طريق: الشبكة دي روحلها من الـ gateway ده | [[route add 192.0.2.0 mask 255.255.255.0 192.0.2.1 metric 5]]. أشهر استخدام: شبكة الشغل تمشي من الـ VPN والباقي من النت العادي |
| [[route /p]] | مع [[add]]: خلّي الطريق **دايم** (بيعيش بعد restart) | [[route -p add 192.0.2.0 mask 255.255.255.0 192.0.2.1]]، وبيظهر تحت [[Persistent Routes:]] في [[route print]]. من غير [[-p]] بيروح مع أول restart، وده أأمن وانت بتجرّب |
| [[route change]] | عدّل طريق موجود (الـ gateway أو الـ metric) | [[route change 192.0.2.0 mask 255.255.255.0 192.0.2.254]] |
| [[route delete]] | امسح طريق | [[route delete 192.0.2.0]]. وخطر: [[route delete 0.0.0.0]] بيمسح الطريق الافتراضي والنت كله يقف لحد restart أو [[ipconfig /renew]] |

وأي واحد فيهم من نافذة عادية بيرفض ([[The requested operation requires elevation.]] حسب الوثائق)، فمش هيبوّظ حاجة بالغلط.

---

## الخلاصة

| عايز | اكتب | بص على |
|---|---|---|
| الأجهزة اللي على شبكتك | [[arp -a]] | سطور [[dynamic]] |
| IP الراوتر | [[route print -4]] | Gateway في سطر [[0.0.0.0]] |
| IPv4 بس | [[route print -4]] | |

أوامر التعديل ([[route add]] و [[route delete]] و [[arp -d]]) محتاجة أدمن وبتغيّر الشبكة، فمااتجربتش هنا. المقابل في لينكس [[ip neigh]] و [[ip route]].`,
          lines: [
            R`بيعرض جدول ARP: لكل كارت، الـ IP والـ MAC بتوع الأجهزة اللي جهازك كلمها قريب على الشبكة المحلية، والنوع ([[dynamic]] اتعلمه من الشبكة). الجهاز اللي عمرك ما كلمته مش هيظهر، فده مش لستة بكل اللي على الشبكة.`,
            R`بيعرض الكروت وجدول الـ routing: لكل شبكة، الطلب يخرج من أنهي كارت وعلى أنهي راوتر. السطر اللي [[Network Destination]] بتاعه [[0.0.0.0]] هو الطريق الافتراضي لأي عنوان بره، والـ [[Gateway]] فيه هو الراوتر بتاعك.`,
          ],
          sol: R`في [[route print]] روح لقسم [[IPv4 Route Table]] تحت [[Active Routes:]]، ودوّر على السطر اللي Network Destination و Netmask فيه [[0.0.0.0]] و [[0.0.0.0]]. عمود [[Gateway]] في السطر ده هو IP الراوتر، زي [[192.168.1.1]]، وعمود Interface هو الـ IP بتاعك.

لو فيه أكتر من سطر 0.0.0.0 (مثلًا واي فاي وكابل أو VPN)، اللي Metric بتاعه أصغر هو اللي بيتستخدم. ولو عايز تختصر [[route print -4]] يعرض IPv4 بس. والـ IP ده نفسه اللي هتلاقيه في [[Default Gateway]] بتاع ipconfig. (أوامر التعديل [[route add]] و [[route delete]] و [[arp -d]] مجربتهاش هنا لأنها بتغيّر الشبكة؛ اللي مكتوب عنها من توثيق Microsoft Learn.)`
        },
        {
          cmd: "pathping",
          ref: [{ t: "Microsoft Learn: pathping", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/pathping" }],
          title: "traceroute مع نسبة الخسارة",
          desc: R`[[pathping]] بيجمع tracert و ping: الأول بيرسم الطريق للسيرفر راوتر راوتر، وبعدين بيبعت باكتات كتير لكل راوتر لمدة دقايق، وفي الآخر يطلع جدول فيه نسبة الضياع (packet loss) عند كل واحد. ده المقابل لـ [[mtr]] في لينكس.

استخدمه لما النت «بيقطّع» أو المكالمات بتتقطع، مش لما مفيش نت خالص. اقرا عمود [[This Node/Link]]: الخسارة الحقيقية هي اللي بتبدأ عند راوتر وتفضل في كل اللي بعده. راوتر في النص عليه 100% واللي بعده 0% ده بس بيتجاهل الاختبار.

بياخد وقت (حوالي ٢٥ ثانية لكل hop، يعني دقايق). [[-n]] بيمنعه يحوّل الـ IPs لأسامي فبيبقى أسرع، و [[-q 50]] يقلل عدد الباكتات لكل راوتر.`,
          example: "pathping google.com",
          try: "شغّله على دومين بعيد وسيبه يخلص (بياخد دقايق)، وشوف نسبة الخسارة عند كل راوتر في العمود الأخير.",
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** [[pathping]] من غير options بيبعت [[100]] باكت لكل hop وبين كل باكت [[250]] ميلي ثانية. لو الطريق ٩ hops، المرحلة التانية هتاخد قد إيه؟ وبعدين احسب [[pathping -n -q 4 -p 100 -h 2 127.0.0.1]] وشغّله.`, done: R`١٠٠ × ٠.٢٥ = ٢٥ ثانية لكل hop، يعني حوالي ٢٢٥ ثانية لـ ٩ (يقرب من ٤ دقايق). والأمر الصغير طبع [[Computing statistics for 0 seconds...]] (٤ × ٠.١ = ٠.٤ ثانية للـ hop) وخلص كله في أقل من ثانية، وفي الآخر [[Trace complete.]].`, sol: R`~~~cmd
pathping -n -q 4 -p 100 -h 2 127.0.0.1
~~~

~~~text الناتج (خلص في نص ثانية)
Tracing route to 127.0.0.1 over a maximum of 2 hops

  0  127.0.0.1
  1  127.0.0.1

Computing statistics for 0 seconds...
            Source to Here   This Node/Link
Hop  RTT    Lost/Sent = Pct  Lost/Sent = Pct  Address
  0                                           127.0.0.1
                                0/   4 =  0%   |
  1    0ms     0/   4 =  0%     0/   4 =  0%  127.0.0.1

Trace complete.
~~~

الحسبة: الافتراضي ١٠٠ باكت × ٠.٢٥ ثانية = ٢٥ ثانية لكل hop، و ٩ hops = ٢٢٥ ثانية (حوالي ٤ دقايق)، وده سبب إن [[pathping]] بيبان «معلّق». هنا ٤ × ٠.١ = ٠.٤ ثانية للـ hop، و [[Computing statistics for 0 seconds]] لأنه بيقرّب لتحت. [[-n]] من غير أسامي، و [[-h 2]] أقصى hops، و [[-q]] عدد الباكتات، و [[-p]] الوقت بينهم بالمللي ثانية. وقست الوقت الكلي بـ [[Measure-Command]]: 0.53 ثانية.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[pathping -q 0 127.0.0.1]] وبعدها [[echo %errorlevel%]].`, done: R`طبع [[Bad value for option -q.]]، والكود اتغيّر بين نسخ ويندوز: في تشغيل الدرس الأول (نوفمبر ٢٠٢٦) كان [[0]]، وعلى Build 26300 بقى [[1]]. يعني متبنيش على كود الخروج بتاع أداة شبكة قديمة من غير ما تجرّبه على نسختك، والأضمن تقرا الناتج ([[findstr /c:"Bad value"]]).`, sol: R`~~~bat pp2.bat
@echo off
pathping -q 0 127.0.0.1
echo rc=%errorlevel%
~~~

~~~text الناتج (Build 26300)
Bad value for option -q.
rc=1
~~~

في تشغيل الدرس الأول كان [[rc=0]] للخطأ نفسه، والنهارده [[1]]. يعني كود الخروج بتاع أدوات الشبكة القديمة ممكن يتغيّر بين نسخ ويندوز. سكربت يعتمد عليه يتجرّب على النسخة اللي هيشتغل عليها، والأضمن يقرا الناتج: [[pathping ... | findstr /c:"Bad value" >nul && echo bad options]].` },
            { lvl: 'تحدي', t: R`**اشرحها:** جدول pathping فيه hop 3 عمود [[This Node/Link]] بتاعه [[100/ 100 =100%]]، و hop 4 و 5 [[0/ 100 =  0%]]، و hop 6 و 7 و 8 كلهم [[12/ 100 = 12%]]. اكتب ٣ سطور: فين المشكلة الحقيقية؟ وتقول إيه لشركة النت؟`, done: R`كتبت إن hop 3 بيتجاهل باكتات الاختبار بس (لأن اللي بعده 0%)، والمشكلة الحقيقية بتبدأ عند hop 6 لأن الخسارة بدأت هناك وفضلت في كل اللي بعده، وتبعتلهم رقم hop 6 والـ IP والنسبة والوقت اللي جرّبت فيه.`, sol: R`~~~text الرد
1) hop 3 مش هو المشكلة: هو بيرمي باكتات الاختبار اللي موجّهة له هو (راوترات كتير بتدّي ICMP أولوية واطية)، والدليل إن hop 4 و 5 اللي بعده 0%. لو كان فعلًا بيرمي الشغل، كل اللي بعده كان هيبان فيه خسارة.
2) المشكلة الحقيقية بتبدأ عند hop 6: الخسارة ظهرت هناك (12%) وفضلت بنفس النسبة في كل اللي بعده (7 و 8). خسارة بتكمّل لآخر الطريق = اللينك بين 5 و 6 أو hop 6 نفسه.
3) لشركة النت: رقم hop 6 والـ IP بتاعه من الجدول، ونسبة الخسارة 12% من 100، والوقت اللي جرّبت فيه، وإنها مكمّلة لآخر الطريق، والـ pathping كامل في ملف (pathping -n > path.txt).
~~~

القاعدة: الخسارة اللي بتهم هي اللي **بتكمّل** لحد الوجهة. الخسارة في hop لوحده والـ hops اللي بعده سليمة معناها إن الـ hop ده بيتجاهل الاختبار بس.` },
          ],
          deep: {
            why: "بيجمع ping وtracert في أمر واحد: بيعرض الطريق وبيحسب نسبة الـ packet loss في كل hop.",
            how: R`[[pathping google.com]] أولًا بيبني الـ map (زي tracert)، وبعدين بيبعت packets لكل hop ويحسب الـ loss. ده بياخد وقت (حوالي دقيقتين افتراضيًا).

[[/n]] بيتجنب الـ DNS resolution ويسرّع. [[/q 10]] بيقلل عدد الـ queries.

الناتج بيوريك [[Lost/Sent]] لكل hop. لو hop معين فيه loss عالي ومش الـ hops بعده، هو المشكلة.`,
            when: "الاتصال بيقطع ومش عارف فين. مشاكل VoIP أو جودة الاتصال.",
            mistakes: R`تشغّله وانت مستعجل (بياخد دقايق)، فلتشخيص سريع tracert. أو تقلق من راوتر في النص عليه 100% واللي بعده سليم: ده بيتجاهل الاختبار بس. أو تقرا عمود [[Source to Here]] على إنه خسارة الراوتر نفسه، والصح [[This Node/Link]].`
          },
          teach: R`## الفكرة

[[pathping]] بيعمل حاجتين ورا بعض: يرسم الطريق للسيرفر زي [[tracert]]، وبعدين يبعت باكتات كتير لكل راوتر في الطريق ويحسب كام واحدة ضاعت عند كل واحد. اتجرب في CMD على ويندوز 11 بـ [[-q 20]] (هنشرحها تحت) عشان يخلص أسرع:

~~~cmd
pathping -q 20 google.com
~~~

---

## ١. المرحلة الأولى: الطريق

~~~text الناتج
Tracing route to google.com [142.251.209.206]
over a maximum of 30 hops:
  0  LAB-PC [192.168.1.65]
  1  192.168.1.1 [192.168.1.1]
  2  198.51.100.1
  3  10.35.33.145 [10.35.33.145]
  4  10.35.33.146 [10.35.33.146]
  5  10.45.28.77 [10.45.28.77]
  6  81.52.188.108
  7  193.251.152.113
  8     *        *        *
Computing statistics for 35 seconds...
~~~

- hop [[0]] جهازك نفسه، و [[1]] الراوتر بتاعك، وهكذا.
- hop [[8]] مردّش خالص، فـ pathping وقف الطريق عنده.
- [[Computing statistics for 35 seconds]]: المرحلة التانية بدأت، وهو حاسب هياخد قد إيه.

### ليه 35 ثانية؟

pathping بيبعت لكل hop عدد باكتات (الافتراضي **100**)، وبين كل باكت والتانية ربع ثانية (250ms). فـ 100 باكت = 25 ثانية لكل hop، ومع ٧ hops تبقى حوالي 3 دقايق. [[-q 20]] (q من queries) خلّاها 20 باكت بس: 20 × ربع ثانية = 5 ثواني لكل hop، × ٧ = 35 ثانية.

---

## ٢. المرحلة التانية: الجدول

~~~text الناتج
            Source to Here   This Node/Link
Hop  RTT    Lost/Sent = Pct  Lost/Sent = Pct  Address
  0                                           LAB-PC [192.168.1.65]
                                0/  20 =  0%   |
  1   27ms     0/  20 =  0%     0/  20 =  0%  192.168.1.1 [192.168.1.1]
                                0/  20 =  0%   |
  2   71ms     0/  20 =  0%     0/  20 =  0%  198.51.100.1
                                0/  20 =  0%   |
  3  ---      20/  20 =100%    20/  20 =100%  10.35.33.145 [10.35.33.145]
                                0/  20 =  0%   |
  4  ---      20/  20 =100%    20/  20 =100%  10.35.33.146 [10.35.33.146]
                                0/  20 =  0%   |
  5  ---      20/  20 =100%    20/  20 =100%  10.45.28.77 [10.45.28.77]
                                0/  20 =  0%   |
  6   41ms     0/  20 =  0%     0/  20 =  0%  81.52.188.108
                                0/  20 =  0%   |
  7  115ms     0/  20 =  0%     0/  20 =  0%  193.251.152.113
~~~

### الأعمدة

| العمود | معناه |
|---|---|
| [[Hop]] | ترتيب الراوتر |
| [[RTT]] | Round Trip Time: متوسط وقت الذهاب والعودة. [[---]] يعني مفيش رد يتحسب |
| [[Source to Here]] | من جهازك لحد هنا: ضاع كام من كام ([[Lost/Sent]]) والنسبة |
| [[This Node/Link]] | الضياع **عند الراوتر ده بالذات**، وده العمود اللي تبص عليه |
| السطور اللي فيها [[|]] بس | الوصلة (link) بين الراوتر ده واللي بعده |

### نقرا النتيجة دي

hops [[3]] و [[4]] و [[5]] عليهم **100%**، وده يخض. بس بص على hop [[6]] و [[7]]: [[0%]]. يعني الباكتات **عدّت** من 3 و 4 و 5 ووصلت بعدهم سليمة. الراوترات دي بس مش بترد على باكتات الاختبار نفسها (كتير منها متظبط كده عن قصد)، وبتعدّي الترافيك العادي.

القاعدة:

| الشكل | معناه |
|---|---|
| خسارة عند hop وكل اللي بعده [[0%]] | الراوتر ده بيتجاهل الاختبار بس، مفيش مشكلة |
| خسارة بتبدأ عند hop **وتفضل** في كل اللي بعده | هنا المشكلة الحقيقية |
| خسارة عند hop [[1]] نفسه | المشكلة عندك: الواي فاي أو الكابل أو الراوتر |

في التجربة دي: hop 1 و 2 و 6 و 7 بـ [[0%]]، يعني الاتصال سليم.

### [[pathping -p]] وصحابه: خلّيه أسرع

pathping بيبعت 100 ping لكل hop ويستنى ربع ثانية بينهم، فبياخد دقايق. على الجهاز نفسه (اتشغّل فعلًا):

~~~text pathping -n -h 1 -q 2 -p 100 127.0.0.1
Tracing route to 127.0.0.1 over a maximum of 1 hops

  0  127.0.0.1
  1  127.0.0.1

Computing statistics for 0 seconds...
            Source to Here   This Node/Link
Hop  RTT    Lost/Sent = Pct  Lost/Sent = Pct  Address
  0                                           127.0.0.1
                                0/   2 =  0%   |
  1    0ms     0/   2 =  0%     0/   2 =  0%  127.0.0.1

Trace complete.
~~~

| الـ switch | معناه |
|---|---|
| [[pathping -p]] | كام millisecond بين كل ping والتاني (الافتراضي 250). [[-p 100]] أسرع، بس راوترات بتحدّ عدد الردود فممكن تبان «خسارة» مش حقيقية |
| [[pathping -q]] | كام ping لكل hop (الافتراضي 100). [[-q 2]] للتجربة بس، لأن 2 مش كفاية تحسب نسبة خسارة |
| [[pathping -h]] | أقصى عدد hops |
| [[pathping -n]] | من غير أسامي، زي [[tracert -d]] |

---

## الخلاصة

| الإضافة | معناها |
|---|---|
| [[-q 20]] | 20 باكت لكل hop بدل 100 (أسرع، وأقل دقة) |
| [[-n]] | متحوّلش الـ IPs لأسامي (أسرع) |
| [[-h 10]] | أقصى عدد hops (الافتراضي 30) |

استخدمه لما النت «بيقطّع» أو المكالمات بتتقطع، مش لما مفيش نت خالص (ساعتها [[ping]] و [[tracert]] أسرع). المقابل في لينكس [[mtr]].`,
          lines: [
            R`بيعمل زي [[tracert]] الأول ويطبع الراوترات اللي في السكة، وبعدين يبعت لكل واحد فيهم 100 طلب (حوالي 25 ثانية لكل hop) ويطلع نسبة الضياع عند كل واحد. لو الضياع بيبدأ عند راوتر ويكمّل في كل اللي بعده، المشكلة من عنده.`,
          ],
          sol: R`[[pathping google.com]] بيطبع الأول قايمة الـ hops زي tracert، وبعدين [[Computing statistics for 250 seconds...]] (الوقت حسب عدد الـ hops)، وفي الآخر جدول فيه Hop و RTT و [[Source to Here]] و [[This Node/Link]] و Address. العمود [[This Node/Link Lost/Sent = Pct]] هو نسبة الخسارة عند الراوتر ده بالذات.

لو لقيت راوتر في النص عليه [[100%]] أو نسبة عالية بس اللي بعده [[0%]]، ده مش مشكلة: الراوتر ده بيتجاهل الـ ping بتاع الاختبار بس وبيعدّي الترافيك عادي. الخسارة الحقيقية هي اللي بتبدأ عند hop وتفضل في كل اللي بعده. وأول hop (الراوتر بتاعك) لو عليه خسارة، المشكلة في الواي فاي أو الكابل عندك.`
        },
        {
          cmd: "netsh",
          ref: [{ t: "Microsoft Learn: netsh", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh" }],
          title: "إعدادات الشبكة",
          desc: R`[[netsh]] أداة كبيرة لإعدادات الشبكة من سطر الأوامر، مقسومة لأقسام (contexts): [[interface]] للكروت والـ IP، و [[wlan]] للواي فاي، و [[advfirewall]] للفايروول. كل أمر بيبدأ باسم القسم وبعده [[show]] للعرض أو [[set]] للتغيير.

[[netsh interface ip show config]] إعدادات IP لكل كارت. و [[netsh wlan show profiles]] شبكات الواي فاي اللي الجهاز حافظها. و [[netsh wlan show profile name="MyWiFi" key=clear]] تفاصيل شبكة واحدة: الاسم بين علامات تنصيص لو فيه مسافات، و [[key=clear]] بيعرض الباسورد نفسه تحت سطر [[Key Content]] بدل ما يخبيه.

ده بيشتغل بس على شبكات الجهاز ده اتوصل بيها قبل كده، وعرض الباسورد ممكن يحتاج CMD كأدمن. وأوامر [[set]] (زي تغيير IP أو قفل الفايروول) محتاجة أدمن وممكن تقطع الاتصال، فاقراها كويس قبل ما تنفّذ.`,
          example: R`netsh interface ip show config
netsh wlan show profiles
netsh wlan show profile name="MyWiFi" key=clear`,
          try: "اعرف باسورد الواي فاي بتاعك من جهاز متوصل بيه.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[netsh nosuchcontext]] و [[netsh wlan show profile name="NoSuchWifi-Lab"]]، وبعد كل واحد [[echo %errorlevel%]].`, done: R`[[The following command was not found: nosuchcontext.]] بكود [[1]]، و [[Profile "NoSuchWifi-Lab" is not found on the system.]] بكود [[1]]. هنا (عكس nslookup و pathping) كود الخروج بيقول الحقيقة، فينفع [[||]] في سكربت.`, sol: R`~~~bat ns1.bat
@echo off
netsh nosuchcontext
echo rc=%errorlevel%
netsh wlan show profile name="NoSuchWifi-Lab"
echo rc=%errorlevel%
~~~

~~~text الناتج
The following command was not found: nosuchcontext.
rc=1
Profile "NoSuchWifi-Lab" is not found on the system.
rc=1
~~~

[[netsh]] بيرجّع 1 لأي فشل، فـ [[netsh wlan show profile name="X" >nul 2>&1 || echo not saved]] بيشتغل صح. ده عكس [[nslookup]] (دايمًا 0) و [[pathping]] (اتغيّر بين النسخ).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** عايز تعدّ الكروت المتوصلة: [[netsh interface ipv4 show interfaces | find /c "connected"]]. قارنه بـ [[find /c "disconnected"]]. الرقم الأول صح؟`, done: R`على جهاز التجربة الأول [[9]] والتاني [[6]]: كلمة [[disconnected]] جواها [[connected]]، فالأول عدّ الكل. التصليح [[find /c " connected"]] (بمسافة قبلها) طلّع [[3]]، وده الصح (٩ - ٦).`, sol: R`~~~cmd
netsh interface ipv4 show interfaces | find /c "connected"
netsh interface ipv4 show interfaces | find /c "disconnected"
netsh interface ipv4 show interfaces | find /c " connected"
~~~

~~~text الناتج (جهاز التجربة، والأرقام بتفرق من جهاز لجهاز ومن وقت للتاني)
9
4
5
~~~

[[find]] بيدوّر على النص في أي مكان في السطر، و [[disconnected]] جواها [[connected]]. فالأول عدّ الـ ٩ كروت كلهم. المسافة قبل الكلمة بتشيل [[disconnected]]، لأن قبل [[connected]] جواها حرف [[s]] مش مسافة: ٥ = ٩ - ٤. (في تشغيل الدرس كانوا ٩ و ٦ و ٣ لأن كروت تانية كانت شغالة.) نفس فكرة المسافة في [[":3000 "]] في درس netstat.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** [[netsh interface ipv4 show /?]] بيطبع كل أوامر [[show]] في القسم ده. لاقي الأمر اللي بيعرض البورتات اللي ويندوز حاجزها (ودي سبب مشهور لـ «port in use» ومفيش حد سامع)، وشغّله لـ TCP.`, done: R`[[netsh interface ipv4 show excludedportrange protocol=tcp]] طبع جدول [[Start Port]] و [[End Port]] (على جهاز التجربة ٧ نطاقات زي [[50000       50059     *]])، وعرفت إن أي سيرفر بيحاول يفتح بورت جوه النطاقات دي هيفشل حتى لو [[netstat]] مبيوريش حد عليه. و [[show dynamicportrange protocol=tcp]] قال [[Start Port      : 49152]] و [[Number of Ports : 16384]].`, sol: R`~~~cmd
netsh interface ipv4 show /? | findstr /i "excluded dynamic"
netsh interface ipv4 show excludedportrange protocol=tcp
netsh interface ipv4 show dynamicportrange protocol=tcp
~~~

~~~text الناتج (جهاز التجربة، مختصر)
show dynamicportrange - Shows dynamic port range configuration parameters.
show excludedportrange - Shows all excluded port ranges.

Protocol tcp Port Exclusion Ranges

Start Port    End Port
----------    --------
     13508       13508
     27339       27339
     49264       49363
     ...
     50000       50059     *
     ...
     65432       65531

* - Administered port exclusions.

Protocol tcp Dynamic Port Range
---------------------------------
Start Port      : 49152
Number of Ports : 16384
~~~

١١ نطاق محجوز على جهاز التجربة. أي سيرفر يحاول يفتح بورت جواهم (زي [[49300]]) هيفشل بـ «access denied» أو «address in use» مع إن [[netstat -ano]] مبيوريش حد عليه. الحجز بيعمله Hyper-V و WSL و Docker لنفسهم وقت التشغيل، وعشان كده النطاقات بتتغيّر بعد الـ restart. و [[*]] = نطاق أدمن حجزه بإيده. النطاق الديناميكي ([[49152]] لـ [[65535]]) هو اللي ويندوز بياخد منه بورتات الاتصالات الطالعة، فاختار بورتات السيرفرات بتاعتك تحت [[49152]].` },
            { lvl: 'تحدي', t: R`**ابني:** [[wifi-list.bat]] بيطبع أسامي شبكات الواي فاي المحفوظة بس (من غير [[All User Profile     :]] اللي قبلها) من [[netsh wlan show profiles]]، بـ [[for /f "tokens=1,* delims=:"]]، ويشيل المسافة اللي في الأول، وفي الآخر العدد.`, done: R`كل سطر فيه اسم شبكة لوحده، والعدد اللي في الآخر = [[netsh wlan show profiles | find /c "All User Profile"]] (على جهاز التجربة [[24]]). واسم فيه مسافة أو [[:]] بيطلع كامل، لأن [[*]] في tokens بتاخد باقي السطر.`, sol: R`~~~bat wifi-list.bat
@echo off
rem wifi-list.bat: the names of the saved Wi-Fi networks, one per line, then the count
setlocal
set /a N=0
for /f "tokens=1,* delims=:" %%a in ('netsh wlan show profiles ^| findstr /c:"All User Profile"') do (
  for /f "tokens=*" %%n in ("%%b") do echo %%n
  set /a N+=1
)
echo %N% saved networks
~~~

على جهاز التجربة طبع اسم شبكة في كل سطر وفي الآخر [[24 saved networks]]، وده نفس رقم [[netsh wlan show profiles | find /c "All User Profile"]]. (مش هكتب الأسامي: دي أسماء شبكات حقيقية.)

- [[tokens=1,* delims=:]]: الجزء الأول [[    All User Profile     ]]، والنجمة كل اللي بعد أول [[:]]، فاسم فيه [[:]] بيطلع كامل.
- [[for /f "tokens=*" %%n in ("%%b")]] بيشيل المسافة اللي في الأول ويسيب المسافات اللي جوه الاسم. [[for /f %%n]] من غير [[tokens=*]] كان هياخد أول كلمة بس من اسم زي [[Home Net 5G]].
- [[set /a N+=1]] جوه البلوك بيشتغل من غير delayed expansion، لأن [[set /a]] بيقرا المتغير بنفسه وقت التنفيذ، والطباعة بعد البلوك.` },
          ],
          deep: {
            why: "أداة قوية لإدارة الشبكة في ويندوز. بتستخدمها لإيجاد الـ Wi-Fi passwords وإعداد الشبكة.",
            how: R`netsh بيتقسم سياقات: [[interface]] للكروت والـ IP، و [[wlan]] للواي فاي، و [[advfirewall]] للفايروول، و [[winsock]] للـ sockets. وفي كل سياق أفعال: [[show]] للعرض، و [[set]] و [[add]] و [[delete]] للتغيير (ودول محتاجين أدمن).

[[netsh wlan show profiles]] الشبكات المحفوظة، و [[netsh wlan show profile name="NetworkName" key=clear]] تفاصيل شبكة وباسوردها تحت [[Key Content]].

[[netsh interface ip show config]] إعدادات IP لكل كارت.

ولو مش فاكر الأوامر: [[netsh wlan ?]] بيطبع الأوامر المتاحة في السياق ده، وده أسرع من البحث.`,
            when: "نسيت باسورد Wi-Fi محفوظ. إعداد شبكة من الـ command line.",
            mistakes: "netsh firewall (القديم) مش بيشتغل على ويندوز الحديث. استخدم netsh advfirewall."
          },
          teach: R`## الفكرة

[[netsh]] (من network shell) أداة واحدة كبيرة لإعدادات الشبكة، مقسومة أقسام اسمها **contexts**، وكل أمر بيتكتب كأنه جملة: القسم، وبعدين القسم اللي جواه، وبعدين الفعل. الأوامر في المثال كلها [[show]] (عرض بس)، واتجربت في CMD على ويندوز 11.

مثلًا [[netsh interface ip show config]]: [[interface ip]] القسم، و [[show]] الفعل، و [[config]] إيه اللي يتعرض.

| القسم | بيتحكم في |
|---|---|
| [[interface ip]] | كروت الشبكة وإعدادات الـ IP |
| [[wlan]] | الواي فاي |
| [[advfirewall]] | الفايروول |

والفعل [[show]] للعرض، و [[set]] و [[add]] و [[delete]] للتغيير (ودول محتاجين أدمن).

---

## ١. [[netsh interface ip show config]]

بيعرض إعدادات كل الكروت. جربته على كارت الواي فاي بس بـ [[name="Wi-Fi"]]:

~~~text الناتج
Configuration for interface "Wi-Fi"
    DHCP enabled:                         Yes
    IP Address:                           192.168.1.65
    Subnet Prefix:                        192.168.1.0/24 (mask 255.255.255.0)
    Default Gateway:                      192.168.1.1
    Gateway Metric:                       0
    InterfaceMetric:                      40
    DNS servers configured through DHCP:  8.8.8.8
                                          8.8.4.4
                                          192.168.1.1
    Register with which suffix:           Primary only
    WINS servers configured through DHCP: None
~~~

نفس معلومات [[ipconfig /all]] تقريبًا، بشكل أوضح:

- [[DHCP enabled: Yes]]: الـ IP جاي من الراوتر أوتوماتيك.
- [[192.168.1.0/24]]: الشبكة. [[/24]] يعني أول 24 bit (أول ٣ أرقام) ثابتين، وهي نفس [[255.255.255.0]].
- [[DNS servers configured through DHCP]]: الـ DNS اللي الراوتر اداهولك.

---

## ٢. [[netsh wlan show profiles]]

كل شبكة واي فاي جهازك اتوصل بيها قبل كده وحفظها اسمها **profile**:

~~~text الناتج (الأسامي متخبية)
Profiles on interface Wi-Fi:

Group policy profiles (read only)
---------------------------------
    <None>

User profiles
-------------
    All User Profile     : <اسم شبكة>
    All User Profile     : <اسم شبكة>
    ...
~~~

- [[Group policy profiles]]: شبكات بتفرضها الشركة على أجهزة الشغل. هنا [[<None>]].
- [[User profiles]]: الشبكات اللي انت اتوصلت بيها. على الجهاز ده طلع ٢٤ شبكة، كل واحدة بعد [[All User Profile :]].

---

## ٣. [[netsh wlan show profile name="MyWiFi" key=clear]]

| الحتة | معناها |
|---|---|
| [[show profile]] | تفاصيل شبكة واحدة (من غير s) |
| [[name="MyWiFi"]] | اسمها بالظبط زي ما طلع في الخطوة اللي فاتت، بين علامات تنصيص لو فيه مسافات |
| [[key=clear]] | اعرض الباسورد نفسه بدل ما تخبيه |

الباسورد بيطلع تحت جزء [[Security settings]] في سطر [[Key Content]]. ده من توثيق netsh على Microsoft Learn: مشغلتهوش على شبكة حقيقية عشان بيطبع باسورد. اللي اتجرب هو اسم غلط:

~~~text الناتج
Profile "NoSuchNet123" is not found on the system.
~~~

يعني لازم الاسم يطابق بالظبط، حتى الحروف الكابيتال والمسافات. ولو سطر [[Key Content]] مظهرش، افتح CMD كأدمن.

---

## ٤. أجزاء netsh تانية: اقرا بس

netsh فيه أجزاء ([[contexts]]) كتير غير [[interface]] و [[wlan]]. دول اتجرّبوا من نافذة عادية بأوامر [[show]] بس (مبيغيّروش حاجة)، والباقي من الوثائق:

| الأمر | بيعمل إيه | جربته |
|---|---|---|
| [[netsh dnsclient show state]] | إعدادات عميل الـ DNS المتقدمة (DNSSEC و DirectAccess) | (اتشغّل فعلًا) [[Name Resolution Policy Table Options]] وتحته [[Direct Access Settings                : Not Configured]] و [[DNSSEC Settings                       : Not Configured]]: جهاز بيتي عادي. و [[netsh dnsclient]] بيقدر كمان يظبط DNS لكارت ([[set dnsservers]])، وده من الوثائق وأدمن (درس netsh interface ip set address) |
| [[netsh winhttp show proxy]] | الـ proxy اللي خدمات ويندوز بتستخدمه (Windows Update و BITS)، وده **غير** proxy المتصفح | (اتشغّل فعلًا) [[Current WinHTTP proxy settings:]] و [[Direct access (no proxy server).]]. لو Windows Update مش بينزّل في شركة فيها proxy، ده أول حاجة تتشاف. التظبيط [[netsh winhttp set proxy proxy.lab:3128]] و [[reset proxy]] أدمن (من الوثائق) |
| [[netsh http show urlacl]] | الـ URLs اللي محجوزة لبرامج تسمع عليها من غير أدمن (HTTP.sys) | (اتشغّل فعلًا) [[URL Reservations:]] وتحته 13 سطر [[Reserved URL            : http://*:5357/]] وغيره. لو برنامج .NET بيقول [[Access is denied]] وهو بيفتح بورت، الحل [[netsh http add urlacl]] (أدمن، من الوثائق) |
| [[netsh trace show scenarios]] | تسجيل باكتات الشبكة ولوجاتها من غير Wireshark: لستة السيناريوهات الجاهزة | (اتشغّل فعلًا) [[Available scenarios (18):]] منها [[AddressAcquisition       : Troubleshoot address acquisition related issues]]. التسجيل نفسه [[netsh trace start capture=yes tracefile=C:\lab\net.etl]] ثم [[netsh trace stop]] محتاج أدمن (من الوثائق)، والملف بيتفتح في أدوات تحليل |
| [[netsh dump]] | اطبع إعدادات netsh كلها كسكربت تقدر ترجّعه بـ [[netsh -f]] | (اتشغّل فعلًا) [[netsh dump > dump.txt]] طلّع 300 سطر: لكل جزء [[pushd interface ipv4]] وتحته الأوامر وبعدين [[popd]]. فيه إعدادات الجهاز (عناوين وأسامي كروت)، فمتنشرهوش؛ هنا اتكتب شكله بس |

---

## الخلاصة

| عايز | اكتب |
|---|---|
| إعدادات IP لكل الكروت | [[netsh interface ip show config]] |
| كارت واحد | [[netsh interface ip show config name="Wi-Fi"]] |
| الشبكات المحفوظة | [[netsh wlan show profiles]] |
| باسورد شبكة محفوظة | [[netsh wlan show profile name="..." key=clear]] |

أي أمر فيه [[set]] (تغيير IP، قفل الفايروول) بيغيّر الجهاز فعلًا وممكن يقطع النت، وليه دروس لوحده في «تحكّم في الشبكة».`,
          lines: [
            R`[[interface ip]] هو جزء الـ IPv4 في netsh، و [[show config]] بيعرض لكل كارت: الـ IP والـ mask والـ gateway والـ DNS، وهل جايين من DHCP ولا متكتبين بإيدك. للعرض بس، فآمن تشغّله في أي وقت.`,
            R`[[wlan]] جزء الواي فاي، و [[show profiles]] بيطبع أسامي كل الشبكات اللي الجهاز اتوصل بيها قبل كده وحفظها، تحت [[All User Profile]]. الاسم ده بالظبط هو اللي هتكتبه في السطر اللي بعده.`,
            R`تفاصيل شبكة واحدة: [[name=]] لازم يطابق الاسم بالظبط (حروف كابيتال ومسافات)، والتنصيص عشان المسافات. و [[key=clear]] بيطبع الباسورد نفسه تحت [[Key Content]]، وممكن يحتاج CMD كأدمن. متشغّلوش وحد بيبص على شاشتك.`,
          ],
          sol: R`[[netsh wlan show profiles]] الأول عشان تعرف الاسم بالظبط (بيظهر بعد [[All User Profile :]]). بعدين [[netsh wlan show profile name="اسم الشبكة" key=clear]]، ودوّر تحت [[Security settings]] على سطر [[Key Content : ...]]، ده الباسورد.

لو سطر Key Content مش ظاهر، افتح CMD كأدمن. ولو [[Profile "..." is not found on the system.]] يبقى الاسم مش مطابق (مسافة أو حرف كابيتال)، انسخه من ناتج show profiles. وده بيشتغل بس على شبكة الجهاز ده اتوصل بيها قبل كده.

جربت هنا [[show config]] و [[show profiles]] ورسالة الشبكة اللي مش موجودة. أما [[key=clear]] مشغلتهوش عشان بيطبع باسورد حقيقي؛ سطر Key Content ومسألة الأدمن من توثيق netsh wlan على Microsoft Learn.`
        },
        {
          cmd: "hosts",
          ref: [{ t: "Microsoft Learn: ipconfig", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig" }, { t: "Microsoft Learn: nslookup", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup" }, { t: "Microsoft Learn: ping", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping" }],
          title: "ملف hosts",
          desc: R`ملف [[hosts]] بيخلّي جهازك يربط اسم دومين بـ IP بنفسه قبل ما يسأل أي DNS، زي [[/etc/hosts]] في لينكس. مكانه [[C:\Windows\System32\drivers\etc\hosts]] (من غير امتداد). كل سطر فيه IP ومسافة واسم، واللي بيبدأ بـ [[#]] تعليق.

[[type]] بيعرضه لأي حد. لكن الحفظ محتاج صلاحيات أدمن: لو فتحته بـ [[notepad]] من CMD عادي هيفتح، بس وانت بتحفظ هيقولك مش مسموح. فافتح CMD كأدمن الأول (كليك يمين على Command Prompt، Run as administrator) وبعدين السطر التاني.

بعد التعديل اعمل [[ipconfig /flushdns]]، وخلي بالك إن Notepad ممكن يحفظه [[hosts.txt]] لو مختارتش All Files. الاستخدام: دومين محلي للتطوير ([[127.0.0.1 myapp.local]])، أو تجرّب موقعك على سيرفر جديد قبل ما تنقل الـ DNS.`,
          example: R`type C:\Windows\System32\drivers\etc\hosts
notepad C:\Windows\System32\drivers\etc\hosts`,
          try: "اعرض الملف واعرف فيه إيه.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** ملف hosts فيه ٤ سطور: [[127.0.0.1   myapp.test]] و [[#127.0.0.1  old.test]] و [[  127.0.0.1 api.myapp.test   # local api]] و [[127.0.0.1 shop.test]]. أنهي أسامي هتروح لـ 127.0.0.1 فعلًا؟`, done: R`٣: [[myapp.test]] و [[api.myapp.test]] و [[shop.test]]. [[old.test]] متعلّق لأن السطر بيبدأ بـ [[#]]، والتعليق **بعد** الاسم مسموح (ملف hosts الأصلي نفسه بيقول كده في أوله: comments ... following the machine name denoted by a '#' symbol).`, sol: R`~~~text hosts.lab
127.0.0.1   myapp.test
#127.0.0.1  old.test
  127.0.0.1 api.myapp.test   # local api
127.0.0.1 shop.test
~~~

٣ أسامي: [[myapp.test]] و [[api.myapp.test]] و [[shop.test]]. السطر اللي بيبدأ بـ [[#]] كله تعليق. والتعليق بعد الاسم مسموح، والمسافات في أول السطر مش مشكلة. ملف hosts الحقيقي نفسه بيقول كده:

~~~text findstr /c:"following the machine name" %SystemRoot%\System32\drivers\etc\hosts
# lines or following the machine name denoted by a '#' symbol.
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** اعمل [[hosts.lab]] في فولدر التجربة بالـ ٤ سطور دول بـ [[echo ... >> hosts.lab]]، واكتب [[hosts-active.bat FILE]] بيطبع السطور الشغالة بس: [[findstr /v /r /c:"^ *#" %1 | findstr /r "[0-9]"]]. وجرّبه على الملف الحقيقي كمان (قراية بس).`, done: R`على [[hosts.lab]] طبع ٣ سطور بالظبط ([[myapp.test]] و [[api.myapp.test]] و [[shop.test]])، والسطر اللي فيه مسافات في أوله اتحسب. وعلى ملف جهازك عرفت كام سطر شغال فيه (على ويندوز جديد من غير برامج: صفر، الملف كله تعليقات).`, sol: R`~~~cmd
del hosts.lab 2>nul
>>hosts.lab echo 127.0.0.1   myapp.test
>>hosts.lab echo #127.0.0.1  old.test
>>hosts.lab echo   127.0.0.1 api.myapp.test   # local api
>>hosts.lab echo 127.0.0.1 shop.test
~~~

~~~bat hosts-active.bat
@echo off
rem hosts-active.bat FILE : only the lines that are not comments and have an address
findstr /v /r /c:"^ *#" %1 | findstr /r "[0-9]"
~~~

~~~text الناتج: hosts-active.bat hosts.lab
127.0.0.1   myapp.test
  127.0.0.1 api.myapp.test   # local api
127.0.0.1 shop.test
~~~

- [[>>hosts.lab echo ...]] بالتوجيه في الأول عشان المسافة اللي قبل [[>>]] متتكتبش في آخر السطر.
- [[/v /c:"^ *#"]] = شيل السطور اللي أولها مسافات أو لأ وبعدين [[#]].
- [[findstr /r "[0-9]"]] بيشيل السطور الفاضية.

وعلى الملف الحقيقي (قراية بس) [[hosts-active.bat %SystemRoot%\System32\drivers\etc\hosts | find /c /v ""]] طبع [[16]] على جهاز التجربة: برامج متسطبة (VPN وأدوات تطوير) ضافت سطور. على ويندوز جديد الرقم صفر.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** [[has-host.bat NAME FILE]] بيخرج بـ [[0]] لو فيه سطر شغال بيودّي الاسم ده لـ [[127.0.0.1]]، و [[1]] لو لأ (بـ [[findstr /r /c:"^ *127\.0\.0\.1  *myapp\.test"]]). اكتب [[test-hosts.bat]] بيجربه على [[myapp.test]] و [[old.test]] ويطبع PASS أو FAIL.`, done: R`[[myapp.test]] رجّع [[0]] ([[yes]]) و [[old.test]] رجّع [[1]] ([[no]]) لأن سطره متعلّق، والاختبار طبع [[PASS]] مرتين. ولما شلت الـ [[^ *]] من الـ regex الاختبار التاني بقى [[FAIL]]: كده الاختبار بيحمي حالة التعليق.`, sol: R`~~~bat has-host.bat
@echo off
rem has-host.bat NAME FILE : 0 if an active line sends NAME to 127.0.0.1, else 1
setlocal
set "N=%~1"
set "N=%N:.=\.%"
rem the name must end with a space or the end of the line (\> stops at the dot of myapp.test)
findstr /r /i /c:"^ *127\.0\.0\.1  *%N% " /c:"^ *127\.0\.0\.1  *%N%$" "%~2" >nul && (echo yes& exit /b 0)
echo no& exit /b 1
~~~

~~~bat test-hosts.bat
@echo off
setlocal
call :t myapp.test 0
call :t old.test 1
call :t api.myapp.test 0
call :t myapp 1
exit /b
:t
call has-host.bat %1 hosts.lab >nul
if "%errorlevel%"=="%2" (echo PASS %1) else (echo FAIL %1: expected %2 got %errorlevel%)
exit /b
~~~

~~~text الناتج
PASS myapp.test
PASS old.test
PASS api.myapp.test
PASS myapp
~~~

**الاختبار الرابع لقى باج حقيقي:** أول نسخة كانت بتنهي الاسم بـ [[\>]] (آخر كلمة)، وطلعت [[FAIL myapp: expected 1 got 0]]. [[\>]] بيعتبر النقطة نهاية كلمة، فـ [[myapp]] طابق أول [[myapp.test]]. الإصلاح: بعد الاسم لازم مسافة أو آخر السطر ([[$]])، فبقوا نمطين. وكمان:
- [[%N:.=\.%]] بيحوّل [[myapp.test]] لـ [[myapp\.test]]، عشان النقطة في الـ regex تبقى نقطة.
- [[^ *]] في الأول هو اللي بيحمي [[old.test]]: من غيره [[127\.0\.0\.1]] بيطابق جوه [[#127.0.0.1]].
- [[  *]] (مسافتين ونجمة) = مسافة واحدة أو أكتر.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** سكربت بيزوّد دومين: [[echo 127.0.0.1 only.test > hosts]]. جرّبه على [[hosts.lab]] (مش الملف الحقيقي!) وعدّ السطور بـ [[find /c /v "" hosts.lab]] قبل وبعد.`, done: R`قبل [[---------- HOSTS.LAB: 4]] وبعد [[---------- HOSTS.LAB: 1]]: [[>]] مسح الملف كله وكتب سطر واحد، ولو ده الملف الحقيقي كان كل الأسامي القديمة راحت. التصليح [[>>]]، وقبلها [[findstr]] يتأكد إن السطر مش موجود عشان التشغيل التاني ميكررهوش.`, sol: R`~~~cmd
copy /y hosts.lab h2.lab >nul
find /c /v "" h2.lab
echo 127.0.0.1 only.test > h2.lab
find /c /v "" h2.lab
~~~

~~~text الناتج
---------- H2.LAB: 4
---------- H2.LAB: 1
~~~

جرّبت على نسخة ([[h2.lab]]). [[>]] فضّى الملف وكتب سطر واحد، ولو ده الـ hosts الحقيقي كانت الـ ١٦ سطر بتوع البرامج راحوا. التصليح الكامل: اتأكد إن السطر مش موجود (عشان التكرار)، وبعدين [[>>]]، وخد نسخة الأول:

~~~bat
findstr /r /c:"^ *127\.0\.0\.1  *only\.test" h2.lab >nul || (copy /y h2.lab h2.lab.bak >nul & >>h2.lab echo 127.0.0.1 only.test)
~~~

ده بالظبط اللي [[hosts-tool.bat add]] بيعمله في مشاريع الوحدة، ومتجرّب هناك.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** ليه الحفظ بيفشل من Notepad عادي؟ شوف الصلاحيات بنفسك: [[icacls %SystemRoot%\System32\drivers\etc\hosts]] (قراية بس).`, done: R`السطر [[BUILTIN\Users:(I)(RX)]]: اليوزرز العاديين ليهم Read و Execute بس، والكتابة ([[F]] = Full) لـ [[BUILTIN\Administrators]] و [[NT AUTHORITY\SYSTEM]]. عشان كده لازم CMD أو Notepad كأدمن. ومعنى [[(I)]] إن الصلاحية جاية بالوراثة من الفولدر (درس icacls).`, sol: R`~~~cmd
icacls %SystemRoot%\System32\drivers\etc\hosts
~~~

~~~text الناتج
C:\WINDOWS\System32\drivers\etc\hosts BUILTIN\Administrators:(F)
                                      NT AUTHORITY\SYSTEM:(I)(F)
                                      BUILTIN\Administrators:(I)(F)
                                      BUILTIN\Users:(I)(RX)
                                      APPLICATION PACKAGE AUTHORITY\ALL APPLICATION PACKAGES:(I)(RX)
                                      APPLICATION PACKAGE AUTHORITY\ALL RESTRICTED APPLICATION PACKAGES:(I)(RX)

Successfully processed 1 files; Failed processing 0 files
~~~

[[BUILTIN\Users:(I)(RX)]] = اليوزرز العاديين Read و Execute بس، والكتابة ([[F]] = Full) للـ Administrators و SYSTEM. Notepad العادي شغال بـ token «Medium» (درس whoami) حتى لو انت أدمن، فبيقول «access denied». لازم «Run as administrator». و [[(I)]] = جاية بالوراثة من فولدر [[etc]]. والسطر الأول من غير [[(I)]] صلاحية متحطوطة على الملف نفسه.` },
          ],
          deep: {
            why: "نفس ملف hosts في لينكس ولكن مكانه مختلف ومحتاج صلاحيات Admin.",
            how: R`المسار: [[C:\Windows\System32\drivers\etc\hosts]] (ملف من غير امتداد). كل سطر فيه IP وبعده مسافة وبعده الاسم، زي [[127.0.0.1 myapp.local]]، والسطر اللي بيبدأ بـ [[#]] متجاهل.

أسهل طريقة تعدّله: ابحث عن Notepad في Start Menu، كليك يمين ثم «Run as administrator»، وافتح الملف (اختار All Files عشان يظهر).

أو PowerShell كمدير: [[Add-Content "C:\Windows\System32\drivers\etc\hosts" "203.0.113.10 example.com"]].

بعد التعديل: [[ipconfig /flushdns]] عشان التغيير يسري فورًا من غير ما تستنى الكاش.`,
            when: "تجرّب موقع على سيرفر جديد. دومين محلي للتطوير.",
            mistakes: "تعدّل من غير صلاحيات Admin فيرفض الحفظ (Access denied). افتحه كـ Admin دايمًا واعمل flush بعده."
          },
          teach: R`## الفكرة

قبل ما جهازك يسأل أي سيرفر DNS عن دومين، بيبص الأول في ملف نصي صغير اسمه [[hosts]]. لو لقى الدومين فيه، بياخد الـ IP اللي مكتوب ويخلص. فتقدر توجّه أي دومين لأي IP على جهازك انت بس. السطر الأول اتجرب في CMD على ويندوز 11.

---

## ١. [[type C:\Windows\System32\drivers\etc\hosts]]

المسار ده ثابت في كل ويندوز، والملف اسمه [[hosts]] من غير امتداد.

~~~text الناتج (اتشغّل فعلًا: أول سطور الملف على ويندوز 11)
# Copyright (c) 1993-2009 Microsoft Corp.
#
# This is a sample HOSTS file used by Microsoft TCP/IP for Windows.
#
# This file contains the mappings of IP addresses to host names. Each
# entry should be kept on an individual line. The IP address should
# be placed in the first column followed by the corresponding host name.
# The IP address and the host name should be separated by at least one
# space.
#
# Additionally, comments (such as these) may be inserted on individual
# lines or following the machine name denoted by a '#' symbol.
#
# For example:
#
#      102.54.94.97     rhino.acme.com          # source server
#       38.25.63.10     x.acme.com              # x client host

# localhost name resolution is handled within DNS itself.
#	127.0.0.1       localhost
#	::1             localhost
# Added by Docker Desktop
192.168.1.4 host.docker.internal
192.168.1.4 gateway.docker.internal
# To allow the same kube context to work on the host and the container:
127.0.0.1 kubernetes.docker.internal
# End of section
~~~

### نقرا الملف

- أي سطر بيبدأ بـ [[#]] **تعليق**: ويندوز بيتجاهله. فكل الجزء اللي فوق شرح من Microsoft بس، حتى سطور [[localhost]] متعلّق عليها (localhost شغال من غير الملف).
- السطر الشغال شكله: **IP، مسافة أو أكتر، الاسم**. زي [[127.0.0.1 kubernetes.docker.internal]].
- الجزء اللي تحت [[# Added by Docker Desktop]] Docker حطه لوحده عشان الكونتينرات توصل للجهاز بالاسم [[host.docker.internal]]. ده طبيعي لو عندك Docker.

> لو لقيت سطور بدومينات معروفة (بنوك أو جوجل) رايحة لـ IP غريب وانت محطتهاش، ده ممكن يكون برنامج خبيث.

---

## ٢. [[notepad C:\Windows\System32\drivers\etc\hosts]]

بيفتح الملف في Notepad عشان تعدّله. الملف في فولدر [[System32]] المحمي، فـ:

1. لو CMD مفتوح عادي، Notepad هيفتح الملف عادي، بس لما تحفظ هيرفض.
2. عشان تحفظ: افتح CMD **كأدمن** الأول (كليك يمين على Command Prompt، Run as administrator)، وبعدين نفس السطر.
3. ضيف سطرك تحت، زي:

~~~text سطر جديد في hosts
127.0.0.1   myapp.local
~~~

وبعدها احفظ، واكتب [[ipconfig /flushdns]] عشان ويندوز ينسى أي رد قديم محفوظ.

دلوقتي [[http://myapp.local:3000]] بيفتح السيرفر اللي على جهازك. (السطر ده مااتجربش هنا عشان مش بنعدّل ملفات النظام؛ الخطوات من توثيق Microsoft. ومن غير أدمن [[type]] اشتغل عادي، يعني القراءة مسموحة لأي حد.)

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تشوف الملف | [[type C:\Windows\System32\drivers\etc\hosts]] |
| تعدّله | [[notepad C:\Windows\System32\drivers\etc\hosts]] من CMD أدمن |
| التعديل يشتغل على طول | [[ipconfig /flushdns]] |

| السطر | معناه |
|---|---|
| [[# ...]] | تعليق |
| [[127.0.0.1 myapp.local]] | myapp.local = جهازي |
| [[203.0.113.10 example.com]] | جرّب موقعك على سيرفر جديد قبل ما تغيّر الـ DNS |

المقابل في لينكس والماك [[/etc/hosts]] بنفس الشكل بالظبط، وبيتعدّل بـ [[sudo]].`,
          lines: [
            R`[[type]] بيطبع ملف hosts. ده ملف نص فيه سطور «IP واسم»، وويندوز بيبص فيه **قبل** ما يسأل الـ DNS. أغلب الملف الأصلي سطور بتبدأ بـ [[#]] (تعليقات متجاهلة)، فلو مفيش غيرها يبقى مفيش أي اسم متوجّه بإيد. القراية مش محتاجة أدمن.`,
            R`افتحه في Notepad (لازم CMD يكون مفتوح كمدير عشان تقدر تحفظ).`,
          ],
          sol: R`[[type C:\Windows\System32\drivers\etc\hosts]] على ويندوز جديد هيطبع سطور كلها بتبدأ بـ [[#]]: حقوق Microsoft، وشرح للصيغة، وسطرين معلقين [[# 127.0.0.1 localhost]] و [[# ::1 localhost]]. يعني الملف فعليًا مفيهوش حاجة شغالة، والـ [[#]] معناها تعليق.

لو عندك Docker Desktop هتلاقي قسم [[# Added by Docker Desktop]] فيه [[host.docker.internal]] و [[kubernetes.docker.internal]]، وده طبيعي. أما لو لقيت سطور بدومينات معروفة (بنوك أو جوجل) شاورة على IP غريب وانت محطتهاش، ده ممكن يكون برنامج خبيث، راجعه. (الحفظ من notepad من غير أدمن مجربتهوش هنا عشان مش بنعدّل hosts؛ ده من توثيق Microsoft.)`
        }
      ]
    }
]);
