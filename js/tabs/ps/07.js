// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "الشبكة",
      l: 2,
      n: "",
      projects: [
        { lvl: 'صغير', t: R`النت بايظ ولا السيرفر؟`, what: R`٣ سطور بالترتيب: [[Test-NetConnection 1.1.1.1]] (فيه نت؟)، و [[Test-NetConnection github.com]] (الـ DNS شغال؟)، و [[Test-NetConnection github.com -Port 443]] (البورت بيرد؟). من درس «ping واختبار بورت».`, done: R`تقدر تقول من أنهي سطر وقع فين المشكلة: لو الأول True والتاني فشل في الاسم يبقى DNS، ولو التلاتة True يبقى المشكلة في البرنامج نفسه مش الشبكة.`, sol: R`**هتشوف إيه:** ٣ أسئلة بالترتيب، وكل واحد بيستبعد سبب.

~~~powershell
Test-NetConnection 1.1.1.1                  # 1) فيه نت؟
Test-NetConnection github.com               # 2) الـ DNS بيحوّل الاسم؟
Test-NetConnection github.com -Port 443     # 3) البورت بيرد؟
~~~

~~~text الناتج (مختصر للسطور المهمة، 7.7 و 5.1)
1: PingSucceeded : True
2: RemoteAddress : 4.158.254.48   PingSucceeded : True
3: TcpTestSucceeded : True
~~~

ولما جرّبت اسم مش موجود:

~~~text
WARNING: Name resolution of no-such-host-zz9q8.invalid failed
NameResolutionSucceeded : False
~~~

**ازاي تقرا النتيجة:**
- (1) فشل: مفيش نت خالص، أو الراوتر. باقي الأسئلة ملهاش لازمة.
- (1) نجح و (2) طلّع [[Name resolution ... failed]]: النت شغال بس الـ DNS لأ. جرّب [[Resolve-DnsName github.com -Server 1.1.1.1]] (وحدة الشبكة المتقدمة).
- (2) نجح و (3) False: الاسم اتحوّل بس البورت مقفول أو متفلتر (firewall أو proxy).
- التلاتة True: الشبكة سليمة، والمشكلة في البرنامج نفسه (شهادة، أو proxy settings في البرنامج، أو الـ API نفسه).

**ملحوظة:** ping ممكن يفشل وكل حاجة تمام، لأن سيرفرات كتير بتقفل ICMP. فالسؤال (3) هو الحاسم.` },
        { lvl: 'صغير', t: R`أحسن repos عند أي حد`, what: R`[[Invoke-RestMethod https://api.github.com/users/octocat/repos]] ورتّبهم بـ [[stargazers_count]] وطلّع أول ٥ بالاسم وعدد النجوم. من درس «كلّم API» ووحدة الـ Pipeline.`, done: R`٥ سطور مترتبة من الأكتر نجوم، والأرقام بتطابق صفحة الـ repos على GitHub.`, sol: R`**هتشوف إيه:** أعلى ٥ repos بالنجوم. وفيه فخ اتمسك في التجربة.

**الشكل اللي بيبان صح وطلع غلط:**

~~~powershell
irm https://api.github.com/users/octocat/repos | Sort-Object stargazers_count -Descending | Select-Object -First 5 name, stargazers_count
~~~

~~~text الناتج (7.7 و 5.1)
name stargazers_count
---- ----------------
~~~

صف فاضي واحد. [[irm https://api.github.com/users/octocat/repos | Measure-Object]] قال [[Count = 1]]: [[Invoke-RestMethod]] بيبعت الـ JSON array كلها كـ object **واحد** في الـ pipe (في النسختين، عكس [[ConvertFrom-Json]] في 7)، فـ [[Sort-Object]] رتّب عنصر واحد، و [[Select-Object name]] دوّر على [[name]] على الـ array نفسها.

**التصليح:**

~~~powershell
$repos = irm https://api.github.com/users/octocat/repos
$repos | Sort-Object stargazers_count -Descending | Select-Object -First 5 name, stargazers_count
~~~

~~~text الناتج (7.7 و 5.1؛ الأرقام بتزيد مع الوقت)
name              stargazers_count
----              ----------------
Spoon-Knife                  14382
Hello-World                   4188
octocat.github.io             1240
hello-worId                    862
linguist                       802
~~~

**ليه التصليح شغال:** لما الـ array تبقى في متغير، الـ pipe بتاع [[$repos]] بيفكّها عنصر عنصر (٨ repos). وقوسين حوالين الأمر [[(irm ...) | Sort-Object ...]] بيعملوا نفس الحاجة. ولو عند حد أكتر من ٣٠ repo، GitHub بيرجّع ٣٠ بس: زوّد [['...?per_page=100']].` },
        { lvl: 'متوسط', t: R`فاحص بورتات لسيرفراتك`, what: R`ملف [[hosts.csv]] فيه عمودين [[Host]] و [[Port]]، وسطور بتقراه بـ [[Import-Csv]] وتفحص كل سطر بـ [[Test-NetConnection -InformationLevel Quiet -WarningAction SilentlyContinue]]، وتطلّع CSV بالنتيجة. من الوحدة دي و «الـ Pipeline».`, done: R`سطر لبورت مفتوح (زي [[github.com]] و [[443]]) بيطلع True، وسطر لبورت مقفول على [[127.0.0.1]] بيطلع False في حوالي ثانيتين من غير ما يوقف الباقي، والـ CSV فيه نفس عدد السطور.`, sol: R`**هتشوف إيه:** نتيجة لكل سطر في الـ CSV، والمقفول مبيوقفش الباقي.

~~~text hosts.csv
Host,Port
github.com,443
github.com,22
127.0.0.1,45871
localhost,45890
~~~

~~~powershell check-ports.ps1
Import-Csv hosts.csv | ForEach-Object {
    [pscustomobject]@{
        Host = $_.Host
        Port = [int]$_.Port
        Open = Test-NetConnection $_.Host -Port $_.Port -InformationLevel Quiet -WarningAction SilentlyContinue
        At   = (Get-Date).ToString('s')
    }
} | Export-Csv ports-result.csv -NoTypeInformation
Import-Csv ports-result.csv | Select-Object Host, Port, Open
~~~

~~~text الناتج (7.7؛ localhost:45890 سيرفر تجربة شغال)
Host       Port  Open
----       ----  ----
github.com 443   True
github.com 22    True
127.0.0.1  45871 False
localhost  45890 True
~~~

السطور ٤ داخل و ٤ خارج، والفحص كله خد 2.1 ثانية (أغلبها البورت المقفول). في 5.1 نفس النتيجة.

**كل حتة بتعمل إيه:** [[Import-Csv]] بيرجّع object لكل سطر بخصايص بأسامي الأعمدة ([[$_.Host]] و [[$_.Port]]). [[[int]$_.Port]] لأن كل حاجة من CSV نص، والـ [[Test-NetConnection]] بيقبل النص كمان، بس العمود في الناتج يبقى رقم. وعمود [[At]] عشان لو شغّلته كل ساعة تعرف كل نتيجة إمتى.` },
        { lvl: 'متوسط', t: R`health check لـ API`, what: R`سطور بتكلّم [[/health]] (أو أي endpoint) بـ [[Invoke-RestMethod -TimeoutSec 5]] جوه [[try/catch]]، وبتطبع OK أو رقم الـ status (من [[$_.Exception.Response.StatusCode]]) أو «مش بيرد»، ومعاها الوقت بالمللي ثانية ([[(Get-Date) - $start]]). من درس «كلّم API».`, done: R`ثلاث حالات: endpoint سليم بيطبع OK ووقت، و URL غلط على GitHub بيطبع [[404]]، وبورت محدش سامع عليه على [[127.0.0.1]] بيطبع «مش بيرد» بسرعة، ومفيش ولا حالة بتطلّع أحمر.`, sol: R`**هتشوف إيه:** OK بوقت، أو رقم الـ status، أو «مش بيرد»، من غير ولا سطر أحمر.

~~~powershell health.ps1
param([string[]]$Urls)
foreach ($u in $Urls) {
    $start = Get-Date
    try {
        $null = Invoke-RestMethod $u -TimeoutSec 10 -ErrorAction Stop
        $ms = [int]((Get-Date) - $start).TotalMilliseconds
        '{0,-48} OK   {1} ms' -f $u, $ms
    } catch {
        $ms = [int]((Get-Date) - $start).TotalMilliseconds
        $resp = $_.Exception.Response
        if ($resp) { '{0,-48} {1}  {2} ms' -f $u, [int]$resp.StatusCode, $ms }
        else { '{0,-48} مش بيرد  {1} ms' -f $u, $ms }
    }
}
~~~

~~~powershell
.\health.ps1 -Urls 'http://localhost:45890/health', 'https://api.github.com/users/no-such-user-zz9q8', 'http://127.0.0.1:45871/health', 'http://localhost:45890/slow'
~~~

~~~text الناتج (7.7؛ /slow في سيرفر التجربة بيستنى ١٥ ثانية قبل ما يرد)
http://localhost:45890/health                    OK   145 ms
https://api.github.com/users/no-such-user-zz9q8  404  6202 ms
http://127.0.0.1:45871/health                    مش بيرد  2045 ms
http://localhost:45890/slow                      مش بيرد  10017 ms
~~~

في 5.1 نفس الأربع نتايج (الـ 404 خد 3735 ms).

**كل حتة مهمة:**
- [[$_.Exception.Response]]: موجود لو السيرفر رد (حتى لو بـ 404)، و [[$null]] لو مفيش رد خالص (بورت مقفول أو timeout). ده اللي بيفرق بين «السيرفر بيقول لأ» و «السيرفر مش موجود».
- [[-TimeoutSec 10]]: من غيره طلب معلّق ممكن يستنى ١٠٠ ثانية (الافتراضي). وفي 7.4+ اسمه الجديد [[-ConnectionTimeoutSeconds]] و [[-TimeoutSec]] alias ليه، فالسكربت شغال في الاتنين.

**غلطتين حصلوا أثناء البناء:**
1. أول نسخة كانت [[-TimeoutSec 5]]، و GitHub على شبكة التجربة كان بياخد حوالي ٤ ثواني، فالـ 404 طلع «مش بيرد» بعد 5026 ms. الـ timeout لازم يبقى أكبر من الوقت العادي للـ API بهامش.
2. شغّلته الأول بـ [[pwsh -File .\health.ps1 -Urls 'a', 'b']]، والـ 4 لينكات وصلوا كنص **واحد** فيه الفواصل والعلامات (سطر واحد «مش بيرد»). [[-File]] مبيفهمش arrays في الـ arguments. الحل: شغّله من جوه PowerShell ([[.\health.ps1 -Urls ...]]) أو بـ [[-Command]].` },
        { lvl: 'كبير', t: R`مراقب uptime`, what: R`سكربت [[monitor.ps1]]: بيقرا [[urls.txt]] (لينك في كل سطر، ويتجاهل الفاضي واللي بيبدأ بـ #)، ويكلّم كل واحد بـ [[Invoke-WebRequest -TimeoutSec 10]] جوه try/catch، ويضيف سطر لكل لينك في [[uptime.csv]] بـ [[Export-Csv -Append]] (الوقت واللينك والـ status والمللي ثواني). ولو ملف الـ urls مش موجود يقف برسالة، ولو أي لينك واقع يطبع الملخص بالأحمر ويخرج بـ [[exit 1]]. بيجمع الوحدة دي مع «قراءة وكتابة» و «الـ Pipeline».`, done: R`تشغيلتين ورا بعض: [[uptime.csv]] بيكبر (مش بيتكتب فوقه) وفيه header مرة واحدة بس، واللينك اللي غلطته بيطلع بالـ status بتاعه، و [[$LASTEXITCODE]] بـ 1 لو فيه لينك واقع و 0 لو الكل شغال.`, ext: R`زوّد عمود الوقت بالمللي ثانية في ملخص يومي (المتوسط والأبطأ)، وابعت تنبيه لـ webhook لما لينك يقع بس مش كل مرة هو واقع، وبعد وحدة المهام المجدولة شغّله كل ٥ دقايق.`, sol: R`**هتشوف إيه:** CSV بيكبر مع كل تشغيلة بـ header واحد، والواقع بيطلع بالـ status، و exit code صح.

~~~powershell monitor.ps1
# monitor.ps1: افحص كل لينك في urls.txt وسجّل النتيجة
param([string]$List = 'urls.txt', [string]$Csv = 'uptime.csv')
if (-not (Test-Path $List)) { Write-Host "مفيش ملف $List" -ForegroundColor Red; exit 2 }
$urls = Get-Content $List | ForEach-Object Trim | Where-Object { $_ -and -not $_.StartsWith('#') }
$rows = foreach ($u in $urls) {
    $start = Get-Date
    try {
        $r = Invoke-WebRequest $u -TimeoutSec 10 -UseBasicParsing -ErrorAction Stop
        $status = [int]$r.StatusCode
    } catch {
        $status = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { 0 }
    }
    [pscustomobject]@{ Time = (Get-Date).ToString('s'); Url = $u; Status = $status; Ms = [int]((Get-Date) - $start).TotalMilliseconds }
}
$rows | Export-Csv $Csv -Append -NoTypeInformation
$down = @($rows | Where-Object { $_.Status -lt 200 -or $_.Status -ge 400 })
$rows | Format-Table Url, Status, Ms -AutoSize | Out-String -Width 120
if ($down) { Write-Host "$($down.Count) من $(@($rows).Count) واقع: $($down.Url -join ', ')" -ForegroundColor Red; exit 1 }
Write-Host "الكل شغال ($(@($rows).Count))" -ForegroundColor Green
~~~

~~~text urls.txt
# مواقعي
http://localhost:45890/health

https://api.github.com/users/octocat
https://api.github.com/users/no-such-user-zz9q8
~~~

~~~text الناتج (7.7)
> .\monitor.ps1 -List nope.txt; $LASTEXITCODE
مفيش ملف nope.txt
2
> .\monitor.ps1; $LASTEXITCODE
Url                                             Status   Ms
---                                             ------   --
http://localhost:45890/health                      200  133
https://api.github.com/users/octocat               200 3904
https://api.github.com/users/no-such-user-zz9q8    404 3985

1 من 3 واقع: https://api.github.com/users/no-such-user-zz9q8
1
~~~

بعد تشغيلتين: [[uptime.csv]] فيه ٧ سطور (header + ٣ + ٣) و [[Select-String '^"Time"' uptime.csv]] لقى header **واحد**. ولما شلت اللينك الغلط: [[الكل شغال (2)]] و [[$LASTEXITCODE]] = 0.

**كل حتة مهمة:**
- [[Export-Csv -Append]]: بيكتب الـ header بس لو الملف مش موجود، وبعد كده بيضيف صفوف. هنا [[-Append]] صح لأن الملف ده لوج بيتجمع، عكس الجرد (وحدة الـ Pipeline).
- [[Status 0]] = مفيش رد خالص، وده بيتحسب واقع زي 404 و 500.
- [[-UseBasicParsing]]: لازم في 5.1 على ويندوز 11 (درس [[Invoke-RestMethod]]).
- [[exit 2]] لملف ناقص و [[exit 1]] لموقع واقع: اللي بيشغّل السكربت (Task Scheduler مثلًا) يفرق بين «الأداة نفسها بايظة» و «الموقع واقع».` },
        { lvl: 'كبير', t: R`deploy بخطوات بتقف عند أول غلطة`, what: R`سكربت [[deploy.ps1]]: يضغط [[dist]] بـ [[Compress-Archive]]، ويتأكد إن بورت 22 بيرد بـ [[Test-NetConnection -InformationLevel Quiet]]، ويرفع بـ [[scp]]، ويفك بـ [[ssh]]، وبعدها health check بـ [[Invoke-RestMethod]]. بعد كل أمر خارجي يبص على [[$LASTEXITCODE]] ويقف لو مش صفر، وكل خطوة سطر في [[deploy.log]]. السيرفر بيتكتب في متغير فوق السكربت. بيجمع الوحدة دي مع «العمليات» و «ملفات وفولدرات».`, done: R`على عنوان وهمي ([[203.0.113.10]]) بيقف عند خطوة البورت برسالة واضحة ومبيحاولش يعمل scp، واللوج آخر سطر فيه الخطوة اللي وقف عندها. وعلى سيرفر حقيقي (أو VM) بيخلص والـ health check بيرد. وتشغيله تاني بيكتب zip جديد فوق القديم من غير error.`, ext: R`احتفظ بآخر ٣ نسخ على السيرفر وزوّد خطوة rollback ترجّع للنسخة اللي قبلها لو الـ health check فشل، وخلّي السيرفر واليوزر في ملف config أو [[~/.ssh/config]] بدل السكربت.`, sol: R`**هتشوف إيه:** كل خطوة بتتسجّل، وأول غلطة بتوقف كل اللي بعدها.

~~~powershell deploy.ps1
# deploy.ps1: اضغط وارفع وفك واتأكد، ووقف عند أول غلطة
$Server = '203.0.113.10'          # عنوان السيرفر (ده عنوان توثيق وهمي)
$User   = 'deploy'
$Remote = '/var/www/shop'
$Health = "http://$Server/health"
$Log    = 'deploy.log'
function Step($m) { Add-Content $Log ('{0:s} {1}' -f (Get-Date), $m) -Encoding utf8; Write-Host "==> $m" }
function Fail($m) { Add-Content $Log ('{0:s} FAIL {1}' -f (Get-Date), $m) -Encoding utf8; Write-Host "FAIL: $m" -ForegroundColor Red; exit 1 }

Step 'zip dist'
if (-not (Test-Path dist)) { Fail 'مفيش فولدر dist (اعمل build الأول)' }
Compress-Archive -Path dist\* -DestinationPath site.zip -Force

Step "check $Server port 22"
if (-not (Test-NetConnection $Server -Port 22 -InformationLevel Quiet -WarningAction SilentlyContinue)) { Fail "بورت 22 على $Server مش بيرد" }

Step 'upload'
scp site.zip "$User@$__{Server}:/tmp/site.zip"
if ($LASTEXITCODE -ne 0) { Fail "scp خرج بـ $LASTEXITCODE" }

Step 'unpack'
ssh "$User@$Server" "rm -rf $Remote.new && mkdir -p $Remote.new && unzip -q /tmp/site.zip -d $Remote.new && rm -rf $Remote.old && (mv $Remote $Remote.old || true) && mv $Remote.new $Remote"
if ($LASTEXITCODE -ne 0) { Fail "ssh خرج بـ $LASTEXITCODE" }

Step 'health'
try { $null = Invoke-RestMethod $Health -TimeoutSec 10 -ErrorAction Stop } catch { Fail "health check: $($_.Exception.Message)" }
Step 'done'
~~~

~~~text الناتج على جهاز التجربة (7.7 و 5.1)
==> zip dist
==> check 203.0.113.10 port 22
==> upload
Connection closed by 203.0.113.10 port 22
C:\WINDOWS\System32\OpenSSH\scp.exe: Connection closed
FAIL: scp خرج بـ 255
~~~

~~~text deploy.log
<time> zip dist
<time> check 203.0.113.10 port 22
<time> upload
<time> FAIL scp خرج بـ 255
~~~

**ليه وقف عند scp مش عند البورت؟** جهاز التجربة عليه VPN بيقبل أي اتصال TCP بنفسه، فـ [[Test-NetConnection]] قال True لعنوان وهمي مفيهوش سيرفر أصلًا. على شبكة عادية الخطوة دي هي اللي بتوقف ([[بورت 22 على 203.0.113.10 مش بيرد]]، بعد حوالي ٢٠ ثانية) ومفيش scp بيتجرّب. والدرس: **True من فحص البورت معناه إن حاجة ردت، مش إن SSH شغال**، وعشان كده كل خطوة بعدها ليها فحص [[$LASTEXITCODE]] لوحدها، وهو اللي مسك الغلطة هنا (255 = كود ssh و scp لأي مشكلة اتصال).

**التأكيدات التانية:** تشغيله تاني كتب [[site.zip]] فوق القديم من غير error ([[-Force]])، ومن غير فولدر [[dist]] وقف في أول خطوة: [[FAIL: مفيش فولدر dist (اعمل build الأول)]]. والخطوات بعد scp (فك الضغط والـ health) من التوثيق، لأن مفيش سيرفر حقيقي في التجربة؛ جرّبها على VM.

**تفاصيل في السكربت:**
- [[$__{Server}:]]: من غير القوسين PowerShell هيقرا [[$Server:]] كأنه drive أو scope (زي [[$env:]]) ويبوظ.
- الفك في فولدر [[.new]] وبعدين [[mv]]: الموقع القديم بيفضل شغال لحد آخر لحظة، و [[.old]] نسخة ترجع لها لو الـ health فشل.` },
        { lvl: 'فكرة', t: R`بوت تنبيهاتك`, what: R`فكّر في حاجة على النت عايز تعرفها أول ما تحصل: سعر حاجة، أو repo نزّل release جديد، أو موقعك وقع. صمّم أداة بتسأل الـ API بتاعها وتقارن بآخر مرة (اللي محفوظة في ملف JSON) وتنبّهك لو فيه جديد. انت اللي بتختار المصدر وشكل التنبيه.`, done: R`أول تشغيلة بتحفظ الحالة، والتانية من غير تغيير مبتطبعش حاجة، ولما تغيّر الملف المحفوظ بإيدك عشان تمثّل تغيير، الأداة بتنبّهك.`, ext: R`ابعت التنبيه لـ webhook (Discord أو Slack أو Telegram) بـ [[Invoke-RestMethod -Method Post]]، وخلّي التوكن في متغير بيئة مش في الملف، وبعد وحدة المهام المجدولة شغّلها كل ساعة.`, sol: R`**نسخة نموذجية:** بتراقب آخر release لـ repo على GitHub.

~~~powershell release-watch.ps1
# release-watch.ps1: نبّهني لما repo ينزّل release جديد
param([string]$Repo = 'PowerShell/PowerShell', [string]$State = 'release-state.json')
try { $latest = Invoke-RestMethod "https://api.github.com/repos/$Repo/releases/latest" -TimeoutSec 30 -ErrorAction Stop }
catch { Write-Host "مقدرتش أسأل GitHub: $($_.Exception.Message)" -ForegroundColor Yellow; exit 1 }   # من غير ما ألمس الحالة
$now = [pscustomobject]@{ repo = $Repo; tag = $latest.tag_name; published = $latest.published_at; checked = (Get-Date).ToString('s') }
if (Test-Path $State) {
    $old = Get-Content $State -Raw | ConvertFrom-Json
    if ($old.tag -ne $now.tag) { Write-Host "جديد في $__{Repo}: $($old.tag) -> $($now.tag)" -ForegroundColor Green }
} else { "أول مرة: حفظت $($now.tag)" }
$now | ConvertTo-Json | Set-Content $State
~~~

~~~text الناتج (7.7 و 5.1؛ <tag> = رقم آخر نسخة وقت التشغيل)
> .\release-watch.ps1 -Repo no-such-owner-zz9/none
مقدرتش أسأل GitHub: Response status code does not indicate success: 404 (Not Found).
(exit 1، ومفيش ملف حالة اتعمل)
> .\release-watch.ps1
أول مرة: حفظت <tag>
> .\release-watch.ps1
(ولا سطر)
> (غيّرت tag في الملف لـ v0.0.1) .\release-watch.ps1
جديد في PowerShell/PowerShell: v0.0.1 -> <tag>
~~~

**غلطة حصلت في أول نسخة:** مكانش فيه try/catch، و GitHub عدّى الـ timeout (20 ثانية) مرة، فالسكربت كتب حالة فيها [[tag]] فاضي، والتشغيلة اللي بعدها قالت «جديد: -> v7.x» وهو مش جديد. القاعدة: لو السؤال فشل، **متكتبش الحالة**. والـ catch بيطبع بالأصفر ويخرج بـ 1 قبل سطر [[Set-Content]].

«خليه بتاعك»: لستة repos من ملف، أو تنبيه toast، أو تشغيله كل ساعة بـ Task Scheduler. ولو هتسأل كتير زوّد token في header ([[-Headers @{ Authorization = "Bearer $env:GH_TOKEN" }]]) لأن GitHub بيسمح بـ ٦٠ طلب في الساعة من غير token.` },
      ],
      items: [
        {
          cmd: "Test-NetConnection",
          title: "ping واختبار بورت",
          desc: R`[[Test-NetConnection]] (اختصاره [[tnc]]) بيجاوب على سؤالين: الجهاز ده بيرد؟ والبورت ده مفتوح؟ من غير [[-Port]] بيعمل ping ويقولك [[PingSucceeded]]. ومع [[-Port 22]] بيحاول يفتح اتصال TCP على البورت ده ويقولك [[TcpTestSucceeded : True]] لو نجح، زي [[nc -zv host 22]] في لينكس.

الـ IP اللي في المثال [[203.0.113.10]] رقم للأمثلة بس، حط مكانه IP سيرفرك. و [[localhost]] يعني جهازك نفسه، فالسطر التالت بيتأكد إن Postgres شغال وسامع على 5432 قبل ما تلوم الكود.

افهم الـ False صح: [[TcpTestSucceeded : False]] معناها إن الاتصال ماتمش، والسبب ممكن firewall قافل، أو مفيش برنامج شغال على البورت ده أصلًا. وممكن ياخد ثواني قبل ما يرد. الأمر ده ويندوز بس، وفي PowerShell 7 على أي نظام فيه [[Test-Connection host -TcpPort 22]].`,
          example: R`Test-NetConnection google.com
Test-NetConnection 203.0.113.10 -Port 22
Test-NetConnection localhost -Port 5432`,
          try: "اختبر إن بورت 22 و 443 مفتوحين على سيرفرك.",
          practice: [
            { lvl: 'سريع', t: R`[[Test-NetConnection github.com -Port 443]].`, done: R`فيه سطر [[TcpTestSucceeded : True]] لو النت شغال، ومعاه [[RemoteAddress]] بالـ IP اللي الاسم اتحوّل له.`, sol: R`~~~powershell
Test-NetConnection github.com -Port 443
~~~

~~~text الناتج (7.7 و 5.1؛ عنوان الجهاز واسم الكارت اتغيّروا، وعنوان github بيتغيّر)
ComputerName     : github.com
RemoteAddress    : 20.26.156.215
RemotePort       : 443
InterfaceAlias   : Wi-Fi
SourceAddress    : 192.168.1.65
TcpTestSucceeded : True
~~~

**اقرا الناتج:** [[RemoteAddress]] العنوان اللي الاسم اتحوّل له (يعني الـ DNS اشتغل)، و [[SourceAddress]] عنوان جهازك على الكارت اللي خرج منه الاتصال، و [[TcpTestSucceeded : True]] = اتصال TCP اتعمل على البورت. 443 = HTTPS، فلو ده True والمتصفح مش فاتح الموقع، المشكلة مش في الشبكة. [[tnc]] اختصار [[Test-NetConnection]]، والأمر ده في ويندوز بس (موديول [[NetTCPIP]]).` },
            { lvl: 'تطبيق', t: R`[[Test-NetConnection 127.0.0.1 -Port 45871 -InformationLevel Quiet]] على بورت محدش سامع عليه.`, done: R`بيطبع تحذير [[TCP connect to (127.0.0.1 : 45871) failed]] وبعده [[False]] بس، في حوالي ثانيتين. ومع [[-WarningAction SilentlyContinue]] بيطبع [[False]] لوحدها، وده اللي تحطه في [[if]].`, sol: R`~~~powershell
Test-NetConnection 127.0.0.1 -Port 45871 -InformationLevel Quiet
Test-NetConnection 127.0.0.1 -Port 45871 -InformationLevel Quiet -WarningAction SilentlyContinue
~~~

~~~text الناتج (7.7 و 5.1؛ الأول خد 2.1 ثانية)
WARNING: TCP connect to (127.0.0.1 : 45871) failed
False
False
~~~

**ليه:** [[-InformationLevel Quiet]] بيرجّع True أو False بس بدل الجدول، فينفع في [[if]] على طول. والـ WARNING بيطلع على stream التحذيرات (مش الناتج)، فـ [[-WarningAction SilentlyContinue]] بيخفيه ويسيب الـ False. الثانيتين دول وقت المحاولة: على الجهاز نفسه البورت المقفول بيرفض بسرعة، وعلى جهاز بعيد بيتجاهل ممكن تستنى أكتر من ٢٠ ثانية.` },
            { lvl: 'تحدي', t: R`افحص ٣ بورتات على سيرفر في جدول: [[22, 80, 443 | ForEach-Object { [pscustomobject]@{ Port = $_; Open = (Test-NetConnection github.com -Port $_ -InformationLevel Quiet -WarningAction SilentlyContinue) } }]].`, done: R`جدول ٣ سطور بعمودين Port و Open، و 443 قصاده True. وجرّب نفس السطر على [[127.0.0.1]]: البورتات اللي محدش سامع عليها بتطلع False، وكل واحدة بتاخد حوالي ثانيتين.`, sol: R`~~~powershell
22, 80, 443 | ForEach-Object { [pscustomobject]@{ Port = $_; Open = (Test-NetConnection github.com -Port $_ -InformationLevel Quiet -WarningAction SilentlyContinue) } }
22, 80, 443 | ForEach-Object { [pscustomobject]@{ Port = $_; Open = (Test-NetConnection 127.0.0.1 -Port $_ -InformationLevel Quiet -WarningAction SilentlyContinue) } }
~~~

~~~text الناتج (7.7 و 5.1)
Port Open
---- ----
  22 True
  80 True
 443 True

Port  Open
----  ----
  22 False
  80 False
 443 False
~~~

**ليه:** [[[pscustomobject]@{ }]] بيعمل صف بعمودين لكل بورت، فالناتج جدول بدل تلات أسطر True/False مش عارف مين مين. github فاتح 22 (git عن طريق SSH) و 80 (بيحوّل لـ HTTPS) و 443. والجدول التاني خد 6.2 ثانية: كل بورت مقفول حوالي ثانيتين، وده سبب إن فحص بورتات كتير على سيرفرات بعيدة بيبقى بطيء (الحل الموازي في وحدة الـ jobs).` },
          ],
          deep: {
            why: R`قبل ما تقعد ساعة تدوّر في الكود ليه التطبيق مش واصل لقاعدة البيانات أو للسيرفر، اتأكد إن الاتصال نفسه شغال. Test-NetConnection بيجاوب في سطر: الجهاز بيرد؟ والبورت مفتوح؟ زي ping و [[nc -zv]] مع بعض.`,
            how: R`[[Test-NetConnection google.com]] من غير بورت بيعمل ping بس. [[-Port 443]] بيجرّب اتصال TCP على البورت، والناتج object فيه [[TcpTestSucceeded]] (True أو False)، و [[RemoteAddress]] الـ IP اللي اتحل له الاسم، و [[SourceAddress]] الـ IP بتاعك اللي خرج منه الاتصال.

[[-InformationLevel Quiet]] بيرجّع True أو False بس، وده اللي تحطه في [[if]] جوه سكربت. و [[-InformationLevel Detailed]] بيزوّد تفاصيل زي الراوت والـ DNS.

لما البورت مقفول بيطلع تحذير أصفر وبياخد ثواني لحد ما يستسلم. واختصاره [[tnc]]، وموجود على ويندوز في 5.1 و 7، على عكس [[nc]] اللي محتاج تسطّبه.`,
            when: "ECONNREFUSED أو timeout. تتأكد إن firewall مش بيقفل بورت. قبل ما تشتكي من الكود، تتأكد من الاتصال.",
            mistakes: "تفتكر TcpTestSucceeded=False معناها الجهاز التاني مش شغال. ممكن الجهاز شغال والبورت مقفول."
          },
          teach: R`## الأول: سؤالين بيتسألوا قبل ما تلوم الكود

[[Test-NetConnection]] بيسأل سؤالين: الجهاز التاني بيرد؟ والبورت ده عليه حد بيسمع؟ المثال ٣ سطور، كل سطر نفس الأمر بس بسؤال مختلف. والناتج object بخانات ليها أسامي، فهنقرا الخانات واحدة واحدة.

كل اللي تحت اتشغّل على لابتوب ويندوز 11 في PowerShell 7.6 (و 5.1 طلّعت نفس الخانات).

---

## ١. [[Test-NetConnection google.com]]: ping بس

من غير [[-Port]] الأمر بيعمل **ping**: بيبعت رسالة صغيرة اسمها ICMP Echo (ICMP بروتوكول رسايل التحكم في الشبكة، مش TCP) ويستنى الرد.

~~~powershell
Test-NetConnection google.com
~~~

~~~text الناتج
ComputerName           : google.com
RemoteAddress          : 142.250.74.174
InterfaceAlias         : Wi-Fi
SourceAddress          : 192.168.1.65
PingSucceeded          : True
PingReplyDetails (RTT) : 267 ms
~~~

| الخانة | معناها |
|---|---|
| [[ComputerName]] | الاسم اللي انت كتبته |
| [[RemoteAddress]] | الـ IP اللي الاسم اتحوّل له بالـ DNS (درس Resolve-DnsName) |
| [[InterfaceAlias]] | الكارت اللي الطلب طلع منه، هنا الواي فاي |
| [[SourceAddress]] | الـ IP بتاع جهازك على الكارت ده |
| [[PingSucceeded]] | **True** يعني الجهاز رد |
| [[PingReplyDetails (RTT)]] | RTT = Round Trip Time: الرسالة راحت ورجعت في قد إيه |

ليه ٢٦٧ ملّي ثانية مرة، وجربته بعدها بدقايق طلع ٥٤؟ الـ RTT بيتغير مع زحمة الشبكة في اللحظة دي، فرقم واحد مش حكم. والـ IP نفسه ممكن يتغير بين مرة والتانية لأن جوجل عنده سيرفرات كتير.

---

## ٢. [[-Port 22]]: البورت مفتوح؟

~~~powershell
Test-NetConnection 203.0.113.10 -Port 22
~~~

[[203.0.113.10]] من رينج عناوين محجوز للأمثلة في الكتب (اسمه TEST-NET-3)، فمش هيرد على حد. حط مكانه IP سيرفرك. ومع [[-Port]] الأمر بيحاول يعمل **اتصال TCP** كامل على البورت ده، يعني نفس اللي SSH أو المتصفح بيعمله في أول ثانية، ويقفله على طول.

بورت **22** هو بورت SSH الافتراضي. لو الاتصال اتعمل:

~~~text الشكل لو البورت مفتوح
RemotePort       : 22
TcpTestSucceeded : True
~~~

وجربت بورت مفيش عليه حاجة (1 على جهازي نفسه) عشان تشوف شكل الفشل:

~~~powershell
Test-NetConnection 127.0.0.1 -Port 1
~~~

~~~text الناتج
WARNING: TCP connect to (127.0.0.1 : 1) failed

ComputerName           : 127.0.0.1
RemoteAddress          : 127.0.0.1
RemotePort             : 1
InterfaceAlias         : Loopback Pseudo-Interface 1
SourceAddress          : 127.0.0.1
PingSucceeded          : True
PingReplyDetails (RTT) : 0 ms
TcpTestSucceeded       : False
~~~

بص على السطرين الأخيرين مع بعض: [[PingSucceeded : True]] و [[TcpTestSucceeded : False]]. يعني **الجهاز شغال، بس محدش بيسمع على البورت**. ده بالظبط الفرق اللي الدرس عايزك تفهمه: لما الـ TCP يفشل اعرف الأول هل الـ ping نجح.

---

## ٣. [[Test-NetConnection localhost -Port 5432]]: قاعدة البيانات عندك

[[localhost]] اسم معناه «الجهاز ده نفسه». و **5432** البورت الافتراضي بتاع PostgreSQL. على جهاز كان شغال عليه Postgres:

~~~text الناتج
ComputerName     : localhost
RemoteAddress    : ::1
RemotePort       : 5432
InterfaceAlias   : Loopback Pseudo-Interface 1
SourceAddress    : ::1
TcpTestSucceeded : True
~~~

ليه [[RemoteAddress : ::1]] مش 127.0.0.1؟ [[::1]] هو localhost بتاع IPv6، وويندوز بيجرّبه الأول. و [[Loopback Pseudo-Interface 1]] كارت وهمي جوه ويندوز للاتصالات اللي مش طالعة من الجهاز. ومفيش هنا سطر Ping لأن مع [[-Port]] على localhost الأمر بيعرض نتيجة الـ TCP بس.

---

## تقرا False إزاي

| PingSucceeded | TcpTestSucceeded | غالبًا معناها |
|---|---|---|
| True | True | كله تمام، المشكلة في الكود أو الإعدادات |
| True | False | الجهاز شغال، والبرنامج مش شغال على البورت أو firewall قافله |
| False | True | السيرفر قافل الـ ping بس، والبورت شغال (ده عادي في السيرفرات) |
| False | False | العنوان غلط، أو الجهاز مقفول، أو firewall قافل كل حاجة |

---

## نفس الحكاية على الأنظمة التانية

[[Test-NetConnection]] موجود في ويندوز بس (جاي من موديول [[NetTCPIP]]، واختصاره [[tnc]] بيتعرّف مع الموديول). و PowerShell 7 فيه بديل شغال على أي نظام:

~~~powershell
Test-Connection 127.0.0.1 -TcpPort 5432
~~~

~~~text الناتج
True
~~~

| السؤال | ويندوز | PowerShell 7 أي نظام | لينكس والماك |
|---|---|---|---|
| بيرد؟ | [[Test-NetConnection host]] | [[Test-Connection host]] | [[ping -c 4 host]] |
| البورت مفتوح؟ | [[Test-NetConnection host -Port 22]] | [[Test-Connection host -TcpPort 22]] | [[nc -zv host 22]] |

---

## ٤. [[Test-Connection]] في PowerShell 7: ping بالـ parameters

[[Test-Connection]] هو ping بتاع PowerShell، وفي 7 بقى بيعمل traceroute وفحص بورت كمان. المعمل على الجهاز نفسه بس ([[localhost]] و [[::1]] و [[127.0.0.1]])، والبورت [[8765]] عليه سيرفر تجارب شغال:

~~~powershell
Test-Connection -TargetName localhost -Count 1 | ForEach-Object { "$($_.DisplayAddress) $($_.Status)" }
Test-Connection -TargetName localhost -Count 1 -IPv4 | ForEach-Object { "$($_.Destination) IPv4 $($_.Status)" }
Test-Connection -TargetName ::1 -Count 2 -Delay 1 -BufferSize 64 | ForEach-Object { "$($_.Ping) $($_.Status) $($_.BufferSize)" }
$t = Test-Connection -TargetName ::1 -Traceroute -MaxHops 3
"$(@($t).Count) result(s), hop $(@($t)[-1].Hop) $(@($t)[-1].Status)"
Test-Connection -TargetName 127.0.0.1 -TcpPort 8765 -Detailed | ForEach-Object { "$($_.Target):$($_.Port) $($_.Status)" }
Test-Connection -TargetName 127.0.0.1 -TcpPort 8799 -Detailed | ForEach-Object { "$($_.Target):$($_.Port) $($_.Status)" }
Test-Connection -TargetName 127.0.0.1 -TcpPort 8765
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
::1 Success
localhost IPv4 TimedOut
1 Success 64
2 Success 64
3 result(s), hop 1 Success
127.0.0.1:8765 Success
127.0.0.1:8799 ConnectionRefused
True
~~~

السطر التاني فيه درس مهم: على الجهاز ده الـ ping على IPv4 متقفل (حتى [[ping.exe -n 1 127.0.0.1]] قال [[Lost = 1 (100% loss)]])، و IPv6 شغال. يعني **[[TimedOut]] مش معناها إن الجهاز واقع**: ممكن firewall قافل ICMP بس. علشان كده السطور الأخيرة بتسأل عن بورت TCP، وده بيعدّي حتى لو الـ ping متقفل.

في Windows PowerShell 5.1 [[Test-Connection]] أمر قديم مختلف: بياخد [[-ComputerName]] بدل [[-TargetName]]، ومفيهوش [[-IPv4]] ولا [[-Traceroute]] ولا [[-MaxHops]] ولا [[-TcpPort]] ولا [[-Detailed]] (طلعت parameters النسخة دي بـ [[(Get-Command Test-Connection).Parameters.Keys]]). في 5.1 استخدم [[Test-NetConnection]] للبورت والـ traceroute.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Test-Connection -TargetName localhost]] | الجهاز اللي بتعمله ping، اسم أو IP. ده اللي بيتملي لما تكتبه من غير اسم | كل مرة تستخدم الأمر. اكتب الاسم صريح في السكربتات عشان اللي يقرا يفهم كل قيمة رايحة فين |
| [[Test-Connection -IPv4]] | يجبره يستخدم IPv4. من غيره [[localhost]] اتحوّل لـ [[::1]] (IPv6) ونجح، ومعاه اتبعت على IPv4 ووقف | تفرق مشكلة في IPv4 بس عن مشكلة في الجهاز كله. وفيه [[-IPv6]] للعكس |
| [[Test-Connection -Delay 1]] | الثواني بين كل ping واللي بعده (الافتراضي 1) | مراقبة بطيئة: ping كل 5 ثواني لمدة طويلة |
| [[Test-Connection -BufferSize 64]] | حجم البيانات في كل ping بالبايت (الافتراضي 32) | تختبر هل الحزم الكبيرة بتعدّي، لما مواقع تفتح ومواقع لأ |
| [[Test-Connection -Traceroute]] | بيوريك كل جهاز (hop) في الطريق للهدف. كل hop بيتجرب 3 مرات، فـ [[::1]] (hop واحد) رجّع 3 نتايج | النت بطيء: البطء عند الراوتر عندك ولا بعيد؟ |
| [[Test-Connection -MaxHops 3]] | أقصى عدد hops. لو الهدف أبعد، بيقف بـ [[Number of hops required to reach host exceeds MaxHops (3).]] | تبص على أول كام خطوة بس في الطريق |
| [[Test-Connection -TcpPort 8765 -Detailed]] | [[-TcpPort]] بيجرب يفتح اتصال TCP بدل ping. لوحده بيرجّع [[True]] أو [[False]]، ومع [[-Detailed]] بيرجّع object فيه [[Status]]: [[Success]] أو [[ConnectionRefused]] (مفيش برنامج على البورت) | تعرف ليه الاتصال فشل: البورت مقفول ولا الجهاز مش بيرد خالص |

---

## الخلاصة

~~~text
من غير -Port     ping بس       PingSucceeded
مع -Port 22      اتصال TCP     TcpTestSucceeded
Ping True + TCP False   الجهاز شغال والبورت محدش عليه
~~~`,
          lines: [
            R`من غير [[-Port]] بيعمل ping (ICMP) للسيرفر وبيطبع: الاسم، والـ IP اللي اتحل له ([[RemoteAddress]])، وكارت الشبكة اللي خرج منه، و [[PingSucceeded]]. سيرفرات كتير بتقفل الـ ping بفايروول، فـ False هنا مش معناها أكيد إن الموقع واقع.`,
            R`[[-Port 22]] بيجرّب يفتح اتصال TCP على البورت ده بدل الـ ping. [[TcpTestSucceeded : True]] يعني فيه برنامج بيسمع والطريق مفتوح (زي [[nc -zv]])، و False يعني يا البورت مقفول، يا فايروول في السكة، يا السيرفر مش موجود. استخدمه تتأكد إن SSH مفتوح قبل ما تحاول تدخل.`,
            R`نفس الاختبار على جهازك: [[localhost]] هو جهازك نفسه، و 5432 بورت PostgreSQL الافتراضي. True يعني قاعدة البيانات شغالة وبتسمع؛ False يعني الخدمة واقفة أو بتسمع على بورت تاني.`,
          ],
          sol: R`[[Test-NetConnection IP -Port 22]] بيطبع [[ComputerName]] و [[RemoteAddress]] و [[RemotePort : 22]] وفي الآخر [[TcpTestSucceeded : True]] لو البورت مفتوح. اعمل نفس الحكاية مع [[-Port 443]].

لو البورت مقفول أو فيه firewall، هيطبع [[WARNING: TCP connect to (IP : 443) failed]] و [[TcpTestSucceeded : False]]، وممكن ياخد ثواني قبل ما يرد. False ممكن معناها إن مفيش حاجة شغالة على البورت ده (مثلًا Nginx مش شغال على 443) مش بس firewall. و Test-NetConnection موجود على ويندوز بس؛ في PowerShell 7 على أي نظام فيه [[Test-Connection IP -TcpPort 22]].`
        },
        {
          cmd: "Invoke-RestMethod",
          title: "كلّم API",
          desc: "[[irm]] اختصار، وبيحوّل JSON لـ object لوحده. في Windows PowerShell 5 كلمة [[curl]] alias لـ Invoke-WebRequest، فاكتب [[curl.exe]] لو عايز curl الحقيقي. وفي 5.1 ضيف [[-UseBasicParsing]] لـ Invoke-WebRequest عشان ميطلعلكش تحذير أمان يوقف السكربت، و [[$ProgressPreference = 'SilentlyContinue']] عشان التحميل ميبقاش بطيء جدًا.",
          example: R`$u = irm https://api.github.com/users/octocat
$u.public_repos
Invoke-RestMethod -Uri http://localhost:3000/api/users -Method Post -ContentType "application/json" -Body '{"name":"test"}'
Invoke-WebRequest https://example.com/file.zip -OutFile file.zip`,
          try: "هات بيانات GitHub بتاعك واطبع عدد الـ repos.",
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** [[(irm https://api.github.com/users/octocat).public_repos]].`, done: R`رقم واحد، ونفس الرقم في صفحة octocat على GitHub. وتقدر تكتب [[.login]] أو [[.created_at]] من غير ما تفك JSON بإيدك.`, sol: R`~~~powershell
(irm https://api.github.com/users/octocat).public_repos
$u = irm https://api.github.com/users/octocat
$u.login; $u.created_at
~~~

~~~text الناتج (7.7)
8
octocat
01/25/2011 18:44:36
~~~

**ليه:** [[irm]] = [[Invoke-RestMethod]]: بيبعت الطلب، ولو الرد JSON بيحوّله لـ object على طول، فتكتب [[.public_repos]] زي أي خاصية. لاحظ [[created_at]]: 7 حوّل النص لـ [[DateTime]] لوحده وعرضه بصيغة الجهاز، و 5.1 سابه نص زي ما هو [[2011-01-25T18:44:36Z]]. فلو هتقارن تواريخ في سكربت للاتنين، حوّل بنفسك: [[[datetime]$u.created_at]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** امسك 404: [[try { irm https://api.github.com/users/no-such-user-zz9q8 } catch { [int]$_.Exception.Response.StatusCode; $_.Exception.GetType().Name }]].`, done: R`بيطبع [[404]] في النسختين، بس نوع الـ exception مختلف: [[HttpResponseException]] في 7 و [[WebException]] في 5.1. فلو بتمسك نوع معيّن في catch، السكربت مش هيشتغل نفس الشكل في الاتنين.`, sol: R`~~~powershell
try { irm https://api.github.com/users/no-such-user-zz9q8 } catch { [int]$_.Exception.Response.StatusCode; $_.Exception.GetType().Name }
~~~

~~~text الناتج في 7.7
404
HttpResponseException
~~~

~~~text الناتج في 5.1
404
WebException
~~~

**ليه:** [[irm]] بيعتبر أي رد 4xx أو 5xx error، فلازم [[try/catch]]. الرد نفسه جوه [[$_.Exception.Response]]، و [[[int]]] بيحوّل [[NotFound]] لـ 404. 7 مبني على [[HttpClient]] فالـ exception نوعه [[Microsoft.PowerShell.Commands.HttpResponseException]]، و 5.1 على [[WebRequest]] القديم فنوعه [[System.Net.WebException]]. فـ [[catch [System.Net.WebException] { }]] هيمسك في 5.1 بس. الآمن للاتنين: [[catch { }]] عادي وتقرا [[.Response.StatusCode]].` },
            { lvl: 'تحدي', t: R`**ابني:** ابعت POST بـ JSON مبني من hashtable: [[$r = irm https://httpbin.org/post -Method Post -ContentType 'application/json' -Body (@{ name = 'test' } | ConvertTo-Json)]] واقرا [[$r.json.name]]. ولو في 7 جرّب [[-SkipHttpErrorCheck -StatusCodeVariable sc]] على الـ 404 اللي فات.`, done: R`[[$r.json.name]] بيطبع [[test]] (السيرفر رجّعلك اللي بعته). وفي 7 [[$sc]] بيبقى [[404]] من غير catch، وفي 5.1 الـ parameters دي مش موجودة أصلًا.`, sol: R`~~~powershell
$r = irm https://httpbin.org/post -Method Post -ContentType 'application/json' -Body (@{ name = 'test' } | ConvertTo-Json)
$r.json.name
# 7 بس:
$x = irm https://api.github.com/users/no-such-user-zz9q8 -SkipHttpErrorCheck -StatusCodeVariable sc
"$sc $($x.message)"
~~~

~~~text الناتج (7.7)
test
404 Not Found
~~~

~~~text الناتج في 5.1 (أول سطر test، والجزء التاني)
A parameter cannot be found that matches parameter name 'SkipHttpErrorCheck'.
~~~

**ليه:** httpbin.org بيرجّعلك اللي بعته في [[json]]، فده بيأكد إن الـ body اتبعت JSON صح. [[ConvertTo-Json]] بيحوّل الـ hashtable لنص JSON، و [[-ContentType]] بيقول للسيرفر يقراه كـ JSON. و [[-SkipHttpErrorCheck]] (7.0+) بيخلّي 404 رد عادي مش error، و [[-StatusCodeVariable sc]] بيحط الكود في [[$sc]] (من غير [[$]] في الاسم). والرد [[message]] جه من GitHub نفسه.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[irm https://api.github.com/search/repositories?q=powershell&per_page=3]] من غير علامات تنصيص. شغّله في 5.1 وفي 7، وصلّحه.`, done: R`5.1 بيرفض قبل ما يبعت حاجة: [[The ampersand (&) character is not allowed.]]. و 7 أخطر: [[&]] بتشغّل اللي قبلها كـ background job، والباقي [[per_page=3]] بيطلع [[is not recognized]]. والتصليح علامات تنصيص حوالين الـ URL كله، والناتج فيه [[items]].`, sol: R`**الشكل الغلط** (من التوثيق والرسايل اللي في الدرس؛ ماشغّلناهوش في 7 لأن الـ [[&]] بتشغّل نص الأمر كـ background job):

~~~powershell
irm https://api.github.com/search/repositories?q=powershell&per_page=3
~~~

5.1 بيرفض السطر وهو بيقراه ([[The ampersand (&) character is not allowed.]])، و 7 بيعتبر [[&]] آخر الأمر = شغّله في الخلفية، والباقي [[per_page=3]] أمر لوحده مش موجود.

**التصليح:**

~~~powershell
$r = irm 'https://api.github.com/search/repositories?q=powershell&per_page=3'
"items=$(@($r.items).Count) total>0=$($r.total_count -gt 0)"
~~~

~~~text الناتج (7.7 و 5.1)
items=3 total>0=True
~~~

**ليه:** [[&]] في PowerShell ليها معنى (تشغيل أمر، أو background في 7)، وعلامات التنصيص بتخلّي الـ URL كله نص واحد. القاعدة: أي URL فيه [[?]] أو [[&]] حطه بين single quotes. ولو فيه متغيرات: [["https://api.github.com/users/$user/repos?per_page=100"]] بين double quotes.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** نفس الـ URL [[https://api.github.com/users/octocat]] بـ [[Invoke-RestMethod]] وبـ [[Invoke-WebRequest -UseBasicParsing]]: اطبع [[.GetType().Name]] لكل واحد، و [[.StatusCode]] للتاني. وبعدين جرّب [[Invoke-WebRequest]] من غير [[-UseBasicParsing]] في 5.1.`, done: R`irm رجّع [[PSCustomObject]] (البيانات نفسها)، و iwr رجّع [[BasicHtmlWebResponseObject]] فيه [[StatusCode]] [[200]] و [[Content]] نص JSON لسه محتاج [[ConvertFrom-Json]]. و 5.1 من غير UseBasicParsing وقع بـ [[Object reference not set to an instance of an object.]] على ويندوز 11.`, sol: R`~~~powershell
$a = irm https://api.github.com/users/octocat
$b = Invoke-WebRequest https://api.github.com/users/octocat -UseBasicParsing
$a.GetType().Name; $b.GetType().Name; $b.StatusCode; $b.Content.GetType().Name
($b.Content | ConvertFrom-Json).login
~~~

~~~text الناتج (7.7 و 5.1)
PSCustomObject
BasicHtmlWebResponseObject
200
String
octocat
~~~

~~~text 5.1 من غير -UseBasicParsing (ويندوز 11)
Invoke-WebRequest : Object reference not set to an instance of an object.
~~~

**ليه:** [[irm]] بيرجّع البيانات بس، و [[iwr]] بيرجّع الرد كله: [[StatusCode]] و [[Headers]] و [[Content]] (نص). استخدم [[iwr]] لما تحتاج الكود أو الـ headers (مشروع uptime في الوحدة دي)، و [[irm]] لما تحتاج البيانات. وفي 5.1، [[iwr]] من غير [[-UseBasicParsing]] بيحاول يستخدم محرك Internet Explorer عشان يفك الـ HTML، و IE مش موجود في ويندوز 11، فبيقع. في 7 [[-UseBasicParsing]] ملوش تأثير (دايمًا basic)، فاكتبه دايمًا لو السكربت للاتنين.` },
          ],
          deep: {
            why: R`بتختبر API عملته، أو سكربت محتاج يجيب بيانات من GitHub أو يبعت رسالة لـ webhook. Invoke-RestMethod زي curl، بس الرد JSON بيرجع object على طول تقرا منه بالنقطة من غير jq.`,
            how: R`[[Invoke-RestMethod]] بيبعت HTTP request ولو الرد JSON بيحوّله تلقائيًا لـ object. مش محتاج ConvertFrom-Json.

[[-Method POST]] و[[-Body ($body | ConvertTo-Json)]] و[[-Headers @{Authorization="Bearer ..."}]] و[[-ContentType "application/json"]] هم اللي بتستخدمهم أكتر.

[[Invoke-WebRequest]] بديل أقل تلقائية: بيرجع object بيه StatusCode والـ Content كـ string، محتاج تحوّله يدويًا. أحسن لو محتاج headers أو status code.`,
            when: "اختبار API. سكربت بيجيب بيانات من API. ديبلوي بيتريجر webhook.",
            mistakes: "نسيان -ContentType مع POST بـ JSON. ومع APIs بتستخدم HTTPS وشهادة self-signed بيطلع error، حلها [[-SkipCertificateCheck]] في PowerShell 7."
          },
          teach: R`## الأول: يعني إيه «تكلّم API»؟

API على النت عنوان (URL) بتبعتله طلب HTTP، وهو يرد عليك بداتا، غالبًا بصيغة JSON (نص منظم بأقواس [[{ }]] ومفاتيح وقيم). [[Invoke-RestMethod]] بيبعت الطلب، ولو الرد JSON بيحوّله لوحده لـ object تقرا منه بالنقطة. المثال ٤ سطور: نجيب داتا، نقرا منها، نبعت داتا، وننزّل ملف.

اتشغّل على PowerShell 7.6 على ويندوز.

---

## ١. [[$u = irm https://api.github.com/users/octocat]]

### [[irm]]

اختصار (alias) لـ [[Invoke-RestMethod]]. جربت [[Get-Alias irm]] وطلع [[irm -> Invoke-RestMethod]].

### اللينك

[[https://api.github.com/users/octocat]] عنوان في API بتاع GitHub بيرجع بيانات يوزر اسمه octocat (يوزر تجريبي بتاع GitHub نفسه). من غير [[-Method]] الطلب بيبقى **GET**، يعني «هاتلي».

### [[$u =]]

بنخزن الرد في متغير اسمه [[$u]] عشان نقرا منه أكتر من مرة من غير ما نبعت الطلب تاني.

~~~powershell
$u | Select-Object login, name, public_repos, followers
~~~

~~~text الناتج
login        : octocat
name         : The Octocat
public_repos : 8
followers    : 24446
~~~

الرد الحقيقي فيه خانات أكتر بكتير، و [[Select-Object]] اختار ٤ بس. ونوعه:

~~~powershell
$u.GetType().Name
~~~

~~~text الناتج
PSCustomObject
~~~

يعني الـ JSON اتحوّل object، مش نص. ده الفرق الكبير عن [[curl]] في bash اللي بيديك نص وتحتاج [[jq]] عشان تقراه.

---

## ٢. [[$u.public_repos]]

النقطة معناها «هات الخانة اللي اسمها كذا»:

~~~text الناتج
8
~~~

ده عدد الـ repos العامة بتاعة octocat.

---

## ٣. طلب POST بـ JSON

~~~powershell
Invoke-RestMethod -Uri http://localhost:3000/api/users -Method Post -ContentType "application/json" -Body '{"name":"test"}'
~~~

| الحتة | معناها |
|---|---|
| [[-Uri]] | العنوان. هنا سيرفر على جهازك على بورت 3000 |
| [[-Method Post]] | نوع الطلب: POST يعني «خد الداتا دي» (بتستخدمه عشان تضيف حاجة) |
| [[-ContentType "application/json"]] | بيقول للسيرفر «الداتا اللي باعتها JSON» |
| [[-Body '{"name":"test"}']] | الداتا نفسها. علامات التنصيص الفردية عشان الـ double quotes اللي جوه تفضل زي ما هي |

عشان أجرّبه بجد شغّلت سيرفر node صغير على 3000 بيرجّع اللي وصله:

~~~text الناتج
method      : POST
url         : /api/users
contentType : application/json
got         : @{name=test}
id          : 7
~~~

السيرفر شاف POST، والـ Content-Type، والـ JSON اتقري صح. و [[@{name=test}]] ده شكل PowerShell لما يعرض object جوه object. وأي API حقيقي بيرجع حاجة زي الـ [[id]] للحاجة اللي اتعملت.

---

## ٤. [[Invoke-WebRequest ... -OutFile file.zip]]: نزّل ملف

[[Invoke-RestMethod]] بيفهم الرد ويحوّله. لكن لو عايز الملف زي ما هو على الديسك، [[Invoke-WebRequest]] (اختصاره [[iwr]]) مع [[-OutFile]] اسم الملف اللي هيتحفظ.

[[example.com/file.zip]] في المثال مكان ملف وهمي. جربته فعلًا فرجع:

~~~text الناتج
Response status code does not indicate success: 404 (Not Found).
~~~

يعني الملف مش موجود على السيرفر، ومفيش ملف اتعمل عندي. وجربت على صفحة موجودة:

~~~powershell
Invoke-WebRequest https://example.com -OutFile page.html
~~~

الأمر مطبعش حاجة خالص (مع [[-OutFile]] مبيرجعش ناتج)، والملف اتعمل بحجم 577 بايت.

---

## ٥. parameters الـ API في PowerShell 7: الأخطاء، وإعادة المحاولة، والصفحات، والدخول

المعمل ده شغال على سيرفر تجارب صغير على جهازك ([[127.0.0.1:8765]] عادي و [[8766]] بشهادة self-signed). كل route بيعمل حاجة واحدة: [[/fail]] بيرجّع 500، و [[/retry]] بيفشل مرتين وبعدين ينجح، و [[/slow]] بيستنى 3 ثواني، و [[/page]] بيرجّع 3 صفحات مربوطة بـ header اسمه [[Link]]، و [[/auth]] محتاج يوزر وباسورد:

~~~js lab-server.js (شغّله بـ node lab-server.js في نافذة لوحده، وسيبه شغال)
const http = require('http'), https = require('https'), fs = require('fs');
let hits = 0;
function app(req, res) {
  const u = new URL(req.url, 'http://x'); let body = '';
  req.on('data', c => body += c); req.on('end', () => {
    const json = (code, o, h = {}) => { res.writeHead(code, { 'Content-Type': 'application/json', ...h }); res.end(JSON.stringify(o)); };
    switch (u.pathname) {
      case '/json': return json(200, { ok: true, http: req.httpVersion });
      case '/slow': return setTimeout(() => json(200, { ok: 'late' }), 3000);
      case '/fail': return json(500, { error: 'db down' });
      case '/retry': hits++; return hits % 3 ? json(503, { try: hits }) : json(200, { ok: 'after ' + hits });
      case '/reset': hits = 0; return json(200, { hits });
      case '/page': { const n = +u.searchParams.get('n') || 1; const h = n < 3 ? { Link: $__bt<http://127.0.0.1:8765/page?n=$__{n + 1}>; rel="next"$__bt } : {}; return json(200, [{ page: n }], h); }
      case '/echo': return json(200, { method: req.method, type: req.headers['content-type'] || '', ifmatch: req.headers['if-match'] || '', body });
      case '/auth': { const a = req.headers.authorization || ''; if (a !== 'Basic ' + Buffer.from('student:lab-pass').toString('base64')) return json(401, { error: 'login' }, { 'WWW-Authenticate': 'Basic realm="lab"' }); return json(200, { user: 'student' }); }
      case '/login': return json(200, { ok: 'in' }, { 'Set-Cookie': 'sid=abc123; Path=/' });
      case '/me': return json(200, { cookie: req.headers.cookie || 'none' });
      case '/file': res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('report line 1\nreport line 2\n');
      default: return json(404, { error: 'nope' });
    }
  });
}
http.createServer(app).listen(8765, '127.0.0.1');
https.createServer({ key: fs.readFileSync('key.pem'), cert: fs.readFileSync('cert.pem') }, app).listen(8766, '127.0.0.1');
console.log('up');
~~~

الشهادة اللي بيستخدمها البورت [[8766]] اتعملت مرة واحدة في نفس الفولدر بـ [[openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 2 -subj "/CN=localhost"]] (في Git Bash اكتب قبله [[MSYS_NO_PATHCONV=1]] عشان Git Bash ميحوّلش [[/CN=localhost]] لمسار ويندوز، وده اللي حصل في أول محاولة: [[subject name is expected to be in the format /type0=value0...]]). وبعدين في نافذة PowerShell تانية:

~~~powershell
$u = 'http://127.0.0.1:8765'
Invoke-RestMethod "$u/reset" | Out-Null
try { Invoke-RestMethod "$u/fail" -ErrorAction Stop } catch { "error: $($_.Exception.Response.StatusCode.value__)" }
$r = Invoke-RestMethod "$u/fail" -SkipHttpErrorCheck -StatusCodeVariable code
"$code $($r.error)"
(Invoke-RestMethod "$u/retry" -MaximumRetryCount 3 -RetryIntervalSec 1).ok
try { Invoke-RestMethod "$u/slow" -ConnectionTimeoutSeconds 1 -ErrorAction Stop } catch { $_.Exception.GetType().Name }
(Invoke-RestMethod "$u/page" -FollowRelLink | ForEach-Object { $_ }).page -join ','
(Invoke-RestMethod "$u/page" -FollowRelLink -MaximumFollowRelLink 2 | ForEach-Object { $_ }).page -join ','
Invoke-RestMethod "$u/file" -OutFile report.txt; Get-Content report.txt
(Invoke-RestMethod "$u/echo" -Method Post -Form @{ name = 'api' }).type -replace ';.*'
$cred = [pscredential]::new('student', (ConvertTo-SecureString 'lab-pass' -AsPlainText -Force))
try { Invoke-RestMethod "$u/auth" -Credential $cred -ErrorAction Stop } catch { $_.FullyQualifiedErrorId -replace ',.*' }
(Invoke-RestMethod "$u/auth" -Credential $cred -Authentication Basic -AllowUnencryptedAuthentication).user
(Invoke-RestMethod "$u/echo" -Headers @{ 'If-Match' = '12345' } -SkipHeaderValidation).ifmatch
try { Invoke-RestMethod "$u/echo" -Headers @{ 'If-Match' = '12345' } -ErrorAction Stop } catch { $_.Exception.Message }
(Invoke-RestMethod "$u/json" -HttpVersion 1.0).http
try { Invoke-RestMethod 'https://127.0.0.1:8766/json' -ErrorAction Stop } catch { $_.Exception.GetType().Name }
(Invoke-RestMethod 'https://127.0.0.1:8766/json' -SkipCertificateCheck).ok
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
error: 500
500 db down
after 3
TaskCanceledException
1,2,3
1,2
report line 1
report line 2
multipart/form-data
WebCmdletAllowUnencryptedAuthenticationRequiredException
student
12345
The format of value '12345' is invalid.
1.0
HttpRequestException
True
~~~

في Windows PowerShell 5.1 أغلب الـ parameters دي مش موجودة: [[-SkipHttpErrorCheck]] و [[-StatusCodeVariable]] و [[-MaximumRetryCount]] و [[-ConnectionTimeoutSeconds]] و [[-FollowRelLink]] و [[-Form]] و [[-HttpVersion]] و [[-SkipCertificateCheck]] و [[-SkipHeaderValidation]] (اتأكدت بـ [[(Get-Command Invoke-RestMethod).Parameters.ContainsKey(...)]] فطلعت كلها [[False]]). اللي موجود واشتغل: [[-OutFile]] نفس الملف، و [[-TimeoutSec 1]] (الاسم القديم) طلّع [[The operation has timed out.]]، و [[-Credential]] اشتغل على http من غير ما يعترض ([[student]])، و [[If-Match]] من غير علامات تنصيص اتبعت من غير ما يرفضه.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Invoke-RestMethod -SkipHttpErrorCheck]] | رد 4xx أو 5xx مبقاش error: بيرجّع الـ body عادي ([[db down]]) بدل ما يرمي exception | API بيرجّع تفاصيل الخطأ في الـ JSON وانت عايز تقراها |
| [[Invoke-RestMethod -StatusCodeVariable code]] | بيحط رقم الحالة ([[500]]) في متغير اسمه [[code]] (من غير [[$]] في الاسم) | مع [[-SkipHttpErrorCheck]]: تقرر بالرقم، 404 غير 500 |
| [[Invoke-RestMethod -MaximumRetryCount 3]] | لو الرد خطأ (زي 503) بيحاول تاني لحد 3 مرات، و [[-RetryIntervalSec 1]] بيستنى ثانية بين كل محاولة. [[/retry]] نجح في المحاولة التالتة | سيرفرات بتقع لحظات أو بتقولك «استنى»، زي rate limits |
| [[Invoke-RestMethod -ConnectionTimeoutSeconds 1]] | أقصى وقت يستنى الرد. [[/slow]] بياخد 3 فوقع بـ [[TaskCanceledException]]. اسمه القديم [[-TimeoutSec]] ولسه شغال | سكربت مراقبة: سيرفر مبيردش خالص لازم يتحسب واقع، مش يعلّق السكربت |
| [[Invoke-RestMethod -FollowRelLink]] | لو الرد فيه header [[Link]] بـ [[rel="next"]] بيجيب الصفحة اللي بعدها لوحده لحد الآخر، فجاب 3 صفحات | APIs بتقسم النتايج صفحات، زي GitHub |
| [[Invoke-RestMethod -MaximumFollowRelLink 2]] | حد أقصى لعدد الصفحات: جاب 2 بس | API فيه آلاف الصفحات وانت عايز أول شوية |
| [[Invoke-RestMethod -OutFile report.txt]] | بيحفظ الرد في ملف بدل ما يرجّعه | تنزّل ملف أو تقرير |
| [[Invoke-RestMethod -Form @{ name = 'api' }]] | بيبعت البيانات زي فورم HTML ([[multipart/form-data]])، وتقدر تحط ملف كقيمة ([[Get-Item]]) فيترفع | رفع ملفات لـ API |
| [[Invoke-RestMethod -Credential $cred]] | يوزر وباسورد. على [[http]] PowerShell 7 رفض يبعتهم ([[WebCmdletAllowUnencryptedAuthenticationRequiredException]]) لأنهم هيتبعتوا مكشوفين، واشتغل بس مع [[-Authentication Basic -AllowUnencryptedAuthentication]] | APIs داخلية بـ Basic auth. على [[https]] مش محتاج [[-AllowUnencryptedAuthentication]] |
| [[Invoke-RestMethod -SkipHeaderValidation]] | PowerShell 7 بيتأكد إن قيم الـ headers مكتوبة صح، فـ [[If-Match]] من غير علامات تنصيص اترفض ([[The format of value '12345' is invalid.]]). ده بيعدّيها زي ما هي | API قديم مستني header بشكل مش مظبوط حسب المعيار |
| [[Invoke-RestMethod -Headers @{ 'If-Match' = '12345' }]] | headers زيادة مع الطلب كـ hashtable: الاسم والقيمة. السيرفر رجّع القيمة اللي وصلته ([[12345]]) | توكن API ([[@{ Authorization = "Bearer $token" }]])، أو header بيطلبه السيرفر زي [[If-Match]] و [[Accept]] |
| [[Invoke-RestMethod -HttpVersion 1.0]] | نسخة HTTP اللي الطلب بيتبعت بيها. السيرفر شاف [[1.0]] | سيرفر بيرفض نسخ معينة، أو عايز تجرب [[2.0]] مع سيرفر بيدعمها |
| [[Invoke-RestMethod -SkipCertificateCheck]] | بيقبل شهادة HTTPS حتى لو مش موثوقة. من غيره وقع بـ [[HttpRequestException]] | سيرفر تجارب أو جهاز في الشبكة الداخلية بشهادة self-signed. **متستخدموش مع مواقع النت**: بيقفل الحماية اللي بتأكدلك إنك بتكلم الموقع الحقيقي |

## ٦. [[Invoke-WebRequest]] بالأسماء: الرد كامل، والـ body، والجلسة

[[Invoke-RestMethod]] بيرجّعلك البيانات بس. [[Invoke-WebRequest]] بيرجّع الرد كله: رقم الحالة والـ headers والمحتوى كنص. على نفس سيرفر التجارب:

~~~powershell
$u = 'http://127.0.0.1:8765'
$r = Invoke-WebRequest -Uri "$u/json" -UseBasicParsing
"$($r.StatusCode) $($r.Headers['Content-Type']) $($r.Content)"
$r = Invoke-WebRequest -Uri "$u/echo" -Method Post -Body '{"name":"api"}' -ContentType 'application/json' -UseBasicParsing
($r.Content | ConvertFrom-Json).body
$r = Invoke-WebRequest -Uri "$u/echo" -Headers @{ 'X-Team' = 'core' } -UseBasicParsing
$r.StatusCode
Invoke-WebRequest -Uri "$u/login" -SessionVariable s -UseBasicParsing | Out-Null
(Invoke-WebRequest -Uri "$u/me" -WebSession $s -UseBasicParsing).Content
(Invoke-WebRequest -Uri "$u/me" -UseBasicParsing).Content
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
200 application/json {"ok":true,"http":"1.1"}
{"name":"api"}
200
{"cookie":"sid=abc123"}
{"cookie":"none"}
~~~

وده اللي في PowerShell 7 بس:

~~~powershell
$u = 'http://127.0.0.1:8765'
(Invoke-WebRequest -Uri "$u/fail" -SkipHttpErrorCheck).StatusCode
'hello' | Set-Content up.txt
$r = Invoke-WebRequest -Uri "$u/echo" -Method Post -Form @{ name = 'api'; file = Get-Item up.txt }
(($r.Content | ConvertFrom-Json).body -split "$__btr?$__btn" | Where-Object { $_ -match 'name=|filename=|^hello' }) -join ' / '
((Invoke-WebRequest -Uri "$u/json" -HttpVersion 1.0).Content | ConvertFrom-Json).http
(Invoke-WebRequest -Uri "$u/echo" -Headers @{ 'If-Match' = '12345' } -SkipHeaderValidation).StatusCode
try { Invoke-WebRequest -Uri "$u/slow" -ConnectionTimeoutSeconds 1 -ErrorAction Stop } catch { $_.Exception.GetType().Name }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
500
Content-Disposition: form-data; name=file; filename=up.txt; filename*=utf-8''up.txt / hello / Content-Disposition: form-data; name=name
1.0
200
TaskCanceledException
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Invoke-WebRequest -Uri "$u/json"]] | العنوان اللي هيتطلب، بالـ [[http://]] أو [[https://]]. ده اللي بيتملي لما تكتبه من غير اسم | أي طلب. اكتبه بالاسم في السكربتات عشان السطر الطويل يتقري |
| [[Invoke-WebRequest -UseBasicParsing]] | في 5.1 من غيره [[Invoke-WebRequest]] بيستخدم محرك Internet Explorer عشان يحلل الـ HTML، وده ممكن يقع على أجهزة مفيهاش IE أو لسه مفتحتهوش. في 7 ملوش أي تأثير (موجود عشان السكربتات القديمة) | أي سكربت لازم يشتغل على 5.1 |
| [[Invoke-WebRequest -Method Post]] | نوع الطلب: [[Get]] (الافتراضي) و [[Post]] و [[Put]] و [[Delete]]... | تبعت بيانات أو تمسح حاجة |
| [[Invoke-WebRequest -Body '{"name":"api"}']] | المحتوى اللي بيتبعت مع الطلب، ومعاه [[-ContentType]] يقول نوعه. السيرفر رجّعه زي ما هو | POST أو PUT بـ JSON |
| [[Invoke-WebRequest -Headers @{ 'X-Team' = 'core' }]] | headers زيادة مع الطلب | توكن API ([[Authorization]])، أو header بيطلبه السيرفر |
| [[Invoke-WebRequest -WebSession $s]] | بيستخدم جلسة فيها الـ cookies من طلب قبله ([[-SessionVariable s]] عملها وقت [[/login]]). من غيرها [[/me]] قال [[none]] | مواقع بتدخلها مرة وبعدين تطلب صفحات بنفس الجلسة |
| [[Invoke-WebRequest -SkipHttpErrorCheck]] | رد 500 مبقاش error فقريت [[StatusCode]] نفسه. PowerShell 7 بس | سكربت مراقبة بيكتب رقم الحالة أيًا كان |
| [[Invoke-WebRequest -Form @{ ... }]] | فورم [[multipart]]: السيرفر استلم جزء [[name]] وجزء [[file]] فيه اسم الملف ومحتواه ([[hello]]). PowerShell 7 بس | رفع ملف لموقع أو API بيستقبل فورم، زي رفع صورة أو تقرير |
| [[Invoke-WebRequest -HttpVersion 1.0]] | نسخة HTTP اللي الطلب بيتبعت بيها، والسيرفر هنا شاف [[1.0]]. PowerShell 7 بس | سيرفر قديم بيرفض نسخ أحدث، أو تجرب [[2.0]] مع سيرفر بيدعمها |
| [[Invoke-WebRequest -SkipHeaderValidation]] | بيبعت الـ header زي ما هو حتى لو مش مكتوب حسب المعيار ([[If-Match]] من غير تنصيص اتقبل ورجع [[200]]). PowerShell 7 بس | API قديم مستني header بشكل غلط حسب المعيار |
| [[Invoke-WebRequest -ConnectionTimeoutSeconds 1]] | أقصى وقت انتظار، و [[/slow]] وقع بـ [[TaskCanceledException]]. في 5.1 اسمه [[-TimeoutSec]] | سكربت مراقبة: سيرفر مبيردش لازم يتحسب واقع بسرعة بدل ما يعلّق السكربت |

## ملخص

| السطر | بيعمل إيه | زي إيه في bash |
|---|---|---|
| [[irm URL]] | GET والـ JSON يبقى object | [[curl URL]] وبعده [[jq]] |
| [[$u.public_repos]] | اقرا خانة | [[jq .public_repos]] |
| [[-Method Post -Body ...]] | ابعت داتا | [[curl -X POST -d ...]] |
| [[iwr URL -OutFile f]] | نزّل ملف | [[curl -o f URL]] |

> في Windows PowerShell 5.1 كلمة [[curl]] لوحدها alias لـ [[Invoke-WebRequest]] (جربتها: [[(Get-Alias curl).Definition]] طلع [[Invoke-WebRequest]])، فلو عايز curl الحقيقي اكتب [[curl.exe]].

---

## الخلاصة

[[Invoke-RestMethod]] للـ APIs (الرد يبقى object)، و [[Invoke-WebRequest -OutFile]] للملفات. ومع POST بـ JSON متنساش [[-ContentType "application/json"]].`,
          lines: [
            "[[irm]] اختصار Invoke-RestMethod: هات بيانات يوزر، والـ JSON بيتحول object لوحده.",
            "اقرا حقل منه على طول.",
            "طلب POST بـ JSON (زي curl -X POST -d).",
            "نزّل ملف واحفظه (زي wget)."
          ],
          sol: R`[[(irm https://api.github.com/users/YOUR_NAME).public_repos]] بيطبع رقم زي [[12]]. الـ API بيرجع JSON و irm بيحوله لـ PSCustomObject على طول، فبتوصل للقيمة بالنقطة. جربت نفس الفكرة على سيرفر محلي بيرجع JSON فيه public_repos بـ 8، فطلع [[8]] ونوع الناتج PSCustomObject.

الرقم ده الـ repos العامة بس، الـ private مش محسوبة. لو طلعلك [[Not Found]] يبقى اسم المستخدم غلط. ولو [[API rate limit exceeded]] يبقى عملت أكتر من 60 طلب في الساعة من غير توكن، استنى شوية.`
        },
        {
          cmd: "ssh / scp",
          title: "موجودين في ويندوز 10 و 11",
          desc: R`ويندوز 10 و 11 جايين بـ OpenSSH client مبني جوّاهم، فـ [[ssh]] و [[scp]] و [[ssh-keygen]] نفس أوامر لينكس بالظبط ومن غير PuTTY. [[ssh-keygen -t ed25519]] بيعمل زوج مفاتيح من النوع ed25519 (الأحدث والأنصح)، وبيحفظهم في [[$HOME\.ssh]]: [[id_ed25519]] (الخاص، متبعتهوش لحد) و [[id_ed25519.pub]] (العام، ده اللي بيتحط على السيرفر).

[[ssh root@203.0.113.10]] يعني ادخل على السيرفر ده باليوزر root (الـ [[@]] بتفصل اليوزر عن العنوان). و [[scp]] بينسخ ملف: المصدر الأول ([[.\dist.zip]] من جهازك)، والهدف بالشكل [[user@server:/path]]، والنقطتين [[:]] بتفصل السيرفر عن المسار اللي عليه.

الفرق الوحيد عن لينكس: مفيش [[ssh-copy-id]]، فالمفتاح العام بتنقله بإيدك (الحل في «جرّب»). ولو [[ssh]] مش موجود، سطّب OpenSSH Client من Settings، Optional features.`,
          example: R`ssh-keygen -t ed25519
ssh root@203.0.113.10
scp .\dist.zip root@203.0.113.10:/var/www/`,
          try: "ادخل سيرفرك من PowerShell مباشرة.",
          practice: [
            { lvl: 'سريع', t: R`[[ssh -V]] و [[(Get-Command ssh).Source]].`, done: R`سطر بيبدأ بـ [[OpenSSH_]] ومعاه رقم النسخة، والمسار بيقولك أنهي ssh بيشتغل (اللي جاي مع ويندوز في [[System32\OpenSSH]] أو اللي جاي مع Git).`, sol: R`~~~powershell
ssh -V
(Get-Command ssh).Source
~~~

~~~text الناتج (7.7 و 5.1)
OpenSSH_for_Windows_9.5p2, LibreSSL 3.8.2
C:\WINDOWS\System32\OpenSSH\ssh.exe
~~~

**ليه:** [[-V]] (كبيرة) بيطبع النسخة ويخرج من غير اتصال. ويندوز 10 و 11 جايين بـ OpenSSH client جاهز في [[System32\OpenSSH]]. ولو عندك Git for Windows، فيه ssh تاني في [[C:\Program Files\Git\usr\bin]]، وأنهي واحد بيشتغل حسب ترتيب الـ PATH. ده مهم لأن مفاتيح [[ssh-agent]] بتاعة ويندوز مش بيشوفها ssh بتاع Git والعكس.` },
            { lvl: 'تطبيق', t: R`اعمل مفتاح تجريبي في فولدر lab مش في [[.ssh]]: [[ssh-keygen -t ed25519 -f .\test_key -C 'test@lab']] (اضغط Enter مرتين للباسورد)، وبعدين [[ssh-keygen -lf .\test_key.pub]].`, done: R`فيه ملفين [[test_key]] و [[test_key.pub]]، والـ pub بيبدأ بـ [[ssh-ed25519]]، و [[-lf]] بيطبع سطر فيه [[256 SHA256:]] والـ comment و [[(ED25519)]]. وخد بالك: [[-N '']] في 5.1 بيشيل الـ argument الفاضي: لو في النص بيطلع [[Too many arguments.]]، ولو في الآخر [[option requires an argument -- N]]. فسيبه يسألك، أو استخدم 7.`, sol: R`~~~powershell
ssh-keygen -t ed25519 -f .\test_key -C 'test@lab'
# Enter مرتين (من غير باسورد، للتجربة بس)
ssh-keygen -lf .\test_key.pub
Get-Content .\test_key.pub
~~~

~~~text الناتج (7.7 و 5.1؛ المفتاح والبصمة بيتغيّروا كل مرة)
256 SHA256:<fingerprint> test@lab (ED25519)
ssh-ed25519 <key> test@lab
~~~

**ليه:** [[-t ed25519]] نوع المفتاح الحديث والقصير، و [[-f]] مكان الملف (هنا في الـ lab عشان منلمسش [[~\.ssh]] بتاعك)، و [[-C]] تعليق بيتكتب في آخر المفتاح العام. الملف من غير امتداد هو المفتاح **الخاص** (مايتبعتش لحد)، و [[.pub]] العام اللي بيتحط على السيرفر. [[-lf]] بيطبع البصمة: ٢٥٦ bit و SHA256، وده اللي بتقارنه لما سيرفر يسألك «are you sure».

**فخ [[-N '']] (اتجرّب):** في 7 [[-N '']] شغال (المفتاح اتعمل من غير سؤال). في 5.1 الـ argument الفاضي بيتشال: [[ssh-keygen -t ed25519 -N '' -f .\k3 -C x]] طلّع [[Too many arguments.]]، ولو [[-N '']] آخر حاجة طلّع [[option requires an argument -- N]]. في الحالتين ولا ملف اتعمل.

امسح ملفات التجربة بعدها: [[Remove-Item .\test_key*]].` },
            { lvl: 'تحدي', t: R`اعرف ssh هيعمل إيه قبل ما يتصل: [[ssh -G 203.0.113.10]] بيطبع الإعدادات النهائية من غير اتصال. ودوّر فيها على [[user]] و [[port]] و [[identityfile]].`, done: R`فيه سطر [[hostname 203.0.113.10]] و [[port 22]]، و [[user]] قيمته اسم يوزر ويندوز بتاعك (لأنك ماكتبتش [[root@]])، و [[identityfile]] فيه المفاتيح اللي هيجرّبها بالترتيب. ولو كتبت [[root@203.0.113.10]] السطر بيتغيّر لـ [[user root]].`, sol: R`~~~powershell
ssh -G 203.0.113.10 | Select-String '^(hostname|port|user|identityfile) '
ssh -G root@203.0.113.10 | Select-String '^user '
~~~

~~~text الناتج (7.7 و 5.1؛ اسم اليوزر اتغيّر)
user student
hostname 203.0.113.10
port 22
identityfile ~/.ssh/id_rsa
identityfile ~/.ssh/id_ecdsa
identityfile ~/.ssh/id_ecdsa_sk
identityfile ~/.ssh/id_ed25519
identityfile ~/.ssh/id_ed25519_sk
identityfile ~/.ssh/id_xmss
identityfile ~/.ssh/id_dsa

user root
~~~

**ليه:** [[-G]] بيطبع الإعدادات النهائية بعد ما يقرا [[~/.ssh/config]] والقيم الافتراضية، ويخرج من غير ما يتصل. [[user]] = يوزر ويندوز لأنك ماكتبتش [[user@]]، وده أشهر سبب لـ «Permission denied» أول مرة. و [[identityfile]] المفاتيح اللي هيجرّبها بالترتيب لو موجودة. لو عندك [[Host]] في الـ config، [[ssh -G اسمه]] بيوريك هل الإعدادات بتاعته اتطبقت فعلًا. ([[203.0.113.10]] عنوان توثيق محجوز للأمثلة.)` },
          ],
          deep: {
            why: R`ويندوز ١٠ و ١١ فيهم SSH client مبني جوه (OpenSSH)، فبتدخل سيرفرات لينكس وترفع ملفات من PowerShell على طول من غير PuTTY ولا WinSCP.`,
            how: R`نفس أوامر SSH بالظبط زي Linux: [[ssh user@server]]، [[scp file user@server:/path]].

المفاتيح بتتحفظ في [[~/.ssh/]] زي Linux. [[ssh-keygen]] بيشتغل. [[ssh-copy-id]] ممكن مش موجودة بس تقدر تعمل نفس الحاجة يدويًا: تنسخ محتوى [[~/.ssh/id_rsa.pub]] وتلزقه في [[~/.ssh/authorized_keys]] على السيرفر.

المفاتيح المحفوظة في Windows Credential Manager أو بـ [[ssh-agent]] مش محتاج تدخل passphrase كل مرة.`,
            when: "الدخول على سيرفرات لينكس من ويندوز بدون PuTTY. نقل ملفات لسيرفر.",
            mistakes: "permissions على ملف المفتاح الخاص: على ويندوز المفروض يكون بـ Full Control لصاحبه بس. لو SSH رفض المفتاح، بص على permissions."
          },
          teach: R`## الأول: ٣ أوامر، كل واحد ليه شغلانة

[[ssh-keygen]] بيعمل مفتاح، و [[ssh]] بيدخلك على سيرفر، و [[scp]] بينسخ ملف للسيرفر. التلاتة جايين مع ويندوز 10 و 11 في فولدر [[C:\WINDOWS\System32\OpenSSH\]]:

~~~powershell
ssh -V
~~~

~~~text الناتج
OpenSSH_for_Windows_9.5p2, LibreSSL 3.8.2
~~~

عشان أجرّب بجد من غير سيرفر حقيقي، شغّلت سيرفر SSH جوه container أوبونتو 24.04 على بورت 2222 في جهازي، فهتلاقي في الناتج [[-p 2222]] و [[127.0.0.1]]. على سيرفرك الحقيقي البورت 22 فمش محتاج [[-p]].

---

## ١. [[ssh-keygen -t ed25519]]

### الأجزاء

- [[ssh-keygen]]: SSH key generator، بيعمل **زوج مفاتيح**: واحد خاص (private) فاضل عندك، وواحد عام (public) بتحطه على السيرفر.
- [[-t]]: اختصار type، نوع المفتاح.
- [[ed25519]]: نوع حديث، مفتاحه قصير وآمن. القديم اسمه rsa وكان بيحتاج مفاتيح أطول بكتير.

### الأسئلة اللي هتطلعلك

أول سؤال (ده من تشغيل حقيقي):

~~~text الناتج
Generating public/private ed25519 key pair.
Enter file in which to save the key (C:\Users\ali/.ssh/id_ed25519):
~~~

اضغط Enter عشان المكان الافتراضي. وبعده بيسألك على passphrase (باسورد للمفتاح نفسه، لو حد سرق الملف ميعرفش يستخدمه)، و Enter فاضي يعني من غير.

وفي الآخر بيطبع حاجة زي دي (المفتاح ده اتعمل في فولدر تجربة):

~~~text الناتج
The key fingerprint is:
SHA256:HICm4AYXbbZ4w3o8QBBguuAgjDbG8nY6z36OHDhpMiI ali@laptop
~~~

الـ **fingerprint** بصمة قصيرة للمفتاح تقارن بيها من غير ما تقرا المفتاح كله. والملفين:

~~~text الملفات
id_ed25519        444 بايت   الخاص: متبعتهوش لحد
id_ed25519.pub     93 بايت   العام: ده اللي بيتحط على السيرفر
~~~

والعام سطر واحد شكله كده:

~~~text id_ed25519.pub
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIMkduIw5rxn9U7Ho5ZnYZqjrZ0YGkXvn8zplXuMLntVr ali@laptop
~~~

نوع المفتاح، وبعدين المفتاح نفسه، وبعدين تعليق (غالبًا اسمك واسم الجهاز).

---

## ٢. [[ssh root@203.0.113.10]]

- [[root]]: اليوزر اللي هتدخل بيه على السيرفر.
- [[@]]: بتفصل اليوزر عن العنوان.
- [[203.0.113.10]]: عنوان للأمثلة، حط مكانه IP سيرفرك.

أول مرة بتدخل سيرفر، ssh مبيعرفوش، فبيسألك تأكد إنه هو (The authenticity of host ... can't be established) وتكتب [[yes]]، فيحفظ بصمته في ملف [[known_hosts]]:

~~~text الناتج
Warning: Permanently added '[127.0.0.1]:2222' (ED25519) to the list of known hosts.
~~~

ولما بعتّ أمر للسيرفر بدل ما أفتح shell:

~~~powershell
ssh -p 2222 root@127.0.0.1 "whoami; hostname; uname -sr"
~~~

~~~text الناتج
root
3869262c1f68
Linux 6.6.87.2-microsoft-standard-WSL2
~~~

الأوامر اتنفذت **على السيرفر**: اليوزر root، واسم الجهاز (هنا رقم الـ container)، والنظام لينكس. من غير الأمر اللي بين علامات التنصيص بتاخد shell على السيرفر، و [[exit]] يرجعك PowerShell.

ولو المفتاح العام مش على السيرفر:

~~~text الناتج
root@127.0.0.1: Permission denied (publickey,password).
~~~

اللي بين القوسين الطرق اللي السيرفر بيقبلها: مفتاح أو باسورد.

---

## ٣. [[scp .\dist.zip root@203.0.113.10:/var/www/]]

[[scp]] = secure copy. الشكل: **المصدر الأول وبعده الهدف**.

| الحتة | معناها |
|---|---|
| [[.\dist.zip]] | الملف من الفولدر الحالي على جهازك |
| [[root@203.0.113.10]] | اليوزر والسيرفر زي ssh |
| [[:]] | بتفصل السيرفر عن المسار اللي عليه |
| [[/var/www/]] | الفولدر على السيرفر |

جربته على السيرفر التجريبي وبعدين بصيت عليه:

~~~text الناتج
-rw-r--r-- 1 root root 1002 Oct  6 06:41 dist.zip
~~~

[[scp]] مطبعش حاجة لما نجح، والـ exit code كان 0. وخلي بالك: في scp البورت بـ [[-P]] كابيتال، وفي ssh بـ [[-p]] سمول.

---

## نفس الأوامر في كل الأنظمة

| | ويندوز 10/11 | لينكس والماك |
|---|---|---|
| مفتاح | [[ssh-keygen -t ed25519]] | نفسه |
| مكان المفاتيح | [[$HOME\.ssh]] | [[~/.ssh]] |
| دخول | [[ssh user@host]] | نفسه |
| نسخ | [[scp file user@host:/path]] | نفسه |
| نقل المفتاح العام | بإيدك (الحل في «جرّب») | [[ssh-copy-id user@host]] |

## الخلاصة

~~~text
ssh-keygen   اعمل المفتاحين مرة واحدة
ssh          ادخل (أو نفّذ أمر) على السيرفر
scp          انسخ: من الأول، لـ التاني، و : بين السيرفر والمسار
~~~`,
          lines: [
            R`[[ssh-keygen]] بيعمل زوج مفاتيح: private بيفضل عندك ومحدش يشوفه، و public بتحطه على السيرفر. [[-t ed25519]] نوع المفتاح، وده الأحدث والأقصر والأأمن من rsa. هيسألك على مكان الحفظ (Enter يحفظه في [[.ssh]] جوه فولدرك) وعلى passphrase تحمي المفتاح. OpenSSH جاي مع ويندوز 10 و 11، فنفس الأمر زي لينكس.`,
            R`[[ssh]] بيفتح ترمنال على السيرفر: [[root]] اسم اليوزر هناك، و [[203.0.113.10]] عنوان السيرفر. أول مرة هيسألك تثق في بصمة السيرفر (اكتب yes) وبيحفظها في [[known_hosts]]. بعد كده أي أمر تكتبه بيتنفّذ على السيرفر لحد ما تكتب [[exit]].`,
            R`[[scp]] بينسخ ملفات على SSH: الأول المصدر ([[.\dist.zip]] من جهازك)، والتاني الهدف بالشكل [[يوزر@سيرفر:مسار]]. النقطتين [[:]] هي اللي بتقول إن المسار على السيرفر مش عندك. ولو [[/var/www/]] مش موجود أو اليوزر مش من حقه يكتب فيه، النسخ بيفشل.`,
          ],
          sol: R`أول مرة [[ssh root@IP]] هيسألك [[The authenticity of host ... can't be established.]] ومعاه fingerprint، اكتب [[yes]]، وبعدها الـ prompt يبقى بتاع السيرفر زي [[root@server:~#]]. [[exit]] يرجعك PowerShell.

لو قالك [[ssh : The term 'ssh' is not recognized]] يبقى OpenSSH Client مش متسطب: من Settings، Optional features، OpenSSH Client. ولو [[Permission denied (publickey)]] يبقى المفتاح العام مش في السيرفر، وويندوز مفيهوش [[ssh-copy-id]]، فابعته كده: [[type $HOME\.ssh\id_ed25519.pub | ssh root@IP "cat >> ~/.ssh/authorized_keys"]] (محتاج باسورد أو دخول تاني للسيرفر).`
        }
      ]
    }
]);
