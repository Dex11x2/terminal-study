// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "البيئة والإعدادات",
      l: 2,
      n: "",
      projects: [
        { lvl: 'صغير', t: R`دكتور PATH`, what: R`سكربت [[path-doctor.ps1]] بيطبع: PATH فيه كام فولدر، والمتكرر، والميت (مش موجود على الديسك)، والفاضي (من [[;;]] أو [[;]] في الآخر)، وكل واحد جاي من User ولا Machine. من درس متغيرات البيئة.`, done: R`الأرقام بتطابق اللي بتطلعه بإيدك بأوامر الدرس، ولو زوّدت للجلسة [[$env:PATH += ';C:\nosuch']] وشغّلته تاني بيظهر [[C:\nosuch]] في الميت، وعلى إنه مش من User ولا Machine (من الجلسة).`, sol: R`**هتشوف إيه:** عدد الفولدرات والأماكن الفاضية، والمتكرر، والميت، وجنب كل واحد جاي منين (User أو Machine أو Session).

~~~powershell path-doctor.ps1
# path-doctor.ps1: فحص PATH: العدد، والمتكرر، والميت، والفاضي، وكل فولدر جاي منين
$session = $env:PATH -split ';'
$user = @([Environment]::GetEnvironmentVariable('Path', 'User') -split ';' | Where-Object { $_ })
$mach = @([Environment]::GetEnvironmentVariable('Path', 'Machine') -split ';' | Where-Object { $_ })
function Get-Source($d) {
    $n = $d.TrimEnd('\')
    if ($user | Where-Object { [Environment]::ExpandEnvironmentVariables($_).TrimEnd('\') -eq $n }) { 'User' }
    elseif ($mach | Where-Object { [Environment]::ExpandEnvironmentVariables($_).TrimEnd('\') -eq $n }) { 'Machine' }
    else { 'Session' }
}
$empty = @($session | Where-Object { -not $_.Trim() }).Count
$dirs  = @($session | Where-Object { $_.Trim() })
"PATH: $($dirs.Count) فولدر، و $empty مكان فاضي"
$dups = @($dirs | Group-Object { $_.TrimEnd('\') } | Where-Object Count -gt 1)
"متكرر: $($dups.Count)"
foreach ($g in $dups) { '  {0}x {1} ({2})' -f $g.Count, $g.Name, (Get-Source $g.Name) }
$dead = @($dirs | Where-Object { -not (Test-Path -LiteralPath $_) })
"ميت: $($dead.Count)"
foreach ($d in $dead) { '  {0} ({1})' -f $d, (Get-Source $d) }
~~~

~~~text الناتج (جهاز التجربة، 7.7 و 5.1؛ الأسامي اتغيّرت)
PATH: 27 فولدر، و 0 مكان فاضي
متكرر: 1
  2x C:\Users\student\AppData\Local\Programs\labtool\bin (User)
ميت: 1
  C:\Users\student\.dotnet\tools (User)
~~~

نفس الأرقام اللي طلعت بإيدك في تمارين الدرس (27، وواحد متكرر، وواحد ميت). وبعد [[$env:PATH += ';C:\nosuch;;C:\Windows\']] للجلسة:

~~~text الناتج
PATH: 29 فولدر، و 1 مكان فاضي
متكرر: 2
  2x C:\Users\student\AppData\Local\Programs\labtool\bin (User)
  2x C:\WINDOWS (Machine)
ميت: 2
  C:\Users\student\.dotnet\tools (User)
  C:\nosuch (Session)
~~~

**كل حتة مهمة:**
- **[[TrimEnd('\')]] في التجميع:** [[C:\Windows\]] و [[C:\WINDOWS]] نفس الفولدر، والتجميع لقاهم (التكرار مش حساس للحروف، والشرطة في الآخر اتشالت).
- **[[ExpandEnvironmentVariables]]:** فولدرات User و Machine متخزّنة ساعات بـ [[%SystemRoot%\system32]]؛ من غير فكّها مكانتش هتطابق [[C:\WINDOWS\system32]] في الجلسة، وكانت هتطلع Session غلط.
- **[[-LiteralPath]]:** لو فولدر في اسمه [[[ ]]]، [[-Path]] كان هيفهمهم wildcard.
- **المكان الفاضي:** [[;;]] ملوش ضرر كبير، بس بيقول إن حد عدّل PATH بإيده وغلط، وأحيانًا برامج قديمة بتتلخبط منه.` },
        { lvl: 'صغير', t: R`أول بروفايل بجد`, what: R`٣ فانكشنز و ٢ aliases بتستخدمهم فعلًا (اختارهم من أكتر الأوامر في ملف التاريخ، تمرين درس History)، وقبل كل اسم [[Get-Command]] تتأكد إنه فاضي. من درسين $PROFILE و History.`, done: R`في نافذة جديدة كل اسم شغال، و [[pwsh -NoProfile]] مفيهوش ولا واحد منهم، ومفيش اسم منهم غطّى على أمر أو alias موجود قبل كده.`, sol: R`**هتشوف إيه:** بروفايل فيه ٣ فانكشنز و ٢ aliases، وكل اسم بيتعمل بس لو فاضي، ولو مش فاضي تحذير واضح بدل ما يغطّي على حاجة.

**إزاي اخترت الأسامي:** من ملف التاريخ (تمرين درس History) أكتر حاجتين كانوا [[git]] و [[npm]]، فـ [[gst]] لـ [[git status]] و [[g]] لـ [[git]]، و [[mkcd]] و [[up]] للتنقل. وجرّبت عمدًا [[gp]] (اسم مشهور) عشان أشوف الحماية شغّالة.

~~~powershell Microsoft.PowerShell_profile.ps1
# كل اسم بيتعمل بس لو فاضي
function Test-NameFree([string]$Name) {
    $c = Get-Command $Name -ErrorAction SilentlyContinue
    if ($c) { Write-Warning "$Name موجود قبل كده ($($c.CommandType): $($c.Definition)). مش هغطّي عليه."; return $false }
    $true
}
if (Test-NameFree mkcd) { function global:mkcd([string]$Path) { New-Item -ItemType Directory $Path -Force | Out-Null; Set-Location $Path } }
if (Test-NameFree gst)  { function global:gst { git status --short --branch @args } }
if (Test-NameFree up)   { function global:up([int]$N = 1) { Set-Location ((@('..') * $N) -join '\') } }
if (Test-NameFree g)    { Set-Alias -Name g -Value git -Scope Global }
if (Test-NameFree gp)   { Set-Alias -Name gp -Value Get-Process -Scope Global }
~~~

~~~text الناتج: . .\lab-profile.ps1 ثم mkcd demo\a; up 2 (7.7 و 5.1)
WARNING: gp موجود قبل كده (Alias: Get-ItemProperty). مش هغطّي عليه.
lab
Get-ItemProperty
~~~

[[up 2]] رجّع من [[demo\a]] لفولدر التجربة ([[lab]])، و [[(Get-Command gp).Definition]] لسه [[Get-ItemProperty]]: الحماية منعت البروفايل يغطّي على alias مدمج. وفي نافذة [[pwsh -NoProfile]] الأربع أسامي [[mkcd]] و [[gst]] و [[up]] و [[g]] رجّعوا [[False]] من [[Get-Command]].

**كل حتة مهمة:**
- **[[function global:]] و [[-Scope Global]]:** التعريف جوه [[if]] جوه ملف بيتعمله dot-source. [[global:]] بيضمن إن الاسم يفضل في النافذة حتى لو حد شغّل الملف بطريقة تانية.
- **[[@args]] في [[gst]]:** أي حاجة بتكتبها بعد [[gst]] بتتبعت لـ git، فـ [[gst -uno]] شغالة.
- **[[(@('..') * $N) -join '\']]:** لستة فيها [[..]] مكررة N مرة متلزّقة بـ [[\]]، فـ [[up 3]] = [[..\..\..]].
- **ليه [[gst]] مش [[gs]]:** في بعض الأجهزة [[gs]] اسم برنامج Ghostscript. اختار أسامي مش شائعة، والفحص بيأكد.

**الغلطة الشائعة:** [[Set-Alias g git --version]]: الـ alias اسم بديل لأمر بس، من غير parameters. لو محتاج parameters اعمل function زي [[gst]].` },
        { lvl: 'متوسط', t: R`محمّل ملفات .env`, what: R`فانكشن [[Import-DotEnv]] بتقرا ملف [[.env]] سطر سطر: بتتخطى الفاضي واللي بيبدأ بـ [[#]]، وبتقسم عند أول [[=]] بس ([[-split '=', 2]])، وبتشيل علامات التنصيص من حوالين القيمة، وبتحط كل واحد في [[$env:]] للجلسة بـ [[Set-Item -Path "env:$name" -Value $value]]. وتطبع عدد اللي اتحمّل، ولو [[-Show]] تطبع الأسامي والقيم متخبية ([[***]]). من دروس متغيرات البيئة والمتغيرات.`, done: R`على ملف فيه ٤ متغيرات وتعليق وسطر فاضي وقيمة فيها [[=]] (زي [[DB_URL=postgres://u:p@h/db?x=1]]): بتطبع «4 loaded»، والقيمة اللي فيها [[=]] بتيجي كاملة، و [[pwsh -NoProfile -Command '$env:PORT']] من نفس النافذة بيطبع القيمة. والنافذة الجديدة مفيهاش حاجة منهم.`, sol: R`**هتشوف إيه:** «4 loaded»، والأسامي بقيم متخبية، وسطر غلط بيطلع تحذير بدل ما يوقف كل حاجة، والقيمة اللي فيها [[=]] كاملة.

~~~powershell dotenv.ps1
# dotenv.ps1
function Import-DotEnv {
    param([string]$Path = '.env', [switch]$Show)
    if (-not (Test-Path $Path)) { Write-Error "مفيش ملف $Path"; return }
    $n = 0
    foreach ($line in Get-Content $Path) {
        $t = $line.Trim()
        if (-not $t -or $t.StartsWith('#')) { continue }
        $name, $value = $t -split '=', 2
        $name = $name.Trim()
        if ($name -notmatch '^[A-Za-z_][A-Za-z0-9_]*$' -or $null -eq $value) { Write-Warning "سطر مش مفهوم: $t"; continue }
        $value = $value.Trim()
        if ($value.Length -ge 2 -and (($value[0] -eq '"' -and $value[-1] -eq '"') -or ($value[0] -eq "'" -and $value[-1] -eq "'"))) {
            $value = $value.Substring(1, $value.Length - 2)
        }
        Set-Item -Path "env:$name" -Value $value
        $n++
        if ($Show) { '  {0} = {1}' -f $name, ('*' * [Math]::Min($value.Length, 3)) }
    }
    "$n loaded"
}
~~~

~~~text .env
# إعدادات التطوير
PORT=5173
APP_NAME="Lab Shop"

DB_URL=postgres://u:p@h/db?x=1
 API_KEY = 'abc=def'
this line is broken
~~~

~~~text الناتج: . .\dotenv.ps1; Import-DotEnv -Show (7.7 و 5.1)
  PORT = ***
  APP_NAME = ***
  DB_URL = ***
  API_KEY = ***
WARNING: سطر مش مفهوم: this line is broken
4 loaded
~~~

~~~text الناتج: القيم ونافذة بنت
> "PORT=$env:PORT | APP_NAME=$env:APP_NAME | DB_URL=$env:DB_URL | API_KEY=$env:API_KEY"
PORT=5173 | APP_NAME=Lab Shop | DB_URL=postgres://u:p@h/db?x=1 | API_KEY=abc=def
> pwsh -NoProfile -Command '$env:PORT'
5173
> Import-DotEnv -Path nosuch.env
Import-DotEnv: مفيش ملف nosuch.env
~~~

**كل حتة مهمة:**
- **[[-split '=', 2]]:** التقسيم عند أول [[=]] بس، فـ [[DB_URL]] جه بـ [[?x=1]] كامل و [[API_KEY]] جه [[abc=def]]. من غير الـ 2 القيمة كانت هتتقطع.
- **[[$name, $value = ...]]:** بيوزّع اللستة على متغيرين. لو السطر مفيهوش [[=]] خالص، [[$value]] بيبقى [[$null]]، وده اللي بيمسك [[this line is broken]].
- **فحص الاسم بـ regex:** اسم متغير بيئة صالح حروف وأرقام و [[_]] ومبيبدأش برقم. ده بيمنع سطر زي [[this line is broken]] يتحوّل لمتغير اسمه غريب.
- **التنصيص:** بيتشال بس لو من الناحيتين ومن نفس النوع، فـ [["Lab Shop"]] بقت [[Lab Shop]].
- **[[Set-Item -Path "env:$name"]]:** لأن الاسم جاي من متغير؛ [[$env:$name]] مش صيغة صحيحة.
- **[[***]] مش القيمة:** عشان تشغّلها قدام حد أو في لوج من غير ما تكشف الباسوردات. وحتى الطول مش ظاهر ([[Min(..., 3)]]).

**الغلطة الشائعة:** تضيف [[.env]] للريبو. أول سطر في أي مشروع: [[.env]] في [[.gitignore]]، و [[.env.example]] بالأسامي من غير القيم.` },
        { lvl: 'متوسط', t: R`بروفايل للنسختين`, what: R`بروفايل واحد بيتحمّل من 7 و 5.1 (تحدي درس $PROFILE): الحاجات الخاصة بـ 7 جوه [[if]] على [[$PSVersionTable.PSVersion.Major]]، وأي موديول أو برنامج بيتحمّل بس لو [[Get-Command]] لقاه، وأول سطر فيه تعليق بوقت التحميل اللي قسته.`, done: R`[[pwsh]] و [[powershell]] الاتنين بيفتحوا من غير ولا سطر أحمر، والفانكشنز بتاعتك شغالة في الاتنين، وقست الوقت بـ [[Measure-Command]] قبل وبعد وكاتبه في التعليق.`, sol: R`**هتشوف إيه:** نفس الملف بيتحمّل في pwsh و powershell من غير ولا سطر أحمر، والفانكشنز موجودة في الاتنين، ووقت التحميل مكتوب في أول سطر.

~~~powershell Documents\PowerShell\Microsoft.PowerShell_profile.ps1
# profile.ps1: بروفايل واحد لـ 7 و 5.1 (وقت التحميل: 7.7 ≈ 120 ms زيادة، 5.1 ≈ 25–55 ms، اتقاس بـ Measure-Command)
function mkcd([string]$Path) { New-Item -ItemType Directory $Path -Force | Out-Null; Set-Location $Path }
if ($PSVersionTable.PSVersion.Major -ge 7) {
    $PSStyle.FileInfo.Directory = "$__bte[34;1m"           # الخاص بـ 7
}
if (Get-Command git -ErrorAction SilentlyContinue) {
    function gst { git status --short --branch @args }
}
if (Get-Module -ListAvailable posh-git) { Import-Module posh-git }   # بيتحمّل بس لو متسطّب
~~~

~~~powershell Documents\WindowsPowerShell\Microsoft.PowerShell_profile.ps1
. "$HOME\Documents\PowerShell\Microsoft.PowerShell_profile.ps1"
~~~

~~~text الناتج: كل نسخة بتحمّل الملف وتسأل عن الفانكشنز، وبعدين القياس
7: mkcd=True gst=True
pwsh: with 397 ms, without 271 ms
5: mkcd=True gst=True
powershell: with 272 ms, without 218 ms
~~~

وتشغيلة تانية: pwsh [[418]] مقابل [[293]]، و powershell [[301]] مقابل [[278]]. عشان كده التعليق فيه مدى مش رقم واحد.

**كل حتة مهمة:**
- **سطر واحد في بروفايل 5.1:** الكود في مكان واحد. أي تعديل بتعمله مرة واحدة.
- **[[if]] على الإصدار:** [[$PSStyle]] و [[$__bte]] مش موجودين في 5.1 (تمرين الدرس وراك الـ error).
- **[[Get-Command git]] و [[Get-Module -ListAvailable]]:** على جهاز مفيهوش git أو posh-git البروفايل بيعدّي ساكت. posh-git مش متسطّب على جهاز التجربة، فالسطر عدّى من غير error.
- **القياس:** [[Measure-Command { pwsh -NoProfile -Command ". .\profile.ps1; exit" }]] ناقص نفسه من غير الـ dot-source = وقت البروفايل لوحده. 7 أبطأ هنا لأن [[$PSStyle]] و git بيتحمّلوا. لو الرقم عدّى ثانية، احذف سطر سطر وقيس تاني لحد ما تلاقي التقيل.

**الغلطة الشائعة:** تحط [[Import-Module]] لموديول تقيل في البروفايل وانت بتستخدمه مرة في الأسبوع. PowerShell بيحمّل الموديولات لوحده أول ما تكتب أمر منها (autoloading)، فمحتاجش تحمّله مقدمًا.` },
        { lvl: 'كبير', t: R`فاحص بيئة الشغل`, what: R`سكربت [[dev-env-check.ps1]] بيفحص جهازك وبيطبع لكل فحص PASS أو WARN أو FAIL وسبب: git و node و python موجودين ([[Get-Command]] ونسخهم)، و PATH مفيهوش ميت ولا متكرر، والـ ExecutionPolicy الفعّالة بتسمح بسكربتاتك في 7 و 5.1، والبروفايل موجود وبيتحمّل من غير error ([[pwsh -NoProfile -Command ". '$PROFILE'"]] وبعدين [[$LASTEXITCODE]])، وملف التاريخ مفيهوش كلمات زي password. بيكتب لوج بالوقت وتقرير JSON، ويخرج بعدد الـ FAIL. من كل دروس الوحدة ودروس الوحدات اللي فاتت.`, done: R`على جهازك بيطلع تقرير كامل والكود = عدد الـ FAIL. لو زوّدت فولدر ميت لـ PATH الجلسة الفحص بتاعه بيبقى WARN، ولو حطيت غلطة في نسخة من البروفايل وفحصتها بيبقى FAIL ومعاه رسالة الـ error. وهو قراية بس، فتشغّله ١٠ مرات من غير ما يغيّر حاجة، والـ JSON بيتكتب فوق القديم كل مرة واللوج بيزيد.`, sol: R`**هتشوف إيه:** جدول فحوصات (PASS أو WARN أو FAIL وسبب)، وسطر ملخّص، وتقرير JSON، ولوج بيزيد، وكود خروج = عدد الـ FAIL. وكله قراية.

**الملفات:**

~~~text
dev-env-check\
  dev-env-check.ps1     السكربت
  dev-env-report.json   بيتكتب فوق القديم كل مرة
  dev-env-check.log     بيزيد سطر لكل فحص في كل تشغيلة
~~~

~~~powershell dev-env-check.ps1
# dev-env-check.ps1: فحص بيئة الشغل (قراية بس). الكود = عدد الـ FAIL
param(
    [string]$ProfilePath = $PROFILE,
    [string]$HistoryPath = $(try { (Get-PSReadLineOption).HistorySavePath } catch { '' }),
    [string]$Report = 'dev-env-report.json',
    [string]$Log = 'dev-env-check.log'
)
$exe = (Get-Process -Id $PID).Path   # نفس النسخة اللي شغّالة دلوقتي (pwsh أو powershell)
$results = [System.Collections.Generic.List[object]]::new()
function Add-Result($Check, $Status, $Detail) {
    $results.Add([pscustomobject]@{ Check = $Check; Status = $Status; Detail = $Detail })
    Add-Content $Log "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') $Status $Check - $Detail"
}

# 1) الأدوات
foreach ($t in @(@{ n = 'git'; a = '--version' }, @{ n = 'node'; a = '--version' }, @{ n = 'python'; a = '--version' })) {
    $c = Get-Command $t.n -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if (-not $c) { Add-Result $t.n 'FAIL' 'مش موجود في PATH'; continue }
    if ($c.Source -like '*\WindowsApps\*') { Add-Result $t.n 'WARN' "ده اختصار Microsoft Store مش البرنامج نفسه ($($c.Source))"; continue }
    $v = (& $c.Source $t.a 2>&1 | Select-Object -First 1) -as [string]
    Add-Result $t.n 'PASS' $v.Trim()
}

# 2) PATH
$dirs = @($env:PATH -split ';' | Where-Object { $_.Trim() })
$dead = @($dirs | Where-Object { -not (Test-Path -LiteralPath $_) })
$dups = @($dirs | Group-Object { $_.TrimEnd('\') } | Where-Object Count -gt 1)
if ($dead -or $dups) { Add-Result 'PATH' 'WARN' "ميت: $($dead -join ', ') | متكرر: $(($dups.Name) -join ', ')" }
else { Add-Result 'PATH' 'PASS' "$($dirs.Count) فولدر" }

# 3) ExecutionPolicy في النسختين (نافذة جديدة لكل واحدة)
foreach ($sh in 'pwsh', 'powershell') {
    if (-not (Get-Command $sh -ErrorAction SilentlyContinue)) { Add-Result "policy $sh" 'WARN' 'مش متسطّب'; continue }
    $p = (& $sh -NoProfile -Command 'Get-ExecutionPolicy') -as [string]
    $status = if ($p -in 'Restricted', 'AllSigned') { 'FAIL' } else { 'PASS' }
    Add-Result "policy $sh" $status $p
}

# 4) البروفايل بيتحمّل من غير error؟
if (-not (Test-Path $ProfilePath)) { Add-Result 'profile' 'WARN' "مفيش بروفايل في $ProfilePath" }
else {
    $errs = @(& $exe -NoProfile -Command ". '$ProfilePath'" 2>&1 | Where-Object { $_ -is [System.Management.Automation.ErrorRecord] })
    if ($errs) { Add-Result 'profile' 'FAIL' (($errs | Select-Object -First 3 | ForEach-Object { $_.ToString().Trim() }) -join ' | ') }
    else { Add-Result 'profile' 'PASS' 'اتحمّل من غير error' }
}

# 5) ملف التاريخ (عدد السطور بس، من غير ما نطبع محتواها)
if ($HistoryPath -and (Test-Path $HistoryPath)) {
    $hits = @(Select-String -Path $HistoryPath -Pattern 'password|passwd|token|apikey|api_key|secret' -AllMatches).Count
    if ($hits) { Add-Result 'history' 'WARN' "$hits سطر فيه كلمة حساسة. راجعهم بإيدك في $HistoryPath" }
    else { Add-Result 'history' 'PASS' 'مفيش كلمات حساسة' }
} else { Add-Result 'history' 'PASS' 'مفيش ملف تاريخ' }

$results | Format-Table -AutoSize -Wrap | Out-String -Width 150
ConvertTo-Json @($results) | Set-Content $Report -Encoding utf8
$fail = @($results | Where-Object Status -eq 'FAIL').Count
"FAIL: $fail  WARN: $(@($results | Where-Object Status -eq 'WARN').Count)  (التقرير: $Report)"
exit $fail
~~~

~~~text الناتج 1: pwsh -File .\dev-env-check.ps1 -HistoryPath .\fake-history.txt (جهاز التجربة، 7.7)
Check             Status Detail
-----             ------ ------
git               PASS   git version 2.56.1.windows.2
node              PASS   v24.22.1
python            WARN   ده اختصار Microsoft Store مش البرنامج نفسه (C:\Users\student\AppData\Local\Microsoft\WindowsApps\python.exe)
PATH              WARN   ميت: C:\Users\student\.dotnet\tools | متكرر: C:\Users\student\AppData\Local\Programs\labtool\bin
policy pwsh       PASS   RemoteSigned
policy powershell PASS   RemoteSigned
profile           WARN   مفيش بروفايل في C:\Users\student\OneDrive\Documents\PowerShell\Microsoft.PowerShell_profile.ps1
history           WARN   1 سطر فيه كلمة حساسة. راجعهم بإيدك في .\fake-history.txt

FAIL: 0  WARN: 4  (التقرير: dev-env-report.json)
> $LASTEXITCODE
0
~~~

([[fake-history.txt]] ملف تجربة فيه سطر [[$env:API_TOKEN = "x"]]، عشان ملف التاريخ الحقيقي مش هيتعرض هنا. على ملفك انت، السكربت بيطبع العدد بس.)

~~~text الناتج 2: بعد $env:PATH += ';C:\nosuch' وبروفايل تجربة سليم
PATH              WARN   ميت: C:\Users\student\.dotnet\tools, C:\nosuch | متكرر: ...
profile           PASS   اتحمّل من غير error
FAIL: 0  WARN: 3
~~~

~~~text الناتج 3: بروفايل فيه قوس مش مقفول، وبعدين بروفايل فيه أمر غلط (Get-Itemm)
profile           FAIL   ParserError: C:\Users\student\lab\bad-profile.ps1:1 | Line | | 1 | ...
FAIL: 1  WARN: 3
exit 1
profile           FAIL   Get-Itemm: C:\Users\student\lab\bad2-profile.ps1:1 ...
exit 1
~~~

في 5.1 نفس النتايج، والتفصيل بشكل الـ error القديم ([[Get-Itemm : The term 'Get-Itemm' is not recognized...]]). وبعد ٤ تشغيلات: اللوج 32 سطر (8 × 4)، والـ JSON فيه 8 بس (آخر تشغيلة).

**اللي التشغيل علّمه:**
- **python من الـ Store:** [[Get-Command python]] لقى [[WindowsApps\python.exe]]، وده اختصار بيفتح Microsoft Store لو بايثون مش متسطّب. لو كنا شغّلناه عشان نجيب النسخة كان ممكن يفتح نافذة الـ Store، فالسكربت بيكشفه من المسار وبيقول WARN من غير ما يشغّله.
- **stderr بتاع البرنامج بيوصل سطر سطر:** أول نسخة كانت بتكتب «6 error» للقوس المش مقفول، والحقيقة إنه error واحد بس الرسالة ٦ سطور، وكل سطر بيوصل [[ErrorRecord]] لوحده. النسخة دي بتلزّق أول ٣ سطور بـ [[|]].
- **من جوه أداة شغّالة بـ Bypass:** فحص الـ policy كان هيقول [[Bypass]] (التمرين التالت في الدرس). التجربة اتعملت بعد [[Remove-Item env:PSExecutionPolicyPreference]] عشان تبقى زي نافذة عادية.

**كل حتة مهمة:**
- **[[-CommandType Application]]:** عشان لو عندك function أو alias اسمه [[node]] مثلًا، الفحص يدوّر على البرنامج الحقيقي.
- **البروفايل في نافذة جديدة:** [[& $exe -NoProfile -Command ". 'path'"]] بيجرّب التحميل في عملية منفصلة، فلو البروفايل فيه [[exit]] أو بيغيّر الفولدر، السكربت نفسه مش بيتأثر.
- **التاريخ عدد بس:** التقرير ممكن يتبعت لحد أو يتحط في ticket، فمينفعش يبقى فيه السطور الحساسة نفسها.
- **[[List[object]]] و [[Add()]]:** أسرع ومنظّم أكتر من [[$results += ...]] اللي بيعمل لستة جديدة كل مرة.
- **[[exit $fail]]:** تقدر تحطه في سكربت تسطيب: [[if ($LASTEXITCODE) { 'صلّح الأول' }]].` },
        { lvl: 'فكرة', t: R`dotfiles بتوعك`, what: R`صمّم انت طريقة تنقل بيها بيئتك لأي جهاز ويندوز جديد في دقايق: البروفايل، والمتغيرات الدايمة اللي محتاجها، والـ aliases، وأي إعداد بتعمله بإيدك كل مرة. حطهم في فولدر واحد (وفي git لو تعرفه) ومعاهم سكربت تسطيب.`, done: R`على حساب يوزر تاني أو جهاز تاني، تشغيلة واحدة لسكربت التسطيب بتخلي النافذة الجديدة زي بتاعتك بالظبط، وتشغيله تاني مبيكرّرش ولا سطر.`, ext: R`زوّد فحص لبرامجك (winget) ويسطّب الناقص، ونسخة لـ bash أو zsh لو بتشتغل على لينكس أو ماك، وخلّي السكربت يعمل باك أب للبروفايل القديم قبل ما يغيّره.`, sol: R`**هتشوف إيه:** فولدر [[dotfiles]] فيه البروفايل والمتغيرات وسكربت تسطيب. التسطيب بيضيف سطر واحد في البروفايل وبيكتب المتغيرات، والتشغيلة التانية بتقول «موجود قبل كده» لكل حاجة.

**التصميم اللي اخترته وليه:**
- **البروفايل في الريبو، و [[$PROFILE]] فيه سطر dot-source بس:** مش نسخة من الملف. كده أي تعديل تعمله في الريبو (و [[git pull]] على جهاز تاني) بيوصل لوحده من غير تسطيب تاني.
- **المتغيرات في [[env.json]]:** مفتاح وقيمة، والتسطيب بيكتب بس اللي قيمته مختلفة.
- **[[SupportsShouldProcess]]:** [[-WhatIf]] بيوريك هيعمل إيه على جهاز جديد قبل ما يعمل.
- **كل خطوة بتسأل «موجودة؟» قبل ما تعمل:** ده اللي بيخلي التشغيل التاني ميكرّرش سطر.

~~~text
dotfiles\
  profile.ps1    البروفايل الحقيقي
  env.json       متغيرات اليوزر الدايمة
  install.ps1    التسطيب
~~~

~~~powershell profile.ps1
# profile.ps1 (من dotfiles)
function mkcd([string]$Path) { New-Item -ItemType Directory $Path -Force | Out-Null; Set-Location $Path }
Set-Alias -Name g -Value git
~~~

~~~json env.json
{ "EDITOR": "code --wait", "DOTNET_CLI_TELEMETRY_OPTOUT": "1" }
~~~

~~~powershell install.ps1
# install.ps1: يركّب الـ dotfiles. بيتشغّل كذا مرة من غير ما يكرّر حاجة
[CmdletBinding(SupportsShouldProcess)]
param([string]$ProfilePath = $PROFILE, [ValidateSet('User', 'Process')][string]$EnvScope = 'User')
$src = Join-Path $PSScriptRoot 'profile.ps1'
$line = ". '$src'   # dotfiles"

# 1) البروفايل: سطر واحد بيعمل dot-source لملف الـ dotfiles (مش نسخة، فأي تعديل في الريبو يوصل لوحده)
$dir = Split-Path $ProfilePath
if (-not (Test-Path $dir)) { New-Item -ItemType Directory $dir -Force | Out-Null }
$cur = if (Test-Path $ProfilePath) { Get-Content $ProfilePath } else { @() }
if ($cur -contains $line) { "profile: موجود قبل كده ($ProfilePath)" }
elseif ($PSCmdlet.ShouldProcess($ProfilePath, 'add dot-source line')) { Add-Content $ProfilePath $line -Encoding utf8; "profile: اتضاف السطر ($ProfilePath)" }

# 2) متغيرات اليوزر الدايمة: بتتكتب بس لو قيمتها مختلفة
$vars = Get-Content (Join-Path $PSScriptRoot 'env.json') -Raw | ConvertFrom-Json
foreach ($p in $vars.PSObject.Properties) {
    $now = [Environment]::GetEnvironmentVariable($p.Name, $EnvScope)
    if ($now -eq $p.Value) { "env: $($p.Name) موجود قبل كده"; continue }
    if ($PSCmdlet.ShouldProcess("$EnvScope env $($p.Name)", "set to '$($p.Value)'")) {
        [Environment]::SetEnvironmentVariable($p.Name, $p.Value, $EnvScope)
        "env: $($p.Name) اتكتب (افتح نافذة جديدة عشان يبان)"
    }
}
~~~

**إزاي اتجرّب من غير ما ألمس جهاز التجربة:** البروفايل اتركّب في مسار تجربة ([[-ProfilePath]] جوه فولدر lab بدل [[$PROFILE]] الحقيقي)، والمتغيرات بـ [[-EnvScope Process]] (للعملية دي بس، مبيتكتبش في الريجستري). الـ scope الحقيقي [[User]] اتجرّب بـ [[-WhatIf]] بس.

~~~text الناتج: .\dotfiles\install.ps1 -ProfilePath $fakeProf -WhatIf (7.7 و 5.1)
What if: Performing the operation "Create Directory" on target "Destination: C:\Users\student\lab\home\Documents".
What if: Performing the operation "Create Directory" on target "Destination: C:\Users\student\lab\home\Documents\PowerShell".
What if: Performing the operation "add dot-source line" on target "C:\Users\student\lab\home\Documents\PowerShell\Microsoft.PowerShell_profile.ps1".
What if: Performing the operation "set to 'code --wait'" on target "User env EDITOR".
What if: Performing the operation "set to '1'" on target "User env DOTNET_CLI_TELEMETRY_OPTOUT".
~~~

~~~text الناتج: نفس الأمر من غير -WhatIf و بـ -EnvScope Process، مرتين ورا بعض
profile: اتضاف السطر (C:\Users\student\lab\home\Documents\PowerShell\Microsoft.PowerShell_profile.ps1)
env: EDITOR اتكتب (افتح نافذة جديدة عشان يبان)
env: DOTNET_CLI_TELEMETRY_OPTOUT اتكتب (افتح نافذة جديدة عشان يبان)

profile: موجود قبل كده (C:\Users\student\lab\home\Documents\PowerShell\Microsoft.PowerShell_profile.ps1)
env: EDITOR موجود قبل كده
env: DOTNET_CLI_TELEMETRY_OPTOUT موجود قبل كده
~~~

~~~text الناتج: الملف اللي اتعمل، ونافذة جديدة بتحمّله
. 'C:\Users\student\lab\dotfiles\profile.ps1'   # dotfiles
Function
git
~~~

و [[GetEnvironmentVariable('EDITOR', 'User')]] بعد كل ده لسه فاضي: الريجستري متلمسش.

**كل حتة مهمة:**
- **[[-WhatIf]] غطّى حتى [[New-Item]]:** لأن [[SupportsShouldProcess]] بيخلي [[$WhatIfPreference]] true جوه السكربت، فـ [[New-Item]] اتعمل WhatIf لوحده، و [[ShouldProcess]] بتاعنا اتسأل في السطرين التانيين.
- **[[$cur -contains $line]]:** بيقارن السطر كله بالظبط، فالتشغيل التاني ميضيفش نسخة تانية. لو حد عدّل السطر بإيده (مسافة زيادة)، هيضيف سطر جديد، ودي حدود الطريقة.
- **[[SetEnvironmentVariable(..., 'User')]]:** بيكتب في [[HKCU\Environment]] وبيبعت إشعار لويندوز، فالنوافذ اللي **هتتفتح** بعد كده تشوفه (اللي مفتوحة لأ، زي تمرين [[$env:]]). ده من التوثيق؛ في التجربة اتعمل بـ Process عشان ميتكتبش في جهاز التجربة.
- **[[$PSScriptRoot]]:** مسار فولدر السكربت، فـ [[install.ps1]] بيلاقي [[profile.ps1]] و [[env.json]] أيًا كان انت فين.

**خليه بتاعك:** حط الفولدر في git، وعلى جهاز جديد: [[git clone ... $HOME\dotfiles; & $HOME\dotfiles\install.ps1]]. وزوّد خطوة لـ 5.1 (سطر في بروفايلها بيعمل dot-source لنفس [[profile.ps1]]) وخطوة لإعدادات Windows Terminal.` },
      ],
      items: [
        {
          cmd: "$env:",
          title: "متغيرات البيئة",
          desc: R`متغيرات البيئة (environment variables) قيم بيشوفها أي برنامج بتشغّله، زي [[PATH]] (الفولدرات اللي ويندوز بيدوّر فيها على البرامج) و [[TEMP]] و [[USERPROFILE]]. في PowerShell بتقراها وتكتبها بـ [[$env:NAME]]، المقابل لـ [[$NAME]] في bash و [[%NAME%]] في CMD.

[[$env:PATH -split ';']] بيقسم الـ PATH عند كل [[;]] فيطبع كل فولدر في سطر (على ويندوز الفاصل [[;]] مش [[:]] زي لينكس). و [[$env:API_URL = "..."]] بيعمل متغير للنافذة دي وأي برنامج تشغّله منها، زي [[export]]، وبيروح لما تقفلها.

للحفظ الدائم السطر التالت: [[[Environment]::SetEnvironmentVariable(الاسم, القيمة, "User")]] بيكتبه لليوزر بتاعك (و [["Machine"]] لكل اليوزرز ومحتاج أدمن). الأقواس المربعة [[[Environment]]] اسم class من .NET، و [[::]] بتنادي method جواه. التغيير الدائم مش بيظهر في النافذة المفتوحة، افتح واحدة جديدة. و [[Get-ChildItem env:]] بيعرض كل المتغيرات، لأن [[env:]] في PowerShell درايف زي [[C:]].`,
          example: R`$env:PATH -split ';'
$env:API_URL = "http://localhost:3000"
[Environment]::SetEnvironmentVariable("API_URL", "http://localhost:3000", "User")
Get-ChildItem env:`,
          try: "اطبع PATH سطر سطر بأول أمر.",
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** لاقي الفولدرات المتكررة في PATH: [[$env:PATH -split ';' | Group-Object | Where-Object Count -gt 1 | Select-Object Count, Name]]، وبعدين اعرف PATH فيه كام فولدر أصلًا: [[($env:PATH -split ';').Count]].`, done: R`يا مفيش ناتج (PATH نضيف)، يا جدول فيه كل فولدر متكرر وعدد مراته، وعندك رقم بعدد الفولدرات كلها. و [[Group-Object]] مش بيفرّق كابيتال وسمول، فـ [[C:\Tools]] و [[c:\tools]] بيتعدّوا واحد.`, sol: R`~~~powershell
$env:PATH -split ';' | Group-Object | Where-Object Count -gt 1 | Select-Object Count, Name
($env:PATH -split ';').Count
~~~

~~~text الناتج (جهاز التجربة، 7.7 و 5.1؛ الأسامي اتغيّرت)
Count Name
----- ----
    2 C:\Users\student\AppData\Local\Programs\labtool\bin

27
~~~

**اقرا الناتج:** PATH فيه 27 فولدر، وواحد منهم مكتوب مرتين (برنامج ضاف نفسه في كل مرة اتسطّب). التكرار مش بيبوّظ حاجة، بس بيطوّل PATH وبيبطّأ البحث عن الأوامر شوية، وبيخلي الدنيا ملخبطة لما تيجي تشيل فولدر.

**[[Group-Object]] مش حساس لحالة الحروف (اتجرّب):**

~~~powershell
@('C:\Tools', 'c:\tools', 'C:\Other') | Group-Object | Select-Object Count, Name
~~~

~~~text الناتج (7.7؛ 5.1 نفس الأرقام بترتيب مختلف)
Count Name
----- ----
    1 C:\Other
    2 C:\Tools
~~~

ده صح على ويندوز لأن [[C:\Tools]] و [[c:\tools]] نفس الفولدر. بس [[C:\Tools]] و [[C:\Tools\]] (بشرطة في الآخر) بيتعدّوا اتنين؛ مشروع «دكتور PATH» بيحلها بـ [[TrimEnd('\')]].

**ليه [[-split ';']]:** PATH نص واحد طويل والفواصل [[;]]، و [[-split]] بيحوّله لستة فولدرات تقدر تعدّها وتجمّعها.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** اعمل [[$env:APP_MODE = 'test']] واتأكد إن البرامج اللي بتشغّلها من النافذة دي بتشوفه: [[pwsh -NoProfile -Command '$env:APP_MODE']] و [[cmd /c echo %APP_MODE%]]. وبعدين افتح نافذة جديدة من الـ Start واسأل تاني.`, done: R`الأمرين جوه نفس النافذة بيطبعوا [[test]] (اتجرّب في 7.7 و 5.1)، والنافذة الجديدة مبتطبعش حاجة، لأن [[$env:]] للجلسة دي واللي بيتولد منها بس.`, sol: R`~~~powershell
$env:APP_MODE = 'test'
pwsh -NoProfile -Command '$env:APP_MODE'
cmd /c echo %APP_MODE%
[Environment]::GetEnvironmentVariable('APP_MODE', 'User')
~~~

~~~text الناتج (7.7 و 5.1)
test
test

~~~

**ليه الاتنين شافوه:** أي برنامج بيتولد من النافذة دي (pwsh جديد أو cmd) بياخد نسخة من متغيراتها وقت ما بيتولد. و [[$env:]] بيغيّر متغيرات العملية الحالية بس.

**والنافذة الجديدة من Start مبتشوفوش** لأنها مش بنت النافذة دي: ويندوز بيبنيها من الإعدادات المحفوظة (الريجستري). والسطر الأخير بيأكد إن مفيش حاجة اتكتبت هناك: [[GetEnvironmentVariable(..., 'User')]] رجّع فاضي.

**الغلطة الشائعة:** تعمل [[$env:X = ...]] وتستنى VS Code أو برنامج مفتوح قبلها يشوفه. البرنامج اللي كان شغّال قبل التغيير معاه نسخته القديمة؛ لازم يتقفل ويتفتح من النافذة دي (أو تخلي المتغير دايم بـ [[SetEnvironmentVariable]]).` },
            { lvl: 'تحدي', t: R`**مسألة:** لاقي الفولدرات الميتة في PATH (مكتوبة بس مش موجودة على الديسك): [[$env:PATH -split ';' | Where-Object { $_ -and -not (Test-Path $_) }]]، ولكل واحد اعرف جاي منين: [[[Environment]::GetEnvironmentVariable('Path', 'User') -split ';']] و [[... 'Machine']].`, done: R`عندك لستة بالفولدرات الميتة (أو مفيش)، وجنب كل واحد User أو Machine: اللي في User تقدر تشيله بنفسك، واللي في Machine محتاج أدمن. وكله قراية من غير ما تغيّر حاجة.`, sol: R`~~~powershell
$user = [Environment]::GetEnvironmentVariable('Path', 'User') -split ';'
$mach = [Environment]::GetEnvironmentVariable('Path', 'Machine') -split ';'
$dead = $env:PATH -split ';' | Where-Object { $_ -and -not (Test-Path $_) }
foreach ($d in $dead) {
    $src = if ($d -in $user) { 'User' } elseif ($d -in $mach) { 'Machine' } else { 'Session' }
    '{0,-8} {1}' -f $src, $d
}
~~~

~~~text الناتج (7.7 و 5.1)
User     C:\Users\student\.dotnet\tools
~~~

وبعد [[$env:PATH += ';C:\nosuch']] للجلسة:

~~~text الناتج
User     C:\Users\student\.dotnet\tools
Session  C:\nosuch
~~~

**اقرا الناتج:** فولدر واحد ميت، وجاي من User: أداة اتسطّبت مرة وضافت فولدرها، والفولدر عمره ما اتعمل (أو اتمسح). ده تقدر تشيله بنفسك من غير أدمن. و [[C:\nosuch]] طلع Session لأنه مش في User ولا Machine: اتضاف للنافذة دي بس.

**كل حتة:**
- [[$_ -and]]: بيشيل المكان الفاضي (لو PATH فيه [[;;]])، لأن [[Test-Path '']] بيطلع error.
- [[Machine]] و [[User]]: PATH اللي بتشوفه في النافذة = Machine + User متلزّقين، فبنقرا كل واحد لوحده عشان نعرف المصدر.

**الغلطة الشائعة:** فولدر مكتوب في الريجستري بمتغير زي [[%USERPROFILE%\bin]] بيتقري من [[GetEnvironmentVariable]] زي ما هو (من غير ما يتفك)، فمش هيطابق المسار المفكوك في [[$env:PATH]] وهيطلع Session غلط. المشروع الصغير بيفكّه بـ [[[Environment]::ExpandEnvironmentVariables()]].` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[$env:PATH += 'C:\tools']] وبعدين [[($env:PATH -split ';')[-1] ]]. الفولدر الجديد مش بيشتغل؛ ليه؟ وصلّحه (التغيير للنافذة دي بس).`, done: R`آخر عنصر طلع آخر فولدر قديم ولازق فيه [[C:\tools]] من غير فاصل، فالاتنين بقوا مسار واحد غلط. والتصليح [[$env:PATH += ';C:\tools']]، وبعدها آخر عنصر [[C:\tools]] لوحده. وقفل النافذة بيرجّع كل حاجة.`, sol: R`~~~powershell
$env:PATH = 'C:\Windows\system32;C:\Windows'   # PATH تجربة قصير عشان الناتج يبان
$env:PATH += 'C:\tools'
($env:PATH -split ';')[-1]
$env:PATH = 'C:\Windows\system32;C:\Windows'
$env:PATH += ';C:\tools'
($env:PATH -split ';')[-1]
~~~

~~~text الناتج (7.7 و 5.1)
C:\WindowsC:\tools
C:\tools
~~~

**الباج:** [[+=]] على نص بيلزّق من غير أي فاصل، فآخر فولدر بقى [[C:\WindowsC:\tools]]: مسار مش موجود، والفولدرين الاتنين اتبوّظوا. التصليح [[;]] في أول النص المضاف.

**عشان تجرّب على PATH بتاعك من غير خوف:** احفظه الأول [[$save = $env:PATH]] وفي الآخر [[$env:PATH = $save]]، أو اقفل النافذة. التغيير ده للجلسة بس ومش بيلمس الإعدادات.

**الغلطة الشائعة التانية:** [[$env:PATH = 'C:\tools']] بـ [[=]] بدل [[+=]]: كده مسحت PATH كله في النافذة دي، وحتى [[notepad]] و [[git]] مش هيلاقيهم.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** اطبع [[$HOME]] و [[$env:USERPROFILE]] و [[$env:HOME]]، وقارنهم بـ [[$HOME -eq $env:USERPROFILE]].`, done: R`الأولانيين نفس المسار ([[True]] في 7 و 5.1)، و [[$env:HOME]] غالبًا فاضي على ويندوز (إلا لو أداة زي git عملته). فالسكربت اللي هيتشغّل على ويندوز ولينكس يستخدم [[$HOME]] مش [[$env:HOME]].`, sol: R`~~~powershell
"HOME=$HOME"
"USERPROFILE=$env:USERPROFILE"
"env:HOME=[$env:HOME]"
$HOME -eq $env:USERPROFILE
~~~

~~~text الناتج (7.7 و 5.1)
HOME=C:\Users\student
USERPROFILE=C:\Users\student
env:HOME=[]
True
~~~

**الفرق:** [[$HOME]] متغير PowerShell نفسه (من غير [[env:]])، وبيتحط على كل نظام: [[C:\Users\...]] على ويندوز و [[/home/...]] على لينكس. [[$env:USERPROFILE]] متغير ويندوز بس، و [[$env:HOME]] متغير لينكس وماك، وعلى ويندوز فاضي (القوسين [[[]]] اتحطوا عشان تشوف إنه فاضي فعلًا مش مسافة). بعض الأدوات (زي Git Bash) بتعمله لنفسها.

**القاعدة:** سكربت هيشتغل على أكتر من نظام يستخدم [[$HOME]] أو [[Join-Path $HOME 'x']].` },
            { lvl: 'تحدي', t: R`**ابني أداة صغيرة:** دالة [[Invoke-WithEnv]] بتاخد hashtable متغيرات وبلوك كود: تغيّر المتغيرات، وتشغّل البلوك، وترجّع كل متغير لقيمته القديمة **حتى لو البلوك وقع**. والمتغير اللي مكانش موجود أصلًا يتشال بعدها (مش يفضل فاضي). جرّبها بـ [[LAB_MODE]] (مش موجود) و [[TEMP]] (موجود)، ومرة والبلوك بيرمي خطأ.`, done: R`البرنامج اللي جوه البلوك شايف القيم الجديدة، وبعدها [[$env:LAB_MODE]] فاضي و [[TEMP]] رجع زي ما كان، وحتى بعد [[throw]] نفس الكلام، في 7 و 5.1.`, sol: R`~~~powershell withenv.ps1
function Invoke-WithEnv {
    param([hashtable]$Vars, [scriptblock]$Script)
    $saved = @{}
    foreach ($k in $Vars.Keys) { $saved[$k] = [Environment]::GetEnvironmentVariable($k) }
    try {
        foreach ($k in $Vars.Keys) { Set-Item "env:$k" $Vars[$k] }
        & $Script
    } finally {
        foreach ($k in $saved.Keys) {
            if ($null -eq $saved[$k]) { Remove-Item "env:$k" -ErrorAction SilentlyContinue }
            else { Set-Item "env:$k" $saved[$k] }
        }
    }
}
Invoke-WithEnv @{ LAB_MODE = 'sandbox'; TEMP = 'C:\lab\tmp' } { pwsh -NoProfile -File show-lab.ps1 }
"after: LAB_MODE=[$env:LAB_MODE] TEMP ends with Temp: $($env:TEMP -like '*Temp')"
try { Invoke-WithEnv @{ LAB_MODE = 'x' } { throw 'lab failed' } } catch { "caught: $_" }
"after error: LAB_MODE=[$env:LAB_MODE]"
~~~

و [[show-lab.ps1]] سطر واحد: [["child sees: $env:LAB_MODE $env:TEMP"]].

~~~text الناتج (7.7 و 5.1)
child sees: sandbox C:\lab\tmp
after: LAB_MODE=[] TEMP ends with Temp: True
caught: lab failed
after error: LAB_MODE=[]
~~~

**ليه كده:** القيم القديمة بتتحفظ **قبل** أي تغيير، و [[GetEnvironmentVariable]] بيرجّع [[$null]] للمتغير اللي مش موجود، فنفرّق بين «كان فاضي» و «مكانش موجود». و [[Set-Item "env:$k"]] عشان اسم المتغير جاي في متغير ([[$env:$k]] مينفعش). و [[finally]] بيرجّع حتى بعد [[throw]]، والخطأ نفسه بيطلع للي نادى (الـ [[catch]] برا مسكه).

الطفل اتنادى بـ [[-File]] مش [[-Command '"..."']]: في 5.1 علامات التنصيص جوه argument لبرنامج خارجي بتضيع، فاتجرّب الشكل التاني وطلع [[The term 'child' is not recognized]].

الغلطة الشائعة: ترجّع كل المتغيرات لنص فاضي [['']] بدل ما تشيل اللي مكانش موجود، فبرنامج بيفرّق بين «فاضي» و «مش موجود» يتصرف غلط.` },
          ],
          deep: {
            why: R`البرامج بتاخد إعدادات كتير من متغيرات البيئة: [[PATH]] اللي بيقرر أنهي node بيشتغل، و [[NODE_ENV]]، و [[JAVA_HOME]]. ولما برنامج «مش موجود» وهو متسطب، غالبًا المشكلة في الـ PATH.`,
            how: R`[[Env:]] في PowerShell زي drive كامل. [[$env:PATH]] بيقرا. [[ls Env:]] بيعرض كل المتغيرات. [[$env:MY_VAR = "value"]] بيضبط للجلسة الحالية بس.

الفرق المهم عن bash: التغيير بيأثر على نفس العملية وأي عملية بتشغّلها منها، بس مش على العمليات الشغالة بالفعل.

للتغيير الدائم: [[[System.Environment]::SetEnvironmentVariable("NAME", "value", "User")]] أو من System Properties.

وكمان: ملفات .env مش بتتقري لوحدها: التطبيق بيقراها (مكتبة dotenv أو [[node --env-file=.env]])، والشيل نفسه مش بيشوفها.`,
            when: "قراية NODE_ENV. ضبط متغيرات للجلسة. تمرير config لـ npm scripts.",
            mistakes: R`الخلط بين Machine وUser وProcess scope في SetEnvironmentVariable. User بيتحفظ بين الجلسات للمستخدم ده بس.

وتغيّر متغير لتجربة ([[$env:LOCALAPPDATA = ...]]) وتكمّل في نفس النافذة: أي برنامج بعدها بياخد القيمة المتغيّرة. غيّره جوه [[try/finally]] أو بـ [[Start-Process -Environment]] (7.4+) أو في عملية منفصلة. وقبل ما تحكم «البرنامج عمل كذا على جهازك»، اتأكد من نافذة جديدة هو عمل إيه وفين.`
          },
          teach: R`## الأول: متغير البيئة غير المتغير العادي

المتغير العادي في PowerShell ([[$x]]) بيعيش جوه PowerShell بس. **متغير البيئة** بيشوفه كل برنامج بتشغّله من النافذة دي: node و git و npm. المثال ٤ سطور: اقرا الـ PATH، اعمل متغير مؤقت، اعمل متغير دايم، اعرض الكل. اتشغّل على ويندوز 11 في PowerShell 7.6.

---

## ١. [[$env:PATH -split ';']]

### [[$env:PATH]]

[[$env:]] معناها «من متغيرات البيئة»، و [[PATH]] اسم المتغير: الفولدرات اللي ويندوز بيدوّر فيها لما تكتب اسم برنامج زي [[node]]. قيمته نص واحد طويل، والفولدرات بينهم [[;]].

### [[-split ';']]

[[-split]] بيقسم النص عند كل [[;]] ويطلّع لستة، كل عنصر في سطر:

~~~text الناتج (أول 6 من 23)
C:\Program Files\WindowsApps\Microsoft.PowerShell_7.6.6.0_x64__8wekyb3d8bbwe
C:\WINDOWS\system32
C:\WINDOWS
C:\WINDOWS\System32\Wbem
C:\WINDOWS\System32\WindowsPowerShell\v1.0\
C:\WINDOWS\System32\OpenSSH\
~~~

الترتيب مهم: لو برنامجين بنفس الاسم في فولدرين، اللي فوق بيكسب. وآخر عنصر طلع نص فاضي، لأن الـ PATH بيخلص بـ [[;]].

ولو كتبت [[-split ':']] زي لينكس:

~~~text الناتج
C
\Program Files\WindowsApps\Microsoft.PowerShell_7.6.6.0_x64__8wekyb3d8bbwe;C
\WINDOWS\system32;C
~~~

اتقسم عند الـ [[:]] اللي في [[C:]]. عشان كده ويندوز بيستخدم [[;]].

---

## ٢. [[$env:API_URL = "http://localhost:3000"]]

بيعمل متغير بيئة اسمه [[API_URL]] **للنافذة دي** وأي برنامج تشغّله منها:

~~~powershell
$env:API_URL
pwsh -NoProfile -c '$env:API_URL'
cmd /c "echo %API_URL%"
~~~

~~~text الناتج
http://localhost:3000
http://localhost:3000
http://localhost:3000
~~~

النافذة نفسها شافته، و pwsh جديد اتشغّل منها شافه، و cmd شافه كمان (بشكله [[%API_URL%]]). ولما تقفل النافذة بيروح.

---

## ٣. [[[Environment]::SetEnvironmentVariable("API_URL", "http://localhost:3000", "User")]]

نفكّه:

| الحتة | معناها |
|---|---|
| [[[Environment]]] | class من .NET (المكتبة اللي PowerShell مبني عليها). الأقواس المربعة = اسم نوع |
| [[::]] | نادي method تبع الـ class نفسه |
| [[SetEnvironmentVariable]] | اسم الـ method: احفظ متغير بيئة |
| [["API_URL"]] | الاسم |
| [["http://localhost:3000"]] | القيمة |
| [["User"]] | يتحفظ فين (تحت) |

| التالت | معناه |
|---|---|
| [["Process"]] | النافذة دي بس، زي السطر ٢ |
| [["User"]] | دايم لليوزر بتاعك، بيتحفظ في الـ registry |
| [["Machine"]] | دايم لكل اليوزرز، محتاج أدمن |

مشغّلتش السطر ده على الجهاز (بيكتب في إعدادات اليوزر). والمعروف من توثيق .NET: القيمة بتتحفظ، والنوافذ اللي هتتفتح **بعد كده** هي اللي هتشوفها، مش النافذة المفتوحة. ولقراية القيمة المحفوظة من غير ما تفتح نافذة جديدة: [[[Environment]::GetEnvironmentVariable("API_URL", "User")]] (جربته قبل الحفظ فرجع فاضي).

---

## ٤. [[Get-ChildItem env:]]

PowerShell بيعامل متغيرات البيئة كأنها **درايف** اسمه [[env:]]، زي [[C:]]. فـ [[Get-ChildItem]] اللي بيعرض الملفات يعرض المتغيرات:

~~~text الناتج (أول سطور من 89)
Name                           Value
----                           -----
ACSetupSvcPort                 23210
ALLUSERSPROFILE               C:\ProgramData
API_URL                        http://localhost:3000
APPDATA                        C:\Users\ali\AppData\Roaming
~~~

و [[API_URL]] اللي عملناه في سطر ٢ ظاهر وسطهم.

---

## ٥. حالة: متغير بيئة غيّرته لتجربة ووقع في أمر تاني

### العَرَض

سكربت تجربة كان عايز يعزل برنامج عن إعداداته الحقيقية، فغيّر [[$env:LOCALAPPDATA]] لفولدر مؤقت وشغّل البرنامج. بعدها، **في نفس النافذة**، اتشغّل [[python]]. مدير بايثون على ويندوز (الـ Python install manager) بيدوّر على النسخ المتسطّبة جوه [[%LOCALAPPDATA%\Python]]، فملقاش حاجة في الفولدر المؤقت، ونزّل نسخة كاملة جوه الفولدر المؤقت (أكتر من ١٠٠ ميجا)، والجهاز أصلًا عليه بايثون. (ده من الحالة الأصلية. هنا مش هنشغّل بايثون والمتغير متغيّر، عشان التنزيل مبيحصلش تاني.)

### ليه؟ المعمل

~~~powershell envleak.ps1
$real = $env:LOCALAPPDATA
$sandbox = Join-Path $PWD 'sandbox-appdata'
New-Item -ItemType Directory $sandbox -Force | Out-Null
$env:LOCALAPPDATA = $sandbox
"step 1 (lab app): " + (pwsh -NoProfile -Command '$env:LOCALAPPDATA')
"step 2 (later, other tool): " + (pwsh -NoProfile -Command '$env:LOCALAPPDATA')
"known folder API: " + (pwsh -NoProfile -Command '[Environment]::GetFolderPath(''LocalApplicationData'')')
$env:LOCALAPPDATA = $real
"after restore: " + (pwsh -NoProfile -Command '$env:LOCALAPPDATA')
~~~

~~~text الناتج (PowerShell 7.7، المسارات اتقصّرت)
step 1 (lab app): C:\lab\sandbox-appdata
step 2 (later, other tool): C:\lab\sandbox-appdata
known folder API: C:\Users\lab\AppData\Local
after restore: C:\Users\lab\AppData\Local
~~~

- كل برنامج بيتولد من النافذة **بياخد نسخة من بيئتها وقت ما اتولد**. فالخطوة ٢ (أداة تانية خالص) شافت الفولدر المؤقت زي الخطوة ١.
- التغيير عايش لحد ما ترجّعه أو تقفل النافذة. مفيش حاجة اسمها «للسطر ده بس» في [[$env:X = ...]].
- مش كل البرامج بتقرا المتغير: [[GetFolderPath]] بيسأل ويندوز عن المكان الحقيقي ومبيبصش على [[%LOCALAPPDATA%]]. فبرنامج يتعزل وبرنامج لأ، حسب هو بيقرا منين. ودي حاجة لازم تتأكد منها مش تفترضها.

### الفحص قبل الحكم

قبل ما تقول «نزّل نسخة على جهازك» أو «مسح إعداداتك»: اعرف **فين** بالظبط. افتح نافذة جديدة (بيئتها نضيفة) واسأل البرنامج نفسه ([[py list]] بيطبع النسخ المتسطّبة ومكانها)، و [[Get-ChildItem]] على الفولدر العادي والمؤقت، و [[Measure-Object Length -Sum]] على المؤقت يقولك اتكتب فيه كام.

### الحل: غيّر البيئة للعملية بس

~~~powershell
# ١) ارجع للقيمة القديمة حتى لو حصل خطأ في النص
$old = $env:LOCALAPPDATA
try {
    $env:LOCALAPPDATA = $sandbox
    pwsh -NoProfile -Command '$env:LOCALAPPDATA'
} finally { $env:LOCALAPPDATA = $old }

# ٢) PowerShell 7.4 وأحدث: البيئة للعملية الجديدة بس
Start-Process pwsh -ArgumentList '-NoProfile','-File','show-env.ps1' -Environment @{ LOCALAPPDATA = $sandbox } -Wait -NoNewWindow -RedirectStandardOutput child.txt
~~~

~~~text الناتج
C:\lab\sandbox-appdata              ← جوه try
child: C:\lab\sandbox-appdata       ← child.txt من show-env.ps1
parent still: C:\Users\lab\AppData\Local
~~~

- [[try { } finally { }]]: الـ [[finally]] بيتنفّذ دايمًا، حتى لو البرنامج وقع أو انت دست Ctrl+C، فالقيمة بترجع.
- [[Start-Process -Environment]]: hashtable بالمتغيرات اللي تتغيّر **للعملية دي بس**، والنافذة نفسها متتلمسش. موجود في 7.4 وأحدث بس؛ في 5.1 [[Get-Command Start-Process -Syntax]] مفيهوش [[-Environment]]، فاستخدم [[try/finally]] أو شغّل التجربة في [[pwsh -NoProfile -File lab.ps1]] منفصل وسيبه يخلص.
- في Git Bash: [[LOCALAPPDATA='C:\lab\sandbox' pwsh -NoProfile -Command '...']] (المتغير قبل الأمر على نفس السطر) = للأمر ده بس. والأمر اللي بعده بيشوف القيمة الأصلية (اتجرّب).

### وحاجة تانية من نفس التجربة: قيس بنفس الوحدة

البرنامج كان مكتوب فيه خط [[26]] نقطة، والقياس من صورة الشاشة طلع [[33]] بكسل، فاتقال «فيه عيب». الشاشة كانت على تكبير ١٢٥٪: [[26 × 1.25 = 32.5]] يعني حوالي ٣٣. القياس صح والبرنامج صح. قبل ما تقارن رقمين، اتأكد إنهم بنفس الوحدة (نقطة ولا بكسل، وقبل التكبير ولا بعده).

---

## نفس الحاجة في كل شيل

| | PowerShell | CMD | bash (لينكس والماك) |
|---|---|---|---|
| اقرا | [[$env:PATH]] | [[%PATH%]] | [[$PATH]] |
| مؤقت | [[$env:X = "v"]] | [[set X=v]] | [[export X=v]] |
| الفاصل في PATH | [[;]] | [[;]] | [[:]] |
| الكل | [[Get-ChildItem env:]] | [[set]] | [[env]] |

وعلى أوبونتو 24.04، [[echo "$PATH" | tr ":" "\n"]] طلع [[/usr/local/sbin]] و [[/usr/local/bin]] و [[/usr/sbin]] ... سطر سطر.

## الخلاصة

~~~text
$env:X = "..."                        النافذة دي وأي برنامج منها، ويروح لما تقفل
SetEnvironmentVariable(..., "User")   دايم، يبان في النوافذ الجديدة بس
PATH                                   مفصول بـ ; على ويندوز، والأول بيكسب
~~~`,
          lines: [
            "اعرض الـ PATH سطر لكل فولدر. على ويندوز الفاصل [[;]] مش [[:]].",
            "متغير للجلسة دي بس (زي export).",
            "متغير دائم لليوزر ده، يفضل بعد ما تقفل (User ممكن تبقى Machine للكل).",
            "كل متغيرات البيئة (زي env)."
          ],
          sol: R`[[$env:PATH -split ';']] بيطبع كل مسار في سطر، زي [[C:\Program Files\nodejs\]] و [[C:\Program Files\Git\cmd]] و [[C:\Users\ali\AppData\Roaming\npm]]. أول سطور هي اللي ليها الأولوية لما نفس البرنامج يبقى موجود في أكتر من مكان.

لو آخر سطر طالع فاضي ده عادي، معناه إن الـ PATH بيخلص بـ [[;]]. ولو طلعلك كله في سطر واحد طويل، يبقى كتبت [[-split ':']] زي لينكس: في ويندوز الفاصل [[;]] لأن [[:]] جزء من [[C:\]]. (جربتها على لينكس بـ [[:]] وطلع [[/tmp/...]] و [[/root/.local/bin]] ... سطر سطر).`
        },
        {
          cmd: "المتغيرات",
          title: "خزّن أي حاجة",
          desc: R`المتغير اسم بيبدأ بـ [[$]] بتحط فيه أي حاجة بـ [[=]] وتستخدمها بعدين. ومش محتاج تقول نوعه. الفرق الكبير عن bash: المتغير بيشيل objects كاملة مش نص، فـ [[$files = Get-ChildItem]] بيخزن الملفات نفسها بكل خصائصها، و [[$files.Count]] عددهم، و [[$files[0].Name]] اسم أول واحد.

[[@( )]] بيعمل array (لستة) بعناصر مفصولة بفواصل: [[@("web", "api")]]. و [[@{ }]] بيعمل hashtable: مفاتيح وقيم، كل مفتاح [[=]] قيمته، وبينهم [[;]] لو على نفس السطر. وتقرا القيمة بالنقطة [[$user.name]] أو بالأقواس [[$user["name"]]].

أسامي المتغيرات مش بتفرّق بين الكابيتال والسمول ([[$Name]] هي [[$name]]). وفيه أسامي محجوزة متستخدمهاش: [[$_]] و [[$args]] و [[$input]] و [[$home]]. وشرح الأنواع والتحويل بينها في درس «المتغيرات والأنواع» في المستوى التالت.`,
          example: R`$files = Get-ChildItem
$files.Count
$user = @{ name = "Ali"; role = "dev" }
$user.name`,
          try: "خزّن Get-Process في متغير واعرف عدد العمليات.",
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** [[$files = Get-ChildItem $HOME -File]]، واطبع عددهم واسم أكبر واحد: [[($files | Sort-Object Length -Descending)[0].Name]].`, done: R`بيطلع رقم واسم ملف، ولو فتحت فولدر اليوزر في Explorer ورتّبت بالحجم، أكبر ملف هو نفسه.`, sol: R`~~~powershell
$files = Get-ChildItem $HOME -File
$files.Count
($files | Sort-Object Length -Descending)[0].Name
~~~

~~~text الناتج على فولدر تجربة فيه ٤ ملفات (7.7 و 5.1)
4
big.log
~~~

وعلى فولدر اليوزر في جهاز التجربة: [[69]] ملف (الأسامي مش معروضة هنا لأنها بيانات شخصية).

**كل حتة:**
- [[-File]]: الملفات بس من غير الفولدرات. من غيره [[Count]] بيعدّ Desktop و Documents كمان.
- [[$files]] اتاخد مرة واحدة، والسطرين اللي بعده بيشتغلوا عليه من غير ما يقروا الديسك تاني.
- [[(...)[0]]]: الأقواس بتخلّص الترتيب الأول، و [[[0]]] بياخد أول عنصر (الأكبر).

**الغلطة الشائعة:** لو الفولدر فاضي [[$files]] بيبقى [[$null]] و [[[0]]] بيطلع error [[Cannot index into a null array]]. في سكربت حقيقي: [[if ($files) { ... }]].` },
            { lvl: 'تطبيق', t: R`**مسألة:** [[$cfg = @{ port = 3000; env = 'dev' }]]، وغيّر البورت لـ 8080، وزوّد مفتاح جديد بـ [[$cfg.debug = $true]]، واطبع [[$cfg.Count]] و [[$cfg.port]] و [[$cfg["env"] ]].`, done: R`[[$cfg.Count]] بيطلع 3، و [[$cfg.port]] بيطلع 8080، والطريقتين (النقطة والأقواس) بيرجّعوا dev لنفس المفتاح.`, sol: R`~~~powershell
$cfg = @{ port = 3000; env = 'dev' }
$cfg.port = 8080
$cfg.debug = $true
$cfg.Count
$cfg.port
$cfg["env"]
$cfg.env
~~~

~~~text الناتج (7.7 و 5.1)
3
8080
dev
dev
~~~

**ليه كده:** الـ hashtable مفاتيح وقيم. [[$cfg.port = 8080]] بيغيّر قيمة مفتاح موجود، و [[$cfg.debug = $true]] بيعمل مفتاح جديد لأنه مكانش موجود، فالعدد بقى 3. والنقطة والأقواس نفس الحاجة، بس الأقواس لازمة لو اسم المفتاح فيه مسافة أو جاي من متغير ([[$cfg[$key] ]]).

**الغلطة الشائعة:** تكتب [[$cfg.Port]] بحرف كبير وتفتكر إنه مفتاح تاني. الـ hashtable في PowerShell مش حساس لحالة الحروف، فهو نفس [[port]].` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** اثبت إن المتغير بيشيل لقطة مش أمر: في فولدر تجارب [[$before = Get-ChildItem]]، اعمل ملف جديد، [[$after = Get-ChildItem]]، وقارن العددين. وبعدين [[$p = Get-Process -Id $PID]] واطبع [[$p.WorkingSet64]]، واعمل حاجة تاكل رام ([[$big = 1..300000 | ForEach-Object { "x$_" }]]) واطبعه تاني، وبعدين [[$p.Refresh()]] واطبعه.`, done: R`[[$before.Count]] فضل زي ما هو و [[$after.Count]] زاد واحد. و [[$p.WorkingSet64]] بيطلع نفس الرقم بالظبط بعد الحاجة التقيلة، ومبيتغيرش غير بعد [[$p.Refresh()]] (اتجرّب في 7.7 و 5.1): الـ object اتاخد مرة واحدة ومش بيسأل تاني لوحده.`, sol: R`~~~powershell
Set-Content a.txt 1; Set-Content b.txt 2
$before = Get-ChildItem
Set-Content c.txt 3
$after = Get-ChildItem
"before $($before.Count) after $($after.Count)"

$p = Get-Process -Id $PID
$w1 = $p.WorkingSet64
$big = 1..300000 | ForEach-Object { "x$_" }
$w2 = $p.WorkingSet64
$p.Refresh()
$w3 = $p.WorkingSet64
'{0:N0}' -f $w1; '{0:N0}' -f $w2; '{0:N0}' -f $w3
~~~

~~~text الناتج (7.7)
before 2 after 3
155,914,240
155,914,240
185,257,984
~~~

وفي 5.1: [[144,207,872]] مرتين وبعد [[Refresh()]] [[144,367,616]] (زاد أقل بكتير، بس برضه متغيّرش غير بعد Refresh).

**ليه:** [[$before]] اتملى بالملفات اللي كانت موجودة ساعتها، ومش هيتغيّر لوحده لما ملف يتضاف. نفس الكلام في [[$p]]: الـ object ده صورة من العملية لحظة [[Get-Process]]، فـ [[WorkingSet64]] فضل نفس الرقم بالظبط حتى بعد ما السطر التقيل أكل حوالي ٣٠ ميجا. [[Refresh()]] بيخليه يسأل ويندوز تاني.

**الغلطة الشائعة:** سكربت مراقبة بيعمل [[$p = Get-Process ...]] مرة واحدة برّه الـ loop وبيطبع [[$p.CPU]] كل ثانية، فالرقم ثابت. الحل [[Get-Process]] جوه الـ loop أو [[$p.Refresh()]] كل لفّة.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[$my-var = 5]]. اقرا الرسالة، وسمّي المتغير صح.`, done: R`الرسالة فيها [[Unexpected token '-var' in expression or statement.]]: الـ [[-]] بتتقرا علامة طرح. والاسم الصح [[$myVar = 5]] (أو [[$my_var]])، و [[$myVar]] بيطبع [[5]]، في 7 و 5.1.`, sol: R`~~~powershell
$my-var = 5
~~~

~~~text الناتج (7.7)
ParserError:
Line |
   1 |  $my-var = 5
     |     ~~~~
     | Unexpected token '-var' in expression or statement.
~~~

5.1 بيطلع نفس الرسالة ومعاها سطر زيادة: [[The assignment expression is not valid. The input to an assignment operator must be an object that is able to accept assignments]].

**التصليح:**

~~~powershell
$myVar = 5
$myVar
~~~

~~~text الناتج
5
~~~

**ليه:** اسم المتغير حروف وأرقام و [[_]] بس. أول ما PowerShell يقابل [[-]] بيقف ويفتكر إن [[$my]] متغير و [[-var]] حاجة تانية (طرح أو parameter)، فالسطر ملوش معنى. والـ [[~~~~]] تحت [[-var]] بتشاورلك على المكان بالظبط.

لو مضطر لاسم فيه شرطة (مش محتاج غالبًا): [[$__{my-var} = 5]].` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[Get-Command -Noun Variable]] لاقي الأمر اللي بيمسح متغير، واتأكد إن [[$cfg]] اتمسح فعلًا بـ [[Test-Path variable:cfg]] قبل وبعد.`, done: R`لقيت [[Remove-Variable]] (جنب [[Get-Variable]] و [[New-Variable]] و [[Set-Variable]] و [[Clear-Variable]])، و [[Test-Path variable:cfg]] رجّع [[True]] قبل و [[False]] بعد [[Remove-Variable cfg]] (من غير [[$]]).`, sol: R`~~~powershell
Get-Command -Noun Variable | Select-Object CommandType, Name
$cfg = 1
Test-Path variable:cfg
Remove-Variable cfg
Test-Path variable:cfg
~~~

~~~text الناتج (7.7 و 5.1)
CommandType Name
----------- ----
     Cmdlet Clear-Variable
     Cmdlet Get-Variable
     Cmdlet New-Variable
     Cmdlet Remove-Variable
     Cmdlet Set-Variable
True
False
~~~

**ليه [[Remove-Variable cfg]] من غير [[$]]:** الأمر عايز **اسم** المتغير. لو كتبت [[Remove-Variable $cfg]]، PowerShell هيحط القيمة ([[1]]) مكان الاسم ويدوّر على متغير اسمه 1.

**الفرق بين [[Clear-Variable]] و [[Remove-Variable]]:** الأول بيفضّي القيمة والمتغير لسه موجود ([[Test-Path]] بيرجّع True)، والتاني بيشيله خالص. و [[variable:]] drive زي [[C:]] بس فيه المتغيرات، فـ [[Test-Path]] بيشتغل عليه.` },
          ],
          deep: {
            why: "المتغيرات في PowerShell مش زي bash: بيها أنواع، وبتتعامل مع objects مش نص بس.",
            how: R`المتغيرات بتبدأ بـ [[$]]. مش محتاج declare. PowerShell بيحدد النوع لوحده من القيمة.

[[$num = 5]] رقم. [[$str = "text"]] نص. [[$arr = @(1, 2, 3)]] array. [[$hash = @{key="value"}]] hashtable (dictionary).

[[$arr[0]]] أول عنصر. [[$hash["key"]]] أو [[$hash.key]] وصول لقيمة.

وتقدر تحدد النوع صراحة: [[[int]$var = "5"]] بيحوّل النص لرقم.

أرقام مع وحدات: [[2GB]]، [[1MB]]، [[500KB]] بتعمل الحسبة تلقائيًا.`,
            when: R`أي حاجة هتستخدمها أكتر من مرة: ناتج أمر بطيء متشغّلهوش مرتين، أو مسار طويل، أو لستة سيرفرات. وفي الترمنال كمان مش بس في السكربتات.`,
            mistakes: "الخلط بين hashtable [[$h.key]] وobject property. الاتنين بنفس الكتابة في بعض الأحيان بس مختلفين."
          },
          teach: R`## الأول: المتغير صندوق باسم

بتحط فيه حاجة بـ [[=]]، وترجعلها باسمه. المثال جزئين: متغير شايل ناتج أمر، ومتغير شايل hashtable. اتشغّل على ويندوز 11 في PowerShell 7.6، في فولدر تجربة فيه فولدر [[src]] و ٣ ملفات.

---

## ١. [[$files = Get-ChildItem]]

| الحتة | معناها |
|---|---|
| [[$]] | أي متغير بيبدأ بيها |
| [[files]] | الاسم، انت بتختاره |
| [[=]] | حط اللي على اليمين في اللي على الشمال |
| [[Get-ChildItem]] | الأمر اللي ناتجه هيتخزن (درس Get-ChildItem) |

الأمر بيتنفّذ مرة واحدة ومبيطبعش حاجة: الناتج راح للمتغير. والمهم: اللي اتخزن **objects** مش نص. بص:

~~~powershell
$files[0].Name
$files[0].GetType().Name
$files[1].GetType().Name
$files.GetType().Name
~~~

~~~text الناتج
src
DirectoryInfo
FileInfo
Object[]
~~~

- [[$files[0]]]: أول عنصر. العد بيبدأ من **0** مش 1.
- [[.Name]]: خانة الاسم بتاعته.
- [[.GetType().Name]]: نوعه. أول واحد [[DirectoryInfo]] (فولدر)، والتاني [[FileInfo]] (ملف)، والمتغير كله [[Object[]]] يعني array (لستة) من objects.

يعني كل عنصر فيه كل حاجة عن الملف (الحجم، التاريخ، الامتداد) تقدر تقراها من غير ما تشغّل الأمر تاني.

## ٢. [[$files.Count]]

~~~text الناتج
4
~~~

[[.Count]] عدد العناصر: فولدر و ٣ ملفات.

---

## ٣. [[$user = @{ name = "Ali"; role = "dev" }]]

### [[@{ }]]: hashtable

لستة **مفاتيح وقيم**. كل مفتاح [[=]] قيمته، و [[;]] بين كل زوج والتاني لأنهم على نفس السطر (لو كل واحد في سطر مش محتاج [[;]]).

~~~text مفتاح   =  قيمة
name    =  "Ali"
role    =  "dev"
~~~

و [[$user]] لوحده بيعرضه كده:

~~~text الناتج
Name                           Value
----                           -----
name                           Ali
role                           dev
~~~

## ٤. [[$user.name]]

بتقرا القيمة بالنقطة واسم المفتاح:

~~~text الناتج
Ali
~~~

وفيه طريقة تانية بالأقواس المربعة: [[$user["role"]]] رجعت [[dev]]. والأقواس مفيدة لو اسم المفتاح جوه متغير أو فيه مسافة.

---

## array و hashtable

| | array | hashtable |
|---|---|---|
| تعمله | [[@("web", "api")]] | [[@{ name = "Ali" }]] |
| تقرا | بالرقم: [[$a[0]]] | بالمفتاح: [[$h.name]] |
| نوعه | [[Object[]]] | [[Hashtable]] |

## حاجتين تانيين

- الأسامي مش بتفرّق بين كابيتال وسمول: عملت [[$Name = "x"]] و [[$name]] رجّع [[x]].
- المتغير **صورة ثابتة**: [[$p = Get-Process]] وبعدين [[$p.Count]] رجّع [[509]]، والرقم ده مش هيتغير لو فتحت برامج، لحد ما تشغّل Get-Process تاني.

---

## مقارنة بـ bash

| | PowerShell | bash |
|---|---|---|
| تعريف | [[$x = 5]] (مسافات عادي) | [[x=5]] (من غير مسافات ومن غير $) |
| قراية | [[$x]] | [[$x]] |
| ناتج أمر | [[$f = Get-ChildItem]] = objects | [[f=$(ls)]] = نص |

## ٥. المتغيرات بالأوامر: [[New-Variable]] وأخواتها

[[$x = 1]] كفاية في ٩٩٪ من الوقت. الأوامر دي للحالات اللي محتاجة أكتر: متغير متتغيّرش قيمته، أو اسم متغير جاي في نص، أو تمسح متغير خالص.

~~~powershell
New-Variable -Name Limit -Value 10 -Option ReadOnly -Description 'max items'
$Limit
try { $Limit = 20 } catch { $_.Exception.Message }
Set-Variable -Name Limit -Value 20 -Force
$Limit
Get-Variable Limit | Select-Object Name, Value, Options | Format-Table -AutoSize | Out-String -Stream | Where-Object { $_ }
Get-Variable -Name Lim* -ValueOnly
Clear-Variable Limit -Force
"[$Limit]"
Remove-Variable Limit -Force
Test-Path variable:Limit
New-Variable Port -Value 80 -Option Constant
try { Remove-Variable Port -Force -ErrorAction Stop } catch { $_.Exception.Message }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
10
Cannot overwrite variable Limit because it is read-only or constant.
20
Name  Value  Options
----  -----  -------
Limit    20 ReadOnly
20
[]
False
Cannot remove variable Port because it is constant or read-only. If the variable is read-only, try the operation again specifying the Force option.
~~~

| الأمر | بيعمل إيه | اللي حصل |
|---|---|---|
| [[New-Variable -Option ReadOnly]] | متغير جديد بخيارات: [[ReadOnly]] متتغيّرش بالـ [[=]] | [[$Limit = 20]] اترفضت |
| [[Set-Variable -Force]] | يغيّر القيمة، و [[-Force]] بيعدّي الـ [[ReadOnly]] | بقى [[20]] |
| [[Get-Variable]] | المتغير كـ object (اسمه وقيمته وخياراته)، وبـ [[-ValueOnly]] القيمة بس. بيقبل [[*]] | [[Lim*]] لقى [[Limit]] |
| [[Clear-Variable]] | يفضّي القيمة ([[$null]]) والمتغير لسه موجود | [[[]]] فاضي |
| [[Remove-Variable]] | يمسح المتغير نفسه | [[Test-Path variable:Limit]] بقى [[False]] |
| [[-Option Constant]] | مينفعش يتغيّر ولا يتمسح حتى بـ [[-Force]]، لحد ما الجلسة تقفل | آخر سطر |

[[variable:]] درايف زي [[env:]]: [[Get-ChildItem variable:]] بيعرض كل المتغيرات اللي في الجلسة.

## الخلاصة

~~~text
$name = ...     خزّن (ناتج أمر بيتخزن objects كاملة)
$arr[0]         أول عنصر، والعد من 0
@{ k = v }      hashtable، وتقرا بـ $h.k
.Count          العدد
~~~`,
          lines: [
            R`[[Get-ChildItem]] بيرجّع object لكل ملف وفولدر، و [[=]] بتحفظهم كلهم في [[$files]] بدل ما يتطبعوا. دلوقتي تقدر تستخدمهم كذا مرة من غير ما تقرا الديسك تاني. خلي بالك إن المتغير صورة من لحظة الحفظ: لو ضفت ملف بعدها مش هيظهر فيه.`,
            R`[[.Count]] بتقولك عدد العناصر اللي في المتغير. ولو الفولدر فيه ملف واحد بس، [[$files]] بيبقى object واحد مش array، بس [[.Count]] بترجّع 1 برضه، ولو الفولدر فاضي بترجّع 0 (جربت الحالتين في 5.1 و 7.6).`,
            R`[[@{ }]] بيعمل hashtable: كل زوج مفتاح = قيمة، و [[;]] بتفصل بينهم على نفس السطر. هنا [[$user]] فيه مفتاحين: name قيمته Ali، و role قيمته dev. الشكل ده هتشوفه كتير في الإعدادات والـ splatting.`,
            R`النقطة بتقرا قيمة المفتاح: [[$user.name]] بترجّع Ali، زي [[$user["name"]]] بالظبط. المفاتيح مش بتفرّق كابيتال من سمول، و [[$user.age]] (مفتاح مش موجود) بترجّع فاضي من غير error، فغلطة في اسم المفتاح مش هتنبّهك.`,
          ],
          sol: R`[[$p = Get-Process]] وبعدين [[$p.Count]] بيرجع رقم زي [[250]] (عندي على ويندوز 11 طلع [[489]] في 7.6 و 5.1، والرقم بيختلف حسب البرامج المفتوحة). و [[$p.GetType().Name]] بيرجع Object[] (array)، يعني المتغير شايل array من objects كاملة، مش نص.

الرقم بيتغير كل شوية لأن العمليات بتفتح وتقفل، و [[$p]] صورة ثابتة من لحظة ما خزنته. لو عايز أحدث رقم لازم تشغّل Get-Process تاني. ولو عملت [[$p.Count]] على حاجة رجعت object واحد بس، PowerShell 7 برضه هيرجع 1، مش فاضي.`
        },
        {
          cmd: "$PROFILE",
          title: "اختصاراتك الشخصية",
          desc: "زي .bashrc. أول سطر بيعمله لو مش موجود بس (من غير الشرط، [[-Force]] كانت هتمسح اللي فيه). حط فيه functions و aliases، و [[. $PROFILE]] يفعّله. اختار أسامي مش مستخدمة: [[gc]] و [[gl]] و [[gp]] مثلًا aliases جاهزة لـ Get-Content و Get-Location و Get-ItemProperty، فمتنفعش لـ git commit و git log و git push.",
          example: R`if (-not (Test-Path $PROFILE)) { New-Item $PROFILE -Force }
notepad $PROFILE
function gst { git status }
Set-Alias ll Get-ChildItem
. $PROFILE`,
          try: "اعمل function اسمها dev بتعمل [[npm run dev]] وحطها في البروفايل. اعرف الأول لو الاسم مستخدم بـ [[Get-Command dev]].",
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** [[$PROFILE | Select-Object *]] في pwsh وفي powershell.`, done: R`كل واحد بيطبع ٤ مسارات (AllUsersAllHosts و AllUsersCurrentHost و CurrentUserAllHosts و CurrentUserCurrentHost) وسطر [[Length]] زيادة لأن [[$PROFILE]] نص. وبتاع 7 في فولدر [[Documents\PowerShell]] وبتاع 5.1 في [[Documents\WindowsPowerShell]] (ممكن جوه OneDrive)، يعني كل نسخة ليها بروفايل منفصل.`, sol: R`~~~powershell
$PROFILE | Select-Object *
~~~

~~~text الناتج في pwsh 7.7 (مسطّب من Microsoft Store؛ المسار اتغيّر)
AllUsersAllHosts       : C:\Program Files\WindowsApps\Microsoft.PowerShell_7.7.1.0_x64__8wekyb3d8bbwe\profile.ps1
AllUsersCurrentHost    : C:\Program Files\WindowsApps\Microsoft.PowerShell_7.7.1.0_x64__8wekyb3d8bbwe\Microsoft.PowerShell_profile.ps1
CurrentUserAllHosts    : C:\Users\student\OneDrive\Documents\PowerShell\profile.ps1
CurrentUserCurrentHost : C:\Users\student\OneDrive\Documents\PowerShell\Microsoft.PowerShell_profile.ps1
Length                 : 79
~~~

~~~text الناتج في powershell 5.1
AllUsersAllHosts       : C:\Windows\System32\WindowsPowerShell\v1.0\profile.ps1
AllUsersCurrentHost    : C:\Windows\System32\WindowsPowerShell\v1.0\Microsoft.PowerShell_profile.ps1
CurrentUserAllHosts    : C:\Users\student\OneDrive\Documents\WindowsPowerShell\profile.ps1
CurrentUserCurrentHost : C:\Users\student\OneDrive\Documents\WindowsPowerShell\Microsoft.PowerShell_profile.ps1
Length                 : 86
~~~

**اقرا الناتج:**
- **AllUsers** لكل اليوزرز (محتاج أدمن عشان تكتب فيه)، و **CurrentUser** ليك انت. **AllHosts** بيتحمّل في أي برنامج بيشغّل PowerShell (زي VS Code)، و **CurrentHost** في الكونسول ده بس.
- [[$PROFILE]] لوحده = CurrentUserCurrentHost، وده اللي هتستخدمه غالبًا.
- **[[Length]]:** [[$PROFILE]] في الحقيقة نص (المسار)، والتلات خصايص التانية متلزّقة فيه. [[Select-Object *]] بيعرض كل خصايص النص، ومنها طوله.
- **OneDrive:** فولدر Documents على جهاز التجربة متنقل لـ OneDrive، فالبروفايل بيتزامن بين أجهزتك. ده كويس، بس لو OneDrive وقف، البروفايل ممكن ميبقاش موجود.
- 7 في [[Documents\PowerShell]] و 5.1 في [[Documents\WindowsPowerShell]]: ملفين منفصلين.` },
            { lvl: 'تطبيق', t: R`**ابني:** اتأكد إن الاسم فاضي بـ [[Get-Command mkcd -ErrorAction SilentlyContinue]]، وبعدين زوّد في البروفايل [[function mkcd { New-Item -ItemType Directory $args[0] -Force | Out-Null; Set-Location $args[0] }]].`, done: R`في نافذة جديدة [[mkcd demo]] بيعمل الفولدر ويدخله، و [[(Get-Command mkcd).CommandType]] بيقول [[Function]]، و [[pwsh -NoProfile -Command 'Get-Command mkcd']] بيطلع error لأن البروفايل متحمّلش هناك.`, sol: R`~~~powershell
Get-Command mkcd -ErrorAction SilentlyContinue   # مفيش ناتج = الاسم فاضي
~~~

السطر اللي بيتضاف للبروفايل ([[notepad $PROFILE]]، وأول مرة اعمل الملف بـ [[New-Item -ItemType File $PROFILE -Force]]):

~~~powershell Microsoft.PowerShell_profile.ps1
function mkcd { New-Item -ItemType Directory $args[0] -Force | Out-Null; Set-Location $args[0] }
~~~

**اتجرّب من غير ما ألمس البروفايل الحقيقي:** نفس السطر في [[lab-profile.ps1]]، ونافذة جديدة بتحمّله بـ dot-source (ده بالظبط اللي PowerShell بيعمله مع البروفايل وهو بيفتح):

~~~powershell
pwsh -NoProfile -Command ". .\lab-profile.ps1; mkcd demo; (Get-Location).Path; (Get-Command mkcd).CommandType"
pwsh -NoProfile -Command 'Get-Command mkcd'
~~~

~~~text الناتج (7.7؛ 5.1 نفس الكلام)
C:\Users\student\lab\demo
Function
Get-Command: The term 'mkcd' is not recognized as a name of a cmdlet, function, script file, or executable program.
~~~

**كل حتة:**
- [[$args[0]]]: أول كلمة بعد اسم الفانكشن ([[demo]]).
- [[-Force]]: لو الفولدر موجود مبيطلعش error، فـ [[mkcd]] بتشتغل للفولدر الموجود والجديد.
- [[| Out-Null]]: [[New-Item]] بيطبع سطر عن الفولدر، ومش محتاجينه.
- آخر سطر: [[-NoProfile]] = من غير بروفايل، فـ [[mkcd]] مش موجودة. ده بيأكد إنها جاية من البروفايل مش من PowerShell.

**الغلطة الشائعة:** تعدّل البروفايل وتجرّب في نفس النافذة. البروفايل بيتقري مرة واحدة وهي بتفتح؛ افتح نافذة جديدة أو [[. $PROFILE]].` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** خلّي بروفايل واحد يشتغل في النسختين: في بروفايل 5.1 سطر واحد بس بيعمل dot-source لبروفايل 7 ([[. "مسار بروفايل 7"]]، والمسار من [[$PROFILE]] جوه pwsh)، وجوه بروفايل 7 حط أي حاجة خاصة بـ 7 (زي [[$PSStyle]]) جوه [[if ($PSVersionTable.PSVersion.Major -ge 7) { }]].`, done: R`فتح [[powershell]] بيحمّل فانكشنزك من غير ولا سطر أحمر، و [[Get-Command mkcd]] شغال في الاتنين. و [[(Measure-Command { pwsh -c exit }).TotalMilliseconds]] ناقص نفس السطر بـ [[-NoProfile]] بيقولك البروفايل بياخد كام ملي ثانية.`, sol: R`~~~powershell Documents\PowerShell\Microsoft.PowerShell_profile.ps1
# بروفايل 7: المشترك + الخاص بـ 7 جوه if
function mkcd { New-Item -ItemType Directory $args[0] -Force | Out-Null; Set-Location $args[0] }
if ($PSVersionTable.PSVersion.Major -ge 7) {
    $PSStyle.FileInfo.Directory = "$__bte[34;1m"
}
~~~

~~~powershell Documents\WindowsPowerShell\Microsoft.PowerShell_profile.ps1
. "$HOME\Documents\PowerShell\Microsoft.PowerShell_profile.ps1"
~~~

(لو Documents عندك في OneDrive، خد المسار بالظبط من [[$PROFILE]] جوه pwsh.)

**اتجرّب بنسختين lab (profile7.ps1 و profile51.ps1 اللي فيه سطر الـ dot-source بس):**

~~~text الناتج
> powershell -NoProfile -Command ". .\profile51.ps1; (Get-Command mkcd).CommandType; 'ok 5.1'"
Function
ok 5.1
> pwsh -NoProfile -Command ". .\profile7.ps1; (Get-Command mkcd).CommandType; 'ok 7'"
Function
ok 7
~~~

**ليه الـ [[if]] لازم (اتجرّب من غيرها في 5.1):**

~~~text الناتج
The property 'Directory' cannot be found on this object. Verify that the property exists and can be set.
+ $PSStyle.FileInfo.Directory = "$__bte[34;1m"
    + FullyQualifiedErrorId : PropertyNotFound
~~~

[[$PSStyle]] مش موجود في 5.1، والرسالة دي كانت هتظهر حمرا في كل نافذة 5.1. وكمان [[$__bte]] (رمز ESC) مش مفهوم في 5.1؛ جوه الـ [[if]] السطر عمره ما بيتنفّذ هناك.

**وقت التحميل:**

~~~text الناتج (Measure-Command على pwsh -c بالبروفايل ومن غيره)
with 364 ms, without 289 ms
~~~

يعني البروفايل ده بياخد حوالي 75 ملي ثانية. الأرقام بتتغيّر من تشغيلة للتانية، فقيس ٣ مرات. ولما البروفايل يكبر (موديولات زي posh-git أو oh-my-posh) الرقم ده بيطلع لثانية أو أكتر، وساعتها تعرف مين التقيل.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** بروفايل فيه [[Set-Location D:\projects]] والفولدر مش موجود على جهاز تاني. جرّبه من غير ما تلمس بروفايلك: اكتب السطر في [[fake-profile.ps1]] وشغّله بـ [[. .\fake-profile.ps1]]، وصلّحه بحيث ميطلعش أحمر على أي جهاز.`, done: R`النسخة البايظة بتطلع [[Cannot find path 'D:\projects' because it does not exist.]] (ده اللي هيظهر في كل نافذة جديدة). والمتصلّحة [[if (Test-Path D:\projects) { Set-Location D:\projects }]] بتشتغل ساكتة على الجهازين.`, sol: R`~~~powershell
Set-Content fake-profile.ps1 'Set-Location D:\projects'
. .\fake-profile.ps1
~~~

~~~text الناتج (7.7؛ الفولدر مش موجود على جهاز التجربة)
Set-Location: fake-profile.ps1:1
Line |
   1 |  Set-Location D:\projects
     |  ~~~~~~~~~~~~~~~~~~~~~~~~
     | Cannot find path 'D:\projects' because it does not exist.
~~~

5.1: [[Set-Location : Cannot find path 'D:\projects' because it does not exist.]] و [[PathNotFound]].

**التصليح:**

~~~powershell fake-profile.ps1
if (Test-Path D:\projects) { Set-Location D:\projects }
~~~

~~~text الناتج
(ولا حاجة: السطر عدّى ساكت، والنافذة فضلت في فولدرها)
~~~

**ليه ده مهم في البروفايل بالذات:** البروفايل بيتنقل (OneDrive أو dotfiles) لأجهزة تانية مش عليها نفس الفولدرات، وأي سطر أحمر فيه بيظهر في **كل** نافذة جديدة. القاعدة: أي حاجة بتعتمد على الجهاز (فولدر، برنامج، موديول) تتحط ورا [[Test-Path]] أو [[Get-Command]].

**ليه [[. .\fake-profile.ps1]] بالنقطة:** الـ dot-source بيشغّل الملف في نفس الجلسة، زي ما البروفايل الحقيقي بيتحمّل. من غير النقطة [[Set-Location]] كان هيحصل جوه scope السكربت.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** قبل ما تشغّل: [[Test-Path $PROFILE]] هيرجّع إيه عندك؟ و [[Split-Path $PROFILE -Leaf]] هيطبع إيه في 7 وفي 5.1؟`, done: R`[[Test-Path]] بيرجّع [[False]] لو عمرك ما عملت بروفايل (المتغير بيقول المكان بس مش إن الملف موجود)، واسم الملف [[Microsoft.PowerShell_profile.ps1]] في النسختين، والفرق في الفولدر بس.`, sol: R`~~~powershell
Test-Path $PROFILE
Split-Path $PROFILE -Leaf
~~~

~~~text الناتج (جهاز التجربة، 7.7 و 5.1)
False
Microsoft.PowerShell_profile.ps1
~~~

**ليه [[False]]:** [[$PROFILE]] بيقولك **فين** المفروض يبقى البروفايل، مش إنه موجود. على جهاز التجربة محدش عمل بروفايل، فالملف مش موجود. وعشان كده أول مرة: [[New-Item -ItemType File $PROFILE -Force]] (الـ [[-Force]] بيعمل الفولدر كمان لو مش موجود).

**اسم الملف واحد في النسختين،** والفرق في الفولدر بس (PowerShell مقابل WindowsPowerShell)، زي التمرين الأول.` },
          ],
          deep: {
            why: "ملف بيتشغّل أوتوماتيك كل ما تفتح PowerShell. حطّ فيه aliases وفانكشنز وإعدادات.",
            how: R`[[$PROFILE]] متغير فيه مسار الملف. لو مش موجود: [[New-Item $PROFILE -Force]]. وافتحه في VS Code: [[code $PROFILE]].

فيه ٤ مستويات profile (للـ user الحالي، ولكل user). الأشهر هو [[CurrentUserCurrentHost]].

مثل [[.bashrc]] في bash: بتحط فيه aliases ([[Set-Alias ll Get-ChildItem]]، ولو محتاج parameters اعمل function: [[function ll { Get-ChildItem -Force @args }]]) وPATH إضافات ومتغيرات ثابتة.

بعد التعديل: [[. $PROFILE]] (نقطة ومسافة) يطبّق التغييرات في الجلسة الحالية. مش المفروض تعيد تشغيل PowerShell.`,
            when: "إعداد البيئة بتاعتك: aliases وأوامر مخصوصة ومتغيرات ثابتة.",
            mistakes: "تعدّل الـ profile وتنسى تطبّقه بـ [[. $PROFILE]]. وبعض الـ execution policies بتمنع تشغيله."
          },
          teach: R`## الأول: ملف بيشتغل أول ما تفتح PowerShell

[[$PROFILE]] متغير جاهز فيه **مسار** ملف سكربت. PowerShell بيشغّل الملف ده لوحده مع كل نافذة جديدة، فأي function أو alias تحطه فيه يبقى موجود دايمًا. المثال ٥ سطور: اعمل الملف، افتحه، اكتب فيه، فعّله.

مكتبتش في الـ profile الحقيقي على الجهاز؛ جربت نفس السطور على ملف بنفس الاسم في فولدر تجربة. PowerShell 7.6 على ويندوز 11.

---

## الملف فين؟

~~~powershell
$PROFILE
~~~

~~~text الناتج
C:\Users\ali\OneDrive\Documents\PowerShell\Microsoft.PowerShell_profile.ps1
~~~

جوه OneDrive لأن OneDrive بيعمل backup لـ Documents على الجهاز ده. ومن غير OneDrive بيبقى [[C:\Users\ali\Documents\PowerShell\...]]. و Windows PowerShell 5.1 ليه ملف **تاني**:

~~~text الناتج من powershell (5.1)
C:\Users\ali\OneDrive\Documents\WindowsPowerShell\Microsoft.PowerShell_profile.ps1
~~~

[[PowerShell]] لـ 7 و [[WindowsPowerShell]] لـ 5.1، فاللي بتحطه في واحد مش بيظهر في التاني.

---

## ١. [[if (-not (Test-Path $PROFILE)) { New-Item $PROFILE -Force }]]

من جوه لبرة:

1. [[Test-Path $PROFILE]]: الملف موجود؟ عندي رجع [[False]].
2. [[-not]]: اقلبها، يعني «مش موجود؟».
3. [[if (...) { ... }]]: لو الشرط صح نفّذ اللي بين [[{ }]].
4. [[New-Item $PROFILE -Force]]: اعمل الملف، و [[-Force]] يعمل الفولدرات اللي في السكة لو مش موجودة (زي [[PowerShell]] جوه Documents).

أول مرة:

~~~text الناتج
Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a---           10/6/2026  9:44 AM              0 Microsoft.PowerShell_profile.ps1
~~~

ملف فاضي ([[Length 0]]). وتاني مرة مطبعش حاجة، لأن [[Test-Path]] رجع True فالـ if مدخلتش.

> ليه الشرط؟ [[New-Item -Force]] على ملف موجود **بيفضّيه**. فالشرط بيحمي اللي انت كاتبه قبل كده.

## ٢. [[notepad $PROFILE]]

يفتح الملف في Notepad. أو [[code $PROFILE]] في VS Code.

## ٣. [[function gst { git status }]]

ده سطر بتكتبه **جوه الملف**:

- [[function]]: بتعرّف أمر جديد.
- [[gst]]: اسمه.
- [[{ git status }]]: اللي بينفّذه.

## ٤. [[Set-Alias ll Get-ChildItem]]

اسم تاني لأمر موجود: [[ll]] = [[Get-ChildItem]]. الـ alias مينفعش ياخد parameters ثابتة معاه (يعني مينفعش [[Set-Alias gs "git status"]])، وعشان كده [[gst]] function مش alias.

قبل ما تختار اسم اتأكد إنه فاضي. جربت:

~~~text الناتج
Name Definition
---- ----------
gc   Get-Content
gl   Get-Location
gp   Get-ItemProperty
~~~

يعني [[gc]] و [[gl]] و [[gp]] متاخدين. و [[Get-Command gst]] طلع [[The term 'gst' is not recognized]]، يعني فاضي.

## ٥. [[. $PROFILE]]

النقطة وبعدها **مسافة** اسمها dot-sourcing: شغّل الملف **جوه النافذة دي**، فالـ functions اللي فيه تفضل موجودة. بعد ما كتبت السطور في ملف التجربة وعملته:

~~~text الناتج
CommandType Name Definition
----------- ---- ----------
   Function gst   git status
      Alias ll   Get-ChildItem
   Function dev   npm run dev
~~~

ولو شغّلته من غير النقطة ([[& $PROFILE]] أو المسار لوحده)، بيشتغل في نطاق لوحده ويختفي كل اللي عرّفه: جربت فـ [[gst]] مكانش موجود بعدها.

---

## الحل (solCode)

| السطر | ليه |
|---|---|
| [[Get-Command dev]] | الاسم فاضي؟ (error = أيوه) |
| [[if (-not (Test-Path $PROFILE)) { ... }]] | اعمل الملف لو مش موجود |
| [[Add-Content $PROFILE 'function dev { npm run dev }']] | زوّد السطر في آخر الملف من غير ما تفتحه. علامات التنصيص الفردية عشان مفيش حاجة جواها تتحسب |
| [[. $PROFILE]] | فعّله |
| [[Get-Command dev]] | دلوقتي المفروض يطلع [[Function dev]] |

## على الأنظمة التانية

| | PowerShell | bash | zsh (الماك) |
|---|---|---|---|
| الملف | [[$PROFILE]] | [[~/.bashrc]] | [[~/.zshrc]] |
| فعّله | [[. $PROFILE]] | [[source ~/.bashrc]] | [[source ~/.zshrc]] |

## الخلاصة

~~~text
$PROFILE         مسار الملف، وكل نسخة PowerShell ليها ملف
if Test-Path     متعملوش فوق القديم
function / alias الـ alias اسم بس، والـ function أوامر
. $PROFILE       نقطة ومسافة: فعّل في النافذة دي
~~~`,
          lines: [
            R`[[$PROFILE]] متغير جاهز فيه مسار ملف الـ profile، وده سكربت بيشتغل لوحده مع كل نافذة PowerShell جديدة. الملف مش بيبقى موجود من الأول، فـ [[Test-Path]] بيسأل، ولو مش موجود [[New-Item -Force]] بيعمله ويعمل الفولدرات اللي في طريقه. الـ [[if]] هنا مهمة: [[-Force]] على ملف موجود كانت هتفضّيه.`,
            R`بيفتح الملف في Notepad عشان تكتب فيه، أو [[code $PROFILE]] لو بتستخدم VS Code. ده ملف PowerShell عادي، وأي حاجة فيه بتتنفّذ أول ما تفتح نافذة جديدة.`,
            R`ده سطر تكتبه **جوه** الملف: function اسمها [[gst]] جسمها [[git status]]، فلما تكتب gst في أي نافذة جديدة يتنفّذ git status. الـ function بتشيل أوامر كاملة بالـ arguments بتاعتها، على عكس الـ alias.`,
            R`[[Set-Alias]] بيعمل اسم تاني لأمر موجود: [[ll]] بقت تشغّل [[Get-ChildItem]]. الـ alias بيشاور على اسم أمر بس، فـ [[Set-Alias ll "Get-ChildItem -Force"]] بيتعمل عادي بس لما تكتب ll يطلع error «is not recognized»؛ لو محتاج parameters اعمل function زي السطر اللي فوق.`,
            R`النقطة والمسافة (اسمها dot-sourcing) بتشغّل الملف **جوه** الجلسة الحالية، فالـ functions والـ aliases اللي فيه تفضل موجودة بعده، زي [[source]] في bash. من غير النقطة، الملف بيتنفّذ في scope لوحده وكل اللي اتعرّف فيه بيختفي أول ما يخلص.`,
          ],
          sol: R`أول [[Get-Command dev]] المفروض يطلع error [[The term 'dev' is not recognized]]، ودي أخبار حلوة: الاسم فاضي. بعدين [[notepad $PROFILE]] وضيف [[function dev { npm run dev }]] واحفظ، وبعدين [[. $PROFILE]]. دلوقتي [[dev]] في فولدر مشروع بيشغّل [[npm run dev]].

[[$PROFILE]] مسار زي [[C:\Users\ali\Documents\PowerShell\Microsoft.PowerShell_profile.ps1]] في PowerShell 7 (ولو OneDrive بيعمل backup لـ Documents هيبقى جوه OneDrive). ولو [[. $PROFILE]] طلع [[running scripts is disabled on this system]] يبقى محتاج تظبط الـ ExecutionPolicy (درس ExecutionPolicy). ولو نسيت [[. $PROFILE]] الـ function مش هتشتغل إلا في نافذة جديدة.`,
          solCode: R`Get-Command dev
if (-not (Test-Path $PROFILE)) { New-Item $PROFILE -Force }
Add-Content $PROFILE 'function dev { npm run dev }'
. $PROFILE
Get-Command dev`
        },
        {
          cmd: "History والاختصارات",
          title: "ارجع لأوامر كتبتها قبل كده",
          desc: R`PowerShell بيحفظ الأوامر اللي كتبتها، وفيه اختصارات توفّر عليك كتابة كتير (من موديول اسمه PSReadLine شغال افتراضيًا). سهم فوق وتحت يلف على الأوامر القديمة، و Ctrl+R يدوّر فيها بكلمة زي bash، و Tab يكمّل اسم الأمر أو الملف أو الـ parameter ولو دوست تاني يجيب الاختيار اللي بعده، و Ctrl+Space يعرض كل الاختيارات مرة واحدة. و [[cls]] (أو Ctrl+L) يمسح الشاشة.

[[Get-History]] (اختصاره [[h]]) بيعرض أوامر الجلسة دي بأرقام، و [[Invoke-History 5]] (اختصاره [[r 5]]) بيشغّل الأمر رقم ٥ تاني. مفيش [[!!]] زي bash.

خلي بالك: Get-History بيعرض الجلسة الحالية بس، لكن PSReadLine بيحفظ كل أوامرك في ملف عشان سهم فوق و Ctrl+R يلاقوها حتى بعد ما تقفل. مكانه بيطلع بـ [[(Get-PSReadLineOption).HistorySavePath]]. ولو كتبت باسورد في أمر، هتلاقيه هناك.`,
          example: R`Get-History
Invoke-History 5`,
          try: "اضغط Ctrl+Space بعد [[Get-Child]] وشوف الاختيارات.",
          practice: [
            { lvl: 'سريع', t: R`[[Get-History | Select-Object -Last 5 Id, CommandLine]]، وبعدين [[r]] ومعاه رقم واحد منهم.`, done: R`بيتعرض آخر ٥ أوامر بأرقامهم، و [[r]] بالرقم بيشغّل نفس الأمر تاني من غير ما تكتبه ولا تدوّر عليه بالأسهم.`, sol: R`~~~powershell
Get-History | Select-Object -Last 5 Id, CommandLine
r 3
~~~

~~~text الناتج (5 أوامر في التاريخ؛ 7.7 و 5.1)
Id CommandLine
-- -----------
 1 Get-Date -Format yyyy
 2 Get-ChildItem *.ps1 | Measure-Object
 3 "hello"
 4 Get-Location
 5 1 + 1

"hello"
hello
~~~

**إزاي اتجرّب:** [[Get-History]] فاضي في سكربت (التاريخ للنافذة التفاعلية بس)، فالأوامر الخمسة اتحطت بـ [[Add-History]]، وبعدها [[r 3]] اشتغل عادي. عندك في نافذة عادية هتلاقي أوامرك انت.

**ليه [[r]] بيطبع السطر الأول:** [[r]] اختصار [[Invoke-History]]، وبيطبع الأمر اللي هيشغّله ([["hello"]]) وبعدين الناتج ([[hello]])، فتعرف إيه اللي اتنفّذ.

**الغلطة الشائعة:** الأرقام دي للنافذة دي بس، وبتبدأ من 1 في كل نافذة جديدة. لأوامر من أيام فاتت دوّر في ملف PSReadLine (التمرين الجاي) أو [[Ctrl+R]].` },
            { lvl: 'تطبيق', t: R`دوّر في ملف التاريخ الدايم مش الجلسة بس: [[Select-String -Path (Get-PSReadLineOption).HistorySavePath -Pattern 'git push' | Select-Object -Last 5]].`, done: R`بيطلع أوامر من جلسات قديمة اتقفلت، وجنب كل واحد رقم سطره في الملف، و [[Get-History]] في نفس الوقت مبيعرضهمش لأنه للجلسة دي بس.`, sol: R`~~~powershell
Select-String -Path (Get-PSReadLineOption).HistorySavePath -Pattern 'git push' | Select-Object -Last 5
~~~

ملف التاريخ الحقيقي فيه أوامرك (ومش هنعرضه هنا)، فالناتج ده من ملف تجربة بنفس الشكل ([[history.txt]]: أمر في كل سطر، ١٣ سطر):

~~~text الناتج: Select-String -Path .\history.txt -Pattern 'git push' (7.7 و 5.1)
history.txt:4:git push
history.txt:7:git push origin main
history.txt:10:git push
~~~

**اقرا الناتج:** [[اسم الملف:رقم السطر:السطر]]. رقم السطر بيقولك الأمر ده كان إمتى تقريبًا (الأحدث تحت)، و [[-Last 5]] بياخد آخر ٥.

**الفرق عن [[Get-History]]:** الملف بيتكتب من PSReadLine مع كل أمر من كل نافذة، وبيفضل بعد ما تقفل، فيه أوامر من شهور. [[Get-History]] للنافذة دي بس. وعلى جهاز التجربة [[Test-Path (Get-PSReadLineOption).HistorySavePath]] رجّع [[True]] في النسختين.

**خلي بالك:** ملف التاريخ نص عادي، فأي باسورد كتبته كجزء من أمر ممكن يبقى جوّاه. التمرين الجاي بيوريك PSReadLine بيمنع إيه منه.` },
            { lvl: 'تحدي', t: R`اعرف أكتر ١٠ أوامر بتكتبها: [[Get-Content (Get-PSReadLineOption).HistorySavePath | ForEach-Object { ($_ -split ' ')[0] } | Group-Object | Sort-Object Count -Descending | Select-Object -First 10 Count, Name]]. وبعدين جرّب [[(Get-PSReadLineOption).AddToHistoryHandler.Invoke('echo token123')]] ونفس الحاجة بـ [['git status']].`, done: R`جدول بـ ١٠ أوامر وعددها (أول مرشحين لـ function في البروفايل). والسطر اللي فيه token بيرجّع [[MemoryOnly]] و git status بيرجّع [[MemoryAndFile]]: PSReadLine افتراضيًا مبيحفظش في الملف أي سطر فيه كلمات زي password و token و apikey و secret و asplaintext، بيفضل في سهم فوق للجلسة دي بس (اتجرّب في 2.4.5 مع 7.7 و 2.0.0 مع 5.1).`, sol: R`~~~powershell
Get-Content (Get-PSReadLineOption).HistorySavePath | ForEach-Object { ($_ -split ' ')[0] } |
    Group-Object | Sort-Object Count -Descending | Select-Object -First 10 Count, Name
(Get-PSReadLineOption).AddToHistoryHandler.Invoke('echo token123')
(Get-PSReadLineOption).AddToHistoryHandler.Invoke('git status')
~~~

~~~text الناتج على ملف التجربة بتاع التمرين اللي فات (7.7)
Count Name
----- ----
    8 git
    2 npm
    1 cd
    1 dotnet
    1 ls

MemoryOnly
MemoryAndFile
~~~

**أول كلمة بس:** [[($_ -split ' ')[0]]] بياخد اسم الأمر، فـ [[git status]] و [[git push]] الاتنين [[git]]. ولو عايز [[git status]] لوحده: [[($_ -split ' ')[0..1] -join ' ']]. أول اسمين في اللستة مرشحين لاختصار في البروفايل.

**الـ handler:** [[MemoryOnly]] = السطر هيفضل في سهم فوق للنافذة دي بس ومش هيتكتب في الملف، لأن فيه [[token]]. اتجرّب في 2.4.5 (مع 7.7) و 2.0.0 (مع 5.1).

**فرق بين النسختين اتشاف في التجربة:**

~~~text الناتج: (...).AddToHistoryHandler.Invoke('$env:API_KEY = "x"')
PSReadLine 2.4.5 (7.7): MemoryAndFile
PSReadLine 2.0.0 (5.1): MemoryOnly
~~~

يعني نفس السطر اتعامل بطريقتين: 2.4.5 كتبه في الملف و 2.0.0 لأ. قواعد «إيه الحساس» اتغيّرت بين الإصدارات، فمتعتمدش على الـ handler يحميك: الأسرار تتحط بـ [[Read-Host -AsSecureString]] أو من ملف [[.env]]، مش في سطر الأمر.

**ملحوظة:** في سكربت PSReadLine مش متحمّل لوحده، فاتعمل [[Import-Module PSReadLine]] الأول. في النافذة العادية متحمّل.` },
          ],
          deep: {
            why: R`نص وقتك في الترمنال بتكتب أوامر كتبتها قبل كده. البحث في التاريخ والإكمال بالـ Tab بيوفروا كتابة كتير، وبيقللوا الغلط في أسامي الأوامر والـ parameters الطويلة.`,
            how: R`[[Get-History]] بيعرض أوامر الجلسة دي بأرقام. [[Invoke-History 42]] (أو [[r 42]]) بيشغّل الأمر رقم 42. و [[!!]] مش موجودة.

PSReadLine (موجود افتراضيًا في ويندوز 10 و 11 وفي PowerShell 7) هو اللي عامل الاختصارات: Ctrl+R و Ctrl+S للبحث لورا وقدام، و F8 بيدوّر على أمر قديم بيبدأ باللي انت كاتبه، و Ctrl+Space يعرض الـ completions. وفي PowerShell 7.2 وأحدث بيقترحلك أمر قديم بلون باهت وانت بتكتب، والسهم يمين يقبله.

Tab completion قوية: بتكمّل أسامي الـ parameters والقيم المسموحة ليها، مش بس الملفات.

ملف التاريخ الدائم: [[(Get-PSReadLineOption).HistorySavePath]]. تقدر تفتحه بـ [[notepad (Get-PSReadLineOption).HistorySavePath]] وتمسح منه أي سطر فيه بيانات سرية.`,
            when: "أمر طويل كتبته امبارح. التنقل في الـ history.",
            mistakes: "إنك تفتكر [[!!]] شغالة. هي مش موجودة في PowerShell، استخدم [[r]]."
          },
          teach: R`## الأول: مكانين بيتحفظ فيهم تاريخك

PowerShell بيفتكر أوامرك في مكانين: **تاريخ الجلسة** (بيروح لما تقفل النافذة) ودي اللي [[Get-History]] بيعرضها، و**ملف** PSReadLine (بيفضل) ودي اللي سهم فوق و Ctrl+R بيدوّروا فيه. المثال سطرين على النوع الأول.

---

## ١. [[Get-History]]

جربت في PowerShell 7.6: كتبت ٣ أوامر وبعدين [[Get-History]]:

~~~powershell
Get-Date -Format yyyy
"hello"
2 + 3
Get-History
~~~

~~~text الناتج
  Id     Duration CommandLine
  --     -------- -----------
   1        0.043 Get-Date -Format yyyy
   2        0.009 "hello"
   3        0.013 2 + 3
~~~

| العمود | معناه |
|---|---|
| [[Id]] | رقم الأمر في الجلسة دي |
| [[Duration]] | خد قد إيه بالثواني |
| [[CommandLine]] | الأمر زي ما كتبته |

اختصاره [[h]] (وكمان [[ghy]]).

## ٢. [[Invoke-History 5]]

بيشغّل الأمر رقم كذا تاني. في التجربة دي كان عندي ٤ أوامر، فجربت [[Invoke-History 2]]:

~~~text الناتج
"hello"
hello
~~~

أول سطر هو الأمر نفسه (بيطبعه عشان تعرف شغّل إيه)، والتاني ناتجه. وفي التاريخ اتسجّل [["hello"]] تاني مش [[Invoke-History 2]]. اختصاره [[r]]، فـ [[r 2]] نفس الحكاية. ومفيش [[!!]] زي bash.

---

## الاختصارات (PSReadLine)

| الزرار | بيعمل إيه |
|---|---|
| سهم فوق / تحت | الأمر اللي قبله / بعده |
| Ctrl+R | دوّر في التاريخ بكلمة (اكتب جزء من الأمر) |
| Tab | كمّل اسم الأمر أو الملف أو الـ parameter، وتاني Tab الاختيار اللي بعده |
| Ctrl+Space | اعرض كل الاختيارات مرة واحدة |
| Ctrl+L أو [[cls]] | امسح الشاشة ([[cls]] اختصار [[Clear-Host]]) |

### الملف الدايم

~~~powershell
(Get-PSReadLineOption).HistorySavePath
~~~

~~~text الناتج
C:\Users\ali\AppData\Roaming\Microsoft\Windows\PowerShell\PSReadLine\ConsoleHost_history.txt
~~~

ملف نص عادي، كل أمر في سطر، من أول ما بدأت تستخدم PowerShell. ولو كتبت باسورد في أمر، هو هناك.

---

## مقارنة بـ bash

| | PowerShell | bash |
|---|---|---|
| اعرض | [[Get-History]] / [[h]] | [[history]] |
| نفّذ رقم | [[r 5]] | [[!5]] |
| آخر أمر | سهم فوق و Enter | [[!!]] |
| دوّر | Ctrl+R | Ctrl+R |

## ٣. مين بيقرا اللي بتكتبه؟ [[PSConsoleHostReadLine]]

كل مرة الـ prompt بيستنى سطر، PowerShell بينادي دالة اسمها [[PSConsoleHostReadLine]]. الدالة دي جاية من موديول PSReadLine، وهي اللي بتدي التلوين والـ history والاختصارات اللي فوق.

~~~powershell
(Get-Module PSReadLine) -ne $null
(Get-Command PSConsoleHostReadLine -ErrorAction SilentlyContinue).Source
Import-Module PSReadLine
$c = Get-Command PSConsoleHostReadLine
"$($c.CommandType) من $($c.Source)"
$c.Definition.Trim()
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (شغّال بـ -File، مش جلسة تفاعلية)
False
PSReadLine
Function من PSReadLine
[System.Diagnostics.DebuggerHidden()]
    param()

    ## Get the execution status of the last accepted user input.
    ## This needs to be done as the first thing because any script run will flush $?.
    $lastRunStatus = $?
    Microsoft.PowerShell.Core\Set-StrictMode -Off
    [Microsoft.PowerShell.PSConsoleReadLine]::ReadLine($host.Runspace, $ExecutionContext, $lastRunStatus)
~~~

وفي Windows PowerShell 5.1 (PSReadLine أقدم) التعريف سطرين بس، والنداء من غير [[$lastRunStatus]]:

~~~text اتشغّل فعلًا · Windows PowerShell 5.1
Microsoft.PowerShell.Core\Set-StrictMode -Off
    [Microsoft.PowerShell.PSConsoleReadLine]::ReadLine($host.Runspace, $ExecutionContext)
~~~

| اللي اتشاف | معناه |
|---|---|
| أول سطر [[False]] | في سكربت شغّال بـ [[-File]] الموديول مش متحمّل: PSReadLine بيتحمّل بس في الجلسة التفاعلية |
| [[Source]] = [[PSReadLine]] | الأمر موجود في الموديول، فـ [[Get-Command]] لاقاه من غير ما يحمّله |
| [[ReadLine(...)]] | الدالة كلها نداء لمحرّك PSReadLine |

ولو عرّفت دالة بنفس الاسم في الـ [[$PROFILE]]، دالتك هي اللي هتقرا السطر بدل PSReadLine (حسب about_PSConsoleHostReadLine). ده نادر الاستخدام؛ المهم تعرف إن لو التلوين والاختصارات اختفوا فجأة، أول سؤال: [[Get-Module PSReadLine]] متحمّل؟

## ٤. امسح من الـ history: [[Clear-History]]

في سكربت مفيش history (هي للأوامر اللي بتكتبها بإيدك)، فالمثال بيضيف تلات أوامر بـ [[Add-History]] الأول:

~~~powershell
foreach ($c in 'Get-Date', 'Get-Location', 'Get-Process') {
  $now = Get-Date
  Add-History -InputObject ([pscustomobject]@{
    CommandLine = $c; ExecutionStatus = [System.Management.Automation.Runspaces.PipelineState]::Completed
    StartExecutionTime = $now; EndExecutionTime = $now.AddSeconds(1) })
}
(Get-History).CommandLine -join ', '
Clear-History -Count 1
(Get-History).CommandLine -join ', '
Clear-History -CommandLine 'Get-Process'
(Get-History).CommandLine -join ', '
Clear-History
(Get-History).Count
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
Get-Date, Get-Location, Get-Process
Get-Location, Get-Process
Get-Location
0
~~~

| الأمر | بيمسح |
|---|---|
| [[Clear-History -Count 1]] | أقدم أمر ([[Get-Date]]). ومع [[-Newest]] الأحدث |
| [[Clear-History -CommandLine 'Get-Process']] | الأوامر اللي نصها كده |
| [[Clear-History]] | كله |

**الفخ:** [[Clear-History]] بيمسح history **الجلسة** بس. اللي بيرجع بالسهم لفوق بعد ما تفتح شباك جديد جاي من ملف PSReadLine ([[(Get-PSReadLineOption).HistorySavePath]])، ومحتاج يتمسح من هناك لو كتبت باسورد بالغلط في سطر.

## الخلاصة

~~~text
Get-History    الجلسة دي بس، بأرقام
r 5            نفّذ رقم 5 تاني
Ctrl+R         دوّر في كل تاريخك (الملف الدايم)
~~~`,
          lines: ["الأوامر اللي كتبتها، بأرقام.", "نفّذ الأمر رقم ٥ تاني."],
          sol: R`[[Get-Child]] وبعدين Ctrl+Space هيكمّلها على طول لـ [[Get-ChildItem]]، لأنه الأمر الوحيد اللي بيبدأ كده. عشان تشوف القايمة، جرب [[Get-Net]] وبعدين Ctrl+Space: هتظهرلك قايمة كبيرة (Get-NetAdapter و Get-NetIPAddress و Get-NetTCPConnection ...) وتتحرك فيها بالأسهم.

نفس الحكاية على الـ parameters: [[Get-ChildItem -]] وبعدين Ctrl+Space يعرض كل الـ parameters. ولو Ctrl+Space مش بيعمل حاجة جوه VS Code، غالبًا VS Code نفسه واخد الاختصار، جربها في Windows Terminal.`
        },
        {
          cmd: "ExecutionPolicy",
          title: "ليه السكربت مش راضي يشتغل",
          desc: R`الـ ExecutionPolicy إعداد في ويندوز بيقرر ملفات [[.ps1]] تتشغّل ولا لأ. في Windows PowerShell 5.1 على جهاز عادي الافتراضي [[Restricted]]: مفيش ولا سكربت يشتغل، فتلاقي رسالة «running scripts is disabled on this system» حتى مع npm (لأن npm على ويندوز ملف npm.ps1). و PowerShell 7 على ويندوز افتراضيه [[RemoteSigned]].

[[Get-ExecutionPolicy]] بيقولك الحالي. و [[Set-ExecutionPolicy -Scope CurrentUser RemoteSigned]] بيغيّره لليوزر بتاعك بس ([[-Scope CurrentUser]])، فمش محتاج أدمن ومش بيأثر على باقي اليوزرز. و [[RemoteSigned]] معناها: السكربتات اللي اتعملت على جهازك تشتغل، واللي نزلت من النت لازم تبقى موقّعة أو تعملها [[Unblock-File]].

متختارش [[Unrestricted]] أو [[Bypass]] للجهاز كله: RemoteSigned كفاية. ولو محتاج تعدّي الـ policy لتشغيلة واحدة بس: [[pwsh -ExecutionPolicy Bypass -File script.ps1]]. والخطوات كاملة لأول سكربت في درس «أول سكربت .ps1» في المستوى التالت.`,
          example: R`Get-ExecutionPolicy
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`,
          try: "اعرف الـ policy الحالية عندك قبل ما تغيّر حاجة.",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[Get-ExecutionPolicy -List]] في pwsh وفي powershell.`, done: R`كل واحد بيطبع ٥ scopes بالترتيب ده: MachinePolicy و UserPolicy و Process و CurrentUser و LocalMachine. والقيم ممكن تختلف بين النسختين لأن كل نسخة ليها إعدادها، و [[Get-ExecutionPolicy]] لوحده بيرجّع أول قيمة من فوق مش [[Undefined]].`, sol: R`~~~powershell
Get-ExecutionPolicy -List
Get-ExecutionPolicy
~~~

~~~text الناتج في pwsh 7.7 (نافذة عادية على جهاز التجربة)
        Scope ExecutionPolicy
        ----- ---------------
MachinePolicy       Undefined
   UserPolicy       Undefined
      Process       Undefined
  CurrentUser       Undefined
 LocalMachine    RemoteSigned

RemoteSigned
~~~

~~~text الناتج في powershell 5.1 (نفس الجهاز)
        Scope ExecutionPolicy
        ----- ---------------
MachinePolicy       Undefined
   UserPolicy       Undefined
      Process       Undefined
  CurrentUser    RemoteSigned
 LocalMachine       Undefined
~~~

**اقرا من فوق لتحت:** أول scope قيمته مش [[Undefined]] هو اللي بيكسب. في 7.7 ده [[LocalMachine]] (الافتراضي بتاع 7 على ويندوز هو RemoteSigned)، وفي 5.1 [[CurrentUser]] (حد عمل [[Set-ExecutionPolicy RemoteSigned -Scope CurrentUser]] قبل كده، لأن افتراضي 5.1 على ويندوز العادي [[Restricted]]). يعني النسختين ليهم إعدادات منفصلة، والنتيجة النهائية هنا واحدة بالصدفة.

**MachinePolicy و UserPolicy:** دول من Group Policy (أجهزة الشركات)، ولو فيهم قيمة بيكسبوا على أي حاجة تحتهم ومتقدرش تغيّرها.

**فخ اتشاف في التجربة:** من جوه أداة بتشغّل PowerShell بـ [[-ExecutionPolicy Bypass]] (زي بعض الـ IDEs ووكلاء الأتمتة)، الـ [[Process]] طلع [[Bypass]] مش [[Undefined]]، لأن [[-ExecutionPolicy]] بيتحط في متغير بيئة اسمه [[PSExecutionPolicyPreference]] وكل نافذة بتتولد منها بتورثه. فلو الأرقام عندك مختلفة عن نافذة Start، بص على [[$env:PSExecutionPolicyPreference]].` },
            { lvl: 'تطبيق', t: R`**محاكاة:** اعمل ملف «نازل من النت» بإيدك في فولدر تجارب: [[Set-Content .\dl.ps1 '"ran ok"']]، وبعدين [[Set-Content .\dl.ps1 -Stream Zone.Identifier -Value '[ZoneTransfer]', 'ZoneId=3']]. شغّله بـ [[.\dl.ps1]] تحت RemoteSigned، وبعدين [[Unblock-File .\dl.ps1]] وشغّله تاني.`, done: R`أول مرة بيطلع [[is not digitally signed]] و [[FullyQualifiedErrorId]] بتاعه [[UnauthorizedAccess]]، و [[(Get-Item .\dl.ps1 -Stream *).Stream]] بيبين [[Zone.Identifier]]. وبعد [[Unblock-File]] الـ stream ده بيختفي والسكربت بيطبع [[ran ok]]. اتجرّب في 7.7 و 5.1.`, sol: R`~~~powershell
Set-Content .\dl.ps1 '"ran ok"'
Set-Content .\dl.ps1 -Stream Zone.Identifier -Value '[ZoneTransfer]', 'ZoneId=3'
(Get-Item .\dl.ps1 -Stream *).Stream
try { .\dl.ps1 } catch { "ERR: " + $_.Exception.Message; "FQID: " + $_.FullyQualifiedErrorId }
Unblock-File .\dl.ps1
(Get-Item .\dl.ps1 -Stream *).Stream
.\dl.ps1
~~~

~~~text الناتج (نافذة عادية تحت RemoteSigned، 7.7)
:$DATA
Zone.Identifier
ERR: File C:\Users\student\lab\dl.ps1 cannot be loaded. The file C:\Users\student\lab\dl.ps1 is not digitally signed. You cannot run this script on the current system. For more information about running scripts and setting execution policy, see about_Execution_Policies at https://go.microsoft.com/fwlink/?LinkID=135170.
FQID: UnauthorizedAccess
:$DATA
ran ok
~~~

5.1 نفس الرسالة بالظبط (حتى اللينك فيه [[https:/go.microsoft.com]] بشرطة واحدة، ده في نص الرسالة نفسها).

**اللي حصل:**
- كل ملف على NTFS ليه stream أساسي اسمه [[:$DATA]] (المحتوى)، وممكن يبقى ليه streams مستخبية. المتصفح لما بينزّل ملف بيحط stream اسمه [[Zone.Identifier]] فيه [[ZoneId=3]] = «جه من النت». إحنا عملناه بإيدنا عشان نقلّد التحميل.
- RemoteSigned معناها: سكربتاتك المحلية تشتغل، واللي جه من النت لازم يبقى عليه توقيع. الملف عليه علامة النت ومش موقّع، فاترفض بـ [[UnauthorizedAccess]].
- [[Unblock-File]] بيمسح الـ stream ده بس (المحتوى زي ما هو)، فالملف بقى «محلي» واشتغل.

**الغلطة الشائعة:** تعمل [[Set-ExecutionPolicy Unrestricted]] عشان سكربت واحد نازل يشتغل. الأصح تقرا السكربت وبعدين [[Unblock-File]] عليه هو بس.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت [[find-blocked.ps1]] بيدوّر في فولدر (زي Downloads) على كل [[.ps1]] و [[.psm1]] عليهم [[Zone.Identifier]] ([[Get-Item $f -Stream Zone.Identifier -ErrorAction SilentlyContinue]])، ويطبع الاسم والـ ZoneId من غير ما يفك أي حاجة.`, done: R`[[dl.ps1]] بتاع التمرين اللي فات (قبل ما تفكه) بيطلع ومعاه [[ZoneId=3]] (يعني من النت)، والملفات اللي انت كاتبها بنفسك مبتطلعش، وبعد [[Unblock-File]] على ملف بيختفي من الناتج.`, sol: R`~~~powershell find-blocked.ps1
# find-blocked.ps1: السكربتات اللي ويندوز معلّمها «من النت» (من غير ما نفك حاجة)
param([string]$Path = "$HOME\Downloads")
Get-ChildItem $Path -Recurse -File -Include *.ps1, *.psm1 -ErrorAction SilentlyContinue | ForEach-Object {
    $z = Get-Item $_.FullName -Stream Zone.Identifier -ErrorAction SilentlyContinue
    if ($z) {
        $txt = Get-Content $_.FullName -Stream Zone.Identifier
        [pscustomobject]@{
            Name   = $_.Name
            ZoneId = ($txt | Where-Object { $_ -like 'ZoneId=*' }) -replace 'ZoneId='
            From   = ($txt | Where-Object { $_ -like 'HostUrl=*' }) -replace 'HostUrl='
        }
    }
}
~~~

فولدر التجربة [[dls]] فيه: [[a.ps1]] (معلّم ومعاه [[HostUrl]] زي ما المتصفح بيعمل)، و [[tool.psm1]] (معلّم)، و [[mine.ps1]] (كاتبه بنفسي)، و [[notes.txt]] (معلّم بس مش سكربت).

~~~text الناتج: .\find-blocked.ps1 -Path .\dls (7.7 و 5.1)
Name      ZoneId From
----      ------ ----
a.ps1     3      https://example.com/a.ps1
tool.psm1 3      {}
~~~

وبعد [[Unblock-File .\dls\a.ps1]]:

~~~text الناتج
Name      ZoneId From
----      ------ ----
tool.psm1 3      {}
~~~

**كل حتة:**
- [[-Include *.ps1, *.psm1]]: [[-Include]] بيشتغل صح مع [[-Recurse]] (من غيره محتاج [[\*]] في آخر المسار). و [[notes.txt]] مطلعش لأنه مش سكربت.
- [[-Stream Zone.Identifier]] مع [[SilentlyContinue]]: الملف اللي ملوش الـ stream بيرمي error، فبنسكّته ونعدّي.
- [[HostUrl]]: المتصفحات الجديدة بتكتب منين الملف نزل، وده بيساعدك تقرر تثق فيه ولا لأ.
- **[[{}]] في From:** لما مفيش سطر HostUrl، [[-replace]] على لستة فاضية بيرجّع لستة فاضية، و [[Format-Table]] بيعرضها [[{}]]. لو عايزها فاضية خالص: [[-join '']] في الآخر.

**ليه من غير فك:** الأداة دي للمراجعة. تشوف اللستة، تفتح كل سكربت وتقراه، وبعدين تقرر.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في نافذة عادية [[Get-ExecutionPolicy -Scope Process]]، وبعدين [[pwsh -NoProfile -ExecutionPolicy Bypass -Command 'Get-ExecutionPolicy -Scope Process']]، وبعدين الأمر الأول تاني. توقّع التلات قيم.`, done: R`[[Undefined]] وبعدين [[Bypass]] وبعدين [[Undefined]] تاني: [[-ExecutionPolicy]] بيغيّر الـ Process scope للعملية الجديدة بس، ومبيكتبش أي إعداد على الجهاز.`, sol: R`~~~powershell
Get-ExecutionPolicy -Scope Process
pwsh -NoProfile -ExecutionPolicy Bypass -Command 'Get-ExecutionPolicy -Scope Process'
Get-ExecutionPolicy -Scope Process
~~~

~~~text الناتج (نافذة عادية، 7.7 و 5.1)
Undefined
Bypass
Undefined
~~~

**ليه:** [[-ExecutionPolicy Bypass]] بيتحط للعملية الجديدة بس (الـ Process scope بتاعها)، ولما تخلص بيختفي معاها. نافذتك نفسها متغيّرتش، ومفيش حاجة اتكتبت في الإعدادات. وده الأسلوب الصح لما تشغّل سكربت واحد محتاج Bypass: [[pwsh -ExecutionPolicy Bypass -File .\x.ps1]] بدل ما تغيّر سياسة الجهاز.

**بس فيه حاجة اتشافت في التجربة:** العملية اللي اتشغّلت بـ [[Bypass]] بتحطه في متغير بيئة ([[PSExecutionPolicyPreference]])، فأي نافذة **هي** تولّدها بتورث [[Bypass]] برضه. أول تشغيلة للتجربة دي كانت من جوه أداة شغّالة بـ Bypass، والتلات سطور طلعوا [[Bypass]]؛ بعد [[Remove-Item env:PSExecutionPolicyPreference]] طلعوا زي اللي فوق.` },
            { lvl: 'تحدي', t: R`**اشرحها:** على [[dl.ps1]] المقفول من تمرين المحاكاة (تحت RemoteSigned): [[.\dl.ps1]] بيترفض، بس جرّب [[Get-Content .\dl.ps1 -Raw | Invoke-Expression]]. اكتب لزميل ٣ سطور: ExecutionPolicy حماية من إيه بالظبط ومش حماية من إيه.`, done: R`التشغيل المباشر طلع [[UnauthorizedAccess]] والطريقة التانية طبعت [[ran ok]] (في 7 و 5.1). والشرح فيه إنها حزام أمان ضد إنك تشغّل سكربت نازل بالغلط بدبل كليك أو مسار، مش حماية من حد قاصد يشغّل كود، وإن الحماية الحقيقية إنك تقرا السكربت قبل ما تفكه.`, sol: R`~~~powershell
.\dl.ps1                                     # الملف لسه عليه Zone.Identifier
Get-Content .\dl.ps1 -Raw | Invoke-Expression
~~~

~~~text الناتج (نافذة عادية تحت RemoteSigned، 7.7 و 5.1)
.\dl.ps1: File C:\Users\student\lab\dl.ps1 cannot be loaded. The file C:\Users\student\lab\dl.ps1 is not digitally signed. ...
ran ok
~~~

**الشرح لزميل (٣ سطور):**

> الـ ExecutionPolicy حزام أمان مش قفل: بيمنعك تشغّل بالغلط سكربت نازل من النت بدبل كليك أو بكتابة اسمه.
> مش بيمنع حد قاصد يشغّل كود: [[Invoke-Expression]] أو [[-ExecutionPolicy Bypass]] أو نسخ المحتوى في النافذة، وكلها من غير أدمن، والسطر التاني فوق اشتغل عادي.
> الحماية الحقيقية إنك تقرا السكربت قبل ما تفكه ([[Unblock-File]])، وإنك متشغّلش [[irm ... | iex]] من موقع مش واثق فيه.

**ليه [[Invoke-Expression]] عدّى:** الـ policy بتتفحص لما PowerShell **يفتح ملف سكربت** عشان يشغّله. هنا [[Get-Content]] قرا الملف كنص عادي، و [[Invoke-Expression]] شغّل نص، فمفيش «ملف سكربت» اتفحص. التوثيق بيقول كده صراحة: «The execution policy isn't a security system that restricts user actions».` },
          ],
          deep: {
            why: "ويندوز بيمنع تشغيل سكربتات PowerShell افتراضيًا. دي الخطوة اللي بتشغّلها مرة واحدة.",
            how: R`[[Get-ExecutionPolicy]] بيعرض الحالي. الافتراضي [[Restricted]] (ممنوع تشغيل سكربتات). [[RemoteSigned]] (الأنصح): السكربتات المحلية بتشتغل، اللي جايين من النت محتاجين توقيع. [[Unrestricted]]: كل حاجة بتشتغل (مش آمن).

[[-Scope CurrentUser]] بيغيّر للـ user بس من غير Admin. [[-Scope LocalMachine]] كل الـ Users ومحتاج Admin.

طريقة تانية تجاوز في حالات خاصة: [[powershell.exe -ExecutionPolicy Bypass -File script.ps1]].`,
            when: "أول مرة بتشتغل على جهاز ويندوز جديد وعايز تشغّل سكربتات.",
            mistakes: "تضبط Unrestricted عشان «يشتغل». RemoteSigned أأمن وكافي."
          },
          teach: R`## الأول: إعداد واحد بيقرر الـ .ps1 تشتغل ولا لأ

الـ ExecutionPolicy مش صلاحيات ولا antivirus. ده إعداد بيقول لـ PowerShell «تشغّل ملفات [[.ps1]] ولا لأ، وبأنهي شرط». المثال سطرين: اعرف القيمة، وغيّرها لليوزر بتاعك.

---

## ١. [[Get-ExecutionPolicy]]

جربته في نافذة عادية على ويندوز 11:

~~~text الناتج (PowerShell 7.6)
RemoteSigned
~~~

وده القيمة **الفعّالة**. بس فيه ٥ أماكن ممكن تتحط فيها، و [[-List]] بيعرضهم:

~~~powershell
Get-ExecutionPolicy -List
~~~

~~~text الناتج (PowerShell 7.6)
        Scope ExecutionPolicy
        ----- ---------------
MachinePolicy       Undefined
   UserPolicy       Undefined
      Process       Undefined
  CurrentUser       Undefined
 LocalMachine    RemoteSigned
~~~

| الـ Scope | مين حاطه |
|---|---|
| [[MachinePolicy]] / [[UserPolicy]] | Group Policy (الشركة). لو فيهم قيمة بتكسب على الكل |
| [[Process]] | النافذة دي بس |
| [[CurrentUser]] | اليوزر بتاعك بس، ومش محتاج أدمن |
| [[LocalMachine]] | كل اليوزرز على الجهاز |

ويندوز بيقرا من فوق لتحت، **وأول واحد مش Undefined بيكسب**. هنا [[LocalMachine]] هو اللي حدد [[RemoteSigned]].

وفي Windows PowerShell 5.1 على نفس الجهاز:

~~~text الناتج (powershell 5.1)
        Scope ExecutionPolicy
        ----- ---------------
MachinePolicy       Undefined
   UserPolicy       Undefined
      Process       Undefined
  CurrentUser    RemoteSigned
 LocalMachine       Undefined
~~~

مختلف! لأن 5.1 و 7 كل واحد ليه إعداداته. هنا 5.1 كان حد عامله [[CurrentUser RemoteSigned]] قبل كده، ولو مكانش، كان الكل Undefined والافتراضي في ويندوز 10/11 لـ 5.1 هو [[Restricted]].

### شكل المنع

جربت أشغّل سكربت صغير بـ policy [[Restricted]] للتشغيلة دي بس:

~~~powershell
pwsh -NoProfile -ExecutionPolicy Restricted -File .\hello.ps1
~~~

~~~text الناتج
File C:\...\hello.ps1 cannot be loaded because running scripts is disabled on this system. For more information, see about_Execution_Policies at https://go.microsoft.com/fwlink/?LinkID=135170.
~~~

ونفس السكربت من غير [[Restricted]] طبع [[hello from script]]. و npm على ويندوز ملف [[npm.ps1]] ([[Get-Command npm]] طلع [[C:\Program Files\nodejs\npm.ps1]])، فـ [[Restricted]] بيوقف npm كمان.

---

## ٢. [[Set-ExecutionPolicy -Scope CurrentUser RemoteSigned]]

| الحتة | معناها |
|---|---|
| [[Set-ExecutionPolicy]] | غيّر السياسة اللي بتحدد أنهي سكربتات تشتغل |
| [[-Scope CurrentUser]] | ليك انت بس، فمش محتاج أدمن |
| [[RemoteSigned]] | القيمة الجديدة: سكربتاتك تشتغل، واللي نازل من النت لازم يبقى موقّع |

بـ [[-WhatIf]]:

~~~text الناتج
What if: Performing the operation "Set-ExecutionPolicy" on target "RemoteSigned".
~~~

### القيم

| القيمة | بتسمح بإيه |
|---|---|
| [[Restricted]] | ولا سكربت يشتغل، الأوامر اللي بتكتبها بإيدك بس |
| [[RemoteSigned]] | سكربتاتك تشتغل، واللي نزل من النت لازم يبقى موقّع أو تعمله [[Unblock-File]] |
| [[AllSigned]] | الموقّع بس، حتى بتاعك |
| [[Unrestricted]] | كله، مع تحذير للي نازل من النت |
| [[Bypass]] | كله من غير أي سؤال |

ويندوز بيعرف إن الملف «نازل من النت» من علامة بيحطها المتصفح على الملف وانت بتنزّله، و [[Unblock-File]] بيشيلها.

---

## على لينكس والماك

الـ ExecutionPolicy ميزة ويندوز بس. على لينكس والماك [[Get-ExecutionPolicy]] بيرجع [[Unrestricted]] ومبيتغيرش، والتحكم هناك بصلاحية التنفيذ على الملف ([[chmod +x]]).

## ٣. التوقيع: [[Get-AuthenticodeSignature]] و [[Set-AuthenticodeSignature]] (signing)

[[AllSigned]] و [[RemoteSigned]] بيسألوا: السكربت **موقّع**؟ التوقيع بلوك في آخر الملف فيه hash الملف متشفّر بشهادة code signing. لو حرف واحد اتغيّر بعد التوقيع، الـ hash مبيطابقش.

الشهادة هنا معمولة **في الذاكرة بس** بـ .NET (مش في الـ certificate store)، عشان التجربة متسيبش أثر على الجهاز:

~~~powershell
'"hello from a signed script"' | Set-Content hello.ps1
(Get-AuthenticodeSignature hello.ps1).Status
(Get-AuthenticodeSignature (Get-Process -Id $PID).Path).Status
$rsa = [System.Security.Cryptography.RSA]::Create(2048)
$req = [System.Security.Cryptography.X509Certificates.CertificateRequest]::new('CN=Lab Code Signing', $rsa, 'SHA256', [System.Security.Cryptography.RSASignaturePadding]::Pkcs1)
$oids = [System.Security.Cryptography.OidCollection]::new(); $null = $oids.Add([System.Security.Cryptography.Oid]::new('1.3.6.1.5.5.7.3.3'))
$req.CertificateExtensions.Add([System.Security.Cryptography.X509Certificates.X509EnhancedKeyUsageExtension]::new($oids, $false))
$cert = $req.CreateSelfSigned([datetime]::Now, [datetime]::Now.AddDays(1))
$s = Set-AuthenticodeSignature hello.ps1 -Certificate $cert
$s.Status
$s.StatusMessage
(Get-Content hello.ps1 | Select-String 'SIG #').Line
(Get-Content hello.ps1) -replace 'hello from', 'HELLO from' | Set-Content hello.ps1
(Get-AuthenticodeSignature hello.ps1).Status
"x" | Add-Content hello.ps1; (Get-AuthenticodeSignature hello.ps1).Status
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (5.1 بس من غير النقطة في آخر الرسالة)
NotSigned
Valid
UnknownError
A certificate chain processed, but terminated in a root certificate which is not trusted by the trust provider.
# SIG # Begin signature block
# SIG # End signature block
HashMismatch
NotSigned
~~~

| الحالة | معناها | اتشافت لما |
|---|---|---|
| [[NotSigned]] | مفيش بلوك توقيع (أو البلوك مش آخر حاجة في الملف) | الملف الجديد، وآخر سطر بعد ما ضفنا كلام **بعد** البلوك |
| [[Valid]] | موقّع، والشهادة من جهة الجهاز بيثق فيها، والملف متغيّرش | [[pwsh.exe]] نفسه، موقّع من Microsoft |
| [[UnknownError]] | التوقيع اتعمل، بس الشهادة self-signed والجهاز مش بيثق في الـ root بتاعها | توقيعنا بالشهادة اللي في الذاكرة |
| [[HashMismatch]] | الملف اتعدّل بعد التوقيع | غيّرنا [[hello]] لـ [[HELLO]] |

في الشغل الحقيقي الشهادة بتبقى من جهة موثوقة، أو شهادة الشركة متوزّعة على الأجهزة في [[Cert:\CurrentUser\TrustedPublisher]]. و [[New-SelfSignedCertificate -Type CodeSigningCert -CertStoreLocation Cert:\CurrentUser\My]] بيعمل شهادة **في الـ store** (من التوثيق، مااتشغّلش هنا عشان بيكتب في الجهاز).

## ٤. «Run with PowerShell» من الكليك يمين

كليك يمين على [[.ps1]] في File Explorer فيه **Run with PowerShell**. الأمر اللي بيتنفّذ مكتوب في الريجستري، فنقدر نقراه:

~~~powershell
Get-ChildItem 'Registry::HKEY_CLASSES_ROOT\SystemFileAssociations\.ps1\Shell' -Recurse |
  ForEach-Object { $_.Name -replace '^HKEY_CLASSES_ROOT\\', ''; $_.GetValue('') }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 على ويندوز 11 (نفس السطور)
SystemFileAssociations\.ps1\Shell\Edit
SystemFileAssociations\.ps1\Shell\Edit\Command
"C:\Windows\System32\WindowsPowerShell\v1.0\powershell_ise.exe" "%1"
SystemFileAssociations\.ps1\Shell\Windows.PowerShell.Run
SystemFileAssociations\.ps1\Shell\Windows.PowerShell.Run\Command
"C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe" "-file" " %1 "
~~~

| اللي اتشاف | معناه |
|---|---|
| [[Windows.PowerShell.Run\Command]] | الأمر: [[powershell.exe -file "%1"]]، و [[%1]] مسار الملف. ده **5.1** مش 7، ومفيش أي [[-ExecutionPolicy]]: الـ execution policy بتاعتك بتتطبّق عادي |
| [[Edit\Command]] | «Edit» بيفتح الملف في PowerShell ISE |

حسب about_Run_With_PowerShell: الشباك بيظهر ثانية ويقفل أول ما السكربت يخلص، فالاختيار ده لسكربت **مالوش parameters ومش بيطبع حاجة لازم تقراها ومش بيسأل اليوزر**. وفيه «Run with PowerShell 7» بأمر [[pwsh.exe -Command "...; & '%1'"]]، بس التوثيق بيقول إنه مش بيظهر في قايمة ويندوز 11 (ومش موجود في الريجستري فوق). لو عايز الشباك يفضل مفتوح تقرا الخرج: [[pwsh -NoExit -File .\script.ps1]].

## ٥. [[-ExecutionPolicy]] بالاسم، وتغيير من غير ما تلمس الجهاز: [[-Scope Process]]

~~~powershell
Get-ExecutionPolicy -Scope Process
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process -Force
Get-ExecutionPolicy -Scope Process
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
Undefined
RemoteSigned
~~~

في Windows PowerShell 5.1 أول سطر طلع [[Bypass]] بدل [[Undefined]]، لأن السكربت اتشغّل بـ [[powershell -ExecutionPolicy Bypass -File ...]]: الـ parameter ده بيحط السياسة في نطاق [[Process]]. التاني [[RemoteSigned]] في الاتنين.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Set-ExecutionPolicy -ExecutionPolicy RemoteSigned]] | السياسة الجديدة: [[Restricted]] و [[AllSigned]] و [[RemoteSigned]] و [[Unrestricted]] و [[Bypass]] و [[Undefined]] (تمسح السياسة من النطاق ده). ده اللي بيتملي في [[Set-ExecutionPolicy RemoteSigned]] | دايمًا مع [[Set-ExecutionPolicy]] |
| [[Set-ExecutionPolicy -Scope Process]] | التغيير للعملية دي بس: بيروح لما تقفل الترمنال، ومبيكتبش في الريجستري. عشان كده اتشغّل هنا عادي | تشغّل سكربت مرة واحدة من غير ما تغيّر إعدادات الجهاز. [[-Scope CurrentUser]] بيفضل بعد القفل |
| [[Set-ExecutionPolicy -Force]] | من غيره بيسألك «متأكد؟» | سكربتات، أو لما تكون متأكد |

## الخلاصة

~~~text
Get-ExecutionPolicy -List    مين حاطط إيه، وأول واحد مش Undefined بيكسب
5.1 و 7                      كل واحد ليه إعداده
RemoteSigned + CurrentUser   كفاية، ومن غير أدمن
~~~`,
          lines: [
            "السياسة الحالية (غالبًا Restricted على ويندوز).",
            "اسمح بالسكربتات المحلية لليوزر ده، من غير ما تحتاج مدير."
          ],
          sol: R`[[Get-ExecutionPolicy]] في Windows PowerShell 5.1 على جهاز عادي غالبًا هيرجع [[Restricted]]، وفي PowerShell 7 على ويندوز [[RemoteSigned]]. و [[Get-ExecutionPolicy -List]] بيوريك كل scope لوحده (MachinePolicy و UserPolicy و Process و CurrentUser و LocalMachine) واللي مش متظبط بيبان [[Undefined]].

لو MachinePolicy أو UserPolicy عليهم قيمة، ده Group Policy من الشركة، و [[Set-ExecutionPolicy]] مش هيغيّر حاجة. وعلى لينكس والماك هتلاقيها [[Unrestricted]] (جربتها وكل الـ scopes طلعت كده) ومبتتغيرش، لأن الـ ExecutionPolicy ميزة ويندوز بس.`
        }
      ]
    }
]);
