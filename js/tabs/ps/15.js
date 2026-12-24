// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "ملفات البيانات والجدولة",
      l: 3,
      n: R`CSV و JSON و XML، وإزاي تخلّي السكربت يشتغل لوحده كل يوم`,
      projects: [
        { lvl: 'صغير', t: R`CSV لـ JSON`, what: R`[[contacts.csv]] فيه Name و Email و Phones (التليفونات مفصولة بـ [[|]] في نفس الخانة)، وسكربت بيحوّله [[contacts.json]] فيه Phones كـ array بـ [[-split]] و [[ConvertTo-Json -Depth 3]]. من دروس Import-Csv و ConvertTo-Json -Depth.`, done: R`عدد العناصر في JSON بيساوي عدد صفوف الـ CSV، وأي واحد ليه رقم واحد بس برضه Phones بتاعه array (أقواس مربعة)، و [[ConvertFrom-Json]] بيقرا الملف من غير error.`, sol: R`**هتشوف إيه:** [[contacts.json]] فيه ٣ عناصر، وكل واحد [[Phones]] بتاعه array: اتنين، وواحد، وفاضية [[[]]] لليوزر اللي من غير رقم.

~~~text contacts.csv
Name,Email,Phones
Mona,mona@example.com,0100111222|0122333444
Omar,omar@example.com,0111555666
Sara,sara@example.com,
~~~

~~~powershell csv2json.ps1
param(
    [string]$In = (Join-Path $PSScriptRoot 'contacts.csv'),
    [string]$Out = (Join-Path $PSScriptRoot 'contacts.json')
)
$rows = Import-Csv $In
$list = foreach ($r in $rows) {
    [pscustomobject]@{
        Name   = $r.Name
        Email  = $r.Email
        Phones = @($r.Phones -split '\|' | Where-Object { $_ -ne '' })
    }
}
ConvertTo-Json -InputObject @($list) -Depth 3 | Set-Content $Out -Encoding utf8
"rows: $(@($rows).Count) -> $Out"
~~~

~~~text الناتج (7.7)
> .\csv2json.ps1
rows: 3 -> C:\Users\student\lab\contacts.json
> Get-Content contacts.json
[
  {
    "Name": "Mona",
    "Email": "mona@example.com",
    "Phones": [
      "0100111222",
      "0122333444"
    ]
  },
  {
    "Name": "Omar",
    "Email": "omar@example.com",
    "Phones": [
      "0111555666"
    ]
  },
  {
    "Name": "Sara",
    "Email": "sara@example.com",
    "Phones": []
  }
]
> $j = Get-Content contacts.json -Raw | ConvertFrom-Json
> foreach ($c in $j) { '{0}: phones={1} isArray={2}' -f $c.Name, @($c.Phones).Count, ($c.Phones -is [array]) }
Mona: phones=2 isArray=True
Omar: phones=1 isArray=True
Sara: phones=0 isArray=True
~~~

(5.1 نفس البيانات والعدد ٣، والملف بإزاحة 5.1 الكبيرة.)

**كل حتة بتعمل إيه:**
- **[[-split '\|']]:** [[-split]] بياخد regex، و [[|]] في regex معناها «أو»، فلازم [[\|]] عشان تبقى الحرف نفسه.
- **[[Where-Object { $_ -ne '' }]]:** Sara خانتها فاضية، و [[-split]] على نص فاضي بيرجّع عنصر فاضي واحد؛ الفلتر بيشيله فتبقى [[[]]].
- **[[@(...)]] حوالين Phones:** بيضمن array حتى لو رقم واحد، فـ Omar طلع [[["0111555666"]]].
- **[[-InputObject @($list)]]:** اتجرّب على CSV فيه صف واحد: [[Import-Csv one.csv | ConvertTo-Json]] طلّع object لوحده [[{"Name":"Omar",...}]]، و [[-InputObject @(...)]] طلّع [[[{"Name":"Omar",...}]]]. فالملف دايمًا array مهما كان عدد الصفوف.
- **[[-Depth 3]]:** اللستة ← الشخص ← Phones، تلات مستويات.

**الغلطة الشائعة:** [[$list | ConvertTo-Json]]: يوم ما الملف يبقى فيه شخص واحد، الـ JSON هيبقى object مش array والبرنامج اللي بيقراه هيقع.` },
        { lvl: 'صغير', t: R`مبدّل الإعدادات`, what: R`[[set-env.ps1 -Env dev]] أو [[prod]] (عليه [[ValidateSet]]) بيغيّر [[server.port]] و [[logLevel]] في [[appsettings.json]]، وبياخد نسخة [[appsettings.json.bak]] قبل أي تعديل. من درس ConvertTo-Json -Depth.`, done: R`الملف بعد التعديل بيتقري بـ [[ConvertFrom-Json]] والقيم المتداخلة لسه objects مش نصوص، و [[.bak]] فيه القديم، و [[-Env test]] بيرفض من غير ما يلمس الملف.`, sol: R`**هتشوف إيه:** [[-Env prod]] بيغيّر البورت لـ 80 و logLevel لـ Warning، والأجزاء المتداخلة لسه objects، و [[.bak]] فيه القديم، و [[-Env test]] بيترفض والملف زي ما هو.

~~~text appsettings.json (قبل)
{ "server": { "host": "localhost", "port": 5000 }, "logLevel": "Debug", "features": { "signup": true, "beta": { "darkMode": false } } }
~~~

~~~powershell set-env.ps1
param([Parameter(Mandatory)][ValidateSet('dev', 'prod')][string]$Env)
$file = Join-Path $PSScriptRoot 'appsettings.json'
$profiles = @{
    dev  = @{ port = 5000; logLevel = 'Debug' }
    prod = @{ port = 80;   logLevel = 'Warning' }
}
Copy-Item $file "$file.bak" -Force
$cfg = Get-Content $file -Raw | ConvertFrom-Json
$cfg.server.port = $profiles[$Env].port
$cfg.logLevel = $profiles[$Env].logLevel
$cfg | ConvertTo-Json -Depth 10 | Set-Content $file -Encoding utf8
"env=$Env port=$($cfg.server.port) logLevel=$($cfg.logLevel)"
~~~

~~~text الناتج (7.7 و 5.1)
> .\set-env.ps1 -Env prod
env=prod port=80 logLevel=Warning
> $c = Get-Content appsettings.json -Raw | ConvertFrom-Json
> $c.server.GetType().Name; $c.features.beta.GetType().Name; $c.features.beta.darkMode
PSCustomObject
PSCustomObject
False
> (Get-Content appsettings.json.bak -Raw | ConvertFrom-Json).logLevel
Debug
> $h = (Get-FileHash appsettings.json).Hash
> .\set-env.ps1 -Env test; "exit $LASTEXITCODE"
set-env.ps1: Cannot validate argument on parameter 'Env'. The argument "test" does not belong to the set "dev,prod" specified by the ValidateSet attribute. Supply an argument that is in the set and then try the command again.
exit 1
> $h -eq (Get-FileHash appsettings.json).Hash
True
~~~

**كل حتة بتعمل إيه:**
- **[[ValidateSet('dev', 'prod')]]:** [[test]] بيترفض قبل أي سطر، فلا نسخة احتياطي اتعملت ولا الملف اتلمس (الهاش زي ما هو).
- **[[$profiles]]:** كل القيم في مكان واحد؛ بيئة جديدة = سطر.
- **[[Copy-Item ... .bak -Force]]:** قبل أي تعديل، و [[-Force]] بيكتب فوق bak القديمة.
- **[[-Depth 10]]:** [[features.beta.darkMode]] عمقه ٣. من غيره 5.1 كان هيكتب [[beta]] كنص.
- **[[$cfg.server.port = ...]]:** الخاصية موجودة فالتخزين عادي (لو مش موجودة محتاج [[Add-Member]]، شوف تمرين package.json).

**الغلطة الشائعة:** تعمل الـ bak **بعد** ما تحفظ، أو تعدّل بـ [[-replace '"port": 5000']] على النص: أول ما المسافات تختلف التعديل مش هيحصل ومش هتعرف.` },
        { lvl: 'متوسط', t: R`تقرير المصاريف`, what: R`[[expenses.csv]] (Date و Category و Amount) وسكربت بيطلّع مجموع كل فئة في كل شهر، ويكتب [[summary.csv]] و [[summary.json]]، ويطبع أكبر ٣ فئات. من Import-Csv و ConvertTo-Json ودرس Group-Object.`, done: R`مجموع summary بيساوي مجموع الأصل بالظبط، والترتيب بالأرقام مش بالنصوص (100 بعد 9)، وسطر فيه Amount مش رقم بيتطبع كتحذير ومبيوقّفش الباقي.`, sol: R`**هتشوف إيه:** تحذير للسطر اللي Amount بتاعه [[abc]]، وأكبر ٣ فئات، و [[summary.csv]] و [[summary.json]] بمجموع كل فئة في كل شهر، والمجموع بيطابق الأصل.

~~~text expenses.csv
Date,Category,Amount
2026-11-02,Food,120
2026-11-05,Transport,9
2026-11-09,Food,80.5
2026-11-20,Bills,100
2026-11-21,Fun,abc
2026-12-01,Food,200
2026-12-03,Bills,350
2026-12-10,Transport,45
2026-12-15,Fun,60
~~~

~~~powershell expenses.ps1
param([string]$In = (Join-Path $PSScriptRoot 'expenses.csv'))
$inv = [Globalization.CultureInfo]::InvariantCulture
$good = foreach ($r in Import-Csv $In) {
    $amount = 0.0
    if (-not [double]::TryParse($r.Amount, [Globalization.NumberStyles]::Float, $inv, [ref]$amount)) {
        Write-Warning "سطر متجاهل ($($r.Date) $($r.Category)): Amount '$($r.Amount)' مش رقم"
        continue
    }
    [pscustomobject]@{ Month = $r.Date.Substring(0, 7); Category = $r.Category; Amount = $amount }
}
$summary = $good | Group-Object Month, Category | ForEach-Object {
    [pscustomobject]@{
        Month    = $_.Group[0].Month
        Category = $_.Group[0].Category
        Total    = ($_.Group | Measure-Object Amount -Sum).Sum
    }
} | Sort-Object Month, @{ Expression = 'Total'; Descending = $true }
$csvArgs = @{ Path = (Join-Path $PSScriptRoot 'summary.csv'); Encoding = 'utf8' }
if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
$summary | Export-Csv @csvArgs
ConvertTo-Json -InputObject @($summary) | Set-Content (Join-Path $PSScriptRoot 'summary.json') -Encoding utf8
'أكبر ٣ فئات:'
$good | Group-Object Category | ForEach-Object {
    [pscustomobject]@{ Category = $_.Name; Total = ($_.Group | Measure-Object Amount -Sum).Sum }
} | Sort-Object Total -Descending | Select-Object -First 3 | ForEach-Object { '  {0,-10} {1,8:N2}' -f $_.Category, $_.Total }
~~~

~~~text الناتج (7.7 و 5.1)
> .\expenses.ps1
WARNING: سطر متجاهل (2026-11-21 Fun): Amount 'abc' مش رقم
أكبر ٣ فئات:
  Bills        450.00
  Food         400.50
  Fun           60.00
> Get-Content summary.csv
"Month","Category","Total"
"2026-11","Food","200.5"
"2026-11","Bills","100"
"2026-11","Transport","9"
"2026-12","Bills","350"
"2026-12","Food","200"
"2026-12","Fun","60"
"2026-12","Transport","45"
> (Import-Csv summary.csv | Measure-Object Total -Sum).Sum
964.5
~~~

ومجموع الأصل (من غير سطر abc) = 120+9+80.5+100+200+350+45+60 = [[964.5]]، نفس الرقم. و [[summary.json]] فيه ٧ عناصر.

**كل حتة بتعمل إيه:**
- **[[[double]::TryParse(..., $inv, [ref]$amount)]]:** بيرجّع True/False بدل ما يرمي error، فالسطر البايظ بيتحول لتحذير و [[continue]] بيعدّي للي بعده. و [[InvariantCulture]] عشان [[80.5]] تتقري صح حتى لو ويندوز إعداداته بتستخدم الفاصلة.
- **[[Group-Object Month, Category]]:** جروب لكل شهر وفئة مع بعض.
- **الترتيب بالأرقام:** [[Total]] هنا رقم ([[Measure-Object]] بيرجّع double)، فـ 100 بعد 9 صح. اتجرّب كمان على الملف بعد ما اتقري تاني (نصوص): [[Sort-Object Total -Descending]] طلّع [[9 60 45 350 200.5 200 100]]، الترتيب بالحروف. فلو بترتّب CSV جاي من ملف، حوّل الأول.
- **[[@{ Expression = 'Total'; Descending = $true }]]:** ترتيب بخاصيتين باتجاهين: الشهر تصاعدي، والمجموع تنازلي جوه الشهر.

**فخ ظهر في 5.1:** [[@(Get-Content summary.json -Raw | ConvertFrom-Json).Count]] طلع [[1]] في 5.1 و [[7]] في 7.7: [[ConvertFrom-Json]] في 5.1 بيطلّع الـ array كقطعة واحدة في الـ pipeline، و [[@()]] بيلفها تاني. خزّنها في متغير الأول: [[$sj = ... | ConvertFrom-Json; $sj.Count]] بيطلع ٧ في الاتنين.

**الغلطة الشائعة:** [[[double]$r.Amount]] مباشرة: سطر [[abc]] بيرمي error، ولو جوه try واحد حوالين الكل التقرير كله بيقف.` },
        { lvl: 'متوسط', t: R`web.config لكل بيئة`, what: R`[[set-webconfig.ps1 -Env dev|prod]] بيعدّل Debug و ApiUrl في web.config بـ [[[xml]]] و [[SelectSingleNode]]، ولو المفتاح مش موجود يضيفه بـ [[CreateElement]]، وبياخد نسخة احتياطي قبل الحفظ. من درس [xml].`, done: R`تشغيله مرتين بنفس البيئة بيدّي نفس الملف (مفيش [[<add>]] متكرر)، والملف لسه XML سليم ([[[xml](Get-Content web.config -Raw)]] من غير error)، والنسخة الاحتياطي فيها القديم.`, sol: R`**هتشوف إيه:** [[-Env prod]] بيقفل Debug ويضيف ApiUrl لأنه مش موجود، والتشغيل التاني بنفس البيئة بيدّي نفس الملف بالظبط، و [[-Env dev]] بيرجّع القيم.

~~~text web.config (قبل)
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <appSettings>
    <add key="Debug" value="true" />
  </appSettings>
</configuration>
~~~

~~~powershell set-webconfig.ps1
param(
    [Parameter(Mandatory)][ValidateSet('dev', 'prod')][string]$Env,
    [string]$Path
)
# في 5.1 مع -File، الـ $PSScriptRoot فاضي جوه param() لو السكربت advanced ([Parameter] أو [CmdletBinding])
if (-not $Path) { $Path = Join-Path $PSScriptRoot 'web.config' }
$values = @{
    dev  = @{ Debug = 'true';  ApiUrl = 'http://localhost:8000' }
    prod = @{ Debug = 'false'; ApiUrl = 'https://api.example.com' }
}
$full = (Resolve-Path $Path).Path
[xml]$doc = Get-Content $full -Raw
$settings = $doc.SelectSingleNode('/configuration/appSettings')
foreach ($key in 'Debug', 'ApiUrl') {
    $node = $settings.SelectSingleNode("add[@key='$key']")
    if ($null -eq $node) {
        $node = $doc.CreateElement('add')
        $node.SetAttribute('key', $key)
        $settings.AppendChild($node) | Out-Null
        "زوّدت $key"
    }
    $node.SetAttribute('value', $values[$Env][$key])
}
Copy-Item $full "$full.bak" -Force
$doc.Save($full)
"web.config = $Env"
~~~

~~~text الناتج (7.7 و 5.1)
> .\set-webconfig.ps1 -Env prod
زوّدت ApiUrl
web.config = prod
> Get-Content web.config
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <appSettings>
    <add key="Debug" value="false" />
    <add key="ApiUrl" value="https://api.example.com" />
  </appSettings>
</configuration>
> $h = (Get-FileHash web.config).Hash
> .\set-webconfig.ps1 -Env prod
web.config = prod
> $h -eq (Get-FileHash web.config).Hash
True
> @(([xml](Get-Content web.config -Raw)).configuration.appSettings.add).Count
2
> .\set-webconfig.ps1 -Env dev
web.config = dev
> Select-String -Path web.config -Pattern 'key=' | ForEach-Object { $_.Line.Trim() }
<add key="Debug" value="true" />
<add key="ApiUrl" value="http://localhost:8000" />
~~~

**كل حتة بتعمل إيه:**
- **[[SelectSingleNode("add[@key='$key']")]]:** بيدوّر على العنصر بالـ attribute. لو [[$null]] نعمله، ولو موجود نغيّر قيمته بس، فمفيش [[<add>]] بيتكرر، والتشغيل التاني طلع نفس الهاش.
- **[[Copy-Item ... .bak]] قبل [[Save]]:** الـ bak فيه النسخة اللي قبل التشغيلة دي على طول.
- **[[(Resolve-Path $Path).Path]]:** مسار كامل لـ [[Save]] (.NET بيحسب النسبي من مكان تاني).

**فخ ظهر في التجربة (5.1):** النسخة الأولى كانت [[[string]$Path = (Join-Path $PSScriptRoot 'web.config')]] جوه [[param()]]. في 7.7 اشتغلت، وفي 5.1 بـ [[powershell -File]] وقعت بـ [[Join-Path : Cannot bind argument to parameter 'Path' because it is an empty string.]]. اتعزل في سكربتات صغيرة: نفس السطر في سكربت عادي شغال في 5.1، وفي سكربت فيه [[[Parameter(Mandatory)]]] أو [[[CmdletBinding()]]] الـ [[$PSScriptRoot]] فاضي جوه param لما يتشغّل بـ [[-File]] (وبـ [[-Command "& .\script.ps1"]] شغال). الحل: القيمة الافتراضية جوه جسم السكربت زي فوق.

**الغلطة الشائعة:** [[$doc.configuration.appSettings.add | Where-Object key -eq 'ApiUrl']] ولو مفيش نتيجة تعمل [[AppendChild]]، بس تنسى تفحص قبل كل تشغيلة: كل مرة هيزوّد [[<add>]] جديد.` },
        { lvl: 'كبير', t: R`سجل الديسك اليومي المجدول`, what: R`[[disk-log.ps1]] بيقرا إعداداته من [[config.json]] (الفولدرات اللي يقيسها والحد الأقصى لحجم كل واحد)، ويزوّد صف لكل فولدر في [[history.csv]] بـ [[Export-Csv -Append]]، ويكتب تحذير لو فولدر عدّى حده، وكل ده جوه [[try / catch]] مع [[Start-Transcript]] و [[exit 1]] لو فيه مشكلة. ومعاه [[register.ps1]] بيسجّله مهمة يومية بس لو مش موجودة. من الوحدة دي و «سكربتات زي المحترفين».`, done: R`[[Start-ScheduledTask]] بيزوّد صفوف جديدة في history.csv من غير ما الهيدر يتكرر، و [[LastTaskResult]] في [[Get-ScheduledTaskInfo]] بيبقى [[0]]. لو كتبت في config فولدر مش موجود، اللوج فيه سطر error و [[LastTaskResult]] بيبقى [[1]]. و [[register.ps1]] مرتين مبيعملش مهمتين.`, ext: R`زوّد تقرير أسبوعي من history.csv بيقولك أكتر فولدر كبر، وابعت النتيجة في إشعار (وحدة «تحكّم في جهازك من الترمنال»)، وخلّي config فيه أكتر من جهاز.`, sol: R`**هتشوف إيه:** كل تشغيلة بتزوّد صفين في [[history.csv]] (هيدر واحد بس)، وتحذير لفولدر الصور اللي عدّى حده، وفولدر مش موجود في config بيكتب error ويخرج بـ ١، و [[register.ps1 -DryRun]] بيوري المهمة من غير ما يسجّلها.

~~~text disklog\config.json (من التجربة: photos فيه ٣ ميجا، docs فيه ٢٠٠ كيلو)
{
  "folders": [
    { "path": "C:\\Users\\student\\lab\\data\\photos", "maxMB": 2 },
    { "path": "C:\\Users\\student\\lab\\data\\docs", "maxMB": 1 }
  ]
}
~~~

~~~powershell disklog\disk-log.ps1
<#
.SYNOPSIS
يقيس حجم الفولدرات اللي في config.json ويزوّد صف لكل واحد في history.csv.
#>
param([string]$Config = (Join-Path $PSScriptRoot 'config.json'))
$history = Join-Path $PSScriptRoot 'history.csv'
$logDir = Join-Path $PSScriptRoot 'logs'
New-Item -ItemType Directory $logDir -Force | Out-Null
Start-Transcript -Path (Join-Path $logDir ('run_{0}.log' -f (Get-Date -Format 'yyyyMMdd-HHmmss-fff'))) | Out-Null
$code = 0
try {
    $cfg = Get-Content $Config -Raw -ErrorAction Stop | ConvertFrom-Json
    $csvArgs = @{ Path = $history; Append = $true; Encoding = 'utf8' }
    if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
    foreach ($f in $cfg.folders) {
        try {
            if (-not (Test-Path $f.path -PathType Container)) { throw "الفولدر مش موجود: $($f.path)" }
            $bytes = (Get-ChildItem $f.path -Recurse -File -Force -ErrorAction Stop | Measure-Object Length -Sum).Sum
            $mb = [math]::Round([double]$bytes / 1MB, 2)
            $over = $mb -gt $f.maxMB
            if ($over) { Write-Warning "$($f.path) = $mb MB (الحد $($f.maxMB) MB)" }
            [pscustomobject]@{ Time = (Get-Date -Format 's'); Folder = $f.path; MB = $mb; MaxMB = $f.maxMB; Over = $over } | Export-Csv @csvArgs
        } catch {
            $code = 1
            Write-Error "ERROR: $($_.Exception.Message)" -ErrorAction Continue
        }
    }
} catch {
    $code = 1
    Write-Error "ERROR: $($_.Exception.Message)" -ErrorAction Continue
} finally {
    Stop-Transcript | Out-Null
}
exit $code
~~~

~~~powershell disklog\register.ps1
param([string]$TaskName = 'DiskLog', [string]$At = '20:00', [switch]$DryRun)
$script = Join-Path $PSScriptRoot 'disk-log.ps1'
if (Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue) { "'$TaskName' موجودة، مش هسجّلها تاني"; exit 0 }
$action = New-ScheduledTaskAction -Execute 'pwsh.exe' -Argument "-NoProfile -WindowStyle Hidden -File $__bt"$script$__bt""
$trigger = New-ScheduledTaskTrigger -Daily -At $At
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Minutes 10)
if ($DryRun) {
    "DRY RUN: '$TaskName' كل يوم الساعة $At"
    "  $($action.Execute) $($action.Arguments)"
    "  StartWhenAvailable=$($settings.StartWhenAvailable) ExecutionTimeLimit=$($settings.ExecutionTimeLimit)"
    exit 0
}
Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Settings $settings -Description 'Daily disk usage log' | Out-Null
"اتسجّلت '$TaskName'"
~~~

~~~text الناتج (تشغيلتين ورا بعض بـ pwsh -NoProfile -File، زي ما المهمة هتشغّله؛ 7.7 و 5.1)
WARNING: C:\Users\student\lab\data\photos = 3 MB (الحد 2 MB)
exit 0
WARNING: C:\Users\student\lab\data\photos = 3 MB (الحد 2 MB)
exit 0
> Get-Content disklog\history.csv
"Time","Folder","MB","MaxMB","Over"
"2026-12-23T12:31:50","C:\Users\student\lab\data\photos","3","2","True"
"2026-12-23T12:31:50","C:\Users\student\lab\data\docs","0.2","1","False"
"2026-12-23T12:31:51","C:\Users\student\lab\data\photos","3","2","True"
"2026-12-23T12:31:51","C:\Users\student\lab\data\docs","0.2","1","False"
~~~

config تاني فيه فولدر [[nope]] مش موجود وبعده docs:

~~~text الناتج (7.7)
Write-Error: ERROR: الفولدر مش موجود: C:\Users\student\lab\data\nope
exit 1
> @(Import-Csv disklog\history.csv).Count
5
> Select-String -Path (Get-ChildItem disklog\logs | Sort-Object Name | Select-Object -Last 1).FullName -Pattern ERROR -SimpleMatch -Quiet
True
> .\disklog\register.ps1 -DryRun; "exit $LASTEXITCODE"
DRY RUN: 'DiskLog' كل يوم الساعة 20:00
  pwsh.exe -NoProfile -WindowStyle Hidden -File "C:\Users\student\lab\disklog\disk-log.ps1"
  StartWhenAvailable=True ExecutionTimeLimit=PT10M
exit 0
~~~

(الصفوف بقت ٥: الفولدر الغلط اتسجّل error، و docs اللي بعده اتكتب عادي. و 5.1 بيعرض نفس الـ error بشكله الطويل [[disk-log.ps1 : ERROR: ...]] + CategoryInfo.)

**من التوثيق (مش متجرّب، لأنه بيسجّل مهمة على الجهاز):** [[.\register.ps1]] من غير [[-DryRun]] بيسجّلها، وتشغيله تاني بيطبع «موجودة». و [[Start-ScheduledTask -TaskName DiskLog]] بيشغّلها دلوقتي، و [[(Get-ScheduledTaskInfo -TaskName DiskLog).LastTaskResult]] بيبقى نفس الـ exit code: [[0]] للتشغيلة السليمة و [[1]] مع الفولدر الغلط (اللي جربناه فوق بالـ exit code مباشرة). والشيل: [[Unregister-ScheduledTask -TaskName DiskLog -Confirm:$false]].

**كل حتة بتعمل إيه:**
- **[[Export-Csv -Append]]:** بيكتب الهيدر بس لو الملف مش موجود، فالتشغيلات كلها في ملف واحد بهيدر واحد. و [[$csvArgs]] بيحط [[-NoTypeInformation]] في 5.1 بس (وإلا [[#TYPE]] كان هيدخل في أول الملف).
- **try جوه الـ loop وواحد برّه:** فولدر بايظ مبيوقّفش الباقي، و config بايظ (أو مش موجود) بيتمسك في البرّاني. الاتنين بيخلّوا [[$code = 1]].
- **[[Write-Error ... -ErrorAction Continue]]:** بيطلع في الـ transcript وفي stderr من غير ما يوقف السكربت.
- **[[exit $code]]:** ده اللي Task Scheduler بيحطه في LastTaskResult، فتعرف من [[Get-ScheduledTaskInfo]] إن آخر تشغيلة فيها مشكلة.
- **[[-WindowStyle Hidden]] و [[-StartWhenAvailable]]:** مفيش نافذة بتفتح كل يوم، ولو الجهاز كان مقفول وقت المعاد بتشتغل أول ما يفتح. [[ExecutionTimeLimit]] بيوقفها لو علّقت.

**الغلطة الشائعة:** المهمة بتشتغل من [[C:\Windows\System32]]، فأي مسار نسبي في السكربت ([[.\config.json]]) هيدوّر هناك. كل المسارات هنا من [[$PSScriptRoot]].` },
        { lvl: 'فكرة', t: R`بياناتك انت`, what: R`اختار بيانات حقيقية عندك: كشف حساب CSV من البنك، أو لستة كتب، أو درجات، أو export من أي برنامج. وابني عليها أداة بتقرا وتنضّف وتطلّع تقرير JSON أو CSV، وتتشغّل لوحدها كل أسبوع بمهمة مجدولة. انت اللي بتقرر الأعمدة والتقرير.`, done: R`الأداة بتشتغل على ملف جديد من نفس النوع من غير ما تغيّر الكود، والصفوف البايظة بتتطبع كتحذير ومبتوقّفش الباقي، والمهمة بتشتغل في معادها و [[LastTaskResult]] = ٠.`, ext: R`خلّيها تقرا أكتر من صيغة (CSV و JSON و XML) وتطلّع نفس التقرير، وزوّد مقارنة بالأسبوع اللي فات، وحط الإعدادات في ملف config بدل الكود.`, sol: R`**هتشوف إيه (المثال اللي اتعمل):** أداة بتقرا كشف حساب بنك CSV وتطلّع [[report.json]] فيه الداخل والخارج لكل أسبوع وعدد الصفوف البايظة، وبتشتغل على ملف شهر جديد من غير تعديل. فكرتك انت ممكن تبقى بيانات تانية خالص؛ ده مثال كامل.

~~~text bank\statement.csv (فيه صفين بايظين عن قصد)
Date,Description,Amount
2026-12-01,Salary,15000
2026-12-02,Supermarket,-850.25
2026-12-03,Coffee,-45
2026-12-09,Electricity,-620
2026-12-10,Transfer,
2026-12-11,Pharmacy,-130.5
13/12/2026,Books,-300
2026-12-16,Restaurant,-410
~~~

~~~powershell bank\weekly-report.ps1
<#
.SYNOPSIS
يقرا كشف حساب CSV (Date و Description و Amount) ويطلّع report.json بمجموع كل أسبوع.
.EXAMPLE
.\weekly-report.ps1 -In .\statement.csv
#>
param(
    [ValidateScript({ Test-Path $_ -PathType Leaf })][string]$In = (Join-Path $PSScriptRoot 'statement.csv'),
    [string]$Out = (Join-Path $PSScriptRoot 'report.json')
)
$inv = [Globalization.CultureInfo]::InvariantCulture
$bad = 0
$rows = foreach ($r in Import-Csv $In) {
    $d = [datetime]::MinValue; $a = 0.0
    $okDate = [datetime]::TryParseExact($r.Date, 'yyyy-MM-dd', $inv, [Globalization.DateTimeStyles]::None, [ref]$d)
    $okAmount = [double]::TryParse($r.Amount, [Globalization.NumberStyles]::Float, $inv, [ref]$a)
    if (-not ($okDate -and $okAmount)) { $bad++; Write-Warning "صف بايظ: $($r.Date),$($r.Description),$($r.Amount)"; continue }
    $week = $d.AddDays(-(([int]$d.DayOfWeek + 6) % 7)).ToString('yyyy-MM-dd')   # أول الأسبوع (الاتنين)
    [pscustomobject]@{ Week = $week; Amount = $a }
}
$weeks = $rows | Group-Object Week | Sort-Object Name | ForEach-Object {
    $inSum = ($_.Group | Where-Object Amount -gt 0 | Measure-Object Amount -Sum).Sum
    $outSum = ($_.Group | Where-Object Amount -lt 0 | Measure-Object Amount -Sum).Sum
    [pscustomobject]@{ Week = $_.Name; In = [double]$inSum; Out = [math]::Abs([double]$outSum); Count = $_.Count }
}
$report = [pscustomobject]@{ Source = (Split-Path -Leaf $In); BadRows = $bad; Weeks = @($weeks) }
$report | ConvertTo-Json -Depth 4 | Set-Content $Out -Encoding utf8
"اتكتب $(Split-Path -Leaf $Out): $(@($weeks).Count) أسابيع، $bad صفوف بايظة"
~~~

~~~text الناتج (7.7)
> .\bank\weekly-report.ps1; "exit $LASTEXITCODE"
WARNING: صف بايظ: 2026-12-10,Transfer,
WARNING: صف بايظ: 13/12/2026,Books,-300
اتكتب report.json: 3 أسابيع، 2 صفوف بايظة
exit 0
> Get-Content bank\report.json
{
  "Source": "statement.csv",
  "BadRows": 2,
  "Weeks": [
    {
      "Week": "2026-11-30",
      "In": 15000.0,
      "Out": 895.25,
      "Count": 3
    },
    {
      "Week": "2026-12-07",
      "In": 0.0,
      "Out": 750.5,
      "Count": 2
    },
    {
      "Week": "2026-12-14",
      "In": 0.0,
      "Out": 410.0,
      "Count": 1
    }
  ]
}
> .\bank\weekly-report.ps1 -In .\bank\jan.csv -Out .\bank\jan.json
اتكتب jan.json: 1 أسابيع، 0 صفوف بايظة
~~~

(5.1 نفس الأرقام؛ بيكتب [[15000]] بدل [[15000.0]] وبإزاحة أكبر. و [[Get-Help .\bank\weekly-report.ps1]] بيطلّع الـ SYNOPSIS، والـ SYNTAX فيه [[-In]] و [[-Out]] الاتنين اختياريين.)

**الجدولة الأسبوعية:** نفس [[register.ps1]] بتاع المشروع اللي فات بـ [[New-ScheduledTaskTrigger -Weekly -DaysOfWeek Sunday -At 9am]] و [[-DryRun]] الأول. التسجيل الفعلي و [[LastTaskResult]] من التوثيق زي المشروع اللي فات.

**كل حتة بتعمل إيه:**
- **[[TryParseExact(..., 'yyyy-MM-dd', ...)]]:** التاريخ لازم بالشكل ده بالظبط، فـ [[13/12/2026]] اتحسب بايظ بدل ما يتقري غلط (شهر 13).
- **حساب أول الأسبوع:** [[DayOfWeek]] الأحد = 0، فـ [[([int]$d.DayOfWeek + 6) % 7]] بيدّي عدد الأيام من الاتنين، ونطرحهم.
- **[[In]] و [[Out]] منفصلين:** الداخل والخارج مبيلغوش بعض، والخارج بـ [[[math]::Abs]] رقم موجب.
- **[[Weeks = @($weeks)]] و [[-Depth 4]]:** حتى لو أسبوع واحد يفضل array (اتجرّب على jan.csv)، والعمق كفاية للتقرير ← Weeks ← كل أسبوع.

**فخ ظهر في التجربة:** في أول نسخة كان اسم المجموع [[$in]]. أسامي المتغيرات في PowerShell مش حساسة للحروف الكبيرة، فـ [[$in]] هو نفسه الـ parameter [[$In]]، والـ [[ValidateScript]] اللي عليه فضل لازق فيه. النتيجة: [[The variable cannot be validated because the value 15000 is not a valid value for the In variable.]] والتقرير طلع ٠ أسابيع. اتغيّر الاسم لـ [[$inSum]].

**الغلطة الشائعة:** [[[datetime]$r.Date]]: بيقبل أشكال كتير حسب إعدادات الجهاز، فـ [[03/12/2026]] ممكن تتقري ١٢ مارس على جهاز و ٣ ديسمبر على جهاز تاني من غير ما حد ياخد باله.` },
      ],
      items: [
        {
          cmd: "Import-Csv",
          title: "اقرا ملف CSV واشتغل عليه كجدول",
          desc: R`[[Import-Csv]] بيقرا ملف CSV ويحوّل كل صف لـ object، وأول سطر في الملف (الهيدر) بيبقى أسامي الخصائص. فبعد [[$users = Import-Csv .\users.csv]] تقدر تقول [[$users[0].Email]] أو تفلتر وترتب بـ Where-Object و Sort-Object زي أي ناتج أمر. في bash ده محتاج [[awk -F,]] وتعدّ الأعمدة بإيدك.

أول ٦ سطور في المثال بتعمل الملف للتجربة: here-string ([[@" ... "@]]، درس النصوص) متبعت لـ [[Set-Content]]. بعدها [[.Count]] عدد الصفوف من غير الهيدر، و [[Measure-Object -Property Age -Average]] متوسط عمود.

أهم حاجة: كل القيم اللي جاية من CSV نصوص، حتى الأرقام. عشان كده الفلتر فيه [[[int]$_.Age]]: من غيرها المقارنة بتبقى نص بنص (درس عوامل المقارنة). والسطر اللي بعده بيعمل عمود جديد: [[($_.Email -split '@')[1]]] يقطّع الإيميل عند [[@]] وياخد الجزء التاني (الدومين)، وبيصدّر النتيجة CSV جديد. وخلي بالك: Excel على أجهزة كتير بيحفظ CSV بفاصلة منقوطة [[;]] بدل الفاصلة، ساعتها [[-Delimiter ';']].`,
          example: R`@"
Name,Email,Age
Ali,ali@example.com,31
Sara,sara@example.com,24
Omar,omar@example.com,40
"@ | Set-Content users.csv
$users = Import-Csv .\users.csv
$users.Count
$users[0].Email
$users | Where-Object { [int]$_.Age -gt 30 } | Select-Object -ExpandProperty Name
($users | Measure-Object -Property Age -Average).Average
$users | ForEach-Object {
    [PSCustomObject]@{ Name = $_.Name; Domain = ($_.Email -split '@')[1] }
} | Export-Csv domains.csv -NoTypeInformation
Get-Content domains.csv`,
          try: R`ضيف للـ CSV عمود Active فيه yes أو no، واعمل ملف [[active.csv]] فيه الاسم والإيميل للـ Active بس.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** CSV فيه عمودين Name و Age، والأعمار [[100]] و [[24]] و [[9]]. رتّبه بـ [[Sort-Object Age]] وبعدين بـ [[Sort-Object { [int]$_.Age }]] واطبع الأسامي.`, done: R`الأول بيطلع ترتيب نصوص: [[100]] ثم [[24]] ثم [[9]] (زي ترتيب القاموس)، والتاني [[9]] ثم [[24]] ثم [[100]]. أي عمود جاي من CSV نص لحد ما تحوّله انت.`, sol: R`~~~powershell
"Name,Age$__btnmona,100$__btnomar,24$__btnsara,9" | Set-Content ages.csv
$rows = Import-Csv ages.csv
'text sort: ' + (($rows | Sort-Object Age | ForEach-Object { "$($_.Name)=$($_.Age)" }) -join ' ')
'int sort:  ' + (($rows | Sort-Object { [int]$_.Age } | ForEach-Object { "$($_.Name)=$($_.Age)" }) -join ' ')
'type: ' + $rows[0].Age.GetType().Name
~~~

~~~text الناتج (7.7 و 5.1)
text sort: mona=100 omar=24 sara=9
int sort:  sara=9 omar=24 mona=100
type: String
~~~

**ليه:** [[Import-Csv]] مبيعرفش أنواع؛ كل خانة بتوصل [[String]] (السطر الأخير بيأكد). ترتيب النصوص بيقارن حرف حرف: [['1']] قبل [['2']] قبل [['9']]، فـ [['100']] جت الأول. [[Sort-Object { [int]$_.Age }]] بيرتّب بقيمة محسوبة: كل صف بيتحوّل لرقم وقت المقارنة بس، والبيانات نفسها مبتتغيرش.

**الغلطة الشائعة:** تفتكر إن [[Sort-Object Age -Descending]] هيجيب الأكبر سنًا الأول. هيجيب [['9']] الأول.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** ملف من Excel بيستخدم [[;]] بدل الفاصلة (أول سطر [[Name;Email;Age]]). اقراه مرة عادي ومرة بـ [[-Delimiter ';']]، واطبع أسامي الخصايص بـ [[$rows[0].PSObject.Properties.Name]].`, done: R`من غير [[-Delimiter]] بيطلع خاصية واحدة اسمها [[Name;Email;Age]] كلها، ومعاه تلات خصايص Name و Email و Age. اتجرب على 7.7 و 5.1.`, sol: R`~~~powershell
"Name;Email;Age$__btnmona;mona@example.com;31$__btnomar;omar@example.com;24" | Set-Content excel.csv
$a = Import-Csv excel.csv
'plain: ' + ($a[0].PSObject.Properties.Name -join ' | ') + '  count=' + @($a[0].PSObject.Properties).Count
$b = Import-Csv excel.csv -Delimiter ';'
'semi:  ' + ($b[0].PSObject.Properties.Name -join ' | ') + '  count=' + @($b[0].PSObject.Properties).Count
'first email: ' + $b[0].Email
~~~

~~~text الناتج (7.7 و 5.1)
plain: Name;Email;Age  count=1
semi:  Name | Email | Age  count=3
first email: mona@example.com
~~~

**ليه:** [[Import-Csv]] بيفصل بالفاصلة افتراضيًا، والسطر مفيهوش ولا فاصلة، فالهيدر كله بقى اسم خاصية واحدة [[Name;Email;Age]] وكل صف بقى نص واحد. [[-Delimiter ';']] بيقوله الفاصل الصح. Excel بيستخدم [[;]] لما إعدادات المنطقة في ويندوز بتستخدم الفاصلة في الأرقام العشرية (زي ألمانيا وفرنسا).

**بديل:** [[-UseCulture]] بياخد الفاصل من إعدادات ويندوز، وده بيطابق Excel على نفس الجهاز بس.

**الغلطة الشائعة:** تشوف [[$a[0].Email]] فاضي وتفتكر الملف فاضي. اطبع [[PSObject.Properties.Name]] الأول؛ ده أسرع تشخيص لأي CSV غريب.` },
            { lvl: 'تحدي', t: R`**مسألة:** [[users.csv]] (Name و Email) و [[orders.csv]] (Email و Amount، واليوزر ممكن يبقى ليه كذا طلب أو ولا طلب). طلّع [[totals.csv]] فيه كل يوزر ومجموع طلباته، باستخدام [[Group-Object Email -AsHashTable]] أو hashtable بتبنيه بإيدك.`, done: R`اليوزر اللي ملوش طلبات موجود في الملف بـ [[0]] مش ناقص، ومجموع عمود Total كله بيساوي [[(Import-Csv orders.csv | Measure-Object Amount -Sum).Sum]]، والملف مفيهوش سطر [[#TYPE]] في أوله.`, sol: R`~~~powershell
"Name,Email$__btnMona,mona@example.com$__btnOmar,omar@example.com$__btnSara,sara@example.com" | Set-Content users.csv
"Email,Amount$__btnmona@example.com,120.5$__btnomar@example.com,40$__btnmona@example.com,79.5$__btnomar@example.com,10" | Set-Content orders.csv

$byEmail = Import-Csv orders.csv | Group-Object Email -AsHashTable -AsString
$csvArgs = @{ Path = 'totals.csv'; Encoding = 'utf8' }
if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }   # 5.1 بس
Import-Csv users.csv | ForEach-Object {
    $total = 0
    if ($byEmail -and $byEmail.ContainsKey($_.Email)) {
        $total = ($byEmail[$_.Email] | ForEach-Object { [double]$_.Amount } | Measure-Object -Sum).Sum
    }
    [pscustomobject]@{ Name = $_.Name; Email = $_.Email; Total = $total }
} | Export-Csv @csvArgs
Get-Content totals.csv
'sum totals: ' + (Import-Csv totals.csv | Measure-Object Total -Sum).Sum
'sum orders: ' + (Import-Csv orders.csv | Measure-Object Amount -Sum).Sum
~~~

~~~text الناتج (7.7 و 5.1)
"Name","Email","Total"
"Mona","mona@example.com","200"
"Omar","omar@example.com","50"
"Sara","sara@example.com","0"
sum totals: 250
sum orders: 250
~~~

**ليه:** [[Group-Object Email -AsHashTable -AsString]] بيعمل hashtable مفتاحه الإيميل وقيمته الطلبات بتاعته، فكل يوزر بندوّر عليه مرة واحدة بدل ما نلف على الطلبات كلها لكل يوزر. Sara ملهاش مفتاح، فـ [[$total]] فضل [[0]] وظهرت في الملف. [[-AsString]] بيخلّي المفاتيح نصوص عادية فـ [[ContainsKey]] يشتغل.

**ليه [[$csvArgs]]:** في 5.1 [[Export-Csv]] من غير [[-NoTypeInformation]] بيكتب أول سطر [[#TYPE System.Management.Automation.PSCustomObject]] (اتجرّب). وفي 7.7 نفس الـ switch بيطلّع تحذير: [[Parameter 'NoTypeInformation' is obsolete. This parameter is obsolete and has no effect.]]. فالـ splatting بيحطه في 5.1 بس، والسكربت نضيف في الاتنين.

**فخ ظهر في التجربة:** أول نسخة كانت [[Measure-Object { [double]$_.Amount } -Sum]]. في 7.7 جابت 250، وفي 5.1 رجعت **فاضي من غير ولا error**، لأن 5.1 مبيقبلش scriptblock مكان اسم الخاصية في [[Measure-Object]]. الحل اللي شغال في الاتنين: [[ForEach-Object { [double]$_.Amount } | Measure-Object -Sum]].

**الغلطة الشائعة:** تلف على اليوزرز وتعمل [[Where-Object Email -eq ...]] على الطلبات جوه كل لفة: صح، بس مع ١٠ آلاف يوزر و ١٠٠ ألف طلب هيبقى بطيء جدًا.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** CSV فيه [[mona,100]] و [[omar,24]] و [[sara,9]] (Name و Age). [[Where-Object Age -gt 30]] المفروض يجيب mona بس. شغّله واعرف جاب مين وليه.`, done: R`جاب [[sara]] بس: الـ Age نص، فالمقارنة بقت بالحروف ([['9']] بعد [['30']] و [['100']] قبلها). والتصليح [[Where-Object { [int]$_.Age -gt 30 }]] بيجيب [[mona]]، في 7 و 5.1.`, sol: R`~~~powershell
"Name,Age$__btnmona,100$__btnomar,24$__btnsara,9" | Set-Content ages2.csv
'as text: ' + ((Import-Csv ages2.csv | Where-Object Age -gt 30).Name -join ',')
'as int:  ' + ((Import-Csv ages2.csv | Where-Object { [int]$_.Age -gt 30 }).Name -join ',')
~~~

~~~text الناتج (7.7 و 5.1)
as text: sara
as int:  mona
~~~

**ليه:** [[Age]] نص، و [[-gt 30]] لما الشمال نص بيحوّل اليمين لنص ويقارن بالحروف: [['9' -gt '30']] صح (لأن 9 بعد 3)، و [['100' -gt '30']] غلط (لأن 1 قبل 3)، و [['24']] غلط. فجه sara بس. [[[int]$_.Age]] بيخلّي الشمال رقم، فالمقارنة بقت بالأرقام.

**الغلطة الشائعة:** تقلب المقارنة [[30 -lt $_.Age]] وتفتكرها نفس الحاجة. هنا الشمال رقم فـ PowerShell بيحوّل اليمين لرقم، والنتيجة بتطلع صح بالصدفة. أوضح تحوّل صراحة بـ [[[int]]].` },
            { lvl: 'تطبيق', t: R`**ابني:** CSV فيه ٥ أشخاص (name و city و age) في ٣ مدن. اطبع لكل مدينة: الاسم، وعدد الناس، ومتوسط السن برقم عشري واحد، بـ [[Group-Object city]] و [[Measure-Object age -Average]] و [[-f]].`, done: R`٣ سطور بالشكل [[Cairo 2 30.0]]، ومجموع العدد ٥، وكل متوسط مطابق للحساب بإيدك. (ترتيب المدن ممكن يختلف بين 7 و 5.1؛ زوّد [[Sort-Object Name]] لو محتاجه ثابت.)`, sol: R`~~~powershell
"name,city,age$__btnMona,Cairo,31$__btnOmar,Alex,24$__btnSara,Cairo,29$__btnAli,Giza,40$__btnNour,Alex,27" | Set-Content people.csv
Import-Csv people.csv | Group-Object city | Sort-Object Name | ForEach-Object {
    $avg = ($_.Group | ForEach-Object { [int]$_.age } | Measure-Object -Average).Average
    '{0,-6} {1} {2:N1}' -f $_.Name, $_.Count, $avg
}
~~~

~~~text الناتج (7.7 و 5.1)
Alex   2 25.5
Cairo  2 30.0
Giza   1 40.0
~~~

**ليه:** [[Group-Object city]] بيعمل جروب لكل مدينة: [[.Name]] اسم المدينة، و [[.Count]] عدد الصفوف، و [[.Group]] الصفوف نفسها. المتوسط بيتحسب من [[.Group]]. و [[-f]] بيشكّل السطر: [[{0,-6}]] الاسم في ٦ خانات من الشمال، و [[{2:N1}]] رقم برقم عشري واحد (30 بقت [[30.0]]). الحساب بإيدك: Alex (24+27)/2 = 25.5، Cairo (31+29)/2 = 30، والعدد ٢+٢+١ = ٥.

**الترتيب:** من غير [[Sort-Object Name]]، 7.7 طلّع [[Alex,Cairo,Giza]] و 5.1 طلّع [[Cairo,Alex,Giza]] (ترتيب أول ظهور في الملف).

**ملاحظة:** [[Measure-Object age -Average]] على العمود النصي مباشرة طلّع [[30.2]] صح في الاتنين (بيحوّل لوحده). بس [[Measure-Object { [int]$_.age }]] بالـ scriptblock شغال في 7 بس؛ في 5.1 بيرجع فاضي، فاستخدمت [[ForEach-Object]] قبله.

**الغلطة الشائعة:** [[{2:N1}]] بيتبع إعدادات المنطقة في ويندوز: بإعدادات ألمانية [[30.0]] بتطلع [[30,0]] (اتجرّب بـ [[[string]::Format([cultureinfo]'de-DE', '{0:N1}', 30.0)]]). لو الناتج رايح لبرنامج تاني، استخدم [[.ToString('0.0', [cultureinfo]::InvariantCulture)]].` },
          ],
          flag: "script",
          deep: {
            why: "CSV هو اللغة المشتركة بين الناس والسكربتات: لستة يوزرز من HR، أو تصدير من Excel أو من قاعدة بيانات، أو تقرير هتبعته لمديرك. سكربت يقرا CSV ويعمل حاجة لكل صف (يبعت إيميل، يعمل فولدر، يتأكد من سيرفر) ده من أكتر أنواع الأتمتة فايدة.",
            how: R`Import-Csv بيستخدم أول سطر أسامي. لو الملف مفيهوش هيدر: [[-Header Name, Email, Age]]. ولو فيه أسامي أعمدة بمسافات زي «First Name»، اقراها بـ [[$_."First Name"]] أو [[$_.'First Name']].

الترميز: لو العربي طالع رموز، الملف غالبًا من Excel. جرّب [[-Encoding utf8]]، ولو كان ANSI عربي في 5.1 [[-Encoding Default]]. وعند التصدير لـ Excel اللي بيفتح العربي صح: [[Export-Csv -Encoding utf8BOM]] في PowerShell 7 (درس Export-Csv).

الفاصل: [[-Delimiter ';']] أو [[-UseCulture]] (ياخد الفاصل من إعدادات لغة ويندوز). لو الفاصل غلط هتلاقي عمود واحد اسمه كل الهيدر لازق في بعضه.

القيم نصوص: [[[int]]] و [[[double]]] و [[[datetime]]] عشان تحسب أو تقارن. و [[Sort-Object { [int]$_.Age }]] للترتيب الرقمي. و [[Measure-Object]] بيحوّل لوحده، عشان كده المتوسط اشتغل.

الملفات الكبيرة: Import-Csv بيقرا صف صف، فـ [[Import-Csv big.csv | Where-Object ... | Export-Csv out.csv]] مش بيحمّل الملف كله في الرام. لكن [[$all = Import-Csv big.csv]] بيحمّله كله.

و [[ConvertFrom-Csv]] نفس الفكرة بس على نص مش ملف، مفيد مع ناتج برامج قديمة زي [[tasklist /fo csv | ConvertFrom-Csv]].`,
            when: "أي «لستة» جاية من بره السكربت: يوزرز، سيرفرات، منتجات، أسعار. وكمان تقارير بتطلع من السكربت لحد بيفتحها في Excel.",
            mistakes: R`تقارن أعمار أو أسعار من CSV من غير [[[int]]] فـ "9" تطلع أكبر من "30". أو تفتح ملف Excel بـ [[;]] من غير [[-Delimiter]] فيطلع عمود واحد. أو تصدّر بـ [[Export-Csv]] من غير [[-NoTypeInformation]] في 5.1 فأول سطر في الملف يبقى [[#TYPE]]. أو تعمل [[Format-Table]] قبل Export-Csv.`
          },
          teach: R`## الفكرة: ملف CSV يبقى جدول objects

CSV ملف نص عادي: أول سطر أسامي الأعمدة، وكل سطر بعده صف، والقيم مفصولة بفاصلة. [[Import-Csv]] بيحوّل كل صف لـ object، فتشتغل عليه بـ [[Where-Object]] و [[Sort-Object]] زي ناتج أي أمر. كل اللي تحت اتشغّل كسكربت في PowerShell 7.6 و Windows PowerShell 5.1 وطلع نفس الناتج.

---

## ١. نعمل ملف للتجربة

~~~powershell
@"
Name,Email,Age
Ali,ali@example.com,31
Sara,sara@example.com,24
Omar,omar@example.com,40
"@ | Set-Content users.csv
~~~

- [[@"]] في آخر سطر لوحده بيفتح **here-string**: نص على كذا سطر، و [["@]] في أول سطر لوحده بيقفله (درس النصوص).
- [[|]] بيبعت النص ده لـ [[Set-Content]]، اللي بيكتبه في ملف [[users.csv]] (ولو موجود بيكتب فوقه).

يعني ٦ سطور الكود دول بيعملوا الملف ده بالظبط: هيدر وتلات صفوف.

---

## ٢. نقرا الملف: [[Import-Csv]]

~~~powershell
$users = Import-Csv .\users.csv
$users.Count
$users[0].Email
~~~

~~~text الناتج
3
ali@example.com
~~~

- [[.\users.csv]]: [[.]] الفولدر الحالي، يعني الملف اللي جنبك.
- [[$users]] بقى array فيها 3 objects، واحد لكل صف. الهيدر **مش** صف، هو أسامي الخصائص.
- [[.Count]] عدد العناصر.
- [[$users[0]]] أول عنصر (العد بيبدأ من صفر)، و [[.Email]] الخاصية اللي اسمها Email، اللي جاية من اسم العمود.

ولو كتبت [[$users[0]]] لوحده هتشوفه جدول صغير:

~~~text الناتج
Name Email           Age
---- -----           ---
Ali  ali@example.com 31
~~~

### القيم كلها نصوص

[[$users[0].Age.GetType().Name]] طلع [[String]]. يعني [[31]] هنا نص مش رقم، لأن الملف نص وبس، و Import-Csv مش بيخمّن الأنواع.

---

## ٣. الفلتر: ليه [[[int]]]؟

~~~powershell
$users | Where-Object { [int]$_.Age -gt 30 } | Select-Object -ExpandProperty Name
~~~

~~~text الناتج
Ali
Omar
~~~

نفكّه بالترتيب:

| الحتة | معناها |
|---|---|
| [[Where-Object { ... }]] | سيب العنصر يعدّي لو الشرط اللي بين [[{ }]] True |
| [[$_]] | العنصر الحالي اللي بيعدّي في الـ pipeline (صف واحد) |
| [[[int]$_.Age]] | حوّل العمر من نص لرقم صحيح (integer) |
| [[-gt 30]] | أكبر من ([[gt]] = greater than) 30 |
| [[Select-Object -ExpandProperty Name]] | هات قيمة Name نفسها كنص، مش object فيه عمود Name |

ليه [[[int]]] مهمة؟ لما الشمال نص، PowerShell بيقارن نص بنص، حرف حرف زي ترتيب القاموس. جربتها:

~~~powershell
"9" -gt 30
~~~

~~~text الناتج
True
~~~

"9" طلعت أكبر من 30، لأن الحرف 9 بعد الحرف 3. في الملف بتاعنا الصدفة خلّت النتيجة صح من غير [[[int]]]، لكن أول عمر من رقم واحد هيبوّظ الفلتر من غير ما يطلع أي error.

---

## ٤. المتوسط: [[Measure-Object]]

~~~powershell
($users | Measure-Object -Property Age -Average).Average
~~~

~~~text الناتج
31.6666666666667
~~~

- [[Measure-Object]] بيحسب إحصائيات على عمود: [[-Property Age]] العمود، و [[-Average]] المتوسط (وفيه [[-Sum]] و [[-Maximum]] و [[-Minimum]]).
- بيرجّع object فيه خانات كتير، فالأقواس [[( )]] تنفّذه الأول و [[.Average]] تاخد الخانة دي بس.
- هنا مش محتاج [[[int]]]: Measure-Object بيحوّل النص لرقم لوحده. (31 + 24 + 40) / 3 = 31.67.

---

## ٥. عمود جديد وملف CSV جديد

~~~powershell
$users | ForEach-Object {
    [PSCustomObject]@{ Name = $_.Name; Domain = ($_.Email -split '@')[1] }
} | Export-Csv domains.csv -NoTypeInformation
~~~

من جوه لبرة:

### [[$_.Email -split '@']]

[[-split]] بيقطّع النص عند الحرف ده، ويرجّع array:

~~~text الناتج لـ 'ali@example.com' -split '@'
ali
example.com
~~~

و [[( )[1]]] بياخد العنصر التاني (رقم 1، لأن العد من صفر)، يعني [[example.com]].

### [[[PSCustomObject]@{ ... }]]

[[@{ }]] hashtable: مفتاح = قيمة، والمفاتيح مفصولة بـ [[;]]. و [[[PSCustomObject]]] قبلها بيحوّلها object عادي بخصائص، فـ Export-Csv يشوفها أعمدة: [[Name]] و [[Domain]].

### [[ForEach-Object { ... }]]

بيشغّل الكود ده مرة لكل صف، فيطلع 3 objects جداد.

### [[Export-Csv domains.csv -NoTypeInformation]]

بيكتب الـ objects دي CSV: الهيدر من أسامي الخصائص، وكل object سطر.

~~~text محتوى domains.csv
"Name","Domain"
"Ali","example.com"
"Sara","example.com"
"Omar","example.com"
~~~

Export-Csv بيحط كل قيمة بين علامات تنصيص، وده عادي و Excel بيفهمه.

### ليه [[-NoTypeInformation]]؟

في Windows PowerShell 5.1 من غيره أول سطر في الملف بيبقى سطر زيادة:

~~~text أول سطرين في 5.1 من غير -NoTypeInformation
#TYPE System.Management.Automation.PSCustomObject
"Name","Email","Age"
~~~

في PowerShell 7 السطر ده مش بيتكتب أصلًا، فالـ parameter مش بيضر هناك. اكتبه دايمًا عشان السكربت يشتغل صح في الاتنين.

---

## ٦. الحل (solCode)

~~~powershell
Import-Csv .\users.csv |
    Where-Object Active -eq "yes" |
    Select-Object Name, Email |
    Export-Csv active.csv -NoTypeInformation
~~~

- الـ [[|]] في آخر السطر بيخلي الأمر يكمّل في السطر اللي بعده، فده pipeline واحد.
- [[Where-Object Active -eq "yes"]] شكل مختصر من غير [[{ }]] و [[$_]]، بينفع لشرط واحد بسيط. وهنا مش محتاج تحويل: المقارنة نص بنص.
- [[Select-Object Name, Email]] خلّي العمودين دول بس.

~~~text محتوى active.csv
"Name","Email"
"Ali","ali@example.com"
"Omar","omar@example.com"
~~~

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تقرا CSV كـ objects | [[Import-Csv file.csv]] |
| تقارن أو ترتب أرقام | [[[int]$_.Age]] الأول، لأن كل القيم نصوص |
| إحصائيات عمود | [[Measure-Object -Property X -Average]] |
| عمود جديد | [[[PSCustomObject]@{ ... }]] جوه [[ForEach-Object]] |
| تكتب CSV | [[Export-Csv out.csv -NoTypeInformation]] |
| الملف بفاصلة منقوطة | [[-Delimiter ';']] |`,
          lines: [
            R`بداية here-string: [[@"]] في آخر السطر بيفتح نص على كذا سطر، وكل اللي بعده لحد [["@]] بيبقى نص واحد. هنا بنستخدمه عشان نعمل ملف CSV للتجربة من غير ما تفتح محرر.`,
            R`أول سطر في الـ CSV هو الهيدر: أسامي الأعمدة مفصولة بفاصلة. [[Import-Csv]] بياخد الأسامي دي ويخليها أسامي الخصائص في كل object، فبعدين تكتب [[$_.Email]] بالاسم ده بالظبط.`,
            R`أول صف داتا: كل قيمة مكانها حسب ترتيب الهيدر، فـ Ali في Name و الإيميل في Email و 31 في Age. لو صف فيه قيم أقل من الهيدر، الأعمدة الناقصة قيمتها بتبقى [[$null]].`,
            R`تاني صف: Sara وعمرها 24، وده اللي هيتفلتر بعدين لأنه أقل من 30.`,
            R`تالت صف: Omar وعمره 40. التلات صفوف دول هيبقوا ٣ objects.`,
            R`[["@]] في أول السطر بيقفل الـ here-string، والنص كله بيتبعت في الـ pipe لـ [[Set-Content]] اللي بيكتبه في ملف [[users.csv]] (ولو موجود بيكتب فوقه).`,
            R`[[Import-Csv]] بيقرا الملف ويحوّل كل صف لـ object خصائصه أسامي الأعمدة. الـ objects دي بتتحفظ في [[$users]] كـ array. خلي بالك إن كل القيم بتيجي نصوص، حتى الأرقام.`,
            R`عدد العناصر في الـ array: 3، يعني عدد صفوف الداتا من غير الهيدر.`,
            R`[[$users[0]]] أول object (العد من صفر)، و [[.Email]] خاصية الإيميل بتاعه: [[ali@example.com]]. ده الفرق الكبير عن قراية الملف كنص: بتوصل للقيمة بالاسم مش بتقطيع السطر.`,
            R`بيفلتر اللي عمرهم أكبر من 30: جوه [[Where-Object]] الـ [[$_]] هو اليوزر الحالي، والـ cast لـ int قبل [[$_.Age]] بيحوّل النص لرقم عشان المقارنة تبقى بالقيمة. وبعدين [[-ExpandProperty Name]] بيطلّع الاسم كنص لوحده: Ali و Omar.`,
            R`[[Measure-Object -Property Age -Average]] بيحسب متوسط عمود Age (بيحوّل النصوص لأرقام لوحده)، والأقواس بتخلي الأمر يخلص الأول، وبعدين [[.Average]] بتاخد الرقم بس: 31 تقريبًا (31.666...).`,
            R`بيلف على كل يوزر، وجوه الكتلة [[$_]] هو اليوزر الحالي. القوس المفتوح هنا معناه إن الكتلة مكمّلة في السطور اللي تحت.`,
            R`بيطلّع object جديد بعمودين: الاسم، والدومين. [[$_.Email -split '@']] بيقطّع الإيميل عند [[@]] لجزئين، والـ 1 بين الأقواس المربعة بعدها بيختار العنصر التاني (اللي بعد @): [[example.com]].`,
            R`القوس بيقفل الـ ForEach-Object، والـ objects الجديدة بتروح لـ [[Export-Csv]] اللي بيكتبها في [[domains.csv]] بهيدر Name,Domain. [[-NoTypeInformation]] بيمنع سطر [[#TYPE]] اللي 5.1 بيحطه أول الملف؛ في 7 ده الافتراضي، بس سيبه عشان السكربت يشتغل في الاتنين.`,
            R`بيعرض الملف الجديد كنص خام، فتشوف إن [[Export-Csv]] حط كل قيمة بين علامات تنصيص، وده عادي وأي برنامج CSV بيفهمه.`
          ],
          sol: R`المثال على PowerShell 7.6 و 5.1 طبع نفس الناتج: [[3]] و [[ali@example.com]] و [[Ali]] و [[Omar]] و [[31.6666666666667]]، وبعدين محتوى domains.csv: [["Name","Domain"]] و [["Ali","example.com"]] وهكذا.

الحل في الـ solCode: ضفت Active للهيدر و yes أو no لكل صف، والفلتر [[$_.Active -eq "yes"]] (من غير تحويل، لأنها نص أصلًا، و [[-eq]] مش بيفرّق كابيتال وسمول فـ Yes تعدّي كمان). الملف طلع [["Name","Email"]] وتحته Ali و Omar بس. لو نسيت تزوّد Active في الهيدر، Import-Csv هيتجاهل القيمة الزيادة في كل صف والفلتر مش هيرجع حاجة.`,
          solCode: R`@"
Name,Email,Age,Active
Ali,ali@example.com,31,yes
Sara,sara@example.com,24,no
Omar,omar@example.com,40,yes
"@ | Set-Content users.csv
Import-Csv .\users.csv |
    Where-Object Active -eq "yes" |
    Select-Object Name, Email |
    Export-Csv active.csv -NoTypeInformation
Get-Content active.csv`
        },
        {
          cmd: "ConvertTo-Json -Depth",
          title: "عدّل ملف JSON واكتبه",
          desc: R`الخطوات التلاتة: اقرا الملف كنص واحد وحوّله object ([[Get-Content -Raw | ConvertFrom-Json]]، درس ConvertFrom-Json)، وعدّل بالنقطة زي أي متغير، وبعدين حوّله نص تاني بـ [[ConvertTo-Json]] واكتبه بـ [[Set-Content]]. ده المقابل لـ [[jq]] في bash، بس بمتغيرات عادية.

التعديلات في المثال: [[$cfg.server.port = 8080]] يغيّر قيمة جوه object جوه object، و [[+=]] يزوّد عنصر على array موجودة. أما مفتاح جديد مكانش في الملف فمينفعش بـ [[=]] على طول: لازم [[Add-Member -NotePropertyName version -NotePropertyValue "1.1.0"]] (يعني ضيف خاصية اسمها كذا وقيمتها كذا).

أهم parameter: [[-Depth]]. ConvertTo-Json افتراضيًا بيكتب مستويين بس، وأي حاجة أعمق بتتحوّل لنص زي [[@{origins=System.Object[]}]] والبيانات تضيع. عشان كده دايمًا [[-Depth 10]] أو أكتر. وآخر سطر بيوريك المشكلة بـ [[-Depth 1]]: PowerShell 7 بيطلع تحذير، لكن Windows PowerShell 5.1 بيقطع من غير ولا كلمة. و [[-Encoding utf8]] في PowerShell 7 من غير BOM، في 5.1 بيحط BOM في الأول وده ممكن يبوّظ ملف بيقراه Node.`,
          example: R`$path = ".\appsettings.json"
$cfg = Get-Content $path -Raw | ConvertFrom-Json
$cfg.server.port = 8080
$cfg.server.cors.origins += "https://shop.example.com"
$cfg.features += "orders"
$cfg | Add-Member -NotePropertyName version -NotePropertyValue "1.1.0"
$cfg | ConvertTo-Json -Depth 10 | Set-Content $path -Encoding utf8
Get-Content $path
$cfg | ConvertTo-Json -Depth 1`,
          try: R`اعمل appsettings.json (المحتوى في الـ solCode)، وشغّل المثال، وبعدين غيّر [[-Depth 10]] لـ [[-Depth 2]] في سطر الكتابة وشغّله على نسخة جديدة من الملف وبص عمل إيه في origins.`,
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[@{ a = @{ b = @{ c = @{ d = 1 } } } } | ConvertTo-Json -Compress]] مرة من غير [[-Depth]] ومرة بـ [[-Depth 5]].`, done: R`من غيره بيطلع [[{"a":{"b":{"c":"System.Collections.Hashtable"}}}]]: الافتراضي عمق ٢ والباقي بقى نص. في 7 معاه سطر [[WARNING: Resulting JSON is truncated]] وفي 5.1 من غير ولا تحذير. وبـ [[-Depth 5]] بيطلع [[{"d":1}]] جوه c زي ما هو.`, sol: R`~~~powershell
$o = @{ a = @{ b = @{ c = @{ d = 1 } } } }
$o | ConvertTo-Json -Compress
$o | ConvertTo-Json -Compress -Depth 5
~~~

~~~text الناتج (7.7)
WARNING: Resulting JSON is truncated as serialization has exceeded the set depth of 2.
{"a":{"b":{"c":"System.Collections.Hashtable"}}}
{"a":{"b":{"c":{"d":1}}}}
~~~

~~~text الناتج (5.1)
{"a":{"b":{"c":"System.Collections.Hashtable"}}}
{"a":{"b":{"c":{"d":1}}}}
~~~

**ليه:** [[ConvertTo-Json]] بينزل لعمق ٢ بس افتراضيًا (a عمق ١، b عمق ٢). أي حاجة أعمق بيكتب مكانها اسم النوع كنص. 7 بيحذّرك، و 5.1 بيقطع ساكت، وده أخطر: ملف config بيبوظ من غير ما تاخد بالك. [[-Depth 5]] بيكفي هنا؛ في السكربتات الحقيقية [[-Depth 10]] أو أكتر (الحد الأقصى 100: [[-Depth 101]] بيترفض في 7.7 و 5.1).

**الغلطة الشائعة:** [[Get-Content x.json -Raw | ConvertFrom-Json | ... | ConvertTo-Json | Set-Content x.json]] من غير [[-Depth]]: تعديل خاصية واحدة بيبوّظ كل الأجزاء العميقة في الملف.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[package.json]] تجربة فيه [[scripts]] جواها [[build]] بس. زوّد script اسمه [[lint]] قيمته [[eslint .]]، وغيّر [[version]]، واكتب الملف تاني. جرّب الأول [[$pkg.scripts.lint = "eslint ."]] لوحدها.`, done: R`السطر ده لوحده بيطلع [[The property 'lint' cannot be found on this object]] لأن الخاصية مش موجودة أصلًا، فالصح [[Add-Member -NotePropertyName lint -NotePropertyValue "eslint ."]]. وبعد الكتابة [[(Get-Content package.json -Raw | ConvertFrom-Json).scripts.lint]] بيرجّع [[eslint .]] و build لسه موجود.`, sol: R`~~~powershell
'{ "name": "lab-app", "version": "1.0.0", "scripts": { "build": "vite build" } }' | Set-Content package.json
$pkg = Get-Content package.json -Raw | ConvertFrom-Json
try { $pkg.scripts.lint = "eslint ." } catch { 'ERR: ' + $_.Exception.Message }
$pkg.scripts | Add-Member -NotePropertyName lint -NotePropertyValue "eslint ."
$pkg.version = '1.1.0'
$pkg | ConvertTo-Json -Depth 10 | Set-Content package.json
Get-Content package.json
$re = Get-Content package.json -Raw | ConvertFrom-Json
'lint=' + $re.scripts.lint + '; build=' + $re.scripts.build + '; version=' + $re.version
~~~

~~~text الناتج (7.7)
ERR: Exception setting "lint": "The property 'lint' cannot be found on this object. Verify that the property exists and can be set."
{
  "name": "lab-app",
  "version": "1.1.0",
  "scripts": {
    "build": "vite build",
    "lint": "eslint ."
  }
}
lint=eslint .; build=vite build; version=1.1.0
~~~

(5.1 نفس النتيجة، بس الملف مكتوب بمسافات أكتر بعد [[:]] وإزاحة كبيرة؛ JSON سليم برضه.)

**ليه:** [[ConvertFrom-Json]] بيرجّع [[PSCustomObject]] خصايصه ثابتة على اللي كان في الملف. [[$pkg.version = ...]] شغال لأن [[version]] موجودة، لكن [[lint]] مش موجودة فالتخزين بيفشل. [[Add-Member -NotePropertyName ... -NotePropertyValue ...]] بيضيف خاصية جديدة للـ object. و [[-Depth 10]] عشان [[scripts]] متتقطعش.

**بديل في 7 بس:** [[ConvertFrom-Json -AsHashtable]] بيرجّع hashtable، وفيه [[$pkg.scripts.lint = "eslint ."]] بيضيف عادي.

**الغلطة الشائعة:** [[$pkg.scripts += @{ lint = "eslint ." }]]: اتجرّب وطلع [[Method invocation failed because [System.Management.Automation.PSObject] does not contain a method named 'op_Addition'.]] في 7.7 و 5.1؛ [[+]] بيجمع hashtables مع بعض، مش object مع hashtable.` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** عندك لستة ممكن يبقى فيها عنصر واحد بس. قارن [[@('auth') | ConvertTo-Json]] و [[ConvertTo-Json -InputObject @('auth')]]، وفي 7 جرّب كمان [[@('auth') | ConvertTo-Json -AsArray]]، وفي الآخر [[[pscustomobject]@{ features = @('auth') } | ConvertTo-Json]].`, done: R`الأولى بتطلع [["auth"]] من غير أقواس مربعة (الـ pipe فك اللستة وبعت العنصر لوحده)، و [[-InputObject]] بيطلّعها array، و [[-AsArray]] كمان بس في 7 (5.1 بيقول [[A parameter cannot be found]])، وجوه object الخاصية بتفضل array عادي. يعني لو ملف config بيستنى array، متبعتش اللستة بالـ pipe.`, sol: R`~~~powershell
'pipe:        ' + (@('auth') | ConvertTo-Json -Compress)
'InputObject: ' + (ConvertTo-Json -InputObject @('auth') -Compress)
'AsArray:     ' + (@('auth') | ConvertTo-Json -AsArray -Compress)     # 7 بس
'object:      ' + ([pscustomobject]@{ features = @('auth') } | ConvertTo-Json -Compress)
~~~

~~~text الناتج (7.7)
pipe:        "auth"
InputObject: ["auth"]
AsArray:     ["auth"]
object:      {"features":["auth"]}
~~~

~~~text الناتج (5.1)
pipe:        "auth"
InputObject: ["auth"]
AsArray: A parameter cannot be found that matches parameter name 'AsArray'.
object:      {"features":["auth"]}
~~~

**ليه:** الـ pipe بيبعت **عناصر** اللستة واحد واحد، فـ [[ConvertTo-Json]] شاف نص واحد [['auth']] ومعرفش إنه كان جوه لستة. [[-InputObject]] بيستلم اللستة كلها كـ object واحد فبيكتبها array. [[-AsArray]] (7 بس) بيلف الناتج في array دايمًا. وجوه object، الخاصية قيمتها اللستة نفسها فبتفضل array.

**الغلطة الشائعة:** [[$list | ConvertTo-Json]] لما [[$list]] ساعات فيها عنصر واحد: الملف هيبقى ساعات [[[...]]] وساعات object لوحده، والبرنامج اللي بيقراه هيقع في الحالة دي بس.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** ملف إعدادات محرر فيه [[{ "editor.fontSize": 14, "files": { "exclude": { "node_modules": true } } }]]. غيّر حجم الخط لـ 16 (اسم الخاصية فيه نقطة) واكتبه تاني من غير ما الجزء المتداخل يبوظ.`, done: R`[[$s.'editor.fontSize' = 16]] (بعلامات تنصيص حوالين الاسم)، والكتابة بـ [[ConvertTo-Json -Depth 10]]، وقراية الملف تاني بترجّع [[16]] و [[node_modules]] لسه [[true]]. وخد بالك: 5.1 بيكتب بمسافات كتير وشكل غريب و 7 بمسافتين، والاتنين JSON سليم.`, sol: R`~~~powershell
'{ "editor.fontSize": 14, "files": { "exclude": { "node_modules": true } } }' | Set-Content settings.json
$s = Get-Content settings.json -Raw | ConvertFrom-Json
$s.'editor.fontSize' = 16
$s | ConvertTo-Json -Depth 10 | Set-Content settings.json
Get-Content settings.json
$r = Get-Content settings.json -Raw | ConvertFrom-Json
'fontSize=' + $r.'editor.fontSize' + '; node_modules=' + $r.files.exclude.node_modules + ' (' + $r.files.exclude.node_modules.GetType().Name + ')'
~~~

~~~text الناتج (7.7)
{
  "editor.fontSize": 16,
  "files": {
    "exclude": {
      "node_modules": true
    }
  }
}
fontSize=16; node_modules=True (Boolean)
~~~

~~~text الملف في 5.1 (نفس البيانات، شكل مختلف)
{
    "editor.fontSize":  16,
    "files":  {
                  "exclude":  {
                                  "node_modules":  true
                              }
              }
}
~~~

**ليه:** اسم الخاصية فيه نقطة، و [[$s.editor.fontSize]] من غير تنصيص بيتقري «خاصية editor وجواها fontSize». اتجرّب وطلع [[The property 'fontSize' cannot be found on this object.]]. التنصيص [[$s.'editor.fontSize']] بيقول إن ده اسم واحد. و [[-Depth 10]] حافظ على [[node_modules]] كـ [[Boolean]] [[true]] مش نص.

**الغلطة الشائعة:** تفتح الملف بعد 5.1 وتفتكره باظ عشان الإزاحة غريبة. ده شكل بس؛ لو عايز شكل 7 في 5.1، فيه أدوات تنسيق زي Prettier أو VS Code (Format Document).` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** اكتب check بيفشل لو الـ JSON اتقطع: حوّل [[@{ a = @{ b = @{ c = @{ d = 1 } } } }]] بـ [[-Depth 2]] ومرة بـ [[-Depth 10]]، ولو الناتج فيه [[System.Collections]] اطبع FAIL، غير كده PASS.`, done: R`[[-Depth 2]] طلع [[FAIL]] و [[-Depth 10]] طلع [[PASS]] في 7 و 5.1، وتقدر تحط نفس الـ check في أي سكربت بيكتب config قبل ما يحفظ.`, sol: R`~~~powershell
function Test-JsonDepth([object]$Obj, [int]$Depth) {
    $json = $Obj | ConvertTo-Json -Depth $Depth -Compress -WarningAction SilentlyContinue
    if ($json -match 'System\.Collections') { "FAIL (depth $Depth): $json" } else { "PASS (depth $Depth)" }
}
$o = @{ a = @{ b = @{ c = @{ d = 1 } } } }
Test-JsonDepth $o 2
Test-JsonDepth $o 10
~~~

~~~text الناتج (7.7 و 5.1)
FAIL (depth 2): {"a":{"b":{"c":"System.Collections.Hashtable"}}}
PASS (depth 10)
~~~

**ليه:** الـ JSON المقطوع دايمًا فيه اسم نوع .NET مكان البيانات ([[System.Collections.Hashtable]] للـ hashtable، و [[System.Object[] ]] للستة)، فالبحث عن [[System\.Collections]] بيكشفه. [[-WarningAction SilentlyContinue]] بيخبّي تحذير 7 عشان الناتج يبقى سطر الفحص بس. النقطة في الـ regex عليها [[\]] عشان تبقى نقطة حقيقية مش «أي حرف».

**الغلطة الشائعة:** تعتمد على تحذير 7 بس كفحص: 5.1 مبيطلّعش تحذير خالص، والفحص ده بيشتغل في الاتنين.` },
          ],
          flag: "script",
          deep: {
            why: R`سكربت ديبلوي محتاج يغيّر البورت أو رابط الـ API في ملف إعدادات، أو يزوّد version في package.json، أو يحدّث إعدادات VS Code لفريق كامل. تعديل JSON بـ [[-replace]] على النص هش جدًا، والطريقة الصح إنك تفهمه object وتعدّله.`,
            how: R`[[ConvertFrom-Json]] بيرجع PSCustomObject. في PowerShell 7 فيه [[-AsHashtable]] لو عايز hashtable (أسهل في إضافة وحذف مفاتيح، وبيقبل مفاتيح بتفرق بالكابيتال بس). وفيه كمان [[-Depth]] لـ ConvertFrom-Json في 7، افتراضيه 1024 فمش هتحتاجه غالبًا. في 5.1 مفيش الاتنين.

مفتاح جديد: [[Add-Member]] زي المثال. أو مع hashtable: [[$cfg["version"] = "1.1.0"]].

حذف مفتاح: [[$cfg.PSObject.Properties.Remove("debug")]].

ConvertTo-Json الافتراضي [[-Depth 2]]، والحد الأقصى 100. التحذير «Resulting JSON is truncated» ظهر في PowerShell 7.1، قبلها (وفي 5.1) القطع بيحصل بصمت.

الشكل: PowerShell 7 بيكتب بمسافتين مرتبين. 5.1 بيكتب بمسافات غريبة بس JSON سليم. و [[-Compress]] سطر واحد من غير مسافات. وفي 5.1 حروف زي [[<]] و [[']] بتتكتب [[\u003c]] و [[\u0027]]، سليمة بس شكلها وحش.

package.json بالذات: لو هتعدّله من سكربت، [[npm pkg set version=1.2.0]] أضمن لأنه بيحافظ على الترتيب والتنسيق اللي npm متعود عليه.`,
            when: "ملفات إعدادات (appsettings.json، config.json، settings.json بتاع VS Code)، وردود APIs عايز تعدّلها وتبعتها تاني.",
            mistakes: R`تنسى [[-Depth]] فالـ arrays اللي جوه objects تتحول لنص [[System.Object[]]] وتكتب فوق الملف الأصلي، فتضيع الإعدادات. خد نسخة قبل أول تجربة. أو تحاول [[$cfg.newKey = 1]] على مفتاح مش موجود فيطلع [[The property 'newKey' cannot be found on this object]]. أو تكتب بـ [[Set-Content]] في 5.1 من غير [[-Encoding]] فالعربي يضيع.`
          },
          teach: R`## الفكرة: اقرا، عدّل، اكتب

تعديل ملف JSON في PowerShell ٣ خطوات: تحوّل النص لـ object، وتغيّر فيه بالنقطة زي أي متغير، وترجّعه نص وتكتبه. المثال اتشغّل على ملف [[appsettings.json]] اللي في الـ solCode، في PowerShell 7.6 و 5.1.

~~~text appsettings.json قبل التعديل
{
  "name": "shop",
  "server": { "port": 3000, "cors": { "origins": ["http://localhost:5173"] } },
  "features": ["auth", "cart"]
}
~~~

لاحظ إن الملف **متداخل**: [[cors]] جوه [[server]]، و [[origins]] array جوه [[cors]]. ده هيفرق جدًا في آخر الدرس.

---

## ١. القراية

~~~powershell
$path = ".\appsettings.json"
$cfg = Get-Content $path -Raw | ConvertFrom-Json
~~~

- [[Get-Content]] لوحده بيرجّع الملف سطر سطر (array). [[-Raw]] بيرجّعه **نص واحد**، وده اللي ConvertFrom-Json محتاجه عشان يفهم الـ JSON كله مرة واحدة.
- [[ConvertFrom-Json]] بيحوّل النص لـ object من نوع [[PSCustomObject]]. كل مفتاح بقى خاصية، وكل [[{ }]] جوه الملف بقت object جوه object.

~~~text الناتج لو كتبت $cfg
name server              features
---- ------              --------
shop @{port=3000; cors=} {auth, cart}
~~~

[[@{port=3000; cors=}]] ده مجرد شكل عرض مختصر للـ object اللي جوه، البيانات كلها موجودة.

---

## ٢. التعديل

### قيمة جوه object جوه object

~~~powershell
$cfg.server.port = 8080
~~~

كل نقطة بتنزل مستوى: [[$cfg]] ثم [[server]] ثم [[port]]. و [[=]] بيغيّر القيمة.

### عنصر جديد في array موجودة

~~~powershell
$cfg.server.cors.origins += "https://shop.example.com"
$cfg.features += "orders"
~~~

[[+=]] يعني «زوّد على اللي موجود». على array بيرجّع array جديدة فيها القديم + العنصر الجديد.

### مفتاح جديد خالص: [[Add-Member]]

لو جربت [[$cfg.version = "1.1.0"]] على طول (جربتها في 7.6 و 5.1):

~~~text الناتج
Exception setting "version": "The property 'version' cannot be found on this object. Verify that the property exists and can be set."
~~~

الـ PSCustomObject مش بيقبل خاصية مش موجودة بـ [[=]]. فلازم:

~~~powershell
$cfg | Add-Member -NotePropertyName version -NotePropertyValue "1.1.0"
~~~

- [[Add-Member]] بيضيف عضو (خاصية) لـ object.
- [[-NotePropertyName]] اسم الخاصية، و [[-NotePropertyValue]] قيمتها. «Note property» يعني خاصية عادية شايلة قيمة.

---

## ٣. الكتابة: [[ConvertTo-Json -Depth 10]]

~~~powershell
$cfg | ConvertTo-Json -Depth 10 | Set-Content $path -Encoding utf8
Get-Content $path
~~~

- [[ConvertTo-Json]] العكس: object لنص JSON.
- [[-Depth 10]] انزل لحد 10 مستويات جوه بعض (الشرح في الخطوة الجاية).
- [[Set-Content $path]] اكتب النص فوق الملف، و [[-Encoding utf8]] الترميز.

~~~text الناتج في PowerShell 7.6
{
  "name": "shop",
  "server": {
    "port": 8080,
    "cors": {
      "origins": [
        "http://localhost:5173",
        "https://shop.example.com"
      ]
    }
  },
  "features": [
    "auth",
    "cart",
    "orders"
  ],
  "version": "1.1.0"
}
~~~

كل التعديلات الأربعة موجودة. في 5.1 نفس البيانات بس بمسافات غريبة (زي [["name":  "shop"]] بمسافتين وإزاحات كبيرة)، والـ JSON سليم برضه. وفرق تاني: [[-Encoding utf8]] في 5.1 بيحط BOM (3 بايتات مخفية [[EF BB BF]]) في أول الملف، وفي 7 لأ.

---

## ٤. ليه [[-Depth]]؟ آخر سطر

~~~powershell
$cfg | ConvertTo-Json -Depth 1
~~~

عدّ المستويات: [[$cfg]] نفسه، تحته [[server]] (مستوى 1)، تحته [[cors]] (مستوى 2)، تحته [[origins]]. أي حاجة أعمق من الـ Depth بتتحوّل لنص بدل ما تتكتب JSON:

~~~text الناتج في PowerShell 7.6
WARNING: Resulting JSON is truncated as serialization has exceeded the set depth of 1.
{
  "name": "shop",
  "server": {
    "port": 8080,
    "cors": "@{origins=System.Object[]}"
  },
  ...
~~~

[[cors]] بقت النص [["@{origins=System.Object[]}"]]، يعني الروابط ضاعت. 7 طلّع WARNING، و **5.1 طلّع نفس القطع من غير ولا كلمة**.

ولو مكتبتش [[-Depth]] خالص، الافتراضي 2، وجربته:

~~~text الناتج من غير -Depth
    "cors": {
      "origins": "http://localhost:5173 https://shop.example.com"
    }
~~~

الـ array بقت نص واحد فيه الرابطين لازقين بمسافة. ده أخطر شكل، لأن الملف شكله سليم. عشان كده [[-Depth 10]] (أو أكتر) دايمًا.

---

## ٥. ملف إعدادات بلغة PowerShell: [[.psd1]] و [[Import-PowerShellDataFile]]

جنب JSON، فيه شكل إعدادات خاص بـ PowerShell: ملف [[.psd1]] فيه hashtable واحد، تقراه بـ [[Import-PowerShellDataFile]]. ميزته إنه بيرفض أي كود جوه الملف.

~~~powershell
@'
@{
  Name    = 'lab-backup'
  Keep    = 7
  Folders = @('docs', 'photos')
}
'@ | Set-Content settings.psd1
$cfg = Import-PowerShellDataFile settings.psd1
$cfg.GetType().Name
"$($cfg.Name) keep=$($cfg.Keep) folders=$($cfg.Folders -join ',')"
"@{ Name = (Get-Date) }" | Set-Content bad.psd1
try { Import-PowerShellDataFile bad.psd1 } catch { $_.Exception.Message }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
Hashtable
lab-backup keep=7 folders=docs,photos
Cannot generate a PowerShell object for a ScriptBlock evaluating dynamic expressions. Dynamic expression: @{ Name = (Get-Date) }.
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1 (آخر سطر بس اللي بيفرق)
Exception calling "SafeGetValue" with "0" argument(s): "Cannot generate a Windows PowerShell object for a ScriptBlock evaluating dynamic expressions. Dynamic expression: @{ Name = (Get-Date) }."
~~~

| | [[.psd1]] | JSON |
|---|---|---|
| بيرجع | [[Hashtable]] | [[PSCustomObject]] |
| تعليقات | [[#]] مسموحة في 7.7 و 5.1 (جربناها) | [[//]] اتقبلت في [[ConvertFrom-Json]] بتاع 7.7، و 5.1 رفضها: [[Invalid object passed in, ':' or '}' expected.]] |
| كود جوه الملف | مرفوض: [[(Get-Date)]] طلّع الخطأ اللي فوق، فمحدش يقدر يحط أمر في ملف إعداداتك ويتنفّذ | مفيش كود أصلًا |
| يتقري من برّه PowerShell | لأ | أي لغة |

الـ manifest بتاع الموديول ([[MyTools.psd1]]) هو نفس الشكل. واستخدم [[.psd1]] لإعدادات سكربت PowerShell بس، و JSON لو برنامج تاني هيقرا الملف.

---

## ٦. JSON في سطر واحد، و array دايمًا، وملف من غير سطر زيادة

~~~powershell
$one = [pscustomobject]@{ name = 'api'; port = 3000 }
$one | ConvertTo-Json -Compress
$one | ConvertTo-Json -Compress -AsArray
$one | ConvertTo-Json -Compress | Set-Content -Path one.json -NoNewline
(Get-Item one.json).Length
(Get-Content one.json -Raw).EndsWith('}')
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
{"name":"api","port":3000}
[{"name":"api","port":3000}]
26
True
~~~

في Windows PowerShell 5.1 كله زيه ما عدا [[-AsArray]]: [[A parameter cannot be found that matches parameter name 'AsArray'.]] البديل هناك [[ConvertTo-Json -InputObject @($one)]].

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[ConvertTo-Json -Compress]] | JSON في سطر واحد من غير مسافات ولا أسطر جديدة | تبعته في [[-Body]] لـ API، أو تحطه في سطر لوج، أو ملف كبير والمساحة مهمة |
| [[ConvertTo-Json -AsArray]] | بيلف النتيجة في [[[ ]]] حتى لو object واحد. من غيره object واحد بيطلع [[{...}]] واتنين بيطلعوا [[[...]]]، فشكل الملف بيتغيّر حسب العدد. PowerShell 7 بس | API أو برنامج مستني لستة دايمًا |
| [[Set-Content -NoNewline]] | مبيزوّدش سطر جديد في آخر الملف: الحجم [[26]] بايت بالظبط قد الـ JSON، وآخر حرف [[}]] | ملفات بتتقارن بالـ hash، أو برامج بتعتبر السطر الفاضي في الآخر غلط |

---

## الخلاصة

| الخطوة | الكود |
|---|---|
| اقرا | [[Get-Content $path -Raw]] وبعده [[ConvertFrom-Json]] |
| غيّر قيمة | [[$cfg.server.port = 8080]] |
| زوّد على array | [[$cfg.features += "orders"]] |
| مفتاح جديد | [[Add-Member -NotePropertyName X -NotePropertyValue Y]] |
| اكتب | [[ConvertTo-Json -Depth 10]] وبعده [[Set-Content $path]] |

ومن غير [[-Depth]] الكافي البيانات العميقة بتتحوّل نص، و 5.1 مش بيحذّرك.`,
          lines: [
            R`مسار ملف الإعدادات في متغير، عشان نقرا منه ونكتب فيه بنفس المسار من غير ما نكرره ونغلط فيه.`,
            R`[[-Raw]] بيقرا الملف كله كنص واحد (من غيرها بيرجّع array سطور)، و [[ConvertFrom-Json]] بيحوّل النص لـ object تقدر تمشي فيه بالنقطة. لو الـ JSON فيه غلطة (فاصلة زيادة مثلًا) هنا هيطلع error.`,
            R`بيغيّر قيمة جوه object متداخل: [[$cfg.server]] الـ object اللي اسمه server، وجواه [[port]]. التغيير في الذاكرة بس، والملف مش هيتغيّر غير لما نكتبه في سطر 7.`,
            R`origins هنا array، و [[+=]] بتعمل array جديدة فيها القديم + اللينك الجديد وتحطها مكانها. ده شغال لأن الخاصية origins موجودة أصلًا في الملف.`,
            R`نفس الفكرة على array features في أول مستوى: بتضيف orders في الآخر.`,
            R`الـ object اللي جاي من [[ConvertFrom-Json]] مبيقبلش خاصية جديدة بالنقطة: [[$cfg.version = "1.1.0"]] بيطلع «The property 'version' cannot be found». فـ [[Add-Member]] بيضيفها: [[-NotePropertyName]] اسمها و [[-NotePropertyValue]] قيمتها.`,
            R`بيحوّل الـ object لـ JSON ويكتبه فوق الملف. [[-Depth 10]] مهمة: الافتراضي 2 مستويات بس، وأي حاجة أعمق بتتحوّل لنص زي «@{origins=...}» أو «a b» وتبوّظ الملف. و [[-Encoding utf8]] في 5.1 بيكتب BOM في أول الملف، وفي 7 من غير BOM.`,
            R`بيعرض الملف بعد الكتابة عشان تتأكد إن port بقى 8080 والعناصر الجديدة و version موجودين.`,
            R`نفس الـ object بـ [[-Depth 1]] عشان تشوف المشكلة بعينك: اللي تحت أول مستوى بيتحوّل لنص زي «@{origins=System.Object[]}». في 7 بيطلع WARNING إن الـ JSON اتقطع، وفي 5.1 بيقطعه من غير ولا كلمة.`
          ],
          sol: R`جربته على PowerShell 7.6 و 5.1 بالملف اللي في الـ solCode: الملف بقى فيه [["port": 8080]] و origins فيها الرابطين و features فيها auth و cart و orders وفي الآخر [["version": "1.1.0"]]. وآخر سطر في 7 طلع [[WARNING: Resulting JSON is truncated as serialization has exceeded the set depth of 1.]] وجواه [["cors": "@{origins=System.Object[]}"]]: الـ array اتحولت لنص. و 5.1 طلع نفس القطع من غير أي تحذير، وبمسافات كتير بعد كل [[:]]. وأول 3 بايتات في الملف: في 7 [[{]] على طول، وفي 5.1 BOM ([[EF BB BF]]) من [[-Encoding utf8]].

مع [[-Depth 2]] في سطر الكتابة (جربتها): server و cors اتكتبوا عادي، لكن origins اللي جوه cors اتحوّلت من array لنص واحد: [["origins": "http://localhost:5173 https://shop.example.com"]]، الرابطين لازقين بمسافة. الملف لسه JSON سليم، فمفيش أي error (7 طلّع WARNING بس، و 5.1 ولا كلمة)، بس أي برنامج بيقرا origins كلستة هيبوظ. ولو ده حصل على ملف حقيقي اتكتب فوق الأصل، فخد نسخة الأول.`,
          solCode: R`@"
{
  "name": "shop",
  "server": { "port": 3000, "cors": { "origins": ["http://localhost:5173"] } },
  "features": ["auth", "cart"]
}
"@ | Set-Content appsettings.json`
        },
        {
          cmd: "[xml]",
          title: "اقرا وعدّل ملف XML (web.config و .csproj)",
          desc: R`XML لسه موجود في ويندوز كتير: [[web.config]] و [[.csproj]] و [[app.config]] و [[pom.xml]]. في PowerShell بتحوّل النص لمستند XML بكلمة [[[xml]]] قبل المتغير (اسمها type accelerator، اختصار للنوع XmlDocument)، وبعدها تمشي جوه العناصر بالنقطة زي الفولدرات: [[$doc.configuration.appSettings.add]] بيرجع كل عناصر [[<add>]] اللي جوه appSettings، والـ attributes بتتقري بنفس الطريقة ([[.key]] و [[.value]]).

لما يبقى فيه عناصر كتير بنفس الاسم وعايز واحد بعينه، [[.SelectSingleNode()]] بياخد XPath: [[//add[@key='Debug']]] يعني «أي عنصر add في أي مكان، الـ attribute بتاعه key بيساوي Debug». تعدّل قيمته بـ [[=]] عادي، وبعدين [[$doc.Save($path)]] يكتب الملف.

[[Save()]] دي method من .NET مش أمر PowerShell، فلازم تديها مسار كامل: المسار النسبي بيتحسب من الفولدر اللي PowerShell اتفتح فيه مش من مكانك الحالي. عشان كده المسار متبني بـ [[Join-Path $PSScriptRoot]]. وآخر سطر بيتأكد بـ [[Select-String]] إن التعديل اتكتب.`,
          example: R`$path = Join-Path $PSScriptRoot "web.config"
[xml]$doc = Get-Content $path -Raw
$doc.configuration.appSettings.add | Format-Table key, value
$debug = $doc.SelectSingleNode("//add[@key='Debug']")
$debug.value = "false"
$doc.Save($path)
Select-String -Path $path -Pattern 'Debug'`,
          try: R`احفظ web.config اللي في الـ solCode جنب السكربت، وشغّله. وبعدين عدّل السكربت يغيّر ApiUrl لـ [[https://api.example.com]].`,
          practice: [
            { lvl: 'سريع', t: R`اعمل [[app.csproj]] فيه [[<Project><PropertyGroup><TargetFramework>net8.0</TargetFramework></PropertyGroup></Project>]]، واقرا القيمة بالنقطة.`, done: R`[[$doc.Project.PropertyGroup.TargetFramework]] بيطبع [[net8.0]].`, sol: R`~~~powershell
'<Project><PropertyGroup><TargetFramework>net8.0</TargetFramework></PropertyGroup></Project>' | Set-Content app.csproj
[xml]$doc = Get-Content app.csproj -Raw
$doc.Project.PropertyGroup.TargetFramework
~~~

~~~text الناتج (7.7 و 5.1)
net8.0
~~~

**ليه:** [[[xml]]] قبل المتغير بيحوّل النص لـ XmlDocument، وكل عنصر بقى خاصية بتنزلها بالنقطة. ولأن [[TargetFramework]] جواه نص بس (مفيش attributes)، النقطة بترجّع النص على طول.

**الغلطة الشائعة:** [[Get-Content app.csproj]] من غير [[-Raw]] في ملف كبير: بيرجع سطور، والتحويل بيشتغل غالبًا، بس [[-Raw]] أسرع وأوضح (نص واحد للملف كله).` },
            { lvl: 'تطبيق', t: R`زوّد عنصر [[<add key="Feature" value="on" />]] جديد جوه [[appSettings]] في web.config بتاع الدرس بـ [[CreateElement]] و [[SetAttribute]] و [[AppendChild]]، واحفظ، واقرا الملف تاني.`, done: R`[[@($doc.configuration.appSettings.add).Count]] زاد واحد عن الأول، و [[Select-String -Path web.config -Pattern Feature]] بيلاقي السطر الجديد، والملف لسه بيتقري بـ [[[xml]]] من غير error.`, sol: R`~~~powershell
# web.config بتاع الدرس جنب السكربت
$path = Join-Path $PSScriptRoot 'web.config'
[xml]$doc = Get-Content $path -Raw
'before: ' + @($doc.configuration.appSettings.add).Count
$new = $doc.CreateElement('add')
$new.SetAttribute('key', 'Feature')
$new.SetAttribute('value', 'on')
$doc.configuration.appSettings.AppendChild($new) | Out-Null
$doc.Save($path)
[xml]$doc2 = Get-Content $path -Raw
'after: ' + @($doc2.configuration.appSettings.add).Count
Select-String -Path $path -Pattern Feature | ForEach-Object { 'line ' + $_.LineNumber + ': ' + $_.Line }
~~~

~~~text الناتج (7.7 و 5.1)
before: 2
after: 3
line 6:     <add key="Feature" value="on" />
~~~

~~~text web.config بعد الحفظ
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <appSettings>
    <add key="ApiUrl" value="http://localhost:8000" />
    <add key="Debug" value="true" />
    <add key="Feature" value="on" />
  </appSettings>
</configuration>
~~~

**ليه:** [[CreateElement('add')]] بيعمل عنصر جديد تبع المستند بس لسه مش جوه الشجرة. [[SetAttribute]] بيحط الـ attributes. [[AppendChild]] بيحطه آخر واحد جوه appSettings (وبيرجّع العنصر، فـ [[| Out-Null]]). [[Save]] محتاج مسار كامل. و [[[xml]$doc2]] تاني من غير error = الملف لسه XML سليم.

**الغلطة الشائعة:** [[$doc.Save('web.config')]] بمسار نسبي: .NET بيحسبه من فولدر العملية مش من [[Get-Location]]، فممكن يحفظ في مكان تاني خالص.` },
            { lvl: 'تحدي', t: R`[[pom.xml]] أوله [[<project xmlns="http://maven.apache.org/POM/4.0.0">]] وجواه [[<version>1.2.0</version>]]. اقرا الـ version بالنقطة، وبعدين بـ [[SelectSingleNode('//version')]]، وبعدين بـ [[Select-Xml]] و [[-Namespace @{ m = 'http://maven.apache.org/POM/4.0.0' }]] و [[-XPath '//m:version']].`, done: R`النقطة بتجيب [[1.2.0]] عادي، و [[SelectSingleNode('//version')]] بيرجّع [[$null]] بسبب الـ xmlns (ودي الحالة اللي الدرس حذّر منها)، و [[Select-Xml]] بالـ namespace بيجيب [[1.2.0]] في [[.Node.InnerText]]. اتجرب على 7.7 و 5.1.`, sol: R`~~~powershell
@'
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <artifactId>lab-api</artifactId>
  <version>1.2.0</version>
</project>
'@ | Set-Content pom.xml
[xml]$pom = Get-Content pom.xml -Raw
'dot: ' + $pom.project.version
$n = $pom.SelectSingleNode('//version'); 'SelectSingleNode: ' + $(if ($null -eq $n) { '$null' } else { $n.InnerText })
$x = Select-Xml -Path pom.xml -Namespace @{ m = 'http://maven.apache.org/POM/4.0.0' } -XPath '//m:version'
'Select-Xml: ' + $x.Node.InnerText
~~~

~~~text الناتج (7.7 و 5.1)
dot: 1.2.0
SelectSingleNode: $null
Select-Xml: 1.2.0
~~~

**ليه:** [[xmlns="..."]] بيحط كل العناصر جوه namespace. النقطة في PowerShell بتدوّر بالاسم المحلي بس فبتلاقيها. لكن XPath [[//version]] معناها «version من غير namespace»، فمبتلاقيش حاجة وبترجع [[$null]]. [[Select-Xml -Namespace]] بيدّي الـ namespace اسم قصير ([[m]])، و [[//m:version]] بيدوّر جواه.

**ولو عايز SelectSingleNode نفسه:** اتجرّب كمان:

~~~powershell
$ns = New-Object System.Xml.XmlNamespaceManager($pom.NameTable)
$ns.AddNamespace('m', 'http://maven.apache.org/POM/4.0.0')
$pom.SelectSingleNode('//m:version', $ns).InnerText     # 1.2.0
~~~

**الغلطة الشائعة:** تشوف [[$null]] وتفتكر الـ XPath غلط في الكتابة. أول حاجة تبص عليها: هل العنصر الجذر فيه [[xmlns]]؟` },
          ],
          flag: "script",
          deep: {
            why: "سكربت ديبلوي على ويندوز سيرفر غالبًا هيلمس web.config: يغيّر connection string أو يقفل Debug قبل الإنتاج. أو سكربت بيقرا نسخة مشروع .NET من الـ .csproj. التعديل بـ [[-replace]] على النص بيبوظ مع أول مسافة أو ترتيب مختلف.",
            how: R`[[[xml]]] بيحوّل النص لـ System.Xml.XmlDocument. لو النص مش XML سليم بيطلع error فيه رقم السطر، وده في حد ذاته فحص مفيد.

التنقل بالنقطة: كل عنصر بقى خاصية. لو فيه أكتر من عنصر بنفس الاسم بترجع array، فـ [[$doc.configuration.appSettings.add[0]]] أول واحد. والـ attributes والعناصر الفرعية الاتنين بيتقروا بالنقطة.

XPath أدق: [[SelectNodes("//add")]] كلهم، و [[SelectSingleNode("//add[@key='X']")]] أول واحد بيطابق. وفيه [[Select-Xml]] أمر PowerShell بيعمل نفس الحكاية على ملف مباشرة.

إضافة عنصر: [[$new = $doc.CreateElement("add")]] و [[$new.SetAttribute("key", "Mode")]] و [[$doc.configuration.appSettings.AppendChild($new)]]. والـ AppendChild بيرجع العنصر فبيتطبع، فحط [[| Out-Null]].

ملفات فيها namespace (زي .csproj القديمة فيها xmlns): XPath العادي مش هيلاقي حاجة، ومحتاج XmlNamespaceManager. التنقل بالنقطة بيشتغل عادي.

الحفظ: [[Save()]] بيكتب بالترميز اللي في أول سطر ([[encoding="utf-8"]])، وفي تجربتي حط BOM في أول الملف. أغلب الأدوات (IIS و .NET و VS) مش فارق معاها، بس خليك عارف. و [[[Environment]::CurrentDirectory]] هو الفولدر اللي .NET بيحسب منه المسارات النسبية، ومش بيتغيّر لما تعمل cd في PowerShell.`,
            when: "web.config و app.config قبل الديبلوي، قراية النسخة من .csproj أو pom.xml، أو أي أداة قديمة إعداداتها XML.",
            mistakes: R`تدّي [[Save()]] مسار نسبي فالملف يتكتب في فولدر تاني خالص (جربتها في 7.6 و 5.1: [[$doc.Save("rel.xml")]] بعد [[Set-Location sub]] كتب الملف في الفولدر اللي PowerShell اتفتح فيه مش في sub). أو تكتب [[$xml = Get-Content file.xml]] من غير [[[xml]]] فتشتغل على نص. أو تنسى إن XPath بيفرّق بين الكابيتال والسمول ([[@Key]] غير [[@key]]).`
          },
          teach: R`## الفكرة: XML يبقى شجرة تمشي فيها بالنقطة

السكربت بيقرا [[web.config]]، ويعرض الإعدادات، ويغيّر [[Debug]] من [[true]] لـ [[false]]، ويحفظ. اتشغّل كملف [[.ps1]] جنب [[web.config]] اللي في الـ solCode، في PowerShell 7.6 و 5.1، ونفس الناتج.

~~~text web.config
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <appSettings>
    <add key="ApiUrl" value="http://localhost:8000" />
    <add key="Debug" value="true" />
  </appSettings>
</configuration>
~~~

كلمتين قبل ما نبدأ: [[<configuration>]] ده **element** (عنصر)، وجواه عناصر تانية. و [[key="Debug"]] ده **attribute**: اسم وقيمة جوه العنصر نفسه.

---

## ١. المسار الكامل

~~~powershell
$path = Join-Path $PSScriptRoot "web.config"
~~~

- [[$PSScriptRoot]] فولدر السكربت اللي شغال (درس $PSScriptRoot).
- [[Join-Path]] بيلزق الفولدر والاسم بـ [[\]] صح.

الناتج مسار كامل زي [[C:\...\xml\web.config]]. ليه مش [[".\web.config"]]؟ هتعرف في خطوة الحفظ.

---

## ٢. [[[xml]]]: النص يبقى مستند

~~~powershell
[xml]$doc = Get-Content $path -Raw
~~~

- [[Get-Content -Raw]] الملف كنص واحد.
- [[[xml]]] قبل المتغير معناها «حوّل اللي هيتحط هنا لـ XML». اسمها **type accelerator**: اختصار لاسم النوع الطويل.

[[$doc.GetType().FullName]] طلع:

~~~text الناتج
System.Xml.XmlDocument
~~~

ومن غير [[[xml]]] المتغير بيفضل [[String]] (جربتها)، يعني نص مش هتعرف تمشي جواه. ولو النص مش XML سليم، السطر ده نفسه بيطلع error.

---

## ٣. المشي بالنقطة

~~~powershell
$doc.configuration.appSettings.add | Format-Table key, value
~~~

كل نقطة بتنزل عنصر: [[configuration]] ثم [[appSettings]] ثم [[add]]. وفيه عنصرين اسمهم [[add]]، فالناتج array فيها الاتنين ([[.Count]] طلعت [[2]]). والـ attributes بتتقري بالنقطة برضه، فـ [[Format-Table key, value]] بيعرضهم أعمدة:

~~~text الناتج
key    value
---    -----
ApiUrl http://localhost:8000
Debug  true
~~~

---

## ٤. عنصر واحد بعينه: XPath

~~~powershell
$debug = $doc.SelectSingleNode("//add[@key='Debug']")
~~~

[[SelectSingleNode]] method بتاخد **XPath**، وهي لغة صغيرة للبحث جوه XML. نفك الـ XPath:

| الحتة | معناها |
|---|---|
| [[//]] | في أي مكان في الملف، مهما كان عمقه |
| [[add]] | عنصر اسمه add |
| [[[ ]]] | بشرط |
| [[@key]] | الـ attribute اللي اسمه key ([[@]] يعني attribute) |
| [[='Debug']] | قيمته Debug |

وبترجّع أول عنصر بيطابق. [[$debug.OuterXml]] (العنصر كنص):

~~~text الناتج
<add key="Debug" value="true" />
~~~

> XPath بيفرّق بين الكابيتال والسمول: [[//add[@Key='Debug']]] بحرف K كابيتال رجّع [[$null]] (ولا حاجة).

---

## ٥. التعديل والحفظ

~~~powershell
$debug.value = "false"
$doc.Save($path)
~~~

- [[.value = "false"]] بيغيّر الـ attribute في الـ object اللي في الرام بس.
- [[$doc.Save($path)]] بيكتب المستند كله على الملف.

[[Save()]] دي **method من .NET** مش أمر PowerShell. و .NET بيحسب المسار النسبي من الفولدر اللي PowerShell **اتفتح** فيه، مش من الفولدر اللي انت واقف فيه دلوقتي بعد [[cd]]. عشان كده خطوة ١ عملت مسار كامل.

---

## ٦. نتأكد

~~~powershell
Select-String -Path $path -Pattern 'Debug'
~~~

[[Select-String]] بيدوّر على كلمة في ملف ويطبع السطر اللي فيه:

~~~text الناتج
web.config:5:    <add key="Debug" value="false" />
~~~

اسم الملف، ورقم السطر (5)، والسطر نفسه، وفيه [[false]]. وأول 3 بايتات في الملف بعد الحفظ طلعت [[EF BB BF]] (BOM)، لأن أول سطر بيقول [[encoding="utf-8"]]. ده عادي و IIS و .NET مش فارق معاهم.

---

## الحل (solCode): ApiUrl

نفس الحكاية بـ XPath تاني، والسطرين دول قبل [[Save]]:

~~~powershell
$api = $doc.SelectSingleNode("//add[@key='ApiUrl']")
$api.value = "https://api.example.com"
~~~

---

## ٧. دوّر جوه XML بمسار: [[Select-Xml]] و XPath

[[[xml]]] بيحمّل الملف كله وتمشي فيه بالنقط. [[Select-Xml]] بيدوّر بمسار XPath، فمش لازم تعرف الشجرة كلها:

~~~powershell
@'
<config>
  <server name="web" port="80" />
  <server name="api" port="8080" />
  <owner>lab</owner>
</config>
'@ | Set-Content cfg.xml
Select-Xml -Path cfg.xml -XPath '//server' | ForEach-Object { $_.Node.name + ':' + $_.Node.port }
(Select-Xml -Path cfg.xml -XPath "//server[@port='8080']").Node.name
(Select-Xml -Path cfg.xml -XPath '/config/owner').Node.InnerText
(Select-Xml -Path cfg.xml -XPath '//server' | Select-Object -First 1).GetType().Name
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
web:80
api:8080
api
lab
SelectXmlInfo
~~~

| XPath | معناه |
|---|---|
| [[//server]] | كل عنصر [[server]] في أي مكان |
| [[//server[@port='8080']]] | اللي الـ attribute [[port]] بتاعه [['8080']]. الـ [[@]] = attribute |
| [[/config/owner]] | مسار كامل من الأول |
| [[.Node]] | النتيجة [[SelectXmlInfo]]: فيها [[Node]] (العنصر نفسه) و [[Path]] (الملف). العنصر بتقرا منه [[.name]] و [[.InnerText]] |

[[Select-Xml]] بيقبل [[-Path]] بكذا ملف مرة واحدة ([[-Path *.csproj]] مثلًا)، و [[-Content]] لنص، و [[-Namespace]] لو الملف فيه [[xmlns]].

---

## الخلاصة

| الخطوة | الكود |
|---|---|
| مسار كامل | [[Join-Path $PSScriptRoot "web.config"]] |
| اقرا كـ XML | [[[xml]$doc = Get-Content $path -Raw]] |
| امشي في العناصر | [[$doc.configuration.appSettings.add]] |
| عنصر بشرط | [[$doc.SelectSingleNode("//add[@key='Debug']")]] |
| غيّر attribute | [[$node.value = "false"]] |
| احفظ | [[$doc.Save($path)]] بمسار كامل |`,
          lines: [
            R`بيبني المسار الكامل لـ web.config من فولدر السكربت. الـ Save تحت محتاجة مسار كامل، لأن .NET بيحسب المسار النسبي من فولدر غير اللي PowerShell واقف فيه، فممكن يحفظ في مكان تاني خالص.`,
            R`بيقرا الملف كنص واحد ([[-Raw]])، والـ cast لـ xml قبل اسم المتغير بيحوّل النص لـ XmlDocument تقدر تمشي فيه بالنقطة. لو الـ XML بايظ (tag مش مقفول) بيطلع error هنا قبل ما تعدّل حاجة.`,
            R`بيمشي في الشجرة بالنقطة: [[configuration]] ثم [[appSettings]] ثم كل عناصر [[add]] (لو أكتر من واحد بيرجعوا array). وبعدين [[Format-Table key, value]] بيعرض الـ attributes دي كعمودين.`,
            R`[[SelectSingleNode]] بتدوّر بـ XPath: [[//add]] أي عنصر add في أي مكان، و [[@key='Debug']] (بين أقواس مربعة بعدها) اللي الـ attribute key بتاعه Debug. بترجّع أول واحد بس، أو [[$null]] لو ملقتش. خلي بالك إن XPath بيفرّق كابيتال وسمول.`,
            R`بيغيّر قيمة الـ attribute value لـ false في الذاكرة. لو الـ SelectSingleNode رجّعت [[$null]] (اسم غلط)، السطر ده بيطلع «The property 'value' cannot be found»، فده أول مكان تبص فيه.`,
            R`[[Save]] method على الـ XmlDocument بتكتب الشجرة كلها في الملف، بالمسار الكامل اللي في [[$path]]. من غيرها كل التعديلات بتفضل في الذاكرة وتضيع.`,
            R`بيدوّر على كلمة Debug في الملف بعد الحفظ ويطبع السطر ورقمه، فتتأكد إن value بقت false فعلًا في الملف مش في الذاكرة بس.`
          ],
          sol: R`جربته على PowerShell 7.6 و 5.1 ونفس الناتج: الجدول طلع [[ApiUrl http://localhost:8000]] و [[Debug  true]]، وبعدين [[web.config:5:    <add key="Debug" value="false" />]] (لو انت واقف في فولدر تاني، Select-String بيكتب المسار قبل اسم الملف). والملف اتحفظ بنفس التنسيق، بس في أوله BOM (3 بايتات مخفية: [[EF BB BF]]) لأن أول سطر فيه encoding="utf-8".

لتغيير ApiUrl: نفس السطرين بـ [[//add[@key='ApiUrl']]] و [[.value = "https://api.example.com"]] قبل [[Save]]. لو SelectSingleNode رجّع فاضي ([[$null]]) يبقى الـ XPath مش لاقي حاجة: راجع الكابيتال في key، وإن الملف مفيهوش xmlns.`,
          solCode: R`@"
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <appSettings>
    <add key="ApiUrl" value="http://localhost:8000" />
    <add key="Debug" value="true" />
  </appSettings>
</configuration>
"@ | Set-Content web.config
# جوه السكربت، قبل سطر Save:
$api = $doc.SelectSingleNode("//add[@key='ApiUrl']")
$api.value = "https://api.example.com"`
        },
        {
          cmd: "Register-ScheduledTask",
          title: "شغّل سكربت لوحده كل يوم (Task Scheduler)",
          desc: R`Task Scheduler هو [[cron]] بتاع ويندوز: بيشغّل برنامج في معاد ثابت أو عند حدث (فتح الجهاز، تسجيل الدخول). من PowerShell بتعمل المهمة من ٣ أجزاء: [[New-ScheduledTaskAction]] «هيشغّل إيه»، و [[New-ScheduledTaskTrigger]] «إمتى»، و [[New-ScheduledTaskSettingsSet]] إعدادات إضافية، وبعدين [[Register-ScheduledTask]] بيسجّلها باسم.

الـ action: [[-Execute]] البرنامج، وهنا pwsh بمساره الكامل من [[(Get-Command pwsh).Source]]، و [[-Argument]] اللي بيتبعتله: [[-NoProfile]] و [[-ExecutionPolicy Bypass]] (للمهمة دي بس) و [[-File]] ومسار السكربت بين علامات تنصيص (اتبنى بالـ [[-f]] من درس النصوص عشان لو المسار فيه مسافات). و [[-WorkingDirectory]] الفولدر اللي هيشتغل منه. والـ trigger: [[-Daily -At 9am]] كل يوم الساعة ٩ الصبح (وفيه [[-Weekly -DaysOfWeek Friday]] و [[-AtLogOn]] و [[-AtStartup]]). و [[-StartWhenAvailable]] يعني لو الجهاز كان مقفول وقت المعاد، شغّلها أول ما يفتح.

بعد التسجيل: [[Start-ScheduledTask]] تجرّبها دلوقتي بدل ما تستنى بكرة، و [[Get-ScheduledTaskInfo]] يوريك آخر مرة اشتغلت ونتيجتها ([[LastTaskResult]] صفر يعني نجحت، وأي رقم تاني هو الـ exit code بتاع السكربت)، و [[Unregister-ScheduledTask]] يمسحها، و [[-Confirm:$false]] من غير سؤال. والأوامر دي ويندوز بس.`,
          example: R`$script = "C:\scripts\backup.ps1"
$pwsh = (Get-Command pwsh).Source
$action = New-ScheduledTaskAction -Execute $pwsh -Argument ('-NoProfile -ExecutionPolicy Bypass -File "{0}"' -f $script) -WorkingDirectory (Split-Path $script)
$trigger = New-ScheduledTaskTrigger -Daily -At 9am
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable
Register-ScheduledTask -TaskName "DailyBackup" -Action $action -Trigger $trigger -Settings $settings -Description "Zip src every morning"
Start-ScheduledTask -TaskName "DailyBackup"
Get-ScheduledTaskInfo -TaskName "DailyBackup" | Select-Object LastRunTime, LastTaskResult, NextRunTime
Unregister-ScheduledTask -TaskName "DailyBackup" -Confirm:$false`,
          try: R`سجّل مهمة بتشغّل backup.ps1 (درس backup.ps1) كل يوم، وشغّلها بـ Start-ScheduledTask، واستنى ثواني واقرا Get-ScheduledTaskInfo، واتأكد إن الـ zip اتعمل. وافتح Task Scheduler من Start وشوفها تحت Task Scheduler Library.`,
          practice: [
            { lvl: 'سريع', t: R`[[Get-ScheduledTask -TaskPath '\' | Select-Object TaskName, State]]: المهام اللي في الجذر، وأغلبها اتعملت بإيد حد أو من برنامج اتسطّب، مش من ويندوز نفسه.`, done: R`جدول (ممكن يبقى فاضي) فيه اسم كل مهمة وحالتها زي [[Ready]] أو [[Disabled]]، وتقدر تقول كل مهمة فيهم جت من أنهي برنامج.`, sol: R`~~~powershell
Get-ScheduledTask -TaskPath '\' | Select-Object TaskName, State
~~~

~~~text شكل الناتج (الأسامي متغيّرة، الأرقام من جهاز التجربة)
TaskName                  State
--------                  -----
NoteApp Updater           Ready
PhotoTool Daily Sync      Ready
BrowserX Update Task      Running
...
~~~

على جهاز التجربة (من غير أدمن): [[17]] مهمة في الجذر، [[13]] منهم [[Ready]] و [[4]] [[Running]]، ومن [[209]] مهمة ظاهرة في كل الفولدرات. عدّيت بـ:

~~~powershell
$root = @(Get-ScheduledTask -TaskPath '\')
$root.Count
$root | Group-Object State | ForEach-Object { $_.Name + ': ' + $_.Count }
~~~

**ليه:** [[-TaskPath '\']] بيجيب الجذر بس. مهام ويندوز نفسها تحت [[\Microsoft\Windows\...]]، أما الجذر فغالبًا برامج زي المتصفحات والـ updaters، واسم المهمة عادة فيه اسم البرنامج. عشان تعرف المهمة بتشغّل إيه: [[(Get-ScheduledTask -TaskName "<الاسم>").Actions]].

**الغلطة الشائعة:** تمسح مهمة من الجذر عشان «مش عارفها». شوف [[Actions]] الأول؛ ممكن تكون updater برنامج بتستخدمه.` },
            { lvl: 'تطبيق', t: R`اعمل triggers من غير ما تسجّل أي مهمة: [[New-ScheduledTaskTrigger -Daily -At 9am]] و [[New-ScheduledTaskTrigger -AtLogOn]] و [[New-ScheduledTaskTrigger -Weekly -DaysOfWeek Friday -At 6pm]]، واطبع [[.CimClass.CimClassName]] لكل واحد.`, done: R`[[MSFT_TaskDailyTrigger]] و [[MSFT_TaskLogonTrigger]] و [[MSFT_TaskWeeklyTrigger]]، ومفيش مهمة جديدة ظهرت في [[Get-ScheduledTask]]: الـ New- بيعمل object في الذاكرة بس، والتسجيل بيحصل في Register.`, sol: R`~~~powershell
$before = @(Get-ScheduledTask).Count
$t1 = New-ScheduledTaskTrigger -Daily -At 9am
$t2 = New-ScheduledTaskTrigger -AtLogOn
$t3 = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Friday -At 6pm
$t1, $t2, $t3 | ForEach-Object { $_.CimClass.CimClassName }
'weekly DaysOfWeek: ' + $t3.DaysOfWeek
'tasks before/after: ' + $before + '/' + @(Get-ScheduledTask).Count
~~~

~~~text الناتج (7.7 و 5.1)
MSFT_TaskDailyTrigger
MSFT_TaskLogonTrigger
MSFT_TaskWeeklyTrigger
weekly DaysOfWeek: 32
tasks before/after: 209/209
~~~

**ليه:** كل [[New-ScheduledTask*]] بيعمل CIM object في الذاكرة بس، ونوعه بيبان في [[CimClassName]]. العدد قبل وبعد واحد (209/209)، يعني مفيش حاجة اتسجّلت. [[DaysOfWeek]] = [[32]] لأن الأيام bits: الأحد 1، الاتنين 2، ... الجمعة 32.

**الغلطة الشائعة:** تفتكر إن [[New-ScheduledTaskTrigger]] لوحده جدول حاجة. التسجيل بيحصل في [[Register-ScheduledTask]] بس.` },
            { lvl: 'تحدي', t: R`[[register-backup.ps1]] بيشيك الأول بـ [[Get-ScheduledTask -TaskName DailyBackup -ErrorAction SilentlyContinue]]: لو موجودة يطبع «already registered» ويخرج بـ ٠، ولو لأ يسجّلها. وقبلها اعرف [[(Get-Command Register-ScheduledTask).Parameters.ContainsKey('WhatIf')]]، ولو [[False]] اعمل انت [[-DryRun]] بيطبع الأمر والمعاد بس.`, done: R`[[ContainsKey('WhatIf')]] بيرجّع [[False]] لـ Register و [[True]] لـ [[Unregister-ScheduledTask]] (في 7.7 و 5.1)، فالـ [[-DryRun]] بتاعك هو الطريقة الوحيدة تجرّب. وبعد التسجيل الحقيقي، التشغيل التاني بيطبع already من غير error، و [[@(Get-ScheduledTask -TaskName DailyBackup).Count]] بيفضل [[1]] (التسجيل نفسه من التوثيق؛ فرع already يتجرّب باسم مهمة موجودة زي [[ScheduledDefrag]]).`, sol: R`~~~powershell register-backup.ps1
param([string]$TaskName = 'DailyBackup', [string]$Script = (Join-Path $PSScriptRoot 'backup.ps1'), [switch]$DryRun)
if (Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue) {
    "'$TaskName' already registered"
    exit 0
}
$action = New-ScheduledTaskAction -Execute 'pwsh.exe' -Argument "-NoProfile -WindowStyle Hidden -File $__bt"$Script$__bt""
$trigger = New-ScheduledTaskTrigger -Daily -At 9pm
if ($DryRun) {
    "DRY RUN: would register '$TaskName'"
    "  run:  $($action.Execute) $($action.Arguments)"
    "  when: daily at $(([datetime]$trigger.StartBoundary).ToString('HH:mm'))"
    exit 0
}
Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Description 'Daily backup' | Out-Null
"registered '$TaskName'"
~~~

~~~text الناتج (7.7 و 5.1)
> (Get-Command Register-ScheduledTask).Parameters.ContainsKey('WhatIf')
False
> (Get-Command Unregister-ScheduledTask).Parameters.ContainsKey('WhatIf')
True
> .\register-backup.ps1 -DryRun; "exit $LASTEXITCODE"
DRY RUN: would register 'DailyBackup'
  run:  pwsh.exe -NoProfile -WindowStyle Hidden -File "C:\Users\student\lab\backup.ps1"
  when: daily at 21:00
exit 0
> .\register-backup.ps1 -TaskName ScheduledDefrag; "exit $LASTEXITCODE"
'ScheduledDefrag' already registered
exit 0
~~~

**إزاي اتجرّب من غير ما نسجّل حاجة:** فرع «already» اتجرّب باسم مهمة موجودة أصلًا في ويندوز ([[ScheduledDefrag]] تحت [[\Microsoft\Windows\Defrag\]]) عشان الشرط يتحقق من غير ما نسجّل. والتسجيل الحقيقي ([[Register-ScheduledTask]] من غير [[-DryRun]]، والتشغيل التاني اللي بيطبع already، و [[@(Get-ScheduledTask -TaskName DailyBackup).Count]] = [[1]]) من توثيق Microsoft، لأنه بيغيّر جدولة الجهاز. وبعد التجربة [[Get-ScheduledTask -TaskName DailyBackup]] لسه مش موجودة.

**ليه:** [[Register-ScheduledTask]] ملوش [[-WhatIf]] (الـ [[False]] بيأكد)، فالـ [[-DryRun]] بتاعك هو اللي بيوريك الأمر والمعاد قبل التسجيل. والشيك بـ [[Get-ScheduledTask ... -ErrorAction SilentlyContinue]] بيخلّي السكربت آمن يتشغّل كذا مرة (idempotent). [[StartBoundary]] محفوظ كنص وقت، و [[[datetime]]] بيحوّله للساعة المحلية.

**الغلطة الشائعة:** [[Register-ScheduledTask ... -WhatIf]] وانت فاكر إنه تجربة: الـ parameter مش موجود فالأمر بيرفض، وفي سكربتات تانية ممكن الـ WhatIf ميوصلش وتتسجّل فعلًا. اعرف الأول بـ [[ContainsKey('WhatIf')]].` },
          ],
          deep: {
            why: "الباك أب اللي بيعتمد إنك «تفتكر تشغّله» مش هيتعمل. نفس الحكاية تنضيف الـ Downloads، وتقرير مساحة الديسك، ورفع الشغل على GitHub. سكربت مكتوب كويس + مهمة مجدولة = حاجة بتحصل لوحدها كل يوم من غير ما تفكر فيها.",
            how: R`المهمة بتشتغل بيئة مختلفة عن الترمنال بتاعك، وده سبب أغلب المشاكل:
الفولدر الحالي مش فولدر السكربت (غالبًا System32)، فالسكربت لازم يعتمد على [[$PSScriptRoot]] أو [[-WorkingDirectory]]، ومفيش مسارات نسبية.
مفيش حد قدام الشاشة، فأي [[Read-Host]] أو parameter إجباري ناقص أو سؤال تأكيد هيعلّق المهمة.
الـ output مش ظاهر لحد، فسجّل بـ Start-Transcript (درس Start-Transcript) واخرج بـ [[exit 1]] لو فشل، فيظهر في [[LastTaskResult]].

[[(Get-Command pwsh).Source]] بيجيب المسار الكامل زي [[C:\Program Files\PowerShell\7\pwsh.exe]]، وده أضمن من الاسم لوحده. لو PowerShell 7 مش متسطب استخدم [[powershell.exe]] (5.1) في [[-Execute]]. ولو متسطب من Microsoft Store المسار هيبقى جوه WindowsApps وفيه رقم النسخة (زي [[Microsoft.PowerShell_7.6.6.0_x64...]])، فاشتغل في تجربتي بس هيتغيّر مع أول تحديث والمهمة تبوظ. ساعتها حط في [[-Execute]] الاختصار الثابت [[$env:LOCALAPPDATA\Microsoft\WindowsApps\pwsh.exe]] (جربته واشتغل)، أو سطّبه بـ winget (أول درس في التاب).

الصلاحيات: من غير [[-User]] المهمة بتتسجّل باسمك وبتشتغل وانت داخل على الجهاز بس، وده غالبًا مش محتاج PowerShell أدمن. لو طلعلك Access is denied، افتح PowerShell كأدمن. ولو عايزها تشتغل حتى وانت مش داخل، أو بصلاحيات أعلى ([[-RunLevel Highest]])، محتاج أدمن ومعلومات اليوزر، وده أسهل من واجهة Task Scheduler نفسها (Run whether user is logged on or not).

أرقام LastTaskResult المشهورة: [[0]] نجح، و [[267011]] لسه ماشتغلتش ولا مرة، و [[267009]] شغالة دلوقتي، وأي رقم صغير زي [[1]] هو exit code السكربت.

تعديل مهمة موجودة: [[Set-ScheduledTask]]، أو امسحها وسجّلها تاني. والبديل من CMD: [[schtasks /create]] (بيتشرح في تاب CMD).`,
            when: "باك أب يومي، تنضيف فولدرات، تقارير، مزامنة، أي سكربت المفروض يشتغل بانتظام من غير ما تفتكره.",
            mistakes: R`سكربت بيشتغل تمام من الترمنال ويفشل من المهمة لأنه بيستخدم مسار نسبي أو متغير من الـ profile بتاعك (والمهمة شغالة [[-NoProfile]]). أو تحط في [[-Argument]] مسار فيه مسافات من غير علامات تنصيص. أو سكربت بيسأل سؤال فالمهمة تفضل Running للأبد. أو تختبر بإنك تستنى لبكرة بدل [[Start-ScheduledTask]]. أو تنسى إن الجهاز بيدخل sleep، فالمعاد يعدّي ([[-StartWhenAvailable]] بيحل جزء من ده).`
          },
          teach: R`## الفكرة: مهمة = إيه + إمتى + إعدادات

Task Scheduler في ويندوز بيشغّل برنامج لوحده في معاد. والمهمة بتتبني من ٣ حتت، كل حتة بأمر، وبعدين أمر رابع بيسجّلها. أول 5 سطور بيعملوا objects في الرام بس (جربتهم في PowerShell 7.6 وطبعتهم)، و [[Register-ScheduledTask]] هو اللي بيكتب المهمة في ويندوز. ونتايج التسجيل والتشغيل تحت من التجربة اللي في الحل (مهمة تجربة اتسجلت واتمسحت).

---

## ١. السكربت والبرنامج اللي هيشغّله

~~~powershell
$script = "C:\scripts\backup.ps1"
$pwsh = (Get-Command pwsh).Source
~~~

- [[Get-Command pwsh]] بيدوّر على [[pwsh]] في الأماكن اللي في الـ PATH، و [[.Source]] المسار الكامل للملف.

~~~text الناتج على جهاز PowerShell 7 فيه من Microsoft Store
C:\Program Files\WindowsApps\Microsoft.PowerShell_7.6.6.0_x64__8wekyb3d8bbwe\pwsh.exe
~~~

لاحظ رقم النسخة جوه المسار: ده هيتغير مع أول تحديث (الـ deep بيشرح الحل). لو متسطب بـ winget أو MSI هيبقى [[C:\Program Files\PowerShell\7\pwsh.exe]] وده ثابت.

---

## ٢. «هيشغّل إيه»: [[New-ScheduledTaskAction]]

~~~powershell
$action = New-ScheduledTaskAction -Execute $pwsh -Argument ('-NoProfile -ExecutionPolicy Bypass -File "{0}"' -f $script) -WorkingDirectory (Split-Path $script)
~~~

سطر طويل، نفكّه حتة حتة:

### [[('...' -f $script)]]

[[-f]] بيحط [[$script]] مكان [[{0}]] في النص (درس النصوص). النص بين [[' ']] فالـ [[" "]] اللي جواه بتفضل زي ما هي:

~~~text الناتج
-NoProfile -ExecutionPolicy Bypass -File "C:\scripts\backup.ps1"
~~~

ودي الـ arguments اللي pwsh هياخدها:

| الـ argument | معناه |
|---|---|
| [[-NoProfile]] | متحمّلش الـ profile بتاعك (أسرع، وميعتمدش على إعداداتك) |
| [[-ExecutionPolicy Bypass]] | اسمح بتشغيل السكربت ده للمرة دي بس |
| [[-File "..."]] | شغّل الملف ده، والمسار بين علامات تنصيص عشان لو فيه مسافة |

### [[(Split-Path $script)]]

[[Split-Path]] بيشيل اسم الملف ويسيب الفولدر: [[C:\scripts]]. والأقواس بتنفّذه الأول وتحط ناتجه في [[-WorkingDirectory]]، يعني المهمة هتشتغل من فولدر السكربت (من غيره بتبدأ غالبًا في System32).

### الـ object اللي اتعمل

~~~text الناتج من $action | Format-List Execute, Arguments, WorkingDirectory
Execute          : C:\Program Files\WindowsApps\...\pwsh.exe
Arguments        : -NoProfile -ExecutionPolicy Bypass -File "C:\scripts\backup.ps1"
WorkingDirectory : C:\scripts
~~~

---

## ٣. «إمتى»: [[New-ScheduledTaskTrigger]]

~~~powershell
$trigger = New-ScheduledTaskTrigger -Daily -At 9am
~~~

[[-Daily]] كل يوم، و [[-At 9am]] الساعة 9 الصبح (PowerShell فاهم [[9am]] كوقت النهارده). وطبعت الـ trigger:

~~~text الناتج
StartBoundary : 2026-10-06T06:00:00Z
DaysInterval  : 1
Enabled       : True
~~~

[[06:00:00Z]] مش غلط: [[Z]] يعني بتوقيت UTC، والجهاز ده توقيته UTC+3، فـ 9 الصبح عندك = 6 UTC. و [[DaysInterval : 1]] كل يوم واحد.

---

## ٤. إعدادات إضافية

~~~powershell
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable
~~~

[[-StartWhenAvailable]]: لو الجهاز كان مقفول أو نايم الساعة 9، شغّل المهمة أول ما يصحى بدل ما تعدّي اليوم.

---

## ٥. التسجيل

~~~powershell
Register-ScheduledTask -TaskName "DailyBackup" -Action $action -Trigger $trigger -Settings $settings -Description "Zip src every morning"
~~~

بيجمع الـ ٣ حتت باسم ([[-TaskName]]) ووصف، ويحفظهم في Task Scheduler. في التجربة طبع سطر فيه [[TaskPath]] بـ [[\]] (المهمة في الفولدر الرئيسي للمكتبة) و [[State]] بـ [[Ready]] (جاهزة ومستنية معادها). من غير [[-User]] بتتسجّل باسمك ومش محتاجة أدمن.

---

## ٦. جرّبها دلوقتي واقرا النتيجة

~~~powershell
Start-ScheduledTask -TaskName "DailyBackup"
Get-ScheduledTaskInfo -TaskName "DailyBackup" | Select-Object LastRunTime, LastTaskResult, NextRunTime
~~~

[[Start-ScheduledTask]] بيشغّلها حالًا بدل ما تستنى بكرة. و [[Get-ScheduledTaskInfo]] بيرجع تاريخ آخر تشغيل ونتيجته والمعاد الجاي. اللي ظهر في التجربة:

| الوقت | [[LastTaskResult]] | معناه |
|---|---|---|
| قبل أي تشغيل | [[267011]] | لسه ماشتغلتش ولا مرة (و LastRunTime بـ 11/30/1999) |
| وهي شغالة | [[267009]] | شغالة دلوقتي |
| بعد ما خلصت | [[0]] | نجحت |

وأي رقم صغير زي [[1]] هو الـ exit code بتاع السكربت نفسه، يعني السكربت فشل. و [[NextRunTime]] طلع بكرة الساعة 9:00 AM.

---

## ٧. المسح

~~~powershell
Unregister-ScheduledTask -TaskName "DailyBackup" -Confirm:$false
~~~

[[-Confirm:$false]] امسح من غير ما تسألني «Are you sure?»، وده لازم في سكربت مفيش حد يرد عليه.

---

## ٨. مسار فيه مسافة: ليه [[-Execute]] أحسن من [[schtasks /TR]]

[[New-ScheduledTaskAction]] بياخد البرنامج في [[-Execute]] والـ arguments في [[-Argument]]: خانتين، فمسار زي [[C:\Program Files\Lab\app.exe]] مش محتاج تنصيص منك خالص. أما [[schtasks /Create /TR "..."]] فبياخد الاتنين في نص واحد ويقسمه هو، والتنصيص الصح للنص ده بيختلف بين CMD و PowerShell 7 و 5.1. اتجرّب ببرنامج بيطبع الـ arguments اللي وصلته:

| الـ shell | قيمة [[/TR]] الصح |
|---|---|
| CMD | [["\"C:\Program Files\Lab\app.exe\" --autostart"]] |
| PowerShell 7.3+ | [['"C:\Program Files\Lab\app.exe" --autostart']] |
| Windows PowerShell 5.1 | [['\"C:\Program Files\Lab\app.exe\" --autostart']] |

وبعد أي مهمة، اتأكد من اللي اتخزّن فعلًا: [[(Get-ScheduledTask -TaskName DailyBackup).Actions | Select-Object Execute, Arguments]]. التفاصيل (وإزاي تختبر التنصيص من غير ما تعمل مهمة) في درس «schtasks و المسافات» في وحدة «قضايا ويندوز من الشغل الحقيقي».

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[New-ScheduledTaskAction]] | هيشغّل إيه، بأنهي arguments، ومن أنهي فولدر |
| [[New-ScheduledTaskTrigger]] | إمتى: [[-Daily -At 9am]] أو [[-AtLogOn]] أو [[-AtStartup]] |
| [[New-ScheduledTaskSettingsSet]] | إعدادات إضافية لطريقة التشغيل، زي [[-StartWhenAvailable]]: لو المعاد فات والجهاز مقفول، تشتغل أول ما يفتح |
| [[Register-ScheduledTask]] | يجمع الأجزاء التلاتة ويسجّل المهمة في Task Scheduler باسم ثابت تناديها بيه بعد كده |
| [[Start-ScheduledTask]] | شغّلها دلوقتي للتجربة |
| [[Get-ScheduledTaskInfo]] | آخر نتيجة: [[0]] نجاح |
| [[Unregister-ScheduledTask]] | يمسح المهمة خالص من Task Scheduler، ومن غير [[-Confirm:$false]] بيسألك الأول |

وأهم حاجة: المهمة شغالة من غير شاشة ومن غير الـ profile، فالسكربت لازم مسارات كاملة ومفيهوش أي سؤال.`,
          lines: [
            R`المسار الكامل للسكربت اللي هيتشغّل. لازم كامل لأن المهمة بتشتغل من غير ما تعرف انت كنت واقف فين، والفولدر الافتراضي بتاعها System32.`,
            R`[[Get-Command pwsh]] بيدوّر على pwsh في الـ PATH، و [[.Source]] بيرجّع مساره الكامل (زي [[C:\Program Files\PowerShell\7\pwsh.exe]]). أضمن من كتابة المسار بإيدك لأنه بيختلف من جهاز لجهاز. لو PowerShell 7 مش متسطب، استخدم [[powershell.exe]].`,
            R`الأكشن: «هيشغّل إيه». [[-Execute]] البرنامج (pwsh)، و [[-Argument]] الـ arguments: [[-NoProfile]] من غير بروفايلك، و [[-ExecutionPolicy Bypass]] للتشغيلة دي بس، و [[-File]] والمسار بين علامات تنصيص (اتحطت بـ [[-f]]) عشان لو فيه مسافة. و [[-WorkingDirectory]] فولدر السكربت، عشان المسارات النسبية جواه تشتغل.`,
            R`الـ trigger: «إمتى». [[-Daily -At 9am]] كل يوم الساعة 9 الصبح بتوقيت الجهاز. وفيه [[-AtLogOn]] عند تسجيل الدخول و [[-AtStartup]] عند فتح الجهاز.`,
            R`إعدادات إضافية: [[-StartWhenAvailable]] يعني لو الساعة 9 جت والجهاز مقفول، المهمة تشتغل أول ما يفتح بدل ما تتلغي لحد بكرة.`,
            R`بيجمع الأكشن والـ trigger والإعدادات ويسجّل المهمة في Task Scheduler باسم [[DailyBackup]] ووصف يظهر في الواجهة. من غير [[-User]] بتتسجّل ليوزرك وبتشتغل وانت مسجّل دخول. ولو فيه مهمة بنفس الاسم بيطلع error، فامسحها الأول أو استخدم [[-Force]].`,
            R`بيشغّل المهمة دلوقتي بدل ما تستنى 9 الصبح، عشان تتأكد إنها شغالة صح. مبيستناش السكربت يخلص، بيرجع على طول.`,
            R`بيعرض حالة المهمة: [[LastRunTime]] آخر مرة اشتغلت، و [[LastTaskResult]] نتيجتها (0 نجاح، و 267011 لسه مااشتغلتش، وأي رقم تاني غالبًا exit code السكربت)، و [[NextRunTime]] المعاد الجاي.`,
            R`بيمسح المهمة خالص. [[-Confirm:$false]] بيلغي سؤال التأكيد اللي بيطلع افتراضيًا، وده مناسب جوه سكربت؛ في الترمنال سيبه يسألك.`
          ],
          sol: R`جربتها على ويندوز 11 من PowerShell عادي (مش أدمن)، بمهمة تجربة سكربتها في فولدر اسمه فيه مسافة ([[sched dir]])، ومسحتها في الآخر. [[Register-ScheduledTask]] طبع جدول فيه [[TaskPath]] بـ [[\]] و [[TaskName]] باسمها و [[State]] بـ Ready. وقبل التشغيل [[Get-ScheduledTaskInfo]] طلّع [[LastRunTime]] بـ [[11/30/1999]] و [[LastTaskResult]] بـ [[267011]] (لسه ماشتغلتش). وبعد [[Start-ScheduledTask]]: وهي شغالة [[267009]]، ولما خلصت (ثانية أو اتنين) [[0]]، و [[NextRunTime]] بكرة الساعة 9:00 AM، والـ zip اتعمل في backups جنب السكربت، والفولدر الحالي جوه السكربت كان فولدر السكربت (بفضل [[-WorkingDirectory]]). نفس النتيجة لما [[-Execute]] كان pwsh من Microsoft Store أو [[powershell.exe]].

خلي بالك: أول مرة المهمة فضلت [[Queued]] حوالي 10 ثواني قبل ما تبدأ، و [[LastTaskResult]] كان بيقول [[0]] وهي لسه مبدأتش. فبص على [[(Get-ScheduledTask -TaskName "DailyBackup").State]] كمان، واستنى لما تبقى Ready. ولو [[1]] أو أي رقم صغير، السكربت نفسه فشل، فشغّله بنفس السطر من الترمنال ([[pwsh -NoProfile -File "C:\scripts\backup.ps1"]]) عشان تشوف الـ error، أو اقرا اللوج لو عامل transcript. ولو الـ zip اتعمل في System32 بدل backups، يبقى السكربت بيستخدم مسار نسبي من غير [[$PSScriptRoot]] ولا [[-WorkingDirectory]].`
        }
      ]
    }
]);
