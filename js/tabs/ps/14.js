// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "سكربتات زي المحترفين",
      l: 3,
      n: R`parameters وأخطاء ولوج وموديولات: الفرق بين سكربت شغال عندك وسكربت حد تاني يقدر يعتمد عليه`,
      projects: [
        { lvl: 'صغير', t: R`ملاحظة جديدة بأمر واحد`, what: R`[[new-note.ps1]] بـ [[param()]]: [[-Title]] إجباري، و [[-Tag]] عليه [[ValidateSet("work", "home", "study")]]، ويعمل ملف [[.md]] اسمه التاريخ والعنوان جوه فولدر [[notes]] جنب السكربت ([[Join-Path $PSScriptRoot]]). من درسين param() و $PSScriptRoot.`, done: R`[[.\new-note.ps1 -Title "call bank" -Tag home]] من أي فولدر بيعمل الملف جوه notes جنب السكربت مش في المكان اللي انت واقف فيه، و [[-Tag party]] بيرفض قبل ما يعمل أي ملف، ونفس العنوان مرتين في نفس اليوم مبيكتبش فوق الأولى (بيزوّد رقم أو بيرفض برسالة).`, sol: R`**هتشوف إيه:** ملف ملاحظة جوه [[tools\notes]] جنب السكربت مهما كنت واقف فين، ونسخة [[-2]] لو نفس العنوان اتكرر في نفس اليوم، ورفض [[-Tag party]] قبل ما يتعمل أي ملف.

~~~powershell tools\new-note.ps1
<#
.SYNOPSIS
ملاحظة جديدة في فولدر notes جنب السكربت.
#>
param(
    [Parameter(Mandatory)][string]$Title,
    [ValidateSet('work', 'home', 'study')][string]$Tag = 'work'
)
$dir = Join-Path $PSScriptRoot 'notes'
New-Item -ItemType Directory $dir -Force | Out-Null
$slug = ($Title.ToLower() -replace '[^a-z0-9]+', '-').Trim('-')
$base = '{0}_{1}' -f (Get-Date -Format 'yyyy-MM-dd'), $slug
$file = Join-Path $dir "$base.md"
$n = 2
while (Test-Path $file) { $file = Join-Path $dir "$base-$n.md"; $n++ }
"# $Title$__btn$__btntag: $Tag$__btn" | Set-Content $file -Encoding utf8
"اتعملت: $(Split-Path -Leaf $file)"
~~~

~~~text الناتج (واقف في فولدر تاني اسمه elsewhere؛ 7.7 و 5.1)
> & C:\Users\student\lab\tools\new-note.ps1 -Title 'call bank' -Tag home
اتعملت: 2026-12-23_call-bank.md
> & C:\Users\student\lab\tools\new-note.ps1 -Title 'call bank' -Tag home
اتعملت: 2026-12-23_call-bank-2.md
> & C:\Users\student\lab\tools\new-note.ps1 -Title 'party time' -Tag party
Cannot validate argument on parameter 'Tag'. The argument "party" does not belong to the set "work,home,study" specified by the ValidateSet attribute. Supply an argument that is in the set and then try the command again.
> Get-ChildItem C:\Users\student\lab\tools\notes -Name
2026-12-23_call-bank-2.md
2026-12-23_call-bank.md
> @(Get-ChildItem . -Recurse).Count
0
~~~

**كل حتة بتعمل إيه:**
- **[[[Parameter(Mandatory)]]]:** لو نسيت [[-Title]] PowerShell بيسألك عليه بدل ما يعمل ملف من غير اسم.
- **[[ValidateSet]]:** بيرفض أي قيمة برّه اللستة قبل أي سطر، وكمان بيدّيك Tab completion للقيم التلاتة.
- **[[Join-Path $PSScriptRoot 'notes']]:** الفولدر جنب السكربت، فالعدّ في [[elsewhere]] طلع [[0]].
- **الـ slug:** [[-replace '[^a-z0-9]+', '-']] بيحوّل المسافات وأي رموز لشرطة، و [[.Trim('-')]] بيشيل الشرط من الأطراف.
- **[[while (Test-Path $file)]]:** طول ما الاسم موجود جرّب [[-2]] و [[-3]]... فمفيش ملاحظة بتتكتب فوق التانية.

**الغلطة الشائعة:** [[Set-Content "$base.md"]] من غير مسار: الملاحظة هتتعمل في المكان اللي انت واقف فيه. واحفظ السكربت UTF-8 with BOM عشان العربي يطلع صح في 5.1.` },
        { lvl: 'صغير', t: R`موديول أدواتك`, what: R`[[MyTools.psm1]] فيه [[Write-Log]] (بيكتب سطر بالوقت في ملف) و [[Get-Stamp]] وفانكشن داخلية بيستخدموها، و [[Export-ModuleMember]] بيطلّع الاتنين بس. وسكربتين في فولدرين مختلفين بيحمّلوه بمسار مبني على [[$PSScriptRoot]]. من درس «Import-Module و dot-sourcing».`, done: R`[[Get-Command -Module MyTools]] بيطلّع اتنين بالظبط، والداخلية بتطلع [[is not recognized]] من بره، والسكربتين بيكتبوا في نفس اللوج، و [[Import-Module -Force]] بعد أي تعديل بيجيب التعديل.`, sol: R`**هتشوف إيه:** الموديول بيطلّع أمرين بس، والفانكشن الداخلية مش موجودة من برّه، وسكربتين في فولدرين بيكتبوا في نفس اللوج، و [[-Force]] بيجيب التعديل.

~~~powershell tools\MyTools.psm1
# MyTools.psm1
function Format-Line([string]$Level, [string]$Message) {   # داخلية
    '{0} [{1}] {2}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Level.ToUpper(), $Message
}
function Get-Stamp { Get-Date -Format 'yyyyMMdd-HHmmss' }
function Write-Log {
    param(
        [Parameter(Mandatory)][string]$Path,
        [Parameter(Mandatory)][string]$Message,
        [ValidateSet('info', 'warn', 'error')][string]$Level = 'info'
    )
    Add-Content -Path $Path -Value (Format-Line $Level $Message) -Encoding utf8
}
Export-ModuleMember -Function Write-Log, Get-Stamp
~~~

~~~powershell jobs\a\job.ps1
Import-Module (Join-Path $PSScriptRoot '..\..\tools\MyTools.psm1') -Force
Write-Log -Path (Join-Path $PSScriptRoot '..\..\shared.log') -Message 'job a ran'
~~~

([[jobs\b\job.ps1]] نفسه بـ [['job b ran']].)

~~~text الناتج (7.7 و 5.1)
> Import-Module .\tools\MyTools.psm1
> (Get-Command -Module MyTools).Name -join ', '
Get-Stamp, Write-Log
> try { Format-Line info x } catch { ($_.Exception.Message -split "$__btn")[0] }
The term 'Format-Line' is not recognized as a name of a cmdlet, function, script file, or executable program.
> Set-Location C:\; & C:\Users\student\lab\jobs\a\job.ps1; & C:\Users\student\lab\jobs\b\job.ps1
> Get-Content C:\Users\student\lab\shared.log
2026-12-23 12:17:03 [INFO] job a ran
2026-12-23 12:17:03 [INFO] job b ran
~~~

وبعدين غيّرت صيغة [[Get-Stamp]] في الملف لـ [['yyyy.MM.dd']]:

~~~text الناتج (7.7 و 5.1)
> Import-Module .\tools\MyTools.psm1; (Get-Stamp) -match '^\d{8}-'
True
> Import-Module .\tools\MyTools.psm1 -Force; (Get-Stamp) -match '^\d{4}\.\d\d\.\d\d$'
True
~~~

يعني من غير [[-Force]] الصيغة القديمة ([[20261223-...]]) لسه شغالة، ومع [[-Force]] الجديدة.

(رسالة 5.1: [[The term 'Format-Line' is not recognized as the name of a cmdlet, function, script file, or operable program.]])

**كل حتة بتعمل إيه:**
- **[[Export-ModuleMember -Function Write-Log, Get-Stamp]]:** اللستة دي بس اللي بتطلع للي بيعمل Import. [[Format-Line]] بيستخدمها الموديول من جوه بس.
- **المسار في الـ jobs:** [[Join-Path $PSScriptRoot '..\..\tools\MyTools.psm1']] بيطلع فولدرين لفوق من مكان السكربت، فبيشتغل من [[C:\]] أو أي مكان.
- **[[-Force]]:** [[Import-Module]] من غيرها بيلاقي الموديول محمّل فمبيعملش حاجة، فالصيغة القديمة فضلت. [[-Force]] بيعيد التحميل من الملف.

**الغلطة الشائعة:** [[Import-Module .\tools\MyTools.psm1]] جوه السكربت: [[.\]] هو مكانك انت، فالسكربت هيقع لو اتشغّل من فولدر تاني. (في المشروع الرابع الموديول ده اتزوّد عليه help وسطر لـ PSScriptAnalyzer.)` },
        { lvl: 'متوسط', t: R`منضّف لوجات تعتمد عليه`, what: R`[[clear-logs.ps1]] بـ [[[CmdletBinding(SupportsShouldProcess)]]] و [[-Path]] (عليه [[ValidateScript]]) و [[-Days]] (عليه [[ValidateRange]])، بيمسح ملفات [[.log]] الأقدم من عدد الأيام، و [[Write-Verbose]] لكل ملف، و [[try / catch]] حوالين كل مسح عشان ملف واحد بايظ ميوقّفش الباقي، و [[Start-Transcript]] لكل تشغيلة. من دروس param() و CmdletBinding و try / catch و Start-Transcript.`, done: R`[[-WhatIf]] بيطبع سطر لكل ملف قديم ومبيمسحش حاجة. التشغيل الحقيقي بيسيب الجديد بس. ملف read-only ([[(Get-Item f.log).IsReadOnly = $true]]) بيفشل مسحه فبيتكتب في اللوج والباقي بيتمسح عادي، والكود في الآخر ١ لو فيه ملف فشل و ٠ لو كله تمام.`, sol: R`**هتشوف إيه:** [[-WhatIf]] بيطبع ٣ سطور ومبيمسحش، والتشغيل الحقيقي بيمسح القديم وبيكمّل بعد ما الملف الـ read-only يفشل وبيخرج بـ ١، والتشغيلة اللي كلها تمام بتخرج بـ ٠، وكل تشغيلة ليها transcript.

~~~powershell tools\clear-logs.ps1
<#
.SYNOPSIS
يمسح ملفات .log الأقدم من -Days. بيدعم -WhatIf و -Verbose.
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)][ValidateScript({ Test-Path $_ -PathType Container })][string]$Path,
    [ValidateRange(1, 3650)][int]$Days = 30
)
$tlog = Join-Path $PSScriptRoot ('clear-logs_{0}.txt' -f (Get-Date -Format 'yyyyMMdd-HHmmss-fff'))
Start-Transcript -Path $tlog -WhatIf:$false | Out-Null
$failed = 0
try {
    $limit = (Get-Date).AddDays(-$Days)
    foreach ($f in Get-ChildItem $Path -Filter *.log -File | Where-Object LastWriteTime -lt $limit) {
        Write-Verbose "قديم: $($f.Name) ($($f.LastWriteTime.ToString('yyyy-MM-dd')))"
        if ($PSCmdlet.ShouldProcess($f.FullName, 'Delete old log')) {
            try { Remove-Item -LiteralPath $f.FullName -ErrorAction Stop; Write-Output "اتمسح: $($f.Name)" }
            catch { $failed++; Write-Warning "فشل مسح $($f.Name): $($_.Exception.Message)" }
        }
    }
} finally {
    $WhatIfPreference = $false   # Stop-Transcript في 7 بيحترم -WhatIf، وفي 5.1 مالوش -WhatIf أصلًا
    Stop-Transcript | Out-Null
}
if ($failed) { exit 1 }
exit 0
~~~

فولدر التجربة [[applogs]]: [[old1.log]] و [[old2.log]] و [[locked.log]] و [[old.txt]] عمرهم ٦٠ يوم (بـ [[(Get-Item f).LastWriteTime = (Get-Date).AddDays(-60)]])، و [[new.log]] جديد.

~~~text الناتج (7.7)
> .\tools\clear-logs.ps1 -Path .\applogs -WhatIf; "exit $LASTEXITCODE"
What if: Performing the operation "Delete old log" on target "C:\Users\student\lab\applogs\locked.log".
What if: Performing the operation "Delete old log" on target "C:\Users\student\lab\applogs\old1.log".
What if: Performing the operation "Delete old log" on target "C:\Users\student\lab\applogs\old2.log".
exit 0
> (Get-ChildItem applogs).Count
5
> (Get-Item applogs\locked.log).IsReadOnly = $true
> .\tools\clear-logs.ps1 -Path .\applogs -Verbose; "exit $LASTEXITCODE"
VERBOSE: قديم: locked.log (2026-10-24)
VERBOSE: Performing the operation "Delete old log" on target "C:\Users\student\lab\applogs\locked.log".
WARNING: فشل مسح locked.log: You do not have sufficient access rights to perform this operation or the item is hidden, system, or read only.
VERBOSE: قديم: old1.log (2026-10-24)
VERBOSE: Performing the operation "Delete old log" on target "C:\Users\student\lab\applogs\old1.log".
اتمسح: old1.log
VERBOSE: قديم: old2.log (2026-10-24)
VERBOSE: Performing the operation "Delete old log" on target "C:\Users\student\lab\applogs\old2.log".
اتمسح: old2.log
exit 1
> Get-ChildItem applogs -Name
locked.log
new.log
old.txt
> (Get-ChildItem tools -Filter 'clear-logs_*.txt').Count
2
> (Get-Item applogs\locked.log).IsReadOnly = $false
> .\tools\clear-logs.ps1 -Path .\applogs; "exit $LASTEXITCODE"
اتمسح: locked.log
exit 0
> .\tools\clear-logs.ps1 -Path .\nope; "exit $LASTEXITCODE"
clear-logs.ps1: Cannot validate argument on parameter 'Path'. The " Test-Path $_ -PathType Container " validation script for the argument with value ".\nope" did not return a result of True. Determine why the validation script failed, and then try the command again.
exit 1
~~~

(في 5.1 نفس النتيجة؛ رسالة الملف الـ read-only أقصر: [[You do not have sufficient access rights to perform this operation.]]، وآخر transcript فيه سطر [[locked.log]] في الاتنين.)

**كل حتة بتعمل إيه:**
- **[[SupportsShouldProcess]] + [[ShouldProcess]]:** بيدّوا [[-WhatIf]] و [[-Confirm]] ببلاش. السطر [[Performing the operation "Delete old log"]] هو نفس النص اللي بعته لـ ShouldProcess.
- **[[ValidateScript]] و [[ValidateRange]]:** المدخل الغلط بيترفض قبل ما أي حاجة تبدأ، حتى قبل الـ transcript.
- **[[-Filter *.log -File]] + [[Where-Object LastWriteTime -lt $limit]]:** [[old.txt]] قديم بس مش [[.log]] فاتساب، و [[new.log]] جديد فاتساب.
- **try / catch جوه الـ loop:** كل ملف ليه try لوحده، فـ [[locked.log]] فشل و [[old1]] و [[old2]] اتمسحوا بعده. و [[-ErrorAction Stop]] هو اللي بيخلّي الفشل يوصل للـ catch.
- **[[$failed]] و [[exit 1]]:** اللي بيشغّل السكربت (Task Scheduler أو CI) بيعرف إن فيه مشكلة من الكود من غير ما يقرا الناتج.
- **الـ transcript:** اسمه فيه الوقت بالملي ثانية، و [[-WhatIf:$false]] عليه عشان تشغيلة [[-WhatIf]] كمان تتسجّل (عشان كده اتعدّوا ٢).

**الفخ اللي ظهر في التجربة (Stop-Transcript و -WhatIf):** في 7 [[Stop-Transcript]] نفسه بيحترم [[-WhatIf]]: مع [[-WhatIf]] بيطبع What if ومبيقفلش التسجيل. أول حل جربته [[Stop-Transcript -WhatIf:$false]] اشتغل في 7 ووقع في 5.1 بـ [[A parameter cannot be found that matches parameter name 'WhatIf'.]] لأن [[Stop-Transcript]] هناك مالوش [[-WhatIf]]. الحل اللي اشتغل في الاتنين: [[$WhatIfPreference = $false]] جوه الـ finally وبعدين [[Stop-Transcript]].

**الغلطة الشائعة:** [[Remove-Item]] جوه [[if ($PSCmdlet.ShouldProcess(...))]] ومعاه [[-WhatIf]] تاني أو [[-Confirm:$false]]: سيب ShouldProcess هو اللي يقرر، ومتحطّش مسح برّه الـ if.` },
        { lvl: 'متوسط', t: R`build.ps1 بيقف عند أول فشل`, what: R`سكربت بيشغّل خطوات خارجية ورا بعض (git و npm أو أي برنامج عندك)، وبعد كل خطوة [[Assert-Ok]] على [[$LASTEXITCODE]] (درس $LASTEXITCODE)، وبيكتب ناتج كل خطوة في [[logs\build.log]] بـ [[cmd /c "... > log 2>&1"]] أو [[Tee-Object]] في 7، وبيشتغل من [[$PSScriptRoot]] مهما اتفتح منين.`, done: R`لما تبوّظ خطوة في النص (اسم script مش موجود في npm مثلًا)، السكربت بيقف عندها والخطوات اللي بعدها مبتشتغلش، والرسالة فيها اسم الخطوة والكود، و [[$LASTEXITCODE]] بعد السكربت مش صفر، واللوج مقروء في VS Code من غير مسافات بين الحروف.`, sol: R`**هتشوف إيه:** [[lint]] و [[test]] بيعدّوا، وخطوة [[build]] (مش موجودة في package.json) بتوقف السكربت برسالة فيها اسم الخطوة والكود، واللوج مقروء عادي.

~~~json app\package.json
{ "name": "lab-app", "version": "1.0.0", "scripts": {
    "lint": "node -e \"console.log('lint ok')\"",
    "test": "node -e \"console.log('3 tests passed')\"" } }
~~~

~~~powershell app\build.ps1
# build.ps1: خطوات ورا بعض، ويقف عند أول فشل
param([string[]]$Steps = @('lint', 'test', 'build'))
Set-Location $PSScriptRoot
$logDir = Join-Path $PSScriptRoot 'logs'
New-Item -ItemType Directory $logDir -Force | Out-Null
$log = Join-Path $logDir 'build.log'
Set-Content $log "build started $(Get-Date -Format s)" -Encoding utf8
function Assert-Ok([string]$Step) {
    if ($LASTEXITCODE -ne 0) {
        $msg = "الخطوة '$Step' فشلت (exit $LASTEXITCODE). شوف $log"
        Add-Content $log "FAILED: $Step exit $LASTEXITCODE" -Encoding utf8
        Write-Host $msg -ForegroundColor Red
        exit $LASTEXITCODE
    }
}
foreach ($s in $Steps) {
    Write-Host "==> $s"
    Add-Content $log "==> $s" -Encoding utf8
    cmd /c "npm run $s >> $__bt"$log$__bt" 2>&1"
    Assert-Ok $s
}
Write-Host 'كل الخطوات عدّت' -ForegroundColor Green
~~~

~~~text الناتج (واقف في C:\؛ 7.7 و 5.1)
> pwsh -NoProfile -Command "& 'C:\Users\student\lab\app\build.ps1' -Steps lint, test; exit $__bt$LASTEXITCODE"; "exit $LASTEXITCODE"
==> lint
==> test
كل الخطوات عدّت
exit 0
> pwsh -NoProfile -File C:\Users\student\lab\app\build.ps1; "exit $LASTEXITCODE"
==> lint
==> test
==> build
الخطوة 'build' فشلت (exit 1). شوف C:\Users\student\lab\app\logs\build.log
exit 1
> Get-Content C:\Users\student\lab\app\logs\build.log | Where-Object { $_.Trim() }
build started 2026-12-23T12:17:08
==> lint
> lab-app@1.0.0 lint
> node -e "console.log('lint ok')"
lint ok
==> test
> lab-app@1.0.0 test
> node -e "console.log('3 tests passed')"
3 tests passed
==> build
npm error Missing script: "build"
npm error
npm error To see a list of scripts, run:
npm error   npm run
~~~

أول بايتات اللوج في 7.7 [[62 75 69 6C]] (حروف [[buil]] على طول)، وفي 5.1 [[EF BB BF 62]] ([[Set-Content -Encoding utf8]] في 5.1 بيحط BOM، و VS Code بيقراه عادي). ومفيش ولا بايت [[00]] في الاتنين، يعني مفيش UTF-16 ومفيش «مسافات بين الحروف».

**كل حتة بتعمل إيه:**
- **[[Set-Location $PSScriptRoot]]:** npm لازم يشتغل جنب [[package.json]]، فالسكربت بيروح لفولدره الأول، فبيشتغل من [[C:\]] عادي.
- **[[cmd /c "npm run $s >> log 2>&1"]]:** التحويل جوه cmd، فالناتج والأخطاء بيتكتبوا في اللوج بالبايتات زي ما هي من غير ما PowerShell يحوّلها لـ UTF-16 أو يلفها في ErrorRecord. [[>>]] بيزوّد على اللوج بدل ما يمسحه كل خطوة.
- **[[Assert-Ok]]:** بعد كل خطوة على طول بيفحص [[$LASTEXITCODE]]، وأول فشل بيكتب سطر [[FAILED]] ويخرج بنفس الكود، فـ build اللي بعدها مكانتش هتشتغل لو فيه خطوات بعدها.
- **[[Write-Host]] للرسايل:** الرسايل للي قاعد قدام الشاشة، والناتج الحقيقي في اللوج.

**فخ ظهر في التجربة:** [[pwsh -File build.ps1 -Steps lint, test]] مبيبعتش لستة: الـ parameter وصل نص واحد [["lint,"]] والخطوات باظت. لما تبعت لستة من برّه PowerShell استخدم [[-Command]] زي أول سطر.

**الغلطة الشائعة:** [[npm run $s | Out-File $log -Append]] في 5.1: اللوج هيبقى UTF-16 ([[FF FE]]) وسطور npm error هتتلف في ErrorRecord أحمر.` },
        { lvl: 'كبير', t: R`backup.ps1 حد تاني يقدر يعتمد عليه`, what: R`[[backup.ps1]] بياخد [[-Source]] و [[-Destination]] و [[-Keep]] بتحقق، وفيه [[SupportsShouldProcess]]، ويضغط بـ [[Compress-Archive]] عن طريق splatting، ويسيب آخر Keep نسخة بس، ويكتب الهاش بتاع كل zip بـ [[Get-FileHash]] في ملف جنبه، وكل ده جوه [[try / catch / finally]] مع [[Start-Transcript]] واللوج من [[MyTools.psm1]]، ويخرج بـ [[exit 0]] أو [[exit 1]]. من الوحدة كلها ووحدة «ضغط وهاش».`, done: R`٣ تشغيلات ورا بعض بـ [[-Keep 2]] بيسيبوا نسختين بالظبط وهاشهم في الملف، و [[-WhatIf]] مبيعملش ولا ملف، والمصدر الغلط بيرفض قبل ما يبدأ والكود ١ ومفيش zip نص معمول، واللوج فيه سطر لكل تشغيلة بالنتيجة، و [[Invoke-ScriptAnalyzer]] على السكربت والموديول مبيطلّعش حاجة.`, ext: R`زوّد [[-Exclude]] لفولدرات زي node_modules، وخطوة تفك آخر zip في TEMP وتقارن عدد الملفات بالأصل، وبعد كده سجّله مهمة يومية (الوحدة الجاية).`, sol: R`**هتشوف إيه:** ٣ تشغيلات بـ [[-Keep 2]] بيسيبوا zipين وهاشهم صح، و [[-WhatIf]] مبيعملش فولدر ولا zip، والمصدر الغلط بيرفض بكود ١ ومن غير فولدر نص معمول، وسطر في اللوج لكل تشغيلة، و PSScriptAnalyzer صفر على السكربت والموديول.

الموديول من المشروع التاني بعد ما اتزوّد عليه help وسطر يقول لـ PSScriptAnalyzer إن الاسم مقصود، والختم بقى لحد الملي ثانية عشان تشغيلتين في نفس الثانية ميعملوش نفس اسم الـ zip:

~~~powershell tools\MyTools.psm1
# MyTools.psm1
function Format-Line([string]$Level, [string]$Message) {   # داخلية، مش متصدّرة
    '{0} [{1}] {2}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Level.ToUpper(), $Message
}

<#
.SYNOPSIS
ختم وقت للأسامي، زي 20261223-121205-138.
#>
function Get-Stamp { Get-Date -Format 'yyyyMMdd-HHmmss-fff' }

<#
.SYNOPSIS
يزوّد سطر بالوقت والمستوى في ملف لوج.
.EXAMPLE
Write-Log -Path .\run.log -Message 'started'
#>
function Write-Log {
    [Diagnostics.CodeAnalysis.SuppressMessageAttribute('PSAvoidOverwritingBuiltInCmdlets', '', Justification = 'مفيش Write-Log في PowerShell 7.7 ولا 5.1؛ القاعدة بتقارن بلستة قديمة')]
    param(
        [Parameter(Mandatory)][string]$Path,
        [Parameter(Mandatory)][string]$Message,
        [ValidateSet('info', 'warn', 'error')][string]$Level = 'info'
    )
    Add-Content -Path $Path -Value (Format-Line $Level $Message) -Encoding utf8
}

Export-ModuleMember -Function Write-Log, Get-Stamp
~~~

~~~powershell tools\backup.ps1
<#
.SYNOPSIS
باك أب zip بالتاريخ + هاش + يسيب آخر -Keep.
.EXAMPLE
.\backup.ps1 -Source .\docs -Destination .\backups -Keep 3
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)][ValidateScript({ Test-Path $_ -PathType Container })][string]$Source,
    [Parameter(Mandatory)][string]$Destination,
    [ValidateRange(1, 100)][int]$Keep = 5
)
Import-Module (Join-Path $PSScriptRoot 'MyTools.psm1') -Force
$log = Join-Path $PSScriptRoot 'backup.log'
$tlog = Join-Path $PSScriptRoot 'backup-transcript.txt'
Start-Transcript -Path $tlog -Append -WhatIf:$false | Out-Null
$code = 0
try {
    if ($PSCmdlet.ShouldProcess($Destination, 'Create folder')) { New-Item -ItemType Directory $Destination -Force | Out-Null }
    $zip = Join-Path $Destination ('backup_{0}.zip' -f (Get-Stamp))
    $zipArgs = @{ Path = (Join-Path (Resolve-Path $Source) '*'); DestinationPath = $zip; ErrorAction = 'Stop' }
    if ($PSCmdlet.ShouldProcess($zip, 'Compress')) {
        Compress-Archive @zipArgs
        $hash = (Get-FileHash $zip).Hash.ToLower()
        Add-Content (Join-Path $Destination 'SHA256SUMS.txt') "$hash  $(Split-Path -Leaf $zip)"
        $old = Get-ChildItem $Destination -Filter 'backup_*.zip' | Sort-Object Name -Descending | Select-Object -Skip $Keep
        foreach ($o in $old) { Remove-Item $o.FullName }
        Write-Log -Path $log -Message "OK $(Split-Path -Leaf $zip) removed $(@($old).Count)"
        "OK: $(Split-Path -Leaf $zip)"
    }
} catch {
    $code = 1
    Write-Log -Path $log -Level error -Message "FAILED: $($_.Exception.Message)"
    Write-Warning "الباك أب فشل: $($_.Exception.Message)"
} finally {
    $WhatIfPreference = $false
    Stop-Transcript | Out-Null
}
exit $code
~~~

~~~text الناتج (docs فيه ملفين؛ 7.7 و 5.1)
> 1..3 | ForEach-Object { pwsh -NoProfile -File .\tools\backup.ps1 -Source .\docs -Destination .\bk -Keep 2 }
OK: backup_20261223-121711-689.zip
OK: backup_20261223-121712-812.zip
OK: backup_20261223-121713-885.zip
> (Get-ChildItem bk -Filter *.zip).Count
2
> (Get-Content bk\SHA256SUMS.txt).Count
3
> $last = Get-ChildItem bk -Filter *.zip | Sort-Object Name | Select-Object -Last 1
> (Get-Content bk\SHA256SUMS.txt | Select-Object -Last 1).Split(' ')[0] -eq (Get-FileHash $last.FullName).Hash.ToLower()
True
> pwsh -NoProfile -File .\tools\backup.ps1 -Source .\docs -Destination .\bk-new -WhatIf
What if: Performing the operation "Create folder" on target ".\bk-new".
What if: Performing the operation "Compress" on target ".\bk-new\backup_20261223-121715-021.zip".
> Test-Path bk-new
False
> pwsh -NoProfile -File .\tools\backup.ps1 -Source .\nope -Destination .\bk3; "exit $LASTEXITCODE"
backup.ps1: Cannot validate argument on parameter 'Source'. The " Test-Path $_ -PathType Container " validation script for the argument with value ".\nope" did not return a result of True. Determine why the validation script failed, and then try the command again.
exit 1
> Test-Path bk3
False
> Get-Content tools\backup.log
2026-12-23 12:17:12 [INFO] OK backup_20261223-121711-689.zip removed 0
2026-12-23 12:17:13 [INFO] OK backup_20261223-121712-812.zip removed 0
2026-12-23 12:17:14 [INFO] OK backup_20261223-121713-885.zip removed 1
~~~

**PSScriptAnalyzer (اللي ظهر قبل التصليح):**

~~~text قبل (7.7)
PSUseBOMForUnicodeEncodedFile backup.ps1
PSUseBOMForUnicodeEncodedFile MyTools.psm1
PSProvideCommentHelp MyTools.psm1:5
PSProvideCommentHelp MyTools.psm1:6
PSAvoidOverwritingBuiltInCmdlets MyTools.psm1:6
~~~

- **[[PSUseBOMForUnicodeEncodedFile]]:** الملفين فيهم عربي ومحفوظين UTF-8 من غير BOM ([[Set-Content -Encoding utf8]] في 7 مبيحطش BOM). اتحفظوا تاني بـ BOM (في VS Code: Save with Encoding ثم UTF-8 with BOM). في 5.1 القاعدة دي مطلعتش لأن [[Set-Content -Encoding utf8]] هناك بيحط BOM من الأول.
- **[[PSProvideCommentHelp]]:** الأوامر المتصدّرة من موديول لازم يبقى ليها help. اتزوّد [[.SYNOPSIS]] فوق كل واحدة.
- **[[PSAvoidOverwritingBuiltInCmdlets]]:** رسالتها [['Write-Log' is a cmdlet that is included with PowerShell (version core-6.1.0-windows) whose definition should not be overridden]]. [[Get-Command Write-Log]] في 7.7 و 5.1 مطلّعش حاجة، والمشروع طالب الاسم ده، فالحل سطر [[SuppressMessageAttribute]] جوه الـ function مع [[Justification]] بيشرح السبب. (في 5.1 القاعدة دي مطلعتش أصلًا.) لو مش لازم الاسم، الأنضف اسم زي [[Write-ToolLog]].

~~~text بعد (7.7 و 5.1)
> @(Invoke-ScriptAnalyzer -Path .\tools\backup.ps1).Count
0
> @(Invoke-ScriptAnalyzer -Path .\tools\MyTools.psm1).Count
0
~~~

**كل حتة بتعمل إيه:**
- **[[$zipArgs]] + [[Compress-Archive @zipArgs]]:** splatting؛ [[Join-Path (Resolve-Path $Source) '*']] بيضغط **اللي جوه** الفولدر مش الفولدر نفسه، و [[ErrorAction = 'Stop']] بيخلّي أي فشل ضغط يروح للـ catch.
- **ShouldProcess مرتين:** للفولدر وللضغط، فـ [[-WhatIf]] طبع سطرين ومعملش حاجة.
- **[[Sort-Object Name -Descending]] + [[-Skip $Keep]]:** الاسم فيه الختم بصيغة بتترتب صح بالحروف، فأحدث اتنين فوق والباقي بيتمسح. التشغيلة التالتة مسحت واحد ([[removed 1]]).
- **[[SHA256SUMS.txt]]:** نفس شكل أداة [[sha256sum]] (الهاش ومسافتين والاسم)، فتقدر تتأكد من أي zip بعدين. الملف بيفضل فيه سطور الـ zips اللي اتمسحت كتاريخ.
- **try / catch / finally + [[exit $code]]:** النجاح ٠، أي فشل ١ وسطر [[FAILED]] في اللوج، والـ transcript بيتقفل في الحالتين.

**الغلطة الشائعة:** [[Get-Date -Format 'yyyyMMdd-HHmmss']] للاسم: ٣ تشغيلات سريعة ورا بعض ممكن يطلعوا في نفس الثانية، والتانية تقع بـ «already exists» أو تكتب فوق الأولى.` },
        { lvl: 'فكرة', t: R`أداة شغلك اليومي`, what: R`اختار حاجة بتعملها بإيدك كتير (تجهيز فولدر مشروع جديد، تشغيل سيرفرات التطوير، تنضيف build قديم، رفع ملفات) وحوّلها لسكربت أو موديول بكل اللي في الوحدة: parameters بتحقق، و [[-WhatIf]] و [[-Verbose]]، وأخطاء واضحة بكود خروج، ولوج، ويعدّي من PSScriptAnalyzer. انت اللي بتصمم الأوامر والـ parameters.`, done: R`حد تاني يقدر يشغّلها من غير ما يسألك: [[Get-Help .\tool.ps1]] بيطلّع الـ parameters، وأي مدخل غلط بيترفض برسالة مفهومة، و [[-WhatIf]] شغال على أي خطوة بتغيّر حاجة، والكود ٠ أو غير صفر حسب النتيجة.`, ext: R`زوّد comment-based help ([[.SYNOPSIS]] و [[.EXAMPLE]]) فيطلع في Get-Help، وحوّلها لموديول ليه [[.psd1]]، وحطها في ريبو git، وخلّي CI يشغّل [[lint.ps1]] على كل push.`, sol: R`**هتشوف إيه (المثال اللي اتعمل):** [[new-web.ps1]] بيجهّز فولدر مشروع ويب: [[Get-Help]] بيشرحه، و [[-WhatIf]] بيعرض ٤ خطوات من غير ما يعمل حاجة، والتشغيل الحقيقي بيعمل ٣ ملفات و [[git init]]، والاسم المكرر بيخرج بكود ٢، والاسم الغلط بيترفض، و PSScriptAnalyzer صفر. فكرتك انت ممكن تبقى حاجة تانية خالص؛ ده مثال كامل يوريك الشكل.

~~~powershell tools\new-web.ps1
<#
.SYNOPSIS
يجهّز فولدر مشروع ويب جديد (src و README و .gitignore و git init).
.PARAMETER Name
اسم المشروع: حروف صغيرة وأرقام وشرطة بس.
.PARAMETER Path
الفولدر اللي هيتعمل جواه المشروع. الافتراضي الفولدر الحالي.
.PARAMETER NoGit
متعملش git init.
.EXAMPLE
.\new-web.ps1 -Name shop-site -WhatIf
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)][ValidatePattern('^[a-z0-9][a-z0-9-]*$')][string]$Name,
    [ValidateScript({ Test-Path $_ -PathType Container })][string]$Path = '.',
    [switch]$NoGit
)
$root = Join-Path (Resolve-Path $Path) $Name
if (Test-Path $root) { Write-Error "'$root' موجود. اختار اسم تاني."; exit 2 }
$files = [ordered]@{
    'README.md'      = "# $Name$__btn"
    '.gitignore'     = "node_modules/$__btndist/$__btn"
    'src\index.html' = "<!doctype html>$__btn<title>$Name</title>$__btn"
}
foreach ($rel in $files.Keys) {
    $full = Join-Path $root $rel
    if ($PSCmdlet.ShouldProcess($full, 'Create file')) {
        New-Item -ItemType Directory (Split-Path $full) -Force | Out-Null
        Set-Content -Path $full -Value $files[$rel] -Encoding utf8
        Write-Verbose "اتعمل $rel"
    }
}
if (-not $NoGit -and $PSCmdlet.ShouldProcess($root, 'git init')) {
    git -C $root init -q
    if ($LASTEXITCODE -ne 0) { Write-Error "git init فشل (exit $LASTEXITCODE)"; exit 1 }
}
if (-not $WhatIfPreference) { "جاهز: $root" }
exit 0
~~~

~~~text الناتج (7.7؛ 5.1 نفس النتايج والأكواد؛ Get-Help من غير السطور الفاضية)
> Get-Help .\tools\new-web.ps1
NAME
    C:\Users\student\lab\tools\new-web.ps1
SYNOPSIS
    يجهّز فولدر مشروع ويب جديد (src و README و .gitignore و git init).
SYNTAX
    C:\Users\student\lab\tools\new-web.ps1 [-Name] <String> [[-Path] <String>] [-NoGit] [-WhatIf] [-Confirm] [<CommonParameters>]
> .\tools\new-web.ps1 -Name shop-site -Path .\projects -WhatIf
What if: Performing the operation "Create file" on target "C:\Users\student\lab\projects\shop-site\README.md".
What if: Performing the operation "Create file" on target "C:\Users\student\lab\projects\shop-site\.gitignore".
What if: Performing the operation "Create file" on target "C:\Users\student\lab\projects\shop-site\src\index.html".
What if: Performing the operation "git init" on target "C:\Users\student\lab\projects\shop-site".
> Test-Path projects\shop-site
False
> .\tools\new-web.ps1 -Name shop-site -Path .\projects -Verbose; "exit $LASTEXITCODE"
VERBOSE: Performing the operation "Create file" on target "C:\Users\student\lab\projects\shop-site\README.md".
VERBOSE: اتعمل README.md
VERBOSE: Performing the operation "Create file" on target "C:\Users\student\lab\projects\shop-site\.gitignore".
VERBOSE: اتعمل .gitignore
VERBOSE: Performing the operation "Create file" on target "C:\Users\student\lab\projects\shop-site\src\index.html".
VERBOSE: اتعمل src\index.html
VERBOSE: Performing the operation "git init" on target "C:\Users\student\lab\projects\shop-site".
جاهز: C:\Users\student\lab\projects\shop-site
exit 0
> .\tools\new-web.ps1 -Name shop-site -Path .\projects; "exit $LASTEXITCODE"
Write-Error: 'C:\Users\student\lab\projects\shop-site' موجود. اختار اسم تاني.
exit 2
> .\tools\new-web.ps1 -Name 'Shop Site'; "exit $LASTEXITCODE"
new-web.ps1: Cannot validate argument on parameter 'Name'. The argument "Shop Site" does not match the "^[a-z0-9][a-z0-9-]*$" pattern. Supply an argument that matches "^[a-z0-9][a-z0-9-]*$" and try the command again.
exit 1
> @(Invoke-ScriptAnalyzer -Path .\tools\new-web.ps1).Count
0
~~~

(السطور دي اتشغّلت بـ [[pwsh -NoProfile -File]] عشان الـ exit code يبان. و PSScriptAnalyzer طلّع [[PSUseBOMForUnicodeEncodedFile]] لحد ما الملف اتحفظ UTF-8 with BOM.)

**كل حتة بتعمل إيه:**
- **الـ comment help بـ [[.PARAMETER]] و [[.EXAMPLE]]:** ده اللي بيخلّي [[Get-Help]] يشرح الأداة لحد تاني من غير ما يسألك. [[SYNTAX]] بيطلع لوحده من الـ param.
- **[[ValidatePattern]]:** اسم فيه مسافة أو حروف كبيرة بيترفض برسالة فيها الـ pattern، والكود ١.
- **[[exit 2]] للاسم الموجود:** كود مختلف عن «مدخل غلط» (١)، فاللي بيشغّل الأداة من سكربت يقدر يفرّق.
- **[[[ordered]@{...}]]:** الملفات بتتعمل بنفس الترتيب كل مرة، وإضافة ملف جديد = سطر واحد.
- **ShouldProcess لكل ملف و للـ git init:** [[-WhatIf]] بيوري كل خطوة، و [[-Verbose]] بيطبع سطر What if كـ VERBOSE وبعده سطرك.
- **[[if (-not $WhatIfPreference)]]:** سطر «جاهز» مبيطلعش في [[-WhatIf]] لأن مفيش حاجة اتعملت.

**الغلطة الشائعة:** تعمل الفولدر الرئيسي برّه الـ ShouldProcess ([[New-Item $root]] في الأول على طول): [[-WhatIf]] هيسيب فولدر فاضي وراه، والتشغيلة الحقيقية بعدها تقول «موجود».` },
      ],
      items: [
        {
          cmd: "param()",
          title: "خلّي السكربت ياخد arguments بأنواع وقيم افتراضية وتحقق",
          desc: R`[[param( )]] في أول سطر في السكربت (أو أول حاجة جوه function) بتعرّف الـ arguments اللي بياخدها، فبتشغّله زي أي أمر: [[.\deploy.ps1 -Project shop -Stage prod]]. كل parameter متغير، وقبله نوعه بين أقواس مربعة: [[[string]]] نص، و [[[int]]] رقم صحيح، و [[[switch]]] مفتاح بيبقى True لو كتبته ([[-Force]]) و False لو لأ، من غير قيمة بعده. والـ parameters بتتفصل بفواصل.

القيمة بعد [[=]] هي الافتراضية لو محدش بعتها. و [[[Parameter(Mandatory)]]] يعني إجباري: لو ناقص، PowerShell بيسأل عليه في الترمنال، أو بيطلع error لو التشغيل مش تفاعلي. و [[[ValidateSet("dev", "staging", "prod")]]] بيرفض أي قيمة غير دول (وبيديك Tab completion بيهم كمان)، و [[[ValidateRange(1, 65535)]]] بيرفض الأرقام برا الرينج. فالتحقق بيحصل قبل أول سطر في السكربت بيتنفذ، بدل ما تكتب [[if]] لكل حاجة.

الأسامي ممكن تتكتب كاملة ([[-Project shop]]) أو مختصرة لو مش ملخبطة ([[-Proj shop]])، أو من غيرها خالص بالترتيب ([[.\deploy.ps1 shop prod]]). ده المقابل لـ [[$1]] و [[getopts]] في bash بس أقوى بكتير. والـ [[$args]] اللي في درس if / switch بيتملى بس لو السكربت مفيهوش param.`,
          example: R`param(
    [Parameter(Mandatory)]
    [string]$Project,

    [ValidateSet("dev", "staging", "prod")]
    [string]$Stage = "dev",

    [ValidateRange(1, 65535)]
    [int]$Port = 3000,

    [switch]$Force
)

"Project: $Project | Stage: $Stage | Port: $Port | Force: $Force"
if ($Force) { "Skipping checks" }`,
          try: R`احفظه deploy.ps1 وشغّله: من غير أي حاجة، وبـ [[-Project shop]]، وبـ [[-Stage live]]، وبـ [[-Port 70000]]، وبـ [[-Project shop -Stage prod -Force]]. اقرا كل رسالة.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اعمل [[hello.ps1]] أوله [[param([string]$Name = "world")]] وتحته سطر [["Hello, $Name"]]، وشغّله مرة من غير حاجة ومرة بـ [[-Name Sara]].`, done: R`الأولى بتطبع [[Hello, world]] (القيمة الافتراضية) والتانية [[Hello, Sara]].`, sol: R`~~~powershell hello.ps1
param([string]$Name = "world")
"Hello, $Name"
~~~

~~~text الناتج (7.7 و 5.1)
> .\hello.ps1
Hello, world
> .\hello.ps1 -Name Sara
Hello, Sara
~~~

**ليه:** [[param()]] أول سطر في السكربت بيعرّف المدخلات اللي بيقبلها. [[[string]]] النوع، و [[= "world"]] القيمة لو محدش بعت [[-Name]]. اسم الـ parameter هو اسم المتغير من غير [[$]]، فـ [[-Name Sara]] بتحط Sara في [[$Name]].

**الغلطة الشائعة:** تقرا المدخلات من [[$args[0]]]. بيشتغل، بس مفيش اسم ولا نوع ولا قيمة افتراضية ولا Tab completion، واللي بيستخدم السكربت مش هيعرف هو بياخد إيه.` },
            { lvl: 'تطبيق', t: R`**مسألة:** سكربت [[clean.ps1]] فيه parameter اسمه [[$Days]] نوعه int وعليه [[ValidateRange(1, 30)]] وقيمته الافتراضية 7، و [[switch]] اسمه [[$DryRun]]، وبيطبع [["Days: $Days DryRun: $DryRun"]].`, done: R`[[.\clean.ps1 -Days 0]] بيرفض قبل ما ولا سطر يشتغل، والرسالة فيها [[less than the minimum allowed range of 1]]، و [[.\clean.ps1 -Days 14 -DryRun]] بيطبع [[Days: 14 DryRun: True]]، ومن غير حاجة [[Days: 7 DryRun: False]].`, sol: R`~~~powershell clean.ps1
param(
    [ValidateRange(1, 30)][int]$Days = 7,
    [switch]$DryRun
)
"Days: $Days DryRun: $DryRun"
~~~

~~~text الناتج (7.7 و 5.1)
> .\clean.ps1 -Days 0
Cannot validate argument on parameter 'Days'. The 0 argument is less than the minimum allowed range of 1. Supply an argument that is greater than or equal to 1 and then try the command again.
> .\clean.ps1 -Days 14 -DryRun
Days: 14 DryRun: True
> .\clean.ps1
Days: 7 DryRun: False
~~~

**ليه الرفض قبل أي سطر:** PowerShell بيربط المدخلات ويتحقق منها **قبل** ما يشغّل جسم السكربت، فـ [[-Days 0]] وقف من غير ما سطر الطباعة يشتغل. ده أحسن من [[if ($Days -lt 1)]] جوه السكربت: الرسالة جاهزة ومفهومة، ومستحيل تنسى الفحص.

**[[[switch]]]:** parameter مش محتاج قيمة: وجوده = True وغيابه = False. لاحظ إن القيمة الافتراضية للـ switch ملهاش لازمة.

**الغلطة الشائعة:** [[[ValidateRange(1, 30)]]] على [[string]]: هيقارن نصوص. خلّي النوع [[int]] جنبه.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت [[count.ps1]] بياخد [[-Path]] كذا فولدر مفصولين بفاصلة (النوع مصفوفة نصوص)، وعليه [[ValidateScript({ Test-Path $_ })]]، وبيطبع لكل فولدر عدد الملفات اللي فيه.`, done: R`[[.\count.ps1 -Path .\d1, .\d2]] بيطبع سطر لكل فولدر بعدده، ولو واحد بس من المسارات مش موجود السكربت كله بيرفض برسالة أولها [[Cannot validate argument on parameter 'Path']] ومفيش ولا سطر عدّ اتطبع.`, sol: R`~~~powershell count.ps1
param([Parameter(Mandatory)][ValidateScript({ Test-Path $_ })][string[]]$Path)
foreach ($p in $Path) { '{0}: {1} files' -f $p, @(Get-ChildItem $p -File).Count }
~~~

~~~text الناتج (d1 فيه ٣ ملفات و d2 فيه ملف؛ 7.7 و 5.1)
> .\count.ps1 -Path .\d1, .\d2
.\d1: 3 files
.\d2: 1 files
> .\count.ps1 -Path .\d1, .\nope
Cannot validate argument on parameter 'Path'. The " Test-Path $_ " validation script for the argument with value ".\nope" did not return a result of True. Determine why the validation script failed, and then try the command again.
~~~

**ليه مفيش ولا سطر عدّ في الحالة التانية:** [[ValidateScript]] بيتشغّل على **كل** عنصر في اللستة قبل ما السكربت يبدأ، و [[$_]] جواه هو العنصر. لو واحد فشل، الربط كله بيفشل، فـ [[.\d1]] متعدّش رغم إنه سليم. ده مقصود: أحسن من سكربت يشتغل نص شغل ويقع.

**[[string[]]] + فاصلة:** [[.\d1, .\d2]] من جوه PowerShell بتوصل لستة. (من [[pwsh -File]] من CMD الفاصلة مش بتعمل لستة؛ هناك [[pwsh -Command]].)

**رسالة أوضح:** [[ValidateScript]] رسالته عامة. ممكن ترمي رسالتك: [[ValidateScript({ if (Test-Path $_) { $true } else { throw "مش لاقي '$_'" } })]].` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** سكربت أول سطر فيه [["starting"]] وتحته [[param([string]$Name = "world")]] وبعدين [["Hello, $Name"]]. شغّله بـ [[-Name Sara]] واقرا اللي حصل.`, done: R`طبع [[starting]] وبعدين [[The term 'param' is not recognized]]: [[param()]] لازم يبقى أول حاجة في السكربت (قبله comments أو [[#Requires]] بس)، وإلا بيتقرا كأمر عادي. بعد ما نقلته فوق طبع [[Hello, Sara]]. في 7 و 5.1.`, sol: R`~~~powershell bad.ps1
"starting"
param([string]$Name = "world")
"Hello, $Name"
~~~

~~~text الناتج: pwsh -File .\bad.ps1 -Name Sara (7.7)
starting
param: C:\Users\student\lab\bad.ps1:2
Line |
   2 |  param([string]$Name = "world")
     |  ~~~~~
     | The term 'param' is not recognized as a name of a cmdlet, function, script file, or executable program. Check
     | the spelling of the name, or if a path was included, verify that the path is correct and try again.
Hello, world
~~~

في 5.1 نفس الحكاية: [[starting]]، وبعدين [[param : The term 'param' is not recognized as the name of a cmdlet...]]، وبعدين [[Hello, world]].

**ليه:** [[param()]] كلمة خاصة بس لو جت **أول** حاجة في السكربت (قبلها تعليقات أو [[#Requires]] أو [[[CmdletBinding()]]] بس). في أي مكان تاني PowerShell بيقراها كأمر اسمه [[param]] مش موجود.

**الفخ اللي ظهر:** السكربت كمّل بعد الغلطة وطبع [[Hello, world]] مش Sara. الـ [[-Name Sara]] متربطش بحاجة، و [[[string]$Name = "world"]] جوه القوسين اتنفّذت كسطر تخزين عادي. يعني سكربت شغّال بقيمة غلط من غير ما يقولك.

**التصليح:** انقل [[param(...)]] لأول سطر و [["starting"]] تحته. النتيجة [[starting]] ثم [[Hello, Sara]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** سكربت فيه [[param([bool]$DryRun)]] ونسخة فيها [[param([switch]$DryRun)]]. نادي الاتنين بـ [[-DryRun]] بس.`, done: R`نسخة [[bool]] وقعت بـ [[Missing an argument for parameter 'DryRun'. Specify a parameter of type 'System.Boolean' and try again.]] ومحتاجة [[-DryRun:$true]]، ونسخة [[switch]] اشتغلت وطبعت [[True]]. فالـ «اعمل كذا أو لأ» دايمًا switch.`, sol: R`~~~powershell b1.ps1
param([bool]$DryRun)
"DryRun=$DryRun"
~~~

~~~powershell b2.ps1
param([switch]$DryRun)
"DryRun=$DryRun"
~~~

~~~text الناتج (7.7 و 5.1)
> .\b1.ps1 -DryRun
Missing an argument for parameter 'DryRun'. Specify a parameter of type 'System.Boolean' and try again.
> .\b1.ps1 -DryRun:$true
DryRun=True
> .\b2.ps1 -DryRun
DryRun=True
~~~

**ليه:** [[[bool]]] parameter عادي محتاج قيمة بعده ([[$true]] أو [[$false]])، فـ [[-DryRun]] لوحده ناقص. [[[switch]]] معمول مخصوص لـ «اعمل كذا أو لأ»: الاسم لوحده = True.

**[[-DryRun:$true]] بالنقطتين:** الشكل ده بيشتغل مع الاتنين. مع الـ switch مفيد لما القيمة جاية من متغير: [[.\b2.ps1 -DryRun:$isTest]].

**القاعدة:** أي «on/off» = [[switch]]. ده اللي كل cmdlets PowerShell بتعمله ([[-Recurse]] و [[-Force]] و [[-WhatIf]]).` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من غير ما تفتح [[clean.ps1]] من التمرين اللي فات، اعرف parameters بتاعته وأنواعها بـ [[Get-Command .\clean.ps1 -Syntax]].`, done: R`بيطبع سطر فيه [[-Days]] ونوعه [[<int>]] والاتنين جوه قوسين مربعين برّانيين، وبعده [[[-DryRun]]] من غير نوع (7 بيزوّد قبله سطر بالمسار الكامل): Days رقم اختياري وينفع من غير اسم، و DryRun switch. يعني [[param()]] نفسه بيبقى المساعدة.`, sol: R`~~~powershell
Get-Command .\clean.ps1 -Syntax
~~~

~~~text الناتج (7.7)
.\clean.ps1 (alias) -> C:\Users\student\lab\clean.ps1

.\clean.ps1 [[-Days] <int>] [-DryRun]
~~~

~~~text الناتج (5.1)
clean.ps1 [[-Days] <int>] [-DryRun]
~~~

**اقرا السطر:**
- **[[[-Days] <int>]]:** الاسم جوه أقواس = تقدر تكتب الرقم من غير [[-Days]] ([[.\clean.ps1 14]])، لأنه أول parameter فاتعمل positional. و [[<int>]] النوع.
- **القوسين البرّانيين حوالين الكل:** الـ parameter كله اختياري (عنده قيمة افتراضية).
- **[[[-DryRun]]] من غير نوع:** switch.
- **سطر 7 الزيادة:** 7 بيقول إن [[.\clean.ps1]] اتفهم كمسار واتحوّل للملف الكامل.

**ليه ده مهم:** [[param()]] نفسه هو التوثيق. اللي هيستخدم السكربت يعرف المدخلات من غير ما يفتحه. ولو زوّدت comment-based help فوق [[param]]، [[Get-Help .\clean.ps1]] بيطلّعها كاملة.` },
          ],
          flag: "script",
          deep: {
            why: "سكربت بقيم ثابتة جواه بتعدّله كل مرة قبل ما تشغّله، أو بتقرا [[$args[0]]] و [[$args[1]]] وتتمنى إن اللي شغّله فاكر الترتيب. param بيخلي السكربت بتاعك أمر حقيقي: ليه أسامي واضحة، وقيم افتراضية، ورسايل خطأ مفهومة لو حد بعت حاجة غلط، و [[Get-Help .\deploy.ps1]] بيعرض الـ parameters بتاعته.",
            how: R`الأنواع الشائعة: [[[string]]] و [[[int]]] و [[[double]]] و [[[bool]]] و [[[datetime]]]، و [[string[]]] بين أقواس مربعة زيهم يعني لستة نصوص (تتبعت [[-Names a, b, c]]). PowerShell بيحوّل القيمة للنوع لوحده، ولو مقدرش بيرفض قبل ما السكربت يبدأ: [[-Port abc]] بيطلع «Cannot convert value».

[[[switch]]] أحسن من [[[bool]]] للفلاجات: بتكتب [[-Force]] بس. ولو محتاج تبعته من متغير: [[-Force:$true]].

تحقق إضافي: [[[ValidatePattern('^[a-z0-9-]+$')]]] بـ regex (وخلي بالك إنه مش بيفرّق كابيتال وسمول افتراضيًا)، و [[[ValidateScript({ Test-Path $_ })]]] بأي شرط، و [[[ValidateNotNullOrEmpty()]]] يرفض الفاضي.

القيمة الافتراضية ممكن تبقى تعبير: [[[string]$Dest = (Join-Path $HOME "backups")]].

شرح للـ parameter يظهر في Get-Help: سطر تعليق فوقه أو [[[Parameter(HelpMessage = "...")]]].

و [[$PSBoundParameters]] hashtable فيه الـ parameters اللي اتبعتت فعلًا بس (من غير الافتراضي)، مفيد مع splatting (درس splatting).

لو بتشغّل من بره بـ [[pwsh -File]]: الـ arguments بتوصل نصوص، فلستة مش بتتفهم array: [[-Urls a,b]] وصلت نص واحد [["a,b"]]، و [[-Urls a, b]] وصلت [["a,"]] بس و [["b"]] راحت argument لوحدها (جربتها في 7 و 5.1). و [[[switch]]] يتبعت [[-Force]] عادي. لو محتاج لستة من بره استخدم [[pwsh -Command]].`,
            when: "أي سكربت هيتشغّل أكتر من مرة بقيم مختلفة، أو هيشغّله حد غيرك، أو هيتحط في Task Scheduler.",
            mistakes: R`تحط [[param()]] بعد أي سطر تاني في الملف (حتى [[$ErrorActionPreference]])، فـ PowerShell مش بيعتبرها تعريف parameters ويفتكرها أمر اسمه param: [[The term 'param' is not recognized]]. أول حاجة في الملف لازم تبقى param (التعليقات و [[[CmdletBinding()]]] بس مسموح قبلها). أو تسمّي parameter باسم متغير محجوز زي [[$args]] أو [[$input]] أو [[$Host]]. أو تنسى الفاصلة بين الـ parameters فيطلع ParserError. أو تعمل الـ parameter إجباري وتشغّل السكربت في Task Scheduler من غيره، فيفضل مستني حد يكتب.`
          },
          teach: R`## الفكرة: السكربت يبقى أمر ليه parameters

بدل ما تعدّل قيم جوه السكربت كل مرة، [[param( )]] بيخلي اللي بيشغّله يبعتها: [[.\deploy.ps1 -Project shop -Stage prod]]. وكمان بيتأكد منها **قبل** ما أول سطر يشتغل. المثال اتحفظ [[deploy.ps1]] واتشغّل في PowerShell 7.6 و 5.1 بكل الأشكال اللي تحت.

---

## ١. الهيكل

~~~text
param(
    parameter,
    parameter,
    parameter
)
~~~

[[param( )]] لازم يبقى **أول حاجة في الملف** (التعليقات بس مسموح قبله). وجواه الـ parameters مفصولين بـ **فواصل**. والسطور الفاضية بينهم للقراية بس.

وكل parameter ممكن يبقى فوقه سطر أو أكتر بين [[[ ]]] اسمهم attributes، يعني «قواعد» للـ parameter اللي تحتهم على طول.

---

## ٢. [[Project]]: إجباري

~~~powershell
    [Parameter(Mandatory)]
    [string]$Project,
~~~

- [[[Parameter(Mandatory)]]] قاعدة: لازم يتبعت.
- [[[string]]] نوعه نص.
- [[$Project]] اسم المتغير جوه السكربت، وهو نفسه [[-Project]] وانت بتشغّل.
- الفاصلة في الآخر: فيه parameter بعده.

من غيره، في نافذة عادية بيسألك [[Project:]] ويستنى. ولو مفيش حد يكتب (جربت بـ [[-NonInteractive]]):

~~~text الناتج
deploy.ps1: Cannot process command because of one or more missing mandatory parameters: Project.
~~~

---

## ٣. [[Stage]]: من لستة بس، وليه افتراضي

~~~powershell
    [ValidateSet("dev", "staging", "prod")]
    [string]$Stage = "dev",
~~~

- [[[ValidateSet(...)]]] مسموح بالقيم دي بس. وبيدّيك Tab completion: اكتب [[-Stage ]] ودوس Tab هيلف على التلاتة.
- [[= "dev"]] القيمة لو محدش بعت [[-Stage]].

جربت [[-Stage live]]:

~~~text الناتج (PowerShell 7)
deploy.ps1: Cannot validate argument on parameter 'Stage'. The argument "live" does not belong to the set "dev,staging,prod" specified by the ValidateSet attribute. ...
~~~

ولا سطر في السكربت اتنفذ. ولاحظ: [[-Stage PROD]] كابيتال **اتقبلت**، وطبعت [[Stage: PROD]] زي ما اتكتبت، لأن ValidateSet مش بيفرّق كابيتال وسمول.

---

## ٤. [[Port]]: رقم في رينج

~~~powershell
    [ValidateRange(1, 65535)]
    [int]$Port = 3000,
~~~

[[[int]]] رقم صحيح، و [[[ValidateRange(1, 65535)]]] من 1 لـ 65535 (أكبر رقم بورت ممكن، لأن البورت بيتشال في 16 bit). جربت:

~~~text الناتج
-Port 70000  →  Cannot validate argument on parameter 'Port'. The 70000 argument is greater than the maximum allowed range of 65535. ...
-Port abc    →  Cannot process argument transformation on parameter 'Port'. Cannot convert value "abc" to type "System.Int32". ...
~~~

التاني جه من [[[int]]] نفسه: "abc" مينفعش تبقى رقم.

---

## ٥. [[Force]]: مفتاح

~~~powershell
    [switch]$Force
)
~~~

[[[switch]]] ملوش قيمة بعده: لو كتبت [[-Force]] يبقى True، ولو لأ يبقى False. ومفيش فاصلة بعده لأنه آخر واحد، وبعده [[)]] بتقفل [[param]].

---

## ٦. استخدام القيم

~~~powershell
"Project: $Project | Stage: $Stage | Port: $Port | Force: $Force"
if ($Force) { "Skipping checks" }
~~~

بعد [[param]] الـ parameters متغيرات عادية. والـ [[|]] جوه النص مجرد حرف. و [[if ($Force)]] بيقرا الـ switch كـ True أو False.

~~~text الناتج من .\deploy.ps1 -Project shop
Project: shop | Stage: dev | Port: 3000 | Force: False
~~~

~~~text الناتج من .\deploy.ps1 -Project shop -Stage prod -Force
Project: shop | Stage: prod | Port: 3000 | Force: True
Skipping checks
~~~

---

## ٧. طرق تانية تبعت بيها

| الشكل | النتيجة |
|---|---|
| [[.\deploy.ps1 shop prod]] | من غير أسامي، بالترتيب: Project = shop و Stage = prod |
| [[.\deploy.ps1 -Proj shop -St staging]] | أسامي مختصرة، تنفع طول ما مش ملخبطة مع parameter تاني |

الاتنين اشتغلوا في 7 و 5.1. بس في السكربتات اكتب الأسامي كاملة عشان اللي يقرا يفهم.

---

## ٨. خلّي [[Get-Help]] يشرح سكربتك (comment-based help)

بلوك تعليق [[<# #>]] جوه الدالة أو في أول السكربت، فيه كلمات مفتاحية زي [[.SYNOPSIS]]، و [[Get-Help]] بيقراه زي help الـ cmdlets بالظبط.

~~~powershell
function Get-LabSize {
  <#
  .SYNOPSIS
  Sums the size of the files in a folder.
  .PARAMETER Path
  The folder to measure.
  .EXAMPLE
  Get-LabSize -Path .\lab
  #>
  param([string]$Path = '.')
  (Get-ChildItem $Path -File | Measure-Object Length -Sum).Sum
}
(Get-Help Get-LabSize).Synopsis
(Get-Help Get-LabSize -Parameter Path).Description.Text
(Get-Help Get-LabSize -Examples).Examples.Example.Code
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
Sums the size of the files in a folder.
The folder to measure.
Get-LabSize -Path .\lab
~~~

| الكلمة | بتكتب فيها |
|---|---|
| [[.SYNOPSIS]] | سطر واحد: الدالة بتعمل إيه |
| [[.DESCRIPTION]] | الشرح الطويل |
| [[.PARAMETER Path]] | شرح parameter واحد، باسمه بالظبط |
| [[.EXAMPLE]] | مثال: أول سطر هو الأمر، واللي تحته شرحه. ينفع تكرّرها |

البلوك لازم يبقى أول حاجة جوه الدالة (أو قبل [[function]] على طول، أو أول السكربت قبل [[param()]]). لو حطيت سطر كود قبله ([[$x = 1]] مثلًا)، [[Get-Help]] بيتجاهله: جربناها و [[.Synopsis]] رجّع اسم الدالة بس ([[Get-Bad]]).

---

## ٩. اقتراحات Tab للـ parameter (argument completion)

[[ValidateSet]] بيقفل القيم. لو عايز **تقترح** قيم بالـ Tab من غير ما تمنع غيرها، استخدم [[ArgumentCompleter]]:

~~~powershell
function Get-LabEnv {
  param(
    [ArgumentCompleter({ param($cmd, $param, $word) 'dev', 'test', 'prod' | Where-Object { $_ -like "$word*" } })]
    [string]$Name
  )
  "env: $Name"
}
(TabExpansion2 -inputScript 'Get-LabEnv -Name ' -cursorColumn 17).CompletionMatches.CompletionText -join ', '
(TabExpansion2 -inputScript 'Get-LabEnv -Name p' -cursorColumn 18).CompletionMatches.CompletionText -join ', '
Register-ArgumentCompleter -CommandName Get-LabEnv -ParameterName Name -ScriptBlock { 'alpha', 'beta' }
(TabExpansion2 -inputScript 'Get-LabEnv -Name ' -cursorColumn 17).CompletionMatches.CompletionText -join ', '
Get-LabEnv -Name anything
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
dev, test, prod
prod
alpha, beta
env: anything
~~~

| الجزء | بيعمل إيه |
|---|---|
| [[[ArgumentCompleter({ ... })]]] | بلوك بيرجّع الاقتراحات. [[$word]] هو اللي اليوزر كتبه لحد دلوقتي، فبنفلتر بـ [[-like "$word*"]] |
| [[TabExpansion2]] | الدالة اللي الـ Tab نفسه بيناديها. بنستخدمها هنا عشان نشوف الاقتراحات من غير ما ندوس Tab |
| [[Register-ArgumentCompleter]] | نفس الفكرة من **برّه** الدالة: لدالة مش بتاعتك، أو لبرنامج خارجي بـ [[-Native]]. واللي اتسجّل كده كسب اللي جوه الدالة ([[alpha, beta]]) |
| [[Get-LabEnv -Name anything]] | اشتغلت: الاقتراحات مش قيود. لو عايز ترفض، ضيف [[ValidateSet]] أو [[ValidateScript]] |

---

## الخلاصة

| عايز | اكتب فوق الـ parameter أو جنبه |
|---|---|
| إجباري | [[[Parameter(Mandatory)]]] |
| نوع | [[[string]]] أو [[[int]]] |
| قيمة افتراضية | [[$Stage = "dev"]] |
| قيم محددة | [[[ValidateSet("a", "b")]]] |
| رينج أرقام | [[[ValidateRange(1, 65535)]]] |
| مفتاح من غير قيمة | [[[switch]$Force]] |

و [[param]] أول حاجة في الملف، والفواصل بين الـ parameters.`,
          lines: [
            R`بداية بلوك الـ parameters: القيم اللي السكربت بياخدها لما حد يشغّله. لازم تبقى أول كود في الملف (قبلها مسموح بس تعليقات وسطور زي [[#Requires]] أو [[CmdletBinding]])، ولو جت بعد أي سطر تاني PowerShell هيعاملها كأمر عادي ويطلع error.`,
            R`attribute بيخلي الـ parameter اللي تحته مباشرة إجباري. لو حد شغّل السكربت من غير [[-Project]]، PowerShell بيسأله يكتب القيمة، وفي تشغيل مش تفاعلي (Task Scheduler مثلًا) بيرفض بـ error بدل ما يكمّل بقيمة فاضية.`,
            R`اسم المشروع، ونوعه string بين الأقواس المربعة فأي قيمة بتتحوّل نص. الـ [[$Project]] هو اسم المتغير جوه السكربت واسم الـ parameter بره ([[-Project]]). الفاصلة في الآخر بتفصل بينه وبين اللي بعده، وآخر parameter من غيرها.`,
            R`بيحدد القيم المسموحة: dev أو staging أو prod بس. أي قيمة تانية زي [[-Stage test]] بتترفض قبل ما السكربت يبدأ برسالة فيها القيم الصح، ومش بيفرّق كابيتال وسمول. وكمان بيدّيك إكمال بالـ Tab للقيم دي.`,
            R`المرحلة، نوعها نص، و [[= "dev"]] قيمة افتراضية بتتحط لو محدش بعت [[-Stage]]. فالـ parameter ده اختياري لأنه مش Mandatory.`,
            R`بيرفض أي رقم بره المدى من 1 لـ 65535 (مدى البورتات). [[-Port 70000]] بتطلع «greater than the maximum allowed range» من غير ما السكربت يتنفذ.`,
            R`البورت، ونوعه int (رقم صحيح)، فلو حد كتب [[-Port abc]] PowerShell بيرفض بـ «Cannot convert value» قبل ما السكربت يبدأ، بدل ما الغلطة تظهر بعدين في نص الشغل. والافتراضي 3000.`,
            R`نوع switch: parameter مالوش قيمة، يا موجود يا لأ. [[$Force]] بيبقى True لو كتبت [[-Force]] و False لو لأ. ده أحسن من bool لأن اللي بيشغّل مش محتاج يكتب [[-Force $true]].`,
            R`بيقفل بلوك الـ parameters، وكل اللي بعده هو كود السكربت نفسه.`,
            R`بيطبع القيم اللي وصلت فعلًا، عشان تتأكد إن الـ parameters اتقريت صح. [[$Force]] بتتطبع True أو False.`,
            R`الـ switch بيتقري في [[if]] زي أي True أو False: لو اتكتب [[-Force]] بيطبع Skipping checks، ولو لأ مبيعملش حاجة.`
          ],
          sol: R`جربتهم على PowerShell 7.6 و 5.1 وطلعت نفس الرسايل: من غير حاجة بيسألك [[Project:]] في الترمنال (ولو التشغيل non-interactive بيطلع [[Cannot process command because of one or more missing mandatory parameters: Project.]]). [[-Project shop]] طبع [[Project: shop | Stage: dev | Port: 3000 | Force: False]]. [[-Stage live]] طلع [[Cannot validate argument on parameter 'Stage'. The argument "live" does not belong to the set "dev,staging,prod"...]] من غير ما ولا سطر في السكربت يشتغل. [[-Port 70000]] طلع [[The 70000 argument is greater than the maximum allowed range of 65535.]].

و [[-Project shop -Stage prod -Force]] طبع [[Project: shop | Stage: prod | Port: 3000 | Force: True]] وتحته [[Skipping checks]]. وكمان [[.\deploy.ps1 shop prod]] من غير أسامي اشتغلت بالترتيب، و [[-Proj shop -St staging]] المختصرة اشتغلت. و [[-Port abc]] طلع [[Cannot convert value "abc" to type "System.Int32"]]. جرّب تكتب [[.\deploy.ps1 -Stage ]] وتدوس Tab: هيلف على dev و staging و prod.`
        },
        {
          cmd: "[CmdletBinding()]",
          title: "-Verbose و -WhatIf في سكربتك انت",
          desc: R`[[[CmdletBinding()]]] سطر بتحطه فوق [[param( )]] فيحوّل السكربت (أو الفانكشن) لـ «advanced script»: بياخد أوتوماتيك الـ parameters المشتركة اللي كل أوامر PowerShell بتاخدها، زي [[-Verbose]] و [[-ErrorAction]]. فـ [[Write-Verbose "..."]] جوه السكربت مش بتطبع حاجة عادةً، ولما تشغّل بـ [[-Verbose]] بتطلع بالأصفر. يعني رسايل التفاصيل موجودة لما تحتاجها بس.

ولو كتبته [[[CmdletBinding(SupportsShouldProcess)]]]، السكربت كمان بياخد [[-WhatIf]] و [[-Confirm]]. وجوه الكود، قبل أي خطوة بتغيّر حاجة، بتسأل [[$PSCmdlet.ShouldProcess("الهدف", "العملية")]]: مع [[-WhatIf]] بترجع False وتطبع «What if: Performing the operation...»، فمفيش حاجة بتتمسح، ومن غيرها بترجع True والخطوة بتحصل. و [[-WhatIf]] كمان بيوصل لوحده لأوامر زي Remove-Item و Move-Item جوه السكربت.

في المثال: [[Get-ChildItem $Path -Filter *.log -File]] بيجيب ملفات اللوج، و [[Write-Verbose]] بيقول لقى كام، واللوب بيسأل ShouldProcess قبل كل مسح. فالعادة الآمنة: [[.\clear-logs.ps1 -WhatIf]] الأول تشوف هيمسح إيه، وبعدين من غيرها. ومفيش حاجة زي دي في bash من غير ما تكتبها بإيدك.`,
          example: R`[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$Path = ".\logs"
)

$files = Get-ChildItem $Path -Filter *.log -File
Write-Verbose "Found $($files.Count) log files in $Path"

foreach ($f in $files) {
    if ($PSCmdlet.ShouldProcess($f.Name, "Delete log")) {
        Remove-Item $f.FullName
    }
}`,
          try: R`اعمل فولدر logs فيه ملفين [[.log]]، وشغّل [[.\clear-logs.ps1 -WhatIf]] وبعدين [[Get-ChildItem logs]]، وبعدين [[.\clear-logs.ps1 -Verbose]].`,
          practice: [
            { lvl: 'سريع', t: R`زوّد [[[CmdletBinding()]]] فوق [[param( )]] في [[hello.ps1]] بتاع درس param()، وسطر [[Write-Verbose "Name is $Name"]]، وشغّله مرة عادي ومرة بـ [[-Verbose]].`, done: R`من غير [[-Verbose]] مفيش ولا سطر [[VERBOSE:]]، ومعاه بيطلع سطر أوله [[VERBOSE: Name is]] بلون مختلف، والتحية بتتطبع في الحالتين.`, sol: R`~~~powershell hello2.ps1
[CmdletBinding()]
param([string]$Name = "world")
Write-Verbose "Name is $Name"
"Hello, $Name"
~~~

~~~text الناتج (7.7 و 5.1)
> .\hello2.ps1
Hello, world
> .\hello2.ps1 -Verbose
VERBOSE: Name is world
Hello, world
~~~

**ليه:** [[[CmdletBinding()]]] بيحوّل السكربت لـ «advanced script»: بياخد الـ parameters المشتركة ([[-Verbose]] و [[-Debug]] و [[-ErrorAction]] و [[-WarningAction]] و [[-OutVariable]]...) من غير ما تكتبها. [[-Verbose]] بيخلّي [[$VerbosePreference]] = Continue جوه السكربت، فـ [[Write-Verbose]] ظهر (بلون أصفر على الشاشة).

**اتشاف في التجربة:** لما حوّلت stream 4 للـ output ([[4>&1]]) السطر طلع نوعه [[VerboseRecord]] والتحية [[String]]: يعني الـ verbose مش جزء من الناتج الحقيقي.

**الغلطة الشائعة:** [[Write-Verbose]] من غير [[CmdletBinding]]: [[-Verbose]] هيطلع error «parameter cannot be found».` },
            { lvl: 'تطبيق', t: R`اعمل فولدر تجربة في [[$env:TEMP]] فيه ٣ ملفات [[.tmp]]، واكتب [[clean-tmp.ps1]] بـ [[SupportsShouldProcess]] و [[$PSCmdlet.ShouldProcess]] بيمسحهم، وشغّله بـ [[-WhatIf]] الأول وبعدين من غيره.`, done: R`مع [[-WhatIf]] بيطبع ٣ سطور أولها [[What if:]] و [[(Get-ChildItem $lab -Filter *.tmp).Count]] لسه ٣، ومن غيره العدد بيبقى ٠.`, sol: R`~~~powershell clean-tmp.ps1
[CmdletBinding(SupportsShouldProcess)]
param([Parameter(Mandatory)][string]$Path)
foreach ($f in Get-ChildItem $Path -Filter *.tmp) {
    if ($PSCmdlet.ShouldProcess($f.FullName, 'Delete temp file')) { Remove-Item $f.FullName }
}
~~~

~~~text الناتج (فولدر تجربة فيه f1.tmp و f2.tmp و f3.tmp؛ 7.7 و 5.1)
> .\clean-tmp.ps1 -Path $lab -WhatIf
What if: Performing the operation "Delete temp file" on target "C:\Users\student\lab\tmplab\f1.tmp".
What if: Performing the operation "Delete temp file" on target "C:\Users\student\lab\tmplab\f2.tmp".
What if: Performing the operation "Delete temp file" on target "C:\Users\student\lab\tmplab\f3.tmp".
> (Get-ChildItem $lab -Filter *.tmp).Count
3
> .\clean-tmp.ps1 -Path $lab
> (Get-ChildItem $lab -Filter *.tmp).Count
0
~~~

**كل حتة:**
- **[[SupportsShouldProcess]]:** بيزوّد [[-WhatIf]] و [[-Confirm]] للسكربت.
- **[[$PSCmdlet.ShouldProcess(target, action)]]:** بيرجّع False ويطبع سطر [[What if:]] لو [[-WhatIf]]، وبيسأل لو [[-Confirm]]، وبيرجّع True في التشغيل العادي. الكلام اللي بعته ([['Delete temp file']] والمسار) هو اللي في الرسالة.
- **الـ [[if]] حوالين المسح:** هو اللي بيمنع التغيير فعلًا. من غيره [[-WhatIf]] هيطبع ويمسح برضه.` },
            { lvl: 'تحدي', t: R`جوه السكربت حط function عادية (من غير CmdletBinding) بتنادي [[Remove-Item]] على ملف، وشغّل السكربت بـ [[-WhatIf]]: الـ WhatIf بيوصل للأمر اللي جوه الـ function ولا لأ؟ وفسّر ليه.`, done: R`بيوصل: بيطبع [[What if: Performing the operation "Remove File" on target]] ومسار الملف، و [[Test-Path]] على الملف بيرجّع [[True]]. السبب إن [[-WhatIf]] على السكربت بيخلّي [[$WhatIfPreference]] بـ True، وكل الأوامر اللي جواه بتورثه (اتجرب على 7.7 و 5.1).`, sol: R`~~~powershell inner.ps1
[CmdletBinding(SupportsShouldProcess)]
param()
function Remove-Plain($p) { Remove-Item $p }
"WhatIfPreference inside script: $WhatIfPreference"
Remove-Plain .\victim.txt
~~~

~~~text الناتج (7.7 و 5.1)
> .\inner.ps1 -WhatIf
WhatIfPreference inside script: True
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\victim.txt".
> Test-Path .\victim.txt
True
~~~

**الإجابة: بيوصل.** [[-WhatIf]] على سكربت أو فانكشن advanced بيحط [[$WhatIfPreference = $true]] جوّاه. المتغيرات في PowerShell بتتورث للـ scopes اللي جوه (الفانكشن العادية scope ابن)، و [[Remove-Item]] بيقرا [[$WhatIfPreference]] لما مفيش [[-WhatIf]] صريح، فاتحوّل لتجربة.

**حدود ده:** بيوصل للـ cmdlets اللي بتدعم ShouldProcess بس. برنامج خارجي ([[git clean -fd]] أو [[robocopy /MIR]]) أو [[[IO.File]::Delete()]] مش بيعرفوا حاجة عن [[$WhatIfPreference]] وهيعملوا التغيير فعلًا. فلو السكربت فيه حاجة زي دي، حوطها بـ [[if ($PSCmdlet.ShouldProcess(...))]] بنفسك.` },
          ],
          flag: "script",
          deep: {
            why: "أي سكربت بيمسح أو بينقل أو بيغيّر حاجات محتاج «تجربة على الناشف» قبل الحقيقي. بدل ما تعمل parameter اسمه DryRun وتحط if قبل كل سطر، PowerShell بيديك [[-WhatIf]] و [[-Confirm]] جاهزين، بنفس الشكل اللي كل الأوامر الأصلية بتستخدمه، فاللي هيستخدم سكربتك يعرفه من غير ما يقرا الكود.",
            how: R`[[[CmdletBinding()]]] لوحدها بتدّي: [[-Verbose]] و [[-Debug]] و [[-ErrorAction]] و [[-WarningAction]] و [[-ErrorVariable]] وغيرهم. وبتخلي السكربت يرفض أي argument مش متعرّف بدل ما يحطه في [[$args]] من غير ما تاخد بالك.

[[SupportsShouldProcess]] بيضيف [[-WhatIf]] و [[-Confirm]]. [[$PSCmdlet]] متغير موجود بس في الـ advanced scripts، و [[.ShouldProcess(target, action)]] هو السؤال: بترجع True لو المفروض تكمّل.

مع [[-WhatIf]]: الـ ShouldProcess بتاعك بيرجع False ويطبع السطر. وكمان أي cmdlet جوه السكربت بيدعم WhatIf (Remove-Item و Move-Item و New-Item و Copy-Item و Rename-Item وغيرهم) بيورث الـ WhatIf لوحده. لكن البرامج الخارجية (git و robocopy و npm) مبتعرفش حاجة عنه، فلو السكربت فيه [[git push]] لازم يبقى جوه [[if ($PSCmdlet.ShouldProcess(...))]] وإلا هيتنفذ حتى مع WhatIf.

مع [[-Confirm]]: بيسألك قبل كل عملية Y أو N أو A (Yes to All).

[[ConfirmImpact = "High"]] جوه CmdletBinding بيخلي السكربت يسأل تأكيد لوحده من غير [[-Confirm]]، مفيد للحاجات الخطيرة جدًا.

و [[Write-Verbose]] للتفاصيل اللي محتاجها وانت بتصلّح بس، أحسن من Write-Host اللي بيطبع دايمًا ومش بتعرف تقفله.`,
            when: "أي سكربت بيمسح أو بينقل أو بيعمل rename أو بيعدّل ملفات أو إعدادات. كل سكربتات «أتمتة جاهزة» في آخر التاب مبنية كده.",
            mistakes: R`تحط [[[CmdletBinding()]]] من غير [[param()]] بعدها، فمش بتشتغل (لازم param حتى لو فاضية). أو تكتب [[SupportsShouldProcess]] وتنسى تسأل [[ShouldProcess]] قبل البرامج الخارجية، فـ [[-WhatIf]] يطمّنك والسكربت يعمل push فعلًا. أو تعمل [[Write-Host]] لرسايل التفاصيل فمتعرفش تخفيها. أو تفتكر [[-Verbose]] على السكربت هيخلي كل أمر جوه يطبع تفاصيله: جربت، [[Remove-Item]] جوه السكربت مطبعش «Performing the operation» غير لما كتبت [[-Verbose]] عليه هو نفسه.`
          },
          teach: R`## الفكرة: سكربتك ياخد [[-Verbose]] و [[-WhatIf]] ببلاش

المثال سكربت [[clear-logs.ps1]] بيمسح ملفات [[.log]] من فولدر. بسطر واحد فوق [[param]]، بقى يعرف يقولك «هيمسح إيه» من غير ما يمسح ([[-WhatIf]])، ويطبع تفاصيل لو طلبتها ([[-Verbose]]). اتجرّب في PowerShell 7.6 و 5.1 على فولدر [[logs]] فيه [[a.log]] و [[b.log]] و [[notes.txt]]، ونفس الناتج.

---

## ١. السطر الأول: [[[CmdletBinding(SupportsShouldProcess)]]]

~~~powershell
[CmdletBinding(SupportsShouldProcess)]
~~~

| الحتة | معناها |
|---|---|
| [[[CmdletBinding()]]] | خلّي السكربت «advanced script»: يتصرف زي أوامر PowerShell الأصلية |
| [[SupportsShouldProcess]] | وكمان يدعم [[-WhatIf]] و [[-Confirm]] |

عشان تشوف اللي اتضاف، سألت PowerShell عن الـ parameters بتاعة السكربت ([[(Get-Command .\clear-logs.ps1).Parameters.Keys]] في 7):

~~~text الناتج
Path Verbose Debug ErrorAction WarningAction InformationAction ProgressAction ErrorVariable WarningVariable InformationVariable OutVariable OutBuffer PipelineVariable WhatIf Confirm
~~~

إنت كتبت [[Path]] بس، والباقي كله جه من السطر ده. ولازم [[param( )]] بعده على طول، حتى لو فاضية.

---

## ٢. الـ parameter: [[$Path]]

~~~powershell
param(
    [string]$Path = ".\logs"
)
~~~

فولدر اللوجات، والافتراضي [[.\logs]] (فولدر اسمه logs جنبك).

---

## ٣. هات الملفات وقول لقيت كام

~~~powershell
$files = Get-ChildItem $Path -Filter *.log -File
Write-Verbose "Found $($files.Count) log files in $Path"
~~~

- [[Get-ChildItem $Path]] محتوى الفولدر، و [[-Filter *.log]] اللي آخره .log بس، و [[-File]] ملفات مش فولدرات. فـ [[notes.txt]] مش هتيجي.
- [[Write-Verbose]] رسالة **مستخبية**: مبتظهرش غير لو اللي شغّل السكربت كتب [[-Verbose]]. ودي اشتغلت لأن [[CmdletBinding]] هو اللي ضاف [[-Verbose]].

---

## ٤. اسأل قبل كل مسح: [[$PSCmdlet.ShouldProcess]]

~~~powershell
foreach ($f in $files) {
    if ($PSCmdlet.ShouldProcess($f.Name, "Delete log")) {
        Remove-Item $f.FullName
    }
}
~~~

- [[foreach ($f in $files)]] لكل ملف.
- [[$PSCmdlet]] متغير موجود بس في الـ advanced scripts، بيمثّل السكربت نفسه.
- [[.ShouldProcess(الهدف, العملية)]] السؤال «أعمل العملية دي على الهدف ده؟». الهدف [[$f.Name]] (اسم الملف)، والعملية [["Delete log"]] (الكلام اللي هيتطبع).
- لو الجواب True: [[Remove-Item $f.FullName]] يمسح. و [[.FullName]] المسار الكامل، عشان يشتغل من أي مكان.

ShouldProcess بترجع إيه؟

| شغّلت بـ | بترجع | وبتطبع |
|---|---|---|
| ولا حاجة | True، فبيمسح | ولا حاجة |
| [[-WhatIf]] | False، فمبيمسحش | [[What if: Performing the operation "Delete log" on target "a.log".]] |
| [[-Verbose]] | True | نفس السطر بس بيبدأ بـ [[VERBOSE:]] |
| [[-Confirm]] | حسب ردك | بتسألك Y أو N أو A |

---

## ٥. التجربة

~~~powershell
.\clear-logs.ps1 -WhatIf
~~~

~~~text الناتج
What if: Performing the operation "Delete log" on target "a.log".
What if: Performing the operation "Delete log" on target "b.log".
~~~

وبعدها الفولدر لسه فيه [[a.log, b.log, notes.txt]]. يعني اتفرّجت بس.

~~~powershell
.\clear-logs.ps1 -Verbose
~~~

~~~text الناتج
VERBOSE: Found 2 log files in .\logs
VERBOSE: Performing the operation "Delete log" on target "a.log".
VERBOSE: Performing the operation "Delete log" on target "b.log".
~~~

وبعدها الفولدر فيه [[notes.txt]] بس. ولو شغلته تاني: [[VERBOSE: Found 0 log files in .\logs]] من غير error.

---

## ٦. بونص: بيرفض الـ arguments الغلط

~~~text الناتج من .\clear-logs.ps1 -Extra b
clear-logs.ps1: A parameter cannot be found that matches parameter name 'Extra'.
~~~

من غير [[CmdletBinding]]، الـ [[-Extra b]] كانت هتتحط في [[$args]] بسكات والسكربت يكمّل.

---

## ٧. مين بيقرّر الرسالة تظهر ولا لأ: متغيرات الـ preference

[[Write-Verbose]] و [[Write-Warning]] وأخواتهم مش بيطبعوا دايمًا: كل نوع ليه متغير بيقول يتعمل فيه إيه. [[-Verbose]] و [[-WhatIf]] على الأمر بيغيّروا القرار للأمر ده بس، والمتغير بيغيّره للجلسة كلها.

~~~powershell
function Test-Streams { [CmdletBinding()] param()
  Write-Warning 'تحذير'; Write-Information 'معلومة'; Write-Verbose 'تفاصيل'; Write-Debug 'ديباج'; 'الخرج'
}
"Warning=$WarningPreference Information=$InformationPreference Verbose=$VerbosePreference Debug=$DebugPreference Progress=$ProgressPreference"
Test-Streams
$WarningPreference = 'SilentlyContinue'
$InformationPreference = 'Continue'
$VerbosePreference = 'Continue'
Test-Streams
$InformationPreference = 'SilentlyContinue'
Test-Streams 6>&1
function Remove-Lab { [CmdletBinding(SupportsShouldProcess, ConfirmImpact = 'High')] param()
  if ($PSCmdlet.ShouldProcess('lab.txt', 'Remove')) { 'اتمسح' } else { 'ممسحش' }
}
$ConfirmPreference
Remove-Lab -WhatIf
$ConfirmPreference = 'None'
Remove-Lab
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
Warning=Continue Information=SilentlyContinue Verbose=SilentlyContinue Debug=SilentlyContinue Progress=Continue
WARNING: تحذير
الخرج
معلومة
VERBOSE: تفاصيل
الخرج
معلومة
VERBOSE: تفاصيل
الخرج
High
What if: Performing the operation "Remove" on target "lab.txt".
ممسحش
اتمسح
~~~

| المتغير | الافتراضي | اللي حصل فوق |
|---|---|---|
| [[$WarningPreference]] | [[Continue]]: يطبع ويكمّل | أول مرة طبع [[WARNING]]، وبعد [[SilentlyContinue]] اختفى خالص |
| [[$InformationPreference]] | [[SilentlyContinue]]: ميطبعش | بعد [[Continue]] ظهرت [[معلومة]] |
| [[$VerbosePreference]] | [[SilentlyContinue]] | بعد [[Continue]] ظهر [[VERBOSE]] من غير [[-Verbose]] على كل أمر |
| [[$DebugPreference]] | [[SilentlyContinue]] | [[ديباج]] مظهرش ولا مرة لأننا مغيّرناهوش |
| [[$ProgressPreference]] | [[Continue]]: يرسم شريط التقدّم | خليه [[SilentlyContinue]] في سكربت بيتشغّل لوحده: مفيش حد قاعد يشوف الشريط |
| [[$ConfirmPreference]] | [[High]]: أي أمر [[ConfirmImpact]] بتاعه [[High]] يسأل قبل ما ينفّذ | [[-WhatIf]] قال اللي هيحصل بس ([[ممسحش]])، و [[None]] خلاه ينفّذ من غير سؤال ([[اتمسح]]) |

**الفرق اللي يلخبط:** آخر تشغيل وجّه stream المعلومات ([[6>&1]]) وهو [[SilentlyContinue]]، فرجعت [[معلومة]] برضه: رسايل [[Write-Information]] بتتسجّل في الـ stream دايمًا والمتغير بيقرّر تتعرض ولا لأ بس. أما [[Write-Warning]] مع [[SilentlyContinue]] فمبيتكتبش خالص، والتوجيه مش هيلاقي حاجة.

**وخلي بالك:** [[$ConfirmPreference = 'None']] بيشيل السؤال عن **كل** حاجة في الجلسة، فرجّعه [[High]] بعد ما تخلص، أو استخدم [[-Confirm:$false]] على الأمر الواحد بدل كده.

---

## ٨. [[Write-Debug]] و [[Write-Information]] من جوه الدالة

~~~powershell
function Test-Log { [CmdletBinding()] param()
  Write-Debug 'debug: داخل الدالة'
  Write-Information 'info: بدأنا' -Tags Start
  'result'
}
Test-Log
Test-Log -Debug
Test-Log -InformationAction Continue
$out = Test-Log -InformationVariable iv
"out=$out tags=$($iv[0].Tags -join ',') msg=$($iv[0].MessageData)"
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
result
DEBUG: debug: داخل الدالة
result
info: بدأنا
result
out=result tags=Start msg=info: بدأنا
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[Write-Debug]] | رسالة للي بيصلّح السكربت. مبتظهرش إلا مع [[-Debug]] (أو [[$DebugPreference]]) |
| [[Write-Information]] | رسالة معلومة ليها [[-Tags]]. بتظهر مع [[-InformationAction Continue]]، و [[-InformationVariable iv]] بيحفظها في متغير من غير ما تظهر ومن غير ما تدخل في الخرج ([[out=result]] بس) |

**فرق 5.1:** في Windows PowerShell 5.1 [[-Debug]] بيخلّي [[$DebugPreference]] = [[Inquire]]: بيطبع الرسالة ويسأل «Continue?». في سكربت من غير ترمنال السؤال فشل وطلّع [[Write-Debug : Object reference not set to an instance of an object.]] تحت سطر الـ DEBUG. في 7 [[-Debug]] بقى [[Continue]] من غير سؤال.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| [[-Verbose]] وباقي الـ parameters المشتركة | [[[CmdletBinding()]]] فوق [[param()]] |
| [[-WhatIf]] و [[-Confirm]] | [[[CmdletBinding(SupportsShouldProcess)]]] |
| قبل أي تغيير | [[if ($PSCmdlet.ShouldProcess("الهدف", "العملية")) { ... }]] |
| رسايل تفاصيل | [[Write-Verbose]] |

والعادة الآمنة: [[-WhatIf]] الأول، وبعدين من غيرها.`,
          lines: [
            R`بيحوّل السكربت لـ advanced script، فيبقى عنده parameters جاهزة زي [[-Verbose]] و [[-ErrorAction]]. و [[SupportsShouldProcess]] بيضيف كمان [[-WhatIf]] (وريني هتعمل إيه من غير ما تعمله) و [[-Confirm]] (اسألني قبل كل عملية).`,
            R`بلوك الـ parameters، ولازم يجي بعد سطر الـ CmdletBinding على طول. وحتى لو السكربت مالوش parameters لازم تكتب [[param()]] فاضية، وإلا PowerShell بيطلع ParserError على سطر الـ CmdletBinding ومش بيشغّل السكربت خالص.`,
            R`الفولدر اللي هنمسح منه، نوعه نص، والافتراضي [[.\logs]]. خلي بالك إن [[.\]] بتتحسب من الفولدر اللي انت واقف فيه وقت التشغيل، مش من مكان السكربت.`,
            R`بيقفل بلوك الـ parameters.`,
            R`بيجيب ملفات [[.log]] بس من الفولدر: [[-Filter *.log]] بيفلتر بالاسم (وأسرع من [[Where-Object]] لأن الفلترة بتحصل في نظام الملفات نفسه)، و [[-File]] بيستبعد الفولدرات. النتيجة objects بتتحفظ في [[$files]].`,
            R`رسالة تفاصيل بتظهر بالأصفر بس لو اللي شغّل كتب [[-Verbose]]، ومن غيرها مبتظهرش خالص. أحسن من [[Write-Host]] للحاجات اللي محتاجها وانت بتصلّح بس.`,
            R`بيلف على كل ملف من اللي اتجابوا، والملف الحالي في كل لفة اسمه [[$f]] (object فيه Name و FullName وغيرهم).`,
            R`السؤال قبل المسح: [[$PSCmdlet.ShouldProcess(الهدف, العملية)]] بترجّع True لو المفروض تكمّل. مع [[-WhatIf]] بترجّع False وتطبع «What if: Performing the operation "Delete log" on target "a.log"»، ومع [[-Confirm]] بتسألك Y أو N الأول.`,
            R`بيمسح الملف بمساره الكامل ([[FullName]]) مش اسمه بس، عشان المسح ميعتمدش على الفولدر اللي انت واقف فيه. السطر ده مبيوصلوش التنفيذ أصلًا لو الـ ShouldProcess رجّعت False.`,
            R`بيقفل الـ [[if]] بتاعة الـ ShouldProcess.`,
            R`بيقفل الـ [[foreach]].`
          ],
          sol: R`جربته بملفين a.log و b.log في PowerShell 7.6 و 5.1 والناتج واحد: [[-WhatIf]] طبع [[What if: Performing the operation "Delete log" on target "a.log".]] ونفس السطر لـ b.log، و [[Get-ChildItem logs]] بعدها لسه فيه الملفين. بعدين [[-Verbose]] طبع بالأصفر [[VERBOSE: Found 2 log files in .\logs]] و [[VERBOSE: Performing the operation "Delete log" on target "a.log".]] لكل ملف، والفولدر فضي. ومن غير [[-Verbose]] ولا [[-WhatIf]] بيمسح من غير ما يطبع حاجة.

لو شغلته تاني والفولدر فاضي هيطبع (مع Verbose) [[Found 0 log files]] ويخلص من غير error. وجرّب [[-Confirm]]: هيسألك قبل كل ملف [[Are you sure you want to perform this action?]] و Y أو A (جاوبت N للأول و Y للتاني، فاتمسح b.log بس). ولو شلت [[param()]] وسبت [[[CmdletBinding()]]] لوحدها طلع [[Unexpected attribute 'CmdletBinding'.]]، ولو بعت argument مش متعرّف زي [[-Extra b]] طلع [[A parameter cannot be found that matches parameter name 'Extra'.]] (من غير CmdletBinding كان هيتحط في [[$args]] بسكات).`
        },
        {
          cmd: "splatting",
          title: "ابعت parameters كتير من hashtable بـ @",
          desc: R`لما الأمر بياخد parameters كتير، السطر بيبقى طويل ومش مقروء. الـ splatting إنك تحط الـ parameters في hashtable (المفتاح اسم الـ parameter من غير شرطة، والقيمة قيمته)، وتبعته للأمر بـ [[@]] بدل [[$]]: [[Copy-Item @copy]]. والـ [[[switch]]] زي [[-Recurse]] بيتكتب [[Recurse = $true]].

الميزة الأكبر: تقدر تبني الـ parameters خطوة خطوة. في المثال [[$params]] فيه Path و File، ولو [[$deep]] صح بنزوّد Recurse بسطر واحد، وبعدين نبعت الكل مرة واحدة. ده أنضف بكتير من إنك تكتب الأمر مرتين جوه if و else. ونفس الحكاية مع array للبرامج الخارجية: [[git @gitArgs]] بيبعت كل عنصر argument لوحده.

البديل لسطر طويل هو الـ backtick في آخر السطر (آخر مثال): معناه «الأمر مكمّل في السطر اللي تحت». بس خطير: لو بعده مسافة واحدة مش ظاهرة، السطر بيتقطع والباقي يتنفذ لوحده كأمر غلط. عشان كده الـ splatting أأمن وأوضح. والـ pipe [[|]] في آخر سطر بيكمّل لوحده من غير backtick.`,
          example: R`$copy = @{
    Path        = ".\src"
    Destination = ".\src_copy"
    Recurse     = $true
    Force       = $true
}
Copy-Item @copy
$params = @{ Path = "."; File = $true }
$deep = $true
if ($deep) { $params.Recurse = $true }
(Get-ChildItem @params).Count
$gitArgs = @("log", "--oneline", "-n", "3")
git @gitArgs
Get-ChildItem -Path . $__bt
    -Filter *.txt $__bt
    -Recurse`,
          try: R`اعمل hashtable للـ parameters بتاعة [[Compress-Archive]] (Path و DestinationPath و Force)، وابعته بـ splatting. وبعدين جرّب تكتب [[$copy]] بدل [[@copy]] وشوف الـ error.`,
          practice: [
            { lvl: 'سريع', t: R`حوّل [[Get-ChildItem -Path $env:TEMP -Filter *.log -File -ErrorAction SilentlyContinue]] لـ hashtable اسمه [[$gci]] وابعته بـ [[@gci]].`, done: R`[[(Get-ChildItem @gci).Count]] بيساوي العدد اللي بيطلع من السطر الطويل بالظبط، والـ switch [[File]] مكتوب [[File = $true]].`, sol: R`~~~powershell
$gci = @{ Path = '.\logs'; Filter = '*.log'; File = $true; ErrorAction = 'SilentlyContinue' }
(Get-ChildItem @gci).Count
(Get-ChildItem -Path .\logs -Filter *.log -File -ErrorAction SilentlyContinue).Count
~~~

~~~text الناتج (logs فيه a.log و b.log و c.txt؛ 7.7 و 5.1)
2
2
~~~

(جربتها على فولدر تجربة بدل [[$env:TEMP]] عشان العدد يبقى معروف.)

**ليه:** [[@gci]] (بـ [[@]] مش [[$]]) بيفرد الـ hashtable: كل مفتاح بقى اسم parameter وقيمته قيمته. [[File = $true]] = [[-File]] (الـ switch بياخد [[$true]]). و [[ErrorAction]] الـ common parameters بتتفرد عادي.

**إمتى تستخدمه:** سطر أوامر طويل بيتقرا أسهل كـ hashtable (مفتاح في كل سطر)، وكمان تقدر تزوّد أو تشيل parameters بشروط قبل النداء (التمرين الجاي).

**الغلطة الشائعة:** [[Get-ChildItem $gci]] بـ [[$]]: هيبعت الـ hashtable نفسه كقيمة لـ [[-Path]].` },
            { lvl: 'تطبيق', t: R`function [[Copy-Safe]] بتاخد [[-Path]] و [[-Destination]] و [[-DryRun]]، وبتبني hashtable لـ [[Copy-Item]]، ولو [[-DryRun]] اتبعت تزوّد عليه [[WhatIf = $true]] قبل ما تبعته.`, done: R`مع [[-DryRun]] بيطبع سطر [[What if:]] و [[Test-Path]] على مكان النسخة بيرجّع [[False]]، ومن غيره الملف موجود هناك.`, sol: R`~~~powershell
function Copy-Safe {
    param([string]$Path, [string]$Destination, [switch]$DryRun)
    $p = @{ Path = $Path; Destination = $Destination }
    if ($DryRun) { $p.WhatIf = $true }
    Copy-Item @p
}
Copy-Safe -Path .\hello.ps1 -Destination .\copy1.ps1 -DryRun
Test-Path .\copy1.ps1
Copy-Safe -Path .\hello.ps1 -Destination .\copy1.ps1
Test-Path .\copy1.ps1
~~~

~~~text الناتج (7.7 و 5.1)
What if: Performing the operation "Copy File" on target "Item: C:\Users\student\lab\hello.ps1 Destination: C:\Users\student\lab\copy1.ps1".
False
True
~~~

**ليه splatting هنا:** الـ parameters بتتبني في الأول، و [[WhatIf]] بيتزوّد بس لو [[-DryRun]]. من غيره كنت هتكتب [[Copy-Item]] مرتين في [[if]] و [[else]] بنفس الـ parameters.

**[[$p.WhatIf = $true]]:** إضافة مفتاح لـ hashtable موجود بالنقطة. مفيد كمان لـ parameters اختيارية: [[if ($Filter) { $p.Filter = $Filter }]].

**بديل:** [[Copy-Item -Path $Path -Destination $Destination -WhatIf:$DryRun]] سطر واحد. splatting بيكسب لما فيه كذا parameter بشروط.` },
            { lvl: 'تحدي', t: R`function [[Get-MyFiles]] بـ [[CmdletBinding]] وفيها [[-Path]] و [[-Filter]]، وجسمها سطر واحد: [[Get-ChildItem @PSBoundParameters]] (hashtable بيعمله PowerShell لوحده فيه الـ parameters اللي اتبعتت بس).`, done: R`[[@(Get-MyFiles -Path . -Filter *.txt).Count]] بيساوي [[@(Get-ChildItem -Path . -Filter *.txt).Count]]، ولو مبعتّش [[-Filter]] بترجع كل الملفات، يعني الـ parameter اللي متبعتش مبيوصلش فاضي، مبيوصلش خالص.`, sol: R`~~~powershell
function Get-MyFiles { [CmdletBinding()] param([string]$Path, [string]$Filter) Get-ChildItem @PSBoundParameters }
@(Get-MyFiles -Path .\logs -Filter *.log).Count
@(Get-ChildItem -Path .\logs -Filter *.log).Count
@(Get-MyFiles -Path .\logs).Count
~~~

~~~text الناتج (7.7 و 5.1)
2
2
3
~~~

وعشان أشوف الـ hashtable نفسه:

~~~powershell
function Show-Bound { [CmdletBinding()] param([string]$Path, [string]$Filter) ($PSBoundParameters.Keys | Sort-Object) -join ',' }
Show-Bound -Path . -Filter x
Show-Bound -Path .
~~~

~~~text الناتج
Filter,Path
Path
~~~

**ليه بيشتغل:** [[$PSBoundParameters]] فيه **اللي اتبعت بس**. لما [[-Filter]] متبعتش مش موجود في الـ hashtable، فـ [[Get-ChildItem]] متبعتلوش [[-Filter '']] (اللي كان هيرجّع ولا حاجة). كده الفانكشن «غلاف» رفيع بيمرر اللي اتبعت زي ما هو.

**خلي بالك:** القيمة الافتراضية مش بتدخل [[$PSBoundParameters]]. لو كتبت [[[string]$Filter = '*.txt']] ومحدش بعته، [[Get-ChildItem]] مش هيشوفه. ولو الفانكشن فيها parameter مش موجود في [[Get-ChildItem]] (زي [[-DryRun]])، شيله الأول: [[$null = $PSBoundParameters.Remove('DryRun')]].` },
          ],
          flag: "script",
          deep: {
            why: "سكربتات الأتمتة فيها أوامر بـ ٦ و ٧ parameters، بعضها بيتغيّر حسب الظروف (Recurse لو الفولدر كبير، Credential لو سيرفر). من غير splatting هتكتب نفس الأمر الطويل في كذا مكان، أو هتستخدم backtick في آخر كل سطر وأي مسافة زيادة تبوّظ الدنيا.",
            how: R`[[@name]] بيفرد الـ hashtable: كل مفتاح بيبقى [[-مفتاح قيمة]]. وتقدر تخلط: [[Copy-Item @copy -WhatIf]] (الـ splat وبعده parameter عادي).

مع array بيفرد بالترتيب: [[git @gitArgs]] زي ما تكون كتبت [[git log --oneline -n 3]]. وده مفيد جدًا مع البرامج الخارجية اللي arguments بتاعتها مش PowerShell (درس [[& (call operator)]]).

[[$PSBoundParameters]] جوه فانكشن أو سكربت فيه الـ parameters اللي اتبعتتله فعلًا، فتقدر تعدّيهم لأمر تاني: [[Get-ChildItem @PSBoundParameters]]. ولو عايز تشيل واحد قبلها: [[$PSBoundParameters.Remove("Name") | Out-Null]].

الـ backtick: لازم يبقى آخر حرف في السطر بالظبط. أي مسافة بعده بتحوّله لـ escape للمسافة، والسطر يخلص هنا. ومش محتاجه بعد [[|]] ولا بعد [[,]] ولا بعد [[{]] أو [[(]]: السطر بيكمّل لوحده. فالأحسن في pipeline طويل تخلّي [[|]] في آخر كل سطر.`,
            when: "أي أمر فيه أكتر من ٣ أو ٤ parameters، أو parameters بتتغيّر بشرط، أو بتعدّي نفس الـ parameters لأكتر من أمر.",
            mistakes: R`تكتب [[Copy-Item $copy]] بالدولار: PowerShell بيبعت الـ hashtable كله كقيمة لأول parameter (Path) فيطلع error غريب. أو تكتب اسم المفتاح بشرطة [["-Path" = ...]]. أو تكتب اسم parameter غلط في الـ hashtable فيطلع [[A parameter cannot be found that matches parameter name]]. أو backtick وبعده مسافة.`
          },
          teach: R`## الفكرة: الـ parameters في hashtable، والأمر ياخدهم بـ [[@]]

بدل [[Copy-Item -Path .\src -Destination .\src_copy -Recurse -Force]] في سطر طويل، بتحط كل parameter كمفتاح وقيمة في hashtable، وتبعته بـ [[@]]. المثال فيه ٣ أشكال: hashtable كامل، و hashtable بيتبني بشرط، و array لبرنامج خارجي، وفي الآخر البديل القديم (الـ backtick). اتجرّب في PowerShell 7.6 و 5.1 في فولدر فيه [[src\a.txt]] و [[src\sub\b.txt]] وريبو git فيه ٣ commits.

---

## ١. hashtable كامل

~~~powershell
$copy = @{
    Path        = ".\src"
    Destination = ".\src_copy"
    Recurse     = $true
    Force       = $true
}
Copy-Item @copy
~~~

### الـ hashtable

[[@{ }]] على كذا سطر، فمش محتاج [[;]] بين العناصر: كل سطر عنصر. والمسافات قبل [[=]] للترتيب بس.

| المفتاح | بيبقى | ليه كده |
|---|---|---|
| [[Path = ".\src"]] | [[-Path .\src]] | المفتاح اسم الـ parameter **من غير شرطة** |
| [[Destination = ".\src_copy"]] | [[-Destination .\src_copy]] | |
| [[Recurse = $true]] | [[-Recurse]] | الـ switch بيتكتب [[$true]] |
| [[Force = $true]] | [[-Force]] | |

### [[Copy-Item @copy]]

الـ [[@]] بدل [[$]] معناها «افرد الـ hashtable ده parameters». فالسطر ده بالظبط زي ما تكون كتبت الأمر الطويل. ومبيطبعش حاجة، بس [[src_copy]] اتعمل وجواه [[a.txt]] و [[sub\b.txt]].

ولو كتبت [[$copy]] بالدولار، الـ hashtable كله اتبعت كقيمة واحدة لأول parameter (Path):

~~~text الناتج من Copy-Item $copy
Copy-Item: Cannot find path '...\System.Collections.Hashtable' because it does not exist.
~~~

---

## ٢. تبني الـ parameters بشرط

~~~powershell
$params = @{ Path = "."; File = $true }
$deep = $true
if ($deep) { $params.Recurse = $true }
(Get-ChildItem @params).Count
~~~

~~~text الناتج
6
~~~

1. [[$params]] فيه [[Path]] و [[File]] (على سطر واحد، فـ [[;]] بينهم).
2. [[$deep]] شرط (ثابت هنا عشان المثال).
3. لو صح، [[$params.Recurse = $true]] بيضيف مفتاح جديد.
4. [[Get-ChildItem @params]] بقى [[Get-ChildItem -Path . -File -Recurse]]، و [[( ).Count]] عدد الملفات.

ليه 6؟ الفولدر واللي تحته فيه: [[sp.ps1]] (السكربت) و [[README.md]] و [[src\a.txt]] و [[src\sub\b.txt]] ونسختهم في [[src_copy]]. والـ [[.git]] مستخبي فمش بيتعد.

الفايدة: من غير splatting كنت هتكتب الأمر مرتين، مرة في [[if]] ومرة في [[else]].

---

## ٣. array لبرنامج خارجي

~~~powershell
$gitArgs = @("log", "--oneline", "-n", "3")
git @gitArgs
~~~

~~~text الناتج
d30a92a Fix typo
5322f80 Add readme
0e8c1cf Add src
~~~

مع array، [[@]] بيبعت كل عنصر argument لوحده بالترتيب، فده زي [[git log --oneline -n 3]] بالظبط: [[--oneline]] كل commit في سطر، و [[-n 3]] آخر ٣ بس. (الأرقام اللي على الشمال بتختلف من ريبو للتاني.)

---

## ٤. البديل القديم: backtick في آخر السطر

~~~powershell
Get-ChildItem -Path . $__bt
    -Filter *.txt $__bt
    -Recurse
~~~

الـ backtick في **آخر** السطر معناه «الأمر مكمّل تحت». فدول ٣ سطور بس أمر واحد: هات ملفات .txt في الفولدر واللي تحته. طبع [[a.txt]] و [[b.txt]] من [[src]] ومن [[src_copy]].

المشكلة: لازم يبقى **آخر حرف** بالظبط. جربت أحط مسافة واحدة بعده:

~~~text الناتج
-Recurse: The term '-Recurse' is not recognized as a name of a cmdlet, function, script file, or executable program.
~~~

السطر الأول اتنفذ لوحده من غير [[-Recurse]]، والسطر التاني اتنفذ كأنه أمر اسمه [[-Recurse]]. والمسافة دي مش باينة في أي محرر، عشان كده splatting أأمن.

---

## ٥. الـ solCode: [[Compress-Archive]] بـ splatting

~~~powershell
$zip = @{
    Path            = ".\src\*"
    DestinationPath = ".\src.zip"
    Force           = $true
}
Compress-Archive @zip
Get-Item .\src.zip | Select-Object Name, Length
~~~

~~~text الناتج
Name   : src.zip
Length : 216
~~~

- [[".\src\*"]] بالنجمة: محتوى src، مش الفولدر نفسه.
- [[Force = $true]] لو الـ zip موجود اكتب فوقه.
- [[Length]] حجم الـ zip بالـ byte (طلع 216 في الاتنين).

---

## الخلاصة

| عايز | اكتب |
|---|---|
| parameters في hashtable | [[@{ Path = "."; Recurse = $true }]] (من غير شرطة، والـ switch بـ [[$true]]) |
| ابعتهم | [[Command @name]] (بالـ [[@]] مش [[$]]) |
| زوّد واحد بشرط | [[$name.Key = value]] قبل الأمر |
| arguments لبرنامج خارجي | array: [[git @gitArgs]] |
| أمر طويل من غير splatting | backtick آخر حرف في السطر، أو اكسر بعد [[|]] |`,
          lines: [
            R`بيبدأ hashtable فيها parameters الـ [[Copy-Item]]: كل مفتاح هو اسم parameter من غير الشَرطة، والقيمة هي قيمته. الفايدة إن الأمر الطويل يبقى مقري ومتقسّم سطور من غير backtick.`,
            R`[[Path]] = المصدر اللي هيتنسخ، يعني فولدر [[src]] اللي جنبك. بالظبط زي [[-Path .\src]].`,
            R`[[Destination]] = المكان اللي النسخة هتروحله، زي [[-Destination .\src_copy]]. خلي بالك: لو [[src_copy]] موجود من تشغيلة قبل كده، النسخة التانية بتتحط جواه ([[src_copy\src]]) مش فوقه.`,
            R`[[Recurse]] من نوع switch، فقيمته في الـ hashtable [[$true]]: زي ما تكون كتبت [[-Recurse]]، يعني انسخ الفولدر بكل اللي جواه.`,
            R`[[Force]] switch برضه بـ [[$true]]، زي [[-Force]]: بيسمح بالنسخ فوق ملفات مينفعش تتغيّر عادي، زي ملف read-only في المكان اللي رايحله.`,
            R`بيقفل الـ hashtable.`,
            R`الـ [[@]] بدل [[$]] قبل اسم المتغير هي اللي بتعمل splatting: كل مفتاح بيتفرد [[-مفتاح قيمة]]، فده زي ما تكون كتبت [[-Path .\src -Destination .\src_copy -Recurse -Force]]. لو كتبت [[$copy]] بالدولار، الـ hashtable كلها هتتبعت كقيمة واحدة وده غلط.`,
            R`hashtable تانية في سطر واحد، والـ [[;]] بتفصل بين العناصر: [[Path = "."]] الفولدر الحالي، و [[File = $true]] يعني [[-File]] (ملفات بس).`,
            R`متغير شرط، هنا ثابت [[$true]] عشان المثال، وفي الحقيقة ممكن يبقى جاي من parameter أو من اختيار اليوزر.`,
            R`بيضيف مفتاح جديد للـ hashtable بشرط: لو [[$deep]] صح، الأمر هياخد [[-Recurse]] كمان. دي الميزة اللي مش هتعرف تعملها بسهولة لو كاتب الأمر سطر واحد.`,
            R`بيفرد الـ hashtable للـ [[Get-ChildItem]]، والأقواس حواليه بتخليه يتنفذ الأول، وبعدين [[.Count]] بتعد الملفات اللي رجعت.`,
            R`array فيها arguments لبرنامج خارجي (git): كل عنصر نص لوحده. مع البرامج الخارجية بنستخدم array مش hashtable، لأنهم مش بيفهموا شكل [[-اسم قيمة]] بتاع PowerShell.`,
            R`الـ [[@]] على array بيفرد العناصر بالترتيب، كل واحد كـ argument منفصل، فده زي [[git log --oneline -n 3]] بالظبط. مفيد لما الـ arguments بتتبني بشروط.`,
            R`الشكل التاني لتقسيم أمر طويل: backtick في آخر السطر معناه «الأمر مكمّل في السطر اللي تحت». لازم يبقى آخر حرف بالظبط؛ لو بعده مسافة واحدة السطر بيخلص هنا والباقي هيتنفذ كأمر لوحده.`,
            R`تكملة نفس الأمر: [[-Filter *.txt]] (ملفات .txt بس)، وفي آخره backtick تاني لأن لسه فيه سطر.`,
            R`آخر سطر في الأمر، ومن غير backtick عشان الأمر يخلص هنا: [[-Recurse]] يعني دوّر في الفولدرات اللي جوه كمان.`
          ],
          sol: R`المثال اتجرب في PowerShell 7.6 و 5.1 في فولدر فيه [[src\a.txt]] و [[src\sub\b.txt]] وريبو git: [[Copy-Item @copy]] عمل [[src_copy]] بالملفين، و [[(Get-ChildItem @params).Count]] طبع عدد الملفات في الفولدر واللي تحته، و [[git @gitArgs]] طبع آخر 3 commits، وآخر أمر طبع ملفات txt.

الحل في الـ solCode: [[Compress-Archive @zip]] عمل [[src.zip]]. ولما كتبت [[Copy-Item $copy]] بدل [[@copy]] طلع error [[Cannot find path '...\System.Collections.Hashtable' because it does not exist.]]، لأن الـ hashtable كله اتبعت كأنه Path. ولما حطيت مسافة بعد الـ backtick، الأمر اتنفذ من غير [[-Recurse]]، والسطر اللي تحته طلع [[The term '-Recurse' is not recognized]].`,
          solCode: R`$zip = @{
    Path            = ".\src\*"
    DestinationPath = ".\src.zip"
    Force           = $true
}
Compress-Archive @zip
Get-Item .\src.zip | Select-Object Name, Length`
        },
        {
          cmd: "pipeline function",
          title: "فانكشن بتستقبل من الـ pipe: begin و process و end",
          desc: R`الفانكشن العادية بتاخد قيمها كـ parameters. عشان تستقبل objects من [[|]] زي الأوامر الأصلية ([[Get-ChildItem | Get-FileReport]])، محتاج حاجتين. الأولى: تعلّم على parameter إنه بيستقبل من الـ pipe بـ [[[Parameter(ValueFromPipeline)]]]، فكل object جاي بيتحط فيه. والتانية: الكود يتقسم ٣ بلوكات: [[begin { }]] بيتنفذ مرة واحدة قبل أول object (تجهيز، زي تصفير عدّاد)، و [[process { }]] بيتنفذ مرة لكل object جاي، و [[end { }]] مرة واحدة بعد آخر واحد (ملخص).

النوع [[[System.IO.FileInfo]]] معناه «ملف» بالظبط، فلو حد بعت فولدر الفانكشن هترفضه ([[The input object cannot be bound to any parameters for the command...]]). بس خلي بالك: النص بيتحوّل لوحده لـ FileInfo بالاسم ده حتى لو مفيش ملف بالاسم ده ([["abc" | Get-FileReport]] طلّعت صف abc بحجم 0)، فلو ممكن يوصلك نصوص اتأكد بـ [[Test-Path]]. وجوه process، كل [[[PSCustomObject]]] بيطلع على طول للي بعدها في الـ pipe، من غير ما يستنى الباقي، وده بيوفّر رام مع آلاف الملفات.

لو نسيت [[process]] وكتبت الكود من غير بلوكات، هيتنفذ مرة واحدة على آخر object بس، ودي أشهر غلطة. ونفس الفانكشن تقدر تناديها عادي من غير pipe: [[Get-FileReport -File (Get-Item .\notes.txt)]]. المقابل في bash إنك تكتب [[while read line]] جوه سكربت.`,
          example: R`function Get-FileReport {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory, ValueFromPipeline)]
        [System.IO.FileInfo]$File
    )
    begin   { $total = 0 }
    process {
        $total += $File.Length
        [PSCustomObject]@{ Name = $File.Name; KB = [math]::Round($File.Length / 1KB, 1) }
    }
    end     { Write-Verbose "Total: $([math]::Round($total / 1MB, 2)) MB" }
}

Get-ChildItem -File | Get-FileReport -Verbose
Get-FileReport -File (Get-Item .\notes.txt)`,
          try: R`شيل كلمة [[process]] والأقواس بتاعتها (خلّي الكود اللي جواها لوحده) وشغّل [[Get-ChildItem -File | Get-FileReport]] تاني، وعدّ الصفوف.`,
          practice: [
            { lvl: 'سريع', t: R`function [[Add-Prefix]] فيها parameter عليه [[ValueFromPipeline]] وبلوك [[process]] بيطبع [[> ]] قبل السطر، وجرّب [['a', 'b' | Add-Prefix]].`, done: R`بيطبع سطرين: [[> a]] و [[> b]]. ولو شلت [[process]] والأقواس بيطبع [[> b]] بس (آخر واحد).`, sol: R`~~~powershell
function Add-Prefix { param([Parameter(ValueFromPipeline)][string]$Line) process { "> $Line" } }
'a', 'b' | Add-Prefix
function Add-PrefixNoProcess { param([Parameter(ValueFromPipeline)][string]$Line) "> $Line" }
'a', 'b' | Add-PrefixNoProcess
~~~

~~~text الناتج (7.7 و 5.1)
> a
> b
> b
~~~

**ليه:** [[ValueFromPipeline]] بيقول «العنصر اللي جاي من الـ pipe يتحط هنا». وبلوك [[process { }]] بيتشغّل **مرة لكل عنصر**، فطبع سطرين.

**من غير [[process]]:** جسم الفانكشن كله بيتعامل كأنه [[end { }]]، اللي بيتشغّل مرة واحدة بعد ما الـ pipe يخلص، و [[$Line]] ساعتها فيه آخر عنصر وصل بس ([[b]]). ده من أشهر الباجات: الفانكشن «شغّالة» على عنصر واحد وبتضيّع الباقي من غير error.` },
            { lvl: 'تطبيق', t: R`function [[Measure-Lines]] بتستقبل ملفات من الـ pipe (النوع [[System.IO.FileInfo]]) وبتطلّع لكل ملف Name وعدد سطوره، وفي [[end]] تطبع المجموع.`, done: R`[[Get-ChildItem *.ps1 | Measure-Lines]] بيطلّع صف لكل ملف، والمجموع اللي في الآخر بيساوي [[(Get-ChildItem *.ps1 | Get-Content).Count]].`, sol: R`~~~powershell
function Measure-Lines {
    param([Parameter(ValueFromPipeline)][System.IO.FileInfo]$File)
    begin { $total = 0 }
    process {
        $n = @(Get-Content $File.FullName).Count
        $total += $n
        [pscustomobject]@{ Name = $File.Name; Lines = $n }
    }
    end { Write-Host "Total: $total" }
}
Get-ChildItem s1.ps1, s2.ps1 | Measure-Lines
(Get-ChildItem s1.ps1, s2.ps1 | Get-Content).Count
~~~

~~~text الناتج (s1.ps1 فيه ٣ سطور و s2.ps1 فيه سطرين؛ 7.7 و 5.1)
Total: 5

Name   Lines
----   -----
s1.ps1     3
s2.ps1     2

5
~~~

**التلات بلوكات:** [[begin]] مرة قبل أول عنصر (تصفير العدّاد)، و [[process]] لكل ملف (يحسب ويطلّع صف)، و [[end]] مرة بعد آخر عنصر (المجموع).

**ليه [[Total]] ظهر فوق الجدول:** [[Write-Host]] بيطبع على طول، والجدول بيستنى شوية objects يحسب منهم عرض الأعمدة. الترتيب الحقيقي صح (الصفوف اتطلعت الأول).

**[[@(...)]] حوالين [[Get-Content]]:** ملف فيه سطر واحد [[Get-Content]] بيرجّع نص مش لستة، و [[.Count]] على نص في 5.1 مش مضمون. [[@()]] بيخليه لستة دايمًا.

**ليه المجموع بـ [[Write-Host]]:** عشان الناتج الحقيقي يفضل صفوف بنفس الشكل، فـ [[| Export-Csv]] يشتغل من غير سطر غريب في الآخر.` },
            { lvl: 'تحدي', t: R`function فيها parameterين Name و Length عليهم [[ValueFromPipelineByPropertyName]]، وابعتلها مرة [[Get-ChildItem -File]] ومرة [[Import-Csv]] لملف فيه عمودين Name و Length.`, done: R`الاتنين بيطبعوا نفس الشكل ([[a.txt=3]] مثلًا)، يعني الـ function بتمسك أي object فيه خصايص بالأسامي دي، مش نوع معيّن، وعمود Length اللي جاي نص من الـ CSV بيتحوّل رقم لوحده.`, sol: R`~~~powershell
function Show-NameLength {
    param(
        [Parameter(ValueFromPipelineByPropertyName)][string]$Name,
        [Parameter(ValueFromPipelineByPropertyName)][long]$Length
    )
    process { "$Name=$Length" }
}
Get-ChildItem pf -File | Show-NameLength
Import-Csv pf.csv | Show-NameLength
(Import-Csv pf.csv)[0].Length.GetType().Name
~~~

~~~text pf.csv
Name,Length
a.txt,1
bb.txt,3
~~~

~~~text الناتج (a.txt حجمه 1 byte و bb.txt حجمه 3؛ 7.7 و 5.1)
a.txt=1
bb.txt=3
a.txt=1
bb.txt=3
String
~~~

**ليه:** [[ValueFromPipelineByPropertyName]] = «لو العنصر اللي جاي فيه خاصية اسمها زي الـ parameter، خد قيمتها». ملفات [[Get-ChildItem]] فيها Name و Length، وصفوف [[Import-Csv]] فيها أعمدة Name و Length، فالاتنين اشتغلوا. الفانكشن مش بتهتم بالنوع، بتهتم بالأسامي.

**التحويل لوحده:** [[Length]] من الـ CSV نص ([[String]])، و [[[long]$Length]] حوّله رقم وقت الربط. لو حد كتب [[abc]] في العمود، الربط هيفشل للصف ده برسالة واضحة.` },
          ],
          flag: "script",
          deep: {
            why: R`عملت فانكشن مفيدة، وعايز تستخدمها زي باقي أوامر PowerShell: [[Get-ChildItem | Where-Object ... | Get-FileReport | Export-Csv]]. من غير process، الفانكشن بتشوف آخر عنصر بس أو كل الـ objects لستة واحدة، فالـ pipeline يبوظ.`,
            how: R`[[ValueFromPipeline]]: الـ object نفسه بيتحط في الـ parameter. لازم النوع يناسب، أو تخليه من غير نوع.

[[ValueFromPipelineByPropertyName]]: بدل الـ object كله، PowerShell بياخد خاصية اسمها زي اسم الـ parameter. فلو الـ parameter اسمه [[$Name]]، أي object فيه خاصية Name هيوصل اسمه بس. ده اللي بيخلي [[Import-Csv servers.csv | Test-Server]] يشتغل لو الـ CSV فيه عمود اسمه زي الـ parameter.

الـ begin والـ end اختياريين، و process هو المهم. المتغيرات اللي بتتعمل في begin بتفضل موجودة في process و end (زي [[$total]]).

ليه [[Write-Verbose]] في end ظهرت قبل الجدول؟ لأن عرض الجدول بيستنى شوية objects عشان يحسب عرض الأعمدة، فرسايل زي Verbose و Write-Host بتسبقه على الشاشة. الترتيب الحقيقي للتنفيذ مظبوط.

[[$input]] متغير أوتوماتيك فيه كل اللي جاي من الـ pipe لو عايز تاخدهم مرة واحدة في end، بس process أوضح وأوفر.`,
            when: "أي فانكشن هتشتغل على لستة حاجات (ملفات، سيرفرات، يوزرز من CSV) وعايز تركّبها في pipeline مع Where-Object و Sort-Object و Export-Csv.",
            mistakes: R`تكتب الكود من غير process فتشتغل على آخر عنصر بس. أو تعمل [[$results += ...]] جوه process وترجّعهم في end، فتضيّع ميزة الـ streaming وتبطّأ. أو تحط النوع [[[string]]] لـ parameter بيستقبل ملفات، فـ PowerShell يحوّل كل ملف لنص وتضيع باقي خصايصه، والنص نفسه بيختلف: في 7 المسار الكامل، وفي 5.1 الاسم بس (جربتها). أو تحط [[Mandatory]] ومتتعاملش مع الحالة اللي حد ينادي الفانكشن من غير pipe.`
          },
          teach: R`## الفكرة: فانكشن بتستلم من [[|]] واحد واحد

[[Get-FileReport]] بتستلم ملفات من الـ pipe، وتطلّع لكل ملف صف فيه اسمه وحجمه بالكيلو، وفي الآخر تقول المجموع. اتجرّب في PowerShell 7.6 و 5.1 في فولدر فيه ٣ ملفات: [[big.bin]] (3 ميجا) و [[notes.txt]] و [[small.txt]].

---

## ١. التعريف و [[[CmdletBinding()]]]

~~~powershell
function Get-FileReport {
    [CmdletBinding()]
~~~

فانكشن باسم Verb-Noun، و [[[CmdletBinding()]]] بيخليها تاخد [[-Verbose]] زي أي أمر (درس [CmdletBinding()])، عشان رسالة المجموع في الآخر.

---

## ٢. الـ parameter اللي بيستلم من الـ pipe

~~~powershell
    param(
        [Parameter(Mandatory, ValueFromPipeline)]
        [System.IO.FileInfo]$File
    )
~~~

| الحتة | معناها |
|---|---|
| [[Mandatory]] | إجباري |
| [[ValueFromPipeline]] | أي object جاي من [[|]] يتحط هنا. ده اللي بيخلي الفانكشن تتحط بعد pipe |
| [[[System.IO.FileInfo]]] | النوع: «ملف» بالظبط. ده نفس النوع اللي [[Get-ChildItem]] بيرجّعه للملفات |
| [[$File]] | الاسم |

ولأن النوع ملف، لو بعتلها فولدر بترفضه:

~~~text الناتج من Get-Item .\sub | Get-FileReport (في 7)
Get-FileReport: The input object cannot be bound to any parameters for the command either because the command does not take pipeline input or the input and its properties do not match any of the parameters that take pipeline input.
~~~

---

## ٣. التلات بلوكات: [[begin]] و [[process]] و [[end]]

~~~powershell
    begin   { $total = 0 }
    process {
        $total += $File.Length
        [PSCustomObject]@{ Name = $File.Name; KB = [math]::Round($File.Length / 1KB, 1) }
    }
    end     { Write-Verbose "Total: $([math]::Round($total / 1MB, 2)) MB" }
~~~

ترتيب التنفيذ لما ٣ ملفات يعدّوا في الـ pipe:

~~~text الترتيب
begin                         مرة واحدة:  total = 0
process   (big.bin)           total = 3145728       وطلّع صف
process   (notes.txt)         total = 3147230       وطلّع صف
process   (small.txt)         total = 3149278       وطلّع صف
end                           مرة واحدة:  اطبع المجموع
~~~

### جوه [[process]]

- [[$total += $File.Length]]: زوّد حجم الملف ده (بالـ byte) على المجموع.
- [[[PSCustomObject]@{ ... }]] صف بخاصيتين: [[Name]] اسم الملف، و [[KB]] الحجم بالكيلو. [[1KB]] = 1024، و [[[math]::Round(..., 1)]] رقم واحد بعد العلامة.
- الصف مش متخزن، فبيطلع output **على طول** للي بعد الفانكشن في الـ pipe، من غير ما يستنى باقي الملفات.

### جوه [[end]]

[[$total / 1MB]] المجموع بالميجا: 3149278 / 1048576 = 3.003...، و [[Round(..., 2)]] خلاها [[3]]. و [[Write-Verbose]] فمش هتظهر غير مع [[-Verbose]].

---

## ٤. النداء من pipe

~~~powershell
Get-ChildItem -File | Get-FileReport -Verbose
~~~

~~~text الناتج (PowerShell 7)
VERBOSE: Total: 3 MB
Name           KB
----           --
big.bin   3072.00
notes.txt    1.50
small.txt    2.00
~~~

- 3072 = 3 ميجا × 1024. و [[notes.txt]] حجمه 1502 byte = 1.5 كيلو تقريبًا.
- 5.1 عرض الأرقام [[3072]] و [[1.5]] و [[2]] من غير الأصفار، نفس القيم.
- رسالة [[VERBOSE]] ظهرت **فوق** الجدول مع إن [[end]] اتنفذ في الآخر. ده من العرض: الجدول بيستنى شوية صفوف يحسب عرض الأعمدة، والرسايل بتسبقه على الشاشة.

---

## ٥. النداء العادي

~~~powershell
Get-FileReport -File (Get-Item .\notes.txt)
~~~

~~~text الناتج
notes.txt    1.50
~~~

[[(Get-Item .\notes.txt)]] بيجيب الملف الأول، وبيتبعت لـ [[-File]] مباشرة. والبلوكات التلاتة اتنفذت مرة واحدة كل واحد.

---

## ٦. الـ try: من غير [[process]]

شلت كلمة [[process]] وسبت السطرين بتوعها بره أي بلوك:

~~~text الناتج
Name        KB
----        --
small.txt 2.00
~~~

صف واحد بس، لآخر ملف. الكود اللي بره البلوكات بيتعامل كأنه [[end]]: بيتنفذ مرة واحدة بعد ما كل الملفات عدّت، و [[$File]] ساعتها شايل آخر واحد.

---

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[ValueFromPipeline]] | الـ parameter بيستلم كل object جاي من [[|]] |
| النوع ([[[System.IO.FileInfo]]]) | بيرفض أي حاجة مش من النوع ده |
| [[begin { }]] | مرة قبل الأول: تجهيز |
| [[process { }]] | مرة لكل object، وده المهم |
| [[end { }]] | مرة بعد الآخر: ملخص |`,
          lines: [
            R`بداية الفانكشن. الاسم على شكل Verb-Noun (فعل-اسم) زي باقي أوامر PowerShell، والفعل من القايمة المعتمدة ([[Get-Verb]] بيعرضها)، عشان اللي يستخدمها يعرف من اسمها هي بتعمل إيه.`,
            R`بيخليها advanced function: تاخد [[-Verbose]] و [[-ErrorAction]] زي أي cmdlet، ويخلي [[Write-Verbose]] اللي تحت يشتغل لما حد يكتب [[-Verbose]].`,
            R`بداية بلوك الـ parameters بتاع الفانكشن، نفس شكل [[param()]] في السكربت.`,
            R`[[Mandatory]] يعني لازم يوصلها ملف. و [[ValueFromPipeline]] يعني كل object جاي في الـ pipe بيتحط في الـ parameter اللي تحته، فتقدر تكتب [[Get-ChildItem | Get-FileReport]].`,
            R`نوع الـ parameter FileInfo (ملف). فلو حد بعتلها فولدر من الـ pipe هترفضه بـ error «cannot be bound» بدل ما تحسب حجم غلط. وجوه الفانكشن [[$File]] هو الملف الحالي.`,
            R`بيقفل بلوك الـ parameters.`,
            R`[[begin]] بيتنفذ مرة واحدة قبل ما أول object يوصل: هنا بيصفّر العدّاد [[$total]] اللي هنجمع فيه الأحجام.`,
            R`[[process]] بيتنفذ مرة لكل object جاي من الـ pipe، و [[$File]] فيه الملف الحالي. من غير بلوك process، الفانكشن كانت هتشوف آخر ملف بس.`,
            R`بيزوّد حجم الملف الحالي (بالبايت) على المجموع، والمتغير ده اتعمل في [[begin]] وفاضل موجود هنا.`,
            R`بيطلّع object فيه اسم الملف وحجمه بالكيلوبايت: [[1KB]] ثابت جاهز في PowerShell قيمته 1024، و [[Round(..., 1)]] بتاعة كلاس math في .NET بتقرّب لرقم واحد بعد العلامة. الـ object ده بيروح للأمر اللي بعدها في الـ pipe على طول، من غير ما يستنى باقي الملفات.`,
            R`بيقفل بلوك [[process]].`,
            R`[[end]] بيتنفذ مرة واحدة بعد آخر object: بيطبع المجموع بالميجا ([[1MB]] = 1048576) كرسالة Verbose، فبتظهر بس مع [[-Verbose]] ومش بتدخل في الداتا اللي طالعة.`,
            R`بيقفل الفانكشن.`,
            R`استخدام في pipeline: [[Get-ChildItem -File]] بيطلّع ملفات بس (عشان الفولدرات هتترفض)، وكل ملف بيعدّي على [[process]]، و [[-Verbose]] بتظهّر سطر المجموع في الآخر.`,
            R`أو من غير pipe، بالـ parameter مباشرة: [[Get-Item]] بيجيب الملف كـ FileInfo، والأقواس بتخليه يتنفذ الأول. هنا [[process]] بيتنفذ مرة واحدة.`
          ],
          sol: R`جربته في PowerShell 7.6 و 5.1 في فولدر فيه ملف 3 ميجا وملفين صغيرين (منهم notes.txt): طلع جدول Name و KB بصف لكل ملف ([[big.bin 3072]] و [[small.txt 2]]...)، وفوقه [[VERBOSE: Total: 3 MB]] (ظهر قبل الجدول لأن الجدول بيستنى يحسب عرض الأعمدة)، وفي الآخر صف notes.txt تاني للنداء التاني. (7 بيعرض عمود KB بـ [[3072.00]] و 5.1 بـ [[3072]]، نفس الرقم بس العرض مختلف.)

لما شلت [[process]]: الجدول طلع صف واحد بس، لآخر ملف في اللستة. لأن الكود اللي بره البلوكات بيتعامل كأنه end، فبيتنفذ مرة واحدة بعد ما كل الملفات عدّت، و [[$File]] ساعتها شايل آخر واحد. رجّع process.`
        },
        {
          cmd: "Import-Module و dot-sourcing",
          title: "قسّم الكود على ملفات: .psm1 و النقطة",
          desc: R`لما يبقى عندك فانكشنز بتستخدمها في كذا سكربت (لوج، تاريخ، تحقق)، متنسخهاش في كل ملف. فيه طريقتين تشاركها:

الموديول: ملف امتداده [[.psm1]] فيه فانكشنز، و [[Export-ModuleMember -Function ...]] في آخره بيحدد مين يبان بره (الباقي داخلي زي [[Get-Secret]] هنا). السكربت بيحمّله بـ [[Import-Module المسار]]، و [[-Force]] بتعيد تحميله لو عدّلت الملف (من غيرها PowerShell بيستخدم النسخة اللي اتحمّلت قبل كده في الجلسة). و [[Get-Command -Module MyTools]] بيوريك الفانكشنز اللي ظاهرة.

الـ dot-sourcing: نقطة ومسافة قبل مسار ملف [[.ps1]]: [[. "$PSScriptRoot\tools\helpers.ps1"]]. معناها «شغّل الملف ده جوايا كأنه مكتوب هنا»، فكل متغير وفانكشن فيه بيفضل موجود بعد ما يخلص. من غير النقطة (أو بـ [[&]]) الملف بيشتغل في scope لوحده وكل اللي عمله بيختفي. ده نفس [[source]] أو [[.]] في bash، ونفس اللي بتعمله مع [[. $PROFILE]]. و [[$PSScriptRoot]] عشان المسار يتحسب من فولدر السكربت مش من مكان الترمنال (درس $PSScriptRoot).

القاعدة: موديول لما الكود هيتشارك بين مشاريع أو أشخاص، و dot-source لملف helpers جوه نفس المشروع.`,
          example: R`# tools\MyTools.psm1
function Get-Stamp { Get-Date -Format "yyyy-MM-dd_HH-mm" }
function Write-Log { param([string]$Message) "[$(Get-Stamp)] $Message" }
function Get-Secret { "internal" }
Export-ModuleMember -Function Get-Stamp, Write-Log

# tools\helpers.ps1
$AppName = "shop"
function Get-AppName { $AppName }

# backup.ps1
Import-Module "$PSScriptRoot\tools\MyTools.psm1" -Force
Write-Log "Backup started"
Get-Command -Module MyTools
. "$PSScriptRoot\tools\helpers.ps1"
Get-AppName`,
          try: R`اعمل الـ ٣ ملفات وشغّل backup.ps1. وبعدين من الترمنال جرّب [[Get-Secret]] بعد Import-Module، وجرّب [[& .\tools\helpers.ps1]] من غير نقطة وبعدها [[Get-AppName]].`,
          practice: [
            { lvl: 'سريع', t: R`موديول [[Greet.psm1]] فيه [[Get-Greeting]]، و [[Import-Module .\Greet.psm1]]، وبعدين [[Get-Command -Module Greet]]، وبعدين [[Remove-Module Greet]] ونادي الفانكشن.`, done: R`[[Get-Command]] بيطلّع [[Get-Greeting]]، وبعد [[Remove-Module]] النداء بيطلّع [[is not recognized]].`, sol: R`~~~powershell Greet.psm1
function Get-Greeting { "Hello from module v1" }
~~~

~~~powershell
Import-Module .\Greet.psm1
(Get-Command -Module Greet).Name
Get-Greeting
Remove-Module Greet
Get-Greeting
~~~

~~~text الناتج (7.7)
Get-Greeting
Hello from module v1
Get-Greeting: The term 'Get-Greeting' is not recognized as a name of a cmdlet, function, script file, or executable program.
~~~

5.1 نفس الحاجة ورسالته [[...is not recognized as the name of a cmdlet, function, script file, or operable program...]].

**ليه:** ملف [[.psm1]] = موديول، و [[Import-Module]] بيحمّله ويطلّع فانكشنزه في جلستك. اسم الموديول هو اسم الملف من غير الامتداد ([[Greet]])، فـ [[Get-Command -Module Greet]] بيلستة اللي جاي منه. و [[Remove-Module]] بيشيله وكل فانكشنزه معاه.

**الفرق عن [[. .\file.ps1]]:** الـ dot-sourcing بيرمي كل حاجة في جلستك ومفيش طريقة «تشيله». الموديول وحدة ليها اسم: تحمّلها وتشيلها وتعرف الفانكشن جاية منين.` },
            { lvl: 'تطبيق', t: R`وانت لسه في نفس الجلسة، غيّر الكلام اللي [[Get-Greeting]] بيطبعه في الملف، واعمل [[Import-Module .\Greet.psm1]] تاني من غير [[-Force]]، وبعدين بـ [[-Force]].`, done: R`من غير [[-Force]] لسه بيطبع الكلام القديم (الموديول متحمّل أصلًا فمبيتقريش تاني)، وبـ [[-Force]] بيطبع الجديد. اتجرب على 7.7 و 5.1.`, sol: R`~~~powershell
Import-Module .\Greet.psm1
Get-Greeting
Set-Content Greet.psm1 'function Get-Greeting { "Hello from module v2" }'
Import-Module .\Greet.psm1;        Get-Greeting
Import-Module .\Greet.psm1 -Force; Get-Greeting
~~~

~~~text الناتج (7.7 و 5.1)
Hello from module v1
Hello from module v1
Hello from module v2
~~~

**ليه:** [[Import-Module]] بيشوف إن الموديول [[Greet]] متحمّل أصلًا فبيعدّي من غير ما يقرا الملف، حتى لو الملف اتغيّر. [[-Force]] بيشيله ويحمّله من جديد.

**إمتى بيقابلك:** وانت بتطوّر موديول، تعدّل وتجرّب وتلاقي الكلام القديم وتفتكر التعديل مش شغّال. القاعدة: بعد أي تعديل [[Import-Module ... -Force]]، أو افتح نافذة جديدة.` },
            { lvl: 'تحدي', t: R`موديول فيه عدّاد خاص بيه: [[function Get-Next { $script:count++; $script:count }]]، ونادي [[Get-Next]] ٣ مرات، واطبع [[$count]] من بره، وبعدين [[Import-Module -Force]] ونادي تاني.`, done: R`النداءات بتطبع [[1]] و [[2]] و [[3]]: المتغير عايش جوه الموديول بين النداءات. و [[$count]] من بره فاضي، وبعد [[-Force]] العدّ بيرجع [[1]] لأن الموديول اتحمّل من الأول.`, sol: R`~~~powershell Counter.psm1
function Get-Next { $script:count++; $script:count }
~~~

~~~powershell
Import-Module .\Counter.psm1
Get-Next; Get-Next; Get-Next
"outside: [$count]"
Import-Module .\Counter.psm1 -Force
Get-Next
~~~

~~~text الناتج (7.7 و 5.1)
1
2
3
outside: []
1
~~~

**ليه:** كل موديول ليه scope خاص بيه (module scope)، و [[$script:count]] جوه الموديول عايش في الـ scope ده بين النداءات، فالعد كمّل 1 و 2 و 3. ومن برّه [[$count]] متغير تاني خالص (مش موجود)، فطبع فاضي.

**بعد [[-Force]]:** الموديول اتحمّل من الأول فالـ scope بتاعه اتعمل جديد والعدّاد رجع لصفر.

**ليه ده مفيد:** حالة خاصة بالموديول (cache أو اتصال أو عدّاد) من غير ما تلوّث متغيرات اليوزر ولا حد يغيّرها بالغلط.` },
          ],
          flag: "script",
          deep: {
            why: "أول ما يبقى عندك ٣ سكربتات كل واحد فيه نسخة من Write-Log، وتصلّح غلطة في واحدة وتنسى التانيين. الموديول بيخلي الكود المشترك في مكان واحد، وبيخبي الفانكشنز الداخلية عشان محدش يعتمد عليها.",
            how: R`[[Import-Module]] بمسار كامل بيحمّل الملف ده. ومن غير مسار ([[Import-Module MyTools]]) بيدوّر في الفولدرات اللي في [[$env:PSModulePath]]. فلو حطيت الموديول في فولدر بنفس اسمه جوه [[Documents\PowerShell\Modules\MyTools\MyTools.psm1]] (لـ PowerShell 7)، هيتحمّل لوحده أول ما تنادي أي فانكشن فيه (اسمها autoloading)، من أي سكربت.

من غير [[Export-ModuleMember]] كل الفانكشنز بتبان. ولو الموديول كبر، اعمله manifest ([[New-ModuleManifest]]) فيه النسخة والوصف والمتطلبات.

[[-Force]] مهمة وانت بتطوّر: PowerShell بيحمّل الموديول مرة واحدة في الجلسة، فتعديلاتك مش هتبان من غيرها. وللشيل: [[Remove-Module MyTools]].

الـ dot-source بيشغّل الملف في نفس الـ scope، فلو الملف فيه [[$ErrorActionPreference = "Stop"]] أو [[Set-Location]] هيأثر على السكربت اللي ناداه كمان. و [[&]] أو الاسم لوحده بيشغّله في scope جديد. ومن الترمنال: [[. .\helpers.ps1]] (نقطة، مسافة، نقطة، backslash) بيحمّل الفانكشنز في الجلسة.

الموديولات اللي نزلتها من النت (زي PSScriptAnalyzer) بتتسطب بـ [[Install-Module]] وبتروح في نفس الفولدرات دي.`,
            when: "فانكشن بتتكرر في أكتر من سكربت، أو سكربت واحد كبر وعايز تقسمه، أو أدوات شخصية عايزها متاحة في أي نافذة من غير ما تحطها كلها في $PROFILE.",
            mistakes: R`تعدّل الموديول ومتعملش [[-Force]] وتفضل تستغرب إن التعديل مش ظاهر. أو تكتب [[Import-Module .\tools\MyTools.psm1]] بمسار نسبي فيبوظ لما السكربت يتشغّل من مكان تاني. أو تنسى النقطة في الـ dot-source وتستغرب إن الفانكشنز مش موجودة. أو تسمّي فانكشن في الموديول باسم أمر أصلي فتغطي عليه.`
          },
          teach: R`## الفكرة: ٣ ملفات، وكل واحد بيتحمّل بطريقة

المثال مش ملف واحد، ده **٣ ملفات**، وكل تعليق [[#]] فوق كل جزء هو اسم الملف:

~~~text الملفات
backup.ps1             السكربت الأساسي
tools\MyTools.psm1     موديول: فانكشنز مشتركة
tools\helpers.ps1      ملف helpers بيتعمله dot-source
~~~

اعملهم كده وشغّل [[backup.ps1]]. اتجرّب في PowerShell 7.6 و 5.1، وشغّلته من [[C:\]] بالمسار الكامل عشان أتأكد إن المسارات شغالة من أي مكان.

---

## ١. الموديول: [[tools\MyTools.psm1]]

~~~powershell
function Get-Stamp { Get-Date -Format "yyyy-MM-dd_HH-mm" }
function Write-Log { param([string]$Message) "[$(Get-Stamp)] $Message" }
function Get-Secret { "internal" }
Export-ModuleMember -Function Get-Stamp, Write-Log
~~~

الامتداد [[.psm1]] (الـ m من module) معناه «ده موديول»: ملف فيه فانكشنز بيتحمّل بـ [[Import-Module]].

| السطر | بيعمل إيه |
|---|---|
| [[Get-Stamp]] | بترجع التاريخ والوقت كنص زي [[2026-10-06_09-39]] |
| [[Write-Log]] | بتاخد رسالة وترجعها وقبلها الوقت بين [[[ ]]]. و [[$(Get-Stamp)]] بتنادي اللي فوقها جوه النص |
| [[Get-Secret]] | فانكشن داخلية |
| [[Export-ModuleMember -Function ...]] | مين يبان بره الموديول: الاتنين دول بس |

---

## ٢. ملف الـ helpers: [[tools\helpers.ps1]]

~~~powershell
$AppName = "shop"
function Get-AppName { $AppName }
~~~

ملف [[.ps1]] عادي فيه متغير وفانكشن بترجعه. مش موديول، فمفيهوش Export.

---

## ٣. السكربت: [[backup.ps1]]

### [[Import-Module "$PSScriptRoot\tools\MyTools.psm1" -Force]]

~~~powershell
Import-Module "$PSScriptRoot\tools\MyTools.psm1" -Force
~~~

- [[Import-Module]] حمّل الموديول، فالفانكشنز اللي اتعملها Export تبقى متاحة.
- [[$PSScriptRoot]] الفولدر اللي فيه [[backup.ps1]] نفسه. فالمسار صح حتى لو شغّلته من [[C:\]] (درس $PSScriptRoot).
- [[-Force]] أعد التحميل لو كان اتحمّل قبل كده في نفس الجلسة، عشان تعديلاتك تبان.

### استخدمه

~~~powershell
Write-Log "Backup started"
Get-Command -Module MyTools
~~~

~~~text الناتج
[2026-10-06_09-39] Backup started

CommandType     Name                                               Version    Source
-----------     ----                                               -------    ------
Function        Get-Stamp                                          0.0        MyTools
Function        Write-Log                                          0.0        MyTools
~~~

[[Get-Command -Module MyTools]] بيوريك اللي ظاهر من الموديول: اتنين بس، و [[Get-Secret]] مش موجودة. [[Version 0.0]] لأن الموديول ملوش manifest فيه نسخة. وجربت [[Get-Secret]] بعد Import-Module:

~~~text الناتج
Get-Secret: The term 'Get-Secret' is not recognized as a name of a cmdlet, function, script file, or executable program.
~~~

### الـ dot-source: [[. "$PSScriptRoot\tools\helpers.ps1"]]

~~~powershell
. "$PSScriptRoot\tools\helpers.ps1"
Get-AppName
~~~

~~~text الناتج
shop
~~~

النقطة في الأول، وبعدها **مسافة**، وبعدها المسار. معناها «شغّل الملف ده هنا جوايا، كأن سطوره مكتوبة في المكان ده». فـ [[$AppName]] و [[Get-AppName]] فضلوا موجودين بعد ما الملف خلص.

---

## ٤. الفرق: النقطة ولا [[&]]؟

جربت الاتنين من الترمنال:

~~~text الناتج
& .\tools\helpers.ps1   →  AppName=[]    و Get-AppName: The term 'Get-AppName' is not recognized ...
. .\tools\helpers.ps1   →  AppName=[shop] و shop
~~~

[[&]] (أو اسم الملف لوحده) بيشغّل الملف في **scope** لوحده: مساحة متغيرات خاصة بيه بتتمسح أول ما يخلص. والنقطة بتشغّله في الـ scope بتاعك، فكل حاجة بتفضل. وفي [[. .\tools\helpers.ps1]] أول نقطة هي الـ dot-source، والتانية جزء من المسار ([[.\]] الفولدر الحالي).

---

## ٥. امتى ده وامتى ده

| | موديول [[.psm1]] | dot-source [[.ps1]] |
|---|---|---|
| التحميل | [[Import-Module path]] | [[. path]] |
| بيخبي حاجات؟ | أيوه، بـ [[Export-ModuleMember]] | لأ، كل حاجة بتبان |
| المتغيرات | بتفضل جوه الموديول | بتدخل السكربت بتاعك |
| مناسب لـ | كود مشترك بين مشاريع | helpers جوه نفس المشروع |

ولو حطيت الموديول في فولدر بنفس اسمه جوه واحد من فولدرات [[$env:PSModulePath]] (على الجهاز ده أولهم [[C:\Users\ali\OneDrive\Documents\PowerShell\Modules]] لـ PowerShell 7)، بيتحمّل لوحده أول ما تنادي أي فانكشن فيه، من غير Import-Module.

---

## ٦. PowerShell بيلاقي الموديول منين؟ [[$env:PSModulePath]]

[[Import-Module .\tools\MyTools.psm1]] محتاج المسار. الموديولات اللي بتتحمّل **بالاسم بس** (وأوتوماتيك أول ما تنادي دالة منها) لازم تبقى في فولدر بنفس اسمها جوه واحد من فولدرات [[PSModulePath]].

~~~powershell
($env:PSModulePath -split [IO.Path]::PathSeparator).Count
New-Item -ItemType Directory mods\LabTools -Force | Out-Null
'function Get-LabHello { "hello from LabTools" }' | Set-Content mods\LabTools\LabTools.psm1
Get-Module -ListAvailable LabTools | Measure-Object | ForEach-Object Count
$env:PSModulePath = (Resolve-Path mods).Path + [IO.Path]::PathSeparator + $env:PSModulePath
Get-Module -ListAvailable LabTools | ForEach-Object Name
Get-LabHello
(Get-Module LabTools).Name
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
5
0
LabTools
hello from LabTools
LabTools
~~~

في Windows PowerShell 5.1 أول سطر طلع [[3]] (فولدرات أقل) والباقي زي ما هو.

| السطر | ليه |
|---|---|
| [[-split [IO.Path]::PathSeparator]] | الفولدرات مفصولة بـ [[;]] على ويندوز و [[:]] على لينكس، و [[PathSeparator]] بيجيب الصح |
| أول [[Get-Module -ListAvailable LabTools]] | [[0]]: فولدر [[mods]] لسه مش في المسار |
| بعد ما ضفناه في الأول | الموديول ظهر، و [[Get-LabHello]] اشتغلت **من غير** [[Import-Module]]: ده الـ auto-loading، و [[Get-Module]] بعدها بيقول إنه اتحمّل |

التغيير في [[$env:PSModulePath]] جوه الجلسة بيعيش لحد ما تقفلها. عشان يبقى دايم، حط الموديول في فولدر اليوزر (أول فولدر في اللستة: [[Documents\PowerShell\Modules]] في 7 و [[Documents\WindowsPowerShell\Modules]] في 5.1، وعلى الجهاز ده الاتنين جوه [[OneDrive]] لأنه بينقل Documents)، أو ضيف السطر في الـ [[$PROFILE]].

---

## ٧. موديول بتاع 5.1 بس من جوه PowerShell 7: [[-UseWindowsPowerShell]]

فيه موديولات ويندوز قديمة مبتشتغلش جوه 7 (مبنية على .NET Framework). [[Import-Module -UseWindowsPowerShell]] بيشغّل Windows PowerShell 5.1 في الخلفية، يحمّل الموديول **هناك**، ويديك أوامره في 7 كـ proxy (ده الـ compatibility feature).

~~~powershell
$m = Import-Module PKI -UseWindowsPowerShell -PassThru -WarningAction SilentlyContinue
$m.ModuleType
(Get-PSSession | Where-Object Name -eq WinPSCompatSession).Name
Invoke-Command -Session (Get-PSSession -Name WinPSCompatSession) { $PSVersionTable.PSEdition }
(Get-Command Get-Certificate).CommandType
Remove-Module PKI
Get-PSSession -Name WinPSCompatSession -ErrorAction SilentlyContinue | Remove-PSSession
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
Script
WinPSCompatSession
Desktop
Function
~~~

| السطر | بيوريك إيه |
|---|---|
| [[$m.ModuleType]] = [[Script]] | اللي اتحمّل في 7 مش الموديول الأصلي، ده موديول proxy اتولّد |
| [[WinPSCompatSession]] | جلسة remoting محلية اسمها كده، فيها 5.1 |
| [[PSEdition]] = [[Desktop]] | الكود جوه الجلسة دي بيتنفّذ في 5.1 فعلًا |
| [[Get-Certificate]] بقى [[Function]] | الأمر في 7 دالة بتبعت الطلب للجلسة وترجّع النتيجة |

الفخ: النتيجة بتعدّي من جلسة لجلسة، فبترجع **نسخة**: جربنا [[(Invoke-Command -Session $s { Get-Item C:\Windows }).PSObject.TypeNames[0]]] ورجع [[Deserialized.System.IO.DirectoryInfo]]، يعني خصايص بس من غير methods. ولو الأمر محتاج object حي، اشتغل في 5.1 مباشرة.

وفيه موديولات PowerShell 7 **مش** هيحمّلها بالطريقة دي أبدًا، مكتوبة في [[powershell.config.json]] جنب [[pwsh.exe]] تحت [[WindowsPowerShellCompatibilityModuleDenyList]]. على الجهاز ده: [[PSScheduledJob, BestPractices, UpdateServices]].

---

## ٨. الـ manifest: [[New-ModuleManifest]] و [[Test-ModuleManifest]] و [[Remove-Module]]

~~~powershell
New-Item -ItemType Directory LabKit -Force | Out-Null
'function Get-Kit { "kit" }' | Set-Content LabKit\LabKit.psm1
New-ModuleManifest -Path LabKit\LabKit.psd1 -RootModule LabKit.psm1 -ModuleVersion 1.2.0 -Author 'Lab' -FunctionsToExport Get-Kit
$m = Test-ModuleManifest LabKit\LabKit.psd1
"$($m.Name) $($m.Version) $($m.ExportedFunctions.Keys -join ',')"
(Get-Content LabKit\LabKit.psd1 | Where-Object { $_ -match '^\s*(RootModule|ModuleVersion|FunctionsToExport)' }).Trim()
Import-Module .\LabKit
Get-Kit
Remove-Module LabKit
(Get-Command Get-Kit -ErrorAction SilentlyContinue).Count
'@{ ModuleVersion = ''abc'' }' | Set-Content bad.psd1
try { Test-ModuleManifest bad.psd1 -ErrorAction Stop } catch { $_.Exception.Message }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
LabKit 1.2.0 Get-Kit
RootModule = 'LabKit.psm1'
ModuleVersion = '1.2.0'
FunctionsToExport = 'Get-Kit'
kit
0
The 'ModuleVersion' member is not valid in the module manifest file 'C:\Users\student\lab\bad.psd1': Cannot convert value "abc" to type "System.Version". Error: "Version string portion was too short or too long. (Parameter 'input')"
~~~

في Windows PowerShell 5.1 نفس السطور، وآخر رسالة من غير [[(Parameter 'input')]].

| الأمر | بيعمل إيه |
|---|---|
| [[New-ModuleManifest]] | يكتب ملف [[.psd1]] جنب الـ [[.psm1]]: النسخة والمؤلف والملف الأساسي ([[RootModule]]) والدوال اللي تطلع برّه ([[FunctionsToExport]]) |
| [[Test-ModuleManifest]] | يقرا الـ manifest ويتأكد إنه سليم، ويرجّع الموديول بنسخته ودواله. [['abc']] كنسخة اترفضت |
| [[Import-Module .\LabKit]] | الفولدر فيه [[LabKit.psd1]] بنفس اسمه، فاتحمّل من الـ manifest |
| [[Remove-Module LabKit]] | يشيل الموديول من الجلسة (الملفات بتفضل)، فـ [[Get-Kit]] اختفت ([[0]]). مفيد بعد ما تعدّل الـ [[.psm1]]: [[Remove-Module]] ثم [[Import-Module]]، أو [[Import-Module -Force]] |

[[FunctionsToExport]] صريحة أحسن من [[*]]: PowerShell يعرف دوال الموديول من غير ما يحمّله، والـ auto-loading يبقى أسرع. مشروع ٣ في وحدة «من سكربت لموديول» بيبني manifest كامل.

---

## ٩. parameters الـ [[Import-Module]]: تختار إيه يتحمّل، وبأنهي نسخة، وباسم إيه

موديول صغير في فولدر التجارب، فيه دالتين ونسخته [[1.2.0]]:

~~~powershell
New-Item -ItemType Directory LabTool | Out-Null
'function Get-Status { "all good" }; function Get-Secret { "hidden" }' | Set-Content LabTool\LabTool.psm1
New-ModuleManifest -Path LabTool\LabTool.psd1 -RootModule LabTool.psm1 -ModuleVersion 1.2.0 -FunctionsToExport Get-Status, Get-Secret
$m = Import-Module -Name .\LabTool -PassThru
"$($m.Name) $($m.Version)"
Remove-Module LabTool
Import-Module .\LabTool -Function Get-Status
(Get-Command -Module LabTool).Name -join ', '
Remove-Module LabTool
Import-Module .\LabTool -Prefix Lab
Get-LabStatus
Remove-Module LabTool
try { Import-Module .\LabTool -MinimumVersion 2.0 -ErrorAction Stop } catch { $_.FullyQualifiedErrorId }
Import-Module -FullyQualifiedName @{ ModuleName = "$PWD\LabTool\LabTool.psd1"; ModuleVersion = '1.0' } -PassThru | ForEach-Object Version | ForEach-Object ToString
Remove-Module LabTool
$info = Get-Module -ListAvailable -Name .\LabTool
Import-Module -ModuleInfo $info -PassThru | ForEach-Object Name
Remove-Module LabTool
$o = Import-Module .\LabTool -AsCustomObject
$o.'Get-Status'.Invoke()
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
LabTool 1.2.0
Get-Status
all good
Modules_ModuleWithVersionNotFound,Microsoft.PowerShell.Commands.ImportModuleCommand
1.2.0
LabTool
all good
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Import-Module -Name .\LabTool]] | الموديول: اسم (يدوّر عليه في [[$env:PSModulePath]]) أو مسار فولدر أو ملف. ده اللي بيتملي في [[Import-Module LabTool]] | كل مرة تستخدم الأمر. اكتب الاسم صريح في السكربتات عشان اللي يقرا يفهم كل قيمة رايحة فين |
| [[Import-Module -PassThru]] | [[Import-Module]] عادةً مبيرجّعش حاجة. ده بيرجّع الموديول اللي اتحمّل، فتقرا اسمه ونسخته | تكتب في اللوج «حمّلت LabTool 1.2.0» أو تتأكد من النسخة |
| [[Import-Module -Function Get-Status]] | يحمّل الدوال دي بس من الموديول، فـ [[Get-Secret]] مدخلش الجلسة | موديول كبير وانت محتاج أمر واحد، أو اسم دالة فيه بيتعارض مع دالة عندك |
| [[Import-Module -Prefix Lab]] | بيزوّد كلمة قبل الـ noun في كل أمر: [[Get-Status]] بقى [[Get-LabStatus]] | موديولين فيهم أوامر بنفس الاسم: كل واحد ببادئة |
| [[Import-Module -MinimumVersion 2.0]] | يرفض أي نسخة أقدم من دي. الموديول 1.2.0 فطلع [[Modules_ModuleWithVersionNotFound]] | سكربت محتاج ميزة اتضافت في نسخة معيّنة: يقع بوضوح بدل ما يكمل ويقع في النص |
| [[Import-Module -FullyQualifiedName @{ ModuleName = ...; ModuleVersion = '1.0' }]] | الاسم والنسخة في hashtable واحدة ([[ModuleVersion]] = أقل نسخة، و [[RequiredVersion]] = نسخة بالظبط، و [[MaximumVersion]]) | نفس الهدف، وبنفس الشكل اللي [[#Requires -Modules]] و [[RequiredModules]] في الـ manifest بيستخدموه |
| [[Import-Module -ModuleInfo $info]] | بيحمّل موديول من object جاي من [[Get-Module -ListAvailable]] | تختار نسخة معيّنة من لستة النسخ المتسطبة بعد ما تفلترها |
| [[Import-Module -AsCustomObject]] | بدل ما الدوال تدخل الجلسة، بترجع object كل دالة فيه method: [[$o.'Get-Status'.Invoke()]] | نادر: تستخدم موديول من غير ما يلمس أوامر الجلسة |
| [[Import-Module -PSSession $s]] | بيجيب أوامر موديول متسطب على جهاز تاني عن طريق جلسة remoting، والأوامر بتتنفّذ هناك وانت بتكتبها هنا. ده اسمه implicit remoting، وهو نفس اللي [[Import-PSSession]] بيعمله (من صفحة Import-Module في دليل Microsoft، والـ remoting مش شغال على جهاز التجربة) | موديول متسطب على سيرفر بس، زي أدوات Active Directory |
| [[Import-Module -CimSession $c]] | نفس الفكرة عن طريق جلسة CIM ([[New-CimSession]])، وبيشتغل كمان مع أجهزة الـ PowerShell remoting مش متفعّل عليها (من صفحة Import-Module في دليل Microsoft، متجربش هنا) | أوامر زي [[Get-NetAdapter]] لجهاز تاني |

---

## الخلاصة

| عايز | اكتب |
|---|---|
| حمّل موديول | [[Import-Module "$PSScriptRoot\x.psm1" -Force]] |
| حدد اللي يبان | [[Export-ModuleMember -Function A, B]] في آخر الموديول |
| شوف اللي ظاهر | [[Get-Command -Module Name]] |
| حمّل ملف helpers | [[. "$PSScriptRoot\helpers.ps1"]] (نقطة ومسافة) |`,
          lines: [
            R`فانكشن صغيرة في الموديول بترجّع التاريخ والوقت كنص زي [[2026-10-06_14-30]]. [[-Format]] بيحدد الشكل، والـ [[-]] و [[_]] بدل [[:]] عشان النص ينفع يبقى جزء من اسم ملف.`,
            R`فانكشن لوج بتاخد رسالة وترجّعها وقدامها الوقت بين أقواس مربعة. بتنادي [[Get-Stamp]] جوه [[$( )]]، وده بيورّي إن فانكشنز الموديول بتشوف بعض جوه نفس الملف.`,
            R`فانكشن داخلية: الموديول بيستخدمها جواه بس، ومش هتطلع بره لأنها مش مكتوبة في [[Export-ModuleMember]] تحت.`,
            R`بيحدد اللي يبان لما حد يعمل [[Import-Module]]: [[Get-Stamp]] و [[Write-Log]] بس. من غير السطر ده كل الفانكشنز في الـ psm1 كانت هتبان، بما فيهم [[Get-Secret]].`,
            R`متغير في ملف helpers.ps1 (ملف عادي مش موديول)، هيتشاف من السكربت اللي يعمله dot-source.`,
            R`فانكشن في نفس الملف بترجّع قيمة [[$AppName]]، عشان نشوف إن المتغير والفانكشن الاتنين فضلوا موجودين بعد الـ dot-source.`,
            R`بيحمّل الموديول من فولدر tools جنب السكربت: [[$PSScriptRoot]] فولدر السكربت نفسه، فالمسار يشتغل من أي مكان تشغّله منه. [[-Force]] بتعيد التحميل حتى لو الموديول متحمّل، وإلا تعديلاتك على الملف مش هتبان في نفس الجلسة.`,
            R`بيستخدم [[Write-Log]] اللي جت من الموديول كأنها أمر عادي، فيطبع الرسالة وقدامها الوقت.`,
            R`بيعرض الأوامر اللي الموديول MyTools طلّعها: [[Get-Stamp]] و [[Write-Log]] بس، و [[Get-Secret]] مش موجودة. استخدمه لما تحب تتأكد الموديول بيصدّر إيه.`,
            R`الـ dot-source: نقطة وبعدها مسافة وبعدها مسار الملف. بيشغّل الملف جوه نفس الـ scope بتاع السكربت، فالمتغير والفانكشن اللي فيه بيفضلوا بعد ما يخلص. لو شغّلته من غير النقطة (بـ [[&]] أو بالمسار بس) هيشتغل في scope لوحده وكل حاجة عملها تختفي.`,
            R`بينادي الفانكشن اللي جت من helpers.ps1 فيطبع shop. لو كنت شغّلت الملف من غير النقطة، السطر ده كان هيطلع «not recognized».`
          ],
          sol: R`جربتها على PowerShell 7.6 و 5.1 والناتج واحد: backup.ps1 طبع [[[2026-10-02_20-39] Backup started]]، وجدول فيه Function [[Get-Stamp]] و [[Write-Log]] بس، وفي الآخر [[shop]].

[[Get-Secret]] بعد Import-Module طلع [[The term 'Get-Secret' is not recognized]]، لأنه مش في Export-ModuleMember. و [[& .\tools\helpers.ps1]] من غير نقطة اشتغل من غير error، بس بعدها [[Get-AppName]] طلع نفس الـ error و [[$AppName]] كان فاضي: الملف اشتغل في scope لوحده واختفى. بالنقطة [[. .\tools\helpers.ps1]] الاتنين فضلوا.`
        },
        {
          cmd: "try / catch",
          title: "التعامل مع الأخطاء",
          desc: R`[[try { }]] بتحط فيه الكود اللي ممكن يفشل، و [[catch { }]] بيتنفذ لو حصل error جواه، و [[$_]] جوه الـ catch هو الـ error نفسه، و [[$_.Exception.Message]] رسالته. و [[finally { }]] بيتنفذ في كل الأحوال، نجح أو فشل، مكان التنضيف (قفل ملف، رجوع لفولدر). زي try/catch في JavaScript.

بس فيه فخين في PowerShell. الأول: أغلب أخطاء الأوامر «non-terminating»، يعني بتطبع أحمر وتكمّل، والـ catch مش بيشوفها. [[$ErrorActionPreference = "Stop"]] في أول السكربت بيخلي أي error يوقف ويروح للـ catch (زي [[set -e]] في bash)، والتفاصيل في درس «-ErrorAction و $Error».

التاني: البرامج الخارجية (npm و git و docker) مش بترمي errors في PowerShell خالص، بترجع رقم بس. فبعد كل واحد مهم افحص [[$LASTEXITCODE]]: [[-ne 0]] يعني فشل، و [[exit 1]] بيقفل السكربت برقم فشل (الدرس اللي بعد الجاي بيشرح ده بالتفصيل).`,
          example: R`$ErrorActionPreference = "Stop"

try {
    Copy-Item .\missing.txt .\backup\
} catch {
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
} finally {
    "Done either way"
}

npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed"
    exit 1
}`,
          try: "شغّله في فولدر مفيهوش package.json وشوف [[$LASTEXITCODE]].",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[try { Get-Content .\nope.txt -ErrorAction Stop } catch { $_.Exception.GetType().FullName }]]، وبعدين نفس السطر من غير [[-ErrorAction Stop]].`, done: R`الأول بيطبع [[System.Management.Automation.ItemNotFoundException]]، والتاني الـ catch مش بيشتغل والـ error بيطلع أحمر عادي.`, sol: R`~~~powershell
try { Get-Content .\nope.txt -ErrorAction Stop } catch { $_.Exception.GetType().FullName }
try { Get-Content .\nope.txt } catch { 'caught?!' }
'after'
~~~

~~~text الناتج (7.7)
System.Management.Automation.ItemNotFoundException
Get-Content: Cannot find path 'C:\Users\student\lab\nope.txt' because it does not exist.
after
~~~

في 5.1 السطر الأحمر بشكل 5.1 ([[Get-Content : Cannot find path ... At ... char:7]] وتحته [[CategoryInfo : ObjectNotFound]]).

**ليه الـ catch مشتغلش في التانية:** [[Get-Content]] على ملف مش موجود بيكتب error **مش بيوقف** (non-terminating): بيطبعه وبيكمّل. [[try/catch]] بيمسك الـ errors اللي **بتوقف** بس. [[-ErrorAction Stop]] بيحوّل الـ error ده لواحد بيوقف، فالـ catch مسكه.

**[[$_.Exception.GetType().FullName]]:** نوع الـ exception بالظبط، وده اللي بتكتبه بين أقواس عشان تمسك نوع معيّن: [[catch [System.Management.Automation.ItemNotFoundException] { ... }]].` },
            { lvl: 'تطبيق', t: R`**ابني:** [[read-config.ps1]] بيقرا [[config.json]] جنبه: لو الملف مش موجود أو الـ JSON بايظ يطبع رسالة واضحة ويعمل [[exit 1]]، و [[finally]] يطبع [[done]]. جرّبه بملف سليم، ومن غير ملف، وبملف فيه [[{ "a": 1, ]] بس.`, done: R`التلات حالات بيطبعوا [[done]] (حتى لما [[exit 1]] جوه الـ catch، الـ finally بيشتغل الأول)، و [[$LASTEXITCODE]] بعد السكربت [[0]] للسليم و [[1]] للتانيين. والـ JSON البايظ بيتمسك حتى من غير [[-ErrorAction Stop]] لأن [[ConvertFrom-Json]] بيرمي error بيوقف أصلًا.`, sol: R`~~~powershell read-config.ps1
# read-config.ps1
try {
    $cfgPath = Join-Path $PSScriptRoot 'config.json'
    $cfg = Get-Content $cfgPath -Raw -ErrorAction Stop | ConvertFrom-Json
    "port = $($cfg.port)"
} catch [System.Management.Automation.ItemNotFoundException] {
    Write-Host "مفيش config.json جنب السكربت ($cfgPath)"
    exit 1
} catch {
    Write-Host "config.json بايظ: $($_.Exception.Message.Split([Environment]::NewLine)[0])"
    exit 1
} finally {
    'done'
}
~~~

~~~text الناتج (7.7)
> Set-Content config.json '{ "port": 8080 }'; pwsh -File .\read-config.ps1; $LASTEXITCODE
port = 8080
done
0
> Remove-Item config.json; pwsh -File .\read-config.ps1; $LASTEXITCODE
مفيش config.json جنب السكربت (C:\Users\student\lab\rc\config.json)
done
1
> Set-Content config.json '{ "a": 1, '; pwsh -File .\read-config.ps1; $LASTEXITCODE
config.json بايظ: Conversion from JSON failed with error: Unexpected end when deserializing object. Path 'a', line 3, position 0.
done
1
~~~

في 5.1 نفس الأكواد، ورسالة الـ JSON البايظ [[Invalid object passed in, ':' or '}' expected. (12): { "a": 1,]].

**كل حتة مهمة:**
- **catch بنوع الأول وبعدين catch عام:** «الملف مش موجود» رسالة، و «أي حاجة تانية» (الـ JSON البايظ) رسالة تانية.
- **[[-ErrorAction Stop]] على [[Get-Content]] بس:** [[ConvertFrom-Json]] على نص بايظ بيرمي error بيوقف لوحده.
- **[[finally]] اشتغل حتى مع [[exit 1]] جوه الـ catch:** PowerShell بيشغّل الـ finally قبل ما يخرج. مكان مضمون لقفل ملفات أو [[Stop-Transcript]].
- **[[$PSScriptRoot]]:** السكربت بيلاقي config.json جنبه مهما اتشغّل منين.` },
            { lvl: 'تحدي', t: R`**محاكاة:** function [[Invoke-Retry]] بتاخد scriptblock وعدد محاولات، وبين كل محاولة [[Start-Sleep 1]]، ولو كل المحاولات فشلت تعمل [[throw]] للـ error الأصلي. جرّبها على scriptblock بيفشل أول مرتين (عدّاد في [[$script:]]).`, done: R`بيطبع [[attempt 1 failed]] و [[attempt 2 failed]] وبعدين النتيجة من المحاولة التالتة. ولو خليته يفشل دايمًا، الرسالة اللي بتوصل في الآخر هي رسالة الـ throw الأصلية مش رسالة عامة.`, sol: R`~~~powershell
function Invoke-Retry {
    param([Parameter(Mandatory)][scriptblock]$Script, [int]$Count = 3)
    for ($i = 1; $i -le $Count; $i++) {
        try { return & $Script }
        catch {
            Write-Host "attempt $i failed: $($_.Exception.Message)"
            if ($i -eq $Count) { throw }
            Start-Sleep -Seconds 1
        }
    }
}
$script:tries = 0
Invoke-Retry { $script:tries++; if ($script:tries -lt 3) { throw "server busy ($script:tries)" }; "ok on try $script:tries" }
try { Invoke-Retry { throw 'disk full' } -Count 2 } catch { 'final: ' + $_.Exception.Message }
~~~

~~~text الناتج (7.7 و 5.1)
attempt 1 failed: server busy (1)
attempt 2 failed: server busy (2)
ok on try 3
attempt 1 failed: disk full
attempt 2 failed: disk full
final: disk full
~~~

**كل حتة مهمة:**
- **[[return & $Script]]:** أول محاولة تنجح بترجع نتيجتها وتخرج من الفانكشن كلها، فمفيش محاولات زيادة.
- **[[throw]] لوحده جوه الـ catch:** بيرمي **نفس** الـ error الأصلي تاني (مش error جديد)، فاللي برّه شاف [[disk full]] مش رسالة عامة زي «فشلت كل المحاولات». كده تعرف السبب الحقيقي.
- **[[$script:tries]]:** العدّاد في scope السكربت عشان يفضل بين نداءات الـ scriptblock.
- **[[Start-Sleep]] بعد الفحص:** مفيش استنى على الفاضي بعد آخر محاولة.

**ليه ده مهم:** شبكة أو سيرفر بيقع لحظات: محاولة تانية بعد ثانية غالبًا بتعدّي. بس لازم حد أقصى، وإلا السكربت يلف للأبد.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اكتب ترتيب اللي هيتطبع قبل ما تشغّل: [[try { 'a'; throw 'x'; 'b' } catch { 'c' } finally { 'd' }]]، وبعدين نفس السطر بـ [[Write-Error 'x']] بدل [[throw]].`, done: R`الأول [[a]] و [[c]] و [[d]] ([[b]] متنفذش). التاني [[a]] والـ error الأحمر و [[b]] و [[d]] من غير [[c]]: Write-Error مش بيوقف فالـ catch مبيشتغلش. نفس الترتيب في 7 و 5.1.`, sol: R`~~~powershell
try { 'a'; throw 'x'; 'b' } catch { 'c' } finally { 'd' }
try { 'a'; Write-Error 'x'; 'b' } catch { 'c' } finally { 'd' }
~~~

~~~text الناتج (7.7)
a
c
d
a
Write-Error: x
b
d
~~~

5.1 نفس الترتيب، والسطر الأحمر بشكله ([[... : x]] وتحته [[CategoryInfo : NotSpecified: (:) [Write-Error], WriteErrorException]]).

**الأول:** [[throw]] بيوقف الـ try فورًا، فـ [[b]] متنفذش، والـ catch اشتغل ([[c]])، والـ finally دايمًا ([[d]]).

**التاني:** [[Write-Error]] بيكتب error **مش بيوقف**: اتطبع أحمر والتنفيذ كمّل لـ [[b]]، والـ catch مشتغلش خالص. لو عايزه يتمسك: [[Write-Error 'x' -ErrorAction Stop]].

**القاعدة:** جوه فانكشن، [[throw]] لما الشغل مينفعش يكمّل، و [[Write-Error]] لما عنصر واحد فشل والباقي يكمّل (زي ملف من ١٠).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[try { Get-Item nope.txt -ErrorAction Stop } catch { "failed: $_.Exception.Message" }]]. الرسالة طالعة وفي آخرها كلام زيادة. صلّحها.`, done: R`النسخة البايظة بتطبع الرسالة وبعدها [[.Exception.Message]] حرفيًا، لأن جوه النص [[$_]] بس اللي بيتبدّل. والصح [["failed: $($_.Exception.Message)"]] بيطبع [[failed: Cannot find path '...\nope.txt' because it does not exist.]].`, sol: R`~~~powershell
try { Get-Item nope.txt -ErrorAction Stop } catch { "failed: $_.Exception.Message" }
try { Get-Item nope.txt -ErrorAction Stop } catch { "failed: $($_.Exception.Message)" }
~~~

~~~text الناتج (7.7 و 5.1)
failed: Cannot find path 'C:\Users\student\lab\nope.txt' because it does not exist..Exception.Message
failed: Cannot find path 'C:\Users\student\lab\nope.txt' because it does not exist.
~~~

**ليه:** جوه double quotes [[$_]] بس اللي بيتبدّل (والـ error لما يتحوّل نص بيطلع رسالته)، و [[.Exception.Message]] بعده بقى كلام عادي اتلزق في الآخر. نفس فخ [[$total.ToString()]] في الوحدة اللي فاتت.

**التصليح:** [[$( )]] حوالين أي حاجة فيها نقطة: [["failed: $($_.Exception.Message)"]].

**ملحوظة:** [["failed: $_"]] لوحده كان هيطلع نفس الرسالة الصح (الـ error كنص = رسالته). [[$_.Exception.Message]] أوضح لما بتقرا الكود.` },
          ],
          flag: "script",
          deep: {
            why: R`سكربت بيكمّل بعد ما خطوة فشلت ممكن يعمل ضرر: يمسح الأصل بعد نسخة فاشلة، أو يعمل deploy لـ build بايظ. try / catch بيخليك تقرر تعمل إيه لما حاجة تفشل: توقف، أو تسجّل وتكمّل، أو تنضّف قبل ما تخرج.`,
            how: R`[[try { } catch { } finally { }]]. في الـ catch بلوك [[$_]] هو الـ error object، و[[$_.Exception.Message]] رسالة الخطأ.

PowerShell فيه نوعين errors: Terminating (بيوقف) وNon-Terminating (بيطبع error ويكمّل). [[try/catch]] بيمسك الـ Terminating بس. للـ Non-Terminating: ضيف [[-ErrorAction Stop]] للأمر أو استخدم [[$ErrorActionPreference = "Stop"]].

[[Write-Error]] بيطلع error من سكربتك. [[throw]] بيطلع exception يوقف التنفيذ.

و[[-ErrorAction SilentlyContinue]] بيخلي الأمر يفشل بصمت (مفيد لما مش مهم).`,
            when: "أي أمر ممكن يفشل. فتح ملف. طلب API. تشغيل عملية.",
            mistakes: "try/catch مش بيمسك Non-Terminating errors من غير -ErrorAction Stop. ده سبب عدم توقع السكربت لما يطلع error."
          },
          teach: R`## الفكرة: جرّب، ولو فشل اعمل حاجة تانية

المثال جزئين: [[try]] / [[catch]] / [[finally]] حوالين أمر PowerShell هيفشل، وبعدين برنامج خارجي (npm) بيفشل بطريقة مختلفة خالص. اتحفظ كملف واتشغّل في PowerShell 7.6 و 5.1 في فولدر فاضي (مفيهوش [[missing.txt]] ولا [[package.json]])، ونفس الناتج.

---

## ١. [[$ErrorActionPreference = "Stop"]]

~~~powershell
$ErrorActionPreference = "Stop"
~~~

أغلب أخطاء أوامر PowerShell نوعها **non-terminating**: الأمر بيطبع أحمر ويكمّل، والـ catch **مش بيشوفها**. جربت نفس الـ try من غير السطر ده:

~~~powershell
try { Copy-Item .\missing.txt .\backup\ } catch { "caught" }
"after"
~~~

الـ error الأحمر اتطبع، و [[caught]] **متطبعتش**، وبعدين [[after]]. يعني الـ catch اتعدّى خالص.

[[$ErrorActionPreference]] متغير بيقول لكل الأوامر «لو حصل error اعمل إيه». و [["Stop"]] يعني «حوّله لـ error بيوقف»، فالـ catch يمسكه. زي [[set -e]] في bash.

---

## ٢. [[try]] و [[catch]] و [[finally]]

~~~powershell
try {
    Copy-Item .\missing.txt .\backup\
} catch {
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
} finally {
    "Done either way"
}
~~~

~~~text الناتج
Error: Cannot find path '...\missing.txt' because it does not exist.
Done either way
~~~

| البلوك | بيتنفذ امتى |
|---|---|
| [[try { }]] | الأول. لو أي سطر فيه وقع، الباقي بيتعدّى ونروح للـ catch |
| [[catch { }]] | بس لو حصل error في الـ try |
| [[finally { }]] | **دايمًا**، نجح أو فشل. مكان التنضيف |

### [[$($_.Exception.Message)]]

جوه الـ catch، [[$_]] هو الـ error نفسه (object نوعه [[ErrorRecord]]). جواه [[.Exception]] (الاستثناء، ونوعه هنا [[ItemNotFoundException]] يعني «مش موجود»)، وجواه [[.Message]] الرسالة كنص. و [[$( )]] عشان النقط جوه النص. و [[-ForegroundColor Red]] لون أحمر.

---

## ٣. البرنامج الخارجي: [[npm run build]]

~~~powershell
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed"
    exit 1
}
~~~

~~~text الناتج
npm error code ENOENT
npm error syscall open
npm error path ...\package.json
npm error errno -4058
npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open '...\package.json'
...
Build failed
~~~

### ليه مش جوه try؟

npm مش أمر PowerShell، ده برنامج لوحده. وأي برنامج لما يخلص بيرجّع رقم اسمه **exit code**: صفر يعني نجح، وأي رقم تاني يعني فشل. وده مش error في نظر PowerShell، فـ [[Stop]] والـ catch مش بيشوفوه.

### [[$LASTEXITCODE]]

PowerShell بيحفظ الرقم ده في [[$LASTEXITCODE]] بعد كل برنامج خارجي. هنا طلع [[-4058]] (ده رقم ENOENT، يعني «الملف مش موجود»، في Node على ويندوز، و npm كتبه في سطر [[errno]]. على لينكس npm بيرجّع رقم تاني، والمهم إنه مش صفر). و [[-ne 0]] يعني «مش صفر» فدخل الـ if.

### [[exit 1]]

بيقفل السكربت ويرجّع [[1]] للي شغّله. بعد التشغيل، [[$LASTEXITCODE]] في الترمنال بقى [[1]]. وده اللي بيخلي CMD أو Task Scheduler أو CI يعرفوا إن السكربت فشل.

---

## ٤. [[trap]]: الطريقة القديمة لمسك الأخطاء

هتقابل [[trap]] في سكربتات قديمة. هو بلوك بيمسك أي خطأ يقف السكربت في الـ scope اللي هو فيه، من غير ما تحوّط سطر معيّن.

~~~powershell
function Test-Trap {
  trap { "trap مسك: $($_.Exception.Message)"; continue }
  'قبل'
  1 / $null
  'بعد (continue كمّل من السطر اللي بعده)'
}
Test-Trap
function Test-TrapBreak {
  trap { "trap مسك: $($_.Exception.Message)"; break }
  'قبل'
  [int]'abc'
  'بعد'
}
try { Test-TrapBreak } catch { "وصل لبرّه: $($_.Exception.GetType().Name)" }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
قبل
trap مسك: Attempted to divide by zero.
بعد (continue كمّل من السطر اللي بعده)
قبل
trap مسك: Cannot convert value "abc" to type "System.Int32". Error: "The input string 'abc' was not in a correct format."
وصل لبرّه: RuntimeException
~~~

في Windows PowerShell 5.1 نفس السطور، والفرق الوحيد في رسالة .NET: [[Error: "Input string was not in a correct format."]].

| آخر كلمة في الـ [[trap]] | اللي بيحصل |
|---|---|
| [[continue]] | الخطأ اتبلع، والسكربت كمّل من السطر اللي بعد الغلط ([[بعد]] اتطبع) |
| [[break]] | الخطأ اترمى تاني لبرّه الـ scope، فالـ [[catch]] اللي برّه مسكه، و [[بعد]] مااتطبعش |
| ولا حاجة | بيطبع الخطأ ويكمّل، زي [[continue]] بس الخطأ بيظهر |

**في الكود الجديد استخدم [[try / catch]]:** بيبيّن بالظبط أنهي سطور محمية، و [[trap]] بيمسك من أي مكان في الـ scope حتى لو مكتوب في الآخر.

---

## ٥. وقّف السكربت عند سطر: [[Set-PSBreakpoint]] (الـ debugger)

لما النتيجة غلط ومفيش خطأ، عايز تشوف القيم **وهو شغّال**. الـ breakpoint بيوقّف السكربت عند سطر، أو لما متغير يتكتب، أو لما أمر يتنادى.

~~~powershell
'function Get-Total($list) {
  $sum = 0
  foreach ($n in $list) {
    $sum += $n
  }
  $sum
}
Get-Total 1, 2, 3' | Set-Content calc.ps1
$bp = Set-PSBreakpoint -Script .\calc.ps1 -Line 4 -Action { Write-Host "line 4: sum=$sum n=$n" }
.\calc.ps1
"line=$($bp.Line) hits=$($bp.HitCount)"
$bp | Remove-PSBreakpoint
$null = Set-PSBreakpoint -Script .\calc.ps1 -Variable sum -Mode Write -Action { Write-Host "sum اتكتب: $sum" }
.\calc.ps1
Get-PSBreakpoint | Remove-PSBreakpoint
(Get-PSBreakpoint).Count
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
line 4: sum=0 n=1
line 4: sum=1 n=2
line 4: sum=3 n=3
6
line=4 hits=3
sum اتكتب: 0
sum اتكتب: 1
sum اتكتب: 3
sum اتكتب: 6
6
0
~~~

| الجزء | بيعمل إيه |
|---|---|
| [[-Line 4]] | يقف **قبل** ما سطر 4 يتنفّذ: عشان كده أول مرة [[sum=0]] |
| [[-Action { }]] | بدل ما يوقّف، ينفّذ البلوك ويكمّل. اكتب فيه [[Write-Host]]: جربنا نرجّع نص عادي من البلوك ومظهرش |
| [[-Variable sum -Mode Write]] | يقف كل مرة [[$sum]] يتكتب: 4 مرات (الـ [[= 0]] وتلات [[+=]]) |
| [[HitCount]] | السطر اتوصله كام مرة |
| [[Get-PSBreakpoint \| Remove-PSBreakpoint]] | امسح كله، والعدد بقى [[0]] |

**من غير [[-Action]]** السكربت بيقف فعلًا والـ prompt بيبقى [[[DBG]]]. من هناك (حسب about_Debuggers، مش متجرّب هنا لأنه تفاعلي): [[s]] سطر سطر داخل الدوال، و [[v]] سطر سطر من غير ما يدخل، و [[o]] يكمّل لحد ما يخرج من الدالة، و [[c]] يكمّل لحد الـ breakpoint الجاي، و [[k]] الـ call stack، و [[q]] يوقّف السكربت. وتقدر تكتب أي متغير ([[$sum]]) تشوف قيمته، و [[l]] يعرض الكود حوالين السطر الحالي.

---

## الخلاصة

| نوع الأمر | بيفشل إزاي | تمسكه بـ |
|---|---|---|
| cmdlet (Copy-Item وأمثاله) | error، وغالبًا non-terminating | [[$ErrorActionPreference = "Stop"]] و [[try]] / [[catch]] |
| برنامج خارجي (npm و git و docker) | exit code غير صفر | [[if ($LASTEXITCODE -ne 0)]] بعده على طول |

و [[finally]] للتنضيف اللي لازم يحصل، و [[exit 1]] عشان اللي شغّلك يعرف إنك فشلت.`,
          lines: [
            R`بيخلي أي error من cmdlet يبقى terminating، يعني يوقف التنفيذ ويروح للـ catch. من غيره، أغلب الأخطاء (زي ملف مش موجود) بتطبع أحمر وتكمّل، والـ catch مش هيشوفها خالص.`,
            R`[[try]] بيفتح بلوك الكود اللي ممكن يفشل: لو أي سطر جواه رمى error، الباقي جوه البلوك بيتخطى والتنفيذ ينط للـ catch.`,
            R`أمر هيفشل عمدًا لأن [[missing.txt]] مش موجود، فـ [[Copy-Item]] بيرمي error، وبفضل الـ Stop اللي فوق بيتحوّل لحاجة الـ catch تمسكها.`,
            R`[[catch]] بيتنفذ بس لو حصل error جوه الـ try. لو كل حاجة نجحت مبيتنفذش.`,
            R`بيطبع رسالة الـ error بالأحمر. جوه الـ catch [[$_]] هو الـ error object نفسه، و [[.Exception.Message]] نص الرسالة بس من غير التفاصيل الكتير. و [[-ForegroundColor Red]] لون النص.`,
            R`[[finally]] بيتنفذ في كل الأحوال: نجح الـ try أو فشل. مكانه الطبيعي لحاجات لازم تحصل، زي قفل ملف أو [[Stop-Transcript]] أو رجوع لفولدر.`,
            R`بيطبع النص ده سواء الـ Copy نجح أو فشل، عشان تشوف إن finally اتنفذ.`,
            R`بيقفل بلوك [[finally]]، وبكده الـ try/catch كلها خلصت.`,
            R`أمر خارجي (برنامج مش cmdlet). لو فشل مش بيرمي error لـ PowerShell، ولا try/catch بتمسكه حتى مع Stop؛ هو بس بيرجّع exit code غير صفر.`,
            R`عشان كده بنفحص [[$LASTEXITCODE]]: رقم الخروج بتاع آخر برنامج خارجي اتشغّل. صفر يعني نجح، وأي رقم تاني فشل، و [[-ne 0]] يعني «مش بيساوي صفر».`,
            R`رسالة لليوزر إن البناء فشل.`,
            R`بيقفل السكربت كله ويرجّع 1 للي شغّله (Task Scheduler أو CI أو سكربت تاني)، فيعرف إن فيه حاجة فشلت. من غيره السكربت كان هيكمّل ويخلص بصفر كأنه نجح.`,
            R`بيقفل الـ [[if]].`
          ],
          sol: R`في فولدر فاضي السكربت طبع (في PowerShell 7.6 و 5.1): [[Error: Cannot find path '...\missing.txt' because it does not exist.]] بالأحمر، وبعدها [[Done either way]]، وبعدين npm طلّع [[npm error code ENOENT]] و [[Could not read package.json]]، وفي الآخر [[Build failed]]. و [[$LASTEXITCODE]] بعد npm كان [[-4058]] على ويندوز (على لينكس بيطلع [[254]])، والمهم إنه مش صفر. وبعد السكربت [[$LASTEXITCODE]] بقى [[1]] من [[exit 1]].

لاحظ إن الـ catch مسك غلطة Copy-Item بس، أما npm فمحدش مسكه غير سطر [[$LASTEXITCODE]]. ولو شفت [[npm.ps1 cannot be loaded because running scripts is disabled]]، ده مش من السكربت، ده الـ ExecutionPolicy مانع npm.ps1 نفسه، ظبطها أو شغّل [[npm.cmd run build]].`
        },
        {
          cmd: "-ErrorAction و $Error",
          title: "تحكّم في الأخطاء: تتجاهل إيه وتوقف عند إيه",
          desc: R`أغلب أخطاء الـ cmdlets «non-terminating»: الأمر بيطبع error أحمر ويكمّل، و try / catch مش بتشوفها. [[-ErrorAction]] (اختصاره [[-EA]]) بيقول للأمر ده بالذات يعمل إيه لو حصل error: [[Stop]] يحوّله لـ error بيوقف ويروح للـ catch، و [[SilentlyContinue]] يكمّل من غير ما يطبع، و [[Ignore]] زيه بس كمان مش بيسجّله، و [[Continue]] الافتراضي (يطبع ويكمّل). و [[$ErrorActionPreference]] نفس الحكاية بس لكل الأوامر في السكربت (درس try / catch).

[[-ErrorVariable problems]] بيحط أخطاء الأمر ده في متغير اسمه [[$problems]] (من غير [[$]] في الاسم وانت بتكتبه)، فتقدر تكمّل وتعدّ الأخطاء أو تكتبها في لوج. و [[$Error]] متغير أوتوماتيك فيه كل أخطاء الجلسة، الأحدث الأول: [[$Error[0]]] آخر error، و [[.Exception.Message]] رسالته.

و [[catch [نوع]]] بيمسك نوع معين من الأخطاء، وبعده [[catch]] عام لأي حاجة تانية. و [[throw "رسالة"]] بيطلّع error من عندك يوقف التنفيذ، و [[$_]] جوه الـ catch هو الـ error، و [[$_.InvocationInfo.ScriptLineNumber]] السطر اللي حصل فيه. وفي الآخر [[exit 2]] بيقفل السكربت برقم، فاللي شغّله (CMD أو Task Scheduler أو CI) يعرف إنه فشل، والرقم بيتقري بعدها من [[$LASTEXITCODE]].`,
          example: R`Get-Item .\nope.txt -ErrorAction SilentlyContinue
Get-ChildItem .\nope, .\src -ErrorAction SilentlyContinue -ErrorVariable problems
"problems: $($problems.Count)"
try {
    Get-Item .\nope.txt -ErrorAction Stop
} catch [System.Management.Automation.ItemNotFoundException] {
    "Not found: $($_.TargetObject)"
} catch {
    "Other error: $($_.Exception.Message)"
}
$Error.Count
$Error[0].Exception.Message
function Get-Config([string]$Path) {
    if (-not (Test-Path $Path)) { throw "Config file '$Path' is missing" }
    Get-Content $Path -Raw | ConvertFrom-Json
}
try { Get-Config .\config.json } catch { "Failed: $_" }
exit 2`,
          try: R`احفظه err.ps1 في فولدر فيه src، وشغّله، وبعدين اطبع [[$LASTEXITCODE]]. وبعدين غيّر أول سطر لـ [[-ErrorAction Ignore]] وقارن [[$Error.Count]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[Get-ChildItem .\nope, $env:TEMP -ErrorAction SilentlyContinue -ErrorVariable ev]]، وبعدين [[$ev.Count]] و [[$ev[0].TargetObject]].`, done: R`[[$ev.Count]] = [[1]]، و [[TargetObject]] هو المسار الكامل لـ nope، وفولدر TEMP اتعرض عادي من غير ولا سطر أحمر.`, sol: R`بدل [[$env:TEMP]] (فيه ملفات كتير) استخدمت فولدر صغير فيه ملف واحد عشان الناتج يبان؛ الفكرة هي هي:

~~~powershell
New-Item -ItemType Directory tdir | Out-Null; Set-Content tdir\x.txt x
$r = Get-ChildItem .\nope, .\tdir -ErrorAction SilentlyContinue -ErrorVariable ev
'listed: ' + (($r | ForEach-Object Name) -join ',')
'ev.Count=' + $ev.Count
'TargetObject=' + $ev[0].TargetObject
~~~

~~~text الناتج (7.7 و 5.1)
listed: x.txt
ev.Count=1
TargetObject=C:\Users\student\lab\nope
~~~

**ليه:** [[Get-ChildItem]] خد مسارين. الأول مش موجود فطلع خطأ **مش بيوقف** (non-terminating)، فالأمر كمّل على التاني وعرض [[x.txt]]. [[SilentlyContinue]] خبّى الأحمر، و [[-ErrorVariable ev]] (من غير [[$]]) حط الخطأ في [[$ev]]. [[TargetObject]] هو الحاجة اللي الخطأ حصل عليها، هنا المسار الكامل بعد ما PowerShell حلّه.

**الغلطة الشائعة:** تكتب [[-ErrorVariable $ev]] بالدولار. كده PowerShell بياخد **قيمة** [[$ev]] (فاضية) كاسم، والمتغير مش هيتملي.` },
            { lvl: 'تطبيق', t: R`**مسألة:** في فولدر تجربة فيه ٣ ملفات، امسح لستة من ٥ أسامي (اتنين مش موجودين) في loop بـ [[Remove-Item $f -ErrorAction SilentlyContinue -ErrorVariable +failed]]، واطبع في الآخر [[deleted 3, failed 2]].`, done: R`الأرقام مظبوطة، و [[$failed.TargetObject]] بيطلّع المسارين الناقصين بس. والـ [[+]] قبل الاسم هي اللي بتجمع بدل ما كل لفة تمسح اللي قبلها: من غيرها [[$failed.Count]] بيبقى آخر لفة بس.`, sol: R`~~~powershell
New-Item -ItemType Directory e1 | Out-Null
'a', 'b', 'c' | ForEach-Object { Set-Content "e1\$_.txt" x }
$failed = @(); $deleted = 0
foreach ($f in 'a', 'b', 'x', 'c', 'y') {
    Remove-Item "e1\$f.txt" -ErrorAction SilentlyContinue -ErrorVariable +failed
    if ($?) { $deleted++ }
}
"deleted $deleted, failed $($failed.Count)"
$failed.TargetObject
~~~

~~~text الناتج (7.7 و 5.1)
deleted 3, failed 2
C:\Users\student\lab\e1\x.txt
C:\Users\student\lab\e1\y.txt
~~~

ونفس الـ loop من غير [[+]] (على ملفات جديدة، والأسامي [['a', 'x', 'y', 'b']]):

~~~powershell
foreach ($f in 'a', 'x', 'y', 'b') { Remove-Item "e1\$f.txt" -ErrorAction SilentlyContinue -ErrorVariable lost }
'lost.Count=' + $lost.Count
~~~

~~~text الناتج
lost.Count=0
~~~

**ليه:** [[$?]] بعد [[Remove-Item]] بيقول الأمر نجح ولا لأ، فبنعدّ الناجح. [[-ErrorVariable +failed]] بيـ**زوّد** على اللي في [[$failed]] بدل ما يمسحه كل لفة، فاتجمعوا الاتنين. ومن غير [[+]] كل لفة بتبدأ المتغير من الأول: آخر لفة ([[b]]) نجحت فـ [[$lost]] فضي خالص، والخطأين ضاعوا.

**الغلطة الشائعة:** تعتمد على [[$Error]] بدل المتغير بتاعك. [[$Error]] فيه أخطاء الجلسة كلها (حتى اللي قبل السكربت)، فالعدد هيبقى غلط.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** try واحد وتحته catch لـ [[ItemNotFoundException]] و catch لـ [[RuntimeException]] و catch عام، وجرّب ٣ حاجات: ملف مش موجود بـ Stop، و [[1/$zero]] (و [[$zero = 0]])، و [[[int]'abc']]. وبعدين بدّل ترتيب أول catchين.`, done: R`في 7 الملف بيروح لـ ItemNotFound، والقسمة والتحويل الاتنين بيروحوا لـ RuntimeException: جوه القسمة [[DivideByZeroException]] في [[$_.Exception.InnerException]]، وجوه التحويل [[PSInvalidCastException]]. ولما تبدّل وتحط RuntimeException فوق، السكربت مبيشتغلش خالص: ParserError [[is already handled by a previous handler]] قبل أي سطر، في 7 و 5.1، لأن ItemNotFoundException نوع متفرّع من RuntimeException. فالمتخصص لازم يبقى فوق. (وفي 5.1 الملف بيروح لـ RuntimeException حتى والترتيب صح، لأن [[-ErrorAction Stop]] هناك بيلف الخطأ في [[ActionPreferenceStopException]].)`, sol: R`~~~powershell
$zero = 0
function Test-Catch($sb) {
    try { & $sb }
    catch [System.Management.Automation.ItemNotFoundException] { 'ItemNotFound' }
    catch [System.Management.Automation.RuntimeException] {
        $inner = if ($_.Exception.InnerException) { $_.Exception.InnerException.GetType().Name } else { '-' }
        "Runtime; inner=$inner"
    }
    catch { 'general: ' + $_.Exception.GetType().Name }
}
Test-Catch { Get-Item .\nope -ErrorAction Stop }
Test-Catch { 1 / $zero }
Test-Catch { [int]'abc' }
~~~

~~~text الناتج (7.7)
ItemNotFound
Runtime; inner=DivideByZeroException
Runtime; inner=PSInvalidCastException
~~~

وبعدين بدّلت أول catchين في ملف لوحده [[swapped.ps1]] (RuntimeException فوق):

~~~powershell swapped.ps1
"start"
try { Get-Item .\nope -ErrorAction Stop }
catch [System.Management.Automation.RuntimeException] { 'Runtime (caught first)' }
catch [System.Management.Automation.ItemNotFoundException] { 'ItemNotFound' }
~~~

~~~text الناتج (7.7): مفيش حتى "start"
ParserError: C:\Users\student\lab\swapped.ps1:4
Line |
   4 |  catch [System.Management.Automation.ItemNotFoundException] { 'ItemNot …
     |        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | Exception type System.Management.Automation.ItemNotFoundException is already handled by a previous handler.
~~~

وفي 5.1 نفس الرسالة وتحتها [[FullyQualifiedErrorId : ExceptionTypeAlreadyCaught]].

**ليه القسمة والتحويل في RuntimeException:** أخطاء .NET اللي بتحصل جوه تعبير PowerShell بتتلف في [[RuntimeException]]، والخطأ الأصلي بيبقى في [[InnerException]]. فلو عايز تفرّق بين القسمة على صفر والتحويل الغلط، بص على [[$_.Exception.InnerException]].

**ليه التبديل ParserError:** [[ItemNotFoundException]] نوع **متفرّع** من [[RuntimeException]] ([[[System.Management.Automation.ItemNotFoundException].IsSubclassOf([System.Management.Automation.RuntimeException])]] بيطلّع [[True]]). لو العام فوق، المتخصص تحته عمره ما هيتمسك، والـ parser بيرفض السكربت كله قبل ما يشغّل ولا سطر. لو شلت الـ catch المتخصص وسبت RuntimeException لوحده، بيمسك الملف عادي ([[Runtime caught it: ItemNotFoundException]]). القاعدة: الأخص فوق، والأعم تحت، والـ catch من غير نوع آخر واحد.

**فرق 5.1 اللي ظهر في التجربة:** في 5.1 أول سطر طلع [[Runtime; inner=-]] مش [[ItemNotFound]]، والترتيب صح. السبب إن [[-ErrorAction Stop]] في 5.1 بيرمي [[ActionPreferenceStopException]] (نوع من RuntimeException) والخطأ الأصلي جواه، فالـ catch بيتطابق على الغلاف. [[throw]] مباشر لـ ItemNotFoundException بيروح للـ catch المتخصص عادي في الاتنين. لو سكربتك لازم يفرّق في 5.1، اعمل catch واحد وافحص [[$_.Exception -is [System.Management.Automation.ItemNotFoundException]]] جواه.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** عايز تخبّي الأحمر بس تحتفظ بالأخطاء: [[Remove-Item nope.txt -ErrorAction Ignore -ErrorVariable ev; $ev.Count]]. الرقم مش زي ما انت مستني؛ ليه؟`, done: R`[[$ev.Count]] طلع [[0]]: [[Ignore]] بيرمي الخطأ خالص (لا شاشة ولا [[$Error]] ولا ErrorVariable). ومع [[SilentlyContinue]] نفس السطر بيطلّع [[1]]، في 7 و 5.1.`, sol: R`~~~powershell
$before = $Error.Count
Remove-Item nope.txt -ErrorAction Ignore -ErrorVariable ev
'Ignore: ev=' + $ev.Count + ' errorDelta=' + ($Error.Count - $before)
$before = $Error.Count
Remove-Item nope.txt -ErrorAction SilentlyContinue -ErrorVariable ev
'Silently: ev=' + $ev.Count + ' errorDelta=' + ($Error.Count - $before)
~~~

~~~text الناتج (7.7 و 5.1)
Ignore: ev=0 errorDelta=0
Silently: ev=1 errorDelta=1
~~~

**ليه:** [[Ignore]] معناها «اعتبر إن مفيش خطأ»: مفيش أحمر، ومفيش تسجيل في [[$Error]]، ومفيش حاجة في [[-ErrorVariable]]. أما [[SilentlyContinue]] فبتخبّي الأحمر بس، والخطأ بيتسجّل في الاتنين. فالتصليح: [[-ErrorAction SilentlyContinue -ErrorVariable ev]].

**فرق بين النسختين (من التجربة):** [[$ErrorActionPreference = 'Ignore']] في 5.1 بيرفض: [[The value Ignore is not supported for an ActionPreference variable.]]، وفي 7.7 مقبول. لو السكربت لازم يشتغل في الاتنين، حط [[Ignore]] على الأمر نفسه بس، أو [[SilentlyContinue]] في المتغير.

**الغلطة الشائعة:** تستخدم [[Ignore]] وانت محتاج تعرف بعدين إيه اللي فشل. ساعتها مفيش أي أثر تراجعه.` },
            { lvl: 'تطبيق', t: R`**اشرحها:** اعمل جدول لقيم [[-ErrorAction]] الأربعة ([[Continue]] و [[SilentlyContinue]] و [[Ignore]] و [[Stop]]): لكل واحدة على [[Get-Item nope]]، فيه أحمر على الشاشة؟ [[$Error.Count]] زاد؟ الـ catch اشتغل؟`, done: R`الجدول من تجربتك: Continue أحمر و [[$Error]] زاد ١، و SilentlyContinue من غير أحمر وزاد ١، و Ignore من غير أحمر ومزادش، و Stop هو الوحيد اللي دخل الـ catch. وكاتب سطر بيقول إمتى تستخدم كل واحدة.`, sol: R`الكود اللي طلّع الجدول: لكل قيمة بحوّل الأحمر لـ output بـ [[2>&1]] وأعدّه، وأقيس [[$Error.Count]] قبل وبعد:

~~~powershell
foreach ($a in 'Continue', 'SilentlyContinue', 'Ignore', 'Stop') {
    $before = $Error.Count
    $out = & { try { Get-Item nope -ErrorAction $a 2>&1 } catch { 'CAUGHT' } }
    $red = @($out | Where-Object { $_ -is [System.Management.Automation.ErrorRecord] }).Count
    '{0,-17} red={1} errorDelta={2} catch={3}' -f $a, $red, ($Error.Count - $before), (@($out) -contains 'CAUGHT')
}
~~~

~~~text الناتج (7.7 و 5.1)
Continue          red=1 errorDelta=1 catch=False
SilentlyContinue  red=0 errorDelta=1 catch=False
Ignore            red=0 errorDelta=0 catch=False
Stop              red=0 errorDelta=1 catch=True
~~~

| القيمة | أحمر؟ | [[$Error]] زاد؟ | catch؟ | إمتى تستخدمها |
|---|---|---|---|---|
| Continue | آه | ١ | لأ | الافتراضي: شوف الخطأ وكمّل |
| SilentlyContinue | لأ | ١ | لأ | خطأ متوقع ومش مهم، بس عايز تقدر تراجعه |
| Ignore | لأ | لأ | لأ | خطأ متوقع ومش عايز أي أثر له (زي «لو موجود امسحه») |
| Stop | لأ (راح للـ catch) | ١ | آه | أي خطأ لازم يوقف ويتعامل معاه في try / catch |

**ليه Stop بس هو اللي بيدخل الـ catch:** [[try / catch]] بيمسك الأخطاء اللي **بتوقف** بس، والـ cmdlets بترمي أخطاء مش بتوقف. [[Stop]] بيحوّلها لأخطاء بتوقف.

**الغلطة الشائعة:** [[try { Get-Item nope } catch { ... }]] من غير [[-ErrorAction Stop]]: الأحمر بيطلع والـ catch عمره ما بيشتغل.` },
          ],
          flag: "script",
          deep: {
            why: "سكربت بيلف على ١٠٠ ملف، وملف واحد مقفول. عايز تكمّل الباقي وتسجّل اللي فشل؟ ولا تقف؟ وأي error يستاهل تقف عنده؟ من غير ما تتحكم، PowerShell بيطبع أحمر ويكمّل في حاجات، ويقف في حاجات، والسكربت يخلص بـ exit 0 كأن كله تمام.",
            how: R`ليه أخطاء كتير مش بتوقف؟ لأن cmdlets زي Get-ChildItem بتشتغل على لستة: لو مسار واحد من عشرة مش موجود، منطقي تكمّل التسعة. ده الـ non-terminating error. أما حاجات زي ParserError أو [[throw]] أو قيمة parameter مرفوضة فبتوقف (terminating).

الأولوية: [[-ErrorAction]] على الأمر بتغلب [[$ErrorActionPreference]] في السكربت. فالنمط الشائع: [[$ErrorActionPreference = "Stop"]] في أول السكربت، و [[-ErrorAction SilentlyContinue]] على الأوامر اللي فشلها عادي (زي Get-Process لبرنامج ممكن يكون مقفول).

[[SilentlyContinue]] بيخبي الرسالة بس، والـ error لسه بيتسجّل في [[$Error]]. [[Ignore]] بيرميه خالص. والاتنين مش بيأثروا على البرامج الخارجية (git و npm)، دي بتتفحص بـ [[$LASTEXITCODE]] (الدرس اللي بعده).

[[$Error]] بيشيل آخر 256 error في الجلسة، و [[$Error.Clear()]] يفضّيه. ومفيد في الترمنال: لما يطلعلك error طويل، [[$Error[0] | Format-List * -Force]] بيوريك كل التفاصيل.

نوع الـ exception تعرفه بـ [[$Error[0].Exception.GetType().FullName]]، وده اللي بتكتبه في [[catch [ ]]]. أشهرهم: [[System.Management.Automation.ItemNotFoundException]] للمسار، و [[System.UnauthorizedAccessException]] للصلاحيات، و [[System.Net.WebException]] أو [[Microsoft.PowerShell.Commands.HttpResponseException]] (في 7) للـ HTTP.

[[throw]] جوه فانكشن بيوقفها ويطلع لأقرب catch. و [[Write-Error]] بيطلع non-terminating error (بيكمّل) إلا لو [[-ErrorAction Stop]]. و [[exit رقم]] في سكربت بيقفل السكربت كله، أما جوه فانكشن في الترمنال بيقفل النافذة، فاستخدم [[return]] أو [[throw]] جوه الفانكشنز.`,
            when: "أي سكربت بيشتغل لوحده من غير حد يراقبه (Task Scheduler أو CI)، لازم يقف عند الأخطاء المهمة ويخرج برقم غير صفر، ويسجّل الأخطاء اللي كمّل بعدها.",
            mistakes: R`تحط [[-ErrorAction SilentlyContinue]] على كل حاجة عشان «الأحمر يختفي»، فالسكربت يفشل بصمت. أو [[catch]] فاضي [[catch { }]] يبلع كل حاجة. أو تكتب [[exit]] جوه فانكشن في الـ profile فتقفل الترمنال. أو تفتكر إن [[-ErrorAction Stop]] هيوقف لما [[npm]] يفشل. أو تقرا [[$Error[0]]] بعد ما أمر تاني اتنفذ وتفتكره بتاع الأمر بتاعك.`
          },
          teach: R`## الفكرة: انت اللي تقرر كل error يعمل إيه

المثال بيعدّي على ٥ أدوات: [[-ErrorAction]] على أمر واحد، و [[-ErrorVariable]] تلم فيه الأخطاء، و [[catch]] لنوع معين، و [[$Error]] سجل الجلسة، و [[throw]] و [[exit]] من عندك. اتحفظ [[err.ps1]] واتشغّل بـ [[pwsh -File]] و [[powershell -File]] في فولدر فيه [[src\a.txt]] ومفيهوش [[nope]] ولا [[config.json]]، ونفس الناتج.

---

## ١. [[-ErrorAction SilentlyContinue]]

~~~powershell
Get-Item .\nope.txt -ErrorAction SilentlyContinue
~~~

مطبعش حاجة خالص. من غيرها كان هيطبع:

~~~text الناتج من Get-Item .\nope.txt
Get-Item: Cannot find path '...\nope.txt' because it does not exist.
~~~

[[-ErrorAction]] (اختصاره [[-EA]]) parameter موجود في كل الأوامر، بيقول للأمر ده بالذات يعمل إيه لو حصل error:

| القيمة | بيطبع؟ | بيكمّل؟ | بيتسجّل في [[$Error]]؟ |
|---|---|---|---|
| [[Continue]] (الافتراضي) | أيوه | أيوه | أيوه |
| [[SilentlyContinue]] | لأ | أيوه | أيوه |
| [[Ignore]] | لأ | أيوه | **لأ** |
| [[Stop]] | بيروح للـ catch | لأ | أيوه |

---

## ٢. [[-ErrorVariable problems]]

~~~powershell
Get-ChildItem .\nope, .\src -ErrorAction SilentlyContinue -ErrorVariable problems
"problems: $($problems.Count)"
~~~

~~~text الناتج
    Directory: ...\src

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a---           10/6/2026  9:40 AM              5 a.txt
problems: 1
~~~

- [[.\nope, .\src]] مسارين بفاصلة، واحد مش موجود.
- عرض محتوى src عادي، وسكت عن nope.
- [[-ErrorVariable problems]] حط الأخطاء في متغير اسمه [[$problems]]. الاسم بيتكتب **من غير** [[$]] هنا، وبيتقري بالـ [[$]] بعدين.
- [[$problems.Count]] = 1: الـ error بتاع nope.

ده النمط اللي بتستخدمه لما تلف على حاجات كتير وعايز تكمّل وتعرف كام واحد فشل.

---

## ٣. [[catch]] لنوع معين

~~~powershell
try {
    Get-Item .\nope.txt -ErrorAction Stop
} catch [System.Management.Automation.ItemNotFoundException] {
    "Not found: $($_.TargetObject)"
} catch {
    "Other error: $($_.Exception.Message)"
}
~~~

~~~text الناتج
Not found: ...\nope.txt
~~~

1. [[-ErrorAction Stop]] على الأمر ده بس، فالـ error بيروح للـ catch.
2. [[catch [النوع]]] بيمسك النوع ده بس. و [[ItemNotFoundException]] نوع «المسار مش موجود». الاسم الكامل بالـ namespace (العيلة) قبله.
3. [[$_.TargetObject]] الحاجة اللي الأمر كان بيدوّر عليها: المسار.
4. [[catch]] من غير نوع بعده: لأي error تاني. PowerShell بيجرّب الـ catch blocks بالترتيب ويختار أول واحد يناسب.

وتعرف نوع أي error بـ [[$Error[0].Exception.GetType().FullName]].

---

## ٤. [[$Error]]: سجل الجلسة

~~~powershell
$Error.Count
$Error[0].Exception.Message
~~~

~~~text الناتج
3
Cannot find path '...\nope.txt' because it does not exist.
~~~

[[$Error]] لستة جاهزة فيها كل أخطاء الجلسة، **الأحدث الأول**. ليه 3؟

~~~text
السطر الأول    SilentlyContinue  →  اتسجّل (1)
السطر التاني   nope              →  اتسجّل (2)
جوه الـ try    Stop              →  اتسجّل (3)
~~~

[[SilentlyContinue]] خبّى الرسالة بس، والـ error اتسجّل. ولما غيّرت أول سطر لـ [[-ErrorAction Ignore]] الرقم بقى [[2]]. و [[$Error[0]]] آخر error، ورسالته من [[.Exception.Message]].

> [[$Error]] بيتراكم في نفس الجلسة، فشغّل السكربت بـ [[pwsh -File]] عشان تاخد رقم نضيف.

---

## ٥. [[throw]]: error من عندك

~~~powershell
function Get-Config([string]$Path) {
    if (-not (Test-Path $Path)) { throw "Config file '$Path' is missing" }
    Get-Content $Path -Raw | ConvertFrom-Json
}
try { Get-Config .\config.json } catch { "Failed: $_" }
~~~

~~~text الناتج
Failed: Config file '.\config.json' is missing
~~~

- [[function Get-Config([string]$Path)]] شكل مختصر للـ parameters: بين أقواس بعد الاسم بدل [[param()]].
- [[throw "..."]] بيطلّع error بيوقف الفانكشن على طول (terminating)، فالسطر اللي بعده مش بيتنفذ.
- لو الملف موجود: [[Get-Content -Raw]] يقراه كنص واحد، و [[ConvertFrom-Json]] يحوّله object.
- [["Failed: $_"]]: الـ [[$_]] لوحده جوه نص بيطلع رسالة الـ error.

---

## ٦. [[exit 2]]

~~~powershell
exit 2
~~~

بيقفل السكربت ويرجّع [[2]]. بعد التشغيل [[$LASTEXITCODE]] في الترمنال كان [[2]]. أي رقم غير صفر يعني فشل، وتقدر تخلي كل رقم ليه معنى (1 فشل عام، 2 config ناقص...).

---

## الخلاصة

| عايز | استخدم |
|---|---|
| اسكت عن error متوقع | [[-ErrorAction SilentlyContinue]] (أو [[Ignore]] من غير تسجيل) |
| خلّي الـ catch يشوفه | [[-ErrorAction Stop]] |
| اعرف كام فشل وكمّل | [[-ErrorVariable name]] وبعدين [[$name.Count]] |
| اتعامل مع نوع معين | [[catch [Type] { }]] وبعده [[catch { }]] |
| آخر error | [[$Error[0]]] |
| أوقف برسالتك | [[throw "..."]] |
| قول للي شغّلك إنك فشلت | [[exit 2]] |`,
          lines: [
            R`بيحاول يجيب ملف مش موجود. [[-ErrorAction SilentlyContinue]] بيقول للأمر ده بس «لو فشلت متطبعش error وكمّل»، فمفيش أحمر على الشاشة والسكربت ماشي. الـ error لسه بيتسجّل في [[$Error]].`,
            R`مسارين، واحد مش موجود والتاني موجود: [[Get-ChildItem]] بيكمّل ويعرض محتوى src، و [[-ErrorVariable problems]] بيحط الأخطاء في متغير اسمه [[$problems]]. اسم المتغير بيتكتب من غير [[$]] هنا.`,
            R`بيطبع عدد الأخطاء اللي اتمسكت في [[$problems]]: 1 (المسار الغلط). كده تقدر تعرف حصل فشل من غير ما تطبع أحمر.`,
            R`بيفتح [[try]] عشان نمسك الـ error بنفسنا ونقرّر نعمل إيه.`,
            R`نفس الأمر بس بـ [[-ErrorAction Stop]]: بيحوّل الـ error لـ terminating فيوقف ويروح للـ catch. ده أحسن من تغيير [[$ErrorActionPreference]] لما عايز أمر واحد بس يتصرف كده.`,
            R`catch لنوع error معيّن بس: ItemNotFoundException يعني «المسار مش موجود». النوع بين أقواس مربعة بعد [[catch]]، وكده تقدر تتعامل مع كل نوع بطريقة.`,
            R`جوه الـ catch [[$_]] هو الـ error، و [[.TargetObject]] الحاجة اللي الأمر كان شغال عليها لما فشل، هنا المسار الكامل للملف اللي ملقاهوش.`,
            R`catch من غير نوع: بيمسك أي error تاني مش من النوع اللي فوق، زي مثلًا مفيش صلاحية. لازم ييجي بعد الـ catch المتخصص، لأن PowerShell بيختار أول catch يناسب.`,
            R`بيطبع رسالة الـ error. [[$_.Exception.Message]] النص بس، و [[$( )]] لازمة عشان تقرا property جوه النص.`,
            R`بيقفل الـ try/catch.`,
            R`[[$Error]] لستة فيها كل أخطاء الجلسة (الأحدث الأول)، حتى اللي اتخبت بـ SilentlyContinue. لو عايز الأمر ميتسجّلش هنا خالص استخدم [[-ErrorAction Ignore]].`,
            R`[[$Error[0]]] آخر error حصل، و [[.Exception.Message]] رسالته. مفيد في الترمنال لما حاجة فشلت والرسالة طارت لفوق.`,
            R`فانكشن بتقرا ملف config، وبتاخد المسار كـ parameter نوعه نص (الأقواس بعد الاسم طريقة مختصرة لـ [[param()]]).`,
            R`لو الملف مش موجود، [[throw]] بيرمي error برسالة واضحة ويوقف الفانكشن فورًا. أحسن من إنك تسيب [[Get-Content]] يفشل برسالة عامة، لأن رسالتك بتقول بالظبط إيه الناقص.`,
            R`بيقرا الملف كله كنص واحد ([[-Raw]]، من غيرها بيرجع array سطور)، ويحوّله لـ object بـ [[ConvertFrom-Json]]. ده اللي الفانكشن بترجّعه.`,
            R`بيقفل الفانكشن.`,
            R`بينادي الفانكشن جوه try/catch، ولو رمت بيطبع «Failed:» ورسالة الـ throw. [[$_]] جوه نص بيتحوّل لرسالة الـ error على طول.`,
            R`بيقفل السكربت برقم خروج 2. اللي شغّله (CMD أو Task Scheduler أو CI) بيقرا الرقم ده في [[$LASTEXITCODE]] أو [[%ERRORLEVEL%]]، وتقدر تستخدم أرقام مختلفة لأنواع فشل مختلفة.`
          ],
          sol: R`جربته على PowerShell 7.6 و 5.1 والناتج واحد: أول سطر مطبعش حاجة، والتاني طبع محتوى src (جدول فيه [[a.txt]]) وكمّل من غير ما يشتكي من nope، و [[problems: 1]]، و [[Not found: ...\nope.txt]] من الـ catch المتخصص، و [[3]] لـ [[$Error.Count]] (الاتنين اللي اتخبوا والتالت بتاع Stop)، و [[Cannot find path '...\nope.txt' because it does not exist.]]، و [[Failed: Config file '.\config.json' is missing]]. و [[$LASTEXITCODE]] بعد السكربت [[2]].

مع [[-ErrorAction Ignore]] في أول سطر، [[$Error.Count]] بقى [[2]] بدل 3: Ignore مش بيسجّل. (شغّله بـ [[pwsh -File .\err.ps1]] أو في نافذة جديدة، لأن [[$Error]] بيتراكم في نفس الجلسة: لما شغلتهم ورا بعض في نفس النافذة التاني طلع 6.) ولو شغلت السكربت بالـ copy والـ paste في الترمنال بدل ما تحفظه، [[exit 2]] هيقفل النافذة نفسها، عشان كده لازم يبقى ملف.`
        },
        {
          cmd: "$LASTEXITCODE",
          title: "اعرف إن docker أو npm فشل جوه PowerShell",
          desc: R`[[$ErrorActionPreference = "Stop"]] و try/catch مبيمسكوش فشل البرامج الخارجية (docker، npm، git) في Windows PowerShell 5.1، لأنها مش بترمي exception، بترجع exit code بس. فبعد كل أمر خارجي مهم افحص [[$LASTEXITCODE]]. وفي PowerShell 7.4+ [[$PSNativeCommandUseErrorActionPreference = $true]] بيخلي الفشل ده يوقف السكربت لوحده.`,
          example: R`$ErrorActionPreference = "Stop"
function Assert-Ok($what) { if ($LASTEXITCODE -ne 0) { throw "$what failed (exit $LASTEXITCODE)" } }

docker info > $null;             Assert-Ok "Docker Desktop"
docker compose build --no-cache; Assert-Ok "compose build"
npm run build;                   Assert-Ok "npm build"
# PowerShell 7.4+ بس:
$PSNativeCommandUseErrorActionPreference = $true`,
          try: R`في فولدر مفيهوش package.json شغّل [[try { npm run build } catch { "caught" }]]، ولاحظ إن caught متطبعتش، وبعدين اطبع [[$LASTEXITCODE]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[cmd /c exit 3]] وبعدها على طول [["$LASTEXITCODE $?"]]، وبعدين [[$?]] لوحده في سطر جديد.`, done: R`الأول بيطبع [[3 False]]، والتاني [[True]]: [[$?]] بيتكلم عن آخر أمر بس (اللي هو الطباعة)، أما [[$LASTEXITCODE]] بيفضل [[3]] لحد ما برنامج خارجي تاني يشتغل.`, sol: R`~~~powershell
cmd /c exit 3
"$LASTEXITCODE $?"
$?
~~~

~~~text الناتج (7.7 و 5.1)
3 False
True
~~~

**ليه:** [[cmd /c exit 3]] برنامج خارجي خرج بـ 3، فـ PowerShell حط 3 في [[$LASTEXITCODE]] وخلّى [[$?]] = False. السطر التاني قرا الاتنين قبل أي أمر تاني. بس السطر التاني نفسه أمر ونجح، فـ [[$?]] في السطر التالت بقى True. أما [[$LASTEXITCODE]] بيفضل 3 لحد ما برنامج خارجي تاني يشتغل.

**الغلطة الشائعة:** تطبع حاجة الأول وبعدين تسأل [[$?]]. لازم تحفظه في متغير على طول: [[$ok = $?]].` },
            { lvl: 'تطبيق', t: R`**ابني:** function [[Invoke-Native]] بتشغّل أي برنامج خارجي وتعمل [[throw]] لو [[$LASTEXITCODE]] مش صفر والرسالة فيها الكود، وجرّبها بـ [[git rev-parse --show-toplevel]] في فولدر مش ريبو.`, done: R`الرسالة فيها [[exit 128]] (كود git لـ «not a git repository»)، و [[try / catch]] حوالين النداء بيمسكها. ومن غير الـ function، [[try]] لوحده مكانش هيحس بحاجة.`, sol: R`~~~powershell
function Invoke-Native {
    param([Parameter(Mandatory)][string]$Exe, [string[]]$Arguments)
    & $Exe @Arguments
    if ($LASTEXITCODE -ne 0) { throw "'$Exe $Arguments' failed with exit $LASTEXITCODE" }
}
Set-Location C:\Users\student\lab\notrepo     # فولدر مش ريبو
try { Invoke-Native git rev-parse, --show-toplevel 2>$null } catch { 'caught: ' + $_.Exception.Message }
'--- plain try'
try { git rev-parse --show-toplevel 2>$null; 'try did not notice, exit=' + $LASTEXITCODE } catch { 'caught' }
~~~

~~~text الناتج (7.7 و 5.1)
caught: 'git rev-parse --show-toplevel' failed with exit 128
--- plain try
try did not notice, exit=128
~~~

**ليه:** البرامج الخارجية مبترميش exceptions؛ بتسيب رقم في [[$LASTEXITCODE]] بس. فـ [[try]] حوالين [[git]] مباشرة مبيحسّش بحاجة وبيكمّل. الـ function بتحوّل الرقم لـ [[throw]]، والـ [[throw]] بيوقف وبيتمسك. [[@Arguments]] splatting للّستة عشان كل عنصر يوصل argument لوحده. و [[2>$null]] خبّى رسالة git الحمرا ([[fatal: not a git repository]]).

**ملاحظة التجربة:** فولدر التجربة كان جوه فولدر فيه ريبو أكبر، فـ git كان هيلاقي الريبو اللي فوق. اتعمل [[$env:GIT_CEILING_DIRECTORIES]] = فولدر التجربة عشان git ميطلعش فوقه.

**الغلطة الشائعة:** تفحص [[$LASTEXITCODE]] بعد سطر تاني بيشغّل برنامج خارجي (حتى [[git status]] للطباعة): الرقم هيبقى بتاع آخر واحد، مش الخطوة اللي كنت عايز تتأكد منها.` },
            { lvl: 'تحدي', t: R`**مسألة:** [[robocopy]] بيرجّع ٠ لحد ٧ لما ينجح (كل رقم معناه حاجة: ٠ مفيش جديد، ١ اتنسخ ملفات...) و ٨ أو أكتر لما يفشل. اكتب سكربت بينسخ فولدر تجربة بيه ويعتبره فشل بس لو الكود ٨ أو أكتر.`, done: R`أول تشغيلة الكود [[1]] والسكربت بيقول OK، والتانية [[0]] (مفيش جديد) وبرضه OK، ولو المصدر مش موجود الكود [[16]] والسكربت بيخرج بـ [[exit 1]]. وسكربت بيقول [[-ne 0]] كان هيعتبر أول تشغيلة ناجحة فشل.`, sol: R`~~~powershell rcopy.ps1
param([string]$Src, [string]$Dst)
robocopy $Src $Dst /E /NFL /NDL /NJH /NJS /NP | Out-Null
$code = $LASTEXITCODE
if ($code -ge 8) { "robocopy FAILED (code $code)"; exit 1 }
"OK (robocopy code $code)"
exit 0
~~~

~~~text الناتج (rsrc فيه ملفين؛ 7.7 و 5.1)
> .\rcopy.ps1 -Src rsrc -Dst rdst; "exit $LASTEXITCODE"
OK (robocopy code 1)
exit 0
> .\rcopy.ps1 -Src rsrc -Dst rdst; "exit $LASTEXITCODE"
OK (robocopy code 0)
exit 0
> .\rcopy.ps1 -Src nosrc -Dst rdst2; "exit $LASTEXITCODE"
robocopy FAILED (code 16)
exit 1
~~~

**ليه:** robocopy مش ماشي على قاعدة «صفر = نجاح». الكود bits: 1 اتنسخ ملفات، 2 فيه ملفات زيادة في الهدف، 4 فيه اختلافات، و 8 فأكتر فشل حقيقي (16 = مشكلة كبيرة زي مصدر مش موجود). فالفحص [[-ge 8]]. وبنحفظ [[$LASTEXITCODE]] في [[$code]] على طول قبل أي أمر خارجي تاني يغيّره. والـ flags [[/NFL /NDL /NJH /NJS /NP]] بتقلل الكلام عشان الناتج يبقى السطر بتاعنا بس.

**الغلطة الشائعة:** [[if ($LASTEXITCODE -ne 0) { exit 1 }]]: أول تشغيلة (كود 1 = نسخ ناجح) هتتحسب فشل، والـ CI هيقع على نسخة سليمة.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[cmd /c exit 0; Get-Item nope -ErrorAction SilentlyContinue; $LASTEXITCODE]]، وبعدين سكربت [[s4.ps1]] فيه [[exit 4]] تشغّله بـ [[.\s4.ps1]] وتطبع [[$LASTEXITCODE]]. توقّع الرقمين.`, done: R`الأول [[0]]: الـ cmdlets مبتلمسش [[$LASTEXITCODE]] حتى لو فشلت. والتاني [[4]]: [[exit]] في سكربت بيحط الرقم فيه. في 7 و 5.1.`, sol: R`~~~powershell
cmd /c exit 0; Get-Item nope -ErrorAction SilentlyContinue; $LASTEXITCODE
Set-Content s4.ps1 'exit 4'
.\s4.ps1; $LASTEXITCODE
~~~

~~~text الناتج (7.7 و 5.1)
0
4
~~~

**ليه:** [[Get-Item]] cmdlet، والـ cmdlets مبتلمسش [[$LASTEXITCODE]] خالص حتى لو فشلت (فشلها في [[$?]] و [[$Error]])، فالرقم فضل 0 من [[cmd]]. أما [[exit 4]] في سكربت [[.ps1]] بيحط 4 في [[$LASTEXITCODE]]، زي برنامج خارجي بالظبط.

**الغلطة الشائعة:** تسأل [[$LASTEXITCODE]] بعد cmdlet عشان تعرف نجح ولا لأ. الرقم ده قديم من آخر برنامج خارجي؛ اسأل [[$?]] أو استخدم [[-ErrorAction Stop]].` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** في 7.4 وأحدث: [[$ErrorActionPreference = 'Stop'; $PSNativeCommandUseErrorActionPreference = $true; try { cmd /c exit 2 } catch { $_.Exception.Message }]]. شغّله في 7 وفي 5.1.`, done: R`7 دخل الـ catch بـ [[Program "cmd.exe" ended with non-zero exit code: 2 (0x00000002).]]، و 5.1 مدخلش (المتغير ملوش معنى هناك) و [[$LASTEXITCODE]] بـ [[2]]. فالسكربت اللي لازم يشتغل في الاتنين يفضل يسأل [[$LASTEXITCODE]] بنفسه.`, sol: R`~~~powershell
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $true
try { cmd /c exit 2; 'no catch, LASTEXITCODE=' + $LASTEXITCODE } catch { $_.Exception.Message }
~~~

~~~text الناتج (7.7)
Program "cmd.exe" ended with non-zero exit code: 2 (0x00000002).
~~~

~~~text الناتج (5.1)
no catch, LASTEXITCODE=2
~~~

**ليه:** من 7.4، لو [[$PSNativeCommandUseErrorActionPreference]] = True، أي برنامج خارجي بيخرج بكود غير صفر بيعمل خطأ، ومع [[$ErrorActionPreference = 'Stop']] الخطأ ده بيوقف وبيدخل الـ catch. في 5.1 المتغير ده مالوش أي معنى (مجرد متغير عادي)، فالسطر كمّل والكود في [[$LASTEXITCODE]].

**الخلاصة العملية:** السكربت اللي لازم يشتغل في الاتنين يفضل يفحص [[$LASTEXITCODE]] بنفسه بعد كل برنامج خارجي (زي [[Invoke-Native]] في التمرين التاني).

**الغلطة الشائعة:** تشغّل robocopy تحت الإعداد ده في 7: كود 1 (نسخ ناجح) هيتحسب خطأ ويوقف السكربت.` },
          ],
          flag: "script",
          deep: {
            why: R`كتبت سكربت ديبلوي بـ PowerShell، وحطيت [[$ErrorActionPreference = "Stop"]] وكل حاجة جوه try/catch، وفاكر إنه هيقف لو حاجة فشلت. الـ build بتاع docker يفشل، والسكربت يكمّل عادي ويعمل up بالصورة القديمة ويطبع «Done».`,
            how: R`PowerShell فيه نوعين أوامر: cmdlets (زي [[Copy-Item]]) بترمي errors كـ objects، ودي اللي [[$ErrorActionPreference]] و try/catch بيتعاملوا معاها. والبرامج الخارجية (أي exe: docker، git، npm، node) مبيعرفوش حاجة عن PowerShell، كل اللي بيرجعوه رقم exit code زي في bash.

PowerShell بيحفظ الرقم ده في [[$LASTEXITCODE]] بعد كل برنامج خارجي: 0 نجح، وأي حاجة تانية فشل. و [[$?]] في PowerShell مش زي bash: ده true أو false، وفي 5.1 ممكن يبقى false لمجرد إن البرنامج كتب على stderr.

فالحل الآمن: بعد كل أمر خارجي مهم افحص الرقم. والفانكشن [[Assert-Ok]] بتختصر ده لسطر: لو الرقم مش صفر ترمي exception، ومع Stop السكربت يقف (أو يروح للـ catch لو فيه).

و [[> $null]] بيرمي الـ output العادي، فتفحص «Docker شغال؟» من غير ما يطبعلك صفحة معلومات. متكتبهاش [[*> $null]] أو [[2>$null]]: في 5.1 مع Stop، توجيه الـ stderr بتاع برنامج خارجي بيحوّل أي سطر فيه لـ NativeCommandError يوقف السكربت قبل ما توصل للفحص، حتى لو البرنامج نجح وكتب تحذير بس (نفس حكاية درس [[cmd /c ... > log 2>&1]]).

وفي PowerShell 7.4 وأحدث، المتغير [[$PSNativeCommandUseErrorActionPreference]] بيخلي أي برنامج خارجي يرجع غير صفر يتعامل كـ error، فـ Stop يوقف عليه لوحده. بس ده مش موجود في Windows PowerShell 5.1 اللي جاي مع ويندوز.`,
            when: "أي سكربت بيشغّل docker أو npm أو git أو dotnet وبيعتمد إن الخطوة اللي قبلها نجحت.",
            mistakes: R`في مشروع حقيقي كان سكربت deploy.ps1 معتمد على try/catch يمسك فشل docker، ومفيش ولا فحص لـ [[$LASTEXITCODE]]، فالـ build يفشل والسكربت يكمّل. وفي مشروع تاني [[$ErrorActionPreference = "Stop"]] كان موجود، والسكربت برضه مكانش بيقف لو npm فشل. وخلي بالك: [[$LASTEXITCODE]] بيتغيّر مع كل برنامج خارجي، فافحصه على طول بعد الأمر، مش بعد ما تشغّل حاجة تانية.`
          },
          teach: R`## الفكرة: فانكشن صغيرة بتفحص بعد كل برنامج خارجي

docker و npm و git مبيرموش errors في PowerShell، بيرجّعوا exit code بس. فالمثال بيعمل فانكشن [[Assert-Ok]] تبص على الرقم بعد كل برنامج، ولو مش صفر تحوّله error حقيقي يوقف السكربت. اتحفظ كملف واتشغّل في PowerShell 7.6 و 5.1 في فولدر مفيهوش [[compose.yaml]] ولا [[package.json]]، و Docker Desktop شغال.

---

## ١. [[$ErrorActionPreference = "Stop"]]

~~~powershell
$ErrorActionPreference = "Stop"
~~~

أي error من أوامر PowerShell يوقف السكربت. وده بيشمل الـ [[throw]] اللي هنعمله في [[Assert-Ok]].

---

## ٢. الفانكشن: [[Assert-Ok]]

~~~powershell
function Assert-Ok($what) { if ($LASTEXITCODE -ne 0) { throw "$what failed (exit $LASTEXITCODE)" } }
~~~

نفكّها:

| الحتة | معناها |
|---|---|
| [[function Assert-Ok($what)]] | فانكشن بـ parameter واحد اسمه [[$what]]: اسم الخطوة. الأقواس بعد الاسم شكل مختصر لـ [[param()]] |
| [[$LASTEXITCODE]] | الرقم اللي آخر برنامج خارجي رجّعه. 0 نجح |
| [[-ne 0]] | مش صفر، يعني فشل |
| [[throw "..."]] | اطلّع error برسالة فيها اسم الخطوة والرقم |

و [[Assert]] كلمة معناها «اتأكد إن»، فالاسم بيتقري «اتأكد إن الخطوة نجحت».

---

## ٣. التلات خطوات

~~~powershell
docker info > $null;             Assert-Ok "Docker Desktop"
docker compose build --no-cache; Assert-Ok "compose build"
npm run build;                   Assert-Ok "npm build"
~~~

كل سطر أمرين بينهم [[;]]: البرنامج، وبعده على طول الفحص. والمسافات قبل [[Assert-Ok]] للترتيب بس.

### [[docker info > $null]]

[[docker info]] بيسأل Docker Engine عن معلوماته، ولو Docker Desktop مقفول بيفشل. و [[> $null]] بيرمي الصفحة الطويلة اللي بيطبعها، عشان احنا عايزين نعرف نجح ولا لأ بس. وزوّدت سطر بعده يطبع الرقم، فطلع [[docker ok, exit 0]].

### [[docker compose build --no-cache]]

بيبني صور المشروع من ملف compose، و [[--no-cache]] من الأول من غير الـ cache. في فولدر مفيهوش compose فشل:

~~~text الناتج (PowerShell 7)
no configuration file provided: not found
Exception: ...\d.ps1:2
     | compose build failed (exit 1)
~~~

السطر الأول من docker نفسه، وبعده الـ [[throw]] بتاعنا برسالته. والسكربت **وقف هنا**: سطر npm متنفذش أصلًا. وبعد التشغيل [[$LASTEXITCODE]] كان [[1]]، لأن السكربت وقع بـ error. وفي 5.1 نفس الرسالة بالشكل الأحمر القديم ([[At ...\d.ps1:2 char:56]]).

---

## ٤. السطر الأخير: [[$PSNativeCommandUseErrorActionPreference]]

~~~powershell
$PSNativeCommandUseErrorActionPreference = $true
~~~

ده متغير في PowerShell 7.4 وأحدث، اسمه طويل بس معناه: «اعتبر أي برنامج خارجي (native command) رجع غير صفر error، وطبّق عليه [[$ErrorActionPreference]]». مع [[Stop]]، السكربت يقف لوحده من غير [[Assert-Ok]].

جربت الـ solCode في 7.6 في فولدر مفيهوش package.json:

~~~text الناتج
exit code: -4058
caught: Program "node.exe" ended with non-zero exit code: -4058 (0xFFFFF026).
~~~

- السطر الأول: من غير المتغير، الـ catch **ممسكش** حاجة، والرقم بس اتغيّر.
- التاني: بعد ما شغّلت المتغير، نفس الأمر دخل الـ catch. والرسالة بتقول [[node.exe]] مش npm، لأن npm على ويندوز سكربت بيشغّل node.

وفي 5.1 نفس الـ solCode طبع [[exit code: -4058]] بس، والتاني ملوش أي تأثير: المتغير ده مش موجود في 5.1.

---

## الخلاصة

| النسخة | تعرف إن برنامج خارجي فشل إزاي |
|---|---|
| 5.1 و 7 | [[$LASTEXITCODE]] بعد الأمر على طول، أو فانكشن زي [[Assert-Ok]] |
| 7.4 وأحدث | كمان [[$PSNativeCommandUseErrorActionPreference = $true]] مع [[Stop]] |

و [[$LASTEXITCODE]] بيتغيّر مع كل برنامج، فافحصه في نفس السطر.`,
          lines: [
            R`بيخلي أي error من cmdlet يوقف السكربت. خلي بالك إنه مش بيأثر على البرامج الخارجية (docker و npm): فشلهم مبيرميش error، وعشان كده محتاجين الفانكشن اللي تحت.`,
            R`فانكشن بتفحص [[$LASTEXITCODE]] (رقم خروج آخر برنامج خارجي): لو مش صفر، [[throw]] بيوقف السكربت برسالة فيها اسم الخطوة والرقم. بتاخد اسم الخطوة في [[$what]] عشان تعرف مين اللي فشل.`,
            R`بيشغّل [[docker info]] عشان يتأكد إن Docker شغال. [[> $null]] بيرمي الناتج العادي بس، والـ stderr بيفضل يطلع على الشاشة؛ ده مقصود، لأن تحويل الـ stderr في 5.1 مع Stop كان هيوقف السكربت على أول سطر تحذير. الـ [[;]] بتفصل بين أمرين على نفس السطر، فبعده على طول [[Assert-Ok]] بتفحص.`,
            R`بيبني صور Docker من الأول ([[--no-cache]] يتجاهل الكاش ويبني كل طبقة تاني)، وبعدها [[Assert-Ok]] بتفحص؛ لو البناء فشل السكربت بيقف هنا ومش بيكمّل على صور بايظة.`,
            R`بيبني الفرونت بـ npm، وبعدها نفس الفحص. من غير [[Assert-Ok]] لو البناء فشل السكربت كان هيكمّل للخطوة اللي بعدها كأن مفيش حاجة.`,
            R`في PowerShell 7.4 وأحدث: لما يبقى True، أي برنامج خارجي يخرج برقم غير صفر بيتعامل كـ error بيحترم [[$ErrorActionPreference]]، فمع Stop بيوقف لوحده من غير [[Assert-Ok]]. في 5.1 المتغير ده ملوش أي تأثير، فالفانكشن هي الطريقة اللي بتشتغل في الاتنين.`
          ],
          sol: R`[[try { npm run build } catch { "caught" }]] هيطلع كلام npm الأحمر، لكن [[caught]] مش هتظهر. و [[$LASTEXITCODE]] بعدها رقم غير 0 (جربتها في PowerShell 7.5 على لينكس فطلع [[1]] مع missing script و [[254]] من غير package.json). يعني PowerShell شاف npm خلص، ومش شايف إن ده فشل.

لو شغلت في PowerShell 7.4+ [[$PSNativeCommandUseErrorActionPreference = $true]] مع [[$ErrorActionPreference = "Stop"]] قبلها، نفس السطر بيدخل الـ catch. جربتها وطلع [[Program "npm" ended with non-zero exit code: 1.]]. في 5.1 المتغير ده ملوش أي تأثير، فافحص [[$LASTEXITCODE]] بإيدك.`,
          solCode: R`$ErrorActionPreference = "Stop"
try { npm run build } catch { "caught" }
"exit code: $LASTEXITCODE"

# PowerShell 7.4+
$PSNativeCommandUseErrorActionPreference = $true
try { npm run build } catch { "caught: $($_.Exception.Message)" }`
        },
        {
          cmd: "$PSScriptRoot",
          title: "شغّل السكربت من فولدره مهما اتفتح منين",
          desc: R`[[$PSScriptRoot]] مسار الفولدر اللي فيه السكربت نفسه. [[Set-Location $PSScriptRoot]] في أول السكربت بيخلي المسارات النسبية تشتغل مهما كان الترمنال واقف فين، و [[Join-Path $PSScriptRoot ...]] أحسن من مسار ثابت من جهازك. زي [[%~dp0]] في bat و [[dirname "$0"]] في bash.`,
          example: R`Set-Location $PSScriptRoot
$dist = Join-Path $PSScriptRoot "frontend\dist"
Write-Host "Script file: $PSCommandPath"
Write-Host "Working in:  $(Get-Location)"
if (-not (Test-Path $dist)) { npm run build }`,
          try: R`اعمل where.ps1 فيه [[Write-Host $PSScriptRoot (Get-Location)]]، وشغّله مرة من فولدره ومرة من [[C:\]] بالمسار الكامل، وقارن.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** سكربت بيطبع [[$PSScriptRoot]] و [[$PSCommandPath]] و [[Split-Path $PSCommandPath -Leaf]]، وشغّله من فولدر تاني بالمسار الكامل.`, done: R`الأول فولدر السكربت، والتاني المسار كامل بالاسم، والتالت اسم الملف بس، ومفيش ولا واحد فيهم بيتغيّر لما تشغّله من مكان تاني.`, sol: R`~~~powershell C:\Users\student\lab\sr\where.ps1
"root: $PSScriptRoot"
"path: $PSCommandPath"
"leaf: $(Split-Path $PSCommandPath -Leaf)"
~~~

~~~text الناتج (7.7 و 5.1)
> Set-Location C:\
> & C:\Users\student\lab\sr\where.ps1
root: C:\Users\student\lab\sr
path: C:\Users\student\lab\sr\where.ps1
leaf: where.ps1
~~~

**ليه:** التلاتة بيتحسبوا من **مكان الملف** مش من المكان اللي انت واقف فيه، فانت واقف في [[C:\]] والناتج فولدر السكربت. [[$PSScriptRoot]] = الفولدر، و [[$PSCommandPath]] = المسار كامل بالاسم، و [[Split-Path -Leaf]] بيقطع الاسم بس.

**الغلطة الشائعة:** تستخدم [[$PWD]] أو [[Get-Location]] عشان تعرف السكربت فين. دول المكان الحالي، وبيتغيروا حسب انت فاتح الترمنال منين.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** [[show-config.ps1]] بيقرا [[config.json]] اللي جنبه بـ [[Join-Path $PSScriptRoot 'config.json']]، ونسخة تانية منه بـ [[.\config.json]]. شغّل الاتنين وانت واقف في [[C:\]].`, done: R`نسخة [[$PSScriptRoot]] بتقرا الملف، ونسخة [[.\]] بتطلّع [[Cannot find path 'C:\config.json' because it does not exist.]].`, sol: R`~~~powershell show-config.ps1
(Get-Content (Join-Path $PSScriptRoot 'config.json') -Raw | ConvertFrom-Json).port
~~~

~~~powershell show-config-dot.ps1
(Get-Content .\config.json -Raw -ErrorAction Stop | ConvertFrom-Json).port
~~~

~~~text الناتج (config.json فيه { "port": 8080 }؛ 7.7 و 5.1)
> Set-Location C:\
> & C:\Users\student\lab\sr\show-config.ps1
8080
> & C:\Users\student\lab\sr\show-config-dot.ps1
Cannot find path 'C:\config.json' because it does not exist.
~~~

**ليه:** [[.\]] معناها «الفولدر اللي **انت** واقف فيه دلوقتي»، فالنسخة التانية دوّرت على [[C:\config.json]]. [[$PSScriptRoot]] ثابت على فولدر السكربت، فالأولى لقت الملف من أي مكان. (الرسالة في 7 قبلها [[Get-Content:]] وفي 5.1 [[Get-Content :]] لو مش ماسكها في catch.)

**الغلطة الشائعة:** السكربت بيشتغل معاك وانت جوه فولدره، فتفتكره سليم، ويقع أول ما Task Scheduler أو زميلك يشغّله من مكان تاني.` },
            { lvl: 'تحدي', t: R`**مسألة:** استخدم [[$PSScriptRoot]] في القيمة الافتراضية لـ parameter ([[param([string]$Cfg = (Join-Path $PSScriptRoot 'config.json'))]])، وكمان جوه ملف [[lib\helper.ps1]] بتعمله dot-source من السكربت، واطبع الاتنين.`, done: R`القيمة الافتراضية بتطلع مسار فولدر السكربت في 7.7 و 5.1، وجوه [[helper.ps1]] الـ [[$PSScriptRoot]] بيبقى فولدر [[lib]] (فولدر الملف نفسه) مش فولدر السكربت اللي ناداه. فلو الـ helper بيقرا ملفات جنبه، يستخدم [[$PSScriptRoot]] بتاعه هو.`, sol: R`~~~powershell main.ps1
param([string]$Cfg = (Join-Path $PSScriptRoot 'config.json'))
"default Cfg: $Cfg"
. (Join-Path $PSScriptRoot 'lib\helper.ps1')
~~~

~~~powershell lib\helper.ps1
"helper sees: $PSScriptRoot"
~~~

~~~text الناتج (من C:\؛ 7.7 و 5.1)
> & C:\Users\student\lab\sr\main.ps1
default Cfg: C:\Users\student\lab\sr\config.json
helper sees: C:\Users\student\lab\sr\lib
~~~

**ليه:** القيمة الافتراضية بتتحسب جوه السكربت، فـ [[$PSScriptRoot]] متاح فيها. وجوه [[helper.ps1]] حتى وهو dot-sourced (شغال في نفس الـ scope بتاع main)، [[$PSScriptRoot]] بيتكلم عن **الملف اللي فيه السطر**، يعني [[lib]]. ده مفيد: كل ملف يقدر يوصل للملفات اللي جنبه هو.

**الغلطة الشائعة:** الـ helper يقرا [[(Join-Path $PSScriptRoot 'config.json')]] وهو فاكر إنه هيلاقي config اللي جنب main. هيدوّر في [[lib\config.json]]. لو محتاج فولدر main، ابعته للـ helper كـ parameter أو استخدم [[Split-Path $PSScriptRoot]] (الفولدر اللي فوق).` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** نسخت سطر [[Join-Path $PSScriptRoot 'config.json']] من سكربت ولزقته في الترمنال على طول. اقرا الرسالة، واكتب نسخة تشتغل في الحالتين.`, done: R`الرسالة [[Cannot bind argument to parameter 'Path' because it is an empty string.]]: برّه سكربت [[$PSScriptRoot]] فاضي. والنسخة [[$here = if ($PSScriptRoot) { $PSScriptRoot } else { $PWD.Path }]] وبعدها [[Join-Path $here 'config.json']] بتشتغل في الترمنال وجوه سكربت.`, sol: R`~~~text الرسالة لما لزقت السطر في الترمنال (7.7)
Join-Path: Cannot bind argument to parameter 'Path' because it is an empty string.
~~~

(في 5.1 نفسها بس [[Join-Path :]] بمسافة.)

~~~powershell
$here = if ($PSScriptRoot) { $PSScriptRoot } else { $PWD.Path }
Join-Path $here 'config.json'
~~~

~~~text الناتج في الترمنال (واقف في C:\Users\student\lab)
C:\Users\student\lab\config.json
~~~

وجوه سكربت بيطلّع فولدر السكربت.

**ليه:** برّه أي سكربت [[$PSScriptRoot]] نص فاضي، و [[Join-Path]] مبيقبلش [[-Path]] فاضي. الـ [[if]] بيرجع [[$PSScriptRoot]] لو فيه قيمة، وإلا الفولدر الحالي. [[$PWD.Path]] نص عادي (من غير [[.Path]] هيبقى object من نوع PathInfo؛ بيشتغل مع Join-Path بس النص أوضح).

**الغلطة الشائعة:** تجرّب سطور السكربت في الترمنال واحد واحد وتتلخبط لما تلاقي [[$PSScriptRoot]] فاضي. ده طبيعي؛ جرّب بتشغيل الملف نفسه، أو استخدم النسخة دي.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[logger.ps1]] بيضيف سطر لـ [[run.log]] جنبه هو: [[Add-Content (Join-Path $PSScriptRoot 'run.log') 'run']]. شغّله بالمسار الكامل ٣ مرات من ٣ فولدرات مختلفة (منهم [[C:\]]).`, done: R`[[run.log]] اللي جنب السكربت فيه ٣ سطور، ومفيش ولا [[run.log]] اتعمل في الفولدرات التانية، في 7 و 5.1.`, sol: R`~~~powershell logger.ps1
Add-Content (Join-Path $PSScriptRoot 'run.log') "run from $PWD"
~~~

~~~powershell
foreach ($d in 'C:\Users\student\lab', 'C:\Users\student\lab\other', 'C:\') {
    Push-Location $d; & C:\Users\student\lab\sr\logger.ps1; Pop-Location
}
'lines: ' + (Get-Content C:\Users\student\lab\sr\run.log).Count
'stray logs: ' + @((Test-Path C:\Users\student\lab\run.log), (Test-Path C:\Users\student\lab\other\run.log), (Test-Path C:\run.log) | Where-Object { $_ }).Count
~~~

~~~text الناتج (7.7 و 5.1)
lines: 3
stray logs: 0
~~~

**ليه:** كل مرة [[Push-Location]] بيغيّر المكان الحالي، بس [[$PSScriptRoot]] ثابت، فالتلات سطور راحوا لنفس [[run.log]] اللي جنب السكربت. زوّدت [[$PWD]] في السطر عشان تشوف في اللوج كل سطر اتشغّل منين. [[Pop-Location]] بيرجّعك للمكان اللي كنت فيه قبل [[Push-Location]].

**الغلطة الشائعة:** [[Add-Content run.log 'run']]: كل تشغيلة هتعمل [[run.log]] في المكان اللي انت واقف فيه، فاللوج يتفرّق على ٣ فولدرات.` },
          ],
          flag: "script",
          deep: {
            why: "السكربت شغال تمام لما تشغّله من فولدر المشروع. تدوس عليه كليك يمين «Run with PowerShell»، أو زميلك يشغّله من فولدر تاني، يطلع [[Cannot find path]] لأن المسار النسبي بقى بيدوّر في مكان تاني.",
            how: R`المسار النسبي زي [[.\dist]] بيتحسب من «الفولدر الحالي» بتاع الجلسة، مش من مكان السكربت. والفولدر الحالي ده ممكن يبقى أي حاجة: فولدرك الشخصي لو شغّلته بكليك يمين، أو المكان اللي الترمنال كان فيه.

[[$PSScriptRoot]] متغير أوتوماتيك بيتملى جوه أي ملف ps1 بمسار الفولدر اللي الملف فيه. و [[$PSCommandPath]] المسار الكامل للملف نفسه.

فعندك طريقتين: [[Set-Location $PSScriptRoot]] في أول سطر، فكل المسارات النسبية بعد كده تتحسب من فولدر السكربت. أو تبني كل مسار بـ [[Join-Path $PSScriptRoot "..."]] من غير ما تغيّر الفولدر الحالي، ودي أنضف لو السكربت هيتنادى من سكربت تاني.

والمتغير ده فاضي لو كتبت الكود في الترمنال مباشرة، هو بيشتغل جوه ملف ps1 بس.`,
            when: "أول سطر في أي سكربت بيستخدم مسارات نسبية، خصوصًا اللي بيتشغّل بالدبل كليك أو من Task Scheduler أو من CI.",
            mistakes: R`في مشروع حقيقي كان سكربت الفحص فيه مسار مطلق ثابت لفولدر على جهاز صاحبه (ولمشروع تاني كمان، لأنه اتنسخ بين مشروعين)، فبيبوظ على أي جهاز غيره. وكان فيه سطر مكتوب فيه المسار لوحده من غير [[Set-Location]]، فـ PowerShell حاول ينفّذه كأمر ووقع. وخلي بالك إن [[Set-Location]] جوه السكربت بيغيّر فولدر الجلسة نفسها، والترمنال بيفضل واقف في فولدر السكربت بعد ما يخلص (عكس [[cd]] جوه سكربت bash)، فاستخدم [[Push-Location]] في الأول و [[Pop-Location]] في الآخر لو فارق معاك.`
          },
          teach: R`## الفكرة: «أنا فين» غير «السكربت فين»

فيه فولدرين ممكن يتلخبطوا: **الفولدر الحالي** (اللي الترمنال واقف فيه، [[Get-Location]])، و **فولدر السكربت** (اللي الملف محفوظ فيه، [[$PSScriptRoot]]). المسار النسبي زي [[.\frontend\dist]] بيتحسب من الأول، فلو شغّلت السكربت من مكان تاني بيبوظ. اتجرّب في PowerShell 7.6 و 5.1 على سكربت في فولدر اسمه [[proj]].

---

## ١. نشوف المشكلة: الـ solCode

~~~powershell
# where.ps1
Write-Host $PSScriptRoot (Get-Location)
~~~

[[Write-Host]] بيطبع الاتنين جنب بعض بمسافة: فولدر السكربت، والفولدر الحالي. و [[(Get-Location)]] في أقواس عشان يتنفذ الأول ويتبعت ناتجه.

~~~text الناتج
من جوه proj:                    ...\proj ...\proj
من C:\ بالمسار الكامل (7 و 5.1): ...\proj C:\
~~~

[[$PSScriptRoot]] فضل زي ما هو، و [[Get-Location]] بقى [[C:\]]. فلو السكربت فيه [[.\frontend\dist]]، هيدوّر على [[C:\frontend\dist]].

---

## ٢. المثال سطر سطر

### [[Set-Location $PSScriptRoot]]

~~~powershell
Set-Location $PSScriptRoot
~~~

[[$PSScriptRoot]] متغير أوتوماتيك (PowerShell بيملاه لوحده) فيه مسار الفولدر اللي فيه ملف السكربت. و [[Set-Location]] (يعني cd) بيدخله. فأي مسار نسبي بعد كده بيتحسب من فولدر السكربت.

### [[Join-Path $PSScriptRoot "frontend\dist"]]

~~~powershell
$dist = Join-Path $PSScriptRoot "frontend\dist"
~~~

[[Join-Path]] بيلزق جزئين مسار ويحط [[\]] بينهم صح. فالناتج مسار **كامل** ميعتمدش على الفولدر الحالي خالص:

~~~text قيمة $dist
C:\...\proj\frontend\dist
~~~

دي الطريقة التانية، ومش محتاجة [[Set-Location]]. المثال فيه الاتنين عشان تشوفهم.

### [[$PSCommandPath]] و [[Get-Location]]

~~~powershell
Write-Host "Script file: $PSCommandPath"
Write-Host "Working in:  $(Get-Location)"
~~~

[[$PSCommandPath]] المسار الكامل لملف السكربت نفسه (بالاسم). و [[$(Get-Location)]] الفولدر الحالي جوه النص. شغّلت السكربت من [[C:\]]:

~~~text الناتج
Script file: C:\...\proj\run.ps1
Working in:  C:\...\proj
~~~

[[Working in]] بقى proj مش [[C:\]]، لأن [[Set-Location]] في أول سطر اشتغل.

### [[if (-not (Test-Path $dist)) { npm run build }]]

~~~powershell
if (-not (Test-Path $dist)) { npm run build }
~~~

[[Test-Path $dist]] الفولدر موجود؟ و [[-not]] بيعكس. يعني «لو مفيش dist ابنيها». وعندي dist كانت موجودة، فمتنفذش npm. والمهم إن [[npm run build]] هيشتغل في فولدر المشروع الصح، لأننا عملنا [[Set-Location]].

---

## ٣. حاجتين تاخد بالك منهم

**الأولى:** [[$PSScriptRoot]] بيتملى جوه ملف [[.ps1]] بس. لو كتبته في الترمنال مباشرة بيبقى فاضي: جربت [["[$PSScriptRoot]"]] فطبع [[[]]].

**التانية:** [[Set-Location]] جوه السكربت بيغيّر فولدر **الجلسة** نفسها. لما شغّلته بـ [[&]] من [[C:\]]، بعد ما خلص الترمنال فضل واقف في proj. لو مش عايز ده: [[Push-Location $PSScriptRoot]] في الأول و [[Pop-Location]] في الآخر.

---

## الخلاصة

| المتغير أو الأمر | فيه إيه |
|---|---|
| [[Get-Location]] | الفولدر اللي الترمنال واقف فيه (بيتغيّر حسب مكانك) |
| [[$PSScriptRoot]] | فولدر ملف السكربت (ثابت) |
| [[$PSCommandPath]] | المسار الكامل لملف السكربت |
| [[Set-Location $PSScriptRoot]] | خلّي المسارات النسبية تتحسب من فولدر السكربت |
| [[Join-Path $PSScriptRoot "x"]] | مسار كامل من غير ما تغيّر مكانك |

والمقابل: [[%~dp0]] في ملفات bat، و [[dirname "$0"]] في bash.`,
          lines: [
            "ادخل فولدر السكربت نفسه، فالمسارات النسبية بعد كده تتحسب منه.",
            "أو ابني مسار كامل من فولدر السكربت من غير ما تعتمد على الفولدر الحالي.",
            "المسار الكامل لملف السكربت نفسه.",
            "الفولدر الحالي، وهيبقى فولدر السكربت.",
            "المسار النسبي بقى آمن: لو مفيش dist ابنيها."
          ],
          sol: R`جربتها: من جوه فولدر السكربت طبع المسارين زي بعض ([[.../s .../s]]). ومن [[/]] (على ويندوز [[C:\]]) بالمسار الكامل طبع [[.../s /]]: [[$PSScriptRoot]] فضل فولدر السكربت، و [[Get-Location]] بقى المكان اللي انت واقف فيه.

ده بالظبط سبب إن مسار زي [[.\frontend\dist]] يبوظ لما تشغل السكربت من مكان تاني. ولو [[$PSScriptRoot]] طلع فاضي، يبقى انت كتبته في الترمنال مباشرة مش في ملف .ps1، هو بيتملي بس جوه سكربت.`,
          solCode: R`# where.ps1
Write-Host $PSScriptRoot (Get-Location)`
        },
        {
          cmd: "cmd /c ... > log 2>&1",
          title: "احفظ لوج برنامج خارجي في ملف مقروء",
          desc: R`في Windows PowerShell 5.1، [[npm run dev *> log.txt]] بيطلع ملف UTF-16 (أدوات كتير تشوفه مسافات بين الحروف)، وكل سطر stderr بيتحوّل لـ NativeCommandError أحمر. الأنضف تسيب cmd يعمل التوجيه: [[cmd /c "npm run dev > log.txt 2>&1"]]. وفي PowerShell 7 [[2>&1 | Tee-Object]] شغال صح وبيكتب UTF-8.`,
          example: R`# Windows PowerShell 5.1: ملف UTF-16 وسطور حمرا
npm run dev *> dev-log.txt
cmd /c "npm run dev > dev-log.txt 2>&1"
npm run build 2>&1 | ForEach-Object { "$_" } | Out-File build-log.txt -Encoding utf8
# PowerShell 7:
npm run dev 2>&1 | Tee-Object -FilePath dev-log.txt
Get-Content dev-log.txt -Wait -Tail 20`,
          try: R`في PowerShell 5.1 شغّل [[npm run build *> a.txt]] و [[cmd /c "npm run build > b.txt 2>&1"]]، وافتح الملفين في Notepad وقارن، وبص على الترميز تحت على اليمين.`,
          practice: [
            { lvl: 'سريع', t: R`[[cmd /c "(echo out& echo err 1>&2) > log.txt 2>&1"]] وبعدين [[Get-Content log.txt]].`, done: R`الملف فيه سطرين: [[out]] و [[err]]، يعني الـ stdout والـ stderr الاتنين اتجمعوا في ملف واحد، ومفيش ولا سطر أحمر على الشاشة.`, sol: R`~~~powershell
cmd /c "(echo out& echo err 1>&2) > log.txt 2>&1"
Get-Content log.txt
~~~

~~~text الناتج (7.7 و 5.1)
out
err
~~~

**ليه:** الأمر كله بين علامتين تنصيص، فـ PowerShell بيبعته لـ cmd زي ما هو، و cmd هو اللي بيعمل التحويل. [[echo err 1>&2]] بيكتب في stderr. [[> log.txt]] بيحوّل stdout للملف، و [[2>&1]] بعدها بيقول «ابعت stderr مكان stdout»، يعني نفس الملف. الملف اتكتب بالـ encoding بتاع cmd (مش UTF-16)، فـ [[Get-Content]] بيقراه عادي.

**الترتيب مهم:** [[2>&1 > log.txt]] (بالعكس) بيبعت stderr لمكان stdout **القديم** (الشاشة)، وبعدين بيحوّل stdout بس للملف.

اتجرّبت بالعكس: [[cmd /c "(echo out& echo err 1>&2) 2>&1 > log2.txt"]] طبع [[err]] على الشاشة، والملف فيه [[out]] بس، في 7.7 و 5.1.

**الغلطة الشائعة:** تكتب [[2>&1]] قبل [[>]] وتفتكر الترتيب مش فارق، فالأخطاء (أهم حاجة في اللوج) متوصلش للملف.` },
            { lvl: 'تطبيق', t: R`في 5.1: [[cmd /c "echo err 1>&2" 2>&1 | Out-File x1.txt]]، ونفس السطر بس بـ [[| ForEach-Object { "$_" }]] قبل Out-File في [[x2.txt]]. قارن الملفين، وبص على أول بايتات بـ [[Format-Hex x1.txt]]. وبعدين نفس الحكاية في 7.`, done: R`في 5.1 [[x1.txt]] فيه [[cmd : err]] وتحته [[CategoryInfo]] و [[NativeCommandError]]، و [[x2.txt]] فيه [[err]] بس، والملف بيبدأ بـ [[FF FE]] (UTF-16). وفي 7 الملفين فيهم [[err]] بس، ومن غير [[FF FE]].`, sol: R`~~~powershell
cmd /c "echo err 1>&2" 2>&1 | Out-File x1.txt
cmd /c "echo err 1>&2" 2>&1 | ForEach-Object { "$_" } | Out-File x2.txt
Get-Content x1.txt; '---'; Get-Content x2.txt
Format-Hex x1.txt | Select-Object -First 1
~~~

~~~text الناتج في 5.1
cmd : err
At line:1 char:1
+ cmd /c "echo err 1>&2" 2>&1 | Out-File x1.txt
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: (err :String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
---
err

           Path: C:\Users\student\lab\x1.txt

           00 01 02 03 04 05 06 07 08 09 0A 0B 0C 0D 0E 0F

00000000   FF FE 63 00 6D 00 64 00 20 00 3A 00 20 00 65 00  .þc.m.d. .:. .e.
~~~

~~~text الناتج في 7.7
err
---
err

   Label: C:\Users\student\lab\x1.txt

          Offset Bytes                                           Ascii
                 00 01 02 03 04 05 06 07 08 09 0A 0B 0C 0D 0E 0F
          ------ ----------------------------------------------- -----
0000000000000000 65 72 72 20 0D 0A                               err ��
~~~

([[Format-Hex]] شكله مختلف في 7. المهم أول بايتات: [[65 72 72]] هي حروف [[err]] على طول من غير BOM.)

**ليه في 5.1:** [[2>&1]] على برنامج خارجي بيحوّل كل سطر stderr لـ ErrorRecord، و [[Out-File]] بيكتب الـ ErrorRecord بشكله الأحمر الكامل (CategoryInfo و NativeCommandError). [[ForEach-Object { "$_" }]] بيحوّله لنص الرسالة بس. و [[Out-File]] في 5.1 بيكتب UTF-16 LE افتراضيًا: [[FF FE]] هو الـ BOM بتاعه، وبعد كل حرف [[00]]، وده اللي بيخلّي اللوج يبان «بمسافات» في محررات كتير.

**ليه 7 مختلف:** 7 بيكتب سطور stderr كنص من غير الغلاف، و [[Out-File]] افتراضه UTF-8 من غير BOM.

**التصليح لو لازم 5.1:** [[| ForEach-Object { "$_" } | Out-File x.txt -Encoding utf8]]، أو التحويل جوه cmd زي التمرين الأول.` },
            { lvl: 'تحدي', t: R`function [[Invoke-Logged]] بتشغّل أمر خارجي، وتكتب كل سطر من ناتجه (stdout و stderr) في لوج UTF-8 وقبله الوقت، وتسيب نفس الـ exit code. جرّبها بـ [[cmd /c "echo hi& exit 5"]].`, done: R`كل سطر في اللوج أوله وقت زي [[14:02:11]]، و [[Format-Hex]] على الملف مبيبدأش بـ [[FF FE]]، و [[$LASTEXITCODE]] بعد النداء [[5]] في 7.7 و 5.1.`, sol: R`~~~powershell
function Invoke-Logged {
    param([Parameter(Mandatory)][string]$Log, [Parameter(Mandatory)][string]$Exe, [string[]]$Arguments)
    $utf8 = [Text.UTF8Encoding]::new($false)        # UTF-8 من غير BOM
    & $Exe @Arguments 2>&1 |
        ForEach-Object { '{0} {1}' -f (Get-Date -Format 'HH:mm:ss'), "$_" } |
        ForEach-Object { [IO.File]::AppendAllText($Log, $_ + [Environment]::NewLine, $utf8); $_ }
    $global:LASTEXITCODE = $LASTEXITCODE
}
$log = Join-Path $PWD 'run.log'
Invoke-Logged -Log $log -Exe cmd -Arguments '/c', 'echo hi& echo oops 1>&2& exit 5' | Out-Null
"LASTEXITCODE=$LASTEXITCODE"
Get-Content $log
'first bytes: ' + (([IO.File]::ReadAllBytes($log) | Select-Object -First 3 | ForEach-Object { $_.ToString('X2') }) -join ' ')
~~~

~~~text الناتج (7.7 و 5.1)
LASTEXITCODE=5
12:09:51 hi
12:09:51 oops
first bytes: 31 32 3A
~~~

**ليه:** [[2>&1]] بيجمع stderr مع stdout في الـ pipeline. [[ "$_" ]] بيحوّل أي ErrorRecord لنص (عشان 5.1 ميكتبش الغلاف الأحمر). [[[IO.File]::AppendAllText]] مع [[UTF8Encoding($false)]] بيكتب UTF-8 من غير BOM في الاتنين، لأن [[Add-Content -Encoding utf8]] في 5.1 كان هيحط BOM. أول بايتات [[31 32 3A]] هي [[12:]]، يعني مفيش [[FF FE]] ولا BOM. والـ [[$_]] في الآخر بيرجّع السطر برضه لو حد عايز يشوفه.

**ليه [[$global:LASTEXITCODE]]:** جوه الـ function [[$LASTEXITCODE]] بيتقرا عادي، بس عشان القيمة تفضل بعد ما الـ function تخلص للي ناداها بنكتبها صراحة في الـ global.

**الغلطة الشائعة:** [[| Tee-Object -FilePath run.log]] في 5.1: اتجرّب، والملف بدأ بـ [[FF FE 68 00]] (UTF-16)، وفي 7.7 بـ [[68 69]] على طول. و [[| Select-Object -First 1]] بعد البرنامج الخارجي بيقطع الـ pipeline بدري وبيضيّع الكود.` },
          ],
          deep: {
            why: "السيرفر المحلي بيطلع error وعايز تبعت اللوج لحد أو تدوّر فيه. تعمل [[> log.txt]] زي bash، تفتح الملف في أداة تانية تلاقيه مسافات بين كل حرف، أو مليان سطور [[NativeCommandError]] حمرا مش من البرنامج أصلًا.",
            how: R`في Windows PowerShell 5.1، [[>]] و [[*>]] هم في الحقيقة [[Out-File]]، وده بيكتب UTF-16 افتراضيًا. VS Code بيفهمه، بس grep وأدوات كتير بتشوف بايت صفر بعد كل حرف.

والمشكلة التانية: البرامج الخارجية بتكتب التحذيرات والـ progress على stderr (npm و git بيعملوا كده حتى لو مفيش أي خطأ). ولما تعمل [[2>&1]] في 5.1، PowerShell بيغلّف كل سطر stderr في ErrorRecord، فيطلع في الملف بـ [[NativeCommandError]] وأرقام سطور. والأسوأ: لو [[$ErrorActionPreference = "Stop"]]، أول سطر stderr يوقف السكربت كأنه error.

[[cmd /c "..."]] بيسلّم السطر كله لـ cmd، و cmd بيوجّه البايتات للملف زي ما هي، من غير ما PowerShell يلمسها.

ولو عايز تفضل في PowerShell، [[ForEach-Object { "$_" }]] بيحوّل كل سطر (عادي أو ErrorRecord) لنص عادي، و [[Out-File -Encoding utf8]] يكتبه UTF-8 (في 5.1 بـ BOM).

وفي PowerShell 7 الحكاية اتصلحت: الافتراضي UTF-8 من غير BOM، و stderr بيتكتب نص عادي. فـ [[Tee-Object]] بيطبع قدامك ويكتب في الملف في نفس الوقت. و [[Get-Content -Wait]] من نافذة تانية بيتابع الملف وهو بيتكتب زي [[tail -f]].`,
            when: "لوج dev server أو build عايز تبعته أو تحلله، أو سكربت CI على ويندوز بيحفظ الناتج.",
            mistakes: R`في مشروع حقيقي كان فيه [[dev-log.txt]] متحفظ بالطريقة الأولى، وطالع UTF-16 ومليان رسايل حمرا من PowerShell نفسه مش من السيرفر. وغلطة تانية: [[2>&1]] مع [[$ErrorActionPreference = "Stop"]] في 5.1 بيوقف السكربت عند أول تحذير من npm. و [[Set-Content]] من غير [[-Encoding]] في 5.1 بيكتب ANSI، فالعربي يضيع.`
          },
          teach: R`## الفكرة: ٤ طرق تحفظ ناتج برنامج في ملف

البرنامج الخارجي (npm هنا) بيكتب في **قناتين**: الكلام العادي في stdout، والتحذيرات والأخطاء في stderr. والمطلوب الاتنين في ملف نصي عادي (UTF-8) تقدر تبعته أو تدوّر فيه. المثال بيوريك الطريقة اللي بتبوظ في 5.1 والطرق الصح.

عشان أجرّب، عملت مشروع صغير فيه [[package.json]] و script بيطبع سطرين عاديين وسطر تحذير على stderr:

~~~text build.js
console.log('building...'); console.error('warn: old dependency'); console.log('done');
~~~

ولكل ملف بصيت على أول bytes فيه، عشان دي اللي بتقول الترميز.

---

## ١. الطريقة اللي بتبوظ (5.1): [[*>]]

~~~powershell
npm run dev *> dev-log.txt
~~~

[[*>]] معناها «كل الـ streams لملف». جربتها في 5.1 بـ [[npm run build *> a.txt]]:

~~~text a.txt (أول bytes: FF FE 0D 00 0A 00 3E 00)
> t@1.0.0 build
> node build.js

building...
done
node.exe : warn: old dependency
At line:1 char:1
+ & "C:\Program Files\nodejs/node.exe" "C:\Program Files\nodejs/node_mo ...
    + CategoryInfo          : NotSpecified: (warn: old dependency:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
~~~

مشكلتين:

1. **الترميز:** [[FF FE]] في الأول اسمها BOM ومعناها UTF-16 LE: كل حرف إنجليزي بايتين، والتاني صفر ([[3E 00]] = الحرف [[>]]). أدوات كتير (زي grep) بتشوفه حروف بينها مسافات.
2. **الـ stderr:** سطر التحذير اتغلّف كأنه error من PowerShell ([[NativeCommandError]] وأرقام سطور)، واتنقل لآخر الملف.

---

## ٢. سيب cmd يعمل التوجيه: [[cmd /c "..."]]

~~~powershell
cmd /c "npm run dev > dev-log.txt 2>&1"
~~~

| الحتة | معناها |
|---|---|
| [[cmd /c]] | شغّل CMD، ونفّذ السطر ده، واقفل ([[/c]] = run and close) |
| [[> dev-log.txt]] | الـ stdout للملف |
| [[2>&1]] | الـ stderr (رقم 2) يروح مكان الـ stdout (رقم 1)، يعني نفس الملف |

السطر كله بين علامات تنصيص، فـ PowerShell مبيلمسوش، بيسلّمه لـ cmd زي ما هو. وجربتها في 5.1:

~~~text b.txt (أول bytes: 0A 3E 20 74 40 31 2E 30)
> t@1.0.0 build
> node build.js

building...
warn: old dependency
done
~~~

مفيش BOM، والحروف بايت واحد ([[3E]] = [[>]]): ده UTF-8. والتحذير في مكانه من غير أي زيادات.

---

## ٣. تفضل في PowerShell 5.1

~~~powershell
npm run build 2>&1 | ForEach-Object { "$_" } | Out-File build-log.txt -Encoding utf8
~~~

من الشمال لليمين:

1. [[2>&1]] لم الـ stderr مع الـ stdout في الـ pipeline (سطور الـ stderr بتوصل ErrorRecord).
2. [[ForEach-Object { "$_" }]] حوّل كل سطر لنص عادي، فالـ ErrorRecord بقى الكلام بتاعه بس.
3. [[Out-File -Encoding utf8]] اكتب UTF-8.

~~~text c.txt (أول bytes: EF BB BF 0D 0A 3E 20 74)
> t@1.0.0 build
> node build.js

building...
warn: old dependency
done
~~~

نضيف، و [[EF BB BF]] في الأول ده BOM بتاع UTF-8 (5.1 بيحطه مع [[utf8]]). أغلب الأدوات بتفهمه.

---

## ٤. PowerShell 7: [[Tee-Object]]

~~~powershell
npm run dev 2>&1 | Tee-Object -FilePath dev-log.txt
~~~

[[Tee-Object]] زي حرف T: الناتج بيروح طريقين، الشاشة والملف في نفس الوقت. وفي 7 الـ stderr بيتكتب نص عادي، والملف UTF-8 من غير BOM:

~~~text dev-log.txt (أول bytes: 0D 0A 3E 20 74 40 31 2E)
> t@1.0.0 dev
> node build.js

building...
done
warn: old dependency
~~~

سطر التحذير جه بعد [[done]] هنا: الـ stdout والـ stderr قناتين منفصلتين، فترتيبهم مع بعض مش مضمون. وجربت كمان [[*>]] في 7: الملف طلع UTF-8 نضيف، يعني المشكلة الأولى بتاعة 5.1 بس.

---

## ٥. تابع الملف وهو بيتكتب

~~~powershell
Get-Content dev-log.txt -Wait -Tail 20
~~~

- [[-Tail 20]] ابدأ بآخر ٢٠ سطر بس.
- [[-Wait]] متخلصش: فضل مستني، وأي سطر جديد يتكتب في الملف اطبعه. زي [[tail -f]] في لينكس.

جربتها: ضفت سطر للملف بعد ما الأمر اشتغل، فظهر على طول. وبتفضل شغالة لحد ما تدوس Ctrl+C. شغّلها من نافذة تانية والسيرفر شغال في الأولى.

---

## ٦. [[Tee-Object]] بالتفصيل: زوّد على الملف، أو احفظ في متغير

~~~powershell
'run 1' | Tee-Object -FilePath run.log | Out-Null
'run 2' | Tee-Object -FilePath run.log -Append | Out-Null
Get-Content run.log
$count = 1..5 | Tee-Object -Variable all | Measure-Object | ForEach-Object Count
"$count items, saved: $($all -join ',')"
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
run 1
run 2
5 items, saved: 1,2,3,4,5
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Tee-Object -FilePath run.log]] | الملف اللي نسخة من الناتج بتتكتب فيه، والناتج بيكمل في الـ pipe عادي. من غير [[-Append]] بيمسح الملف ويكتب من الأول | تشوف الناتج وتحفظه في نفس الوقت |
| [[Tee-Object -Append]] | بيزوّد في آخر الملف بدل ما يمسحه، فـ [[run 1]] فضل و [[run 2]] اتزوّد تحته | لوج واحد بيتجمّع فيه كل مرة تشغّل السكربت |
| [[Tee-Object -Variable all]] | بدل ملف: نسخة بتتحفظ في متغير اسمه [[all]] (من غير [[$]] في الاسم)، والناتج بيكمل لـ [[Measure-Object]] | محتاج العدد **و** العناصر نفسها من غير ما تشغّل الأمر مرتين |

الـ [[Out-Null]] في أول سطرين بيرمي النسخة اللي كملت في الـ pipe عشان متطبعش، فاللي اتطبع هو محتوى الملف من [[Get-Content]].

---

## الخلاصة

| النسخة | الطريقة | الملف |
|---|---|---|
| 5.1 | [[*>]] أو [[>]] | UTF-16 والـ stderr متغلّف NativeCommandError |
| 5.1 | [[cmd /c "cmd > log 2>&1"]] | UTF-8 زي ما البرنامج طلّعه |
| 5.1 | [[2>&1]] ثم [[ForEach-Object { "$_" }]] ثم [[Out-File -Encoding utf8]] | UTF-8 بـ BOM |
| 7 | [[2>&1]] ثم [[Tee-Object -FilePath log]] | UTF-8، وبيطبع على الشاشة كمان |
| الاتنين | [[Get-Content log -Wait -Tail 20]] | تتابعه وهو بيتكتب |`,
          lines: [
            "الطريقة اللي بتبوظ في 5.1: كل الـ streams لملف، بس الملف بيطلع UTF-16 والـ stderr متغلّف كأخطاء.",
            "الأنضف: سيب cmd يعمل التوجيه، فالبايتات تتكتب زي ما البرنامج طلّعها.",
            "لو عايز تفضل في PowerShell: حوّل كل سطر لنص عادي واكتبه UTF-8.",
            "في PowerShell 7: اطبع على الشاشة واكتب في الملف في نفس الوقت، و UTF-8 من غير BOM.",
            "من نافذة تانية: تابع آخر ٢٠ سطر والملف بيتكتب (زي [[tail -f]])."
          ],
          sol: R`الملف [[a.txt]] Notepad هيكتب تحت [[UTF-16 LE]]، وجواه سطور زي [[npm : npm error ...]] و [[+ CategoryInfo : NotSpecified]] و [[NativeCommandError]]، لأن 5.1 حوّل كل سطر stderr لـ error record وكتبه بترميز UTF-16. أما [[b.txt]] فمكتوب [[UTF-8]]، وجواه كلام npm زي ما هو من غير أي زيادات.

لو فتحت a.txt في أداة زي VS Code أو [[grep]] في Git Bash وشفت مسافات بين كل حرف، ده UTF-16. ودي حاجة Windows PowerShell 5.1 بس: جربتها فيه، والملف اللي طلع من [[cmd /c "echo hello" > log 2>&1]] أول بايتات فيه [[FF FE 68 00 65 00]]، يعني UTF-16 LE (كل حرف إنجليزي بايتين، والتاني صفر). في PowerShell 7 الاتنين بيطلعوا UTF-8.`
        },
        {
          cmd: "Start-Transcript",
          title: "سجّل كل اللي السكربت عمله في لوج",
          desc: R`السكربت اللي بيشتغل لوحده بالليل (Task Scheduler) محدش بيشوف ناتجه. [[Start-Transcript]] بيسجّل كل حاجة بتظهر في الجلسة من اللحظة دي: الأوامر وناتجها و Write-Host والتحذيرات والأخطاء، في ملف نصي، لحد [[Stop-Transcript]]. [[-Path]] مكان الملف، و [[-Append]] يضيف على الملف لو موجود بدل ما يكتب فوقه. والاتنين بيطبعوا سطر «Transcript started...»، فـ [[| Out-Null]] بتخفيه.

في المثال: [[Join-Path $PSScriptRoot "logs"]] فولدر logs جنب السكربت، و [[New-Item -Force]] يعمله لو مش موجود، واسم الملف فيه تاريخ اليوم بـ [[$(Get-Date -Format yyyy-MM-dd)]] فكل يوم ليه ملف. و [[try { } catch { } finally { }]]: الـ catch بيطبع أي error وهو لسه بيتسجّل وبيحط [[$code = 1]]، والـ finally بيتنفذ في كل الأحوال فالـ transcript بيتقفل دايمًا. و [[exit $code]] في الآخر بيقول لـ Task Scheduler نجح ولا فشل.

آخر سطر تنضيف: امسح أي لوج آخر تعديل عليه أقدم من ٣٠ يوم ([[(Get-Date).AddDays(-30)]] يعني من ٣٠ يوم)، عشان الفولدر ميكبرش للأبد. المقابل في bash إنك تشغّل السكربت كله بـ [[| tee -a run.log]] أو [[script]].`,
          example: R`$ErrorActionPreference = "Stop"
$logDir = Join-Path $PSScriptRoot "logs"
New-Item -ItemType Directory $logDir -Force | Out-Null
$log = Join-Path $logDir "run_$(Get-Date -Format yyyy-MM-dd).log"
Start-Transcript -Path $log -Append | Out-Null
$code = 0
try {
    Write-Host "Starting job"
    Get-ChildItem $PSScriptRoot -File | Measure-Object | Select-Object -ExpandProperty Count
    git --version
    Write-Warning "Disk almost full"
}
catch {
    Write-Host "FAILED: $_" -ForegroundColor Red
    $code = 1
}
finally {
    Stop-Transcript | Out-Null
}
Get-ChildItem $logDir -Filter *.log | Where-Object LastWriteTime -lt (Get-Date).AddDays(-30) | Remove-Item
exit $code`,
          try: R`احفظه job.ps1 وشغّله مرتين، وافتح ملف اللوج في logs. وبعدين حط [[throw "boom"]] جوه الـ try وشغّل تاني، ووشوف الرسالة اتسجّلت ولا لأ، وشوف [[$LASTEXITCODE]].`,
          practice: [
            { lvl: 'سريع', t: R`[[Start-Transcript -Path $env:TEMP\t.log]]، وبعدها [[Get-Date]] و [[Write-Warning hi]]، وبعدين [[Stop-Transcript]] و [[Select-String -Path $env:TEMP\t.log -Pattern 'transcript start', 'WARNING']].`, done: R`فيه سطر فيه [[transcript start]] (في 5.1 [[Windows PowerShell transcript start]]) وسطر [[WARNING: hi]]، والتاريخ اتسجّل بينهم.`, sol: R`~~~powershell
Start-Transcript -Path $env:TEMP\t.log | Out-Null
Get-Date | Out-Null
Write-Warning hi
Stop-Transcript | Out-Null
Select-String -Path $env:TEMP\t.log -Pattern 'transcript start', 'WARNING' | ForEach-Object Line
~~~

~~~text الناتج (7.7)
WARNING: hi
PowerShell transcript start
WARNING: hi
~~~

(أول [[WARNING: hi]] هو التحذير نفسه على الشاشة، والباقي من الملف. في 5.1 السطر [[Windows PowerShell transcript start]].)

**ليه:** [[Start-Transcript]] بيسجّل كل اللي بيظهر في الجلسة (الأوامر والناتج والتحذيرات) في الملف لحد [[Stop-Transcript]]. أول الملف رأس فيه [[transcript start]] ومعلومات الجهاز والوقت، وبعدين السطور. [[| Out-Null]] بيخبّي سطر «Transcript started, output file is».

**الغلطة الشائعة:** تنسى [[Stop-Transcript]]: الملف يفضل مفتوح والتسجيل شغال لحد ما تقفل النافذة.

(الملف فيه اسم الجهاز واليوزر في الرأس؛ متبعتهوش لحد من غير ما تبص عليه.)` },
            { lvl: 'تطبيق', t: R`سكربت بيعمل لوج اسمه فيه الوقت لحد الثانية ([[run_2026-10-29_14-05-09.log]] مثلًا) في فولدر logs جنبه، وفي آخره يسيب آخر ٥ لوجات بس ويمسح الأقدم.`, done: R`بعد ما تشغّله ٧ مرات، [[(Get-ChildItem logs -Filter *.log).Count]] بيبقى [[5]]، والفاضلين هما الأحدث (رتّبهم بـ LastWriteTime واتأكد).`, sol: R`~~~powershell tr1.ps1
$logs = Join-Path $PSScriptRoot 'logs'
New-Item -ItemType Directory $logs -Force | Out-Null
$name = 'run_{0}.log' -f (Get-Date -Format 'yyyy-MM-dd_HH-mm-ss-fff')
Start-Transcript -Path (Join-Path $logs $name) | Out-Null
"working..."
Stop-Transcript | Out-Null
Get-ChildItem $logs -Filter 'run_*.log' | Sort-Object LastWriteTime -Descending |
    Select-Object -Skip 5 | Remove-Item
~~~

~~~text الناتج بعد ٧ تشغيلات (7.7 و 5.1)
> 1..7 | ForEach-Object { pwsh -NoProfile -File .\tr1.ps1 | Out-Null }
> (Get-ChildItem logs -Filter *.log).Count
5
> Get-ChildItem logs | Sort-Object LastWriteTime | ForEach-Object Name
run_2026-12-23_12-09-53-551.log
run_2026-12-23_12-09-54-086.log
run_2026-12-23_12-09-54-638.log
run_2026-12-23_12-09-55-234.log
run_2026-12-23_12-09-55-840.log
~~~

**ليه:** الاسم فيه الوقت لحد الملي ثانية ([[fff]]) عشان التشغيلات السريعة ورا بعض متكتبش على نفس الملف (لو لحد الثانية بس، تشغيلتين في نفس الثانية هيشتركوا في ملف). [[Sort-Object LastWriteTime -Descending]] الأحدث فوق، و [[Select-Object -Skip 5]] بيسيب أول ٥ ويعدّي الباقي لـ [[Remove-Item]]. والتنضيف **بعد** [[Stop-Transcript]] عشان ميحاولش يمسح الملف اللي لسه مفتوح.

**الغلطة الشائعة:** [[Sort-Object Name]] مع أسامي فيها تاريخ بشكل [[dd-MM-yyyy]]: الترتيب الأبجدي مش هيبقى ترتيب زمني. [[yyyy-MM-dd]] بيترتب صح بالاسم، و LastWriteTime صح في الحالتين.` },
            { lvl: 'تحدي', t: R`سكربت فيه [[Start-Transcript]] وبعدين [[throw "boom"]] من غير try/finally. شغّله، وبعدين في نفس النافذة اكتب [[Stop-Transcript]] مرتين. وبعدين حط [[Stop-Transcript]] في [[finally]] وكرر.`, done: R`في النسخة الأولى أول [[Stop-Transcript]] بيطبع [[Transcript stopped, output file is]]، يعني التسجيل فضل شغال بعد ما السكربت وقع وكان بيسجّل شغلك انت. والتاني بيطلع [[The host is not currently transcribing.]]. وبعد الـ finally، أول نداء بيطلع الرسالة التانية على طول.`, sol: R`~~~powershell t2.ps1
Start-Transcript -Path (Join-Path $PSScriptRoot 't2.log') | Out-Null
throw "boom"
~~~

~~~text الناتج (7.7 و 5.1)
> try { & .\t2.ps1 } catch { 'script threw: ' + $_.Exception.Message }
script threw: boom
> Stop-Transcript
Transcript stopped, output file is C:\Users\student\lab\t2.log
> try { Stop-Transcript -ErrorAction Stop } catch { $_.Exception.Message }
An error occurred stopping transcription: The host is not currently transcribing.
~~~

~~~powershell t3.ps1
try {
    Start-Transcript -Path (Join-Path $PSScriptRoot 't3.log') | Out-Null
    throw "boom"
} finally {
    Stop-Transcript | Out-Null
}
~~~

~~~text الناتج (7.7 و 5.1)
> try { & .\t3.ps1 } catch { 'script threw: ' + $_.Exception.Message }
script threw: boom
> try { Stop-Transcript -ErrorAction Stop } catch { $_.Exception.Message }
An error occurred stopping transcription: The host is not currently transcribing.
~~~

**ليه:** التسجيل تبع **الجلسة** (النافذة) مش السكربت. لما السكربت وقع بالـ [[throw]] قبل [[Stop-Transcript]]، التسجيل فضل شغال وكان بيسجّل أي حاجة تكتبها بعد كده في نفس الملف. [[finally]] بيشتغل سواء السكربت كمّل أو وقع، فالنسخة التانية قفلت التسجيل قبل ما الخطأ يطلع لبره.

**الغلطة الشائعة:** تحط [[Stop-Transcript]] في آخر السكربت بس. أي [[exit]] أو خطأ في النص يسيبه مفتوح. (ولو السكربت فيه [[-WhatIf]]، شوف المشروع التالت في الوحدة: [[Stop-Transcript]] في 7 بيحترم WhatIf.)` },
          ],
          flag: "script",
          deep: {
            why: "الصبح تلاقي الباك أب ماتعملش، ومفيش أي أثر ليه. أو زميل بيقولك «السكربت طلع error» ومش فاكر قال إيه. الـ transcript بيخلي كل تشغيلة ليها سجل تقراه بعدين، من غير ما تغيّر ولا سطر في باقي السكربت.",
            how: R`الملف بيبدأ بهيدر فيه وقت البداية واليوزر واسم الجهاز ونسخة PowerShell والأمر اللي شغّل السكربت، وبيخلص بـ «PowerShell transcript end» ووقت النهاية. وده مفيد لما تشغيلات كتير تبقى في نفس الملف بـ [[-Append]].

بيسجّل اللي بيظهر على الشاشة: output و Write-Host و Write-Warning و Write-Error و Write-Verbose (لو ظاهر). أما ناتج البرامج الخارجية زي git فبيتكتب على الكونسول مباشرة من غير ما يعدّي على PowerShell: في نافذة عادية اتسجّل في تجربتي (7.6 و 5.1)، بس لما ناتج pwsh نفسه كان متحوّل لملف أو pipe ([[pwsh -File job.ps1 > out.txt]]، أو أداة بتشغّله وتقرا ناتجه)، سطر git طلع فاضي في اللوج في الاتنين. الحل: ضيف بعد الأمر [[| Out-Host]]، فالناتج يعدّي على PowerShell ويتسجّل في كل الحالات.

[[-Path]] لو مكتبتهوش بيعمل ملف باسم عشوائي في Documents. و [[-UseMinimalHeader]] (في 7) هيدر أقصر. و [[-IncludeInvocationHeader]] بيكتب كل أمر قبل ناتجه.

لو عايز لوج بشكلك انت (سطر بالتاريخ لكل حدث) بدل نسخة من الشاشة، اعمل فانكشن صغيرة: [[function Write-Log($m) { Add-Content $log "$(Get-Date -Format s) $m" }]]. وممكن الاتنين مع بعض.

وخلي بالك إن [[Start-Transcript]] جوه سكربت بتسجّل لحد [[Stop-Transcript]] أو لحد ما الجلسة تخلص، فلو السكربت وقع من غير finally والجلسة لسه مفتوحة (في الترمنال)، التسجيل هيفضل شغال.`,
            when: "أي سكربت بيشتغل من Task Scheduler أو بيتشغّل بدبل كليك أو من غير حد قدامه. وكمان وانت بتحل مشكلة في سكربت حد تاني وعايز تبعتله اللي حصل بالظبط.",
            mistakes: R`تنسى [[Stop-Transcript]] أو تحطه بره finally، فالملف يفضل متقفل على العملية. أو تعتمد على try و finally من غير catch، فالـ error اللي وقّف السكربت يتطبع بعد ما التسجيل اتقفل ومتلاقيهوش في اللوج. أو تكتب [[-Path]] نسبي فاللوج يتكتب في System32 لما Task Scheduler يشغّله (عشان كده [[$PSScriptRoot]]). أو تسيب اللوجات تتراكم سنين. أو تكتب باسورد أو توكن في الشاشة فيتسجّل في الملف كمان.`
          },
          teach: R`## الفكرة: كل اللي على الشاشة يتنسخ في ملف

[[Start-Transcript]] بيبدأ يسجّل كل اللي بيظهر في الجلسة في ملف نصي، و [[Stop-Transcript]] بيوقف. المثال سكربت [[job.ps1]] كامل حوالين الفكرة دي: فولدر لوجات، وملف لكل يوم، و try/catch/finally عشان التسجيل يتقفل دايمًا، وتنضيف اللوجات القديمة، ورقم خروج. اتجرّب في PowerShell 7.6 و 5.1.

---

## ١. التجهيز (السطور ١ لـ ٤)

~~~powershell
$ErrorActionPreference = "Stop"
$logDir = Join-Path $PSScriptRoot "logs"
New-Item -ItemType Directory $logDir -Force | Out-Null
$log = Join-Path $logDir "run_$(Get-Date -Format yyyy-MM-dd).log"
~~~

| السطر | بيعمل إيه |
|---|---|
| [[$ErrorActionPreference = "Stop"]] | أي error يوقف ويروح للـ catch |
| [[Join-Path $PSScriptRoot "logs"]] | فولدر logs جنب السكربت، مهما اتشغّل منين |
| [[New-Item ... -Force]] و [[Out-Null]] | اعمله لو مش موجود، ومتطبعش حاجة |
| [["run_$(Get-Date -Format yyyy-MM-dd).log"]] | اسم الملف بتاريخ النهارده: [[run_2026-10-06.log]] |

فكل يوم ليه ملف، والتشغيلات في نفس اليوم بتتجمع فيه.

---

## ٢. ابدأ التسجيل

~~~powershell
Start-Transcript -Path $log -Append | Out-Null
$code = 0
~~~

- [[-Path $log]] اكتب في الملف ده.
- [[-Append]] لو موجود ضيف تحت، متكتبش فوقه.
- [[| Out-Null]] لأن [[Start-Transcript]] بيطبع سطر زي ده، ومش محتاجينه:

~~~text الناتج من غير Out-Null
Transcript started, output file is .\x.log
~~~

- [[$code = 0]] رقم الخروج، صفر يعني نجح لحد ما يثبت العكس.

---

## ٣. الشغل نفسه جوه [[try]]

~~~powershell
try {
    Write-Host "Starting job"
    Get-ChildItem $PSScriptRoot -File | Measure-Object | Select-Object -ExpandProperty Count
    git --version
    Write-Warning "Disk almost full"
}
~~~

~~~text الناتج على الشاشة
Starting job
1
git version 2.56.0.windows.1
WARNING: Disk almost full
~~~

- [[Write-Host]] رسالة.
- [[Get-ChildItem -File]] ملفات فولدر السكربت، و [[Measure-Object]] عدّهم، و [[Select-Object -ExpandProperty Count]] طلّع الرقم لوحده بدل جدول. طلع [[1]] لأن الفولدر فيه job.ps1 بس (و logs فولدر مش ملف).
- [[git --version]] برنامج خارجي.
- [[Write-Warning]] تحذير بالأصفر.

---

## ٤. [[catch]] و [[finally]]

~~~powershell
catch {
    Write-Host "FAILED: $_" -ForegroundColor Red
    $code = 1
}
finally {
    Stop-Transcript | Out-Null
}
~~~

- الـ catch بيطبع الـ error **والتسجيل لسه شغال**، فالرسالة بتدخل اللوج. و [[$code = 1]] يعلّم إن السكربت فشل.
- الـ finally بيتنفذ دايمًا، فالتسجيل بيتقفل حتى لو حصل error.

---

## ٥. تنضيف ورقم خروج

~~~powershell
Get-ChildItem $logDir -Filter *.log | Where-Object LastWriteTime -lt (Get-Date).AddDays(-30) | Remove-Item
exit $code
~~~

من الشمال لليمين:

1. [[Get-ChildItem $logDir -Filter *.log]] كل اللوجات.
2. [[(Get-Date).AddDays(-30)]] النهارده ناقص ٣٠ يوم. الأقواس عشان [[Get-Date]] يتنفذ الأول، وبعدين [[.AddDays(-30)]] method بتطرح.
3. [[Where-Object LastWriteTime -lt ...]] اللي آخر تعديل عليه **قبل** التاريخ ده ([[-lt]] أصغر من، والتاريخ الأقدم أصغر).
4. [[Remove-Item]] امسحهم.

و [[exit $code]] بيرجّع 0 أو 1 للي شغّل السكربت (Task Scheduler مثلًا). بعد التشغيلة العادية [[$LASTEXITCODE]] كان [[0]].

---

## ٦. ملف اللوج من جوه

~~~text logs\run_2026-10-06.log (PowerShell 7، مختصر)
**********************
PowerShell transcript start
Start time: 20261006094134
Username: ALI-PC\ali
Machine: ALI-PC (Microsoft Windows NT 10.0.26300.0)
Host Application: ...\pwsh.dll -NoProfile -File job.ps1
PSVersion: 7.6.6
...
**********************
Starting job
1

WARNING: Disk almost full
**********************
PowerShell transcript end
End time: 20261006094135
**********************
~~~

- الهيدر فيه الوقت ([[20261006094134]] يعني 2026-10-06 الساعة 09:41:34) واليوزر والجهاز والأمر اللي شغّل السكربت والنسخة. وفي 5.1 أوله [[Windows PowerShell transcript start]].
- لاحظ إن سطر git **فاضي** في اللوج. لأني شغّلت السكربت وناتجه متحوّل لأداة تانية، فـ git كتب على الكونسول مباشرة من غير ما يعدّي على PowerShell. الحل: [[git --version | Out-Host]]، وجربته فالسطر اتسجّل.

---

## ٧. التجربة بـ error

حطيت [[throw "boom"]] مكان التحذير:

~~~text الناتج
Starting job
3
git version 2.56.0.windows.1
FAILED: boom
~~~

و [[FAILED: boom]] اتسجّلت في اللوج قبل [[PowerShell transcript end]]، و [[$LASTEXITCODE]] بقى [[1]]. (العدد بقى 3 لأني كنت ضفت ملفات في الفولدر.)

---

## ٨. اقفل التسجيل: [[Stop-Transcript]]

~~~powershell
Start-Transcript -Path t.log | Out-Null
'inside transcript'
Stop-Transcript | Out-Null
(Get-Content t.log | Select-String 'inside transcript' | Measure-Object).Count -ge 1
try { Stop-Transcript -ErrorAction Stop } catch { $_.Exception.Message }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
inside transcript
True
An error occurred stopping transcription: The host is not currently transcribing.
~~~

[[Stop-Transcript]] بيقفل الملف ويكتب الـ footer بتاعه، وبعدها السطر اتلاقى في [[t.log]]. لو ناديته ومفيش تسجيل شغّال بيرمي الخطأ اللي في آخر سطر، فلو السكربت ممكن يوصل للمكان ده من طريقين حطه في [[try]] أو في [[finally]] بـ [[-ErrorAction SilentlyContinue]].

---

## ٩. parameters الـ transcript: [[-Path]] و [[-Append]] و [[-NoClobber]] و [[-IncludeInvocationHeader]]

~~~powershell
Start-Transcript -Path run.log -IncludeInvocationHeader | Out-Null
'first command'
Get-Date -Date '2026-01-01' -Format 'yyyy'
Stop-Transcript | Out-Null
@(Select-String -Path run.log -Pattern '^Command start time:').Count
try { Start-Transcript -Path run.log -NoClobber -ErrorAction Stop } catch { $_.FullyQualifiedErrorId }
Start-Transcript -Path run.log -Append | Out-Null
'second run'
Stop-Transcript | Out-Null
@(Select-String -Path run.log -Pattern 'first command|second run' | Where-Object { $_.Line -notmatch '^PS>' }).Count
@(Select-String -Path run.log -Pattern '^Windows PowerShell transcript start|^PowerShell transcript start').Count
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
first command
2026
0
NoClobber,Microsoft.PowerShell.Commands.StartTranscriptCommand
second run
2
2
~~~

السطر التالت [[0]] مش غلطة: [[-IncludeInvocationHeader]] بيكتب هيدر قبل كل أمر **بتكتبه في الـ prompt**، مش قبل سطور سكربت. جربته في جلسة بتقرا الأوامر من برّه ([[pwsh -Command -]]) فكل أمر اتكتب قبله كده:

~~~text جزء من الـ transcript · PowerShell 7.7
**********************
Command start time: 20261224031909
**********************
PS>Get-Date -Date "2026-01-01" -Format yyyy
2026
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Start-Transcript -Path run.log]] | الملف اللي الجلسة هتتسجل فيه. من غيره بيعمل ملف باسم فيه التاريخ في Documents | دايمًا في السكربتات: اسم ومكان تعرفه |
| [[Start-Transcript -Append]] | بيكمل في آخر الملف بدل ما يمسحه. الملف بقى فيه جلستين (هيدر [[transcript start]] اتكرر مرتين) | لوج واحد لكل تشغيلات المهمة |
| [[Start-Transcript -NoClobber]] | يرفض يكتب فوق ملف موجود ويطلع [[NoClobber]] error | متخسرش transcript قديم بالغلط |
| [[Start-Transcript -IncludeInvocationHeader]] | وقت بداية كل أمر في الجلسة التفاعلية، بالثانية | تراجع جلسة شغل على سيرفر: عملت إيه إمتى بالظبط |

---

## الخلاصة

| الخطوة | السطر |
|---|---|
| مكان اللوج | [[Join-Path $PSScriptRoot "logs"]] (مش مسار نسبي) |
| ابدأ | [[Start-Transcript -Path $log -Append]] |
| اشتغل | جوه [[try]] |
| سجّل الفشل | [[catch]] يطبع ويحط [[$code = 1]] |
| اقفل دايمًا | [[Stop-Transcript]] جوه [[finally]] |
| نضّف | امسح اللي أقدم من [[(Get-Date).AddDays(-30)]] |
| بلّغ | [[exit $code]] |`,
          lines: [
            R`بيخلي أي error من cmdlet يوقف ويروح للـ catch، عشان الفشل يتسجّل ويترجّع رقم خروج صح بدل ما السكربت يكمّل.`,
            R`بيبني مسار فولدر logs جنب السكربت: [[$PSScriptRoot]] فولدر السكربت نفسه، فاللوجات بتروح نفس المكان مهما كان الفولدر اللي اتشغّل منه (Task Scheduler مثلًا بيبدأ من System32).`,
            R`بيعمل فولدر اللوجات. [[-Force]] بتخليه ميطلعش error لو موجود، و [[| Out-Null]] بيرمي الـ object اللي [[New-Item]] بيرجّعه عشان ميطبعش سطر ملوش لازمة.`,
            R`اسم ملف اللوج فيه تاريخ النهارده، زي [[run_2026-10-06.log]]، فكل يوم ليه ملف. الـ [[$( )]] بتنفذ [[Get-Date]] جوه النص.`,
            R`بيبدأ يسجّل كل اللي بيظهر على الشاشة في الملف. [[-Append]] بيضيف تحت الموجود بدل ما يمسحه (فالتشغيلات في نفس اليوم تتجمع)، و [[| Out-Null]] بيخفي رسالة «Transcript started».`,
            R`رقم الخروج اللي السكربت هيرجّعه في الآخر، بيبدأ صفر (نجح)، والـ catch بتغيّره لو حصل فشل.`,
            R`بيفتح [[try]] حوالين الشغل الحقيقي، عشان أي فشل يروح للـ catch ويتسجّل.`,
            R`رسالة على الشاشة بـ [[Write-Host]]، والـ transcript بيسجّلها كمان.`,
            R`output عادي: [[Get-ChildItem -File]] بيجيب ملفات فولدر السكربت، و [[Measure-Object]] بيعدّهم، و [[-ExpandProperty Count]] بيطلّع الرقم لوحده من غير جدول. بيتطبع ويتسجّل.`,
            R`برنامج خارجي. ناتجه بيتسجّل لما تشغّل في نافذة عادية، بس لو ناتج السكربت نفسه متحوّل لملف أو أداة، سطره ممكن يطلع فاضي في اللوج؛ الحل [[git --version | Out-Host]] (التفاصيل في الشرح).`,
            R`تحذير بيظهر بالأصفر وقدامه «WARNING:»، وبيتسجّل في اللوج بنفس الشكل. مفيد لحاجة مش فشل بس محتاجة انتباه.`,
            R`بيقفل بلوك [[try]].`,
            R`[[catch]] بيتنفذ لو أي سطر جوه الـ try رمى error.`,
            R`بيطبع الـ error بالأحمر، والـ transcript لسه شغال فبيتسجّل في اللوج. ده مهم: لو مكنتش طبعته، اللوج هيبقى ناقص سبب الفشل.`,
            R`بيعلّم إن السكربت فشل، عشان [[exit]] في الآخر يرجّع 1.`,
            R`بيقفل بلوك [[catch]].`,
            R`[[finally]] بيتنفذ في كل الأحوال، نجح الشغل أو فشل.`,
            R`بيقفل التسجيل ويكتب سطر النهاية في الملف. مكانه في finally عشان لو حصل فشل التسجيل ميفضلش مفتوح، و [[| Out-Null]] بيخفي رسالة «Transcript stopped».`,
            R`بيقفل بلوك [[finally]].`,
            R`بينضف اللوجات القديمة: [[Where-Object LastWriteTime -lt]] بيسيب بس الملفات اللي آخر تعديل ليها قبل ٣٠ يوم ([[(Get-Date).AddDays(-30)]] تاريخ من ٣٠ يوم)، و [[Remove-Item]] بيمسحهم. من غيره الفولدر هيكبر للأبد لو السكربت شغال كل يوم.`,
            R`بيقفل السكربت برقم الخروج: 0 لو نجح و 1 لو فشل، فـ Task Scheduler (أو اللي شغّله) يعرف النتيجة ويعرضها في Last Run Result.`
          ],
          sol: R`جربته على ويندوز بـ PowerShell 7.6 و 5.1: الشاشة طبعت [[Starting job]] وعدد الملفات و [[git version 2.56.0.windows.1]] و [[WARNING: Disk almost full]]. وملف [[logs\run_2026-10-02.log]] فيه هيدر بين سطور نجوم ([[PowerShell transcript start]] و [[Start time]] و [[Username]] و [[PSVersion: 7.6.6]] ...، وفي 5.1 أوله [[Windows PowerShell transcript start]])، وبعدين نفس الأربع سطور، وفي الآخر [[PowerShell transcript end]]. التشغيلة التانية اتضافت تحت الأولى بهيدر جديد. (لما شغّلته وناتجه متحوّل لملف، سطر git طلع فاضي في اللوج لحد ما ضفت [[| Out-Host]]، الشرح في deep.)

مع [[throw "boom"]] مكان التحذير: الشاشة طبعت [[FAILED: boom]] بالأحمر، والسطر ده موجود في اللوج قبل [[PowerShell transcript end]]، و [[$LASTEXITCODE]] بقى [[1]]. وجربت كمان من غير الـ catch (try و finally بس): الـ error اتطبع على الشاشة، بس [[boom]] مكانتش في اللوج خالص (في 7 و 5.1)، لأن PowerShell بيطبع الـ error بعد ما الـ finally يخلص، يعني بعد ما التسجيل اتقفل. عشان كده الـ catch اللي بيطبع الرسالة مهم.`
        },
        {
          cmd: "PSScriptAnalyzer",
          title: "اكتشف الأخطاء قبل ما تشغّل",
          desc: R`[[PSScriptAnalyzer]] موديول بيقرا سكربتك من غير ما يشغّله ويطلّعلك الأخطاء والعادات الوحشة، زي [[shellcheck]] بتاع bash. [[Install-Module]] بيحمّله من PowerShell Gallery (المخزن الرسمي للموديولات)، و [[-Scope CurrentUser]] يعني لليوزر بتاعك بس فمش محتاج أدمن. وأول مرة ممكن يسألك إنك تثق في PSGallery، اكتب Y.

[[Invoke-ScriptAnalyzer .\backup.ps1]] بيطبع جدول فيه RuleName (اسم القاعدة) و Severity (Error أو Warning أو Information) ورقم السطر والرسالة. ولو بتستخدم extension بتاع PowerShell في VS Code، نفس الفحص شغال جواه وبيعلّم تحت الكود وانت بتكتب.

ولما السكربت يتصرف غريب ومش عارف بيقف فين: [[Set-PSDebug -Trace 1]] بيطبع كل سطر قبل ما يتنفذ (زي [[bash -x]])، تشغّل السكربت وتشوف، وبعدين [[Set-PSDebug -Off]] تقفل التتبع عشان ميفضلش شغال في النافذة.`,
          example: R`Install-Module PSScriptAnalyzer -Scope CurrentUser
Invoke-ScriptAnalyzer .\backup.ps1
Set-PSDebug -Trace 1
.\backup.ps1
Set-PSDebug -Off`,
          try: "شغّله على backup.ps1 اللي تحت.",
          practice: [
            { lvl: 'سريع', t: R`سكربت فيه سطر [[gci | % { $_.Name }]]، وشغّل [[Invoke-ScriptAnalyzer]] عليه، وبعدين اكتبه بالأسامي الكاملة وشغّله تاني.`, done: R`بيطلع [[PSAvoidUsingCmdletAliases]] مرتين (لـ [[gci]] و [[%]]) ومعاهم رقم السطر، وبعد [[Get-ChildItem]] و [[ForEach-Object]] مفيش ناتج. (أسامي القواعد من توثيق PSScriptAnalyzer.)`, sol: R`~~~powershell sa0.ps1
gci | % { $_.Name }
~~~

~~~text الناتج (PSScriptAnalyzer 1.25.0؛ 7.7 و 5.1)
> Invoke-ScriptAnalyzer -Path .\sa0.ps1 | ForEach-Object { '{0} line {1}: {2}' -f $_.RuleName, $_.Line, $_.Message }
PSAvoidUsingCmdletAliases line 1: 'gci' is an alias of 'Get-ChildItem'. Alias can introduce possible problems and make scripts hard to maintain. Please consider changing alias to its full content.
PSAvoidUsingCmdletAliases line 1: '%' is an alias of 'ForEach-Object'. Alias can introduce possible problems and make scripts hard to maintain. Please consider changing alias to its full content.
~~~

~~~powershell sa0.ps1 (بعد التصليح)
Get-ChildItem | ForEach-Object { $_.Name }
~~~

~~~text الناتج
> @(Invoke-ScriptAnalyzer -Path .\sa0.ps1).Count
0
~~~

**ليه:** PSScriptAnalyzer بيقرا الكود من غير ما يشغّله ويقارنه بقواعد. الـ aliases زي [[gci]] و [[%]] بتختلف من جهاز للتاني (وفي Linux [[ls]] مش alias أصلًا)، فالقاعدة بتطلب الاسم الكامل في السكربتات. في الترمنال استخدم اللي يريحك.

**تجهيز التجربة:** الموديول اتنزّل في فولدر تجربة بـ [[Save-Module PSScriptAnalyzer -Path .\mods]] واتضاف لـ [[$env:PSModulePath]] في الجلسة بس. على جهازك العادي: [[Install-Module PSScriptAnalyzer -Scope CurrentUser]].

**الغلطة الشائعة:** تشغّل [[Invoke-ScriptAnalyzer]] على فولدر من غير [[-Recurse]] وتفتكر إنه حلل اللي تحت.` },
            { lvl: 'تطبيق', t: R`function اسمها [[Remove-OldLogs]] بتمسح ملفات من غير [[SupportsShouldProcess]]، وحلّلها، وبعدين صلّحها بـ [[[CmdletBinding(SupportsShouldProcess)]]] و [[$PSCmdlet.ShouldProcess]].`, done: R`قبل التصليح بيطلع [[PSUseShouldProcessForStateChangingFunctions]] (الأوامر اللي بتبدأ بـ Remove و Set و New وغيرهم المفروض تدعم [[-WhatIf]])، وبعده التحذير ده بيختفي و [[Remove-OldLogs -WhatIf]] بيطبع سطور What if بس. هيفضل تحذير [[PSUseSingularNouns]] لأن الاسم جمع؛ سمّيها [[Remove-OldLog]] والعدد يبقى ٠.`, sol: R`~~~powershell sa1.ps1 (قبل)
function Remove-OldLogs { param($Path) Get-ChildItem $Path -Filter *.log | Remove-Item }
~~~

~~~text الناتج
> Invoke-ScriptAnalyzer -Path .\sa1.ps1 | ForEach-Object { '{0} ({1})' -f $_.RuleName, $_.Severity }
PSUseShouldProcessForStateChangingFunctions (Warning)
PSUseSingularNouns (Warning)
~~~

~~~powershell sa1.ps1 (بعد)
function Remove-OldLogs {
    [CmdletBinding(SupportsShouldProcess)]
    param([string]$Path)
    foreach ($f in Get-ChildItem $Path -Filter *.log) {
        if ($PSCmdlet.ShouldProcess($f.FullName, 'Remove')) { Remove-Item $f.FullName }
    }
}
~~~

~~~text الناتج (sl فيه a.log و b.log؛ 7.7 و 5.1)
> @(Invoke-ScriptAnalyzer -Path .\sa1.ps1).Count
1
> . .\sa1.ps1; Remove-OldLogs -Path .\sl -WhatIf
What if: Performing the operation "Remove" on target "C:\Users\student\lab\sl\a.log".
What if: Performing the operation "Remove" on target "C:\Users\student\lab\sl\b.log".
> (Get-ChildItem sl).Count
2
~~~

**ليه:** أي function اسمها بيبدأ بـ verb بيغيّر حاجة (Remove و Set و New و Stop...) القاعدة بتطلب إنها تدعم [[-WhatIf]] و [[-Confirm]]. [[SupportsShouldProcess]] بيضيف الاتنين، و [[$PSCmdlet.ShouldProcess(target, action)]] بيرجع False ويطبع سطر What if لما المستخدم يكتب [[-WhatIf]]، فالمسح مبيحصلش. الملفين لسه موجودين.

**التحذير اللي فضل (اتعرف من التجربة):** [[PSUseSingularNouns]]: أسامي أوامر PowerShell مفرد ([[Get-Process]] مش Get-Processes). لما سمّيتها [[Remove-OldLog]] العدد بقى [[0]] في 7.7 و 5.1.

**الغلطة الشائعة:** تحط [[SupportsShouldProcess]] وتنسى [[if ($PSCmdlet.ShouldProcess(...))]]: التحذير هيختفي بس [[-WhatIf]] مش هيمنع المسح.` },
            { lvl: 'تحدي', t: R`[[lint.ps1]] بيحلل كل ملفات [[.ps1]] في الفولدر واللي تحته ([[-Recurse]])، ويطبع لكل مشكلة الملف ورقم السطر واسم القاعدة، ويتجاهل [[PSAvoidUsingWriteHost]] بـ [[-ExcludeRule]]، ويخرج بـ [[exit 1]] لو فيه أي Warning أو Error.`, done: R`على فولدر نضيف [[$LASTEXITCODE]] = ٠، ولو زوّدت [[gci]] في أي ملف بيبقى ١ والسطر بتاعه بيتطبع، و [[Write-Host]] مبيطلّعش حاجة. ده نفس اللي بيتحط في CI قبل الـ merge.`, sol: R`~~~powershell lint.ps1
param([string]$Path = '.')
$found = Invoke-ScriptAnalyzer -Path $Path -Recurse -ExcludeRule PSAvoidUsingWriteHost -Severity Warning, Error
foreach ($r in $found) { '{0}:{1}  {2}' -f (Resolve-Path -Relative $r.ScriptPath), $r.Line, $r.RuleName }
if ($found) { exit 1 }
'clean'
exit 0
~~~

~~~text الناتج (lintme\a.ps1 فيه Write-Host و lintme\sub\b.ps1 نضيف؛ 7.7 و 5.1)
> .\lint.ps1 -Path .\lintme; "exit $LASTEXITCODE"
clean
exit 0
> Add-Content .\lintme\sub\b.ps1 'gci'
> .\lint.ps1 -Path .\lintme; "exit $LASTEXITCODE"
.\lintme\sub\b.ps1:2  PSAvoidUsingCmdletAliases
exit 1
~~~

**ليه:** [[-Recurse]] بيحلل الفولدر وكل اللي تحته، و [[-ExcludeRule PSAvoidUsingWriteHost]] بيشيل القاعدة دي بس (عشان [[a.ps1]] متطلعش)، و [[-Severity Warning, Error]] بيسيب الـ Information. [[Resolve-Path -Relative]] بيطبع المسار قصير. [[if ($found)]] صح لو فيه نتيجة واحدة على الأقل، فالكود 1، وده اللي الـ CI بيقرا.

**الغلطة الشائعة:** [[Invoke-ScriptAnalyzer -Path .\a.ps1, .\b.ps1]]: [[-Path]] بياخد مسار واحد بس؛ لملفات كتير ادّيله الفولدر بـ [[-Recurse]] أو لف عليهم.` },
          ],
          deep: {
            why: R`PowerShell بيسامح في حاجات كتير بتبوظ بعدين: aliases في سكربت هيشتغل على لينكس، أو متغير اتكتب غلط، أو Write-Host في فانكشن المفروض ترجّع داتا. PSScriptAnalyzer بيقرا الكود ويطلّعلك ده قبل ما تشغّل، زي shellcheck للـ bash.`,
            how: R`[[Install-Module -Name PSScriptAnalyzer -Scope CurrentUser]] مرة واحدة. [[Invoke-ScriptAnalyzer -Path script.ps1]] بيحلل.

بيكتشف: cmdlets قديمة، وأسلوب كود مش PowerShell-idiomatic، ومشاكل compatibility، ومشاكل أمان.

في VS Code مع extension بتاع PowerShell: بيعلّم على المشاكل وانت بتكتب.

ومن الـ docs الرسمية للموديول: [[-Path]] ممكن تبقى فولدر ومعاها [[-Recurse]] فيفحص كل السكربتات اللي جواه، و [[-Severity Error]] بيعرض الأخطاء بس من غير التحذيرات، و [[-ExcludeRule]] بيتجاهل قاعدة انت قاصدها (زي PSAvoidUsingWriteHost في سكربت للشاشة بس)، و [[-Fix]] بيصلّح لوحده الحاجات البسيطة زي الـ aliases.

والتتبع: [[Set-PSDebug -Trace 1]] بيطبع كل سطر قبل ما يتنفذ، و [[-Trace 2]] بيزوّد عليه كل متغير اتحطت فيه قيمة ([[SET $x = '1']]) وكل فانكشن اتنادت ([[CALL function]])، وجربت الاتنين في 7.6. و [[Set-PSDebug -Strict]] بيرمي error لو قريت متغير عمره ما اتعمل (غالبًا اسم متكتب غلط)، بدل ما PowerShell يرجّع [[$null]] بهدوء. وكلهم بيتقفلوا بـ [[Set-PSDebug -Off]].`,
            when: "قبل أي سكربت يشتغل على سيرفر. ولما سكربت بيتصرف غريب.",
            mistakes: "تتجاهل الـ warnings «عشان السكربت شغال». كتير منها بتكشف مشاكل مش واضحة."
          },
          teach: R`## الفكرة: أداة تقرا الكود، وأداة تتابعه وهو شغال

المثال ٥ سطور: سطرين لـ **PSScriptAnalyzer** (بيقرا السكربت من غير ما يشغّله ويطلّع المشاكل)، و ٣ لـ **Set-PSDebug** (بيطبع كل سطر قبل ما يتنفذ). وهنجرّبهم على [[backup.ps1]] بتاع درس «أتمتة جاهزة».

---

## ١. التسطيب: [[Install-Module PSScriptAnalyzer -Scope CurrentUser]]

~~~powershell
Install-Module PSScriptAnalyzer -Scope CurrentUser
~~~

| الحتة | معناها |
|---|---|
| [[Install-Module]] | نزّل موديول من PowerShell Gallery (المخزن الرسمي للموديولات على النت) |
| [[PSScriptAnalyzer]] | اسم الموديول، من مايكروسوفت |
| [[-Scope CurrentUser]] | سطّبه ليوزرك بس، فمش محتاج أدمن |

أول مرة هيسألك إنك تثق في PSGallery (لأنها [[Untrusted]] افتراضيًا)، اكتب Y. وبتتعمل مرة واحدة.

> الجهاز اللي اتراجع عليه مفيهوش الموديول ده ومتسطبش عليه عشان منغيّرش فيه حاجة، فجزء PSScriptAnalyzer اتجرّب جوه Docker في PowerShell 7 على لينكس بنسخة الموديول 1.23.0.

---

## ٢. الفحص: [[Invoke-ScriptAnalyzer .\backup.ps1]]

~~~powershell
Invoke-ScriptAnalyzer .\backup.ps1
~~~

~~~text الناتج
RuleName              Severity ScriptName Line Message
--------              -------- ---------- ---- -------
PSAvoidUsingWriteHost Warning  backup.ps1 16   File 'backup.ps1' uses Write-Host. Avoid using Write-Host because it might not work in all hosts, does not work when there is no host, and (prior to PS 5.0) cannot be suppressed, captured, or redirected. Instead, use Write-Output, Write-Verbose, or Write-Information.
~~~

نقرا الأعمدة:

| العمود | معناه |
|---|---|
| [[RuleName]] | اسم القاعدة اللي اتكسرت. [[PSAvoidUsingWriteHost]] يعني «ابعد عن Write-Host» |
| [[Severity]] | الخطورة: [[Error]] أو [[Warning]] أو [[Information]] |
| [[ScriptName]] و [[Line]] | الملف ورقم السطر: 16 هو سطر [[Write-Host "Saved $zip"]] |
| [[Message]] | الشرح والبديل |

ده Warning مش Error: السكربت شغال، بس Write-Host مبيدخلش الـ pipeline (درس Write-Host والـ output).

جربت كمان ملف فيه سطرين وحشين:

~~~powershell
gci *.log | % { $_.Name }
$unused = 5
~~~

~~~text الناتج
RuleName                             Severity ScriptName Line Message
--------                             -------- ---------- ---- -------
PSUseDeclaredVarsMoreThanAssignments Warning  bad.ps1    2    The variable 'unused' is assigned but never used.
PSAvoidUsingCmdletAliases            Warning  bad.ps1    1    'gci' is an alias of 'Get-ChildItem'. ...
PSAvoidUsingCmdletAliases            Warning  bad.ps1    1    '%' is an alias of 'ForEach-Object'. ...
~~~

[[gci]] و [[%]] اختصارات (aliases)، مريحة في الترمنال بس بتخلي السكربت صعب يتقري. و [[$unused]] متغير اتعمل ومحدش استخدمه، وده غالبًا اسم متكتب غلط في حتة تانية.

---

## ٣. التتبع: [[Set-PSDebug -Trace 1]]

~~~powershell
Set-PSDebug -Trace 1
.\backup.ps1
Set-PSDebug -Off
~~~

- [[Set-PSDebug -Trace 1]] من هنا ورايح، اطبع كل سطر قبل ما يتنفذ. زي [[bash -x]].
- [[.\backup.ps1]] شغّل السكربت.
- [[Set-PSDebug -Off]] اقفل التتبع، وإلا هيفضل شغال في النافذة دي.

اتجرّب على ويندوز في PowerShell 7.6 و 5.1 (نفس السطور) على فولدر فيه [[src\a.txt]]:

~~~text الناتج (مختصر)
DEBUG:    6+  >>>> $ErrorActionPreference = "Stop"
DEBUG:    8+ if ( >>>> -not (Test-Path $Dest)) {
DEBUG:    9+      >>>> New-Item -ItemType Directory -Path $Dest | Out-Null
DEBUG:   12+  >>>> $stamp = Get-Date -Format "yyyy-MM-dd_HH-mm"
DEBUG:   13+  >>>> $zip = Join-Path $Dest "backup_$stamp.zip"
DEBUG:   15+  >>>> Compress-Archive -Path "$Source\*" -DestinationPath $zip
...
DEBUG:   16+  >>>> Write-Host "Saved $zip" -ForegroundColor Green
Saved .\backups\backup_2026-10-06_09-46.zip
~~~

نقرا السطر:

| الحتة | معناها |
|---|---|
| [[DEBUG:]] | سطر تتبع، مش من سكربتك |
| [[12+]] | رقم السطر في الملف |
| [[>>>>]] | السهم بيشاور على الحتة اللي هتتنفذ دلوقتي |

لاحظ إن السطر 9 ظهر، يعني [[backups]] مكانش موجود فاتعمل. ولما وصل [[Compress-Archive]] دخل جوه كود الموديول نفسه وطبع مئات السطور (الناتج كله كان حوالي 420 سطر في 7 و 220 في 5.1)، وبعدين رجع لسطر 16. فدوّر على أرقام سطور سكربتك بس.

---

## الخلاصة

| عايز | استخدم |
|---|---|
| مشاكل قبل التشغيل | [[Invoke-ScriptAnalyzer .\script.ps1]] (بعد [[Install-Module PSScriptAnalyzer -Scope CurrentUser]] مرة واحدة) |
| تشوف السكربت بيقف فين | [[Set-PSDebug -Trace 1]] وشغّل، وبعدين [[Set-PSDebug -Off]] |
| الفحص وانت بتكتب | extension بتاع PowerShell في VS Code (نفس القواعد) |`,
          lines: [
            R`بينزّل موديول PSScriptAnalyzer من PowerShell Gallery ويسطّبه. [[-Scope CurrentUser]] بيخليه ليوزرك بس فمش محتاج أدمن، وأول مرة ممكن يسألك تثق في PSGallery (اكتب Y). بتتعمل مرة واحدة على الجهاز.`,
            R`بيقرا [[backup.ps1]] من غير ما يشغّله، ويطبع جدول بالمشاكل: اسم القاعدة (RuleName) والخطورة (Error أو Warning أو Information) ورقم السطر والرسالة. لو مطبعش حاجة يبقى ملقاش مشاكل.`,
            R`بيشغّل التتبع في النافذة دي: كل سطر هيتطبع قبل ما يتنفذ وقدامه «DEBUG:» ورقمه (زي [[bash -x]])، فتشوف السكربت وقف فين أو دخل أنهي فرع.`,
            R`بيشغّل السكربت والتتبع شغال، فتشوف كل سطر بيتنفذ بالترتيب وسط الناتج.`,
            R`بيقفل التتبع. لازم تعمله، لأن [[Set-PSDebug]] بيفضل شغال في النافذة دي لحد ما تقفله، وكل أمر هتكتبه بعد كده هيتطبع معاه سطور DEBUG.`
          ],
          sol: R`الـ Install-Module بيحمّل من PowerShell Gallery (هيسألك إنك تثق في PSGallery لأنها [[Untrusted]] افتراضيًا، اكتب Y؛ وفي 5.1 على جهاز جديد ممكن يسألك قبلها يسطّب NuGet provider، اكتب Y برضه). بعدين [[Invoke-ScriptAnalyzer .\backup.ps1]] على backup.ps1 بتاع الدرس اللي تحت بيطلّع تحذير واحد: [[PSAvoidUsingWriteHost]] بـ Severity Warning على [[Line 16]] (سطر Write-Host)، عشان Write-Host مش بيدخل الـ pipeline. (الجزء ده اتجرّب على لينكس بـ PowerShell 7؛ الجهاز اللي راجعت عليه مفيهوش PSScriptAnalyzer فمعدتوش هنا، ورقم السطر اتأكدت منه في الملف.)

ده مش error والسكربت شغال، بس لو هتستخدم الناتج في سكربت تاني استخدم Write-Output. ولو عندك aliases زي [[gci]] و [[%]] في السكربت هيطلع [[PSAvoidUsingCmdletAliases]]، ولو متغير متعرفش وما استخدمتوش [[PSUseDeclaredVarsMoreThanAssignments]].

و [[Set-PSDebug -Trace 1]] اتجرّب على ويندوز في 7.6 و 5.1: بيطبع سطور زي [[DEBUG:   12+  >>>> $stamp = Get-Date -Format "yyyy-MM-dd_HH-mm"]] (رقم السطر والأمر)، ولما وصل Compress-Archive دخل جواه وطبع حوالي 270 سطر من كود الموديول نفسه، وبعدين رجع لسطر 16 بتاعك. فمتتخضش، دور على أرقام سطور سكربتك.`
        }
      ]
    }
]);
