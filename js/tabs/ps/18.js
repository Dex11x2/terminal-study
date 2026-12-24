// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "الأجهزة اللي معاك على الشبكة",
      l: 3,
      n: R`تعرف مين متوصل على شبكة بيتك، وتصحّي جهاز مقفول، وتشارك فولدر، وتشغّل أوامر على جهاز تاني أو تدخله بـ SSH أو تعمله restart. كله على شبكتك انت أو بإذن صاحبها، وأغلبه محتاج أدمن على الجهازين`,
      projects: [
        { lvl: 'صغير', t: R`جرد شبكة البيت`, what: R`سكربت بيعمل sweep ويجيب الـ MAC والاسم لكل جهاز ويحفظهم في [[devices.csv]] بالتاريخ، وبيطبع جدول مترتب بالـ IP (بـ [[[version]]] زي المثال). من درس Get-NetNeighbor + ping sweep.`, done: R`الجدول مترتب صح ([[192.168.1.2]] قبل [[192.168.1.10]])، والملف بيتفتح في Excel، وكل جهاز تعرفه في البيت ليه سطر.`, sol: R`**هتشوف إيه:** جدول بكل جهاز رد على ping: عنوانه والـ MAC والاسم (لو الراوتر بيعرفه)، مترتب بالعنوان كأرقام، وملف [[devices.csv]] بنفس الجدول. محتاج PowerShell 7 ([[ForEach-Object -Parallel]]).

~~~powershell inventory.ps1
param([string]$Csv = (Join-Path $PSScriptRoot 'devices.csv'))
$myIp = (Get-NetIPConfiguration | Where-Object IPv4DefaultGateway | Select-Object -First 1).IPv4Address.IPAddress
$prefix = $myIp -replace '\.\d+$', ''
$alive = 1..254 | ForEach-Object -Parallel { $ip = "$using:prefix.$_"; if (Test-Connection $ip -Count 1 -TimeoutSeconds 1 -Quiet) { $ip } } -ThrottleLimit 64
$macs = @{}
Get-NetNeighbor -AddressFamily IPv4 | Where-Object { $_.LinkLayerAddress -and $_.LinkLayerAddress -ne '00-00-00-00-00-00' } | ForEach-Object { $macs[$_.IPAddress] = $_.LinkLayerAddress }
$date = Get-Date -Format 'yyyy-MM-dd HH:mm'
$rows = foreach ($ip in $alive) {
    $name = try { [System.Net.Dns]::GetHostEntry($ip).HostName } catch { '' }
    if ($name -eq $ip) { $name = '' }
    $mac = if ($ip -eq $myIp) { '(this PC)' } else { $macs[$ip] }
    [pscustomobject]@{ IP = $ip; MAC = $mac; Name = $name; Seen = $date }
}
$rows = $rows | Sort-Object { [version]$_.IP }
$rows | Export-Csv $Csv -Encoding utf8
$rows | Format-Table -AutoSize
"$(@($rows).Count) devices -> $Csv"
~~~

~~~text الناتج (7.7؛ العناوين والـ MACs متغيّرين، والتاريخ وقت التشغيل)
IP            MAC               Name   Seen
--            ---               ----   ----
192.168.1.1   00-15-5D-AA-BB-01        2026-12-23 13:27
192.168.1.11  00-15-5D-AA-BB-02        2026-12-23 13:27
192.168.1.12  00-15-5D-AA-BB-03        2026-12-23 13:27
192.168.1.15  00-15-5D-AA-BB-04        2026-12-23 13:27
192.168.1.17  00-15-5D-AA-BB-05        2026-12-23 13:27
192.168.1.18  00-15-5D-AA-BB-06        2026-12-23 13:27
192.168.1.19  00-15-5D-AA-BB-07        2026-12-23 13:27
192.168.1.24  00-15-5D-AA-BB-08        2026-12-23 13:27
192.168.1.65  (this PC)         LAB-PC 2026-12-23 13:27
192.168.1.70  00-15-5D-AA-BB-09        2026-12-23 13:27
192.168.1.75  00-15-5D-AA-BB-0A        2026-12-23 13:27
192.168.1.84  00-15-5D-AA-BB-0B        2026-12-23 13:27
192.168.1.88  00-15-5D-AA-BB-0C        2026-12-23 13:27
192.168.1.94  00-15-5D-AA-BB-0D        2026-12-23 13:27
192.168.1.99  00-15-5D-AA-BB-0E        2026-12-23 13:27
192.168.1.110 00-15-5D-AA-BB-0F        2026-12-23 13:27

16 devices -> C:\Users\student\lab\devices.csv
~~~

(العناوين اتغيّرت لأرقام تانية بنفس الترتيب، وجهازي بقى [[.65]].)

**كل جزء بيعمل إيه:**
- [[$prefix]]: عنواني من غير آخر رقم ([[192.168.1]])، و [[1..254]] كل العناوين الممكنة في الشبكة (لو الـ mask [[/24]]، وده الأشهر في البيوت).
- [[-Parallel]] بـ 64 مع بعض، و [[-TimeoutSeconds 1]]: الـ sweep كله في حوالي ٥ ثواني.
- [[$macs]] من [[Get-NetNeighbor]] بعد الـ sweep: الـ ping نفسه هو اللي ملأ جدول الجيران (ويندوز لازم يعرف الـ MAC قبل ما يبعت).
- [[GetHostEntry]] بيدوّر على الاسم، و [[if ($name -eq $ip)]] بيفضّي الخانة لو رجع العنوان نفسه. على شبكة التجربة الراوتر مبيسجّلش أسامي، فجهازي بس اللي طلع اسمه.
- [[Sort-Object { [version]$_.IP }]] الترتيب الصح.

**ليه [[[version]]]:** الترتيب كنص بيقارن حرف حرف. ده اللي طلع لما جربت الاتنين على نفس التلات عناوين (7.7 و 5.1):

~~~text الناتج
192.168.1.10 192.168.1.100 192.168.1.2
192.168.1.2 192.168.1.10 192.168.1.100
~~~

الأول كنص ([[1]] قبل [[2]] فـ [[.10]] و [[.100]] قبل [[.2]])، والتاني بـ [[[version]]] اللي بيقرا كل جزء كرقم.

**[[Export-Csv]] من غير [[-NoTypeInformation]]:** السكربت ده 7 بس، و 7 مبيكتبش سطر [[#TYPE]] أصلًا.

**الغلطة الشائعة:** تعتبر الجدول ده «كل أجهزة البيت»: جهاز نايم أو فايروول بيقفل ping مش هيظهر. في تجارب الـ drill، sweep ورا التاني طلّع ٤ أو ٥ أجهزة مختلفة. شغّله مرتين، وقارن بقايمة الأجهزة في صفحة الراوتر.` },
        { lvl: 'صغير', t: R`wake.ps1 بالاسم`, what: R`[[devices.json]] فيه اسم وMAC لكل جهاز ([[{ "office": "00-11-22-33-44-55" }]] مثلًا)، و [[.\wake.ps1 office]] بيبعت الـ packet للـ MAC بتاعه. من درس Wake-on-LAN.`, done: R`اسم موجود بيطبع [[102]]، واسم مش موجود بيطبع الأسامي المتاحة ويخرج بـ ١، و MAC مكتوب غلط في الملف بيترفض بالـ ValidatePattern قبل الإرسال.`, sol: R`**هتشوف إيه:** [[102]] لاسم موجود، ولستة الأسامي والكود 1 لاسم مش موجود، ورسالة والكود 2 لـ MAC مكتوب غلط.

~~~json devices.json
{ "office": "00-11-22-33-44-55", "nas": "00:11:22:33:44:66", "broken": "00-11-22-33" }
~~~

~~~powershell wake.ps1
param([Parameter(Mandatory)][string]$Name, [string]$Target = '255.255.255.255', [int]$Port = 9)
function Send-WakeOnLan {
    param([Parameter(Mandatory)][ValidatePattern('^([0-9A-Fa-f]{2}[-:]){5}[0-9A-Fa-f]{2}$')][string]$Mac, [string]$Target, [int]$Port)
    $bytes = $Mac -split '[-:]' | ForEach-Object { [Convert]::ToByte($_, 16) }
    $packet = [byte[]](@(0xFF) * 6 + $bytes * 16)
    $udp = [System.Net.Sockets.UdpClient]::new()
    try { $udp.EnableBroadcast = $true; $udp.Send($packet, $packet.Length, [System.Net.IPEndPoint]::new([System.Net.IPAddress]::Parse($Target), $Port)) }
    finally { $udp.Close() }
}
$devices = Get-Content (Join-Path $PSScriptRoot 'devices.json') -Raw | ConvertFrom-Json
$entry = $devices.PSObject.Properties[$Name]
if (-not $entry) { Write-Host "مفيش جهاز اسمه '$Name'. المتاح: $($devices.PSObject.Properties.Name -join ', ')"; exit 1 }
try { Send-WakeOnLan -Mac $entry.Value -Target $Target -Port $Port }
catch { Write-Host "الـ MAC بتاع $Name في الملف غلط: $($entry.Value)"; exit 2 }
~~~

**التجربة:** [[-Target 127.0.0.1 -Port 40011]] ومعاه [[UdpClient]] بيسمع على نفس البورت يتأكد اللي وصل، عشان مفيش packet يتبعت للشبكة.

~~~text الناتج (7.7 و 5.1)
> .\wake.ps1 office -Target 127.0.0.1 -Port 40011; $LASTEXITCODE
102
0
(اللي بيسمع استقبل 102 بايت، والـ MAC جواه 00-11-22-33-44-55)
> .\wake.ps1 nas -Target 127.0.0.1 -Port 40011
102
(الـ MAC جواه 00-11-22-33-44-66: المكتوب بـ : اتقرا صح)
> .\wake.ps1 tv; $LASTEXITCODE
مفيش جهاز اسمه 'tv'. المتاح: office, nas, broken
1
> .\wake.ps1 broken; $LASTEXITCODE
الـ MAC بتاع broken في الملف غلط: 00-11-22-33
2
~~~

**كل جزء بيعمل إيه:**
- [[$devices.PSObject.Properties[$Name] ]]: الـ JSON بيتقرا كـ pscustomobject، وده بيجيب الخاصية بالاسم أو [[$null]] لو مش موجودة. [[.Value]] هو الـ MAC.
- [[$devices.PSObject.Properties.Name]] أسامي كل الأجهزة للرسالة.
- الـ [[ValidatePattern]] على [[$Mac]] بيرفض [[00-11-22-33]] قبل ما أي حاجة تتبعت، والـ [[try/catch]] حوالين النداء بيحوّل الأحمر الطويل لرسالة واضحة والكود 2.
- أكواد خروج مختلفة (1 اسم غلط، 2 ملف غلط) عشان سكربت تاني يعرف إيه اللي حصل.

**الاستخدام الحقيقي:** من غير [[-Target]]، بيبعت broadcast لـ [[255.255.255.255]] بورت 9، وده اللي بيصحّي الجهاز لو الـ Wake-on-LAN مفعّل في BIOS وفي الكارت (من التوثيق؛ مفيش جهاز يتصحّى في التجربة).

**الغلطة الشائعة:** [[$devices.$Name]] بدل [[PSObject.Properties]]: شغال، بس اسم زي [[count]] أو [[length]] ممكن يرجّع حاجة مش من الملف، واسم مش موجود بيرجّع [[$null]] من غير ما تقدر تفرّق بين «مش موجود» و «موجود وفاضي».` },
        { lvl: 'متوسط', t: R`لوحة الشبكة`, what: R`sweep + MAC + اسم، ولكل جهاز رد: فحص سريع للبورتات [[22]] و [[445]] و [[3389]] و [[5985]] بـ [[Test-NetConnection -Port]] (أو [[TcpClient]] بـ timeout قصير)، والنتيجة جدول وملف CSV. من دروس الوحدة كلها.`, done: R`الجدول فيه عمود لكل بورت بـ True أو False، وجهازك بيطلع 445 مفتوح لو مشارك حاجة، والفحص كله بيخلص في أقل من دقيقة لشبكة بيت عادية، وجهاز بيقفل في النص مبيوقّفش السكربت.`, sol: R`**هتشوف إيه:** جدول فيه عمود لكل بورت بـ True أو False، وملف [[board.csv]]. 7 بس (الـ sweep بـ [[-Parallel]]).

~~~powershell net-board.ps1
param([int[]]$Ports = @(22, 445, 3389, 5985), [int]$TimeoutMs = 300, [string]$Csv = (Join-Path $PSScriptRoot 'board.csv'), [string[]]$Hosts)
function Test-Port([string]$ip, [int]$port, [int]$ms) {
    $c = [System.Net.Sockets.TcpClient]::new()
    try { $c.ConnectAsync($ip, $port).Wait($ms) -and $c.Connected } catch { $false } finally { $c.Dispose() }
}
if (-not $Hosts) {
    $myIp = (Get-NetIPConfiguration | Where-Object IPv4DefaultGateway | Select-Object -First 1).IPv4Address.IPAddress
    $prefix = $myIp -replace '\.\d+$', ''
    $Hosts = 1..254 | ForEach-Object -Parallel { $ip = "$using:prefix.$_"; if (Test-Connection $ip -Count 1 -TimeoutSeconds 1 -Quiet) { $ip } } -ThrottleLimit 64
}
$macs = @{}; Get-NetNeighbor -AddressFamily IPv4 | ForEach-Object { $macs[$_.IPAddress] = $_.LinkLayerAddress }
$rows = foreach ($ip in $Hosts | Sort-Object { [version]$_ }) {
    $row = [ordered]@{ IP = $ip; MAC = $macs[$ip] }
    foreach ($p in $Ports) { $row["p$p"] = Test-Port $ip $p $TimeoutMs }
    [pscustomobject]$row
}
$rows | Export-Csv $Csv -Encoding utf8
$rows | Format-Table -AutoSize
~~~

~~~text الناتج (7.7؛ الشبكة كلها، والعناوين والـ MACs متغيّرين)
IP            MAC                 p22  p445 p3389 p5985
--            ---                 ---  ---- ----- -----
192.168.1.1   00-15-5D-AA-BB-01 False False False False
192.168.1.11  00-15-5D-AA-BB-02 False False False False
...
192.168.1.65                    False  True False False
192.168.1.84  00-15-5D-AA-BB-0B False  True False False
...
192.168.1.110 00-15-5D-AA-BB-0F False False False False
> (Measure-Command { .\net-board.ps1 }).TotalSeconds
28.4
~~~

(١٦ جهاز؛ كل الصفوف اللي مش مكتوبة False في الأربع بورتات.)

**قراءة الناتج:** جهازي ([[.65]]) فاتح 445 (ويندوز بيفتحه للشيرات المخفية حتى لو مشاركتش حاجة)، وجهاز تاني ([[.84]]) فاتح 445 برضه: غالبًا جهاز ويندوز تاني أو NAS. ومفيش حد فاتح SSH أو Remote Desktop أو WinRM. الفحص كله ٢٨ ثانية: ٥ للـ sweep، والباقي ١٦ جهاز × ٤ بورتات × لحد 300 مللي.

**اختبار إن الفحص بيفرّق فعلًا:** [[TcpListener]] على [[127.0.0.1]] بورت 45985 وبورت تاني مفيش عليه حد:

~~~text الناتج
> .\net-board.ps1 -Hosts 127.0.0.1 -Ports 45985, 45986
IP        MAC p45985 p45986
--        --- ------ ------
127.0.0.1       True  False
> .\net-board.ps1 -Hosts 192.0.2.10 -Ports 22, 445      (عنوان للتوثيق مفيش جهاز عليه)
IP         MAC   p22  p445
--         ---   ---  ----
192.0.2.10     False False
~~~

**كل جزء بيعمل إيه:**
- [[Test-Port]] بـ [[TcpClient.ConnectAsync(...).Wait($ms)]]: بيستنى 300 مللي بس. [[Test-NetConnection 192.0.2.10 -Port 22]] على عنوان مفيش عليه جهاز خد 37.8 ثانية لحد ما رجّع False (بيعمل ping الأول وبعدين بيحاول TCP ويستنى). ١٦ جهاز × ٤ بورتات بالطريقة دي ممكن توصل لنص ساعة لو أجهزة كتير مش بترد.
- [[-and $c.Connected]]: [[Wait]] ممكن يرجّع [[True]] لأن المحاولة خلصت بفشل سريع (البورت رفض)، فلازم نتأكد إنه اتوصل فعلًا.
- [[try ... catch { $false }]]: جهاز بيقفل في النص بيطلّع exception، وده بيتحوّل False ومبيوقّفش السكربت.
- [[finally { $c.Dispose() }]] بيقفل كل اتصال، وإلا الـ sockets بتتراكم.
- [[[ordered]@{}]] و [[$row["p$p"]]]: عمود لكل بورت باسمه، بأي عدد بورتات.

**فخ ظهر في التجربة:** أول مرة شغّلت الاختبار المحلي بـ [[pwsh -File .\net-board.ps1 -Hosts 127.0.0.1 -Ports 45985, 45986]]، والجدول طلع فيه عمود [[p45985]] بس. مع [[-File]] الـ array مش بيتفهم: [[45985,]] راحت لـ [[-Ports]]، و [[45986]] راحت للـ parameter اللي بعده بالترتيب ([[-TimeoutMs]])! نفس فخ المنيو في وحدة التحكم في الجهاز. الحل [[-Command "& '.\net-board.ps1' -Ports 45985, 45986"]] أو تشغّله من جوه PowerShell.

**الغلطة الشائعة:** تفحص شبكة مش بتاعتك (شغل، كافيه): ده ممكن يتفهم كهجوم. السكربت ده لشبكة بيتك بس.` },
        { lvl: 'متوسط', t: R`صحة أجهزة البيت عن بعد`, what: R`[[Invoke-Command]] على لستة أجهزة بيجيب من كل واحد: الـ uptime، والمساحة الفاضية على C:، ونسخة الويندوز، ويحطهم في CSV بـ [[PSComputerName]]، والأجهزة اللي ماردّتش في قسم لوحده من [[-ErrorVariable]]. من درس Enter-PSSession / Invoke-Command.`, done: R`صف لكل جهاز رد، وكل جهاز ماردّش مكتوب اسمه وسبب الفشل، والسكربت بيخلص حتى لو كل الأجهزة مقفولة، والكود ١ لو فيه جهاز واحد على الأقل ماردّش.`, sol: R`**هتشوف إيه:** قسم «ردّوا» فيه جدول، وقسم «ماردّوش» فيه اسم كل جهاز والسبب، والكود 1 لو فيه ولو جهاز واحد ماردّش.

~~~powershell health.ps1
param([string[]]$ComputerName = @('NOPE-PC', 'LAB-PC2'), [string]$Csv = (Join-Path $PSScriptRoot 'health.csv'), [switch]$LocalDemo)
$probe = {
    $os = Get-CimInstance Win32_OperatingSystem
    $c = Get-CimInstance Win32_LogicalDisk -Filter "DeviceID='C:'"
    [pscustomobject]@{
        UptimeDays = [math]::Round(((Get-Date) - $os.LastBootUpTime).TotalDays, 1)
        FreeGB_C   = [math]::Round($c.FreeSpace / 1GB, 1)
        Windows    = "$($os.Caption) $($os.Version)"
    }
}
$failed = @()
if ($LocalDemo) { $ok = Invoke-Command -ScriptBlock $probe | Select-Object @{ n = 'PSComputerName'; e = { $env:COMPUTERNAME } }, * }
else { $ok = Invoke-Command -ComputerName $ComputerName -ScriptBlock $probe -ErrorAction SilentlyContinue -ErrorVariable failed }
$rows = @($ok | Select-Object PSComputerName, UptimeDays, FreeGB_C, Windows)
$csvArgs = @{ Path = $Csv; Encoding = 'utf8' }
if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
$rows | Export-Csv @csvArgs
'--- ردّوا'
if ($rows) { $rows | Format-Table -AutoSize | Out-String -Width 160 } else { '(ولا جهاز)' }
'--- ماردّوش'
if ($failed) { foreach ($e in $failed) { '{0,-10} {1}' -f $e.TargetObject, ($e.FullyQualifiedErrorId -split ',')[0] } } else { '(ولا جهاز)' }
if ($failed) { exit 1 } else { exit 0 }
~~~

~~~text الناتج (7.7 و 5.1؛ جهاز التجربة من غير remoting)
> .\health.ps1 -ComputerName NOPE-PC, LAB-PC2; $LASTEXITCODE
--- ردّوا
(ولا جهاز)
--- ماردّوش
NOPE-PC    ServerNotTrusted
LAB-PC2    ServerNotTrusted
1
> .\health.ps1 -LocalDemo; $LASTEXITCODE
--- ردّوا

PSComputerName UptimeDays FreeGB_C Windows
-------------- ---------- -------- -------
LAB-PC               0.10    57.60 Microsoft Windows 11 Home Single Language 10.0.26300

--- ماردّوش
(ولا جهاز)
0
~~~

**كل جزء بيعمل إيه:**
- [[$probe]] الـ scriptblock اللي بيتبعت لكل جهاز. بيرجّع object واحد، و [[Invoke-Command]] بيزوّد عليه [[PSComputerName]] لوحده.
- [[-ErrorAction SilentlyContinue -ErrorVariable failed]]: الأجهزة اللي فشلت بتتجمع في [[$failed]]، والباقيين بيكمّلوا. وكل الأجهزة بتتسأل بالتوازي.
- [[-LocalDemo]]: نفس [[$probe]] بيشتغل محلي من غير WinRM (زي drill [[Invoke-Command]] من غير [[-ComputerName]])، ونزوّد [[PSComputerName]] بإيدنا. ده بيخليك تشوف شكل التقرير وتختبر الـ probe قبل ما يكون عندك أجهزة remoting شغال عليها.
- [[@($ok | Select-Object ...)]] بيخلي [[$rows]] لستة حتى لو جهاز واحد، و [[if ($rows)]] بيطبع «ولا جهاز» لو فاضية.
- [[exit 1]] لو [[$failed]] فيها حاجة، فالمهمة المجدولة أو الـ CI يعرف.

**مع أجهزة remoting شغال عليها (من التوثيق):** صف لكل جهاز رد، و [[PSComputerName]] اسمه، و [[health.csv]] فيه نفس الصفوف. جهاز التجربة WinRM عنده واقفة وتشغيلها محتاج أدمن.

**الغلطة الشائعة:** [[foreach ($pc in $list) { Invoke-Command -ComputerName $pc ... }]]: جهاز ورا جهاز، وكل جهاز مقفول بياخد timeout. [[Invoke-Command -ComputerName $list]] بيبعت للكل مرة واحدة.` },
        { lvl: 'كبير', t: R`صحّي، افحص، واعمل restart`, what: R`[[lab.ps1]] بيقرا الأجهزة من JSON (اسم و IP و MAC)، ويصحّي المقفول بـ Wake-on-LAN ويستنى لحد ما يرد على ping (بحد أقصى)، ويجيب حالته بـ [[Invoke-Command]]، ويعمل restart بس للي uptime بتاعه أكتر من ٧ أيام، ومعاه [[-WhatIf]] للـ restart. وكل جهاز جوه [[try / catch]] لوحده، وكله في [[Start-Transcript]]، وجدول في الآخر. من الوحدة دي و «سكربتات زي المحترفين».`, done: R`جهاز مقفول ومش بيصحى بيتكتب «didn't wake in 120s» والباقي بيكمّل، و [[-WhatIf]] بيطبع مين كان هيتعمله restart من غير ما حد يتعمله، والتشغيل التاني على طول مبيعملش restart لنفس الجهاز (uptime بقى صغير)، واللوج فيه سطر لكل جهاز، والكود ١ لو أي جهاز فشل.`, ext: R`زوّد تحديث البرامج بـ winget على كل جهاز قبل الـ restart، وابعت ملخص إشعار على جهازك، وسجّله مهمة أسبوعية بالليل.`, sol: R`**هتشوف إيه:** سطر لكل جهاز بالنتيجة، وجدول في الآخر، وملف transcript في [[logs]]، والكود 1 لو أي جهاز فشل.

~~~json lab-devices.json
[
  { "Name": "this-pc", "Local": true },
  { "Name": "sleeper", "IP": "192.0.2.10", "Mac": "00-11-22-33-44-55" },
  { "Name": "remote1", "IP": "127.0.0.1" }
]
~~~

(للتجربة: [[this-pc]] الجهاز اللي شغّال عليه، و [[sleeper]] عنوان للتوثيق مفيش جهاز عليه فعمره ما هيصحى، و [[remote1]] بيرد على ping بس من غير WinRM.)

~~~powershell lab.ps1
[CmdletBinding(SupportsShouldProcess)]
param([string]$Config, [int]$WakeTimeout = 120, [int]$MaxUptimeDays = 7, [string]$WakeTarget = '255.255.255.255', [int]$WakePort = 9)
if (-not $Config) { $Config = Join-Path $PSScriptRoot 'lab-devices.json' }
$logDir = Join-Path $PSScriptRoot 'logs'
New-Item -ItemType Directory $logDir -Force -WhatIf:$false | Out-Null
Start-Transcript -Path (Join-Path $logDir ('lab_{0:yyyyMMdd-HHmmss-fff}.log' -f (Get-Date))) -WhatIf:$false | Out-Null
& { $WhatIfPreference = $false; Import-Module CimCmdlets }
function Send-Wake([string]$Mac) {
    $bytes = $Mac -split '[-:]' | ForEach-Object { [Convert]::ToByte($_, 16) }
    $packet = [byte[]](@(0xFF) * 6 + $bytes * 16)
    $udp = [System.Net.Sockets.UdpClient]::new()
    try { $udp.EnableBroadcast = $true; [void]$udp.Send($packet, $packet.Length, [System.Net.IPEndPoint]::new([System.Net.IPAddress]::Parse($WakeTarget), $WakePort)) } finally { $udp.Close() }
}
$probe = { [math]::Round(((Get-Date) - (Get-CimInstance Win32_OperatingSystem).LastBootUpTime).TotalDays, 2) }
$devices = Get-Content $Config -Raw | ConvertFrom-Json   # في متغير الأول: 5.1 بيطلّع المصفوفة كقطعة واحدة في الـ pipeline
$results = foreach ($d in $devices) {
    $r = [ordered]@{ Name = $d.Name; Status = ''; UptimeDays = $null; Action = '' }
    try {
        if (-not $d.Local) {
            if (-not (Test-Connection $d.IP -Count 1 -Quiet)) {
                if (-not $d.Mac) { throw "offline and no MAC to wake it" }
                Write-Host "$($d.Name): waking $($d.Mac)"
                Send-Wake $d.Mac
                $deadline = (Get-Date).AddSeconds($WakeTimeout)
                while (-not (Test-Connection $d.IP -Count 1 -Quiet)) {
                    if ((Get-Date) -gt $deadline) { throw "didn't wake in $__{WakeTimeout}s" }
                    Start-Sleep -Seconds 1
                }
            }
            $r.UptimeDays = Invoke-Command -ComputerName $d.IP -ScriptBlock $probe -ErrorAction Stop
        } else { $r.UptimeDays = & $probe }
        if ($r.UptimeDays -gt $MaxUptimeDays) {
            $target = if ($d.Local) { 'localhost' } else { $d.IP }
            if ($PSCmdlet.ShouldProcess($d.Name, "Restart (uptime $($r.UptimeDays) days)")) { Restart-Computer -ComputerName $target -Force; $r.Action = 'restarted' }
            else { $r.Action = 'would restart' }
        } else { $r.Action = 'ok, no restart' }
        $r.Status = 'OK'
    } catch { $r.Status = 'FAILED'; $r.Action = $_.Exception.Message }
    Write-Host ("{0}: {1} {2}" -f $r.Name, $r.Status, $r.Action)
    [pscustomobject]$r
}
$results | Format-Table -AutoSize | Out-String -Width 160 | Write-Host
$WhatIfPreference = $false
Stop-Transcript | Out-Null
if ($results.Status -contains 'FAILED') { exit 1 } else { exit 0 }
~~~

**التجربة:** [[-WakeTimeout 3]] بدل ١٢٠، والـ packet رايح لـ [[127.0.0.1]] بورت 40012 بدل الشبكة. ولتجربة فرع الـ restart: [[-MaxUptimeDays 0]] (أي جهاز يعدّي)، مرة بـ [[-WhatIf]]، ومرة من غيره في جلسة فيها function اسمها [[Restart-Computer]] بتطبع بس (واتأكدت قبلها إن [[Get-Command]] شايفها Function).

~~~text الناتج 1: عادي (7.7؛ رسالة WinRM مختصرة)
this-pc: OK ok, no restart
sleeper: waking 00-11-22-33-44-55
sleeper: FAILED didn't wake in 3s
remote1: FAILED Connecting to remote server 127.0.0.1 failed with the following error message : The client cannot connect to the destination specified in the request. ...

Name    Status UptimeDays Action
----    ------ ---------- ------
this-pc OK           0.10 ok, no restart
sleeper FAILED            didn't wake in 3s
remote1 FAILED            Connecting to remote server 127.0.0.1 failed with the following error message : The client cannot connect to the destination specifie…
> $LASTEXITCODE
1
~~~

~~~text الناتج 2: -MaxUptimeDays 0 -WhatIf
What if: Performing the operation "Restart (uptime 0.1 days)" on target "this-pc".
this-pc: OK would restart
...
~~~

~~~text الناتج 3: -MaxUptimeDays 0 من غير -WhatIf (Restart-Computer البديل)
FAKE Restart-Computer localhost
this-pc: OK restarted
...
~~~

و [[logs]] فيه ٣ ملفات (واحد لكل تشغيل)، وكل ملف فيه سطر لكل جهاز. في 5.1 نفس النتايج بعد إصلاح الفخ اللي تحت.

**قراءة الناتج:** الجهاز اللي مصحيش اتكتب «didn't wake in 3s» والباقي كمّل، والجهاز من غير WinRM اتكتب بسبب الفشل، والجهاز السليم uptime بتاعه 0.1 يوم فمفيش restart. و [[-WhatIf]] قال مين كان هيتعمله restart. والتشغيل التاني على طول هيلاقي uptime صغير فمش هيعمل restart تاني (المنطق نفسه في الناتج 1).

**كل جزء بيعمل إيه:**
- [[try/catch]] جوه اللفة: كل جهاز لوحده، و [[throw]] برسالة واضحة («didn't wake in ...») بيروح للـ catch بتاع الجهاز ده بس.
- التصحية: لو مش بيرد، packet وبعدين لوب كل ثانية لحد [[$deadline]]. و [[$__{WakeTimeout}s]] بالأقواس لأن [[$WakeTimeouts]] كان هيبقى اسم متغير تاني.
- [[$probe]] بيرجّع الـ uptime بالأيام. محلي [[& $probe]]، وعن بعد [[Invoke-Command -ErrorAction Stop]] عشان الفشل يروح للـ catch.
- [[ShouldProcess]] قبل [[Restart-Computer]] بالظبط، فـ [[-WhatIf]] بيطبع ومبيعملش.
- [[New-Item -WhatIf:$false]] و [[Start-Transcript -WhatIf:$false]] و [[$WhatIfPreference = $false; Stop-Transcript]]: اللوج بيتكتب حتى في [[-WhatIf]] (نفس فخاخ مشروع nightly).
- [[if (-not $Config)]] في الجسم: [[$PSScriptRoot]] فاضي في [[param()]] في 5.1 لسكربت advanced.

**فخ 5.1 اللي ظهر في التجربة:** أول نسخة كان فيها [[foreach ($d in Get-Content $Config -Raw | ConvertFrom-Json)]]. في 5.1 [[ConvertFrom-Json]] بيطلّع المصفوفة كلها كقطعة واحدة في الـ pipeline، فاللفة لفّت مرة واحدة و [[$d.Name]] كان التلات أسامي مع بعض:

~~~text الناتج (5.1، النسخة الغلط)
System.Object[]: OK ok, no restart

Name                        Status UptimeDays Action
----                        ------ ---------- ------
{this-pc, sleeper, remote1} OK            0.1 ok, no restart
~~~

والكود 0 كأن كله تمام! الحل: [[$devices = ... | ConvertFrom-Json]] في متغير الأول، وبعدين [[foreach ($d in $devices)]].

**الجزء اللي من التوثيق:** restart حقيقي لجهاز، وتصحية جهاز حقيقي بالـ Wake-on-LAN، و [[Invoke-Command]] ناجح لجهاز تاني. ولتشغيله كمهمة مجدولة شوف وحدة ملفات البيانات والجدولة.

**الغلطة الشائعة:** [[Restart-Computer]] من غير [[-Force]] في سكربت بالليل: لو حد ساب جهازه logged in وفيه ملف مش متحفظ، الـ restart بيترفض، ولو [[-Force]] الملف بيضيع. اعمل ده في معاد محدش شغال فيه، وابعت تنبيه قبلها.` },
        { lvl: 'فكرة', t: R`حارس شبكة البيت`, what: R`أداة بتعرف إمتى جهاز جديد دخل شبكتك، أو جهاز مهم (الطابعة، الـ NAS، الكاميرا) وقع، أو بورت اتفتح على جهاز مكانش مفتوح. انت اللي بتقرر تراقب إيه وكل قد إيه وتنبّه إزاي.`, done: R`جهاز جديد بيطلّع تنبيه مرة واحدة بس مش كل دقيقة، وجهاز مهم بتقفله بيطلع تنبيه في خلال الوقت اللي حددته، وكل التنبيهات في لوج بالوقت.`, ext: R`خلّيه يشتغل كمهمة كل ١٠ دقايق، وزوّد صفحة HTML بسيطة بتتولّد بآخر حالة، واسمح لأسامي الأجهزة المعروفة تتكتب في JSON بدل الـ MAC.`, sol: R`**هتشوف إيه:** تنبيه أصفر لجهاز جديد مرة واحدة بس، وتنبيه لجهاز مهم وقع ولما يرجع، ولوج فيه كل تنبيه بالوقت. ده حل واحد ممكن؛ انت اللي بتقرر تراقب إيه وكل قد إيه.

~~~powershell guard.ps1
param(
    [string]$StateFile = (Join-Path $PSScriptRoot 'guard-state.json'),
    [string]$Log = (Join-Path $PSScriptRoot 'guard.log'),
    [string[]]$Important = @(),
    [string]$DevicesFile    # للتجربة: لستة "IP MAC" بدل الـ sweep
)
function Write-Alert([string]$text) { $line = '{0} {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $text; Add-Content $Log $line; Write-Host "ALERT: $text" -ForegroundColor Yellow }
if ($DevicesFile) { $now = @{}; foreach ($l in Get-Content $DevicesFile) { $ip, $mac = $l -split ' '; $now[$mac] = $ip } }
else {
    $prefix = (Get-NetIPConfiguration | Where-Object IPv4DefaultGateway | Select-Object -First 1).IPv4Address.IPAddress -replace '\.\d+$', ''
    $alive = 1..254 | ForEach-Object -Parallel { $ip = "$using:prefix.$_"; if (Test-Connection $ip -Count 1 -TimeoutSeconds 1 -Quiet) { $ip } } -ThrottleLimit 64
    $now = @{}; foreach ($n in Get-NetNeighbor -AddressFamily IPv4 | Where-Object { $_.IPAddress -in $alive -and $_.LinkLayerAddress }) { $now[$n.LinkLayerAddress] = $n.IPAddress }
}
$state = @{ Known = @(); Down = @() }
if (Test-Path $StateFile) { $s = Get-Content $StateFile -Raw | ConvertFrom-Json; $state.Known = @($s.Known); $state.Down = @($s.Down) }
$first = -not (Test-Path $StateFile)
foreach ($mac in $now.Keys) {
    if ($mac -notin $state.Known) { if (-not $first) { Write-Alert "NEW device $mac at $($now[$mac])" }; $state.Known += $mac }
}
foreach ($mac in $Important) {
    $up = $now.ContainsKey($mac)
    if (-not $up -and $mac -notin $state.Down) { Write-Alert "DOWN important device $mac"; $state.Down += $mac }
    elseif ($up -and $mac -in $state.Down) { Write-Alert "BACK important device $mac"; $state.Down = @($state.Down | Where-Object { $_ -ne $mac }) }
}
$state | ConvertTo-Json | Set-Content $StateFile
"known: $($state.Known.Count), down: $($state.Down.Count)"
~~~

**التجربة:** [[-DevicesFile]] بيدّي السكربت لستة أجهزة «IP MAC» بدل الـ sweep، عشان أقدر أعمل جهاز جديد أو أقفل جهاز مهم من غير ما ألمس الشبكة. والجهاز المهم MAC بتاعه [[AA-00-00-00-00-20]] (الطابعة مثلًا).

~~~text d1.txt / d2.txt / d3.txt
d1: 192.168.1.1 AA-00-00-00-00-01 و 192.168.1.20 AA-00-00-00-00-20
d2: زي d1 + 192.168.1.77 AA-00-00-00-00-77
d3: الطابعة (.20) مش موجودة
~~~

~~~text الناتج (7.7 و 5.1)
--- d1 (first run = baseline)
known: 2, down: 0
--- d2 (new device)
ALERT: NEW device AA-00-00-00-00-77 at 192.168.1.77
known: 3, down: 0
--- d2 (same again)
known: 3, down: 0
--- d3 (printer .20 off)
ALERT: DOWN important device AA-00-00-00-00-20
known: 3, down: 1
--- d3 (still off)
known: 3, down: 1
--- d2 (printer back)
ALERT: BACK important device AA-00-00-00-00-20
known: 3, down: 0
> Get-Content guard.log      (التاريخ والوقت في أول كل سطر اتبدّلوا بـ TIME)
TIME NEW device AA-00-00-00-00-77 at 192.168.1.77
TIME DOWN important device AA-00-00-00-00-20
TIME BACK important device AA-00-00-00-00-20
~~~

**قراءة الناتج:** أول تشغيل بيسجّل اللي موجود من غير تنبيهات (baseline). الجهاز الجديد نبّه مرة، والتشغيل اللي بعده ساكت. الطابعة لما وقعت نبّهت مرة، وفضلت ساكتة وهي واقعة، ونبّهت لما رجعت. والتلات تنبيهات في اللوج.

**كل جزء بيعمل إيه:**
- [[guard-state.json]] بيفتكر بين التشغيلات: [[Known]] الـ MACs اللي اتشافت، و [[Down]] الأجهزة المهمة اللي اتنبّه عليها إنها وقعت. ده اللي بيمنع التنبيه يتكرر كل مرة.
- [[$first]]: لو الملف مش موجود، كل الأجهزة بتتسجل من غير تنبيه.
- [[Write-Alert]] بيكتب في اللوج بالوقت ويطبع بالأصفر. التنبيه بالشاشة أو MessageBox أو toast تزوّده هنا (زي [[Send-Done]] في وحدة التحكم في الجهاز).
- من غير [[-DevicesFile]]، الـ sweep الحقيقي بـ [[-Parallel]] (7 بس) و [[Get-NetNeighbor]].

**كل قد إيه:** سجّله كمهمة مجدولة كل ٥ دقايق مثلًا (وحدة الجدولة)، فالتنبيه بييجي في خلال ٥ دقايق من وقوع الجهاز. التسجيل من التوثيق.

**مراقبة البورتات (فكرة تزوّدها):** [[Known]] تبقى hashtable للـ MAC ← لستة البورتات المفتوحة من [[Test-Port]] بتاع لوحة الشبكة، وأي بورت جديد = تنبيه.

**الغلطة الشائعة:** تنبيه كل تشغيلة طول ما الجهاز واقع: بعد ساعة هتتجاهل كل التنبيهات. الحالة اللي بتتحفظ هي اللي بتخلي كل تغيير ينبّه مرة.` },
      ],
      items: [
        {
          cmd: "Get-NetNeighbor + ping sweep",
          title: "مين متوصل معاك على الشبكة؟",
          desc: R`عايز تعرف الأجهزة اللي على شبكة البيت (الراوتر، والموبايلات، والطابعة، والتليفزيون)؟ المثال بيعمل «ping sweep»: بيبعت ping لكل العناوين من .1 لـ .254 في نفس الوقت واللي يرد يبقى موجود، وبعدين جدول الـ neighbors بيدّيك الـ MAC بتاع كل جهاز، و DNS بيحاول يجيب اسمه. استخدمه على شبكتك انت بس، أو بإذن صاحب الشبكة: فحص شبكة حد تاني من غير إذن ممكن يتعتبر تعدّي، وفي شبكات الشغل والجامعة غالبًا ممنوع.

[[Get-NetIPConfiguration | Where-Object IPv4DefaultGateway]] الكارت اللي عليه gateway (اتصالك الحقيقي)، و [[.IPv4Address.IPAddress]] عنوانك. و [[-replace '\.\d+$', '']] بيشيل آخر رقم: [[\.]] نقطة، و [[\d+]] رقم أو أكتر، و [[$]] آخر النص، فـ 192.168.1.2 تبقى 192.168.1. وده بيفترض إن الشبكة /24 زي أغلب شبكات البيوت (درس «New-NetIPAddress (static IP)»).

[[ForEach-Object -Parallel { ... } -ThrottleLimit 64]] بيشغّل البلوك على 64 عنوان في نفس الوقت بدل واحد ورا التاني، وده في PowerShell 7 بس. جوه البلوك المتغيرات اللي بره مش ظاهرة، و [[$using:prefix]] بيجيب قيمتها. و [[Test-Connection -Count 1 -TimeoutSeconds 1 -Quiet]] ping واحد بيستنى ثانية بالكتير ويرجّع True أو False بس. و [[Sort-Object { [version]$_ }]] بيرتّب العناوين كأرقام، ومن غيره 192.168.1.10 تيجي قبل 192.168.1.2.

[[Get-NetNeighbor]] هو جدول الـ ARP، زي [[arp -a]] (درس «arp / route» في تاب «CMD»): الأجهزة اللي جهازك كلّمها قريب، و [[LinkLayerAddress]] الـ MAC بتاعها. و [[-State Reachable, Stale, Delay, Probe]] الحالات اللي وراها جهاز حقيقي، و [[Where-Object IPAddress -like "$prefix.*"]] شبكتك بس من غير شبكة WSL. و [[[System.Net.Dns]::GetHostEntry($ip).HostName]] بيسأل عن اسم الجهاز، و [[try { } catch { "?" }]] بيحط علامة استفهام لو السؤال فشل (وساعات الجهاز اللي ملوش اسم بيرجع بالعنوان نفسه مكان الاسم من غير error). و [[-f]] بيكتب السطر بتنسيق (درس «النصوص (strings)»)، و [[{0,-15}]] يعني القيمة الأولى في 15 خانة عشان العمود يتظبط.

في 5.1 مفيش [[-Parallel]] ولا [[-TimeoutSeconds]]، والبديل اللي اشتغل معايا في الـ solCode. ودرس «ping -a و nbtstat -A» في تاب «CMD» بيكمّل الحكاية بأدوات ويندوز القديمة.`,
          example: R`$myIp = (Get-NetIPConfiguration | Where-Object IPv4DefaultGateway | Select-Object -First 1).IPv4Address.IPAddress
$prefix = $myIp -replace '\.\d+$', ''
$alive = 1..254 | ForEach-Object -Parallel { $ip = "$using:prefix.$_"; if (Test-Connection $ip -Count 1 -TimeoutSeconds 1 -Quiet) { $ip } } -ThrottleLimit 64
$alive = $alive | Sort-Object { [version]$_ }
$alive
Get-NetNeighbor -AddressFamily IPv4 -State Reachable, Stale, Delay, Probe | Where-Object IPAddress -like "$prefix.*" | Select-Object IPAddress, LinkLayerAddress, State
foreach ($ip in $alive) { $name = try { [System.Net.Dns]::GetHostEntry($ip).HostName } catch { "?" }; "{0,-15} {1}" -f $ip, $name }`,
          try: R`شغّل المثال على شبكة بيتك، وطابق كل عنوان على جهاز تعرفه (موبايلك، التليفزيون، الطابعة). في جهاز مش عارفه؟ قارن الـ MAC بقايمة الأجهزة في صفحة الراوتر.`,
          practice: [
            { lvl: 'سريع', t: R`هات عنوان الراوتر: [[(Get-NetIPConfiguration | Where-Object IPv4DefaultGateway).IPv4DefaultGateway.NextHop]]، ودوّر عليه في [[Get-NetNeighbor -AddressFamily IPv4]].`, done: R`عنوان الراوتر (غالبًا آخره [[.1]]) ظاهر في الجدول ومعاه MAC وحالة زي [[Reachable]] أو [[Stale]]، وده نفس الـ MAC اللي مكتوب على ضهر الراوتر أو في صفحته.`, sol: R`~~~powershell
$gw = (Get-NetIPConfiguration | Where-Object IPv4DefaultGateway).IPv4DefaultGateway.NextHop
$gw
Get-NetNeighbor -AddressFamily IPv4 | Where-Object IPAddress -eq $gw | Select-Object IPAddress, LinkLayerAddress, State
~~~

~~~text الناتج (7.7 و 5.1؛ العنوان والـ MAC متغيّرين)
192.168.1.1

IPAddress   LinkLayerAddress  State
---------   ----------------  -----
192.168.1.1 00-15-5D-AA-BB-01 Reachable
~~~

**قراءة الناتج:** الراوتر آخره [[.1]] (الأشهر في شبكات البيت)، و [[LinkLayerAddress]] هو الـ MAC بتاعه، و [[Reachable]] يعني الجهاز اتكلم معاه من ثواني. [[Stale]] كان هيعني «اتكلمنا من شوية، ممكن يكون اتغيّر». قارن الـ MAC باللي على ستيكر الراوتر أو صفحة الإعدادات (غالبًا هيكون قريب منه أو نفسه، لأن الراوتر ساعات له MAC مختلف للـ LAN والـ WAN).

**ليه [[Where-Object IPv4DefaultGateway]]:** الجهاز عنده كروت كتير (Wi-Fi و Ethernet وكروت افتراضية)، واللي عليه gateway هو اللي متوصل بالنت. [[.NextHop]] = عنوان الـ gateway.

**الغلطة الشائعة:** تدوّر في [[Get-NetNeighbor]] من غير [[-AddressFamily IPv4]]: هتلاقي مئات السطور IPv6 وعناوين multicast زي [[224.0.0.22]] و [[ff02::1]].` },
            { lvl: 'تطبيق', t: R`قيس الـ sweep بتاع المثال بـ [[Measure-Command]] مرة بـ [[-ThrottleLimit 16]] ومرة بـ [[-ThrottleLimit 64]].`, done: R`الـ 64 أسرع بشكل واضح (على جهاز التجربة حوالي ٤.٥ ثانية قدام ١٦)، ومعظم العناوين بتطلع في المرتين. ولو جهاز ظهر في مرة بس، غالبًا نايم أو بيرد ببطء، فده سبب إنك متعتمدش على sweep واحد.`, sol: R`~~~powershell
$prefix = (Get-NetIPConfiguration | Where-Object IPv4DefaultGateway | Select-Object -First 1).IPv4Address.IPAddress -replace '\.\d+$', ''
$sweep = { param($t) 1..254 | ForEach-Object -Parallel { $ip = "$using:prefix.$_"; if (Test-Connection $ip -Count 1 -TimeoutSeconds 1 -Quiet) { $ip } } -ThrottleLimit $t }
$t16 = Measure-Command { $r16 = & $sweep 16 }
$t64 = Measure-Command { $r64 = & $sweep 64 }
'throttle 16: {0:N1}s found {1}' -f $t16.TotalSeconds, @($r16).Count
'throttle 64: {0:N1}s found {1}' -f $t64.TotalSeconds, @($r64).Count
Compare-Object @($r16) @($r64) | ForEach-Object InputObject
~~~

~~~text الناتج (7.7؛ مرتين على نفس الشبكة، العناوين متغيّرة)
تشغيل 1:
throttle 16: 16.2s found 11
throttle 64: 4.5s found 16
only in one run: 192.168.1.13 192.168.1.70 192.168.1.75 192.168.1.84 192.168.1.88

تشغيل 2:
throttle 16: 15.7s found 14
throttle 64: 4.5s found 18
only in one run: 192.168.1.19 192.168.1.24 192.168.1.84 192.168.1.110
~~~

**قراءة الأرقام:** الـ 64 أسرع حوالي ٣.٥ مرة. الحساب: كل عنوان مش موجود بياخد ثانية (الـ timeout)، و 254 ÷ 16 ≈ 16 دفعة × ثانية = 16 ثانية، و 254 ÷ 64 ≈ 4 دفعات = 4 ثواني. يعني الوقت كله تقريبًا استنى للعناوين الفاضية.

**ليه العناوين اختلفت:** في المرتين، أجهزة ظهرت في sweep واحد بس (٤ أو ٥ أجهزة). موبايلات وأجهزة بتنام بترد على ping متأخر، أو أول ping بيصحّيها والتاني بيلاقيها. ده سبب إنك متعتمدش على sweep واحد: اعمل اتنين، أو ادمجهم مع [[Get-NetNeighbor]].

**ليه [[$using:prefix]]:** كل لفة في [[-Parallel]] بتشتغل في runspace لوحدها ومبتشوفش متغيرات السكربت. [[$using:]] بينسخ القيمة جوه.

**5.1:** [[ForEach-Object -Parallel]] موجود في 7 بس. في 5.1 الطريقة [[Start-Job]] أو [[System.Net.NetworkInformation.Ping]] مع [[SendPingAsync]] (من التوثيق؛ الـ sweep ده اتجرّب على 7.7 بس).

**الغلطة الشائعة:** [[-ThrottleLimit 254]] عشان «أسرع»: كل runspace بياخد ذاكرة ووقت إنشاء، والراوتر ممكن يتعامل مع رشّة ping كبيرة كهجوم. 64 كفاية لشبكة بيت.` },
            { lvl: 'تحدي', t: R`[[devices.csv]]: كل تشغيلة بتحفظ IP و MAC والاسم وأول مرة الجهاز اتشاف، والأجهزة اللي الـ MAC بتاعها مش في الملف تتطبع بالأصفر [[NEW]] وتتضاف.`, done: R`تشغيلتين ورا بعض من غير تغيير مبيطلّعوش NEW، ولو فتحت واي فاي موبايل كان مقفول بيطلع NEW، والملف مفيهوش صفين لنفس الـ MAC. (موبايلات كتير بتستخدم MAC عشوائي لكل شبكة، فممكن يطلع NEW مرة لما تغيّر الإعداد ده.)`, sol: R`~~~powershell
$csv = "$HOME\devices.csv"
function Update-Devices([string[]]$Ips) {
    $known = @{}
    if (Test-Path $csv) { foreach ($row in Import-Csv $csv) { $known[$row.MAC] = $row } }
    $neighbors = @{}
    foreach ($n in Get-NetNeighbor -AddressFamily IPv4) {
        if ($n.LinkLayerAddress -and $n.LinkLayerAddress -ne '00-00-00-00-00-00') { $neighbors[$n.IPAddress] = $n.LinkLayerAddress }
    }
    foreach ($ip in $Ips) {
        $mac = $neighbors[$ip]
        if (-not $mac) { continue }   # جهازي أنا (مش في جدول الجيران) أو لسه مترّدش
        if (-not $known.ContainsKey($mac)) {
            $name = try { [System.Net.Dns]::GetHostEntry($ip).HostName } catch { '?' }
            $known[$mac] = [pscustomobject]@{ IP = $ip; MAC = $mac; Name = $name; FirstSeen = (Get-Date -Format 'yyyy-MM-dd HH:mm') }
            Write-Host "NEW $ip $mac $name" -ForegroundColor Yellow
        }
    }
    $csvArgs = @{ Path = $csv; Encoding = 'utf8' }
    if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
    $known.Values | Sort-Object { [version]$_.IP } | Export-Csv @csvArgs
}
Update-Devices $alive    # $alive من الـ sweep بتاع الـ drill اللي فاتت
Update-Devices $alive
~~~

~~~text الناتج (7.7؛ العناوين والـ MACs متغيّرين، وأول ٣ سطور بس من ١٧)
NEW 192.168.1.1 00-15-5D-AA-BB-01 192.168.1.1
NEW 192.168.1.11 00-15-5D-AA-BB-02 192.168.1.11
NEW 192.168.1.12 00-15-5D-AA-BB-03 192.168.1.12
...
(التشغيلة التانية: ولا سطر)
> 'rows: ' + @(Import-Csv $csv).Count + ' distinct MACs: ' + @(Import-Csv $csv | Select-Object -ExpandProperty MAC -Unique).Count
rows: 17 distinct MACs: 17
~~~

**قراءة الناتج:** أول تشغيلة كل الأجهزة جديدة (الملف لسه مش موجود)، والتانية ولا جهاز. وعدد الصفوف = عدد الـ MACs المختلفة، يعني مفيش MAC اتكرر.

**كل جزء بيعمل إيه:**
- [[$known]] hashtable مفتاحه الـ MAC: الـ IP ممكن يتغيّر كل ما الراوتر يوزّع عناوين (DHCP)، الـ MAC ثابت (غالبًا).
- جهازك نفسه مش في [[Get-NetNeighbor]] (الجهاز مش جار نفسه)، فـ [[continue]] بيعدّيه.
- [[GetHostEntry]] بيدوّر على اسم الجهاز. على شبكة التجربة رجّع العنوان نفسه لكل الأجهزة تقريبًا (الراوتر مش بيسجّل أسامي)، فالعمود ده ساعات بيبقى IP مش اسم.
- [[[version]$_.IP]] ترتيب العناوين كأرقام ([[192.168.1.2]] قبل [[192.168.1.10]]).

**جزء من التوثيق:** فتح واي فاي موبايل كان مقفول عشان يطلع NEW ماعملتوش. المنطق نفسه (MAC مش في الملف ← NEW) اتجرّب في أول تشغيلة.

**فخ ظهر في التجربة:** أول مرة كتبت [[-NoTypeInformation]] على طول، و 7.7 طبع مع كل تشغيلة [[WARNING: Parameter 'NoTypeInformation' is obsolete.]]. الـ splat بيحطه في 5.1 بس.

**الغلطة الشائعة:** تخزّن بالـ IP: الموبايل اللي أخد عنوان جديد بكرة هيطلع NEW كل يوم، وجهاز جديد أخد عنوان قديم مش هيطلع خالص.` },
          ],
          deep: {
            why: R`عايز تعرف IP الطابعة أو الـ Raspberry Pi أو التليفزيون عشان توصل له، أو شاكك إن حد غريب على الواي فاي، أو بتتأكد إن جهاز اتوصل بالشبكة بعد ما شغّلته. ومن غير ما تسطّب برامج مسح شبكات.`,
            how: R`الـ ping مش دليل كامل: أجهزة كتير (ويندوز بفايروول على Public، وموبايلات نايمة) مش بترد على ping. بس أي جهاز بيرد أو حتى بيتكلم بعد ما بعتّله، جهازك بيعرف الـ MAC بتاعه وبيحطه في جدول الـ neighbors، فالجدول بيلقط أجهزة أحيانًا الـ ping مقالش عليها.

أول 3 بايتات في الـ MAC اسمها OUI وبتقول الشركة المصنّعة للكارت. مواقع زي macvendors بتترجمها: جربت [[Invoke-RestMethod https://api.macvendors.com/00-15-5D]] فرد [[Microsoft Corporation]] (ده prefix الكروت الافتراضية بتاعة Hyper-V). وخلي بالك إنك كده بتبعت أول 3 بايتات لموقع بره. لكن الموبايلات الحديثة بتستخدم MAC عشوائي لكل شبكة (Private Wi-Fi address): لو تاني حرف في الـ MAC واحد من 2 أو 6 أو A أو E، يبقى عشوائي ومش هيترجم لشركة.

الأسامي: [[GetHostEntry]] بيسأل DNS الراوتر (كتير من الراوترات بتسجّل أسامي الأجهزة اللي أخدت منه IP، وبتزوّد لاحقة زي .home أو .lan)، وكمان بيبص في ملف [[hosts]] (درس hosts). عشان كده ممكن يطلع اسم غلط، شوف الـ sol.

الـ sweep بيبعت 254 ping في ثواني، وده عادي على شبكة البيت. أدوات المسح الحقيقية (زي nmap) بتفحص بورتات كمان، ودي اللي محتاجة إذن صريح أكتر.`,
            when: R`تدوّر على IP جهاز في البيت، أو تراجع مين على الواي فاي، أو تتأكد إن جهاز جديد اتوصل، أو قبل ما تختار IP ثابت (عشان تعرف المستخدم).`,
            mistakes: R`تشغّله على شبكة مش بتاعتك. أو تفتكر إن الجهاز اللي مردش على ping مش موجود. أو تستخدم [[$_]] جوه [[catch]]: هناك [[$_]] بيبقى الـ error نفسه مش العنوان (عشان كده المثال بيلف بـ [[foreach ($ip in $alive)]]). أو تشغّل [[-Parallel]] على 5.1. أو تنسى [[$using:]] فالمتغير جوه البلوك يبقى فاضي ويعمل ping على «.1». أو تصدّق الاسم اللي جاي من reverse DNS من غير ما تتأكد.`
          },
          teach: R`## الفكرة: نسأل كل عنوان في الشبكة «انت موجود؟»

شبكة البيت غالبًا عناوينها من [[192.168.1.1]] لـ [[192.168.1.254]]. المثال بيعرف الأول انت على أنهي شبكة، وبعدين يبعت ping لكل العناوين دي مع بعض، ويجمع اللي رد، ويكمّل بجدول الـ MAC وأسامي الأجهزة. كله اتشغّل على PowerShell 7.6 على شبكة واي فاي في البيت (الـ MAC مقصوص في الناتج).

---

## ١. عنوانك انت

~~~powershell
$myIp = (Get-NetIPConfiguration | Where-Object IPv4DefaultGateway | Select-Object -First 1).IPv4Address.IPAddress
~~~

نفكّه من جوه لبرة:

### [[Get-NetIPConfiguration]]

بيطلّع كارت لكل اتصال عندك: الواي فاي، والإيثرنت، وكروت افتراضية زي WSL و VPN.

### [[Where-Object IPv4DefaultGateway]]

الـ **default gateway** هو الراوتر، الباب اللي بتخرج منه للنت. الكروت الافتراضية ملهاش gateway، فالفلتر ده بيسيب الكارت اللي عليه اتصالك الحقيقي بس. لما تكتب اسم خاصية لوحده بعد [[Where-Object]] معناها «اللي الخاصية دي فيها قيمة».

### [[Select-Object -First 1]]

لو متوصل بكابل وواي فاي مع بعض هيبقى فيه اتنين، فخد أول واحد.

### [[( ... ).IPv4Address.IPAddress]]

الأقواس «نفّذ الأول»، وبعدين النقطة بتدخل جوه النتيجة: [[IPv4Address]] object كامل، وجواه [[IPAddress]] العنوان كنص.

~~~text الناتج ($myIp)
192.168.1.65
~~~

---

## ٢. الشبكة من غير آخر رقم

~~~powershell
$prefix = $myIp -replace '\.\d+$', ''
~~~

[[-replace]] بيدوّر بـ **regex** (نمط بحث) ويبدّل باللي بعد الفاصلة، وهنا نص فاضي يعني «امسح». النمط حتة حتة:

| الحتة | معناها |
|---|---|
| [[\.]] | نقطة حقيقية (النقطة لوحدها في regex معناها «أي حرف») |
| [[\d+]] | رقم واحد أو أكتر ([[d]] من digit) |
| [[$]] | آخر النص |

يعني «نقطة وبعدها أرقام في آخر النص»:

~~~text الناتج ($prefix)
192.168.1
~~~

> ده بيفترض إن الشبكة [[/24]]، يعني آخر رقم بس اللي بيتغير. ده حال أغلب شبكات البيوت.

---

## ٣. الـ ping sweep

~~~powershell
$alive = 1..254 | ForEach-Object -Parallel { $ip = "$using:prefix.$_"; if (Test-Connection $ip -Count 1 -TimeoutSeconds 1 -Quiet) { $ip } } -ThrottleLimit 64
~~~

### [[1..254]]

الـ [[..]] بتعمل لستة أرقام من 1 لـ 254، وكل رقم بيعدّي في الـ [[|]] للي بعده.

### [[ForEach-Object -Parallel { ... } -ThrottleLimit 64]]

[[ForEach-Object]] العادي بيشغّل البلوك على كل رقم **واحد ورا التاني**: 254 عنوان × ثانية انتظار = أكتر من ٤ دقايق. [[-Parallel]] بيشغّل البلوك على كذا رقم في نفس الوقت، و [[-ThrottleLimit 64]] يعني ٦٤ مع بعض بالكتير. [[-Parallel]] موجود في PowerShell 7 بس.

### جوه البلوك: [[$ip = "$using:prefix.$_"]]

- [[$_]] الرقم الحالي (مثلًا 7).
- كل بلوك [[-Parallel]] بيشتغل في «runspace» لوحده، ومش شايف متغيراتك. [[$using:prefix]] بيقوله «هات قيمة [[$prefix]] من بره».
- النص بين علامتين [[" "]] بيحط القيم مكان المتغيرات، فيطلع [[192.168.1.7]].
- [[;]] بتفصل بين أمرين على نفس السطر.

### [[Test-Connection $ip -Count 1 -TimeoutSeconds 1 -Quiet]]

ده الـ ping بتاع PowerShell: [[-Count 1]] رسالة واحدة، و [[-TimeoutSeconds 1]] استنى ثانية بالكتير، و [[-Quiet]] رجّع [[True]] أو [[False]] بس بدل جدول. فـ [[if (...) { $ip }]] بيطلّع العنوان لو رد، والنتايج كلها بتتجمع في [[$alive]].

على الشبكة دي خلص في **4.4 ثانية** وطلع 15 عنوان، بس بترتيب ملخبط لأن كل واحد بيخلص في وقته:

~~~text الناتج ($alive قبل الترتيب، أوله)
192.168.1.1, 192.168.1.5, 192.168.1.20, 192.168.1.3, 192.168.1.6, ...
~~~

---

## ٤. الترتيب كأرقام

~~~powershell
$alive = $alive | Sort-Object { [version]$_ }
~~~

لو رتّبت العناوين كنص، المقارنة حرف حرف، و [[1]] قبل [[2]]، فـ [[.10]] تيجي قبل [[.2]]. جربت:

~~~text الناتج
Sort-Object               →  192.168.1.10, 192.168.1.2
Sort-Object { [version]$_ } →  192.168.1.2, 192.168.1.10
~~~

[[[version]]] نوع معمول لأرقام النسخ زي [[1.2.10]]: بيقرا كل جزء بين النقط كرقم. والعنوان شكله نفس الشكل، فبيترتب صح. والـ [[{ }]] بعد [[Sort-Object]] معناها «رتّب بالقيمة اللي البلوك ده بيحسبها لكل عنصر».

والسطر الخامس [[$alive]] لوحده بيطبعهم:

~~~text الناتج
192.168.1.1
192.168.1.3
192.168.1.5
...
192.168.1.65
192.168.1.68
~~~

---

## ٥. جدول الـ neighbors (ARP)

~~~powershell
Get-NetNeighbor -AddressFamily IPv4 -State Reachable, Stale, Delay, Probe | Where-Object IPAddress -like "$prefix.*" | Select-Object IPAddress, LinkLayerAddress, State
~~~

كل جهاز جهازك كلّمه على الشبكة المحلية، جهازك بيحفظ الـ **MAC** بتاعه (عنوان كارت الشبكة الثابت) جنب الـ IP. ده جدول الـ ARP.

| الحتة | معناها |
|---|---|
| [[-AddressFamily IPv4]] | العناوين اللي شكلها 192.168... بس، من غير IPv6 |
| [[-State Reachable, Stale, Delay, Probe]] | الحالات اللي وراها جهاز حقيقي اتكلّم معاه. من غيرها هتلاقي عناوين broadcast و multicast ثابتة |
| [[-like "$prefix.*"]] | شبكتك بس. [[*]] أي حاجة، فـ [[192.168.1.*]] |
| [[LinkLayerAddress]] | الـ MAC |

~~~text الناتج (أول 3 سطور)
IPAddress     LinkLayerAddress      State
---------     ----------------      -----
192.168.1.201 D8-0F-99-xx-xx-xx Reachable
192.168.1.180 A0-D3-7A-xx-xx-xx Reachable
192.168.1.68  2A-DE-57-xx-xx-xx Reachable
~~~

لاحظ: [[192.168.1.201]] و [[192.168.1.180]] **مش** في لستة الـ ping. يعني أجهزة مش بترد على ping بس جهازك عارف إنها موجودة. عشان كده الاتنين مع بعض أحسن من واحد.

---

## ٦. الأسامي

~~~powershell
foreach ($ip in $alive) { $name = try { [System.Net.Dns]::GetHostEntry($ip).HostName } catch { "?" }; "{0,-15} {1}" -f $ip, $name }
~~~

### [[foreach ($ip in $alive) { ... }]]

لفّة على اللستة، وكل مرة العنوان في [[$ip]]. استخدمنا اسم بدل [[$_]] لأن جوه [[catch]] الـ [[$_]] بيبقى الـ error نفسه.

### [[[System.Net.Dns]::GetHostEntry($ip).HostName]]

[[[System.Net.Dns]]] كلاس من .NET، و [[::]] بتنادي method جاهزة فيه من غير ما تعمل object. [[GetHostEntry]] بيعمل **reverse DNS**: بيدّيله IP ويسأل «اسمك إيه؟»، و [[.HostName]] الاسم.

### [[$name = try { ... } catch { "?" }]]

لو السؤال فشل بـ error، [[catch]] بيرجّع [[?]] بدل ما السطر يقع، والنتيجة في الحالتين بتتحط في [[$name]].

### [[ "{0,-15} {1}" -f $ip, $name ]]

[[-f]] بيملا القالب: [[{0}]] أول قيمة و [[{1}]] التانية. و [[,-15]] يعني «خد ١٥ خانة، والنص على الشمال»، وده اللي بيخلي العمود التاني يبدأ في نفس المكان:

~~~text الناتج
"{0,-15}|" -f "abc"   →  abc            |
"{0,15}|" -f "abc"    →              abc|
~~~

وناتج اللفة على الشبكة دي:

~~~text الناتج
192.168.1.1     192.168.1.1
192.168.1.65    MYPC
192.168.1.20    192.168.1.20
~~~

جهازي طلع باسمه. لكن الراوتر وجهاز تاني رجع **العنوان نفسه** مكان الاسم، من غير error، فالـ [[?]] مطلعتش. يعني «الاسم = العنوان» معناها «ملوش اسم مسجّل»، و [[?]] بتظهر لما السؤال يفشل خالص (حصلت على شبكة تانية، شوف الـ sol).

---

## ٧. ويندوز PowerShell 5.1 (الـ solCode)

في 5.1 مفيش [[-Parallel]]:

~~~text الناتج في 5.1
ForEach-Object : Parameter set cannot be resolved using the specified named parameters.
~~~

البديل بيستخدم .NET مباشرة:

| السطر | بيعمل إيه |
|---|---|
| [[[System.Net.NetworkInformation.Ping]::new()]] | يعمل object بتاع ping |
| [[.SendPingAsync("$prefix.$_", 1000)]] | يبعت ping **من غير ما يستنى**، ويرجّع «Task» (وعد بنتيجة)، و 1000 مللي ثانية = ثانية |
| [[[System.Threading.Tasks.Task]::WaitAll($tasks)]] | استنى الـ 254 Task لحد ما يخلصوا كلهم |
| [[$_.Result.Status -eq "Success"]] | النتيجة: [[Success]] لو رد، و [[TimedOut]] لو لأ |
| [[$_.Result.Address.ToString()]] | العنوان اللي رد كنص |

جربته على 5.1 على نفس الشبكة: خلص في **0.8 ثانية** وطلع 18 عنوان (الأجهزة النايمة بتصحى وتغيب، فالعدد بيتغير من مرة للتانية).

---

## الخلاصة

| الخطوة | الأمر | الناتج |
|---|---|---|
| عنوانك | [[Get-NetIPConfiguration]] + gateway | [[192.168.1.65]] |
| الشبكة | [[-replace '\.\d+$', '']] | [[192.168.1]] |
| مين حي | [[ForEach-Object -Parallel]] + [[Test-Connection -Quiet]] | لستة عناوين |
| ترتيب | [[Sort-Object { [version]$_ }]] | .2 قبل .10 |
| الـ MAC | [[Get-NetNeighbor]] | بيلقط كمان اللي مش بيرد على ping |
| الاسم | [[GetHostEntry]] | اسم، أو العنوان نفسه، أو [[?]] |

ومتشغّلوش غير على شبكتك أو بإذن صاحبها.`,
          lines: [
            R`[[Get-NetIPConfiguration]] بيرجّع object لكل كارت شبكة، و [[Where-Object IPv4DefaultGateway]] بيسيب بس الكارت اللي ليه gateway (يعني المتوصل بالراوتر فعلًا، مش كروت Hyper-V أو VPN). [[Select-Object -First 1]] بياخد أول واحد لو فيه أكتر، والأقواس حوالين الكل عشان نوصل للخاصية: [[.IPv4Address.IPAddress]] هو عنوانك كنص زي [[192.168.1.2]].`,
            R`[[-replace]] بيستخدم regex: [[\.\d+$]] يعني «نقطة وبعدها أرقام في آخر النص»، وبنبدّلها بولا حاجة. فـ [[192.168.1.2]] تبقى [[192.168.1]]، وده أول 3 أجزاء مشتركة بين كل الأجهزة على شبكة البيت العادية.`,
            R`[[1..254]] بيعمل الأرقام من 1 لـ 254 (كل العناوين الممكنة في الشبكة). [[ForEach-Object -Parallel]] (PowerShell 7 بس) بيشغّل البلوك لكل رقم في runspace منفصل، و [[-ThrottleLimit 64]] يعني 64 في نفس الوقت بدل 5 الافتراضي. جوه البلوك [[$_]] هو الرقم، و [[$using:prefix]] لازمة لأن المتغيرات العادية من برّه مش بتوصل للبلوك المتوازي. [[Test-Connection -Count 1 -TimeoutSeconds 1 -Quiet]] بيعمل ping واحد ويرجّع [[True]] أو [[False]]، ولو رد بنطلّع العنوان فيتجمع في [[$alive]].`,
            R`البلوكات المتوازية بتخلص بأي ترتيب، فلازم نرتّب. الترتيب العادي للنصوص بيحط [[10.0.0.10]] قبل [[10.0.0.9]]، فـ [[Sort-Object { [version]$_ }]] بيحوّل كل عنوان لـ [[version]] (4 أرقام بنقط) ويقارنهم كأرقام، فيطلع الترتيب صح. والنتيجة بتتحفظ في نفس المتغير.`,
            R`كتابة اسم المتغير لوحده بتطبع محتواه: العناوين اللي ردت على الـ ping، كل واحد في سطر. خلي بالك إن أجهزة كتير (موبايلات، ويندوز بالفايروول الافتراضي) مش بترد على ping فمش هتظهر هنا.`,
            R`[[Get-NetNeighbor]] بيعرض جدول الـ ARP: الأجهزة اللي جهازك كلّمها قريب وعرف الـ MAC بتاعها، حتى لو مبتردش على ping. [[-State]] بياخد كذا حالة ويسيب [[Permanent]] (عناوين multicast وbroadcast ثابتة مش أجهزة حقيقية) و [[Unreachable]]. [[-like "$prefix.*"]] بيسيب شبكتك بس، و [[Select-Object]] بيعرض العنوان و [[LinkLayerAddress]] (الـ MAC) والحالة.`,
            R`لكل عنوان حي بنعمل reverse DNS بـ [[GetHostEntry]] عشان نجيب اسم الجهاز. [[try]] جوه تعيين المتغير مباشرة: لو الطلب رمى exception [[catch]] بيدّي [[?]]، وساعات بيرجّع العنوان نفسه لو مفيش اسم. [[{0,-15}]] بيحط العنوان في عمود عرضه 15 حرف على الشمال، فالأسامي تيجي تحت بعض.`
          ],
          sol: R`جربته على شبكة بيتي بـ PowerShell 7.6: الـ sweep خد [[4.5]] ثانية وطلع 3 عناوين: [[192.168.1.1]] (الراوتر) و [[192.168.1.2]] (جهازي) و [[192.168.1.4]]. جدول الـ neighbors طلع الراوتر بـ MAC بيبدأ بـ [[D8-29-18]] والتالت بـ MAC بيبدأ بـ [[46-D5-D9]] وحالتهم [[Reachable]] (خبّيت باقي الـ MAC). و [[46]] تاني حرف فيها 6، يعني MAC عشوائي، غالبًا موبايل، و macvendors رد عليه [[Not Found]]. ومن غير فلتر [[$prefix]] الجدول كان طلع كمان جهاز [[172.24.x.x]] على شبكة WSL.

الأسامي فيها مفاجأة: الراوتر [[?]] (ملوش اسم)، وجهازي [[MYPC.home]] (اسم الجهاز ومعاه لاحقة الراوتر)، و [[192.168.1.4]] طلع [[host.docker.internal]]! ده مش اسم الموبايل: Docker Desktop كاتب في ملف hosts سطر [[192.168.1.4 host.docker.internal]] من وقت ما كان ده عنوان جهازي، والراوتر بعدين ادّى العنوان ده لموبايل. يعني اسم الـ reverse DNS ممكن ييجي من hosts ويكذب.

وفي 5.1 جربت الـ solCode: خلص في [[1.2]] ثانية وطلع نفس الـ 3 عناوين.`,
          solCode: R`$prefix = "192.168.1"
$tasks = 1..254 | ForEach-Object { [System.Net.NetworkInformation.Ping]::new().SendPingAsync("$prefix.$_", 1000) }
[System.Threading.Tasks.Task]::WaitAll($tasks)
$tasks | Where-Object { $_.Result.Status -eq "Success" } | ForEach-Object { $_.Result.Address.ToString() }`
        },
        {
          cmd: "Wake-on-LAN",
          title: "شغّل جهاز مقفول من على الشبكة",
          desc: R`Wake-on-LAN بيخليك تشغّل جهاز مقفول أو نايم من جهاز تاني على نفس الشبكة، عن طريق «magic packet»: رسالة صغيرة فيها الـ MAC بتاع الجهاز اللي عايز تصحّيه. كارت الشبكة بيفضل صاحي بطاقة قليلة، ولما يشوف الرسالة دي بيشغّل الجهاز. مفيش أمر جاهز في PowerShell، بس كام سطر .NET بيعملوها، وشغالين في 5.1 و 7 من غير أدمن.

[[$mac]] الـ MAC بتاع الجهاز اللي هيصحى (من [[Get-NetAdapter]] عليه، أو من صفحة الراوتر، أو من [[Get-NetNeighbor]] وهو شغال). [[-split '[-:]']] بيقطّعه عند الشرطة أو النقطتين، و [[[Convert]::ToByte($_, 16)]] بيحوّل كل جزء من hex (زي 5D) لرقم بايت.

الـ magic packet: [[@(0xFF) * 6]] ست بايتات كلها 255 ([[0xFF]] يعني 255 بالـ hex، و [[@( )]] بتعمله array، وضرب الـ array في رقم بيكرر عناصرها)، وبعدهم [[$macBytes * 16]] الـ MAC متكرر 16 مرة، و [[+]] بيلزق الاتنين، والمجموع 102 عنصر. اللستة نوعها [[Object[]]] مش bytes، بس PowerShell بيحوّلها لـ bytes لوحده وهو بيبعتها لـ [[.Send()]] (جربتها على 5.1 و 7).

[[System.Net.Sockets.UdpClient]] بيبعت رسالة UDP، و [[EnableBroadcast = $true]] بيسمح يبعت لكل الشبكة، و [[[System.Net.IPEndPoint]::new(...)]] العنوان والبورت: [[[System.Net.IPAddress]::Broadcast]] هو 255.255.255.255 (كل أجهزة الشبكة المحلية)، و 9 البورت المعتاد للـ WoL (أجهزة قليلة بتستخدم 7). و [[.Send()]] بيرجّع عدد البايتات اللي اتبعتت، و [[.Close()]] بيقفل. والسطر الأخير بيتشغّل على الجهاز اللي هيصحى عشان تتأكد إن الكارت مستعد.

لازم الجهاز اللي هيصحى يبقى جاهز: «Wake on LAN» أو «Power On by PCI-E» مفعّل في الـ BIOS، و «Wake on Magic Packet» مفعّل في إعدادات الكارت (Device Manager ← الكارت ← Advanced)، و «Allow this device to wake the computer» في تاب Power Management. و Fast Startup في ويندوز ممكن يمنع الصحيان بعد Shut down (من sleep و hibernate غالبًا شغال)، فلو مشتغلش اقفله من Control Panel ← Power Options ← Choose what the power buttons do. وعلى الكابل أضمن بكتير من الواي فاي، وعلى نفس الشبكة المحلية بس، لأن الراوتر مش بيعدّي broadcast جاي من النت.`,
          example: R`$mac = "00-11-22-33-44-55"
$macBytes = $mac -split '[-:]' | ForEach-Object { [Convert]::ToByte($_, 16) }
$packet = @(0xFF) * 6 + $macBytes * 16
$udp = [System.Net.Sockets.UdpClient]::new()
$udp.EnableBroadcast = $true
$udp.Send($packet, $packet.Count, [System.Net.IPEndPoint]::new([System.Net.IPAddress]::Broadcast, 9))
$udp.Close()
Get-NetAdapterAdvancedProperty -Name "Ethernet" | Where-Object DisplayName -like "*Wake*" | Select-Object DisplayName, DisplayValue`,
          try: R`على الجهاز اللي عايز تصحّيه: هات الـ MAC بتاع كارت الـ Ethernet واتأكد من إعدادات Wake. اقفله (Sleep الأول)، وابعتله الـ packet من جهاز تاني على نفس الشبكة. ولو لسه مش جاهز، جرّب الكود بـ MAC وهمي وشوف إنه بيبعت 102 بايت.`,
          practice: [
            { lvl: 'سريع', t: R`هات الـ MAC بتاع كارتك ([[Get-NetAdapter | Select-Object Name, MacAddress]])، وابني الـ packet بيه زي المثال، واطبع [[$packet.Count]] وأول ٧ قيم بـ [[$packet | Select-Object -First 7]].`, done: R`[[102]]، وأول ٦ قيم [[255]] (ده [[0xFF]] بالعشري)، والسابعة أول بايت في الـ MAC بتاعك.`, sol: R`~~~powershell
Get-NetAdapter | Select-Object Name, MacAddress
$mac = (Get-NetAdapter -Name Wi-Fi).MacAddress
$macBytes = $mac -split '[-:]' | ForEach-Object { [Convert]::ToByte($_, 16) }
$packet = @(0xFF) * 6 + $macBytes * 16
$packet.Count
$packet | Select-Object -First 7
~~~

~~~text الناتج (7.7 و 5.1؛ السابعة رقم متغيّر حسب الـ MAC)
102
255
255
255
255
255
255
0
~~~

(الرقم السابع على جهاز التجربة كان أول بايت في الـ MAC بالعشري، والتجربة اتأكدت: [[$packet[6] -eq [Convert]::ToByte($mac.Substring(0, 2), 16)]] = [[True]]. هنا مكتوب 0 لأن الـ MAC المتغيّر أوله [[00]].)

**ليه 102:** ٦ بايتات [[FF]] في الأول، وبعدها الـ MAC (٦ بايتات) متكرر ١٦ مرة = ٩٦. ٦ + ٩٦ = ١٠٢. ده شكل الـ magic packet اللي كارت الشبكة بيدوّر عليه وهو نايم.

**[[@(0xFF) * 6]]:** ضرب array في رقم بيكرّرها. [[0xFF]] = 255. و [[$macBytes * 16]] نفس الفكرة.

**[[[Convert]::ToByte($_, 16)]]:** بيحوّل نص hex زي [[A4]] لرقم (164). الـ 16 هو الأساس.

**الغلطة الشائعة:** [[$mac -split '-']] بس: لو الـ MAC مكتوب بـ [[:]] (زي اللي في Linux أو صفحات الراوترات) هيبقى قطعة واحدة و [[ToByte]] هيرمي error. [[[-:]]] بتقبل الاتنين.` },
            { lvl: 'تطبيق', t: R`function [[Send-WakeOnLan -Mac]]، والـ parameter عليه [[ValidatePattern('^([0-9A-Fa-f]{2}[-:]){5}[0-9A-Fa-f]{2}$')]]، وبترجّع عدد البايتات اللي اتبعتت.`, done: R`[[00-11-22-33-44-55]] و [[00:11:22:33:44:55]] الاتنين بيرجّعوا [[102]]، و [[00-11-22]] بيترفض برسالة أولها [[Cannot validate argument on parameter 'Mac']] قبل ما أي packet يتبعت.`, sol: R`~~~powershell
function Send-WakeOnLan {
    param(
        [Parameter(Mandatory)][ValidatePattern('^([0-9A-Fa-f]{2}[-:]){5}[0-9A-Fa-f]{2}$')][string]$Mac,
        [string]$Target = '255.255.255.255', [int]$Port = 9
    )
    $bytes = $Mac -split '[-:]' | ForEach-Object { [Convert]::ToByte($_, 16) }
    $packet = [byte[]](@(0xFF) * 6 + $bytes * 16)
    $udp = [System.Net.Sockets.UdpClient]::new()
    try {
        $udp.EnableBroadcast = $true
        $udp.Send($packet, $packet.Length, [System.Net.IPEndPoint]::new([System.Net.IPAddress]::Parse($Target), $Port))
    } finally { $udp.Close() }
}
Send-WakeOnLan -Mac 00-11-22-33-44-55 -Target 127.0.0.1 -Port 40010
Send-WakeOnLan -Mac 00:11:22:33:44:55 -Target 127.0.0.1 -Port 40010
Send-WakeOnLan -Mac 00-11-22
~~~

~~~text الناتج (7.7 و 5.1)
102
102
Send-WakeOnLan: Cannot validate argument on parameter 'Mac'. The argument "00-11-22" does not match the "^([0-9A-Fa-f]{2}[-:]){5}[0-9A-Fa-f]{2}$" pattern. Supply an argument that matches "^([0-9A-Fa-f]{2}[-:]){5}[0-9A-Fa-f]{2}$" and try the command again.
~~~

**ليه 127.0.0.1 في التجربة:** الافتراضي broadcast ([[255.255.255.255]]) بيروح لكل أجهزة الشبكة. للتجربة بعته لجهازي على بورت مفيش حد بيسمع عليه، فمفيش أي جهاز على الشبكة استقبل حاجة. الـ 102 هو اللي [[Send]] رجّعه: عدد البايتات اللي اتبعتت فعلًا.

**الـ regex:** [[^...$]] = النص كله لازم يطابق. [[[0-9A-Fa-f]{2}]] = خانتين hex. [[[-:]]] = شرطة أو نقطتين. [[(...){5}]] = خمس مرات «خانتين وفاصل»، وبعدها خانتين أخيرين. فـ [[00-11-22]] بيترفض قبل ما ولا سطر من جسم الـ function يشتغل.

**[[[byte[] ]]]:** [[Send]] محتاج [[byte[] ]] بالظبط. الـ array العادي فيه [[Int32]]، و PowerShell بيحوّل لوحده غالبًا، بس التحويل الصريح بيمنع المفاجآت. و [[finally]] بيقفل الـ socket حتى لو [[Send]] فشل.

**الغلطة الشائعة:** تنسى [[EnableBroadcast]]: الإرسال لـ [[255.255.255.255]] بيرمي error «An attempt was made to access a socket in a way forbidden by its access permissions» (من التوثيق؛ مجربتش broadcast على شبكة التجربة).` },
            { lvl: 'تحدي', t: R`اتأكد إن الـ packet صح من غير جهاز تاني: [[UdpClient]] بيسمع على [[127.0.0.1]] بورت [[40009]]، وابعتله الـ packet على نفس العنوان والبورت، واقرا اللي وصل بـ [[.Receive([ref]$ep)]].`, done: R`وصل [[102]] بايت، والبايتات من رقم 6 لـ 11 لما تكتبها hex بـ [[-join '-']] بتطلع نفس الـ MAC اللي بعته ([[00-11-22-33-44-55]] في التجربة). اتجرب على 7.7 و 5.1، ومن غير ما الفايروول يسأل لأن الاستماع على 127.0.0.1 بس.`, sol: R`~~~powershell
$ep = [System.Net.IPEndPoint]::new([System.Net.IPAddress]::Loopback, 40009)
$listener = [System.Net.Sockets.UdpClient]::new($ep)
$listener.Client.ReceiveTimeout = 3000
try {
    Send-WakeOnLan -Mac 00-11-22-33-44-55 -Target 127.0.0.1 -Port 40009 | Out-Null
    $from = [System.Net.IPEndPoint]::new([System.Net.IPAddress]::Any, 0)
    $got = $listener.Receive([ref]$from)
    'received: ' + $got.Length + ' from ' + $from.Address
    'bytes 6..11: ' + (($got[6..11] | ForEach-Object { '{0:X2}' -f $_ }) -join '-')
    'first 6 all FF: ' + (@($got[0..5] | Where-Object { $_ -eq 255 }).Count -eq 6)
} finally { $listener.Close() }
~~~

~~~text الناتج (7.7 و 5.1)
received: 102 from 127.0.0.1
bytes 6..11: 00-11-22-33-44-55
first 6 all FF: True
~~~

والتجربة اتأكدت كمان إن النسخ الـ ١٦ كلها نفس الـ MAC.

**كل سطر بيعمل إيه:**
- [[UdpClient]] بـ endpoint على [[127.0.0.1]] بيسمع على البورت ده من جهازك بس. مفيش حد على الشبكة يقدر يكلّمه، وعشان كده الفايروول ماسألش.
- [[ReceiveTimeout = 3000]]: لو مفيش حاجة وصلت في ٣ ثواني [[Receive]] بيرمي error بدل ما يستنى للأبد.
- [[Receive([ref]$from)]]: بيرجّع البايتات، وبيكتب في [[$from]] مين اللي بعت. [[[ref]]] لأن الـ method بتغيّر المتغير نفسه.
- [[$got[6..11]]] أول نسخة من الـ MAC، و [[{0:X2}]] بيكتب كل بايت hex بخانتين.

**ليه الاختبار ده مهم:** قبل ما تقعد تقلّب في إعدادات BIOS والكارت عشان الجهاز مش بيصحى، اتأكد إن الـ packet نفسه صح. لو هنا صح، المشكلة في الجهاز اللي بيصحى مش في السكربت.

**الغلطة الشائعة:** تسمع على [[0.0.0.0]] ([[IPAddress]]::Any): الفايروول هيطلّع نافذة يسأل، وأي جهاز على الشبكة يقدر يبعتلك. للاختبار المحلي [[Loopback]] بس.` },
          ],
          deep: {
            why: R`جهاز مكتب أو سيرفر في البيت عايز توصله بـ SSH أو مشاركة ملفات، بس مش عايزه شغال 24 ساعة. أو جهاز في أوضة تانية. بالـ WoL تسيبه مقفول، وتصحّيه لما تحتاجه من لابتوبك أو من سكربت.`,
            how: R`الـ magic packet مش بيتبعت لجهاز بعينه، لأن الجهاز المقفول ملوش IP. بيتبعت broadcast لكل الشبكة، وكل كارت بيبص جواه: لو لقى الـ MAC بتاعه متكرر 16 مرة بعد الستة FF، بيصحّي الجهاز. عشان كده لازم الـ MAC مش الـ IP.

[[$udp.Send]] بيرجّع 102 حتى لو مفيش جهاز بالـ MAC ده خالص، لأن UDP مش بيستنى رد: نجاح الإرسال مش معناه إن جهاز صحي. اتأكد بـ ping بعد دقيقة.

لو الجهاز ورا Wi-Fi extender أو شبكة ضيوف معزولة، الـ broadcast ممكن ميوصلش. ساعتها ابعته لعنوان broadcast الشبكة بالظبط بدل 255.255.255.255، زي [[[System.Net.IPAddress]::Parse("192.168.1.255")]].

وفيه راوترات فيها زرار WoL جاهز في صفحتها، وده بيحل مشكلة «انا مش في البيت»: تدخل على الراوتر (بـ VPN مثلًا) وهو يبعت الـ packet جوه الشبكة.`,
            when: R`سيرفر أو جهاز ديسكتوب في البيت بتصحّيه وقت الحاجة، أو سكربت الصبح بيشغّل أجهزة معمل، مع درس Restart-Computer -ComputerName لما تخلص.`,
            mistakes: R`تكتب الـ MAC بتاع كارت الواي فاي والجهاز متوصل بكابل (أو العكس). أو تنسى الإعداد في الـ BIOS وتفتكر الكود غلط. أو Fast Startup شغال فالجهاز ميصحاش بعد Shut down. أو تحاول تبعته من النت لـ IP البيت. أو تفتكر إن [[.Send()]] رجّع 102 يبقى الجهاز صحي.`
          },
          teach: R`## الفكرة: نبني رسالة صغيرة ونبعتها لكل الشبكة

الجهاز المقفول ملوش IP، بس كارت الشبكة بتاعه صاحي وبيسمع. فبنبعت رسالة لكل الشبكة (broadcast) فيها الـ MAC بتاعه متكرر، وهو لما يشوف الـ MAC بتاعه يصحّي الجهاز. أول ٣ سطور بيبنوا الرسالة، والأربعة اللي بعدهم بيبعتوها. اتشغّل كله على PowerShell 7.6 و 5.1 بـ MAC وهمي.

---

## ١. الـ MAC

~~~powershell
$mac = "00-11-22-33-44-55"
~~~

الـ **MAC** عنوان ثابت محفور في كارت الشبكة: ٦ أجزاء، كل جزء رقمين **hex** (نظام العد بـ 16: من 0 لـ 9 وبعدين A لـ F). تجيبه من [[Get-NetAdapter]] على الجهاز اللي هيصحى:

~~~text الناتج من Get-NetAdapter (مقصوص)
Name      InterfaceDescription                MacAddress        Status
Ethernet  Realtek PCIe GbE Family Controller  F0-2F-74-xx-xx-xx Disconnected
Wi-Fi     Intel(R) Wi-Fi 6 AX200 160MHz       84-1B-77-xx-xx-xx Up
~~~

خد بتاع الكارت اللي الجهاز هيبقى متوصل بيه وهو مقفول (غالبًا الـ Ethernet).

---

## ٢. من نص لبايتات

~~~powershell
$macBytes = $mac -split '[-:]' | ForEach-Object { [Convert]::ToByte($_, 16) }
~~~

### [[-split '[-:]']]

[[-split]] بيقطّع النص. و [[[-:]]] regex معناه «شرطة **أو** نقطتين»، عشان الـ MAC ساعات بيتكتب [[00:11:22...]].

~~~text الناتج
00 | 11 | 22 | 33 | 44 | 55
~~~

### [[[Convert]::ToByte($_, 16)]]

كل جزء لسه نص. [[[Convert]]] كلاس تحويل في .NET، و [[ToByte]] بيحوّل لـ **byte** (رقم من 0 لـ 255)، و [[16]] معناها «النص ده مكتوب hex»:

~~~text الناتج
[Convert]::ToByte("FF", 16)  →  255
[Convert]::ToByte("5D", 16)  →  93
~~~

و [[$macBytes]] بقى 6 أرقام. لو طبعته هتلاقيه بالعشري، و 11 hex = 17:

~~~text الناتج ("$macBytes")
0 17 34 51 68 85
~~~

---

## ٣. الـ magic packet

~~~powershell
$packet = @(0xFF) * 6 + $macBytes * 16
~~~

| الحتة | معناها |
|---|---|
| [[0xFF]] | رقم مكتوب hex. [[0x]] بتقول «اللي بعدي hex»، و FF = 255 |
| [[@( )]] | اعمله array (لستة) |
| [[@(0xFF) * 6]] | ضرب array في رقم بيكرر عناصرها: 6 مرات 255 |
| [[$macBytes * 16]] | الـ 6 بايتات بتوع الـ MAC متكررين 16 مرة = 96 |
| [[+]] | بين لستتين بيلزقهم |

6 + 96 = **102**. جربت:

~~~text الناتج
$packet.Count              →  102
$packet.GetType().Name     →  Object[]
أول 12 بايت (hex)          →  FF FF FF FF FF FF 00 11 22 33 44 55
~~~

النوع [[Object[]]] مش byte array، بس [[.Send()]] تحت بيستنى bytes، و PowerShell بيحوّلها لوحده (اشتغلت في 5.1 و 7).

---

## ٤. الإرسال

~~~powershell
$udp = [System.Net.Sockets.UdpClient]::new()
$udp.EnableBroadcast = $true
$udp.Send($packet, $packet.Count, [System.Net.IPEndPoint]::new([System.Net.IPAddress]::Broadcast, 9))
$udp.Close()
~~~

### [[[System.Net.Sockets.UdpClient]::new()]]

[[::new()]] بيعمل object جديد من الكلاس. و **UDP** طريقة إرسال بتبعت الرسالة وخلاص، من غير اتصال ولا انتظار رد (عكس TCP).

### [[$udp.EnableBroadcast = $true]]

الويندوز بيمنع الإرسال لكل الشبكة إلا لو طلبته صريح. السطر ده بيطلبه.

### [[.Send(البايتات, عددها, لمين)]]

[[.Send]] بياخد ٣ حاجات: الـ packet، وعدد البايتات اللي هتتبعت منها، والعنوان. والعنوان نفسه object بنعمله جوه بعض:

~~~text من جوه لبرة
[System.Net.IPAddress]::Broadcast             →  255.255.255.255  (كل الشبكة المحلية)
[System.Net.IPEndPoint]::new(..., 9)          →  255.255.255.255:9  (العنوان + البورت)
~~~

**البورت** رقم الباب على الجهاز، و 9 المعتاد للـ WoL. و [[.Send]] بيرجّع عدد البايتات اللي خرجت:

~~~text الناتج
102
~~~

**102 مش معناها إن جهاز صحي.** UDP مش بيستنى رد، فنفس الرقم بيطلع والـ MAC وهمي. اتأكد بـ ping بعد دقيقة.

### [[$udp.Close()]]

بيقفل الـ socket ويرجّع البورت المحلي للنظام.

---

## ٥. على الجهاز اللي هيصحى: الكارت جاهز؟

~~~powershell
Get-NetAdapterAdvancedProperty -Name "Ethernet" | Where-Object DisplayName -like "*Wake*" | Select-Object DisplayName, DisplayValue
~~~

[[Get-NetAdapterAdvancedProperty]] هو تاب Advanced في إعدادات الكارت في Device Manager، و [[-like "*Wake*"]] الإعدادات اللي فيها كلمة Wake بس. على اللابتوب ده:

~~~text الناتج
DisplayName                                                 DisplayValue
-----------                                                 ------------
Wake on magic packet when system is in the S0ix power state Disabled
Wake on Magic Packet                                        Enabled
Wake on pattern match                                       Enabled
~~~

المهم [[Wake on Magic Packet]] يبقى [[Enabled]]. وسطر الـ S0ix ([[Disabled]]) معناه إن الكارت مش هيصحّي الجهاز من «Modern Standby» (نوع sleep في اللابتوبات الحديثة). ولو اسم الكارت عندك مختلف، شوفه من [[Get-NetAdapter]].

---

## الخلاصة

| الخطوة | السطر | الناتج |
|---|---|---|
| MAC → bytes | [[-split]] + [[[Convert]::ToByte($_, 16)]] | 6 أرقام |
| الـ packet | [[@(0xFF) * 6 + $macBytes * 16]] | 102 بايت |
| socket | [[[System.Net.Sockets.UdpClient]::new()]] + [[EnableBroadcast]] | جاهز يبعت لكل الشبكة |
| إرسال | [[.Send(..., 255.255.255.255:9)]] | 102 (حتى لو مفيش جهاز) |
| تجهيز الجهاز التاني | [[Get-NetAdapterAdvancedProperty]] | [[Wake on Magic Packet Enabled]] |

ومن غير إعداد الـ BIOS والكارت (في الـ desc) الكود هيبعت صح ومحدش هيصحى.`,
          lines: [
            R`الـ MAC بتاع كارت الشبكة في الجهاز اللي عايز تصحّيه (ده رقم وهمي للمثال). بتجيبه من الجهاز ده وهو شغال بـ [[Get-NetAdapter]] من عمود [[MacAddress]]، لأنه وهو مقفول مش هتعرف تسأله.`,
            R`[[-split '[-:]']] بيقطّع النص عند [[-]] أو [[:]] (الـ regex بيقبل الشكلين اللي الـ MAC بيتكتب بيهم) فيطلع 6 نصوص زي [[11]]. [[ForEach-Object]] بيحوّل كل واحد بـ [[[Convert]::ToByte($_, 16)]]: الـ 16 معناها «اقرا الرقم ده hex»، فـ [[FF]] تبقى 255. والنتيجة array فيها 6 bytes.`,
            R`ده شكل الـ magic packet اللي كارت الشبكة بيستناه: [[@(0xFF) * 6]] بتكرر الـ array 6 مرات (ضرب array في رقم بيكرّرها)، وبعدها الـ 6 bytes بتوع الـ MAC متكررين 16 مرة، فالمجموع 6 + 96 = 102 byte. لو الـ MAC غلط ولو بحرف الكارت هيتجاهلها.`,
            R`بيعمل object من كلاس .NET [[UdpClient]] بـ [[::new()]] (PowerShell 5 وأحدث). ده اللي هيبعت الـ packet؛ Wake-on-LAN بيستخدم UDP لأن الجهاز المقفول مفيش عليه حاجة ترد عشان يبقى فيه اتصال TCP.`,
            R`بيسمح للـ socket ده يبعت broadcast (لكل الأجهزة على الشبكة مرة واحدة)، لأن الجهاز المقفول مالوش عنوان IP شغال تبعتله عليه. على ويندوز الإرسال اشتغل في التجربة حتى من غيره، بس أنظمة تانية زي لينكس بترفض الـ broadcast من غير الإذن ده، فحطه دايمًا.`,
            R`[[Send]] بياخد الـ bytes وعددهم والوجهة: [[[System.Net.IPAddress]::Broadcast]] هو [[255.255.255.255]] (كل الشبكة المحلية)، وبورت 9 هو المتعارف عليه لـ WoL (7 كمان شائع). PowerShell بيحوّل الـ array لـ bytes لوحده، والرقم اللي بيطبعه (102) عدد البايتات اللي اتبعتت، مش تأكيد إن الجهاز صحي؛ UDP مفيهوش رد.`,
            R`بيقفل الـ socket ويرجّع البورت للنظام. لو نسيته في سكربت بيتكرر كتير، الـ sockets المفتوحة بتفضل لحد ما PowerShell يتقفل.`,
            R`السطر ده بيتشغّل على الجهاز اللي هيصحى (وهو شغال) مش على جهازك: [[Get-NetAdapterAdvancedProperty]] بيعرض إعدادات الكارت المتقدمة، و [[-like "*Wake*"]] بيسيب اللي ليها علاقة بالـ Wake زي «Wake on Magic Packet». لو قيمتها [[Disabled]] الـ packet مش هتصحّيه مهما بعت. اسم الكارت [[Ethernet]] ممكن يختلف عندك، شوفه بـ [[Get-NetAdapter]].`
          ],
          sol: R`جربت الكود بالـ MAC الوهمي [[00-11-22-33-44-55]] على 7.6.6 و 5.1: [[.Send()]] رجّع [[102]] في الاتنين، وأول 12 بايت في الـ packet كانوا [[FF FF FF FF FF FF 00 11 22 33 44 55]]. ومفيش حاجة صحيت طبعًا، لأن مفيش جهاز بالـ MAC ده، ومفيش error برضه، لأن UDP مش بيستنى رد.

وعلى لابتوبي السطر الأخير طلع [[Wake on Magic Packet  Enabled]] و [[Wake on pattern match  Enabled]] و [[Wake on magic packet when system is in the S0ix power state  Disabled]] (يعني من Modern Standby مش هيصحى بالـ packet)، والواي فاي برضه [[Wake on Magic Packet Enabled]]. و Fast Startup كان شغال ([[HiberbootEnabled]] بـ 1 في [[HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager\Power]])، فلو عايز تصحّيه بعد Shut down محتاج تقفله.`
        },
        {
          cmd: "New-SmbShare",
          title: "شارك فولدر على الشبكة",
          desc: R`[[New-SmbShare]] بيشارك فولدر على الشبكة، فأي جهاز ويندوز (أو ماك أو لينكس أو موبايل فيه تطبيق ملفات) يفتحه بالعنوان [[\\PC\Shared]]. ويندوز Home يقدر يشارك فولدرات عادي.

[[Get-SmbShare]] بيعرض الشيرات اللي على جهازك. و [[-Name "Shared"]] اسم الشير اللي هيظهر على الشبكة، و [[-Path]] الفولدر الحقيقي، و [[-FullAccess]] مين يقرا ويكتب ويمسح، و [[-ReadAccess]] مين يقرا بس (حسابات على الجهاز ده، بالشكل [[PC\name]]). و [[Enable-NetFirewallRule -Group "@FirewallAPI.dll,-28502"]] بيفتح قواعد «File and Printer Sharing» في الفايروول، والاسم الغريب ده هو اسم الجروب الثابت اللي بيشتغل على ويندوز بأي لغة (الاسم الإنجليزي بيتترجم).

من الجهاز التاني: [[Test-NetConnection PC -Port 445]] بيتأكد إن بورت المشاركة (SMB على 445) واصل. و [[New-SmbMapping -LocalPath S: -RemotePath \\PC\Shared -Persistent $true]] بيعمل drive اسمه S: بيفضل بعد الـ restart. أو بداله [[New-PSDrive -Persist]] بنفس الفكرة، و [[-PSProvider FileSystem]] نوع الـ drive، و [[-Credential (Get-Credential)]] بيسألك على يوزر وباسورد الجهاز اللي عليه الفولدر. و [[Remove-SmbShare -Force]] بيوقف المشاركة من غير سؤال، والفولدر وملفاته بيفضلوا.

الصلاحية الفعلية هي الأضيق من صلاحيات الشير وصلاحيات NTFS على الفولدر (درس Get-Acl / Set-Acl): لو الشير FullAccess والـ NTFS Read، اللي بيوصل Read. وعشان المشاركة تشتغل: الشبكة Private (درس Set-NetConnectionProfile) وقواعد الفايروول مفتوحة. ولو حساب الجهاز اللي عليه الفولدر Microsoft، بتدخل بالإيميل وباسورد الحساب (مش الـ PIN)، ولو الحساب من غير باسورد خالص الأسهل تعمل حساب local للمشاركة (درس Get-LocalUser / New-LocalUser).

الإنشاء والفايروول محتاجين Terminal أدمن. الموديول [[SmbShare]] جاي مع ويندوز وشغال في 5.1 و 7. والمقابل من CMD في درس «net share / net use» في تاب «CMD».`,
          example: R`Get-SmbShare
New-SmbShare -Name "Shared" -Path "D:\Shared" -FullAccess "PC\ali" -ReadAccess "PC\sara"
Enable-NetFirewallRule -Group "@FirewallAPI.dll,-28502"
# من الجهاز التاني:
Test-NetConnection PC -Port 445
New-SmbMapping -LocalPath S: -RemotePath \\PC\Shared -Persistent $true
New-PSDrive -Name S -PSProvider FileSystem -Root \\PC\Shared -Persist -Credential (Get-Credential)
# لما تخلص، على الجهاز اللي عليه الفولدر:
Remove-SmbShare -Name "Shared" -Force`,
          try: R`اعرض الشيرات اللي على جهازك دلوقتي (حتى لو عمرك ما شاركت حاجة)، واعرف قواعد File and Printer Sharing في الفايروول شغالة ولا لأ.`,
          practice: [
            { lvl: 'سريع', t: R`[[Get-SmbShare]] من نافذة عادية.`, done: R`الشيرات المخفية [[ADMIN$]] و [[C$]] و [[IPC$]] (وأي درايف تاني بـ [[$]] بعده)، وأي فولدر انت شاركته قبل كده. الـ [[$]] في آخر الاسم معناها مخفية من Network في Explorer.`, sol: R`~~~powershell
Get-SmbShare
~~~

~~~text الناتج (7.7 و 5.1، نافذة عادية)
Name   ScopeName Path       Description
----   --------- ----       -----------
ADMIN$ *         C:\WINDOWS Remote Admin
C$     *         C:\        Default share
D$     *         D:\        Default share
E$     *         E:\        Default share
IPC$   *                    Remote IPC
~~~

(التجربة طلّعت Name و Path و Description بس بـ [[Select-Object]]؛ [[ScopeName]] مكتوب هنا من الشكل الافتراضي.)

**قراءة الناتج:** كله شيرات مخفية بـ [[$]]: [[ADMIN$]] لفولدر ويندوز، و [[C$]] و [[D$]] و [[E$]] لكل درايف، و [[IPC$]] للتواصل بين البرامج (ملوش مسار). مفيش أي فولدر أنا شاركته. الشيرات دي ويندوز بيعملها لوحده للأدمنز من أجهزة تانية.

**ليه شغال من غير أدمن:** القراية مسموحة. الإنشاء والمسح لأ (الـ drill الجاية).

**الغلطة الشائعة:** تفتكر إن [[C$]] معناه إن الدرايف متشارك لأي حد. محدش يدخله غير بحساب أدمن على جهازك، ولو حسابك Microsoft بدون باسورد محلي غالبًا مش هيعرف يدخل من الشبكة أصلًا.` },
            { lvl: 'تطبيق', t: R`اعمل فولدر [[share-lab]] في TEMP، وجرّب [[New-SmbShare -Name Lab -Path $env:TEMP\share-lab -ReadAccess Everyone -WhatIf]] من نافذة عادية، وبعدين من Terminal أدمن.`, done: R`من النافذة العادية بيطلع [[Access is denied.]] حتى مع [[-WhatIf]] (الأمر بيكلّم خدمة SMB الأول قبل ما يقرر، اتجرب على 7.7 و 5.1)، ومن الأدمن بيطبع سطر What if، و [[Get-SmbShare -Name Lab]] بعدها بيطلع error إنه مش لاقيه.`, sol: R`~~~powershell
New-Item -ItemType Directory "$env:TEMP\share-lab" -Force | Out-Null
New-SmbShare -Name Lab -Path $env:TEMP\share-lab -ReadAccess Everyone -WhatIf
Get-SmbShare -Name Lab
~~~

~~~text الناتج (7.7 و 5.1، نافذة عادية)
New-SmbShare: Access is denied.
Get-SmbShare: No MSFT_SMBShare objects found with property 'Name' equal to 'Lab'.  Verify the value of the property and retry.
~~~

(الـ [[FullyQualifiedErrorId]] للأول كان [[Windows System Error 5,New-SmbShare]]: الـ 5 هو كود ويندوز لـ Access denied.)

**ليه Access denied مع [[-WhatIf]]:** [[New-SmbShare]] cmdlet بيكلّم خدمة SMB (عن طريق CIM) عشان يتأكد من الحاجات قبل ما يقرر، والخدمة بترفض أي طلب إنشاء من نافذة مش أدمن. فـ [[-WhatIf]] مش ضمان إن الأمر هيعدّي لحد سطر What if.

**جانب الأدمن من التوثيق:** من Terminal أدمن بيطبع [[What if: ...]] ومبيعملش شير، و [[Get-SmbShare -Name Lab]] بعدها نفس الـ error بتاع «No MSFT_SMBShare objects found». الكورس مبيشغّلش كأدمن.

**الغلطة الشائعة:** [[-FullAccess Everyone]] «عشان يشتغل وخلاص»: أي حد على نفس الواي فاي (حتى ضيف) يقدر يمسح ملفاتك. [[-ReadAccess]] لحساب معيّن.` },
            { lvl: 'تحدي', t: R`(محتاج جهازين) شارك فولدر تجربة للقراية بس، ومن الجهاز التاني [[Test-NetConnection PC -Port 445]]، وبعدين [[New-PSDrive -Name S -PSProvider FileSystem -Root \\PC\Lab]]، وجرّب تقرا ملف وتكتب ملف. وفي الآخر [[Remove-SmbShare -Name Lab -Force]].`, done: R`[[TcpTestSucceeded : True]]، والقراية شغالة، والكتابة بتطلع access denied لأن الشير قراية بس، وبعد [[Remove-SmbShare]] الأمر [[Get-SmbShare]] رجع زي ما كان أول مرة.`, sol: R`**ده كله من التوثيق:** محتاج جهازين وشير حقيقي، والكورس مبيعملش شيرات على جهاز التجربة. الخطوات والناتج المتوقع:

~~~powershell
# على الجهاز اللي فيه الفولدر (Terminal أدمن):
New-Item -ItemType Directory C:\LabShare -Force | Out-Null
Set-Content C:\LabShare\read-me.txt 'hello from the share'
New-SmbShare -Name Lab -Path C:\LabShare -ReadAccess "$env:COMPUTERNAME\student"

# من الجهاز التاني:
Test-NetConnection PC -Port 445
New-PSDrive -Name S -PSProvider FileSystem -Root \\PC\Lab
Get-Content S:\read-me.txt
Set-Content S:\new.txt 'try to write'
Remove-PSDrive S

# على الجهاز الأول في الآخر:
Remove-SmbShare -Name Lab -Force
Get-SmbShare
~~~

~~~text الناتج المتوقع
TcpTestSucceeded : True
hello from the share
Set-Content: Access to the path '\\PC\Lab\new.txt' is denied.
~~~

و [[Get-SmbShare]] في الآخر بيرجع زي drill [[Get-SmbShare]] الأولى بالظبط (الشيرات بـ [[$]] بس).

**اللي اتجرّب فعلًا:** [[Test-NetConnection]] على بورت 445 لجهازي ([[127.0.0.1]]) اتجرّب في مشروع «لوحة الشبكة»، وجهازي طلع 445 مفتوح (Windows بيفتحه للشيرات المخفية).

**ليه الكتابة اترفضت:** فيه طبقتين صلاحيات: صلاحيات الشير ([[-ReadAccess]] هنا)، وصلاحيات NTFS على الفولدر. الأقل فيهم هو اللي بيكسب. الشير قراية بس، فالكتابة مرفوضة حتى لو NTFS بيسمح.

**[[New-PSDrive]] مقابل [[net use]]:** [[New-PSDrive]] من غير [[-Persist]] بيعمل درايف جوه جلسة PowerShell دي بس (Explorer مش هيشوفه). مع [[-Persist]] بيبقى درايف عادي زي [[net use]].

**الغلطة الشائعة:** تنسى [[Remove-SmbShare]] بعد التجربة: الشير بيفضل شغال بعد الـ restart.` },
          ],
          flag: "danger",
          deep: {
            why: R`تنقل ملفات كبيرة بين جهازين في البيت من غير فلاشة ولا رفع على النت، أو فولدر مشترك للعيلة (صور، أفلام)، أو جهاز قديم بقى «سيرفر ملفات»، أو تسيب فولدر للبرامج على جهاز تاني يقرا منه.`,
            how: R`SMB هو البروتوكول اللي ويندوز بيشارك بيه الملفات والطابعات، على بورت 445. ويندوز بيعمل لوحده شيرات مخفية للإدارة: [[C$]] و [[D$]] (الديسكات كلها) و [[ADMIN$]] (فولدر ويندوز) و [[IPC$]]، والـ [[$]] في الآخر بتخفيها من القايمة، ومحدش يقدر يفتحها غير بحساب أدمن على الجهاز.

النسخة القديمة SMB1 فيها ثغرات اتستغلت في هجمات كبيرة، وهي مقفولة في ويندوز الحديث ([[Get-SmbServerConfiguration]] بيوريك [[EnableSMB1Protocol False]])، ومتفعّلهاش عشان جهاز قديم.

[[New-SmbMapping]] بيعمل الـ drive للجلسة اللي انت فيها. ولو عملته من Terminal أدمن، Explorer العادي مش هيشوفه، لأن ويندوز بيفصل الـ drives بين الجلسة الأدمن والعادية. فاعمل الـ mapping من Terminal عادي. وعلى ويندوز client الشير بيقبل عدد محدود من الاتصالات في نفس الوقت (حوالي 20)، كفاية للبيت.`,
            when: R`نقل ملفات بين أجهزة البيت، أو فولدر مشترك، أو backup من جهاز على جهاز تاني (robocopy في تاب CMD شغال على [[\\PC\Shared]] عادي).`,
            mistakes: R`تشارك الفولدر بـ [[Everyone]] و FullAccess. أو تشارك فولدر كبير زي C:\Users كله. أو تنسى إن الشبكة Public فمحدش يشوف حاجة. أو تعمل الـ mapping من Terminal أدمن وتدوّر عليه في Explorer. أو تفعّل SMB1 عشان جهاز قديم. أو تفتكر إن مسح الشير بيمسح الفولدر (مش بيمسحه).`
          },
          teach: R`## الفكرة: ٣ خطوات على جهاز، وخطوتين على التاني

على الجهاز اللي عليه الفولدر: تشارك الفولدر، وتفتح الفايروول. وعلى الجهاز التاني: تتأكد إن البورت واصل، وتعمل للشير حرف drive. المثال فيه سطرين بيغيّروا في الجهاز ([[New-SmbShare]] و [[Enable-NetFirewallRule]])، ودول مشغّلتهمش؛ اللي اتجرّب هو العرض والفحص، على PowerShell 7.6 من غير أدمن.

---

## ١. اللي متشارك دلوقتي: [[Get-SmbShare]]

**SMB** هو البروتوكول اللي ويندوز بيشارك بيه الملفات (Server Message Block). و [[Get-SmbShare]] بيعرض الشيرات اللي جهازك بيقدمها:

~~~text الناتج (من غير ما أشارك حاجة)
Name   Path       Description
----   ----       -----------
ADMIN$ C:\WINDOWS Remote Admin
C$     C:\        Default share
D$     D:\        Default share
E$     E:\        Default share
IPC$              Remote IPC
~~~

دي شيرات إدارة ويندوز بيعملها لوحده. الـ [[$]] في آخر الاسم معناها «مخفي» (مش بيظهر لما حد يتصفح جهازك)، ومحدش يفتحها غير بحساب أدمن على الجهاز.

---

## ٢. شارك الفولدر

~~~powershell
New-SmbShare -Name "Shared" -Path "D:\Shared" -FullAccess "PC\ali" -ReadAccess "PC\sara"
~~~

| الحتة | معناها |
|---|---|
| [[-Name "Shared"]] | الاسم اللي هيظهر على الشبكة: [[\\PC\Shared]] |
| [[-Path "D:\Shared"]] | الفولدر الحقيقي على الديسك، لازم يبقى موجود |
| [[-FullAccess "PC\ali"]] | ali يقرا ويكتب ويمسح |
| [[-ReadAccess "PC\sara"]] | sara تقرا بس |

و [[PC\ali]] معناها «اليوزر ali **على الجهاز** اللي اسمه PC». يعني اللي هيدخل من الجهاز التاني لازم يكتب يوزر وباسورد موجودين على الجهاز ده. والأمر محتاج Terminal أدمن. حسب التوثيق بيطبع الشير الجديد بالاسم والمسار.

---

## ٣. افتح الفايروول

~~~powershell
Enable-NetFirewallRule -Group "@FirewallAPI.dll,-28502"
~~~

الفايروول بيقفل SMB افتراضيًا. القواعد اللي بتفتحه متجمعة في جروب اسمه «File and Printer Sharing»، بس الاسم ده بيتترجم لو ويندوز بلغة تانية. [[@FirewallAPI.dll,-28502]] هو «رقم» الاسم ده جوه ملف ويندوز، وثابت في كل اللغات. جربت أقراه:

~~~powershell
Get-NetFirewallRule -Group "@FirewallAPI.dll,-28502" | Group-Object Enabled | Select-Object Name, Count
(Get-NetFirewallRule -Group "@FirewallAPI.dll,-28502" | Select-Object -First 1).DisplayGroup
~~~

~~~text الناتج
Name  Count
----  -----
False    32

File and Printer Sharing
~~~

يعني 32 قاعدة كلها مقفولة ([[False]])، و [[DisplayGroup]] أكّد إن الرقم ده هو «File and Printer Sharing». [[Group-Object Enabled]] بيجمّع القواعد حسب قيمة [[Enabled]] ويعدّ كل مجموعة. و [[Enable-NetFirewallRule]] (أدمن) بيقلبهم [[True]].

> وعشان الجهاز يبان أصلًا لازم الشبكة Private. على الجهاز ده [[Get-NetConnectionProfile]] طلّع [[NetworkCategory Public]]، يعني حتى بعد المشاركة محدش هيوصل لحد ما تغيّرها (درس Set-NetConnectionProfile).

---

## ٤. من الجهاز التاني: البورت واصل؟

~~~powershell
Test-NetConnection PC -Port 445
~~~

SMB بيشتغل على **بورت 445**. [[Test-NetConnection]] بيحاول يفتح اتصال TCP بالجهاز على البورت ده. جربته على جهازي نفسه ([[localhost]]) لأنه بيقدّم الشيرات الإدارية:

~~~text الناتج
ComputerName     : localhost
RemotePort       : 445
TcpTestSucceeded : True
~~~

[[TcpTestSucceeded : True]] يعني البورت مفتوح وواصل. ولو [[False]] من جهاز تاني، غالبًا الفايروول أو الشبكة Public.

---

## ٥. حرف drive للشير

~~~powershell
New-SmbMapping -LocalPath S: -RemotePath \\PC\Shared -Persistent $true
~~~

- [[\\PC\Shared]] عنوان الشير: [[\\]] في الأول معناها «جهاز على الشبكة»، وبعدها اسم الجهاز، وبعدها اسم الشير.
- [[-LocalPath S:]] الحرف اللي هيظهر في This PC.
- [[-Persistent $true]] يفضل بعد الـ restart.

أو بنفس الفكرة:

~~~powershell
New-PSDrive -Name S -PSProvider FileSystem -Root \\PC\Shared -Persist -Credential (Get-Credential)
~~~

| الحتة | معناها |
|---|---|
| [[-Name S]] | اسم الـ drive من غير [[:]] |
| [[-PSProvider FileSystem]] | نوعه ملفات (مش registry مثلًا) |
| [[-Root]] | بيشاور على فين |
| [[-Persist]] | drive حقيقي يظهر في Explorer ويفضل |
| [[-Credential (Get-Credential)]] | الأقواس بتشغّل [[Get-Credential]] الأول، فيظهر مربع يسألك يوزر وباسورد الجهاز التاني |

---

## ٦. لما تخلص

~~~powershell
Remove-SmbShare -Name "Shared" -Force
~~~

بيوقف المشاركة بس، و [[-Force]] من غير سؤال. الفولدر وملفاته بيفضلوا مكانهم.

---

## الخلاصة

| فين | الأمر | محتاج أدمن؟ |
|---|---|---|
| جهاز الفولدر | [[Get-SmbShare]] | لأ |
| جهاز الفولدر | [[New-SmbShare]] | أيوه |
| جهاز الفولدر | [[Enable-NetFirewallRule -Group "@FirewallAPI.dll,-28502"]] | أيوه |
| الجهاز التاني | [[Test-NetConnection PC -Port 445]] | لأ |
| الجهاز التاني | [[New-SmbMapping]] أو [[New-PSDrive -Persist]] | لأ (واعمله من Terminal عادي) |
| جهاز الفولدر | [[Remove-SmbShare -Force]] | أيوه |

والصلاحية اللي بتوصل فعلًا هي الأضيق من صلاحية الشير وصلاحية NTFS على الفولدر.`,
          lines: [
            R`بيعرض الشيرات (الفولدرات المتشاركة على الشبكة) اللي على جهازك: الاسم والمسار. هتلاقي شيرات مخفية آخرها [[$]] زي [[C$]] و [[ADMIN$]] بيعملها ويندوز للإدارة، متمسحهاش.`,
            R`بيشارك الفولدر على الشبكة (محتاج ترمنال أدمن): [[-Name]] الاسم اللي الناس هتكتبه بعد [[\PC\]]، و [[-Path]] الفولدر الحقيقي ولازم يكون موجود. [[-FullAccess]] بيدّي ali قراية وكتابة ومسح، و [[-ReadAccess]] بيدّي sara قراية بس، والأسامي بالشكل [[جهاز\يوزر]]. دي صلاحيات الشير، وفوقها صلاحيات NTFS على الفولدر، والأضيق فيهم هو اللي بيكسب.`,
            R`بيفعّل قواعد الفايروول بتاعة «File and Printer Sharing» (أدمن). [[-Group]] بالاسم الغريب ده هو الاسم الداخلي للمجموعة، وفايدته إنه نفسه على ويندوز بأي لغة، بينما الاسم المكتوب بيتترجم ويختلف. من غيره الجهاز التاني هيلاقي البورت مقفول حتى لو الشير معمول.`,
            R`السطر ده بيتشغّل من الجهاز التاني: [[Test-NetConnection]] بيحاول يفتح اتصال TCP بالبورت 445 (بروتوكول SMB). لو [[TcpTestSucceeded]] طلع [[True]] الطريق مفتوح، ولو [[False]] المشكلة في الشبكة أو الفايروول مش في الصلاحيات.`,
            R`بيربط الشير بحرف drive ([[S:]]) فيظهر في File Explorer وأي برنامج يفتحه كأنه ديسك عادي. [[-Persistent $true]] بيخلي الربط يرجع لوحده بعد الـ restart بدل ما يختفي.`,
            R`طريقة تانية بـ cmdlet أساسي بدل [[New-SmbMapping]]. [[-Persist]] بيعمله network drive حقيقي يظهر في Explorer (من غيره الـ drive يبقى جوه جلسة PowerShell دي بس)، والاسم لازم يبقى حرف. [[(Get-Credential)]] بيسألك على يوزر وباسورد الجهاز التاني لو يوزرك مش موجود هناك.`,
            R`بيوقف مشاركة الفولدر، و [[-Force]] بيعدّي سؤال التأكيد. الفولدر وملفاته بيفضلوا زي ما هم على الديسك؛ اللي بيتشال الوصول من الشبكة بس.`
          ],
          sol: R`جربت العرض بس. [[Get-SmbShare]] طلع 5 شيرات من غير ما أشارك أي حاجة: [[ADMIN$  C:\WINDOWS  Remote Admin]] و [[C$]] و [[D$]] و [[E$]] بوصف [[Default share]] و [[IPC$  Remote IPC]]، ودول شيرات الإدارة المخفية. و قواعد الفايروول: [[Get-NetFirewallRule -Group "@FirewallAPI.dll,-28502"]] طلع 32 rule، كلهم [[Enabled False]]، يعني لو شاركت فولدر دلوقتي محدش هيوصله لحد ما تفتحهم. و [[Get-SmbServerConfiguration]] طلع [[EnableSMB1Protocol False]] و [[EnableSMB2Protocol True]].

(مشاركتش فولدر ولا فتحت الفايروول وأنا بكتب الدرس.) بعد [[New-SmbShare]] من Terminal أدمن، التوثيق بيقول إنه بيطبع الشير الجديد بـ Name و ScopeName و Path و Description، و [[Get-SmbShareAccess -Name "Shared"]] بيوريك مين ليه Full ومين Read.`,
          solCode: R`Get-SmbShare
Get-NetFirewallRule -Group "@FirewallAPI.dll,-28502" | Group-Object Enabled | Select-Object Name, Count`
        },
        {
          cmd: "Enter-PSSession / Invoke-Command",
          title: "شغّل أوامر على جهاز تاني (PowerShell remoting)",
          desc: R`PowerShell remoting بيخليك تفتح PowerShell على جهاز تاني على الشبكة كأنك قاعد قدامه ([[Enter-PSSession]])، أو تبعت أوامر لكذا جهاز مرة واحدة وترجعلك النتايج ([[Invoke-Command]]). في ويندوز ده بيمشي على خدمة WinRM (بورت 5985)، وفي PowerShell 7 كمان على SSH.

على الجهاز اللي هيستقبل، مرة واحدة من Terminal أدمن: [[Enable-PSRemoting -Force]] بيشغّل خدمة WinRM ويخليها تقوم مع ويندوز، ويعمل listener، ويفتح الفايروول للشبكات الـ Private، و [[-Force]] من غير أسئلة. ولو الشبكة Public بيرفض (درس Set-NetConnectionProfile). لو شغّلته من pwsh بيعمل endpoint اسمه [[PowerShell.7]]، ومن 5.1 بيفعّل [[Microsoft.PowerShell]] الافتراضي اللي بيشتغل بـ 5.1. والاتصال من غير ما تحدد بيروح للافتراضي، فلو فعّلت من pwsh بس، زوّد [[-ConfigurationName PowerShell.7]] على Enter-PSSession و Invoke-Command (أو شغّل Enable-PSRemoting من 5.1 كمان).

أجهزة البيت مش في domain، فلازم الجهاز اللي بيبعت يثق في الجهاز التاني بالاسم أو العنوان: [[Set-Item WSMan:\localhost\Client\TrustedHosts -Value "192.168.1.20" -Concatenate -Force]] (Terminal أدمن، على الجهاز اللي بيبعت)، و [[-Concatenate]] بيزوّد على اللستة بدل ما يمسحها، و [[-Force]] من غير سؤال. تحذير: [[-Value *]] (أي جهاز) اللي في شروحات كتير معناه إن جهازك هيبعت اليوزر والباسورد لأي جهاز بيدّعي إنه العنوان ده، فحط عناوين بعينها.

[[$cred = Get-Credential]] بيسألك على يوزر وباسورد أدمن على الجهاز التاني (زي [[PC2\admin]])، و [[Enter-PSSession -ComputerName 192.168.1.20 -Credential $cred]] بيقلب الـ prompt لـ [[[192.168.1.20]: PS C:\Users\admin\Documents>]] وأي أمر بيتنفذ هناك، و [[Exit-PSSession]] يرجعك. و [[Invoke-Command -ComputerName ... -ScriptBlock { ... }]] بيشغّل البلوك على كل الأجهزة مع بعض، والنتايج فيها عمود [[PSComputerName]] بيقولك جت منين.

PowerShell 7 كمان بيعمل remoting على SSH: [[Enter-PSSession -HostName 192.168.1.20 -UserName admin]] من غير WinRM ولا TrustedHosts، ومع لينكس والماك كمان، بس محتاج OpenSSH Server على الجهاز التاني (الدرس الجاي). وويندوز Home بيستقبل remoting عادي، لأن خدمة WinRM موجودة فيه (عندي موجودة وحالتها Stopped و Manual).`,
          example: R`# على الجهاز اللي هيستقبل (Terminal أدمن):
Enable-PSRemoting -Force
# على جهازك (Terminal أدمن):
Set-Item WSMan:\localhost\Client\TrustedHosts -Value "192.168.1.20" -Concatenate -Force
$cred = Get-Credential
Enter-PSSession -ComputerName 192.168.1.20 -Credential $cred
Exit-PSSession
Invoke-Command -ComputerName 192.168.1.20, 192.168.1.21 -Credential $cred -ScriptBlock { Get-CimInstance Win32_OperatingSystem | Select-Object Caption, LastBootUpTime }
Enter-PSSession -HostName 192.168.1.20 -UserName admin`,
          try: R`على جهازك من غير ما تغيّر حاجة: اعرف خدمة WinRM شغالة ولا لأ ([[Get-Service WinRM]])، وقواعد WINRM في الفايروول ([[Get-NetFirewallRule -Name "WINRM*"]])، وجرب [[Invoke-Command -ComputerName localhost -ScriptBlock { hostname }]] وشوف الـ error.`,
          practice: [
            { lvl: 'سريع', t: R`[[Test-WSMan localhost]] على جهازك.`, done: R`لو WinRM مش شغالة (الافتراضي على ويندوز 10 و 11) بيطلع error فيه [[The client cannot connect to the destination specified in the request]]، ولو شغالة بيطلع جدول فيه [[ProductVersion]].`, sol: R`~~~powershell
Test-WSMan localhost
~~~

~~~text الناتج (7.7 و 5.1؛ خدمة WinRM واقفة، وده الافتراضي)
Test-WSMan: <f:WSManFault xmlns:f="http://schemas.microsoft.com/wbem/wsman/1/wsmanfault" Code="2150858770" Machine="LAB-PC"><f:Message>The client cannot connect to the destination specified in the request. Verify that the service on the destination is running and is accepting requests. Consult the logs and documentation for the WS-Management service running on the destination, most commonly IIS or WinRM. If the destination is the WinRM service, run the following command on the destination to analyze and configure the WinRM service: "winrm quickconfig". </f:Message></f:WSManFault>
~~~

**قراءة الناتج:** الرسالة جاية كـ XML من WS-Management، والمهم فيها الجملة الأولى: محدش بيسمع على بورت WinRM. [[(Get-Service WinRM).Status]] على جهاز التجربة [[Stopped]]: ويندوز 10 و 11 بيجوا بـ remoting مقفول.

**لو شغالة (من التوثيق):** بيطلع جدول فيه [[wsmid]] و [[ProtocolVersion]] و [[ProductVendor]] و [[ProductVersion]] زي [[OS: 0.0.0 SP: 0.0 Stack: 3.0]].

**تشغيلها:** [[Enable-PSRemoting]] من Terminal أدمن: بيشغّل الخدمة ويخليها تبدأ مع الجهاز ويفتح الفايروول. ده تغيير على الجهاز فمتعملش هنا.

**الغلطة الشائعة:** [[Enable-PSRemoting -SkipNetworkProfileCheck]] على شبكة Public (كافيه، مطار) عشان يعدّي الـ error: بيفتح WinRM للشبكة دي كمان.` },
            { lvl: 'تطبيق', t: R`[[Invoke-Command -ScriptBlock { param($n) "hi $n from $env:COMPUTERNAME" } -ArgumentList Sara]] من غير [[-ComputerName]].`, done: R`بيطبع [[hi Sara from]] واسم جهازك، من غير WinRM خالص (من غير -ComputerName بيشتغل محلي). ونفس الـ scriptblock ده بالظبط هو اللي بيتبعت لجهاز تاني لما تزوّد [[-ComputerName]]، و [[$env:COMPUTERNAME]] ساعتها هيطلع اسم الجهاز التاني.`, sol: R`~~~powershell
Invoke-Command -ScriptBlock { param($n) "hi $n from $env:COMPUTERNAME" } -ArgumentList Sara
~~~

~~~text الناتج (7.7 و 5.1)
hi Sara from LAB-PC
~~~

**ليه شغال والـ WinRM واقفة:** من غير [[-ComputerName]] أو [[-Session]]، [[Invoke-Command]] بيشغّل الـ scriptblock في نفس الجلسة، زي [[& { }]]. مفيش شبكة ولا WinRM خالص.

**[[-ArgumentList]] و [[param($n)]]:** القيم بتتحط في الـ params بالترتيب. ده نفس اللي بيحصل لما الـ scriptblock يتبعت لجهاز تاني: متغيرات جهازك مش هتكون هناك، فلازم تبعتها كـ arguments أو بـ [[$using:]].

**مع [[-ComputerName]] (من التوثيق):** نفس السطر بيطبع اسم الجهاز التاني، لأن [[$env:COMPUTERNAME]] بيتحسب هناك. وكل ناتج راجع بيبقى عليه [[PSComputerName]].

**الغلطة الشائعة:** تكتب [["hi $name"]] جوه الـ scriptblock وتفتكر إن [[$name]] اللي عندك هيوصل. محلي هيشتغل (نفس الجلسة)، وعن بعد هيطلع فاضي. عوّد نفسك على [[-ArgumentList]] أو [[$using:name]] من الأول.` },
            { lvl: 'تحدي', t: R`[[Invoke-Command -ComputerName NOPE-PC -ScriptBlock { hostname } -ErrorAction SilentlyContinue -ErrorVariable failed]]، واطبع [[$failed.Count]] و [[$failed[0].TargetObject]] و [[$failed[0].FullyQualifiedErrorId]]. وبعدين اكتب منها تقرير «مين ماردّش» لو بعت لأكتر من اسم.`, done: R`[[1]] و [[NOPE-PC]]، والـ ID على جهاز مش في domain طلع [[ServerNotTrusted,PSSessionStateBroken]]: الاسم مش في TrustedHosts فالأمر رفض قبل ما يدوّر عليه أصلًا (اتجرب على 7.7 و 5.1). ولما تبعت لكذا اسم، اللي نجحوا ناتجهم فيه [[PSComputerName]] والفاشلين في [[$failed]] من غير ما حد يوقّف التاني.`, sol: R`~~~powershell
Invoke-Command -ComputerName NOPE-PC -ScriptBlock { hostname } -ErrorAction SilentlyContinue -ErrorVariable failed
$failed.Count
$failed[0].TargetObject
$failed[0].FullyQualifiedErrorId

$names = 'NOPE-PC', 'LAB-PC2', 'ALSO-NOPE'
$res = Invoke-Command -ComputerName $names -ScriptBlock { hostname } -ErrorAction SilentlyContinue -ErrorVariable failed2
'ok: ' + @($res).Count
foreach ($e in $failed2) { '{0,-10} {1}' -f $e.TargetObject, ($e.FullyQualifiedErrorId -split ',')[0] }
~~~

~~~text الناتج (7.7 و 5.1)
1
NOPE-PC
ServerNotTrusted,PSSessionStateBroken
ok: 0
NOPE-PC    ServerNotTrusted
LAB-PC2    ServerNotTrusted
ALSO-NOPE  ServerNotTrusted
~~~

**قراءة الناتج:** الفشل جه في أقل من ثانية (0.1 في 7.7): [[ServerNotTrusted]] يعني الجهاز مش في domain، والاسم مش في [[TrustedHosts]]، فالـ client رفض يبعت بيانات دخول لجهاز ميعرفوش، قبل ما يدوّر على الاسم أصلًا. عشان كده حتى الاسم المش موجود طلّع نفس الـ ID.

**[[-ErrorVariable failed]] من غير [[$]]:** بتكتب اسم المتغير بس. ([[-ErrorVariable $failed]] بـ [[$]] مبيجمعش حاجة، شفناها في وحدة سكربتات زي المحترفين.) و [[-ErrorAction SilentlyContinue]] بيخبّي الأحمر، والأخطاء بتتجمع في المتغير.

**[[TargetObject]]:** اسم الجهاز اللي فشل، وده اللي بيعمل التقرير. و [[-split ',']] بياخد أول جزء من الـ ID عشان السطر يبقى قصير.

**مع أجهزة شغالة (من التوثيق):** الناتج الناجح كل سطر عليه [[PSComputerName]]، والفاشلين في [[$failed2]]، و [[Invoke-Command]] بيبعت للكل بالتوازي (32 جهاز مرة واحدة افتراضيًا، [[-ThrottleLimit]]).

**الغلطة الشائعة:** تحط [[TrustedHosts]] = [[*]] عشان الـ error يختفي: كده جهازك هيبعت بيانات دخولك لأي جهاز بيدّعي إنه اللي انت عايزه. حط أسامي أجهزتك بالظبط (من Terminal أدمن: [[Set-Item WSMan:\localhost\Client\TrustedHosts -Value 'PC1,PC2']]، من التوثيق).` },
          ],
          flag: "danger",
          deep: {
            why: R`عندك جهازين أو تلاتة في البيت أو مكتب صغير، وعايز تعرف مساحة الديسك أو تسطّب تحديث أو تقرا لوج على كلهم من مكانك. Remote Desktop بياخد الشاشة كلها ومش موجود في Home، والـ remoting سطر واحد ونتيجته objects تقدر ترتبها وتصدّرها.`,
            how: R`[[Invoke-Command]] بيبعت البلوك للجهاز التاني، هو بيشغّله ويرجّع النتايج مترجمة (deserialized): نفس الخصائص بس من غير methods، عشان كده [[Get-Process]] اللي راجع من بعيد مينفعش تعمله [[.Kill()]].

الجلسة بتشتغل بحساب الـ credential اللي بعته وصلاحياته على الجهاز التاني، ومن غير UAC prompt. والـ endpoints الافتراضية بتسمح بس لـ Administrators و Remote Management Users على الجهاز التاني.

على جهاز مش في domain، [[Enable-PSRemoting]] بيظبط كمان إعداد اسمه LocalAccountTokenFilterPolicy، اللي بيخلي حسابات الأدمن الـ local تاخد صلاحيات كاملة من الشبكة. ده لازم للـ remoting، بس معناه إن أي حد معاه باسورد أدمن local يقدر يدخل من بعيد بصلاحيات كاملة، فالحساب ده لازم باسورد قوي (درس «RandomNumberGenerator (password)»).

WinRM على 5985 بيستخدم HTTP، بس محتوى الجلسة متشفّر بمفتاح بيتعمل بين الجهازين (NTLM أو Kerberos). و [[Disable-PSRemoting]] بيقفل الـ endpoints، و [[Stop-Service WinRM]] و [[Set-Service WinRM -StartupType Manual]] بيرجّعوا الخدمة زي ما كانت.`,
            when: R`إدارة كذا جهاز ويندوز من مكان واحد، أو سكربت بيجمع معلومات من أجهزة المكتب، أو تشغّل أمر على سيرفر ويندوز. ولو فيه لينكس أو ماك في الحسبة، أو مش عايز WinRM، استخدم SSH.`,
            mistakes: R`تحط [[TrustedHosts *]] وتنسى. أو تنسى إن الشبكة Public فـ Enable-PSRemoting يرفض. أو تستخدم حساب Microsoft من غير باسورد أو بالـ PIN (الأسهل حساب local أدمن بباسورد قوي على الجهاز التاني). أو تستنى [[Enter-PSSession]] يشغّل برامج بواجهة (مش بيعرض شاشات). أو تكتب [[TrustedHosts]] بالاسم وتتصل بالـ IP (لازم نفس الشكل). أو تفعّل remoting على أجهزة مش محتاجاه.`
          },
          teach: R`## الفكرة: PowerShell على جهاز تاني

فيه طرفين: جهاز **بيستقبل** (لازم تفعّل عليه الـ remoting مرة واحدة)، وجهاز **بيبعت** (جهازك). بعد كده يا إما تفتح جلسة وتقعد فيها ([[Enter-PSSession]])، يا إما تبعت بلوك أوامر وترجعلك النتيجة ([[Invoke-Command]]). مفعّلتش remoting على الجهاز ده؛ اللي اتجرّب هو الفحص على PowerShell 7.6 من غير أدمن، والباقي من توثيق Microsoft.

---

## ١. على الجهاز اللي هيستقبل

~~~powershell
Enable-PSRemoting -Force
~~~

السطر ده بيعمل كذا حاجة مرة واحدة:

1. يشغّل خدمة **WinRM** (Windows Remote Management) ويخليها تقوم مع ويندوز. دي اللي بتسمع على **بورت 5985**.
2. يعمل **endpoint**: «باب» بيدخل منه الـ PowerShell البعيد.
3. يفتح قواعد WinRM في الفايروول للشبكات الـ Private.

و [[-Force]] من غير ما يسألك على كل خطوة. ده حال الخدمة والفايروول على جهازي **قبل** التفعيل:

~~~powershell
Get-Service WinRM | Select-Object Name, Status, StartType
Get-NetFirewallRule -Name "WINRM*" | Select-Object Name, Enabled, Profile
~~~

~~~text الناتج
Name   Status StartType
----   ------ ---------
WinRM Stopped    Manual

Name                             Enabled         Profile
----                             -------         -------
WINRM-HTTP-In-TCP                  False          Public
WINRM-HTTP-Compat-In-TCP           False Private, Public
WINRM-HTTP-In-TCP-NoScope          False Domain, Private
WINRM-HTTP-Compat-In-TCP-NoScope   False          Domain
~~~

[[Stopped]] و [[Manual]] يعني الخدمة واقفة ومش بتقوم لوحدها، والقواعد كلها [[False]]. و [["WINRM*"]] النجمة معناها «أي اسم بيبدأ بـ WINRM».

---

## ٢. على جهازك: ثق في الجهاز التاني

~~~powershell
Set-Item WSMan:\localhost\Client\TrustedHosts -Value "192.168.1.20" -Concatenate -Force
~~~

في شركة فيها **domain** الأجهزة بتعرف بعض. في البيت لأ، فلازم تقول لجهازك «الجهاز ده موثوق، ابعتله الباسورد».

- [[WSMan:\]] درايف PowerShell فيه إعدادات WinRM (زي ما [[HKCU:\]] فيه الـ registry). و [[localhost\Client\TrustedHosts]] إعداد اللستة الموثوقة على جهازك.
- [[Set-Item ... -Value]] بيكتب قيمة.
- [[-Concatenate]] زوّد العنوان على اللستة بدل ما تمسح اللي فيها.
- [[-Force]] من غير سؤال.

والدرايف ده مش موجود والخدمة واقفة. جربت أقراه:

~~~text الناتج
Cannot find path 'WSMan:\localhost\Client\TrustedHosts' because it does not exist.
~~~

---

## ٣. اليوزر والباسورد

~~~powershell
$cred = Get-Credential
~~~

[[Get-Credential]] بيفتح مربع يسألك يوزر وباسورد، ويحطهم في object واحد في [[$cred]] (الباسورد جواه متشفّر في الذاكرة مش نص عادي). اكتب حساب أدمن **على الجهاز التاني**، زي [[PC2\admin]].

---

## ٤. ادخل واخرج

~~~powershell
Enter-PSSession -ComputerName 192.168.1.20 -Credential $cred
Exit-PSSession
~~~

بعد [[Enter-PSSession]] الـ prompt بيتغيّر وفي أوله اسم الجهاز التاني، فتعرف إن أي أمر بتكتبه بيتنفذ هناك:

~~~text الشكل (من التوثيق)
[192.168.1.20]: PS C:\Users\admin\Documents>
~~~

و [[Exit-PSSession]] بيرجعك لجهازك. ولو الجهاز التاني مش مفعّل عليه الـ remoting بيطلع error اتصال، زي ده لما جربت على جهازي:

~~~powershell
Invoke-Command -ComputerName localhost -ScriptBlock { hostname }
~~~

~~~text الناتج
Connecting to remote server localhost failed with the following error message : The client cannot connect to the destination specified in the request. Verify that the service on the destination is running and is accepting requests. ... run the following command on the destination to analyze and configure the WinRM service: "winrm quickconfig". ...
~~~

يعني «مفيش WinRM شغال يرد».

---

## ٥. أمر على كذا جهاز مرة واحدة

~~~powershell
Invoke-Command -ComputerName 192.168.1.20, 192.168.1.21 -Credential $cred -ScriptBlock { Get-CimInstance Win32_OperatingSystem | Select-Object Caption, LastBootUpTime }
~~~

| الحتة | معناها |
|---|---|
| [[-ComputerName 192.168.1.20, 192.168.1.21]] | الفاصلة بتعمل لستة، فالبلوك بيتبعت للاتنين **مع بعض** |
| [[-ScriptBlock { ... }]] | الكود اللي هيتشغّل **هناك** |
| [[Win32_OperatingSystem]] | معلومات ويندوز: [[Caption]] اسم النسخة، و [[LastBootUpTime]] آخر مرة اشتغل |

النتايج بترجع لجهازك ومعاها عمود زيادة [[PSComputerName]] بيقولك كل سطر جه منين. والـ objects بترجع «نسخة» (deserialized): فيها الخصائص بس من غير methods.

---

## ٦. نفس الحكاية على SSH (PowerShell 7)

~~~powershell
Enter-PSSession -HostName 192.168.1.20 -UserName admin
~~~

لاحظ الفرق: [[-HostName]] و [[-UserName]] بدل [[-ComputerName]] و [[-Credential]]. ده معناه «استخدم SSH مش WinRM»، فمفيش TrustedHosts، وبيشتغل مع لينكس والماك. اتأكدت إن [[-HostName]] موجود في [[Enter-PSSession]] على 7.6. ومحتاج OpenSSH Server على الجهاز التاني (الدرس الجاي).

---

## ٧. قبل ما تبدأ: الجهاز جاهز للـ remoting؟ (remote requirements)

قبل [[Enable-PSRemoting]] اعرف الجهاز واقف فين. الفحص ده قراية بس ومش محتاج أدمن:

~~~powershell
(Get-Service WinRM).Status
(Get-Service WinRM).StartType
try { Test-WSMan -ErrorAction Stop | Out-Null } catch { if ($_.Exception.Message -match '<f:Message>(.*?)</f:Message>') { $Matches[1].Trim() } else { $_.Exception.Message } }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 على جهاز ويندوز 11 Home (نفس السطور)
Stopped
Manual
The client cannot connect to the destination specified in the request. Verify that the service on the destination is running and is accepting requests. Consult the logs and documentation for the WS-Management service running on the destination, most commonly IIS or WinRM. If the destination is the WinRM service, run the following command on the destination to analyze and configure the WinRM service: "winrm quickconfig".
~~~

| الأمر | بيسأل عن إيه |
|---|---|
| [[Get-Service WinRM]] | الخدمة اللي بتستقبل الـ remoting: حالتها ([[Status]]) وبتقوم إزاي ([[StartType]]) |
| [[Test-WSMan]] | فيه حد بيرد على بروتوكول WS-Management على الجهاز ده (أو [[-ComputerName]] جهاز تاني)؟ لو آه بيرجّع نسخة البروتوكول، ولو لأ بيرمي الخطأ اللي فوق |

[[Test-WSMan]] بيرجّع الخطأ كـ XML، فالـ [[-match]] بيطلّع جملة [[<f:Message>]] بس. الخلاصة: خدمة [[WinRM]] واقفة، فمحدش يقدر يوصل للجهاز ده بـ [[Enter-PSSession]] (وده الطبيعي على أي ويندوز لحد ما حد يشغّله).

| الشرط (من about_Remote_Requirements وصفحة Enable-PSRemoting) | تفحصه بـ |
|---|---|
| خدمة [[WinRM]] شغّالة وبتقوم لوحدها | [[Get-Service WinRM]]: هنا [[Stopped]] و [[Manual]] |
| فيه listener بيرد | [[Test-WSMan]] (وعلى جهاز تاني [[Test-WSMan -ComputerName LAB-PC]]) |
| أدمن على الجهاز اللي هيستقبل | [[Enable-PSRemoting]] نفسه محتاج «Run as administrator» |
| الشبكة مش [[Public]] | [[Get-NetConnectionProfile]]: [[Enable-PSRemoting]] بيرفض يفتح الـ firewall على شبكة Public إلا بـ [[-SkipNetworkProfileCheck]] |
| اليوزر عضو في Administrators أو Remote Management Users على الجهاز التاني | [[Get-LocalGroupMember Administrators]] هناك |

بعد ما الشروط دي تتظبط، كمّل من §١ ([[Enable-PSRemoting]] على الجهاز اللي هيستقبل). وعلى PowerShell 7 مع SSH (§٦) مفيش WinRM خالص، والشرط يبقى خدمة [[sshd]] بس.

---

## ٨. جلسة بتفضل مفتوحة: [[New-PSSession]] و [[Get-PSSession]] و [[Remove-PSSession]]

[[Invoke-Command -ComputerName]] بيفتح اتصال لكل أمر ويقفله. [[New-PSSession]] بيفتح **جلسة** تفضل عايشة، فالمتغيرات اللي فيها بتفضل بين الأوامر. الجهاز هنا مفيهوش WinRM شغّال (§٧)، فالتجربة بجلسة محلية بـ [[-UseWindowsPowerShell]] (7 بس) وهي نفس فكرة الجلسة البعيدة:

~~~powershell
$s = New-PSSession -UseWindowsPowerShell
"$($s.Name -like 'WinPSCompatSession*' -or $s.Name -like 'Runspace*') $($s.State) $($s.ComputerName)"
Invoke-Command -Session $s { $x = 41 }
Invoke-Command -Session $s { $x + 1; $PSVersionTable.PSEdition }
(Get-PSSession).Count
Remove-PSSession $s
(Get-PSSession).Count
try { New-PSSession -ComputerName localhost -ErrorAction Stop } catch { ($_.Exception.Message -split '\. ')[0] }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
True Opened localhost
42
Desktop
1
0
Connecting to remote server localhost failed with the following error message : The client cannot connect to the destination specified in the request
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[New-PSSession]] | يفتح جلسة. على جهاز تاني: [[New-PSSession -ComputerName LAB-PC -Credential $cred]] (WinRM) أو [[-HostName]] (SSH في 7) |
| [[Invoke-Command -Session $s]] | ينفّذ جوه الجلسة: [[$x]] اتعرّف في أمر وفضل موجود في الأمر اللي بعده ([[42]]) |
| [[Get-PSSession]] | الجلسات المفتوحة: [[1]] |
| [[Remove-PSSession]] | يقفلها: [[0]]. الجلسة المفتوحة واخدة ذاكرة على الجهاز التاني، فاقفلها دايمًا |
| آخر سطر | [[New-PSSession -ComputerName localhost]] فشل لأن WinRM واقف: نفس رسالة [[Test-WSMan]] في §٧ |

و [[Enter-PSSession -Session $s]] بيدخلك جوه الجلسة نفسها تفاعليًا، و [[Exit-PSSession]] (أو [[exit]]) يرجّعك لجهازك والجلسة لسه مفتوحة، مش زي [[Enter-PSSession -ComputerName]] اللي بيقفلها لما تخرج (حسب التوثيق؛ الدخول التفاعلي مش متسجّل هنا).

---

## ٩. الأوامر في جدول واحد

| الأمر | فين بيتشغّل | بيعمل إيه |
|---|---|---|
| [[Enable-PSRemoting]] | الجهاز اللي هيستقبل، كأدمن | يشغّل خدمة WinRM ويخليها تقوم لوحدها، ويعمل listener، ويفتح الـ firewall (§١). على شبكة Public بيرفض إلا بـ [[-SkipNetworkProfileCheck]] (من التوثيق؛ مااتشغّلش على الجهاز ده) |
| [[Test-WSMan]] | جهازك | فيه حد بيرد على الجهاز التاني؟ (§٧) |
| [[Enter-PSSession]] | جهازك | يدخلك جوه الجهاز التاني تفاعليًا، والـ prompt بيبدأ باسمه: [[[LAB-PC]: PS C:\>]] |
| [[Exit-PSSession]] | جوه الجلسة | يرجّعك لجهازك. لو الجلسة اتفتحت بـ [[-ComputerName]] بتتقفل، ولو بـ [[-Session $s]] بتفضل مفتوحة لحد [[Remove-PSSession]] (§٨). [[exit]] بيعمل نفس الحاجة |
| [[Invoke-Command]] | جهازك | أمر أو سكربت على جهاز أو أكتر من غير ما تدخل (§٥) |

---

## ١٠. parameters الـ [[Invoke-Command]]: قيم، وملف سكربت، و job، و SSH

اللي اتجرّب هنا على الجهاز نفسه بس. الـ remoting مقفول عليه (WinRM واقف ومفيش SSH server)، فالسطور اللي بتكلم جهاز طلعت الخطأ الحقيقي اللي هتشوفه لما الطرف التاني مش جاهز:

~~~powershell
Invoke-Command -ScriptBlock { param($name, $n) "$name x$n" } -ArgumentList 'api', 3
'param($n) "remote script got $n"' | Set-Content task.ps1
try { Invoke-Command -FilePath .\task.ps1 -ArgumentList 5 -ErrorAction Stop } catch { $_.FullyQualifiedErrorId }
try { Invoke-Command -ComputerName localhost -FilePath .\task.ps1 -ArgumentList 5 -ErrorAction Stop } catch { $_.Exception.Message.Split('.')[0] }
try { Invoke-Command -HostName localhost -ScriptBlock { 1 } -Options @{ ConnectTimeout = 3 } -ErrorAction Stop } catch { $_.Exception.Message }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
api x3
AmbiguousParameterSet,Microsoft.PowerShell.Commands.InvokeCommandCommand
Connecting to remote server localhost failed with the following error message : The client cannot connect to the destination specified in the request
ssh: connect to host localhost port 22: Connection refused
The SSH client session has ended with error message: The SSH transport process has abruptly terminated causing this remote session to break.
~~~

في Windows PowerShell 5.1 أول تلات سطور زيها، والأخير طلّع [[A parameter cannot be found that matches parameter name 'HostName'.]]: الـ remoting بـ SSH في PowerShell 7 بس (اتضاف في 6.0).

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Invoke-Command -ArgumentList 'api', 3]] | قيم بتتبعت للـ [[param()]] جوه الـ scriptblock بالترتيب. اشتغل محلي من غير remoting | الأمر هيتنفّذ على جهاز تاني ومحتاج قيم من جهازك (أو استخدم [[$using:name]]) |
| [[Invoke-Command -FilePath .\task.ps1]] | بيقرا السكربت من جهازك ويبعته يتنفّذ على الجهاز التاني، فمش محتاج تنسخه هناك. من غير [[-ComputerName]] أو [[-Session]] وقع بـ [[AmbiguousParameterSet]] لأنه معمول للـ remoting بس | سكربت عندك عايز تشغّله على 10 أجهزة |
| [[Invoke-Command -AsJob]] | الأمر البعيد بيشتغل كـ job على جهازك، فالترمنال بيرجعلك على طول، والنتايج بتيجي بـ [[Receive-Job]]. من الـ docs: [[Invoke-Command -Session $s -ScriptBlock { Get-EventLog System } -AsJob]] | أمر طويل على أجهزة كتير وانت عايز تكمل شغلك |
| [[Invoke-Command -HideComputerName]] | بيشيل عمود [[PSComputerName]] من **العرض** بس، والـ objects نفسها متغيّرتش (من الـ docs) | جهاز واحد والعمود ده زحمة على الشاشة |
| [[Invoke-Command -HostName localhost]] | زي [[-ComputerName]] بس الاتصال بـ SSH بدل WinRM. الصيغة [[user@host]]. هنا الطلب وصل لـ [[ssh]] فعلًا، و [[Connection refused]] معناها مفيش SSH server على البورت 22 | توصل لسيرفر لينكس عليه PowerShell، أو ويندوز عليه OpenSSH Server |
| [[Invoke-Command -Options @{ ConnectTimeout = 3 }]] | إعدادات [[ssh]] نفسه كـ hashtable، نفس أسماء [[ssh -o]] (زي [[ConnectTimeout]] و [[StrictHostKeyChecking]]). اتضاف في 7.3 | إعداد SSH مش ليه parameter خاص |
| [[Invoke-Command -KeyFilePath ~\.ssh\id_ed25519]] | المفتاح الخاص اللي هيدخل بيه بدل الباسورد (من الـ docs، شوف درس [[ssh / scp]] لعمل المفتاح) | سكربت بيشتغل لوحده بالليل ومينفعش يسأل عن باسورد |
| [[Invoke-Command -SSHConnection $list]] | لستة hashtables، كل واحدة فيها [[HostName]] و [[UserName]] و [[Port]] و [[KeyFilePath]] لجهاز، فكل جهاز بإعداداته (من الـ docs) | أجهزة كتير كل واحد ليه يوزر أو بورت مختلف |
| [[Invoke-Command -Credential $cred]] | يوزر وباسورد للجهاز التاني مع [[-ComputerName]] (WinRM). من الـ docs، متجربش هنا لأن WinRM واقف (§٧) | الجهاز التاني مش في نفس الـ domain أو بيوزر مختلف |

---

## الخلاصة

| | WinRM | SSH |
|---|---|---|
| الجهاز التاني | [[Enable-PSRemoting -Force]] | OpenSSH Server |
| البورت | 5985 | 22 |
| جهازك | TrustedHosts + [[-ComputerName]] + [[-Credential]] | [[-HostName]] + [[-UserName]] |
| النسخة | 5.1 و 7 | 7 بس |

و [[Enter-PSSession]] جلسة تقعد فيها، و [[Invoke-Command]] بلوك يتبعت ويرجع بنتيجة من كذا جهاز.`,
          lines: [
            R`بيتشغّل مرة واحدة على الجهاز اللي هتتحكم فيه (أدمن): بيشغّل خدمة WinRM ويخليها تقوم مع ويندوز، ويعمل listener، ويفتح الفايروول. [[-Force]] بيعدّي أسئلة التأكيد. لو الشبكة متعرّفة [[Public]] بيرفض، فخليها [[Private]] الأول.`,
            R`على جهازك انت (أدمن): في شبكة بيت من غير domain، WinRM مش هيوصل لجهاز بالعنوان إلا لو في لستة [[TrustedHosts]]. [[-Concatenate]] بيزوّد العنوان على اللستة الموجودة بدل ما يمسحها ويكتب فوقها، و [[-Force]] بيعدّي التأكيد. متحطش [[*]] لأنها بتثق في أي جهاز.`,
            R`بيسألك على يوزر وباسورد ويحفظهم في object [[PSCredential]] (الباسورد جواه SecureString مش نص عادي). اليوزر لازم يبقى أدمن على الجهاز التاني، بالشكل [[PC2\admin]] لو حساب محلي.`,
            R`بيفتح جلسة تفاعلية: الـ prompt بيتغيّر لـ [[[192.168.1.20]: PS C:\Users\admin\Documents>]] وكل أمر تكتبه بعد كده بيتنفّذ هناك ونتيجته بترجعلك. خلي بالك: برامج بواجهة رسومية مش هتظهر، والجلسة مش شايفة الـ drives المربوطة على جهازك.`,
            R`بيقفل الجلسة البعيدة ويرجّعك للـ prompt بتاع جهازك. [[exit]] بتعمل نفس الحاجة جوه الجلسة.`,
            R`بيشغّل البلوك على الجهازين بالتوازي ويرجّع النتايج كـ objects لجهازك. [[Get-CimInstance Win32_OperatingSystem]] بيجيب معلومات الويندوز، و [[Select-Object]] بيختار الاسم ووقت آخر تشغيل. PowerShell بيزوّد لكل نتيجة خاصية [[PSComputerName]] فتعرف كل صف جاي من أنهي جهاز.`,
            R`في PowerShell 7: [[-HostName]] بدل [[-ComputerName]] بيخلي الجلسة تمشي على SSH مش WinRM، فمش محتاج [[Enable-PSRemoting]] ولا [[TrustedHosts]]، بس محتاج OpenSSH Server شغال على الجهاز التاني (الدرس اللي بعده). [[-UserName]] اليوزر هناك، والباسورد أو المفتاح بيتطلب وقت الاتصال.`
          ],
          sol: R`جربت الحاجات اللي مش بتغيّر حاجة على ويندوز 11 Home. [[Get-Service WinRM]] طلع [[Stopped]] و [[Manual]]، و [[Get-NetFirewallRule -Name "WINRM*"]] طلع 4 rules ([[WINRM-HTTP-In-TCP]] للـ Public و [[WINRM-HTTP-In-TCP-NoScope]] للـ Domain و Private وغيرهم)، كلهم [[Enabled False]]. و [[Invoke-Command -ComputerName localhost -ScriptBlock { hostname }]] طلع [[Connecting to remote server localhost failed with the following error message : The client cannot connect to the destination specified in the request. Verify that the service on the destination is running and is accepting requests.]]، ومعاه نصيحة [[winrm quickconfig]]. وقراية [[WSMan:\localhost\Client\TrustedHosts]] من غير أدمن والخدمة واقفة طلعت [[Cannot find path ... because it does not exist.]].

(مفعّلتش remoting وأنا بكتب الدرس.) حسب توثيق Microsoft، [[Enable-PSRemoting]] من pwsh بيطبع تحذير إنه فعّل الـ remoting لـ PowerShell 7 بس ومش لـ Windows PowerShell، وبعدها [[Get-PSSessionConfiguration]] بيعرض [[PowerShell.7]].`
        },
        {
          cmd: "OpenSSH Server",
          title: "خلي ويندوز سيرفر SSH",
          desc: R`ويندوز 10 و 11 فيهم OpenSSH Client جاهز (درس «ssh / scp»)، والـ Server متاح كـ «Optional feature» بتسطّبه بأمر. بعدها تدخل على جهازك من أي جهاز تاني بـ [[ssh user@pc]] (لابتوب، موبايل، لينكس)، وتنقل ملفات بـ scp، وتعمل PowerShell remoting على SSH (الدرس اللي فات). ودي أسهل طريقة توصل بيها لجهاز ويندوز Home من بعيد، لأن Home مفيهوش Remote Desktop server.

[[Get-WindowsCapability -Online -Name OpenSSH*]] بيعرض حالة الـ Client والـ Server ([[Installed]] أو [[NotPresent]])، و [[-Online]] يعني الويندوز الشغال دلوقتي. و [[Add-WindowsCapability -Name OpenSSH.Server~~~~0.0.1.0]] بيسطّب السيرفر، والاسم بالـ [[~~~~]] ده بالظبط زي ما بيطلع في الأمر اللي قبله. و [[Start-Service sshd]] بيشغّل الخدمة، و [[Set-Service -StartupType Automatic]] بيخليها تقوم مع ويندوز. والتسطيب بيعمل rule في الفايروول اسمها [[OpenSSH-Server-In-TCP]] على بورت 22، و [[Get-NetFirewallRule -Name]] بيتأكد منها.

الـ shell الافتراضي لما تدخل هو CMD، وبيتغيّر من الـ registry: [[HKLM:\SOFTWARE\OpenSSH]] قيمة اسمها [[DefaultShell]] فيها المسار الكامل للـ shell. والـ parameters في hashtable وبعدين [[New-ItemProperty @shell]] (splatting): [[Path]] المفتاح، و [[Name]] اسم القيمة، و [[Value]] مسار pwsh.exe، و [[PropertyType String]] نوعها، و [[Force]] يكتب فوقها لو موجودة. ولو pwsh متسطب من Microsoft Store مساره بيبقى جوه WindowsApps، والأضمن نسخة winget (أول درس في التاب) في [[C:\Program Files\PowerShell\7]].

المفاتيح: لليوزر العادي المفتاح العام بيتحط في [[C:\Users\name\.ssh\authorized_keys]] زي لينكس. لكن لو الحساب في جروب Administrators، sshd بيتجاهل الملف ده وبيقرا [[C:\ProgramData\ssh\administrators_authorized_keys]] بس، وده لازم صلاحياته تبقى للأدمنز و SYSTEM بس: [[icacls]] و [[/inheritance:r]] يشيل الصلاحيات الموروثة، و [[/grant "*S-1-5-32-544:F"]] جروب Administrators بالـ SID (النجمة قبل الـ SID بتقول لـ icacls إن ده SID مش اسم) Full، و [[SYSTEM:F]]. ودي أشهر مشكلة: «حطيت المفتاح ولسه بيسألني على الباسورد». ولو حسابك Microsoft، اسم اليوزر في ssh هو اسم فولدر البروفايل والباسورد بتاع حساب Microsoft مش الـ PIN.

كله محتاج Terminal أدمن (من غير أدمن [[Get-WindowsCapability]] نفسه بيرفض)، وشغال من 5.1 و 7 (موديول [[Dism]] بيتحمّل في 7 عادي). الأوامر من توثيق Microsoft لـ OpenSSH على ويندوز.`,
          example: R`Get-WindowsCapability -Online -Name OpenSSH*
Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
Start-Service sshd
Set-Service -Name sshd -StartupType Automatic
Get-NetFirewallRule -Name "OpenSSH-Server-In-TCP" | Select-Object Name, Enabled, Profile
$shell = @{ Path = "HKLM:\SOFTWARE\OpenSSH"; Name = "DefaultShell"; Value = "C:\Program Files\PowerShell\7\pwsh.exe"; PropertyType = "String"; Force = $true }
New-ItemProperty @shell
Add-Content C:\ProgramData\ssh\administrators_authorized_keys "ssh-ed25519 AAAA...paste-your-laptop-public-key"
icacls.exe C:\ProgramData\ssh\administrators_authorized_keys /inheritance:r /grant "*S-1-5-32-544:F" /grant "SYSTEM:F"`,
          try: R`من غير أدمن: اعرف OpenSSH Server متسطب عندك ولا لأ ([[Get-Service sshd]]، وشوف فيه [[sshd.exe]] في [[C:\Windows\System32\OpenSSH]] ولا لأ). ولو قررت تسطّبه: من Terminal أدمن، وبعدها ادخل على جهازك من الموبايل أو لابتوب تاني بـ ssh.`,
          practice: [
            { lvl: 'سريع', t: R`من غير أدمن: [[Get-Service sshd -ErrorAction SilentlyContinue]] و [[Test-Path C:\Windows\System32\OpenSSH\sshd.exe]].`, done: R`لو مش متسطب: الأول مبيطبعش حاجة والتاني [[False]]. ولو متسطب: سطر فيه Status و [[True]].`, sol: R`~~~powershell
Get-Service sshd -ErrorAction SilentlyContinue
Test-Path C:\Windows\System32\OpenSSH\sshd.exe
Test-Path C:\Windows\System32\OpenSSH\ssh.exe
~~~

~~~text الناتج (7.7 و 5.1)
False
True
~~~

**قراءة الناتج:** السطر الأول مطبعش حاجة (مفيش خدمة sshd)، و [[sshd.exe]] مش موجود: السيرفر مش متسطّب. لكن [[ssh.exe]] (الـ client) موجود، لأنه بييجي مع ويندوز 10 و 11 افتراضيًا. يعني الجهاز ده يقدر يدخل على سيرفرات، بس محدش يقدر يدخل عليه.

**ليه [[-ErrorAction SilentlyContinue]]:** من غيره [[Get-Service sshd]] بيطلّع «Cannot find any service with service name 'sshd'» بالأحمر. هنا مش عايزين error، عايزين «مفيش».

**لو متسطّب (من التوثيق):** [[Status Name DisplayName]] سطر فيه [[Running sshd OpenSSH SSH Server]] (أو Stopped)، والتاني [[True]]. التسطيب: [[Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0]] من Terminal أدمن، وده تغيير على الجهاز فمتعملش هنا.

**الغلطة الشائعة:** تدوّر على [[ssh.exe]] بس وتفتكر إن السيرفر موجود. الـ client والسيرفر حاجتين منفصلين.` },
            { lvl: 'تطبيق', t: R`(بعد ما تسطّبه من Terminal أدمن) [[Test-NetConnection localhost -Port 22]]، وبعدين [[ssh $env:USERNAME@localhost hostname]].`, done: R`[[TcpTestSucceeded : True]]، و ssh بيسألك عن الـ fingerprint أول مرة وبعدين الباسورد، ويطبع اسم جهازك ويقفل. (لو حسابك Microsoft account واليوزر مرفوض، جرّب الاسم اللي بيطلع في [[whoami]] بعد الـ [[\]] بدل الإيميل.)`, sol: R`**ده من التوثيق:** محتاج OpenSSH Server متسطّب، وده تسطيب كأدمن مش بيتعمل على جهاز التجربة.

~~~powershell
Test-NetConnection localhost -Port 22
ssh student@localhost hostname
~~~

~~~text الناتج المتوقع (أول مرة)
ComputerName     : localhost
RemoteAddress    : ::1
RemotePort       : 22
TcpTestSucceeded : True

The authenticity of host 'localhost (::1)' can't be established.
ED25519 key fingerprint is SHA256:...
Are you sure you want to continue connecting (yes/no/[fingerprint])? yes
student@localhost's password:
LAB-PC
~~~

**اللي اتجرّب فعلًا:** على جهاز التجربة من غير السيرفر، [[Test-NetConnection]] لبورت مقفول على [[127.0.0.1]] بيرجّع False (اتجرّب في مشروع «لوحة الشبكة» على بورت مفيش حد بيسمع عليه).

**أول مرة:** ssh بيسألك تثق في «بصمة» السيرفر، وبيحفظها في [[~\.ssh\known_hosts]]. المرات الجاية مبيسألش، إلا لو البصمة اتغيّرت (ودي علامة خطر أو إن السيرفر اتسطب من جديد).

**الاسم:** لو حسابك Microsoft account، اليوزر في ssh هو اسم الحساب المحلي (اللي بعد [[\]] في [[whoami]])، مش الإيميل. والباسورد هو باسورد حساب Microsoft مش الـ PIN.

**الغلطة الشائعة:** الـ PIN. ويندوز Hello PIN مش بيشتغل مع ssh.` },
            { lvl: 'تحدي', t: R`الدخول بالمفتاح بس: حط مفتاحك العام في الملف الصح (للأدمن [[administrators_authorized_keys]] بالصلاحيات اللي في المثال)، وبعدين [[PasswordAuthentication no]] في [[C:\ProgramData\ssh\sshd_config]] و [[Restart-Service sshd]].`, done: R`[[ssh -o PreferredAuthentications=password user@pc]] بيطلع [[Permission denied]]، و ssh العادي بالمفتاح بيدخل من غير ما يسأل باسورد. (من توثيق OpenSSH لويندوز؛ اتأكد إن المفتاح شغال قبل ما تقفل الباسورد عشان متقفلش نفسك برا.)`, sol: R`**ده من التوثيق (OpenSSH لويندوز):** بيغيّر إعدادات سيرفر محتاج أدمن، فمتعملش على جهاز التجربة.

~~~powershell
# Terminal أدمن، والحساب عضو في Administrators:
$pub = Get-Content $HOME\.ssh\id_ed25519.pub
Add-Content C:\ProgramData\ssh\administrators_authorized_keys $pub
icacls.exe C:\ProgramData\ssh\administrators_authorized_keys /inheritance:r /grant "Administrators:F" /grant "SYSTEM:F"
# جرّب المفتاح الأول من نافذة تانية: ssh student@localhost hostname   (لازم يدخل من غير باسورد)
(Get-Content C:\ProgramData\ssh\sshd_config) -replace '^#?PasswordAuthentication .*', 'PasswordAuthentication no' |
    Set-Content C:\ProgramData\ssh\sshd_config
Restart-Service sshd
ssh -o PreferredAuthentications=password student@localhost
~~~

~~~text الناتج المتوقع للسطر الأخير
student@localhost: Permission denied (publickey,keyboard-interactive).
~~~

**كل خطوة بتعمل إيه:**
- الأدمنز بيتقروا من [[administrators_authorized_keys]] في [[ProgramData]] مش من [[~\.ssh\authorized_keys]]. ده أكتر حاجة بتلخبط الناس على ويندوز.
- [[icacls /inheritance:r]] بيشيل الوراثة، والـ grants بيخلّوا Administrators و SYSTEM بس. لو حد تاني يقدر يكتب في الملف، sshd بيتجاهله ومبيقبلش المفتاح.
- [[-replace '^#?PasswordAuthentication .*']] بيغيّر السطر حتى لو كان كومنت ([[#]]).
- [[-o PreferredAuthentications=password]] بيجبر ssh يجرّب الباسورد بس، فلو اترفض يبقى الباسورد اتقفل فعلًا.

**اللي اتجرّب فعلًا من الفكرة دي:** فحص صلاحيات فولدر ssh بالـ SIDs اتعمل في مشروع «حارس فولدر .ssh» في وحدة اليوزرز والصلاحيات، و [[icacls]] و [[Set-Acl]] على فولدرات تجربة في نفس الوحدة.

**الغلطة الشائعة:** تقفل الباسورد قبل ما تتأكد إن المفتاح بيدخل: لو الجهاز ده بعيد عنك، قفلت نفسك برا.` },
          ],
          flag: "danger",
          deep: {
            why: R`عايز توصل لجهاز البيت (ويندوز Home) من اللابتوب، أو تشغّل أوامر عليه من الموبايل، أو تنقل ملفات بـ scp و rsync من لينكس، أو تستخدم VS Code Remote-SSH على جهاز ويندوز. SSH بروتوكول واحد بيشتغل مع كل الأنظمة.`,
            how: R`السيرفر بيتسطب في [[C:\Windows\System32\OpenSSH]] جنب الـ client، وإعداداته في [[C:\ProgramData\ssh\sshd_config]]، ومفاتيح الجهاز نفسه (host keys) بتتعمل أول ما الخدمة تشتغل في نفس الفولدر. أي تعديل في sshd_config محتاج [[Restart-Service sshd]].

الفايروول: الـ rule اللي التسطيب بيعملها بتفتح 22 للدخول. راجع الـ Profile بتاعها بالسطر الخامس، ولو مش عايز الجهاز يقبل SSH على الشبكات العامة: [[Set-NetFirewallRule -Name "OpenSSH-Server-In-TCP" -Profile Private]].

بعد ما المفاتيح تشتغل، اقفل الدخول بالباسورد: في sshd_config خلي [[PasswordAuthentication no]] واعمل restart للخدمة، فمحدش يقدر يجرب باسوردات. ولو هتفتح SSH من النت (port forwarding في الراوتر)، ده لازم، والأحسن VPN بدل فتح البورت.

حسابات Microsoft Entra (حسابات الشغل) مش بتدعم الدخول بالمفاتيح حسب التوثيق. و [[Remove-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0]] بيشيل السيرفر.`,
            when: R`جهاز ويندوز في البيت عايز تدخله من بعيد، أو عايز ترفع ملفات عليه بـ scp، أو VS Code Remote-SSH، أو PowerShell remoting من لينكس والماك.`,
            mistakes: R`تحط مفتاح حساب أدمن في [[authorized_keys]] العادي فيفضل يسألك على الباسورد. أو تنسى صلاحيات [[administrators_authorized_keys]] فـ sshd يتجاهله. أو تسيب الدخول بالباسورد مفتوح وتعمل port forwarding لـ 22 من النت. أو تحط DefaultShell لمسار مش موجود فالدخول يفشل. أو تكتب اسم الـ capability بإيدك وتغلط في عدد الـ [[~]].`
          },
          teach: R`## الفكرة: سطّب السيرفر، شغّله، وجهّز الدخول

المثال ٣ أجزاء: تسطيب وتشغيل (السطور ١ لـ ٥)، والـ shell اللي هيفتح لما تدخل (٦ و ٧)، والمفتاح بدل الباسورد (٨ و ٩). كله محتاج Terminal أدمن وبيغيّر في الجهاز، فمسطّبتش السيرفر؛ اللي اتجرّب هو الفحص من غير أدمن على PowerShell 7.6، والباقي من توثيق Microsoft.

---

## ١. موجود ولا لأ؟

~~~powershell
Get-WindowsCapability -Online -Name OpenSSH*
~~~

- **Capability** يعني «Optional feature»: حاجة جاية مع ويندوز بس مش متسطبة.
- [[-Online]] يعني الويندوز الشغال دلوقتي (مش ملف image).
- [[OpenSSH*]] النجمة: أي اسم بيبدأ بـ OpenSSH، فيطلع الـ Client والـ Server.

من غير أدمن الأمر نفسه بيرفض:

~~~text الناتج
The requested operation requires elevation.
~~~

ومن Terminal أدمن (حسب التوثيق) بيطلع لكل واحد [[Name]] و [[State]]: [[Installed]] أو [[NotPresent]]. وطريقة تعرف من غير أدمن: بص في الفولدر.

~~~powershell
Get-ChildItem C:\Windows\System32\OpenSSH | Select-Object -ExpandProperty Name
~~~

~~~text الناتج (مختصر)
scp.exe
sftp.exe
ssh-agent.exe
ssh-keygen.exe
ssh.exe
...
~~~

مفيش [[sshd.exe]]، يعني الـ Client موجود والـ Server لأ. والـ **d** في [[sshd]] من daemon، يعني برنامج شغال في الخلفية بيستنى اتصالات.

---

## ٢. سطّب وشغّل

~~~powershell
Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
Start-Service sshd
Set-Service -Name sshd -StartupType Automatic
~~~

| السطر | بيعمل إيه |
|---|---|
| [[Add-WindowsCapability]] | يسطّب الـ feature. الاسم بالـ ٤ علامات [[~]] زي ما بيطلع في السطر الأول بالظبط |
| [[Start-Service sshd]] | يشغّل الخدمة دلوقتي |
| [[Set-Service -StartupType Automatic]] | يخليها تقوم لوحدها مع ويندوز |

قبل التسطيب الخدمة مش موجودة أصلًا:

~~~text الناتج من Get-Service sshd
Cannot find any service with service name 'sshd'.
~~~

---

## ٣. الفايروول

~~~powershell
Get-NetFirewallRule -Name "OpenSSH-Server-In-TCP" | Select-Object Name, Enabled, Profile
~~~

التسطيب بيعمل قاعدة بالاسم ده تفتح **بورت 22** (بورت SSH). السطر ده بيتأكد منها: [[Enabled]] شغالة ولا لأ، و [[Profile]] على أنهي شبكات (Domain أو Private أو Public). قبل التسطيب:

~~~text الناتج
No MSFT_NetFirewallRule objects found with property 'InstanceID' equal to 'OpenSSH-Server-In-TCP'.  Verify the value of the property and retry.
~~~

---

## ٤. الـ shell الافتراضي: pwsh بدل CMD

~~~powershell
$shell = @{ Path = "HKLM:\SOFTWARE\OpenSSH"; Name = "DefaultShell"; Value = "C:\Program Files\PowerShell\7\pwsh.exe"; PropertyType = "String"; Force = $true }
New-ItemProperty @shell
~~~

لما تدخل بـ ssh، ويندوز بيفتحلك CMD. السيرفر بيقرا الـ shell من قيمة في الـ registry اسمها [[DefaultShell]].

### السطر الأول: hashtable

[[@{ }]] **hashtable**: لستة «اسم = قيمة»، و [[;]] بتفصل بينهم. طبعته:

~~~text الناتج ($shell)
Name                           Value
----                           -----
Force                          True
Path                           HKLM:\SOFTWARE\OpenSSH
Value                          C:\Program Files\PowerShell\7\pwsh.exe
PropertyType                   String
Name                           DefaultShell
~~~

(الترتيب بيتلخبط في hashtable عادي، ومش مهم هنا.)

### السطر التاني: [[@shell]] (splatting)

لما تكتب [[@shell]] بدل [[$shell]] بعد أمر، PowerShell بيحوّل كل مفتاح لـ parameter. يعني السطر ده نفس:

~~~powershell
New-ItemProperty -Path "HKLM:\SOFTWARE\OpenSSH" -Name "DefaultShell" -Value "C:\Program Files\PowerShell\7\pwsh.exe" -PropertyType String -Force
~~~

| المفتاح | معناه |
|---|---|
| [[Path]] | مفتاح الـ registry ([[HKLM]] = إعدادات الجهاز كله) |
| [[Name]] | اسم القيمة |
| [[Value]] | المسار الكامل لـ pwsh.exe |
| [[PropertyType String]] | نوعها نص |
| [[Force]] | اكتب فوقها لو موجودة |

> اتأكد من المسار عندك الأول. على الجهاز ده [[Test-Path "C:\Program Files\PowerShell\7\pwsh.exe"]] طلع [[False]]، و [[(Get-Command pwsh).Source]] طلع مسار جوه [[C:\Program Files\WindowsApps\...]] لأن pwsh متسطب من الـ Store. مسار غلط = الدخول يفشل.

---

## ٥. الدخول بالمفتاح لحسابات الأدمن

~~~powershell
Add-Content C:\ProgramData\ssh\administrators_authorized_keys "ssh-ed25519 AAAA...paste-your-laptop-public-key"
icacls.exe C:\ProgramData\ssh\administrators_authorized_keys /inheritance:r /grant "*S-1-5-32-544:F" /grant "SYSTEM:F"
~~~

### [[Add-Content]]

بيزوّد سطر في آخر الملف (ويعمله لو مش موجود). والسطر هو **المفتاح العام** بتاع اللابتوب: محتوى [[id_ed25519.pub]] اللي عملته بـ [[ssh-keygen]]. لو حسابك أدمن، sshd بيقرا الملف ده بس ويتجاهل [[.ssh\authorized_keys]] اللي في فولدرك.

### [[icacls.exe]]: مين يقدر يقرا الملف

sshd بيرفض الملف لو حد غير الأدمنز و SYSTEM يقدر يعدّل فيه (عشان محدش يزوّد مفتاحه). [[icacls]] أداة صلاحيات الملفات:

| الحتة | معناها |
|---|---|
| [[/inheritance:r]] | شيل الصلاحيات الموروثة من الفولدر اللي فوقه (**r** = remove) |
| [[/grant "*S-1-5-32-544:F"]] | ادّي جروب Administrators صلاحية **F** (Full). [[S-1-5-32-544]] رقم الجروب الثابت (SID) في كل اللغات، والنجمة بتقول لـ icacls «ده SID مش اسم» |
| [[/grant "SYSTEM:F"]] | ونظام ويندوز نفسه Full |

---

## ٦. بعد كده، من اللابتوب

~~~bash
ssh admin@192.168.1.20
~~~

أول مرة بيسألك تثق في الـ fingerprint بتاع الجهاز، وبعدها بيدخلك على الـ shell اللي اخترته (حسب التوثيق).

---

## الخلاصة

| الخطوة | الأمر |
|---|---|
| موجود؟ | [[Get-WindowsCapability -Online -Name OpenSSH*]] (أو فولدر OpenSSH من غير أدمن) |
| تسطيب | [[Add-WindowsCapability ... OpenSSH.Server~~~~0.0.1.0]] |
| تشغيل دايم | [[Start-Service sshd]] + [[Set-Service -StartupType Automatic]] |
| بورت 22 | [[OpenSSH-Server-In-TCP]] |
| الـ shell | [[DefaultShell]] في [[HKLM:\SOFTWARE\OpenSSH]] بـ splatting |
| مفتاح الأدمن | [[administrators_authorized_keys]] + [[icacls]] |`,
          lines: [
            R`بيسأل ويندوز عن الـ features الاختيارية اللي اسمها بيبدأ بـ OpenSSH، و [[-Online]] يعني «الويندوز الشغال دلوقتي» مش image متخزنة. هيطلعلك Client و Server وعمود [[State]] فيه [[Installed]] أو [[NotPresent]]. محتاج ترمنال أدمن.`,
            R`بيسطّب OpenSSH Server (أدمن، وممكن ينزّل من Windows Update فياخد دقيقة). الاسم لازم بالظبط زي ما ظهر في السطر اللي فات، بالـ [[~~~~]] ورقم الإصدار. التسطيب بيعمل خدمة [[sshd]] وقاعدة فايروول لبورت 22.`,
            R`بيشغّل خدمة [[sshd]] دلوقتي. أول مرة بتشتغل بتعمل مفاتيح السيرفر (host keys) في [[C:\ProgramData\ssh]]، ودي اللي اللابتوب هيسألك تثق فيها أول مرة تتصل.`,
            R`[[-StartupType Automatic]] بيخلي الخدمة تقوم لوحدها مع كل تشغيل للويندوز. من غيره [[Start-Service]] بيشغّلها لحد أول restart بس، وبعده مش هتعرف تتصل.`,
            R`بيتأكد إن قاعدة الفايروول اللي التسطيب عملها موجودة: [[Enabled]] لازم [[True]]، و [[Profile]] بيقولك شغالة على أنهي نوع شبكات (Private أو Public أو Domain). لو مش موجودة خالص، اعملها بـ [[New-NetFirewallRule]] لبورت 22 TCP.`,
            R`hashtable فيه parameters الأمر اللي بعده: المفتاح [[HKLM:\SOFTWARE\OpenSSH]] في الـ registry، والقيمة [[DefaultShell]] اللي sshd بيقراها عشان يعرف يفتح أنهي shell، و [[PropertyType String]] نوعها نص، و [[Force]] يكتب فوقها لو موجودة. من غيرها الـ SSH بيفتح cmd.exe. المسار ده مكان pwsh الافتراضي، اتأكد منه بـ [[(Get-Command pwsh).Source]].`,
            R`splatting: [[@shell]] بـ [[@]] بدل [[$]] بيفرد الـ hashtable كـ parameters، فكأنك كتبت [[-Path ... -Name DefaultShell -Value ...]]. ده بيخلي السطر الطويل مقري، ومحتاج أدمن لأنه بيكتب في [[HKLM]].`,
            R`لحسابات الأدمن، sshd في ويندوز بيتجاهل [[.ssh\authorized_keys]] في فولدر اليوزر وبيقرا الملف ده بس (ده الإعداد الافتراضي في [[sshd_config]]). [[Add-Content]] بيزوّد سطر في آخره (وبيعمل الملف لو مش موجود)، والسطر هو محتوى [[id_ed25519.pub]] من اللابتوب كامل في سطر واحد.`,
            R`[[icacls]] برنامج ويندوز لصلاحيات الملفات: [[/inheritance:r]] بيشيل الصلاحيات الموروثة من الفولدر، و [[/grant]] بيدّي Full ([[F]]) للأدمنز و SYSTEM بس. [[*S-1-5-32-544]] هو الـ SID بتاع جروب Administrators، والنجمة معناها «ده SID مش اسم» فيشتغل على ويندوز بأي لغة. لو حد تاني يقدر يكتب في الملف، sshd بيتجاهله ودخولك بالمفتاح يفشل.`
          ],
          sol: R`جربت الفحص من غير أدمن: [[Get-WindowsCapability -Online -Name OpenSSH*]] رفض بـ [[The requested operation requires elevation.]]. و [[Get-Service sshd]] طلع [[Cannot find any service with service name 'sshd'.]]، و [[ssh-agent]] طلع [[Stopped]] و [[Disabled]]. وفولدر [[C:\Windows\System32\OpenSSH]] فيه [[ssh.exe]] و [[scp.exe]] و [[ssh-keygen.exe]] ومفيهوش [[sshd.exe]]، يعني الـ Client متسطب والـ Server لأ. والسطر الخامس (مش محتاج أدمن) طلع [[No MSFT_NetFirewallRule objects found with property 'InstanceID' equal to 'OpenSSH-Server-In-TCP'.]]، لأن الـ rule بتتعمل مع التسطيب.

(مسطّبتش السيرفر وأنا بكتب الدرس.) حسب توثيق Microsoft، [[Get-WindowsCapability]] قبل التسطيب بيطلع [[Name : OpenSSH.Server~~~~0.0.1.0]] و [[State : NotPresent]]، و [[Add-WindowsCapability]] بيطلع [[Online : True]] و [[RestartNeeded : False]]، وأول [[ssh user@IP]] من جهاز تاني بيسألك تثق في الـ fingerprint، وبعد الباسورد بتلاقي الـ shell بتاع ويندوز.`
        },
        {
          cmd: "Restart-Computer -ComputerName",
          title: "اعمل restart أو اقفل جهاز تاني على الشبكة",
          desc: R`[[Restart-Computer]] و [[Stop-Computer]] (اللي في درس «shutdown /s /t» على جهازك) بياخدوا [[-ComputerName]]، فيعملوا restart أو يقفلوا جهاز تاني على الشبكة، أو كذا جهاز مرة واحدة: جهاز في أوضة تانية، أو أجهزة معمل بعد تحديث.

[[-ComputerName]] اسم الجهاز أو الـ IP، وأكتر من واحد بفاصلة. و [[-Credential $cred]] يوزر أدمن على الجهاز التاني (من [[Get-Credential]]). و [[-WhatIf]] يقولك هيعمل إيه من غير ما يعمله. و [[-Force]] يقفل حتى لو فيه برامج مفتوحة أو حد داخل. و [[-Wait -For PowerShell]] الأمر يستنى لحد ما الجهاز يقوم ويبقى PowerShell remoting عليه جاهز، و [[-Timeout 300]] بالكتير 5 دقايق، و [[-Delay 5]] يسأل كل 5 ثواني. و [[-Wait]] مينفعش مع جهازك انت.

السطر الأخير ألطف: [[Invoke-Command]] (درس Enter-PSSession / Invoke-Command) بيشغّل [[shutdown /r /t 300 /c "..."]] على الجهاز التاني، فاللي قاعد قدامه يشوف تنبيه ويبقى عنده 5 دقايق يحفظ.

المتطلبات: حساب أدمن على الجهاز التاني. وفي PowerShell 7 الأمرين بيكلّموا الجهاز التاني عن طريق WinRM بس، فلازم يكون عليه [[Enable-PSRemoting]] وعندك TrustedHosts لو مش domain (الدرس قبل اللي فات). في 5.1 فيه [[-Protocol DCOM]] (الافتراضي هناك) بيكلّم WMI بدل WinRM، ومحتاج قواعد WMI في فايروول الجهاز التاني. والبديل القديم من CMD: [[shutdown /r /m \\PC2]] في درس «shutdown /m» في تاب «CMD».

تحذير: الـ restart من بعيد مش بيسأل اللي قاعد قدام الجهاز، فأي شغل مش محفوظ عنده بيضيع، خصوصًا مع [[-Force]].`,
          example: R`$cred = Get-Credential
Restart-Computer -ComputerName 192.168.1.20 -Credential $cred -WhatIf
Restart-Computer -ComputerName 192.168.1.20 -Credential $cred -Force
Restart-Computer -ComputerName 192.168.1.20 -Credential $cred -Wait -For PowerShell -Timeout 300 -Delay 5
Stop-Computer -ComputerName 192.168.1.20, 192.168.1.21 -Credential $cred -Force
Invoke-Command -ComputerName 192.168.1.20 -Credential $cred -ScriptBlock { shutdown /r /t 300 /c "Restart in 5 minutes, save your work" }`,
          try: R`من غير ما تقفل أي حاجة: جرّب [[Stop-Computer -ComputerName PC-OFFICE -WhatIf]] و [[Restart-Computer -ComputerName PC-OFFICE -WhatIf]] بجهاز مش موجود، وقارن الاتنين.`,
          practice: [
            { lvl: 'سريع', t: R`[[Restart-Computer -ComputerName localhost -WhatIf]]، وبعدين [[Restart-Computer -ComputerName PC-OFFICE -WhatIf]] بجهاز مش موجود.`, done: R`الأول بيطبع سطر أوله [[What if:]] ومفيش حاجة حصلت، والتاني بيطلع error فيه [[cannot be resolved]] زي ما الدرس قال، يعني [[-WhatIf]] مش بيعدّي اسم غلط.`, sol: R`~~~powershell
Restart-Computer -ComputerName PC-OFFICE -WhatIf
~~~

~~~text الناتج
7.7: Restart-Computer: Computer name PC-OFFICE cannot be resolved with the exception: One or more errors occurred. (No such host is known.).
5.1: Restart-Computer : Computer name PC-OFFICE cannot be resolved with the exception: One or more errors occurred..
~~~

**قراءة الناتج:** [[-WhatIf]] ماعدّاش الاسم الغلط: [[Restart-Computer]] بيحاول يوصل للاسم الأول، وبعدين يسأل [[ShouldProcess]]. في 5.1 الرسالة من غير السبب الداخلي «No such host is known».

**[[localhost]] من التوثيق:** [[Restart-Computer -ComputerName localhost -WhatIf]] بيطبع سطر What if واحد ومبيعملش حاجة. ماشغّلتوش: الكورس مبيشغّلش أوامر قفل أو restart لجهاز التجربة حتى بـ [[-WhatIf]]، والمرة دي فيه بديل أأمن بيعمل نفس الاختبار (الـ drill الجاية).

**الغلطة الشائعة:** تعتمد على [[-WhatIf]] كاختبار كامل للسكربت: هو بيوقف الفعل بس، مش بيتأكد إن كل حاجة قبله هتنجح. اسم غلط ممكن يعدّي في سطر ويقع في سطر تاني.` },
            { lvl: 'تطبيق', t: R`[[restart-lab.ps1]] بيقرا أسامي من [[computers.txt]]، ولكل اسم [[Test-Connection $name -Count 1 -Quiet]] الأول: اللي مش بيرد يطبع «offline, skipped»، واللي بيرد [[Restart-Computer -ComputerName $name -WhatIf]].`, done: R`اسم مش موجود في الملف بيطبع skipped ومبيوقّفش الباقي، و [[-WhatIf]] بيطبع سطر لكل جهاز رد بس، ومفيش جهاز اتعمله restart.`, sol: R`~~~powershell restart-lab.ps1
param([string]$List = (Join-Path $PWD 'computers.txt'))
foreach ($name in Get-Content $List | Where-Object { $_.Trim() }) {
    if (-not (Test-Connection $name -Count 1 -Quiet)) { "{0}: offline, skipped" -f $name; continue }
    Restart-Computer -ComputerName $name -WhatIf
}
~~~

~~~text computers.txt
localhost
PC-OFFICE
127.0.0.1
~~~

**إزاي اتجرّب من غير restart حقيقي:** شغّلته في جلسة فيها function اسمها [[Restart-Computer]] بتطبع بس (الـ function بتسبق الـ cmdlet في ترتيب البحث)، واتأكدت قبلها إن [[(Get-Command Restart-Computer).CommandType]] = [[Function]]:

~~~text الناتج (7.7 و 5.1)
FAKE: What if: Restart-Computer on localhost WhatIf=True
PC-OFFICE: offline, skipped
FAKE: What if: Restart-Computer on 127.0.0.1 WhatIf=True
~~~

**قراءة الناتج:** الجهازين اللي ردّوا على ping وصلوا لـ [[Restart-Computer]] ومعاهم [[-WhatIf]] (الـ [[WhatIf=True]] بيأكد إنه اتبعت)، و [[PC-OFFICE]] اتعدّى من غير ما يوقّف اللي بعده. مع الـ cmdlet الحقيقي كل واحد من الاتنين كان هيطبع سطر What if.

**ليه [[Test-Connection -Quiet]] الأول:** بيرجّع [[True]] أو [[False]] بس، وأسرع من إنك تستنى [[Restart-Computer]] يفشل بعد timeout طويل. وبيخلّي التقرير واضح: «offline» مش error أحمر.

**ليه [[Where-Object { $_.Trim() }]]:** السطور الفاضية (زي آخر سطر في الملف) بتتشال، وإلا [[Test-Connection '']] هيرمي error.

**الغلطة الشائعة:** ping مقفول في فايروول الجهاز التاني (الافتراضي في ويندوز على شبكة Public): الجهاز شغال بس هيطلع offline. لو ده عندك، اختبر بورت WinRM بـ [[Test-NetConnection -Port 5985]] بدل ping.` },
            { lvl: 'تحدي', t: R`(محتاج جهاز تاني بـ remoting شغال) خد [[LastBootUpTime]] بـ [[Invoke-Command]]، وبعدين [[Restart-Computer -Wait -For PowerShell -Timeout 300]]، وبعدين خده تاني.`, done: R`الوقت التاني أحدث من الأول، والسكربت ماكملش غير لما الجهاز رجع يرد على PowerShell، ولو الجهاز ماردّش في 300 ثانية بيطلع error بدل ما يستنى على طول.`, sol: R`**ده من التوثيق:** محتاج جهاز تاني والـ remoting شغال عليه، وجهاز التجربة WinRM عنده واقفة (شوف [[Test-WSMan]]).

~~~powershell
$pc = 'PC-OFFICE'
$before = Invoke-Command -ComputerName $pc -ScriptBlock { (Get-CimInstance Win32_OperatingSystem).LastBootUpTime }
Restart-Computer -ComputerName $pc -Wait -For PowerShell -Timeout 300 -Delay 5 -Force
$after = Invoke-Command -ComputerName $pc -ScriptBlock { (Get-CimInstance Win32_OperatingSystem).LastBootUpTime }
"before: $before"
"after:  $after"
$after -gt $before
~~~

~~~text الناتج المتوقع
before: 12/20/2026 08:14:02
after:  12/23/2026 13:40:51
True
~~~

**كل parameter بيعمل إيه:**
- [[-Wait]] بيخلي السكربت يستنى الجهاز يرجع بدل ما يكمّل على طول.
- [[-For PowerShell]] = مش كفاية يرد على ping، لازم PowerShell remoting يشتغل عليه (الخطوة اللي بعدها محتاجاه).
- [[-Timeout 300]]: لو مارجعش في ٥ دقايق، error بدل استنى للأبد. و [[-Delay 5]] كل قد إيه يسأل.
- [[-Force]] بيقفل الجهاز حتى لو فيه حد logged in.

**ليه [[$after -gt $before]]:** دليل إن الـ restart حصل فعلًا، مش إن الأمر رجع من غير ما يعمل حاجة.

**الغلطة الشائعة:** [[Restart-Computer -ComputerName localhost -Wait]] على جهازك نفسه: الـ cmdlet بيرفض ([[-Wait]] مش مسموح مع الجهاز المحلي، من التوثيق)، لأن السكربت هيتقفل مع الجهاز.` },
          ],
          flag: "danger",
          deep: {
            why: R`سطّبت تحديث على 5 أجهزة ومحتاجين restart، أو جهاز في أوضة تانية معلّق ومش عايز تقوم، أو سكربت آخر اليوم بيقفل أجهزة المكتب. ومع [[-Wait]] تقدر تكمّل السكربت على الجهاز بعد ما يقوم.`,
            how: R`الأمرين بيستخدموا [[Win32Shutdown]] في [[Win32_OperatingSystem]] على الجهاز التاني (نفس CIM اللي في درس Get-CimInstance)، والحساب لازم يبقى عنده صلاحية الـ shutdown هناك، والأدمن عنده.

جربت أقارن الـ parameters في النسختين على نفس الجهاز: في 7.6 [[Restart-Computer]] فيه [[WsmanAuthentication]] بس كطريقة اتصال، وفي 5.1 فيه كمان [[Protocol]] و [[DcomAuthentication]] و [[Impersonation]] و [[AsJob]] و [[ThrottleLimit]]. فسكربت قديم فيه [[-Protocol WSMan]] هيفشل على 7.

[[-For]] بياخد [[Wmi]] (الجهاز بيرد على CIM) أو [[WinRM]] أو [[PowerShell]] (جلسة remoting تشتغل)، والأخير الأضمن لو هتشغّل أوامر بعده.

ويندوز Home مينفعش يتعمله remote desktop، بس ينفع يتعمله restart من بعيد بالطريقة دي، طول ما WinRM مفعّل عليه وانت أدمن هناك.`,
            when: R`restart بعد تحديثات على كذا جهاز، أو جهاز بعيد معلّق، أو جدولة قفل أجهزة بالليل مع Register-ScheduledTask، أو بعد Wake-on-LAN لما تخلص شغلك على الجهاز.`,
            mistakes: R`تنسى إن حد قاعد على الجهاز التاني. أو تكتب [[localhost]] في لستة أجهزة مع [[-Force]] فجهازك يقفل. أو تستخدم [[-Wait]] من غير [[-Timeout]] فلو الجهاز مقامش السكربت يفضل مستني. أو تفتكر [[-WhatIf]] بيتأكد إن الجهاز موجود ولا لأ (Restart بيتأكد و Stop لأ، شوف الـ sol). أو تجرب على 7 والجهاز التاني معندوش WinRM.`
          },
          teach: R`## الفكرة: نفس أمر الـ restart، بس لجهاز تاني

[[Restart-Computer]] و [[Stop-Computer]] من غير حاجة بيعملوا restart أو shutdown لجهازك. لما تزوّد [[-ComputerName]] بيبعتوا الطلب لجهاز تاني على الشبكة عن طريق WinRM. معملتش restart ولا قفلت أي جهاز؛ جربت [[-WhatIf]] بس بجهاز مش موجود، على PowerShell 7.6.

---

## ١. الحساب

~~~powershell
$cred = Get-Credential
~~~

مربع بيسألك يوزر وباسورد **أدمن على الجهاز التاني** (زي [[PC2\admin]])، والنتيجة object في [[$cred]] بنستخدمه في كل السطور.

---

## ٢. جرّب من غير ما تعمل حاجة: [[-WhatIf]]

~~~powershell
Restart-Computer -ComputerName 192.168.1.20 -Credential $cred -WhatIf
~~~

[[-WhatIf]] بيقولك «لو شغّلت ده، هعمل كذا» ومش بيعمل. بس فيه فرق غريب بين الأمرين. جربتهم بجهاز اسمه [[PC-OFFICE]] مش موجود:

~~~powershell
Stop-Computer -ComputerName PC-OFFICE -WhatIf
Restart-Computer -ComputerName PC-OFFICE -WhatIf
~~~

~~~text الناتج
What if: Performing the operation "Stop-Computer" on target " (PC-OFFICE)".
Computer name PC-OFFICE cannot be resolved with the exception: One or more errors occurred. (No such host is known.).
~~~

[[Stop-Computer]] قال «هقفله» من غير ما يدوّر عليه. [[Restart-Computer]] دوّر على الاسم الأول وفشل. يعني [[-WhatIf]] مش طريقة تتأكد بيها إن الجهاز موجود.

---

## ٣. restart على طول

~~~powershell
Restart-Computer -ComputerName 192.168.1.20 -Credential $cred -Force
~~~

من غير [[-Force]] ويندوز ممكن يرفض لو فيه حد داخل على الجهاز أو برامج مفتوحة. [[-Force]] بيقفل كل حاجة، وأي شغل مش محفوظ هناك بيضيع. ولو نجح الأمر مش بيطبع حاجة (حسب التوثيق).

---

## ٤. restart واستنى لحد ما يرجع

~~~powershell
Restart-Computer -ComputerName 192.168.1.20 -Credential $cred -Wait -For PowerShell -Timeout 300 -Delay 5
~~~

| الحتة | معناها |
|---|---|
| [[-Wait]] | الأمر ميخلصش لحد ما الجهاز يرجع |
| [[-For PowerShell]] | «يرجع» يعني إيه بالظبط |
| [[-Timeout 300]] | استنى 300 ثانية (5 دقايق) بالكتير، وبعدها اطلع بـ error |
| [[-Delay 5]] | اسأل الجهاز «رجعت؟» كل 5 ثواني |

القيم اللي [[-For]] بياخدها، طلّعتها من نوع الـ parameter نفسه:

~~~powershell
[enum]::GetNames([Microsoft.PowerShell.Commands.WaitForServiceTypes])
~~~

~~~text الناتج
Wmi
WinRM
PowerShell
~~~

[[Wmi]] الجهاز بيرد على استعلامات النظام، و [[WinRM]] الخدمة رجعت، و [[PowerShell]] تقدر تفتح جلسة remoting، وده آخر واحد بيجهز، فهو الأضمن لو السكربت هيكمّل بأوامر على الجهاز ده. و [[-Wait]] مينفعش مع جهازك انت (هتستنى ازاي وانت بتقفل؟).

---

## ٥. اقفل جهازين

~~~powershell
Stop-Computer -ComputerName 192.168.1.20, 192.168.1.21 -Credential $cred -Force
~~~

الفاصلة بتعمل لستة، فالأمر بيتبعت للاتنين. خلي بالك إن [[localhost]] أو اسم جهازك لو اتحط في اللستة، جهازك هيقفل كمان.

---

## ٦. الطريقة اللطيفة: تنبيه قبلها بـ 5 دقايق

~~~powershell
Invoke-Command -ComputerName 192.168.1.20 -Credential $cred -ScriptBlock { shutdown /r /t 300 /c "Restart in 5 minutes, save your work" }
~~~

[[Invoke-Command]] (الدرس قبل اللي فات) بيشغّل البلوك **على الجهاز التاني**، والبلوك فيه أداة CMD القديمة [[shutdown]]:

| الحتة | معناها |
|---|---|
| [[/r]] | restart (و [[/s]] shutdown) |
| [[/t 300]] | بعد 300 ثانية |
| [[/c "..."]] | رسالة تظهر للي قاعد قدام الجهاز |

فاللي قاعد هناك يشوف التنبيه ويلحق يحفظ.

---

## الخلاصة

| عايز | السطر |
|---|---|
| تشوف من غير ما تعمل | [[-WhatIf]] (و Restart بيدوّر على الاسم، و Stop لأ) |
| restart فوري | [[Restart-Computer -ComputerName ... -Force]] |
| restart وتستنى | [[-Wait -For PowerShell -Timeout 300 -Delay 5]] |
| قفل كذا جهاز | [[Stop-Computer -ComputerName a, b -Force]] |
| تنبيه وبعدين restart | [[Invoke-Command ... { shutdown /r /t 300 /c "..." }]] |

وكله محتاج حساب أدمن هناك و WinRM مفعّل على الجهاز التاني.`,
          lines: [
            R`بيسأل على يوزر وباسورد ويحفظهم في [[$cred]] عشان تستخدمهم في كل الأوامر اللي بعد كده من غير ما يتسألوا تاني. لازم يبقى أدمن على الجهاز التاني، والجهاز ده متظبط عليه remoting (الدروس اللي فاتت).`,
            R`[[-WhatIf]] بيطبع سطر يبدأ بـ «What if:» بيقول هيعمل restart لأنهي جهاز، وبيوقف هنا من غير ما يعمل restart. استخدمه قبل أي أمر بيقفل أجهزة عشان تتأكد من العنوان؛ عنوان غلط ممكن يقفل جهاز حد تاني.`,
            R`restart بجد. [[-Force]] بيعمله حتى لو فيه يوزر داخل أو برامج مفتوحة؛ من غيره الأمر بيفشل لو حد شغال على الجهاز. أي شغل مش متسيف على الجهاز ده بيضيع.`,
            R`[[-Wait]] بيخلي الأمر ميرجعش غير لما الجهاز يقوم تاني، و [[-For PowerShell]] يعني «لحد ما remoting يرد» (مش بس ping)، فالسطر اللي بعده في السكربت يقدر يشتغل عليه. [[-Timeout 300]] أقصى 300 ثانية وبعدها يرمي error، و [[-Delay 5]] يسأل كل 5 ثواني.`,
            R`[[Stop-Computer]] بيقفل الأجهزة خالص (مش restart)، وبياخد كذا عنوان بالفاصلة. [[-Force]] بيقفل حتى لو فيه حد شغال. خلي بالك إن تشغيلها تاني محتاج حد يدوس الزرار أو Wake-on-LAN.`,
            R`بدل ما تقفله على اللي قاعد قدامه، بتشغّل [[shutdown]] جوه الجهاز نفسه بـ [[Invoke-Command]]: [[/r]] restart، و [[/t 300]] بعد 300 ثانية، و [[/c]] رسالة بتظهر له. وفي الخمس دقايق دول يقدر يلغيه بـ [[shutdown /a]].`
          ],
          sol: R`جربت [[-WhatIf]] بس، بجهاز مش موجود. [[Stop-Computer -ComputerName PC-OFFICE -WhatIf]] طبع [[What if: Performing the operation "Stop-Computer" on target " (PC-OFFICE)".]] عادي. لكن [[Restart-Computer -ComputerName PC-OFFICE -WhatIf]] طلع error: [[Computer name PC-OFFICE cannot be resolved with the exception: One or more errors occurred. (No such host is known.).]]، يعني Restart-Computer بيدوّر على الجهاز قبل الـ WhatIf، و Stop-Computer لأ. فـ WhatIf مش اختبار إن الجهاز موجود.

(معملتش restart ولا قفلت أي جهاز وأنا بكتب الدرس.) لو الجهاز موجود و WinRM مش مفعّل عليه، هتشوف error اتصال زي اللي في درس Enter-PSSession / Invoke-Command. ولو مفعّل وانت أدمن هناك، الأمر مش بيطبع حاجة، والجهاز بيعمل restart.`
        }
      ]
    }
]);
