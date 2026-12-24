// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "صيانة وأمان الجهاز",
      l: 3,
      n: R`صحة الهارد، وفرمتة فلاشة، والتشفير، و Defender، ونقطة استرجاع قبل أي تغيير، والبرامج اللي بتقوم مع ويندوز، والأجهزة اللي فيها مشكلة، واستهلاك المعالج، وسجل الأحداث، وباسورد قوي: صيانة الجهاز من الترمنال. العرض غالبًا من غير أدمن، وأي تغيير محتاج Terminal أدمن`,
      projects: [
        { lvl: 'صغير', t: R`مولّد باسوردات`, what: R`[[pw.ps1 -Length 20 -NoSymbols -Count 3]] بيولّد بـ [[RandomNumberGenerator]]، والأول بيروح الحافظة على طول من غير ما يتطبع، والباقيين بيتطبعوا بس لو طلبت [[-Show]]. من درس RandomNumberGenerator.`, done: R`[[-Length 5]] بيترفض (ValidateRange من 12 مثلًا)، و [[-NoSymbols]] مفيهوش ولا رمز ([[-match '[^A-Za-z0-9]']] بيرجّع False)، ومن غير [[-Show]] مفيش باسورد على الشاشة ولا في الـ history.`, sol: R`**هتشوف إيه:** سطر «الأول في الحافظة» من غير ما الباسورد نفسه يظهر، والباقيين بيتطبعوا بس لو طلبت [[-Show]].

~~~powershell
# pw.ps1
param(
    [ValidateRange(12, 128)][int]$Length = 20,
    [ValidateRange(1, 50)][int]$Count = 1,
    [switch]$NoSymbols, [switch]$Show,
    [switch]$NoClipboard   # للتجربة: من غير ما نلمس الحافظة
)
$set = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'
if (-not $NoSymbols) { $set += '!@#$%^&*-_=+?' }
$chars = [char[]]$set
$rng = [Security.Cryptography.RandomNumberGenerator]::Create()
$buf = New-Object byte[] 4
function New-One {
    do {
        $pw = -join (1..$Length | ForEach-Object { $rng.GetBytes($buf); $chars[[BitConverter]::ToUInt32($buf, 0) % $chars.Length] })
        $ok = $pw -cmatch '[A-Z]' -and $pw -cmatch '[a-z]' -and $pw -match '\d' -and ($NoSymbols -or $pw -match '[^A-Za-z0-9]')
    } until ($ok)
    $pw
}
$list = 1..$Count | ForEach-Object { New-One }
if ($NoClipboard) { 'الأول اتولّد (الحافظة متخطّية في التجربة)' } else { $list[0] | Set-Clipboard; 'الأول في الحافظة' }
if ($Show -and $Count -gt 1) { $list | Select-Object -Skip 1 }
~~~

~~~powershell
pwsh -NoProfile -File .\pw.ps1 -Count 3 -NoClipboard
$o = @(pwsh -NoProfile -File .\pw.ps1 -Count 3 -Show -NoSymbols -NoClipboard)
'shown: ' + ($o.Count - 1) + '; lengths: ' + (($o | Select-Object -Skip 1 | ForEach-Object Length) -join ',') + '; any symbol: ' + [bool]($o | Select-Object -Skip 1 | Where-Object { $_ -match '[^A-Za-z0-9]' })
pwsh -NoProfile -File .\pw.ps1 -Length 5 -NoClipboard
~~~

~~~text الناتج (7.7؛ 5.1 نفس الكلام بس رسالة الرفض بتبدأ بمسار الملف كامل وبعده « : »)
الأول اتولّد (الحافظة متخطّية في التجربة)
shown: 2; lengths: 20,20; any symbol: False
pw.ps1: Cannot validate argument on parameter 'Length'. The 5 argument is less than the minimum allowed range of 12. Supply an argument that is greater than or equal to 12 and then try the command again.
~~~

**كل جزء بيعمل إيه:**
- [[ValidateRange(12, 128)]]: PowerShell نفسه بيرفض [[-Length 5]] قبل ما أي سطر من السكربت يشتغل، والرسالة واضحة.
- [[$set]]: الحروف من غير اللي بيتلخبط ([[0 O l 1 I]])، والرموز بتتزوّد بس لو مفيش [[-NoSymbols]].
- [[New-One]]: نفس [[New-Password]] من الدرس، والشرط بتاع الرمز بيتلغي مع [[-NoSymbols]] ([[$NoSymbols -or ...]]) وإلا الـ loop كان هيلف للأبد.
- [[Set-Clipboard]]: الأول بيروح الحافظة من غير ما يتطبع، فمش هيبقى على الشاشة ولا في ملف transcript ولا في history (الـ history بيحفظ الأوامر اللي كتبتها مش الناتج).
- [[-Show]]: الباقيين بس، والأول مش بيتطبع أبدًا حتى مع [[-Show]].

**الجزء اللي من التوثيق:** [[Set-Clipboard]] نفسه ماتشغّلش (عشان الحافظة بتاعة الجهاز)، فالتجربة كانت بـ [[-NoClipboard]]. شغّله انت من غير الـ switch والصق في Notepad: هتلاقي ٢٠ حرف.

**الغلطة الشائعة:** تطبع الباسورد وبعدين تعمل [[Clear-Host]] «عشان يختفي»: لو فيه transcript شغال أو الترمنال بيحفظ الـ scrollback هيفضل موجود.` },
        { lvl: 'صغير', t: R`ليه الجهاز قفل؟`, what: R`[[why-off.ps1]] بيطبع آخر ١٠ مرات قفل أو restart بنوعهم (مطلوب أو فجأة) وأول سطر من الرسالة، وبيقولك آخر مرة الجهاز قام إمتى. من درس Get-WinEvent.`, done: R`الجدول مترتب الأحدث فوق، والقفل العادي من Start بيطلع «مطلوب» ومعاه اسم البرنامج اللي طلبه، ومفيش ولا سطر أحمر حتى لو مفيش أحداث 41 خالص.`, sol: R`**هتشوف إيه:** جدول آخر ١٠ مرات قفل، الأحدث فوق، وكل قفل مطلوب جنبه البرنامج اللي طلبه ونوع القفل والسبب، والقفل الفجائي بنوعه، وفي الآخر آخر مرة الجهاز قام.

~~~powershell
# why-off.ps1
param([int]$Last = 10)
$types = @{ 1074 = 'مطلوب'; 41 = 'فجأة'; 6008 = 'فجأة' }
$events = @(Get-WinEvent -FilterHashtable @{ LogName = 'System'; Id = 1074, 41, 6008 } -MaxEvents $Last -ErrorAction SilentlyContinue)
$rows = foreach ($e in $events) {
    $who = ''
    if ($e.Id -eq 1074) { $who = (Split-Path -Leaf ($e.Properties[0].Value -split ' \(')[0]) + ' / ' + $e.Properties[4].Value + ' / ' + $e.Properties[2].Value }
    [pscustomobject]@{ Time = $e.TimeCreated.ToString('yyyy-MM-dd HH:mm'); Type = $types[$e.Id]; Id = $e.Id; Detail = $who }
}
if ($rows) { $rows | Format-Table -AutoSize | Out-String -Width 160 } else { 'مفيش أحداث قفل' }
$boot = Get-WinEvent -FilterHashtable @{ LogName = 'System'; Id = 6005 } -MaxEvents 1 -ErrorAction SilentlyContinue
if ($boot) { 'آخر مرة الجهاز قام: ' + $boot.TimeCreated.ToString('yyyy-MM-dd HH:mm') }
~~~

~~~text الناتج (7.7 و 5.1؛ التواريخ متغيّرة، والسطور متشابهة فمختصرة)
Time             Type  Id   Detail
----             ----  --   ------
2026-12-22 23:41 مطلوب 1074 StartMenuExperienceHost.exe / power off / Other (Unplanned)
2026-12-21 23:58 مطلوب 1074 StartMenuExperienceHost.exe / power off / Other (Unplanned)
...
2026-12-14 02:10 فجأة  41

آخر مرة الجهاز قام: 2026-12-23 09:12
~~~

**كل جزء بيعمل إيه:**
- [[-MaxEvents $Last]]: [[Get-WinEvent]] بيقرا من الأحدث، فأول ١٠ هما آخر ١٠.
- [[$e.Properties]]: رسالة الحدث 1074 طويلة ومترجمة حسب لغة الويندوز، لكن [[Properties]] قيم ثابتة الترتيب: [[[0]]] مسار البرنامج ومعاه اسم الجهاز بين قوسين، و [[[2]]] السبب، و [[[4]]] نوع القفل ([[power off]] أو [[restart]]). [[-split ' \(']] بيقطع عند القوس، و [[Split-Path -Leaf]] بياخد اسم الملف بس. القفل من زرار Start بيطلع [[StartMenuExperienceHost.exe]]، والـ Windows Update بيطلع [[TrustedInstaller.exe]] أو [[MoUsoCoreWorker.exe]].
- الحدث 41 مالوش برنامج (الجهاز قفل من غير ما حد يطلب)، فالعمود فاضي.
- [[-ErrorAction SilentlyContinue]] على الاتنين: جهاز جديد مفيهوش 41 خالص مش هيطلّع أحمر.

**المشكلة اللي ظهرت في أول تشغيل:** السطر كان [[$who = Split-Path -Leaf (...) + ' / ' + ...]] من غير قوس حوالين [[Split-Path]]، فطلع ١٠ مرات [[A positional parameter cannot be found that accepts argument '+'.]] في 7.7. السبب إن الأمر في وضع الأوامر بياخد كل اللي بعده arguments، فـ [[+]] بقى argument لـ [[Split-Path]]. الحل: [[(Split-Path -Leaf ...)]] بين قوسين قبل [[+]].

**الغلطة الشائعة:** تقطع [[$e.Message]] بـ regex إنجليزي: على ويندوز عربي أو ألماني الرسالة مترجمة والـ regex مش هيلاقي حاجة، و [[Properties]] شغالة على أي لغة.` },
        { lvl: 'متوسط', t: R`تقرير صحة الجهاز`, what: R`[[health.ps1]] بيجمع: صحة الديسكات والمساحة، وحالة Defender وعمر التعريفات، والأجهزة اللي فيها Error، وعدد البرامج اللي بتقوم مع ويندوز، وأكتر ٥ مصادر errors من امبارح. ويكتب [[health.json]] بالتاريخ، ويطبع ملخص سطر لكل بند بـ OK أو WARN. من دروس الوحدة.`, done: R`على جهاز سليم كل البنود OK والكود ٠، وأي بند WARN بيخلي الكود ١، والبنود اللي محتاجة أدمن بتتكتب «skipped: needs admin» من غير ما توقّف الباقي، و [[health.json]] بيتقري بـ [[ConvertFrom-Json]].`, sol: R`**هتشوف إيه:** سطر لكل بند بـ OK أو WARN أو SKIP، وملف [[health_2026-12-23.json]] جنب السكربت، والكود ١ لو فيه أي WARN.

~~~powershell
# health.ps1
param([string]$Out = (Join-Path $PSScriptRoot ('health_{0:yyyy-MM-dd}.json' -f (Get-Date))), [int]$MinFreePct = 10)
$isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
$report = [ordered]@{ Date = (Get-Date).ToString('s'); Items = [ordered]@{} }
function Add-Item([string]$Name, [string]$Status, $Detail) {
    $report.Items[$Name] = [ordered]@{ Status = $Status; Detail = $Detail }
    '{0,-5} {1}: {2}' -f $Status, $Name, ($Detail -join '; ')
}
try {
    $bad = @(Get-PhysicalDisk | Where-Object HealthStatus -ne 'Healthy' | ForEach-Object { "disk $($_.DeviceId) $($_.HealthStatus)" })
    $low = @(Get-Volume | Where-Object { $_.DriveLetter -and $_.DriveType -eq 'Fixed' -and $_.Size -gt 0 -and ($_.SizeRemaining / $_.Size * 100) -lt $MinFreePct } |
        ForEach-Object { '{0}: {1:N0}% free' -f $_.DriveLetter, ($_.SizeRemaining / $_.Size * 100) })
    if ($bad -or $low) { Add-Item 'disks' 'WARN' ($bad + $low) } else { Add-Item 'disks' 'OK' 'all healthy, enough space' }
} catch { Add-Item 'disks' 'WARN' "check failed: $($_.Exception.Message)" }
try {
    $mp = Get-MpComputerStatus -ErrorAction Stop
    if ($mp.RealTimeProtectionEnabled -and $mp.AntivirusSignatureAge -le 3) { Add-Item 'defender' 'OK' "signatures $($mp.AntivirusSignatureAge) days old" }
    else { Add-Item 'defender' 'WARN' "realtime=$($mp.RealTimeProtectionEnabled) signatures=$($mp.AntivirusSignatureAge)d" }
} catch { Add-Item 'defender' 'SKIP' "skipped: $($_.Exception.Message)" }
if ($isAdmin) {
    $bl = @(Get-BitLockerVolume -MountPoint C:)
    if ($bl[0].ProtectionStatus -eq 'On') { Add-Item 'bitlocker' 'OK' 'C: protected' } else { Add-Item 'bitlocker' 'WARN' "C: $($bl[0].ProtectionStatus)" }
} else { Add-Item 'bitlocker' 'SKIP' 'skipped: needs admin' }
$errDev = @(Get-PnpDevice -PresentOnly -Status ERROR -ErrorAction SilentlyContinue)
if ($errDev) { Add-Item 'devices' 'WARN' ($errDev | ForEach-Object { "$($_.Class): $($_.FriendlyName)" }) } else { Add-Item 'devices' 'OK' 'no device in error' }
Add-Item 'startup' 'OK' "$(@(Get-CimInstance Win32_StartupCommand).Count) startup entries"
$ev = @(Get-WinEvent -FilterHashtable @{ LogName = 'System'; Level = 2; StartTime = (Get-Date).Date.AddDays(-1) } -ErrorAction SilentlyContinue)
$top = $ev | Group-Object ProviderName | Sort-Object Count -Descending | Select-Object -First 5 | ForEach-Object { "$($_.Name) x$($_.Count)" }
Add-Item 'errors' $(if ($ev.Count -gt 50) { 'WARN' } else { 'OK' }) $(if ($top) { $top } else { 'no errors since yesterday' })
$report | ConvertTo-Json -Depth 4 | Set-Content $Out -Encoding utf8
if ($report.Items.Values.Status -contains 'WARN') { exit 1 } else { exit 0 }
~~~

~~~powershell
pwsh -NoProfile -File .\health.ps1; "exit $LASTEXITCODE"
$j = Get-Content (Get-ChildItem .\health_*.json)[0].FullName -Raw | ConvertFrom-Json
$j.Items.PSObject.Properties.Name -join ','
$j.Items.disks.Status
~~~

~~~text الناتج (7.7 و 5.1، من نافذة عادية؛ اسم الكاميرا ومصادر الـ errors متغيّرة)
WARN  disks: E: 1% free
OK    defender: signatures 0 days old
SKIP  bitlocker: skipped: needs admin
WARN  devices: Camera: Lab Virtual Cam
OK    startup: 13 startup entries
OK    errors: Service Control Manager x5; Microsoft-Windows-DistributedCOM x3
exit 1
disks,defender,bitlocker,devices,startup,errors
WARN
~~~

**قراءة الناتج:** جهاز التجربة مش «سليم» فالـ done بتاع «كله OK والكود ٠» ماتحققش، وده صح: E: فاضل فيه ١٪ فعلًا، وفيه كاميرا افتراضية (برنامج كاميرا اتشال وساب الـ driver بتاعه) حالتها Error. بـ [[-MinFreePct 0]] بند الديسكات بقى [[OK    disks: all healthy, enough space]]، والكود فضل ١ بسبب الكاميرا بس. يعني كل بند بيأثر على الكود لوحده.

**كل جزء بيعمل إيه:**
- [[Add-Item]]: بيكتب البند في الـ hashtable وبيطبع سطره في نفس الوقت، فالشاشة والـ JSON عمرهم ما يختلفوا.
- [[[ordered]]]: البنود تفضل بنفس ترتيبها في الـ JSON.
- كل بند جوه [[try]] لوحده: لو Defender مش موجود (antivirus تاني متسطّب) بيبقى SKIP والباقي يكمّل.
- BitLocker بيتفحص بـ [[$isAdmin]] قبل الأمر، فمفيش أحمر: [[skipped: needs admin]].
- [[Get-PnpDevice -Status ERROR]]: الأجهزة اللي عليها علامة صفرا في Device Manager.
- [[$report.Items.Values.Status -contains 'WARN']]: member enumeration بيجيب Status من كل البنود في لستة.

**الغلطة الشائعة:** تفحص الكود بـ [[| Select-Object -First 1]] على ناتج [[powershell -File]]: في 5.1 ده بيقفل البرنامج قبل ما يخلص، و [[$LASTEXITCODE]] بيطلع [[-1]] بدل الكود الحقيقي (اتشاف في التجربة). خزّن الناتج كله في متغير الأول.` },
        { lvl: 'متوسط', t: R`مسجّل الأداء`, what: R`سكربت بيسجّل المعالج والرام والديسك بـ [[Get-Counter]] كل ٥ ثواني لمدة بتحددها في CSV، ولما المعالج يعدّي حد يزوّد في ملف تاني أكبر ٥ برامج ساعتها. من درس Get-Counter ودرس Measure-Command.`, done: R`عدد الصفوف بيساوي المدة على ٥، وملف البرامج فيه صفوف بس في الأوقات اللي الحد اتعدّى فيها (شغّل build أو فيديو تقيل تجرّب)، وتقدر تفتح الـ CSV في Excel وترسمه.`, sol: R`**هتشوف إيه:** سطر لكل قراية على الشاشة، و [[perf.csv]] فيه صف لكل قراية، و [[perf-top.csv]] بيتعمل بس لما المعالج يعدّي الحد.

~~~powershell
# perf-log.ps1
param([int]$Seconds = 60, [int]$Every = 5, [double]$CpuLimit = 80,
      [string]$Csv = (Join-Path $PSScriptRoot 'perf.csv'), [string]$TopCsv = (Join-Path $PSScriptRoot 'perf-top.csv'))
$counters = '\Processor(_Total)\% Processor Time', '\Memory\Available MBytes', '\PhysicalDisk(_Total)\% Disk Time'
$n = [math]::Max(1, [int]($Seconds / $Every))
$csvArgs = @{ Encoding = 'utf8'; Append = $true }
if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
Get-Counter $counters -SampleInterval $Every -MaxSamples $n | ForEach-Object {
    $v = $_.CounterSamples
    $row = [pscustomobject]@{ Time = $_.Timestamp.ToString('HH:mm:ss'); CPU = [math]::Round($v[0].CookedValue, 1); FreeMB = [math]::Round($v[1].CookedValue); DiskPct = [math]::Round($v[2].CookedValue, 1) }
    $row | Export-Csv -Path $Csv @csvArgs
    if ($row.CPU -gt $CpuLimit) {
        Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 |
            ForEach-Object { [pscustomobject]@{ Time = $row.Time; CPU = $row.CPU; Process = $_.ProcessName; CpuSeconds = [math]::Round($_.CPU) } } |
            Export-Csv -Path $TopCsv @csvArgs
    }
    "$($row.Time) cpu=$($row.CPU) free=$($row.FreeMB)MB disk=$($row.DiskPct)%"
}
~~~

~~~powershell
pwsh -NoProfile -File .\perf-log.ps1 -Seconds 6 -Every 2 -CpuLimit 1000
'perf rows: ' + @(Import-Csv .\perf.csv).Count + '; top file exists: ' + (Test-Path .\perf-top.csv)
Remove-Item .\perf.csv
pwsh -NoProfile -File .\perf-log.ps1 -Seconds 4 -Every 2 -CpuLimit -1 | Out-Null
'perf rows: ' + @(Import-Csv .\perf.csv).Count + '; top rows: ' + @(Import-Csv .\perf-top.csv).Count
~~~

~~~text الناتج (7.7 و 5.1؛ الأرقام متغيّرة)
14:02:11 cpu=12.4 free=11204MB disk=3.1%
14:02:13 cpu=9.8 free=11198MB disk=0.6%
14:02:15 cpu=15.2 free=11190MB disk=1.4%
perf rows: 3; top file exists: False
perf rows: 2; top rows: 10
~~~

**قراءة الناتج:** ٦ ثواني على ٢ = ٣ صفوف، وبحد ١٠٠٠٪ (مستحيل) ملف البرامج ماتعملش خالص. وبحد [[-1]] (أي قراية بتعدّيه) القرايتين عدّوا، فالملف فيه ٢ × ٥ = ١٠ صفوف، أعمدتهم [[Time,CPU,Process,CpuSeconds]]. كده اتجرب الشرط في الاتجاهين من غير ما نشغّل حاجة تقيلة. على جهازك: شغّله بالقيم الافتراضية (دقيقة كل ٥ ثواني = ١٢ صف) وانت بتعمل build أو بتشغّل فيديو.

**كل جزء بيعمل إيه:**
- [[$n = [math]::Max(1, ...)]]: عدد القرايات = المدة على الفترة، ومش أقل من واحدة.
- [[-Append]]: كل قراية بتتكتب أول ما تيجي، فلو قفلت السكربت في النص الملف فيه اللي اتقرا لحد دلوقتي. ودي ميزة [[ForEach-Object]] بعد [[Get-Counter]]: القرايات بتعدّي واحدة واحدة مش بعد ما الدقيقة تخلص.
- [[Sort-Object CPU]]: [[CPU]] في [[Get-Process]] = ثواني معالج من ساعة ما البرنامج قام (مش النسبة دلوقتي)، فده «أكتر برامج استهلكت»، تقريب كويس ومن غير أدمن.
- الـ splat بيحط [[-NoTypeInformation]] في 5.1 بس.

**الغلطة الشائعة:** تقرا [[\PhysicalDisk(_Total)\% Disk Time]] كنسبة من ١٠٠: ممكن تعدّي ١٠٠ على الديسكات السريعة لأنها بتحسب الطلبات اللي شغالة مع بعض. استخدمها للمقارنة بين الأوقات مش كرقم مطلق.` },
        { lvl: 'كبير', t: R`فحص الأمان الأسبوعي`, what: R`[[weekly-check.ps1]]: بيرفع نفسه أدمن لو محتاج، ويحدّث تعريفات Defender ويشيك حالته، ويشيك BitLocker، ويقارن البرامج اللي بتقوم مع ويندوز بلقطة الأسبوع اللي فات، ويلخّص errors الأسبوع من Event Log، ويشيك صحة الديسكات والحرارة. وقبل أي خطوة بتغيّر حاجة بيعمل نقطة استرجاع بـ [[New-SafePoint]]. كله جوه [[Start-Transcript]] و [[try / catch]] لكل بند، ويكتب تقرير JSON بالتاريخ، ومتسجّل مهمة أسبوعية. من الوحدة دي و «سكربتات زي المحترفين» و «ملفات البيانات والجدولة».`, done: R`بند بيفشل (مثلًا BitLocker مش متاح على الجهاز) بيتكتب في التقرير والباقي بيكمّل، والتقرير بيقول إيه اتغيّر عن الأسبوع اللي فات (برنامج startup جديد مثلًا)، و [[-WhatIf]] مبيعملش نقطة ولا بيحدّث حاجة، والتشغيل مرتين في نفس اليوم مبيبوّظش اللقطة، والكود ٠ لو كله سليم و ١ لو فيه تحذير.`, ext: R`زوّد مقارنة تقارير JSON بتاعة آخر ٤ أسابيع في جدول واحد، وإشعار بأهم تحذير بس، وخلّي الحدود (عمر التعريفات، الحرارة، المساحة) تيجي من config.json.`, sol: R`**هتشوف إيه:** ٥ سطور (defender و bitlocker و startup و errors و disks) بحالة كل بند، وملف JSON بتاريخ النهارده، وملف transcript، والكود ٠ لو كله سليم و ١ لو فيه WARN أو FAIL. ومع [[-WhatIf]] نفس الفحص بس من غير نقطة استرجاع ولا تحديث ولا تغيير في اللقطة.

~~~powershell
# weekly-check.ps1
[CmdletBinding(SupportsShouldProcess)]
param([string]$StateDir, [switch]$NoElevate)
$dry = [bool]$WhatIfPreference   # -WhatIf بتاع السكربت، نمسكه مرة واحدة
$WhatIfPreference = $false       # ونقفله عشان ميتسرّبش لكل أمر جوه
if (-not $StateDir) { $StateDir = Join-Path $PSScriptRoot 'weekly' }
$isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $isAdmin -and -not $NoElevate -and -not $dry) {
    Start-Process (Get-Process -Id $PID).Path -Verb RunAs -ArgumentList '-NoProfile', '-File', ('"{0}"' -f $PSCommandPath), '-StateDir', ('"{0}"' -f $StateDir)
    exit
}
New-Item -ItemType Directory $StateDir -Force | Out-Null
$stamp = Get-Date -Format 'yyyy-MM-dd'
Start-Transcript -Path (Join-Path $StateDir ("weekly_{0:yyyyMMdd-HHmmss-fff}.log" -f (Get-Date))) | Out-Null
$report = [ordered]@{ Date = (Get-Date).ToString('s'); Admin = $isAdmin; DryRun = $dry; Items = [ordered]@{} }
function Set-Item2([string]$n, [string]$s, $d) { $report.Items[$n] = [ordered]@{ Status = $s; Detail = $d }; Write-Host ('{0,-5} {1}: {2}' -f $s, $n, ($d -join '; ')) }
function New-SafePoint {
    [CmdletBinding(SupportsShouldProcess)] param([string]$Description)
    if ($PSCmdlet.ShouldProcess($Description, 'Create system restore point')) { Checkpoint-Computer -Description $Description -RestorePointType MODIFY_SETTINGS -ErrorAction Stop }
}
try {
    # 1) Defender: التحديث تغيير، فقبله نقطة استرجاع
    try {
        if ($isAdmin) {
            New-SafePoint "weekly-check $stamp" -WhatIf:$dry
            if ($dry) { Write-Host 'What if: Update-MpSignature' } else { Update-MpSignature -ErrorAction Stop }
        }
        $mp = Get-MpComputerStatus -ErrorAction Stop
        $st = if ($mp.RealTimeProtectionEnabled -and $mp.AntivirusSignatureAge -le 3) { 'OK' } else { 'WARN' }
        Set-Item2 'defender' $st "realtime=$($mp.RealTimeProtectionEnabled), signatures $($mp.AntivirusSignatureAge)d$(if (-not $isAdmin) { ' (update skipped: needs admin)' })"
    } catch { Set-Item2 'defender' 'FAIL' $_.Exception.Message }
    # 2) BitLocker
    try {
        if (-not $isAdmin) { Set-Item2 'bitlocker' 'SKIP' 'needs admin' }
        else { $b = Get-BitLockerVolume -MountPoint C: -ErrorAction Stop; Set-Item2 'bitlocker' $(if ($b.ProtectionStatus -eq 'On') { 'OK' } else { 'WARN' }) "C: $($b.ProtectionStatus)" }
    } catch { Set-Item2 'bitlocker' 'FAIL' $_.Exception.Message }
    # 3) البرامج اللي بتقوم مع ويندوز مقارنة باللقطة اللي فاتت
    try {
        $snapFile = Join-Path $StateDir 'startup-last.json'
        $now = @((Get-CimInstance Win32_StartupCommand).Name | Sort-Object -Unique)
        if (Test-Path $snapFile) {
            $old = @(Get-Content $snapFile -Raw | ConvertFrom-Json | ForEach-Object { $_ })
            $added = @($now | Where-Object { $_ -notin $old }); $removed = @($old | Where-Object { $_ -notin $now })
            $d = @(); if ($added) { $d += "new: $($added -join ', ')" }; if ($removed) { $d += "removed: $($removed -join ', ')" }
            if ($d) { Set-Item2 'startup' 'WARN' $d } else { Set-Item2 'startup' 'OK' "no change ($($now.Count) entries)" }
        } else { Set-Item2 'startup' 'OK' "first snapshot ($($now.Count) entries)" }
        if ($dry) { Write-Host "What if: save startup snapshot to $snapFile" } else { ConvertTo-Json -InputObject $now | Set-Content $snapFile }
    } catch { Set-Item2 'startup' 'FAIL' $_.Exception.Message }
    # 4) errors الأسبوع
    try {
        $ev = @(Get-WinEvent -FilterHashtable @{ LogName = 'System'; Level = 2; StartTime = (Get-Date).AddDays(-7) } -ErrorAction SilentlyContinue)
        Set-Item2 'errors' $(if ($ev.Count -gt 300) { 'WARN' } else { 'OK' }) "$($ev.Count) errors in 7 days"
    } catch { Set-Item2 'errors' 'FAIL' $_.Exception.Message }
    # 5) الديسكات
    try {
        $bad = @(Get-PhysicalDisk | Where-Object HealthStatus -ne 'Healthy')
        $temp = if ($isAdmin) { (Get-PhysicalDisk | Get-StorageReliabilityCounter | ForEach-Object { "$($_.Temperature)C" }) -join ',' } else { 'temperature needs admin' }
        Set-Item2 'disks' $(if ($bad) { 'WARN' } else { 'OK' }) "$(@(Get-PhysicalDisk).Count) disks healthy=$(-not $bad), $temp"
    } catch { Set-Item2 'disks' 'FAIL' $_.Exception.Message }
} finally {
    $out = Join-Path $StateDir "weekly_$stamp.json"
    $report | ConvertTo-Json -Depth 4 | Set-Content $out
    Stop-Transcript | Out-Null
}
if ($report.Items.Values.Status -match 'WARN|FAIL') { exit 1 } else { exit 0 }
~~~

~~~text الناتج (7.7 و 5.1، من نافذة عادية بـ -NoElevate)
تشغيل 1:
OK    defender: realtime=True, signatures 0d (update skipped: needs admin)
SKIP  bitlocker: needs admin
OK    startup: first snapshot (13 entries)
OK    errors: 146 errors in 7 days
OK    disks: 2 disks healthy=True, temperature needs admin
exit 0

تشغيل 2 (نفس اليوم):
OK    startup: no change (13 entries)
exit 0

تشغيل 3 (بعد ما غيّرنا اللقطة بإيدنا: شلنا اسم وزوّدنا LabOldApp):
WARN  startup: new: LabChat; removed: LabOldApp
exit 1

-WhatIf:
OK    startup: no change (13 entries)
What if: save startup snapshot to C:\Users\student\scripts\weekly\startup-last.json
exit 0
(اللقطة بعدها لسه فيها 13 اسم)

الملفات: startup-last.json, weekly_2026-12-23.json, weekly_20261223-140512-381.log
~~~

**كل جزء بيعمل إيه:**
- **[[$dry]] وقفل [[$WhatIfPreference]]:** ده أهم سطرين، وجم من مشاكل ظهرت فعلًا في التجربة. أول نسخة سابت [[-WhatIf]] شغال جوه السكربت، وده عمل ٣ حاجات: (١) [[ForEach-Object Name]] نفسه بيحترم [[-WhatIf]]، فطبع What if لكل برنامج ([[Retrieve the value for property 'Name']]) ورجّع **صفر** أسامي، فالتقرير قال إن الـ ١٣ برنامج «اتشالوا». (٢) تحميل موديول Storage طبع سطور [[New Alias]] و [[Remove CimSession]]. (٣) في 7.7 [[Get-MpComputerStatus]] بيتحمّل عن طريق جلسة Windows PowerShell مخفية، ومع [[-WhatIf]] الموديول ماتحمّلش ورجّع null. الحل: نمسك [[-WhatIf]] في [[$dry]] ونقفله، ونبعته صراحة بس للحاجات اللي بتغيّر ([[New-SafePoint -WhatIf:$dry]] والتحديث وحفظ اللقطة).
- **[[(Get-CimInstance ...).Name]] بدل [[ForEach-Object Name]]:** member enumeration مبيسألش [[ShouldProcess]]. في التجربة تحت [[-WhatIf]]: [[ForEach-Object Name]] رجّع ٠، و [[.Name]] رجّع ١٣.
- **[[ConvertFrom-Json | ForEach-Object { $_ }]]:** في 5.1 [[ConvertFrom-Json]] بيرجّع الـ array ككائن واحد، فـ [[@(...)]] كان بيبقى عنصر واحد جواه array، والتقرير طبع [[removed: System.Object[]]] (اتشاف في 5.1). [[ForEach-Object { $_ }]] بيفرد الـ array.
- **الرفع لأدمن:** [[Start-Process -Verb RunAs]] بنفس الـ exe اللي شغال ([[(Get-Process -Id $PID).Path]]) والمسارات بين علامات تنصيص عشان المسافات، وبعدها [[exit]]. في التجربة [[Start-Process]] كان function مزيّفة بتطبع الأمر بس، وطبعت [[-Verb RunAs -ArgumentList -NoProfile -File "C:\...\weekly-check.ps1" -StateDir "C:\...\weekly"]]. نافذة UAC الحقيقية من التوثيق.
- **[[try]] لكل بند + [[finally]]:** بند بيفشل بيتكتب FAIL والباقي يكمّل، والتقرير والـ transcript بيتقفلوا حتى لو حصل error برّه البنود.
- **[[-fff]] في اسم الـ transcript:** تشغيلتين في نفس الثانية مايكتبوش على نفس الملف.

**من التوثيق (ماتشغّلش):** الجزء الأدمن كله (نقطة الاسترجاع، [[Update-MpSignature]]، BitLocker، الحرارة). والتسجيل كمهمة أسبوعية (من Terminal أدمن):

~~~powershell
$a = New-ScheduledTaskAction -Execute 'pwsh.exe' -Argument '-NoProfile -File "C:\Users\student\scripts\weekly-check.ps1"'
$t = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Friday -At 8pm
$p = New-ScheduledTaskPrincipal -UserId 'SYSTEM' -RunLevel Highest
Register-ScheduledTask -TaskName 'LabWeeklyCheck' -Action $a -Trigger $t -Principal $p
~~~

المهمة بتشتغل كـ SYSTEM فمش محتاجة الرفع (السكربت بيلاقي [[$isAdmin]] بـ [[True]]).

**الغلطة الشائعة:** تثق إن [[-WhatIf]] على سكربت «آمن» يعني «بيقرا عادي ومبيكتبش»: هو بيتسرّب لأوامر القراية كمان وبيغيّر نتايجها، فالتقرير اللي طالع من [[-WhatIf]] ممكن يبقى غلط.` },
        { lvl: 'فكرة', t: R`عدّة الصيانة بتاعتك`, what: R`اختار المشاكل اللي بتحصلك انت فعلًا (الجهاز تقيل، الديسك بيتملي، الواي فاي بيفصل، الجهاز بيعمل restart لوحده) وابني لكل واحدة أمر تشخيص بيقولك السبب المحتمل من الأرقام والأحداث، مش بس بيطبع جداول. انت اللي بتقرر الأوامر والحدود.`, done: R`كل أمر بيطبع جملة واحدة بالنتيجة (زي «الرام الفاضية أقل من 10٪ وأكبر برنامج chrome»)، وبعدها التفاصيل، ومفيش أمر بيغيّر حاجة في الجهاز من غير [[-Confirm]] أو [[-WhatIf]].`, ext: R`اجمعهم في موديول بـ [[Get-Help]] لكل أمر، وزوّد أمر «fix» لكل مشكلة بيعمل نقطة استرجاع الأول، وخلّي واحد صاحبك يجرّبه على جهازه ويقولك إيه اللي مفهمهوش.`, sol: R`**هتشوف إيه:** ٣ أوامر تشخيص، كل واحد بيطبع جملة واحدة بالنتيجة وبعدها التفاصيل، ومفيش ولا أمر فيهم بيغيّر حاجة.

~~~powershell
# diag.ps1  (حمّله بـ . .\diag.ps1)
function Get-SlowReason {
    $os = Get-CimInstance Win32_OperatingSystem
    $freePct = [math]::Round($os.FreePhysicalMemory / $os.TotalVisibleMemorySize * 100)
    $samples = (Get-Counter '\Processor(_Total)\% Processor Time' -SampleInterval 1 -MaxSamples 3).CounterSamples.CookedValue
    $cpu = [math]::Round(($samples | Measure-Object -Average).Average)
    $topMem = Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 1
    $line = if ($freePct -lt 10) { "الرام الفاضية $freePct% بس، وأكبر برنامج $($topMem.ProcessName)" }
            elseif ($cpu -gt 80) { "المعالج مشغول $cpu% في المتوسط" }
            else { "الرام ($freePct% فاضي) والمعالج ($cpu%) مش السبب دلوقتي" }
    $line
    [pscustomobject]@{ FreeRamPct = $freePct; CpuAvg = $cpu; TopMemProcess = $topMem.ProcessName; TopMemMB = [math]::Round($topMem.WorkingSet64 / 1MB) }
}
function Get-DiskReason([int]$MinFreePct = 10) {
    $vols = Get-Volume | Where-Object { $_.DriveLetter -and $_.DriveType -eq 'Fixed' -and $_.Size -gt 0 } |
        Select-Object DriveLetter, @{ n = 'FreePct'; e = { [math]::Round($_.SizeRemaining / $_.Size * 100, 1) } }, @{ n = 'FreeGB'; e = { [math]::Round($_.SizeRemaining / 1GB, 1) } }
    $worst = $vols | Sort-Object FreePct | Select-Object -First 1
    if ($worst.FreePct -lt $MinFreePct) { "الدرايف $($worst.DriveLetter): فاضل فيه $($worst.FreePct)% ($($worst.FreeGB) GB)" } else { "كل الدرايفات فيها أكتر من $MinFreePct% فاضي" }
    $vols
}
function Get-RestartReason([int]$Days = 30) {
    $e = @(Get-WinEvent -FilterHashtable @{ LogName = 'System'; Id = 1074, 41, 6008; StartTime = (Get-Date).AddDays(-$Days) } -ErrorAction SilentlyContinue)
    $unexpected = @($e | Where-Object Id -in 41, 6008)
    if ($unexpected) { "الجهاز قفل فجأة $($unexpected.Count) مرة في آخر $Days يوم، آخرها $($unexpected[0].TimeCreated.ToString('yyyy-MM-dd'))" }
    elseif ($e) { "كل مرات القفل في آخر $Days يوم ($($e.Count)) كانت مطلوبة" } else { "مفيش قفل في آخر $Days يوم" }
    $e | Group-Object Id | Select-Object Count, Name
}
~~~

~~~text أول سطر من كل أمر (7.7 و 5.1؛ الأرقام متغيّرة)
الرام (38% فاضي) والمعالج (12%) مش السبب دلوقتي
الدرايف E: فاضل فيه 1% (9.9 GB)
الجهاز قفل فجأة 6 مرة في آخر 30 يوم، آخرها 2026-12-14
~~~

**ده مثال لحل واحد، والفكرة إنك تختار مشاكلك انت.** كل function بتطلّع الجملة الأول، وبعدها كائن أو جدول بالتفاصيل، فتقدر تكتب [[(Get-DiskReason)[0]]] للجملة بس، أو [[Get-DiskReason | Select-Object -Skip 1]] للتفاصيل. والحدود ([[10]] و [[80]]) انت اللي بتحددها حسب جهازك.

**المشكلة اللي ظهرت في أول تشغيل:** [[[math]::Round((Get-Counter ...).CounterSamples.CookedValue | Measure-Object -Average | ...)]] طلّع [[Missing ')' in method call.]] في الاتنين، لأن الـ pipe ممنوع جوه arguments بتاعة method من غير قوس. الحل: الـ pipeline في سطر لوحده في متغير ([[$samples]])، أو قوس حوالين الـ pipeline كلها.

**التأكد إن مفيش حاجة بتتغيّر:** [[Select-String -Path .\diag.ps1 -Pattern 'Remove-|Set-|Stop-|Restart-Computer|Clear-']] رجّع ولا سطر. لو زوّدت أمر بيصلّح (زي تنضيف TEMP)، اعمله function منفصلة بـ [[SupportsShouldProcess]] واطلب [[-Confirm]].

**الغلطة الشائعة:** أوامر تشخيص بتطبع جداول بس: انت هتفضل تقرا أرقام وتفكر كل مرة. الجملة الأولى هي اللي بتحوّل الأرقام لقرار.` },
      ],
      items: [
        {
          cmd: "Get-PhysicalDisk",
          title: "صحة الهارد ونوعه (SSD ولا HDD)",
          desc: R`[[Get-PhysicalDisk]] بيعرض الديسكات الحقيقية في الجهاز: نوعها (SSD ولا HDD)، وبتتوصل إزاي (NVMe أو SATA أو USB)، وحالتها الصحية حسب الديسك نفسه. و [[Get-StorageReliabilityCounter]] بيطلّع أرقام أعمق: الحرارة، ونسبة استهلاك الـ SSD، والأخطاء، وساعات التشغيل.

الأعمدة: [[FriendlyName]] الموديل، و [[MediaType]] ([[SSD]] أو [[HDD]] أو [[Unspecified]] لو ويندوز مش عارف)، و [[BusType]] ([[NVMe]] الأسرع، و [[SATA]]، و [[USB]] للخارجي)، و [[HealthStatus]] ([[Healthy]] أو [[Warning]] أو [[Unhealthy]]). و [[@{ n = "GB"; e = { [int]($_.Size / 1GB) } }]] عمود محسوب (درس Get-CimInstance) بالحجم بالجيجا، و [[[int]]] بيقرّب لرقم صحيح.

[[Get-StorageReliabilityCounter]] بياخد الديسكات من الـ pipeline: [[Temperature]] بالسيلزيوس، و [[Wear]] نسبة ما اتصرف من عمر الـ SSD المتوقع (0 جديد، و 100 خلص عمره المتوقع)، و [[ReadErrorsTotal]] و [[WriteErrorsTotal]] أخطاء، و [[PowerOnHours]] ساعات التشغيل. ده محتاج Terminal أدمن، وبعض الديسكات (خصوصًا USB) مش بتدّي الأرقام دي فبتطلع فاضية.

[[Get-Disk]] الديسكات بالـ [[Number]] اللي بتستخدمه في الأوامر، و [[PartitionStyle]] ([[GPT]] الحديث أو [[MBR]] القديم). و [[Get-Partition]] التقسيمات اللي على كل ديسك وحرف كل واحدة ونوعها، و [[Get-Volume]] الـ volumes بالمساحة الفاضية، و [[Where-Object DriveLetter]] اللي ليها حرف بس (تقرير المساحة بطريقة شغالة على كل الأنظمة في درس disk-report.ps1). الموديول [[Storage]] جاي مع ويندوز وشغال في 5.1 و 7 (جربته على 7.6)، والعرض من غير أدمن ما عدا الـ reliability. وأداة الديسكات الكاملة من CMD في درس «diskpart» في تاب «CMD»، وفحص نظام الملفات في درس «chkdsk» هناك.`,
          example: R`Get-PhysicalDisk | Select-Object FriendlyName, MediaType, BusType, HealthStatus, @{ n = "GB"; e = { [int]($_.Size / 1GB) } }
Get-PhysicalDisk | Get-StorageReliabilityCounter | Select-Object DeviceId, Temperature, Wear, ReadErrorsTotal, WriteErrorsTotal, PowerOnHours
Get-Disk | Select-Object Number, FriendlyName, BusType, PartitionStyle, HealthStatus
Get-Partition | Select-Object DiskNumber, PartitionNumber, DriveLetter, Type, @{ n = "GB"; e = { [math]::Round($_.Size / 1GB, 1) } }
Get-Volume | Where-Object DriveLetter | Select-Object DriveLetter, FileSystem, HealthStatus, @{ n = "FreeGB"; e = { [int]($_.SizeRemaining / 1GB) } }, @{ n = "GB"; e = { [int]($_.Size / 1GB) } }`,
          try: R`اعرف الهارد اللي عندك SSD ولا HDD وصحته، وأنهي ديسك عليه C:، ولو تقدر تفتح Terminal أدمن شوف الحرارة والـ Wear.`,
          practice: [
            { lvl: 'سريع', t: R`[[Get-Partition -DriveLetter C | Get-Disk | Select-Object Number, FriendlyName, BusType, IsBoot]]`, done: R`سطر واحد بالديسك اللي عليه C: ونوع توصيله ([[NVMe]] أو [[SATA]])، و [[IsBoot]] بـ [[True]]، ونفس الاسم موجود في [[Get-PhysicalDisk]]. شغال من غير أدمن.`, sol: R`~~~powershell
Get-Partition -DriveLetter C | Get-Disk | Select-Object Number, FriendlyName, BusType, IsBoot
Get-PhysicalDisk | Select-Object DeviceId, FriendlyName, BusType, MediaType, HealthStatus
~~~

~~~text الناتج (7.7 و 5.1 نفس الشكل؛ اسم الديسك متغيّر)
Number FriendlyName BusType IsBoot
------ ------------ ------- ------
     0 LAB NVMe 1TB NVMe      True

DeviceId FriendlyName  BusType MediaType HealthStatus
-------- ------------  ------- --------- ------------
1        LAB NVMe 512G NVMe    SSD       Healthy
0        LAB NVMe 1TB  NVMe    SSD       Healthy
~~~

**ليه بيشتغل:** [[Get-Partition -DriveLetter C]] بيجيب التقسيمة اللي عليها C:، والـ pipe لـ [[Get-Disk]] بيطلع الديسك اللي التقسيمة دي جواه (الـ cmdlet بياخد التقسيمة كـ input ويعرف رقم الديسك منها). [[IsBoot]] بـ [[True]] معناه إن ده الديسك اللي الويندوز بيقوم منه. و [[Get-PhysicalDisk]] بيوصف نفس الديسكات من ناحية الهاردوير (نوعه SSD ولا HDD وصحته)، والاسم واحد في الاتنين. على جهاز التجربة كان فيه ديسكين NVMe والاتنين [[Healthy]]، واتأكدنا إن الاسم بتاع ديسك C: موجود في [[Get-PhysicalDisk]] بـ [[Where-Object FriendlyName -eq]] ورجّع [[True]].

**الغلطة الشائعة:** تفتكر رقم [[Number]] في [[Get-Disk]] هو نفسه ترتيب السطور في [[Get-PhysicalDisk]]: الترتيب في الناتج مش مضمون (هنا ديسك 1 طلع الأول). اربط بالرقم ([[DeviceId]] = [[Number]]) أو بالاسم، مش بمكان السطر.` },
            { lvl: 'تطبيق', t: R`[[disk-health.ps1]]: لكل ديسك HealthStatus، ولكل volume ليه حرف نسبة الفاضي، ويطبع تحذير لو ديسك مش [[Healthy]] أو volume أقل من ١٠٪، ويخرج بـ [[exit 1]] لو فيه أي تحذير.`, done: R`على جهاز سليم [[$LASTEXITCODE]] = ٠ ومفيش تحذير. ولو غيّرت الحد مؤقتًا لـ ٩٩٪ بيطبع تحذير لكل درايف والكود ١، فتعرف إن الشرط شغال قبل ما تحتاجه بجد.`, sol: R`~~~powershell
# disk-health.ps1
param([int]$MinFreePct = 10)
$warn = 0
foreach ($pd in Get-PhysicalDisk) {
    if ($pd.HealthStatus -ne 'Healthy') { Write-Warning "disk $($pd.DeviceId) is $($pd.HealthStatus)"; $warn++ }
}
foreach ($v in Get-Volume | Where-Object { $_.DriveLetter -and $_.DriveType -eq 'Fixed' -and $_.Size -gt 0 }) {
    $pct = [math]::Round($v.SizeRemaining / $v.Size * 100, 1)
    if ($pct -lt $MinFreePct) { Write-Warning "$($v.DriveLetter): only $pct% free"; $warn++ }
    else { "$($v.DriveLetter): $pct% free" }
}
if ($warn) { exit 1 } else { exit 0 }
~~~

~~~powershell
pwsh -NoProfile -File .\disk-health.ps1; "exit $LASTEXITCODE"
pwsh -NoProfile -File .\disk-health.ps1 -MinFreePct 99; "exit $LASTEXITCODE"
~~~

~~~text الناتج (7.7 و 5.1 نفس الأرقام)
D: 21.1% free
WARNING: E: only 1% free
C: 17.8% free
exit 1
WARNING: D: only 21.1% free
WARNING: E: only 1% free
WARNING: C: only 17.8% free
exit 1
~~~

**قراءة الناتج:** على جهاز التجربة الـ done بتاع «جهاز سليم = ٠» ماتحققش، والسبب حقيقي مش غلطة في السكربت: درايف E: كان فاضل فيه ١٪ بس فعلًا، فالسكربت قال كده وخرج بـ ١. ده بالظبط اللي السكربت معمول عشانه. على جهاز كل درايفاته فوق ١٠٪ هيطبع سطور «free» بس والكود ٠. وتشغيلة [[-MinFreePct 99]] حوّلت كل الدرايفات لتحذيرات، فاتأكدنا إن الشرط بيشتغل.

**ليه كده:** [[DriveLetter]] بيستبعد التقسيمات المخفية (Recovery و EFI) اللي ملهاش حرف، و [[DriveType -eq 'Fixed']] بيستبعد الفلاشات والـ DVD، و [[Size -gt 0]] بيحمي من القسمة على صفر. [[Write-Warning]] بيروح stream التحذيرات (رقم 3) مش الناتج، فلو حد عمل [[| Out-File]] للناتج مش هيلاقي التحذيرات فيه، ولو عايزهم معاه استخدم [[3>&1]].

**الغلطة الشائعة:** تكتب [[return 1]] بدل [[exit 1]]: [[return]] في سكربت بيرجّع رقم 1 كناتج بس، و [[$LASTEXITCODE]] بيفضل ٠، فـ Task Scheduler أو أي سكربت تاني مش هيعرف إن فيه مشكلة.` },
            { lvl: 'تحدي', t: R`زوّد على نفس السكربت [[Get-StorageReliabilityCounter]] (الحرارة والـ Wear)، ومن نافذة عادية امسك الرفض واطبع «temperature needs admin» بدل الأحمر، وكمّل باقي الفحص.`, done: R`من نافذة عادية بتطلع رسالتك بس، والـ error اللي مسكته رسالته [[Access to a CIM resource was not available to the client.]] ونوعه [[CimException]] (اتجرب على 7.7 و 5.1)، والكود مبيتغيّرش بسببه. ومن Terminal أدمن بيطلع رقم الحرارة.`, sol: R`~~~powershell
# الجزء اللي اتزوّد جوه loop الديسكات في disk-health.ps1
    try {
        $rc = $pd | Get-StorageReliabilityCounter -ErrorAction Stop
        "disk $($pd.DeviceId): temperature $($rc.Temperature) C, wear $($rc.Wear)%"
    } catch [Microsoft.Management.Infrastructure.CimException] {
        "disk $($pd.DeviceId): temperature needs admin"
    }
~~~

~~~powershell
# عشان تعرف نوع الـ error ورسالته قبل ما تكتب catch:
try { Get-PhysicalDisk | Select-Object -First 1 | Get-StorageReliabilityCounter -ErrorAction Stop } catch { $_.Exception.Message; $_.Exception.GetType().Name }
~~~

~~~text الناتج من نافذة عادية (7.7 و 5.1)
Access to a CIM resource was not available to the client.
CimException

disk 1: temperature needs admin
disk 0: temperature needs admin
D: 21.1% free
WARNING: E: only 1% free
C: 17.8% free
exit 1
~~~

**ليه بيشتغل:** من غير [[-ErrorAction Stop]] الرفض بيبقى non-terminating، يطبع أحمر ومايدخلش الـ catch. و [[catch [Microsoft.Management.Infrastructure.CimException]]] بيمسك نوع الرفض ده بس، فلو حصل error تاني مختلف هيظهر وانت هتعرف. الكود فضل ١ بسبب E: (زي التمرين اللي فات) مش بسبب الحرارة: الـ catch مبيزوّدش [[$warn]].

**من نافذة أدمن (من التوثيق، ماتشغّلش هنا لأن التجربة من غير أدمن):** نفس السكربت بيطبع سطر زي [[disk 0: temperature 38 C, wear 2%]] لكل ديسك. بعض الديسكات (خصوصًا USB أو كروت RAID) بترجّع [[Temperature]] صفر أو فاضي، وده معناه إن الديسك مبيبلّغش، مش إنه ساقع.

**الغلطة الشائعة:** [[catch { }]] فاضي من غير نوع: هيبلع أي مشكلة تانية (زي ديسك اتشال وانت بتقرا) وانت مش هتعرف.` },
          ],
          deep: {
            why: R`الجهاز بقى بطيء جدًا أو بيهنّج، أو لابتوب مستعمل عايز تعرف حالة الهارد فيه، أو قبل ما تشتري SSD تعرف الجهاز فيه NVMe ولا SATA، أو بتقرر تحط الـ backup فين. الأرقام دي بتقولك الديسك نفسه شايف إيه قبل ما يقع.`,
            how: R`[[HealthStatus]] جاي من تقييم الديسك نفسه (SMART)، وغالبًا مش بيتغير لـ Warning غير لما المشكلة تبقى قربت، فمتعتمدش عليه لوحده. [[Wear]] و [[ReadErrorsTotal]] بيدّوك صورة أبكر: Wear بيزيد ببطء مع الكتابة، ولو عدّى 80 أو 90 ابدأ جهّز البديل، وأخطاء قراية بتزيد معناها خلي الـ backup بتاعك جاهز.

[[Get-PhysicalDisk]] بيعرض الديسك الحقيقي، و [[Get-Disk]] بيعرضه كما ويندوز بيشوفه بالرقم اللي بتستخدمه في [[Clear-Disk]] و [[Initialize-Disk]] (الدرس الجاي)، و [[Get-Partition]] و [[Get-Volume]] اللي فوقيه. الحرف C: ممكن يبقى على ديسك، والـ System partition اللي بيبوّت منها على ديسك تاني (شوف الـ sol)، وده مهم قبل ما تشيل ديسك أو تمسحه.

[[MediaType Unspecified]] بيحصل مع بعض الكروت أو داخل الأجهزة الافتراضية، وساعتها [[BusType NVMe]] غالبًا يعني SSD.`,
            when: R`فحص دوري لصحة الهارد، أو قبل وبعد ما تنقل ويندوز لديسك جديد، أو لما الجهاز يبطّأ فجأة، أو لما تختار أنهي ديسك تمسح أو تفرمت.`,
            mistakes: R`تفتكر [[Healthy]] يعني الديسك هيعيش للأبد وتتجاهل الـ backup. أو تقرا [[Wear]] بالعكس (0 جديد). أو تخلط بين رقم الـ partition ورقم الديسك. أو تقسم [[Size]] على 1000 مرة تلات تقسيمات فتلاقي رقم مختلف عن ويندوز: ويندوز بيعرض بالـ 1024 ([[1GB]] في PowerShell). أو تستنى الـ reliability تشتغل من غير أدمن.`
          },
          teach: R`## الفكرة: الديسك من ٤ زوايا

ويندوز بيشوف التخزين على طبقات: **الديسك الحقيقي** (القطعة نفسها)، وفوقيه **التقسيمات** (partitions)، وفوقها **الـ volumes** اللي ليها حرف زي C:. كل سطر في المثال بيسأل عن طبقة. اتشغّلوا على PowerShell 7.6 من غير أدمن على لابتوب فيه ديسكين NVMe.

---

## ١. الديسكات الحقيقية

~~~powershell
Get-PhysicalDisk | Select-Object FriendlyName, MediaType, BusType, HealthStatus, @{ n = "GB"; e = { [int]($_.Size / 1GB) } }
~~~

~~~text الناتج
FriendlyName    MediaType BusType HealthStatus  GB
------------    --------- ------- ------------  --
HFM001TD3JX013N SSD       NVMe    Healthy      954
CT1000P3SSD8    SSD       NVMe    Healthy      932
~~~

| العمود | معناه |
|---|---|
| [[FriendlyName]] | اسم الموديل زي ما الشركة كاتباه، وبيه تدوّر على مواصفاته |
| [[MediaType]] | [[SSD]] أو [[HDD]] (فيه أسطوانة بتلف) أو [[Unspecified]] |
| [[BusType]] | التوصيلة: [[NVMe]] (الأسرع)، [[SATA]]، [[USB]] |
| [[HealthStatus]] | رأي الديسك في نفسه: [[Healthy]] أو [[Warning]] أو [[Unhealthy]] |

### العمود المحسوب [[@{ n = "GB"; e = { ... } }]]

مفيش عمود جاهز بالجيجا، فبنعمله: [[n]] اسمه (name)، و [[e]] الكود اللي يحسبه (expression)، و [[$_]] الديسك الحالي.

- [[$_.Size]] الحجم بالبايت: للديسك الأول [[1024209543168]].
- [[/ 1GB]] PowerShell فاهم [[1GB]] كرقم = 1024 × 1024 × 1024، فيطلع 953.87.
- [[[int]( )]] حوّله لرقم صحيح، فيطلع [[954]].

> ليه ديسك «1 تيرا» طلع 954؟ الشركة بتحسب الجيجا مليار بايت (1024 مليار بايت = 1024 «جيجا» عندها)، وويندوز بيقسم على 1024 تلات مرات. نفس البايتات، وحدة مختلفة.

و [[[int]]] بيقرّب لأقرب رقم، ولو الكسر نص بالظبط بيروح للرقم **الزوجي**: جربت [[[int]2.5]] طلع [[2]] و [[[int]3.5]] طلع [[4]].

---

## ٢. الحرارة والاستهلاك (أدمن)

~~~powershell
Get-PhysicalDisk | Get-StorageReliabilityCounter | Select-Object DeviceId, Temperature, Wear, ReadErrorsTotal, WriteErrorsTotal, PowerOnHours
~~~

الـ [[|]] بيبعت كل ديسك لـ [[Get-StorageReliabilityCounter]] اللي بيقرا عداداته:

| العمود | معناه |
|---|---|
| [[Temperature]] | حرارة الديسك دلوقتي بالسيلزيوس، والـ SSD العادي بيشتغل مرتاح تحت 70 |
| [[Wear]] | نسبة ما اتصرف من عمر الـ SSD: 0 جديد، 100 خلص عمره المتوقع |
| [[ReadErrorsTotal]] / [[WriteErrorsTotal]] | أخطاء قراية وكتابة |
| [[PowerOnHours]] | ساعات التشغيل من ساعة ما اتصنع |

من غير أدمن:

~~~text الناتج
Access to a CIM resource was not available to the client.
~~~

يعني لازم Terminal أدمن. وبعض الديسكات (خصوصًا USB) بتسيب الخانات دي فاضية.

---

## ٣. الديسكات بالأرقام

~~~powershell
Get-Disk | Select-Object Number, FriendlyName, BusType, PartitionStyle, HealthStatus
~~~

~~~text الناتج
Number FriendlyName    BusType PartitionStyle HealthStatus
------ ------------    ------- -------------- ------------
     0 CT1000P3SSD8    NVMe    GPT            Healthy
     1 HFM001TD3JX013N NVMe    GPT            Healthy
~~~

[[Number]] هو الرقم اللي أوامر زي [[Clear-Disk]] بتاخده (الدرس الجاي)، فلازم تعرف أنهي رقم أنهي ديسك. لاحظ إن الترتيب هنا غير ترتيب [[Get-PhysicalDisk]]. و [[PartitionStyle]] شكل جدول التقسيمات: [[GPT]] الحديث، أو [[MBR]] القديم.

---

## ٤. التقسيمات

~~~powershell
Get-Partition | Select-Object DiskNumber, PartitionNumber, DriveLetter, Type, @{ n = "GB"; e = { [math]::Round($_.Size / 1GB, 1) } }
~~~

نفس فكرة العمود المحسوب، بس [[[math]::Round(..., 1)]] بيسيب رقم واحد بعد العلامة، عشان التقسيمات الصغيرة متطلعش 0.

~~~text الناتج
DiskNumber PartitionNumber DriveLetter Type         GB
---------- --------------- ----------- ----         --
         0               1             Reserved   0.00
         0               2           C Basic    301.30
         0               3             Recovery   1.00
         0               4           D Basic    629.20
         1               1             System     0.30
         1               2             Reserved   0.00
         1               3           E Basic    953.60
~~~

| [[Type]] | معناه ولازم تلمسه ولا لأ |
|---|---|
| [[Basic]] | تقسيمة عادية ليها حرف |
| [[System]] | اللي الجهاز بيبوّت منها (EFI) |
| [[Recovery]] | أدوات إصلاح ويندوز |
| [[Reserved]] | مساحة صغيرة محجوزة لويندوز |

والمهم هنا: C على ديسك 0، بس تقسيمة [[System]] على ديسك **1**. يعني لو شلت ديسك 1، الجهاز غالبًا مش هيبوّت رغم إن ويندوز نفسه على ديسك 0.

---

## ٥. الـ volumes والمساحة الفاضية

~~~powershell
Get-Volume | Where-Object DriveLetter | Select-Object DriveLetter, FileSystem, HealthStatus, @{ n = "FreeGB"; e = { [int]($_.SizeRemaining / 1GB) } }, @{ n = "GB"; e = { [int]($_.Size / 1GB) } }
~~~

[[Where-Object DriveLetter]] يسيب اللي ليها حرف بس (من غير System و Recovery). و [[SizeRemaining]] الفاضي بالبايت، وبنحوّله جيجا بنفس الطريقة.

~~~text الناتج
DriveLetter FileSystem HealthStatus FreeGB  GB
----------- ---------- ------------ ------  --
          D NTFS       Healthy          59 629
          E NTFS       Healthy          49 954
          C NTFS       Healthy          45 301
~~~

[[FileSystem]] نظام الملفات: [[NTFS]] بتاع ويندوز.

---

## ٦. الطبقات التلاتة: [[Get-Disk]] و [[Get-Partition]] و [[Get-Volume]]

~~~powershell
$d = Get-Disk | Select-Object -First 1
"$($d.PartitionStyle) $($d.OperationalStatus)"
(Get-Partition -DiskNumber $d.Number | Measure-Object).Count -gt 0
(Get-Partition -DriveLetter C).Type
$v = Get-Volume -DriveLetter C
"$($v.DriveLetter) $($v.FileSystem) $($v.HealthStatus) free>0=$($v.SizeRemaining -gt 0)"
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
GPT Online
True
Basic
C NTFS Healthy free>0=True
~~~

| الأمر | الطبقة |
|---|---|
| [[Get-PhysicalDisk]] | الهارد نفسه كجهاز (الصحة والنوع)، الدرس ده |
| [[Get-Disk]] | الديسك زي ما ويندوز شايفه: رقمه و [[PartitionStyle]] ([[GPT]] في الأجهزة الجديدة، [[MBR]] القديم) و [[OperationalStatus]] |
| [[Get-Partition]] | الأقسام جوه الديسك، و [[-DriveLetter C]] القسم اللي عليه C. النوع [[Basic]] = قسم بيانات عادي |
| [[Get-Volume]] | اللي فوق القسم: نظام الملفات ([[NTFS]]) والمساحة الفاضية ([[SizeRemaining]]) و [[HealthStatus]] |

الترتيب ده هو اللي هتمشي بيه لو فلاشة مش ظاهرة: [[Get-Disk]] (الديسك موجود؟) ← [[Get-Partition]] (فيه قسم؟) ← [[Get-Volume]] (القسم مفرمت وليه حرف؟). الأحجام والسيريالات مش معروضة هنا عشان بيانات الجهاز.

---

## الخلاصة

| الطبقة | الأمر | بتعرف منه |
|---|---|---|
| الديسك الحقيقي | [[Get-PhysicalDisk]] | SSD ولا HDD، والتوصيلة، والصحة |
| صحة أعمق | [[Get-StorageReliabilityCounter]] | الحرارة والـ Wear (أدمن) |
| الديسك بالرقم | [[Get-Disk]] | الرقم و GPT أو MBR |
| التقسيمات | [[Get-Partition]] | فين C وفين System |
| الـ volumes | [[Get-Volume]] | المساحة الفاضية |

و [[Healthy]] مش ضمان؛ الـ backup هو الضمان.`,
          lines: [
            R`[[Get-PhysicalDisk]] بيجيب الديسكات الحقيقية (الهاردوير نفسه، مش C: و D:). [[FriendlyName]] الموديل، و [[MediaType]] SSD أو HDD، و [[BusType]] التوصيلة (NVMe أو SATA أو USB)، و [[HealthStatus]] تقييم الديسك لنفسه ([[Healthy]] أو [[Warning]] أو [[Unhealthy]]). وآخر حاجة calculated property: [[n]] اسم العمود و [[e]] بلوك بيتحسب لكل ديسك، بيقسم [[Size]] (بالبايت) على [[1GB]] والـ cast لـ int بيقرّب لأقرب رقم صحيح.`,
            R`الـ pipe بيبعت كل ديسك لـ [[Get-StorageReliabilityCounter]] اللي بيقرا عدادات الـ SMART بتاعته: [[Temperature]] بالسيليزي، و [[Wear]] نسبة الاستهلاك من عمر الـ SSD (0 جديد و 100 خلص عمره المتوقع)، والأخطاء في القراية والكتابة، و [[PowerOnHours]] ساعات التشغيل الكلية. محتاج ترمنال أدمن، وفيه أعمدة ممكن تطلع فاضية لو الـ driver مش بيوفرها.`,
            R`[[Get-Disk]] بيعرض نفس الديسكات بس من ناحية التخزين، وأهم عمود [[Number]]: ده الرقم اللي أوامر زي [[Clear-Disk]] و [[Initialize-Disk]] بتاخده، فبتعرف منه انهي رقم هو الفلاشة قبل ما تلمس حاجة. و [[PartitionStyle]] بيقولك جدول التقسيم [[GPT]] (الحديث) ولا [[MBR]] (القديم) ولا [[RAW]] (فاضي لسه).`,
            R`[[Get-Partition]] بيعرض كل تقسيمة على كل ديسك: [[DiskNumber]] و [[PartitionNumber]] بيحددوها، و [[DriveLetter]] الحرف لو ليها، و [[Type]] زي [[Basic]] (بيانات عادية) و [[System]] (تقسيمة الـ EFI اللي ويندوز بيقوم منها) و [[Recovery]]. التقسيمات من غير حرف دي بتاعة النظام، متمسحهاش. و [[Round(..., 1)]] بيسيب رقم بعد العلامة.`,
            R`[[Get-Volume]] بيعرض الـ volumes (التقسيمات بعد ما اتفرمتت)، و [[Where-Object DriveLetter]] بيسيب بس اللي ليها حرف لأن الخاصية فاضية للباقي. [[FileSystem]] زي NTFS أو exFAT، و [[SizeRemaining]] المساحة الفاضية بالبايت، فبعمودين محسوبين بنعرض الفاضي والكلي بالجيجا جنب بعض.`
          ],
          sol: R`جربتها على لابتوب فيه ديسكين NVMe. [[Get-PhysicalDisk]] طلع [[HFM001TD3JX013N  SSD  NVMe  Healthy  954]] و [[CT1000P3SSD8  SSD  NVMe  Healthy  932]]. و [[Get-StorageReliabilityCounter]] من غير أدمن رفض بـ [[Access to a CIM resource was not available to the client.]]، فالحرارة والـ Wear محتاجين Terminal أدمن.

و [[Get-Partition]] كشف حاجة مهمة: ديسك 0 عليه [[C]] (حوالي 301 جيجا) و [[D]] (حوالي 629) وتقسيمة [[Recovery]] و [[Reserved]]، لكن تقسيمة [[System]] (اللي ويندوز بيبوّت منها، حوالي 0.3 جيجا) على ديسك 1 جنب [[E]]. يعني لو شلت ديسك 1 أو مسحته، الجهاز غالبًا مش هيبوّت رغم إن ويندوز نفسه على ديسك 0. و [[Get-Volume]] طلع المساحة الفاضية: C فاضي فيه 48 من 301، و D فاضي 59 من 629، و E فاضي 49 من 954.`
        },
        {
          cmd: "Format-Volume / Clear-Disk",
          title: "امسح فلاشة USB وفرمتها من الترمنال",
          desc: R`الأوامر دي بتمسح فلاشة USB بالكامل (كل التقسيمات اللي عليها)، وتعمل عليها تقسيمة واحدة، وتفرمتها. مفيدة لما الفلاشة «بايظة»: حجمها ظاهر أصغر من الحقيقي، أو عليها تقسيمات من ISO لينكس قديم، أو Explorer مش راضي يفرمتها. والخطر حقيقي: رقم ديسك غلط = مسح الهارد بتاعك، فالمثال بيختار الديسك اللي على USB بس، ويوقف لو لقى أكتر من واحد، ويسألك قبل المسح.

[[Get-Disk | Where-Object BusType -eq USB]] الديسكات المتوصلة USB بس، و [[@( )]] حواليه بيخلي النتيجة array حتى لو عنصر واحد، فـ [[.Count]] تبقى صح. والسطر التاني بيعرض الرقم والاسم والحجم عشان تتأكد بعينك. و [[throw]] بيوقف السكربت برسالة لو مفيش فلاشة أو فيه أكتر من واحدة. و [[Read-Host]] بيسألك، ولو مكتبتش [[YES]] بالظبط، [[return]] بيخرج من غير ما يلمس حاجة.

[[Clear-Disk -RemoveData -RemoveOEM]] بيمسح كل التقسيمات ويرجّع الديسك «مش متهيأ» (RAW): [[-RemoveData]] لازم لو عليه بيانات، و [[-RemoveOEM]] لو عليه تقسيمات recovery من الشركة، و [[-Confirm:$false]] من غير سؤال تاني (احنا سألنا خلاص). [[Initialize-Disk -PartitionStyle MBR]] بيجهّزه تاني، و MBR أكتر توافق مع الأجهزة القديمة والتليفزيونات والعربيات (GPT للديسكات الأكبر من 2 تيرا). و [[New-Partition -UseMaximumSize -AssignDriveLetter]] تقسيمة واحدة بالمساحة كلها وحرف أوتوماتيك، والـ pipe لـ [[Format-Volume -FileSystem exFAT -NewFileSystemLabel "USB"]] بيفرمتها باسم يظهر في Explorer.

نظام الملفات: [[FAT32]] بيشتغل في كل حتة تقريبًا، بس مفيش ملف أكبر من 4 جيجا، وأدوات ويندوز تاريخيًا مش بتعمله على مساحة أكبر من 32 جيجا. [[exFAT]] من غير حد الـ 4 جيجا، ومقروء في ويندوز والماك ومعظم الأجهزة الحديثة، وده الأنسب لفلاشة. [[NTFS]] بتاع ويندوز (صلاحيات وملفات ضخمة)، والماك بيقراه من غير ما يكتب عليه.

كله محتاج Terminal أدمن، والموديول Storage شغال في 5.1 و 7. وملاحظة من التوثيق: [[-WhatIf]] مش بيشتغل مع [[Format-Volume]]، فمتعتمدش عليه للتجربة. ومن CMD نفس الشغل بـ [[diskpart]] (درس «diskpart» في تاب «CMD»)، وبالماوس من Disk Management ([[diskmgmt.msc]]).`,
          example: R`$usb = @(Get-Disk | Where-Object BusType -eq USB)
$usb | Select-Object Number, FriendlyName, @{ n = "GB"; e = { [math]::Round($_.Size / 1GB, 1) } }
if ($usb.Count -ne 1) { throw "Expected exactly one USB disk, found $($usb.Count)" }
$n = $usb[0].Number
if ((Read-Host "Wipe disk $n ($($usb[0].FriendlyName))? Type YES") -cne "YES") { return }
Clear-Disk -Number $n -RemoveData -RemoveOEM -Confirm:$false
Initialize-Disk -Number $n -PartitionStyle MBR
New-Partition -DiskNumber $n -UseMaximumSize -AssignDriveLetter | Format-Volume -FileSystem exFAT -NewFileSystemLabel "USB"`,
          try: R`من غير فلاشة متوصلة، شغّل أول 3 سطور بس وشوف رسالة الـ throw. وبعدين وصّل فلاشة مفيهاش حاجة مهمة، وشغّل أول سطرين واتأكد إن الاسم والحجم بتوعها هي، قبل ما تفكر تكمّل.`,
          practice: [
            { lvl: 'سريع', t: R`[[Get-Disk | Where-Object BusType -eq USB | Get-Partition]] من غير فلاشة متوصلة، وبعدين بفلاشة.`, done: R`من غير فلاشة مفيش ناتج خالص، وبالفلاشة بيطلع تقسيماتها هي بس (حرفها وحجمها)، ومفيش ولا تقسيمة من ديسك الويندوز.`, sol: R`~~~powershell
Get-Disk | Where-Object BusType -eq USB | Get-Partition
@(Get-Disk | Where-Object BusType -eq USB | Get-Partition).Count
~~~

~~~text الناتج من غير فلاشة (7.7 و 5.1)
0
~~~

**قراءة الناتج:** السطر الأول ماطبعش أي حاجة، والعدد ٠: مفيش ديسك [[BusType]] بتاعه USB، فـ [[Get-Partition]] ماستلمش حاجة. وبفلاشة متوصلة هيطلع جدول فيه [[DiskNumber]] بتاعها (رقم غير صفر غالبًا)، و [[DriveLetter]] بتاعها و [[Size]]، والتقسيمات دي بس. (التجربة بالفلاشة من التوثيق: مفيش فلاشة على جهاز التجربة.)

**ليه الفلتر قبل [[Get-Partition]] مش بعده:** لو كتبت [[Get-Partition]] لوحده هتلاقي تقسيمات ديسك الويندوز كلها (EFI و Recovery و C:). الفلتر على مستوى الديسك هو اللي بيضمن إنك عمرك ما تشوف تقسيمة من ديسك الويندوز في اللستة دي.

**الغلطة الشائعة:** تعتمد على حرف الدرايف ([[E:]] مثلًا) عشان تعرف الفلاشة: الحرف بيتغيّر كل مرة توصّل فيها حاجة جديدة، وممكن يبقى حرف ديسك داخلي تاني (زي E: على جهاز التجربة اللي هو ديسك NVMe داخلي).` },
            { lvl: 'تطبيق', t: R`function [[Select-UsbDisk]]: بترجع الديسك لو فيه USB واحد بس، و [[throw]] لو صفر أو أكتر من واحد، وكمان بترفض أي ديسك [[IsBoot]] أو [[IsSystem]] بتاعه [[True]] حتى لو BusType بتاعه USB.`, done: R`من غير فلاشة بتطلع رسالتك ([[found 0]])، ومع فلاشة واحدة بترجع رقمها واسمها، ولو جرّبت الشرط على ديسك C: (اللي [[IsBoot]] بتاعه [[True]]) بترفضه. كل ده قراية بس.`, sol: R`~~~powershell
function Select-UsbDisk([object[]]$Disks = @(Get-Disk)) {
    $usb = @($Disks | Where-Object { $_.BusType -eq 'USB' -and -not $_.IsBoot -and -not $_.IsSystem })
    if ($usb.Count -ne 1) { throw "expected exactly one USB disk, found $($usb.Count)" }
    $usb[0]
}

try { Select-UsbDisk } catch { 'ERR: ' + $_.Exception.Message }

# نجرّب الشرط على ديسك C: كأنه USB (كائن مزيّف فيه نفس IsBoot و IsSystem بتوعه)
$c = Get-Partition -DriveLetter C | Get-Disk
$fake = [pscustomobject]@{ Number = $c.Number; FriendlyName = 'pretend USB'; BusType = 'USB'; IsBoot = $c.IsBoot; IsSystem = $c.IsSystem }
try { Select-UsbDisk -Disks $fake } catch { 'C: as USB -> ERR: ' + $_.Exception.Message }

# فلاشة واحدة (مزيّفة برضه) جنب ديسك C:
$stick = [pscustomobject]@{ Number = 3; FriendlyName = 'Lab USB Stick'; BusType = 'USB'; IsBoot = $false; IsSystem = $false }
$r = Select-UsbDisk -Disks @($c, $stick); 'one stick -> ' + $r.Number + ' ' + $r.FriendlyName
~~~

~~~text الناتج (7.7 و 5.1)
ERR: expected exactly one USB disk, found 0
C: as USB -> ERR: expected exactly one USB disk, found 0
one stick -> 3 Lab USB Stick
~~~

**ليه بيشتغل:** الـ function بتاخد [[$Disks]] كـ parameter وقيمته الافتراضية [[Get-Disk]]، فبتشتغل على الجهاز الحقيقي لو ماديتهاش حاجة، وتقدر تختبرها بكائنات مزيّفة من غير ما تحتاج فلاشة ولا تقرّب من ديسك حقيقي. [[@(...)]] حوالين الفلتر بيخلي [[.Count]] صح حتى لو النتيجة عنصر واحد أو مفيش. ديسك C: اللي اتعمل كأنه USB اترفض لأن [[IsBoot]] بتاعه [[True]]، فالعدد طلع ٠. والفلاشة رجعت لوحدها حتى وديسك C: جنبها في اللستة.

**الغلطة الشائعة:** ترجّع أول USB لو لقيت أكتر من واحد ([[Select-Object -First 1]]): لو فيه هارد خارجي متوصل كمان، ممكن يطلع هو الأول وتمسحه. الـ [[throw]] لما العدد مش ١ هو الأمان.` },
            { lvl: 'تحدي', t: R`[[Clear-Disk]] و [[Format-Volume]] الاتنين فيهم [[-WhatIf]] (اتأكد بـ [[(Get-Command Format-Volume).Parameters.ContainsKey('WhatIf')]]). كمّل سكربت الدرس بحيث يتشغّل كله الأول بـ [[-WhatIf]] على الفلاشة، ومايمسحش بجد غير لو كتبت اسم الفلاشة بالظبط.`, done: R`[[ContainsKey]] بيرجّع [[True]] للاتنين، وتشغيلة [[-WhatIf]] من Terminal أدمن بتطبع سطور What if ومفيش ولا خطوة اتنفذت، والملفات اللي على الفلاشة لسه موجودة، واسم غلط بيوقّف قبل أي حاجة.`, sol: R`~~~powershell
(Get-Command Format-Volume).Parameters.ContainsKey('WhatIf')
(Get-Command Clear-Disk).Parameters.ContainsKey('WhatIf')
(Get-Command Initialize-Disk).Parameters.ContainsKey('WhatIf')
(Get-Command New-Partition).Parameters.ContainsKey('WhatIf')
~~~

~~~text الناتج (7.7 و 5.1)
True
True
True
False
~~~

~~~powershell
# wipe-usb.ps1 (التشغيل الحقيقي من التوثيق: محتاج Terminal أدمن وفلاشة)
param([switch]$Really)
$disk = Select-UsbDisk                       # من التمرين اللي فات
$typed = Read-Host "Type the exact name to wipe [$($disk.FriendlyName)]"
if ($typed -cne $disk.FriendlyName) { throw 'name does not match, nothing was changed' }
$dry = -not $Really
Clear-Disk -Number $disk.Number -RemoveData -Confirm:$false -WhatIf:$dry
if ($dry) { "What if: New-Partition on disk $($disk.Number), then Format-Volume FAT32" }
else {
    Initialize-Disk -Number $disk.Number -PartitionStyle MBR
    New-Partition -DiskNumber $disk.Number -UseMaximumSize -AssignDriveLetter | Format-Volume -FileSystem FAT32 -NewFileSystemLabel LABUSB -Confirm:$false
}
~~~

**ليه بيشتغل:** [[Clear-Disk]] و [[Format-Volume]] و [[Initialize-Disk]] فيهم [[-WhatIf]]، لكن [[New-Partition]] لأ، والفحص اللي فوق اتشغّل فعلًا وأثبت كده. عشان كده السكربت بيطبع سطر What if بنفسه للخطوات اللي ملهاش [[-WhatIf]] بدل ما يناديها. والوضع الافتراضي هو التجربة: لازم تكتب [[-Really]] صراحة عشان المسح يحصل. و [[-cne]] (case-sensitive) بيرفض حتى لو كتبت الاسم بحروف صغيرة، وأي اسم غلط بيوقف قبل أي أمر.

**من التوثيق (ماتشغّلش):** التشغيلة نفسها على فلاشة حقيقية من Terminal أدمن. بـ [[-WhatIf]] المتوقع سطر زي [[What if: Performing the operation "Clear-Disk" on target "LAB USB Stick"]] وسطر السكربت، والملفات على الفلاشة سليمة.

**الغلطة الشائعة:** تفتكر إن [[-WhatIf]] على السكربت كله بيحمي كل الأوامر جواه: [[New-Partition]] ملوش [[-WhatIf]] أصلًا فهيتنفذ بجد. اعرف كل أمر بـ [[ContainsKey('WhatIf')]] قبل ما تثق فيه.` },
          ],
          flag: "script danger",
          deep: {
            why: R`فلاشة كانت عليها ISO لينكس أو ويندوز (bootable) فبقت ظاهرة 2 ميجا بس، أو اتعملها partition غريب، أو عايز تمسحها قبل ما تديها لحد، أو تفرمتها exFAT عشان تحط عليها ملف أكبر من 4 جيجا. والطريقة دي بتنضّفها من الصفر أحسن من Format العادي في Explorer اللي بيفرمت تقسيمة واحدة وبيسيب الباقي.`,
            how: R`الفرق بين الأوامر: [[Clear-Disk]] بيمسح جدول التقسيمات كله، و [[Initialize-Disk]] بيكتب جدول جديد فاضي (MBR أو GPT)، و [[New-Partition]] بيعمل تقسيمة، و [[Format-Volume]] بيكتب نظام ملفات عليها. Explorer بيعمل الخطوة الأخيرة بس.

المسح ده «سريع»: الملفات القديمة مش بتتكتب فوقها، فبرامج الاسترجاع ممكن ترجّع حاجات منها. لو هتدّي الفلاشة لحد وفيها حاجات حساسة، [[Format-Volume -Full]] بيكتب على كل الفلاشة (أبطأ بكتير).

[[-cne]] يعني «لا يساوي» مع مراعاة الكابيتال والسمول (درس «عوامل المقارنة»)، فـ yes بالسمول مش هتعدّي. و [[return]] في سكربت بيخرج منه. و [[$usb[0]]] أول (والوحيد) عنصر في الـ array.

بعض كروت الـ SD والفلاشات الرخيصة بتظهر [[BusType]] بقيمة [[SD]] أو [[SCSI]] بدل USB، فالفلتر مش هيلاقيها، وده أأمن من إنه يلاقي حاجة غلط: ساعتها اختار الرقم بإيدك من [[Get-Disk]] بعد ما تقارن الحجم.`,
            when: R`تنضيف فلاشة bootable قديمة، أو تجهيز فلاشة لتليفزيون أو عربية، أو exFAT لملفات كبيرة، أو قبل ما تدّي فلاشة لحد.`,
            mistakes: R`تكتب رقم ديسك من الذاكرة بدل ما تبص على [[Get-Disk]]. أو تشيل فلتر الـ USB «عشان مش لاقي الفلاشة». أو تفرمت FAT32 وبعدين ملف 5 جيجا يرفض يتنسخ. أو تفتكر [[-WhatIf]] بيحميك مع Format-Volume. أو تفصل الفلاشة في نص العملية. أو تختار GPT لفلاشة رايحة لجهاز قديم.`
          },
          teach: R`## الفكرة: نص السكربت حماية، والنص التاني مسح

أول ٥ سطور مش بيلمسوا أي ديسك: بيلاقوا الفلاشة، ويتأكدوا إنها واحدة بس، ويسألوك. آخر ٣ سطور هما اللي بيمسحوا ويفرمتوا. شغّلت أول ٣ سطور بس على PowerShell 7.6 ومفيش فلاشة متوصلة، والباقي من توثيق Microsoft (ومتشغّلوش غير على فلاشة انت متأكد منها، من Terminal أدمن).

---

## ١. لاقي الفلاشة

~~~powershell
$usb = @(Get-Disk | Where-Object BusType -eq USB)
~~~

- [[Get-Disk]] كل الديسكات.
- [[Where-Object BusType -eq USB]] اللي متوصلة USB بس، عشان الهارد الداخلي (NVMe أو SATA) ميدخلش أصلًا. و [[-eq]] يعني «يساوي».
- [[@( )]] حوالين النتيجة بيخليها **array دايمًا**، حتى لو مفيش ولا واحد أو فيه واحد بس.

### ليه [[@( )]] مهمة هنا؟

السطر التالت بيعدّ بـ [[.Count]]. جربت ديسك واحد من غير [[@( )]] في النسختين:

~~~text الناتج
PowerShell 7.6:  count=1
PowerShell 5.1:  count=        (فاضي)
~~~

في 5.1 الـ object الواحد اللي جاي من [[Get-Disk]] ملوش [[.Count]]، فالشرط في السطر التالت كان هيوقف السكربت حتى لو الفلاشة موجودة. ومع [[@( )]] بيطلع [[1]] في الاتنين.

---

## ٢. اعرضها قبل أي حاجة

~~~powershell
$usb | Select-Object Number, FriendlyName, @{ n = "GB"; e = { [math]::Round($_.Size / 1GB, 1) } }
~~~

الرقم والاسم والحجم بالجيجا (عمود محسوب، درس Get-PhysicalDisk). الهدف إنك **تبص بعينك**: الاسم ده اسم الفلاشة؟ الحجم ده حجمها؟ ومفيش فلاشة متوصلة، فمطلّعش حاجة.

---

## ٣. واحدة بالظبط، وإلا وقّف

~~~powershell
if ($usb.Count -ne 1) { throw "Expected exactly one USB disk, found $($usb.Count)" }
~~~

- [[-ne]] «لا يساوي».
- [[throw]] بيطلّع error ويوقف السكربت كله.
- [[$($usb.Count)]] جوه النص: [[$( )]] بتحسب اللي جواها وتحط النتيجة في النص. من غيرها [["$usb.Count"]] هتطبع [[$usb]] وبعدها كلمة [[.Count]].

~~~text الناتج (مفيش فلاشة)
Expected exactly one USB disk, found 0
~~~

ولو فيه فلاشتين بيوقف برضه، عشان ميختارش واحدة بالغلط.

---

## ٤. الرقم، وسؤال أخير

~~~powershell
$n = $usb[0].Number
if ((Read-Host "Wipe disk $n ($($usb[0].FriendlyName))? Type YES") -cne "YES") { return }
~~~

- [[$usb[0]]] أول عنصر في الـ array (العد بيبدأ من 0)، و [[.Number]] رقم الديسك.
- [[Read-Host "..."]] بيطبع السؤال ويستنى تكتب، والسؤال فيه الرقم والاسم عشان تشوفهم تاني.
- [[-cne]] «لا يساوي» **مع مراعاة الكابيتال** ([[c]] = case-sensitive). جربت:

~~~text الناتج
"yes" -cne "YES"  →  True    (يعني هيخرج)
"YES" -cne "YES"  →  False   (يكمّل)
"yes" -ne  "YES"  →  False   (-ne العادي كان هيعدّيها)
~~~

- [[return]] بيخرج من السكربت من غير ما يلمس حاجة.

---

## ٥. المسح والتجهيز (أدمن)

~~~powershell
Clear-Disk -Number $n -RemoveData -RemoveOEM -Confirm:$false
Initialize-Disk -Number $n -PartitionStyle MBR
New-Partition -DiskNumber $n -UseMaximumSize -AssignDriveLetter | Format-Volume -FileSystem exFAT -NewFileSystemLabel "USB"
~~~

٤ خطوات، كل واحدة طبقة:

| الأمر | بيعمل إيه |
|---|---|
| [[Clear-Disk -RemoveData -RemoveOEM]] | يمسح جدول التقسيمات كله. [[-RemoveData]] لازم لو عليه بيانات، و [[-RemoveOEM]] لو عليه تقسيمات الشركة |
| [[-Confirm:$false]] | متسألش تاني. الـ [[:]] بتلزق القيمة في الـ switch |
| [[Initialize-Disk -PartitionStyle MBR]] | يكتب جدول تقسيمات جديد فاضي. MBR أكتر توافق مع الأجهزة القديمة |
| [[New-Partition -UseMaximumSize -AssignDriveLetter]] | تقسيمة واحدة بالمساحة كلها، وحرف أوتوماتيك |
| [[Format-Volume -FileSystem exFAT -NewFileSystemLabel "USB"]] | يكتب نظام ملفات exFAT، والاسم اللي يظهر في Explorer |

الـ [[|]] بيبعت التقسيمة الجديدة لـ [[Format-Volume]] على طول، من غير ما تعرف حرفها.

### أنظمة الملفات

جربت أطلّع القيم المسموحة لـ [[-FileSystem]]:

~~~text الناتج
FAT, FAT32, exFAT, NTFS, ReFS
~~~

| النظام | الحد | فين بيشتغل |
|---|---|---|
| [[FAT32]] | مفيش ملف أكبر من 4 جيجا | في كل حتة تقريبًا |
| [[exFAT]] | من غير حد عملي | ويندوز والماك ومعظم الأجهزة الحديثة |
| [[NTFS]] | من غير حد عملي | ويندوز، والماك بيقرا بس |

---

## الخلاصة

| السطر | دوره |
|---|---|
| ١ | الديسكات اللي على USB بس، في array |
| ٢ | اعرضها وبص بعينك |
| ٣ | مش واحدة بالظبط؟ وقّف |
| ٤ و ٥ | الرقم، واسأل YES كابيتال |
| ٦ لـ ٨ | امسح، جهّز MBR، تقسيمة، exFAT |

وخلي بالك: [[-WhatIf]] مش بيشتغل مع [[Format-Volume]] (حسب التوثيق)، فالحماية هي أول ٥ سطور.`,
          lines: [
            R`[[Where-Object BusType -eq USB]] بيسيب الديسكات المتوصلة USB بس، عشان مستحيل يختار الديسك اللي عليه ويندوز بالغلط. [[@( )]] حوالين الأمر بيضمن إن [[$usb]] array دايمًا، حتى لو لقى ديسك واحد أو ولا حاجة، فـ [[.Count]] تحت يرجّع العدد الصح.`,
            R`بيعرض رقم كل ديسك USB واسمه وحجمه بالجيجا قبل أي حاجة. ده عشان تبص بعينك وتتأكد إن ده الفلاشة اللي في إيدك (الاسم والحجم بيكشفوا الهارد الخارجي اللي فيه شغلك).`,
            R`حماية: لو مفيش USB خالص أو فيه أكتر من واحد (فلاشة وهارد خارجي مثلًا)، [[throw]] بيوقف السكربت برسالة فيها العدد. كده السكربت مبيخمّنش انهي واحد تقصده؛ شيل التاني وشغّله تاني.`,
            R`[[$usb[0]]] أول (والوحيد) ديسك في الـ array، و [[.Number]] رقمه اللي كل الأوامر الجاية هتاخده. بنحفظه في متغير مرة واحدة عشان كل الأوامر تشتغل على نفس الديسك بالظبط.`,
            R`[[Read-Host]] بيعرض السؤال (فيه رقم الديسك واسمه) ويستنى اللي هتكتبه ويرجّعه نص. [[-cne]] مقارنة «مش بيساوي» بتفرّق كابيتال وسمول، فلازم تكتب [[YES]] بالظبط؛ [[yes]] أو Enter فاضي بيوصلوا لـ [[return]] اللي بيخرج من السكربت من غير ما يلمس الديسك.`,
            R`[[Clear-Disk]] بيمسح جدول التقسيم وكل اللي على الديسك (أدمن، ومفيش رجوع). [[-RemoveData]] لازم عشان يمسح تقسيمات فيها بيانات، و [[-RemoveOEM]] بيمسح كمان تقسيمات الشركة المصنعة (زي recovery)، و [[-Confirm:$false]] بيلغي سؤال التأكيد لأننا سألنا بنفسنا فوق.`,
            R`بعد المسح الديسك بيبقى [[RAW]] من غير جدول تقسيم، فـ [[Initialize-Disk]] بيكتب جدول جديد. [[MBR]] هنا لأنه بيشتغل مع أجهزة قديمة وتلفزيونات وراوترات أكتر من GPT، وده مناسب لفلاشة حجمها أقل من 2TB.`,
            R`[[New-Partition]] بيعمل تقسيمة واحدة: [[-UseMaximumSize]] بالمساحة كلها، و [[-AssignDriveLetter]] ياخد أول حرف فاضي. الـ pipe بيبعت التقسيمة لـ [[Format-Volume]] اللي بيعمل نظام ملفات [[exFAT]] (بيقبل ملفات أكبر من 4GB عكس FAT32، وبيتقري على ويندوز وماك)، و [[-NewFileSystemLabel]] الاسم اللي هيظهر في Explorer.`
          ],
          sol: R`مشغّلتش المسح ولا الفرمتة وأنا بكتب الدرس (ولا تشغّلهم غير على فلاشة انت متأكد منها). شغّلت أول 3 سطور بس ومفيش فلاشة متوصلة: [[Get-Disk | Where-Object BusType -eq USB]] مطلّعش حاجة، والـ throw وقّف السكربت برسالة [[Expected exactly one USB disk, found 0]]، وده بالظبط اللي المفروض يحصل. وعلى نفس الجهاز [[Get-Disk]] من غير فلتر طلع ديسكين NVMe بس، رقم 0 و 1.

حسب توثيق Microsoft لموديول Storage: [[Clear-Disk]] مش بيطبع حاجة إلا مع [[-PassThru]]، و [[Format-Volume]] بيطبع الـ volume الجديد بـ DriveLetter و FileSystemLabel و FileSystem [[exFAT]] و HealthStatus [[Healthy]] والحجم.`
        },
        {
          cmd: "Get-BitLockerVolume",
          title: "التشفير شغال؟ ومفتاح الاسترجاع فين؟",
          desc: R`BitLocker بيشفّر الديسك كله، فلو اللابتوب اتسرق محدش يقدر يقرا الملفات من غير ما يدخل ويندوز. لكن ساعات بعد تحديث BIOS أو تغيير هاردوير، ويندوز بيطلب «Recovery key» (48 رقم)، ومن غيره الملفات راحت. [[Get-BitLockerVolume]] بيعرض حالة التشفير، والمثال بيوريك مفتاح الاسترجاع عشان تتأكد إنه محفوظ في مكان بره الجهاز.

الأعمدة: [[MountPoint]] حرف الديسك، و [[VolumeStatus]] ([[FullyEncrypted]] أو [[FullyDecrypted]] أو [[EncryptionInProgress]])، و [[ProtectionStatus]] ([[On]] الحماية شغالة، و [[Off]] مش شغالة حتى لو الديسك متشفّر، زي وقت تحديث الـ BIOS لما بتتعلّق مؤقتًا)، و [[EncryptionPercentage]]. و [[.KeyProtector]] الطرق اللي تفتح الديسك: [[Tpm]] (شريحة الأمان في الجهاز، بتفتحه لوحدها لما الجهاز سليم) و [[RecoveryPassword]] (المفتاح اللي بيتكتب بإيدك)، و [[Where-Object KeyProtectorType -eq RecoveryPassword]] بيجيبه، و [[KeyProtectorId]] رقمه اللي بيظهر في شاشة الاسترجاع عشان تعرف أنهي مفتاح تكتب.

[[manage-bde -status C:]] نفس المعلومات من أداة CMD القديمة، و [[-protectors -get C:]] المفاتيح. والاتنين محتاجين Terminal أدمن، والموديول [[BitLocker]] بيتحمّل في PowerShell 7 عادي (جربت).

ويندوز Home مفيهوش BitLocker الكامل (لوحة التحكم بتاعته، وتشفير الفلاشات). فيه «Device encryption»: نفس التشفير على ديسك ويندوز والديسكات الثابتة، وبيتفعّل لوحده لو الجهاز فيه TPM و Secure Boot ودخلت بحساب Microsoft، والمفتاح بيتحفظ في حسابك. تشوفه من Settings ← Privacy & security ← Device encryption، والمفتاح على [[https://aka.ms/myrecoverykey]] من موبايلك أو أي جهاز. و Pro فيه كمان BitLocker للفلاشات (BitLocker To Go) وإدارة كاملة.

المفتاح ده سر: أي حد معاه المفتاح والديسك يقرا كل حاجة. متبعتهوش في شات ولا تحطه في screenshot، وخزّنه في مدير باسوردات أو اطبعه.`,
          example: R`Get-BitLockerVolume | Select-Object MountPoint, VolumeStatus, ProtectionStatus, EncryptionPercentage
(Get-BitLockerVolume -MountPoint C:).KeyProtector | Select-Object KeyProtectorType, KeyProtectorId
(Get-BitLockerVolume -MountPoint C:).KeyProtector | Where-Object KeyProtectorType -eq RecoveryPassword | Select-Object KeyProtectorId, RecoveryPassword
manage-bde -status C:
manage-bde -protectors -get C:`,
          try: R`افتح Settings ← Privacy & security ← Device encryption واعرف التشفير شغال ولا لأ. ولو شغال، افتح [[https://aka.ms/myrecoverykey]] من موبايلك واتأكد إن المفتاح موجود، وقارن الـ Key ID بالناتج من Terminal أدمن.`,
          practice: [
            { lvl: 'سريع', t: R`من نافذة عادية [[manage-bde -status C:]] وبعده [[$LASTEXITCODE]]، وبعدين نفس الأمر من Terminal أدمن.`, done: R`العادية بتطبع [[ERROR: An attempt to access a required resource was denied.]] وكود مش صفر، والأدمن بيطبع [[Conversion Status]] و [[Protection Status]] للديسك.`, sol: R`~~~powershell
manage-bde -status C:
"exit $LASTEXITCODE"
~~~

~~~text الناتج من نافذة عادية (7.7 و 5.1؛ أول سطرين اللي فيهم اسم الأداة محذوفين)
ERROR: An attempt to access a required resource was denied.
Check that you have administrative rights on the computer.
exit -2147217405
~~~

**قراءة الناتج:** [[manage-bde]] برنامج خارجي، فالرفض بييجي نص عادي مش error أحمر بتاع PowerShell، والدليل الوحيد عليه في السكربت هو [[$LASTEXITCODE]] اللي طلع رقم سالب كبير (ده كود ويندوز معناه «مرفوض»). [[Get-BitLockerVolume]] من نفس النافذة طلع [[Access denied]] برضه.

**من Terminal أدمن (من التوثيق):** الناتج بيبقى جدول للدرايف فيه سطور زي [[Conversion Status:    Fully Encrypted]] و [[Protection Status:    Protection On]] و [[Key Protectors:]] بأنواعها، والكود ٠.

**الغلطة الشائعة:** تفحص النص بـ [[-match 'Protection On']] من غير ما تبص على [[$LASTEXITCODE]] الأول: من نافذة عادية النص مفيهوش الكلمة، فالسكربت هيقول «مش مشفّر» وهو في الحقيقة ماعرفش يقرا.` },
            { lvl: 'تطبيق', t: R`[[bitlocker-check.ps1]]: لو مش أدمن يطبع «needs admin» ويخرج بـ [[2]]، ولو أدمن يخرج بـ [[0]] لو كل الديسكات الثابتة [[ProtectionStatus]] بتاعها [[On]] وفيها protector نوعه [[RecoveryPassword]]، و [[1]] لو لأ.`, done: R`من نافذة عادية الكود ٢ من غير أي سطر أحمر، ومن Terminal أدمن الكود بيطابق اللي مكتوب في Settings ← Privacy & security ← Device encryption.`, sol: R`~~~powershell
# bitlocker-check.ps1
$isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $isAdmin) { 'needs admin'; exit 2 }
$bad = foreach ($v in Get-BitLockerVolume | Where-Object VolumeType -ne 'Removable') {   # OperatingSystem و FixedData
    $hasRecovery = @($v.KeyProtector | Where-Object KeyProtectorType -eq 'RecoveryPassword').Count -gt 0
    if ($v.ProtectionStatus -ne 'On' -or -not $hasRecovery) { "$($v.MountPoint): protection $($v.ProtectionStatus), recovery key: $hasRecovery" }
}
if ($bad) { $bad; exit 1 }
'all fixed volumes protected with a recovery key'
exit 0
~~~

~~~text الناتج من نافذة عادية (7.7 و 5.1)
needs admin
exit 2
~~~

**ليه ٣ أكواد مش اتنين:** ٠ = كله محمي، ١ = فيه درايف مش محمي، ٢ = ماعرفتش أقرا. لو خلّيت «مش أدمن» يرجّع ١، اللي بيقرا الكود (Task Scheduler أو سكربت تاني) هيفتكر إن الجهاز مش مشفّر، وهو في الحقيقة السكربت ماقدرش يشوف. الفحص بيحصل قبل [[Get-BitLockerVolume]] فمفيش ولا سطر أحمر.

**ليه [[VolumeType -ne 'Removable']]:** الفلاشات غالبًا مش مشفّرة ومش مطلوب تبقى، فلو دخلت في الفحص هتطلع ١ على طول كل ما توصّل فلاشة.

**من التوثيق (الجزء الأدمن):** من Terminal أدمن على جهاز عليه Device encryption شغال الناتج [[all fixed volumes protected with a recovery key]] والكود ٠، وعلى جهاز التشفير فيه مقفول سطر زي [[C:: protection Off, recovery key: False]] والكود ١، وده نفس اللي Settings ← Privacy & security ← Device encryption بتقوله.

**الغلطة الشائعة:** تكتفي بـ [[ProtectionStatus -eq 'On']]: ممكن يبقى التشفير شغال بـ TPM بس من غير recovery key محفوظ، ولو المذربورد اتغيّرت مش هتعرف تفتح الديسك.` },
            { lvl: 'تحدي', t: R`من Terminal أدمن اطبع [[KeyProtectorId]] بتاع الـ RecoveryPassword بس (من غير المفتاح نفسه)، وقارنه بـ Key ID في [[https://aka.ms/myrecoverykey]].`, done: R`أول ٨ حروف من الـ ID في الترمنال هي نفس الـ Key ID في الصفحة، والمفتاح نفسه (٤٨ رقم) ماتطبعش ولا اتكتب في أي ملف أو transcript (دوّر عليه بـ [[Select-String]] في اللوجات بتاعتك).`, sol: R`~~~powershell
# من Terminal أدمن (من التوثيق، ماتشغّلش هنا)
$rp = (Get-BitLockerVolume -MountPoint C:).KeyProtector | Where-Object KeyProtectorType -eq 'RecoveryPassword'
$rp.KeyProtectorId                       # الـ ID بس، من غير $rp.RecoveryPassword
($rp.KeyProtectorId -replace '[{}]', '').Substring(0, 8)

# بعدها: اتأكد إن المفتاح نفسه مش في أي لوج
Get-ChildItem $HOME\Documents\logs -Recurse -File | Select-String -Pattern '\d{6}(-\d{6}){7}'
~~~

~~~text الشكل المتوقع (من التوثيق؛ الـ ID مخترع)
{1A2B3C4D-0000-4E5F-8A9B-112233445566}
1A2B3C4D
~~~

**ليه كده:** [[KeyProtectorId]] مجرد اسم للمفتاح، تقدر تعرضه وتقارنه براحتك. صفحة [[https://aka.ms/myrecoverykey]] بتعرض «Key ID» بأول ٨ حروف، فلو طابقوا يبقى المفتاح المحفوظ في حسابك هو نفسه اللي على الجهاز. المفتاح نفسه في [[RecoveryPassword]]: ٨ مجموعات كل واحدة ٦ أرقام، وده اللي الـ regex [[\d{6}(-\d{6}){7}]] بيدوّر عليه، فلو [[Select-String]] مارجّعش ولا سطر يبقى المفتاح ماتسرّبش في اللوجات.

**الجزء اللي اتشغّل فعلًا:** [[Select-String]] بنفس الـ regex اتجرب على فولدر لوجات فيه ملفين: [[a.log]] فيه سطر بمفتاح مخترع بالشكل ده، و [[b.log]] فيه الـ ID بس. الناتج كان [[a.log:2]] بس، يعني المفتاح اتمسك والـ ID مااتمسكش (وده المطلوب، الـ ID مش سر). قراية الـ protector نفسها محتاجة أدمن، فهي من التوثيق.

**الغلطة الشائعة:** تكتب [[$rp | Format-List *]] عشان «تشوف كل حاجة» وانت شغال جوه [[Start-Transcript]]: كده المفتاح كله اتكتب في ملف الـ transcript.` },
          ],
          deep: {
            why: R`ناس كتير بتكتشف إن الديسك متشفّر يوم ما شاشة BitLocker recovery تظهر بعد تحديث، ومعندهمش المفتاح. خمس دقايق تتأكد فيها إن المفتاح محفوظ في حسابك أو مطبوع بتوفّر عليك ضياع كل الملفات. وكمان لو هتبيع جهاز أو تبعته صيانة، تعرف الديسك متشفّر ولا لأ.`,
            how: R`الـ TPM بيفتح الديسك أوتوماتيك طول ما «القياسات» بتاعة الـ boot زي ما هي (BIOS، و Secure Boot، و boot loader). تحديث BIOS، أو تغيير إعداد Secure Boot، أو نقل الديسك لجهاز تاني، بيغيّر القياسات، فالـ TPM يرفض وويندوز يطلب الـ Recovery key. عشان كده تحديثات BIOS الرسمية بتعلّق BitLocker مؤقتًا الأول (ProtectionStatus Off لحد الـ restart الجاي).

Device encryption على Home هو نفس محرك BitLocker، فـ [[Get-BitLockerVolume]] و [[manage-bde]] بيعرضوه عادي من Terminal أدمن. لو دخلت بحساب local بس، المفتاح مش بيتحفظ في أي حتة أوتوماتيك، وفي الحالة دي التشفير غالبًا مش بيكمّل لحد ما تدخل بحساب Microsoft.

[[manage-bde -status]] بيطلع سطور زي [[Conversion Status]] و [[Percentage Encrypted]] و [[Encryption Method]] (زي XTS-AES 128) و [[Protection Status]] و [[Key Protectors]]. و [[manage-bde -protectors -get C:]] بيطبع [[Numerical Password]] ومعاه الـ ID والـ Password.`,
            when: R`مرة دلوقتي تتأكد من المفتاح، وقبل أي تحديث BIOS أو تغيير هاردوير، وقبل ما تبيع الجهاز أو تبعته صيانة، ولما تشتري جهاز مستعمل.`,
            mistakes: R`تفتكر إن «مفيش BitLocker على Home» يعني الديسك مش متشفّر. أو تحدّث BIOS من غير ما تتأكد من المفتاح. أو تحفظ المفتاح في ملف على نفس الديسك المتشفّر. أو تبعت الـ RecoveryPassword في شات أو screenshot. أو تدخل بحساب local وتفتكر المفتاح في حسابك.`
          },
          teach: R`## الفكرة: سؤالين، التشفير شغال؟ والمفتاح فين؟

أول ٣ سطور بـ PowerShell، وآخر سطرين نفس المعلومات من أداة CMD القديمة [[manage-bde]]. كلهم محتاجين Terminal أدمن. جربتهم من غير أدمن على ويندوز 11 Home (PowerShell 7.6 و 5.1) وطلعوا رفض، فشكل الناتج من الأدمن مكتوب من توثيق Microsoft.

---

## ١. حالة كل ديسك

~~~powershell
Get-BitLockerVolume | Select-Object MountPoint, VolumeStatus, ProtectionStatus, EncryptionPercentage
~~~

| العمود | معناه | القيم |
|---|---|---|
| [[MountPoint]] | الديسك | [[C:]] و [[D:]] ... |
| [[VolumeStatus]] | البيانات نفسها متشفّرة؟ | [[FullyEncrypted]] أو [[FullyDecrypted]] أو [[EncryptionInProgress]] |
| [[ProtectionStatus]] | الحماية شغالة؟ | [[On]] أو [[Off]] |
| [[EncryptionPercentage]] | نسبة اللي اتشفّر | 0 لـ 100 |

الفرق بين العمودين التاني والتالت مهم: ديسك ممكن يبقى [[FullyEncrypted]] والحماية [[Off]]. ده بيحصل وقت تحديث BIOS: البيانات لسه متشفّرة، بس المفتاح متساب مكشوف مؤقتًا لحد الـ restart الجاي.

من غير أدمن:

~~~text الناتج
Access to a CIM resource was not available to the client.
~~~

---

## ٢. مين يقدر يفتح C:

~~~powershell
(Get-BitLockerVolume -MountPoint C:).KeyProtector | Select-Object KeyProtectorType, KeyProtectorId
~~~

- [[-MountPoint C:]] ديسك C بس.
- الأقواس [[( )]] نفّذ الأول، و [[.KeyProtector]] خد منه لستة «الحاجات اللي تفتح الديسك».

| [[KeyProtectorType]] | معناه |
|---|---|
| [[Tpm]] | شريحة الأمان في الجهاز. بتفتح الديسك لوحدها طول ما الجهاز ما اتغيّرش |
| [[RecoveryPassword]] | مفتاح الاسترجاع: 48 رقم بتكتبهم بإيدك لما الـ TPM يرفض |

و [[KeyProtectorId]] رقم تعريف بين أقواس معقوفة [[{...}]]. شاشة الاسترجاع بتعرض أوله، عشان تعرف أنهي مفتاح من مفاتيحك تكتب.

---

## ٣. المفتاح نفسه

~~~powershell
(Get-BitLockerVolume -MountPoint C:).KeyProtector | Where-Object KeyProtectorType -eq RecoveryPassword | Select-Object KeyProtectorId, RecoveryPassword
~~~

نفس السطر اللي فات، و [[Where-Object KeyProtectorType -eq RecoveryPassword]] بيسيب مفتاح الاسترجاع بس، و [[RecoveryPassword]] الـ 48 رقم (8 مجموعات، كل واحدة 6 أرقام). ده سر: متصوّروش ولا تبعتوه، قارنه بس باللي في حسابك على [[https://aka.ms/myrecoverykey]].

---

## ٤. نفس الكلام من [[manage-bde]]

~~~powershell
manage-bde -status C:
manage-bde -protectors -get C:
~~~

[[manage-bde]] (BitLocker Drive Encryption) أداة CMD بتشتغل من PowerShell عادي. [[-status]] الحالة، و [[-protectors -get]] المفاتيح. من غير أدمن:

~~~text الناتج
BitLocker Drive Encryption: Configuration Tool version 10.0.26100
Copyright (C) 2013 Microsoft Corporation. All rights reserved.

ERROR: An attempt to access a required resource was denied.

Check that you have administrative rights on the computer.
~~~

و [[$LASTEXITCODE]] (كود خروج آخر برنامج خارجي) طلع [[-2147217405]]، وده بالـ hex [[80041003]]، كود ويندوز معناه «رفض صلاحية». أي رقم غير 0 معناه إن البرنامج فشل.

ومن Terminal أدمن (حسب التوثيق)، [[-status]] بيطلع سطور زي [[Conversion Status]] و [[Percentage Encrypted]] و [[Encryption Method]] و [[Protection Status]]، و [[-protectors -get]] بيطبع [[Numerical Password]] ومعاه الـ ID والمفتاح.

---

## ٥. ويندوز Home

Home مفيهوش لوحة BitLocker، بس فيه **Device encryption**، ودي نفس محرك BitLocker، فالأوامر دي بتعرضها عادي من أدمن. ومن غير أدمن خالص: Settings ← Privacy & security ← Device encryption.

---

## الخلاصة

| عايز تعرف | الأمر |
|---|---|
| متشفّر؟ والحماية شغالة؟ | [[Get-BitLockerVolume]] ← [[VolumeStatus]] و [[ProtectionStatus]] |
| مين بيفتح الديسك | [[.KeyProtector]] ← [[Tpm]] و [[RecoveryPassword]] |
| المفتاح نفسه | [[Where-Object KeyProtectorType -eq RecoveryPassword]] |
| نفس الحاجة من CMD | [[manage-bde -status]] و [[-protectors -get]] |

والهدف كله: تتأكد إن المفتاح محفوظ **بره** الجهاز قبل ما تحتاجه.`,
          lines: [
            R`[[Get-BitLockerVolume]] بيعرض كل volume وحالة التشفير (محتاج أدمن): [[VolumeStatus]] زي [[FullyEncrypted]] أو [[FullyDecrypted]] أو [[EncryptionInProgress]]، و [[ProtectionStatus]] [[On]] أو [[Off]]، و [[EncryptionPercentage]] النسبة. خلي بالك: ديسك ممكن يبقى متشفر و [[ProtectionStatus]] بتاعه [[Off]] لو الحماية متعلقة (suspended)، وساعتها المفتاح متخزن مكشوف لحد ما ترجّعها.`,
            R`[[(Get-BitLockerVolume -MountPoint C:)]] بين قوسين عشان نوصل لخاصية [[KeyProtector]]: دي لستة الطرق اللي تفتح C:، زي [[Tpm]] (الشريحة اللي في الجهاز بتفتحه لوحدها) و [[RecoveryPassword]] (الرقم الطويل). [[KeyProtectorId]] رقم GUID بيميّز كل واحد، وده اللي بتدوّر بيه على المفتاح في حساب Microsoft.`,
            R`نفس اللستة بس بنفلتر النوع [[RecoveryPassword]] ونعرض [[RecoveryPassword]] نفسه: الـ 48 رقم اللي بيفتحوا الديسك لو الـ TPM اتغيّر أو الجهاز طلب مفتاح بعد تحديث BIOS. ده سر بالظبط زي الباسورد: احفظه برّه الجهاز ده، ومتلزقهوش في شات أو screenshot.`,
            R`[[manage-bde]] أداة سطر أوامر قديمة جاية مع ويندوز وبتشتغل من cmd كمان (أدمن). [[-status C:]] بيطبع نفس المعلومات كنص مقري: الحالة والنسبة وطريقة التشفير والـ protectors. مفيدة لو [[Get-BitLockerVolume]] مش موجود أو في سكربت cmd.`,
            R`[[-protectors -get C:]] بيطبع كل الـ protectors بتوع C: ومعاهم الـ ID والـ recovery password كنص. ناتج نصي مش objects، فمش هتعرف تعمل عليه [[Where-Object]]؛ ده للقراية بعينك.`
          ],
          sol: R`جربت من غير أدمن على ويندوز 11 Home: [[Get-BitLockerVolume]] رفض بـ [[Access to a CIM resource was not available to the client.]]، و [[manage-bde -status C:]] طبع [[ERROR: An attempt to access a required resource was denied.]] و [[Check that you have administrative rights on the computer.]] و [[$LASTEXITCODE]] بعده طلع [[-2147217405]] (بالـ hex [[80041003]]، يعني رفض صلاحية). يعني حتى معرفة «التشفير شغال ولا لأ» محتاجة Terminal أدمن، أو Settings ← Privacy & security ← Device encryption من غير أدمن.

(مقدرتش أشغّلهم كأدمن وأنا بكتب الدرس.) من Terminal أدمن على ديسك متشفّر، المفروض تشوف [[VolumeStatus FullyEncrypted]] و [[ProtectionStatus On]] و [[EncryptionPercentage 100]]، وفي KeyProtector سطرين: [[Tpm]] و [[RecoveryPassword]]. والـ KeyProtectorId اللي بيظهر بين أقواس معقوفة هو نفسه اللي هتلاقيه جنب المفتاح على aka.ms/myrecoverykey.`
        },
        {
          cmd: "Get-MpComputerStatus",
          title: "Windows Defender من الترمنال",
          desc: R`[[Get-MpComputerStatus]] بيعرض حالة Microsoft Defender (الأنتي فيرس اللي جاي مع ويندوز): شغال ولا لأ، والحماية الفورية، وآخر تحديث للتعريفات، وآخر فحص. ومعاه أوامر تحدّث وتفحص وتشوف اللي اتمسك وتستثني فولدرات.

[[AMRunningMode]] ([[Normal]] شغال كأنتي فيرس أساسي، و [[Passive Mode]] لو فيه أنتي فيرس تاني متسطب)، و [[RealTimeProtectionEnabled]] الفحص الفوري لأي ملف بيتفتح أو بيتكتب، و [[AntivirusSignatureLastUpdated]] آخر تحديث للتعريفات، و [[QuickScanAge]] أيام من آخر فحص سريع، و [[IsTamperProtected]] حماية Defender من إن برنامج يقفله (Tamper Protection).

[[Update-MpSignature]] بيحدّث التعريفات دلوقتي. و [[Start-MpScan -ScanType QuickScan]] فحص سريع للأماكن اللي البرامج الخبيثة بتستخبى فيها، و [[-ScanType CustomScan -ScanPath]] فولدر معين (زي Downloads أو مشروع نزّلته). و [[Get-MpThreatDetection]] اللي Defender مسكه قبل كده: [[InitialDetectionTime]] إمتى، و [[ThreatID]] رقم التهديد، و [[Resources]] الملفات. و [[Add-MpPreference -ExclusionPath]] بيستثني فولدر من الفحص، و [[(Get-MpPreference).ExclusionPath]] الاستثناءات الحالية، و [[Remove-MpPreference -ExclusionPath]] بيشيل استثناء.

الاستثناء والأمان: فولدر زي [[node_modules]] فيه عشرات الآلاف من الملفات الصغيرة، و Defender بيفحص كل ملف وهو بيتكتب، فـ [[npm install]] والـ build بيبطّأوا. الاستثناء بيسرّع، بس أي حاجة خبيثة جوه الفولدر ده (باكدج npm ملغومة مثلًا) مش هتتفحص. فلو استثنيت، استثني فولدر مشاريعك بالظبط، مش [[C:\Users]] ولا Downloads. والأحسن غالبًا Dev Drive (درس «Dev Drive» في تاب «اختصارات النظام»): Defender بيفضل يفحص فيه بس بوضع أسرع (performance mode).

العرض من غير أدمن، ما عدا لستة الاستثناءات. والتحديث والفحص والاستثناء من Terminal أدمن. في PowerShell 7 الموديول ([[ConfigDefender]]) بيتحمّل عن طريق Windows PowerShell 5.1 في الخلفية (Windows compatibility، اسم الجلسة [[WinPSCompatSession]])، والأوامر شغالة عادي (جربت). ولو عندك أنتي فيرس تاني، Defender بيبقى Passive والأوامر دي مش هتفرق كتير.`,
          example: R`Get-MpComputerStatus | Select-Object AMRunningMode, RealTimeProtectionEnabled, AntivirusSignatureLastUpdated, QuickScanAge, IsTamperProtected
Update-MpSignature
Start-MpScan -ScanType QuickScan
Start-MpScan -ScanType CustomScan -ScanPath "$HOME\Downloads"
Get-MpThreatDetection | Select-Object InitialDetectionTime, ThreatID, Resources
Add-MpPreference -ExclusionPath "D:\projects"
(Get-MpPreference).ExclusionPath`,
          try: R`اعرف حالة Defender عندك، وآخر تحديث للتعريفات، وهل Tamper Protection شغال. ولو مقفول، شغّله من Windows Security ← Virus & threat protection ← Manage settings.`,
          practice: [
            { lvl: 'سريع', t: R`[[Get-MpComputerStatus | Select-Object AntivirusSignatureAge, QuickScanAge, FullScanAge]]`, done: R`أرقام بالأيام. التعريفات غالبًا [[0]] أو [[1]] لو الجهاز بيتحدّث عادي، ولو أكبر من كده اعمل [[Update-MpSignature]] من Terminal أدمن واتأكد إنها رجعت [[0]].`, sol: R`~~~powershell
Get-MpComputerStatus | Select-Object AntivirusSignatureAge, QuickScanAge, FullScanAge, RealTimeProtectionEnabled | Format-List
~~~

~~~text الناتج (7.7 و 5.1، من نافذة عادية)
AntivirusSignatureAge     : 0
QuickScanAge              : 0
FullScanAge               : 4294967295
RealTimeProtectionEnabled : True
~~~

**قراءة الناتج:** التعريفات [[0]] يوم (اتحدّثت النهارده)، وآخر فحص سريع النهارده. [[FullScanAge]] رقمه غريب: [[4294967295]] هو أكبر رقم في ٣٢ bit ([[[uint32]::MaxValue]])، ومعناه «عمره ما اتعمل»، مش إن الفحص من ١١ مليون سنة. أي سكربت بيقارن [[FullScanAge -gt 30]] لازم يعامل الرقم ده على إنه «أبدًا».

**القراية شغالة من غير أدمن.** [[Update-MpSignature]] (لو الرقم كان كبير) محتاج Terminal أدمن، فده من التوثيق: بعده [[AntivirusSignatureAge]] بيرجع [[0]].

**ملاحظة 7:** في pwsh 7 موديول Defender ([[ConfigDefender]]) بيتحمّل عن طريق جلسة Windows PowerShell مخفية (اسمها [[WinPSCompatSession]])، فالناتج بييجي «متسلسل» (deserialized). القراية زي ما هي، بس لو احتجت تنادي method على الكائن مش هتلاقيها.

**الغلطة الشائعة:** تقرا [[FullScanAge]] كرقم أيام عادي وتطبع «آخر فحص كامل من 4294967295 يوم».` },
            { lvl: 'تطبيق', t: R`[[defender-check.ps1]]: تحذير لو [[RealTimeProtectionEnabled]] مش [[True]]، أو [[AntivirusSignatureAge]] أكبر من ٣، أو [[QuickScanAge]] أكبر من ٧، و [[exit 1]] لو فيه أي تحذير.`, done: R`على جهاز سليم الكود ٠. ولو غيّرت شرط التعريفات مؤقتًا لـ [[-ge 0]] بيطبع التحذير والكود ١، من غير ما تقفل أي حاجة في Defender.`, sol: R`~~~powershell
# defender-check.ps1
param([int]$MaxSigAge = 3, [int]$MaxQuickScanAge = 7)
$s = Get-MpComputerStatus
$warn = @()
if (-not $s.RealTimeProtectionEnabled) { $warn += 'real-time protection is off' }
if ($s.AntivirusSignatureAge -gt $MaxSigAge) { $warn += "signatures are $($s.AntivirusSignatureAge) days old" }
if ($s.QuickScanAge -gt $MaxQuickScanAge) { $warn += "last quick scan $($s.QuickScanAge) days ago" }
foreach ($w in $warn) { Write-Warning $w }
if ($warn) { exit 1 }
'Defender OK'
exit 0
~~~

~~~powershell
pwsh -NoProfile -File .\defender-check.ps1; "exit $LASTEXITCODE"
pwsh -NoProfile -File .\defender-check.ps1 -MaxSigAge -1; "exit $LASTEXITCODE"
~~~

~~~text الناتج (7.7 و 5.1)
Defender OK
exit 0
WARNING: signatures are 0 days old
exit 1
~~~

**ليه بيشتغل:** الحدود parameters مش أرقام مكتوبة جوه الشرط، فبدل ما تعدّل السكربت عشان تجرّب الشرط ([[-ge 0]] زي ما التمرين قال)، بتديله [[-MaxSigAge -1]]: صفر أكبر من سالب واحد، فالتحذير طلع والكود ١. ده نفس أثر تعديل الشرط بالظبط، من غير ما تلمس الملف أو تقفل أي حماية. [[$warn]] لستة، فالسكربت بيطبع كل التحذيرات مرة واحدة مش أول واحد بس.

**الغلطة الشائعة:** تجرّب الشرط بإنك تقفل Real-time protection من Windows Security «عشان تشوف التحذير»: كده الجهاز اتفتح فعلًا، وممكن تنسى ترجّعه.` },
            { lvl: 'تحدي', t: R`من Terminal أدمن: فولدر تجربة في TEMP فيه ملفات نصية، و [[Start-MpScan -ScanType CustomScan -ScanPath]] عليه جوه [[Measure-Command]]، وبعدين [[Get-MpThreatDetection]].`, done: R`الفحص بيخلص في ثواني من غير ناتج، و [[Get-MpThreatDetection]] مفيهوش حاجة جديدة بتاريخ النهارده، والوقت اللي اتقاس يديك فكرة لو هتفحص فولدر Downloads كله.`, sol: R`~~~powershell
# من Terminal أدمن (من التوثيق: Start-MpScan محتاج أدمن ومالوش -WhatIf)
$dir = Join-Path $env:TEMP 'lab-scan'
New-Item -ItemType Directory $dir -Force | Out-Null
1..20 | ForEach-Object { Set-Content (Join-Path $dir "note$_.txt") "lab note $_" }
$t = Measure-Command { Start-MpScan -ScanType CustomScan -ScanPath $dir }
'scan took {0:N1}s' -f $t.TotalSeconds
Get-MpThreatDetection | Where-Object InitialDetectionTime -ge (Get-Date).Date
Remove-Item $dir -Recurse
~~~

~~~powershell
# الجزء اللي اتشغّل فعلًا (من غير أدمن)
(Get-Command Start-MpScan).Parameters.ContainsKey('WhatIf')
~~~

~~~text الناتج (7.7 و 5.1)
False
~~~

**ليه كده:** [[Start-MpScan]] ملوش [[-WhatIf]]، فمفيش «تجربة جافة» ليه، وعشان كده الفولدر بتاع التجربة فيه ملفات نصية عادية بس: أسوأ حاجة ممكن تحصل إن الفحص ياخد ثواني. [[Measure-Command]] بيرجّع [[TimeSpan]] ومبيطبعش ناتج الأمر اللي جواه، فالفحص ساكت والوقت بس اللي بيظهر. و [[Get-MpThreatDetection]] متفلتر بتاريخ النهارده ([[(Get-Date).Date]] = النهارده الساعة ١٢ بالليل)، فالمتوقع ميطلعش ولا سطر.

**الغلطة الشائعة:** تحط ملف اختبار EICAR في الفولدر «عشان تشوف detection»: Defender هيمسكه ويعمل quarantine وتنبيه على الجهاز كله. الهدف هنا إنك تقيس الوقت، مش تختبر الكشف.` },
          ],
          flag: "danger",
          deep: {
            why: R`تتأكد إن الحماية شغالة (برامج كتير بتقفلها من غير ما تقول)، أو تفحص فولدر مشروع أو ملف نزّلته قبل ما تشغّله، أو تفهم ليه npm install بطيء، أو تشوف Defender مسك إيه وإمتى. ومن الترمنال تقدر تحطها في سكربت صيانة.`,
            how: R`Defender بيشتغل كخدمة ([[WinDefend]]) وعملية اسمها [[MsMpEng]]، وده اللي بتلاقيه بياكل معالج وقت الـ build أو الفحص (درس Get-Counter). والأوامر دي بتكلّمه عن طريق CIM، والنتيجة object ليه خصائص كتير: [[Get-MpComputerStatus | Format-List *]] بيعرضها كلها.

Tamper Protection بيمنع أي برنامج (حتى سكربت أدمن) من إنه يقفل الحماية الفورية أو يغيّر إعدادات مهمة. لو شغال، [[Set-MpPreference -DisableRealtimeMonitoring $true]] مش هيأثر، وده المقصود. التعديل بيتعمل من واجهة Windows Security بس.

الاستثناءات محتاجة أدمن حتى عشان تتقري، عشان برنامج خبيث شغال كيوزر عادي ميعرفش يستخبى فين. ومع Dev Drive، Defender بيفحص بعد ما الملف يتفتح بدل ما يوقف البرنامج لحد ما يخلص، فالفرق في السرعة كبير والحماية لسه موجودة.

[[MpCmdRun.exe]] في [[C:\Program Files\Windows Defender]] هو أداة CMD لنفس الحاجات، وبتلاقيها في شروحات قديمة.`,
            when: R`فحص دوري سريع، أو قبل ما تشغّل ملف نزّلته، أو لما البيلد بطيء وعايز تقرر في الاستثناءات، أو لما تشك إن الحماية اتقفلت.`,
            mistakes: R`تستثني [[C:\]] أو فولدر الـ Downloads كله «عشان السرعة». أو تقفل الحماية الفورية للتجربة وتنسى. أو تفتكر إن الفحص اليدوي بيغني عن الحماية الفورية. أو تستغرب إن [[(Get-MpPreference).ExclusionPath]] بيقول «Must be an administrator» (ده مقصود). أو تشغّل Start-MpScan في سكربت من غير ما تعرف إنه بيستنى لحد ما الفحص يخلص.`
          },
          teach: R`## الفكرة: الحالة، وبعدين تحديث وفحص واستثناء

الأوامر كلها بتبدأ بـ [[Mp]] (من Malware Protection): [[Get-Mp...]] بتقرا، و [[Update-Mp...]] و [[Start-Mp...]] و [[Add-Mp...]] بتعمل حاجة. جربت سطور القراية على PowerShell 7.6 من غير أدمن، ومحدّثتش ولا فحصت ولا استثنيت حاجة (دول من Terminal أدمن، والناتج من التوثيق).

---

## ١. الحالة

~~~powershell
Get-MpComputerStatus | Select-Object AMRunningMode, RealTimeProtectionEnabled, AntivirusSignatureLastUpdated, QuickScanAge, IsTamperProtected
~~~

[[Get-MpComputerStatus]] بيرجّع object فيه 59 خاصية؛ اخترنا ٥ منهم:

~~~text الناتج
AMRunningMode                 : Normal
RealTimeProtectionEnabled     : True
AntivirusSignatureLastUpdated : 10/5/2026 1:27:49 PM
QuickScanAge                  : 0
IsTamperProtected             : False
~~~

| الخاصية | معناها | هنا |
|---|---|---|
| [[AMRunningMode]] | AM = AntiMalware. [[Normal]] هو الأنتي فيرس الأساسي، و [[Passive Mode]] فيه أنتي فيرس تاني | شغال |
| [[RealTimeProtectionEnabled]] | بيفحص أي ملف بيتفتح أو بيتكتب | شغال |
| [[AntivirusSignatureLastUpdated]] | آخر تحديث للتعريفات (أوصاف البرامج الخبيثة) | امبارح |
| [[QuickScanAge]] | أيام من آخر فحص سريع | 0 = النهارده أو امبارح بالليل |
| [[IsTamperProtected]] | الحماية من إن برنامج يقفل Defender | **مقفولة**، والأحسن تشغّلها من Windows Security |

---

## ٢. حدّث وافحص (أدمن)

~~~powershell
Update-MpSignature
Start-MpScan -ScanType QuickScan
Start-MpScan -ScanType CustomScan -ScanPath "$HOME\Downloads"
~~~

- [[Update-MpSignature]] يحمّل أحدث تعريفات دلوقتي بدل ما يستنى.
- [[-ScanType QuickScan]] فحص سريع للأماكن اللي البرامج الخبيثة بتستخبى فيها (الذاكرة، والـ startup، وفولدرات النظام)، مش الديسك كله.
- [[-ScanType CustomScan -ScanPath]] فولدر واحد بس. و [[$HOME]] فولدر اليوزر بتاعك، فـ [["$HOME\Downloads"]] فولدر التنزيلات.

الأوامر دي بتستنى لحد ما الفحص يخلص (ممكن دقايق)، ولو خلص من غير مشاكل مش بيطبع حاجة.

---

## ٣. اللي اتمسك قبل كده

~~~powershell
Get-MpThreatDetection | Select-Object InitialDetectionTime, ThreatID, Resources
~~~

| الخاصية | معناها |
|---|---|
| [[InitialDetectionTime]] | إمتى اتمسك |
| [[ThreatID]] | رقم التهديد |
| [[Resources]] | الملفات، وكل واحد قبله [[file:_]] |

على الجهاز ده طلع حدث واحد من امبارح على ملف [[.exe]] في Downloads (مش هعرض المسار). ولو عايز اسم التهديد من الرقم:

~~~powershell
Get-MpThreatCatalog -ThreatID 2147745913 | Select-Object ThreatName, SeverityID
~~~

بيرجّع الاسم (زي [[Trojan:...]] أو [[HackTool:...]]، الجزء الأول نوعه) و [[SeverityID]] الخطورة (هنا [[4]]، يعني High. والتوثيق بيعدّها 1 Low و 2 Moderate و 4 High و 5 Severe).

---

## ٤. الاستثناءات

~~~powershell
Add-MpPreference -ExclusionPath "D:\projects"
(Get-MpPreference).ExclusionPath
~~~

- [[Add-MpPreference -ExclusionPath]] يزوّد فولدر لستة «متفحصش هنا» (أدمن). [[Add]] يعني يزوّد على اللستة، و [[Set-MpPreference]] كان هيمسح اللستة ويحط الجديد بس.
- [[Get-MpPreference]] كل إعدادات Defender، والأقواس والنقطة بتاخد منه [[ExclusionPath]].

من غير أدمن:

~~~text الناتج
N/A: Must be an administrator to view exclusions
~~~

ده مقصود: لو برنامج خبيث شغال كيوزر عادي، ميعرفش يقرا الاستثناءات ويستخبى فيها.

---

## ٥. ليه شغال في PowerShell 7؟

موديول Defender ([[ConfigDefender]]) معمول لـ 5.1. لما تكتب الأمر في 7، PowerShell بيفتح 5.1 في الخلفية ويشغّله هناك ويرجّعلك النتيجة. اتأكدت:

~~~text الناتج
(Get-Module ConfigDefender).Path  →  C:\Users\...\AppData\Local\Temp\remoteIpMoProxy_ConfigDefender_1.0_localhost_...psm1
Get-PSSession                     →  WinPSCompatSession  localhost
~~~

الموديول «proxy» في TEMP، والجلسة [[WinPSCompatSession]] هي 5.1 اللي في الخلفية.

---

## ٦. فحص يدوي: [[Start-MpScan]]

| الأمر | بيعمل إيه |
|---|---|
| [[Start-MpScan -ScanType QuickScan]] | فحص سريع (القيم المسموحة في التوثيق: [[QuickScan]] و [[FullScan]] و [[CustomScan]]) |
| [[Start-MpScan -ScanType FullScan]] | فحص كامل لكل الملفات، أطول بكتير من السريع |
| [[Start-MpScan -ScanType CustomScan -ScanPath D:\Downloads]] | فولدر واحد: الأنسب لملف لسه نازل |
| [[Update-MpSignature]] | يحدّث تعريفات الفيروسات قبل الفحص |

الأوامر دي من التوثيق ومااتشغّلتش هنا: الفحص بيشغّل Defender على الجهاز كله ومش تجربة معمل. بعد الفحص، [[Get-MpThreatDetection]] بيعرض اللي اتلقى، و [[(Get-MpComputerStatus).QuickScanEndTime]] بيقول آخر فحص سريع خلص امتى.

---

## الخلاصة

| عايز | الأمر | أدمن؟ |
|---|---|---|
| الحالة | [[Get-MpComputerStatus]] | لأ |
| تحديث | [[Update-MpSignature]] | أيوه |
| فحص سريع / فولدر | [[Start-MpScan -ScanType QuickScan]] / [[CustomScan -ScanPath]] | أيوه |
| اللي اتمسك | [[Get-MpThreatDetection]] | لأ |
| استثناء | [[Add-MpPreference -ExclusionPath]] | أيوه |
| الاستثناءات الحالية | [[(Get-MpPreference).ExclusionPath]] | أيوه |

واستثني فولدر المشاريع بالظبط بس، ولو تقدر استخدم Dev Drive بدل الاستثناء.`,
          lines: [
            R`[[Get-MpComputerStatus]] بيرجّع object كبير عن حالة Microsoft Defender، و [[Select-Object]] بيختار المهم: [[AMRunningMode]] ([[Normal]] يعني Defender هو الحماية الأساسية، و [[Passive Mode]] يعني فيه antivirus تاني ماسك)، و [[RealTimeProtectionEnabled]] الحماية الفورية، و [[AntivirusSignatureLastUpdated]] تاريخ آخر تحديث تعريفات، و [[QuickScanAge]] عدد الأيام من آخر فحص سريع، و [[IsTamperProtected]] لو [[True]] برامج تانية مش هتقدر تقفل Defender.`,
            R`بينزّل أحدث تعريفات الفيروسات دلوقتي بدل ما تستنى التحديث التلقائي (أدمن، ومحتاج نت). بعده شغّل السطر الأول تاني وشوف [[AntivirusSignatureLastUpdated]] اتغيّر.`,
            R`بيشغّل فحص سريع للأماكن اللي البرامج الضارة بتستخبى فيها عادة (الذاكرة والـ startup وفولدرات النظام). الأمر بيستنى لحد ما الفحص يخلص (دقايق)، وبعده [[QuickScanAge]] يبقى صفر. ولو لقى حاجة بيتعامل معاها حسب إعدادات Defender.`,
            R`[[-ScanType CustomScan]] بيفحص المسار اللي في [[-ScanPath]] بس، هنا فولدر Downloads (أكتر مكان بتيجي منه ملفات من برّه). [[$HOME]] جوه [[" "]] بيتبدّل بفولدر بروفايلك. مفيد بعد ما تنزّل ملفات كتير من مكان مش متأكد منه.`,
            R`[[Get-MpThreatDetection]] بيعرض اللي Defender مسكه قبل كده: [[InitialDetectionTime]] وقت ما اكتشفه، و [[ThreatID]] رقم التهديد (تجيب اسمه بـ [[Get-MpThreat]])، و [[Resources]] مسارات الملفات اللي كان فيها. لو مطلعش حاجة يبقى مفيش اكتشافات متسجلة.`,
            R`بيزوّد فولدر لستة الاستثناءات (أدمن): Defender مش هيفحصه، فالـ build و [[npm install]] بيبقوا أسرع. [[Add-MpPreference]] بيزوّد على الموجود، أما [[Set-MpPreference -ExclusionPath]] بيمسح اللستة القديمة ويكتب فوقها. وأي ملف ضار يتحط في الفولدر ده مش هيتمسك، فاستثني فولدر مشاريعك بس مش Downloads.`,
            R`[[(Get-MpPreference)]] بيجيب الإعدادات و [[.ExclusionPath]] لستة الفولدرات المستثناة. من ترمنال عادي بيطلع «N/A: Must be an administrator to view exclusions» بدل اللستة، عشان برنامج ضار ميعرفش يستخبى فين؛ افتح ترمنال أدمن.`
          ],
          sol: R`جربت العرض بس على PowerShell 7.6 من غير أدمن. [[Get-MpComputerStatus]] طلع [[AMRunningMode : Normal]] و [[RealTimeProtectionEnabled : True]] و [[AntivirusSignatureLastUpdated]] بتاريخ النهارده الصبح، و [[QuickScanAge : 0]] (فيه quick scan اتعمل امبارح بالليل لوحده)، و [[IsTamperProtected : False]]. يعني Tamper Protection مقفول على الجهاز ده، والأحسن تشغّله من Windows Security.

[[Get-MpThreatDetection]] مطلّعش حاجة (مفيش حاجة اتمسكت). و [[(Get-MpPreference).ExclusionPath]] من غير أدمن طلع [[N/A: Must be an administrator to view exclusions]]. و [[Get-Module ConfigDefender]] بعد ما الأمر اشتغل طلع مساره جوه TEMP في فولدر اسمه بيبدأ بـ [[remoteIpMoProxy_ConfigDefender]]، و [[Get-PSSession]] طلع [[WinPSCompatSession]]، يعني فعلًا بيشتغل عن طريق 5.1. (محدّثتش ولا فحصت ولا استثنيت حاجة وأنا بكتب الدرس.)`
        },
        {
          cmd: "Checkpoint-Computer",
          title: "نقطة استرجاع قبل أي تغيير خطير",
          desc: R`نقطة الاسترجاع (restore point) صورة من ملفات النظام والـ registry والدرايفرات في لحظة معينة. لو عملت واحدة قبل تغيير خطير (درايفر، برنامج بيعدّل في النظام، registry، سكربت من النت) والجهاز باظ بعدها، ترجّع النظام للنقطة دي. ملفاتك الشخصية مش بتتلمس، لا بتتحفظ ولا بترجع، فدي مش backup.

[[Enable-ComputerRestore -Drive "C:\"]] بيشغّل System Protection على ديسك ويندوز (على أجهزة كتير بيبقى مقفول من الأول). و [[Checkpoint-Computer -Description]] بيعمل نقطة باسم يفهّمك اتعملت ليه، و [[-RestorePointType]] نوعها: الافتراضي [[APPLICATION_INSTALL]]، وفيه [[MODIFY_SETTINGS]] و [[DEVICE_DRIVER_INSTALL]] و [[APPLICATION_UNINSTALL]]. و [[Get-ComputerRestorePoint]] بيعرض النقط اللي موجودة بالوقت والوصف والرقم. و [[rstrui]] بيفتح شاشة System Restore اللي بترجّع منها.

حد اليوم: الأوامر دي مش بتعمل أكتر من نقطة كل 24 ساعة. لو فيه نقطة اتعملت من أقل من 24 ساعة، بيطلع [[A new system restore point cannot be created because one has already been created within the past 24 hours.]] ومش بيعمل حاجة. الحد ده بيتحكم فيه قيمة [[SystemRestorePointCreationFrequency]] (DWORD بالدقايق) في [[HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\SystemRestore]]: 0 يعني مفيش حد، ولو القيمة مش موجودة يبقى 24 ساعة. والسطر الأخير بيقراها.

النسخة: الأوامر دي جزء من Windows PowerShell 5.1، ومش جوه PowerShell 7 نفسه. لكن 7 على ويندوز بيشغّلها عن طريق 5.1 في الخلفية لوحده (Windows compatibility): جربت [[Get-Command Checkpoint-Computer]] في 7.6 ولقيته جاي من موديول بيتعمل في TEMP، والجلسة [[WinPSCompatSession]]. ولو عايز تضمن، شغّلها من 5.1 مباشرة: [[powershell -NoProfile -Command "..."]] (السطر الرابع، والنص جوه علامات تنصيص مفردة جوه المزدوجة). والكل محتاج Terminal أدمن، والنقط موجودة في ويندوز 10 و 11 بس (مش Server).`,
          example: R`Enable-ComputerRestore -Drive "C:\"
Checkpoint-Computer -Description "Before GPU driver update" -RestorePointType MODIFY_SETTINGS
Get-ComputerRestorePoint
powershell -NoProfile -Command "Checkpoint-Computer -Description 'Before registry tweak'"
rstrui
Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\SystemRestore" -Name SystemRestorePointCreationFrequency -ErrorAction SilentlyContinue`,
          try: R`من Terminal أدمن: اعرض النقط الموجودة، ولو مفيش، شغّل System Protection واعمل نقطة باسم واضح قبل ما تسطّب الدرايفر أو البرنامج الجاي.`,
          practice: [
            { lvl: 'سريع', t: R`من Terminal أدمن في Windows PowerShell 5.1: [[Get-ComputerRestorePoint | Select-Object SequenceNumber, Description, CreationTime]].`, done: R`لستة النقط بأوصافها (أو ولا حاجة لو System Protection مقفول)، ومن نافذة عادية [[Access denied]] زي ما الدرس قال.`, sol: R`~~~powershell
# Windows PowerShell 5.1 (Get-ComputerRestorePoint مش موجود في 7)
Get-ComputerRestorePoint | Select-Object SequenceNumber, Description, CreationTime
~~~

~~~text الناتج من نافذة عادية (5.1)
Get-ComputerRestorePoint : Access denied
    + FullyQualifiedErrorId : GetWMIManagementException,Microsoft.PowerShell.Commands.GetComputerRestorePointCommand
~~~

**قراءة الناتج:** من نافذة عادية الرفض [[Access denied]] زي ما الدرس قال، والـ ID بيقول إنه جاي من WMI (النقط متخزنة في WMI مش في ملفات تقدر تقراها).

**من Terminal أدمن (من التوثيق):** جدول فيه [[SequenceNumber]] (رقم بيزيد مع كل نقطة) و [[Description]] (زي «Windows Update» أو «Installed ...») و [[CreationTime]]. ولو System Protection مقفول على C: مش هيطلع ولا سطر ولا error، فده معناه «مفيش نقط» مش «فشل».

**الغلطة الشائعة:** تشغّل الأمر في pwsh 7 وتستنتج إنه «مش موجود على الجهاز»: الأمر ده موجود في Windows PowerShell 5.1 بس، و [[Checkpoint-Computer]] بس هو اللي رجع في 7.` },
            { lvl: 'تطبيق', t: R`[[Checkpoint-Computer]] ملوش [[-WhatIf]] (اتأكد بـ [[(Get-Command Checkpoint-Computer).Parameters.ContainsKey('WhatIf')]])، فاعمل function [[New-SafePoint -Description]] بـ [[SupportsShouldProcess]] بتسأل [[$PSCmdlet.ShouldProcess]] قبل ما تنادي Checkpoint-Computer.`, done: R`[[ContainsKey]] بيرجّع [[False]] في 7.7 و 5.1، و [[New-SafePoint "test" -WhatIf]] بيطبع سطر What if بتاعك من نافذة عادية ومن غير ما أي نقطة تتعمل.`, sol: R`~~~powershell
(Get-Command Checkpoint-Computer).Parameters.ContainsKey('WhatIf')

function New-SafePoint {
    [CmdletBinding(SupportsShouldProcess)]
    param([Parameter(Mandatory)][string]$Description)
    if ($PSCmdlet.ShouldProcess($Description, 'Create system restore point')) {
        Checkpoint-Computer -Description $Description -RestorePointType MODIFY_SETTINGS
    }
}
New-SafePoint "test" -WhatIf
~~~

~~~text الناتج (7.7 و 5.1، من نافذة عادية)
False
What if: Performing the operation "Create system restore point" on target "test".
~~~

**ليه بيشتغل:** [[SupportsShouldProcess]] بيدّي الـ function بتاعتك [[-WhatIf]] و [[-Confirm]] ببلاش. ولما تبعت [[-WhatIf]]، [[$PSCmdlet.ShouldProcess]] بيطبع السطر ويرجّع [[False]]، فـ [[Checkpoint-Computer]] مبيتناداش خالص. النص اللي في السطر هو اللي انت كتبته: الأول ([[$Description]]) هو الـ target، والتاني هو اسم العملية. و [[Checkpoint-Computer]] موجود في 7.7 و 5.1 الاتنين، ومن غير [[-WhatIf]] في الاتنين.

**الغلطة الشائعة:** تكتب [[Checkpoint-Computer ... -WhatIf:$WhatIfPreference]] جوه الـ function: الأمر مافيهوش parameter بالاسم ده، فهيطلع error إن الـ parameter مش موجود، حتى في التشغيل العادي.` },
            { lvl: 'تحدي', t: R`سكربت قبل أي تغيير خطير: يعدّ النقط، ويعمل نقطة، ويعدّ تاني، ولو العدد مزادش يقف ويقولك إن ويندوز رفض (الحد الافتراضي نقطة كل ٢٤ ساعة) بدل ما يكمّل وانت فاكر إن عندك نقطة.`, done: R`أول مرة العدد بيزيد ١ والسكربت بيكمّل، وتاني مرة في نفس اليوم بيطلع تحذير من ويندوز والعدد زي ما هو والسكربت بيقف بكود مش صفر.`, sol: R`~~~powershell
# safe-change.ps1 (من التوثيق: محتاج Terminal أدمن في 5.1 عشان Get-ComputerRestorePoint)
$before = @(Get-ComputerRestorePoint).Count
Checkpoint-Computer -Description "before change $(Get-Date -Format 'yyyy-MM-dd HH:mm')" -RestorePointType MODIFY_SETTINGS -WarningVariable w
$after = @(Get-ComputerRestorePoint).Count
if ($after -le $before) {
    Write-Warning "Windows did not create a restore point ($($w -join ' ')). Stopping."
    exit 1
}
"restore point created ($before -> $after), continuing"
~~~

**ليه بيشتغل:** ويندوز بيرفض نقطة جديدة لو فيه نقطة اتعملت في آخر ٢٤ ساعة (القيمة في الريجستري [[SystemRestorePointCreationFrequency]] بالدقايق، والافتراضي ١٤٤٠)، والرفض ده بييجي **تحذير** مش error، فالسكربت كان هيكمّل لو ماعدّش. [[-WarningVariable w]] بيمسك نص التحذير عشان تطبعه، والمقارنة [[$after -le $before]] هي الدليل الحقيقي.

**من التوثيق (ماتشغّلش):** أول مرة في اليوم: [[restore point created (4 -> 5), continuing]] والكود ٠. تاني مرة: تحذير ويندوز بإن النقطة ماتعملتش لأن فيه واحدة في آخر ١٤٤٠ دقيقة، وبعده تحذيرك والكود ١. ماتشغّلش هنا لأن عمل نقطة استرجاع تغيير على الجهاز ومحتاج أدمن.

**الجزء اللي اتشغّل فعلًا:** [[New-SafePoint "test" -WhatIf]] من التمرين اللي فات، و [[Get-ComputerRestorePoint]] من نافذة عادية في 5.1 رجّع [[Access denied]]، فالسكربت ده من نافذة عادية هيقع في أول سطر.

**الغلطة الشائعة:** تعتمد على [[$?]] أو try/catch عشان تعرف إن النقطة اتعملت: التحذير مش error، فالاتنين هيقولوا «تمام».` },
          ],
          flag: "danger",
          deep: {
            why: R`تحديث درايفر كارت الشاشة خلى الشاشة سودا، أو برنامج «تنضيف» عبث في الـ registry، أو سكربت tweaks من النت بوّظ حاجة. من غير نقطة استرجاع الحل غالبًا Reset أو تسطيب من جديد. مع نقطة، ترجع في ربع ساعة.`,
            how: R`النقطة بتحفظ ملفات النظام (System32 والدرايفرات والبرامج المتسطبة) والـ registry باستخدام Volume Shadow Copy، ومش بتلمس Documents ولا Desktop ولا Downloads. الرجوع بيلغي البرامج والدرايفرات اللي اتسطبت بعدها، ويرجّع اللي اتمسح من النوع ده.

System Protection بياخد نسبة من الديسك للنقط (بتظبطها من System Properties ← System Protection ← Configure)، ولما تتملى بيمسح الأقدم. وويندوز نفسه بيعمل نقط لوحده قبل تحديثات معينة وتسطيب درايفرات، بس مش دايمًا.

لو ويندوز مش بيفتح خالص، [[rstrui]] مش هيفيد. ساعتها من شاشة الاسترجاع (Advanced startup ← Troubleshoot ← Advanced options ← System Restore)، وبتوصلها لو ويندوز فشل يبوّت كذا مرة، أو من [[shutdown /r /o]] (درس «shutdown /s /t»).

قيمة [[SystemRestorePointCreationFrequency]] بتتغير بـ [[Set-ItemProperty]] (أدمن)، وبرامج و scripts كتير بتحطها 0 أو رقم صغير. ده مفيد لو بتعمل نقط كتير في يوم تجارب، بس كتر النقط بيمسح القديم أسرع.`,
            when: R`قبل أي درايفر، أو برنامج بيعدّل في النظام، أو تعديل registry، أو سكربت إعدادات من النت، أو تجارب على إعدادات النظام.`,
            mistakes: R`تفتكرها backup لملفاتك. أو تعمل نقطة وتلاقيها مش موجودة لأن System Protection مقفول أصلًا. أو تعمل نقطتين ورا بعض في نفس اليوم والتانية متتعملش (حد الـ 24 ساعة). أو تشغّلها من Terminal عادي فيطلع Access denied. أو تعتمد عليها لو الديسك نفسه باظ أو اتشفّر من ransomware (النقط على نفس الديسك).`
          },
          teach: R`## الفكرة: شغّل الخاصية، اعمل نقطة، واعرف ترجع إزاي

نقطة الاسترجاع صورة من ملفات النظام والـ registry. المثال: تشغّل System Protection، تعمل نقطة، تعرض النقط، وتفتح شاشة الرجوع، وتقرا حد «نقطة كل 24 ساعة». كله Terminal أدمن ما عدا السطر الأخير. جربت القراية بس على PowerShell 7.6 و 5.1 من غير أدمن، ومعملتش نقطة.

---

## ١. شغّل System Protection

~~~powershell
Enable-ComputerRestore -Drive "C:\"
~~~

[[-Drive "C:\"]] الديسك اللي ويندوز عليه. على أجهزة كتير الخاصية دي مقفولة من المصنع، ومن غيرها [[Checkpoint-Computer]] مش هيعمل حاجة. ولاحظ [[\]] بعد [[C:]]: التوثيق بيطلب الحرف ونقطتين و backslash.

---

## ٢. اعمل نقطة

~~~powershell
Checkpoint-Computer -Description "Before GPU driver update" -RestorePointType MODIFY_SETTINGS
~~~

| الحتة | معناها |
|---|---|
| [[Checkpoint]] | نقطة تفتيش، يعني «احفظ الحالة دي» |
| [[-Description]] | اسم يفكّرك اتعملت ليه. اكتبه واضح |
| [[-RestorePointType]] | نوعها: [[APPLICATION_INSTALL]] (الافتراضي)، [[APPLICATION_UNINSTALL]]، [[DEVICE_DRIVER_INSTALL]]، [[MODIFY_SETTINGS]] |

النوع بيظهر جنب النقطة في القايمة بس، ومش بيغيّر إيه اللي بيتحفظ. ولو نجح الأمر مش بيطبع حاجة (حسب التوثيق).

---

## ٣. النقط الموجودة

~~~powershell
Get-ComputerRestorePoint
~~~

بيعرض كل نقطة بالوقت والوصف والرقم ([[SequenceNumber]]). من غير أدمن في النسختين:

~~~text الناتج
Access denied
~~~

---

## ٤. نفس الأمر من 5.1 مباشرة

~~~powershell
powershell -NoProfile -Command "Checkpoint-Computer -Description 'Before registry tweak'"
~~~

الأوامر دي جزء من Windows PowerShell 5.1، و 7 بيشغّلها عن طريق 5.1 في الخلفية. اتأكدت في 7.6:

~~~text الناتج
(Get-Command Checkpoint-Computer).CommandType  →  Function
.Module.Path                                   →  C:\Users\...\Temp\remoteIpMoProxy_MicrosoftPowerShellManagement_3.1.0.0_localhost_...psm1
~~~

في 7 هو [[Function]] (غلاف بيبعت لـ 5.1)، وفي 5.1 نفسه [[Cmdlet]] حقيقي. السطر الرابع بيتخطى الوسيط:

- [[powershell]] من غير [[w]] في الآخر هو 5.1 ([[pwsh]] هو 7).
- [[-NoProfile]] من غير ما يحمّل ملف الإعدادات بتاعك (أسرع وأنضف).
- [[-Command "..."]] نفّذ ده واقفل.
- النص جوه [[' ']] لأن الأمر كله جوه [[" "]]. لو استخدمت [[" "]] جوه [[" "]] الأمر هيتقطع.

---

## ٥. الرجوع

~~~powershell
rstrui
~~~

[[rstrui]] (Restore UI) بيفتح شاشة System Restore، وتختار منها النقطة. ده برنامج بواجهة، فمشغّلتهوش هنا.

---

## ٦. حد الـ 24 ساعة

~~~powershell
Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\SystemRestore" -Name SystemRestorePointCreationFrequency -ErrorAction SilentlyContinue
~~~

- [[Get-ItemProperty]] بيقرا قيمة من الـ registry، و [[HKLM:\...]] مفتاح إعدادات System Restore للجهاز كله.
- [[-Name SystemRestorePointCreationFrequency]] القيمة اللي بتحدد أقل وقت بين نقطتين، **بالدقايق**.
- [[-ErrorAction SilentlyContinue]] لأن القيمة غالبًا مش موجودة، ومن غيره هيطلع error أحمر.

| القيمة | المعنى |
|---|---|
| مش موجودة (الأمر مطلّعش حاجة) | الافتراضي: نقطة واحدة كل 24 ساعة |
| [[0]] | من غير حد |
| أي رقم | دقايق |

على الجهاز ده:

~~~text الناتج
SystemRestorePointCreationFrequency
-----------------------------------
                                  1
~~~

يعني حد أو برنامج غيّرها لدقيقة واحدة. ولو القيمة مش موجودة وعملت نقطتين في يوم، التانية مش بتتعمل وبيطلع تحذير إن فيه نقطة اتعملت خلال 24 ساعة (حسب التوثيق).

---

## ٧. اقرا نقط الاستعادة: [[Get-ComputerRestorePoint]]

~~~powershell
try { Get-ComputerRestorePoint -ErrorAction Stop } catch { $_.Exception.Message; $_.FullyQualifiedErrorId }
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1 و PowerShell 7.7 من غير أدمن (نفس السطرين)
Access denied 
GetWMIManagementException,Microsoft.PowerShell.Commands.GetComputerRestorePointCommand
~~~

[[Get-ComputerRestorePoint]] بيعرض نقط الاستعادة اللي [[Checkpoint-Computer]] عملها (أو ويندوز لوحده قبل تحديث): [[SequenceNumber]] و [[Description]] و [[CreationTime]] و [[RestorePointType]]. بس محتاج **أدمن** حتى للقراية. وهو مش جزء من 7، لكن زي [[Get-WmiObject]] بيشتغل فيه بالـ compatibility: جربناه في 7.7 ورجّع نفس [[Access denied]]، و [[(Get-Command Get-ComputerRestorePoint).CommandType]] هناك [[Function]]. من نافذة أدمن: [[Get-ComputerRestorePoint | Select-Object SequenceNumber, Description, CreationTime]] (الأعمدة من التوثيق؛ مااتشغّلش هنا كأدمن). و [[Restore-Computer -RestorePoint <رقم>]] بيرجّع الجهاز لنقطة وبيعمل restart، فده للطوارئ بس.

---

## الخلاصة

| الخطوة | الأمر |
|---|---|
| شغّل الخاصية | [[Enable-ComputerRestore -Drive "C:\"]] |
| اعمل نقطة | [[Checkpoint-Computer -Description "..."]] |
| اعرض | [[Get-ComputerRestorePoint]] |
| ارجع | [[rstrui]] |
| الحد | [[SystemRestorePointCreationFrequency]] بالدقايق |

ونقطة الاسترجاع للنظام بس، مش backup لملفاتك.`,
          lines: [
            R`بيشغّل System Protection على ديسك C (أدمن)، ومن غيره ويندوز مش بيعمل نقط استرجاع خالص و [[Checkpoint-Computer]] بيفشل. [[-Drive]] لازم بالشكل [[C:\]] بالشرطة في الآخر.`,
            R`بيعمل نقطة استرجاع (أدمن): نسخة من ملفات النظام والـ registry تقدر ترجعلها لو حاجة باظت. [[-Description]] اسم واضح هتلاقيه في شاشة الرجوع، فاكتب اللي هتعمله بعدها. و [[-RestorePointType MODIFY_SETTINGS]] نوعها «تعديل إعدادات» (الافتراضي [[APPLICATION_INSTALL]]). ملفاتك الشخصية مش جوه النقطة، دي مش باك أب.`,
            R`بيعرض النقط الموجودة (أدمن، حتى للعرض): [[CreationTime]] وقتها، و [[Description]] الاسم اللي كتبته، و [[SequenceNumber]] رقمها اللي بتستخدمه مع [[Restore-Computer]]. لو النقطة اللي لسه عاملها مش ظاهرة، غالبًا اتمنعت بحد الـ 24 ساعة (السطر الأخير).`,
            R`الأوامر دي أصلها في Windows PowerShell 5.1، و PowerShell 7 بيشغّلها عن طريقه في الخلفية. السطر ده بيشغّل [[powershell]] (يعني 5.1، مش [[pwsh]]) مباشرة بالأمر بين [[" "]]، والوصف جواه بين [[' ']] عشان علامات التنصيص متتلخبطش. [[-NoProfile]] بيتخطى ملف البروفايل فيشتغل أسرع ومن غير مفاجآت.`,
            R`بيفتح شاشة System Restore الرسومية: تختار نقطة من اللستة، وويندوز بيعمل restart ويرجّع ملفات النظام والبرامج لحالتها وقتها. بتشتغل كمان من شاشة Advanced Startup لو ويندوز مش راضي يقوم.`,
            R`بيقرا القيمة اللي بتحدد أقل وقت بين نقطتين بالدقايق. [[-ErrorAction SilentlyContinue]] لأن القيمة غالبًا مش موجودة، وساعتها ويندوز بيستخدم 24 ساعة: يعني لو اتعملت نقطة من أقل من 24 ساعة، [[Checkpoint-Computer]] بيطلع تحذير ومش بيعمل جديدة. لو القيمة [[0]] مفيش حد.`
          ],
          sol: R`جربت القراية بس من غير أدمن. [[Get-ComputerRestorePoint]] في 7.6 وفي 5.1 الاتنين طلعوا [[Access denied]]، يعني حتى عرض النقط محتاج أدمن. و [[Get-Command Checkpoint-Computer]] في 7.6 طلع [[Function]] من موديول [[Microsoft.PowerShell.Management]] بس مساره في TEMP في فولدر اسمه بيبدأ بـ [[remoteIpMoProxy_MicrosoftPowerShellManagement]]، و [[Get-PSSession]] طلع [[WinPSCompatSession]]، يعني 7 بيشغّله فعلًا عن طريق 5.1.

وقراية الـ registry (مش محتاجة أدمن) طلعت [[SystemRestorePointCreationFrequency : 1]]، يعني على الجهاز ده حد أو برنامج غيّر الحد لدقيقة واحدة بدل 24 ساعة. (معملتش نقطة ولا شغّلت System Protection وأنا بكتب الدرس.) حسب التوثيق Checkpoint-Computer مش بيطبع حاجة لو نجح، فاتأكد بـ [[Get-ComputerRestorePoint]].`
        },
        {
          cmd: "Win32_StartupCommand",
          title: "إيه اللي بيشتغل مع ويندوز؟",
          desc: R`كل برنامج بيقوم لوحده مع ويندوز بياخد وقت في الـ boot ورام طول اليوم. [[Get-CimInstance Win32_StartupCommand]] بيلم البرامج دي من أشهر مكانين: مفاتيح [[Run]] في الـ registry وفولدرات Startup. والمثال كمان بيقرا مفتاح Run بنفسه، وفولدر Startup، والمهام المجدولة اللي بتشتغل عند الدخول. كله قراية بس ومن غير أدمن.

أعمدة Win32_StartupCommand: [[Name]] الاسم، و [[Command]] الأمر اللي بيتشغّل، و [[Location]] جاي منين: [[Startup]] الفولدر، أو مفتاح [[Run]] تحت [[HKU\...]] لليوزر ده، أو تحت [[HKLM\...]] لكل اليوزرز، و [[User]] لمين ([[Public]] يعني الكل).

[[HKCU:\Software\Microsoft\Windows\CurrentVersion\Run]] مفتاح الـ registry لليوزر الحالي، و [[Get-ItemProperty]] بيقرا القيم اللي فيه: كل قيمة اسم البرنامج وجنبها الأمر، و [[Select-Object * -ExcludeProperty PS*]] بيشيل الخصائص اللي PowerShell بيزوّدها زي [[PSPath]]. و [[[Environment]::GetFolderPath("Startup")]] مسار فولدر Startup بتاعك، نفس اللي بيفتحه [[shell:startup]] (درس «shell:startup» في تاب «اختصارات النظام»). و [[Get-ScheduledTask]] مع الفلتر بيدوّر على المهام المتشغّلة اللي trigger بتاعها [[MSFT_TaskLogonTrigger]] (عند الدخول)، من غير مهام ويندوز اللي تحت [[\Microsoft\]] (درس Register-ScheduledTask). و [[-and]] يعني الشروط التلاتة لازم يتحققوا.

القفل بأمان: من Task Manager ← Startup apps، أو Settings ← Apps ← Startup. ده بيعلّم البرنامج Disabled من غير ما يمسح حاجة، فتقدر ترجّعه. متمسحش قيم من مفتاح Run بإيدك غير لو عارف هي بتاعة إيه. وخلي بالك: Win32_StartupCommand بيعرض البرامج حتى لو انت قافلها من Task Manager، لأن القفل بيتسجّل في مكان تاني (الـ solCode بيقراه). كله شغال في 5.1 و 7.`,
          example: R`Get-CimInstance Win32_StartupCommand | Select-Object Name, Location, User
Get-ItemProperty "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run" | Select-Object * -ExcludeProperty PS*
Get-ChildItem ([Environment]::GetFolderPath("Startup"))
Get-ScheduledTask | Where-Object { $_.State -ne "Disabled" -and $_.TaskPath -notlike "\Microsoft\*" -and $_.Triggers.CimClass.CimClassName -contains "MSFT_TaskLogonTrigger" } | Select-Object TaskName, TaskPath, State`,
          try: R`اعرف كام برنامج بيقوم مع ويندوز عندك، وأنهي واحد منهم انت مش محتاجه، واقفله من Task Manager ← Startup apps. وبعدين شغّل الـ solCode وشوف علامة Disabled.`,
          practice: [
            { lvl: 'سريع', t: R`[[Get-CimInstance Win32_StartupCommand | Group-Object Location | Select-Object Count, Name]]`, done: R`كام برنامج من مفتاح Run بتاع اليوزر (بيبدأ بـ [[HKU\]])، وكام من [[HKLM]]، وكام من فولدر Startup، ومجموعهم بيساوي [[@(Get-CimInstance Win32_StartupCommand).Count]].`, sol: R`~~~powershell
$all = @(Get-CimInstance Win32_StartupCommand)
$all | Group-Object Location | Select-Object Count, Name
'total: ' + $all.Count
~~~

~~~text الناتج (7.7؛ الـ SID متغيّر)
Count Name
----- ----
    3 HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Run
    9 HKU\S-1-5-21-...\SOFTWARE\Microsoft\Windows\CurrentVersion\Run
    1 Startup
total: 13
~~~

**قراءة الناتج:** ٩ من مفتاح Run بتاع اليوزر (بيبدأ بـ [[HKU\]] ومعاه الـ SID بتاعك، وده نفس [[HKCU]] بس من ناحية WMI)، و ٣ من [[HKLM]] (لكل اليوزرز)، وواحد من فولدر Startup. المجموع ٣ + ٩ + ١ = ١٣ = [[$all.Count]]. في 5.1 نفس الأرقام بس ترتيب المجموعات مختلف (Startup طلعت الأول)، لأن [[Group-Object]] مبيرتبش إلا لو قلتله.

**ليه [[@(...)]]:** لو على جهاز تاني فيه برنامج واحد بس، [[.Count]] من غير [[@()]] كان ممكن يرجع حاجة غلط في 5.1.

**الغلطة الشائعة:** تفتكر إن دي «كل» حاجة بتقوم مع ويندوز: المهام المجدولة والخدمات مش هنا خالص.` },
            { lvl: 'تطبيق', t: R`استخدم الـ solCode بتاع الدرس ([[StartupApproved\Run]]) وطلّع البرامج اللي «شغالة فعلًا» بس، وقارن العدد بـ Task Manager ← Startup apps (اللي Status بتاعها Enabled).`, done: R`العدد بتاعك قريب من عدد Enabled في Task Manager، وأي برنامج قفلته من هناك مش في لستك، حتى لو [[Win32_StartupCommand]] لسه بيعرضه.`, sol: R`~~~powershell
$all = @(Get-CimInstance Win32_StartupCommand)
$approved = @{}
foreach ($k in 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\StartupApproved\Run',
               'HKLM:\Software\Microsoft\Windows\CurrentVersion\Explorer\StartupApproved\Run',
               'HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\StartupApproved\StartupFolder') {
    $p = Get-ItemProperty $k -ErrorAction SilentlyContinue
    if ($p) { foreach ($prop in $p.PSObject.Properties | Where-Object Name -notlike 'PS*') { $approved[$prop.Name] = ($prop.Value[0] % 2 -eq 0) } }
}
$enabled = @($all | Where-Object { -not ($approved.ContainsKey($_.Name) -and -not $approved[$_.Name]) })
'Win32_StartupCommand: ' + $all.Count + '; really enabled: ' + $enabled.Count
$enabled.Name
~~~

~~~text الناتج (7.7 و 5.1؛ أسامي البرامج متغيّرة)
Win32_StartupCommand: 13; really enabled: 8
LabChat
LabCloudSync
LabTabletDriver
SecurityHealth
...
~~~

**ليه بيشتغل:** لما تقفل برنامج من Task Manager ← Startup apps، ويندوز مبيمسحش السطر من مفتاح Run، بيكتب قيمة binary بنفس الاسم في [[StartupApproved]]، وأول بايت فيها رقم زوجي (2 أو 6) = شغال، وفردي (3 أو 7) = مقفول. [[Win32_StartupCommand]] مبيقراش المفتاح ده خالص، فبيعرض الـ ١٣ كلهم. بعد الفلتر فضل ٨، يعني ٥ مقفولين. قارن الرقم ده بعدد Enabled في Task Manager ← Startup apps على جهازك (المقارنة بالشاشة نفسها ماتعملتش هنا عشان التجربة من غير واجهة). البرنامج اللي مالوش قيمة في [[StartupApproved]] خالص بيتحسب شغال، لأن ده معناه إنه عمره ما اتقفل.

**الغلطة الشائعة:** تعدّ القيم المقفولة في [[StartupApproved]] نفسها (كانت ٨ على جهاز التجربة) وتطرحها من ١٣: المفتاح ده فيه بقايا برامج اتشالت من زمان، فالعدد مش هيطابق.` },
            { lvl: 'تحدي', t: R`لقطة قبل وبعد: احفظ الأسامي في [[startup-before.csv]]، وبعدين سطّب برنامج أو فعّل واحد من Task Manager، وسكربت بيطبع الجديد بس (الاسم اللي مش في الملف القديم) بـ [[-notin]].`, done: R`من غير أي تغيير السكربت مبيطبعش حاجة، وبعد التغيير بيطبع اسم البرنامج الجديد بس، ولو شلت برنامج بيقولك «اتشال» برضه.`, sol: R`~~~powershell
# مرة: خد اللقطة
$csvArgs = @{ Encoding = 'utf8' }
if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
Get-CimInstance Win32_StartupCommand | Select-Object Name, Location | Export-Csv .\startup-before.csv @csvArgs

# بعدين (بعد ما تسطّب أو تفعّل حاجة): قارن
$before = Import-Csv .\startup-before.csv
$now = @(Get-CimInstance Win32_StartupCommand | Select-Object Name, Location)
$now    | Where-Object { $_.Name -notin $before.Name } | ForEach-Object { "new:     $($_.Name)" }
$before | Where-Object { $_.Name -notin $now.Name }    | ForEach-Object { "removed: $($_.Name)" }
~~~

~~~text الناتج (7.7 و 5.1)
(من غير تغيير: ولا سطر)

(بعد تغيير متمثّل في التجربة: شلنا أول اسم وزوّدنا LabNewApp)
new:     LabNewApp
removed: LabChat
~~~

**ليه بيشتغل:** [[$before.Name]] بيطلع لستة الأسامي كلها من الـ CSV (member enumeration)، و [[-notin]] بيسأل «الاسم ده مش في اللستة دي؟». المقارنة في الاتجاهين: الجديد = في دلوقتي ومش في القديم، واللي اتشال = في القديم ومش في دلوقتي. في التجربة ماسطّبناش حاجة بجد: عملنا نسخة من اللستة الحالية من غيرأول اسم وزوّدنا [[LabNewApp]]، والسكربت طلّع الاتنين بالظبط.

**ليه الـ splat:** في 7 [[-NoTypeInformation]] اتلغى وبيطبع تحذير [[Parameter 'NoTypeInformation' is obsolete]] (اتشاف فعلًا في 7.7)، وفي 5.1 من غيره أول سطر في الملف بيبقى [[#TYPE ...]]. الـ splat بيحطّه في 5.1 بس.

**الغلطة الشائعة:** تقارن في اتجاه واحد بس (الجديد): برنامج اتشال أو اتقفل مش هيظهر خالص، وانت محتاج تعرف الاتنين. ([[Compare-Object $before $now -Property Name]] بيعمل الاتجاهين مع بعض برضه، وعلامة [[=>]] أو [[<=]] بتقولك الاسم موجود في أنهي ناحية.)` },
          ],
          deep: {
            why: R`الجهاز بياخد دقايق بعد الدخول لحد ما يبقى سريع، أو الرام مليانة من غير ما تفتح حاجة، أو أيقونات كتير جنب الساعة. أغلب البرامج بتحط نفسها في الـ startup وقت التسطيب من غير ما تسأل. والأوامر دي بتوريك القايمة كاملة، بما فيها المهام المجدولة اللي Task Manager مش بيعرضها في Startup apps.`,
            how: R`أماكن الـ startup كتير، وأشهرها: مفتاح Run لليوزر (HKCU) ولكل اليوزرز (HKLM)، و RunOnce (مرة واحدة)، وفولدر Startup لليوزر ولكل اليوزرز، والمهام المجدولة بـ trigger عند الدخول أو عند التشغيل، والخدمات اللي StartupType بتاعها Automatic (درس Get-Service). أداة Autoruns من Sysinternals بتعرض كل الأماكن دي لو عايز الصورة الكاملة.

Task Manager لما بيقفل برنامج من Startup apps بيكتب علامة في [[HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\StartupApproved\Run]]: قيمة باسم البرنامج أول بايت فيها 2 لو شغال و 3 لو متقفل (ده اللي لاحظته، ومش موثّق رسمي). الـ solCode بيقرا البايت ده: [[% 2]] باقي القسمة على 2، فـ 3 يدّي 1 (Disabled) و 2 يدّي 0.

المهام المجدولة اللي في المثال ممكن تبقى updaters (Google وغيرها) أو برامج الشركة المصنّعة للجهاز. اقفلها بـ [[Disable-ScheduledTask]] لو متأكد، مش بالمسح.`,
            when: R`الجهاز بطيء بعد الدخول، أو بعد ما تسطّب برامج كتير، أو بتراجع جهاز حد تاني، أو بتدوّر على برنامج غريب بيقوم لوحده.`,
            mistakes: R`تمسح قيم من الـ registry بدل ما تقفل من Task Manager. أو تقفل حاجات بتاعة الكارت الصوت أو التاتش باد أو الأنتي فيرس ([[SecurityHealth]] ده Windows Security نفسه). أو تفتكر إن Win32_StartupCommand بيعرض الحالة: بيعرض البرامج المتسجلة حتى المقفولة. أو تنسى المهام المجدولة والخدمات.`
          },
          teach: R`## الفكرة: نلف على أماكن الـ startup واحد واحد

مفيش مكان واحد فيه «البرامج اللي بتقوم مع ويندوز». المثال بيلف على ٤: قايمة جاهزة من CIM، ومفتاح Run في الـ registry، وفولدر Startup، والمهام المجدولة. والـ solCode بيقولك مين منهم انت قافله. كله قراية من غير أدمن، واتشغّل على PowerShell 7.6 على لابتوبي.

---

## ١. القايمة الجاهزة

~~~powershell
Get-CimInstance Win32_StartupCommand | Select-Object Name, Location, User
~~~

[[Win32_StartupCommand]] كلاس في CIM بيجمع مفاتيح Run وفولدرات Startup في قايمة واحدة. طلع 14 برنامج، ودي عينة:

~~~text الناتج (مختصر)
Name             Location                                                    User
----             --------                                                    ----
DeepL auto-start Startup                                                     PC\me
Discord          HKU\S-1-5-21-...-1001\SOFTWARE\Microsoft\Windows\CurrentVersion\Run  PC\me
Docker Desktop   HKU\S-1-5-21-...-1001\SOFTWARE\Microsoft\Windows\CurrentVersion\Run  PC\me
SecurityHealth   HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Run          Public
~~~

| [[Location]] | معناه |
|---|---|
| [[Startup]] | فولدر Startup |
| [[HKU\S-1-5-21-...\...\Run]] | مفتاح Run بتاع يوزر معيّن. [[HKU]] = كل اليوزرز، والرقم الطويل (SID) بيحدد مين |
| [[HKLM\...\Run]] | مفتاح Run للجهاز كله، فـ [[User]] بيبقى [[Public]] |

و [[SecurityHealth]] ده Windows Security نفسه، متقفلهوش.

---

## ٢. مفتاح Run بتاعك بنفسك

~~~powershell
Get-ItemProperty "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run" | Select-Object * -ExcludeProperty PS*
~~~

- [[HKCU:]] (HKEY_CURRENT_USER) إعدادات اليوزر الحالي. ده نفس الـ [[HKU\S-1-5-21-...]] اللي فوق، بس من غير ما تعرف الـ SID.
- [[Get-ItemProperty]] بيقرا القيم اللي جوه المفتاح: كل قيمة **اسمها** اسم البرنامج و**قيمتها** الأمر اللي بيتشغّل.
- PowerShell بيزوّد ٥ خصائص من عنده: [[PSPath]] و [[PSParentPath]] و [[PSChildName]] و [[PSDrive]] و [[PSProvider]]. و [[Select-Object * -ExcludeProperty PS*]] يعني «كله ما عدا اللي بيبدأ بـ PS».

~~~text الناتج (مختصر)
Discord        : "C:\Users\me\AppData\Local\Discord\Update.exe" --processStart Discord.exe
IDMan          : C:\Program Files (x86)\Internet Download Manager\IDMan.exe /onboot
Docker Desktop : C:\Program Files\Docker\Docker\Docker Desktop.exe
~~~

هنا بتشوف **الأمر** نفسه، فتعرف البرنامج ده فين وبيقوم بإيه (زي [[--processStart]] و [[/onboot]]).

---

## ٣. فولدر Startup

~~~powershell
Get-ChildItem ([Environment]::GetFolderPath("Startup"))
~~~

[[[Environment]::GetFolderPath("Startup")]] بيسأل ويندوز عن مسار فولدر Startup بتاعك (بيختلف من يوزر لتاني ومن لغة لتانية). والأقواس بتحسب المسار الأول وبعدين [[Get-ChildItem]] يعرض اللي جواه.

~~~text الناتج
C:\Users\me\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\Startup   (المسار)
DeepL auto-start.lnk                                                        (اللي جواه)
~~~

أي اختصار ([[.lnk]]) هنا بيتفتح مع الدخول.

---

## ٤. المهام المجدولة اللي بتقوم عند الدخول

~~~powershell
Get-ScheduledTask | Where-Object { $_.State -ne "Disabled" -and $_.TaskPath -notlike "\Microsoft\*" -and $_.Triggers.CimClass.CimClassName -contains "MSFT_TaskLogonTrigger" } | Select-Object TaskName, TaskPath, State
~~~

[[Get-ScheduledTask]] كل المهام، والفلتر جوه [[{ }]] فيه ٣ شروط، و [[-and]] يعني لازم التلاتة:

| الشرط | معناه |
|---|---|
| [[$_.State -ne "Disabled"]] | المهمة مش متقفلة |
| [[$_.TaskPath -notlike "\Microsoft\*"]] | مش من مهام ويندوز (كلها تحت فولدر [[\Microsoft\]]) |
| [[$_.Triggers.CimClass.CimClassName -contains "MSFT_TaskLogonTrigger"]] | واحد من الـ triggers بتاعها «عند الدخول» |

الشرط التالت محتاج تفكيك: [[Triggers]] لستة «إمتى تشتغل»، وكل trigger ليه نوع اسمه في [[.CimClass.CimClassName]]. عدّيت الأنواع على الجهاز ده:

~~~text الناتج (مختصر)
Count Name
   40 MSFT_TaskLogonTrigger      عند الدخول
   16 MSFT_TaskBootTrigger       عند تشغيل الجهاز
   20 MSFT_TaskDailyTrigger      كل يوم
   19 MSFT_TaskTimeTrigger       مرة في وقت معيّن
~~~

و [[-contains]] بيسأل «اللستة فيها العنصر ده؟». الناتج 14 مهمة مش بتاعة ويندوز، منها:

~~~text الناتج (أول 3)
TaskName             TaskPath   State
--------             --------   -----
iTopVPN_Scheduler_me \        Running
iTopVPN_Update_me    \          Ready
KaptureServer        \          Ready
~~~

ودول مش بيظهروا في Task Manager ← Startup apps خالص.

---

## ٥. الـ solCode: مين انت قافله؟

~~~powershell
$approved = Get-ItemProperty "HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\StartupApproved\Run"
$approved.PSObject.Properties | Where-Object Name -notlike "PS*" | ForEach-Object { [pscustomobject]@{ Name = $_.Name; Disabled = [bool]($_.Value[0] % 2) } }
~~~

لما تقفل برنامج من Task Manager، ويندوز مش بيمسحه من Run، بيكتب علامة في مفتاح تاني اسمه [[StartupApproved\Run]].

| الحتة | معناها |
|---|---|
| [[$approved.PSObject.Properties]] | كل القيم اللي في المفتاح كلستة، كل واحدة ليها [[Name]] و [[Value]] |
| [[Where-Object Name -notlike "PS*"]] | من غير خصائص PowerShell |
| [[$_.Value[0]]] | القيمة bytes، وده أول بايت |
| [[% 2]] | باقي القسمة على 2 |
| [[[bool]( )]] | حوّل لـ True أو False: 1 → True، و 0 → False |
| [[[pscustomobject]@{ ... }]] | اعمل object بخاصيتين يطلع كسطر في جدول |

اللي لاحظته (ومش موثّق رسمي): أول بايت [[2]] يعني شغال، و [[3]] يعني متقفل. و 3 % 2 = 1، و 2 % 2 = 0:

~~~text الناتج (مختصر)
Name                                 Disabled
----                                 --------
Docker Desktop                           True
Discord                                  True
IDMan                                   False
~~~

يعني Docker و Discord **ظاهرين** في [[Win32_StartupCommand]] بس فعلًا متقفلين. القايمة الأولى «المتسجّل»، مش «اللي بيشتغل».

---

## ٦. [[Get-ScheduledTask]]: المهام المجدولة كـ objects

~~~powershell
(Get-ScheduledTask | Measure-Object).Count -gt 50
(Get-ScheduledTask | Group-Object State | Sort-Object Name | ForEach-Object Name) -join ','
(Get-ScheduledTask -TaskPath '\Microsoft\Windows\*' | Measure-Object).Count -gt 0
(Get-ScheduledTask | Select-Object -First 1).Actions.GetType().Name
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
True
Disabled,Ready,Running
True
CimInstance[]
~~~

| الجزء | بيوريك |
|---|---|
| [[Get-ScheduledTask]] | كل المهام (ويندوز لوحده عنده أكتر من 50)، كل واحدة object |
| [[State]] | [[Ready]] مستنية ميعادها، و [[Running]] شغّالة دلوقتي، و [[Disabled]] متوقفة |
| [[-TaskPath '\Microsoft\Windows\*']] | الفولدر جوه Task Scheduler: مهام ويندوز نفسه. مهامك انت غالبًا في [[\]] |
| [[.Actions]] | لستة: المهمة ممكن تشغّل أكتر من برنامج. كل action فيها [[Execute]] (البرنامج) و [[Arguments]] |

الأعداد بس هنا عشان مهام الجهاز. على جهازك: [[Get-ScheduledTask -TaskPath '\' | Select-Object TaskName, State]] بيوريك المهام اللي برامجك والسكربتات عملتها.

---

## الخلاصة

| المكان | الأمر |
|---|---|
| Run + Startup مع بعض | [[Get-CimInstance Win32_StartupCommand]] |
| مفتاح Run بالأوامر | [[Get-ItemProperty "HKCU:\...\Run"]] |
| فولدر Startup | [[[Environment]::GetFolderPath("Startup")]] |
| مهام عند الدخول | [[Get-ScheduledTask]] + [[MSFT_TaskLogonTrigger]] |
| متقفل ولا لأ | [[StartupApproved\Run]] (الـ solCode) |

والقفل من Task Manager ← Startup apps، مش بمسح قيم من الـ registry.`,
          lines: [
            R`[[Win32_StartupCommand]] كلاس CIM بيجمع البرامج اللي بتقوم مع الدخول من مفاتيح [[Run]] في الـ registry ومن فولدرات Startup. [[Name]] اسم البرنامج، و [[Location]] جاي منين (زي [[Startup]] أو مسار مفتاح Run)، و [[User]] لمين. هو مش بيشوف المهام المجدولة ولا الخدمات، وعشان كده السطر الأخير.`,
            R`[[Get-ItemProperty]] بيقرا كل القيم اللي في مفتاح Run بتاع يوزرك ([[HKCU]])، وكل قيمة اسمها اسم البرنامج ومحتواها الأمر اللي بيتشغّل. PowerShell بيزوّد خصايص زي [[PSPath]] و [[PSDrive]] مالهاش علاقة، فـ [[-ExcludeProperty PS*]] مع [[Select-Object *]] بيشيلها ويسيب البرامج بس.`,
            R`[[[Environment]::GetFolderPath("Startup")]] بيرجّع مسار فولدر Startup بتاع يوزرك (اللي بتفتحه بـ [[shell:startup]] في Run)، والأقواس حواليه عشان يتحسب الأول ويتبعت لـ [[Get-ChildItem]]. أي shortcut هنا بيتفتح مع كل دخول.`,
            R`[[Get-ScheduledTask]] بيجيب كل المهام المجدولة، والفلتر بيسيب اللي: مش [[Disabled]]، ومش جوه [[\Microsoft\]] (مهام ويندوز نفسه، كتير ومش محتاج تلمسها)، وليها trigger من نوع [[MSFT_TaskLogonTrigger]] يعني بتقوم لما حد يعمل login. [[-contains]] لأن المهمة ممكن يبقى ليها أكتر من trigger. برامج كتير (updaters مثلًا) بتستخبى هنا بدل Run.`
          ],
          sol: R`جربتها على لابتوبي. [[Win32_StartupCommand]] طلع 14 برنامج: [[DeepL auto-start]] من [[Startup]] (الفولدر)، وحاجات زي [[Discord]] و [[Docker Desktop]] و [[Grammarly]] و [[IDMan]] و [[GoogleChromeAutoLaunch_...]] من مفتاح Run بتاع اليوزر، و [[SecurityHealth]] و [[PenTablet]] من [[HKLM]] ولـ [[Public]]. وفولدر Startup كان فيه [[DeepL auto-start.lnk]] بس.

المفاجأة في الـ solCode: [[Docker Desktop]] و [[Discord]] و [[GoogleChromeAutoLaunch_...]] و [[AMDNoiseSuppression]] طلعوا [[Disabled True]] لأني قافلهم من Task Manager، ومع ذلك Win32_StartupCommand عرضهم عادي. يعني القايمة الأولى «المتسجّل» مش «اللي بيشتغل فعلًا». والمهام المجدولة اللي بتقوم عند الدخول طلعت 14 مهمة مش بتاعة ويندوز، منها updaters وأدوات الشركة المصنّعة (ASUS) و PowerToys، ودول مش ظاهرين في Startup apps خالص.`,
          solCode: R`$approved = Get-ItemProperty "HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\StartupApproved\Run"
$approved.PSObject.Properties | Where-Object Name -notlike "PS*" | ForEach-Object { [pscustomobject]@{ Name = $_.Name; Disabled = [bool]($_.Value[0] % 2) } }`
        },
        {
          cmd: "Get-PnpDevice",
          title: "الأجهزة اللي فيها مشكلة والدرايفرات",
          desc: R`[[Get-PnpDevice]] بيعرض كل الأجهزة اللي ويندوز شايفها، نفس قايمة Device Manager: كروت الشبكة والصوت والكاميرا والـ USB والبلوتوث. و [[-Status ERROR]] الأجهزة اللي فيها مشكلة بس، يعني اللي عليها علامة تعجب صفرا أو سهم لتحت في Device Manager.

[[-PresentOnly]] الأجهزة المتوصلة دلوقتي بس (من غيره بيعرض كمان أجهزة اتوصلت قبل كده واتشالت)، و [[Group-Object Status]] بيعدّ الأجهزة حسب الحالة ([[OK]] و [[Error]] و [[Degraded]] و [[Unknown]]). و [[-Class Net]] نوع معين (وفيه [[Camera]] و [[Media]] و [[USB]] و [[Bluetooth]] و [[Display]]). و [[InstanceId]] الاسم الثابت للجهاز (زي [[USB\VID_046D&PID_0825\...]])، ده اللي بتستخدمه في باقي الأوامر.

[[Get-PnpDeviceProperty -InstanceId -KeyName]] بيجيب معلومة معينة: [[DEVPKEY_Device_DriverVersion]] نسخة الدرايفر، و [[DEVPKEY_Device_DriverProvider]] مين عامله، و [[DEVPKEY_Device_DriverDate]] تاريخه. و [[(Get-NetAdapter -Name "Wi-Fi").PnPDeviceID]] بيجيب الـ InstanceId بتاع كارت الواي فاي من درس Get-NetAdapter. و [[Win32_PnPEntity]] مع [[ConfigManagerErrorCode]] بيقولك سبب المشكلة، نفس «Device status» في Device Manager: 22 يعني متقفل بإيدك، و 28 يعني مفيش درايفر، و 10 الجهاز مش راضي يشتغل.

[[Disable-PnpDevice]] بيقفل الجهاز (زي Disable في Device Manager) و [[Enable-PnpDevice]] بيرجّعه، و [[-Confirm:$false]] من غير سؤال، والاتنين محتاجين Terminal أدمن. خطر: قفل كارت الشبكة أو الكيبورد أو الماوس أو كارت الشاشة ممكن يسيبك من غير نت أو من غير طريقة تكتب بيها، فانسخ الـ InstanceId صح واتأكد من الاسم.

الموديول [[PnpDevice]] جاي مع ويندوز وشغال في 5.1 و 7، والعرض من غير أدمن. ونسخ الدرايفرات (backup) وتسطيبها من CMD في درس «pnputil و driverquery» في تاب «CMD»، و Device Manager في درس «devmgmt.msc» في تاب «اختصارات النظام».`,
          example: R`Get-PnpDevice -PresentOnly | Group-Object Status | Select-Object Name, Count
Get-PnpDevice -Status ERROR | Select-Object Status, Class, FriendlyName, InstanceId
Get-PnpDevice -Class Net -PresentOnly | Select-Object Status, FriendlyName
Get-PnpDeviceProperty -InstanceId (Get-NetAdapter -Name "Wi-Fi").PnPDeviceID -KeyName DEVPKEY_Device_DriverVersion, DEVPKEY_Device_DriverProvider, DEVPKEY_Device_DriverDate | Select-Object KeyName, Data
Get-CimInstance Win32_PnPEntity -Filter "ConfigManagerErrorCode <> 0" | Select-Object Name, ConfigManagerErrorCode
Disable-PnpDevice -InstanceId "USB\VID_046D&PID_0825\12345678" -Confirm:$false
Enable-PnpDevice -InstanceId "USB\VID_046D&PID_0825\12345678" -Confirm:$false`,
          try: R`اعرف عندك كام جهاز فيه مشكلة وإيه سببها، ونسخة درايفر كارت الواي فاي وتاريخها.`,
          practice: [
            { lvl: 'سريع', t: R`[[Get-PnpDevice -PresentOnly | Group-Object Class | Sort-Object Count -Descending | Select-Object -First 5 Count, Name]]`, done: R`أكبر ٥ أنواع أجهزة ويندوز شايفها عندك، وتقدر تقول كل نوع منهم إيه (Net كروت شبكة، و USB، و System حاجات المذربورد...).`, sol: R`~~~powershell
Get-PnpDevice -PresentOnly | Group-Object Class | Sort-Object Count -Descending | Select-Object -First 5 Count, Name
~~~

~~~text الناتج (7.7 و 5.1 نفس الأرقام)
Count Name
----- ----
   73 System
   22 HIDClass
   16 Processor
   16 Net
   11 SoftwareDevice
~~~

**قراءة الناتج:** [[System]] = حاجات المذربورد (ساعة النظام، PCI، الـ timers، الـ ACPI)، و [[HIDClass]] = الكيبورد والماوس والتاتش باد وأزرار اللابتوب، و [[Processor]] = نواة المعالج (١٦ سطر = ١٦ thread)، و [[Net]] = كروت الشبكة الحقيقية والافتراضية (Wi-Fi و Bluetooth و VPN و Hyper-V)، و [[SoftwareDevice]] = أجهزة ويندوز بيعملها بالبرامج (زي الصوت عبر Bluetooth).

**ليه [[-PresentOnly]]:** من غيره بيطلع كمان كل جهاز اتوصل قبل كده واتشال (على جهاز التجربة ٢٩٩ بدل ٢١٤).

**الغلطة الشائعة:** تفتكر إن ١٦ في [[Net]] يعني ١٦ كارت شبكة حقيقي: أغلبهم افتراضيين (WAN Miniport وكروت الـ VPN و Hyper-V).` },
            { lvl: 'تطبيق', t: R`[[Get-NetAdapter | Select-Object Name, InterfaceDescription, DriverVersion, DriverProvider, DriverDate]]، وقارن الواي فاي بالطريقة اللي في الدرس ([[Get-PnpDeviceProperty]]).`, done: R`نفس النسخة ونفس الشركة ونفس التاريخ بالطريقتين، بس [[Get-NetAdapter]] أقصر لكروت الشبكة، و [[Get-PnpDeviceProperty]] شغال لأي جهاز.`, sol: R`~~~powershell
Get-NetAdapter | Select-Object Name, InterfaceDescription, DriverVersion, DriverProvider, DriverDate

$wifi = Get-NetAdapter -Name Wi-Fi
$p = Get-PnpDeviceProperty -InstanceId $wifi.PnPDeviceID -KeyName DEVPKEY_Device_DriverVersion, DEVPKEY_Device_DriverProvider, DEVPKEY_Device_DriverDate
'NetAdapter: ' + $wifi.DriverVersion + ' | ' + $wifi.DriverProvider + ' | ' + $wifi.DriverDate
'PnpProp:    ' + $p[0].Data + ' | ' + $p[1].Data + ' | ' + $p[2].Data.ToString('yyyy-MM-dd')
~~~

~~~text الناتج (7.7 و 5.1؛ الأرقام متغيّرة)
NetAdapter: 23.40.0.4 | Intel | 2025-02-10
PnpProp:    23.40.0.4 | Intel | 2025-02-10
~~~

**ليه بيشتغل:** [[Get-NetAdapter]] عنده خصائص الـ driver جاهزة بأسامي واضحة، بس لكروت الشبكة بس. [[Get-PnpDeviceProperty]] بيقرا نفس المعلومة من مكانها الأصلي بـ [[DEVPKEY_...]] لأي جهاز (كارت شاشة، صوت، USB). الربط بينهم [[PnPDeviceID]] من [[Get-NetAdapter]] = [[InstanceId]] في الـ PnP. الـ [[DriverDate]] في [[Get-NetAdapter]] نص جاهز، وفي الـ PnP [[DateTime]] فلازم [[.ToString('yyyy-MM-dd')]] عشان يتقارنوا. المقارنة بـ [[-eq]] على النسخة والشركة رجّعت [[True]] للاتنين.

**الغلطة الشائعة:** تكتب [[-Name Wi-Fi]] على جهاز اسم الكارت فيه مختلف (زي [[WLAN]] أو [[Wi-Fi 2]]): شوف الأسامي الأول من السطر الأول.` },
            { lvl: 'تحدي', t: R`«إيه اللي اتوصل؟»: احفظ [[InstanceId]] بتاع كل الأجهزة الموجودة، ووصّل فلاشة أو ماوس، وخد تاني، واطبع الجديد بـ [[FriendlyName]] و [[Class]].`, done: R`من غير توصيل مفيش جديد، وبعد التوصيل بيطلع جهاز أو أكتر (الفلاشة ساعات بتطلع كذا سطر: الـ USB نفسه والـ disk والـ volume)، وبعد ما تشيلها وتشغّل بـ [[-PresentOnly]] بتختفي.`, sol: R`~~~powershell
$before = (Get-PnpDevice -PresentOnly).InstanceId
Read-Host 'Plug the device in, wait 5 seconds, then press Enter'
$after = Get-PnpDevice -PresentOnly
$after | Where-Object InstanceId -notin $before | Select-Object FriendlyName, Class
~~~

~~~text الناتج (7.7 و 5.1)
(من غير توصيل: ولا سطر؛ في التجربة @(...).Count طلع 0)
~~~

**ليه بيشتغل:** [[InstanceId]] فريد لكل جهاز (فيه رقم الـ vendor والموديل والسيريال أو مكان التوصيل)، فهو اللي بنقارن بيه مش الاسم: فلاشتين من نفس النوع ليهم نفس الاسم وقيم مختلفة هنا. [[Read-Host]] بيستنّى لحد ما توصّل.

**من التوثيق (التوصيل نفسه):** فلاشة بتطلع عادةً أكتر من سطر: [[USB Mass Storage Device]] في [[USB]]، والديسك نفسه في [[DiskDrive]]، والـ volume في [[Volume]]، وساعات [[WPD]]. ولما تشيلها وتشغّل [[Get-PnpDevice -PresentOnly]] تاني بتختفي، لكن [[Get-PnpDevice]] من غير الـ switch هيفضل يعرضها بـ [[Status]] = [[Unknown]].

**الغلطة الشائعة:** تاخد اللقطة التانية على طول بعد التوصيل: ويندوز بيحتاج ثانية أو اتنين يسطّب الـ driver، فهتلاقي سطر واحد بدل تلاتة.` },
          ],
          flag: "danger",
          deep: {
            why: R`الصوت اختفى، أو الكاميرا مش شغالة في الميتنج، أو البلوتوث مش ظاهر، أو بعد تسطيب ويندوز جديد فيه أجهزة من غير درايفر. بدل ما تفتح Device Manager وتدوّر على علامة صفرا، سطر واحد بيقولك مين وليه، وتقدر تجمعه من كذا جهاز.`,
            how: R`[[Status]] بيلخّص [[ConfigManagerErrorCode]]: أي كود غير صفر بيطلع Error. عشان كده جهاز انت قافله بإيدك (كود 22) بيظهر في [[-Status ERROR]] زيه زي جهاز بايظ (شوف الـ sol). فبص على الكود قبل ما تقلق.

[[Disable-PnpDevice]] ثم [[Enable-PnpDevice]] بيعملوا «إعادة تشغيل» للجهاز، وده بيحل مشاكل كتير في الكاميرا والبلوتوث والـ USB من غير restart للجهاز كله.

[[Get-PnpDevice]] من غير [[-PresentOnly]] بيعرض أجهزة «ghost»: فلاشات اتوصلت مرة، وكروت شبكة VPN قديمة. وجودها عادي، وتنضيفها من Device Manager ← View ← Show hidden devices.

في 7.6 [[ConfigManagerErrorCode]] بيظهر بالاسم زي [[CM_PROB_DISABLED]]، وفي 5.1 بيظهر رقم زي 22، والاتنين نفس المعنى.`,
            when: R`جهاز مش شغال، أو بعد تسطيب ويندوز أو تحديث كبير، أو قبل ما تحدّث درايفر (تعرف نسختك الحالية)، أو تعمل restart لكاميرا أو بلوتوث معلّق.`,
            mistakes: R`تقفل كارت الشبكة وانت داخل من بعيد، أو الكيبورد وانت معندكش غيره. أو تقلق من كل Error وهي أجهزة انت قافلها. أو تنسخ InstanceId ناقص (فيه [[\]] و [[&]] لازم بالظبط وبين علامات تنصيص). أو تدوّر من غير [[-PresentOnly]] فتلاقي أجهزة قديمة وتفتكرها موجودة.`
          },
          teach: R`## الفكرة: Device Manager في سطور

**PnP** اختصار Plug and Play: أي جهاز ويندوز بيتعرّف عليه ويحمّله درايفر لوحده. [[Get-PnpDevice]] بيعرض كل الأجهزة دي. المثال: عدّ حسب الحالة، وبعدين اللي فيها مشكلة، وبعدين نوع معيّن، والدرايفر، وسبب المشكلة، وآخر سطرين بيقفلوا ويفتحوا جهاز. جربت أول ٥ سطور على PowerShell 7.6 من غير أدمن، ومقفلتش أي جهاز.

---

## ١. كام جهاز في كل حالة

~~~powershell
Get-PnpDevice -PresentOnly | Group-Object Status | Select-Object Name, Count
~~~

- [[-PresentOnly]] المتوصل دلوقتي بس. من غيره عندي 288 جهاز، لأنه بيعرض كمان أجهزة اتوصلت مرة واتشالت (فلاشات، وكروت VPN قديمة).
- [[Group-Object Status]] بيجمّع حسب [[Status]] ويعدّ كل مجموعة.

~~~text الناتج
Name     Count
----     -----
Degraded     1
Error        1
OK         244
~~~

| [[Status]] | معناه |
|---|---|
| [[OK]] | شغال |
| [[Error]] | فيه مشكلة (علامة صفرا أو سهم لتحت في Device Manager) |
| [[Degraded]] | شغال بس مش بكامل قدرته |
| [[Unknown]] | ويندوز مش عارف حالته |

---

## ٢. اللي فيه مشكلة

~~~powershell
Get-PnpDevice -Status ERROR | Select-Object Status, Class, FriendlyName, InstanceId
~~~

~~~text الناتج
Status       : Error
Class        : Camera
FriendlyName : Iriun Webcam
InstanceId   : ROOT\DEVGEN\{1A2B3C4D-5E6F-4A1B-8C2D-0123456789AB}
~~~

| الخاصية | معناها |
|---|---|
| [[Class]] | النوع: [[Camera]] و [[Net]] و [[Media]] و [[USB]] و [[Bluetooth]] و [[Display]] ... |
| [[FriendlyName]] | الاسم اللي بيظهر في Device Manager |
| [[InstanceId]] | الاسم الثابت للجهاز. ده اللي باقي الأوامر بتاخده |

---

## ٣. نوع واحد بس

~~~powershell
Get-PnpDevice -Class Net -PresentOnly | Select-Object Status, FriendlyName
~~~

[[-Class Net]] كروت الشبكة. طلعوا 17، والحقيقيين منهم ٢ بس:

~~~text الناتج (أول 4)
Status FriendlyName
------ ------------
OK     Realtek PCIe GbE Family Controller
OK     WAN Miniport (PPPOE)
OK     Hyper-V Virtual Switch Extension Adapter
OK     HotspotShield TAP-Windows Adapter V9
~~~

الباقي كروت افتراضية: WAN Miniport (ويندوز بيستخدمها للـ VPN والـ dial-up)، و Hyper-V (بتاع WSL و Docker)، و TAP (برامج VPN).

---

## ٤. نسخة درايفر الواي فاي

~~~powershell
Get-PnpDeviceProperty -InstanceId (Get-NetAdapter -Name "Wi-Fi").PnPDeviceID -KeyName DEVPKEY_Device_DriverVersion, DEVPKEY_Device_DriverProvider, DEVPKEY_Device_DriverDate | Select-Object KeyName, Data
~~~

من جوه لبرة:

### [[(Get-NetAdapter -Name "Wi-Fi").PnPDeviceID]]

[[Get-NetAdapter]] بيجيب الكارت باسمه في إعدادات الشبكة، و [[.PnPDeviceID]] هو نفسه الـ InstanceId:

~~~text الناتج
PCI\VEN_8086&DEV_2723&SUBSYS_00848086&REV_1A\4&1a2b3c4d&0&0012
~~~

[[PCI]] متركّب على اللوحة الأم، و [[VEN_8086]] رقم الشركة (8086 = Intel)، و [[DEV_2723]] رقم الموديل.

### [[Get-PnpDeviceProperty -InstanceId ... -KeyName ...]]

بيجيب خصائص الجهاز. كل خاصية ليها اسم بيبدأ بـ [[DEVPKEY_]] (Device Property Key)، وبنطلب ٣:

~~~text الناتج
KeyName                       Data
-------                       ----
DEVPKEY_Device_DriverVersion  23.40.0.4
DEVPKEY_Device_DriverProvider Intel
DEVPKEY_Device_DriverDate     2/10/2025 2:00:00 AM
~~~

نسخة الدرايفر، ومين عامله، وتاريخه. قارنها بآخر نسخة على موقع الشركة قبل ما تحدّث.

---

## ٥. سبب المشكلة

~~~powershell
Get-CimInstance Win32_PnPEntity -Filter "ConfigManagerErrorCode <> 0" | Select-Object Name, ConfigManagerErrorCode
~~~

[[Win32_PnPEntity]] نفس الأجهزة من CIM، وفيه [[ConfigManagerErrorCode]]: كود المشكلة اللي Device Manager بيكتبه في «Device status». و [[-Filter "... <> 0"]] فلتر بلغة WQL (شبه SQL)، و [[<>]] يعني «لا يساوي»، فبيجيب اللي عنده كود غير صفر بس.

~~~text الناتج في 7.6
Name         ConfigManagerErrorCode
----         ----------------------
Iriun Webcam       CM_PROB_DISABLED
~~~

~~~text الناتج في 5.1
Name         ConfigManagerErrorCode
----         ----------------------
Iriun Webcam                     22
~~~

نفس المعلومة: 7 بيكتب اسم الكود، و 5.1 الرقم. و 22 معناه **أنا قافله بإيدي**، مش بايظ. أشهر الأكواد:

| الكود | معناه |
|---|---|
| 22 | متقفل (Disabled) |
| 28 | مفيش درايفر |
| 10 | الجهاز مش راضي يشتغل |

---

## ٦. اقفل وافتح جهاز (أدمن)

~~~powershell
Disable-PnpDevice -InstanceId "USB\VID_046D&PID_0825\12345678" -Confirm:$false
Enable-PnpDevice -InstanceId "USB\VID_046D&PID_0825\12345678" -Confirm:$false
~~~

الـ InstanceId هنا مثال لكاميرا USB: [[VID]] رقم الشركة و [[PID]] رقم المنتج. حط بتاعك من السطر التاني **بين علامات تنصيص**، لأن فيه [[&]] و [[\]]. و [[-Confirm:$false]] من غير سؤال. الاتنين ورا بعض = «restart» للجهاز ده بس. وخلي بالك من كارت الشبكة والكيبورد والماوس.

---

## الخلاصة

| عايز | الأمر |
|---|---|
| ملخص الحالات | [[Get-PnpDevice -PresentOnly | Group-Object Status]] |
| اللي فيه مشكلة | [[Get-PnpDevice -Status ERROR]] |
| نوع معيّن | [[-Class Net]] |
| الدرايفر | [[Get-PnpDeviceProperty -KeyName DEVPKEY_Device_DriverVersion]] |
| السبب | [[Win32_PnPEntity]] ← [[ConfigManagerErrorCode]] |
| restart لجهاز | [[Disable-PnpDevice]] ثم [[Enable-PnpDevice]] |

و [[Error]] مش دايمًا عطل: بص على الكود الأول.`,
          lines: [
            R`[[Get-PnpDevice]] بيجيب كل الأجهزة اللي ويندوز يعرفها، و [[-PresentOnly]] بيسيب المتوصلة دلوقتي بس (من غيره هيجيب كل فلاشة اتوصلت قبل كده). [[Group-Object Status]] بيجمعهم حسب الحالة ([[OK]] أو [[Error]] أو [[Degraded]] أو [[Unknown]])، و [[Count]] عدد كل مجموعة، فتشوف في سطرين لو فيه حاجة غلط.`,
            R`[[-Status ERROR]] بيجيب الأجهزة اللي فيها مشكلة بس. [[Class]] نوع الجهاز (زي [[Camera]] أو [[Net]])، و [[FriendlyName]] الاسم اللي بتشوفه في Device Manager، و [[InstanceId]] المعرّف الفريد للجهاز ده بالذات، وده اللي أوامر الـ Disable و Enable تحت بتاخده.`,
            R`[[-Class Net]] بيفلتر نوع واحد: كروت الشبكة (الواي فاي والإيثرنت والكروت الافتراضية بتاعة VPN و Hyper-V). [[-PresentOnly]] عشان القديمة اللي اتشالت متظهرش. لو كارت الواي فاي [[Status]] بتاعه مش [[OK]] ده غالبًا سبب إن الواي فاي مش ظاهر.`,
            R`الأقواس الأول: [[Get-NetAdapter -Name "Wi-Fi"]] بيجيب كارت الواي فاي، و [[.PnPDeviceID]] هو الـ InstanceId بتاعه، فبنربط الأمرين ببعض. [[Get-PnpDeviceProperty]] بيقرا خصايص معيّنة بالاسم: [[DEVPKEY_Device_DriverVersion]] نسخة الدرايفر، و [[DriverProvider]] الشركة، و [[DriverDate]] تاريخه. و [[Data]] فيه القيمة. اسم الكارت [[Wi-Fi]] ممكن يختلف عندك، شوفه بـ [[Get-NetAdapter]].`,
            R`[[Win32_PnPEntity]] نفس الأجهزة من CIM، و [[-Filter]] بيتبعت لـ CIM نفسه (أسرع من [[Where-Object]]) بشرط «كود الخطأ مش صفر». [[ConfigManagerErrorCode]] هو رقم المشكلة اللي Device Manager بيعرضه: مثلًا [[22]] الجهاز متقفل، و [[28]] الدرايفر مش متسطب، و [[10]] الجهاز مش راضي يبدأ. ابحث بالرقم وهتلاقي الحل.`,
            R`[[Disable-PnpDevice]] بيقفل الجهاز من ويندوز من غير ما تفصله (أدمن)، زي «Disable device» في Device Manager. الـ InstanceId هنا مثال؛ انسخ بتاعك من السطر التاني بالظبط، و [[-Confirm:$false]] بيلغي سؤال التأكيد. خلي بالك متقفلش كارت الشبكة لو انت متصل بالجهاز ده عن بُعد.`,
            R`[[Enable-PnpDevice]] بيرجّع نفس الجهاز يشتغل (أدمن) بنفس الـ InstanceId. القفل والفتح ورا بعض بيحل مشاكل كتير زي كاميرا أو كارت واي فاي علّق، من غير restart.`
          ],
          sol: R`جربت العرض على لابتوبي من غير أدمن. العد طلع [[OK 246]] و [[Error 1]] و [[Degraded 1]]. الـ Error كان [[Camera  Iriun Webcam]] (برنامج بيخلي الموبايل webcam)، و [[Win32_PnPEntity]] قال السبب [[CM_PROB_DISABLED]]، يعني أنا قافله، مش بايظ. والـ Degraded كان [[AMDRyzenMaster Device]].

وكروت الشبكة طلعت 17 كلهم [[OK]]: الحقيقيين ([[Intel(R) Wi-Fi 6 AX200 160MHz]] و [[Realtek PCIe GbE Family Controller]]) ومعاهم كروت افتراضية كتير ([[WAN Miniport]] و TAP بتوع VPN و [[Microsoft Wi-Fi Direct Virtual Adapter]]). ودرايفر الواي فاي طلع [[DriverVersion 23.40.0.4]] و [[DriverProvider Intel]] و [[DriverDate 4/7/2025]]. (مقفلتش أي جهاز وأنا بكتب الدرس.)`,
          solCode: R`Get-PnpDevice -Status ERROR | Select-Object Class, FriendlyName
Get-CimInstance Win32_PnPEntity -Filter "ConfigManagerErrorCode <> 0" | Select-Object Name, ConfigManagerErrorCode
Get-PnpDeviceProperty -InstanceId (Get-NetAdapter -Name "Wi-Fi").PnPDeviceID -KeyName DEVPKEY_Device_DriverVersion, DEVPKEY_Device_DriverDate | Select-Object KeyName, Data`
        },
        {
          cmd: "Get-Counter",
          title: "استهلاك المعالج والرام والديسك لايف",
          desc: R`[[Get-Counter]] بيقرا «performance counters»: أرقام ويندوز بيحدّثها باستمرار عن المعالج والرام والديسك والشبكة، نفس اللي Task Manager بيرسمها. وبيه تعرف «مين واكل المعالج» من الترمنال، أو تسجّل الاستهلاك كل ثانية.

اسم الـ counter مسار: [[\Processor(_Total)\% Processor Time]] يعني الكائن [[Processor]]، والـ instance [[_Total]] (كل الـ cores مع بعض)، والرقم [[% Processor Time]] نسبة الاستخدام. و [[\Memory\Available MBytes]] الرام الفاضية بالميجا، و [[\Memory\% Committed Bytes In Use]] نسبة الرام المحجوزة، و [[\PhysicalDisk(_Total)\% Disk Time]] قد إيه الديسك مشغول. و [[-SampleInterval 1]] كل ثانية، و [[-MaxSamples 5]] خمس قراءات وخلاص، و [[-Continuous]] لحد ما تدوس Ctrl+C.

الناتج فيه [[CounterSamples]]، وكل sample فيه [[Path]] و [[CookedValue]] (الرقم النهائي)، و [[[math]::Round(x, 1)]] بيقرّبه. و [[\Process(*)\% Processor Time]] كل عملية لوحدها ([[*]] كل الـ instances)، والرقم ده محسوب على core واحد، فعملية واخدة 2 cores كاملين تطلع 200. القسمة على [[[Environment]::ProcessorCount]] (عدد الـ cores المنطقية) بتحوّله لنسبة من الجهاز كله زي Task Manager. و [[-notin "_total", "idle"]] بيشيل السطرين دول لأنهم مش عمليات. و [[-ErrorAction SilentlyContinue]] لأن عملية بتقفل وقت القراية بتطلّع error.

[[Get-Process | Sort-Object CPU -Descending]] (درس Get-Process / Stop-Process) شبهه بس مختلف: [[CPU]] هناك إجمالي ثواني المعالج من ساعة ما البرنامج اشتغل، فبرنامج فاتح من أسبوع هيطلع فوق حتى لو نايم دلوقتي. الـ counter بيقولك مين بياكل دلوقتي.

أسامي الـ counters بتتترجم: على ويندوز بلغة تانية [[\Processor(_Total)\% Processor Time]] بيطلع [[The specified counter could not be found]]. البديل اللي مش بيتترجم: [[Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor]] (السطر الأخير). و [[Get-Counter]] شغال في 5.1 و 7 على ويندوز ومن غير أدمن، و [[Get-Counter -ListSet Processor]] بيعرض الـ counters اللي في كائن معين.`,
          example: R`Get-Counter "\Processor(_Total)\% Processor Time" -SampleInterval 1 -MaxSamples 5
(Get-Counter "\Processor(_Total)\% Processor Time", "\Memory\Available MBytes", "\Memory\% Committed Bytes In Use", "\PhysicalDisk(_Total)\% Disk Time").CounterSamples | Select-Object Path, @{ n = "Value"; e = { [math]::Round($_.CookedValue, 1) } }
(Get-Counter "\Process(*)\% Processor Time" -ErrorAction SilentlyContinue).CounterSamples | Where-Object InstanceName -notin "_total", "idle" | Sort-Object CookedValue -Descending | Select-Object -First 5 InstanceName, @{ n = "CPU%"; e = { [math]::Round($_.CookedValue / [Environment]::ProcessorCount, 1) } }
Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, Id, CPU
Get-Counter "\Memory\Available MBytes" -Continuous
Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor -Filter "Name='_Total'" | Select-Object PercentProcessorTime`,
          try: R`افتح حاجة تقيلة (build أو فيديو في المتصفح)، وشغّل السطر التالت، وقارن الأسامي بالسطر الرابع.`,
          practice: [
            { lvl: 'سريع', t: R`[[(Get-Counter -ListSet Memory).Counter]] ودوّر على Available MBytes.`, done: R`اللستة فيها [[\Memory\Available MBytes]] اللي في المثال. (لو ويندوز بلغة تانية غير الإنجليزي، أسامي الـ counters ممكن تبقى مترجمة، فده أول مكان تدوّر فيه لو المثال طلّع error.)`, sol: R`~~~powershell
(Get-Counter -ListSet Memory).Counter | Select-String 'Available'
(Get-Counter -ListSet Memory).Counter -contains '\Memory\Available MBytes'
~~~

~~~text الناتج (7.7 و 5.1، ويندوز إنجليزي)
\Memory\Available Bytes
\Memory\Available KBytes
\Memory\Available MBytes
True
~~~

**ليه بيشتغل:** [[-ListSet Memory]] بيرجّع وصف المجموعة، و [[.Counter]] فيها مسارات كل الـ counters اللي تقدر تبعتها لـ [[Get-Counter]] بالظبط زي ما هي. [[-contains]] على اللستة كلها رجّع [[True]]، يعني المسار اللي في المثال موجود بالحرف.

**الغلطة الشائعة:** تنسخ مثال من النت فيه [[\Memory\Available MB]] أو [[Available Mbytes]] بحرف مختلف وتفتكر الأمر بايظ: المسار لازم يطابق اللستة. وعلى ويندوز بلغة تانية الأسامي بتبقى مترجمة، فده أول مكان تدوّر فيه.` },
            { lvl: 'تطبيق', t: R`سجّل المعالج والرام كل ثانيتين لمدة دقيقة: [[Get-Counter "\Processor(_Total)\% Processor Time", "\Memory\Available MBytes" -SampleInterval 2 -MaxSamples 30]]، ولكل sample صف فيه [[Timestamp]] والقيمتين، و [[Export-Csv]].`, done: R`الملف فيه 30 صف بالظبط، والفرق بين كل [[Timestamp]] واللي بعده حوالي ثانيتين، والأرقام مقرّبة مش 15 رقم بعد العلامة.`, sol: R`~~~powershell
$csvArgs = @{ Path = '.\perf.csv'; Encoding = 'utf8' }
if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
Get-Counter '\Processor(_Total)\% Processor Time', '\Memory\Available MBytes' -SampleInterval 2 -MaxSamples 30 |
    ForEach-Object {
        [pscustomobject]@{
            Time   = $_.Timestamp.ToString('HH:mm:ss')
            CPU    = [math]::Round($_.CounterSamples[0].CookedValue, 1)
            FreeMB = [math]::Round($_.CounterSamples[1].CookedValue)
        }
    } | Export-Csv @csvArgs

$r = Import-Csv .\perf.csv
'rows: ' + $r.Count
Get-Content .\perf.csv -TotalCount 3
~~~

~~~text الناتج (7.7، دقيقة كاملة؛ الأوقات والأرقام متغيّرة)
rows: 30
"Time","CPU","FreeMB"
"13:40:20","14.6","11232"
"13:40:22","13","11204"
~~~

**ليه بيشتغل:** [[-SampleInterval 2 -MaxSamples 30]] = ٣٠ قراية بينهم ثانيتين، يعني دقيقة. كل قراية فيها [[CounterSamples]] بنفس ترتيب الـ counters اللي بعتّها، فـ [[[0]]] المعالج و [[[1]]] الرام. اتقاس الفرق بين كل [[Time]] واللي بعده: ٢ ثانية في الـ ٢٩ فرق كلهم.

**ليه [[[math]::Round]]:** [[CookedValue]] للمعالج بيطلع حاجة زي [[14.6364017108626]] (اتشافت فعلًا)، والـ CSV كان هيتملي أرقام طويلة.

**الغلطة الشائعة:** تعمل [[Export-Csv]] على ناتج [[Get-Counter]] على طول من غير [[pscustomobject]]: الملف بيطلع بأعمدة [[Readings]] و [[Timestamp]] و [[CounterSamples]]، والقيمة في [[Readings]] نص طويل على كذا سطر فيه اسم الجهاز ومسار الـ counter والرقم مع بعض (اتجرب في الاتنين)، فـ Excel مش هيعرف يرسمه.` },
            { lvl: 'تحدي', t: R`«إنذار رام»: كل ٥ ثواني اقرا Available MBytes، ولو أقل من حد بتحدده اطبع أكبر ٣ برامج بـ [[WorkingSet64]] واعمل [[[console]::Beep(800, 300)]]، ويقف لوحده بعد عدد قرايات.`, done: R`لو الحد أعلى من الرام الفاضية عندك بيطبع الإنذار من أول قراية، ولو أقل مبيطبعش حاجة، والسكربت بيخلص بعد العدد اللي حددته من غير Ctrl+C.`, sol: R`~~~powershell
# ram-alarm.ps1
param([int]$MinFreeMB = 2000, [int]$Every = 5, [int]$Times = 3, [switch]$Silent)
for ($i = 1; $i -le $Times; $i++) {
    $free = [math]::Round((Get-Counter '\Memory\Available MBytes').CounterSamples[0].CookedValue)
    if ($free -lt $MinFreeMB) {
        "[$i] RAM ALARM: $free MB free (limit $MinFreeMB)"
        Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 3 |
            ForEach-Object { '    {0,-20} {1,6:N0} MB' -f $_.ProcessName, ($_.WorkingSet64 / 1MB) }
        if (-not $Silent) { [console]::Beep(800, 300) }
    } else { "[$i] ok: $free MB free" }
    if ($i -lt $Times) { Start-Sleep -Seconds $Every }
}
~~~

~~~powershell
pwsh -NoProfile -File .\ram-alarm.ps1 -MinFreeMB 999999 -Every 1 -Times 2 -Silent
pwsh -NoProfile -File .\ram-alarm.ps1 -MinFreeMB 1 -Every 1 -Times 2 -Silent
~~~

~~~text الناتج (7.7 و 5.1؛ الأرقام وأسامي البرامج متغيّرة)
[1] RAM ALARM: 11204 MB free (limit 999999)
    Memory Compression    3,021 MB
    labbrowser            1,229 MB
    labeditor               864 MB
[2] RAM ALARM: 11180 MB free (limit 999999)
    Memory Compression    3,074 MB
    labbrowser            1,229 MB
    labeditor               865 MB
[1] ok: 11236 MB free
[2] ok: 11198 MB free
~~~

**ليه بيشتغل:** الحد العالي (٩٩٩٩٩٩) أكبر من أي رام فاضية، فالإنذار طلع من أول قراية، والحد ١ ماطلّعش حاجة. [[for]] بعدد محدد بيخلي السكربت يخلص لوحده من غير Ctrl+C، و [[if ($i -lt $Times)]] بيمنع آخر انتظار مالوش لازمة. [[{0,-20}]] بيحجز ٢٠ حرف للاسم ناحية الشمال، و [[{1,6:N0}]] ٦ خانات للرقم بفاصلة الآلاف.

**[[-Silent]]:** التجربة اتعملت بيه عشان [[Beep]] بيطلع صوت من السماعات. الصوت نفسه من التوثيق: [[[console]::Beep(800, 300)]] = ٨٠٠ هرتز لمدة ٣٠٠ ملي ثانية.

**[[Memory Compression]]:** ده process حقيقي بتاع ويندوز بيشيل صفحات الرام المضغوطة، فطبيعي يطلع الأول. الرام اللي فيه لسه رام مستخدمة.

**الغلطة الشائعة:** [[while ($true)]] من غير عدد: السكربت عمره ما هيخلص لو اشتغل من Task Scheduler، وهيفضل شغال لحد ما حد يقتله.` },
          ],
          deep: {
            why: R`المروحة شغالة على الآخر والجهاز بطيء، وعايز تعرف مين السبب من غير ما تفتح Task Manager، أو عايز تسجّل الاستهلاك وقت build أو test عشان تقارن قبل وبعد تعديل، أو سكربت يحذّرك لو الرام قربت تخلص.`,
            how: R`الـ % Processor Time محتاج قرايتين: [[Get-Counter]] بياخد قراية، ويستنى [[SampleInterval]] (افتراضي ثانية)، وياخد التانية، ويحسب الفرق. عشان كده أول قراية بتاخد ثانية، والرقم متوسط الثانية دي مش لحظة.

[[InstanceName]] في [[\Process(*)]] اسم العملية من غير .exe وبحروف صغيرة، ولو فيه أكتر من نسخة (chrome مثلًا) كلهم بيطلعوا [[chrome]]، والفرق في الـ [[Path]] بس ([[process(chrome#36)]] و [[process(chrome#35)]])، فممكن تجمعهم بـ [[Group-Object InstanceName]]. وعشان تربطه بـ PID: [[\Process(*)\ID Process]].

لتسجيل طويل: [[Get-Counter ... -SampleInterval 5 -MaxSamples 720 | Export-Counter -Path cpu.blg]] بيسجّل ساعة في ملف تفتحه في Performance Monitor ([[perfmon]])، أو حوّل لـ CSV بـ [[Export-Csv]] (درس Export-Csv / ConvertTo-Json).

[[MsMpEng]] اللي بيظهر كتير وقت الـ builds هو Defender بيفحص الملفات اللي بتتكتب (درس Get-MpComputerStatus).`,
            when: R`الجهاز بطيء فجأة، أو مقارنة أداء قبل وبعد، أو مراقبة سيرفر ويندوز، أو سكربت تنبيه لو الرام الفاضية قلّت عن حد.`,
            mistakes: R`تفتكر عمود [[CPU]] في Get-Process نسبة مئوية. أو تنسى القسمة على عدد الـ cores فتلاقي 400%. أو تكتب أسامي counters إنجليزي على ويندوز مترجم. أو تستخدم [[-Continuous]] في سكربت من غير ما تعرف إنه مش هيخلص لوحده. أو تتجاهل error «The data in one of the performance counter samples is not valid» وهو مجرد عملية قفلت وقت القراية.`
          },
          teach: R`## الفكرة: نقرا نفس الأرقام اللي Task Manager بيرسمها

ويندوز بيحدّث آلاف الأرقام عن الجهاز باستمرار، اسمها **performance counters**. [[Get-Counter]] بيقراها بالاسم. السطور: المعالج كل ثانية، وكذا رقم مرة واحدة، وأكتر العمليات أكل للمعالج، والمقارنة بـ Get-Process، والرام لايف، وبديل مش بيتترجم. اتشغّلوا على PowerShell 7.6 على لابتوب بـ 16 logical processor (السطر الخامس بيفضل شغال لحد Ctrl+C، فمشغّلتهوش في التجربة).

---

## ١. اسم الـ counter مسار

~~~text
\Processor(_Total)\% Processor Time
~~~

| الحتة | معناها |
|---|---|
| [[Processor]] | الكائن اللي بنقيسه: المعالج (وفيه غيره زي [[Memory]] و [[PhysicalDisk]]) |
| [[(_Total)]] | أنهي واحد: [[_Total]] كل الـ cores مع بعض (أو [[(0)]] أول core) |
| [[% Processor Time]] | الرقم: نسبة الوقت اللي المعالج كان شغال فيه |

---

## ٢. المعالج كل ثانية

~~~powershell
Get-Counter "\Processor(_Total)\% Processor Time" -SampleInterval 1 -MaxSamples 5
~~~

[[-SampleInterval 1]] قراية كل ثانية، و [[-MaxSamples 5]] خمس قرايات وخلاص. شغّلته بـ 3 بدل 5:

~~~text الناتج
Timestamp                 CounterSamples
---------                 --------------
10/6/2026 10:08:43 AM     \\pc\processor(_total)\% processor time :
                          0.3481758981721983

10/6/2026 10:08:44 AM     \\pc\processor(_total)\% processor time :
                          20.79990440651418

10/6/2026 10:08:45 AM     \\pc\processor(_total)\% processor time :
                          35.41230141454713
~~~

[[\\pc]] في الأول اسم الجهاز (الـ counter ممكن يتقري من جهاز تاني). والرقم **متوسط الثانية** اللي فاتت، مش لحظة: النسبة دي محتاجة قرايتين والفرق بينهم.

---

## ٣. كذا رقم مرة واحدة، مقرّبين

~~~powershell
(Get-Counter "\Processor(_Total)\% Processor Time", "\Memory\Available MBytes", "\Memory\% Committed Bytes In Use", "\PhysicalDisk(_Total)\% Disk Time").CounterSamples | Select-Object Path, @{ n = "Value"; e = { [math]::Round($_.CookedValue, 1) } }
~~~

- الفواصل بين الأسامي: اقرا الأربعة في نفس اللحظة.
- [[( ).CounterSamples]] الناتج فيه لستة **samples**، واحد لكل counter.
- كل sample فيه [[Path]] (الاسم) و [[CookedValue]] (الرقم «المطبوخ» الجاهز، بعد الحساب).
- العمود المحسوب بيقرّب لرقم عشري واحد بـ [[[math]::Round(x, 1)]].

~~~text الناتج
Path                                          Value
----                                          -----
\\pc\processor(_total)\% processor time       35.60
\\pc\memory\available mbytes                9922.00
\\pc\memory\% committed bytes in use          71.30
\\pc\physicaldisk(_total)\% disk time          0.20
~~~

| الـ counter | معناه | هنا |
|---|---|---|
| [[Available MBytes]] | الرام الفاضية بالميجا | حوالي 9.7 جيجا |
| [[% Committed Bytes In Use]] | نسبة الذاكرة المحجوزة من الحد (الرام + الـ pagefile) | 71% |
| [[% Disk Time]] | قد إيه الديسك كان مشغول | تقريبًا فاضي |

---

## ٤. مين بياكل المعالج دلوقتي

~~~powershell
(Get-Counter "\Process(*)\% Processor Time" -ErrorAction SilentlyContinue).CounterSamples | Where-Object InstanceName -notin "_total", "idle" | Sort-Object CookedValue -Descending | Select-Object -First 5 InstanceName, @{ n = "CPU%"; e = { [math]::Round($_.CookedValue / [Environment]::ProcessorCount, 1) } }
~~~

خطوة خطوة:

| الحتة | معناها |
|---|---|
| [[\Process(*)\% Processor Time]] | الكائن [[Process]] و [[(*)]] كل العمليات |
| [[-ErrorAction SilentlyContinue]] | عملية بتقفل وقت القراية بتطلّع error، فتجاهله |
| [[Where-Object InstanceName -notin "_total", "idle"]] | شيل سطرين مش عمليات: الإجمالي، و Idle (وقت المعالج الفاضي) |
| [[Sort-Object CookedValue -Descending]] | رتّب بالرقم النهائي من الأكبر للأصغر، فاللي بياكل معالج أكتر ييجي فوق |
| [[Select-Object -First 5]] | خد أول 5 صفوف بس بعد الترتيب، يعني أتقل 5 عمليات |

### ليه القسمة على [[[Environment]::ProcessorCount]]؟

الرقم هنا محسوب على **core واحد**: عملية واخدة 2 cores كاملين تطلع 200. جربت قبل القسمة:

~~~text الناتج
[Environment]::ProcessorCount   →  16
_total                          →  1602.09
idle                            →  1416.30
~~~

الإجمالي حوالي 1600 = 16 core × 100. فالقسمة على 16 بترجّع الرقم لنسبة من الجهاز كله زي Task Manager:

~~~text الناتج
InstanceName CookedValue CPU%
------------ ----------- ----
code               60.92 3.80
pwsh               44.16 2.80
code               28.94 1.80
chrome             24.37 1.50
chrome             16.75 1.00
~~~

لاحظ [[code]] و [[chrome]] متكررين: كل نسخة عملية لوحدها. الـ [[InstanceName]] نفس الاسم، والفرق في الـ [[Path]] زي [[process(chrome#36)]].

---

## ٥. الفرق عن [[Get-Process]]

~~~powershell
Get-Process | Sort-Object CPU -Descending | Select-Object -First 5 Name, Id, CPU
~~~

~~~text الناتج
Name      Id    CPU
----      --    ---
chrome 32856 419.31
Code   22444 294.78
chrome  7924 245.31
~~~

عمود [[CPU]] هنا **ثواني** المعالج من ساعة ما العملية اشتغلت، مش نسبة. فبرنامج فاتح من الصبح هيطلع فوق حتى لو نايم دلوقتي. السطر ٤ هو اللي بيقول «دلوقتي».

---

## ٦. لايف، وبديل مش بيتترجم

~~~powershell
Get-Counter "\Memory\Available MBytes" -Continuous
Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor -Filter "Name='_Total'" | Select-Object PercentProcessorTime
~~~

[[-Continuous]] قراية كل ثانية لحد ما تدوس Ctrl+C.

وأسامي الـ counters بتتترجم مع لغة ويندوز، فالسطر الأخير بيقرا نفس الرقم من CIM باسم ثابت: [[Win32_PerfFormattedData_PerfOS_Processor]] (الـ counters الجاهزة بتاعة المعالج)، و [[-Filter "Name='_Total'"]] الإجمالي.

~~~text الناتج
PercentProcessorTime
--------------------
                  16
~~~

---

## الخلاصة

| عايز | السطر |
|---|---|
| المعالج كل ثانية | [[Get-Counter "...\% Processor Time" -SampleInterval 1 -MaxSamples 5]] |
| كذا رقم مقرّب | [[.CounterSamples]] + [[CookedValue]] |
| مين بياكل دلوقتي | [[\Process(*)\% Processor Time]] ÷ [[ProcessorCount]] |
| مين اشتغل كتير | [[Get-Process]] (ثواني مش نسبة) |
| لايف | [[-Continuous]] |
| ويندوز مش إنجليزي | [[Win32_PerfFormattedData_PerfOS_Processor]] |`,
          lines: [
            R`[[Get-Counter]] بيقرا performance counters (نفس الأرقام اللي Task Manager و Performance Monitor بيعرضوها). المسار بالشكل [[\الكائن(النسخة)\العداد]]: [[Processor(_Total)]] كل الأنوية مع بعض، و [[% Processor Time]] نسبة الانشغال. [[-SampleInterval 1]] قراية كل ثانية، و [[-MaxSamples 5]] خمس قرايات وبعدين يقف. خلي بالك: أسامي العدادات بتتترجم مع لغة ويندوز، فعلى ويندوز عربي المسار ده ممكن ميتلاقاش.`,
            R`[[Get-Counter]] بياخد كذا مسار مرة واحدة بالفاصلة: المعالج، و [[Available MBytes]] الرام الفاضية بالميجا، و [[% Committed Bytes In Use]] نسبة الرام المحجوزة من الحد، و [[% Disk Time]] انشغال الديسك. الأقواس عشان نوصل لـ [[.CounterSamples]] (قراية لكل مسار)، و [[CookedValue]] الرقم النهائي، والعمود المحسوب بيقرّبه لرقم بعد العلامة.`,
            R`[[Process(*)]] يعني كل عملية لوحدها. [[-ErrorAction SilentlyContinue]] لأن عملية ممكن تقفل في نص القراية فيطلع error. بنشيل [[_total]] و [[idle]] (مش برامج)، ونرتّب من الأكبر، وناخد أول 5. العداد ده بيتحسب لكل نواة لوحدها فممكن يعدّي 100 بكتير، فالقسمة على [[ProcessorCount]] (عدد الأنوية) بتحوّله نسبة من الجهاز كله زي Task Manager.`,
            R`[[Get-Process]] بيرجّع كل العمليات، وخاصية [[CPU]] فيها إجمالي ثواني المعالج اللي العملية استهلكتها من ساعة ما اشتغلت، مش نسبة دلوقتي. فالمتصفح المفتوح من الصبح هيبقى فوق حتى لو هادي حاليًا؛ للي بياكل دلوقتي استخدم السطر اللي فات.`,
            R`[[-Continuous]] بيخلي [[Get-Counter]] يقرا كل ثانية من غير حد لحد ما تدوس Ctrl+C. مفيد وانت بتفتح برنامج تقيل وعايز تشوف الرام بتنزل قد إيه.`,
            R`نفس نسبة المعالج من كلاس CIM جاهز: [[-Filter "Name='_Total'"]] بيسيب صف المجموع بس، و [[PercentProcessorTime]] النسبة. أسامي الكلاسات والخصايص دي إنجليزي ثابت مهما كانت لغة ويندوز، فاستخدمها في سكربتات هتشتغل على أجهزة بلغات مختلفة.`
          ],
          sol: R`جربتهم على لابتوب بـ 16 core منطقي. السطر الأول طلع 3 قرايات وأنا بشغّله ([[57.88]] و [[37.45]] و [[36.20]] تقريبًا) بالشكل [[\\pc\processor(_total)\% processor time :]] وتحته الرقم. والتاني طلع [[% processor time 18.8]] و [[available mbytes 8707]] و [[% committed bytes in use 72.3]] و [[% disk time 0.4]].

والتالت طلع [[msmpeng 18.3]] (Defender) و [[discord 9.2]] وأدوات تانية بنسب أقل، ومعاه طلع error [[The data in one of the performance counter samples is not valid]] قبل ما أزوّد [[-ErrorAction SilentlyContinue]]. أما [[Get-Process | Sort-Object CPU]] فطلع [[chrome]] و [[Code]] و [[audiodg]] فوق، بأرقام زي [[940]] ثانية: دول اللي اشتغلوا كتير من الصبح، مش اللي بياكلوا دلوقتي. والسطر الأخير طلع [[PercentProcessorTime 65]] (قراية لحظة تانية).`
        },
        {
          cmd: "Get-WinEvent",
          title: "ليه الجهاز عمل restart أو قفل لوحده؟",
          desc: R`ويندوز بيسجّل كل حاجة مهمة في Event Log: مين قفل الجهاز وإمتى، والانقطاع المفاجئ، وأخطاء الدرايفرات والخدمات. [[Get-WinEvent]] بيقرا السجلات دي من الترمنال، ودي أول حاجة تبص فيها لو الجهاز قفل أو عمل restart لوحده بالليل.

[[-FilterHashtable @{ ... }]] الفلتر: [[LogName = "System"]] سجل النظام (فيه الـ shutdown والدرايفرات والخدمات)، و [[Id = 1074, 41, 6008]] أرقام الأحداث: [[1074]] برنامج أو يوزر طلب shutdown أو restart (والرسالة بتقول مين وليه، منها Windows Update)، و [[41]] (من Kernel-Power) الجهاز قام من غير ما يتقفل صح: فصل كهربا، أو علّق، أو زرار الباور، و [[6008]] نفس الحكاية بصياغة تانية. و [[-MaxEvents 10]] آخر 10 (الأحدث الأول)، و [[TimeCreated]] الوقت، و [[ProviderName]] مين سجّله.

[[(...).Message]] نص الحدث كامل. و [[Level = 1, 2]] الأخطاء بس (1 Critical و 2 Error، و 3 Warning)، و [[StartTime = (Get-Date).AddDays(-1)]] من امبارح لحد دلوقتي، و [[Group-Object ProviderName]] بيعدّ الأخطاء حسب مصدرها، فتعرف أنهي درايفر أو خدمة عامل مشاكل. و [[-ErrorAction SilentlyContinue]] لأن لو مفيش أحداث بالفلتر ده [[Get-WinEvent]] بيطلع error بدل نتيجة فاضية.

سجلات [[System]] و [[Application]] بتتقري من غير أدمن، لكن [[Security]] (الدخول والخروج) محتاج Terminal أدمن (السطر الأخير). و [[Get-WinEvent]] شغال في 5.1 و 7 على ويندوز. و [[Get-EventLog]] القديم مش جزء من PowerShell 7 نفسه: 7 بيشغّله عن طريق 5.1 في الخلفية (Windows compatibility، الجلسة [[WinPSCompatSession]])، فبيشتغل بس أبطأ وعلى ويندوز بس، فلو لقيته في شرح قديم استخدم [[Get-WinEvent]]. والشكل بالماوس في درس «eventvwr.msc» في تاب «اختصارات النظام».`,
          example: R`Get-WinEvent -FilterHashtable @{ LogName = "System"; Id = 1074, 41, 6008 } -MaxEvents 10 | Select-Object TimeCreated, Id, ProviderName
(Get-WinEvent -FilterHashtable @{ LogName = "System"; Id = 1074 } -MaxEvents 1).Message
(Get-WinEvent -FilterHashtable @{ LogName = "System"; Id = 41 } -MaxEvents 1).Message
Get-WinEvent -FilterHashtable @{ LogName = "System"; Level = 1, 2; StartTime = (Get-Date).AddDays(-1) } -ErrorAction SilentlyContinue | Group-Object ProviderName | Sort-Object Count -Descending | Select-Object Count, Name
Get-WinEvent -LogName Security -MaxEvents 5`,
          try: R`اعرف آخر مرة جهازك اتقفل وليه (1074)، وآخر مرة قفل فجأة (41)، وإيه أكتر حاجة بتطلّع أخطاء من امبارح.`,
          practice: [
            { lvl: 'سريع', t: R`[[Get-WinEvent -FilterHashtable @{ LogName = 'System'; Id = 6005 } -MaxEvents 5 | Select-Object TimeCreated]] (6005 معناه «خدمة Event Log بدأت»، يعني الويندوز قام).`, done: R`آخر ٥ مرات الجهاز قام، الأحدث فوق، من غير أدمن. وتقدر تقول منها الجهاز بيتعمله restart كل قد إيه.`, sol: R`~~~powershell
Get-WinEvent -FilterHashtable @{ LogName = 'System'; Id = 6005 } -MaxEvents 5 | Select-Object TimeCreated
~~~

~~~text الناتج (7.7 و 5.1؛ التواريخ متغيّرة)
TimeCreated
-----------
12/22/2026 9:14:03 AM
12/21/2026 8:52:41 AM
12/20/2026 10:03:17 AM
12/19/2026 9:30:55 AM
12/18/2026 8:47:12 AM
~~~

**ليه بيشتغل:** [[FilterHashtable]] بيخلّي ويندوز نفسه يفلتر جوه اللوج ويرجّع الأحداث اللي رقمها 6005 بس، فالأمر سريع حتى لو اللوج فيه عشرات الآلاف. [[-MaxEvents 5]] بياخد أول ٥، و [[Get-WinEvent]] بيقرا من الأحدث للأقدم افتراضيًا، فالأحدث فوق (اتأكدنا: أول سطر تاريخه أكبر من آخر سطر). من الناتج ده الجهاز بيقوم مرة كل يوم الصبح، يعني بيتقفل بالليل.

**الغلطة الشائعة:** [[Get-WinEvent -LogName System | Where-Object Id -eq 6005]]: بيقرا اللوج كله لـ PowerShell ويفلتر بعدين. في التجربة اتقاس بـ [[Measure-Command]]: الـ FilterHashtable خد ٠.٠٩ ثانية، و [[Where-Object]] خد ٠.٩ في 7.7 و ١.٥ في 5.1، والفرق بيكبر كل ما اللوج يكبر.` },
            { lvl: 'تطبيق', t: R`ملخص أخطاء آخر ٧ أيام: [[Level = 2]] و [[StartTime = (Get-Date).AddDays(-7)]] في الـ FilterHashtable، و [[Group-Object ProviderName, Id]]، وأكتر ١٠ في [[errors.csv]].`, done: R`CSV فيه Count و Name، وأول صف أكتر واحد بيطلّع errors، ومجموع Count كله بيساوي عدد الأحداث من نفس الفلتر من غير Group.`, sol: R`~~~powershell
$f = @{ LogName = 'System'; Level = 2; StartTime = (Get-Date).AddDays(-7) }
$ev = @(Get-WinEvent -FilterHashtable $f -ErrorAction SilentlyContinue)
$csvArgs = @{ Path = '.\errors.csv'; Encoding = 'utf8' }
if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
$ev | Group-Object ProviderName, Id | Sort-Object Count -Descending | Select-Object -First 10 Count, Name | Export-Csv @csvArgs

'errors 7d: ' + $ev.Count
'sum of groups: ' + ($ev | Group-Object ProviderName, Id | Measure-Object Count -Sum).Sum
Import-Csv .\errors.csv | Select-Object -First 5
~~~

~~~text الناتج (7.7)
errors 7d: 146
sum of groups: 146

Count Name
----- ----
60    Microsoft-Windows-DistributedCOM, 10010
24    Microsoft-Windows-Windows Firewall With Advanced Security, 2042
24    Service Control Manager, 7000
15    Service Control Manager, 7023
4     Service Control Manager, 7009
~~~

**قراءة الناتج:** [[Level = 2]] = Error (1 = Critical، 3 = Warning). أكتر حاجة DCOM 10010 (برنامج ماسجّلش نفسه في الوقت، شائع جدًا وغالبًا مش مشكلة)، و Service Control Manager 7000 و 7023 (خدمة فشلت تقوم أو وقفت بـ error). مجموع كل المجموعات ١٤٦ = عدد الأحداث، يعني مفيش حدث ضاع في التجميع. الملف فيه عمودين [[Count]] و [[Name]] و ١٠ صفوف. في 5.1 نفس الأرقام بس المجموعات اللي عددها متساوي (٢٤ و ٢٤) ممكن تطلع بترتيب مختلف.

**ليه [[-ErrorAction SilentlyContinue]]:** لو مفيش ولا error في الأسبوع، [[Get-WinEvent]] بيطلع error «No events were found» بدل ما يرجّع فاضي.

**الغلطة الشائعة:** تعمل [[Group-Object Id]] بس: رقم 7000 مثلًا ممكن ييجي من كذا provider بمعاني مختلفة، فالاسم والرقم مع بعض هما اللي بيعرّفوا الحدث.` },
            { lvl: 'تحدي', t: R`function [[Get-ShutdownHistory]]: بترجع القفل آخر ٣٠ يوم (1074 = مطلوب، و 41 و 6008 = فجأة) مترتب، وفيه عمود Type، ومن غير ولا سطر أحمر لما مفيش أحداث.`, done: R`فلتر بـ Id مش موجود (زي [[99999]]) لوحده بيطلّع [[No events were found that match the specified selection criteria.]] و الـ ID بتاعه أوله [[NoMatchingEventsFound]]، و function بتاعتك في الحالة دي بترجع فاضي من غير error. و [[-LogName Security]] من نافذة عادية بيطلع [[Attempted to perform an unauthorized operation.]]، فمتدورش هناك من غير أدمن.`, sol: R`~~~powershell
function Get-ShutdownHistory([int]$Days = 30) {
    $types = @{ 1074 = 'requested'; 41 = 'unexpected'; 6008 = 'unexpected' }
    Get-WinEvent -FilterHashtable @{ LogName = 'System'; Id = 1074, 41, 6008; StartTime = (Get-Date).AddDays(-$Days) } -ErrorAction SilentlyContinue |
        Sort-Object TimeCreated -Descending |
        Select-Object TimeCreated, Id, @{ n = 'Type'; e = { $types[$_.Id] } }
}

$h = @(Get-ShutdownHistory)
'rows: ' + $h.Count + '; ' + (($h | Group-Object Type | ForEach-Object { "$($_.Name)=$($_.Count)" }) -join ' ')
try { Get-WinEvent -FilterHashtable @{ LogName = 'System'; Id = 99999 } -ErrorAction Stop } catch { $_.Exception.Message; $_.FullyQualifiedErrorId }
'no events -> rows: ' + @(Get-ShutdownHistory -Days 0).Count
try { Get-WinEvent -LogName Security -MaxEvents 1 -ErrorAction Stop } catch { $_.Exception.Message }
~~~

~~~text الناتج (7.7 و 5.1، من نافذة عادية)
rows: 61; requested=55 unexpected=6
No events were found that match the specified selection criteria.
NoMatchingEventsFound,Microsoft.PowerShell.Commands.GetWinEventCommand
no events -> rows: 0
Attempted to perform an unauthorized operation.
~~~

**ليه بيشتغل:** [[Id = 1074, 41, 6008]] في الـ FilterHashtable بيقبل لستة، فالـ ٣ أنواع بييجوا في طلب واحد. الـ hashtable [[$types]] بيحوّل الرقم لنوع، والعمود المحسوب [[@{ n = 'Type'; e = {...} }]] بيضيفه لكل سطر. و [[-ErrorAction SilentlyContinue]] جوه الـ function هو اللي بيخلي «مفيش أحداث» ترجع فاضي (٠ صف) بدل الأحمر اللي طلع من الأمر لوحده بـ Id 99999.

**قراءة الناتج:** ٥٥ قفل مطلوب و ٦ قفل فجأة في ٣٠ يوم: الـ ٦ دول يستاهلوا تبص عليهم (فصل كهربا؟ تهنيج؟). ولوج Security مقفول على غير الأدمن، فأي حاجة عن تسجيل الدخول محتاجة Terminal أدمن.

**الغلطة الشائعة:** تحط [[-ErrorAction SilentlyContinue]] على ناداية الـ function بدل جواها: كده كل اللي بيستخدمها لازم يفتكر يحطه.` },
          ],
          deep: {
            why: R`صحيت لقيت الجهاز عامل restart والشغل اللي كان مفتوح راح، أو الجهاز بيقفل فجأة كل كام يوم، أو برنامج بيقع ومش عارف ليه. Event Log فيه الإجابة غالبًا، بس Event Viewer تقيل وصعب تدوّر فيه، والفلتر بالأرقام بيوصلك في ثانية.`,
            how: R`[[-FilterHashtable]] بيبعت الفلتر لخدمة الـ Event Log نفسها، فبترجع الأحداث المطلوبة بس، وده أسرع بكتير من [[Get-WinEvent -LogName System | Where-Object Id -eq 41]] اللي بيقرا السجل كله (عشرات الآلاف من الأحداث) وبعدين يفلتر.

سجل System له حجم محدود (عندي 20 ميجا فيهم حوالي 34 ألف حدث)، ولما يتملى القديم بيتمسح، فأحداث من شهور ممكن متلاقيهاش.

أحداث مفيدة تانية: [[6005]] و [[6006]] (خدمة الـ Event Log بدأت ووقفت، يعني الجهاز قام واتقفل)، و [[19]] و [[20]] من WindowsUpdateClient (تحديث نجح أو فشل)، و [[7036]] خدمة بدأت أو وقفت. و [[-ListLog *]] بيعرض كل السجلات، وفيه سجلات تفصيلية كتير تحت [[Microsoft-Windows-*]].`,
            when: R`restart أو shutdown مش مفهوم، أو شاشة زرقا، أو جهاز بيهنّج، أو درايفر بيعمل مشاكل، أو تتأكد إن تحديث اتسطب.`,
            mistakes: R`تقرا السجل كله وتفلتر بـ [[Where-Object]] فالأمر ياخد دقايق. أو تفتكر إن «No events were found» error حقيقي (معناه مفيش أحداث بالفلتر ده). أو تقلق من كل Error في السجل: ويندوز بيسجّل أخطاء كتير عادية. أو تحاول تقرا Security من غير أدمن. أو تكتب سكربت جديد بـ [[Get-EventLog]] (قديم، وفي 7 بيشتغل عن طريق 5.1 في الخلفية بس).`
          },
          teach: R`## الفكرة: السجل فيه الإجابة، والفلتر بيوصّلك ليها

ويندوز بيكتب كل حدث مهم في **Event Log**، وكل حدث ليه رقم ([[Id]]). فبدل ما تقرا عشرات الآلاف من السطور، بتطلب أرقام معيّنة. اتشغّلوا على PowerShell 7.6 من غير أدمن على لابتوبي (غيّرت اسم الجهاز).

---

## ١. آخر shutdown أو قفل مفاجئ

~~~powershell
Get-WinEvent -FilterHashtable @{ LogName = "System"; Id = 1074, 41, 6008 } -MaxEvents 10 | Select-Object TimeCreated, Id, ProviderName
~~~

### [[-FilterHashtable @{ ... }]]

الفلتر hashtable: [[@{ }]] فيها «اسم = قيمة»، و [[;]] بتفصل:

| المفتاح | معناه |
|---|---|
| [[LogName = "System"]] | سجل النظام (الـ shutdown والدرايفرات والخدمات) |
| [[Id = 1074, 41, 6008]] | أي حدث من الأرقام دي |

| الرقم | معناه |
|---|---|
| [[1074]] | حد طلب shutdown أو restart: يوزر، أو برنامج، أو Windows Update |
| [[41]] | الجهاز قام من غير ما يتقفل صح: كهربا، أو تعليق، أو زرار الباور |
| [[6008]] | نفس فكرة 41، من مصدر تاني |

### [[-MaxEvents 10]]

آخر 10، والأحدث الأول.

~~~text الناتج (أول 3)
TimeCreated             Id ProviderName
-----------             -- ------------
10/6/2026 2:54:01 AM  1074 User32
10/6/2026 2:53:05 AM  1074 User32
10/5/2026 11:16:06 PM 1074 User32
~~~

[[TimeCreated]] إمتى، و [[ProviderName]] مين كتب الحدث. كلهم [[1074]]، يعني كل القفل الأخير كان مطلوب.

---

## ٢. مين وليه

~~~powershell
(Get-WinEvent -FilterHashtable @{ LogName = "System"; Id = 1074 } -MaxEvents 1).Message
~~~

[[-MaxEvents 1]] أحدث واحد، والأقواس والنقطة بتاخد [[.Message]] (النص الكامل):

~~~text الناتج
The process C:\WINDOWS\system32\winlogon.exe (PC) has initiated the shutdown of computer PC on behalf of user NT AUTHORITY\SYSTEM for the following reason: No title for this reason could be found
 Reason Code: 0x500ff
 Shutdown Type: shutdown
 Comment:
~~~

اقراها كده: **مين** ([[winlogon.exe]]، برنامج الدخول بتاع ويندوز)، **بالنيابة عن مين** ([[NT AUTHORITY\SYSTEM]] = ويندوز نفسه، مش يوزر)، و**نوعه** ([[shutdown]] أو [[restart]] أو [[power off]]). ولو Windows Update هو اللي عمل restart هتلاقي اسمه هنا.

---

## ٣. آخر قفل مفاجئ

~~~powershell
(Get-WinEvent -FilterHashtable @{ LogName = "System"; Id = 41 } -MaxEvents 1).Message
~~~

نفس الشكل برقم 41. آخره عندي كان من كذا شهر من [[Microsoft-Windows-Kernel-Power]]:

~~~text الناتج
The system has rebooted without cleanly shutting down first. This error could be caused if the system stopped responding, crashed, or lost power unexpectedly.
~~~

يعني الجهاز اتقفل من غير ما ويندوز يعرف. لو بيتكرر، بص على الحرارة والكهربا والدرايفرات.

---

## ٤. الأخطاء من امبارح، مين أكتر واحد

~~~powershell
Get-WinEvent -FilterHashtable @{ LogName = "System"; Level = 1, 2; StartTime = (Get-Date).AddDays(-1) } -ErrorAction SilentlyContinue | Group-Object ProviderName | Sort-Object Count -Descending | Select-Object Count, Name
~~~

| الحتة | معناها |
|---|---|
| [[Level = 1, 2]] | 1 Critical و 2 Error (و 3 Warning، و 4 Information) |
| [[StartTime = (Get-Date).AddDays(-1)]] | من دلوقتي ناقص يوم: [[Get-Date]] الوقت الحالي، و [[.AddDays(-1)]] يرجع يوم |
| [[-ErrorAction SilentlyContinue]] | لو مفيش ولا حدث، [[Get-WinEvent]] بيطلع error بدل نتيجة فاضية |
| [[Group-Object ProviderName]] | جمّع حسب المصدر وعدّ |
| [[Sort-Object Count -Descending]] | الأكتر الأول |

~~~text الناتج
Count Name
----- ----
    4 Service Control Manager
    2 Microsoft-Windows-DistributedCOM
    2 Microsoft-Windows-WindowsUpdateClient
    1 Microsoft-Windows-Bits-Client
    1 Microsoft-Windows-NDIS
~~~

[[Service Control Manager]] بيسجّل الخدمات اللي فشلت تقوم، و [[NDIS]] كارت الشبكة. أعداد صغيرة زي دي عادية في أي ويندوز.

وده الـ error اللي [[-ErrorAction]] بيخبيه، جربته برقم مش موجود:

~~~text الناتج
No events were found that match the specified selection criteria.
~~~

---

## ٥. سجل الأمان

~~~powershell
Get-WinEvent -LogName Security -MaxEvents 5
~~~

[[Security]] فيه الدخول والخروج ومحاولات الباسورد الغلط، فمحمي. من غير أدمن:

~~~text الناتج
Attempted to perform an unauthorized operation.
~~~

---

## ٦. ليه الفلتر مش [[Where-Object]]؟

[[-FilterHashtable]] بيبعت الفلتر لخدمة الـ Event Log نفسها، فبترجّع المطلوب بس. [[Where-Object]] بعد [[Get-WinEvent -LogName System]] كان هيقرا السجل كله الأول، وسجل System عندي:

~~~text الناتج (Get-WinEvent -ListLog System)
MaximumSizeInBytes : 20971520
RecordCount        : 34305
~~~

20 ميجا و 34 ألف حدث. ولما يتملى، القديم بيتمسح.

---

## ٧. parameters تانية: لستة اللوجات، والأقدم الأول، وفلاتر XPath و XML، وملف .evtx

كل ده قراية، ومعاه ملف [[.evtx]] بيتعمل في فولدر التجارب بس. الناتج أعداد وأسماء ثابتة عشان ميطلعش لوج الجهاز:

~~~powershell
(Get-WinEvent -ListLog Application, System | ForEach-Object { "$($_.LogName) $($_.IsEnabled)" }) -join ' | '
@(Get-WinEvent -ListLog * -ErrorAction SilentlyContinue).Count -gt 100
(Get-WinEvent -ListProvider 'Microsoft-Windows-Kernel-General').Name
$new = Get-WinEvent -LogName System -MaxEvents 1
$old = Get-WinEvent -LogName System -MaxEvents 1 -Oldest
$old.TimeCreated -lt $new.TimeCreated
$x = Get-WinEvent -LogName System -FilterXPath '*[System[(Level=1 or Level=2)]]' -MaxEvents 5 -ErrorAction SilentlyContinue
@($x | Where-Object { $_.Level -notin 1, 2 }).Count
$q = '<QueryList><Query Id="0" Path="System"><Select Path="System">*[System[Provider[@Name=''Microsoft-Windows-Kernel-General'']]]</Select></Query></QueryList>'
(Get-WinEvent -FilterXml ([xml]$q) -MaxEvents 3 | Select-Object -ExpandProperty ProviderName -Unique)
(Get-WinEvent -ComputerName localhost -LogName System -MaxEvents 1).LogName
wevtutil epl System sys.evtx /q:"*[System[Provider[@Name='Microsoft-Windows-Kernel-General']]]"
(Get-WinEvent -Path .\sys.evtx -MaxEvents 1).ProviderName
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور، ومن غير أدمن)
Application True | System True
True
Microsoft-Windows-Kernel-General
True
0
Microsoft-Windows-Kernel-General
System
Microsoft-Windows-Kernel-General
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-WinEvent -LogName System]] | اللوج اللي هتقرا منه: [[System]] و [[Application]] و [[Security]] (محتاج أدمن) أو أي لوج تاني بالاسم | كل مرة تستخدم الأمر. اكتب الاسم صريح في السكربتات عشان اللي يقرا يفهم كل قيمة رايحة فين |
| [[Get-WinEvent -ListLog *]] | بدل الأحداث: لستة اللوجات نفسها وحالتها وحجمها. على ويندوز 11 فيه أكتر من 100 لوج | تعرف اسم اللوج بالظبط قبل ما تقرا منه، أو تشوف لوج متقفل ([[IsEnabled False]]) |
| [[Get-WinEvent -ListProvider 'Microsoft-Windows-Kernel-General']] | معلومات عن البرنامج اللي بيكتب أحداث (الـ provider): بيكتب في أنهي لوجات وأرقام أحداثه معناها إيه | شفت [[ProviderName]] غريب في حدث وعايز تعرفه |
| [[Get-WinEvent -Oldest]] | بيقرا من الأقدم للأحدث. الافتراضي العكس، فـ [[-MaxEvents 1]] لوحده بيجيب آخر حدث | تبص اللوج بيبدأ من إمتى، أو تقرا الأحداث بترتيب حصولها |
| [[Get-WinEvent -FilterXPath '...']] | فلتر XPath (اللي في السطر السابع من الكود) بيتطبّق جوه خدمة اللوج نفسها قبل ما الأحداث توصلك، فأسرع بكتير من [[Where-Object]]. [[Level]] 1 = Critical و 2 = Error. الـ [[0]] معناها مفيش حدث رجع بمستوى تاني | تدوّر على الأخطاء بس في لوج فيه آلاف الأحداث |
| [[Get-WinEvent -FilterXml ([xml]$q)]] | نفس الفلتر بشكل XML كامل ([[QueryList]])، وده الشكل اللي Event Viewer بيطلّعه من تبويب XML في «Filter Current Log» | عملت الفلتر في Event Viewer بالماوس وعايز تنقله لسكربت |
| [[Get-WinEvent -ComputerName localhost]] | بيقرا لوج جهاز تاني على الشبكة (هنا الجهاز نفسه). محتاج صلاحيات على الجهاز التاني والـ firewall يسمح | تجمع أخطاء من أجهزة كتير من مكان واحد |
| [[Get-WinEvent -Path .\sys.evtx]] | بيقرا ملف لوج متحفظ بدل اللوج الحي. الملف هنا اتعمل بـ [[wevtutil epl]] (export log) بفلتر | حد بعتلك لوج جهازه عشان تشوف المشكلة، أو تحفظ لوج قبل ما يتمسح |

---

## الخلاصة

| عايز | الفلتر |
|---|---|
| shutdown مطلوب | [[Id = 1074]] ← [[.Message]] تقولك مين |
| قفل مفاجئ | [[Id = 41]] أو [[6008]] |
| أخطاء قريبة | [[Level = 1, 2]] + [[StartTime]] + [[Group-Object ProviderName]] |
| الدخول والخروج | [[-LogName Security]] (أدمن) |

و «No events were found» معناها «مفيش»، مش إن الأمر بايظ.`,
          lines: [
            R`[[Get-WinEvent]] بيقرا سجلات الأحداث في ويندوز، و [[-FilterHashtable]] بيتبعت للنظام نفسه فبيفلتر بسرعة بدل ما يجيب كل السجل. [[LogName = "System"]] سجل النظام، و [[Id]] أرقام الأحداث: [[1074]] حد طلب shutdown أو restart (يوزر أو برنامج زي Windows Update)، و [[41]] الجهاز قام تاني من غير قفل سليم، و [[6008]] القفل اللي قبله كان مفاجئ. [[-MaxEvents 10]] آخر 10 بس، الأحدث الأول.`,
            R`نفس الفلتر بحدث واحد [[1074]] وآخر واحد بس، والأقواس عشان نوصل لـ [[.Message]]: النص الكامل اللي بيقول انهي برنامج أو يوزر طلب القفل والسبب، زي [[TrustedInstaller.exe]] لما التحديثات تعمل restart.`,
            R`آخر حدث [[41]] (Kernel-Power): ده بيتسجل لما الجهاز يقوم بعد ما فصل كهربا أو هنج واتقفل بالزرار أو حصل blue screen. الرسالة نفسها مش بتقول السبب، بس وقته بيساعدك تربطه بحاجة كنت بتعملها.`,
            R`[[Level = 1, 2]] يعني Critical و Error بس، و [[StartTime]] من 24 ساعة فاتت ([[(Get-Date).AddDays(-1)]]). [[-ErrorAction SilentlyContinue]] لأن لو مفيش أحداث خالص [[Get-WinEvent]] بيرمي «No events were found». وبعدين [[Group-Object ProviderName]] بيجمعهم حسب المصدر و [[Sort-Object Count -Descending]] الأكتر الأول، فتعرف مين بيعمل مشاكل.`,
            R`سجل [[Security]] فيه أحداث الدخول والخروج والصلاحيات، وقرايته محتاجة ترمنال أدمن؛ من ترمنال عادي هيطلع error إن مفيش صلاحية. [[-MaxEvents 5]] آخر 5 بس لأن السجل ده بيكبر بسرعة جدًا.`
          ],
          sol: R`جربتهم على لابتوبي من غير أدمن. السطر الأول طلع 10 أحداث كلهم [[1074]] من [[User32]] على كذا يوم، يعني كل القفل الأخير كان مطلوب. ورسالة آخر واحد: [[The process C:\Windows\SystemApps\Microsoft.Windows.StartMenuExperienceHost_cw5n1h2txyewy\StartMenuExperienceHost.exe (PC) has initiated the power off of computer PC on behalf of user PC\me for the following reason: Other (Unplanned)]] و [[Shutdown Type: power off]]، يعني أنا قفلته من قايمة Start (غيّرت أسامي الجهاز واليوزر).

و [[41]] لقيته بس لما بحثت عنه لوحده، آخره من كذا شهر من [[Microsoft-Windows-Kernel-Power]]، ورسالته [[The system has rebooted without cleanly shutting down first. This error could be caused if the system stopped responding, crashed, or lost power unexpectedly.]]. والأخطاء من امبارح طلعت [[2 Microsoft-Windows-NDIS]] (كارت الشبكة) و [[1 Microsoft-Windows-DeviceAssociationService]]. و [[Get-WinEvent -LogName Security]] من غير أدمن طلع [[Attempted to perform an unauthorized operation.]].`
        },
        {
          cmd: "RandomNumberGenerator (password)",
          title: "اعمل باسورد قوي عشوائي",
          desc: R`الباسورد القوي طويل وعشوائي بجد. المثال بيعمل باسورد 20 حرف من لستة حروف ورموز، وكل حرف بيتختار بـ [[RandomNumberGenerator]]: مولّد أرقام عشوائية معمول للتشفير في .NET، وبعدين بيحطه في الحافظة على طول من غير ما يتطبع.

[[$chars]] الحروف المسموحة: كابيتال وسمول وأرقام ورموز، ومن غير الحروف اللي بتتلخبط في القراية زي [[O]] و [[0]] و [[I]] و [[l]] و [[1]]. و [[1..$length]] بيلف 20 مرة، وكل مرة [[[System.Security.Cryptography.RandomNumberGenerator]::GetInt32($chars.Length)]] رقم عشوائي من 0 لحد طول اللستة ناقص 1 بيتحط في [[$i]]، و [[$chars[$i]]] الحرف اللي في المكان ده، و [[;]] بتفصل بين الأمرين جوه البلوك. و [[-join]] بيلزق الحروف في نص واحد. و [[Set-Clipboard]] بيحطه في الحافظة (درس Set-Clipboard / Get-Clipboard).

ليه مش [[Get-Random]]؟ توثيق Microsoft بيقول صريح إن Get-Random «doesn't ensure cryptographically secure randomness»: مولّد عادي، كويس للألعاب والعينات العشوائية، بس مش للباسوردات والتوكنز. و [[-SetSeed]] بيخليه يكرر نفس الأرقام بالظبط. و PowerShell 7.4 وأحدث فيه [[Get-SecureRandom]] بنفس شكل Get-Random بس آمن (السطر الخامس)، و [[ToCharArray()]] بيقطّع النص لحروف عشان يختار منها.

[[GetInt32]] موجود في .NET الحديث بس، يعني PowerShell 7. في 5.1 بيطلع error إن مفيش method بالاسم ده، والبديل في الـ solCode. وقوة الباسورد بتتحسب: الطول × log2(عدد الحروف المتاحة)، و [[[math]::Log($chars.Length, 2)]] بيحسب log2 (السطر الأخير)، فـ 20 حرف من 68 تقريبًا 122 bit، وده أكتر من كفاية.

أمان: الحافظة ممكن تحفظ تاريخ (Win+V)، فبعد ما تلزق الباسورد في مدير الباسوردات انسخ أي حاجة تانية فوقه، ولو تاريخ الحافظة شغال امسحه من القايمة. ومتطبعش الباسورد في الترمنال لو بتعمل [[Start-Transcript]] أو بتشارك الشاشة.`,
          example: R`$chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#%^*-_=+?"
$length = 20
$password = -join (1..$length | ForEach-Object { $i = [System.Security.Cryptography.RandomNumberGenerator]::GetInt32($chars.Length); $chars[$i] })
$password | Set-Clipboard
-join (1..20 | ForEach-Object { $chars.ToCharArray() | Get-SecureRandom })
[math]::Round($length * [math]::Log($chars.Length, 2), 1)`,
          try: R`اعمل باسورد 24 حرف وحطه في الحافظة، والصقه في Notepad واتأكد من طوله. وجرب [[Get-Random -Maximum 100 -SetSeed 23]] تلات مرات.`,
          practice: [
            { lvl: 'سريع', t: R`توكن hex عشوائي في 7: [[[Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(16))]]، وشغّل نفس السطر في 5.1.`, done: R`في 7 بيطلع ٣٢ حرف من [[0-9]] و [[A-F]] ومختلف كل مرة. وفي 5.1 بيطلع [[does not contain a method named 'GetBytes']]، والبديل اللي شغال في الاتنين: [[$b = New-Object byte[] 16]] وبعدين [[[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b)]]، والبايتات بتتملي جوه [[$b]].`, sol: R`~~~powershell
# pwsh 7
[Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(16))

# الطريقة اللي شغالة في الاتنين
$b = New-Object byte[] 16
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b)
($b | ForEach-Object { '{0:X2}' -f $_ }) -join ''
~~~

~~~text الناتج (7.7؛ القيم عشوائية)
9F04C2E17A3B55D08E6A1C4F2B7D9031
5C1E8A02F7D4B6930A1E2C3D4F5A6B7C
~~~

~~~text الناتج (5.1)
Method invocation failed because [System.Security.Cryptography.RandomNumberGenerator] does not contain a method named 'GetBytes'.
3A7F0E92C1D54B6802E9A1F3C7B5D480
~~~

**ليه بيشتغل:** في .NET الجديد (اللي تحت pwsh 7) فيه method static اسمها [[GetBytes(16)]] بترجّع ١٦ بايت جاهزين، و [[[Convert]::ToHexString]] بيحوّلهم لـ ٣٢ حرف hex. في 5.1 (.NET Framework) الاتنين مش موجودين. البديل: تعمل array فاضي بنفسك ([[New-Object byte[] 16]])، و [[Create()]] بيدّيك مولّد، و [[.GetBytes($b)]] بيملا الـ array اللي اديته (مبيرجّعش حاجة)، و [[{0:X2}]] بيكتب كل بايت حرفين hex كابيتال. اتأكدنا إن الناتج ٣٢ حرف ومطابق [[^[0-9A-F]{32}$]] في الاتنين.

**الغلطة الشائعة:** [[Get-Random]] للتوكنات: مش مولّد آمن للتشفير (ممكن يتخمّن لو حد عرف الـ seed)، والـ RNG ده معمول للحاجات دي بالظبط.` },
            { lvl: 'تطبيق', t: R`function [[New-Password -Length 16]] بتضمن حرف كابيتال وحرف سمول ورقم ورمز على الأقل (بتعيد التوليد لحد ما الأربعة يتحققوا)، واختبرها ١٠٠ مرة.`, done: R`[[1..100 | ForEach-Object { New-Password }]] كلهم طولهم 16، وكلهم بيعدّوا [[-cmatch '[A-Z]']] و [[-cmatch '[a-z]']] و [[-match '\d']] و [[-match '[^A-Za-z0-9]']]، ومفيش اتنين زي بعض.`, sol: R`~~~powershell
function New-Password([ValidateRange(8, 128)][int]$Length = 16) {
    $chars = [char[]]'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*-_=+?'
    $rng = [Security.Cryptography.RandomNumberGenerator]::Create()
    $buf = New-Object byte[] 4
    do {
        $pw = -join (1..$Length | ForEach-Object { $rng.GetBytes($buf); $chars[[BitConverter]::ToUInt32($buf, 0) % $chars.Length] })
    } until ($pw -cmatch '[A-Z]' -and $pw -cmatch '[a-z]' -and $pw -match '\d' -and $pw -match '[^A-Za-z0-9]')
    $pw
}

$all = 1..100 | ForEach-Object { New-Password }
'len16=' + @($all | Where-Object Length -eq 16).Count +
' upper=' + @($all | Where-Object { $_ -cmatch '[A-Z]' }).Count +
' lower=' + @($all | Where-Object { $_ -cmatch '[a-z]' }).Count +
' digit=' + @($all | Where-Object { $_ -match '\d' }).Count +
' symbol=' + @($all | Where-Object { $_ -match '[^A-Za-z0-9]' }).Count +
' unique=' + @($all | Sort-Object -Unique -CaseSensitive).Count
New-Password -Length 5
~~~

~~~text الناتج (7.7 و 5.1)
len16=100 upper=100 lower=100 digit=100 symbol=100 unique=100
Cannot validate argument on parameter 'Length'. The 5 argument is less than the minimum allowed range of 8. Supply an argument that is greater than or equal to 8 and then try the command again.
~~~

**ليه بيشتغل:** كل حرف = ٤ بايت عشوائيين يتحولوا لرقم ([[ToUInt32]]) وناخد باقي القسمة على عدد الحروف. [[do { } until (...)]] بيولّد باسورد كامل ويعيد لو ناقصه نوع، فالـ ١٠٠ كلهم فيهم الأربع أنواع. [[-cmatch]] (case-sensitive) ضروري للكابيتال والسمول، لأن [[-match]] لوحده مبيفرقش فـ [[[A-Z]]] هيطابق أي حرف. الحروف اللي بتتلخبط ([[0]] و [[O]] و [[l]] و [[1]] و [[I]]) متشالة من اللستة. و [[Sort-Object -Unique -CaseSensitive]] عشان [[aB]] و [[Ab]] يتحسبوا اتنين.

**الغلطة الشائعة:** تختار نوع من كل حاجة في أول ٤ أماكن وتكمّل عشوائي: كده الباسورد دايمًا بيبدأ بنفس الترتيب، وده بيسهّل التخمين.` },
            { lvl: 'تحدي', t: R`passphrase: اعمل لستة ٢٠٠ كلمة إنجليزي في ملف، واختار ٥ كلمات عشوائية بينهم شرطة، واحسب القوة [[[math]::Log(200, 2) * 5]]، وخلّي السكربت يشتغل في 5.1 و 7 (من غير [[GetInt32]] اللي مش موجود في 5.1).`, done: R`الناتج ٥ كلمات بينهم [[-]]، والقوة حوالي [[38.2]] bit (أقل من باسورد 20 حرف بتاع الدرس بكتير، فزوّد كلمات لو هتستخدمها لحاجة مهمة)، ونفس الملف بيشتغل في [[powershell]] و [[pwsh]] من غير error.`, sol: R`~~~powershell
# passphrase.ps1
param([string]$WordFile = (Join-Path $PWD 'words.txt'), [int]$Count = 5)
$words = @(Get-Content $WordFile | Where-Object { $_.Trim() })
$rng = [Security.Cryptography.RandomNumberGenerator]::Create()
$buf = New-Object byte[] 4
$pick = foreach ($i in 1..$Count) { $rng.GetBytes($buf); $words[[BitConverter]::ToUInt32($buf, 0) % $words.Count] }
$pick -join '-'
'strength: {0:N1} bits' -f ([math]::Log($words.Count, 2) * $Count)
~~~

~~~powershell
pwsh -NoProfile -File .\passphrase.ps1 -WordFile .\words.txt
powershell -NoProfile -File .\passphrase.ps1 -WordFile .\words.txt
~~~

~~~text الناتج (7.7 ثم 5.1؛ التجربة كانت بملف فيه ٢٠٠ كلمة، والكلمات هنا أمثلة)
orange-river-pocket-window-silver
strength: 38.2 bits
garden-lemon-ticket-cloud-marble
strength: 38.2 bits
~~~

**ليه بيشتغل:** [[GetInt32]] مش موجود في 5.1، فبنستخدم نفس طريقة التمرين اللي فات: ٤ بايت → [[ToUInt32]] → باقي القسمة على عدد الكلمات. [[Where-Object { $_.Trim() }]] بيشيل السطور الفاضية من الملف عشان متطلعش «كلمة فاضية». القوة: كل كلمة من ٢٠٠ = [[log2(200)]] ≈ ٧.٦٤ bit، و ٥ كلمات ≈ ٣٨.٢. باسورد ٢٠ حرف من ٧٠ رمز ≈ ١٢٢ bit، يعني أقوى بكتير؛ عشان كده الـ passphrase محتاجة لستة كلمات أكبر (٧٧٧٦ كلمة = ١٢.٩ bit للكلمة) أو كلمات أكتر.

**الغلطة الشائعة:** تختار الكلمات بنفسك «عشوائي» من دماغك: الناس بتختار كلمات متوقعة، والحساب بتاع الـ bits بيبقى كدب.` },
          ],
          deep: {
            why: R`باسورد لحساب أدمن local (درس Get-LocalUser / New-LocalUser)، أو لقاعدة بيانات أو API key في ملف .env، أو لواي فاي الضيوف. الباسوردات اللي البني آدم بيختارها بتتخمّن، والمولّدات العادية ممكن تتوقع. ده بيدّيك باسورد عشوائي بجد من غير ما تفتح موقع.`,
            how: R`[[Get-Random]] بيستخدم مولّد pseudo-random: أرقام شكلها عشوائي بس جاية من معادلة وحالة داخلية، ولو حد عرف الحالة (أو الـ seed) يقدر يطلّع نفس الأرقام. [[RandomNumberGenerator]] بياخد عشوائيته من نظام التشغيل نفسه (CSPRNG)، ودي المعمولة للمفاتيح والتوكنز.

[[GetInt32(n)]] بيرجّع رقم من 0 لـ n-1 وكل رقم ليه نفس الفرصة بالظبط. البديل الساذج [[byte % n]] بيدّي أفضلية لأول الحروف (لأن 256 مش بتتقسم على 68)، وعشان كده الـ solCode بتاع 5.1 بيرمي البايتات اللي أكبر من آخر مضاعف كامل (204) ويسحب تاني.

[[Get-SecureRandom -InputObject $list -Count 20]] زي Get-Random: كل عنصر بيتختار مرة واحدة بس، يعني مفيش حرف بيتكرر، وده بيقلل العشوائية شوية. عشان كده المثال بيختار حرف واحد 20 مرة.`,
            when: R`أي باسورد أو secret بتعمله في سكربت، أو توكن عشوائي للتجارب، أو لما مدير الباسوردات مش قدامك.`,
            mistakes: R`تستخدم [[Get-Random]] لباسوردات أو توكنز. أو تستخدم [[-Count 20]] على لستة الحروف فمتلاقيش أي حرف متكرر. أو تطبع الباسورد في الترمنال وانت بتسجّل transcript. أو تشغّل [[GetInt32]] على 5.1. أو تشيل الرموز كلها عشان «موقع مش بيقبلها» من غير ما تطوّل الباسورد بدالها.`
          },
          teach: R`## الفكرة: نختار حرف عشوائي 20 مرة ونلزقهم

الباسورد = لستة حروف مسموحة + طول + مولّد أرقام عشوائي **آمن** يختار مكان في اللستة كل مرة. اتشغّل على PowerShell 7.6.6 و 5.1 (من غير [[Set-Clipboard]] عشان مغيّرش الحافظة).

---

## ١. الحروف والطول

~~~powershell
$chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#%^*-_=+?"
$length = 20
~~~

لو بصيت كويس هتلاقي حروف ناقصة: [[I]] و [[O]] الكابيتال، و [[l]] السمول، و [[0]] و [[1]]. دول بيتلخبطوا في بعض لو حد بيقرا الباسورد ويكتبه. والنص بين [[" "]] بس مفيش فيه [[$]]، فمفيش حاجة هتتبدل.

~~~text الناتج
$chars.Length  →  68
$chars[0]      →  A
$chars[67]     →  ?
~~~

[[$chars[0]]] أول حرف (العد من 0)، فآخر حرف رقمه 67.

---

## ٢. اختيار حرف واحد

~~~powershell
$i = [System.Security.Cryptography.RandomNumberGenerator]::GetInt32($chars.Length); $chars[$i]
~~~

- [[System.Security.Cryptography]] مكتبة التشفير في .NET، و [[RandomNumberGenerator]] مولّد أرقام عشوائية بياخد عشوائيته من نظام التشغيل.
- [[::GetInt32(68)]] رقم صحيح من 0 لـ 67، وكل رقم ليه نفس الفرصة بالظبط.
- [[$chars[$i]]] الحرف اللي في المكان ده.

جربت [[GetInt32($chars.Length)]] مرة طلع [[64]]، يعني الحرف رقم 64.

---

## ٣. 20 مرة ونلزقهم

~~~powershell
$password = -join (1..$length | ForEach-Object { $i = [System.Security.Cryptography.RandomNumberGenerator]::GetInt32($chars.Length); $chars[$i] })
~~~

من جوه لبرة:

| الحتة | معناها |
|---|---|
| [[1..$length]] | الأرقام من 1 لـ 20، يعني «لف 20 مرة». الرقم نفسه مش مستخدم |
| [[ForEach-Object { ... }]] | كل لفة: اختار رقم واطلّع الحرف. [[;]] بتفصل الأمرين |
| [[( )]] | النتيجة لستة 20 حرف ([[Object[]]]) |
| [[-join]] | يلزق اللستة في نص واحد: [[-join ("a","b","c")]] بيطلع [[abc]] |

~~~text الناتج (مرة واحدة، والتانية هتطلع غير كده)
^EyDeq_%B*qq2vKcUP6s
$password.Length  →  20
~~~

لاحظ [[q]] متكرر مرتين ورا بعض: عادي، كل اختيار مستقل عن اللي قبله.

---

## ٤. الحافظة

~~~powershell
$password | Set-Clipboard
~~~

بيحط الباسورد في الحافظة من غير ما يتطبع على الشاشة، فتلزقه في مدير الباسوردات على طول.

---

## ٥. نفس الفكرة بـ [[Get-SecureRandom]]

~~~powershell
-join (1..20 | ForEach-Object { $chars.ToCharArray() | Get-SecureRandom })
~~~

- [[$chars.ToCharArray()]] يقطّع النص لـ 68 حرف منفصلين.
- [[Get-SecureRandom]] بيختار عنصر عشوائي من اللي جايله في الـ [[|]]، بمولّد آمن. موجود من PowerShell 7.4.

~~~text الناتج
gRnV=yM=%6naSV2K!RkG
~~~

ليه مش [[Get-SecureRandom -Count 20]] مرة واحدة؟ لأن [[-Count]] بيختار 20 عنصر **مختلفين**، فمفيش حرف بيتكرر أبدًا. جربت: عدد الحروف المتكررة طلع [[0]]. ده بيقلل الاحتمالات شوية، فاختيار حرف حرف أحسن.

وليه مش [[Get-Random]]؟ جربت نفس الـ seed تلات مرات:

~~~text الناتج
Get-Random -Maximum 100 -SetSeed 23   →  32
Get-Random -Maximum 100 -SetSeed 23   →  32
Get-Random -Maximum 100 -SetSeed 23   →  32
~~~

مولّد عادي: لو حد عرف حالته يقدر يطلّع نفس الأرقام. كويس للألعاب، مش للأسرار.

---

## ٦. قوة الباسورد بالـ bits

~~~powershell
[math]::Round($length * [math]::Log($chars.Length, 2), 1)
~~~

كل حرف ليه 68 احتمال. [[[math]::Log(68, 2)]] بيسأل «2 أُس كام = 68؟»:

~~~text الناتج
[math]::Log(68, 2)   →  6.08746284125034
20 × 6.087          →  121.7
~~~

يعني الحرف الواحد بـ 6 bits تقريبًا، والباسورد كله **121.7 bit**: عدد الاحتمالات 2 أُس 121.7، وده مستحيل يتخمّن بالتجربة.

---

## ٧. على 5.1 (الـ solCode)

في 5.1 السطر التالت بيقع:

~~~text الناتج
Method invocation failed because [System.Security.Cryptography.RandomNumberGenerator] does not contain a method named 'GetInt32'.
~~~

لأن [[GetInt32]] اتضاف في .NET الحديث بس. البديل بيسحب بايت عشوائي ويحوّله لحرف:

| السطر | بيعمل إيه |
|---|---|
| [[$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()]] | يعمل مولّد آمن (في 5.1 طلع نوعه [[RNGCryptoServiceProvider]]) |
| [[$bytes = New-Object byte[] 1]] | array فيها بايت واحد (رقم من 0 لـ 255) |
| [[$out = ""]] | نبدأ بنص فاضي |
| [[while ($out.Length -lt 20) { ... }]] | لف لحد ما الطول يبقى 20. [[-lt]] أقل من |
| [[$rng.GetBytes($bytes)]] | املا البايت برقم عشوائي |
| [[if ($bytes[0] -lt 256 - (256 % $chars.Length))]] | اقبل الرقم بس لو أقل من 204 |
| [[$out += $chars[$bytes[0] % $chars.Length]]] | باقي القسمة على 68 = مكان الحرف، وزوّده على النص |

### ليه 204؟

[[256 % 68]] = 52، و 256 − 52 = **204**. الأرقام من 0 لـ 203 بتتقسم على 68 بالظبط تلات لفات، فكل حرف ليه 3 أرقام. لكن 204 لـ 255 (52 رقم) كانوا هيدّوا أول 52 حرف فرصة رابعة. فبنرميهم ونسحب تاني، وكل الحروف تفضل متساوية.

~~~text الناتج في 5.1
6p4K6bF!=_v^P=CF2Spg
20
~~~

---

## الخلاصة

| الحتة | دورها |
|---|---|
| [[$chars]] | 68 حرف من غير اللي بيتلخبط |
| [[GetInt32(n)]] | رقم آمن من 0 لـ n-1 (7 بس) |
| [[-join (1..20 | ...)]] | 20 حرف في نص واحد |
| [[Set-Clipboard]] | للحافظة من غير طباعة |
| [[Get-SecureRandom]] | نفس الأمان بشكل Get-Random (7.4+)، حرف حرف |
| [[Log(68, 2) × 20]] | 121.7 bit |
| الـ solCode | 5.1: بايت + رفض 204 لـ 255 |

ومتستخدمش [[Get-Random]] لأي سر.`,
          lines: [
            R`الحروف اللي الباسورد هيتعمل منها، كنص واحد. شلنا الحروف اللي بتتلخبط لما حد يقراها أو يكتبها من ورقة: [[I]] و [[O]] و [[l]] و [[0]] و [[1]]. العدد 68 حرف، وكل ما زاد كل حرف بيضيف قوة أكتر.`,
            R`طول الباسورد في متغير عشان تغيّره في مكان واحد، والسطر الأخير بيستخدمه كمان في حساب القوة. 20 حرف من 68 قوي جدًا لأي حساب عادي.`,
            R`[[1..$length]] بيعمل 20 رقم بس عشان اللوب يلف 20 مرة. في كل لفة [[GetInt32($chars.Length)]] بيدّي رقم عشوائي من 0 لـ 67 من مولد آمن للتشفير (عكس [[Get-Random]] اللي مش معمول للأسرار)، و [[$chars[$i]]] بيجيب الحرف ده. و [[-join]] بيلزق الـ 20 حرف في نص واحد. [[GetInt32]] مش موجودة في .NET اللي جوه 5.1، فده PowerShell 7 بس.`,
            R`[[Set-Clipboard]] بيحط الباسورد في الحافظة فتلزقه بـ Ctrl+V، ومتطبعش على الشاشة فمحدش يشوفه من وراك ومش بيتحفظ في الـ scrollback. خلي بالك إن الحافظة بتفضل شايلاه لحد ما تنسخ حاجة تانية.`,
            R`طريقة تانية بـ [[Get-SecureRandom]] (PowerShell 7.4 وأحدث): [[ToCharArray()]] بيحوّل النص لـ array حروف، و [[Get-SecureRandom]] بيختار منها حرف واحد عشوائي آمن، وده بيتكرر 20 مرة و [[-join]] بيلزقهم. النتيجة بتتطبع هنا لأننا محفظناهاش في متغير.`,
            R`قوة الباسورد بالـ bits (entropy): كل حرف بيدّي [[log2(68)]] تقريبًا 6.09 bit، فالطول × ده بيطلع 121.7 bit. ده معناه إن اللي بيخمّن محتاج حوالي 2 أس 121 محاولة، و 80 bit وأكتر بيعتبر قوي جدًا. الحساب ده صح بس لأن كل حرف اتختار عشوائي فعلًا.`
          ],
          sol: R`جربت التوليد على 7.6.6 (من غير Set-Clipboard عشان مغيّرش الحافظة): طلع باسورد زي [[Q+h3!gmzhhFy5oDwGHD6]] طوله [[20]]، ونسخة Get-SecureRandom طلعت [[U8+^r7D?txfbcx?Jn?kd]] (لاحظ [[x]] و [[?]] متكررين، عادي)، والقوة طلعت [[121.7]] bit. وفي التجربة: باسورد 24 حرف قوته حوالي 146 bit.

و [[Get-Random -Maximum 100 -SetSeed 23]] طلع [[32]] كل مرة، وده اللي بيخليه مش آمن للأسرار. وعلى 5.1 السطر التالت طلع [[Method invocation failed because [System.Security.Cryptography.RandomNumberGenerator] does not contain a method named 'GetInt32'.]]، والـ solCode اشتغل عليها وطلع باسورد 20 حرف زي [[CktJfi9Hdj6ko73b7=Xy]].`,
          solCode: R`$chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#%^*-_=+?"
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$bytes = New-Object byte[] 1
$out = ""
while ($out.Length -lt 20) {
    $rng.GetBytes($bytes)
    if ($bytes[0] -lt 256 - (256 % $chars.Length)) { $out += $chars[$bytes[0] % $chars.Length] }
}
$out | Set-Clipboard`
        },
        {
          cmd: "الـ pagefile: مكفّي ولا لأ؟",
          title: "«مستخدم أقل من جيجا من ٨، يبقى أصغّره»: إعداد بيبان إنه ملوش لازمة وهو شايل الجهاز. اقراه من PowerShell، واعرف وصلت لفين من سجل ويندوز، وقرّر رقم بدل ما تخمّن",
          learn: R`تعرف الـ pagefile بيزوّد إيه بالظبط، وليه «المستخدم منه» مش هو الرقم اللي تحكم بيه. وتقرا الإعداد وأعلى [[commit]] من غير Admin، وتطلّع من سجل ويندوز كام مرة الذاكرة خلصت ومين كان حاجزها، وتحسب الحجم، وتحفظ القديم قبل ما تلمس حاجة.`,
          out: R`[[used 612 MB, most used 940 MB]] من ٨ جيجا، وفي نفس اللحظة [[commit peak 20.3 GB]] على جهاز رامه ١٥٫٧. من غير الـ pagefile الـ ٤٫٦ جيجا الفرق كانوا هيبقوا برامج بتقع.`,
          desc: R`كام برنامج وقعوا النهارده بـ «out of memory»، والرام فيها مكان. درس «Gradle daemon disappeared» شرح السبب: الحد مش الرام، الحد هو الـ **commit** = الرام + الـ pagefile. فالسؤال الطبيعي: أكبّر الـ pagefile؟

فتحت الأرقام: حجمه ٨ جيجا، وأعلى استخدام ليه **أقل من جيجا**. يبقى كبير زيادة، صح؟ ده أشهر استنتاج غلط في الموضوع ده، وناس كتير بتصغّره أو بتقفله بسببه.`,
          example: R`(Get-CimInstance Win32_ComputerSystem).AutomaticManagedPagefile
Get-CimInstance Win32_PageFileSetting | Select-Object Name, InitialSize, MaximumSize
Get-CimInstance Win32_PageFileUsage | Select-Object Name, AllocatedBaseSize, CurrentUsage, PeakUsage
./pagefile.ps1
./lowmem.ps1 14
./snapshot.ps1 before.json`,
          lines: [
            R`ويندوز بيختار الحجم لوحده؟ [[True]] هو الافتراضي. [[False]] = حد حط رقم بإيده.`,
            R`الرقم اللي حد حطه: بيبدأ بكام ويقدر يكبر لكام (بالميجا). فاضي لو [[True]].`,
            R`حجمه دلوقتي، والمستخدم دلوقتي، وأعلى استخدام. **مش** دول اللي بنحكم بيهم.`,
            R`السكربت الأول: أعلى commit من ساعة ما الجهاز فتح، قصاد الحد.`,
            R`السكربت التاني: كام مرة في ١٤ يوم ويندوز كتب في السجل إن الذاكرة خلصت، ومين كان حاجز.`,
            R`السكربت التالت: يحفظ الإعداد الحالي قبل أي تغيير.`,
          ],
          try: R`شغّل [[pagefile.ps1]] في آخر يوم شغل عادي، قبل ما تقفل الجهاز. [[peak was]] كام؟ تحت ٨٠٪ متلمسش حاجة.`,
          pre: [{ to: "ps/Gradle daemon disappeared: الرام فاضية والـ commit خلصان", why: R`يعني إيه commit، ومين حاجزه دلوقتي` }, "ps/Get-WinEvent"],
          teach: R`كل اللي في الدرس ده **قراية**، ومن شباك عادي. التعديل نفسه في الجزء ٥، من وثائق مايكروسوفت، ومشغّلتوش هنا.

الأرقام اللي هتشوفها في النواتج بتاعة **جهاز مخترع** (١٦ جيجا رام)، عشان تطلع عندك زي اللي هنا بالظبط لو عايز. الملف اللي بيعمله في الجزء ٦. من غيره السكربتات بتقرا جهازك انت.

## ١. الـ pagefile بيزوّد إيه؟

[[C:\pagefile.sys]] ملف على الهارد. ليه شغلتين، والناس عارفة الأولى بس:

1. ويندوز ينقل فيه صفحات ذاكرة محدش لمسها من زمان، فالرام تفضى للي شغال. ده «المستخدم».
2. **يكبّر الوعد.** كل برنامج بيحجز ذاكرة، وويندوز بيوعده إن مكانها موجود. مجموع الوعود اسمه [[commit]]، وأقصى مجموع اسمه [[commit limit]] = الرام + الـ pagefile. لما الوعود توصل للحد، أي حجز جديد بيترفض، حتى لو محدش لمس اللي حجزه.

التانية هي المهمة. ضمان في البنك: عمرك ما سحبت منه، ومن غيره البنك كان رفض القرض.

---

## ٢. أعلى نقطة، مش اللحظة دي

~~~powershell pagefile.ps1
# pagefile.ps1 : قراية بس. الـ commit وصل لفين من ساعة ما الجهاز فتح، والـ pagefile مكفّي؟
Add-Type -Namespace Win -Name Mem -MemberDefinition @'
[StructLayout(LayoutKind.Sequential)] public struct Info {
  public uint cb; public UIntPtr CommitTotal, CommitLimit, CommitPeak, PhysicalTotal, PhysicalAvailable, SystemCache,
  KernelTotal, KernelPaged, KernelNonpaged, PageSize; public uint HandleCount, ProcessCount, ThreadCount; }
[DllImport("psapi.dll", SetLastError = true)] public static extern bool GetPerformanceInfo(out Info info, uint size);
'@
$i = New-Object Win.Mem+Info
if (-not [Win.Mem]::GetPerformanceInfo([ref]$i, [Runtime.InteropServices.Marshal]::SizeOf($i))) { throw 'GetPerformanceInfo failed' }
$page = $i.PageSize.ToUInt64()
function ConvertTo-GB($pages) { [math]::Round($pages.ToUInt64() * $page / 1GB, 1) }

$ram, $now, $peak, $limit = (ConvertTo-GB $i.PhysicalTotal), (ConvertTo-GB $i.CommitTotal), (ConvertTo-GB $i.CommitPeak), (ConvertTo-GB $i.CommitLimit)
$auto = (Get-CimInstance Win32_ComputerSystem).AutomaticManagedPagefile
$set = Get-CimInstance Win32_PageFileSetting
$max = ($set | Measure-Object MaximumSize -Sum).Sum / 1KB
$boot = (Get-CimInstance Win32_OperatingSystem).LastBootUpTime

"up for        {0:N0} hours" -f ((Get-Date) - $boot).TotalHours
"RAM           $ram GB"
"commit now    $now GB of $limit GB"
"commit peak   $peak GB"
"page file     " + ($(if ($auto) { 'managed by Windows' } elseif ($max) { "can grow to $([math]::Round($max, 1)) GB" } elseif ($set) { 'system managed size' } else { 'none' }))
Get-CimInstance Win32_PageFileUsage | ForEach-Object { "  $($_.Name)  size $($_.AllocatedBaseSize) MB, used $($_.CurrentUsage) MB, most used $($_.PeakUsage) MB" }
"peak was      {0:P0} of the limit" -f ($peak / $limit)
~~~

- **[[Add-Type … DllImport]]** بينادي دالة من ويندوز نفسه. محتاجينها عشان رقم واحد مش موجود في [[Get-CimInstance]]: [[CommitPeak]]، أعلى commit من آخر restart. وباقي السطور ترتيب الأرقام زي ما الوثائق كاتباه.
- كل الأرقام بترجع بعدد **الصفحات**، فبنضرب في حجم الصفحة ([[PageSize]]) ونقسم على جيجا.
- [[$auto]] و [[$set]] بيقولوا الإعداد. و [[/ 1KB]] لأن [[MaximumSize]] بالميجا.

~~~text ./pagefile.ps1 (نفس الناتج في pwsh 7.7 و PowerShell 5.1)
up for        9 hours
RAM           15.7 GB
commit now    17.2 GB of 23.7 GB
commit peak   20.3 GB
page file     can grow to 16 GB
  C:\pagefile.sys  size 8192 MB, used 612 MB, most used 940 MB
peak was      86% of the limit
~~~

اقرا السطرين دول مع بعض:

- [[most used 940 MB]]: عمره ما اتكتب فيه جيجا كاملة.
- [[commit peak 20.3 GB]]: الوعود وصلت ٢٠٫٣، والرام ١٥٫٧ بس.

الفرق ٤٫٦ جيجا، والـ pagefile هو اللي ضمنهم وهو شبه فاضي. لو كان جيجا واحدة «على قد الاستخدام»، الحد كان هيبقى ١٦٫٧، وبرامج كانت هتقع قبل ما توصل.

> [[CommitPeak]] بيتصفّر مع كل restart. [[up for 9 hours]] يعني يوم شغل كامل، فالرقم له معنى. بعد restart بساعة ملوش.

---

## ٣. اللي حصل الأسبوع اللي فات

الـ peak بيتمسح مع الـ restart، بس ويندوز بيكتب في سجل [[System]] كل مرة الذاكرة تخلص: حدث رقم [[2004]] من [[Resource-Exhaustion-Detector]].

~~~powershell lowmem.ps1
# lowmem.ps1 [كام يوم] : قراية بس. كام مرة ويندوز كتب إن الـ commit خلص، ومين كان حاجز أكتر حاجة
param([int]$Days = 14)
$filter = @{ LogName = 'System'; ProviderName = 'Microsoft-Windows-Resource-Exhaustion-Detector'; Id = 2004; StartTime = (Get-Date).AddDays(-$Days) }
$events = @(Get-WinEvent -FilterHashtable $filter -ErrorAction SilentlyContinue)
"$($events.Count) low memory events in $Days days"

foreach ($day in $events | Group-Object { $_.TimeCreated.ToString('yyyy-MM-dd') } | Sort-Object Name -Descending) {
  $info = ([xml]$day.Group[0].ToXml()).Event.UserData.FirstChild          # آخر حدث في اليوم
  $commit, $limit = ([uint64]$info.SystemInfo.SystemCommitCharge / 1GB), ([uint64]$info.SystemInfo.SystemCommitLimit / 1GB)
  "{0}  {1,3} events   last: commit {2:N1} of {3:N1} GB" -f $day.Name, $day.Count, $commit, $limit
  foreach ($p in $info.ProcessInfo.ChildNodes | Select-Object -First 3) {
    "    {0,5:N1} GB  {1}" -f ([uint64]$p.CommitCharge / 1GB), $p.Name
  }
}
~~~

- **[[-FilterHashtable]]** بيخلّي السجل نفسه يفلتر، بدل ما نجيب آلاف الأحداث ونرمي أغلبها.
- **[[-ErrorAction SilentlyContinue]]**: لو مفيش ولا حدث، [[Get-WinEvent]] بيرمي error. وده عندنا خبر كويس مش غلطة. و [[@( )]] بيضمن إن [[.Count]] يبقى صفر.
- **[[ToXml()]]** مش [[.Message]]: الرسالة كلام متترجم حسب لغة ويندوز، والـ XML أرقام بأسامي ثابتة.

~~~text ./lowmem.ps1 14
2 low memory events in 14 days
2026-12-10    2 events   last: commit 31.5 of 31.7 GB
      3.1 GB  builder.exe
      2.9 GB  builder.exe
      2.7 GB  builder.exe
~~~

ده غيّر السؤال. الحد هنا ٣١٫٧: الـ pagefile كبر لأقصاه (١٥٫٧ + ١٦)، **وبرضه خلص**. وتلات نسخ من نفس البرنامج شغالين مع بعض. تكبير تاني هيأخّر المشكلة. الحل نسخة واحدة في المرة.

| سجل الأحداث | [[peak]] | القرار |
|---|---|---|
| فاضي | تحت ٨٠٪ | سيبه |
| فيه أحداث، وبرامج كتير كل واحد حاجز شوية | قريب من ١٠٠٪ | كبّره |
| فيه أحداث، وبرنامج واحد أو نسخه حاجزين أغلبها | أي رقم | صلّح تشغيل البرنامج الأول |

---

## ٤. الرقم

نصيحة «مرة ونص الرام» قديمة: جهاز ٦٤ جيجا رام مش محتاج ٩٦. وثائق مايكروسوفت بتقول احسبه من **أعلى commit** عندك. فالحسبة:

~~~text
الحد المطلوب     = أعلى commit + احتياطي (خُمسه مثلًا)
الـ pagefile      = الحد المطلوب - الرام
~~~

على الأرقام فوق: ٢٠٫٣ × ١٫٢ = ٢٤٫٤. ناقص ١٥٫٧ = حوالي ٩ جيجا. والأقصى عندنا ١٦، فكفاية.

وقبل ما تكتبه:

- **المكان:** بيتخصم من C. قرص فاضي فيه ٢٠ جيجا مينفعش تاخد منه ١٦.
- **السرعة:** مبيسرّعش الجهاز. جهاز الرام فيه مليانة **وبيستخدمها** هيبطأ، وعلاجه رام أو شغل أقل.
- **[[No paging file]]:** الحد بيبقى الرام بالظبط. وكمان لو ويندوز وقع بشاشة زرقا مش هيعرف يحفظ ملف الـ crash، لأنه بيتكتب هناك.
- **الأصل:** «System managed». لو [[AutomaticManagedPagefile]] بـ [[True]] ومفيش أحداث، متحطش رقم بإيدك.

---

## ٥. التغيير (من الوثائق، وبإيدك)

ده بيغيّر إعداد في الجهاز، ومحتاج Admin و restart. الأول احفظ القديم:

~~~powershell snapshot.ps1
# snapshot.ps1 <ملف> : قراية بس. بيحفظ إعداد الـ pagefile والحد. ولو الملف موجود بيقارن بيه
param([Parameter(Mandatory)][string]$File)
$os = Get-CimInstance Win32_OperatingSystem
$now = [ordered]@{
  Automatic = [bool](Get-CimInstance Win32_ComputerSystem).AutomaticManagedPagefile
  Settings  = @(Get-CimInstance Win32_PageFileSetting | ForEach-Object { "$($_.Name) $($_.InitialSize)-$($_.MaximumSize) MB" }) -join '; '
  LimitGB   = [math]::Round($os.TotalVirtualMemorySize / 1MB, 1)
  Boot      = $os.LastBootUpTime.ToString('yyyy-MM-dd HH:mm')
}
if (-not (Test-Path $File)) { $now | ConvertTo-Json | Set-Content $File -Encoding utf8; "saved $File"; $now; return }
$old = Get-Content $File -Raw | ConvertFrom-Json
foreach ($k in $now.Keys) { if ("$($old.$k)" -eq "$($now[$k])") { "same     $k" } else { "changed  $__{k}: $($old.$k) -> $($now[$k])" } }
if ($old.Boot -eq $now.Boot) { 'no restart yet: a new page file setting has not started working' }
~~~

~~~text ./snapshot.ps1 before.json
saved before.json
Automatic                      False
Settings                       C:\pagefile.sys 8192-16384 MB
LimitGB                        23.7
Boot                           2026-12-24 11:53
~~~

وبعدين من الشاشات: [[Win+R]] ← [[sysdm.cpl]] ← Advanced ← Performance: Settings ← Advanced ← Virtual memory: Change. شيل علامة «Automatically manage»، واختار الدرايف، و Custom size، واكتب الرقمين، ودوس **Set**، وبعدها OK. (من غير [[Set]] الرقم مبيتسجلش.)

ونفس الحاجة بأمر، من شباك **Run as administrator** (من وثائق [[Win32_PageFileSetting]]، متشغّلش هنا، والأرقام بالميجا):

~~~powershell
Get-CimInstance Win32_PageFileSetting | Set-CimInstance -Property @{ InitialSize = [uint32]8192; MaximumSize = [uint32]20480 }
~~~

بيشتغل لو فيه رقم متحدد بالإيد قبل كده. لو [[AutomaticManagedPagefile]] بـ [[True]] السطر الأول مبيرجّعش حاجة، فمفيش حاجة تتعدّل ومفيش error: استخدم الشاشات.

وبعد الـ restart شغّل نفس السكربت على نفس الملف، وهيقولك اتغيّر إيه:

~~~text ./snapshot.ps1 old.json (ملف قديم كتبته بإيدي عشان أوري الشكل)
same     Automatic
changed  Settings: C:\pagefile.sys 4096-6144 MB -> C:\pagefile.sys 8192-16384 MB
changed  LimitGB: 19.7 -> 23.7
changed  Boot: 2026-12-01 09:00 -> 2026-12-24 11:53
~~~

[[LimitGB]] هو الدليل. لو [[Settings]] اتغيّر والحد لأ، يبقى لسه معملتش restart، والسكربت بيقولها. (الحد ٢٣٫٧ مش ٣١٫٧ لأنه محسوب على الحجم **دلوقتي**، ٨، وبيزيد لما الملف يكبر.)

---

## ٦. جهاز مخترع، عشان تجرّب من غير ما الذاكرة تخلص عندك

في PowerShell الـ function اسمها بيكسب الأمر الأصلي. فلو عملت function اسمها [[Get-CimInstance]]، أي سكربت في نفس الشباك هياخد أرقامها هي. نفس الحيلة بتاعة الاختبارات: بدّل اللي بيقرا الجهاز، وسيب السكربت زي ما هو.

~~~powershell fake-pc.ps1
# fake-pc.ps1 : جهاز مخترع. الأوامر اللي بتقرا الجهاز بترجّع الأرقام دي بدل أرقامك
Microsoft.PowerShell.Utility\Add-Type -TypeDefinition @'
using System;
namespace Win { public static class Mem {
  public struct Info { public uint cb; public UIntPtr CommitTotal, CommitLimit, CommitPeak, PhysicalTotal, PhysicalAvailable, SystemCache,
    KernelTotal, KernelPaged, KernelNonpaged, PageSize; public uint HandleCount, ProcessCount, ThreadCount; }
  static UIntPtr GB(double n) { return new UIntPtr((ulong)(n * 262144)); }
  public static bool GetPerformanceInfo(out Info i, uint size) { i = new Info(); i.PageSize = new UIntPtr(4096);
    i.PhysicalTotal = GB(15.7); i.CommitTotal = GB(17.2); i.CommitPeak = GB(20.3); i.CommitLimit = GB(23.7); return true; } } }
'@
function Add-Type { }                                   # النوع اتعمل فوق خلاص
function Get-CimInstance([string]$ClassName) {
  switch ($ClassName) {
    Win32_ComputerSystem  { [pscustomobject]@{ AutomaticManagedPagefile = $false } }
    Win32_PageFileSetting { [pscustomobject]@{ Name = 'C:\pagefile.sys'; InitialSize = 8192; MaximumSize = 16384 } }
    Win32_PageFileUsage   { [pscustomobject]@{ Name = 'C:\pagefile.sys'; AllocatedBaseSize = 8192; CurrentUsage = 612; PeakUsage = 940 } }
    Win32_OperatingSystem { [pscustomobject]@{ LastBootUpTime = (Get-Date).AddHours(-9); TotalVirtualMemorySize = [uint64](23.7 * 1MB) } }
  }
}
function Get-WinEvent {
  $gb = { param($n) [uint64]($n * 1GB) }
  $xml = "<Event><UserData><Info><SystemInfo><SystemCommitLimit>$(& $gb 31.7)</SystemCommitLimit><SystemCommitCharge>$(& $gb 31.5)</SystemCommitCharge></SystemInfo><ProcessInfo>"
  $n = 0; foreach ($size in 3.1, 2.9, 2.7) { $n++; $xml += "<Process_$n><Name>builder.exe</Name><CommitCharge>$(& $gb $size)</CommitCharge></Process_$n>" }
  $xml += '</ProcessInfo></Info></UserData></Event>'
  1..2 | ForEach-Object { [pscustomobject]@{ TimeCreated = [datetime]'2026-12-10 16:00'; Xml = $xml } | Add-Member ScriptMethod ToXml { $this.Xml } -PassThru }
}
~~~

~~~powershell
. ./fake-pc.ps1          # النقطة في الأول: حمّل الـ functions في الشباك ده
./pagefile.ps1
./lowmem.ps1 14
~~~

اقفل الشباك وافتح واحد جديد، والأوامر ترجع تقرا جهازك. و [[Microsoft.PowerShell.Utility\Add-Type]] بالاسم الكامل معناها «الأمر الأصلي، مش الـ function».`,
          deep: {
            why: R`القرار ده الناس بتاخده من نصيحة على يوتيوب: «اقفله هيبقى أسرع»، «خليه مرة ونص». والاتنين مبيبصوش على رقم واحد من الجهاز.`,
            how: R`ويندوز مبيوعدش بأكتر من اللي يقدر عليه، فبيرفض **وقت الحجز**. لينكس افتراضيًا بيوعد بزيادة، ولما الذاكرة تخلص فعلًا بيقتل برنامج (OOM killer). عشان كده نفس الشغل بيقع بشكلين: على ويندوز رسالة [[allocation failed]] في أي برنامج كان حظه وحش، وعلى لينكس [[Killed]].`,
            when: R`برامج بتقع بـ out of memory والرام فيها مكان، أو قبل ما تشغّل كذا build مع بعض، أو قبل ما تصغّر الـ pagefile عشان توفّر مساحة.`,
            mistakes: R`- تحكم بـ [[CurrentUsage]] أو [[PeakUsage]]: دول المكتوب في الملف، مش المضمون بيه.
- تقرا الـ peak بعد restart بعشر دقايق.
- تكبّره عشان برنامج واحد بيسرّب.
- تغيّر من غير ما تكتب القديم.
- تستنى النتيجة من غير restart.`,
          },
          sol: R`السكربتات التلاتة اتشغّلوا في pwsh 7.7.1 و Windows PowerShell 5.1 على ويندوز 11 من شباك عادي: مرة على الجهاز نفسه عشان نتأكد إنهم بيقروا صح، ومرة مع [[fake-pc.ps1]]، والأرقام المكتوبة في الدرس كلها منه. مفيش حاجة في الجهاز اتغيّرت. خطوات الشاشات وأمر [[Set-CimInstance]] وكلام ملف الـ crash من الوثائق.`,
          ref: [
            { t: "Microsoft: How to determine the appropriate page file size", url: "https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/how-to-determine-the-appropriate-page-file-size-for-64-bit-versions-of-windows" },
            { t: "Microsoft: Introduction to the page file", url: "https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/introduction-to-the-page-file" },
            { t: "PERFORMANCE_INFORMATION (CommitPeak)", url: "https://learn.microsoft.com/en-us/windows/win32/api/psapi/ns-psapi-performance_information" },
            { t: "Win32_PageFileUsage", url: "https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-pagefileusage" },
            { t: "Win32_PageFileSetting", url: "https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-pagefilesetting" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**ترد على زميلك إزاي؟** بيقول: «جهازي ١٦ جيجا رام، والـ pagefile ٢٠ جيجا ومستخدم منه ٣٠٠ ميجا. هخليه ٢ وآخد ١٨ جيجا مساحة». تطلب منه رقم إيه قبل ما ترد؟ وإمتى يبقى عنده حق؟`, done: R`رقم واحد، وحد فاصل محسوب.`, sol: R`**أعلى commit** بعد يوم شغل عادي ([[pagefile.ps1]]). الـ ٣٠٠ ميجا مبتقولش حاجة.

مع ٢ جيجا الحد هيبقى ١٨. لو أعلى commit عنده ١٢، عنده حق، وفاضله احتياطي. لو ٢٢، كل يوم فيه برامج هتقع عند ١٨، ومن غير رسالة تقول ليه.

~~~text نفس الفكرة من ناتج الدرس
commit peak   20.3 GB
  C:\pagefile.sys  size 8192 MB, used 612 MB, most used 940 MB
~~~

أعلى مستخدم أقل من جيجا، ومحتاج ٤٫٦ على الأقل.` },
            { lvl: 'تطبيق', t: R`**صلّح البايظ:** زميلك كتب السطر ده في [[lowmem.ps1]] وبيطبع عدد الأحداث صح، وأسامي البرامج **فاضية** من غير error: [[$info.ProcessInfo.Process | ForEach-Object { $_.Name }]]. اعرف ليه من شكل الـ XML.`, done: R`الأسامي ظهرت، وتقدر تقول ليه مفيش error.`, sol: R`~~~powershell
[xml]$x = '<ProcessInfo><Process_1><Name>builder.exe</Name></Process_1><Process_2><Name>api.exe</Name></Process_2></ProcessInfo>'
"Process:     [$($x.ProcessInfo.Process.Name)]"
"ChildNodes:  [$($x.ProcessInfo.ChildNodes.Name)]"
~~~

~~~text الناتج
Process:     []
ChildNodes:  [builder.exe api.exe]
~~~

العناصر اسمها [[Process_1]] و [[Process_2]]، مش [[Process]]. و PowerShell لما تطلب خاصية مش موجودة بيرجّع [[$null]] في سكوت. [[ChildNodes]] بياخد كل العناصر مهما كان اسمها.

عشان يبطّل يسكت: [[Set-StrictMode -Version Latest]] في أول السكربت بيخلّيها error. وده يستاهل في أي سكربت بيقرا بيانات مش انت اللي كاتبها.` },
            { lvl: 'تطبيق', t: R`**نقطة رجوع:** شغّل [[snapshot.ps1]] مرتين على نفس الملف من غير ما تغيّر حاجة. وبعدين عدّل نسخة من الـ JSON بإيدك (رقم [[LimitGB]]) وشغّله عليها. ليه السكربت بيقارن [[Boot]]؟`, done: R`كله [[same]] وسطر [[no restart yet]]، وبعد تعديل النسخة سطر [[changed]].`, sol: R`~~~powershell
./snapshot.ps1 before.json; ./snapshot.ps1 before.json
~~~

~~~text آخر الناتج
same     Automatic
same     Settings
same     LimitGB
same     Boot
no restart yet: a new page file setting has not started working
~~~

[[Win32_PageFileSetting]] بيقرا المكتوب في الريجستري، يعني بيتغيّر **أول ما تدوس OK**. لو بصيت عليه بس هتقول «اتطبّق»، والجهاز لسه ماشي بالقديم. [[Boot]] بيقول حصل restart ولا لأ، و [[LimitGB]] بيقول النتيجة.

الفكرة تنفع لأي إعداد محتاج restart: قارن «المكتوب» و «الشغال»، مش واحد بس.` },
            { lvl: 'تحدي', t: R`**حوّل القرار لدالة:** [[Get-PageFileAdvice]] بتاخد الرام، وأعلى commit، وأقصى pagefile، والفاضي على القرص (بالجيجا). بترجّع: كفاية، أو كبّره لكام، أو مفيش مكان. من غير ما تلمس الجهاز، وجرّبها على ٤ أجهزة مخترعة.`, done: R`٤ سطور بالأرقام، ومنهم جهاز من غير pagefile خالص و«كفاية».`, sol: R`~~~powershell advice.ps1
# advice.ps1 : من أربع أرقام لقرار. مبيغيّرش حاجة
function Get-PageFileAdvice([double]$Ram, [double]$Peak, [double]$MaxPageFile, [double]$FreeDisk) {
  $target = [math]::Ceiling($Peak * 1.2)                 # أعلى commit، وفوقه خُمس احتياطي
  $limit = $Ram + $MaxPageFile
  if ($limit -ge $target) { return "enough: limit $limit GB, wanted $target GB" }
  $need = [math]::Ceiling($target - $Ram)
  $extra = $need - $MaxPageFile
  if ($extra -gt $FreeDisk * 0.5) { return "need a $need GB page file, but the disk has only $FreeDisk GB free: close something first" }
  "raise the maximum from $MaxPageFile to $need GB (limit $limit -> $($Ram + $need) GB)"
}
if ($MyInvocation.InvocationName -ne '.') {
  Get-PageFileAdvice -Ram 32 -Peak 30 -MaxPageFile 8 -FreeDisk 100
  Get-PageFileAdvice -Ram 32 -Peak 39 -MaxPageFile 8 -FreeDisk 100
  Get-PageFileAdvice -Ram 16 -Peak 40 -MaxPageFile 4 -FreeDisk 20
  Get-PageFileAdvice -Ram 64 -Peak 20 -MaxPageFile 0 -FreeDisk 100
}
~~~

~~~text ./advice.ps1
enough: limit 40 GB, wanted 36 GB
raise the maximum from 8 to 15 GB (limit 40 -> 47 GB)
need a 32 GB page file, but the disk has only 20 GB free: close something first
enough: limit 64 GB, wanted 24 GB
~~~

- الدالة بتاخد أرقام وبترجّع كلام، ومبتقراش الجهاز. عشان كده قدرنا نجرّب ٤ أجهزة مش عندنا.
- الجهاز الرابع من غير pagefile وكفاية: ٦٤ جيجا رام و ٢٠ commit. الدالة مبتقولش «لازم يبقى فيه واحد» لمجرد العادة. (بس افتكر ملف الـ crash.)
- [[$extra]] مش [[$need]] في شرط القرص: الملف الحالي واخد مكانه أصلًا.
- الخُمس ونص القرص اختياري أنا. اكتبهم فوق في السكربت بأسامي لو هتستخدمها في شغل.` },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`Add-Type -Namespace Win -Name Mem -MemberDefinition @'
[StructLayout(LayoutKind.Sequential)] public struct Info {
  public uint cb; public UIntPtr CommitTotal, CommitLimit, CommitPeak, PhysicalTotal, PhysicalAvailable, SystemCache,
  KernelTotal, KernelPaged, KernelNonpaged, PageSize; public uint HandleCount, ProcessCount, ThreadCount; }
[DllImport("psapi.dll", SetLastError = true)] public static extern bool GetPerformanceInfo(out Info info, uint size);
'@
$i = New-Object Win.Mem+Info
"called=$([Win.Mem]::GetPerformanceInfo([ref]$i, [Runtime.InteropServices.Marshal]::SizeOf($i)))"
"peak-at-least-now=$($i.CommitPeak.ToUInt64() -ge $i.CommitTotal.ToUInt64())"
"now-under-limit=$($i.CommitTotal.ToUInt64() -le $i.CommitLimit.ToUInt64())"
$os = Get-CimInstance Win32_OperatingSystem
$gb = $i.CommitLimit.ToUInt64() * $i.PageSize.ToUInt64() / 1GB
"same-limit-as-cim=$([math]::Abs($gb - $os.TotalVirtualMemorySize / 1MB) -lt 0.5)"
[xml]$x = '<ProcessInfo><Process_1><Name>builder.exe</Name></Process_1><Process_2><Name>api.exe</Name></Process_2></ProcessInfo>'
"Process: [$($x.ProcessInfo.Process.Name)] ChildNodes: [$($x.ProcessInfo.ChildNodes.Name)]"`, expect: [R`called=True`, R`peak-at-least-now=True`, R`now-under-limit=True`, R`same-limit-as-cim=True`, R`Process: [] ChildNodes: [builder.exe api.exe]`] },
          ],
        },
      ]
    }
]);
