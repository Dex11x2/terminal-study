// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "العمليات والخدمات",
      l: 2,
      n: "",
      projects: [
        { lvl: 'صغير', t: R`مين ماسك البورت ده`, what: R`سطر بياخد رقم بورت ويطبع اسم البرنامج و PID بتاعه: [[Get-Process -Id (Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess]]. جرّبه على listener تجريبي ([[TcpListener]] زي تمرين الدرس) قبل ما تجرّبه على سيرفر حقيقي. من درس «مين ماسك البورت».`, done: R`وانت مشغّل الـ listener، السطر بيطبع اسم PowerShell بتاعك و Id بيساوي [[$PID]]، وبعد [[$l.Stop()]] بيطلع error فيه [[No matching MSFT_NetTCPConnection objects found]].`, sol: R`**هتشوف إيه:** اسم البرنامج و PID بتاعه من رقم البورت.

~~~powershell
$l = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 45871); $l.Start()
Get-Process -Id (Get-NetTCPConnection -LocalPort 45871 -State Listen).OwningProcess
$l.Stop()
Get-Process -Id (Get-NetTCPConnection -LocalPort 45871 -State Listen).OwningProcess
~~~

~~~text الناتج (7.7؛ اختصرت سطر Get-Process للاسم والمقارنة بـ $PID)
pwsh me=True
Get-NetTCPConnection: No matching MSFT_NetTCPConnection objects found by CIM query ...
~~~

**كل حتة بتعمل إيه:** الجزء اللي جوه القوسين بيتنفّذ الأول ويطلّع رقم العملية ([[OwningProcess]])، والرقم ده بيروح لـ [[Get-Process -Id]]. بعد [[Stop()]] الجزء الجوّاني نفسه بيقع، فالـ error من [[Get-NetTCPConnection]] مش من [[Get-Process]]. على مشروع Node حقيقي غيّر 45871 لـ 3000. و [[Stop-Process]] **مش** جزء من السطر: الأول تعرف مين، وبعدين تقرر.` },
        { lvl: 'صغير', t: R`افتح شغلك بأمر واحد`, what: R`سطور بتفتح كل اللي بتحتاجه للشغل: فولدر المشروع في Explorer ([[ii]])، والمحرر ([[Start-Process code -ArgumentList .]] لو عندك VS Code)، وصفحة الـ localhost والـ repo في المتصفح ([[Start-Process]] بلينك). من درس «شغّل حاجة».`, done: R`بتلزق السطور في نافذة جديدة وكل حاجة بتتفتح، والنافذة مش بتستنى أي برنامج يتقفل (رجعلك الـ prompt على طول).`, sol: R`**هتشوف إيه:** كل حاجة بتتفتح والـ prompt يرجعلك على طول.

~~~powershell start-work.ps1
$proj = 'C:\Users\student\code\shop'      # غيّره لمشروعك
Set-Location $proj
ii $proj                                    # Explorer
if (Get-Command code -ErrorAction SilentlyContinue) { Start-Process code -ArgumentList . }
Start-Process 'http://localhost:3000'
Start-Process 'https://github.com/'
~~~

**اللي اتجرّب:** فتح البرامج على شاشة جهاز التجربة مينفعش في تشغيل أوتوماتيك، فاتجرّب بـ [[$WhatIfPreference = $true]] في 7.7:

~~~text الناتج (7.7)
What if: Performing the operation "Invoke Item" on target "Item: C:\Users\student\lab".
What if: Performing the operation "Start-Process" on target "C:\Users\student\AppData\Local\Programs\Microsoft VS Code\bin\code.cmd .".
What if: Performing the operation "Start-Process" on target "http://localhost:3000 ".
~~~

**فخ اتشاف وإحنا بنجرّب:** في 5.1 [[Start-Process]] **ملوش** [[-WhatIf]] (اتأكدنا: [[(Get-Command Start-Process).Parameters.ContainsKey('WhatIf')]] رجّع False)، فـ [[$WhatIfPreference]] اتجاهل وVS Code والمتصفح **اتفتحوا فعلًا**. يعني [[-WhatIf]] بيحميك بس مع الأوامر اللي بتدعمه؛ اتأكد الأول قبل ما تعتمد عليه.

**كل حتة بتعمل إيه:** [[ii]] = [[Invoke-Item]] (افتح بالبرنامج الافتراضي، والفولدر بيفتح في Explorer). [[code]] على الـ PATH اسمه [[code.cmd]]، و [[Start-Process]] بيلاقيه. والـ if عشان السكربت ميقعش عند حد معندوش VS Code. ولأن [[Start-Process]] مبيستناش، كل البرامج بتتفتح جنب بعض والسكربت بيخلص في ثانية.` },
        { lvl: 'متوسط', t: R`شغّل وانتظر واعرف النتيجة`, what: R`سطور بتشغّل أمر طويل (build أو test، أو [[pwsh -NoProfile -Command 'Start-Sleep 3; exit 1']] كتجربة) مرة بـ [[Start-Process -Wait -PassThru]] ومرة بـ [[&]]، وفي الحالتين بتطبع OK أو FAIL حسب الـ exit code ([[.ExitCode]] و [[$LASTEXITCODE]]). من دروس «شغّل حاجة» و «&».`, done: R`مع [[exit 1]] الطريقتين بيطبعوا FAIL، ومع [[exit 0]] بيطبعوا OK، وتقدر تقول إمتى تستخدم أنهي واحدة (نافذة منفصلة ولا نفس النافذة).`, sol: R`**هتشوف إيه:** نفس الحكم (OK أو FAIL) بالطريقتين.

~~~powershell run-check.ps1
foreach ($code in 1, 0) {
    $cmd = "Start-Sleep 3; exit $code"
    $p = Start-Process pwsh -ArgumentList '-NoProfile', '-Command', $cmd -Wait -PassThru -WindowStyle Hidden
    if ($p.ExitCode -eq 0) { "Start-Process: OK" } else { "Start-Process: FAIL ($($p.ExitCode))" }
    & pwsh -NoProfile -Command $cmd
    if ($LASTEXITCODE -eq 0) { "&: OK" } else { "&: FAIL ($LASTEXITCODE)" }
}
~~~

~~~text الناتج (7.7 و 5.1)
Start-Process: FAIL (1)
&: FAIL (1)
Start-Process: OK
&: OK
~~~

**إمتى أنهي واحدة:**
- [[&]]: الأمر بيشتغل في نفس النافذة، وناتجه بيظهر قدامك (أو تحطه في متغير)، والكود في [[$LASTEXITCODE]]. ده الاختيار العادي لـ [[npm run build]] و [[npm test]] و [[git]].
- [[Start-Process -Wait -PassThru]]: لما تحتاج نافذة منفصلة، أو تشغيل كأدمن ([[-Verb RunAs]])، أو تحويل الناتج لملفات بـ [[-RedirectStandardOutput]]، أو برنامج GUI. والكود في [[.ExitCode]].` },
        { lvl: 'متوسط', t: R`خدمات المفروض شغالة ومش شغالة`, what: R`لستة الخدمات اللي [[StartType]] بتاعها [[Automatic]] و [[Status]] مش [[Running]]، بـ [[Where-Object]] وصدّرها CSV بالاسم و DisplayName. قراية بس: متشغّلش ولا خدمة. من درس «خدمات ويندوز» ووحدة الـ Pipeline.`, done: R`الـ CSV كل صف فيه Automatic و Stopped، وعدد الصفوف بيساوي [[.Count]] بتاع نفس الفلتر في الترمنال (ممكن يبقى صفر، وده طبيعي).`, sol: R`**هتشوف إيه:** CSV كل صف فيه Automatic و Stopped، وعدده = عدد الفلتر.

~~~powershell auto-stopped.ps1
$bad = Get-Service |
    Where-Object { $_.StartType -eq 'Automatic' -and $_.Status -ne 'Running' } |
    Select-Object Name, DisplayName, Status, StartType
$bad | Export-Csv auto-stopped.csv -NoTypeInformation
$rows = Import-Csv auto-stopped.csv
"rows=$(@($rows).Count) filter=$(@($bad).Count)"
"all Automatic+Stopped: $(@($rows | Where-Object { $_.StartType -ne 'Automatic' -or $_.Status -ne 'Stopped' }).Count -eq 0)"
~~~

~~~text الناتج (جهاز التجربة، 7.7؛ في 5.1 كانوا ١٣ لأن خدمة اشتغلت أو وقفت بين التشغيلتين)
rows=12 filter=12
all Automatic+Stopped: True
~~~

**ليه:** [[Select-Object]] قبل [[Export-Csv]] عشان الـ CSV فيه الأعمدة المفيدة بس (من غيره [[Get-Service]] بيصدّر عشرات الخصايص). والفحص التاني بيقرا الـ CSV ويدوّر على أي صف مخالف: صفر مخالف = True. الـ enum [[Status]] بيتكتب في الـ CSV كاسمه ([[Stopped]])، فالمقارنة بالنص بعد [[Import-Csv]] شغالة. ممكن العدد يتغيّر من دقيقة للتانية لأن خدمات بتشتغل وتقف لوحدها، فقارن الملف بالترمنال في نفس الوقت.` },
        { lvl: 'كبير', t: R`dev-up و dev-down`, what: R`سكربتين لسيرفر التطوير: [[dev-up.ps1]] بيشوف البورت فاضي ([[Get-NetTCPConnection]])، ولو مشغول بيطبع مين ماسكه ويقف (من غير ما يقتل حاجة)، ولو فاضي بيشغّل السيرفر بـ [[Start-Process -PassThru]] ويحفظ الـ PID في [[.dev.pid]]، ويستنى لحد البورت ما يبقى Listen (لحد ١٠ ثواني) وإلا يقول فشل. ولو [[.dev.pid]] موجود والعملية لسه شغالة بيقول «شغال بالفعل» من غير ما يشغّل نسخة تانية. و [[dev-down.ps1]] بيقفل الـ PID اللي في الملف بس ويمسح الملف. كل خطوة سطر في [[dev.log]]. بيجمع الوحدة دي مع «ملفات وفولدرات» و «قراءة وكتابة».`, done: R`[[dev-up]] مرتين ورا بعض: التانية بتقول «شغال بالفعل» وعدد العمليات زي ما هو. [[dev-down]] بيقفلها و [[Get-NetTCPConnection]] على البورت بيطلع error. ولو برنامج تاني ماسك البورت، [[dev-up]] بيطبع اسمه ويخرج بكود غير صفر ومبيقفلوش.`, ext: R`خلّي البورت والأمر في ملف [[dev.json]] لكل مشروع، وزوّد [[dev-status]] بيقول شغال ولا لأ ومن امتى، وخلّي [[dev-up]] يفتح المتصفح على الصفحة أول ما البورت يبقى Listen.`, sol: R`**هتشوف إيه:** تشغيل مرة واحدة بس، وقفل اللي شغّلته بس، ورفض لو حد تاني ماسك البورت.

في التجربة «السيرفر» سكربت [[server.ps1]] بيفتح [[TcpListener]] على البورت بعد ثانيتين (زي سيرفر حقيقي بياخد وقت). في مشروعك غيّر سطر [[Start-Process]] لـ [[npm run dev]] أو [[node server.js]].

~~~powershell server.ps1
param([int]$Port = 45880)
$l = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
Start-Sleep 2   # زي سيرفر حقيقي بياخد وقت لحد ما يفتح البورت
$l.Start()
while ($true) { if ($l.Pending()) { $c = $l.AcceptTcpClient(); $c.Close() }; Start-Sleep -Milliseconds 200 }
~~~

~~~powershell dev-up.ps1
# dev-up.ps1: شغّل سيرفر التطوير لو البورت فاضي
param([int]$Port = 45880, [string]$PidFile = '.dev.pid', [string]$Log = 'dev.log')
function Log($m) { Add-Content $Log ('{0:s} up   {1}' -f (Get-Date), $m) -Encoding utf8; $m }
if (Test-Path $PidFile) {
    $old = Get-Process -Id ([int](Get-Content $PidFile)) -ErrorAction SilentlyContinue
    if ($old) { Log "شغال بالفعل (PID $($old.Id))"; exit 0 }
    Remove-Item $PidFile
}
$busy = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
if ($busy) {
    $who = Get-Process -Id $busy.OwningProcess -ErrorAction SilentlyContinue
    Log "البورت $Port مشغول بـ $($who.ProcessName) (PID $($busy.OwningProcess)). مش هقفله."
    exit 3
}
$shell = (Get-Process -Id $PID).Path
$p = Start-Process $shell -ArgumentList '-NoProfile', '-File', "$__bt"$PSScriptRoot\server.ps1$__bt"", '-Port', $Port -PassThru -WindowStyle Hidden
Set-Content $PidFile $p.Id
for ($i = 0; $i -lt 20; $i++) {
    Start-Sleep -Milliseconds 500
    if (Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue) { Log "اشتغل على $Port (PID $($p.Id)) بعد $(($i + 1) / 2) ثانية"; exit 0 }
    if ($p.HasExited) { break }
}
Stop-Process -Id $p.Id -ErrorAction SilentlyContinue; Remove-Item $PidFile -ErrorAction SilentlyContinue
Log "فشل: البورت $Port مافتحش في ١٠ ثواني"; exit 1
~~~

~~~powershell dev-down.ps1
# dev-down.ps1: اقفل السيرفر اللي dev-up شغّله بس
param([string]$PidFile = '.dev.pid', [string]$Log = 'dev.log')
function Log($m) { Add-Content $Log ('{0:s} down {1}' -f (Get-Date), $m) -Encoding utf8; $m }
if (-not (Test-Path $PidFile)) { Log 'مفيش .dev.pid: مفيش حاجة أقفلها'; exit 0 }
$id = [int](Get-Content $PidFile)
$p = Get-Process -Id $id -ErrorAction SilentlyContinue
if ($p) { Stop-Process -Id $id; Log "اتقفل PID $id" } else { Log "PID $id كان مقفول أصلًا" }
Remove-Item $PidFile
~~~

~~~text الناتج (7.7؛ 5.1 نفس السطور واسم البرنامج powershell)
> .\dev-up.ps1
اشتغل على 45880 (PID 10296) بعد 1.5 ثانية
> .\dev-up.ps1
شغال بالفعل (PID 10296)
(عدد عمليات server.ps1 قبل التشغيلة التانية وبعدها: 1 و 1)
> .\dev-down.ps1
اتقفل PID 10296
> Get-NetTCPConnection -LocalPort 45880 -State Listen
Get-NetTCPConnection: No matching MSFT_NetTCPConnection objects found ...
> (برنامج تاني فتح البورت) .\dev-up.ps1; $LASTEXITCODE
البورت 45880 مشغول بـ pwsh (PID <رقم النافذة التانية>). مش هقفله.
3
~~~

و [[dev.log]] فيه سطر لكل خطوة:

~~~text
<time> up   اشتغل على 45880 (PID <n>) بعد 1.5 ثانية
<time> up   شغال بالفعل (PID <n>)
<time> down اتقفل PID <n>
<time> up   البورت 45880 مشغول بـ pwsh (PID <n>). مش هقفله.
~~~

**كل حتة مهمة:**
- [[.dev.pid]]: الذاكرة الوحيدة بين التشغيلات. و [[dev-down]] بيقفل الرقم اللي فيه بس، فمستحيل يقفل سيرفر حد تاني أو نافذة تانية.
- لو الملف موجود بس العملية ماتت (الجهاز اتقفل مثلًا)، [[dev-up]] بيمسح الملف القديم ويكمل عادي.
- لوب الانتظار: كل نص ثانية يسأل البورت، ٢٠ مرة = ١٠ ثواني. ولو العملية نفسها ماتت ([[HasExited]]) بيوقف بدري بدل ما يستنى للآخر.
- علامات التنصيص حوالين مسار [[server.ps1]] جوه [[-ArgumentList]]: من غيرها أي مسار فيه مسافة بيقع (تمرين [[Start-Process]] في نفس الوحدة).
- الـ PID في الملف هو بتاع [[pwsh]] اللي شغّال السكربت. مع [[npm run dev]] الحقيقي، npm بيفتح [[node]] كعملية ابن، وقفل npm ممكن يسيب node شغال. الحل: شغّل [[node server.js]] مباشرة، أو اقفل صاحب البورت ([[OwningProcess]]) لو هو ابن العملية اللي في الملف.` },
        { lvl: 'كبير', t: R`QA بالصور لموقعك`, what: R`طوّر [[screenshots.ps1]]: لستة الصفحات جاية من ملف [[pages.txt]]، وكل صفحة بتتصوّر بمقاسين (1440 و 540)، وكل صورة بتتفحص: موجودة ولا لأ، وحجمها مش صغير بشكل مريب (صفحة فاضية بتطلع صورة صغيرة جدًا). في الآخر ملخص بعدد OK و FAIL، وسطر لكل صورة في [[shots.log]]، و [[exit 1]] لو فيه FAIL. بيجمع الوحدة دي مع «ملفات وفولدرات» و «قراءة وكتابة».`, done: R`لينك صح بيطلع OK بمقاسين، ولينك لصفحة مش موجودة أو سيرفر واقف بيطلع FAIL وواضح أنهي صفحة، و [[$LASTEXITCODE]] بعدها [[1]]، وتشغيله تاني بيمسح الصور القديمة قبل ما يصوّر.`, ext: R`قارن كل صورة بصورة مرجعية محفوظة (الحجم أو الـ hash بـ [[Get-FileHash]]) وطلّع الصفحات اللي اتغيّرت بس، وزوّد مقاس تابلت، واعمل صفحة HTML فيها كل الصور جنب بعض.`, sol: R`**هتشوف إيه:** صفحة سليمة = OK بمقاسين، صفحة فاضية أو سيرفر واقف = FAIL، و [[exit 1]].

~~~powershell shots-qa.ps1
# shots-qa.ps1: صوّر كل صفحة في pages.txt بمقاسين وافحص الصور
param([string]$Pages = 'pages.txt', [string]$OutDir = 'shots', [int]$MinKB = 10)
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
if (-not (Test-Path $chrome)) { $chrome = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" }
$log = 'shots.log'
Remove-Item $OutDir -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory $OutDir | Out-Null
$sizes = @{ desk = '1440,900'; mob = '540,844' }
$ok = 0; $fail = 0; $i = 0
foreach ($url in Get-Content $Pages | Where-Object { $_.Trim() -and -not $_.StartsWith('#') }) {
    $i++
    foreach ($s in $sizes.Keys | Sort-Object) {
        $out = Join-Path (Resolve-Path $OutDir) ('{0:00}-{1}.png' -f $i, $s)
        $a = @('--headless=new', '--disable-gpu', '--hide-scrollbars', "--user-data-dir=$env:TEMP\shot-profile",
               "--window-size=$($sizes[$s])", '--virtual-time-budget=4000', "--screenshot=$__bt"$out$__bt"", $url)
        Start-Process $chrome -ArgumentList $a -Wait -WindowStyle Hidden
        if (-not (Test-Path $out)) { $state = 'FAIL'; $why = 'no image' }
        elseif ((Get-Item $out).Length -lt $MinKB * 1KB) { $state = 'FAIL'; $why = '{0:N1} KB (too small)' -f ((Get-Item $out).Length / 1KB) }
        else { $state = 'OK'; $why = '{0:N1} KB' -f ((Get-Item $out).Length / 1KB) }
        if ($state -eq 'OK') { $ok++ } else { $fail++ }
        $line = '{0,-4} {1,-4} {2}  {3}' -f $state, $s, $url, $why
        Add-Content $log ('{0:s} {1}' -f (Get-Date), $line)
        if ($state -eq 'OK') { Write-Host $line } else { Write-Host $line -ForegroundColor Red }
    }
}
"OK=$ok FAIL=$fail"
if ($fail) { exit 1 }
~~~

~~~text pages.txt (في التجربة: صفحة متجر، وصفحة فيها عنوان بس، وسيرفر مش شغال)
# صفحات الموقع
file:///C:/Users/student/lab/rich.html
file:///C:/Users/student/lab/thin.html
http://127.0.0.1:45999/
~~~

~~~text الناتج (7.7 و 5.1)
OK   desk file:///C:/Users/student/lab/rich.html  152.8 KB
OK   mob  file:///C:/Users/student/lab/rich.html  89.6 KB
FAIL desk file:///C:/Users/student/lab/thin.html  6.7 KB (too small)
FAIL mob  file:///C:/Users/student/lab/thin.html  4.0 KB (too small)
FAIL desk http://127.0.0.1:45999/  no image
FAIL mob  http://127.0.0.1:45999/  no image
OK=2 FAIL=4
~~~

وبعدها [[$LASTEXITCODE]] = [[1]]. وتشغيلة تانية بصفحة المتجر بس، وفي فولدر [[shots]] ملف قديم [[stale.png]]: الناتج [[OK=2 FAIL=0]] و exit 0، والفولدر فيه [[01-desk.png 01-mob.png]] بس (القديم اتمسح). و [[shots.log]] بقى فيه ٨ سطور (٦ + ٢).

**كل حتة مهمة:**
- سيرفر واقف: Chrome مبيكتبش صورة خالص لما الصفحة مبتفتحش، فـ [[Test-Path]] هو اللي مسكها ([[no image]]). والصفحة الفاضية اتمسكت بالحجم.
- [[Remove-Item $OutDir -Recurse]] في الأول: من غيره صورة قديمة ناجحة كانت هتخلي صفحة واقعة النهارده تبان OK.
- [[Resolve-Path $OutDir]]: Chrome محتاج مسار كامل للصورة، لأنه مبيعرفش انت واقف فين في PowerShell.
- علامات التنصيص حوالين [[--screenshot]]: عشان مسار فيه مسافة (نفس فخ [[-ArgumentList]]).
- السطور اللي بتبدأ بـ [[#]] في [[pages.txt]] تعليقات، والفاضية بتتشال.` },
        { lvl: 'فكرة', t: R`حارس البرامج التقيلة`, what: R`صمّم أداة بتراقب جهازك وتنبّهك: برنامج بياكل رام أكتر من حد انت بتحدده، أو بورت اتفتح فجأة، أو خدمة مهمة ليك وقفت. انت اللي بتحدد إيه المهم وإيه الحدود. قراية وتنبيه بس، من غير ما تقفل حاجة لوحدها.`, done: R`الأداة بتشتغل دقيقة وتطبع التنبيه لما تفتح برنامج تقيل عن قصد، ومبتطبعش حاجة لما الجهاز هادي.`, ext: R`خليها تكتب لوج بالوقت، وتبعتلك إشعار ([[Invoke-RestMethod]] لـ webhook في وحدة الشبكة)، وبعد وحدة المهام المجدولة خليها تشتغل مع بداية الويندوز.`, sol: R`**نسخة نموذجية:** بتراقب ٣ حاجات كل ٥ ثواني لمدة دقيقة، وبتنبّه بس لما حاجة تتغيّر.

~~~powershell guard.ps1
param([int]$RamMB = 1500, [string[]]$Services = @('Spooler'), [int]$Seconds = 60)
$knownPorts = @(Get-NetTCPConnection -State Listen).LocalPort | Sort-Object -Unique
$end = (Get-Date).AddSeconds($Seconds); $warned = @{}
while ((Get-Date) -lt $end) {
    foreach ($p in Get-Process | Where-Object { $_.WorkingSet64 -gt $RamMB * 1MB }) {
        if (-not $warned["ram$($p.Id)"]) { $warned["ram$($p.Id)"] = 1; "{0:T} RAM  {1} ({2}) = {3} MB" -f (Get-Date), $p.Name, $p.Id, [math]::Round($p.WorkingSet64 / 1MB) }
    }
    foreach ($port in @(Get-NetTCPConnection -State Listen).LocalPort | Sort-Object -Unique) {
        if ($port -notin $knownPorts -and -not $warned["port$port"]) { $warned["port$port"] = 1; "{0:T} PORT {1} اتفتح جديد" -f (Get-Date), $port }
    }
    foreach ($s in $Services) {
        $st = (Get-Service $s -ErrorAction SilentlyContinue).Status
        if ($st -ne 'Running' -and -not $warned["svc$s"]) { $warned["svc$s"] = 1; "{0:T} SVC  {1} حالتها {2}" -f (Get-Date), $s, $st }
    }
    Start-Sleep 5
}
~~~

**اتجرّب إزاي:** [[.\guard.ps1 -RamMB 100000 -Seconds 12]] (حد رام عالي جدًا) ومطبعش ولا سطر. وبعدين نفس الأمر و [[Start-Job]] في الخلفية بيفتح listener تجريبي على 45871 بعد ٤ ثواني:

~~~text الناتج (7.7)
7:10:46 AM PORT 45871 اتفتح جديد
~~~

**ليه التصميم ده:**
- قراية بس: مفيش [[Stop-Process]] ولا [[Stop-Service]]. الأداة بتقولك وانت تقرر.
- [[$warned]] hashtable: كل تنبيه بيتطبع **مرة واحدة**، من غيره نفس البرنامج التقيل هيتطبع كل ٥ ثواني.
- البورتات بتتقارن بلستة أول ثانية، فالبورتات اللي كانت مفتوحة أصلًا مش بتعتبر «جديدة».

«خليه بتاعك»: حدود من ملف JSON، أو تنبيه بصوت أو toast، أو تشغيله كل ربع ساعة بـ Task Scheduler (وحدة المهام المجدولة).` },
      ],
      items: [
        {
          cmd: "Get-Process / Stop-Process",
          title: "العمليات",
          desc: R`[[Get-Process]] بيعرض البرامج الشغالة، زي [[ps]] في bash و [[tasklist]] في CMD، واختصاره [[ps]] و [[gps]]. لو كتبت اسم بعده ([[Get-Process node]]) بيجيب العمليات اللي بالاسم ده بس، وكل واحدة ليها [[Id]] (رقم العملية أو PID) و [[CPU]] (ثواني معالج) و [[WS]] (الرام).

[[Stop-Process]] بيقفل عملية، واختصاره [[kill]]. [[-Name node]] بيقفل كل العمليات اللي اسمها node مرة واحدة (من غير .exe)، و [[-Id 1234]] بيقفل عملية واحدة برقمها، وده أدق لو فيه أكتر من نسخة. وهو بيقفل **فورًا** من غير ما البرنامج يلحق يحفظ، زي [[kill -9]] على Linux، حتى من غير [[-Force]] (اتجرّب في 5.1 و 7: العملية ماتت في أقل من ٢٠ ms بكود [[-1]]). و [[-Force]] معناها «متسألنيش»: بتلغي سؤال التأكيد اللي بيظهر لما تقفل عملية مش بتاعتك (حسب الوثائق).

تحذير: Stop-Process مش بيسأل البرنامج «تحب تحفظ؟»، أي شغل مش محفوظ بيضيع. ولو قالك Access is denied، العملية شغالة بصلاحيات أدمن وانت لأ. ولو الاسم مش موجود هيطلع error، فـ [[-ErrorAction SilentlyContinue]] لو مش فارق معاك.`,
          example: R`Get-Process node
Stop-Process -Name node
Stop-Process -Id 1234 -Force`,
          try: "افتح notepad واقفله بـ Stop-Process بالاسم.",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[Get-Process -Id $PID]] في 7 وفي 5.1.`, done: R`الاسم [[pwsh]] في 7 و [[powershell]] في 5.1، والـ Id هو نفسه [[$PID]].`, sol: R`~~~powershell
Get-Process -Id $PID
(Get-Process -Id $PID).ProcessName
(Get-Process -Id $PID).Id -eq $PID
~~~

~~~text الناتج (السطرين الأخيرين)
7.7:  pwsh        True
5.1:  powershell  True
~~~

**ليه:** [[$PID]] متغير تلقائي فيه رقم العملية بتاعة النافذة اللي انت فيها. فـ [[Get-Process -Id $PID]] بيجيب نفسه. PowerShell 7 برنامج اسمه [[pwsh.exe]]، و Windows PowerShell 5.1 اسمه [[powershell.exe]]، والاتنين ممكن يبقوا مفتوحين جنب بعض. ده نفسه أسرع طريقة تعرف انت في أنهي نسخة لو الـ prompt مش باين عليه (والتانية [[$PSVersionTable.PSVersion]]).` },
            { lvl: 'تطبيق', t: R`**مسألة:** شغّل عملية تجريبية: [[$p = Start-Process pwsh -ArgumentList '-NoProfile', '-Command', 'Start-Sleep 60' -WindowStyle Hidden -PassThru]]، واقفلها بـ [[Stop-Process -Id $p.Id]]، وبعدين [[Get-Process -Id $p.Id]].`, done: R`آخر أمر بيطلع [[Cannot find a process with the process identifier]] ومعاه الرقم، يعني العملية دي بالذات اتقفلت وانت متأكد إنك مقفلتش حاجة تانية.`, sol: R`~~~powershell
$p = Start-Process pwsh -ArgumentList '-NoProfile', '-Command', 'Start-Sleep 60' -WindowStyle Hidden -PassThru
$p.HasExited
Stop-Process -Id $p.Id
Get-Process -Id $p.Id
~~~

~~~text الناتج (7.7؛ الرقم بيتغيّر)
False
Get-Process: Cannot find a process with the process identifier 10296.
~~~

**ليه:** [[-PassThru]] بيرجّع object العملية اللي اتفتحت، فمعاك [[$p.Id]] بالظبط. [[Stop-Process -Id]] بيقفل الرقم ده بس، فمستحيل يقفل نافذة pwsh تانية. وبعد القفل [[Get-Process -Id]] بيقول إن الرقم مش موجود: ده التأكيد. في 5.1 نفس الرسالة بالشكل القديم ([[Get-Process : Cannot find a process with the process identifier ...]])، ولو [[pwsh]] مش متسطب عندك اكتب [[powershell]] مكانه.` },
            { lvl: 'تحدي', t: R`**ابني:** سطر بيقول برنامج شغال ولا لأ من غير error: [[if (Get-Process notepad -ErrorAction SilentlyContinue) { 'running' } else { 'not running' }]]. وجرّب [[Stop-Process -Name nosuchproc]] عشان تشوف الـ error اللي بتهرب منه.`, done: R`السطر بيطبع الحالة الصح وانت فاتح notepad وقافله، و [[Stop-Process -Name nosuchproc]] بيطلع [[Cannot find a process with the name "nosuchproc"]].`, sol: R`~~~powershell
if (Get-Process notepad -ErrorAction SilentlyContinue) { 'running' } else { 'not running' }
Stop-Process -Name nosuchproc
~~~

~~~text الناتج (Notepad مقفول، 7.7)
not running
Stop-Process: Cannot find a process with the name "nosuchproc". Verify the process name and call the cmdlet again.
~~~

وبعد ما فتحت Notepad نفس السطر الأول طبع [[running]]، وبعد ما قفلته رجع [[not running]] (7.7 و 5.1).

**ليه:** [[Get-Process notepad]] بيرجّع العمليات لو موجودة، ولا حاجة لو مش موجودة، و [[-ErrorAction SilentlyContinue]] بيخفي الـ error بتاع «مش لاقي». والـ if بيعتبر «فيه حاجة» True و «ولا حاجة» False.

**حاجة اتشافت في التجربة على ويندوز 11:** [[Start-Process notepad -PassThru]] فتح **عمليتين** باسم notepad، و [[Stop-Process -Id $n.Id]] قفل واحدة بس والتانية فضلت (والسطر فضل يقول [[running]]). Notepad الجديد بيسلّم الشغل لعملية تانية. فلو فتحت برنامج من سكربت وعايز تقفله، اتأكد بـ [[Get-Process]] بعد القفل، وماتفترضش إن الـ Id اللي رجعلك هو البرنامج كله.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** أكتر ٥ برامج بتاكل رام دلوقتي، ومعاهم عمود MB مقرّب بدل الـ bytes: [[Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 5 Name, @{ n = 'MB'; e = { [math]::Round($_.WorkingSet64 / 1MB) } }]].`, done: R`٥ سطور، والـ MB نازل من فوق لتحت، وأول اسم هو نفسه اللي فوق في Task Manager لما ترتّب بالـ Memory (الأرقام قريبة مش متطابقة لأن Task Manager بيحسب بطريقة تانية).`, sol: R`~~~powershell
Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 5 Name, @{ n = 'MB'; e = { [math]::Round($_.WorkingSet64 / 1MB) } }
~~~

~~~text الناتج (جهاز التجربة، 7.7؛ أسامي البرامج اتشالت)
Name MB
---- --
app1 4758
app2 1717
app3 1660
app4 1193
app5 1186
~~~

**ليه:** [[WorkingSet64]] الرام اللي العملية ماسكاها دلوقتي بالبايت، والقسمة على [[1MB]] بتحوّل لميجا. والـ 64 مهمة: [[WorkingSet]] القديمة رقم 32 bit وبتلف لأي عملية فوق ٢ جيجا (زي app1 هنا). Task Manager بيعرض «Memory (private working set)» وده جزء من الـ working set، فأرقامه أقل شوية، بس الترتيب غالبًا واحد. لو عايز نفس رقم Task Manager تقريبًا: [[PrivateMemorySize64]].` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** من نافذة pwsh، لو كتبت [[Stop-Process -Name pwsh]] هيقفل إيه بالظبط؟ توقّع، وبعدين اتأكد **بـ [[-WhatIf]] بس**.`, done: R`عدد سطور [[What if: Performing the operation "Stop-Process" on target "pwsh (...)"]] بيساوي [[@(Get-Process pwsh).Count]]، وواحد منهم رقمه [[$PID]]: يعني الأمر كان هيقفل كل نوافذ pwsh ومعاهم النافذة اللي انت فيها. وعشان كده [[-Id]] أأمن من [[-Name]].`, sol: R`~~~powershell
Stop-Process -Name pwsh -WhatIf
@(Get-Process pwsh).Count
(Get-Process pwsh).Id -contains $PID
~~~

~~~text الناتج (7.7؛ ٣ نوافذ pwsh مفتوحة، الأرقام بتتغيّر)
What if: Performing the operation "Stop-Process" on target "pwsh (4568)".
What if: Performing the operation "Stop-Process" on target "pwsh (5864)".
What if: Performing the operation "Stop-Process" on target "pwsh (21172)".
3
True
~~~

**ليه:** [[-Name pwsh]] بيقفل **كل** عملية اسمها pwsh، ومنهم النافذة اللي انت كاتب فيها (السطر الأخير True = رقمك في اللستة). [[-WhatIf]] بيطبع اللي كان هيحصل من غير ما يعمله. في 5.1 نفس الفكرة بـ [[powershell]]. القاعدة: [[-Name]] لما تكون عايز تقفل البرنامج كله فعلًا، و [[-Id]] لما تقصد عملية واحدة.` },
          ],
          flag: "danger",
          deep: {
            why: R`برنامج معلّق، أو سيرفر node قديم لسه ماسك البورت، أو عايز تعرف مين بياكل الرام. زي ps و kill في bash.`,
            how: R`[[Get-Process]] لوحده بيرجّع كل العمليات، و [[Get-Process chrome]] بيفلتر بالاسم، والـ wildcard شغال: [[Get-Process *code*]]. كل object فيه [[Id]] (رقم العملية)، و [[CPU]] (ثواني المعالج من ساعة ما بدأت، مش نسبة)، و [[WorkingSet64]] أو [[WS]] (الرام بالبايت)، و [[Path]] (مسار الـ exe).

[[Stop-Process -Name "notepad"]] أو [[-Id 1234]] بيقفلوا العملية فورًا، زي End task في Task Manager: البرنامج مبيلحقش يحفظ شغله. و [[-Force]] مش «أقوى» في القفل نفسه؛ حسب الدوكيومنتيشن الرسمية هو بيلغي سؤال التأكيد للعمليات اللي مش بتاعتك، واللي غالبًا محتاجة أدمن أصلًا.

وبالـ pipe: [[Get-Process | Where-Object WorkingSet64 -gt 500MB | Select-Object Name, Id, WorkingSet64]] العمليات اللي بتاكل أكتر من ٥٠٠ ميجا رام.`,
            when: "عملية معلّقة. تطبيق ماسك resources. تعرف الـ PID عشان تربطه ببورت.",
            mistakes: "Stop-Process على اسم غلط بيطلع error. استخدم -ErrorAction SilentlyContinue لو مش مهم."
          },
          teach: R`## الفكرة

[[Get-Process]] بيوريك البرامج الشغالة، و [[Stop-Process]] بيقفل واحد منهم. اتجرب في PowerShell 7.6 على ويندوز ١١. وعشان مقفلش حاجة شغالة على الجهاز، التجربة كانت على سيرفر node صغير أنا اللي شغلته.

---

## ١. [[Get-Process node]]

[[node]] هنا اسم العملية (من غير [[.exe]]). الناتج على الجهاز ده كان ٣٤ سطر! دي أول ٣ منهم:

~~~text الناتج
 NPM(K)    PM(M)      WS(M)     CPU(s)      Id  SI ProcessName
 ------    -----      -----     ------      --  -- -----------
     79   110.06     123.74       0.88     356   1 node
     44   116.07     121.61       6.77    1764   1 node
     25    67.98      71.82       0.61    7344   1 node
...
     43    18.75      59.96       0.06   39080   1 node
~~~

ليه ٣٤ وانا شغّلت واحد بس (رقم 39080)؟ لأن برامج كتير مبنية على Node وبتشغّل عمليات node في الخلفية: VS Code وإضافاته، وأدوات زي MCP servers. ودي أهم نقطة في الدرس.

### نقرا الأعمدة

| العمود | معناه |
|---|---|
| [[WS(M)]] | الرام اللي ماسكها دلوقتي بالميجا |
| [[CPU(s)]] | ثواني معالج من ساعة ما اتفتح |
| [[Id]] | رقم العملية (PID). فريد: مفيش اتنين بنفس الرقم في نفس الوقت |
| [[ProcessName]] | الاسم. ممكن يتكرر |

---

## ٢. [[Stop-Process -Name node]]

[[-Name node]] = اقفل **كل** عملية اسمها node. على الجهاز ده كان هيقفل الـ ٣٤، ومنهم أدوات شغالة جوه VS Code. عشان كده **ماشغلتهوش هنا**. استخدم [[-Name]] بس لما تكون متأكد إن كل اللي بالاسم ده بتاعك.

ولو الاسم مش موجود:

~~~text error
Cannot find a process with the name "notepadxyz". Verify the process name and call the cmdlet again.
~~~

و [[-ErrorAction SilentlyContinue]] بيخفي الـ error ده: جربت [[Stop-Process -Name notepadxyz -ErrorAction SilentlyContinue]] فعدّى من غير أي رسالة.

---

## ٣. [[Stop-Process -Id 1234 -Force]]

[[-Id]] = اقفل العملية دي بالظبط برقمها. ده الأأمن. و [[-Force]] = متسألنيش تأكيد (بيفرق مع عملية مش بتاعتك). القفل نفسه فوري في الحالتين.

جربتها على السيرفر بتاعي:

~~~powershell
Stop-Process -Id 39080 -Force
Get-Process -Id 39080
~~~

~~~text الناتج
Cannot find a process with the process identifier 39080.
~~~

اتقفل. والـ error ده معناه «مفيش عملية بالرقم ده»، يعني نجحنا.

---

## ٤. parameters تانية: صاحب العملية، وملفها، والـ DLLs، والإيقاف بالـ object

المعمل ده بيشغّل [[ping]] في الخلفية (تفاصيل [[Start-Process]] في الدرس الجاي) وبيوقفه، وبعدين بيسأل عن عملية PowerShell نفسها:

~~~powershell
New-Item -ItemType Directory work | Out-Null
$p = Start-Process -FilePath ping.exe -ArgumentList '-n', '30', '127.0.0.1' -WorkingDirectory work -NoNewWindow -RedirectStandardOutput work\out.txt -RedirectStandardError work\err.txt -PassThru
Start-Sleep -Seconds 2
(Get-Content work\out.txt | Select-Object -First 2 | Where-Object { $_ }) -join ' | '
$gone = Stop-Process -InputObject $p -PassThru
"$($gone.ProcessName) stopped: $($gone.HasExited)"
(Get-Process -Name pwsh, powershell -ErrorAction SilentlyContinue | Measure-Object).Count -ge 1
$me = Get-Process -Id $PID -IncludeUserName
$me.UserName -like "*\$env:USERNAME"
(Get-Process -Id $PID -FileVersionInfo).FileDescription
(Get-Process -Id $PID -Module | Where-Object ModuleName -like 'ntdll*').ModuleName
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
Pinging 127.0.0.1 with 32 bytes of data:
PING stopped: True
True
True
PowerShell 7
ntdll.dll
~~~

في Windows PowerShell 5.1 الفرق في [[-IncludeUserName]]: [[The 'IncludeUserName' parameter requires elevated user rights. Try running the command again in a session that has been opened with elevated user rights (that is, Run as Administrator).]] فالسطر اللي بعده طلع [[False]]. و [[-FileVersionInfo]] طلّع [[Windows PowerShell 5.1]]. باقي السطور زي 7.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-Process -Name pwsh, powershell]] | العمليات بالاسم (من غير [[.exe]])، وبيقبل أكتر من اسم و wildcard. ده اللي بيتملي في [[Get-Process pwsh]] | «البرنامج ده شغال؟» |
| [[Get-Process -IncludeUserName]] | بيزوّد عمود [[UserName]] بصاحب كل عملية. في 7.7 اشتغل من غير أدمن على عملية اليوزر نفسه، وفي 5.1 محتاج أدمن | جهاز عليه أكتر من يوزر: مين اللي مشغّل البرنامج التقيل؟ |
| [[Get-Process -FileVersionInfo]] | بدل العملية: معلومات ملف الـ exe بتاعها (الوصف، النسخة، الشركة، المسار) | عملية اسمها غريب: مين عاملها ونسختها إيه؟ |
| [[Get-Process -Module]] | الـ DLLs اللي العملية محمّلاها. [[ntdll.dll]] موجودة في كل عملية على ويندوز | برنامج بيقع ومحتاج تعرف محمّل نسخة أنهي مكتبة، أو مش قادر تمسح DLL لأن عملية ماسكاها |
| [[Stop-Process -InputObject $p]] | بيوقف العملية اللي في الـ object نفسه بدل الـ Id أو الاسم. هو اللي بيحصل لما تعمل [[$p \| Stop-Process]] | عندك الـ object من [[Start-Process -PassThru]] أو [[Get-Process]]: ابعته على طول |
| [[Stop-Process -PassThru]] | [[Stop-Process]] عادةً مبيرجّعش حاجة. ده بيرجّع العملية اللي وقفت، و [[HasExited]] بقى [[True]] | تكتب في اللوج «وقّفت كذا» أو تتأكد إنها وقفت فعلًا |
| [[Stop-Process -Confirm]] | بيسأل قبل ما يوقف. جربته ببعت الرد من برّه في 7.7 و 5.1: بعد [[N]] العملية لسه شغالة (العدد [[1]])، وبعد [[Y]] وقفت ([[0]]). من غير حد يرد، زي سكربت بـ [[-File]]، وقع بـ [[Object reference not set to an instance of an object.]] | في الترمنال لما توقف بالاسم أو بـ wildcard ([[Stop-Process -Name chrom* -Confirm]]) عشان متقفلش حاجة غلط |

---

## الخلاصة

| عايز | PowerShell | bash |
|---|---|---|
| كل البرامج | [[Get-Process]] | [[ps aux]] |
| بالاسم | [[Get-Process node]] | [[pgrep -a node]] |
| اقفل بالرقم | [[Stop-Process -Id 1234]] | [[kill 1234]] |
| اقفل من غير سؤال تأكيد | [[... -Force]] | [[kill -9 1234]] (والاتنين بيقفلوا فورًا، حتى من غير [[-Force]]) |
| اقفل بالاسم | [[Stop-Process -Name node]] | [[pkill node]] |

- اقفل بالـ [[Id]] لما تقدر، والـ [[-Name]] بيقفل كل اللي بنفس الاسم.
- Stop-Process مش بيسأل البرنامج يحفظ: أي شغل مش محفوظ بيضيع.`,
          lines: [
            R`[[Get-Process node]] بيرجّع object لكل عملية اسمها node شغالة دلوقتي (الاسم من غير .exe)، والجدول فيه الـ Id والرام ووقت المعالج. ولو مفيش ولا واحدة بيطلع error «Cannot find a process with the name»، وده في حد ذاته إجابة: مفيش node شغال.`,
            R`[[Stop-Process -Name node]] بيقفل **كل** العمليات اللي اسمها node مرة واحدة: سيرفر المشروع ده، وأي سيرفر أو watcher شغال بـ node في مشروع تاني. القفل فوري والبرنامج مبيلحقش يحفظ حاجة. لو عايز واحدة بس استخدم [[-Id]]، ولو الاسم مش موجود بيطلع نفس error «Cannot find a process».`,
            R`[[-Id 1234]] بيقفل العملية اللي رقمها ده بالظبط (الرقم من عمود Id في Get-Process)، وده الأأمن لو فيه كذا نسخة بنفس الاسم. Stop-Process بيقفل فورًا حتى من غير [[-Force]] (جربتها: العملية قفلت وكود خروجها -1)؛ [[-Force]] حسب الدوكيومنتيشن الرسمية بيلغي سؤال التأكيد اللي بيطلع لما العملية مش بتاعتك.`,
          ],
          sol: R`[[Start-Process notepad]] وبعدين [[Get-Process notepad]] هيطلع سطر فيه Id و ProcessName، و [[Stop-Process -Name notepad]] يقفله من غير أي رسالة. تأكد بـ [[Get-Process notepad]] تاني، المفروض يقولك [[Cannot find a process with the name "notepad"]].

Stop-Process مش بيسأل «تحب تحفظ؟»، أي كلام مكتوب مش محفوظ بيضيع. ولو قالك [[Access is denied]] يبقى العملية شغالة كأدمن وانت مش أدمن. ولو فيه أكتر من notepad مفتوح، [[-Name]] هيقفلهم كلهم، فلو عايز واحد بس استخدم [[-Id]].`
        },
        {
          cmd: "Get-NetTCPConnection",
          title: "مين ماسك البورت",
          desc: R`لما تشغّل سيرفر ويطلعلك [[EADDRINUSE]] أو «port 3000 is already in use»، يبقى فيه برنامج تاني ماسك البورت. [[Get-NetTCPConnection]] بيعرض اتصالات TCP على الجهاز، و [[-LocalPort 3000]] البورت ده بس، و [[-State Listen]] اللي «بيسمع» (مستني اتصالات) بس. أهم عمود [[OwningProcess]]: رقم العملية اللي ماسكة البورت. المقابل في لينكس [[ss -tlnp]] أو [[lsof -i :3000]].

السطر التاني فيه أقواس جوه أقواس: [[(Get-NetTCPConnection ...).OwningProcess]] بيتنفذ الأول ويطلع الرقم، والرقم ده بيتحط مكان [[-Id]] في Get-Process، فتعرف اسم البرنامج. والسطر التالت نفس الفكرة بس مع Stop-Process و [[-Force]]: يقفل البرنامج في سطر واحد.

[[-State Listen]] مهمة: من غيرها هتلاقي اتصالات قديمة حالتها TimeWait رقم عمليتها 0، وتقفل الغلط أو يطلعلك error. والأمر ده على ويندوز بس (5.1 و 7)، ومن غير أدمن بيشتغل عادي.`,
          example: R`Get-NetTCPConnection -LocalPort 3000 -State Listen
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess
Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess -Force`,
          try: "شغّل [[npx http-server -p 3000]] واقفله من نافذة تانية بالبورت.",
          practice: [
            { lvl: 'سريع', t: R`[[Get-NetTCPConnection -State Listen | Sort-Object LocalPort | Select-Object LocalAddress, LocalPort, OwningProcess -First 10]].`, done: R`جدول بورتات مترتبة، وكل بورت قصاده رقم عملية تقدر تجيب اسمها بـ [[Get-Process -Id]].`, sol: R`~~~powershell
Get-NetTCPConnection -State Listen | Sort-Object LocalPort | Select-Object LocalAddress, LocalPort, OwningProcess -First 10
~~~

~~~text الناتج (مختصر؛ عمود الاسم جاي من Get-Process -Id OwningProcess، والعنوان المحلي اتغيّر)
LocalAddress  LocalPort Name
------------  --------- ----
0.0.0.0             135 svchost
::                  135 svchost
192.168.1.65        139 System
::                  445 System
127.0.0.1          1001 System
0.0.0.0            5040 svchost
~~~

**اقرا الجدول:** [[0.0.0.0]] و [[::]] = البورت مفتوح على كل كروت الشبكة (IPv4 و IPv6)، يعني أي جهاز على الشبكة يقدر يوصله لو الـ firewall سايبه. [[127.0.0.1]] = الجهاز نفسه بس. وعنوان زي [[192.168.1.65]] = كارت واحد بعينه. [[135]] و [[139]] و [[445]] بورتات ويندوز معروفة (RPC و NetBIOS و SMB)، و [[System]] = الـ kernel نفسه. وكل رقم في [[OwningProcess]] تقدر تسأل عنه: [[Get-Process -Id 1234]].` },
            { lvl: 'تطبيق', t: R`افتح بورت تجريبي من PowerShell نفسه: [[$l = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 45871); $l.Start()]]، وبعدين [[Get-NetTCPConnection -LocalPort 45871 -State Listen]]، وبعدين [[$l.Stop()]] واسأل تاني.`, done: R`وهو شغال: [[LocalAddress]] بـ [[127.0.0.1]] و [[OwningProcess]] بيساوي [[$PID]]. بعد Stop: error فيه [[No matching MSFT_NetTCPConnection objects found]]، في 7 و 5.1.`, sol: R`~~~powershell
$l = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 45871); $l.Start()
$c = Get-NetTCPConnection -LocalPort 45871 -State Listen
"$($c.LocalAddress) $($c.LocalPort) $($c.State) owner=me:$($c.OwningProcess -eq $PID)"
$l.Stop()
Get-NetTCPConnection -LocalPort 45871 -State Listen
~~~

~~~text الناتج (7.7 و 5.1)
127.0.0.1 45871 Listen owner=me:True
Get-NetTCPConnection: No matching MSFT_NetTCPConnection objects found by CIM query for instances of the ROOT/StandardCimv2/MSFT_NetTCPConnection class on the  CIM server: SELECT * FROM MSFT_NetTCPConnection  WHERE ((LocalPort = 45871)) AND ((State = 2)). Verify query parameters and retry.
~~~

**ليه:** [[TcpListener]] كلاس .NET بيفتح بورت ويستنى اتصالات، و [[Loopback]] = [[127.0.0.1]]، فمحدش من برّه الجهاز يشوفه ومحتاجش أدمن ولا firewall. [[OwningProcess]] = [[$PID]] لأن النافذة نفسها هي اللي فتحته. وبعد [[Stop()]] مفيش حاجة على البورت، و [[Get-NetTCPConnection]] بيرجّع error مش لستة فاضية، فلو هتستخدمه في if زوّد [[-ErrorAction SilentlyContinue]]. (اخترنا بورت عالي زي 45871 عشان غالبًا محدش ماسكه.)` },
            { lvl: 'تحدي', t: R`سطر بيطبع لكل بورت Listen اسم البرنامج اللي ماسكه بدل الرقم: [[Get-NetTCPConnection -State Listen | Select-Object LocalPort, @{ n = 'Name'; e = { (Get-Process -Id $_.OwningProcess).ProcessName } } | Sort-Object LocalPort -Unique]].`, done: R`كل سطر فيه بورت واسم برنامج، ولو الـ listener التجريبي شغال، البورت 45871 قصاده [[pwsh]] أو [[powershell]] حسب النافذة.`, sol: R`~~~powershell
$l = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 45871); $l.Start()
Get-NetTCPConnection -State Listen -LocalPort 45871 |
    Select-Object LocalPort, @{ n = 'Name'; e = { (Get-Process -Id $_.OwningProcess).ProcessName } } |
    Sort-Object LocalPort -Unique
$l.Stop()
~~~

~~~text الناتج (7.7؛ في 5.1 الاسم powershell)
LocalPort Name
--------- ----
    45871 pwsh
~~~

**ليه:** العمود المحسوب بيسأل [[Get-Process]] عن كل رقم ويحط الاسم مكانه. و [[Sort-Object LocalPort -Unique]] عشان البورت الواحد بيظهر مرتين لو مفتوح على IPv4 و IPv6 ([[0.0.0.0]] و [[::]] زي التمرين اللي فات). من غير [[-LocalPort]] بيطلع كل البورتات بأسامي برامجها، وده بديل [[netstat -ano]] بس بأسامي. (هنا فلترنا على البورت التجريبي عشان باقي بورتات الجهاز بتعتمد على البرامج اللي عندك.)` },
          ],
          deep: {
            why: R`أشهر error لأي حد بيشغّل سيرفر محلي: [[EADDRINUSE]]، يعني سيرفر قديم لسه ماسك البورت (غالبًا node في نافذة نسيتها). الأمر ده بيوصلك للبرنامج ويقفله في سطر، زي [[lsof -i]] و [[ss -tlnp]] في لينكس.`,
            how: R`[[Get-NetTCPConnection]] بيرجّع object لكل اتصال TCP: [[LocalAddress]] و [[LocalPort]] (عندك)، و [[RemoteAddress]] و [[RemotePort]] (الطرف التاني)، و [[State]]، و [[OwningProcess]] (رقم العملية). [[-LocalPort 3000]] بيفلتر بالبورت، و [[-State Listen]] بيسيب السيرفرات اللي مستنية اتصالات، و [[-State Established]] الاتصالات المفتوحة دلوقتي.

[[LocalAddress]] بيفرق: [[127.0.0.1]] يعني السيرفر بيسمع لجهازك بس، و [[0.0.0.0]] أو [[::]] يعني بيسمع لأي حد على الشبكة.

الأمر ده موجود على ويندوز بس (في 5.1 و 7). و [[netstat -ano]] الأمر القديم بيدّيك نفس المعلومات كنص، ورقم العملية في آخر عمود.`,
            when: "EADDRINUSE: بورت مشغول. تتأكد إن التطبيق شغال ومستمع.",
            mistakes: "تنسى [[-State Listen]] فيطلعلك اتصالات TIME_WAIT قديمة رقم عمليتها 0، وتقفل الغلط."
          },
          teach: R`## الفكرة

السؤال: «مين ماسك البورت 3000؟». عشان أجرّب بجد شغّلت سيرفر node صغير على [[127.0.0.1:3000]] في الخلفية، وبعدين مشيت على الـ ٣ سطور في PowerShell 7.6.

### يعني إيه بورت و Listen؟

البورت رقم من 0 لـ 65535 بيفرّق بين البرامج اللي على نفس الجهاز. البرنامج اللي **بيسمع** (Listen) على بورت هو اللي مستني حد يكلمه عليه، وبرنامج واحد بس يقدر يسمع على نفس البورت ونفس العنوان. عشان كده التاني بيطلع [[EADDRINUSE]] (address already in use).

---

## ١. [[Get-NetTCPConnection -LocalPort 3000 -State Listen]]

| الحتة | معناها |
|---|---|
| [[Get-NetTCPConnection]] | اتصالات TCP على الجهاز (TCP البروتوكول اللي الويب والـ APIs شغالين عليه) |
| [[-LocalPort 3000]] | البورت اللي على جهازي = 3000 |
| [[-State Listen]] | اللي بيسمع بس |

~~~text الناتج
LocalAddress  LocalPort RemoteAddress  RemotePort State   AppliedSetting OwningProcess
------------  --------- -------------  ---------- -----   -------------- -------------
127.0.0.1     3000      0.0.0.0        0          Listen                 39080
~~~

| العمود | هنا | معناه |
|---|---|---|
| [[LocalAddress]] | [[127.0.0.1]] | السيرفر سامع على الجهاز نفسه بس (localhost). [[0.0.0.0]] كان يبقى معناه كل الشبكات |
| [[RemoteAddress]] / [[RemotePort]] | [[0.0.0.0]] / [[0]] | مفيش طرف تاني لسه: هو مستني |
| [[OwningProcess]] | [[39080]] | **رقم العملية** اللي ماسكة البورت. ده المفتاح |

---

## ٢. [[Get-Process -Id (Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess]]

بترتيب التنفيذ من جوه لبرة:

### الخطوة ١: الأقواس

[[(Get-NetTCPConnection -LocalPort 3000 -State Listen)]] بيتنفذ الأول ويرجّع الـ object اللي فوق.

### الخطوة ٢: [[.OwningProcess]]

خد منه الرقم بس: [[39080]].

### الخطوة ٣: [[Get-Process -Id 39080]]

الرقم بيتحط مكان [[-Id]]:

~~~text الناتج
 NPM(K)    PM(M)      WS(M)     CPU(s)      Id  SI ProcessName
 ------    -----      -----     ------      --  -- -----------
     43    18.75      59.96       0.06   39080   1 node
~~~

عرفنا إن اللي ماسك البورت [[node]].

---

## ٣. [[Stop-Process -Id (...).OwningProcess -Force]]

نفس الخطوة ١ و ٢، بس الرقم راح لـ [[Stop-Process]]. وبعدها نفس سؤال الخطوة ١ طلّع:

~~~text الناتج
No matching MSFT_NetTCPConnection objects found by CIM query for instances of the ROOT/StandardCimv2/MSFT_NetTCPConnection class on the  CIM server: SELECT * FROM MSFT_NetTCPConnection  WHERE ((LocalPort = 3000)) AND ((State = 2)). Verify query parameters and retry.
~~~

يعني مفيش حد بيسمع على 3000. [[State = 2]] هو رقم حالة Listen جوه ويندوز. البورت فضي.

---

## ٤. نفس الفكرة لـ UDP: [[Get-NetUDPEndpoint]]

TCP فيه اتصال وحالة ([[Listen]] و [[Established]]). UDP مفيهوش اتصال، فـ [[Get-NetUDPEndpoint]] بيوريك البورتات المفتوحة بس ومين فاتحها:

~~~powershell
(Get-NetUDPEndpoint | Measure-Object).Count -gt 0
(Get-NetUDPEndpoint | Select-Object -First 1).PSObject.Properties.Name -contains 'OwningProcess'
(Get-NetUDPEndpoint | Group-Object LocalAddress | Measure-Object).Count -gt 0
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
True
True
True
~~~

الناتج هنا أعداد بس عشان ميطلعش بورتات وبرامج الجهاز. على جهازك شغّل [[Get-NetUDPEndpoint | Select-Object LocalAddress, LocalPort, OwningProcess]] وهتلاقي أعمدة زي [[Get-NetTCPConnection]] من غير [[State]]. وعشان تعرف البرنامج: [[Get-Process -Id <OwningProcess>]]. البورت [[53]] DNS، و [[5353]] mDNS، و [[1900]] اكتشاف أجهزة الشبكة (SSDP).

---

## الخلاصة

| الخطوة | الكود | الناتج |
|---|---|---|
| مين بيسمع | [[Get-NetTCPConnection -LocalPort 3000 -State Listen]] | سطر فيه [[OwningProcess]] |
| رقمه بس | [[(...).OwningProcess]] | [[39080]] |
| اسمه | [[Get-Process -Id (...)]] | [[node]] |
| اقفله | [[Stop-Process -Id (...) -Force]] | البورت فضي |

| النظام | الأمر |
|---|---|
| ويندوز (PowerShell 5.1 و 7) | [[Get-NetTCPConnection -LocalPort 3000 -State Listen]] |
| ويندوز (CMD) | [[netstat -ano]] ودوّر على [[:3000]] |
| لينكس | [[ss -tlnp]] أو [[lsof -i :3000]] |
| الماك | [[lsof -i :3000]] |`,
          lines: [
            R`[[Get-NetTCPConnection]] بيعرض اتصالات TCP على الجهاز، و [[-LocalPort 3000]] بيحصرها على البورت ده عندك، و [[-State Listen]] بيسيب اللي **مستني** اتصالات بس (السيرفر نفسه) مش اللي متوصلين بيه. عمود [[OwningProcess]] رقم العملية (PID) اللي ماسكة البورت. ولو مفيش حد بيسمع بيطلع error «No matching MSFT_NetTCPConnection objects found».`,
            R`الأقواس بتنفّذ الجوّاني الأول وتقرا منه [[.OwningProcess]]، والرقم ده بيتبعت لـ [[Get-Process -Id]] فيرجّعلك العملية نفسها: اسمها (node؟ python؟ docker؟) ورامها. لو البورت فاضي، الجوّاني بيرجّع ولا حاجة والخارجي بيطلع error «Cannot bind argument to parameter 'Id' because it is null».`,
            R`نفس الفكرة بس مع [[Stop-Process -Force]]: بيقفل العملية اللي ماسكة 3000 فورًا، فالبورت يفضى وتقدر تشغّل سيرفرك. ده حل EADDRINUSE في سطر واحد، بس شغّل السطر اللي قبله الأول وشوف اسم العملية، عشان متقفلش حاجة مهمة بالغلط.`,
          ],
          sol: R`في نافذة: [[npx http-server -p 3000]]. في التانية [[Get-NetTCPConnection -LocalPort 3000 -State Listen]] هيطلع سطر أو اتنين (IPv4 و IPv6) فيهم [[LocalPort 3000]] و [[State Listen]] و [[OwningProcess]] رقم زي 12345، وبعدين [[Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess -Force]]. النافذة الأولى هترجع للـ prompt والسيرفر وقف.

لو ملقاش حاجة هيقولك (مع [[-State Listen]]) [[No matching MSFT_NetTCPConnection objects found by CIM query ... WHERE ((LocalPort = 3000)) AND ((State = 2))]]، ومن غير [[-State]] [[No MSFT_NetTCPConnection objects found with property 'LocalPort' equal to '3000']]، والاتنين معناهم مفيش حد بيسمع على البورت (أو السيرفر لسه بيقوم). جربت ده في 7.6 و 5.1 بسيرفر Node على 127.0.0.1 فطلع سطر واحد بس (IPv4)، والسطرين بيطلعوا لو السيرفر سامع على IPv4 و IPv6 الاتنين. و Get-NetTCPConnection موجود على ويندوز بس (جوه PowerShell 5.1 و 7)، على لينكس والماك استخدم [[ss -tlnp]] أو [[lsof -i :3000]].`
        },
        {
          cmd: "Start-Process",
          title: "شغّل حاجة",
          desc: R`[[Start-Process]] بيفتح أي حاجة بالبرنامج المناسب لها، زي [[start]] في CMD و [[xdg-open]] في لينكس و [[open]] في الماك. اسم برنامج ([[notepad]]) بيشغّله، ولينك ([["https://github.com"]]) بيفتحه في المتصفح الافتراضي، وملف بيفتحه بالبرنامج المرتبط بامتداده. اختصاره [[start]].

[[-Verb RunAs]] بيشغّل البرنامج كأدمن، فهيطلعلك سؤال UAC «Do you want to allow...». ودي الطريقة تفتح PowerShell أدمن من PowerShell عادي. و [[ii]] اختصار [[Invoke-Item]]: بيفتح الحاجة بالبرنامج الافتراضي، والنقطة [[.]] يعني الفولدر الحالي، فـ [[ii .]] بيفتح Explorer على المكان اللي انت فيه.

إضافات مهمة في السكربتات: [[-Wait]] يستنى البرنامج يقفل قبل ما يكمّل (من غيرها السكربت بيكمّل على طول)، و [[-ArgumentList]] للـ arguments، و [[-WindowStyle Hidden]] من غير نافذة. ولو عايز البرنامج يشتغل جوه نفس النافذة وتشوف ناتجه، ده شغل [[&]] (الدرس اللي بعده).`,
          example: R`Start-Process notepad
Start-Process "https://github.com"
Start-Process powershell -Verb RunAs
ii .`,
          try: "افتح الفولدر الحالي في Explorer بـ [[ii .]].",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** افتح صفحة مساعدة PowerShell في المتصفح: [[Start-Process 'https://learn.microsoft.com/powershell/']].`, done: R`المتصفح الافتراضي اتفتح على الصفحة، والـ prompt رجعلك على طول من غير ما يستنى المتصفح يتقفل.`, sol: R`**من التوثيق والتجربة على أوامر شبيهة** (الأمر ده بيفتح المتصفح على شاشتك، فماشغّلناهوش في التجربة الأوتوماتيك):

~~~powershell
Start-Process 'https://learn.microsoft.com/powershell/'
~~~

**اللي بيحصل:** [[Start-Process]] لما تديله لينك مش برنامج، بيطلب من ويندوز «افتح ده بالبرنامج الافتراضي»، زي ما تدوس دبل كليك. فالمتصفح الافتراضي بيفتح على الصفحة. والـ prompt بيرجعلك على طول لأن [[Start-Process]] مبيستناش غير لو كتبت [[-Wait]] (التمرين اللي جاي بيقيس ده بالظبط على pwsh مخفي: من غير [[-Wait]] العملية كانت لسه شغالة لما السطر خلص).

**أشكال تانية بنفس الفكرة:** [[Start-Process report.pdf]] يفتح الملف ببرنامجه، و [[Start-Process .]] أو [[ii .]] يفتح الفولدر في Explorer.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** اعرف الـ exit code بتاع برنامج اتشغّل في نافذة لوحده: [[(Start-Process pwsh -ArgumentList '-NoProfile', '-Command', 'exit 3' -Wait -PassThru).ExitCode]].`, done: R`بيطبع [[3]]. من غير [[-Wait]] الأمر بيرجع قبل ما البرنامج يخلص، ومن غير [[-PassThru]] مفيش object تسأله عن ExitCode أصلًا.`, sol: R`~~~powershell
(Start-Process pwsh -ArgumentList '-NoProfile', '-Command', 'exit 3' -Wait -PassThru).ExitCode
$np = Start-Process pwsh -ArgumentList '-NoProfile', '-Command', 'Start-Sleep 2; exit 3' -PassThru
"nowait exited=$($np.HasExited) code=[$($np.ExitCode)]"
$x = Start-Process pwsh -ArgumentList '-NoProfile', '-Command', 'exit 3' -Wait
"no passthru: [$x]"
~~~

~~~text الناتج (7.7 و 5.1)
3
nowait exited=False code=[]
no passthru: []
~~~

**ليه:** [[-Wait]] بيستنى العملية تخلص، و [[-PassThru]] بيرجّع object العملية فتسأله عن [[ExitCode]]. من غير [[-Wait]] السطر رجع والعملية لسه شغالة ([[HasExited]] = False) والـ ExitCode فاضي. ومن غير [[-PassThru]] الأمر مبيرجّعش حاجة خالص. (في التجربة زوّدنا [[-WindowStyle Hidden]] عشان النوافذ متفتحش.)` },
            { lvl: 'تحدي', t: R`**ابني:** شغّل أمر واحفظ ناتجه في ملف من غير ما تفتح نافذة: [[Start-Process pwsh -ArgumentList '-NoProfile', '-Command', 'Get-Date -Format yyyy' -Wait -NoNewWindow -RedirectStandardOutput out.txt]].`, done: R`[[Get-Content out.txt]] بيطبع السنة الحالية، ومفيش نافذة اتفتحت. لو [[pwsh]] مش موجود عندك، نفس السطر بـ [[powershell]] شغال.`, sol: R`~~~powershell
Start-Process pwsh -ArgumentList '-NoProfile', '-Command', 'Get-Date -Format yyyy' -Wait -NoNewWindow -RedirectStandardOutput out.txt
Get-Content out.txt
~~~

~~~text الناتج (7.7 و 5.1)
2026
~~~

**ليه:** [[-NoNewWindow]] بيشغّل البرنامج في نفس الكونسول بدل نافذة جديدة، و [[-RedirectStandardOutput]] بيبعت ناتجه لملف بدل الشاشة. و [[-Wait]] لازم عشان الملف يتكتب كامل قبل ما تقراه. فيه كمان [[-RedirectStandardError]] للأخطاء، والتمرين اللي جاي بيستخدمه. (لو هتشغّل برنامج وعايز ناتجه في متغير، [[&]] أبسط: [[$y = & pwsh -NoProfile -Command 'Get-Date -Format yyyy']].)` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** اعمل [['"ran with space"' | Set-Content 'my script.ps1']]، وبعدين [[Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PWD\my script.ps1" -Wait -NoNewWindow]]. السكربت مش بيشتغل؛ اعرف ليه وصلّحه.`, done: R`pwsh بيطلع [[The argument '...\my' is not recognized as the name of a script file.]] (و 5.1 بيقول [[failed because the file does not have a '.ps1' extension]]): Start-Process بيلزق الـ arguments بمسافات من غير تنصيص. والتصليح تنصيص جوه القيمة نفسها: [['"' + "$PWD\my script.ps1" + '"']]، والناتج [[ran with space]].`, sol: R`~~~powershell
'"ran with space"' | Set-Content 'my script.ps1'
Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PWD\my script.ps1" -Wait -NoNewWindow
~~~

~~~text الناتج في 7.7 (أول سطر الـ error، وبعده pwsh بيطبع طريقة الاستخدام)
The argument 'C:\Users\student\lab\my' is not recognized as the name of a script file. Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
~~~

~~~text الناتج في 5.1
Processing -File 'C:\Users\student\lab\my' failed because the file does not have a '.ps1' extension. Specify a valid Windows PowerShell script file name, and then try again.
~~~

**ليه:** [[-ArgumentList]] بيلزّق العناصر بمسافة بينهم ويبعتهم كسطر واحد، من غير ما يحط علامات تنصيص حوالين اللي فيه مسافة. فالبرنامج استلم [[-File C:\Users\student\lab\my script.ps1]] وفهم إن الملف اسمه [[...\my]] و [[script.ps1]] argument تاني.

**التصليح:** تنصيص جوه القيمة نفسها:

~~~powershell
Start-Process pwsh -ArgumentList '-NoProfile', '-File', ('"' + "$PWD\my script.ps1" + '"') -Wait -NoNewWindow
~~~

~~~text الناتج (7.7 و 5.1)
ran with space
~~~

ده بيحصل في أي مسار فيه مسافة: [[Program Files]]، أو فولدر يوزر اسمه فيه مسافة. [[&]] مبيقعش في الغلطة دي لأنه بيبعت كل argument لوحده (درس الـ call operator).` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** شغّل ٣ عمليات مخفية بتنام ١ و ٢ و ٣ ثواني بـ [[-PassThru]] واستنّاهم كلهم بـ [[Wait-Process]]، وقيس الوقت كله بـ [[Measure-Command]]. قارنه بمجموع الأوقات.`, done: R`[[Measure-Command { $ps = 1..3 | % { Start-Process pwsh -ArgumentList '-NoProfile', '-Command', "Start-Sleep $_" -PassThru -WindowStyle Hidden }; $ps | Wait-Process }]] بيطلع حوالي ٣ ونص ثانية (عندنا 3.7 في 7 و 3.6 في 5.1) مش ٦: العمليات اشتغلت جنب بعض والوقت = أطولهم + وقت الفتح.`, sol: R`~~~powershell
Measure-Command {
    $ps = 1..3 | ForEach-Object { Start-Process pwsh -ArgumentList '-NoProfile', '-Command', "Start-Sleep $_" -PassThru -WindowStyle Hidden }
    $ps | Wait-Process
} | Select-Object -ExpandProperty TotalSeconds
~~~

~~~text الناتج بالثواني (جهاز التجربة)
7.7:  3.7
5.1:  3.6
~~~

**ليه:** [[Start-Process]] من غير [[-Wait]] بيرجع على طول، فالتلات عمليات بدأوا ورا بعض في جزء من الثانية واشتغلوا **جنب بعض**. [[Wait-Process]] بيستنى كل اللي اتبعتله يخلصوا. فالوقت = أطول واحدة (٣ ثواني) + وقت فتح pwsh (حوالي نص ثانية)، مش ١ + ٢ + ٣ = ٦. ده أبسط شكل للشغل المتوازي في PowerShell؛ وحدة الـ jobs فيها طرق أنضف ([[Start-Job]] و [[ForEach-Object -Parallel]] في 7).` },
          ],
          deep: {
            why: R`عايز تفتح لينك أو ملف بالبرنامج بتاعه، أو تفتح PowerShell كأدمن من غير ما تقفل اللي انت فيه، أو سكربت يشغّل برنامج ويستناه يخلص. Start-Process بيعمل الحاجات دي كلها، زي [[start]] في CMD و [[xdg-open]] في لينكس.`,
            how: R`[[Start-Process notepad.exe]] بيشغّل البرنامج في عملية منفصلة ويرجع على طول. [[-ArgumentList]] بيبعتله arguments، و [[-Wait]] بيستنى لحد ما يقفل قبل ما يكمّل، و [[-PassThru]] بيرجّع object العملية (ومع [[-Wait]] تقدر تقرا [[.ExitCode]]).

[[-Verb RunAs]] تشغيل كمدير (هيطلع UAC)، و [[-WindowStyle Hidden]] من غير نافذة، و [[-RedirectStandardOutput out.txt]] بيحفظ الـ output في ملف، و [[-NoNewWindow]] بيخلي برنامج الكونسول يكتب في نفس النافذة.

خلي بالك: لو عنصر في [[-ArgumentList]] فيه مسافة، Start-Process مش بيحطه بين علامات تنصيص، فبيوصل للبرنامج كلمتين (جربتها في 5.1 و 7.6). ولبرامج الكونسول اللي عايز ناتجها في نفس الترمنال، [[&]] أبسط وبيظبط التنصيص لوحده.`,
            when: "تشغيل أمر بصلاحيات مرتفعة. تشغيل عملية في الخلفية من سكربت.",
            mistakes: "تنسى -Wait فالسكربت يكمّل قبل ما البرنامج يخلص."
          },
          teach: R`## الفكرة

[[Start-Process]] بيفتح حاجة **بره** PowerShell: برنامج، أو لينك، أو ملف بالبرنامج بتاعه. وبيرجّعلك الـ prompt على طول من غير ما يستنى. كل سطر في المثال بيفتح نافذة، فالسطور اللي بتفتح متصفح أو تطلب أدمن مكتوب سلوكها من دليل Microsoft، والباقي اتجرب في PowerShell 7.6.

---

## ١. [[Start-Process notepad]]

بيفتح Notepad في نافذة لوحده. الأمر نفسه مش بيطبع حاجة. ولو عايز تعرف رقم العملية اللي اتفتحت، ضيف [[-PassThru]]:

~~~text الناتج بـ -PassThru (Format-Table Id, ProcessName, HasExited)
   Id ProcessName HasExited
   -- ----------- ---------
37624 Notepad         False
~~~

[[HasExited]] بـ [[False]]: لسه مفتوح. و [[-PassThru]] معناها عمومًا «رجّعلي الـ object اللي عملته».

---

## ٢. [[Start-Process "https://github.com"]]

لينك بدل برنامج: ويندوز بيبص على نوعه ويفتحه بالبرنامج الافتراضي، يعني المتصفح. ونفس الكلام لملف: [[Start-Process report.pdf]] بيفتحه بقارئ الـ PDF.

---

## ٣. [[Start-Process powershell -Verb RunAs]]

- [[powershell]] البرنامج: Windows PowerShell 5.1 (لو عايز 7 اكتب [[pwsh]]).
- [[-Verb]] «الفعل» اللي ويندوز يعمله بالملف، زي الاختيارات في كليك يمين.
- [[RunAs]] = Run as administrator.

هيطلعلك سؤال UAC «Do you want to allow this app to make changes to your device?»، ولو وافقت تتفتح نافذة PowerShell جديدة كأدمن، وعنوانها بيبدأ بـ Administrator. النافذة اللي انت فيها بتفضل عادية.

---

## ٤. [[ii .]]

[[ii]] اختصار [[Invoke-Item]]: «افتح الحاجة دي بالبرنامج الافتراضي بتاعها». و [[.]] الفولدر الحالي، والبرنامج الافتراضي للفولدر هو File Explorer. فـ [[ii .]] = افتح الفولدر اللي انا فيه في Explorer.

---

## [[-Wait]]: استنى لحد ما يخلص

من غير [[-Wait]] السكربت بيكمّل على طول. جربت برنامج بيقفل لوحده برقم خروج 3:

~~~powershell
$r = Start-Process cmd -ArgumentList '/c', 'exit 3' -Wait -PassThru -WindowStyle Hidden
$r.ExitCode
~~~

~~~text الناتج
3
~~~

| الحتة | معناها |
|---|---|
| [[-ArgumentList '/c', 'exit 3']] | الـ arguments اللي هتتبعت لـ cmd: نفّذ [[exit 3]] واقفل |
| [[-Wait]] | استنى لحد ما cmd يقفل |
| [[-PassThru]] | رجّع الـ object وحطه في [[$r]] |
| [[-WindowStyle Hidden]] | من غير نافذة |
| [[$r.ExitCode]] | رقم الخروج. 0 = نجح، غيره = فيه مشكلة |

---

## ٥. استنى برنامج يخلص: [[Wait-Process]]

~~~powershell
$exe = (Get-Process -Id $PID).Path
$p = Start-Process $exe -ArgumentList '-NoProfile', '-Command', 'Start-Sleep 2' -WindowStyle Hidden -PassThru
$sw = [Diagnostics.Stopwatch]::StartNew()
Wait-Process -Id $p.Id
"waited>1s=$($sw.Elapsed.TotalSeconds -gt 1) exited=$($p.HasExited)"
$p2 = Start-Process $exe -ArgumentList '-NoProfile', '-Command', 'Start-Sleep 30' -WindowStyle Hidden -PassThru
try { Wait-Process -Id $p2.Id -Timeout 1 -ErrorAction Stop } catch { $_.FullyQualifiedErrorId }
Stop-Process -Id $p2.Id
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
waited>1s=True exited=True
ProcessNotTerminated,Microsoft.PowerShell.Commands.WaitProcessCommand
~~~

| الجزء | ليه |
|---|---|
| [[(Get-Process -Id $PID).Path]] | نفس PowerShell اللي شغّال (7 أو 5.1)، كبرنامج تاني نجرّب عليه |
| [[Wait-Process -Id]] | السكربت وقف لحد ما البرنامج خلص (أكتر من ثانية) |
| [[-Timeout 1]] | استنى ثانية بس. لو البرنامج لسه شغّال بيرمي [[ProcessNotTerminated]]، فتقرر انت: تستنى تاني ولا توقّفه |
| [[Stop-Process -Id $p2.Id]] | نضّفنا البرنامج اللي فضل شغّال |

الفرق عن [[Start-Process -Wait]]: [[Wait-Process]] بيستنى برنامج **شغّال من قبل** (حتى لو مش انت اللي شغّلته)، وبالاسم كمان: [[Wait-Process -Name setup]].

**فخ اتشاف في التجربة:** في محاولة أولى البرنامج كان [[cmd /c ping -n 30 ...]]. [[Stop-Process]] على الـ [[cmd]] قفله هو بس، والـ [[ping]] اللي شغّله فضل شغّال لوحده، وكان لازم نوقّفه بالـ Id بتاعه. [[Stop-Process]] مبيقفلش البرامج اللي البرنامج شغّلها.

---

## ٦. شغّل برنامج بإعداداته: الفولدر، والمتغيرات، والخرج في ملفات

~~~powershell
New-Item -ItemType Directory job | Out-Null
Start-Process -FilePath cmd.exe -ArgumentList '/c', 'echo mode=%MODE% & cd & dir nothing.txt' -WorkingDirectory job -Environment @{ MODE = 'test' } -NoNewWindow -Wait -RedirectStandardOutput out.txt -RedirectStandardError err.txt
Get-Content out.txt | Select-Object -First 2
Get-Content err.txt
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
mode=test 
C:\Users\student\lab\job
File Not Found
~~~

في Windows PowerShell 5.1 [[-Environment]] مش موجود ([[A parameter cannot be found that matches parameter name 'Environment'.]]) فالأمر كله وقع ومفيش ملفات اتعملت. في 5.1 حط المتغير في [[$env:MODE = 'test']] قبل [[Start-Process]] (البرنامج الجديد بيورث متغيرات PowerShell)، وامسحه بعدها بـ [[Remove-Item Env:MODE]]. جربت كده في 5.1 بنفس السطر من غير [[-Environment]]: طلّع نفس التلات سطور بالظبط ([[mode=test]] والفولدر و [[File Not Found]]).

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Start-Process -FilePath cmd.exe]] | البرنامج (أو الملف أو اللينك) اللي هيتشغّل. ده اللي بيتملي في [[Start-Process notepad]] | كل مرة تستخدم الأمر. اكتب الاسم صريح في السكربتات عشان اللي يقرا يفهم كل قيمة رايحة فين |
| [[Start-Process -WorkingDirectory job]] | الفولدر اللي البرنامج هيبدأ فيه: [[cd]] جوه cmd طبع [[...\job]] مش فولدر PowerShell | أدوات بتدوّر على ملفات إعداداتها في الفولدر الحالي ([[npm]]، [[git]]، سكربتات build) |
| [[Start-Process -Environment @{ MODE = 'test' }]] | متغيرات بيئة للبرنامج ده بس، من غير ما تغيّر متغيرات جلستك. PowerShell 7 بس | تشغّل نفس البرنامج بإعدادات مختلفة ([[NODE_ENV]]، [[PORT]]) من غير ما تلوّث الترمنال |
| [[Start-Process -NoNewWindow]] | البرنامج بيشتغل جوه نفس الترمنال بدل نافذة جديدة | أدوات سطر أوامر عايز تشوف خرجها أو تحوّله لملف |
| [[Start-Process -RedirectStandardOutput out.txt]] | الخرج العادي (stdout) بيتكتب في الملف ده. **خد بالك:** المسار النسبي بيتحسب من فولدر PowerShell مش من [[-WorkingDirectory]]، فـ [[out.txt]] اتعمل في [[lab]] مش في [[job]] | تحفظ خرج برنامج طويل وتقراه بعدين |
| [[Start-Process -RedirectStandardError err.txt]] | رسايل الأخطاء (stderr) في ملف لوحدها: [[File Not Found]] بتاعة [[dir]] راحت هنا مش في [[out.txt]] | تفصل الأخطاء عن الخرج العادي عشان تعرف بسرعة البرنامج اشتكى من إيه |

---

## الخلاصة

| عايز | اكتب |
|---|---|
| افتح برنامج | [[Start-Process notepad]] |
| افتح لينك أو ملف | [[Start-Process "https://..."]] أو [[ii file.pdf]] |
| أدمن | [[Start-Process pwsh -Verb RunAs]] |
| الفولدر في Explorer | [[ii .]] |
| استنى يخلص | [[-Wait]] |

| النظام | افتح بالبرنامج الافتراضي |
|---|---|
| ويندوز CMD | [[start file]] |
| لينكس | [[xdg-open file]] |
| الماك | [[open file]] |
| WSL | [[explorer.exe .]] |`,
          lines: [
            R`[[Start-Process]] بيفتح البرنامج في عملية جديدة ويرجعلك الترمنال على طول من غير ما يستنى البرنامج يقفل. [[notepad]] بيتلاقي لأنه في فولدر على الـ PATH. ومن غير [[-PassThru]] الأمر مبيطبعش حاجة؛ معاه بيرجّع object العملية فتعرف رقمها.`,
            R`لو اديته لينك بدل برنامج، ويندوز بيفتحه بالبرنامج الافتراضي للنوع ده، يعني المتصفح الافتراضي. وبنفس الطريقة [[Start-Process report.pdf]] بيفتح الملف في قارئ الـ PDF اللي عندك.`,
            R`[[-Verb RunAs]] يعني «شغّله كمدير»: ويندوز بيطلّع شاشة UAC تسألك، ولو وافقت تتفتح نافذة PowerShell **جديدة** بصلاحيات أدمن. النافذة اللي انت فيها بتفضل عادية، فالأوامر اللي محتاجة أدمن تكتبها في الجديدة.`,
            R`[[ii]] اختصار [[Invoke-Item]]: بيفتح أي ملف أو فولدر بالبرنامج الافتراضي بتاعه، و [[.]] هو الفولدر الحالي، فده بيفتحه في Explorer زي [[explorer .]]. مفيد لما تبقى في الترمنال وعايز تشوف الملفات أو تسحبها بالماوس.`,
          ],
          sol: R`[[ii .]] بيفتح نافذة File Explorer على الفولدر اللي انت واقف فيه، ومش بيطبع حاجة في الترمنال. [[ii]] اختصار Invoke-Item، وبيفتح أي حاجة بالبرنامج الافتراضي بتاعها: [[ii .\report.pdf]] يفتح الـ PDF، و [[ii .\files.csv]] يفتح Excel.

لو انت جوه WSL الأمر ده مش موجود أصلًا، المقابل هناك [[explorer.exe .]]. وعلى لينكس PowerShell بيستخدم [[xdg-open]]، فلو مفيش واجهة رسومية مش هيفتح حاجة.`
        },
        {
          cmd: "& (call operator)",
          title: "شغّل برنامج مساره في متغير أو فيه مسافات",
          desc: R`مسار بين علامات تنصيص في أول السطر PowerShell بيعتبره نص مش أمر، فبيطبعه أو يطلع error. [[&]] قبله بيقول «شغّل ده»: [[& "C:\Program Files\nodejs\node.exe" --version]]. ونفس الحكاية لو المسار في متغير: [[& $chrome ...]]. والـ arguments ممكن تبقى array تتبني في السكربت وتتبعت مرة واحدة.`,
          example: R`$node = "C:\Program Files\nodejs\node.exe"
"C:\Program Files\nodejs\node.exe" --version
& "C:\Program Files\nodejs\node.exe" --version
& $node --version
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$chromeArgs = @("--headless=new", "--screenshot=$env:TEMP\page.png", "http://localhost:3000")
& $chrome $chromeArgs`,
          try: R`اكتب [["C:\Program Files\nodejs\node.exe" --version]] وشوف الـ error، وبعدين حط [[&]] قبلها.`,
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** شغّل برنامج مساره في متغير جاهز من ويندوز: [[& $env:ComSpec /c ver]].`, done: R`[[$env:ComSpec]] مسار [[cmd.exe]]، والناتج سطر فيه [[Microsoft Windows]] ورقم الـ Version، وده نفس اللي بيطلع لو كتبت [[ver]] في CMD.`, sol: R`~~~powershell
& $env:ComSpec /c ver
$env:ComSpec
~~~

~~~text الناتج (7.7 و 5.1)

Microsoft Windows [Version 10.0.26300.10253]
C:\WINDOWS\system32\cmd.exe
~~~

**ليه:** [[$env:ComSpec]] متغير بيئة ويندوز بيحطه دايمًا، وفيه مسار [[cmd.exe]]. [[&]] بيقول «شغّل اللي في المتغير ده كأمر». و [[/c ver]] = «نفّذ [[ver]] واقفل». الفايدة إن السطر بيشتغل حتى لو ويندوز متسطب على درايف تاني، لأنك مش كاتب المسار بإيدك. (رقم الـ Version بيختلف حسب تحديث جهازك.)` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[& powershell -NoProfile -Command 'exit 5'; $LASTEXITCODE]].`, done: R`بيطبع [[5]]. مع [[&]] البرنامج بيشتغل في نفس النافذة وكوده بيتحط في [[$LASTEXITCODE]] لوحده، من غير Start-Process.`, sol: R`~~~powershell
& powershell -NoProfile -Command 'exit 5'; $LASTEXITCODE
~~~

~~~text الناتج (7.7 و 5.1)
5
~~~

**ليه:** مع [[&]] (أو لما تكتب اسم البرنامج على طول) البرنامج بيشتغل جوه نفس النافذة، و PowerShell بيستناه لوحده، وكود الخروج بيتحط في [[$LASTEXITCODE]]. ده أبسط من [[Start-Process -Wait -PassThru]]، فاستخدمه لأي برنامج console عادي (git و npm و node...)، وسيب [[Start-Process]] لما تحتاج نافذة منفصلة أو برنامج GUI أو تشغيل بصلاحيات تانية.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** ابعت arguments فيها مسافات وعلامات تنصيص من array: [[$exe = (Get-Process -Id $PID).Path; $a = @('-NoProfile', '-Command', 'Write-Output "args ok"'); & $exe $a]]. جرّبه في 7 وفي 5.1.`, done: R`في 7 بيطبع سطر واحد [[args ok]]. في 5.1 بيطبع سطرين ([[args]] و [[ok]]): 5.1 بيشيل علامات التنصيص الجوّانية وهو بيبعت الكلام للبرنامج. فلو سكربتك لازم يشتغل في 5.1، متعتمدش على تنصيص جوه argument.`, sol: R`~~~powershell
$exe = (Get-Process -Id $PID).Path
$a = @('-NoProfile', '-Command', 'Write-Output "args ok"')
& $exe $a
~~~

~~~text الناتج في 7.7
args ok
~~~

~~~text الناتج في 5.1
args
ok
~~~

**ليه:** لما تدّي [[&]] array، كل عنصر بيبقى argument لوحده. بس البرنامج في الآخر بيستلم سطر نص واحد، و PowerShell لازم يبنيه. 7 (من 7.3) بيهرب علامات التنصيص الجوّانية صح، فالبرنامج استلم [[Write-Output "args ok"]] كاملة. 5.1 بيشيل علامات التنصيص الجوّانية، فالبرنامج استلم [[Write-Output args ok]] = كلمتين = سطرين. ده الإعداد [[$PSNativeCommandArgumentPassing]] في 7 (قيمته الافتراضية [[Windows]]).

**لو لازم يشتغل في الاتنين:** ابعد عن التنصيص الجوّاني: [['Write-Output ''args ok''']] (single quotes جوه، اتعملت مرتين عشان تتهرب)، أو ابعت السكربت بـ [[-EncodedCommand]].` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[$exe = (Get-Process -Id $PID).Path; $exe -NoProfile -Command 1]]. اقرا الرسالة وصلّحه بحرف واحد.`, done: R`الرسالة [[Unexpected token '-NoProfile' in expression or statement.]]: من غير [[&]] المتغير بيتقرا كقيمة (نص) مش كأمر. و [[& $exe -NoProfile -Command 1]] بيطبع [[1]]، في 7 و 5.1.`, sol: R`~~~powershell
$exe = (Get-Process -Id $PID).Path
$exe -NoProfile -Command 1
~~~

~~~text الناتج (7.7 و 5.1؛ ده parse error فالسطر كله مبيتنفّذش)
Unexpected token '-NoProfile' in expression or statement.
Unexpected token '-Command' in expression or statement.
~~~

**التصليح:**

~~~powershell
& $exe -NoProfile -Command 1
~~~

~~~text الناتج (7.7 و 5.1)
1
~~~

**ليه:** لما السطر يبدأ بمتغير، PowerShell بيقراه في «expression mode»: قيمة، زي [[$x + 1]]. فالـ [[-NoProfile]] بعده ملهوش معنى كعامل. [[&]] بيحوّل السطر لـ «command mode»: اللي بعده أمر واللي بعدها arguments. نفس الحاجة لو المسار مكتوب بين علامات تنصيص: [['C:\Program Files\Git\cmd\git.exe' --version]] بيقع، و [[& 'C:\Program Files\Git\cmd\git.exe' --version]] بيشتغل.` },
            { lvl: 'تطبيق', t: R`**ابني:** سطرين بيشغّلوا برنامج خارجي ويقفوا لو فشل: [[& cmd /c exit 3; if ($LASTEXITCODE -ne 0) { throw "failed with $LASTEXITCODE" }]]. جرّبه بـ [[exit 0]] وبـ [[exit 3]].`, done: R`مع [[exit 0]] مفيش أي ناتج، ومع [[exit 3]] بيطلع error فيه [[failed with 3]]. لأن البرامج الخارجية مبتعملش error في PowerShell لوحدها، لازم انت تسأل [[$LASTEXITCODE]].`, sol: R`~~~powershell
& cmd /c exit 0; if ($LASTEXITCODE -ne 0) { throw "failed with $LASTEXITCODE" }
& cmd /c exit 3; if ($LASTEXITCODE -ne 0) { throw "failed with $LASTEXITCODE" }
~~~

~~~text الناتج (7.7؛ السطر الأول مطبعش حاجة)
Exception: failed with 3
~~~

**ليه:** البرنامج الخارجي لما يفشل بيرجّع كود غير صفر، بس PowerShell مبيعتبرهوش error (مفيش أحمر، والسكربت بيكمل). فلازم تسأل [[$LASTEXITCODE]] بعد كل برنامج مهم. [[throw]] بيوقف السكربت برسالتك. في 5.1 الرسالة نفسها [[failed with 3]] بشكل الـ error القديم.

وفي 7.4+ فيه اختصار: [[$PSNativeCommandUseErrorActionPreference = $true]] مع [[$ErrorActionPreference = 'Stop']] بيخلّي أي كود غير صفر يوقف السكربت لوحده، بس ده مش في 5.1.` },
          ],
          deep: {
            why: "أي برنامج في [[C:\\Program Files]] مساره فيه مسافة، فلازم يتحط بين علامات تنصيص. بس في PowerShell أي حاجة بين علامات تنصيص في أول السطر بتبقى نص مش أمر، فبيطلعلك error غريب أو المسار يتطبع وخلاص.",
            how: R`PowerShell بيبص على أول حاجة في السطر: لو كلمة عادية ([[node]]، [[git]]) بيدوّر عليها كأمر. لو string أو متغير، بيعتبره قيمة ويطبعها. فالمسار بين علامات تنصيص لوحده بيطبع المسار، ولو بعده arguments بيطلع [[Unexpected token]].

[[&]] (اسمه call operator) بيقول «القيمة اللي بعدي دي اسم أمر أو مسار برنامج، شغّله»، وأي حاجة بعده بتتبعت له كـ arguments.

ولما تحط array بعده، كل عنصر بيتبعت argument لوحده، والعنصر اللي فيه مسافات بيتحط بين علامات تنصيص أوتوماتيك. فتقدر تبني الـ arguments خطوة خطوة (تزوّد فلاج بشرط مثلًا) وتبعتهم مرة واحدة.

والفرق بينه وبين [[Start-Process]]: [[&]] بيشغّل البرنامج في نفس النافذة، والناتج بيطلع قدامك، و [[$LASTEXITCODE]] بيتملى. [[Start-Process]] بيشغّله كبروسس منفصل، ومحتاج [[-Wait]] عشان تستناه.

وخلي بالك: برامج GUI زي Chrome، [[&]] ممكن ميستناهاش تخلص، فالسكربت يكمّل قبل ما الصورة تتعمل. في الحالة دي [[Start-Process -Wait]] أضمن (الدرس اللي بعده).`,
            when: "أي برنامج مش في الـ PATH ومساره فيه مسافات، أو مساره بيتحدد في السكربت (تدوّر عليه في أكتر من مكان).",
            mistakes: R`في مشروع حقيقي كان سكربت التصوير بيشغّل Chrome بـ [[&]] وبعدين [[Start-Sleep -Seconds 2]] ويتمنى الصورة تكون خلصت. وكان مسمّي الـ array [[$args]]، ودي متغير محجوز في PowerShell (فيه الـ arguments اللي اتبعتت للسكربت)، فاستخدم اسم زي [[$chromeArgs]]. وكتابة الـ arguments كلها string واحد ([[& $chrome "--headless --screenshot=x"]]) بتوصل للبرنامج argument واحد طويل.`
          },
          teach: R`## الفكرة

PowerShell بيبص على **أول حاجة في السطر** عشان يقرر يعمل إيه. كلمة عادية زي [[node]] بيدوّر عليها كأمر. لكن نص بين علامات تنصيص أو متغير بيعتبره **قيمة**. و [[&]] بتقوله «القيمة دي اسم برنامج، شغّله». اتجرب في PowerShell 7.6 و 5.1 على Node 24.

---

## ١. [[$node = "C:\Program Files\nodejs\node.exe"]]

متغير فيه المسار. والمسار بين علامات تنصيص عشان فيه مسافة ([[Program Files]]). السطر ده مش بيطبع حاجة.

---

## ٢. من غير [[&]]: error

~~~powershell
"C:\Program Files\nodejs\node.exe" --version
~~~

~~~text الناتج في PowerShell 7.6
ParserError:
Line |
   1 |  "C:\Program Files\nodejs\node.exe" --version
     |                                       ~~~~~~~
     | Unexpected token 'version' in expression or statement.
~~~

PowerShell شاف نص، وبعده [[--version]] فاكرها عملية حسابية على النص ([[--]] في PowerShell معناها «اطرح واحد»). فطلع ParserError: الكود نفسه مش مفهوم، فولا حاجة اتنفذت. و 5.1 طلّعت سطر زيادة: [[The '--' operator works only on variables or on properties.]]

---

## ٣. بـ [[&]]

~~~powershell
& "C:\Program Files\nodejs\node.exe" --version
~~~

~~~text الناتج
v24.19.0
~~~

[[&]] اسمه call operator. قاله «شغّل البرنامج ده»، وكل اللي بعده arguments.

---

## ٤. [[& $node --version]]

نفس الحكاية من متغير:

~~~text الناتج
v24.19.0
~~~

ومن غير [[&]]: [[$node --version]] طلّع نفس الـ ParserError. وبعد ما البرنامج يخلص، [[$LASTEXITCODE]] فيه رقم خروجه (هنا [[0]] = نجح).

---

## ٥ و ٦ و ٧: الـ arguments في array

~~~powershell
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$chromeArgs = @("--headless=new", "--screenshot=$env:TEMP\page.png", "http://localhost:3000")
& $chrome $chromeArgs
~~~

- [[$chrome]]: مسار Chrome.
- [[@( ... )]]: array، كل عنصر argument لوحده.
- [[$env:TEMP]]: متغير بيئة فيه فولدر الملفات المؤقتة، فـ [[--screenshot=...]] بيبقى مسار حقيقي.
- [[& $chrome $chromeArgs]]: كل عنصر في الـ array بيوصل للبرنامج argument منفصل.

عشان أتأكد إزاي البرنامج بيستلمهم، استخدمت node بدل Chrome يطبعلي الـ arguments اللي وصلته ([[process.argv.slice(1)]] = الـ arguments من غير اسم البرنامج):

| اللي كتبته | اللي وصل للبرنامج |
|---|---|
| [[& $node -e "..." "a b" c]] | [[[ 'a b', 'c' ]]]: اللي بين علامات تنصيص بيوصل argument واحد |
| [[$a = @("x y", "--flag")]] ثم [[& $node -e "..." $a]] | [[[ 'x y', '--flag' ]]]: كل عنصر في الـ array بيوصل argument لوحده |
| [[& $node -e "..." "x y --flag"]] | [[[ 'x y --flag' ]]]: نص واحد طويل بيوصل argument واحد مش تلاتة |

السطر التاني: كل عنصر في الـ array وصل لوحده، و [["x y"]] فضل argument واحد رغم المسافة. والتالت: string واحد = argument واحد طويل، والبرنامج مش هيفهم إن فيه flag جوّاه.

---

## الخلاصة

| السطر بيبدأ بـ | محتاج [[&]]؟ |
|---|---|
| كلمة عادية: [[node]] [[git]] | لأ، PowerShell بيعرف إنها أمر لوحده |
| مسار من غير مسافات ولا علامات تنصيص: [[C:\tools\x.exe]] | لأ، بيتشغّل زي الكلمة العادية |
| علامات تنصيص: [["C:\Program Files\..."]] | **أيوه**، وإلا هيتعامل معاه كنص يطبعه |
| متغير: [[$node]] | **أيوه**، وإلا هيطبع قيمته أو يطلع error |

و [[&]] بيشغّل البرنامج **في نفس النافذة** وناتجه قدامك، عكس [[Start-Process]] اللي بيفتحه لوحده. ومتسمّيش الـ array [[$args]]: ده متغير محجوز في PowerShell.`,
          lines: [
            R`بنحط المسار الكامل لـ node.exe في متغير عشان منكتبوش كل مرة. علامات التنصيص لازمة لأن [[Program Files]] فيه مسافة. السطر ده بيحفظ نص بس، مبيشغّلش حاجة.`,
            R`لما السطر يبدأ بنص بين علامات تنصيص، PowerShell بيعتبره قيمة عايز يطبعها مش أمر يشغّله، فلما يلاقي [[--version]] بعده بيطلع error «Unexpected token 'version'». ده أشهر error لما تنسخ مسار برنامج من Explorer وتلزقه في الترمنال.`,
            R`[[&]] (اسمه call operator) بيقول لـ PowerShell «اللي بعدي ده برنامج شغّله، والباقي arguments ليه». فبيشغّل node ويطبع نسخته. أي سطر أوله نص أو متغير وعايزه يتنفّذ كأمر، لازم [[&]] في أوله.`,
            R`نفس الحاجة بالمتغير: من غير [[&]]، [[$node --version]] بيطلع نفس error «Unexpected token» لأن PowerShell شايف متغير وبعده كلام. مع [[&]] قيمة المتغير بتبقى البرنامج اللي يتشغّل.`,
            R`مسار Chrome في متغير بنفس الفكرة: فيه مسافات فلازم علامات تنصيص، وهنشغّله بـ [[&]] بعد سطرين. ده المكان المعتاد لنسخة 64 بت؛ لو Chrome متسطّب في مكان تاني، [[Test-Path $chrome]] هيرجّع False وتعرف تصلّح المسار.`,
            R`array فيها الـ arguments، كل واحد عنصر لوحده: [[--headless=new]] من غير نافذة، و [[--screenshot=...]] مكان الصورة، وآخر واحد اللينك. و [[$env:TEMP]] جوه النص بيتبدّل بفولدر الملفات المؤقتة لأن علامات التنصيص double.`,
            R`[[&]] لما يلاقي array بعد البرنامج بيبعت كل عنصر كـ argument منفصل، والعنصر اللي فيه مسافة بيتحط بين علامات تنصيص لوحده، فالبرنامج بيستلمه زي ما هو. ده أنضف من إنك تبني نص واحد طويل بالـ arguments وتتلخبط في التنصيص.`,
          ],
          sol: R`من غير [[&]]: جربتها على PowerShell 7.6 والمسار بين علامات تنصيص، فطلع ParserError: [[Unexpected token 'version' in expression or statement.]]، وفي 5.1 ومعاه سطر تاني [[The '--' operator works only on variables or on properties.]]، لأن PowerShell شاف نص وبعده حاجة مش مفهومة. ولو كتبت المسار لوحده من غير أي arguments هيطبعه كنص وخلاص.

مع [[&]] قبلها: طبعت نسخة node زي [[v22.22.2]]. ونفس الحكاية [[& $node --version]]. أما [[$node --version]] من غير [[&]] بيطلع نفس الـ ParserError. القاعدة: لو السطر بيبدأ بـ علامة تنصيص أو [[$]] وانت عايز تشغّل، حط [[&]] قبله.`
        },
        {
          cmd: "screenshots.ps1",
          title: "صوّر صفحات موقعك بـ Chrome من غير أي مكتبة",
          desc: R`Chrome نفسه يقدر يصوّر صفحة من غير ما يفتح نافذة: [[--headless=new --screenshot=file.png --window-size=1440,900]]. لوب على لستة صفحات بمقاسات مختلفة، و [[Start-Process -Wait]] يستنى كل صورة تخلص، و [[--virtual-time-budget]] يدّي الصفحة وقت تحمّل الـ JavaScript والخطوط. وخد بالك: Chrome headless مبيرسمش الصفحة أضيق من حوالي 504، فمقاس 390 بيطلع صورة مقصوصة مش شكل موبايل، وشكل الموبايل بيتعمل بـ iframe (الجزء ٥ في الشرح).`,
          example: R`$outDir = Join-Path $env:TEMP "shots"
New-Item -ItemType Directory -Force $outDir | Out-Null
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
if (-not (Test-Path $chrome)) { $chrome = "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" }

$pages = @(
  @{ file = "home.png";    url = "http://localhost:3000/";        w = 1440; h = 900 },
  @{ file = "home-m.png";  url = "http://localhost:3000/";        w = 540;  h = 844 },
  @{ file = "contact.png"; url = "http://localhost:3000/contact"; w = 1440; h = 1000 }
)

foreach ($p in $pages) {
  $out = Join-Path $outDir $p.file
  Remove-Item $out -ErrorAction SilentlyContinue
  $chromeArgs = @("--headless=new", "--disable-gpu", "--hide-scrollbars",
    "--user-data-dir=$env:TEMP\shot-profile", "--window-size=$($p.w),$($p.h)",
    "--virtual-time-budget=4000", "--screenshot=$out", $p.url)
  Start-Process $chrome -ArgumentList $chromeArgs -Wait
  if (Test-Path $out) { Write-Host "OK   $($p.file)" } else { Write-Host "FAIL $($p.file)" -ForegroundColor Red }
}
ii $outDir`,
          try: "شغّل موقعك محليًا، وغيّر اللستة لصفحاتك، وقارن صورة اللابتوب بالصورة الضيقة.",
          practice: [
            { lvl: 'سريع', t: R`صوّر صفحة واحدة بس بـ Chrome (أو Edge: [[msedge.exe]] Chromium برضه وبيقبل نفس الـ flags، اتجرّب): غيّر [[$pages]] لعنصر واحد فيه [[https://example.com]].`, done: R`ملف الصورة موجود و [[(Get-Item $out).Length]] أكبر من صفر، والسطر اللي اتطبع [[OK]] مش [[FAIL]].`, sol: R`~~~powershell
$pages = @( @{ file = "example.png"; url = "https://example.com"; w = 1440; h = 900 } )
~~~

(وباقي السكربت زي الدرس.)

~~~text الناتج (Chrome، 7.7 و 5.1)
OK   example.png
~~~

و [[(Get-Item $out).Length]] = [[38340]] بايت.

**ليه:** السكربت بيمسح الصورة القديمة الأول، فـ [[Test-Path]] بعد Chrome معناه إن Chrome كتب صورة **دلوقتي**. وحجم أكبر من صفر معناه إن الصورة مش ملف فاضي. لو بتجرّب بـ Edge: [[$chrome = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"]] ونفس الـ flags.` },
            { lvl: 'تطبيق', t: R`اعمل صفحة فيها مربع أزرق ملزوق في الشمال ومربع أحمر ملزوق في اليمين، وصوّرها مرة بـ [[--window-size=390,300]] ومرة بـ [[540,300]]. اقرا لون أول بكسل من الشمال وآخر بكسل من اليمين في كل صورة بـ [[System.Drawing]]: المربعين ظاهرين؟`, done: R`على 540 الشمال أزرق واليمين أحمر. على 390 اليمين **أبيض**: المربع الأحمر اتقص، مع إن عرض الصورة 390 بالظبط. يعني [[--window-size]] مقاس الصورة، مش العرض اللي الصفحة اترسمت عليه.`, sol: R`~~~powershell
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$lab = Join-Path $env:TEMP "edge-lab"; New-Item -ItemType Directory -Force $lab | Out-Null
Set-Content "$lab\edge.html" '<!doctype html><style>body{margin:0} div{position:fixed;top:0;width:100px;height:50px} #l{left:0;background:blue} #r{right:0;background:red}</style><div id="l"></div><div id="r"></div>'
$url = "file:///" + ("$lab\edge.html" -replace '\\', '/')
Add-Type -AssemblyName System.Drawing
foreach ($w in 390, 540) {
  $out = "$lab\edge-$w.png"
  Start-Process $chrome -ArgumentList @("--headless=new", "--disable-gpu", "--hide-scrollbars",
    "--user-data-dir=$lab\p$w", "--window-size=$w,300", "--screenshot=$out", $url) -Wait
  $img = [System.Drawing.Bitmap]::FromFile($out)
  $left = $img.GetPixel(5, 25); $right = $img.GetPixel($img.Width - 5, 25)
  "window $w  image $($img.Width)x$($img.Height)  left=$($left.Name)  right=$($right.Name)"
  $img.Dispose()
}
~~~

~~~text الناتج (Chrome 159، pwsh 7.7 و powershell 5.1)
window 390  image 390x300  left=ff0000ff  right=ffffffff
window 540  image 540x300  left=ff0000ff  right=ffff0000
~~~

**ليه:** [[.Name]] بتاع اللون بيطلع ARGB بالـ hex: [[ff0000ff]] أزرق، و [[ffff0000]] أحمر، و [[ffffffff]] أبيض. [[position:fixed]] مع [[right:0]] بيلزق المربع الأحمر في آخر عرض الصفحة بالظبط، فلو اختفى من الصورة يبقى الصفحة اترسمت أعرض من الصورة واتقصت. السبب في الجزء ٥ من الشرح: Chrome headless مبيرسمش الصفحة أضيق من حوالي 504. و [[$img.Dispose()]] مهم: من غيره الملف بيفضل مقفول عند PowerShell ومتقدرش تمسحه أو تكتب فوقه في التشغيلة الجاية. وكل [[--user-data-dir]] لوحده لكل صورة عشان تشغيلة متمسكش البروفايل على اللي بعدها.` },
            { lvl: 'تحدي', t: R`زوّد فحص: لو الصورة أصغر من ١٠ KB اعتبرها FAIL (غالبًا صفحة فاضية أو error)، وفي الآخر اطبع عدد OK و FAIL واخرج بـ [[exit 1]] لو فيه FAIL.`, done: R`صفحة HTML فيها عنوان واحد بس بتطلع صورة حوالي ٧ KB بمقاس 1440 (وحوالي ٤ KB بمقاس 540) فبتبقى FAIL، وصفحة موقعك الحقيقية بتبقى OK، و [[$LASTEXITCODE]] بعد السكربت بيقول [[1]] لو فيه ولو صورة واحدة فاشلة.`, sol: R`**التعديل:** بدل سطر الـ OK/FAIL في الدرس:

~~~powershell
$ok = 0; $fail = 0
# جوه الـ foreach، بعد Start-Process:
if ((Test-Path $out) -and (Get-Item $out).Length -ge 10KB) { $ok++; Write-Host "OK   $($p.file)" }
else { $fail++; Write-Host "FAIL $($p.file)" -ForegroundColor Red }
# بعد الـ foreach:
"OK=$ok FAIL=$fail"
if ($fail) { exit 1 }
~~~

~~~text الناتج (صفحة غنية، وصفحة فيها عنوان بس، 7.7 و 5.1)
OK   rich.png
FAIL thin.png
OK=1 FAIL=1
~~~

وبعدها [[$LASTEXITCODE]] = [[1]] لما السكربت اتشغّل بـ [[pwsh -File]].

**الأحجام اللي اتقاست:** صفحة فيها [[<h1>Hello</h1>]] بس = ٦٩٠٧ بايت (حوالي ٧ KB) بمقاس 1440، وصفحة متجر فيها header ملوّن و ٩ كروت = ١٥٦٤٢٧ بايت. فحد الـ 10KB بيفصل بينهم بوضوح. الحد ده تقريبي: صفحة بيضا كبيرة ممكن تبقى فوقه، فهو بيمسك «فاضي تمامًا» بس.

**ليه [[exit 1]]:** أي أداة بتشغّل السكربت (CI، أو سكربت تاني) بتعرف إنه فشل من الكود، من غير ما تقرا الكلام.` },
          ],
          flag: "script",
          deep: {
            why: "عايز صور لصفحات موقعك: للـ README، أو تبعتها لعميل، أو تتأكد إن شكل الموبايل مش بايظ قبل الرفع. Playwright و Puppeteer بيسطّبوا متصفح كامل ومكتبات، و Chrome اللي على جهازك أصلًا بيعمل ده بفلاجات.",
            how: R`[[--headless=new]] بيشغّل Chrome من غير نافذة (و [[new]] هي النسخة اللي بترسم الصفحة زي Chrome العادي بالظبط). و [[--screenshot=path]] بيصوّر ويقفل. و [[--window-size]] مقاس الصورة. الصفحة بتترسم على نفس العرض بس مش أضيق من حوالي 504: أي عرض أقل بيطلع صورة مقصوصة من اليمين، فأضيق مقاس آمن 540، وشكل موبايل 390 بيتعمل بـ iframe (الجزء ٥ في الشرح).

[[--virtual-time-budget=4000]] بيدّي الصفحة ٤ ثواني «افتراضية» تحمّل فيها الـ JavaScript والصور والخطوط قبل التصوير، ومن غيره ممكن تتصوّر فاضية أو نصها. و [[--user-data-dir]] بروفايل منفصل، عشان لو Chrome بتاعك مفتوح ميحصلش تعارض ومتتأثرش إعداداتك.

اللستة array من hashtables: كل [[@{ }]] فيه اسم الملف واللينك والمقاس، والـ [[foreach]] بيلف عليهم. فإضافة صفحة سطر واحد.

[[Remove-Item]] للصورة القديمة قبل التصوير مهم: من غيره، لو التصوير فشل، [[Test-Path]] هيلاقي الصورة القديمة ويقولك OK.

[[Start-Process -Wait]] بيستنى Chrome يقفل قبل ما يكمّل، فالفحص بعده دقيق. وفي الآخر [[ii]] بيفتح فولدر الصور.`,
            when: "قبل ما ترفع تعديل في التصميم، أو تعمل صور للـ README أو لعرض، أو تقارن شكل صفحة قبل وبعد تعديل.",
            mistakes: R`في مشروع حقيقي السكربت كان فيه مسارات كاملة فيها اسم اليوزر على الجهاز، فمش هيشتغل عند حد تاني، و [[$env:TEMP]] بتحل ده. وكان بيسمّي الـ array [[$args]] وده متغير محجوز. ومكانش بيمسح الصورة القديمة، فالـ OK كان ممكن يكذب. وخلي بالك إن [[-ArgumentList]] في PowerShell 5.1 و 7 (جربته على 7.6) بيلزق العناصر بمسافات من غير علامات تنصيص، فأي مسار فيه مسافة (زي اسم يوزر فيه مسافة) لازم تحطله علامات تنصيص بنفسك جوه العنصر.`
          },
          teach: R`## الفكرة

السكربت بيلف على لستة صفحات، ولكل صفحة بيشغّل Chrome من غير نافذة يصوّرها بمقاس معين، وبعدين يتأكد إن الصورة اتعملت. هنمشي عليه بالترتيب، ٤ أجزاء: التجهيز، واللستة، واللوب، والآخر.

اتجرب في PowerShell 7.6 على ويندوز ١١ عليه Chrome، وعلى سيرفر node صغير شغّلته على [[localhost:3000]] بيرد بصفحة فيها عنوان. شغّلت السكربت كله ما عدا آخر سطر ([[ii]]) عشان ميفتحش Explorer.

---

## الجزء ١: التجهيز

### [[$outDir = Join-Path $env:TEMP "shots"]]

- [[$env:TEMP]] متغير بيئة فيه فولدر الملفات المؤقتة لليوزر الحالي.
- [[Join-Path]] بيلزق جزئين مسار ويحط [[\]] بينهم صح.

~~~text قيمة $outDir هنا
C:\Users\ali\AppData\Local\Temp\shots
~~~

ليه مش مسار ثابت زي [[C:\Users\ali\shots]]؟ لأن السكربت ده هيشتغل عند حد تاني اسمه مش ali.

### [[New-Item -ItemType Directory -Force $outDir | Out-Null]]

اعمل الفولدر. [[-Force]]: لو موجود متطلعش error. و [[| Out-Null]]: ارمي الناتج (الجدول اللي New-Item بيطبعه) عشان الشاشة تفضل نضيفة.

### السطرين بتوع Chrome

~~~powershell
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
if (-not (Test-Path $chrome)) { $chrome = "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" }
~~~

المكان المعتاد الأول. ولو مش موجود ([[-not (Test-Path ...)]])، جرّب مكان النسخة القديمة 32-bit في [[Program Files (x86)]].

---

## الجزء ٢: اللستة

~~~powershell
$pages = @(
  @{ file = "home.png";    url = "http://localhost:3000/";        w = 1440; h = 900 },
  ...
)
~~~

| الحتة | معناها |
|---|---|
| [[@( ... )]] | array: لستة الصفحات بالترتيب |
| [[@{ ... }]] | hashtable: صفحة واحدة، فيها مفاتيح وقيم |
| [[file]] | اسم ملف الصورة اللي هتتحفظ |
| [[url]] | لينك الصفحة اللي هتتصوّر |
| [[w]] / [[h]] | العرض والطول بالـ pixel |
| [[,]] بين الـ hashtables | فاصل بين عناصر اللستة |

جربت: [[$pages.Count]] طلع [[3]]، و [[$pages[0].GetType().Name]] طلع [[Hashtable]]. والمقاسات: 1440×900 لابتوب، و 540×844 عرض ضيق: أضيق عرض Chrome headless بيرسم عليه الصفحة كاملة (الجزء ٥).

---

## الجزء ٣: اللوب

### [[foreach ($p in $pages) {]]

لكل عنصر في [[$pages]]، حطه في [[$p]] ونفّذ اللي بين [[{ }]]. فأول دورة [[$p.file]] = [[home.png]].

### [[$out = Join-Path $outDir $p.file]]

مسار الصورة الكامل.

### [[Remove-Item $out -ErrorAction SilentlyContinue]]

امسح الصورة القديمة لو موجودة. و [[-ErrorAction SilentlyContinue]]: لو مش موجودة (أول مرة)، متطلعش error. ليه نمسح؟ لأن الفحص في الآخر بيسأل «الصورة موجودة؟»، ولو القديمة لسه هناك والتصوير فشل، الإجابة هتبقى «أيوه» وهي غلط.

### الـ arguments

~~~powershell
$chromeArgs = @("--headless=new", "--disable-gpu", "--hide-scrollbars",
  "--user-data-dir=$env:TEMP\shot-profile", "--window-size=$($p.w),$($p.h)",
  "--virtual-time-budget=4000", "--screenshot=$out", $p.url)
~~~

السطر مكسور على ٣ سطور من غير backtick، لأن PowerShell عارف إن الأقواس [[@(]] لسه مقفلتش.

| الـ flag | معناه |
|---|---|
| [[--headless=new]] | من غير نافذة، بنفس محرك الرسم بتاع Chrome العادي |
| [[--disable-gpu]] | من غير كارت الشاشة |
| [[--hide-scrollbars]] | من غير شريط التمرير في الصورة |
| [[--user-data-dir=...]] | بروفايل منفصل، عشان ميتخانقش مع Chrome بتاعك لو مفتوح |
| [[--window-size=W,H]] | مقاس النافذة بالـ pixel: العرض وبعدين الطول. ده مقاس الصورة، والصفحة مبتترسمش أضيق من حوالي 504 (الجزء ٥) |
| [[--virtual-time-budget=4000]] | ادّي الصفحة ٤٠٠٠ ملي ثانية «افتراضية» تحمّل فيها قبل التصوير |
| [[--screenshot=path]] | صوّر واحفظ هنا، واقفل |
| [[$p.url]] | اللينك (آخر argument) |

#### ليه [[$($p.w)]] مش [[$p.w]]؟

جوه نص بين double quotes، PowerShell بيبدّل المتغير البسيط بس. جربت الاتنين:

~~~text الناتج
"--window-size=$($pages[1].w),$($pages[1].h)"  →  --window-size=540,844
"--window-size=$pages[1].w"                    →  --window-size=System.Collections.Hashtable System.Collections.Hashtable System.Collections.Hashtable[1].w
~~~

من غير [[$( )]] حط [[$pages]] كله نص، وساب [[[1].w]] كلام عادي. [[$( )]] = «نفّذ اللي جوّا وحط ناتجه».

### [[Start-Process $chrome -ArgumentList $chromeArgs -Wait]]

شغّل Chrome بالـ arguments، و [[-Wait]] استنى لحد ما يقفل. Chrome بيقفل لوحده بعد ما يحفظ الصورة، فلما السطر ده يخلص تبقى الصورة جاهزة.

### سطر الفحص

~~~powershell
if (Test-Path $out) { Write-Host "OK   $($p.file)" } else { Write-Host "FAIL $($p.file)" -ForegroundColor Red }
~~~

الصورة موجودة؟ اطبع OK. مش موجودة؟ اطبع FAIL بالأحمر. [[Write-Host]] بيكتب على الشاشة مباشرة، و [[-ForegroundColor Red]] لون الكلام.

---

## الجزء ٤: [[ii $outDir]]

افتح فولدر الصور في Explorer (اختصار Invoke-Item).

---

## الناتج

~~~text الناتج
OK   home.png
OK   home-m.png
OK   contact.png
~~~

والصور نفسها:

~~~text الملفات ومقاساتها
home.png      9896 bytes   1440x900
home-m.png    7273 bytes   540x844
contact.png   9048 bytes   1440x1000
~~~

المقاس طالع بالظبط زي [[w]] و [[h]] في اللستة (قريته من الصورة نفسها بـ System.Drawing). الموقع في التجربة سيرفر Node صغير على 3000 فيه header و ٦ كروت، والكروت بتنزل تحت بعض تحت 600px بـ media query، فصورة الـ 540 طلعت الكروت عمود واحد.

---

## الجزء ٥: فخ المقاس الضيق (الصورة 390 والصفحة 504)

لو غيّرت [[w]] لـ 390 عشان تشوف شكل الموبايل، الصورة هتطلع 390 عرض فعلًا، بس **الصفحة جواها مش 390**. صوّرت نفس الموقع بـ [[--window-size=390,844]] على طول: الـ header والكروت ظاهرين، والكلام العربي كله **مش موجود**.

قست ده بصفحة فيها مربع أزرق ملزوق في الشمال ومربع أحمر 100px ملزوق في اليمين (تمرين «تطبيق» تحت)، ودورت على مكان الأحمر في الصورة بالبكسل (7.7 و 5.1، نفس الأرقام):

| [[--window-size]] | عرض الصورة | المربع الأحمر |
|---|---|---|
| 390 | 390 | مش موجود |
| 500 | 500 | من 404 لـ 499: 96px بس، يعني اتقص 4 |
| 540 | 540 | من 440 لـ 539: كامل |
| 800 | 800 | من 700 لـ 799: كامل |

وصفحة بتكتب [[innerWidth]] بتاعها طلّعت [[504]] على 390 و 480 و 500 (في 7.7 و 5.1، Chrome 159). يعني الصفحة بتترسم على عرض النافذة بس مش أقل من 504 تقريبًا، والصورة بتتقص على [[--window-size]]. وفيه رقمين ممكن يلخبطوك: نفس الصفحة وهي بتحمّل قرت [[innerWidth]] أقل من النافذة بـ 18 (540 بقت 522، و 800 بقت 782، و 1440 بقت 1422، زي «768 طلعت 750» في كورس CSS)، لكن في الصورة نفسها المربع الأحمر لازق في آخر عرض النافذة بالظبط. يعني الرقم اللي الـ JavaScript قراه وقت التحميل مش دايمًا العرض اللي اتصوّر، فاتأكد من الصورة نفسها زي التمرين. وده أوحش في موقع عربي: الصفحة [[dir="rtl"]] بتبدأ من اليمين، فاللي بيتقص هو أول الكلام والـ logo والـ menu.

**القاعدة:** أقل عرض تصوّر بيه على طول 540 (أي رقم من 504 وطالع). ولو محتاج شكل موبايل 390 بالظبط، حط الصفحة في [[iframe]] عرضه 390 جوه صفحة أكبر، وقص الصورة:

~~~powershell
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$lab = Join-Path $env:TEMP "phone-shot"; New-Item -ItemType Directory -Force $lab | Out-Null
$target = "http://localhost:3000/"
Set-Content "$lab\phone.html" ('<!doctype html><style>body{margin:0}iframe{display:block;width:390px;height:844px;border:0}</style><iframe src="' + $target + '"></iframe>')
$big = "$lab\phone-big.png"; $out = "$lab\phone.png"
Start-Process $chrome -ArgumentList @("--headless=new", "--disable-gpu", "--hide-scrollbars", "--user-data-dir=$lab\profile",
  "--window-size=540,900", "--virtual-time-budget=4000", "--screenshot=$big", ("file:///" + ("$lab\phone.html" -replace '\\', '/'))) -Wait
Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::FromFile($big)
$crop = $img.Clone([System.Drawing.Rectangle]::new(0, 0, 390, 844), $img.PixelFormat)
$crop.Save($out); "$($img.Width)x$($img.Height) -> $($crop.Width)x$($crop.Height)"
$crop.Dispose(); $img.Dispose()
~~~

~~~text الناتج (7.7 و 5.1)
540x900 -> 390x844
~~~

والصورة المقصوصة فيها الموقع بعرض 390 حقيقي: اسم المتجر والكروت كاملين وتحت بعض. وصفحة [[innerWidth]] جوه نفس الـ iframe كتبت [[width=390]].

| السطر | بيعمل إيه |
|---|---|
| [[phone.html]] | صفحة صغيرة فيها iframe 390×844 من غير border ولا margin، فبيبدأ من البكسل 0,0 |
| [[--window-size=540,900]] | أكبر من الـ iframe وفوق حد الـ 504، فالـ iframe كله باين ومش مقصوص |
| [[$img.Clone([System.Drawing.Rectangle]::new(0, 0, 390, 844), $img.PixelFormat)]] | بيقص المستطيل اللي فيه الـ iframe بس: من 0,0 بعرض 390 وطول 844 |
| [[$crop.Save($out)]] | بيحفظ الصورة المقصوصة، و [[Dispose()]] للاتنين بيفك قفل الملفات |

موقع بيبعت [[X-Frame-Options: DENY]] أو [[Content-Security-Policy: frame-ancestors]] بيمنع نفسه يتفتح في iframe، فالجزء ده هيطلع فاضي (من توثيق MDN، متجربش هنا). موقعك وانت بتطوّره محليًا غالبًا مش بيبعتهم.

الحالة دي بالتفصيل (القياس على كذا عرض، وفخ تاني لما الـ iframe يبقى عليه [[sandbox]] والشاشة مكبّرة 125%) في درس «الصورة بايظة والصفحة سليمة» في كورس «فحص الكود».

---

## الخلاصة


| الخطوة | السطر | ليه |
|---|---|---|
| ١ | [[$outDir]] + [[New-Item]] | فولدر في TEMP يشتغل على أي جهاز |
| ٢ | [[$chrome]] + [[if]] | لاقي Chrome في المكانين |
| ٣ | [[$pages]] | الصفحات والمقاسات: إضافة صفحة = سطر |
| ٤ | [[Remove-Item]] | عشان الفحص ميتخدعش |
| ٥ | [[$chromeArgs]] | كل flag عنصر لوحده |
| ٦ | [[Start-Process ... -Wait]] | استنى الصورة |
| ٧ | [[if (Test-Path $out)]] | OK أو FAIL |
| ٨ | [[ii $outDir]] | افتح الفولدر |

على لينكس والماك نفس الفكرة شغالة بـ [[google-chrome]] أو [[chromium]] بنفس الـ flags، والسكربت محتاج يتغير فيه مسار Chrome بس (من دليل Chrome headless، مش متجرب هنا).`,
          lines: [
            R`[[Join-Path]] بيركّب مسار من حتتين وبيحط [[\]] بينهم صح: [[$env:TEMP]] فولدر الملفات المؤقتة لليوزر الحالي، و shots فولدر جواه. كده السكربت يشتغل على أي جهاز من غير ما تكتب مسار فيه اسم يوزر معين.`,
            R`[[-ItemType Directory -Force]] بيعمل الفولدر، ولو موجود مبيطلعش error، فالسكربت يتشغّل كذا مرة عادي. و [[| Out-Null]] بيرمي السطر اللي New-Item بيطبعه عشان الشاشة تفضل نضيفة.`,
            R`المكان المعتاد لـ Chrome على ويندوز 64 بت. بنحطه في متغير بين علامات تنصيص عشان المسافات في [[Program Files]]، وهنشغّله بعدين بـ [[Start-Process]].`,
            R`[[Test-Path]] بيسأل الملف موجود؟ و [[-not]] بتقلب الإجابة، فلو Chrome مش في المكان الأول المتغير بياخد مسار [[Program Files (x86)]]، اللي فيه النسخ القديمة أو الـ 32 بت. الأقواس حوالين [[Test-Path $chrome]] لازمة عشان [[-not]] تشتغل على الناتج.`,
            R`بداية array بـ [[@(]]. ولأن القوس لسه مفتوح، PowerShell بيكمّل قراية السطور اللي تحت لحد ما يتقفل، فمش محتاج backtick. كل عنصر فيها hashtable بيوصف صورة واحدة.`,
            R`أول صفحة: hashtable فيها [[file]] اسم الصورة، و [[url]] الصفحة، و [[w]] و [[h]] المقاس بالـ pixel. و 1440×900 مقاس لابتوب معتاد. والفاصلة في الآخر بتفصل العنصر ده عن اللي بعده.`,
            R`نفس الصفحة الرئيسية بعرض 540×844، عشان تشوف الـ responsive design (الـ media queries بتاعة الشاشات الصغيرة). 540 مش 390 لأن Chrome headless مبيرسمش الصفحة أضيق من حوالي 504، وشكل الموبايل الحقيقي في الجزء ٥ من الشرح، وباسم صورة مختلف [[home-m.png]] عشان متتكتبش فوق الأولى.`,
            R`صفحة التواصل بمقاس لابتوب وطول أكبر (1000) عشان الفورم كله يبان في الصورة. ده آخر عنصر، فمفيش فاصلة بعده.`,
            R`[[)]] بيقفل الـ array، ودلوقتي [[$pages]] فيها ٣ hashtables.`,
            R`[[foreach]] بيلف على [[$pages]]، وفي كل لفة [[$p]] بيبقى hashtable صفحة واحدة، فتقرا منه [[$p.file]] و [[$p.url]]. الكود اللي بين [[{ }]] بيتكرر ٣ مرات، مرة لكل صفحة.`,
            R`مسار الصورة الكامل: فولدر الصور + اسم الملف من الـ hashtable، مثلًا [[...\shots\home.png]]. بنحسبه مرة واحدة ونستخدمه في المسح والتصوير والفحص.`,
            R`بيمسح الصورة القديمة لو موجودة، و [[-ErrorAction SilentlyContinue]] بيسكّت الـ error لو مش موجودة (زي أول تشغيل). من غير المسح، لو Chrome فشل المرة دي، الفحص اللي تحت هيلاقي صورة المرة اللي فاتت ويقول OK.`,
            R`بداية array الـ arguments: [[--headless=new]] يشغّل Chrome من غير نافذة، و [[--disable-gpu]] من غير كارت الشاشة، و [[--hide-scrollbars]] عشان شريط التمرير ميطلعش في الصورة. السطر بيخلص بفاصلة والقوس مفتوح، فالـ array مكمّلة تحت.`,
            R`[[--user-data-dir]] بروفايل منفصل في TEMP، عشان ميتخانقش مع Chrome بتاعك لو مفتوح. و [[--window-size=$($p.w),$($p.h)]] المقاس من الـ hashtable: [[$( )]] لازمة جوه النص، لأن [[$p.w]] لوحدها جوه علامات التنصيص بتطلع [[System.Collections.Hashtable.w]] بدل الرقم.`,
            R`[[--virtual-time-budget=4000]] بيدّي الصفحة ٤ ثواني «افتراضية» تحمّل فيها الـ JavaScript والصور قبل التصوير، و [[--screenshot=$out]] مكان الحفظ، وآخر عنصر اللينك نفسه. القوس هنا بيقفل الـ array.`,
            R`[[Start-Process]] بيشغّل Chrome و [[-ArgumentList]] بيبعتله الـ array، و [[-Wait]] بيستنى لحد ما يصوّر ويقفل قبل السطر اللي بعده. من غير [[-Wait]] الفحص هيحصل قبل ما الصورة تتعمل ويقول FAIL. وخلي بالك: Start-Process مش بيحط علامات تنصيص حوالين عنصر فيه مسافة، فلو مسار TEMP فيه مسافة الـ argument هيتقسم.`,
            R`[[Test-Path $out]] الصورة اتعملت فعلًا؟ لو آه يطبع OK واسم الملف، لو لأ يطبع FAIL بالأحمر بـ [[-ForegroundColor Red]]. و [[$($p.file)]] بنفس سبب [[$( )]] اللي فوق.`,
            R`[[}]] بيقفل لوب الـ foreach.`,
            R`[[ii]] اختصار Invoke-Item: بيفتح فولدر الصور في Explorer عشان تبص على الصور على طول.`,
          ],
          sol: R`شغّل موقعك ([[npm run dev]] مثلًا على 3000) وبعدين السكربت. هيطبع [[OK   home.png]] و [[OK   home-m.png]] و [[OK   contact.png]] بالأخضر، وفي الآخر يفتح فولدر [[%TEMP%\shots]]. Chrome نفسه ممكن يطبع سطر زيادة فيه «written to file»، ده طبيعي.

الصورة الأولى عرضها 1440 والتانية 540، ولو موقعك responsive فيه media queries للشاشات الصغيرة، الصورة الضيقة هتبان بالـ menu المقفول والعناصر تحت بعض. ولو الصورة الضيقة فيها نفس ترتيب اللابتوب بس مزنوق أو طالع برّه، يبقى مفيش media query للعرض ده. والـ viewport meta بيفرق على الموبايل الحقيقي بس: في Chrome headless صفحة من غيره وصفحة بيه طلّعوا نفس [[innerWidth]] بالظبط. ولو كله OK بس الصور فيها «This site can't be reached»، السيرفر مكانش شغال، لأن Chrome بيصوّر صفحة الـ error عادي. و [[FAIL]] مع error إن الملف مش موجود معناه مسار Chrome غلط عندك.`
        },
        {
          cmd: "Get-Service",
          title: "خدمات ويندوز",
          desc: R`الخدمات (services) برامج ويندوز بيشغّلها في الخلفية من غير نافذة، زي Windows Update والطباعة و Docker و Postgres لو متسطب كخدمة. [[Get-Service]] بيعرضها بعمود [[Status]] (Running أو Stopped) و [[Name]] (الاسم القصير اللي بتستخدمه في الأوامر) و [[DisplayName]] (الاسم الطويل). المقابل في لينكس [[systemctl list-units --type=service]].

[[Where-Object Status -eq Running]] الشغالة بس، و [[*docker*]] أي خدمة اسمها فيه docker (النجوم wildcard). و [[Restart-Service]] بيوقف الخدمة ويشغّلها تاني، ومعاه [[Start-Service]] و [[Stop-Service]].

تحذير: Start و Stop و Restart محتاجين PowerShell مفتوح كأدمن، وإلا هيطلع error فيه «Cannot open ... service». وقبل ما توقف خدمة متعرفهاش، اقرا DisplayName بتاعها، فيه خدمات النظام محتاجها. والأوامر دي ويندوز بس.`,
          example: R`Get-Service | Where-Object Status -eq Running
Get-Service *docker*
Restart-Service com.docker.service`,
          try: "اعرف حالة خدمة Docker أو أي خدمة عندك.",
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** عدّ الخدمات الشغالة والواقفة: [[Get-Service | Group-Object Status -NoElement]].`, done: R`سطر لكل حالة (غالبًا Running و Stopped)، ومجموعهم بيساوي [[(Get-Service).Count]].`, sol: R`~~~powershell
Get-Service | Group-Object Status -NoElement
(Get-Service).Count
~~~

~~~text الناتج (جهاز التجربة، 7.7)
Count Name
----- ----
  167 Stopped
  145 Running

312
~~~

**ليه:** [[Group-Object Status]] بيعدّ الخدمات بحالتها، و ١٦٧ + ١٤٥ = ٣١٢. الواقف أكتر من الشغال طبيعي: أغلب خدمات ويندوز Manual وبتشتغل لما حد يحتاجها. حالات تانية ممكن تشوفها لثواني: [[StartPending]] و [[StopPending]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[Get-Service -Name nosuchsvc]]، وبعدين نفس الأمر بـ [[-ErrorAction SilentlyContinue]] جوه [[if]] يطبع «مش متسطبة».`, done: R`الأول بيطلع [[Cannot find any service with service name 'nosuchsvc'.]]، والتاني بيطبع رسالتك بس من غير أحمر. ونفس السطر على [[Spooler]] (خدمة الطباعة) بيرجّع الخدمة.`, sol: R`~~~powershell
Get-Service -Name nosuchsvc
if (Get-Service -Name nosuchsvc -ErrorAction SilentlyContinue) { 'installed' } else { 'مش متسطبة' }
Get-Service -Name Spooler
~~~

~~~text الناتج (7.7)
Get-Service: Cannot find any service with service name 'nosuchsvc'.
مش متسطبة

Status   Name               DisplayName
------   ----               -----------
Running  Spooler            Print Spooler
~~~

**ليه:** نفس فكرة [[Get-Command]] و [[Get-Process]]: الأمر بيرجّع object لو لقى، ولا حاجة لو ملقاش، و [[SilentlyContinue]] بيخفي الأحمر بس. فالـ if بيدّيك «متسطبة ولا لأ» من غير ما السكربت يطلع شكله مكسور. في 5.1 نفس الرسالة بالشكل القديم.` },
            { lvl: 'تحدي', t: R`**مسألة:** الخدمات اللي المفروض تبدأ مع الويندوز ومش شغالة: [[Get-Service | Where-Object { $_.StartType -eq 'Automatic' -and $_.Status -ne 'Running' } | Select-Object Name, DisplayName]]. قراية بس.`, done: R`كل سطر في الناتج [[StartType]] بتاعه Automatic وحالته مش Running (ممكن الناتج يبقى فاضي، أو فيه خدمات بتشتغل وتقف لوحدها زي خدمات التحديث، وده طبيعي).`, sol: R`~~~powershell
Get-Service | Where-Object { $_.StartType -eq 'Automatic' -and $_.Status -ne 'Running' } | Select-Object Name, Status, StartType
~~~

~~~text الناتج (جهاز التجربة: ١٢ خدمة؛ دي اللي من ويندوز نفسه، والباقي برامج متسطبة)
Name         Status  StartType
----         ------  ---------
MapsBroker   Stopped Automatic
sppsvc       Stopped Automatic
StiSvc       Stopped Automatic
WslInstaller Stopped Automatic
~~~

**ليه:** قراية بس. ومش كل سطر هنا مشكلة: [[sppsvc]] (التفعيل) بتشتغل وتقف لوحدها، و [[MapsBroker]] بتشتغل لما الخرائط تحتاج تحديث، وخدمات تحديث البرامج (زي [[edgeupdate]]) بتشتغل بجدول. خدمة Automatic **ووقفت بـ error** هي اللي تستاهل تبص عليها، وده في Event Viewer (وحدة اللوجات). وفيه نوع [[Automatic (Delayed Start)]]: [[StartType]] بتاعه برضه [[Automatic]] في PowerShell.` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** في Services بتشوف اسم «Windows Update»، بس الأوامر محتاجة الاسم القصير. لاقيه من الاسم اللي بيظهر بـ [[-DisplayName]] وwildcard.`, done: R`[[Get-Service -DisplayName '*Windows Update*']] بيرجّع [[wuauserv]]، وبقيت تقدر تكتب [[Get-Service wuauserv]] على طول، في 7 و 5.1.`, sol: R`~~~powershell
Get-Service -DisplayName '*Windows Update*' | Select-Object Name, DisplayName
~~~

~~~text الناتج (7.7 و 5.1)
Name       DisplayName
----       -----------
wuappupsvc Windows Update Automatic App Updater
wuauserv   Windows Update
~~~

**ليه:** كل خدمة ليها [[Name]] قصير (اللي الأوامر بتستخدمه، وبيتسجّل في الـ registry) و [[DisplayName]] (اللي بتشوفه في Services). [[-DisplayName]] بيقبل wildcard، والـ [[*]] من الناحيتين بيجيب أي اسم فيه الكلام ده، فطلع اتنين واللي بيطابق بالظبط هو [[wuauserv]]. من هنا [[Get-Service wuauserv]] على طول.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[(Get-Service Spooler).Status]] شكله نص [[Running]]. توقّع نوعه الحقيقي، وهل [[-eq 'Running']] هتشتغل عليه؟ وبعدين اتأكد بـ [[.GetType().Name]].`, done: R`النوع [[ServiceControllerStatus]] (enum مش string)، ومع ذلك [[(Get-Service Spooler).Status -eq 'Running']] بترجّع [[True]] لأن PowerShell بيحوّل النص للـ enum. بس خد بالك: قيمة غلط زي [['Runing']] بترجّع [[False]] ساكتة من غير error (اتجرّب في 7 و 5.1)، فغلطة إملا هتبان كأن الخدمة واقفة.`, sol: R`~~~powershell
(Get-Service Spooler).Status.GetType().Name
(Get-Service Spooler).Status -eq 'Running'
(Get-Service Spooler).Status -eq 'Runing'
~~~

~~~text الناتج (7.7 و 5.1)
ServiceControllerStatus
True
False
~~~

**ليه:** [[Status]] enum: لستة قيم ثابتة بأسامي ([[Running]] و [[Stopped]]...). لما تقارنه بنص، PowerShell بيحوّل النص للنوع اللي على الشمال، فـ [['Running']] اتحوّلت لقيمة الـ enum والمقارنة اشتغلت. بس [['Runing']] (غلطة إملا) رجّعت False من غير أي error، فسكربت فيه الغلطة دي هيقول دايمًا «الخدمة واقفة». والمفاجأة إن [[-eq [System.ServiceProcess.ServiceControllerStatus]::Runing]] برضه رجّعت False ساكتة (قراية عضو static مش موجود بترجّع [[$null]]). اللي بيمسك الغلطة هو الـ cast بنص: [[[System.ServiceProcess.ServiceControllerStatus]'Runing']] طلّع error فيه الأسامي الصح كلها:

~~~text
Cannot convert value "Runing" to type "System.ServiceProcess.ServiceControllerStatus". Error: "Unable to match the identifier name Runing to a valid enumerator name. Specify one of the following enumerator names and try again:
Stopped, StartPending, StopPending, Running, ContinuePending, PausePending, Paused"
~~~

في 5.1 النوع ده مبيتعرفش غير بعد أول [[Get-Service]] في الجلسة (قبلها: [[Unable to find type]]).` },
            { lvl: 'تحدي', t: R`**محاكاة:** في Windows Sandbox أو VM بس (مش جهازك): [[Stop-Service Spooler -WhatIf]]، وبعدين من نافذة أدمن [[Stop-Service Spooler]] و [[Get-Service Spooler]] و [[Start-Service Spooler]].`, done: R`الـ WhatIf طبع سطر [[What if]] ومغيّرش حاجة، و Status بقى [[Stopped]] بعد الإيقاف ورجع [[Running]] بعد التشغيل. وجرّبت نفس الإيقاف من نافذة مش أدمن في الـ Sandbox واتسجّلت الرسالة اللي طلعت.`, sol: R`**الجزء اللي اتشغّل (على جهاز التجربة، من غير أدمن):**

~~~powershell
Stop-Service Spooler -WhatIf
~~~

~~~text الناتج (7.7 و 5.1)
What if: Performing the operation "Stop-Service" on target "Print Spooler (Spooler)".
~~~

**الباقي من التوثيق (بيغيّر حالة النظام، فمكانه Sandbox أو VM، وماشغّلناهوش على جهاز حقيقي):**

~~~powershell
# من نافذة أدمن جوه Windows Sandbox:
Stop-Service Spooler
(Get-Service Spooler).Status      # Stopped
Start-Service Spooler
(Get-Service Spooler).Status      # Running
~~~

ومن نافذة **مش** أدمن، [[Stop-Service Spooler]] بيقع برسالة شكلها: [[Service 'Print Spooler (Spooler)' cannot be stopped due to the following error: Cannot open Spooler service on computer '.'.]] (إيقاف خدمة محتاج صلاحية أدمن).

**ليه Sandbox:** Windows Sandbox (في Pro و Enterprise) نسخة ويندوز نضيفة بتتمسح كلها لما تقفلها، فأي غلطة فيها مبتأثرش على جهازك. وخدمة الطباعة اختيار آمن للتجربة: وقوفها دقيقة مش بيبوّظ حاجة.` },
          ],
          deep: {
            why: R`Docker مش شغال، أو Postgres المتسطب على الجهاز ماسك بورت 5432، أو الطباعة واقفة: كلها خدمات ويندوز. Get-Service بيوريك حالتها، و Restart-Service يعيد تشغيلها، زي [[systemctl status]] و [[systemctl restart]] في لينكس.`,
            how: R`[[Get-Service]] بيرجّع كل الخدمات، و [[Get-Service -Name "wuauserv"]] خدمة معينة بالاسم القصير، و [[-DisplayName "*Update*"]] بيدوّر بالاسم الطويل. [[Status]] قيمته Running أو Stopped أو Paused، و [[StartType]] بيقولك بتقوم إمتى: Automatic مع ويندوز، أو Manual لما حد يطلبها، أو Disabled متقفلة.

[[Start-Service]] و [[Stop-Service]] و [[Restart-Service]] محتاجين نافذة أدمن، وكلهم بيقبلوا [[-WhatIf]] تجرّب بيه الأول. و [[Set-Service اسم -StartupType Automatic]] بيخلي الخدمة تقوم مع ويندوز.

وكمان [[sc.exe query]] و [[sc.exe start]] أوامر قديمة بتشتغل في PowerShell. لازم تكتب [[.exe]]، لأن [[sc]] لوحدها في 5.1 alias لـ [[Set-Content]].`,
            when: "تشغيل وإيقاف خدمات ويندوز. تجهيز سيرفر ويندوز.",
            mistakes: "محاولة تشغيل أو إيقاف خدمة من PowerShell عادي. لازم RunAs Administrator."
          },
          teach: R`## الفكرة

الخدمات (services) برامج ويندوز بيشغّلها في الخلفية من غير نافذة. [[Get-Service]] بيعرضها، و [[Restart-Service]] بيعيد تشغيل واحدة. اتجرب في PowerShell 7.6 على ويندوز ١١، كيوزر عادي (مش أدمن).

---

## ١. [[Get-Service | Where-Object Status -eq Running]]

- [[Get-Service]] بيرجّع object لكل خدمة. على الجهاز ده ٣٠٨ خدمة.
- [[Where-Object Status -eq Running]] بيسيب الشغالة بس: ١٤٦.

~~~text أول الناتج
Status   Name               DisplayName
------   ----               -----------
Running  AMD Crash Defende… AMD Crash Defender Service
Running  AMD External Even… AMD External Events Utility
Running  AnyDesk            AnyDesk Service
~~~

| العمود | معناه |
|---|---|
| [[Status]] | حالتها دلوقتي: [[Running]] شغالة، [[Stopped]] واقفة |
| [[Name]] | الاسم القصير: ده اللي بتكتبه في الأوامر |
| [[DisplayName]] | الاسم الطويل اللي بيظهر في [[services.msc]] |

و [[…]] معناها إن الاسم اتقص عشان العمود ضيق.

---

## ٢. [[Get-Service *docker*]]

[[*docker*]] = أي خدمة اسمها فيه docker:

~~~text الناتج
Status   Name               DisplayName
------   ----               -----------
Stopped  com.docker.service Docker Desktop Service
~~~

[[Stopped]]، مع إن Docker شغال عادي على الجهاز ده ([[docker info]] رد بنسخة السيرفر 29.6.1)، و [[StartType]] بتاعها [[Manual]]. يعني الخدمة دي مش هي Docker نفسه، وبتقوم بس لما حد يطلبها. فحالة خدمة لوحدها مش دايمًا بتقول البرنامج كله شغال ولا لأ.

ولو عايز تفاصيل خدمة واحدة:

~~~powershell
Get-Service Spooler | Format-List Name, DisplayName, Status, StartType
~~~

~~~text الناتج
Name        : Spooler
DisplayName : Print Spooler
Status      : Running
StartType   : Automatic
~~~

[[StartType]] بيقول الخدمة بتقوم إمتى: [[Automatic]] مع ويندوز، [[Manual]] لما حد يطلبها، [[Disabled]] متقومش خالص.

---

## ٣. [[Restart-Service com.docker.service]]

بيوقف الخدمة ويشغّلها تاني. ده **مش متجرب هنا** لأنه بيغيّر حالة النظام. حسب دليل Microsoft:

- محتاج PowerShell مفتوح كأدمن. من غير أدمن بيطلع error فيه [[Cannot open ... service on computer '.']]، والـ [[.]] معناها «الجهاز ده».
- جرّب الأول بـ [[-WhatIf]]: بيطبع سطر What if من غير ما يعمل حاجة.

| الأمر | بيعمل إيه |
|---|---|
| [[Start-Service اسم]] | شغّل خدمة واقفة (أدمن) |
| [[Stop-Service اسم]] | وقّف خدمة شغالة (أدمن) |
| [[Restart-Service اسم]] | وقّفها وشغّلها تاني في أمر واحد (أدمن) |
| [[Set-Service اسم -StartupType Manual]] | غيّر إمتى تقوم |

---

## ٤. مين بيعتمد على مين: [[-RequiredServices]] و [[-DependentServices]]

خدمات ويندوز بتعتمد على بعض: لو خدمة وقفت، كل اللي بيعتمدوا عليها بيقفوا معاها. ده قراية بس:

~~~powershell
(Get-Service -Name LanmanWorkstation -RequiredServices).Name -join ', '
(Get-Service -Name LanmanWorkstation -DependentServices | Measure-Object).Count -ge 0
(Get-Service -Name RpcSs -DependentServices | Measure-Object).Count -gt 10
(Get-Service -DisplayName 'Windows Event Log').Name
(Get-Service -Name Win* -Exclude WinRM, Winmgmt).Name -contains 'WinRM'
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
MRxSmb20, NSI, Bowser
True
Get-Service: C:\Users\student\lab\b-gsv.ps1:3
Line |
   3 |  (Get-Service -Name RpcSs -DependentServices | Measure-Object).Count - …
     |   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | Cannot open 'RpcSs' service on computer '.'.

EventLog
False
~~~

Windows PowerShell 5.1 نفس النتايج (أول سطر بترتيب تاني: [[NSI, MRxSmb20, Bowser]]، ونفس الخطأ في السطر التالت).

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-Service -RequiredServices]] | الخدمات اللي الخدمة دي **محتاجاها** عشان تشتغل. خدمة مشاركة الملفات [[LanmanWorkstation]] محتاجة 3 | خدمة مش راضية تبدأ: اتأكد إن اللي محتاجاها شغالين الأول |
| [[Get-Service -DependentServices]] | الخدمات اللي **بتعتمد** على الخدمة دي. لما تحاول تقرا اعتماديات خدمة أساسية زي [[RpcSs]] طلع في التجربة (من غير أدمن) [[Cannot open 'RpcSs' service on computer '.'.]]: فيه خدمات ويندوز مبيسمحش ليوزر عادي يفتح بياناتها كلها، فالأمر بيقع بدل ما يرجّع نتيجة ناقصة | قبل ما توقف خدمة: شوف مين هيقف معاها |
| [[Get-Service -DisplayName 'Windows Event Log']] | بيدوّر بالاسم اللي بيظهر في شاشة Services بدل الاسم القصير. هنا اسمها القصير [[EventLog]] | شايف الخدمة في الشاشة ومش عارف اسمها اللي تكتبه في الأوامر |
| [[Get-Service -Name Win* -Exclude WinRM, Winmgmt]] | بيشيل الأسماء دي من النتيجة: [[WinRM]] مبقاش موجود ([[False]]) | تراقب مجموعة خدمات ما عدا واحدة أو اتنين |

---

## الخلاصة

| عايز | ويندوز (PowerShell) | لينكس (systemd) |
|---|---|---|
| كل الخدمات | [[Get-Service]] | [[systemctl list-units --type=service]] |
| خدمة واحدة | [[Get-Service Spooler]] | [[systemctl status nginx]] |
| ريستارت | [[Restart-Service اسم]] (أدمن) | [[sudo systemctl restart nginx]] |

اكتب الـ [[Name]] مش الـ [[DisplayName]] في الأوامر، واقرا الـ DisplayName قبل ما توقف حاجة متعرفهاش.`,
          lines: [
            R`[[Get-Service]] بيرجّع object لكل خدمة على الجهاز (برامج شغالة في الخلفية من غير نافذة)، و [[Where-Object Status -eq Running]] بيسيب الشغالة بس. الناتج جدول فيه Status و Name و DisplayName، والقراية مش محتاجة أدمن.`,
            R`الـ wildcard [[*docker*]] بيجيب أي خدمة اسمها فيه docker، زي [[com.docker.service]]، فمش لازم تبقى فاكر الاسم بالظبط. ولو مفيش ولا واحدة بترجع فاضي من غير error؛ إنما اسم من غير wildcard مش موجود بيطلع error «Cannot find any service».`,
            R`[[Restart-Service]] بيوقّف الخدمة ويشغّلها تاني، وده بيحل مشاكل كتير لما Docker Desktop يعلّق. محتاج نافذة PowerShell كمدير، وإلا بيطلع error إنه مش قادر يفتح الخدمة. والاسم هنا هو Name القصير مش DisplayName.`,
          ],
          sol: R`[[Get-Service *docker*]] بيطلع جدول [[Status  Name  DisplayName]]، زي [[Running  com.docker.service  Docker Desktop Service]]. لو مطلعش حاجة يبقى Docker Desktop مش متسطب أو نسختك مش بتسطب خدمة بالاسم ده، جرب أي خدمة موجودة زي [[Get-Service Spooler]] (خدمة الطباعة) أو [[Get-Service wuauserv]] (Windows Update).

Status بيبقى Running أو Stopped. و [[Restart-Service]] من غير أدمن هيطلع error فيه [[Cannot open ... service on computer '.']]، مش معناه إن الخدمة بايظة، معناه إنك محتاج تفتح PowerShell كأدمن. و Get-Service على ويندوز بس، على لينكس المقابل [[systemctl status]].`
        }
      ]
    }
]);
