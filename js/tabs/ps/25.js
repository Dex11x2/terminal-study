// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "مشروع ٣: من سكربت لموديول",
      l: 3,
      time: R`حوالي ساعة ونص`,
      goal: [
        R`تحوّل [[pc.ps1]] لتلات أوامر بأسماء زي أوامر النظام: [[Set-PcSchedule]] و [[Get-PcSchedule]] و [[Stop-PcSchedule]].`,
        R`تخلي [[Get-Help]] يشتغل على أوامرك انت بالأمثلة والشرح، زي أي أمر أصلي.`,
        R`تعمل ملف [[.psd1]] فيه نسخة الأداة ومتطلباتها.`,
        R`تخلي Tab يقترح قيم انت حددتها.`,
        R`تسطّبه مرة، فيشتغل في أي نافذة من غير [[Import-Module]].`,
      ],
      use: {
        prog: R`ده الفرق بين سكربت وبين **حزمة**: اسم، ونسخة، وواجهة معلنة، وتوثيق جواها. نفس اللي بيفرّق بين ملف [[.js]] وبين package على npm.`,
        net: R`أدوات السيرفر بتتسطب مرة وتتنادى من أي سكربت أو مهمة مجدولة. الموديول هو شكل التوزيع الرسمي في PowerShell، و [[Install-Module]] بياخد نفس الشكل ده.`,
        cs: R`الموديول بيفرض حدود: إيه اللي بره (الواجهة) وإيه اللي جوه (التفاصيل). ده الـ encapsulation بالظبط، ومن غيره أي حد هيعتمد على تفاصيلك ومش هتقدر تغيّرها بعد كده.`,
        work: R`الأداة اللي محتاجة مسار كامل ومحتاج تفتكر اسم ملفها مش هتتستخدم. اللي بتتكتب باسمها وبيكمّلها الـ Tab بتبقى جزء من يومك.`,
      },
      lab: R`New-Item -ItemType Directory "$HOME\lab\PcTool" -Force
Set-Location "$HOME\lab"`,
      projects: [
        { lvl: 'صغير', t: R`نسختين جنب بعض`, what: R`خلي عندك [[PcTool\1.0.0]] و [[PcTool\1.1.0]] في نفس الفولدر (كل واحدة بـ psd1 بنسختها، ودالة [[Get-PcVer]] بترجّع رقمها)، وجرّب [[Import-Module PcTool -RequiredVersion 1.0.0]]. هتفهم ليه الـ manifest لازم يبقى فيه نسخة. من دروس ٣ و ٥.`, done: R`[[Get-Module -ListAvailable PcTool]] بيطلّع النسختين، و [[Import-Module PcTool]] من غير نسخة بيحمّل [[1.1.0]] (الأعلى)، و [[-RequiredVersion 1.0.0]] في جلسة جديدة بيخلي [[Get-PcVer]] يطبع [[1.0.0]].`, sol: R`~~~powershell
foreach ($v in '1.0.0', '1.1.0') {
    $d = ".\mods\PcTool\$v"
    New-Item -ItemType Directory $d -Force | Out-Null
    "function Get-PcVer { '$v' }" | Set-Content "$d\PcTool.psm1" -Encoding utf8
    New-ModuleManifest -Path "$d\PcTool.psd1" -RootModule 'PcTool.psm1' -ModuleVersion $v -FunctionsToExport 'Get-PcVer' -CmdletsToExport @() -VariablesToExport @() -AliasesToExport @()
}
$env:PSModulePath = "$PWD\mods" + [IO.Path]::PathSeparator + $env:PSModulePath
Get-Module -ListAvailable PcTool | ForEach-Object { "{0} {1}" -f $_.Name, $_.Version }
Import-Module PcTool; Get-PcVer
pwsh -NoProfile -Command "Import-Module PcTool -RequiredVersion 1.0.0; Get-PcVer"
pwsh -NoProfile -Command "try { Import-Module PcTool -RequiredVersion 2.0.0 -ErrorAction Stop } catch { $__bt$_.FullyQualifiedErrorId }"
~~~

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1 بـ powershell بدل pwsh)
PcTool 1.1.0
PcTool 1.0.0
1.1.0
1.0.0
Modules_ModuleWithVersionNotFound,Microsoft.PowerShell.Commands.ImportModuleCommand
~~~

**الشكل على الديسك** [[mods\PcTool\1.0.0\PcTool.psd1]] و [[mods\PcTool\1.1.0\PcTool.psd1]]: فولدر باسم الموديول، وجواه فولدر لكل نسخة **اسمه نفس [[ModuleVersion]]** اللي في الـ psd1. لو اسم الفولدر مش زي النسخة اللي جوه الـ manifest، PowerShell مش هيعتبره نسخة.

**من غير نسخة** [[Import-Module]] بياخد الأعلى ([[1.1.0]]). **بـ [[-RequiredVersion]]** بياخد النسخة دي بالظبط، ولو مش موجودة بيرمي [[Modules_ModuleWithVersionNotFound]] بدل ما يحمّل حاجة تانية.

**ليه جلسة جديدة للـ 1.0.0؟** الجلسة الأولى حمّلت 1.1.0 خلاص، وموديولين بنفس الاسم في نفس الجلسة بيلخبطوا مين اللي [[Get-PcVer]] بتاعه هيتنادي.

**ده ليه الـ manifest لازم فيه نسخة**: الموديول اللي من غير psd1 ملوش نسخة (بيبان [[0.0]])، فمينفعش تخلي نسختين جنب بعض ولا تقول «عايز القديمة». ولما تكسر حاجة في نسخة جديدة، اللي بيعتمد على القديمة يقدر يفضل عليها بـ [[-RequiredVersion]].` },
        { lvl: 'صغير', t: R`إكمال من الواقع`, what: R`[[Register-ArgumentCompleter]] بيقرا أسماء حقيقية وقت ما تدوس Tab: أسماء الفولدرات في [[$HOME\code]] لأمر [[Open-Project]]، بدل قايمة ثابتة. من درس ٤.`, done: R`[[TabExpansion2]] على [[Open-Project ]] بيرجّع أسامي الفولدرات الموجودة بس. ولو عملت فولدر جديد، بيظهر في الاقتراحات من غير [[Import-Module]] تاني، ولو مفيش [[$HOME\code]] مفيش error.`, sol: R`~~~powershell
function Get-CodeRoot {
    if ($env:CODE_ROOT) { $env:CODE_ROOT } else { Join-Path $HOME 'code' }
}

function Open-Project {
<#
.SYNOPSIS
    بيفتح فولدر مشروع من فولدر الكود في Explorer أو VS Code.
.PARAMETER Name
    اسم فولدر المشروع. اضغط Tab بعد -Name عشان تشوف المشاريع الموجودة.
.EXAMPLE
    Open-Project shop-api -WhatIf
    بيقولك هيفتح أنهي فولدر من غير ما يفتحه.
#>
    [CmdletBinding(SupportsShouldProcess)]
    param([Parameter(Mandatory, Position = 0)][string]$Name)
    $path = Join-Path (Get-CodeRoot) $Name
    if (-not (Test-Path $path -PathType Container)) { throw "مفيش مشروع اسمه $Name في $(Get-CodeRoot)" }
    if ($PSCmdlet.ShouldProcess($path, 'Open')) { Invoke-Item $path }
}

Register-ArgumentCompleter -CommandName Open-Project -ParameterName Name -ScriptBlock {
    param($cmd, $param, $word)
    $root = Get-CodeRoot
    if (-not (Test-Path $root)) { return }
    Get-ChildItem $root -Directory -Name | Where-Object { $_ -like "$word*" } |
        ForEach-Object { [System.Management.Automation.CompletionResult]::new($_, $_, 'ParameterValue', (Join-Path $root $_)) }
}

Export-ModuleMember -Function Open-Project
~~~

التجربة ([[$env:CODE_ROOT]] بيشاور على فولدر في المعمل عشان منلمسش فولدر الكود الحقيقي):

~~~powershell
Import-Module .\OpenProject.psm1
$env:CODE_ROOT = Join-Path $PWD 'code'
function Show-Tab($s) { "{0,-22} -> {1}" -f $s, ((TabExpansion2 $s $s.Length).CompletionMatches.CompletionText -join ' ') }
Show-Tab 'Open-Project '
New-Item -ItemType Directory .\code\shop-api, .\code\shop-web, .\code\notes -Force | Out-Null
Show-Tab 'Open-Project '
Show-Tab 'Open-Project sh'
New-Item -ItemType Directory .\code\shop-admin | Out-Null
Show-Tab 'Open-Project sh'
Open-Project shop-api -WhatIf
try { Open-Project nope } catch { $_.Exception.Message }
~~~

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1)
Open-Project           -> .\AppData .\OpenProject.psm1 .\PcTool .\tmp
Open-Project           -> notes shop-api shop-web
Open-Project sh        -> shop-api shop-web
Open-Project sh        -> shop-admin shop-api shop-web
What if: Performing the operation "Open" on target "C:\Users\student\lab\code\shop-api".
مفيش مشروع اسمه nope في C:\Users\student\lab\code
~~~

**أول سطر**: فولدر [[code]] لسه مش موجود، فالـ completer عمل [[return]] من غير ما يرجّع حاجة، و PowerShell رجع لاقتراحه العادي (أسامي الملفات اللي جنبك). مفيش error، وده المطلوب.

**الفولدر الجديد ظهر من غير [[Import-Module]]**: الـ scriptblock بيتنفّذ مع كل Tab ويقرا الفولدر ساعتها. لو كنت حسبت القايمة مرة واحدة فوق في الموديول، كانت هتفضل قديمة لحد ما تعمل import تاني.

**[[Get-CodeRoot]]** دالة داخلية (مش مصدّرة) والـ completer بيناديها عادي، لأن الـ scriptblock اتكتب جوه الموديول فبيشوف دواله. وبتسمحلك تغيّر المكان بـ [[$env:CODE_ROOT]] من غير ما تعدّل الكود.

**[[CompletionResult]] بأربع قيم**: الرابعة (المسار الكامل) بتظهر كـ tooltip في [[Ctrl+Space]]، فتعرف الفولدر ده فين.` },
        { lvl: 'متوسط', t: R`موديول أدواتك الشخصي`, what: R`موديول اسمه [[MyTools]] فيه كل دالة بتكررها: [[Get-Stamp]] و [[Write-Log]] و [[Test-Port]]، بمساعدة لكل واحدة و manifest بأسامي صريحة. سطّبه مرة، وشيل الدوال دي من [[$PROFILE]]. من دروس ١ و ٢ و ٣ و ٥.`, done: R`من [[pwsh -NoProfile]] جديد [[Test-Port localhost 80]] بيشتغل من غير Import ومن غير profile، و [[Get-Help Write-Log -Examples]] فيه مثالك، و [[Test-ModuleManifest]] بيعدّي، و [[$PROFILE]] مبقاش فيه الدوال دي.`, sol: R`~~~powershell
function Get-Stamp {
<#
.SYNOPSIS
    بيرجّع الوقت دلوقتي كنص ثابت ينفع في أسامي الملفات واللوج.
.PARAMETER Format
    شكل الوقت. الافتراضي yyyy-MM-dd_HH-mm-ss.
.EXAMPLE
    "backup-$(Get-Stamp).zip"
    اسم ملف فيه الوقت زي backup-2026-12-23_21-40-00.zip.
#>
    [CmdletBinding()]
    param([string]$Format = 'yyyy-MM-dd_HH-mm-ss')
    (Get-Date).ToString($Format)
}

function Write-Log {
<#
.SYNOPSIS
    بيكتب سطر في ملف لوج ومعاه الوقت.
.PARAMETER Message
    النص اللي هيتكتب.
.PARAMETER Path
    ملف اللوج. الافتراضي run.log في الفولدر الحالي.
.EXAMPLE
    Write-Log 'بدأ النسخ' -Path .\backup.log
    بيضيف سطر زي [2026-12-23 21:40:00] بدأ النسخ.
#>
    [CmdletBinding(SupportsShouldProcess)]
    param([Parameter(Mandatory, Position = 0)][string]$Message, [string]$Path = '.\run.log')
    $line = '[{0}] {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Message
    if ($PSCmdlet.ShouldProcess($Path, 'Add log line')) { Add-Content -Path $Path -Value $line -Encoding utf8 }
}

function Test-Port {
<#
.SYNOPSIS
    بيقولك بورت TCP مفتوح ولا لأ، بمهلة قصيرة.
.PARAMETER ComputerName
    اسم الجهاز أو الـ IP.
.PARAMETER Port
    رقم البورت.
.PARAMETER TimeoutMs
    أقصى وقت انتظار بالملي ثانية. الافتراضي 1000.
.EXAMPLE
    Test-Port localhost 80
    True لو فيه برنامج سامع على 80.
#>
    [CmdletBinding()]
    [OutputType([bool])]
    param([Parameter(Mandatory, Position = 0)][string]$ComputerName,
          [Parameter(Mandatory, Position = 1)][ValidateRange(1, 65535)][int]$Port,
          [int]$TimeoutMs = 1000)
    $client = [System.Net.Sockets.TcpClient]::new()
    try {
        $task = $client.ConnectAsync($ComputerName, $Port)
        $task.Wait($TimeoutMs) -and $client.Connected
    } catch { $false } finally { $client.Dispose() }
}

Export-ModuleMember -Function Get-Stamp, Write-Log, Test-Port
~~~

السطوب في فولدر المعمل (في الحقيقة [[-Destination]] بتاع [[Install-PcTool.ps1]] أو فولدرك في [[PSModulePath]]):

~~~powershell
New-Item -ItemType Directory .\mods\MyTools\1.0.0 -Force | Out-Null
Copy-Item .\MyTools\MyTools.psm1 .\mods\MyTools\1.0.0
New-ModuleManifest -Path .\mods\MyTools\1.0.0\MyTools.psd1 -RootModule 'MyTools.psm1' -ModuleVersion '1.0.0' -Description 'دوالي اللي بكررها' -PowerShellVersion '5.1' -FunctionsToExport 'Get-Stamp', 'Write-Log', 'Test-Port' -CmdletsToExport @() -VariablesToExport @() -AliasesToExport @()
Test-ModuleManifest .\mods\MyTools\1.0.0\MyTools.psd1 | ForEach-Object { "{0} {1}: {2}" -f $_.Name, $_.Version, ($_.ExportedFunctions.Keys -join ', ') }

# بورت سامع في المعمل عشان نجرّب عليه
$l = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 0); $l.Start(); $port = $l.LocalEndpoint.Port
$env:PSModulePath = "$PWD\mods" + [IO.Path]::PathSeparator + $env:PSModulePath
pwsh -NoProfile -Command "'محمّل في الأول؟ ' + [bool](Get-Module MyTools); 'بورت مقفول (1): ' + (Test-Port localhost 1 -TimeoutMs 500); 'بورت سامع، localhost: ' + (Test-Port localhost $port); 'بورت سامع، 127.0.0.1: ' + (Test-Port 127.0.0.1 $port); 'بورت سامع، localhost بمهلة 3000: ' + (Test-Port localhost $port -TimeoutMs 3000); Write-Log 'تجربة' -Path .\t.log; Get-Content .\t.log -Encoding utf8; Get-Help Write-Log -Examples | Out-String -Stream | Where-Object { $__bt$_.Trim() } | Select-Object -Last 2"
$l.Stop()
~~~

~~~text الناتج (PowerShell 7.7، الوقت في سطر اللوج اتشال)
MyTools 1.0.0: Get-Stamp, Write-Log, Test-Port
محمّل في الأول؟ False
بورت مقفول (1): False
بورت سامع، localhost: False
بورت سامع، 127.0.0.1: True
بورت سامع، localhost بمهلة 3000: True
[<وقت>] تجربة
    PS > Write-Log 'بدأ النسخ' -Path .\backup.log
    بيضيف سطر زي [2026-12-23 21:40:00] بدأ النسخ.
~~~

~~~text الناتج (PowerShell 5.1، نفس الكود بـ powershell)
MyTools 1.0.0: Get-Stamp, Write-Log, Test-Port
محمّل في الأول؟ False
بورت مقفول (1): False
بورت سامع، localhost: True
بورت سامع، 127.0.0.1: True
بورت سامع، localhost بمهلة 3000: True
[<وقت>] تجربة
    PS C:\>Write-Log 'بدأ النسخ' -Path .\backup.log
    بيضيف سطر زي [2026-12-23 21:40:00] بدأ النسخ.
~~~

**المفاجأة: [[localhost]] طلع [[False]] في 7 والبورت سامع!** البرنامج التجريبي سامع على IPv4 بس ([[127.0.0.1]])، و [[localhost]] على Windows بيترجم لـ [[::1]] (IPv6) الأول. فأول محاولة بتفشل وبعدين .NET يجرّب IPv4، والرحلة دي أخدت حوالي ٢ ثانية في تجربتنا، أكتر من مهلة الـ 1000 ملي ثانية. بـ [[127.0.0.1]] أو بمهلة 3000 طلع [[True]]. و 5.1 (على .NET Framework) وصل في المهلة. الدرس: لما [[Test-Port]] يقول False على جهازك، جرّب الـ IP قبل ما تقول البرنامج واقع، أو كبّر [[-TimeoutMs]].

**[[$task.Wait($TimeoutMs) -and $client.Connected]]**: [[Wait]] بيرجّع False لو المهلة خلصت قبل ما الاتصال يخلص، فمش هنستنى الـ timeout الطويل بتاع Windows (حوالي ٢١ ثانية) على جهاز مش بيرد. و [[finally]] بيقفل الـ socket في كل الحالات.

**الـ manifest بـ [[PowerShellVersion = '5.1']]** والكود مفيهوش حاجة خاصة بـ 7، فالموديول اشتغل في الاتنين. ومحمّل في الأول [[False]] يثبت إن الـ autoload هو اللي حمّله لما ناديت [[Test-Port]].

**شيلهم من [[$PROFILE]]**: افتح [[code $PROFILE]] وامسح تعريف الدوال التلاتة. لو سيبتهم، الـ profile هيعرّفهم في كل نافذة والنسخة اللي في الـ profile هي اللي هتتنادي، فأي تصليح في الموديول مش هيبان. [[pwsh -NoProfile]] اللي جربنا بيه بيثبت إن الموديول شغال من غير الـ profile.` },
        { lvl: 'متوسط', t: R`وزّعه على حد تاني`, what: R`اضغط فولدر الموديول في [[.zip]] بـ [[Compress-Archive]]، وابعته لزميلك، وخليه يفك الضغط في [[Documents\PowerShell\Modules]]. لو اشتغل عنده من غير ما تشرحله حاجة، يبقى الموديول متكامل. من درس ٥.`, done: R`على جهاز تاني (أو فولدر تجريبي زوّدته لـ [[PSModulePath]]) [[Get-Command -Module PcTool]] بيطلّع التلات أوامر بس، و [[Get-Help Set-PcSchedule]] شغالة، والـ Tab بيقترح الدقايق. ولو الـ zip فيه فولدر زيادة فوق [[PcTool]] هتلاحظ إنه مبيتلاقيش، وتصلّحه.`, sol: R`~~~powershell
# عندك: اضغط فولدر الموديول نفسه (مش اللي جواه، ومش فولدر فوقه)
Compress-Archive -Path .\PcTool -DestinationPath .\PcTool-1.0.0.zip -Force

# عند زميلك (هنا فولدر تجريبي بدل Documents\PowerShell\Modules)
New-Item -ItemType Directory .\friend\Modules -Force | Out-Null
Expand-Archive .\PcTool-1.0.0.zip -DestinationPath .\friend\Modules -Force
(Get-ChildItem .\friend\Modules -Recurse -File | ForEach-Object { $_.FullName.Replace("$PWD\", '') }) -join "$__btn"
$env:PSModulePath = "$PWD\friend\Modules" + [IO.Path]::PathSeparator + $env:PSModulePath
pwsh -NoProfile -Command "(Get-Command -Module PcTool).Name -join ', '; (Get-Help Set-PcSchedule).Synopsis; $__bt$s = 'Set-PcSchedule off -In '; (TabExpansion2 $__bt$s $__bt$s.Length).CompletionMatches.CompletionText -join ' '"

# الغلطة الشائعة: zip فيه فولدر زيادة فوق PcTool
New-Item -ItemType Directory .\wrap\release -Force | Out-Null
Copy-Item .\PcTool .\wrap\release\PcTool -Recurse
Compress-Archive -Path .\wrap\release -DestinationPath .\bad.zip -Force
New-Item -ItemType Directory .\friend2\Modules -Force | Out-Null
Expand-Archive .\bad.zip -DestinationPath .\friend2\Modules -Force
(Get-ChildItem .\friend2\Modules -Recurse -File | ForEach-Object { $_.FullName.Replace("$PWD\", '') }) -join "$__btn"
$env:PSModulePath = "$PWD\friend2\Modules" + [IO.Path]::PathSeparator + [Environment]::GetEnvironmentVariable('PSModulePath', 'Machine')
pwsh -NoProfile -Command "try { Import-Module PcTool -ErrorAction Stop; 'اتحمّل' } catch { $__bt$_.FullyQualifiedErrorId }"
~~~

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1 بـ powershell؛ الـ manifest هنا بـ PowerShellVersion = '5.1')
friend\Modules\PcTool\PcTool.psd1
friend\Modules\PcTool\PcTool.psm1
Get-PcSchedule, Set-PcSchedule, Stop-PcSchedule
يجدول قفل الجهاز أو إعادة تشغيله بعد مهلة.
5 15 30 60 120
friend2\Modules\release\PcTool\PcTool.psd1
friend2\Modules\release\PcTool\PcTool.psm1
Modules_ModuleNotFound,Microsoft.PowerShell.Commands.ImportModuleCommand
~~~

**[[-Path .\PcTool]]** (الفولدر نفسه) بيخلي الـ zip جواه فولدر [[PcTool]]، فلما يتفك في [[Modules]] الشكل بيبقى [[Modules\PcTool\PcTool.psd1]] بالظبط. لو كتبت [[.\PcTool\*]] الملفات هتتفك على طول في [[Modules]] من غير فولدر، ولو ضغطت فولدر فوقه هيحصل اللي في التجربة التانية.

**التلات حاجات اشتغلوا من نافذة جديدة**: الأوامر (من [[FunctionsToExport]])، والمساعدة (من التعليقات جوه الكود، فاتنقلت مع الملف)، والـ Tab (من [[Register-ArgumentCompleter]] اللي جوه الـ psm1). يعني زميلك مش محتاج منك غير الـ zip.

**الـ zip الغلط**: الملف وصل [[Modules\release\PcTool\]]، و PowerShell بيدوّر في [[Modules\PcTool]] بس (مستوى واحد)، فـ [[Modules_ModuleNotFound]]. التصليح: انقل [[release\PcTool]] لـ [[Modules\PcTool]]، أو اضغط تاني بـ [[-Path .\wrap\release\PcTool]].

**لو زميلك على 5.1** خلي [[PowerShellVersion = '5.1']] في الـ manifest زي التجربة دي، وإلا هيتجاهل الموديول. وقوله يفكّه في [[Documents\WindowsPowerShell\Modules]] مش [[Documents\PowerShell\Modules]].

**ملف نزل من النت**: لو زميلك نزّل الـ zip من الإيميل أو المتصفح، Windows بيعلّمه إنه «جاي من برّه»، ومع [[RemoteSigned]] الـ psm1 ممكن يترفض. [[Unblock-File .\PcTool-1.0.0.zip]] قبل ما يفكه بيشيل العلامة دي (اتشرحت في وحدة «البيئة والإعدادات»).` },
        { lvl: 'كبير', t: R`PcTool جاهز للنشر`, what: R`قسّم الموديول لـ [[Public\]] و [[Private\]] (ملف لكل دالة، والـ psm1 بيعمل dot-source لهم ويصدّر اللي في [[Public]] بس)، و manifest بأسامي صريحة، ومساعدة لكل أمر، و completer. وفوقهم [[build.ps1]] بيعمل [[Test-ModuleManifest]] وفحص المساعدة (تحدي درس ٢) و [[check-module.ps1]] (تحدي درس ٣)، وبعدين zip باسم فيه النسخة، ويكتب لوج بكل خطوة. من الخمس دروس.`, done: R`[[.\build.ps1]] بيطلّع [[PcTool-1.2.0.zip]] وسطر في اللوج لكل خطوة. تشغيله تاني بنفس النسخة بيرفض بكود ١ ومبيكتبش فوق الـ zip. أمر من غير [[.SYNOPSIS]] أو اسم غلط في [[FunctionsToExport]] بيوقّف البناء برسالة فيها الاسم. والـ zip لما يتفك في فولدر تجريبي في [[PSModulePath]] بيشتغل من نافذة [[-NoProfile]].`, ext: R`زوّد اختبارات Pester لكل أمر عام، و [[CHANGELOG.md]] بيتقري منه رقم النسخة، وخطوة [[Publish-Module -WhatIf]] للـ PowerShell Gallery، وشغّل [[build.ps1]] في GitHub Actions على كل push.`, sol: R`الشكل على الديسك:

~~~text
PcTool\PcTool.psd1
PcTool\PcTool.psm1
PcTool\Private\Save-PcState.ps1
PcTool\Private\Write-PcLog.ps1
PcTool\Public\Get-PcSchedule.ps1
PcTool\Public\Set-PcSchedule.ps1
PcTool\Public\Stop-PcSchedule.ps1
build.ps1
check-module.ps1
Test-PcHelp.ps1
~~~

كل ملف في [[Public\]] و [[Private\]] فيه دالة واحدة بنفس اسم الملف (نفس الكود والمساعدة اللي كتبتهم في الدروس). والـ psm1 بقى بيجمعهم بس:

~~~powershell PcTool\PcTool.psm1
$script:StatePath = "$env:LOCALAPPDATA\pc-tool\state.json"

$private = @(Get-ChildItem "$PSScriptRoot\Private\*.ps1" -ErrorAction SilentlyContinue)
$public  = @(Get-ChildItem "$PSScriptRoot\Public\*.ps1" -ErrorAction SilentlyContinue)
foreach ($f in $private + $public) { . $f.FullName }

Register-ArgumentCompleter -CommandName Set-PcSchedule -ParameterName In -ScriptBlock {
    param($cmd, $param, $word)
    5, 15, 30, 60, 120 | Where-Object { "$_".StartsWith($word) } |
        ForEach-Object { [System.Management.Automation.CompletionResult]::new("$_", "$_ دقيقة", 'ParameterValue', "بعد $_ دقيقة") }
}

Export-ModuleMember -Function $public.BaseName
~~~

~~~powershell build.ps1
[CmdletBinding()]
param([string]$Out = (Join-Path $PSScriptRoot 'out'))
$ErrorActionPreference = 'Stop'
$src  = Join-Path $PSScriptRoot 'PcTool'
$psd1 = Join-Path $src 'PcTool.psd1'
$log  = Join-Path $Out 'build.log'
New-Item -ItemType Directory $Out -Force | Out-Null
function Step([string]$Text) { $line = '[{0}] {1}' -f (Get-Date -Format 'HH:mm:ss'), $Text; Add-Content $log $line -Encoding utf8; $line }
function Fail([string]$Text) { Step "FAIL $Text" | Out-Null; Write-Host "FAIL $Text"; exit 1 }

$ver = (Import-PowerShellDataFile $psd1).ModuleVersion
$zip = Join-Path $Out "PcTool-$ver.zip"
Step "بناء PcTool $ver"
if (Test-Path $zip) { Fail "النسخة $ver اتبنت قبل كده: $zip (زوّد ModuleVersion)" }

try { Test-ModuleManifest $psd1 | Out-Null } catch { Fail "Test-ModuleManifest: $($_.Exception.Message)" }
Step 'Test-ModuleManifest: تمام'

$check = & (Get-Process -Id $PID).Path -NoProfile -File (Join-Path $PSScriptRoot 'check-module.ps1') $psd1
if ($LASTEXITCODE -ne 0) { Fail "check-module: $($check -join '; ')" }
Step 'check-module: تمام'

$publicNames = (Get-ChildItem (Join-Path $src 'Public') -Filter *.ps1).BaseName
$declared = @((Import-PowerShellDataFile $psd1).FunctionsToExport)
$diff = Compare-Object $publicNames $declared
if ($diff) { Fail "FunctionsToExport مش زي فولدر Public: $(($diff | ForEach-Object { "$($_.InputObject) $($_.SideIndicator)" }) -join ', ')" }

$help = & (Get-Process -Id $PID).Path -NoProfile -Command "Import-Module '$psd1'; & '$(Join-Path $PSScriptRoot 'Test-PcHelp.ps1')'; exit $__bt$LASTEXITCODE"
if ($LASTEXITCODE -ne 0) { Fail "المساعدة: $(($help | Where-Object { $_ -like 'FAIL*' }) -join '; ')" }
Step 'المساعدة: تمام'

Compress-Archive -Path $src -DestinationPath $zip
Step "اتعمل $(Split-Path -Leaf $zip)"
~~~

**أول تشغيل وقع، وده درس لوحده**: [[check-module.ps1]] بتاع تحدي درس ٣ بيدوّر على الدوال جوه الـ psm1 بس، والدوال دلوقتي في ملفات تانية، فطلّع:

~~~text الناتج (أول build بـ check-module القديم)
FAIL check-module: FAIL  مفيش function اسمها Get-PcSchedule في PcTool.psm1; FAIL  مفيش function اسمها Set-PcSchedule في PcTool.psm1; FAIL  مفيش function اسمها Stop-PcSchedule في PcTool.psm1
~~~

فعدّلناه يقرا الـ psm1 وكل ملفات [[.ps1]] جوه فولدر الموديول:

~~~powershell check-module.ps1 (الجزء اللي اتغيّر)
if ($root -and (Test-Path $root)) {
    # الدوال ممكن تكون في الـ psm1 أو في أي ملف ps1 جوه فولدر الموديول (Public\ و Private\)
    $files = @($root) + @(Get-ChildItem $dir -Recurse -Filter *.ps1 | ForEach-Object FullName)
    $defined = foreach ($f in $files) {
        $ast = [System.Management.Automation.Language.Parser]::ParseFile($f, [ref]$null, [ref]$null)
        $ast.FindAll({ $args[0] -is [System.Management.Automation.Language.FunctionDefinitionAst] }, $false).Name
    }
    foreach ($n in $names) {
        if ($n -notmatch '\*' -and $defined -notcontains $n) { $problems += "مفيش function اسمها $n في فولدر الموديول" }
    }
}
~~~

وده التشغيل الكامل: build، وتاني بنفس النسخة، وبعدين نسخة 1.2.1 فيها أمر [[.SYNOPSIS]] بتاعه مكتوب غلط، وبعدين اسم غلط في [[FunctionsToExport]]، وفي الآخر نفك الـ zip ونجرّبه:

~~~powershell
pwsh -NoProfile -File .\build.ps1; "exit: $LASTEXITCODE"
pwsh -NoProfile -File .\build.ps1; "exit: $LASTEXITCODE"

(Get-Content .\PcTool\PcTool.psd1 -Raw).Replace("'1.2.0'", "'1.2.1'") | Set-Content .\PcTool\PcTool.psd1 -Encoding utf8
$g = Get-Content .\PcTool\Public\Get-PcSchedule.ps1 -Raw -Encoding utf8
$g.Replace('.SYNOPSIS', '.SYNOPSYS') | Set-Content .\PcTool\Public\Get-PcSchedule.ps1 -Encoding utf8
pwsh -NoProfile -File .\build.ps1; "exit: $LASTEXITCODE"
$g | Set-Content .\PcTool\Public\Get-PcSchedule.ps1 -Encoding utf8

(Get-Content .\PcTool\PcTool.psd1 -Raw).Replace("'Stop-PcSchedule'", "'Stop-PcSchedul'") | Set-Content .\PcTool\PcTool.psd1 -Encoding utf8
pwsh -NoProfile -File .\build.ps1; "exit: $LASTEXITCODE"

New-Item -ItemType Directory .\inst -Force | Out-Null
Expand-Archive .\out\PcTool-1.2.0.zip .\inst
$env:PSModulePath = "$PWD\inst" + [IO.Path]::PathSeparator + $env:PSModulePath
pwsh -NoProfile -Command "(Get-Command -Module PcTool).Name -join ', '; (Get-Module PcTool).Version.ToString(); Set-PcSchedule off -In 30 -WhatIf"
~~~

~~~text الناتج (PowerShell 7.7)
[21:59:55] بناء PcTool 1.2.0
[21:59:56] Test-ModuleManifest: تمام
[21:59:56] check-module: تمام
[21:59:57] المساعدة: تمام
[21:59:57] اتعمل PcTool-1.2.0.zip
exit: 0
[21:59:57] بناء PcTool 1.2.0
FAIL النسخة 1.2.0 اتبنت قبل كده: C:\Users\student\lab\out\PcTool-1.2.0.zip (زوّد ModuleVersion)
exit: 1
[21:59:58] بناء PcTool 1.2.1
[21:59:58] Test-ModuleManifest: تمام
[21:59:58] check-module: تمام
FAIL المساعدة: FAIL  Get-PcSchedule: مفيش SYNOPSIS (التعليق مش متقري)
exit: 1
[21:59:59] بناء PcTool 1.2.1
[22:00:00] Test-ModuleManifest: تمام
FAIL check-module: FAIL  مفيش function اسمها Stop-PcSchedul في فولدر الموديول
exit: 1
Get-PcSchedule, Set-PcSchedule, Stop-PcSchedule
1.2.0
What if: Performing the operation "schedule" on target "off at 12/23/2026 22:30:01".
~~~

والسطور دي نفسها في [[out\build.log]]، سطر لكل خطوة ومعاه الوقت، بما فيهم سطور الـ FAIL.

**ليه الـ build بيرفض نفس النسخة؟** لو بنيت تاني بنفس الرقم، هيبقى فيه zip اسمه [[1.2.0]] وصل لحد، وواحد تاني بنفس الاسم وكود مختلف. السطر ده بيجبرك تزوّد [[ModuleVersion]] مع كل تغيير، ومبيلمسش الـ zip القديم.

**[[Test-ModuleManifest]] قال «تمام» على [[Stop-PcSchedul]]**: هو مبيقارنش الأسامي بالكود. اللي مسكه هو [[check-module]]، وده بالظبط سبب إننا كتبناه.

**الـ psm1 بيصدّر [[$public.BaseName]]**: أسامي ملفات [[Public\]] نفسها، فلما تزوّد أمر جديد بملف جديد بيتصدّر لوحده من الـ psm1. بس لازم تزوّده في [[FunctionsToExport]] كمان، والـ build بيقارن الاتنين بـ [[Compare-Object]] ويوقف لو مختلفين.

**[[$ErrorActionPreference = 'Stop']]** فوق: أي أمر يرمي error في النص (مثلًا [[Compress-Archive]] لو الديسك مليان) يوقّف السكربت بدل ما يكمّل ويكتب «اتعمل». و [[Fail]] بتكتب السطر في اللوج قبل [[exit 1]] عشان تعرف وقف فين.

**فحص المساعدة في جلسة جديدة** (السطر اللي فيه [[-Command "Import-Module ...]]): عشان [[Test-PcHelp.ps1]] فيه [[exit]]، ولو اتشغّل جوه الـ build نفسه كان هيقفله. وكمان عشان يتحمّل الموديول من الملفات اللي على الديسك دلوقتي، مش نسخة قديمة محمّلة.` },
        { lvl: 'فكرة', t: R`موديول لشغلك انت`, what: R`بص على الحاجات اللي بتكتبها في الترمنال كل يوم في شغلك (أوامر git طويلة، تشغيل مشروع بإعداداته، تنضيف فولدرات build، فتح لوجات) واختار ٤ منهم يبقوا أوامر بأسماء [[Verb-Noun]] في موديول واحد. انت اللي بتقرر الأسامي والـ parameters والاقتراحات.`, done: R`الموديول بيتحمّل لوحده من نافذة جديدة، ومفيش تحذير «unapproved verbs»، وكل أمر ليه [[Get-Help]] بمثال حقيقي، وأي أمر بيغيّر حاجة فيه [[-WhatIf]]، وكل parameter بقيمة متكررة ليه اقتراح Tab.`, ext: R`خليه يقرا إعداداته من ملف [[.psd1]] جنبه بدل ما تكون مكتوبة في الكود، وزوّد نسخة [[1.1.0]] بأمر جديد واحفظ القديمة جنبها، وشاركه مع فريقك من repo بـ README.`, sol: R`ده مثال لموديول واحد اتعمل بالطريقة دي، اسمه [[DevKit]]، فيه ٤ حاجات بتتكرر في شغل أي حد بيبرمج: حالة الـ repo، ومسح فولدرات الـ build، وآخر سطور اللوج، وتشغيل مشروع. موديولك انت هيبقى بأوامرك انت، بس نفس الخطوات.

**١. الأسامي**: كل اسم فعل من [[Get-Verb]] + اسم بيوصف الحاجة: [[Get-RepoStatus]] و [[Clear-BuildOutput]] و [[Get-LatestLog]] و [[Start-DevProject]]. لو كنت سميته [[Clean-Build]] كان هيطلع تحذير unapproved verbs لأن [[Clean]] مش في القايمة.

**٢. الكود**:

~~~powershell DevKit\1.0.0\DevKit.psm1
function Get-RepoStatus {
    <#
    .SYNOPSIS
    يطبع اسم الفرع وعدد الملفات المتغيرة في repo.
    .PARAMETER Path
    فولدر الـ repo. الافتراضي الفولدر الحالي.
    .EXAMPLE
    Get-RepoStatus -Path .\shop-api
    #>
    [CmdletBinding()]
    [OutputType([pscustomobject])]
    param([string]$Path = '.')
    $branch  = git -C $Path branch --show-current
    $changed = @(git -C $Path status --porcelain)
    [pscustomobject]@{ Repo = Split-Path -Leaf (Resolve-Path $Path); Branch = $branch; Changed = $changed.Count }
}

function Clear-BuildOutput {
    <#
    .SYNOPSIS
    يمسح فولدرات الـ build (bin و obj و dist) من مشروع.
    .PARAMETER Path
    فولدر المشروع.
    .PARAMETER Kind
    أنهي فولدرات تتمسح. الافتراضي الثلاثة.
    .EXAMPLE
    Clear-BuildOutput -Path .\shop-web -Kind dist -WhatIf
    #>
    [CmdletBinding(SupportsShouldProcess)]
    param(
        [Parameter(Mandatory)][string]$Path,
        [ValidateSet('bin', 'obj', 'dist')][string[]]$Kind = @('bin', 'obj', 'dist')
    )
    foreach ($k in $Kind) {
        $target = Join-Path $Path $k
        if ((Test-Path $target) -and $PSCmdlet.ShouldProcess($target, 'Remove build folder')) {
            Remove-Item $target -Recurse -Force
        }
    }
}

function Get-LatestLog {
    <#
    .SYNOPSIS
    يطبع آخر سطور من أحدث ملف لوج في فولدر.
    .PARAMETER Folder
    فولدر اللوجات.
    .PARAMETER Tail
    عدد السطور. الافتراضي 5.
    .EXAMPLE
    Get-LatestLog -Folder .\logs -Tail 3
    #>
    [CmdletBinding()]
    param([Parameter(Mandatory)][string]$Folder, [int]$Tail = 5)
    $file = Get-ChildItem $Folder -Filter *.log | Sort-Object LastWriteTime | Select-Object -Last 1
    if (-not $file) { Write-Error "مفيش ملفات .log في $Folder"; return }
    "== $($file.Name)"
    Get-Content $file.FullName -Tail $Tail
}

function Start-DevProject {
    <#
    .SYNOPSIS
    يشغّل مشروع من فولدر الكود بأمر التشغيل بتاعه.
    .PARAMETER Name
    اسم فولدر المشروع جوه $env:CODE_ROOT.
    .PARAMETER Script
    اسم الـ npm script. الافتراضي dev.
    .EXAMPLE
    Start-DevProject -Name shop-web -WhatIf
    #>
    [CmdletBinding(SupportsShouldProcess)]
    param([Parameter(Mandatory)][string]$Name, [string]$Script = 'dev')
    $dir = Join-Path $env:CODE_ROOT $Name
    if (-not (Test-Path $dir)) { Write-Error "مفيش مشروع اسمه $Name في $env:CODE_ROOT"; return }
    if ($PSCmdlet.ShouldProcess($dir, "npm run $Script")) {
        Start-Process npm -ArgumentList 'run', $Script -WorkingDirectory $dir
    }
}

Register-ArgumentCompleter -CommandName Start-DevProject -ParameterName Name -ScriptBlock {
    param($cmd, $param, $word)
    if (-not $env:CODE_ROOT -or -not (Test-Path $env:CODE_ROOT)) { return }
    Get-ChildItem $env:CODE_ROOT -Directory | Where-Object Name -like "$word*" |
        ForEach-Object { [System.Management.Automation.CompletionResult]::new($_.Name) }
}
Register-ArgumentCompleter -CommandName Start-DevProject -ParameterName Script -ScriptBlock {
    param($cmd, $param, $word, $ast, $bound)
    $name = $bound['Name']
    if (-not $name) { return }
    $pkg = Join-Path (Join-Path $env:CODE_ROOT $name) 'package.json'
    if (-not (Test-Path $pkg)) { return }
    (Get-Content $pkg -Raw | ConvertFrom-Json).scripts.PSObject.Properties.Name | Where-Object { $_ -like "$word*" }
}

Export-ModuleMember -Function Get-RepoStatus, Clear-BuildOutput, Get-LatestLog, Start-DevProject
~~~

**٣. الـ manifest والتجربة** (المشاريع واللوجات في فولدر المعمل):

~~~powershell
New-Item -ItemType Directory .\mods\DevKit\1.0.0 -Force | Out-Null
Copy-Item .\DevKit.psm1 .\mods\DevKit\1.0.0
New-ModuleManifest -Path .\mods\DevKit\1.0.0\DevKit.psd1 -RootModule DevKit.psm1 -ModuleVersion 1.0.0 -PowerShellVersion 5.1 -FunctionsToExport 'Get-RepoStatus', 'Clear-BuildOutput', 'Get-LatestLog', 'Start-DevProject' -CmdletsToExport @() -VariablesToExport @() -AliasesToExport @()

$env:CODE_ROOT = "$PWD\code"
foreach ($p in 'shop-api', 'shop-web') { New-Item -ItemType Directory "$env:CODE_ROOT\$p\bin", "$env:CODE_ROOT\$p\obj", "$env:CODE_ROOT\$p\dist" -Force | Out-Null }
'{"scripts":{"dev":"vite","build":"vite build","test":"vitest"}}' | Set-Content "$env:CODE_ROOT\shop-web\package.json"
git init -q -b main "$env:CODE_ROOT\shop-api"
'x' | Set-Content "$env:CODE_ROOT\shop-api\a.txt"; 'y' | Set-Content "$env:CODE_ROOT\shop-api\b.txt"
New-Item -ItemType Directory .\logs -Force | Out-Null
1..8 | ForEach-Object { "line $_" } | Set-Content .\logs\old.log
(Get-Item .\logs\old.log).LastWriteTime = (Get-Date).AddHours(-1)
'start', 'ready on :5173', 'GET / 200', 'GET /api 500' | Set-Content .\logs\today.log
$env:PSModulePath = "$PWD\mods" + [IO.Path]::PathSeparator + $env:PSModulePath
~~~

وفي نافذة جديدة ([[pwsh -NoProfile -File .\inner.ps1]]، وفي 5.1 [[powershell -NoProfile -File .\inner.ps1]]):

~~~powershell inner.ps1
$w = Import-Module DevKit -PassThru 3>&1 | Where-Object { $_ -is [System.Management.Automation.WarningRecord] }
"تحذيرات: $(@($w).Count)"
(Get-Command -Module DevKit | ForEach-Object Name) -join ', '
Get-Command -Module DevKit | ForEach-Object { '{0}: {1} مثال' -f $_.Name, @((Get-Help $_.Name).examples.example).Count }
Get-RepoStatus -Path "$env:CODE_ROOT\shop-api" | ForEach-Object { "$($_.Repo) $($_.Branch) $($_.Changed)" }
Clear-BuildOutput -Path "$env:CODE_ROOT\shop-web" -Kind dist, obj -WhatIf
(Get-ChildItem "$env:CODE_ROOT\shop-web" -Directory).Name -join ' '
Clear-BuildOutput -Path "$env:CODE_ROOT\shop-web" -Kind dist, obj
(Get-ChildItem "$env:CODE_ROOT\shop-web" -Directory).Name -join ' '
Get-LatestLog -Folder .\logs -Tail 2
Start-DevProject -Name shop-web -WhatIf
$s = 'Start-DevProject -Name sh'; (TabExpansion2 $s $s.Length).CompletionMatches.CompletionText -join ' '
$s = 'Start-DevProject -Name shop-web -Script '; (TabExpansion2 $s $s.Length).CompletionMatches.CompletionText -join ' '
$s = 'Clear-BuildOutput -Kind '; (TabExpansion2 $s $s.Length).CompletionMatches.CompletionText -join ' '
~~~

~~~text الناتج (PowerShell 7.7، ونفسه بالحرف في 5.1)
تحذيرات: 0
Clear-BuildOutput, Get-LatestLog, Get-RepoStatus, Start-DevProject
Clear-BuildOutput: 1 مثال
Get-LatestLog: 1 مثال
Get-RepoStatus: 1 مثال
Start-DevProject: 1 مثال
shop-api main 2
What if: Performing the operation "Remove build folder" on target "C:\Users\student\lab\code\shop-web\dist".
What if: Performing the operation "Remove build folder" on target "C:\Users\student\lab\code\shop-web\obj".
bin dist obj
bin
== today.log
GET / 200
GET /api 500
What if: Performing the operation "npm run dev" on target "C:\Users\student\lab\code\shop-web".
shop-api shop-web
dev build test
bin dist obj
~~~

**كل شرط في المطلوب اتأكدنا منه بسطر**:

- **بيتحمّل لوحده ومفيش تحذير**: [[3>&1]] بيحوّل الـ warnings (stream رقم ٣) للناتج، فعدّيناهم: [[0]].
- **مثال لكل أمر**: العدد ١ لكل واحد.
- **[[-WhatIf]] على اللي بيغيّر**: [[Clear-BuildOutput]] طبع اللي كان هيمسحه والفولدرات فضلت ([[bin dist obj]])، وبعدين من غير [[-WhatIf]] اتمسحوا وفضل [[bin]]. و [[Start-DevProject]] برضه. أما [[Get-RepoStatus]] و [[Get-LatestLog]] بيقروا بس، فمش محتاجين.
- **اقتراح لكل قيمة متكررة**: أسامي المشاريع من الفولدر، والـ scripts من [[package.json]] بتاع المشروع اللي اخترته (باستخدام [[$bound['Name']]]، الـ [[$fakeBoundParameters]] من درس ٤)، و [[-Kind]] اقتراحاته جاية لوحدها من [[ValidateSet]] من غير completer.

**[[ValidateSet]] بيدّيك اقتراح وفحص مع بعض**: [[Clear-BuildOutput -Kind src]] بيترفض قبل ما سطر واحد من الدالة يشتغل، فمستحيل تمسح فولدر الكود بالغلط. ده أهم من الاقتراح نفسه في أمر بيمسح. جربناها على دالة فيها نفس الـ [[ValidateSet]]:

~~~text الناتج (PowerShell 7.7)
ParameterArgumentValidationError,Clear-X
Cannot validate argument on parameter 'Kind'. The argument "src" does not belong to the set "bin,obj,dist" specified by the ValidateSet attribute. Supply an argument that is in the set and then try the command again.
~~~

**[[PowerShellVersion = 5.1]]** والكود مفيهوش [[?:]] ولا [[ArgumentCompletions]]، فاشتغل في الاتنين بنفس الناتج.` },
      ],
      n: R`الأداة شغالة، بس لسه ملف. في القسم ده بتبقى **أوامر**: ليها أسماء زي أوامر النظام، ومساعدة بتتقري بـ [[Get-Help]]، ونسخة، وإكمال تلقائي، وبتتحمّل لوحدها. ٥ خطوات على الأداة اللي بنيناها في مشروع ١`,
      items: [
        {
          cmd: "مشروع ٣ — من سكربت لموديول",
          pre: ["ps/مشروع ١ — ناديه من أي مكان", "ps/Import-Module و dot-sourcing", "ps/function", "ps/Get-Command -Verb و -Noun"],
          ref: [
            { t: "Microsoft Learn: about_Modules", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_modules" },
            { t: "Microsoft Learn: Export-ModuleMember", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/export-modulemember" },
            { t: "Microsoft Learn: Get-Verb", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-verb" },
            { t: "Microsoft Learn: about_Scopes", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_scopes" },
            { t: "Microsoft Learn: Import-Module", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/import-module" },
          ],
          title: "حوّل الأداة لأوامر بأسماء زي أوامر النظام",
          learn: R`الفرق بين سكربت بيتشغّل وبين دالة بتتنادى، وإزاي تختار اسم الأمر.`,
          out: R`[[Set-PcSchedule off -In 30]] بدل [[.\pc.ps1 off -In 30]].`,
          use: {
            prog: R`السكربت بيخرج بكود، والدالة بترجّع قيمة أو ترمي error. ده نفس الفرق بين process وبين function call: الأول بيتكلم بأرقام، والتاني بيتكلم بقيم وأنواع.`,
            cs: R`[[Export-ModuleMember]] هي الواجهة المعلنة. اللي مش مكتوب فيها تفصيلة داخلية، تقدر تغيّرها بكرة من غير ما تكسر حد.`,
          },
          desc: R`الأداة في مشروع ١ ملف [[.ps1]]. عشان تشغّلها لازم تعرف مسارها، والمسار ده بيتغيّر من جهاز لجهاز. الموديول بيحلّ ده: بتكتب الوظايف كـ **دوال**، وبتنادي الدوال بأسمائها من أي مكان.

بس مش مجرد نسخ ولزق. فيه تلات حاجات بتتغيّر:

**١. الاسم بقى فعل-اسم.** السكربت كان ليه [[-Action off]]، وده كان صح للسكربت. في الموديول الفعل بيبقى جزء من **اسم الأمر** نفسه، زي كل أوامر PowerShell: [[Set-PcSchedule]] و [[Get-PcSchedule]] و [[Stop-PcSchedule]]. والفعل لازم يكون من القايمة المعتمدة ([[Get-Verb]])، وإلا [[Import-Module]] هيطلّع تحذير.

**٢. مفيش [[exit]].** [[exit]] جوه دالة في موديول بيقفل **الجلسة كلها**، مش الدالة. بدالها: [[return]] للخروج، و [[throw]] للفشل، و**ترجّع object** للنجاح.

**٣. اللي مش في [[Export-ModuleMember]] مبيبانش.** [[Write-PcLog]] و [[Save-PcState]] دوال داخلية، مش محتاج حد بره يشوفها. ودي ميزة مش نقص: لو محدش شايفها، تقدر تغيّرها بكرة.

وملاحظة في التخزين: جوه موديول، المتغيرات المشتركة بتتكتب [[$script:StatePath]] بدل [[$StatePath]]. الـ [[$script:]] معناها «واحد لكل الموديول»، فكل الدوال بتشوف نفس القيمة.`,
          example: R`# PcTool\PcTool.psm1
$script:StatePath = "$env:LOCALAPPDATA\pc-tool\state.json"

function Write-PcLog {
    param([string]$Text)
    Add-Content "$env:LOCALAPPDATA\pc-tool\pc.log" $Text -Encoding utf8
}

function Set-PcSchedule {
    [CmdletBinding(SupportsShouldProcess)]
    param(
        [Parameter(Mandatory, Position = 0)]
        [ValidateSet('off', 'restart')]
        [string]$Kind,

        [ValidateRange(0, 10080)]
        [int]$In = 0
    )
    $at   = (Get-Date).AddSeconds($In * 60)
    $flag = if ($Kind -eq 'off') { '/s' } else { '/r' }
    if (-not $PSCmdlet.ShouldProcess("$Kind at $at", 'schedule')) { return }

    shutdown.exe $flag /t ($In * 60)
    if ($LASTEXITCODE -ne 0) { throw "shutdown.exe رجّع $LASTEXITCODE" }

    Write-PcLog "اتجدول $Kind"
    [pscustomobject]@{ Kind = $Kind; At = $at }
}

Export-ModuleMember -Function Set-PcSchedule`,
          lines: [
            R`متغير على مستوى الموديول كله، وأي دالة في الـ [[.psm1]] تقدر تقراه. على أعلى مستوى في الملف [[$script:StatePath]] و [[$StatePath]] نفس المتغير، بس [[$script:]] بتوضّح النية وبتفكّرك إن أي دالة عايزة **تغيّره** لازم تكتب [[$script:]]، وإلا هتعمل نسخة محلية والأصل يفضل زي ما هو. ومش بيبان برّه لأن [[Export-ModuleMember]] تحت مش بيصدّر متغيرات.`,
            R`دالة داخلية للّوج. اسمها مش مكتوب في [[Export-ModuleMember]] تحت، فاليوزر مش هيلاقيها في [[Get-Command]] ومش هيقدر يناديها، بس دوال الموديول نفسه بتناديها عادي.`,
            R`بتاخد نص الرسالة اللي هتتكتب في اللوج. مفيش مستوى زي مشروع ١، عشان نركّز على فكرة الموديول.`,
            R`بيضيف النص في آخر [[pc.log]] جوه فولدر الأداة، وبيعمل الملف لو مش موجود (بس الفولدر لازم يكون موجود). [[-Encoding utf8]] عشان اللوج بالعربي، والمسار والقيمة مكتوبين من غير [[-Path]] و [[-Value]] لأنهم positional بالترتيب ده.`,
            R`قفلة [[Write-PcLog]].`,
            R`أول أمر عام في الموديول. الاسم [[Verb-Noun]]: [[Set]] فعل معتمد، و [[Pc]] في أول الاسم بيميّز أوامرك عن أي موديول تاني. فبدل [[.\pc.ps1 off]] اليوزر هيكتب [[Set-PcSchedule off]] من أي مكان. ولو استخدمت فعل مش معتمد، [[Import-Module]] بيطلّع تحذير.`,
            R`بيخلي الدالة advanced function بتتصرف زي cmdlet: [[SupportsShouldProcess]] بتدّي [[-WhatIf]] و [[-Confirm]] وبتشغّل [[$PSCmdlet.ShouldProcess]]، ومعاها [[-Verbose]] و [[-ErrorAction]] ببلاش. لازم ييجي قبل [[param(]] على طول.`,
            R`بداية parameters الدالة، بنفس قواعد [[param]] بتاعة السكربت.`,
            R`[[Mandatory]]: لو اليوزر مكتبش [[$Kind]] PowerShell بيسأله عليه بدل ما الدالة تشتغل من غيره، وفي جلسة مش تفاعلية بيرمي error. و [[Position = 0]] بتخلي [[Set-PcSchedule off]] تساوي [[Set-PcSchedule -Kind off]].`,
            R`القيمتين المسموحين بس. أي قيمة تانية بتترفض قبل ما الدالة تشتغل، و Tab بيلف عليهم.`,
            R`[[$Kind]] نص فيه [[off]] أو [[restart]]. مفيش قيمة افتراضية لأنه [[Mandatory]]، والفاصلة لأن بعده parameter تاني.`,
            R`المهلة من صفر لـ 10080 دقيقة (أسبوع). أي رقم برّه المدى بيترفض برسالة فيها الحد قبل ما نوصل لـ [[shutdown.exe]].`,
            R`المهلة بالدقايق كرقم صحيح، والافتراضي صفر يعني حالًا. ومن غير [[Position]] فلازم يتكتب باسمه: [[-In 30]].`,
            R`قفلة الـ parameters.`,
            R`وقت التنفيذ: دلوقتي + المهلة بالثواني. بنحسبه هنا عشان نعرضه في رسالة المعاينة ونرجّعه في الـ object في الآخر.`,
            R`[[if]] في PowerShell بترجّع قيمة، فبنختار الـ flag في سطر واحد: [[/s]] لقفل الجهاز و [[/r]] لإعادة التشغيل.`,
            R`بوابة المعاينة: مع [[-WhatIf]] بتطبع سطر [[What if]] فيه [[$Kind at $at]] وترجّع [[False]]، و [[return]] تخرج قبل أي تنفيذ. ومع [[-Confirm]] بتسأل اليوزر الأول.`,
            R`السطر الوحيد اللي بيغيّر حاجة في الجهاز: بيجدول القفل أو الريستارت بعد المهلة بالثواني. الأقواس حوالين [[$In * 60]] لازمة، لأن في وضع الأوامر من غيرها [[*]] و [[60]] كانوا هيتبعتوا لـ [[shutdown]] كـ arguments منفصلة بدل ما تتحسب.`,
            R`[[shutdown.exe]] برنامج خارجي مبيرميش error، فبنفحص كود خروجه بنفسنا. ولو فشل نستخدم [[throw]] مش [[exit]]: الدالة دي بتتنادى من الترمنال مباشرة، و [[exit]] جوه دالة اتنادت من الـ prompt بيقفل الجلسة كلها، أما [[throw]] بيوقف الأمر بس واليوزر يقدر يمسكه بـ [[try/catch]].`,
            R`بنسجّل إن المعاد اتعمل بالدالة الداخلية. اليوزر مش شايف [[Write-PcLog]]، بس الدالة دي جوه نفس الموديول فشايفاها عادي.`,
            R`بترجّع object فيه النوع والوقت بدل ما تطبع نص. اللي مناديها يقدر يكتب [[(Set-PcSchedule off -In 30).At]] أو يمرّره في pipeline، والـ [[;]] بتفصل الخصائص لما تكون في سطر واحد.`,
            R`قفلة [[Set-PcSchedule]].`,
            R`بيحدد الواجهة العامة: [[Set-PcSchedule]] بس اللي هيبان برّه الموديول، و [[Write-PcLog]] و [[$StatePath]] بيفضلوا جوه. من غير السطر ده الـ [[.psm1]] بيصدّر كل الدوال، فالدوال الداخلية كانت هتبان لليوزر وتلخبطه.`
          ],
          try: R`اعمل الملف، وشغّل [[Import-Module .\PcTool\PcTool.psm1 -Force]]، وبعدين [[Get-Command -Module PcTool]]. وبعدين جرّب [[Get-Command Write-PcLog]] وشوف هيلاقيها ولا لأ. وجرّب تسمّي دالة [[Cancel-PcSchedule]] وشوف التحذير اللي هيطلع.`,
          practice: [
            { lvl: 'سريع', t: R`اعمل موديول تجريبي فيه دالة [[Stop-Bad]] جواها [[exit 1]] ودالة [[Stop-Good]] جواها [[throw 'bad']]، وشغّل [[pwsh -NoProfile -Command "Import-Module .\Ex.psm1; Stop-Bad; 'after'"]].`, done: R`كلمة [[after]] مبتتطبعش خالص وكود الخروج ١ (من bash [[$?]]، ومن PowerShell [[$LASTEXITCODE]]): الـ [[exit]] قفل الجلسة كلها مش الدالة. ومع [[try { Stop-Good } catch { 'caught' }; 'after']] بتطبع [[caught]] وبعدها [[after]] والجلسة كمّلت.`, sol: R`~~~powershell
Set-Content .\Ex.psm1 -Encoding utf8 -Value @'
function Stop-Bad { exit 1 }
function Stop-Good { throw 'bad' }
'@
pwsh -NoProfile -Command "Import-Module .\Ex.psm1; Stop-Bad; 'after'"
"exit: $LASTEXITCODE"
pwsh -NoProfile -Command "Import-Module .\Ex.psm1; try { Stop-Good } catch { 'caught' }; 'after'"
"exit: $LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7، ونفسه بالظبط في 5.1 لو كتبت powershell بدل pwsh)
exit: 1
caught
after
exit: 0
~~~

**أول نداء مطبعش ولا حرف**: لا [[after]] ولا أي error. ده لأن [[exit]] جوه دالة مش بيخرج من الدالة، بيقفل **الجلسة كلها** (هنا الـ [[pwsh]] اللي فتحناه بـ [[-Command]]) بالكود اللي اديته له. فالسطر اللي بعده عمره ما اتنفّذ، و [[$LASTEXITCODE]] في الجلسة الأم بقى ١.

**التاني كمّل**: [[throw]] بيرمي error الدالة اللي ناداها تقدر تمسكه بـ [[try/catch]]، فاتطبع [[caught]] وبعده [[after]] والجلسة خرجت بـ ٠.

القاعدة: في موديول متكتبش [[exit]] أبدًا. اللي هيستخدم أمرك ممكن يكون فاتح ترمنال فيه شغل، أو سكربت كبير بينادي أمرك في النص، والاتنين هيتقفلوا. ارمي error بـ [[throw]] (أو [[Write-Error]] لو مش عايز توقّف)، وسيب القرار للي نادى.` },
            { lvl: 'تطبيق', t: R`زوّد [[Get-PcSchedule]] بتقرا [[$script:StatePath]] وترجّع object فيه [[Kind]] و [[At]]، ولو الملف مش موجود متطبعش حاجة ومترميش. وصدّرها في [[Export-ModuleMember]].`, done: R`من غير ملف حالة [[$null -eq (Get-PcSchedule)]] بيطبع [[True]] ومفيش أي error، وبعد ما تكتب الملف بإيدك (JSON فيه Kind و At) [[(Get-PcSchedule).Kind]] بيطبع القيمة اللي كتبتها، و [[Get-Command -Module PcTool]] فيه الأمرين.`, sol: R`~~~powershell
function Get-PcSchedule {
    if (-not (Test-Path $script:StatePath)) { return }
    $s = Get-Content $script:StatePath -Raw -Encoding utf8 | ConvertFrom-Json
    [pscustomobject]@{ Kind = $s.Kind; At = [datetime]$s.At }
}

Export-ModuleMember -Function Set-PcSchedule, Get-PcSchedule
~~~

ودي التجربة بعد ما تحط الدالة في [[PcTool.psm1]] تحت [[Set-PcSchedule]]:

~~~powershell
Import-Module .\PcTool\PcTool.psm1 -Force
"من غير ملف حالة: " + ($null -eq (Get-PcSchedule))
New-Item -ItemType Directory "$env:LOCALAPPDATA\pc-tool" -Force | Out-Null
'{ "Kind": "restart", "At": "2026-12-24T08:00:00" }' | Set-Content "$env:LOCALAPPDATA\pc-tool\state.json" -Encoding utf8
"Kind: " + (Get-PcSchedule).Kind
Get-PcSchedule | Format-List
Get-Command -Module PcTool | Format-Table Name, CommandType
~~~

~~~text الناتج (PowerShell 7.7، و 5.1 نفس السطور مع سطور فاضية زيادة)
من غير ملف حالة: True
Kind: restart

Kind : restart
At   : 12/24/2026 8:00:00 AM


Name           CommandType
----           -----------
Get-PcSchedule    Function
Set-PcSchedule    Function
~~~

**[[return]] من غير قيمة** بيخرج من الدالة ومبيطلّعش حاجة على الـ pipeline، فالناتج [[$null]] والمقارنة [[True]]، ومفيش error لأننا سألنا [[Test-Path]] الأول بدل ما نسيب [[Get-Content]] يرمي «Cannot find path».

**[[$null]] على الشمال** في [[$null -eq (...)]]: لو حطيته يمين والناتج طلع قايمة، [[-eq]] هيفلتر القايمة بدل ما يرجّع True/False.

**[[[datetime]$s.At]]** بيحوّل النص اللي في الـ JSON لتاريخ حقيقي، فتقدر تطرح منه أو تقارنه. الشكل اللي اتطبع ([[12/24/2026 8:00:00 AM]]) جاي من إعدادات اللغة في الجهاز، والقيمة نفسها هي اللي كتبناها.

**لو نسيت تزوّدها في [[Export-ModuleMember]]** الدالة هتشتغل جوه الموديول بس، و [[Get-Command -Module PcTool]] مش هيطلّعها.` },
            { lvl: 'تحدي', t: R`اختبر الدالة الداخلية [[Write-PcLog]] من غير ما تصدّرها: نادِها جوه نطاق الموديول نفسه بـ [[& (Get-Module PcTool) { Write-PcLog 'test' }]]، وفسّر ليه دي للاختبار بس ومش طريقة استخدام.`, done: R`سطر [[test]] اتكتب في [[pc.log]]، وفي نفس الجلسة [[Get-Command Write-PcLog]] لسه بيرمي [[CommandNotFoundException]]، وتقدر تقول في جملة إن أي حد بيعتمد على الطريقة دي هيتكسر لما تغيّر تفاصيلك الداخلية.`, sol: R`~~~powershell
Import-Module .\PcTool\PcTool.psm1 -Force
& (Get-Module PcTool) { Write-PcLog 'test' }
Get-Content "$env:LOCALAPPDATA\pc-tool\pc.log" -Encoding utf8
try { Get-Command Write-PcLog -ErrorAction Stop } catch { $_.FullyQualifiedErrorId; $_.Exception.Message }
~~~

~~~text الناتج (PowerShell 7.7)
test
CommandNotFoundException,Microsoft.PowerShell.Commands.GetCommandCommand
The term 'Write-PcLog' is not recognized as a name of a cmdlet, function, script file, or executable program.
Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
~~~

~~~text الناتج (PowerShell 5.1، الرسالة بصياغة أقدم وفي سطر واحد)
test
CommandNotFoundException,Microsoft.PowerShell.Commands.GetCommandCommand
The term 'Write-PcLog' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
~~~

**إزاي اشتغلت؟** [[Get-Module PcTool]] بيرجّع object الموديول، والـ [[&]] قدامه مع scriptblock بيشغّل الـ scriptblock **جوه نطاق الموديول**، المكان اللي الدوال الداخلية و [[$script:]] متعرّفين فيه. فـ [[Write-PcLog]] اتلاقت وكتبت السطر.

**وليه [[Get-Command]] لسه مش شايفها؟** لأن النطاق ده اتفتح للـ scriptblock بس. برّاه، الموديول لسه مصدّر التلات أوامر اللي في [[Export-ModuleMember]] وبس.

**ليه للاختبار بس؟** الدوال الداخلية هي تفاصيلك اللي من حقك تغيّر اسمها أو parameters بتاعتها أو تشيلها خالص. أي سكربت بيناديها بالحيلة دي هيتكسر في أول نسخة جديدة، ومحدش هيحذّره لأنها مكانتش جزء من الواجهة أصلًا.` },
          ],
          flag: "script",
          deep: {
            why: R`السكربت بيحل مشكلة واحدة. الموديول بيحل مشكلة التوزيع: اسم ثابت، وواجهة معلنة، وتفاصيل مخبّية. ولما تيجي تغيّر اسم ملف الحالة بعد شهر، هتغيّره في مكان واحد ومحدش هيحس، لأن محدش كان شايفه أصلًا.`,
            how: R`[[Import-Module]] بيشغّل ملف الـ [[.psm1]] في **نطاق خاص بالموديول**. كل دالة ومتغير بيتعرّفوا هناك، مش في جلستك. وبعدين بيشوف [[Export-ModuleMember]] ويطلّع اللي فيها بس لجلستك.

من غير [[Export-ModuleMember]] خالص، كل الدوال بتبان. أول ما تكتب السطر ده، بتبقى بتقول «دول بس»، والباقي بيتخبّي.

[[$script:]] في موديول معناها «على مستوى الموديول»، مش على مستوى الملف اللي بتشغّله. فلو عندك تلات دوال بتقرا [[$script:StatePath]]، كلهم بيشوفوا نفس القيمة، وتقدر تغيّرها من دالة وتشوفها في التانية.

الأفعال المعتمدة ([[Get-Verb]]) ٩٨ فعل مقسومين على مجموعات: [[Common]] زي [[Get]] و [[Set]]، و [[Lifecycle]] زي [[Start]] و [[Stop]]، و [[Data]] زي [[Import]] و [[Export]]. الفكرة إن اللي شايف اسم أمرك لأول مرة يبقى متوقّع هو بيعمل إيه.`,
            when: R`أول ما الأداة تبقى حاجة هتستخدمها كل يوم، أو حاجة هتدّيها لحد تاني، أو لما يبقى عندك أكتر من سكربت بيشاركوا نفس الدوال.`,
            mistakes: R`تكتب [[exit 1]] جوه دالة في موديول فتقفل جلسة اللي بينادي. أو تنسى [[Export-ModuleMember]] فتلاقي دوالك الداخلية كلها ظاهرة. أو تسمّي الدالة بفعل مش معتمد ([[Cancel-]] أو [[Delete-]]) فتاخد تحذير ومحدش يلاقي أمرك. أو تستخدم [[$StatePath]] من غير [[$script:]] فكل دالة تشتغل على نسخة فاضية.`
          },
          teach: R`## من فين لفين

قبل، في مشروع ١، كنت بتكتب:

~~~powershell السكربت
.\pc.ps1 off -In 30
~~~

ولازم تكون واقف في الفولدر الصح، أو تكتب المسار كامل. بعد القسم ده:

~~~powershell الموديول
Set-PcSchedule off -In 30
~~~

من أي مكان، وبإكمال تلقائي، وبـ [[Get-Help]] شغالة عليه.

---

## ١. الاسم: فعل-اسم مش [[-Action]]

السكربت كان بياخد [[-Action off]]. ده كان منطقي: ملف واحد بيعمل أكتر من حاجة، فمحتاج يعرف أنهي حاجة.

الموديول مش ملف واحد — ده **مجموعة أوامر**. فالفعل بيطلع برّه ويبقى جزء من الاسم:

| السكربت | الموديول |
|---|---|
| [[.\pc.ps1 off -In 30]] | [[Set-PcSchedule off -In 30]]: الفعل [[Set]] بقى جزء من الاسم |
| [[.\pc.ps1 cancel]] | [[Stop-PcSchedule]]: [[Stop]] لأنه بيوقف معاد مستني |
| [[.\pc.ps1 status]] | [[Get-PcSchedule]]: [[Get]] لأنه بيقرا من غير ما يغيّر حاجة |

ودي مش حاجة شكلية. دلوقتي [[Get-Command -Noun PcSchedule]] بتوريك كل اللي ممكن تعمله بالمعاد ده، و [[Get-Command -Verb Get]] بتحطّ أمرك مع كل أوامر القراية في النظام.

> الفعل لازم يكون من القايمة المعتمدة. شوفها بـ [[Get-Verb]].

---

## ٢. الفعل اللي مش معتمد بيطلّع تحذير

جرّبت أسمّي دالة [[Cancel-PcSchedule]] — [[Cancel]] مش فعل معتمد:

~~~powershell PowerShell 7.7
'function Cancel-PcSchedule { }' | Set-Content .\Bad\Bad.psm1
Import-Module .\Bad\Bad.psm1 -Force
~~~

~~~text الناتج (اتشغّل فعلًا)
WARNING: The names of some imported commands from the module 'Bad' include unapproved verbs that might make them less discoverable. To find the commands with unapproved verbs, run the Import-Module command again with the Verbose parameter. For a list of approved verbs, type Get-Verb.
~~~

في 7 ده سطر واحد طويل، و 5.1 بيطبع نفس الكلام بس مقسوم على عرض النافذة.

الموديول بيشتغل، بس اللي بيدوّر مش هيلاقيك. والأفعال اللي معناها «ألغي»:

~~~powershell PowerShell 7.7
Get-Verb | Where-Object Verb -in "Stop","Remove","Disable","Clear" | Sort-Object Verb | Format-Table Verb, Group, Description
~~~

~~~text الناتج (اتشغّل فعلًا)
Verb    Group     Description
----    -----     -----------
Clear   Common    Removes all the resources from a container but does not delete the container
Disable Lifecycle Configures a resource to an unavailable or inactive state
Remove  Common    Deletes a resource from a container
Stop    Lifecycle Discontinues an activity
~~~

في 5.1 نفس الأفعال والمجموعات، بس عمود [[Description]] فاضي: الشرح ده اتضاف لـ [[Get-Verb]] في 7.

إحنا بنوقف نشاط متجدول، يبقى [[Stop]].

---

## ٣. [[exit]] ممنوعة جوه موديول

في السكربت كان آخر سطر:

~~~powershell مشروع ١
switch ($Action) {
    'cancel' { exit (Invoke-Cancel) }
}
~~~

جوه موديول ده **كارثة**: [[exit]] مش بتخرج من الدالة، دي بتقفل نافذة PowerShell كلها. اللي بينادي أمرك هيلاقي الجلسة بتاعته اتقفلت.

البديل تلاتة، كل واحد لحالة:

| الحالة | في السكربت | في الموديول |
|---|---|---|
| خلصت بنجاح | [[exit 0]] | [[return]] أو ترجّع object |
| فشلت | [[exit 2]] | [[throw "السبب"]] |
| مفيش حاجة تتعمل | [[exit 0]] | [[return]] من غير قيمة |

و [[throw]] أحسن من [[exit 2]]: الرقم ٢ لازم اللي مناديك يعرف معناه، أما رسالة الـ error فبتقول السبب لأي حد.

---

## ٤. اللي بره واللي جوه

~~~powershell آخر سطر في PcTool.psm1
Export-ModuleMember -Function Set-PcSchedule, Get-PcSchedule, Stop-PcSchedule
~~~

[[Write-PcLog]] و [[Save-PcState]] مش في القايمة، فمش هيبانوا. جرّبت:

~~~powershell PowerShell 7.7
Import-Module .\PcTool\PcTool.psm1 -Force
Get-Command -Module PcTool | Format-Table Name, CommandType
try { Get-Command Write-PcLog -ErrorAction Stop } catch { 'Get-Command Write-PcLog -> ' + $_.FullyQualifiedErrorId }
~~~

~~~text الناتج (اتشغّل فعلًا، ونفسه في 5.1)
Name            CommandType
----            -----------
Get-PcSchedule     Function
Set-PcSchedule     Function
Stop-PcSchedule    Function

Get-Command Write-PcLog -> CommandNotFoundException,Microsoft.PowerShell.Commands.GetCommandCommand
~~~

ودي الفايدة الحقيقية: [[Write-PcLog]] بتاعتي، أقدر أغيّرها أو أشيلها بكرة. لو كانت ظاهرة، يمكن حد بنى عليها وبقيت مربوط بيها.

---

## ٥. [[$script:]] للمتغيرات المشتركة

~~~powershell أول سطر في الموديول
$script:StatePath = "$env:LOCALAPPDATA\pc-tool\state.json"
~~~

من غير [[$script:]]، كل دالة بتشوف متغير فاضي وبتعمل واحد جديد لنفسها. مع [[$script:]]، التلات دوال بيشوفوا نفس الملف.

---

## الخلاصة

- الاسم فعل-اسم من [[Get-Verb]]، وإلا محدش هيلاقيك.
- [[exit]] تتشال: [[return]] للخروج، [[throw]] للفشل، object للنجاح.
- [[Export-ModuleMember]] هي الواجهة؛ اللي مش فيها تفصيلة داخلية.
- [[$script:]] للمتغير اللي كل الدوال بتشاركه.`,
          sol: R`الأمر اللي بيحمّل الموديول ويوريك إيه اللي ظاهر منه، والنتيجة الحقيقية. و [[Get-Command Write-PcLog]] بيرمي [[CommandNotFoundException]]، لأنها مش في [[Export-ModuleMember]].`,
          solCode: R`Import-Module .\PcTool\PcTool.psm1 -Force
Get-Command -Module PcTool | Format-Table Name, CommandType

# الناتج (اتشغّل فعلًا على PowerShell 7.7، ونفسه في 5.1):
# Name            CommandType
# ----            -----------
# Get-PcSchedule     Function
# Set-PcSchedule     Function
# Stop-PcSchedule    Function`
        },

        {
          cmd: "مشروع ٣ — المساعدة بتتكتب في الكود",
          pre: ["ps/مشروع ٣ — من سكربت لموديول", "ps/Get-Help", "ps/[CmdletBinding()]"],
          ref: [
            { t: "Microsoft Learn: about_Comment_Based_Help", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_comment_based_help" },
            { t: "Microsoft Learn: Get-Help", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-help" },
          ],
          title: "خلي Get-Help يشتغل على أوامرك انت",
          learn: R`تكتب المساعدة كتعليق فوق الدالة، فـ [[Get-Help]] يقراها زي أي أمر أصلي.`,
          out: R`[[Get-Help Set-PcSchedule -Examples]] بتطلّع أمثلتك انت.`,
          use: {
            prog: R`التوثيق اللي جنب الكود بيتحدّث معاه؛ اللي في ملف تاني بيبقى كداب بعد شهر. دي نفس فكرة docstrings في Python و JSDoc في JavaScript.`,
            work: R`بعد ٦ شهور انت هتبقى «حد تاني» على كودك. المساعدة دي ليك انت قبل ما تبقى لحد غيرك.`,
            cs: R`المساعدة جزء من الواجهة زي التوقيع بالظبط: الاتنين بيقولوا للمستخدم يعمل إيه من غير ما يفتح الكود.`,
          },
          desc: R`في درس «[[Update-Help]] و [[about_]]» اتعلمت تقرا مساعدة الأوامر. دلوقتي هتكتب واحدة.

PowerShell بيقرا **تعليق بشكل معيّن** فوق الدالة ويحوّله لمساعدة كاملة. التعليق ده بيتكتب بين [[<#]] و [[#>]]، وجواه أقسام بتبدأ بنقطة:

[[.SYNOPSIS]] سطر واحد: الأمر بيعمل إيه.
[[.DESCRIPTION]] الشرح الكامل.
[[.PARAMETER Kind]] شرح لكل parameter (الاسم لازم يطابق).
[[.EXAMPLE]] مثال، وتحته سطر بيشرحه.
[[.OUTPUTS]] بيرجّع إيه.
[[.LINK]] أوامر ليها علاقة.

واللي بيحصل بعدها إن [[Get-Help Set-PcSchedule]] بتشتغل زي ما بتشتغل على [[Get-ChildItem]] بالظبط. ومعاها [[-Examples]] و [[-Detailed]] و [[-Full]].

والجزء اللي مش بتكتبه: [[SYNTAX]]. ده PowerShell بيولّده لوحده من الـ [[param]] بتاعك. يعني لو غيّرت parameter، سطر الاستخدام بيتحدّث من غير ما تلمس التعليق.`,
          example: R`# PcTool\PcTool.psm1
function Set-PcSchedule {
<#
.SYNOPSIS
    يجدول قفل الجهاز أو إعادة تشغيله بعد مهلة.
.DESCRIPTION
    بينادي shutdown.exe ويسجّل المعاد في ملف حالة، عشان Get-PcSchedule يعرف يقراه.
    بيدعم -WhatIf و -Confirm، وبيرمي error لو shutdown.exe فشل.
.PARAMETER Kind
    off لقفل الجهاز، أو restart لإعادة التشغيل.
.PARAMETER In
    بعد كام دقيقة. 0 يعني حالًا، والحد الأقصى 10080 دقيقة (أسبوع).
.PARAMETER Force
    متسألش قبل التنفيذ. ضرورية في أي مهمة مجدولة.
.EXAMPLE
    Set-PcSchedule off -In 30
    يقفل الجهاز بعد نص ساعة.
.EXAMPLE
    Set-PcSchedule restart -In 5 -WhatIf
    يقولك هيعمل إيه من غير ما ينفّذ.
.OUTPUTS
    PcTool.Schedule
.LINK
    Get-PcSchedule
#>
    [CmdletBinding(SupportsShouldProcess)]
    [OutputType('PcTool.Schedule')]
    param(
        [Parameter(Mandatory, Position = 0)]
        [ValidateSet('off', 'restart')]
        [string]$Kind
    )
}`,
          lines: [
            R`نفس الدالة اللي فاتت، وهنضيف جواها المساعدة. مكان التعليق مهم: أول حاجة بعد [[{]] مباشرة.`,
            R`[[<#]] بيفتح تعليق متعدد السطور و [[#>]] بيقفله. PowerShell بيقرا التعليق ده كـ comment-based help لو كان في أول جسم الدالة (أو قبل [[function]] مباشرة، أو في آخر الجسم)، وبيعرضه في [[Get-Help]]. لو حطيت قبله سطر كود جوه الدالة، بيبقى تعليق عادي ومحدش يشوفه.`,
            R`كلمة مفتاحية بتبدأ بنقطة، واللي تحتها ملخص سطر واحد للأمر. بيظهر تحت [[SYNOPSIS]] في [[Get-Help Set-PcSchedule]]، وفي عمود [[Synopsis]] لما [[Get-Help Set-Pc*]] تلاقي أكتر من أمر. ([[Get-Command]] مبيعرضوش، جرّبناها.)`,
            R`الملخص نفسه: جملة واحدة بتقول الأمر بيعمل إيه من غير تفاصيل. خليها قصيرة لأنها اللي بتظهر جنب الاسم في نتايج البحث.`,
            R`اللي تحتها الشرح الكامل، وبيظهر تحت [[DESCRIPTION]] في [[Get-Help]] العادية وفي [[-Full]]. هنا تكتب الأمر بيشتغل إزاي وإيه اللي محتاج اليوزر يعرفه قبل ما يستخدمه.`,
            R`أول سطر من الشرح: بيقول الأمر بيعتمد على إيه ([[shutdown.exe]]) وبيسيب أثر فين (ملف الحالة)، عشان اللي بيقرا يعرف إن فيه ملف بيتكتب على جهازه.`,
            R`تاني سطر: بيعلن السلوك اللي يهم اليوزر، إنه بيدعم [[-WhatIf]] و [[-Confirm]] وإنه بيرمي error لو فشل. السطور اللي تحت نفس الكلمة المفتاحية بتتعرض مع بعض كفقرة واحدة.`,
            R`بداية شرح الـ parameter اللي اسمه [[Kind]]. الاسم لازم يطابق اسم المتغير في [[param]] من غير [[$]]؛ لو اتكتب غلط [[Get-Help]] بيتجاهل الشرح في صمت (جرّبناها باسم مش موجود ومطلعش error).`,
            R`الشرح نفسه، وبيظهر تحت [[-Kind]] في [[Get-Help Set-PcSchedule -Parameter Kind]] وفي [[-Full]]. اكتب القيم المسموحة ومعنى كل واحدة.`,
            R`شرح [[In]]: كل parameter ليه [[.PARAMETER]] لوحده بنفس اسمه.`,
            R`بيقول الوحدة (دقايق) ومعنى الصفر والحد الأقصى، عشان اليوزر ميضطرش يجرّب لحد ما [[ValidateRange]] يرفضه.`,
            R`شرح [[Force]]. خلي بالك: [[param]] في المثال المختصر ده فيه [[$Kind]] بس، فـ [[Get-Help]] هيتجاهل شرح [[In]] و [[Force]] لحد ما الـ parameters دي تبقى موجودة فعلًا في الدالة الكاملة.`,
            R`بيشرح إن [[-Force]] بتلغي سؤال التأكيد، وليه ضرورية في مهمة مجدولة: مفيش حد قدام الشاشة يرد على السؤال.`,
            R`بداية مثال. كل [[.EXAMPLE]] بيتعرض بعنوان [[EXAMPLE 1]] و [[EXAMPLE 2]]، وبيظهر في [[Get-Help -Examples]] و [[-Full]]. الأمثلة غالبًا أول حاجة اليوزر بيدوّر عليها.`,
            R`أول سطر تحت [[.EXAMPLE]] بيتعرض كأمر وقبله prompt زي [[PS >]]، فاكتبه زي ما اليوزر هيكتبه بالظبط بحيث ينفع ينسخه ويشغّله.`,
            R`السطور اللي بعد سطر الأمر بتتعرض كشرح للمثال: بتقول هيحصل إيه لو شغّلته.`,
            R`مثال تاني بيوري الأمان: لما يكون فيه مثال بـ [[-WhatIf]]، اليوزر بيعرف إنه يقدر يجرّب من غير خطر قبل ما يقفل جهازه بجد.`,
            R`الأمر بـ [[-WhatIf]]: ريستارت بعد ٥ دقايق، بس معاينة، فآمن تنسخه وتجرّبه.`,
            R`شرح المثال: بيطبع سطر [[What if]] باللي كان هيعمله ومبينفّذش حاجة.`,
            R`بيوصف نوع اللي الأمر بيرجّعه، وبيظهر تحت [[OUTPUTS]] في [[Get-Help -Full]]. ده توثيق للقارئ بس، مش بيأثر على الكود.`,
            R`اسم وصفي للـ object الراجع. عشان الـ object يحمل الاسم ده فعلًا لازم يتحط في خاصية [[PSTypeName]] وقت إنشائه؛ هنا بيقول لليوزر يتوقع إيه.`,
            R`أوامر أو لينكات ليها علاقة، بتظهر تحت [[RELATED LINKS]] في آخر [[Get-Help]]. كل [[.LINK]] فيها أمر واحد أو URL واحد.`,
            R`الأمر الشقيق اللي بيقرا المعاد، عشان اللي بيقرا مساعدة [[Set]] يعرف إن فيه [[Get]] يتأكد بيه.`,
            R`بعد قفلة التعليق على طول. الترتيب جوه الدالة: المساعدة، وبعدها attributes الدالة، وبعدها [[param(]]. و [[SupportsShouldProcess]] زي الخطوة اللي فاتت بتدّي [[-WhatIf]] و [[-Confirm]].`,
            R`بيعلن نوع الناتج في بيانات الأمر نفسه، فتقدر تقراه بـ [[(Get-Command Set-PcSchedule).OutputType]]، و PowerShell بيستخدمه في الإكمال بعد النقطة. مش بيفرض حاجة: لو الدالة رجّعت نوع تاني محدش هيعترض. ([[Get-Command]] ملوش parameter اسمه [[-OutputType]]، جرّبناها في 5.1 و 7.)`,
            R`بداية الـ parameters، مختصرة هنا عشان نركّز على المساعدة.`,
            R`[[$Kind]] لازم يتكتب، وينفع من غير اسمه كأول قيمة. والمساعدة بتعرض ده لوحدها في [[SYNTAX]] كـ [[Set-PcSchedule [-Kind] <String>]]: الأقواس المربعة حوالين [[-Kind]] معناها إن اسمه اختياري، من غير ما تكتب ده في التعليق.`,
            R`القيمتين المسموحين بس. التحقق ده في الكود مش في المساعدة، فلازم تحدّث [[.PARAMETER Kind]] بإيدك لو زوّدت قيمة.`,
            R`النوع والاسم. ده الاسم اللي [[.PARAMETER Kind]] فوق بيطابقه.`,
            R`قفلة الـ parameters.`,
            R`قفلة [[Set-PcSchedule]].`
          ],
          try: R`ضيف التعليق ده، واعمل [[Import-Module ... -Force]]، وشغّل [[Get-Help Set-PcSchedule]] وبعدين [[Get-Help Set-PcSchedule -Examples]]. وبعدين **شيل** parameter من [[param]] وشوف قسم [[SYNTAX]] اتغيّر لوحده ولا لأ.`,
          practice: [
            { lvl: 'سريع', t: R`بعد ما تضيف التعليق، اطبع [[(Get-Help Set-PcSchedule).Synopsis]]، وبعدين [[Get-Help Set-PcSchedule -Parameter In]].`, done: R`الأول بيطبع سطر الـ [[.SYNOPSIS]] بتاعك بالحرف، والتاني بيطبع شرح [[-In]] اللي كتبته ومعاه سطور [[Required?]] و [[Position?]] و [[Default value]] اللي PowerShell حسبها لوحده من الـ [[param]].`, sol: R`~~~powershell
Import-Module .\PcTool\PcTool.psm1 -Force
(Get-Help Set-PcSchedule).Synopsis
Get-Help Set-PcSchedule -Parameter In
~~~

~~~text الناتج (PowerShell 7.7)
يجدول قفل الجهاز أو إعادة تشغيله بعد مهلة.

-In <Int32>
    بعد كام دقيقة. 0 يعني حالًا، والحد الأقصى 10080 دقيقة (أسبوع).
    
    Required?                    false
    Position?                    named
    Default value                0
    Accept pipeline input?       false
    Aliases                      
    Accept wildcard characters?  false
~~~

في 5.1 نفس الناتج من غير سطر [[Aliases]] (السطر ده زيادة في مساعدة 7).

**السطر الأول** هو جملة [[.SYNOPSIS]] بالحرف. **والشرح تحت [[-In <Int32>]]** هو اللي كتبته تحت [[.PARAMETER In]]. أما الباقي فـ PowerShell حسبه من الـ [[param]] لوحده:

- [[Required? false]] لأن [[-In]] مفيهوش [[Mandatory]]، عكس [[-Kind]].
- [[Position? named]] لأننا مدّيناش [[Position]] لـ [[-In]]، فلازم تكتب اسمه.
- [[Default value 0]] من [[$In = 0]].
- [[<Int32>]] من [[[int]]].

يعني متكتبش النوع ولا القيمة الافتراضية في الشرح: هتتكرر، ولو غيّرت الكود هتبقى غلط.` },
            { lvl: 'تطبيق', t: R`اكتب مساعدة كاملة لـ [[Get-PcSchedule]] و [[Stop-PcSchedule]]: سطر [[.SYNOPSIS]]، و [[.PARAMETER]] لكل parameter، ومثالين حقيقيين لكل أمر.`, done: R`[[(Get-Help Stop-PcSchedule).examples.example.Count]] بيطبع [[2]]، و [[Get-Help Get-PcSchedule -Examples]] بيطلّع أمثلتك انت، وكل parameter في [[Get-Help ... -Full]] تحته شرح مش فاضي.`, sol: R`~~~powershell
function Get-PcSchedule {
<#
.SYNOPSIS
    بيقولك فيه معاد قفل أو إعادة تشغيل متجدول ولا لأ.
.DESCRIPTION
    بيقرا ملف الحالة اللي Set-PcSchedule بيكتبه. لو مفيش معاد مبيرجّعش حاجة.
.EXAMPLE
    Get-PcSchedule
    بيرجّع Kind و At لو فيه معاد.
.EXAMPLE
    if (Get-PcSchedule) { 'فيه معاد' }
    بيستخدم الناتج في شرط.
#>
    [CmdletBinding()]
    param()
    # ... نفس الكود
}

function Stop-PcSchedule {
<#
.SYNOPSIS
    بيلغي معاد القفل أو إعادة التشغيل.
.DESCRIPTION
    بينادي shutdown.exe /a ويمسح ملف الحالة.
.EXAMPLE
    Stop-PcSchedule
    بيلغي المعاد اللي مستني.
.EXAMPLE
    Stop-PcSchedule -WhatIf
    بيقولك هيلغي إيه من غير ما يلغي.
#>
    [CmdletBinding(SupportsShouldProcess)]
    param()
    # ... نفس الكود
}
~~~

الدالتين مفيهمش parameters بتوعك، فمفيش [[.PARAMETER]] تتكتب (الـ [[-WhatIf]] و [[-Confirm]] PowerShell بيشرحهم لوحده). التجربة:

~~~powershell
Import-Module .\PcTool\PcTool.psm1 -Force
(Get-Help Stop-PcSchedule).examples.example.Count
(Get-Help Get-PcSchedule).examples.example.Count
Get-Help Get-PcSchedule -Examples
~~~

~~~text الناتج (PowerShell 7.7)
2
2

NAME
    Get-PcSchedule
    
SYNOPSIS
    بيقولك فيه معاد قفل أو إعادة تشغيل متجدول ولا لأ.
    
    
    -------------------------- EXAMPLE 1 --------------------------
    
    PS > Get-PcSchedule
    بيرجّع Kind و At لو فيه معاد.
    
    
    
    
    
    
    -------------------------- EXAMPLE 2 --------------------------
    
    PS > if (Get-PcSchedule) { 'فيه معاد' }
    بيستخدم الناتج في شرط.
~~~

~~~text الناتج (PowerShell 5.1، المثال بيبدأ بـ PS C:\> وفيه سطر فاضي قبل الشرح)
    -------------------------- EXAMPLE 1 --------------------------
    
    PS C:\>Get-PcSchedule
    
    بيرجّع Kind و At لو فيه معاد.
~~~

**كل [[.EXAMPLE]] = مثال**: أول سطر تحتها PowerShell بيعامله كأمر ويحط قدامه [[PS >]]، والسطور اللي بعده شرح. عشان كده العدد طلع ٢ لكل أمر. ولو حطيت مثالين تحت [[.EXAMPLE]] واحدة هيتعدّوا مثال واحد والتاني هيبان كأنه شرح.

**ليه مثالين مختلفين؟** الأول بيوري الاستخدام العادي، والتاني بيوري حاجة مش واضحة من الاسم: إن الأمر بيرجّع [[$null]] لو مفيش معاد فينفع في [[if]]، أو إن [[Stop-PcSchedule]] بيدعم [[-WhatIf]].` },
            { lvl: 'تحدي', t: R`اغلط عمدًا مرتين: مرة اكتب [[.EXAMPEL]] بدل [[.EXAMPLE]]، ومرة [[.PARAMETER Kindd]] بدل [[Kind]]. وبعدين اكتب [[Test-PcHelp.ps1]] بيلف على [[Get-Command -Module PcTool]] ويمسك الأوامر اللي مساعدتها بايظة.`, done: R`كلمة واحدة غلط زي [[.EXAMPEL]] بتبوّظ التعليق كله، و [[Synopsis]] بيرجع سطر الـ syntax المتولّد بدل جملتك. والـ typo في اسم الـ parameter بيسيب شرحه فاضي من غير أي تحذير. والسكربت بيطبع اسم الأمر البايظ ويخرج بـ ١، وبعد التصليح بيخرج بـ ٠.`, sol: R`~~~powershell
# Test-PcHelp.ps1
param([string]$Module = 'PcTool')
$skip = 'WhatIf', 'Confirm'
$bad = 0
foreach ($c in Get-Command -Module $Module -CommandType Function) {
    $h = Get-Help $c.Name
    $why = @()
    if (-not $h.Synopsis -or $h.Synopsis.Trim() -like "$($c.Name)*") { $why += 'مفيش SYNOPSIS (التعليق مش متقري)' }
    if (@($h.examples.example).Count -eq 0) { $why += 'مفيش EXAMPLE' }
    foreach ($p in $c.Parameters.Keys) {
        if ($p -in [System.Management.Automation.PSCmdlet]::CommonParameters -or $p -in $skip) { continue }
        $hp = $h.parameters.parameter | Where-Object name -eq $p
        if (-not $hp -or -not (($hp.description | ForEach-Object Text) -join '').Trim()) { $why += "-$p من غير شرح" }
    }
    if ($why) { $bad++; "FAIL  $($c.Name): $($why -join '، ')" } else { "ok    $($c.Name)" }
}
if ($bad) { exit 1 } else { exit 0 }
~~~

وده التشغيل: كل مرة في جلسة جديدة عشان [[exit]] اللي في آخر السكربت ميقفلش جلستك (وده الاستخدام الصح لـ [[exit]]: سكربت بيتشغّل لوحده، مش دالة في موديول):

~~~powershell
$orig = Get-Content .\PcTool\PcTool.psm1 -Raw -Encoding utf8
pwsh -NoProfile -Command "Import-Module .\PcTool\PcTool.psm1; .\Test-PcHelp.ps1; exit $__bt$LASTEXITCODE"; "exit: $LASTEXITCODE"

# الغلطة الأولى: .EXAMPEL
$i = $orig.IndexOf('.EXAMPLE'); $orig.Substring(0, $i) + '.EXAMPEL' + $orig.Substring($i + 8) | Set-Content .\PcTool\PcTool.psm1 -Encoding utf8
Import-Module .\PcTool\PcTool.psm1 -Force
'Synopsis = ' + (Get-Help Set-PcSchedule).Synopsis
pwsh -NoProfile -Command "Import-Module .\PcTool\PcTool.psm1; .\Test-PcHelp.ps1; exit $__bt$LASTEXITCODE"; "exit: $LASTEXITCODE"

# الغلطة التانية: .PARAMETER Kindd
$orig.Replace('.PARAMETER Kind', '.PARAMETER Kindd') | Set-Content .\PcTool\PcTool.psm1 -Encoding utf8
Import-Module .\PcTool\PcTool.psm1 -Force
Get-Help Set-PcSchedule -Parameter Kind | Out-String -Stream | Select-Object -First 4
pwsh -NoProfile -Command "Import-Module .\PcTool\PcTool.psm1; .\Test-PcHelp.ps1; exit $__bt$LASTEXITCODE"; "exit: $LASTEXITCODE"

# التصليح
$orig | Set-Content .\PcTool\PcTool.psm1 -Encoding utf8
pwsh -NoProfile -Command "Import-Module .\PcTool\PcTool.psm1; .\Test-PcHelp.ps1; exit $__bt$LASTEXITCODE"; "exit: $LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7، ونفس الأسطر في 5.1)
ok    Get-PcSchedule
ok    Set-PcSchedule
ok    Stop-PcSchedule
exit: 0
Synopsis = 
Set-PcSchedule [-Kind] <string> [-In <int>] [-Message <string>] [-Force] [-WhatIf] [-Confirm] [<CommonParameters>]

ok    Get-PcSchedule
FAIL  Set-PcSchedule: مفيش SYNOPSIS (التعليق مش متقري)، -Kind من غير شرح، -In من غير شرح، -Message من غير شرح، -Force من غير شرح
ok    Stop-PcSchedule
exit: 1

-Kind <String>
    
    Required?                    true
ok    Get-PcSchedule
FAIL  Set-PcSchedule: -Kind من غير شرح
ok    Stop-PcSchedule
exit: 1
ok    Get-PcSchedule
ok    Set-PcSchedule
ok    Stop-PcSchedule
exit: 0
~~~

**[[.EXAMPEL]] بوّظت التعليق كله**: PowerShell بيقرا الـ comment-based help كله أو بيرميه كله. أي كلمة بعد نقطة مش من الكلمات اللي يعرفها بتخلي البلوك كله «مش مساعدة»، فبيولّد مساعدة فاضية: [[Synopsis]] بقى سطر الـ syntax (بيبدأ بـ [[Set-PcSchedule]]، وده اللي السكربت بيدوّر عليه بـ [[-like "$($c.Name)*"]])، وكل الـ parameters بقت من غير شرح. ومفيش ولا تحذير.

**[[.PARAMETER Kindd]] أخطر** لأن الباقي سليم: الـ synopsis والأمثلة شغالين، بس [[-Kind]] شرحه فاضي (السطر الفاضي تحت [[-Kind <String>]])، لأن PowerShell بيدوّر على [[.PARAMETER Kind]] بالاسم ومش لاقيه. السكربت مسكه لأنه بيلف على الـ parameters **من الكود** ([[$c.Parameters.Keys]]) ويقارن بالمساعدة، مش العكس.

**[[CommonParameters]] و [[$skip]]**: الأوامر اللي فيها [[CmdletBinding]] عندها [[-Verbose]] و [[-ErrorAction]] وغيرهم، و [[SupportsShouldProcess]] بيزوّد [[-WhatIf]] و [[-Confirm]]. دول PowerShell بيشرحهم، فبنتخطاهم.

**كود الخروج** هو اللي يخلي السكربت ينفع في build أو CI: ١ يعني فيه أمر بايظ، فالخطوة اللي بعده متكمّلش.` },
          ],
          flag: "script",
          deep: {
            why: R`الأداة اللي محدش عارف يستخدمها مش موجودة. والتوثيق اللي في ملف منفصل بيتنسى، فبيبقى كداب بعد تعديلين. التعليق ده جنب الكود، فبيتعدّل معاه.`,
            how: R`PowerShell بيحلّل الـ AST بتاع الدالة ويدوّر على تعليق [[<# ... #>]] في واحد من تلات أماكن: أول حاجة جوه الدالة، أو قبل كلمة [[function]] على طول، أو في آخر الدالة. الأشهر والأوضح هو الأول.

الأقسام اللي بيعرفها: [[.SYNOPSIS]] و [[.DESCRIPTION]] و [[.PARAMETER]] و [[.EXAMPLE]] و [[.INPUTS]] و [[.OUTPUTS]] و [[.NOTES]] و [[.LINK]] و [[.COMPONENT]] و [[.ROLE]] و [[.FUNCTIONALITY]] و [[.FORWARDHELPTARGETNAME]].

في [[.EXAMPLE]]: أول سطر هو الأمر، وأي سطر بعده بيبقى الشرح. ومتكتبش [[PS>]] قدام الأمر — PowerShell بيحطها لوحده في العرض.

قسم [[SYNTAX]] متولّد من الـ [[param]]، مش من التعليق. فلو ضفت parameter جديد هيظهر في السطر على طول من غير ما تكتبه تاني. ده معناه إن أهم جزء في المساعدة مستحيل يبقى قديم.

و [[Get-Help]] بتبحث كمان: [[Get-Help *Pc*]] بتلاقي أوامرك من الـ SYNOPSIS.`,
            when: R`أي دالة هتبقى في موديول. ولو الدالة داخلية ومش هتتصدّر، تعليق عادي بسطر واحد يكفي.`,
            mistakes: R`تحط التعليق **فوق** [[function]] وتسيب بينهم سطرين فاضيين أو أكتر، فمبيتقراش (سطر فاضي واحد بيعدّي، والأأمن تحطه جوه الدالة). أو تكتب [[.PARAMETER Kinds]] والـ parameter اسمه [[Kind]] فالشرح بيتجاهل. أو تكتب [[PS>]] في المثال فتطلع مرتين. أو تكتب [[.SYNOPSIS]] في فقرتين — ده سطر واحد، والباقي مكانه [[.DESCRIPTION]].`
          },
          teach: R`## الفكرة في سطر

تعليق بشكل متفق عليه فوق الدالة = مساعدة كاملة من غير أي ملف زيادة.

---

## ١. الشكل

~~~powershell القالب
function Set-PcSchedule {
<#
.SYNOPSIS
    سطر واحد.
.DESCRIPTION
    الشرح الكامل.
.PARAMETER Kind
    شرح الـ parameter ده.
.EXAMPLE
    Set-PcSchedule off -In 30
    السطر ده شرح المثال اللي فوقه.
#>
    [CmdletBinding()]
    param([string]$Kind)
}
~~~

تلات شروط بس:

- التعليق **جوه** الدالة، وأول حاجة فيها.
- كل قسم بيبدأ بنقطة في أول السطر.
- اسم الـ [[.PARAMETER]] يطابق اللي في [[param]] بالحرف.

---

## ٢. الناتج الحقيقي

شغّلت [[Get-Help Set-PcSchedule]] بعد ما كتبت التعليق:

~~~text اتشغّل فعلًا · PowerShell 7.7
NAME
    Set-PcSchedule
    
SYNOPSIS
    يجدول قفل الجهاز أو إعادة تشغيله بعد مهلة.
    
    
SYNTAX
    Set-PcSchedule [-Kind] <String> [-In <Int32>] [-Message <String>] [-Force] [-WhatIf] [-Confirm] 
    [<CommonParameters>]
    
    
DESCRIPTION
    بينادي shutdown.exe ويسجّل المعاد في ملف حالة، عشان Get-PcSchedule يعرف يقراه.
    بيدعم -WhatIf و -Confirm، وبيرمي error لو shutdown.exe فشل.
    

RELATED LINKS
    Get-PcSchedule 

REMARKS
    To see the examples, type: "Get-Help Set-PcSchedule -Examples"
    For more information, type: "Get-Help Set-PcSchedule -Detailed"
    For technical information, type: "Get-Help Set-PcSchedule -Full"
    For online help, type: "Get-Help Set-PcSchedule -Online"
~~~

سطر [[SYNTAX]] اتقسم على عرض النافذة. و 5.1 بيطبع نفس الأقسام، بس سطور [[REMARKS]] بحروف صغيرة ([[get-help Set-PcSchedule -examples]]).

**بص على [[SYNTAX]]:** أنا مكتبتهوش. ده اتولّد من الـ [[param]] بتاعي، وفيه [[-WhatIf]] و [[-Confirm]] اللي جايين من [[SupportsShouldProcess]]. يعني أهم سطر في المساعدة مستحيل يبقى قديم.

---

## ٣. الأمثلة

~~~text Get-Help Set-PcSchedule -Examples  (اتشغّل فعلًا · PowerShell 7.7، من غير أول ٦ سطور NAME و SYNOPSIS)
    -------------------------- EXAMPLE 1 --------------------------
    
    PS > Set-PcSchedule off -In 30
    يقفل الجهاز بعد نص ساعة.
    
    
    
    
    
    
    -------------------------- EXAMPLE 2 --------------------------
    
    PS > Set-PcSchedule restart -In 5 -WhatIf
    يقولك هيعمل إيه من غير ما ينفّذ.
~~~

~~~text نفس الأمر في PowerShell 5.1 (اتشغّل فعلًا، المثال الأول)
    -------------------------- EXAMPLE 1 --------------------------
    
    PS C:\>Set-PcSchedule off -In 30
    
    يقفل الجهاز بعد نص ساعة.
~~~

الـ [[PS >]] (أو [[PS C:\>]] في 5.1) دي PowerShell حطّها لوحده.

> لو كتبت [[Get-Help Set-PcSchedule]] و [[Get-Help Set-PcSchedule -Examples]] ورا بعض في سكربت واحد، التاني هيتطبع بنفس شكل الأول (من غير الأمثلة)، لأن الاتنين طالعين في نفس الناتج والـ formatter بياخد شكل أول object. شغّل كل واحد لوحده، أو حط [[| Out-String]] بعد كل واحد. **متكتبهاش انت** وإلا هتطلع مرتين.

> خلي تاني مثال دايمًا بـ [[-WhatIf]]. اللي بيقرا مساعدة أمر خطير أول سؤال عنده: أجرّبه إزاي من غير ما أقع؟

---

## ٤. اللي بيفرق في الاستخدام

| تكتب | تاخد |
|---|---|
| [[Get-Help Set-PcSchedule]] | الشرح وسطر الاستخدام |
| [[Get-Help Set-PcSchedule -Examples]] | الأمثلة اللي كتبتها في [[.EXAMPLE]] بس، من غير باقي الشرح |
| [[Get-Help Set-PcSchedule -Full]] | كل حاجة، ومعاها شرح كل parameter |
| [[Get-Help *Pc*]] | بيدوّر في الـ SYNOPSIS ويلاقي أوامرك |
| [[Set-PcSchedule -?]] | نفس [[Get-Help Set-PcSchedule]] بالظبط، بس أسرع في الكتابة |

---

## ٥. الفخ: التعليق برّا الدالة

التعليق ينفع يبقى **فوق** [[function]] بدل جواها، بس فيه حد للمسافة بينهم. جرّبت صفر وسطر وسطرين فاضيين:

~~~powershell PowerShell 7.7
foreach ($n in 0, 1, 2) {
    $blank = "$__btn" * $n
    $body = "$__bt$x = 1$__btn<#$__btn.SYNOPSIS$__btn    سطر واحد.$__btn#>$__btn$blank" + "function Set-Gap$n { }$__btn"
    Set-Content ".\gap$n.psm1" $body -Encoding utf8
    Import-Module ".\gap$n.psm1" -Force
    "$n سطر فاضي -> " + ((Get-Help "Set-Gap$n").Synopsis).Trim()
}
~~~

~~~text الناتج (اتشغّل فعلًا، ونفسه في 5.1)
0 سطر فاضي -> سطر واحد.
1 سطر فاضي -> سطر واحد.
2 سطر فاضي -> Set-Gap2
~~~

سطر فاضي واحد عدّى، لكن **سطرين** كسروا الربط: PowerShell مبقاش شايف إن التعليق ده بتاع الدالة، فالـ Synopsis رجع اسم الدالة بس. ومفيش أي تحذير. (السطر [[$x = 1]] فوق التعليق موجود عشان التعليق ميبقاش أول حاجة في الملف، لأن ساعتها PowerShell ممكن يعتبره مساعدة الملف كله.)

الأأمن: حط التعليق **جوه** الدالة كأول حاجة فيها، زي القالب في §١. ساعتها مفيش مسافة تتحسب أصلًا.

---

## الخلاصة

- التعليق جوه الدالة وأول حاجة فيها.
- [[.SYNOPSIS]] سطر واحد؛ الباقي في [[.DESCRIPTION]].
- أسماء [[.PARAMETER]] لازم تطابق [[param]] بالحرف.
- [[SYNTAX]] متولّد لوحده — ومش محتاج تكتبه ولا تحدّثه.
- مثال بـ [[-WhatIf]] في أي أمر خطير.`,
          sol: R`الأمرين اللي بتفحص بيهم، وناتجهم الحقيقي. لاحظ إن [[SYNTAX]] فيه [[-WhatIf]] و [[-Confirm]] وانا مكتبتهمش في التعليق — جايين من [[SupportsShouldProcess]].`,
          solCode: R`Get-Help Set-PcSchedule
Get-Help Set-PcSchedule -Examples

# من الناتج (اتشغّل فعلًا على PowerShell 7.7، كل أمر لوحده):
# SYNTAX
#     Set-PcSchedule [-Kind] <String> [-In <Int32>] [-Message <String>] [-Force] [-WhatIf] [-Confirm] 
#     [<CommonParameters>]
#
#     -------------------------- EXAMPLE 1 --------------------------
#
#     PS > Set-PcSchedule off -In 30
#     يقفل الجهاز بعد نص ساعة.`
        },

        {
          cmd: "مشروع ٣ — الـ manifest",
          pre: ["ps/مشروع ٣ — المساعدة بتتكتب في الكود", "ps/splatting", "ps/array و hashtable"],
          ref: [
            { t: "Microsoft Learn: about_Module_Manifests", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_module_manifests" },
            { t: "Microsoft Learn: New-ModuleManifest", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/new-modulemanifest" },
            { t: "Microsoft Learn: Test-ModuleManifest", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/test-modulemanifest" },
            { t: "Microsoft Learn: Import-PowerShellDataFile", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/import-powershelldatafile" },
            { t: "Microsoft Learn: about_Splatting", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_splatting" },
          ],
          title: "ملف .psd1: بطاقة هوية الموديول",
          learn: R`تعمل ملف [[.psd1]] فيه نسخة الأداة ومتطلباتها وقايمة اللي بتصدّره.`,
          out: R`[[Get-Module -ListAvailable]] بتوريك اسم أداتك ونسختها.`,
          use: {
            prog: R`ده الـ [[package.json]] بتاع PowerShell: اسم، ونسخة، واعتماديات، ونقطة دخول. ومن غيره مفيش طريقة تقول «أنا عايز نسخة ١.٠ مش ٢.٠».`,
            net: R`[[PowerShellVersion]] و [[RequiredModules]] بيخلّوا الأداة ترفض تشتغل على سيرفر ناقصه حاجة، بدل ما تفشل في النص.`,
            cs: R`الإصدار الدلالي (major.minor.patch) عقد: الرقم الأول بيتغيّر لما تكسر حاجة. وده اللي بيخلي حد يعتمد عليك.`,
          },
          desc: R`الموديول ينفع يشتغل بملف [[.psm1]] لوحده. بس ساعتها مفيش نسخة، ومفيش وصف، ومفيش طريقة تقول «ده محتاج PowerShell 7».

الـ manifest ملف [[.psd1]] — ده مجرد **hashtable** مكتوبة في ملف. أهم حاجات فيه:

[[RootModule]] الملف اللي فيه الكود ([[PcTool.psm1]]).
[[ModuleVersion]] نسخة الأداة، وده اللي بيخلي [[-RequiredVersion]] تشتغل.
[[GUID]] معرّف فريد بيتولّد لوحده، بيفرّق موديولك عن أي موديول تاني بنفس الاسم.
[[Author]] و [[Description]] — الوصف بيظهر في البحث.
[[PowerShellVersion]] أقل نسخة لازمة.
[[FunctionsToExport]] قايمة الدوال الظاهرة.

ومتعملوش بإيدك: [[New-ModuleManifest]] بتعمله بكل المفاتيح ومعاها تعليقات.

وفيه حاجة مهمة في [[FunctionsToExport]]: اكتب الأسماء صريحة، **متكتبش** [[*]]. السبب إن PowerShell بيقرا الـ manifest عشان يعرف أي موديول فيه الأمر اللي انت كتبته، من غير ما يشغّل الموديول. ولو لقى نجمة، هيضطر يحمّل الموديول كله عشان يعرف. يعني النجمة بتبطّأ فتح كل نافذة جديدة.`,
          example: R`# شغّله مرة واحدة جوه فولدر PcTool
$params = @{
    Path              = '.\PcTool\PcTool.psd1'
    RootModule        = 'PcTool.psm1'
    ModuleVersion     = '1.0.0'
    Author            = 'انت'
    Description       = 'تجدول قفل الجهاز أو إعادة تشغيله، وتلغي المعاد، وتقولك فيه معاد ولا لأ.'
    PowerShellVersion = '7.0'
    FunctionsToExport = @('Set-PcSchedule', 'Get-PcSchedule', 'Stop-PcSchedule')
    CmdletsToExport   = @()
    VariablesToExport = @()
    AliasesToExport   = @()
}
New-ModuleManifest @params

Test-ModuleManifest .\PcTool\PcTool.psd1`,
          lines: [
            R`hashtable كل مفتاح فيها اسم parameter لـ [[New-ModuleManifest]] من غير شرطة، والقيمة قيمته. ده splatting: بيخلي أمر بعشر parameters يتقري كجدول، بدل سطر طويل جدًا أو علامة استمرار في آخر كل سطر.`,
            R`مكان ملف الـ manifest اللي هيتعمل. الامتداد [[.psd1]]، واسمه لازم يطابق اسم الفولدر ([[PcTool\PcTool.psd1]])، لأن PowerShell بيدوّر جوه فولدر [[PcTool]] على ملف بنفس الاسم بالظبط.`,
            R`ملف الكود اللي الموديول بيشغّله لما يتحمّل. المسار نسبي لفولدر الـ manifest، فـ [[PcTool.psm1]] معناها الملف اللي جنبه.`,
            R`رقم النسخة بصيغة major.minor.patch. [[Get-Module]] بيعرضه، فتعرف أنهي نسخة عندك وأنهي عند زميلك. زوّده كل ما تغيّر حاجة.`,
            R`اسم صاحب الموديول، وبيتقري من [[(Get-Module PcTool).Author]] وبيظهر في PowerShell Gallery لو نشرته. مش بيأثر على التشغيل، بس بيقول لأي حد لاقاه على جهازه مين المسؤول عنه. حط اسمك بدل [['انت']].`,
            R`جملة بتقول الموديول بيعمل إيه. بتتقري من [[(Get-Module -ListAvailable PcTool).Description]] وبتظهر في نتايج البحث لو نشرته، فاكتبها لحد مشافش الكود.`,
            R`أقل نسخة PowerShell يتحمّل عليها. على 5.1 [[Import-Module]] بيرفض برسالة إن الموديول [[requires a minimum Windows PowerShell version of '7.0']] (جرّبناها)، بدل ما يتحمّل ويقع بعدين في سطر فيه حاجة من 7 بس.`,
            R`الدوال اللي اليوزر هيشوفها، مكتوبة بالاسم. القايمة الصريحة بتخلي PowerShell يعرف أوامر الموديول من الـ manifest من غير ما يشغّل الـ [[.psm1]]، فالـ autoloading والإكمال أسرع. ولو مكتبتهاش [[New-ModuleManifest]] بيحط [[*]]، وده بيصدّر كل حاجة وبيبطّأ الاكتشاف.`,
            R`cmdlets الموديول، ودي بتتكتب بـ C# وبتتعمل compile، واحنا كل أوامرنا functions. قايمة فاضية صريحة بدل [[*]] الافتراضية عشان ميتصدّرش حاجة بالغلط.`,
            R`مفيش متغيرات تطلع برّه الموديول، فـ [[$StatePath]] يفضل داخلي. الافتراضي هنا كمان [[*]]، يعني أي متغير الـ [[.psm1]] يصدّره بالغلط كان هيعدّي.`,
            R`مفيش aliases مصدّرة. لو عملت بعدين [[Set-Alias pcs Set-PcSchedule]] جوه الموديول، لازم تكتبه هنا (وفي [[Export-ModuleMember -Alias]] لو بتستخدمه)، وإلا مش هيبان برّه.`,
            R`قفلة الـ hashtable.`,
            R`[[@params]] مش [[$params]]: الـ [[@]] بتفك الـ hashtable، وكل مفتاح فيها بيتبعت كـ parameter بنفس الاسم. لو كتبت [[$params]] الـ hashtable كلها هتتبعت كقيمة واحدة لأول parameter. والأمر بيكتب ملف [[.psd1]] فيه الإعدادات دي ومعاها تعليقات لباقي المفاتيح.`,
            R`بيقرا الـ manifest ويتأكد إنه ملف صالح. في PowerShell 7 كمان بيتأكد إن [[RootModule]] موجود فعلًا، أما 5.1 بيعدّيه من غير الملف (جرّبنا الاتنين). لو نجح بيطبع اسم الموديول ونسخته، ولو فيه غلطة بيقولك قبل ما اليوزر يكتشفها.`
          ],
          try: R`شغّل الأمر، وافتح [[PcTool.psd1]] واقراه — ده نص عادي. وبعدين غيّر [[ModuleVersion]] لـ [[1.1.0]]، وشغّل [[Test-ModuleManifest]] تاني. وبعدين جرّب تحط [[RootModule = 'مش-موجود.psm1']] وشوف [[Test-ModuleManifest]] هتقول إيه.`,
          practice: [
            { lvl: 'سريع', t: R`شغّل [[Test-ModuleManifest .\PcTool\PcTool.psd1 | Format-List Name, Version, ExportedFunctions]].`, done: R`بيطبع [[PcTool]] والنسخة [[1.0.0]] وأسامي التلات دوال اللي في [[FunctionsToExport]] بالظبط، من غير ولا error.`, sol: R`~~~powershell
Test-ModuleManifest .\PcTool\PcTool.psd1 | Format-List Name, Version, ExportedFunctions
~~~

~~~text الناتج (PowerShell 7.7)

Name              : PcTool
Version           : 1.0.0
ExportedFunctions : {[Set-PcSchedule, Set-PcSchedule], [Get-PcSchedule, Get-PcSchedule], [Stop-PcSchedule, 
                    Stop-PcSchedule]}
~~~

**[[ExportedFunctions]] شكلها غريب** لأنها dictionary: كل عنصر مفتاحه اسم الدالة وقيمته الأمر نفسه، فبيتطبع [[[الاسم, الاسم]]]. لو عايز الأسامي بس: [[(Test-ModuleManifest .\PcTool\PcTool.psd1).ExportedFunctions.Keys]].

**الأسامي جاية من [[FunctionsToExport]]** في الـ psd1، مش من الـ psm1. [[Test-ModuleManifest]] مبيشغّلش الموديول، بيقرا الـ manifest ويتأكد إن صيغته سليمة وإن الملفات اللي فيه موجودة.

**في 5.1** الـ manifest ده فيه [[PowerShellVersion = '7.0']]، فـ [[Test-ModuleManifest]] بيطبع error أحمر الأول:

~~~text الناتج (PowerShell 5.1، أول سطرين من الـ error)
Test-ModuleManifest : The version of Windows PowerShell on this computer is '5.1.26100.10248'. The module 
'C:\Users\student\lab\PcTool\PcTool.psd1' requires a 
~~~

وبعده بيطبع نفس الـ object (Name و Version و ExportedFunctions). يعني الـ error ده مش «الملف بايظ»، ده «الموديول ده مش لنسختك»، و [[Import-Module]] هيرفض يحمّله في 5.1. لو عايز موديولك يشتغل على الاتنين خلّي [[PowerShellVersion = '5.1']] واختبره فيهم.` },
            { lvl: 'تطبيق', t: R`سيب [[Get-PcSchedule]] في [[Export-ModuleMember]] جوه الـ psm1، بس شيلها من [[FunctionsToExport]] في الـ psd1، واعمل [[Import-Module .\PcTool\PcTool.psd1 -Force]].`, done: R`[[Get-Command -Module PcTool]] مبقاش فيه [[Get-PcSchedule]]: الـ manifest بيفلتر فوق الـ psm1، والدالة لازم تبقى مكتوبة في الاتنين عشان تبان. ولما ترجّعها في الـ psd1 تظهر تاني.`, sol: R`~~~powershell
# الـ psm1 لسه فيه: Export-ModuleMember -Function Set-PcSchedule, Get-PcSchedule, Stop-PcSchedule
# في الـ psd1: FunctionsToExport = 'Set-PcSchedule', 'Stop-PcSchedule'
Import-Module .\PcTool\PcTool.psd1 -Force
(Get-Command -Module PcTool).Name

# رجّعنا Get-PcSchedule في FunctionsToExport
Import-Module .\PcTool\PcTool.psd1 -Force
(Get-Command -Module PcTool).Name
~~~

~~~text الناتج (PowerShell 7.7)
Set-PcSchedule
Stop-PcSchedule
Get-PcSchedule
Set-PcSchedule
Stop-PcSchedule
~~~

**ليه اختفت رغم إنها في [[Export-ModuleMember]]؟** فيه فلترين ورا بعض: الـ psm1 بيقول «دول اللي أنا مطلّعهم»، والـ manifest بيقول «ومن دول، دول بس اللي هيبانوا». الدالة لازم تعدّي الاتنين. فلو زوّدت أمر جديد في الـ psm1 ونسيت الـ psd1، هيفضل مستخبي ومش هتفهم ليه.

**[[-Force]] ضرورية هنا**: من غيرها [[Import-Module]] بيلاقي الموديول محمّل ومبيعملش حاجة، فهتشوف النسخة القديمة.

**لاحظ إننا حمّلنا الـ psd1 مش الـ psm1**: لو حمّلت [[PcTool.psm1]] مباشرة الـ manifest مش هيتقري خالص، والتلات دوال هيبانوا.

في 5.1 التجربة دي مش هتشتغل على الـ manifest ده لأن فيه [[PowerShellVersion = '7.0']]: [[Import-Module]] بيرمي [[Modules_InsufficientPowerShellVersion]] ومبيحمّلش حاجة.` },
            { lvl: 'تحدي', t: R`اكتب [[check-module.ps1]] بيفحص أكتر من [[Test-ModuleManifest]]: الـ [[RootModule]] موجود فعلًا جنب الـ psd1، وكل اسم في [[FunctionsToExport]] متعرّف كـ [[function]] في الـ psm1، ومفيش [[*]]. وجرّبه بـ [[RootModule = 'missing.psm1']] على [[pwsh]] وعلى [[powershell]].`, done: R`هتلاقي إن [[Test-ModuleManifest]] في 7 بيرمي error على الـ RootModule الناقص، لكن في 5.1 بيعدّيه ساكت (و [[Import-Module]] بيفشل في الاتنين). وسكربتك بيمسكه في الاتنين، وبيطبع اسم أي دالة مكتوبة غلط في [[FunctionsToExport]]، ويخرج بـ ١.`, sol: R`~~~powershell
# check-module.ps1
param([Parameter(Mandatory)][string]$Manifest)
$problems = @()
$m = Import-PowerShellDataFile -Path $Manifest
$dir = Split-Path -Parent (Resolve-Path $Manifest).Path

if (-not $m.RootModule) { $problems += 'مفيش RootModule' }
else {
    $root = Join-Path $dir $m.RootModule
    if (-not (Test-Path $root)) { $problems += "الـ RootModule مش موجود: $($m.RootModule)" }
}

$names = @($m.FunctionsToExport)
if ($names -contains '*' -or ($names | Where-Object { $_ -match '\*' })) { $problems += 'FunctionsToExport فيها *' }

if ($root -and (Test-Path $root)) {
    $ast = [System.Management.Automation.Language.Parser]::ParseFile($root, [ref]$null, [ref]$null)
    $defined = $ast.FindAll({ $args[0] -is [System.Management.Automation.Language.FunctionDefinitionAst] }, $false).Name
    foreach ($n in $names) {
        if ($n -notmatch '\*' -and $defined -notcontains $n) { $problems += "مفيش function اسمها $n في $($m.RootModule)" }
    }
}

if ($problems) { $problems | ForEach-Object { "FAIL  $_" }; exit 1 }
"ok    $(Split-Path -Leaf $Manifest)"
exit 0
~~~

التجربة: نفس الـ manifest بس بـ [[PowerShellVersion = '5.1']] عشان 5.1 يقدر يقراه، وكل مرة بنغيّر حاجة فيه:

~~~powershell
pwsh -NoProfile -File .\check-module.ps1 .\PcTool\PcTool.psd1; "exit: $LASTEXITCODE"

# RootModule = 'missing.psm1'
try { Test-ModuleManifest .\PcTool\PcTool.psd1 -ErrorAction Stop | Out-Null; 'Test-ModuleManifest: عدّاه' } catch { 'Test-ModuleManifest: ' + $_.Exception.Message }
try { Import-Module .\PcTool\PcTool.psd1 -Force -ErrorAction Stop; 'Import: اتحمّل' } catch { 'Import-Module: ' + $_.Exception.Message }
pwsh -NoProfile -File .\check-module.ps1 .\PcTool\PcTool.psd1; "exit: $LASTEXITCODE"

# FunctionsToExport = 'Set-PcSchedule', 'Get-PcSchedul', 'Stop-*'
pwsh -NoProfile -File .\check-module.ps1 .\PcTool\PcTool.psd1; "exit: $LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7)
ok    PcTool.psd1
exit: 0
Test-ModuleManifest: The module manifest 'missing.psm1' could not be processed because it is not a valid PowerShell module manifest file. Remove the elements that are not permitted: C:\Users\student\lab\PcTool\PcTool.psd1
Import-Module: The module to process 'missing.psm1', listed in field 'ModuleToProcess/RootModule' of module manifest 'C:\Users\student\lab\PcTool\PcTool.psd1' was not processed because no valid module was found in any module directory.
FAIL  الـ RootModule مش موجود: missing.psm1
exit: 1
FAIL  FunctionsToExport فيها *
FAIL  مفيش function اسمها Get-PcSchedul في PcTool.psm1
exit: 1
~~~

~~~text الناتج (PowerShell 5.1، نفس الكود بـ powershell بدل pwsh)
ok    PcTool.psd1
exit: 0
Test-ModuleManifest: عدّاه
Import-Module: The module to process 'missing.psm1', listed in field 'ModuleToProcess/RootModule' of module manifest 'C:\Users\student\lab\PcTool\PcTool.psd1' was not processed because no valid module was found in any module directory.
FAIL  الـ RootModule مش موجود: missing.psm1
exit: 1
FAIL  FunctionsToExport فيها *
FAIL  مفيش function اسمها Get-PcSchedul في PcTool.psm1
exit: 1
~~~

**الفرق المهم**: [[Test-ModuleManifest]] في 5.1 قال «عدّاه» على manifest بيشاور على ملف مش موجود، و [[Import-Module]] وقع بعدها في الاتنين. يعني مينفعش تعتمد عليه لوحده. ورسالة 7 نفسها مضللة: بتقول «not a valid PowerShell module manifest file» والمشكلة الحقيقية إن [[missing.psm1]] مش موجود.

**[[Import-PowerShellDataFile]]** بيقرا الـ psd1 كـ hashtable من غير ما يشغّل أي كود ومن غير ما يهتم بـ [[PowerShellVersion]]، فالسكربت بيشتغل في النسختين على أي manifest.

**الـ AST**: [[Parser]]::[[ParseFile]] بيحلل الـ psm1 من غير ما يشغّله (يعني مفيش [[Register-ArgumentCompleter]] ولا أي حاجة هتتنفّذ)، و [[FindAll]] بيجيب كل [[function]] متعرّفة. التاني [[$false]] معناه «متدخلش جوه الدوال»، فدالة متعرّفة جوه دالة تانية مش هتتحسب.

**[[Get-PcSchedul]]** (ناقصة حرف) مش هتطلّع error في أي حتة تانية: [[Import-Module]] بيتجاهل الاسم اللي ملوش دالة، والأمر هيختفي بس. جرّبته بـ manifest فيه [[Stop-PcSchedul]]: [[Import-Module -Verbose]] طبع [[Importing function]] لـ [[Get-PcSchedule]] و [[Set-PcSchedule]] بس، و [[$Error.Count]] فضل [[0]]، و [[Stop-PcSchedule]] بعدها رمى [[CommandNotFoundException]] (نفس الكلام في 7.7 و 5.1). عشان كده الفحص ده بيوفّر عليك ساعة تدوير.` },
          ],
          flag: "script",
          deep: {
            why: R`من غير manifest، موديولك ملف كود. مفيش طريقة حد يقول «أنا شغّال على ١.٠» ولا طريقة تقول «ده محتاج ٧». وأول ما تبقى عايز توزّعه أو تخلي حاجة تانية تعتمد عليه، النسخة بتبقى أول حاجة محتاجها.`,
            how: R`الـ [[.psd1]] عبارة عن hashtable بتتقري في **وضع مقيّد**: PowerShell بيقراها من غير ما ينفّذ أي كود فيها. عشان كده آمن إنه يقرا manifest لموديول مش واثق فيه.

ولما تكتب [[Import-Module PcTool]]، PowerShell بيدوّر على فولدر اسمه [[PcTool]]، وجواه بيدوّر على [[PcTool.psd1]] الأول. لو لقاه، بيقراه، وبيحمّل الـ [[RootModule]] اللي فيه. لو ملقهوش، بيحمّل [[PcTool.psm1]] على طول.

[[FunctionsToExport]] بالأسماء الصريحة هي اللي بتخلي الـ autoloading رخيص: PowerShell بيعمل فهرس من كل الـ manifests مرة واحدة، فلما تكتب [[Set-PcSchedule]] بيعرف على طول هو في أنهي موديول. مع [[*]] مش هيعرف غير لما يحمّل الموديول، فبيحمّل كل الموديولات.

مفاتيح تانية مفيدة: [[RequiredModules]] (موديولات لازم تتحمّل الأول)، و [[RequiredAssemblies]]، و [[PrivateData.PSData.Tags]] و [[ProjectUri]] (للنشر على PowerShell Gallery)، و [[CompatiblePSEditions]].

و [[Test-ModuleManifest]] بترجّع object فيه كل ده، فينفع تستخدمه في اختبار: [[(Test-ModuleManifest .\PcTool.psd1).Version]].`,
            when: R`أول ما الموديول يخرج من جهازك، أو أول ما تبقى عايز تعرف أنهي نسخة شغالة. وعمليًا: من أول يوم، لأن إضافته بعدين معناها إن اللي سطّبوه الأول عندهم نسخة من غير رقم.`,
            mistakes: R`اسم الملف مش زي اسم الفولدر، فـ [[Import-Module PcTool]] مش بيلاقيه. أو [[FunctionsToExport = '*']] فبتبطّأ كل نافذة جديدة. أو تنسى تزوّد [[ModuleVersion]] بعد ما تعدّل، فاللي عنده النسخة القديمة مش هياخد الجديدة. أو تكتب كود حقيقي جوه الـ [[.psd1]] — ده بيتقري في وضع مقيّد ومش بينفّذ.`
          },
          teach: R`## الفكرة في سطر

[[.psd1]] هو [[package.json]] بتاع PowerShell: اسم، ونسخة، ومتطلبات، وقايمة اللي بتصدّره.

---

## ١. اعمله بأمر، متكتبوش

~~~powershell PowerShell 7.7
$params = @{
    Path              = '.\PcTool\PcTool.psd1'
    RootModule        = 'PcTool.psm1'
    ModuleVersion     = '1.0.0'
    Author            = 'انت'
    Description       = 'تجدول قفل الجهاز أو إعادة تشغيله، وتلغي المعاد، وتقولك فيه معاد ولا لأ.'
    PowerShellVersion = '7.0'
    FunctionsToExport = @('Set-PcSchedule', 'Get-PcSchedule', 'Stop-PcSchedule')
    CmdletsToExport   = @()
    VariablesToExport = @()
    AliasesToExport   = @()
}
New-ModuleManifest @params
~~~

لو مكتبتش [[Author]] هياخد اسم اليوزر بتاع الجهاز. و [[CmdletsToExport]] و [[AliasesToExport]] الفاضيين بيقولوا «مفيش» صراحة، بدل الافتراضي اللي بيبقى نجمة (وهتفهم ليه النجمة وحشة في §٤).

الـ [[@params]] دي **splatting**: بتاخد الـ hashtable وتفكّها كـ parameters. بتستخدمها لما الأمر ياخد مفاتيح كتير، بدل سطر طويل أوي.

---

## ٢. اللي اتكتب فعلًا

الملف بيطلع طويل ومليان تعليقات، بس السطور اللي بتفرق:

~~~text من PcTool.psd1 (اتشغّل فعلًا، والـ GUID اتشال لأنه بيتغيّر كل مرة)
RootModule = 'PcTool.psm1'
ModuleVersion = '1.0.0'
GUID = '<guid>'
Author = 'انت'
Description = 'تجدول قفل الجهاز أو إعادة تشغيله، وتلغي المعاد، وتقولك فيه معاد ولا لأ.'
PowerShellVersion = '7.0'
FunctionsToExport = 'Set-PcSchedule', 'Get-PcSchedule', 'Stop-PcSchedule'
CmdletsToExport = @()
AliasesToExport = @()
~~~

الـ [[GUID]] اتولّد لوحده. ده معرّف فريد، بيفرّق موديولك عن أي موديول تاني بنفس الاسم على نفس الجهاز.

---

## ٣. اتأكد إنه سليم

~~~powershell PowerShell 7.7
$m = Test-ModuleManifest .\PcTool\PcTool.psd1
'{0} v{1} — بيصدّر {2} دالة' -f $m.Name, $m.Version, $m.ExportedFunctions.Count
~~~

~~~text الناتج (اتشغّل فعلًا)
PcTool v1.0.0 — بيصدّر 3 دالة
~~~

[[Test-ModuleManifest]] بتتأكد إن صيغة الملف سليمة وإن القيم اللي فيه مقبولة، وبترجّعلك object تقرا منه. بس **مبتفحصش كل حاجة**، وجرّبنا ده في التمارين:

- اسم دالة مكتوب غلط في [[FunctionsToExport]] (زي [[Stop-PcSchedul]]) بيعدّي من غير أي كلمة. [[Import-Module]] كمان بيتجاهله، والأمر بيختفي بس.
- [[RootModule]] بيشاور على ملف مش موجود: 7 بيرمي error، لكن 5.1 بيعدّيه ساكت.

عشان كده في التحدي هتكتب [[check-module.ps1]] يكمّل اللي هي مبتعملوش.

**في 5.1** الـ manifest ده نفسه بيطلّع error أحمر قبل الناتج، لأن [[PowerShellVersion = '7.0']]:

~~~text الناتج في PowerShell 5.1 (اتشغّل فعلًا، أول الرسالة)
Test-ModuleManifest : The version of Windows PowerShell on this computer is '5.1.26100.10248'. The module 
'C:\Users\student\lab\PcTool\PcTool.psd1' requires a 
minimum Windows PowerShell version of '7.0' to run.
~~~

وده معناه إن [[Import-Module]] هيرفضه في 5.1. لو موديولك لازم يشتغل على الاتنين، اكتب [[PowerShellVersion = '5.1']] واختبره فيهم.

---

## ٤. ليه متكتبش نجمة

~~~powershell بطيء
FunctionsToExport = '*'
~~~

~~~powershell صح
FunctionsToExport = 'Set-PcSchedule', 'Get-PcSchedule', 'Stop-PcSchedule'
~~~

PowerShell بيعمل فهرس من كل الـ manifests عشان يعرف أي أمر في أي موديول — **من غير ما يشغّل أي موديول**. لما يلاقي نجمة، مبيعرفش، فمضطر يحمّل الموديول كله عشان يسأله.

واحد ولا اتنين مش هيبان. عشرين موديول بنجمة = كل نافذة جديدة بتاخد تانية زيادة في الفتح.

---

## ٥. المفاتيح اللي هتحتاجها بعدين

| المفتاح | بيعمل إيه |
|---|---|
| [[RequiredModules]] | موديولات لازم تتحمّل قبل موديولك |
| [[CompatiblePSEditions]] | [[Core]] (نسخة 7) ولا [[Desktop]] (نسخة 5.1) |
| [[PrivateData.PSData.Tags]] | كلمات للبحث على PowerShell Gallery |
| [[ProjectUri]] | لينك الريبو، وبيظهر في صفحة الموديول على PowerShell Gallery |
| [[FileList]] | الملفات اللي جوه الموديول |

---

## ٦. النسخة مش رقم عشوائي

[[1.4.2]] = major.minor.patch:

- **patch**: صلّحت غلطة، والاستخدام زي ما هو.
- **minor**: ضفت حاجة جديدة، واللي شغّال هيفضل شغّال.
- **major**: كسرت حاجة — غيّرت اسم parameter أو شلت دالة.

الرقم الأول هو العقد. لو حد كاتب في سكربته [[-RequiredVersion 1.0.0]]، انت ضامن له إن مفيش حاجة هتتكسر.

---

## الخلاصة

- [[New-ModuleManifest]] بتعمله؛ متكتبوش بإيدك.
- اسم الـ [[.psd1]] لازم يطابق اسم الفولدر.
- [[FunctionsToExport]] صريحة، مش [[*]].
- [[Test-ModuleManifest]] بتفحص الصيغة، بس مبتفحصش أسامي الدوال؛ كمّلها بفحص بتاعك.
- زوّد [[ModuleVersion]] مع كل تعديل.`,
          sol: R`الأمر اللي بيتأكد إن الـ manifest سليم، وناتجه. و [[Test-ModuleManifest]] بترجّع object، فتقدر تقرا منه أي مفتاح.`,
          solCode: R`$m = Test-ModuleManifest .\PcTool\PcTool.psd1
'{0} v{1} — بيصدّر {2} دالة' -f $m.Name, $m.Version, $m.ExportedFunctions.Count

# الناتج (اتشغّل فعلًا على PowerShell 7.7):
# PcTool v1.0.0 — بيصدّر 3 دالة`
        },

        {
          cmd: "مشروع ٣ — إكمال تلقائي لقيمك",
          pre: ["ps/مشروع ٣ — الـ manifest", "ps/مشروع ١ — التحقق من المدخلات"],
          ref: [
            { t: "Microsoft Learn: Register-ArgumentCompleter", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/register-argumentcompleter" },
            { t: "Microsoft Learn: about_Functions_Argument_Completion", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_argument_completion" },
            { t: "Microsoft Learn: TabExpansion2", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/tabexpansion2" },
          ],
          title: "Register-ArgumentCompleter: خلي Tab يقترح قيمك انت",
          learn: R`تكتب كود بيقرر الـ Tab يقترح إيه لـ parameter معيّن في أمرك.`,
          out: R`[[Set-PcSchedule off -In]] + Tab بيقترح 5 و 15 و 30 و 60.`,
          use: {
            prog: R`ده نفس الـ IntelliSense، بس انت اللي بتكتب مصدره. والفرق إن الاقتراح هنا ممكن يبقى **حي**: أسماء ملفات موجودة دلوقتي، أو خدمات شغالة دلوقتي.`,
            net: R`إكمال بأسماء السيرفرات من ملف inventory، أو بأسماء الخدمات الشغالة فعلًا، بيمنع نص الأخطاء على السيرفر قبل ما تحصل.`,
            work: R`الاقتراح بيوفّر عليك تفتكر. والأداة اللي الـ Tab بيكمّلها بتبقى أسهل من أداة محتاجة تفتح مساعدتها.`,
          },
          desc: R`في درس «[[Tab]] و [[Ctrl+Space]]» شفت إن PowerShell بيكمّل أسماء الأوامر والـ parameters وقيم الـ [[ValidateSet]]. دلوقتي هتضيف اقتراحاتك انت.

الفرق بين الاتنين مهم:

[[ValidateSet]] قايمة **ثابتة** ومقفولة: دي القيم المسموحة وبس، وأي حاجة تانية الأداة ترفضها. الـ Tab بيكمّلها مجانًا.
[[Register-ArgumentCompleter]] اقتراحات **مفتوحة**: دي حاجات مقترحة، وممكن تكتب غيرها. والقايمة بتتحسب وانت بتضغط Tab، فتقدر تجيبها من أي مكان: ملف، أو أمر تاني، أو الشبكة.

في أداتنا: [[-Kind]] فيه [[ValidateSet]] لأن القيم الوحيدة [[off]] و [[restart]]. لكن [[-In]] رقم من ٠ لـ ١٠٠٨٠، ومينفعش تحطه في قايمة — بس تقدر **تقترح** الأرقام اللي الناس بتستخدمها.

الدالة اللي بتكتبها بتاخد تلات حاجات مهمة: اسم الأمر، واسم الـ parameter، و**اللي اليوزر كتبه لحد دلوقتي**. وبترجّع كائنات [[CompletionResult]]، كل واحد فيه: القيمة اللي هتتكتب، والنص اللي هيبان في القايمة، ونوعه، وتلميح.`,
          example: R`# في آخر PcTool.psm1، قبل Export-ModuleMember
Register-ArgumentCompleter -CommandName Set-PcSchedule -ParameterName In -ScriptBlock {
    param($cmd, $param, $word)
    5, 15, 30, 60, 120 |
        Where-Object { "$_".StartsWith($word) } |
        ForEach-Object {
            [System.Management.Automation.CompletionResult]::new(
                "$_", "$_ دقيقة", 'ParameterValue', "بعد $_ دقيقة")
        }
}`,
          lines: [
            R`بيسجّل كود يتنادى كل ما اليوزر يدوس Tab بعد [[-In]] في [[Set-PcSchedule]]. [[-CommandName]] الأمر، و [[-ParameterName]] اسم الـ parameter من غير شرطة، و [[-ScriptBlock]] الكود اللي بيطلّع الاقتراحات. التسجيل بيعيش في الجلسة دي بس، فمكانه الطبيعي جوه الـ [[.psm1]] أو الـ profile.`,
            R`PowerShell بيبعت للكتلة ٥ حاجات بالترتيب: اسم الأمر، واسم الـ parameter، واللي اليوزر كتبه لحد دلوقتي، وشجرة الأمر (AST)، والـ parameters اللي اتكتبت. احنا محتاجين التالت بس ([[$word]])، بس لازم نكتب اللي قبله عشان الترتيب.`,
            R`القيم اللي هنقترحها كـ array بالفواصل، داخلة في الـ pipeline واحدة واحدة. ممكن تجيبها من ملف أو من أمر تاني بدل ما تكون ثابتة. و [[|]] في آخر السطر بيخلي PowerShell يكمّل الأمر في السطر الجاي.`,
            R`[[$_]] الرقم الحالي، و [["$_"]] بين تنصيص بيحوّله لنص عشان [[StartsWith]] ميثود نصوص. بيسيب اللي بيبدأ باللي اليوزر كتبه: [[-In 1]] ثم Tab يطلّع [[15]] و [[120]] بس. ولو مكتبش حاجة [[$word]] فاضي وكل نص بيبدأ بفاضي، فبتطلع كلها.`,
            R`لكل رقم عدّى الفلتر بنعمل اقتراح واحد، و [[$_]] جوه الكتلة دي هو الرقم ده.`,
            R`بنعمل object من نوع [[CompletionResult]]، وده الشكل اللي PowerShell بيفهمه كاقتراح. [[::new(]] بتنادي الـ constructor، ولازم الاسم الكامل بالـ namespace لأن النوع ده ملوش اختصار جاهز زي [[datetime]].`,
            R`٤ arguments بالترتيب: [["$_"]] النص اللي هيتكتب في السطر فعلًا، و [["$_ دقيقة"]] اللي بيظهر في قايمة [[Ctrl+Space]]، و [['ParameterValue']] نوع الاقتراح (قيمة لـ parameter)، و [["بعد $_ دقيقة"]] التلميح اللي بيظهر للعنصر المختار. والقوس في الآخر بيقفل [[new(]].`,
            R`قفلة [[ForEach-Object]]: كل الـ [[CompletionResult]] اللي اتعملت بتطلع من الكتلة، و PowerShell بيعرضهم بالترتيب ده.`,
            R`قفلة الـ scriptblock، وقفلة [[Register-ArgumentCompleter]] نفسه.`
          ],
          try: R`ضيف السطور دي، [[Import-Module ... -Force]]، وبعدين اكتب [[Set-PcSchedule off -In ]] (بمسافة في الآخر) ودوس Tab. وبعدين اكتب [[1]] ودوس Tab تاني وشوف الفرق. وبعدين غيّر القايمة تجيب أسماء الخدمات: [[(Get-Service).Name]].`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تدوس Tab: [[$s = 'Set-PcSchedule off -In 1'; (TabExpansion2 $s $s.Length).CompletionMatches.CompletionText]]، وبعدين نفس الحاجة بـ [[-In 9]].`, done: R`الأول بيطبع [[15]] و [[120]] بس (اللي بيبدأوا بـ ١)، والتاني مبيطبعش حاجة لأن مفيش اقتراح بيبدأ بـ ٩. والرقم التاني في [[TabExpansion2]] هو مكان المؤشر، فلو نسيته أو كتبته أكبر من طول النص هتاخد error [[cursorIndex]].`, sol: R`~~~powershell
Import-Module .\PcTool\PcTool.psm1 -Force
$s = 'Set-PcSchedule off -In 1'; (TabExpansion2 $s $s.Length).CompletionMatches.CompletionText
$s = 'Set-PcSchedule off -In 9'; (TabExpansion2 $s $s.Length).CompletionMatches.Count
try { TabExpansion2 $s ($s.Length + 5) | Out-Null } catch { $_.Exception.Message }
~~~

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1)
15
120
0
Exception calling "CompleteInput" with "3" argument(s): "Cannot process argument because the value of argument "cursorIndex" is not valid. Change the value of the "cursorIndex" argument and run the operation again."
~~~

**[[TabExpansion2]]** هي نفس الدالة اللي PowerShell بينادها لما تدوس Tab: بتاخد النص اللي في السطر ومكان المؤشر، وترجّع الاقتراحات. الـ completer بتاعنا بيستلم [[$word = '1']] فبيرجّع اللي بيبدأوا بـ ١: [[15]] و [[120]].

**ليه [[.Count]] في حالة ٩ مش [[.CompletionText]]؟** مفيش اقتراحات، و [[.CompletionText]] على قايمة فاضية بيرجّع [[$null]] فمش هتشوف حاجة ومش هتعرف هل ده «صفر اقتراحات» ولا «الأمر مشتغلش». الـ [[0]] واضحة.

**[[cursorIndex]]** هو الرقم التاني: المؤشر واقف فين في النص. [[$s.Length]] يعني «في الآخر»، زي ما بتكون بتكتب. لو اديته رقم أكبر من طول النص، المؤشر في مكان مش موجود فبيرمي الـ error ده.` },
            { lvl: 'تطبيق', t: R`اعمل أمر تجريبي [[Get-SvcInfo -Name]] و completer بيقترح [[(Get-Service).Name]] اللي بتبدأ باللي اتكتب. وبعدين جرّب الطريقة القصيرة: الـ attribute [[ArgumentCompletions(5, 15, 30)]] فوق parameter، في [[pwsh]] وفي [[powershell]].`, done: R`[[TabExpansion2]] على [[Get-SvcInfo -Name Win]] بيرجّع أسامي خدمات حقيقية من جهازك كلها بتبدأ بـ Win. والـ attribute بيشتغل في 7، لكن في 5.1 نداء الدالة نفسه بيقع بـ «Cannot find the type for custom attribute 'ArgumentCompletions'»: لو أداتك لازم تشتغل على 5.1 استخدم [[Register-ArgumentCompleter]].`, sol: R`~~~powershell
function Get-SvcInfo { param([string]$Name) Get-Service -Name $Name }
Register-ArgumentCompleter -CommandName Get-SvcInfo -ParameterName Name -ScriptBlock {
    param($cmd, $param, $word)
    (Get-Service).Name | Where-Object { $_ -like "$word*" } | Sort-Object -Unique |
        ForEach-Object { [System.Management.Automation.CompletionResult]::new($_, $_, 'ParameterValue', $_) }
}
$s = 'Get-SvcInfo -Name Win'
$r = (TabExpansion2 $s $s.Length).CompletionMatches.CompletionText
"عدد: $(@($r).Count)  كلهم بيبدأوا بـ Win: $(@($r | Where-Object { $_ -notlike 'Win*' }).Count -eq 0)"
$r | Select-Object -First 3

# الطريقة القصيرة (7 بس)
function Set-Wait { param([ArgumentCompletions(5, 15, 30)][int]$Min) "Min = $Min" }
$s = 'Set-Wait -Min '
(TabExpansion2 $s $s.Length).CompletionMatches.CompletionText -join ' '
Set-Wait -Min 15
~~~

~~~text الناتج (PowerShell 7.7)
عدد: 4  كلهم بيبدأوا بـ Win: True
WinDefend
WinHttpAutoProxySvc
Winmgmt
5 15 30
Min = 15
~~~

العدد والأسامي هيختلفوا عندك حسب الخدمات اللي على جهازك، المهم إنهم كلهم بيبدأوا بـ Win.

~~~text الناتج (PowerShell 5.1، الجزء التاني)
.\AppData .\PcTool .\tmp
Cannot find the type for custom attribute 'ArgumentCompletions'. Make sure that the assembly that contains this type is loaded.
~~~

**في 5.1** الـ attribute ده مش موجود أصلًا (اتضاف في 6). فالـ Tab رجع للسلوك العادي واقترح أسامي الفولدرات اللي جنبك، ولما ناديت الدالة وقعت بالرسالة دي. يعني الدالة نفسها بقت مش شغالة، مش الاقتراح بس. لو أداتك لازم تشتغل على 5.1، [[Register-ArgumentCompleter]] هو الطريق.

**[[-like "$word*"]]** بيخلي الاقتراح يتفلتر باللي اليوزر كتبه (ومش حساس لحالة الحروف). و [[Sort-Object -Unique]] لأن الـ Tab بيعرض الاقتراحات بالترتيب اللي رجعت بيه.

**الـ completer بيتنفّذ مع كل Tab**: هنا بينادي [[Get-Service]] كل مرة، ده سريع. لكن لو هتجيب حاجة من الشبكة أو ملف كبير، خزّنها في متغير جوه الموديول.` },
            { lvl: 'تحدي', t: R`خلي الاقتراحات تعتمد على parameter تاني: لو [[-Kind restart]] اقترح ١ و ٢ و ٥ دقايق، ولو [[off]] اقترح القايمة الكبيرة. الـ scriptblock بياخد parameter خامس اسمه [[$fakeBoundParameters]] فيه اللي اليوزر كتبه لحد دلوقتي.`, done: R`[[TabExpansion2]] على [[Set-PcSchedule restart -In ]] بيرجّع [[1]] و [[2]] و [[5]]، وعلى [[Set-PcSchedule off -In ]] بيرجّع ٥ و ١٥ و ٣٠ و ٦٠ و ١٢٠، ولو [[-Kind]] لسه مكتوبش بيرجّع القايمة الكبيرة من غير error.`, sol: R`~~~powershell
Register-ArgumentCompleter -CommandName Set-PcSchedule -ParameterName In -ScriptBlock {
    param($cmd, $param, $word, $ast, $fakeBoundParameters)
    $list = if ($fakeBoundParameters['Kind'] -eq 'restart') { 1, 2, 5 } else { 5, 15, 30, 60, 120 }
    $list | Where-Object { "$_".StartsWith($word) } |
        ForEach-Object { [System.Management.Automation.CompletionResult]::new("$_", "$_ دقيقة", 'ParameterValue', "بعد $_ دقيقة") }
}
foreach ($s in 'Set-PcSchedule restart -In ', 'Set-PcSchedule off -In ', 'Set-PcSchedule -In ', 'Set-PcSchedule -Kind restart -In ') {
    "{0,-36} -> {1}" -f $s, ((TabExpansion2 $s $s.Length).CompletionMatches.CompletionText -join ' ')
}
~~~

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1)
Set-PcSchedule restart -In           -> 1 2 5
Set-PcSchedule off -In               -> 5 15 30 60 120
Set-PcSchedule -In                   -> 5 15 30 60 120
Set-PcSchedule -Kind restart -In     -> 1 2 5
~~~

**[[$fakeBoundParameters]]** hashtable فيه الـ parameters اللي PowerShell قدر يفهمها من السطر لحد دلوقتي. «fake» لأن الأمر لسه متنفّذش، PowerShell بيحاول يربط اللي اتكتب بالـ parameters من غير ما يشغّل حاجة.

**[[restart]] من غير [[-Kind]]** اتفهمت برضه (السطر الأول)، لأن [[-Kind]] عليه [[Position = 0]]، فأول قيمة من غير اسم بتروحله. والسطر الرابع بالاسم صريح ونفس النتيجة.

**لو [[-Kind]] مش مكتوب**، [[$fakeBoundParameters['Kind']]] بيرجّع [[$null]]، والمقارنة بـ [[restart]] بتبقى False، فبنروح للقايمة الكبيرة من غير error. اكتب الشرط دايمًا بحيث الحالة الناقصة تروح لاختيار معقول.

**[[$ast]]** (الرابع) فيه السطر كله متحلل. مش محتاجينه هنا، بس لازم نكتبه عشان الخامس ييجي في مكانه: الـ parameters بتتوزع بالترتيب مش بالاسم.` },
          ],
          flag: "script",
          deep: {
            why: R`[[ValidateSet]] بتحل نص المشكلة: قايمة مقفولة. لكن أغلب القيم مش مقفولة — رقم، أو اسم ملف، أو اسم خدمة. الـ completer بيدّي اقتراح من غير ما يمنع، وبيقدر يقرا الواقع وقت الكتابة.`,
            how: R`لما تدوس Tab، PowerShell بينادي [[TabExpansion2]]، اللي بيحلّل السطر ويعرف انت واقف فين. لو انت في قيمة parameter وفيه completer مسجّل للأمر ده والـ parameter ده، بيشغّل الـ scriptblock بتاعك **في جلستك** ويستنى الناتج.

الـ scriptblock بياخد ٥ parameters بالترتيب: [[$commandName]] و [[$parameterName]] و [[$wordToComplete]] و [[$commandAst]] و [[$fakeBoundParameters]]. التلاتة الأولى اللي بتستخدمهم عادة. والأخير مفيد أوي: فيه الـ parameters اللي اليوزر كتبها بالفعل، فتقدر تخلي اقتراحاتك تتغيّر حسبها.

[[CompletionResult]] بياخد ٤ حاجات: [[completionText]] (اللي هيتحط في السطر)، و [[listItemText]] (اللي بيبان في القايمة لما تدوس Ctrl+Space)، و [[resultType]] ([[ParameterValue]] أو [[Command]] أو [[ProviderItem]]...)، و [[toolTip]].

والفلترة بـ [[StartsWith($word)]] مسؤوليتك انت. PowerShell بيديك اللي اتكتب وبيستنى منك ترجّع المناسب؛ مش بيفلتر بعدك.

وفيه طريقة تانية أقصر لو الاقتراحات جوه نفس الدالة: [[[ArgumentCompleter({...})]]] كـ attribute فوق الـ parameter مباشرة. الفرق إن [[Register-ArgumentCompleter]] تنفع تسجّلها لأوامر **مش بتاعتك** كمان، حتى أوامر النظام.

ولازم يتسجّل جوه الموديول، عشان يتسجّل أول ما الموديول يتحمّل.`,
            when: R`أي parameter قيمته مش مقفولة بس ليها قيم شائعة أو مصدر تقدر تقراه: أسماء ملفات، أو فروع git، أو خدمات، أو أرقام متكررة.`,
            mistakes: R`تنسى الفلترة بـ [[$word]]، فتلاقي الاقتراحات مش بتتقلّل وانت بتكتب. أو تكتب [[-ParameterName -In]] بشرطة — الاسم من غير شرطة. أو تحط كود بطيء جوه (نداء شبكة)، فالـ Tab يعلّق. أو تسجّله بره الموديول فميشتغلش غير في الجلسة اللي سجّلته فيها.`
          },
          teach: R`## [[ValidateSet]] ولا completer؟

| | [[ValidateSet]] | [[Register-ArgumentCompleter]] |
|---|---|---|
| القايمة | مقفولة: غيرها يترفض | مفتوحة: اقتراح بس |
| بتتحسب | مرة واحدة، ثابتة | كل مرة تدوس Tab |
| مصدرها | مكتوبة في الكود | أي حاجة: ملف، أمر، شبكة |
| الـ Tab | شغال مجانًا | محتاج تكتبه |

في أداتنا الاتنين موجودين: [[-Kind]] مقفول ([[off]] أو [[restart]])، و [[-In]] مفتوح (أي رقم من ٠ لـ ١٠٠٨٠) بس ليه أرقام شائعة.

---

## ١. الشكل

~~~powershell في آخر PcTool.psm1
Register-ArgumentCompleter -CommandName Set-PcSchedule -ParameterName In -ScriptBlock {
    param($cmd, $param, $word)
    5, 15, 30, 60, 120 |
        Where-Object { "$_".StartsWith($word) } |
        ForEach-Object {
            [System.Management.Automation.CompletionResult]::new(
                "$_", "$_ دقيقة", 'ParameterValue', "بعد $_ دقيقة")
        }
}
~~~

تلات حاجات تلاحظها:

- [[-ParameterName In]] **من غير شرطة**.
- [[$word]] هو اللي اليوزر كتبه لحد دلوقتي، و**انت** اللي بتفلتر بيه.
- [[CompletionResult]] بياخد ٤: اللي هيتكتب، واللي هيبان، والنوع، والتلميح.

---

## ٢. جرّبته فعلًا

عشان أجرّب من غير ما أضغط Tab بإيدي، ناديت [[TabExpansion2]] — ده الأمر اللي PowerShell نفسه بيناديه:

~~~powershell PowerShell 7.7
$line = "Set-PcSchedule off -In "
$r = TabExpansion2 -inputScript $line -cursorColumn $line.Length
$r.CompletionMatches | Format-Table -AutoSize CompletionText, ListItemText, ToolTip
~~~

~~~text الناتج (اتشغّل فعلًا، ونفسه في 5.1)
CompletionText ListItemText ToolTip
-------------- ------------ -------
5              5 دقيقة      بعد 5 دقيقة
15             15 دقيقة     بعد 15 دقيقة
30             30 دقيقة     بعد 30 دقيقة
60             60 دقيقة     بعد 60 دقيقة
120            120 دقيقة    بعد 120 دقيقة
~~~

ولما كتبت [[1]] قبل ما أدوس Tab:

~~~text Set-PcSchedule off -In 1  (اتشغّل فعلًا)
15  120
~~~

دي الفلترة بـ [[$word]] شغالة: [[5]] و [[30]] و [[60]] اختفوا لأنهم مش بيبدأوا بـ [[1]].

---

## ٣. و [[-Kind]] شغال مجانًا

~~~text Set-PcSchedule   (اتشغّل فعلًا)
off  restart
~~~

دي من [[ValidateSet]] نفسها. مكتبتش ولا سطر عشانها.

---

## ٤. الاقتراح الحي

أقوى حاجة في الـ completer إن الكود بيشتغل **وقت ما تدوس Tab**، يعني يقدر يبص على الواقع:

~~~powershell أمثلة
# أسماء الخدمات الشغالة دلوقتي
(Get-Service | Where-Object Status -eq 'Running').Name

# فروع git في المشروع اللي انت فيه
git branch --format='%(refname:short)'

# أسماء من ملف
Get-Content .\servers.txt
~~~

> خلي الكود **سريع**. لو حطيت نداء شبكة جواه، الـ Tab هيعلّق كل مرة. اقرا من ملف أو من كاش.

---

## ٥. الـ parameters الخمسة

الـ scriptblock بياخد ٥ بالترتيب:

| # | الاسم | فيه إيه |
|---|---|---|
| ١ | [[$commandName]] | اسم الأمر |
| ٢ | [[$parameterName]] | الـ parameter اللي بيتكمّل |
| ٣ | [[$wordToComplete]] | اللي اليوزر كتبه لحد دلوقتي |
| ٤ | [[$commandAst]] | السطر كله محلّل |
| ٥ | [[$fakeBoundParameters]] | الـ parameters اللي اتكتبت بالفعل |

الخامس بيخليك تعمل اقتراح **بيعتمد على اللي قبله**: لو اليوزر كتب [[-Kind restart]]، تقترح أرقام أقصر.

---

## الخلاصة

- [[ValidateSet]] للقيم المقفولة، والـ completer للمفتوحة.
- [[-ParameterName]] من غير شرطة.
- فلتر بـ [[$word]] بنفسك — محدش هيفلتر بعدك.
- سجّله جوه الـ [[.psm1]] عشان يتسجّل مع الموديول.
- خلي الكود سريع: الـ Tab بيستناه.`,
          sol: R`الطريقة اللي تجرّب بيها الإكمال من غير ما تضغط Tab بإيدك — مفيدة في الاختبارات. [[TabExpansion2]] هو نفس الأمر اللي PowerShell بيناديه لما تدوس Tab.`,
          solCode: R`Import-Module .\PcTool\PcTool.psm1 -Force
$line = "Set-PcSchedule off -In "
$r = TabExpansion2 -inputScript $line -cursorColumn $line.Length
$r.CompletionMatches | Format-Table -AutoSize CompletionText, ListItemText, ToolTip

# الناتج (اتشغّل فعلًا على PowerShell 7.7، ونفسه في 5.1):
# CompletionText ListItemText ToolTip
# -------------- ------------ -------
# 5              5 دقيقة      بعد 5 دقيقة
# 15             15 دقيقة     بعد 15 دقيقة
# 30             30 دقيقة     بعد 30 دقيقة
# 60             60 دقيقة     بعد 60 دقيقة
# 120            120 دقيقة    بعد 120 دقيقة
# 120            120 دقيقة`
        },

        {
          cmd: "مشروع ٣ — سطّبه وخليه يتحمّل لوحده",
          pre: ["ps/مشروع ٣ — إكمال تلقائي لقيمك", "ps/$PROFILE", "ps/-WhatIf و -Confirm"],
          ref: [
            { t: "Microsoft Learn: about_PSModulePath", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_psmodulepath" },
            { t: "Microsoft Learn: Import-Module", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/import-module" },
            { t: "Microsoft Learn: Get-Module", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-module" },
            { t: "Microsoft Learn: about_Preference_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_preference_variables" },
            { t: "Microsoft Learn: Compress-Archive", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.archive/compress-archive" },
          ],
          title: "PSModulePath: حطّه مرة، يشتغل في أي نافذة",
          learn: R`تحط الموديول في المكان اللي PowerShell بيدوّر فيه، فيتحمّل لوحده أول نداء.`,
          out: R`تفتح نافذة جديدة وتكتب [[Get-PcSchedule]] على طول.`,
          use: {
            prog: R`ده الـ [[node_modules]] / [[site-packages]] بتاع PowerShell: مسارات بحث متفق عليها، والاستيراد بيحصل لوحده. وفهم مسار البحث هو اللي بيخليك تفك «الأمر ده مش موجود».`,
            net: R`على سيرفر، الأدوات بتتحط في المسار على مستوى الجهاز، فأي حساب وأي مهمة مجدولة بتلاقيها.`,
            cs: R`الـ dynamic loading: الكود مبيتحملش لحد ما يتطلب. ده نفس الـ lazy loading في أي نظام، وبيقايض وقت الفتح بوقت أول نداء.`,
          },
          desc: R`لحد دلوقتي بتكتب [[Import-Module .\PcTool\PcTool.psd1]]. ده شغال، بس لسه محتاج مسار.

PowerShell بيدوّر على الموديولات في مسارات محددة، مكتوبة في [[$env:PSModulePath]]. لو حطيت الموديول في واحد منهم، هيتحمّل **لوحده** أول ما تنادي أي أمر منه — من غير [[Import-Module]] خالص. الحاجة دي اسمها autoloading.

وفيه شرط واحد مهم: **اسم الفولدر لازم يطابق اسم الموديول**. يعني [[PcTool\PcTool.psd1]]، مش [[tools\PcTool.psd1]]. لو خالفته، [[Import-Module PcTool]] مش هيلاقيه.

والمسارات الافتراضية في PowerShell 7 على ويندوز تلاتة:

[[Documents\PowerShell\Modules]] — ليك انت بس، جوه فولدر Documents بتاعك. ده اللي تستخدمه.
[[$env:ProgramFiles\PowerShell\Modules]] — لكل اليوزرز، ومحتاج صلاحيات admin.
مسار PowerShell نفسه — للموديولات اللي جاية مع النظام. **متحطش فيه حاجة**.

وخلي بالك: فولدر Documents مش دايمًا [[$HOME\Documents]]. لو ويندوز بيزامنه مع OneDrive (أو الشركة نقلته)، PowerShell بيحط في [[PSModulePath]] المسار الحقيقي زي [[C:\Users\student\OneDrive\Documents\PowerShell\Modules]]، ولو نسخت في [[$HOME\Documents]] الـ autoloading مش هيلاقيه. عشان كده بناخد مكان Documents من ويندوز نفسه بـ [[[Environment]::GetFolderPath('MyDocuments')]].

وللتجربة من غير ما تنقل حاجة، تقدر تزوّد فولدر للمسار **للجلسة الحالية بس**: ده بيختفي أول ما تقفل النافذة، فمفيد وانت بتطوّر.`,
          example: R`# للتجربة: زوّد فولدر المعمل للمسار، في الجلسة دي بس
$env:PSModulePath = "$HOME\lab" + [IO.Path]::PathSeparator + $env:PSModulePath

Get-Module -ListAvailable PcTool

# من غير أي Import: نادي الأمر على طول
Get-PcSchedule
Get-Module PcTool

# وللتسطيب الدائم (لما تخلص تطوير)
$docs = [Environment]::GetFolderPath('MyDocuments')
$dest = Join-Path $docs 'PowerShell\Modules\PcTool'
New-Item -ItemType Directory $dest -Force
Copy-Item "$HOME\lab\PcTool\*" $dest -Recurse -Force`,
          lines: [
            R`بنزوّد فولدر المعمل **قدام** [[$env:PSModulePath]]، فـ PowerShell يدوّر فيه الأول ويلاقي نسختك قبل أي نسخة متسطّبة. الفاصل بين المسارات [[;]] في ويندوز و [[:]] في لينكس وماك، و [[PathSeparator]] بتجيب الصح. والتعديل ده للجلسة دي بس، وبيضيع لما تقفل النافذة.`,
            R`بيدوّر في كل فولدرات [[PSModulePath]] على موديول اسمه [[PcTool]] ويعرضه من غير ما يحمّله. لو مطلعش حاجة، يبقى اسم الفولدر مش زي اسم الـ [[.psd1]]، أو الفولدر الأب مش في المسار.`,
            R`بننادي الأمر من غير [[Import-Module]]. ده الـ autoloading: PowerShell ملقاش الأمر في الجلسة، فدوّر في الموديولات اللي في [[PSModulePath]] ولقاه في [[FunctionsToExport]] بتاع [[PcTool]] وحمّله لوحده.`,
            R`من غير [[-ListAvailable]] بيعرض الموديولات المحمّلة فعلًا بس. ظهور [[PcTool]] هنا بيأكد إن النداء اللي فات هو اللي حمّله.`,
            R`بنسأل ويندوز فين فولدر Documents الحقيقي. [[GetFolderPath('MyDocuments')]] بترجّع المسار اللي PowerShell نفسه بيبني منه مسار الموديولات بتاعك، فلو Documents متزامن مع OneDrive أو متنقل، هتاخد [[...\OneDrive\Documents]] الصح بدل [[$HOME\Documents]] اللي ساعتها مش في [[PSModulePath]].`,
            R`مكان التسطيب الدائم لليوزر في PowerShell 7: [[Join-Path]] بتلزق [[PowerShell\Modules\PcTool]] في آخر Documents بالفاصل الصح. والفولدر الأخير لازم اسمه [[PcTool]] زي الموديول. في 5.1 الفولدر اسمه [[WindowsPowerShell\Modules]] بدل [[PowerShell\Modules]]. ولو عايز تتأكد، أول مسار في [[$env:PSModulePath -split ';']] في نافذة جديدة هو نفس المكان ده.`,
            R`بيعمل الفولدر، و [[-Force]] بتعمل أي فولدر ناقص في السكة ([[PowerShell]] و [[Modules]]) ومبترميش error لو الفولدر موجود. هيطبع الفولدر كـ object، ولو مش عايزه زوّد [[| Out-Null]].`,
            R`[[\*]] بتنسخ اللي جوه [[PcTool]] مش الفولدر نفسه، فمتطلعش [[PcTool\PcTool]]. [[-Recurse]] بتاخد الفولدرات اللي جوه، و [[-Force]] بتكتب فوق النسخة القديمة لما تحدّث. بعدها افتح نافذة جديدة وجرّب [[Get-PcSchedule]] من غير أي تعديل للمسار.`
          ],
          try: R`زوّد المسار وجرّب [[Get-Module -ListAvailable PcTool]]. وبعدين **اقفل النافذة وافتح واحدة جديدة** وجرّب [[Get-PcSchedule]] — المفروض متشتغلش، لأن تعديل [[$env:PSModulePath]] بيضيع. وبعدين سطّبه في [[Documents\PowerShell\Modules]] (جوه المسار اللي بيرجّعه [[GetFolderPath('MyDocuments')]]) وجرّب تاني من نافذة جديدة.`,
          practice: [
            { lvl: 'سريع', t: R`اطبع [[$env:PSModulePath -split ';']] في [[pwsh]]، وبعدين في [[powershell]] (5.1) من نافذة جديدة، وقارن.`, done: R`في 7 أول مسار بيخلص بـ [[Documents\PowerShell\Modules]]، وفي 5.1 بـ [[Documents\WindowsPowerShell\Modules]]. و 7 بيشوف مسارات 5.1 كمان، لكن 5.1 مبيشوفش مسارات 7: يعني موديول في فولدر 7 مش هيتلاقي من [[powershell.exe]].`, sol: R`~~~powershell
$env:PSModulePath -split ';'
~~~

شغّله في [[pwsh]]، وبعدين افتح [[powershell]] من قايمة ابدأ (مش من جوه [[pwsh]]) وشغّله تاني:

~~~text الناتج (PowerShell 7.7)
C:\Users\student\OneDrive\Documents\PowerShell\Modules
C:\Program Files\PowerShell\Modules
c:\program files\windowsapps\microsoft.powershell_7.7.1.0_x64__8wekyb3d8bbwe\Modules
C:\Program Files\WindowsPowerShell\Modules
C:\WINDOWS\system32\WindowsPowerShell\v1.0\Modules
~~~

~~~text الناتج (PowerShell 5.1)
C:\Users\student\OneDrive\Documents\WindowsPowerShell\Modules
C:\Program Files\WindowsPowerShell\Modules
C:\WINDOWS\system32\WindowsPowerShell\v1.0\Modules
~~~

**أول سطر = فولدرك انت**. هنا الـ Documents جوه [[OneDrive]] لأن OneDrive واخد فولدر المستندات على الجهاز ده؛ عندك ممكن يبقى [[C:\Users\<اسمك>\Documents\...]] على طول. عشان كده في السكربتات استخدم [[[Environment]::GetFolderPath('MyDocuments')]] بدل ما تكتب المسار.

**7 بيشوف مسارات 5.1** (آخر سطرين عنده هما نفس مسارات 5.1 السيستم)، فموديول متسطّب لـ 5.1 في [[Program Files\WindowsPowerShell\Modules]] بيتلاقي من 7. **و 5.1 مبيشوفش أي مسار فيه [[PowerShell\Modules]]**: موديولك لو في فولدر 7 مش هيتلاقي من [[powershell.exe]] خالص.

**ليه «نافذة جديدة»؟** لو فتحت [[powershell]] من جوه [[pwsh]]، هياخد [[PSModulePath]] بتاع 7 بالوراثة ويزوّد عليه، فهتشوف خليط ومش هتفهم. (جربناه: ناتج 5.1 اللي فوق جه من [[powershell.exe]] اتفتح بالـ [[PSModulePath]] بتاع السيستم بس، زي قايمة ابدأ.)` },
            { lvl: 'تطبيق', t: R`غيّر اسم فولدر الموديول في المعمل من [[PcTool]] لـ [[tools]] وجرّب [[Import-Module PcTool]] بعد ما تزوّد المعمل لـ [[PSModulePath]]. وبعدين رجّع الاسم وجرّب [[$PSModuleAutoLoadingPreference = 'None']] وانده [[Get-PcSchedule]].`, done: R`باسم [[tools]] الـ error بيبقى [[Modules_ModuleNotFound]]، وبالاسم الصح بيتحمّل. ومع [[None]] نفس الأمر بيرمي [[CommandNotFoundException]] رغم إن الموديول في المسار، ولما ترجّعها [[All]] بيشتغل لوحده: كده انت شفت الـ autoloading بيشتغل وبيتقفل.`, sol: R`~~~powershell
New-Item -ItemType Directory .\mods -Force | Out-Null
Copy-Item .\PcTool .\mods\tools -Recurse
$env:PSModulePath = "$PWD\mods" + [IO.Path]::PathSeparator + $env:PSModulePath

try { Import-Module PcTool -ErrorAction Stop } catch { $_.FullyQualifiedErrorId; $_.Exception.Message }
Rename-Item .\mods\tools PcTool
Import-Module PcTool; (Get-Module PcTool).Name
Remove-Module PcTool

$PSModuleAutoLoadingPreference = 'None'
try { Get-PcSchedule -ErrorAction Stop; 'اشتغل' } catch { $_.FullyQualifiedErrorId }
$PSModuleAutoLoadingPreference = 'All'
Get-PcSchedule; 'اشتغل، والموديول اتحمّل: ' + [bool](Get-Module PcTool)
~~~

~~~text الناتج (PowerShell 7.7)
Modules_ModuleNotFound,Microsoft.PowerShell.Commands.ImportModuleCommand
The specified module 'PcTool' was not loaded because no valid module file was found in any module directory.
PcTool
CommandNotFoundException
اشتغل، والموديول اتحمّل: True
~~~

**باسم [[tools]]**: PowerShell بيدوّر في كل فولدر في [[PSModulePath]] على فولدر **اسمه** [[PcTool]] جواه [[PcTool.psd1]] أو [[PcTool.psm1]]. الملف موجود بس جوه فولدر اسمه غلط، فمش شايفه.

**[[[IO.Path]::PathSeparator]]** هو [[;]] على Windows و [[:]] على Linux/macOS، فالسطر يشتغل في الاتنين.

**مع [[None]]** الأمر مرماش «الموديول مش لاقيه»، رمى «الأمر مش معروف»، رغم إن الموديول في المسار. ده لأن الـ autoloading هو اللي بيدوّر على الأمر في الموديولات اللي مش محمّلة، وانت قفلته. ومع [[All]] (الافتراضي) [[Get-PcSchedule]] حمّل الموديول لوحده ([[True]])، ومطبعش حاجة لأن مفيش معاد.

**في 5.1** باسم [[tools]] نفس الـ [[Modules_ModuleNotFound]]، لكن بالاسم الصح [[Import-Module]] وقع بـ «requires a minimum Windows PowerShell version of '7.0'» لأن الـ manifest مكتوب لـ 7، والـ autoload بعدها قال [[CouldNotAutoloadMatchingModule]] و [[False]]: لقى الأمر في الموديول بس مقدرش يحمّله.` },
            { lvl: 'تحدي', t: R`اكتب [[Install-PcTool.ps1]] بياخد [[-Destination]] (الافتراضي جوه [[GetFolderPath('MyDocuments')]])، وبينسخ لفولدر باسم النسخة ([[PcTool\1.0.0]]) من الـ psd1، وبيدعم [[-WhatIf]]، وبيتأكد في الآخر من نافذة جديدة. جرّبه الأول بـ [[-Destination]] على فولدر مؤقت.`, done: R`[[-WhatIf]] بيطبع اللي هيتنسخ ومبيعملش ولا فولدر. والتشغيل التاني بيدّي نفس النتيجة من غير error. و [[pwsh -NoProfile -Command "Get-PcSchedule; (Get-Module PcTool).Version.ToString()"]] بيشتغل من غير [[Import-Module]] ويطبع النسخة اللي في الـ manifest.`, sol: R`~~~powershell
# Install-PcTool.ps1
[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$Source = (Join-Path $PSScriptRoot 'PcTool'),
    [string]$Destination
)
$ErrorActionPreference = 'Stop'
if (-not $Destination) {
    $sub = if ($PSVersionTable.PSVersion.Major -ge 6) { 'PowerShell\Modules' } else { 'WindowsPowerShell\Modules' }
    $Destination = Join-Path ([Environment]::GetFolderPath('MyDocuments')) $sub
}
$psd1 = Join-Path $Source 'PcTool.psd1'
if (-not (Test-Path $psd1)) { throw "مفيش manifest في $Source" }
$ver = (Import-PowerShellDataFile $psd1).ModuleVersion
$target = Join-Path $Destination "PcTool\$ver"

if ($PSCmdlet.ShouldProcess($target, "Install PcTool $ver")) {
    New-Item -ItemType Directory $target -Force -WhatIf:$false -Confirm:$false | Out-Null
    Copy-Item (Join-Path $Source '*') $target -Recurse -Force -WhatIf:$false -Confirm:$false
    $exe = (Get-Process -Id $PID).Path
    $path = $Destination + [IO.Path]::PathSeparator + $env:PSModulePath
    $check = & $exe -NoProfile -Command "$__bt$env:PSModulePath = '$path'; (Get-Module -ListAvailable PcTool | Where-Object Version -eq '$ver') -ne $__bt$null"
    [pscustomobject]@{ Version = $ver; Path = $target; FoundInNewSession = ($check -eq 'True') }
}
~~~

التجربة على فولدر مؤقت الأول:

~~~powershell
$dest = Join-Path $PWD 'mods'
.\Install-PcTool.ps1 -WhatIf
.\Install-PcTool.ps1 -Destination $dest -WhatIf
'فولدر اتعمل؟ ' + (Test-Path $dest)
.\Install-PcTool.ps1 -Destination $dest | ForEach-Object { "Version=$($_.Version)  FoundInNewSession=$($_.FoundInNewSession)"; $_.Path }
.\Install-PcTool.ps1 -Destination $dest | ForEach-Object { "Version=$($_.Version)  FoundInNewSession=$($_.FoundInNewSession)"; $_.Path }
$env:PSModulePath = $dest + [IO.Path]::PathSeparator + $env:PSModulePath
pwsh -NoProfile -Command "Get-PcSchedule; 'بعد Get-PcSchedule: ' + (Get-Module PcTool).Version.ToString()"
~~~

~~~text الناتج (PowerShell 7.7)
What if: Performing the operation "Install PcTool 1.0.0" on target "C:\Users\student\OneDrive\Documents\PowerShell\Modules\PcTool\1.0.0".
What if: Performing the operation "Install PcTool 1.0.0" on target "C:\Users\student\lab\mods\PcTool\1.0.0".
فولدر اتعمل؟ False
Version=1.0.0  FoundInNewSession=True
C:\Users\student\lab\mods\PcTool\1.0.0
Version=1.0.0  FoundInNewSession=True
C:\Users\student\lab\mods\PcTool\1.0.0
بعد Get-PcSchedule: 1.0.0
~~~

**[[-WhatIf]] مكتبش حاجة**: [[SupportsShouldProcess]] بيدّي السكربت [[-WhatIf]]، و [[ShouldProcess]] بيرجّع False ويطبع سطر «What if». وأول سطر وراك المكان الحقيقي اللي كان هيتسطّب فيه، من غير ما تلمسه.

**[[-WhatIf:$false]] على [[New-Item]] و [[Copy-Item]]**: جوه الـ [[if]] احنا خلاص قررنا ننفّذ، فبنقول للأوامر دي متورثش [[-WhatIf]] ولا تسأل تاني.

**التشغيل التاني نفس النتيجة**: [[New-Item -Force]] مبيشتكيش لو الفولدر موجود، و [[Copy-Item -Force]] بيكتب فوق الملفات. ده اللي بيخلي السكربت ينفع يتشغّل مرة تانية لما تعدّل الموديول وانت لسه على نفس النسخة.

**التأكد من نافذة جديدة** بيثبت إن الموديول اتلاقي من المسار، مش لأنه محمّل في جلستك. والسطر الأخير بيثبت إن [[Get-PcSchedule]] حمّلته لوحده من غير [[Import-Module]].

**في 5.1** المسار الافتراضي بقى [[...\Documents\WindowsPowerShell\Modules\PcTool\1.0.0]]، لكن [[FoundInNewSession]] طلع [[False]]، والنافذة الجديدة وقعت بـ [[CouldNotAutoloadMatchingModule]]، لأن 5.1 بيقرا manifest فيه [[PowerShellVersion = '7.0']] على إنه [[PcTool 0.0]] من نوع [[Manifest]] (هتشوف ده في ناتج 5.1 في الدرس)، فمفيش نسخة [[1.0.0]] يلاقيها ولا موديول يقدر يحمّله. السكربت هنا عمل شغله صح: قالك إن التسطيب مش شغال بدل ما يقول «تمام».` },
          ],
          flag: "script",
          deep: {
            why: R`الأداة اللي محتاجة مسار مش أداة، دي ملف. أول ما تتسطّب، بتبقى جزء من النظام بتاعك: بتتكتب باسمها، والـ Tab بيكمّلها، و [[Get-Help]] بتشتغل عليها، وأي سكربت تاني يقدر يناديها.`,
            how: R`[[$env:PSModulePath]] قايمة مسارات مفصولة بـ [[;]] على ويندوز. PowerShell بيفحصها بالترتيب، فاللي قدام بيكسب.

الـ autoloading بيشتغل كده: أول نافذة، PowerShell بيعمل فهرس من الـ manifests في المسارات دي — **اسم كل أمر → أنهي موديول**. لما تكتب أمر مش موجود في جلستك، بيبص في الفهرس، ولو لقاه بيحمّل الموديول ويشغّل الأمر. وعشان كده [[FunctionsToExport]] الصريحة مهمة (درس ٣): من غيرها الفهرس مبيتعملش والموديول بيتحمّل كله.

الـ autoloading بيشتغل مع: نداء الأمر، و [[Get-Command]]، و [[Get-Help]]. وبيتقفل بـ [[$PSModuleAutoloadingPreference = 'None']].

ونسخ متعددة: لو حطيت [[PcTool\1.0.0\PcTool.psd1]] و [[PcTool\1.1.0\PcTool.psd1]]، PowerShell بياخد الأحدث افتراضيًا، وتقدر تطلب نسخة بـ [[Import-Module PcTool -RequiredVersion 1.0.0]].

وانت بتطوّر، [[Import-Module -Force]] ضرورية: PowerShell بيحمّل الموديول مرة واحدة في الجلسة، فتعديلك مش هيبان. أو [[Remove-Module PcTool]] وبعدين نادي الأمر تاني.

و PowerShell 5.1 ليه مسار تاني ([[Documents\WindowsPowerShell\Modules]]). و 7 بيشوف مسارات 5.1 بتاعة السيستم، لكن 5.1 مبيشوفش أي مسار بتاع 7.

ومسار اليوزر نفسه مش ثابت: PowerShell بيبنيه من فولدر Documents اللي ويندوز بيقول عليه، مش من [[$HOME\Documents]]. لو Documents متزامن مع OneDrive، أول مسار في [[PSModulePath]] بيبقى [[...\OneDrive\Documents\PowerShell\Modules]]، وأي موديول في [[$HOME\Documents\PowerShell\Modules]] مبيتلاقاش. عشان كده بنبني مكان التسطيب من [[[Environment]::GetFolderPath('MyDocuments')]].`,
            when: R`أول ما تخلص تطوير وتبقى هتستخدم الأداة فعلًا. وقبل كده، زوّد المسار للجلسة بس.`,
            mistakes: R`اسم الفولدر مش زي اسم الموديول، فمش بيتلاقى أبدًا. أو تعدّل [[$env:PSModulePath]] وتستنى إنه يفضل بعد ما تقفل النافذة. أو تعدّل الموديول وتنسى [[-Force]] وتفضل تستغرب إن التعديل مش ظاهر. أو تحطه في فولدر PowerShell نفسه فيضيع مع أول تحديث. أو تحطه في [[WindowsPowerShell\Modules]] وانت شغال على نسخة 7. أو تكتب [[$HOME\Documents]] بإيدك و Documents عندك متزامن مع OneDrive، فتنسخ في فولدر PowerShell مش بيدوّر فيه.`
          },
          teach: R`## الفكرة في سطر

حط الموديول في فولدر PowerShell بيدوّر فيه، وبنفس اسم الموديول — وهو هيتحمّل لوحده.

---

## ١. المسارات

~~~powershell PowerShell 7.7
$env:PSModulePath -split [IO.Path]::PathSeparator
~~~

~~~text الناتج (اتشغّل فعلًا في نافذة جديدة)
C:\Users\student\OneDrive\Documents\PowerShell\Modules
C:\Program Files\PowerShell\Modules
c:\program files\windowsapps\microsoft.powershell_7.7.1.0_x64__8wekyb3d8bbwe\Modules
C:\Program Files\WindowsPowerShell\Modules
C:\WINDOWS\system32\WindowsPowerShell\v1.0\Modules
~~~

التالت ده مكان PowerShell نفسه (هنا متسطّب من Microsoft Store فجوه [[windowsapps]]). وآخر سطرين مسارات 5.1، و 7 بيدوّر فيهم برضه. يعني هتلاقي تلاتة مهمين:

| المسار | لمين | تحط فيه؟ |
|---|---|---|
| [[Documents\PowerShell\Modules]] (جوه Documents بتاعك) | ليك انت | **أيوه** |
| [[$env:ProgramFiles\PowerShell\Modules]] | لكل اليوزرز (محتاج admin) | على سيرفر |
| مسار PowerShell نفسه | موديولات النظام | **لأ** — بيتمسح مع التحديث |

> نسخة 5.1 بتستخدم [[Documents\WindowsPowerShell\Modules]]، وقايمتها فيها ٣ مسارات بس (بتاعك + آخر اتنين فوق). يعني 5.1 مبيشوفش أي موديول في فولدرات 7.

### Documents مش دايمًا [[$HOME\Documents]]

لو ويندوز بيزامن Documents مع OneDrive، أو الشركة نقلته لمكان تاني، أول سطر في الناتج اللي فوق بيبقى حاجة زي:

~~~text
C:\Users\student\OneDrive\Documents\PowerShell\Modules
~~~

وساعتها [[$HOME\Documents\PowerShell\Modules]] **مش في القايمة**، وأي موديول تحطه هناك الـ autoloading مش هيشوفه. المكان الصح بتسأل عليه ويندوز:

~~~powershell
[Environment]::GetFolderPath('MyDocuments')
~~~

ده نفس الفولدر اللي PowerShell بيبني منه مسار الموديولات بتاعك، فاللي هتبنيه منه هيبقى في [[PSModulePath]] على طول.

---

## ٢. الشرط اللي بيوقّع الناس

~~~text الشكل الصح
Modules\
  PcTool\              <-- اسم الفولدر = اسم الموديول
    PcTool.psd1
    PcTool.psm1
~~~

~~~text مش هيتلاقى
Modules\
  tools\
    PcTool.psd1
~~~

لو اسم الفولدر مش زي اسم الموديول، [[Import-Module PcTool]] مش هيلاقيه مهما عملت.

---

## ٣. للتجربة: زوّد المسار للجلسة بس

~~~powershell PowerShell 7.7 (واقف في فولدر المعمل، والموديول في lab2\PcTool)
$env:PSModulePath = "$PWD\lab2" + [IO.Path]::PathSeparator + $env:PSModulePath
Get-Module -ListAvailable PcTool | ForEach-Object { "{0} {1} {2}" -f $_.Name, $_.Version, $_.ModuleType; $_.Path }
~~~

~~~text الناتج (اتشغّل فعلًا)
PcTool 1.0.0 Script
C:\Users\student\lab\lab2\PcTool\PcTool.psd1
~~~

(طبعناه بـ [[-f]] بدل الجدول عشان الجدول بيقص المسار الطويل بـ [[…]].) وفي 5.1 نفس الأمر طلّع [[PcTool 0.0 Manifest]]: الـ manifest فيه [[PowerShellVersion = '7.0']]، فـ 5.1 شايف الملف بس مش قادر يقرا نسخته ولا يحمّله.

> ده **للجلسة الحالية بس**، وبيضيع أول ما تقفل النافذة. وده بالظبط اللي انت عايزه وانت بتطوّر.

---

## ٤. الـ autoloading شغّال

جرّبت من غير أي [[Import-Module]]:

~~~powershell PowerShell 7.7
'محمّل؟ ' + [bool](Get-Module PcTool)
Get-PcSchedule | Out-Null
'محمّل دلوقتي؟ ' + [bool](Get-Module PcTool)
(Get-Module PcTool).Version.ToString()
~~~

~~~text الناتج (اتشغّل فعلًا)
محمّل؟ False
محمّل دلوقتي؟ True
1.0.0
~~~

نداء الأمر لوحده حمّل الموديول. ودي اللحظة اللي الأداة بتبقى فيها جزء من النظام.

في 5.1، وبنفس الـ manifest اللي فيه [[PowerShellVersion = '7.0']]، [[Get-PcSchedule]] وقع بـ [[CouldNotAutoloadMatchingModule]] ("The 'Get-PcSchedule' command was found in the module 'PcTool', but the module could not be loaded"): لقى الأمر في الفهرس ومقدرش يحمّل الموديول.

---

## ٥. فخ التطوير: التعديل مش بيبان

ده أكتر حاجة بتضيّع وقت. عملت موديول صغير وعدّلته:

~~~powershell PowerShell 7.7
Set-Content .\demo.psm1 'function Get-Demo { "النسخة الأولى" }' -Encoding utf8
Import-Module .\demo.psm1
'أول مرة:     ' + (Get-Demo)

Set-Content .\demo.psm1 'function Get-Demo { "النسخة التانية" }' -Encoding utf8
Import-Module .\demo.psm1
'بعد التعديل: ' + (Get-Demo)

Import-Module .\demo.psm1 -Force
'بـ -Force:    ' + (Get-Demo)
~~~

~~~text الناتج (اتشغّل فعلًا، ونفسه في 5.1)
أول مرة:     النسخة الأولى
بعد التعديل: النسخة الأولى
بـ -Force:    النسخة التانية
~~~

**السطر التاني هو المشكلة:** عدّلت الملف، وعملت [[Import-Module]] تاني، والناتج القديم. PowerShell شايف إن الموديول متحمّل خلاص فمش بيعيد قرايته.

الحل: [[-Force]]، أو [[Remove-Module demo]] الأول.

---

## ٦. التسطيب الدائم

~~~powershell مرة واحدة
$docs = [Environment]::GetFolderPath('MyDocuments')
$dest = Join-Path $docs 'PowerShell\Modules\PcTool'
New-Item -ItemType Directory $dest -Force
Copy-Item "$HOME\lab\PcTool\*" $dest -Recurse -Force
~~~

| السطر | بيعمل إيه |
|---|---|
| [[$docs = ...]] | مكان Documents الحقيقي، حتى لو جوه OneDrive |
| [[Join-Path]] | بيلزق [[PowerShell\Modules\PcTool]] في آخره (في 5.1 [[WindowsPowerShell\Modules\PcTool]]) |
| [[New-Item ... -Force]] | بيعمل الفولدر وأي فولدر ناقص قبله |
| [[Copy-Item]] بـ [[\*]] | بينسخ اللي جوه [[PcTool]] من المعمل، مش الفولدر نفسه |

الخطوات دي نفسها جرّبناها في سكربت [[Install-PcTool.ps1]] (تحدي الدرس) على فولدر مؤقت بدل Documents: بعد ما زوّدنا الفولدر ده للمسار، نافذة جديدة طبعت [[بعد Get-PcSchedule: 1.0.0]]، يعني [[Get-PcSchedule]] حمّلت الموديول لوحدها.

اقفل النافذة، افتح واحدة جديدة، واكتب [[Get-PcSchedule]]. لو اشتغل، خلاص — الأداة بقت أمر.

---

## ٧. نسختين جنب بعض

~~~text الشكل
Modules\PcTool\
  1.0.0\PcTool.psd1
  1.1.0\PcTool.psd1
~~~

PowerShell بياخد الأحدث لوحده، وتقدر تطلب واحدة بعينها:

~~~powershell
Import-Module PcTool -RequiredVersion 1.0.0
~~~

وده السبب اللي [[ModuleVersion]] في الـ manifest موجود عشانه.

---

## الخلاصة

- اسم الفولدر = اسم الموديول، وإلا مش هيتلاقى.
- [[Documents\PowerShell\Modules]] للتسطيب، و [[$env:PSModulePath]] المؤقت للتطوير.
- مكان Documents خده من [[[Environment]::GetFolderPath('MyDocuments')]]، مش [[$HOME\Documents]]: ممكن يكون جوه OneDrive.
- الـ autoloading بيحصل أول نداء، ومحتاج [[FunctionsToExport]] صريحة عشان يفضل سريع.
- [[-Force]] وانت بتعدّل، وإلا هتفضل تشوف النسخة القديمة.
- [[ModuleVersion]] بتخليك تشغّل نسختين جنب بعض.`,
          sol: R`السطرين اللي بيثبتوا إن الـ autoloading شغّال: الموديول مش محمّل، وبعد نداء واحد بقى محمّل — من غير [[Import-Module]] خالص.`,
          solCode: R`$env:PSModulePath = "$HOME\lab" + [IO.Path]::PathSeparator + $env:PSModulePath
'محمّل؟ ' + [bool](Get-Module PcTool)
Get-PcSchedule | Out-Null
'محمّل دلوقتي؟ ' + [bool](Get-Module PcTool)

# الناتج (اتشغّل فعلًا على PowerShell 7.7، والموديول في "$HOME\lab\PcTool"):
# محمّل؟ False
# محمّل دلوقتي؟ True`
        }
      ]
    }
]);
