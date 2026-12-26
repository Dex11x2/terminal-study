// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "قضايا ويندوز من الشغل الحقيقي",
      l: 3,
      time: R`حوالي ٤ ساعات (كل درس نص ساعة لساعة بالمعمل)`,
      goal: [
        R`تعمل تجربة محتاجة أدمن وبتغيّر الشبكة من غير ما تخاف: سكربت بيسجّل كل خطوة في لوج، وبيرجّع كل حاجة لوحده بعد مدة، ومبيتشغّلش مرتين في نفس الوقت.`,
        R`تقيس المشكلة بالأرقام قبل ما تغيّر أي حاجة: حزم في الثانية من الكارت، و CPU% من وقت المعالج، ومين فاتح كام socket، وأمر التشغيل الكامل لأي عملية وأبوها.`,
        R`تفهم أخطاء ويندوز اللي شكلها غريب وسببها بسيط: مسار فيه مسافة اتفهم أمر، ولوج اتكتب UTF-16 فـ [[grep]] مش شايفه، وسطح مكتب اتنقل لـ OneDrive، وملف جديد اتحجب لأنه مش موقّع.`,
        R`تكتب مهمة Task Scheduler مسارها فيه مسافة وتتأكد إن التنصيص وصل صح، من غير ما تجرّب على مهمة حقيقية.`,
        R`تدوس على زرار في برنامج ويندوز وتقرا حالته من PowerShell (UI Automation)، عشان تختبر برنامجك من غير إيد.`,
      ],
      use: {
        net: R`قضايا الدرس جاية من أداة VPN على ويندوز: routes وكارت وهمي وأدمن. نفس الأسئلة (مين بيبعت كام حزمة؟ مين فاتح sockets؟ التجربة هترجع لوحدها؟) هي اللي في تاب «الشبكات بعمق» وتاب التشخيص.`,
        work: R`أي حد بيكتب أداة لويندوز أو بيشغّل سكربتات على أجهزة ناس هيقابل الحاجات دي: installer في مسار فيه مسافة، ولوج محدش قادر يقراه، وسطح مكتب مش في المكان المتوقع، وحماية بتحجب ملف بنيته لسه.`,
        prog: R`القاعدة اللي بتتكرر في كل الدروس: متخمّنش. اسأل النظام بأمر بيرجّع رقم أو bytes أو نص خطأ، وبعدين غيّر حاجة واحدة، وقيس تاني.`,
      },
      lab: R`New-Item -ItemType Directory "$HOME\lab\wincase" -Force | Out-Null
Set-Location "$HOME\lab\wincase"`,
      projects: [
        { lvl: 'صغير', t: R`[[where-am-i.ps1]]: أنا فين وبأنهي صلاحية؟`, what: R`سكربت بيطبع في سطور قليلة: النسخة ([[$PSVersionTable.PSVersion]]) والـ edition، وأدمن ولا لأ (بـ [[IsInRole]])، ومستوى الـ integrity من [[whoami /groups]]، والمسار الحقيقي لسطح المكتب والمستندات من [[[Environment]::GetFolderPath()]]، والـ encoding اللي [[>]] بيكتب بيه في النسخة دي. من دروس «تجربة أدمن» و «لوج UTF-16».`, done: R`في [[pwsh]] و [[powershell]] بيشتغل من غير ولا سطر أحمر، وسطر الـ encoding بيقول [[utf-16le]] في 5.1 و [[utf-8]] في 7 (بيكتب ملف تجربة ويقرا أول bytes منه)، ومسار سطح المكتب هو اللي [[Test-Path]] بيرجّع له [[True]].`, sol: R`**الفكرة:** ٦ أسئلة، كل واحد بأمر قراية بس، والناتج سطر لكل سؤال. ده أول حاجة تشغّلها لما حد يقولك «السكربت بيشتغل عندي ومش عنده».

~~~powershell where-am-i.ps1
# أنا فين وبأنهي صلاحية؟ قراية بس
$v = $PSVersionTable
$id = [Security.Principal.WindowsIdentity]::GetCurrent()
$admin = ([Security.Principal.WindowsPrincipal]$id).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

# whoami بالمسار الكامل: في Git Bash فيه whoami تاني (/usr/bin/whoami) مبيعرفش /groups
$whoami = Join-Path $env:SystemRoot 'System32\whoami.exe'
$label = & $whoami /groups /fo csv | ConvertFrom-Csv |
    Where-Object { $_.'Group Name' -like 'Mandatory Label\*' } |
    Select-Object -First 1 -ExpandProperty 'Group Name'
$integrity = if ($label) { $label -replace '^Mandatory Label\\', '' } else { 'مش معروف' }

# الـ encoding بتاع > في النسخة دي: نكتب ملف تجربة ونقرا أول bytes
$probe = Join-Path ([IO.Path]::GetTempPath()) "where-am-i-$PID.txt"
'x' > $probe
$b = [IO.File]::ReadAllBytes($probe)
Remove-Item -LiteralPath $probe
$enc = if ($b.Length -ge 2 -and $b[0] -eq 0xFF -and $b[1] -eq 0xFE) { 'utf-16le' }
       elseif ($b.Length -ge 3 -and $b[0] -eq 0xEF -and $b[1] -eq 0xBB -and $b[2] -eq 0xBF) { 'utf-8 (BOM)' }
       else { 'utf-8' }
$hex = ($b | Select-Object -First 4 | ForEach-Object { $_.ToString('X2') }) -join ' '

$desk = [Environment]::GetFolderPath('Desktop')
$docs = [Environment]::GetFolderPath('MyDocuments')

'PowerShell : {0} ({1})' -f $v.PSVersion, $v.PSEdition
'أدمن       : {0}' -f $admin
'Integrity  : {0}' -f $integrity
'Desktop    : {0}  (موجود: {1})' -f $desk, (Test-Path -LiteralPath $desk)
'Documents  : {0}  (موجود: {1})' -f $docs, (Test-Path -LiteralPath $docs)
'> بيكتب    : {0}  (أول bytes: {1})' -f $enc, $hex
~~~

**الحتت المهمة:**

- **[[IsInRole(...Administrator)]]:** بيسأل «التوكن بتاع العملية دي فيه Administrators؟». في نافذة عادية بيقول [[False]] حتى لو اليوزر أدمن، لأن UAC بيدّي توكن محدود (درس «تجربة أدمن»).
- **[[whoami.exe]] بالمسار الكامل:** لو السكربت اتشغّل من pwsh اتفتح من Git Bash، [[whoami]] لوحده بيطلع [[/usr/bin/whoami]] بتاع Git، ومبيعرفش [[/groups]].
- **[[/fo csv | ConvertFrom-Csv]]:** بيرجّع objects بدل نص بأعمدة، فنفلتر بـ [[Group Name]]. سطر [[Mandatory Label\...]] هو مستوى الـ integrity: [[Medium]] نافذة عادية، و [[High]] أدمن.
- **[[$PID]] في اسم ملف التجربة:** لو نسختين اشتغلوا مع بعض، كل واحدة بملفها. وبيتمسح بعد القراية.
- **[[GetTempPath()]]:** فولدر الـ TEMP، مش سطح المكتب ولا فولدر شغلك.

**التشغيل:**

~~~text اتشغّل فعلًا · pwsh -NoProfile -File .\where-am-i.ps1 (PowerShell 7.7)
PowerShell : 7.7.1 (Core)
أدمن       : False
Integrity  : Medium Mandatory Level
Desktop    : C:\Users\student\OneDrive\Desktop  (موجود: True)
Documents  : C:\Users\student\OneDrive\Documents  (موجود: True)
> بيكتب    : utf-8  (أول bytes: 78 0D 0A)
~~~

~~~text اتشغّل فعلًا · powershell -NoProfile -File .\where-am-i.ps1 (Windows PowerShell 5.1)
PowerShell : 5.1.26100.10248 (Desktop)
أدمن       : False
Integrity  : Medium Mandatory Level
Desktop    : C:\Users\student\OneDrive\Desktop  (موجود: True)
Documents  : C:\Users\student\OneDrive\Documents  (موجود: True)
> بيكتب    : utf-16le  (أول bytes: FF FE 78 00)
~~~

**الشروط:** النسختين من غير ولا سطر أحمر. سطر الـ encoding [[utf-16le]] في 5.1 و [[utf-8]] في 7، وده من ملف اتكتب واتقرا فعلًا مش من رقم النسخة. وسطح المكتب [[OneDrive\Desktop]] و [[Test-Path]] عليه [[True]].` },
        { lvl: 'صغير', t: R`[[fix-encoding.ps1]]: لاقي الملفات الـ UTF-16 وحوّلها`, what: R`بياخد فولدر، ويدوّر على كل [[*.log]] و [[*.txt]] و [[*.csv]] اللي أول bytes فيها [[FF FE]] أو [[FE FF]]، ويطبع اسمها وحجمها. ومع [[-Fix]] بيعمل نسخة [[.bak]] ويكتب الملف UTF-8 من غير BOM. من درس «لوج UTF-16».`, done: R`على فولدر فيه ٣ ملفات (واحد من 5.1 بـ [[>]] وواحد UTF-8 وواحد فاضي) بيطلّع الأول بس، وبعد [[-Fix]] الـ [[grep]] من Git Bash بيلاقي الكلمة فيه، وتشغيله تاني مبيلاقيش حاجة يصلّحها.`, sol: R`~~~powershell fix-encoding.ps1
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$Path,
    [switch]$Fix
)
# المسار الكامل الأول: [IO.File] بيحسب المسارات النسبية من فولدر البروسيس مش من $PWD
$root = (Resolve-Path -LiteralPath $Path -ErrorAction Stop).Path
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$found = 0
Get-ChildItem -LiteralPath $root -File -Recurse |
    Where-Object { $_.Extension -in '.log', '.txt', '.csv' } |
    ForEach-Object {
        $f = $_
        $head = New-Object byte[] 2
        $fs = [IO.File]::OpenRead($f.FullName)
        try { $n = $fs.Read($head, 0, 2) } finally { $fs.Dispose() }
        $enc = if ($n -eq 2 -and $head[0] -eq 0xFF -and $head[1] -eq 0xFE) { [Text.Encoding]::Unicode }
               elseif ($n -eq 2 -and $head[0] -eq 0xFE -and $head[1] -eq 0xFF) { [Text.Encoding]::BigEndianUnicode }
               else { $null }
        if (-not $enc) { return }
        $found++
        $kind = if ($head[0] -eq 0xFF) { 'utf-16le' } else { 'utf-16be' }
        if ($Fix) {
            Copy-Item -LiteralPath $f.FullName -Destination "$($f.FullName).bak" -Force
            $text = [IO.File]::ReadAllText($f.FullName, $enc)
            [IO.File]::WriteAllText($f.FullName, $text, $utf8NoBom)
            '{0}  {1}  {2:N0} bytes -> {3:N0} bytes (اتعمل {0}.bak)' -f $f.Name, $kind, $f.Length, (Get-Item -LiteralPath $f.FullName).Length
        } else {
            '{0}  {1}  {2:N0} bytes' -f $f.Name, $kind, $f.Length
        }
    }
"لقيت: $found"
~~~

**الحتت المهمة:**

- **[[Resolve-Path]] في الأول:** [[[IO.File]]] بيحسب المسار النسبي من فولدر البروسيس، مش من [[$PWD]] (الفخ اللي في درس «مسار فيه مسافة»). و [[FullName]] بتاع [[Get-ChildItem]] كامل أصلًا.
- **[[Where-Object { $_.Extension -in ... }]] مش [[-Include]]:** [[-Include]] مع [[-LiteralPath]] سلوكه بيختلف بين النسخ. الفلتر بعدها واضح وواحد في الاتنين.
- **بيقرا ٢ bytes بس** بـ [[FileStream]]، ومبيحمّلش الملف. وملف فاضي ([[$n = 0]]) بيعدّي.
- **[[return]] جوه [[ForEach-Object]]:** بيعدّي للملف اللي بعده (زي [[continue]]).
- **[[UTF8Encoding($false)]]:** [[$false]] = من غير BOM. ده الطريق الوحيد في 5.1، لأن [[-Encoding UTF8]] هناك بيكتب BOM.
- **[[.bak]] قبل الكتابة:** لو حاجة غلطت، الأصل موجود. وامتداده [[.bak]] فمش هيتفحص تاني.

**المعمل:** فولدر اسمه فيه مسافة وجواه ٣ ملفات: [[a.log]] من 5.1 بـ [[>]]، و [[b.txt]] UTF-8، و [[c.csv]] فاضي:

~~~powershell
New-Item -ItemType Directory 'logs dir' -Force | Out-Null
powershell -NoProfile -Command "'connected','ERROR route add failed' > 'logs dir\a.log'"
[IO.File]::WriteAllText("$PWD\logs dir\b.txt", "ERROR in utf8$__btr$__btn", (New-Object System.Text.UTF8Encoding($false)))
New-Item 'logs dir\c.csv' -ItemType File | Out-Null
.\fix-encoding.ps1 -Path '.\logs dir'
bash -c 'grep -c ERROR "logs dir/a.log"; echo "grep exit=$?"'
.\fix-encoding.ps1 -Path '.\logs dir' -Fix
bash -c 'grep ERROR "logs dir/a.log"; echo "grep exit=$?"; file "logs dir/a.log" "logs dir/a.log.bak"'
.\fix-encoding.ps1 -Path '.\logs dir' -Fix
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (والـ bash -c بيشغّل Git Bash)
a.log  utf-16le  72 bytes
لقيت: 1
0
grep exit=1
a.log  utf-16le  72 bytes -> 35 bytes (اتعمل a.log.bak)
لقيت: 1
ERROR route add failed
grep exit=0
logs dir/a.log:     ASCII text, with CRLF line terminators
logs dir/a.log.bak: Unicode text, UTF-16, little-endian text, with CRLF line terminators
لقيت: 0
~~~

**القراية:**

1. الفحص لقى [[a.log]] بس. [[b.txt]] (UTF-8) و [[c.csv]] (فاضي) عدّوا.
2. [[grep]] قبل الإصلاح: [[0]] وكود 1.
3. بعد [[-Fix]] الحجم نزل من 72 لـ 35 byte (نص بالظبط وشوية، لأن BOM الـ ٢ byte اتشال)، و [[grep]] لقى السطر، و [[file]] بيقول [[ASCII text]]. والنسخة [[.bak]] لسه UTF-16.
4. التشغيل التالت: [[لقيت: 0]]، مفيش حاجة تتصلّح.

في 5.1 سطور السكربت نفسها طلعت بالظبط زي فوق. أما سطور [[bash -c '...'"..."...']]، فـ 5.1 قسم الـ argument بتاعها وطلّع [[grep: logs: No such file or directory]]. ده نفس فخ التنصيص اللي في درس «schtasks و المسافات»، فالتأكيد بـ Git Bash اتعمل من 7.` },
        { lvl: 'متوسط', t: R`[[snapshot.ps1]]: صورة قبل وبعد بالأرقام`, what: R`بياخد رقم عملية ([[-Id]]، لأن الاسم ممكن يتكرر) واسم كارت (أو الكارت اللي عليه الـ default route) ومدة، ويطبع ويكتب CSV فيه: حزم/ثانية داخل وخارج، و KB/s، و CPU% (مرة على core واحد ومرة زي Task Manager)، والرام، وعدد UDP و TCP sockets للعملية، و [[ParentProcessId]]. ومع ملفين CSV بيطبع الفرق بالنسبة. من درس «قيس قبل ما تغيّر».`, done: R`على عملية [[pwsh]] بتلف في loop وفاتحة ٣٠٠ socket الجدول بيقول CPU قريب من 100% و 300 UDP، وبعد ما توقفها الجدول التاني صفر، والمقارنة بتطلع النسبة صح، والأرقام مكتوبة بـ [[{0:N0}]].`, sol: R`~~~powershell snapshot.ps1
[CmdletBinding(DefaultParameterSetName = 'Measure')]
param(
    [Parameter(ParameterSetName = 'Measure', Mandatory)][int]$Id,
    [Parameter(ParameterSetName = 'Measure')][string]$Adapter,
    [Parameter(ParameterSetName = 'Measure')][int]$Seconds = 5,
    [Parameter(ParameterSetName = 'Measure')][string]$Csv,
    [Parameter(ParameterSetName = 'Compare', Mandatory)][string]$Before,
    [Parameter(ParameterSetName = 'Compare', Mandatory)][string]$After
)
$cols = 'InPps', 'OutPps', 'InKBps', 'CpuCore', 'CpuTotal', 'RamMB', 'Udp', 'Tcp'

if ($PSCmdlet.ParameterSetName -eq 'Compare') {
    $a = Import-Csv -LiteralPath $Before
    $b = Import-Csv -LiteralPath $After
    foreach ($c in $cols) {
        $x = [double]$a.$c; $y = [double]$b.$c
        $change = if ($x -eq 0) { if ($y -eq 0) { '0%' } else { 'من صفر' } }
                  else { '{0:+0;-0;0}%' -f ((($y - $x) / $x) * 100) }
        [pscustomobject]@{ Metric = $c; Before = '{0:N1}' -f $x; After = '{0:N1}' -f $y; Change = $change }
    }
    return
}

# الكارت: لو متحددش، اللي عليه الـ default route (مش أول كارت Up: ممكن يبقى virtual)
if (-not $Adapter) {
    $Adapter = (Get-NetRoute -DestinationPrefix '0.0.0.0/0' -ErrorAction Stop | Sort-Object RouteMetric | Select-Object -First 1).InterfaceAlias
}
$p = Get-Process -Id $Id -ErrorAction Stop
$s1 = Get-NetAdapterStatistics -Name $Adapter -ErrorAction Stop
$c1 = $p.TotalProcessorTime.TotalSeconds
Start-Sleep -Seconds $Seconds
$p.Refresh()
$s2 = Get-NetAdapterStatistics -Name $Adapter
$cpuCore = (($p.TotalProcessorTime.TotalSeconds - $c1) / $Seconds) * 100

$row = [pscustomobject]@{
    Time     = (Get-Date).ToString('HH:mm:ss')
    Id       = $p.Id
    ParentId = (Get-CimInstance Win32_Process -Filter "ProcessId=$($p.Id)").ParentProcessId
    InPps    = [math]::Round(($s2.ReceivedUnicastPackets - $s1.ReceivedUnicastPackets) / $Seconds)
    OutPps   = [math]::Round(($s2.SentUnicastPackets - $s1.SentUnicastPackets) / $Seconds)
    InKBps   = [math]::Round(($s2.ReceivedBytes - $s1.ReceivedBytes) / 1KB / $Seconds, 1)
    CpuCore  = [math]::Round($cpuCore)
    CpuTotal = [math]::Round($cpuCore / [Environment]::ProcessorCount, 1)
    RamMB    = [math]::Round($p.WorkingSet64 / 1MB)
    Udp      = @(Get-NetUDPEndpoint -OwningProcess $p.Id -ErrorAction SilentlyContinue).Count
    Tcp      = @(Get-NetTCPConnection -OwningProcess $p.Id -ErrorAction SilentlyContinue).Count
}
if ($Csv) {
    # 5.1 محتاج -NoTypeInformation، و 7.7 بيطلّع عليه WARNING إنه obsolete
    if ($PSVersionTable.PSVersion.Major -ge 6) { $row | Export-Csv -LiteralPath $Csv }
    else { $row | Export-Csv -LiteralPath $Csv -NoTypeInformation }
}
'{0} id={1} parent={2} | in {3:N0} pps  out {4:N0} pps  {5:N1} KB/s | cpu {6:N0}% (Task Manager {7:N1}%) | ram {8:N0} MB | udp {9:N0} tcp {10:N0}' -f $__bt
    $row.Time, $row.Id, $row.ParentId, $row.InPps, $row.OutPps, $row.InKBps, $row.CpuCore, $row.CpuTotal, $row.RamMB, $row.Udp, $row.Tcp
~~~

**التصميم:**

- **parameter sets:** [[Measure]] ([[-Id]] و [[-Seconds]] و [[-Csv]]) و [[Compare]] ([[-Before]] و [[-After]]). [[$PSCmdlet.ParameterSetName]] بيقول أنهي واحد اتطلب، فمتقدرش تخلط بينهم بالغلط.
- **[[-Id]] مش اسم:** عشان ممكن يبقى فيه ١٠ عمليات [[pwsh]] (الفخ اللي في درس «قيس قبل ما تغيّر»).
- **الكارت:** اللي عليه الـ default route، مش أول كارت شغّال (ممكن يطلع virtual).
- **CPU:** [[TotalProcessorTime]] قبل وبعد، ÷ الثواني × 100 = على core واحد، و ÷ عدد الـ cores = زي Task Manager. و [[Refresh()]] قبل القراية التانية، عشان الرام محفوظة في الـ object.
- **[[ParentId]]** من [[Win32_Process]]، لأن [[Get-Process]] في 5.1 مالوش [[Parent]].
- **[[Export-Csv]] بشرط على النسخة:** 5.1 محتاج [[-NoTypeInformation]] (وإلا أول سطر [[#TYPE ...]])، و 7.7 بيطلّع WARNING إنه obsolete لو اتكتب.
- **المقارنة:** النسبة = (بعد − قبل) ÷ قبل. ولو «قبل» صفر، القسمة مش ممكنة فبيكتب [[من صفر]].

**المعمل:** عملية [[pwsh]] بتفتح ٣٠٠ UDP socket على [[127.0.0.1]] وتلف ١٢ ثانية، وبعدين تقفلهم وتنام. صورة وهي بتلف، وصورة بعد ما هديت، ومقارنة:

~~~powershell
$code = '$l = 1..300 | ForEach-Object { [Net.Sockets.UdpClient]::new([Net.IPEndPoint]::new([Net.IPAddress]::Loopback, 0)) }; $end = (Get-Date).AddSeconds(12); $x = 0; while ((Get-Date) -lt $end) { $x++ }; $l | ForEach-Object { $_.Dispose() }; Start-Sleep 60'
$busy = Start-Process pwsh -ArgumentList '-NoProfile', '-Command', $code -PassThru -WindowStyle Hidden
try {
    Start-Sleep 3
    .\snapshot.ps1 -Id $busy.Id -Seconds 5 -Csv before.csv
    Start-Sleep 7
    .\snapshot.ps1 -Id $busy.Id -Seconds 5 -Csv after.csv
    .\snapshot.ps1 -Before before.csv -After after.csv | Format-Table -AutoSize
} finally { Stop-Process -Id $busy.Id -ErrorAction SilentlyContinue }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
01:04:27 id=39472 parent=8120 | in 15 pps  out 18 pps  3.2 KB/s | cpu 101% (Task Manager 6.3%) | ram 175 MB | udp 300 tcp 0
01:04:41 id=39472 parent=8120 | in 13 pps  out 14 pps  3.0 KB/s | cpu 0% (Task Manager 0.0%) | ram 183 MB | udp 0 tcp 0

Metric   Before After Change
------   ------ ----- ------
InPps    15.0   13.0  -13%
OutPps   18.0   14.0  -22%
InKBps   3.2    3.0   -6%
CpuCore  101.0  0.0   -100%
CpuTotal 6.3    0.0   -100%
RamMB    175.0  183.0 +5%
Udp      300.0  0.0   -100%
Tcp      0.0    0.0   0%
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1 (نفس الأوامر)
01:04:56 id=36156 parent=27524 | in 22 pps  out 23 pps  6.5 KB/s | cpu 101% (Task Manager 6.3%) | ram 186 MB | udp 300 tcp 0
01:05:09 id=36156 parent=27524 | in 11 pps  out 13 pps  0.8 KB/s | cpu 0% (Task Manager 0.0%) | ram 197 MB | udp 0 tcp 0
...
CpuCore  101.0  0.0   -100% 
Udp      300.0  0.0   -100% 
~~~

**القراية:**

- **CPU:** 101% على core واحد وقت اللفة = core كامل. و Task Manager كان هيقول 6.3% بس (÷ 16 core). وبعدها صفر.
- **الـ sockets:** 300 وبعدها 0. و TCP صفر طول الوقت، لأنها UDP بس.
- **الحزم والـ KB/s:** دي للكارت كله، مش للعملية لوحدها، لأن ويندوز مبيعدّش الحزم لكل عملية. فاللي اتغيّر فيها حركة الجهاز العادية، مش العملية (الـ sockets دي على [[127.0.0.1]] ومبتعدّيش على الكارت). والنسبة بتقولك ده: [[-13%]] و [[-50%]] بين تشغيلتين، يعني ضوضاء.
- **الرام** زادت شوية بعد ما الـ sockets اتقفلت: الـ garbage collector مش بيرجّع الذاكرة لويندوز على طول. فرقم الرام لوحده مش دليل على تسريب.

و [[before.csv]] من 5.1 أوله [["Time","Id","ParentId","InPps",...]] من غير سطر [[#TYPE]].` },
        { lvl: 'متوسط', t: R`[[task-audit.ps1]]: مهام بمسارات من غير تنصيص`, what: R`بيقرا كل المهام بـ [[Get-ScheduledTask]] (قراية بس)، ولكل [[Exec]] action بيطبع [[Execute]] و [[Arguments]]، ويعلّم [[WARN]] لو البرنامج مش موجود بعد [[ExpandEnvironmentVariables]] (ده شكل [[/TR]] اللي اتقسم غلط)، و [[INFO]] لو المسار فيه مسافة ومش متنصّص بس موجود ([[Execute]] خانة لوحدها فده سليم). من درس «schtasks و المسافات».`, done: R`بيخلص على جهازك من غير أدمن ومن غير ما يغيّر حاجة، وبيطبع عدد المهام اللي اتفحصت، ولو اديته ملفات XML تجربة (من [[schtasks /Query /XML]] متعدّلين بإيدك): [[Command]] = [[C:\Program]] و [[Arguments]] = [[Files\Lab\app.exe --autostart]] بيعلّمه [[WARN]]، وبرنامج موجود مساره فيه مسافة بيعلّمه [[INFO]] مش [[WARN]].`, sol: R`**تعديل على المواصفات:** الأول كانت [[WARN]] لأي مسار فيه مسافة ومش متنصّص. بس التجربة في درس «schtasks و المسافات» طلّعت إن ده بيعلّم مهام سليمة: [[Execute]] خانة لوحدها، والمسافة جواها مش مشكلة. فـ [[WARN]] بقت «البرنامج مش موجود»، والمسافة من غير تنصيص بقت [[INFO]].

~~~powershell task-audit.ps1
# بيفحص برامج مهام Task Scheduler: قراية بس
[CmdletBinding()]
param(
    [string[]]$XmlPath   # ملفات XML (من schtasks /Query /XML) بدل مهام الجهاز، للتجربة
)
function Test-Program([string]$Execute) {
    $path = [Environment]::ExpandEnvironmentVariables($Execute.Trim('"'))
    if (Test-Path -LiteralPath $path -PathType Leaf) { return $true }
    # اسم برنامج من غير مسار (زي cmd أو powershell.exe) بيتلاقي في الـ PATH
    return [bool](Get-Command $path -CommandType Application -ErrorAction SilentlyContinue)
}
function Get-Verdict([string]$Execute) {
    if (-not (Test-Program $Execute)) {
        return 'WARN', 'البرنامج مش موجود: المهمة هتفشل (مسار اتقسم غلط، أو برنامج اتشال)'
    }
    if ($Execute -match ' ' -and $Execute -notmatch '^"') {
        return 'INFO', 'فيه مسافة ومن غير تنصيص، بس Command خانة لوحدها فده سليم'
    }
    return 'OK', ''
}

$actions = if ($XmlPath) {
    foreach ($f in $XmlPath) {
        $x = [xml](Get-Content -LiteralPath $f -Raw)
        foreach ($e in $x.Task.Actions.Exec) {
            [pscustomobject]@{ Task = Split-Path $f -Leaf; Execute = $e.Command; Arguments = $e.Arguments }
        }
    }
} else {
    foreach ($t in Get-ScheduledTask) {
        foreach ($a in $t.Actions) {
            if ($a.CimClass.CimClassName -eq 'MSFT_TaskExecAction' -and $a.Execute) {
                [pscustomobject]@{ Task = $t.TaskPath + $t.TaskName; Execute = $a.Execute; Arguments = $a.Arguments }
            }
        }
    }
}
foreach ($a in $actions) {
    $status, $why = Get-Verdict $a.Execute
    [pscustomobject]@{ Status = $status; Task = $a.Task; Execute = $a.Execute; Arguments = $a.Arguments; Why = $why }
}
~~~

**الحتت المهمة:**

- **[[Test-Program]]:**
  - [[ExpandEnvironmentVariables]] عشان [[%windir%\system32\defrag.exe]].
  - [[Trim('"')]] لو المسار متنصّص.
  - [[-PathType Leaf]]: ملف مش فولدر. ده مهم لأن [[C:\Program]] ممكن يتطابق مع فولدر لو موجود.
  - [[Get-Command -CommandType Application]] لاسم برنامج من غير مسار.
- **[[return 'WARN', '...']]:** بيرجّع قيمتين، و [[$status, $why = ...]] بيوزّعهم على متغيّرين.
- **[[-XmlPath]]:** نفس الفحص على ملفات XML بدل الجهاز. كده تجرّب حالات «بايظة» من غير ما تعمل مهمة.
- السكربت بيرجّع objects، فتقدر تعمل عليها [[Group-Object]] أو [[Where-Object]] أو [[Export-Csv]].

**على الجهاز** (من غير أدمن). العدد بس هنا، والصفوف كانت هتتعرض لمهام ويندوز نفسها لو كان فيها [[WARN]]:

~~~powershell
$all = .\task-audit.ps1
"اتفحص: $(@($all).Count)"
$all | Group-Object Status | Sort-Object Name | ForEach-Object { '{0,-5} {1}' -f $_.Name, $_.Count }
$all | Where-Object { $_.Status -eq 'WARN' -and $_.Task -like '\Microsoft\Windows\*' } | Format-Table Status, Task, Execute -AutoSize
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و 5.1 (نفس الأعداد)
اتفحص: 101
INFO  14
OK    84
WARN  3
~~~

جدول الـ [[WARN]] طلع فاضي، لأن التلاتة مش من مهام ويندوز. والـ ١٦ اللي الفلتر القديم كان بيعلّمهم بقوا ١٤ [[INFO]] (سليمين) واتنين جوه الـ ٣ [[WARN]] (برنامجهم مش موجود فعلًا).

**ملفات التجربة:** ٣ نسخ من XML مهمة الـ defrag (قراية بس)، متعدّلين بإيدنا ومتحفوظين في المعمل:

~~~powershell
$base = [xml](schtasks /Query /TN '\Microsoft\Windows\Defrag\ScheduledDefrag' /XML | Out-String)
New-Item -ItemType Directory 'Program Files Lab' -Force | Out-Null
Set-Content 'Program Files Lab\app.exe' 'dummy'
$cases = [ordered]@{
    'spec.xml'      = @('C:\Program Files\Lab\app.exe', '--autostart')
    'truncated.xml' = @('C:\Program', 'Files\Lab\app.exe --autostart')
    'exists.xml'    = @("$PWD\Program Files Lab\app.exe", '--autostart')
}
foreach ($k in $cases.Keys) {
    $x = $base.Clone()
    $x.Task.Actions.Exec.Command = $cases[$k][0]
    $x.Task.Actions.Exec.Arguments = $cases[$k][1]
    $x.Save("$PWD\$k")
}
.\task-audit.ps1 -XmlPath (Resolve-Path *.xml) | Format-List
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (و 5.1 نفس الحالات)
Status    : INFO
Task      : exists.xml
Execute   : C:\Users\student\lab\Program Files Lab\app.exe
Arguments : --autostart
Why       : فيه مسافة ومن غير تنصيص، بس Command خانة لوحدها فده سليم

Status    : WARN
Task      : spec.xml
Execute   : C:\Program Files\Lab\app.exe
Arguments : --autostart
Why       : البرنامج مش موجود: المهمة هتفشل (مسار اتقسم غلط، أو برنامج اتشال)

Status    : WARN
Task      : truncated.xml
Execute   : C:\Program
Arguments : Files\Lab\app.exe --autostart
Why       : البرنامج مش موجود: المهمة هتفشل (مسار اتقسم غلط، أو برنامج اتشال)
~~~

- [[truncated.xml]] هو شكل [[/TR]] اللي اتقسم غلط: [[WARN]].
- [[spec.xml]] كمان [[WARN]]، بس لسبب تاني: [[C:\Program Files\Lab\app.exe]] مش موجود على الجهاز ده. على جهاز البرنامج متسطّب عليه هيطلع [[INFO]].
- [[exists.xml]] برنامج موجود ومساره فيه مسافة: [[INFO]] مش [[WARN]].` },
        { lvl: 'كبير', t: R`موديول [[SafeChange]]: أي تغيير بيرجع لوحده`, what: R`موديول فيه [[Invoke-SafeChange -Steps $steps -For 150]]: كل خطوة ليها [[do]] و [[undo]]، والخطوات بتتنفّذ بالترتيب وأول ما خطوة تفشل يرجّع اللي اتعمل بالعكس، وبعد المدة يرجّع الكل. فيه mutex بيمنع تشغيلين، ولوج UTF-8 فيه رقم العملية في كل سطر، وملف حالة بأوامر الرجوع بيتكتب قبل أي تغيير، و [[Invoke-SafeChange -Cleanup]] بيقرا الملف ده ويرجّع لو النافذة اتقفلت في النص، و [[-WhatIf]] بيطبع الخطة بس. من درس «تجربة أدمن بتغيّر الشبكة».`, done: R`في وضع المعمل (خطوات بتعمل وتمسح ملفات): التشغيل السليم بيرجّع كل حاجة، وفشل الخطوة ٢ بيرجّع الخطوة ١ بس وكود الخروج 1، وتشغيل تاني والأول شغّال بيرفض بكود 3، وقفل النافذة بـ [[Stop-Process]] على الأول وبعده [[-Cleanup]] بيرجّع كله، و [[Invoke-Pester]] على الموديول بيعدّي.`, ext: R`زوّد إنه يكتب الخطة ونتيجتها JSON عشان أداة تانية تقراها، وخطوات جاهزة للـ routes والـ DNS (بـ [[store=active]] دايمًا) مكتوبة من الوثائق وتتجرّب على جهاز تجارب أو VM بس.`, sol: R`**التصميم في سطور:**

- كل خطوة hashtable فيها [[name]] و [[do]] و [[undo]].
- الخطوات بتتنفّذ بالترتيب. أول ما واحدة تفشل، أو المدة تخلص، أو حد يدوس Ctrl+C، الـ [[finally]] بيرجّع اللي اتعمل بالعكس.
- **ملف الحالة** بيتكتب **قبل** كل [[do]]، وفيه أوامر الرجوع كنص. لو العملية اتقتلت ([[finally]] مش بيشتغل)، [[-Cleanup]] بيقراه ويرجّع.
- **mutex** بيمنع تشغيلين مع بعض.
- **لوج** UTF-8، ورقم العملية في كل سطر.
- الموديول بيرجّع object ([[Status]] و [[Applied]])، وسكربت صغير بيحوّله لكود خروج. الموديول نفسه ميقدرش يعمل [[exit]]، لأن ده بيقفل الشل اللي استورده.

~~~powershell SafeChange/SafeChange.psm1
# SafeChange: نفّذ خطوات ليها do و undo، ورجّعهم لوحدك بعد مدة أو لو حاجة فشلت
Set-StrictMode -Version Latest

function Write-SafeLog {
    param([string]$Path, [string]$Message)
    $line = '{0:HH:mm:ss} [{1}] {2}' -f (Get-Date), $PID, $Message
    # Write-Verbose مش output: لو طلع في الـ pipeline كان هيتلزق في نتيجة Invoke-SafeChange
    Write-Verbose $line
    Add-Content -LiteralPath $Path -Value $line -Encoding UTF8
}

function Save-SafeState {
    param([string]$Path, [object[]]$Steps)
    # أوامر الرجوع كنص: الـ scriptblock مبيتحفظش في JSON، النص بيتحفظ
    $data = @($Steps | ForEach-Object { [pscustomobject]@{ name = $_.name; undo = $_.undo.ToString() } })
    ConvertTo-Json -InputObject $data -Depth 3 | Set-Content -LiteralPath $Path -Encoding UTF8
}

function Undo-SafeSteps {
    param([object[]]$Steps, [string]$LogPath)
    for ($i = $Steps.Count - 1; $i -ge 0; $i--) {
        $s = $Steps[$i]
        Write-SafeLog $LogPath "undo: $($s.name)"
        try {
            $sb = if ($s.undo -is [scriptblock]) { $s.undo } else { [scriptblock]::Create($s.undo) }
            & $sb
        } catch { Write-SafeLog $LogPath "undo failed: $($_.Exception.Message)" }
    }
}

function Invoke-SafeChange {
    [CmdletBinding(SupportsShouldProcess, DefaultParameterSetName = 'Run')]
    param(
        [Parameter(ParameterSetName = 'Run', Mandatory)][hashtable[]]$Steps,
        [Parameter(ParameterSetName = 'Run')][int]$For = 150,
        [Parameter(ParameterSetName = 'Cleanup', Mandatory)][switch]$Cleanup,
        [string]$StateFile = (Join-Path $PWD 'safechange.state.json'),
        [string]$LogPath = (Join-Path $PWD 'safechange.log'),
        [string]$MutexName = 'Local\safechange-lab'
    )
    # المسارات كاملة من الأول: لو حد عمل cd جوه خطوة، الملفات متتوهش
    $StateFile = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($StateFile)
    $LogPath = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($LogPath)

    if ($Cleanup) {
        if (-not (Test-Path -LiteralPath $StateFile)) {
            Write-SafeLog $LogPath 'cleanup: no state file, nothing to revert'
            return [pscustomobject]@{ Status = 'Clean'; Reverted = 0 }
        }
        # 5.1: ConvertFrom-Json بيطلّع الـ array كـ object واحد، و ForEach-Object بيفكّه عناصر في النسختين
        $saved = @(Get-Content -LiteralPath $StateFile -Raw -Encoding UTF8 | ConvertFrom-Json | ForEach-Object { $_ })
        Write-SafeLog $LogPath "cleanup: state file has $($saved.Count) step(s) from a run that did not finish"
        Undo-SafeSteps -Steps $saved -LogPath $LogPath
        Remove-Item -LiteralPath $StateFile
        Write-SafeLog $LogPath 'cleanup: done'
        return [pscustomobject]@{ Status = 'CleanedUp'; Reverted = $saved.Count }
    }

    if ($WhatIfPreference) {
        foreach ($s in $Steps) { $null = $PSCmdlet.ShouldProcess($s.name, 'do') }
        $null = $PSCmdlet.ShouldProcess("$($Steps.Count) step(s)", "revert after $For s")
        return [pscustomobject]@{ Status = 'WhatIf'; Applied = 0 }
    }

    $mutex = New-Object System.Threading.Mutex($false, $MutexName)
    $got = $false
    try { $got = $mutex.WaitOne(0) }
    catch [System.Threading.AbandonedMutexException] {
        # اللي كان ماسكه مات من غير ما يسيبه: إحنا بقينا الماسكين
        $got = $true
        Write-SafeLog $LogPath 'previous run died while holding the mutex: run -Cleanup if it left changes'
    }
    if (-not $got) {
        Write-SafeLog $LogPath 'another run is active: refusing to start a second one'
        $mutex.Dispose()
        return [pscustomobject]@{ Status = 'Busy'; Applied = 0 }
    }

    # ::new() مش New-Object: @($x) على List معمولة بـ New-Object بيرمي "Argument types do not match"
    $done = [System.Collections.Generic.List[object]]::new()
    $status = 'Reverted'
    try {
        Write-SafeLog $LogPath "start: $($Steps.Count) step(s), revert after $For s"
        foreach ($s in $Steps) {
            # ملف الحالة قبل التغيير: لو العملية اتقتلت جوه do، الـ undo بتاعها محفوظ
            Save-SafeState -Path $StateFile -Steps (@($done) + $s)
            Write-SafeLog $LogPath "do: $($s.name)"
            & $s.do
            $done.Add($s)
        }
        Write-SafeLog $LogPath "applied $($done.Count) step(s); reverting in $For s (Ctrl+C reverts now)"
        Start-Sleep -Seconds $For
    } catch {
        $status = 'Failed'
        Write-SafeLog $LogPath "FAILED: $($_.Exception.Message)"
    } finally {
        Undo-SafeSteps -Steps @($done) -LogPath $LogPath
        Remove-Item -LiteralPath $StateFile -ErrorAction SilentlyContinue
        Write-SafeLog $LogPath 'reverted'
        $mutex.ReleaseMutex(); $mutex.Dispose()
    }
    [pscustomobject]@{ Status = $status; Applied = $done.Count }
}

Export-ModuleMember -Function Invoke-SafeChange
~~~

~~~powershell SafeChange/SafeChange.psd1
@{
    RootModule        = 'SafeChange.psm1'
    ModuleVersion     = '0.1.0'
    GUID              = '5d2f6c1e-8a4b-4f0e-9c3a-1b7e2d4a6f10'
    Author            = 'student'
    Description       = 'Run steps with do/undo and revert them automatically.'
    PowerShellVersion = '5.1'
    FunctionsToExport = @('Invoke-SafeChange')
}
~~~

~~~powershell run-safe.ps1
# غلاف بيحوّل نتيجة Invoke-SafeChange لكود خروج: 0 تمام، 1 خطوة فشلت، 3 فيه تشغيل تاني
param([int]$For = 5, [int]$FailStep = 0, [switch]$Cleanup)
Import-Module (Join-Path $PSScriptRoot 'SafeChange') -Force
$labDir = (Get-Location).Path
if ($Cleanup) { $r = Invoke-SafeChange -Cleanup -Verbose; "result: $($r.Status), reverted $($r.Reverted)"; exit 0 }
# خطوات المعمل: كل خطوة بتعمل ملف علامة وبتمسحه. المسار جوه نص الـ undo عشان يتحفظ في ملف الحالة
$steps = foreach ($n in 1..3) {
    $mark = Join-Path $labDir "step$n.on"
    $fail = ($n -eq $FailStep)
    @{
        name = "step $n"
        do   = [scriptblock]::Create("if ($__bt$$fail) { throw 'step $n failed on purpose' }; New-Item -ItemType File -Path '$mark' -Force | Out-Null")
        undo = [scriptblock]::Create("Remove-Item -LiteralPath '$mark' -ErrorAction SilentlyContinue")
    }
}
$r = Invoke-SafeChange -Steps $steps -For $For
"result: $($r.Status), applied $($r.Applied)"
switch ($r.Status) { 'Busy' { exit 3 } 'Failed' { exit 1 } default { exit 0 } }
~~~

**قرارات في الكود:**

- **[[undo]] بيتحفظ كنص** ([[$_.undo.ToString()]])، لأن الـ scriptblock مبيتحفظش في JSON. عشان كده في [[run-safe.ps1]] الخطوات معمولة بـ [[[scriptblock]::Create("...'$mark'...")]]: المسار بيتكتب **جوه** النص. لو كتبت [[{ Remove-Item $mark }]]، النص المحفوظ هيبقى [[$mark]]، ومحدش هيعرف قيمته وقت [[-Cleanup]].
- **ملف الحالة فيه الخطوة اللي لسه هتتعمل** ([[@($done) + $s]]). لو العملية اتقتلت **جوه** [[do]]، الـ undo بتاعها محفوظ. عشان كده الـ undo لازم يستحمل إن الحاجة متعملتش أصلًا ([[-ErrorAction SilentlyContinue]]).
- **[[GetUnresolvedProviderPathFromPSPath]]:** المسارات بتتحسب مرة واحدة في الأول، فلو خطوة عملت [[cd]]، الملفات متتوهش.
- **[[AbandonedMutexException]]:** بيحصل لو اللي ماسك الـ mutex مات وفيه عملية تانية لسه فاتحاه. ساعتها إحنا بقينا الماسكين، بس اللي مات ممكن يكون ساب تغييرات، فاللوج بيقول [[-Cleanup]].
- **[[$WhatIfPreference]] و [[ShouldProcess]]:** [[SupportsShouldProcess]] بيدّي [[-WhatIf]] ببلاش، و [[ShouldProcess]] بيطبع [[What if: ...]] لكل خطوة من غير ما ينفّذ.
- **[[Write-Verbose]] للوج مش output:** أول نسخة كانت بتطلّع السطر عادي، فكان بيتلزق في نتيجة الفانكشن ([[$r]] بقى array من سطور ومعاهم الـ object).

**فخين اتكشفوا وأنا بجرّب:**

1. **[[@($x)]] على List معمولة بـ [[New-Object]]:**

~~~powershell
$a = New-Object System.Collections.Generic.List[object]
try { @($a).Count } catch { "New-Object: $($_.Exception.Message)" }
$b = [System.Collections.Generic.List[object]]::new()
try { @($b).Count } catch { "::new(): $($_.Exception.Message)" }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و 5.1 (نفس الناتج)
New-Object: Argument types do not match
0
~~~

   أول تشغيل للموديول وقع في كل مرة بـ [[FAILED: Argument types do not match]] قبل أول خطوة. الحل [[::new()]].

2. **[[ConvertFrom-Json]] في 5.1 بيطلّع الـ array كـ object واحد.** [[@(... | ConvertFrom-Json)]] بقى array فيه عنصر واحد (الـ array كله)، و [[-Cleanup]] قال [[state file has 1 step(s)]] وحاول يرجّع [[step 1 step 2 step 3]] كخطوة واحدة. التست الخامس مسكها في 5.1 ([[Expected 2, but got 1.]]). الحل [[| ForEach-Object { $_ }]] قبل الـ [[@()]]: بيفكّ الـ array لعناصر في النسختين.

**التجربة:**

~~~powershell demo-safe.ps1
$sh = if ($PSVersionTable.PSVersion.Major -ge 7) { 'pwsh' } else { 'powershell' }
'===== ١. تشغيل سليم (-For 2)'
& $sh -NoProfile -File .\run-safe.ps1 -For 2; "exit=$LASTEXITCODE  علامات فاضلة: $(@(Get-ChildItem *.on).Count)"
'===== ٢. الخطوة ٢ بتفشل'
& $sh -NoProfile -File .\run-safe.ps1 -For 2 -FailStep 2; "exit=$LASTEXITCODE  علامات فاضلة: $(@(Get-ChildItem *.on).Count)"
'===== ٣. -WhatIf'
Import-Module .\SafeChange -Force
$steps = @(@{ name = 'step 1'; do = { 'x' }; undo = { 'y' } }, @{ name = 'step 2'; do = { 'x' }; undo = { 'y' } })
Invoke-SafeChange -Steps $steps -For 150 -WhatIf | Format-List | Out-String
Remove-Module SafeChange
'===== ٤. تشغيل تاني والأول شغّال، وبعدين الأول اتقتل'
Remove-Item safechange.log -ErrorAction SilentlyContinue
$first = Start-Process $sh -ArgumentList '-NoProfile', '-File', "$PWD\run-safe.ps1", '-For', '60' -PassThru -WindowStyle Hidden
$deadline = (Get-Date).AddSeconds(20)
while ((Get-Date) -lt $deadline -and -not ((Test-Path safechange.log) -and (Select-String -Path safechange.log -Pattern 'applied' -Quiet))) { Start-Sleep -Milliseconds 300 }
& $sh -NoProfile -File .\run-safe.ps1 -For 1; "التاني: exit=$LASTEXITCODE"
Stop-Process -Id $first.Id; $first.WaitForExit()
"الأول اتقتل. علامات فاضلة: $(@(Get-ChildItem *.on).Count)  ملف الحالة موجود: $(Test-Path safechange.state.json)"
& $sh -NoProfile -File .\run-safe.ps1 -Cleanup
"بعد -Cleanup: علامات فاضلة: $(@(Get-ChildItem *.on).Count)  ملف الحالة موجود: $(Test-Path safechange.state.json)"
& $sh -NoProfile -File .\run-safe.ps1 -For 1 | Select-Object -Last 1; "تشغيل جديد بعد كده: exit=$LASTEXITCODE"
'===== اللوج (آخر ١٢ سطر، رقم العملية في كل سطر)'
Get-Content safechange.log -Encoding UTF8 | Select-Object -Last 12
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
===== ١. تشغيل سليم (-For 2)
result: Reverted, applied 3
exit=0  علامات فاضلة: 0
===== ٢. الخطوة ٢ بتفشل
result: Failed, applied 1
exit=1  علامات فاضلة: 0
===== ٣. -WhatIf
What if: Performing the operation "do" on target "step 1".
What if: Performing the operation "do" on target "step 2".
What if: Performing the operation "revert after 150 s" on target "2 step(s)".

Status  : WhatIf
Applied : 0

===== ٤. تشغيل تاني والأول شغّال، وبعدين الأول اتقتل
result: Busy, applied 0
التاني: exit=3
الأول اتقتل. علامات فاضلة: 3  ملف الحالة موجود: True
VERBOSE: 01:13:23 [40024] cleanup: state file has 3 step(s) from a run that did not finish
VERBOSE: 01:13:23 [40024] undo: step 3
VERBOSE: 01:13:23 [40024] undo: step 2
VERBOSE: 01:13:23 [40024] undo: step 1
VERBOSE: 01:13:23 [40024] cleanup: done
result: CleanedUp, reverted 3
بعد -Cleanup: علامات فاضلة: 0  ملف الحالة موجود: False
result: Reverted, applied 3
تشغيل جديد بعد كده: exit=0
===== اللوج (آخر ١٢ سطر، رقم العملية في كل سطر)
01:13:23 [40024] undo: step 2
01:13:23 [40024] undo: step 1
01:13:23 [40024] cleanup: done
01:13:23 [42596] start: 3 step(s), revert after 1 s
01:13:23 [42596] do: step 1
01:13:23 [42596] do: step 2
01:13:23 [42596] do: step 3
01:13:23 [42596] applied 3 step(s); reverting in 1 s (Ctrl+C reverts now)
01:13:24 [42596] undo: step 3
01:13:24 [42596] undo: step 2
01:13:24 [42596] undo: step 1
01:13:24 [42596] reverted
~~~

في 5.1 كل الأجزاء طلعت نفس النتيجة ونفس أكواد الخروج.

**قراية الجزء ٤:**

- **التشغيل التاني** رفض بكود 3، والأول لسه شغّال وماسك الـ mutex.
- **[[Stop-Process]] على الأول:** الـ [[finally]] مااشتغلش، فالعلامات التلاتة فضلت، وملف الحالة فضل. وده نفس اللي بيحصل لو النافذة اتقفلت بالـ X في النص.
- **[[-Cleanup]]** قرا ملف الحالة، ورجّع التلاتة بالعكس، ومسح الملف.
- **التشغيل الجديد** مسك الـ mutex عادي (كود 0). لما العملية ماتت، ويندوز قفل الـ handle بتاعها، ومكانش فيه حد تاني فاتح الـ mutex، فاختفى. فالـ mutex بيحمي من تشغيلين **مع بعض** بس. اللي بيحمي من اللي اتساب ورا هو ملف الحالة.

**الاختبارات** (Pester 6.3.0، الصيغة نفسها بتاعة Pester 5 اللي في الكورس: [[Should -Be]]). ويندوز جاي معاه Pester 3.4.0 بس، فـ Pester الجديد اتنزّل في فولدر جنب المشروع، من غير [[Install-Module]] ومن غير ما يتسطّب على الجهاز:

~~~powershell
Save-Module Pester -Path .\modules -Repository PSGallery
Import-Module .\modules\Pester -Force
Invoke-Pester -Path .\SafeChange.Tests.ps1 -Output Detailed
~~~

~~~powershell SafeChange.Tests.ps1
BeforeAll {
    Import-Module (Join-Path $PSScriptRoot 'SafeChange') -Force
    function New-LabSteps([string]$Dir, [int]$FailStep = 0) {
        foreach ($n in 1..3) {
            $mark = Join-Path $Dir "step$n.on"
            $fail = ($n -eq $FailStep)
            @{
                name = "step $n"
                do   = [scriptblock]::Create("if ($__bt$$fail) { throw 'boom' }; New-Item -ItemType File -Path '$mark' -Force | Out-Null")
                undo = [scriptblock]::Create("Remove-Item -LiteralPath '$mark' -ErrorAction SilentlyContinue")
            }
        }
    }
}

Describe 'Invoke-SafeChange' {
    BeforeEach {
        $dir = Join-Path $TestDrive ([guid]::NewGuid())
        New-Item -ItemType Directory $dir | Out-Null
        $common = @{ StateFile = "$dir\state.json"; LogPath = "$dir\log.txt"; MutexName = "Local\sc-test-$([guid]::NewGuid())" }
    }

    It 'applies every step, then reverts every step' {
        $r = Invoke-SafeChange -Steps (New-LabSteps $dir) -For 0 @common
        $r.Status | Should -Be 'Reverted'
        $r.Applied | Should -Be 3
        Get-ChildItem $dir -Filter *.on | Should -BeNullOrEmpty
        Test-Path "$dir\state.json" | Should -BeFalse
    }

    It 'when step 2 fails, reverts step 1 only' {
        $r = Invoke-SafeChange -Steps (New-LabSteps $dir -FailStep 2) -For 0 @common
        $r.Status | Should -Be 'Failed'
        $r.Applied | Should -Be 1
        $log = Get-Content "$dir\log.txt"
        $log -match 'undo: step 1' | Should -Not -BeNullOrEmpty
        $log -match 'undo: step 2' | Should -BeNullOrEmpty
    }

    It '-WhatIf changes nothing' {
        $r = Invoke-SafeChange -Steps (New-LabSteps $dir) -For 0 -WhatIf @common
        $r.Status | Should -Be 'WhatIf'
        Get-ChildItem $dir -Filter *.on | Should -BeNullOrEmpty
    }

    It 'refuses a second run while the mutex is held' {
        $m = New-Object System.Threading.Mutex($true, $common.MutexName)
        try {
            # الـ mutex بيتمسك تاني عادي من نفس الـ thread، فالمحاولة التانية من عملية تانية (Start-Job)
            $job = Start-Job -ScriptBlock {
                param($mod, $steps, $common)
                Import-Module $mod -Force
                (Invoke-SafeChange -Steps $steps -For 0 @common).Status
            } -ArgumentList (Join-Path $PSScriptRoot 'SafeChange'), (New-LabSteps $dir), $common
            Receive-Job $job -Wait -AutoRemoveJob | Should -Be 'Busy'
        } finally { $m.ReleaseMutex(); $m.Dispose() }
    }

    It '-Cleanup reverts what a killed run left behind' {
        New-Item -ItemType File "$dir\step1.on", "$dir\step2.on" | Out-Null
        $left = @(
            [pscustomobject]@{ name = 'step 1'; undo = "Remove-Item -LiteralPath '$dir\step1.on'" }
            [pscustomobject]@{ name = 'step 2'; undo = "Remove-Item -LiteralPath '$dir\step2.on'" }
        )
        ConvertTo-Json -InputObject $left | Set-Content "$dir\state.json"
        $r = Invoke-SafeChange -Cleanup @common
        $r.Status | Should -Be 'CleanedUp'
        $r.Reverted | Should -Be 2
        Get-ChildItem $dir -Filter *.on | Should -BeNullOrEmpty
        Test-Path "$dir\state.json" | Should -BeFalse
    }
}
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (و 5.1: 5 من 5 بعد إصلاح ConvertFrom-Json)
Pester v6.3.0

Running tests from 1 files.

Running tests from 'C:\Users\student\lab\SafeChange.Tests.ps1'
Describing Invoke-SafeChange
  [+] applies every step, then reverts every step 372ms
  [+] when step 2 fails, reverts step 1 only 104ms
What if: Performing the operation "do" on target "step 1".
What if: Performing the operation "do" on target "step 2".
What if: Performing the operation "do" on target "step 3".
What if: Performing the operation "revert after 0 s" on target "3 step(s)".
  [+] -WhatIf changes nothing 14ms
  [+] refuses a second run while the mutex is held 463ms
  [+] -Cleanup reverts what a killed run left behind 112ms
Tests completed in 1.81s
Tests Passed: 5, Failed: 0, Skipped: 0, Inconclusive: 0, NotRun: 0
~~~

- كل تست بفولدر جديد تحت [[$TestDrive]] (Pester بيمسحه بعدها)، و mutex باسم جديد، فالتستات متأثرش في بعض.
- تست الـ mutex بيمسكه في التست نفسه، ويجرّب من **عملية تانية** ([[Start-Job]]). الـ mutex بيتمسك تاني عادي من نفس الـ thread، فلو جرّبت من نفس العملية كان هيعدّي غلط.
- تست [[-Cleanup]] بيبني ملف الحالة بإيده، زي اللي بتسيبه عملية اتقتلت.` },
        { lvl: 'كبير', t: R`[[win-doctor.ps1]]: تقرير تشخيص لجهاز ويندوز`, what: R`سكربت قراية بس بيطلّع تقرير HTML و JSON: النسخ (PowerShell و Git Bash و node)، وأدمن ولا لأ، وحالة Smart App Control من الـ registry، ومسارات سطح المكتب والمستندات الحقيقية، وأكتر ٥ عمليات فاتحة UDP sockets، ومهام Task Scheduler اللي برنامجها مش موجود (شكل [[/TR]] اللي اتقسم غلط)، وآخر ٥ أحداث Code Integrity برقمها. وكل قسم بيقول [[OK]] أو [[WARN]] وجملة «تعمل إيه». من كل دروس الوحدة.`, done: R`بيشتغل في أقل من ٢٠ ثانية من غير أدمن، ومبيغيّرش حاجة (تتأكد بإن [[Get-ChildItem -Recurse]] على فولدر المشروع بس فيه ملفات جديدة)، والـ HTML بيفتح في المتصفح، و JSON بيتقري بـ [[ConvertFrom-Json]]، ولو قسم فشل (مثلًا مفيش صلاحية لـ log) بيكتب السبب ويكمّل.`, ext: R`خليه يقارن تقريرين (النهارده وامبارح) ويطبع اللي اتغيّر بس، وابعته لزميل يشغّله على جهازه ويرجّعلك الـ JSON بدل ما تسأله ٢٠ سؤال.`, sol: R`**تعديل على المواصفات:** قسم المهام بقى «المهام اللي **برنامجها مش موجود**»، مش «المسار فيه مسافة ومش متنصّص». ده نفس اللي اتعدّل في [[task-audit.ps1]]، لأن الفلتر القديم بيعلّم مهام سليمة.

~~~powershell win-doctor.ps1
# تقرير تشخيص لجهاز ويندوز: قراية بس. بيكتب report.json و report.html في -OutDir
[CmdletBinding()]
param(
    [string]$OutDir = (Join-Path $PWD 'win-doctor-report'),
    [string]$CodeIntegrityLog = 'Microsoft-Windows-CodeIntegrity/Operational'
)
$OutDir = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($OutDir)
New-Item -ItemType Directory -Path $OutDir -Force | Out-Null
$sections = [System.Collections.Generic.List[object]]::new()

# كل قسم في try/catch لوحده: لو واحد فشل، بيتكتب السبب والباقي يكمّل
function Add-Section([string]$Name, [scriptblock]$Body) {
    $t = [Diagnostics.Stopwatch]::StartNew()
    try {
        $r = & $Body
        $sections.Add([pscustomobject]@{ Name = $Name; Status = $r.Status; Summary = $r.Summary; Action = $r.Action; Data = $r.Data; Ms = $t.ElapsedMilliseconds })
    } catch {
        $sections.Add([pscustomobject]@{ Name = $Name; Status = 'ERROR'; Summary = "القسم فشل: $($_.Exception.Message)"; Action = 'شوف السبب، والباقي اتعمل عادي'; Data = $null; Ms = $t.ElapsedMilliseconds })
    }
}
function Get-Version([string]$Exe, [string]$Arg) {
    $c = Get-Command $Exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if (-not $c) { return 'مش موجود' }
    ((& $c.Source $Arg 2>&1) | Select-Object -First 1) -as [string]
}

Add-Section 'versions' {
    $d = [ordered]@{ PowerShell = "$($PSVersionTable.PSVersion) ($($PSVersionTable.PSEdition))"; Git = Get-Version git '--version'; Node = Get-Version node '--version' }
    $missing = @($d.Keys | Where-Object { $d[$_] -eq 'مش موجود' })
    @{ Status = $(if ($missing) { 'WARN' } else { 'OK' }); Summary = ($d.Values -join ' | ')
       Action = $(if ($missing) { "سطّب: $($missing -join ', ')" } else { '' }); Data = $d }
}
Add-Section 'admin' {
    $admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
    @{ Status = 'OK'; Summary = "أدمن: $admin"; Action = $(if ($admin) { 'التقرير مش محتاج أدمن: شغّله من نافذة عادية' } else { '' }); Data = $admin }
}
Add-Section 'smart-app-control' {
    $v = (Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\CI\Policy' -ErrorAction Stop).VerifiedAndReputablePolicyState
    $name = switch ($v) { 0 { 'Off' } 1 { 'On' } 2 { 'Evaluation' } default { "unknown ($v)" } }
    @{ Status = $(if ($v -eq 1) { 'WARN' } else { 'OK' }); Summary = "SAC: $v ($name)"
       Action = $(if ($v -eq 1) { 'ملفات بتبنيها ومش موقّعة ممكن تتحجب: ابني واختبر في WSL أو Docker أو CI' } else { '' }); Data = $v }
}
Add-Section 'folders' {
    $d = [ordered]@{ Desktop = [Environment]::GetFolderPath('Desktop'); Documents = [Environment]::GetFolderPath('MyDocuments') }
    $bad = @($d.Keys | Where-Object { -not (Test-Path -LiteralPath $d[$_]) })
    $one = $d.Desktop -match '\\OneDrive'
    @{ Status = $(if ($bad) { 'WARN' } else { 'OK' }); Summary = "Desktop في OneDrive: $one"
       Action = $(if ($one) { 'متحطّش ملفات فيها أسرار على سطح المكتب: بتترفع' } else { '' }); Data = $d }
}
Add-Section 'udp-top5' {
    $g = Get-NetUDPEndpoint -ErrorAction Stop | Group-Object OwningProcess | Sort-Object Count -Descending | Select-Object -First 5
    $rows = foreach ($x in $g) {
        $p = Get-Process -Id ([int]$x.Name) -ErrorAction SilentlyContinue
        [pscustomobject]@{ Id = [int]$x.Name; Name = $(if ($p) { $p.ProcessName } else { '?' }); Udp = $x.Count }
    }
    $max = ($rows | Measure-Object Udp -Maximum).Maximum
    @{ Status = $(if ($max -gt 200) { 'WARN' } else { 'OK' }); Summary = "أكتر عملية فاتحة $max UDP socket"
       Action = $(if ($max -gt 200) { 'عملية فاتحة sockets كتير: قيسها بـ snapshot.ps1' } else { '' }); Data = @($rows) }
}
Add-Section 'scheduled-tasks' {
    $missing = foreach ($t in Get-ScheduledTask -ErrorAction Stop) {
        foreach ($a in $t.Actions) {
            if ($a.CimClass.CimClassName -ne 'MSFT_TaskExecAction' -or -not $a.Execute) { continue }
            $path = [Environment]::ExpandEnvironmentVariables($a.Execute.Trim('"'))
            $ok = (Test-Path -LiteralPath $path -PathType Leaf) -or [bool](Get-Command $path -CommandType Application -ErrorAction SilentlyContinue)
            if (-not $ok) { [pscustomobject]@{ Task = $t.TaskPath + $t.TaskName; Execute = $a.Execute } }
        }
    }
    $n = @($missing).Count
    @{ Status = $(if ($n) { 'WARN' } else { 'OK' }); Summary = "مهام برنامجها مش موجود: $n"
       Action = $(if ($n) { 'افحصها بـ task-audit.ps1: مسار اتقسم غلط أو برنامج اتشال' } else { '' }); Data = @($missing) }
}
Add-Section 'code-integrity' {
    $ev = Get-WinEvent -LogName $CodeIntegrityLog -MaxEvents 5 -ErrorAction Stop
    $rows = @($ev | ForEach-Object { [pscustomobject]@{ Time = $_.TimeCreated.ToString('s'); Id = $_.Id } })
    $blocks = @($rows | Where-Object { $_.Id -in 3077 }).Count
    @{ Status = $(if ($blocks) { 'WARN' } else { 'OK' }); Summary = "آخر 5 أحداث: $(($rows.Id) -join ', ')"
       Action = $(if ($blocks) { 'فيه حجب فعلي (3077): شوف رسالة الحدث' } else { '' }); Data = $rows }
}

$report = [pscustomobject]@{ Generated = (Get-Date).ToString('s'); Computer = 'LAB-PC'; Sections = $sections }
$json = Join-Path $OutDir 'report.json'
$html = Join-Path $OutDir 'report.html'
$utf8 = New-Object System.Text.UTF8Encoding($false)
[IO.File]::WriteAllText($json, ($report | ConvertTo-Json -Depth 5), $utf8)
$body = $sections | Select-Object Name, Status, Summary, Action, Ms | ConvertTo-Html -Fragment
$page = ConvertTo-Html -Title 'win-doctor' -Head '<meta charset="utf-8"><style>td{padding:4px 8px}</style>' -Body "<h1>win-doctor</h1>$body" | Out-String
[IO.File]::WriteAllText($html, $page, $utf8)
$sections | ForEach-Object { '{0,-5} {1,-18} {2}' -f $_.Status, $_.Name, $(if ($_.Status -eq 'ERROR') { $_.Summary } else { '' }) }
"التقرير: $json"
~~~

**التصميم:**

- **[[Add-Section]]:** كل قسم scriptblock بيرجّع [[Status]] و [[Summary]] و [[Action]] و [[Data]]، وبيتشغّل جوه [[try/catch]] لوحده. لو قسم فشل، بيتسجّل [[ERROR]] بالسبب والباقي يكمّل. و [[Ms]] بيقول كل قسم أخد قد إيه، عشان لو التقرير بطيء تعرف مين السبب.
- **[[-ErrorAction Stop]]** جوه الأقسام: من غيره [[Get-WinEvent]] على لوج مش موجود بيطلّع خطأ non-terminating، والـ [[catch]] مش هيشوفه.
- **[[Summary]] من غير أسامي:** الأسامي (العمليات والمهام) في [[Data]] جوه الـ JSON بس، والشاشة والـ HTML فيهم الأعداد. كده التقرير تقدر تبعته لحد من غير ما تكشف إيه متسطّب.
- **[[Computer = 'LAB-PC']]:** اسم ثابت بدل [[$env:COMPUTERNAME]]. لو هتبعت التقرير لزميل وعايزين تفرّقوا بين الأجهزة، حط اسم انت اللي تختاره.
- **[[UTF8Encoding($false)]] و [[WriteAllText]]:** نفس الملف بالظبط في 5.1 و 7، و [[<meta charset="utf-8">]] عشان المتصفح يعرض العربي صح.
- **[[Get-Version]]:** [[Get-Command -CommandType Application]] الأول، فلو [[node]] مش موجود يكتب [[مش موجود]] بدل خطأ أحمر.

**التشغيل** (نافذة عادية). القسم بيطبع سطر الحالة بس، والتفاصيل في التقرير:

~~~powershell
$before = @(Get-ChildItem -Recurse -File).Count
$t = Measure-Command { $out = .\win-doctor.ps1 }
$out
'الوقت: {0:N1} ثانية' -f $t.TotalSeconds
"ملفات جديدة في فولدر المشروع: $(@(Get-ChildItem -Recurse -File).Count - $before) ($((Get-ChildItem -Recurse -File win-doctor-report | ForEach-Object Name) -join ', '))"
$r = Get-Content .\win-doctor-report\report.json -Raw -Encoding UTF8 | ConvertFrom-Json
"JSON: مفاتيح = $(($r.PSObject.Properties.Name) -join ', ')   أقسام = $(@($r.Sections).Count)   مفاتيح القسم = $(($r.Sections[0].PSObject.Properties.Name) -join ', ')"
"HTML أوله: $((Get-Content .\win-doctor-report\report.html -TotalCount 1))"
.\win-doctor.ps1 -OutDir .\r2 -CodeIntegrityLog 'Lab-Missing/Operational'
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (و 5.1 نفس السطور، والوقت 2.1 ثانية)
OK    versions           
OK    admin              
OK    smart-app-control  
OK    folders            
OK    udp-top5           
WARN  scheduled-tasks    
OK    code-integrity     
التقرير: C:\Users\student\lab\win-doctor-report\report.json
الوقت: 2.5 ثانية
ملفات جديدة في فولدر المشروع: 2 (report.html, report.json)
JSON: مفاتيح = Generated, Computer, Sections   أقسام = 7   مفاتيح القسم = Name, Status, Summary, Action, Data, Ms
HTML أوله: <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"  "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
OK    versions           
OK    admin              
OK    smart-app-control  
OK    folders            
OK    udp-top5           
WARN  scheduled-tasks    
ERROR code-integrity     القسم فشل: There is not an event log on the localhost computer that matches "Lab-Missing/Operational".
التقرير: C:\Users\student\lab\r2\report.json
~~~

**الشروط:**

- **أقل من ٢٠ ثانية:** 2.5 ثانية في 7، و 2.1 في 5.1، ومن غير أدمن.
- **مبيغيّرش حاجة:** الملفات الجديدة في فولدر المشروع هي التقرير بس (٢). وكل الأوامر جوه قراية: [[Get-ItemProperty]]، و [[Get-NetUDPEndpoint]]، و [[Get-ScheduledTask]]، و [[Get-WinEvent]].
- **JSON بيتقري** بـ [[ConvertFrom-Json]]، و ٧ أقسام بنفس المفاتيح.
- **قسم فشل وكمّل:** لوج مش موجود ([[Lab-Missing/Operational]]) طلّع [[ERROR]] بالسبب، والستة التانيين اتعملوا عادي.
- الـ [[WARN]] في المهام: نفس الـ ٣ اللي طلعوا في [[task-audit.ps1]]، وتفاصيلهم في [[Data]].
- ملف الـ HTML اتعمل وأوله صح. فتحه في المتصفح خطوة عندك ([[Start-Process .\win-doctor-report\report.html]])، ومتعملتش هنا.` },
        { lvl: 'فكرة', t: R`اختبار واجهة لبرنامجك انت`, what: R`لو عندك برنامج ويندوز (WinForms أو WPF أو أي حاجة): اكتب اختبار بـ UI Automation بيفتحه، ويدوس على الزراير المهمة، ويقرا النص اللي ظهر، ويقفله بـ [[CloseMainWindow()]]، ويكتب النتيجة. انت اللي بتختار السيناريوهات.`, done: R`عندك ٣ سيناريوهات على الأقل بتتشغّل بأمر واحد، وكل واحد بيطبع [[PASS]] أو [[FAIL]] مع السبب، والبرنامج بيتقفل في الآخر حتى لو سيناريو فشل (try و finally).`, ext: R`شغّله في GitHub Actions على [[windows-latest]] بعد كل build، وصوّر الشاشة لما سيناريو يفشل وارفعها كـ artifact.`, sol: R`**ده مشروع «فكرة»:** على برنامجك انت. اللي تحت نموذج كامل اتجرّب على فورم المعمل بتاع درس «UI Automation»، وفيه ٤ سيناريوهات (واحد منهم بيفشل بقصد) عشان تشوف شكل الـ [[FAIL]] وإن البرنامج بيتقفل برضه.

~~~powershell ui-test.ps1
# اختبار واجهة: بيفتح البرنامج، ويشغّل السيناريوهات، ويقفله في الآخر حتى لو سيناريو فشل
param([string]$App = (Join-Path $PWD 'form.ps1'))
. (Join-Path $PSScriptRoot 'uia.ps1')
$results = [System.Collections.Generic.List[object]]::new()   # مش New-Object: @() عليها بيرمي Argument types do not match
function Get-Value($win) {
    $edit = $win.FindFirst('Descendants', (New-Object System.Windows.Automation.PropertyCondition($A::ControlTypeProperty, [System.Windows.Automation.ControlType]::Edit)))
    $edit.GetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern).Current.Value
}
function Get-Element($win, [string]$Name) {
    $el = Find-ByName $win $Name
    if (-not $el) { throw "مفيش عنصر اسمه '$Name'" }
    $el
}
$scenarios = [ordered]@{
    'الحالة في الأول idle' = { param($w) $v = Get-Value $w; if ($v -ne 'idle') { throw "اتقرا '$v'" } }
    'Connect بيكتب connected' = { param($w)
        (Get-Element $w 'Connect').GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern).Invoke()
        Start-Sleep -Milliseconds 200
        $v = Get-Value $w; if ($v -ne 'connected') { throw "اتقرا '$v'" } }
    'Share on LAN بيتقلب On' = { param($w)
        $t = (Get-Element $w 'Share on LAN').GetCurrentPattern([System.Windows.Automation.TogglePattern]::Pattern)
        $t.Toggle(); if ("$($t.Current.ToggleState)" -ne 'On') { throw "الحالة $($t.Current.ToggleState)" } }
    'زرار Settings موجود' = { param($w) $null = Get-Element $w 'Settings' }
}
$p = Start-Process pwsh -ArgumentList '-NoProfile', '-File', $App -PassThru
try {
    $win = Wait-Window $p.Id
    foreach ($name in $scenarios.Keys) {
        try { & $scenarios[$name] $win; $results.Add([pscustomobject]@{ Result = 'PASS'; Scenario = $name; Why = '' }) }
        catch { $results.Add([pscustomobject]@{ Result = 'FAIL'; Scenario = $name; Why = $_.Exception.Message }) }
    }
} finally {
    # بلطف الأول (زي X)، ولو مقفلش في ٣ ثواني يتقفل بالعافية
    if (-not $p.HasExited) { $null = $p.CloseMainWindow(); if (-not $p.WaitForExit(3000)) { Stop-Process -Id $p.Id } }
}
$results | Format-Table -AutoSize | Out-String -Width 120
"البرنامج اتقفل: $($p.HasExited)"
$failed = @($results | Where-Object Result -eq 'FAIL').Count
"PASS $($results.Count - $failed) / FAIL $failed"
exit [int]($failed -gt 0)
~~~

[[uia.ps1]] هو نفس الملف اللي في حل أول تمرين في درس «UI Automation» ([[Wait-Window]] و [[Find-ByName]]).

**التصميم:**

- **السيناريوهات جدول** ([[[ordered]@{ اسم = scriptblock }]]): كل واحد بياخد النافذة، ولو فيه حاجة غلط بيرمي خطأ برسالة. زيادة سيناريو = سطر.
- **[[try/catch]] لكل سيناريو:** الـ [[FAIL]] بيتسجّل بالسبب، والسيناريو اللي بعده بيكمّل.
- **[[try/finally]] حوالين الكل:** البرنامج بيتقفل حتى لو [[Wait-Window]] نفسه فشل. [[CloseMainWindow()]] الأول (زي X)، ولو مقفلش في ٣ ثواني [[Stop-Process]].
- **[[Get-Element]] بيرمي لو العنصر مش موجود:** من غيره [[FindFirst]] بيرجّع [[$null]] والخطأ يبقى [[null-valued expression]] ملوش معنى.
- **كود الخروج 1 لو فيه [[FAIL]]:** CI بيعتبر الخطوة فاشلة.

~~~powershell
pwsh -NoProfile -File .\ui-test.ps1
"exit=$LASTEXITCODE"
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (ومن 5.1 نفس الجدول ونفس كود الخروج)
Result Scenario                Why
------ --------                ---
PASS   الحالة في الأول idle    
PASS   Connect بيكتب connected 
PASS   Share on LAN بيتقلب On  
FAIL   زرار Settings موجود     مفيش عنصر اسمه 'Settings'

البرنامج اتقفل: True
PASS 3 / FAIL 1
exit=1
~~~

**فخ ظهر هنا تاني:** أول نسخة كانت [[$results = New-Object System.Collections.Generic.List[object]]]، وسطر [[@($results).Count]] وقع بـ [[Argument types do not match]] (نفس فخ مشروع SafeChange). الحل [[::new()]] و [[$results.Count]].

**على برنامجك:**

- غيّر [[-App]] وسطر [[Start-Process]] لبرنامجك.
- اكتب ٣ سيناريوهات على الأقل للحاجات اللي لو باظت هتعرف متأخر.
- دوّر بـ [[AutomationIdProperty]] بدل [[NameProperty]] لو البرنامج بيحدده، عشان الاسم بيتغيّر مع اللغة.
- لو البرنامج WinForms على .NET Framework، هتلاقي العناصر [[Pane]] زي ما الدرس ورّى، فابنيه على .NET الحديث أو ظبّط الـ accessibility بتاعه.` },
      ],
      n: R`قضايا من أداة VPN اتعملت لويندوز، اتعادت في معمل بأسامي مخترعة: تجربة أدمن بترجع لوحدها، وقياس قبل التغيير، ومسار فيه مسافة، ولوج UTF-16، و Smart App Control، ومهمة Task Scheduler بمسار فيه مسافة، و UI Automation`,
      items: [
        {
          cmd: "تجربة أدمن بتغيّر الشبكة",
          pre: ["ps/IsInRole (Admin check)", "ps/Start-Process -Verb RunAs", "ps/try / catch"],
          ref: [
            { t: "Microsoft Learn: about_Try_Catch_Finally", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_try_catch_finally" },
            { t: "Microsoft Learn: Add-Content", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/add-content" },
            { t: "Microsoft Learn: Start-Process", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/start-process" },
            { t: "Microsoft Learn: netsh", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh" },
            { t: "Microsoft Learn: route", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/route_ws2008" },
            { t: ".NET: WindowsPrincipal.IsInRole", url: "https://learn.microsoft.com/en-us/dotnet/api/system.security.principal.windowsprincipal.isinrole" },
            { t: ".NET: Mutex", url: "https://learn.microsoft.com/en-us/dotnet/api/system.threading.mutex" },
          ],
          title: "تجربة محتاجة أدمن وبتغيّر الـ routes: سكربت بيرجع لوحده، ولوج، ومرة واحدة بس",
          learn: R`تعرف النافذة أدمن ولا لأ بأمرين، وتكتب [[run.ps1]] بيعمل التغيير خطوة خطوة ويسجّل كل حاجة ويرجّع لوحده بعد مدة أو عند أول فشل، وترفض تشغيله مرتين، وتجرّبه كله من غير أدمن قبل المرة الحقيقية.`,
          out: R`[[run.log]] فيه [[applied]] وبعده [[undo]] لكل خطوة بالعكس وآخره [[reverted]]، وتشغيل تاني في نفس الوقت بيطبع [[refusing to start a second one]].`,
          desc: R`عايز تجرّب حاجة بتغيّر الشبكة (routes أو metric لكارت [[vpnlab0]]) ومحتاجة أدمن. المشكلة: لو التجربة باظت، النت ممكن يقف، واللي كان هيصلّحها (أداة شغّالة عن بعد، أو AI بيساعدك، أو انت من جهاز تاني) اتقطع. وكمان الأداة اللي معاك ممكن متقدرش توافق على نافذة UAC، فانت اللي بتشغّل.

الحل: سكربت [[run.ps1]] فيه ٣ حاجات: **رجوع لوحده** بعد مدة ([[-For 150]] ثانية) فالشبكة ترجع حتى لو انت مش موجود، و **لوج** في ملف بيقول كل خطوة اتعملت إمتى، و **mutex** بيمنع نسخة تانية تشتغل في نفس الوقت (في الحالة الحقيقية اتشغّل مرتين والجلستين اتلخبطوا). وقبل المرة الحقيقية تجرّبه بـ [[-Lab]] من غير أدمن. وبعدها تتأكد بـ [[route print]] و [[tasklist]] إن مفيش حاجة فضلت.`,
          example: R`# Windows (PowerShell):
net session >$null 2>&1 && 'ADMIN' || 'not admin'
([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole('Administrators')
powershell -NoProfile -ExecutionPolicy Bypass -File "C:\lab\run.ps1" -For 5 -Lab
$env:FAIL_STEP = '2'; powershell -NoProfile -ExecutionPolicy Bypass -File "C:\lab\run.ps1" -For 5 -Lab; $env:FAIL_STEP = $null
powershell -NoProfile -ExecutionPolicy Bypass -File "C:\lab\run.ps1" -For 150
Get-Content C:\lab\run.log -Tail 6
route print -4 | Select-String 'Persistent Routes' -Context 0,1`,
          lines: [
            R`أسرع سؤال «أنا أدمن؟»: [[net session]] بيرفض أي حد مش أدمن بـ [[Access is denied]]، فبنرمي ناتجه ([[>$null 2>&1]]) ونبص على نجاحه بس: [[&&]] لو نجح و [[||]] لو فشل. ([[&&]] و [[||]] في PowerShell 7 بس.)`,
            R`نفس السؤال من غير برنامج خارجي، وبيرجّع [[True]] أو [[False]] تقدر تحطه في [[if]]: هات هوية اليوزر الحالي ([[GetCurrent()]])، واعمل منها [[WindowsPrincipal]]، واسأله [[IsInRole('Administrators')]].`,
            R`تجربة المعمل: نفس السكربت بس الخطوات بتعمل ملفات مكان الـ routes، فبيشتغل من غير أدمن. [[-NoProfile]] من غير إعداداتك، و [[-ExecutionPolicy Bypass]] للتشغيلة دي بس، و [[-File]] المسار بين تنصيص، و [[-For 5]] يرجع بعد ٥ ثواني.`,
            R`جرّب الفشل: متغيّر بيئة بيخلّي الخطوة التانية ترمي [[The object already exists.]]، فتشوف إن الخطوة الأولى اترجعت لوحدها. وبعدها بنفضّي المتغيّر عشان ميأثرش على اللي بعده.`,
            R`المرة الحقيقية: من نافذة PowerShell **أدمن**، مرة واحدة، و ١٥٠ ثانية تكفي تجرّب فيها وبعدها الشبكة ترجع لوحدها.`,
            R`اقرا آخر ٦ سطور من اللوج: لازم تلاقي [[undo]] لكل خطوة وآخر سطر [[reverted]].`,
            R`اتأكد إن مفيش route **دائم** فضل: [[route print]] بيطبع قسم [[Persistent Routes]]، و [[-Context 0,1]] بيجيب السطر اللي بعده، والمفروض [[None]].`,
          ],
          try: R`اعمل فولدر [[C:\lab]]، وحط فيه [[run.ps1]] اللي في الشرح بالظبط. شغّله بـ [[-Lab -For 5]] من نافذة عادية وشوف اللوج، وبعدين بـ [[FAIL_STEP=2]]، وبعدين افتح نافذتين وشغّله فيهم ورا بعض بـ [[-For 20]]. المرة الحقيقية (من غير [[-Lab]]) متعملهاش غير على جهاز تجارب.`,
          teach: R`## العَرَض: التجربة اللي ممكن تقطع اللي بيصلّحها

في الحالة الحقيقية كانت أداة VPN لويندوز، والتجربة: نضيف routes لكارت [[vpnlab0]] ونشوف الترافيك راح فين. ٣ مشاكل ظهرت:

- الأداة اللي بتساعد (AI شغّال في ترمنال) **مقدرتش توافق على نافذة UAC**، فالأوامر اللي محتاجة أدمن لازم انت اللي تشغّلها.
- لو التجربة باظت، **النت بيقف**، ومعاه الأداة اللي كانت هتصلّح، وانت مش عارف ترجّع إيه.
- اتشغّلت **مرتين** (مرة من نافذة، ومرة تانية لما الأولى «ماردتش»)، والجلستين كتبوا routes فوق بعض.

الحل مش «اعمل بحرص». الحل سكربت بيعمل التغيير وبيضمن الرجوع.

---

## ١. أنا أدمن؟

~~~powershell
net session >$null 2>&1 && 'ADMIN' || 'not admin'
([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole('Administrators')
whoami /groups | Select-String 'Mandatory Label'
~~~

~~~text اتشغّل فعلًا · نافذة عادية · PowerShell 7.7
not admin
False
Mandatory Label\Medium Mandatory Level                        Label            S-1-16-8192
~~~

| الأمر | بيقول إيه |
|---|---|
| [[net session]] | بيعرض الجلسات المفتوحة على الجهاز، ودي حاجة للأدمن بس. من غير أدمن: [[System error 5 has occurred.]] و [[Access is denied.]] |
| [[IsInRole('Administrators')]] | سؤال مباشر للـ token بتاع النافذة. بيرجّع [[True]] أو [[False]]، فيتحط في [[if]] |
| [[Mandatory Label]] | مستوى الـ integrity: [[Medium]] نافذة عادية، و [[High]] نافذة أدمن. حتى لو حسابك أدمن، النافذة العادية [[Medium]] |

وفي [[CMD]] نفس السطر الأول بـ [[>nul]]: [[net session >nul 2>&1 && echo ADMIN || echo not admin]].

وفيه طريقة تخلي السكربت يرفض من أول سطر: [[#Requires -RunAsAdministrator]] في أوله. من نافذة عادية:

~~~text الناتج في PowerShell 7
PermissionDenied: The script 'needadmin.ps1' cannot be run because it contains a "#requires" statement for running as Administrator. The current PowerShell session is not running as Administrator. Start PowerShell by using the Run as Administrator option, and then try running the script again.
~~~

إحنا مش هنستخدمه في [[run.ps1]]، لأننا عايزين وضع [[-Lab]] يشتغل من غير أدمن. فبنسأل بـ [[IsInRole]] جوه السكربت.

---

## ٢. [[run.ps1]] كامل

~~~powershell C:\lab\run.ps1
param([int]$For = 150, [switch]$Lab)
$ErrorActionPreference = 'Stop'
$log = Join-Path $PSScriptRoot 'run.log'
function Log($m) { $line = '{0:HH:mm:ss} [{1}] {2}' -f (Get-Date), $PID, $m; $line; Add-Content -Path $log -Value $line -Encoding UTF8 }

$isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole('Administrators')
if (-not $isAdmin -and -not $Lab) { Log 'not admin: run from an admin PowerShell, or add -Lab'; exit 2 }

$mutex = New-Object System.Threading.Mutex($false, 'Local\vpnlab-experiment')
if (-not $mutex.WaitOne(0)) { Log 'another run is active: refusing to start a second one'; exit 3 }

if ($Lab) {
  $mark = Join-Path $PSScriptRoot 'route-0.0.0.0_1.on'
  $steps = @(
    @{ name = 'add route 0.0.0.0/1'; do = { New-Item $mark -ItemType File | Out-Null }; undo = { Remove-Item $mark } }
    @{ name = 'set metric 1';        do = { if ($env:FAIL_STEP -eq '2') { throw 'The object already exists.' } }; undo = { } }
  )
} else {
  $steps = @(
    @{ name = 'add route 0.0.0.0/1'
       do   = { netsh interface ipv4 add route prefix=0.0.0.0/1 interface=vpnlab0 nexthop=10.66.0.1 store=active; if ($LASTEXITCODE) { throw "netsh exit $LASTEXITCODE" } }
       undo = { netsh interface ipv4 delete route prefix=0.0.0.0/1 interface=vpnlab0 nexthop=10.66.0.1 store=active } }
  )
}

$failed = $false
$done = New-Object System.Collections.Generic.List[object]
try {
  Log "start: for=$For lab=$Lab admin=$isAdmin"
  foreach ($s in $steps) { Log "do: $($s.name)"; & $s.do; $done.Add($s) }
  Log "applied $($done.Count) step(s); auto-revert in $For s (Ctrl+C reverts now)"
  Start-Sleep -Seconds $For
} catch {
  $failed = $true; Log "FAILED: $($_.Exception.Message)"
} finally {
  for ($i = $done.Count - 1; $i -ge 0; $i--) { Log "undo: $($done[$i].name)"; try { & $done[$i].undo } catch { Log "undo failed: $($_.Exception.Message)" } }
  Log 'reverted, network is back to how it was'
  $mutex.ReleaseMutex(); $mutex.Dispose()
}
if ($failed) { exit 1 }
~~~

| الحتة | بتعمل إيه وليه |
|---|---|
| [[param([int]$For = 150, [switch]$Lab)]] | مدة الرجوع بالثواني، و [[-Lab]] يشغّل خطوات وهمية. [[[int]]] بيرفض [[-For abc]] بدل ما يستنى صفر |
| [[$ErrorActionPreference = 'Stop']] | أي خطأ (حتى من cmdlet عادة بيكمّل) يبقى استثناء يروح لـ [[catch]]. من غيره خطوة تفشل والسكربت يكمّل الخطوة اللي بعدها على أساس غلط |
| [[function Log]] | كل سطر فيه الوقت و [[$PID]] (رقم العملية). لو نسختين اشتغلوا، الرقم بيفرّق سطور كل واحدة |
| [[-Encoding UTF8]] | لوج بيتقري من Git Bash و [[grep]]. من غيرها 5.1 بيكتب بترميز ANSI (ودرس «لوج UTF-16» بيوري المشكلة التانية بتاعة [[>]]) |
| [[exit 2]] | من غير أدمن ومن غير [[-Lab]]: يقف قبل ما يلمس أي حاجة، وبكود خروج مختلف تقدر تفحصه |
| [[Mutex(..., 'Local\vpnlab-experiment')]] | قفل باسم بيعيش طول ما العملية عايشة. [[WaitOne(0)]] «خده لو فاضي، ومتستناش». النسخة التانية بتلاقيه مقفول فتخرج بـ [[exit 3]]. وويندوز بيفكّه لوحده لو العملية ماتت |
| [[$steps]] | كل خطوة ليها [[do]] و [[undo]] كـ scriptblock. الرجوع متكتب جنب التغيير نفسه، مش في مكان تاني تنساه |
| [[store=active]] | الـ route يعيش لحد الـ restart بس. من غيره [[netsh]] بيعمله **دائم** (درس «The object already exists في netsh» في تاب CMD) |
| [[if ($LASTEXITCODE) { throw ... }]] | [[netsh]] برنامج خارجي، فشله مبيرميش استثناء في PowerShell. بنحوّل كود الخروج لاستثناء بإيدنا |
| [[$done.Add($s)]] | بنسجّل الخطوة **بعد** ما تنجح. فالرجوع بيلف على اللي اتعمل فعلًا بس |
| [[Start-Sleep -Seconds $For]] | هنا انت بتجرّب. بعد المدة السكربت بيكمّل لـ [[finally]] لوحده |
| [[finally]] | بيتنفّذ في النجاح وفي الفشل وكمان لو دوست Ctrl+C (وثائق [[about_Try_Catch_Finally]]). بيلف على [[$done]] بالعكس |
| [[try { & $done[$i].undo } catch {...}]] | لو رجوع خطوة فشل، نسجّله ونكمّل الباقي. أسوأ حاجة إن رجوع واحد يوقف كل الرجوع |
| [[if ($failed) { exit 1 }]] | كود الخروج بيقول الحقيقة: 0 نجح، 1 خطوة فشلت (واترجعت)، 2 مش أدمن، 3 فيه نسخة شغّالة |

---

## ٣. جرّبه كله من غير أدمن

~~~text powershell -NoProfile -ExecutionPolicy Bypass -File "C:\lab\run.ps1" -For 2 (نافذة عادية)
11:29:37 [48844] not admin: run from an admin PowerShell, or add -Lab
exit=2
~~~

~~~text نفس الأمر بـ -Lab
11:29:37 [2424] start: for=2 lab=True admin=False
11:29:37 [2424] do: add route 0.0.0.0/1
11:29:37 [2424] do: set metric 1
11:29:37 [2424] applied 2 step(s); auto-revert in 2 s (Ctrl+C reverts now)
11:29:39 [2424] undo: set metric 1
11:29:39 [2424] undo: add route 0.0.0.0/1
11:29:39 [2424] reverted, network is back to how it was
exit=0
~~~

وبعدها [[Test-Path .\route-0.0.0.0_1.on]] رجّع [[False]]: الملف اللي بيمثّل الـ route اتشال.

~~~text بـ $env:FAIL_STEP = '2'
11:29:39 [48884] start: for=2 lab=True admin=False
11:29:39 [48884] do: add route 0.0.0.0/1
11:29:40 [48884] do: set metric 1
11:29:40 [48884] FAILED: The object already exists.
11:29:40 [48884] undo: add route 0.0.0.0/1
11:29:40 [48884] reverted, network is back to how it was
exit=1
~~~

الخطوة التانية فشلت، فمتسجّلتش في [[$done]]، فالرجوع لف على الأولى بس. ده بالظبط اللي كان ناقص في الأداة الحقيقية لما [[netsh]] رجّع [[The object already exists]].

~~~text نسخة تانية والأولى لسه شغّالة (-For 6)
11:29:42 [18480] another run is active: refusing to start a second one
exit=3
~~~

واتجرّب كمان في [[pwsh -File]] بنفس الناتج. وأول ٣ bytes في [[run.log]] طلعوا [[EF BB BF]] في 5.1: UTF-8 بـ BOM، لأن [[-Encoding UTF8]] في 5.1 كده. وفي 7.7 طلعوا [[30 30 3A]] (يعني [[00:]]، أول حروف الوقت): UTF-8 من غير BOM.

---

## ٤. المرة الحقيقية: نافذة أدمن، مرة واحدة

١. افتح PowerShell كأدمن (يمين على الأيقونة، Run as administrator)، أو من نافذتك: [[Start-Process powershell -Verb RunAs -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-File','C:\lab\run.ps1','-For','150']] (درس «Start-Process -Verb RunAs» في نفس التاب).
٢. شغّل الأمر **مرة واحدة**. لو النافذة «ماردتش»، اقرا [[run.log]] من نافذة تانية بدل ما تشغّل تاني. والـ mutex بيرفض التانية أصلًا.
٣. جرّب اللي انت عايزه خلال الـ ١٥٠ ثانية، أو Ctrl+C عشان يرجّع حالًا.

خطوة [[netsh]] الحقيقية مكتوبة من وثائق Microsoft ومتجرّبتش هنا (مش بنغيّر شبكة جهاز حقيقي في الدرس). الآلية نفسها (الخطوات والرجوع والـ mutex واللوج) هي اللي اتجرّبت بـ [[-Lab]].

---

## ٥. اتأكد إن مفيش حاجة فضلت

~~~powershell
Get-Content C:\lab\run.log -Tail 6
route print -4 | Select-String 'Persistent Routes' -Context 0,1
tasklist | findstr /i "vpnlab"
~~~

~~~text الناتج (جهاز مفيهوش routes دائمة)
> Persistent Routes:
    None
~~~

ولو التجربة فيها برنامج بيتشغّل (زي [[xray.exe]] في الحالة الحقيقية)، [[tasklist | findstr]] لازم يطلع فاضي. ولو عندك نفق: الـ IP العام رجع بتاع مزوّد الخدمة ([[curl.exe -s https://api.ipify.org]]).

---

## ٦. البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تشغّل الأوامر بإيدك واحد واحد في نافذة أدمن | لو النت وقف في النص، مش فاكر عملت إيه بالظبط ولا ترجّع إيه |
| تقفل UAC أو تخلي الترمنال أدمن دايمًا | كل برنامج بتشغّله من الترمنال ده بقى أدمن. ده بيحل إزعاج مرة بخطر طول الوقت |
| مهمة Task Scheduler بـ [[SYSTEM]] تشغّل الأوامر | صلاحيات أعلى من أدمن، وبتفضل موجودة بعد التجربة لو نسيتها |
| [[Start-Sleep]] بعدين أوامر الرجوع من غير [[try/finally]] | أي خطأ في النص يخرّج السكربت قبل الرجوع |
| تعتمد على إنك هتفتكر تقفل بـ Ctrl+C | لو قفلت **النافذة نفسها** بالـ X، الـ [[finally]] مش مضمون (ويندوز بيدّي العملية ثواني قليلة وبعدها بيقتلها) |

النقطة الأخيرة هي اللي عملت قضية «جلسة ماتت وسابت وراها» في تاب التشخيص: النافذة اتقفلت، والبرنامج الابن فضل شغّال والـ routes فضلت. فالمشروع الكبير في الوحدة بيضيف ملف حالة بأوامر الرجوع، و [[-Cleanup]] يقراه بعدين.

---

## ٧. متتكررش

- أي تجربة بتغيّر شبكة أو إعداد نظام: [[do]] و [[undo]] جنب بعض، ومدة رجوع، ولوج فيه [[$PID]].
- جرّب بوضع معمل من غير أدمن الأول، وشوف الفشل بعينك ([[FAIL_STEP]]).
- [[store=active]] في أي [[netsh ... add route]].
- اسأل «أدمن؟» جوه السكربت ([[IsInRole]])، ومتعتمدش إنك فاكر النافذة دي إيه.

---

## الخلاصة

| السؤال | الأمر |
|---|---|
| أدمن؟ | [[net session >$null 2>&1]] أو [[IsInRole('Administrators')]] |
| مستوى النافذة | [[whoami /groups]] وسطر [[Mandatory Label]] |
| يرجع لوحده | [[try]] و [[Start-Sleep $For]] و [[finally]] بيلف بالعكس |
| مرة واحدة بس | [[Mutex]] و [[WaitOne(0)]] |
| اتأكد | [[run.log]] و [[route print]] و [[tasklist]] |`,
          deep: {
            why: R`أي تغيير في الشبكة ممكن يقطع الطريق اللي بتصلّح منه (ssh، أو remote desktop، أو أداة AI، أو حتى البحث في جوجل). فالرجوع لازم يكون جزء من التجربة نفسها ومش معتمد عليك. ونفس الفكرة على السيرفرات: [[sudo shutdown -r +5]] قبل تعديل firewall، أو [[at now + 2 minutes]] بأمر الرجوع.`,
            how: R`الـ token بتاع العملية بيتحدد وهي بتبدأ: النافذة العادية [[Medium]] حتى لو حسابك أدمن، و UAC بيفتح عملية جديدة بـ token [[High]]. عشان كده مفيش «اترقّى جوه نفس النافذة». والـ named mutex كائن في الكيرنل: [[Local\]] معناها في جلسة اليوزر ده بس، و [[Global\]] لكل الجلسات (محتاج صلاحية أعلى أحيانًا). لو العملية ماتت والـ mutex معاها، النسخة الجاية بتاخده بـ [[AbandonedMutexException]] في .NET (يعني «اللي قبلك مات وهو ماسكه») وده مؤشر إن فيه تنظيف ناقص. و [[finally]] بيتنفّذ لما PowerShell بيوقف الـ pipeline (Ctrl+C) لكن مش لو العملية اتقتلت من بره.`,
            when: R`أي تجربة على routes أو DNS أو firewall أو adapters أو خدمات، خصوصًا على جهاز بتوصله عن بعد، أو لما حد تاني (أداة أو زميل) مستني نتيجتها. وكمان أي سكربت هيتشغّل مرة على أجهزة ناس: نفس الهيكل (فحص صلاحية، خطوات بـ undo، لوج، mutex).`,
            mistakes: R`تشغّل التجربة مرتين لأن الأولى «ماردتش». وتكتب [[undo]] في آخر السكربت من غير [[finally]] فأي خطأ يعدّيه. وتسجّل الخطوة في [[$done]] قبل ما تنجح فترجّع حاجة ماتعملتش. وتنسى إن [[netsh]] مش بيرمي استثناء ففشله يعدّي ساكت. ولوج من غير [[$PID]] فمتعرفش أنهي سطر من أنهي نسخة. وتفتكر إن حسابك أدمن يبقى النافذة أدمن.`
          },
          sol: R`من نافذة عادية في PowerShell 7.6: [[net session]] طبع [[not admin]]، و [[IsInRole]] رجّع [[False]]، و [[whoami /groups]] فيه [[Medium Mandatory Level]]. و [[run.ps1]] من غير [[-Lab]] خرج بكود 2 والسطر [[not admin: run from an admin PowerShell, or add -Lab]].

بـ [[-Lab -For 2]]: [[applied 2 step(s)]] وبعدها [[undo]] للخطوتين بالعكس و [[reverted]] وكود 0، وملف الـ route الوهمي اتشال. وبـ [[FAIL_STEP=2]]: [[FAILED: The object already exists.]] و [[undo]] للخطوة الأولى بس وكود 1. ونسخة تانية والأولى شغّالة: [[another run is active: refusing to start a second one]] وكود 3. واللوج أوله [[EF BB BF]].

اتجرّب في Windows PowerShell 5.1 و PowerShell 7.6 على ويندوز 11 من غير أدمن. خطوة [[netsh interface ipv4 add route ... store=active]] الحقيقية من وثائق Microsoft ومتشغّلتش على الجهاز.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: اكتب طريقتين تعرف بيهم النافذة أدمن ولا لأ، واحدة بتطبع نص وواحدة بترجّع [[True]]/[[False]]. وشغّلهم في نافذة عادية ونافذة أدمن.`, done: R`كتبت [[net session >$null 2>&1 && 'ADMIN' || 'not admin']] و [[IsInRole('Administrators')]]، والنتيجة اتعكست بين النافذتين، وكتبت سطر [[Mandatory Label]] من الاتنين ([[Medium]] و [[High]]).`, sol: R`**الطريقتين:**

~~~powershell
net session >$null 2>&1 && 'ADMIN' || 'not admin'
([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole('Administrators')
whoami /groups | Select-String 'Mandatory Label'
~~~

~~~text الناتج (نافذة عادية · PowerShell 7.7)
not admin
False
Mandatory Label\Medium Mandatory Level    Label    S-1-16-8192
~~~

- **[[net session]]** بيطبع نص: الأمر ده للأدمن بس، فمن نافذة عادية بيفشل. شغّلته لوحده عشان تشوف ليه:

~~~text net session 2>&1 (نافذة عادية · 7.7 و 5.1)
System error 5 has occurred.
Access is denied.
exit=2
~~~

  [[>$null 2>&1]] بيخفي الكلام ده، و [[&&]] بيشغّل اللي بعده لو الكود [[0]]، و [[||]] لو مش [[0]]. الكود هنا [[2]]، فطلع [[not admin]].
- **[[IsInRole('Administrators')]]** بيرجّع [[True]]/[[False]] على طول، فيتحط في [[if]] من غير ما تدوّر في نص.

**في 5.1:** [[&&]] و [[||]] مش موجودين (جُم في PowerShell 7). نفس الفكرة كده، واتشغّلت فعلًا في الاتنين:

~~~powershell
net session >$null 2>&1; if ($LASTEXITCODE -eq 0) { 'ADMIN' } else { 'not admin' }
~~~

**في نافذة أدمن (من الـ docs، لأن UAC مينفعش يتجرّب هنا):** [[ADMIN]] و [[True]] و [[Mandatory Label\High Mandatory Level ... S-1-16-12288]]. السبب: النافذة الأدمن ليها token كامل، والعادية Medium حتى لو حسابك أدمن.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: لو شلت [[$ErrorActionPreference = 'Stop']] من [[run.ps1]] وخليت الخطوة التانية [[Remove-Item C:\lab\nothing-here]] (ملف مش موجود)، اللوج هيقول إيه؟ اكتب توقعك، وبعدين جرّب بـ [[-Lab]].`, done: R`توقعت إن [[Remove-Item]] هيطبع خطأ أحمر بس السكربت يكمّل ويكتب [[applied 2 step(s)]] كأنها نجحت، وده اللي حصل. ورجّعت السطر وشفت إنها بقت [[FAILED]] واترجعت الأولى.`, sol: R`**التوقع:** [[Remove-Item]] لملف مش موجود error من النوع اللي «بيكمّل» (non-terminating). من غير [[Stop]] هيطبع أحمر، والسكربت يسجّل الخطوة كأنها نجحت ويكمّل.

غيّرت الخطوة التانية في نسخة من [[run.ps1]] لـ:

~~~powershell
@{ name = 'remove old file';     do = { Remove-Item (Join-Path $PSScriptRoot 'nothing-here') }; undo = { } }
~~~

(في المعمل الملف جنب السكربت بدل [[C:\lab\nothing-here]].)

~~~text الناتج (١) من غير $ErrorActionPreference = 'Stop' · 7.7
HH:MM:SS [PID] start: for=1 lab=True admin=False
HH:MM:SS [PID] do: add route 0.0.0.0/1
HH:MM:SS [PID] do: remove old file
Remove-Item: C:\Users\student\lab\run-noeap.ps1:15
Line |
  15 |  …      do = { Remove-Item (Join-Path $PSScriptRoot 'nothing-here') }; u …
     |                ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | Cannot find path
     | 'C:\Users\student\lab\nothing-here' because it
     | does not exist.

HH:MM:SS [PID] applied 2 step(s); auto-revert in 1 s (Ctrl+C reverts now)
HH:MM:SS [PID] undo: remove old file
HH:MM:SS [PID] undo: add route 0.0.0.0/1
HH:MM:SS [PID] reverted, network is back to how it was
exit=0
~~~

~~~text الناتج (٢) بعد ما رجّعت السطر · 7.7
HH:MM:SS [PID] start: for=1 lab=True admin=False
HH:MM:SS [PID] do: add route 0.0.0.0/1
HH:MM:SS [PID] do: remove old file
HH:MM:SS [PID] FAILED: Cannot find path 'C:\Users\student\lab\nothing-here' because it does not exist.
HH:MM:SS [PID] undo: add route 0.0.0.0/1
HH:MM:SS [PID] reverted, network is back to how it was
exit=1
~~~

(الوقت ورقم العملية اتبدّلوا بـ [[HH:MM:SS [PID]]]. في 5.1 نفس السطور، والـ error الأحمر بالشكل القديم.)

**الفرق في جملة:** من غير [[Stop]] اللوج كذب: [[applied 2 step(s)]] وكود [[0]]، والخطوة «اتسجّلت» في [[$done]] فالرجوع عمل لها [[undo]] كمان. ومع [[Stop]] الخطأ بقى استثناء راح للـ [[catch]]: [[FAILED]]، والرجوع لف على الخطوة الأولى بس، والكود [[1]].` },
            { lvl: 'تطبيق', t: R`صلّح السكربت ده: [[netsh interface ipv4 add route prefix=0.0.0.0/1 interface=vpnlab0 nexthop=10.66.0.1; Start-Sleep 150; netsh interface ipv4 delete route prefix=0.0.0.0/1 interface=vpnlab0 nexthop=10.66.0.1]]. لاقي ٤ مشاكل على الأقل واكتب النسخة الآمنة (من غير ما تشغّل [[netsh]]).`, done: R`لقيت: مفيش [[store=active]] (الـ route دائم)، ومفيش فحص [[$LASTEXITCODE]]، ومفيش [[try/finally]] فـ Ctrl+C بيسيب الـ route، ومفيش لوج ولا mutex. والنسخة بتاعتك فيها الخمسة.`, sol: R`**المشاكل في السطر الأصلي:**

1. **مفيش [[store=active]]:** [[netsh ... add route]] من غيرها بيعمل route **دائم** بيفضل بعد الـ restart.
2. **مفيش فحص [[$LASTEXITCODE]]:** لو الإضافة فشلت ([[The object already exists.]])، السكربت هيستنى ١٥٠ ثانية على الفاضي وبعدين يمسح route مش بتاعه.
3. **مفيش [[try/finally]]:** Ctrl+C أثناء [[Start-Sleep]] بيوقّف السكربت، وسطر المسح مبيتنفّذش، والـ route يفضل.
4. **مفيش لوج:** لو النت وقف، مش هتعرف السكربت وصل لفين.
5. **مفيش mutex:** تشغيلين ورا بعض هيضيفوا ويمسحوا نفس الـ route فوق بعض.

**النسخة الآمنة:**

~~~powershell safe-route.ps1
param([int]$For = 150)
$ErrorActionPreference = 'Stop'
$log = Join-Path $PSScriptRoot 'safe-route.log'
function Log($m) { $line = '{0:HH:mm:ss} [{1}] {2}' -f (Get-Date), $PID, $m; $line; Add-Content -Path $log -Value $line -Encoding UTF8 }

$mutex = New-Object System.Threading.Mutex($false, 'Local\vpnlab-route')
if (-not $mutex.WaitOne(0)) { Log 'another run is active'; exit 3 }
$added = $false
try {
    Log 'add route 0.0.0.0/1 (store=active)'
    netsh interface ipv4 add route prefix=0.0.0.0/1 interface=vpnlab0 nexthop=10.66.0.1 store=active
    if ($LASTEXITCODE) { throw "netsh add exit $LASTEXITCODE" }
    $added = $true
    Log "added; auto-revert in $For s (Ctrl+C reverts now)"
    Start-Sleep -Seconds $For
} catch {
    Log "FAILED: $($_.Exception.Message)"
} finally {
    if ($added) {
        Log 'delete route 0.0.0.0/1'
        netsh interface ipv4 delete route prefix=0.0.0.0/1 interface=vpnlab0 nexthop=10.66.0.1 store=active
        if ($LASTEXITCODE) { Log "netsh delete exit $($LASTEXITCODE): check with route print" }
    }
    Log 'done'
    $mutex.ReleaseMutex(); $mutex.Dispose()
}
~~~

- **[[$added]]** بيتحط [[$true]] بعد ما الإضافة تنجح بس، فالـ [[finally]] مبيمسحش route ماضافهوش.
- **[[$($LASTEXITCODE):]]** جوه النص لازم بـ [[$( )]]: كتبتها الأول [["... $LASTEXITCODE: check"]] والسكربت مااشتغلش خالص: [[Variable reference is not valid. ':' was not followed by a valid variable name character.]] (في 7.7 و 5.1)، لأن [[$x:]] بيتقري زي [[$env:]].

**اتجرّب إزاي من غير ما ألمس الشبكة:** [[netsh]] الحقيقي مااتشغّلش. عملت دالة اسمها [[netsh]] (الدالة بتغطّي على البرنامج اللي بنفس الاسم) بتطبع السطر وبترجّع كود من [[$env:NETSH_EXIT]]:

~~~powershell
function netsh { "  netsh $($args -join ' ')"; $global:LASTEXITCODE = if ($args -contains 'add') { [int]$env:NETSH_EXIT } else { 0 } }
$env:NETSH_EXIT = '0'; & .\safe-route.ps1 -For 1
$env:NETSH_EXIT = '1'; & .\safe-route.ps1 -For 1
~~~

~~~text الناتج (7.7 و 5.1)
--- (١) netsh نجح
HH:MM:SS [PID] add route 0.0.0.0/1 (store=active)
  netsh interface ipv4 add route prefix=0.0.0.0/1 interface=vpnlab0 nexthop=10.66.0.1 store=active
HH:MM:SS [PID] added; auto-revert in 1 s (Ctrl+C reverts now)
HH:MM:SS [PID] delete route 0.0.0.0/1
  netsh interface ipv4 delete route prefix=0.0.0.0/1 interface=vpnlab0 nexthop=10.66.0.1 store=active
HH:MM:SS [PID] done
--- (٢) netsh رجّع 1 (زي The object already exists)
HH:MM:SS [PID] add route 0.0.0.0/1 (store=active)
  netsh interface ipv4 add route prefix=0.0.0.0/1 interface=vpnlab0 nexthop=10.66.0.1 store=active
HH:MM:SS [PID] FAILED: netsh add exit 1
HH:MM:SS [PID] done
~~~

في (٢) مفيش [[delete]] خالص: الإضافة فشلت فـ [[$added]] فضل [[$false]]. وإن [[netsh]] الحقيقي بيرجّع كود غير صفر لما الـ route موجود: من الـ docs وتاب CMD.` },
            { lvl: 'تطبيق', t: R`زوّد على [[run.ps1]] خطوة تالتة في وضع [[-Lab]] بتكتب ملف [[dns.on]] وترجّعه، وخلّي [[FAIL_STEP=3]] يفشّلها. شغّل بـ [[FAIL_STEP]] بـ ١ و ٢ و ٣.`, done: R`مع ٣: اترجعت الخطوتين ١ و ٢ بالترتيب ده (٢ قبل ١). ومع ٢: اترجعت ١ بس. ومع ١ (لو خليتها تفشل): مفيش ولا [[undo]] وآخر سطر [[reverted]] وكود 1 في الكل.`, sol: R`الخطوة الجديدة، وخليت الخطوة الأولى كمان تفشل بـ [[FAIL_STEP=1]]:

~~~powershell
@{ name = 'add route 0.0.0.0/1'; do = { if ($env:FAIL_STEP -eq '1') { throw 'The object already exists.' }; New-Item $mark -ItemType File | Out-Null }; undo = { Remove-Item $mark } }
@{ name = 'set metric 1';        do = { if ($env:FAIL_STEP -eq '2') { throw 'The object already exists.' } }; undo = { } }
@{ name = 'set dns';             do = { if ($env:FAIL_STEP -eq '3') { throw 'DNS server not reachable.' }; New-Item (Join-Path $PSScriptRoot 'dns.on') -ItemType File | Out-Null }; undo = { Remove-Item (Join-Path $PSScriptRoot 'dns.on') } }
~~~

~~~powershell
foreach ($n in '3', '2', '1') {
    "--- FAIL_STEP=$n"
    $env:FAIL_STEP = $n
    pwsh -NoProfile -ExecutionPolicy Bypass -File .\run3.ps1 -Lab -For 1
    "exit=$LASTEXITCODE  باقي: $((Get-ChildItem . -Filter *.on).Name -join ', ')"
}
~~~

~~~text الناتج (7.7 و 5.1)
--- FAIL_STEP=3
HH:MM:SS [PID] start: for=1 lab=True admin=False
HH:MM:SS [PID] do: add route 0.0.0.0/1
HH:MM:SS [PID] do: set metric 1
HH:MM:SS [PID] do: set dns
HH:MM:SS [PID] FAILED: DNS server not reachable.
HH:MM:SS [PID] undo: set metric 1
HH:MM:SS [PID] undo: add route 0.0.0.0/1
HH:MM:SS [PID] reverted, network is back to how it was
exit=1  باقي:
--- FAIL_STEP=2
HH:MM:SS [PID] start: for=1 lab=True admin=False
HH:MM:SS [PID] do: add route 0.0.0.0/1
HH:MM:SS [PID] do: set metric 1
HH:MM:SS [PID] FAILED: The object already exists.
HH:MM:SS [PID] undo: add route 0.0.0.0/1
HH:MM:SS [PID] reverted, network is back to how it was
exit=1  باقي:
--- FAIL_STEP=1
HH:MM:SS [PID] start: for=1 lab=True admin=False
HH:MM:SS [PID] do: add route 0.0.0.0/1
HH:MM:SS [PID] FAILED: The object already exists.
HH:MM:SS [PID] reverted, network is back to how it was
exit=1  باقي:
~~~

ومن غير [[FAIL_STEP]]: التلات خطوات اتعملت، و [[applied 3 step(s)]]، والرجوع بالعكس [[set dns]] ثم [[set metric 1]] ثم [[add route]]، وكود [[0]].

**ليه الترتيب كده:** الرجوع بيلف على [[$done]] من الآخر للأول، و [[$done]] فيه اللي **نجح** بس. فمع ٣: اتعمل ١ و ٢ فرجعوا ٢ ثم ١. ومع ١: ولا خطوة نجحت فمفيش [[undo]]. و [[باقي:]] فاضي في الكل: ولا ملف [[.on]] فضل.` },
            { lvl: 'تحدي', t: R`قيس: افتح نافذتين، وشغّل [[run.ps1 -Lab -For 20]] في الأولى، وفي التانية لفّة بتحاول كل ثانية لحد ما تنجح: [[do { powershell -NoProfile -ExecutionPolicy Bypass -File C:\lab\run.ps1 -Lab -For 1 | Out-Null } until ($LASTEXITCODE -ne 3)]]. التانية اشتغلت بعد كام ثانية؟ وبعدين اقفل النافذة الأولى بالـ X في النص، وشوف اللوج.`, done: R`التانية فضلت ترجع 3 لحد ما الأولى خلصت (حوالي ٢٠ ثانية) وبعدين نجحت. ولما قفلت الأولى بالـ X: لقيت إن [[reverted]] مش مضمون يظهر وملف [[route-0.0.0.0_1.on]] ممكن يفضل، وكتبت جملة: ليه محتاج ملف حالة و [[-Cleanup]].`, sol: R`اتعمل بسكربت بدل نافذتين: الأولى في الخلفية بـ [[Start-Process -PassThru]] (عشان أعرف رقمها وأقفلها هي بس)، والتانية بتحاول كل ثانية. وخليت المدة ٨ ثواني بدل ٢٠ عشان التجربة تخلص أسرع:

~~~powershell
$first = Start-Process pwsh -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', "$__bt"$PWD\run.ps1$__bt"", '-Lab', '-For', '8' -WindowStyle Hidden -PassThru
Start-Sleep -Milliseconds 1500
$sw = [Diagnostics.Stopwatch]::StartNew(); $tries = 0
do { $tries++; pwsh -NoProfile -ExecutionPolicy Bypass -File .\run.ps1 -Lab -For 1 | Out-Null; $code = $LASTEXITCODE; if ($code -eq 3) { Start-Sleep 1 } } until ($code -ne 3)
'التانية نجحت بعد {0:N0} ثانية و {1} محاولة، كودها {2}' -f $sw.Elapsed.TotalSeconds, $tries, $code
~~~

~~~text الناتج
التانية نجحت بعد 9 ثانية و 6 محاولة، كودها 0     (7.7)
التانية نجحت بعد 8 ثانية و 5 محاولة، كودها 0     (5.1)
~~~

التانية فضلت ترجع [[3]] لحد ما الأولى خلصت وفكّت الـ mutex. (٩ ثواني = باقي الـ ٨ ثواني + تشغيل التانية نفسها.)

**قفل الأولى في النص:** بدل الـ X قفلتها بـ [[Stop-Process -Force]] بعد ثانيتين (ده أقوى من الـ X: مبيدّيش فرصة لأي كود يتنفّذ):

~~~text اللوج بعد ما اتقفلت (7.7 و 5.1)
HH:MM:SS [PID] start: for=30 lab=True admin=False
HH:MM:SS [PID] do: add route 0.0.0.0/1
HH:MM:SS [PID] do: set metric 1
HH:MM:SS [PID] applied 2 step(s); auto-revert in 30 s (Ctrl+C reverts now)
route-0.0.0.0_1.on لسه موجود؟ True
~~~

مفيش [[undo]] ولا [[reverted]]: الـ [[finally]] مااتنفّذش، والـ «route» فضل. والمفاجأة في التشغيل اللي بعدها:

~~~text أول تشغيل بعدها (وكل تشغيل بعده)
HH:MM:SS [PID] start: for=1 lab=True admin=False
HH:MM:SS [PID] do: add route 0.0.0.0/1
HH:MM:SS [PID] FAILED: The file 'C:\Users\student\lab\route-0.0.0.0_1.on' already exists.
HH:MM:SS [PID] reverted, network is back to how it was
exit=1
~~~

الحاجة اللي فضلت بقت بتوقّع كل تشغيل جاي، زي [[The object already exists.]] بتاع [[netsh]] لما route قديم يفضل.

**ليه محتاج ملف حالة و [[-Cleanup]]:** [[finally]] بيغطي الخطأ و Ctrl+C، بس مش موت العملية (Stop-Process، أو قفل النافذة، أو انقطاع الكهربا). فالسكربت لازم يكتب أوامر الرجوع في ملف **قبل** ما يغيّر، و [[-Cleanup]] يقرا الملف ويرجّع اللي فيه، والتشغيل العادي يرفض يبدأ لو الملف موجود. وإن الـ X بيدّي PowerShell ثواني قليلة يقفل فيها: من الـ docs، ومش مضمون إن [[finally]] يلحق.` },
            { lvl: 'تحدي', t: R`اشرحها: اكتب لزميل في ٥ سطور ليه «اتشغّل مرتين» خطر في تجربة شبكة، وإزاي الـ mutex بيمنعها، وإيه اللي بيحصل للـ mutex لو العملية ماتت.`, done: R`الشرح فيه: النسختين بيكتبوا ويمسحوا نفس الـ routes فواحدة تمسح شغل التانية، و [[WaitOne(0)]] بيرفض التانية فورًا، وويندوز بيفك الـ mutex لما العملية تموت (و .NET بيقول [[AbandonedMutexException]] للي بعدها).`, sol: R`**الشرح لزميل (٥ سطور):**

1. التجربة بتضيف routes وبتمسحها في الآخر. لو اتشغّلت مرتين، التانية بتضيف نفس الـ routes (فتفشل بـ [[The object already exists.]]) أو تمسح routes الأولى لسه محتاجاها.
2. أول ما الأولى تخلص بتمسح، والتانية لسه فاكرة إنها شغّالة: النت يقع في نص تجربة التانية ومحدش عارف ليه.
3. الـ mutex قفل باسم ([[Local\vpnlab-experiment]]) على مستوى ويندوز. [[WaitOne(0)]] معناها «خده لو فاضي، ومتستناش»، فالتانية بتاخد [[False]] وتخرج بـ [[exit 3]] من غير ما تلمس حاجة.
4. لو العملية اللي ماسكاه ماتت، ويندوز بيفكّه لوحده، فمفيش قفل بيفضل للأبد.
5. ولو فيه عملية تانية كانت فاتحة نفس الاسم ومستنية، أول [[WaitOne]] عندها بيرمي [[AbandonedMutexException]]: «اللي كان ماسك القفل مات من غير ما يسيبه»، يعني الحالة ممكن تكون نص ونص.

**النقطتين ٤ و ٥ اتجرّبوا:** عملية بتمسك [[Local\vpnlab-demo]] وتنام، واحنا فاتحين نفس الاسم، وبعدين [[Stop-Process]] للعملية:

~~~powershell
$a = Start-Process pwsh -ArgumentList '-NoProfile', '-Command', '$m = New-Object System.Threading.Mutex($false, ''Local\vpnlab-demo''); $null = $m.WaitOne(0); Start-Sleep 30' -WindowStyle Hidden -PassThru
Start-Sleep 2
$m = New-Object System.Threading.Mutex($false, 'Local\vpnlab-demo')
"WaitOne(0) وهي شغالة: $($m.WaitOne(0))"
Stop-Process -Id $a.Id -Force; $a.WaitForExit()
try { "WaitOne(0) بعد ما ماتت: $($m.WaitOne(0))" } catch { "بعد ما ماتت: $($_.Exception.InnerException.GetType().FullName): $($_.Exception.InnerException.Message)" }
~~~

~~~text الناتج (7.7 و 5.1)
WaitOne(0) وهي شغالة: False
بعد ما ماتت: System.Threading.AbandonedMutexException: The wait completed due to an abandoned mutex.
~~~

ونفس التجربة من غير ما حد تاني فاتح الاسم: بعد موت العملية [[WaitOne(0)]] رجّع [[True]] عادي، لأن الـ mutex نفسه اختفى مع آخر handle. عشان كده في [[run.ps1]] (اللي بيفتح الاسم وهو بيبدأ بس) مشفناش الاستثناء في تمرين «قيس» اللي فات. والـ exception بيتلف: [[$_.Exception]] هو [[MethodInvocationException]] بتاع PowerShell، والحقيقي في [[.InnerException]].

**الحماية:** في سكربت بيستنى الـ mutex (مش [[WaitOne(0)]])، امسك [[AbandonedMutexException]] واعتبر إن فيه حالة لازم تتنضّف ([[-Cleanup]]) قبل ما تكمّل. الـ mutex اتاخد فعلًا، فمتنساش [[ReleaseMutex()]] في الآخر.` },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`$d = Join-Path $PWD 'lab'; New-Item -ItemType Directory $d -Force | Out-Null
@'
param([int]$For = 1, [switch]$Lab)
$ErrorActionPreference = 'Stop'
$log = Join-Path $PSScriptRoot 'run.log'
function Log($m) { $line = '[{0}] {1}' -f $PID, $m; $line; Add-Content -Path $log -Value $line -Encoding UTF8 }
$mutex = New-Object System.Threading.Mutex($false, 'Local\vpnlab-ci-experiment')
if (-not $mutex.WaitOne(0)) { Log 'another run is active: refusing to start a second one'; exit 3 }
$mark = Join-Path $PSScriptRoot 'route.on'
$steps = @(
  @{ name = 'add route'; do = { New-Item $mark -ItemType File | Out-Null }; undo = { Remove-Item $mark } }
  @{ name = 'set metric'; do = { if ($env:FAIL_STEP -eq '2') { throw 'The object already exists.' } }; undo = { } }
)
$failed = $false; $done = New-Object System.Collections.Generic.List[object]
try { foreach ($s in $steps) { Log "do: $($s.name)"; & $s.do; $done.Add($s) }; Start-Sleep -Seconds $For }
catch { $failed = $true; Log "FAILED: $($_.Exception.Message)" }
finally { for ($i = $done.Count - 1; $i -ge 0; $i--) { Log "undo: $($done[$i].name)"; & $done[$i].undo }; Log 'reverted'; $mutex.ReleaseMutex() }
if ($failed) { exit 1 }
'@ | Set-Content (Join-Path $d 'run.ps1')
powershell -NoProfile -ExecutionPolicy Bypass -File "$d\run.ps1" -Lab | Select-Object -Last 1; "ok exit=$LASTEXITCODE left=$(Test-Path $d\route.on)"
$env:FAIL_STEP = '2'; $o = powershell -NoProfile -ExecutionPolicy Bypass -File "$d\run.ps1" -Lab; $env:FAIL_STEP = $null
($o | Select-String 'FAILED|undo') -replace '^\[\d+\] ', ''; "fail exit=$LASTEXITCODE"
$j = Start-Process powershell -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-File',"$d\run.ps1",'-Lab','-For','8' -PassThru -WindowStyle Hidden; Start-Sleep 3
(powershell -NoProfile -ExecutionPolicy Bypass -File "$d\run.ps1" -Lab) -replace '^\[\d+\] ', ''; "second exit=$LASTEXITCODE"; $j.WaitForExit()`, expect: [R`ok exit=0 left=False`, R`FAILED: The object already exists.`, R`undo: add route`, R`fail exit=1`, R`another run is active: refusing to start a second one`, R`second exit=3`], timeout: 90 },
          ],
        },
        {
          cmd: "قيس قبل ما تغيّر",
          pre: ["ps/Get-Process / Stop-Process", "ps/Get-NetAdapter", "ps/Get-Counter"],
          ref: [
            { t: "Microsoft Learn: Get-Process", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-process" },
            { t: "Microsoft Learn: Get-NetRoute", url: "https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-netroute" },
            { t: "Microsoft Learn: Get-CimInstance", url: "https://learn.microsoft.com/en-us/powershell/module/cimcmdlets/get-ciminstance" },
            { t: "Microsoft Learn: Get-Counter", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-counter" },
            { t: "Microsoft Learn: Get-NetAdapterStatistics", url: "https://learn.microsoft.com/en-us/powershell/module/netadapter/get-netadapterstatistics" },
            { t: "Microsoft Learn: Get-NetUDPEndpoint", url: "https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-netudpendpoint" },
            { t: ".NET: Process.Refresh", url: "https://learn.microsoft.com/en-us/dotnet/api/system.diagnostics.process.refresh" },
          ],
          title: "قيس المشكلة بالأرقام من PowerShell: حزم في الثانية، و CPU%، و sockets لكل عملية، وأمر التشغيل",
          learn: R`تطلّع ٤ أرقام قبل ما تلمس أي إعداد: معدّل الحزم من عدّادات الكارت، و CPU% من فرق وقت المعالج، وعدد الـ sockets لكل عملية، وسطر التشغيل الكامل وأبو العملية، وتعرضهم بـ [[{0:N0}]].`,
          out: R`سطر زي [[out 657 pkt/s  in 1,174 pkt/s]] و [[cpu 101%  ram 123 MB]] وجدول أوله العملية اللي فاتحة [[300]] socket.`,
          desc: R`في الحالة الحقيقية النت كان بطيء وبيقف، والبرنامج (proxy على كارت [[vpnlab0]]) واكل CPU ورام. اتجرّبت ٣ تعديلات «على الإحساس» وكلها عالجت أعراض. اللي حل المشكلة كان **رقم**: الكارت بيطلّع حوالي ١٢٠ ألف حزمة في الثانية وراجع له حزمة واحدة، والتنزيل الفعلي 100 KB/s. يعني مش ترافيك، ده حلقة (درس «حلقة التضخيم» في تاب الشبكات بعمق).

الدرس ده الأدوات: [[Get-NetAdapterStatistics]] مرتين بينهم ثواني والفرق ÷ الثواني = حزم/ثانية، و [[TotalProcessorTime]] مرتين = CPU%، و [[Get-NetUDPEndpoint | Group-Object OwningProcess]] = مين فاتح كام socket، و [[Get-CimInstance Win32_Process]] = سطر التشغيل والأب. وبعد أي تعديل نفس القياس تاني: الرقم نزل؟`,
          example: R`# Windows (PowerShell):
$n = 'Wi-Fi'; $s = 3
$a = Get-NetAdapterStatistics -Name $n; Start-Sleep $s; $b = Get-NetAdapterStatistics -Name $n
"out {0:N0} pkt/s  in {1:N0} pkt/s  in {2:N1} KB/s" -f (($b.SentUnicastPackets-$a.SentUnicastPackets)/$s), (($b.ReceivedUnicastPackets-$a.ReceivedUnicastPackets)/$s), (($b.ReceivedBytes-$a.ReceivedBytes)/$s/1KB)
$p = Get-Process pwsh | Sort-Object CPU -Descending | Select-Object -First 1
$c = $p.TotalProcessorTime.TotalSeconds; Start-Sleep 5; $p.Refresh(); "cpu {0:N0}%  ram {1:N0} MB" -f ((($p.TotalProcessorTime.TotalSeconds-$c)/5)*100), ($p.WorkingSet64/1MB)
Get-NetUDPEndpoint | Group-Object OwningProcess | Sort-Object Count -Descending | Select-Object -First 3 Count, Name, @{n='Process';e={(Get-Process -Id $_.Name).ProcessName}}
Get-CimInstance Win32_Process -Filter "ProcessId=$($p.Id)" | Select-Object ProcessId, ParentProcessId, CommandLine`,
          lines: [
            R`اسم الكارت اللي هنقيسه ([[Get-NetAdapter]] بيطلّع الأسامي) والمدة بالثواني. في الحالة الحقيقية كان [[vpnlab0]].`,
            R`صورة من عدّادات الكارت، ونستنى، وصورة تانية. العدّادات بتزيد من ساعة ما الكارت اشتغل، فالرقم لوحده ملوش معنى، الفرق هو اللي بيقول.`,
            R`الفرق ÷ الثواني لكل عدّاد: حزم خارجة، وحزم داخلة، و KB داخلة. [[-f]] بيحط القيم مكان [[{0}]] و [[{1}]] و [[{2}]]، و [[:N0]] رقم صحيح بفاصلة الآلاف، و [[:N1]] رقم عشري واحد، و [[1KB]] = 1024.`,
            R`العملية اللي هنقيسها: هنا أكتر [[pwsh]] أكل CPU من ساعة ما بدأ ([[CPU]] property بالثواني). في الحالة الحقيقية [[Get-Process xray]].`,
            R`وقت المعالج اللي العملية أكلته لحد دلوقتي، ونستنى ٥ ثواني، و [[Refresh()]] (من غيرها القيمة متخزّنة ومش بتتغيّر)، والفرق ÷ ٥ × ١٠٠ = CPU% على core واحد. و [[WorkingSet64]] الرام بالـ bytes، ÷ [[1MB]].`,
            R`كل UDP socket مفتوح على الجهاز وصاحبه ([[OwningProcess]])، نجمّعهم بالعملية، ونرتّب الأكتر الأول، ونجيب اسم العملية من رقمها بـ [[@{n=...;e={...}}]] (عمود محسوب).`,
            R`أمر التشغيل الكامل للعملية ([[CommandLine]]) ورقم أبوها ([[ParentProcessId]]). [[Get-Process]] مبيجيبش الاتنين دول في 5.1، و [[Win32_Process]] بيجيبهم في الاتنين.`,
          ],
          try: R`افتح نافذة PowerShell وشغّل فيها حاجة بتاكل CPU وبتفتح sockets: [[pwsh -NoProfile -Command '$l=1..300|%{[Net.Sockets.UdpClient]::new(0)}; $x=0; while($true){$x++}']]. ومن نافذة تانية شغّل الـ ٧ سطور. لاقيها في الجدول، وقيس الـ CPU بتاعها، واقرا أبوها. وبعدين اقفلها ([[Stop-Process -Id <رقمها>]]) وقيس تاني.`,
          teach: R`## العَرَض: «بطيء» مش رقم

الحالة الحقيقية: أداة VPN على ويندوز، والنت بيقف، و Task Manager بيقول البرنامج على CPU عالي ورامه بيكبر لحد 1.2 GB. اتجرّب: سقف رام، وتفعيل IPv6 على الكارت، وتغيير metric. ولا واحدة حلّت، لأن محدش كان عارف **إيه** اللي بيحصل بالأرقام.

٤ أسئلة بالترتيب ده، لأن كل واحد بيضيّق اللي بعده:

١. الكارت بيبعت ويستقبل قد إيه فعلًا؟ (لو الخارج أضعاف الداخل، فيه حاجة بتلف)
٢. العملية بتاكل CPU قد إيه بالظبط؟ (رقم، مش لون أحمر في Task Manager)
٣. مين فاتح كام socket؟ (آلاف sockets = اتصالات بتتعمل وماتتقفلش)
٤. العملية دي اتشغّلت بأمر إيه ومين أبوها؟ (نسخة تانية؟ إعداد غلط؟)

---

## ١. حزم في الثانية من عدّادات الكارت

~~~powershell
$n = 'Wi-Fi'; $s = 3
$a = Get-NetAdapterStatistics -Name $n; Start-Sleep $s; $b = Get-NetAdapterStatistics -Name $n
"out {0:N0} pkt/s  in {1:N0} pkt/s  in {2:N1} KB/s" -f (($b.SentUnicastPackets-$a.SentUnicastPackets)/$s), (($b.ReceivedUnicastPackets-$a.ReceivedUnicastPackets)/$s), (($b.ReceivedBytes-$a.ReceivedBytes)/$s/1KB)
~~~

~~~text الناتج (Wi-Fi وفيه تحميل شغّال، PowerShell 7.6)
out 657 pkt/s  in 1,174 pkt/s  in 1,564.8 KB/s
~~~

وده رقم طبيعي: الداخل أكتر من الخارج (تحميل)، والحزم الخارجة ردود (ACKs). وعلى نفس الكارت والجهاز فاضي طلع [[out 21 pkt/s  in 51 pkt/s  in 24.0 KB/s]].

في الحالة الحقيقية، نفس الأمر على [[vpnlab0]] طلّع حوالي **١٢٠,٠٠٠ حزمة/ثانية خارجة وحزمة واحدة راجعة**، والتنزيل 100 KB/s. خارج أضعاف الداخل بآلاف المرات = الحزم مش رايحة لحد، دي بتلف.

العدّادات اللي في الـ object (من [[Get-Member]]):

| العدّاد | معناه |
|---|---|
| [[SentUnicastPackets]] و [[ReceivedUnicastPackets]] | حزم لجهاز واحد بعينه (أغلب الترافيك) |
| [[SentMulticastPackets]] و [[ReceivedMulticastPackets]] | حزم لمجموعة ([[224.0.0.0/4]])، زي mDNS و SSDP. لو دول عاليين على كارت نفق، بص على قضية الحلقة |
| [[SentBroadcastPackets]] | حزم لكل الشبكة ([[255.255.255.255]] أو آخر عنوان في الـ subnet) |
| [[SentBytes]] و [[ReceivedBytes]] | الحجم. ÷ [[1KB]] أو [[1MB]] |
| [[ReceivedDiscardedPackets]] و [[OutboundDiscardedPackets]] | حزم الكارت رماها. رقم بيزيد بسرعة = زحمة أو مشكلة driver |

> ليه مش [[Get-Counter]]؟ ممكن ([[Get-Counter '\Network Interface(*)\Packets/sec']])، بس أسامي الكروت فيه مختلفة عن [[Get-NetAdapter]] (فيها وصف الكارت مش اسمه)، وأسامي العدّادات بتتترجم لو ويندوز بلغة تانية. الفرق بين صورتين أبسط وبيشتغل في 5.1 و 7.

---

## ٢. CPU% من وقت المعالج

~~~powershell
$p = Get-Process pwsh | Sort-Object CPU -Descending | Select-Object -First 1
$c = $p.TotalProcessorTime.TotalSeconds; Start-Sleep 5; $p.Refresh(); "cpu {0:N0}%  ram {1:N0} MB" -f ((($p.TotalProcessorTime.TotalSeconds-$c)/5)*100), ($p.WorkingSet64/1MB)
~~~

~~~text الناتج (عملية pwsh بتلف في while($true))
cpu 101%  ram 123 MB
~~~

[[TotalProcessorTime]] = الثواني اللي العملية قعدت فيها على المعالج من ساعة ما بدأت، على **كل** الـ cores مجمّعين. لو في ٥ ثواني أكلت ٥ ثواني معالج، يبقى core واحد كامل = 100%. ولو أكلت ٦٢ ثانية في ٥ ثواني، يبقى ١٢.٥ core = **1,250%**، وده بالظبط الرقم اللي ظهر في قضية GOMEMLIMIT في تاب التشخيص.

| الطريقة | الرقم لنفس العملية | ليه |
|---|---|---|
| حسابنا | 101% | من 100% لكل core، زي [[top]] في لينكس |
| Task Manager | حوالي ٦٪ على جهاز ١٦ core | بيقسم على عدد الـ cores ([[[Environment]::ProcessorCount]] = 16 هنا) |

عشان تقارن بـ Task Manager: اقسم على [[[Environment]::ProcessorCount]]. و [[Refresh()]] قبل القراية التانية: الـ object اللي رجع من [[Get-Process]] شايل صورة لأغلب الخصايص (زي [[WorkingSet64]]) من وقت ما اتعمل. [[TotalProcessorTime]] نفسه بيتقري من ويندوز كل مرة (اتجرّب في 7.7 و 5.1: طلع [[101%]] من غير [[Refresh()]])، بس الرام في 5.1 مااتغيّرتش غيرها. فاعملها دايمًا عشان كل الأرقام تبقى من نفس اللحظة.

---

## ٣. مين فاتح كام socket

~~~powershell
Get-NetUDPEndpoint | Group-Object OwningProcess | Sort-Object Count -Descending | Select-Object -First 3 Count, Name, @{n='Process';e={(Get-Process -Id $_.Name).ProcessName}}
~~~

~~~text الناتج (وفيه عملية تجربة فاتحة 300 UDP socket)
Count Name  Process
----- ----  -------
  300 43308 pwsh
   12 11884 svchost
~~~

[[Name]] هنا هو الـ PID (لأننا جمّعنا بـ [[OwningProcess]]). ومن غير عملية التجربة، الجهاز كله كان فيه 51 UDP socket. في الحالة الحقيقية: **١٥ ألف** socket لعملية واحدة، وبعد الإصلاح 59.

وفي TCP نفس الفكرة بـ [[Get-NetTCPConnection]]، ومعاه [[-State Established]] أو [[Listen]]. وفي CMD: [[netstat -ano -p UDP]] والعمود الأخير هو الـ PID.

---

## ٤. اتشغّل بإيه ومين أبوه

~~~powershell
Get-CimInstance Win32_Process -Filter "ProcessId=$($p.Id)" | Select-Object ProcessId, ParentProcessId, CommandLine
~~~

~~~text الناتج
ProcessId       : 43308
ParentProcessId : 23812
CommandLine     : "C:\Users\you\AppData\Local\Microsoft\WindowsApps\Microsoft.PowerShell_8wekyb3d8bbwe\pwsh.exe" -NoProfile -Command $l=1..300|%{[Net.Sockets.UdpClient]::new(0)}; $x=0; while($true){$x++}
~~~

و [[23812]] كان [[$PID]] بتاع النافذة اللي شغّلتها. لو [[Get-Process -Id 23812]] رجّع خطأ، يبقى **الأب مات** والابن فاضل لوحده (قضية «جلسة ماتت وسابت وراها» في تاب التشخيص). وبالاسم بدل الرقم: [[-Filter "Name='xray.exe'"]] (الـ filter بلغة WQL، والنص بين [['...']]).

---

## ٥. اعرض الأرقام صح

~~~powershell
"{0:N0}" -f 120345.6
"{0:N1}" -f 1252.44
"{0:P0}" -f 0.05
"{0,8:N0}|" -f 59
~~~

~~~text الناتج
120,346
1,252.4
5%
      59|
~~~

| الشكل | معناه |
|---|---|
| [[N0]] | رقم بفاصلة الآلاف ومن غير كسور (وبيقرّب) |
| [[N1]] | رقم عشري واحد |
| [[P0]] | نسبة: بيضرب في 100 ويحط [[%]] |
| [[{0,8:N0}]] | عرض ٨ خانات من اليمين: الأعمدة تبقى تحت بعض في جدول |

---

## ٦. قبل وبعد: القياس هو التأكيد

في الحالة الحقيقية، بعد ما اتعرف إن الحلقة سببها قاعدة توجيه، نفس القياسات اتعملت تاني:

| | قبل | بعد |
|---|---|---|
| حزم خارجة/ثانية على [[vpnlab0]] | حوالي ١٢٠,٠٠٠ | 8 |
| CPU | 400% | 5% |
| رام | 1.2 GB | 56 MB |
| UDP sockets | ١٥ ألف | 59 |

لو التعديل مانزّلش الرقم، التعديل غلط، حتى لو «حاسس إنه أحسن».

---

## البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تبص على Task Manager | نسبة مقسومة على الـ cores، ومفيهوش حزم/ثانية لكل كارت، ولا عدد sockets، ولا سطر التشغيل |
| تقيس مرة واحدة | العدّادات تراكمية من ساعة ما الكارت قام. رقم واحد ملوش معنى |
| [[Measure-Command]] | بيقيس وقت **أمرك** انت، مش استهلاك عملية تانية |
| سقف رام أو CPU للعملية | بيخنق العرض ومبيقولش السبب (قضية GOMEMLIMIT في تاب التشخيص) |

---

## الخلاصة

| السؤال | الأمر |
|---|---|
| حزم/ثانية | [[Get-NetAdapterStatistics]] مرتين، والفرق ÷ الثواني |
| CPU% | [[TotalProcessorTime]] مرتين و [[Refresh()]]، والفرق ÷ الثواني × 100 |
| sockets لكل عملية | [[Get-NetUDPEndpoint | Group-Object OwningProcess]] |
| اتشغّل بإيه | [[Get-CimInstance Win32_Process]] و [[CommandLine]] و [[ParentProcessId]] |
| العرض | [[{0:N0}]] و [[{0:N1}]] و [[{0,8:N0}]] |`,
          deep: {
            why: R`من غير رقم، كل تعديل بيبان إنه «شغال شوية». ٣ تعديلات في الحالة الحقيقية اتعملت على الإحساس. رقم واحد (١٢٠ ألف حزمة خارجة مقابل واحدة راجعة) غيّر السؤال من «النت بطيء ليه؟» لـ «مين بيبعت الحزم دي؟»، وده اللي وصّل للسبب.`,
            how: R`عدّادات الكارت جاية من الـ driver عن طريق NDIS، ومش بتتصفّر غير لما الكارت يتعمل من جديد (فكارت نفق بيتعمل مع كل اتصال بيبدأ من صفر). و [[TotalProcessorTime]] = [[UserProcessorTime]] + [[PrivilegedProcessorTime]] (وقت الكود بتاع البرنامج + وقت الكيرنل نيابة عنه)، فعملية بتعمل syscalls كتير (زي إرسال حزم) بيبان عندها privileged عالي. و [[Get-NetUDPEndpoint]] و [[Get-NetTCPConnection]] بيقروا من نفس الجدول اللي [[netstat -ano]] بيقرا منه، بس بيرجّعوا objects تتجمّع وتترتّب.`,
            when: R`قبل أي تعديل على مشكلة أداء أو شبكة، وبعده على طول. وفي سكربت مراقبة: كل دقيقة صورة، وتنبيه لو الحزم/ثانية أو الـ sockets عدّت حد. وفي تقرير تبعته لحد بيساعدك: الأرقام دي بدل «بطيء».`,
            mistakes: R`تنسى [[Refresh()]] فالرام تفضل قيمتها القديمة (الـ CPU بيتقري live، بس متعتمدش على ده). وتقارن رقمك برقم Task Manager من غير ما تقسم على الـ cores. وتقيس ثانية واحدة فالرقم يتأثر بلحظة. وتقيس كارت غلط (Wi-Fi بدل كارت النفق). وتجمّع [[Get-NetUDPEndpoint]] من غير [[Group-Object]] فتشوف آلاف السطور. وتعمل [[Get-Process -Id $_.Name]] على عملية قفلت في النص فيطلع خطأ (حط [[-ErrorAction SilentlyContinue]]).`
          },
          sol: R`مع عملية التجربة شغّالة: [[cpu 101%  ram 123 MB]]، والجدول أوله [[300]] للـ PID بتاعها و [[pwsh]]، و [[ParentProcessId]] = [[$PID]] بتاع النافذة اللي شغّلتها منها، و [[CommandLine]] فيه [[while($true)]]. وبعد [[Stop-Process]]: العملية اختفت من الجدول، وعدد الـ UDP sockets على الجهاز رجع حوالي 51. وعلى Wi-Fi فاضي: [[out 21 pkt/s  in 51 pkt/s  in 24.0 KB/s]]، ومع تحميل: [[out 657 pkt/s  in 1,174 pkt/s  in 1,564.8 KB/s]].

اتجرّب على ويندوز 11 (١٦ core) في PowerShell 7.6 من غير أدمن. أرقام الحالة الحقيقية (١٢٠ ألف حزمة، و ١٥ ألف socket، و 1,252%) من الحالة الأصلية على كارت النفق.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: إزاي تحسب CPU% لعملية من PowerShell؟ اكتب الخطوات، وجرّب إمتى [[Refresh()]] بتفرق.`, done: R`كتبت: [[TotalProcessorTime.TotalSeconds]] مرتين بينهم ثواني، و [[Refresh()]] قبل التانية (الرام متخزّنة في الـ object، والـ CPU طلع بيتقري live)، والفرق ÷ الثواني × 100، والنتيجة على core واحد (اقسم على [[ProcessorCount]] للي زي Task Manager).`, sol: R`**الخطوات:**

1. خد [[TotalProcessorTime.TotalSeconds]] للعملية (الثواني اللي قعدتها على المعالج من ساعة ما بدأت، كل الـ cores مجمّعة).
2. استنى عدد ثواني معروف ([[Start-Sleep 3]]).
3. خده تاني، والفرق ÷ الثواني × 100 = CPU% على core واحد (زي [[top]]).
4. اقسم على [[[Environment]::ProcessorCount]] عشان يطلع زي Task Manager.

**وإمتى [[Refresh()]] بتفرق؟** جرّبتها بدل ما أصدّق الكلام: عملية بتلف وبتحجز رام، وقست CPU والرام من نفس الـ object مرة من غير [[Refresh()]] ومرة بعدها:

~~~powershell
$busy = Start-Process pwsh -ArgumentList '-NoProfile', '-Command', '$x=0; $l=[Collections.Generic.List[byte[]]]::new(); while($true){$x++; if ($l.Count -lt 200) { $l.Add([byte[]]::new(1MB)) } }' -PassThru -WindowStyle Hidden
Start-Sleep 2
$p = Get-Process -Id $busy.Id
$c = $p.TotalProcessorTime.TotalSeconds; $w = $p.WorkingSet64
Start-Sleep 3
"Get-Process من غير Refresh: cpu {0:N0}%  ram اتغيّرت؟ {1}" -f ((($p.TotalProcessorTime.TotalSeconds - $c) / 3) * 100), ($p.WorkingSet64 -ne $w)
$p.Refresh()
"بعد Refresh:               cpu {0:N0}%  ram اتغيّرت؟ {1}" -f ((($p.TotalProcessorTime.TotalSeconds - $c) / 3) * 100), ($p.WorkingSet64 -ne $w)
Stop-Process -Id $busy.Id
~~~

~~~text الناتج
PowerShell 7.7:
Get-Process من غير Refresh: cpu 101%  ram اتغيّرت؟ False
بعد Refresh:               cpu 102%  ram اتغيّرت؟ False
Windows PowerShell 5.1:
Get-Process من غير Refresh: cpu 101%  ram اتغيّرت؟ False
بعد Refresh:               cpu 101%  ram اتغيّرت؟ True
~~~

**النتيجة:** [[TotalProcessorTime]] بيتقري من ويندوز **كل مرة** تطلبه، فالـ CPU طلع صح من غير [[Refresh()]]. أما [[WorkingSet64]] (والرام والخصايص التانية) فمحفوظة في الـ object من وقت ما اتعمل: في 5.1 مااتغيّرتش غير بعد [[Refresh()]]. (في 7.7 العملية كانت خلّصت حجز الرام قبل أول قراية، فمفيش فرق يبان.) فاعمل [[Refresh()]] دايمًا قبل القراية التانية: ببلاش، وبيضمن إن كل الأرقام من نفس اللحظة.` },
            { lvl: 'تطبيق', t: R`قارن وقيس: شغّل عملية [[pwsh]] بتلف في [[while($true)]] وقيسها بطريقتنا، وافتح Task Manager على نفس العملية. اكتب الرقمين وعدد الـ cores، واشرح الفرق بمعادلة.`, done: R`رقمنا قريب من 100%، و Task Manager قريب من [[100 ÷ عدد الـ cores]] (مثلًا ٦٪ على ١٦)، والمعادلة اللي كتبتها بتطلع رقم Task Manager من رقمنا.`, sol: R`~~~powershell
$busy = Start-Process pwsh -ArgumentList '-NoProfile', '-Command', '$x=0; while($true){$x++}' -PassThru -WindowStyle Hidden
Start-Sleep 2
$c = $busy.TotalProcessorTime.TotalSeconds; Start-Sleep 5; $busy.Refresh()
$ours = (($busy.TotalProcessorTime.TotalSeconds - $c) / 5) * 100
$cores = [Environment]::ProcessorCount
"حسابنا: {0:N0}%   الـ cores: {1}   زي Task Manager: {2:N1}%" -f $ours, $cores, ($ours / $cores)
Stop-Process -Id $busy.Id
~~~

~~~text الناتج (PowerShell 7.7 · جهاز ١٦ core)
حسابنا: 100%   الـ cores: 16   زي Task Manager: 6.2%
~~~

**المعادلة:** رقم Task Manager = رقمنا ÷ عدد الـ cores = 100 ÷ 16 ≈ 6٪.

**ليه الفرق:** لفة [[while($true)]] بتشغّل thread واحد، والـ thread بيقعد على core واحد طول الوقت. حسابنا بيقيس «كام core كامل العملية بتاكل» (١٠٠٪ = core واحد، و ٤٠٠٪ = ٤)، زي [[top]] في لينكس. و Task Manager بيقيس «كام في المية من الجهاز كله»، فبيقسم على الـ ١٦.

**ليه ده مهم:** ٦٪ في Task Manager شكلها «عادي»، بس معناها إن العملية واكلة core كامل ومش بتسيبه. رقم Task Manager مقارنة بالجهاز، ورقمنا مقارنة بالعملية نفسها.

(Task Manager نفسه مااتقريش هنا لأنه واجهة؛ الرقم اللي في العمود التالت محسوب بالمعادلة.)` },
            { lvl: 'تطبيق', t: R`ابني [[Measure-Adapter]]: function بتاخد [[-Name]] و [[-Seconds]] وترجّع object (مش نص) فيه [[OutPps]] و [[InPps]] و [[InKBps]] و [[McastOutPps]]. وشغّلها على الكارت بتاعك وانت فاتح فيديو ومن غيره.`, done: R`[[Measure-Adapter -Name Wi-Fi -Seconds 3 | Format-Table]] بيطلع ٤ أعمدة، و [[InKBps]] بيكبر بوضوح مع الفيديو، والـ function بترفض اسم كارت مش موجود برسالة واضحة.`, sol: R`~~~powershell Measure-Adapter.ps1
function Measure-Adapter {
    param([Parameter(Mandatory)][string]$Name, [ValidateRange(1, 3600)][int]$Seconds = 3)
    $a = Get-NetAdapterStatistics -Name $Name -ErrorAction SilentlyContinue
    if (-not $a) {
        $have = (Get-NetAdapter | Where-Object Status -eq 'Up').Name -join ', '
        throw "مفيش كارت اسمه '$Name'. الكروت الشغالة: $have"
    }
    Start-Sleep -Seconds $Seconds
    $b = Get-NetAdapterStatistics -Name $Name
    [pscustomobject]@{
        Name        = $Name
        OutPps      = [int][math]::Round([double]($b.SentUnicastPackets - $a.SentUnicastPackets) / $Seconds)
        InPps       = [int][math]::Round([double]($b.ReceivedUnicastPackets - $a.ReceivedUnicastPackets) / $Seconds)
        InKBps      = [math]::Round([double]($b.ReceivedBytes - $a.ReceivedBytes) / $Seconds / 1KB, 1)
        McastOutPps = [math]::Round([double]($b.SentMulticastPackets - $a.SentMulticastPackets) / $Seconds, 1)
    }
}
~~~

~~~powershell
. .\Measure-Adapter.ps1
$nic = (Get-NetRoute -DestinationPrefix 0.0.0.0/0 | Sort-Object RouteMetric | Select-Object -First 1).InterfaceAlias
Measure-Adapter -Name $nic -Seconds 3 | Format-Table
$dl = Start-Process curl.exe -ArgumentList '-s', '-o', "$env:TEMP\dl.bin", 'https://speed.cloudflare.com/__down?bytes=100000000' -WindowStyle Hidden -PassThru
Start-Sleep 2
Measure-Adapter -Name $nic -Seconds 3 | Format-Table
Stop-Process -Id $dl.Id -ErrorAction SilentlyContinue
try { Measure-Adapter -Name 'NoSuchNic' } catch { $_.Exception.Message }
(Measure-Adapter -Name $nic -Seconds 1).GetType().Name
~~~

~~~text الناتج (PowerShell 7.7)
Name  OutPps InPps InKBps McastOutPps
----  ------ ----- ------ -----------
Wi-Fi     24    27   5.10        0.00

Name  OutPps InPps InKBps McastOutPps
----  ------ ----- ------ -----------
Wi-Fi     26    31  10.00        0.00

مفيش كارت اسمه 'NoSuchNic'. الكروت الشغالة: ...
PSCustomObject
~~~

(قصّيت أسامي الكروت الشغالة بعد [[:]] لأنها أسامي جهازي. في 5.1 نفس الأعمدة، والأرقام [[4.7]] ثم [[9.5]] KB/s.)

**اقرا الناتج بأمانة:** التنزيل في تجربتي كان بطيء، فـ [[InKBps]] زاد من حوالي ٥ لـ ١٠ بس. مع فيديو شغّال هتلاقيه مئات. المهم إن الرقم اتحرك مع الترافيك، وإن الـ function بترجّع **object** ([[PSCustomObject]])، فتقدر تعمل [[Sort-Object InKBps]] أو [[Export-Csv]] على الناتج.

**ليه مكتوبة كده:**

- **[[Get-NetRoute -DestinationPrefix 0.0.0.0/0]]** بيجيب الكارت اللي عليه الـ default route (اللي النت بيعدّي منه). أول مرة اخترت «أول كارت Up» وطلع كارت وهمي كل أرقامه صفر.
- **[[-ErrorAction SilentlyContinue]] وبعدين [[if (-not $a)]]** بدل الـ error الأحمر بتاع ويندوز: رسالة بتقول الأسامي الصح.
- **[[[double]]]** قبل القسمة، لأن العدّادات [[UInt64]].
- **[[ValidateRange(1, 3600)]]** بيمنع [[-Seconds 0]] (قسمة على صفر).` },
            { lvl: 'تطبيق', t: R`بيانات حقيقية: احفظ [[Get-NetUDPEndpoint | Select-Object LocalAddress, LocalPort, OwningProcess | Export-Csv udp.csv]]، وبعدين من الملف بس (من غير ما تسأل الجهاز تاني) طلّع أكتر ٣ عمليات واسم كل واحدة.`, done: R`[[Import-Csv udp.csv | Group-Object OwningProcess]] بيطلع نفس الترتيب اللي طلع من الجهاز مباشرة، والأسماء من [[Get-Process -Id]] (والعمليات اللي قفلت بتظهر من غير اسم من غير ما يقع السكربت).`, sol: R`عشان الجدول يبقى فيه حاجة معروفة، شغّلت عملية تجربة فاتحة ٣٠٠ UDP socket قبل الحفظ:

~~~powershell
$busy = Start-Process pwsh -ArgumentList '-NoProfile', '-Command', '$l=1..300|%{[Net.Sockets.UdpClient]::new(0)}; Start-Sleep 120' -PassThru -WindowStyle Hidden
Start-Sleep 4
Get-NetUDPEndpoint | Select-Object LocalAddress, LocalPort, OwningProcess | Export-Csv .\udp.csv -Encoding utf8
$direct   = Get-NetUDPEndpoint | Group-Object OwningProcess | Sort-Object Count -Descending | Select-Object -First 3
$fromFile = Import-Csv .\udp.csv | Group-Object OwningProcess | Sort-Object Count -Descending | Select-Object -First 3
"نفس أول ٣ PIDs؟ $(($direct.Name -join ',') -eq ($fromFile.Name -join ','))"
$fromFile | Select-Object Count, Name, @{ n = 'Process'; e = { (Get-Process -Id $_.Name -ErrorAction SilentlyContinue).ProcessName } }
~~~

~~~text الناتج (7.7 و 5.1 · الـ PIDs وأسامي العمليات التانية اتخبّت)
نفس أول ٣ PIDs؟ True
Count PID     Process
----- ---     -------
  300 التجربة pwsh ← عملية التجربة
   24 xxxx    (عملية تانية على الجهاز)
   13 xxxx    (عملية تانية على الجهاز)
~~~

وبعد ما قفلت عملية التجربة، نفس السطر من الملف:

~~~text الناتج
Count=300  Process=[]  (فاضي من غير ما يقع)
~~~

**ليه بيشتغل:**

- **[[Export-Csv]]** بيحفظ الصورة دي، و [[Import-Csv]] بيرجّعها objects كل خصايصها نصوص. [[Group-Object OwningProcess]] بيجمّع على النص عادي، فالترتيب طلع زي الجهاز بالظبط.
- **[[Get-Process -Id ... -ErrorAction SilentlyContinue]]:** العملية اللي قفلت بعد الحفظ بترجّع [[$null]]، فالعمود بيطلع فاضي بدل ما السكربت يقع بـ [[Cannot find a process with the process identifier]].
- **ليه تحفظ أصلًا:** المشكلة (١٥ ألف socket مثلًا) ممكن تختفي أول ما تعمل restart للبرنامج. الملف بيخليك تحلّل بعدين، أو تبعته لحد.` },
            { lvl: 'تحدي', t: R`اكتب [[snapshot.ps1 -Process <name> -Adapter <name> -Seconds 5]] بيطبع سطر واحد: الوقت، و pkt/s داخل وخارج، و CPU%، و MB، وعدد UDP و TCP للعملية. شغّله مرتين: والعملية بتلف وفاتحة ٣٠٠ socket، وبعد ما توقفها اللفة بس.`, done: R`السطرين تحت بعض بأعمدة ثابتة ([[{0,8:N0}]])، والأول فيه CPU قريب من 100 و UDP = 300، والتاني CPU قريب من 0 و UDP لسه 300 (لأنك وقفت اللفة بس)، وده بيوريك إن الرقمين مستقلين.`, sol: R`~~~powershell snapshot.ps1
param([string]$Process, [int]$Id, [Parameter(Mandatory)][string]$Adapter, [int]$Seconds = 5)
# الاسم مش فريد (ممكن يبقى فيه ١٠ pwsh)، فـ -Id بيحدد عملية واحدة بالظبط
$p = if ($Id) { Get-Process -Id $Id -ErrorAction Stop } else { Get-Process -Name $Process -ErrorAction Stop | Sort-Object CPU -Descending | Select-Object -First 1 }
$a = Get-NetAdapterStatistics -Name $Adapter -ErrorAction Stop
$c = $p.TotalProcessorTime.TotalSeconds
Start-Sleep -Seconds $Seconds
$p.Refresh(); $b = Get-NetAdapterStatistics -Name $Adapter
$udp = @(Get-NetUDPEndpoint -OwningProcess $p.Id -ErrorAction SilentlyContinue).Count
$tcp = @(Get-NetTCPConnection -OwningProcess $p.Id -ErrorAction SilentlyContinue).Count
'{0:HH:mm:ss} {1,8:N0} {2,8:N0} {3,6:N0}% {4,7:N0} {5,6:N0} {6,6:N0}' -f (Get-Date),
    (($b.ReceivedUnicastPackets - $a.ReceivedUnicastPackets) / $Seconds),
    (($b.SentUnicastPackets - $a.SentUnicastPackets) / $Seconds),
    ((($p.TotalProcessorTime.TotalSeconds - $c) / $Seconds) * 100),
    ($p.WorkingSet64 / 1MB), $udp, $tcp
~~~

العملية بتلف لحد ما ملف [[stop.flag]] يظهر، وبعدها بتنام وهي لسه فاتحة الـ ٣٠٠ socket:

~~~powershell
$flag = Join-Path $PWD 'stop.flag'
$cmd = '$l=1..300|%{[Net.Sockets.UdpClient]::new(0)}; $x=0; while(-not (Test-Path ''' + $flag + ''')){$x++}; Start-Sleep 120'
$busy = Start-Process pwsh -ArgumentList '-NoProfile', '-Command', $cmd -PassThru -WindowStyle Hidden
Start-Sleep 3
$nic = (Get-NetRoute -DestinationPrefix 0.0.0.0/0 | Sort-Object RouteMetric | Select-Object -First 1).InterfaceAlias
'    time   in/s    out/s    CPU      MB    UDP    TCP'
.\snapshot.ps1 -Id $busy.Id -Adapter $nic -Seconds 5
New-Item $flag -ItemType File | Out-Null
Start-Sleep 1
.\snapshot.ps1 -Id $busy.Id -Adapter $nic -Seconds 5
Stop-Process -Id $busy.Id
~~~

~~~text الناتج (PowerShell 7.7)
    time   in/s    out/s    CPU      MB    UDP    TCP
00:16:15      492      202    133%     126    300      0
00:16:23      258      128      0%     131    300      0
~~~

**اللي الأرقام بتقوله:** الـ CPU نزل من [[133%]] لـ [[0%]] والـ UDP فضل [[300]]: وقّفنا اللفة بس، والـ sockets لسه مفتوحة. يعني الرقمين مستقلين، ولو صلّحت واحد متفترضش إن التاني اتصلّح. (الـ [[133%]] فوق ١٠٠ لأن الـ 5 ثواني فيها كمان شغل بدء التشغيل وفتح الـ sockets.)

**تفاصيل:**

- **[[{1,8:N0}]]** = عرض ٨ خانات من اليمين وفاصلة آلاف، فالسطرين بييجوا تحت بعض والعناوين فوقهم.
- **[[-Id]]:** أول مرة كتبت [[-Process pwsh]] بس، والسكربت اختار pwsh تانية (كان فيه ٦ شغالين، وأكبر CPU متراكم مش عملية التجربة)، والسطر طلع [[0%]] و [[0]] UDP. اسم العملية مش فريد، و [[-Id]] هو اللي بيحدد واحدة بالظبط.
- **[[@(...).Count]]** للـ UDP والـ TCP عشان صفر نتايج = [[0]] مش error.` },
            { lvl: 'تحدي', t: R`دوّر بنفسك: من [[Get-NetAdapterStatistics | Get-Member]] و [[Get-Help Get-NetAdapterStatistics -Full]]، لاقي عدّاد بيقول إن الكارت بيرمي حزم، واكتب إمتى الرقم ده هيكبر.`, done: R`لقيت [[ReceivedDiscardedPackets]] و [[OutboundDiscardedPackets]] (وكمان [[ReceivedPacketErrors]] لو موجود في نسختك)، وقستهم على كارتك في ١٠ ثواني (غالبًا صفر)، وكتبت إنهم بيكبروا مع زحمة أو driver فيه مشكلة أو MTU غلط.`, sol: R`~~~powershell
$nic = (Get-NetRoute -DestinationPrefix 0.0.0.0/0 | Sort-Object RouteMetric | Select-Object -First 1).InterfaceAlias
(Get-NetAdapterStatistics -Name $nic | Get-Member -MemberType Property | Where-Object Name -match 'Discard|Error').Name
'--- ١٠ ثواني'
$a = Get-NetAdapterStatistics -Name $nic; Start-Sleep 10; $b = Get-NetAdapterStatistics -Name $nic
foreach ($k in 'ReceivedDiscardedPackets', 'OutboundDiscardedPackets', 'ReceivedPacketErrors', 'OutboundPacketErrors') {
    if ($a.PSObject.Properties[$k]) { '{0,-26} {1}' -f $k, ($b.$k - $a.$k) }
}
~~~

~~~text الناتج (7.7 و 5.1)
OutboundDiscardedPackets
OutboundPacketErrors
ReceivedDiscardedPackets
ReceivedPacketErrors
--- ١٠ ثواني
ReceivedDiscardedPackets   0
OutboundDiscardedPackets   0
ReceivedPacketErrors       0
OutboundPacketErrors       0
~~~

**العدّادات:**

| العدّاد | بيعد إيه |
|---|---|
| [[ReceivedDiscardedPackets]] | حزم وصلت للكارت واترمت قبل ما توصل لويندوز |
| [[OutboundDiscardedPackets]] | حزم كانت خارجة واترمت |
| [[ReceivedPacketErrors]] و [[OutboundPacketErrors]] | حزم فيها خطأ (checksum أو شكل غلط) |

**إمتى بتكبر:** زحمة أكتر من اللي الكارت أو الـ driver يلحقه (الـ buffer اتملا)، أو driver فيه مشكلة، أو MTU غلط على كارت نفق فالحزم الكبيرة بتترمي، أو إشارة Wi-Fi ضعيفة (errors). صفر في ١٠ ثواني طبيعي.

**[[PSObject.Properties[$k]]]** بيسأل «الخاصية موجودة؟» قبل ما يقراها، عشان لو نسخة ويندوز تانية مفيهاش عدّاد منهم السكربت ميقعش. ([[Get-Help -Full]] على الجهاز ده مالقاش فيه كلمة Discard: الـ help مش متسطّب محليًا، و [[Get-Member]] هو اللي جاب الأسامي من الـ object نفسه.)` },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`$busy = Start-Process pwsh -ArgumentList '-NoProfile','-Command','$l=1..300|%{[Net.Sockets.UdpClient]::new(0)}; $x=0; while($true){$x++}' -PassThru -WindowStyle Hidden
Start-Sleep 4
$top = Get-NetUDPEndpoint | Group-Object OwningProcess | Sort-Object Count -Descending | Select-Object -First 1
"top is busy child: $([int]$top.Name -eq $busy.Id), sockets: $($top.Count)"
$c = $busy.TotalProcessorTime.TotalSeconds; Start-Sleep 3; $busy.Refresh()
$cpu = (($busy.TotalProcessorTime.TotalSeconds - $c) / 3) * 100
"cpu over 50: $($cpu -gt 50)"
$w = Get-CimInstance Win32_Process -Filter "ProcessId=$($busy.Id)"
"parent is me: $($w.ParentProcessId -eq $PID)"
"cmdline has loop: $($w.CommandLine -like '*while($true)*')"
Stop-Process -Id $busy.Id
"{0:N0}|{1:N1}|{2,6:N0}|" -f 120345.6, 1252.44, 59`, expect: [R`top is busy child: True, sockets: 300`, R`cpu over 50: True`, R`parent is me: True`, R`cmdline has loop: True`, R`120,346|1,252.4|    59|`], timeout: 60 },
          ],
        },
        {
          cmd: "مسار فيه مسافة",
          pre: ["ps/& (call operator)", "ps/Start-Process", "ps/$LASTEXITCODE"],
          ref: [
            { t: "Microsoft Learn: about_Parsing", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_parsing" },
            { t: "Microsoft Learn: about_Operators", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_operators" },
            { t: "Microsoft Learn: Start-Process", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/start-process" },
            { t: "Microsoft Learn: about_Automatic_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables" },
            { t: "Microsoft Learn: Set-Content", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/set-content" },
            { t: "Microsoft Learn: Format-Hex", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/format-hex" },
            { t: "Inno Setup: Setup Command-Line Parameters", url: "https://jrsoftware.org/ishelp/index.php?topic=setupcmdline" },
            { t: "Inno Setup: Setup Exit Codes", url: "https://jrsoftware.org/ishelp/index.php?topic=setupexitcodes" },
            { t: "Inno Setup: Unicode Inno Setup", url: "https://jrsoftware.org/ishelp/index.php?topic=unicode" },
          ],
          title: "The term 'D:\\programming' is not recognized: مسار فيه مسافة اتفهم أمر",
          learn: R`تعرف من رسالة الخطأ إن PowerShell قطع المسار عند أول مسافة، وتشغّل أي برنامج مساره فيه مسافة بـ [[&]] والتنصيص، وتاخد كود الخروج بتاعه، وتسطّب installer بتاع Inno Setup من غير ولا نافذة.`,
          out: R`[[& '.\programming projects\app\setup.cmd' /VERYSILENT]] بيطبع [[setup ran with: /VERYSILENT]]، و [[$LASTEXITCODE]] بيقول نجح ولا لأ.`,
          desc: R`كتبت المسار بتاع البرنامج زي ما هو: [[D:\programming projects\app\setup.exe]] فرجع:

[[The term 'D:\programming' is not recognized as the name of a cmdlet, function, script file, or operable program]]

بص على الاسم اللي بين التنصيص: [[D:\programming]] بس. PowerShell بيقسم السطر على المسافات، فأول كلمة ([[D:\programming]]) بقت الأمر، و [[projects\app\setup.exe]] بقت argument. الحل: المسار بين تنصيص، وقبله [[&]] (call operator) اللي معناه «شغّل اللي في النص ده». من غير [[&]] النص بين تنصيص بيتطبع كنص بس، أو يطلع [[ParserError]] لو بعده switch.

وفي نفس الحالة: تسطيب صامت لـ installer اتعمل بـ Inno Setup ([[/VERYSILENT /SUPPRESSMSGBOXES /NORESTART]])، وملف [[.iss]] فيه عربي لازم يتحفظ UTF-8 **مع BOM**.`,
          example: R`# Windows (PowerShell):
.\programming projects\app\setup.cmd /VERYSILENT
'.\programming projects\app\setup.cmd' /VERYSILENT
& '.\programming projects\app\setup.cmd' /VERYSILENT /SUPPRESSMSGBOXES /NORESTART
& '.\programming projects\app\fail.cmd'; "exit=$LASTEXITCODE"
$p = Start-Process -FilePath '.\programming projects\app\fail.cmd' -ArgumentList '/VERYSILENT' -Wait -PassThru -NoNewWindow; $p.ExitCode
cmd /c '"programming projects\app\setup.cmd" /x'
Set-Content setup.iss '[Setup]', 'AppName=أداة المعمل' -Encoding utf8BOM`,
          lines: [
            R`الغلطة: من غير تنصيص، PowerShell شاف [[.\programming]] كأمر والباقي arguments، فطلع [[The term '.\programming' is not recognized]].`,
            R`غلطة تانية: التنصيص لوحده بيخلي المسار «نص»، والنص بعده [[/]] فـ PowerShell فهمها قسمة: [[ParserError]] و [[You must provide a value expression following the '/' operator.]]`,
            R`الصح: [[&]] (call operator) بيشغّل الأمر اللي اسمه في النص، والـ switches بعده arguments عادية. ده نفس اللي Tab بيكتبه لوحده لو كمّلت مسار فيه مسافة.`,
            R`كود الخروج: [[$LASTEXITCODE]] فيه رقم خروج آخر برنامج خارجي. [[fail.cmd]] بيخرج بـ 3، فالسطر بيطبع [[exit=3]].`,
            R`نفس الحكاية بـ [[Start-Process]]: [[-FilePath]] و [[-ArgumentList]] منفصلين فمفيش مشكلة مسافات، و [[-Wait]] يستنى يخلص، و [[-PassThru]] يرجّع object فيه [[ExitCode]]، و [[-NoNewWindow]] في نفس النافذة.`,
            R`في CMD: المسار بين [["..."]] بس، مفيش [[&]]. ولما تبعته من PowerShell، نحطه كله جوه [['...']] عشان التنصيص المزدوج يوصل لـ cmd زي ما هو.`,
            R`ملف إعداد Inno Setup فيه عربي: [[-Encoding utf8BOM]] في PowerShell 7 بيكتب [[EF BB BF]] في أول الملف. وفي 5.1 [[-Encoding UTF8]] بيكتب الـ BOM لوحده.`,
          ],
          try: R`اعمل [[New-Item -ItemType Directory 'programming projects\app' -Force]]، وجواه [[setup.cmd]] فيه سطر [[@echo setup ran with: %*]]، و [[fail.cmd]] فيه [[@echo failing & exit /b 3]]. وشغّل الـ ٦ سطور الأولى في [[pwsh]] وفي [[powershell]] وقارن نص الخطأ. وبعدين اعمل [[setup.iss]] بالطريقتين ([[utf8]] و [[utf8BOM]]) واقرا أول bytes بـ [[Format-Hex]].`,
          teach: R`## العَرَض

~~~text الحالة الحقيقية (Windows PowerShell 5.1)
The term 'D:\programming' is not recognized as the name of a cmdlet, function, script file, or operable program
~~~

الأمر كان [[D:\programming projects\app\setup.exe]]. والرسالة بتقول إن PowerShell دوّر على أمر **اسمه** [[D:\programming]]. يعني المسار اتقطع عند أول مسافة.

---

## المعمل

مسار فيه مسافة تحت فولدر المعمل، وبرنامجين صغيرين مكان الـ installer:

~~~powershell
New-Item -ItemType Directory 'programming projects\app' -Force | Out-Null
Set-Content 'programming projects\app\setup.cmd' '@echo setup ran with: %*'
Set-Content 'programming projects\app\fail.cmd' '@echo failing & exit /b 3'
~~~

[[%*]] في batch = كل الـ arguments اللي وصلت، فـ [[setup.cmd]] بيقولنا بالظبط استلم إيه. و [[exit /b 3]] بيخرج بكود 3.

---

## ١. نفس الخطأ في النسختين

~~~text .\programming projects\app\setup.cmd /VERYSILENT (اتشغّل فعلًا · PowerShell 7.7)
.\programming: The term '.\programming' is not recognized as a name of a cmdlet, function, script file, or executable program.
Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
~~~

~~~text اتشغّل فعلًا · نفس السطر في Windows PowerShell 5.1
.\programming : The term '.\programming' is not recognized as the name of a cmdlet, function, script file, or operable
program. Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:1 char:1
+ .\programming projects\app\setup.cmd /VERYSILENT
+ ~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (.\programming:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
~~~

| الحتة | بتقول إيه |
|---|---|
| [['.\programming']] | الاسم اللي PowerShell دوّر عليه. ده أول «كلمة» في السطر |
| [[~~~~~~~~~~~~~]] تحت [[.\programming]] في 5.1 | مكان الغلطة بالظبط: لحد المسافة |
| [[CommandNotFoundException]] | النوع: «ملقتش أمر بالاسم ده» |
| [[as a name of]] (7) و [[as the name of]] (5.1) | نفس الخطأ، الصياغة بس اتغيّرت بين النسخ |

القاعدة: لو الاسم في رسالة [[is not recognized]] **أقصر** من اللي كتبته، فيه مسافة قطعته.

وفي CMD نفس الغلطة بشكل تاني:

~~~text cmd /c "programming projects\app\setup.cmd /x"
'programming' is not recognized as an internal or external command,
operable program or batch file.
~~~

---

## ٢. «طب أحطه بين تنصيص»

~~~text '.\programming projects\app\setup.cmd' /VERYSILENT (اتشغّل فعلًا · PowerShell 7.7)
ParserError:
Line |
   1 |  '.\programming projects\app\setup.cmd' /VERYSILENT
     |                                          ~
     | You must provide a value expression following the '/' operator.
~~~

PowerShell عنده وضعين لقراية السطر: **وضع الأوامر** (أول حاجة اسم أمر والباقي arguments) و **وضع الـ expressions** (زي الحاسبة). أول ما السطر بيبدأ بنص بين تنصيص، بيدخل وضع الـ expressions: النص قيمة، و [[/]] قسمة، و [[VERYSILENT]] مش رقم. ومن غير الـ switch، السطر كان هيطبع المسار كنص بس ومش هيشغّل حاجة.

---

## ٣. الحل: [[&]]

~~~powershell
& '.\programming projects\app\setup.cmd' /VERYSILENT /SUPPRESSMSGBOXES /NORESTART
~~~

~~~text اتشغّل فعلًا · 7.7 و 5.1
setup ran with: /VERYSILENT /SUPPRESSMSGBOXES /NORESTART
~~~

[[&]] بيقول لـ PowerShell: «ارجع لوضع الأوامر، والأمر هو اللي في النص ده». والـ switches بعده وصلت كاملة.

وده اللي Tab بيعمله: اكتب [[.\prog]] ودوس Tab، هيكمّلها [[& '.\programming projects']] لوحده. ونفس الحكاية لو المسار في متغيّر:

~~~powershell
$exe = Join-Path $PWD 'programming projects\app\setup.cmd'
& $exe /a /b
~~~

~~~text اتشغّل فعلًا · 7.7 و 5.1
setup ran with: /a /b
~~~

---

## ٤. نجح ولا لأ؟ كود الخروج

~~~powershell
& '.\programming projects\app\fail.cmd'; "exit=$LASTEXITCODE"
$p = Start-Process -FilePath '.\programming projects\app\fail.cmd' -ArgumentList '/VERYSILENT' -Wait -PassThru -NoNewWindow; $p.ExitCode
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
failing
exit=3
failing
3
~~~

| الطريقة | إمتى |
|---|---|
| [[& $exe ...]] ثم [[$LASTEXITCODE]] | الأبسط. PowerShell بيستنى البرنامج يخلص (لو برنامج كونسول) |
| [[Start-Process -Wait -PassThru]] ثم [[.ExitCode]] | لو البرنامج GUI (installer غالبًا GUI، فـ [[&]] ممكن ميستناش)، أو عايز [[-Verb RunAs]] |

> installers كتير GUI: [[& setup.exe /VERYSILENT]] ممكن يرجع فورًا والتسطيب لسه شغّال في الخلفية. عشان كده في السكربتات [[Start-Process -Wait]] أضمن.

---

## ٥. Inno Setup: تسطيب صامت وملف [[.iss]] بالعربي

البرنامج في الحالة الحقيقية installer معمول بـ Inno Setup. الـ switches دي من وثائق Inno Setup («Setup Command Line Parameters»):

| الـ switch | بيعمل إيه |
|---|---|
| [[/SILENT]] | من غير أسئلة، بس شريط التقدّم ظاهر |
| [[/VERYSILENT]] | من غير أي نافذة خالص |
| [[/SUPPRESSMSGBOXES]] | أي رسالة كانت هتسأل، ياخد الإجابة الافتراضية بدل ما يستنى (لازم مع [[/VERYSILENT]] عشان التسطيب ميعلقش على سؤال محدش شايفه) |
| [[/NORESTART]] | ميعملش restart حتى لو محتاج |
| [[/LOG="C:\lab\setup.log"]] | يكتب لوج التسطيب في الملف ده |
| [[/DIR="C:\Program Files\Lab"]] | فولدر التسطيب |

~~~powershell
$p = Start-Process -FilePath 'D:\downloads\lab tool\setup.exe' -ArgumentList '/VERYSILENT','/SUPPRESSMSGBOXES','/NORESTART','/LOG="C:\lab\setup.log"' -Wait -PassThru
$p.ExitCode
~~~

(ده من الوثائق، مفيش installer حقيقي اتسطّب هنا.) ولو انت اللي **بتعمل** الـ installer: Inno Setup بيتسطّب بـ [[winget install --id JRSoftware.InnoSetup -e]]، والسكربت بتاعه ملف [[.iss]]. ولو فيه عربي (اسم البرنامج أو رسايل)، الوثائق بتقول إن الملف يتحفظ UTF-8 **مع BOM**، وإلا الكلام يطلع حروف غريبة. اتأكد بنفسك:

~~~powershell
Set-Content setup.iss '[Setup]', 'AppName=أداة المعمل' -Encoding utf8
Format-Hex setup.iss | Select-Object -First 1
Set-Content setup.iss '[Setup]', 'AppName=أداة المعمل' -Encoding utf8BOM
Format-Hex setup.iss | Select-Object -First 1
~~~

~~~text اتشغّل فعلًا (PowerShell 7.7، أول سطر من كل Format-Hex)
0000000000000000 5B 53 65 74 75 70 5D 0D 0A 41 70 70 4E 61 6D 65 [Setup]��AppName
0000000000000000 EF BB BF 5B 53 65 74 75 70 5D 0D 0A 41 70 70 4E ï»¿[Setup]��AppN
~~~

[[EF BB BF]] هي الـ BOM. وفي 5.1 [[-Encoding UTF8]] بيكتبها لوحده (اتجرّب: [[239 187 191]]). الفرق بين النسختين مشروح في درس «لوج UTF-16».

---

## البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تنقل البرنامج لفولدر من غير مسافات | [[C:\Program Files]] نفسه فيه مسافة، ومش هتنقل كل حاجة |
| المسار القصير [[PROGRA~1]] (8.3) | ممكن يكون مقفول على الديسك ([[fsutil 8dot3name]])، وصعب تقراه |
| [[cmd /c "..."]] كل مرة | طبقة تنصيص زيادة، وأي [[%]] أو [[&]] في المسار يعمل مشكلة تانية |
| [[Invoke-Expression "$path /VERYSILENT"]] | بيرجع لنفس المشكلة (النص بيتقسم تاني) وكمان خطر لو المسار جاي من بره |

---

## متتكررش

- أي مسار في سكربت: في متغيّر، وبين تنصيص، وقبله [[&]] أو في [[Start-Process -FilePath]].
- خلّي Tab يكمّل المسارات: هو بيحط التنصيص و [[&]] صح.
- بعد أي تسطيب في سكربت: [[ExitCode]] أو [[$LASTEXITCODE]]، ولوج التسطيب.

---

## الخلاصة

| الموقف | اكتب |
|---|---|
| مسار فيه مسافة في PowerShell | [[& 'C:\path with space\app.exe' args]] |
| في متغيّر | [[& $exe args]] |
| محتاج تستنى / GUI | [[Start-Process -FilePath ... -ArgumentList ... -Wait -PassThru]] |
| في CMD | [["C:\path with space\app.exe" args]] |
| تسطيب Inno صامت | [[/VERYSILENT /SUPPRESSMSGBOXES /NORESTART]] |
| [[.iss]] بالعربي | [[-Encoding utf8BOM]] (7) أو [[-Encoding UTF8]] (5.1) |`,
          deep: {
            why: R`ويندوز مليان مسافات في المسارات: [[Program Files]]، وأسامي فولدرات المستخدمين، و OneDrive. وأي أداة بتكتبها هتتنقل لمسار فيه مسافة. والخطأ مضلل: بيقول «الأمر مش موجود» والأمر موجود، المسار بس اتقطع.`,
            how: R`PowerShell بيقرا كل سطر في وضع من اتنين: argument mode لو أول حاجة اسم (فالمسافات بتفصل الكلمات)، و expression mode لو أول حاجة رقم أو نص بين تنصيص أو متغيّر (فـ [[/]] قسمة و [[-]] طرح). و [[&]] بياخد قيمة (نص أو scriptblock أو CommandInfo) ويشغّلها كأمر في argument mode. و [[$LASTEXITCODE]] بيتحط بعد أي برنامج خارجي (exe أو cmd أو bat)، لكن مش بعد cmdlet. وفي Inno Setup، [[/SUPPRESSMSGBOXES]] بيأثر على رسايل [[MsgBox]] في السكربت والرسايل العادية.`,
            when: R`كل ما تشغّل برنامج من سكربت: installers، وأدوات في [[Program Files]]، وبرامج في فولدر مشروع اسمه فيه مسافة. وكل ما تشوف [[is not recognized]] والاسم في الرسالة أقصر من اللي كتبته.`,
            mistakes: R`تحط المسار بين تنصيص من غير [[&]] فيتطبع كنص أو يطلع [[ParserError]]. وتستخدم [[&]] مع المسار والـ arguments كلهم في نص واحد ([[& "setup.exe /VERYSILENT"]]) فيدوّر على ملف اسمه كده. وتشغّل installer GUI بـ [[&]] وتفتكر إنه خلص. وتنسى [[/SUPPRESSMSGBOXES]] فالتسطيب يعلق على سؤال مش ظاهر. وتحفظ [[.iss]] بالعربي من غير BOM.`
          },
          sol: R`في PowerShell 7.7: [[.\programming: The term '.\programming' is not recognized as a name of a cmdlet, function, script file, or executable program.]] وفي 5.1: [[.\programming : The term '.\programming' is not recognized as the name of a cmdlet, function, script file, or operable program.]] مع [[CommandNotFoundException]]. والتنصيص من غير [[&]] في 7: [[You must provide a value expression following the '/' operator.]] وفي CMD من غير تنصيص: [['programming' is not recognized as an internal or external command,]].

[[& '...\setup.cmd' /VERYSILENT /SUPPRESSMSGBOXES /NORESTART]] طبع [[setup ran with: /VERYSILENT /SUPPRESSMSGBOXES /NORESTART]] في النسختين، و [[fail.cmd]] رجّع [[exit=3]] بـ [[&]] وبـ [[Start-Process]]. و [[Format-Hex]] على [[setup.iss]]: من غير BOM أوله [[5B 53]]، وبـ [[utf8BOM]] أوله [[EF BB BF]].

اتجرّب في فولدر معمل تحت [[%TEMP%]] على ويندوز 11 (PowerShell 7.7 و 5.1). switches بتاعة Inno Setup و [[winget install --id JRSoftware.InnoSetup -e]] وقاعدة الـ BOM من وثائق Inno Setup، ومفيش installer اتسطّب.`,
          practice: [
            { lvl: 'سريع', t: R`اقرا الرسالة دي وقول المسار الأصلي كان بيبدأ بإيه، والكلمة اللي بعد المسافة: [[The term 'C:\Users\Mona\My' is not recognized as the name of a cmdlet]].`, done: R`المسار كان بيبدأ بـ [[C:\Users\Mona\My]] وبعده مسافة (غالبًا [[My Tools]] أو [[My Documents]])، وكتبت الأمر الصح بـ [[&]] والتنصيص.`, sol: R`**القراية:** الاسم اللي بين التنصيص في الرسالة هو اللي PowerShell دوّر عليه كأمر: [[C:\Users\Mona\My]]. ده **أقصر** من أي مسار حقيقي، فمعناه إن السطر اتقطع عند أول مسافة. يعني المسار الأصلي بيبدأ بـ [[C:\Users\Mona\My]]، وبعدها مسافة، وبعدها كلمة زي [[Tools]] أو [[Documents]].

**جرّبتها في المعمل** بفولدر اسمه [[My Tools]] وجواه سكربت صغير. السطر الغلط اتشغّل جوه [[Invoke-Expression]] عشان الخطأ يتمسك ويتطبع:

~~~powershell
New-Item -ItemType Directory 'My Tools' -Force | Out-Null
Set-Content 'My Tools\hello.ps1' "'hello from My Tools'"
$p = Join-Path $PWD 'My Tools\hello.ps1'
'--- من غير تنصيص'
try { Invoke-Expression $p } catch { $_.Exception.Message }
'--- بـ & والتنصيص'
& $p
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
--- من غير تنصيص
The term 'C:\Users\student\lab\My' is not recognized as a name of a cmdlet, function, script file, or executable program.
Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
--- بـ & والتنصيص
hello from My Tools
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1 (أول سطر بس اللي اختلف)
The term 'C:\Users\student\lab\My' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
~~~

نفس شكل رسالة التمرين بالظبط: [[...\My]] وبس. والأمر الصح لمسار Mona:

~~~powershell
& 'C:\Users\Mona\My Tools\hello.ps1'
~~~

**ليه بيشتغل:** التنصيص بيخلي المسار كله قيمة واحدة، و [[&]] بيقول «شغّل القيمة دي كأمر». ولو المسار في متغيّر ([[$p]]) يبقى [[& $p]] من غير تنصيص زيادة، لأن المتغيّر قيمة واحدة أصلًا.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: إيه ناتج كل سطر؟ (أ) [['.\programming projects\app\setup.cmd']] لوحده، (ب) [[& '.\programming projects\app\setup.cmd /x']]، (ج) [[& '.\programming projects\app\setup.cmd' '/x y']]. وبعدين شغّلهم.`, done: R`(أ) بيطبع المسار كنص ومبيشغّلش حاجة، (ب) خطأ لأن [[&]] بيدوّر على ملف اسمه كله بالـ [[/x]]، (ج) بيطبع [[setup ran with: "/x y"]] لأن الـ argument فيه مسافة فاتبعت بتنصيص. والتلاتة طابقوا توقعك أو كتبت ليه لأ.`, sol: R`**التوقع قبل التشغيل:**

- (أ) السطر بيبدأ بنص بين تنصيص، فده expression mode: النص بيتطبع زي ما هو، ومفيش حاجة بتشتغل.
- (ب) [[&]] بياخد النص **كله** كاسم أمر، بالـ [[ /x]] اللي جواه. ومفيش ملف اسمه كده، فخطأ [[is not recognized]].
- (ج) المسار لوحده بين تنصيص، والـ argument لوحده بين تنصيص. الـ argument فيه مسافة، فـ PowerShell هيبعته للبرنامج جوه [["..."]] عشان يوصل كلمة واحدة.

~~~powershell
'--- (أ)'
'.\programming projects\app\setup.cmd'
'--- (ب)'
try { & '.\programming projects\app\setup.cmd /x' } catch { $_.Exception.Message }
'--- (ج)'
& '.\programming projects\app\setup.cmd' '/x y'
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
--- (أ)
.\programming projects\app\setup.cmd
--- (ب)
The term '.\programming projects\app\setup.cmd /x' is not recognized as a name of a cmdlet, function, script file, or executable program.
Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
--- (ج)
setup ran with: "/x y"
~~~

في 5.1 نفس الناتج، والفرق الوحيد صياغة (ب): [[as the name of a cmdlet, function, script file, or operable program.]]

**اللي تاخده:**

- (أ) هي أخطر واحدة: مفيش خطأ خالص، والسكربت يكمل وانت فاكر إن البرنامج اشتغل.
- في (ب) شوف الاسم في الرسالة: فيه [[ /x]] في آخره. يعني [[&]] اعتبر السطر كله اسم ملف. الـ arguments لازم تبقى **بره** النص.
- في (ج) التنصيص المزدوج حول [["/x y"]] حطّه PowerShell نفسه وهو بيبني سطر الأوامر للبرنامج. ده الصح: من غيره البرنامج كان هيستلم argumentين [[/x]] و [[y]].` },
            { lvl: 'تطبيق', t: R`صلّح السكربت ده اللي بيسطّب أداة: [[$setup = "C:\Users\Public\lab tools\setup.exe"; $setup /VERYSILENT; if ($?) { "installed" }]]. فيه ٣ مشاكل.`, done: R`لقيت: [[$setup /VERYSILENT]] قسمة مش تشغيل (محتاج [[&]] أو [[Start-Process]])، والـ installer GUI فلازم [[-Wait]]، و [[$?]] مش كفاية: الصح [[ExitCode]] يساوي 0. والنسخة الجديدة بتطبع [[installed]] بس لما الكود 0.`, sol: R`**المشاكل التلاتة:**

1. [[$setup /VERYSILENT]]: السطر بيبدأ بمتغيّر، فده expression mode، و [[/]] قسمة. ودي مش مشكلة وقت التشغيل: PowerShell بيرفض الملف **كله** قبل ما يشغّل أي سطر ([[ParserError]]).
2. الـ installer GUI، فحتى لو اتشغّل بـ [[&]]، PowerShell مش هيستناه، والسكربت هيكمل والتسطيب لسه شغّال.
3. [[$?]] بيقول «نجح ولا لأ» بس، مش الكود. Inno Setup بيرجع أكواد مختلفة لأسباب مختلفة (الوثائق: 0 نجح، 2 أو 5 المستخدم لغى، 3 أو 4 خطأ، 8 محتاج restart)، وانت محتاج تعرف أنهي واحد. وكمان [[Start-Process]] من غير [[-Wait]] بيخلّي [[$?]] [[True]] أول ما البرنامج **يبدأ**.

**جرّبت السطر الأصلي** في ملف لوحده (لأنه بيوقّف الملف كله)، و [[setup.cmd]] مكان [[setup.exe]]:

~~~powershell
Set-Content .\orig.ps1 '$setup = Join-Path $PWD "lab tools\setup.cmd"; $setup /VERYSILENT; if ($?) { "installed" }' -Encoding utf8
pwsh -NoProfile -File .\orig.ps1
"exit=$LASTEXITCODE"
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
ParserError: C:\Users\student\lab\orig.ps1:1
Line |
   1 |  $setup = Join-Path $PWD "lab tools\setup.cmd"; $setup /VERYSILENT; if …
     |                                                         ~
     | You must provide a value expression following the '/' operator.

exit=1
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1 (powershell -NoProfile -File .\orig.ps1)
At C:\Users\student\lab\orig.ps1:1 char:56
+ $setup = Join-Path $PWD "lab tools\setup.cmd"; $setup /VERYSILENT; if ...
+                                                        ~
You must provide a value expression following the '/' operator.
At C:\Users\student\lab\orig.ps1:1 char:56
+ ... up = Join-Path $PWD "lab tools\setup.cmd"; $setup /VERYSILENT; if ($? ...
+                                                        ~~~~~~~~~~
Unexpected token 'VERYSILENT' in expression or statement.
    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : ExpectedValueExpression
 
exit=1
~~~

ولا كلمة [[installed]] ولا تشغيل: السطر الأول نفسه ([[$setup = ...]]) مااتنفذش.

**وبالنسبة لـ [[$?]]،** قسته على [[fail.cmd]] (بيخرج بـ 3):

~~~powershell
$setup = Join-Path $PWD 'lab tools\fail.cmd'
& $setup /VERYSILENT; "بعد & : $__bt$?=$?  LASTEXITCODE=$LASTEXITCODE"
Start-Process -FilePath $setup -ArgumentList '/VERYSILENT' -NoNewWindow; "بعد Start-Process من غير -Wait: $__bt$?=$?"
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و 5.1 (نفس الناتج)
failing 
بعد & : $?=False  LASTEXITCODE=3
بعد Start-Process من غير -Wait: $?=True
failing
~~~

[[$?]] بعد [[&]] قال [[False]] صح، بس من غير الرقم. وبعد [[Start-Process]] قال [[True]] والبرنامج لسه بيفشل بعده (السطر [[failing]] الأخير طلع **بعد** الرسالة).

**النسخة المصلّحة** (اتجرّبت على [[setup.cmd]] اللي بيخرج بـ 0 و [[fail.cmd]] اللي بيخرج بـ 3):

~~~powershell
foreach ($f in 'setup.cmd', 'fail.cmd') {
    $setup = Join-Path $PWD "lab tools\$f"
    $p = Start-Process -FilePath $setup -ArgumentList '/VERYSILENT' -Wait -PassThru -NoNewWindow
    if ($p.ExitCode -eq 0) { 'installed' } else { "فشل: كود $($p.ExitCode)" }
}
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و 5.1 (نفس الناتج)
setup ran with: /VERYSILENT
installed
failing 
فشل: كود 3
~~~

في السكربت الحقيقي غيّر [[$setup]] لـ [[C:\Users\Public\lab tools\setup.exe]] وشيل [[-NoNewWindow]] (الـ installer GUI أصلًا). [[-FilePath]] منفصل عن [[-ArgumentList]] فالمسافة مش مشكلة، و [[-Wait]] بيستنى، و [[-PassThru]] بيرجّع الـ object اللي فيه [[ExitCode]].` },
            { lvl: 'تطبيق', t: R`ابني [[Install-Quiet]]: function بتاخد [[-Path]] (فيه مسافة عادي) و [[-Log]]، وبتشغّل installer Inno بالـ ٤ switches و [[/LOG]]، وترجّع [[ExitCode]]، وترمي خطأ واضح لو الملف مش موجود. جرّبها على [[setup.cmd]] و [[fail.cmd]] بتوع المعمل.`, done: R`على [[setup.cmd]] رجّعت 0 والـ arguments اللي اتطبعت فيها [[/LOG=]] بالمسار كامل، وعلى [[fail.cmd]] رجّعت 3، وعلى مسار غلط طلع خطأ فيه المسار نفسه قبل ما يشغّل حاجة.`, sol: R`~~~powershell Install-Quiet.ps1
function Install-Quiet {
    param(
        [Parameter(Mandatory)][string]$Path,
        [Parameter(Mandatory)][string]$Log
    )
    if (-not (Test-Path -LiteralPath $Path -PathType Leaf)) {
        throw "الـ installer مش موجود: '$Path'"
    }
    $full = (Resolve-Path -LiteralPath $Path).Path
    # مش [IO.Path]::GetFullPath: ده بيحسب من فولدر البروسيس، مش من $PWD بتاع PowerShell
    $logFull = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($Log)
    $argLine = "/VERYSILENT /SUPPRESSMSGBOXES /NORESTART /SP- /LOG=$__bt"$logFull$__bt""
    $p = Start-Process -FilePath $full -ArgumentList $argLine -Wait -PassThru -NoNewWindow
    $p.ExitCode
}
~~~

**سطر سطر:**

- [[Test-Path -LiteralPath $Path -PathType Leaf]]: يتأكد إن الملف موجود وإنه ملف مش فولدر، **قبل** ما يشغّل حاجة. و [[-LiteralPath]] عشان لو في الاسم [[[ ]]] ميتفهمش wildcard.
- [[throw "... '$Path'"]]: الرسالة فيها المسار نفسه بين تنصيص، فتشوف على طول لو فيه غلطة إملائية أو مسافة زيادة.
- [[Resolve-Path]]: يحوّل [[.\programming projects\...]] لمسار كامل، عشان [[Start-Process]] ميعتمدش على الفولدر الحالي.
- [[$Log]] مش لازم يكون موجود (الـ installer هو اللي هيعمله)، فـ [[Resolve-Path]] هيفشل عليه. عشان كده [[GetUnresolvedProviderPathFromPSPath]]: بيكمّل المسار من [[$PWD]] بتاع PowerShell من غير ما يشترط إن الملف موجود.
- [[/LOG=$__bt"$logFull$__bt"]]: المسار بين تنصيص مزدوج جوه سطر الـ arguments، لأن [[my logs]] فيه مسافة. والـ backtick قبل [["]] بيحطه جوه النص.
- [[-Wait -PassThru]] ثم [[$p.ExitCode]]: يستنى ويرجّع الكود.

**فخ وقعت فيه وأنا بجرّب:** أول نسخة كانت [[[IO.Path]::GetFullPath($Log)]]. ودي .NET، بتكمّل المسار من الفولدر الحالي **للبروسيس**، مش من [[$PWD]] بتاع PowerShell (الاتنين بيختلفوا لما تعمل [[cd]] جوه PowerShell). فاللوج كان رايح لفولدر تاني خالص غير المعمل. القاعدة: أي مسار نسبي هتديه لـ .NET أو لبرنامج خارجي، كمّله الأول بأمر PowerShell.

**الاستخدام في المعمل:**

~~~powershell
. .\Install-Quiet.ps1
'--- setup.cmd'
$code = Install-Quiet -Path '.\programming projects\app\setup.cmd' -Log '.\my logs\setup.log'
"رجّعت: $code"
'--- fail.cmd'
$code = Install-Quiet -Path '.\programming projects\app\fail.cmd' -Log '.\my logs\fail.log'
"رجّعت: $code"
'--- مسار غلط'
try { Install-Quiet -Path '.\programming projects\app\setupp.cmd' -Log '.\my logs\x.log' } catch { $_.Exception.Message }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و 5.1 (نفس الناتج)
--- setup.cmd
setup ran with: /VERYSILENT /SUPPRESSMSGBOXES /NORESTART /SP- /LOG="C:\Users\student\lab\my logs\setup.log"
رجّعت: 0
--- fail.cmd
failing 
رجّعت: 3
--- مسار غلط
الـ installer مش موجود: '.\programming projects\app\setupp.cmd'
~~~

[[setup.cmd]] بيطبع الـ arguments اللي وصلته، فتشوف إن [[/LOG=]] وصل بالمسار كامل وبين تنصيص. و [[/SP-]] (من وثائق Inno Setup) بيلغي سؤال «This will install... Do you wish to continue?» اللي بيظهر قبل التسطيب. ده كله اتجرّب على [[.cmd]] بيقلّد الـ installer؛ مفيش installer Inno حقيقي اتسطّب.` },
            { lvl: 'تحدي', t: R`قارن: اعمل [[a.iss]] بالعربي بـ [[-Encoding utf8]] و [[b.iss]] بـ [[utf8BOM]]، واقراهم في Windows PowerShell 5.1 بـ [[Get-Content]] من غير [[-Encoding]]. إيه اللي اتقري في كل واحد؟ وده بيقول إيه عن برامج ويندوز القديمة (زي compiler بتاع Inno)؟`, done: R`5.1 قرا [[b.iss]] صح، وقرا [[a.iss]] حروف غريبة (زي [[Ø£Ø¯Ø§Ø©]]) لأنه من غير BOM بيفترض ترميز ANSI، وكتبت إن البرامج القديمة على ويندوز بتعتمد على الـ BOM عشان تعرف إنه UTF-8.`, sol: R`~~~powershell
Set-Content .\a.iss '[Setup]', 'AppName=أداة المعمل' -Encoding utf8
Set-Content .\b.iss '[Setup]', 'AppName=أداة المعمل' -Encoding utf8BOM
'--- أول bytes'
foreach ($f in 'a.iss', 'b.iss') { '{0}: {1}' -f $f, (([IO.File]::ReadAllBytes("$PWD\$f")[0..3] | ForEach-Object { $_.ToString('X2') }) -join ' ') }
'--- 5.1 بيقرا من غير -Encoding'
powershell -NoProfile -Command "[Console]::OutputEncoding = [Text.Encoding]::UTF8; 'a.iss: ' + (Get-Content .\a.iss)[1]; 'b.iss: ' + (Get-Content .\b.iss)[1]"
'--- نفس bytes الـ a.iss لو اتقرت بـ ANSI بتاع جهاز إنجليزي (1252) أو عربي (1256)'
$bytes = [IO.File]::ReadAllBytes("$PWD\a.iss")
'1252: ' + ([Text.Encoding]::GetEncoding(1252).GetString($bytes) -split "$__btr?$__btn")[1]
'1256: ' + ([Text.Encoding]::GetEncoding(1256).GetString($bytes) -split "$__btr?$__btn")[1]
"الـ ANSI code page بتاع الجهاز ده: $(powershell -NoProfile -Command '[Text.Encoding]::Default.CodePage')"
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (والقراية التانية من جوه 5.1)
--- أول bytes
a.iss: 5B 53 65 74
b.iss: EF BB BF 5B
--- 5.1 بيقرا من غير -Encoding
a.iss: AppName=أداة المعمل
b.iss: AppName=أداة المعمل
--- نفس bytes الـ a.iss لو اتقرت بـ ANSI بتاع جهاز إنجليزي (1252) أو عربي (1256)
1252: AppName=Ø£Ø¯Ø§Ø© Ø§Ù„Ù…Ø¹Ù…Ù„
1256: AppName=ط£ط¯ط§ط© ط§ظ„ظ…ط¹ظ…ظ„
الـ ANSI code page بتاع الجهاز ده: 65001
~~~

**المفاجأة:** 5.1 قرا الاتنين صح على الجهاز ده. والسبب في آخر سطر: الـ ANSI code page بتاعه 65001، يعني UTF-8. ده بيحصل لما تكون علامة «Beta: Use Unicode UTF-8 for worldwide language support» متعلّمة في إعدادات اللغة. وده **مش** الوضع العادي.

**على جهاز عادي** الـ ANSI code page بيبقى 1252 (ويندوز إنجليزي) أو 1256 (ويندوز عربي). 5.1 والبرامج القديمة، لما بتلاقي ملف من غير BOM، بتقراه بالـ code page ده. السطرين [[1252]] و [[1256]] فوق هما نفس bytes الملف [[a.iss]] مقرية بالطريقة دي:

- [[Ø£Ø¯Ø§Ø©]] على جهاز إنجليزي.
- [[ط£ط¯ط§ط©]] على جهاز عربي (حروف عربي، بس غلط).

أما [[b.iss]] فأوله [[EF BB BF]]، فأي برنامج بيشوفها بيعرف إنه UTF-8 وبيقراه صح على أي جهاز.

**اللي ده بيقوله عن البرامج القديمة:** البرنامج اللي بيقرا ملف من غير BOM بيخمّن الترميز من إعدادات الجهاز، فنفس الملف يطلع صح عندك وغلط عند غيرك. عشان كده وثائق Inno Setup بتطلب UTF-8 **مع BOM** لملفات [[.iss]] اللي فيها غير إنجليزي: الـ BOM بيشيل التخمين. ومتحكمش إن ملفك سليم من تجربة على جهازك لوحده.` },
            { lvl: 'تحدي', t: R`دوّر بنفسك: من [[Get-Help about_Operators]] (قسم Call operator) و [[Get-Help about_Parsing]]، اكتب جملتين: إمتى PowerShell بيدخل argument mode وإمتى expression mode، ومثال لكل واحد من المعمل.`, done: R`كتبت إن السطر اللي أوله اسم أمر أو [[&]] أو [[.]] بيبقى argument mode، واللي أوله رقم أو نص بين تنصيص أو [[$]] بيبقى expression mode، ومثالين من المعمل بنتيجتهم.`, sol: R`**ملحوظة:** [[Get-Help about_Parsing]] و [[Get-Help about_Operators]] رجّعوا [[Get-Help could not find about_Parsing in a help file in this session.]] في النسختين، لأن الـ help مش متسطّب على الجهاز. [[Update-Help]] كان هيسطّبه، بس ده بيغيّر في الجهاز، فاتقرت الصفحتين نفسهم على learn.microsoft.com ([[Get-Help about_Parsing -Online]] بيفتحهم).

**الجملتين (من about_Parsing):**

1. PowerShell بيحاول يقرا السطر كـ **expression** الأول. لو أول حاجة نص بين تنصيص، أو رقم، أو متغيّر ([[$]])، أو operator، يفضل في expression mode: النص قيمة، و [[+]] و [[/]] و [[*]] حساب.
2. لو أول حاجة اسم أمر (cmdlet أو function أو برنامج)، أو [[&]] أو [[.]] قبل القيمة، يدخل **argument mode**: كل كلمة مفصولة بمسافة argument، والكلام من غير تنصيص بيتعامل كنص.

**المثالين من المعمل** (اتشغّلوا في 7.7 و 5.1 وطلعوا نفس الناتج):

~~~powershell
'--- expression mode (أول حاجة رقم أو نص أو $)'
2 + 2
'.\programming projects\app\setup.cmd'
$x = 5; $x * 2
'--- argument mode (أول حاجة اسم أمر أو & أو .)'
Write-Output 2 + 2
& '.\programming projects\app\setup.cmd' 2 + 2
Write-Output $x * 2
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و 5.1 (نفس الناتج)
--- expression mode (أول حاجة رقم أو نص أو $)
4
.\programming projects\app\setup.cmd
10
--- argument mode (أول حاجة اسم أمر أو & أو .)
2
+
2
setup ran with: 2 + 2
5
*
2
~~~

- [[2 + 2]] لوحده حساب = 4. و [[Write-Output 2 + 2]] تلات arguments: [[2]] و [[+]] و [[2]].
- النص بين تنصيص لوحده بيتطبع. وبـ [[&]] قدامه بيتشغّل، والـ [[2 + 2]] بعده وصلت للبرنامج نص.
- [[$x]] جوه argument mode بيتحسب (5)، بس [[*]] بعده مبقاش ضرب.

ده بالظبط اللي حصل في الدرس: [['...setup.cmd' /VERYSILENT]] بدأ بنص، فدخل expression mode، و [[/]] بقت قسمة. و [[&]] رجّع السطر لـ argument mode.` },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`New-Item -ItemType Directory 'programming projects\app' -Force | Out-Null
Set-Content 'programming projects\app\setup.cmd' '@echo setup ran with: %*'
Set-Content 'programming projects\app\fail.cmd' '@echo failing & exit /b 3'
try { Invoke-Expression ".\programming projects\app\setup.cmd /VERYSILENT" } catch { $_.Exception.Message.Split([char]10)[0] }
& '.\programming projects\app\setup.cmd' /VERYSILENT /SUPPRESSMSGBOXES /NORESTART
& '.\programming projects\app\fail.cmd' | Out-Null; "exit=$LASTEXITCODE"
$p = Start-Process -FilePath '.\programming projects\app\fail.cmd' -Wait -PassThru -NoNewWindow; "start-process exit=$($p.ExitCode)"
Set-Content setup.iss '[Setup]' -Encoding utf8BOM
([IO.File]::ReadAllBytes("$PWD\setup.iss")[0..2] | ForEach-Object { '{0:X2}' -f $_ }) -join ' '`, expect: [R`The term '.\programming' is not recognized`, R`setup ran with: /VERYSILENT /SUPPRESSMSGBOXES /NORESTART`, R`exit=3`, R`start-process exit=3`, R`EF BB BF`] },
            { os: [R`windows`], sh: R`powershell`, run: R`New-Item -ItemType Directory 'programming projects\app' -Force | Out-Null
Set-Content 'programming projects\app\setup.cmd' '@echo setup ran with: %*'
try { Invoke-Expression ".\programming projects\app\setup.cmd /VERYSILENT" } catch { $_.Exception.Message.Split([char]10)[0] }
& '.\programming projects\app\setup.cmd' /VERYSILENT
Set-Content s51.iss '[Setup]' -Encoding UTF8
(Get-Content s51.iss -Encoding Byte -TotalCount 3) -join ' '`, expect: [R`The term '.\programming' is not recognized as the name of a cmdlet`, R`setup ran with: /VERYSILENT`, R`239 187 191`] },
          ],
        },
        {
          cmd: "لوج UTF-16",
          pre: ["ps/Set-Content / Add-Content", "ps/Select-String", "bash/grep", "bash/file / stat"],
          ref: [
            { t: "Microsoft Learn: about_Character_Encoding", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_character_encoding" },
            { t: "Microsoft Learn: Out-File", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/out-file" },
            { t: "Microsoft Learn: about_Redirection", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_redirection" },
            { t: "Microsoft Learn: Format-Hex", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/format-hex" },
            { t: "Microsoft Learn: Select-String", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/select-string" },
            { t: "Microsoft Learn: Add-Content", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/add-content" },
            { t: ".NET: Environment.GetFolderPath", url: "https://learn.microsoft.com/en-us/dotnet/api/system.environment.getfolderpath" },
            { t: "Microsoft Support: Back up your folders with OneDrive", url: "https://support.microsoft.com/en-us/office/back-up-your-folders-with-onedrive-d61a7930-a6fb-4b95-b28a-6552e77c3057" },
          ],
          title: "لوج اتكتب بـ > في PowerShell 5.1: grep مش شايفه، و Desktop مش في المكان اللي فاكره",
          learn: R`تعرف إن [[>]] و [[Out-File]] في 5.1 بيكتبوا UTF-16 من أول bytes في الملف، وتقراه من Git Bash بـ [[iconv]]، وتكتب لوجات UTF-8 من الأول، وتجيب مسار سطح المكتب الحقيقي لما يكون اتنقل لـ OneDrive.`,
          out: R`[[file run.log]] بيقول [[UTF-16, little-endian]]، و [[grep ERROR run.log]] بيرجع 1 من غير ولا كلمة، و [[iconv -f UTF-16 -t UTF-8 run.log | tr -d '\r' | grep ERROR]] بيلاقيه.`,
          desc: R`سكربت بيشتغل بـ [[powershell]] (5.1) بيكتب لوجه بـ [[>]]، وبعدين من Git Bash عملت [[grep ERROR run.log]]: مفيش ناتج خالص، ولا حتى [[Binary file matches]]، وكود الخروج 1 كأن الكلمة مش موجودة. وفي محرر الكود الملف شكله عادي.

السبب: [[>]] في Windows PowerShell 5.1 هو [[Out-File]]، وترميزه الافتراضي **UTF-16LE**: كل حرف إنجليزي بياخد ٢ byte (الحرف وبعده صفر). فـ [[ERROR]] على الديسك [[E\0R\0R\0O\0R\0]]، و [[grep]] بيدوّر على [[ERROR]] ورا بعض فملقاهوش. الحل للقراية: [[iconv -f UTF-16 -t UTF-8]]. والحل الحقيقي: اكتب UTF-8 من الأول ([[-Encoding UTF8]] أو PowerShell 7 اللي [[>]] فيه UTF-8).

وفي نفس الحالة غلطة تانية: [[Out-File]] لـ [[$HOME\Desktop\x.json]] رجّع [[Could not find a part of the path]]، لأن سطح المكتب اتنقل لـ OneDrive. المسار الحقيقي من [[[Environment]::GetFolderPath('Desktop')]].`,
          example: R`# Windows (PowerShell):
powershell -NoProfile -Command "'connected to 203.0.113.9','ERROR route add failed' > run.log"
Format-Hex run.log | Select-Object -First 1
pwsh -NoProfile -Command "'ERROR route add failed' > run7.log"; Format-Hex run7.log | Select-Object -First 1
'x' | Out-File "$HOME\Desktop\x.json"
[Environment]::GetFolderPath('Desktop')
# Git Bash (Windows):
file run.log run7.log
grep ERROR run.log; echo "exit=$?"
iconv -f UTF-16 -t UTF-8 run.log | tr -d '\r' | grep ERROR`,
          lines: [
            R`اكتب لوج بـ [[>]] من Windows PowerShell 5.1 (زي ما السكربت الحقيقي كان بيتشغّل).`,
            R`اقرا أول ١٦ byte: [[FF FE]] في الأول (BOM بتاع UTF-16LE) وبعدها كل حرف وجنبه [[00]].`,
            R`نفس الحكاية من PowerShell 7: [[>]] هنا UTF-8 من غير BOM، فأول bytes هي الحروف نفسها.`,
            R`المسار اللي «المفروض» فيه سطح المكتب. على جهاز سطح مكتبه في OneDrive، الفولدر ده مش موجود: [[Could not find a part of the path]].`,
            R`اسأل ويندوز عن المسار الحقيقي لسطح المكتب (بيقرا إعداد الـ Shell Folders، فبيعرف لو اتنقل).`,
            R`من Git Bash: [[file]] بيقرا أول bytes ويقول نوع الملف: [[Unicode text, UTF-16, little-endian text]] للأول و [[ASCII text]] للتاني.`,
            R`[[grep]] العادي على ملف UTF-16: مفيش ناتج ولا رسالة، و [[$?]] = 1 (ملقاش). ده أخطر من الخطأ: بيقولك «مفيش ERROR» وفيه.`,
            R`حوّل الترميز في الطريق: [[iconv -f UTF-16 -t UTF-8]] من UTF-16 لـ UTF-8 (وبيشيل الـ BOM)، و [[tr -d '\r']] يشيل [[\r]] بتاع ويندوز، وبعدين [[grep]] عادي.`,
          ],
          try: R`في فولدر المعمل: اكتب [[run.log]] من [[powershell]] بـ [[>]] و [[run7.log]] من [[pwsh]]، وقارن [[Format-Hex]] و [[(Get-Item run.log).Length]] للاتنين. وبعدين من Git Bash جرّب [[grep]] و [[grep -a]] و [[iconv]]. وفي الآخر شوف [[Test-Path "$HOME\Desktop"]] و [[[Environment]::GetFolderPath('Desktop')]] على جهازك.`,
          teach: R`## العَرَض

سكربت الأداة بيتشغّل بـ [[powershell -File]] (5.1) وبيكتب [[run.log]] بـ [[>]]. ومن Git Bash:

~~~text اتشغّل فعلًا · Git Bash: grep ERROR run.log; echo "exit=$?"
exit=1
~~~

لا سطر، ولا [[Binary file matches]]، ولا خطأ. والملف فيه [[ERROR route add failed]] فعلًا (فاتح في VS Code قدامك).

---

## ١. الملف ده إيه؟ اسأل الـ bytes

~~~powershell
powershell -NoProfile -Command "'connected to 203.0.113.9','ERROR route add failed','done' > run.log"
pwsh -NoProfile -Command "'connected to 203.0.113.9','ERROR route add failed' > run7.log"
~~~

~~~text اتشغّل فعلًا · أول bytes والحجم (اتقرت بـ [IO.File]::ReadAllBytes)
run.log  : FF FE 63 00 6F 00  size=114
run7.log : 63 6F 6E 6E 65 63  size=50
~~~

| الـ bytes | معناها |
|---|---|
| [[FF FE]] | BOM بتاع UTF-16 little-endian: «الملف ده UTF-16، والـ byte الصغير الأول» |
| [[63 00]] | حرف [[c]] (0x63) وبعده صفر. كل حرف إنجليزي = ٢ byte |
| [[63 6F 6E]] في [[run7.log]] | [[c o n]] مباشرة: UTF-8، حرف إنجليزي = byte واحد |
| [[size=114]] مقابل [[50]] | نفس الكلام تقريبًا بضعف الحجم (وفيه سطر زيادة في الأول) |

ومن Git Bash:

~~~text اتشغّل فعلًا · Git Bash (file-5.48): file run.log run7.log
run.log:  Unicode text, UTF-16, little-endian text, with CRLF line terminators
run7.log: ASCII text, with CRLF line terminators
~~~

ومين بيكتب إيه في 5.1 (اتجرّب):

| الطريقة في 5.1 | أول bytes | الترميز |
|---|---|---|
| [['x' > a.log]] | [[FF FE]] | UTF-16LE |
| [['x' | Out-File a.log]] | [[FF FE]] | UTF-16LE (هو نفسه [[>]]) |
| [['x' | Set-Content a.log]] | [[78 0D 0A]] | ANSI (صفحة كود الجهاز). إنجليزي بس يبان عادي، عربي يبوظ |
| [[Set-Content -Encoding UTF8]] | [[EF BB BF]] | UTF-8 بـ BOM |
| [[[IO.File]::WriteAllLines(path, lines)]] | [[61 0D 0A]] | UTF-8 من غير BOM |

وفي PowerShell 7 كله UTF-8 من غير BOM افتراضيًا (بما فيهم [[>]]).

---

## ٢. ليه [[grep]] ساكت؟

~~~text اتشغّل فعلًا · Git Bash: cat -A run.log | head -2
M-^?M-~c^@o^@n^@n^@e^@c^@t^@e^@d^@ ^@t^@o^@ ^@2^@0^@3^@.^@0^@.^@1^@1^@3^@.^@9^@^M^@$
^@E^@R^@R^@O^@R^@ ^@r^@o^@u^@t^@e^@ ^@a^@d^@d^@ ^@f^@a^@i^@l^@e^@d^@^M^@$
~~~

[[^@]] هو الـ byte صفر. الكلمة على الديسك [[E^@R^@R^@O^@R^@]]، و [[grep ERROR]] بيدوّر على ٥ bytes ورا بعض ([[ERROR]])، ومش موجودين ورا بعض. فـ [[grep]] بيقول بصدق «ملقتش» (كود 1). ومش بيقول [[Binary file matches]] لأن ده بيظهر لما **يلاقي** حاجة في ملف شكله binary.

يعني أي سكربت مراقبة بيعمل [[grep -q ERROR run.log || echo OK]] هيقول OK دايمًا.

---

## ٣. القراية: [[iconv]]

~~~text اتشغّل فعلًا · Git Bash: iconv -f UTF-16 -t UTF-8 run.log | tr -d '\r' | grep ERROR
ERROR route add failed
~~~

| الحتة | بتعمل إيه |
|---|---|
| [[iconv -f UTF-16]] | اقرا UTF-16 (وبيعرف الـ endianness من الـ BOM وبيشيله) |
| [[-t UTF-8]] | واكتب UTF-8 |
| [[tr -d '\r']] | امسح [[\r]]: سطور ويندوز آخرها [[\r\n]]، و [[grep 'failed$']] مش هيلاقي [[failed]] في آخر السطر من غيرها |
| [[grep ERROR]] | دلوقتي عادي |

~~~text اتشغّل فعلًا · Git Bash: iconv -f UTF-16 -t UTF-8 run.log | cat -A | head -2
connected to 203.0.113.9^M$
ERROR route add failed^M$
~~~

([[^M]] هي [[\r]] اللي [[tr]] بيشيلها.) ومن PowerShell نفسه مفيش مشكلة: [[Select-String ERROR run.log]] بيقرا الـ BOM وبيلاقيها ([[run.log:2:ERROR route add failed]]).

---

## ٤. الحل: اكتب UTF-8 من الأول

في السكربت اللي بيشتغل على 5.1:

~~~powershell
Add-Content -Path run.log -Value $line -Encoding UTF8
$PSDefaultParameterValues['Out-File:Encoding'] = 'utf8'
~~~

- السطر الأول: كل كتابة في اللوج بترميز صريح (ده اللي في [[run.ps1]] في درس «تجربة أدمن»).
- السطر التاني: من هنا ورايح في السكربت ده، أي [[Out-File]] (و [[>]] لأنه [[Out-File]]) بيكتب UTF-8. اتجرّب في 5.1: [['a' > pdv.log]] بقى أوله [[EF BB BF 61]].

أو شغّل السكربت بـ [[pwsh]] (7)، و [[>]] هيكتب UTF-8 من غير أي إعداد.

---

## ٥. الغلطة التانية: [[Could not find a part of the path]]

~~~text اتشغّل فعلًا · 'x' | Out-File "$HOME\Desktop\x.json" (Windows PowerShell 5.1)
Out-File : Could not find a part of the path 'C:\Users\student\Desktop\x.json'.
    + CategoryInfo          : OpenError: (:) [Out-File], DirectoryNotFoundException
    + FullyQualifiedErrorId : FileOpenFailure,Microsoft.PowerShell.Commands.OutFileCommand
~~~

[[Could not find a part of the path]] = **الفولدر** مش موجود (مش الملف؛ [[Out-File]] بيعمل الملف لكن مش الفولدر). وعلى الجهاز ده:

~~~text اتشغّل فعلًا · جهاز سطح مكتبه في OneDrive
False                            ← Test-Path "$HOME\Desktop"
C:\Users\student\OneDrive\Desktop    ← [Environment]::GetFolderPath('Desktop')
C:\Users\student\OneDrive\Documents  ← [Environment]::GetFolderPath('MyDocuments')
~~~

OneDrive «حماية الفولدرات» بينقل سطح المكتب والمستندات جوه فولدر OneDrive. فـ [[$HOME\Desktop]] مبقاش موجود أصلًا. [[GetFolderPath]] بيقرا الإعداد الحقيقي (نفس اللي في الـ registry تحت [[User Shell Folders]]) فبيرجّع المكان الصح.

> وخد بالك: أي حاجة تتحط على سطح المكتب ده **بتترفع** لـ OneDrive. ملف إعداد فيه سر (زي UUID بتاع VPN) ميتحطّش هناك. حطه في [[$env:LOCALAPPDATA\<app>]] (مش متزامن).

---

## البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| [[grep -a ERROR]] | بيعامل الملف كنص بس الـ bytes لسه فيها أصفار، فالكلمة لسه مش متلاقية |
| تفتح اللوج في محرر وتحفظه UTF-8 | بيصلّح ملف واحد مرة واحدة، والسكربت هيكتب UTF-16 تاني |
| [[Set-Content]] من غير [[-Encoding]] في 5.1 | ANSI: العربي واللغات التانية بتبوظ |
| تكتب [[C:\Users\<اسم>\Desktop]] في السكربت | بيبوظ على أي جهاز تاني أو مع OneDrive |

---

## الخلاصة

| السؤال | الأمر |
|---|---|
| الملف ده ترميزه إيه؟ | [[file x.log]] (Git Bash) أو [[Format-Hex x.log | Select-Object -First 1]] |
| أقرا UTF-16 من bash | [[iconv -f UTF-16 -t UTF-8 x.log | tr -d '\r']] |
| أكتب UTF-8 في 5.1 | [[-Encoding UTF8]] أو [[$PSDefaultParameterValues['Out-File:Encoding']]] |
| سطح المكتب فين؟ | [[[Environment]::GetFolderPath('Desktop')]] |
| [[Could not find a part of the path]] | الفولدر مش موجود: [[Test-Path (Split-Path $path)]] |`,
          deep: {
            why: R`اللوج اللي محدش قادر يدوّر فيه زي مفيش لوج. وأخطر من الخطأ إن [[grep]] بيقول «مفيش» بثقة. وأي pipeline بيخلط ويندوز وأدوات لينكس (Git Bash، و CI، و Docker) هيقابل ده.`,
            how: R`Windows PowerShell 5.1 مبني على .NET Framework، والـ [[Out-File]] فيه افتراضيه [[Unicode]] (يعني UTF-16LE في .NET)، و [[Set-Content]] افتراضيه [[Default]] (صفحة الكود ANSI بتاعة النظام). PowerShell 6 وما بعده وحّدوا الكل على [[utf8NoBOM]]. و [[iconv]] بيقرا الـ BOM عشان يعرف الترتيب ([[FF FE]] = little-endian)، ولو مفيش BOM وكتبت [[UTF-16]] بس بيفترض big-endian، فالأضمن [[-f UTF-16LE]] لو الملف من غير BOM.`,
            when: R`أي سكربت 5.1 بيكتب ملف هيتقري بأداة تانية: لوج، أو CSV لـ Excel أو Python، أو JSON لبرنامج، أو ملف [[.env]]. وأي سكربت بيكتب على سطح المكتب أو المستندات.`,
            mistakes: R`تفتكر إن [[grep]] الفاضي معناه مفيش أخطاء. وتصلّح الملف بإيدك وتسيب السكربت. وتستخدم [[Set-Content]] في 5.1 فتطلع من UTF-16 لـ ANSI. وتنسى [[tr -d '\r']] فـ [[grep 'failed$']] ميلاقيش. وتكتب [[$HOME\Desktop]] في سكربت هيتشغّل على أجهزة فيها OneDrive. وتحط ملف فيه سر على سطح مكتب متزامن.`
          },
          sol: R`[[run.log]] من 5.1: [[FF FE 63 00 6F 00]] و [[size=114]]، و [[run7.log]] من 7: [[63 6F 6E 6E 65 63]] و [[size=50]]. و [[file]]: [[Unicode text, UTF-16, little-endian text, with CRLF line terminators]] و [[ASCII text, with CRLF line terminators]]. و [[grep ERROR run.log]] من غير ناتج و [[exit=1]]، و [[iconv ... | grep ERROR]] طبع [[ERROR route add failed]]. وفي 5.1: [[Out-File]] = [[FF FE]]، و [[Set-Content]] = [[78 0D 0A]]، و [[-Encoding UTF8]] و [[$PSDefaultParameterValues]] = [[EF BB BF]]، و [[WriteAllLines]] = [[61 0D 0A]].

و [[Out-File]] لفولدر مش موجود: [[Could not find a part of the path]] مع [[DirectoryNotFoundException]]. وعلى جهاز التجربة [[Test-Path "$HOME\Desktop"]] = [[False]] و [[GetFolderPath('Desktop')]] = [[C:\Users\student\OneDrive\Desktop]] (اسم اليوزر متغيّر).

اتجرّب على ويندوز 11 في PowerShell 5.1 و 7.7 و Git Bash (Git 2.56).`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: أول ٢ bytes في ملف UTF-16LE إيه؟ وفي UTF-8 بـ BOM؟ وأنهي أمر في 5.1 بيكتب كل واحد؟`, done: R`[[FF FE]] لـ UTF-16LE من [[>]] و [[Out-File]]، و [[EF BB BF]] لـ UTF-8 بـ BOM من [[Set-Content -Encoding UTF8]]، وجرّبتهم بـ [[Format-Hex]].`, sol: R`**الإجابة:**

- UTF-16LE أوله [[FF FE]]. ده اللي بيكتبه [[>]] و [[Out-File]] في 5.1 (افتراضيًا).
- UTF-8 بـ BOM أوله [[EF BB BF]]. ده اللي بيكتبه [[Set-Content -Encoding UTF8]] (أو [[Out-File -Encoding UTF8]]) في 5.1.

**التأكيد:**

~~~powershell
'x' > gt.log
'x' | Set-Content -Encoding UTF8 bom.log
Format-Hex gt.log
Format-Hex bom.log
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1 (سطر الـ bytes من كل Format-Hex)
gt.log  : 00000000   FF FE 78 00 0D 00 0A 00                          .þx.....
bom.log : 00000000   EF BB BF 78 0D 0A                                ï»¿x..
~~~

~~~text اتشغّل فعلًا · نفس السطور في PowerShell 7.7
gt.log  : 0000000000000000 78 0D 0A                                        x��
bom.log : 0000000000000000 78 0D 0A                                        x��
~~~

**اللي تاخده:** في 5.1 الحرف [[x]] (0x78) بقى [[78 00]]، وحتى [[\r\n]] بقت [[0D 00 0A 00]]. أما في 7 الاتنين طلعوا UTF-8 **من غير** BOM: [[-Encoding UTF8]] في 7 معناها من غير BOM، عكس 5.1. فنفس السطر بيكتب ملف مختلف حسب النسخة اللي شغّلته.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: ملف UTF-16 فيه [[ERROR]]. توقّع ناتج وكود خروج: [[grep ERROR]]، و [[grep -a ERROR]]، و [[grep -c E]]، و [[iconv -f UTF-16 -t UTF-8 f | grep -c ERROR]]. وبعدين شغّلهم.`, done: R`الأولين مفيش ناتج وكود 1، و [[grep -c E]] بيعد سطور فيها [[E]] (لأن الحرف لوحده موجود)، و [[iconv]] بيطلع العدد الصح. وكتبت ليه [[-c E]] اشتغل و [[ERROR]] لأ.`, sol: R`**التوقع:**

- [[grep ERROR]]: الكلمة على الديسك [[E\0R\0R\0O\0R\0]]، فمش هيلاقيها. مفيش ناتج، وكود 1.
- [[grep -a ERROR]]: [[-a]] بيقول «عامل الملف كنص» بس، والأصفار لسه بين الحروف. نفس النتيجة.
- [[grep -c E]]: الحرف [[E]] لوحده موجود كـ byte. فهيعد السطور اللي فيها [[E]] كبيرة.
- [[iconv ... | grep -c ERROR]]: بعد التحويل الكلمة طبيعية، فالعدد الصح.

**الملف:** ٤ سطور، منهم اتنين فيهم [[ERROR]]:

~~~powershell
powershell -NoProfile -Command "'connected','ERROR route add failed','ERROR dns failed','done' > f"
~~~

~~~bash
grep ERROR f; echo "grep ERROR -> exit=$?"
grep -a ERROR f; echo "grep -a ERROR -> exit=$?"
echo "grep -c E -> $(grep -c E f)"
echo "iconv | grep -c ERROR -> $(iconv -f UTF-16 -t UTF-8 f | grep -c ERROR)"
grep -a E f | od -c | head -3
~~~

~~~text اتشغّل فعلًا · Git Bash (GNU grep 3.12)
grep ERROR -> exit=1
grep -a ERROR -> exit=1
grep -c E -> 2
iconv | grep -c ERROR -> 2
0000000  \0   E  \0   R  \0   R  \0   O  \0   R  \0      \0   r  \0   o
0000020  \0   u  \0   t  \0   e  \0      \0   a  \0   d  \0   d  \0    
0000040  \0   f  \0   a  \0   i  \0   l  \0   e  \0   d  \0  \r  \0  \n
~~~

**ليه [[-c E]] اشتغل و [[ERROR]] لأ:** [[grep]] بيدوّر على bytes ورا بعض. [[E]] حرف واحد = byte واحد، وموجود في السطر. أما [[ERROR]] فـ ٥ bytes لازم ييجوا لازقين، وبينهم أصفار. الـ [[od -c]] بيوريك ده بعينك: [[\0 E \0 R \0 R]].

وخد بالك إن [[-c E]] طلع 2 بالصدفة: السطور اللي فيها [[E]] كبيرة هي نفسها سطور [[ERROR]]. لو فيه سطر [[WARN Error]] كان هيتعد. فده مش حل، ده بس بيثبت إن الحروف موجودة متفرقة.` },
            { lvl: 'تطبيق', t: R`صلّح السكربت ده اللي بيتشغّل بـ [[powershell -File]]: [[Get-Date | Out-File C:\lab\out.txt; "ERROR x" >> C:\lab\out.txt; Get-Content C:\lab\out.txt | Set-Content "$HOME\Desktop\report.txt"]]. لاقي ٣ مشاكل.`, done: R`لقيت: الملف UTF-16 فـ [[grep]] من Git Bash مش هيشوفه، و [[Set-Content]] بيحوّله ANSI، و [[$HOME\Desktop]] ممكن ميكونش موجود. والنسخة الجديدة فيها [[-Encoding UTF8]] في الكتابات و [[GetFolderPath('Desktop')]]، و [[grep ERROR]] من Git Bash لقاها.`, sol: R`**المشاكل التلاتة:**

1. [[Out-File]] و [[>>]] في 5.1 بيكتبوا UTF-16LE، فـ [[grep]] من Git Bash (أو أي أداة لينكس) مش هيلاقي [[ERROR]].
2. [[Set-Content]] من غير [[-Encoding]] في 5.1 بيكتب ANSI (صفحة كود الجهاز). إنجليزي بس يعدّي، لكن أي عربي بيبوظ على الأجهزة العادية.
3. [[$HOME\Desktop]] ممكن ميكونش موجود (سطح المكتب في OneDrive)، فـ [[Could not find a part of the path]].

**الأصلي في المعمل.** [[C:\lab]] بقى فولدر المعمل، و [[$HOME\Desktop]] بقى فولدر [[NoDesktop]] مش موجود، زي جهاز سطح مكتبه في OneDrive:

~~~powershell orig.ps1
Get-Date -Format 'yyyy-MM-dd' | Out-File .\out.txt; "ERROR x" >> .\out.txt; Get-Content .\out.txt | Set-Content ".\NoDesktop\report.txt"
~~~

~~~text اتشغّل فعلًا · powershell -NoProfile -File .\orig.ps1 (أول سطرين من الخطأ)، وبعده الـ bytes و grep
Set-Content : Could not find a part of the path 
'C:\Users\student\lab\NoDesktop\report.txt'.
out.txt أوله: FF FE 32 00
grep exit=1
~~~

**المصلّح:**

~~~powershell fixed.ps1
$out = Join-Path $PWD 'out.txt'
Remove-Item $out -ErrorAction SilentlyContinue
Get-Date -Format 'yyyy-MM-dd' | Out-File $out -Encoding UTF8
'ERROR x' | Add-Content $out -Encoding UTF8
$desk = [Environment]::GetFolderPath('Desktop')
"Desktop الحقيقي: $desk"
$desk = Join-Path $PWD 'lab desk'   # في المعمل بس: مش هنكتب على سطح المكتب الحقيقي
Get-Content $out -Encoding UTF8 | Set-Content (Join-Path $desk 'report.txt') -Encoding UTF8
'تم'
~~~

~~~text اتشغّل فعلًا · powershell -NoProfile -File .\fixed.ps1، وبعده grep من Git Bash
Desktop الحقيقي: C:\Users\student\OneDrive\Desktop
تم
out.txt:ERROR x
lab desk/report.txt:ERROR x
grep exit=0
~~~

**ليه بيشتغل:**

- كل كتابة ليها [[-Encoding UTF8]] صريح. وفي 5.1 ده UTF-8 بـ BOM. [[grep]] لقى الكلمة عادي، لأن الـ BOM في أول الملف بس.
- [[Get-Content -Encoding UTF8]] بيقرا صح حتى لو فيه عربي.
- [[GetFolderPath('Desktop')]] رجّع مكان سطح المكتب الحقيقي (جوه OneDrive). في سكربتك الحقيقي شيل السطر اللي بعده (بتاع المعمل)، وهيكتب هناك.` },
            { lvl: 'تطبيق', t: R`ابني [[Get-FileEncoding]]: function بتقرا أول ٤ bytes وترجّع [[utf-16le]] أو [[utf-16be]] أو [[utf-8-bom]] أو [[no-bom]]. وشغّلها على كل ملفات المعمل.`, done: R`بترجّع [[utf-16le]] لـ [[run.log]] و [[no-bom]] لـ [[run7.log]] و [[utf-8-bom]] لـ [[setup.iss]] بتاع الدرس اللي فات، ومبتقعش على ملف فاضي (صفر bytes).`, sol: R`~~~powershell Get-FileEncoding.ps1
function Get-FileEncoding {
    param([Parameter(Mandatory, ValueFromPipeline, ValueFromPipelineByPropertyName)][Alias('FullName')][string]$Path)
    process {
        $full = (Resolve-Path -LiteralPath $Path).Path
        $fs = [IO.File]::OpenRead($full)
        try {
            $b = New-Object byte[] 4
            $n = $fs.Read($b, 0, 4)
        } finally { $fs.Dispose() }
        $enc = if ($n -ge 3 -and $b[0] -eq 0xEF -and $b[1] -eq 0xBB -and $b[2] -eq 0xBF) { 'utf-8-bom' }
               elseif ($n -ge 2 -and $b[0] -eq 0xFF -and $b[1] -eq 0xFE) { 'utf-16le' }
               elseif ($n -ge 2 -and $b[0] -eq 0xFE -and $b[1] -eq 0xFF) { 'utf-16be' }
               else { 'no-bom' }
        [pscustomobject]@{ Name = Split-Path $full -Leaf; Encoding = $enc; Bytes = $n }
    }
}
~~~

**سطر سطر:**

- [[ValueFromPipelineByPropertyName]] و [[[Alias('FullName')]]]: عشان [[Get-ChildItem | Get-FileEncoding]] يشتغل. الـ [[FileInfo]] فيه خاصية [[FullName]]، فبتتربط بـ [[-Path]].
- [[[IO.File]::OpenRead]] و [[Read($b, 0, 4)]]: بيقرا ٤ bytes بس، مش الملف كله (لوج حجمه 2GB مش هيتحمّل في الرام). و [[$n]] بيقول اتقرا كام فعلًا.
- [[try/finally]] و [[Dispose()]]: الملف يتقفل حتى لو حصل خطأ، فمتمسكوش وتمنع برنامج تاني يكتب فيه.
- الشروط بتبص على [[$n]] الأول: ملف فاضي ([[$n = 0]]) أو فيه byte واحد ميقعش على [[$b[1]]].
- [[EF BB BF]] بيتفحص قبل [[FF FE]]. الترتيب هنا مش فارق لأنهم مختلفين من أول byte، بس لو ضفت UTF-32 ([[FF FE 00 00]]) لازم يتفحص قبل UTF-16.

**التجربة على ملفات المعمل:**

~~~powershell
. .\Get-FileEncoding.ps1
powershell -NoProfile -Command "'ERROR x' > run.log"
pwsh -NoProfile -Command "'ERROR x' > run7.log"
[IO.File]::WriteAllBytes("$PWD\setup.iss", [byte[]](0xEF,0xBB,0xBF) + [Text.Encoding]::UTF8.GetBytes("[Setup]$__btr$__btn"))
[IO.File]::WriteAllText("$PWD\be.txt", 'hi', [Text.UnicodeEncoding]::new($true, $true))
New-Item empty.txt -ItemType File -Force | Out-Null
Get-ChildItem -File | Where-Object Extension -in '.log', '.iss', '.txt' | Get-FileEncoding | Format-Table -AutoSize
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و 5.1 (نفس الناتج)
Name      Encoding  Bytes
----      --------  -----
be.txt    utf-16be      4
empty.txt no-bom        0
run.log   utf-16le      4
run7.log  no-bom        4
setup.iss utf-8-bom     4
~~~

[[setup.iss]] اتكتب بالـ bytes بإيدنا عشان يطلع بـ BOM في النسختين. و [[be.txt]] اتكتب بـ [[UnicodeEncoding($true, $true)]] (big-endian وبـ BOM) عشان نجرّب الفرع ده. و [[empty.txt]] (صفر bytes) طلع [[no-bom]] من غير خطأ.

**حدود الفانكشن:** [[no-bom]] مش معناه UTF-8. ممكن يكون ASCII، أو ANSI، أو UTF-16 من غير BOM. الـ BOM بس هو اللي بيقول بثقة.` },
            { lvl: 'تحدي', t: R`بيانات حقيقية: اعمل ٣ لوجات من 5.1 بـ [[>]] فيهم ٥٠ سطر عشوائي من [[INFO]] و [[WARN]] و [[ERROR]]. من Git Bash بأمر واحد اطبع عدد كل نوع في الـ ٣ ملفات مع بعض.`, done: R`الأمر شكله [[for f in *.log; do iconv -f UTF-16 -t UTF-8 "$f"; done | tr -d '\r' | awk '{print $1}' | sort | uniq -c]]، والأرقام مجموعها ١٥٠ وبتطابق [[Select-String]] من PowerShell.`, sol: R`**عمل اللوجات من 5.1.** [[System.Random]] بـ seed ثابت لكل ملف، عشان الأرقام تتكرر لو شغّلتها تاني:

~~~powershell
powershell -NoProfile -Command @'
$levels = 'INFO', 'WARN', 'ERROR'
foreach ($i in 1..3) {
    $r = New-Object System.Random ($i * 7)
    1..50 | ForEach-Object { '{0} line {1}' -f $levels[$r.Next(3)], $_ } > "app$i.log"
}
'@
~~~

**العد من Git Bash بأمر واحد:**

~~~bash
for f in app*.log; do iconv -f UTF-16 -t UTF-8 "$f"; done | tr -d '\r' | awk '{print $1}' | sort | uniq -c
~~~

**والمقارنة من PowerShell:**

~~~powershell
foreach ($lv in 'ERROR', 'INFO', 'WARN') { '{0,7} {1}' -f (Select-String -Path app*.log -Pattern "^$lv " -CaseSensitive).Count, $lv }
~~~

~~~text اتشغّل فعلًا · الاتنين (Git Bash فوق، و PowerShell 7.7 تحت)
--- Git Bash
     61 ERROR
     41 INFO
     48 WARN
--- PowerShell (Select-String)
     61 ERROR
     41 INFO
     48 WARN
~~~

61 + 41 + 48 = 150 = ٣ ملفات × ٥٠ سطر، والطريقتين اتفقوا.

**الـ pipeline حتة حتة:**

- [[for ... iconv]]: كل ملف يتحوّل لوحده، وده بيسيبلك مكان تزوّد فيه حاجة لكل ملف (زي اسمه). و [[iconv -f UTF-16 -t UTF-8 app1.log app2.log app3.log]] مرة واحدة طلّع نفس الأرقام بالظبط هنا (GNU libiconv 1.19 بيشيل الـ BOM من كل ملف).
- [[tr -d '\r']]: يشيل [[\r]] عشان متبقاش جزء من آخر كلمة.
- [[awk '{print $1}']]: أول كلمة في السطر (النوع).
- [[sort | uniq -c]]: [[uniq]] بيعد التكرار **المتجاور** بس، فلازم [[sort]] قبله.

و [[Select-String]] قرا UTF-16 من غير أي إعداد، لأنه بيشوف الـ BOM. و [[-CaseSensitive]] و [[^...]] بمسافة عشان كلمة [[ERROR]] جوه السطر متتعدش غلط.` },
            { lvl: 'تحدي', t: R`دوّر بنفسك: من [[Get-Help Out-File -Parameter Encoding]] في 5.1 وفي 7، اكتب القيمة الافتراضية في كل نسخة وكل القيم المسموحة، وأنهي قيمة في 7 بتكتب BOM.`, done: R`كتبت إن 5.1 افتراضيه [[unicode]] و 7 افتراضيه [[utf8NoBOM]]، وإن [[utf8BOM]] في 7 هو اللي بيكتب BOM و [[utf8]] في 7 من غير BOM (عكس 5.1)، وجرّبت واحدة بـ [[Format-Hex]].`, sol: R`**ملحوظة:** [[Get-Help Out-File -Parameter Encoding]] اشتغل، بس من غير وصف ولا قيم، لأن الـ help الكامل مش متسطّب على الجهاز. PowerShell بيطلّع الجزء اللي بيعرفه من الأمر نفسه:

~~~text اتشغّل فعلًا · PowerShell 7.7 (وفي 5.1 نفس الشكل بس [[-Encoding <string>]])
-Encoding <Encoding>
    
    Required?                    false
    Position?                    1
    Accept pipeline input?       false
    Parameter set name           (All)
    Aliases                      None
    Dynamic?                     false
    Accept wildcard characters?  false
~~~

النوع بس هو اللي اختلف ([[<Encoding>]] في 7 و [[<string>]] في 5.1). فالقيم المسموحة والافتراضي اتقروا من الأمر نفسه ([[Get-Command]]، و Tab completion)، واتجرّبوا بالـ bytes. وصفحة [[Out-File]] على learn.microsoft.com بتقول نفس الكلام.

~~~powershell
$c = (Get-Command Out-File).Parameters['Encoding']
"النوع: $($c.ParameterType.Name)"
$vs = $c.Attributes | Where-Object { $_ -is [System.Management.Automation.ValidateSetAttribute] }
if ($vs) { "ValidateSet: $($vs.ValidValues -join ', ')" }
"Tab بيكمّل: $(((TabExpansion2 'Out-File -Encoding ' 19).CompletionMatches.CompletionText) -join ', ')"
foreach ($e in 'default', 'utf8', 'utf8BOM', 'utf8NoBOM', 'unicode') {
    $f = "e-$e.txt"
    try {
        if ($e -eq 'default') { 'a' | Out-File $f } else { 'a' | Out-File $f -Encoding $e -ErrorAction Stop }
        '{0,-10} -> {1}' -f $e, (([IO.File]::ReadAllBytes("$PWD\$f")[0..3] | ForEach-Object { $_.ToString('X2') }) -join ' ')
    } catch { '{0,-10} -> خطأ: {1}' -f $e, $_.Exception.Message.Split([char]10)[0] }
}
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1
النوع: String
ValidateSet: unknown, string, unicode, bigendianunicode, utf8, utf7, utf32, ascii, default, oem
Tab بيكمّل: ascii, bigendianunicode, default, oem, string, unicode, unknown, utf32, utf7, utf8
default    -> FF FE 61 00
utf8       -> EF BB BF 61
utf8BOM    -> خطأ: Cannot validate argument on parameter 'Encoding'. The argument "utf8BOM" does not belong to the set "unknown,string,unicode,bigendianunicode,utf8,utf7,utf32,ascii,default,oem" specified by the ValidateSet attribute. Supply an argument that is in the set and then try the command again.
utf8NoBOM  -> خطأ: Cannot validate argument on parameter 'Encoding'. The argument "utf8NoBOM" does not belong to the set "unknown,string,unicode,bigendianunicode,utf8,utf7,utf32,ascii,default,oem" specified by the ValidateSet attribute. Supply an argument that is in the set and then try the command again.
unicode    -> FF FE 61 00
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
النوع: Encoding
Tab بيكمّل: ansi, ascii, bigendianunicode, bigendianutf32, oem, unicode, utf7, utf8, utf8BOM, utf8NoBOM, utf32
default    -> 61 0D 0A
utf8       -> 61 0D 0A
utf8BOM    -> EF BB BF 61
utf8NoBOM  -> 61 0D 0A
unicode    -> FF FE 61 00
~~~

**الإجابة:**

- **5.1:** الافتراضي [[unicode]] (UTF-16LE، [[FF FE]]). القيم المسموحة هي الـ ١٠ اللي في الـ ValidateSet، ومفيش [[utf8BOM]] ولا [[utf8NoBOM]]: الاتنين رجعوا خطأ.
- **7:** الافتراضي [[utf8NoBOM]] (أول byte هو الحرف نفسه). القيم ١١ كلمة، وكمان بيقبل رقم code page أو object من نوع [[Encoding]] (عشان كده [[ParameterType]] بقى [[Encoding]] مش [[String]]).
- **مين بيكتب BOM في 7:** [[utf8BOM]] بس من عيلة UTF-8. و [[utf8]] في 7 من غير BOM، عكس 5.1 اللي [[utf8]] فيه بـ BOM. و [[unicode]] بيكتب [[FF FE]] في الاتنين.

**الفخ:** سكربت فيه [[-Encoding utf8]] بيكتب ملفين مختلفين حسب النسخة. ولو محتاج BOM في الاتنين: في 7 [[utf8BOM]]، وفي 5.1 [[utf8]].` },
          ],
          ci: [
            { os: [R`windows`], sh: R`powershell`, run: R`'connected','ERROR route add failed' > run.log
'line' | Set-Content set.log
'line' | Set-Content utf.log -Encoding UTF8
$PSDefaultParameterValues['Out-File:Encoding'] = 'utf8'; 'a' > pdv.log
foreach ($f in 'run.log','set.log','utf.log','pdv.log') { "$f " + ((Get-Content $f -Encoding Byte -TotalCount 2 | ForEach-Object { '{0:X2}' -f $_ }) -join ' ') }
try { 'x' | Out-File (Join-Path $PWD 'NoDesktop\x.json') -ErrorAction Stop } catch { $_.Exception.Message.Split("'")[0] }`, expect: [R`run.log FF FE`, R`set.log 6C 69`, R`utf.log EF BB`, R`pdv.log EF BB`, R`Could not find a part of the path`] },
            { os: [R`windows`], sh: R`pwsh`, run: R`'ERROR x' > run7.log
'run7.log ' + (([IO.File]::ReadAllBytes("$PWD\run7.log")[0..1] | ForEach-Object { '{0:X2}' -f $_ }) -join ' ')
powershell -NoProfile -Command "'ERROR x' > run51.log"
$b = [IO.File]::ReadAllBytes("$PWD\run51.log")
"run51 has zero bytes: $($b -contains 0)"
"decoded: " + [Text.Encoding]::Unicode.GetString($b, 2, $b.Length - 2).Trim()
"desktop exists: " + (Test-Path ([Environment]::GetFolderPath('Desktop')))`, expect: [R`run7.log 45 52`, R`run51 has zero bytes: True`, R`decoded: ERROR x`, R`desktop exists: True`] },
          ],
        },
        {
          cmd: "Smart App Control",
          pre: ["ps/Get-WinEvent", "ps/ExecutionPolicy", "ps/Get-Item"],
          ref: [
            { t: "Microsoft Learn: Get-AuthenticodeSignature", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.security/get-authenticodesignature" },
            { t: "Microsoft Learn: Get-WinEvent", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent" },
            { t: "Microsoft Learn: Get-ItemProperty", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-itemproperty" },
            { t: "Microsoft Learn: Add-Type", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/add-type" },
            { t: "Microsoft Learn: Smart App Control overview", url: "https://learn.microsoft.com/en-us/windows/apps/develop/smart-app-control/overview" },
            { t: "Microsoft Support: Smart App Control FAQ", url: "https://support.microsoft.com/en-us/windows/smart-app-control-frequently-asked-questions-285ea03d-fa88-4d56-882e-6698afdb7003" },
            { t: "Microsoft Learn: App Control event IDs", url: "https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/operations/event-id-explanations" },
            { t: "Microsoft Learn: System Error Codes (4000-5999)", url: "https://learn.microsoft.com/en-us/windows/win32/debug/system-error-codes--4000-5999-" },
          ],
          title: "An Application Control policy has blocked this file: ملف بنيته لسه اتحجب",
          learn: R`تعرف إن الحجب جاي من Smart App Control (مش من الكود)، وتقرا حالته من الـ registry من غير ما تغيّره، وتشوف الملف موقّع ولا لأ، وتلاقي الحدث في لوج Code Integrity، وتختار حل من غير ما تقفل حماية مبترجعش.`,
          out: R`[[VerifiedAndReputablePolicyState]] رقمه بيقول الحالة، و [[Get-AuthenticodeSignature]] على ملفك [[NotSigned]] وعلى ملف ويندوز [[Valid]].`,
          desc: R`[[dotnet test]] كان شغّال، وبعد build جديد فشل برسالة:

[[An Application Control policy has blocked this file. (0x800711C7)]]

الكود متغيّرش بشكل يفسّر ده. الـ DLL اللي اتبنى لسه **جديد ومش موقّع** ومحدش في العالم شافه قبل كده، و Smart App Control (حماية في ويندوز 11) بيسمح بس بالبرامج الموقّعة أو اللي Microsoft عارفة إن سمعتها كويسة. فحجبه.

الفحص (قراية بس): حالة SAC من [[HKLM:\SYSTEM\CurrentControlSet\Control\CI\Policy]] (القيمة [[VerifiedAndReputablePolicyState]]: 0 مقفول، 1 شغّال، 2 تقييم)، و [[Get-AuthenticodeSignature]] على الملف، والحدث [[3033]] في لوج [[Microsoft-Windows-CodeIntegrity/Operational]]. الحلول: توقيع الملفات بشهادة، أو تبني وتختبر في مكان تاني (WSL أو Docker أو CI). وقفل SAC **مبيرجعش** تاني من غير إعادة تسطيب ويندوز، فمش بننصح بيه.`,
          example: R`# Windows (PowerShell):
Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\CI\Policy' | Select-Object VerifiedAndReputablePolicyState
Get-AuthenticodeSignature .\bin\Debug\net8.0\LabTool.dll | Select-Object Status, StatusMessage
Get-AuthenticodeSignature "$env:windir\System32\notepad.exe" | Select-Object Status, SignatureType
Get-WinEvent -LogName 'Microsoft-Windows-CodeIntegrity/Operational' -MaxEvents 200 | Group-Object Id | Sort-Object Count -Descending | Select-Object Count, Name
Get-WinEvent -LogName 'Microsoft-Windows-CodeIntegrity/Operational' -MaxEvents 200 | Where-Object Id -eq 3033 | Select-Object -First 1 TimeCreated, Message`,
          lines: [
            R`حالة Smart App Control: قراية قيمة من الـ registry بس. [[0]] مقفول، و [[1]] شغّال (بيحجب)، و [[2]] وضع تقييم (بيتعلّم ومبيحجبش). على جهاز التجربة [[0]].`,
            R`الملف اللي اتحجب موقّع؟ [[Status]] بيقول [[NotSigned]] أو [[Valid]] أو [[HashMismatch]]، و [[StatusMessage]] بيشرح.`,
            R`للمقارنة: ملف من ويندوز نفسه [[Valid]]، و [[SignatureType]] = [[Catalog]] (التوقيع في ملف كتالوج للنظام، مش جوه الـ exe).`,
            R`لوج Code Integrity: أكتر أرقام أحداث ظهرت في آخر ٢٠٠ حدث. [[3033]] = ملف اتمنع يتحمّل لأنه مش موقّع كفاية.`,
            R`آخر حدث [[3033]] ورسالته: فيها مسار العملية اللي حاولت تحمّل ومسار الملف اللي اتمنع، فتعرف بالظبط مين اتحجب.`,
          ],
          try: R`على جهازك (قراية بس): شوف قيمة [[VerifiedAndReputablePolicyState]]، واعمل ملف [[lab.ps1]] في فولدر المعمل وشوف [[Get-AuthenticodeSignature]] بتاعه، وقارنه بـ [[notepad.exe]]. وبص على أرقام أحداث Code Integrity عندك. متغيّرش أي إعداد.`,
          teach: R`## العَرَض

مشروع .NET، و [[dotnet test]] شغّال من أسبوع. بعد تعديل صغير و build:

~~~text الحالة الحقيقية (ويندوز 11)
An Application Control policy has blocked this file. (0x800711C7)
~~~

مفيش stack trace من الكود بتاعك. الخطأ من **ويندوز**، وقت ما حاول يحمّل الـ DLL. ([[0x800711C7]] = [[ERROR_SYSTEM_INTEGRITY_POLICY_VIOLATION]]: سياسة سلامة النظام رفضت الملف.)

النص ده من الحالة الأصلية ومن وثائق Microsoft، ومش متكرر هنا: جهاز التجربة SAC عليه مقفول، والفحوصات تحت كلها قراية بس.

---

## ١. ترتيب الأسئلة

١. **الخطأ من مين؟** رسالة فيها [[Application Control policy]] = من ويندوز مش من الكود. فمتدوّرش في الكود.
٢. **أنهي حماية؟** Smart App Control ولا WDAC (سياسة شركة) ولا antivirus؟
٣. **ليه الملف ده؟** موقّع؟ جديد؟
٤. **فين الدليل؟** لوج Code Integrity.

---

## ٢. SAC شغّال؟

~~~powershell
Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\CI\Policy' | Select-Object VerifiedAndReputablePolicyState
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (جهاز التجربة)
VerifiedAndReputablePolicyState
-------------------------------
                              0
~~~

| القيمة | الحالة (من وثائق Microsoft) |
|---|---|
| [[0]] | Off: مقفول، ومش بيحجب أي حاجة |
| [[1]] | On: بيحجب أي حاجة مش موقّعة ومش معروفة |
| [[2]] | Evaluation: بيراقب استخدامك ويقرر لوحده بعدين يشتغل ولا يقفل. مبيحجبش |

ونفس المعلومة من الواجهة: Windows Security ← App & browser control ← Smart App Control.

[[Get-ItemProperty]] قراية بس. **متكتبش** في المفتاح ده.

---

## ٣. الملف موقّع؟

~~~powershell
Set-Content lab.ps1 '"hi"'
Get-AuthenticodeSignature lab.ps1 | Select-Object Status, StatusMessage
Get-AuthenticodeSignature "$env:windir\System32\notepad.exe" | Select-Object Status, SignatureType
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
Status        : NotSigned
StatusMessage : The file C:\Users\student\lab\lab.ps1 is not digitally signed. You cannot run this script on the current system. ...

Status        : Valid
SignatureType : Catalog
~~~

أي DLL انت بتبنيه بيطلع [[NotSigned]]. وكل build بيطلع ملف **جديد** (hash مختلف)، فحتى لو SAC «عدّى» نسخة قبل كده، النسخة الجديدة مجهولة. وده اللي بيفسّر «كان شغّال وفجأة لأ».

| [[Status]] | معناه |
|---|---|
| [[Valid]] | موقّع، والتوقيع سليم، والشهادة من جهة موثوقة |
| [[NotSigned]] | مفيش توقيع خالص (أي حاجة لسه مبنية) |
| [[HashMismatch]] | موقّع بس الملف اتعدّل بعد التوقيع |
| [[UnknownError]] | التوقيع موجود بس السلسلة مش موثوقة (شهادة self-signed مثلًا) |

---

## ٤. الدليل: لوج Code Integrity

~~~powershell
Get-WinEvent -LogName 'Microsoft-Windows-CodeIntegrity/Operational' -MaxEvents 200 | Group-Object Id | Sort-Object Count -Descending | Select-Object Count, Name
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (جهاز التجربة، آخر ٢٠٠ حدث)
Count Name
----- ----
   91 3099
   91 3116
   18 3084
~~~

الأرقام دي بتتغيّر مع الوقت: في تشغيل قبلها على نفس الجهاز كان أكترهم [[3089]] و [[3033]]. ولما تدوّر على رقم معيّن متعتمدش على آخر ٢٠٠: اطلبه بالاسم، [[Get-WinEvent -FilterHashtable @{ LogName = 'Microsoft-Windows-CodeIntegrity/Operational'; Id = 3033 } -MaxEvents 1]].

~~~text اتشغّل فعلًا · رسالة آخر حدث 3033 (المسارات اتشالت)
Code Integrity determined that a process (<path>) attempted to load <path> that did not meet the Microsoft signing level requirements.
~~~

| الحدث | معناه |
|---|---|
| [[3033]] | عملية حاولت تحمّل ملف مش موقّع بالمستوى المطلوب. مستوى [[Error]] |
| [[3089]] | تفاصيل التوقيع لحدث تاني (نفس الـ Correlation Id) |
| [[3077]] | (لما سياسة WDAC أو SAC بتحجب فعلًا) الملف اتمنع بسبب السياسة |

على الجهاز ده SAC مقفول ([[0]])، فالـ 3033 اللي في اللوج مش من SAC. عندك، لو SAC هو السبب، هتلاقي حدث وقت الخطأ بالظبط ومسار الـ DLL بتاعك فيه. [[Where-Object Id -eq 3033]] و [[TimeCreated]] بيوصلوك ليه.

---

## ٥. الحل

| الحل | إمتى |
|---|---|
| تبني وتختبر في WSL أو Docker أو GitHub Actions | الأسهل: SAC بيحمي ويندوز بس، والـ tests في Linux مش بتتأثر |
| توقّع الملفات بشهادة code signing حقيقية ([[signtool sign]]) | لو بتوزّع البرنامج لناس. ده الحل الحقيقي، وبيكلّف (شهادة من جهة معتمدة) |
| SAC في وضع Evaluation | مش بإيدك: ويندوز بيقرر |
| تقفل SAC | **مبيرجعش** تاني من غير إعادة تسطيب ويندوز (أو reset). حماية كاملة بتضيع عشان build. مش بننصح بيه |

> شهادة self-signed بتعملها انت ([[New-SelfSignedCertificate]]) **مش** بتخلي SAC يثق في الملف، لأنها مش من جهة SAC بيثق فيها.

---

## ٦. البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تدوّر في الكود | الخطأ من ويندوز، والكود متغيّرش بشكل يفسّره |
| تعمل build تاني «يمكن يعدّي» | كل build ملف جديد، نفس الحكاية |
| تقفل SAC «لحد ما أخلص» | مفيش «لحد ما»: مبيرجعش |
| [[Unblock-File]] | ده بيشيل علامة «اتنزّل من النت» (Mark of the Web)، و SAC بيبص على التوقيع والسمعة، مش العلامة بس |

---

## الخلاصة

| السؤال | الأمر (قراية بس) |
|---|---|
| SAC شغّال؟ | [[Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\CI\Policy']] |
| الملف موقّع؟ | [[Get-AuthenticodeSignature]] |
| مين اتحجب وإمتى؟ | [[Get-WinEvent -LogName 'Microsoft-Windows-CodeIntegrity/Operational']] و [[3033]] |
| الحل | ابني واختبر في Linux، أو وقّع بشهادة. مش تقفل SAC |`,
          deep: {
            why: R`الخطأ ده بيضيّع يوم لو دوّرت في الكود. ومعرفة إنه من ويندوز (من كلمة [[Application Control policy]] والكود [[0x800711C7]]) بتوفّر ده. ومعرفة إن قفل SAC مبيرجعش بتمنعك من قرار مش هتقدر ترجع فيه.`,
            how: R`Smart App Control مبني على نفس محرك WDAC (Windows Defender Application Control): كل ملف تنفيذي أو DLL بيتحمّل بيعدّي على Code Integrity في الكيرنل، اللي بيشوف التوقيع، ولو مش موقّع بيسأل خدمة سحابية عن سمعة الـ hash. ملف لسه مبني محدش شافه، فمالوش سمعة. والقرار بيتسجّل في لوج [[CodeIntegrity/Operational]]. والسبب إنه مبيرجعش: ويندوز بيشغّله على جهاز «نضيف» من أول التسطيب، ولو اتقفل ميقدرش يضمن إن مفيش حاجة اتسطّبت وهو مقفول.`,
            when: R`أي ملف بتبنيه على ويندوز 11 وبيتشغّل محلي: [[dotnet test]]، و DLL لـ native addon في Node، و [[.exe]] من Go أو Rust أو PyInstaller. ولما تبعت برنامجك لناس عليهم ويندوز 11 جديد: نفس الحجب هيحصلهم.`,
            mistakes: R`تدوّر في الكود. وتعمل clean و rebuild كتير. وتقفل SAC فتخسره للأبد. وتفتكر إن شهادة self-signed هتحل. وتفتكر إن [[Unblock-File]] هيحل. وتكتب في الـ registry بتاع [[CI\Policy]] بإيدك.`
          },
          sol: R`على جهاز التجربة: [[VerifiedAndReputablePolicyState]] = [[0]] (مقفول)، و [[lab.ps1]] [[NotSigned]] برسالة [[is not digitally signed]]، و [[notepad.exe]] [[Valid]] و [[Catalog]]. وآخر ٢٠٠ حدث في لوج Code Integrity كانوا [[3099]] و [[3116]] و [[3084]] (وفي تشغيل قبلها [[3089]] و [[3033]])، ورسالة [[3033]]: [[Code Integrity determined that a process (...) attempted to load ... that did not meet the Microsoft signing level requirements.]]

اتجرّب قراية بس على ويندوز 11 في PowerShell 7.7 و 5.1. رسالة [[An Application Control policy has blocked this file. (0x800711C7)]] ومعاني قيم [[VerifiedAndReputablePolicyState]] وإن قفل SAC مبيرجعش من غير إعادة تسطيب: من الحالة الأصلية ووثائق Microsoft، ومتكررتش هنا لأن SAC مقفول على الجهاز.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: رسالة [[An Application Control policy has blocked this file]] جاية من مين؟ واكتب ٣ أوامر قراية بس تأكد بيهم.`, done: R`كتبت إنها من ويندوز (Code Integrity و SAC أو WDAC) مش من الكود، والأوامر: قراية [[VerifiedAndReputablePolicyState]]، و [[Get-AuthenticodeSignature]] على الملف، و [[Get-WinEvent]] على لوج [[CodeIntegrity/Operational]].`, sol: R`**جاية من مين:** من ويندوز نفسه، مش من الكود. بالتحديد من Code Integrity، وده الجزء اللي بيطبّق سياسات Smart App Control أو WDAC (سياسة شركة). ودليلك كلمة [[Application Control policy]] والكود [[0x800711C7]]. مفيش stack trace من برنامجك، لأن الملف اتمنع **قبل** ما يتحمّل أصلًا.

**التلات أوامر (قراية بس):**

~~~powershell
(Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\CI\Policy').VerifiedAndReputablePolicyState
Add-Type -TypeDefinition 'public static class LabTool { public static string Hi() { return "hi"; } }' -OutputAssembly .\LabTool.dll -OutputType Library
(Get-AuthenticodeSignature .\LabTool.dll).Status
$ev = Get-WinEvent -LogName 'Microsoft-Windows-CodeIntegrity/Operational' -MaxEvents 1 -ErrorAction SilentlyContinue
"log readable: $([bool]$ev)"
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و 5.1 (نفس الناتج)
0
NotSigned
log readable: True
~~~

1. **حالة SAC:** هنا [[0]]، يعني مقفول. فعلى الجهاز ده SAC مش هو السبب، ولو الرسالة ظهرت تدوّر على WDAC (سياسة من الشركة).
2. **توقيع الملف:** [[LabTool.dll]] اتبنى في المعمل بـ [[Add-Type -OutputAssembly]]، زي أي DLL بيطلع من build: [[NotSigned]].
3. **اللوج:** اتقرا من غير أدمن. فيه الدليل: الحدث، والوقت، ومسار الملف.

ولا أمر فيهم بيغيّر حاجة: [[Get-ItemProperty]] و [[Get-AuthenticodeSignature]] و [[Get-WinEvent]] كلهم قراية.` },
            { lvl: 'تطبيق', t: R`قارن: شغّل [[Get-AuthenticodeSignature]] على ٥ ملفات: [[notepad.exe]]، و [[pwsh.exe]] (من [[(Get-Command pwsh).Source]])، و [[git.exe]]، وسكربت عملته، وأي exe في Downloads. اعمل جدول بالـ [[Status]] و [[SignatureType]] واسم الموقّع.`, done: R`الجدول ٥ سطور، وفيه على الأقل [[Catalog]] لملف ويندوز و [[Authenticode]] (التوقيع جوه الملف نفسه) لبرنامج من بره و [[NotSigned]] لسكربتك، واسم الموقّع من [[SignerCertificate.Subject]].`, sol: R`**تعديل على التمرين:** «أي exe في Downloads» اتشال من التجربة دي، لأن فولدر Downloads فيه حاجات شخصية. ومكانه DLL اتبنى في المعمل، وده نفس نوع الملف اللي اتحجب في الحالة الحقيقية.

~~~powershell
Add-Type -TypeDefinition 'public static class LabTool { public static string Hi() { return "hi"; } }' -OutputAssembly .\LabTool.dll -OutputType Library
Set-Content lab.ps1 '"hi"'
$files = "$env:windir\System32\notepad.exe", (Get-Process -Id $PID).Path, (Get-Command git).Source, "$PWD\lab.ps1", "$PWD\LabTool.dll"
$files | ForEach-Object {
    $s = Get-AuthenticodeSignature -LiteralPath $_ -ErrorAction Stop
    [pscustomobject]@{
        File   = Split-Path $_ -Leaf
        Status = $s.Status
        Type   = $s.SignatureType
        Signer = if ($s.SignerCertificate) { ($s.SignerCertificate.Subject -split ',')[0] } else { '-' }
    }
} | Format-Table -AutoSize
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
File           Status         Type Signer
----           ------         ---- ------
notepad.exe     Valid      Catalog CN=Microsoft Windows
pwsh.exe        Valid Authenticode CN=Microsoft Corporation
git.exe         Valid Authenticode CN=Johannes Schindelin
lab.ps1     NotSigned         None -
LabTool.dll NotSigned         None -
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1 (السطر التاني هو الشل نفسه)
File              Status         Type Signer
----              ------         ---- ------
notepad.exe        Valid      Catalog CN=Microsoft Windows
powershell.exe     Valid      Catalog CN=Microsoft Windows
git.exe            Valid Authenticode CN=Johannes Schindelin
lab.ps1        NotSigned         None -
LabTool.dll    NotSigned         None -
~~~

**القراية:**

- [[Catalog]]: التوقيع مش جوه الملف. ويندوز شايل hash الملف في ملف كتالوج موقّع (ملفات النظام زي [[notepad.exe]] و [[powershell.exe]]).
- [[Authenticode]]: التوقيع **جوه** الملف نفسه (برامج من بره زي [[pwsh.exe]] و [[git.exe]]). القيمة اسمها كده في PowerShell، مش «Embedded».
- [[None]] و [[NotSigned]]: أي حاجة لسه انت كاتبها أو بانيها.
- [[Signer]]: أول جزء من [[SignerCertificate.Subject]] ([[CN=...]]) = اسم الجهة اللي وقّعت.

**فخين وقعت فيهم أول مرة:**

1. **[[(Get-Command pwsh).Source]]** على جهاز pwsh فيه من الـ Store بيرجّع execution alias تحت [[WindowsApps]]، مش الـ exe الحقيقي. و [[Get-AuthenticodeSignature]] عليه بيفشل:

~~~text اتشغّل فعلًا · PowerShell 7.7
خطأ: The file cannot be accessed by the system. : 'C:\Users\student\AppData\Local\Microsoft\WindowsApps\Microsoft.PowerShell_8wekyb3d8bbwe\pwsh.exe'.
~~~

   عشان كده الحل فوق [[(Get-Process -Id $PID).Path]]: مسار الـ exe الحقيقي للشل اللي شغّال.

2. **من غير [[-ErrorAction Stop]]**: أول نسخة كانت [[$s = Get-AuthenticodeSignature $_]]. لما الأمر فشل على الـ alias، [[$s]] فضل بقيمته من اللفة اللي قبلها ([[notepad.exe]]). فالجدول طلّع [[pwsh.exe  Valid  Catalog  CN=Microsoft Windows]]، وده **كدب**. خطأ non-terminating مبيمسحش المتغيّر. [[-ErrorAction Stop]] بيوقّف الـ pipeline بدل ما يطلّع سطر غلط.` },
            { lvl: 'تطبيق', t: R`بيانات حقيقية: من لوج Code Integrity عندك، طلّع آخر ٥٠ حدث [[3033]] وجمّعهم بالملف اللي اتمنع (من الرسالة) بـ regex، واعرض أكتر ٣.`, done: R`عندك جدول ٣ سطور فيه اسم الملف (من غير المسار الكامل) وعدد المرات، والـ regex بيطلّع الجزء بعد [[attempted to load]].`, sol: R`**تعديل للخصوصية:** أسامي الملفات في لوج Code Integrity بتقول إيه متسطّب على الجهاز، فالناتج هنا بيطبع العدد وطول الاسم والامتداد بس. على جهازك اطبع [[$_.Name]] عادي.

~~~powershell
$ev = Get-WinEvent -FilterHashtable @{ LogName = 'Microsoft-Windows-CodeIntegrity/Operational'; Id = 3033 } -MaxEvents 50 -ErrorAction SilentlyContinue
"أحداث 3033 اتقرت: $(@($ev).Count)"
$top = $ev | ForEach-Object {
    if ($_.Message -match 'attempted to load (?<f>.+?) that did not meet') { Split-Path $Matches.f -Leaf }
} | Group-Object | Sort-Object Count -Descending | Select-Object -First 3
'--- أكتر ٣ (الأسامي اتشالت للخصوصية؛ عدد الحروف بس)'
$i = 0
$top | ForEach-Object { $i++; '{0,5}  <file-{1}> ({2} حرف، امتداده {3})' -f $_.Count, $i, $_.Name.Length, [IO.Path]::GetExtension($_.Name) }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و 5.1 (نفس الناتج)
أحداث 3033 اتقرت: 50
--- أكتر ٣ (الأسامي اتشالت للخصوصية؛ عدد الحروف بس)
   46  <file-1> (10 حرف، امتداده .dll)
    4  <file-2> (13 حرف، امتداده .dll)
~~~

**سطر سطر:**

- [[-FilterHashtable @{ ...; Id = 3033 }]]: الفلترة بتحصل في خدمة اللوج نفسها، فبيرجع ٥٠ حدث [[3033]] بالظبط. لو استخدمت [[-MaxEvents 200 | Where-Object Id -eq 3033]]، ممكن متلاقيش ولا واحد لو آخر ٢٠٠ حدث كلهم أرقام تانية (وده اللي حصل في تشغيل الـ teach).
- [[(?<f>.+?) that did not meet]]: group اسمه [[f]]، و [[.+?]] lazy عشان يقف عند أول [[that did not meet]]. ومسار الملف في الرسالة نفسها، بعد [[attempted to load]].
- [[Split-Path -Leaf]]: الاسم من غير المسار. المسار بيبقى بصيغة [[\Device\HarddiskVolume3\...]]، ومش مفيد في الجدول.
- [[Group-Object | Sort-Object Count -Descending | Select-Object -First 3]]: عدّ، ورتّب، وخد الأول.

النتيجة طلعت سطرين بس مش ٣، لأن الـ ٥٠ حدث كلهم لملفين. ده مش غلط: [[-First 3]] بياخد لحد ٣.` },
            { lvl: 'تطبيق', t: R`اشرحها: زميلك عايز يقفل SAC عشان [[dotnet test]] بيقع. اكتبله رسالة ٥ سطور: ليه بيحصل، وليه القفل قرار وحش، والبديل اللي يعمله النهارده.`, done: R`الرسالة فيها: الملف الجديد مش موقّع ومالوش سمعة، والقفل مبيرجعش من غير إعادة تسطيب، والبديل [[dotnet test]] في WSL أو Docker أو CI، وأمر قراية واحد يتأكد بيه.`, sol: R`**الرسالة:**

> الـ test بيقع لأن كل build بيطلّع DLL جديد مش موقّع، ومحدش في العالم شافه قبل كده. و Smart App Control بيسمح بس بالموقّع أو اللي Microsoft عارفة سمعته، فبيحجبه قبل ما يتحمّل (عشان كده مفيش stack trace من الكود).
> قفل SAC قرار مبيترجعش فيه: وثائق Microsoft بتقول إنه ميرجعش يشتغل من غير ما تسطّب ويندوز من الأول. يعني حماية الجهاز كله تضيع عشان test.
> البديل النهارده: شغّل [[dotnet test]] في WSL أو في container ([[docker run --rm -v $__{PWD}:/src -w /src mcr.microsoft.com/dotnet/sdk:8.0 dotnet test]])، أو سيبه لـ CI. SAC بيحمي ويندوز بس، والـ tests هناك مش بتتأثر.
> ولو عايز تتأكد إن SAC هو السبب: [[(Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\CI\Policy').VerifiedAndReputablePolicyState]]. [[1]] يبقى شغّال.
> ولو هنوزّع البرنامج لناس: الحل الحقيقي التوقيع بشهادة code signing من جهة معتمدة. self-signed مش هتنفع.

**أمر التأكيد اتشغّل:**

~~~text اتشغّل فعلًا · PowerShell 7.7 و 5.1
0
~~~

على الجهاز ده [[0]] (مقفول)، فلو الـ test وقع هنا يبقى السبب حاجة تانية (WDAC من الشركة مثلًا). سطر الـ Docker اتكتب من وثائق صورة [[mcr.microsoft.com/dotnet/sdk]] ومتجرّبش هنا، لأن مفيش مشروع .NET في المعمل. وإن القفل مبيرجعش: من وثائق Microsoft (صفحة Smart App Control).` },
            { lvl: 'تحدي', t: R`ابني [[Test-SacBlock]]: function بتاخد مسار ملف، وتطبع حالة SAC، وتوقيع الملف، وآخر حدث Code Integrity (من آخر ساعة) فيه اسم الملف، وحكم في سطر: «SAC مقفول: مش هو السبب» أو «الملف مش موقّع و SAC شغّال: غالبًا هو» أو «فيه حدث للملف ده: هو».`, done: R`على جهاز SAC مقفول بتطبع الحكم الأول لأي ملف، ومبتكتبش في الـ registry، ولو اللوج مش متاح (صلاحيات) بتقول كده وتكمّل، وبتخلص في أقل من ٣ ثواني.`, sol: R`~~~powershell Test-SacBlock.ps1
function Test-SacBlock {
    param([Parameter(Mandatory)][string]$Path)
    $full = (Resolve-Path -LiteralPath $Path).Path
    $leaf = Split-Path $full -Leaf
    $state = (Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\CI\Policy' -ErrorAction SilentlyContinue).VerifiedAndReputablePolicyState
    $stateName = switch ($state) { 0 { 'Off' } 1 { 'On' } 2 { 'Evaluation' } default { 'unknown' } }
    $sig = (Get-AuthenticodeSignature -LiteralPath $full).Status
    $hit = $null; $logNote = ''
    try {
        $hit = Get-WinEvent -FilterHashtable @{
            LogName = 'Microsoft-Windows-CodeIntegrity/Operational'; Id = 3033, 3077; StartTime = (Get-Date).AddHours(-1)
        } -ErrorAction Stop | Where-Object { $_.Message -like "*$leaf*" } | Select-Object -First 1
    } catch {
        if ($_.FullyQualifiedErrorId -like 'NoMatchingEventsFound*') { } else { $logNote = "اللوج مش متاح: $($_.Exception.Message)" }
    }
    $verdict = if ($hit) { "فيه حدث $($hit.Id) للملف ده الساعة $($hit.TimeCreated.ToString('HH:mm')): هو" }
               elseif ($state -ne 1) { "SAC $($stateName): مش هو السبب" }
               elseif ($sig -ne 'Valid') { 'الملف مش موقّع و SAC شغّال: غالبًا هو' }
               else { 'الملف موقّع و SAC شغّال ومفيش حدث: دوّر في حتة تانية' }
    [pscustomobject]@{ File = $leaf; Sac = "$state ($stateName)"; Signature = $sig; Log = $(if ($logNote) { $logNote } else { 'اتقرا' }); Verdict = $verdict }
}
~~~

**سطر سطر:**

- **الـ registry:** [[Get-ItemProperty ... -ErrorAction SilentlyContinue]] قراية بس. ولو المفتاح مش موجود (ويندوز 10 مثلًا)، [[$state]] بيبقى [[$null]] و [[switch]] بيقول [[unknown]].
- **التوقيع:** [[Get-AuthenticodeSignature -LiteralPath]] على المسار الكامل.
- **اللوج:** [[StartTime = (Get-Date).AddHours(-1)]] جوه الـ FilterHashtable (آخر ساعة)، و [[Id = 3033, 3077]] (رفض تحميل، ومنع بسبب السياسة). وبعدين [[-like "*$leaf*"]] على الرسالة.
- **[[try/catch]]:** [[Get-WinEvent]] لما ميلاقيش ولا حدث بيرمي خطأ [[NoMatchingEventsFound]]. ده مش مشكلة، فبنتجاهله. أي خطأ تاني (صلاحيات، أو لوج مش موجود) بيتكتب في [[Log]] والفانكشن بتكمّل.
- **الحكم بالترتيب:** حدث للملف ده يغلب أي حاجة. بعده SAC مش [[1]] = مش هو. بعده ملف مش موقّع و SAC شغّال = غالبًا هو.

**التجربة:**

~~~powershell
. .\Test-SacBlock.ps1
Add-Type -TypeDefinition 'public static class LabTool2 { public static int N() { return 1; } }' -OutputAssembly .\LabTool.dll -OutputType Library
$t = Measure-Command { $r = Test-SacBlock .\LabTool.dll }
$r | Format-List
$r2 = Test-SacBlock "$env:windir\System32\notepad.exe"
"notepad: $($r2.Signature) / $($r2.Verdict)"
'الوقت: {0:N1} ثانية' -f $t.TotalSeconds
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
File      : LabTool.dll
Sac       : 0 (Off)
Signature : NotSigned
Log       : اتقرا
Verdict   : SAC Off: مش هو السبب

notepad: Valid / SAC Off: مش هو السبب
الوقت: 0.3 ثانية
~~~

في 5.1 نفس الناتج، والوقت [[0.2]] ثانية. على جهاز SAC مقفول الحكم الأول طلع للملفين، والفانكشن خلصت في أقل من ثانية، ومكتبتش في الـ registry. فرع «SAC شغّال» متجرّبش هنا، لأن تشغيل SAC تغيير في النظام (ومن غير إعادة تسطيب مش بيتشغّل أصلًا). الفرع ده مكتوب من معاني القيم في وثائق Microsoft.` },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`Set-Content lab.ps1 '"hi"'
"lab: " + (Get-AuthenticodeSignature .\lab.ps1).Status
$n = Get-AuthenticodeSignature "$env:windir\System32\notepad.exe"
"notepad: $($n.Status)"
(Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\CI\Policy' -ErrorAction SilentlyContinue) -ne $null | ForEach-Object { "policy key readable: $_" }`, expect: [R`lab: NotSigned`, R`notepad: Valid`] },
          ],
        },
        {
          cmd: "schtasks و المسافات",
          pre: ["ps/Register-ScheduledTask", "ps/مسار فيه مسافة", "ps/& (call operator)"],
          ref: [
            { t: "Microsoft Learn: about_Parsing", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_parsing" },
            { t: "Microsoft Learn: about_Preference_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_preference_variables" },
            { t: "Microsoft Learn: Get-ScheduledTask", url: "https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/get-scheduledtask" },
            { t: "Microsoft Learn: Get-ScheduledTaskInfo", url: "https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/get-scheduledtaskinfo" },
            { t: "Microsoft Learn: New-ScheduledTaskAction", url: "https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/new-scheduledtaskaction" },
            { t: "Microsoft Learn: New-ScheduledTaskTrigger", url: "https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/new-scheduledtasktrigger" },
            { t: "Microsoft Learn: Register-ScheduledTask", url: "https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/register-scheduledtask" },
            { t: "Microsoft Learn: schtasks create", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/schtasks-create" },
            { t: "Microsoft Learn: schtasks query", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/schtasks-query" },
            { t: ".NET: ProcessStartInfo.ArgumentList", url: "https://learn.microsoft.com/en-us/dotnet/api/system.diagnostics.processstartinfo.argumentlist" },
            { t: "Microsoft Learn: Task Scheduler error and success constants", url: "https://learn.microsoft.com/en-us/windows/win32/taskschd/task-scheduler-error-and-success-constants" },
          ],
          title: "مهمة Task Scheduler مسارها فيه مسافة: التنصيص بيوصل إزاي، وإزاي تتأكد من غير ما تعمل مهمة",
          learn: R`تكتب [[/TR]] بتاع [[schtasks]] لمسار فيه مسافة صح في PowerShell 7 و 5.1 و CMD، وتتأكد من الـ argument اللي وصل فعلًا ببرنامج بيطبع الـ argv، وتقرا مهمة موجودة بـ [[/XML]] و [[Get-ScheduledTaskInfo]]، وتعرف ليه [[New-ScheduledTaskAction]] بيخلّصك من المشكلة.`,
          out: R`البرنامج اللي بيطبع الـ argv بيوري [["\"C:\\Program Files\\Lab\\app.exe\" --autostart"]] كـ argument واحد، ومهمة ويندوز موجودة بتطلع [[Command]] و [[Arguments]] منفصلين.`,
          desc: R`الأداة بتشتغل مع تسجيل الدخول كأدمن عن طريق مهمة:

[[schtasks /Create /TN LabTask /TR "\"C:\Program Files\Lab\app.exe\" --autostart" /SC ONLOGON /RL HIGHEST /DELAY 0000:20 /F]]

القيمة بعد [[/TR]] لازم توصل لـ [[schtasks]] كـ **argument واحد** فيه التنصيص جوّاه، عشان المهمة تفهم إن البرنامج هو [[C:\Program Files\Lab\app.exe]] والـ argument هو [[--autostart]]. والسطر ده مكتوب بأسلوب CMD. نفس السطر لو اتلزق في PowerShell (7 أو 5.1) القيمة بتتقسم ٣ arguments، لأن [[\"]] مش escape في PowerShell. والشكل الصح في PowerShell مختلف بين 7 و 5.1: اللي يشتغل في واحدة بيبوظ في التانية.

إزاي تتأكد **من غير ما تعمل مهمة**: ابعت نفس الـ arguments لبرنامج بيطبع اللي استلمه ([[node -e "console.log(process.argv)"]])، أو استخدم [[ProcessStartInfo.ArgumentList]] اللي بيعمل التنصيص صح لوحده، أو أحسن: [[New-ScheduledTaskAction -Execute ... -Argument ...]] (البرنامج والـ arguments في خانتين، فمفيش تنصيص تعمله). وتقرا أي مهمة موجودة بـ [[schtasks /Query /XML]].`,
          example: R`# Windows (PowerShell):
Set-Content argv.js 'console.log(JSON.stringify(process.argv.slice(2)))'
node argv.js /TR "\"C:\Program Files\Lab\app.exe\" --autostart"
node argv.js /TR '"C:\Program Files\Lab\app.exe" --autostart'
powershell -NoProfile -Command 'node argv.js /TR ''\"C:\Program Files\Lab\app.exe\" --autostart'''
$x = [xml](schtasks /Query /TN '\Microsoft\Windows\Defrag\ScheduledDefrag' /XML | Out-String)
$x.Task.Actions.Exec | Select-Object Command, Arguments
Get-ScheduledTask -TaskName ScheduledDefrag | Get-ScheduledTaskInfo | Select-Object LastRunTime, LastTaskResult
# Windows (CMD):
node argv.js /TR "\"C:\Program Files\Lab\app.exe\" --autostart"`,
          lines: [
            R`برنامج صغير بيطبع الـ arguments اللي وصلته بالظبط (JSON عشان التنصيص والـ backslash يبانوا). ده بيقف مكان [[schtasks]] في التجربة: الاتنين بيقسموا سطر الأوامر بنفس قواعد ويندوز.`,
            R`سطر CMD زي ما هو في PowerShell: [[\"]] مش escape في PowerShell (الـ escape عنده الـ backtick)، فالنص [["\"]] خلص عند التنصيص التاني، والقيمة اتقسمت ٣: [[\]] و [[C:\Program]] و [[Files\Lab\app.exe\ --autostart]]. نفس النتيجة في 7 و 5.1.`,
            R`الصح في PowerShell 7: القيمة كلها بين [['...']] والتنصيص المزدوج جوّاها عادي. 7.3 وما بعده بيعمل الـ escaping لوحده ([[$PSNativeCommandArgumentPassing]] = [[Windows]]).`,
            R`في 5.1 الشكل اللي اشتغل في 7 بيتقسم، فلازم [[\"]] جوه الـ single quotes. السطر ده بيشغّل 5.1 من جوه 7: الأمر كله بين [['...']]، وكل [[']] جوّاه بتتكتب مرتين ([['']]). الناتج: [["\"C:\\Program Files\\Lab\\app.exe\" --autostart"]] عنصر واحد.`,
            R`اقرا مهمة موجودة في ويندوز كـ XML (قراية بس): [[/Query]] و [[/TN]] اسمها بالمسار و [[/XML]]، و [[Out-String]] يجمّع السطور نص واحد، و [[[xml]]] يحوّله object.`,
            R`المهمة متخزّنة خانتين: [[Command]] (البرنامج) و [[Arguments]]. ده اللي [[/TR]] بيتقسم ليه، وده اللي لازم تتأكد منه بعد أي [[/Create]].`,
            R`آخر مرة اشتغلت وبأي نتيجة: [[LastTaskResult]] صفر = نجحت. (في قضية «نسختين بعد Modern Standby» في تاب التشخيص، [[LastRunTime]] هو اللي كشف إن المهمة اشتغلت وقت الصحيان.)`,
            R`نفس السطر في CMD بيوصل صح: ده الشكل اللي في وثائق [[schtasks]]، و [[\"]] هي طريقة CMD والبرامج تحط تنصيص جوه تنصيص.`,
          ],
          try: R`اعمل [[argv.js]] وجرّب سطور الـ [[/TR]] في [[pwsh]] و [[powershell]] و [[cmd]]، واكتب لكل واحد الـ argument اللي وصل. وبعدين اقرا مهمة [[ScheduledDefrag]] بـ [[/XML]] واطبع [[Command]] و [[Arguments]] و [[LastTaskResult]]. متعملش ولا مهمة.`,
          teach: R`## العَرَض

المهمة اتعملت، وبعد تسجيل الدخول الأداة مقامتش. [[Get-ScheduledTaskInfo]] بيقول [[LastTaskResult]] مش صفر، وفي Task Scheduler خانة Program فيها حاجة غريبة: [[C:\Program]] بس، أو مسار أوله [[\"]].

السبب في السطر اللي عمل المهمة، مش في الأداة. فالسؤال: **[[schtasks]] استلم إيه بالظبط؟**

---

## ١. البرنامج اللي بيقولك استلم إيه

~~~powershell
Set-Content argv.js 'console.log(JSON.stringify(process.argv.slice(2)))'
~~~

[[node]] على ويندوز بيقسم سطر الأوامر بنفس قواعد مكتبة C في ويندوز ([[CommandLineToArgvW]])، وهي نفس القواعد اللي [[schtasks]] بيستخدمها. فاللي يطبعه [[argv.js]] هو اللي [[schtasks]] كان هيشوفه. ولو مفيش [[node]]: أي برنامج بيطبع [[argv]] (Python: [[python -c "import sys; print(sys.argv[1:])"]]).

---

## ٢. نفس السطر في ٣ shells

~~~text اتشغّل فعلًا · سطر الوثائق (أسلوب CMD) ملزوق في PowerShell 7.7 أو 5.1
node argv.js /Create /TN LabTask /TR "\"C:\Program Files\Lab\app.exe\" --autostart" /SC ONLOGON
["/Create","/TN","LabTask","/TR","\\","C:\\Program","Files\\Lab\\app.exe\\ --autostart","/SC","ONLOGON"]
~~~

اقرا الـ JSON: كل عنصر argument، و [[\"]] = تنصيص حقيقي جوه القيمة، و [[\\]] = backslash واحد. القيمة اللي المفروض توصل: [[\"C:\\Program Files\\Lab\\app.exe\" --autostart]]، يعني [["C:\Program Files\Lab\app.exe" --autostart]] كـ **عنصر واحد**. اللي وصل ٣ عناصر: [[\]] لوحده، و [[C:\Program]]، و [[Files\Lab\app.exe\ --autostart]]. السبب: في PowerShell الـ escape هو الـ backtick مش [[\]]، فـ [["\"]] نص كامل فيه backslash واحد، وبعده [[C:\Program]] كلمة لوحدها.

~~~text اتشغّل فعلًا · PowerShell 7.7 ($PSNativeCommandArgumentPassing = Windows)
node argv.js /TR '"C:\Program Files\Lab\app.exe" --autostart'
["/TR","\"C:\\Program Files\\Lab\\app.exe\" --autostart"]

node argv.js /TR '\"C:\Program Files\Lab\app.exe\" --autostart'
["/TR","\\\"C:\\Program Files\\Lab\\app.exe\\\" --autostart"]
~~~

في 7: القيمة جوه [['...']] زي ما هي = صح. ولو حطيت [[\"]] جوه (زي 5.1) بيوصلوا حرفيًا، والمهمة هتدوّر على برنامج مساره بيبدأ بـ [[\"]].

~~~text اتشغّل فعلًا · Windows PowerShell 5.1
node argv.js /TR '"C:\Program Files\Lab\app.exe" --autostart'
["/TR","C:\\Program","Files\\Lab\\app.exe --autostart"]

node argv.js /TR '\"C:\Program Files\Lab\app.exe\" --autostart'
["/TR","\"C:\\Program Files\\Lab\\app.exe\" --autostart"]
~~~

في 5.1 العكس بالظبط: الشكل اللي اشتغل في 7 **اتقسم** لـ argumentين، والشكل بـ [[\"]] هو الصح. و [[schtasks]] على argument زيادة بيرد كده ([[schtasks]] حقيقي، قراية بس):

~~~text اتشغّل فعلًا · schtasks /Query /TN LabTask Files\Lab\app.exe
ERROR: Invalid argument/option - 'Files\Lab\app.exe'.
Type "SCHTASKS /QUERY /?" for usage.
~~~

~~~text اتشغّل فعلًا · CMD
node argv.js /Create /TN LabTask /TR "\"C:\Program Files\Lab\app.exe\" --autostart" /SC ONLOGON
["/Create","/TN","LabTask","/TR","\"C:\\Program Files\\Lab\\app.exe\" --autostart","/SC","ONLOGON"]
~~~

| الـ shell | تكتب [[/TR]] إزاي |
|---|---|
| CMD | [["\"C:\Program Files\Lab\app.exe\" --autostart"]] (شكل الوثائق) |
| PowerShell 7.3+ | [['"C:\Program Files\Lab\app.exe" --autostart']] |
| Windows PowerShell 5.1 | [['\"C:\Program Files\Lab\app.exe\" --autostart']] |

الفرق بين 7 و 5.1 جاي من [[$PSNativeCommandArgumentPassing]]: من 7.3 PowerShell بيعمل الـ escaping صح لوحده (فتكتب القيمة زي ما هي)، و 5.1 بيبعت التنصيص الداخلي من غير escaping فيضيع. ولو حطيت [[$PSNativeCommandArgumentPassing = 'Legacy']] في 7، بيرجع يتصرف زي 5.1 (اتجرّب: الشكل بـ [[\"]] اشتغل).

---

## ٣. من غير ما تفكر في التنصيص خالص

### [[ProcessStartInfo.ArgumentList]] (PowerShell 7)

~~~powershell
$psi = [System.Diagnostics.ProcessStartInfo]::new('node')
foreach ($a in "$PWD\argv.js", '/Create', '/TN', 'LabTask', '/TR', '"C:\Program Files\Lab\app.exe" --autostart', '/SC', 'ONLOGON') { $psi.ArgumentList.Add($a) }
$psi.UseShellExecute = $false; $psi.RedirectStandardOutput = $true
$p = [System.Diagnostics.Process]::Start($psi); $p.StandardOutput.ReadToEnd(); $p.WaitForExit()
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
["/Create","/TN","LabTask","/TR","\"C:\\Program Files\\Lab\\app.exe\" --autostart","/SC","ONLOGON"]
~~~

كل عنصر في [[ArgumentList]] بيوصل argument واحد زي ما هو، و .NET بيعمل التنصيص. ده اللي تستخدمه من C# أو من أي أداة بتعمل المهمة (ابدّل [['node']] بـ [['schtasks']]).

### [[New-ScheduledTaskAction]] (الأحسن في PowerShell)

~~~powershell
$action  = New-ScheduledTaskAction -Execute 'C:\Program Files\Lab\app.exe' -Argument '--autostart'
$trigger = New-ScheduledTaskTrigger -AtLogOn
$trigger.Delay = 'PT20S'
Register-ScheduledTask -TaskName LabTask -Action $action -Trigger $trigger -RunLevel Highest
~~~

البرنامج في [[-Execute]] والـ arguments في [[-Argument]]: خانتين، ومفيش تنصيص تعمله خالص. و [[PT20S]] = ٢٠ ثانية (صيغة ISO 8601، وهي نفس [[/DELAY 0000:20]]). ده من وثائق Microsoft ومتشغّلش هنا (بيعمل مهمة)، والتفاصيل في درس «Register-ScheduledTask» في نفس التاب.

---

## ٤. اتأكد: اقرا المهمة زي ما ويندوز خزّنها

على مهمة موجودة في ويندوز (قراية بس):

~~~powershell
$x = [xml](schtasks /Query /TN '\Microsoft\Windows\Defrag\ScheduledDefrag' /XML | Out-String)
$x.Task.Actions.Exec | Select-Object Command, Arguments
$x.Task.Principals.Principal | Select-Object UserId, RunLevel
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (قراية بس)
Command   : %windir%\system32\defrag.exe
Arguments : -c -h -o -$

UserId   : S-1-5-18
RunLevel : HighestAvailable
~~~

| الحتة | معناها |
|---|---|
| [[/XML]] | التعريف الكامل للمهمة زي ما متخزّن |
| [[Out-String]] | [[schtasks]] بيرجّع array سطور، و [[[xml]]] محتاج نص واحد |
| [[Exec.Command]] | البرنامج. لو [[/TR]] كان غلط هتلاقي هنا [[C:\Program]] أو [[\"C:\...]] |
| [[RunLevel]] [[HighestAvailable]] | ده اللي [[/RL HIGHEST]] بيعمله |
| [[S-1-5-18]] | حساب [[SYSTEM]] |

وبعد ما تعمل [[LabTask]] بتاعتك (على جهاز تجارب)، نفس الأمرين بـ [[/TN LabTask]] لازم يطلّعوا [[Command : C:\Program Files\Lab\app.exe]] و [[Arguments : --autostart]]. ونفس الحكاية بـ [[(Get-ScheduledTask -TaskName LabTask).Actions | Select-Object Execute, Arguments]].

~~~powershell
Get-ScheduledTask -TaskName ScheduledDefrag | Get-ScheduledTaskInfo | Select-Object TaskName, LastRunTime, LastTaskResult, NextRunTime
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (قراية بس)
TaskName       : ScheduledDefrag
LastRunTime    : 12/19/2026 7:06:14 PM
LastTaskResult : 0
NextRunTime    :
~~~

[[LastTaskResult]] [[0]] = نجحت. والأرقام التانية بتتقري بـ [['0x{0:X}' -f $n]]: مثلًا [[0x41303]] = «لسه ماشتغلتش» و [[0x41301]] = «شغّالة دلوقتي» (من وثائق Task Scheduler).

---

## ٥. الأمر الكامل (من الوثائق)

~~~text CMD (أدمن، على جهاز تجارب)
schtasks /Create /TN LabTask /TR "\"C:\Program Files\Lab\app.exe\" --autostart" /SC ONLOGON /RL HIGHEST /DELAY 0000:20 /F
~~~

| الـ switch | بيعمل إيه |
|---|---|
| [[/TN LabTask]] | اسم المهمة |
| [[/TR "..."]] | البرنامج والـ arguments في نص واحد. المتوقع إن [[schtasks]] بيقسمه زي أي سطر أوامر في ويندوز: لو أوله تنصيص، البرنامج لحد التنصيص اللي بيقفل، وإلا لحد أول مسافة. (القاعدة دي مش مكتوبة في الوثائق، والوثائق بتقول إن [[schtasks]] مبيتأكدش إن البرنامج موجود) |
| [[/SC ONLOGON]] | تشتغل مع تسجيل دخول أي يوزر |
| [[/RL HIGHEST]] | بأعلى صلاحية متاحة (أدمن من غير نافذة UAC) |
| [[/DELAY 0000:20]] | استنى ٢٠ ثانية بعد الدخول ([[mmmm:ss]]) |
| [[/F]] | لو فيه مهمة بنفس الاسم، اكتب فوقها من غير سؤال |

ولو مش عايز تجرّب على مهمة حقيقية خالص: اعمل مهمة بـ [[/RL LIMITED]] واسم تجربة، واقراها بـ [[/XML]]، وامسحها بـ [[schtasks /Delete /TN LabTaskTest /F]]. ده بيغيّر حاجة في الجهاز، فاعمله على جهاز تجارب.

---

## البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تحط البرنامج في فولدر من غير مسافة | [[Program Files]] هو المكان الصح للبرامج (محمي من الكتابة لليوزر العادي) |
| اختصار في Startup folder | مش بيشتغل أدمن، ومفيش delay |
| [[cmd /c "..."]] جوه [[/TR]] | طبقة تنصيص تالتة، ونافذة سودا بتظهر |
| تجرّب [[/Create]] على جهازك وتشوف | بتعمل مهمة أدمن حقيقية. [[argv.js]] بيوريك نفس الحاجة من غير أي أثر |

---

## الخلاصة

| السؤال | الأمر |
|---|---|
| [[/TR]] وصل إزاي؟ | نفس الـ arguments لـ [[node argv.js]] |
| من غير تنصيص يدوي | [[New-ScheduledTaskAction -Execute -Argument]] أو [[ArgumentList.Add()]] |
| المهمة متخزّنة إزاي؟ | [[[xml](schtasks /Query /TN x /XML | Out-String)]] و [[Actions.Exec]] |
| اشتغلت؟ | [[Get-ScheduledTaskInfo]] و [[LastRunTime]] و [[LastTaskResult]] |`,
          deep: {
            why: R`مهمة بمسار غلط مبتطلعش خطأ وقت ما تعملها. [[schtasks /Create]] بيقول [[SUCCESS]]، والغلطة بتبان بعد تسجيل الدخول الجاي، والبرنامج مقامش، ومفيش حد قدامه نافذة. عشان كده التأكد من اللي اتخزّن لازم يبقى جزء من التسطيب.`,
            how: R`ويندوز مفيهوش «argv» زي لينكس: كل برنامج بياخد سطر أوامر واحد كنص، وبيقسمه بنفسه. أغلب البرامج بتستخدم قواعد مكتبة C: المسافة بتفصل، و [["..."]] بيجمّع، و [[\"]] تنصيص حرفي. PowerShell لازم «يبني» النص ده من الـ arguments اللي كتبتها، وطريقة البناء اتغيّرت في 7.3 (الـ setting [[$PSNativeCommandArgumentPassing]]: [[Legacy]] زي 5.1، و [[Standard]]، و [[Windows]] الافتراضي على ويندوز وبيعمل استثناءات لـ [[cmd.exe]] وملفات [[.bat]]). و [[schtasks /TR]] بعدها بيقسم القيمة لـ [[Command]] و [[Arguments]] ويخزّنهم في XML تحت [[C:\Windows\System32\Tasks]].`,
            when: R`أي installer أو سكربت بيعمل مهمة بمسار في [[Program Files]]، أو بيبعت مسار فيه مسافة لأي برنامج خارجي ([[msiexec]]، و [[robocopy]]، و [[reg]]، و [[sc.exe]]) من PowerShell. ونفس فكرة [[argv.js]] تنفع لأي «البرنامج استلم إيه؟».`,
            mistakes: R`تنسخ سطر CMD من الوثائق وتلزقه في PowerShell 7 كما هو. وتكتب سطر يشتغل في 7 وتشغّله في 5.1 (أو العكس). وتصدّق [[SUCCESS]] من غير ما تقرا [[Exec.Command]]. وتنسى [[Out-String]] قبل [[[xml]]]. وتنسى [[/F]] فالتسطيب التاني يسأل ويعلق. وتعمل مهمة [[/RL HIGHEST]] على جهازك عشان «تجرّب» التنصيص.`
          },
          sol: R`سطر CMD ملزوق في PowerShell 7.7 و 5.1: القيمة اتقسمت لـ [["\\"]] و [["C:\\Program"]] و [["Files\\Lab\\app.exe\\ --autostart"]]. وفي 7 الشكل بـ [['"..."']] وصّل [[\"C:\\Program Files\\Lab\\app.exe\" --autostart]] (صح)، والشكل بـ [['\"...\"']] وصّل backslashes زيادة. وفي 5.1 العكس: [['"..."']] اتقسم لـ [[C:\\Program]] و [[Files\\Lab\\app.exe --autostart]]، و [['\"...\"']] وصل صح. وفي CMD شكل الوثائق صح. و [[ArgumentList]] صح. و [[schtasks /Query]] بـ argument زيادة: [[ERROR: Invalid argument/option - 'Files\Lab\app.exe'.]]

ومهمة [[ScheduledDefrag]] (قراية بس): [[Command : %windir%\system32\defrag.exe]] و [[Arguments : -c -h -o -$]] و [[RunLevel : HighestAvailable]] و [[LastTaskResult : 0]].

اتجرّب على ويندوز 11 في PowerShell 7.7 و 5.1 و CMD بـ node. [[schtasks /Create]] و [[Register-ScheduledTask]] و [[/RL]] و [[/DELAY]] وأكواد [[LastTaskResult]] من وثائق Microsoft، ومفيش مهمة اتعملت على الجهاز.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: اكتب قيمة [[/TR]] لـ [[C:\Program Files\Lab\app.exe --autostart]] في CMD وفي PowerShell 7 وفي 5.1.`, done: R`كتبت الـ ٣ أشكال اللي في جدول الدرس، وجرّبتهم بـ [[argv.js]] والتلاتة طلّعوا [[\"C:\\Program Files\\Lab\\app.exe\" --autostart]].`, sol: R`**الأشكال التلاتة:**

| الـ shell | قيمة [[/TR]] |
|---|---|
| CMD | [["\"C:\Program Files\Lab\app.exe\" --autostart"]] |
| PowerShell 7 | [['"C:\Program Files\Lab\app.exe" --autostart']] |
| PowerShell 5.1 | [['\"C:\Program Files\Lab\app.exe\" --autostart']] |

**التجربة** (نفس السكربت اتشغّل في الاتنين، وسطر CMD اتبعت لـ [[cmd /c]]):

~~~powershell
Set-Content argv.js 'console.log(JSON.stringify(process.argv.slice(2)))'
node argv.js /TR '"C:\Program Files\Lab\app.exe" --autostart'
node argv.js /TR '\"C:\Program Files\Lab\app.exe\" --autostart'
cmd /c 'node argv.js /TR "\"C:\Program Files\Lab\app.exe\" --autostart"'
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
["/TR","\"C:\\Program Files\\Lab\\app.exe\" --autostart"]
["/TR","\\\"C:\\Program Files\\Lab\\app.exe\\\" --autostart"]
["/TR","\"C:\\Program Files\\Lab\\app.exe\" --autostart"]
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1
["/TR","C:\\Program","Files\\Lab\\app.exe --autostart"]
["/TR","\"C:\\Program Files\\Lab\\app.exe\" --autostart"]
["/TR","\"C:\\Program Files\\Lab\\app.exe\" --autostart"]
~~~

**القراية:** الصح هو اللي بيطلع عنصرين بالظبط، والتاني [["\"C:\\Program Files\\Lab\\app.exe\" --autostart"]].

- في 7 ده السطر الأول.
- في 5.1 ده السطر التاني.
- والتالت (CMD) صح في الاتنين، لأن [[cmd /c '...']] بيبعت السطر لـ CMD زي ما هو، فـ CMD هو اللي بيقسم.

الشكل الغلط في كل نسخة بيبوظ بطريقة مختلفة: 5.1 **قسم** القيمة لعنصرين، و 7 **زوّد** backslashes.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: لو [[/TR]] وصل [[C:\Program Files\Lab\app.exe --autostart]] (من غير تنصيص)، [[Exec.Command]] و [[Exec.Arguments]] هيبقوا إيه؟ ولو وصل [[\"C:\Program Files\Lab\app.exe\" --autostart]]؟`, done: R`الأولى: [[Command]] = [[C:\Program]] و [[Arguments]] = [[Files\Lab\app.exe --autostart]]. التانية: [[Command]] بيبدأ بـ backslash. وكتبت إن الاتنين المهمة مش هتلاقي البرنامج.`, sol: R`**القاعدة المتوقعة:** [[/TR]] بيتقسم كده: لو أوله تنصيص، البرنامج لحد التنصيص اللي بيقفل. وإلا، البرنامج لحد أول مسافة، والباقي arguments. وخد بالك: القاعدة دي **مش مكتوبة** في صفحة [[schtasks create]]، ومتجرّبتش هنا. هي نفس قواعد تقسيم سطر الأوامر في ويندوز اللي [[argv.js]] وراهالك. اللي الوثائق بتقوله صراحةً: [[Schtasks doesn't verify program file locations]]، يعني المهمة بتتعمل بنجاح حتى لو المسار غلط، ومش هتشتغل.

**الحالة الأولى:** [[C:\Program Files\Lab\app.exe --autostart]] (من غير تنصيص).

- [[Command]] = [[C:\Program]]
- [[Arguments]] = [[Files\Lab\app.exe --autostart]]
- المهمة هتدوّر على [[C:\Program]] ومش هتلاقيه.

**الحالة التانية:** [[\"C:\Program Files\Lab\app.exe\" --autostart]] (الـ backslash وصل حرفيًا، زي ما بيحصل لما تكتب شكل 5.1 في 7).

- أول حرف [[\]] مش تنصيص، فالبرنامج لحد أول مسافة.
- [[Command]] = [[\"C:\Program]]
- [[Arguments]] = [[Files\Lab\app.exe\" --autostart]]
- اسم برنامج أوله backslash وتنصيص، فبرضه مش هيتلاقي.

**التأكيد:** إني أعمل مهمة عشان أشوف التقسيم ده تغيير في الجهاز، فالجزء ده توقع ومتجرّبش (ولا موجود في الوثائق). اللي اتجرّب (قراية بس) هو إن المهمة بتتخزّن فعلًا خانتين منفصلين، على مهمة ويندوز موجودة وعلى action معمول في الذاكرة من غير تسجيل:

~~~powershell
$x = [xml](schtasks /Query /TN '\Microsoft\Windows\Defrag\ScheduledDefrag' /XML | Out-String)
$x.Task.Actions.Exec | Select-Object Command, Arguments | Format-List
$a = New-ScheduledTaskAction -Execute 'C:\Program Files\Lab\app.exe' -Argument '--autostart'
$a | Select-Object Execute, Arguments | Format-List
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
Command   : %windir%\system32\defrag.exe
Arguments : -c -h -o -$

Execute   : C:\Program Files\Lab\app.exe
Arguments : --autostart
~~~

فاللي بتراجعه بعد أي [[/Create]] هو [[Command]]: لازم يبقى مسار الـ exe كامل، من غير تنصيص ولا backslash في أوله.` },
            { lvl: 'تطبيق', t: R`بيانات حقيقية: لف على كل مهام جهازك بـ [[Get-ScheduledTask]] (قراية بس)، واطبع اللي [[Execute]] بتاعها فيه مسافة ومش أوله تنصيص.`, done: R`الأمر بيخلص من غير أدمن، وبيطبع جدول [[TaskPath]] و [[TaskName]] و [[Execute]] (ممكن يطلع فاضي، وده كويس)، وبيتجاهل المهام اللي مالهاش [[Execute]] (actions مش Exec).`, sol: R`~~~powershell
$all = Get-ScheduledTask
$exec = foreach ($t in $all) {
    foreach ($ac in $t.Actions) {
        if ($ac.CimClass.CimClassName -eq 'MSFT_TaskExecAction' -and $ac.Execute) {
            [pscustomobject]@{ TaskPath = $t.TaskPath; TaskName = $t.TaskName; Execute = $ac.Execute }
        }
    }
}
$bad = $exec | Where-Object { $_.Execute -match ' ' -and $_.Execute -notmatch '^"' }
"كل المهام: $(@($all).Count)   فيها Exec: $(@($exec).Count)   مسار فيه مسافة ومن غير تنصيص: $(@($bad).Count)"
$bad | Where-Object TaskPath -like '\Microsoft\Windows\*' | Format-Table -AutoSize
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 من غير أدمن (آخر سطر بيعرض مهام ويندوز نفسها بس، للخصوصية)
كل المهام: 213   فيها Exec: 101   مسار فيه مسافة ومن غير تنصيص: 16

TaskPath                             TaskName                           Execute
--------                             --------                           -------
\Microsoft\Windows\Windows Defender\ Windows Defender Cache Maintenance C:\ProgramData\Microsoft\Windows Defender\Platform\4.18.26110.10-0\MpCmdRun.exe
\Microsoft\Windows\Windows Defender\ Windows Defender Cleanup           C:\ProgramData\Microsoft\Windows Defender\Platform\4.18.26110.10-0\MpCmdRun.exe
\Microsoft\Windows\Windows Defender\ Windows Defender Scheduled Scan    C:\ProgramData\Microsoft\Windows Defender\Platform\4.18.26110.10-0\MpCmdRun.exe
\Microsoft\Windows\Windows Defender\ Windows Defender Verification      C:\ProgramData\Microsoft\Windows Defender\Platform\4.18.26110.10-0\MpCmdRun.exe
~~~

5.1 طلّع نفس الأعداد (213 و 101 و 16).

**سطر سطر:**

- [[$t.Actions]]: المهمة ممكن يبقى ليها أكتر من action، فبنلف عليهم.
- [[CimClassName -eq 'MSFT_TaskExecAction']]: الـ action اللي بيشغّل برنامج. فيه أنواع تانية (COM handler مثلًا) مالهاش [[Execute]]، فبنتجاهلها.
- [[-match ' ' -and -notmatch '^"']]: فيه مسافة، ومش أوله تنصيص.

**بس النتيجة دي محتاجة تفكير.** مهام Defender اللي طلعت سليمة وبتشتغل. [[Execute]] (اللي هو [[Command]] في الـ XML) **خانة لوحدها**، فالمسافة جواها مش مشكلة: Task Scheduler مش بيقسمها. المشكلة في الدرس كانت في [[/TR]] **قبل** ما يتخزّن. فالفلتر ده بيلاقي «شكل مريب»، مش مهام بايظة.

**فحص أدق:** هل البرنامج اللي في [[Execute]] موجود فعلًا؟ لو [[/TR]] اتقسم غلط، [[Execute]] هيبقى [[C:\Program]] ومش هيتلاقي.

~~~powershell
$exec = foreach ($t in Get-ScheduledTask) {
    foreach ($ac in $t.Actions) {
        if ($ac.CimClass.CimClassName -eq 'MSFT_TaskExecAction' -and $ac.Execute) {
            $path = [Environment]::ExpandEnvironmentVariables($ac.Execute.Trim('"'))
            $found = (Test-Path -LiteralPath $path) -or [bool](Get-Command $path -CommandType Application -ErrorAction SilentlyContinue)
            [pscustomobject]@{ TaskPath = $t.TaskPath; TaskName = $t.TaskName; Execute = $ac.Execute; Found = $found }
        }
    }
}
$missing = $exec | Where-Object { -not $_.Found }
"فيها Exec: $(@($exec).Count)   البرنامج مش موجود: $(@($missing).Count)"
$missing | Where-Object TaskPath -like '\Microsoft\Windows\*' | Select-Object TaskPath, TaskName, Execute | Format-Table -AutoSize
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (الجدول طلع فاضي: ولا مهمة من مهام ويندوز برنامجها ناقص)
فيها Exec: 101   البرنامج مش موجود: 3
~~~

- [[ExpandEnvironmentVariables]]: بيحوّل [[%windir%]] لمساره، زي مهمة الـ defrag.
- [[Trim('"')]]: بيشيل التنصيص لو موجود.
- [[Get-Command -CommandType Application]]: عشان [[Execute]] ممكن يبقى اسم برنامج بس من غير مسار ([[cmd]] مثلًا)، ويتلاقي في الـ PATH.
- التلاتة الناقصين مش تحت [[\Microsoft\Windows\]]، فمش معروضين هنا. على جهازك اعرضهم كلهم: غالبًا برامج اتشالت ومهامها فضلت.` },
            { lvl: 'تطبيق', t: R`ابني [[Show-Argv]]: function بتاخد أي arguments ([[$args]]) وتبعتهم لـ [[argv.js]] وتطبعهم سطر لكل واحد بين [[<>]]. استخدمها تجاوب: [[Show-Argv a "b c" 'd "e"' '']] بيوصل إيه في 7 وفي 5.1؟`, done: R`في 7: [[<a>]] و [[<b c>]] و [[<d "e">]] و [[<>]] (الفاضي بيوصل). وفي 5.1: الفاضي بيختفي والتنصيص الداخلي بيضيع. وكتبت الفرقين.`, sol: R`~~~powershell Show-Argv.ps1
function Show-Argv {
    $json = node "$PWD\argv.js" @args
    $list = $json | ConvertFrom-Json
    "عدد: $(@($list).Count)"
    foreach ($a in $list) { "<$a>" }
}
~~~

- [[@args]]: بيبعت كل الـ arguments اللي وصلت للفانكشن زي ما هي (splatting لـ array).
- [[argv.js]] بيطبع JSON، و [[ConvertFrom-Json]] بيرجّعه list، فنطبع كل عنصر بين [[<>]]. ده بيخلّي المسافات اللي في الأول والآخر، والعنصر الفاضي، باينين.

~~~powershell
Set-Content argv.js 'console.log(JSON.stringify(process.argv.slice(2)))'
. .\Show-Argv.ps1
Show-Argv a "b c" 'd "e"' ''
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
عدد: 4
<a>
<b c>
<d "e">
<>
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1
عدد: 3
<a>
<b c>
<d e>
~~~

**الفرقين:**

1. **العنصر الفاضي [['']]:** 7 بعته كـ argument فاضي ([[<>]])، و 5.1 **شاله** خالص (العدد 3). برنامج مستني argument رابع هيتلخبط.
2. **التنصيص الداخلي [['d "e"']]:** 7 وصّله زي ما هو ([[<d "e">]])، و 5.1 ضيّعه ([[<d e>]]). وده نفس سبب مشكلة [[/TR]] في الدرس.

[[a]] و [[b c]] وصلوا صح في الاتنين: المسافة لوحدها مش مشكلة، المشكلة في التنصيص الداخلي والفاضي.` },
            { lvl: 'تحدي', t: R`على جهاز تجارب أو VM بس: اعمل [[LabTaskTest]] بـ [[schtasks /Create ... /RL LIMITED]] من PowerShell 7 لـ [[C:\Program Files\Lab\app.exe --autostart]]، واقراها بـ [[/XML]]، وبعدين بـ [[New-ScheduledTaskAction]]، وقارن الـ XML، وامسح الاتنين.`, done: R`الـ XML في الاتنين فيه [[Command]] = [[C:\Program Files\Lab\app.exe]] و [[Arguments]] = [[--autostart]]، و [[schtasks /Query /TN LabTaskTest]] بعد المسح بيقول [[ERROR: The system cannot find the file specified.]]`, sol: R`**ده تمرين على جهاز تجارب.** عمل مهمة ومسحها تغيير في الجهاز، فاتكتب هنا من وثائق Microsoft ومتشغّلش، ما عدا الحتت اللي قراية بس.

**على جهاز التجارب، من PowerShell 7:**

~~~powershell
# ١. بـ schtasks (شكل PowerShell 7 لـ /TR)
schtasks /Create /TN LabTaskTest /TR '"C:\Program Files\Lab\app.exe" --autostart' /SC ONLOGON /RL LIMITED /F
$x1 = [xml](schtasks /Query /TN LabTaskTest /XML | Out-String)
$x1.Task.Actions.Exec | Select-Object Command, Arguments

# ٢. بـ New-ScheduledTaskAction
$action  = New-ScheduledTaskAction -Execute 'C:\Program Files\Lab\app.exe' -Argument '--autostart'
$trigger = New-ScheduledTaskTrigger -AtLogOn
Register-ScheduledTask -TaskName LabTaskTest2 -Action $action -Trigger $trigger -RunLevel Limited
$x2 = [xml](schtasks /Query /TN LabTaskTest2 /XML | Out-String)
$x2.Task.Actions.Exec | Select-Object Command, Arguments

# ٣. المسح والتأكد
schtasks /Delete /TN LabTaskTest /F
Unregister-ScheduledTask -TaskName LabTaskTest2 -Confirm:$false
schtasks /Query /TN LabTaskTest
~~~

**المتوقع** (حسب الوثائق والتقسيم اللي في الدرس): الـ XML في الاتنين فيه [[Command]] = [[C:\Program Files\Lab\app.exe]] و [[Arguments]] = [[--autostart]].

**اللي اتجرّب هنا (قراية بس، ومن غير ما حاجة تتسجّل):**

~~~powershell
$action  = New-ScheduledTaskAction -Execute 'C:\Program Files\Lab\app.exe' -Argument '--autostart'
$trigger = New-ScheduledTaskTrigger -AtLogOn
$trigger.Delay = 'PT20S'
$task = New-ScheduledTask -Action $action -Trigger $trigger
"Execute=$($task.Actions[0].Execute)  Arguments=$($task.Actions[0].Arguments)  Delay=$($task.Triggers[0].Delay)"
schtasks /Query /TN LabTaskTest
"exit=$LASTEXITCODE"
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
Execute=C:\Program Files\Lab\app.exe  Arguments=--autostart  Delay=PT20S
ERROR: The system cannot find the file specified.
exit=1
~~~

- [[New-ScheduledTask]] بيبني تعريف المهمة في الذاكرة بس. [[Register-ScheduledTask]] هو اللي بيسجّلها، ومتشغّلش.
- رسالة [[schtasks /Query]] لمهمة مش موجودة: دي اللي لازم تطلع بعد المسح. وكود الخروج 1، فتقدر تفحصه في سكربت.
- [[RunLevel Limited]] و [[/RL LIMITED]] في التجربة: من غير صلاحيات أدمن للمهمة، عشان لو حاجة غلطت الضرر أقل.` },
            { lvl: 'تحدي', t: R`دوّر بنفسك: من [[Get-Help about_Parsing]] (قسم Passing arguments that contain quote characters) ومن [[Get-Help about_Preference_Variables]]، اكتب القيم التلاتة لـ [[$PSNativeCommandArgumentPassing]] والفرق، وجرّب [[Legacy]] على [[argv.js]].`, done: R`كتبت [[Legacy]] و [[Standard]] و [[Windows]]، وإن [[Windows]] الافتراضي على ويندوز، و [[Legacy]] في 7 طلّع نفس نتيجة 5.1 على [[argv.js]].`, sol: R`**ملحوظة:** [[Get-Help about_Parsing]] و [[about_Preference_Variables]] مش متسطّبين على الجهاز ده. الكلام هنا من صفحة about_Parsing على learn.microsoft.com، والتجربة اتشغّلت.

**القيم التلاتة:**

- **[[Legacy]]:** الطريقة القديمة، زي 5.1. التنصيص الداخلي بيضيع، والـ arguments الفاضية بتختفي.
- **[[Standard]]:** التنصيص الداخلي والـ arguments الفاضية بيوصلوا زي ما هم.
- **[[Windows]]:** زي [[Standard]]، بس مع استثناء: لو البرنامج [[cmd.exe]] أو [[cscript.exe]] أو [[wscript.exe]]، أو ملف [[.bat]] أو [[.cmd]] أو [[.js]] أو [[.vbs]] أو [[.wsf]]، بيستخدم [[Legacy]] معاه. ده الافتراضي على ويندوز. وعلى لينكس وماك الافتراضي [[Standard]].

**التجربة:**

~~~powershell
Set-Content argv.js 'console.log(JSON.stringify(process.argv.slice(2)))'
"الافتراضي: $PSNativeCommandArgumentPassing"
foreach ($m in 'Windows', 'Standard', 'Legacy') {
    $PSNativeCommandArgumentPassing = $m
    "--- $m"
    node argv.js /TR '"C:\Program Files\Lab\app.exe" --autostart'
    node argv.js a '' 'd "e"'
}
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
الافتراضي: Windows
--- Windows
["/TR","\"C:\\Program Files\\Lab\\app.exe\" --autostart"]
["a","","d \"e\""]
--- Standard
["/TR","\"C:\\Program Files\\Lab\\app.exe\" --autostart"]
["a","","d \"e\""]
--- Legacy
["/TR","C:\\Program","Files\\Lab\\app.exe --autostart"]
["a","d e"]
~~~

[[Legacy]] طلّع نفس نتيجة 5.1 بالظبط: [[/TR]] اتقسم، والفاضي اختفى، والتنصيص الداخلي ضاع. و [[Windows]] و [[Standard]] متطابقين هنا، لأن [[node.exe]] مش من الاستثناءات.

**ليه ده يهمك:** سكربت مكتوب لـ 5.1 بـ [[\"]] جوه القيم هيبوظ في 7. ولو مش قادر تعدّله دلوقتي، [[$PSNativeCommandArgumentPassing = 'Legacy']] في أوله بيرجّع السلوك القديم (والدرس اتجرّب بالطريقة دي: شكل [[\"]] اشتغل في 7 مع [[Legacy]]). بس ده حل مؤقت. الحل الحقيقي [[New-ScheduledTaskAction]] أو [[ArgumentList]].` },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`Set-Content argv.js 'console.log(JSON.stringify(process.argv.slice(2)))'
node argv.js /TR '"C:\Program Files\Lab\app.exe" --autostart'
node argv.js /TR "\"C:\Program Files\Lab\app.exe\" --autostart"
$psi = [System.Diagnostics.ProcessStartInfo]::new('node')
foreach ($a in "$PWD\argv.js", '/TR', '"C:\Program Files\Lab\app.exe" --autostart') { $psi.ArgumentList.Add($a) }
$psi.UseShellExecute = $false; $psi.RedirectStandardOutput = $true
$p = [System.Diagnostics.Process]::Start($psi); 'psi ' + $p.StandardOutput.ReadToEnd().Trim(); $p.WaitForExit()`, expect: [R`["/TR","\"C:\\Program Files\\Lab\\app.exe\" --autostart"]`, R`["/TR","\\","C:\\Program","Files\\Lab\\app.exe\\ --autostart"]`, R`psi ["/TR","\"C:\\Program Files\\Lab\\app.exe\" --autostart"]`] },
            { os: [R`windows`], sh: R`powershell`, run: R`Set-Content argv.js 'console.log(JSON.stringify(process.argv.slice(2)))'
node argv.js /TR '"C:\Program Files\Lab\app.exe" --autostart'
node argv.js /TR '\"C:\Program Files\Lab\app.exe\" --autostart'`, expect: [R`["/TR","C:\\Program","Files\\Lab\\app.exe --autostart"]`, R`["/TR","\"C:\\Program Files\\Lab\\app.exe\" --autostart"]`] },
          ],
        },
        {
          cmd: "UI Automation",
          pre: ["ps/Start-Process", "ps/Get-Process / Stop-Process", "ps/try / catch"],
          ref: [
            { t: "Microsoft Learn: Add-Type", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/add-type" },
            { t: "Microsoft Learn: Start-Process", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/start-process" },
            { t: "Microsoft Learn: UI Automation overview", url: "https://learn.microsoft.com/en-us/dotnet/framework/ui-automation/ui-automation-overview" },
            { t: "Microsoft Learn: UI Automation control patterns overview", url: "https://learn.microsoft.com/en-us/dotnet/framework/ui-automation/ui-automation-control-patterns-overview" },
            { t: "Microsoft Learn: UI Automation (Win32)", url: "https://learn.microsoft.com/en-us/windows/win32/winauto/entry-uiauto-win32" },
            { t: ".NET: Process.CloseMainWindow", url: "https://learn.microsoft.com/en-us/dotnet/api/system.diagnostics.process.closemainwindow" },
          ],
          title: "دوس على زرار واقرا حالة نافذة من PowerShell (UI Automation)",
          learn: R`تلاقي نافذة برنامج برقم العملية، وتعدّ الكنترولات اللي فيها، وتدوس زرار ([[InvokePattern]]) وتقلب checkbox ([[TogglePattern]]) وتقرا نص ([[ValuePattern]])، وتعرف النافذة minimized ولا لأ، وتقفلها بلطف.`,
          out: R`[[ControlType.Button     Connect]] في القايمة، و [[toggle after: On]]، و [[status: connected]]، و [[state: Minimized]].`,
          desc: R`أداة الـ VPN ليها نافذة (زرار Connect، و checkbox «Share on LAN»، وخانة حالة). عايز تختبرها من سكربت: تدوس Connect وتستنى الحالة تبقى [[connected]]، من غير ما تحرّك الماوس. ده UI Automation: API في ويندوز بيشوف أي نافذة كشجرة عناصر (نافذة ← زراير ← نصوص)، ولكل عنصر «patterns» بتقول تقدر تعمل فيه إيه: [[Invoke]] (دوس)، و [[Toggle]] (اقلب)، و [[Value]] (اقرا/اكتب نص)، و [[Window]] (صغّر/كبّر/حالة).

اتجرّب على نافذة WinForms صغيرة اتعملت للدرس، مش على برنامج حد. وأولوية الدرس قليلة: مهم لو بتعمل برنامج ويندوز وعايز تختبره، أو بتشخّص «النافذة اختفت».`,
          example: R`# Windows (PowerShell):
$f = Start-Process pwsh -ArgumentList '-NoProfile','-File',"$PWD\form.ps1" -PassThru; Start-Sleep 4
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes
$A = [System.Windows.Automation.AutomationElement]
$win = $A::RootElement.FindFirst('Children', (New-Object System.Windows.Automation.PropertyCondition($A::ProcessIdProperty, $f.Id)))
$win.FindAll('Descendants', [System.Windows.Automation.Condition]::TrueCondition) | ForEach-Object { '{0,-22} {1}' -f $_.Current.ControlType.ProgrammaticName, $_.Current.Name }
$btn = $win.FindFirst('Descendants', (New-Object System.Windows.Automation.PropertyCondition($A::NameProperty, 'Connect')))
$btn.GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern).Invoke()
$win.GetCurrentPattern([System.Windows.Automation.WindowPattern]::Pattern).Current.WindowVisualState
(Get-Process -Id $f.Id).CloseMainWindow()`,
          lines: [
            R`شغّل النافذة التجريبية ([[form.ps1]] من الشرح) في عملية لوحدها، و [[-PassThru]] يرجّع object فيه [[Id]]، واستنى تظهر.`,
            R`حمّل مكتبات UI Automation (جزء من .NET على ويندوز، موجودة في 5.1 و 7).`,
            R`اختصار لاسم النوع الطويل عشان السطور اللي جاية تبقى أقصر.`,
            R`من جذر الشجرة (سطح المكتب)، دوّر في الأبناء المباشرين ([[Children]]) على أول نافذة [[ProcessId]] بتاعها رقم عمليتنا.`,
            R`كل العناصر تحت النافذة ([[Descendants]]، و [[TrueCondition]] = من غير فلتر)، واطبع نوع كل واحد واسمه في عمودين.`,
            R`دوّر على العنصر اللي اسمه [[Connect]] (الاسم = النص اللي على الزرار).`,
            R`هات منه [[InvokePattern]] ودوس: البرنامج بيحس إن الزرار اتداس عليه بالظبط زي الماوس.`,
            R`حالة النافذة: [[Normal]] أو [[Minimized]] أو [[Maximized]].`,
            R`اقفل بلطف: [[CloseMainWindow()]] بيبعت رسالة «اقفل» للنافذة (زي الـ X)، فالبرنامج يلحق ينضّف. عكس [[Stop-Process]] اللي بيقتل.`,
          ],
          try: R`احفظ [[form.ps1]] من الشرح، وشغّله بـ [[pwsh]]، وشغّل الأوامر. وبعدين شغّله بـ [[powershell]] (5.1) وكرّر سطر [[FindAll]]: الأنواع طلعت إيه؟ وفي الآخر صغّر النافذة بـ [[SetWindowVisualState]] واقرا [[BoundingRectangle]].`,
          teach: R`## ليه؟

في الحالة الحقيقية كان فيه سؤالين: «الزرار ده بيعمل اللي المفروض؟» من غير ما حد يقعد يدوس، و «النافذة راحت فين؟» (طلعت minimized بحجم صغير جدًا، مش مقفولة). الاتنين بيتجاوبوا من PowerShell بـ UI Automation.

---

## ١. النافذة التجريبية

~~~powershell form.ps1
Add-Type -AssemblyName System.Windows.Forms
$f = New-Object System.Windows.Forms.Form
$f.Text = 'VPN Lab'; $f.Width = 320; $f.Height = 180
$b = New-Object System.Windows.Forms.Button
$b.Text = 'Connect'; $b.Top = 10; $b.Left = 10
$b.Add_Click({ $s.Text = 'connected'; Add-Content (Join-Path $PSScriptRoot 'clicks.log') 'clicked' })
$c = New-Object System.Windows.Forms.CheckBox
$c.Text = 'Share on LAN'; $c.Top = 45; $c.Left = 10; $c.Width = 150
$s = New-Object System.Windows.Forms.TextBox
$s.Name = 'status'; $s.Text = 'idle'; $s.Top = 80; $s.Left = 10
$f.Controls.AddRange(@($b, $c, $s))
[void]$f.ShowDialog()
~~~

زرار لما يتداس بيكتب [[connected]] في خانة الحالة وسطر في [[clicks.log]] (عشان نتأكد إن الدوسة حقيقية)، و checkbox، وخانة نص.

---

## ٢. لاقي النافذة واعرض الشجرة

~~~powershell
$f = Start-Process pwsh -ArgumentList '-NoProfile','-File',"$PWD\form.ps1" -PassThru; Start-Sleep 4
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes
$A = [System.Windows.Automation.AutomationElement]
$win = $A::RootElement.FindFirst('Children', (New-Object System.Windows.Automation.PropertyCondition($A::ProcessIdProperty, $f.Id)))
$win.FindAll('Descendants', [System.Windows.Automation.Condition]::TrueCondition) | ForEach-Object { '{0,-22} {1}' -f $_.Current.ControlType.ProgrammaticName, $_.Current.Name }
~~~

~~~text اتشغّل فعلًا (النافذة شغّالة في PowerShell 7.7، والسكربت كمان)
ControlType.Button     Connect
ControlType.CheckBox   Share on LAN
ControlType.Edit
~~~

| الحتة | معناها |
|---|---|
| [[RootElement]] | سطح المكتب: جذر كل النوافذ |
| [[FindFirst('Children', cond)]] | أول عنصر من الأبناء المباشرين بيطابق الشرط. [[Descendants]] = كل اللي تحت مهما كان عمقه (أبطأ) |
| [[PropertyCondition(ProcessIdProperty, id)]] | شرط: رقم العملية. أضمن من اسم النافذة (ممكن يتكرر أو يتغيّر) |
| [[ControlType]] | النوع: [[Button]] و [[CheckBox]] و [[Edit]] و [[Window]] و [[Pane]]... |
| [[Name]] | النص الظاهر (أو اسم الـ accessibility). خانة النص اسمها فاضي، فبندوّر عليها بالنوع |

### فخ: نفس النافذة في 5.1

لما نفس [[form.ps1]] اتشغّل بـ [[powershell]] (5.1، يعني WinForms على .NET Framework):

~~~text اتشغّل فعلًا (النافذة شغّالة في Windows PowerShell 5.1)
ControlType.Pane       Connect
ControlType.Pane       Share on LAN
ControlType.Pane       idle
Exception calling "GetCurrentPattern" with "1" argument(s): "Unsupported Pattern."
~~~

كل حاجة [[Pane]] ومفيش [[InvokePattern]]. نفس الكود في 7 (WinForms على .NET الحديث) طلّع الأنواع الصح والـ patterns شغّالة. يعني: **البرنامج نفسه** هو اللي بيقرر قد إيه يبان لـ UI Automation، مش السكربت. لو أداتك WinForms، ابنيها على .NET الحديث أو ظبّط الـ accessibility بتاعة الكنترولات.

---

## ٣. دوس، واقلب، واقرا

~~~powershell
$btn = $win.FindFirst('Descendants', (New-Object System.Windows.Automation.PropertyCondition($A::NameProperty, 'Connect')))
$btn.GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern).Invoke()
$chk = $win.FindFirst('Descendants', (New-Object System.Windows.Automation.PropertyCondition($A::NameProperty, 'Share on LAN')))
$tog = $chk.GetCurrentPattern([System.Windows.Automation.TogglePattern]::Pattern)
"toggle before: $($tog.Current.ToggleState)"; $tog.Toggle(); "toggle after: $($tog.Current.ToggleState)"
$edit = $win.FindFirst('Descendants', (New-Object System.Windows.Automation.PropertyCondition($A::ControlTypeProperty, [System.Windows.Automation.ControlType]::Edit)))
"status: $($edit.GetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern).Current.Value)"
~~~

~~~text اتشغّل فعلًا (النافذة في 7.7)
toggle before: Off
toggle after: On
status: connected
~~~

و [[clicks.log]] فيه [[clicked]]: الدوسة وصلت للكود بتاع الزرار.

| الـ pattern | بيعمل إيه | على إيه |
|---|---|---|
| [[InvokePattern]] و [[.Invoke()]] | دوسة | زراير، ولينكات، وعناصر قايمة |
| [[TogglePattern]] و [[.Toggle()]] و [[ToggleState]] | قلب و [[On]]/[[Off]]/[[Indeterminate]] | checkbox وأزرار تشغيل/إيقاف |
| [[ValuePattern]] و [[.Current.Value]] و [[.SetValue()]] | قراية وكتابة نص | خانات النص |
| [[WindowPattern]] | حالة النافذة وقفلها | النافذة نفسها |

---

## ٤. النافذة «اختفت»: minimized ولا مقفولة؟

~~~powershell
$wp = $win.GetCurrentPattern([System.Windows.Automation.WindowPattern]::Pattern)
"state: $($wp.Current.WindowVisualState)  rect: $($win.Current.BoundingRectangle.Width)x$($win.Current.BoundingRectangle.Height)"
$wp.SetWindowVisualState([System.Windows.Automation.WindowVisualState]::Minimized); Start-Sleep -Milliseconds 400
"state: $($wp.Current.WindowVisualState)  rect: $($win.Current.BoundingRectangle.Width)x$($win.Current.BoundingRectangle.Height)"
~~~

~~~text اتشغّل فعلًا (النافذة في 7.7)
state: Normal  rect: 320x180
state: Minimized  rect: 199x34
~~~

نافذة minimized بتفضل موجودة في الشجرة، بس حجمها بيبقى صغير جدًا (هنا 199×34، نفس رقم الحالة الحقيقية بالظبط). فلو لقيت نافذة البرنامج بالحجم ده: مش مقفولة ولا واقعة، متصغّرة.

ولما نفس [[form.ps1]] اشتغل بـ 5.1، نفس الأوامر طلّعت [[state: Normal  rect: 400x225]] وبعد التصغير [[rect: -Infinityx-Infinity]]. الـ ٤٠٠×٢٢٥ = ٣٢٠×١٨٠ × ١.٢٥: الشاشة عليها تكبير ١٢٥٪. والفرق بين النسختين في الـ DPI awareness بتاع العملية اللي شغّالة الفورم. قريته بـ [[GetProcessDpiAwareness]] من [[shcore.dll]] (قراية بس):

~~~text اتشغّل فعلًا · PowerShell 7.7 (نفس form.ps1، مرة بكل شل)
pwsh        DpiAwareness=1 (SystemAware)  rect=320x180
powershell  DpiAwareness=0 (Unaware)  rect=400x225
~~~

عملية [[Unaware]] ويندوز بيكبّر نافذتها كصورة (×١.٢٥)، فالإحداثيات بتطلع بالـ pixels الحقيقية. و [[SystemAware]] البرنامج بيرسم بنفسه، والـ ٣٢٠×١٨٠ اللي في الكود هي اللي بتطلع. (في تشغيل أقدم بـ 7.6 كانت نافذة [[pwsh]] برضه [[400x225]]، فالسلوك ده اتغيّر بين النسخ.) و [[-Infinity]] معناه مستطيل فاضي ([[Rect.Empty]]): النافذة متصغّرة ومالهاش مكان على الشاشة. فـ «حجم صغير» مش القاعدة الوحيدة: [[WindowVisualState]] هو اللي بيقول بثقة.

---

## ٥. اقفل بلطف

~~~powershell
(Get-Process -Id $f.Id).CloseMainWindow()
~~~

~~~text اتشغّل فعلًا
True
~~~

[[True]] = الرسالة اتبعتت. وبعد ثانية [[HasExited]] بقى [[True]]. [[CloseMainWindow()]] زي الضغط على X: البرنامج بيلحق يحفظ وينضّف (ويقدر يرفض، زي «تحفظ التغييرات؟»). [[Stop-Process]] بيقتل على طول، والتنظيف مش بيحصل (وده اللي سبّب قضية «جلسة ماتت وسابت وراها» في تاب التشخيص).

---

## الخلاصة

| عايز | الأمر |
|---|---|
| نافذة برقم عملية | [[RootElement.FindFirst('Children', PropertyCondition(ProcessIdProperty, id))]] |
| كل الكنترولات | [[FindAll('Descendants', TrueCondition)]] |
| دوس | [[InvokePattern]] و [[.Invoke()]] |
| اقلب | [[TogglePattern]] و [[.Toggle()]] |
| اقرا نص | [[ValuePattern]] و [[.Current.Value]] |
| minimized؟ | [[WindowPattern]] و [[WindowVisualState]] |
| اقفل بلطف | [[CloseMainWindow()]] |`,
          deep: {
            why: R`اختبار الواجهة بالإيد بيتنسى ومبيتكررش بنفس الشكل. وسكربت بيدوس ويقرا بيتشغّل بعد كل build. وبرامج قراية الشاشة (لذوي الإعاقة البصرية) بتستخدم نفس الـ API، فلو السكربت شايف زرارك، هي كمان شايفاه.`,
            how: R`كل برنامج بيعرض شجرة UI Automation عن طريق «provider»: WPF و WinForms الحديث و UWP عندهم providers جوّاهم، والبرامج القديمة بيتعملها provider من بره (MSAA proxy) بيشوف كل حاجة كـ [[Pane]] لو مفيش معلومات كفاية. والسكربت (client) بيكلّم البرنامج عن طريق COM بين العمليتين. و [[Invoke()]] بيوصل للبرنامج كأنه حدث دوسة. وفيه حماية اسمها UIPI: عملية عادية متقدرش تبعت أوامر لنافذة عملية أدمن.`,
            when: R`اختبار برنامج ويندوز انت عامله، وأتمتة برنامج داخلي ملوش API، وتشخيص «النافذة راحت فين» أو «الزرار ده متقفل ليه» ([[IsEnabled]]). ومش لبرامج حد تاني بتتخطّى بيه شروطها.`,
            mistakes: R`تدوّر بالاسم والاسم بيتغيّر مع اللغة (دوّر بـ [[AutomationId]] لو البرنامج بيحدده). وتستخدم [[Descendants]] من [[RootElement]] فيلف على كل النوافذ ويبطّأ جدًا. ومتستناش النافذة تظهر ([[Start-Sleep]] أو لفّة). وتحاول تتحكم في نافذة أدمن من نافذة عادية (UIPI بيمنع). وتقفل بـ [[Stop-Process]] والبرنامج كان محتاج ينضّف.`
          },
          sol: R`النافذة في [[pwsh]] (.NET الحديث): [[ControlType.Button     Connect]] و [[ControlType.CheckBox   Share on LAN]] و [[ControlType.Edit]]، و [[toggle before: Off]] و [[toggle after: On]] و [[status: connected]] و [[clicks.log]] فيه [[clicked]]، و [[state: Normal  rect: 320x180]] وبعد التصغير [[state: Minimized  rect: 199x34]] (والنافذة في 5.1: [[400x225]] وبعدها [[-Infinityx-Infinity]])، و [[CloseMainWindow()]] رجّع [[True]] والعملية خرجت. ونفس النافذة في 5.1: كل العناصر [[ControlType.Pane]] و [[GetCurrentPattern]] رمى [[Unsupported Pattern.]] (حتى مع [[EnableVisualStyles()]]).

اتجرّب على ويندوز 11 (تكبير الشاشة ١٢٥٪) والسكربت من 5.1 و 7.7، على نافذة اتعملت للدرس.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: لكل واحد من دول، أنهي pattern؟ تدوس زرار، تعلّم checkbox، تقرا نص خانة، تعرف النافذة متصغّرة.`, done: R`[[InvokePattern]] و [[TogglePattern]] و [[ValuePattern]] و [[WindowPattern]]، وكتبت الـ method أو الـ property لكل واحد.`, sol: R`| عايز | الـ pattern | الـ method أو الـ property |
|---|---|---|
| تدوس زرار | [[InvokePattern]] | [[.Invoke()]] |
| تعلّم checkbox | [[TogglePattern]] | [[.Toggle()]] و [[.Current.ToggleState]] ([[On]] / [[Off]] / [[Indeterminate]]) |
| تقرا نص خانة | [[ValuePattern]] | [[.Current.Value]] (وللكتابة [[.SetValue('...')]]) |
| تعرف النافذة متصغّرة | [[WindowPattern]] | [[.Current.WindowVisualState]] (وللتغيير [[.SetWindowVisualState(...)]]) |

**اتأكد بنفسك:** كل عنصر بيقول هو بيدعم أنهي patterns بـ [[GetSupportedPatterns()]]:

~~~powershell lib/uia.ps1
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes
$A = [System.Windows.Automation.AutomationElement]
function Wait-Window([int]$ProcessId, [int]$TimeoutMs = 6000) {
    $cond = New-Object System.Windows.Automation.PropertyCondition($A::ProcessIdProperty, $ProcessId)
    $sw = [Diagnostics.Stopwatch]::StartNew()
    while ($sw.ElapsedMilliseconds -lt $TimeoutMs) {
        $w = $A::RootElement.FindFirst('Children', $cond)
        if ($w) { return $w }
        Start-Sleep -Milliseconds 300
    }
    throw "النافذة بتاعة العملية $ProcessId مظهرتش في $($TimeoutMs / 1000) ثواني"
}
function Find-ByName($win, [string]$Name) {
    $win.FindFirst('Descendants', (New-Object System.Windows.Automation.PropertyCondition($A::NameProperty, $Name)))
}
~~~

~~~powershell
. .\lib\uia.ps1
$f = Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PWD\form.ps1" -PassThru
try {
    $win = Wait-Window $f.Id
    foreach ($el in @($win) + @($win.FindAll('Descendants', [System.Windows.Automation.Condition]::TrueCondition))) {
        $p = ($el.GetSupportedPatterns() | ForEach-Object { $_.ProgrammaticName -replace 'PatternIdentifiers.Pattern', '' }) -join ', '
        '{0,-20} {1,-14} {2}' -f $el.Current.ControlType.ProgrammaticName, "'$($el.Current.Name)'", $p
    }
} finally { Stop-Process -Id $f.Id -ErrorAction SilentlyContinue }
~~~

~~~text اتشغّل فعلًا · السكربت في PowerShell 7.7 و 5.1 (نفس الناتج)، والنافذة في 7.7
ControlType.Window   'VPN Lab'      Window, Transform
ControlType.Button   'Connect'      Invoke
ControlType.CheckBox 'Share on LAN' Invoke, Toggle
ControlType.Edit     ''             Value, Text
~~~

الـ ٤ اللي في الجدول ظاهرين: [[Invoke]] على الزرار، و [[Toggle]] على الـ checkbox، و [[Value]] على خانة النص، و [[Window]] على النافذة. وكمان [[Transform]] (تحريك وتغيير حجم) و [[Text]] (قراية النص بتفاصيله). والـ checkbox بيدعم [[Invoke]] كمان، لأن الدوسة عليه بتقلبه.

[[Wait-Window]] و [[Find-ByName]] في [[lib/uia.ps1]] هيتستخدموا في باقي التمارين. [[Wait-Window]] متشرحة في التمرين التالت.` },
            { lvl: 'تطبيق', t: R`زوّد على [[form.ps1]] زرار [[Disconnect]] بيكتب [[idle]]، واكتب سكربت بيدوس Connect ويتأكد إن الحالة [[connected]]، ويدوس Disconnect ويتأكد إنها [[idle]]، ويطبع [[PASS]] أو [[FAIL]].`, done: R`السكربت بيطبع [[PASS]] مرتين، ولو غيّرت النص اللي الزرار بيكتبه بيطبع [[FAIL]] ومعاه القيمة اللي اتقرت فعلًا.`, sol: R`**النافذة بزرار Disconnect.** [[form2.ps1]] = [[form.ps1]] وزيادة الزرار ده قبل [[AddRange]]. النص اللي بيكتبه جاي من متغيّر بيئة، عشان نجرّب الحالة الغلط من غير ما نعدّل الفورم:

~~~powershell form2.ps1 (الزيادة بس)
$d = New-Object System.Windows.Forms.Button
$d.Text = 'Disconnect'; $d.Top = 10; $d.Left = 100
$d.Add_Click({ $s.Text = $env:LAB_IDLE_TEXT })
$f.Controls.AddRange(@($b, $d, $c, $s))
~~~

~~~powershell Test-ConnectFlow.ps1
function Test-ConnectFlow([int]$ProcessId) {
    $win = Wait-Window $ProcessId
    $edit = $win.FindFirst('Descendants', (New-Object System.Windows.Automation.PropertyCondition($A::ControlTypeProperty, [System.Windows.Automation.ControlType]::Edit)))
    $val = $edit.GetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern)
    foreach ($step in @(@{ Button = 'Connect'; Expect = 'connected' }, @{ Button = 'Disconnect'; Expect = 'idle' })) {
        (Find-ByName $win $step.Button).GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern).Invoke()
        Start-Sleep -Milliseconds 200
        $got = $val.Current.Value
        if ($got -eq $step.Expect) { "PASS  $($step.Button) -> '$got'" } else { "FAIL  $($step.Button): متوقع '$($step.Expect)' واتقرا '$got'" }
    }
}
~~~

~~~powershell
. .\lib\uia.ps1
. .\Test-ConnectFlow.ps1
foreach ($idle in 'idle', 'idel') {
    "--- الزرار بيكتب '$idle'"
    $env:LAB_IDLE_TEXT = $idle
    $f = Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PWD\form2.ps1" -PassThru
    try { Test-ConnectFlow $f.Id } finally { Stop-Process -Id $f.Id -ErrorAction SilentlyContinue }
}
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و 5.1 (نفس الناتج)
--- الزرار بيكتب 'idle'
PASS  Connect -> 'connected'
PASS  Disconnect -> 'idle'
--- الزرار بيكتب 'idel'
PASS  Connect -> 'connected'
FAIL  Disconnect: متوقع 'idle' واتقرا 'idel'
~~~

**ليه بيشتغل:**

- الخطوات جدول ([[Button]] و [[Expect]])، فزيادة خطوة سطر واحد.
- [[Start-Sleep -Milliseconds 200]] بعد الدوسة: [[Invoke()]] بيبعت الدوسة ويرجع على طول، والبرنامج محتاج لحظة يحدّث الخانة.
- الـ [[FAIL]] فيه القيمة اللي **اتقرت فعلًا** ([['idel']])، فتعرف الغلطة من غير ما تفتح النافذة.
- النافذة بتتقفل في [[finally]] حتى لو حاجة وقعت، فمفيش نوافذ بتفضل مفتوحة بعد التست.` },
            { lvl: 'تطبيق', t: R`صلّح: السكربت ده بيقع أحيانًا بـ [[You cannot call a method on a null-valued expression]]: [[Start-Process pwsh -ArgumentList '-File','form.ps1'; $win = $A::RootElement.FindFirst('Children', $cond)]]. ليه أحيانًا؟ وصلّحه.`, done: R`السبب إن النافذة لسه مظهرتش وقت [[FindFirst]] فرجّع [[$null]]. الإصلاح لفّة بتحاول كل ٣٠٠ ملي ثانية لحد ٦ ثواني، ورسالة واضحة لو مظهرتش، والسكربت مبقاش بيقع في ١٠ تشغيلات ورا بعض.`, sol: R`**ليه «أحيانًا»:** [[Start-Process]] بيرجع أول ما العملية **تبدأ**، مش لما النافذة تظهر. [[pwsh]] محتاج حوالي ثانية يحمّل WinForms ويرسم. فـ [[FindFirst]] على طول بيرجّع [[$null]]، والسطر اللي بعده بيقع. ولما الجهاز يبقى فاضي والسكربت أبطأ شوية، بيعدّي.

**الأصلي في المعمل:**

~~~powershell
$f = Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PWD\form.ps1" -PassThru
$cond = New-Object System.Windows.Automation.PropertyCondition($A::ProcessIdProperty, $f.Id)
$win = $A::RootElement.FindFirst('Children', $cond)
"win is null: $($null -eq $win)"
try { $win.FindAll('Descendants', [System.Windows.Automation.Condition]::TrueCondition) | Out-Null } catch { $_.Exception.Message }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
win is null: True
You cannot call a method on a null-valued expression.
~~~

**الإصلاح:** [[Wait-Window]] اللي في [[lib/uia.ps1]] (التمرين الأول):

- [[Stopwatch]] وبيحاول كل ٣٠٠ ملي ثانية لحد [[TimeoutMs]] (٦ ثواني افتراضيًا).
- أول ما يلاقي النافذة بيرجّعها على طول، مش بيستنى المدة كلها زي [[Start-Sleep 4]].
- لو مظهرتش بيرمي رسالة فيها رقم العملية والمدة، بدل [[null-valued expression]] اللي ملهاش معنى.

**١٠ تشغيلات ورا بعض، وعملية ملهاش نافذة:**

~~~powershell
. .\lib\uia.ps1
$times = foreach ($i in 1..10) {
    $f = Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PWD\form.ps1" -PassThru
    try {
        $sw = [Diagnostics.Stopwatch]::StartNew()
        $w = Wait-Window $f.Id
        $sw.ElapsedMilliseconds
    } finally { Stop-Process -Id $f.Id -ErrorAction SilentlyContinue }
}
"نجح: $(@($times).Count) من 10   أسرع: $(($times | Measure-Object -Minimum).Minimum) ms   أبطأ: $(($times | Measure-Object -Maximum).Maximum) ms"
$n = Start-Process pwsh -ArgumentList '-NoProfile', '-Command', 'Start-Sleep 10' -PassThru -WindowStyle Hidden
try { Wait-Window $n.Id -TimeoutMs 2000 } catch { $_.Exception.Message } finally { Stop-Process -Id $n.Id -ErrorAction SilentlyContinue }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
نجح: 10 من 10   أسرع: 1072 ms   أبطأ: 1157 ms
النافذة بتاعة العملية 42204 مظهرتش في 2 ثواني
~~~

النافذة بتاخد حوالي ثانية تظهر، و [[Wait-Window]] لقاها كل مرة في وقتها. وده أسرع كمان من [[Start-Sleep 4]] بتاع الدرس بـ ٣ ثواني في كل تشغيل.` },
            { lvl: 'تطبيق', t: R`قارن: شغّل [[form.ps1]] مرة بـ [[powershell]] ومرة بـ [[pwsh]]، واعمل جدول بـ [[ControlType]] لكل عنصر في الحالتين، و [[ClassName]] كمان ([[$_.Current.ClassName]]).`, done: R`الجدول بيوري [[Pane]] في 5.1 والأنواع الصح في 7، و [[ClassName]] في 5.1 شكله [[WindowsForms10.BUTTON...]]، وكتبت جملة: الفرق من البرنامج مش من السكربت.`, sol: R`~~~powershell
. .\lib\uia.ps1
foreach ($host_ in 'powershell', 'pwsh') {
    "--- form.ps1 شغّال بـ $host_"
    $f = Start-Process $host_ -ArgumentList '-NoProfile', '-File', "$PWD\form.ps1" -PassThru
    try {
        $win = Wait-Window $f.Id
        $win.FindAll('Descendants', [System.Windows.Automation.Condition]::TrueCondition) | ForEach-Object {
            '{0,-22} {1,-14} {2}' -f $_.Current.ControlType.ProgrammaticName, "'$($_.Current.Name)'", $_.Current.ClassName
        }
    } finally { Stop-Process -Id $f.Id -ErrorAction SilentlyContinue }
}
~~~

~~~text اتشغّل فعلًا · السكربت في PowerShell 7.7
--- form.ps1 شغّال بـ powershell
ControlType.Pane       'Connect'      WindowsForms10.BUTTON.app.0.3c1215d_r13_ad1
ControlType.Pane       'Share on LAN' WindowsForms10.BUTTON.app.0.3c1215d_r13_ad1
ControlType.Pane       'idle'         WindowsForms10.EDIT.app.0.3c1215d_r13_ad1
--- form.ps1 شغّال بـ pwsh
ControlType.Button     'Connect'      WindowsForms10.Button.app.0.297a0d2_r3_ad1
ControlType.CheckBox   'Share on LAN' WindowsForms10.Button.app.0.297a0d2_r3_ad1
ControlType.Edit       ''             WindowsForms10.Edit.app.0.297a0d2_r3_ad1
~~~

| العنصر | 5.1 (.NET Framework) | 7 (.NET الحديث) |
|---|---|---|
| زرار Connect | [[Pane]] | [[Button]] |
| Share on LAN | [[Pane]] | [[CheckBox]] |
| خانة الحالة | [[Pane]]، واسمها [['idle']] (النص نفسه) | [[Edit]]، واسمها فاضي |
| [[ClassName]] | [[WindowsForms10.BUTTON...]] | [[WindowsForms10.Button...]] |

**الجملة:** الفرق من **البرنامج** مش من السكربت. نفس السكربت (7.7) شاف نفس الفورم بشكلين، حسب الشل اللي شغّال الفورم.

- في 5.1، الـ [[ClassName]] لسه بيقول [[BUTTON]] و [[EDIT]]، يعني الكنترول نفسه زرار وخانة نص. بس WinForms القديم مش بيقدّم provider كفاية لـ UI Automation، فبيبان [[Pane]] ومفيش patterns.
- في 7، WinForms الحديث بيقول النوع الصح وبيدعم [[Invoke]] و [[Toggle]] و [[Value]].
- وخد بالك إن خانة النص في 5.1 اسمها [['idle']]، يعني الـ [[Name]] بيطلع فيه النص. فلو بتدوّر بالاسم على خانة، النتيجة بتتغيّر حسب محتواها.` },
            { lvl: 'تحدي', t: R`ابني [[Find-MinimizedWindows]]: بيلف على النوافذ اللي على سطح المكتب ([[Children]] بس) ويطبع اللي حالتها [[Minimized]] برقم العملية واسمها وحجمها.`, done: R`لما تصغّر النافذة التجريبية بتظهر في القايمة بحجم صغير زي [[199x34]]، ولما ترجّعها تختفي منها، والأمر بيخلص في أقل من ثانيتين، ومبيقعش على نافذة مالهاش [[WindowPattern]].`, sol: R`~~~powershell Find-MinimizedWindows.ps1
function Find-MinimizedWindows {
    $wpId = [System.Windows.Automation.WindowPattern]::Pattern
    foreach ($w in $A::RootElement.FindAll('Children', [System.Windows.Automation.Condition]::TrueCondition)) {
        $pat = $null
        if (-not $w.TryGetCurrentPattern($wpId, [ref]$pat)) { continue }
        if ($pat.Current.WindowVisualState -ne 'Minimized') { continue }
        $r = $w.Current.BoundingRectangle
        [pscustomobject]@{ Id = $w.Current.ProcessId; Name = $w.Current.Name; Size = '{0}x{1}' -f $r.Width, $r.Height }
    }
}
~~~

**سطر سطر:**

- [[FindAll('Children', TrueCondition)]] من [[RootElement]]: النوافذ اللي على سطح المكتب بس. مش [[Descendants]]، لأنها هتلف على كل زرار في كل برنامج وتبقى بطيئة جدًا.
- [[TryGetCurrentPattern($wpId, [ref]$pat)]]: بيرجّع [[False]] لو العنصر مالوش [[WindowPattern]] بدل ما يرمي [[Unsupported Pattern.]]. و [[continue]] يعدّيه. ده اللي بيمنع الوقعة على نوافذ زي شريط المهام.
- [[BoundingRectangle]] للحجم، و [[ProcessId]] عشان تعرف البرنامج.

**التجربة على النافذة التجريبية.** صغّرتها وبعدين رجّعتها، وفي كل مرة نديت الفانكشن. وللخصوصية، الناتج بيطبع **عدد** النوافذ المتصغّرة على الجهاز كله، والتفاصيل لنافذتنا بس:

~~~powershell
. .\lib\uia.ps1
. .\Find-MinimizedWindows.ps1
$f = Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PWD\form.ps1" -PassThru
try {
    $win = Wait-Window $f.Id
    $wp = $win.GetCurrentPattern([System.Windows.Automation.WindowPattern]::Pattern)
    foreach ($state in 'Minimized', 'Normal') {
        $wp.SetWindowVisualState($state); Start-Sleep -Milliseconds 500
        $t = Measure-Command { $all = @(Find-MinimizedWindows) }
        $ours = $all | Where-Object Id -eq $f.Id
        "--- بعد $state : كل النوافذ المتصغّرة على الجهاز: $($all.Count) (الوقت {0:N2} ث)" -f $t.TotalSeconds
        if ($ours) { $ours | ForEach-Object { "نافذتنا: Id=<lab>  Name='$($_.Name)'  Size=$($_.Size)" } } else { 'نافذتنا مش في القايمة' }
    }
} finally { Stop-Process -Id $f.Id -ErrorAction SilentlyContinue }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
--- بعد Minimized : كل النوافذ المتصغّرة على الجهاز: 3 (الوقت 0.07 ث)
نافذتنا: Id=<lab>  Name='VPN Lab'  Size=199x34
--- بعد Normal : كل النوافذ المتصغّرة على الجهاز: 2 (الوقت 0.02 ث)
نافذتنا مش في القايمة
~~~

النافذة ظهرت في القايمة بحجم [[199x34]] وهي متصغّرة، واختفت منها لما رجعت. والعدد نزل من 3 لـ 2، يعني الفرق نافذتنا بس. والأمر خلص في أقل من عُشر ثانية، ومفيش نافذة وقّعته.

على جهازك شيل الفلتر واطبع [[Find-MinimizedWindows | Format-Table]] كله. ومن الدرس: نافذة برنامج قديم (زي الفورم وهو شغّال بـ 5.1) ممكن حجمها يطلع [[-Infinityx-Infinity]] وهي متصغّرة. فاعتمد على [[WindowVisualState]] مش على الحجم.` },
          ],
          ci: [
            { os: [R`windows`], sh: R`powershell`, run: R`Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes
[System.Windows.Automation.ControlType]::Button.ProgrammaticName
[System.Windows.Automation.InvokePattern]::Pattern.ProgrammaticName
[System.Windows.Automation.WindowVisualState]::Minimized`, expect: [R`ControlType.Button`, R`InvokePatternIdentifiers.Pattern`, R`Minimized`] },
          ],
        },
        {
          cmd: "Register-ObjectEvent -Action",
          title: "سكربت مراقبة شغّال من شهور ومعملش ولا نسخة: الـ -Action ليه scope لوحده",
          learn: R`تكشف إن بلوك [[-Action]] بيشتغل في module لوحده فـ [[$script:]] جواه مش متغير السكربت، وتعيد كتابة المراقبة بـ [[-SourceIdentifier]] و [[Wait-Event]]، وتعمل debounce وتستثني ملف الداتا، وتقلّم النسخ القديمة بالاسم وتسيب اليدوية.`,
          out: R`المعمل بيطبع [[main loop sees flag = False]] و [[action ran = True]]، وبعد التصليح [[[Change Detected] config.json]] ونسخة واحدة، وبعد الـ retention يفضل ٥ نسخ و [[before_release]].`,
          desc: R`سكربت PowerShell بيراقب فولدر تطبيق ويعمل نسخة احتياطية مع أي تغيير. الشاشة بتقول [[Backup watcher active]]، والملفات بتتعدّل كل يوم، وفولدر النسخ **فاضي**. والسبب سطر واحد: [[Register-ObjectEvent ... -Action { $script:pending = $true }]]. البلوك ده بيشتغل فعلًا، بس في scope لوحده (dynamic module)، فالـ [[$script:pending]] اللي بيغيّره مش هو اللي الـ loop بيقراه.

الحل: تسجّل الحدث من غير [[-Action]] باسم ([[-SourceIdentifier]])، والـ loop نفسه يستنى الأحداث بـ [[Wait-Event]]. وفي نفس الدرس المشكلة التانية اللي ظهرت بعد التصليح: النسخ بقت كتير وكبيرة، فـ retention بيسيب آخر ٥ بالاسم.`,
          pre: ["ps/FileSystemWatcher", "ps/Start-Job"],
          example: R`# Windows (PowerShell):
$w = New-Object System.IO.FileSystemWatcher "$PWD\app"
$w.EnableRaisingEvents = $true
Register-ObjectEvent $w Changed -SourceIdentifier bk.Changed | Out-Null
Set-Content .\app\config.json '{"theme":"light"}'
$ev = Wait-Event -SourceIdentifier bk.Changed -Timeout 2
$ev.SourceEventArgs.Name
Remove-Event -SourceIdentifier bk.Changed
Get-ChildItem .\backups -Directory -Filter 'auto_backup_*' | Sort-Object Name -Descending | Select-Object -Skip 5 | Remove-Item -Recurse -Force -WhatIf
Unregister-Event bk.Changed`,
          lines: [
            R`watcher على فولدر [[app]] اللي جنبك (الفولدر لازم يكون موجود). [[$PWD]] عشان الـ watcher محتاج مسار كامل.`,
            R`من غير السطر ده الـ watcher مبيطلّعش أحداث خالص.`,
            R`سجّل الحدث [[Changed]] باسم [[bk.Changed]] ومن غير [[-Action]]: الأحداث بتتحط في طابور الجلسة، وانت اللي بتسحبها. [[Out-Null]] عشان الأمر بيرجّع object مش محتاجه.`,
            R`غيّر ملف عشان يطلع حدث.`,
            R`استنى لحد ثانيتين أول حدث بالاسم ده. لو مفيش، بيرجّع [[$null]] بعد الـ timeout، والـ loop يكمّل.`,
            R`الملف اللي اتغيّر: [[SourceEventArgs]] هو الـ [[FileSystemEventArgs]] بتاع .NET، و [[Name]] المسار النسبي جوه الفولدر. طبع [[config.json]].`,
            R`شيل الأحداث دي من الطابور، وإلا [[Wait-Event]] الجاي هيرجّع نفس الحدث تاني على طول.`,
            R`الـ retention: النسخ التلقائية بس ([[auto_backup_*]])، مترتبة بالاسم من الأحدث للأقدم (الاسم فيه التاريخ والوقت)، وسيب أول ٥ وامسح الباقي. [[-WhatIf]] بيوريك هيمسح إيه من غير ما يمسح.`,
            R`في الآخر الغي الاشتراك، وإلا الـ watcher يفضل شغّال لحد ما الجلسة تتقفل.`,
          ],
          try: R`في فولدر تجربة: اعمل [[app]] فيه [[config.json]] و [[data.json]]، وشغّل [[mini.ps1]] من الشرح بـ [[pwsh]] و [[powershell]] وشوف السطرين. وبعدين شغّل [[watch-backup.ps1]] بـ [[-Seconds 9]]، وعدّل [[config.json]] و [[data.json]]، واتأكد إن [[data.json]] مطلّعش سطر وإن فيه نسخة واحدة بس.`,
          teach: R`## العَرَض

سكربت [[watch-backup.ps1]] بيشتغل مع ويندوز، ووظيفته يعمل نسخة من فولدر تطبيق (HTML و JS و إعدادات) كل ما ملف يتغيّر. الشاشة بتقول:

~~~text
Backup watcher active on C:\lab\watch\app
~~~

والتطبيق بيتعدّل كل يوم، وفولدر [[backups]] فاضي. والجزء المهم من السكربت القديم:

~~~powershell watch-broken.ps1 (الجزء المهم)
$script:pending = $false
$w = New-Object System.IO.FileSystemWatcher $App
$w.IncludeSubdirectories = $true
$w.EnableRaisingEvents = $true
$null = Register-ObjectEvent $w Changed -Action { $script:pending = $true }
"Backup watcher active on $App"
while ($true) {
    Start-Sleep -Milliseconds 500
    if ($script:pending) {
        "[Change Detected]"
        $script:pending = $false
        Copy-Item $App (Join-Path $Out ("auto_backup_" + (Get-Date -Format 'yyyy-MM-dd_HH-mm-ss'))) -Recurse
    }
}
~~~

شكله سليم: الحدث يعلّم [[pending]]، والـ loop يشوفها ويعمل نسخة.

---

## ١. ترتيب الفحص

١. **نعيدها في معمل** (فولدر تجربة، مش التطبيق الحقيقي): نشغّل السكربت في عملية لوحدها وناتجه في ملف، ونعدّل ملف، ونستنى:

~~~powershell run-lab.ps1 (مختصر)
$p = Start-Process pwsh -ArgumentList '-NoProfile','-File','watch-broken.ps1','-Out',$outDir,'-Seconds','9' -PassThru -NoNewWindow -RedirectStandardOutput $log
Start-Sleep 2
Set-Content .\app\config.json '{"theme":"light"}'
$p.WaitForExit()
Get-Content $log
~~~

~~~text الناتج (7.7 و 5.1)
Backup watcher active on C:\lab\watch\app
stopped
backups:
~~~

ولا نسخة، ولا حتى سطر [[[Change Detected]]]. يعني الـ loop عمره ما شاف [[pending]] بـ [[True]].

٢. **المشكلة قديمة ولا من عندنا؟** شغّلنا النسخة الأصلية زي ما هي قبل أي تعديل: نفس النتيجة. يعني مش حاجة غيّرناها.

٣. **تجربة مصغّرة تفصل السؤالين:** الحدث بيوصل أصلًا؟ ولو وصل، الـ loop بيشوف اللي اتغيّر؟ البلوك يعمل حاجتين: يغيّر المتغير، ويكتب ملف (الملف دليل من بره إنه اشتغل):

~~~powershell mini.ps1
$dir = Join-Path $PSScriptRoot 'src'
New-Item -ItemType Directory $dir -Force | Out-Null
$script:flag = $false
$w = New-Object System.IO.FileSystemWatcher $dir, '*.json'
$w.EnableRaisingEvents = $true
$null = Register-ObjectEvent $w Changed -Action {
    $script:flag = $true
    Set-Content (Join-Path $Event.MessageData 'action-ran.txt') 'yes'
} -MessageData $PSScriptRoot
Remove-Item (Join-Path $PSScriptRoot 'action-ran.txt') -ErrorAction SilentlyContinue
Set-Content (Join-Path $dir 'notes.json') "{$__bt"n$__bt": $(Get-Random)}"
Start-Sleep -Milliseconds 1500
"main loop sees flag = $script:flag"
"action ran = $(Test-Path (Join-Path $PSScriptRoot 'action-ran.txt'))"
Get-EventSubscriber | Unregister-Event
~~~

~~~text الناتج (7.7 و 5.1)
main loop sees flag = False
action ran = True
~~~

البلوك **اشتغل** (الملف اتكتب)، والمتغير اللي الـ loop بيقراه **متغيّرش**. ([[-MessageData]] بيبعت قيمة للبلوك تتقري جواه بـ [[$Event.MessageData]]، لأن [[$PSScriptRoot]] جوه البلوك مش هو بتاع السكربت.)

---

## ٢. السبب: البلوك في module لوحده

~~~powershell mini-scope.ps1 (الجزء المهم)
$job = Register-ObjectEvent $w Changed -Action { "action module: $($ExecutionContext.SessionState.Module.Name)" }
"script module: [$($ExecutionContext.SessionState.Module)]"
"job type: $($job.GetType().Name)"
~~~

~~~text الناتج (7.7، والرقم بيتغيّر كل مرة)
script module: []
job type: PSEventJob
action module: __DynamicModule_37439cba-ea83-451e-8e71-2dd7102256b9
~~~

- [[Register-ObjectEvent -Action]] بيرجّع **job** ([[PSEventJob]])، والبلوك بيشتغل جوه **dynamic module** جديد. وكل module ليه [[script:]] scope بتاعه.
- فـ [[$script:pending = $true]] جوه البلوك عملت متغير جديد في scope الـ module ده، والـ [[$script:pending]] بتاع السكربت فضل [[False]] للأبد.
- ومفيش أي خطأ: تعيين متغير في scope تاني حاجة مسموحة. ودي ليه المشكلة عاشت شهور.

(اللي البلوك بيكتبه بـ [[Write-Output]] بيروح للـ job مش للشاشة، وبيتقري بـ [[Receive-Job $job]]. عشان كده سطر [[action module]] جه من [[Receive-Job]].)

---

## ٣. الحل: من غير [[-Action]]، والـ loop يسحب الأحداث

~~~powershell watch-backup.ps1
param([string]$App = "$PSScriptRoot\app", [string]$Out = "$PSScriptRoot\backups",
      [int]$Seconds = 0, [int]$Keep = 5, [double]$Quiet = 2, [string]$DataFile = 'data.json')
$w = New-Object System.IO.FileSystemWatcher $App
$w.IncludeSubdirectories = $true
$w.EnableRaisingEvents = $true
foreach ($e in 'Changed', 'Created', 'Renamed', 'Deleted') {
    Register-ObjectEvent $w $e -SourceIdentifier "bk.$e" | Out-Null
}
"Backup watcher active on $App"
$last = $null
$end = if ($Seconds) { (Get-Date).AddSeconds($Seconds) } else { [datetime]::MaxValue }
try {
    while ((Get-Date) -lt $end) {
        $ev = Wait-Event -Timeout 1
        if ($ev) {
            $name = $ev.SourceEventArgs.Name
            Remove-Event -EventIdentifier $ev.EventIdentifier
            if ((Split-Path $name -Leaf) -ne $DataFile) {
                "[Change Detected] $name"
                $last = Get-Date
            }
            continue
        }
        if ($last -and ((Get-Date) - $last).TotalSeconds -ge $Quiet) {
            $dest = Join-Path $Out ("auto_backup_" + (Get-Date -Format 'yyyy-MM-dd_HH-mm-ss'))
            Copy-Item $App $dest -Recurse
            "[Backup] $dest"
            $last = $null
            Get-ChildItem $Out -Directory -Filter 'auto_backup_*' |
                Sort-Object Name -Descending |
                Select-Object -Skip $Keep |
                ForEach-Object { Remove-Item $_.FullName -Recurse -Force; "[Pruned] $($_.Name)" }
        }
    }
} finally {
    Get-EventSubscriber | Where-Object SourceIdentifier -like 'bk.*' | Unregister-Event
    "stopped"
}
~~~

| الحتة | بتعمل إيه |
|---|---|
| [[-SourceIdentifier "bk.$e"]] من غير [[-Action]] | الأحداث بتتحط في طابور **الجلسة نفسها**، مفيش module تاني ولا scope تاني |
| [[Wait-Event -Timeout 1]] | بيستنى أي حدث لحد ثانية. مفيش حدث = [[$null]]، فالـ loop يكمّل ويشوف وقت النسخة جه ولا لأ |
| [[Remove-Event -EventIdentifier]] | بيشيل الحدث ده بس من الطابور. من غيره نفس الحدث بيرجع كل لفّة |
| [[$last]] و [[$Quiet]] | **debounce**: الحفظ الواحد بيطلّع أكتر من حدث (شوف الناتج تحت: [[config.json]] مرتين)، فالنسخة بتتعمل بعد ما الفولدر يهدى ثانيتين، مش مع كل حدث |
| [[-ne $DataFile]] | ملف الداتا اللي التطبيق بيكتبه مع كل ضغطة **ميشغّلش** نسخة (بس بيتنسخ مع أي نسخة بسبب ملف تاني) |
| [[try { } finally { }]] | Ctrl+C أو خطأ: الاشتراكات بتتلغي، والـ watcher ميفضلش معلّق |

~~~text الناتج (7.7 و 5.1: نفس المعمل، config.json و index.html و data.json اتعدّلوا)
Backup watcher active on C:\lab\watch\app
[Change Detected] config.json
[Change Detected] config.json
[Change Detected] index.html
[Change Detected] index.html
[Backup] C:\lab\watch\f7\auto_backup_2026-12-22_20-57-21
stopped
backups: auto_backup_2026-12-22_20-57-21
~~~

٤ أحداث ونسخة **واحدة**، و [[data.json]] مطلّعش سطر. والطريقة دي هي اللي في درس «FileSystemWatcher»، بس هنا عرفنا ليه الطريقة التانية مبتشتغلش.

### البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| [[$global:pending]] جوه البلوك | بيشتغل (اتجرّب: [[main loop sees global flag = True]])، بس المتغير بيفضل في الجلسة بعد السكربت، ولو كتبت الاسم غلط في مكان ([[$global:pendng]]) مفيش أي خطأ وترجع لنفس المشكلة |
| تحط النسخ نفسها جوه [[-Action]] | البلوك في scope تاني ومش شايف [[$App]] و [[$Out]] من غير [[-MessageData]]، وأخطاؤه بتروح للـ job ومحدش بيشوفها |
| [[Start-Sleep]] بس وتقارن [[LastWriteTime]] كل شوية | بيشتغل، بس بتلف على كل الملفات كل نص ثانية، وبيفوّت ملف اتمسح |

---

## ٤. المشكلة التانية: الفولدر وصل مئات الميجا

بعد ما المراقبة اشتغلت، ظهرت المشكلة اللي كانت مستخبية: كل نسخة كاملة (عدة ميجا)، وملف الداتا كان بيشغّل نسخة مع كل تعديل في التطبيق. الحل جزئين: [[-ne $DataFile]] (فوق)، و **retention** بعد كل نسخة:

~~~powershell
Get-ChildItem $Out -Directory -Filter 'auto_backup_*' |
    Sort-Object Name -Descending |
    Select-Object -Skip $Keep |
    ForEach-Object { Remove-Item $_.FullName -Recurse -Force }
~~~

- [[-Filter 'auto_backup_*']]: النسخ التلقائية **بس**. نسخة عملتها بإيدك قبل حاجة مهمة ([[before_release]]) مبتتلمسش.
- [[Sort-Object Name -Descending]]: بالاسم مش بالتاريخ. الاسم فيه [[yyyy-MM-dd_HH-mm-ss]]، والشكل ده بيترتب كنص زي ما بيترتب كوقت (السنة الأول، والأرقام بأصفار على الشمال). أما [[LastWriteTime]] فبيتغيّر لو الفولدرات اتنقلت أو اتنسخت: في المعمل الـ ٧ فولدرات اتعملوا في نفس الدقيقة، فالترتيب بالتاريخ كان هيبقى عشوائي.
- [[Select-Object -Skip $Keep]]: عدّي أول ٥ (الأحدث)، والباقي هو اللي يتمسح.

~~~text المعمل (7.7 و 5.1): ٦ نسخ قديمة + before_release + تعديل واحد
before: auto_backup_2026-01-03_10-00-00, ... auto_backup_2026-01-08_10-00-00, before_release
same LastWriteTime minute: 1
[Backup] <out>\auto_backup_2026-12-22_20-57-54
[Pruned] auto_backup_2026-01-04_10-00-00
[Pruned] auto_backup_2026-01-03_10-00-00
after: auto_backup_2026-01-05_10-00-00, auto_backup_2026-01-06_10-00-00, auto_backup_2026-01-07_10-00-00, auto_backup_2026-01-08_10-00-00, auto_backup_2026-12-22_20-57-54, before_release
~~~

٥ تلقائية (الأحدث) و [[before_release]] زي ما هي.

---

## ٥. إزاي تتأكد إنه اتصلح

- نفس المعمل اللي فشل: سطور [[[Change Detected]]] بتظهر، ونسخة واحدة بعد الـ debounce.
- تعديل [[data.json]] لوحده: مفيش سطر ومفيش نسخة.
- ٦ نسخ وهمية: يفضل ٥ والنسخة اليدوية موجودة.
- في 7.7 و 5.1 نفس الناتج.

## ٦. إزاي تمنعها تتكرر

- أي سكربت بيقول «شغّال» يطبع **دليل** على كل حاجة عملها ([[[Change Detected]]] و [[[Backup]]])، مش رسالة في الأول بس. السكربت القديم كان بيطبع [[active]] بس، فمحدش لاحظ.
- اختبر السكربت بالمعمل ده بعد أي تعديل (المعمل نفسه ممكن يبقى اختبار Pester).
- متستخدمش [[-Action]] لحاجة الـ loop محتاج يعرفها. [[-Action]] تمام لحاجة مستقلة (يكتب سطر في لوج لوحده).

---

## ٧. المتغيرات اللي جوه الحدث: [[$Event]] و [[$Sender]] و [[$EventArgs]]

جوه بلوك [[-Action]] PowerShell بيحط تلات متغيرات لوحده. ولو مشيت بحل §٣ (من غير [[-Action]])، نفس المعلومات موجودة على الـ object اللي [[Wait-Event]] بيرجّعه.

~~~powershell
$t = [System.Timers.Timer]::new(200)
$t.AutoReset = $false
$null = Register-ObjectEvent -InputObject $t -EventName Elapsed -SourceIdentifier LabTick -Action {
  "Action: Sender=$($Sender.GetType().Name) Args=$($EventArgs.GetType().Name) Id=$($Event.SourceIdentifier)"
}
$t.Start(); Start-Sleep -Milliseconds 800
Receive-Job -Name LabTick
Unregister-Event LabTick
Register-ObjectEvent -InputObject $t -EventName Elapsed -SourceIdentifier LabTick2
$t.Start()
$e = Wait-Event -SourceIdentifier LabTick2 -Timeout 5
"Loop: Sender=$($e.Sender.GetType().Name) Args=$($e.SourceEventArgs.GetType().Name) Id=$($e.SourceIdentifier)"
$e | Remove-Event
Unregister-Event LabTick2
$t.Dispose()
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطرين)
Action: Sender=Timer Args=ElapsedEventArgs Id=LabTick
Loop: Sender=Timer Args=ElapsedEventArgs Id=LabTick2
~~~

| جوه [[-Action]] | من غير [[-Action]] | فيه إيه |
|---|---|---|
| [[$Sender]] | [[$e.Sender]] | الـ object اللي رمى الحدث (الـ Timer هنا، أو الـ FileSystemWatcher في القضية) |
| [[$EventArgs]] | [[$e.SourceEventArgs]] | تفاصيل الحدث نفسه: في الـ watcher فيها [[FullPath]] و [[ChangeType]] |
| [[$Event]] | [[$e]] نفسه | الحدث كله: [[SourceIdentifier]] و [[TimeGenerated]] والاتنين اللي فوق |

خرج بلوك [[-Action]] مبيطلعش على الشاشة: بيروح للـ job اللي [[Register-ObjectEvent]] عمله، وعشان كده قريناه بـ [[Receive-Job -Name LabTick]]. وده سبب تاني إن §٣ أسهل في التتبّع.

---

## ٨. إدارة الأحداث والـ jobs: [[Get-EventSubscriber]] و [[Get-Event]] و [[Unregister-Event]] و [[Register-EngineEvent]] و [[Stop-Job]]

~~~powershell
$j = Start-Job { Start-Sleep 30 }
$j.State
Stop-Job $j
$j.State
Remove-Job $j
$t = [System.Timers.Timer]::new(100); $t.AutoReset = $false
Register-ObjectEvent -InputObject $t -EventName Elapsed -SourceIdentifier LabQ
(Get-EventSubscriber -SourceIdentifier LabQ).EventName
$t.Start(); Start-Sleep -Milliseconds 500
(Get-Event -SourceIdentifier LabQ).Count
Get-Event -SourceIdentifier LabQ | Remove-Event
(Get-Event -SourceIdentifier LabQ -ErrorAction SilentlyContinue).Count
Unregister-Event LabQ
(Get-EventSubscriber -ErrorAction SilentlyContinue | Where-Object SourceIdentifier -eq LabQ).Count
$t.Dispose()
Register-EngineEvent -SourceIdentifier Lab.Done -Action { Write-Host "got: $($Event.MessageData)" } | Out-Null
New-Event -SourceIdentifier Lab.Done -MessageData 'backup finished' | Out-Null
Start-Sleep -Milliseconds 300
Unregister-Event Lab.Done
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
Running
Stopped
Elapsed
1
0
0
got: backup finished
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[Stop-Job]] | يوقّف job شغّال: الحالة بقت [[Stopped]] بدل ما تستنى الـ 30 ثانية. وبعدها [[Remove-Job]] يشيله من اللستة |
| [[Get-EventSubscriber]] | الاشتراكات اللي في الجلسة: مين مستني أنهي حدث ([[Elapsed]] هنا) |
| [[Get-Event]] | الأحداث اللي وصلت ومستنية حد يسحبها (طابور). وصل [[1]] لأن مفيش [[-Action]] |
| [[Remove-Event]] | يشيل الحدث من الطابور بعد ما تتعامل معاه، وإلا الطابور يكبر |
| [[Unregister-Event]] | يلغي الاشتراك نفسه، فالعدد بقى [[0]] |
| [[Register-EngineEvent]] | يشترك في حدث **PowerShell نفسه** أو حدث انت بتعمله بـ [[New-Event]]، مش حدث .NET object. و [[PowerShell.Exiting]] اسم جاهز بيتنادى لما الجلسة تقفل (من التوثيق) |

الترتيب الصح في الآخر دايمًا: [[Unregister-Event]] ثم [[Remove-Job]] (لو فيه [[-Action]]) ثم [[Dispose()]] للـ object.

---

## الخلاصة

| السؤال | الجواب |
|---|---|
| ليه [[$script:x]] جوه [[-Action]] متغيّرش؟ | البلوك في dynamic module ليه [[script:]] لوحده |
| الطريقة الصح | [[Register-ObjectEvent -SourceIdentifier]] و [[Wait-Event]] و [[Remove-Event]] في الـ loop |
| حدثين لنفس الحفظ | debounce: استنى الفولدر يهدى |
| النسخ كترت | استثني ملف الداتا من الـ trigger، و retention بالاسم ([[Sort-Object Name]] و [[-Skip]]) |
| النسخ اليدوية | فلتر بالبادئة ([[auto_backup_*]]) فمتتلمسش |`,
          deep: {
            why: R`سكربتات المراقبة بتشتغل في الخلفية ومحدش بيبص عليها. لو فشلت في صمت، هتعرف يوم ما تحتاج النسخة. والفخ ده بالذات مفيهوش ولا خطأ، والكود شكله منطقي، فلازم تعرفه مسبقًا.`,
            how: R`[[Register-ObjectEvent]] بيسجّل handler على event في object من .NET. من غير [[-Action]]، كل مرة الحدث يحصل PowerShell بيحط [[PSEventArgs]] في طابور الجلسة ([[Get-Event]] بيعرضه)، و [[Wait-Event]] بيستنى أول واحد. مع [[-Action]]، PowerShell بيعمل [[PSEventJob]] وبيشغّل البلوك جواه في dynamic module، عشان البلوك ميلخبطش متغيرات اللي شغّال وقت ما الحدث وصل. والمتغيرات الأوتوماتيك جواه: [[$Event]] و [[$EventArgs]] و [[$Sender]] و [[$Event.MessageData]].`,
            when: R`أي سكربت بيستنى أحداث: ملفات بتتغيّر، أو عملية بتخلص ([[Exited]] على [[Process]])، أو timer ([[System.Timers.Timer]] و [[Elapsed]]). ولما سكربت «شغّال ومبيعملش حاجة» من غير خطأ.`,
            mistakes: R`[[$script:]] أو متغير عادي جوه [[-Action]] وتفتكر الـ loop هيشوفه. ونسيان [[Remove-Event]] فالحدث يرجع كل لفّة. ونسخة مع كل حدث من غير debounce. وترتيب النسخ بـ [[LastWriteTime]] بعد ما اتنقلت. و retention بيمسح كل الفولدرات مش التلقائية بس. ونسيان [[Unregister-Event]] فالاشتراك يفضل في الجلسة.`,
          },
          sol: R`في 7.7 و 5.1: [[mini.ps1]] طبع [[main loop sees flag = False]] و [[action ran = True]]. والسكربت القديم في المعمل: [[Backup watcher active ...]] و [[stopped]] وفولدر النسخ فاضي. والجديد: [[[Change Detected] config.json]] مرتين و [[[Change Detected] index.html]] مرتين ونسخة واحدة [[auto_backup_...]]، ومفيش سطر لـ [[data.json]]. والـ retention على ٦ نسخ وهمية: اتمسحت أقدم اتنين ([[[Pruned] auto_backup_2026-01-04_10-00-00]] و [[...01-03...]])، وفضل ٥ و [[before_release]].

اتجرّب على ويندوز 11 في PowerShell 7.7 و Windows PowerShell 5.1، في فولدر تجربة.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: ليه [[$script:pending = $true]] جوه [[-Action]] مبيوصلش للـ loop؟ واكتب ٣ أوامر الطريقة الصح بتستخدمها بدلها.`, done: R`كتبت إن البلوك بيشتغل في dynamic module ليه [[script:]] لوحده، والأوامر [[Register-ObjectEvent -SourceIdentifier]] و [[Wait-Event]] و [[Remove-Event]].`, sol: R`البلوك بتاع [[-Action]] بيتحط في **job** من نوع [[PSEventJob]] وبيشتغل جوه **dynamic module** جديد. كل module ليه scope اسمه [[script:]] خاص بيه، فالتعيين عمل متغير جديد هناك، والـ loop بيقرا متغير السكربت اللي فضل [[False]]. ومفيش خطأ لأن التعيين نفسه سليم.

~~~powershell
Register-ObjectEvent $w Changed -SourceIdentifier bk.Changed | Out-Null   # من غير -Action
$ev = Wait-Event -Timeout 1                                              # الـ loop يستنى
Remove-Event -EventIdentifier $ev.EventIdentifier                        # يشيل اللي اتقرا
~~~

الغلطة الشائعة: تصلّحها بـ [[$global:]]. بتشتغل، بس بتسيب متغير في الجلسة، وغلطة في الاسم بترجّع نفس المشكلة في صمت.` },
            { lvl: 'تطبيق', t: R`اكتب اختبار: سكربت [[test-watcher.ps1]] بيعمل فولدر مؤقت فيه [[app\config.json]] و [[app\data.json]]، ويشغّل [[watch-backup.ps1]] بـ [[-Seconds 8]] في عملية لوحدها، ويعدّل الملفين، ويطبع [[PASS]] لو فيه نسخة واحدة بالظبط و [[FAIL]] غير كده. وبعدين جرّبه على [[watch-broken.ps1]].`, done: R`على النسخة الصح بيطبع [[PASS backups=1]]، وعلى القديمة [[FAIL backups=0]]، وكود الخروج 0 و 1، في 7 و 5.1.`, sol: R`~~~powershell test-watcher.ps1
param([string]$Script = 'watch-backup.ps1', [string]$Shell = 'pwsh')
$root = Join-Path ([IO.Path]::GetTempPath()) ("wtest_" + [guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory "$root\app", "$root\backups" -Force | Out-Null
Set-Content "$root\app\config.json" '{"theme":"dark"}'
Set-Content "$root\app\data.json" '{"notes":[]}'
$argv = '-NoProfile', '-File', (Join-Path $PSScriptRoot $Script), '-App', "$root\app", '-Out', "$root\backups", '-Seconds', '8'
$p = Start-Process $Shell -ArgumentList $argv -PassThru -NoNewWindow -RedirectStandardOutput "$root\out.log"
Start-Sleep 2
Set-Content "$root\app\config.json" '{"theme":"light"}'
Set-Content "$root\app\data.json" '{"notes":[1]}'
$p.WaitForExit()
$n = @(Get-ChildItem "$root\backups" -Directory).Count
if ($n -eq 1) { "PASS backups=$n"; $code = 0 } else { "FAIL backups=$n"; $code = 1 }
Remove-Item $root -Recurse -Force
exit $code
~~~

~~~text الناتج
PS> pwsh -NoProfile -File .\test-watcher.ps1
PASS backups=1
PS> pwsh -NoProfile -File .\test-watcher.ps1 -Script watch-broken.ps1
FAIL backups=0
PS> powershell -NoProfile -File .\test-watcher.ps1 -Shell powershell
PASS backups=1
~~~

**ليه كده:** الفولدر المؤقت باسم عشوائي، فالاختبار ميلمسش أي حاجة حقيقية، وبيتمسح في الآخر. الـ watcher في عملية لوحدها عشان الاختبار يعدّل الملفات وهو شغّال، و [[WaitForExit()]] بيستنى الـ [[-Seconds]] يخلصوا. وبنعدّل [[data.json]] كمان عشان نتأكد إنه مبيعملش نسخة زيادة. (السكربت القديم لازم ياخد [[-App]] زي الجديد عشان الاختبار يشتغل عليه.)

الغلطة الشائعة: الاختبار يعدّل الملف قبل ما الـ watcher يبدأ (من غير [[Start-Sleep 2]])، فيفشل على النسخة الصح كمان.` },
            { lvl: 'تطبيق', t: R`بيانات حقيقية: فولدر نسخ فيه أسامي مختلطة: [[auto_backup_2026-02-01_09-00-00]] و [[auto_backup_2026-01-15_18-30-00]] و [[auto_backup_2026-02-01_08-59-59]] و [[auto_backup_2025-12-31_23-59-59]] و [[before_migration]] و [[auto_backup_notes]] (حد سمّاه بإيده). اكتب الـ retention اللي بيسيب آخر ٢ تلقائيين بس، ومبيلمسش الاسم اللي مش على الشكل.`, done: R`بيفضل [[auto_backup_2026-02-01_09-00-00]] و [[auto_backup_2026-02-01_08-59-59]] و [[before_migration]] و [[auto_backup_notes]]، والاتنين التانيين اتمسحوا، و [[-WhatIf]] الأول بيوريك ده قبل المسح.`, sol: R`~~~powershell
$Out = '.\bk'
'auto_backup_2026-02-01_09-00-00','auto_backup_2026-01-15_18-30-00','auto_backup_2026-02-01_08-59-59','auto_backup_2025-12-31_23-59-59','before_migration','auto_backup_notes' |
    ForEach-Object { New-Item -ItemType Directory (Join-Path $Out $_) -Force | Out-Null }
Get-ChildItem $Out -Directory -Filter 'auto_backup_*' |
    Where-Object Name -match '^auto_backup_\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}$' |
    Sort-Object Name -Descending |
    Select-Object -Skip 2 |
    Remove-Item -Recurse -Force
(Get-ChildItem $Out -Directory).Name
~~~

~~~text الناتج (7.7 و 5.1)
auto_backup_2026-02-01_08-59-59
auto_backup_2026-02-01_09-00-00
auto_backup_notes
before_migration
~~~

**ليه:** [[-Filter]] لوحده كان هيدخّل [[auto_backup_notes]]، وكان هيترتب كنص **قبل** كل التواريخ في الترتيب العكسي (حرف [[n]] أكبر من الأرقام)، فكان هيتحسب من «الأحدث» ويمسح نسخة حقيقية بداله. الـ [[-match]] بيسيب الأسامي اللي على الشكل بالظبط بس. والترتيب كنص صح لأن كل خانة طولها ثابت: [[2026-02-01_08-59-59]] قبل [[2026-02-01_09-00-00]].

الغلطة الشائعة: تشغّل المسح من غير [[-WhatIf]] الأول على فولدر حقيقي.` },
            { lvl: 'تحدي', t: R`زوّد على [[watch-backup.ps1]] حد أقصى بالحجم: بعد الـ retention بالعدد، لو مجموع حجم النسخ التلقائية أكبر من [[-MaxMB]]، امسح الأقدم واحدة واحدة لحد ما ينزل تحته، بس سيب أحدث نسخة دايمًا حتى لو هي لوحدها أكبر.`, done: R`مع ٤ نسخ كل واحدة ١ ميجا و [[-MaxMB 2.5]]: بيفضل أحدث ٢، ومع [[-MaxMB 0.1]]: بتفضل الأحدث بس، والنسخ اليدوية مش محسوبة ومش بتتمسح.`, sol: R`~~~powershell prune-size.ps1
param([string]$Out = '.\bk2', [double]$MaxMB = 2.5)
function Get-DirMB($d) { (Get-ChildItem $d -Recurse -File | Measure-Object Length -Sum).Sum / 1MB }
$auto = @(Get-ChildItem $Out -Directory -Filter 'auto_backup_*' | Sort-Object Name -Descending |
          ForEach-Object { [pscustomobject]@{ Dir = $_; MB = (Get-DirMB $_.FullName) } })
$total = ($auto | Measure-Object MB -Sum).Sum
for ($i = $auto.Count - 1; $i -ge 1 -and $total -gt $MaxMB; $i--) {
    Remove-Item $auto[$i].Dir.FullName -Recurse -Force
    $total -= $auto[$i].MB
    "[Pruned] $($auto[$i].Dir.Name) -> {0:N1} MB left" -f $total
}
~~~

~~~text الناتج (٤ نسخ × ١ ميجا، 7.7)
PS> .\prune-size.ps1 -MaxMB 2.5
[Pruned] auto_backup_2026-01-01_10-00-00 -> 3.0 MB left
[Pruned] auto_backup_2026-01-02_10-00-00 -> 2.0 MB left
PS> .\prune-size.ps1 -MaxMB 0.1
[Pruned] auto_backup_2026-01-03_10-00-00 -> 1.0 MB left
~~~

**ليه:** النسخ مترتبة من الأحدث، فاللفّة بتبدأ من آخر عنصر (الأقدم) وبتقف عند [[$i -ge 1]]، يعني العنصر [[0]] (الأحدث) عمره ما بيتمسح. والحجم بيتحسب مرة واحدة ويتطرح، مش بيتقاس تاني بعد كل مسح. والنسخ اليدوية برا [[-Filter]] أصلًا.

الغلطة الشائعة: [[$i -ge 0]]، فمع حد صغير بتمسح كل النسخ ومفيش ولا واحدة.` },
          ],
          ref: [
            { t: "Microsoft Learn: Register-ObjectEvent", url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/register-objectevent" },
            { t: "Microsoft Learn: about_Automatic_Variables ($Event)", url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.core/about/about_automatic_variables" },
            { t: "Microsoft Learn: Wait-Event", url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/wait-event" },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`New-Item -ItemType Directory src -Force | Out-Null
$script:flag = $false
$w = New-Object System.IO.FileSystemWatcher "$PWD\src"
$w.EnableRaisingEvents = $true
$null = Register-ObjectEvent $w Changed -Action { $script:flag = $true }
Set-Content src\a.json '{}'; Start-Sleep 2; Set-Content src\a.json '{"x":1}'; Start-Sleep 2
"flag=$script:flag"
Get-EventSubscriber | Unregister-Event
Register-ObjectEvent $w Changed -SourceIdentifier t.c | Out-Null
Set-Content src\a.json '{"x":2}'
$ev = Wait-Event -SourceIdentifier t.c -Timeout 5
"got=$($ev.SourceEventArgs.Name)"`, expect: [R`flag=False`, R`got=a.json`] },
          ],
        },
        {
          cmd: "Test summary not detected",
          title: "«Test summary not detected» والاختبارات سليمة: برنامج مش موجود وخطأ null في سطر بعيد",
          learn: R`تقرا رسالة [[null-valued expression]] وترجع للسطر اللي فشل قبلها بجد، وتلاقي البرنامج بـ [[Test-Path]] على لستة مسارات، وتخلّي الفشل يقول السبب، وتطلّع ناتج Chrome أو Edge الـ headless بـ redirect لأن [[&]] مرجّعش حاجة.`,
          out: R`السكربت القديم: [[Exception calling "Start"]] وبعده [[You cannot call a method on a null-valued expression.]] وبعده [[Test summary not detected]]. والجديد: [[Browser: msedge.exe]] و [[Tests: 3 / 3 passed.]]، ولو مفيش متصفح: لستة المسارات اللي اتجربت و [[exit 1]].`,
          desc: R`سكربت [[run_tests.ps1]] بيفتح صفحة اختبارات في متصفح headless ويقرا سطر [[TEST_SUMMARY]] من الـ console. على جهاز جديد قال [[Test summary not detected]] والاختبارات نفسها سليمة. السبب: مسار المتصفح مكتوب ثابت والمتصفح ده مش متسطّب، فـ [[Process.Start]] رمى خطأ، والسكربت **كمّل**، و [[$proc]] فضل فاضي، والخطأ اللي باين هو [[null-valued expression]] في سطر بعدها، وآخر سطر بيلوم الاختبارات.

الحل: لستة مسارات مرشّحة وأول واحد موجود ([[Test-Path]])، ولو مفيش: رسالة فيها المسارات اللي اتجربت و [[exit 1]]. و [[$ErrorActionPreference = 'Stop']] عشان أي خطأ يوقف السكربت في مكانه.`,
          pre: ["ps/Test-Path", "ps/try / catch", "ps/Start-Process"],
          example: R`# Windows (PowerShell):
$candidates = "$env:ProgramFiles\Lab\LabBrowser\Application\labbrowser.exe", "$__{env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
$candidates | ForEach-Object { '{0,-6} {1}' -f (Test-Path $_), $_ }
$browser = $candidates | Where-Object { Test-Path $_ } | Select-Object -First 1
Start-Process $browser -ArgumentList '--headless=new', "--user-data-dir=$__bt"$PWD\prof$__bt"", '--enable-logging=stderr', '--v=0', '--dump-dom', "$__bt"$PWD\tests.html$__bt"" -Wait -NoNewWindow -RedirectStandardError err.txt -RedirectStandardOutput dom.txt
Select-String -Path err.txt -Pattern 'TEST_SUMMARY: (.+?)"' | ForEach-Object { $_.Matches[0].Groups[1].Value }`,
          lines: [
            R`لستة المسارات المحتملة بالترتيب اللي تفضّله. [[$env:ProgramFiles]] بدل [[C:\Program Files]] عشان ويندوز ممكن يكون على درايف تاني. و [[$__{env:ProgramFiles(x86)}]] بين أقواس معقوفة لأن الاسم فيه [[(]] و [[)]]، ومن غيرها PowerShell بيقرا [[$env:ProgramFiles]] وبعدها [[(x86)]] كلام.`,
            R`اطبع كل مسار وجنبه موجود ولا لأ. ده الفحص اللي كان هيوفّر ساعة: أول سطر [[False]] هو المسار اللي السكربت القديم كان مكتوب فيه.`,
            R`أول مسار موجود. [[Where-Object]] بيسيب الموجودين بس، و [[Select-Object -First 1]] أولهم. لو مفيش ولا واحد [[$browser]] بيبقى [[$null]]، وده اللي السكربت الكامل بيفحصه.`,
            R`شغّل المتصفح headless واستنى يخلص ([[-Wait]])، والـ stderr في ملف والـ stdout (الـ DOM بعد الـ scripts) في ملف. [[--user-data-dir]] فولدر بروفايل للتجربة بس، عشان ميلمسش بروفايل المتصفح بتاعك. و [[--enable-logging=stderr --v=0]] بيخلي [[console.log]] بتاع الصفحة يطلع في الـ stderr.`,
            R`دوّر في الـ stderr على [[TEST_SUMMARY:]] وخد اللي بعدها لحد علامة التنصيص (السطر شكله [[...CONSOLE:6] "TEST_SUMMARY: 3 / 3 passed.", source: ...]]). طبع [[3 / 3 passed.]].`,
          ],
          try: R`اعمل [[tests.html]] من الشرح، وشغّل [[run_tests_old.ps1]] (المسار الغلط) في 7 و 5.1 واقرا أول خطأ مش آخر واحد. وبعدين المثال. وبعدين غيّر لستة المسارات لمسارات مش موجودة كلها واتأكد إن الرسالة بتقول جرّبت إيه.`,
          teach: R`## العَرَض

مشروع ويب فيه صفحة اختبارات: [[tests.html]] بتشغّل الاختبارات وتكتب في الـ console سطر زي [[TEST_SUMMARY: 3 / 3 passed.]]. وسكربت [[run_tests.ps1]] بيفتحها في متصفح headless ويقرا السطر ده. على جهاز زميل جديد:

~~~text
Test summary not detected
~~~

والاختبارات نفسها سليمة (في المتصفح العادي كلها خضرا). يعني المشكلة في السكربت أو في الجهاز، مش في الكود.

~~~html tests.html
<!doctype html><meta charset="utf-8"><title>lab tests</title>
<script>
const tests = [ ['add', 1 + 1 === 2], ['upper', 'ab'.toUpperCase() === 'AB'], ['slice', [1,2,3].slice(1).length === 2] ];
const passed = tests.filter(t => t[1]).length;
document.title = 'done';
console.log($__btTEST_SUMMARY: $__{passed} / $__{tests.length} passed.$__bt);
</script>
~~~

~~~powershell run_tests_old.ps1
$browser = 'C:\Program Files (x86)\Lab\LabBrowser\Application\labbrowser.exe'
$page = Join-Path $PSScriptRoot 'tests.html'
$psi = New-Object System.Diagnostics.ProcessStartInfo
$psi.FileName = $browser
$psi.Arguments = "--headless=new --enable-logging=stderr --v=0 --dump-dom $__bt"$page$__bt""
$psi.UseShellExecute = $false
$psi.RedirectStandardError = $true
$proc = [Diagnostics.Process]::Start($psi)
$summary = $null
while (($line = $proc.StandardError.ReadLine()) -ne $null) {
    if ($line -match 'TEST_SUMMARY: (.+)') { $summary = $Matches[1] }
}
if (-not $summary) { Write-Host 'Test summary not detected'; exit 1 }
"Tests: $summary"
~~~

---

## ١. اقرا الأخطاء من **فوق**

السكربت كاملًا طلّع ٣ حاجات، والزميل شاف الأخيرة بس:

~~~text الناتج (PowerShell 7.7، المسارات اتقصّرت)
MethodInvocationException: ...\run_tests_old.ps1:8
Line |
   8 |  $proc = [Diagnostics.Process]::Start($psi)
     | Exception calling "Start" with "1" argument(s): "An error occurred trying to start process 'C:\Program Files
     | (x86)\Lab\LabBrowser\Application\labbrowser.exe' with working directory '...\tsum'. The system cannot find the file
     | specified."

InvalidOperation: ...\run_tests_old.ps1:10
Line |
  10 |  while (($line = $proc.StandardError.ReadLine()) -ne $null) {
     | You cannot call a method on a null-valued expression.

Test summary not detected
~~~

~~~text الناتج (Windows PowerShell 5.1)
Exception calling "Start" with "1" argument(s): "The system cannot find the file specified"
    + FullyQualifiedErrorId : Win32Exception
You cannot call a method on a null-valued expression.
    + FullyQualifiedErrorId : InvokeMethodOnNull
Test summary not detected
~~~

الترتيب الحقيقي:

١. السطر ٨: [[Process.Start]] **رمى خطأ** (الملف مش موجود). مش رجّع [[$null]]: رمى exception.
٢. الخطأ ده في PowerShell **بيوقف السطر بس، مش السكربت** (statement-terminating). فالسكربت كمّل للسطر اللي بعده، و [[$proc]] متعيّنش أصلًا فهو [[$null]].
٣. السطر ١٠: [[$proc.StandardError]] على [[$null]] = [[You cannot call a method on a null-valued expression.]] وده كمان وقف السطر بس، فالـ [[while]] اتلغت و [[$summary]] فضل فاضي.
٤. آخر سطر لام الاختبارات.

القاعدة: **أول خطأ هو السبب، والباقي نتايج**. و [[null-valued expression]] معناها دايمًا «متغير فاضي اتستخدم»، فالسؤال: مين كان المفروض يملاه، وليه ممَلاهوش؟

---

## ٢. البرنامج موجود؟

~~~powershell
$candidates = "$env:ProgramFiles\Lab\LabBrowser\Application\labbrowser.exe", "$__{env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
$candidates | ForEach-Object { '{0,-6} {1}' -f (Test-Path $_), $_ }
~~~

~~~text الناتج (الجهاز ده)
False  C:\Program Files\Lab\LabBrowser\Application\labbrowser.exe
True   C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe
True   C:\Program Files\Google\Chrome\Application\chrome.exe
~~~

في الحالة الأصلية المتصفح اللي في المسار الثابت مكانش متسطّب، ومتصفح تاني موجود. و [[$__{env:ProgramFiles(x86)}]]: اسم متغير البيئة فيه أقواس، فلازم [[$__{ }]] حوالين الاسم كله.

---

## ٣. فخ تاني: [[&]] مرجّعش أي ناتج

أول فكرة: نشغّل المتصفح بـ [[&]] ونمسك الناتج:

~~~powershell
$out = & $chrome --headless=new --user-data-dir="$prof" --enable-logging=stderr --v=0 --dump-dom "$page" 2>&1
"lines via & : $(@($out).Count)"
~~~

~~~text الناتج (7.7، Chrome)
lines via & : 0
~~~

صفر سطور، ولا حتى الـ DOM. [[chrome.exe]] و [[msedge.exe]] برامج واجهة (GUI)، و [[&]] رجع فورًا من غير ما يستناهم (في تمرين «قارن وقيس» تحت الوقت طلع [[0.00]] ثانية). اللي اشتغل فعلًا: إنك تشغّله وتربط الـ stderr بنفسك، إما بـ [[Start-Process -RedirectStandardError]] لملف (المثال فوق)، أو بـ [[ProcessStartInfo]] و [[RedirectStandardError]] وتقرا سطر سطر (السكربت الكامل تحت). الاتنين طلّعوا [[3 / 3 passed.]] من Chrome ومن Edge.

والسطر الحقيقي في الـ stderr شكله كده (فيه رقم العملية والوقت ومستوى اللوج):

~~~text
[31396:5100:1222/210342.168:INFO:CONSOLE:6] "TEST_SUMMARY: 3 / 3 passed.", source: file:///.../tests.html (6)
~~~

فالـ regex [['TEST_SUMMARY: (.+?)"']] بياخد لحد علامة التنصيص بس، مش باقي السطر.

---

## ٤. السكربت بعد التصليح

~~~powershell run_tests.ps1
$ErrorActionPreference = 'Stop'
$candidates = @(
    "$env:ProgramFiles\Lab\LabBrowser\Application\labbrowser.exe"
    "$__{env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
    "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
    "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
)
$browser = $candidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) {
    Write-Host 'No browser found. Tried:'
    $candidates | ForEach-Object { Write-Host "  $_" }
    exit 1
}
Write-Host "Browser: $(Split-Path $browser -Leaf)"
$page = Join-Path $PSScriptRoot 'tests.html'
$prof = Join-Path ([IO.Path]::GetTempPath()) ('tsum_' + [guid]::NewGuid().ToString('N').Substring(0, 8))
$psi = New-Object System.Diagnostics.ProcessStartInfo
$psi.FileName = $browser
$psi.Arguments = "--headless=new --user-data-dir=$__bt"$prof$__bt" --enable-logging=stderr --v=0 --dump-dom $__bt"$page$__bt""
$psi.UseShellExecute = $false
$psi.RedirectStandardError = $true
$psi.RedirectStandardOutput = $true
$proc = [Diagnostics.Process]::Start($psi)
$outTask = $proc.StandardOutput.ReadToEndAsync()
$summary = $null
while ($null -ne ($line = $proc.StandardError.ReadLine())) {
    if ($line -match 'TEST_SUMMARY: (.+?)"') { $summary = $Matches[1] }
}
$proc.WaitForExit()
Remove-Item $prof -Recurse -Force -ErrorAction SilentlyContinue
if (-not $summary) { Write-Host 'Test summary not detected'; exit 1 }
"Tests: $summary"
~~~

| الحتة | ليه |
|---|---|
| [[$ErrorActionPreference = 'Stop']] | أي خطأ يوقف السكربت **في مكانه**. لو [[Start]] فشل لأي سبب تاني، الرسالة هتبقى عن [[Start]] مش عن [[null]] بعد سطرين (اتجرّب: [[this line never runs]] متطبعتش وكود الخروج 1) |
| لستة [[$candidates]] | مفيش جهازين زي بعض. ومحطوطة بترتيب التفضيل |
| [[exit 1]] ورسالة بالمسارات | اللي بيقرا يعرف فورًا إيه اللي ناقص ويسطّب إيه |
| [[--user-data-dir]] في فولدر مؤقت | المتصفح الـ headless ميلمسش بروفايلك، ومش بيتخانق مع نافذة مفتوحة |
| [[ReadToEndAsync()]] للـ stdout | لو قريت الـ stderr بس والـ stdout اتملى (الـ DOM ممكن يكون كبير)، البرنامج يستنى حد يقرا والسكربت يستنى الـ stderr يخلص: الاتنين واقفين (deadlock). القراية في الخلفية بتمنع ده |
| [[$null -ne (...)]] | المقارنة بـ [[$null]] على الشمال هي الشكل اللي PSScriptAnalyzer بيطلبه |

~~~text الناتج (7.7 و 5.1)
Browser: msedge.exe
Tests: 3 / 3 passed.
~~~

~~~text ولو مفيش ولا مسار موجود (لستة كلها مسارات وهمية)
No browser found. Tried:
  C:\Program Files\Lab\LabBrowser\Application\labbrowser.exe
  C:\Program Files\Lab\Other\other.exe
~~~

وكود الخروج 1، فأي CI أو سكربت بينادي عليه يعرف إنه فشل.

### البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تغيّر المسار الثابت للمتصفح اللي عندك | هيقع على الجهاز اللي بعده |
| [[try { } catch { }]] حوالين [[Start]] بس | صح، بس لازم يبقى فيه [[exit 1]] ورسالة، وإلا نفس الحكاية. و [[Stop]] بيغطي كل السطور مرة واحدة |
| [[&]] ومسك الناتج | رجّع صفر سطور (فوق) |

---

## ٥. إزاي تتأكد وإزاي تمنعها

- التأكيد: على الجهاز اللي فشل: [[Browser: ...]] و [[Tests: 3 / 3 passed.]]. ولستة وهمية: الرسالة و [[exit 1]].
- المنع: أي سكربت بيشغّل برنامج خارجي يتأكد إنه موجود **قبل** ما يشغّله ([[Test-Path]] أو [[Get-Command -ErrorAction SilentlyContinue]] لو في الـ PATH)، ويقول إيه اللي ناقص. و [[$ErrorActionPreference = 'Stop']] في أول أي سكربت مش تفاعلي.

---

## الخلاصة

| شفت | معناه |
|---|---|
| [[You cannot call a method on a null-valued expression.]] | متغير فاضي. دوّر **فوق** على السطر اللي كان المفروض يملاه |
| [[Exception calling "Start"... cannot find the file]] | البرنامج مش في المسار ده |
| السكربت كمّل بعد خطأ | أخطاء الـ methods بتوقف السطر بس. [[$ErrorActionPreference = 'Stop']] |
| [[&]] على Chrome/Edge مرجّعش حاجة | [[Start-Process -RedirectStandardError]] أو [[ProcessStartInfo]] |`,
          deep: {
            why: R`رسالة الخطأ الأخيرة بتلوم الحاجة الغلط (الاختبارات)، والرسالة اللي قبلها بتلوم [[null]]. لو مقريتش من فوق هتصلّح في المكان الغلط. وده بيتكرر في أي سكربت بيشغّل برنامج خارجي على أجهزة ناس تانية.`,
            how: R`في PowerShell فيه نوعين أخطاء: non-terminating (الأمر بيكمّل، زي [[Get-ChildItem]] على ملف مش موجود من لستة)، و statement-terminating (السطر نفسه بيتلغي والسكربت بيكمّل للسطر اللي بعده). Exception من method في .NET من النوع التاني. [[$ErrorActionPreference = 'Stop']] بيحوّل الاتنين لـ terminating، فالسكربت بيقف (أو [[catch]] بيمسكه). ولما تعمل [[RedirectStandardError]] و [[RedirectStandardOutput]] الاتنين، كل واحد ليه buffer محدود، فلازم تقراهم مع بعض (واحد في الخلفية) عشان البرنامج ميقفش مستني.`,
            when: R`سكربت اختبارات أو build بيشغّل متصفح أو [[node]] أو [[git]] أو [[ffmpeg]] من مسار. وأي سكربت هيتشغّل على جهاز غير جهازك أو في CI. وأي مرة تشوف [[null-valued expression]].`,
            mistakes: R`مسار ثابت لبرنامج. وتقرا آخر خطأ بس. وتفتكر إن [[Process.Start]] بيرجّع [[$null]] لما يفشل (هو بيرمي). ورسالة فشل بتقول النتيجة («summary not detected») مش السبب. ومتصفح headless من غير [[--user-data-dir]] فبيتخانق مع بروفايلك. وتقرا الـ stderr بس وانت عامل redirect للـ stdout كمان.`,
          },
          sol: R`[[run_tests_old.ps1]] في 7.7: [[Exception calling "Start" with "1" argument(s): "An error occurred trying to start process '...labbrowser.exe' with working directory '...'. The system cannot find the file specified."]] وبعده [[You cannot call a method on a null-valued expression.]] وبعده [[Test summary not detected]]. وفي 5.1: [["The system cannot find the file specified"]] و [[Win32Exception]] ونفس الباقي. والمثال: [[False]] للمسار الوهمي و [[True]] لـ Edge و Chrome، و [[3 / 3 passed.]]. و [[&]] على Chrome: [[lines via & : 0]]. و [[run_tests.ps1]]: [[Browser: msedge.exe]] و [[Tests: 3 / 3 passed.]] في 7.7 و 5.1، ومع Chrome بس [[Browser: chrome.exe]] ونفس النتيجة.

اتجرّب على ويندوز 11 (Edge و Chrome متسطّبين) بفولدر بروفايل مؤقت، ومفيش عمليات متصفح فضلت بعد التجربة.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: رتّب الرسايل دي من السبب للنتيجة، وقول أنهي واحدة كانت لازم توقف السكربت: [[Test summary not detected]]، و [[You cannot call a method on a null-valued expression.]]، و [[Exception calling "Start" ... cannot find the file specified]].`, done: R`الترتيب: Start ثم null ثم summary، والأولى هي اللي لازم توقف، والسطر اللي يوقفها [[$ErrorActionPreference = 'Stop']].`, sol: R`١. [[Exception calling "Start" ... cannot find the file specified]]: **السبب**. المتصفح مش في المسار.
٢. [[You cannot call a method on a null-valued expression.]]: نتيجة. [[$proc]] فاضي لأن [[Start]] فشل والسكربت كمّل.
٣. [[Test summary not detected]]: نتيجة النتيجة. مفيش سطور اتقرت.

اللي كان لازم يوقف السكربت هو الأول. والسطر اللي بيعمل كده:

~~~powershell
$ErrorActionPreference = 'Stop'
~~~

وأحسن منه إنك متوصلش لـ [[Start]] أصلًا من غير ما تتأكد إن الملف موجود ([[Test-Path]]).

الغلطة الشائعة: تبدأ من آخر رسالة لأنها اللي قدامك في الشاشة.` },
            { lvl: 'تطبيق', t: R`صلّح الكود البايظ: السكربت ده بيطبع [[ok]] حتى لما الملف مش موجود. خليه يقف على أول خطأ بكود 1 ومن غير ما يطبع [[ok]]، من غير ما تغيّر سطر [[ReadAllText]].

~~~powershell readcfg.ps1
$text = [IO.File]::ReadAllText("$PSScriptRoot\missing.json")
$cfg = $text | ConvertFrom-Json
"port: $($cfg.port)"
'ok'
~~~`, done: R`قبل التصليح بيطبع خطأين وبعدهم [[port: ]] و [[ok]] وكود 0. بعد التصليح بيطبع خطأ واحد بس وكود 1، في 7 و 5.1.`, sol: R`~~~powershell readcfg.ps1
$ErrorActionPreference = 'Stop'
$text = [IO.File]::ReadAllText("$PSScriptRoot\missing.json")
$cfg = $text | ConvertFrom-Json
"port: $($cfg.port)"
'ok'
~~~

~~~text قبل (7.7، و pwsh -File خرج بكود 0)
MethodInvocationException: ...\readcfg.ps1:1
     | Exception calling "ReadAllText" with "1" argument(s): "Could not find file '...\missing.json'."
ConvertFrom-Json: ...\readcfg.ps1:2
     | Cannot bind argument to parameter 'InputObject' because it is null.
port:
ok
~~~

~~~text بعد (7.7، وكود الخروج 1)
ParentContainsErrorRecordException: ...\readcfg.ps1:2
     | Exception calling "ReadAllText" with "1" argument(s): "Could not find file '...\missing.json'."
~~~

**ليه:** exception من method في .NET بيوقف السطر بس. [[$text]] فضل [[$null]]، و [[ConvertFrom-Json]] رمى خطأ تاني ([[because it is null]])، وده كمان وقف السطر بس، فـ [[$cfg.port]] فاضي والسكربت خلص بـ [[ok]] وكود 0. يعني خطأين أحمر والسكربت «نجح». مع [[Stop]] أول خطأ بيوقف كل حاجة وكود الخروج 1 (وفي 5.1 كمان كود 1).

الغلطة الشائعة: تحط [[-ErrorAction Stop]] على [[ConvertFrom-Json]]: الخطأ مش هناك، ده في سطر .NET قبله، و [[-ErrorAction]] مبيشتغلش على methods.` },
            { lvl: 'تطبيق', t: R`ابني دالة [[Find-Tool]] بتاخد اسم برنامج ولستة مسارات: ترجّع أول مسار موجود، ولو مفيش تدوّر في الـ PATH بـ [[Get-Command]]، ولو مفيش ترمي خطأ فيه كل اللي اتجرب. جرّبها على [[git]] و [[node]] وبرنامج وهمي [[labtool]].`, done: R`[[Find-Tool git]] بيرجّع مسار [[git.exe]]، و [[labtool]] بيرمي خطأ فيه المسارات اللي اتجربت و [[PATH]]، في 7 و 5.1.`, sol: R`~~~powershell find-tool.ps1
function Find-Tool {
    param([Parameter(Mandatory)][string]$Name, [string[]]$Candidates = @())
    $hit = $Candidates | Where-Object { Test-Path $_ } | Select-Object -First 1
    if ($hit) { return $hit }
    $cmd = Get-Command $Name -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($cmd) { return $cmd.Source }
    $tried = (@($Candidates) + "PATH ($Name)") -join '; '
    throw "Find-Tool: '$Name' not found. Tried: $tried"
}
Find-Tool git
Find-Tool node -Candidates "$env:ProgramFiles\Lab\node.exe"
try { Find-Tool labtool -Candidates 'C:\Lab\labtool.exe', 'D:\Tools\labtool.exe' } catch { "ERR: $_" }
~~~

~~~text الناتج (7.7 و 5.1، من Git Bash فأول مسار من الـ PATH بتاعه)
C:\Program Files\Git\ucrt64\bin\git.exe
C:\Program Files\nodejs\node.exe
ERR: Find-Tool: 'labtool' not found. Tried: C:\Lab\labtool.exe; D:\Tools\labtool.exe; PATH (labtool)
~~~

**ليه:** المسارات المحددة الأول (لو عايز نسخة بعينها)، وبعدين الـ PATH. [[-CommandType Application]] عشان ميرجّعش alias أو دالة بنفس الاسم (زي [[where]] في PowerShell). و [[throw]] برسالة فيها كل اللي اتجرب، فاللي بينادي يقرر: يوقف، أو [[catch]] ويكمّل.

الغلطة الشائعة: ترجّع [[$null]] لما متلاقيش، فترجع لنفس مشكلة الدرس: null بيظهر بعدين في سطر بعيد.` },
            { lvl: 'تحدي', t: R`قارن وقيس: شغّل صفحة الاختبارات بـ ٣ طرق: [[&]] مع [[2>&1]]، و [[Start-Process -RedirectStandardError]]، و [[ProcessStartInfo]]. لكل طريقة: لقيت [[TEST_SUMMARY]] ولا لأ، وخدت كام ثانية ([[Measure-Command]]). واستخدم فولدر بروفايل مؤقت في كل مرة.`, done: R`جدول ٣ سطور: [[&]] مالقاش، والتانيين لقوا [[3 / 3 passed.]]، والوقت لكل واحد بالثانية، ومفيش عمليات متصفح فضلت بعد التجربة.`, sol: R`~~~powershell compare-runs.ps1
$b = "$__{env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
$page = Join-Path $PSScriptRoot 'tests.html'
function New-Prof { Join-Path ([IO.Path]::GetTempPath()) ('p_' + [guid]::NewGuid().ToString('N').Substring(0, 6)) }
$rows = @()
$p = New-Prof; $found = $null
$t = Measure-Command { $out = & $b --headless=new --user-data-dir="$p" --enable-logging=stderr --v=0 --dump-dom "$page" 2>&1; $found = ($out | Select-String 'TEST_SUMMARY') -ne $null }
$rows += [pscustomobject]@{ Way = '&'; Found = [bool]$found; Sec = [math]::Round($t.TotalSeconds, 1) }
$p = New-Prof
$t = Measure-Command { Start-Process $b -ArgumentList '--headless=new', "--user-data-dir=$__bt"$p$__bt"", '--enable-logging=stderr', '--v=0', '--dump-dom', "$__bt"$page$__bt"" -Wait -NoNewWindow -RedirectStandardError err.txt -RedirectStandardOutput dom.txt }
$rows += [pscustomobject]@{ Way = 'Start-Process'; Found = [bool](Select-String -Path err.txt 'TEST_SUMMARY' -Quiet); Sec = [math]::Round($t.TotalSeconds, 1) }
$p = New-Prof
$t = Measure-Command {
    $psi = New-Object System.Diagnostics.ProcessStartInfo $b, "--headless=new --user-data-dir=$__bt"$p$__bt" --enable-logging=stderr --v=0 --dump-dom $__bt"$page$__bt""
    $psi.UseShellExecute = $false; $psi.RedirectStandardError = $true; $psi.RedirectStandardOutput = $true
    $proc = [Diagnostics.Process]::Start($psi); $null = $proc.StandardOutput.ReadToEndAsync()
    $err = $proc.StandardError.ReadToEnd(); $proc.WaitForExit()
}
$rows += [pscustomobject]@{ Way = 'ProcessStartInfo'; Found = $err -match 'TEST_SUMMARY'; Sec = [math]::Round($t.TotalSeconds, 1) }
$rows | Format-Table -AutoSize
~~~

~~~text الناتج (7.7، Edge، الأرقام بتختلف من جهاز لجهاز)
Way              Found  Sec
---              -----  ---
&                False 0.00
Start-Process     True 1.60
ProcessStartInfo  True 1.30
~~~

**ليه:** الـ [[0.00]] هي الدليل: [[&]] مع برنامج GUI زي Edge **مستناش** البرنامج يخلص ولا ربط الـ stderr بتاعه بالسكربت، فرجع فورًا من غير ولا سطر (والمتصفح كمّل لوحده في الخلفية وخلص). والطريقتين التانيين بيستنوا وبيفتحوا الـ stderr بنفسهم، ووقتهم قريب من بعض، فاختار حسب الاستخدام: [[Start-Process]] لملف تقراه بعدين، و [[ProcessStartInfo]] لو عايز تقرا سطر سطر وهو شغّال.

الغلطة الشائعة: نفس الـ [[--user-data-dir]] في التلاتة ورا بعض: لو عملية لسه مقفلتش، اللي بعدها بيتخانق معاها على البروفايل.` },
          ],
          ref: [
            { t: "Microsoft Learn: about_Preference_Variables ($ErrorActionPreference)", url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.core/about/about_preference_variables" },
            { t: "Microsoft Learn: Process.Start(ProcessStartInfo)", url: "https://learn.microsoft.com/dotnet/api/system.diagnostics.process.start" },
            { t: "Microsoft Learn: ProcessStartInfo.RedirectStandardError (deadlock note)", url: "https://learn.microsoft.com/dotnet/api/system.diagnostics.processstartinfo.redirectstandarderror" },
            { t: "Chrome for Developers: Headless Chrome", url: "https://developer.chrome.com/docs/chromium/headless" },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`$psi = New-Object System.Diagnostics.ProcessStartInfo 'C:\Lab\NoSuch\labbrowser.exe'
$psi.UseShellExecute = $false
$proc = [Diagnostics.Process]::Start($psi)
"after start, proc is null: $($null -eq $proc)"
$candidates = 'C:\Lab\a.exe', 'C:\Lab\b.exe'
$hit = $candidates | Where-Object { Test-Path $_ } | Select-Object -First 1
"hit is null: $($null -eq $hit)"`, expect: [R`after start, proc is null: True`, R`hit is null: True`] },
          ],
        },
        {
          cmd: "[regex]::Replace و MatchEvaluator",
          title: "ملف JSON ٢٨ كيلو منهم ٩٧٪ صور: طلّع الصور لملفات باسم الـ hash",
          learn: R`تعدّ الصور المدفونة في JSON كـ base64، وتطلّعها لملفات اسمها الـ SHA1 بتاع البايتات بـ [[[regex]::Replace]] و MatchEvaluator من غير ما تفك الـ JSON، وتعدّ جوه الـ evaluator صح (hashtable مش [[$count++]])، وتكتب الملف بأمان، وتثبت إن مفيش قيمة اتغيّرت.`,
          out: R`[[replaced (count) = 0]] في النسخة الغلط، وبعد التصليح [[replaced=7 extracted=3 reused=4]] و [[28,599 -> 837 bytes]]، والتشغيل التاني [[replaced=0 extracted=0]]، والتحقق [[images=7 same=22 bad=0]].`,
          desc: R`تطبيق تمارين بيحفظ كل حاجة في ملف [[data.json]]، وكل برنامج تمارين شايل نسخة من صورة التمرين جوه الملف كـ [[data:image/png;base64,...]]. الملف كبر، وأغلبه صور، ونفس الصورة متكررة كذا مرة. الحل وقت الحفظ: كل صورة تتكتب ملف في [[img/uploads]] اسمه **hash البايتات**، والـ JSON ياخد المسار بداله. نفس الصورة = نفس الاسم، فالتكرار بيختفي لوحده، والحفظ التاني مبيعملش حاجة.

والفخ اللي ظهر في النص: العدّاد [[$count++]] جوه الـ scriptblock اللي بيتنادى لكل صورة فضل صفر، لأن الـ scriptblock بيشتغل في scope ابن وبيغيّر نسخة محلية. الحل: hashtable ([[$stats.replaced++]]).`,
          pre: ["ps/ConvertFrom-Json", "ps/Get-FileHash", "ps/النصوص (strings)"],
          example: R`# Windows (PowerShell):
$json = [IO.File]::ReadAllText("$PWD\data.json")
$pattern = '"data:image/(jpeg|png|webp|gif);base64,([A-Za-z0-9+/=]+)"'
([regex]::Matches($json, $pattern)).Count
$bytes = [Convert]::FromBase64String(([regex]::Match($json, $pattern)).Groups[2].Value)
-join ([Security.Cryptography.SHA1]::Create().ComputeHash($bytes) | ForEach-Object { $_.ToString('x2') })
$stats = @{ n = 0 }
$out = [regex]::Replace($json, $pattern, { param($m) $stats.n++; '"IMG' + $stats.n + '"' })
"replaced=$($stats.n) {0:N0} -> {1:N0} bytes" -f $json.Length, $out.Length`,
          lines: [
            R`اقرا الملف كله نص واحد. [[ReadAllText]] بمسار كامل ([[$PWD\...]]) لأن الـ methods بتاعة .NET مش بتعرف الفولدر الحالي بتاع PowerShell.`,
            R`الـ regex: علامة تنصيص، و [[data:image/]]، والنوع في مجموعة رقم ١، و [[;base64,]]، والبيانات (حروف base64 بس) في مجموعة رقم ٢، وعلامة تنصيص. علامات التنصيص جزء من النمط عشان الاستبدال ياخد القيمة كلها.`,
            R`كام صورة في الملف: [[7]].`,
            R`أول صورة: [[Match]] بيرجّع أول تطابق، و [[Groups[2] ]] البيانات، و [[FromBase64String]] بيرجّعها bytes حقيقية.`,
            R`SHA1 للبايتات، وكل byte بيتكتب hex بخانتين ([[x2]])، و [[-join]] بيلزقهم: ٤٠ حرف. ده هيبقى اسم الملف.`,
            R`العدّاد في hashtable: الـ scriptblock هيعدّل جوه نفس الـ object.`,
            R`[[Replace]] بيدوّر على كل تطابق، ولكل واحد بينادي الـ scriptblock ويديله الـ [[Match]] في [[$m]]، واللي البلوك بيرجّعه بيتحط مكان التطابق. هنا للتجربة [["IMG1"]] و [["IMG2"]]... (في السكربت الكامل: المسار).`,
            R`العدد والحجم قبل وبعد بفاصل الآلاف ([[N0]]): [[replaced=7 28,599 -> 473 bytes]].`,
          ],
          try: R`اعمل [[data.json]] بـ [[make-data.ps1]] من الشرح، وشغّل المثال. وبعدين [[extract-broken.ps1]] وشوف العدّاد، وبعدين [[extract-images.ps1]] مرتين ورا بعض، و [[verify.js]] بـ node. وجرّبه كمان من [[powershell]] (5.1) على نسخة جديدة من الملف.`,
          teach: R`## العَرَض

تطبيق تمارين (برامج، وكل برنامج فيه تمارين، وكل تمرين ليه صورة) بيحفظ كل حاجة في [[data.json]]. الصور اتحطت جوه الملف نفسه كـ data URL:

~~~text شكل قيمة صورة في الملف
"image":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA... (آلاف الحروف)"
~~~

ومع الوقت: الملف بقى تقيل، وكل حفظ بيكتبه كله، وكل برنامج فيه نفس التمرين شايل **نسخة** من نفس الصورة. في الحالة الأصلية الملف كان ٤ ميجا، تقريبًا ٣ منهم صور، و ٧٩ صورة منهم ٣٠ بس مختلفين. هنا هنعمل نفس الشكل بملف صغير مخترع.

---

## ١. المعمل: ملف فيه ٣ صور متكررة ٧ مرات

~~~powershell make-data.ps1
$imgs = 1..3 | ForEach-Object {
    $b = New-Object byte[] 3000; (New-Object Random $_).NextBytes($b)
    $b[0]=0x89; $b[1]=0x50; $b[2]=0x4E; $b[3]=0x47
    'data:image/png;base64,' + [Convert]::ToBase64String($b)
}
$data = [ordered]@{
    title = 'Lab workout plan'
    programs = @(
        [ordered]@{ name = 'Push'; days = 3; exercises = @(
            [ordered]@{ name = 'Bench'; sets = 4; image = $imgs[0] },
            [ordered]@{ name = 'Dips'; sets = 3; image = $imgs[1] }) },
        [ordered]@{ name = 'Pull'; days = 2; exercises = @(
            [ordered]@{ name = 'Row'; sets = 4; image = $imgs[2] },
            [ordered]@{ name = 'Bench'; sets = 2; image = $imgs[0] }) },
        [ordered]@{ name = 'Full'; days = 1; exercises = @(
            [ordered]@{ name = 'Bench'; sets = 3; image = $imgs[0] },
            [ordered]@{ name = 'Dips'; sets = 3; image = $imgs[1] },
            [ordered]@{ name = 'Row'; sets = 3; image = $imgs[2]; note = 'keep "back" straight' }) }
    )
}
$data | ConvertTo-Json -Depth 10 -Compress | Set-Content data.json -Encoding utf8
"{0:N0} bytes" -f (Get-Item data.json).Length
~~~

~~~text الناتج
28,599 bytes
~~~

كل «صورة» ٣٠٠٠ byte عشوائي (بـ [[Random]] برقم ثابت، فكل مرة نفس البايتات) وأولها توقيع PNG. ٧ مرات × حوالي ٤٠٠٠ حرف base64 = تقريبًا كل الملف. و [[note]] فيها [[\"]] عشان نتأكد إن الحل مبيبوّظش النص العادي.

---

## ٢. ليه regex مش [[ConvertFrom-Json]]؟

الطريقة «الطبيعية»: [[ConvertFrom-Json]]، وتلف على الشجرة، وتغيّر القيم، و [[ConvertTo-Json]]. بس:

- لازم تعرف **كل** مكان ممكن تبقى فيه صورة (تمرين، وصورة بروفايل، وغلاف برنامج...). الـ regex بيلاقي أي قيمة شكلها صورة في أي مكان.
- [[ConvertTo-Json]] بيعيد كتابة الملف كله: ترتيب، ومسافات، و [[-Depth]] لو نسيته بيقص الشجرة (درس [[ConvertTo-Json -Depth]]). الـ regex بيغيّر القيم دي بس وكل حرف تاني زي ما هو.
- الحفظ بيحصل على السيرفر مع كل تعديل، فالأخف أحسن.

والنمط آمن هنا لأن base64 مفيهوش [["]] ولا [[\]]، فمستحيل يمسك حتة من قيمة تانية.

---

## ٣. أول محاولة: العدّاد فضل صفر

~~~powershell extract-broken.ps1
param([string]$Path = 'data.json', [string]$Dir = 'img\uploads')
$json = [IO.File]::ReadAllText((Resolve-Path $Path))
New-Item -ItemType Directory $Dir -Force | Out-Null
$count = 0
$pattern = '"data:image/(jpeg|png|webp|gif);base64,([A-Za-z0-9+/=]+)"'
$out = [regex]::Replace($json, $pattern, {
    param($m)
    $count++
    $bytes = [Convert]::FromBase64String($m.Groups[2].Value)
    $hash = -join ([Security.Cryptography.SHA1]::Create().ComputeHash($bytes) | ForEach-Object { $_.ToString('x2') })
    $ext = $m.Groups[1].Value -replace 'jpeg', 'jpg'
    $rel = "img/uploads/$hash.$ext"
    $file = Join-Path $Dir "$hash.$ext"
    if (-not (Test-Path $file)) { [IO.File]::WriteAllBytes((Join-Path (Resolve-Path $Dir) "$hash.$ext"), $bytes) }
    '"' + $rel + '"'
})
"replaced (count) = $count"
~~~

~~~text الناتج (7.7 و 5.1)
replaced (count) = 0
~~~

والملفات اتكتبت فعلًا (٣ ملفات في [[img\uploads]]). يعني البلوك اشتغل ٧ مرات، والعدّاد صفر.

**ليه؟** الـ scriptblock لما بيتنادى (هنا كـ MatchEvaluator، أو بـ [[&]]) بيشتغل في **scope ابن**. [[$count++]] جواه بيقرا [[$count]] من الأب (0)، ويكتب النتيجة في متغير **جديد** في الـ scope الابن. والابن بيموت بعد كل نداء. فالأب فضل 0. تجربة أصغر:

~~~powershell scope-demo.ps1
$count = 0; $stats = @{ n = 0 }
$sb = { $count++; $stats.n++ }
1..3 | ForEach-Object { & $sb }
"count=$count stats.n=$($stats.n)"
~~~

~~~text الناتج (7.7)
count=0 stats.n=3
~~~

[[$stats]] hashtable: الابن بيقرا **نفس الـ object** من الأب ويغيّر جواه، مش بيعمل متغير جديد. فالعدّ بيوصل. ونفس الفكرة اللي في درس [[Register-ObjectEvent -Action]]: البلوك مش شايف متغيراتك زي ما انت فاكر.

---

## ٤. السكربت بعد التصليح

~~~powershell extract-images.ps1
param([string]$Path = 'data.json', [string]$Root = $PWD)
$full = (Resolve-Path $Path).Path
$dir = Join-Path $Root 'img\uploads'
New-Item -ItemType Directory $dir -Force | Out-Null
$json = [IO.File]::ReadAllText($full)
$stats = @{ replaced = 0; extracted = 0; reused = 0 }
$sha = [Security.Cryptography.SHA1]::Create()
$pattern = '"data:image/(jpeg|png|webp|gif);base64,([A-Za-z0-9+/=]+)"'
$out = [regex]::Replace($json, $pattern, {
    param($m)
    $bytes = [Convert]::FromBase64String($m.Groups[2].Value)
    $hash = -join ($sha.ComputeHash($bytes) | ForEach-Object { $_.ToString('x2') })
    $ext = $m.Groups[1].Value -replace '^jpeg$', 'jpg'
    $file = Join-Path $dir "$hash.$ext"
    if (Test-Path $file) { $stats.reused++ } else { [IO.File]::WriteAllBytes($file, $bytes); $stats.extracted++ }
    $stats.replaced++
    '"img/uploads/' + $hash + '.' + $ext + '"'
})
if ($stats.replaced -gt 0) {
    $tmp = "$full.tmp"
    [IO.File]::WriteAllText($tmp, $out, (New-Object Text.UTF8Encoding $false))
    Move-Item $tmp $full -Force
}
"replaced=$($stats.replaced) extracted=$($stats.extracted) reused=$($stats.reused)"
"{0:N0} -> {1:N0} bytes" -f $json.Length, $out.Length
~~~

| الحتة | ليه |
|---|---|
| [[$stats = @{ ... }]] | العدّادات جوه object واحد، فالـ evaluator بيعدّ صح |
| اسم الملف = SHA1 للبايتات | نفس الصورة دايمًا نفس الاسم، فالتكرار بيتشال من غير جدول ولا مقارنة. واسم مش ممكن يتخانق مع صورة تانية |
| [[if (Test-Path $file)]] | الصورة موجودة من قبل: متكتبهاش تاني، بس العدّ يفرّق بين [[extracted]] و [[reused]] |
| [[$dir]] مسار كامل | [[WriteAllBytes]] بتاع .NET مش بيعرف الفولدر الحالي بتاع PowerShell |
| [['^jpeg$']] | الامتداد [[jpg]]. والـ [[^]] و [[$]] عشان ميغيّرش أي حاجة غير الكلمة كلها |
| [[if ($stats.replaced -gt 0)]] | مفيش صور = متلمسش الملف خالص |
| ملف [[.tmp]] ثم [[Move-Item -Force]] | لو السكربت وقع وهو بيكتب، الملف الأصلي سليم. والـ move على نفس الدرايف عملية واحدة |
| [[UTF8Encoding $false]] | UTF-8 من غير BOM، زي ما أغلب البرامج متوقعة الـ JSON |

~~~text الناتج (7.7، أول مرة ثم تاني مرة)
replaced=7 extracted=3 reused=4
28,599 -> 837 bytes
replaced=0 extracted=0 reused=0
837 -> 837 bytes
~~~

- ٧ صور اتبدّلوا، ٣ ملفات اتكتبوا (المختلفين)، و ٤ مرات الصورة كانت موجودة.
- الملف من ٢٨٬٥٩٩ لـ ٨٣٧ byte.
- **idempotent**: التشغيل التاني ملقاش ولا [[data:image]]، فمعملش حاجة. وده مهم لأنه بيتشغّل مع **كل** حفظ.
- في 5.1 على نسخة جديدة من نفس الملف: نفس الأرقام بالظبط.

والقيمة في الملف بقت كده:

~~~text
{"title":"Lab workout plan","programs":[{"name":"Push","days":3,"exercises":[{"name":"Bench","sets":4,"image":"img/uploads/2e83afcbb58bdcd1ee17933bd9f8554c91d8ad5b.png"},...
~~~

---

## ٥. اثبت إن مفيش حاجة اتبوّظت

«الحجم صغر» مش دليل. الدليل: نمشي على الشجرتين (قبل وبعد) مع بعض، وكل صورة لازم تبقى اتبدّلت بمسار، وبايتات الملف = بايتات الـ base64، وكل قيمة تانية زي ما هي:

~~~js verify.js
const fs = require('fs'), path = require('path');
const [orig, now, root] = process.argv.slice(2);
const a = JSON.parse(fs.readFileSync(orig, 'utf8').replace(/^\uFEFF/, ''));
const b = JSON.parse(fs.readFileSync(now, 'utf8').replace(/^\uFEFF/, ''));
let same = 0, images = 0, bad = 0;
(function walk(x, y, at) {
  if (typeof x === 'string' && x.startsWith('data:image/')) {
    images++;
    const bytes = Buffer.from(x.split(',')[1], 'base64');
    const file = path.join(root, y);
    if (!fs.existsSync(file) || !bytes.equals(fs.readFileSync(file))) { bad++; console.log('BAD', at); }
  } else if (x && typeof x === 'object') {
    for (const k of Object.keys(x)) walk(x[k], y?.[k], at + '.' + k);
    if (Object.keys(x).length !== Object.keys(y || {}).length) { bad++; console.log('KEYS', at); }
  } else if (x === y) same++; else { bad++; console.log('DIFF', at, x, y); }
})(a, b, '$');
console.log($__btimages=$__{images} same=$__{same} bad=$__{bad}$__bt);
process.exit(bad ? 1 : 0);
~~~

~~~bash
node verify.js data.orig.json data.json .
~~~

~~~text الناتج
images=7 same=22 bad=0
~~~

[[data.orig.json]] نسخة اتاخدت **قبل** التشغيل الأول. و [[replace(/^\uFEFF/, '')]] عشان الملف الأصلي اتكتب بـ [[Set-Content -Encoding utf8]] ومعاه BOM في 7، و [[JSON.parse]] بيرفضه. و ٢٢ قيمة عادية (أسامي وأرقام والـ note اللي فيها [[\"]]) زي ما هي.

---

## ٦. الحاجات اللي حوالين السكربت في التطبيق الحقيقي

- السيرفر بيشغّل نفس الكلام وقت الحفظ، قبل ما يكتب الملف. فالصور الجديدة اللي اليوزر بيرفعها بتطلع لوحدها.
- الصفحة بتعرض [[<img src="img/uploads/...png">]] عادي.
- زرار «نزّل نسختي» محتاج الملف **كامل لوحده** (يتفتح على جهاز تاني من غير السيرفر). فالصفحة قبل التنزيل بتجيب كل صورة بـ [[fetch]] وترجّعها data URL بـ [[FileReader.readAsDataURL]]. ده كود متصفح من وثائق MDN، ومتجرّبش في الدرس ده.

### البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| [[ConvertFrom-Json]] وتعديل الشجرة | لازم تعرف أماكن الصور كلها، وبيعيد كتابة الملف كله، وفخ [[-Depth]] |
| اسم الملف رقم متسلسل ([[img1.png]]) | نفس الصورة تتكتب ٣ مرات بأسامي مختلفة، والتشغيل التاني يكتبها تاني |
| [[$global:count]] للعدّ | بيشتغل، بس بيسيب متغير في الجلسة. الـ hashtable أنضف |
| [[$json -replace $pattern, { ... }]] | أقصر، بس في 7 بس. في 5.1 الـ scriptblock بيتحط **كنص** في الناتج (اتجرّب: [[a $n.c++; "<$(a1 b22 c333.Value.Length)>"]]) |
| تمسح الصور من الملف وخلاص | بتخسر بيانات |

---

## الخلاصة

| عايز | استخدم |
|---|---|
| تستبدل كل تطابق بحاجة محسوبة | [[[regex]::Replace($text, $pattern, { param($m) ... })]] |
| تعدّ جوه البلوك | hashtable: [[$stats.n++]]، مش [[$count++]] |
| اسم ثابت لنفس المحتوى | SHA1 (أو SHA256) للبايتات |
| تكتب الملف بأمان | [[.tmp]] ثم [[Move-Item -Force]] |
| تثبت إن الحل سليم | تمشي على الشجرتين وتقارن، مش تبص على الحجم |`,
          deep: {
            why: R`أي تطبيق بيحفظ JSON بييجي عليه يوم يتحط فيه ملف جوه نص (صورة، أو PDF، أو صوت). وكل الأدوات بتبطأ: الحفظ، والتحميل، والـ backup، و [[git diff]]. والفصل بالـ hash بيحل التلاتة مرة واحدة: حجم، وتكرار، و idempotent.`,
            how: R`[[[regex]::Replace]] ليه overload بياخد [[MatchEvaluator]] (delegate بياخد [[Match]] ويرجّع [[string]])، و PowerShell بيحوّل الـ scriptblock لـ delegate لوحده. الـ scriptblock المحوّل بيشتغل في scope ابن جديد مع كل نداء، فالتعيين لمتغير بيعمل نسخة محلية، لكن تعديل object موجود (hashtable أو list) بيوصل للأب. و SHA1 كفاية هنا لأننا بنستخدمه اسم مش حماية (لو حد ممكن يتعمّد يعمل تصادم، استخدم SHA256).`,
            when: R`ملف إعدادات أو داتا فيه صور أو ملفات base64، وتصدير من أداة بيحط كل حاجة inline، وأي استبدال محتاج حسبة لكل تطابق (تحويل عملة، تنسيق تواريخ، إخفاء أرقام كروت في لوج).`,
            mistakes: R`[[$count++]] جوه الـ evaluator. و [[ConvertTo-Json]] من غير [[-Depth]]. ورقم متسلسل بدل hash. وكتابة الملف مباشرة فوق الأصلي. ومسار نسبي مع [[WriteAllBytes]]. و [[-replace]] بـ scriptblock في سكربت لازم يشتغل على 5.1. والحكم بالحجم بدل ما تقارن القيم.`,
          },
          sol: R`[[make-data.ps1]]: [[28,599 bytes]]. المثال: [[7]] وبعده hash أول صورة [[2e83afcbb58bdcd1ee17933bd9f8554c91d8ad5b]] و [[replaced=7 28,599 -> 473 bytes]] (7.7 و 5.1). [[extract-broken.ps1]]: [[replaced (count) = 0]] في الاتنين، و ٣ ملفات اتكتبت. [[scope-demo.ps1]]: [[count=0 stats.n=3]]. [[extract-images.ps1]]: [[replaced=7 extracted=3 reused=4]] و [[28,599 -> 837 bytes]]، والتشغيل التاني [[replaced=0 extracted=0 reused=0]]، ومن 5.1 على نسخة جديدة نفس الأرقام. و [[verify.js]]: [[images=7 same=22 bad=0]] وكود 0.

اتجرّب على ويندوز 11 في PowerShell 7.7 و 5.1 و Node 22، في فولدر تجربة.`,
          practice: [
            { lvl: 'سريع', t: R`اقرا وتوقّع: إيه اللي هيتطبع؟ [[$n = 0; $h = @{ n = 0 }; 'a1b2c3' -replace '\d', 'X' | Out-Null; [regex]::Replace('a1b2c3', '\d', { param($m) $n++; $h.n++; 'X' })]] وبعدها [["$n $($h.n)"]].`, done: R`توقعت [[aXbXcX]] وبعده [[0 3]]، وعارف ليه [[$n]] فضل صفر.`, sol: R`~~~powershell
$n = 0; $h = @{ n = 0 }
[regex]::Replace('a1b2c3', '\d', { param($m) $n++; $h.n++; 'X' })
"$n $($h.n)"
~~~

~~~text الناتج (7.7 و 5.1)
aXbXcX
0 3
~~~

**ليه:** الـ evaluator اتنادى ٣ مرات (رقم لكل تطابق)، ورجّع [['X']] كل مرة. [[$n++]] عمل [[$n]] محلي في scope البلوك ومات معاه، و [[$h.n++]] عدّل جوه نفس الـ hashtable اللي بره.

الغلطة الشائعة: تفتكر إن البلوك زي [[foreach]] بيشتغل في نفس الـ scope. [[foreach]] (الكلمة) آه، لكن أي scriptblock بيتنادى (بـ [[&]] أو كـ delegate) لأ.` },
            { lvl: 'تطبيق', t: R`بيانات حقيقية: إخفاء أرقام كروت في لوج. اعمل [[pay.log]] فيه ٤ سطور فيهم أرقام كروت ١٦ رقم (مخترعة) ومبالغ، واستبدل كل رقم كارت بـ [[****-****-****-1234]] (آخر ٤ بس)، واعدّ كام كارت اتخفى، وكام كارت **مختلف**.`, done: R`الناتج مفيهوش ولا رقم ١٦ خانة، والمبالغ زي ما هي، والعدّ [[masked=4 distinct=3]] لو كارت اتكرر.`, sol: R`~~~powershell mask.ps1
@'
2026-01-02 pay 120.50 card=4111111111111111 ok
2026-01-02 pay 75.00 card=5500005555555559 ok
2026-01-03 pay 12.00 card=4111111111111111 declined
2026-01-03 pay 300.00 card=340000000000009x ok
2026-01-04 pay 9.99 card=6011000990139424 ok
'@ | Set-Content pay.log
$stats = @{ masked = 0; seen = @{} }
$text = Get-Content pay.log -Raw
$out = [regex]::Replace($text, '\b\d{12}(\d{4})\b', {
    param($m)
    $stats.masked++
    $stats.seen[$m.Value] = $true
    '****-****-****-' + $m.Groups[1].Value
})
$out
"masked=$($stats.masked) distinct=$($stats.seen.Count)"
~~~

~~~text الناتج (7.7 و 5.1)
2026-01-02 pay 120.50 card=****-****-****-1111 ok
2026-01-02 pay 75.00 card=****-****-****-5559 ok
2026-01-03 pay 12.00 card=****-****-****-1111 declined
2026-01-03 pay 300.00 card=340000000000009x ok
2026-01-04 pay 9.99 card=****-****-****-9424 ok

masked=4 distinct=3
~~~

**ليه:** [[\b\d{12}(\d{4})\b]] = ١٦ رقم بالظبط بين حدود كلمة، وآخر ٤ في مجموعة. السطر الرابع فيه ١٥ رقم وحرف، فمش كارت ومتلمسش (حالة طرفية مقصودة). والـ [[seen]] hashtable جوه [[$stats]] بيعدّ المختلف، لأن نفس الكارت بيتكتب في نفس المفتاح.

الغلطة الشائعة: [[\d{16}]] من غير [[\b]]، فيمسك أول ١٦ رقم من رقم أطول (زي رقم عملية من ٢٠ رقم).` },
            { lvl: 'تطبيق', t: R`اكتب اختبار: [[test-extract.ps1]] بيعمل فولدر مؤقت، وينسخ فيه [[data.json]] الأصلي، ويشغّل [[extract-images.ps1]] مرتين، ويتأكد من ٣ حاجات: التشغيل الأول [[extracted]] = عدد الصور المختلفة، والتاني [[replaced=0]]، ومفيش [[data:image]] في الملف. ويطبع [[PASS]] أو [[FAIL]] لكل واحدة.`, done: R`٣ سطور [[PASS]] في 7 و 5.1، ولو بوّظت السكربت (رجّعت [[$count++]]) سطر واحد على الأقل بيبقى [[FAIL]].`, sol: R`~~~powershell test-extract.ps1
param([string]$Shell = 'pwsh')
$t = Join-Path ([IO.Path]::GetTempPath()) ('xt_' + [guid]::NewGuid().ToString('N').Substring(0, 6))
New-Item -ItemType Directory $t | Out-Null
Copy-Item "$PSScriptRoot\data.orig.json" "$t\data.json"
Push-Location $t
$r1 = & $Shell -NoProfile -File "$PSScriptRoot\extract-images.ps1"
$r2 = & $Shell -NoProfile -File "$PSScriptRoot\extract-images.ps1"
$left = Select-String -Path data.json -Pattern 'data:image' -Quiet
Pop-Location
Remove-Item $t -Recurse -Force
'{0} first run extracted 3   ({1})' -f $(if ($r1[0] -match 'extracted=3 ') { 'PASS' } else { 'FAIL' }), $r1[0]
'{0} second run did nothing  ({1})' -f $(if ($r2[0] -match '^replaced=0 ') { 'PASS' } else { 'FAIL' }), $r2[0]
'{0} no data:image left' -f $(if (-not $left) { 'PASS' } else { 'FAIL' })
~~~

~~~text الناتج (7.7، ومع -Shell powershell نفس الكلام)
PASS first run extracted 3   (replaced=7 extracted=3 reused=4)
PASS second run did nothing  (replaced=0 extracted=0 reused=0)
PASS no data:image left
~~~

**ليه:** كل حاجة في فولدر مؤقت باسم عشوائي، فالاختبار ميلمسش ملفاتك ويتمسح في الآخر. والسكربت بيتشغّل بـ [[-File]] في عملية جديدة زي ما هيتشغّل بجد، و [[Push-Location]] عشان [[$PWD]] جواه يبقى الفولدر المؤقت. والشروط التلاتة بتغطي: العدّ، و idempotent، والاستبدال الكامل.

الغلطة الشائعة: تختبر على [[data.json]] نفسه، فأول تشغيل بيغيّره والاختبار التاني بيعدّي على ملف متعدّل.` },
            { lvl: 'تحدي', t: R`قارن وقيس: نفس الاستخراج بطريقة [[ConvertFrom-Json]]: دالة بتلف على الشجرة كلها (objects و arrays) وتبدّل أي نص بيبدأ بـ [[data:image/]]، وبعدين [[ConvertTo-Json -Depth 20 -Compress]]. قارن الناتج بالـ regex: نفس عدد الصور؟ نفس القيم ([[verify.js]])؟ والملف نفسه نفس البايتات؟ وقيس الوقت على ملف أكبر (كرّر البرامج ٢٠٠ مرة).`, done: R`الطريقتين [[images=7 same=22 bad=0]]، وعرفت لو الملفين نفس البايتات ولا لأ وليه (وجرّبت على ملف منسّق بمسافات)، ومعاك أرقام الوقت المتقاسة.`, sol: R`~~~powershell tree-way.ps1
function Convert-Images($node) {
    if ($node -is [string]) {
        if ($node -match '^data:image/(jpeg|png|webp|gif);base64,(.+)$') {
            $bytes = [Convert]::FromBase64String($Matches[2])
            $hash = -join ([Security.Cryptography.SHA1]::Create().ComputeHash($bytes) | ForEach-Object { $_.ToString('x2') })
            return "img/uploads/$hash.png"
        }
        return $node
    }
    if ($node -is [System.Collections.IList]) { return ,@($node | ForEach-Object { Convert-Images $_ }) }
    if ($node -is [pscustomobject]) {
        foreach ($p in $node.PSObject.Properties) { $p.Value = Convert-Images $p.Value }
    }
    return $node
}
$obj = Get-Content data.orig.json -Raw | ConvertFrom-Json
(Convert-Images $obj) | ConvertTo-Json -Depth 20 -Compress | Set-Content data.tree.json -Encoding utf8NoBOM
~~~

~~~text الناتج (7.7)
PS> node verify.js data.orig.json data.tree.json .
images=7 same=22 bad=0
PS> (Get-FileHash data.tree.json).Hash -eq (Get-FileHash data.json).Hash
True
~~~

نفس القيم، ونفس البايتات كمان. ليه؟ لأن ملفنا أصلًا اتكتب بـ [[ConvertTo-Json -Compress]]، فإعادة كتابته بنفس الأداة طلّعت نفس الشكل. جرّب على ملف كتبه برنامج تاني بشكل مختلف (نفس الداتا مكتوبة بمسافات، بـ [[JSON.stringify(o, null, 2)]] في node):

~~~text الناتج (ملف منسّق، ٥٩ سطر)
regex:  wc -l data.json  →  59    و  git diff --stat: 7 insertions(+), 7 deletions(-)
tree:   wc -l data.json  →  1
والاتنين: images=7 same=22 bad=0
~~~

الـ regex غيّر ٧ سطور الصور بس، والشكل زي ما هو. والشجرة رجّعت الملف كله سطر واحد: القيم صح، بس [[git diff]] هيقول الملف كله اتغيّر، وأي حد فاتحه هيلاقيه شكل تاني.

والوقت على ملف أكبر (البرامج متكررة ٢٠٠ مرة: ٥٫٧ ميجا و ١٤٠٠ صورة)، مرتين، والرقم شامل تشغيل [[pwsh]] نفسه:

~~~text الناتج (7.7)
regex: 5,738 ms   tree: 4,971 ms
regex: 5,111 ms   tree: 5,153 ms
~~~

قريبين جدًا. أغلب الوقت في فك الـ base64 وحساب الـ hash لكل صورة، مش في البحث. فالسبب الحقيقي لاختيار الـ regex مش السرعة: إنه مبيلمسش أي حرف غير الصور، ومش محتاج يعرف أماكنها، ومفيهوش فخ [[-Depth]]. ([[utf8NoBOM]] في 7 بس؛ في 5.1 استخدم [[WriteAllText]] زي السكربت.)

الغلطة الشائعة: [[ConvertTo-Json]] من غير [[-Depth]]: الافتراضي ٢، فالتمارين جوه البرامج بتتكتب نص [[@{name=Bench; ...}]] من غير خطأ.` },
          ],
          ref: [
            { t: "Microsoft Learn: Regex.Replace (MatchEvaluator)", url: "https://learn.microsoft.com/dotnet/api/system.text.regularexpressions.regex.replace" },
            { t: "Microsoft Learn: about_Scopes", url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.core/about/about_scopes" },
            { t: "MDN: FileReader.readAsDataURL()", url: "https://developer.mozilla.org/docs/Web/API/FileReader/readAsDataURL" },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`$count = 0; $h = @{ n = 0 }
$r = [regex]::Replace('a1b2c3', '\d', { param($m) $count++; $h.n++; 'X' })
"r=$r count=$count h=$($h.n)"
$b = [Convert]::FromBase64String('aGVsbG8=')
-join ([Security.Cryptography.SHA1]::Create().ComputeHash($b) | ForEach-Object { $_.ToString('x2') })`, expect: [R`r=aXbXcX count=0 h=3`, R`aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d`] },
          ],
        },
        {
          cmd: "Controlled Folder Access",
          title: "برنامجك مش قادر يحفظ في Documents: Controlled Folder Access",
          learn: R`تعرف إن الحماية شغّالة من [[Get-MpPreference]]، وتلاقي البرنامج اللي اتمنع والفولدر من حدث [[1123]] في لوج Defender وتجمّعهم ببرنامج، وتعرف مين اللي يسمح (اليوزر من Windows Security، مش برنامجك)، وتخلّي برنامجك يتعامل مع المنع برسالة واضحة.`,
          out: R`[[EnableControlledFolderAccess : 1]]، و [[Must be an administrator to view exclusions]] من غير أدمن، وحدث [[1123]] رسالته [[... has been blocked from modifying ... by Controlled Folder Access.]]`,
          desc: R`برنامج عملته (أو بنيته لسه) بيحفظ ملف في Documents، والحفظ بيفشل كأن الفولدر مش موجود أو ممنوع، ونفس البرنامج بيحفظ عادي في [[D:\work]]. ده غالبًا **Controlled Folder Access**: حماية في Microsoft Defender ضد الـ ransomware، بتمنع أي برنامج مش موثوق (مش موقّع أو مش معروف) إنه يغيّر حاجة في الفولدرات المحمية: Documents و Pictures و Videos و Music و Desktop و Favorites.

الفحص كله قراية: [[Get-MpPreference]] يقول شغّالة ولا لأ، ولوج [[Microsoft-Windows-Windows Defender/Operational]] فيه حدث [[1123]] لكل منع، باسم البرنامج والمسار. والسماح بإيد **اليوزر** من Windows Security، مش من برنامجك (ودي فكرة الحماية).`,
          pre: ["ps/Get-MpComputerStatus", "ps/Get-WinEvent", "ps/Smart App Control"],
          example: R`# Windows (PowerShell):
Get-MpPreference | Select-Object EnableControlledFolderAccess, ControlledFolderAccessAllowedApplications
$log = 'Microsoft-Windows-Windows Defender/Operational'
$ev = Get-WinEvent -FilterHashtable @{ LogName = $log; Id = 1123 } -MaxEvents 200 -ErrorAction SilentlyContinue
$ev | Select-Object -First 1 | ForEach-Object { ($_.Message -split "$__btn")[0] }
$ev | ForEach-Object { ([xml]$_.ToXml()).Event.EventData.Data | Where-Object Name -eq 'Process Name' | ForEach-Object '#text' } | Group-Object | Sort-Object Count -Descending | Select-Object Count, Name -First 5
[Environment]::GetFolderPath('MyDocuments')`,
          lines: [
            R`الإعداد: [[EnableControlledFolderAccess]] رقم (الجدول في الشرح: [[0]] مقفولة، [[1]] بتمنع). و [[AllowedApplications]] البرامج المسموحة، ومن غير أدمن بترجع [[N/A: Must be an administrator to view exclusions]]: قراية الإعداد نفسه مسموحة، والقايمة لأ.`,
            R`اسم اللوج في متغير عشان السطر اللي بعده ميبقاش طويل. ده لوج Defender التشغيلي (مش Security ولا Application).`,
            R`آخر ٢٠٠ حدث رقم [[1123]] = «اتمنع». [[-FilterHashtable]] بيفلتر جوه ويندوز نفسه (أسرع بكتير من [[Where-Object]] بعدين). [[SilentlyContinue]] عشان لو مفيش ولا حدث، الأمر بيرمي [[No events were found]] وده مش خطأ هنا.`,
            R`أول سطر من رسالة أحدث حدث: فيها مين اتمنع، ومن تعديل إيه. [[$__btn]] هو سطر جديد في PowerShell.`,
            R`مين بيتمنع أكتر: كل حدث ليه XML فيه حقول باسمها ([[Process Name]] و [[Path]] و [[User]] و [[Detection Time]])، فبنطلّع [[Process Name]] من كل حدث ونجمّع ونرتّب. أحسن من قراية الرسالة بـ regex لأن الحقول ثابتة.`,
            R`فين Documents بجد على الجهاز ده: لو اتنقلت (لـ OneDrive مثلًا) المسار بيتغيّر، والحماية بتتبع الفولدر الحقيقي.`,
          ],
          try: R`على جهازك (قراية بس): شوف [[EnableControlledFolderAccess]]، وعدّ أحداث [[1123]] و [[1124]] و [[5007]] في اللوج، ولو فيه [[1123]] شوف أكتر برنامج اتمنع. متغيّرش أي إعداد، ومتسمحش لبرنامج من سكربت.`,
          teach: R`## العَرَض

برنامج ملاحظات عملته بنفسك ([[notes-lab.exe]]، مش موقّع) بيحفظ في [[Documents\NotesLab]]. على جهازك شغّال، وعلى جهاز زميل:

- الحفظ بيفشل، والبرنامج بيقول إن الملف مش متاح أو ممنوع.
- نفس البرنامج بيحفظ عادي لو غيّرت المكان لـ [[D:\work]] أو [[%LOCALAPPDATA%]].
- وأحيانًا بيظهر إشعار من Windows Security: «Unauthorized changes blocked».

الكود متغيّرش، والفرق بين الجهازين: إعداد أمان.

---

## ١. الحماية شغّالة؟

~~~powershell
Get-MpPreference | Select-Object EnableControlledFolderAccess, ControlledFolderAccessProtectedFolders, ControlledFolderAccessAllowedApplications | Format-List
~~~

~~~text الناتج (جهاز التجربة، 7.7 و 5.1، من غير أدمن)
EnableControlledFolderAccess              : 1
ControlledFolderAccessProtectedFolders    :
ControlledFolderAccessAllowedApplications : {N/A: Must be an administrator to view exclusions}
~~~

| القيمة | معناها (من وثائق Microsoft) |
|---|---|
| [[0]] | مقفولة |
| [[1]] | شغّالة وبتمنع |
| [[2]] | Audit: مبتمنعش، بس بتسجّل حدث [[1124]] «كان هيتمنع» |
| [[3]] و [[4]] | منع أو audit لتعديل قطاعات الديسك بس |

[[ProtectedFolders]] فاضي = الفولدرات الافتراضية بس (Documents و Pictures و Videos و Music و Desktop و Favorites، ونسختهم لو اتنقلت). والقايمة المسموحة محتاجة أدمن عشان تتقري.

ونفس المعلومة من الواجهة: Windows Security ← Virus & threat protection ← Ransomware protection ← Controlled folder access.

---

## ٢. مين اتمنع، وإمتى، ومن إيه؟

كل منع = حدث [[1123]] في لوج Defender:

~~~powershell
$log = 'Microsoft-Windows-Windows Defender/Operational'
$ev = Get-WinEvent -FilterHashtable @{ LogName = $log; Id = 1123 } -MaxEvents 200 -ErrorAction SilentlyContinue
($ev[0].Message -split "$__btn")[0]
~~~

~~~text شكل الرسالة (الاسم والمسار اتغيّروا)
C:\Lab\notes-lab\notes-lab.exe has been blocked from modifying %userprofile%\Documents by Controlled Folder Access.
~~~

ولو عايز الحقول نفسها من غير ما تقطّع نص، الحدث ليه XML:

~~~powershell
([xml]$ev[0].ToXml()).Event.EventData.Data | ForEach-Object { '{0} = {1}' -f $_.Name, $_.'#text' }
~~~

~~~text الحقول (القيم اتغيّرت)
Product Name = Microsoft Defender Antivirus
Detection Time = 2026-12-22T17:20:04.143Z
User = LAB-PC\lab
Path = %userprofile%\Documents
Process Name = C:\Lab\notes-lab\notes-lab.exe
~~~

- [[Process Name]]: البرنامج اللي حاول يكتب. ده اللي محتاج يتسمح له.
- [[Path]]: المكان اللي اتمنع. أحيانًا الفولدر، وأحيانًا الملف نفسه.
- [[Detection Time]]: بالـ UTC (الـ [[Z]] في الآخر). قارنه بوقت الخطأ عندك بعد ما تزوّد فرق التوقيت.

ولو فيه برامج كتير، جمّع:

~~~powershell
$ev | ForEach-Object { ([xml]$_.ToXml()).Event.EventData.Data | Where-Object Name -eq 'Process Name' | ForEach-Object '#text' } |
    Group-Object | Sort-Object Count -Descending | Select-Object Count, Name -First 5
~~~

~~~text الناتج (الأرقام من جهاز التجربة، وأسامي البرامج اتغيّرت)
Count Name
----- ----
  122 C:\Program Files\LabPaint\labpaint.exe
   46 C:\Lab\notes-lab\notes-lab.exe
    8 C:\Tools\sync-lab.exe
    6 ...
    3 ...
~~~

برنامج بيتمنع ١٢٢ مرة ده برنامج بيحاول يحفظ كل شوية وصاحبه مش عارف. والأحداث التانية المفيدة في نفس اللوج: [[1124]] (audit: كان هيتمنع)، و [[5007]] (حد غيّر إعداد Defender، ومنها تشغيل أو قفل الحماية دي).

---

## ٣. مين يسمح؟

| الطريقة | مين | ملاحظة |
|---|---|---|
| Windows Security ← Ransomware protection ← Allow an app through Controlled folder access | اليوزر | الطريقة العادية. بتطلب صلاحية أدمن (UAC) |
| [[Add-MpPreference -ControlledFolderAccessAllowedApplications 'C:\...\app.exe']] | أدمن | من الوثائق. متجرّبش هنا لأنه بيغيّر إعداد أمان على الجهاز |
| Group Policy أو Intune | IT في شركة | للأجهزة اللي بتتدار مركزيًا |
| برنامجك يسمح لنفسه | **مستحيل** | ده بالظبط اللي الـ ransomware كان هيعمله. لو برنامج قدر، الحماية ملهاش لازمة |

وكل build جديد ممكن يحتاج سماح تاني لو المسار اتغيّر (السماح بالمسار)، وبرنامج **موقّع** من جهة معروفة غالبًا بيتسمح له لوحده (الحماية بتثق في البرامج المعروفة).

---

## ٤. برنامجك يعمل إيه

- **متفترضش Documents.** خزّن الإعدادات والداتا الداخلية في [[%LOCALAPPDATA%\NotesLab]] (مش محمي)، وخلّي Documents للحاجات اللي اليوزر بيختار يحفظها.
- **قول السبب.** لو الكتابة في فولدر محمي فشلت بـ access denied أو «مش موجود» والفولدر موجود: رسالة فيها «ممكن تكون Controlled Folder Access: اسمح للبرنامج من Windows Security أو اختار فولدر تاني»، مش «حصل خطأ».
- **وقّع البرنامج** لو بتوزّعه (زي درس Smart App Control).

### البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تقفل Controlled Folder Access | بتشيل حماية الـ ransomware عن الجهاز كله عشان برنامج واحد |
| برنامجك ينادي [[Add-MpPreference]] | محتاج أدمن، وبيعمل بالظبط اللي الحماية بتمنعه، وبرامج الحماية هتعتبره مشبوه |
| «جرّب تاني» | الحدث هيتكرر كل مرة |

---

## ٥. إزاي تتأكد

- قبل: في حدث [[1123]] لبرنامجك ووقته نفس وقت الخطأ.
- بعد ما اليوزر يسمح: نفس الحفظ ينجح، ومفيش أحداث [[1123]] جديدة للبرنامج ده (اعدّ قبل وبعد بـ [[Where-Object TimeCreated -gt]]).

---

## الخلاصة

| السؤال | الأمر (قراية بس) |
|---|---|
| شغّالة؟ | [[(Get-MpPreference).EnableControlledFolderAccess]] |
| مين اتمنع؟ | [[Get-WinEvent -FilterHashtable @{ LogName = 'Microsoft-Windows-Windows Defender/Operational'; Id = 1123 }]] |
| الحقول | [[([xml]$e.ToXml()).Event.EventData.Data]] |
| فين Documents بجد | [[[Environment]::GetFolderPath('MyDocuments')]] |
| الحل | اليوزر يسمح من Windows Security، وبرنامجك ميخزّنش داتاه في فولدر محمي |`,
          deep: {
            why: R`الخطأ بيوصل لبرنامجك على شكل «access denied» أو «الملف مش موجود»، ومفيش كلمة Defender. فممكن تقعد ساعات تدوّر في الكود أو الصلاحيات. معرفة الحماية دي والحدث بتاعها بتختصر ده لأمرين.`,
            how: R`Controlled Folder Access جزء من Microsoft Defender Exploit Guard. driver في الكيرنل بيراقب أي محاولة كتابة أو تعديل أو مسح في الفولدرات المحمية، ويشوف البرنامج اللي بيحاول: لو في قايمة السماح أو موثوق (موقّع وسمعته معروفة عند Microsoft) بيعدّي، غير كده بيمنع العملية ويرجّع خطأ للبرنامج ويكتب حدث [[1123]] ويطلّع إشعار. القراية من الفولدرات مش ممنوعة، الكتابة بس.`,
            when: R`برنامج بنيته لسه أو مش موقّع بيحفظ في Documents أو Desktop أو Pictures، وأداة بتعمل export لـ Desktop، وسكربت بايثون متحوّل exe بـ PyInstaller، ولعبة بتحفظ في [[Documents\My Games]]. وكمان لما يوزر يشتكي «البرنامج مش بيحفظ» على جهاز بس.`,
            mistakes: R`تدوّر في صلاحيات الملفات ([[icacls]]) والمشكلة مش هناك. وتقفل الحماية كلها. وتحاول تسمح لبرنامجك من جواه. وتقرا [[Detection Time]] على إنه بالتوقيت المحلي. وتفتكر إن [[N/A: Must be an administrator]] معناه إن الحماية مقفولة. وتحط داتا البرنامج الداخلية في Documents.`,
          },
          sol: R`على جهاز التجربة (قراية بس، 7.7 و 5.1 نفس الناتج): [[EnableControlledFolderAccess : 1]]، و [[ProtectedFolders]] فاضي، و [[AllowedApplications : {N/A: Must be an administrator to view exclusions}]]. اللوج [[Microsoft-Windows-Windows Defender/Operational]] فيه أحداث [[1123]] و [[5007]]، ورسالة [[1123]] شكلها [[<البرنامج> has been blocked from modifying <المسار> by Controlled Folder Access.]]، وحقول الـ XML: [[Product Name]] و [[Detection Time]] و [[User]] و [[Path]] و [[Process Name]] وغيرهم. والتجميع طلّع ٥ برامج بأعداد [[122]] و [[46]] و [[8]] و [[6]] و [[3]] (الأسامي في الدرس مخترعة).

متعملش أي منع جديد ولا سماح: تشغيل/قفل الحماية والسماح لبرنامج ومعاني القيم ٢ و ٣ و ٤ من وثائق Microsoft.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: برنامج بيحفظ في [[Documents]] وبيفشل على جهاز واحد بس. اكتب أمرين قراية بس يأكدوا إن السبب Controlled Folder Access، وقول مين اللي يسمح.`, done: R`كتبت [[(Get-MpPreference).EnableControlledFolderAccess]] و [[Get-WinEvent]] على اللوج بـ [[Id = 1123]]، وإن اليوزر (بأدمن) هو اللي يسمح من Windows Security، مش البرنامج.`, sol: R`~~~powershell
(Get-MpPreference).EnableControlledFolderAccess
Get-WinEvent -FilterHashtable @{ LogName = 'Microsoft-Windows-Windows Defender/Operational'; Id = 1123 } -MaxEvents 5 | Select-Object TimeCreated, Message
~~~

لو الأول [[1]] والتاني فيه حدث باسم البرنامج ووقته نفس وقت الخطأ: هو ده السبب. اللي يسمح: اليوزر من Windows Security ← Ransomware protection ← Allow an app through Controlled folder access (بيطلب أدمن).

الغلطة الشائعة: تشوف [[1]] وتحكم من غير ما تشوف الحدث. ممكن الحماية شغّالة والمشكلة حاجة تانية خالص (صلاحيات، أو الملف مفتوح في برنامج تاني).` },
            { lvl: 'تطبيق', t: R`بيانات حقيقية: من لوج Defender عندك، اعمل تقرير لآخر ٧ أيام: لكل برنامج اتمنع، عدد مرات المنع، وأول وآخر مرة (بالتوقيت المحلي)، وأكتر مسار اتمنع منه. لو مفيش أحداث، السكربت يقول كده ويخرج من غير خطأ.`, done: R`جدول فيه [[Process]] و [[Count]] و [[First]] و [[Last]] و [[TopPath]]، والأوقات محلي، والسكربت بيخلص من غير أحمر حتى على جهاز مفيهوش أحداث.`, sol: R`~~~powershell cfa-report.ps1
$log = 'Microsoft-Windows-Windows Defender/Operational'
$ev = Get-WinEvent -FilterHashtable @{ LogName = $log; Id = 1123; StartTime = (Get-Date).AddDays(-7) } -ErrorAction SilentlyContinue
if (-not $ev) { 'No Controlled Folder Access blocks in the last 7 days.'; return }
$rows = foreach ($e in $ev) {
    $d = @{}; ([xml]$e.ToXml()).Event.EventData.Data | ForEach-Object { $d[$_.Name] = $_.'#text' }
    [pscustomobject]@{ Process = Split-Path $d['Process Name'] -Leaf; Path = $d['Path']; Time = $e.TimeCreated }
}
$rows | Group-Object Process | Sort-Object Count -Descending | ForEach-Object {
    [pscustomobject]@{
        Process = $_.Name
        Count   = $_.Count
        First   = ($_.Group.Time | Measure-Object -Minimum).Minimum
        Last    = ($_.Group.Time | Measure-Object -Maximum).Maximum
        TopPath = ($_.Group | Group-Object Path | Sort-Object Count -Descending | Select-Object -First 1).Name
    }
} | Format-Table -AutoSize
~~~

~~~text الناتج (جهاز التجربة، آخر ٧ أيام: برنامج واحد. اسم البرنامج والمسار اتغيّروا)
Process      Count First                  Last                  TopPath
-------      ----- -----                  ----                  -------
labpaint.exe    28 12/16/2026 10:40:27 AM 12/22/2026 7:20:04 PM %userprofile%\Documents
~~~

ومع [[StartTime]] بعد ٥ سنين (عشان مفيش أحداث) من غير [[SilentlyContinue]] الرسالة: [[No events were found that match the specified selection criteria.]]

**ليه كده:** [[StartTime]] جوه [[FilterHashtable]] بيفلتر في ويندوز نفسه. و [[TimeCreated]] بتاع الحدث بالتوقيت المحلي (عكس حقل [[Detection Time]] اللي بالـ UTC)، فبنستخدمه هو. والحقول بتتحط في hashtable باسمها عشان نقراها بسهولة. و [[return]] لو مفيش أحداث، لأن [[Get-WinEvent]] بيرمي [[No events were found that match the specified selection criteria.]] و [[SilentlyContinue]] بيخفيه.

الغلطة الشائعة: تاخد الوقت من [[Detection Time]] وتقارنه بساعتك فتلاقي فرق ساعتين أو تلاتة.` },
            { lvl: 'تطبيق', t: R`ابني: دالة [[Save-NoteSafe]] بتاخد نص ومسار. تحاول تكتب، ولو فشلت بخطأ وصول ([[UnauthorizedAccessException]]) أو «مش موجود» والفولدر الأب **موجود** وتحت فولدر محمي (Documents أو Desktop أو Pictures)، ترجّع رسالة بتقول احتمال Controlled Folder Access وإزاي يسمح، وتحفظ نسخة في [[%LOCALAPPDATA%\NotesLab\pending]] عشان الشغل ميضيعش. جرّبها على فولدر عادي، وعلى مسار فولدره مش موجود.`, done: R`على فولدر عادي بتكتب وترجّع [[saved]]، وعلى فولدر مش موجود بترجّع رسالة «الفولدر مش موجود» مش رسالة الحماية، والمنطق مكتوب بحيث لو اتمنعت فعلًا (Documents على جهاز الحماية فيه شغّالة) هتطلع رسالة الحماية.`, sol: R`~~~powershell save-note.ps1
function Save-NoteSafe {
    param([string]$Text, [string]$Path)
    $protected = 'MyDocuments', 'Desktop', 'MyPictures', 'MyVideos', 'MyMusic' |
        ForEach-Object { [Environment]::GetFolderPath($_) } | Where-Object { $_ }
    try {
        [IO.File]::WriteAllText($Path, $Text)
        return "saved: $Path"
    } catch {
        $inner = $_.Exception.InnerException
        $parent = Split-Path $Path -Parent
        if (-not (Test-Path $parent)) { return "folder does not exist: $parent" }
        $isProtected = $protected | Where-Object { $Path.StartsWith($_, [StringComparison]::OrdinalIgnoreCase) }
        $pending = Join-Path $env:LOCALAPPDATA 'NotesLab\pending'
        New-Item -ItemType Directory $pending -Force | Out-Null
        [IO.File]::WriteAllText((Join-Path $pending (Split-Path $Path -Leaf)), $Text)
        if ($isProtected -and ($inner -is [UnauthorizedAccessException] -or $inner -is [IO.FileNotFoundException])) {
            return "blocked? '$parent' is a protected folder. If Controlled Folder Access is on, allow this app in Windows Security > Ransomware protection. A copy was kept in $pending"
        }
        return "save failed: $($inner.Message) (copy kept in $pending)"
    }
}
Save-NoteSafe 'hello' "$PWD\note1.txt"
Save-NoteSafe 'hello' "$PWD\no-such-dir\note2.txt"
~~~

~~~text الناتج (7.7 و 5.1، المسار اتقصّر)
saved: C:\lab\cfa\note1.txt
folder does not exist: C:\lab\cfa\no-such-dir
~~~

**ليه كده:** أول سؤال قبل ما تلوم الحماية: الفولدر موجود؟ لو لأ، دي مشكلة تانية. والفولدرات المحمية بتتجاب من [[GetFolderPath]] (بتتبع النقل لـ OneDrive). والنسخة في [[LOCALAPPDATA]] (مش محمي) عشان اليوزر ميخسرش اللي كتبه. والخطأ من [[WriteAllText]] بيوصل في PowerShell ملفوف في [[MethodInvocationException]]، فالنوع الحقيقي في [[InnerException]].

متجرّبش المنع الحقيقي: كان هيحتاج برنامج مش موقّع يكتب في Documents على جهاز الحماية فيه شغّالة، وده بيطلّع إشعار أمان على الجهاز. الفرع ده مكتوب من وصف الحالة والوثائق.

الغلطة الشائعة: تمسك أي خطأ وتقول «Controlled Folder Access»، فاليوزر يسمح للبرنامج والمشكلة تفضل.` },
          ],
          ref: [
            { t: "Microsoft Learn: Protect important folders with controlled folder access", url: "https://learn.microsoft.com/defender-endpoint/controlled-folders" },
            { t: "Microsoft Learn: Enable controlled folder access", url: "https://learn.microsoft.com/defender-endpoint/enable-controlled-folders" },
            { t: "Microsoft Learn: Get-MpPreference", url: "https://learn.microsoft.com/powershell/module/defender/get-mppreference" },
          ],
        },
        {
          cmd: "PostMessage و PrintWindow",
          title: "سوق نافذة برنامج من سكربت من غير ما تلمس ماوس اليوزر ولا تسرق الكيبورد",
          learn: R`تفتح نافذة من غير ما تاخد التركيز، وتبعتلها ضغطات ماوس وحروف وعجلة بـ [[PostMessage]]، وتصوّرها بـ [[PrintWindow]] وتقيس حاجة فيها بصف بكسلات، وتعرف ٣ فخاخ في [[Add-Type]] (الـ ANSI، و [[$null]] اللي بيبقى نص فاضي، و [[System.Drawing]] في 7)، ولما لازم [[SendInput]] تحرس كل حرف بـ [[GetForegroundWindow]]، وتقفل البرنامج بلطف وتنضّف وراه.`,
          out: R`اللوج بتاع النافذة: [[down Left 50,60 | char 1605 | closing: lock removed]]، و [[focus untouched: True]]، والصورة فيها الإطار الأحمر و [[red runs: 8-13 (6px)]]، و [[Send-TextGuarded]] بيقف: [[foreground is not the lab window]].`,
          desc: R`عايز تختبر برنامج سطح مكتب من سكربت (تدوس، وتكتب، وتصوّر النتيجة)، والجهاز نفسه عليه حد شغّال. الطرق السهلة ([[SendInput]] و [[SetCursorPos]]) بتحرّك **ماوس اليوزر** وبتكتب في **النافذة اللي قدامه**: لو نافذتك مخدتش التركيز، الكلام بيتكتب في شغله.

الطريقة اللي مبتلمسش حد: تبعت الرسايل للنافذة نفسها بـ [[PostMessage]] (زي ما ويندوز بيبعتلها لما تدوس فعلًا)، وتصوّرها بـ [[PrintWindow]] (بتطلب منها ترسم نفسها في صورة، حتى لو وراها نوافذ). والكل من PowerShell بـ [[Add-Type]]. كل اللي في الدرس اتجرّب على نافذة WinForms معمولة للدرس، مش على برنامج حد.`,
          pre: ["ps/UI Automation", "ps/Start-Process", "ps/Get-Process / Stop-Process"],
          example: R`# Windows (PowerShell):
Add-Type -TypeDefinition (Get-Content -Raw .\win32w.cs)
$proc = Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PWD\lab-form.ps1", '-Minimized' -WindowStyle Hidden -PassThru
while ($proc.MainWindowHandle -eq [IntPtr]::Zero) { Start-Sleep -Milliseconds 250; $proc.Refresh() }
$h = $proc.MainWindowHandle
[LabWinW]::ShowWindowAsync($h, 4)
$panel = [LabWinW]::FindWindowEx($h, [IntPtr]::Zero, [NullString]::Value, [NullString]::Value)
[LabWinW]::PostMessage($panel, 0x201, [IntPtr]1, [LabWinW]::MakeLParam(50, 60))
[LabWinW]::PostMessage($panel, 0x102, [IntPtr][int][char]'م', [IntPtr]1)
$proc.CloseMainWindow()`,
          lines: [
            R`حمّل الـ functions بتاعة ويندوز من ملف C# صغير ([[win32w.cs]] في الشرح): كل واحدة [[DllImport]] من [[user32.dll]]. النوع اسمه [[LabWinW]].`,
            R`شغّل النافذة التجريبية في عملية لوحدها: [[-WindowStyle Hidden]] للـ console بتاع pwsh (مش هيظهر خالص)، و [[-Minimized]] بارامتر للنافذة نفسها تبدأ متصغّرة، فمحدش ياخد التركيز. [[-PassThru]] بيرجّع الـ process.`,
            R`استنى لحد ما النافذة تتعمل: [[MainWindowHandle]] بيفضل صفر لحد ما تظهر، و [[Refresh()]] بيخلي PowerShell يسأل تاني (من غيره القيمة القديمة بتفضل). في سكربت حقيقي حط حد أقصى للفّة.`,
            R`الـ handle (رقم النافذة عند ويندوز): كل الرسايل بتتبعت عليه.`,
            R`[[4]] = [[SW_SHOWNOACTIVATE]]: اعرض النافذة بحجمها العادي **من غير ما تبقى النشطة**. اليوزر يكمّل كتابة في نافذته. طبع [[True]].`,
            R`أول نافذة ابن جوه النافذة (اللوحة اللي بتستقبل الماوس). [[[NullString]::Value]] مش [[$null]]: PowerShell بيحوّل [[$null]] لنص فاضي لما الـ parameter نوعه string، و [[""]] معناها «دوّر على اسم فاضي» فمبيلاقيش.`,
            R`[[0x201]] = [[WM_LBUTTONDOWN]]: «الزرار الشمال اتداس» عند (50، 60) جوه اللوحة. [[wParam]] = [[1]] ([[MK_LBUTTON]]: الزرار ده مضغوط)، و [[lParam]] = الإحداثيات (y في الـ 16 bit العالية و x في الواطية). الماوس الحقيقي متحرّكش.`,
            R`[[0x102]] = [[WM_CHAR]]: «اتكتب الحرف ده» مباشرة، من غير ما يعدّي على لغة الكيبورد. وصل [[char 1605]] = [[م]]. ده بيشتغل لأن [[PostMessage]] متعرّف بـ [[CharSet.Unicode]].`,
            R`اقفل بلطف: رسالة «اقفل» زي زرار X، فالبرنامج بيلحق يشغّل كود القفل (هنا بيمسح [[form.lock]]). طبع [[True]].`,
          ],
          try: R`احفظ [[lab-form.ps1]] و [[win32w.cs]] من الشرح في فولدر تجربة، وشغّل المثال وانت بتكتب في Notepad: الكتابة متتقطعش، واللوج فيه [[down Left]] و [[char 1605]]. وبعدين شغّل [[step3.ps1]] وافتح الصورة. وفي الآخر جرّب [[win32.cs]] (من غير Unicode) مع [[م]] وشوف الرقم اللي وصل.`,
          teach: R`## الفكرة

عندنا برنامج سطح مكتب ومحتاجين نختبره من سكربت: ندوس في مكان، ونكتب كلمة عربي، ونصوّر النافذة ونقيس حاجة فيها. والجهاز ده عليه يوزر بيشتغل. فيه طريقتين:

| الطريقة | بتعمل إيه | المشكلة |
|---|---|---|
| [[SendInput]] و [[SetCursorPos]] و [[mouse_event]] | بيحاكوا الكيبورد والماوس **الحقيقيين** | بتروح للنافذة النشطة وبتحرّك ماوس اليوزر. لو حاجة خطفت التركيز، بتكتب في شغله |
| [[PostMessage]] و [[PrintWindow]] | رسايل للنافذة نفسها، وصورة منها هي | مبتلمسش الماوس ولا التركيز. بس مش كل برنامج بيتعامل مع الرسايل دي زي الحقيقية |

الدرس ده بيبدأ بالتانية، وبعدين لو مضطر للأولى إزاي تحرسها.

---

## ١. النافذة التجريبية

~~~powershell lab-form.ps1
param([string]$Log = "$PSScriptRoot\events.log", [switch]$Minimized)
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
$lock = Join-Path $PSScriptRoot 'form.lock'
Set-Content $lock $PID
Set-Content $Log 'started'
$f = New-Object System.Windows.Forms.Form
$f.Text = 'Lab Target Window'
$f.StartPosition = 'Manual'; $f.Location = New-Object System.Drawing.Point(40, 40)
$f.ClientSize = New-Object System.Drawing.Size(320, 200)
$f.BackColor = [System.Drawing.Color]::White
$p = New-Object System.Windows.Forms.Panel
$p.Dock = 'Fill'
$p.Add_Paint({ param($s, $e)
    $pen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(255, 200, 30, 30)), 6
    $e.Graphics.DrawRectangle($pen, 3, 3, $s.ClientSize.Width - 7, $s.ClientSize.Height - 7)
})
$p.Add_MouseMove({ param($s, $e) Add-Content $Log "move $($e.X),$($e.Y)" })
$p.Add_MouseDown({ param($s, $e) Add-Content $Log "down $($e.Button) $($e.X),$($e.Y)" })
$p.Add_MouseUp({ param($s, $e) Add-Content $Log "up $($e.Button)" })
$f.Add_MouseWheel({ param($s, $e) Add-Content $Log "wheel $($e.Delta)" })
$f.KeyPreview = $true
$f.Add_KeyDown({ param($s, $e) Add-Content $Log "key $($e.KeyCode)" })
$f.Add_KeyPress({ param($s, $e) Add-Content $Log "char $([int]$e.KeyChar)" })
$f.Add_FormClosing({ Remove-Item $lock -ErrorAction SilentlyContinue; Add-Content $Log 'closing: lock removed' })
$f.Controls.Add($p)
if ($Minimized) { $f.WindowState = 'Minimized' }
[void]$f.ShowDialog()
~~~

نافذة بيضا فيها إطار أحمر عرضه ٦، وكل حاجة بتوصلها بتتكتب في [[events.log]]: ده «الدليل» إن الرسالة وصلت. وبتعمل [[form.lock]] وهي شغّالة وبتمسحه وهي بتتقفل (زي برامج كتير بتعمل ملف قفل عشان متتفتحش مرتين).

---

## ٢. الـ functions بتاعة ويندوز

~~~csharp win32w.cs
using System;
using System.Runtime.InteropServices;
public static class LabWinW {
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern bool PostMessage(IntPtr h, uint msg, IntPtr w, IntPtr l);
    [DllImport("user32.dll")] public static extern bool ShowWindowAsync(IntPtr h, int cmd);
    [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr h, IntPtr hdc, uint flags);
    [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
    [DllImport("user32.dll")] public static extern bool GetClientRect(IntPtr h, out RECT r);
    [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
    [DllImport("user32.dll")] public static extern uint MapVirtualKey(uint code, uint mapType);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern IntPtr FindWindowEx(IntPtr parent, IntPtr after, string cls, string title);
    [StructLayout(LayoutKind.Sequential)] public struct RECT { public int Left, Top, Right, Bottom; }
    public static IntPtr MakeLParam(int lo, int hi) { return (IntPtr)((hi << 16) | (lo & 0xFFFF)); }
}
~~~

[[Add-Type -TypeDefinition (Get-Content -Raw .\win32w.cs)]] بيترجم الملف ده في الذاكرة، وبعدها [[[LabWinW]::PostMessage(...)]] بينادي الـ function الحقيقية في ويندوز. واسم النوع مينفعش يتعرّف مرتين في نفس الجلسة، فلو غيّرت الملف افتح نافذة جديدة (أو غيّر الاسم).

### فخ ١: من غير [[CharSet.Unicode]] العربي بيوصل غلط

النسخة الأولى من الملف ([[win32.cs]]) كانت [[[DllImport("user32.dll")]]] من غير [[CharSet]]. بعتنا [[WM_CHAR]] بـ [[a]] و [[م]]:

~~~text events.log
char 97
char 69
~~~

[[a]] = 97 صح، و [[م]] (رقمها 1605 = [[0x645]]) وصلت 69 = [[0x45]]: البايت الواطي بس. من غير [[CharSet]]، .NET بينادي النسخة الـ ANSI من الـ function ([[PostMessageA]])، وويندوز بيعامل الحرف كحرف ANSI. مع [[CharSet = CharSet.Unicode]] بينادي [[PostMessageW]]، ووصل [[char 1605]].

---

## ٣. افتح النافذة من غير ما تسرق التركيز

أول محاولة: [[Start-Process pwsh ... -WindowStyle Minimized]]. وقبل وبعد قارنّا [[GetForegroundWindow()]] (النافذة النشطة حاليًا):

~~~text الناتج
foreground unchanged: False
~~~

حاجة خدت التركيز من اليوزر (نافذة الـ console بتاعة pwsh الجديدة). المحاولة اللي اشتغلت:

~~~powershell
$fg = [LabWinW]::GetForegroundWindow()
$proc = Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PWD\lab-form.ps1", '-Minimized' -WindowStyle Hidden -PassThru
# ... استنى MainWindowHandle ...
[LabWinW]::ShowWindowAsync($h, 4)
~~~

~~~text الناتج (مع قراية الحالة بـ UI Automation)
state after start: Minimized
foreground unchanged: True
state after SW_SHOWNOACTIVATE: Normal
foreground is ours: False; foreground unchanged: True
~~~

- [[-WindowStyle Hidden]]: الـ console بتاع pwsh اللي شايل النافذة ميظهرش خالص.
- النافذة نفسها بتبدأ [[Minimized]]: متصغّرة مبتاخدش الكيبورد.
- [[ShowWindowAsync(h, 4)]]: [[4]] = [[SW_SHOWNOACTIVATE]]، بيرجّعها لحجمها **من غير** ما يخليها النشطة. و [[Async]] = متستناش النافذة ترد (لو البرنامج مشغول، السكربت ميعلقش).
- وعلى برنامج حقيقي (مش pwsh شايل فورم): [[Start-Process app.exe -WindowStyle Minimized]] بيطلب من البرنامج يبدأ متصغّر، وبعدين نفس [[ShowWindowAsync(h, 4)]]. (ده من الوثائق: البرنامج نفسه ممكن يتجاهل الطلب، فاقيس [[GetForegroundWindow]] قبل وبعد زي ما عملنا.)

والصورة اللي اتاخدت بعدها (تحت) شريط العنوان فيها **رمادي**: يعني النافذة مش النشطة.

---

## ٤. ابعت ماوس وكيبورد وعجلة

### فخ ٢: [[$null]] بيبقى نص فاضي

~~~powershell
$panel = [LabWinW]::FindWindowEx($h, [IntPtr]::Zero, $null, $null)
"panel handle found: $($panel -ne [IntPtr]::Zero)"
~~~

~~~text الناتج
panel handle found: False
~~~

اللوحة موجودة. بس PowerShell لما بيبعت [[$null]] لـ parameter نوعه [[string]] بيحوّله لـ [[""]]، و [[FindWindowEx]] فهمها «class اسمه فاضي». الحل [[[NullString]::Value]]: قيمة null حقيقية للـ strings. بعدها [[True]].

### الرسايل

~~~powershell step2.ps1 (الجزء المهم)
[LabWinW]::PostMessage($panel, 0x200, [IntPtr]0, [LabWinW]::MakeLParam(50, 60))      # WM_MOUSEMOVE
[LabWinW]::PostMessage($panel, 0x201, [IntPtr]1, [LabWinW]::MakeLParam(50, 60))      # WM_LBUTTONDOWN
[LabWinW]::PostMessage($panel, 0x202, [IntPtr]0, [LabWinW]::MakeLParam(50, 60))      # WM_LBUTTONUP
$scan = [LabWinW]::MapVirtualKey(0x41, 0)                                            # scan code للـ A
[LabWinW]::PostMessage($panel, 0x100, [IntPtr]0x41, [IntPtr](1 -bor ($scan -shl 16)))  # WM_KEYDOWN
[LabWinW]::PostMessage($h, 0x20A, [IntPtr](120 -shl 16), [LabWinW]::MakeLParam($r.Left + 100, $r.Top + 100))  # WM_MOUSEWHEEL
~~~

~~~text events.log
move 50,60
down Left 50,60
up Left
key A
wheel 120
char 1588
~~~

| الرسالة | الرقم | [[wParam]] | [[lParam]] |
|---|---|---|---|
| [[WM_MOUSEMOVE]] | [[0x200]] | الزراير المضغوطة (0 = ولا حاجة) | x و y جوه النافذة دي |
| [[WM_LBUTTONDOWN]] / [[UP]] | [[0x201]] / [[0x202]] | [[1]] = الشمال مضغوط | x و y |
| [[WM_KEYDOWN]] / [[UP]] | [[0x100]] / [[0x101]] | كود الزرار ([[0x41]] = A) | عدد التكرار (1) و scan code في البتات 16–23 |
| [[WM_CHAR]] | [[0x102]] | الحرف نفسه (يونيكود) | 1 |
| [[WM_MOUSEWHEEL]] | [[0x20A]] | المسافة في الـ 16 bit العالية (120 = تكة واحدة لفوق) | إحداثيات **الشاشة** مش النافذة |

[[MapVirtualKey(0x41, 0)]] طلّع [[30]]: الـ scan code (رقم الزرار نفسه في الكيبورد). برامج كتير بتقراه، فلو بعته صفر ممكن تتجاهل الضغطة.

### فخ ٣: [[WM_KEYDOWN]] بيتترجم بلغة الكيبورد

آخر سطر [[char 1588]] = [[ش]]، مش [[a]]. الـ [[WM_KEYDOWN]] اللي بعتناه عدّى على [[TranslateMessage]] في البرنامج، وده بيحوّل «زرار A» لحرف **حسب لغة الكيبورد الحالية**، وكانت عربي ([[ar-EG]])، والـ A في الكيبورد العربي = ش. للنص استخدم [[WM_CHAR]] بالحرف نفسه، و [[KEYDOWN]] للزراير اللي ملهاش حرف (Enter و Tab والأسهم).

---

## ٥. صوّر النافذة وقيس فيها

### فخ ٤: [[System.Drawing]] جوه [[Add-Type]]

أول فكرة: نكتب الـ capture كله في C# ونرجّع [[Bitmap]]:

~~~text الناتج (PowerShell 7.7)
error CS1069: The type name 'Bitmap' could not be found in the namespace 'System.Drawing'. This type has been forwarded to assembly 'System.Drawing.Common, ...' Consider adding a reference to that assembly.
~~~

~~~text الناتج (Windows PowerShell 5.1)
The type or namespace name 'Bitmap' could not be found (are you missing a using directive or an assembly reference?)
~~~

الكود اللي بتترجمه [[Add-Type]] مبيشوفش المكتبات اللي حمّلتها في الجلسة؛ ليه قايمة references لوحده. وفي .NET الحديث [[Bitmap]] اتنقل لـ [[System.Drawing.Common]]. (في نسخ تانية الرقم ممكن يطلع [[CS0012]] بنفس المعنى.) حلّين اتجرّبوا الاتنين:

- خلّي C# للـ [[DllImport]] بس ([[IntPtr]] وأرقام)، والرسم في PowerShell نفسه بعد [[Add-Type -AssemblyName System.Drawing]]. ده اللي تحت.
- أو [[-ReferencedAssemblies]]: [['System.Drawing.Common', 'System.Drawing.Primitives']] في 7، و [['System.Drawing']] في 5.1.

السكربتات الجاية بتقرا رقم النافذة من [[form.pid]]، فالنافذة لازم تفضل مفتوحة: شغّل أول ٦ سطور من المثال (من غير [[CloseMainWindow]])، وبعدها:

~~~powershell
$proc.Id | Set-Content .\form.pid
~~~

~~~powershell step3.ps1
param([uint32]$Flags = 2, [switch]$Aware)
Add-Type -TypeDefinition (Get-Content -Raw "$PSScriptRoot\win32w.cs")
Add-Type -AssemblyName System.Drawing
if ($Aware) { [void][LabWinW]::SetProcessDPIAware() }
$h = (Get-Process -Id (Get-Content "$PSScriptRoot\form.pid")).MainWindowHandle
$r = New-Object LabWinW+RECT
[void][LabWinW]::GetWindowRect($h, [ref]$r)
$w = $r.Right - $r.Left; $hh = $r.Bottom - $r.Top
"window rect: $w x $hh"
$bmp = New-Object System.Drawing.Bitmap $w, $hh
$g = [System.Drawing.Graphics]::FromImage($bmp)
$dc = $g.GetHdc()
$ok = [LabWinW]::PrintWindow($h, $dc, $Flags)
$g.ReleaseHdc($dc); $g.Dispose()
"PrintWindow flags=$Flags ok=$ok"
$bmp.Save((Join-Path $PSScriptRoot "snap-$Flags.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$y = [int]($hh / 2)
$red = @(); for ($x = 0; $x -lt $w; $x++) { $c = $bmp.GetPixel($x, $y); if ($c.R -gt 150 -and $c.G -lt 90 -and $c.B -lt 90) { $red += $x } }
"red pixels on row $__{y}: count=$($red.Count) first=$($red[0]) last=$($red[-1])"
$bmp.Dispose()
~~~

~~~text الناتج (7.7، الشاشة على ١٢٥٪)
window rect: 336 x 239
PrintWindow flags=2 ok=True
red pixels on row 120: count=11 first=8 last=325
red runs: 8-13 (6px), 321-325 (5px)
~~~

(سطر [[red runs]] من نسخة السكربت اللي بتجمّع البكسلات المتتالية: التمرين التالت.)

- [[GetWindowRect]]: مكان وحجم النافذة. و [[Bitmap]] بنفس الحجم.
- [[Graphics.FromImage]] و [[GetHdc()]]: «سطح رسم» ويندوز يقدر يرسم عليه، و [[PrintWindow]] بيطلب من النافذة ترسم نفسها عليه. لازم [[ReleaseHdc]] قبل ما تستخدم الصورة.
- الـ flags: [[0]] النافذة كلها بالطريقة القديمة، و [[1]] ([[PW_CLIENTONLY]]) المحتوى من غير الإطار، و [[2]] ([[PW_RENDERFULLCONTENT]]) بيطلب المحتوى من الـ compositor، ودي اللازمة لنوافذ بترسم بالـ GPU (متصفحات و Electron وألعاب) واللي بـ [[0]] بتطلع سودا (من الوثائق؛ نافذتنا GDI فالتلاتة اشتغلوا). و [[3]] = الاتنين.
- **القياس:** صف بكسلات في نص الصورة، وكل بكسل أحمر بيتسجّل. الإطار طلع من 8 لـ 13 = ٦ بكسل، زي القلم. والـ 8 الأولانيين **أسود** في الصورة: دي حافة الـ resize الشفافة اللي ويندوز 10 و 11 بيحطها حوالين النافذة وبتتحسب في [[GetWindowRect]].

### الـ DPI: نفس النافذة بحجمين

~~~text الناتج (step4.ps1 بدون وبعد SetProcessDPIAware، شاشة ١٢٥٪)
window: left=40 top=40 size=336x239  client=320x200
SetProcessDPIAware: True
window: left=50 top=50 size=420x299  client=400x250
~~~

السكربت من غير [[SetProcessDPIAware]] ويندوز بيكدب عليه: بيديله الأرقام **قبل** التكبير (عشان البرامج القديمة متتلخبطش). بعد ما يعلن إنه فاهم الـ DPI، بياخد البكسلات الحقيقية: [[336 × 1.25 = 420]]. فلو هتضغط بإحداثيات من صورة شاشة، أو تقارن مقاس من الصورة بمقاس في الكود، لازم الاتنين بنفس الوحدة. والنافذة نفسها (مش DPI aware) بترسم بالمقاس الصغير، فالصورة من [[PrintWindow]] لما السكربت aware بيبقى فيها المحتوى في ٣٣٦ بس من الـ ٤٢٠.

---

## ٦. لو لازم [[SendInput]]: احرس كل حرف

برامج كتير مبتسمعش للرسايل المبعوتة (ألعاب، وبرامج بتقرا الكيبورد مباشرة)، فمفيش غير [[SendInput]]. الكود ده من وثائق Microsoft واتترجم في 7 و 5.1 ([[INPUT size = 40]])، بس **متشغّلش** في الدرس عشان بيكتب في النافذة النشطة على جهاز عليه حد:

~~~csharp sendinput.cs
using System;
using System.Runtime.InteropServices;
public static class LabKeys {
    [StructLayout(LayoutKind.Sequential)] struct KEYBDINPUT { public ushort wVk, wScan; public uint dwFlags, time; public IntPtr extra; }
    [StructLayout(LayoutKind.Sequential)] struct MOUSEINPUT { public int dx, dy; public uint data, flags, time; public IntPtr extra; }
    [StructLayout(LayoutKind.Explicit)] struct UNION { [FieldOffset(0)] public MOUSEINPUT mi; [FieldOffset(0)] public KEYBDINPUT ki; }
    [StructLayout(LayoutKind.Sequential)] struct INPUT { public uint type; public UNION u; }
    [DllImport("user32.dll", SetLastError = true)] static extern uint SendInput(uint n, INPUT[] inputs, int size);
    const uint INPUT_KEYBOARD = 1, KEYEVENTF_UNICODE = 0x4, KEYEVENTF_KEYUP = 0x2;
    public static uint TypeChar(char c) {
        var down = new INPUT { type = INPUT_KEYBOARD };
        down.u.ki = new KEYBDINPUT { wScan = c, dwFlags = KEYEVENTF_UNICODE };
        var up = down; up.u.ki.dwFlags = KEYEVENTF_UNICODE | KEYEVENTF_KEYUP;
        return SendInput(2, new[] { down, up }, Marshal.SizeOf(typeof(INPUT)));
    }
    public static int InputSize() { return Marshal.SizeOf(typeof(INPUT)); }
}
~~~

- [[KEYEVENTF_UNICODE]] (flags = [[4]]): الحرف نفسه في [[wScan]]، فالعربي بيتكتب صح **من غير** ما تغيّر لغة الكيبورد.
- [[INPUT]] لازم حجمه يبقى صح ([[40]] على 64-bit) وإلا [[SendInput]] بيرجّع 0 ومبيعملش حاجة.

والفخ الأهم: عشان [[SendInput]] يكتب في نافذتك لازم تبقى النشطة، و [[SetForegroundWindow]] **ممكن يفشل في صمت**: ويندوز مبيسمحش لأي برنامج ياخد التركيز من اليوزر وقت ما يحب (قواعد الـ foreground lock في الوثائق)، فبيخلي زرار البرنامج في شريط المهام يومض بس. ساعتها كل حرف بيروح للنافذة اللي اليوزر فيها. الحل: اتأكد **قبل كل حرف**:

~~~powershell step5.ps1
function Send-TextGuarded([IntPtr]$Target, [string]$Text) {
    foreach ($ch in $Text.ToCharArray()) {
        if ([LabWinW]::GetForegroundWindow() -ne $Target) {
            Write-Warning "foreground is not the lab window: stopped before '$ch'"
            return $false
        }
        # هنا: [LabKeys]::TypeChar($ch)
    }
    return $true
}
"typed: " + (Send-TextGuarded $h 'مرحبا')
~~~

~~~text الناتج (النافذة مفتوحة بس مش النشطة)
WARNING: foreground is not the lab window: stopped before 'م'
typed: False
~~~

قبل كل حرف مش قبل أول حرف بس: اليوزر ممكن يدوس على نافذة تانية في نص الكلمة. وبرضه [[SetCursorPos]] و [[mouse_event]] بيحرّكوا الماوس الحقيقي، فمتستخدمهمش وحد شغّال على الجهاز.

---

## ٧. اقفل ونضّف

~~~powershell
$p.CloseMainWindow(); $p.WaitForExit(5000)
~~~

~~~text الناتج
close sent: True
exited in 5s: True
lock left: False
closing: lock removed
~~~

ولو قفلتها بـ [[Stop-Process]]:

~~~text الناتج (step7.ps1)
killed; lock left: True
started
lock belongs to pid 16860 (alive: False)
after cleanup: False
~~~

[[Stop-Process]] بيقتل العملية فورًا، فكود القفل مبيشتغلش و [[form.lock]] فضل، والمرة الجاية البرنامج ممكن يقول «مفتوح بالفعل». لو اضطريت تقتل: اتأكد إن العملية اللي في ملف القفل ميتة، وامسح الملف بـ [[Remove-Item -LiteralPath]] (المسار حرفي، فـ [[[ ]]] أو [[*]] في اسم فولدر متتفهمش wildcards). و [[CloseMainWindow()]] الأول دايمًا، طالما مفيش شغل مش محفوظ هيطلّع سؤال «تحفظ؟».

---

## الخلاصة

| عايز | استخدم | فخ |
|---|---|---|
| نافذة من غير ما تاخد التركيز | [[-WindowStyle Minimized]] ثم [[ShowWindowAsync(h, 4)]] | console الـ host لازم [[Hidden]] |
| ضغطة ماوس | [[PostMessage]] [[0x201]]/[[0x202]] و [[MakeLParam(x, y)]] | الإحداثيات جوه النافذة اللي بتبعتلها (الابن) |
| نص | [[WM_CHAR]] [[0x102]] | [[CharSet.Unicode]]، و [[KEYDOWN]] بيتترجم بلغة الكيبورد |
| ابن جوه النافذة | [[FindWindowEx]] | [[[NullString]::Value]] مش [[$null]] |
| صورة | [[PrintWindow]] بـ [[2]] أو [[3]] | الرسم في PowerShell، مش C# من غير references |
| مقاسات | [[SetProcessDPIAware]] | ١٢٥٪: ٣٣٦ بقت ٤٢٠ |
| [[SendInput]] | [[KEYEVENTF_UNICODE]] | [[GetForegroundWindow]] قبل كل حرف |
| تقفل | [[CloseMainWindow()]] | [[Stop-Process]] بيسيب ملفات القفل |`,
          deep: {
            why: R`اختبار برنامج سطح مكتب أو أتمتة حاجة فيه (تصوير شاشاته للتوثيق، أو تجربة نفس الخطوات بعد كل build) غالبًا بيتعمل على جهاز حد شغّال عليه، أو على جهازك وانت بتكمّل شغل. سكربت بيكتب في النافذة الغلط ممكن يبعت كلام في شات، أو يمسح سطر في ملف. والفرق بين الطريقتين هو الفرق بين «اختبار» و «حادثة».`,
            how: R`كل نافذة في ويندوز ليها طابور رسايل، والـ thread بتاعها بيلف: [[GetMessage]] ثم [[TranslateMessage]] (اللي بيطلّع [[WM_CHAR]] من [[WM_KEYDOWN]] حسب لغة الكيبورد) ثم [[DispatchMessage]] (اللي بيوصّلها للـ window procedure). [[PostMessage]] بيحط رسالة في الطابور ده مباشرة، فالبرنامج بيعاملها زي الحقيقية، بس حالة الكيبورد العامة ([[GetKeyState]]) والماوس الحقيقي متتغيرش، فالبرامج اللي بتسأل عن الحالة دي ممكن تتجاهلها. [[SendInput]] بيحط الأحداث في طابور الإدخال العام للنظام، فبتروح للنافذة النشطة زي الكيبورد بالظبط. و [[PrintWindow]] بيبعت [[WM_PRINT]] للنافذة أو بيطلب الصورة من DWM مع [[PW_RENDERFULLCONTENT]].`,
            when: R`اختبار برنامج WinForms أو WPF أو Win32 أو Electron بتاعك، وتصوير شاشات برنامج للتوثيق بعد كل build، وقياس حاجة في الواجهة (عرض حافة، لون، مكان) بدل ما تقيسها بعينك. ولما UI Automation (الدرس اللي قبله) مش كفاية لأن البرنامج مبيعرضش عناصره (ألعاب، أو رسم بالـ GPU).`,
            mistakes: R`[[SendInput]] من غير ما تتأكد من النافذة النشطة، أو تتأكد مرة في الأول بس. و [[SetForegroundWindow]] وتفتكر إنه نجح. و [[DllImport]] من غير [[CharSet.Unicode]] فالعربي يوصل بايت. و [[$null]] لـ parameter نصي. و [[WM_KEYDOWN]] للحروف فتتترجم بلغة الكيبورد. و [[PrintWindow]] بـ [[0]] على نافذة GPU فتطلع سودا. وتقارن مقاسات من سكربت مش DPI aware بمقاسات حقيقية. و [[Stop-Process]] وتسيب ملفات القفل. و [[Remove-Item]] من غير [[-LiteralPath]] على مسار فيه أقواس.`,
          },
          sol: R`المثال (7.7): أربع سطور [[True]] (ShowWindowAsync والرسالتين و CloseMainWindow)، واللوج: [[started | down Left 50,60 | char 1605 | closing: lock removed]]. [[drive.ps1]] في 5.1 و 7.7: [[PrintWindow: True]] و [[focus untouched: True]] و [[close: True, exited: True]] ونفس اللوج ومعاه [[char 111 | char 107]]. [[win32.cs]] من غير Unicode: [[char 97]] و [[char 69]]. [[FindWindowEx]] بـ [[$null]]: [[panel handle found: False]]. [[WM_KEYDOWN]] بـ A وكيبورد عربي: [[key A]] و [[char 1588]]. [[CS1069]] في 7.7 ورسالة [[could not be found]] في 5.1، والحلّين طبعوا [[refs ok: 10]] و [[in PowerShell: 10]]. الصورة: [[window rect: 336 x 239]] و [[red runs: 8-13 (6px), 321-325 (5px)]]، ومع DPI aware [[420x299]]. والحارس: [[stopped before 'م']].

اتجرّب على ويندوز 11 (تكبير ١٢٥٪، كيبورد عربي) على نافذة اتعملت للدرس، واليوزر شغّال على الجهاز: التركيز متغيّرش ولا الماوس اتحرّك. [[SendInput]] اتترجم بس ومتنادىش، والكلام عن [[SetForegroundWindow]] و [[PW_RENDERFULLCONTENT]] مع نوافذ GPU من وثائق Microsoft.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: لكل حاجة، الرقم أو القيمة: رسالة «الحرف ده اتكتب»، و «الزرار الشمال اتداس»، وأمر «اعرض من غير ما تنشّط» في [[ShowWindowAsync]]، وflag الـ [[PrintWindow]] لنافذة متصفح، وflag الـ [[SendInput]] للعربي، والقيمة اللي تبعتها بدل [[$null]] لـ string.`, done: R`[[0x102]] و [[0x201]] و [[4]] و [[2]] و [[4]] ([[KEYEVENTF_UNICODE]]) و [[[NullString]::Value]]، وعارف ليه كل واحد.`, sol: R`| الحاجة | القيمة | ليه |
|---|---|---|
| الحرف اتكتب | [[WM_CHAR]] = [[0x102]] | الحرف نفسه، من غير ترجمة لغة الكيبورد |
| الزرار الشمال اتداس | [[WM_LBUTTONDOWN]] = [[0x201]] (والرفع [[0x202]]) | ومعاه [[MK_LBUTTON]] = 1 في [[wParam]] |
| اعرض من غير ما تنشّط | [[SW_SHOWNOACTIVATE]] = [[4]] | اليوزر يفضل في نافذته |
| PrintWindow لمتصفح | [[PW_RENDERFULLCONTENT]] = [[2]] (أو [[3]] من غير الإطار) | المتصفح بيرسم بالـ GPU، و [[0]] بيطلّعها سودا |
| SendInput عربي | [[KEYEVENTF_UNICODE]] = [[4]] | الحرف في [[wScan]] |
| بدل [[$null]] | [[[NullString]::Value]] | [[$null]] بيتحوّل لـ [[""]] في parameter نصي |

الغلطة الشائعة: تخلط [[4]] بتاع [[ShowWindowAsync]] بـ [[4]] بتاع [[SendInput]]: نفس الرقم، معنيين مختلفين في مكانين.` },
            { lvl: 'تطبيق', t: R`صلّح الكود البايظ: السكربت ده بيبعت كلمة [[سلام]] للنافذة التجريبية، واللوج مفيهوش ولا حرف، ومفيش ولا error. لاقي الغلطتين (واحدة مستخبية ورا التانية) وصلّحهم من غير ما تغيّر طريقة الإرسال ([[PostMessage]] و [[WM_CHAR]]).

~~~powershell send-word.ps1
Add-Type -TypeDefinition @'
using System; using System.Runtime.InteropServices;
public static class W1 {
  [DllImport("user32.dll")] public static extern bool PostMessage(IntPtr h, uint m, IntPtr w, IntPtr l);
  [DllImport("user32.dll")] public static extern IntPtr FindWindowEx(IntPtr p, IntPtr a, string c, string t);
}
'@
$h = (Get-Process -Id (Get-Content .\form.pid)).MainWindowHandle
$panel = [W1]::FindWindowEx($h, [IntPtr]::Zero, $null, $null)
foreach ($c in 'سلام'.ToCharArray()) { [W1]::PostMessage($panel, 0x102, [IntPtr][int]$c, [IntPtr]1) | Out-Null }
~~~`, done: R`اللوج بيطلّع [[char 1587 | char 1604 | char 1575 | char 1605]]، وعارف كانت إيه الغلطتين.`, sol: R`~~~powershell send-word.ps1
Add-Type -TypeDefinition @'
using System; using System.Runtime.InteropServices;
public static class W2 {
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern bool PostMessage(IntPtr h, uint m, IntPtr w, IntPtr l);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern IntPtr FindWindowEx(IntPtr p, IntPtr a, string c, string t);
}
'@
$h = (Get-Process -Id (Get-Content .\form.pid)).MainWindowHandle
$panel = [W2]::FindWindowEx($h, [IntPtr]::Zero, [NullString]::Value, [NullString]::Value)
foreach ($c in 'سلام'.ToCharArray()) { [W2]::PostMessage($panel, 0x102, [IntPtr][int]$c, [IntPtr]1) | Out-Null }
~~~

~~~text events.log: البايظ (7.7)
started
~~~

~~~text events.log: بعد ما صلّحنا [[$null]] بس
started
char 51
char 68
char 39
char 69
~~~

~~~text events.log: بعد الاتنين
char 1587
char 1604
char 1575
char 1605
~~~

**الغلطتين:** (١) [[$null]] اتحوّل [[""]] فـ [[FindWindowEx]] رجّع صفر. و [[PostMessage]] على handle صفر **مش خطأ**: معناها «ابعت الرسالة لطابور الـ thread بتاعي أنا»، فرجّعت [[True]] (جرّبناها: [[PostMessage to handle 0: True]]) والرسايل راحت للسكربت نفسه. (٢) لما صلّحنا الأولى ظهرت التانية: [[51 68 39 69]] = البايت الواطي من [[0x633 0x644 0x627 0x645]] (س ل ا م)، لأن من غير [[CharSet.Unicode]] .NET بينادي [[PostMessageA]]. واسم النوع اتغيّر لـ [[W2]] لأن [[W1]] اتعرّف في الجلسة ومينفعش يتعرّف تاني بشكل مختلف. والملف لازم يتحفظ UTF-8 (و 5.1 محتاج BOM) عشان [['سلام']] توصل صح.

الغلطة الشائعة: تعتمد على اللي [[PostMessage]] بيرجّعه عشان تعرف إن الـ handle صح. اتأكد بنفسك قبل ما تبعت: [[if ($panel -eq [IntPtr]::Zero) { throw 'panel not found' }]].` },
            { lvl: 'تطبيق', t: R`ابني قياس: زوّد على [[step3.ps1]] دالة [[Get-ColorRuns]] بتاخد صف بكسلات وشرط لون، وترجّع كل مجموعة بكسلات متتالية بأولها وآخرها وعرضها. وبعدين قيس الإطار الأحمر في الصف الأفقي اللي في النص، وفي **عمود** رأسي في النص كمان.`, done: R`الصف بيطلّع مجموعتين (يمين وشمال) والعمود مجموعتين (فوق وتحت)، وكل واحدة بعرضها بالبكسل، والأرقام قريبة من ٦ (عرض القلم).`, sol: R`~~~powershell runs.ps1
Add-Type -AssemblyName System.Drawing
function Get-ColorRuns([int[]]$Hits) {
    if (-not $Hits) { return }
    $start = $Hits[0]
    for ($i = 1; $i -le $Hits.Count; $i++) {
        if ($i -eq $Hits.Count -or $Hits[$i] -ne $Hits[$i - 1] + 1) {
            [pscustomobject]@{ From = $start; To = $Hits[$i - 1]; Width = $Hits[$i - 1] - $start + 1 }
            if ($i -lt $Hits.Count) { $start = $Hits[$i] }
        }
    }
}
$bmp = [System.Drawing.Bitmap]::FromFile("$PWD\snap-2.png")
$isRed = { param($c) $c.R -gt 150 -and $c.G -lt 90 -and $c.B -lt 90 }
$y = [int]($bmp.Height / 2); $x = [int]($bmp.Width / 2)
$rowHits = 0..($bmp.Width - 1) | Where-Object { & $isRed $bmp.GetPixel($_, $y) }
$colHits = 0..($bmp.Height - 1) | Where-Object { & $isRed $bmp.GetPixel($x, $_) }
"row $__{y}:"; Get-ColorRuns $rowHits | Format-Table -AutoSize
"column $__{x}:"; Get-ColorRuns $colHits | Format-Table -AutoSize
$bmp.Dispose()
~~~

~~~text الناتج (5.1 و 7.7 نفس الأرقام، الصورة من step3 على شاشة ١٢٥٪)
row 120:

From  To Width
----  -- -----
   8  13     6
 321 325     5

column 168:

From  To Width
----  -- -----
  31  36     6
 224 229     6
~~~

**ليه كده:** البكسلات اللي بتطابق الشرط بتتجمع لما الفرق بين اللي بعده واللي قبله ١. والعمود بيبدأ من [[31]] مش 8، لأن فوق فيه شريط العنوان (حوالي ٣١ بكسل مع الحافة الشفافة). والعرض ٦ في كل الحتت ما عدا اليمين ٥: فرق بكسل واحد العين مش هتلاحظه والقياس كشفه. (السبب الأرجح تقريب القلم العريض المتمركز على خط الرسم؛ ولو محتاج حواف متساوية بالظبط ارسم المستطيل بـ [[FillRectangle]] أربع مرات.) ولاحظ [[$__{y}]] في النص: [[$y:]] من غير أقواس بيدّي [[ParserError]]، فخ النقطتين من درس النصوص.

الغلطة الشائعة: تقيس من الصورة وانت ناسي إنها بمقاس «قبل التكبير»، وتقارنها برقم من الشاشة الحقيقية.` },
            { lvl: 'تحدي', t: R`ابني [[Invoke-LabWindow]]: دالة بتشغّل النافذة التجريبية من غير ما تسرق التركيز، وتستنى الـ handle بحد أقصى ١٠ ثواني، وتنفّذ سكربت بلوك بياخد الـ handle، وفي الآخر (حتى لو البلوك وقع) تقفلها بـ [[CloseMainWindow]]، ولو مقفلتش في ٥ ثواني [[Stop-Process]] وتمسح ملف القفل لو صاحبه ميت. وترجّع [[focus untouched]] صح ولا غلط.`, done: R`بتشتغل مرتين ورا بعض في 7 و 5.1، ومع بلوك بيعمل [[throw]] النافذة برضه بتتقفل ومفيش [[form.lock]]، و [[focus untouched: True]].`, sol: R`~~~powershell invoke-labwindow.ps1
Add-Type -TypeDefinition (Get-Content -Raw "$PSScriptRoot\win32w.cs")
function Invoke-LabWindow([scriptblock]$Do) {
    $fg = [LabWinW]::GetForegroundWindow()
    $proc = Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PSScriptRoot\lab-form.ps1", '-Minimized' -WindowStyle Hidden -PassThru
    try {
        $deadline = (Get-Date).AddSeconds(10)
        while ($proc.MainWindowHandle -eq [IntPtr]::Zero) {
            if ((Get-Date) -gt $deadline) { throw "lab window did not appear in 10s" }
            Start-Sleep -Milliseconds 250; $proc.Refresh()
        }
        [void][LabWinW]::ShowWindowAsync($proc.MainWindowHandle, 4)
        & $Do $proc.MainWindowHandle
    } finally {
        if (-not $proc.HasExited) {
            [void]$proc.CloseMainWindow()
            if (-not $proc.WaitForExit(5000)) { Stop-Process -Id $proc.Id -Force; $proc.WaitForExit() }
        }
        $lock = Join-Path $PSScriptRoot 'form.lock'
        if (Test-Path -LiteralPath $lock) {
            $owner = Get-Content -LiteralPath $lock
            if (-not (Get-Process -Id $owner -ErrorAction SilentlyContinue)) { Remove-Item -LiteralPath $lock }
        }
        "focus untouched: " + ([LabWinW]::GetForegroundWindow() -eq $fg)
    }
}
Invoke-LabWindow { param($h) "handle ok: $($h -ne [IntPtr]::Zero)" }
try { Invoke-LabWindow { param($h) throw 'step failed' } } catch { "caught: $_" }
"lock left: " + (Test-Path -LiteralPath "$PSScriptRoot\form.lock")
~~~

~~~text الناتج (7.7 و 5.1)
handle ok: True
focus untouched: True
focus untouched: True
caught: step failed
lock left: False
~~~

**ليه كده:** كل حاجة بعد ما العملية اتعملت جوه [[try]]، فالـ [[finally]] بيقفل حتى لو الانتظار أو البلوك وقع. القفل بلطف الأول، والقتل بس لو مردتش في ٥ ثواني، وبعد القتل ملف القفل بيتمسح بس لو العملية اللي مكتوبة فيه ميتة (عشان متمسحش قفل نسخة تانية شغّالة). و [[focus untouched]] بيتقاس في الآخر، فلو حاجة خطفت التركيز في النص هتعرف.

الغلطة الشائعة: [[Stop-Process]] على طول «عشان أسرع»، فكل تشغيلة بتسيب [[form.lock]] والمرة الجاية البرنامج يفتكر إنه مفتوح.` },
          ],
          ref: [
            { t: "Microsoft Learn: PostMessageW", url: "https://learn.microsoft.com/windows/win32/api/winuser/nf-winuser-postmessagew" },
            { t: "Microsoft Learn: PrintWindow", url: "https://learn.microsoft.com/windows/win32/api/winuser/nf-winuser-printwindow" },
            { t: "Microsoft Learn: SendInput", url: "https://learn.microsoft.com/windows/win32/api/winuser/nf-winuser-sendinput" },
            { t: "Microsoft Learn: SetForegroundWindow (foreground restrictions)", url: "https://learn.microsoft.com/windows/win32/api/winuser/nf-winuser-setforegroundwindow" },
            { t: "Microsoft Learn: ShowWindow (SW_SHOWNOACTIVATE)", url: "https://learn.microsoft.com/windows/win32/api/winuser/nf-winuser-showwindow" },
            { t: "Microsoft Learn: Add-Type", url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/add-type" },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`Add-Type -TypeDefinition @'
using System; using System.Runtime.InteropServices;
public static class CiWin {
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern IntPtr FindWindowEx(IntPtr p, IntPtr a, string c, string t);
  public static string Seen(string s) { return s == null ? "null" : "empty"; }
  public static IntPtr MakeLParam(int lo, int hi) { return (IntPtr)((hi << 16) | (lo & 0xFFFF)); }
}
'@
"dollar-null becomes: " + [CiWin]::Seen($null)
"NullString becomes: " + [CiWin]::Seen([NullString]::Value)
"lParam(50,60) = 0x{0:X}" -f [int64][CiWin]::MakeLParam(50, 60)`, expect: [R`dollar-null becomes: empty`, R`NullString becomes: null`, R`lParam(50,60) = 0x3C0032`] },
          ],
        },
        {
          cmd: "اقفل مصدر البيانات",
          title: "توقّف شغل طويل من غير ما تخسر اللي اتعمل: اقفل اللي بيغذّيه مش البرنامج نفسه",
          learn: R`تلاقي العملية اللي بتغذّي برنامج بالـ pipe بـ [[Get-CimInstance Win32_Process]] و [[ParentProcessId]]، وتتأكد إنها بتاعتك، وتوقّفها بـ [[Stop-Process -Id]]، فالبرنامج ياخد «نهاية الدخل» ويخلّص ويحفظ لوحده. وتعرف ليه الإيقاف بالاسم غلط، وإيه اللي بيحصل لو قتلت البرنامج بدل المصدر (على ويندوز ولينكس).`,
          out: R`[[Stop-Process]] على [[PING.EXE]] بتاع الشغلانة بس، و [[True]] من [[WaitForExit]]، والملخص اتحفظ: [[lines=8 replies=6 max=1ms]]. ولو قتلت البرنامج: [[summary: (none)]] والـ ping لسه شغّال.`,
          desc: R`عندك شغلانة طويلة فيها اتنين في pipe: **مصدر** بيطلّع بيانات (برنامج بيقرا كاميرا، أو [[ping]]، أو سكربت بيطلّع صور) و **برنامج** بياكلها وبيكتب النتيجة في الآخر (فيديو، أو ملخص، أو تقرير). عايز توقّف بدري وتاخد اللي اتعمل لحد دلوقتي.

لو قتلت البرنامج: بيموت في النص ومبيكتبش النهاية (الفيديو مبيتقفلش صح، والملخص مبيتكتبش). الأحسن: **اقفل المصدر**. البرنامج بيشوف إن الدخل خلص (زي آخر الملف)، فبيخلّص اللي في إيده ويحفظ ويخرج لوحده. والمصدر بتلاقيه بأبوه ([[ParentProcessId]])، مش باسمه.`,
          pre: ["ps/Get-Process / Stop-Process", "ps/Start-Process", "bash/kill"],
          example: R`# Windows (PowerShell):
$job = Start-Process cmd -ArgumentList '/c', 'ping -n 60 127.0.0.1 | pwsh -NoProfile -File consumer.ps1 > out.txt' -WindowStyle Hidden -PassThru
Start-Sleep 5
Get-CimInstance Win32_Process -Filter "Name='PING.EXE'" | Select-Object ProcessId, ParentProcessId, CommandLine
$feeder = Get-CimInstance Win32_Process -Filter "Name='PING.EXE' AND ParentProcessId=$($job.Id)"
Stop-Process -Id $feeder.ProcessId
$job.WaitForExit(10000)
Get-Content .\summary.txt`,
          lines: [
            R`شغّل الشغلانة: [[cmd /c]] بيشغّل الاتنين في pipe: [[ping -n 60]] (المصدر، ٦٠ ثانية) و [[consumer.ps1]] (البرنامج اللي بيعد الردود ويكتب الملخص في الآخر). [[-PassThru]] بيرجّع الـ process بتاع [[cmd]]، وده «أبو» الاتنين.`,
            R`سيبه يشتغل شوية (في الحقيقة: لحد ما تقرر توقّف).`,
            R`كل الـ [[PING.EXE]] على الجهاز. في التجربة كان فيه ping تاني شغّال قبلها، بيمثّل «شغل حد تاني» ([[Start-Process ping -ArgumentList '-n', '40', '127.0.0.2' -WindowStyle Hidden -PassThru]])، فطلعوا اتنين: واحد أبوه الشغلانة بتاعتنا، والتاني ([[127.0.0.2]]) أبوه حاجة تانية خالص. ده اللي كان هيموت لو وقّفت بالاسم.`,
            R`المصدر بتاعنا بس: الاسم **و** الأب = [[$job.Id]]. [[Get-Process]] مفيهوش رقم الأب، عشان كده [[Win32_Process]].`,
            R`وقّف المصدر برقمه بالظبط. الـ pipe بيتقفل، فالبرنامج بياخد نهاية الدخل.`,
            R`استنى الشغلانة تخلص لوحدها، بحد أقصى ١٠ ثواني. طبع [[True]]: خلصت.`,
            R`الملخص اتكتب: [[lines=8 replies=6 max=1ms]]. البرنامج لحق يقفل صح.`,
          ],
          try: R`احفظ [[consumer.ps1]] من الشرح، وشغّل المثال. وبعدين جرّب تقتل [[pwsh.exe]] اللي تحت الشغلانة بدل [[PING.EXE]]، وشوف [[summary.txt]] وشوف الـ ping لسه شغّال ولا لأ (ووقّفه برقمه بعدها).`,
          teach: R`## الفكرة

برنامج بيقرا من pipe بيفضل يقرا لحد ما الدخل **يخلص**. «الدخل خلص» معناها إن اللي بيكتب في الطرف التاني قفل الـ pipe، وده بيحصل أوتوماتيك لما العملية اللي بتكتب تموت. فعندك طريقتين توقّف بيهم:

| توقّف مين | اللي بيحصل |
|---|---|
| البرنامج (اللي بياكل) | بيموت في نص سطر. مبيكتبش الملخص، ولا بيقفل الفيديو، ولا بيمسح ملفاته المؤقتة. والمصدر ممكن يفضل شغّال |
| المصدر (اللي بيغذّي) | البرنامج بياخد نهاية الدخل، فبيكمّل الكود اللي بعد اللفّة: يحفظ ويخرج بكود عادي |

---

## ١. المعمل

~~~powershell consumer.ps1
# بياخد سطور من stdin، ويعد الردود، ويكتب الملخص لما الدخل يخلص
$n = 0; $times = @()
while ($null -ne ($line = [Console]::In.ReadLine())) {
    $n++
    if ($line -match 'time[=<](\d+)ms') { $times += [int]$Matches[1] }
}
"lines=$n replies=$($times.Count) max=$(($times | Measure-Object -Maximum).Maximum)ms" | Set-Content "$PSScriptRoot\summary.txt"
'summary saved'
~~~

- [[[Console]::In.ReadLine()]]: بيقرا سطر من الـ stdin. بيرجّع [[$null]] **بس** لما الدخل يخلص (مش لما السطر فاضي). ده بالظبط «الدخل خلص».
- اللي بعد الـ [[while]] هو «الحفظ في الآخر»: مبيشتغلش غير لو اللفّة خلصت طبيعي.

والشغلانة: [[ping -n 60 127.0.0.1 | pwsh -NoProfile -File consumer.ps1 > out.txt]] جوه [[cmd /c]]، و [[cmd]] ده أبو الاتنين. (برنامج حقيقي زي ده: سكربت بيطلّع صور وبرنامج بيعمل منها فيديو، أو قارئ حساس وبرنامج بيلخّص.)

---

## ٢. لاقي المصدر بأبوه

~~~text الناتج (7.7، فيه ping تاني شغّال لحد تاني)
ProcessId ParentProcessId CommandLine
--------- --------------- -----------
     6476           32620 "C:\WINDOWS\system32\PING.EXE" -n 40 127.0.0.2
    36648           15052 ping  -n 60 127.0.0.1
~~~

اتنين [[PING.EXE]]. بتاعنا اللي أبوه [[15052]] = [[$job.Id]]. و [[Stop-Process -Name ping]] كان هيقتل الاتنين، والتاني ممكن يكون شغل حد تاني (أو سكربت مراقبة بتاعك نسيته). اتأكد من حاجتين قبل ما توقّف:

1. **الأب**: [[ParentProcessId]] = رقم الشغلانة اللي انت شغّلتها.
2. **الأمر**: [[CommandLine]] هو اللي انت متوقعه (هنا [[-n 60 127.0.0.1]]).

وفي الحالات اللي معندكش فيها [[$job]] (الشغلانة اتشغّلت من نافذة تانية): ابدأ من البرنامج اللي بياكل (اسمه وأمره معروفين)، وخد [[ParentProcessId]] بتاعه، ودوّر على اخواته اللي ليهم نفس الأب:

~~~powershell
$eater = Get-CimInstance Win32_Process -Filter "Name='pwsh.exe'" | Where-Object CommandLine -like '*consumer.ps1*'
Get-CimInstance Win32_Process -Filter "ParentProcessId=$($eater.ParentProcessId)" | Select-Object ProcessId, Name, CommandLine
~~~

~~~text الناتج (الشغلانة متشغّلة من نافذة تانية)
ProcessId Name        CommandLine
--------- ----        -----------
    11420 conhost.exe \??\C:\WINDOWS\system32\conhost.exe 0x4
    10332 PING.EXE    ping  -n 60 127.0.0.1
    33056 pwsh.exe    pwsh  -NoProfile -File consumer.ps1
~~~

([[conhost.exe]] ده الـ console اللي ويندوز بيعمله للـ [[cmd]] المستخبي؛ متلمسوش.)

---

## ٣. وقّف المصدر

~~~text الناتج
stopping feeder pid 37928 (parent 28696 = job 28696: True)
job exited in 10s: True
out.txt: summary saved
summary: lines=8 replies=6 max=1ms
~~~

[[ping]] مات، والـ pipe اتقفل، و [[ReadLine()]] رجّع [[$null]]، فالبرنامج خرج من اللفّة وكتب الملخص وطبع [[summary saved]]، و [[cmd]] خلص لأن الاتنين خلصوا.

### والعكس: لو قتلت البرنامج

~~~text الناتج (Stop-Process على pwsh.exe اللي تحت الشغلانة)
stopping consumer pid 7692 (parent 30504 = job 30504: True)
job exited in 10s: False
out.txt:
summary: (none)
~~~

ومش بس الملخص ضاع: بعدها بثواني الـ [[PING.EXE]] كان لسه شغّال تحت [[cmd]] (و [[cmd]] نفسه لسه عايش مستنيه). [[ping]] بيكتب في pipe محدش بيقرا منه، والكتابة بتفشل، وهو مكمّل لحد الـ ٦٠ ردّ. فاضطرينا نوقّفه برقمه هو كمان. الدرس: اللي بيقتل البرنامج بيسيب وراه نص شغلانة.

---

## ٤. نفس الفكرة على لينكس (و WSL)

~~~bash
cd /tmp
printf "%s\n" "for i in \$(seq 1 600); do echo tick \$i; sleep 0.1; done" > feeder.sh
printf "%s\n" "n=0; while read -r line; do n=\$((n+1)); done" "echo lines=\$n > summary.txt; echo summary saved" > consumer.sh
bash -c "bash feeder.sh | bash consumer.sh > out.txt" &
job=$!
sleep 2
ps -o pid,ppid,args --ppid $job
feeder=$(pgrep -P $job -f feeder.sh)
kill $feeder
wait $job; echo "job exit=$?"
cat out.txt summary.txt
~~~

~~~text الناتج (ubuntu:24.04)
    PID    PPID COMMAND
     10       8 bash feeder.sh
     11       8 bash consumer.sh
job exit=0
summary saved
lines=20
~~~

- [[ps -o pid,ppid,args --ppid $job]]: العمليات اللي أبوها الشغلانة، بأوامرها. نفس [[Win32_Process]] و [[ParentProcessId]].
- [[pgrep -P $job -f feeder.sh]]: رقم العملية اللي أبوها [[$job]] **و** أمرها فيه [[feeder.sh]]. [[-P]] = الأب، و [[-f]] = دوّر في الأمر كله مش الاسم بس.
- [[kill]] من غير رقم إشارة = [[SIGTERM]]: «اقفل لو سمحت».
- [[job exit=0]]: كود الـ pipe هو كود **آخر** أمر فيه (البرنامج)، وهو خلص عادي.

والعكس على لينكس مختلف عن ويندوز: لما قتلنا [[consumer.sh]]، [[$__{PIPESTATUS[*]}]] طلّع [[141 143]]. [[143]] = 128 + 15 ([[SIGTERM]]، احنا قتلناه)، و [[141]] = 128 + 13 ([[SIGPIPE]]): المصدر مات لوحده أول ما حاول يكتب في pipe مقفول. على لينكس الكتابة في pipe مقفول بتموّت الكاتب افتراضيًا؛ على ويندوز بترجّع خطأ والبرنامج يقرر، و [[ping]] قرر يكمّل.

---

## الخلاصة

1. ارسم الشغلانة: مين بيغذّي مين، ومين بيكتب النتيجة في الآخر.
2. لاقي المصدر بـ **الأب والأمر** ([[Win32_Process]] و [[ParentProcessId]] و [[CommandLine]] على ويندوز، و [[pgrep -P]] و [[ps --ppid]] على لينكس)، مش بالاسم.
3. وقّفه **برقمه** ([[Stop-Process -Id]] أو [[kill]]).
4. استنى الشغلانة تخلص لوحدها ([[WaitForExit]] أو [[wait]]) بحد أقصى، واتأكد إن النتيجة اتكتبت.
5. لو البرنامج مخلصش في الوقت: ساعتها بس توقّفه هو، وتعرف إن الناتج ممكن يكون ناقص.`,
          deep: {
            why: R`الشغل الطويل اللي بيتوقّف بدري حاجة يومية: تسجيل شاشة، أو تحويل فيديو، أو سكربت بيجمع بيانات من جهاز. وبرامج كتير (ffmpeg مثلًا) مبتكتبش «الفهرس» أو «الملخص» غير في الآخر، فلو ماتت في النص الملف كله ممكن يبقى بايظ. إنك تقفل المصدر بيدّيك نهاية طبيعية من غير ما البرنامج يكون عنده زرار «وقّف واحفظ».`,
            how: R`الـ pipe عبارة عن طرفين: واحد للكتابة وواحد للقراية. لما كل اللي ماسكين طرف الكتابة يقفلوه (والموت بيقفله)، القراية بترجّع «نهاية» (0 bytes): [[ReadLine()]] بترجّع [[$null]] في .NET، و [[read]] بترجّع كود غلط في bash. ولما العكس يحصل (القارئ مات)، الكاتب بياخد [[SIGPIPE]] على لينكس (بيموت افتراضيًا)، و [[ERROR_NO_DATA]] على ويندوز (البرنامج يقرر). و [[Win32_Process.ParentProcessId]] بيتسجّل وقت إنشاء العملية ومبيتغيّرش، فلو الأب مات ممكن الرقم ده يتدّي لعملية جديدة؛ عشان كده بتتأكد من الأب **و** الأمر **و** إن الأب لسه عايش.`,
            when: R`توقّف تسجيل أو تحويل في النص وعايز الملف يتقفل صح، أو سكربت بيغذّي أداة تلخيص وعايز التقرير، أو بتختبر برنامج وعايز تشوف بيعمل إيه لما الدخل يخلص فجأة.`,
            mistakes: R`[[Stop-Process -Name]] أو [[taskkill /IM]] أو [[pkill name]] فيموت شغل حد تاني بنفس الاسم. وتقتل البرنامج بدل المصدر فتخسر الملخص ويفضل المصدر شغّال. وتعتمد على [[ParentProcessId]] لوحده من غير ما تشوف [[CommandLine]] وإن الأب لسه عايش. و [[pgrep -f]] بكلمة موجودة في أمر الأب كمان ([[pgrep -f feeder.sh]] من غير [[-P]] بيلاقي [[bash -c "bash feeder.sh | ..."]] نفسه). ومتستناش بعد ما توقّف، فتقرا الملف قبل ما يتكتب.`,
          },
          sol: R`المثال في 7.7 و 5.1: جدول فيه [[PING.EXE]] اتنين (واحد [[127.0.0.2]] أبوه مختلف و [[ping  -n 60 127.0.0.1]] أبوه الشغلانة)، و [[True]]، و [[lines=8 replies=6 max=1ms]]، والـ ping التاني فضل شغّال ([[other still running: True]]) ووقّفناه برقمه بعدها. قتل البرنامج بدل المصدر: [[job exited in 10s: False]] و [[summary: (none)]] والـ ping لسه تحت [[cmd]]. لينكس (ubuntu:24.04 في Docker): [[feeder=10]] ثم [[job exit=0]] و [[lines=20]]، وقتل البرنامج طلّع [[pipestatus=141 143]].`,
          practice: [
            { lvl: 'سريع', t: R`اقرا وتوقّع: في الشغلانة [[ping -n 60 127.0.0.1 | pwsh -File consumer.ps1]] على ويندوز، بعد ٥ ثواني، قول اللي هيحصل في كل حالة: (أ) [[Stop-Process]] على [[PING.EXE]] بتاعها، (ب) [[Stop-Process]] على [[pwsh.exe]] بتاعها، (ج) [[Stop-Process -Name ping]]، (د) نفس (ب) بس على لينكس بـ [[feeder.sh]] و [[consumer.sh]].`, done: R`لكل حالة: مين هيموت، والملخص هيتكتب ولا لأ، والمصدر هيفضل شغّال ولا لأ.`, sol: R`| الحالة | النتيجة | ليه |
|---|---|---|
| (أ) المصدر | الملخص اتكتب [[lines=8 replies=6 max=1ms]] والشغلانة خلصت ([[True]]) | الـ pipe اتقفل، و [[ReadLine()]] رجّع [[$null]] |
| (ب) البرنامج | [[summary: (none)]] و [[job exited in 10s: False]]، والـ ping لسه شغّال | ويندوز: الكتابة في pipe مقفول بترجّع خطأ، و [[ping]] بيكمّل |
| (ج) بالاسم | زي (أ) للشغلانة، **بس** كل ping تاني على الجهاز هيموت معاه | [[-Name]] بيوقّف كل العمليات اللي بالاسم ده (من وثائق [[Stop-Process]]؛ متجرّبش عشان ميوقّفش ping بتاع حد) |
| (د) لينكس | البرنامج [[143]] والمصدر مات لوحده [[141]] | [[SIGPIPE]] بيموّت الكاتب افتراضيًا |

الغلطة الشائعة: تفتكر إن (ب) زي (أ) «لأن الاتنين بيوقّفوا الشغلانة». (ب) بتوقّف النتيجة وبتسيب المصدر.` },
            { lvl: 'تطبيق', t: R`ابني [[Stop-Feeder]]: دالة بتاخد رقم الشغلانة واسم المصدر، وترفض لو الشغلانة مش شغّالة، أو لو لقت تحتها صفر أو أكتر من عملية بالاسم ده، وإلا توقّفها برقمها وتستنى الشغلانة تخلص (بحد أقصى). جرّبها ٣ مرات: باسم غلط، وبالاسم الصح، وتاني بعد ما الشغلانة خلصت.`, done: R`أول مرة ترفض ([[found 0]])، والتانية توقّف وتطبع [[job finished]] والملخص بيتكتب، والتالتة ترفض ([[is not running]])، في 7 و 5.1.`, sol: R`~~~powershell stop-feeder.ps1
function Stop-Feeder([int]$JobId, [string]$Name, [int]$TimeoutSec = 10) {
    $job = Get-Process -Id $JobId -ErrorAction SilentlyContinue
    if (-not $job) { throw "job $JobId is not running" }
    $kids = @(Get-CimInstance Win32_Process -Filter "Name='$Name' AND ParentProcessId=$JobId")
    if ($kids.Count -ne 1) { throw "expected 1 '$Name' under job $JobId, found $($kids.Count)" }
    "stopping $($kids[0].ProcessId): $($kids[0].CommandLine.Trim())"
    Stop-Process -Id $kids[0].ProcessId
    if (-not $job.WaitForExit($TimeoutSec * 1000)) { throw "job $JobId did not finish in $TimeoutSec s" }
    'job finished'
}
Set-Location $PSScriptRoot; Remove-Item summary.txt -ErrorAction SilentlyContinue
$job = Start-Process cmd -ArgumentList '/c', 'ping -n 60 127.0.0.1 | pwsh -NoProfile -File consumer.ps1 > out.txt' -WindowStyle Hidden -PassThru
Start-Sleep 4
try { Stop-Feeder -JobId $job.Id -Name 'ffmpeg.exe' } catch { "refused: $_" }
Stop-Feeder -JobId $job.Id -Name 'PING.EXE'
Get-Content summary.txt
try { Stop-Feeder -JobId $job.Id -Name 'PING.EXE' } catch { "refused: $_" }
~~~

~~~text الناتج (7.7 و 5.1 نفس الشكل؛ الأرقام بتتغير كل مرة فكتبناها <pid>)
refused: expected 1 'ffmpeg.exe' under job <pid>, found 0
stopping <pid>: ping  -n 60 127.0.0.1
job finished
lines=7 replies=5 max=1ms
refused: job <pid> is not running
~~~

**ليه كده:** [[@(...)]] بيخلي النتيجة array حتى لو عنصر واحد أو مفيش، فـ [[.Count]] مضمون. والرفض لو أكتر من واحد مهم: لو الشغلانة فيها مصدرين بنفس الاسم، اختيار واحد عشوائي ممكن يوقّف الغلط. و [[.Trim()]] لأن [[CommandLine]] بتاع [[cmd]] بيسيب مسافة في الآخر. والتحقق إن الشغلانة عايشة في الأول بيحمي من رقم قديم اتدّى لعملية تانية.

الغلطة الشائعة: [[Get-CimInstance ... | Stop-Process]] على طول من غير ما تعد النتايج: لو الفلتر طلع أوسع من اللي فاكره هيوقّف كله.` },
            { lvl: 'تحدي', t: R`على لينكس (Docker [[ubuntu:24.04]]): ابني نفس المعمل بـ [[feeder.sh]] و [[consumer.sh]]، ووقّف المصدر بـ [[pgrep -P]]، واطبع كود الشغلانة والملخص. وبعدين جرّب العكس (اقتل [[consumer.sh]]) واطبع [[$__{PIPESTATUS[*]}]] جوه الشغلانة، وفسّر الرقمين.`, done: R`الحالة الأولى: [[job exit=0]] والملخص فيه رقم أقل من 600. التانية: [[pipestatus=141 143]] ومفيش [[summary.txt]]، وعارف ليه 141 و 143.`, sol: R`~~~bash
docker run --rm ubuntu:24.04 bash -c '
cd /tmp
printf "%s\n" "for i in \$(seq 1 600); do echo tick \$i; sleep 0.1; done" > feeder.sh
printf "%s\n" "n=0; while read -r line; do n=\$((n+1)); done" "echo lines=\$n > summary.txt; echo summary saved" > consumer.sh
bash -c "bash feeder.sh | bash consumer.sh > out.txt; echo pipestatus=\$__{PIPESTATUS[*]}" &
job=$!
sleep 2
kill $(pgrep -P $job -f consumer.sh)
wait $job; echo "job exit=$?"
cat summary.txt'
~~~

~~~text الناتج: قتل البرنامج
pipestatus=141 143
job exit=0
cat: summary.txt: No such file or directory
~~~

(والحالة الأولى هي سكربت القسم ٤ في الشرح: [[feeder=10]] و [[job exit=0]] و [[summary saved]] و [[lines=20]].)

**ليه كده:** كود العملية اللي ماتت بإشارة = 128 + رقم الإشارة. [[143]] = 128 + 15 ([[SIGTERM]] من [[kill]] بتاعنا على [[consumer.sh]]). [[141]] = 128 + 13 ([[SIGPIPE]]): [[feeder.sh]] كتب السطر الجاي في pipe ملوش قارئ فالنظام موّته. و [[job exit=0]] لأن آخر أمر في [[bash -c]] هو [[echo]] نفسه.

الغلطة الشائعة: [[pgrep -f feeder.sh]] من غير [[-P]]: أمر الشغلانة نفسه ([[bash -c "bash feeder.sh | ..."]]) فيه [[feeder.sh]]، فممكن تلاقيه هو كمان.` },
            { lvl: 'تطبيق', t: R`عندك شغلانة شغّالة من نافذة تانية (مفيش [[$job]] في إيدك): [[ping -n 60 127.0.0.1 | pwsh -NoProfile -File consumer.ps1]]. اكتب الأوامر اللي توصل بيها لرقم المصدر ابتداءً من البرنامج اللي بياكل، وتتأكد إن أبوهم واحد وعايش، وبعدين توقّف المصدر.`, done: R`طلعت رقم [[PING.EXE]] اللي أبوه هو أبو [[consumer.ps1]]، واتأكدت إن الأب عايش، ووقّفته، والملخص اتكتب.`, sol: R`~~~powershell find-feeder.ps1
$eater = @(Get-CimInstance Win32_Process -Filter "Name='pwsh.exe'" | Where-Object CommandLine -like '*consumer.ps1*')
if ($eater.Count -ne 1) { throw "expected 1 consumer, found $($eater.Count)" }
$parentId = $eater[0].ParentProcessId
if (-not (Get-Process -Id $parentId -ErrorAction SilentlyContinue)) { throw "parent $parentId is gone" }
$feeder = @(Get-CimInstance Win32_Process -Filter "Name='PING.EXE' AND ParentProcessId=$parentId")
"consumer $($eater[0].ProcessId), parent $parentId, feeder $($feeder.ProcessId): $($feeder.CommandLine.Trim())"
Stop-Process -Id $feeder[0].ProcessId
(Get-Process -Id $parentId).WaitForExit(10000)
Get-Content .\summary.txt
~~~

~~~text الناتج (7.7، الشغلانة متشغّلة من عملية تانية قبلها بـ ٥ ثواني)
consumer 33056, parent 28144, feeder 10332: ping  -n 60 127.0.0.1
True
lines=8 replies=6 max=1ms
~~~

**ليه كده:** البرنامج اللي بياكل سهل تلاقيه بأمره ([[consumer.ps1]] مميز)، والمصدر ابن **نفس الأب** (الاتنين اتعملوا من نفس [[cmd]]). التأكد إن الأب عايش بيحمي من حالة إن الأب مات ورقمه اتدّى لحد تاني، فتلاقي «اخوات» مالهمش علاقة. ومفيش في إيدك process object للشغلانة، فـ [[(Get-Process -Id $parentId).WaitForExit(10000)]] بيجيبه من رقم الأب ويستنى ([[True]]: خلصت).

الغلطة الشائعة: [[Where-Object CommandLine -like '*ping*']] على كل العمليات: هيطلع معاك أي حاجة في أمرها كلمة ping، حتى سكربتات اسمها فيه الكلمة.` },
          ],
          ref: [
            { t: "Microsoft Learn: Win32_Process class", url: "https://learn.microsoft.com/windows/win32/cimwin32prov/win32-process" },
            { t: "Microsoft Learn: Stop-Process", url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.management/stop-process" },
            { t: "Microsoft Learn: Pipes (Win32)", url: "https://learn.microsoft.com/windows/win32/ipc/pipes" },
            { t: "man7: pipe(7) (SIGPIPE, end of file)", url: "https://man7.org/linux/man-pages/man7/pipe.7.html" },
            { t: "man7: pgrep(1)", url: "https://man7.org/linux/man-pages/man1/pgrep.1.html" },
          ],
          ci: [
            { os: [R`ubuntu`], sh: R`bash`, run: R`printf "%s\n" "for i in \$(seq 1 600); do echo tick \$i; sleep 0.1; done" > feeder.sh
printf "%s\n" "n=0; while read -r line; do n=\$((n+1)); done" "echo lines=\$n > summary.txt; echo summary saved" > consumer.sh
bash -c "bash feeder.sh | bash consumer.sh > out.txt" &
job=$!
sleep 2
kill $(pgrep -P $job -f feeder.sh)
wait $job; echo "job exit=$?"
cat out.txt`, expect: [R`job exit=0`, R`summary saved`] },
          ],
        },
        {
          cmd: "الهارد اتملا: مين واخد المساحة؟ (حجم كل فولدر بسرعة)",
          pre: ["ps/Get-ChildItem", "ps/Measure-Object", "ps/Measure-Command"],
          title: "الدرايف C فاضل فيه ٧ جيجا ومحدش فاهم ليه: سكربت بيحسب حجم كل فولدر فرعي بسرعة (EnumerationOptions)، ومبيعدّش الـ junction مرتين، وبيبيّن الملفات اللي على الجذر نفسه، وتنزل طبقة طبقة على الأكبر بس. وفخ @() و op_Addition",
          learn: R`تعرف مين واخد المساحة قبل ما تمسح أي حاجة: حجم كل فولدر فرعي بسكربت أسرع من [[Get-ChildItem -Recurse]] (حوالي ٦ مرات في القياس)، بـ [[IgnoreInaccessible]] (الفولدرات المقفولة متوقفش السكربت) و [[AttributesToSkip = ReparsePoint]] (الـ junction ميتعدّش مرتين)، وسطر [[(files here)]] للملفات اللي على الجذر (زي [[pagefile.sys]]). وتعرف ليه [[$x = foreach …]] بيقع بـ [[op_Addition]] لما الناتج عنصر واحد، وليه السكربت ده مبيشتغلش في Windows PowerShell 5.1.`,
          out: R`في الدرايف المعمل: [[Users 88.00]] و [[(files here) 60.00]] و [[Windows 25.00]]، ولما تنزل لـ [[AppData\Local]]: [[uv 40.00]] و [[npm-cache 20.00]] و [[Temp 12.00]]. من غير [[AttributesToSkip]]: [[ali 128.00]] (٤٠ ميجا زيادة من الـ junction). ومن غير [[@()]]: [[Method invocation failed because [System.Management.Automation.PSObject] does not contain a method named 'op_Addition'.]]`,
          desc: R`الدرايف C شبه مليان. الإغراء: تمسح [[%TEMP%]] كله أو تشغّل أي «منظّف». الصح: تعرف الأول **مين** واخد المساحة.
1. **الحجم الكلي:** [[Get-PSDrive -PSProvider FileSystem]] (درس «تقرير الديسكات» في السكربتات الجاهزة).
2. **حجم كل فولدر فرعي** في الجذر، ومعاه سطر للملفات اللي على الجذر نفسه.
3. **انزل على الأكبر بس:** [[Users]] ← المستخدم ← [[AppData]] ← [[Local]] ← … لحد ما توصل لحاجة ليها اسم مفهوم (كاش أداة، تنزيلات، بقايا فك ضغط).
4. **فخ ١:** الـ junction (فولدر بيشاور على فولدر تاني) لو اتعدّ، نفس الملفات بتتحسب مرتين.
5. **فخ ٢:** فولدر فيه فولدر فرعي واحد بس = السكربت وقع بـ [[op_Addition]]. الحل [[@(…)]].
6. **بعد ما تعرف:** الدرس اللي بعده (تنضيف كل حاجة بأمر صاحبها).`,
          example: R`$opt = [System.IO.EnumerationOptions]::new()
$opt.RecurseSubdirectories = $true; $opt.IgnoreInaccessible = $true
$opt.AttributesToSkip = [System.IO.FileAttributes]::ReparsePoint
$rows = @(foreach ($d in Get-ChildItem -LiteralPath $Path -Directory -Force -Attributes !ReparsePoint) { … })
pwsh -NoProfile -File sizes.ps1 labC
pwsh -NoProfile -File sizes.ps1 labC\Users\ali\AppData\Local`,
          lines: [
            R`إعدادات التعداد في .NET: object واحد بتديه لكل [[EnumerateFiles]].`,
            R`[[RecurseSubdirectories]]: ادخل كل الفولدرات اللي جوه. [[IgnoreInaccessible]]: فولدر ممنوع عليك (زي [[System Volume Information]]) يتساب بدل ما يرمي خطأ ويوقّف العد.`,
            R`[[ReparsePoint]] = junctions و symlinks. متدخلهاش، عشان متعدّش فولدر مرتين ولا تلف في دايرة لو link بيشاور على أبوه.`,
            R`لكل فولدر فرعي (من غير الـ junctions نفسها: [[-Attributes !ReparsePoint]])، احسب مجموعه. [[@(…)]] بيضمن إن الناتج array حتى لو فولدر واحد.`,
            R`شغّل السكربت على جذر الدرايف المعمل.`,
            R`انزل على الأكبر: نفس السكربت على فولدر أعمق.`,
          ],
          try: R`شغّل السكربت اللي في الشرح على فولدر المستخدم بتاعك ([[$HOME]]) من غير ما تمسح حاجة. أكبر ٣ فولدرات إيه؟ انزل على الأكبر لحد ما توصل لاسم أداة تعرفها.`,
          teach: R`## ١. المعمل: درايف مخترع

مش هنجرّب على C الحقيقي. فولدر [[labC]] شكله زي درايف، والملفات اتعملت بحجم من غير ما نكتب بيانات:

~~~powershell mklab.ps1
$root = Join-Path $PWD 'labC'
if (Test-Path $root) { Remove-Item $root -Recurse -Force }
function New-Big($path, $mb) { New-Item -ItemType Directory -Force (Split-Path $path) | Out-Null; $f = [IO.File]::Create($path); $f.SetLength($mb * 1MB); $f.Close() }
New-Big "$root\pagefile.sys" 60
New-Big "$root\Users\ali\AppData\Local\uv\cache\archive-v0\wheels.bin" 40
New-Big "$root\Users\ali\AppData\Local\npm-cache\_npx\a1b2\node_modules\pkg.bin" 15
New-Big "$root\Users\ali\AppData\Local\npm-cache\_cacache\content.bin" 5
New-Big "$root\Users\ali\AppData\Local\Temp\Rar$__bt$EXa1.234\setup-extracted.bin" 12
New-Big "$root\Users\ali\Downloads\tool.zip" 8
New-Big "$root\Users\ali\Downloads\tool\tool.exe.bin" 8
New-Big "$root\Windows\WinSxS\pkg.bin" 25
New-Item -ItemType Directory -Force "$root\ProgramData" | Out-Null
New-Item -ItemType Junction -Path "$root\Users\ali\uv-link" -Target "$root\Users\ali\AppData\Local\uv" | Out-Null
~~~

- [[[IO.File]::Create(…).SetLength(…)]]: ملف بالحجم ده من غير ما تكتبه بايت بايت (وبيحجز المساحة فعلًا، فخلّي الأرقام صغيرة). بديل [[fsutil file createnew]] محتاج Admin.
- [[New-Item -ItemType Junction]]: فولدر [[uv-link]] بيشاور على [[uv]]. ده اللي هيكشف فخ العد المزدوج. (مش محتاج Admin، بعكس symlink.)
- الأسماء زي اللي بتلاقيها على أجهزة حقيقية: كاش [[uv]] و [[npm]] و [[_npx]]، وبقايا فك WinRAR في [[Temp\Rar$EX…]]، وتنزيل [[zip]] جنب نسخته المفكوكة.

## ٢. السكربت

~~~powershell sizes.ps1
param([string]$Path = '.')
$opt = [System.IO.EnumerationOptions]::new()
$opt.RecurseSubdirectories = $true
$opt.IgnoreInaccessible = $true
$opt.AttributesToSkip = [System.IO.FileAttributes]::ReparsePoint
$rows = @(foreach ($d in Get-ChildItem -LiteralPath $Path -Directory -Force -Attributes !ReparsePoint) {
  $sum = 0
  foreach ($f in $d.EnumerateFiles('*', $opt)) { $sum += $f.Length }
  [pscustomobject]@{ Name = $d.Name; MB = [math]::Round($sum / 1MB, 1) }
})
$here = (Get-ChildItem -LiteralPath $Path -File -Force | Measure-Object Length -Sum).Sum
$rows += [pscustomobject]@{ Name = '(files here)'; MB = [math]::Round($here / 1MB, 1) }
$rows | Sort-Object MB -Descending | Format-Table -AutoSize
~~~

- **[[-Force]]:** الفولدرات والملفات المخفية ([[AppData]] و [[pagefile.sys]] مخفيين). من غيرها أكبر حاجتين في الدرايف مش هيظهروا.
- **[[$d.EnumerateFiles('*', $opt)]]:** بيرجّع الملفات واحد واحد وانت بتجمع، من غير ما يبني objects PowerShell تقيلة لكل ملف زي [[Get-ChildItem]].
- **[[(files here)]]:** الملفات اللي على الجذر نفسه مش جوه أي فولدر فرعي. على C الحقيقي ده اللي كشف [[pagefile.sys]] (٢٥.٨ جيجا).
- **[[Sort-Object MB -Descending]]:** الأكبر فوق.

~~~text pwsh -NoProfile -File sizes.ps1 labC
Name            MB
----            --
Users        88.00
(files here) 60.00
Windows      25.00
ProgramData   0.00
~~~

## ٣. انزل على الأكبر بس

~~~text pwsh -NoProfile -File sizes.ps1 labC\Users\ali\AppData\Local
Name            MB
----            --
uv           40.00
npm-cache    20.00
Temp         12.00
(files here)  0.00
~~~

بدل ما تفتح كل فولدر، كل مرة خد الأكبر وانزل. في تلات أربع خطوات بتوصل لأسامي ليها معنى: [[uv]] (كاش أداة Python)، و [[npm-cache]] (كاش npm)، و [[Temp]] (فيه [[Rar$EX…]]: بقايا WinRAR لما بتفتح ملف من جوه أرشيف). المرحلة دي **بتعرّف** بس؛ قبل المسح لازم تعرف كل واحدة صاحبها مين وبتتعمل تاني ولا لأ (الدرس الجاي).

## ٤. فخ ١: الـ junction بيتعدّ مرتين

نفس السكربت من غير سطر [[AttributesToSkip]]:

~~~text pwsh -NoProfile -File sizes-nojunc.ps1 labC\Users
Name             MB
----             --
ali          128.00
(files here)   0.00
~~~

[[128]] بدل [[88]]: الـ ٤٠ ميجا بتوع [[uv]] اتحسبوا مرتين، مرة من مكانهم ومرة من [[uv-link]]. على جهاز حقيقي فيه junctions كتير (ويندوز نفسه بيعمل junctions زي [[Application Data]] جوه البروفايل)، الأرقام بتبقى أكبر من حجم الدرايف نفسه. و [[Get-ChildItem -Recurse]] مبيدخلش الـ junctions لوحده (طلّع [[88.0 MB]] في 7.7 و 5.1)، بس أبطأ.

## ٥. فخ ٢: [[op_Addition]]

نفس السكربت من غير [[@(…)]] حوالين الـ [[foreach]]، على فولدر فيه فولدر فرعي **واحد** بس:

~~~text pwsh -NoProfile -File sizes-noarr.ps1 labC\Users
InvalidOperation: …\sizes-noarr.ps1:12
Line |
  12 |  $rows += [pscustomobject]@{ Name = '(files here)'; MB = [math]::Round …
     | Method invocation failed because [System.Management.Automation.PSObject] does not contain a method named
     | 'op_Addition'.
~~~

[[$x = foreach {…}]] بيرجّع array لو الناتج أكتر من عنصر، و**العنصر نفسه** لو واحد. و [[+=]] على object مش array = PowerShell بيدوّر على عملية جمع للـ object ده ([[op_Addition]]) ومش بيلاقيها. على الجذر (٤ فولدرات) شغال، وعلى [[Users]] (فولدر واحد) بيقع. [[@(…)]] بيخلّي الناتج array دايمًا.

## ٦. في Windows PowerShell 5.1؟

~~~text powershell -NoProfile -File sizes.ps1 labC
Unable to find type [System.IO.EnumerationOptions].
At …\sizes.ps1:2 char:8
+ $opt = [System.IO.EnumerationOptions]::new()
~~~

[[EnumerationOptions]] موجود في .NET الحديث (اللي تحت [[pwsh]] 7) ومش موجود في .NET Framework (اللي تحت 5.1). في 5.1 استخدم [[Get-ChildItem -Recurse -File -Force -ErrorAction SilentlyContinue | Measure-Object Length -Sum]] (أبطأ)، أو شغّل السكربت بـ [[pwsh]].

## ٧. أسرع بكام؟

~~~text pwsh -NoProfile -File speed.ps1 (على فولدر فيه 1992 ملف، مرتين)
files: 1992  gci: 419 ms  enumerate: 76 ms  same total: True
files: 1992  gci: 312 ms  enumerate: 51 ms  same total: True
~~~

نفس المجموع بالظبط، وأسرع حوالي ٦ مرات. على درايف فيه مليون ملف الفرق بين دقيقة وست دقايق.

## ٨. اللي اترفض

| البديل | ليه لأ |
|---|---|
| تمسح [[%TEMP%]] أو [[AppData]] بالجملة | فيه ملفات برامج شغالة دلوقتي، وإعدادات وبيانات مش كاش. |
| «Storage Sense» أو منظّف من غير ما تعرف السبب | بيمسح اللي هو عارفه بس، والمشكلة ممكن تكون في حاجة مش في قايمته (كاش أداة برمجة، موديل AI، بقايا فك). وهترجع تتملا ومش عارف ليه. |
| [[Get-ChildItem -Recurse]] على الدرايف كله في أمر واحد | بطيء جدًا، وبيطبع أخطاء الفولدرات الممنوعة، ومبيقولكش «فين». فولدر فولدر أسرع وأوضح. |`,
          deep: {
            why: R`الدرايف المليان نادرًا ما يكون حاجة واحدة. لو مسحت أول حاجة كبيرة شفتها، ممكن تمسح حاجة مهمة وتسيب السبب الحقيقي. والقياس فولدر بفولدر بيخليك تشوف الحجم وتسأل «ده بتاع مين؟» قبل أي قرار. والأرقام لازم تكون صح: عدّ مزدوج من junction ممكن يوديك لفولدر صغير.`,
            how: R`(١) [[Get-PSDrive]] للحجم الكلي والفاضي. (٢) [[sizes.ps1]] على الجذر بـ [[-Force]]. (٣) خد الأكبر وكرر لحد ما توصل لاسم مفهوم. (٤) لكل مرشّح: صاحبه مين، وتاريخه ([[Get-Item … | Select Name, LastWriteTime]])، والبرنامج شغال ولا لأ ([[Get-Process]]). (٥) سجّل الأرقام عشان تقيس الفرق بعد التنضيف ([[$before = (Get-PSDrive C).Free]]). الترتيب ده مهم لأنه بيمنعك تمسح على التخمين: كل خطوة بتضيّق المكان اللي بتدوّر فيه، ومفيش حاجة بتتمسح قبل ما تعرف هي إيه وبتتعمل تاني لوحدها ولا لأ، وبعدين تقيس الفرق بالأرقام مش بالإحساس.`,
            when: R`«الدرايف قرّب يخلص»، وجهاز شغال عليه أدوات برمجة كتير (كل واحدة ليها كاش)، وقبل ما تنقل حاجات لدرايف تاني، وسيرفر ويندوز اللوجات بتاعته بتكبر.`,
            mistakes: R`- تنسى [[-Force]] فـ [[AppData]] و [[pagefile.sys]] ميظهروش.
- تعدّ الـ junctions فالأرقام تطلع أكبر من الحقيقة.
- [[$x = foreach]] من غير [[@()]] وتجرّب على فولدر فيه فولدرات كتير بس، فالغلطة متظهرش غير عند حد تاني.
- تمسح وانت لسه في مرحلة القياس.`,
          },
          sol: R`اتجرّب في [[pwsh -NoProfile]] 7.7 و [[powershell -NoProfile]] 5.1 على ويندوز، على فولدر معمل [[labC]] جوه scratchpad بملفات مخترعة بـ [[SetLength]] (بالميجا مش بالجيجا) و junction. أرقام الجهاز الحقيقي ([[pagefile.sys]] ٢٥.٨ جيجا) من الحالة الأصلية. قياس السرعة على [[C:\Program Files\nodejs]] (قراية بس).`,
          ref: [
            { t: "System.IO.EnumerationOptions", url: "https://learn.microsoft.com/en-us/dotnet/api/system.io.enumerationoptions" },
            { t: "DirectoryInfo.EnumerateFiles", url: "https://learn.microsoft.com/en-us/dotnet/api/system.io.directoryinfo.enumeratefiles" },
            { t: "about_Arrays (@() array subexpression)", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_arrays" },
            { t: "New-Item (-ItemType Junction)", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/new-item" },
          ],
          practice: [
            { lvl: 'سريع', t: R`توقّع قبل ما تشغّل: [[$x = foreach ($i in 1) { $i }; $x.GetType().Name; $y = @(foreach ($i in 1) { $i }); $y.GetType().Name; $x += 5; $x]].`, done: R`[[Int32]] ثم [[Object[]]]، و [[$x += 5]] طلّع [[6]] مش قايمة.`, sol: R`~~~powershell
$x = foreach ($i in 1) { $i }; $x.GetType().Name
$y = @(foreach ($i in 1) { $i }); $y.GetType().Name
$x += 5; $x
~~~

~~~text
Int32
Object[]
6
~~~

- عنصر واحد = العنصر نفسه ([[Int32]])، مش array.
- [[@(…)]] = array دايمًا ([[Object[]]]).
- المفاجأة: [[$x += 5]] **مقعش** هنا، لأن [[Int32]] ليه جمع: [[1 + 5 = 6]]. يعني نفس الغلطة مع أرقام بتدي نتيجة غلط في صمت، ومع objects بتقع بـ [[op_Addition]]. الاتنين نفس الحل: [[@()]].` },
            { lvl: 'تطبيق', t: R`عدّل [[sizes.ps1]] يطبع كمان عدد الملفات في كل فولدر، وأقدم وأحدث تاريخ تعديل فيه. شغّله على [[labC\Users\ali\AppData\Local]].`, done: R`كل سطر فيه [[MB]] و [[Files]] و [[Newest]]، و [[uv]] فوق.`, sol: R`~~~powershell sizes2.ps1
param([string]$Path = '.')
$opt = [System.IO.EnumerationOptions]::new()
$opt.RecurseSubdirectories = $true; $opt.IgnoreInaccessible = $true
$opt.AttributesToSkip = [System.IO.FileAttributes]::ReparsePoint
$rows = @(foreach ($d in Get-ChildItem -LiteralPath $Path -Directory -Force -Attributes !ReparsePoint) {
  $sum = 0; $n = 0; $newest = [datetime]::MinValue
  foreach ($f in $d.EnumerateFiles('*', $opt)) {
    $sum += $f.Length; $n++
    if ($f.LastWriteTime -gt $newest) { $newest = $f.LastWriteTime }
  }
  [pscustomobject]@{ Name = $d.Name; MB = [math]::Round($sum / 1MB, 1); Files = $n; Newest = if ($n) { $newest.ToString('yyyy-MM-dd') } else { '-' } }
})
$rows | Sort-Object MB -Descending | Format-Table -AutoSize
~~~

~~~text pwsh -NoProfile -File sizes2.ps1 labC\Users\ali\AppData\Local
Name         MB Files Newest
----         -- ----- ------
uv        40.00     1 2026-12-23
npm-cache 20.00     2 2026-12-23
Temp      12.00     1 2026-12-23
~~~

- عدد الملفات بيفرّق بين «ملف واحد ضخم» (موديل، ISO) و «ملايين ملفات صغيرة» (كاش، [[node_modules]]): الاتنين بيتمسحوا بطرق مختلفة.
- أحدث تاريخ بيقولك الحاجة دي لسه بتتستخدم ولا متسابة من شهور. في المعمل كله النهارده لأن الملفات لسه معمولة.
- [[if ($n) {…} else {'-'}]]: فولدر فاضي ميطبعش [[0001-01-01]].` },
            { lvl: 'تحدي', t: R`اكتب [[drill.ps1 PATH DEPTH]]: بيبدأ من [[PATH]] وبينزل لوحده في أكبر فولدر [[DEPTH]] مرات، ويطبع المسار والحجم في كل خطوة. جرّبه على [[labC]] بعمق ٤.`, done: R`طبع السلسلة [[Users]] ← [[ali]] ← [[AppData]] ← [[Local]] بأحجامها.`, sol: R`~~~powershell drill.ps1
param([string]$Path = '.', [int]$Depth = 3)
$opt = [System.IO.EnumerationOptions]::new()
$opt.RecurseSubdirectories = $true; $opt.IgnoreInaccessible = $true
$opt.AttributesToSkip = [System.IO.FileAttributes]::ReparsePoint
$cur = Get-Item -LiteralPath $Path -Force
for ($i = 1; $i -le $Depth; $i++) {
  $best = @(foreach ($d in $cur.GetDirectories('*', [System.IO.EnumerationOptions]@{ AttributesToSkip = 'ReparsePoint' })) {
    $s = 0; foreach ($f in $d.EnumerateFiles('*', $opt)) { $s += $f.Length }
    [pscustomobject]@{ Dir = $d; MB = [math]::Round($s / 1MB, 1) }
  }) | Sort-Object MB -Descending | Select-Object -First 1
  if (-not $best) { break }
  "{0}{1}  {2} MB" -f ('  ' * ($i - 1)), $best.Dir.Name, $best.MB
  $cur = $best.Dir
}
~~~

~~~text pwsh -NoProfile -File drill.ps1 labC 4
Users  88 MB
  ali  88 MB
    AppData  72 MB
      Local  72 MB
~~~

- [[GetDirectories(…, @{ AttributesToSkip = 'ReparsePoint' })]]: الفولدرات الفرعية من غير الـ junctions، فـ [[uv-link]] متتختارش.
- [[[System.IO.EnumerationOptions]@{…}]]: PowerShell بيعمل الـ object من hashtable بالخصايص.
- [[if (-not $best) { break }]]: لو وصلت لفولدر مفيهوش فولدرات، اقف.
- [[Downloads]] (١٦) أصغر من [[AppData]] (٧٢)، فالسكربت نزل في [[AppData]]. خطوة واحدة كمان كانت هتجيب [[uv]].` },
          ],
        },
        {
          cmd: "تنضيف الهارد بأمان: كل كاش بأمر أداته، والفولدرات اللي بتتبني تاني بعلامة جنبها",
          pre: [{"to":"ps/الهارد اتملا: مين واخد المساحة؟ (حجم كل فولدر بسرعة)","why":"الجولة اللي قبل دي: مين واخد المساحة"}, "ps/Remove-Item", "ps/Test-Path"],
          title: "عرفت مين واخد المساحة، دلوقتي تمسح من غير ما تكسر حاجة: uv cache clean و pip cache purge و npm cache clean (وفخ _npx اللي مبيتمسحش)، وسكربت بيمسح target و .next و node_modules بس لما ملف العلامة جنبهم، وبيتأكد بـ Test-Path إن المسح حصل فعلًا، ومبيلمسش مشروع شغال",
          learn: R`تمسح الكاشات بأمر الأداة اللي عاملاها ([[uv cache prune]]/[[uv cache clean]] و [[pip cache purge]] و [[npm cache clean --force]] و [[npm cache npx rm]] و [[cargo clean]]) بدل ما تمسح فولدرات بإيدك. وتكتب سكربت بيلاقي الفولدرات اللي بتتبني تاني ([[target]] و [[.next]] و [[node_modules]] و [[build]]) ومبيمسحش منها إلا اللي جنبها ملف العلامة ([[Cargo.toml]]، [[package.json]] + lockfile، [[pubspec.yaml]])، ويعمل dry run الأول، ويتأكد بعد كل [[Remove-Item]] بـ [[Test-Path]]، ويسيب أي مشروع فيه عملية شغالة دلوقتي ([[Win32_Process]] و [[CommandLine]]).`,
          out: R`[[uv cache clean]] بيطبع [[Removed 19 files (69.5KiB)]]، و [[pip cache purge]] بيطبع [[Files removed: 8 (64 kB)]]. [[npm cache clean]] من غير [[--force]] بيرفض بـ [[npm error As of npm@5, the npm cache self-heals…]] و exit 1. وبعد [[--force]] فولدر [[_npx]] فضل زي ما هو ([[1,105 KB]]). السكربت: [[safe to delete: 4 folders, 67 MB]]، ومع ملف مفتوح: [[STILL THERE: shop-site\.next]] و [[deleted: 3  failed: 1]].`,
          desc: R`الدرس اللي فات عرّفك مين واخد المساحة. دلوقتي قبل ما تمسح أي حاجة، اسأل سؤال واحد: **مين صاحبها؟**
1. **كاش أداة** (uv، pip، npm، Gradle): امسحه **بأمر الأداة نفسها**. هي عارفة إيه اللي بتستخدمه دلوقتي وإيه اللي ينفع يتمسح.
2. **فولدر بيتبني تاني** من ملف في المشروع ([[target]] من [[Cargo.toml]]، و [[node_modules]] من [[package.json]] + lockfile): امسحه بس لو **ملف العلامة** ده موجود جنبه، ولو مفيش عملية شغالة في المشروع.
3. **ملفاتك أنت** (فيديوهات، تنزيلات، مشاريع): دي محتاجة **قرار** (تنقلها، تأرشفها)، مش تنضيف.
4. **فخ ١:** [[npm cache clean --force]] مبيمسحش [[_npx]]. ليه أمر تاني: [[npm cache npx rm]].
5. **فخ ٢:** [[Remove-Item … -ErrorAction SilentlyContinue]] بيسكت عن الملف المقفول، والفولدر بيفضل. اتأكد بـ [[Test-Path]].
6. **قيس:** [[(Get-PSDrive C).Free]] قبل وبعد، عشان تعرف كسبت كام بالرقم.`,
          example: R`uv cache prune; uv cache clean
py -m pip cache purge
npm cache clean --force
npm cache npx ls
npm cache npx rm e3e1d528ee105f80
pwsh -NoProfile -File rebuildable.ps1 projects
pwsh -NoProfile -File rebuildable.ps1 projects -Delete`,
          lines: [
            R`[[prune]] بيمسح من كاش uv الـ entries المش مستخدمة بس؛ [[clean]] بيمسح الكاش كله. ابدأ بـ [[prune]].`,
            R`كاش pip كله (صفحات الـ index والـ wheels اللي اتبنت). [[py -m pip]] بيضمن إنه pip بتاع نفس الـ Python.`,
            R`كاش npm ([[_cacache]]). من غير [[--force]] بيرفض؛ ومش بيلمس [[_npx]].`,
            R`يعرض الحزم اللي [[npx]] نزّلها وشغّلها قبل كده، كل واحدة بمفتاح (key).`,
            R`يمسح حزمة npx واحدة بمفتاحها.`,
            R`السكربت في وضع dry run: بيعرض الفولدرات اللي بتتبني تاني وحجمها وهل ملف العلامة موجود، من غير ما يمسح حاجة.`,
            R`نفس السكربت بـ [[-Delete]]: بيمسح اللي [[Safe]] بس، وبيتأكد من كل واحد بـ [[Test-Path]].`,
          ],
          try: R`في فولدر تجربة، اعمل مشروع Rust صغير ([[cargo new hello-cli --vcs none]]) وابنيه ([[cargo build]])، وبعدين [[cargo clean]]. اتفرّج على السطر اللي بيطبعه ([[Removed … files]]) وعلى إن [[target]] اختفى و [[Cargo.toml]] و [[src]] لسه موجودين.`,
          teach: R`## ١. السؤال الأول: مين صاحب الفولدر؟

الحجم لوحده مش بيقولك تمسح ولا لأ. فولدرين حجمهم ١٠ جيجا ممكن يكون واحد فيهم كاش بيتنزل تاني في دقيقة، والتاني فيديوهات مالهاش نسخة تانية. عشان كده كل حاجة لقيتها في الدرس اللي فات بتتحط في خانة من التلاتة دول:

| النوع | أمثلة | إزاي يتمسح |
|---|---|---|
| كاش أداة | [[uv]]، [[pip]]، [[npm-cache]]، [[.gradle\caches]] | بأمر الأداة نفسها |
| بيتبني تاني من المشروع | [[target]]، [[.next]]، [[node_modules]]، [[build]] | بس لو ملف العلامة جنبه، ومفيش حاجة شغالة |
| ملفاتك | [[Downloads]]، فيديوهات، مشاريع قديمة | قرار: نقل أو أرشيف، مش تنضيف |

ليه أمر الأداة مش المسح باليد؟ لأن الأداة عارفة شكل الكاش بتاعها: [[uv cache prune]] بيسيب اللي لسه مستخدم، و [[npm cache verify]] بيصلّح الفهرس. المسح باليد ممكن يسيب الكاش نصّه ممسوح ونصّه لأ، أو يمسح ملف برنامج شغال دلوقتي بيستخدمه.

## ٢. المعمل: كاشات في فولدر لوحدها

مش هنمسح كاش جهازك الحقيقي. كل أداة من التلاتة بتقبل متغيّر بيغيّر مكان الكاش، فبنوجّه التلاتة لفولدر معمل:

~~~powershell
$L = 'C:\lab'                                  # فولدر تجربة بتاعك
$env:UV_CACHE_DIR     = "$L\caches\uv"
$env:PIP_CACHE_DIR    = "$L\caches\pip"
$env:npm_config_cache = "$L\caches\npm"
uv cache dir; py -m pip cache dir; npm config get cache
~~~

~~~text
C:\lab\caches\uv
c:\lab\caches\pip
C:\lab\caches\npm
~~~

- الأوامر التلاتة بتأكد إن الكاش بقى في المعمل قبل ما تمسح أي حاجة. **دايمًا** اسأل الأداة «الكاش فين؟» الأول.
- المتغيّرات دي بتعيش في الشباك ده بس؛ تقفله والأدوات ترجع لكاشها العادي.

املا الكاش بحاجة صغيرة:

~~~powershell
uv run --no-project --with six python -c "import six; print(six.__version__)"
py -m pip download six==1.16.0 -d "$L\dl" -q
npx -y cowsay@1.6.0 hi
~~~

والحجم (بنفس طريقة الدرس اللي فات):

~~~text
npm      3,568 KB
pip         63 KB
uv         674 KB
npm\_cacache     2,431 KB
npm\_logs           32 KB
npm\_npx         1,105 KB
~~~

لاحظ إن [[npm-cache]] جواه تلات حاجات مختلفة: [[_cacache]] (الحزم اللي اتنزلت)، و [[_logs]] (لوجات)، و [[_npx]] (الحزم اللي اتشغلت بـ [[npx]]).

## ٣. كل كاش بأمره

~~~powershell
uv cache prune
uv cache clean
~~~

~~~text
Pruning cache at: caches\uv
Removed 25 files (604.5KiB)
Clearing cache at: caches\uv
Removed 19 files (69.5KiB)
~~~

- [[prune]] بيشيل الـ entries اللي uv شايفها مش مستخدمة (unused cache entries في وثائق uv)، فمشاريعك مش محتاجة تنزّل تاني. هنا شال ٦٠٤ KB من ٦٧٤.
- [[clean]] شال الباقي. السطر [[Removed … files (…)]] هو اللي بيقولك كسبت كام.

~~~powershell
py -m pip cache purge
~~~

~~~text
Files removed: 8 (64 kB)
~~~

و npm:

~~~powershell
npm cache clean
~~~

~~~text
npm error As of npm@5, the npm cache self-heals from corruption issues by treating integrity mismatches as cache misses.
npm error As a result, data extracted from the cache is guaranteed to be valid.
npm error If you want to make sure everything is consistent, use $__btnpm cache verify$__bt instead.
npm error Deleting the cache can only make npm go slower, and is not likely to correct any problems you may be encountering!
...
npm error If you're sure you want to delete the entire cache, rerun this command with --force.
~~~

- npm **رافض** (exit 1)، وبيقولك ليه: الكاش بيصلّح نفسه، ومسحه بيبطّأ بس. لو هدفك «الكاش بايظ»، الأمر الصح [[npm cache verify]]. لو هدفك المساحة، زوّد [[--force]]:

~~~powershell
npm cache clean --force
~~~

~~~text
npm warn using --force Recommended protections disabled.
~~~

وبعدها قيس تاني:

~~~text
npm\_logs           37 KB
npm\_npx         1,105 KB
~~~

**الفخ:** [[_cacache]] اتمسح، بس [[_npx]] فضل زي ما هو. على جهاز حقيقي ده ممكن يبقى جيجات (كل أداة اتشغلت بـ [[npx]]، ومنها سيرفرات بتشتغل في الخلفية). ليه أمر لوحده:

~~~powershell
npm cache npx ls
npm cache npx rm e3e1d528ee105f80
~~~

~~~text
e3e1d528ee105f80: cowsay@1.6.0
Removing npx key at C:\lab\caches\npm\_npx\e3e1d528ee105f80
~~~

- [[ls]] بيوريك كل مفتاح والحزمة اللي وراه، فتختار. لو حزمة منهم شغالة دلوقتي (سيرفر)، سيبها.
- المفتاح في [[npm cache npx rm [<key>...]]] اختياري حسب [[npm cache --help]]؛ اللي بيحصل من غيره شوفه في [[npm help cache]] قبل ما تجرّبه. الأمان إنك تمسح بالمفتاح اللي [[ls]] وراهولك.
- الأوامر دي موجودة في npm الجديد (هنا 11.19). لو [[npm cache npx]] قالك إنه مش موجود، حدّث npm أو امسح فولدرات [[_npx]] واحد واحد.

## ٤. الفولدرات اللي بتتبني تاني: قاعدة العلامة

[[target]] بتاع Rust بيتبني من [[Cargo.toml]]. ومشروع Rust بيمسح فولدره بأمره:

~~~bash
cargo new hello-cli --vcs none -q
cd hello-cli && cargo build -q; ls
cargo clean; ls
~~~

~~~text
Cargo.lock
Cargo.toml
src
target
     Removed 26 files, 3.0MiB total
Cargo.lock
Cargo.toml
src
~~~

بس لما يبقى عندك ٣٠ مشروع في ٣ درايفات، مش هتدخل كل واحد. فبتكتب سكربت يلاقيهم. والسؤال: إزاي يعرف إن فولدر اسمه [[build]] بيتبني تاني فعلًا، ومش فولدر فيديوهات حد سمّاه [[build]]؟ **ملف العلامة**:

| الفولدر | لازم جنبه | ليه |
|---|---|---|
| [[target]] | [[Cargo.toml]] | ده اللي بيبني [[target]] |
| [[.next]] | [[package.json]] | مشروع Next |
| [[node_modules]] | [[package.json]] **و** [[package-lock.json]] | من غير lockfile، [[npm install]] ممكن ينزّل نسخ تانية غير اللي كانت شغالة |
| [[build]] | [[pubspec.yaml]] | مشروع Flutter (و [[flutter clean]] بيمسحه) |

معمل بمشاريع مخترعة (ملفات بحجم من غير بيانات):

~~~powershell mkproj.ps1
param([string]$Root = "$PSScriptRoot\projects")
function New-Big($p, $mb) { $null = New-Item -ItemType Directory -Force (Split-Path $p); $f = [IO.File]::Create($p); $f.SetLength($mb * 1MB); $f.Close() }
function New-Txt($p) { $null = New-Item -ItemType Directory -Force (Split-Path $p); Set-Content $p 'x' }
New-Txt "$Root\rust-app\Cargo.toml";        New-Big "$Root\rust-app\target\debug\app.exe" 30
New-Txt "$Root\shop-site\package.json";      New-Txt "$Root\shop-site\package-lock.json"
New-Big "$Root\shop-site\.next\cache\big.pack" 12; New-Big "$Root\shop-site\node_modules\react\index.js" 8
New-Txt "$Root\old-tool\package.json";       New-Big "$Root\old-tool\node_modules\left\index.js" 6
New-Big "$Root\video-notes\build\final-cut.mp4" 20
New-Txt "$Root\mobile-app\pubspec.yaml";     New-Big "$Root\mobile-app\build\app.apk" 15
New-Big "$Root\shop-site\node_modules\react\node_modules\inner\i.js" 2
~~~

- [[old-tool]] فيه [[package.json]] من غير lockfile: لازم يتساب.
- [[video-notes\build]] مالوش علامة خالص: ده فيديو مش build.
- [[node_modules]] جوه [[node_modules]]: لازم يتحسب **مرة واحدة** جوه الأب.

والسكربت:

~~~powershell rebuildable.ps1
param([string]$Root = '.', [switch]$Delete)
# folder name => the marker files that must sit beside it (all of them)
$rules = @{
  'target'       = @('Cargo.toml')
  '.next'        = @('package.json')
  'node_modules' = @('package.json', 'package-lock.json')
  'build'        = @('pubspec.yaml')
}
$opt = [System.IO.EnumerationOptions]::new()
$opt.RecurseSubdirectories = $true; $opt.IgnoreInaccessible = $true
$opt.AttributesToSkip = [System.IO.FileAttributes]::ReparsePoint
$queue = [System.Collections.Generic.Queue[string]]::new()
$base = (Resolve-Path $Root).Path
$queue.Enqueue($base)
$found = @()
while ($queue.Count) {
  $dir = $queue.Dequeue()
  foreach ($sub in [IO.Directory]::GetDirectories($dir)) {
    $name = Split-Path $sub -Leaf
    if ($name -eq '.git') { continue }
    if ($rules.ContainsKey($name)) {
      $ok = @($rules[$name] | Where-Object { -not (Test-Path (Join-Path $dir $_)) }).Count -eq 0
      $mb = 0; foreach ($f in [IO.DirectoryInfo]::new($sub).EnumerateFiles('*', $opt)) { $mb += $f.Length }
      $found += [pscustomobject]@{ Path = $sub.Substring($base.Length).TrimStart('\'); MB = [math]::Round($mb / 1MB); Safe = $ok }
      continue   # never walk inside: node_modules inside node_modules is already counted
    }
    $queue.Enqueue($sub)
  }
}
$found | Sort-Object MB -Descending | Format-Table -AutoSize
$safe = @($found | Where-Object Safe)
"safe to delete: {0} folders, {1} MB" -f $safe.Count, ($safe | Measure-Object MB -Sum).Sum
if (-not $Delete) { 'dry run: nothing deleted (add -Delete)'; return }
$failed = 0
foreach ($r in $safe) {
  $full = Join-Path $base $r.Path
  Remove-Item -LiteralPath $full -Recurse -Force -ErrorAction SilentlyContinue
  if (Test-Path -LiteralPath $full) { $failed++; "STILL THERE: $($r.Path)" }
}
"deleted: {0}  failed: {1}" -f ($safe.Count - $failed), $failed
~~~

سطر سطر للأجزاء الجديدة:

- [[$rules]]: hashtable، المفتاح اسم الفولدر والقيمة قايمة ملفات **كلها** لازم تبقى موجودة.
- [[Queue[string]]]: بحث بالعرض (BFS): بناخد فولدر من أول الطابور، ونحط ولاده في آخره. مش بنستخدم [[Get-ChildItem -Recurse]] لأننا **عايزين نوقف** عند [[node_modules]] ومندخلش جوّاه (فيه آلاف الفولدرات، ومنها [[node_modules]] تانية).
- [[if ($name -eq '.git') { continue }]]: [[.git]] مالوش دعوة، والدخول فيه بطيء.
- [[$ok = @(… Where-Object { -not (Test-Path …) }).Count -eq 0]]: اعدّ ملفات العلامة **الناقصة**؛ لو صفر يبقى كلها موجودة. [[@()]] عشان [[.Count]] يشتغل حتى لو ناقص ملف واحد (فخ الدرس اللي فات).
- [[continue]] بعد ما لقيناه: مش بنحطه في الطابور، فاللي جوّاه ميتعدّش تاني.
- [[$base = (Resolve-Path $Root).Path]]: المسار الكامل، عشان [[Substring]] يقصّ صح لو اديته اسم نسبي زي [[projects]].
- مفيش [[-Delete]]؟ يطبع ويخرج. **الـ dry run هو الافتراضي**: عشان تمسح لازم تطلب ده بنفسك.

~~~powershell
pwsh -NoProfile -File rebuildable.ps1 projects
~~~

~~~text
Path                      MB  Safe
----                      --  ----
rust-app\target        30.00  True
video-notes\build      20.00 False
mobile-app\build       15.00  True
shop-site\.next        12.00  True
shop-site\node_modules 10.00  True
old-tool\node_modules   6.00 False

safe to delete: 4 folders, 67 MB
dry run: nothing deleted (add -Delete)
~~~

- [[shop-site\node_modules]] = ١٠ (٨ + ٢ اللي جوه [[node_modules]] الداخلي)، وسطر واحد بس: الداخلي متعدّش لوحده.
- [[video-notes\build]] (٢٠) أكبر من حاجات كتير اتعلّمت [[True]]، بس [[False]]: مفيش [[pubspec.yaml]]. **الحجم مش سبب للمسح.**
- السكربت ده بيشتغل في [[pwsh]] 7 بس ([[EnumerationOptions]] مش موجود في 5.1، زي الدرس اللي فات).

## ٥. ملف مقفول: Remove-Item سكت والفولدر لسه موجود

برنامج شغال (dev server، محرر، build) فاتح ملف جوه [[.next]]. جرّب تمسح من غير ما تسكت الأخطاء:

~~~powershell
$lock = [IO.File]::Open("$PWD\p2\shop-site\.next\cache\big.pack", 'Open', 'Read', 'None')
Remove-Item -LiteralPath "$PWD\p2\shop-site\.next" -Recurse -Force
"exit ok? $?"
$lock.Close()
~~~

~~~text
Remove-Item: …
     | The process cannot access the file
     | '…\p2\shop-site\.next\cache\big.pack'
     | because it is being used by another process.
Remove-Item: …
     | The directory is not empty. : '…\p2\shop-site\.next\cache'.
Remove-Item: …
     | The directory is not empty. : '…\p2\shop-site\.next'.
exit ok? False
~~~

- [[[IO.File]::Open(…, 'None')]] بيقلّد برنامج فاتح الملف ومانع حد تاني يلمسه ([[FileShare.None]]).
- خطأ واحد في ملف = الفولدرين اللي فوقه «not empty». الباقي اتمسح فعلًا، يعني [[.next]] بقى **نصّه** ممسوح.

في سكربت بيلف على ٣٠ فولدر، الأخطاء الحمرا دي بتملا الشاشة، فالناس بتحط [[-ErrorAction SilentlyContinue]]. ساعتها **مفيش ولا كلمة**، وتفتكر إنه اتمسح. عشان كده السكربت بيسأل بعدها: [[Test-Path]]. نفس المعمل بـ [[-Delete]] والملف مفتوح:

~~~text
STILL THERE: shop-site\.next
deleted: 3  failed: 1
~~~

وبعد ما الملف اتقفل، نفس الأمر تاني:

~~~text
Path                     MB  Safe
----                     --  ----
video-notes\build     20.00 False
shop-site\.next       12.00  True
old-tool\node_modules  6.00 False

safe to delete: 1 folders, 12 MB
deleted: 1  failed: 0
~~~

- [[failed]] رقم حقيقي مش إحساس. والمرة التانية لقى اللي فاضل بس، فتشغيله أكتر من مرة آمن.

## ٦. قبل ما تمسح: فيه حاجة شغالة في المشروع ده؟

ملف مقفول بيكشف نفسه. الأخطر: [[cargo build]] أو dev server شغال **دلوقتي** ومش فاتح ملف في اللحظة دي. تمسح [[target]] في نص الـ build فيبوظ، ويعيد بناء كل حاجة من الأول. [[Get-Process]] بيقولك الاسم بس ([[node]])، مش شغال فين. [[Win32_Process]] فيه سطر الأمر كامل:

~~~powershell
# عملية بتقلّد dev server شغال في shop-site (١٥ ثانية)
$p = Start-Process node -ArgumentList '-e', '"setTimeout(()=>{},15000)"', "$PWD\p2\shop-site\dev-server.js" -PassThru -WindowStyle Hidden
Start-Sleep 1
Get-CimInstance Win32_Process -Filter "Name='node.exe'" |
  Where-Object CommandLine -like '*shop-site*' |
  ForEach-Object { "{0}  {1}" -f $_.ProcessId, $_.CommandLine }
Stop-Process -Id $p.Id
~~~

~~~text
29888  "C:\Program Files\nodejs\node.exe" -e "setTimeout(()=>{},15000)" C:\lab\p2\shop-site\dev-server.js
~~~

- الرقم الأول هو الـ PID (عندك هيبقى رقم تاني)، وبعده سطر الأمر زي ما العملية اتشغلت بالظبط.

- [[-Filter "Name='node.exe'"]] بيتنفذ في WMI نفسه، أسرع من إنك تجيب كل العمليات وتفلتر.
- [[CommandLine]] فيه المسار اللي العملية اشتغلت عليه، فتعرف إنها تبع [[shop-site]]. (في التمرين التحدي السكربت بيعمل ده لوحده.)
- مش كل برنامج بيكتب مسار المشروع في سطر أمره؛ لو الفحص طلع فاضي ومش متأكد، اقفل المحرر والـ dev servers الأول.

## ٧. قيس اللي كسبته، وسيب اللي محتاج Admin

~~~powershell
$before = (Get-PSDrive C).Free
# … التنضيف …
"{0:N1} GB freed" -f (((Get-PSDrive C).Free - $before) / 1GB)
~~~

حاجات بتلاقيها في الدرس اللي فات بس **متتمسحش من شباك عادي**: WinSxS (بيتنضف بـ [[Dism /Online /Cleanup-Image /StartComponentCleanup]] من شباك Admin)، والـ [[pagefile.sys]] (حجمه بيتغيّر من إعدادات الـ virtual memory وبيصغر بعد restart). دول من وثائق مايكروسوفت، ومتجربوش هنا لأنهم بيغيّروا الجهاز.

## ٨. البدايل المرفوضة

- **تمسح [[%TEMP%]] كله أو [[AppData]] بالجملة:** فيهم ملفات برامج شغالة دلوقتي وبيانات برامج (إعدادات، جلسات). اللي مقفول هيفشل، والباقي ممكن يبوّظ برنامج مفتوح.
- **«منظّف» أو Storage Sense من غير ما تعرف السبب:** ممكن يكسب شوية، بس مش هتعرف إيه اللي ملا الهارد، فهيتملي تاني.
- **تمسح [[node_modules]] من غير lockfile:** [[npm install]] بعدها ممكن يجيب نسخ أحدث والمشروع يقع.
- **تمسح [[_npx]] كله والأدوات بتاعته شغالة:** خد المفاتيح بـ [[npm cache npx ls]] وامسح اللي مش شغال.

## ٩. إزاي تتأكد، وإزاي متتكررش

- **التأكيد:** [[failed: 0]] من السكربت، والرقم من [[Get-PSDrive]] اتحرك، والمشاريع لسه بتتبني ([[cargo build]]، [[npm ci]]).
- **الوقاية:** [[uv cache prune]] و [[npm cache npx ls]] كل فترة، و [[cargo clean]] للمشاريع اللي مبتشتغلش عليها، وشغّل السكربت بالـ dry run كل شهر عشان تشوف الرقم قبل ما يبقى أزمة.`,
          deep: {
            why: R`المساحة اللي بتروح على جهاز مبرمج أغلبها حاجات **بتتعمل تاني لوحدها**: كاشات أدوات وفولدرات build. دي اللي تتمسح من غير خسارة. بس لو مسحت بالجملة، ممكن تاخد معاها ملف مالوش نسخة، أو تمسح [[node_modules]] لمشروع ملوش lockfile، أو [[target]] وسط build شغال. الأسئلة التلاتة (مين صاحبه؟ فيه علامة؟ فيه حاجة شغالة؟) هي اللي بتفرّق بين «كسبت ٢٥ جيجا» و«بوظت مشروع».`,
            how: R`(١) لكل كاش: اسأل الأداة عن مكانه ([[uv cache dir]]، [[pip cache dir]]، [[npm config get cache]])، وبعدين أمرها ([[uv cache prune]] ثم [[clean]]، [[pip cache purge]]، [[npm cache clean --force]]، و [[npm cache npx ls]]/[[rm]] لـ [[_npx]]). (٢) للفولدرات اللي بتتبني تاني: السكربت بيمشي BFS ويقف عند الفولدر اللي اسمه في القواعد، ويتأكد إن كل ملفات العلامة جنبه، ويعرض dry run. (٣) قبل [[-Delete]]: اتأكد مفيش عملية شغالة ([[Win32_Process]] و [[CommandLine]]). (٤) بعد كل [[Remove-Item]]: [[Test-Path]]، واعدّ اللي فشل. (٥) قيس بـ [[Get-PSDrive]]. الترتيب ده بيخلي كل حاجة بتتمسح ليها سبب مكتوب.`,
            when: R`لما الدرس اللي فات يطلعلك كاشات أدوات أو فولدرات مشاريع كبيرة. ولما تخلص مشروع ومش هترجعله قريب ([[cargo clean]]، [[node_modules]]). ولما [[npx]] يبقى بطيء أو بايظ (جرّب [[npm cache verify]] الأول، مش المسح). ومش لما الكبير يطلع ملفاتك أنت: دي محتاجة نقل أو أرشيف.`,
            mistakes: R`- [[npm cache clean --force]] وتفتكر إن npm كله اتمسح: [[_npx]] فضل.
- [[-ErrorAction SilentlyContinue]] من غير [[Test-Path]] بعده: الفولدر المقفول بيفضل، ومفيش رسالة.
- قاعدة بالاسم بس ([[build]] = امسح): فولدر فيديوهات اسمه [[build]] يروح.
- [[node_modules]] من غير lockfile: الـ install الجديد مش نفس النسخ.
- تنسى إن متغيّرات الكاش اللي بتحطها في المعمل بتعيش في الشباك ده بس، فتفتكر إنك مسحت كاش الجهاز.
- [[-like "*$project*"]] على مسار فيه أقواس مربعة: الأقواس بتتفهم wildcard. استخدم [[.Contains()]] لو مساراتك فيها أقواس.`,
          },
          sol: R`اتجرّب في [[pwsh -NoProfile]] 7.7 على ويندوز: كاشات uv 0.10.7 و pip 25.3 و npm 11.19.1 متوجهة بـ [[UV_CACHE_DIR]] و [[PIP_CACHE_DIR]] و [[npm_config_cache]] لفولدر معمل جوه scratchpad (المسار اتختصر في الدرس لـ [[C:\lab]])، و [[cargo clean]] على مشروع [[cargo new]] جديد (cargo 1.100.1)، ومشاريع مخترعة بملفات [[SetLength]]، وملف مقفول بـ [[FileShare.None]]، وعملية node شغالة باسم مشروع مخترع. من الوثائق بس: سلوك [[npm cache npx rm]] من غير مفتاح (متجربش)، و [[flutter clean]]، و DISM و pagefile (محتاجين Admin ومتجربوش).`,
          ref: [
            { t: "uv: Caching (uv cache clean / prune)", url: "https://docs.astral.sh/uv/concepts/cache/" },
            { t: "pip cache", url: "https://pip.pypa.io/en/stable/cli/pip_cache/" },
            { t: "npm cache (clean, verify, npx ls/rm)", url: "https://docs.npmjs.com/cli/v11/commands/npm-cache" },
            { t: "cargo clean", url: "https://doc.rust-lang.org/cargo/commands/cargo-clean.html" },
            { t: "Win32_Process class (CommandLine)", url: "https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-process" },
            { t: "Clean up the WinSxS folder (DISM)", url: "https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/clean-up-the-winsxs-folder" },
          ],
          practice: [
            { lvl: 'سريع', t: R`عملت [[npm cache clean --force]] ولسه [[npm-cache]] واخد مساحة. إيه اللي فاضل، وإزاي تشوفه وتمسح حزمة واحدة منه بس؟`, done: R`عرفت إن [[_npx]] اللي فاضل، وشفت المفاتيح بـ [[npm cache npx ls]]، ومسحت واحد بـ [[npm cache npx rm <key>]].`, sol: R`~~~powershell
npm cache npx ls
npm cache npx rm e3e1d528ee105f80
~~~

~~~text
e3e1d528ee105f80: cowsay@1.6.0
Removing npx key at C:\lab\caches\npm\_npx\e3e1d528ee105f80
~~~

- [[npm cache clean --force]] بيمسح [[_cacache]] بس (الحزم اللي اتنزلت بـ [[npm install]]). الحزم اللي اتشغلت بـ [[npx]] متسطبة في [[_npx\<key>]]، كل واحدة في فولدر بـ [[node_modules]] كامل.
- [[ls]] بيربط كل مفتاح بالحزمة، فتمسح اللي متعرفهوش أو مبقيتش تستخدمه، وتسيب اللي شغال (زي سيرفر بيشتغل بـ [[npx]] في الخلفية).
- بعد [[rm]]، عدد الفولدرات في [[_npx]] بقى [[0]] في المعمل.` },
            { lvl: 'تطبيق', t: R`زوّد على [[rebuildable.ps1]] قاعدة لـ [[.venv]]: يتمسح بس لو جنبه [[pyproject.toml]] **و** [[uv.lock]]. جرّبه على مشروعين: [[api]] (فيه الاتنين) و [[course-notes]] (مفيهوش حاجة).`, done: R`[[api\.venv]] طلع [[True]] و [[course-notes\.venv]] طلع [[False]]، و [[safe to delete: 1 folders, 9 MB]].`, sol: R`سطر واحد زيادة في [[$rules]]:

~~~powershell
$rules = @{
  'target'       = @('Cargo.toml')
  '.next'        = @('package.json')
  'node_modules' = @('package.json', 'package-lock.json')
  'build'        = @('pubspec.yaml')
  '.venv'        = @('pyproject.toml', 'uv.lock')
}
~~~

والمعمل:

~~~powershell d2.ps1
$R = "$PSScriptRoot\p3"
function New-Big($p, $mb) { $null = New-Item -ItemType Directory -Force (Split-Path $p); $f = [IO.File]::Create($p); $f.SetLength($mb * 1MB); $f.Close() }
New-Item -ItemType Directory -Force "$R\api" | Out-Null; Set-Content "$R\api\pyproject.toml" 'x'; Set-Content "$R\api\uv.lock" 'x'
New-Big "$R\api\.venv\Lib\site-packages\big.pyd" 9
New-Big "$R\course-notes\.venv\Lib\site-packages\old.pyd" 4
~~~

~~~text pwsh -NoProfile -File rebuildable2.ps1 p3
Path                 MB  Safe
----                 --  ----
api\.venv          9.00  True
course-notes\.venv 4.00 False

safe to delete: 1 folders, 9 MB
dry run: nothing deleted (add -Delete)
~~~

- ليه [[uv.lock]] كمان؟ نفس سبب [[node_modules]]: من غير lockfile، [[uv sync]] ممكن ينزّل نسخ تانية. ومع الـ lock البيئة بترجع زي ما كانت.
- [[course-notes]] ممكن تكون بيئة حد عملها بإيده ومالهاش ملف يبنيها تاني، فبتتساب.
- السكربت نفسه متغيّرش: القواعد بيانات، فالإضافة سطر واحد.` },
            { lvl: 'تحدي', t: R`خلّي [[rebuildable.ps1]] قبل المسح يسيب أي فولدر مشروعه فيه عملية شغالة دلوقتي (المسار بتاع المشروع ظاهر في [[CommandLine]] بتاع العملية). جرّبه وفيه عملية node شغالة على [[rust-app]].`, done: R`طبع [[BUSY (process running): rust-app\target]]، ومسح التلاتة التانيين بس: [[deleted: 3  failed: 0]].`, sol: R`قبل سطر [[$safe = …]]:

~~~powershell
# command lines of everything running now (one query, reused)
$running = @(Get-CimInstance Win32_Process | Where-Object CommandLine | Select-Object -ExpandProperty CommandLine)
foreach ($r in $found | Where-Object Safe) {
  $project = Split-Path (Join-Path $base $r.Path)
  if ($running | Where-Object { $_ -like "*$project*" }) { $r.Safe = $false; "BUSY (process running): $($r.Path)" }
}
~~~

التجربة (عملية node بتقلّد watcher شغال في [[rust-app]]):

~~~powershell d3.ps1
& "$PSScriptRoot\mkproj.ps1" "$PSScriptRoot\p4"
$p = Start-Process node -ArgumentList '-e', '"setTimeout(()=>{},20000)"', "$PSScriptRoot\p4\rust-app\watch.js" -PassThru -WindowStyle Hidden
Start-Sleep 1
& "$PSScriptRoot\rebuildable3.ps1" "$PSScriptRoot\p4" -Delete
Stop-Process -Id $p.Id
~~~

~~~text
Path                      MB  Safe
----                      --  ----
rust-app\target        30.00  True
video-notes\build      20.00 False
mobile-app\build       15.00  True
shop-site\.next        12.00  True
shop-site\node_modules 10.00  True
old-tool\node_modules   6.00 False

BUSY (process running): rust-app\target
safe to delete: 3 folders, 37 MB
deleted: 3  failed: 0
~~~

- [[Get-CimInstance Win32_Process]] مرة واحدة بس، مش لكل فولدر: الاستعلام بطيء نسبيًا.
- [[Where-Object CommandLine]] بيشيل العمليات اللي [[CommandLine]] بتاعها فاضي (عمليات النظام اللي مش مسموحلك تشوف سطرها من شباك عادي).
- [[Split-Path]] على مسار [[target]] = فولدر المشروع؛ أي عملية سطرها فيه المسار ده تخلّي [[Safe = $false]].
- الجدول اتطبع قبل الفحص فلسه بيقول [[True]] لـ [[rust-app]]، بس [[$safe]] بيتحسب بعده، فـ [[rust-app\target]] متمسحش ([[37]] بدل [[67]]).
- [[Stop-Process -Id $p.Id]]: بنقفل العملية اللي إحنا شغلناها بس، بالرقم.` },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`$d = Join-Path $PWD 'rb-lab'; New-Item -ItemType Directory $d -Force | Out-Null
function New-Big($p, $mb) { $null = New-Item -ItemType Directory -Force (Split-Path $p); $f = [IO.File]::Create($p); $f.SetLength($mb * 1MB); $f.Close() }
function New-Txt($p) { $null = New-Item -ItemType Directory -Force (Split-Path $p); Set-Content $p 'x' }
New-Txt "$d\rust-app\Cargo.toml"; New-Big "$d\rust-app\target\debug\app.exe" 30
New-Txt "$d\shop-site\package.json"; New-Txt "$d\shop-site\package-lock.json"
New-Big "$d\shop-site\.next\cache\big.pack" 12; New-Big "$d\shop-site\node_modules\react\index.js" 8
New-Txt "$d\old-tool\package.json"; New-Big "$d\old-tool\node_modules\left\index.js" 6
New-Big "$d\video-notes\build\final-cut.mp4" 20
New-Txt "$d\mobile-app\pubspec.yaml"; New-Big "$d\mobile-app\build\app.apk" 15
New-Big "$d\shop-site\node_modules\react\node_modules\inner\i.js" 2
$rules = @{ 'target' = @('Cargo.toml'); '.next' = @('package.json'); 'node_modules' = @('package.json', 'package-lock.json'); 'build' = @('pubspec.yaml') }
$opt = [System.IO.EnumerationOptions]::new(); $opt.RecurseSubdirectories = $true; $opt.IgnoreInaccessible = $true
$queue = [System.Collections.Generic.Queue[string]]::new(); $queue.Enqueue($d); $found = @()
while ($queue.Count) { $dir = $queue.Dequeue()
  foreach ($sub in [IO.Directory]::GetDirectories($dir)) { $name = Split-Path $sub -Leaf
    if ($rules.ContainsKey($name)) {
      $ok = @($rules[$name] | Where-Object { -not (Test-Path (Join-Path $dir $_)) }).Count -eq 0
      $mb = 0; foreach ($f in [IO.DirectoryInfo]::new($sub).EnumerateFiles('*', $opt)) { $mb += $f.Length }
      $found += [pscustomobject]@{ Path = $sub; MB = [math]::Round($mb / 1MB); Safe = $ok }; continue }
    $queue.Enqueue($sub) } }
$safe = @($found | Where-Object Safe)
"safe to delete: {0} folders, {1} MB" -f $safe.Count, ($safe | Measure-Object MB -Sum).Sum
$lock = [IO.File]::Open("$d\shop-site\.next\cache\big.pack", 'Open', 'Read', 'None')
$failed = 0
foreach ($r in $safe) { Remove-Item -LiteralPath $r.Path -Recurse -Force -ErrorAction SilentlyContinue; if (Test-Path -LiteralPath $r.Path) { $failed++ } }
$lock.Close()
"deleted: {0}  failed: {1}" -f ($safe.Count - $failed), $failed
"video kept: $(Test-Path "$d\video-notes\build\final-cut.mp4")"`, expect: [R`safe to delete: 4 folders, 67 MB`, R`deleted: 3  failed: 1`, R`video kept: True`], timeout: 60 },
          ],
        },
        {
          cmd: "قبل ما تمسح أو تنقل: المكرر بالـ hash، والنقل الآمن بين درايفين، وحجم البرامج من الريجستري",
          title: "الجولة التالتة على الهارد المليان: الملفات المكررة (نفس الحجم = مرشّح بس، والتأكيد بـ Get-FileHash)، ونقل ملف لدرايف تاني بـ hash ← copy ← hash ← remove، وحجم كل برنامج متسطب من مفاتيح Uninstall في الريجستري (قراية بس). واللي محتاج Admin: DISM والـ pagefile وعنوان «Select» في الشباك",
          learn: R`تلاقي الملفات المكررة بسرعة (تجمّع بالحجم الأول، وتحسب [[Get-FileHash]] للمرشّحين بس)، وتعرف إن نفس الحجم مش دليل. وتنقل ملف مهم لدرايف تاني بخطوات بتثبت إن النسخة سليمة قبل ما تمسح الأصل. وتقرا حجم كل برنامج متسطب من [[HKLM:\...\Uninstall]] و [[HKCU:\...\Uninstall]] من غير أي أداة. وتعرف الخطوات اللي محتاجة Admin (DISM للـ WinSxS، والـ pagefile) إزاي تتجهّز في سكربت عليه [[#Requires -RunAsAdministrator]] وتتفحص قبل ما تتسلّم، وإن «Select» في عنوان الشباك معناه إن البرنامج واقف مستنيك.`,
          out: R`[[4 files >= 5 MB, 2 same-size groups]]، وبعد الـ hash: [[DUPLICATE 12 MB backup\lesson-01 (copy).mp4 = courses\lesson-01.mp4]] و [[unique 9 MB]] للملفين اللي ليهم نفس الحجم ومختلفين. النقل: [[moved lesson-01.mp4 12 MB sha256 877772FF3AE1...]] والأصل [[False]]، والمرة التانية [[already exists: LabD:\lesson-01.mp4]]. الريجستري: [[230 programs with a size]].`,
          desc: R`الدرسين اللي فاتوا عرّفوك مين واخد المساحة، ومسحوا الكاشات والفولدرات اللي بتتبني تاني. فاضل نوع تالت: **ملفاتك أنت**. دي متتمسحش بالجملة، بس فيها تلات أسئلة ليها إجابة بالأرقام:
1. **فيه نسخ مكررة؟** اجمع بالحجم بالبايت (سريع جدًا)، وبعدين [[Get-FileHash]] للملفات اللي ليها نفس الحجم بس. نفس الحجم لوحده **مرشّح** مش دليل: ملفين فيديو مختلفين ممكن يطلعوا نفس الحجم بالصدفة.
2. **عايز تنقل حاجة لدرايف تاني؟** متعملش [[Move-Item]] على ملف مالوش نسخة تانية. hash للأصل ← نسخ ← hash للنسخة ← امسح الأصل بس لو الاتنين زي بعض.
3. **البرامج المتسطبة واخدة كام؟** مفاتيح [[Uninstall]] في الريجستري فيها [[EstimatedSize]] لكل برنامج، ومعاه [[UninstallString]] (برنامج الإزالة بتاعه).
4. **اللي محتاج Admin** (تنضيف WinSxS بـ DISM، وتصغير الـ pagefile): متشغّلوش من شباك عادي. اكتبه في سكربت عليه [[#Requires -RunAsAdministrator]]، وافحصه إنه بيتقري من غير أخطاء، وسلّمه لصاحب الجهاز.`,
          example: R`$files | Group-Object Length | Where-Object Count -gt 1
$g.Group | Get-FileHash -Algorithm SHA256 | Group-Object Hash
$before = (Get-FileHash -LiteralPath $src.FullName).Hash; Copy-Item -LiteralPath $src.FullName -Destination $dest
if ((Get-FileHash -LiteralPath $dest).Hash -eq $before) { Remove-Item -LiteralPath $src.FullName }
Get-ItemProperty 'HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*' | Select-Object DisplayName, @{n='SizeGB';e={[math]::Round($_.EstimatedSize/1MB,2)}}
[System.Management.Automation.Language.Parser]::ParseFile($path, [ref]$null, [ref]$errors)`,
          lines: [
            R`جمّع الملفات الكبيرة بالحجم بالبايت، وسيب المجموعات اللي فيها ملف واحد: ملف حجمه مالوش شبيه مستحيل يكون مكرر. ده بيقرا معلومات الفولدر بس، من غير ما يفتح أي ملف.`,
            R`للمرشّحين بس: احسب SHA256 لكل ملف (بيقرا الملف كله)، وجمّع بالـ hash. مجموعة فيها أكتر من ملف = نسخ متطابقة فعلًا.`,
            R`النقل الآمن، الخطوة الأولى والتانية: hash للأصل، وبعدين [[Copy-Item]] (مش [[Move-Item]]). [[-LiteralPath]] عشان الأسامي اللي فيها [[[ ]]] أو مسافات تتقري زي ما هي.`,
            R`hash للنسخة. لو زي الأصل بالظبط، امسح الأصل. لو لأ، الأصل لسه موجود ومحصلش أي خسارة.`,
            R`كل برنامج متسطب ليه مفتاح هنا. [[EstimatedSize]] بالـ KB، فالقسمة على [[1MB]] (= ١٠٢٤×١٠٢٤) بتدّي GB. ده قراية بس، مبيغيّرش حاجة.`,
            R`بيقرا سكربت PowerShell ويرجّع أخطاء الكتابة (قوس ناقص مثلًا) من غير ما يشغّله. صفر أخطاء قبل ما تسلّم سكربت Admin.`,
          ],
          try: R`ابني الفولدر المعمل اللي في الشرح ([[mk.ps1]])، وشغّل [[dups.ps1]] عليه، وقول ليه الملفين اللي اسمهم [[ep-07.mkv]] مش مكررين رغم إن ليهم نفس الحجم. وبعدين انقل النسخة الأصلية لدرايف تاني (أو فولدر على نفس الدرايف لو معندكش غيره) بـ [[safe-move.ps1]].`,
          pre: [{ to: "ps/الهارد اتملا: مين واخد المساحة؟ (حجم كل فولدر بسرعة)", why: R`نفس [[EnumerationOptions]] والفولدر المعمل` }, { to: "ps/تنضيف الهارد بأمان: كل كاش بأمر أداته، والفولدرات اللي بتتبني تاني بعلامة جنبها", why: R`الجولة اللي قبل دي: الكاشات والفولدرات اللي بتتبني تاني` }, "ps/Start-Process -Verb RunAs"],
          teach: R`## ١. المعمل: ملفات كبيرة، ونسختين، وملفين بنفس الحجم ومختلفين

~~~powershell mk.ps1
# lab: big files, two real copies, and two DIFFERENT files that happen to have the same size
$root = Join-Path $PWD 'labD'; Remove-Item $root -Recurse -Force -ErrorAction SilentlyContinue
$null = New-Item -ItemType Directory "$root\courses", "$root\series", "$root\backup", "$root\cartoon"
function New-RandomFile($path, [int]$mb, [int]$seed) {
  $rng = [Random]::new($seed); $buf = [byte[]]::new($mb * 1MB); $rng.NextBytes($buf)
  [IO.File]::WriteAllBytes($path, $buf)
}
New-RandomFile "$root\courses\lesson-01.mp4" 12 1
Copy-Item "$root\courses\lesson-01.mp4" "$root\backup\lesson-01 (copy).mp4"
New-RandomFile "$root\series\ep-07.mkv" 9 2
New-RandomFile "$root\cartoon\ep-07.mkv" 9 3          # same size, different content
New-RandomFile "$root\courses\intro.mp4" 3 4
New-RandomFile "$root\series\notes.bin" 1 5
Get-ChildItem $root -Recurse -File | Measure-Object Length -Sum | ForEach-Object { "{0} files, {1} MB" -f $_.Count, ($_.Sum / 1MB) }
~~~

~~~text
6 files, 46 MB
~~~

- [[[Random]::new($seed)]]: مولّد أرقام عشوائية ببذرة ثابتة. نفس البذرة = نفس البايتات في كل مرة، فالمعمل بيطلع نفس النتايج عندك.
- [[ep-07.mkv]] اتنين، كل واحد ٩ ميجا بالظبط، ببذرتين مختلفتين: نفس الحجم ومحتوى مختلف. ده اللي حصل في الحقيقة (حلقتين من مسلسلين مختلفين بنفس الحجم بالبايت).
- [[lesson-01 (copy).mp4]]: نسخة حقيقية بـ [[Copy-Item]]. والقوسين في الاسم هيوضّحوا ليه [[-LiteralPath]] مهم.

## ٢. المكرر: الحجم الأول، والـ hash للمرشّحين بس

~~~powershell dups.ps1
param([string]$Path, [long]$MinBytes = 5MB)
$opt = [System.IO.EnumerationOptions]::new()
$opt.RecurseSubdirectories = $true; $opt.IgnoreInaccessible = $true
$opt.AttributesToSkip = [System.IO.FileAttributes]::ReparsePoint
$files = @([System.IO.Directory]::EnumerateFiles($Path, '*', $opt) |
  ForEach-Object { [System.IO.FileInfo]::new($_) } | Where-Object Length -ge $MinBytes)
$sameSize = @($files | Group-Object Length | Where-Object Count -gt 1)
"{0} files >= {1} MB, {2} same-size groups" -f $files.Count, ($MinBytes / 1MB), $sameSize.Count
foreach ($g in $sameSize) {
  foreach ($h in ($g.Group | Get-FileHash -Algorithm SHA256 | Group-Object Hash)) {
    $names = $h.Group.Path | ForEach-Object { $_.Substring($Path.Length).TrimStart('\') }
    $tag = if ($h.Count -gt 1) { 'DUPLICATE' } else { 'unique   ' }
    "{0} {1,5} MB  {2}" -f $tag, ([int64]$g.Name / 1MB), ($names -join '  =  ')
  }
}
~~~

~~~text pwsh -NoProfile -File dups.ps1 -Path "$PWD\labD"   (pwsh 7.7)
4 files >= 5 MB, 2 same-size groups
unique        9 MB  series\ep-07.mkv
unique        9 MB  cartoon\ep-07.mkv
DUPLICATE    12 MB  backup\lesson-01 (copy).mp4  =  courses\lesson-01.mp4
~~~

اقرا السكربت بالترتيب:

- [[EnumerationOptions]]: نفس إعدادات درس «مين واخد المساحة»: ادخل كل الفولدرات، وسيب المقفول، ومتدخلش الـ junctions (عشان نفس الملف ميتعدّش مرتين ويطلع «مكرر» وهو ملف واحد).
- [[Where-Object Length -ge $MinBytes]]: الملفات الصغيرة مش هتفرق في المساحة، وهي اللي بتبقى بالآلاف. في الحالة الحقيقية الحد كان 100MB، و ٥٤٤٩ ملف اتجمعوا في دقايق.
- [[Group-Object Length]] ثم [[Count -gt 1]]: مجموعتين بس فيهم أكتر من ملف: الـ ١٢ ميجا والـ ٩ ميجا. الـ ٤ ملفات دول بس اللي هيتقروا.
- [[Get-FileHash -Algorithm SHA256]]: بيقرا الملف كله ويطلّع بصمة. ملفين ليهم نفس البصمة = نفس البايتات (احتمال إن ملفين مختلفين يطلعوا نفس SHA256 مش عملي).
- [[Group-Object Hash]] جوه كل مجموعة حجم: مجموعة الـ ٩ ميجا اتقسمت لاتنين (كل ملف لوحده = [[unique]])، والـ ١٢ ميجا فضلت مجموعة واحدة = [[DUPLICATE]].
- [[Substring($Path.Length)]]: يشيل أول المسار عشان الناتج يبقى قصير ومقروء.

**ليه مش [[Get-FileHash]] على كل حاجة من الأول؟** لأنه بيقرا كل بايت. على درايف فيه ٢ تيرا فيديو، ده ساعات. التجميع بالحجم بيقرا معلومات الفولدر بس، وبيسيب للـ hash عدد صغير جدًا.

**في Windows PowerShell 5.1** [[EnumerationOptions]] مش موجود (ده من .NET الجديد):

~~~text powershell -NoProfile -File dups.ps1 -Path ...
Unable to find type [System.IO.EnumerationOptions].
...
0 files >= 5 MB, 0 same-size groups
~~~

لاحظ إن السكربت كمّل وطلّع «0» من غير ما يقع: ده أخطر من الوقوع، لأنك ممكن تصدّق إن مفيش مكرر. بديل 5.1 (أبطأ، وبيشتغل في الاتنين):

~~~powershell
$files = @(Get-ChildItem -LiteralPath $Path -Recurse -File -Force -Attributes !ReparsePoint -ErrorAction SilentlyContinue |
  Where-Object Length -ge $MinBytes)
~~~

~~~text Windows PowerShell 5.1 و pwsh 7.7
4 files >= 5 MB, 2 same-size groups
DUPLICATE    12 MB  backup\lesson-01 (copy).mp4  =  courses\lesson-01.mp4
unique        9 MB  cartoon\ep-07.mkv
unique        9 MB  series\ep-07.mkv
~~~

(الترتيب جوه المجموعة ممكن يختلف بين النسختين، والنتيجة واحدة.)

## ٣. قبل ما تمسح نسخة: قارنها بالأصل بالبصمة

~~~powershell
Get-FileHash -LiteralPath 'courses\lesson-01.mp4', 'backup\lesson-01 (copy).mp4' |
  ForEach-Object { '{0}  {1}' -f $_.Hash.Substring(0,16), (Split-Path $_.Path -Leaf) }
Remove-Item -LiteralPath 'backup\lesson-01 (copy).mp4'
~~~

~~~text
877772FF3AE1DAB8  lesson-01.mp4
877772FF3AE1DAB8  lesson-01 (copy).mp4
~~~

نفس البصمة، فمسح النسخة مش هيضيّع حاجة. وده الدرس الأهم من الحالة الحقيقية: ملف اسمه «copy» في فولدر مؤقت كان **هو** الشغل الوحيد، لأن الأصل اتغيّر بعدها وبقى أصغر بكتير. الاسم (copy، old، temp) مش دليل على إن فيه أصل. **البصمة** هي الدليل: لو الـ hash مختلف، دي مش نسخة، دول ملفين.

## ٤. النقل الآمن لدرايف تاني

~~~powershell safe-move.ps1
param([Parameter(Mandatory)][string]$Source, [Parameter(Mandatory)][string]$DestDir)
$src = Get-Item -LiteralPath $Source -ErrorAction Stop
$dest = Join-Path $DestDir $src.Name
if (Test-Path -LiteralPath $dest) { throw "already exists: $dest (compare it, don't overwrite)" }
$before = (Get-FileHash -LiteralPath $src.FullName -Algorithm SHA256).Hash
Copy-Item -LiteralPath $src.FullName -Destination $dest -ErrorAction Stop
$after = (Get-FileHash -LiteralPath $dest -Algorithm SHA256).Hash
if ($after -ne $before) {
  Remove-Item -LiteralPath $dest
  throw "hash differs after copy: source kept, bad copy removed"
}
Remove-Item -LiteralPath $src.FullName
if (Test-Path -LiteralPath $src.FullName) { throw "copied OK but source is still there (locked?)" }
"moved {0}  {1} MB  sha256 {2}..." -f $src.Name, [math]::Round($src.Length / 1MB, 1), $before.Substring(0, 12)
~~~

في المعمل، [[LabC:]] و [[LabD:]] اتنين PSDrive (اختصار لفولدر، بيعيش في الجلسة دي بس، مبيغيّرش حاجة في الجهاز) على فولدر في C وفولدر في D:

~~~powershell
$null = New-PSDrive -Name LabC -PSProvider FileSystem -Root "$PWD\labD"
$null = New-PSDrive -Name LabD -PSProvider FileSystem -Root 'D:\lab-move'
Set-Location LabC:\
./safe-move.ps1 -Source 'courses\lesson-01.mp4' -DestDir 'LabD:\'
Test-Path 'courses\lesson-01.mp4'
~~~

~~~text
moved lesson-01.mp4  12 MB  sha256 877772FF3AE1...
False
~~~

وتشغيله تاني بملف بنفس الاسم:

~~~text
ERROR: already exists: LabD:\lesson-01.mp4 (compare it, don't overwrite)
~~~

كل سطر بيقفل طريقة خسارة:

| السطر | بيمنع إيه |
|---|---|
| [[Get-Item … -ErrorAction Stop]] | مسار غلط يكمّل بـ [[$null]] وينسخ ولا حاجة |
| [[Test-Path $dest]] | تكتب فوق ملف تاني بنفس الاسم (يمكن نسخة أقدم أو أحدث) |
| [[Copy-Item]] مش [[Move-Item]] | الأصل يفضل لحد ما تثبت إن النسخة سليمة |
| مقارنة الـ hash | نسخة ناقصة (الدرايف اتملا، الكابل فصل، هارد خارجي فيه قطاعات بايظة) تتحسب نقل |
| [[Test-Path]] بعد [[Remove-Item]] | ملف مقفول (برنامج فاتحه) فضل، فتفتكر إنك وفّرت المساحة وانت موفّرتش |

**ليه مش [[Move-Item]] على طول بين درايفين؟** على **نفس** الدرايف، [[Move-Item]] = تغيير اسم في جدول الملفات (البيانات مبتتحركش). بين درايفين = نسخ كامل ثم مسح، بس من غير ما يثبتلك إن النسخة سليمة. قيست ملف ٤٠٠ ميجا:

~~~text Measure-Command { Move-Item … }
same drive : 18 ms
other drive: 169 ms
~~~

١٨ مللي ثانية لـ ٤٠٠ ميجا = مفيش بيانات اتنقلت. ١٦٩ = اتنسخت. يعني «نقل» بين درايفين هو نسخ ومسح، فاعمله بنفسك ومعاه التأكيد. (على هارد خارجي أو شبكة الفرق بيبقى دقايق.)

## ٥. البرامج المتسطبة: حجمها من الريجستري

ويندوز بيحتفظ لكل برنامج متسطب بمفتاح في واحد من تلات أماكن (ده نفس اللي «Installed apps» في الإعدادات بيقراه):

~~~powershell apps.ps1
$keys = 'HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*',
        'HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*',
        'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*'
$apps = @(Get-ItemProperty $keys -ErrorAction SilentlyContinue |
  Where-Object { $_.DisplayName -and $_.EstimatedSize } |
  Select-Object DisplayName, DisplayVersion,
    @{ n = 'SizeGB'; e = { [math]::Round($_.EstimatedSize / 1MB, 2) } },
    InstallLocation, UninstallString)
~~~

- المفتاح الأول: برامج 64-bit لكل المستخدمين. التاني ([[WOW6432Node]]): برامج 32-bit على ويندوز 64. التالت ([[HKCU]]): برامج متسطبة للمستخدم ده بس (كتير من أدوات المطورين بتتسطب كده من غير Admin).
- [[Where-Object { $_.DisplayName -and $_.EstimatedSize }]]: مفاتيح كتير مالهاش اسم (تحديثات، أجزاء داخلية). وفيه برامج مبتكتبش حجمها.
- [[EstimatedSize]] بالـ **KB** (اللي البرنامج قاله عن نفسه وقت التسطيب، مش مقاس دلوقتي).

~~~text pwsh و Windows PowerShell 5.1 (نفس العدد)
. ./apps.ps1; "{0} programs with a size" -f $apps.Count
230 programs with a size

$apps | Where-Object DisplayName -eq 'Git' | Select-Object DisplayName, DisplayVersion, SizeGB
DisplayName DisplayVersion SizeGB
----------- -------------- ------
Git         2.56.1.2         0.37
~~~

والأكبر: [[$apps | Sort-Object SizeGB -Descending | Select-Object -First 10 DisplayName, SizeGB]].

- **الحجم ده تقدير.** برنامج بيحمّل بيانات بعد التسطيب (ألعاب، موديلات AI، كاش متصفح) حجمه الحقيقي أكبر بكتير. لو [[InstallLocation]] موجود، قيس الفولدر نفسه بسكربت درس «مين واخد المساحة».
- **آخر مرة اتستخدم؟** مفيش حقل لده. أقرب حاجة: أحدث [[LastWriteTime]] جوه فولدره (اللوج والإعدادات بتتكتب لما البرنامج يشتغل): [[Get-ChildItem $app.InstallLocation -Recurse -File | Sort-Object LastWriteTime -Descending | Select-Object -First 1]].
- **الإزالة:** [[UninstallString]] هو أمر برنامج الإزالة بتاع البرنامج نفسه. [[Start-Process]] عليه بيفتح نافذة الإزالة، والمستخدم يكمّل بنفسه. ده أحسن من مسح الفولدر، لأن برنامج الإزالة بيشيل الخدمات ومفاتيح الريجستري معاه.

**كل ده قراية بس.** [[Get-ItemProperty]] مبيغيّرش حاجة. متكتبش ولا تمسح في مفاتيح [[Uninstall]] بإيدك.

## ٦. اللي محتاج Admin: جهّزه في سكربت، ومتشغّلوش من هنا

اتنين من أكبر الحاجات على C مبيتلمسوش من غير Admin:

| الحاجة | الأمر (من وثائق Microsoft) | ملاحظة |
|---|---|---|
| WinSxS (نسخ قديمة من مكونات ويندوز بعد التحديثات) | [[Dism.exe /Online /Cleanup-Image /StartComponentCleanup]] | متمسحش فولدر [[WinSxS]] بإيدك أبدًا. ممكن ياخد وقت طويل ويقف على نسبة. |
| الـ pagefile ([[C:\pagefile.sys]]) | [[Set-CimInstance]] على [[Win32_ComputerSystem]] بـ [[AutomaticManagedPagefile = $false]]، وعلى [[Win32_PageFileSetting]] بـ [[InitialSize]] و [[MaximumSize]] (بالـ MB، [[uint32]]) | بيصغر بعد restart بس. ومع RAM كبيرة، «System managed» ممكن يعمله عشرات الجيجات. |

القراية من غير Admin مسموحة، فابدأ بيها:

~~~text Get-CimInstance Win32_ComputerSystem | Select AutomaticManagedPagefile; Get-CimInstance Win32_PageFileUsage | Select Name, AllocatedBaseSize
AutomaticManagedPagefile : False
Name              : C:\pagefile.sys
AllocatedBaseSize : 12072
~~~

([[AllocatedBaseSize]] بالـ MB. الأرقام هنا من الجهاز اللي اتجرّب عليه.)

السكربت اللي هيتسلّم أول سطر فيه:

~~~powershell admin-clean.ps1
#Requires -RunAsAdministrator
Dism.exe /Online /Cleanup-Image /StartComponentCleanup
~~~

لو اتشغّل من شباك عادي، PowerShell بيرفضه **قبل** ما ينفّذ أي سطر:

~~~text pwsh 7.7 (شباك عادي)
./admin-clean.ps1: The script 'admin-clean.ps1' cannot be run because it contains a "#requires" statement for running as Administrator. The current PowerShell session is not running as Administrator. Start PowerShell by using the Run as Administrator option, and then try running the script again.
~~~

وقبل ما تسلّمه، افحص إنه مكتوب صح من غير ما تشغّله:

~~~powershell
$errors = $null
$null = [System.Management.Automation.Language.Parser]::ParseFile((Resolve-Path $f).Path, [ref]$null, [ref]$errors)
"{0}: {1} parse errors" -f $f, $errors.Count
foreach ($e in $errors) { "  line {0}: {1}" -f $e.Extent.StartLineNumber, $e.Message }
~~~

~~~text
admin-clean.ps1: 0 parse errors
broken.ps1: 2 parse errors
  line 1: Unexpected token '{' in expression or statement.
  line 1: Missing closing ')' after expression in 'if' statement.
~~~

([[broken.ps1]] فيه [[if ($x -eq 1 {]] من غير قوس مقفول.) وصاحب الجهاز يشغّله بـ [[Start-Process pwsh -Verb RunAs -ArgumentList '-NoExit','-File',$path]] (درس [[Start-Process -Verb RunAs]])، فتطلعله رسالة UAC ويوافق بنفسه.

## ٧. فخ: «Select» في عنوان الشباك

DISM واقف على ١٠٠٪ بقاله كتير، وعنوان الشباك بقى بيبدأ بـ **Select** (زي [[Select Administrator: Windows PowerShell]]). ده مش تعليق: لما تدوس بالماوس جوه شباك console فيه **QuickEdit Mode**، الشباك بيدخل وضع التحديد، وأي برنامج بيكتب على الشاشة **بيقف** لحد ما تخرج من الوضع ده بـ [[Esc]] أو كليك يمين. (السلوك ده موصوف في وثائق Windows Console، ومش متجرّب في المعمل لأنه محتاج تدوس بإيدك في الشباك.)

القاعدة: لو برنامج طويل في console بقى واقف فجأة، بص على العنوان قبل ما تقفله.

## ٨. اللي اترفض

| البديل | ليه لأ |
|---|---|
| «نفس الاسم ونفس الحجم = مكرر، امسح» | الملفين [[ep-07.mkv]] نفس الحجم ومختلفين. والاسم ملوش دعوة بالمحتوى |
| [[Get-FileHash]] على كل ملف | ساعات على درايف كبير، وأغلب الملفات حجمها مالوش شبيه أصلًا |
| [[Move-Item]] بين درايفين على حاجة مالهاش نسخة | مفيش تأكيد إن النسخة كاملة قبل ما الأصل يتمسح |
| مسح فولدر برنامج من [[Program Files]] | خدماته ومفاتيحه بتفضل، ومش هيظهر في قايمة الإزالة صح. استخدم [[UninstallString]] |
| تشغيل DISM أو تغيير الـ pagefile من غير ما تسأل | دي إعدادات نظام، صاحب الجهاز هو اللي يوافق (UAC) |`,
          deep: {
            why: R`الملفات الشخصية مالهاش «أمر أداة» يعرف إيه المهم، فالقرار بتاعك، والأرقام هي اللي بتخليه قرار صح: البصمة بتثبت إن ملفين واحد، والحجم بيوفّر الوقت لأنه بيستبعد اللي مستحيل يكون مكرر. والنقل بين درايفين = نسخ + مسح، فلو المسح حصل قبل ما تتأكد من النسخ، الخسارة نهائية.`,
            how: R`(١) [[Group-Object Length]] على الملفات الكبيرة. (٢) [[Get-FileHash]] للمجموعات اللي فيها أكتر من ملف بس، و [[Group-Object Hash]]. (٣) قبل ما تمسح «نسخة»: نفس الـ hash مع الأصل. (٤) النقل: [[Test-Path]] للهدف ← hash ← [[Copy-Item]] ← hash ← [[Remove-Item]] ← [[Test-Path]]. (٥) البرامج: تلات مفاتيح [[Uninstall]]، و [[EstimatedSize / 1MB]]. (٦) Admin: سكربت فيه [[#Requires -RunAsAdministrator]] و [[ParseFile]] = ٠ أخطاء.`,
            when: R`الدرايف لسه مليان بعد تنضيف الكاشات، أو قبل ما تنقل مكتبة فيديوهات أو صور لهارد خارجي، أو قبل ما تمسح فولدر «backup» أو «copy» قديم، أو لما تعوز تعرف أنهي برنامج واخد مساحة ومبتستخدموش.`,
            mistakes: R`- تمسح بالاسم ([[(copy)]]، [[-old]]) من غير ما تقارن البصمة.
- تعتبر نفس الحجم دليل.
- سكربت 5.1 بيطلّع «0» بعد خطأ [[Unable to find type]] وتصدّقه.
- [[Move-Item]] لهارد خارجي على شغل مالوش نسخة.
- [[-Path]] بدل [[-LiteralPath]] مع أسامي فيها [[[ ]]].
- [[EstimatedSize]] تفتكره بالبايت أو الميجا (هو KB).
- تشغّل أوامر Admin من شباك مرفوع من غير ما صاحب الجهاز يعرف.`,
          },
          sol: R`اتجرّب في pwsh 7.7.1 و Windows PowerShell 5.1 على ويندوز 11، بفولدر معمل ملفاته عشوائية ببذور ثابتة، والنقل من فولدر على C لفولدر مؤقت على D (اتمسح بعدها) من خلال PSDrive. الريجستري قراية بس، والناتج المعروض عدد البرامج وسطر واحد عام. أوامر DISM و [[Set-CimInstance]] للـ pagefile من وثائق Microsoft ومتشغّلتش (محتاجة Admin). رسالة [[#Requires]] وفحص [[ParseFile]] متجرّبين فعلًا. وسلوك QuickEdit من وثائق Windows Console.`,
          ref: [
            { t: "Get-FileHash", url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/get-filehash" },
            { t: "Group-Object", url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/group-object" },
            { t: "about_Requires (-RunAsAdministrator)", url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.core/about/about_requires" },
            { t: "Parser.ParseFile", url: "https://learn.microsoft.com/dotnet/api/system.management.automation.language.parser.parsefile" },
            { t: "Clean up the WinSxS folder (DISM /StartComponentCleanup)", url: "https://learn.microsoft.com/windows-hardware/manufacture/desktop/clean-up-the-winsxs-folder" },
            { t: "Uninstall registry key (EstimatedSize, UninstallString)", url: "https://learn.microsoft.com/windows/win32/msi/uninstall-registry-key" },
            { t: "Win32_PageFileSetting", url: "https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-pagefilesetting" },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`$root = Join-Path $PWD 'labD'
$null = New-Item -ItemType Directory "$root\courses", "$root\series", "$root\backup", "$root\cartoon"
function New-RandomFile($path, [int]$mb, [int]$seed) { $rng = [Random]::new($seed); $buf = [byte[]]::new($mb * 1MB); $rng.NextBytes($buf); [IO.File]::WriteAllBytes($path, $buf) }
New-RandomFile "$root\courses\lesson-01.mp4" 12 1
Copy-Item "$root\courses\lesson-01.mp4" "$root\backup\lesson-01 (copy).mp4"
New-RandomFile "$root\series\ep-07.mkv" 9 2
New-RandomFile "$root\cartoon\ep-07.mkv" 9 3
$files = @(Get-ChildItem -LiteralPath $root -Recurse -File -Force -Attributes !ReparsePoint | Where-Object Length -ge 5MB)
foreach ($g in @($files | Group-Object Length | Where-Object Count -gt 1)) {
  foreach ($h in ($g.Group | Get-FileHash -Algorithm SHA256 | Group-Object Hash)) { "{0} {1}" -f $h.Count, ([int64]$g.Name / 1MB) }
}
$src = Get-Item -LiteralPath "$root\courses\lesson-01.mp4"; $null = New-Item -ItemType Directory "$PWD\dest"
$before = (Get-FileHash -LiteralPath $src.FullName).Hash
Copy-Item -LiteralPath $src.FullName -Destination "$PWD\dest"
if ((Get-FileHash -LiteralPath "$PWD\dest\lesson-01.mp4").Hash -eq $before) { Remove-Item -LiteralPath $src.FullName }
"source left: $(Test-Path -LiteralPath $src.FullName)"`, expect: [R`2 12`, R`1 9`, R`source left: False`], timeout: 60 },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اشرحها:** زميلك شغّل سكربت بيجمّع بالحجم بس، وطلعله [[series\ep-07.mkv]] و [[cartoon\ep-07.mkv]] «مكررين» (نفس الاسم، ونفس الحجم بالبايت)، وعايز يمسح واحد. قوله في ٣ سطور ليه لأ، وإيه الأمر اللي يحسم.`, done: R`الشرح فيه: الحجم مرشّح مش دليل، والاسم ملوش دعوة، و [[Get-FileHash]] على الاتنين بيحسم.`, sol: R`**الإجابة النموذجية:**

> نفس الحجم بالبايت معناه «ممكن يكونوا نفس الملف»، مش «هما نفس الملف»: فيديوهات كتير بتطلع بأحجام متقاربة، والتطابق بالصدفة بيحصل. والاسم مكتوب بإيد حد، ملوش علاقة بالمحتوى. اللي بيحسم هو البصمة:

~~~powershell
Get-FileHash -LiteralPath 'series\ep-07.mkv', 'cartoon\ep-07.mkv' | Select-Object Hash, Path
~~~

في المعمل البصمتين مختلفتين، و [[dups.ps1]] طلّعهم:

~~~text
unique        9 MB  series\ep-07.mkv
unique        9 MB  cartoon\ep-07.mkv
~~~

يعني دول ملفين مختلفين، ومسح أي واحد فيهم خسارة.` },
            { lvl: 'تطبيق', t: R`**ابني:** غيّر [[dups.ps1]] (نسخة 5.1 اللي بتشتغل في الاتنين) بحيث يطبع سطر واحد: كام ملف اتحسبله hash من إجمالي الملفات، وكام ميجا ممكن توفّرها لو سبت نسخة واحدة من كل مجموعة متطابقة. جرّبه بـ [[-MinBytes 1MB]] على المعمل، وبعدين ضيف نسخة تالتة من [[lesson-01.mp4]] وشغّله تاني.`, done: R`الأول: [[hashed 4 of 6 files; extra copies take 12.0 MB]]. بعد النسخة التالتة: [[hashed 5 of 7 files; extra copies take 24.0 MB]].`, sol: R`~~~powershell dups2.ps1
param([string]$Path, [long]$MinBytes = 5MB)
$files = @(Get-ChildItem -LiteralPath $Path -Recurse -File -Force -Attributes !ReparsePoint -ErrorAction SilentlyContinue |
  Where-Object Length -ge $MinBytes)
$hashed = 0; $extra = 0L
foreach ($g in @($files | Group-Object Length | Where-Object Count -gt 1)) {
  $hashed += $g.Count
  foreach ($h in @($g.Group | Get-FileHash -Algorithm SHA256 | Group-Object Hash | Where-Object Count -gt 1)) {
    $extra += ($h.Count - 1) * [int64]$g.Name
  }
}
"hashed {0} of {1} files; extra copies take {2:N1} MB" -f $hashed, $files.Count, ($extra / 1MB)
~~~

~~~text pwsh -NoProfile -File dups2.ps1 -Path "$PWD\labD" -MinBytes 1MB
hashed 4 of 6 files; extra copies take 12.0 MB
~~~

~~~text بعد Copy-Item labD\courses\lesson-01.mp4 'labD\series\lesson-01 again.mp4'
hashed 5 of 7 files; extra copies take 24.0 MB
~~~

- [[$hashed]]: بيوضّح قد إيه التجميع بالحجم وفّر: ملفين من الستة ([[intro.mp4]] و [[notes.bin]]) متقروش خالص لأن حجمهم مالوش شبيه.
- [[($h.Count - 1) * [int64]$g.Name]]: لو فيه ٣ نسخ، بتسيب واحدة وتوفّر اتنين. [[$g.Name]] هو الحجم كنص (اسم المجموعة)، فـ [[[int64]]] بيحوّله رقم.
- [[0L]]: رقم 64-bit من الأول، عشان مجموع أحجام فيديوهات بالجيجات ميعدّيش حد الـ [[int]].
- نفس الناتج في Windows PowerShell 5.1.` },
            { lvl: 'تحدي', t: R`**بيانات + دوّر بنفسك:** من مفاتيح [[Uninstall]] التلاتة، اطبع في سطر واحد: كام مفتاح ليه اسم، وكام منهم ليه [[EstimatedSize]]، وكام لأ، ومجموع الأحجام المعروفة بالـ GB. وبعدين دوّر في وثائق Microsoft عن [[EstimatedSize]]: مين بيكتب الرقم ده، وبيتحدّث إمتى؟`, done: R`السطر طلع بأرقام جهازك، وعرفت إن الرقم بيكتبه برنامج التسطيب ومش مقاس.`, sol: R`~~~powershell
. ./apps.ps1
$all = @(Get-ItemProperty $keys -ErrorAction SilentlyContinue | Where-Object DisplayName)
"{0} entries with a name, {1} with EstimatedSize, {2} without; sized total {3:N1} GB" -f $all.Count, $apps.Count, ($all.Count - $apps.Count), (($apps | Measure-Object SizeGB -Sum).Sum)
~~~

~~~text على الجهاز اللي اتجرّب عليه (أرقامك هتختلف)
281 entries with a name, 230 with EstimatedSize, 51 without; sized total 47.9 GB
~~~

- [[$all]]: كل المفاتيح اللي ليها [[DisplayName]] (اللي بتظهر في قايمة البرامج).
- ٥١ برنامج مقالوش حجمهم: مجموع الـ ٤٧.٩ GB **أقل** من الحقيقة.
- **من الوثائق:** [[EstimatedSize]] قيمة [[DWORD]] بالـ KB، بيكتبها برنامج التسطيب (Windows Installer بيحسبها من الملفات اللي سطّبها) وقت التسطيب أو التحديث. مبتتحدّثش لما البرنامج يكبر بعدها (كاش، داتا، موديلات). فالرقم ده يرتّبلك البرامج تقريبًا، والحجم الحقيقي تقيسه من [[InstallLocation]].` },
          ],
        },
        {
          cmd: "cargo clean وقف بـ Access is denied",
          title: "cargo clean وقف في النص بـ «Access is denied. (os error 5)»: DLL محمّل جوه برنامج تاني (rust-analyzer) وويندوز مبيمسحش ملف محمّل، و«فولدر البناء» طلع فيه شغل حقيقي. تلاقي مين ماسك الـ DLL، وتمسح الفولدرات اللي عليها علامة بناء بس، وتكتب خطة المسح قبل ما تمسح",
          learn: R`تفرّق بين رسالتين بتبانوا زي بعض: [[Access … is denied]] (exit من ويندوز ٥: الملف DLL أو exe **محمّل** في بروسس) و [[being used by another process]] (٣٢: ملف **مفتوح** من غير مشاركة). تلاقي مين محمّل DLL بـ [[tasklist /m name.dll]] أو [[Get-Process]] و [[.Modules.FileName]]. وتعرف علامات فولدر بناء cargo من جوه ([[CACHEDIR.TAG]] و [[.rustc_info.json]] و [[.fingerprint]] و [[deps]])، وإن [[target]] ممكن يكون فيه شغل حد تاني، وإن المسح النصّي بيشيل العلامة نفسها فلازم تكتب الخطة قبل ما تمسح. وفخ: [[rm]] من Git Bash بيقول [[removed]] على DLL محمّل والبروسس لسه ماسكاه.`,
          out: R`[[Remove-Item: Access to the path '…macro_lab.dll' is denied.]] و [[del]]: [[Access is denied.]] (و exit [[0]]!). [[tasklist /m macro_lab.dll]] → [[pwsh.exe 10144]]. السكربت: [[renders 20.00 2026-12-23 -- NONE --]] و [[anim-src 15.00 -- NONE --]]، والمسح: [[STILL THERE: debug (0.1 MB left)]] و [[LEFT ALONE (no marker): renders]]. ومن غير خطة: التشغيلة التانية قالت [[LEFT ALONE (no marker): debug]].`,
          desc: R`المساحة خلصت، وعندك مشروعين Rust. [[cargo clean]] في الأول مسح [[Removed 15403 files, 12.1GiB total]]. التاني وقف:
~~~text
error: failed to remove file …\target\debug\build\<crate>\…\out\<crate>.dll
Caused by:
  Access is denied. (os error 5)
~~~
1. **التضييق:** مفيش [[cargo.exe]] ولا [[rustc.exe]] شغالين (مفيش build)، بس فيه [[rust-analyzer.exe]] (إضافة VS Code). الـ DLL ده proc-macro، و rust-analyzer **محمّله** عشان يفهم الكود. ويندوز مبيمسحش ملف محمّل.
2. **الحل الأبسط:** اقفل VS Code (أو «rust-analyzer: Stop server») وأعد [[cargo clean]].
3. **أو من غير ما توقف برنامج مش بتاعك:** امسح فولدرات [[target]] اللي عليها علامة بناء، وسيب الفولدر اللي فيه الملف المقفول (فاضل فيه ١٠ ميجا بس).
4. **الفخ اللي ظهر:** ٣ فولدرات جوه [[target]] من غير أي علامة بناء، وجواها ملفات شغل ([[.anim]] و [[.fla]] وصور وفولدرات اسمها [[keep]] و [[final]]) متعدّلة النهارده. [[cargo clean]] كان هيمسحهم من غير سؤال.
5. **النتيجة:** من ٦٠ لـ ١٣٩ جيجا فاضي، ومفيش ملف شغل اتمسح.`,
          example: R`Get-CimInstance Win32_Process -Filter "Name='cargo.exe' OR Name='rustc.exe' OR Name='rust-analyzer.exe'" | Select-Object ProcessId, Name
tasklist /m macro_lab.dll
Get-Content shop-cli\target\CACHEDIR.TAG -TotalCount 2
pwsh -NoProfile -File target-audit.ps1 shop-cli\target
pwsh -NoProfile -File target-audit.ps1 shop-cli\target -Delete
(Get-PSDrive C).Free / 1GB`,
          lines: [
            R`فيه build شغال؟ [[cargo.exe]] و [[rustc.exe]] = بيبني دلوقتي (استنى). [[rust-analyzer.exe]] = إضافة المحرر، بتحمّل proc-macros. على جهاز الدرس رجع [[rust-analyzer.exe]] واحد، زي الحالة الأصلية بالظبط.`,
            R`مين محمّل الـ DLL ده؟ [[/m]] بيدوّر في الـ modules المحمّلة في كل بروسس. رجع [[pwsh.exe 10144 macro_lab.dll]] في المعمل.`,
            R`أول سطرين من علامة cargo: [[Signature: 8a477f597d28d172789f06886806bc55]] و [[# This file is a cache directory tag created by cargo.]]. ده معيار (Cache Directory Tagging) بتستخدمه أدوات الباك أب كمان عشان تتخطى الفولدر.`,
            R`تقرير من غير مسح: كل فولدر جوه [[target]] بحجمه وآخر تعديل فيه والعلامة اللي لقاها (أو [[-- NONE --]]).`,
            R`المسح: بيكتب الخطة الأول في ملف، ويمسح اللي في الخطة بس، ويتأكد بـ [[Test-Path]].`,
            R`المساحة الفاضية بالجيجا. خدها قبل وبعد عشان تعرف كسبت كام بالرقم.`,
          ],
          try: R`ابني المعمل (القسم ١) وشغّل [[hold-dll.ps1]] في الخلفية، وجرّب تمسح الـ DLL بـ [[Remove-Item]] و [[del]] و [[rm]] من Git Bash. مين قال إيه؟ وبعد [[rm]]، [[tasklist /m]] لسه بيلاقيه؟`,
          pre: ["ps/تنضيف الهارد بأمان: كل كاش بأمر أداته، والفولدرات اللي بتتبني تاني بعلامة جنبها", "ps/الهارد اتملا: مين واخد المساحة؟ (حجم كل فولدر بسرعة)", "cmd/del / rd"],
          teach: R`## ١. المعمل: [[target]] فيه بناء، وفيه شغل، وفيه DLL محمّل

مفيش Rust في المعمل. بنبني فولدر شبه [[target]] بتاع cargo بالظبط (نفس الأسامي والعلامات)، ونحمّل DLL جوه بروسس تانية زي ما rust-analyzer بيعمل. الـ DLL نسخة من [[version.dll]] بتاع ويندوز باسم تاني (DLL عادي مبيعملش حاجة وهو بيتحمّل).

~~~powershell hold-dll.ps1
param($Dll, $Log)
Add-Type -Namespace W -Name K -MemberDefinition '[DllImport("kernel32.dll", SetLastError=true, CharSet=CharSet.Unicode)] public static extern IntPtr LoadLibrary(string p);'
$h = [W.K]::LoadLibrary($Dll)
"loaded handle=$h err=$([Runtime.InteropServices.Marshal]::GetLastWin32Error())" | Set-Content $Log
Start-Sleep 900
~~~

~~~powershell
function New-Big($p, $mb) { $p = Join-Path $PWD $p; New-Item -ItemType Directory -Force (Split-Path $p) | Out-Null; [IO.File]::WriteAllBytes($p, [byte[]]::new($mb*1MB)) }
function New-Txt($p, $t='x') { New-Item -ItemType Directory -Force (Split-Path $p) | Out-Null; Set-Content $p $t }
$t = "shop-cli\target"
New-Txt "$t\CACHEDIR.TAG" "Signature: 8a477f597d28d172789f06886806bc55$__btn# This file is a cache directory tag created by cargo."
New-Txt "$t\.rustc_info.json" '{}'
New-Txt "$t\debug\.fingerprint\shop-cli-11aa\bin-shop-cli";  New-Big "$t\debug\deps\shop_cli-11aa.exe" 40
New-Txt "$t\release\.fingerprint\shop-cli-22bb\bin-shop-cli"; New-Big "$t\release\deps\shop_cli-22bb.exe" 25
New-Txt "$t\check-dir\CACHEDIR.TAG" "Signature: 8a477f597d28d172789f06886806bc55"; New-Txt "$t\check-dir\.rustc_info.json" '{}'
New-Txt "$t\check-dir\x86_64-pc-windows-msvc\debug\.fingerprint\a\b"; New-Big "$t\check-dir\x86_64-pc-windows-msvc\debug\deps\lib.rlib" 30
New-Big "$t\renders\keep\scene-03.anim" 12; New-Big "$t\renders\final\poster.png" 8; New-Big "$t\anim-src\walk.fla" 15
$dll = "$PWD\$t\debug\build\macro-lab-1a2b\out\macro_lab.dll"
New-Item -ItemType Directory -Force (Split-Path $dll) | Out-Null; Copy-Item C:\Windows\System32\version.dll $dll
$p = Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PWD\hold-dll.ps1", $dll, "$PWD\holder.log" -PassThru -WindowStyle Hidden
$p.Id | Set-Content holder.pid
~~~

- [[debug]] و [[release]]: بناء عادي، جواهم [[.fingerprint]] و [[deps]].
- [[check-dir]]: فولدر اتعمل بـ [[cargo build --target-dir target\check-dir]]: علامته فوق ([[CACHEDIR.TAG]]) و [[.fingerprint]] تحت بتلات مستويات.
- [[renders]] و [[anim-src]]: شغل حد. مفيش أي علامة.
- [[Join-Path $PWD $p]] في [[New-Big]]: [[[IO.File]::WriteAllBytes]] بيفهم المسار النسبي من فولدر .NET مش من فولدر PowerShell. أول نسخة من المعمل من غيرها وقعت بـ [[Could not find a part of the path 'd:\…\shop-cli\target\debug\deps\shop_cli-11aa.exe']]: كتب في فولدر تاني خالص.
- (المسارات في النواتج تحت متقصّرة لـ [[<lab>]].)

## ٢. مين بيقول إيه وهو محمّل

~~~text
PS> Get-Content holder.log
loaded handle=140722773229568 err=0
PS> Remove-Item $dll
Remove-Item: Access to the path '<lab>\shop-cli\target\debug\build\macro-lab-1a2b\out\macro_lab.dll' is denied.
PS> cmd /c "del shop-cli\target\debug\build\macro-lab-1a2b\out\macro_lab.dll"; "del exit=$LASTEXITCODE"
<lab>\shop-cli\target\debug\build\macro-lab-1a2b\out\macro_lab.dll
Access is denied.
del exit=0
PS> cmd /c "rmdir /s /q shop-cli\target"
shop-cli\target\debug\build\MACRO-~1\out\macro_lab.dll - Access is denied.
~~~

- [[Access is denied]] مع إنك صاحب الملف وعندك كل الصلاحيات. ده كود ويندوز ٥ ([[ERROR_ACCESS_DENIED]])، وهو نفسه [[os error 5]] اللي cargo طبعه: ويندوز بيرفض يمسح ملف **محمّل كصورة برنامج** (exe أو DLL) جوه أي بروسس.
- [[del]] رجع exit [[0]] مع إنه فشل. متعتمدش على كود الخروج بتاعه.
- [[rmdir /s /q]] مسح كل اللي يقدر عليه، ووقف عند الملف ده، وطبعه بالاسم القصير ([[MACRO-~1]]).

## ٣. مش زي «being used by another process»

نفس الفولدر، بس ملف عادي **مفتوح** بـ handle من غير مشاركة (زي برنامج فاتح ملف وبيكتب فيه):

~~~text
PS> $fs = [IO.File]::Open("$PWD\shop-cli\target\debug\incremental\query.bin", 'Open', 'Read', 'None')
PS> Remove-Item shop-cli\target\debug\incremental\query.bin
The process cannot access the file '<lab>\shop-cli\target\debug\incremental\query.bin' because it is being used by another process.
PS> cmd /c "del shop-cli\target\debug\incremental\query.bin"
The process cannot access the file because it is being used by another process.
PS> $fs.Close(); Remove-Item shop-cli\target\debug\incremental -Recurse
~~~

| الرسالة | كود ويندوز | يعني | تدوّر بـ |
|---|---|---|---|
| [[Access … is denied]] | ٥ | exe أو DLL محمّل، أو صلاحيات فعلًا، أو read-only | [[tasklist /m]] و [[Get-Process … .Modules]] |
| [[being used by another process]] | ٣٢ | ملف مفتوح بـ handle مبيشاركش | Resource Monitor ← CPU ← Associated Handles، أو [[handle.exe]] من Sysinternals |

## ٤. مين محمّله؟

~~~text
PS> Get-CimInstance Win32_Process -Filter "Name='cargo.exe' OR Name='rustc.exe' OR Name='rust-analyzer.exe'" | Select-Object ProcessId, Name
ProcessId Name
--------- ----
    22500 rust-analyzer.exe
PS> tasklist /m macro_lab.dll
Image Name                     PID Modules
========================= ======== ============================================
pwsh.exe                     10144 macro_lab.dll
PS> $dll = (Resolve-Path shop-cli\target\debug\build\macro-lab-1a2b\out\macro_lab.dll).Path
PS> Get-Process | Where-Object { $m = $null; try { $m = $_.Modules.FileName } catch {}; $m -contains $dll } | ForEach-Object { "$($_.Id) $($_.ProcessName)" }
10144 pwsh
~~~

- السطر الأول على جهاز الدرس لقى [[rust-analyzer.exe]] حقيقي شغال من VS Code، ومفيش [[cargo]] ولا [[rustc]]. ده بالظبط شكل الحالة الأصلية: مفيش build، بس فيه محرر محمّل proc-macros من [[target]]. (البروسس دي مش بتاعتنا، فمتلمستش.)
- [[tasklist /m]] بالاسم بس، فلو اسم الـ DLL متكرر في مشاريع كتير هيطلعلك كله.
- [[Get-Process]] بالمسار الكامل أدق. [[try/catch]] لأن بروسس النظام بترفض تقرا modules بتاعتها.
- **فخ اتقابل في المعمل:** أول مرة [[$dll]] كان [[$null]] (المسار غلط)، و [[$null -contains $null]] = [[True]] لكل بروسس مقدرش يقرا modules بتاعتها، فطلعت لستة بـ ٢٠٠ بروسس. لو الفلتر رجّع كل حاجة، شك في الفلتر.

## ٥. فخ: [[rm]] من Git Bash «نجح»

~~~text
$ rm -v shop-cli/target/debug/build/macro-lab-1a2b/out/macro_lab.dll; echo "rm exit=$?"
removed 'shop-cli/target/debug/build/macro-lab-1a2b/out/macro_lab.dll'
rm exit=0
$ ls -la shop-cli/target/debug/build/macro-lab-1a2b/out/
total 0
PS> tasklist /m macro_lab.dll
pwsh.exe                      3560 macro_lab.dll
~~~

الاسم اختفى من الفولدر، بس البروسس لسه محمّلة الملف. أدوات Git Bash (MSYS2/Cygwin) بتحاول طرق مسح تانية غير [[DeleteFile]] العادي لما الملف مشغول. النتيجة: [[rm]] بيقول [[removed]] والملف لسه مستخدم، فالمساحة بتاعته مش هترجع غير لما البروسس تقفل. متاخدش [[removed]] كإثبات إن المساحة رجعت: قيس بـ [[Get-PSDrive]].

## ٦. علامات فولدر البناء

[[cargo]] بيحط علامات جوه فولدر البناء:

| العلامة | فين | ثقتها |
|---|---|---|
| [[CACHEDIR.TAG]] | أول [[target]] (وأي [[--target-dir]]) | عالية: معيار، وأول سطر ثابت |
| [[.rustc_info.json]] | جنبه | عالية: cargo بيكتبه بنفسه |
| [[.fingerprint]] و [[deps]] و [[build]] و [[incremental]] | جوه [[debug]] و [[release]] و [[<triple>\debug]] | بتتأكد إن ده بناء، بس ممكن تكون تحت بمستويات |

~~~text
PS> Get-Content shop-cli\target\CACHEDIR.TAG -TotalCount 2
Signature: 8a477f597d28d172789f06886806bc55
# This file is a cache directory tag created by cargo.
PS> (Get-ChildItem shop-cli\target\check-dir -Recurse -Depth 1 -Force -Filter .fingerprint | Measure-Object).Count
0
PS> Get-ChildItem shop-cli\target\check-dir -Recurse -Force -Filter .fingerprint | ForEach-Object FullName
<lab>\shop-cli\target\check-dir\x86_64-pc-windows-msvc\debug\.fingerprint
~~~

البحث بعمق محدود فوّت [[check-dir]]: الـ [[.fingerprint]] تحت تلات مستويات لأن الفولدر ده متبني لـ target معيّن. علامة أول الفولدر ([[CACHEDIR.TAG]]) كانت الأوثق، زي الحالة الأصلية.

## ٧. السكربت: تقرير قبل أي مسح

~~~powershell target-audit.ps1
# target-audit.ps1 TARGET [-Delete]: size, newest file and build markers for every folder inside a cargo target dir
param([Parameter(Mandatory)][string]$Target, [switch]$Delete)
$opt = [IO.EnumerationOptions]@{ RecurseSubdirectories = $true; IgnoreInaccessible = $true; AttributesToSkip = 0 }
function Get-Info($dir) {
  $files = [IO.DirectoryInfo]::new($dir).EnumerateFiles('*', $opt)
  $mb = 0; $newest = [datetime]::MinValue
  foreach ($f in $files) { $mb += $f.Length; if ($f.LastWriteTime -gt $newest) { $newest = $f.LastWriteTime } }
  [pscustomobject]@{ MB = [math]::Round($mb / 1MB, 1); Newest = $newest }
}
function Get-Marker($dir) {
  foreach ($m in 'CACHEDIR.TAG', '.rustc_info.json', '.fingerprint', 'deps') { if (Test-Path -LiteralPath (Join-Path $dir $m)) { return $m } }
  return ''
}
$top = Get-Marker $Target
"target itself: marker=" + ($(if ($top) { $top } else { 'NONE (not a cargo dir?)' }))
$rows = foreach ($d in Get-ChildItem -LiteralPath $Target -Directory -Force) {
  $i = Get-Info $d.FullName; $m = Get-Marker $d.FullName
  [pscustomobject]@{ Folder = $d.Name; MB = $i.MB; Newest = $i.Newest.ToString('yyyy-MM-dd HH:mm'); Marker = $(if ($m) { $m } else { '-- NONE --' }) }
}
$rows | Sort-Object MB -Descending | Format-Table -AutoSize | Out-String -Width 120
if ($Delete) {
  # the plan is written once, BEFORE deleting: a half-deleted folder loses its own markers
  $plan = Join-Path (Split-Path (Resolve-Path -LiteralPath $Target)) 'target-delete-plan.txt'
  if (-not (Test-Path -LiteralPath $plan)) { ($rows | Where-Object Marker -ne '-- NONE --').Folder | Set-Content $plan }
  "plan: $((Get-Content $plan) -join ', ')"
  foreach ($name in Get-Content $plan) {
    $p = Join-Path $Target $name
    if (-not (Test-Path -LiteralPath $p)) { continue }
    Remove-Item -LiteralPath $p -Recurse -Force -ErrorAction SilentlyContinue
    if (Test-Path -LiteralPath $p) { "STILL THERE: $name ($((Get-Info $p).MB) MB left)" } else { "deleted: $name" }
  }
  $rows | Where-Object { $_.Folder -notin (Get-Content $plan) } | ForEach-Object { "LEFT ALONE (no marker): $($_.Folder)" }
}
~~~

- [[EnumerationOptions]]: لفة واحدة على كل الملفات، ومبيقفش عند فولدر مقفول ([[IgnoreInaccessible]])، وبيعدّ المخفي ([[AttributesToSkip = 0]]). موجود في pwsh 7 بس؛ powershell 5.1 بيقول [[Unable to find type [IO.EnumerationOptions].]] (هناك: [[Get-ChildItem -Recurse -File -Force | Measure-Object Length -Sum]]، أبطأ).
- [[Newest]]: آخر تعديل في الفولدر كله. بناء من شهر جنب ملفات متعدّلة النهارده = علامة إن حد شغال هنا.
- [[Get-Marker]] بيدوّر على أول مستوى بس، والعلامات اللي فوق هي اللي تفرق.
- [[-LiteralPath]]: الأسامي اللي فيها [[[ ]]] متتفهمش wildcard.
- **الخطة:** بتتكتب مرة واحدة قبل أول مسح، وأي تشغيلة بعدها بتمشي عليها (القسم ٩ ليه).
- [[-ErrorAction SilentlyContinue]] ثم [[Test-Path]]: الملف المقفول مش هيوقف السكربت، بس مش هيعدّي من غير ما يتقال.

## ٨. التشغيل

~~~text
PS> pwsh -NoProfile -File target-audit.ps1 shop-cli\target
target itself: marker=CACHEDIR.TAG

Folder       MB Newest           Marker
------       -- ------           ------
debug     40.10 2026-11-02 21:14 .fingerprint
check-dir 30.00 2026-11-02 21:14 CACHEDIR.TAG
release   25.00 2026-11-02 21:14 .fingerprint
renders   20.00 2026-12-23 04:40 -- NONE --
anim-src  15.00 2026-12-23 04:40 -- NONE --

PS> pwsh -NoProfile -File target-audit.ps1 shop-cli\target -Delete
plan: check-dir, debug, release
deleted: check-dir
STILL THERE: debug (0.1 MB left)
deleted: release
LEFT ALONE (no marker): anim-src
LEFT ALONE (no marker): renders
~~~

- [[renders]] و [[anim-src]]: من غير علامة ومتعدّلين النهارده. دول ملفات شغل، و [[cargo clean]] كان هيمسحهم.
- [[debug]] فضل بـ ٠٫١ ميجا: الفولدر اللي فيه الـ DLL المحمّل. الباقي اتمسح.
- (التواريخ في المعمل اتظبطت بـ [[LastWriteTime]] عشان تشبه الحالة: البناء من شهر والشغل النهارده.)

## ٩. فخ: المسح النصّي بيشيل العلامة

أول نسخة من السكربت كانت بتقرر من العلامة في كل تشغيلة (من غير خطة). بعد ما قفلنا البروسس اللي ماسكة الـ DLL وشغّلناه تاني:

~~~text
LEFT ALONE (no marker): anim-src
LEFT ALONE (no marker): debug
LEFT ALONE (no marker): renders
~~~

[[debug]] اتساب! التشغيلة الأولى مسحت [[.fingerprint]] و [[deps]] اللي جواه، فبقى من غير علامة وشكله زي فولدر شغل. القرار لازم يتاخد **مرة واحدة قبل المسح** ويتحفظ. بعد الخطة:

~~~text
PS> Stop-Process -Id 31216        # our own lab holder, after checking its command line
PS> pwsh -NoProfile -File target-audit.ps1 shop-cli\target -Delete
plan: check-dir, debug, release
deleted: debug
LEFT ALONE (no marker): anim-src
LEFT ALONE (no marker): renders
PS> Remove-Item shop-cli\target-delete-plan.txt
~~~

## ١٠. الحالة الأصلية بالأرقام

- قبل: [[$before = (Get-PSDrive D).Free]]. مشروع اتمسح كله بـ [[cargo clean]]: [[Removed 15403 files, 12.1GiB total]]. التاني وقف بـ [[os error 5]] و exit [[101]].
- الفولدرات الكبيرة اللي عليها علامة اتمسحت، والفولدر اللي فيه الـ DLL فضل بـ ١٠ ميجا.
- ٣ فولدرات من غير علامة (ملفات [[.anim]] و [[.fla]] وصور، وفولدرات [[keep]] و [[final]]، متعدّلة النهارده) اتسابت.
- النتيجة: من ٦٠ لـ ١٣٩ جيجا فاضي.

| البديل | ليه لأ (أو إمتى) |
|---|---|
| [[Stop-Process]] على rust-analyzer | مش بتاعك، والمحرر هيشغّله تاني لوحده. الصح: اقفل VS Code أو «rust-analyzer: Stop server» بإيدك، وبعدين [[cargo clean]] |
| [[cargo clean]] تاني وتالت | نفس الـ DLL محمّل، هيقف في نفس المكان |
| [[Remove-Item target -Recurse -Force]] كله | بيمسح ملفات الشغل اللي جوه |
| [[rm -rf target]] من Git Bash | بيقول نجح والـ DLL لسه محمّل، وبيمسح ملفات الشغل كمان |
| تشغيل كأدمن | المشكلة مش صلاحيات: ويندوز مبيمسحش ملف محمّل حتى للأدمن |`,
          deep: {
            why: R`رسالة [[Access is denied]] بتخلّيك تفكر في الصلاحيات، وتشغّل كأدمن ومتوصلش لحاجة. على ويندوز معناها غالبًا «الملف ده محمّل كبرنامج دلوقتي». ولما تمسح فولدر بأداة بتقرر لوحدها (زي [[cargo clean]])، هي بتفترض إن كل اللي جوه بتاعها، والافتراض ده ممكن يمسح شغل حد.`,
            how: R`(١) [[Get-CimInstance Win32_Process]] للأدوات اللي ممكن تكون شغالة (build ولا محرر؟). (٢) [[tasklist /m <dll>]] أو [[Get-Process]] بالمسار عشان تعرف مين محمّل. (٣) لو البرنامج بتاعك: اقفله بالراحة وأعد الأمر. لو مش بتاعك: سيبه وامسح الباقي. (٤) قبل أي مسح لفولدر بأداة: تقرير بالحجم وآخر تعديل والعلامة لكل فولدر جواه. (٥) اكتب الخطة، وامسح منها، وتأكد بـ [[Test-Path]]، وقيس بـ [[Get-PSDrive]].`,
            when: R`[[cargo clean]] أو [[cargo build]] أو [[npm ci]] أو أي مسح فولدر وقف بـ [[Access is denied]] أو [[os error 5]] على exe أو DLL، أو قبل ما تمسح فولدرات بناء كبيرة على جهاز حد تاني بيشتغل عليه.`,
            mistakes: R`- تشغّل كأدمن على أمل إن [[Access is denied]] تختفي.
- تقفل برنامج مش بتاعك عشان تكمّل المسح.
- تفترض إن [[target]] (أو [[build]] أو [[dist]]) = بناء بس.
- تدوّر على العلامة بعمق محدود وتفوّت [[--target-dir]] معمول بإيد.
- تقرر من العلامات في كل تشغيلة، فالمسح النصّي يخلّي الفولدر يبان شغل.
- تصدّق [[del]] exit [[0]]، أو [[rm]] [[removed]].
- فلتر بيرجّع كل البروسس لأن المسار [[$null]].`,
          },
          sol: R`اتجرّب على ويندوز 11 في pwsh 7.7.1 (و powershell 5.1 لرسالة [[EnumerationOptions]])، و [[cmd]]، و Git Bash ([[rm]] من coreutils بتاع Git for Windows). مفيش Rust في المعمل: [[target]] متبني بإيد بنفس الأسامي والعلامات، والـ DLL نسخة من [[version.dll]] محمّلة بـ [[LoadLibrary]] في pwsh تانية بتقلّد rust-analyzer، واتقفلت بالـ PID بتاعها بعد ما اتشيّك سطر الأمر. رسايل cargo ([[failed to remove file]] و [[os error 5]] و [[Removed 15403 files, 12.1GiB total]] و exit 101) والأرقام (١٠ ميجا، ٦٠ → ١٣٩ جيجا) من الحالة الأصلية. [[rust-analyzer.exe]] في القسم ٤ حقيقي على جهاز الدرس ومتلمسش.`,
          ref: [
            { t: "cargo clean", url: "https://doc.rust-lang.org/cargo/commands/cargo-clean.html" },
            { t: "Cargo build cache (target dir layout)", url: "https://doc.rust-lang.org/cargo/reference/build-cache.html" },
            { t: "Cache Directory Tagging Specification (CACHEDIR.TAG)", url: "https://bford.info/cachedir/" },
            { t: "System error codes: 5 ERROR_ACCESS_DENIED, 32 ERROR_SHARING_VIOLATION", url: "https://learn.microsoft.com/windows/win32/debug/system-error-codes--0-499-" },
            { t: "tasklist (/m)", url: "https://learn.microsoft.com/windows-server/administration/windows-commands/tasklist" },
            { t: "System.IO.EnumerationOptions", url: "https://learn.microsoft.com/dotnet/api/system.io.enumerationoptions" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**فرّق:** رسالتين: (أ) [[Access to the path '…\app.dll' is denied.]] (ب) [[The process cannot access the file '…\cache.bin' because it is being used by another process.]] كل واحدة معناها إيه، وبتدوّر على صاحبها بإيه؟`, done: R`قلت (أ) كود ٥: DLL محمّل (أو صلاحيات) → [[tasklist /m app.dll]]. (ب) كود ٣٢: ملف مفتوح من غير مشاركة → Resource Monitor أو [[handle.exe]].`, sol: R`إجابة نموذجية:

~~~text
(a) 5  ERROR_ACCESS_DENIED     the dll/exe is loaded in a process (or really no permission / read-only)
       -> tasklist /m app.dll   or   Get-Process | ? { $_.Modules.FileName -contains $full }
(b) 32 ERROR_SHARING_VIOLATION a process holds the file open without FILE_SHARE_DELETE
       -> Resource Monitor > CPU > Associated Handles (search the name), or Sysinternals handle.exe
~~~

~~~text الاتنين من المعمل
Remove-Item: Access to the path '<lab>\…\macro_lab.dll' is denied.
The process cannot access the file '<lab>\…\query.bin' because it is being used by another process.
~~~

- [[tasklist /m]] بيدوّر في الـ modules المحمّلة بس، فمش هيلاقي اللي فاتح ملف عادي.
- الغلطة الشائعة: تشغّل كأدمن في (أ). الأدمن مبيقدرش يمسح ملف محمّل برضه.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** السكربت ده بيدوّر مين محمّل DLL. ليه طلّع ٢٠٠ بروسس؟ وصلّحه.
~~~powershell
$dll = (Resolve-Path .\target\debug\build\x\out\macro.dll -ErrorAction SilentlyContinue).Path
Get-Process | Where-Object { $m = $null; try { $m = $_.Modules.FileName } catch {}; $m -contains $dll }
~~~`, done: R`لقيت إن المسار غلط فـ [[$dll]] = [[$null]]، و [[$null -contains $null]] = [[True]] لكل بروسس مقدرش يقرا modules بتاعتها، وزوّدت شرط يقف لو المسار مش موجود.`, sol: R`~~~text
PS> $m = $null; $m -contains $null
True
~~~

~~~powershell المصلّح
$dll = (Resolve-Path .\target\debug\build\x\out\macro.dll -ErrorAction Stop).Path
Get-Process | Where-Object { $m = $null; try { $m = $_.Modules.FileName } catch {}; $m -and ($m -contains $dll) }
~~~

- [[-ErrorAction Stop]]: لو المسار غلط يقف هنا برسالة [[Cannot find path …]] بدل ما يكمّل بـ [[$null]].
- [[$m -and]]: بروسس معرفناش نقرا modules بتاعتها متتحسبش «لقيناه».
- في المعمل أول مرة المسار كان مش موجود (الملف اتمسح بـ [[rm]] من Git Bash)، فرجع كل بروسس النظام. أي فلتر بيرجّع «كل حاجة» شك فيه هو الأول.` },
            { lvl: 'تطبيق', t: R`**ابني:** من [[target-audit.ps1]] اعمل نسخة powershell 5.1 لـ [[Get-Info]] (من غير [[EnumerationOptions]]) واتأكد إنها بتطلع نفس الحجم لـ [[debug]].`, done: R`نفس [[40.1]] ميجا من الطريقتين.`, sol: R`~~~powershell
function Get-Info51($dir) {
  $files = Get-ChildItem -LiteralPath $dir -Recurse -File -Force -ErrorAction SilentlyContinue
  $sum = ($files | Measure-Object Length -Sum).Sum
  $newest = ($files | Sort-Object LastWriteTime -Descending | Select-Object -First 1).LastWriteTime
  [pscustomobject]@{ MB = [math]::Round($sum / 1MB, 1); Newest = $newest }
}
Get-Info51 .\shop-cli\target\debug
~~~

~~~text الناتج (powershell 5.1، والـ DLL لسه جوه debug)
  MB Newest
  -- ------
40.1 11/2/2026 9:14:00 PM
~~~

- [[-Force]] عشان [[.fingerprint]] و [[.cargo-lock]] (ممكن يبقوا مخفيين على أنظمة تانية).
- [[-ErrorAction SilentlyContinue]] بدل [[IgnoreInaccessible]].
- أبطأ بكتير على آلاف الملفات لأن كل ملف بيبقى object في الـ pipeline؛ [[target]] حقيقي فيه ١٥ ألف ملف.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** السكربت ده بيمسح فولدرات البناء، وبعد ما البرنامج اللي ماسك الـ DLL اتقفل وشغّلته تاني، ساب [[debug]] وقال [[no marker]]. ليه؟ وصلّحه من غير ما تقلّل الأمان.
~~~powershell
foreach ($d in Get-ChildItem $Target -Directory) {
  if (Test-Path "$($d.FullName)\.fingerprint") { Remove-Item $d.FullName -Recurse -Force -ErrorAction SilentlyContinue }
  else { "no marker: $($d.Name)" }
}
~~~`, done: R`شرحت إن التشغيلة الأولى مسحت [[.fingerprint]] جوه [[debug]]، وكتبت الخطة في ملف قبل أول مسح، والتشغيلة التانية مسحت [[debug]].`, sol: R`~~~powershell drill4.ps1
param($Target)
$plan = Join-Path (Split-Path (Resolve-Path $Target)) 'target-delete-plan.txt'
if (-not (Test-Path $plan)) {
  (Get-ChildItem $Target -Directory | Where-Object { Test-Path "$($_.FullName)\.fingerprint" }).Name | Set-Content $plan
}
foreach ($name in Get-Content $plan) {
  $p = Join-Path $Target $name
  if (Test-Path $p) { Remove-Item $p -Recurse -Force -ErrorAction SilentlyContinue }
  if (Test-Path $p) { "STILL THERE: $name" } else { "deleted: $name" }
}
~~~

~~~text الناتج (pwsh -NoProfile -File drill4.ps1 shop-cli\target: أول مرة والـ DLL محمّل، وبعدين بعد ما البروسس اتقفلت)
STILL THERE: debug
deleted: release
--- run 2
deleted: debug
deleted: release
~~~

- [[check-dir]] مدخلش الخطة خالص: الـ [[.fingerprint]] بتاعه تحت بتلات مستويات، والسكربت ده بيدوّر على أول مستوى بس. ده اللي [[target-audit.ps1]] بيحله بـ [[CACHEDIR.TAG]] (القسم ٦).
- في التشغيلة التانية [[release]] بيتطبع [[deleted]] تاني لأنه مش موجود أصلًا؛ [[target-audit.ps1]] بيتخطاه بـ [[continue]].

- [[Remove-Item -Recurse]] بيمسح كل اللي يقدر عليه قبل ما يقف عند الملف المقفول، ومن ضمنه العلامة نفسها.
- الخطة = القرار اتاخد وانت شايف الفولدر كامل. التشغيلات اللي بعدها بتنفذ نفس القرار.
- الأمان زي ما هو: الخطة فيها بس اللي كان عليه علامة في الأول. وامسح ملف الخطة لما تخلص، عشان المرة الجاية تتعمل من جديد.` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميل بيقول: «[[rm -rf target]] من Git Bash نجح لما [[cargo clean]] فشل، يبقى أستخدم [[rm]] على طول». اكتب له ٣ سطور.`, done: R`كتبت إن [[rm]] بيشيل الاسم والملف لسه محمّل فالمساحة مترجعش، وإنه بيمسح ملفات الشغل اللي جوه [[target]]، وإن الصح يعرف مين ماسك الملف ويقفله أو يسيبه.`, sol: R`إجابة نموذجية:

~~~text
1. rm "removed" the dll but tasklist /m still showed it loaded: the name is gone, the process still uses the file,
   so its space comes back only when that process exits. Measure with (Get-PSDrive C).Free, not with rm's message.
2. rm -rf target also deletes anything someone keeps inside target (we found .anim/.fla work files there, edited today).
3. Find who holds it (tasklist /m), close your own program or stop rust-analyzer from the editor, then cargo clean,
   or delete only the folders that carry a cargo marker.
~~~

~~~text اللي حصل في المعمل
removed 'shop-cli/target/debug/build/macro-lab-1a2b/out/macro_lab.dll'
rm exit=0
pwsh.exe                      3560 macro_lab.dll      <- tasklist /m right after
~~~` },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`$d = Join-Path $PWD 'lab\out'; New-Item -ItemType Directory -Force $d | Out-Null
$f = Join-Path $d 'query.bin'; Set-Content $f 'x'
$fs = [IO.File]::Open($f, 'Open', 'Read', 'None')
try { Remove-Item $f -ErrorAction Stop } catch { if ($_.Exception.Message -match 'being used by another process') { 'sharing violation' } }
$fs.Close(); Remove-Item $f; "gone=$(-not (Test-Path $f))"
$m = $null; "nullcontains=$($m -contains $null)"`, expect: [R`sharing violation`, R`gone=True`, R`nullcontains=True`] },
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`pwsh`, run: R`$t = Join-Path $PWD 'target'
foreach ($p in 'debug/.fingerprint', 'work/keep') { New-Item -ItemType Directory -Force (Join-Path $t $p) | Out-Null }
Set-Content (Join-Path $t 'CACHEDIR.TAG') 'Signature: 8a477f597d28d172789f06886806bc55'
foreach ($d in Get-ChildItem $t -Directory) { if (Test-Path (Join-Path $d.FullName '.fingerprint')) { "build: $($d.Name)" } else { "no marker: $($d.Name)" } }
(Get-Content (Join-Path $t 'CACHEDIR.TAG') -TotalCount 1)`, expect: [R`build: debug`, R`no marker: work`, R`Signature: 8a477f597d28d172789f06886806bc55`] },
          ],
        },
        {
          cmd: "Gradle daemon disappeared: الرام فاضية والـ commit خلصان",
          title: "البناء وقع بـ «Gradle build daemon disappeared unexpectedly» والكود سليم: ملف hs_err بيقول «insufficient memory… malloc failed» والرام فيها ١٠ جيجا فاضية. على ويندوز الحد مش الرام، الحد هو الـ commit (رام + pagefile). تقيسه، وتلاقي مين حاجزه، وتقلّل ذاكرة البناء مؤقتًا بنسخة احتياطي، وتقفل الـ daemon اللي فضل بتاعك بس",
          learn: R`تفهم إن «daemon disappeared» غالبًا معناها إن الـ JVM مات من الذاكرة مش من الكود، فتفتح [[hs_err_pid*.log]] (اللي اللوج بيقول مكانه) وتقرا أول سطوره. وتفرّق على ويندوز بين **الرام الفاضية** ([[FreePhysicalMemory]]) و **الـ commit الفاضي** ([[FreeVirtualMemory]]): أي برنامج بيحجز ذاكرة (heap بتاع JVM مثلًا) بيتخصم من الـ commit حتى لو ملمسهاش، فممكن الرام فاضية والـ commit خلصان. تشوف ده بعينك: بروسس حجزت ٢ جيجا والـ commit نزل ٢ جيجا والرام متحركتش. تلاقي مين حاجز commit بـ [[PagedMemorySize64]]، وتعرف بروسس java بتاعتك من [[CommandLine]]، وتقلّل [[org.gradle.jvmargs]] و [[kotlin.daemon.jvmargs]] في المشروع مؤقتًا بنسخة احتياطي، وتقفل بالـ PID اللي بتاعك بس.`,
          out: R`[[RAM free 14.4 GB commit free 9.7 GB]] ← بعد حجز ٢ جيجا: [[RAM free 14.4 GB commit free 7.7 GB]] و [[WorkingSet 160 MB PagedMemorySize (commit) 2,129 MB]] ← بعد الإرجاع [[commit free 9.5 GB]]. و [[rust-analyzer 22500 3270 292]] (commit ٣ جيجا ورام ٢٩٢ ميجا). والبروسس الحاجزة: [[2748 4,171 MB commit -File <lab>\commit-hog.ps1 -GB 4]] و [[SUCCESS: The process with PID 2748 has been terminated.]] و [[commit free 6.2 GB]] ← [[10.3 GB]].`,
          desc: R`بناء تطبيق Android (Gradle) وقع، والخرج الوحيد:
~~~text
Gradle build daemon disappeared unexpectedly (it may have been killed or may have crashed)
JVM crash log found: file:///…/hs_err_pidNNNN.log
~~~
1. **أول سطور الـ hs_err هي السبب:** [[There is insufficient memory for the Java Runtime Environment to continue.]] و [[Native memory allocation (malloc) failed]]. يعني مش الكود.
2. **القياس:** [[Get-CimInstance Win32_OperatingSystem]]: الرام الفاضية ١٠ جيجا، بس الـ commit الفاضي ٣ جيجا بس. الحد كان الـ commit (رام + pagefile)، مش الرام.
3. **مين حاجزه:** [[Get-Process | Sort-Object PagedMemorySize64 -Descending]]: [[rustc]] و [[rust-analyzer]] من شغل تاني شغال بالتوازي.
4. **أنهي java بتاعتي:** [[Get-CimInstance Win32_Process -Filter "Name='java.exe'"]] والـ [[CommandLine]]: Kotlin daemon من البناء اللي وقع، وواحد تاني بتاع VS Code.
5. **الحل:** قلّل الذاكرة في [[android/gradle.properties]] مؤقتًا ([[-Xmx3G]] و [[kotlin.daemon.jvmargs=-Xmx1536m]]) بنسخة احتياطي ترجع بعد البناء، واقفل الـ Kotlin daemon اللي فضل (بتاعك بس) بـ [[taskkill /PID … /F]].`,
          example: R`Get-CimInstance Win32_OperatingSystem | Select-Object FreePhysicalMemory, FreeVirtualMemory, TotalVirtualMemorySize
(Get-Counter '\Memory\Committed Bytes','\Memory\Commit Limit').CounterSamples | ForEach-Object { "{0} = {1:N1} GB" -f $_.Path.Split('\')[-1], ($_.CookedValue/1GB) }
Get-Process | Sort-Object PagedMemorySize64 -Descending | Select-Object -First 6 ProcessName, Id, @{n='CommitMB';e={[int]($_.PagedMemorySize64/1MB)}}, @{n='RamMB';e={[int]($_.WorkingSet64/1MB)}}
Get-CimInstance Win32_Process -Filter "Name='java.exe'" | Select-Object ProcessId, CommandLine
Get-Content (Get-ChildItem -Recurse -Filter 'hs_err_pid*.log' | Select-Object -First 1).FullName -TotalCount 40
taskkill /PID 2748 /F`,
          lines: [
            R`التلات أرقام بالكيلوبايت: الرام الفاضية، والـ commit الفاضي، وحد الـ commit (رام + pagefile). اقسم على [[1MB]] تطلع جيجا.`,
            R`نفس الحكاية من عدّادات الأداء: الـ commit المحجوز دلوقتي والحد. على جهاز الدرس [[29.0 GB]] من [[39.4 GB]].`,
            R`مين حاجز commit: [[PagedMemorySize64]] = الذاكرة الخاصة اللي البروسس حجزتها (commit)، و [[WorkingSet64]] = اللي في الرام فعلًا. الفرق الكبير بينهم = حجز من غير استخدام.`,
            R`كل java شغالة وسطر تشغيلها: منه تعرف ده Gradle daemon ولا Kotlin daemon ولا إضافة المحرر.`,
            R`أول ٤٠ سطر من ملف الـ crash، فيهم السبب ([[insufficient memory]] أو غيره) وإعدادات الـ JVM وقت الوقعة.`,
            R`اقفل بروسس **بتاعتك** بالـ PID بعد ما اتأكدت من سطر تشغيلها. [[/F]] = غصب. (من Git Bash: [[taskkill //PID 2748 //F]].)`,
          ],
          try: R`شغّل [[Get-CimInstance Win32_OperatingSystem]] على جهازك وقارن [[FreePhysicalMemory]] بـ [[FreeVirtualMemory]]. وبعدين افتح Chrome بـ ٢٠ تاب أو شغّل المحرر على مشروع كبير وقيس تاني: أنهي رقم نزل أكتر؟`,
          pre: ["ps/Get-Counter", "ps/قيس قبل ما تغيّر", "diag/npm run build وقع بـ exit 134: heap out of memory"],
          teach: R`## ١. الرام والـ commit: رقمين مختلفين

~~~text
PS> $os = Get-CimInstance Win32_OperatingSystem
PS> "RAM free {0:N1} GB   commit limit {1:N1} GB   commit free {2:N1} GB" -f ($os.FreePhysicalMemory/1MB), ($os.TotalVirtualMemorySize/1MB), ($os.FreeVirtualMemory/1MB)
RAM free 14.6 GB   commit limit 39.4 GB   commit free 10.4 GB
PS> Get-CimInstance Win32_PageFileUsage | Select-Object Name, AllocatedBaseSize, CurrentUsage
Name            AllocatedBaseSize CurrentUsage
----            ----------------- ------------
C:\pagefile.sys              8192          671
~~~

- **الرام** (٣١٫٤ جيجا على جهاز الدرس): الذاكرة الحقيقية.
- **حد الـ commit** = الرام + الـ pagefile (هنا ٣١٫٤ + ٨ = ٣٩٫٤). ويندوز بيوعد كل بروسس إن أي ذاكرة حجزتها ([[commit]]) هيلاقيلها مكان، في الرام أو في الـ pagefile. مبيوعدش بأكتر من الحد.
- **الـ commit الفاضي** = الحد ناقص اللي اتوعد بيه. لما يخلص، أي حجز جديد بيفشل، **حتى لو الرام فاضية**، لأن اللي حاجزين مستخدمين الرام لسه ممكن يلمسوا اللي حجزوه.
- الحد ده ممكن يكبر لوحده لو الـ pagefile مسموح له يكبر:

~~~text
PS> Get-CimInstance Win32_PageFileSetting | Select-Object Name, InitialSize, MaximumSize
Name            InitialSize MaximumSize
----            ----------- -----------
C:\pagefile.sys        8192       12288
~~~

  هنا بيبدأ ٨ جيجا ويقدر يوصل ١٢، فالحد ممكن يزيد ٤ جيجا وقت الزنقة (وعشان كده حجز ١١ جيجا في المعمل نجح والفاضي كان ٩٫٧). يعني [[FreeVirtualMemory]] مؤشر مش حد بالثانية؛ لو قريب من الصفر والـ pagefile وصل أقصاه، الحجز التالي هيفشل.

## ٢. شوفها بعينك: حجز من غير استخدام

~~~powershell
Add-Type -Namespace W -Name Mem -MemberDefinition @'
[DllImport("kernel32.dll", SetLastError=true)] public static extern IntPtr VirtualAlloc(IntPtr addr, UIntPtr size, uint type, uint protect);
[DllImport("kernel32.dll", SetLastError=true)] public static extern bool VirtualFree(IntPtr addr, UIntPtr size, uint type);
'@
function Show($label) { $os = Get-CimInstance Win32_OperatingSystem; "{0,-22} RAM free {1,5:N1} GB   commit free {2,5:N1} GB" -f $label, ($os.FreePhysicalMemory/1MB), ($os.FreeVirtualMemory/1MB) }
Show 'before'
$p = [W.Mem]::VirtualAlloc([IntPtr]::Zero, [UIntPtr]::new(2GB), 0x3000, 0x04)   # MEM_COMMIT|MEM_RESERVE, PAGE_READWRITE
Show 'after commit 2 GB'
$me = Get-Process -Id $PID; "this pwsh: WorkingSet {0:N0} MB   PagedMemorySize (commit) {1:N0} MB" -f ($me.WorkingSet64/1MB), ($me.PagedMemorySize64/1MB)
[void][W.Mem]::VirtualFree($p, [UIntPtr]::Zero, 0x8000)   # MEM_RELEASE
Show 'after release'
~~~

~~~text
before                 RAM free  14.4 GB   commit free   9.7 GB
after commit 2 GB      RAM free  14.4 GB   commit free   7.7 GB
this pwsh: WorkingSet 160 MB   PagedMemorySize (commit) 2,129 MB
after release          RAM free  14.3 GB   commit free   9.5 GB
~~~

- [[VirtualAlloc]] بـ [[MEM_COMMIT]]: «احجزلي ٢ جيجا» من غير ما نكتب فيهم ولا بايت.
- الـ commit الفاضي نزل ٢ جيجا بالظبط. الرام الفاضية متحركتش.
- البروسس نفسها: [[WorkingSet]] ١٦٠ ميجا (في الرام فعلًا) و [[PagedMemorySize]] ٢١٢٩ ميجا (محجوز).
### حجز عنوان (reserve) مش زي حجز ذاكرة (commit)

~~~text
PS> # same Add-Type as above; this time MEM_RESERVE (0x2000) for 8 GB, then MEM_COMMIT (0x1000) for 1 GB inside it
before                     commit free   7.8 GB   this pwsh commit     78 MB
after reserve 8 GB         commit free   7.8 GB   this pwsh commit     79 MB
after commit 1 GB of it    commit free   6.8 GB   this pwsh commit  1,105 MB
after release              commit free   7.7 GB   this pwsh commit     79 MB
~~~

- [[MEM_RESERVE]] لـ ٨ جيجا والفاضي ٧٫٨ بس: **نجح**، والـ commit متحركش. ده حجز عناوين بس، مفيش وعد بذاكرة.
- لما بنعمل [[MEM_COMMIT]] لجيجا جوه المساحة دي، ساعتها الـ commit بينزل.
- ده اللي الـ JVM بيعمله (من توثيق HotSpot): [[-Xmx8G]] بيعمل **reserve** لـ ٨ جيجا عناوين، و [[-Xms]] بس اللي بيتعمله commit في الأول، والباقي بيتعمله commit وهو بيكبر. عشان كده Gradle بيقوم عادي، وبيقع **في نص البناء** لما الـ heap يكبر ويخبط في الـ commit الفاضي: [[malloc failed]] وسط الشغل، زي الحالة الأصلية.
- وكل JVM تانية (Kotlin daemon، إضافة المحرر) بتعمل نفس الحكاية. كام JVM بتكبر مع [[rustc]] و [[rust-analyzer]] = الـ commit يخلص والرام لسه فيها ١٠ جيجا.

## ٣. مين حاجز الـ commit؟

~~~text
PS> Get-Process | Sort-Object PagedMemorySize64 -Descending | Select-Object -First 6 @{n='Name';e={$_.ProcessName}}, Id, @{n='CommitMB';e={[int]($_.PagedMemorySize64/1MB)}}, @{n='RamMB';e={[int]($_.WorkingSet64/1MB)}}
Name              Id CommitMB RamMB
----              -- -------- -----
rust-analyzer  22500     3270   292
pwsh           26708     3150   152
vmmemWSL       31764     1907  1201
Code            3200      862   418
   (trimmed: other apps removed)
~~~

- [[rust-analyzer]] (إضافة Rust في VS Code، شغالة فعلًا على جهاز الدرس): ٣٫٢ جيجا commit و ٢٩٢ ميجا رام بس. نفس اللي كان في الحالة الأصلية.
- [[pwsh 26708]]: المعمل نفسه وهو حاجز ٣ جيجا.
- [[vmmemWSL]]: الـ VM بتاعة WSL/Docker، حاجزة وبتستخدم.
- العمود اللي يهمك هنا **CommitMB** مش RamMB. Task Manager بيعرض الرام افتراضيًا؛ عمود «Commit size» لازم تضيفه من Details ← Select columns.

## ٤. أنهي بروسس بتاعتي؟ وقفلها بالـ PID

في الحالة الأصلية كان فيه java اتنين: Kotlin daemon فضل من البناء اللي وقع، وواحد بتاع VS Code. السطر بيفرّق:

~~~text
PS> Get-CimInstance Win32_Process -Filter "Name='java.exe'" | Select-Object ProcessId, CommandLine
~~~

في المعمل، بروسس بتحجز ٤ جيجا ([[commit-hog.ps1]]: نفس [[VirtualAlloc]] وبعدين [[Start-Sleep]]) بدل الـ daemon:

~~~text
before           RAM free  14.5 GB   commit free  10.3 GB
hog running      RAM free  14.5 GB   commit free   6.2 GB
PS> Get-CimInstance Win32_Process -Filter "Name='pwsh.exe'" | Where-Object CommandLine -match 'commit-hog' | ForEach-Object { "{0} {1:N0} MB commit  {2}" -f $_.ProcessId, ((Get-Process -Id $_.ProcessId).PagedMemorySize64/1MB), $_.CommandLine }
2748 4,171 MB commit  -File <lab>\commit-hog.ps1 -GB 4
PS> taskkill /PID 2748 /F
SUCCESS: The process with PID 2748 has been terminated.
after taskkill   RAM free  14.6 GB   commit free  10.3 GB
~~~

- [[Win32_Process]] فيه [[CommandLine]]، و [[Get-Process]] في pwsh 7 كمان ([[.CommandLine]])، بس CIM بيشتغل في 5.1.
- الفلتر بجزء مميز من سطر التشغيل (هنا اسم السكربت؛ في Gradle: [[KotlinCompileDaemon]] ومسار المشروع)، مش بالاسم بس: [[java.exe]] ممكن يبقى المحرر.
- بعد القفل الـ commit رجع ٤ جيجا. الرام مكانتش اتحركت أصلًا.

## ٥. الحل: ذاكرة أقل للبناء ده، مؤقتًا

~~~text android/gradle.properties (قبل)
org.gradle.jvmargs=-Xmx8G -XX:MaxMetaspaceSize=1G -Dfile.encoding=UTF-8
android.useAndroidX=true
kotlin.daemon.jvmargs=-Xmx4G
~~~

~~~text
PS> Copy-Item android\gradle.properties android\gradle.properties.bak
PS> (Get-Content android\gradle.properties) -replace '^org\.gradle\.jvmargs=.*', 'org.gradle.jvmargs=-Xmx3G -XX:MaxMetaspaceSize=512m -Dfile.encoding=UTF-8' -replace '^kotlin\.daemon\.jvmargs=.*', 'kotlin.daemon.jvmargs=-Xmx1536m' | Set-Content android\gradle.properties
PS> Compare-Object (Get-Content android\gradle.properties.bak) (Get-Content android\gradle.properties)
InputObject                                                               SideIndicator
-----------                                                               -------------
org.gradle.jvmargs=-Xmx3G -XX:MaxMetaspaceSize=512m -Dfile.encoding=UTF-8 =>
kotlin.daemon.jvmargs=-Xmx1536m                                           =>
org.gradle.jvmargs=-Xmx8G -XX:MaxMetaspaceSize=1G -Dfile.encoding=UTF-8   <=
kotlin.daemon.jvmargs=-Xmx4G                                              <=
   (build here)
PS> Move-Item -Force android\gradle.properties.bak android\gradle.properties
~~~

- [[^…=.*]] بيبدّل السطر كله، والسطور التانية زي ما هي.
- [[Compare-Object]]: اتأكد إن السطرين دول بس اللي اتغيروا.
- [[Move-Item -Force]] بيرجّع الأصلي ويشيل النسخة في خطوة واحدة.
- الأرقام دي اشتغلت في الحالة الأصلية (البناء عدّى). البناء أبطأ شوية بذاكرة أقل، بس بيخلص.

| البديل | ليه لأ |
|---|---|
| تعدّل [[~/.gradle/gradle.properties]] | بيأثر على **كل** المشاريع، وهتنسى ترجّعه |
| تكبّر الـ pagefile | محتاج أدمن وريستارت، وده تغيير في الجهاز كله |
| تقفل [[rust-analyzer]] أو java المحرر | مش بتوعك؛ اقفل الشغل التاني بنفسك لو تقدر، أو استنى |
| تعيد البناء على أمل | نفس الذاكرة، نفس الوقعة |
| تدوّر في الكود | [[hs_err]] قال «ذاكرة» من أول سطر |

## ٦. ملف الـ crash

أول سطور الملف في الحالة الأصلية:

~~~text hs_err_pidNNNN.log (أول سطور، من الحالة الأصلية)
#
# There is insufficient memory for the Java Runtime Environment to continue.
# Native memory allocation (malloc) failed ...
~~~

في المعمل عملنا ملف بنفس الشكل ([[android\hs_err_pid4242.log]]) عشان نجرّب أمر القراية:

~~~text
PS> Get-Content (Get-ChildItem -Recurse -Filter 'hs_err_pid*.log' | Select-Object -First 1).FullName -TotalCount 40
#
# There is insufficient memory for the Java Runtime Environment to continue.
# Native memory allocation (malloc) failed to allocate 1048576 bytes. Error detail: AllocateHeap
PS> Remove-Item android\hs_err_pid4242.log
PS> Get-Content (Get-ChildItem -Recurse -Filter 'hs_err_pid*.log' | Select-Object -First 1).FullName -TotalCount 40
Get-Content: Cannot bind argument to parameter 'Path' because it is null.
~~~

- لو مفيش ملف، [[Get-ChildItem]] بيرجّع ولا حاجة، و [[.FullName]] يبقى [[$null]]، فالغلطة دي معناها «ملقيتش ملف هنا» مش «الأمر بايظ». دوّر في فولدر تاني.

[[Get-Content … -TotalCount 40]] بيكفي: السبب في الأول، وبعده إعدادات الـ JVM ([[-Xmx]]) وحالة الذاكرة. والملف ده مكانه مكتوب في سطر [[JVM crash log found: file:///…]]؛ لو مش ظاهر دوّر عليه بـ [[Get-ChildItem -Recurse -Filter 'hs_err_pid*.log']] في فولدر المشروع و [[%USERPROFILE%\.gradle\daemon]].`,
          deep: {
            why: R`رسالة Gradle مبتقولش السبب، و «الرام فاضية» بتبعدك عن السبب الحقيقي. ويندوز بيحسب الوعود (commit) مش الاستخدام، والـ JVM بتطلب وعود كبيرة. لو مفهمتش الفرق هتدوّر في الكود أو تزوّد [[-Xmx]] (وده بيخليها أسوأ).`,
            how: R`(١) دوّر على [[hs_err_pid*.log]] واقرا أول ٤٠ سطر: لو فيه [[insufficient memory]] يبقى المشكلة ذاكرة مش كود. (٢) قيس [[FreePhysicalMemory]] جنب [[FreeVirtualMemory]]: لو الأول كبير والتاني صغير يبقى الـ commit هو الحد. (٣) [[Get-Process]] مرتب بـ [[PagedMemorySize64]] يوريك مين حاجز، وقارنه بالـ [[WorkingSet64]] عشان تعرف مين حاجز ومش مستخدم. (٤) [[Win32_Process]] و [[CommandLine]] تعرف أنهي بروسس بتاعتك. (٥) قلّل [[-Xmx]] في المشروع بنسخة احتياطي، واقفل الـ daemon بتاعك اللي فضل بالـ PID. (٦) ابني، ورجّع الملف، وقيس تاني عشان تتأكد إن الـ commit رجع.`,
            when: R`«daemon disappeared» أو «JVM crash» أو [[OutOfMemoryError]] أو [[exit code 137]] أو أي برنامج بيقع وهو بيحجز ذاكرة، خصوصًا وفيه شغل تقيل تاني شغال (build تاني، VM، محرر بإضافات لغات).`,
            mistakes: R`- تدوّر في الكود قبل [[hs_err]].
- تبص على الرام بس.
- تزوّد [[-Xmx]] «عشان الذاكرة».
- تعدّل إعداد Gradle العام.
- تقفل كل [[java.exe]] من غير ما تعرف مين بتاع مين.
- تنسى ترجّع [[gradle.properties]].`,
          },
          sol: R`اتجرّب على ويندوز 11 (رام ٣١٫٤ جيجا، pagefile ٨ جيجا) في pwsh 7.7.1، والأرقام من [[Get-CimInstance]] و [[Get-Counter]] و [[Get-Process]] متقاسة فعلًا. البروسس الحاجزة سكربت pwsh بـ [[VirtualAlloc]] بدل JVM، واتقفلت بالـ PID بتاعها. Gradle والـ hs_err ونص الرسايل وأرقام الحالة (١٠ جيجا رام، ٣ commit) والقيم اللي نجحت من الحالة الأصلية. و [[hs_err_pid4242.log]] في المعمل ملف عملناه بنفس شكل الملف الحقيقي عشان نجرّب أمر القراية. وسلوك الـ JVM (reserve لـ [[-Xmx]] و commit وهو بيكبر) من توثيق HotSpot؛ اللي اتقاس هو نفس الفرق بـ [[VirtualAlloc]] ([[MEM_RESERVE]] مقابل [[MEM_COMMIT]]). وحجز ١١ جيجا نجح والفاضي ٩٫٧ لأن الـ pagefile هنا مسموح له يكبر من ٨ لـ ١٢ جيجا.`,
          ref: [
            { t: "Pushing the Limits of Windows: Virtual Memory (commit charge and limit)", url: "https://techcommunity.microsoft.com/blog/windowsblog/pushing-the-limits-of-windows-virtual-memory/723747" },
            { t: "Win32_OperatingSystem (FreePhysicalMemory, FreeVirtualMemory)", url: "https://learn.microsoft.com/windows/win32/cimwin32prov/win32-operatingsystem" },
            { t: "VirtualAlloc (MEM_COMMIT)", url: "https://learn.microsoft.com/windows/win32/api/memoryapi/nf-memoryapi-virtualalloc" },
            { t: "Gradle: build environment (org.gradle.jvmargs)", url: "https://docs.gradle.org/current/userguide/build_environment.html" },
            { t: "Kotlin daemon (kotlin.daemon.jvmargs)", url: "https://kotlinlang.org/docs/gradle-compilation-and-caches.html#the-kotlin-daemon-and-how-to-use-it-with-gradle" },
            { t: "Java troubleshooting: fatal error log (hs_err_pid)", url: "https://docs.oracle.com/en/java/javase/21/troubleshoot/fatal-error-log.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا الأرقام:** [[RAM free 10.1 GB]] و [[commit limit 24.0 GB]] و [[commit free 2.9 GB]]، و Gradle عايز [[-Xmx4G]]. هيقوم؟ هيخلّص؟ وليه؟ وإيه أسرع حاجة تعملها؟`, done: R`قلت: هيقوم (الـ [[-Xmx]] حجز عناوين بس)، وغالبًا هيقع في النص لما الـ heap يكبر فوق الـ ٢٫٩ الفاضيين، والأسرع: قلّل [[-Xmx]] للمشروع ده أو اقفل شغلك التاني اللي حاجز commit.`, sol: R`إجابة نموذجية:

~~~text
-Xmx4G only reserves 4 GB of addresses at start; the heap is committed as it grows (plus metaspace, threads, code cache).
it starts fine, then the heap grows past commit free = 2.9 GB  ->  "insufficient memory ... malloc failed" mid-build
RAM free 10.1 GB does not matter: the limit is the commit (RAM + pagefile), not free RAM.
fastest: org.gradle.jvmargs=-Xmx2G for this project (backup first), or close your own heavy process
~~~

- الغلطة الشائعة: تشوف ١٠ جيجا فاضية وتزوّد [[-Xmx]] لـ ٨: كده بتسمح للـ heap يكبر ويطلب commit أكتر.
- ولو الـ pagefile مسموح له يكبر، الحد ممكن يزيد شوية؛ بس متعتمدش على ده.` },
            { lvl: 'تطبيق', t: R`**ابني:** سطر واحد بيطبع لكل بروسس من أكبر ٥ حاجزين commit: الاسم، والـ PID، والـ commit، والرام، و **النسبة** (commit ÷ رام). إيه اللي النسبة الكبيرة بتقوله؟`, done: R`جدول فيه [[Ratio]]، ولقيت بروسس بنسبة > ١٠ (حاجزة أكتر بكتير من اللي بتستخدمه).`, sol: R`~~~powershell
Get-Process | Sort-Object PagedMemorySize64 -Descending | Select-Object -First 5 ProcessName, Id, @{n='CommitMB';e={[int]($_.PagedMemorySize64/1MB)}}, @{n='RamMB';e={[int]($_.WorkingSet64/1MB)}}, @{n='Ratio';e={[math]::Round($_.PagedMemorySize64 / [math]::Max($_.WorkingSet64, 1), 1)}} | Format-Table -AutoSize
~~~

~~~text الناتج على جهاز الدرس (اتشالت تطبيقات شخصية)
ProcessName      Id CommitMB RamMB Ratio
-----------      -- -------- ----- -----
rust-analyzer 22500     3270   292 11.20
vmmemWSL      31764     1923  1220  1.60
Code           3200      862   419  2.10
~~~

- النسبة الكبيرة = البروسس حاجزة كتير ومش بتلمسه: أول مرشح لو الـ commit خلصان. [[rust-analyzer]] هنا ١١ ضعف.
- [[[math]::Max($_.WorkingSet64, 1)]]: بروسس نظام بترجع [[0]] فمتقسمش على صفر.
- (الأرقام بتتغير لحظة بلحظة؛ شغّله وقت المشكلة نفسها.)` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** شغّلت [[commit-hog.ps1 -GB 4]] في الخلفية. إيه اللي هيحصل لـ [[FreePhysicalMemory]] و [[FreeVirtualMemory]]؟ وبعد [[taskkill]]؟ جرّب.`, done: R`الرام متحركتش تقريبًا، والـ commit نزل ٤ جيجا ([[10.3 → 6.2]]) ورجع بعد القفل.`, sol: R`~~~powershell commit-hog.ps1
# commit-hog.ps1: commits N GB without touching it (like a build daemon that reserved a big heap), then waits
param([int]$GB = 3)
Add-Type -Namespace W -Name Hog -MemberDefinition '[DllImport("kernel32.dll")] public static extern IntPtr VirtualAlloc(IntPtr a, UIntPtr s, uint t, uint p);'
$p = [W.Hog]::VirtualAlloc([IntPtr]::Zero, [UIntPtr]::new([uint64]$GB * 1GB), 0x3000, 0x04)
Start-Sleep 600
~~~

~~~text الناتج
before           RAM free  14.5 GB   commit free  10.3 GB
hog running      RAM free  14.5 GB   commit free   6.2 GB
SUCCESS: The process with PID 2748 has been terminated.
after taskkill   RAM free  14.6 GB   commit free  10.3 GB
~~~

- [[0x3000]] = [[MEM_COMMIT | MEM_RESERVE]]، و [[0x04]] = قراية وكتابة.
- [[[uint64]$GB * 1GB]]: من غير [[uint64]] الضرب بيبقى int32 ويطفح فوق ٢ جيجا.
- متشغّلهوش بأرقام قريبة من الـ commit الفاضي عندك: برامج تانية هتبدأ تفشل.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت [[with-backup.ps1 FILE { block }]] بياخد نسخة من الملف، ويشغّل الـ block، ويرجّع الملف **حتى لو** الـ block وقع. جرّبه بـ block بيعدّل [[gradle.properties]] وبعدين يعمل [[throw]].`, done: R`بعد الـ [[throw]] الملف رجع زي ما كان ([[Compare-Object]] مطلعش حاجة) والنسخة اتشالت.`, sol: R`~~~powershell with-backup.ps1
param([Parameter(Mandatory)][string]$File, [Parameter(Mandatory)][scriptblock]$Block)
$bak = "$File.bak"
Copy-Item -LiteralPath $File $bak -Force
try { & $Block }
finally { Move-Item -Force $bak $File; "restored $File" }
~~~

~~~text
PS> $orig = Get-Content android\gradle.properties
PS> try { .\with-backup.ps1 android\gradle.properties { (Get-Content android\gradle.properties) -replace '-Xmx8G','-Xmx3G' | Set-Content android\gradle.properties; throw 'build failed' } } catch { "caught: $_" }
restored android\gradle.properties
caught: build failed
PS> Compare-Object $orig (Get-Content android\gradle.properties); Test-Path android\gradle.properties.bak
False
~~~

- [[finally]] بيشتغل سواء الـ block خلص أو وقع، فمستحيل تنسى ترجّع.
- [[Compare-Object]] مطلعش ولا سطر = الملف زي الأول.
- الغلطة الشائعة: الرجوع في آخر السكربت من غير [[finally]]، فأول [[throw]] (أو Ctrl+C) يسيب الملف متعدّل.` },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`$os = Get-CimInstance Win32_OperatingSystem
"has-commit=$($os.TotalVirtualMemorySize -ge $os.TotalVisibleMemorySize)"
Add-Type -Namespace W -Name CiMem -MemberDefinition '[DllImport("kernel32.dll")] public static extern IntPtr VirtualAlloc(IntPtr a, UIntPtr s, uint t, uint p);'
$before = (Get-Process -Id $PID).PagedMemorySize64
$p = [W.CiMem]::VirtualAlloc([IntPtr]::Zero, [UIntPtr]::new(256MB), 0x3000, 0x04)
$after = (Get-Process -Id $PID).PagedMemorySize64
"commit-grew=$((($after - $before) / 1MB) -ge 250)"`, expect: [R`has-commit=True`, R`commit-grew=True`] },
          ],
        },
        {
          cmd: "taskkill /PID مش بالاسم",
          title: "خلصت شغلك وعايز تقفل اللي شغّلته: عشر عمليات بنفس الاسم، وواحدة منهم بتاعة حد تاني",
          desc: R`شغّلت build، وفضلت وراه عملية شغالة في الخلفية ماسكة بورت. فتحت Task Manager ولقيت كذا [[node.exe]] أو [[java.exe]]. أسهل حاجة [[taskkill /F /IM node.exe]]، وده بيقفل **كل** اللي بالاسم ده: السيرفر بتاع مشروع تاني، وأداة شغالة في الخلفية، والـ editor.

الاسم مش هوية. الهوية تلات حاجات مع بعض:
1. **سطر الأوامر:** اتشغّلت بإيه.
2. **وقت البداية:** قبل ما أبدأ شغلي ولا بعده.
3. **الرقم (PID):** اللي بنقفل بيه في الآخر.`,
          example: R`$since = Get-Date
.\labnode.exe build.mjs desk-link 4792
$all = Get-CimInstance Win32_Process -Filter "Name = 'labnode.exe'"
$all | Select-Object ProcessId, ParentProcessId, CreationDate, CommandLine
$mine = $all | Where-Object { $_.CommandLine -like '*worker.mjs desk-link*' -and $_.CreationDate -ge $since }
$mine | Select-Object ProcessId, CommandLine
taskkill /F /T /PID $mine.ProcessId
Get-NetTCPConnection -LocalPort 4792 -State Listen`,
          lines: [
            R`سجّل الوقت **قبل** ما تشغّل. ده اللي هيفرّق بعدين بين بتاعك والقديم.`,
            R`البناء بتاع المعمل: بيخلص، وبيسيب وراه عملية ماسكة بورت.`,
            R`كل العمليات بالاسم ده. [[Get-Process]] في Windows PowerShell 5.1 مبيعرضش سطر الأوامر، و [[Win32_Process]] بيعرضه في النسختين.`,
            R`الأربع أعمدة اللي بتحكم بيهم: الرقم، والأب، ووقت البداية، وسطر الأوامر.`,
            R`الاختيار بشرطين مع بعض: سطر الأوامر بتاع مشروعي، **و** بدأت بعد ما أنا بدأت.`,
            R`اقرا اللي هيتقفل قبل ما تقفله. لو طلع أكتر من واحد أو ولا واحد، قف.`,
            R`[[/PID]] بالرقم، و [[/T]] معاها ولادها، و [[/F]] إجباري (من غيرها بيرفض هنا).`,
            R`التأكيد: محدش بيسمع على البورت. الأمر بيطلّع error [[No matching …]]، وده المطلوب.`,
          ],
          try: R`شغّل [[Get-CimInstance Win32_Process | Group-Object Name | Sort-Object Count -Descending | Select-Object -First 5 Count, Name]]. قراية بس. شوف كام عملية عندك بنفس الاسم، وتخيّل [[/IM]] عليهم.`,
          pre: [{ to: "ps/Get-Process / Stop-Process", why: R`الأساس، وهنا بنختار بأمان` }, { to: "ps/Get-CimInstance", why: R`منه بييجي سطر الأوامر والأب` }, { to: "ps/Get-NetTCPConnection", why: R`البورت مين ماسكه` }],
          teach: R`## ١. المعمل: نسخة من node باسم تاني

هنجرّب أوامر قفل، فمش هنلعب بـ [[node.exe]] الحقيقي. بننسخه باسم [[labnode.exe]]، فأي غلطة بالاسم متوصلش غير لعمليات المعمل:

~~~powershell
New-Item -ItemType Directory "$HOME\lab\mine" -Force | Out-Null
Set-Location "$HOME\lab\mine"
Copy-Item (Get-Command node).Source labnode.exe
~~~

~~~js worker.mjs
import net from 'node:net';
const [project, port] = process.argv.slice(2);
net.createServer((socket) => socket.end(project)).listen(Number(port), '127.0.0.1');
~~~

~~~js build.mjs
import { spawn } from 'node:child_process';
const [project, port] = process.argv.slice(2);
const worker = spawn(process.execPath, ['worker.mjs', project, port], { detached: true, stdio: 'ignore', windowsHide: true });
worker.unref();
console.log($__bt$__{project}: build done$__bt);
~~~

[[detached]] و [[unref]] بيخلّوا الابن يعيش بعد الأب، زي Gradle daemon وأي أداة بتسيب عملية تسرّع البناء اللي بعده.

~~~powershell
.\labnode.exe build.mjs shop 4791        # مشروع تاني، شغال من قبلك
Start-Sleep 3
$since = Get-Date
.\labnode.exe build.mjs desk-link 4792   # بتاعك
Get-Process labnode | Select-Object Id, ProcessName, StartTime
~~~

~~~text الناتج
   Id ProcessName StartTime
   -- ----------- ---------
18172 labnode     12/25/2026 7:34:40 PM
22860 labnode     12/25/2026 7:34:43 PM
~~~

اتنين بنفس الاسم. مين فيهم بتاعك؟ من هنا مش باين.

---

## ٢. الفحوص بالترتيب

### الأول: سطر الأوامر والوقت

~~~text $all | Select-Object ProcessId, ParentProcessId, CreationDate, CommandLine
ProcessId ParentProcessId CreationDate          CommandLine
--------- --------------- ------------          -----------
    18172           31948 12/25/2026 7:34:40 PM C:\Users\ali\lab\mine\labnode.exe worker.mjs shop 4791
    22860           46152 12/25/2026 7:34:43 PM C:\Users\ali\lab\mine\labnode.exe worker.mjs desk-link 4792
~~~

دلوقتي باين. وسطر الأوامر بيقول كمان اتشغّلت بأنهي إعدادات: لو شفت خيار إنت عمرك ما كتبته، دي مش بتاعتك.

### التاني: الأب

~~~powershell
Get-Process -Id 31948
~~~

~~~text
Get-Process: Cannot find a process with the process identifier 31948.
~~~

الأب مات، وده طبيعي: [[build.mjs]] خلص. فـ «أبوها مش موجود» **مش دليل** إنها زبالة وتتقفل: عمليات خلفية كتير سليمة كده. وفخ تاني: ويندوز بيعيد استخدام الأرقام، فلو لقيت أب، قارن وقته: أب بدأ **بعد** ابنه يبقى رقم اتعاد استخدامه.

### التالت: البورت

لو عارف البورت ومش عارف العملية، امشي بالعكس:

~~~text Get-NetTCPConnection -LocalPort 4792 -State Listen | Select-Object LocalAddress, LocalPort, State, OwningProcess
LocalAddress LocalPort  State OwningProcess
------------ ---------  ----- -------------
127.0.0.1         4792 Listen         22860
~~~

نفس الرقم من طريقين مختلفين. كده متأكد.

---

## ٣. القفل

~~~text taskkill /PID 22860
ERROR: The process with PID 22860 could not be terminated.
Reason: This process can only be terminated forcefully (with /F option).
~~~

من غير [[/F]]، [[taskkill]] بيطلب من الشباك إنه يقفل، وعملية من غير شباك مش هتسمع. لو الأداة عندها أمر قفل بتاعها، ابدأ بيه عشان تلحق تكتب اللي عندها. غير كده:

~~~text taskkill /F /T /PID 22860
SUCCESS: The process with PID 22860 (child process of PID 46152) has been terminated.
~~~

~~~text بعدها: [[shop]] لسه شغال، والبورت فضي
ProcessId CommandLine
--------- -----------
    18172 C:\Users\ali\lab\mine\labnode.exe worker.mjs shop 4791

No matching MSFT_NetTCPConnection objects found by CIM query …
~~~

### ولو كنت قفلت بالاسم؟

في المعمل ده آمن (الاسم بتاعنا إحنا بس):

~~~text taskkill /F /IM labnode.exe
SUCCESS: The process "labnode.exe" with PID 18172 has been terminated.
SUCCESS: The process "labnode.exe" with PID 21192 has been terminated.
~~~

مشروع [[shop]] وقع ومحدش سألك. و [[SUCCESS]] مرتين شكلها نجاح.

| البديل | ليه لأ |
|---|---|
| [[taskkill /IM]] أو [[Stop-Process -Name]] | بيقفل كل اللي بالاسم، مهما كان بتاع مين |
| «هقفل كل اللي أبوه ميت» | بيقفل خدمات خلفية سليمة |
| Restart للجهاز | بيقفل شغل كل الناس، ومبتعرفش السبب |
| [[gradle --stop]] | حسب وثائق Gradle بيقفل كل الـ daemons بتاعة **نفس النسخة**: كويس لو إنت لوحدك، ومش كويس لو فيه build تاني شغال |

---

## ٤. «شغال» مش معناه «وصل»

نفس الأمر بيجاوب سؤال تاني: البرنامج فاتح، بس هل متصل فعلًا؟

~~~powershell
Get-NetTCPConnection -OwningProcess $p.Id | Select-Object RemoteAddress, RemotePort, State
~~~

[[Responding: True]] في [[Get-Process]] مبتقولش حاجة عن الشبكة. اللي يهمك سطر فيه عنوان السيرفر و [[Established]]. و [[SynSent]] معناها بعت طلب ولسه محدش رد.

**فخ شفناه في المعمل:** عملنا اتصال بـ [[192.0.2.10]] (عنوان محجوز للأمثلة، مفيش وراه جهاز) وطلع [[Established]]! الجهاز كان عليه برنامج VPN بيستلم كل الاتصالات بنفسه ويرد بدل السيرفر. فعلى جهاز عليه VPN أو proxy، [[Established]] معناها «وصلت للـ VPN». الدليل الحقيقي رد من السيرفر نفسه.

---

## ٥. متحتاجش تدوّر من الأول

اللي بيشغّل هو أكتر واحد عارف. سجّل الرقم والوقت ساعتها (تمرين ٢)، والقفل يبقى سطر واحد.

## الخلاصة

| عايز تعرف | الأمر |
|---|---|
| اتشغّلت بإيه وإمتى | [[Get-CimInstance Win32_Process]] و [[CommandLine]] و [[CreationDate]] |
| مين ماسك البورت | [[Get-NetTCPConnection -LocalPort … -State Listen]] |
| بتاعتي ولا لأ | سطر الأوامر **و** بدأت بعد [[$since]] |
| أقفلها | [[taskkill /F /T /PID]] |
| اتقفلت فعلًا | البورت فضي، والعملية التانية لسه مكانها |`,
          deep: {
            why: R`على جهاز فيه كذا مشروع، أو كذا شخص، أو أدوات بتشتغل لوحدها، قفل بالاسم بيوقّع شغل ناس تانية من غير ما حد يعرف السبب. والعكس كمان وحش: عمليات منسية ماسكة بورت ورام.`,
            how: R`ويندوز بيدّي كل عملية رقم، وبيحتفظ برقم الأب وقت الإنشاء بس: لو الأب مات الرقم بيفضل مكتوب ومبيتغيّرش (على لينكس الابن بيتنقل لـ PID 1 أو لعملية مسؤولة). والأرقام بتترجع تتوزّع على عمليات جديدة، فالرقم لوحده هوية لحظية. الرقم مع وقت البداية هوية كاملة، وده اللي بيخلّي [[stop-mine.ps1]] في التمرين آمن حتى بعد أيام.`,
            when: R`بعد أي build أو اختبار سايب حاجة وراه، ولما البورت يبقى مشغول، وفي أي سكربت تنضيف. ولو خدمة ويندوز، استخدم [[Stop-Service]] مش [[taskkill]]: مدير الخدمات ممكن يرجّعها.`,
            mistakes: R`تقفل بالاسم. وتعتبر الأب الميت دليل. وتحفظ الـ PID في ملف وتقفل بيه بكرة من غير ما تقارن الوقت. وتقفل من غير ما تقرا السطر. وتشوف [[SUCCESS]] ومتتأكدش من البورت. ولو العملية رجعت لوحدها، تفضل تقفلها بدل ما تدوّر على اللي بيشغّلها.`,
          },
          sol: R`اتشغّل على ويندوز 11 و PowerShell 7.7.1 و Node 24.22. مسارات المستخدم متغيّرة في العرض. الأرقام من تشغيل واحد وهتختلف عندك.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وقرّر:** بدأت شغلك الساعة 7:30، ومشروعك اسمه desk-link. أنهي عمليات تقفلها؟

~~~text
PID    بدأت   الأب        سطر الأوامر
5120   7:13   مش موجود   java.exe … -Xmx3g … GradleDaemon 9.9.4
6200   7:41   مش موجود   java.exe … -Xmx512m … GradleDaemon 9.9.4
7008   7:42   explorer   node.exe C:\work\shop\server.js
~~~`, done: R`سبت الأولى والتالتة، وقلت محتاج تتأكد من إيه في التانية.`, sol: R`~~~text الإجابة
5120  سيبها: بدأت قبلك، و -Xmx3g مش من إعداداتك
6200  غالبًا بتاعتك: بدأت بعدك. اتأكد إن -Xmx512m مكتوب في gradle.properties بتاعك، وبعدين اقفلها بالرقم
7008  سيبها: بدأت بعدك، بس سطر الأوامر بيقول مشروع تاني
~~~

- ولا عمود لوحده كفاية: ٧٠٠٨ عدّت من شرط الوقت ووقعت في سطر الأوامر.
- «الأب مش موجود» في الاتنين الأولانيين، ومقالش حاجة. الـ daemon معمول عشان يعيش بعد اللي شغّله.` },
            { lvl: 'تحدي', t: R`**ابني سكربتين:** [[start-mine.ps1]] يشغّل برنامج ويسجّل رقمه ووقت بدايته، و [[stop-mine.ps1]] يقفله بالاسم اللي إنت سمّيته، ويرفض لو الرقم بقى بتاع برنامج تاني.`, done: R`قفل مرة، والمرة التانية قال already gone، ولما غيّرت الوقت في الملف رفض يلمسها.`, sol: R`~~~powershell start-mine.ps1
param([string]$Name, [string]$Exe, [string[]]$With)
$p = Start-Process $Exe -ArgumentList $With -PassThru -WindowStyle Hidden
@{ id = $p.Id; started = $p.StartTime.ToString('o') } | ConvertTo-Json | Set-Content "$Name.json"
"$Name started, PID $($p.Id)"
~~~

~~~powershell stop-mine.ps1
param([string]$Name)
$saved = Get-Content "$Name.json" -Raw | ConvertFrom-Json
$p = Get-Process -Id $saved.id -ErrorAction SilentlyContinue
if (-not $p) { "$Name already gone"; return }
$gap = [math]::Abs(($p.StartTime - [datetime]$saved.started).TotalSeconds)
if ($gap -gt 1) { "PID $($saved.id) belongs to another program now ($($p.ProcessName)), not touching it"; return }
Stop-Process -Id $p.Id -Force
"$Name stopped, PID $($p.Id)"
~~~

[[hold.mjs]] سيرفر صغير بيفضل فاتح:

~~~js hold.mjs
import net from 'node:net';
net.createServer((socket) => socket.on('error', () => {})).listen(4793, '127.0.0.1');
setTimeout(() => process.exit(), 300000);
~~~

~~~powershell
.\start-mine.ps1 -Name server -Exe .\labnode.exe -With hold.mjs
.\stop-mine.ps1 -Name server
.\stop-mine.ps1 -Name server
~~~

~~~text الناتج
server started, PID 30200
server stopped, PID 30200
server already gone
~~~

ولما رجّعنا الوقت المكتوب في [[server.json]] تلات ساعات لورا (كأن الرقم اتعاد استخدامه):

~~~text
PID 44588 belongs to another program now (labnode), not touching it
~~~

- فرق ثانية مسموح بيه عشان تحويل الوقت لنص ورجوعه.
- أول نسخة من [[hold.mjs]] كانت من غير [[socket.on('error')]]، وكانت بتقع لوحدها أول ما عميل يتقفل فجأة. السكربت قال [[already gone]] وكان عنده حق: متفترضش إن أداة القفل هي الغلط.` },
            { lvl: 'تطبيق', t: R`**اكتب الدالة:** [[Get-PortOwner 4792]] ترجّع رقم العملية واسمها ووقتها وسطر أوامرها، وترجّع فاضي من غير error لو البورت فاضي.`, done: R`رجّعت سطر worker.mjs desk-link، وعلى بورت فاضي مطلعش حاجة.`, sol: R`~~~powershell
function Get-PortOwner([int]$Port) {
  Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -Unique |
    ForEach-Object { Get-CimInstance Win32_Process -Filter "ProcessId = $_" } |
    Select-Object ProcessId, Name, CreationDate, CommandLine
}
Get-PortOwner 4792 | Format-List
"nobody: [$(Get-PortOwner 4799)]"
~~~

~~~text الناتج
ProcessId    : 47316
Name         : labnode.exe
CreationDate : 12/25/2026 7:39:52 PM
CommandLine  : C:\Users\ali\lab\mine\labnode.exe worker.mjs desk-link 4792

nobody: []
~~~

- [[-Unique]] عشان نفس البرنامج ممكن يسمع على IPv4 و IPv6، فيطلع مرتين.
- الدالة **بتعرض** بس. متخليهاش تقفل: القراية والقفل خطوتين، وبينهم عينك.` },
          ],
          ref: [
            { t: "Microsoft: taskkill", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/taskkill" },
            { t: "Microsoft: Win32_Process", url: "https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-process" },
            { t: "Microsoft: Get-NetTCPConnection", url: "https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-nettcpconnection" },
            { t: "Gradle: Daemon", url: "https://docs.gradle.org/current/userguide/gradle_daemon.html" },
          ],
        }
      ],
    }
]);
